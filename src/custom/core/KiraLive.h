// ThinkKira – Live-Standort: sendet die eigene Position per WLAN regelmäßig an eine Webhook-Adresse (HTTP POST, JSON).
// Einstellungen: live (an/aus), liveevery (Sekunden), liveurl. Die Gegenstelle (live.php) zeigt die Geräte auf einer Karte.
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#ifdef THINKKIRA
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
void liveSos(bool on);         // SOS an: Live an und "sos":true; aus: Ende melden, Live zurück in den alten Zustand
} // namespace ThinkKira
#endif
