<?php
// ThinkKira – Live-Standort: Webhook-Empfänger und Datenablage. Die Karte selbst (thinkkira-live.js) kommt über firmware.php
// aus dem neuesten GitHub-Release, Änderungen daran brauchen also keinen neuen Upload.
// POST (vom Gerät, JSON): speichert die Position.  GET: zeigt die Karte.  GET ?data=1: liefert die Daten als JSON.
// ?k=<name> trennt Gruppen (nur Buchstaben, Ziffern, - und _). Ohne k gilt die Gruppe „standard“.
// SPDX-License-Identifier: GPL-3.0-only

const KEEP_ROUTE_S = 86400;   // Route der letzten 24 Stunden
const MAX_POINTS = 2000;      // höchstens so viele Routenpunkte pro Gerät
const FORGET_S = 7 * 86400;   // Geräte ohne Meldung nach 7 Tagen entfernen, leere oder alte Gruppendateien löschen
const MIN_GAP_S = 5;          // Routenpunkte höchstens so oft
const TK_FIRMWARE = '/_scripts/php/keylink/thinkkira/firmware.php'; // liefert thinkkira-live.js aus dem neuesten Release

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

// Eine Gruppendatei unter Sperre bereinigen: alte Geräte raus, leere Datei löschen. Liefert die übrigen Geräte.
function tidy_file(string $file, int $now): array
{
    if (!is_file($file) || !($fh = fopen($file, 'r+')))
        return [];
    flock($fh, LOCK_EX);
    $raw = load_data($fh);
    $d = prune($raw, $now);
    if (!$d)
        unlink($file); // keine Geräte mehr: Datei weg (unter Linux auch mit offener Sperre sicher)
    elseif ($d !== $raw) {
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($d));
        fflush($fh);
    }
    flock($fh, LOCK_UN);
    fclose($fh);
    return $d;
}

// Höchstens einmal pro Stunde alle Gruppen aufräumen, damit keine Dateileichen bleiben
function sweep(string $dir, int $now): void
{
    $mark = "$dir/.sweep";
    if (!is_dir($dir) || (is_file($mark) && $now - filemtime($mark) < 3600))
        return;
    touch($mark);
    foreach (glob("$dir/*.json") ?: [] as $f) {
        if (!preg_match('/^[A-Za-z0-9_-]{1,40}\.json$/', basename($f)) || $now - filemtime($f) > FORGET_S)
            unlink($f); // fremde Datei oder seit FORGET_S nicht beschrieben
        else
            tidy_file($f, $now);
    }
}

sweep($dir, time());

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
    // Alle einfachen Felder des Geräts übernehmen (Text gekürzt), damit neue Felder ohne neuen Upload ankommen.
    // Die Karte (thinkkira-live.js aus dem Release) entscheidet, was sie davon zeigt.
    $keep = ['route' => $dev['route'] ?? []];
    $n = 0;
    foreach ($in as $k => $v) {
        if (!is_string($k) || !preg_match('/^[a-z][a-z0-9_]{0,23}$/', $k) || in_array($k, ['route', 'recv'], true) || ++$n > 40)
            continue;
        if (is_bool($v) || is_int($v) || is_float($v))
            $keep[$k] = $v;
        elseif (is_string($v))
            $keep[$k] = mb_substr(preg_replace('/[\x00-\x1f]/u', '', $v), 0, 160);
    }
    $name = trim(preg_replace('/[<>]/u', '', (string)($keep['name'] ?? '')));
    $keep['name'] = mb_substr($name !== '' ? $name : $id, 0, 40);
    $keep['lat'] = $lat;
    $keep['lon'] = $lon;
    $keep['every'] = max(5, min(86400, (int)($in['every'] ?? 60)));
    $keep['recv'] = $now;
    // Routenpunkt höchstens alle MIN_GAP_S Sekunden; die Felder (z. B. SOS-Ende) gelten aber immer sofort
    if ($now - ($dev['recv'] ?? 0) >= MIN_GAP_S || !$keep['route'])
        $keep['route'][] = [$lat, $lon, $now];
    $keep['route'] = array_slice($keep['route'], -MAX_POINTS);
    $d[$id] = $keep;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($d));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    exit('{"ok":true}');
}

if (isset($_GET['data'])) {
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    $d = tidy_file($file, time());
    if (isset($_GET['lite'])) // Geräte lesen nur die Positionen (ohne Routen)
        foreach ($d as $id => $dev)
            unset($d[$id]['route']);
    echo json_encode(['now' => time(), 'devices' => (object)$d]);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
$api = strtok($_SERVER['REQUEST_URI'] ?? '', '?');
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ThinkKira Live</title>
</head>
<body style="margin:0">
<div id="tk-live" data-api="<?= htmlspecialchars($api) ?>" style="font:16px system-ui,sans-serif;padding:20px">Karte wird geladen …</div>
<script src="<?= htmlspecialchars(TK_FIRMWARE) ?>?asset=thinkkira-live.js"></script>
</body>
</html>
