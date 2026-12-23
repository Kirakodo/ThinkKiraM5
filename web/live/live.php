<?php
// ThinkKira – Live-Standort: Webhook-Empfänger und Datenablage. Adresse: devsven.de/ThinkKira/Live (alt: /Key/ThinkKiraM5/Live).
// Karte (thinkkira-live.js) und Leaflet liegen daneben im Ordner live/, weil die Sicherheitsregeln (CSP) der Seite nichts von
// unpkg.com laden. Änderungen daran brauchen also einen Upload.
// POST (vom Gerät, JSON): speichert die Position.  GET: zeigt die Karte.  GET ?data=1: liefert die Daten als JSON.
// Ansehen (Karte und Daten) nur mit Anmeldung: Benutzer und Regeln in _includes/thinkkira_live.php der Webseite, Login: live/anmelden.php.
// Ohne Anmeldung gehen nur: Position senden (POST) und das Lesen durch Geräte (?data=1&lite=1 mit k, für „Hinnavigieren“).
// 23.12.2026: Geräte senden an die Adresse ohne ?k=…. Neue Geräte bekommen 403 („freigeben“), bis sie unter
// Zugänge & Einstellungen → ThinkKira Live freigegeben sind. Lesen durch Geräte (lite) geht nur mit k.
// Eine Meldung ohne lat/lon (einmal nach dem Einschalten, wenn es noch keine Position gibt) zählt als „gemeldet, ohne Position“:
// Eine frühere Position und die Route bleiben stehen, posrecv = Zeit der letzten Position, ohneort = letzte Meldung war ohne.
// ?k=<name> (ältere Adressen) trennt Gruppen (nur Buchstaben, Ziffern, - und _). Im Browser ohne k: Karte der eingestellten Gruppe,
// neue Gruppen brauchen mindestens 16 Zeichen, damit niemand fremde Gruppen erraten kann. Bestehende kürzere Gruppen bleiben nutzbar.
// SPDX-License-Identifier: GPL-3.0-only

const KEEP_ROUTE_S = 86400;   // Route der letzten 24 Stunden
const MAX_POINTS = 2000;      // höchstens so viele Routenpunkte pro Gerät
const FORGET_S = 7 * 86400;   // Geräte ohne Meldung nach 7 Tagen entfernen, leere oder alte Gruppendateien löschen
const MIN_GAP_S = 5;          // Routenpunkte höchstens so oft
const MIN_KEY_NEU = 16;        // Mindestlänge für neue Gruppen
const TK_LIVE = '/_scripts/php/keylink/thinkkira/live/'; // thinkkira-live.js und Leaflet

$dir = __DIR__ . '/live-data';
$key = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($_GET['k'] ?? ''));
$key = substr($key, 0, 40);
$file = $key !== '' ? "$dir/$key.json" : '';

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

$geraet = isset($_GET['data'], $_GET['lite']); // Geräte lesen nur die letzten Positionen und können sich nicht anmelden
// Ohne k darf ein Gerät senden (nach Freigabe), aber nicht lesen
if ($key === '' && $geraet && $_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Content-Type: application/json');
    http_response_code(400);
    exit('{"ok":false,"error":"k fehlt"}');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    // Neue Gruppe nur mit mindestens MIN_KEY_NEU Zeichen (vorhandene kürzere Gruppen schreiben weiter)
    if ($key !== '' && strlen($key) < MIN_KEY_NEU && !is_file($file)) {
        http_response_code(400);
        exit('{"ok":false,"error":"k zu kurz"}');
    }
    $raw = file_get_contents('php://input', false, null, 0, 4096);
    $in = json_decode($raw, true);
    $id = is_array($in) ? (string)($in['id'] ?? '') : '';
    $ort = isset($in['lat']) || isset($in['lon']);
    if (!preg_match('/^![0-9a-f]{8}$/', $id) || ($ort && (!is_numeric($in['lat'] ?? null) || !is_numeric($in['lon'] ?? null)))) {
        http_response_code(400);
        exit('{"ok":false}');
    }
    $lat = $ort ? round((float)$in['lat'], 7) : 0;
    $lon = $ort ? round((float)$in['lon'], 7) : 0;
    if ($ort && (abs($lat) > 90 || abs($lon) > 180 || ($lat == 0 && $lon == 0))) {
        http_response_code(400);
        exit('{"ok":false}');
    }
    if ($key === '') {
        require_once __DIR__ . '/../../../../_includes/thinkkira_live.php';
        if (!tkl_geraet_pruefen($id, $in['name'] ?? '', $in['fw'] ?? '')) {
            http_response_code(403);
            exit('{"ok":false,"error":"freigeben"}');
        }
        $key = tkl_gruppe(true);
        if ($key === '') {
            http_response_code(500);
            exit('{"ok":false}');
        }
        $file = "$dir/$key.json";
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
        if (!is_string($k) || !preg_match('/^[a-z][a-z0-9_]{0,23}$/', $k) || in_array($k, ['route', 'recv', 'posrecv', 'ohneort', 'lat', 'lon'], true) || ++$n > 40)
            continue;
        if (is_bool($v) || is_int($v) || is_float($v))
            $keep[$k] = $v;
        elseif (is_string($v))
            $keep[$k] = mb_substr(preg_replace('/[\x00-\x1f]/u', '', $v), 0, 160);
    }
    $name = trim(preg_replace('/[<>]/u', '', (string)($keep['name'] ?? '')));
    $keep['name'] = mb_substr($name !== '' ? $name : $id, 0, 40);
    if ($ort) {
        $keep['lat'] = $lat;
        $keep['lon'] = $lon;
        $keep['posrecv'] = $now;
    } else {
        $keep['ohneort'] = true;
        unset($keep['alt'], $keep['time']);
        if (isset($dev['lat'], $dev['lon'])) // letzte Position behalten
            $keep += array_intersect_key($dev, ['lat' => 1, 'lon' => 1, 'alt' => 1, 'time' => 1]) + ['posrecv' => $dev['posrecv'] ?? $dev['recv'] ?? $now];
    }
    $keep['every'] = max(5, min(86400, (int)($in['every'] ?? 60)));
    $keep['recv'] = $now;
    // Routenpunkt höchstens alle MIN_GAP_S Sekunden; die Felder (z. B. SOS-Ende) gelten aber immer sofort
    if ($ort && ($now - ($dev['posrecv'] ?? $dev['recv'] ?? 0) >= MIN_GAP_S || !$keep['route']))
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

// Alles andere nur mit Anmeldung. Fehlt die Zugangs-Datei, bleibt die Karte zu.
$wer = null;
if (!$geraet) {
    require_once __DIR__ . '/../../../../_includes/thinkkira_live.php';
    $wer = tkl_zugang();
    if ($wer !== null && $key === '') {
        $key = tkl_gruppe();
        $file = $key !== '' ? "$dir/$key.json" : '';
    }
    if (session_status() === PHP_SESSION_ACTIVE)
        session_write_close();
}

if (isset($_GET['data'])) {
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    if (!$geraet && $wer === null) {
        http_response_code(401);
        exit('{"ok":false,"error":"anmelden"}');
    }
    $d = $file !== '' ? tidy_file($file, time()) : [];
    if ($geraet) // ohne Routen und nur Geräte mit Position; recv ist dort das Alter der Position
        foreach ($d as $id => $dev) {
            if (!isset($dev['lat'], $dev['lon'])) {
                unset($d[$id]);
                continue;
            }
            $d[$id]['recv'] = $dev['posrecv'] ?? $dev['recv'] ?? 0;
            unset($d[$id]['route']);
        }
    echo json_encode(['now' => time(), 'devices' => (object)$d]);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
$api = strtok($_SERVER['REQUEST_URI'] ?? '', '?');
if ($wer === null) {
    require __DIR__ . '/live/anmelden.php';
    exit;
}
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ThinkKira Live</title>
</head>
<body style="margin:0">
<div id="tk-live" data-api="<?= htmlspecialchars($api) ?>" data-home="/Key/ThinkKiraM5/" data-wer="<?= htmlspecialchars($wer) ?>" data-abmelden="<?= TK_LIVE ?>anmelden.php" data-leaflet="<?= TK_LIVE ?>" style="font:16px system-ui,sans-serif;padding:20px">Karte wird geladen …</div>
<script src="<?= TK_LIVE ?>thinkkira-live.js?v=<?= (int)@filemtime(__DIR__ . '/live/thinkkira-live.js') ?>"></script>
</body>
</html>
