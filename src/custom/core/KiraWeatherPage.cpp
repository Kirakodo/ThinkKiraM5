// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraWeatherPage.h"
#include "KiraLive.h"
#include "KiraSettings.h"
#include "NodeDB.h"
#include "RTC.h"
#include "configuration.h"
#include "gps/GeoCoord.h"
#if HAS_WIFI
#include <WiFi.h>
#endif
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

namespace ThinkKira
{
static Weather data;
static portMUX_TYPE mux = portMUX_INITIALIZER_UNLOCKED;
static volatile bool busy = false, force = false;
static volatile uint16_t rev = 0;
static std::string status = "noch nicht geladen";
static uint32_t lastTryMs = 0;
static int32_t reqLat = 0, reqLon = 0;
static constexpr uint32_t MAX_AGE_MS = 10 * 60 * 1000UL; // offen: alle 10 min neu
static constexpr uint32_t RETRY_MS = 2 * 60 * 1000UL;    // nach Fehler
static constexpr float MOVE_M = 2000;                     // oder nach 2 km

bool weatherConfigured()
{
    const Settings &s = settings();
    return s.wxUrl[0] && s.wxToken[0];
}

void weatherRefresh()
{
    force = true;
}

Weather weatherData()
{
    portENTER_CRITICAL(&mux);
    Weather w = data;
    portEXIT_CRITICAL(&mux);
    return w;
}

std::string weatherPageStatus()
{
    portENTER_CRITICAL(&mux);
    std::string s = status;
    portEXIT_CRITICAL(&mux);
    return s;
}

uint16_t weatherRev()
{
    return rev;
}

static void setStatus(const char *s)
{
    portENTER_CRITICAL(&mux);
    bool same = status == s;
    if (!same)
        status = s;
    portEXIT_CRITICAL(&mux);
    if (!same)
        rev++;
}

// --- JSON vom Server: Abschnitte "aktuell", "heute", "regen" (feste Reihenfolge), darin einfache Felder
static const char *section(const std::string &b, const char *name, const char *&end, const char *next)
{
    std::string k = std::string("\"") + name + "\":";
    size_t p = b.find(k);
    if (p == std::string::npos)
        return nullptr;
    size_t e = next ? b.find(std::string("\"") + next + "\":", p) : std::string::npos;
    end = b.c_str() + (e == std::string::npos ? b.size() : e);
    return b.c_str() + p + k.size();
}

static const char *field(const char *from, const char *end, const char *key)
{
    if (!from)
        return nullptr;
    char k[40];
    snprintf(k, sizeof(k), "\"%s\":", key);
    const char *p = strstr(from, k);
    return p && p < end ? p + strlen(k) : nullptr;
}

static float num(const char *from, const char *end, const char *key)
{
    const char *p = field(from, end, key);
    if (!p || *p == 'n' || *p == '"')
        return NAN;
    char *e;
    float v = strtof(p, &e);
    return e == p ? NAN : v;
}

static void str(const char *from, const char *end, const char *key, char *out, size_t size)
{
    out[0] = 0;
    const char *p = field(from, end, key);
    if (!p || *p != '"')
        return;
    size_t n = 0;
    for (p++; *p && *p != '"' && n + 1 < size; p++) {
        if (*p == '\\' && p[1]) {
            p++;
            if (*p == 'u') { // nur Steuerzeichen kommen so: überspringen
                for (int i = 0; i < 4 && p[1]; i++)
                    p++;
                continue;
            }
            out[n++] = *p == 'n' ? ' ' : *p;
        } else
            out[n++] = *p;
    }
    // kein halbes UTF-8-Zeichen am Ende
    while (n && ((uint8_t)out[n - 1] & 0xC0) == 0x80 && n + 1 >= size)
        n--;
    if (n && ((uint8_t)out[n - 1] & 0xC0) == 0xC0)
        n--;
    out[n] = 0;
}

static void parse(const std::string &b, Weather &w)
{
    const char *oe = nullptr, *ae = nullptr, *he = nullptr, *re = nullptr;
    const char *o = section(b, "ort", oe, "zeit");
    const char *a = section(b, "aktuell", ae, "heute");
    const char *h = section(b, "heute", he, "regen");
    const char *r = section(b, "regen", re, "jarvis");
    str(o, oe, "name", w.place, sizeof(w.place));
    w.temp = num(a, ae, "temp");
    w.feel = num(a, ae, "gefuehlt");
    w.wind = num(a, ae, "wind_kmh");
    w.gust = num(a, ae, "boeen_kmh");
    w.hum = num(a, ae, "feuchte");
    str(a, ae, "beschreibung", w.desc, sizeof(w.desc));
    str(a, ae, "station", w.station, sizeof(w.station));
    w.tmin = num(h, he, "min");
    w.tmax = num(h, he, "max");
    w.rainRisk = num(h, he, "regenrisiko_prozent");
    w.rainMm = num(h, he, "regen_mm");
    str(h, he, "sonnenaufgang", w.sunrise, sizeof(w.sunrise));
    str(h, he, "sonnenuntergang", w.sunset, sizeof(w.sunset));
    str(r, re, "text", w.rainText, sizeof(w.rainText));
    const char *m = field(r, re, "minuten_mm_h");
    w.rainValid = false;
    if (m && *m == '[') {
        m++;
        int i = 0;
        while (i < WX_MINUTES && *m && *m != ']') {
            char *e;
            float v = strtof(m, &e);
            if (e == m)
                break;
            int t = (int)lroundf(v * 10);
            w.rain[i++] = (uint8_t)(t < 0 ? 0 : t > 255 ? 255 : t);
            m = e;
            if (*m == ',')
                m++;
        }
        for (; i < WX_MINUTES; i++)
            w.rain[i] = 0;
        w.rainValid = true;
    }
    w.have = !isnan(w.temp) || w.desc[0] || w.rainText[0];
}

static void done(int code, const std::string &body, const std::string &st)
{
    if (code == 200) {
        Weather *w = new Weather();
        parse(body, *w);
        if (w->have) {
            w->at = getValidTime(RTCQualityDevice, true);
            w->lat = reqLat;
            w->lon = reqLon;
            portENTER_CRITICAL(&mux);
            data = *w;
            status = "ok";
            portEXIT_CRITICAL(&mux);
            rev++;
        } else
            setStatus("Antwort unbekannt");
        delete w;
    } else if (code == 401)
        setStatus("Token falsch");
    else if (code == 429)
        setStatus("Gesperrt (zu viele Fehlversuche)");
    else if (code == 404)
        setStatus("Server zu alt (ab 1.3.0)");
    else if (code)
        setStatus(st.c_str());
    else // keine (vollständige) Antwort
        setStatus(st.empty() || st.rfind("Fehler HTTP", 0) == 0 ? "Server antwortet nicht" : st.c_str());
    busy = false;
}

// Eigene Position: aktuelle GPS-Position, sonst die zuletzt bekannte des eigenen Knotens
static bool ownPos(int32_t &lat, int32_t &lon)
{
    if (localPosition.latitude_i || localPosition.longitude_i) {
        lat = localPosition.latitude_i;
        lon = localPosition.longitude_i;
        return true;
    }
    const meshtastic_NodeInfoLite *n = nodeDB ? nodeDB->getMeshNode(nodeDB->getNodeNum()) : nullptr;
    if (n && n->has_position && (n->position.latitude_i || n->position.longitude_i)) {
        lat = n->position.latitude_i;
        lon = n->position.longitude_i;
        return true;
    }
    return false;
}

void weatherTick(bool visible)
{
    if (busy)
        return;
    if (!weatherConfigured()) {
        setStatus("nicht eingerichtet");
        return;
    }
    if (!visible && !force)
        return;
    const uint32_t now = millis();
    int32_t lat, lon;
    if (!ownPos(lat, lon)) {
        setStatus("Keine Position");
        return;
    }
    Weather w = weatherData();
    bool due = force || !w.have;
    if (!due && lastTryMs && now - lastTryMs >= MAX_AGE_MS)
        due = true;
    if (!due && w.have &&
        GeoCoord::latLongToMeter(w.lat * 1e-7, w.lon * 1e-7, lat * 1e-7, lon * 1e-7) > MOVE_M)
        due = true;
    if (!due)
        return;
    if (!force && lastTryMs && now - lastTryMs < RETRY_MS)
        return;
#if HAS_WIFI
    if (!config.network.wifi_enabled) {
        setStatus("WLAN ist aus");
        return;
    }
    if (WiFi.status() != WL_CONNECTED) {
        setStatus("Kein WLAN");
        return;
    }
#else
    setStatus("Kein WLAN");
    return;
#endif
    force = false;
    lastTryMs = now | 1;
    const Settings &s = settings();
    std::string url = s.wxUrl;
    while (!url.empty() && url.back() == '/')
        url.pop_back();
    if (url.find("://") == std::string::npos)
        url = "https://" + url;
    if (url.find("/api/") == std::string::npos)
        url += "/api/v1/weather";
    char q[160];
    snprintf(q, sizeof(q), "%clat=%.4f&lon=%.4f&token=%s", url.find('?') == std::string::npos ? '?' : '&', lat * 1e-7, lon * 1e-7,
             s.wxToken);
    url += q;
    reqLat = lat;
    reqLon = lon;
    busy = true;
    setStatus("lädt …");
    if (!webGet(url, done)) {
        busy = false;
        setStatus("Kein WLAN");
    }
}

} // namespace ThinkKira
#endif
