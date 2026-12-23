// ThinkKira – Live-Standort: sendet die eigene Position per WLAN regelmäßig an eine Webhook-Adresse (HTTP POST, JSON).
// Einstellungen: liveon (an/aus, bleibt nach einem Neustart), liveevery (Sekunden), liveurl. Die Gegenstelle (live.php) zeigt die Geräte auf einer Karte.
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#ifdef THINKKIRA
#include <stddef.h>
#include <stdint.h>
#include <string>

namespace ThinkKira
{
void liveTick();               // aus der Oberflächen-Schleife: sendet, wenn fällig
bool liveActive();             // an und Adresse eingetragen
uint32_t liveIntervalMs();     // Sendeabstand
std::string liveStatus();      // letzter Versuch, z. B. „gesendet 12:03“ oder „kein WLAN“
std::string positionJson(const char *extra); // eigene Position als JSON; extra = weitere Felder, beginnend mit „,“
void sosWebhooks(const char *text, bool active); // SOS an die eigenen Webhooks (bis zu 3, Einstellung sosurl1–3)
std::string wifiLocStatus();   // WLAN-Ortung: aus, wartet, Position per WLAN (±x m) …
// Einfacher GET über denselben Arbeits-Task (nie parallel zu TLS). done läuft im Arbeits-Task: code 0 = keine Antwort,
// status z. B. „Server nicht erreichbar“. false = kein WLAN oder Warteschlange voll.
typedef void (*WebDone)(int code, const std::string &body, const std::string &status);
bool webGet(const std::string &url, WebDone done);
void liveSet(bool on);         // vom Nutzer an/aus, gilt auch nach einem Neustart
bool liveSaved();              // so gespeichert (ein SOS schaltet Live nur vorübergehend ein)
void liveSos(bool on);         // SOS an: Live an und "sos":true; aus: Ende melden, Live zurück in den alten Zustand

// Andere Geräte auf derselben Live-Seite (das Gerät liest <liveurl>?data=1 selbst, per WLAN): für „Hinnavigieren“
struct LiveDev {
    uint32_t id = 0;       // Knotennummer (aus „!xxxxxxxx“)
    char name[24] = {0};
    int32_t lat = 0, lon = 0; // 1e-7 Grad
    bool sos = false;
    uint32_t recv = 0;     // Unix-Zeit der letzten Meldung (Server)
};
constexpr int LIVE_DEV_MAX = 8;
int liveDevices(LiveDev *out, int max);                  // Kopie der zuletzt gelesenen Geräte (ohne das eigene)
bool liveDevPos(uint32_t id, int32_t &lat, int32_t &lon); // aktuelle Position eines Live-Geräts
bool liveDevGet(uint32_t id, LiveDev &out);              // ganzer Eintrag (mit Zeit)
void liveFollow(uint32_t id);                            // 0 = keins; beim Folgen alle 10 s lesen statt alle 60 s
uint16_t liveSosSeq();                                   // zählt neu begonnene SOS anderer Live-Geräte
uint32_t liveSosFrom();                                  // Gerät des letzten neuen SOS

// Wetter-Relais (ab 0.9.0): Wetter vom WeatherNow-Server (format=kira) für ein anderes Gerät holen (Arbeits-Task, WLAN)
bool weatherFetch(double lat, double lon, uint32_t to);   // false = aus, kein WLAN oder schon unterwegs
bool weatherTake(char *line, size_t n, uint32_t &to);     // fertige Zeile „W1|…“ abholen (Hauptschleife)
std::string weatherStatus();                             // letzter Abruf, z. B. „geholt 12:03“
void setupWeatherRelay();                                // Funk-Modul Port 288 (KiraWeather.cpp)
} // namespace ThinkKira
#endif
