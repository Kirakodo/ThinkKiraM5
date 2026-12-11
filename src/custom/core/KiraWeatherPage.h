// ThinkKira – Wetter-Seite: holt per WLAN das Wetter für die eigene Position vom WeatherNow-Server
// (GET <wxurl>/api/v1/weather?lat=…&lon=…&token=…). Nutzt dieselben Einstellungen wie das Wetter-Relais (KiraWeather.cpp):
// wxurl (Server-Adresse), wxtoken (API-Token); der Relais-Schalter wxon gilt nur fürs Relais.
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#ifdef THINKKIRA
#include <math.h>
#include <stdint.h>
#include <string>

namespace ThinkKira
{
constexpr int WX_MINUTES = 121; // Regen-Vorhersage: jetzt bis +120 min

struct Weather {
    bool have = false;
    float temp = NAN, feel = NAN, wind = NAN, gust = NAN, hum = NAN; // aktuell (nächste DWD-Station)
    float tmin = NAN, tmax = NAN, rainRisk = NAN, rainMm = NAN;      // heute
    char desc[32] = "", place[32] = "", station[40] = "", rainText[64] = "", sunrise[6] = "", sunset[6] = "";
    bool rainValid = false;
    uint8_t rain[WX_MINUTES] = {0}; // mm/h × 10, höchstens 255
    uint32_t at = 0;                // Abrufzeit (Unix), 0 = unbekannt
    int32_t lat = 0, lon = 0;       // Position des Abrufs (1e-7 Grad)
};

bool weatherConfigured();         // Server-Adresse und Token eingetragen
void weatherTick(bool visible);   // aus der Oberflächen-Schleife; visible = Wetter-Seite ist zu sehen
void weatherRefresh();            // beim nächsten Tick sofort neu laden
Weather weatherData();            // Kopie der letzten Daten
std::string weatherPageStatus();  // z. B. „lädt …“, „Kein WLAN“, „Token falsch“
uint16_t weatherRev();            // ändert sich bei neuen Daten oder neuem Status
} // namespace ThinkKira
#endif
