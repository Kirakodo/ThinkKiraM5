// ThinkKira Designer – geht ohne Gerät. Entwurf bleibt im Browser gespeichert (localStorage),
// Export/Import als Design-Datei. Mit Gerät (USB, Bluetooth, WLAN): Design vom Gerät laden und Änderungen live übertragen.
// Einbettung: <div id="tk-designer"></div> + dieses Modul.
// SPDX-License-Identifier: GPL-3.0-only
import "./shim.js";
import { openSharedPoint } from "./shared-wp.js";
import "./i18n.js";
import { el } from "./form.js";
import {
  DEFAULT_UI,
  checkDesign,
  copy,
  designJson,
  designerView,
  exportDesign,
  parseDesign,
  pickFile,
  parseUi,
  uiCommand,
  menuCommands,
  menuPagesFor,
  tipsCommands,
  tipsToText,
  parseTipsText,
  saverCommand,
  saverImageCommands,
} from "./designer.js";
import { menuToText, parseMenu, menusForVersion } from "./menu-model.js";
import { KiraLink, cleanHost } from "./live.js";
import { deviceBar, barButton, showMsg } from "./devicebar.js";
import { fuerAlleKnopf } from "./fueralle.js";

const KEY = "thinkkira-design";
let root,
  d,
  preview = 0,
  previewMenu = false;

// ---------- Live-Verbindung zum Gerät ----------
const live = {
  status: "nicht verbunden",
  on: localStorage.getItem("tk-designer-live") !== "0", // Änderungen sofort übertragen
  host: localStorage.getItem("tk-wlan-host") ?? "",
  version: null, // ThinkKira-Version im Gerät
  dev: {}, // Design im Gerät: ui, menuText, tips (Text)
  buf: { M: "", T: "" },
  sent: null, // zuletzt aufs Gerät gebracht: { ui, menu, tips }
  timer: null,
};
const link = new KiraLink(onDeviceText, (text, ok) => {
  live.status = text;
  if (ok) {
    live.dev = {};
    live.sent = null;
    ["get", "ui", "mg", "tg"].forEach((c) => link.send(c));
  }
  render();
});
const versionAtLeast = (v, min) => {
  const a = (v ?? "0").split(".").map(Number),
    b = min.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((a[i] || 0) !== b[i]) return (a[i] || 0) > b[i];
  return true;
};
const hasTips = () => versionAtLeast(live.version, "0.4.4");
const hasSaver = () => versionAtLeast(live.version, "0.7.0");
const legacy = () => !versionAtLeast(live.version, "0.7.2"); // vor 0.7.2: 6 Seiten, keine Logo-Einstellung
const legacyKeys = () => !versionAtLeast(live.version, "0.7.4"); // vor 0.7.4: kein Doppelklick
const legacyBar = () => !versionAtLeast(live.version, "0.8.7"); // vor 0.8.7: kein Live-Symbol
const legacyStart = () => !versionAtLeast(live.version, "0.8.25"); // vor 0.8.25: keine Einstellungsseite, weniger Bausteine
const legacyWx = () => !versionAtLeast(live.version, "0.9.1"); // vor 0.9.1: keine Wetter-Seite (7 Seiten)

function onDeviceText(text) {
  const [kind, a, b] = text.split("|");
  const chunk = text.slice(2);
  if (kind === "m") live.version = b;
  else if (kind === "u") live.dev.ui = parseUi(text.split("|").slice(1));
  else if (kind === "Z" && a === "ia") return;
  else if (kind === "Z") {
    const f = text.split("|");
    // ab 0.7.2 folgt nach dem Text noch die Logo-Einstellung (Text enthält nie „|“)
    const withLogo = !legacy() && f.length >= 7;
    live.dev.saver = { timeout: +f[1], style: +f[2], refresh: +f[3], hasImage: f[4] === "1", text: (withLogo ? f.slice(5, -1) : f.slice(5)).join("|"), logo: withLogo ? +f[f.length - 1] : 1 };
  }
  else if (kind === "M") {
    if (chunk === "end") {
      live.dev.menuText = live.buf.M;
      live.buf.M = "";
    } else if (chunk === "ok") msg("Gerät: Seiten, Startseite, Tasten und Menüs übernommen.");
    else live.buf.M += chunk;
  } else if (kind === "T") {
    if (chunk === "end") {
      live.dev.tips = live.buf.T;
      live.buf.T = "";
    } else if (/^ok\|\d+$/.test(chunk)) msg("Gerät: Tipps übernommen.");
    else live.buf.T += chunk;
  } else if (kind === "err") msg("Gerät meldet: " + a, true);
  else return;
  // alles vom Gerät da: als „zuletzt übertragen“ merken, damit live nur Änderungen geschickt werden
  const g = live.dev;
  if (!live.sent && g.ui && g.menuText !== undefined && (g.tips !== undefined || !hasTips()) && (g.saver || !hasSaver())) {
    let menus = null;
    try {
      menus = parseMenu(g.menuText);
    } catch {}
    live.sent = {
      ui: uiCommand(g.ui, legacy(), legacyKeys(), legacyBar(), legacyStart(), legacyWx()),
      menu: menus ? menuToText(menus, menuPagesFor(legacy(), legacyWx())) : g.menuText,
      tips: g.tips ?? "",
      saver: g.saver ? saverCommand(g.saver, legacy()) : "",
      // Bild: nur bekannt, ob eins da ist („device“); ein Bild im Entwurf wird dann einmal übertragen
      img: g.saver?.hasImage ? "device" : "",
    };
    // Bildschirmschoner und Auffrischen sind Geräte-Einstellungen: die vom Gerät übernehmen,
    // sonst würde der Entwurf sie beim Verbinden überschreiben (z. B. „Auffrischen: aus“ wieder auf „normal“)
    if (g.saver) {
      const { timeout, style, refresh, text, logo } = g.saver;
      d.saver = { ...d.saver, timeout, style, refresh, text, ...(legacy() ? {} : { logo }) };
      save();
    }
  }
  render();
}

function deviceDesign() {
  const g = live.dev;
  if (!g.ui) return null;
  let menus;
  try {
    menus = parseMenu(g.menuText ?? "");
  } catch {
    menus = null;
  }
  const saver = g.saver ? { ...g.saver, image: g.saver.hasImage ? d.saver.image : "" } : d.saver;
  return { ...g.ui, menus: menus && menus[5]?.length ? menus : copy(DEFAULT_UI).menus, tips: parseTipsText(g.tips ?? ""), saver };
}

// Entwurf in der Form, wie er ans Gerät geht (zum Vergleichen und Übertragen); null bei ungültigem Entwurf
function currentDevicePayload() {
  const c = copy(d);
  c.menus = menusForVersion(c.menus, live.version);
  if (checkDesign(c)) return null;
  const old = legacy();
  return { ui: uiCommand(c, old, legacyKeys(), legacyBar(), legacyStart(), legacyWx()), menu: menuToText(c.menus, menuPagesFor(old, legacyWx())), tips: tipsToText(c.tips), saver: saverCommand(c.saver, old), img: c.saver.image };
}

// Ganzer Entwurf als Befehle (für „Für alle übernehmen“: andere Geräte desselben Typs)
function alleBefehle() {
  const c = copy(d);
  c.menus = menusForVersion(c.menus, live.version);
  const err = checkDesign(c);
  if (err) throw new Error(err);
  const old = legacy();
  const now = currentDevicePayload();
  const cmds = [now.ui, ...menuCommands(c.menus, old, legacyWx())];
  if (hasTips()) cmds.push(...tipsCommands(c.tips));
  if (hasSaver()) cmds.push(now.saver);
  if (hasSaver() && now.img) cmds.push(...saverImageCommands(now.img));
  return cmds;
}

// Entwurf aufs Gerät: nur die Teile, die sich geändert haben
function pushToDevice(all = false) {
  if (!link.connected) return;
  const c = copy(d);
  c.menus = menusForVersion(c.menus, live.version); // ältere Geräte kennen neue Menü-Aktionen nicht
  const err = checkDesign(c);
  if (err) return msg("Nicht übertragen: " + err, true);
  const old = legacy();
  const now = currentDevicePayload();
  const last = all ? {} : (live.sent ?? {});
  const cmds = [];
  if (now.ui !== last.ui) cmds.push(now.ui);
  if (now.menu !== last.menu) cmds.push(...menuCommands(c.menus, old, legacyWx()));
  if (hasTips() && now.tips !== last.tips) cmds.push(...tipsCommands(c.tips));
  if (hasSaver() && now.saver !== last.saver) cmds.push(now.saver);
  // Bild nur löschen, wenn es hier ausdrücklich entfernt wurde (nicht nur, weil der Entwurf keins hat)
  if (hasSaver() && now.img && now.img !== last.img) cmds.push(...saverImageCommands(now.img));
  else if (hasSaver() && !now.img && last.img && d.saver.removed) {
    cmds.push("six");
    d.saver.removed = false;
  }
  if (!cmds.length) return all ? msg("Das Gerät hat schon diesen Stand.") : null;
  cmds.forEach((x) => link.send(x));
  live.sent = now;
  if (now.ui !== last.ui && now.menu === last.menu) msg("Gerät: Änderung übertragen.");
}

function schedulePush() {
  if (!live.on || !link.connected) return;
  clearTimeout(live.timer);
  live.timer = setTimeout(() => pushToDevice(), 800);
}

let panelOpen = true; // Aufklapp-Bereich unter der Geräte-Leiste

function connectTo(kind) {
  return (async () => {
    try {
      if (kind === "wlan") localStorage.setItem("tk-wlan-host", (live.host = cleanHost(live.host)));
      await link.connect(kind, live.host);
    } catch (e) {
      msg(
        e.unreachable
          ? e.message + " Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden."
          : "Verbindung fehlgeschlagen: " + (e.message ?? e),
        true,
      );
    }
  })();
}

function liveBar() {
  const connected = link.connected;
  const sw = el("input", { type: "checkbox", class: "form-check-input", role: "switch", id: "tk-live" });
  sw.checked = live.on;
  sw.addEventListener("change", () => {
    live.on = sw.checked;
    localStorage.setItem("tk-designer-live", live.on ? "1" : "0");
    if (live.on) pushToDevice();
    render();
  });
  // Gerät aktuell? = zuletzt übertragener/geladener Stand gleich dem Entwurf
  const now = currentDevicePayload();
  const same = !!live.sent && !!now && ["ui", "menu", "tips", "saver"].every((k) => (k === "tips" && !hasTips()) || (k === "saver" && !hasSaver()) || now[k] === live.sent[k]);
  const panel = [
    connected && live.dev.ui ? el("span", { class: "badge mt-2 me-2 " + (same ? "text-bg-success" : "text-bg-warning") }, same ? "Gerät aktuell" : "Gerät weicht ab") : null,
    connected
      ? barButton("Vom Gerät laden", "fa-download", "outline-primary", () => {
          const g = deviceDesign();
          if (!g) return msg("Das Gerät hat sein Design noch nicht geschickt. Bitte kurz warten.", true);
          d = copy(g);
          preview = 0;
          save();
          render();
          msg("Design vom Gerät geladen.");
        })
      : null,
    connected ? barButton("Aufs Gerät übertragen", "fa-upload", "primary", () => pushToDevice(true)) : null,
    connected
      ? fuerAlleKnopf({
          was: "Design (Seiten, Menü, Leiste, Start-Tipps, Bildschirmschoner)",
          gleicherTyp: true,
          klasse: "me-2 mt-2",
          hier: async () => {
            alleBefehle(); // prüft den Entwurf, wirft bei Fehler
            pushToDevice(true);
          },
          senden: (dev, kira) => alleBefehle().forEach(kira),
        })
      : null,
    connected
      ? barButton("Gerät auf Standard", "fa-undo", "outline-secondary", () => {
          if (!confirm("Gerät und Entwurf auf das Standard-Design zurücksetzen?")) return;
          d = copy(DEFAULT_UI);
          preview = 0;
          save();
          pushToDevice(true);
          render();
        })
      : null,
    connected ? el("div", { class: "form-check form-switch mt-2 ms-2 mb-0" }, sw, el("label", { class: "form-check-label", for: "tk-live" }, "Änderungen sofort übertragen")) : null,
    connected && !hasTips() && live.version ? el("div", { class: "form-text w-100 mt-1" }, "Tipps brauchen ThinkKira 0.4.4 oder neuer.") : null,
  ];
  return deviceBar({
    connected,
    busy: !!link.device && !connected,
    status: live.status,
    version: live.version,
    host: live.host,
    onHost: (v) => (live.host = v),
    connect: connectTo,
    disconnect: () => link.disconnect(),
    onError: (t) => msg(t, true),
    hint: "Ohne Gerät: Entwurf bleibt im Browser gespeichert. Mit Gerät (USB, Bluetooth oder WLAN) Design laden und Änderungen sofort übertragen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.",
    panel,
    panelTitle: "Design",
    panelOpen,
    onPanel: (v) => {
      panelOpen = v;
      render();
    },
  });
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    // copy(): ältere Entwürfe ohne Bildschirmschoner/Tipps bekommen die Standardwerte (sonst lädt der Designer nicht)
    if (raw) return copy(parseDesign(raw));
  } catch {}
  return copy(DEFAULT_UI);
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(designJson(d)));
  } catch {}
}

const msg = (text, bad = false) => showMsg(text, bad);

function render() {
  const view = designerView({
    d,
    preview,
    hint: (t) => el("div", { class: "form-text mb-2" }, t),
    changed: () => {
      save();
      render();
      schedulePush();
    },
    typed: () => {
      save();
      schedulePush();
    },
    setPreview: (i) => {
      preview = i;
      render();
    },
    previewMenu,
    setPreviewMenu: (b) => {
      previewMenu = b;
      render();
    },
    actions: [
      barButton("Exportieren", "fa-file-export", "outline-primary", () => {
        const err = checkDesign(d);
        if (err) return msg(err, true);
        save();
        exportDesign(d);
        msg("Design-Datei gespeichert.");
      }),
      barButton("Importieren", "fa-file-import", "outline-primary", async () => {
        const f = await pickFile();
        if (!f) return;
        try {
          const u = parseDesign(await f.text());
          // ältere Dateien ohne Tipps/Bildschirmschoner: die bisherigen behalten
          d = copy({ ...u, tips: u.tips ?? d.tips, saver: u.saver ?? d.saver });
          preview = 0;
          save();
          render();
          schedulePush();
          msg("Design „" + f.name + "“ geladen.");
        } catch (e) {
          msg(e.message, true);
        }
      }),
      barButton("Standard", "fa-undo", "outline-secondary", () => {
        if (!confirm("Den Entwurf auf das Standard-Design zurücksetzen?" + (link.connected && live.on ? " Mit „Änderungen sofort übertragen“ geht das auch aufs Gerät." : ""))) return;
        d = copy(DEFAULT_UI);
        preview = 0;
        save();
        render();
        schedulePush();
      }),
    ],
  });
  root.replaceChildren(
    el("p", { class: "text-muted" }, "Hier stellst du die Oberfläche des ThinkKira ein, mit oder ohne Gerät. Der Entwurf bleibt in diesem Browser gespeichert."),
    liveBar(),
    view,
  );
}

function start() {
  root = document.getElementById("tk-designer");
  if (!root) return;
  d = load();
  try {
    render();
  } catch (e) {
    // gespeicherter Entwurf passt nicht (mehr): mit dem Standard neu beginnen statt hängen zu bleiben
    console.error("ThinkKira Designer:", e);
    d = copy(DEFAULT_UI);
    save();
    render();
    msg("Der gespeicherte Entwurf ließ sich nicht öffnen. Der Designer startet mit dem Standard-Design.", true);
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();

openSharedPoint(); // „An Gerät“ von der Live-Seite: zum Reiter Karte
