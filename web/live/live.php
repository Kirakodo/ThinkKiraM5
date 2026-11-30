<?php
// ThinkKira – Live-Standort: Webhook-Empfänger und Vollbild-Karte in einer Datei.
// POST (vom Gerät, JSON): speichert die Position.  GET: zeigt die Karte.  GET ?data=1: liefert die Daten als JSON.
// ?k=<name> trennt Gruppen (nur Buchstaben, Ziffern, - und _). Ohne k gilt die Gruppe „standard“.
// SPDX-License-Identifier: GPL-3.0-only

const KEEP_ROUTE_S = 86400;   // Route der letzten 24 Stunden
const MAX_POINTS = 2000;      // höchstens so viele Routenpunkte pro Gerät
const FORGET_S = 7 * 86400;   // Geräte ohne Meldung nach 7 Tagen entfernen
const MIN_GAP_S = 5;          // schnellere Meldungen desselben Geräts ignorieren

$dir = __DIR__ . '/live-data';
$key = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($_GET['k'] ?? ''));
$key = substr($key !== '' ? $key : 'standard', 0, 40);
$file = "$dir/$key.json";

function load_data($fh)
{
    rewind($fh);
    $d = json_decode(stream_get_contents($fh), true);
    return is_array($d) ? $d : [];
}

function prune(array $d, int $now): array
{
    foreach ($d as $id => $dev) {
        if ($now - ($dev['recv'] ?? 0) > FORGET_S) {
            unset($d[$id]);
            continue;
        }
        $r = array_values(array_filter($dev['route'] ?? [], fn($p) => $now - $p[2] <= KEEP_ROUTE_S));
        $d[$id]['route'] = array_slice($r, -MAX_POINTS);
    }
    return $d;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    $raw = file_get_contents('php://input', false, null, 0, 4096);
    $in = json_decode($raw, true);
    $id = is_array($in) ? (string)($in['id'] ?? '') : '';
    if (!preg_match('/^![0-9a-f]{8}$/', $id) || !is_numeric($in['lat'] ?? null) || !is_numeric($in['lon'] ?? null)) {
        http_response_code(400);
        exit('{"ok":false}');
    }
    $lat = round((float)$in['lat'], 7);
    $lon = round((float)$in['lon'], 7);
    if (abs($lat) > 90 || abs($lon) > 180 || ($lat == 0 && $lon == 0)) {
        http_response_code(400);
        exit('{"ok":false}');
    }
    if (!is_dir($dir)) {
        mkdir($dir, 0750, true);
        file_put_contents("$dir/.htaccess", "Require all denied\nDeny from all\n");
    }
    $fh = fopen($file, 'c+');
    if (!$fh || !flock($fh, LOCK_EX)) {
        http_response_code(500);
        exit('{"ok":false}');
    }
    $now = time();
    $d = prune(load_data($fh), $now);
    $dev = $d[$id] ?? ['route' => []];
    if ($now - ($dev['recv'] ?? 0) >= MIN_GAP_S) {
        $name = trim(preg_replace('/[\x00-\x1f<>]/u', '', (string)($in['name'] ?? '')));
        $dev['name'] = mb_substr($name !== '' ? $name : $id, 0, 40);
        $dev['lat'] = $lat;
        $dev['lon'] = $lon;
        $dev['alt'] = (int)($in['alt'] ?? 0);
        $dev['sats'] = (int)($in['sats'] ?? 0);
        $dev['bat'] = (int)($in['bat'] ?? -1);
        $dev['every'] = max(5, min(86400, (int)($in['every'] ?? 60)));
        $dev['fw'] = preg_replace('/[^0-9A-Za-z.\-]/', '', (string)($in['fw'] ?? ''));
        $dev['recv'] = $now;
        $dev['route'][] = [$lat, $lon, $now];
        $dev['route'] = array_slice($dev['route'], -MAX_POINTS);
        $d[$id] = $dev;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($d));
        fflush($fh);
    }
    flock($fh, LOCK_UN);
    fclose($fh);
    exit('{"ok":true}');
}

if (isset($_GET['data'])) {
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    $d = [];
    if (is_file($file) && ($fh = fopen($file, 'r'))) {
        flock($fh, LOCK_SH);
        $d = prune(load_data($fh), time());
        flock($fh, LOCK_UN);
        fclose($fh);
    }
    echo json_encode(['now' => time(), 'devices' => (object)$d]);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ThinkKira Live</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<style>
  html, body, #map { margin: 0; height: 100%; width: 100%; }
  body { font: 14px/1.35 system-ui, sans-serif; }
  .tk-name { background: rgba(255,255,255,.9); border: 0; box-shadow: 0 1px 3px rgba(0,0,0,.4); font-weight: 600; padding: 1px 6px; }
  .tk-name::before { display: none; }
  #panel { position: absolute; top: 10px; right: 10px; z-index: 1000; max-width: min(340px, calc(100vw - 70px)); max-height: calc(100vh - 20px);
           overflow: auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.35); }
  #panel > button { width: 100%; border: 0; background: #fff; padding: 8px 12px; font: inherit; font-weight: 600; text-align: left; cursor: pointer; border-radius: 8px; }
  #list { padding: 0 12px 10px; }
  #panel.zu #list { display: none; }
  .dev { border-top: 1px solid #ddd; padding: 8px 0; cursor: pointer; }
  .dev b { display: flex; align-items: center; gap: 6px; }
  .dot { width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 0 1px #888; flex: none; }
  .dev div { color: #444; }
  .spaet { color: #c00 !important; font-weight: 600; }
  #route { width: 100%; margin-top: 8px; padding: 6px; font: inherit; border: 1px solid #888; border-radius: 6px; background: #f4f4f4; cursor: pointer; }
  #route.an { background: #1f6feb; color: #fff; border-color: #1f6feb; }
  #leer { color: #666; padding-top: 6px; }
</style>
</head>
<body>
<div id="map"></div>
<div id="panel" class="zu">
  <button id="kopf" type="button"></button>
  <div id="list"><div id="devs"></div><button id="route" type="button"></button></div>
</div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
(() => {
  const EN = (new URLSearchParams(location.search).get("lang") || localStorage.getItem("tk-lang") || "de") === "en";
  const T = EN
    ? { dev: "Devices", none: "No device has sent its location yet.", last: "Last location", sent: "Sent", next: "Next expected", late: "overdue",
        bat: "Battery", show: "Show route", hide: "Hide route", at: "at" }
    : { dev: "Geräte", none: "Noch kein Gerät hat seinen Standort gesendet.", last: "Letzter Standort", sent: "Gesendet am", next: "Neuer Standort erwartet am",
        late: "überfällig", bat: "Akku", show: "Route anzeigen", hide: "Route ausblenden", at: "um" };
  if (EN) document.documentElement.lang = "en";
  const COLORS = ["#e6194b", "#1f6feb", "#2ca02c", "#ff7f0e", "#9467bd", "#17becf", "#d62728", "#8c564b", "#e377c2", "#bcbd22"];
  const map = L.map("map", { zoomControl: true }).setView([52.4, 13.1], 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
  const k = new URLSearchParams(location.search).get("k") || "";
  const url = location.pathname + "?data=1" + (k ? "&k=" + encodeURIComponent(k) : "");
  const panel = document.getElementById("panel"), kopf = document.getElementById("kopf"), devs = document.getElementById("devs"), routeBtn = document.getElementById("route");
  const marks = {}, lines = {}, colorOf = {};
  let showRoute = false, fitted = false, last = { now: 0, devices: {} }, skew = 0;

  kopf.onclick = () => panel.classList.toggle("zu");
  routeBtn.onclick = () => { showRoute = !showRoute; draw(); };
  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (s) => { const d = new Date(s * 1000); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${T.at} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function color(id, ids) {
    if (!colorOf[id]) {
      const used = new Set(Object.values(colorOf));
      colorOf[id] = COLORS.find((c) => !used.has(c)) || COLORS[ids.indexOf(id) % COLORS.length];
    }
    return colorOf[id];
  }

  function draw() {
    const d = last.devices, ids = Object.keys(d).sort(), now = Date.now() / 1000 - skew;
    for (const id of Object.keys(marks)) if (!d[id]) { marks[id].remove(); delete marks[id]; }
    for (const id of Object.keys(lines)) if (!d[id] || !showRoute) { lines[id].remove(); delete lines[id]; }
    devs.innerHTML = ids.length ? "" : `<div id="leer">${T.none}</div>`;
    for (const id of ids) {
      const v = d[id], c = color(id, ids), pos = [v.lat, v.lon];
      if (!marks[id]) {
        marks[id] = L.circleMarker(pos, { radius: 9, weight: 3, color: "#fff", fillColor: c, fillOpacity: 1 }).addTo(map)
          .bindTooltip("", { permanent: true, direction: "top", offset: [0, -10], className: "tk-name" });
      }
      marks[id].setLatLng(pos).setTooltipContent(esc(v.name));
      if (showRoute && v.route && v.route.length > 1) {
        const pts = v.route.map((p) => [p[0], p[1]]);
        if (lines[id]) lines[id].setLatLngs(pts);
        else lines[id] = L.polyline(pts, { color: c, weight: 4, opacity: 0.8 }).addTo(map);
        marks[id].bringToFront();
      }
      const next = v.recv + v.every, late = now > next + Math.max(30, v.every * 0.5);
      const row = document.createElement("div");
      row.className = "dev";
      row.innerHTML = `<b><span class="dot" style="background:${c}"></span>${esc(v.name)}</b>
        <div>${T.last}: ${v.lat.toFixed(5)}, ${v.lon.toFixed(5)}${v.bat >= 0 && v.bat <= 100 ? ` · ${T.bat} ${v.bat} %` : ""}</div>
        <div>${T.sent} ${fmt(v.recv)}</div>
        <div class="${late ? "spaet" : ""}">${T.next} ${fmt(next)}${late ? ` (${T.late})` : ""}</div>`;
      row.onclick = () => map.setView(pos, Math.max(map.getZoom(), 15));
      devs.append(row);
    }
    kopf.textContent = `▾ ${T.dev} (${ids.length})`;
    if (panel.classList.contains("zu")) kopf.textContent = `▸ ${T.dev} (${ids.length})`;
    routeBtn.textContent = showRoute ? T.hide : T.show;
    routeBtn.classList.toggle("an", showRoute);
    routeBtn.style.display = ids.length ? "" : "none";
    if (!fitted && ids.length) {
      fitted = true;
      const b = L.latLngBounds(ids.map((id) => [d[id].lat, d[id].lon]));
      ids.length === 1 ? map.setView(b.getCenter(), 15) : map.fitBounds(b.pad(0.3));
    }
  }
  kopf.addEventListener("click", draw);

  async function load() {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) { last = await r.json(); skew = Date.now() / 1000 - last.now; draw(); }
    } catch (e) {}
  }
  load();
  setInterval(load, 10000);
  setInterval(draw, 30000);
})();
</script>
</body>
</html>
