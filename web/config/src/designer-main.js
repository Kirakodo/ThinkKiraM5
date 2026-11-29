// ThinkKira Designer – geht ohne Gerät. Entwurf bleibt im Browser gespeichert (localStorage),
// Export/Import als Design-Datei. Mit Gerät (USB, Bluetooth, WLAN): Design vom Gerät laden und Änderungen live übertragen.
// Einbettung: <div id="tk-designer"></div> + dieses Modul.
// SPDX-License-Identifier: GPL-3.0-only
import "./shim.js";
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
  tipsCommands,
  tipsToText,
  parseTipsText,
  saverCommand,
  saverImageCommands,
} from "./designer.js";
import { menuToText, parseMenu, menusForVersion } from "./menu-model.js";
import { KiraLink, cleanHost } from "./live.js";

const KEY = "thinkkira-design";
let root,
  d,
  preview = 0,
  previewMenu = false,
  msgTimer;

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
      ui: uiCommand(g.ui, legacy(), legacyKeys()),
      menu: menus ? menuToText(menus, legacy() ? 6 : 7) : g.menuText,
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

// Entwurf aufs Gerät: nur die Teile, die sich geändert haben
function pushToDevice(all = false) {
  if (!link.connected) return;
  const c = copy(d);
  c.menus = menusForVersion(c.menus, live.version); // ältere Geräte kennen neue Menü-Aktionen nicht
  const err = checkDesign(c);
  if (err) return msg("Nicht übertragen: " + err, true);
  const old = legacy();
  const now = { ui: uiCommand(c, old, legacyKeys()), menu: menuToText(c.menus, old ? 6 : 7), tips: tipsToText(c.tips), saver: saverCommand(c.saver, old), img: c.saver.image };
  const last = all ? {} : (live.sent ?? {});
  const cmds = [];
  if (now.ui !== last.ui) cmds.push(now.ui);
  if (now.menu !== last.menu) cmds.push(...menuCommands(c.menus, old));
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

function liveBar() {
  const connected = link.connected;
  const busy = !!link.device && !connected;
  const hostInp = el("input", { type: "text", class: "form-control form-control-sm", placeholder: "Adresse im WLAN", value: live.host, "aria-label": "Adresse des Geräts im WLAN" });
  hostInp.addEventListener("input", () => (live.host = hostInp.value));
  const go = (kind) => async () => {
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
  };
  const sw = el("input", { type: "checkbox", class: "form-check-input", role: "switch", id: "tk-live" });
  sw.checked = live.on;
  sw.addEventListener("change", () => {
    live.on = sw.checked;
    localStorage.setItem("tk-designer-live", live.on ? "1" : "0");
    if (live.on) pushToDevice();
    render();
  });
  return el(
    "div",
    { class: "card card-body mb-3" },
    el(
      "div",
      { class: "d-flex flex-wrap gap-2 align-items-center" },
      el("span", { class: "fw-bold me-1" }, "Gerät:"),
      ...(connected || busy
        ? []
        : [
            "serial" in navigator ? button("USB", "fa-plug", "primary", go("serial")) : null,
            "bluetooth" in navigator ? button("Bluetooth", "fa-plug", "primary", go("ble")) : null,
            el("div", { class: "input-group input-group-sm w-auto mt-2" }, hostInp, el("button", { type: "button", class: "btn btn-primary", onclick: go("wlan") }, el("i", { class: "fas fa-wifi me-1" }), "WLAN")),
          ]),
      connected || busy ? button("Trennen", "fa-times", "outline-secondary", () => link.disconnect()) : null,
      el("span", { class: "badge mt-2 " + (connected ? "text-bg-success" : "text-bg-secondary") }, live.status + (connected && live.version ? " · ThinkKira " + live.version : "")),
    ),
    connected
      ? el(
          "div",
          { class: "d-flex flex-wrap gap-2 align-items-center mt-1" },
          el("div", { class: "form-check form-switch mt-2 me-2" }, sw, el("label", { class: "form-check-label", for: "tk-live" }, "Live: Änderungen sofort aufs Gerät")),
          button("Design vom Gerät laden", "fa-download", "outline-secondary", () => {
            const g = deviceDesign();
            if (!g) return msg("Das Gerät hat sein Design noch nicht geschickt. Bitte kurz warten.", true);
            d = copy(g);
            preview = 0;
            save();
            render();
            msg("Design vom Gerät geladen.");
          }),
          live.on ? null : button("Jetzt aufs Gerät übertragen", "fa-upload", "primary", () => pushToDevice(true)),
          hasTips() || !live.version ? null : el("span", { class: "small text-muted mt-2" }, "Tipps brauchen ThinkKira 0.4.4 oder neuer."),
        )
      : el("div", { class: "form-text" }, "Optional: Gerät verbinden, um sein Design zu laden und Änderungen live zu sehen. Für WLAN steht die Adresse auf dem Gerät unter Menü → WLAN & Web."),
  );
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

function msg(text, bad = false) {
  const t = root.querySelector(".tk-msg");
  t.replaceChildren(el("div", { class: "alert py-2 mb-3 " + (bad ? "alert-danger" : "alert-success") }, text));
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => t.replaceChildren(), 5000);
}

const button = (text, ic, kind, onclick) =>
  el("button", { type: "button", class: "btn btn-sm btn-" + kind + " me-2 mt-2", onclick }, el("i", { class: "fas " + ic + " me-1" }), text);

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
      button("Design herunterladen", "fa-download", "primary", () => {
        const err = checkDesign(d);
        if (err) return msg(err, true);
        save();
        exportDesign(d);
        msg("Design-Datei gespeichert. Übertragen: Konfigurator → ThinkKira → „Design-Datei ans Gerät übertragen“.");
      }),
      button("Design hochladen (weiter bearbeiten)", "fa-upload", "outline-secondary", async () => {
        const f = await pickFile();
        if (!f) return;
        try {
          const u = parseDesign(await f.text());
          // ältere Dateien ohne Tipps/Bildschirmschoner: die bisherigen behalten
          d = copy({ ...u, tips: u.tips ?? d.tips, saver: u.saver ?? d.saver });
          preview = 0;
          save();
          render();
          msg("Design „" + f.name + "“ geladen.");
        } catch (e) {
          msg(e.message, true);
        }
      }),
      button("Standard", "fa-magic", "outline-secondary", () => {
        d = copy(DEFAULT_UI);
        preview = 0;
        save();
        render();
      }),
    ],
  });
  root.replaceChildren(
    el("p", { class: "text-muted" }, "Hier stellst du die Oberfläche des ThinkKira ein, mit oder ohne Gerät. Der Entwurf bleibt in diesem Browser gespeichert."),
    liveBar(),
    root.querySelector(".tk-msg") ?? el("div", { class: "tk-msg" }), // Meldung bleibt beim Neuzeichnen stehen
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
