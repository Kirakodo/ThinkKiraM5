// Testhilfe: simuliert ein ThinkNode M5 mit ThinkKira-Firmware über ein falsches navigator.serial.
// Nur für Browser-Tests (vite build -c vite.test.config.js), wird nicht ausgeliefert.
import { create, toBinary, fromBinary } from "@bufbuild/protobuf";
import { Protobuf } from "@meshtastic/core";

const P = Protobuf;
const MY = 0x1234abcd;
const log = (window.__mockLog = []);

function frame(msg) {
  const b = toBinary(P.Mesh.FromRadioSchema, create(P.Mesh.FromRadioSchema, msg));
  return new Uint8Array([0x94, 0xc3, b.length >> 8, b.length & 0xff, ...b]);
}

function kiraPacket(text) {
  return frame({
    payloadVariant: {
      case: "packet",
      value: create(P.Mesh.MeshPacketSchema, {
        from: MY,
        to: MY,
        payloadVariant: { case: "decoded", value: { portnum: 287, payload: new TextEncoder().encode(text) } },
      }),
    },
  });
}

function configFrames(id) {
  const C = P.Config;
  return [
    frame({ payloadVariant: { case: "myInfo", value: { myNodeNum: MY } } }),
    frame({ payloadVariant: { case: "nodeInfo", value: { num: MY, user: { longName: "Sven M5", shortName: "SV5", hwModel: 107 } } } }),
    frame({ payloadVariant: { case: "nodeInfo", value: { num: 0x0badf00d, user: { longName: "Anna Wandern", shortName: "ANN", hwModel: 107 }, position: { latitudeI: 523950000, longitudeI: 130700000 }, lastHeard: Math.floor(Date.now() / 1000) - 300, snr: 6.5, hopsAway: 0, deviceMetrics: { batteryLevel: 77 } } } }),
    frame({ payloadVariant: { case: "metadata", value: { firmwareVersion: "2.8.3.test", hwModel: 107, hasWifi: true, hasBluetooth: true } } }),
    frame({ payloadVariant: { case: "config", value: create(C.ConfigSchema, { payloadVariant: { case: "device", value: { role: 0 } } }) } }),
    frame({ payloadVariant: { case: "config", value: create(C.ConfigSchema, { payloadVariant: { case: "lora", value: { region: 3, modemPreset: 0 } } }) } }),
    frame({ payloadVariant: { case: "config", value: create(C.ConfigSchema, { payloadVariant: { case: "network", value: { wifiSsid: "Altes-Netz" } } }) } }),
    frame({ payloadVariant: { case: "channel", value: { index: 0, role: 1, settings: { name: "" } } } }),
    ...["position", "power", "display", "bluetooth", "security"].map((k) => frame({ payloadVariant: { case: "config", value: create(C.ConfigSchema, { payloadVariant: { case: k, value: {} } }) } })),
    ...P.ModuleConfig.ModuleConfigSchema.fields.map((f) => frame({ payloadVariant: { case: "moduleConfig", value: create(P.ModuleConfig.ModuleConfigSchema, { payloadVariant: { case: f.localName, value: {} } }) } })),
    frame({ payloadVariant: { case: "configCompleteId", value: id } }),
    frame({
      payloadVariant: {
        case: "packet",
        value: create(P.Mesh.MeshPacketSchema, { from: 0x0badf00d, to: 0xffffffff, channel: 0, rxTime: Math.floor(Date.now() / 1000), payloadVariant: { case: "decoded", value: { portnum: 1, payload: new TextEncoder().encode("Hallo vom Test!") } } }),
      },
    }),
  ];
}

class FakePort {
  constructor() {
    this.readable = null;
    this.writable = null;
  }
  // wie ein echter SerialPort: open() auf offenem Port und close() mit gesperrten Strömen schlagen fehl
  async open() {
    if (this.readable || this.writable) throw new DOMException("Failed to execute 'open' on 'SerialPort': The port is already open.", "InvalidStateError");
    this.readable = new ReadableStream({ start: (c) => (this.ctrl = c) });
    let buf = [];
    this.writable = new WritableStream({
      write: (chunk) => {
        buf.push(...chunk);
        while (buf.length >= 4) {
          const i = buf.findIndex((x, k) => x === 0x94 && buf[k + 1] === 0xc3);
          if (i < 0) return void (buf = []);
          if (i > 0) buf = buf.slice(i);
          const len = (buf[2] << 8) | buf[3];
          if (buf.length < 4 + len) return;
          this.handle(new Uint8Array(buf.slice(4, 4 + len)));
          buf = buf.slice(4 + len);
        }
      },
    });
  }
  send(bytes) {
    if (globalThis.__silent) return; // Test: Gerät startet neu und antwortet nicht mehr
    setTimeout(() => this.ctrl.enqueue(bytes), 5);
  }
  handle(bytes) {
    const m = fromBinary(P.Mesh.ToRadioSchema, bytes);
    const v = m.payloadVariant;
    log.push(v.case);
    if (v.case === "wantConfigId") configFrames(v.value).forEach((f) => this.send(f));
    if (v.case === "packet" && v.value.payloadVariant.case === "decoded" && v.value.payloadVariant.value.portnum === 287) {
      const cmd = new TextDecoder().decode(v.value.payloadVariant.value.payload);
      log.push("kira:" + cmd);
      if (cmd.startsWith("ui|")) {
        const f = cmd.split("|");
        this.ui = "u|" + f[1] + "|" + f[2] + "|" + f[3] + "|" + f.slice(4).join("|");
      }
      this.wps ??= [{ name: "Haus", lat: 523906000, lon: 130645000 }];
      const f = cmd.split("|");
      const zLine = () => `Z|${this.saverCfg ?? "0|1|0"}|${this.saverImg ? 1 : 0}|${this.saverText ?? ""}|${this.saverLogo ?? 1}`;
      if (f[0] === "ss") {
        this.saverCfg = f.slice(1, 4).join("|");
        this.saverText = f[4] ?? "";
        if (f[5] !== undefined) this.saverLogo = +f[5];
        this.send(kiraPacket(zLine()));
        return;
      }
      if (f[0] === "sib") {
        this.saverUp = 0;
        this.send(kiraPacket("Z|ia|0"));
        return;
      }
      if (f[0] === "sid") {
        if (+f[1] === this.saverUp) this.saverUp += atob(f[2]).length;
        this.send(kiraPacket("Z|ia|" + this.saverUp));
        return;
      }
      if (f[0] === "sie") {
        this.saverImg = this.saverUp === 5000;
        if (!this.saverImg) this.send(kiraPacket("err|Bild: unvollständig"));
        this.send(kiraPacket(zLine()));
        return;
      }
      if (f[0] === "six") {
        this.saverImg = false;
        this.send(kiraPacket(zLine()));
        return;
      }
      if (f[0] === "live") {
        if (f.length > 1) this.live = `${f[1]}|${f[2]}|noch nicht gesendet|${f[3]}|${f.slice(4).join("|")}`;
        this.send(kiraPacket("lv|" + (this.live ?? "0|60|noch nicht gesendet||")));
        return;
      }
      if (f[0] === "wifil" || f[0] === "wifid" || f[0] === "wifie") {
        this.wsaved ??= ["Heimnetz", "Handy Sven"];
        if (f[0] === "wifid") this.wsaved.splice(+f[1], 1);
        if (f[0] === "wifie") +f[1] < 0 ? this.wsaved.push(f[3]) : (this.wsaved[+f[1]] = f[3]);
        this.wsaved.forEach((n, i) => this.send(kiraPacket(`Wm|${i}|${n}`)));
        this.send(kiraPacket(`Wm|end|${this.wsaved.length}`));
        return;
      }
      if (f[0] === "sosx" || f[0] === "sosu") {
        this.sosx ??= { mode: 0, mesh: 1, urls: ["", "", ""] };
        if (f[0] === "sosx") Object.assign(this.sosx, { mode: +f[1], mesh: +f[2] });
        else this.sosx.urls[+f[1] - 1] = f.slice(2).join("|");
        this.send(kiraPacket("O|" + (this.sos ?? "5|30|0|SOS! Notfall")));
        this.send(kiraPacket(`Ox|${this.sosx.mode}|${this.sosx.mesh}`));
        this.sosx.urls.forEach((u, i) => this.send(kiraPacket(`Ou|${i + 1}|${u}`)));
        return;
      }
      if (f[0] === "sos") {
        this.sos = f.slice(1).join("|");
        this.send(kiraPacket("O|" + this.sos));
        return;
      }
      if (f[0] === "al") {
        this.alarms = cmd.slice(3);
        this.send(kiraPacket("A|" + this.alarms));
        return;
      }
      if (f[0] === "prof") {
        this.prof = +f[1];
        this.send(kiraPacket(`E|${this.prof}|87|0|${this.gpsRest ?? 1}|23`));
        return;
      }
      if (f[0] === "wifiloc") {
        if (f[1] !== undefined) this.wifiLoc = +f[1];
        this.send(kiraPacket(`WL|${this.wifiLoc ?? 0}|${this.wifiLoc ? "wartet auf GPS" : "aus"}`));
        return;
      }
      if (f[0] === "battnote") {
        if (f[1] !== undefined) this.battNote = +f[1];
        this.send(kiraPacket(`bn|${this.battNote ?? 3}`));
        return;
      }
      if (f[0] === "gpsrest") {
        this.gpsRest = +f[1];
        this.send(kiraPacket(`E|${this.prof ?? 3}|87|0|${this.gpsRest}|23`));
        return;
      }
      if (f[0] === "wpq") {
        this.wps.push({ name: f[1], lat: +f[2], lon: +f[3] });
        return;
      }
      if (f[0] === "wpa") this.wps.push({ name: f[1], lat: +f[2], lon: +f[3] });
      if (f[0] === "wpr") this.wps[+f[1]].name = f[2];
      if (f[0] === "wpd") this.wps.splice(+f[1], 1);
      if (f[0] === "wpx") this.wps = [];
      if (f[0] === "wpg") this.target = this.wps[+f[1]].name;
      const wpl = () => [...this.wps.map((w, i) => `p|${i}|${w.name}|${w.lat}|${w.lon}|0`), `p|end|${this.wps.length}|20|${this.target ?? ""}|${this.follow ?? 0}`];
      if (["wpa", "wpr", "wpd", "wpx", "wpg", "wps", "wpl"].includes(f[0])) {
        wpl().forEach((t) => this.send(kiraPacket(t)));
        return;
      }
      if (f[0] === "mapb") {
        this.mapBytes = 0;
        this.mapTotal = +f[1];
        this.mapUp = true;
        this.send(kiraPacket("k|ready"));
        return;
      }
      if (f[0] === "mapd") {
        if (cmd.length > 233) throw new Error("Paket zu groß: " + cmd.length);
        if (Math.random() < (globalThis.__dropRate ?? 0)) return; // auf dem Weg verloren
        if (+f[1] === this.mapBytes) this.mapBytes += atob(f[2]).length;
        this.send(kiraPacket("k|a|" + this.mapBytes));
        return;
      }
      if (f[0] === "mapq") {
        this.send(kiraPacket(`k|a|${this.mapBytes ?? 0}|${this.mapTotal ?? 0}|${this.mapUp ? 1 : 0}|30|5|0|0`));
        return;
      }
      if (f[0] === "mape") {
        if (this.mapBytes === this.mapTotal) {
          this.map = this.mapBytes;
          this.mapUp = false;
          if (Math.random() < (globalThis.__okDropRate ?? 0)) return; // Antwort verloren
          this.send(kiraPacket("k|ok|" + this.mapBytes));
        } else this.send(kiraPacket("err|Karte: unvollständig"));
        return;
      }
      if (f[0] === "mapi") {
        this.send(kiraPacket(this.map ? `k|info|${this.map}|2|522600000|129500000|524500000|133200000` : "k|none"));
        return;
      }
      if (cmd === "tb") this.tipsUp = "";
      if (cmd.startsWith("tl|")) {
        if (new TextEncoder().encode(cmd).length > 233) throw new Error("Paket zu groß: " + cmd.length);
        this.tipsUp += cmd.slice(3);
      }
      if (cmd === "te") {
        this.tips = this.tipsUp;
        this.send(kiraPacket("T|ok|" + (this.tips.match(/^T/gm) ?? []).length));
        return;
      }
      if (cmd === "tg") {
        if (this.tips) this.send(kiraPacket("T|" + this.tips));
        this.send(kiraPacket("T|end"));
        return;
      }
      if (cmd === "mb") this.menuUp = "";
      if (cmd.startsWith("ml|")) this.menuUp += cmd.slice(3);
      if (cmd === "me") this.menu = this.menuUp;
      if (cmd.startsWith("mapfollow|")) this.follow = +cmd.slice(10);
      // Routen mit Namen (ab 0.7.9)
      this.routes ??= [];
      if (cmd === "rtb" || cmd.startsWith("rtb|")) this.routeUp = { name: cmd.slice(4) || "Route", pts: [] };
      if (cmd.startsWith("rta|")) this.routeUp.pts.push(cmd.slice(4));
      if (cmd === "hb") return void this.send(kiraPacket("hb"));
      if (cmd === "rte") {
        const i = this.routes.findIndex((r) => r.name === this.routeUp.name);
        if (i >= 0) this.routes[i] = this.routeUp;
        else this.routes.push(this.routeUp);
        return void this.send(kiraPacket(`R|ok|${this.routeUp.pts.length}|${this.routes.length}`));
      }
      if (cmd.startsWith("rtd|")) {
        const n = cmd.slice(4);
        this.routes = n ? this.routes.filter((r) => r.name !== n) : [];
        return void this.send(kiraPacket(`R|ok|0|${this.routes.length}`));
      }
      if (cmd === "rtl") {
        for (const r of this.routes) {
          this.send(kiraPacket("R|#|" + r.name));
          for (const p of r.pts) this.send(kiraPacket("R|" + p));
        }
        return void this.send(kiraPacket(`R|end|${this.routes.length}|-1|-1`));
      }
      if (cmd === "tls") {
        ["tk|1|1764300000|40|0", "tk|2|1764390000|40|0", "tk|end"].forEach((t) => this.send(kiraPacket(t)));
        return;
      }
      if (cmd.startsWith("trk|")) {
        const id = +cmd.slice(4);
        const rows = Array.from({ length: 40 }, (_, i) => `${Math.round(523906000 + 40000 * id * Math.sin(i / 6.4))},${Math.round(130645000 + 60000 * (1 - Math.cos(i / 6.4)))},${1764300000 + 90000 * (id - 1) + 30 * i}\n`).join("");
        for (let o = 0; o < rows.length; o += 200) this.send(kiraPacket("t|" + rows.slice(o, o + 200)));
        return void this.send(kiraPacket("t|end|40"));
      }
      const replies = {
        mg: ["M|" + (this.menu ?? "P5\nIsys.info|Info\n"), "M|end"],
        me: ["M|ok"],
        trc: ["t|cleared"],
        pos: ["P|523906000|130645000|1|9|1764300000"],
        trk: (() => {
          // kleiner Rundweg in Potsdam, 40 Punkte im 30-s-Abstand, in Stücken wie das Gerät
          const rows = Array.from({ length: 40 }, (_, i) => `${Math.round(523906000 + 40000 * Math.sin(i / 6.4))},${Math.round(130645000 + 60000 * (1 - Math.cos(i / 6.4)))},${1764300000 + 30 * i}\n`).join("");
          const out = [];
          for (let o = 0; o < rows.length; o += 200) out.push("t|" + rows.slice(o, o + 200));
          return [...out, "t|end|40"];
        })(),
        ui: [this.ui ?? "u|0126345|127|cbgsknm|OK;Ja;Nein;Bin unterwegs"],
        bl: ["b|Watchdog (Task)|1834|142|ThinkKira|1834120|Zeichnen Schoner|0.7.2", "b|Einschalten|-|-|-|-|-|0.7.1", "b|end"],
        wifiscan: ["w|-55|0|Heimnetz", "w|-78|1|Cafe Gast", "w|end|2"],
        get: ["m|meshtastic|" + (window.__mockVersion ?? "0.7.9"), "W|1|1|192.168.178.40", `E|${this.prof ?? 3}|87|0|${this.gpsRest ?? 1}|23`, "O|" + (this.sos ?? "5|30|0|SOS! Notfall"), `Ox|${this.sosx?.mode ?? 0}|${this.sosx?.mesh ?? 1}`, ...[0, 1, 2].map((i) => `Ou|${i + 1}|${this.sosx?.urls[i] ?? ""}`), "A|" + (this.alarms ?? "0700,31,1,Aufstehen"), zLine(), "B|Watchdog (Task)|5400|180"],
        info: ["i|0.2.1|v2|4096|4096|2244|2368|120|8|0|180|87|4012|1", "f|1024"],
        stats: ["s|12|1|5|2|1|1", "h|0a0b0c0d|-91|5.5|12", "r|1|0a0b0c0d|-95|4.0|-93|5.0|30", "s|end"],
        ping: ["r|2|0a0b0c0d|-96|3.5|-94|4.5|0"],
      }[cmd.startsWith("ui|") ? "ui" : cmd];
      (replies ?? []).forEach((t) => this.send(kiraPacket(t)));
    }
  }
  async close() {
    if (this.readable?.locked || this.writable?.locked) throw new TypeError("Failed to execute 'close' on 'SerialPort': Cannot cancel a locked stream");
    this.readable = this.writable = null;
  }
  getInfo() {
    return {};
  }
}

export const fakePort = new FakePort();

// WLAN: Gerät unter https://192.168.178.40 (HTTP-API /api/v1/toradio und /api/v1/fromradio)
const httpPort = new FakePort();
const httpOut = [];
httpPort.send = (bytes) => httpOut.push(bytes.slice(4)); // ohne Seriell-Rahmen
const realFetch = window.fetch.bind(window);
window.fetch = async (url, opt = {}) => {
  const m = String(url).match(/^https?:\/\/192\.168\.178\.40(\/.*)$/);
  if (!m) {
    if (/^https?:\/\/\d+\.\d+\.\d+\.\d+/.test(String(url))) throw new TypeError("Failed to fetch");
    return realFetch(url, opt);
  }
  await new Promise((r) => setTimeout(r, 15));
  // http im Heimnetz geht nur mit Local-Network-Access-Kennzeichnung (sonst blockiert Chrome als Mixed Content)
  if (String(url).startsWith("http:")) {
    if (globalThis.__noLna || opt.targetAddressSpace !== "local") throw new TypeError("Failed to fetch");
    globalThis.__lnaUsed = true;
  }
  if (m[1].startsWith("/api/v1/toradio")) {
    if (opt.method === "PUT") httpPort.handle(new Uint8Array(opt.body));
    return new Response(null, { status: opt.method === "OPTIONS" ? 204 : 200 });
  }
  if (m[1].startsWith("/api/v1/fromradio")) return new Response(httpOut.shift() ?? new Uint8Array(0), { status: 200 });
  return new Response("", { status: 404 });
};
Object.defineProperty(navigator, "serial", {
  value: { requestPort: async () => fakePort, getPorts: async () => [fakePort], addEventListener() {}, removeEventListener() {} },
});
