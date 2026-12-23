<?php
// ThinkKira – Live-Standort: Startseite ohne Gruppe (eingebunden von live.php). Legt eine geheime Adresse an oder öffnet eine Karte.
// SPDX-License-Identifier: GPL-3.0-only
if (!isset($key)) {
    http_response_code(404);
    exit;
}
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0b0f14">
<title>ThinkKira Live</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  body { margin: 0; min-height: 100vh; background: #0b0f14 radial-gradient(#1c2633 1px, transparent 1px) 0 0 / 22px 22px; color: #e6edf3; font: 16px/1.5 system-ui, sans-serif; }
  main { max-width: 640px; margin: 0 auto; padding: 32px 16px; display: grid; gap: 16px; }
  h1 { margin: 0; font-size: 1.7rem; } h1 span { color: #2dd4bf; }
  h2 { margin: 0 0 8px; font-size: 1.1rem; }
  p { margin: 0 0 12px; color: #a9b6c4; }
  section { background: #131a22; border: 1px solid #263241; border-radius: 10px; padding: 16px; }
  .zeile { display: flex; flex-wrap: wrap; gap: 8px; }
  input { flex: 1 1 260px; min-width: 0; padding: 10px 12px; border-radius: 8px; border: 1px solid #334256; background: #0b0f14; color: inherit; font: 15px ui-monospace, monospace; }
  button { padding: 10px 16px; border-radius: 8px; border: 1px solid #3b82f6; background: #3b82f6; color: #fff; font: 600 15px system-ui, sans-serif; white-space: nowrap; cursor: pointer; }
  button.leer { background: transparent; color: #7fb0ff; }
  :is(button, input):focus-visible { outline: 2px solid #2dd4bf; outline-offset: 2px; }
  ol { margin: 0; padding-left: 20px; color: #a9b6c4; } li b { color: #e6edf3; }
  #meldung { min-height: 1.5em; margin: 8px 0 0; color: #2dd4bf; }
</style>
</head>
<body>
<main>
  <h1>ThinkKira <span>Live</span></h1>
  <section>
    <h2 data-t="neu">Neue Karte anlegen</h2>
    <p data-t="neuText">Du bekommst eine eigene, geheime Adresse. Nur wer sie kennt, sieht deine Geräte. Nimm dieselbe Adresse für alle deine Geräte.</p>
    <div class="zeile"><button id="neu" type="button" data-t="anlegen">Adresse anlegen</button></div>
    <div id="fertig" hidden>
      <div class="zeile"><input id="adresse" readonly aria-label="Adresse"><button id="kopieren" type="button" data-t="kopieren">Kopieren</button><button id="zeigen" type="button" class="leer" data-t="oeffnen">Karte öffnen</button></div>
      <p id="meldung" role="status"></p>
    </div>
  </section>
  <section>
    <h2 data-t="alt">Vorhandene Karte öffnen</h2>
    <form id="form" class="zeile"><input id="k" autocomplete="off" spellcheck="false" placeholder="https://devsven.de/ThinkKira/Live?k=…" aria-label="Adresse oder Gruppe"><button data-t="oeffnen">Karte öffnen</button></form>
  </section>
  <section>
    <h2 data-t="wo">Adresse im Gerät eintragen</h2>
    <ol>
      <li><b>M5, SX:</b> <span data-t="m5">Konfigurator → GPS (M5) oder Standort (SX) → Live-Standort → Webhook-Adresse. Das Gerät sendet selbst per WLAN.</span></li>
      <li><b>GAT:</b> <span data-t="gat">ThinkKira-Programm oder App → Karte → Orten → Live-Standort. Gesendet wird über die Verbindung per Bluetooth oder USB.</span></li>
    </ol>
  </section>
</main>
<script>
(() => {
  const EN = (new URLSearchParams(location.search).get("lang") || localStorage.getItem("tk-lang") || "de") === "en";
  const T = { neu: "Create a new map", neuText: "You get your own secret address. Only people who know it can see your devices. Use the same address for all your devices.", anlegen: "Create address", kopieren: "Copy", oeffnen: "Open map",
    alt: "Open an existing map", wo: "Enter the address on the device", m5: "Configurator → GPS (M5) or Location (SX) → Live location → Webhook address. The device sends by itself via Wi-Fi.", gat: "ThinkKira program or app → Map → Locate → Live location. It is sent through the Bluetooth or USB connection." };
  if (EN) { document.documentElement.lang = "en"; for (const e of document.querySelectorAll("[data-t]")) e.textContent = T[e.dataset.t]; }
  const $ = (id) => document.getElementById(id);
  const auf = (k) => (location.href = location.pathname + "?k=" + encodeURIComponent(k));
  let k = "";
  $("neu").onclick = () => {
    k = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");
    $("adresse").value = "https://devsven.de/ThinkKira/Live?k=" + k;
    $("fertig").hidden = false;
    $("neu").parentElement.hidden = true;
    $("meldung").textContent = EN ? "Save this address, it is not shown again." : "Adresse gut aufheben, sie wird nicht noch einmal angezeigt.";
  };
  $("kopieren").onclick = async () => {
    $("adresse").select();
    try { await navigator.clipboard.writeText($("adresse").value); $("meldung").textContent = EN ? "Copied." : "Kopiert."; } catch (e) {}
  };
  $("zeigen").onclick = () => auf(k);
  $("form").onsubmit = (e) => {
    e.preventDefault();
    const w = $("k").value.trim(), g = ((w.match(/[?&]k=([^&#]+)/) || [])[1] || w).replace(/[^A-Za-z0-9_-]/g, "");
    if (g) auf(g);
  };
})();
</script>
</body>
</html>
