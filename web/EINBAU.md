# Einbau in devsven.de (für die Website-Sitzung)

Ziel: `https://devsven.de/Key/ThinkKiraM5` → Unterseite `SUBPAGES/keylink/ThinkKira`.

## Loader (Karte `Loader.php`)

Eigener Loader, komplett auf Deutsch (esptool-js, kein englischer esp-web-tools-Dialog mehr).
JS/CSS und Firmware kommen aus dem neuesten GitHub-Release über `firmware.php`.

| Datei | Wohin |
|---|---|
| `flash/firmware.php` | öffentlich: `/_scripts/php/keylink/thinkkira/firmware.php` |

Inhalt der Karte **`Loader.php`** in `SUBPAGES/keylink/ThinkKira/`:

```html
<link rel="stylesheet" href="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-loader.css">
<div id="tk-loader" data-firmware="/_scripts/php/keylink/thinkkira/firmware.php"></div>
<script type="module" src="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-loader.js"></script>
```

- Zeigt die neueste Version, Option „Gerät vorher komplett löschen“, Fortschrittsbalken, Meldungen auf Deutsch.
- Nötig: HTTPS, Chrome/Edge am PC; PHP mit cURL und ausgehendem HTTPS zu github.com.
- Test: `https://devsven.de/_scripts/php/keylink/thinkkira/firmware.php?asset=manifest.json` liefert JSON mit der Version.
- `flash/index.html` ist nur eine Vorschauseite zum Testen.

## Konfigurator (Karte `Konfigurator.php`)

JS und CSS liegen **nicht** auf devsven.de, sondern kommen wie die Firmware aus dem neuesten GitHub-Release
(Release-Assets `thinkkira-config.js`, `thinkkira-config.css`) über `firmware.php`.

Inhalt der Karte **`Konfigurator.php`** in `SUBPAGES/keylink/ThinkKira/`:

```html
<link rel="stylesheet" href="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-config.css">
<div id="tk-config"></div>
<script type="module" src="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-config.js"></script>
```

- Startet von selbst, sobald `<div id="tk-config">` da ist. Alle CSS-Klassen beginnen mit `tk-`.
- Verbindung per **USB (Web Serial)** oder **Bluetooth (Web Bluetooth)**: nur HTTPS, Chrome/Edge (Bluetooth auch Android-Chrome).
- Seiten: Gerät & Name · Kanäle · Funk (LoRa) · Position & GPS · Energie · WLAN · Bluetooth · Anzeige · Sicherheit ·
  Nachrichten · Knoten · Kira-Funk · Module · Schnellantworten · SOS & Wecker · Offline-Karte · System (Backup/Restore, Neustart, Werkseinstellungen).
- Alles auf Deutsch.

## Designer (eigener Tab, Karte `Designer.php`)

Eigenständiges Werkzeug für die Bildschirm-Oberfläche: Seiten-Reihenfolge und an/aus, Bausteine der Startseite,
Schnellantworten, Vorschau. Braucht **kein Gerät**; der Entwurf bleibt im Browser gespeichert. Ergebnis wird als
Design-Datei (`thinkkira-design.json`) heruntergeladen und im Konfigurator unter ThinkKira → „Design-Datei ans Gerät übertragen …“ aufs Gerät gebracht.

Inhalt der Karte **`Designer.php`** in `SUBPAGES/keylink/ThinkKira/`:

```html
<div id="tk-designer"></div>
<script type="module" src="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-designer.js"></script>
```

- `firmware.php` muss neu hochgeladen werden (neue erlaubte Datei `thinkkira-designer.js`).

## Karte (eigener Tab)

Deutschland-Karte (OpenStreetMap) mit Wegpunkten, GPX, Track-Anzeige und eigener Offline-Karte. Leaflet bringt das Modul selbst mit.

```html
<div id="tk-map"></div>
<script type="module" src="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-map.js"></script>
```

## Übersicht (Tab „Übersicht“)

Funktionen, Bilder der Bildschirme, kurze Anleitung und aktuelle Version (aus dem Release).

```html
<div id="tk-overview" data-firmware="/_scripts/php/keylink/thinkkira/firmware.php"></div>
<script type="module" src="/_scripts/php/keylink/thinkkira/firmware.php?asset=thinkkira-overview.js"></script>
```

- `firmware.php` muss neu hochgeladen werden (neue erlaubte Datei `thinkkira-overview.js`).

## Erlaubte Dateien in `firmware.php`
`?asset=` `manifest.json` · `thinkkira-m5.factory.bin` · `thinkkira-m5.bin` · `thinkkira-loader.js` · `thinkkira-loader.css` · `thinkkira-config.js` · `thinkkira-config.css` · `thinkkira-designer.js` · `thinkkira-map.js` · `thinkkira-overview.js`

## Updates
Alles kommt aus `https://github.com/Kirakodo/ThinkKiraM5/releases/latest`. Neues Release = Seite aktuell, auf dem Server ist nichts zu tun.
Nur wenn sich `firmware.php` selbst ändert, muss sie neu hochgeladen werden.

## Design

Loader und Konfigurator bringen kein eigenes Design mit. Sie erzeugen nur Bootstrap-5-Klassen
(Buttons, Formulare, Fieldsets, Fortschrittsbalken, Alerts) und Font-Awesome-Symbole (`fas`).
Bootstrap und Font Awesome kommen von der einbettenden Seite (wie bei Key WT32).
