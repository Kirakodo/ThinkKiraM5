// ThinkKira Loader – Firmware aus dem neuesten GitHub-Release per USB aufspielen,
// komplettes Geräte-Backup (Flash-Abbild) sichern und zurückspielen. Komplett auf Deutsch.
// Einbettung: <div id="tk-loader" data-firmware="/pfad/zu/firmware.php"></div> + dieses Modul + CSS.
// SPDX-License-Identifier: GPL-3.0-only
import "./shim.js";
import { openSharedPoint } from "./shared-wp.js";
import { getLang, setLang } from "./i18n.js";
import "./loader.css";
import { ESPLoader, Transport } from "esptool-js";
import { el, fehlerText, deFehler } from "./form.js";
import { readBootInfo, readRuntimeInfo } from "./deviceinfo.js";
import { closePort } from "./serial.js";
import { deviceBar, showMsg } from "./devicebar.js";

let root, fw, manifest;
let busy = false;
const ui = {};
const SIZES = { "2MB": 2, "4MB": 4, "8MB": 8, "16MB": 16, "32MB": 32 };
const READ_CHUNK = 0x40000; // 256 KB je Lesevorgang

function setStatus(text, kind = "") {
  // kind: "" (Info), "ok" (fertig), "bad" (Fehler)
  const cls = { ok: "alert alert-success", bad: "alert alert-danger" }[kind] || "text-muted";
  ui.status.className = "mt-3 mb-0 " + cls;
  ui.status.textContent = text;
  if (kind === "ok" || kind === "bad") showMsg(text, kind === "bad"); // Ergebnis zusätzlich wie überall unten rechts
}
function setProgress(pct, done = false) {
  ui.progress.classList.toggle("d-none", pct <= 0);
  ui.bar.className = done ? "progress-bar bg-success" : "progress-bar progress-bar-striped progress-bar-animated";
  ui.bar.style.width = pct + "%";
  ui.bar.textContent = pct + " %";
  ui.progress.setAttribute("aria-valuenow", String(pct));
}
function setBusy(b) {
  busy = b;
  const usb = "serial" in navigator;
  const src = ui.src?.value || "tk:latest";
  ui.btn.disabled = b || !usb || (src === "tk:latest" && !manifest) || (src === "file" && !ui.own.files?.[0]);
  ui.backup.disabled = b || !usb;
  ui.restore.disabled = b || !usb;
  ui.read.disabled = b || !usb;
  if (ui.logBtn) ui.logBtn.disabled = (b && !logOn) || !usb;
}

// ---------- Geräte-Infos anzeigen ----------
let lastInfo = [];
function showInfo(sections, append = false) {
  lastInfo = append ? lastInfo.concat(sections) : sections;
  const cards = lastInfo.map(([title, rows]) =>
    el(
      "div",
      { class: "col-lg-6" },
      el(
        "fieldset",
        { class: "border rounded p-3 h-100" },
        el("legend", { class: "float-none w-auto px-1 fs-6 fw-bold" }, title),
        el(
          "table",
          { class: "table table-sm mb-0" },
          el("tbody", {}, ...rows.map(([k, v]) => el("tr", {}, el("th", { class: "fw-normal text-muted w-50" }, k), el("td", {}, v)))),
        ),
      ),
    ),
  );
  const save = el("button", { type: "button", class: "btn btn-sm btn-outline-secondary mt-3", onclick: saveInfo }, el("i", { class: "fas fa-file-download me-1" }), "Infos als Datei speichern");
  ui.info.replaceChildren(el("h6", { class: "fw-bold mt-4" }, "Geräte-Infos"), el("div", { class: "row g-3" }, ...cards), save);
  renderBar();
}
// Nach Update/Neustart: alte Geräte-Infos und Fortschritt weg, damit nichts mehr nach „verbunden“ aussieht
function resetView() {
  lastInfo = [];
  ui.info.replaceChildren();
  renderBar();
  setProgress(100, true);
  setTimeout(() => !busy && setProgress(0), 4000);
}
function saveInfo() {
  const lines = ["ThinkKira – Geräte-Infos (" + new Date().toLocaleString("de-DE") + ")", ""];
  for (const [title, rows] of lastInfo) {
    lines.push("== " + title + " ==");
    for (const [k, v] of rows) lines.push(k + ": " + v);
    lines.push("");
  }
  download(new TextEncoder().encode(lines.join("\n")), "thinkkira-geraeteinfo.txt");
}

async function loadManifest() {
  try {
    const r = await fetch(fw + "?asset=manifest.json", { cache: "no-store" });
    manifest = await r.json();
    ui.version.textContent = manifest.version;
    if (manifest.release_url) ui.gh.href = manifest.release_url;
  } catch {
    manifest = null;
    ui.version.textContent = "nicht erreichbar";
    setStatus("Das neueste Release konnte nicht geladen werden. Backup geht trotzdem.", "bad");
  }
  setBusy(busy);
  loadSources();
}

// Port wählen, mit dem ESP32-S3 im Bootmodus verbinden. Gibt { loader, transport } zurück.
// Gewählter USB-Port (Geräte-Leiste „USB“); null = nicht verbunden
let dev = null, panelOpen = true;
async function pickPort() {
  const port = await navigator.serial.requestPort();
  const i = port.getInfo?.() ?? {};
  dev = { port, vid: i.usbVendorId, pid: i.usbProductId };
  renderBar();
  return port;
}
// Nach einem Neustart meldet sich das Gerät per USB neu an: dann den Port mit gleicher Kennung wieder nehmen
async function devicePort() {
  if (!dev) return pickPort();
  const ports = await navigator.serial.getPorts();
  if (ports.includes(dev.port)) return dev.port;
  const same = ports.find((p) => {
    const i = p.getInfo?.() ?? {};
    return i.usbVendorId === dev.vid && i.usbProductId === dev.pid;
  });
  if (same) return (dev.port = same);
  return pickPort();
}
// Kurzinfo für die Leiste aus „Gerät auslesen“: ThinkKira-Version bzw. Firmware und Flash-Größe
function devSummary() {
  const v = (k) => lastInfo.flatMap(([, rows]) => rows).find(([n]) => n === k)?.[1];
  return [v("ThinkKira-Version") ? "ThinkKira " + v("ThinkKira-Version") : v("Meshtastic-Firmware") ? "Meshtastic " + v("Meshtastic-Firmware") : null, v("Flash-Größe")].filter(Boolean).join(" · ");
}
function disconnectBar() {
  if (busy) return;
  dev = null;
  lastInfo = [];
  ui.info.replaceChildren();
  setStatus("");
  renderBar();
}
function renderBar() {
  if (!ui.bar0) return;
  ui.bar0.replaceChildren(
    deviceBar({
      connected: !!dev,
      busy: false,
      status: dev ? "verbunden (USB)" + (devSummary() ? " · " + devSummary() : "") : "nicht verbunden",
      kinds: ["serial"],
      connect: async () => {
        try {
          await pickPort();
          readDevice(); // gleich Version, Speicher und Einstellungen zeigen
        } catch (e) {
          if (e?.name !== "NotFoundError") setStatus(errorText(e), "bad");
        }
      },
      disconnect: disconnectBar,
      onError: (t) => setStatus(t, "bad"),
      hint: "ThinkNode M5 per USB-C anschließen und „USB“ klicken. Danach erscheinen die Aktionen.",
      panelTitle: "Mit dem Gerät",
      panel: [ui.btn, ui.read, ui.backup, ui.restore, ui.logBtn].map((b) => (b.classList.add("btn-sm", "me-2", "mt-2"), b)),
      panelOpen,
      onPanel: (v) => {
        panelOpen = v;
        renderBar();
      },
    }),
  );
  setBusy(busy);
}

async function connect() {
  setStatus("Verbinde …");
  const port = await devicePort();
  if (port.readable || port.writable) await closePort(port); // von einem früheren Versuch noch offen
  setStatus("Verbinde mit dem Gerät …");
  const transport = new Transport(port, false);
  const loader = new ESPLoader({
    transport,
    baudrate: 921600,
    terminal: { clean() {}, write() {}, writeLine() {} },
  });
  try {
    const chip = await loader.main();
    if (!/ESP32-S3/i.test(chip)) throw deFehler("Falscher Chip: " + chip + " (erwartet ESP32-S3)");
  } catch (e) {
    await release({ transport, port });
    throw e;
  }
  return { loader, transport, port };
}

// Verbindung sicher freigeben. Nach dem Neustart des Geräts kann disconnect() hängen bleiben (Anschluss weg):
// dann nach 3 s den Port direkt schließen, damit Konfigurator und Karte ihn wieder öffnen können.
async function release(conn) {
  if (!conn?.transport) return;
  const timeout = new Promise((r) => setTimeout(() => r("timeout"), 3000));
  await Promise.race([conn.transport.disconnect().catch(() => {}), timeout]);
  if (conn.port?.readable || conn.port?.writable) await closePort(conn.port); // noch offen: direkt schließen
}

function errorText(e) {
  console.error(e);
  return "Fehler: " + fehlerText(e);
}

async function run(task) {
  if (busy) return;
  setBusy(true);
  setProgress(0);
  let conn;
  try {
    await task((c) => (conn = c));
  } catch (e) {
    setStatus(errorText(e), "bad");
  } finally {
    await release(conn);
    setBusy(false);
  }
}

async function writeImage(loader, data, address, erase) {
  if (erase) {
    setStatus("Gerät wird komplett gelöscht (ca. 20 s) …");
    await loader.eraseFlash();
  }
  setStatus("Wird geschrieben …");
  try {
    await loader.writeFlash({
      fileArray: [{ data, address }],
      flashSize: "keep",
      flashMode: "keep",
      flashFreq: "keep",
      eraseAll: false,
      compress: true,
      reportProgress: (_i, written, total) => setProgress(Math.round((written / total) * 100)),
    });
  } catch (e) {
    // Abbruch mitten im Schreiben (Kabel, USB): das Gerät startet dann evtl. nicht mehr, lässt sich aber immer neu bespielen
    throw deFehler(
      fehlerText(e) +
        " – Das Schreiben wurde unterbrochen. Kein Problem: USB wieder anstecken und einfach nochmal installieren.",
    );
  }
  setStatus("Neustart …");
  await rebootToFirmware(loader);
  setProgress(100, true);
}

// Neustart in die Firmware. Der übliche Weg (RTS-Leitung) lässt den ESP32-S3 über die eingebaute USB-Schnittstelle
// manchmal im Bootmodus hängen. Wie esptool: „Bootmodus erzwingen“ löschen und per RTC-Watchdog neu starten.
async function rebootToFirmware(loader) {
  const RTC = 0x60008000;
  try {
    await loader.writeReg(RTC + 0x12c, 0, 0x1); // RTC_CNTL_OPTION1: FORCE_DOWNLOAD_BOOT aus
    await loader.writeReg(RTC + 0xb0, 0x50d83aa1); // Watchdog entsperren
    await loader.writeReg(RTC + 0x9c, 2000); // Zeit bis zum Auslösen
    await loader.writeReg(RTC + 0x98, (1 << 31) | (5 << 28) | (1 << 8) | 2); // einschalten: Systemneustart
    await loader.writeReg(RTC + 0xb0, 0); // sperren
    await new Promise((r) => setTimeout(r, 300));
  } catch (e) {
    // Gerät ist schon weg (Neustart läuft) oder kein ESP32-S3: klassischer Weg
    console.warn("Watchdog-Neustart:", e);
    await loader.after().catch(() => {});
  }
}

// Firmware-Quellen für die Auswahl: neueste/ältere ThinkKira-Versionen, Meshtastic-Original, eigene Datei
async function loadSources() {
  const [rel, mt] = await Promise.all([
    fetch(fw + "?releases=1").then((r) => (r.ok ? r.json() : [])).catch(() => []),
    fetch(fw + "?mt=info").then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]);
  const keep = ui.src.value;
  const opts = [el("option", { value: "tk:latest" }, "ThinkKira " + (manifest?.version ?? "") + " (neueste, empfohlen)")];
  const old = (Array.isArray(rel) ? rel : []).filter((r) => r.tag.slice(1) !== manifest?.version);
  if (old.length) opts.push(el("optgroup", { label: "Ältere ThinkKira-Versionen" }, ...old.map((r) => el("option", { value: "tk:" + r.tag }, "ThinkKira " + r.tag.slice(1) + (r.date ? " vom " + r.date.split("-").reverse().join(".") : "")))));
  if (mt?.version) {
    const g = el("optgroup", { label: "Original Meshtastic (ohne ThinkKira-Funktionen)" }, el("option", { value: "mt:m5" }, "Meshtastic " + mt.version));
    if (mt.inkhud) g.append(el("option", { value: "mt:m5-inkhud" }, "Meshtastic " + mt.version + " mit InkHUD-Anzeige"));
    opts.push(g);
  }
  opts.push(el("option", { value: "file" }, "Eigene Firmware-Datei (.bin) vom PC …"));
  ui.src.replaceChildren(...opts);
  ui.src.value = [...ui.src.querySelectorAll("option")].some((o) => o.value === keep) ? keep : "tk:latest";
  sourceChanged();
}

// „Gerät vorher komplett löschen“: nur anhaken, wenn das Release es verlangt (manifest.json: erase_required)
let eraseSeq = 0;
async function eraseCheck(v) {
  const seq = ++eraseSeq;
  let need = false;
  if (v === "tk:latest") need = !!manifest?.erase_required;
  else if (v.startsWith("tk:"))
    need = await fetch(fw + "?tag=" + encodeURIComponent(v.slice(3)) + "&asset=manifest.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => !!m?.erase_required)
      .catch(() => false);
  if (seq !== eraseSeq) return; // inzwischen andere Auswahl
  ui.erase.checked = need;
  ui.eraseHint.textContent = need ? "Diese Version verlangt ein komplettes Löschen. Vorher „Backup erstellen“ empfohlen." : "";
  ui.eraseHint.classList.toggle("d-none", !need);
}

function sourceChanged() {
  const v = ui.src.value;
  eraseCheck(v);
  ui.ownBox.classList.toggle("d-none", v !== "file");
  ui.srcHint.textContent = v.startsWith("mt:")
    ? "Achtung: Mit der originalen Meshtastic-Firmware fehlen Kira-Funk, eigene Oberfläche, Navigation und Offline-Karte. Zurück zu ThinkKira geht jederzeit hier im Loader."
    : v === "file"
      ? "Erlaubt sind komplette Abbilder (*.factory.bin, an Adresse 0) und reine App-Dateien (*.bin, an Adresse 0x10000). Nur Dateien für den ESP32-S3 im ThinkNode M5 verwenden!"
      : v !== "tk:latest"
        ? "Ältere Version: nur nötig, wenn die neueste Probleme macht. Einstellungen können dabei verloren gehen."
        : "";
  setBusy(busy);
}

// Adresse einer Datei bestimmen: Abbild mit Partitionstabelle → 0, App-Abbild (0xE9) → 0x10000
function imageAddress(data) {
  if (data.length > 0x8002 && data[0] === 0xe9 && data[0x8000] === 0xaa && data[0x8001] === 0x50) return 0;
  if (data.length > 0x1000 && data[0] === 0xe9) return 0x10000;
  throw deFehler("Die Datei ist keine ESP32-Firmware (.bin).");
}

async function fetchBin(url) {
  setStatus("Firmware wird geladen …");
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw deFehler("Download fehlgeschlagen (" + res.status + ")");
  return new Uint8Array(await res.arrayBuffer());
}

function install() {
  const src = ui.src.value;
  const own = ui.own.files?.[0];
  run(async (keep) => {
    let data, address = 0, name;
    if (src === "tk:latest") {
      const part = manifest?.builds?.[0]?.parts?.[0];
      if (!part) throw deFehler("Das neueste Release ist nicht erreichbar.");
      data = await fetchBin(new URL(part.path, new URL(fw + "?asset=manifest.json", location.href)).href);
      address = part.offset ?? 0;
      name = "ThinkKira " + manifest.version;
    } else if (src.startsWith("tk:")) {
      data = await fetchBin(fw + "?tag=" + encodeURIComponent(src.slice(3)) + "&asset=thinkkira-m5.factory.bin");
      name = "ThinkKira " + src.slice(4);
    } else if (src.startsWith("mt:")) {
      data = await fetchBin(fw + "?mt=" + encodeURIComponent(src.slice(3)));
      name = "Meshtastic" + (src === "mt:m5-inkhud" ? " (InkHUD)" : "");
    } else {
      if (!own) throw deFehler("Bitte zuerst eine Firmware-Datei wählen.");
      data = new Uint8Array(await own.arrayBuffer());
      address = imageAddress(data);
      name = "„" + own.name + "“";
    }
    if (data.length < 0x1000 || data[0] !== 0xe9) throw deFehler("Die geladene Datei ist keine gültige Firmware.");
    const conn = keep(await connect());
    const { loader } = conn;
    setStatus("Lese Geräte-Infos vor dem Update …");
    showInfo((await readBootInfo(loader)).sections);
    await writeImage(loader, data, address, ui.erase.checked && address === 0);
    await release(conn); // Gerät startet neu: Anschluss sofort freigeben
    keep(null);
    resetView();
    if (src.startsWith("tk:")) {
      // Sprache am Gerät wie hier gewählt (ab 0.8.3; ältere Versionen ignorieren den Befehl)
      setStatus("Sprache am Gerät wird eingestellt …");
      const rt = await readRuntimeInfo(conn.port, () => {}, 9000, ["lang|" + getLang()]).catch(() => null);
      if (rt) showInfo(rt);
    }
    setStatus("Fertig! " + name + " ist installiert. Das Gerät startet neu, die Verbindung ist getrennt. Für aktuelle Geräte-Infos „Gerät auslesen“.", "ok");
  });
}

function download(data, name) {
  const url = URL.createObjectURL(new Blob([data], { type: "application/octet-stream" }));
  const a = el("a", { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// Ein Backup ist ein komplettes Abbild samt Schlüssel. Auf einem anderen Gerät hätten danach beide dieselbe Mesh-Nummer.
// Die MAC-Adresse steht im Dateinamen, daran ist das Gerät zu erkennen (ältere Backups haben sie nicht).
const macTeil = (mac) => String(mac).replace(/[^0-9a-f]/gi, "").toLowerCase();
const MESH_HINWEIS = "Gib diesem Gerät danach im Konfigurator unter „Sicherheit“ eine neue Mesh-Nummer, sonst gelten beide im Mesh als ein Gerät.";

function backup() {
  run(async (keep) => {
    const { loader } = keep(await connect());
    setStatus("Lese Geräte-Infos …");
    const bi = await readBootInfo(loader);
    showInfo(bi.sections);
    const mac = macTeil(await loader.chip.readMac(loader));
    const sizeStr = bi.flashSize || "4MB";
    const total = (SIZES[sizeStr] || 4) * 1024 * 1024;
    const image = new Uint8Array(total);
    setStatus("Backup wird gelesen (" + sizeStr.replace("MB", " MB") + ", ca. 1–2 Minuten) …");
    for (let addr = 0; addr < total; addr += READ_CHUNK) {
      const len = Math.min(READ_CHUNK, total - addr);
      image.set(await loader.readFlash(addr, len), addr);
      setProgress(Math.round(((addr + len) / total) * 100));
    }
    await rebootToFirmware(loader);
    setProgress(100, true);
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    download(image, "thinkkira-backup-" + mac + "-" + stamp + ".bin");
    setStatus("Backup gespeichert (" + sizeStr.replace("MB", " MB") + "). Die Datei enthält alles: Firmware, Einstellungen, Designer-Menüs, Offline-Karte, Wegpunkte, Routen, Tracks, Knoten und Schlüssel – sicher aufbewahren!", "ok");
  });
}

function readDevice() {
  run(async (keep) => {
    const conn = keep(await connect());
    setStatus("Lese Chip, Speicher und installierte Firmware …");
    setProgress(30);
    showInfo((await readBootInfo(conn.loader)).sections);
    setProgress(50);
    await rebootToFirmware(conn.loader); // Neustart in die Firmware
    await release(conn);
    keep(null);
    const rt = await readRuntimeInfo(conn.port, (t) => setStatus(t));
    setProgress(100, true);
    if (rt) {
      showInfo(rt, true);
      setStatus("Gerät ausgelesen. Nichts wurde verändert.", "ok");
    } else {
      showInfo([["Laufende Firmware", [["Status", "hat beim Auslesen nicht geantwortet"]]]], true);
      setStatus(
        "Chip und Speicher ausgelesen, nichts wurde verändert. Die laufende Firmware hat nach dem Neustart nicht rechtzeitig geantwortet. Das heißt nicht, dass keine Firmware drauf ist: Zeigt das Display die ThinkKira-Oberfläche, ist alles in Ordnung. Die genaue Version steht im Konfigurator unter ThinkKira.",
        "ok",
      );
    }
  });
}

function restore() {
  ui.file.value = "";
  ui.file.click();
}

function restoreFile() {
  const f = ui.file.files?.[0];
  if (!f) return;
  run(async (keep) => {
    const data = new Uint8Array(await f.arrayBuffer());
    if (data.length < 0x10000 || data.length % 0x1000) throw deFehler("Die Datei ist kein vollständiges Backup.");
    const conn = keep(await connect());
    const von = f.name.match(/backup-([0-9a-f]{12})-/)?.[1];
    const fremd = von && von !== macTeil(await conn.loader.chip.readMac(conn.loader));
    if (fremd && !confirm("Dieses Backup stammt von einem anderen Gerät. Trotzdem zurückspielen? " + MESH_HINWEIS)) {
      await rebootToFirmware(conn.loader);
      return setStatus("Abgebrochen. Nichts wurde verändert.");
    }
    await writeImage(conn.loader, data, 0, false);
    await release(conn);
    keep(null);
    resetView();
    setStatus("Backup „" + f.name + "“ wurde zurückgespielt. Das Gerät startet neu, die Verbindung ist getrennt." + (fremd ? " " + MESH_HINWEIS : von ? "" : " Stammt es von einem anderen Gerät? " + MESH_HINWEIS), "ok");
  });
}


// ---------- Geräte-Log mitlesen (z. B. Updater: der zeigt auf dem Display nichts) ----------
// Startet das Gerät neu, meldet sich der USB-Anschluss kurz ab: dann wartet das Log und liest danach weiter.
let logPort = null, logReader = null, logOn = false, logId = null;
const logLines = [];
function logAdd(l) {
  logLines.push(new Date().toLocaleTimeString("de-DE") + "  " + l.replace(/\x1b\[[0-9;]*m/g, ""));
  if (logLines.length > 2000) logLines.splice(0, logLines.length - 2000);
  ui.logPre.textContent = logLines.slice(-300).join("\n");
  ui.logPre.scrollTop = ui.logPre.scrollHeight;
}
async function logFindPort() {
  for (let i = 0; i < 240 && logOn; i++) {
    const p = (await navigator.serial.getPorts()).find((x) => {
      const n = x.getInfo?.() ?? {};
      return x === logPort || (logId && n.usbVendorId === logId.vid && n.usbProductId === logId.pid);
    });
    if (p) {
      try {
        if (p.readable) await closePort(p);
        await p.open({ baudRate: 115200 });
        return p;
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return null;
}
async function logToggle() {
  if (logOn) return logStop();
  try {
    logPort = await devicePort();
    const n = logPort.getInfo?.() ?? {};
    logId = n.usbVendorId ? { vid: n.usbVendorId, pid: n.usbProductId } : null;
    if (logPort.readable) await closePort(logPort);
    await logPort.open({ baudRate: 115200 });
  } catch (e) {
    logPort = null;
    return setStatus("Log: " + errorText(e), "bad");
  }
  logOn = true;
  setBusy(true);
  ui.logBtn.disabled = false;
  ui.logBtn.lastChild.textContent = "Log beenden";
  ui.logBox.classList.remove("d-none");
  while (logOn && logPort) {
    const dec = new TextDecoder();
    let rest = "";
    logReader = logPort.readable.getReader();
    try {
      for (;;) {
        const { value, done } = await logReader.read();
        if (done) break;
        const parts = (rest + dec.decode(value, { stream: true })).split(/\r?\n/);
        rest = parts.pop();
        parts.forEach(logAdd);
      }
    } catch {}
    try {
      logReader.releaseLock();
    } catch {}
    logReader = null;
    if (!logOn) break;
    logAdd("--- Verbindung weg (Neustart?), Log wartet auf das Gerät ---");
    await closePort(logPort);
    logPort = await logFindPort();
    if (logPort) logAdd("--- wieder verbunden ---");
  }
  if (logOn) await logStop();
}
async function logStop() {
  logOn = false;
  const port = logPort;
  logPort = null;
  try {
    await logReader?.cancel();
  } catch {}
  try {
    logReader?.releaseLock();
  } catch {}
  logReader = null;
  await closePort(port);
  ui.logBtn.lastChild.textContent = "Log mitlesen";
  setBusy(false);
}
function logSave() {
  download(new TextEncoder().encode(logLines.join("\n") + "\n"), "thinkkira-log.txt");
}

export function mount(target = "#tk-loader") {
  root = typeof target === "string" ? document.querySelector(target) : target;
  if (!root) return;
  fw = root.dataset.firmware || window.TK_FIRMWARE_PHP || "firmware.php";
  root.classList.add("tk-loader");

  const icon = (n) => el("i", { class: "fas fa-" + n + " me-1" });
  ui.version = el("strong", {}, "wird geladen …");
  ui.gh = el("a", { href: "https://github.com/Kirakodo/ThinkKiraM5/releases/latest", target: "_blank", rel: "noopener" }, "GitHub");
  ui.erase = el("input", { type: "checkbox", id: "tk-erase", class: "form-check-input" });
  ui.erase.checked = false; // nur angehakt, wenn die gewählte Version es verlangt (siehe eraseCheck)
  ui.eraseHint = el("div", { class: "form-text mt-0 d-none" });
  ui.btn = el("button", { type: "button", class: "btn btn-primary", onclick: install }, icon("download"), "Installieren / Aktualisieren");
  ui.src = el("select", { id: "tk-src", class: "form-select", onchange: sourceChanged }, el("option", { value: "tk:latest" }, "ThinkKira (neueste, empfohlen)"));
  ui.own = el("input", { type: "file", accept: ".bin", class: "form-control", "aria-label": "Firmware-Datei", onchange: () => setBusy(busy) });
  ui.ownBox = el("div", { class: "mb-2 d-none" }, ui.own);
  ui.srcHint = el("div", { class: "form-text mb-2" });
  ui.backup = el("button", { type: "button", class: "btn btn-outline-secondary", onclick: backup }, icon("save"), "Backup erstellen");
  ui.read = el("button", { type: "button", class: "btn btn-outline-secondary", onclick: readDevice }, icon("info-circle"), "Gerät auslesen");
  ui.info = el("div");
  ui.logBtn = el("button", { type: "button", class: "btn btn-outline-secondary", onclick: logToggle }, icon("terminal"), "Log mitlesen");
  ui.logPre = el("pre", { class: "border rounded p-2 small mb-1", style: "max-height:40vh;overflow:auto;white-space:pre-wrap" });
  ui.logBox = el(
    "div",
    { class: "mt-3 d-none" },
    el("h6", { class: "fw-bold" }, "Geräte-Log"),
    ui.logPre,
    el("button", { type: "button", class: "btn btn-sm btn-outline-secondary", onclick: logSave }, icon("file-download"), "Log als Datei speichern"),
  );
  ui.restore = el("button", { type: "button", class: "btn btn-outline-secondary", onclick: restore }, icon("upload"), "Backup zurückspielen");
  ui.file = el("input", { type: "file", accept: ".bin", class: "d-none", onchange: restoreFile });
  ui.status = el("p", { class: "mt-3 mb-0 text-muted", role: "status" });
  ui.bar = el("div", { class: "progress-bar", style: "width:0%" });
  ui.progress = el("div", { class: "progress mt-3 d-none", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0" }, ui.bar);

  ui.bar0 = el("div");
  ui.lang = el(
    "select",
    { id: "tk-lang", class: "form-select form-select-sm w-auto d-inline-block ms-2", "data-no-tr": "", onchange: () => setLang(ui.lang.value) },
    el("option", { value: "de" }, "Deutsch"),
    el("option", { value: "en" }, "English"),
  );
  ui.lang.value = getLang();
  // Im ThinkKira-Programm (App-Stil): Anleitung und lange Hinweise eingeklappt, die Sprache kommt vom Programm
  const inApp = !!window.ThinkKiraHost;
  const hilfe = (...k) => (inApp ? el("details", { class: "tk-hilfe mb-3" }, el("summary", {}, icon("info-circle"), " Anleitung und Hinweise"), ...k.filter(Boolean)) : k);
  const kids = [
    ui.bar0,
    inApp ? null : el(
      "div",
      { class: "mb-2" },
      el("label", { for: "tk-lang", class: "form-label mb-0", "data-no-tr": "" }, "Sprache / Language"),
      ui.lang,
      el("div", { class: "form-text" }, "Gilt für alle ThinkKira-Seiten und wird beim Installieren aufs Gerät übernommen. Die Sprache am Gerät stellst du jederzeit unter Menü → System → Sprache um."),
    ),
    !("serial" in navigator)
      ? el("div", { class: "alert alert-warning" }, icon("exclamation-triangle"), "Dieser Browser kann keine USB-Geräte ansprechen. Bitte Chrome oder Edge am PC nutzen.")
      : null,
    el("p", { class: "text-muted" }, "aktuelle Version ", ui.version, " · ", ui.gh),
    hilfe(el(
      "ol",
      {},
      el("li", {}, "Chrome oder Edge am PC verwenden."),
      el("li", {}, "ThinkNode M5 per USB-C anschließen, oben „USB“ klicken und den Port wählen."),
      el("li", {}, "Vor dem ersten Aufspielen am besten „Backup erstellen“."),
      el("li", {}, "Firmware wählen (normalerweise die neueste ThinkKira), dann oben „Installieren / Aktualisieren“ klicken."),
    ), inApp && kidsHinweis()),
    el("label", { class: "form-label", for: "tk-src" }, "Firmware"),
    ui.src,
    el("div", { class: "mt-2" }, ui.ownBox),
    ui.srcHint,
    el(
      "div",
      { class: "form-check mb-3" },
      ui.erase,
      el("label", { class: "form-check-label", for: "tk-erase" }, "Gerät vorher komplett löschen (löscht alle Einstellungen)"),
      ui.eraseHint,
    ),

    inApp ? null : kidsHinweis(),
    ui.file,
    ui.progress,
    ui.status,
    ui.logBox,
    ui.info,
  ].flat();
  function kidsHinweis() { return el(
      "p",
      { class: "form-text mb-0 mt-2" },
      "„Gerät auslesen“ zeigt Chip, Speicher, installierte Firmware und Einstellungen, ohne etwas zu ändern. Das Backup ist ein komplettes Abbild des Geräts (Firmware, Einstellungen, Designer-Menüs, Offline-Karte, Wegpunkte, Routen, Tracks, Knoten, Schlüssel) als .bin-Datei. Zurückspielen stellt genau diesen Stand wieder her. „Log mitlesen“ zeigt, was das Gerät über USB meldet (z. B. während eines Updates am Gerät).",
    ); }
  root.replaceChildren(...kids.filter(Boolean));
  renderBar();
  setBusy(false);
  loadManifest();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount());
  else mount();
}

openSharedPoint(); // „An Gerät“ von der Live-Seite: zum Reiter Karte
