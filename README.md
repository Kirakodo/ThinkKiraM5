# ThinkKiraM5

Eigene Firmware für das **Elecrow ThinkNode M5**, ein Fork der [Meshtastic-Firmware](https://github.com/meshtastic/firmware).

> **Stand: v0.9.21 (28.12.2026).** Neu: Akku-Hinweis beim Laden: Bei 80 %, 90 % oder vollem Akku meldet das Gerät „Bitte abstecken, das schont den Akku“, einstellbar unter Einstellungen → Energie oder im Konfigurator, auch aus. Der Akkustand ist jetzt überall gleich. Home Assistant, KiraPortal, Jarvis und andere Mesh-Geräte bekamen bisher einen anderen Wert als Anzeige und Karte (z. B. 90 statt 100 %). „Licht aus nach“ lässt sich im Konfigurator einstellen, zusätzlich mit 15 und 30 Sekunden, und im ThinkKira-Programm unter „Alle Geräte“ zusammen mit SX und GAT. Ausgeschaltet fließt kein Strom mehr über die Funk-Leitung in den abgeschalteten Teil, WLAN wird vorher beendet. Gilt für Taste, Menü, App und leeren Akku. Das M5 steht im WLAN-Router (z. B. FRITZ!Box) mit seinem Gerätenamen statt „esp32s3-…“. Der Konfigurator zeigt „Fester PIN“ nur, wenn der passende Bluetooth-Modus eingestellt ist. Konsole mit `help`, `info`, `status`, `update` und mehr, im ThinkKira-Programm und in der App unter Gerät → Konsole, am USB-Kabel mit `help`. Ältere Versionen: [Versionen](#versionen).

Versionen: `0.<Phase>.<Fix>`. 1.0.0 kommt, wenn alle Phasen fertig sind.

## Inhalt

[Installieren](#installieren-und-aktualisieren) · [Funktionen](#funktionen) · [Tasten](#tasten) · [ThinkKira-Programm](#thinkkira-programm-pc-und-android) · [Webseite](#webseite) · [Versionen](#versionen) · [Selbst bauen](#selbst-bauen)

## Installieren und aktualisieren

**Erstes Mal (Loader):**
1. In Chrome oder Edge am PC **https://devsven.de/Key/ThinkKiraM5** öffnen → Tab **Loader**.
2. Gerät per USB-C anschließen.
3. „Installieren / Aktualisieren“ klicken, Port wählen, warten bis „Fertig!“.

**Updates:** am Gerät unter Einstellungen → **Update** (WLAN nötig, 2–4 min). Das Gerät prüft selbst alle 12 h. Schlägt ein Update fehl, läuft die alte Version weiter. Alternativ jederzeit über den Loader oder ohne Kabel aus dem [ThinkKira-Programm](#thinkkira-programm-pc-und-android).

Dateien direkt: [neuestes Release](https://github.com/Kirakodo/ThinkKiraM5/releases/latest) – `thinkkira-m5.factory.bin` (komplett, Adresse 0x0), `thinkkira-m5.bin` (nur Update). Karten im Release `karten`.

## Funktionen

- **Funk:** Kira-Funk (eigenes Netz, Standard für neue Geräte) oder Meshtastic-kompatibel, umschaltbar. Knotenliste wird bei jedem Start geleert (Favoriten bleiben).
- **Oberfläche:** 8 Seiten (Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Wetter, Einstellungen), zwei Tasten, Menüs, Schnellantworten, Statuszeile, Bildschirmschoner. Startseite und Einstellungsseite frei belegbar (Uhr, Akku, Laufzeit, GPS, letzte Position …). Alles im Designer anpassbar. Ausgeblendete Nachrichten-Seite erscheint bei neuen Nachrichten. Deutsch oder Englisch, metrisch oder imperial, 24- oder 12-Stunden-Uhr.
- **Navigation:** Kompass, bis 64 Wegpunkte, 12 Routen, Tracks, Ziel auch ein Knoten oder Live-Gerät (Ziel folgt der neuesten Position, per WLAN oder Funk).
- **Offline-Karten:** Vektorkarten aus OpenStreetMap im Gerät, fertig für Deutschland oder eigenes Gebiet im Browser bauen.
- **Wetter:** Seite mit dem Wetter für die eigene Position (WeatherNow, per WLAN). Als Wetter-Relais gibt das M5 die Daten per Funk an ein ThinkKiraGAT weiter.
- **Fester Standort:** ohne GPS-Empfang im Konfigurator unter „GPS“ Koordinaten eintragen.
- **Live-Standort:** sendet die Position per WLAN an die Live-Seite (Karte im Browser, teilen per WhatsApp/E-Mail). Bleibt auch nach einem Neustart an, bis du ihn ausschaltest. Nach dem Einschalten meldet er sich einmal auch ohne Position.
- **MQTT:** eigener oder öffentlicher Server, im Konfigurator einzeln wählbar, was gesendet (Standort, Akku, Name, Nachrichten, Daten anderer Geräte) und was geholt wird (Uhrzeit, Nachrichten, Standorte), je Kanal an oder aus. Läuft über WLAN.
- **SOS** (Zweittaste 3 s): ins aktuelle Funknetz oder an eigene Webhooks, Live-Standort geht automatisch an. Funk alle 30 s, Live alle 10 s. Empfängt ein ThinkKira ein SOS (Funk oder Live-Seite), bietet es „Hinnavigieren“ an.
- **WLAN:** merkt sich bis zu 8 Netze und verbindet sich automatisch mit einem bekannten. Verbundenes Netz steht auf der Seite Einstellungen. Im Router (z. B. FRITZ!Box) steht es mit seinem Gerätenamen, z. B. `ThinkKira-M5Nr1`.
- **Energie:** Profile Automatik (Standard), Wandern, Tour, Basis, Nur Nachrichten, Maximal sparen. Akku-Anzeige mit Verbrauch pro Stunde und Restlaufzeit. Mit Tour ca. 27–30 h. Akku-Hinweis beim Laden: bei 80 %, 90 %, voll oder aus. Soll das Laden von selbst enden, geht das mit einer schaltbaren Steckdose und der [Ladestation in Home Assistant](https://github.com/Kirakodo/ThinkKiraHA#ladestation).
- **Konsole:** `help` zeigt alle Befehle des Geräts, dazu `info`, `status`, `version`, `update`, `neustart`, `nodes`, `funk`, `suchen`, `live`, `mqtt`, `modus`, `sprache`, `gps`, `wlan`, `ping`, `wetter`. Im ThinkKira-Programm und in der App unter **Gerät** → **Konsole**, am USB-Kabel (115200 Baud) mit `help`.
- **Extras:** Wecker, LEDs einstellbar (Nachricht, Ziel erreicht, GPS-Fix, SOS, Track, Akku schwach), Uhrzeit mit Sommerzeit.

## Tasten

| Taste | Kurz | Lang | Sehr lang |
|---|---|---|---|
| Haupttaste | nächste Seite / Eintrag | Menü / auswählen | 4 s: Ausschalten |
| Zweittaste | vorherige Seite / zurück | Startseite | 3 s: SOS |

Zweittaste beim Einschalten halten: abgesicherter Start (löscht Ziel, Routen, Track).

## ThinkKira-Programm (PC und Android)

Ein Programm für alle ThinkKira-Geräte: [ThinkKira](https://github.com/Kirakodo/ThinkKira#download) für Windows und Android.

- Verbindet sich einmal mit dem M5 (WLAN, Bluetooth oder am PC USB) und merkt es sich. Konfigurator, Designer und Karte nutzen diese Verbindung.
- **Einstellungen** als Liste mit Suche, Gruppen und aktuellen Werten. **Für alle übernehmen** schickt Einstellungen, Kanäle oder ein Design an mehrere Geräte.
- **Orten:** Gerät auf der Karte, Entfernung und Richtung, **Piepen** (Gerät piept und blinkt).
- **Update ohne Kabel**, auch wenn das Gerät kein Internet hat.

## Webseite

**https://devsven.de/Key/ThinkKiraM5** – lädt Firmware und eigene Dateien automatisch aus dem neuesten Release.

- **Loader:** installieren, ältere Versionen, Original-Meshtastic, komplettes Backup (inkl. Karte, Wegpunkte, Routen, Tracks).
- **Konfigurator:** alle Einstellungen per USB, Bluetooth oder WLAN. Was ThinkKira nicht nutzt, ist ausgeblendet.
- **Mesh-Nummer:** Unter „Sicherheit“ gibt „Neue Mesh-Nummer“ dem Gerät eine eigene, neue Nummer, falls zwei Geräte dieselbe haben. Eine Sicherung überträgt den Schlüssel nur auf das Gerät zurück, von dem sie stammt.
- **Designer:** Seiten, Menüs, Tasten, Statuszeile, Bildschirmschoner.
- **Karte:** Wegpunkte, Routen und Tracks planen, vom Gerät holen und ins Gerät laden; eigene Offline-Karte bauen.
- **Live-Karte:** eigene Unterseite (Beispiel: `https://example.com/live`) für M5, SX und GAT. Ansehen nur mit Anmeldung, danach öffnet sich direkt die Karte. Die Geräte senden ohne Anmeldung an eine geheime Adresse (`?k=…`). Server-Teil: `web/live/` (`live.php`, daneben im Ordner `live/` die Dateien `anmelden.php`, `thinkkira-live.js` und Leaflet). Benutzer und Adresse verwaltet die Webseite (`_includes/thinkkira_live.php`).

## Versionen

| Version | Inhalt |
|---|---|
| 0.9.12 | Knopf „Neue Mesh-Nummer“ (Sicherheit), Sicherungen kopieren den Schlüssel nicht mehr auf ein anderes Gerät |
| 0.9.21 | Akku-Hinweis beim Laden: Bei 80 %, 90 % oder vollem Akku meldet das Gerät „Bitte abstecken, das schont den Akku“, einstellbar unter Einstellungen → Energie oder im Konfigurator, auch aus. |
| 0.9.20 | Der Akkustand ist jetzt überall gleich. Home Assistant, KiraPortal, Jarvis und andere Mesh-Geräte bekamen bisher einen anderen Wert als Anzeige und Karte (z. B. 90 statt 100 %). |
| 0.9.19 | „Licht aus nach“ im Konfigurator (Anzeige) und im ThinkKira-Programm für alle Geräte zusammen, neu auch 15 und 30 Sekunden |
| 0.9.18 | Ausgeschaltet fließt kein Strom mehr über die Funk-Leitung in den abgeschalteten Teil, WLAN wird vorher beendet. Gilt für Taste, Menü, App und leeren Akku. |
| 0.9.17 | Das M5 steht im WLAN-Router (z. B. FRITZ!Box) mit seinem Gerätenamen statt „esp32s3-…“. Der Konfigurator zeigt „Fester PIN“ nur, wenn der passende Bluetooth-Modus eingestellt ist. |
| 0.9.16 | Konsole: `help` zeigt alle Befehle des Geräts, dazu `info`, `status`, `version`, `update`, `neustart`, `nodes`, `funk`, `suchen` und mehr, gleich über USB, Bluetooth und WLAN |
| 0.9.15 | Live-Standort bleibt auch nach einem Neustart an, bis du ihn ausschaltest. Meldet sich beim Einschalten einmal bei der Live-Seite, auch ohne Position. Behoben: Die Geräte-Info im Konfigurator zeigt die ThinkKira-Version statt der Meshtastic-Nummer, der Loader beim Auslesen ebenso |
| 0.9.14 | MQTT im Konfigurator: Server, Senden, Holen und Kanäle einzeln wählbar |
| 0.9.13 | Box „Fester Standort“ im Konfigurator: Koordinaten eintragen, wenn das Gerät keinen GPS-Empfang hat |
| 0.9.11 | Schalter „Geräte-Telemetrie ins Netz senden“ im Konfigurator |
| 0.9.10 | Eingaben im Konfigurator bleiben gespeichert, Schnellantworten richtig gespeichert |
| 0.9.9 | Werte in der Einstellungs-Liste passen zu den Seiten (Knoten, Akku, Module, Nachrichten) |
| 0.9.8 | Einstellungen im ThinkKira-Programm als Liste mit Suche, Gruppen, Werten und Schaltern |
| 0.9.7 | „Für alle übernehmen“ bei mehreren Geräten |
| 0.9.6 | „Gerät suchen“ (Piepen und Blinken), Werkzeuge im App-Stil |
| 0.9.5 | Werkzeuge nutzen die zentrale Verbindung des ThinkKira-Programms |
| 0.9.4 | Update ohne Internet am Gerät |
| 0.9.3 | GPS-Empfänger wird zurückgesetzt, wenn er nach dem Standby hängt |
| 0.9.1–0.9.2 | Wetter-Seite, Wetter-Relais für ThinkKiraGAT, Wetter und WLAN-Ortung am Gerät schaltbar |

Alle Versionen: [Releases](https://github.com/Kirakodo/ThinkKiraM5/releases).

## Selbst bauen

```bash
git clone --recursive https://github.com/Kirakodo/ThinkKiraM5
cd ThinkKiraM5
pio run -e thinknode_m5_custom -t upload
```

USB-Befehle (115200 Baud): `help` oder `kira help`.

## Lizenz

GPL-3.0 wie Meshtastic. Kartendaten © OpenStreetMap-Mitwirkende, ODbL.
