// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraLive.h"
#include "GPSStatus.h"
#include "KiraSettings.h"
#include "NodeDB.h"
#include "PowerStatus.h"
#include "RTC.h"
#include "configuration.h"
#include "custom/features.h"
#include "main.h"
#if HAS_WIFI
#include <WiFi.h>
#include <WiFiClientSecure.h>
#endif
#include <stdio.h>
#include <string.h>

namespace ThinkKira
{
static volatile bool busy = false;
static uint32_t lastTryMs = 0;
static std::string status = "noch nicht gesendet";
static char body[400];

bool liveActive()
{
    const Settings &s = settings();
    return s.liveOn && s.liveUrl[0];
}

uint32_t liveIntervalMs()
{
    return (uint32_t)settings().liveEvery * 1000UL;
}

std::string liveStatus()
{
    return status;
}

#if HAS_WIFI
struct Url {
    bool tls = true;
    std::string host, path = "/";
    uint16_t port = 443;
};

static bool parseUrl(const char *u, Url &out)
{
    if (!strncmp(u, "https://", 8))
        u += 8;
    else if (!strncmp(u, "http://", 7)) {
        u += 7;
        out.tls = false;
        out.port = 80;
    } else
        return false;
    const char *slash = strchr(u, '/');
    std::string hp = slash ? std::string(u, slash - u) : std::string(u);
    if (slash)
        out.path = slash;
    size_t colon = hp.find(':');
    if (colon != std::string::npos) {
        out.port = (uint16_t)atoi(hp.c_str() + colon + 1);
        hp.resize(colon);
    }
    out.host = hp;
    return !out.host.empty();
}

static void sendTask(void *)
{
    Url u;
    std::string st;
    if (!parseUrl(settings().liveUrl, u))
        st = "Adresse ungültig";
    else {
        WiFiClient plain;
        WiFiClientSecure secure;
        WiFiClient *c = &plain;
        if (u.tls) {
            secure.setInsecure();
            c = &secure;
        }
        c->setTimeout(15);
        if (!c->connect(u.host.c_str(), u.port))
            st = "Server nicht erreichbar";
        else {
            c->printf("POST %s HTTP/1.1\r\nHost: %s\r\nUser-Agent: ThinkKira/%s\r\nContent-Type: application/json\r\n"
                      "Content-Length: %u\r\nConnection: close\r\n\r\n%s",
                      u.path.c_str(), u.host.c_str(), THINKKIRA_VERSION, (unsigned)strlen(body), body);
            uint32_t t0 = millis();
            String line;
            while ((c->connected() || c->available()) && millis() - t0 < 15000) {
                if (!c->available()) {
                    vTaskDelay(pdMS_TO_TICKS(10));
                    continue;
                }
                line = c->readStringUntil('\n');
                break;
            }
            c->stop();
            int code = 0;
            if (line.startsWith("HTTP/"))
                code = line.substring(line.indexOf(' ') + 1).toInt();
            if (code >= 200 && code < 300) {
                uint32_t t = getValidTime(RTCQualityDevice, true);
                char b[32];
                if (t)
                    snprintf(b, sizeof(b), "gesendet %02u:%02u", (unsigned)(t / 3600 % 24), (unsigned)(t / 60 % 60));
                else
                    snprintf(b, sizeof(b), "gesendet");
                st = b;
            } else {
                char b[32];
                snprintf(b, sizeof(b), "Fehler HTTP %d", code);
                st = b;
            }
        }
    }
    status = st;
    LOG_INFO("[Kira] Live-Standort: %s", st.c_str());
    busy = false;
    vTaskDelete(nullptr);
}
#endif

void liveTick()
{
#if HAS_WIFI
    if (!liveActive() || busy)
        return;
    uint32_t now = millis();
    if (lastTryMs && now - lastTryMs < liveIntervalMs())
        return;
    if (!config.network.wifi_enabled || WiFi.status() != WL_CONNECTED) {
        status = config.network.wifi_enabled ? "WLAN nicht verbunden" : "WLAN ist aus";
        return;
    }
    if (!localPosition.latitude_i && !localPosition.longitude_i) {
        status = "noch keine GPS-Position";
        return;
    }
    lastTryMs = now;
    const meshtastic_User &me = owner;
    char name[48];
    size_t j = 0;
    const char *src = settings().liveName[0] ? settings().liveName : me.long_name;
    for (const char *p = src; *p && j < sizeof(name) - 1; p++)
        if (*p != '"' && *p != '\\' && (unsigned char)*p >= 0x20)
            name[j++] = *p;
    name[j] = 0;
    snprintf(body, sizeof(body),
             "{\"id\":\"!%08lx\",\"name\":\"%s\",\"lat\":%.7f,\"lon\":%.7f,\"alt\":%ld,\"sats\":%u,\"fix\":%s,\"bat\":%d,"
             "\"time\":%lu,\"every\":%u,\"fw\":\"%s\"}",
             (unsigned long)nodeDB->getNodeNum(), name, localPosition.latitude_i * 1e-7, localPosition.longitude_i * 1e-7,
             (long)localPosition.altitude, gpsStatus ? (unsigned)gpsStatus->getNumSatellites() : 0u,
             gpsStatus && gpsStatus->getHasLock() ? "true" : "false", powerStatus ? powerStatus->getBatteryChargePercent() : -1,
             (unsigned long)localPosition.time, (unsigned)settings().liveEvery, THINKKIRA_VERSION);
    busy = true;
    if (xTaskCreate(sendTask, "kiraLive", 8192, nullptr, 1, nullptr) != pdPASS) {
        busy = false;
        status = "zu wenig Speicher";
    }
#endif
}
} // namespace ThinkKira
#endif
