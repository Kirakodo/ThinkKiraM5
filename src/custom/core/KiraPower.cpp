// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraPower.h"
#include "KiraSettings.h"
#include "NodeDB.h"
#include "configuration.h"

namespace ThinkKira
{
using GpsMode = meshtastic_Config_PositionConfig_GpsMode;

struct ProfileDef {
    const char *name, *info;
    GpsMode gps;
    uint32_t gpsEvery, sendEvery; // Sekunden
    bool bluetooth, sleep;        // sleep = Light-Sleep: CPU schläft, Funk und Tasten wecken
};

static const ProfileDef PROFILES[PROF_COUNT] = {
    {"Wandern", "GPS alle 30 s, Position alle 15 min, Bluetooth an", meshtastic_Config_PositionConfig_GpsMode_ENABLED, 30, 900, true,
     false},
    {"Basis", "GPS alle 5 min, Position alle 30 min, Bluetooth an", meshtastic_Config_PositionConfig_GpsMode_ENABLED, 300, 1800, true,
     false},
    {"Maximal sparen", "GPS aus, Bluetooth und WLAN aus, Schlafmodus (Funk und Tasten wecken)",
     meshtastic_Config_PositionConfig_GpsMode_DISABLED, 0, 3600, false, true},
};

const char *profileName(uint8_t p)
{
    return p < PROF_COUNT ? PROFILES[p].name : "Eigene Einstellungen";
}

const char *profileShort(uint8_t p)
{
    return p < PROF_COUNT ? PROFILES[p].info : "Von Hand oder per App eingestellt";
}

static bool matches(const ProfileDef &d)
{
    const auto &pos = config.position;
    return pos.gps_mode == d.gps && (d.gps != meshtastic_Config_PositionConfig_GpsMode_ENABLED || pos.gps_update_interval == d.gpsEvery) &&
           pos.position_broadcast_secs == d.sendEvery && config.bluetooth.enabled == d.bluetooth && config.power.is_power_saving == d.sleep;
}

uint8_t currentProfile()
{
    uint8_t p = settings().profile;
    return p < PROF_COUNT && matches(PROFILES[p]) ? p : PROF_CUSTOM;
}

bool applyProfile(uint8_t p)
{
    if (p >= PROF_COUNT)
        return false;
    const ProfileDef &d = PROFILES[p];
    bool reboot = config.bluetooth.enabled != d.bluetooth || config.power.is_power_saving != d.sleep ||
                  (d.sleep && config.network.wifi_enabled);
    config.position.gps_mode = d.gps;
    if (d.gpsEvery)
        config.position.gps_update_interval = d.gpsEvery;
    config.position.position_broadcast_secs = d.sendEvery;
    config.position.position_broadcast_smart_enabled = true;
    config.bluetooth.enabled = d.bluetooth;
    config.power.is_power_saving = d.sleep;
    if (d.sleep)
        config.network.wifi_enabled = false; // mit WLAN schläft das Gerät nie
    nodeDB->saveToDisk(SEGMENT_CONFIG);
    settings().profile = p;
    saveSettings();
    return reboot;
}
} // namespace ThinkKira
#endif
