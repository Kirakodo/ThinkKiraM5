# ThinkKiraM5

Eigene Firmware für das **Elecrow ThinkNode M5**, ein Fork der [Meshtastic-Firmware](https://github.com/meshtastic/firmware).

> **Stand: v0.9.10 (22.12.2026).** Neu: Name und alle anderen Eingaben im Konfigurator bleiben gespeichert (vorher kam manchmal der alte Wert zurück), zu lange Texte werden schon beim Tippen begrenzt, Schnellantworten werden richtig gespeichert. 0.9.9: Werte in der Einstellungs-Liste passen jetzt zu den Seiten (Knoten ohne das eigene Gerät, Akku, Module, Nachrichten). 0.9.8: Im ThinkKira-Programm sind die Einstellungen jetzt eine Liste mit Suche, Gruppen, aktuellen Werten und Schaltern. 0.9.7: Im ThinkKira-Programm mit mehreren verbundenen Geräten „Für alle übernehmen“ (Einstellungen, Kanäle, Design an mehrere Geräte). 0.9.6: „Gerät suchen“ (Piepen + Blinken, aus dem ThinkKira-Programm), Werkzeuge im Programm im App-Stil. Im ThinkKira-Programm verbinden sich Konfigurator, Designer und Karte von selbst. Kira-Funk und Meshtastic, eigene E-Ink-Oberfläche, Navigation, Offline-Karten, Live-Standort, SOS, Update per WLAN, Wetter-Seite für die eigene Position und Wetter-Relais für ThinkKiraGAT (WeatherNow). Neu: Update ohne Internet am Gerät über das ThinkKira-Programm.

Versionen: `0.<Phase>.<Fix>`. 1.0.0 kommt, wenn alle Phasen fertig sind.

## Installieren und aktualisieren

**Erstes Mal (Loader):**
1. In Chrome oder Edge am PC **https://devsven.de/Key/ThinkKiraM5** öffnen → Tab **Loader**.
2. Gerät per USB-C anschließen.
3. „Installieren / Aktualisieren“ klicken, Port wählen, warten bis „Fertig!“.

**Updates:** am Gerät unter Einstellungen → **Update** (WLAN nötig, 2–4 min). Das Gerät prüft selbst alle 12 h. Schlägt ein Update fehl, läuft die alte Version weiter. Alternativ jederzeit über den Loader.

Dateien direkt: [neuestes Release](https://github.com/Kirakodo/ThinkKiraM5/releases/latest) – `thinkkira-m5.factory.bin` (komplett, Adresse 0x0), `thinkkira-m5.bin` (nur Update). Karten im Release `karten`.

## Funktionen

- **Funk:** Kira-Funk (eigenes Netz, Standard für neue Geräte) oder Meshtastic-kompatibel, umschaltbar. Knotenliste wird bei jedem Start geleert (Favoriten bleiben).
- **Oberfläche:** 7 Seiten, zwei Tasten, Menüs, Schnellantworten, Statuszeile, Bildschirmschoner. Startseite und Einstellungsseite frei belegbar (Uhr, Akku, Laufzeit, GPS, letzte Position …). Alles im Designer anpassbar. Ausgeblendete Nachrichten-Seite erscheint bei neuen Nachrichten. Deutsch oder Englisch, metrisch oder imperial, 24- oder 12-Stunden-Uhr.
- **Navigation:** Kompass, bis 64 Wegpunkte, 12 Routen, Tracks, Ziel auch ein Knoten oder Live-Gerät (Ziel folgt der neuesten Position, per WLAN oder Funk).
- **Offline-Karten:** Vektorkarten aus OpenStreetMap im Gerät, fertig für Deutschland oder eigenes Gebiet im Browser bauen.
- **Live-Standort:** sendet die Position per WLAN an die Live-Seite (Karte im Browser, teilen per WhatsApp/E-Mail). Nach jedem Neustart aus.
- **SOS** (Zweittaste 3 s): ins aktuelle Funknetz oder an eigene Webhooks, Live-Standort geht automatisch an. Funk alle 30 s, Live alle 10 s. Empfängt ein ThinkKira ein SOS (Funk oder Live-Seite), bietet es „Hinnavigieren“ an.
- **WLAN:** merkt sich bis zu 8 Netze und verbindet sich automatisch mit einem bekannten. Verbundenes Netz steht auf der Seite Einstellungen.
- **Energie:** Profile Automatik (Standard), Wandern, Tour, Basis, Nur Nachrichten, Maximal sparen. Akku-Anzeige mit Verbrauch pro Stunde und Restlaufzeit. Mit Tour ca. 27–30 h.
- **Extras:** Wecker, LEDs einstellbar (Nachricht, Ziel erreicht, GPS-Fix, SOS, Track, Akku schwach), Uhrzeit mit Sommerzeit.

## Tasten

| Taste | Kurz | Lang | Sehr lang |
|---|---|---|---|
| Haupttaste | nächste Seite / Eintrag | Menü / auswählen | 4 s: Ausschalten |
| Zweittaste | vorherige Seite / zurück | Startseite | 3 s: SOS |

Zweittaste beim Einschalten halten: abgesicherter Start (löscht Ziel, Routen, Track).

## Webseite

**https://devsven.de/Key/ThinkKiraM5** – lädt Firmware und eigene Dateien automatisch aus dem neuesten Release.

- **Loader:** installieren, ältere Versionen, Original-Meshtastic, komplettes Backup (inkl. Karte, Wegpunkte, Routen, Tracks).
- **Konfigurator:** alle Einstellungen per USB, Bluetooth oder WLAN. Was ThinkKira nicht nutzt, ist ausgeblendet.
- **Designer:** Seiten, Menüs, Tasten, Statuszeile, Bildschirmschoner.
- **Karte:** Wegpunkte, Routen und Tracks planen, vom Gerät holen und ins Gerät laden; eigene Offline-Karte bauen.
- **Live-Karte:** eigene Unterseite (Beispiel: `https://example.com/live`), Server-Teil `web/live/live.php`.

## Selbst bauen

```bash
git clone --recursive https://github.com/Kirakodo/ThinkKiraM5
cd ThinkKiraM5
pio run -e thinknode_m5_custom -t upload
```

USB-Befehle (115200 Baud): `kira help`.

## Lizenz

GPL-3.0 wie Meshtastic. Kartendaten © OpenStreetMap-Mitwirkende, ODbL.
