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
} // namespace ThinkKira
#endif
