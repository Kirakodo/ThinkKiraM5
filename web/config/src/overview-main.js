// ThinkKira Übersicht – was die Firmware kann, Bildschirme, kurze Anleitung, aktuelle Version.
// Einbettung: <div id="tk-overview" data-firmware="/pfad/zu/firmware.php"></div> + dieses Modul.
// SPDX-License-Identifier: GPL-3.0-only
import "./i18n.js";
import { openSharedPoint } from "./shared-wp.js";
import { el } from "./form.js";
import { DEFAULT_UI, PAGES, drawPreview, copy } from "./designer.js";

const icon = (n) => el("i", { class: "fas " + n + " me-2 text-primary" });

const FEATURES = [
  ["fa-broadcast-tower", "Funk", "Meshtastic-kompatibel. Dazu „Kira-Funk“: ein eigenes Netz nur für ThinkKira-Geräte. Funk-Statistik und Reichweitentest."],
  ["fa-tv", "Eigene Oberfläche", "Gut lesbare E-Ink-Seiten: Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Einstellungen. Auf Deutsch oder Englisch, frei gestaltbar im Designer."],
  ["fa-location-arrow", "Navigation", "Zu Wegpunkten und Knoten navigieren, Routen mit mehreren Punkten, Kompass, aufgezeichneter Track."],
  ["fa-map", "Offline-Karten", "Karten für ganz Deutschland, ohne Internet auf dem Gerät. Eigene Gebiete baust du dir auf der Seite „Karte“."],
  ["fa-life-ring", "SOS & Wecker", "SOS mit Position an alle (Taste lange drücken), Wecker und Erinnerungen."],
  ["fa-battery-three-quarters", "Strom sparen", "Automatik passt GPS an Navigation, Kompass und Ruhe an. Dazu Wandern, Tour, Basis, Nur Nachrichten und Maximal sparen. Verbrauch in %/h am Gerät. Akku-Anzeige in der Statuszeile."],
  ["fa-wifi", "Verbindungen", "USB, Bluetooth und WLAN. Konfigurator, Designer und Karte verbinden sich direkt im Browser."],
  ["fa-sync", "Updates am Gerät", "Neue Versionen lädt das Gerät selbst über WLAN: Menü → System → Update."],
];

const STEPS = [
  ["Loader", "Firmware aufspielen: Gerät per USB-C anschließen, „USB“ klicken, „Installieren“. Vorher am besten ein Backup."],
  ["Konfigurator", "Name, Funk-Region (EU_868), Kanäle und WLAN einstellen. Nachrichten lesen und schreiben, Knoten ansehen."],
  ["Designer", "Seiten, Startseite, Menüs, Tasten und Bildschirmschoner gestalten. Mit Live-Modus siehst du jede Änderung sofort am Gerät."],
  ["Karte", "Wegpunkte und Routen planen, Track ansehen, eigene Offline-Karte bauen und aufs Gerät laden."],
];

function screens() {
  const d = copy(DEFAULT_UI);
  return [...d.order].map((p, i) => {
    const c = el("canvas", { width: "400", height: "400", class: "border rounded w-100", "aria-label": "Bildschirm " + PAGES[+p] });
    try {
      drawPreview(c, d, i, false);
    } catch (e) {
      console.warn(e);
    }
    return el("div", { class: "col-6 col-md-4 col-xl-3" }, c, el("div", { class: "small text-center text-muted mt-1" }, PAGES[+p]));
  });
}

function mount(root) {
  const fw = root.dataset.firmware || "/_scripts/php/keylink/thinkkira/firmware.php";
  const ver = el("span", { class: "badge text-bg-primary" }, "Version wird geladen …");
  const gh = el("a", { href: "https://github.com/Kirakodo/ThinkKiraM5/releases/latest", target: "_blank", rel: "noopener", class: "btn btn-sm btn-outline-secondary" }, el("i", { class: "fab fa-github me-1" }), "Download & Änderungen");
  fetch(fw + "?asset=manifest.json", { cache: "no-store" })
    .then((r) => r.json())
    .then((m) => {
      ver.textContent = "Aktuell: ThinkKira " + m.version;
      if (m.release_url) gh.href = m.release_url;
    })
    .catch(() => (ver.textContent = "Version gerade nicht abrufbar"));
  root.replaceChildren(
    el(
      "div",
      { class: "mb-4" },
      el("p", { class: "lead mb-2" }, "ThinkKira ist eine eigene Firmware für das Elecrow ThinkNode M5: ein LoRa-Funkgerät mit E-Ink-Anzeige, GPS und langer Akkulaufzeit."),
      el("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, ver, gh),
    ),
    el("h5", { class: "fw-bold" }, "Was es kann"),
    el(
      "div",
      { class: "row g-3 mb-4" },
      ...FEATURES.map(([ic, t, d]) =>
        el("div", { class: "col-md-6 col-xl-3" }, el("div", { class: "card card-body h-100" }, el("div", { class: "fw-bold mb-1" }, icon(ic), t), el("div", { class: "small" }, d))),
      ),
    ),
    el("h5", { class: "fw-bold" }, "Die Bildschirme"),
    el("p", { class: "small text-muted" }, "So sehen die Seiten im Standard-Design aus (Beispielwerte). Im Designer kannst du alles anpassen."),
    el("div", { class: "row g-3 mb-4" }, ...screens()),
    el("h5", { class: "fw-bold" }, "So fängst du an"),
    el(
      "ol",
      { class: "mb-4" },
      ...STEPS.map(([t, d]) => el("li", { class: "mb-1" }, el("b", {}, t + ": "), d)),
    ),
    el("p", { class: "small text-muted" }, "Nötig: Chrome oder Edge am Computer (für USB und Bluetooth). Lizenz GPL-3.0, Grundlage ist die Meshtastic-Firmware. Kartendaten © OpenStreetMap-Mitwirkende."),
  );
}

const target = document.getElementById("tk-overview");
if (target) mount(target);

openSharedPoint(); // „An Gerät“ von der Live-Seite: zum Reiter Karte
