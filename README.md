# ThinkKiraM5

Eigene Firmware für das **Elecrow ThinkNode M5**, aufgebaut als Fork der [Meshtastic-Firmware](https://github.com/meshtastic/firmware).

> **Stand: v0.8.9 (Phasen 1–8 umgesetzt).** Meshtastic-Basis, Kira-Funk, eigene E-Ink-Oberfläche mit Designer, Navigation mit Routen und Tracks, Offline-Karten für Deutschland, Update per WLAN direkt aus GitHub-Releases, Live-Standort, Energiesparprofile, SOS, Wecker, Umweltsensor, Deutsch und Englisch (Kartendaten © OpenStreetMap-Mitwirkende, ODbL).

**Versionen:** `0.<Phase>.<Fix>`, z. B. 0.7.9 = Phase 7, neunte Korrektur. 1.0.0 kommt, wenn alle Phasen fertig sind.

## Idee

Das ThinkNode M5 ist ein kleines LoRa-Mesh-Gerät mit GPS und E-Ink-Display. ThinkKiraM5 behält die volle Meshtastic-Kompatibilität und ergänzt sie um:

- eine **vereinfachte Bedienung** mit 7 Seiten und zwei Tasten,
- **Navigation zu Wegpunkten**, Knoten und **Routen** mit Richtungspfeil und Kompass,
- **Offline-Karten** direkt im Gerät (ohne SD-Karte),
- **Loader, Konfigurator, Designer und Karte** im Browser,
- **Updates per WLAN** direkt am Gerät,
- **Deutsch oder Englisch** (Gerät und Webseiten, ab 0.8.3).

Eigene Änderungen liegen getrennt vom Meshtastic-Code (`src/custom/`, eigene PlatformIO-Umgebung `thinknode_m5_custom`), damit Updates von Meshtastic weiter übernommen werden können. Jede Zusatzfunktion lässt sich per Compile-Flag abschalten.

## Hardware

| Bauteil | Details |
|---|---|
| Prozessor | ESP32-S3, 4 MB Flash, 8 MB PSRAM (wird genutzt), WLAN + Bluetooth 5 |
| Funk | LoRa SX1262, EU 868 MHz, bis 22 dBm, RP-SMA |
| GPS | v1.0: Quectel L76K · v2.0: AG3352 (wird automatisch erkannt) |
| Display | 1,54" E-Ink, 200 × 200, mit Licht (Helligkeit am Drehregler, Software schaltet nur an/aus) |
| Sonstiges | RTC PCF8563, Buzzer, blaue und rote LED, 2 Tasten, GPS-Schalter |
| Akku | 1200 mAh, USB-C |
| Erweiterung | zweiter I²C-Bus für externe Sensoren (z. B. BME280) |

Pinbelegung: `variants/esp32s3/ELECROW-ThinkNode-M5/variant.h`.

## Funktionen

### Funk & Mesh
- Kira-Funk (Standard ab 0.8.8): eigenes ThinkKira-Netz mit eigenem Sync-Wort, stört das Meshtastic-Netz nicht
- Meshtastic-kompatibel als zweiter Modus, inkl. Relay und AES-Verschlüsselung; umschaltbar per Menü, Konfigurator oder `kira mode`. Bestehende Geräte behalten beim Update ihren Modus
- Funk-Statistik (RSSI/SNR, Paketzähler) und Reichweitentest
- Knoten und Nachrichten gelten nur für das aktuelle Funknetz: Beim Start wird die Knotenliste geleert (Favoriten bleiben), Nachrichten liegen nur im Speicher

### Oberfläche
- 7 Seiten (mit Kompass), Menüs mit 2 Ebenen, Schnellantworten, Ausschalten
- Vorgaben ab Werk: Kira-Funk, Licht immer an, Töne aus, Auffrischen aus, Gerätename „ThinkKira xxxx“
- Neue Standard-Menüs kommen mit Updates automatisch aufs Gerät. Seiten, deren Menü man im Designer selbst geändert hat, bleiben so.
- Eigenes Startlogo und ThinkKira-Version auf dem Startbildschirm (Logo aus Bild erzeugen: `tools/logo/logo2xbm.py`)
- Statuszeile oben frei einstellbar: Seitenname, Uhrzeit, Symbole für GPS, WLAN, Bluetooth, Live-Standort (Punkt im Ring, ab 0.8.7), Akku, ungelesene Nachrichten, Knoten online, Funkmodus
- Eigene „Tipps nach dem Start“ statt der Meshtastic-Tipps
- **Auffrischen** (kurzes Schwarz-Weiß-Blinken gegen Schlieren) einstellbar: aus, selten, normal, oft, oder von Hand
- **Bildschirmschoner** nach 1, 5, 15 oder 30 min ohne Tastendruck: Uhr, Logo, eigenes Bild, Bild mit Uhr, Infos oder eigener Text (z. B. Name und Telefonnummer), hell oder dunkel

### Uhrzeit
- Zeitzone und Sommerzeit (automatisch nach EU-Regel, immer Winter- oder immer Sommerzeit), Vorgabe Deutschland
- Uhr am Gerät von Hand stellen oder vom Konfigurator übernehmen

### GPS & Navigation
- Kompass aus der Laufrichtung (kein Kompass-Chip nötig), Peilung und Entfernung zum Ziel
- Bis zu 64 Wegpunkte, Ziel aus Wegpunkten, Knoten oder Routen, Ziel bleibt über Neustart erhalten
- **Routen:** bis zu 12 Routen mit Namen und je 40 Punkten, auf der Webseite geplant. Das Gerät führt Punkt für Punkt in Luftlinie und schaltet am Punkt automatisch weiter.
- Navigationsseite mit Pfeil, Himmelsrichtung, Tempo, Entfernung, Ankunftszeit und Ankunftssignal (Radius einstellbar)
- Navigation **pausieren** und **stoppen** (nur sichtbar, wenn eine läuft)
- Während Navigation, Track und auf Navigation/Kompass/Karte misst das GPS alle 2 s
- Zwischen zwei Messungen bleibt das GPS im Standby (nicht stromlos): Der nächste Fix kommt nach wenigen Sekunden statt nach ~20 s. Nicht genutzte Meshtastic-Module (Audio, Paxcounter, Reichweitentest, Store & Forward, ATAK, Fern-GPIO u. a.) sind nicht eingebaut (ab 0.8.0). Ab 0.8.1 verwirft das Gerät ungenaue Fixe (HDOP > 5 oder unter 5 Satelliten, bis 60 s lang) und unplausible Sprünge (> 500 m, schneller als 250 km/h).
- Wegpunkte aus dem Mesh übernehmen, Track-Aufzeichnung (Punkt alle ≥ 10 s und ≥ 10 m). Ab 0.8.3 startet jede Aufzeichnung einen neuen Track; bis zu 5 Tracks bleiben gespeichert (der älteste fällt weg). Menü „Track“: Track starten/stoppen und Tracks verwalten (Liste, Track löschen)
- **Abgesicherter Start:** Zweittaste beim Einschalten halten → Ziel, Routen und Track werden gelöscht (falls das Gerät wegen dieser Daten nicht startet)

### Offline-Karten
- Vektorkarte (Straßen, Wege, Gewässer, Orte) im Flash, 6 Zoomstufen (Maßstab 20 m, 50 m, 100 m, 150 m, 400 m, 1 km; Hinein- und Herauszoomen stehen im Menü nur, solange es weiter geht), Norden oben oder Laufrichtung, Verschieben, Wegpunkte und Ziel-Linie
- Pfeil zeigt die eigene Laufrichtung. „Karte folgt“ einstellbar: immer, erst am Rand oder nie (Gerät und Konfigurator)
- Fertige Karten: Detailkarten für Großstädte und Wandergebiete (z. B. Potsdam–Ludwigsfelde, Berlin, Harz, Rügen) und eine Übersicht für ganz Deutschland (ca. 50 × 50 km je Feld), gebaut per GitHub Action aus OpenStreetMap-Daten (`tools/mapgen/`). Zusätzlich Karten „Alle Wege“ (ab 0.8.2) mit allen Straßen und Wegen (auch Feld-, Wander- und Radwege), dafür in kleinere Teilkarten geteilt. Die Auswahl ist nach Bundesland geordnet
- Eigene Karte für ein frei gewähltes Gebiet im Browser bauen (Bereich „Karte“). Inhalte per Haken wählbar (Standard: alles), die Größe wird sofort angezeigt
- Wohnstraßen sind ab 0.8.2 in jeder Zoomstufe zu sehen

### WLAN & Update
- Konfigurator und Designer verbinden sich auch per WLAN (Adresse steht am Gerät unter Menü → WLAN & Web)
- **Update aus GitHub-Releases:** Mit WLAN prüft das Gerät kurz nach dem Verbinden und dann alle 12 h, ob es eine neue Version gibt. Installiert wird erst nach Bestätigung im Menü „Update“ (oben in den Einstellungen, dauert 2–4 Minuten). Schlägt es fehl, läuft die bisherige Firmware weiter. Während des Updates zeigt das Display weiter den alten Hinweis, die blaue LED blinkt (langsam: WLAN, schnell: Download). Mitlesen lässt es sich im Loader mit „Log mitlesen“ (ab 0.7.14).
- **Live-Standort (ab 0.8.6):** Einstellungen → „Live-Standort“ an/aus. Das Gerät schickt seine Position per WLAN (unterwegs z. B. Handy-Hotspot) alle 15 s bis 30 min an eine Webhook-Adresse (im Konfigurator unter GPS eintragen). Dabei misst das GPS mindestens so oft, wie gesendet wird. Nach jedem Neustart ist Live-Standort aus (ab 0.8.7), Adresse, Name und Intervall bleiben gespeichert.
- **Wichtig:** Bis einschließlich 0.7.11 brach das Update am Gerät ohne Meldung ab (das Gerät startete mit der alten Version neu). 0.7.12 deshalb einmal über den Loader installieren, danach klappt es am Gerät. Der Updater selbst wird nur über den Loader erneuert.

### Energie
- Energiesparprofile:
  - **Automatik** (Standard ab 0.8.0): GPS-Takt passt sich an. Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe alle 15 min, beim Laden alle 30 s, Akku unter 15 % alle 30 min. Bluetooth an, kein Neustart beim Wechsel
  - **Wandern:** GPS alle 30 s, Position alle 15 min, Bluetooth an
  - **Basis:** GPS alle 5 min, Position alle 30 min, Bluetooth an
  - **Nur Nachrichten** (ab 0.8.0): GPS aus, Bluetooth an, Position nur stündlich
  - **Maximal sparen:** GPS, Bluetooth und WLAN aus, Schlafmodus (Funk und Tasten wecken)
- Profil am Gerät oder im Konfigurator wählen; nur wenn sich Bluetooth oder Schlafmodus ändern, startet das Gerät neu
- Beim Update auf 0.8.0 wechseln Geräte mit Wandern, Basis oder ohne Profil einmalig auf Automatik
- **Akku-Anzeige** (ab 0.8.7): Ein voll geladener Akku zeigt 100 % (vorher je nach Messung nur 90–94 %). Am USB springt die Anzeige auf 100 %, sobald die Spannung 10 Minuten nicht mehr steigt.

### SOS, Wecker, Sensor
- **SOS** (Zweittaste 3 s): sendet Text mit Position und OSM-Link, wiederholt bis zum Abbruch. Countdown, Wiederholung, Kanal und Text im Konfigurator einstellbar (Vorgabe: 5 s, alle 30 s = kürzester Wert, „SOS! Notfall“; alter Standard 60 s wird beim Update auf 30 s gesetzt). Während SOS: GPS alle 2 s, Live-Standort alle 10 s (geht bei eingetragenem Live-Link immer an, auch im Modus Funknetz; Stand auf dem SOS-Bildschirm), Webhooks alle 15 s
  - **SOS geht an:** das aktuelle Funknetz (Meshtastic oder Kira-Funk, kein Wechsel, kein Neustart) oder **Eigene Einstellungen:** bis zu 3 Webhooks (Position als JSON mit `"sos": true`, per WLAN), Live-Standort geht bei SOS automatisch an und danach zurück in den alten Zustand, wahlweise zusätzlich ins Funknetz
  - **SOS über die Live-Seite:** Ist am Gerät ein Live-Link eingetragen und WLAN verbunden, liest das Gerät die Live-Seite selbst (alle 60 s, bei SOS oder beim Folgen alle 10 s). Meldet dort ein anderes Gerät SOS, piept es und bietet „Hinnavigieren“ an; das Ziel folgt der Live-Position. Alle Live-Geräte stehen außerdem unter Navigation → Knoten als „Live: Name“. Das Ziel nimmt immer die neueste Position: von der Live-Seite (WLAN) oder per Funk (Position bzw. SOS-Text); fällt WLAN weg, geht es automatisch per Funk weiter. Die Navigation zeigt die Quelle: „(Live)“ oder „(Funk)“, ab 2 min mit Alter
  - **SOS empfangen:** Ein ThinkKira, das ein SOS aus dem Funknetz bekommt, piept und bietet „Hinnavigieren“ an. Das Ziel folgt dabei jeder neuen SOS-Meldung (volle Genauigkeit aus dem SOS-Text). „SOS beendet“ wird angezeigt
- **Wecker & Erinnerungen:** bis zu 4, mit Wochentagen oder einmalig, eine Taste beendet das Klingeln. Im Schlafmodus kann ein Wecker bis zu einige Minuten später klingeln.
- **Umweltsensor** (BME280 o. ä. am I²C): an/aus im Menü, Messwerte als Baustein auf der Startseite

## Bedienung

### Tasten

| Taste | Kurz | Lang (0,5 s) | Sehr lang |
|---|---|---|---|
| Haupttaste | nächste Seite / nächster Eintrag | Menü öffnen / auswählen | 4 s: Ausschalten |
| Zweittaste | vorherige Seite / zurück | zur Startseite | 3 s: SOS (Countdown, jede Taste bricht ab) |

Die Belegung lässt sich im Designer ändern. Im Schlafmodus weckt die Zweittaste das Gerät.

### Seiten

Die 7 Seiten laufen im Kreis. Langes Drücken öffnet das Menü der jeweiligen Seite. Reihenfolge und Startseite stellt der Designer ein. Jede Seite außer Einstellungen lässt sich ausblenden: am Gerät unter Einstellungen → Seiten ein/aus oder im Designer. Standard: nur Nachrichten und Knoten ausgeblendet (0.8.7 setzt das einmalig für alle Geräte). Einstellungen sind immer die letzte Seite.

1. **Start**: Standard: Uhr groß, Akku, GPS-Status, letztes Signal, Position, Ziel und Entfernung (im Designer änderbar; weitere Bausteine: Knoten online, Nachrichten, Funkmodus, Umweltsensor)
2. **Nachrichten**: Antworten mit Schnellantworten, neue Nachricht, Chats
3. **Navigation**: „Navigation zu …“ (Wegpunkt, Knoten, Route), pausieren, stoppen, Wegpunkt speichern, Wegpunkte verwalten, Track (starten/stoppen, Tracks verwalten)
4. **Karte**: Zoom, Verschieben, Wegpunkt setzen, Ausrichtung, Karte folgt
5. **Knoten**: Nachricht senden, als Ziel wählen, Favorit, Trace Route, Signal-Info
6. **Einstellungen**: Update und Seiten ein/aus (ganz oben), Funk (Modus, Statistik, Ping), Anzeige & Töne (Licht, LEDs, Ton, Bildschirmschoner, Auffrischen), Verbindungen (Bluetooth, WLAN & Web), System (Energiesparen, Wecker, Umweltsensor, Uhrzeit & Zeitzone, Sprache, Neustart, Ausschalten)
7. **Kompass**: großer Kompass mit Ziel; Menü: Wegpunkt hier speichern, Wegpunkte verwalten, Track (starten/stoppen, Tracks verwalten)

## Webseite: Loader, Konfigurator, Designer, Karte

Projektseite: **https://devsven.de/Key/ThinkKira** (Chrome oder Edge am PC).

**Sprache:** Im Loader oben „Sprache / Language“ wählen: Deutsch (Standard) oder English. Die Wahl gilt für alle ThinkKira-Seiten (Loader, Konfigurator, Designer, Karte, Übersicht) und wird beim Installieren von ThinkKira aufs Gerät übernommen. Am Gerät lässt sie sich jederzeit unter Menü → System → Sprache umstellen (ab 0.8.3).

Die Seite holt Firmware **und** ihre eigenen Web-Dateien automatisch aus dem [neuesten GitHub-Release](https://github.com/Kirakodo/ThinkKiraM5/releases/latest). Ein neues Release reicht, an der Webseite muss nichts geändert werden.

### Loader
- **Firmware wählen:** neueste ThinkKira (empfohlen), ältere ThinkKira-Versionen, Original-Meshtastic fürs M5 (auch mit InkHUD-Anzeige) oder eine eigene `.bin` vom PC
- **Sprache / Language:** Deutsch (Standard) oder English für alle Seiten; nach dem Installieren stellt der Loader die gleiche Sprache am Gerät ein
- Nach dem Flashen startet das Gerät selbst in die neue Firmware, der Loader gibt den Anschluss frei und setzt seine Anzeige zurück
- **Gerät auslesen** (Chip, Speicher, installierte Firmware)
- **Backup erstellen** (komplettes Flash als `.bin`) und **Backup zurückspielen**

### Konfigurator (USB, Bluetooth oder WLAN)
- Meshtastic-Einstellungen: Gerät, Kanäle, Funk, GPS, Energie, WLAN (mit „Netze suchen“), Bluetooth, Anzeige, Sicherheit, Module. Bei ThinkKira-Geräten ist ausgeblendet, was die Firmware nicht nutzt oder nicht enthält (z. B. GPIO-Felder, Bildschirm-Optionen, Reichweitentest, Audio, Seriell, Speichern & Weiterleiten); ein grauer Hinweis nennt jeweils, was fehlt
- **Gemerkte WLANs:** Das Gerät merkt sich jedes WLAN, mit dem es verbunden war (bis zu 8). Fehlt das eingestellte, verbindet es sich nach 30 s automatisch mit einem gemerkten in der Nähe. Liste im Konfigurator unter WLAN: Namen und Passwörter ändern, Netze vorab anlegen, löschen, das verbundene WLAN steht am Gerät auf der Seite Einstellungen
- **Per WLAN verbinden:** Adresse des Geräts eingeben, der Konfigurator merkt sie sich
- **Speichern mit Rückmeldung:** zeigt „Gespeichert“, sobald die Einstellungen beim Gerät sind
- **Wegpunkte** verwalten, GPX importieren/exportieren, Ankunftsradius
- **Track herunterladen** als GPX; er erscheint zusätzlich im Bereich „Karte“
- **ThinkKira:** Funkmodus, Energiesparprofil, SOS-Einstellungen, Wecker & Erinnerungen, Uhr stellen
- **Design-Datei** aus dem Designer ans Gerät übertragen oder vom Gerät herunterladen
- **Karte laden:** Karte aus der Liste wählen (die Karte zur eigenen GPS-Position ist mit 📍 markiert) oder eigene `.tkm`-Datei wählen, Stück für Stück mit Quittung übertragen. Bricht die Übertragung ab, macht „Karte laden“ an derselben Stelle weiter.
- **Fehlersuche:** Fehlerprotokoll zum Kopieren, Laufzeit und Grund des letzten Neustarts, Neustart-Protokoll (Tab ThinkKira)
- **Neustart erkannt:** Startet das Gerät neu (z. B. nach dem Speichern), trennt der Konfigurator sauber. Danach selbst neu verbinden. Karte und Designer merken einen Neustart ebenfalls (ab Gerät 0.7.7).

> **Tipp:** Hängt der Karten-Upload oder antwortet das Gerät nicht, Gerät neu starten (Taste lang drücken oder USB kurz trennen), neu verbinden, 10 Sekunden warten und nochmal „Karte laden“ drücken.

### Designer
Läuft mit oder ohne Gerät, der Entwurf bleibt im Browser gespeichert.
- Seitenreihenfolge, Startseite und Bausteine der Startseite
- Menüs mit Untermenüs, „Standard für diese Seite“, Tastenbelegung (auch Doppelklick), Schnellantworten. Ältere Geräte bekommen automatisch ein Menü, das sie kennen.
- Statuszeile mit Symbolen (links/rechts), mit Vorschau wie auf dem Gerät
- „Tipps nach dem Start“
- Bildschirmschoner: Art, Zeit, Text und eigenes Bild (wird aus einem Foto in Schwarz-Weiß umgewandelt)
- **Live:** per USB, Bluetooth oder WLAN verbinden, Design vom Gerät laden, Änderungen sofort aufs Gerät
- Alles als **Design-Datei** (JSON) speichern und laden

### Karte
Deutschland-Karte (OpenStreetMap) im Browser.
- **Wegpunkte** per Klick setzen, als GPX speichern/laden und mit dem Gerät austauschen (USB, Bluetooth, WLAN)
- **Routen planen:** mehrere Routen mit Namen anlegen, Punkte per Klick oder Fadenkreuz („Punkt hier setzen“) setzen, verschieben, umsortieren; „Aufs Gerät“ lädt immer alle Routen hoch, „Vom Gerät“ holt immer alle, auf dem Gerät löschen, als GPX speichern
- **Track** vom Gerät oder aus einer GPX-Datei anzeigen: Start, Ende, Strecke, Dauer, Uhrzeit jedes Punkts, mit Regler; geschätztes Tempo je Punkt, Bewegungszeit, Ø- und Höchsttempo; ab 0.8.3 Liste der Tracks im Gerät, einzeln holen oder löschen; ab 0.8.5 „Alle Tracks herunterladen“, „Alle im Gerät löschen“, mehrere Tracks im Browser (wechseln, ein-/ausblenden, löschen)
- **Eigene Offline-Karte:** Ecke 1 und Ecke 2 anklicken, Ecken und Seiten verschieben (höchstens etwa 80 × 90 km), „Karte bauen“ (höchstens 700 KB), Datei speichern und im Konfigurator aufs Gerät laden

### Live-Karte
Die Adresse der Live-Seite (Beispiel: **https://example.com/live**) ist Webhook-Adresse und Karte zugleich: Das Gerät sendet dorthin, im Browser zeigt dieselbe Adresse eine Vollbild-Karte.
- Jedes Gerät bekommt eine eigene Farbe, über dem Punkt steht der Gerätename oder ein eigener Name (Konfigurator → GPS → Live-Standort)
- Alle Geräte, die an diese Adresse senden, erscheinen auf derselben Karte. Wer den Link kennt, sieht sie.
- Aufklappbarer Bereich „Geräte“: Name, letzter Standort, gesendet am/um, neuer Standort erwartet am/um (rot, wenn überfällig)
- Zustand: „In Bewegung“ oder „Steht seit HH:MM“ (Gerät bleibt innerhalb von 20 m); das Gerät sendet auch beim Stehen in jedem Intervall
- Pro Gerät ein/aus (bleibt im Browser gespeichert): **Route** (Weg der letzten 24 Stunden als Linie) und **Track** (GPS-Punkte; beim Darüberfahren Punkt X von Y, Zeit, Dauer und km ab Start, Tempo, Abstand und Zeit zum vorigen Punkt)
- SOS: Gerät rot markiert, Zeile „SOS aktiv“ mit Text, Bereich klappt auf
- Teilen pro Gerät (Knöpfe mit Symbolen): **WhatsApp**, **E-Mail** (Text mit Koordinaten und Kartenlink) und **An Gerät** (öffnet die Karten-Seite mit dem Standort als Wegpunkt, dort Gerät verbinden und hochladen)
- `web/live/live.php` liegt einmalig auf dem Server (nimmt die Positionen an und speichert alle einfachen Felder, `?data=1` liefert sie als JSON). Neue Felder brauchen keinen neuen Upload. Favicon, Apple-Icon, Manifest und Theme-Farbe übernimmt die Live-Seite automatisch von der Hauptseite eine Ebene höher. Aufräumen: Geräte ohne Meldung seit 7 Tagen fliegen raus, leere oder alte Gruppendateien werden gelöscht (Prüfung höchstens einmal pro Stunde). Die Karte selbst (`thinkkira-live.js`) kommt wie die anderen Web-Dateien aus dem neuesten Release.

## Roadmap

| Phase | Inhalt | Status |
|---|---|---|
| 1 | Grundlage: Fork, Build, GPS-Versionserkennung, USB-Befehle | fertig |
| 2 | Funk & Mesh: Meshtastic-Modus, Kira-Funk, Statistik | umgesetzt |
| 3 | Eigene E-Ink-Oberfläche, Designer | umgesetzt (v0.3.x) |
| 4 | Kompass, Wegpunkte, Track, Offline-Karten Deutschland | umgesetzt (v0.4.x) |
| 5 | Verbindungen: WLAN für Konfigurator/Designer, Update aus GitHub-Releases | umgesetzt (v0.5.x) |
| 6 | Strom: Energiesparprofile, Schlafmodus | umgesetzt (v0.6.x) |
| 7 | Extras: SOS-Einstellungen, Wecker, Umweltsensor, Bildschirmschoner, Uhrzeit | umgesetzt (v0.7.x) |
| 8 | Webseite: Loader, Konfigurator, Designer, Karte | läuft, Ausbau je Phase |

## Installation

### Flashen mit dem ThinkKira-Loader (empfohlen)
1. In Chrome oder Edge am PC öffnen: **https://devsven.de/Key/ThinkKira** → Tab **Loader**
2. Oben die Sprache wählen (Deutsch oder English).
3. ThinkNode M5 per USB-C anschließen.
4. Beim ersten Wechsel auf ThinkKira „Gerät vorher komplett löschen“ angehakt lassen.
5. **„Installieren / Aktualisieren“** klicken, Port wählen, warten bis „Fertig!“ erscheint.
6. Einstellungen danach im Tab **Konfigurator** (USB oder Bluetooth).

### Firmware-Dateien direkt
Im [neuesten Release](https://github.com/Kirakodo/ThinkKiraM5/releases/latest):
`thinkkira-m5.factory.bin` (komplettes Abbild mit Updater, Adresse 0x0), `thinkkira-m5.bin` (nur Update) und `thinkkira-updater.bin` (Update-Programm für die WLAN-Updates).
Karten liegen im Release `karten`, die Original-Meshtastic-Firmware im Release `meshtastic`.

### Selbst bauen und flashen (PlatformIO)
```bash
git clone --recursive https://github.com/Kirakodo/ThinkKiraM5
cd ThinkKiraM5
pip install -r .github/actions/setup-base/requirements.txt
pio run -e thinknode_m5_custom              # bauen
pio run -e thinknode_m5_custom -t upload    # flashen (USB)
pio device monitor -b 115200                # Log ansehen
```

### USB-Befehle
Im seriellen Monitor (115200 Baud) `kira help` eingeben und Enter drücken:

| Befehl | Zeigt |
|---|---|
| `kira info` | Version, GPS-Hardware, Flash, PSRAM, Speicher |
| `kira flash` | Flash-Partitionen |
| `kira gps` | GPS-Status und Position |
| `kira power` | Akku und USB |
| `kira nodes` | Anzahl Knoten |
| `kira mode` | Funkmodus anzeigen; `kira mode kira` bzw. `kira mode meshtastic` wechselt (Neustart) |
| `kira stats` | Funk-Statistik: Zähler, zuletzt gehörte Pakete (RSSI/SNR), Reichweitentest |
| `kira ping` | Reichweitentest an direkt erreichbare ThinkKira-Geräte |
| `kira reboot` | Neustart |

### Meshtastic-Updates übernehmen
```bash
git remote add upstream https://github.com/meshtastic/firmware   # einmalig
git fetch upstream && git merge upstream/develop
```

## Lizenz

GPL-3.0, wie die Meshtastic-Firmware, auf der dieses Projekt aufbaut.

Kartendaten: © OpenStreetMap-Mitwirkende, lizenziert unter ODbL.
