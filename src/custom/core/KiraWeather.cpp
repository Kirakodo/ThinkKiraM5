// ThinkKira – Wetter-Relais für ThinkKiraGAT (kein WLAN): Ein GAT fragt per Funk „WQ|lat|lon“ (Port 288), der M5 holt das
// Wetter per WLAN vom WeatherNow-Server (format=kira) und funkt die Zeile „W1|…“ direkt an das fragende Gerät zurück.
// Einstellungen: wxon, wxurl, wxtoken (Konfigurator → Wetter-Relais). Je Gerät höchstens alle 5 min.
// SPDX-License-Identifier: GPL-3.0-only
#ifdef THINKKIRA
#include "KiraLive.h"
#include "KiraSettings.h"
#include "MeshService.h"
#include "NodeDB.h"
#include "concurrency/OSThread.h"
#include "configuration.h"
#include "main.h"
#include "mesh/SinglePortModule.h"
#include <map>
#include <stdlib.h>
#include <string.h>

namespace ThinkKira
{

static constexpr meshtastic_PortNum WX_PORT = (meshtastic_PortNum)288;
static constexpr uint32_t WX_MIN_GAP_MS = 5 * 60 * 1000UL;

class KiraWeatherRelay : public SinglePortModule, private concurrency::OSThread
{
  public:
    KiraWeatherRelay() : SinglePortModule("kirawx", WX_PORT), concurrency::OSThread("KiraWx") {}

  protected:
    ProcessMessage handleReceived(const meshtastic_MeshPacket &mp) override
    {
        if (isFromUs(&mp) || !settings().wxOn)
            return ProcessMessage::STOP;
        char t[sizeof(mp.decoded.payload.bytes) + 1];
        memcpy(t, mp.decoded.payload.bytes, mp.decoded.payload.size);
        t[mp.decoded.payload.size] = 0;
        if (strncmp(t, "WQ|", 3))
            return ProcessMessage::STOP;
        char *lo = strchr(t + 3, '|');
        if (!lo)
            return ProcessMessage::STOP;
        double lat = atof(t + 3), lon = atof(lo + 1);
        if ((!lat && !lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180)
            return ProcessMessage::STOP;
        uint32_t now = millis();
        auto it = asked.find(mp.from);
        if (it != asked.end() && now - it->second < WX_MIN_GAP_MS)
            return ProcessMessage::STOP;
        if (weatherFetch(lat, lon, mp.from)) {
            asked[mp.from] = now;
            LOG_INFO("[Kira] Wetter für %08x angefragt", (unsigned)mp.from);
        }
        if (asked.size() > 32)
            asked.clear();
        return ProcessMessage::STOP;
    }

    int32_t runOnce() override
    {
        char line[240];
        uint32_t to = 0;
        if (weatherTake(line, sizeof(line), to) && to) {
            meshtastic_MeshPacket *p = allocDataPacket();
            if (p) {
                size_t len = strlen(line);
                if (len > sizeof(p->decoded.payload.bytes))
                    len = sizeof(p->decoded.payload.bytes);
                p->to = to;
                p->want_ack = true;
                memcpy(p->decoded.payload.bytes, line, len);
                p->decoded.payload.size = len;
                service->sendToMesh(p, RX_SRC_LOCAL, false);
            }
        }
        return 1000;
    }

  private:
    std::map<uint32_t, uint32_t> asked;
};

void setupWeatherRelay()
{
    static KiraWeatherRelay *relay = nullptr;
    if (!relay)
        relay = new KiraWeatherRelay();
}

} // namespace ThinkKira
#endif
