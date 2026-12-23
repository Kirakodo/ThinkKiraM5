// ThinkKira – Live-Karte (Oberfläche). Liegt auf dem Server neben live.php im Ordner live/.
// Erwartet <div id="tk-live" data-api="…live.php-Adresse…">. Daten: GET <api>?data=1[&k=…]
// SPDX-License-Identifier: GPL-3.0-only
(() => {
  const root = document.getElementById("tk-live");
  if (!root) return;
  const LEAFLET = root.dataset.leaflet || "https://unpkg.com/leaflet@1.9.4/dist/"; // eigene Kopie: CSP der Webseite
  const css = document.createElement("style");
  css.textContent = `
  html, body, #map { margin: 0; height: 100%; width: 100%; }
  body { font: 14px/1.35 system-ui, sans-serif; }
  .tk-name { background: rgba(255,255,255,.9); border: 0; box-shadow: 0 1px 3px rgba(0,0,0,.4); font-weight: 600; padding: 1px 6px; }
  .tk-name::before { display: none; }
  #panel { position: absolute; top: 10px; right: 10px; z-index: 1000; max-width: min(340px, calc(100vw - 70px)); max-height: calc(100vh - 20px);
           overflow: auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.35); }
  #panel > button { width: 100%; border: 0; background: #fff; padding: 8px 12px; font: inherit; font-weight: 600; text-align: left; cursor: pointer; border-radius: 8px; }
  #list { padding: 0 12px 10px; }
  #panel.zu #list, #wer[hidden] { display: none; }
  .dev { border-top: 1px solid #ddd; padding: 8px 0; cursor: pointer; }
  .dev b { display: flex; align-items: center; gap: 6px; }
  .dot { width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 0 1px #888; flex: none; }
  .dev div { color: #444; }
  .spaet { color: #c00 !important; font-weight: 600; }
  .ruht { color: #666; font-style: italic; }
  .tk-name.sos { background: #c00; color: #fff; }
  .dev.sos { background: #fde8e8; margin: 0 -12px; padding: 8px 12px; }
  .dev .sosline { color: #c00; font-weight: 700; }
  #leer { color: #666; padding-top: 6px; }
  #wer { display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid #ddd; margin: 0; padding: 8px 0 0; color: #444; }
  #wer span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #wer button { flex: none; border: 1px solid #c9d1d9; border-radius: 999px; background: #fff; color: #24292f; padding: 5px 12px; font: 600 13px system-ui, sans-serif; white-space: nowrap; cursor: pointer; }
  .acts { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .acts a, .acts button { flex: 1 1 0; display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 30px; padding: 4px 8px;
    font: 600 13px/1 system-ui, sans-serif; border-radius: 999px; border: 1px solid #c9d1d9; background: #fff; color: #24292f; text-decoration: none;
    white-space: nowrap; cursor: pointer; transition: background .15s, box-shadow .15s; }
  .acts a:hover, .acts button:hover { box-shadow: 0 1px 4px rgba(0,0,0,.2); }
  .acts svg { width: 15px; height: 15px; flex: none; fill: currentColor; }
  .acts .wa { background: #25d366; border-color: #25d366; color: #fff; }
  .acts .wa:hover { background: #1ebe5b; }
  .acts .mail { color: #1f6feb; border-color: #1f6feb; }
  .acts .todev { color: #24292f; border-color: #57606a; }
  .acts button.an { background: #1f6feb; border-color: #1f6feb; color: #fff; }
  .dev.sos .acts button:not(.an), .dev.sos .acts .mail, .dev.sos .acts .todev { background: #fff; }
`;
  document.head.append(css);
  const lc = document.createElement("link");
  lc.rel = "stylesheet";
  lc.href = LEAFLET + "leaflet.css";
  document.head.append(lc);
  root.removeAttribute("style");
  root.style.cssText = "position:fixed;inset:0";
  root.innerHTML = `
  <div id="map"></div>
  <div id="panel" class="zu">
    <button id="kopf" type="button"></button>
    <div id="list"><div id="devs"></div><form id="wer" method="post" hidden><span></span><input type="hidden" name="aktion" value="abmelden"><button></button></form></div>
  </div>`;
  // Hauptseite = eine Ebene über der Live-Seite (oder data-home). Die Live-Adresse ist oft klein geschrieben
  // (/key/thinkkiram5/live), die Hauptseite aber nicht: dann die übliche Schreibweise /Key/ThinkKiraM5/ probieren
  // (bis 0.8.14 hieß sie /Key/ThinkKira/).
  let home = root.dataset.home || location.pathname.replace(/(live|index)\.php$/i, "").replace(/\/$/, "").replace(/[^/]*$/, "");
  const homeReady = (async () => {
    const tries = [home];
    if (!root.dataset.home)
      for (const f of ["/Key/ThinkKiraM5/", "/Key/ThinkKira/"]) {
        const fixed = home.replace(/\/key\/thinkkira(m5)?\//i, f);
        if (!tries.includes(fixed)) tries.push(fixed);
      }
    for (const t of tries) {
      try {
        const r = await fetch(t, { credentials: "same-origin" });
        if (r.ok) { home = t; return { url: new URL(t, location.href), text: await r.text() }; }
      } catch (e) {}
    }
    return null;
  })();
  // Favicon, Apple-Icon, Manifest und Theme-Farbe von der Hauptseite übernehmen
  (async () => {
    try {
      const h = await homeReady;
      if (!h) return;
      const base = h.url;
      const doc = new DOMParser().parseFromString(h.text, "text/html");
      for (const l of doc.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="apple-touch-icon-precomposed"], link[rel="mask-icon"], link[rel="manifest"]')) {
        const href = l.getAttribute("href");
        if (!href || /^\s*javascript:/i.test(href)) continue;
        const n = document.createElement("link");
        for (const a of ["rel", "type", "sizes", "color", "media"]) if (l.getAttribute(a)) n.setAttribute(a, l.getAttribute(a));
        n.href = new URL(href, base).href;
        document.head.append(n);
      }
      for (const m of doc.querySelectorAll('meta[name="theme-color"], meta[name="apple-mobile-web-app-capable"], meta[name="mobile-web-app-capable"], meta[name="apple-mobile-web-app-status-bar-style"]')) {
        const n = document.createElement("meta");
        n.name = m.getAttribute("name");
        n.content = m.getAttribute("content") || "";
        if (m.getAttribute("media")) n.media = m.getAttribute("media");
        document.head.append(n);
      }
    } catch (e) {}
  })();
  const ls = document.createElement("script");
  ls.src = LEAFLET + "leaflet.js";
  ls.onload = start;
  document.head.append(ls);

  function start() {
    const EN = (new URLSearchParams(location.search).get("lang") || localStorage.getItem("tk-lang") || "de") === "en";
    const T = EN
      ? { dev: "Devices", none: "No device has reported yet.", noPos: "Switched on, no position yet", noNew: "Switched on, no new position yet", last: "Last location", sent: "Sent", next: "Next expected", late: "overdue", still: "Standing still since", sos: "SOS active", moving: "Moving", min: "min",
          bat: "Battery", at: "at", route: "Route", track: "Track",
          pt: "Point", of: "of", after: "after", fromStart: "from start", speed: "Speed here approx.", prev: "from previous point", inn: "in",
          mail: "E-mail", toDev: "To device", toDevTip: "Opens the map page: connect the device there and upload the waypoint", loc: "Location", as: "as of", subj: "Location of",
          who: "Signed in:", logout: "Log out", silent: "No update for", rest: "Resting for over 2 h: route and track hidden until it moves or reports again." }
      : { dev: "Geräte", none: "Noch kein Gerät hat sich gemeldet.", noPos: "Eingeschaltet, noch keine Position", noNew: "Eingeschaltet, noch keine neue Position", last: "Letzter Standort", sent: "Gesendet am", next: "Neuer Standort erwartet am",
          late: "überfällig", still: "Steht seit", sos: "SOS aktiv", moving: "In Bewegung", min: "Min.", bat: "Akku", at: "um", route: "Route", track: "Track",
          pt: "Punkt", of: "von", after: "nach", fromStart: "ab Start", speed: "Tempo hier ca.", prev: "vom vorigen Punkt", inn: "in",
          mail: "E-Mail", toDev: "An Gerät", toDevTip: "Öffnet die Karten-Seite: dort Gerät verbinden und den Wegpunkt aufs Gerät laden", loc: "Standort", as: "Stand", subj: "Standort von",
          who: "Angemeldet:", logout: "Abmelden", silent: "Keine Meldung seit", rest: "Ruht seit über 2 h: Route und Track ausgeblendet, bis es sich wieder bewegt oder meldet." };
    if (EN) document.documentElement.lang = "en";
    const COLORS = ["#1f6feb", "#2ca02c", "#ff7f0e", "#9467bd", "#17becf", "#8c564b", "#e377c2", "#bcbd22", "#7f7f7f", "#000075"]; // kein Rot: Rot heißt SOS
    const map = L.map("map", { zoomControl: true }).setView([52.4, 13.1], 11);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
    const k = new URLSearchParams(location.search).get("k") || "";
    const url = (root.dataset.api || location.pathname) + "?data=1" + (k ? "&k=" + encodeURIComponent(k) : "");
    const panel = document.getElementById("panel"), kopf = document.getElementById("kopf"), devs = document.getElementById("devs");
    const marks = {}, lines = {}, colorOf = {};
    const dotsLayer = L.layerGroup().addTo(map), canvas = L.canvas({ padding: 0.5 });
    // Route und Track pro Gerät ein/aus, bleibt im Browser gespeichert
    const VIEW_KEY = "tk-live-view";
    let view = {};
    try { view = JSON.parse(localStorage.getItem(VIEW_KEY) || "{}") || {}; } catch (e) {}
    const isOn = (id, what) => !!view[id]?.[what];
    function toggle(id, what) {
      view[id] = { ...view[id], [what]: !isOn(id, what) };
      try { localStorage.setItem(VIEW_KEY, JSON.stringify(view)); } catch (e) {}
      draw();
    }
    let dotsSig = "";
    let sosShown = false, fitted = false, last = { now: 0, devices: {} }, skew = 0;

    kopf.onclick = () => panel.classList.toggle("zu");
    const wer = document.getElementById("wer");
    if (root.dataset.abmelden) {
      wer.action = root.dataset.abmelden;
      wer.querySelector("span").textContent = `${T.who} ${root.dataset.wer || ""}`;
      wer.querySelector("button").textContent = T.logout;
      wer.hidden = false;
    }
    const pad = (n) => String(n).padStart(2, "0");
    const fmt = (s) => { const d = new Date(s * 1000); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${T.at} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
    const fmtTime = (s) => { const d = new Date(s * 1000); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
    // Nach dem Einschalten melden sich Geräte einmal ohne Position: dann gibt es nur die letzte von früher oder gar keine
    const hasPos = (v) => Number.isFinite(v.lat) && Number.isFinite(v.lon);
    const posT = (v) => v.posrecv || v.recv;
    // Zeit, seit der das Gerät innerhalb von 20 m geblieben ist (aus der Route), 0 = unbekannt
    function stillSince(v) {
      const r = v.route || [];
      if (r.length < 2) return 0;
      const [la, lo] = [v.lat, v.lon], k = Math.cos((la * Math.PI) / 180);
      let t = 0;
      for (let i = r.length - 1; i >= 0; i--) {
        const dy = (r[i][0] - la) * 111320, dx = (r[i][1] - lo) * 111320 * k;
        if (dx * dx + dy * dy > 400) break;
        t = r[i][2];
      }
      return t;
    }
    // Ruht: 2 h ohne neue Meldung oder 2 h am selben Fleck → nur Gerät und letzte Position, Route/Track aus,
    // bis wieder Positionen kommen; nach Mitternacht ganz ausgeblendet (live.php löscht nach 7 Tagen)
    const IDLE_S = 2 * 3600;
    function idle(v, now) {
      if (v.sos === true) return false;
      if (now - posT(v) >= IDLE_S) return true;
      const still = stillSince(v);
      return !!still && now - still >= IDLE_S;
    }
    // Tagesende: Geräte, die heute (deutsche Zeit) noch nichts gesendet haben, ausblenden; SOS bleibt sichtbar
    const day = (t) => new Date(t * 1000).toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
    function today(all, now) {
      const d = {}, k = day(now);
      for (const id of Object.keys(all || {})) if (all[id].sos === true || day(all[id].recv) === k) d[id] = all[id];
      return d;
    }
    // Karten-Seite (Wegpunkt aufs Gerät): data-map oder eine Ebene über der Live-Seite
    homeReady.then(() => draw()); // Link „An Gerät“ mit der gefundenen Hauptseite neu zeichnen
    const ICON = {
      wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.2z"/></svg>',
      mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.3-8-5.3zM5.2 7 12 11.5 18.8 7H5.2z"/></svg>',
      dev: '<svg viewBox="0 0 24 24"><path d="M2.5 11.2 21 3.2l-8 18.5-2.2-7.5-8.3-3zm5.3.2 4.4 1.6 1.2 4 4-9.3-9.6 3.7z"/></svg>',
      route: '<svg viewBox="0 0 24 24"><path d="M6 3a3 3 0 0 1 1 5.8V11h7a4 4 0 0 1 0 8H9.8a3 3 0 1 1 0-2H14a2 2 0 0 0 0-4H7a2 2 0 0 1-2-2V8.8A3 3 0 0 1 6 3zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm1 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
      track: '<svg viewBox="0 0 24 24"><circle cx="5" cy="18" r="2.2"/><circle cx="9.5" cy="12.5" r="2.2"/><circle cx="14.5" cy="10" r="2.2"/><circle cx="19" cy="5" r="2.2"/></svg>',
    };
    function viewButtons(id) {
      const b = (what, label) => `<button type="button" data-act="${what}" class="${isOn(id, what) ? "an" : ""}" aria-pressed="${isOn(id, what)}">${ICON[what]}${label}</button>`;
      return `<div class="acts">${b("route", T.route)}${b("track", T.track)}</div>`;
    }
    function shareLinks(v, sos) {
      const ll = `${v.lat.toFixed(5)},${v.lon.toFixed(5)}`;
      const gmaps = `https://www.google.com/maps/search/?api=1&query=${ll}`;
      const text = `${sos ? "SOS! " : ""}${T.loc} ${v.name}: ${v.lat.toFixed(5)}, ${v.lon.toFixed(5)} (${T.as} ${fmtTime(posT(v))}) ${gmaps}`;
      const name = String(v.name).replace(/[,|\n\r]/g, " ").trim().slice(0, 19);
      const dev = `${root.dataset.map || home}?wp=${ll},${encodeURIComponent(name)}${EN ? "&lang=en" : ""}`;
      return `<div class="acts">
        <a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text)}">${ICON.wa}WhatsApp</a>
        <a class="mail" href="mailto:?subject=${encodeURIComponent(`${T.subj} ${v.name}`)}&body=${encodeURIComponent(text)}">${ICON.mail}${T.mail}</a>
        <a class="todev" target="_blank" rel="noopener" title="${esc(T.toDevTip)}" href="${esc(dev)}">${ICON.dev}${T.toDev}</a></div>`;
    }
    // Abstand in Metern (genau genug für kurze Strecken)
    function dist(a, b) {
      const k = Math.cos(((a[0] + b[0]) / 2) * Math.PI / 180), dy = (a[0] - b[0]) * 111320, dx = (a[1] - b[1]) * 111320 * k;
      return Math.sqrt(dx * dx + dy * dy);
    }
    const fmtDay = (s) => { const d = new Date(s * 1000); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}., ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
    const fmtDur = (s) => (s < 60 ? `${Math.round(s)} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`);
    const fmtDist = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1).replace(".", EN ? "." : ",")} km`);
    // GPS-Punkte der Route als kleine Kreise; Hover zeigt die Daten des Punkts
    function drawDots(d, ids, now) {
      const on = ids.filter((id) => isOn(id, "track") && !idle(d[id], now));
      const sig = on.map((id) => id + ":" + (d[id].route || []).length + ":" + ((d[id].route || []).at(-1)?.[2] || 0) + ":" + (d[id].sos === true)).join("|");
      if (sig === dotsSig) return;
      dotsSig = sig;
      dotsLayer.clearLayers();
      for (const id of on) {
        const r = d[id].route || [], c = d[id].sos === true ? "#c00" : color(id, ids);
        let km = 0;
        r.forEach((p, i) => {
          const q = r[i - 1], step = q ? dist(q, p) : 0, dt = q ? p[2] - q[2] : 0;
          km += step;
          const lines = [`<b>${esc(d[id].name)}</b>`, `${T.pt} ${i + 1} ${T.of} ${r.length}`, `${fmtDay(p[2])} · ${T.after} ${fmtDur(p[2] - r[0][2])}`, `${fmtDist(km)} ${T.fromStart}`];
          if (q && dt > 0) lines.push(`${T.speed} ${((step / dt) * 3.6).toFixed(1).replace(".", EN ? "." : ",")} km/h`, `${T.prev}: ${fmtDist(step)} ${T.inn} ${fmtDur(dt)}`);
          L.circleMarker([p[0], p[1]], { renderer: canvas, radius: 4, weight: 1, color: "#fff", fillColor: c, fillOpacity: 1 })
            .bindTooltip(lines.join("<br>"), { direction: "top", offset: [0, -4] }).addTo(dotsLayer);
        });
      }
    }
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

    function color(id, ids) {
      if (!colorOf[id]) {
        const used = new Set(Object.values(colorOf));
        colorOf[id] = COLORS.find((c) => !used.has(c)) || COLORS[ids.indexOf(id) % COLORS.length];
      }
      return colorOf[id];
    }

    function draw() {
      const now = Date.now() / 1000 - skew, d = today(last.devices, now), ids = Object.keys(d).sort();
      for (const id of Object.keys(marks)) if (!d[id] || !hasPos(d[id])) { marks[id].remove(); delete marks[id]; }
      for (const id of Object.keys(lines)) if (!d[id] || !isOn(id, "route") || idle(d[id], now)) { lines[id].remove(); delete lines[id]; }
      devs.innerHTML = ids.length ? "" : `<div id="leer">${T.none}</div>`;
      for (const id of ids) {
        const v = d[id], c = color(id, ids), pos = [v.lat, v.lon], da = hasPos(v), ohne = v.ohneort === true;
        if (da && !marks[id]) {
          marks[id] = L.circleMarker(pos, { radius: 9, weight: 3, color: "#fff", fillColor: c, fillOpacity: 1 }).addTo(map)
            .bindTooltip("", { permanent: true, direction: "top", offset: [0, -10], className: "tk-name" });
        }
        const sos = v.sos === true;
        if (da) {
          marks[id].setLatLng(pos).setTooltipContent(esc(sos ? "SOS " + v.name : v.name));
          marks[id].setStyle({ fillColor: sos ? "#c00" : c, color: sos ? "#000" : "#fff", radius: sos ? 12 : 9 });
          const tip = marks[id].getTooltip()?.getElement();
          if (tip) tip.classList.toggle("sos", sos);
        }
        const rest = idle(v, now);
        if (!rest && isOn(id, "route") && v.route && v.route.length > 1) {
          const pts = v.route.map((p) => [p[0], p[1]]);
          if (lines[id]) lines[id].setLatLngs(pts);
          else lines[id] = L.polyline(pts, { color: c, weight: 4, opacity: 0.8 }).addTo(map);
          marks[id].bringToFront();
        }
        const still = da ? stillSince(v) : 0, stillFor = still ? v.recv - still : 0;
        const state = now - v.recv >= IDLE_S ? `${T.silent} ${fmtDur(now - v.recv)}`
          : ohne ? (da ? T.noNew : T.noPos)
          : stillFor >= Math.max(120, v.every * 2)
          ? `${T.still} ${fmtTime(still)} (${Math.round((now - still) / 60)} ${T.min})` : T.moving;
        const next = v.recv + v.every, late = now > next + Math.max(30, v.every * 0.5);
        const akku = v.bat >= 0 && v.bat <= 100 ? `${T.bat}&nbsp;${v.bat}&nbsp;%` : "";
        const row = document.createElement("div");
        row.className = "dev" + (sos ? " sos" : "");
        row.innerHTML = `<b><span class="dot" style="background:${sos ? "#c00" : c}"></span>${esc(v.name)}</b>
          ${sos ? `<div class="sosline">${T.sos}${v.sostext ? ": " + esc(v.sostext) : ""}</div>` : ""}
          ${da ? `<div>${T.last}: ${v.lat.toFixed(5)}, ${v.lon.toFixed(5)}${ohne ? ` (${fmt(posT(v))})` : akku ? " · " + akku : ""}</div>` : ""}
          <div>${state}${akku && (ohne || !da) ? " · " + akku : ""}</div>
          <div>${T.sent} ${fmt(v.recv)}</div>
          ${ohne ? (da && !rest ? viewButtons(id) : "") : rest ? `<div class="ruht">${T.rest}</div>` : `<div class="${late ? "spaet" : ""}">${T.next} ${fmt(next)}${late ? ` (${T.late})` : ""}</div>
          ${viewButtons(id)}`}
          ${da ? shareLinks(v, sos) : ""}`;
        row.onclick = (e) => {
          const act = e.target.closest("[data-act]");
          if (act) return toggle(id, act.dataset.act);
          // „An Gerät“: Punkt zusätzlich merken (gleiche Domain), falls die Hauptseite ?wp= beim Reiterwechsel verliert
          const dv = e.target.closest(".todev");
          if (dv) try { localStorage.setItem("tk-wp-share", JSON.stringify({ q: new URL(dv.href, location.href).searchParams.get("wp"), t: Date.now() })); } catch (x) {}
          if (da && !e.target.closest(".acts")) map.setView(pos, Math.max(map.getZoom(), 15));
        };
        devs.append(row);
      }
      drawDots(d, ids, now);
      // neues SOS: Liste einmal aufklappen
      const anySos = ids.some((id) => d[id].sos === true);
      if (anySos && !sosShown) panel.classList.remove("zu");
      kopf.textContent = `${panel.classList.contains("zu") ? "▸" : "▾"} ${T.dev} (${ids.length})`;
      sosShown = anySos;
      const mit = ids.filter((id) => hasPos(d[id]));
      if (!fitted && mit.length) {
        fitted = true;
        const b = L.latLngBounds(mit.map((id) => [d[id].lat, d[id].lon]));
        mit.length === 1 ? map.setView(b.getCenter(), 15) : map.fitBounds(b.pad(0.3));
      }
    }
    kopf.addEventListener("click", draw);

    async function load() {
      try {
        const r = await fetch(url, { cache: "no-store" });
        if (r.status === 401) return location.reload(); // Anmeldung abgelaufen: Login zeigen
        if (r.ok) { last = await r.json(); skew = Date.now() / 1000 - last.now; draw(); }
      } catch (e) {}
    }
    load();
    setInterval(load, 10000);
    setInterval(draw, 30000);

  }
})();
