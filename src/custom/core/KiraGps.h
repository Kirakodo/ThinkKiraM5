// ThinkKira – GPS vorübergehend schnell (alle 2 s, bleibt an) für Navigation, Kompass, Karte und Track.
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#ifdef THINKKIRA
#include <stdint.h>

namespace ThinkKira
{
constexpr uint32_t GPS_FAST_MS = 2000;
void gpsFastFor(uint32_t ms); // z. B. solange eine Seite mit Richtung/Tempo zu sehen ist
bool gpsFast();
} // namespace ThinkKira
#endif
