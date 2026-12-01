// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraWifi.h"
#include "FSCommon.h"
#include "NodeDB.h"
#include "SPILock.h"
#include "configuration.h"
#include "main.h"
#if HAS_WIFI
#include "mesh/wifi/WiFiAPClient.h"
#include <WiFi.h>
#endif
#include <string.h>

namespace ThinkKira
{
static const char *PATH = "/kira/wifi.txt";
struct Net {
    std::string ssid, psk;
};
static std::vector<Net> nets;
static bool loaded = false;

static void load()
{
    loaded = true;
    nets.clear();
#ifdef FSCom
    std::string t;
    {
        concurrency::LockGuard g(spiLock);
        File f = FSCom.open(PATH, FILE_O_READ);
        if (f) {
            size_t n = f.size();
            for (size_t i = 0; i < n && i < 4096; i++)
                t += (char)f.read();
            f.close();
        }
    }
    // Zeile: ssid<TAB>passwort
    size_t pos = 0;
    while (pos < t.size() && nets.size() < WIFI_SAVED_MAX) {
        size_t nl = t.find('\n', pos);
        std::string l = t.substr(pos, nl == std::string::npos ? std::string::npos : nl - pos);
        pos = nl == std::string::npos ? t.size() : nl + 1;
        size_t tab = l.find('\t');
        if (tab == std::string::npos || !tab)
            continue;
        nets.push_back({l.substr(0, tab), l.substr(tab + 1)});
    }
#endif
}

static void save()
{
#ifdef FSCom
    std::string t;
    for (const Net &n : nets)
        t += n.ssid + "\t" + n.psk + "\n";
    concurrency::LockGuard g(spiLock);
    FSCom.mkdir("/kira");
    File f = FSCom.open(PATH, FILE_O_WRITE);
    if (f) {
        f.print(t.c_str());
        f.close();
    }
#endif
}

// Verbundenes WLAN vorne einreihen (neu oder mit geändertem Passwort)
static void remember(const char *ssid, const char *psk)
{
    if (!ssid[0] || strpbrk(ssid, "\t\n") || strpbrk(psk, "\t\n"))
        return;
    if (!nets.empty() && nets[0].ssid == ssid && nets[0].psk == psk)
        return;
    for (size_t i = 0; i < nets.size(); i++)
        if (nets[i].ssid == ssid) {
            nets.erase(nets.begin() + i);
            break;
        }
    nets.insert(nets.begin(), {ssid, psk});
    if (nets.size() > WIFI_SAVED_MAX)
        nets.resize(WIFI_SAVED_MAX);
    save();
    LOG_INFO("[Kira] WLAN gemerkt: %s (%u gespeichert)", ssid, (unsigned)nets.size());
}

std::vector<std::string> wifiSaved()
{
    if (!loaded)
        load();
    std::vector<std::string> v;
    for (const Net &n : nets)
        v.push_back(n.ssid);
    return v;
}

bool wifiForget(int i)
{
    if (!loaded)
        load();
    if (i < 0 || i >= (int)nets.size())
        return false;
    nets.erase(nets.begin() + i);
    save();
    return true;
}

bool wifiSet(int i, const char *ssid, const char *psk, bool keepPsk)
{
    if (!loaded)
        load();
    size_t ls = strlen(ssid), lp = strlen(psk);
    if (!ls || ls > 32 || lp > 63 || (lp && lp < 8) || strpbrk(ssid, "\t\n|") || strpbrk(psk, "\t\n"))
        return false;
    if (i >= (int)nets.size())
        i = -1;
    for (int k = 0; k < (int)nets.size(); k++) // gleicher Name schon gemerkt
        if (k != i && nets[k].ssid == ssid) {
            if (i < 0) { // neu → den vorhandenen ändern
                i = k;
            } else {     // umbenannt auf einen vorhandenen Namen → den anderen ersetzen
                nets.erase(nets.begin() + k);
                if (k < i)
                    i--;
            }
            break;
        }
    if (i < 0 || i >= (int)nets.size()) {
        if (nets.size() >= WIFI_SAVED_MAX || keepPsk)
            return false;
        nets.push_back({ssid, psk});
    } else {
        std::string old = nets[i].ssid;
        nets[i].ssid = ssid;
        if (!keepPsk)
            nets[i].psk = psk;
#if HAS_WIFI
        if (old == config.network.wifi_ssid) { // eingestelltes WLAN geändert: auch die Einstellung, neu verbinden
            strncpy(config.network.wifi_ssid, nets[i].ssid.c_str(), sizeof(config.network.wifi_ssid) - 1);
            strncpy(config.network.wifi_psk, nets[i].psk.c_str(), sizeof(config.network.wifi_psk) - 1);
            nodeDB->saveToDisk(SEGMENT_CONFIG);
            needReconnect = true;
            if (wifiReconnect)
                wifiReconnect->setIntervalFromNow(0);
        }
#endif
    }
    save();
    return true;
}

std::string wifiCurrent()
{
#if HAS_WIFI
    if (config.network.wifi_enabled && WiFi.status() == WL_CONNECTED)
        return WiFi.SSID().c_str();
#endif
    return "";
}

void wifiTick()
{
#if HAS_WIFI
    static bool wasUp = false, scanning = false;
    static uint32_t downSince = 0, lastScan = 0;
    if (!loaded)
        load();
    if (!config.network.wifi_enabled) {
        wasUp = false;
        downSince = 0;
        return;
    }
    uint32_t now = millis();
    if (WiFi.status() == WL_CONNECTED) {
        if (!wasUp) // einmal pro Verbindung merken
            remember(config.network.wifi_ssid, config.network.wifi_psk);
        wasUp = true;
        downSince = 0;
        return;
    }
    wasUp = false;
    if (!downSince)
        downSince = now ? now : 1;
    // nach 30 s ohne Verbindung höchstens jede Minute nach gemerkten WLANs suchen (im Hintergrund)
    if (scanning) {
        int n = WiFi.scanComplete();
        if (n == WIFI_SCAN_RUNNING)
            return;
        scanning = false;
        int best = -1, bestRssi = -1000;
        for (int i = 0; i < n; i++) {
            String s = WiFi.SSID(i);
            for (size_t k = 0; k < nets.size(); k++)
                if (nets[k].ssid == s.c_str() && WiFi.RSSI(i) > bestRssi) {
                    best = (int)k;
                    bestRssi = WiFi.RSSI(i);
                }
        }
        WiFi.scanDelete();
        if (best >= 0 && nets[best].ssid != config.network.wifi_ssid) {
            LOG_INFO("[Kira] WLAN %s nicht da, wechsle zu gemerktem %s", config.network.wifi_ssid, nets[best].ssid.c_str());
            strncpy(config.network.wifi_ssid, nets[best].ssid.c_str(), sizeof(config.network.wifi_ssid) - 1);
            config.network.wifi_ssid[sizeof(config.network.wifi_ssid) - 1] = 0;
            strncpy(config.network.wifi_psk, nets[best].psk.c_str(), sizeof(config.network.wifi_psk) - 1);
            config.network.wifi_psk[sizeof(config.network.wifi_psk) - 1] = 0;
            nodeDB->saveToDisk(SEGMENT_CONFIG);
            needReconnect = true;
            if (wifiReconnect)
                wifiReconnect->setIntervalFromNow(0);
            downSince = now;
        }
        return;
    }
    if (nets.empty() || (nets.size() == 1 && nets[0].ssid == config.network.wifi_ssid))
        return;
    if (now - downSince > 30000 && (!lastScan || now - lastScan > 60000)) {
        lastScan = now;
        scanning = WiFi.scanNetworks(true, false, false, 120) == WIFI_SCAN_RUNNING;
    }
#endif
}

} // namespace ThinkKira
#endif
