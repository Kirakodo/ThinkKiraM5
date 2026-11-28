// ThinkKira – Energiesparprofile. Ein Profil stellt die passenden Meshtastic-Einstellungen
// (GPS, Position senden, Bluetooth, Light-Sleep) zusammen; danach startet das Gerät neu.
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#ifdef THINKKIRA
#include <stdint.h>

namespace ThinkKira
{
enum PowerProfile : uint8_t { PROF_HIKE = 0, PROF_BASIC = 1, PROF_SAVE = 2, PROF_COUNT = 3, PROF_CUSTOM = 0xFF };

const char *profileName(uint8_t p);  // "Wandern", "Basis", "Maximal sparen", "Eigene Einstellungen"
const char *profileShort(uint8_t p); // eine Zeile: was das Profil macht
uint8_t currentProfile();            // gespeichertes Profil, PROF_CUSTOM wenn die Einstellungen seitdem geändert wurden
bool applyProfile(uint8_t p);        // speichert; true = Neustart nötig
} // namespace ThinkKira
#endif
