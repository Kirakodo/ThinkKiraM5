// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraLive.h"
#include "GPSStatus.h"
#include "KiraSettings.h"
#include "KiraPower.h"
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
static volatile bool busy = false; // Live-Meldung unterwegs
static uint32_t lastTryMs = 0;
static std::string status = "noch nicht gesendet";
static bool sosOn = false;      // SOS läuft: Meldungen tragen "sos":true
static int8_t liveBefore = -1;
static constexpr uint32_t SOS_LIVE_MS = 10000; // Live-Abstand während SOS  // Live-Zustand vor dem SOS (-1 = SOS hat Live nicht angefasst)

// Eine Meldung an eine Adresse. Ein Arbeits-Task schickt sie nacheinander (TLS braucht viel Speicher, nie parallel).
struct Job {
    std::string url, body;
    bool live; // Ergebnis als Live-Status anzeigen
};
#if HAS_WIFI
static QueueHandle_t jobs = nullptr;
#endif

bool liveActive()
{
    const Settings &s = settings();
    return s.liveOn && s.liveUrl[0];
}

uint32_t liveIntervalMs()
{
    uint32_t ms = (uint32_t)settings().liveEvery * 1000UL;
    return sosOn && ms > SOS_LIVE_MS ? SOS_LIVE_MS : ms; // bei SOS so oft wie möglich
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
    out = Url();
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

static std::string postOne(const Job &job)
{
    Url u;
    std::string st;
    const char *body = job.body.c_str();
    if (!parseUrl(job.url.c_str(), u))
        st = "Adresse ungültig";
    // Weiterleitungen (z. B. /Live → /Live/) bis zu 3-mal folgen, dabei weiter per POST senden
    for (int hop = 0; st.empty() && hop < 4; hop++) {
        WiFiClient plain;
        WiFiClientSecure secure;
        WiFiClient *c = &plain;
        if (u.tls) {
            secure.setInsecure();
            c = &secure;
        }
        c->setTimeout(15);
        if (!c->connect(u.host.c_str(), u.port)) {
            st = "Server nicht erreichbar";
            break;
        }
        c->printf("POST %s HTTP/1.1\r\nHost: %s\r\nUser-Agent: ThinkKira/%s\r\nContent-Type: application/json\r\n"
                  "Content-Length: %u\r\nConnection: close\r\n\r\n%s",
                  u.path.c_str(), u.host.c_str(), THINKKIRA_VERSION, (unsigned)strlen(body), body);
        uint32_t t0 = millis();
        String line, location;
        int code = 0;
        bool head = true;
        while (head && (c->connected() || c->available()) && millis() - t0 < 15000) {
            if (!c->available()) {
                vTaskDelay(pdMS_TO_TICKS(10));
                continue;
            }
            line = c->readStringUntil('\n');
            line.trim();
            if (!code) {
                if (!line.startsWith("HTTP/"))
                    break;
                code = line.substring(line.indexOf(' ') + 1).toInt();
            } else if (!line.length())
                head = false;
            else if (line.length() > 9 && line.substring(0, 9).equalsIgnoreCase("location:")) {
                location = line.substring(9);
                location.trim();
            }
        }
        c->stop();
        if ((code == 301 || code == 302 || code == 303 || code == 307 || code == 308) && location.length() && hop < 3) {
            if (location.startsWith("/"))
                u.path = location.c_str();
            else if (!parseUrl(location.c_str(), u))
                st = "Adresse ungültig";
            continue;
        }
        char b[32];
        if (code >= 200 && code < 300) {
            uint32_t t = getValidTime(RTCQualityDevice, true);
            if (t)
                snprintf(b, sizeof(b), "gesendet %02u:%02u", (unsigned)(t / 3600 % 24), (unsigned)(t / 60 % 60));
            else
                snprintf(b, sizeof(b), "gesendet");
        } else
            snprintf(b, sizeof(b), "Fehler HTTP %d", code);
        st = b;
    }
    return st;
}

static void worker(void *)
{
    for (;;) {
        Job *job = nullptr;
        if (xQueueReceive(jobs, &job, portMAX_DELAY) != pdTRUE || !job)
            continue;
        std::string st = postOne(*job);
        LOG_INFO("[Kira] Webhook %s: %s", job->live ? "Live" : "SOS", st.c_str());
        if (job->live) {
            status = st;
            busy = false;
        }
        delete job;
    }
}

static bool enqueue(const char *url, const char *body, bool live)
{
    if (!jobs) {
        jobs = xQueueCreate(6, sizeof(Job *));
        if (!jobs || xTaskCreate(worker, "kiraHook", 8192, nullptr, 1, nullptr) != pdPASS) {
            status = "zu wenig Speicher";
            return false;
        }
    }
    Job *job = new Job{url, body, live};
    if (xQueueSend(jobs, &job, 0) != pdTRUE) {
        delete job;
        return false;
    }
    return true;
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
    std::string b = positionJson(nullptr);
    busy = true;
    if (!enqueue(settings().liveUrl, b.c_str(), true))
        busy = false;
#endif
}

std::string positionJson(const char *extra)
{
    const meshtastic_User &me = owner;
    char name[48];
    size_t j = 0;
    const char *src = settings().liveName[0] ? settings().liveName : me.long_name;
    for (const char *p = src; *p && j < sizeof(name) - 1; p++)
        if (*p != '"' && *p != '\\' && (unsigned char)*p >= 0x20)
            name[j++] = *p;
    name[j] = 0;
    char b[480];
    snprintf(b, sizeof(b),
             "{\"id\":\"!%08lx\",\"name\":\"%s\",\"lat\":%.7f,\"lon\":%.7f,\"alt\":%ld,\"sats\":%u,\"fix\":%s,\"bat\":%d,"
             "\"time\":%lu,\"every\":%u,\"fw\":\"%s\",\"sos\":%s%s}",
             (unsigned long)nodeDB->getNodeNum(), name, localPosition.latitude_i * 1e-7, localPosition.longitude_i * 1e-7,
             (long)localPosition.altitude, gpsStatus ? (unsigned)gpsStatus->getNumSatellites() : 0u,
             gpsStatus && gpsStatus->getHasLock() ? "true" : "false", powerStatus ? ThinkKira::batteryShown() : -1,
             (unsigned long)localPosition.time, (unsigned)settings().liveEvery, THINKKIRA_VERSION, sosOn ? "true" : "false",
             extra ? extra : "");
    return b;
}

void sosWebhooks(const char *text, bool active)
{
#if HAS_WIFI
    if (!config.network.wifi_enabled || WiFi.status() != WL_CONNECTED)
        return;
    std::string t;
    for (const char *p = text; *p && t.size() < 120; p++)
        if (*p != '"' && *p != '\\' && (unsigned char)*p >= 0x20)
            t += *p;
    std::string extra = std::string(",\"sostext\":\"") + t + "\",\"sosactive\":" + (active ? "true" : "false");
    std::string b = positionJson(extra.c_str());
    for (const char *u : {settings().sosUrl1, settings().sosUrl2, settings().sosUrl3})
        if (u[0])
            enqueue(u, b.c_str(), false);
#endif
}

void liveSos(bool on)
{
    Settings &s = settings();
    sosOn = on;
    if (on) {
        if (liveBefore < 0)
            liveBefore = s.liveOn;
        s.liveOn = 1; // nur zur Laufzeit; nach einem Neustart ist Live ohnehin aus
        lastTryMs = 0; // sofort senden
    } else {
#if HAS_WIFI
        // Ende des SOS sofort an die Live-Seite melden, auch wenn Live danach wieder aus ist
        if (s.liveUrl[0] && config.network.wifi_enabled && WiFi.status() == WL_CONNECTED &&
            (localPosition.latitude_i || localPosition.longitude_i))
            enqueue(s.liveUrl, positionJson(nullptr).c_str(), false);
#endif
        if (liveBefore >= 0)
            s.liveOn = (uint8_t)liveBefore;
        liveBefore = -1;
    }
}

} // namespace ThinkKira
#endif
