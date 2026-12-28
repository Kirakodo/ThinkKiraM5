globalThis.process === void 0 && (globalThis.process = {
	env: {},
	versions: {},
	platform: "browser",
	cwd: () => "/"
}), globalThis.Buffer === void 0 && (globalThis.Buffer = { isBuffer: () => !1 });
// src/i18n-en.js
var e = {
	"MQTT einschalten": "Turn on MQTT",
	"MQTT geht erst, wenn du WLAN einschaltest.": "MQTT only works once you turn on Wi-Fi.",
	"Das Gerät verbindet sich selbst über sein WLAN.": "The device connects by itself over its Wi-Fi.",
	"öffentlicher Server. Dort können Fremde mitlesen.": "public server. Strangers can read along there.",
	"leer = ohne Anmeldung": "empty = no login",
	"Verschlüsselte Verbindung (TLS)": "Encrypted connection (TLS)",
	"Meist Port 8883, ohne TLS Port 1883": "Usually port 8883, without TLS port 1883",
	"Position des Geräts und Wegpunkte": "Device position and waypoints",
	"Akku-Hinweis: braucht ThinkKira 0.9.21 oder neuer.": "Battery hint: needs ThinkKira 0.9.21 or newer.",
	"bei 80 %": "at 80 %",
	"bei 90 %": "at 90 %",
	"wenn der Akku voll ist": "when the battery is full",
	"Beim Laden „bitte abstecken“ zeigen": "Show “please unplug” while charging",
	"Das Gerät kann das Laden nicht selbst stoppen, es sagt nur Bescheid. Automatisch geht es mit einer schaltbaren Steckdose und der „Ladestation“ in Home Assistant.": "The device cannot stop charging by itself, it only tells you. It works automatically with a switchable plug and the “charging station” in Home Assistant.",
	"Akku und Gerätewerte": "Battery and device values",
	"Akku, Spannung, Laufzeit": "Battery, voltage, uptime",
	"Name und Gerätetyp": "Name and device type",
	"Kanal-Nachrichten und alles Übrige": "Channel messages and everything else",
	"Daten anderer Geräte im Funknetz": "Data from other devices in the mesh",
	"Bei öffentlichen Servern nur, wenn diese Geräte es erlauben": "On public servers only if those devices allow it",
	"Aus dem Internet per WLAN": "From the internet over Wi-Fi",
	"Standorte anderer Geräte": "Locations of other devices",
	"Geholtes ins Funknetz weitergeben": "Pass fetched data on to the mesh",
	"Braucht Sendezeit": "Uses airtime",
	"Inhalt verschlüsselt lassen": "Keep content encrypted",
	"Lesen kann nur, wer den Kanal-Schlüssel hat": "Only those with the channel key can read it",
	"senden + holen": "send + fetch",
	"Bitte unten bei „Kanäle“ mindestens einen Kanal auf senden oder holen stellen.": "Please set at least one channel below under “Channels” to send or fetch.",
	"Bitte die Adresse ohne mqtt:// oder https:// eintragen, z. B. mqtt.example.com:8883.": "Please enter the address without mqtt:// or https://, e.g. mqtt.example.com:8883.",
	"Abgebrochen. Nichts wurde verändert.": "Cancelled. Nothing was changed.",
	"Gib diesem Gerät danach im Konfigurator unter „Sicherheit“ eine neue Mesh-Nummer, sonst gelten beide im Mesh als ein Gerät.": "Afterwards give this device a new mesh number in the configurator under “Security”, otherwise both count as one device in the mesh.",
	"Stammt es von einem anderen Gerät?": "Does it come from another device?",
	"Dieses Backup stammt von einem anderen Gerät. Trotzdem zurückspielen?": "This backup comes from another device. Restore it anyway?",
	"Sicherung eingespielt. Die Mesh-Nummer dieses Geräts bleibt, damit nicht zwei Geräte dieselbe haben.": "Backup restored. This device keeps its mesh number so that two devices never share one.",
	"Das Gerät hat noch keinen Schlüssel. Bitte zuerst unter „Funk“ die Region wählen.": "The device has no key yet. Please choose the region under “Radio” first.",
	"Neue Mesh-Nummer wird übernommen. Das Gerät startet neu.": "The new mesh number is being applied. The device restarts.",
	"Diesem Gerät eine neue Mesh-Nummer geben? Das Gerät startet neu. Andere sehen es dann als neues Gerät, die alte Nummer kommt nicht zurück. Name, Kanäle und Einstellungen bleiben.": "Give this device a new mesh number? The device restarts. Others will see it as a new device and the old number does not come back. Name, channels and settings stay.",
	"Jedes Gerät braucht eine eigene Nummer. Haben zwei Geräte dieselbe, gib einem davon hier eine neue.": "Every device needs its own number. If two devices share one, give one of them a new number here.",
	"Jetzige Nummer:": "Current number:",
	"Neue Mesh-Nummer": "New mesh number",
	"Mesh-Nummer": "Mesh number",
	"Bitte zuerst die rot markierten Felder prüfen.": "Please check the fields marked in red first.",
	"Bitte beide Namen eingeben.": "Please enter both names.",
	"Zu lang. Bitte kürzen und noch einmal speichern.": "Too long. Please shorten it and save again.",
	"Nicht gespeichert: Das Gerät nimmt keine Daten an.": "Not saved: the device does not accept data.",
	"Das Gerät hat die Einstellung abgelehnt.": "The device rejected the setting.",
	"Countdown 0–30 s, Wiederholen 30–3600 s, Kanal 0–7.": "Countdown 0–30 s, repeat 30–3600 s, channel 0–7.",
	"Bitte mindestens eine Antwort eingeben.": "Please enter at least one reply.",
	"Anleitung und Hinweise": "Instructions and notes",
	"WLAN-Ortung an/aus (ab 0.9.2)": "Wi-Fi location on/off (from 0.9.2)",
	"WLAN-Ortung: aus": "Wi-Fi location: off",
	"Wetter-Seite an/aus (ab 0.9.2)": "Weather page on/off (from 0.9.2)",
	"Wetter: an": "Weather: on",
	"Mit dem Schalter holt dieses Gerät zusätzlich das Wetter für ein ThinkKiraGAT (ohne WLAN): Es fragt per Funk nach dem Wetter für seine GPS-Position, dieses Gerät holt es per WLAN und funkt es zurück (je Gerät höchstens alle 5 Min). WLAN muss an und verbunden sein.": "With the switch this device also fetches the weather for a ThinkKiraGAT (no Wi-Fi): it asks by radio for the weather at its GPS position, this device fetches it via Wi-Fi and sends it back by radio (at most every 5 min per device). Wi-Fi must be on and connected.",
	"Server und Token gelten für die Seite „Wetter“ auf diesem Gerät (ab 0.9.1): Wetter für die eigene Position, geladen per WLAN, nur solange die Seite offen ist (alle 10 Min oder nach 2 km).": "Server and token are used for the “Weather” page on this device (from 0.9.1): weather for its own position, loaded via Wi-Fi only while the page is open (every 10 min or after 2 km).",
	"Wetter (WeatherNow)": "Weather (WeatherNow)",
	Wetter: "Weather",
	"Zur Seite Wetter (ab 0.9.1)": "To the Weather page (from 0.9.1)",
	"Wetter neu laden (ab 0.9.1)": "Reload weather (from 0.9.1)",
	"Zum Wetter": "To weather",
	"Wetter neu laden": "Reload weather",
	"Neu laden": "Reload",
	Bedeckt: "Overcast",
	"gefühlt 3°": "feels 3°",
	"Heute 2° bis 8°, Regen 60 %": "Today 2° to 8°, rain 60 %",
	"Wind 12 km/h, Böen 30 km/h, 81 %": "Wind 12 km/h, gusts 30 km/h, 81 %",
	"Sonne 08:12 – 16:01": "Sun 08:12 – 16:01",
	"Regen in 25 Min": "Rain in 25 min",
	jetzt: "now",
	"Stand 15:42, Potsdam": "Updated 15:42, Potsdam",
	Töne: "Sounds",
	"LEDs und Töne": "LEDs and sounds",
	"LEDs: braucht ThinkKira 0.8.26 oder neuer.": "LEDs: needs ThinkKira 0.8.26 or newer.",
	"Die ThinkKira-Oberfläche nutzt hier Einheiten (Entfernung, Tempo, Höhe), 12-Stunden-Uhr und Anzeigemodus: nur „Invertiert“ wirkt (E-Ink hat keine Farben). Bildschirmschoner, Seiten und Licht stellst du am Gerät, im Designer oder unter „System“ ein.": "The ThinkKira interface uses units (distance, speed, altitude), 12-hour clock and display mode here: only “Inverted” has an effect (E-Ink has no colours). Screensaver, pages and light are set on the device, in the Designer or under “System”.",
	"Die Akku-Messung ist für das Gerät fest eingestellt. Tiefschlaf-Dauer wird nicht genutzt.": "Battery measurement is fixed for this device. Deep-sleep duration is not used.",
	"Summer-Anschluss fest, keinen Vibrationsmotor. Die LED stellst du unter Gerät → „LEDs“ ein.": "Buzzer pin is fixed, no vibration motor. You set the LED under Device → “LEDs”.",
	"Nachricht empfangen (1× kurz)": "Message received (1× short)",
	"Ziel erreicht (3×)": "Destination reached (3×)",
	"SOS läuft (alle 2 s doppelt)": "SOS active (double every 2 s)",
	"GPS hat Position gefunden (2×)": "GPS found a position (2×)",
	"Track läuft (alle 30 s kurz)": "Track running (short every 30 s)",
	"Akku unter 15 % (alle 10 s kurz)": "Battery below 15 % (short every 10 s)",
	"Braucht ThinkKira 0.8.26 oder neuer.": "Needs ThinkKira 0.8.26 or newer.",
	"Blaue LED: wann sie blinkt. Der Hauptschalter ist auch am Gerät im Menü („LED-Hinweise“). Rote LED: kurzes Blinken als Lebenszeichen (Herzschlag); beim Laden leuchtet sie unabhängig davon.": "Blue LED: when it blinks. The main switch is also in the device menu (“LED notices”). Red LED: short blink as a sign of life (heartbeat); while charging it lights up regardless.",
	"Blaue LED an (Hauptschalter)": "Blue LED on (main switch)",
	"Rote LED: Herzschlag": "Red LED: heartbeat",
	"LEDs stellst du oben im Bereich „LEDs“ ein.": "You set the LEDs above in the “LEDs” box.",
	"Akku-Laufzeit (ungefähr, ab 0.8.25)": "Battery runtime (approx., from 0.8.25)",
	"Verbrauch in %/h (ab 0.8.25)": "Usage in %/h (from 0.8.25)",
	"Letzte Position (unten mittig, ab 0.8.25)": "Last position (bottom centre, from 0.8.25)",
	"Datum (ab 0.8.25)": "Date (from 0.8.25)",
	"Höhe (ab 0.8.25)": "Altitude (from 0.8.25)",
	"Verbindung WLAN/Bluetooth (ab 0.8.25)": "Connection Wi-Fi/Bluetooth (from 0.8.25)",
	"Energieprofil (ab 0.8.25)": "Power profile (from 0.8.25)",
	"Update verfügbar (nur wenn es eins gibt, ab 0.8.25)": "Update available (only if there is one, from 0.8.25)",
	"Akku und Laufzeit": "Battery and runtime",
	"Hinweis „Lang drücken öffnet das Menü“": "Hint “Long press opens the menu”",
	"Einstellungsseite (ab 0.8.25)": "Settings page (from 0.8.25)",
	"Was auf der Seite „Einstellungen“ steht, von oben nach unten. Das Menü (lang drücken) bleibt gleich.": "What the “Settings” page shows, top to bottom. The menu (long press) stays the same.",
	"Was auf der Startseite steht, von oben nach unten. „Letzte Position“ steht immer unten mittig. Was nicht mehr auf den Bildschirm passt, wird weggelassen.": "What the start page shows, top to bottom. “Last position” is always at the bottom centre. Whatever does not fit on the screen is left out.",
	"Die Bausteine der Einstellungsseite in der Datei sind ungültig.": "The settings page items in the file are invalid.",
	"Reicht noch ~31 h": "Lasts ~31 h",
	"Verbrauch 2,8 %/h": "Usage 2.8 %/h",
	"Letzte Position: vor 3m": "Last position: 3m ago",
	"Energie: Tour": "Power: Tour",
	"Update 0.8.26 verfügbar": "Update 0.8.26 available",
	"Akku 87 %, ~31 h": "Battery 87 %, ~31 h",
	"Kein Update": "No update",
	"Lang drücken öffnet das Menü.": "Long press opens the menu.",
	"Höhe: 42 m": "Altitude: 42 m",
	"WLAN: Zuhause": "Wi-Fi: Home",
	"Sa 05.12.2026": "Sa 05.12.2026",
	"Bluetooth ausschalten": "Turn Bluetooth off",
	"Bluetooth einschalten": "Turn Bluetooth on",
	"WLAN einschalten": "Turn Wi-Fi on",
	"WLAN ausschalten": "Turn Wi-Fi off",
	" – Das Schreiben wurde unterbrochen. Kein Problem: USB wieder anstecken und einfach nochmal installieren.": " – Writing was interrupted. No problem: plug USB back in and simply install again.",
	"Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe. Hier kannst du Namen und Passwörter ändern oder Netze vorab anlegen.": "Every Wi-Fi network the device has connected to is saved (up to 8). If the configured network is not found, it automatically connects to a saved one nearby. Here you can change names and passwords or add networks in advance.",
	"Name (SSID)": "Name (SSID)",
	"Passwort (leer = offenes WLAN)": "Password (empty = open network)",
	"Passwort (leer = unverändert)": "Password (empty = unchanged)",
	"Bitte einen WLAN-Namen eingeben (höchstens 32 Zeichen, ohne |).": "Please enter a Wi-Fi name (max. 32 characters, no |).",
	"Das Passwort muss 8 bis 63 Zeichen haben.": "The password must have 8 to 63 characters.",
	"WLAN gespeichert.": "Wi-Fi saved.",
	"WLAN hinzufügen": "Add Wi-Fi",
	Bearbeiten: "Edit",
	"Gemerkte WLANs": "Saved Wi-Fi networks",
	"Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe.": "Every Wi-Fi network the device has connected to is saved (up to 8). If the configured network is not found, it automatically connects to a saved one nearby.",
	Vergessen: "Forget",
	"Passt den GPS-Takt selbst an: Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe nach Einstellung unten, beim Laden alle 30 s, bei fast leerem Akku alle 30 min. Bluetooth bleibt an, kein Neustart.": "Adjusts the GPS rate itself: navigation, compass, map or track every 2 s, while in use every 2 min, at rest as set below, while charging every 30 s, with an almost empty battery every 30 min. Bluetooth stays on, no restart.",
	"GPS in Ruhe": "GPS at rest",
	"alle 2 min": "every 2 min",
	"alle 5 min (Standard)": "every 5 min (default)",
	"alle 15 min (spart am meisten)": "every 15 min (saves the most)",
	"immer an (schnellster Fix, braucht mehr Akku)": "always on (fastest fix, uses more battery)",
	"Wie oft das GPS sucht, wenn du das Gerät nicht bedienst und nicht navigierst. Dazwischen schläft der Empfänger. „Immer an“: kein Schlaf, Position sofort da, Akku hält kürzer. Bei fast leerem Akku gilt immer 30 min.": "How often the GPS searches when you are not using the device and not navigating. The receiver sleeps in between. “Always on”: no sleep, position right away, battery lasts less. With an almost empty battery it is always 30 min.",
	"Noch keine gemerkt.": "None saved yet.",
	"Wird geladen …": "Loading …",
	"Ausgeblendet, weil bei ThinkKira fest eingestellt oder nicht genutzt: ": "Hidden because ThinkKira has it fixed or does not use it: ",
	"Ausgeblendet, weil bei ThinkKira fest eingestellt oder nicht genutzt:": "Hidden because ThinkKira has it fixed or does not use it:",
	"Die GPS-Anschlüsse sind beim ThinkNode M5 fest.": "The GPS pins are fixed on the ThinkNode M5.",
	"Die Akku-Messung ist für das Gerät fest eingestellt.": "Battery measurement is fixed for this device.",
	"Das ThinkNode M5 hat keinen LAN-Anschluss.": "The ThinkNode M5 has no Ethernet port.",
	"Diese Funk-Bauteile hat das ThinkNode M5 nicht.": "The ThinkNode M5 does not have these radio parts.",
	"Diese Module sind in ThinkKira nicht eingebaut. Schnellantworten haben einen eigenen Reiter. RGB-Licht hat das Gerät nicht.": "These modules are not built into ThinkKira. Quick replies have their own tab. The device has no RGB light.",
	"JSON-Nachrichten kann die Firmware auf diesem Gerät nicht senden.": "The firmware cannot send JSON messages on this device.",
	"Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du im Reiter „Kira-Funk“.": "For Germany: region EU_868. Switch between the Meshtastic network and Kira radio in the “Kira radio” tab.",
	"Für Deutschland: Region EU_868.": "For Germany: region EU_868.",
	"Lange Knotennamen": "Long node names",
	"Nachrichten-Blasen": "Message bubbles",
	"FEM/LNA-Modus": "FEM/LNA mode",
	"Nur serielle HAL": "Serial HAL only",
	"SOS geht in das Funknetz, in dem das Gerät gerade ist (Meshtastic oder Kira-Funk). Es wird nicht gewechselt. Ist ein Live-Link eingetragen, geht der Live-Standort bei SOS an (alle 10 s, per WLAN) und danach zurück.": "SOS goes into the radio network the device is currently in (Meshtastic or Kira radio). It does not switch. If a live link is set, live location turns on during SOS (every 10 s, via Wi-Fi) and returns afterwards.",
	"SOS geht an": "SOS goes to",
	"Meshtastic-Netz (wie bisher)": "Meshtastic network (as before)",
	"ThinkKira-Netz (Kira-Funk)": "ThinkKira network (Kira radio)",
	"Eigene Einstellungen (Webhooks, Live-Standort)": "Custom settings (webhooks, live location)",
	"Zusätzlich ins Funknetz (Kanal oben)": "Also send over radio (channel above)",
	Webhook: "Webhook",
	"Bitte gültige Webhook-Adressen eingeben (beginnen mit https://).": "Please enter valid webhook addresses (start with https://).",
	"Solange es an ist, zeigt das Gerät oben einen Punkt im Ring.": "While it is on, the device shows a dot in a ring at the top.",
	"Live-Standort (Punkt im Ring, nur wenn an, ab 0.8.7)": "Live location (dot in a ring, only when on, from 0.8.7)",
	"Es bleibt auch nach einem Neustart an, bis du es ausschaltest.": "It stays on after a restart until you switch it off.",
	"Einstellungen bleiben immer ganz hinten.": "Settings always stay last.",
	"Name auf der Karte (leer = Gerätename)": "Name on the map (empty = device name)",
	Gerätename: "Device name",
	"Live-Standort: an": "Live location: on",
	"Live-Standort: aus": "Live location: off",
	"Live-Standort an": "Live location on",
	"Webhook-Adresse fehlt: im Konfigurator unter GPS → Live-Standort eintragen.": "Webhook address missing: enter it in the configurator under GPS → Live location.",
	"WLAN ist aus: im Konfigurator einschalten. Unterwegs z. B. Handy-Hotspot.": "Wi-Fi is off: turn it on in the configurator. On the road e.g. a phone hotspot.",
	"Sendet alle": "Sends every",
	"s per WLAN.": "s via Wi-Fi.",
	"Live-Standort senden an/aus (ab 0.8.6)": "Send live location on/off (from 0.8.6)",
	"Live-Standort": "Live location",
	"Live-Standort senden": "Send live location",
	"WLAN-Ortung": "Wi-Fi positioning",
	"Braucht ThinkKira 0.8.14 oder neuer.": "Needs ThinkKira 0.8.14 or newer.",
	"Position über WLAN, wenn GPS fehlt": "Position via Wi-Fi when GPS is missing",
	"Hat das GPS 5 Minuten keine Position und ist das Gerät mit WLAN verbunden, bestimmt es die Position aus den WLANs in der Nähe (höchstens alle 10 Minuten, Genauigkeit etwa 20–200 m). Dafür gehen die Kennungen (MAC-Adressen) der WLANs in der Nähe an beacondb.net. Standard: aus.": "If GPS has had no position for 5 minutes and the device is connected to Wi-Fi, it determines its position from nearby Wi-Fi networks (at most every 10 minutes, accuracy about 20–200 m). For this, the IDs (MAC addresses) of nearby Wi-Fi networks are sent to beacondb.net. Default: off.",
	"Live-Standort speichern": "Save live location",
	"Live-Standort gespeichert.": "Live location saved.",
	"Braucht ThinkKira 0.8.6 oder neuer.": "Needs ThinkKira 0.8.6 or newer.",
	"Webhook-Adresse": "Webhook address",
	"Senden alle": "Send every",
	"Letzter Versuch:": "Last attempt:",
	"Bitte eine gültige Adresse eingeben (beginnt mit https://).": "Please enter a valid address (starts with https://).",
	"Bitte zuerst die Webhook-Adresse eingeben.": "Please enter the webhook address first.",
	"noch nicht gesendet": "not sent yet",
	gesendet: "sent",
	"Fehler HTTP": "Error HTTP",
	"WLAN ist aus": "Wi-Fi is off",
	"WLAN nicht verbunden": "Wi-Fi not connected",
	"noch keine GPS-Position": "no GPS position yet",
	"Server nicht erreichbar": "Server not reachable",
	"Adresse ungültig": "Address invalid",
	"zu wenig Speicher": "not enough memory",
	"Ausgewählten im Gerät löschen": "Delete selected on device",
	"Alle im Gerät löschen": "Delete all on device",
	"Alle Tracks im Gerät gelöscht.": "All tracks deleted on the device.",
	"Alle Tracks im Gerät löschen (": "Delete all tracks on the device (",
	")? Das lässt sich nicht rückgängig machen. Hier im Browser bleiben sie erhalten.": ")? This cannot be undone. They stay here in the browser.",
	"Tracks hier im Browser (": "Tracks here in the browser (",
	"Track wählen": "Choose track",
	Einblenden: "Show",
	Ausblenden: "Hide",
	"“ hier im Browser löschen? Im Gerät bleibt er erhalten.": "” here in the browser? It stays on the device.",
	"Tracks vom Gerät geholt.": "tracks fetched from the device.",
	Tracks: "Tracks",
	"Uhrzeit (sobald gestellt)": "Time (once set)",
	"Akku-Symbol (Strich = USB angeschlossen)": "Battery icon (stroke = USB connected)",
	"GPS-Symbol (voll = Position, hohl = sucht, GPS aus = kein Symbol)": "GPS icon (filled = position, hollow = searching, GPS off = no icon)",
	"Ungelesene Nachrichten (Brief, nur wenn ungelesen)": "Unread messages (envelope, only when unread)",
	"Knoten online (Anzahl mit K)": "Nodes online (count with K)",
	"Funkmodus (M = Meshtastic, K = Kira-Funk)": "Radio mode (M = Meshtastic, K = Kira radio)",
	WLAN: "Wi-Fi",
	primär: "primary",
	an: "on",
	aus: "off",
	"Gilt für alle ThinkKira-Seiten und wird beim Installieren aufs Gerät übernommen.": "Applies to all ThinkKira pages and is applied to the device when installing.",
	"Chip und Speicher ausgelesen, nichts wurde verändert. Die laufende Firmware hat nach dem Neustart nicht rechtzeitig geantwortet. Das heißt nicht, dass keine Firmware drauf ist: Zeigt das Display die ThinkKira-Oberfläche, ist alles in Ordnung. Die genaue Version steht im Konfigurator unter ThinkKira.": "Chip and memory read, nothing was changed. The running firmware did not answer in time after the restart. That does not mean there is no firmware: if the display shows the ThinkKira interface, everything is fine. The exact version is shown in the configurator under ThinkKira.",
	"„Navigieren zu …“ ist eine feste Liste vom Gerät und lässt sich nicht bearbeiten. Für eine eigene Auswahl ein Untermenü anlegen und dort z. B. „Navigieren zu Wegpunkt …“, „… Knoten …“ und „Route …“ eintragen (ab 0.7.9), oder „Standard für diese Seite“ drücken.": "“Navigate to …” is a fixed list from the device and cannot be edited. For your own selection, create a submenu and add e.g. “Navigate to waypoint …”, “… node …” and “Route …” (from 0.7.9), or press “Default for this page”.",
	"Auf den Seiten und in den Menüs gleich: Weiter = nächste Seite bzw. nächster Eintrag, Zurück = vorige Seite bzw. eine Ebene zurück. Ist ein Doppelklick belegt, wartet das Gerät nach einem kurzen Druck einen Moment auf den zweiten (ab ThinkKira 0.7.4).": "The same on the pages and in the menus: Next = next page or next entry, Back = previous page or one level up. If a double click is assigned, the device waits a moment after a short press for the second one (from ThinkKira 0.7.4).",
	"Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden.": "Device and computer on the same Wi-Fi, Wi-Fi on the device turned on? If the browser asks about “devices on your local network”: allow. If that was denied: lock icon left of the address bar → Local network → Allow, then connect again.",
	"GPS aus, Bluetooth und WLAN aus. Das Gerät schläft und wacht bei Nachrichten und Tastendruck auf. Danach geht keine Verbindung per Bluetooth oder WLAN mehr – zurück über USB oder am Gerät (System → Energiesparen).": "GPS off, Bluetooth and Wi-Fi off. The device sleeps and wakes on messages and button presses. Afterwards no connection via Bluetooth or Wi-Fi works – go back via USB or on the device (System → Power saving).",
	"Kira-Funk nutzt ein eigenes Sync-Word: Die Geräte hören nur noch andere ThinkKira-Geräte im Kira-Funk, nicht mehr das Meshtastic-Netz. Kanäle und Verschlüsselung bleiben gleich. Beim Wechsel startet das Gerät neu.": "Kira radio uses its own sync word: the devices only hear other ThinkKira devices in Kira radio, no longer the Meshtastic network. Channels and encryption stay the same. The device restarts when switching.",
	"Gerät per USB-Kabel, Bluetooth oder WLAN verbinden. Danach lassen sich alle Einstellungen ändern. Für WLAN muss das Gerät im selben Netz sein; seine Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Connect the device via USB cable, Bluetooth or Wi-Fi. Afterwards all settings can be changed. For Wi-Fi the device must be on the same network; its address is shown on the device under Menu → Wi-Fi & Web.",
	"E-Paper leuchtet nicht selbst und lässt sich nicht dimmen; „dunkel“ zeigt den Schoner mit schwarzem Hintergrund. Das Bild bleibt auch ohne Strom stehen, der Schoner braucht also keinen Akku.": "E-paper does not glow by itself and cannot be dimmed; “dark” shows the screensaver with a black background. The image stays even without power, so the screensaver needs no battery.",
	"Erlaubt sind komplette Abbilder (*.factory.bin, an Adresse 0) und reine App-Dateien (*.bin, an Adresse 0x10000). Nur Dateien für den ESP32-S3 im ThinkNode M5 verwenden!": "Allowed are full images (*.factory.bin, at address 0) and plain app files (*.bin, at address 0x10000). Only use files for the ESP32-S3 in the ThinkNode M5!",
	"Gilt für die Seite in der Vorschau (Auge-Symbol links wählt die Seite). Leerer Text = Standardtext; Schalter zeigen dann automatisch ihren Zustand. Höchstens 2 Ebenen.": "Applies to the page in the preview (the eye icon on the left selects the page). Empty text = default text; switches then show their state automatically. At most 2 levels.",
	"Achtung: Mit der originalen Meshtastic-Firmware fehlen Kira-Funk, eigene Oberfläche, Navigation und Offline-Karte. Zurück zu ThinkKira geht jederzeit hier im Loader.": "Note: with the original Meshtastic firmware, Kira radio, the own interface, navigation and offline map are missing. You can go back to ThinkKira any time here in the loader.",
	"Das Gerät führt Punkt für Punkt in Luftlinie hin, nicht entlang von Wegen, und schaltet am Punkt automatisch zum nächsten. Punkte deshalb an Abzweigungen setzen.": "The device guides you point by point in a straight line, not along paths, and switches to the next point automatically. So set points at junctions.",
	"Alle Daten sind übertragen, aber das Gerät hat den Abschluss nicht bestätigt. Gerät trennen, neu verbinden und unter Karte nachsehen.": "All data has been transferred, but the device did not confirm the finish. Disconnect the device, reconnect and check under Map.",
	"Das Gerät hat die Karte nicht gespeichert. Bitte nochmal übertragen – hilft das nicht, auf dem Gerät Tracks löschen (Platz) und neu starten.": "The device did not save the map. Please transfer again – if that does not help, delete tracks on the device (space) and restart.",
	"Die Karte im Gerät ist unvollständig (": "The map on the device is incomplete (",
	". Bitte nochmal übertragen.": ". Please transfer again.",
	"Mit „Weiter“ blätterst du in dieser Reihenfolge, mit „Zurück“ rückwärts (Tasten siehe unten). Mit dem Schalter vor jeder Seite schaltest du sie an oder aus.": "“Next” pages through in this order, “Back” goes backwards (buttons see below). The switch in front of each page turns it on or off.",
	"Nötig: Chrome oder Edge am Computer (für USB und Bluetooth). Lizenz GPL-3.0, Grundlage ist die Meshtastic-Firmware. Kartendaten © OpenStreetMap-Mitwirkende.": "Required: Chrome or Edge on a computer (for USB and Bluetooth). Licence GPL-3.0, based on the Meshtastic firmware. Map data © OpenStreetMap contributors.",
	"Gut lesbare E-Ink-Seiten: Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Einstellungen. Auf Deutsch oder Englisch, frei gestaltbar im Designer.": "Easy-to-read e-ink pages: start, messages, navigation, compass, map, nodes, settings. In German or English, freely designable in the designer.",
	"Zweittaste 3 s halten startet den Countdown (jede Taste bricht ab). Dann geht der Text mit deiner Position an alle im Kanal, wiederholt bis zum Abbruch.": "Holding the second button for 3 s starts the countdown (any button cancels). Then the text with your position goes to everyone in the channel, repeated until cancelled.",
	"Das Gerät zeigt diese Tipps nach jedem Start nacheinander an, weiter mit einer Taste. Ohne Tipps startet es direkt. Die Meshtastic-Tipps sind entfernt.": "The device shows these tips one after another after every start, continue with a button. Without tips it starts directly. The Meshtastic tips are removed.",
	"Automatik passt GPS an Navigation, Kompass und Ruhe an. Dazu Wandern, Tour, Basis, Nur Nachrichten und Maximal sparen. Verbrauch in %/h am Gerät. Akku-Anzeige in der Statuszeile.": "Automatic adapts GPS to navigation, compass and rest. Plus Hiking, Tour, Basic, Messages only and Max saving. Usage in %/h on the device. Battery indicator in the status bar.",
	"GPS alle 30 s, Bluetooth, WLAN und Licht aus. Für lange Touren mit Track: hält am längsten mit laufendem GPS. Verbinden danach nur noch per USB. Danach startet das Gerät neu.": "GPS every 30 s, Bluetooth, Wi-Fi and light off. For long tours with track: lasts longest with GPS running. Afterwards connect via USB only. The device then restarts.",
	"ThinkKira im Gerät antwortet nicht. Bitte Gerät neu starten (Taste lang drücken oder USB kurz trennen), neu verbinden und 10 Sekunden warten.": "ThinkKira on the device does not answer. Please restart the device (long press or unplug USB briefly), reconnect and wait 10 seconds.",
	"„Per WLAN verbinden“ drücken. Fragt der Browser nach Zugriff auf „Geräte im lokalen Netzwerk“: Zulassen. Das gilt dauerhaft für diese Seite.": "Press “Connect via Wi-Fi”. If the browser asks for access to “devices on your local network”: allow. This applies permanently for this page.",
	"Sendet einen Ping an alle direkt erreichbaren ThinkKira-Geräte (ohne Weiterleitung). Jede Antwort zeigt, wie gut beide Seiten sich hören.": "Sends a ping to all directly reachable ThinkKira devices (no relaying). Each answer shows how well both sides hear each other.",
	"Gerät und Computer sind im selben WLAN. WLAN ist am Gerät eingeschaltet (Konfigurator → Einstellungen → WLAN). Bluetooth ist dann aus.": "Device and computer are on the same Wi-Fi. Wi-Fi is turned on at the device (Configurator → Settings → Wi-Fi). Bluetooth is then off.",
	"Optional: Gerät verbinden, um Wegpunkte, Routen und Track auszutauschen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Optional: connect a device to exchange waypoints, routes and track. The Wi-Fi address is shown on the device under Menu → Wi-Fi & Web.",
	"Alle Wegpunkte, Routen und den Track IM GERÄT löschen? Das lässt sich nicht rückgängig machen. Hier im Browser bleibt alles erhalten.": "Delete all waypoints, routes and the track ON THE DEVICE? This cannot be undone. Everything stays here in the browser.",
	"ThinkKira ist eine eigene Firmware für das Elecrow ThinkNode M5: ein LoRa-Funkgerät mit E-Ink-Anzeige, GPS und langer Akkulaufzeit.": "ThinkKira is a custom firmware for the Elecrow ThinkNode M5: a LoRa radio with e-ink display, GPS and long battery life.",
	"Steht auf jeder Seite ganz oben. WLAN- und Bluetooth-Symbol erscheinen nur, solange eine Verbindung besteht.": "Shown at the top of every page. The Wi-Fi and Bluetooth icons only appear while connected.",
	"Diese Wegpunkte sind in diesem Browser gespeichert, getrennt vom Gerät. Löschen oder Zurücksetzen des Geräts ändert sie nicht.": "These waypoints are stored in this browser, separate from the device. Erasing or resetting the device does not change them.",
	"„Netze suchen“ lässt das Gerät die WLAN-Netze in der Nähe suchen (dauert ein paar Sekunden). Ist WLAN an, ist Bluetooth aus.": "“Scan networks” lets the device search for Wi-Fi networks nearby (takes a few seconds). When Wi-Fi is on, Bluetooth is off.",
	"Seiten, Startseite, Menüs, Tasten und Bildschirmschoner gestalten. Mit Live-Modus siehst du jede Änderung sofort am Gerät.": "Design pages, start page, menus, buttons and screensaver. With live mode you see every change on the device right away.",
	"Hier stellst du die Oberfläche des ThinkKira ein, mit oder ohne Gerät. Der Entwurf bleibt in diesem Browser gespeichert.": "Here you set up the ThinkKira interface, with or without a device. The draft stays saved in this browser.",
	"Neueste zuerst. „Ablauf“ zeigt, was im Gerät gerade lief, als es neu startete. Bei Problemen bitte diese Liste schicken.": "Newest first. “Sequence” shows what was running on the device when it restarted. If there are problems, please send this list.",
	"Meshtastic-kompatibel. Dazu „Kira-Funk“: ein eigenes Netz nur für ThinkKira-Geräte. Funk-Statistik und Reichweitentest.": "Meshtastic compatible. Plus “Kira radio”: a separate network only for ThinkKira devices. Radio statistics and range test.",
	"Das Gerät antwortet nicht auf die WLAN-Suche. Bitte zuerst die neueste ThinkKira-Firmware über den Loader aufspielen.": "The device does not answer the Wi-Fi scan. Please first install the latest ThinkKira firmware via the loader.",
	"Hier erscheinen Nachrichten, die ankommen, solange die Seite verbunden ist. Ältere stehen am Gerät unter Nachrichten.": "Messages that arrive while the page is connected appear here. Older ones are on the device under Messages.",
	"Bis zu 4 Wecker. Ohne gewählten Tag klingelt er einmal und schaltet sich dann aus. Eine Taste beendet das Klingeln.": "Up to 4 alarms. Without a chosen day it rings once and then turns itself off. A button stops the ringing.",
	"Mit allen Wegen passen etwa 15 × 15 km auf das Gerät, in Städten weniger. Weniger Haken = größeres Gebiet möglich.": "With all paths about 15 × 15 km fit on the device, less in cities. Fewer checkmarks = larger area possible.",
	"Wurde es abgelehnt: Schloss-Symbol links neben der Adresszeile → „Lokales Netzwerk“ → Zulassen, Seite neu laden.": "If it was denied: lock icon left of the address bar → “Local network” → Allow, reload the page.",
	"ist installiert. Das Gerät startet neu, die Verbindung ist getrennt. Für aktuelle Geräte-Infos „Gerät auslesen“.": "is installed. The device restarts, the connection is closed. For current device info use “Read device”.",
	"Der Ausschnitt war zu groß und wurde auf die Höchstgröße verkleinert. Ecken und Seiten lassen sich verschieben.": "The selection was too large and was reduced to the maximum size. Corners and sides can be moved.",
	"Klick auf die Karte (Fadenkreuz-Zeiger) setzt einen Wegpunkt. Wegpunkte bleiben in diesem Browser gespeichert.": "Click on the map (crosshair pointer) to set a waypoint. Waypoints stay saved in this browser.",
	"Firmware aufspielen: Gerät per USB-C anschließen, „USB“ klicken, „Installieren“. Vorher am besten ein Backup.": "Install firmware: connect the device via USB-C, click “USB”, “Install”. Best make a backup first.",
	"Noch keine Wegpunkte. Auf die Karte klicken, um einen zu setzen. Punkte lassen sich mit der Maus verschieben.": "No waypoints yet. Click on the map to set one. Points can be dragged with the mouse.",
	"Gebiet wählen, Karte bauen lassen (höchstens 700 KB), dann direkt aufs Gerät laden oder als Datei speichern.": "Choose an area, have the map built (at most 700 KB), then load it straight onto the device or save it as a file.",
	"Karten für ganz Deutschland, ohne Internet auf dem Gerät. Eigene Gebiete baust du dir auf der Seite „Karte“.": "Maps for all of Germany, without internet on the device. You build your own areas on the “Map” page.",
	"Der USB-Anschluss ist belegt. Andere Programme oder Browser-Tabs mit dem Gerät schließen und neu verbinden.": "The USB port is busy. Close other programs or browser tabs using the device and reconnect.",
	"Keine Verbindung zum Bootloader. Kabel neu stecken; falls nötig die Taste beim Einstecken gedrückt halten.": "No connection to the bootloader. Replug the cable; if needed, hold the button while plugging in.",
	"Firmware wählen (normalerweise die neueste ThinkKira), dann oben „Installieren / Aktualisieren“ klicken.": "Choose a firmware (usually the latest ThinkKira), then click “Install / Update” above.",
	"Name, Funk-Region (EU_868), Kanäle und WLAN einstellen. Nachrichten lesen und schreiben, Knoten ansehen.": "Set name, radio region (EU_868), channels and Wi-Fi. Read and write messages, view nodes.",
	"Auf die Karte klicken – oder Karte verschieben und „Punkt hier setzen“ (Fadenkreuz in der Kartenmitte).": "Click on the map – or move the map and use “Set point here” (crosshair in the middle of the map).",
	"Dein Browser kann nicht auf USB oder Bluetooth zugreifen. Bitte Chrome oder Edge am Computer verwenden.": "Your browser cannot access USB or Bluetooth. Please use Chrome or Edge on a computer.",
	"Abstand nur, wenn beide ihre Position senden. Auf der Seite „Karte“ siehst du die Knoten mit Position.": "Distance only if both send their position. On the “Map” page you see the nodes with position.",
	"Ältere Version: nur nötig, wenn die neueste Probleme macht. Einstellungen können dabei verloren gehen.": "Older version: only needed if the latest one causes problems. Settings may be lost.",
	"KB). Gerät neu starten, neu verbinden und nochmal übertragen – es geht dann an dieser Stelle weiter.": "KB). Restart the device, reconnect and transfer again – it will continue from this point.",
	"Keine Antwort vom ThinkKira-Modul. Bitte die neueste ThinkKira-Firmware über den Loader aufspielen.": "No answer from the ThinkKira module. Please install the latest ThinkKira firmware via the loader.",
	"Tempo geschätzt aus Strecke und Zeit zwischen den Punkten (Luftlinie, Punkt alle ≥ 10 s und ≥ 10 m)": "Speed estimated from distance and time between points (straight line, a point every ≥ 10 s and ≥ 10 m)",
	"Innerhalb dieses Abstands meldet das Gerät „Ziel erreicht“ (Ton + LED) und beendet die Navigation.": "Within this distance the device reports “Target reached” (sound + LED) and ends the navigation.",
	"So sehen die Seiten im Standard-Design aus (Beispielwerte). Im Designer kannst du alles anpassen.": "This is how the pages look in the default design (sample values). You can adjust everything in the designer.",
	"Zu Wegpunkten und Knoten navigieren, Routen mit mehreren Punkten, Kompass, aufgezeichneter Track.": "Navigate to waypoints and nodes, routes with several points, compass, recorded tracks.",
	"KB) aufs Gerät laden? Eine vorhandene Offline-Karte wird ersetzt. Dauert per USB einige Minuten.": "KB) onto the device? An existing offline map will be replaced. Takes a few minutes via USB.",
	"Route navigieren/beenden: bei mehreren Routen Auswahl nach Name (Routen aus der Karte, ab 0.7.7)": "Navigate/end route: with several routes choose by name (routes from the map, from 0.7.7)",
	"Das Gerät antwortet, schickt aber keinen Track. Bitte Gerät neu starten und nochmal versuchen.": "The device answers but sends no track. Please restart the device and try again.",
	"Der gespeicherte Entwurf ließ sich nicht öffnen. Der Designer startet mit dem Standard-Design.": "The saved draft could not be opened. The designer starts with the default design.",
	"Der Track ist zu groß, um ihn im Browser zu behalten. Er wird nur bis zum Neuladen angezeigt.": "The track is too large to keep in the browser. It is only shown until the page is reloaded.",
	"GPS aus, Bluetooth an, Position nur stündlich. Für drinnen oder wenn kein Standort nötig ist.": "GPS off, Bluetooth on, position only hourly. For indoors or when no location is needed.",
	"Vom Gerät kommt gerade gar keine Antwort. Bitte trennen, neu verbinden und nochmal versuchen.": "No answer at all from the device right now. Please disconnect, reconnect and try again.",
	"Das Gerät antwortet nicht auf den Kartenstart. Bitte Gerät neu starten und erneut verbinden.": "The device does not answer the map start. Please restart the device and connect again.",
	"Wegpunkte und Routen planen, Track ansehen, eigene Offline-Karte bauen und aufs Gerät laden.": "Plan waypoints and routes, view tracks, build your own offline map and load it onto the device.",
	"Erscheinen auf dem Gerät unter Nachrichten → Antworten. Zeichen ; und | sind nicht erlaubt.": "Appear on the device under Messages → Replies. The characters ; and | are not allowed.",
	"USB, Bluetooth und WLAN. Konfigurator, Designer und Karte verbinden sich direkt im Browser.": "USB, Bluetooth and Wi-Fi. Configurator, designer and map connect directly in the browser.",
	"GPS alle 30 s, Position alle 15 min, Bluetooth an. Für unterwegs mit Navigation und Track.": "GPS every 30 s, position every 15 min, Bluetooth on. For outings with navigation and track.",
	"Schalter „Punkte auf der Karte setzen“ einschalten und nacheinander auf die Karte klicken.": "Turn on the switch “Set points on the map” and click on the map one after another.",
	"Gespeichert und ans Gerät übertragen. Es übernimmt die Einstellungen (startet ggf. neu).": "Saved and transferred to the device. It applies the settings (restarts if needed).",
	"Im Schlafmodus („Maximal sparen“) kann ein Wecker bis zu einige Minuten später klingeln.": "In sleep mode (“Max saving”) an alarm may ring up to a few minutes late.",
	"Regler bewegen oder auf die Linie bzw. einen Punkt zeigen, um Zeit und Strecke zu sehen.": "Move the slider or point at the line or a point to see time and distance.",
	"Der Browser hat den Zugriff verweigert. Seite über https öffnen und erneut versuchen.": "The browser denied access. Open the page via https and try again.",
	"Dieser Browser kann keine USB-Geräte ansprechen. Bitte Chrome oder Edge am PC nutzen.": "This browser cannot access USB devices. Please use Chrome or Edge on a computer.",
	"ThinkNode M5 per USB-C anschließen und „USB“ klicken. Danach erscheinen die Aktionen.": "Connect the ThinkNode M5 via USB-C and click “USB”. The actions appear afterwards.",
	". Ecken (1, 2) und Seiten lassen sich verschieben, bis die Höchstgröße erreicht ist.": ". Corners (1, 2) and sides can be moved until the maximum size is reached.",
	"Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).": "Please enter the device address (shown on the device under Menu → Wi-Fi & Web).",
	"Diese Version verlangt ein komplettes Löschen. Vorher „Backup erstellen“ empfohlen.": "This version requires a full erase. Making a backup first is recommended.",
	"Dieses Gerät speichert nur eine Route. Mehrere Routen mit Namen ab ThinkKira 0.7.9.": "This device stores only one route. Several named routes from ThinkKira 0.7.9.",
	"Jede Taste beendet den Bildschirmschoner. Am Gerät: Einstellungen → Anzeige & Töne.": "Any button ends the screensaver. On the device: Settings → Display & sounds.",
	"Bildschirmschoner: was er zeigt (Uhr, Logo mit Uhr/Datum/Name, Bild, Infos, Text)": "Screensaver: what it shows (clock, logo with clock/date/name, image, info, text)",
	"Erscheinen auf dem Gerät unter Nachrichten → Antworten. Eine Nachricht pro Zeile.": "Appear on the device under Messages → Replies. One message per line.",
	"Mit Wohnstraßen, Feld- oder Wanderwegen passt höchstens etwa 15 × 15 km (gewählt:": "With residential streets, field or hiking paths at most about 15 × 15 km fit (chosen:",
	"Das Gerät hat das Speichern der Route nicht bestätigt. Bitte nochmal versuchen.": "The device did not confirm saving the route. Please try again.",
	"Alle Einstellungen, Kanäle und den Namen als Datei sichern oder zurückspielen.": "Back up or restore all settings, channels and the name as a file.",
	"Bluetooth-Verbindung fehlgeschlagen. Gerät in der Nähe? Bluetooth am Gerät an?": "Bluetooth connection failed. Device nearby? Bluetooth on the device turned on?",
	"Zeitüberschreitung: Das Gerät antwortet nicht. Kabel prüfen und neu verbinden.": "Timeout: the device does not answer. Check the cable and reconnect.",
	"Die Sprache am Gerät stellst du jederzeit unter Menü → System → Sprache um.": "You can change the device language any time under Menu → System → Language.",
	"ThinkNode M5 per USB-C anschließen, oben „USB“ klicken und den Port wählen.": "Connect the ThinkNode M5 via USB-C, click “USB” above and choose the port.",
	"“ wurde zurückgespielt. Das Gerät startet neu, die Verbindung ist getrennt.": "” was restored. The device restarts, the connection is closed.",
	"Gespeichert. Falls nötig startet das Gerät neu – dann bitte neu verbinden.": "Saved. If needed the device restarts – then please reconnect.",
	"Navigation pausieren/fortsetzen (nur sichtbar, wenn eine läuft, ab 0.7.9)": "Pause/resume navigation (only visible while one is running, from 0.7.9)",
	"OK;Ja;Nein;Bin unterwegs;Komme gleich;Alles gut;Wo bist du?;Brauche Hilfe": "OK;Yes;No;On my way;Coming soon;All good;Where are you?;Need help",
	"– zu groß, höchstens etwa 80 × 90 km. Ecken oder Seiten zusammenschieben.": "– too large, at most about 80 × 90 km. Push corners or sides together.",
	"Das Gerät verbindet sich noch. Bitte warten, bis oben „verbunden“ steht.": "The device is still connecting. Please wait until “connected” is shown above.",
	"GPS, Bluetooth und Schlafmodus wurden von Hand oder per App eingestellt.": "GPS, Bluetooth and sleep mode were set by hand or via the app.",
	"SOS mit Position an alle (Taste lange drücken), Wecker und Erinnerungen.": "SOS with position to everyone (long press), alarm clock and reminders.",
	"geht nur in Chrome oder Edge am Computer. Alternativ per WLAN verbinden.": "only works in Chrome or Edge on a computer. Alternatively connect via Wi-Fi.",
	"nicht gefunden – auf dem Gerät läuft keine (aktuelle) ThinkKira-Firmware": "not found – the device is not running a (current) ThinkKira firmware",
	"Alle Wegpunkte hier im Browser entfernen? Das Gerät bleibt unverändert.": "Remove all waypoints here in the browser? The device stays unchanged.",
	"Neue Versionen lädt das Gerät selbst über WLAN: Menü → System → Update.": "The device downloads new versions itself via Wi-Fi: Menu → System → Update.",
	"Bildschirmschoner hell oder dunkel (weißer oder schwarzer Hintergrund)": "Screensaver light or dark (white or black background)",
	"Das Gerät hat den Kartenempfang abgebrochen. Bitte nochmal übertragen.": "The device aborted the map transfer. Please transfer again.",
	"Das Gerät hat seine Wegpunkte noch nicht geschickt. Bitte kurz warten.": "The device has not sent its waypoints yet. Please wait a moment.",
	"Das neueste Release konnte nicht geladen werden. Backup geht trotzdem.": "The latest release could not be loaded. Backup still works.",
	"GPS aus, Bluetooth an, Position nur stündlich. Nachrichten wie gewohnt": "GPS off, Bluetooth on, position only hourly. Messages as usual",
	". Für Karten bitte zuerst im Loader die neueste Version installieren.": ". For maps, please first install the latest version in the loader.",
	"Für Karten bitte zuerst im Loader die neueste ThinkKira installieren.": "For maps, please first install the latest ThinkKira in the loader.",
	"KB, höchstens 700 KB passen. Gebiet verkleinern oder Haken entfernen.": "KB, at most 700 KB fit. Make the area smaller or remove checkmarks.",
	"Routen kann das Gerät ab ThinkKira 0.7.7. Bitte zuerst aktualisieren.": "Routes need ThinkKira 0.7.7 or later on the device. Please update first.",
	"GPS aus, Bluetooth und WLAN aus, Schlafmodus (Funk und Tasten wecken": "GPS off, Bluetooth and Wi-Fi off, sleep mode (radio and buttons wake",
	"Das Gerät hat nicht auf alles geantwortet. Bitte nochmal versuchen.": "The device did not answer everything. Please try again.",
	"Gerät startet neu. Verbindung getrennt. Bitte danach neu verbinden.": "Device is restarting. Connection closed. Please reconnect afterwards.",
	"Das Gerät hat sein Design noch nicht geschickt. Bitte kurz warten.": "The device has not sent its design yet. Please wait a moment.",
	"Ein Untermenü ist leer. Bitte Einträge hinzufügen oder es löschen.": "A submenu is empty. Please add entries or delete it.",
	"Es gibt ungespeicherte Änderungen. Trotzdem trennen und verwerfen?": "There are unsaved changes. Disconnect and discard anyway?",
	"Wegpunkt: Aktion nicht möglich (voll, ungültig oder nicht gefunden": "Waypoint: action not possible (full, invalid or not found",
	"Die Verbindung ist schon offen. Erst trennen, dann neu verbinden.": "The connection is already open. Disconnect first, then reconnect.",
	"Ecke 1 ist gesetzt. Jetzt die gegenüberliegende Ecke 2 anklicken.": "Corner 1 is set. Now click the opposite corner 2.",
	"GPS alle 5 min, Position alle 30 min, Bluetooth an. Guter Alltag.": "GPS every 5 min, position every 30 min, Bluetooth on. Good for everyday use.",
	"und die Zertifikats-Warnung bestätigen (Erweitert → Weiter zu …).": "and confirm the certificate warning (Advanced → Proceed to …).",
	"Gespeichert. Das Gerät startet neu – danach bitte neu verbinden.": "Saved. The device restarts – please reconnect afterwards.",
	"Volles Auffrischen (kurzes Schwarz-Weiß-Blinken gegen Schlieren)": "Full refresh (short black-white flash against ghosting)",
	"Das Gebiet ist zu groß. Bitte höchstens etwa 80 × 90 km wählen.": "The area is too large. Please choose at most about 80 × 90 km.",
	"Design übertragen. Das Gerät zeigt die neue Oberfläche sofort.": "Design transferred. The device shows the new interface right away.",
	"Meshtastic (Standard, kompatibel mit allen Meshtastic-Geräten)": "Meshtastic (default, compatible with all Meshtastic devices)",
	"Wegpunkte, Routen und Track bearbeitest du im Bereich „Karte“.": "You edit waypoints, routes and track in the “Map” section.",
	"). Bitte auf dem Gerät welche löschen oder weniger auswählen.": "). Please delete some on the device or select fewer.",
	"--- Verbindung weg (Neustart?), Log wartet auf das Gerät ---": "--- Connection lost (restart?), log is waiting for the device ---",
	"Am Gerät: Navigation → Menü → „Navigation zu …“ → „Route …“.": "On the device: Navigation → Menu → “Navigate to …” → “Route …”.",
	"erst am Rand (Ausschnitt springt, wenn du fast am Rand bist)": "only at the edge (view jumps when you are near the edge)",
	"Die Schnellantworten in der Datei fehlen oder sind zu lang.": "The quick replies in the file are missing or too long.",
	"Ecke 2 ist gesetzt. Die Ecken lassen sich noch verschieben.": "Corner 2 is set. The corners can still be moved.",
	"Das Bild des Bildschirmschoners in der Datei ist ungültig.": "The screensaver image in the file is invalid.",
	"Hochladen über den Konfigurator: ThinkKira → Offline-Karte": "Upload via the configurator: ThinkKira → Offline map",
	"Die Schnellantworten sind zusammen zu lang. Bitte kürzen.": "The quick replies are too long together. Please shorten them.",
	"Gerät vorher komplett löschen (löscht alle Einstellungen)": "Fully erase the device first (deletes all settings)",
	"Schon vorhandene Wegpunkte werden nicht doppelt angelegt.": "Waypoints that already exist are not added twice.",
	"Die Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "The address is shown on the device under Menu → Wi-Fi & Web.",
	"„Weiter / nächster Eintrag“ muss auf einer Taste liegen.": "“Next / next entry” must be on a button.",
	"Alle Einstellungen auf Werkseinstellungen zurücksetzen?": "Reset all settings to factory defaults?",
	"Gerät: Seiten, Startseite, Tasten und Menüs übernommen.": "Device: pages, start page, buttons and menus applied.",
	"Vor dem ersten Aufspielen am besten „Backup erstellen“.": "Before the first install, best use “Create backup”.",
	"Nur falls es so nicht klappt (älterer Browser): einmal": "Only if it does not work this way (older browser): once",
	"„Menü öffnen / auswählen“ muss auf einer Taste liegen.": "“Open menu / select” must be on a button.",
	"Die Datei ist keine gültige Design-Datei (kein JSON).": "The file is not a valid design file (no JSON).",
	"Die Startseiten-Bausteine in der Datei sind ungültig.": "The start page blocks in the file are invalid.",
	"Ecke 1 ist gesetzt (grüne 1). Jetzt Ecke 2 anklicken.": "Corner 1 is set (green 1). Now click corner 2.",
	"Das Gerät quittiert seit 90 Sekunden nicht mehr (bei": "The device has not acknowledged for 90 seconds (at",
	"Navigieren zu … (feste Liste: Wegpunkt/Knoten/Route)": "Navigate to … (fixed list: waypoint/node/route)",
	"Hochladen: Konfigurator → ThinkKira → Offline-Karte": "Upload: configurator → ThinkKira → Offline map",
	"Kein Menü – langes Drücken zeigt dann einen Hinweis": "No menu – a long press then shows a hint",
	"Volles Auffrischen (Blinken): aus/selten/normal/oft": "Full refresh (flash): off/rarely/normal/often",
	"km). Gebiet verkleinern oder diese Haken entfernen.": "km). Make the area smaller or remove these checkmarks.",
	"GPS alle 5 min, Position alle 30 min, Bluetooth an": "GPS every 5 min, position every 30 min, Bluetooth on",
	"Karte folgt: immer / erst am Rand / nie (ab 0.7.8)": "Map follows: always / only at the edge / never (from 0.7.8)",
	"Navigation stoppen (nur sichtbar, wenn eine läuft)": "Stop navigation (only visible while one is running)",
	"Protokoll kopiert – bitte an Sven/Claude schicken.": "Log copied – please send it to Sven/Claude.",
	"Updater fehlt: einmal über den Loader installieren": "Updater missing: install once via the loader",
	"Das Gebiet wurde auf die erlaubte Größe begrenzt.": "The area was limited to the allowed size.",
	"Den Entwurf auf das Standard-Design zurücksetzen?": "Reset the draft to the default design?",
	"Die Menüs sind zu groß. Bitte Einträge entfernen.": "The menus are too large. Please remove entries.",
	"Die Seiten-Reihenfolge in der Datei ist ungültig.": "The page order in the file is invalid.",
	"Eigener Text (für „Eigener Text“, ; = neue Zeile)": "Own text (for “Own text”, ; = new line)",
	"GPS alle 30 s, Position alle 15 min, Bluetooth an": "GPS every 30 s, position every 15 min, Bluetooth on",
	"In der Datei sind keine Wegpunkte und kein Track.": "The file contains no waypoints and no track.",
	"OpenStreetMap-Server ausgelastet, neuer Versuch (": "OpenStreetMap server busy, retrying (",
	"Das Menü der Einstellungen darf nicht leer sein.": "The settings menu must not be empty.",
	"getrennt – das Gerät kann jetzt abgezogen werden": "disconnected – the device can be unplugged now",
	"Das Menü der Einstellungen darf nicht leer sein": "The settings menu must not be empty",
	"Erste Ecke des Gebiets auf der Karte anklicken.": "Click the first corner of the area on the map.",
	"Kartendaten © OpenStreetMap-Mitwirkende (ODbL).": "Map data © OpenStreetMap contributors (ODbL).",
	"Lese Chip, Speicher und installierte Firmware …": "Reading chip, memory and installed firmware …",
	"Menü dieser Seite auf den Standard zurücksetzen": "Reset this page's menu to the default",
	"Original Meshtastic (ohne ThinkKira-Funktionen)": "Original Meshtastic (without ThinkKira features)",
	"Wegpunkt: nicht gespeichert (voll oder ungültig": "Waypoint: not saved (full or invalid",
	"Die Tipps sind zusammen zu lang. Bitte kürzen.": "The tips are too long together. Please shorten them.",
	"Die geladene Datei ist keine gültige Firmware.": "The loaded file is not a valid firmware.",
	"Inhalt geändert – bitte „Karte bauen“ drücken.": "Contents changed – please press “Build map”.",
	"Kira-Funk (eigenes Netz, nur ThinkKira-Geräte)": "Kira radio (own network, ThinkKira devices only)",
	"Mindestens eine Schnellantwort wird gebraucht.": "At least one quick reply is needed.",
	"Wegpunkte übernommen: eine Route hat höchstens": "Waypoints taken over: a route has at most",
	"Karte: Daten konnten nicht geschrieben werden": "Map: data could not be written",
	"nicht gefunden – Gerät ist leer oder gelöscht": "not found – device is empty or erased",
	"Wegpunkte, Routen und Track im Gerät löschen": "Delete waypoints, routes and track on the device",
	"Das ist keine ThinkKira-Kartendatei (.tkm).": "This is not a ThinkKira map file (.tkm).",
	"Infos (Uhr, Akku, Nachrichten, GPS, Wecker)": "Info (clock, battery, messages, GPS, alarm)",
	"Kein WLAN: in den Einstellungen einschalten": "No Wi-Fi: turn it on in the settings",
	"WLAN-Netze gefunden. Bitte unten auswählen.": "Wi-Fi networks found. Please choose below.",
	"Wegpunkte, Routen und Track vom Gerät holen": "Fetch waypoints, routes and track from the device",
	"Das Gerät kennt noch keine anderen Knoten.": "The device does not know any other nodes yet.",
	"Designer: ungültiger Wert, Rest übernommen": "Designer: invalid value, rest applied",
	"Die Datei ist keine ESP32-Firmware (.bin).": "The file is not an ESP32 firmware (.bin).",
	"Die Ortssuche ist gerade nicht erreichbar.": "The place search is not reachable right now.",
	"Noch keine Nachrichten in diesem Gespräch.": "No messages in this conversation yet.",
	"Tipps brauchen ThinkKira 0.4.4 oder neuer.": "Tips need ThinkKira 0.4.4 or newer.",
	"Verbindung verloren (Gerät neu gestartet?)": "Connection lost (device restarted?)",
	"nie (nur über Menü „Zur eigenen Position“)": "never (only via menu “To own position”)",
	"Das neueste Release ist nicht erreichbar.": "The latest release is not reachable.",
	"Gerät ausgelesen. Nichts wurde verändert.": "Device read. Nothing was changed.",
	"Gerät wird komplett gelöscht (ca. 20 s) …": "Device is being fully erased (approx. 20 s) …",
	"Ping gesendet. Antworten erscheinen hier.": "Ping sent. Answers appear here.",
	"Wird von GPS und App automatisch gestellt": "Set automatically by GPS and app",
	"Alle Wegpunkte sind schon auf dem Gerät.": "All waypoints are already on the device.",
	"Bitte mindestens einen Inhalt auswählen.": "Please select at least one content type.",
	"Bitte zuerst eine Firmware-Datei wählen.": "Please choose a firmware file first.",
	"Die Datei ist kein vollständiges Backup.": "The file is not a complete backup.",
	"Neustart-Protokoll (für die Fehlersuche)": "Restart log (for troubleshooting)",
	"Adresse für „Per WLAN verbinden“ merken": "Remember address for “Connect via Wi-Fi”",
	"Das Gerät hat das Ende nicht bestätigt.": "The device did not confirm the end.",
	"Datei ist keine gültige ThinkKira-Karte": "File is not a valid ThinkKira map",
	"Im Gerät sind keine Tracks gespeichert.": "No tracks are stored on the device.",
	"ThinkKira antwortet nicht (get). Status": "ThinkKira does not answer (get). Status",
	"WLAN am Gerät: an, aber nicht verbunden": "Wi-Fi on the device: on, but not connected",
	"Die Datei ist keine gültige GPX-Datei.": "The file is not a valid GPX file.",
	"Eigenes Bild (200 × 200, schwarz/weiß)": "Own image (200 × 200, black/white)",
	"Navigation/Kompass/Karte: GPS alle 2 s": "Navigation/compass/map: GPS every 2 s",
	"OpenStreetMap-Daten nicht erreichbar (": "OpenStreetMap data not reachable (",
	"Punkte kann das Gerät nicht speichern.": "points cannot be stored by the device.",
	"Teilnehmer stumm (leitet nicht weiter)": "Client mute (does not relay)",
	"Tipps konnten nicht gespeichert werden": "Tips could not be saved",
	"Das Gerät hat noch keine GPS-Position": "The device has no GPS position yet",
	"Das ist keine ThinkKira-Design-Datei.": "This is not a ThinkKira design file.",
	"Diese Firmware kann keine WLAN-Suche.": "This firmware cannot scan for Wi-Fi.",
	"Eigene Firmware-Datei (.bin) vom PC …": "Own firmware file (.bin) from PC …",
	"Es gibt noch keine Route mit Punkten.": "There is no route with points yet.",
	"Es sind noch keine Wegpunkte gesetzt.": "No waypoints have been set yet.",
	"In der Datei ist keine Route (GPX mit": "The file contains no route (GPX with",
	"Wegpunkte und Routen aufs Gerät laden": "Load waypoints and routes onto the device",
	"Amateurfunk-Lizenz (unverschlüsselt)": "Amateur radio licence (unencrypted)",
	"Bild konnte nicht gespeichert werden": "Image could not be saved",
	"Bildschirmschoner: aus/1/5/15/30 min": "Screensaver: off/1/5/15/30 min",
	"Bluetooth-Symbol (nur wenn verbunden)": "Bluetooth icon (only when connected)",
	"Karte am Gerät folgt deiner Position": "Map on the device follows your position",
	"Keine neuen Wegpunkte auf dem Gerät.": "No new waypoints on the device.",
	"Menü konnte nicht gespeichert werden": "Menu could not be saved",
	"Abschluss ohne Bestätigung, Versuch": "Finish without confirmation, attempt",
	"Braucht ThinkKira 0.6.0 oder neuer.": "Needs ThinkKira 0.6.0 or newer.",
	"Braucht ThinkKira 0.7.0 oder neuer.": "Needs ThinkKira 0.7.0 or newer.",
	"Die Offline-Karte im Gerät löschen?": "Delete the offline map on the device?",
	"Die bisherige Firmware läuft weiter": "The previous firmware keeps running",
	"Erste Ecke auf der Karte anklicken.": "Click the first corner on the map.",
	"Im Konfigurator: Per WLAN verbinden": "In the configurator: connect via Wi-Fi",
	"Navigieren zu Wegpunkt … (ab 0.7.9)": "Navigate to waypoint … (from 0.7.9)",
	"Sprache Deutsch/Englisch (ab 0.8.3)": "Language German/English (from 0.8.3)",
	"Sprache am Gerät wird eingestellt …": "Setting the language on the device …",
	"hat beim Auslesen nicht geantwortet": "did not answer while reading",
	"). Bitte später nochmal versuchen.": "). Please try again later.",
	"Bildschirmschoner: ungültige Werte": "Screensaver: invalid values",
	"Datei konnte nicht angelegt werden": "File could not be created",
	"Lese Geräte-Infos vor dem Update …": "Reading device info before the update …",
	"Losgehen, dann dreht sich die Rose": "Start walking and the rose turns",
	"Route auf dem Gerät gelöscht. Noch": "Route deleted on the device. Remaining",
	"So klappt die Verbindung per WLAN:": "How the Wi-Fi connection works:",
	"Warte auf den Start der Firmware …": "Waiting for the firmware to start …",
	"Anderes Netz (manuell eingeben) …": "Other network (enter manually) …",
	"Bitte zuerst das Gerät verbinden.": "Please connect the device first.",
	"Chrome oder Edge am PC verwenden.": "Use Chrome or Edge on a computer.",
	"Das Gerät hat schon diesen Stand.": "The device already has this state.",
	"Das Profil ist schon eingestellt.": "The profile is already set.",
	"Kartenstart ohne Antwort, Versuch": "Map start without answer, attempt",
	"Navigieren zu Knoten … (ab 0.7.9)": "Navigate to node … (from 0.7.9)",
	"Ping konnte nicht gesendet werden": "Ping could not be sent",
	"Von Hand oder per App eingestellt": "Set by hand or via app",
	"WLAN am Gerät: verbunden, Adresse": "Wi-Fi on the device: connected, address",
	"Wegpunkte: Löschen fehlgeschlagen": "Waypoints: delete failed",
	"Der Modus ist schon eingestellt.": "The mode is already set.",
	"Der Track kam nur teilweise an (": "The track arrived only partly (",
	"Frage die laufende Firmware ab …": "Querying the running firmware …",
	"Karte verschieben (Tasten-Modus)": "Move map (button mode)",
	"Updater lässt sich nicht starten": "Updater cannot be started",
	"für „Per WLAN verbinden“ gemerkt": "remembered for “Connect via Wi-Fi”",
	"Akku fast leer: GPS alle 30 min": "Battery low: GPS every 30 min",
	"Auf dem Gerät ist nur Platz für": "The device only has room for",
	"Ausrichtung Norden/Laufrichtung": "Orientation north/heading",
	"Das Gerät nimmt keine Daten an.": "The device does not accept data.",
	"Ecke 1 – ziehen zum Verschieben": "Corner 1 – drag to move",
	"Ecke 2 – ziehen zum Verschieben": "Corner 2 – drag to move",
	"Eine Nachricht pro Zeile, z. B.": "One message per line, e.g.",
	"Intelligent: min. Intervall (s)": "Smart: min. interval (s)",
	"Keine Antwort von der Firmware.": "No answer from the firmware.",
	"Zur Seite Navigation (ab 0.7.9)": "To the Navigation page (from 0.7.9)",
	"– erst „Netze suchen“ klicken –": "– first click “Scan networks” –",
	"Auf letzte Nachricht antworten": "Reply to last message",
	"Bildschirm & Bildschirmschoner": "Screen & screensaver",
	"Bildschirmschoner jetzt zeigen": "Show screensaver now",
	"Die Route braucht einen Namen.": "The route needs a name.",
	"Eigene Offline-Karte erstellen": "Create your own offline map",
	"Keine Wegpunkte zum Hochladen.": "No waypoints to upload.",
	"Licht: aus / bei Taste / immer": "Light: off / on button / always",
	"Routen auf dem Gerät gelöscht.": "routes deleted on the device.",
	"SOS beendet - alles in Ordnung": "SOS ended - all OK",
	"SOS-Einstellungen gespeichert.": "SOS settings saved.",
	"ThinkKira (neueste, empfohlen)": "ThinkKira (latest, recommended)",
	"Track-Punkte vom Gerät geholt.": "track points fetched from the device.",
	"Update suchen und installieren": "Search for and install update",
	"WLAN-Symbol (nur wenn verbunden)": "Wi-Fi icon (only when connected)",
	"Zeichen). Bitte nochmal holen.": "characters). Please fetch it again.",
	"z. B. Gehört Sven; Tel. 0170 …": "e.g. Belongs to Sven; phone 0170 …",
	"4,2 km/h  ·  Richtung aus GPS": "4.2 km/h  ·  direction from GPS",
	"Auf Akku ausschalten nach (s)": "On battery shut down after (s)",
	"Auf dem Gerät läuft ThinkKira": "The device is running ThinkKira",
	"Bahnhöfe, Apotheken, Kliniken": "Stations, pharmacies, clinics",
	"Daten empfangen, baue Karte …": "Data received, building map …",
	"Die Statuszeile ist ungültig.": "The status bar is invalid.",
	"Intelligent: min. Abstand (m)": "Smart: min. distance (m)",
	"KB). Am Gerät: Seite „Karte“.": "KB). On the device: page “Map”.",
	"Keine Nachricht zum Antworten": "No message to reply to",
	"Knotenliste (mit Knoten-Menü)": "Node list (with node menu)",
	"Noch nicht vom Gerät geladen.": "Not loaded from the device yet.",
	"Seitenwechsel automatisch (s)": "Auto page change (s)",
	"Text (Zeilenumbrüche erlaubt)": "Text (line breaks allowed)",
	"ThinkKira-Antworten (zuletzt:": "ThinkKira answers (last:",
	"Uhrzeit, Zeitzone, Sommerzeit": "Time, time zone, daylight saving",
	"Version gerade nicht abrufbar": "Version not available right now",
	"WLAN & Web (Adresse anzeigen)": "Wi-Fi & Web (show address)",
	"Zufalls-PIN (auf dem Display)": "Random PIN (on the display)",
	"leer / keine gültige Firmware": "empty / no valid firmware",
	". Bitte draußen kurz warten.": ". Please wait outside for a moment.",
	"Bildschirm jetzt auffrischen": "Refresh screen now",
	"Danach startet ThinkKira neu": "ThinkKira restarts afterwards",
	"Frequenz überschreiben (MHz)": "Override frequency (MHz)",
	"Im Track ist erst ein Punkt.": "The track has only one point so far.",
	"Installieren / Aktualisieren": "Install / Update",
	"Keine Offline-Karte im Gerät": "No offline map on the device",
	"Lang drücken öffnet das Menü": "Long press opens the menu",
	"Position unbekannt (kein GPS": "Position unknown (no GPS",
	"Sichtbaren Ausschnitt nehmen": "Use visible area",
	"Uhr lässt sich nicht stellen": "Clock cannot be set",
	"Unter freiem Himmel warten …": "Wait under open sky …",
	"Zur Seite Kompass (ab 0.7.9)": "To the Compass page (from 0.7.9)",
	"immer (Ausschnitt läuft mit)": "always (view moves along)",
	"selten (alle 30 Bildwechsel)": "rarely (every 30 screen changes)",
	"weitere Wegpunkte (höchstens": "more waypoints (at most",
	"“ hier im Browser entfernen?": "” here in the browser?",
	"Alles hochladen (ins Gerät)": "Upload everything (to device)",
	"Bild des Bildschirmschoners": "Screensaver image",
	"Gebiet auf der Karte wählen": "Choose area on the map",
	"Gerät: Änderung übertragen.": "Device: change transferred.",
	"Jetzt: eigene Einstellungen": "Now: custom settings",
	"Knoten-Info senden alle (s)": "Send node info every (s)",
	"Licht: immer an ↔ bei Taste": "Light: always on ↔ on button",
	"Punkte auf der Karte setzen": "Set points on the map",
	"Track (aufgezeichneter Weg)": "Track (recorded path)",
	"Tracks verwalten (ab 0.8.3)": "Manage tracks (from 0.8.3)",
	"© OpenStreetMap-Mitwirkende": "© OpenStreetMap contributors",
	"(Inhalt wie auf dem Gerät)": "(contents as on the device)",
	"Adresse des Geräts im WLAN": "Device address on Wi-Fi",
	"Alle Einstellungen sichern": "Back up all settings",
	"Als Datei speichern (.tkm)": "Save as file (.tkm)",
	"Beide Flanken (aktiv HIGH)": "Both edges (active HIGH)",
	"Bitte einen Text eingeben.": "Please enter a text.",
	"Die Navigation ist beendet": "Navigation has ended",
	"Dieses Gerät hat kein WLAN": "This device has no Wi-Fi",
	"Doppeltippen = Tastendruck": "Double tap = button press",
	"Erlaube MQTT-Weiterleitung": "Allow MQTT forwarding",
	"Es gibt schon eine Route „": "There already is a route “",
	"Geräte-Telemetrie alle (s)": "Device telemetry every (s)",
	"Karte aufs Gerät geladen (": "Map loaded onto the device (",
	"Kein Menü auf dieser Seite": "No menu on this page",
	"Keine Route auf dem Gerät.": "No route on the device.",
	"Keine Route zum Hochladen.": "No route to upload.",
	"Keine Tipps mehr im Gerät.": "No more tips on the device.",
	"Keine WLAN-Netze gefunden.": "No Wi-Fi networks found.",
	"Lade OpenStreetMap-Daten …": "Loading OpenStreetMap data …",
	"Navigation nicht verfügbar": "Navigation not available",
	"Navigation zur Kartenmitte": "Navigate to map center",
	"Nicht genug Platz im Gerät": "Not enough space on the device",
	"Schnellnachrichten (Modul)": "Canned messages (module)",
	"Sicherung wiederherstellen": "Restore backup",
	"Signal: noch nichts gehört": "Signal: nothing heard yet",
	"ThinkKira antwortet nicht.": "ThinkKira does not answer.",
	"ThinkKira – Geräte-Infos (": "ThinkKira – device info (",
	"Umwelt-Telemetrie alle (s)": "Environment telemetry every (s)",
	"Undefinierte Pins erlauben": "Allow undefined pins",
	"Verbindung fehlgeschlagen:": "Connection failed:",
	"Verlauf: Zeitfenster (min)": "History: time window (min)",
	"Wegpunkte werden gelesen …": "Reading waypoints …",
	"Zur Kartenmitte navigieren": "Navigate to map center",
	"Zur Seite Karte (ab 0.7.9)": "To the Map page (from 0.7.9)",
	"Zurück / eine Ebene zurück": "Back / one level up",
	"Ältere ThinkKira-Versionen": "Older ThinkKira versions",
	"“ hier im Browser löschen?": "” here in the browser?",
	"Ausrichtung: Laufrichtung": "Orientation: heading",
	"Baue Karte (Vereinfachung": "Building map (simplification",
	"Beide Flanken (aktiv LOW)": "Both edges (active LOW)",
	"Bildschirmschoner starten": "Start screensaver",
	"Chinesisch (traditionell)": "Chinese (traditional)",
	"Design vom Gerät geladen.": "Design loaded from device.",
	"Design-Datei gespeichert.": "Design file saved.",
	"Download fehlgeschlagen (": "Download failed (",
	"Gesundheitswerte alle (s)": "Health values every (s)",
	"Gesundheitswerte anzeigen": "Show health values",
	"Infos als Datei speichern": "Save info as file",
	"Knoten hat keine Position": "Node has no position",
	"Noch keine Werte geladen.": "No values loaded yet.",
	"Ort suchen, z. B. Potsdam": "Search place, e.g. Potsdam",
	"Punkten vom Gerät geholt.": "points fetched from the device.",
	"Routen geladen (höchstens": "routes loaded (at most",
	"Umbenennen fehlgeschlagen": "Rename failed",
	"Wander-, Fuß- und Radwege": "Hiking, foot and cycle paths",
	"Weit / schnell (Standard)": "Long / fast (default)",
	"Weiter / nächster Eintrag": "Next / next entry",
	"braucht eine Überschrift.": "needs a heading.",
	"dunkel (weiß auf schwarz)": "dark (white on black)",
	"km/h  ·  Richtung aus GPS": "km/h  ·  direction from GPS",
	"· Bildwechsel seit Start:": "· screen changes since start:",
	"--- wieder verbunden ---": "--- reconnected ---",
	"Alle, ohne Entschlüsseln": "All, without decrypting",
	"Ausrichtung: Norden oben": "Orientation: north up",
	"Bedienen: GPS alle 2 min": "In use: GPS every 2 min",
	"Bei Nachricht: Vibration": "On message: vibration",
	"Bildschirmschoner zeigen": "Show screensaver",
	"Chinesisch (vereinfacht)": "Chinese (simplified)",
	"Die Tipps sind ungültig.": "The tips are invalid.",
	"Die Überschrift von Tipp": "The heading of tip",
	"Energiesparprofil wählen": "Choose power saving profile",
	"Fehlerprotokoll kopieren": "Copy error log",
	"Gerät: Tipps übernommen.": "Device: tips applied.",
	"Karte nicht erreichbar (": "Map not reachable (",
	"Konsolen-Port übernehmen": "Take over console port",
	"Position senden alle (s)": "Send position every (s)",
	"Routen vom Gerät geholt.": "routes fetched from the device.",
	"Schoner hell oder dunkel": "Saver light or dark",
	"Signal: -92 dBm (vor 2m)": "Signal: -92 dBm (2m ago)",
	"Speichern & Weiterleiten": "Store & forward",
	"Standard für diese Seite": "Default for this page",
	"Tastenbelegung ungültig.": "Invalid button assignment.",
	"Track im Gerät gelöscht.": "Track deleted on the device.",
	"Verbinde mit dem Gerät …": "Connecting to the device …",
	"Vorschau des Bildschirms": "Screen preview",
	"– ziehen zum Verschieben": "– drag to move",
	"Alle Punkte der Route „": "Remove all points of the route “",
	"Firmware wird geladen …": "Loading firmware …",
	"Gesundheitswerte messen": "Measure health values",
	"Haupttaste lang (0,5 s)": "Main button long (0.5 s)",
	"KB von höchstens 700 KB": "KB of at most 700 KB",
	"Keine gültige Sicherung": "No valid backup",
	"Keine neuen Nachrichten": "No new messages",
	"Log als Datei speichern": "Save log as file",
	"Menü öffnen / auswählen": "Open menu / select",
	"Navigation läuft weiter": "Navigation continues",
	"RX-Verstärkung (SX126x)": "RX boost (SX126x)",
	"Route nicht gespeichert": "Route not saved",
	"Routenpunkt hier setzen": "Set route point here",
	"Schlüssel (PSK, Base64)": "Key (PSK, Base64)",
	"Speichern nicht möglich": "Cannot save",
	"Statuszeile: hinzufügen": "Status bar: add",
	"Strommessung (Bitmaske)": "Power measurement (bitmask)",
	"Uhr noch nicht gestellt": "Clock not set yet",
	"Wegpunkt hier speichern": "Save waypoint here",
	"Wegpunkt in Kartenmitte": "Waypoint at map center",
	"Wohn- und Seitenstraßen": "Residential and side streets",
	"Zweittaste lang (0,5 s)": "Second button long (0.5 s)",
	"hell (schwarz auf weiß)": "light (black on white)",
	"höchstens 2 Menü-Ebenen": "at most 2 menu levels",
	"Ankunftsradius (Meter)": "Arrival radius (meters)",
	"Aufwecken bei Bewegung": "Wake on motion",
	"Bildschirm auffrischen": "Refresh screen",
	"Bildschirmschoner: aus": "Screensaver: off",
	"Blaue LED blinkt dabei": "Blue LED blinks meanwhile",
	"Fehler beim Speichern:": "Error while saving:",
	"Flüsse, Bäche und Seen": "Rivers, streams and lakes",
	"Freier Arbeitsspeicher": "Free RAM",
	"Haupt- und Landstraßen": "Main and country roads",
	"Karte: in Laufrichtung": "Map: heading up",
	"Karten © OpenStreetMap": "Maps © OpenStreetMap",
	"Kein Gerät ausgewählt.": "No device selected.",
	"MQTT-Pakete ignorieren": "Ignore MQTT packets",
	"Neue Nachricht an alle": "New message to everyone",
	"Nur Benachrichtigungen": "Notifications only",
	"Position (Koordinaten)": "Position (coordinates)",
	"Reichweitentest (Ping)": "Range test (ping)",
	"Schriftzug „ThinkKira“": "“ThinkKira” lettering",
	"Sensor: nicht gefunden": "Sensor: not found",
	"Serielle Schnittstelle": "Serial port",
	"Spring zu Wegpunkten (": "Jump to waypoints (",
	"Status senden alle (s)": "Send status every (s)",
	"Uebernehme Aenderungen": "Applying changes",
	"Ungelesene Nachrichten": "Unread messages",
	"Verlauf: max. Einträge": "History: max. entries",
	"Version wird geladen …": "Loading version …",
	"Weg abfahren (Regler):": "Replay path (slider):",
	"Zu Meshtastic wechseln": "Switch to Meshtastic",
	"aus der Datei geladen.": "loaded from the file.",
	"ist zu lang (höchstens": "is too long (at most",
	"Öffentlicher Schlüssel": "Public key",
	"Automatik (empfohlen)": "Automatic (recommended)",
	"Backup wird gelesen (": "Reading backup (",
	"Baustein hinzufügen …": "Add block …",
	"Bei Glocke: Vibration": "On bell: vibration",
	"Bei Nachricht: Buzzer": "On message: buzzer",
	"Download & Änderungen": "Download & changes",
	"Duty-Cycle ignorieren": "Ignore duty cycle",
	"Einstellungen sperren": "Lock settings",
	"Flash (laut Firmware)": "Flash (per firmware)",
	"Gehe los für Richtung": "Start walking for direction",
	"Grad/Minuten/Sekunden": "Degrees/minutes/seconds",
	"Haupttaste 4 s halten": "Hold main button 4 s",
	"Hinzufügen (rechts) …": "Add (right) …",
	"Installierte Firmware": "Installed firmware",
	"Intelligente Position": "Smart position",
	"Keine Karte im Gerät.": "No map on the device.",
	"Keine Tipps angelegt.": "No tips created.",
	"Kompass (aus GPS-Kurs": "Compass (from GPS course",
	"Luftqualität alle (s)": "Air quality every (s)",
	"Max. Sprünge entfernt": "Max. hops away",
	"Min. Sendeabstand (s)": "Min. send interval (s)",
	"Navigation fortsetzen": "Resume navigation",
	"Protokolle (Bitmaske)": "Protocols (bitmask)",
	"Punkt im Track wählen": "Choose a point in the track",
	"Reichweitentest (Ping": "Range test (ping",
	"Ruhe: GPS alle 15 min": "Idle: GPS every 15 min",
	"Senden fehlgeschlagen": "Sending failed",
	"Speicher nicht bereit": "Storage not ready",
	"Taste = Bildschirm an": "Button = screen on",
	"Teilnehmer (Standard)": "Client (default)",
	"Telemetrie & Sensoren": "Telemetry & sensors",
	"Text vor der Position": "Text before the position",
	"Track starten/stoppen": "Start/stop track",
	"Uhr (groß, mit Datum)": "Clock (large, with date)",
	"Umweltsensoren messen": "Measure environment sensors",
	"Unbekannte ausblenden": "Hide unknown",
	"Unerwarteter Fehler (": "Unexpected error (",
	"Update fehlgeschlagen": "Update failed",
	"Verstärker (Repeater)": "Repeater",
	"Verwaltet (nur Admin)": "Managed (admin only)",
	"Voreinstellung nutzen": "Use preset",
	"Was der Schoner zeigt": "What the screensaver shows",
	"Wecker & Erinnerungen": "Alarms & reminders",
	"Ziel, Route und Track": "Target, route and track",
	"Zu Kira-Funk wechseln": "Switch to Kira radio",
	"Zweittaste 3 s halten": "Hold second button 3 s",
	"alle Daten übertragen": "all data transferred",
	"ist nicht erreichbar.": "is not reachable.",
	"unbekannter Zeilentyp": "unknown line type",
	"vom Gerät übernommen.": "taken from the device.",
	"Über App weiterleiten": "Forward via app",
	"(Firmware gebaut für": "(firmware built for",
	"(neueste, empfohlen)": "(latest, recommended)",
	", ca. 1–2 Minuten) …": ", approx. 1–2 minutes) …",
	"Auf der Karte zeigen": "Show on map",
	"Backup gespeichert (": "Backup saved (",
	"Backup zurückspielen": "Restore backup",
	"Bildschirm-Zeitlimit": "Screen timeout",
	"Bitte neu verbinden.": "Please reconnect.",
	"Bluetooth warten (s)": "Bluetooth wait (s)",
	"Drehgeber Taster-Pin": "Rotary encoder button pin",
	"Eigene Einstellungen": "Own settings",
	"Ergebnisse speichern": "Save results",
	"GPS-Abfrage alle (s)": "GPS query every (s)",
	"Geräte-Einstellungen": "Device settings",
	"Karte folgt: am Rand": "Map follows: at edge",
	"Kartendatei wählen …": "Choose map file …",
	"Kein Track im Gerät.": "No track on the device.",
	"Keine Karte im Gerät": "No map on the device",
	"Kompass: Norden oben": "Compass: north up",
	"Kurzname (4 Zeichen)": "Short name (4 characters)",
	"Mindest-Wachzeit (s)": "Min. wake time (s)",
	"Nachrichten gelöscht": "Messages deleted",
	"Navigation pausieren": "Pause navigation",
	"Neue Nachricht (alle": "New message (all",
	"Noch keine Einträge.": "No entries yet.",
	"Noch keine Wegpunkte": "No waypoints yet",
	Positionsgenauigkeit: "Position precision",
	"Route nicht gefunden": "Route not found",
	"Seiten & Reihenfolge": "Pages & order",
	"Senden nicht möglich": "Cannot send",
	"Siehe Hinweis unten.": "See note below.",
	"Spring zu Wegpunkten": "Jump to waypoints",
	"Straßen und Feldwege": "roads and field tracks",
	"Teilnehmer versteckt": "Client hidden",
	"Tipps nach dem Start": "Tips after start",
	"Umweltwerte anzeigen": "Show environment values",
	"Wegpunkte übernehmen": "Take over waypoints",
	"Zur eigenen Position": "To own position",
	"lese Einstellungen …": "reading settings …",
	"(erwartet ESP32-S3)": "(expected ESP32-S3)",
	"Abgesicherter Start": "Safe start",
	"Alle Chats anzeigen": "Show all chats",
	"Als Datei speichern": "Save as file",
	"Auffrischen: normal": "Refresh: normal",
	"Auffrischen: selten": "Refresh: rarely",
	"Baustein hinzufügen": "Add block",
	"Erneut installieren": "Reinstall",
	"Kanal-Einstellungen": "Channel settings",
	"Keine Route geplant": "No route planned",
	"Kompass-Ausrichtung": "Compass orientation",
	"LED-Hinweise an/aus": "LED hints on/off",
	"Lese Geräte-Infos …": "Reading device info …",
	"Luftqualität messen": "Measure air quality",
	"Lädt: GPS alle 30 s": "Charging: GPS every 30 s",
	"Max. Sprünge (Hops)": "Max. hops",
	"Modul-Einstellungen": "Module settings",
	"Nachricht schreiben": "Write message",
	"Nachrichten löschen": "Delete messages",
	"Name des Untermenüs": "Name of the submenu",
	"Navigation pausiert": "Navigation paused",
	"Nur bekannte Knoten": "Known nodes only",
	"Ort nicht gefunden.": "Place not found.",
	"Position: unbekannt": "Position: unknown",
	"Router + Teilnehmer": "Router + client",
	"SOS (5 s Countdown)": "SOS (5 s countdown)",
	"Sehr weit / langsam": "Very long / slow",
	"Sendeleistung (dBm)": "TX power (dBm)",
	"Spring zum Standort": "Jump to location",
	"Stromwerte anzeigen": "Show power values",
	"Taste drücken = aus": "Press button = off",
	"Tiefschlaf nach (s)": "Deep sleep after (s)",
	"Verbindung verloren": "Connection lost",
	"Verloren & Gefunden": "Lost & found",
	"WLAN-Schwelle (dBm)": "Wi-Fi threshold (dBm)",
	"Watchdog (Interrupt": "Watchdog (interrupt",
	"Wecker gespeichert.": "Alarms saved.",
	"Wegpunkte verwalten": "Manage waypoints",
	"Wiederholen für (s)": "Repeat for (s)",
	"Ziel und Entfernung": "Target and distance",
	"aufs Gerät geladen.": "loaded onto the device.",
	"· letzter Neustart:": "· last restart:",
	"“ im Gerät löschen?": "” on the device?",
	"Aktuell: ThinkKira": "Current: ThinkKira",
	"Antwort hinzufügen": "Add reply",
	"BLE-Schwelle (dBm)": "BLE threshold (dBm)",
	"Bei Glocke: Buzzer": "On bell: buzzer",
	"Bild unvollständig": "Image incomplete",
	"DHCP (automatisch)": "DHCP (automatic)",
	"Dauert 2–4 Minuten": "Takes 2–4 minutes",
	"Dazu ein Track mit": "Plus a track with",
	"Debug-Log über API": "Debug log via API",
	"Du bist angekommen": "You have arrived",
	"Ecke 1 hier setzen": "Set corner 1 here",
	"Ecke 2 hier setzen": "Set corner 2 here",
	"Eigenes Bild + Uhr": "Own image + clock",
	"Eintrag ohne Seite": "entry without page",
	"Empfangen von MQTT": "Receive from MQTT",
	"Feld- und Waldwege": "Field and forest tracks",
	"Funkmodus wechseln": "Switch radio mode",
	"Grenze verschieben": "Move border",
	"Haupttaste doppelt": "Main button double",
	"Hierhin navigieren": "Navigate here",
	"Jetzt installieren": "Install now",
	"Karte folgt: immer": "Map follows: always",
	"Karte: Norden oben": "Map: north up",
	"Keine GPS-Position": "No GPS position",
	"Knoten hervorheben": "Highlight node",
	"Koordinaten-Format": "Coordinate format",
	"LED-Herzschlag aus": "LED heartbeat off",
	"Logo + Name + Akku": "Logo + name + battery",
	"Logo + Uhr + Datum": "Logo + clock + date",
	"Name des Wegpunkts": "Name of the waypoint",
	"Navigation beendet": "Navigation ended",
	"Navigation stoppen": "Stop navigation",
	"Nicht anschreibbar": "Unmessageable",
	"Nicht ausschalten!": "Do not switch off!",
	"Offline ausblenden": "Hide offline",
	"Ping nicht möglich": "Ping not possible",
	"Privater Schlüssel": "Private key",
	"Route hier löschen": "Delete route here",
	"Router (verzögert)": "Router (late)",
	"Schlüssel (Base64)": "Key (Base64)",
	"Sendeintervall (s)": "Send interval (s)",
	"Tipps gespeichert.": "Tips saved.",
	"Uhrzeit & Zeitzone": "Time & time zone",
	"WLAN am Gerät: aus": "Wi-Fi on the device: off",
	"WLAN-Name eingeben": "Enter Wi-Fi name",
	"Watchdog-Neustart:": "Watchdog restart:",
	Werkseinstellungen: "Factory reset",
	"Wird geschrieben …": "Writing …",
	"Zweittaste doppelt": "Second button double",
	"ein Wert pro Zeile": "one value per line",
	"keine Quittung bei": "no acknowledgement at",
	"mit InkHUD-Anzeige": "with InkHUD display",
	"unbekannter Befehl": "unknown command",
	"vom vorigen Punkt:": "from previous point:",
	"· schnellstens ca.": "· fastest approx.",
	"Überschriften fett": "Bold headings",
	"– Netz auswählen –": "– choose network –",
	"Admin-Kanal (alt)": "Admin channel (legacy)",
	"Ausgabedauer (ms)": "Output duration (ms)",
	"Bildschirm an (s)": "Screen on (s)",
	Bildschirmschoner: "Screensaver",
	"Der Text von Tipp": "The text of tip",
	"Dreifachklick aus": "Triple click off",
	"Eigene Oberfläche": "Own interface",
	"Frage das Gerät …": "Asking the device …",
	"Ignorierte Knoten": "Ignored nodes",
	"Karte verschieben": "Move map",
	"Kein Favorit mehr": "No longer favorite",
	"Keine Kartenmitte": "No map center",
	"Keine Nachrichten": "No messages",
	"LED-Hinweise: aus": "LED hints: off",
	"Laufende Firmware": "Running firmware",
	"Nicht übertragen:": "Not transferred:",
	"Noch kein Wecker.": "No alarm yet.",
	"Noch keine Knoten": "No nodes yet",
	"Noch keine Tracks": "No tracks yet",
	"Nur lokale Kanäle": "Local channels only",
	"Nur mit Schlüssel": "Only with key",
	Partitionstabelle: "Partition table",
	"Position gesendet": "Position sent",
	"Profil übernehmen": "Apply profile",
	"Text des Eintrags": "Entry text",
	"Tracks im Gerät (": "Tracks on the device (",
	"Unbekannte Aktion": "Unknown action",
	Verkehrssteuerung: "Traffic management",
	"Wecker bearbeiten": "Edit alarm",
	"Wecker hinzufügen": "Add alarm",
	"Wegpunkt gelöscht": "Waypoint deleted",
	"Wegpunkt gesendet": "Waypoint sent",
	"Wegpunkt/Knoten …": "Waypoint/node …",
	"Zurück = Richtung": "Back = direction",
	"aus (nie blinken)": "off (never flash)",
	"kein Upload aktiv": "no upload active",
	"unbekannte Aktion": "unknown action",
	"Aktuell (neueste": "Up to date (latest",
	"An alle im Kanal": "To everyone in the channel",
	"Auf/Ab-Tasten an": "Up/down buttons on",
	"Auffrischen: aus": "Refresh: off",
	"Auffrischen: oft": "Refresh: often",
	"Backup erstellen": "Create backup",
	"Bandbreite (kHz)": "Bandwidth (kHz)",
	Bildschirmsperre: "Screen lock",
	"Bluetooth an/aus": "Bluetooth on/off",
	"Eintrag ungültig": "Entry invalid",
	Erkennungssensor: "Detection sensor",
	"Favorit entfernt": "Favorite removed",
	"Frequenz-Versatz": "Frequency offset",
	"Funk: Meshtastic": "Radio: Meshtastic",
	"Gebiet entfernen": "Remove area",
	"Gerät verbinden.": "Connect the device.",
	"Im Gerät löschen": "Delete on device",
	"Immer Sommerzeit": "Always summer time",
	"Immer Winterzeit": "Always winter time",
	"Inhalt der Karte": "Map contents",
	"Karte folgt: nie": "Map follows: never",
	"Knoten online: 4": "Nodes online: 4",
	"LED-Hinweise: an": "LED hints: on",
	"Leichtschlaf (s)": "Light sleep (s)",
	"Licht: bei Taste": "Light: on button",
	"Menü der Seite „": "Menu of page “",
	"Mittel / langsam": "Medium / slow",
	"Mittel / schnell": "Medium / fast",
	"Nachricht senden": "Send message",
	"Neue Nachrichten": "New messages",
	"Noch kein Wecker": "No alarm yet",
	"Nur mit Position": "Only with position",
	"Positions-Felder": "Position fields",
	"Punkten geladen.": "points loaded.",
	Schnellantworten: "Quick replies",
	"Serielle Konsole": "Serial console",
	"Server antwortet": "Server responds",
	"Sprache am Gerät": "Language on the device",
	"Sprache: Deutsch": "Language: English",
	"Statuszeile oben": "Status bar at top",
	"Steigende Flanke": "Rising edge",
	"Tracks verwalten": "Manage tracks",
	"Uhrzeit ungültig": "Time invalid",
	"Updates am Gerät": "Updates on the device",
	"WLAN-Name (SSID)": "Wi-Fi name (SSID)",
	"Wecker speichern": "Save alarms",
	"Wiederholen alle": "Repeat every",
	"Zeitzone (POSIX)": "Time zone (POSIX)",
	"aktuelle Version": "current version",
	"kein Dateisystem": "no file system",
	"nicht erreichbar": "not reachable",
	"normal (alle 10)": "normal (every 10)",
	"nur Hauptstraßen": "main roads only",
	"Über LoRa senden": "Send via LoRa",
	", Warteschlange": ", queue",
	"180° gespiegelt": "180° mirrored",
	"270° gespiegelt": "270° mirrored",
	"Admin-Schlüssel": "Admin key",
	"Adresse im WLAN": "Address on Wi-Fi",
	"Alle verstecken": "Hide all",
	"Bekannte Knoten": "Known nodes",
	"Das Gerät unter": "The device at",
	"Die Bildschirme": "The screens",
	"Drehgeber Pin A": "Rotary encoder pin A",
	"Drehgeber Pin B": "Rotary encoder pin B",
	"Ereignis rechts": "Event right",
	"Fallende Flanke": "Falling edge",
	"Favorit gesetzt": "Favorite set",
	"Funk: Kira-Funk": "Radio: Kira radio",
	"Gespeichert als": "Saved as",
	"Haupttaste kurz": "Main button short",
	"Ins Mesh senden": "Send to mesh",
	"KB, Detailstufe": "KB, detail level",
	"Keine Bausteine": "No blocks",
	"Knoten wählen …": "Choose node …",
	"Licht: immer an": "Light: always on",
	"Beleuchtung ein/aus (ab 0.8.17)": "Lighting on/off (from 0.8.17)",
	"WLAN an/aus (Neustart, ab 0.8.17)": "Wi-Fi on/off (restart, from 0.8.17)",
	"Licht aus nach: Automatik / 1 / 2 / 5 / 10 min / nie (ab 0.8.17)": "Light off after: auto / 1 / 2 / 5 / 10 min / never (from 0.8.17)",
	"Licht aus nach: Automatik": "Light off after: auto",
	"Beleuchtung: an": "Lighting: on",
	"Beleuchtung: aus": "Lighting: off",
	"Licht: an (aus im Schoner)": "Light: on (off in saver)",
	"Modus speichern": "Save mode",
	"Navigation zu …": "Navigate to …",
	"Navigieren zu …": "Navigate to …",
	"Neues Untermenü": "New submenu",
	"Neustart in 2 s": "Restart in 2 s",
	"Nicht gesendet:": "Not sent:",
	"Nicht vorhanden": "Not present",
	"Nur Nachrichten": "Messages only",
	"PSRAM (im Chip)": "PSRAM (in chip)",
	"Position melden": "Report position",
	"Position senden": "Send position",
	Reichweitentest: "Range test",
	"So fängst du an": "Getting started",
	Spannungsabfall: "Brownout",
	"Stand im Gerät:": "State on device:",
	Statusnachricht: "Status message",
	"Taste = Abbruch": "Button = cancel",
	"Taste = Beenden": "Button = end",
	Textnachrichten: "Text messages",
	"ThinkKira-Modul": "ThinkKira module",
	"Tipp hinzufügen": "Add tip",
	"Update-Pruefung": "Update check",
	"Verfügbare Pins": "Available pins",
	"Vibrations-GPIO": "Vibration GPIO",
	"WLAN & Netzwerk": "Wi-Fi & network",
	"Zuletzt gehoert": "Last heard",
	"Zweittaste kurz": "Second button short",
	"nicht verbunden": "not connected",
	"ungültige Seite": "invalid page",
	"verbunden (USB)": "connected (USB)",
	"voll (Blinken),": "full (flash),",
	"wurden gelöscht": "were deleted",
	"Überwachter Pin": "Monitored pin",
	"12-Stunden-Uhr": "12-hour clock",
	"90° gespiegelt": "90° mirrored",
	"Anzeige & Töne": "Display & sounds",
	"Auf dem Gerät:": "On the device:",
	"Bereich wählen": "Choose area",
	"Bild entfernen": "Remove image",
	"Bildschirm aus": "Screen off",
	"Bluetooth: aus": "Bluetooth: off",
	Empfangsfehler: "Receive errors",
	"Ereignis Druck": "Event press",
	"Ereignis links": "Event left",
	"Fahre herunter": "Shutting down",
	"Falscher Chip:": "Wrong chip:",
	"Feste Position": "Fixed position",
	"Firmware-Datei": "Firmware file",
	"Firmware-Größe": "Firmware size",
	"Funk-Statistik": "Radio statistics",
	"Gerät auslesen": "Read device",
	"I2S als Buzzer": "I2S as buzzer",
	Kalibrierdaten: "Calibration data",
	"Keine Position": "No position",
	"Knoten bekannt": "nodes known",
	"Kurz / langsam": "Short / slow",
	"Kurz / schnell": "Short / fast",
	"Letztes Signal": "Last signal",
	"Maximal sparen": "Max saving",
	"Name der Route": "Name of the route",
	"Name speichern": "Save name",
	"Name von Punkt": "Name of point",
	Niederländisch: "Dutch",
	"Nochmal suchen": "Search again",
	"Nur Kernpakete": "Core packets only",
	"Nur Systemtöne": "System sounds only",
	"Offline-Karten": "Offline maps",
	Personenzähler: "People counter",
	Schnellantwort: "Quick reply",
	"Schoner dunkel": "Saver dark",
	"Seiten ein/aus": "Pages on/off",
	"Senden zu MQTT": "Send to MQTT",
	"Setze fort bei": "Resuming at",
	"Strom alle (s)": "Power every (s)",
	Stromsparmodus: "Power saving mode",
	"Stumm (Client)": "Mute (client)",
	"Taste = zurück": "Button = back",
	"Text darf kein": "Text must not contain",
	"ThinkKira wird": "ThinkKira will be",
	"Track gelöscht": "Track deleted",
	"Track gestoppt": "Track stopped",
	"Track im Gerät": "Track on the device",
	Umgebungslicht: "Ambient lighting",
	Voreinstellung: "Preset",
	"Watchdog (Task": "Watchdog (task",
	"Weit / langsam": "Long / slow",
	Weitergeleitet: "Relayed",
	"Wird gelesen …": "Reading …",
	"Ziel: Wegpunkt": "Target: waypoint",
	"Zuletzt gehört": "Last heard",
	"Zur Navigation": "To navigation",
	"Zur Startseite": "To start page",
	"keine Diagnose": "no diagnostics",
	"keine Quittung": "no acknowledgement",
	"m vereinfacht)": "m)",
	"neue Nachricht": "new message",
	"nutze Standard": "using default",
	"wird geladen …": "is loading …",
	"“ übertragen (": "” transferred (",
	"0° gespiegelt": "0° mirrored",
	": Überschrift": ": Heading",
	Aktualisieren: "Refresh",
	"Bei Nachricht": "On message",
	"Bin unterwegs": "On my way",
	"Bluetooth: an": "Bluetooth: on",
	"Brauche Hilfe": "Need help",
	Eingabequelle: "Input source",
	Einstellungen: "Settings",
	Energiesparen: "Power saving",
	"Fern-Hardware": "Remote hardware",
	"Frequenz-Slot": "Frequency slot",
	"Gerät meldet:": "Device reports:",
	"Glocke senden": "Send bell",
	"Intervall (s)": "Interval (s)",
	"Karte löschen": "Delete map",
	Kartenmeldung: "Map reporting",
	"Kein Speicher": "No memory",
	"Knoten online": "Nodes online",
	"Knoten wählen": "Choose node",
	"MB eingebaut,": "MB built in,",
	"Mit dem Gerät": "With the device",
	"Nicht gesetzt": "Not set",
	"Nicht möglich": "Not possible",
	"Offline-Karte": "Offline map",
	"PA-Lüfter aus": "PA fan off",
	"Ping gesendet": "Ping sent",
	Portugiesisch: "Portuguese",
	"Route beenden": "End route",
	"Route beendet": "Route ended",
	"SOS speichern": "Save SOS",
	"Tipps zu lang": "Tips too long",
	"Track löschen": "Delete track",
	"Track starten": "Start track",
	"Track stoppen": "Stop track",
	"Update laeuft": "Updating",
	"Update suchen": "Check for update",
	"Verbunden mit": "Connected to",
	Verschlüsselt: "Encrypted",
	"WLAN-Passwort": "Wi-Fi password",
	"Weit / mittel": "Long / moderate",
	"Wird gebaut …": "Building …",
	"Ziel Richtung": "Target direction",
	"Ziel erreicht": "Target reached",
	"keine Antwort": "no answer",
	"keine Version": "no version",
	unvollständig: "incomplete",
	"Abgebrochen.": "Cancelled.",
	"Anderes Bild": "Other image",
	Anzeigemodus: "Display mode",
	"Ausgang-GPIO": "Output GPIO",
	Bahnstrecken: "Railways",
	"Bild mit Uhr": "Image with clock",
	"Buzzer-Modus": "Buzzer mode",
	"Datenblöcke,": "data blocks,",
	"Drehgeber an": "Rotary encoder on",
	"Eigener Text": "Own text",
	"Eigenes Bild": "Own image",
	"Gerät (live)": "Device (live)",
	"Gerät bereit": "Device ready",
	"Geräte-Infos": "Device info",
	"Gespeichert.": "Saved.",
	Herauszoomen: "Zoom out",
	Hineinzoomen: "Zoom in",
	Knotenfilter: "Node filter",
	"Komme gleich": "Coming soon",
	Konfigurator: "Configurator",
	"Kurz / Turbo": "Short / turbo",
	"Lade Karte „": "Loading map “",
	"Licht an/aus": "Light on/off",
	"Licht: immer": "Light: always",
	"Log mitlesen": "Follow log",
	Luftqualität: "Air quality",
	"Menü zu groß": "Menu too large",
	"Nachbar-Info": "Neighbor info",
	"Netze suchen": "Scan networks",
	"Neue Antwort": "New reply",
	"Neuer Wecker": "New alarm",
	"Route planen": "Plan route",
	"Route wählen": "Choose route",
	"SOS & Wecker": "SOS & alarm",
	"SOS auslösen": "Trigger SOS",
	"SOS! Notfall": "SOS! Emergency",
	"Schoner hell": "Saver light",
	"Schoner: Uhr": "Saver: clock",
	"Sensor lesen": "Read sensor",
	"Stadt/Gebiet": "City/area",
	"Strom messen": "Measure power",
	"Strom sparen": "Power saving",
	Subnetzmaske: "Subnet mask",
	"Topic-Wurzel": "Topic root",
	Umweltsensor: "Environment sensor",
	"Ungelesen: 2": "Unread: 2",
	"Update läuft": "Updating",
	Verbindungen: "Connections",
	Weiterleiten: "Rebroadcast",
	"Zuletzt: vor": "Last: ago",
	"oft (alle 5)": "often (every 5)",
	"(kein Menü)": "(no menu)",
	", verzögert": ", delayed",
	Adressmodus: "Address mode",
	"Akku-Symbol": "Battery icon",
	"Alle zeigen": "Show all",
	"Als Favorit": "As favorite",
	"Antwort von": "Answer from",
	Ausschalten: "Power off",
	Automatisch: "Automatic",
	"Bild drehen": "Flip screen",
	"Bild wählen": "Choose image",
	Breitengrad: "Latitude",
	Dateisystem: "File system",
	Detailstufe: "detail level",
	Deutschland: "Germany",
	Dezimalgrad: "Decimal degrees",
	Einschalten: "Turn on",
	"Ethernet an": "Ethernet on",
	"Flash-Größe": "Flash size",
	Fortschritt: "Progress",
	Französisch: "French",
	"Funk (LoRa)": "Radio (LoRa)",
	"Funk-Profil": "Radio preset",
	"Geräte-Log:": "Device log:",
	Gespeichert: "Saved",
	"Hinweise an": "Notifications on",
	"INA-Adresse": "INA address",
	"In Bewegung": "Moving",
	Installiert: "Installed",
	Italienisch: "Italian",
	"Karte bauen": "Build map",
	"Karte laden": "Load map",
	"Karten-Info": "Map info",
	Kartendaten: "Map data",
	Kartenpunkt: "Map point",
	"Langer Name": "Long name",
	"Log beenden": "Stop log",
	"MAC-Adresse": "MAC address",
	"MQTT-Brücke": "MQTT bridge",
	"Menü, Zeile": "Menu, line",
	"Nach hinten": "Move back",
	"Nach rechts": "Move right",
	"Nachricht …": "Message …",
	Nachrichten: "Messages",
	"Norden oben": "North up",
	"Partition „": "Partition “",
	Partitionen: "Partitions",
	"Ping senden": "Send ping",
	"Satelliten)": "satellites)",
	"Sensor: aus": "Sensor: off",
	"Signal-Info": "Signal info",
	"Speichere …": "Saving …",
	Stromstärke: "Current",
	"Tasten-GPIO": "Button GPIO",
	"Track läuft": "Track running",
	"Töne an/aus": "Sounds on/off",
	"Was es kann": "What it can do",
	"Wegpunkten.": "waypoints.",
	"Wo bist du?": "Where are you?",
	"Ziel (Raute": "Target (diamond",
	"Zum Kompass": "To compass",
	"dort gehört": "heard there",
	"gerade eben": "just now",
	"hier gehört": "heard here",
	"nach 15 min": "after 15 min",
	"nach 30 min": "after 30 min",
	"unbekannt (": "unknown (",
	"· min. frei": "· min. free",
	Überschrift: "Heading",
	"Übertrage „": "Transferring “",
	"Übertrage …": "Transferring …",
	"(Linien um": "(lines simplified by",
	", gesperrt": ", locked",
	", verloren": ", lost",
	"ADC-Faktor": "ADC factor",
	"Aktiv high": "Active high",
	"Alle Chats": "All chats",
	"Antwort an": "Reply to",
	"Bei Glocke": "On bell",
	"Bild + Uhr": "Image + clock",
	Bildschirm: "Screen",
	Bulgarisch: "Bulgarian",
	Donnerstag: "Thursday",
	"Empfangen:": "Received:",
	Entfernung: "Distance",
	Farbschema: "Color scheme",
	"Fester PIN": "Fixed PIN",
	Funktionen: "Features",
	"GPS folgen": "Follow GPS",
	"Geräte-Log": "Device log",
	Griechisch: "Greek",
	Helligkeit: "Brightness",
	Hersteller: "Manufacturer",
	Herzschlag: "Heartbeat",
	"IP-Adresse": "IP address",
	Invertiert: "Inverted",
	"Ist Server": "Is server",
	Klingelton: "Ringtone",
	"Knoten-Nr.": "Node no.",
	Knotenname: "Node name",
	"Licht: aus": "Light: off",
	"Live-Modus": "Live mode",
	"Logo + Uhr": "Logo + clock",
	Längengrad: "Longitude",
	"Läuft seit": "Running since",
	"Nach links": "Move left",
	"Nach unten": "Move down",
	"Nach vorne": "Move forward",
	"Neu wählen": "Choose again",
	"Neue Route": "New route",
	"Neuer Tipp": "New tip",
	"Neustart …": "Restarting …",
	Norwegisch: "Norwegian",
	"Ort suchen": "Search place",
	"Pegel HIGH": "Level HIGH",
	"Pull-up an": "Pull-up on",
	Reichweite: "Range",
	"Route leer": "Route empty",
	Satelliten: "Satellites",
	Schwedisch: "Swedish",
	Seitenname: "Page name",
	Sicherheit: "Security",
	Slowenisch: "Slovenian",
	Sommerzeit: "Summer time",
	"Speichern:": "Saving:",
	"Starte neu": "Restarting",
	Startpunkt: "Start point",
	Startseite: "Start page",
	Telemetrie: "Telemetry",
	Tiefschlaf: "Deep sleep",
	"Uhr (groß)": "Clock (large)",
	Ukrainisch: "Ukrainian",
	"Verbinde …": "Connecting …",
	"WLAN & Web": "Wi-Fi & web",
	"Wegpunkt …": "Waypoint …",
	Zweifarbig: "Two-color",
	"nach 1 min": "after 1 min",
	"nach 5 min": "after 5 min",
	"verbinde …": "connecting …",
	"“ geladen.": "” loaded.",
	", Befehle": ", commands",
	": Uhrzeit": ": Time",
	Abbrechen: "Cancel",
	"Akku in %": "Battery in %",
	"Alle Wege": "All paths",
	"Alles gut": "All good",
	Antworten: "Replies",
	Automatik: "Automatic",
	"Banner an": "Banner on",
	"Codec2 an": "Codec2 on",
	"Direkt an": "Direct to",
	Einheiten: "Units",
	Empfangen: "Received",
	Empfänger: "Recipient",
	Entfernen: "Remove",
	Funkmodus: "Radio mode",
	Höchstens: "At most",
	"Im Gerät:": "On the device:",
	"Kein WLAN": "No Wi-Fi",
	"Kira-Funk": "Kira radio",
	"Mesh-Bake": "Mesh beacon",
	"Nach oben": "Move up",
	Nachricht: "Message",
	"Neu lesen": "Read again",
	Ortsnamen: "Place names",
	"Pegel LOW": "Level LOW",
	Schließen: "Close",
	"Senden an": "Send to",
	Sicherung: "Backup",
	Speichern: "Save",
	Statistik: "Statistics",
	"Stunde +1": "Hour +1",
	"Stunde -1": "Hour -1",
	"Track mit": "Track with",
	"Töne: aus": "Sounds: off",
	Ungelesen: "Unread",
	Untermenü: "Submenu",
	Wegpunkte: "Waypoints",
	"Zeichen).": "characters).",
	Zeitlimit: "Timeout",
	"Zur Karte": "To the map",
	"alle Wege": "all paths",
	"bei Taste": "on button",
	bestätigt: "confirmed",
	höchstens: "at most",
	"ohne Zeit": "without time",
	Übersicht: "Overview",
	"über WLAN": "via Wi-Fi",
	", gebaut": ", built",
	"Akku 87%": "Battery 87%",
	"Alles an": "All on",
	"Als Ziel": "As target",
	Auslöser: "Trigger",
	"Backup „": "Backup “",
	Benutzer: "User",
	"Design „": "Design “",
	Dienstag: "Tuesday",
	Einträge: "Entries",
	Englisch: "English",
	Finnisch: "Finnish",
	"Gehe los": "Start walking",
	Gesendet: "Sent",
	"Im Stand": "Standing",
	"Kein GPS": "No GPS",
	"Knoten …": "Node …",
	Kontrast: "Contrast",
	"Mehr als": "More than",
	Metrisch: "Metric",
	Mittwoch: "Wednesday",
	Netzteil: "Power supply",
	Neustart: "Restart",
	Nordwest: "Northwest",
	"OLED-Typ": "OLED type",
	"Ohne PIN": "No PIN",
	Passwort: "Password",
	Polnisch: "Polish",
	"Punkte ·": "points ·",
	"Punkten.": "points.",
	Russisch: "Russian",
	Schieben: "Move",
	Sekundär: "Secondary",
	"Sende in": "Sending in",
	Serbisch: "Serbian",
	Spanisch: "Spanish",
	Speicher: "Memory",
	Standard: "Default",
	Statisch: "Static",
	"Töne: an": "Sounds: on",
	Türkisch: "Turkish",
	Umkehren: "Invert",
	Vorschau: "Preview",
	Wegpunkt: "Waypoint",
	Zeitzone: "Time zone",
	"Zu groß:": "Too large:",
	"ab Punkt": "from point",
	"ab Start": "from start",
	einmalig: "once",
	"immer an": "always on",
	"sehr gut": "very good",
	"trenne …": "disconnecting …",
	ungültig: "invalid",
	", offen": ", open",
	"1 Route": "1 route",
	"Ablauf:": "Sequence:",
	Abstand: "Distance",
	Absturz: "Crash",
	Adresse: "Address",
	"An alle": "To all",
	Anzeige: "Display",
	Auswahl: "Select",
	Deutsch: "German",
	Einfach: "Simple",
	Eintrag: "Entry",
	Energie: "Power",
	"Fehler:": "Error:",
	"Fertig!": "Done!",
	"Fertig:": "Done:",
	Freitag: "Friday",
	"Gebiet:": "Area:",
	"IPv6 an": "IPv6 on",
	"Karte „": "Load map “",
	Kompass: "Compass",
	Löschen: "Delete",
	Nordost: "Northeast",
	"Pakete,": "packets,",
	"Punkte.": "points.",
	"Route „": "Route “",
	Samstag: "Saturday",
	Schoner: "Saver",
	Sonntag: "Sunday",
	Sprache: "Language",
	Sprünge: "Hops",
	"Suche …": "Searching …",
	Südwest: "Southwest",
	"Track „": "Track “",
	Trennen: "Disconnect",
	Uhrzeit: "Time",
	Versuch: "attempt",
	"WLAN an": "Wi-Fi on",
	Wandern: "Hiking",
	Weitere: "More",
	Zeichen: "characters",
	Zuletzt: "Last",
	löschen: "delete",
	täglich: "daily",
	"· läuft": "· running",
	", über": ", via",
	Aktion: "Action",
	Dunkel: "Dark",
	Farbig: "Color",
	Fehler: "Error",
	Fertig: "Done",
	"GPS an": "GPS on",
	"Gerät:": "Device:",
	Kanäle: "Channels",
	"Karte:": "Map:",
	Knoten: "Nodes",
	"LED an": "LED on",
	"Lädt …": "Loading …",
	Montag: "Monday",
	Norden: "North",
	Primär: "Primary",
	Profil: "Profile",
	Punkte: "points",
	Rechts: "Right",
	Routen: "routes",
	Runter: "Down",
	Senden: "Send",
	Suchen: "Search",
	Südost: "Southeast",
	Tasten: "Buttons",
	"Tipps.": "tips.",
	Wecker: "Alarm",
	Weiter: "Next",
	Westen: "West",
	Zurück: "Back",
	"läuft=": "running=",
	"von 5)": "of 5)",
	"· frei": "· free",
	öffnen: "open",
	"– Menü": "– Menu",
	Aktiv: "Active",
	Basis: "Basic",
	Daten: "Data",
	Gerät: "Device",
	Infos: "Info",
	Kanal: "Channel",
	Karte: "Map",
	Keine: "None",
	Laufr: "Head.",
	Licht: "Light",
	Links: "Left",
	Modus: "Mode",
	"Mo–Fr": "Mon–Fri",
	Netze: "Networks",
	Osten: "East",
	Punkt: "point",
	Quarz: "Crystal",
	Rolle: "Role",
	"Sa+So": "Sat+Sun",
	Seite: "Page",
	Stand: "Status",
	Stumm: "Mute",
	Süden: "South",
	Tagen: "days",
	Tipps: "Tips",
	Zeile: "Line",
	mäßig: "fair",
	"“ mit": "” with",
	Akku: "Battery",
	Alle: "All",
	Bild: "Image",
	Blau: "Blue",
	Ende: "End",
	Funk: "Radio",
	Grün: "Green",
	Hell: "Light",
	Hoch: "Up",
	Kann: "Supports",
	Lädt: "Charging",
	Menü: "Menu",
	Nein: "No",
	Netz: "Network",
	Nord: "North",
	Stil: "Style",
	Tage: "Days",
	Tipp: "Tip",
	Ziel: "Target",
	lädt: "charging",
	"· ab": "· from",
	Aus: "Off",
	Ich: "Me",
	Neu: "New",
	Nur: "Only",
	Ost: "East",
	Rot: "Red",
	Spr: "Jmp",
	Süd: "South",
	Typ: "Type",
	Uhr: "Clock",
	Weg: "Path",
	An: "On",
	Di: "Tu",
	Do: "Th",
	Ja: "Yes",
	Mi: "We",
	"P.": "pts",
	So: "Su",
	"Alles vom Gerät holen": "Fetch all from device",
	"Alles ins Gerät laden": "Load all onto device",
	"Alles im Gerät löschen": "Delete all on device",
	"Vom Gerät holen": "Fetch from device",
	"Ins Gerät laden": "Load onto device",
	"Im Browser löschen": "Delete in browser",
	"Punkte im Browser löschen": "Delete points in browser",
	"Als Datei speichern (GPX)": "Save as file (GPX)",
	"Datei laden (GPX)": "Open file (GPX)",
	"Liste vom Gerät holen": "Fetch list from device",
	"Alle vom Gerät holen": "Fetch all from device",
	"Ausgewählten vom Gerät holen": "Fetch selected from device",
	"Zum Austausch mit dem Gerät oben verbinden.": "Connect the device above to exchange data.",
	"Zum Laden ins Gerät oben das Gerät verbinden.": "To load onto the device, connect the device above.",
	"Alle Wegpunkte IM GERÄT löschen? Hier im Browser bleiben sie erhalten.": "Delete all waypoints ON THE DEVICE? They stay here in the browser.",
	"Alle Routen IM GERÄT löschen? Hier im Browser bleiben sie erhalten.": "Delete all routes ON THE DEVICE? They stay here in the browser.",
	"Die Offline-Karte IM GERÄT löschen?": "Delete the offline map ON THE DEVICE?",
	"Wegpunkte im Gerät gelöscht.": "Waypoints deleted on the device.",
	"Offline-Karte im Gerät gelöscht.": "Offline map deleted on the device.",
	"Im Gerät: ": "On device: ",
	"Wegpunkten. Schon vorhandene werden nicht doppelt angelegt.": "waypoints. Existing ones are not added twice.",
	"Noch kein Track. Vom Gerät holen: unten „Alle vom Gerät holen“ oder oben „Alles vom Gerät holen“. Oder eine GPX-Datei mit Track bei Wegpunkte über „Datei laden (GPX)“ öffnen.": "No track yet. Fetch from the device: below “Fetch all from device” or above “Fetch all from device”. Or open a GPX file with a track under Waypoints via “Open file (GPX)”.",
	"Im Gerät": "On device",
	"Die Datei enthält alles: Firmware, Einstellungen, Designer-Menüs, Offline-Karte, Wegpunkte, Routen, Tracks, Knoten und Schlüssel – sicher aufbewahren!": "The file contains everything: firmware, settings, Designer menus, offline map, waypoints, routes, tracks, nodes and keys – keep it safe!",
	"Das Backup ist ein komplettes Abbild des Geräts (Firmware, Einstellungen, Designer-Menüs, Offline-Karte, Wegpunkte, Routen, Tracks, Knoten, Schlüssel) als .bin-Datei.": "The backup is a complete image of the device (firmware, settings, Designer menus, offline map, waypoints, routes, tracks, nodes, keys) as a .bin file.",
	"Übertragung per USB dauert einige Minuten. „Alle Wege“ enthält alle Straßen und Wege (auch Feld-, Wander- und Radwege) für ein kleineres Stück. „Übersicht“ und „Stadt/Gebiet“ decken mehr Fläche ab, mit weniger Wegen. Die passende Karte für deinen Standort ist mit 📍 markiert. Kartendaten © OpenStreetMap-Mitwirkende (ODbL).": "Transfer via USB takes a few minutes. “All paths” contains all roads and paths (also field, hiking and cycle paths) for a smaller area. “Overview” and “City/area” cover more area with fewer paths. The matching map for your location is marked with 📍. Map data © OpenStreetMap contributors (ODbL).",
	Bundesland: "State",
	Gebiet: "Area",
	"📍 Karte für meinen Standort: ": "📍 Map for my location: ",
	"Keine passende Karte im Verzeichnis.": "No matching map in the list.",
	"Vorige Seite": "Previous page",
	"Nächste Seite": "Next page",
	"(aus)": "(off)",
	"Menü dieser Seite (lang drücken).": "Menu of this page (long press).",
	"Beispieldaten. Schrift am Gerät kann leicht abweichen.": "Sample data. Text on the device may look slightly different.",
	Exportieren: "Export",
	Importieren: "Import",
	"Gerät aktuell": "Device up to date",
	"Gerät weicht ab": "Device differs",
	"Vom Gerät laden": "Load from device",
	"Aufs Gerät übertragen": "Send to device",
	"Gerät auf Standard": "Reset device to default",
	"Änderungen sofort übertragen": "Send changes immediately",
	"Gerät und Entwurf auf das Standard-Design zurücksetzen?": "Reset device and draft to the default design?",
	" Mit „Änderungen sofort übertragen“ geht das auch aufs Gerät.": " With “Send changes immediately” this also goes to the device.",
	"Ohne Gerät: Entwurf bleibt im Browser gespeichert. Mit Gerät (USB, Bluetooth oder WLAN) Design laden und Änderungen sofort übertragen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Without a device: the draft stays saved in the browser. With a device (USB, Bluetooth or WLAN) load the design and send changes immediately. The WLAN address is on the device under Menu → WLAN & Web.",
	"Einstellungen suchen": "Search settings",
	"Nichts gefunden. Versuche ein anderes Wort.": "Nothing found. Try another word.",
	"Zurück zur Übersicht": "Back to overview",
	"Mesh und Alltag": "Mesh and everyday",
	"Direkt schalten": "Quick switches",
	"Sichern und Wiederherstellen": "Backup and restore",
	Fortgeschritten: "Advanced",
	"Gerät und Name": "Device and name",
	"Einstellungen sichern": "Back up settings",
	"Sicherung einspielen": "Restore backup",
	"Aus einer Datei": "From a file",
	"Geräte-Info und Protokoll": "Device info and log",
	"Gerät startet neu": "Device restarts",
	"Setzt alle Einstellungen zurück": "Resets all settings",
	"Gerät jetzt neu starten?": "Restart the device now?",
	"Blaue LED": "Blue LED",
	"SOS und Wecker": "SOS and alarms",
	"Kein Wecker an": "No alarm on",
	"Eigene Texte für Nachrichten": "Your own message texts",
	"Keine neuen": "No new ones",
	bekannt: "known",
	aktiv: "active",
	neu: "new",
	"Keins aktiv": "None active",
	"Schlüssel vorhanden": "Key present",
	"Kein Schlüssel": "No key",
	"Aus, weil WLAN an ist": "Off because Wi-Fi is on",
	"An, nicht verbunden": "On, not connected",
	"wird gelesen …": "reading …",
	"Meshtastic-Netz": "Meshtastic network",
	"Keine Antwort": "No reply",
	"Eigene Werte": "Custom values",
	"feste Position": "fixed position",
	"24-Stunden-Uhr": "24-hour clock",
	"lädt (USB)": "charging (USB)",
	Feineinstellung: "Fine tuning",
	Verbunden: "Connected",
	"einspielen? Die jetzigen Einstellungen werden überschrieben.": "restore? The current settings will be overwritten.",
	Tour: "Tour",
	Standort: "Location",
	Normal: "Normal",
	Teilnehmer: "Client",
	"Teilnehmer stumm": "Client mute",
	Verstärker: "Repeater",
	"Weit / schnell": "Long / fast",
	Module: "Modules",
	"Noch keine anderen": "No others yet",
	anderer: "other",
	andere: "others",
	"Andere Knoten": "Other nodes",
	"Kein Akku erkannt": "No battery detected",
	"Geräte-Telemetrie ins Netz senden": "Send device telemetry to the mesh",
	"Fester Standort": "Fixed location",
	"Für ein Gerät ohne GPS oder ohne Empfang: Es nutzt dann immer diese Position, auch für andere im Mesh sichtbar. Die Zahlen bekommst du in Google Maps mit einem Rechtsklick auf den Ort.": "For a device without GPS or without reception: it then always uses this position, which others in the mesh can see too. Right-click the place in Google Maps to get the numbers.",
	"Breite, Länge": "Latitude, longitude",
	"Fester Standort ist an.": "Fixed location is on.",
	"Fester Standort ist an, aber ohne Position.": "Fixed location is on, but has no position.",
	"Fester Standort ist aus.": "Fixed location is off.",
	"Fester Standort gespeichert.": "Fixed location saved.",
	"Standort speichern": "Save location",
	"Meinen Standort einsetzen": "Use my location",
	"Bitte Breite und Länge eintragen, zum Beispiel 52.3906, 13.0645.": "Please enter latitude and longitude, for example 52.3906, 13.0645.",
	"Kein Standort. Bitte den Standort im Handy oder Browser erlauben oder von Hand eintragen.": "No location. Please allow location access on your phone or in the browser, or enter it by hand."
}, t = "tk-lang", n = /* @__PURE__ */ new Set([
	"SCRIPT",
	"STYLE",
	"TEXTAREA",
	"PRE",
	"CODE",
	"NOSCRIPT"
]), r = [
	"title",
	"placeholder",
	"aria-label"
], i = c(), a = null, o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap();
function c() {
	try {
		let e = new URLSearchParams(location.search).get("lang");
		return e === "en" || e === "de" ? e : localStorage.getItem(t) === "en" ? "en" : "de";
	} catch {
		return "de";
	}
}
function l() {
	if (a) return a;
	let t = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), n = Object.keys(e).sort((e, t) => t.length - e.length);
	return a = new RegExp(n.map(t).join("|"), "gu"), a;
}
var u = (e) => !!e && /[\p{L}\p{N}]/u.test(e);
function d(t) {
	return i !== "en" || typeof t != "string" || !t ? t : t.replace(l(), (t, n, r) => u(t[0]) && u(r[n - 1]) || u(t[t.length - 1]) && u(r[n + t.length]) ? t : e[t]);
}
function f(e) {
	for (let t = e.nodeType === 1 ? e : e.parentElement; t; t = t.parentElement) if (n.has(t.tagName) || t.isContentEditable || t.hasAttribute?.("data-no-tr")) return !0;
	return !1;
}
function ee(e) {
	let t = e.nodeValue;
	if (!t || !/\S/.test(t)) return;
	let n = o.get(e);
	n && t === n.out ? i === "de" && n.orig !== t ? e.nodeValue = n.orig : i === "en" && n.orig === t && (n.out = d(n.orig), n.out !== t && (e.nodeValue = n.out)) : f(e) || (n = {
		orig: t,
		out: i === "en" ? d(t) : t
	}, o.set(e, n), n.out !== t && (e.nodeValue = n.out));
}
function te(e) {
	let t = s.get(e);
	for (let n of r) {
		let r = e.getAttribute(n);
		if (r == null || !r) continue;
		t ??= {};
		let a = t[n];
		a && r === a.out || (a = t[n] = { orig: r }), a.out = i === "en" ? d(a.orig) : a.orig, a.out !== r && e.setAttribute(n, a.out);
	}
	t && s.set(e, t);
}
function ne(e) {
	if (!e) return;
	if (e.nodeType === 3) return ee(e);
	if (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 || e.nodeType === 1 && (e.hasAttribute("data-no-tr") || (te(e), n.has(e.tagName)))) return;
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => e.nodeType === 1 && e.hasAttribute("data-no-tr") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
	for (let e = t.nextNode(); e; e = t.nextNode()) e.nodeType === 3 ? !f(e) && ee(e) : te(e);
}
var re = null;
function ie() {
	!re && typeof document < "u" && document.body && (ne(document.body), re = new MutationObserver((e) => {
		for (let t of e) t.type === "characterData" ? ee(t.target) : t.type === "attributes" ? te(t.target) : t.addedNodes.forEach(ne);
	}), re.observe(document.body, {
		childList: !0,
		subtree: !0,
		characterData: !0,
		attributes: !0,
		attributeFilter: r
	}));
}
if (typeof window < "u" && !window.__tkLang) {
	window.__tkLang = !0;
	for (let e of [
		"alert",
		"confirm",
		"prompt"
	]) {
		let t = window[e]?.bind(window);
		t && (window[e] = (e, ...n) => t(d(e), ...n));
	}
	let e = () => {
		i === "en" && (document.documentElement.lang = "en", ie());
	};
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
}
// src/shared-wp.js
var ae = "tk-wp-share", oe = 9e5, se = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)(?:,(.*))?$/s;
function ce(e = new URLSearchParams(location.search).get("wp")) {
	if (e && se.test(e)) try {
		localStorage.setItem(ae, JSON.stringify({
			q: e,
			t: Date.now()
		}));
	} catch {}
}
function le() {
	try {
		let e = JSON.parse(localStorage.getItem(ae) || "null");
		if (e && Date.now() - e.t < oe && se.test(e.q)) return e.q;
	} catch {}
	return null;
}
var ue = (e) => !!(e && (e.offsetParent || e.getClientRects().length)), de = "#tk-map, #tk-config, #tk-loader, #tk-overview, #tk-designer";
function fe(e = 20) {
	let t = (e) => {
		if (!ue(document.getElementById("tk-map"))) {
			for (let e of [
				"[role=\"tab\"]",
				"a",
				"button",
				"li",
				"label"
			]) {
				let t = [...document.querySelectorAll(e)].find((e) => /^(Karte|Map)$/i.test(e.textContent.trim()) && !e.closest(de));
				if (t) return t.click();
			}
			e > 1 && setTimeout(() => t(e - 1), 300);
		}
	};
	t(e);
}
function pe() {
	ce(), le() && setTimeout(() => fe(), 0);
}
// node_modules/@meshtastic/core/dist/chunk-DbKvDyjX.js
var me = Object.create, he = Object.defineProperty, ge = Object.getOwnPropertyDescriptor, _e = Object.getOwnPropertyNames, ve = Object.getPrototypeOf, ye = Object.prototype.hasOwnProperty, p = (e, t) => function() {
	return t || (0, e[_e(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, be = (e) => {
	let t = {};
	for (var n in e) he(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, xe = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = _e(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !ye.call(e, s) && s !== n && he(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = ge(t, s)) || r.enumerable
	});
	return e;
}, Se = (e, t, n) => (n = e == null ? {} : me(ve(e)), xe(t || !e || !e.__esModule ? he(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Ce = () => "browser", we = (e) => String(e), Te = (e) => typeof e == "string" ? e : e instanceof Error ? e.stack || e.message : (() => {
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
})(), Ee = (e, ...t) => t.map(Te).join(" "), De = { isNativeError: (e) => e instanceof Error }, Oe = [
	0,
	4129,
	8258,
	12387,
	16516,
	20645,
	24774,
	28903,
	33032,
	37161,
	41290,
	45419,
	49548,
	53677,
	57806,
	61935,
	4657,
	528,
	12915,
	8786,
	21173,
	17044,
	29431,
	25302,
	37689,
	33560,
	45947,
	41818,
	54205,
	50076,
	62463,
	58334,
	9314,
	13379,
	1056,
	5121,
	25830,
	29895,
	17572,
	21637,
	42346,
	46411,
	34088,
	38153,
	58862,
	62927,
	50604,
	54669,
	13907,
	9842,
	5649,
	1584,
	30423,
	26358,
	22165,
	18100,
	46939,
	42874,
	38681,
	34616,
	63455,
	59390,
	55197,
	51132,
	18628,
	22757,
	26758,
	30887,
	2112,
	6241,
	10242,
	14371,
	51660,
	55789,
	59790,
	63919,
	35144,
	39273,
	43274,
	47403,
	23285,
	19156,
	31415,
	27286,
	6769,
	2640,
	14899,
	10770,
	56317,
	52188,
	64447,
	60318,
	39801,
	35672,
	47931,
	43802,
	27814,
	31879,
	19684,
	23749,
	11298,
	15363,
	3168,
	7233,
	60846,
	64911,
	52716,
	56781,
	44330,
	48395,
	36200,
	40265,
	32407,
	28342,
	24277,
	20212,
	15891,
	11826,
	7761,
	3696,
	65439,
	61374,
	57309,
	53244,
	48923,
	44858,
	40793,
	36728,
	37256,
	33193,
	45514,
	41451,
	53516,
	49453,
	61774,
	57711,
	4224,
	161,
	12482,
	8419,
	20484,
	16421,
	28742,
	24679,
	33721,
	37784,
	41979,
	46042,
	49981,
	54044,
	58239,
	62302,
	689,
	4752,
	8947,
	13010,
	16949,
	21012,
	25207,
	29270,
	46570,
	42443,
	38312,
	34185,
	62830,
	58703,
	54572,
	50445,
	13538,
	9411,
	5280,
	1153,
	29798,
	25671,
	21540,
	17413,
	42971,
	47098,
	34713,
	38840,
	59231,
	63358,
	50973,
	55100,
	9939,
	14066,
	1681,
	5808,
	26199,
	30326,
	17941,
	22068,
	55628,
	51565,
	63758,
	59695,
	39368,
	35305,
	47498,
	43435,
	22596,
	18533,
	30726,
	26663,
	6336,
	2273,
	14466,
	10403,
	52093,
	56156,
	60223,
	64286,
	35833,
	39896,
	43963,
	48026,
	19061,
	23124,
	27191,
	31254,
	2801,
	6864,
	10931,
	14994,
	64814,
	60687,
	56684,
	52557,
	48554,
	44427,
	40424,
	36297,
	31782,
	27655,
	23652,
	19525,
	15522,
	11395,
	7392,
	3265,
	61215,
	65342,
	53085,
	57212,
	44955,
	49082,
	36825,
	40952,
	28183,
	32310,
	20053,
	24180,
	11923,
	16050,
	3793,
	7920
];
typeof Int32Array < "u" && (Oe = new Int32Array(Oe));
var ke = (e, t) => {
	let n = t === void 0 ? 65535 : ~~t;
	for (let t = 0; t < e.length; t++) n = (Oe[(n >> 8 ^ e[t]) & 255] ^ n << 8) & 65535;
	return n;
}, Ae = Object.defineProperty, m = (e) => {
	let t = {};
	for (var n in e) Ae(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
};
function je(e) {
	let t = !1, n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		switch (i) {
			case "_":
				t = !0;
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				n.push(i), t = !1;
				break;
			default: t && (t = !1, i = i.toUpperCase()), n.push(i);
		}
	}
	return n.join("");
}
var Me = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function Ne(e) {
	return Me.has(e) ? e + "$" : e;
}
function Pe() {
	let e = 0, t = 0;
	for (let n = 0; n < 28; n += 7) {
		let r = this.buf[this.pos++];
		if (e |= (r & 127) << n, !(r & 128)) return this.assertBounds(), [e, t];
	}
	let n = this.buf[this.pos++];
	if (e |= (n & 15) << 28, t = (n & 112) >> 4, !(n & 128)) return this.assertBounds(), [e, t];
	for (let n = 3; n <= 31; n += 7) {
		let r = this.buf[this.pos++];
		if (t |= (r & 127) << n, !(r & 128)) return this.assertBounds(), [e, t];
	}
	throw Error("invalid varint");
}
function Fe(e, t, n) {
	for (let r = 0; r < 28; r += 7) {
		let i = e >>> r, a = !(!(i >>> 7) && t == 0), o = (a ? i | 128 : i) & 255;
		if (n.push(o), !a) return;
	}
	let r = e >>> 28 & 15 | (t & 7) << 4, i = !!(t >> 3);
	if (n.push((i ? r | 128 : r) & 255), i) {
		for (let e = 3; e < 31; e += 7) {
			let r = t >>> e, i = !!(r >>> 7), a = (i ? r | 128 : r) & 255;
			if (n.push(a), !i) return;
		}
		n.push(t >>> 31 & 1);
	}
}
var Ie = 4294967296;
function Le(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= Ie && (i += r / Ie | 0, r %= Ie);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? He(r, i) : Ve(r, i);
}
function Re(e, t) {
	let n = Ve(e, t), r = n.hi & 0x80000000;
	r && (n = He(n.lo, n.hi));
	let i = ze(n.lo, n.hi);
	return r ? "-" + i : i;
}
function ze(e, t) {
	if ({lo: e, hi: t} = Be(e, t), t <= 2097151) return String(Ie * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + Ue(o) + Ue(a);
}
function Be(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function Ve(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function He(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, Ve(e, t);
}
var Ue = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function We(e, t) {
	if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function Ge() {
	let e = this.buf[this.pos++], t = e & 127;
	if (!(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
var h = /* @__PURE__ */ Ke();
function Ke() {
	let e = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
		let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == "bigint" ? e : BigInt(e);
				if (r > n || r < t) throw Error(`invalid int64: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == "bigint" ? e : BigInt(e);
				if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
				return t;
			},
			enc(t) {
				return e.setBigInt64(0, this.parse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			uEnc(t) {
				return e.setBigInt64(0, this.uParse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0);
			}
		};
	}
	return {
		zero: "0",
		supported: !1,
		parse(e) {
			return typeof e != "string" && (e = e.toString()), qe(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), Je(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), qe(e), Le(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), Je(e), Le(e);
		},
		dec(e, t) {
			return Re(e, t);
		},
		uDec(e, t) {
			return ze(e, t);
		}
	};
}
function qe(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function Je(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
var g;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(g ||= {});
function Ye(e, t) {
	switch (e) {
		case g.STRING: return "";
		case g.BOOL: return !1;
		case g.DOUBLE:
		case g.FLOAT: return 0;
		case g.INT64:
		case g.UINT64:
		case g.SFIXED64:
		case g.FIXED64:
		case g.SINT64: return t ? "0" : h.zero;
		case g.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function Xe(e, t) {
	switch (e) {
		case g.BOOL: return t === !1;
		case g.STRING: return t === "";
		case g.BYTES: return t instanceof Uint8Array && !t.byteLength;
		default: return t == 0;
	}
}
var Ze = 2, Qe = Symbol.for("reflect unsafe local");
function $e(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function et(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != Ze) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !Xe(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function tt(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function nt(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function rt(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function it(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != Ze) delete e[n];
	else switch (t.fieldKind) {
		case "map":
			e[n] = {};
			break;
		case "list":
			e[n] = [];
			break;
		case "enum":
			e[n] = t.enum.values[0].number;
			break;
		case "scalar": e[n] = Ye(t.scalar, t.longAsString);
	}
}
function at(e) {
	for (let t of e.field) tt(t, "jsonName") || (t.jsonName = je(t.name));
	e.nestedType.forEach(at);
}
function ot(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function st(e, t) {
	switch (e) {
		case g.STRING: return t;
		case g.BYTES: {
			let n = ct(t);
			if (n === !1) throw Error(`cannot parse ${g[e]} default value: ${t}`);
			return n;
		}
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64: return h.parse(t);
		case g.UINT64:
		case g.FIXED64: return h.uParse(t);
		case g.DOUBLE:
		case g.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case g.BOOL: return t === "true";
		case g.INT32:
		case g.UINT32:
		case g.SINT32:
		case g.FIXED32:
		case g.SFIXED32: return parseInt(t, 10);
	}
}
function ct(e) {
	let t = [], n = {
		tail: e,
		c: "",
		next() {
			return this.tail.length != 0 && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
		},
		take(e) {
			if (this.tail.length >= e) {
				let t = this.tail.substring(0, e);
				return this.tail = this.tail.substring(e), t;
			}
			return !1;
		}
	};
	for (; n.next();) if (n.c === "\\") {
		if (n.next()) switch (n.c) {
			case "\\":
				t.push(n.c.charCodeAt(0));
				break;
			case "b":
				t.push(8);
				break;
			case "f":
				t.push(12);
				break;
			case "n":
				t.push(10);
				break;
			case "r":
				t.push(13);
				break;
			case "t":
				t.push(9);
				break;
			case "v":
				t.push(11);
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 8);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "x": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "u": {
				let e = n.c, r = n.take(4);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				let a = /* @__PURE__ */ new Uint8Array(4);
				new DataView(a.buffer).setInt32(0, i, !0), t.push(a[0], a[1], a[2], a[3]);
				break;
			}
			case "U": {
				let e = n.c, r = n.take(8);
				if (r === !1) return !1;
				let i = h.uEnc(e + r), a = /* @__PURE__ */ new Uint8Array(8), o = new DataView(a.buffer);
				o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
				break;
			}
		}
	} else t.push(n.c.charCodeAt(0));
	return new Uint8Array(t);
}
function* lt(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* lt(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* lt(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
function ut(...e) {
	let t = dt();
	if (!e.length) return t;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let n of e[0].file) At(n, t);
		return t;
	}
	if ("$typeName" in e[0]) {
		let n = e[0], r = e[1], i = /* @__PURE__ */ new Set();
		function a(e) {
			let n = [];
			for (let a of e.dependency) {
				if (t.getFile(a) != null || i.has(a)) continue;
				let o = r(a);
				if (!o) throw Error(`Unable to resolve ${a}, imported by ${e.name}`);
				"kind" in o ? t.addFile(o, !1, !0) : (i.add(o.name), n.push(o));
			}
			return n.concat(...n.map(a));
		}
		for (let e of [n, ...a(n)].reverse()) At(e, t);
	} else for (let n of e) for (let e of n.files) t.addFile(e);
	return t;
}
function dt() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	return {
		kind: "registry",
		types: e,
		extendees: t,
		[Symbol.iterator]() {
			return e.values();
		},
		get files() {
			return n.values();
		},
		addFile(e, t, r) {
			if (n.set(e.proto.name, e), !t) for (let t of lt(e)) this.add(t);
			if (r) for (let n of e.dependencies) this.addFile(n, t, r);
		},
		add(n) {
			if (n.kind == "extension") {
				let e = t.get(n.extendee.typeName);
				e || t.set(n.extendee.typeName, e = /* @__PURE__ */ new Map()), e.set(n.number, n);
			}
			e.set(n.typeName, n);
		},
		get(t) {
			return e.get(t);
		},
		getFile(e) {
			return n.get(e);
		},
		getMessage(t) {
			let n = e.get(t);
			return n?.kind == "message" ? n : void 0;
		},
		getEnum(t) {
			let n = e.get(t);
			return n?.kind == "enum" ? n : void 0;
		},
		getExtension(t) {
			let n = e.get(t);
			return n?.kind == "extension" ? n : void 0;
		},
		getExtensionFor(e, n) {
			return t.get(e.typeName)?.get(n);
		},
		getService(t) {
			let n = e.get(t);
			return n?.kind == "service" ? n : void 0;
		}
	};
}
var ft = 998, pt = 999, mt = 9, ht = 10, gt = 11, _t = 12, vt = 14, yt = 3, bt = 2, xt = 1, St = 0, Ct = 1, wt = 2, Tt = 3, Et = 1, Dt = 2, Ot = 1, kt = {
	998: {
		fieldPresence: 1,
		enumType: 2,
		repeatedFieldEncoding: 2,
		utf8Validation: 3,
		messageEncoding: 1,
		jsonFormat: 2,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	999: {
		fieldPresence: 2,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	1e3: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	1001: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 1,
		defaultSymbolVisibility: 2
	}
};
function At(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: zt(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: Bt(e, t),
		enums: [],
		messages: [],
		extensions: [],
		services: [],
		toString() {
			return `file ${e.name}`;
		}
	}, r = /* @__PURE__ */ new Map(), i = {
		get(e) {
			return r.get(e);
		},
		add(e) {
			Qt(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) Nt(r, n, void 0, t);
	for (let r of e.messageType) Pt(r, n, void 0, t, i);
	for (let r of e.service) Ft(r, n, t);
	jt(n, t);
	for (let e of r.values()) Mt(e, t, i);
	for (let e of n.messages) Mt(e, t, i), jt(e, t);
	t.addFile(n, !0);
}
function jt(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = Rt(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = Rt(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) jt(n, t);
	}
}
function Mt(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => Lt(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = Gt(a, r), s = Rt(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) Mt(r, t, n);
}
function Nt(e, t, n, r) {
	let i = Vt(e.name, e.value), a = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: Ut(e, n, t),
		value: {},
		values: [],
		sharedPrefix: i,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	a.open = Yt(a), r.add(a);
	for (let t of e.value) {
		let e = t.name;
		a.values.push(a.value[t.number] = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: a,
			name: e,
			localName: Ne(i == null ? e : e.substring(i.length)),
			number: t.number,
			toString() {
				return `enum value ${a.typeName}.${e}`;
			}
		});
	}
	(n?.nestedEnums ?? t.enums).push(a);
}
function Pt(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: Ut(e, n, t),
		fields: [],
		field: {},
		oneofs: [],
		members: [],
		nestedEnums: [],
		nestedMessages: [],
		nestedExtensions: [],
		toString() {
			return `message ${this.typeName}`;
		}
	};
	e.options?.mapEntry === !0 ? i.add(a) : ((n?.nestedMessages ?? t.messages).push(a), r.add(a));
	for (let n of e.enumType) Nt(n, t, a, r);
	for (let n of e.nestedType) Pt(n, t, a, r, i);
}
function Ft(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: Ut(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = It(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function It(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(Wt(e.inputType)), a = n.getMessage(Wt(e.outputType));
	Qt(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), Qt(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: Ne(o.length ? Ne(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? St,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function Lt(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: Ne(je(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function Rt(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: Kt(e, r, a, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	};
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = Ut(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, o.toString = () => `extension ${a}`;
		let s = n.getMessage(Wt(e.extendee));
		Qt(s, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = s;
	} else {
		let n = t;
		Qt(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? je(e.name) : Ne(je(e.name)), o.jsonName = e.jsonName, o.toString = () => `field ${n.typeName}.${e.name}`;
	}
	let s = e.label, c = e.type, l = e.options?.jstype;
	if (s === yt) {
		let r = c == gt ? i?.get(Wt(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = Jt(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", c) {
			case gt:
			case ht:
				o.listKind = "message", o.message = n.getMessage(Wt(e.typeName)), Qt(o.message), o.delimitedEncoding = Xt(e, t);
				break;
			case vt:
				o.listKind = "enum", o.enum = n.getEnum(Wt(e.typeName)), Qt(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = c, o.longAsString = l == xt;
		}
		return o.packed = qt(e, t), o;
	}
	switch (c) {
		case gt:
		case ht:
			o.fieldKind = "message", o.message = n.getMessage(Wt(e.typeName)), Qt(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = Xt(e, t), o.getDefaultValue = () => void 0;
			break;
		case vt: {
			let t = n.getEnum(Wt(e.typeName));
			Qt(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(Wt(e.typeName)), o.getDefaultValue = () => tt(e, "defaultValue") ? ot(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = c, o.longAsString = l == xt, o.getDefaultValue = () => tt(e, "defaultValue") ? st(c, e.defaultValue) : void 0;
	}
	return o;
}
function zt(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return ft;
		case "proto3": return pt;
		case "editions":
			if (e.edition in kt) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function Bt(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function Vt(e, t) {
	let n = Ht(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function Ht(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function Ut(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function Wt(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function Gt(e, t) {
	if (!tt(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return Qt(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function Kt(e, t, n, r) {
	if (e.label == bt) return Tt;
	if (e.label == yt) return wt;
	if (t || e.proto3Optional || n) return Ct;
	let i = Zt("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == wt && (e.type == gt || e.type == ht) ? Ct : i;
}
function qt(e, t) {
	if (e.label != yt) return !1;
	switch (e.type) {
		case mt:
		case _t:
		case ht:
		case gt: return !1;
	}
	let n = e.options;
	return n && tt(n, "packed") ? n.packed : Et == Zt("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function Jt(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return Qt(t && t.fieldKind == "scalar" && t.scalar != g.BYTES && t.scalar != g.FLOAT && t.scalar != g.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function Yt(e) {
	return Ot == Zt("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function Xt(e, t) {
	return e.type == ht || Dt == Zt("messageEncoding", {
		proto: e,
		parent: t
	});
}
function Zt(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return Zt(e, t.parent ?? t.file);
		let n = kt[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return Zt(e, t.parent);
}
function Qt(e, t) {
	if (!e) throw Error(t);
}
function $t(e) {
	let t = en(e);
	return t.messageType.forEach(at), ut(t, () => void 0).getFile(t.name);
}
function en(e) {
	return Object.assign(Object.create({
		syntax: "",
		edition: 0
	}), Object.assign(Object.assign({
		$typeName: "google.protobuf.FileDescriptorProto",
		dependency: [],
		publicDependency: [],
		weakDependency: [],
		optionDependency: [],
		service: [],
		extension: []
	}, e), {
		messageType: e.messageType.map(tn),
		enumType: e.enumType.map(an)
	}));
}
function tn(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(nn) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(tn) ?? [],
		enumType: e.enumType?.map(an) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function nn(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? rn(e.options) : void 0 }));
}
function rn(e) {
	return Object.assign(Object.create({
		ctype: 0,
		packed: !1,
		jstype: 0,
		lazy: !1,
		unverifiedLazy: !1,
		deprecated: !1,
		weak: !1,
		debugRedact: !1,
		retention: 0
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, e), {
		targets: e.targets ?? [],
		editionDefaults: e.editionDefaults?.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e)) ?? [],
		uninterpretedOption: []
	}));
}
function an(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
function on(e) {
	let t = dn(), n = e.length * 3 / 4;
	e[e.length - 2] == "=" ? n -= 2 : e[e.length - 1] == "=" && --n;
	let r = new Uint8Array(n), i = 0, a = 0, o, s = 0;
	for (let n = 0; n < e.length; n++) {
		if (o = t[e.charCodeAt(n)], o === void 0) switch (e[n]) {
			case "=": a = 0;
			case "\n":
			case "\r":
			case "	":
			case " ": continue;
			default: throw Error("invalid base64 string");
		}
		switch (a) {
			case 0:
				s = o, a = 1;
				break;
			case 1:
				r[i++] = s << 2 | (o & 48) >> 4, s = o, a = 2;
				break;
			case 2:
				r[i++] = (s & 15) << 4 | (o & 60) >> 2, s = o, a = 3;
				break;
			case 3: r[i++] = (s & 3) << 6 | o, a = 0;
		}
	}
	if (a == 1) throw Error("invalid base64 string");
	return r.subarray(0, i);
}
var sn, cn, ln;
function un(e) {
	return sn || (sn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), cn = sn.slice(0, -2).concat("-", "_")), e == "url" ? cn : sn;
}
function dn() {
	if (!ln) {
		ln = [];
		let e = un("std");
		for (let t = 0; t < e.length; t++) ln[e[t].charCodeAt(0)] = t;
		ln[45] = e.indexOf("+"), ln[95] = e.indexOf("/");
	}
	return ln;
}
function fn(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
var pn = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function mn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function hn(e, t) {
	if (mn(e) && Qe in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function gn(e, t) {
	if (mn(e) && Qe in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function _n(e, t) {
	return mn(e) && Qe in e && "desc" in e && mn(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
var vn = Symbol.for("@bufbuild/protobuf/text-encoding");
function yn() {
	if (globalThis[vn] == null) {
		let e = new globalThis.TextEncoder(), t = new globalThis.TextDecoder();
		globalThis[vn] = {
			encodeUtf8(t) {
				return e.encode(t);
			},
			decodeUtf8(e) {
				return t.decode(e);
			},
			checkUtf8(e) {
				try {
					return !0;
				} catch {
					return !1;
				}
			}
		};
	}
	return globalThis[vn];
}
var _;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(_ ||= {});
var bn = 34028234663852886e22, xn = -34028234663852886e22, Sn = 0xffffffff, Cn = 0x7fffffff, wn = -0x80000000, Tn = class {
	constructor(e = yn().encodeUtf8) {
		this.encodeUtf8 = e, this.stack = [], this.chunks = [], this.buf = [];
	}
	finish() {
		this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
		let e = 0;
		for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
		let t = new Uint8Array(e), n = 0;
		for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], n), n += this.chunks[e].length;
		return this.chunks = [], t;
	}
	fork() {
		return this.stack.push({
			chunks: this.chunks,
			buf: this.buf
		}), this.chunks = [], this.buf = [], this;
	}
	join() {
		let e = this.finish(), t = this.stack.pop();
		if (!t) throw Error("invalid state, fork stack empty");
		return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
	}
	uint32(e) {
		for (On(e); e > 127;) this.buf.push(e & 127 | 128), e >>>= 7;
		return this.buf.push(e), this;
	}
	int32(e) {
		return Dn(e), We(e, this.buf), this;
	}
	bool(e) {
		return this.buf.push(+!!e), this;
	}
	bytes(e) {
		return this.uint32(e.byteLength), this.raw(e);
	}
	string(e) {
		let t = this.encodeUtf8(e);
		return this.uint32(t.byteLength), this.raw(t);
	}
	float(e) {
		kn(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
	}
	double(e) {
		let t = /* @__PURE__ */ new Uint8Array(8);
		return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
	}
	fixed32(e) {
		On(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
	}
	sfixed32(e) {
		Dn(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
	}
	sint32(e) {
		return Dn(e), e = (e << 1 ^ e >> 31) >>> 0, We(e, this.buf), this;
	}
	sfixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = h.enc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	fixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = h.uEnc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	int64(e) {
		let t = h.enc(e);
		return Fe(t.lo, t.hi, this.buf), this;
	}
	sint64(e) {
		let t = h.enc(e), n = t.hi >> 31;
		return Fe(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
	}
	uint64(e) {
		let t = h.uEnc(e);
		return Fe(t.lo, t.hi, this.buf), this;
	}
}, En = class {
	constructor(e, t = yn().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64 = Pe, this.uint32 = Ge, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.uint32(), t = e >>> 3, n = e & 7;
		if (t <= 0 || n < 0 || n > 5) throw Error("illegal tag: field no " + t + " wire type " + n);
		return [t, n];
	}
	skip(e, t) {
		let n = this.pos;
		switch (e) {
			case _.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case _.Bit64: this.pos += 4;
			case _.Bit32:
				this.pos += 4;
				break;
			case _.LengthDelimited:
				let n = this.uint32();
				this.pos += n;
				break;
			case _.StartGroup:
				for (;;) {
					let [e, n] = this.tag();
					if (n === _.EndGroup) {
						if (t !== void 0 && e !== t) throw Error("invalid end group tag");
						break;
					}
					this.skip(n, e);
				}
				break;
			default: throw Error("cant skip wire type " + e);
		}
		return this.assertBounds(), this.buf.subarray(n, this.pos);
	}
	assertBounds() {
		if (this.pos > this.len) throw RangeError("premature EOF");
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	int64() {
		return h.dec(...this.varint64());
	}
	uint64() {
		return h.uDec(...this.varint64());
	}
	sint64() {
		let [e, t] = this.varint64(), n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, h.dec(e, t);
	}
	bool() {
		let [e, t] = this.varint64();
		return e !== 0 || t !== 0;
	}
	fixed32() {
		return this.view.getUint32((this.pos += 4) - 4, !0);
	}
	sfixed32() {
		return this.view.getInt32((this.pos += 4) - 4, !0);
	}
	fixed64() {
		return h.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return h.dec(this.sfixed32(), this.sfixed32());
	}
	float() {
		return this.view.getFloat32((this.pos += 4) - 4, !0);
	}
	double() {
		return this.view.getFloat64((this.pos += 8) - 8, !0);
	}
	bytes() {
		let e = this.uint32(), t = this.pos;
		return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
	}
	string() {
		return this.decodeUtf8(this.bytes());
	}
};
function Dn(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > Cn || e < wn) throw Error("invalid int32: " + e);
}
function On(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > Sn || e < 0) throw Error("invalid uint32: " + e);
}
function kn(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (Number.isFinite(e) && (e > bn || e < xn)) throw Error("invalid float32: " + e);
}
function An(e, t) {
	let n = e.fieldKind == "list" ? hn(t, e) : e.fieldKind == "map" ? gn(t, e) : Nn(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${Rn(e)}, got ${In(t)}`;
			break;
		case "map":
			r = `expected ${zn(e)}, got ${In(t)}`;
			break;
		default: r = Fn(e, t, n);
	}
	return new pn(e, r);
}
function jn(e, t, n) {
	let r = Nn(e, n);
	if (r !== !0) return new pn(e, `list item #${t + 1}: ${Fn(e, n, r)}`);
}
function Mn(e, t, n) {
	let r = Pn(t, e.mapKey);
	if (r !== !0) return new pn(e, `invalid map key: ${Fn({ scalar: e.mapKey }, t, r)}`);
	let i = Nn(e, n);
	if (i !== !0) return new pn(e, `map entry ${In(t)}: ${Fn(e, n, i)}`);
}
function Nn(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? _n(t, e.message) : e.enum.open ? Number.isInteger(t) : e.enum.values.some((e) => e.number === t) : Pn(t, e.scalar);
}
function Pn(e, t) {
	switch (t) {
		case g.DOUBLE: return typeof e == "number";
		case g.FLOAT: return typeof e == "number" ? Number.isNaN(e) || !Number.isFinite(e) ? !0 : e > bn || e < xn ? `${e.toFixed()} out of range` : !0 : !1;
		case g.INT32:
		case g.SFIXED32:
		case g.SINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > Cn || e < wn ? `${e.toFixed()} out of range` : !0;
		case g.FIXED32:
		case g.UINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > Sn || e < 0 ? `${e.toFixed()} out of range` : !0;
		case g.BOOL: return typeof e == "boolean";
		case g.STRING: return typeof e == "string" ? yn().checkUtf8(e) || "invalid UTF8" : !1;
		case g.BYTES: return e instanceof Uint8Array;
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return h.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		case g.FIXED64:
		case g.UINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return h.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
	}
}
function Fn(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${In(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${Ln(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${Bn(e.scalar)}` + n;
}
function In(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : hn(e) ? Rn(e.field()) : gn(e) ? zn(e.field()) : _n(e) ? Ln(e.desc) : fn(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function Ln(e) {
	return `ReflectMessage (${e.typeName})`;
}
function Rn(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${g[e.scalar]})`;
	}
}
function zn(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${g[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${g[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${g[e.mapKey]}, ${g[e.scalar]})`;
	}
}
function Bn(e) {
	switch (e) {
		case g.STRING: return "string";
		case g.BOOL: return "boolean";
		case g.INT64:
		case g.SINT64:
		case g.SFIXED64: return "bigint (int64)";
		case g.UINT64:
		case g.FIXED64: return "bigint (uint64)";
		case g.BYTES: return "Uint8Array";
		case g.DOUBLE: return "number (float64)";
		case g.FLOAT: return "number (float32)";
		case g.FIXED32:
		case g.UINT32: return "number (uint32)";
		case g.INT32:
		case g.SFIXED32:
		case g.SINT32: return "number (int32)";
	}
}
function Vn(e) {
	return Un(e.$typeName);
}
function Hn(e) {
	let t = e.fields[0];
	return Un(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function Un(e) {
	return e.startsWith("google.protobuf.") && [
		"DoubleValue",
		"FloatValue",
		"Int64Value",
		"UInt64Value",
		"Int32Value",
		"UInt32Value",
		"BoolValue",
		"StringValue",
		"BytesValue"
	].includes(e.substring(16));
}
var Wn = 999, Gn = 998, Kn = 2;
function v(e, t) {
	if (fn(t, e)) return t;
	let n = nr(e);
	return t !== void 0 && qn(e, n, t), n;
}
function qn(e, t, n) {
	for (let r of e.members) {
		let e = n[r.localName];
		if (e == null) continue;
		let i;
		if (r.kind == "oneof") {
			let t = $e(n, r);
			if (!t) continue;
			i = t, e = nt(n, t);
		} else i = r;
		switch (i.fieldKind) {
			case "message":
				e = Zn(i, e);
				break;
			case "scalar":
				e = Jn(i, e);
				break;
			case "list":
				e = Xn(i, e);
				break;
			case "map": e = Yn(i, e);
		}
		rt(t, i, e);
	}
	return t;
}
function Jn(e, t) {
	return e.scalar == g.BYTES ? Qn(t) : t;
}
function Yn(e, t) {
	if (mn(t)) {
		if (e.scalar == g.BYTES) return $n(t, Qn);
		if (e.mapKind == "message") return $n(t, (t) => Zn(e, t));
	}
	return t;
}
function Xn(e, t) {
	if (Array.isArray(t)) {
		if (e.scalar == g.BYTES) return t.map(Qn);
		if (e.listKind == "message") return t.map((t) => Zn(e, t));
	}
	return t;
}
function Zn(e, t) {
	if (e.fieldKind == "message" && !e.oneof && Hn(e.message)) return Jn(e.message.fields[0], t);
	if (mn(t)) {
		if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return t;
		if (!fn(t, e.message)) return v(e.message, t);
	}
	return t;
}
function Qn(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function $n(e, t) {
	let n = {};
	for (let r of Object.entries(e)) n[r[0]] = t(r[1]);
	return n;
}
var er = Symbol(), tr = /* @__PURE__ */ new WeakMap();
function nr(e) {
	let t;
	if (rr(e)) {
		let n = tr.get(e), r, i;
		if (n) ({prototype: r, members: i} = n);
		else {
			r = {}, i = /* @__PURE__ */ new Set();
			for (let t of e.members) t.kind != "oneof" && (t.fieldKind == "scalar" || t.fieldKind == "enum") && t.presence != Kn && (i.add(t), r[t.localName] = ir(t));
			tr.set(e, {
				prototype: r,
				members: i
			});
		}
		t = Object.create(r), t.$typeName = e.typeName;
		for (let n of e.members) i.has(n) || (n.kind != "field" || n.fieldKind != "message" && (n.fieldKind != "scalar" && n.fieldKind != "enum" || n.presence == Kn)) && (t[n.localName] = ir(n));
	} else {
		t = { $typeName: e.typeName };
		for (let n of e.members) (n.kind == "oneof" || n.presence == Kn) && (t[n.localName] = ir(n));
	}
	return t;
}
function rr(e) {
	switch (e.file.edition) {
		case Wn: return !1;
		case Gn: return !0;
		default: return e.fields.some((e) => e.presence != Kn && e.fieldKind != "message" && !e.oneof);
	}
}
function ir(e) {
	if (e.kind == "oneof") return { case: void 0 };
	if (e.fieldKind == "list") return [];
	if (e.fieldKind == "map") return {};
	if (e.fieldKind == "message") return er;
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? Ye(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
function ar(e, t, n = !0) {
	return new or(e, t, n);
}
var or = class {
	get sortedFields() {
		return this._sortedFields ??= this.desc.fields.concat().sort((e, t) => e.number - t.number);
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[Qe] = t ?? v(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return sr(this.message, e), $e(this.message, e);
	}
	isSet(e) {
		return sr(this.message, e), et(this.message, e);
	}
	clear(e) {
		sr(this.message, e), it(this.message, e);
	}
	get(e) {
		sr(this.message, e);
		let t = nt(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[Qe] === t || this.lists.set(e, n = new cr(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[Qe] === t || this.maps.set(e, r = new lr(e, t, this.check)), r;
			case "message": return dr(e, t, this.check);
			case "scalar": return t === void 0 ? Ye(e.scalar, !1) : vr(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (sr(this.message, e), this.check) {
			let n = An(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? ur(e, t) : gn(t) || hn(t) ? t[Qe] : yr(e, t), rt(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function sr(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new pn(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var cr = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[Qe] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : pr(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new pn(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = jn(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = fr(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = jn(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(fr(this._field, e));
	}
	clear() {
		this._arr.splice(0, this._arr.length);
	}
	[Symbol.iterator]() {
		return this.values();
	}
	keys() {
		return this._arr.keys();
	}
	*values() {
		for (let e of this._arr) yield pr(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, pr(this._field, this._arr[e], this.check)];
	}
}, lr = class {
	constructor(e, t, n = !0) {
		this.obj = this[Qe] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = Mn(this._field, e, t);
			if (n) throw n;
		}
		return this.obj[gr(e)] = mr(this._field, t), this;
	}
	delete(e) {
		let t = gr(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = this.obj[gr(e)];
		return t !== void 0 && (t = hr(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, gr(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield _r(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [_r(e[0], this._field.mapKey), hr(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield hr(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function ur(e, t) {
	return _n(t) ? Vn(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? xr(t.message) : t.message : t;
}
function dr(e, t, n) {
	return t !== void 0 && (Hn(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: vr(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && mn(t) && (t = br(t))), new or(e.message, t, n);
}
function fr(e, t) {
	return e.listKind == "message" ? ur(e, t) : yr(e, t);
}
function pr(e, t, n) {
	return e.listKind == "message" ? dr(e, t, n) : vr(e, t);
}
function mr(e, t) {
	return e.mapKind == "message" ? ur(e, t) : yr(e, t);
}
function hr(e, t, n) {
	return e.mapKind == "message" ? dr(e, t, n) : t;
}
function gr(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function _r(e, t) {
	switch (t) {
		case g.STRING: return e;
		case g.INT32:
		case g.FIXED32:
		case g.UINT32:
		case g.SFIXED32:
		case g.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case g.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case g.UINT64:
		case g.FIXED64:
			try {
				return h.uParse(e);
			} catch {}
			break;
		default: try {
			return h.parse(e);
		} catch {}
	}
	return e;
}
function vr(e, t) {
	switch (e.scalar) {
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = h.parse(t));
			break;
		case g.FIXED64:
		case g.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = h.uParse(t));
	}
	return t;
}
function yr(e, t) {
	switch (e.scalar) {
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = h.parse(t));
			break;
		case g.FIXED64:
		case g.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = h.uParse(t));
	}
	return t;
}
function br(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (mn(e)) for (let [n, r] of Object.entries(e)) t.fields[n] = Cr(r);
	return t;
}
function xr(e) {
	let t = {};
	for (let [n, r] of Object.entries(e.fields)) t[n] = Sr(r);
	return t;
}
function Sr(e) {
	switch (e.kind.case) {
		case "structValue": return xr(e.kind.value);
		case "listValue": return e.kind.value.values.map(Sr);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function Cr(e) {
	let t = {
		$typeName: "google.protobuf.Value",
		kind: { case: void 0 }
	};
	switch (typeof e) {
		case "number":
			t.kind = {
				case: "numberValue",
				value: e
			};
			break;
		case "string":
			t.kind = {
				case: "stringValue",
				value: e
			};
			break;
		case "boolean":
			t.kind = {
				case: "boolValue",
				value: e
			};
			break;
		case "object": if (e === null) t.kind = {
			case: "nullValue",
			value: 0
		};
		else if (Array.isArray(e)) {
			let n = {
				$typeName: "google.protobuf.ListValue",
				values: []
			};
			if (Array.isArray(e)) for (let t of e) n.values.push(Cr(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: br(e)
		};
	}
	return t;
}
var wr = 3, Tr = { writeUnknownFields: !0 };
function Er(e) {
	return e ? Object.assign(Object.assign({}, Tr), e) : Tr;
}
function y(e, t, n) {
	return Dr(new Tn(), Er(n), ar(e, t)).finish();
}
function Dr(e, t, n) {
	for (let r of n.sortedFields) if (n.isSet(r)) Or(e, t, n, r);
	else if (r.presence == wr) throw Error(`cannot encode ${r} to binary: required field not set`);
	if (t.writeUnknownFields) for (let { no: t, wireType: r, data: i } of n.getUnknown() ?? []) e.tag(t, r).raw(i);
	return e;
}
function Or(e, t, n, r) {
	switch (r.fieldKind) {
		case "scalar":
		case "enum":
			kr(e, n.desc.typeName, r.name, r.scalar ?? g.INT32, r.number, n.get(r));
			break;
		case "list":
			jr(e, t, r, n.get(r));
			break;
		case "message":
			Ar(e, t, r, n.get(r));
			break;
		case "map": for (let [i, a] of n.get(r)) Mr(e, t, r, i, a);
	}
}
function kr(e, t, n, r, i, a) {
	Nr(e.tag(i, Pr(r)), t, n, r, a);
}
function Ar(e, t, n, r) {
	n.delimitedEncoding ? Dr(e.tag(n.number, _.StartGroup), t, r).tag(n.number, _.EndGroup) : Dr(e.tag(n.number, _.LengthDelimited).fork(), t, r).join();
}
function jr(e, t, n, r) {
	if (n.listKind == "message") {
		for (let i of r) Ar(e, t, n, i);
		return;
	}
	let i = n.scalar ?? g.INT32;
	if (n.packed) {
		if (!r.size) return;
		e.tag(n.number, _.LengthDelimited).fork();
		for (let t of r) Nr(e, n.parent.typeName, n.name, i, t);
		e.join();
	} else for (let t of r) kr(e, n.parent.typeName, n.name, i, n.number, t);
}
function Mr(e, t, n, r, i) {
	switch (e.tag(n.number, _.LengthDelimited).fork(), kr(e, n.parent.typeName, n.name, n.mapKey, 1, r), n.mapKind) {
		case "scalar":
		case "enum":
			kr(e, n.parent.typeName, n.name, n.scalar ?? g.INT32, 2, i);
			break;
		case "message": Dr(e.tag(2, _.LengthDelimited).fork(), t, i).join();
	}
	e.join();
}
function Nr(e, t, n, r, i) {
	try {
		switch (r) {
			case g.STRING:
				e.string(i);
				break;
			case g.BOOL:
				e.bool(i);
				break;
			case g.DOUBLE:
				e.double(i);
				break;
			case g.FLOAT:
				e.float(i);
				break;
			case g.INT32:
				e.int32(i);
				break;
			case g.INT64:
				e.int64(i);
				break;
			case g.UINT64:
				e.uint64(i);
				break;
			case g.FIXED64:
				e.fixed64(i);
				break;
			case g.BYTES:
				e.bytes(i);
				break;
			case g.FIXED32:
				e.fixed32(i);
				break;
			case g.SFIXED32:
				e.sfixed32(i);
				break;
			case g.SFIXED64:
				e.sfixed64(i);
				break;
			case g.SINT64:
				e.sint64(i);
				break;
			case g.UINT32:
				e.uint32(i);
				break;
			case g.SINT32: e.sint32(i);
		}
	} catch (e) {
		throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
	}
}
function Pr(e) {
	switch (e) {
		case g.BYTES:
		case g.STRING: return _.LengthDelimited;
		case g.DOUBLE:
		case g.FIXED64:
		case g.SFIXED64: return _.Bit64;
		case g.FIXED32:
		case g.SFIXED32:
		case g.FLOAT: return _.Bit32;
		default: return _.Varint;
	}
}
function Fr(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var Ir = /* @__PURE__ */ Fr(/* @__PURE__ */ $t({
	name: "google/protobuf/descriptor.proto",
	package: "google.protobuf",
	messageType: [
		{
			name: "FileDescriptorSet",
			field: [{
				name: "file",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.FileDescriptorProto"
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "FileDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "package",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "dependency",
					number: 3,
					type: 9,
					label: 3
				},
				{
					name: "public_dependency",
					number: 10,
					type: 5,
					label: 3
				},
				{
					name: "weak_dependency",
					number: 11,
					type: 5,
					label: 3
				},
				{
					name: "option_dependency",
					number: 15,
					type: 9,
					label: 3
				},
				{
					name: "message_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "service",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ServiceDescriptorProto"
				},
				{
					name: "extension",
					number: 7,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FileOptions"
				},
				{
					name: "source_code_info",
					number: 9,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.SourceCodeInfo"
				},
				{
					name: "syntax",
					number: 12,
					type: 9,
					label: 1
				},
				{
					name: "edition",
					number: 14,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			]
		},
		{
			name: "DescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "field",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "extension",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "nested_type",
					number: 3,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "extension_range",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ExtensionRange"
				},
				{
					name: "oneof_decl",
					number: 8,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.OneofDescriptorProto"
				},
				{
					name: "options",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MessageOptions"
				},
				{
					name: "reserved_range",
					number: 9,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ReservedRange"
				},
				{
					name: "reserved_name",
					number: 10,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 11,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "ExtensionRange",
				field: [
					{
						name: "start",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 2,
						type: 5,
						label: 1
					},
					{
						name: "options",
						number: 3,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.ExtensionRangeOptions"
					}
				]
			}, {
				name: "ReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "ExtensionRangeOptions",
			field: [
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				},
				{
					name: "declaration",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ExtensionRangeOptions.Declaration",
					options: { retention: 2 }
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "verification",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState",
					defaultValue: "UNVERIFIED",
					options: { retention: 2 }
				}
			],
			nestedType: [{
				name: "Declaration",
				field: [
					{
						name: "number",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "full_name",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "type",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "reserved",
						number: 5,
						type: 8,
						label: 1
					},
					{
						name: "repeated",
						number: 6,
						type: 8,
						label: 1
					}
				]
			}],
			enumType: [{
				name: "VerificationState",
				value: [{
					name: "DECLARATION",
					number: 0
				}, {
					name: "UNVERIFIED",
					number: 1
				}]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 3,
					type: 5,
					label: 1
				},
				{
					name: "label",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Label"
				},
				{
					name: "type",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Type"
				},
				{
					name: "type_name",
					number: 6,
					type: 9,
					label: 1
				},
				{
					name: "extendee",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "default_value",
					number: 7,
					type: 9,
					label: 1
				},
				{
					name: "oneof_index",
					number: 9,
					type: 5,
					label: 1
				},
				{
					name: "json_name",
					number: 10,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions"
				},
				{
					name: "proto3_optional",
					number: 17,
					type: 8,
					label: 1
				}
			],
			enumType: [{
				name: "Type",
				value: [
					{
						name: "TYPE_DOUBLE",
						number: 1
					},
					{
						name: "TYPE_FLOAT",
						number: 2
					},
					{
						name: "TYPE_INT64",
						number: 3
					},
					{
						name: "TYPE_UINT64",
						number: 4
					},
					{
						name: "TYPE_INT32",
						number: 5
					},
					{
						name: "TYPE_FIXED64",
						number: 6
					},
					{
						name: "TYPE_FIXED32",
						number: 7
					},
					{
						name: "TYPE_BOOL",
						number: 8
					},
					{
						name: "TYPE_STRING",
						number: 9
					},
					{
						name: "TYPE_GROUP",
						number: 10
					},
					{
						name: "TYPE_MESSAGE",
						number: 11
					},
					{
						name: "TYPE_BYTES",
						number: 12
					},
					{
						name: "TYPE_UINT32",
						number: 13
					},
					{
						name: "TYPE_ENUM",
						number: 14
					},
					{
						name: "TYPE_SFIXED32",
						number: 15
					},
					{
						name: "TYPE_SFIXED64",
						number: 16
					},
					{
						name: "TYPE_SINT32",
						number: 17
					},
					{
						name: "TYPE_SINT64",
						number: 18
					}
				]
			}, {
				name: "Label",
				value: [
					{
						name: "LABEL_OPTIONAL",
						number: 1
					},
					{
						name: "LABEL_REPEATED",
						number: 3
					},
					{
						name: "LABEL_REQUIRED",
						number: 2
					}
				]
			}]
		},
		{
			name: "OneofDescriptorProto",
			field: [{
				name: "name",
				number: 1,
				type: 9,
				label: 1
			}, {
				name: "options",
				number: 2,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.OneofOptions"
			}]
		},
		{
			name: "EnumDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "value",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumValueDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumOptions"
				},
				{
					name: "reserved_range",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange"
				},
				{
					name: "reserved_name",
					number: 5,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "EnumReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "EnumValueDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 2,
					type: 5,
					label: 1
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumValueOptions"
				}
			]
		},
		{
			name: "ServiceDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "method",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.MethodDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.ServiceOptions"
				}
			]
		},
		{
			name: "MethodDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "input_type",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "output_type",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MethodOptions"
				},
				{
					name: "client_streaming",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "server_streaming",
					number: 6,
					type: 8,
					label: 1,
					defaultValue: "false"
				}
			]
		},
		{
			name: "FileOptions",
			field: [
				{
					name: "java_package",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "java_outer_classname",
					number: 8,
					type: 9,
					label: 1
				},
				{
					name: "java_multiple_files",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generate_equals_and_hash",
					number: 20,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "java_string_check_utf8",
					number: 27,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "optimize_for",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FileOptions.OptimizeMode",
					defaultValue: "SPEED"
				},
				{
					name: "go_package",
					number: 11,
					type: 9,
					label: 1
				},
				{
					name: "cc_generic_services",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generic_services",
					number: 17,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "py_generic_services",
					number: 18,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 23,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "cc_enable_arenas",
					number: 31,
					type: 8,
					label: 1,
					defaultValue: "true"
				},
				{
					name: "objc_class_prefix",
					number: 36,
					type: 9,
					label: 1
				},
				{
					name: "csharp_namespace",
					number: 37,
					type: 9,
					label: 1
				},
				{
					name: "swift_prefix",
					number: 39,
					type: 9,
					label: 1
				},
				{
					name: "php_class_prefix",
					number: 40,
					type: 9,
					label: 1
				},
				{
					name: "php_namespace",
					number: 41,
					type: 9,
					label: 1
				},
				{
					name: "php_metadata_namespace",
					number: 44,
					type: 9,
					label: 1
				},
				{
					name: "ruby_package",
					number: 45,
					type: 9,
					label: 1
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "OptimizeMode",
				value: [
					{
						name: "SPEED",
						number: 1
					},
					{
						name: "CODE_SIZE",
						number: 2
					},
					{
						name: "LITE_RUNTIME",
						number: 3
					}
				]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MessageOptions",
			field: [
				{
					name: "message_set_wire_format",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "no_standard_descriptor_accessor",
					number: 2,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "map_entry",
					number: 7,
					type: 8,
					label: 1
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 11,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 12,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldOptions",
			field: [
				{
					name: "ctype",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.CType",
					defaultValue: "STRING"
				},
				{
					name: "packed",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "jstype",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.JSType",
					defaultValue: "JS_NORMAL"
				},
				{
					name: "lazy",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "unverified_lazy",
					number: 15,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "weak",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: { deprecated: !0 }
				},
				{
					name: "debug_redact",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "retention",
					number: 17,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.OptionRetention"
				},
				{
					name: "targets",
					number: 19,
					type: 14,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.OptionTargetType"
				},
				{
					name: "edition_defaults",
					number: 20,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.EditionDefault"
				},
				{
					name: "features",
					number: 21,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "feature_support",
					number: 22,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			nestedType: [{
				name: "EditionDefault",
				field: [{
					name: "edition",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}, {
					name: "value",
					number: 2,
					type: 9,
					label: 1
				}]
			}, {
				name: "FeatureSupport",
				field: [
					{
						name: "edition_introduced",
						number: 1,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "edition_deprecated",
						number: 2,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "deprecation_warning",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "edition_removed",
						number: 4,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					}
				]
			}],
			enumType: [
				{
					name: "CType",
					value: [
						{
							name: "STRING",
							number: 0
						},
						{
							name: "CORD",
							number: 1
						},
						{
							name: "STRING_PIECE",
							number: 2
						}
					]
				},
				{
					name: "JSType",
					value: [
						{
							name: "JS_NORMAL",
							number: 0
						},
						{
							name: "JS_STRING",
							number: 1
						},
						{
							name: "JS_NUMBER",
							number: 2
						}
					]
				},
				{
					name: "OptionRetention",
					value: [
						{
							name: "RETENTION_UNKNOWN",
							number: 0
						},
						{
							name: "RETENTION_RUNTIME",
							number: 1
						},
						{
							name: "RETENTION_SOURCE",
							number: 2
						}
					]
				},
				{
					name: "OptionTargetType",
					value: [
						{
							name: "TARGET_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "TARGET_TYPE_FILE",
							number: 1
						},
						{
							name: "TARGET_TYPE_EXTENSION_RANGE",
							number: 2
						},
						{
							name: "TARGET_TYPE_MESSAGE",
							number: 3
						},
						{
							name: "TARGET_TYPE_FIELD",
							number: 4
						},
						{
							name: "TARGET_TYPE_ONEOF",
							number: 5
						},
						{
							name: "TARGET_TYPE_ENUM",
							number: 6
						},
						{
							name: "TARGET_TYPE_ENUM_ENTRY",
							number: 7
						},
						{
							name: "TARGET_TYPE_SERVICE",
							number: 8
						},
						{
							name: "TARGET_TYPE_METHOD",
							number: 9
						}
					]
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "OneofOptions",
			field: [{
				name: "features",
				number: 1,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.FeatureSet"
			}, {
				name: "uninterpreted_option",
				number: 999,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.UninterpretedOption"
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumOptions",
			field: [
				{
					name: "allow_alias",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 6,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumValueOptions",
			field: [
				{
					name: "deprecated",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "features",
					number: 2,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "debug_redact",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "feature_support",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "ServiceOptions",
			field: [
				{
					name: "features",
					number: 34,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MethodOptions",
			field: [
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "idempotency_level",
					number: 34,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.MethodOptions.IdempotencyLevel",
					defaultValue: "IDEMPOTENCY_UNKNOWN"
				},
				{
					name: "features",
					number: 35,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "IdempotencyLevel",
				value: [
					{
						name: "IDEMPOTENCY_UNKNOWN",
						number: 0
					},
					{
						name: "NO_SIDE_EFFECTS",
						number: 1
					},
					{
						name: "IDEMPOTENT",
						number: 2
					}
				]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "UninterpretedOption",
			field: [
				{
					name: "name",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption.NamePart"
				},
				{
					name: "identifier_value",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "positive_int_value",
					number: 4,
					type: 4,
					label: 1
				},
				{
					name: "negative_int_value",
					number: 5,
					type: 3,
					label: 1
				},
				{
					name: "double_value",
					number: 6,
					type: 1,
					label: 1
				},
				{
					name: "string_value",
					number: 7,
					type: 12,
					label: 1
				},
				{
					name: "aggregate_value",
					number: 8,
					type: 9,
					label: 1
				}
			],
			nestedType: [{
				name: "NamePart",
				field: [{
					name: "name_part",
					number: 1,
					type: 9,
					label: 2
				}, {
					name: "is_extension",
					number: 2,
					type: 8,
					label: 2
				}]
			}]
		},
		{
			name: "FeatureSet",
			field: [
				{
					name: "field_presence",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.FieldPresence",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [
							{
								value: "EXPLICIT",
								edition: 900
							},
							{
								value: "IMPLICIT",
								edition: 999
							},
							{
								value: "EXPLICIT",
								edition: 1e3
							}
						]
					}
				},
				{
					name: "enum_type",
					number: 2,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnumType",
					options: {
						retention: 1,
						targets: [6, 1],
						editionDefaults: [{
							value: "CLOSED",
							edition: 900
						}, {
							value: "OPEN",
							edition: 999
						}]
					}
				},
				{
					name: "repeated_field_encoding",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "EXPANDED",
							edition: 900
						}, {
							value: "PACKED",
							edition: 999
						}]
					}
				},
				{
					name: "utf8_validation",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.Utf8Validation",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "NONE",
							edition: 900
						}, {
							value: "VERIFY",
							edition: 999
						}]
					}
				},
				{
					name: "message_encoding",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.MessageEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "LENGTH_PREFIXED",
							edition: 900
						}]
					}
				},
				{
					name: "json_format",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.JsonFormat",
					options: {
						retention: 1,
						targets: [
							3,
							6,
							1
						],
						editionDefaults: [{
							value: "LEGACY_BEST_EFFORT",
							edition: 900
						}, {
							value: "ALLOW",
							edition: 999
						}]
					}
				},
				{
					name: "enforce_naming_style",
					number: 7,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle",
					options: {
						retention: 2,
						targets: [
							1,
							2,
							3,
							4,
							5,
							6,
							7,
							8,
							9
						],
						editionDefaults: [{
							value: "STYLE_LEGACY",
							edition: 900
						}, {
							value: "STYLE2024",
							edition: 1001
						}]
					}
				},
				{
					name: "default_symbol_visibility",
					number: 8,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility",
					options: {
						retention: 2,
						targets: [1],
						editionDefaults: [{
							value: "EXPORT_ALL",
							edition: 900
						}, {
							value: "EXPORT_TOP_LEVEL",
							edition: 1001
						}]
					}
				}
			],
			nestedType: [{
				name: "VisibilityFeature",
				enumType: [{
					name: "DefaultSymbolVisibility",
					value: [
						{
							name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN",
							number: 0
						},
						{
							name: "EXPORT_ALL",
							number: 1
						},
						{
							name: "EXPORT_TOP_LEVEL",
							number: 2
						},
						{
							name: "LOCAL_ALL",
							number: 3
						},
						{
							name: "STRICT",
							number: 4
						}
					]
				}]
			}],
			enumType: [
				{
					name: "FieldPresence",
					value: [
						{
							name: "FIELD_PRESENCE_UNKNOWN",
							number: 0
						},
						{
							name: "EXPLICIT",
							number: 1
						},
						{
							name: "IMPLICIT",
							number: 2
						},
						{
							name: "LEGACY_REQUIRED",
							number: 3
						}
					]
				},
				{
					name: "EnumType",
					value: [
						{
							name: "ENUM_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "OPEN",
							number: 1
						},
						{
							name: "CLOSED",
							number: 2
						}
					]
				},
				{
					name: "RepeatedFieldEncoding",
					value: [
						{
							name: "REPEATED_FIELD_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "PACKED",
							number: 1
						},
						{
							name: "EXPANDED",
							number: 2
						}
					]
				},
				{
					name: "Utf8Validation",
					value: [
						{
							name: "UTF8_VALIDATION_UNKNOWN",
							number: 0
						},
						{
							name: "VERIFY",
							number: 2
						},
						{
							name: "NONE",
							number: 3
						}
					]
				},
				{
					name: "MessageEncoding",
					value: [
						{
							name: "MESSAGE_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "LENGTH_PREFIXED",
							number: 1
						},
						{
							name: "DELIMITED",
							number: 2
						}
					]
				},
				{
					name: "JsonFormat",
					value: [
						{
							name: "JSON_FORMAT_UNKNOWN",
							number: 0
						},
						{
							name: "ALLOW",
							number: 1
						},
						{
							name: "LEGACY_BEST_EFFORT",
							number: 2
						}
					]
				},
				{
					name: "EnforceNamingStyle",
					value: [
						{
							name: "ENFORCE_NAMING_STYLE_UNKNOWN",
							number: 0
						},
						{
							name: "STYLE2024",
							number: 1
						},
						{
							name: "STYLE_LEGACY",
							number: 2
						}
					]
				}
			],
			extensionRange: [
				{
					start: 1e3,
					end: 9995
				},
				{
					start: 9995,
					end: 1e4
				},
				{
					start: 1e4,
					end: 10001
				}
			]
		},
		{
			name: "FeatureSetDefaults",
			field: [
				{
					name: "defaults",
					number: 1,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault"
				},
				{
					name: "minimum_edition",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				},
				{
					name: "maximum_edition",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			],
			nestedType: [{
				name: "FeatureSetEditionDefault",
				field: [
					{
						name: "edition",
						number: 3,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "overridable_features",
						number: 4,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					},
					{
						name: "fixed_features",
						number: 5,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					}
				]
			}]
		},
		{
			name: "SourceCodeInfo",
			field: [{
				name: "location",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.SourceCodeInfo.Location"
			}],
			nestedType: [{
				name: "Location",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "span",
						number: 2,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "leading_comments",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "trailing_comments",
						number: 4,
						type: 9,
						label: 1
					},
					{
						name: "leading_detached_comments",
						number: 6,
						type: 9,
						label: 3
					}
				]
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "GeneratedCodeInfo",
			field: [{
				name: "annotation",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.GeneratedCodeInfo.Annotation"
			}],
			nestedType: [{
				name: "Annotation",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "source_file",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "begin",
						number: 3,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 4,
						type: 5,
						label: 1
					},
					{
						name: "semantic",
						number: 5,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic"
					}
				],
				enumType: [{
					name: "Semantic",
					value: [
						{
							name: "NONE",
							number: 0
						},
						{
							name: "SET",
							number: 1
						},
						{
							name: "ALIAS",
							number: 2
						}
					]
				}]
			}]
		}
	],
	enumType: [{
		name: "Edition",
		value: [
			{
				name: "EDITION_UNKNOWN",
				number: 0
			},
			{
				name: "EDITION_LEGACY",
				number: 900
			},
			{
				name: "EDITION_PROTO2",
				number: 998
			},
			{
				name: "EDITION_PROTO3",
				number: 999
			},
			{
				name: "EDITION_2023",
				number: 1e3
			},
			{
				name: "EDITION_2024",
				number: 1001
			},
			{
				name: "EDITION_1_TEST_ONLY",
				number: 1
			},
			{
				name: "EDITION_2_TEST_ONLY",
				number: 2
			},
			{
				name: "EDITION_99997_TEST_ONLY",
				number: 99997
			},
			{
				name: "EDITION_99998_TEST_ONLY",
				number: 99998
			},
			{
				name: "EDITION_99999_TEST_ONLY",
				number: 99999
			},
			{
				name: "EDITION_MAX",
				number: 0x7fffffff
			}
		]
	}, {
		name: "SymbolVisibility",
		value: [
			{
				name: "VISIBILITY_UNSET",
				number: 0
			},
			{
				name: "VISIBILITY_LOCAL",
				number: 1
			},
			{
				name: "VISIBILITY_EXPORT",
				number: 2
			}
		]
	}]
}), 1), Lr;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})(Lr ||= {});
var Rr;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(Rr ||= {});
var zr;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})(zr ||= {});
var Br;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(Br ||= {});
var Vr;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(Vr ||= {});
var Hr;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(Hr ||= {});
var Ur;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(Ur ||= {});
var Wr;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(Wr ||= {});
var Gr;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(Gr ||= {});
var Kr;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(Kr ||= {});
var qr;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(qr ||= {});
var Jr;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(Jr ||= {});
var Yr;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(Yr ||= {});
var Xr;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(Xr ||= {});
var Zr;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(Zr ||= {});
var Qr;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(Qr ||= {});
var $r;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY";
})($r ||= {});
var ei;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(ei ||= {});
var ti;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(ti ||= {});
var ni;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(ni ||= {});
function b(e, t, ...n) {
	if (n.length == 0) return e.enums[t];
	let r = n.pop();
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]).nestedEnums[r];
}
var ri = { readUnknownFields: !0 };
function ii(e) {
	return e ? Object.assign(Object.assign({}, ri), e) : ri;
}
function ai(e, t, n) {
	let r = ar(e, void 0, !1);
	return oi(r, new En(t), ii(n), !1, t.byteLength), r.message;
}
function oi(e, t, n, r, i) {
	let a = r ? t.len : t.pos + i, o, s, c = e.getUnknown() ?? [];
	for (; t.pos < a && ([o, s] = t.tag(), !(r && s == _.EndGroup));) {
		let r = e.findNumber(o);
		if (r) si(e, t, r, s, n);
		else {
			let e = t.skip(s, o);
			n.readUnknownFields && c.push({
				no: o,
				wireType: s,
				data: e
			});
		}
	}
	if (r && (s != _.EndGroup || o !== i)) throw Error("invalid end group tag");
	c.length > 0 && e.setUnknown(c);
}
function si(e, t, n, r, i) {
	switch (n.fieldKind) {
		case "scalar":
			e.set(n, di(t, n.scalar));
			break;
		case "enum":
			let a = di(t, g.INT32);
			if (n.enum.open) e.set(n, a);
			else if (n.enum.values.some((e) => e.number === a)) e.set(n, a);
			else if (i.readUnknownFields) {
				let t = [];
				We(a, t);
				let i = e.getUnknown() ?? [];
				i.push({
					no: n.number,
					wireType: r,
					data: new Uint8Array(t)
				}), e.setUnknown(i);
			}
			break;
		case "message":
			e.set(n, ui(t, i, n, e.get(n)));
			break;
		case "list":
			li(t, r, e.get(n), i);
			break;
		case "map": ci(t, e.get(n), i);
	}
}
function ci(e, t, n) {
	let r = t.field(), i, a, o = e.uint32(), s = e.pos + o;
	for (; e.pos < s;) {
		let [t] = e.tag();
		switch (t) {
			case 1:
				i = di(e, r.mapKey);
				break;
			case 2: switch (r.mapKind) {
				case "scalar":
					a = di(e, r.scalar);
					break;
				case "enum":
					a = e.int32();
					break;
				case "message": a = ui(e, n, r);
			}
		}
	}
	if (i === void 0 && (i = Ye(r.mapKey, !1)), a === void 0) switch (r.mapKind) {
		case "scalar":
			a = Ye(r.scalar, !1);
			break;
		case "enum":
			a = r.enum.values[0].number;
			break;
		case "message": a = ar(r.message, void 0, !1);
	}
	t.set(i, a);
}
function li(e, t, n, r) {
	let i = n.field();
	if (i.listKind === "message") {
		n.add(ui(e, r, i));
		return;
	}
	let a = i.scalar ?? g.INT32;
	if (t != _.LengthDelimited || a == g.STRING || a == g.BYTES) {
		n.add(di(e, a));
		return;
	}
	let o = e.uint32() + e.pos;
	for (; e.pos < o;) n.add(di(e, a));
}
function ui(e, t, n, r) {
	let i = n.delimitedEncoding, a = r ?? ar(n.message, void 0, !1);
	return oi(a, e, t, i, i ? n.number : e.uint32()), a;
}
function di(e, t) {
	switch (t) {
		case g.STRING: return e.string();
		case g.BOOL: return e.bool();
		case g.DOUBLE: return e.double();
		case g.FLOAT: return e.float();
		case g.INT32: return e.int32();
		case g.INT64: return e.int64();
		case g.UINT64: return e.uint64();
		case g.FIXED64: return e.fixed64();
		case g.BYTES: return e.bytes();
		case g.FIXED32: return e.fixed32();
		case g.SFIXED32: return e.sfixed32();
		case g.SFIXED64: return e.sfixed64();
		case g.SINT64: return e.sint64();
		case g.UINT32: return e.uint32();
		case g.SINT32: return e.sint32();
	}
}
function x(e, t) {
	let n = ai(Ir, on(e));
	return n.messageType.forEach(at), n.dependency = t?.map((e) => e.proto.name) ?? [], ut(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
function S(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var fi = be({
	ATAK: () => Os,
	Admin: () => k,
	AppOnly: () => Ts,
	CannedMessages: () => Bs,
	Channel: () => pi,
	ClientOnly: () => qs,
	Config: () => xi,
	ConnectionStatus: () => la,
	LocalOnly: () => Us,
	Mesh: () => D,
	ModuleConfig: () => _a,
	Mqtt: () => Xs,
	PaxCount: () => ec,
	Portnums: () => T,
	PowerMon: () => rc,
	RemoteHardware: () => dc,
	Rtttl: () => gc,
	StoreForward: () => yc,
	Telemetry: () => Ya,
	Xmodem: () => E
}), pi = m({
	ChannelSchema: () => _i,
	ChannelSettingsSchema: () => hi,
	Channel_Role: () => vi,
	Channel_RoleSchema: () => yi,
	ModuleSettingsSchema: () => gi,
	file_channel: () => mi
}), mi = /* @__PURE__ */ x("Cg1jaGFubmVsLnByb3RvEgptZXNodGFzdGljIrgBCg9DaGFubmVsU2V0dGluZ3MSFwoLY2hhbm5lbF9udW0YASABKA1CAhgBEgsKA3BzaxgCIAEoDBIMCgRuYW1lGAMgASgJEgoKAmlkGAQgASgHEhYKDnVwbGlua19lbmFibGVkGAUgASgIEhgKEGRvd25saW5rX2VuYWJsZWQYBiABKAgSMwoPbW9kdWxlX3NldHRpbmdzGAcgASgLMhoubWVzaHRhc3RpYy5Nb2R1bGVTZXR0aW5ncyJFCg5Nb2R1bGVTZXR0aW5ncxIaChJwb3NpdGlvbl9wcmVjaXNpb24YASABKA0SFwoPaXNfY2xpZW50X211dGVkGAIgASgIIqEBCgdDaGFubmVsEg0KBWluZGV4GAEgASgFEi0KCHNldHRpbmdzGAIgASgLMhsubWVzaHRhc3RpYy5DaGFubmVsU2V0dGluZ3MSJgoEcm9sZRgDIAEoDjIYLm1lc2h0YXN0aWMuQ2hhbm5lbC5Sb2xlIjAKBFJvbGUSDAoIRElTQUJMRUQQABILCgdQUklNQVJZEAESDQoJU0VDT05EQVJZEAJCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQ2hhbm5lbFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), hi = /* @__PURE__ */ S(mi, 0), gi = /* @__PURE__ */ S(mi, 1), _i = /* @__PURE__ */ S(mi, 2), vi = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.PRIMARY = 1] = "PRIMARY", e[e.SECONDARY = 2] = "SECONDARY", e;
}({}), yi = /* @__PURE__ */ b(mi, 2, 0), bi = /* @__PURE__ */ x("Cg9kZXZpY2VfdWkucHJvdG8SCm1lc2h0YXN0aWMivgMKDkRldmljZVVJQ29uZmlnEg8KB3ZlcnNpb24YASABKA0SGQoRc2NyZWVuX2JyaWdodG5lc3MYAiABKA0SFgoOc2NyZWVuX3RpbWVvdXQYAyABKA0SEwoLc2NyZWVuX2xvY2sYBCABKAgSFQoNc2V0dGluZ3NfbG9jaxgFIAEoCBIQCghwaW5fY29kZRgGIAEoDRIgCgV0aGVtZRgHIAEoDjIRLm1lc2h0YXN0aWMuVGhlbWUSFQoNYWxlcnRfZW5hYmxlZBgIIAEoCBIWCg5iYW5uZXJfZW5hYmxlZBgJIAEoCBIUCgxyaW5nX3RvbmVfaWQYCiABKA0SJgoIbGFuZ3VhZ2UYCyABKA4yFC5tZXNodGFzdGljLkxhbmd1YWdlEisKC25vZGVfZmlsdGVyGAwgASgLMhYubWVzaHRhc3RpYy5Ob2RlRmlsdGVyEjEKDm5vZGVfaGlnaGxpZ2h0GA0gASgLMhkubWVzaHRhc3RpYy5Ob2RlSGlnaGxpZ2h0EhgKEGNhbGlicmF0aW9uX2RhdGEYDiABKAwSIQoIbWFwX2RhdGEYDyABKAsyDy5tZXNodGFzdGljLk1hcCKnAQoKTm9kZUZpbHRlchIWCg51bmtub3duX3N3aXRjaBgBIAEoCBIWCg5vZmZsaW5lX3N3aXRjaBgCIAEoCBIZChFwdWJsaWNfa2V5X3N3aXRjaBgDIAEoCBIRCglob3BzX2F3YXkYBCABKAUSFwoPcG9zaXRpb25fc3dpdGNoGAUgASgIEhEKCW5vZGVfbmFtZRgGIAEoCRIPCgdjaGFubmVsGAcgASgFIn4KDU5vZGVIaWdobGlnaHQSEwoLY2hhdF9zd2l0Y2gYASABKAgSFwoPcG9zaXRpb25fc3dpdGNoGAIgASgIEhgKEHRlbGVtZXRyeV9zd2l0Y2gYAyABKAgSEgoKaWFxX3N3aXRjaBgEIAEoCBIRCglub2RlX25hbWUYBSABKAkiPQoIR2VvUG9pbnQSDAoEem9vbRgBIAEoBRIQCghsYXRpdHVkZRgCIAEoBRIRCglsb25naXR1ZGUYAyABKAUiTAoDTWFwEiIKBGhvbWUYASABKAsyFC5tZXNodGFzdGljLkdlb1BvaW50Eg0KBXN0eWxlGAIgASgJEhIKCmZvbGxvd19ncHMYAyABKAgqJQoFVGhlbWUSCAoEREFSSxAAEgkKBUxJR0hUEAESBwoDUkVEEAIqqQIKCExhbmd1YWdlEgsKB0VOR0xJU0gQABIKCgZGUkVOQ0gQARIKCgZHRVJNQU4QAhILCgdJVEFMSUFOEAMSDgoKUE9SVFVHVUVTRRAEEgsKB1NQQU5JU0gQBRILCgdTV0VESVNIEAYSCwoHRklOTklTSBAHEgoKBlBPTElTSBAIEgsKB1RVUktJU0gQCRILCgdTRVJCSUFOEAoSCwoHUlVTU0lBThALEgkKBURVVENIEAwSCQoFR1JFRUsQDRINCglOT1JXRUdJQU4QDhINCglTTE9WRU5JQU4QDxINCglVS1JBSU5JQU4QEBINCglCVUxHQVJJQU4QERIWChJTSU1QTElGSUVEX0NISU5FU0UQHhIXChNUUkFESVRJT05BTF9DSElORVNFEB9CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIORGV2aWNlVUlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), xi = m({
	ConfigSchema: () => Si,
	Config_BluetoothConfigSchema: () => ia,
	Config_BluetoothConfig_PairingMode: () => aa,
	Config_BluetoothConfig_PairingModeSchema: () => oa,
	Config_DeviceConfigSchema: () => Ci,
	Config_DeviceConfig_BuzzerMode: () => Oi,
	Config_DeviceConfig_BuzzerModeSchema: () => ki,
	Config_DeviceConfig_RebroadcastMode: () => Ei,
	Config_DeviceConfig_RebroadcastModeSchema: () => Di,
	Config_DeviceConfig_Role: () => wi,
	Config_DeviceConfig_RoleSchema: () => Ti,
	Config_DisplayConfigSchema: () => Hi,
	Config_DisplayConfig_CompassOrientation: () => Zi,
	Config_DisplayConfig_CompassOrientationSchema: () => Qi,
	Config_DisplayConfig_DisplayMode: () => Yi,
	Config_DisplayConfig_DisplayModeSchema: () => Xi,
	Config_DisplayConfig_DisplayUnits: () => Gi,
	Config_DisplayConfig_DisplayUnitsSchema: () => Ki,
	Config_DisplayConfig_GpsCoordinateFormat: () => Ui,
	Config_DisplayConfig_GpsCoordinateFormatSchema: () => Wi,
	Config_DisplayConfig_OledType: () => qi,
	Config_DisplayConfig_OledTypeSchema: () => Ji,
	Config_LoRaConfigSchema: () => $i,
	Config_LoRaConfig_ModemPreset: () => na,
	Config_LoRaConfig_ModemPresetSchema: () => ra,
	Config_LoRaConfig_RegionCode: () => ea,
	Config_LoRaConfig_RegionCodeSchema: () => ta,
	Config_NetworkConfigSchema: () => Ii,
	Config_NetworkConfig_AddressMode: () => Ri,
	Config_NetworkConfig_AddressModeSchema: () => zi,
	Config_NetworkConfig_IpV4ConfigSchema: () => Li,
	Config_NetworkConfig_ProtocolFlags: () => Bi,
	Config_NetworkConfig_ProtocolFlagsSchema: () => Vi,
	Config_PositionConfigSchema: () => Ai,
	Config_PositionConfig_GpsMode: () => Ni,
	Config_PositionConfig_GpsModeSchema: () => Pi,
	Config_PositionConfig_PositionFlags: () => ji,
	Config_PositionConfig_PositionFlagsSchema: () => Mi,
	Config_PowerConfigSchema: () => Fi,
	Config_SecurityConfigSchema: () => sa,
	Config_SessionkeyConfigSchema: () => ca,
	file_config: () => C
}), C = /* @__PURE__ */ x("Cgxjb25maWcucHJvdG8SCm1lc2h0YXN0aWMipigKBkNvbmZpZxIxCgZkZXZpY2UYASABKAsyHy5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWdIABI1Cghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnSAASLwoFcG93ZXIYAyABKAsyHi5tZXNodGFzdGljLkNvbmZpZy5Qb3dlckNvbmZpZ0gAEjMKB25ldHdvcmsYBCABKAsyIC5tZXNodGFzdGljLkNvbmZpZy5OZXR3b3JrQ29uZmlnSAASMwoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWdIABItCgRsb3JhGAYgASgLMh0ubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZ0gAEjcKCWJsdWV0b290aBgHIAEoCzIiLm1lc2h0YXN0aWMuQ29uZmlnLkJsdWV0b290aENvbmZpZ0gAEjUKCHNlY3VyaXR5GAggASgLMiEubWVzaHRhc3RpYy5Db25maWcuU2VjdXJpdHlDb25maWdIABI5CgpzZXNzaW9ua2V5GAkgASgLMiMubWVzaHRhc3RpYy5Db25maWcuU2Vzc2lvbmtleUNvbmZpZ0gAEi8KCWRldmljZV91aRgKIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABrMBgoMRGV2aWNlQ29uZmlnEjIKBHJvbGUYASABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRIaCg5zZXJpYWxfZW5hYmxlZBgCIAEoCEICGAESEwoLYnV0dG9uX2dwaW8YBCABKA0SEwoLYnV6emVyX2dwaW8YBSABKA0SSQoQcmVicm9hZGNhc3RfbW9kZRgGIAEoDjIvLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5SZWJyb2FkY2FzdE1vZGUSIAoYbm9kZV9pbmZvX2Jyb2FkY2FzdF9zZWNzGAcgASgNEiIKGmRvdWJsZV90YXBfYXNfYnV0dG9uX3ByZXNzGAggASgIEhYKCmlzX21hbmFnZWQYCSABKAhCAhgBEhwKFGRpc2FibGVfdHJpcGxlX2NsaWNrGAogASgIEg0KBXR6ZGVmGAsgASgJEh4KFmxlZF9oZWFydGJlYXRfZGlzYWJsZWQYDCABKAgSPwoLYnV6emVyX21vZGUYDSABKA4yKi5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuQnV6emVyTW9kZSK/AQoEUm9sZRIKCgZDTElFTlQQABIPCgtDTElFTlRfTVVURRABEgoKBlJPVVRFUhACEhUKDVJPVVRFUl9DTElFTlQQAxoCCAESDAoIUkVQRUFURVIQBBILCgdUUkFDS0VSEAUSCgoGU0VOU09SEAYSBwoDVEFLEAcSEQoNQ0xJRU5UX0hJRERFThAIEhIKDkxPU1RfQU5EX0ZPVU5EEAkSDwoLVEFLX1RSQUNLRVIQChIPCgtST1VURVJfTEFURRALInMKD1JlYnJvYWRjYXN0TW9kZRIHCgNBTEwQABIVChFBTExfU0tJUF9ERUNPRElORxABEg4KCkxPQ0FMX09OTFkQAhIOCgpLTk9XTl9PTkxZEAMSCAoETk9ORRAEEhYKEkNPUkVfUE9SVE5VTVNfT05MWRAFIlQKCkJ1enplck1vZGUSDwoLQUxMX0VOQUJMRUQQABIMCghESVNBQkxFRBABEhYKEk5PVElGSUNBVElPTlNfT05MWRACEg8KC1NZU1RFTV9PTkxZEAMakQUKDlBvc2l0aW9uQ29uZmlnEh8KF3Bvc2l0aW9uX2Jyb2FkY2FzdF9zZWNzGAEgASgNEigKIHBvc2l0aW9uX2Jyb2FkY2FzdF9zbWFydF9lbmFibGVkGAIgASgIEhYKDmZpeGVkX3Bvc2l0aW9uGAMgASgIEhcKC2dwc19lbmFibGVkGAQgASgIQgIYARIbChNncHNfdXBkYXRlX2ludGVydmFsGAUgASgNEhwKEGdwc19hdHRlbXB0X3RpbWUYBiABKA1CAhgBEhYKDnBvc2l0aW9uX2ZsYWdzGAcgASgNEg8KB3J4X2dwaW8YCCABKA0SDwoHdHhfZ3BpbxgJIAEoDRIoCiBicm9hZGNhc3Rfc21hcnRfbWluaW11bV9kaXN0YW5jZRgKIAEoDRItCiVicm9hZGNhc3Rfc21hcnRfbWluaW11bV9pbnRlcnZhbF9zZWNzGAsgASgNEhMKC2dwc19lbl9ncGlvGAwgASgNEjsKCGdwc19tb2RlGA0gASgOMikubWVzaHRhc3RpYy5Db25maWcuUG9zaXRpb25Db25maWcuR3BzTW9kZSKrAQoNUG9zaXRpb25GbGFncxIJCgVVTlNFVBAAEgwKCEFMVElUVURFEAESEAoMQUxUSVRVREVfTVNMEAISFgoSR0VPSURBTF9TRVBBUkFUSU9OEAQSBwoDRE9QEAgSCQoFSFZET1AQEBINCglTQVRJTlZJRVcQIBIKCgZTRVFfTk8QQBIOCglUSU1FU1RBTVAQgAESDAoHSEVBRElORxCAAhIKCgVTUEVFRBCABCI1CgdHcHNNb2RlEgwKCERJU0FCTEVEEAASCwoHRU5BQkxFRBABEg8KC05PVF9QUkVTRU5UEAIahAIKC1Bvd2VyQ29uZmlnEhcKD2lzX3Bvd2VyX3NhdmluZxgBIAEoCBImCh5vbl9iYXR0ZXJ5X3NodXRkb3duX2FmdGVyX3NlY3MYAiABKA0SHwoXYWRjX211bHRpcGxpZXJfb3ZlcnJpZGUYAyABKAISGwoTd2FpdF9ibHVldG9vdGhfc2VjcxgEIAEoDRIQCghzZHNfc2VjcxgGIAEoDRIPCgdsc19zZWNzGAcgASgNEhUKDW1pbl93YWtlX3NlY3MYCCABKA0SIgoaZGV2aWNlX2JhdHRlcnlfaW5hX2FkZHJlc3MYCSABKA0SGAoQcG93ZXJtb25fZW5hYmxlcxggIAEoBBrlAwoNTmV0d29ya0NvbmZpZxIUCgx3aWZpX2VuYWJsZWQYASABKAgSEQoJd2lmaV9zc2lkGAMgASgJEhAKCHdpZmlfcHNrGAQgASgJEhIKCm50cF9zZXJ2ZXIYBSABKAkSEwoLZXRoX2VuYWJsZWQYBiABKAgSQgoMYWRkcmVzc19tb2RlGAcgASgOMiwubWVzaHRhc3RpYy5Db25maWcuTmV0d29ya0NvbmZpZy5BZGRyZXNzTW9kZRJACgtpcHY0X2NvbmZpZxgIIAEoCzIrLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcuSXBWNENvbmZpZxIWCg5yc3lzbG9nX3NlcnZlchgJIAEoCRIZChFlbmFibGVkX3Byb3RvY29scxgKIAEoDRIUCgxpcHY2X2VuYWJsZWQYCyABKAgaRgoKSXBWNENvbmZpZxIKCgJpcBgBIAEoBxIPCgdnYXRld2F5GAIgASgHEg4KBnN1Ym5ldBgDIAEoBxILCgNkbnMYBCABKAciIwoLQWRkcmVzc01vZGUSCAoEREhDUBAAEgoKBlNUQVRJQxABIjQKDVByb3RvY29sRmxhZ3MSEAoMTk9fQlJPQURDQVNUEAASEQoNVURQX0JST0FEQ0FTVBABGvwHCg1EaXNwbGF5Q29uZmlnEhYKDnNjcmVlbl9vbl9zZWNzGAEgASgNEkgKCmdwc19mb3JtYXQYAiABKA4yNC5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkdwc0Nvb3JkaW5hdGVGb3JtYXQSIQoZYXV0b19zY3JlZW5fY2Fyb3VzZWxfc2VjcxgDIAEoDRIZChFjb21wYXNzX25vcnRoX3RvcBgEIAEoCBITCgtmbGlwX3NjcmVlbhgFIAEoCBI8CgV1bml0cxgGIAEoDjItLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcuRGlzcGxheVVuaXRzEjcKBG9sZWQYByABKA4yKS5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLk9sZWRUeXBlEkEKC2Rpc3BsYXltb2RlGAggASgOMiwubWVzaHRhc3RpYy5Db25maWcuRGlzcGxheUNvbmZpZy5EaXNwbGF5TW9kZRIUCgxoZWFkaW5nX2JvbGQYCSABKAgSHQoVd2FrZV9vbl90YXBfb3JfbW90aW9uGAogASgIElAKE2NvbXBhc3Nfb3JpZW50YXRpb24YCyABKA4yMy5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkNvbXBhc3NPcmllbnRhdGlvbhIVCg11c2VfMTJoX2Nsb2NrGAwgASgIIk0KE0dwc0Nvb3JkaW5hdGVGb3JtYXQSBwoDREVDEAASBwoDRE1TEAESBwoDVVRNEAISCAoETUdSUxADEgcKA09MQxAEEggKBE9TR1IQBSIoCgxEaXNwbGF5VW5pdHMSCgoGTUVUUklDEAASDAoISU1QRVJJQUwQASJlCghPbGVkVHlwZRINCglPTEVEX0FVVE8QABIQCgxPTEVEX1NTRDEzMDYQARIPCgtPTEVEX1NIMTEwNhACEg8KC09MRURfU0gxMTA3EAMSFgoST0xFRF9TSDExMDdfMTI4XzY0EAQiQQoLRGlzcGxheU1vZGUSCwoHREVGQVVMVBAAEgwKCFRXT0NPTE9SEAESDAoISU5WRVJURUQQAhIJCgVDT0xPUhADIroBChJDb21wYXNzT3JpZW50YXRpb24SDQoJREVHUkVFU18wEAASDgoKREVHUkVFU185MBABEg8KC0RFR1JFRVNfMTgwEAISDwoLREVHUkVFU18yNzAQAxIWChJERUdSRUVTXzBfSU5WRVJURUQQBBIXChNERUdSRUVTXzkwX0lOVkVSVEVEEAUSGAoUREVHUkVFU18xODBfSU5WRVJURUQQBhIYChRERUdSRUVTXzI3MF9JTlZFUlRFRBAHGqoHCgpMb1JhQ29uZmlnEhIKCnVzZV9wcmVzZXQYASABKAgSPwoMbW9kZW1fcHJlc2V0GAIgASgOMikubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5Nb2RlbVByZXNldBIRCgliYW5kd2lkdGgYAyABKA0SFQoNc3ByZWFkX2ZhY3RvchgEIAEoDRITCgtjb2RpbmdfcmF0ZRgFIAEoDRIYChBmcmVxdWVuY3lfb2Zmc2V0GAYgASgCEjgKBnJlZ2lvbhgHIAEoDjIoLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuUmVnaW9uQ29kZRIRCglob3BfbGltaXQYCCABKA0SEgoKdHhfZW5hYmxlZBgJIAEoCBIQCgh0eF9wb3dlchgKIAEoBRITCgtjaGFubmVsX251bRgLIAEoDRIbChNvdmVycmlkZV9kdXR5X2N5Y2xlGAwgASgIEh4KFnN4MTI2eF9yeF9ib29zdGVkX2dhaW4YDSABKAgSGgoSb3ZlcnJpZGVfZnJlcXVlbmN5GA4gASgCEhcKD3BhX2Zhbl9kaXNhYmxlZBgPIAEoCBIXCg9pZ25vcmVfaW5jb21pbmcYZyADKA0SEwoLaWdub3JlX21xdHQYaCABKAgSGQoRY29uZmlnX29rX3RvX21xdHQYaSABKAgi/gEKClJlZ2lvbkNvZGUSCQoFVU5TRVQQABIGCgJVUxABEgoKBkVVXzQzMxACEgoKBkVVXzg2OBADEgYKAkNOEAQSBgoCSlAQBRIHCgNBTloQBhIGCgJLUhAHEgYKAlRXEAgSBgoCUlUQCRIGCgJJThAKEgoKBk5aXzg2NRALEgYKAlRIEAwSCwoHTE9SQV8yNBANEgoKBlVBXzQzMxAOEgoKBlVBXzg2OBAPEgoKBk1ZXzQzMxAQEgoKBk1ZXzkxORAREgoKBlNHXzkyMxASEgoKBlBIXzQzMxATEgoKBlBIXzg2OBAUEgoKBlBIXzkxNRAVEgsKB0FOWl80MzMQFiKpAQoLTW9kZW1QcmVzZXQSDQoJTE9OR19GQVNUEAASDQoJTE9OR19TTE9XEAESFgoOVkVSWV9MT05HX1NMT1cQAhoCCAESDwoLTUVESVVNX1NMT1cQAxIPCgtNRURJVU1fRkFTVBAEEg4KClNIT1JUX1NMT1cQBRIOCgpTSE9SVF9GQVNUEAYSEQoNTE9OR19NT0RFUkFURRAHEg8KC1NIT1JUX1RVUkJPEAgarQEKD0JsdWV0b290aENvbmZpZxIPCgdlbmFibGVkGAEgASgIEjwKBG1vZGUYAiABKA4yLi5tZXNodGFzdGljLkNvbmZpZy5CbHVldG9vdGhDb25maWcuUGFpcmluZ01vZGUSEQoJZml4ZWRfcGluGAMgASgNIjgKC1BhaXJpbmdNb2RlEg4KClJBTkRPTV9QSU4QABINCglGSVhFRF9QSU4QARIKCgZOT19QSU4QAhq2AQoOU2VjdXJpdHlDb25maWcSEgoKcHVibGljX2tleRgBIAEoDBITCgtwcml2YXRlX2tleRgCIAEoDBIRCglhZG1pbl9rZXkYAyADKAwSEgoKaXNfbWFuYWdlZBgEIAEoCBIWCg5zZXJpYWxfZW5hYmxlZBgFIAEoCBIdChVkZWJ1Z19sb2dfYXBpX2VuYWJsZWQYBiABKAgSHQoVYWRtaW5fY2hhbm5lbF9lbmFibGVkGAggASgIGhIKEFNlc3Npb25rZXlDb25maWdCEQoPcGF5bG9hZF92YXJpYW50QmEKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [bi]), Si = /* @__PURE__ */ S(C, 0), Ci = /* @__PURE__ */ S(C, 0, 0), wi = /* @__PURE__ */ function(e) {
	return e[e.CLIENT = 0] = "CLIENT", e[e.CLIENT_MUTE = 1] = "CLIENT_MUTE", e[e.ROUTER = 2] = "ROUTER", e[e.ROUTER_CLIENT = 3] = "ROUTER_CLIENT", e[e.REPEATER = 4] = "REPEATER", e[e.TRACKER = 5] = "TRACKER", e[e.SENSOR = 6] = "SENSOR", e[e.TAK = 7] = "TAK", e[e.CLIENT_HIDDEN = 8] = "CLIENT_HIDDEN", e[e.LOST_AND_FOUND = 9] = "LOST_AND_FOUND", e[e.TAK_TRACKER = 10] = "TAK_TRACKER", e[e.ROUTER_LATE = 11] = "ROUTER_LATE", e;
}({}), Ti = /* @__PURE__ */ b(C, 0, 0, 0), Ei = /* @__PURE__ */ function(e) {
	return e[e.ALL = 0] = "ALL", e[e.ALL_SKIP_DECODING = 1] = "ALL_SKIP_DECODING", e[e.LOCAL_ONLY = 2] = "LOCAL_ONLY", e[e.KNOWN_ONLY = 3] = "KNOWN_ONLY", e[e.NONE = 4] = "NONE", e[e.CORE_PORTNUMS_ONLY = 5] = "CORE_PORTNUMS_ONLY", e;
}({}), Di = /* @__PURE__ */ b(C, 0, 0, 1), Oi = /* @__PURE__ */ function(e) {
	return e[e.ALL_ENABLED = 0] = "ALL_ENABLED", e[e.DISABLED = 1] = "DISABLED", e[e.NOTIFICATIONS_ONLY = 2] = "NOTIFICATIONS_ONLY", e[e.SYSTEM_ONLY = 3] = "SYSTEM_ONLY", e;
}({}), ki = /* @__PURE__ */ b(C, 0, 0, 2), Ai = /* @__PURE__ */ S(C, 0, 1), ji = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ALTITUDE = 1] = "ALTITUDE", e[e.ALTITUDE_MSL = 2] = "ALTITUDE_MSL", e[e.GEOIDAL_SEPARATION = 4] = "GEOIDAL_SEPARATION", e[e.DOP = 8] = "DOP", e[e.HVDOP = 16] = "HVDOP", e[e.SATINVIEW = 32] = "SATINVIEW", e[e.SEQ_NO = 64] = "SEQ_NO", e[e.TIMESTAMP = 128] = "TIMESTAMP", e[e.HEADING = 256] = "HEADING", e[e.SPEED = 512] = "SPEED", e;
}({}), Mi = /* @__PURE__ */ b(C, 0, 1, 0), Ni = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.ENABLED = 1] = "ENABLED", e[e.NOT_PRESENT = 2] = "NOT_PRESENT", e;
}({}), Pi = /* @__PURE__ */ b(C, 0, 1, 1), Fi = /* @__PURE__ */ S(C, 0, 2), Ii = /* @__PURE__ */ S(C, 0, 3), Li = /* @__PURE__ */ S(C, 0, 3, 0), Ri = /* @__PURE__ */ function(e) {
	return e[e.DHCP = 0] = "DHCP", e[e.STATIC = 1] = "STATIC", e;
}({}), zi = /* @__PURE__ */ b(C, 0, 3, 0), Bi = /* @__PURE__ */ function(e) {
	return e[e.NO_BROADCAST = 0] = "NO_BROADCAST", e[e.UDP_BROADCAST = 1] = "UDP_BROADCAST", e;
}({}), Vi = /* @__PURE__ */ b(C, 0, 3, 1), Hi = /* @__PURE__ */ S(C, 0, 4), Ui = /* @__PURE__ */ function(e) {
	return e[e.DEC = 0] = "DEC", e[e.DMS = 1] = "DMS", e[e.UTM = 2] = "UTM", e[e.MGRS = 3] = "MGRS", e[e.OLC = 4] = "OLC", e[e.OSGR = 5] = "OSGR", e;
}({}), Wi = /* @__PURE__ */ b(C, 0, 4, 0), Gi = /* @__PURE__ */ function(e) {
	return e[e.METRIC = 0] = "METRIC", e[e.IMPERIAL = 1] = "IMPERIAL", e;
}({}), Ki = /* @__PURE__ */ b(C, 0, 4, 1), qi = /* @__PURE__ */ function(e) {
	return e[e.OLED_AUTO = 0] = "OLED_AUTO", e[e.OLED_SSD1306 = 1] = "OLED_SSD1306", e[e.OLED_SH1106 = 2] = "OLED_SH1106", e[e.OLED_SH1107 = 3] = "OLED_SH1107", e[e.OLED_SH1107_128_64 = 4] = "OLED_SH1107_128_64", e;
}({}), Ji = /* @__PURE__ */ b(C, 0, 4, 2), Yi = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.TWOCOLOR = 1] = "TWOCOLOR", e[e.INVERTED = 2] = "INVERTED", e[e.COLOR = 3] = "COLOR", e;
}({}), Xi = /* @__PURE__ */ b(C, 0, 4, 3), Zi = /* @__PURE__ */ function(e) {
	return e[e.DEGREES_0 = 0] = "DEGREES_0", e[e.DEGREES_90 = 1] = "DEGREES_90", e[e.DEGREES_180 = 2] = "DEGREES_180", e[e.DEGREES_270 = 3] = "DEGREES_270", e[e.DEGREES_0_INVERTED = 4] = "DEGREES_0_INVERTED", e[e.DEGREES_90_INVERTED = 5] = "DEGREES_90_INVERTED", e[e.DEGREES_180_INVERTED = 6] = "DEGREES_180_INVERTED", e[e.DEGREES_270_INVERTED = 7] = "DEGREES_270_INVERTED", e;
}({}), Qi = /* @__PURE__ */ b(C, 0, 4, 4), $i = /* @__PURE__ */ S(C, 0, 5), ea = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.US = 1] = "US", e[e.EU_433 = 2] = "EU_433", e[e.EU_868 = 3] = "EU_868", e[e.CN = 4] = "CN", e[e.JP = 5] = "JP", e[e.ANZ = 6] = "ANZ", e[e.KR = 7] = "KR", e[e.TW = 8] = "TW", e[e.RU = 9] = "RU", e[e.IN = 10] = "IN", e[e.NZ_865 = 11] = "NZ_865", e[e.TH = 12] = "TH", e[e.LORA_24 = 13] = "LORA_24", e[e.UA_433 = 14] = "UA_433", e[e.UA_868 = 15] = "UA_868", e[e.MY_433 = 16] = "MY_433", e[e.MY_919 = 17] = "MY_919", e[e.SG_923 = 18] = "SG_923", e[e.PH_433 = 19] = "PH_433", e[e.PH_868 = 20] = "PH_868", e[e.PH_915 = 21] = "PH_915", e[e.ANZ_433 = 22] = "ANZ_433", e;
}({}), ta = /* @__PURE__ */ b(C, 0, 5, 0), na = /* @__PURE__ */ function(e) {
	return e[e.LONG_FAST = 0] = "LONG_FAST", e[e.LONG_SLOW = 1] = "LONG_SLOW", e[e.VERY_LONG_SLOW = 2] = "VERY_LONG_SLOW", e[e.MEDIUM_SLOW = 3] = "MEDIUM_SLOW", e[e.MEDIUM_FAST = 4] = "MEDIUM_FAST", e[e.SHORT_SLOW = 5] = "SHORT_SLOW", e[e.SHORT_FAST = 6] = "SHORT_FAST", e[e.LONG_MODERATE = 7] = "LONG_MODERATE", e[e.SHORT_TURBO = 8] = "SHORT_TURBO", e;
}({}), ra = /* @__PURE__ */ b(C, 0, 5, 1), ia = /* @__PURE__ */ S(C, 0, 6), aa = /* @__PURE__ */ function(e) {
	return e[e.RANDOM_PIN = 0] = "RANDOM_PIN", e[e.FIXED_PIN = 1] = "FIXED_PIN", e[e.NO_PIN = 2] = "NO_PIN", e;
}({}), oa = /* @__PURE__ */ b(C, 0, 6, 0), sa = /* @__PURE__ */ S(C, 0, 7), ca = /* @__PURE__ */ S(C, 0, 8), la = m({
	BluetoothConnectionStatusSchema: () => ha,
	DeviceConnectionStatusSchema: () => da,
	EthernetConnectionStatusSchema: () => pa,
	NetworkConnectionStatusSchema: () => ma,
	SerialConnectionStatusSchema: () => ga,
	WifiConnectionStatusSchema: () => fa,
	file_connection_status: () => ua
}), ua = /* @__PURE__ */ x("Chdjb25uZWN0aW9uX3N0YXR1cy5wcm90bxIKbWVzaHRhc3RpYyKxAgoWRGV2aWNlQ29ubmVjdGlvblN0YXR1cxIzCgR3aWZpGAEgASgLMiAubWVzaHRhc3RpYy5XaWZpQ29ubmVjdGlvblN0YXR1c0gAiAEBEjsKCGV0aGVybmV0GAIgASgLMiQubWVzaHRhc3RpYy5FdGhlcm5ldENvbm5lY3Rpb25TdGF0dXNIAYgBARI9CglibHVldG9vdGgYAyABKAsyJS5tZXNodGFzdGljLkJsdWV0b290aENvbm5lY3Rpb25TdGF0dXNIAogBARI3CgZzZXJpYWwYBCABKAsyIi5tZXNodGFzdGljLlNlcmlhbENvbm5lY3Rpb25TdGF0dXNIA4gBAUIHCgVfd2lmaUILCglfZXRoZXJuZXRCDAoKX2JsdWV0b290aEIJCgdfc2VyaWFsImcKFFdpZmlDb25uZWN0aW9uU3RhdHVzEjMKBnN0YXR1cxgBIAEoCzIjLm1lc2h0YXN0aWMuTmV0d29ya0Nvbm5lY3Rpb25TdGF0dXMSDAoEc3NpZBgCIAEoCRIMCgRyc3NpGAMgASgFIk8KGEV0aGVybmV0Q29ubmVjdGlvblN0YXR1cxIzCgZzdGF0dXMYASABKAsyIy5tZXNodGFzdGljLk5ldHdvcmtDb25uZWN0aW9uU3RhdHVzInsKF05ldHdvcmtDb25uZWN0aW9uU3RhdHVzEhIKCmlwX2FkZHJlc3MYASABKAcSFAoMaXNfY29ubmVjdGVkGAIgASgIEhkKEWlzX21xdHRfY29ubmVjdGVkGAMgASgIEhsKE2lzX3N5c2xvZ19jb25uZWN0ZWQYBCABKAgiTAoZQmx1ZXRvb3RoQ29ubmVjdGlvblN0YXR1cxILCgNwaW4YASABKA0SDAoEcnNzaRgCIAEoBRIUCgxpc19jb25uZWN0ZWQYAyABKAgiPAoWU2VyaWFsQ29ubmVjdGlvblN0YXR1cxIMCgRiYXVkGAEgASgNEhQKDGlzX2Nvbm5lY3RlZBgCIAEoCEJlChNjb20uZ2Vla3N2aWxsZS5tZXNoQhBDb25uU3RhdHVzUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), da = /* @__PURE__ */ S(ua, 0), fa = /* @__PURE__ */ S(ua, 1), pa = /* @__PURE__ */ S(ua, 2), ma = /* @__PURE__ */ S(ua, 3), ha = /* @__PURE__ */ S(ua, 4), ga = /* @__PURE__ */ S(ua, 5), _a = m({
	ModuleConfigSchema: () => va,
	ModuleConfig_AmbientLightingConfigSchema: () => Ha,
	ModuleConfig_AudioConfigSchema: () => Ea,
	ModuleConfig_AudioConfig_Audio_Baud: () => Da,
	ModuleConfig_AudioConfig_Audio_BaudSchema: () => Oa,
	ModuleConfig_CannedMessageConfigSchema: () => za,
	ModuleConfig_CannedMessageConfig_InputEventChar: () => Ba,
	ModuleConfig_CannedMessageConfig_InputEventCharSchema: () => Va,
	ModuleConfig_DetectionSensorConfigSchema: () => Ca,
	ModuleConfig_DetectionSensorConfig_TriggerType: () => wa,
	ModuleConfig_DetectionSensorConfig_TriggerTypeSchema: () => Ta,
	ModuleConfig_ExternalNotificationConfigSchema: () => Fa,
	ModuleConfig_MQTTConfigSchema: () => ya,
	ModuleConfig_MapReportSettingsSchema: () => ba,
	ModuleConfig_NeighborInfoConfigSchema: () => Sa,
	ModuleConfig_PaxcounterConfigSchema: () => ka,
	ModuleConfig_RangeTestConfigSchema: () => La,
	ModuleConfig_RemoteHardwareConfigSchema: () => xa,
	ModuleConfig_SerialConfigSchema: () => Aa,
	ModuleConfig_SerialConfig_Serial_Baud: () => ja,
	ModuleConfig_SerialConfig_Serial_BaudSchema: () => Ma,
	ModuleConfig_SerialConfig_Serial_Mode: () => Na,
	ModuleConfig_SerialConfig_Serial_ModeSchema: () => Pa,
	ModuleConfig_StoreForwardConfigSchema: () => Ia,
	ModuleConfig_TelemetryConfigSchema: () => Ra,
	RemoteHardwarePinSchema: () => Ua,
	RemoteHardwarePinType: () => Wa,
	RemoteHardwarePinTypeSchema: () => Ga,
	file_module_config: () => w
}), w = /* @__PURE__ */ x("ChNtb2R1bGVfY29uZmlnLnByb3RvEgptZXNodGFzdGljIuMlCgxNb2R1bGVDb25maWcSMwoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWdIABI3CgZzZXJpYWwYAiABKAsyJS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWdIABJUChVleHRlcm5hbF9ub3RpZmljYXRpb24YAyABKAsyMy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5FeHRlcm5hbE5vdGlmaWNhdGlvbkNvbmZpZ0gAEkQKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWdIABI+CgpyYW5nZV90ZXN0GAUgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmFuZ2VUZXN0Q29uZmlnSAASPQoJdGVsZW1ldHJ5GAYgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuVGVsZW1ldHJ5Q29uZmlnSAASRgoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnSAASNQoFYXVkaW8YCCABKAsyJC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BdWRpb0NvbmZpZ0gAEkgKD3JlbW90ZV9oYXJkd2FyZRgJIAEoCzItLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJlbW90ZUhhcmR3YXJlQ29uZmlnSAASRAoNbmVpZ2hib3JfaW5mbxgKIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZ0gAEkoKEGFtYmllbnRfbGlnaHRpbmcYCyABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BbWJpZW50TGlnaHRpbmdDb25maWdIABJKChBkZXRlY3Rpb25fc2Vuc29yGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuRGV0ZWN0aW9uU2Vuc29yQ29uZmlnSAASPwoKcGF4Y291bnRlchgNIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWdIABqwAgoKTVFUVENvbmZpZxIPCgdlbmFibGVkGAEgASgIEg8KB2FkZHJlc3MYAiABKAkSEAoIdXNlcm5hbWUYAyABKAkSEAoIcGFzc3dvcmQYBCABKAkSGgoSZW5jcnlwdGlvbl9lbmFibGVkGAUgASgIEhQKDGpzb25fZW5hYmxlZBgGIAEoCBITCgt0bHNfZW5hYmxlZBgHIAEoCBIMCgRyb290GAggASgJEh8KF3Byb3h5X3RvX2NsaWVudF9lbmFibGVkGAkgASgIEh0KFW1hcF9yZXBvcnRpbmdfZW5hYmxlZBgKIAEoCBJHChNtYXBfcmVwb3J0X3NldHRpbmdzGAsgASgLMioubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuTWFwUmVwb3J0U2V0dGluZ3MabgoRTWFwUmVwb3J0U2V0dGluZ3MSHQoVcHVibGlzaF9pbnRlcnZhbF9zZWNzGAEgASgNEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgCIAEoDRIeChZzaG91bGRfcmVwb3J0X2xvY2F0aW9uGAMgASgIGoIBChRSZW1vdGVIYXJkd2FyZUNvbmZpZxIPCgdlbmFibGVkGAEgASgIEiIKGmFsbG93X3VuZGVmaW5lZF9waW5fYWNjZXNzGAIgASgIEjUKDmF2YWlsYWJsZV9waW5zGAMgAygLMh0ubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpbhpaChJOZWlnaGJvckluZm9Db25maWcSDwoHZW5hYmxlZBgBIAEoCBIXCg91cGRhdGVfaW50ZXJ2YWwYAiABKA0SGgoSdHJhbnNtaXRfb3Zlcl9sb3JhGAMgASgIGpcDChVEZXRlY3Rpb25TZW5zb3JDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIeChZtaW5pbXVtX2Jyb2FkY2FzdF9zZWNzGAIgASgNEhwKFHN0YXRlX2Jyb2FkY2FzdF9zZWNzGAMgASgNEhEKCXNlbmRfYmVsbBgEIAEoCBIMCgRuYW1lGAUgASgJEhMKC21vbml0b3JfcGluGAYgASgNEloKFmRldGVjdGlvbl90cmlnZ2VyX3R5cGUYByABKA4yOi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcuVHJpZ2dlclR5cGUSEgoKdXNlX3B1bGx1cBgIIAEoCCKIAQoLVHJpZ2dlclR5cGUSDQoJTE9HSUNfTE9XEAASDgoKTE9HSUNfSElHSBABEhAKDEZBTExJTkdfRURHRRACEg8KC1JJU0lOR19FREdFEAMSGgoWRUlUSEVSX0VER0VfQUNUSVZFX0xPVxAEEhsKF0VJVEhFUl9FREdFX0FDVElWRV9ISUdIEAUa5AIKC0F1ZGlvQ29uZmlnEhYKDmNvZGVjMl9lbmFibGVkGAEgASgIEg8KB3B0dF9waW4YAiABKA0SQAoHYml0cmF0ZRgDIAEoDjIvLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkF1ZGlvQ29uZmlnLkF1ZGlvX0JhdWQSDgoGaTJzX3dzGAQgASgNEg4KBmkyc19zZBgFIAEoDRIPCgdpMnNfZGluGAYgASgNEg8KB2kyc19zY2sYByABKA0ipwEKCkF1ZGlvX0JhdWQSEgoOQ09ERUMyX0RFRkFVTFQQABIPCgtDT0RFQzJfMzIwMBABEg8KC0NPREVDMl8yNDAwEAISDwoLQ09ERUMyXzE2MDAQAxIPCgtDT0RFQzJfMTQwMBAEEg8KC0NPREVDMl8xMzAwEAUSDwoLQ09ERUMyXzEyMDAQBhIOCgpDT0RFQzJfNzAwEAcSDwoLQ09ERUMyXzcwMEIQCBp2ChBQYXhjb3VudGVyQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSIgoacGF4Y291bnRlcl91cGRhdGVfaW50ZXJ2YWwYAiABKA0SFgoOd2lmaV90aHJlc2hvbGQYAyABKAUSFQoNYmxlX3RocmVzaG9sZBgEIAEoBRr9BAoMU2VyaWFsQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSDAoEZWNobxgCIAEoCBILCgNyeGQYAyABKA0SCwoDdHhkGAQgASgNEj8KBGJhdWQYBSABKA4yMS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWcuU2VyaWFsX0JhdWQSDwoHdGltZW91dBgGIAEoDRI/CgRtb2RlGAcgASgOMjEubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnLlNlcmlhbF9Nb2RlEiQKHG92ZXJyaWRlX2NvbnNvbGVfc2VyaWFsX3BvcnQYCCABKAgiigIKC1NlcmlhbF9CYXVkEhAKDEJBVURfREVGQVVMVBAAEgwKCEJBVURfMTEwEAESDAoIQkFVRF8zMDAQAhIMCghCQVVEXzYwMBADEg0KCUJBVURfMTIwMBAEEg0KCUJBVURfMjQwMBAFEg0KCUJBVURfNDgwMBAGEg0KCUJBVURfOTYwMBAHEg4KCkJBVURfMTkyMDAQCBIOCgpCQVVEXzM4NDAwEAkSDgoKQkFVRF81NzYwMBAKEg8KC0JBVURfMTE1MjAwEAsSDwoLQkFVRF8yMzA0MDAQDBIPCgtCQVVEXzQ2MDgwMBANEg8KC0JBVURfNTc2MDAwEA4SDwoLQkFVRF85MjE2MDAQDyJuCgtTZXJpYWxfTW9kZRILCgdERUZBVUxUEAASCgoGU0lNUExFEAESCQoFUFJPVE8QAhILCgdURVhUTVNHEAMSCAoETk1FQRAEEgsKB0NBTFRPUE8QBRIICgRXUzg1EAYSDQoJVkVfRElSRUNUEAca6QIKGkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSEQoJb3V0cHV0X21zGAIgASgNEg4KBm91dHB1dBgDIAEoDRIUCgxvdXRwdXRfdmlicmEYCCABKA0SFQoNb3V0cHV0X2J1enplchgJIAEoDRIOCgZhY3RpdmUYBCABKAgSFQoNYWxlcnRfbWVzc2FnZRgFIAEoCBIbChNhbGVydF9tZXNzYWdlX3ZpYnJhGAogASgIEhwKFGFsZXJ0X21lc3NhZ2VfYnV6emVyGAsgASgIEhIKCmFsZXJ0X2JlbGwYBiABKAgSGAoQYWxlcnRfYmVsbF92aWJyYRgMIAEoCBIZChFhbGVydF9iZWxsX2J1enplchgNIAEoCBIPCgd1c2VfcHdtGAcgASgIEhMKC25hZ190aW1lb3V0GA4gASgNEhkKEXVzZV9pMnNfYXNfYnV6emVyGA8gASgIGpcBChJTdG9yZUZvcndhcmRDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIRCgloZWFydGJlYXQYAiABKAgSDwoHcmVjb3JkcxgDIAEoDRIaChJoaXN0b3J5X3JldHVybl9tYXgYBCABKA0SHQoVaGlzdG9yeV9yZXR1cm5fd2luZG93GAUgASgNEhEKCWlzX3NlcnZlchgGIAEoCBpACg9SYW5nZVRlc3RDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIOCgZzZW5kZXIYAiABKA0SDAoEc2F2ZRgDIAEoCBrJAwoPVGVsZW1ldHJ5Q29uZmlnEh4KFmRldmljZV91cGRhdGVfaW50ZXJ2YWwYASABKA0SIwobZW52aXJvbm1lbnRfdXBkYXRlX2ludGVydmFsGAIgASgNEicKH2Vudmlyb25tZW50X21lYXN1cmVtZW50X2VuYWJsZWQYAyABKAgSIgoaZW52aXJvbm1lbnRfc2NyZWVuX2VuYWJsZWQYBCABKAgSJgoeZW52aXJvbm1lbnRfZGlzcGxheV9mYWhyZW5oZWl0GAUgASgIEhsKE2Fpcl9xdWFsaXR5X2VuYWJsZWQYBiABKAgSHAoUYWlyX3F1YWxpdHlfaW50ZXJ2YWwYByABKA0SIQoZcG93ZXJfbWVhc3VyZW1lbnRfZW5hYmxlZBgIIAEoCBIdChVwb3dlcl91cGRhdGVfaW50ZXJ2YWwYCSABKA0SHAoUcG93ZXJfc2NyZWVuX2VuYWJsZWQYCiABKAgSIgoaaGVhbHRoX21lYXN1cmVtZW50X2VuYWJsZWQYCyABKAgSHgoWaGVhbHRoX3VwZGF0ZV9pbnRlcnZhbBgMIAEoDRIdChVoZWFsdGhfc2NyZWVuX2VuYWJsZWQYDSABKAga1gQKE0Nhbm5lZE1lc3NhZ2VDb25maWcSFwoPcm90YXJ5MV9lbmFibGVkGAEgASgIEhkKEWlucHV0YnJva2VyX3Bpbl9hGAIgASgNEhkKEWlucHV0YnJva2VyX3Bpbl9iGAMgASgNEh0KFWlucHV0YnJva2VyX3Bpbl9wcmVzcxgEIAEoDRJZChRpbnB1dGJyb2tlcl9ldmVudF9jdxgFIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISWgoVaW5wdXRicm9rZXJfZXZlbnRfY2N3GAYgASgOMjsubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQ2FubmVkTWVzc2FnZUNvbmZpZy5JbnB1dEV2ZW50Q2hhchJcChdpbnB1dGJyb2tlcl9ldmVudF9wcmVzcxgHIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISFwoPdXBkb3duMV9lbmFibGVkGAggASgIEg8KB2VuYWJsZWQYCSABKAgSGgoSYWxsb3dfaW5wdXRfc291cmNlGAogASgJEhEKCXNlbmRfYmVsbBgLIAEoCCJjCg5JbnB1dEV2ZW50Q2hhchIICgROT05FEAASBgoCVVAQERIICgRET1dOEBISCAoETEVGVBATEgkKBVJJR0hUEBQSCgoGU0VMRUNUEAoSCAoEQkFDSxAbEgoKBkNBTkNFTBAYGmUKFUFtYmllbnRMaWdodGluZ0NvbmZpZxIRCglsZWRfc3RhdGUYASABKAgSDwoHY3VycmVudBgCIAEoDRILCgNyZWQYAyABKA0SDQoFZ3JlZW4YBCABKA0SDAoEYmx1ZRgFIAEoDUIRCg9wYXlsb2FkX3ZhcmlhbnQiZAoRUmVtb3RlSGFyZHdhcmVQaW4SEAoIZ3Bpb19waW4YASABKA0SDAoEbmFtZRgCIAEoCRIvCgR0eXBlGAMgASgOMiEubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpblR5cGUqSQoVUmVtb3RlSGFyZHdhcmVQaW5UeXBlEgsKB1VOS05PV04QABIQCgxESUdJVEFMX1JFQUQQARIRCg1ESUdJVEFMX1dSSVRFEAJCZwoTY29tLmdlZWtzdmlsbGUubWVzaEISTW9kdWxlQ29uZmlnUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), va = /* @__PURE__ */ S(w, 0), ya = /* @__PURE__ */ S(w, 0, 0), ba = /* @__PURE__ */ S(w, 0, 1), xa = /* @__PURE__ */ S(w, 0, 2), Sa = /* @__PURE__ */ S(w, 0, 3), Ca = /* @__PURE__ */ S(w, 0, 4), wa = /* @__PURE__ */ function(e) {
	return e[e.LOGIC_LOW = 0] = "LOGIC_LOW", e[e.LOGIC_HIGH = 1] = "LOGIC_HIGH", e[e.FALLING_EDGE = 2] = "FALLING_EDGE", e[e.RISING_EDGE = 3] = "RISING_EDGE", e[e.EITHER_EDGE_ACTIVE_LOW = 4] = "EITHER_EDGE_ACTIVE_LOW", e[e.EITHER_EDGE_ACTIVE_HIGH = 5] = "EITHER_EDGE_ACTIVE_HIGH", e;
}({}), Ta = /* @__PURE__ */ b(w, 0, 4, 0), Ea = /* @__PURE__ */ S(w, 0, 5), Da = /* @__PURE__ */ function(e) {
	return e[e.CODEC2_DEFAULT = 0] = "CODEC2_DEFAULT", e[e.CODEC2_3200 = 1] = "CODEC2_3200", e[e.CODEC2_2400 = 2] = "CODEC2_2400", e[e.CODEC2_1600 = 3] = "CODEC2_1600", e[e.CODEC2_1400 = 4] = "CODEC2_1400", e[e.CODEC2_1300 = 5] = "CODEC2_1300", e[e.CODEC2_1200 = 6] = "CODEC2_1200", e[e.CODEC2_700 = 7] = "CODEC2_700", e[e.CODEC2_700B = 8] = "CODEC2_700B", e;
}({}), Oa = /* @__PURE__ */ b(w, 0, 5, 0), ka = /* @__PURE__ */ S(w, 0, 6), Aa = /* @__PURE__ */ S(w, 0, 7), ja = /* @__PURE__ */ function(e) {
	return e[e.BAUD_DEFAULT = 0] = "BAUD_DEFAULT", e[e.BAUD_110 = 1] = "BAUD_110", e[e.BAUD_300 = 2] = "BAUD_300", e[e.BAUD_600 = 3] = "BAUD_600", e[e.BAUD_1200 = 4] = "BAUD_1200", e[e.BAUD_2400 = 5] = "BAUD_2400", e[e.BAUD_4800 = 6] = "BAUD_4800", e[e.BAUD_9600 = 7] = "BAUD_9600", e[e.BAUD_19200 = 8] = "BAUD_19200", e[e.BAUD_38400 = 9] = "BAUD_38400", e[e.BAUD_57600 = 10] = "BAUD_57600", e[e.BAUD_115200 = 11] = "BAUD_115200", e[e.BAUD_230400 = 12] = "BAUD_230400", e[e.BAUD_460800 = 13] = "BAUD_460800", e[e.BAUD_576000 = 14] = "BAUD_576000", e[e.BAUD_921600 = 15] = "BAUD_921600", e;
}({}), Ma = /* @__PURE__ */ b(w, 0, 7, 0), Na = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.SIMPLE = 1] = "SIMPLE", e[e.PROTO = 2] = "PROTO", e[e.TEXTMSG = 3] = "TEXTMSG", e[e.NMEA = 4] = "NMEA", e[e.CALTOPO = 5] = "CALTOPO", e[e.WS85 = 6] = "WS85", e[e.VE_DIRECT = 7] = "VE_DIRECT", e;
}({}), Pa = /* @__PURE__ */ b(w, 0, 7, 1), Fa = /* @__PURE__ */ S(w, 0, 8), Ia = /* @__PURE__ */ S(w, 0, 9), La = /* @__PURE__ */ S(w, 0, 10), Ra = /* @__PURE__ */ S(w, 0, 11), za = /* @__PURE__ */ S(w, 0, 12), Ba = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.UP = 17] = "UP", e[e.DOWN = 18] = "DOWN", e[e.LEFT = 19] = "LEFT", e[e.RIGHT = 20] = "RIGHT", e[e.SELECT = 10] = "SELECT", e[e.BACK = 27] = "BACK", e[e.CANCEL = 24] = "CANCEL", e;
}({}), Va = /* @__PURE__ */ b(w, 0, 12, 0), Ha = /* @__PURE__ */ S(w, 0, 13), Ua = /* @__PURE__ */ S(w, 1), Wa = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN = 0] = "UNKNOWN", e[e.DIGITAL_READ = 1] = "DIGITAL_READ", e[e.DIGITAL_WRITE = 2] = "DIGITAL_WRITE", e;
}({}), Ga = /* @__PURE__ */ b(w, 0), T = m({
	PortNum: () => qa,
	PortNumSchema: () => Ja,
	file_portnums: () => Ka
}), Ka = /* @__PURE__ */ x("Cg5wb3J0bnVtcy5wcm90bxIKbWVzaHRhc3RpYyrlBAoHUG9ydE51bRIPCgtVTktOT1dOX0FQUBAAEhQKEFRFWFRfTUVTU0FHRV9BUFAQARIXChNSRU1PVEVfSEFSRFdBUkVfQVBQEAISEAoMUE9TSVRJT05fQVBQEAMSEAoMTk9ERUlORk9fQVBQEAQSDwoLUk9VVElOR19BUFAQBRINCglBRE1JTl9BUFAQBhIfChtURVhUX01FU1NBR0VfQ09NUFJFU1NFRF9BUFAQBxIQCgxXQVlQT0lOVF9BUFAQCBINCglBVURJT19BUFAQCRIYChRERVRFQ1RJT05fU0VOU09SX0FQUBAKEg0KCUFMRVJUX0FQUBALEhgKFEtFWV9WRVJJRklDQVRJT05fQVBQEAwSDQoJUkVQTFlfQVBQECASEQoNSVBfVFVOTkVMX0FQUBAhEhIKDlBBWENPVU5URVJfQVBQECISDgoKU0VSSUFMX0FQUBBAEhUKEVNUT1JFX0ZPUldBUkRfQVBQEEESEgoOUkFOR0VfVEVTVF9BUFAQQhIRCg1URUxFTUVUUllfQVBQEEMSCwoHWlBTX0FQUBBEEhEKDVNJTVVMQVRPUl9BUFAQRRISCg5UUkFDRVJPVVRFX0FQUBBGEhQKEE5FSUdIQk9SSU5GT19BUFAQRxIPCgtBVEFLX1BMVUdJThBIEhIKDk1BUF9SRVBPUlRfQVBQEEkSEwoPUE9XRVJTVFJFU1NfQVBQEEoSGAoUUkVUSUNVTFVNX1RVTk5FTF9BUFAQTBIQCgtQUklWQVRFX0FQUBCAAhITCg5BVEFLX0ZPUldBUkRFUhCBAhIICgNNQVgQ/wNCXQoTY29tLmdlZWtzdmlsbGUubWVzaEIIUG9ydG51bXNaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), qa = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN_APP = 0] = "UNKNOWN_APP", e[e.TEXT_MESSAGE_APP = 1] = "TEXT_MESSAGE_APP", e[e.REMOTE_HARDWARE_APP = 2] = "REMOTE_HARDWARE_APP", e[e.POSITION_APP = 3] = "POSITION_APP", e[e.NODEINFO_APP = 4] = "NODEINFO_APP", e[e.ROUTING_APP = 5] = "ROUTING_APP", e[e.ADMIN_APP = 6] = "ADMIN_APP", e[e.TEXT_MESSAGE_COMPRESSED_APP = 7] = "TEXT_MESSAGE_COMPRESSED_APP", e[e.WAYPOINT_APP = 8] = "WAYPOINT_APP", e[e.AUDIO_APP = 9] = "AUDIO_APP", e[e.DETECTION_SENSOR_APP = 10] = "DETECTION_SENSOR_APP", e[e.ALERT_APP = 11] = "ALERT_APP", e[e.KEY_VERIFICATION_APP = 12] = "KEY_VERIFICATION_APP", e[e.REPLY_APP = 32] = "REPLY_APP", e[e.IP_TUNNEL_APP = 33] = "IP_TUNNEL_APP", e[e.PAXCOUNTER_APP = 34] = "PAXCOUNTER_APP", e[e.SERIAL_APP = 64] = "SERIAL_APP", e[e.STORE_FORWARD_APP = 65] = "STORE_FORWARD_APP", e[e.RANGE_TEST_APP = 66] = "RANGE_TEST_APP", e[e.TELEMETRY_APP = 67] = "TELEMETRY_APP", e[e.ZPS_APP = 68] = "ZPS_APP", e[e.SIMULATOR_APP = 69] = "SIMULATOR_APP", e[e.TRACEROUTE_APP = 70] = "TRACEROUTE_APP", e[e.NEIGHBORINFO_APP = 71] = "NEIGHBORINFO_APP", e[e.ATAK_PLUGIN = 72] = "ATAK_PLUGIN", e[e.MAP_REPORT_APP = 73] = "MAP_REPORT_APP", e[e.POWERSTRESS_APP = 74] = "POWERSTRESS_APP", e[e.RETICULUM_TUNNEL_APP = 76] = "RETICULUM_TUNNEL_APP", e[e.PRIVATE_APP = 256] = "PRIVATE_APP", e[e.ATAK_FORWARDER = 257] = "ATAK_FORWARDER", e[e.MAX = 511] = "MAX", e;
}({}), Ja = /* @__PURE__ */ b(Ka, 0), Ya = m({
	AirQualityMetricsSchema: () => eo,
	DeviceMetricsSchema: () => Za,
	EnvironmentMetricsSchema: () => Qa,
	HealthMetricsSchema: () => no,
	HostMetricsSchema: () => ro,
	LocalStatsSchema: () => to,
	Nau7802ConfigSchema: () => ao,
	PowerMetricsSchema: () => $a,
	TelemetrySchema: () => io,
	TelemetrySensorType: () => oo,
	TelemetrySensorTypeSchema: () => so,
	file_telemetry: () => Xa
}), Xa = /* @__PURE__ */ x("Cg90ZWxlbWV0cnkucHJvdG8SCm1lc2h0YXN0aWMi8wEKDURldmljZU1ldHJpY3MSGgoNYmF0dGVyeV9sZXZlbBgBIAEoDUgAiAEBEhQKB3ZvbHRhZ2UYAiABKAJIAYgBARIgChNjaGFubmVsX3V0aWxpemF0aW9uGAMgASgCSAKIAQESGAoLYWlyX3V0aWxfdHgYBCABKAJIA4gBARIbCg51cHRpbWVfc2Vjb25kcxgFIAEoDUgEiAEBQhAKDl9iYXR0ZXJ5X2xldmVsQgoKCF92b2x0YWdlQhYKFF9jaGFubmVsX3V0aWxpemF0aW9uQg4KDF9haXJfdXRpbF90eEIRCg9fdXB0aW1lX3NlY29uZHMiggcKEkVudmlyb25tZW50TWV0cmljcxIYCgt0ZW1wZXJhdHVyZRgBIAEoAkgAiAEBEh4KEXJlbGF0aXZlX2h1bWlkaXR5GAIgASgCSAGIAQESIAoTYmFyb21ldHJpY19wcmVzc3VyZRgDIAEoAkgCiAEBEhsKDmdhc19yZXNpc3RhbmNlGAQgASgCSAOIAQESFAoHdm9sdGFnZRgFIAEoAkgEiAEBEhQKB2N1cnJlbnQYBiABKAJIBYgBARIQCgNpYXEYByABKA1IBogBARIVCghkaXN0YW5jZRgIIAEoAkgHiAEBEhAKA2x1eBgJIAEoAkgIiAEBEhYKCXdoaXRlX2x1eBgKIAEoAkgJiAEBEhMKBmlyX2x1eBgLIAEoAkgKiAEBEhMKBnV2X2x1eBgMIAEoAkgLiAEBEhsKDndpbmRfZGlyZWN0aW9uGA0gASgNSAyIAQESFwoKd2luZF9zcGVlZBgOIAEoAkgNiAEBEhMKBndlaWdodBgPIAEoAkgOiAEBEhYKCXdpbmRfZ3VzdBgQIAEoAkgPiAEBEhYKCXdpbmRfbHVsbBgRIAEoAkgQiAEBEhYKCXJhZGlhdGlvbhgSIAEoAkgRiAEBEhgKC3JhaW5mYWxsXzFoGBMgASgCSBKIAQESGQoMcmFpbmZhbGxfMjRoGBQgASgCSBOIAQESGgoNc29pbF9tb2lzdHVyZRgVIAEoDUgUiAEBEh0KEHNvaWxfdGVtcGVyYXR1cmUYFiABKAJIFYgBAUIOCgxfdGVtcGVyYXR1cmVCFAoSX3JlbGF0aXZlX2h1bWlkaXR5QhYKFF9iYXJvbWV0cmljX3ByZXNzdXJlQhEKD19nYXNfcmVzaXN0YW5jZUIKCghfdm9sdGFnZUIKCghfY3VycmVudEIGCgRfaWFxQgsKCV9kaXN0YW5jZUIGCgRfbHV4QgwKCl93aGl0ZV9sdXhCCQoHX2lyX2x1eEIJCgdfdXZfbHV4QhEKD193aW5kX2RpcmVjdGlvbkINCgtfd2luZF9zcGVlZEIJCgdfd2VpZ2h0QgwKCl93aW5kX2d1c3RCDAoKX3dpbmRfbHVsbEIMCgpfcmFkaWF0aW9uQg4KDF9yYWluZmFsbF8xaEIPCg1fcmFpbmZhbGxfMjRoQhAKDl9zb2lsX21vaXN0dXJlQhMKEV9zb2lsX3RlbXBlcmF0dXJlIooCCgxQb3dlck1ldHJpY3MSGAoLY2gxX3ZvbHRhZ2UYASABKAJIAIgBARIYCgtjaDFfY3VycmVudBgCIAEoAkgBiAEBEhgKC2NoMl92b2x0YWdlGAMgASgCSAKIAQESGAoLY2gyX2N1cnJlbnQYBCABKAJIA4gBARIYCgtjaDNfdm9sdGFnZRgFIAEoAkgEiAEBEhgKC2NoM19jdXJyZW50GAYgASgCSAWIAQFCDgoMX2NoMV92b2x0YWdlQg4KDF9jaDFfY3VycmVudEIOCgxfY2gyX3ZvbHRhZ2VCDgoMX2NoMl9jdXJyZW50Qg4KDF9jaDNfdm9sdGFnZUIOCgxfY2gzX2N1cnJlbnQihQUKEUFpclF1YWxpdHlNZXRyaWNzEhoKDXBtMTBfc3RhbmRhcmQYASABKA1IAIgBARIaCg1wbTI1X3N0YW5kYXJkGAIgASgNSAGIAQESGwoOcG0xMDBfc3RhbmRhcmQYAyABKA1IAogBARIfChJwbTEwX2Vudmlyb25tZW50YWwYBCABKA1IA4gBARIfChJwbTI1X2Vudmlyb25tZW50YWwYBSABKA1IBIgBARIgChNwbTEwMF9lbnZpcm9ubWVudGFsGAYgASgNSAWIAQESGwoOcGFydGljbGVzXzAzdW0YByABKA1IBogBARIbCg5wYXJ0aWNsZXNfMDV1bRgIIAEoDUgHiAEBEhsKDnBhcnRpY2xlc18xMHVtGAkgASgNSAiIAQESGwoOcGFydGljbGVzXzI1dW0YCiABKA1ICYgBARIbCg5wYXJ0aWNsZXNfNTB1bRgLIAEoDUgKiAEBEhwKD3BhcnRpY2xlc18xMDB1bRgMIAEoDUgLiAEBEhAKA2NvMhgNIAEoDUgMiAEBQhAKDl9wbTEwX3N0YW5kYXJkQhAKDl9wbTI1X3N0YW5kYXJkQhEKD19wbTEwMF9zdGFuZGFyZEIVChNfcG0xMF9lbnZpcm9ubWVudGFsQhUKE19wbTI1X2Vudmlyb25tZW50YWxCFgoUX3BtMTAwX2Vudmlyb25tZW50YWxCEQoPX3BhcnRpY2xlc18wM3VtQhEKD19wYXJ0aWNsZXNfMDV1bUIRCg9fcGFydGljbGVzXzEwdW1CEQoPX3BhcnRpY2xlc18yNXVtQhEKD19wYXJ0aWNsZXNfNTB1bUISChBfcGFydGljbGVzXzEwMHVtQgYKBF9jbzIi0gIKCkxvY2FsU3RhdHMSFgoOdXB0aW1lX3NlY29uZHMYASABKA0SGwoTY2hhbm5lbF91dGlsaXphdGlvbhgCIAEoAhITCgthaXJfdXRpbF90eBgDIAEoAhIWCg5udW1fcGFja2V0c190eBgEIAEoDRIWCg5udW1fcGFja2V0c19yeBgFIAEoDRIaChJudW1fcGFja2V0c19yeF9iYWQYBiABKA0SGAoQbnVtX29ubGluZV9ub2RlcxgHIAEoDRIXCg9udW1fdG90YWxfbm9kZXMYCCABKA0SEwoLbnVtX3J4X2R1cGUYCSABKA0SFAoMbnVtX3R4X3JlbGF5GAogASgNEh0KFW51bV90eF9yZWxheV9jYW5jZWxlZBgLIAEoDRIYChBoZWFwX3RvdGFsX2J5dGVzGAwgASgNEhcKD2hlYXBfZnJlZV9ieXRlcxgNIAEoDSJ7Cg1IZWFsdGhNZXRyaWNzEhYKCWhlYXJ0X2JwbRgBIAEoDUgAiAEBEhEKBHNwTzIYAiABKA1IAYgBARIYCgt0ZW1wZXJhdHVyZRgDIAEoAkgCiAEBQgwKCl9oZWFydF9icG1CBwoFX3NwTzJCDgoMX3RlbXBlcmF0dXJlIpECCgtIb3N0TWV0cmljcxIWCg51cHRpbWVfc2Vjb25kcxgBIAEoDRIVCg1mcmVlbWVtX2J5dGVzGAIgASgEEhcKD2Rpc2tmcmVlMV9ieXRlcxgDIAEoBBIcCg9kaXNrZnJlZTJfYnl0ZXMYBCABKARIAIgBARIcCg9kaXNrZnJlZTNfYnl0ZXMYBSABKARIAYgBARINCgVsb2FkMRgGIAEoDRINCgVsb2FkNRgHIAEoDRIOCgZsb2FkMTUYCCABKA0SGAoLdXNlcl9zdHJpbmcYCSABKAlIAogBAUISChBfZGlza2ZyZWUyX2J5dGVzQhIKEF9kaXNrZnJlZTNfYnl0ZXNCDgoMX3VzZXJfc3RyaW5nIp4DCglUZWxlbWV0cnkSDAoEdGltZRgBIAEoBxIzCg5kZXZpY2VfbWV0cmljcxgCIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljc0gAEj0KE2Vudmlyb25tZW50X21ldHJpY3MYAyABKAsyHi5tZXNodGFzdGljLkVudmlyb25tZW50TWV0cmljc0gAEjwKE2Fpcl9xdWFsaXR5X21ldHJpY3MYBCABKAsyHS5tZXNodGFzdGljLkFpclF1YWxpdHlNZXRyaWNzSAASMQoNcG93ZXJfbWV0cmljcxgFIAEoCzIYLm1lc2h0YXN0aWMuUG93ZXJNZXRyaWNzSAASLQoLbG9jYWxfc3RhdHMYBiABKAsyFi5tZXNodGFzdGljLkxvY2FsU3RhdHNIABIzCg5oZWFsdGhfbWV0cmljcxgHIAEoCzIZLm1lc2h0YXN0aWMuSGVhbHRoTWV0cmljc0gAEi8KDGhvc3RfbWV0cmljcxgIIAEoCzIXLm1lc2h0YXN0aWMuSG9zdE1ldHJpY3NIAEIJCgd2YXJpYW50Ij4KDU5hdTc4MDJDb25maWcSEgoKemVyb09mZnNldBgBIAEoBRIZChFjYWxpYnJhdGlvbkZhY3RvchgCIAEoAiqsBAoTVGVsZW1ldHJ5U2Vuc29yVHlwZRIQCgxTRU5TT1JfVU5TRVQQABIKCgZCTUUyODAQARIKCgZCTUU2ODAQAhILCgdNQ1A5ODA4EAMSCgoGSU5BMjYwEAQSCgoGSU5BMjE5EAUSCgoGQk1QMjgwEAYSCQoFU0hUQzMQBxIJCgVMUFMyMhAIEgsKB1FNQzYzMTAQCRILCgdRTUk4NjU4EAoSDAoIUU1DNTg4M0wQCxIJCgVTSFQzMRAMEgwKCFBNU0EwMDNJEA0SCwoHSU5BMzIyMRAOEgoKBkJNUDA4NRAPEgwKCFJDV0w5NjIwEBASCQoFU0hUNFgQERIMCghWRU1MNzcwMBASEgwKCE1MWDkwNjMyEBMSCwoHT1BUMzAwMRAUEgwKCExUUjM5MFVWEBUSDgoKVFNMMjU5MTFGThAWEgkKBUFIVDEwEBcSEAoMREZST0JPVF9MQVJLEBgSCwoHTkFVNzgwMhAZEgoKBkJNUDNYWBAaEgwKCElDTTIwOTQ4EBsSDAoITUFYMTcwNDgQHBIRCg1DVVNUT01fU0VOU09SEB0SDAoITUFYMzAxMDIQHhIMCghNTFg5MDYxNBAfEgkKBVNDRDRYECASCwoHUkFEU0VOUxAhEgoKBklOQTIyNhAiEhAKDERGUk9CT1RfUkFJThAjEgoKBkRQUzMxMBAkEgwKCFJBSzEyMDM1ECUSDAoITUFYMTcyNjEQJhILCgdQQ1QyMDc1ECdCZAoTY29tLmdlZWtzdmlsbGUubWVzaEIPVGVsZW1ldHJ5UHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Za = /* @__PURE__ */ S(Xa, 0), Qa = /* @__PURE__ */ S(Xa, 1), $a = /* @__PURE__ */ S(Xa, 2), eo = /* @__PURE__ */ S(Xa, 3), to = /* @__PURE__ */ S(Xa, 4), no = /* @__PURE__ */ S(Xa, 5), ro = /* @__PURE__ */ S(Xa, 6), io = /* @__PURE__ */ S(Xa, 7), ao = /* @__PURE__ */ S(Xa, 8), oo = /* @__PURE__ */ function(e) {
	return e[e.SENSOR_UNSET = 0] = "SENSOR_UNSET", e[e.BME280 = 1] = "BME280", e[e.BME680 = 2] = "BME680", e[e.MCP9808 = 3] = "MCP9808", e[e.INA260 = 4] = "INA260", e[e.INA219 = 5] = "INA219", e[e.BMP280 = 6] = "BMP280", e[e.SHTC3 = 7] = "SHTC3", e[e.LPS22 = 8] = "LPS22", e[e.QMC6310 = 9] = "QMC6310", e[e.QMI8658 = 10] = "QMI8658", e[e.QMC5883L = 11] = "QMC5883L", e[e.SHT31 = 12] = "SHT31", e[e.PMSA003I = 13] = "PMSA003I", e[e.INA3221 = 14] = "INA3221", e[e.BMP085 = 15] = "BMP085", e[e.RCWL9620 = 16] = "RCWL9620", e[e.SHT4X = 17] = "SHT4X", e[e.VEML7700 = 18] = "VEML7700", e[e.MLX90632 = 19] = "MLX90632", e[e.OPT3001 = 20] = "OPT3001", e[e.LTR390UV = 21] = "LTR390UV", e[e.TSL25911FN = 22] = "TSL25911FN", e[e.AHT10 = 23] = "AHT10", e[e.DFROBOT_LARK = 24] = "DFROBOT_LARK", e[e.NAU7802 = 25] = "NAU7802", e[e.BMP3XX = 26] = "BMP3XX", e[e.ICM20948 = 27] = "ICM20948", e[e.MAX17048 = 28] = "MAX17048", e[e.CUSTOM_SENSOR = 29] = "CUSTOM_SENSOR", e[e.MAX30102 = 30] = "MAX30102", e[e.MLX90614 = 31] = "MLX90614", e[e.SCD4X = 32] = "SCD4X", e[e.RADSENS = 33] = "RADSENS", e[e.INA226 = 34] = "INA226", e[e.DFROBOT_RAIN = 35] = "DFROBOT_RAIN", e[e.DPS310 = 36] = "DPS310", e[e.RAK12035 = 37] = "RAK12035", e[e.MAX17261 = 38] = "MAX17261", e[e.PCT2075 = 39] = "PCT2075", e;
}({}), so = /* @__PURE__ */ b(Xa, 0), E = m({
	XModemSchema: () => lo,
	XModem_Control: () => uo,
	XModem_ControlSchema: () => fo,
	file_xmodem: () => co
}), co = /* @__PURE__ */ x("Cgx4bW9kZW0ucHJvdG8SCm1lc2h0YXN0aWMitgEKBlhNb2RlbRIrCgdjb250cm9sGAEgASgOMhoubWVzaHRhc3RpYy5YTW9kZW0uQ29udHJvbBILCgNzZXEYAiABKA0SDQoFY3JjMTYYAyABKA0SDgoGYnVmZmVyGAQgASgMIlMKB0NvbnRyb2wSBwoDTlVMEAASBwoDU09IEAESBwoDU1RYEAISBwoDRU9UEAQSBwoDQUNLEAYSBwoDTkFLEBUSBwoDQ0FOEBgSCQoFQ1RSTFoQGkJhChNjb20uZ2Vla3N2aWxsZS5tZXNoQgxYbW9kZW1Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), lo = /* @__PURE__ */ S(co, 0), uo = /* @__PURE__ */ function(e) {
	return e[e.NUL = 0] = "NUL", e[e.SOH = 1] = "SOH", e[e.STX = 2] = "STX", e[e.EOT = 4] = "EOT", e[e.ACK = 6] = "ACK", e[e.NAK = 21] = "NAK", e[e.CAN = 24] = "CAN", e[e.CTRLZ = 26] = "CTRLZ", e;
}({}), fo = /* @__PURE__ */ b(co, 0, 0), D = m({
	ChunkedPayloadResponseSchema: () => ts,
	ChunkedPayloadSchema: () => $o,
	ClientNotificationSchema: () => zo,
	CompressedSchema: () => qo,
	Constants: () => is,
	ConstantsSchema: () => as,
	CriticalErrorCode: () => os,
	CriticalErrorCodeSchema: () => ss,
	DataSchema: () => Co,
	DeviceMetadataSchema: () => Xo,
	DuplicatedPublicKeySchema: () => Uo,
	ExcludedModules: () => cs,
	ExcludedModulesSchema: () => ls,
	FileInfoSchema: () => Go,
	FromRadioSchema: () => Ro,
	HardwareModel: () => ns,
	HardwareModelSchema: () => rs,
	HeartbeatSchema: () => Zo,
	KeyVerificationFinalSchema: () => Ho,
	KeyVerificationNumberInformSchema: () => Bo,
	KeyVerificationNumberRequestSchema: () => Vo,
	KeyVerificationSchema: () => wo,
	LogRecordSchema: () => Po,
	LogRecord_Level: () => Fo,
	LogRecord_LevelSchema: () => Io,
	LowEntropyKeySchema: () => Wo,
	MeshPacketSchema: () => Do,
	MeshPacket_Delayed: () => Ao,
	MeshPacket_DelayedSchema: () => jo,
	MeshPacket_Priority: () => Oo,
	MeshPacket_PrioritySchema: () => ko,
	MqttClientProxyMessageSchema: () => Eo,
	MyNodeInfoSchema: () => No,
	NeighborInfoSchema: () => Jo,
	NeighborSchema: () => Yo,
	NodeInfoSchema: () => Mo,
	NodeRemoteHardwarePinSchema: () => Qo,
	PositionSchema: () => po,
	Position_AltSource: () => go,
	Position_AltSourceSchema: () => _o,
	Position_LocSource: () => mo,
	Position_LocSourceSchema: () => ho,
	QueueStatusSchema: () => Lo,
	RouteDiscoverySchema: () => yo,
	RoutingSchema: () => bo,
	Routing_Error: () => xo,
	Routing_ErrorSchema: () => So,
	ToRadioSchema: () => Ko,
	UserSchema: () => vo,
	WaypointSchema: () => To,
	file_mesh: () => O,
	resend_chunksSchema: () => es
}), O = /* @__PURE__ */ x("CgptZXNoLnByb3RvEgptZXNodGFzdGljIocHCghQb3NpdGlvbhIXCgpsYXRpdHVkZV9pGAEgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAiABKA9IAYgBARIVCghhbHRpdHVkZRgDIAEoBUgCiAEBEgwKBHRpbWUYBCABKAcSNwoPbG9jYXRpb25fc291cmNlGAUgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5Mb2NTb3VyY2USNwoPYWx0aXR1ZGVfc291cmNlGAYgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5BbHRTb3VyY2USEQoJdGltZXN0YW1wGAcgASgHEh8KF3RpbWVzdGFtcF9taWxsaXNfYWRqdXN0GAggASgFEhkKDGFsdGl0dWRlX2hhZRgJIAEoEUgDiAEBEigKG2FsdGl0dWRlX2dlb2lkYWxfc2VwYXJhdGlvbhgKIAEoEUgEiAEBEgwKBFBET1AYCyABKA0SDAoESERPUBgMIAEoDRIMCgRWRE9QGA0gASgNEhQKDGdwc19hY2N1cmFjeRgOIAEoDRIZCgxncm91bmRfc3BlZWQYDyABKA1IBYgBARIZCgxncm91bmRfdHJhY2sYECABKA1IBogBARITCgtmaXhfcXVhbGl0eRgRIAEoDRIQCghmaXhfdHlwZRgSIAEoDRIUCgxzYXRzX2luX3ZpZXcYEyABKA0SEQoJc2Vuc29yX2lkGBQgASgNEhMKC25leHRfdXBkYXRlGBUgASgNEhIKCnNlcV9udW1iZXIYFiABKA0SFgoOcHJlY2lzaW9uX2JpdHMYFyABKA0iTgoJTG9jU291cmNlEg0KCUxPQ19VTlNFVBAAEg4KCkxPQ19NQU5VQUwQARIQCgxMT0NfSU5URVJOQUwQAhIQCgxMT0NfRVhURVJOQUwQAyJiCglBbHRTb3VyY2USDQoJQUxUX1VOU0VUEAASDgoKQUxUX01BTlVBTBABEhAKDEFMVF9JTlRFUk5BTBACEhAKDEFMVF9FWFRFUk5BTBADEhIKDkFMVF9CQVJPTUVUUklDEARCDQoLX2xhdGl0dWRlX2lCDgoMX2xvbmdpdHVkZV9pQgsKCV9hbHRpdHVkZUIPCg1fYWx0aXR1ZGVfaGFlQh4KHF9hbHRpdHVkZV9nZW9pZGFsX3NlcGFyYXRpb25CDwoNX2dyb3VuZF9zcGVlZEIPCg1fZ3JvdW5kX3RyYWNrIooCCgRVc2VyEgoKAmlkGAEgASgJEhEKCWxvbmdfbmFtZRgCIAEoCRISCgpzaG9ydF9uYW1lGAMgASgJEhMKB21hY2FkZHIYBCABKAxCAhgBEisKCGh3X21vZGVsGAUgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhMKC2lzX2xpY2Vuc2VkGAYgASgIEjIKBHJvbGUYByABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRISCgpwdWJsaWNfa2V5GAggASgMEhwKD2lzX3VubWVzc2FnYWJsZRgJIAEoCEgAiAEBQhIKEF9pc191bm1lc3NhZ2FibGUiWgoOUm91dGVEaXNjb3ZlcnkSDQoFcm91dGUYASADKAcSEwoLc25yX3Rvd2FyZHMYAiADKAUSEgoKcm91dGVfYmFjaxgDIAMoBxIQCghzbnJfYmFjaxgEIAMoBSLiAwoHUm91dGluZxIzCg1yb3V0ZV9yZXF1ZXN0GAEgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKC3JvdXRlX3JlcGx5GAIgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKDGVycm9yX3JlYXNvbhgDIAEoDjIZLm1lc2h0YXN0aWMuUm91dGluZy5FcnJvckgAIrACCgVFcnJvchIICgROT05FEAASDAoITk9fUk9VVEUQARILCgdHT1RfTkFLEAISCwoHVElNRU9VVBADEhAKDE5PX0lOVEVSRkFDRRAEEhIKDk1BWF9SRVRSQU5TTUlUEAUSDgoKTk9fQ0hBTk5FTBAGEg0KCVRPT19MQVJHRRAHEg8KC05PX1JFU1BPTlNFEAgSFAoQRFVUWV9DWUNMRV9MSU1JVBAJEg8KC0JBRF9SRVFVRVNUECASEgoOTk9UX0FVVEhPUklaRUQQIRIOCgpQS0lfRkFJTEVEECISFgoSUEtJX1VOS05PV05fUFVCS0VZECMSGQoVQURNSU5fQkFEX1NFU1NJT05fS0VZECQSIQodQURNSU5fUFVCTElDX0tFWV9VTkFVVEhPUklaRUQQJUIJCgd2YXJpYW50IssBCgREYXRhEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDwoHcGF5bG9hZBgCIAEoDBIVCg13YW50X3Jlc3BvbnNlGAMgASgIEgwKBGRlc3QYBCABKAcSDgoGc291cmNlGAUgASgHEhIKCnJlcXVlc3RfaWQYBiABKAcSEAoIcmVwbHlfaWQYByABKAcSDQoFZW1vamkYCCABKAcSFQoIYml0ZmllbGQYCSABKA1IAIgBAUILCglfYml0ZmllbGQiPgoPS2V5VmVyaWZpY2F0aW9uEg0KBW5vbmNlGAEgASgEEg0KBWhhc2gxGAIgASgMEg0KBWhhc2gyGAMgASgMIrwBCghXYXlwb2ludBIKCgJpZBgBIAEoDRIXCgpsYXRpdHVkZV9pGAIgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAyABKA9IAYgBARIOCgZleHBpcmUYBCABKA0SEQoJbG9ja2VkX3RvGAUgASgNEgwKBG5hbWUYBiABKAkSEwoLZGVzY3JpcHRpb24YByABKAkSDAoEaWNvbhgIIAEoB0INCgtfbGF0aXR1ZGVfaUIOCgxfbG9uZ2l0dWRlX2kibAoWTXF0dENsaWVudFByb3h5TWVzc2FnZRINCgV0b3BpYxgBIAEoCRIOCgRkYXRhGAIgASgMSAASDgoEdGV4dBgDIAEoCUgAEhAKCHJldGFpbmVkGAQgASgIQhEKD3BheWxvYWRfdmFyaWFudCKbBQoKTWVzaFBhY2tldBIMCgRmcm9tGAEgASgHEgoKAnRvGAIgASgHEg8KB2NoYW5uZWwYAyABKA0SIwoHZGVjb2RlZBgEIAEoCzIQLm1lc2h0YXN0aWMuRGF0YUgAEhMKCWVuY3J5cHRlZBgFIAEoDEgAEgoKAmlkGAYgASgHEg8KB3J4X3RpbWUYByABKAcSDgoGcnhfc25yGAggASgCEhEKCWhvcF9saW1pdBgJIAEoDRIQCgh3YW50X2FjaxgKIAEoCBIxCghwcmlvcml0eRgLIAEoDjIfLm1lc2h0YXN0aWMuTWVzaFBhY2tldC5Qcmlvcml0eRIPCgdyeF9yc3NpGAwgASgFEjMKB2RlbGF5ZWQYDSABKA4yHi5tZXNodGFzdGljLk1lc2hQYWNrZXQuRGVsYXllZEICGAESEAoIdmlhX21xdHQYDiABKAgSEQoJaG9wX3N0YXJ0GA8gASgNEhIKCnB1YmxpY19rZXkYECABKAwSFQoNcGtpX2VuY3J5cHRlZBgRIAEoCBIQCghuZXh0X2hvcBgSIAEoDRISCgpyZWxheV9ub2RlGBMgASgNEhAKCHR4X2FmdGVyGBQgASgNIn4KCFByaW9yaXR5EgkKBVVOU0VUEAASBwoDTUlOEAESDgoKQkFDS0dST1VORBAKEgsKB0RFRkFVTFQQQBIMCghSRUxJQUJMRRBGEgwKCFJFU1BPTlNFEFASCAoESElHSBBkEgkKBUFMRVJUEG4SBwoDQUNLEHgSBwoDTUFYEH8iQgoHRGVsYXllZBIMCghOT19ERUxBWRAAEhUKEURFTEFZRURfQlJPQURDQVNUEAESEgoOREVMQVlFRF9ESVJFQ1QQAkIRCg9wYXlsb2FkX3ZhcmlhbnQixwIKCE5vZGVJbmZvEgsKA251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEiYKCHBvc2l0aW9uGAMgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbhILCgNzbnIYBCABKAISEgoKbGFzdF9oZWFyZBgFIAEoBxIxCg5kZXZpY2VfbWV0cmljcxgGIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljcxIPCgdjaGFubmVsGAcgASgNEhAKCHZpYV9tcXR0GAggASgIEhYKCWhvcHNfYXdheRgJIAEoDUgAiAEBEhMKC2lzX2Zhdm9yaXRlGAogASgIEhIKCmlzX2lnbm9yZWQYCyABKAgSIAoYaXNfa2V5X21hbnVhbGx5X3ZlcmlmaWVkGAwgASgIQgwKCl9ob3BzX2F3YXkidAoKTXlOb2RlSW5mbxITCgtteV9ub2RlX251bRgBIAEoDRIUCgxyZWJvb3RfY291bnQYCCABKA0SFwoPbWluX2FwcF92ZXJzaW9uGAsgASgNEhEKCWRldmljZV9pZBgMIAEoDBIPCgdwaW9fZW52GA0gASgJIsABCglMb2dSZWNvcmQSDwoHbWVzc2FnZRgBIAEoCRIMCgR0aW1lGAIgASgHEg4KBnNvdXJjZRgDIAEoCRIqCgVsZXZlbBgEIAEoDjIbLm1lc2h0YXN0aWMuTG9nUmVjb3JkLkxldmVsIlgKBUxldmVsEgkKBVVOU0VUEAASDAoIQ1JJVElDQUwQMhIJCgVFUlJPUhAoEgsKB1dBUk5JTkcQHhIICgRJTkZPEBQSCQoFREVCVUcQChIJCgVUUkFDRRAFIlAKC1F1ZXVlU3RhdHVzEgsKA3JlcxgBIAEoBRIMCgRmcmVlGAIgASgNEg4KBm1heGxlbhgDIAEoDRIWCg5tZXNoX3BhY2tldF9pZBgEIAEoDSL5BQoJRnJvbVJhZGlvEgoKAmlkGAEgASgNEigKBnBhY2tldBgCIAEoCzIWLm1lc2h0YXN0aWMuTWVzaFBhY2tldEgAEikKB215X2luZm8YAyABKAsyFi5tZXNodGFzdGljLk15Tm9kZUluZm9IABIpCglub2RlX2luZm8YBCABKAsyFC5tZXNodGFzdGljLk5vZGVJbmZvSAASJAoGY29uZmlnGAUgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABIrCgpsb2dfcmVjb3JkGAYgASgLMhUubWVzaHRhc3RpYy5Mb2dSZWNvcmRIABIcChJjb25maWdfY29tcGxldGVfaWQYByABKA1IABISCghyZWJvb3RlZBgIIAEoCEgAEjAKDG1vZHVsZUNvbmZpZxgJIAEoCzIYLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnSAASJgoHY2hhbm5lbBgKIAEoCzITLm1lc2h0YXN0aWMuQ2hhbm5lbEgAEi4KC3F1ZXVlU3RhdHVzGAsgASgLMhcubWVzaHRhc3RpYy5RdWV1ZVN0YXR1c0gAEioKDHhtb2RlbVBhY2tldBgMIAEoCzISLm1lc2h0YXN0aWMuWE1vZGVtSAASLgoIbWV0YWRhdGEYDSABKAsyGi5tZXNodGFzdGljLkRldmljZU1ldGFkYXRhSAASRAoWbXF0dENsaWVudFByb3h5TWVzc2FnZRgOIAEoCzIiLm1lc2h0YXN0aWMuTXF0dENsaWVudFByb3h5TWVzc2FnZUgAEigKCGZpbGVJbmZvGA8gASgLMhQubWVzaHRhc3RpYy5GaWxlSW5mb0gAEjwKEmNsaWVudE5vdGlmaWNhdGlvbhgQIAEoCzIeLm1lc2h0YXN0aWMuQ2xpZW50Tm90aWZpY2F0aW9uSAASNAoOZGV2aWNldWlDb25maWcYESABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSABCEQoPcGF5bG9hZF92YXJpYW50IvoDChJDbGllbnROb3RpZmljYXRpb24SFQoIcmVwbHlfaWQYASABKA1IAYgBARIMCgR0aW1lGAIgASgHEioKBWxldmVsGAMgASgOMhsubWVzaHRhc3RpYy5Mb2dSZWNvcmQuTGV2ZWwSDwoHbWVzc2FnZRgEIAEoCRJRCh5rZXlfdmVyaWZpY2F0aW9uX251bWJlcl9pbmZvcm0YCyABKAsyJy5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlckluZm9ybUgAElMKH2tleV92ZXJpZmljYXRpb25fbnVtYmVyX3JlcXVlc3QYDCABKAsyKC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlclJlcXVlc3RIABJCChZrZXlfdmVyaWZpY2F0aW9uX2ZpbmFsGA0gASgLMiAubWVzaHRhc3RpYy5LZXlWZXJpZmljYXRpb25GaW5hbEgAEkAKFWR1cGxpY2F0ZWRfcHVibGljX2tleRgOIAEoCzIfLm1lc2h0YXN0aWMuRHVwbGljYXRlZFB1YmxpY0tleUgAEjQKD2xvd19lbnRyb3B5X2tleRgPIAEoCzIZLm1lc2h0YXN0aWMuTG93RW50cm9weUtleUgAQhEKD3BheWxvYWRfdmFyaWFudEILCglfcmVwbHlfaWQiXgobS2V5VmVyaWZpY2F0aW9uTnVtYmVySW5mb3JtEg0KBW5vbmNlGAEgASgEEhcKD3JlbW90ZV9sb25nbmFtZRgCIAEoCRIXCg9zZWN1cml0eV9udW1iZXIYAyABKA0iRgocS2V5VmVyaWZpY2F0aW9uTnVtYmVyUmVxdWVzdBINCgVub25jZRgBIAEoBBIXCg9yZW1vdGVfbG9uZ25hbWUYAiABKAkicQoUS2V5VmVyaWZpY2F0aW9uRmluYWwSDQoFbm9uY2UYASABKAQSFwoPcmVtb3RlX2xvbmduYW1lGAIgASgJEhAKCGlzU2VuZGVyGAMgASgIEh8KF3ZlcmlmaWNhdGlvbl9jaGFyYWN0ZXJzGAQgASgJIhUKE0R1cGxpY2F0ZWRQdWJsaWNLZXkiDwoNTG93RW50cm9weUtleSIxCghGaWxlSW5mbxIRCglmaWxlX25hbWUYASABKAkSEgoKc2l6ZV9ieXRlcxgCIAEoDSKUAgoHVG9SYWRpbxIoCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXRIABIYCg53YW50X2NvbmZpZ19pZBgDIAEoDUgAEhQKCmRpc2Nvbm5lY3QYBCABKAhIABIqCgx4bW9kZW1QYWNrZXQYBSABKAsyEi5tZXNodGFzdGljLlhNb2RlbUgAEkQKFm1xdHRDbGllbnRQcm94eU1lc3NhZ2UYBiABKAsyIi5tZXNodGFzdGljLk1xdHRDbGllbnRQcm94eU1lc3NhZ2VIABIqCgloZWFydGJlYXQYByABKAsyFS5tZXNodGFzdGljLkhlYXJ0YmVhdEgAQhEKD3BheWxvYWRfdmFyaWFudCJACgpDb21wcmVzc2VkEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDAoEZGF0YRgCIAEoDCKHAQoMTmVpZ2hib3JJbmZvEg8KB25vZGVfaWQYASABKA0SFwoPbGFzdF9zZW50X2J5X2lkGAIgASgNEiQKHG5vZGVfYnJvYWRjYXN0X2ludGVydmFsX3NlY3MYAyABKA0SJwoJbmVpZ2hib3JzGAQgAygLMhQubWVzaHRhc3RpYy5OZWlnaGJvciJkCghOZWlnaGJvchIPCgdub2RlX2lkGAEgASgNEgsKA3NuchgCIAEoAhIUCgxsYXN0X3J4X3RpbWUYAyABKAcSJAocbm9kZV9icm9hZGNhc3RfaW50ZXJ2YWxfc2VjcxgEIAEoDSLXAgoORGV2aWNlTWV0YWRhdGESGAoQZmlybXdhcmVfdmVyc2lvbhgBIAEoCRIcChRkZXZpY2Vfc3RhdGVfdmVyc2lvbhgCIAEoDRITCgtjYW5TaHV0ZG93bhgDIAEoCBIPCgdoYXNXaWZpGAQgASgIEhQKDGhhc0JsdWV0b290aBgFIAEoCBITCgtoYXNFdGhlcm5ldBgGIAEoCBIyCgRyb2xlGAcgASgOMiQubWVzaHRhc3RpYy5Db25maWcuRGV2aWNlQ29uZmlnLlJvbGUSFgoOcG9zaXRpb25fZmxhZ3MYCCABKA0SKwoIaHdfbW9kZWwYCSABKA4yGS5tZXNodGFzdGljLkhhcmR3YXJlTW9kZWwSGQoRaGFzUmVtb3RlSGFyZHdhcmUYCiABKAgSDgoGaGFzUEtDGAsgASgIEhgKEGV4Y2x1ZGVkX21vZHVsZXMYDCABKA0iCwoJSGVhcnRiZWF0IlUKFU5vZGVSZW1vdGVIYXJkd2FyZVBpbhIQCghub2RlX251bRgBIAEoDRIqCgNwaW4YAiABKAsyHS5tZXNodGFzdGljLlJlbW90ZUhhcmR3YXJlUGluImUKDkNodW5rZWRQYXlsb2FkEhIKCnBheWxvYWRfaWQYASABKA0SEwoLY2h1bmtfY291bnQYAiABKA0SEwoLY2h1bmtfaW5kZXgYAyABKA0SFQoNcGF5bG9hZF9jaHVuaxgEIAEoDCIfCg1yZXNlbmRfY2h1bmtzEg4KBmNodW5rcxgBIAMoDSKqAQoWQ2h1bmtlZFBheWxvYWRSZXNwb25zZRISCgpwYXlsb2FkX2lkGAEgASgNEhoKEHJlcXVlc3RfdHJhbnNmZXIYAiABKAhIABIZCg9hY2NlcHRfdHJhbnNmZXIYAyABKAhIABIyCg1yZXNlbmRfY2h1bmtzGAQgASgLMhkubWVzaHRhc3RpYy5yZXNlbmRfY2h1bmtzSABCEQoPcGF5bG9hZF92YXJpYW50KvcPCg1IYXJkd2FyZU1vZGVsEgkKBVVOU0VUEAASDAoIVExPUkFfVjIQARIMCghUTE9SQV9WMRACEhIKDlRMT1JBX1YyXzFfMVA2EAMSCQoFVEJFQU0QBBIPCgtIRUxURUNfVjJfMBAFEg4KClRCRUFNX1YwUDcQBhIKCgZUX0VDSE8QBxIQCgxUTE9SQV9WMV8xUDMQCBILCgdSQUs0NjMxEAkSDwoLSEVMVEVDX1YyXzEQChINCglIRUxURUNfVjEQCxIYChRMSUxZR09fVEJFQU1fUzNfQ09SRRAMEgwKCFJBSzExMjAwEA0SCwoHTkFOT19HMRAOEhIKDlRMT1JBX1YyXzFfMVA4EA8SDwoLVExPUkFfVDNfUzMQEBIUChBOQU5PX0cxX0VYUExPUkVSEBESEQoNTkFOT19HMl9VTFRSQRASEg0KCUxPUkFfVFlQRRATEgsKB1dJUEhPTkUQFBIOCgpXSU9fV00xMTEwEBUSCwoHUkFLMjU2MBAWEhMKD0hFTFRFQ19IUlVfMzYwMRAXEhoKFkhFTFRFQ19XSVJFTEVTU19CUklER0UQGBIOCgpTVEFUSU9OX0cxEBkSDAoIUkFLMTEzMTAQGhIUChBTRU5TRUxPUkFfUlAyMDQwEBsSEAoMU0VOU0VMT1JBX1MzEBwSDQoJQ0FOQVJZT05FEB0SDwoLUlAyMDQwX0xPUkEQHhIOCgpTVEFUSU9OX0cyEB8SEQoNTE9SQV9SRUxBWV9WMRAgEg4KCk5SRjUyODQwREsQIRIHCgNQUFIQIhIPCgtHRU5JRUJMT0NLUxAjEhEKDU5SRjUyX1VOS05PV04QJBINCglQT1JURFVJTk8QJRIPCgtBTkRST0lEX1NJTRAmEgoKBkRJWV9WMRAnEhUKEU5SRjUyODQwX1BDQTEwMDU5ECgSCgoGRFJfREVWECkSCwoHTTVTVEFDSxAqEg0KCUhFTFRFQ19WMxArEhEKDUhFTFRFQ19XU0xfVjMQLBITCg9CRVRBRlBWXzI0MDBfVFgQLRIXChNCRVRBRlBWXzkwMF9OQU5PX1RYEC4SDAoIUlBJX1BJQ08QLxIbChdIRUxURUNfV0lSRUxFU1NfVFJBQ0tFUhAwEhkKFUhFTFRFQ19XSVJFTEVTU19QQVBFUhAxEgoKBlRfREVDSxAyEg4KClRfV0FUQ0hfUzMQMxIRCg1QSUNPTVBVVEVSX1MzEDQSDwoLSEVMVEVDX0hUNjIQNRISCg5FQllURV9FU1AzMl9TMxA2EhEKDUVTUDMyX1MzX1BJQ08QNxINCglDSEFUVEVSXzIQOBIeChpIRUxURUNfV0lSRUxFU1NfUEFQRVJfVjFfMBA5EiAKHEhFTFRFQ19XSVJFTEVTU19UUkFDS0VSX1YxXzAQOhILCgdVTlBIT05FEDsSDAoIVERfTE9SQUMQPBITCg9DREVCWVRFX0VPUkFfUzMQPRIPCgtUV0NfTUVTSF9WNBA+EhYKEk5SRjUyX1BST01JQ1JPX0RJWRA/Eh8KG1JBRElPTUFTVEVSXzkwMF9CQU5ESVRfTkFOTxBAEhwKGEhFTFRFQ19DQVBTVUxFX1NFTlNPUl9WMxBBEh0KGUhFTFRFQ19WSVNJT05fTUFTVEVSX1QxOTAQQhIdChlIRUxURUNfVklTSU9OX01BU1RFUl9FMjEzEEMSHQoZSEVMVEVDX1ZJU0lPTl9NQVNURVJfRTI5MBBEEhkKFUhFTFRFQ19NRVNIX05PREVfVDExNBBFEhYKElNFTlNFQ0FQX0lORElDQVRPUhBGEhMKD1RSQUNLRVJfVDEwMDBfRRBHEgsKB1JBSzMxNzIQSBIKCgZXSU9fRTUQSRIaChZSQURJT01BU1RFUl85MDBfQkFORElUEEoSEwoPTUUyNUxTMDFfNFkxMFREEEsSGAoUUlAyMDQwX0ZFQVRIRVJfUkZNOTUQTBIVChFNNVNUQUNLX0NPUkVCQVNJQxBNEhEKDU01U1RBQ0tfQ09SRTIQThINCglSUElfUElDTzIQTxISCg5NNVNUQUNLX0NPUkVTMxBQEhEKDVNFRUVEX1hJQU9fUzMQURILCgdNUzI0U0YxEFISDAoIVExPUkFfQzYQUxIPCgtXSVNNRVNIX1RBUBBUEg0KCVJPVVRBU1RJQxBVEgwKCE1FU0hfVEFCEFYSDAoITUVTSExJTksQVxISCg5YSUFPX05SRjUyX0tJVBBYEhAKDFRISU5LTk9ERV9NMRBZEhAKDFRISU5LTk9ERV9NMhBaEg8KC1RfRVRIX0VMSVRFEFsSFQoRSEVMVEVDX1NFTlNPUl9IVUIQXBIaChZSRVNFUlZFRF9GUklFRF9DSElDS0VOEF0SFgoSSEVMVEVDX01FU0hfUE9DS0VUEF4SFAoQU0VFRURfU09MQVJfTk9ERRBfEhgKFE5PTUFEU1RBUl9NRVRFT1JfUFJPEGASDQoJQ1JPV1BBTkVMEGESCwoHTElOS18zMhBiEhgKFFNFRUVEX1dJT19UUkFDS0VSX0wxEGMSHQoZU0VFRURfV0lPX1RSQUNLRVJfTDFfRUlOSxBkEhQKEFFXQU5UWl9USU5ZX0FSTVMQZRIOCgpUX0RFQ0tfUFJPEGYSEAoMVF9MT1JBX1BBR0VSEGcSHQoZR0FUNTYyX01FU0hfVFJJQUxfVFJBQ0tFUhBoEg8KClBSSVZBVEVfSFcQ/wEqLAoJQ29uc3RhbnRzEggKBFpFUk8QABIVChBEQVRBX1BBWUxPQURfTEVOEOkBKrQCChFDcml0aWNhbEVycm9yQ29kZRIICgROT05FEAASDwoLVFhfV0FUQ0hET0cQARIUChBTTEVFUF9FTlRFUl9XQUlUEAISDAoITk9fUkFESU8QAxIPCgtVTlNQRUNJRklFRBAEEhUKEVVCTE9YX1VOSVRfRkFJTEVEEAUSDQoJTk9fQVhQMTkyEAYSGQoVSU5WQUxJRF9SQURJT19TRVRUSU5HEAcSEwoPVFJBTlNNSVRfRkFJTEVEEAgSDAoIQlJPV05PVVQQCRISCg5TWDEyNjJfRkFJTFVSRRAKEhEKDVJBRElPX1NQSV9CVUcQCxIgChxGTEFTSF9DT1JSVVBUSU9OX1JFQ09WRVJBQkxFEAwSIgoeRkxBU0hfQ09SUlVQVElPTl9VTlJFQ09WRVJBQkxFEA0qgAMKD0V4Y2x1ZGVkTW9kdWxlcxIRCg1FWENMVURFRF9OT05FEAASDwoLTVFUVF9DT05GSUcQARIRCg1TRVJJQUxfQ09ORklHEAISEwoPRVhUTk9USUZfQ09ORklHEAQSFwoTU1RPUkVGT1JXQVJEX0NPTkZJRxAIEhQKEFJBTkdFVEVTVF9DT05GSUcQEBIUChBURUxFTUVUUllfQ09ORklHECASFAoQQ0FOTkVETVNHX0NPTkZJRxBAEhEKDEFVRElPX0NPTkZJRxCAARIaChVSRU1PVEVIQVJEV0FSRV9DT05GSUcQgAISGAoTTkVJR0hCT1JJTkZPX0NPTkZJRxCABBIbChZBTUJJRU5UTElHSFRJTkdfQ09ORklHEIAIEhsKFkRFVEVDVElPTlNFTlNPUl9DT05GSUcQgBASFgoRUEFYQ09VTlRFUl9DT05GSUcQgCASFQoQQkxVRVRPT1RIX0NPTkZJRxCAQBIUCg5ORVRXT1JLX0NPTkZJRxCAgAFCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTWVzaFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	mi,
	C,
	w,
	Ka,
	Xa,
	co,
	bi
]), po = /* @__PURE__ */ S(O, 0), mo = /* @__PURE__ */ function(e) {
	return e[e.LOC_UNSET = 0] = "LOC_UNSET", e[e.LOC_MANUAL = 1] = "LOC_MANUAL", e[e.LOC_INTERNAL = 2] = "LOC_INTERNAL", e[e.LOC_EXTERNAL = 3] = "LOC_EXTERNAL", e;
}({}), ho = /* @__PURE__ */ b(O, 0, 0), go = /* @__PURE__ */ function(e) {
	return e[e.ALT_UNSET = 0] = "ALT_UNSET", e[e.ALT_MANUAL = 1] = "ALT_MANUAL", e[e.ALT_INTERNAL = 2] = "ALT_INTERNAL", e[e.ALT_EXTERNAL = 3] = "ALT_EXTERNAL", e[e.ALT_BAROMETRIC = 4] = "ALT_BAROMETRIC", e;
}({}), _o = /* @__PURE__ */ b(O, 0, 1), vo = /* @__PURE__ */ S(O, 1), yo = /* @__PURE__ */ S(O, 2), bo = /* @__PURE__ */ S(O, 3), xo = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.NO_ROUTE = 1] = "NO_ROUTE", e[e.GOT_NAK = 2] = "GOT_NAK", e[e.TIMEOUT = 3] = "TIMEOUT", e[e.NO_INTERFACE = 4] = "NO_INTERFACE", e[e.MAX_RETRANSMIT = 5] = "MAX_RETRANSMIT", e[e.NO_CHANNEL = 6] = "NO_CHANNEL", e[e.TOO_LARGE = 7] = "TOO_LARGE", e[e.NO_RESPONSE = 8] = "NO_RESPONSE", e[e.DUTY_CYCLE_LIMIT = 9] = "DUTY_CYCLE_LIMIT", e[e.BAD_REQUEST = 32] = "BAD_REQUEST", e[e.NOT_AUTHORIZED = 33] = "NOT_AUTHORIZED", e[e.PKI_FAILED = 34] = "PKI_FAILED", e[e.PKI_UNKNOWN_PUBKEY = 35] = "PKI_UNKNOWN_PUBKEY", e[e.ADMIN_BAD_SESSION_KEY = 36] = "ADMIN_BAD_SESSION_KEY", e[e.ADMIN_PUBLIC_KEY_UNAUTHORIZED = 37] = "ADMIN_PUBLIC_KEY_UNAUTHORIZED", e;
}({}), So = /* @__PURE__ */ b(O, 3, 0), Co = /* @__PURE__ */ S(O, 4), wo = /* @__PURE__ */ S(O, 5), To = /* @__PURE__ */ S(O, 6), Eo = /* @__PURE__ */ S(O, 7), Do = /* @__PURE__ */ S(O, 8), Oo = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.MIN = 1] = "MIN", e[e.BACKGROUND = 10] = "BACKGROUND", e[e.DEFAULT = 64] = "DEFAULT", e[e.RELIABLE = 70] = "RELIABLE", e[e.RESPONSE = 80] = "RESPONSE", e[e.HIGH = 100] = "HIGH", e[e.ALERT = 110] = "ALERT", e[e.ACK = 120] = "ACK", e[e.MAX = 127] = "MAX", e;
}({}), ko = /* @__PURE__ */ b(O, 8, 0), Ao = /* @__PURE__ */ function(e) {
	return e[e.NO_DELAY = 0] = "NO_DELAY", e[e.DELAYED_BROADCAST = 1] = "DELAYED_BROADCAST", e[e.DELAYED_DIRECT = 2] = "DELAYED_DIRECT", e;
}({}), jo = /* @__PURE__ */ b(O, 8, 1), Mo = /* @__PURE__ */ S(O, 9), No = /* @__PURE__ */ S(O, 10), Po = /* @__PURE__ */ S(O, 11), Fo = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.CRITICAL = 50] = "CRITICAL", e[e.ERROR = 40] = "ERROR", e[e.WARNING = 30] = "WARNING", e[e.INFO = 20] = "INFO", e[e.DEBUG = 10] = "DEBUG", e[e.TRACE = 5] = "TRACE", e;
}({}), Io = /* @__PURE__ */ b(O, 11, 0), Lo = /* @__PURE__ */ S(O, 12), Ro = /* @__PURE__ */ S(O, 13), zo = /* @__PURE__ */ S(O, 14), Bo = /* @__PURE__ */ S(O, 15), Vo = /* @__PURE__ */ S(O, 16), Ho = /* @__PURE__ */ S(O, 17), Uo = /* @__PURE__ */ S(O, 18), Wo = /* @__PURE__ */ S(O, 19), Go = /* @__PURE__ */ S(O, 20), Ko = /* @__PURE__ */ S(O, 21), qo = /* @__PURE__ */ S(O, 22), Jo = /* @__PURE__ */ S(O, 23), Yo = /* @__PURE__ */ S(O, 24), Xo = /* @__PURE__ */ S(O, 25), Zo = /* @__PURE__ */ S(O, 26), Qo = /* @__PURE__ */ S(O, 27), $o = /* @__PURE__ */ S(O, 28), es = /* @__PURE__ */ S(O, 29), ts = /* @__PURE__ */ S(O, 30), ns = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.TLORA_V2 = 1] = "TLORA_V2", e[e.TLORA_V1 = 2] = "TLORA_V1", e[e.TLORA_V2_1_1P6 = 3] = "TLORA_V2_1_1P6", e[e.TBEAM = 4] = "TBEAM", e[e.HELTEC_V2_0 = 5] = "HELTEC_V2_0", e[e.TBEAM_V0P7 = 6] = "TBEAM_V0P7", e[e.T_ECHO = 7] = "T_ECHO", e[e.TLORA_V1_1P3 = 8] = "TLORA_V1_1P3", e[e.RAK4631 = 9] = "RAK4631", e[e.HELTEC_V2_1 = 10] = "HELTEC_V2_1", e[e.HELTEC_V1 = 11] = "HELTEC_V1", e[e.LILYGO_TBEAM_S3_CORE = 12] = "LILYGO_TBEAM_S3_CORE", e[e.RAK11200 = 13] = "RAK11200", e[e.NANO_G1 = 14] = "NANO_G1", e[e.TLORA_V2_1_1P8 = 15] = "TLORA_V2_1_1P8", e[e.TLORA_T3_S3 = 16] = "TLORA_T3_S3", e[e.NANO_G1_EXPLORER = 17] = "NANO_G1_EXPLORER", e[e.NANO_G2_ULTRA = 18] = "NANO_G2_ULTRA", e[e.LORA_TYPE = 19] = "LORA_TYPE", e[e.WIPHONE = 20] = "WIPHONE", e[e.WIO_WM1110 = 21] = "WIO_WM1110", e[e.RAK2560 = 22] = "RAK2560", e[e.HELTEC_HRU_3601 = 23] = "HELTEC_HRU_3601", e[e.HELTEC_WIRELESS_BRIDGE = 24] = "HELTEC_WIRELESS_BRIDGE", e[e.STATION_G1 = 25] = "STATION_G1", e[e.RAK11310 = 26] = "RAK11310", e[e.SENSELORA_RP2040 = 27] = "SENSELORA_RP2040", e[e.SENSELORA_S3 = 28] = "SENSELORA_S3", e[e.CANARYONE = 29] = "CANARYONE", e[e.RP2040_LORA = 30] = "RP2040_LORA", e[e.STATION_G2 = 31] = "STATION_G2", e[e.LORA_RELAY_V1 = 32] = "LORA_RELAY_V1", e[e.NRF52840DK = 33] = "NRF52840DK", e[e.PPR = 34] = "PPR", e[e.GENIEBLOCKS = 35] = "GENIEBLOCKS", e[e.NRF52_UNKNOWN = 36] = "NRF52_UNKNOWN", e[e.PORTDUINO = 37] = "PORTDUINO", e[e.ANDROID_SIM = 38] = "ANDROID_SIM", e[e.DIY_V1 = 39] = "DIY_V1", e[e.NRF52840_PCA10059 = 40] = "NRF52840_PCA10059", e[e.DR_DEV = 41] = "DR_DEV", e[e.M5STACK = 42] = "M5STACK", e[e.HELTEC_V3 = 43] = "HELTEC_V3", e[e.HELTEC_WSL_V3 = 44] = "HELTEC_WSL_V3", e[e.BETAFPV_2400_TX = 45] = "BETAFPV_2400_TX", e[e.BETAFPV_900_NANO_TX = 46] = "BETAFPV_900_NANO_TX", e[e.RPI_PICO = 47] = "RPI_PICO", e[e.HELTEC_WIRELESS_TRACKER = 48] = "HELTEC_WIRELESS_TRACKER", e[e.HELTEC_WIRELESS_PAPER = 49] = "HELTEC_WIRELESS_PAPER", e[e.T_DECK = 50] = "T_DECK", e[e.T_WATCH_S3 = 51] = "T_WATCH_S3", e[e.PICOMPUTER_S3 = 52] = "PICOMPUTER_S3", e[e.HELTEC_HT62 = 53] = "HELTEC_HT62", e[e.EBYTE_ESP32_S3 = 54] = "EBYTE_ESP32_S3", e[e.ESP32_S3_PICO = 55] = "ESP32_S3_PICO", e[e.CHATTER_2 = 56] = "CHATTER_2", e[e.HELTEC_WIRELESS_PAPER_V1_0 = 57] = "HELTEC_WIRELESS_PAPER_V1_0", e[e.HELTEC_WIRELESS_TRACKER_V1_0 = 58] = "HELTEC_WIRELESS_TRACKER_V1_0", e[e.UNPHONE = 59] = "UNPHONE", e[e.TD_LORAC = 60] = "TD_LORAC", e[e.CDEBYTE_EORA_S3 = 61] = "CDEBYTE_EORA_S3", e[e.TWC_MESH_V4 = 62] = "TWC_MESH_V4", e[e.NRF52_PROMICRO_DIY = 63] = "NRF52_PROMICRO_DIY", e[e.RADIOMASTER_900_BANDIT_NANO = 64] = "RADIOMASTER_900_BANDIT_NANO", e[e.HELTEC_CAPSULE_SENSOR_V3 = 65] = "HELTEC_CAPSULE_SENSOR_V3", e[e.HELTEC_VISION_MASTER_T190 = 66] = "HELTEC_VISION_MASTER_T190", e[e.HELTEC_VISION_MASTER_E213 = 67] = "HELTEC_VISION_MASTER_E213", e[e.HELTEC_VISION_MASTER_E290 = 68] = "HELTEC_VISION_MASTER_E290", e[e.HELTEC_MESH_NODE_T114 = 69] = "HELTEC_MESH_NODE_T114", e[e.SENSECAP_INDICATOR = 70] = "SENSECAP_INDICATOR", e[e.TRACKER_T1000_E = 71] = "TRACKER_T1000_E", e[e.RAK3172 = 72] = "RAK3172", e[e.WIO_E5 = 73] = "WIO_E5", e[e.RADIOMASTER_900_BANDIT = 74] = "RADIOMASTER_900_BANDIT", e[e.ME25LS01_4Y10TD = 75] = "ME25LS01_4Y10TD", e[e.RP2040_FEATHER_RFM95 = 76] = "RP2040_FEATHER_RFM95", e[e.M5STACK_COREBASIC = 77] = "M5STACK_COREBASIC", e[e.M5STACK_CORE2 = 78] = "M5STACK_CORE2", e[e.RPI_PICO2 = 79] = "RPI_PICO2", e[e.M5STACK_CORES3 = 80] = "M5STACK_CORES3", e[e.SEEED_XIAO_S3 = 81] = "SEEED_XIAO_S3", e[e.MS24SF1 = 82] = "MS24SF1", e[e.TLORA_C6 = 83] = "TLORA_C6", e[e.WISMESH_TAP = 84] = "WISMESH_TAP", e[e.ROUTASTIC = 85] = "ROUTASTIC", e[e.MESH_TAB = 86] = "MESH_TAB", e[e.MESHLINK = 87] = "MESHLINK", e[e.XIAO_NRF52_KIT = 88] = "XIAO_NRF52_KIT", e[e.THINKNODE_M1 = 89] = "THINKNODE_M1", e[e.THINKNODE_M2 = 90] = "THINKNODE_M2", e[e.T_ETH_ELITE = 91] = "T_ETH_ELITE", e[e.HELTEC_SENSOR_HUB = 92] = "HELTEC_SENSOR_HUB", e[e.RESERVED_FRIED_CHICKEN = 93] = "RESERVED_FRIED_CHICKEN", e[e.HELTEC_MESH_POCKET = 94] = "HELTEC_MESH_POCKET", e[e.SEEED_SOLAR_NODE = 95] = "SEEED_SOLAR_NODE", e[e.NOMADSTAR_METEOR_PRO = 96] = "NOMADSTAR_METEOR_PRO", e[e.CROWPANEL = 97] = "CROWPANEL", e[e.LINK_32 = 98] = "LINK_32", e[e.SEEED_WIO_TRACKER_L1 = 99] = "SEEED_WIO_TRACKER_L1", e[e.SEEED_WIO_TRACKER_L1_EINK = 100] = "SEEED_WIO_TRACKER_L1_EINK", e[e.QWANTZ_TINY_ARMS = 101] = "QWANTZ_TINY_ARMS", e[e.T_DECK_PRO = 102] = "T_DECK_PRO", e[e.T_LORA_PAGER = 103] = "T_LORA_PAGER", e[e.GAT562_MESH_TRIAL_TRACKER = 104] = "GAT562_MESH_TRIAL_TRACKER", e[e.PRIVATE_HW = 255] = "PRIVATE_HW", e;
}({}), rs = /* @__PURE__ */ b(O, 0), is = /* @__PURE__ */ function(e) {
	return e[e.ZERO = 0] = "ZERO", e[e.DATA_PAYLOAD_LEN = 233] = "DATA_PAYLOAD_LEN", e;
}({}), as = /* @__PURE__ */ b(O, 1), os = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.TX_WATCHDOG = 1] = "TX_WATCHDOG", e[e.SLEEP_ENTER_WAIT = 2] = "SLEEP_ENTER_WAIT", e[e.NO_RADIO = 3] = "NO_RADIO", e[e.UNSPECIFIED = 4] = "UNSPECIFIED", e[e.UBLOX_UNIT_FAILED = 5] = "UBLOX_UNIT_FAILED", e[e.NO_AXP192 = 6] = "NO_AXP192", e[e.INVALID_RADIO_SETTING = 7] = "INVALID_RADIO_SETTING", e[e.TRANSMIT_FAILED = 8] = "TRANSMIT_FAILED", e[e.BROWNOUT = 9] = "BROWNOUT", e[e.SX1262_FAILURE = 10] = "SX1262_FAILURE", e[e.RADIO_SPI_BUG = 11] = "RADIO_SPI_BUG", e[e.FLASH_CORRUPTION_RECOVERABLE = 12] = "FLASH_CORRUPTION_RECOVERABLE", e[e.FLASH_CORRUPTION_UNRECOVERABLE = 13] = "FLASH_CORRUPTION_UNRECOVERABLE", e;
}({}), ss = /* @__PURE__ */ b(O, 2), cs = /* @__PURE__ */ function(e) {
	return e[e.EXCLUDED_NONE = 0] = "EXCLUDED_NONE", e[e.MQTT_CONFIG = 1] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 2] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 4] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 8] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 16] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 32] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 64] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 128] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 256] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 512] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 1024] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 2048] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 4096] = "PAXCOUNTER_CONFIG", e[e.BLUETOOTH_CONFIG = 8192] = "BLUETOOTH_CONFIG", e[e.NETWORK_CONFIG = 16384] = "NETWORK_CONFIG", e;
}({}), ls = /* @__PURE__ */ b(O, 3), k = m({
	AdminMessageSchema: () => ds,
	AdminMessage_BackupLocation: () => _s,
	AdminMessage_BackupLocationSchema: () => vs,
	AdminMessage_ConfigType: () => ps,
	AdminMessage_ConfigTypeSchema: () => ms,
	AdminMessage_InputEventSchema: () => fs,
	AdminMessage_ModuleConfigType: () => hs,
	AdminMessage_ModuleConfigTypeSchema: () => gs,
	HamParametersSchema: () => ys,
	KeyVerificationAdminSchema: () => Ss,
	KeyVerificationAdmin_MessageType: () => Cs,
	KeyVerificationAdmin_MessageTypeSchema: () => ws,
	NodeRemoteHardwarePinsResponseSchema: () => bs,
	SharedContactSchema: () => xs,
	file_admin: () => us
}), us = /* @__PURE__ */ x("CgthZG1pbi5wcm90bxIKbWVzaHRhc3RpYyLWGAoMQWRtaW5NZXNzYWdlEhcKD3Nlc3Npb25fcGFzc2tleRhlIAEoDBIdChNnZXRfY2hhbm5lbF9yZXF1ZXN0GAEgASgNSAASMwoUZ2V0X2NoYW5uZWxfcmVzcG9uc2UYAiABKAsyEy5tZXNodGFzdGljLkNoYW5uZWxIABIbChFnZXRfb3duZXJfcmVxdWVzdBgDIAEoCEgAEi4KEmdldF9vd25lcl9yZXNwb25zZRgEIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEkEKEmdldF9jb25maWdfcmVxdWVzdBgFIAEoDjIjLm1lc2h0YXN0aWMuQWRtaW5NZXNzYWdlLkNvbmZpZ1R5cGVIABIxChNnZXRfY29uZmlnX3Jlc3BvbnNlGAYgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABJOChlnZXRfbW9kdWxlX2NvbmZpZ19yZXF1ZXN0GAcgASgOMikubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuTW9kdWxlQ29uZmlnVHlwZUgAEj4KGmdldF9tb2R1bGVfY29uZmlnX3Jlc3BvbnNlGAggASgLMhgubWVzaHRhc3RpYy5Nb2R1bGVDb25maWdIABI0CipnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3JlcXVlc3QYCiABKAhIABI1CitnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3Jlc3BvbnNlGAsgASgJSAASJQobZ2V0X2RldmljZV9tZXRhZGF0YV9yZXF1ZXN0GAwgASgISAASQgocZ2V0X2RldmljZV9tZXRhZGF0YV9yZXNwb25zZRgNIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlTWV0YWRhdGFIABIeChRnZXRfcmluZ3RvbmVfcmVxdWVzdBgOIAEoCEgAEh8KFWdldF9yaW5ndG9uZV9yZXNwb25zZRgPIAEoCUgAEi4KJGdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVxdWVzdBgQIAEoCEgAElMKJWdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVzcG9uc2UYESABKAsyIi5tZXNodGFzdGljLkRldmljZUNvbm5lY3Rpb25TdGF0dXNIABIxCgxzZXRfaGFtX21vZGUYEiABKAsyGS5tZXNodGFzdGljLkhhbVBhcmFtZXRlcnNIABIvCiVnZXRfbm9kZV9yZW1vdGVfaGFyZHdhcmVfcGluc19yZXF1ZXN0GBMgASgISAASXAomZ2V0X25vZGVfcmVtb3RlX2hhcmR3YXJlX3BpbnNfcmVzcG9uc2UYFCABKAsyKi5tZXNodGFzdGljLk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZUgAEiAKFmVudGVyX2RmdV9tb2RlX3JlcXVlc3QYFSABKAhIABIdChNkZWxldGVfZmlsZV9yZXF1ZXN0GBYgASgJSAASEwoJc2V0X3NjYWxlGBcgASgNSAASRQoSYmFja3VwX3ByZWZlcmVuY2VzGBggASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJGChNyZXN0b3JlX3ByZWZlcmVuY2VzGBkgASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJMChlyZW1vdmVfYmFja3VwX3ByZWZlcmVuY2VzGBogASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABI/ChBzZW5kX2lucHV0X2V2ZW50GBsgASgLMiMubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuSW5wdXRFdmVudEgAEiUKCXNldF9vd25lchggIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEioKC3NldF9jaGFubmVsGCEgASgLMhMubWVzaHRhc3RpYy5DaGFubmVsSAASKAoKc2V0X2NvbmZpZxgiIAEoCzISLm1lc2h0YXN0aWMuQ29uZmlnSAASNQoRc2V0X21vZHVsZV9jb25maWcYIyABKAsyGC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZ0gAEiwKInNldF9jYW5uZWRfbWVzc2FnZV9tb2R1bGVfbWVzc2FnZXMYJCABKAlIABIeChRzZXRfcmluZ3RvbmVfbWVzc2FnZRglIAEoCUgAEhsKEXJlbW92ZV9ieV9ub2RlbnVtGCYgASgNSAASGwoRc2V0X2Zhdm9yaXRlX25vZGUYJyABKA1IABIeChRyZW1vdmVfZmF2b3JpdGVfbm9kZRgoIAEoDUgAEjIKEnNldF9maXhlZF9wb3NpdGlvbhgpIAEoCzIULm1lc2h0YXN0aWMuUG9zaXRpb25IABIfChVyZW1vdmVfZml4ZWRfcG9zaXRpb24YKiABKAhIABIXCg1zZXRfdGltZV9vbmx5GCsgASgHSAASHwoVZ2V0X3VpX2NvbmZpZ19yZXF1ZXN0GCwgASgISAASPAoWZ2V0X3VpX2NvbmZpZ19yZXNwb25zZRgtIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABI1Cg9zdG9yZV91aV9jb25maWcYLiABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSAASGgoQc2V0X2lnbm9yZWRfbm9kZRgvIAEoDUgAEh0KE3JlbW92ZV9pZ25vcmVkX25vZGUYMCABKA1IABIdChNiZWdpbl9lZGl0X3NldHRpbmdzGEAgASgISAASHgoUY29tbWl0X2VkaXRfc2V0dGluZ3MYQSABKAhIABIwCgthZGRfY29udGFjdBhCIAEoCzIZLm1lc2h0YXN0aWMuU2hhcmVkQ29udGFjdEgAEjwKEGtleV92ZXJpZmljYXRpb24YQyABKAsyIC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbkFkbWluSAASHgoUZmFjdG9yeV9yZXNldF9kZXZpY2UYXiABKAVIABIcChJyZWJvb3Rfb3RhX3NlY29uZHMYXyABKAVIABIYCg5leGl0X3NpbXVsYXRvchhgIAEoCEgAEhgKDnJlYm9vdF9zZWNvbmRzGGEgASgFSAASGgoQc2h1dGRvd25fc2Vjb25kcxhiIAEoBUgAEh4KFGZhY3RvcnlfcmVzZXRfY29uZmlnGGMgASgFSAASFgoMbm9kZWRiX3Jlc2V0GGQgASgFSAAaUwoKSW5wdXRFdmVudBISCgpldmVudF9jb2RlGAEgASgNEg8KB2tiX2NoYXIYAiABKA0SDwoHdG91Y2hfeBgDIAEoDRIPCgd0b3VjaF95GAQgASgNItYBCgpDb25maWdUeXBlEhEKDURFVklDRV9DT05GSUcQABITCg9QT1NJVElPTl9DT05GSUcQARIQCgxQT1dFUl9DT05GSUcQAhISCg5ORVRXT1JLX0NPTkZJRxADEhIKDkRJU1BMQVlfQ09ORklHEAQSDwoLTE9SQV9DT05GSUcQBRIUChBCTFVFVE9PVEhfQ09ORklHEAYSEwoPU0VDVVJJVFlfQ09ORklHEAcSFQoRU0VTU0lPTktFWV9DT05GSUcQCBITCg9ERVZJQ0VVSV9DT05GSUcQCSK7AgoQTW9kdWxlQ29uZmlnVHlwZRIPCgtNUVRUX0NPTkZJRxAAEhEKDVNFUklBTF9DT05GSUcQARITCg9FWFROT1RJRl9DT05GSUcQAhIXChNTVE9SRUZPUldBUkRfQ09ORklHEAMSFAoQUkFOR0VURVNUX0NPTkZJRxAEEhQKEFRFTEVNRVRSWV9DT05GSUcQBRIUChBDQU5ORURNU0dfQ09ORklHEAYSEAoMQVVESU9fQ09ORklHEAcSGQoVUkVNT1RFSEFSRFdBUkVfQ09ORklHEAgSFwoTTkVJR0hCT1JJTkZPX0NPTkZJRxAJEhoKFkFNQklFTlRMSUdIVElOR19DT05GSUcQChIaChZERVRFQ1RJT05TRU5TT1JfQ09ORklHEAsSFQoRUEFYQ09VTlRFUl9DT05GSUcQDCIjCg5CYWNrdXBMb2NhdGlvbhIJCgVGTEFTSBAAEgYKAlNEEAFCEQoPcGF5bG9hZF92YXJpYW50IlsKDUhhbVBhcmFtZXRlcnMSEQoJY2FsbF9zaWduGAEgASgJEhAKCHR4X3Bvd2VyGAIgASgFEhEKCWZyZXF1ZW5jeRgDIAEoAhISCgpzaG9ydF9uYW1lGAQgASgJImYKHk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZRJEChlub2RlX3JlbW90ZV9oYXJkd2FyZV9waW5zGAEgAygLMiEubWVzaHRhc3RpYy5Ob2RlUmVtb3RlSGFyZHdhcmVQaW4iWAoNU2hhcmVkQ29udGFjdBIQCghub2RlX251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEhUKDXNob3VsZF9pZ25vcmUYAyABKAginAIKFEtleVZlcmlmaWNhdGlvbkFkbWluEkIKDG1lc3NhZ2VfdHlwZRgBIAEoDjIsLm1lc2h0YXN0aWMuS2V5VmVyaWZpY2F0aW9uQWRtaW4uTWVzc2FnZVR5cGUSFgoOcmVtb3RlX25vZGVudW0YAiABKA0SDQoFbm9uY2UYAyABKAQSHAoPc2VjdXJpdHlfbnVtYmVyGAQgASgNSACIAQEiZwoLTWVzc2FnZVR5cGUSGQoVSU5JVElBVEVfVkVSSUZJQ0FUSU9OEAASGwoXUFJPVklERV9TRUNVUklUWV9OVU1CRVIQARINCglET19WRVJJRlkQAhIRCg1ET19OT1RfVkVSSUZZEANCEgoQX3NlY3VyaXR5X251bWJlckJgChNjb20uZ2Vla3N2aWxsZS5tZXNoQgtBZG1pblByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	mi,
	C,
	ua,
	O,
	w,
	bi
]), ds = /* @__PURE__ */ S(us, 0), fs = /* @__PURE__ */ S(us, 0, 0), ps = /* @__PURE__ */ function(e) {
	return e[e.DEVICE_CONFIG = 0] = "DEVICE_CONFIG", e[e.POSITION_CONFIG = 1] = "POSITION_CONFIG", e[e.POWER_CONFIG = 2] = "POWER_CONFIG", e[e.NETWORK_CONFIG = 3] = "NETWORK_CONFIG", e[e.DISPLAY_CONFIG = 4] = "DISPLAY_CONFIG", e[e.LORA_CONFIG = 5] = "LORA_CONFIG", e[e.BLUETOOTH_CONFIG = 6] = "BLUETOOTH_CONFIG", e[e.SECURITY_CONFIG = 7] = "SECURITY_CONFIG", e[e.SESSIONKEY_CONFIG = 8] = "SESSIONKEY_CONFIG", e[e.DEVICEUI_CONFIG = 9] = "DEVICEUI_CONFIG", e;
}({}), ms = /* @__PURE__ */ b(us, 0, 0), hs = /* @__PURE__ */ function(e) {
	return e[e.MQTT_CONFIG = 0] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 1] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 2] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 3] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 4] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 5] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 6] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 7] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 8] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 9] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 10] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 11] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 12] = "PAXCOUNTER_CONFIG", e;
}({}), gs = /* @__PURE__ */ b(us, 0, 1), _s = /* @__PURE__ */ function(e) {
	return e[e.FLASH = 0] = "FLASH", e[e.SD = 1] = "SD", e;
}({}), vs = /* @__PURE__ */ b(us, 0, 2), ys = /* @__PURE__ */ S(us, 1), bs = /* @__PURE__ */ S(us, 2), xs = /* @__PURE__ */ S(us, 3), Ss = /* @__PURE__ */ S(us, 4), Cs = /* @__PURE__ */ function(e) {
	return e[e.INITIATE_VERIFICATION = 0] = "INITIATE_VERIFICATION", e[e.PROVIDE_SECURITY_NUMBER = 1] = "PROVIDE_SECURITY_NUMBER", e[e.DO_VERIFY = 2] = "DO_VERIFY", e[e.DO_NOT_VERIFY = 3] = "DO_NOT_VERIFY", e;
}({}), ws = /* @__PURE__ */ b(us, 4, 0), Ts = m({
	ChannelSetSchema: () => Ds,
	file_apponly: () => Es
}), Es = /* @__PURE__ */ x("Cg1hcHBvbmx5LnByb3RvEgptZXNodGFzdGljIm8KCkNoYW5uZWxTZXQSLQoIc2V0dGluZ3MYASADKAsyGy5tZXNodGFzdGljLkNoYW5uZWxTZXR0aW5ncxIyCgtsb3JhX2NvbmZpZxgCIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWdCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQXBwT25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [mi, C]), Ds = /* @__PURE__ */ S(Es, 0), Os = m({
	ContactSchema: () => Ps,
	GeoChatSchema: () => js,
	GroupSchema: () => Ms,
	MemberRole: () => Rs,
	MemberRoleSchema: () => zs,
	PLISchema: () => Fs,
	StatusSchema: () => Ns,
	TAKPacketSchema: () => As,
	Team: () => Is,
	TeamSchema: () => Ls,
	file_atak: () => ks
}), ks = /* @__PURE__ */ x("CgphdGFrLnByb3RvEgptZXNodGFzdGljIvgBCglUQUtQYWNrZXQSFQoNaXNfY29tcHJlc3NlZBgBIAEoCBIkCgdjb250YWN0GAIgASgLMhMubWVzaHRhc3RpYy5Db250YWN0EiAKBWdyb3VwGAMgASgLMhEubWVzaHRhc3RpYy5Hcm91cBIiCgZzdGF0dXMYBCABKAsyEi5tZXNodGFzdGljLlN0YXR1cxIeCgNwbGkYBSABKAsyDy5tZXNodGFzdGljLlBMSUgAEiMKBGNoYXQYBiABKAsyEy5tZXNodGFzdGljLkdlb0NoYXRIABIQCgZkZXRhaWwYByABKAxIAEIRCg9wYXlsb2FkX3ZhcmlhbnQiXAoHR2VvQ2hhdBIPCgdtZXNzYWdlGAEgASgJEg8KAnRvGAIgASgJSACIAQESGAoLdG9fY2FsbHNpZ24YAyABKAlIAYgBAUIFCgNfdG9CDgoMX3RvX2NhbGxzaWduIk0KBUdyb3VwEiQKBHJvbGUYASABKA4yFi5tZXNodGFzdGljLk1lbWJlclJvbGUSHgoEdGVhbRgCIAEoDjIQLm1lc2h0YXN0aWMuVGVhbSIZCgZTdGF0dXMSDwoHYmF0dGVyeRgBIAEoDSI0CgdDb250YWN0EhAKCGNhbGxzaWduGAEgASgJEhcKD2RldmljZV9jYWxsc2lnbhgCIAEoCSJfCgNQTEkSEgoKbGF0aXR1ZGVfaRgBIAEoDxITCgtsb25naXR1ZGVfaRgCIAEoDxIQCghhbHRpdHVkZRgDIAEoBRINCgVzcGVlZBgEIAEoDRIOCgZjb3Vyc2UYBSABKA0qwAEKBFRlYW0SFAoQVW5zcGVjaWZlZF9Db2xvchAAEgkKBVdoaXRlEAESCgoGWWVsbG93EAISCgoGT3JhbmdlEAMSCwoHTWFnZW50YRAEEgcKA1JlZBAFEgoKBk1hcm9vbhAGEgoKBlB1cnBsZRAHEg0KCURhcmtfQmx1ZRAIEggKBEJsdWUQCRIICgRDeWFuEAoSCAoEVGVhbBALEgkKBUdyZWVuEAwSDgoKRGFya19HcmVlbhANEgkKBUJyb3duEA4qfwoKTWVtYmVyUm9sZRIOCgpVbnNwZWNpZmVkEAASDgoKVGVhbU1lbWJlchABEgwKCFRlYW1MZWFkEAISBgoCSFEQAxIKCgZTbmlwZXIQBBIJCgVNZWRpYxAFEhMKD0ZvcndhcmRPYnNlcnZlchAGEgcKA1JUTxAHEgYKAks5EAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKQVRBS1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), As = /* @__PURE__ */ S(ks, 0), js = /* @__PURE__ */ S(ks, 1), Ms = /* @__PURE__ */ S(ks, 2), Ns = /* @__PURE__ */ S(ks, 3), Ps = /* @__PURE__ */ S(ks, 4), Fs = /* @__PURE__ */ S(ks, 5), Is = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed_Color = 0] = "Unspecifed_Color", e[e.White = 1] = "White", e[e.Yellow = 2] = "Yellow", e[e.Orange = 3] = "Orange", e[e.Magenta = 4] = "Magenta", e[e.Red = 5] = "Red", e[e.Maroon = 6] = "Maroon", e[e.Purple = 7] = "Purple", e[e.Dark_Blue = 8] = "Dark_Blue", e[e.Blue = 9] = "Blue", e[e.Cyan = 10] = "Cyan", e[e.Teal = 11] = "Teal", e[e.Green = 12] = "Green", e[e.Dark_Green = 13] = "Dark_Green", e[e.Brown = 14] = "Brown", e;
}({}), Ls = /* @__PURE__ */ b(ks, 0), Rs = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed = 0] = "Unspecifed", e[e.TeamMember = 1] = "TeamMember", e[e.TeamLead = 2] = "TeamLead", e[e.HQ = 3] = "HQ", e[e.Sniper = 4] = "Sniper", e[e.Medic = 5] = "Medic", e[e.ForwardObserver = 6] = "ForwardObserver", e[e.RTO = 7] = "RTO", e[e.K9 = 8] = "K9", e;
}({}), zs = /* @__PURE__ */ b(ks, 1), Bs = m({
	CannedMessageModuleConfigSchema: () => Hs,
	file_cannedmessages: () => Vs
}), Vs = /* @__PURE__ */ x("ChRjYW5uZWRtZXNzYWdlcy5wcm90bxIKbWVzaHRhc3RpYyItChlDYW5uZWRNZXNzYWdlTW9kdWxlQ29uZmlnEhAKCG1lc3NhZ2VzGAEgASgJQm4KE2NvbS5nZWVrc3ZpbGxlLm1lc2hCGUNhbm5lZE1lc3NhZ2VDb25maWdQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Hs = /* @__PURE__ */ S(Vs, 0), Us = m({
	LocalConfigSchema: () => Gs,
	LocalModuleConfigSchema: () => Ks,
	file_localonly: () => Ws
}), Ws = /* @__PURE__ */ x("Cg9sb2NhbG9ubHkucHJvdG8SCm1lc2h0YXN0aWMisgMKC0xvY2FsQ29uZmlnEi8KBmRldmljZRgBIAEoCzIfLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZxIzCghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnEi0KBXBvd2VyGAMgASgLMh4ubWVzaHRhc3RpYy5Db25maWcuUG93ZXJDb25maWcSMQoHbmV0d29yaxgEIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcSMQoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcSKwoEbG9yYRgGIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcSNQoJYmx1ZXRvb3RoGAcgASgLMiIubWVzaHRhc3RpYy5Db25maWcuQmx1ZXRvb3RoQ29uZmlnEg8KB3ZlcnNpb24YCCABKA0SMwoIc2VjdXJpdHkYCSABKAsyIS5tZXNodGFzdGljLkNvbmZpZy5TZWN1cml0eUNvbmZpZyL7BgoRTG9jYWxNb2R1bGVDb25maWcSMQoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWcSNQoGc2VyaWFsGAIgASgLMiUubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnElIKFWV4dGVybmFsX25vdGlmaWNhdGlvbhgDIAEoCzIzLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEkIKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWcSPAoKcmFuZ2VfdGVzdBgFIAEoCzIoLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJhbmdlVGVzdENvbmZpZxI7Cgl0ZWxlbWV0cnkYBiABKAsyKC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5UZWxlbWV0cnlDb25maWcSRAoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnEjMKBWF1ZGlvGAkgASgLMiQubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQXVkaW9Db25maWcSRgoPcmVtb3RlX2hhcmR3YXJlGAogASgLMi0ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmVtb3RlSGFyZHdhcmVDb25maWcSQgoNbmVpZ2hib3JfaW5mbxgLIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZxJIChBhbWJpZW50X2xpZ2h0aW5nGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQW1iaWVudExpZ2h0aW5nQ29uZmlnEkgKEGRldGVjdGlvbl9zZW5zb3IYDSABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcSPQoKcGF4Y291bnRlchgOIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWcSDwoHdmVyc2lvbhgIIAEoDUJkChNjb20uZ2Vla3N2aWxsZS5tZXNoQg9Mb2NhbE9ubHlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z", [C, w]), Gs = /* @__PURE__ */ S(Ws, 0), Ks = /* @__PURE__ */ S(Ws, 1), qs = m({
	DeviceProfileSchema: () => Ys,
	file_clientonly: () => Js
}), Js = /* @__PURE__ */ x("ChBjbGllbnRvbmx5LnByb3RvEgptZXNodGFzdGljIqkDCg1EZXZpY2VQcm9maWxlEhYKCWxvbmdfbmFtZRgBIAEoCUgAiAEBEhcKCnNob3J0X25hbWUYAiABKAlIAYgBARIYCgtjaGFubmVsX3VybBgDIAEoCUgCiAEBEiwKBmNvbmZpZxgEIAEoCzIXLm1lc2h0YXN0aWMuTG9jYWxDb25maWdIA4gBARI5Cg1tb2R1bGVfY29uZmlnGAUgASgLMh0ubWVzaHRhc3RpYy5Mb2NhbE1vZHVsZUNvbmZpZ0gEiAEBEjEKDmZpeGVkX3Bvc2l0aW9uGAYgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbkgFiAEBEhUKCHJpbmd0b25lGAcgASgJSAaIAQESHAoPY2FubmVkX21lc3NhZ2VzGAggASgJSAeIAQFCDAoKX2xvbmdfbmFtZUINCgtfc2hvcnRfbmFtZUIOCgxfY2hhbm5lbF91cmxCCQoHX2NvbmZpZ0IQCg5fbW9kdWxlX2NvbmZpZ0IRCg9fZml4ZWRfcG9zaXRpb25CCwoJX3Jpbmd0b25lQhIKEF9jYW5uZWRfbWVzc2FnZXNCZQoTY29tLmdlZWtzdmlsbGUubWVzaEIQQ2xpZW50T25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [Ws, O]), Ys = /* @__PURE__ */ S(Js, 0), Xs = m({
	MapReportSchema: () => $s,
	ServiceEnvelopeSchema: () => Qs,
	file_mqtt: () => Zs
}), Zs = /* @__PURE__ */ x("CgptcXR0LnByb3RvEgptZXNodGFzdGljImEKD1NlcnZpY2VFbnZlbG9wZRImCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXQSEgoKY2hhbm5lbF9pZBgCIAEoCRISCgpnYXRld2F5X2lkGAMgASgJIt8DCglNYXBSZXBvcnQSEQoJbG9uZ19uYW1lGAEgASgJEhIKCnNob3J0X25hbWUYAiABKAkSMgoEcm9sZRgDIAEoDjIkLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5Sb2xlEisKCGh3X21vZGVsGAQgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhgKEGZpcm13YXJlX3ZlcnNpb24YBSABKAkSOAoGcmVnaW9uGAYgASgOMigubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5SZWdpb25Db2RlEj8KDG1vZGVtX3ByZXNldBgHIAEoDjIpLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuTW9kZW1QcmVzZXQSGwoTaGFzX2RlZmF1bHRfY2hhbm5lbBgIIAEoCBISCgpsYXRpdHVkZV9pGAkgASgPEhMKC2xvbmdpdHVkZV9pGAogASgPEhAKCGFsdGl0dWRlGAsgASgFEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgMIAEoDRIeChZudW1fb25saW5lX2xvY2FsX25vZGVzGA0gASgNEiEKGWhhc19vcHRlZF9yZXBvcnRfbG9jYXRpb24YDiABKAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTVFUVFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [C, O]), Qs = /* @__PURE__ */ S(Zs, 0), $s = /* @__PURE__ */ S(Zs, 1), ec = m({
	PaxcountSchema: () => nc,
	file_paxcount: () => tc
}), tc = /* @__PURE__ */ x("Cg5wYXhjb3VudC5wcm90bxIKbWVzaHRhc3RpYyI1CghQYXhjb3VudBIMCgR3aWZpGAEgASgNEgsKA2JsZRgCIAEoDRIOCgZ1cHRpbWUYAyABKA1CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUGF4Y291bnRQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), nc = /* @__PURE__ */ S(tc, 0), rc = m({
	PowerMonSchema: () => ac,
	PowerMon_State: () => oc,
	PowerMon_StateSchema: () => sc,
	PowerStressMessageSchema: () => cc,
	PowerStressMessage_Opcode: () => lc,
	PowerStressMessage_OpcodeSchema: () => uc,
	file_powermon: () => ic
}), ic = /* @__PURE__ */ x("Cg5wb3dlcm1vbi5wcm90bxIKbWVzaHRhc3RpYyLgAQoIUG93ZXJNb24i0wEKBVN0YXRlEggKBE5vbmUQABIRCg1DUFVfRGVlcFNsZWVwEAESEgoOQ1BVX0xpZ2h0U2xlZXAQAhIMCghWZXh0MV9PbhAEEg0KCUxvcmFfUlhPbhAIEg0KCUxvcmFfVFhPbhAQEhEKDUxvcmFfUlhBY3RpdmUQIBIJCgVCVF9PbhBAEgsKBkxFRF9PbhCAARIOCglTY3JlZW5fT24QgAISEwoOU2NyZWVuX0RyYXdpbmcQgAQSDAoHV2lmaV9PbhCACBIPCgpHUFNfQWN0aXZlEIAQIv8CChJQb3dlclN0cmVzc01lc3NhZ2USMgoDY21kGAEgASgOMiUubWVzaHRhc3RpYy5Qb3dlclN0cmVzc01lc3NhZ2UuT3Bjb2RlEhMKC251bV9zZWNvbmRzGAIgASgCIp8CCgZPcGNvZGUSCQoFVU5TRVQQABIOCgpQUklOVF9JTkZPEAESDwoLRk9SQ0VfUVVJRVQQAhINCglFTkRfUVVJRVQQAxINCglTQ1JFRU5fT04QEBIOCgpTQ1JFRU5fT0ZGEBESDAoIQ1BVX0lETEUQIBIRCg1DUFVfREVFUFNMRUVQECESDgoKQ1BVX0ZVTExPThAiEgoKBkxFRF9PThAwEgsKB0xFRF9PRkYQMRIMCghMT1JBX09GRhBAEgsKB0xPUkFfVFgQQRILCgdMT1JBX1JYEEISCgoGQlRfT0ZGEFASCQoFQlRfT04QURIMCghXSUZJX09GRhBgEgsKB1dJRklfT04QYRILCgdHUFNfT0ZGEHASCgoGR1BTX09OEHFCYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUG93ZXJNb25Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), ac = /* @__PURE__ */ S(ic, 0), oc = /* @__PURE__ */ function(e) {
	return e[e.None = 0] = "None", e[e.CPU_DeepSleep = 1] = "CPU_DeepSleep", e[e.CPU_LightSleep = 2] = "CPU_LightSleep", e[e.Vext1_On = 4] = "Vext1_On", e[e.Lora_RXOn = 8] = "Lora_RXOn", e[e.Lora_TXOn = 16] = "Lora_TXOn", e[e.Lora_RXActive = 32] = "Lora_RXActive", e[e.BT_On = 64] = "BT_On", e[e.LED_On = 128] = "LED_On", e[e.Screen_On = 256] = "Screen_On", e[e.Screen_Drawing = 512] = "Screen_Drawing", e[e.Wifi_On = 1024] = "Wifi_On", e[e.GPS_Active = 2048] = "GPS_Active", e;
}({}), sc = /* @__PURE__ */ b(ic, 0, 0), cc = /* @__PURE__ */ S(ic, 1), lc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.PRINT_INFO = 1] = "PRINT_INFO", e[e.FORCE_QUIET = 2] = "FORCE_QUIET", e[e.END_QUIET = 3] = "END_QUIET", e[e.SCREEN_ON = 16] = "SCREEN_ON", e[e.SCREEN_OFF = 17] = "SCREEN_OFF", e[e.CPU_IDLE = 32] = "CPU_IDLE", e[e.CPU_DEEPSLEEP = 33] = "CPU_DEEPSLEEP", e[e.CPU_FULLON = 34] = "CPU_FULLON", e[e.LED_ON = 48] = "LED_ON", e[e.LED_OFF = 49] = "LED_OFF", e[e.LORA_OFF = 64] = "LORA_OFF", e[e.LORA_TX = 65] = "LORA_TX", e[e.LORA_RX = 66] = "LORA_RX", e[e.BT_OFF = 80] = "BT_OFF", e[e.BT_ON = 81] = "BT_ON", e[e.WIFI_OFF = 96] = "WIFI_OFF", e[e.WIFI_ON = 97] = "WIFI_ON", e[e.GPS_OFF = 112] = "GPS_OFF", e[e.GPS_ON = 113] = "GPS_ON", e;
}({}), uc = /* @__PURE__ */ b(ic, 1, 0), dc = m({
	HardwareMessageSchema: () => pc,
	HardwareMessage_Type: () => mc,
	HardwareMessage_TypeSchema: () => hc,
	file_remote_hardware: () => fc
}), fc = /* @__PURE__ */ x("ChVyZW1vdGVfaGFyZHdhcmUucHJvdG8SCm1lc2h0YXN0aWMi1gEKD0hhcmR3YXJlTWVzc2FnZRIuCgR0eXBlGAEgASgOMiAubWVzaHRhc3RpYy5IYXJkd2FyZU1lc3NhZ2UuVHlwZRIRCglncGlvX21hc2sYAiABKAQSEgoKZ3Bpb192YWx1ZRgDIAEoBCJsCgRUeXBlEgkKBVVOU0VUEAASDwoLV1JJVEVfR1BJT1MQARIPCgtXQVRDSF9HUElPUxACEhEKDUdQSU9TX0NIQU5HRUQQAxIOCgpSRUFEX0dQSU9TEAQSFAoQUkVBRF9HUElPU19SRVBMWRAFQmMKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDlJlbW90ZUhhcmR3YXJlWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), pc = /* @__PURE__ */ S(fc, 0), mc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.WRITE_GPIOS = 1] = "WRITE_GPIOS", e[e.WATCH_GPIOS = 2] = "WATCH_GPIOS", e[e.GPIOS_CHANGED = 3] = "GPIOS_CHANGED", e[e.READ_GPIOS = 4] = "READ_GPIOS", e[e.READ_GPIOS_REPLY = 5] = "READ_GPIOS_REPLY", e;
}({}), hc = /* @__PURE__ */ b(fc, 0, 0), gc = m({
	RTTTLConfigSchema: () => vc,
	file_rtttl: () => _c
}), _c = /* @__PURE__ */ x("CgtydHR0bC5wcm90bxIKbWVzaHRhc3RpYyIfCgtSVFRUTENvbmZpZxIQCghyaW5ndG9uZRgBIAEoCUJmChNjb20uZ2Vla3N2aWxsZS5tZXNoQhFSVFRUTENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), vc = /* @__PURE__ */ S(_c, 0), yc = m({
	StoreAndForwardSchema: () => xc,
	StoreAndForward_HeartbeatSchema: () => wc,
	StoreAndForward_HistorySchema: () => Cc,
	StoreAndForward_RequestResponse: () => Tc,
	StoreAndForward_RequestResponseSchema: () => Ec,
	StoreAndForward_StatisticsSchema: () => Sc,
	file_storeforward: () => bc
}), bc = /* @__PURE__ */ x("ChJzdG9yZWZvcndhcmQucHJvdG8SCm1lc2h0YXN0aWMinAcKD1N0b3JlQW5kRm9yd2FyZBI3CgJychgBIAEoDjIrLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlJlcXVlc3RSZXNwb25zZRI3CgVzdGF0cxgCIAEoCzImLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlN0YXRpc3RpY3NIABI2CgdoaXN0b3J5GAMgASgLMiMubWVzaHRhc3RpYy5TdG9yZUFuZEZvcndhcmQuSGlzdG9yeUgAEjoKCWhlYXJ0YmVhdBgEIAEoCzIlLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLkhlYXJ0YmVhdEgAEg4KBHRleHQYBSABKAxIABrNAQoKU3RhdGlzdGljcxIWCg5tZXNzYWdlc190b3RhbBgBIAEoDRIWCg5tZXNzYWdlc19zYXZlZBgCIAEoDRIUCgxtZXNzYWdlc19tYXgYAyABKA0SDwoHdXBfdGltZRgEIAEoDRIQCghyZXF1ZXN0cxgFIAEoDRIYChByZXF1ZXN0c19oaXN0b3J5GAYgASgNEhEKCWhlYXJ0YmVhdBgHIAEoCBISCgpyZXR1cm5fbWF4GAggASgNEhUKDXJldHVybl93aW5kb3cYCSABKA0aSQoHSGlzdG9yeRIYChBoaXN0b3J5X21lc3NhZ2VzGAEgASgNEg4KBndpbmRvdxgCIAEoDRIUCgxsYXN0X3JlcXVlc3QYAyABKA0aLgoJSGVhcnRiZWF0Eg4KBnBlcmlvZBgBIAEoDRIRCglzZWNvbmRhcnkYAiABKA0ivAIKD1JlcXVlc3RSZXNwb25zZRIJCgVVTlNFVBAAEhAKDFJPVVRFUl9FUlJPUhABEhQKEFJPVVRFUl9IRUFSVEJFQVQQAhIPCgtST1VURVJfUElORxADEg8KC1JPVVRFUl9QT05HEAQSDwoLUk9VVEVSX0JVU1kQBRISCg5ST1VURVJfSElTVE9SWRAGEhAKDFJPVVRFUl9TVEFUUxAHEhYKElJPVVRFUl9URVhUX0RJUkVDVBAIEhkKFVJPVVRFUl9URVhUX0JST0FEQ0FTVBAJEhAKDENMSUVOVF9FUlJPUhBAEhIKDkNMSUVOVF9ISVNUT1JZEEESEAoMQ0xJRU5UX1NUQVRTEEISDwoLQ0xJRU5UX1BJTkcQQxIPCgtDTElFTlRfUE9ORxBEEhAKDENMSUVOVF9BQk9SVBBqQgkKB3ZhcmlhbnRCagoTY29tLmdlZWtzdmlsbGUubWVzaEIVU3RvcmVBbmRGb3J3YXJkUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), xc = /* @__PURE__ */ S(bc, 0), Sc = /* @__PURE__ */ S(bc, 0, 0), Cc = /* @__PURE__ */ S(bc, 0, 1), wc = /* @__PURE__ */ S(bc, 0, 2), Tc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ROUTER_ERROR = 1] = "ROUTER_ERROR", e[e.ROUTER_HEARTBEAT = 2] = "ROUTER_HEARTBEAT", e[e.ROUTER_PING = 3] = "ROUTER_PING", e[e.ROUTER_PONG = 4] = "ROUTER_PONG", e[e.ROUTER_BUSY = 5] = "ROUTER_BUSY", e[e.ROUTER_HISTORY = 6] = "ROUTER_HISTORY", e[e.ROUTER_STATS = 7] = "ROUTER_STATS", e[e.ROUTER_TEXT_DIRECT = 8] = "ROUTER_TEXT_DIRECT", e[e.ROUTER_TEXT_BROADCAST = 9] = "ROUTER_TEXT_BROADCAST", e[e.CLIENT_ERROR = 64] = "CLIENT_ERROR", e[e.CLIENT_HISTORY = 65] = "CLIENT_HISTORY", e[e.CLIENT_STATS = 66] = "CLIENT_STATS", e[e.CLIENT_PING = 67] = "CLIENT_PING", e[e.CLIENT_PONG = 68] = "CLIENT_PONG", e[e.CLIENT_ABORT = 106] = "CLIENT_ABORT", e;
}({}), Ec = /* @__PURE__ */ b(bc, 0, 0), Dc = {
	broadcastNum: 0xffffffff,
	minFwVer: 2.2
}, Oc = {
	reset: [0, 0],
	bold: [1, 22],
	dim: [2, 22],
	italic: [3, 23],
	underline: [4, 24],
	overline: [53, 55],
	inverse: [7, 27],
	hidden: [8, 28],
	strikethrough: [9, 29],
	black: [30, 39],
	red: [31, 39],
	green: [32, 39],
	yellow: [33, 39],
	blue: [34, 39],
	magenta: [35, 39],
	cyan: [36, 39],
	white: [37, 39],
	blackBright: [90, 39],
	redBright: [91, 39],
	greenBright: [92, 39],
	yellowBright: [93, 39],
	blueBright: [94, 39],
	magentaBright: [95, 39],
	cyanBright: [96, 39],
	whiteBright: [97, 39],
	bgBlack: [40, 49],
	bgRed: [41, 49],
	bgGreen: [42, 49],
	bgYellow: [43, 49],
	bgBlue: [44, 49],
	bgMagenta: [45, 49],
	bgCyan: [46, 49],
	bgWhite: [47, 49],
	bgBlackBright: [100, 49],
	bgRedBright: [101, 49],
	bgGreenBright: [102, 49],
	bgYellowBright: [103, 49],
	bgBlueBright: [104, 49],
	bgMagentaBright: [105, 49],
	bgCyanBright: [106, 49],
	bgWhiteBright: [107, 49]
};
function kc(e, t, n, r = !1) {
	let i = String(t), a = (e, t) => `\u001b[${t[0]}m${e}\u001b[${t[1]}m`, o = (e, t) => t != null && typeof t == "string" ? a(e, Oc[t]) : t != null && Array.isArray(t) ? t.reduce((e, t) => o(e, t), e) : t != null && t[e.trim()] != null ? o(e, t[e.trim()]) : t != null && t["*"] != null ? o(e, t["*"]) : e;
	return i.replace(/{{(.+?)}}/g, (t, i) => {
		let s = n[i] == null ? r ? "" : t : String(n[i]);
		return e.stylePrettyLogs ? o(s, e?.prettyLogStyles?.[i] ?? null) + a("", Oc.reset) : s;
	});
}
function Ac(e, t = 2, n = 0) {
	return e != null && isNaN(e) ? "" : (e = e == null ? e : e + n, t === 2 ? e == null ? "--" : e < 10 ? "0" + e : e.toString() : e == null ? "---" : e < 10 ? "00" + e : e < 100 ? "0" + e : e.toString());
}
function jc(e) {
	return {
		href: e.href,
		protocol: e.protocol,
		username: e.username,
		password: e.password,
		host: e.host,
		hostname: e.hostname,
		port: e.port,
		pathname: e.pathname,
		search: e.search,
		searchParams: [...e.searchParams].map(([e, t]) => ({
			key: e,
			value: t
		})),
		hash: e.hash,
		origin: e.origin
	};
}
var Mc = {
	getCallerStackFrame: Fc,
	getErrorTrace: Ic,
	getMeta: Pc,
	transportJSON: Hc,
	transportFormatted: Vc,
	isBuffer: Uc,
	isError: Rc,
	prettyFormatLogObj: zc,
	prettyFormatErrorObj: Bc
}, Nc = {
	runtime: "Nodejs",
	runtimeVersion: process?.version,
	hostname: Ce ? Ce() : void 0
};
function Pc(e, t, n, r, i, a) {
	return Object.assign({}, Nc, {
		name: i,
		parentNames: a,
		date: /* @__PURE__ */ new Date(),
		logLevelId: e,
		logLevelName: t,
		path: r ? void 0 : Fc(n)
	});
}
function Fc(e, t = Error()) {
	return Lc(t?.stack?.split("\n")?.filter((e) => e.includes("    at "))?.[e]);
}
function Ic(e) {
	return e?.stack?.split("\n")?.reduce((e, t) => (t.includes("    at ") && e.push(Lc(t)), e), []);
}
function Lc(e) {
	let t = {
		fullFilePath: void 0,
		fileName: void 0,
		fileNameWithLine: void 0,
		fileColumn: void 0,
		fileLine: void 0,
		filePath: void 0,
		filePathWithLine: void 0,
		method: void 0
	};
	if (e != null && e.includes("    at ")) {
		e = e.replace(/^\s+at\s+/gm, "");
		let n = e.split(" ("), r = e?.slice(-1) === ")" ? e?.match(/\(([^)]+)\)/)?.[1] : e, i = r?.includes(":") ? r?.replace("file://", "")?.replace(process.cwd(), "")?.split(":") : void 0, a = i?.pop(), o = i?.pop(), s = i?.pop(), c = we(`${s}:${o}`), l = s?.split("/")?.pop(), u = `${l}:${o}`;
		s != null && s.length > 0 && (t.fullFilePath = r, t.fileName = l, t.fileNameWithLine = u, t.fileColumn = a, t.fileLine = o, t.filePath = s, t.filePathWithLine = c, t.method = n?.[1] == null ? void 0 : n?.[0]);
	}
	return t;
}
function Rc(e) {
	return De?.isNativeError == null ? e instanceof Error : De.isNativeError(e);
}
function zc(e, t) {
	return e.reduce((e, n) => (Rc(n) ? e.errors.push(Bc(n, t)) : e.args.push(n), e), {
		args: [],
		errors: []
	});
}
function Bc(e, t) {
	let n = Ic(e).map((e) => kc(t, t.prettyErrorStackTemplate, { ...e }, !0)), r = {
		errorName: ` ${e.name} `,
		errorMessage: Object.getOwnPropertyNames(e).reduce((t, n) => (n !== "stack" && t.push(e[n]), t), []).join(", "),
		errorStack: n.join("\n")
	};
	return kc(t, t.prettyErrorTemplate, r);
}
function Vc(e, t, n, r) {
	let i = (n.length > 0 && t.length > 0 ? "\n" : "") + n.join("\n");
	r.prettyInspectOptions.colors = r.stylePrettyLogs, console.log(e + Ee(r.prettyInspectOptions, ...t) + i);
}
function Hc(e) {
	console.log(t(e));
	function t(e) {
		let t = /* @__PURE__ */ new Set();
		return JSON.stringify(e, (e, n) => {
			if (typeof n == "object" && n) {
				if (t.has(n)) return "[Circular]";
				t.add(n);
			}
			return typeof n == "bigint" ? `${n}` : n === void 0 ? "[undefined]" : n;
		});
	}
}
function Uc(e) {
	return Buffer.isBuffer(e);
}
var Wc = class {
	constructor(e, t, n = 4) {
		this.logObj = t, this.stackDepthLevel = n, this.runtime = Mc, this.settings = {
			type: e?.type ?? "pretty",
			name: e?.name,
			parentNames: e?.parentNames,
			minLevel: e?.minLevel ?? 0,
			argumentsArrayName: e?.argumentsArrayName,
			hideLogPositionForProduction: e?.hideLogPositionForProduction ?? !1,
			prettyLogTemplate: e?.prettyLogTemplate ?? "{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	{{filePathWithLine}}{{nameWithDelimiterPrefix}}	",
			prettyErrorTemplate: e?.prettyErrorTemplate ?? "\n{{errorName}} {{errorMessage}}\nerror stack:\n{{errorStack}}",
			prettyErrorStackTemplate: e?.prettyErrorStackTemplate ?? "  • {{fileName}}	{{method}}\n	{{filePathWithLine}}",
			prettyErrorParentNamesSeparator: e?.prettyErrorParentNamesSeparator ?? ":",
			prettyErrorLoggerNameDelimiter: e?.prettyErrorLoggerNameDelimiter ?? "	",
			stylePrettyLogs: e?.stylePrettyLogs ?? !0,
			prettyLogTimeZone: e?.prettyLogTimeZone ?? "UTC",
			prettyLogStyles: e?.prettyLogStyles ?? {
				logLevelName: {
					"*": [
						"bold",
						"black",
						"bgWhiteBright",
						"dim"
					],
					SILLY: ["bold", "white"],
					TRACE: ["bold", "whiteBright"],
					DEBUG: ["bold", "green"],
					INFO: ["bold", "blue"],
					WARN: ["bold", "yellow"],
					ERROR: ["bold", "red"],
					FATAL: ["bold", "redBright"]
				},
				dateIsoStr: "white",
				filePathWithLine: "white",
				name: ["white", "bold"],
				nameWithDelimiterPrefix: ["white", "bold"],
				nameWithDelimiterSuffix: ["white", "bold"],
				errorName: [
					"bold",
					"bgRedBright",
					"whiteBright"
				],
				fileName: ["yellow"],
				fileNameWithLine: "white"
			},
			prettyInspectOptions: e?.prettyInspectOptions ?? {
				colors: !0,
				compact: !1,
				depth: 1e400
			},
			metaProperty: e?.metaProperty ?? "_meta",
			maskPlaceholder: e?.maskPlaceholder ?? "[***]",
			maskValuesOfKeys: e?.maskValuesOfKeys ?? ["password"],
			maskValuesOfKeysCaseInsensitive: e?.maskValuesOfKeysCaseInsensitive ?? !1,
			maskValuesRegEx: e?.maskValuesRegEx,
			prefix: [...e?.prefix ?? []],
			attachedTransports: [...e?.attachedTransports ?? []],
			overwrite: {
				mask: e?.overwrite?.mask,
				toLogObj: e?.overwrite?.toLogObj,
				addMeta: e?.overwrite?.addMeta,
				addPlaceholders: e?.overwrite?.addPlaceholders,
				formatMeta: e?.overwrite?.formatMeta,
				formatLogObj: e?.overwrite?.formatLogObj,
				transportFormatted: e?.overwrite?.transportFormatted,
				transportJSON: e?.overwrite?.transportJSON
			}
		};
	}
	log(e, t, ...n) {
		if (e < this.settings.minLevel) return;
		let r = [...this.settings.prefix, ...n], i = this.settings.overwrite?.mask == null ? this.settings.maskValuesOfKeys != null && this.settings.maskValuesOfKeys.length > 0 ? this._mask(r) : r : this.settings.overwrite?.mask(r), a = this.logObj == null ? void 0 : this._recursiveCloneAndExecuteFunctions(this.logObj), o = this.settings.overwrite?.toLogObj == null ? this._toLogObj(i, a) : this.settings.overwrite?.toLogObj(i, a), s = this.settings.overwrite?.addMeta == null ? this._addMetaToLogObj(o, e, t) : this.settings.overwrite?.addMeta(o, e, t), c, l;
		return this.settings.overwrite?.formatMeta != null && (c = this.settings.overwrite?.formatMeta(s?.[this.settings.metaProperty])), this.settings.overwrite?.formatLogObj != null && (l = this.settings.overwrite?.formatLogObj(i, this.settings)), this.settings.type === "pretty" && (c ??= this._prettyFormatLogObjMeta(s?.[this.settings.metaProperty]), l ??= this.runtime.prettyFormatLogObj(i, this.settings)), c != null && l != null ? this.settings.overwrite?.transportFormatted == null ? this.runtime.transportFormatted(c, l.args, l.errors, this.settings) : this.settings.overwrite?.transportFormatted(c, l.args, l.errors, this.settings) : this.settings.overwrite?.transportJSON == null ? this.settings.type !== "hidden" && this.runtime.transportJSON(s) : this.settings.overwrite?.transportJSON(s), this.settings.attachedTransports != null && this.settings.attachedTransports.length > 0 && this.settings.attachedTransports.forEach((e) => {
			e(s);
		}), s;
	}
	attachTransport(e) {
		this.settings.attachedTransports.push(e);
	}
	getSubLogger(e, t) {
		let n = {
			...this.settings,
			...e,
			parentNames: this.settings?.parentNames != null && this.settings?.name != null ? [...this.settings.parentNames, this.settings.name] : this.settings?.name == null ? void 0 : [this.settings.name],
			prefix: [...this.settings.prefix, ...e?.prefix ?? []]
		};
		return new this.constructor(n, t ?? this.logObj, this.stackDepthLevel);
	}
	_mask(e) {
		let t = this.settings.maskValuesOfKeysCaseInsensitive === !0 ? this.settings.maskValuesOfKeys.map((e) => e.toLowerCase()) : this.settings.maskValuesOfKeys;
		return e?.map((e) => this._recursiveCloneAndMaskValuesOfKeys(e, t));
	}
	_recursiveCloneAndMaskValuesOfKeys(e, t, n = []) {
		if (n.includes(e)) return { ...e };
		if (typeof e == "object" && e && n.push(e), this.runtime.isError(e) || this.runtime.isBuffer(e)) return e;
		if (e instanceof Map) return new Map(e);
		if (e instanceof Set) return new Set(e);
		if (Array.isArray(e)) return e.map((e) => this._recursiveCloneAndMaskValuesOfKeys(e, t, n));
		if (e instanceof Date) return new Date(e.getTime());
		if (e instanceof URL) return jc(e);
		if (typeof e == "object" && e) {
			let r = this.runtime.isError(e) ? this._cloneError(e) : Object.create(Object.getPrototypeOf(e));
			return Object.getOwnPropertyNames(e).reduce((r, i) => (r[i] = t.includes(this.settings?.maskValuesOfKeysCaseInsensitive === !0 ? i.toLowerCase() : i) ? this.settings.maskPlaceholder : (() => {
				try {
					return this._recursiveCloneAndMaskValuesOfKeys(e[i], t, n);
				} catch {
					return null;
				}
			})(), r), r);
		}
		if (typeof e == "string") {
			let t = e;
			for (let e of this.settings?.maskValuesRegEx || []) t = t.replace(e, this.settings?.maskPlaceholder || "");
			return t;
		}
		return e;
	}
	_recursiveCloneAndExecuteFunctions(e, t = []) {
		return this.isObjectOrArray(e) && t.includes(e) ? this.shallowCopy(e) : (this.isObjectOrArray(e) && t.push(e), Array.isArray(e) ? e.map((e) => this._recursiveCloneAndExecuteFunctions(e, t)) : e instanceof Date ? new Date(e.getTime()) : this.isObject(e) ? Object.getOwnPropertyNames(e).reduce((n, r) => {
			let i = Object.getOwnPropertyDescriptor(e, r);
			if (i) {
				Object.defineProperty(n, r, i);
				let a = e[r];
				n[r] = typeof a == "function" ? a() : this._recursiveCloneAndExecuteFunctions(a, t);
			}
			return n;
		}, Object.create(Object.getPrototypeOf(e))) : e);
	}
	isObjectOrArray(e) {
		return typeof e == "object" && !!e;
	}
	isObject(e) {
		return typeof e == "object" && !Array.isArray(e) && e !== null;
	}
	shallowCopy(e) {
		return Array.isArray(e) ? [...e] : { ...e };
	}
	_toLogObj(e, t = {}) {
		return e = e?.map((e) => this.runtime.isError(e) ? this._toErrorObject(e) : e), t = this.settings.argumentsArrayName == null ? e.length === 1 && !Array.isArray(e[0]) && this.runtime.isBuffer(e[0]) !== !0 && !(e[0] instanceof Date) ? typeof e[0] == "object" && e[0] != null ? {
			...e[0],
			...t
		} : {
			0: e[0],
			...t
		} : {
			...t,
			...e
		} : {
			...t,
			[this.settings.argumentsArrayName]: e
		}, t;
	}
	_cloneError(e) {
		let t = new e.constructor();
		return Object.getOwnPropertyNames(e).forEach((n) => {
			t[n] = e[n];
		}), t;
	}
	_toErrorObject(e) {
		return {
			nativeError: e,
			name: e.name ?? "Error",
			message: e.message,
			stack: this.runtime.getErrorTrace(e)
		};
	}
	_addMetaToLogObj(e, t, n) {
		return {
			...e,
			[this.settings.metaProperty]: this.runtime.getMeta(t, n, this.stackDepthLevel, this.settings.hideLogPositionForProduction, this.settings.name, this.settings.parentNames)
		};
	}
	_prettyFormatLogObjMeta(e) {
		if (e == null) return "";
		let t = this.settings.prettyLogTemplate, n = {};
		t.includes("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}") ? t = t.replace("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}", "{{dateIsoStr}}") : this.settings.prettyLogTimeZone === "UTC" ? (n.yyyy = e?.date?.getUTCFullYear() ?? "----", n.mm = Ac(e?.date?.getUTCMonth(), 2, 1), n.dd = Ac(e?.date?.getUTCDate(), 2), n.hh = Ac(e?.date?.getUTCHours(), 2), n.MM = Ac(e?.date?.getUTCMinutes(), 2), n.ss = Ac(e?.date?.getUTCSeconds(), 2), n.ms = Ac(e?.date?.getUTCMilliseconds(), 3)) : (n.yyyy = e?.date?.getFullYear() ?? "----", n.mm = Ac(e?.date?.getMonth(), 2, 1), n.dd = Ac(e?.date?.getDate(), 2), n.hh = Ac(e?.date?.getHours(), 2), n.MM = Ac(e?.date?.getMinutes(), 2), n.ss = Ac(e?.date?.getSeconds(), 2), n.ms = Ac(e?.date?.getMilliseconds(), 3));
		let r = this.settings.prettyLogTimeZone === "UTC" ? e?.date : /* @__PURE__ */ new Date(e?.date?.getTime() - e?.date?.getTimezoneOffset() * 6e4);
		n.rawIsoStr = r?.toISOString(), n.dateIsoStr = r?.toISOString().replace("T", " ").replace("Z", ""), n.logLevelName = e?.logLevelName, n.fileNameWithLine = e?.path?.fileNameWithLine ?? "", n.filePathWithLine = e?.path?.filePathWithLine ?? "", n.fullFilePath = e?.path?.fullFilePath ?? "";
		let i = this.settings.parentNames?.join(this.settings.prettyErrorParentNamesSeparator);
		return i = i != null && e?.name != null ? i + this.settings.prettyErrorParentNamesSeparator : void 0, n.name = e?.name != null || i != null ? (i ?? "") + e?.name ?? "" : "", n.nameWithDelimiterPrefix = n.name.length > 0 ? this.settings.prettyErrorLoggerNameDelimiter + n.name : "", n.nameWithDelimiterSuffix = n.name.length > 0 ? n.name + this.settings.prettyErrorLoggerNameDelimiter : "", this.settings.overwrite?.addPlaceholders != null && this.settings.overwrite?.addPlaceholders(e, n), kc(this.settings, t, n);
	}
}, Gc = class extends Wc {
	constructor(e, t) {
		let n = typeof window < "u" && typeof document < "u", r = n ? window.chrome !== void 0 && window.CSS !== void 0 && window.CSS.supports("color", "green") : !1, i = n ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
		e ||= {}, e.stylePrettyLogs = e.stylePrettyLogs && n && !r ? !1 : e.stylePrettyLogs, super(e, t, i ? 4 : 5);
	}
	log(e, t, ...n) {
		return super.log(e, t, ...n);
	}
	silly(...e) {
		return super.log(0, "SILLY", ...e);
	}
	trace(...e) {
		return super.log(1, "TRACE", ...e);
	}
	debug(...e) {
		return super.log(2, "DEBUG", ...e);
	}
	info(...e) {
		return super.log(3, "INFO", ...e);
	}
	warn(...e) {
		return super.log(4, "WARN", ...e);
	}
	error(...e) {
		return super.log(5, "ERROR", ...e);
	}
	fatal(...e) {
		return super.log(6, "FATAL", ...e);
	}
	getSubLogger(e, t) {
		return super.getSubLogger(e, t);
	}
}, A = be({
	ChannelNumber: () => Jc,
	DeviceStatusEnum: () => Kc,
	Emitter: () => j,
	EmitterScope: () => qc
}), Kc = /* @__PURE__ */ function(e) {
	return e[e.DeviceRestarting = 1] = "DeviceRestarting", e[e.DeviceDisconnected = 2] = "DeviceDisconnected", e[e.DeviceConnecting = 3] = "DeviceConnecting", e[e.DeviceReconnecting = 4] = "DeviceReconnecting", e[e.DeviceConnected = 5] = "DeviceConnected", e[e.DeviceConfiguring = 6] = "DeviceConfiguring", e[e.DeviceConfigured = 7] = "DeviceConfigured", e;
}({}), qc = /* @__PURE__ */ function(e) {
	return e[e.MeshDevice = 1] = "MeshDevice", e[e.SerialConnection = 2] = "SerialConnection", e[e.NodeSerialConnection = 3] = "NodeSerialConnection", e[e.BleConnection = 4] = "BleConnection", e[e.HttpConnection = 5] = "HttpConnection", e;
}({}), j = /* @__PURE__ */ function(e) {
	return e[e.Constructor = 0] = "Constructor", e[e.SendText = 1] = "SendText", e[e.SendWaypoint = 2] = "SendWaypoint", e[e.SendPacket = 3] = "SendPacket", e[e.SendRaw = 4] = "SendRaw", e[e.SetConfig = 5] = "SetConfig", e[e.SetModuleConfig = 6] = "SetModuleConfig", e[e.ConfirmSetConfig = 7] = "ConfirmSetConfig", e[e.SetOwner = 8] = "SetOwner", e[e.SetChannel = 9] = "SetChannel", e[e.ConfirmSetChannel = 10] = "ConfirmSetChannel", e[e.ClearChannel = 11] = "ClearChannel", e[e.GetChannel = 12] = "GetChannel", e[e.GetAllChannels = 13] = "GetAllChannels", e[e.GetConfig = 14] = "GetConfig", e[e.GetModuleConfig = 15] = "GetModuleConfig", e[e.GetOwner = 16] = "GetOwner", e[e.Configure = 17] = "Configure", e[e.HandleFromRadio = 18] = "HandleFromRadio", e[e.HandleMeshPacket = 19] = "HandleMeshPacket", e[e.Connect = 20] = "Connect", e[e.Ping = 21] = "Ping", e[e.ReadFromRadio = 22] = "ReadFromRadio", e[e.WriteToRadio = 23] = "WriteToRadio", e[e.SetDebugMode = 24] = "SetDebugMode", e[e.GetMetadata = 25] = "GetMetadata", e[e.ResetNodes = 26] = "ResetNodes", e[e.Shutdown = 27] = "Shutdown", e[e.Reboot = 28] = "Reboot", e[e.RebootOta = 29] = "RebootOta", e[e.FactoryReset = 30] = "FactoryReset", e[e.EnterDfuMode = 31] = "EnterDfuMode", e[e.RemoveNodeByNum = 32] = "RemoveNodeByNum", e[e.SetCannedMessages = 33] = "SetCannedMessages", e[e.Disconnect = 34] = "Disconnect", e[e.ConnectionStatus = 35] = "ConnectionStatus", e;
}({}), Jc = /* @__PURE__ */ function(e) {
	return e[e.Primary = 0] = "Primary", e[e.Channel1 = 1] = "Channel1", e[e.Channel2 = 2] = "Channel2", e[e.Channel3 = 3] = "Channel3", e[e.Channel4 = 4] = "Channel4", e[e.Channel5 = 5] = "Channel5", e[e.Channel6 = 6] = "Channel6", e[e.Admin = 7] = "Admin", e;
}({}), Yc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherWrapper.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatcherWrapper = class {
		constructor(e) {
			this._subscribe = (t) => e.subscribe(t), this._unsubscribe = (t) => e.unsubscribe(t), this._one = (t) => e.one(t), this._has = (t) => e.has(t), this._clear = () => e.clear(), this._count = () => e.count, this._onSubscriptionChange = () => e.onSubscriptionChange;
		}
		get onSubscriptionChange() {
			return this._onSubscriptionChange();
		}
		get count() {
			return this._count();
		}
		subscribe(e) {
			return this._subscribe(e);
		}
		sub(e) {
			return this.subscribe(e);
		}
		unsubscribe(e) {
			this._unsubscribe(e);
		}
		unsub(e) {
			this.unsubscribe(e);
		}
		one(e) {
			return this._one(e);
		}
		has(e) {
			return this._has(e);
		}
		clear() {
			this._clear();
		}
	};
}) }), Xc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/Subscription.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Subscription = class {
		constructor(e, t) {
			this.handler = e, this.isOnce = t, this.isExecuted = !1;
		}
		execute(e, t, n) {
			if (!this.isOnce || !this.isExecuted) {
				this.isExecuted = !0;
				var r = this.handler;
				e ? setTimeout(() => {
					r.apply(t, n);
				}, 1) : r.apply(t, n);
			}
		}
	};
}) }), Zc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/management/EventManagement.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventManagement = class {
		constructor(e) {
			this.unsub = e, this.propagationStopped = !1;
		}
		stopPropagation() {
			this.propagationStopped = !0;
		}
	};
}) }), Qc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Yc(), n = Xc(), r = Zc();
	var i = class {
		constructor() {
			this._subscriptions = [];
		}
		get count() {
			return this._subscriptions.length;
		}
		get onSubscriptionChange() {
			return this._onSubscriptionChange ??= new a(), this._onSubscriptionChange.asEvent();
		}
		subscribe(e) {
			return e && (this._subscriptions.push(this.createSubscription(e, !1)), this.triggerSubscriptionChange()), () => {
				this.unsubscribe(e);
			};
		}
		sub(e) {
			return this.subscribe(e);
		}
		one(e) {
			return e && (this._subscriptions.push(this.createSubscription(e, !0)), this.triggerSubscriptionChange()), () => {
				this.unsubscribe(e);
			};
		}
		has(e) {
			return e ? this._subscriptions.some((t) => t.handler == e) : !1;
		}
		unsubscribe(e) {
			if (!e) return;
			let t = !1;
			for (let n = 0; n < this._subscriptions.length; n++) if (this._subscriptions[n].handler == e) {
				this._subscriptions.splice(n, 1), t = !0;
				break;
			}
			t && this.triggerSubscriptionChange();
		}
		unsub(e) {
			this.unsubscribe(e);
		}
		_dispatch(e, t, n) {
			for (let i of [...this._subscriptions]) {
				let a = new r.EventManagement(() => this.unsub(i.handler)), o = Array.prototype.slice.call(n);
				if (o.push(a), i.execute(e, t, o), this.cleanup(i), !e && a.propagationStopped) return { propagationStopped: !0 };
			}
			return e ? null : { propagationStopped: !1 };
		}
		createSubscription(e, t) {
			return new n.Subscription(e, t);
		}
		cleanup(e) {
			let t = !1;
			if (e.isOnce && e.isExecuted) {
				let n = this._subscriptions.indexOf(e);
				n > -1 && (this._subscriptions.splice(n, 1), t = !0);
			}
			t && this.triggerSubscriptionChange();
		}
		asEvent() {
			return this._wrap ??= new t.DispatcherWrapper(this), this._wrap;
		}
		clear() {
			this._subscriptions.length != 0 && (this._subscriptions.splice(0, this._subscriptions.length), this.triggerSubscriptionChange());
		}
		triggerSubscriptionChange() {
			this._onSubscriptionChange != null && this._onSubscriptionChange.dispatch(this.count);
		}
	};
	e.DispatcherBase = i;
	var a = class extends i {
		dispatch(e) {
			this._dispatch(!1, this, arguments);
		}
	};
	e.SubscriptionChangeEventDispatcher = a;
}) }), $c = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatchError.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatchError = class extends Error {
		constructor(e) {
			super(e);
		}
	};
}) }), el = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/EventListBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventListBase = class {
		constructor() {
			this._events = {};
		}
		get(e) {
			let t = this._events[e];
			return t || (t = this.createDispatcher(), this._events[e] = t, t);
		}
		remove(e) {
			delete this._events[e];
		}
	};
}) }), tl = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/handling/HandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.HandlingBase = class {
		constructor(e) {
			this.events = e;
		}
		one(e, t) {
			this.events.get(e).one(t);
		}
		has(e, t) {
			return this.events.get(e).has(t);
		}
		subscribe(e, t) {
			this.events.get(e).subscribe(t);
		}
		sub(e, t) {
			this.subscribe(e, t);
		}
		unsubscribe(e, t) {
			this.events.get(e).unsubscribe(t);
		}
		unsub(e, t) {
			this.unsubscribe(e, t);
		}
	};
}) }), nl = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/PromiseSubscription.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.PromiseSubscription = class {
		constructor(e, t) {
			this.handler = e, this.isOnce = t, this.isExecuted = !1;
		}
		async execute(e, t, n) {
			if (!this.isOnce || !this.isExecuted) {
				this.isExecuted = !0;
				var r = this.handler;
				if (e) {
					setTimeout(() => {
						r.apply(t, n);
					}, 1);
					return;
				}
				await r.apply(t, n);
			}
		}
	};
}) }), rl = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/PromiseDispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = nl(), n = Zc(), r = Qc(), i = $c();
	e.PromiseDispatcherBase = class extends r.DispatcherBase {
		_dispatch(e, t, n) {
			throw new i.DispatchError("_dispatch not supported. Use _dispatchAsPromise.");
		}
		createSubscription(e, n) {
			return new t.PromiseSubscription(e, n);
		}
		async _dispatchAsPromise(e, t, r) {
			for (let i of [...this._subscriptions]) {
				let a = new n.EventManagement(() => this.unsub(i.handler)), o = Array.prototype.slice.call(r);
				if (o.push(a), await i.execute(e, t, o), this.cleanup(i), !e && a.propagationStopped) return { propagationStopped: !0 };
			}
			return e ? null : { propagationStopped: !1 };
		}
	};
}) }), il = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SubscriptionChangeEventDispatcher = e.HandlingBase = e.PromiseDispatcherBase = e.PromiseSubscription = e.DispatchError = e.EventManagement = e.EventListBase = e.DispatcherWrapper = e.DispatcherBase = e.Subscription = void 0;
	let t = Qc();
	Object.defineProperty(e, "DispatcherBase", {
		enumerable: !0,
		get: function() {
			return t.DispatcherBase;
		}
	}), Object.defineProperty(e, "SubscriptionChangeEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SubscriptionChangeEventDispatcher;
		}
	});
	let n = $c();
	Object.defineProperty(e, "DispatchError", {
		enumerable: !0,
		get: function() {
			return n.DispatchError;
		}
	});
	let r = Yc();
	Object.defineProperty(e, "DispatcherWrapper", {
		enumerable: !0,
		get: function() {
			return r.DispatcherWrapper;
		}
	});
	let i = el();
	Object.defineProperty(e, "EventListBase", {
		enumerable: !0,
		get: function() {
			return i.EventListBase;
		}
	});
	let a = Zc();
	Object.defineProperty(e, "EventManagement", {
		enumerable: !0,
		get: function() {
			return a.EventManagement;
		}
	});
	let o = tl();
	Object.defineProperty(e, "HandlingBase", {
		enumerable: !0,
		get: function() {
			return o.HandlingBase;
		}
	});
	let s = rl();
	Object.defineProperty(e, "PromiseDispatcherBase", {
		enumerable: !0,
		get: function() {
			return s.PromiseDispatcherBase;
		}
	});
	let c = nl();
	Object.defineProperty(e, "PromiseSubscription", {
		enumerable: !0,
		get: function() {
			return c.PromiseSubscription;
		}
	});
	let l = Xc();
	Object.defineProperty(e, "Subscription", {
		enumerable: !0,
		get: function() {
			return l.Subscription;
		}
	});
}) }), al = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventDispatcher.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = il();
	e.SimpleEventDispatcher = class extends t.DispatcherBase {
		constructor() {
			super();
		}
		dispatch(e) {
			let n = this._dispatch(!1, this, arguments);
			if (n == null) throw new t.DispatchError("Got `null` back from dispatch.");
			return n;
		}
		dispatchAsync(e) {
			this._dispatch(!0, this, arguments);
		}
		asEvent() {
			return super.asEvent();
		}
	};
}) }), ol = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = il(), n = al();
	e.SimpleEventList = class extends t.EventListBase {
		constructor() {
			super();
		}
		createDispatcher() {
			return new n.SimpleEventDispatcher();
		}
	};
}) }), sl = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventHandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = il(), n = ol();
	e.SimpleEventHandlingBase = class extends t.HandlingBase {
		constructor() {
			super(new n.SimpleEventList());
		}
	};
}) }), cl = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/NonUniformSimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = al();
	e.NonUniformSimpleEventList = class {
		constructor() {
			this._events = {};
		}
		get(e) {
			if (this._events[e]) return this._events[e];
			let t = this.createDispatcher();
			return this._events[e] = t, t;
		}
		remove(e) {
			delete this._events[e];
		}
		createDispatcher() {
			return new t.SimpleEventDispatcher();
		}
	};
}) }), ll = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.NonUniformSimpleEventList = e.SimpleEventList = e.SimpleEventHandlingBase = e.SimpleEventDispatcher = void 0;
	let t = al();
	Object.defineProperty(e, "SimpleEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SimpleEventDispatcher;
		}
	});
	let n = sl();
	Object.defineProperty(e, "SimpleEventHandlingBase", {
		enumerable: !0,
		get: function() {
			return n.SimpleEventHandlingBase;
		}
	});
	let r = cl();
	Object.defineProperty(e, "NonUniformSimpleEventList", {
		enumerable: !0,
		get: function() {
			return r.NonUniformSimpleEventList;
		}
	});
	let i = ol();
	Object.defineProperty(e, "SimpleEventList", {
		enumerable: !0,
		get: function() {
			return i.SimpleEventList;
		}
	});
}) }), M = /* @__PURE__ */ Se(ll(), 1), ul = class {
	constructor() {
		this.onLogEvent = new M.SimpleEventDispatcher(), this.onFromRadio = new M.SimpleEventDispatcher(), this.onMeshPacket = new M.SimpleEventDispatcher(), this.onMyNodeInfo = new M.SimpleEventDispatcher(), this.onNodeInfoPacket = new M.SimpleEventDispatcher(), this.onChannelPacket = new M.SimpleEventDispatcher(), this.onConfigPacket = new M.SimpleEventDispatcher(), this.onModuleConfigPacket = new M.SimpleEventDispatcher(), this.onAtakPacket = new M.SimpleEventDispatcher(), this.onMessagePacket = new M.SimpleEventDispatcher(), this.onRemoteHardwarePacket = new M.SimpleEventDispatcher(), this.onPositionPacket = new M.SimpleEventDispatcher(), this.onUserPacket = new M.SimpleEventDispatcher(), this.onRoutingPacket = new M.SimpleEventDispatcher(), this.onDeviceMetadataPacket = new M.SimpleEventDispatcher(), this.onCannedMessageModulePacket = new M.SimpleEventDispatcher(), this.onWaypointPacket = new M.SimpleEventDispatcher(), this.onAudioPacket = new M.SimpleEventDispatcher(), this.onDetectionSensorPacket = new M.SimpleEventDispatcher(), this.onPingPacket = new M.SimpleEventDispatcher(), this.onIpTunnelPacket = new M.SimpleEventDispatcher(), this.onPaxcounterPacket = new M.SimpleEventDispatcher(), this.onSerialPacket = new M.SimpleEventDispatcher(), this.onStoreForwardPacket = new M.SimpleEventDispatcher(), this.onRangeTestPacket = new M.SimpleEventDispatcher(), this.onTelemetryPacket = new M.SimpleEventDispatcher(), this.onZpsPacket = new M.SimpleEventDispatcher(), this.onSimulatorPacket = new M.SimpleEventDispatcher(), this.onTraceRoutePacket = new M.SimpleEventDispatcher(), this.onNeighborInfoPacket = new M.SimpleEventDispatcher(), this.onAtakPluginPacket = new M.SimpleEventDispatcher(), this.onMapReportPacket = new M.SimpleEventDispatcher(), this.onPrivatePacket = new M.SimpleEventDispatcher(), this.onAtakForwarderPacket = new M.SimpleEventDispatcher(), this.onClientNotificationPacket = new M.SimpleEventDispatcher(), this.onDeviceStatus = new M.SimpleEventDispatcher(), this.onLogRecord = new M.SimpleEventDispatcher(), this.onMeshHeartbeat = new M.SimpleEventDispatcher(), this.onDeviceDebugLog = new M.SimpleEventDispatcher(), this.onPendingSettingsChange = new M.SimpleEventDispatcher(), this.onQueueStatus = new M.SimpleEventDispatcher();
	}
}, dl = /* @__PURE__ */ Se(ll(), 1), fl = class {
	constructor() {
		this.queue = [], this.lock = !1, this.ackNotifier = new dl.SimpleEventDispatcher(), this.errorNotifier = new dl.SimpleEventDispatcher(), this.timeout = 6e4;
	}
	getState() {
		return this.queue;
	}
	clear() {
		this.queue = [];
	}
	push(e) {
		let t = {
			...e,
			sent: !1,
			added: /* @__PURE__ */ new Date(),
			promise: new Promise((t, n) => {
				this.ackNotifier.subscribe((n) => {
					e.id === n && (this.remove(e.id), t(n));
				}), this.errorNotifier.subscribe((t) => {
					e.id === t.id && (this.remove(e.id), n(t));
				}), setTimeout(() => {
					if (this.queue.findIndex((t) => t.id === e.id) !== -1) {
						this.remove(e.id);
						let r = ai(D.ToRadioSchema, e.data);
						if (r.payloadVariant.case === "heartbeat" || r.payloadVariant.case === "wantConfigId") {
							t(e.id);
							return;
						}
						console.warn(`Packet ${e.id} of type ${r.payloadVariant.case} timed out`), n({
							id: e.id,
							error: D.Routing_Error.TIMEOUT
						});
					}
				}, this.timeout);
			})
		};
		this.queue.push(t);
	}
	remove(e) {
		this.lock ? setTimeout(() => this.remove(e), 100) : this.queue = this.queue.filter((t) => t.id !== e);
	}
	processAck(e) {
		this.ackNotifier.dispatch(e);
	}
	processError(e) {
		console.error(`Error received for packet ${e.id}: ${D.Routing_Error[e.error]}`), this.errorNotifier.dispatch(e);
	}
	wait(e) {
		let t = this.queue.find((t) => t.id === e);
		if (!t) throw Error("Packet does not exist");
		return t.promise;
	}
	async processQueue(e) {
		if (this.lock) return;
		this.lock = !0;
		let t = e.getWriter();
		try {
			for (; this.queue.filter((e) => !e.sent).length > 0;) {
				let e = this.queue.filter((e) => !e.sent)[0];
				if (e) {
					await new Promise((e) => setTimeout(e, 200));
					try {
						await t.write(e.data), e.sent = !0;
					} catch (n) {
						if (n?.code === "ECONNRESET" || n?.code === "ERR_INVALID_STATE") throw t.releaseLock(), this.lock = !1, n;
						console.error(`Error sending packet ${e.id}`, n);
					}
				}
			}
		} finally {
			t.releaseLock(), this.lock = !1;
		}
	}
}, pl = () => {
	let e = new Uint8Array([]), t = new TextDecoder();
	return new TransformStream({ transform(n, r) {
		e = new Uint8Array([...e, ...n]);
		let i = !1;
		for (; e.length !== 0 && !i;) {
			let n = e.findIndex((e) => e === 148);
			if (e[n + 1] === 195) {
				e.subarray(0, n).length && (r.enqueue({
					type: "debug",
					data: t.decode(e.subarray(0, n))
				}), e = e.subarray(n));
				let a = e[2], o = e[3];
				if (a !== void 0 && o !== void 0 && e.length >= 4 + (a << 8) + o) {
					let t = e.subarray(4, 4 + (a << 8) + o), n = t.findIndex((e) => e === 148);
					n !== -1 && t[n + 1] === 195 ? (console.warn(`⚠️ Malformed packet found, discarding: ${e.subarray(0, n - 1).toString()}`), e = e.subarray(n)) : (e = e.subarray(3 + (a << 8) + o + 1), r.enqueue({
						type: "packet",
						data: t
					}));
				} else i = !0;
			} else i = !0;
		}
	} });
}, ml = () => new TransformStream({ transform(e, t) {
	let n = e.length, r = new Uint8Array([
		148,
		195,
		n >> 8 & 255,
		n & 255
	]);
	t.enqueue(new Uint8Array([...r, ...e]));
} }), hl = class {
	constructor(e) {
		this.sendRaw = e, this.rxBuffer = [], this.txBuffer = [], this.textEncoder = new TextEncoder(), this.counter = 0;
	}
	async downloadFile(e) {
		return await this.sendCommand(E.XModem_Control.STX, this.textEncoder.encode(e), 0);
	}
	async uploadFile(e, t) {
		for (let e = 0; e < t.length; e += 128) this.txBuffer.push(t.slice(e, e + 128));
		return await this.sendCommand(E.XModem_Control.SOH, this.textEncoder.encode(e), 0);
	}
	async sendCommand(e, t, n, r) {
		let i = v(D.ToRadioSchema, { payloadVariant: {
			case: "xmodemPacket",
			value: {
				buffer: t,
				control: e,
				seq: n,
				crc16: r
			}
		} });
		return await this.sendRaw(y(D.ToRadioSchema, i));
	}
	async handlePacket(e) {
		switch (await new Promise((e) => setTimeout(e, 100)), e.control) {
			case E.XModem_Control.NUL: break;
			case E.XModem_Control.SOH: return this.counter = e.seq, this.validateCrc16(e) ? (this.rxBuffer[this.counter] = e.buffer, this.sendCommand(E.XModem_Control.ACK)) : await this.sendCommand(E.XModem_Control.NAK, void 0, e.seq);
			case E.XModem_Control.STX:
			case E.XModem_Control.EOT: break;
			case E.XModem_Control.ACK:
				if (this.counter++, this.txBuffer[this.counter - 1]) return this.sendCommand(E.XModem_Control.SOH, this.txBuffer[this.counter - 1], this.counter, ke(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
				if (this.counter === this.txBuffer.length + 1) return this.sendCommand(E.XModem_Control.EOT);
				this.clear();
				break;
			case E.XModem_Control.NAK: return this.sendCommand(E.XModem_Control.SOH, this.txBuffer[this.counter], this.counter, ke(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
			case E.XModem_Control.CAN:
				this.clear();
				break;
			case E.XModem_Control.CTRLZ:
		}
		return Promise.resolve(0);
	}
	validateCrc16(e) {
		return ke(e.buffer) === e.crc16;
	}
	clear() {
		this.counter = 0, this.rxBuffer = [], this.txBuffer = [];
	}
}, gl = be({
	EventSystem: () => ul,
	Queue: () => fl,
	Xmodem: () => hl,
	fromDeviceStream: () => pl,
	toDeviceStream: () => ml
}), _l = (e) => new WritableStream({ write(t) {
	switch (t.type) {
		case "status": {
			let { status: n, reason: r } = t.data;
			e.updateDeviceStatus(n), e.log.info(j[j.ConnectionStatus], `🔗 ${Kc[n]} ${r ? `(${r})` : ""}`);
			break;
		}
		case "debug": break;
		case "packet": {
			let n;
			try {
				n = ai(D.FromRadioSchema, t.data);
			} catch (t) {
				e.log.error(j[j.HandleFromRadio], "⚠️  Received undecodable packet", t);
				break;
			}
			switch (e.events.onFromRadio.dispatch(n), n.payloadVariant.case) {
				case "packet":
					try {
						e.handleMeshPacket(n.payloadVariant.value);
					} catch (t) {
						e.log.error(j[j.HandleFromRadio], "⚠️  Unable to handle mesh packet", t);
					}
					break;
				case "myInfo":
					e.events.onMyNodeInfo.dispatch(n.payloadVariant.value), e.log.info(j[j.HandleFromRadio], "📱 Received Node info for this device");
					break;
				case "nodeInfo":
					e.log.info(j[j.HandleFromRadio], `📱 Received Node Info packet for node: ${n.payloadVariant.value.num}`), e.events.onNodeInfoPacket.dispatch(n.payloadVariant.value), n.payloadVariant.value.position && e.events.onPositionPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: Jc.Primary,
						data: n.payloadVariant.value.position
					}), n.payloadVariant.value.user && e.events.onUserPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: Jc.Primary,
						data: n.payloadVariant.value.user
					});
					break;
				case "config":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(j[j.HandleFromRadio], `💾 Received Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(j[j.HandleFromRadio], "⚠️ Received Config packet of variant: UNK"), e.events.onConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "logRecord":
					e.log.trace(j[j.HandleFromRadio], "Received onLogRecord"), e.events.onLogRecord.dispatch(n.payloadVariant.value);
					break;
				case "configCompleteId":
					n.payloadVariant.value !== e.configId && e.log.error(j[j.HandleFromRadio], `❌ Invalid config id received from device, expected ${e.configId} but received ${n.payloadVariant.value}`), e.log.info(j[j.HandleFromRadio], `⚙️ Valid config id received from device: ${e.configId}`), e.updateDeviceStatus(Kc.DeviceConfigured);
					break;
				case "rebooted":
					e.configure().catch(() => {});
					break;
				case "moduleConfig":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(j[j.HandleFromRadio], `💾 Received Module Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(j[j.HandleFromRadio], "⚠️ Received Module Config packet of variant: UNK"), e.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "channel":
					e.log.trace(j[j.HandleFromRadio], `🔐 Received Channel: ${n.payloadVariant.value.index}`), e.events.onChannelPacket.dispatch(n.payloadVariant.value);
					break;
				case "queueStatus":
					e.log.trace(j[j.HandleFromRadio], `🚧 Received Queue Status: ${n.payloadVariant.value}`), e.events.onQueueStatus.dispatch(n.payloadVariant.value);
					break;
				case "xmodemPacket":
					e.xModem.handlePacket(n.payloadVariant.value);
					break;
				case "metadata":
					Number.parseFloat(n.payloadVariant.value.firmwareVersion) < Dc.minFwVer && e.log.fatal(j[j.HandleFromRadio], `Device firmware outdated. Min supported: ${Dc.minFwVer} got : ${n.payloadVariant.value.firmwareVersion}`), e.log.debug(j[j.GetMetadata], "🏷️ Received metadata packet"), e.events.onDeviceMetadataPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: 0,
						to: 0,
						type: "direct",
						channel: Jc.Primary,
						data: n.payloadVariant.value
					});
					break;
				case "mqttClientProxyMessage": break;
				case "clientNotification":
					e.log.trace(j[j.HandleFromRadio], `📣 Received ClientNotification: ${n.payloadVariant.value.message}`), e.events.onClientNotificationPacket.dispatch(n.payloadVariant.value);
					break;
				default: e.log.warn(j[j.HandleFromRadio], `⚠️ Unhandled payload variant: ${n.payloadVariant.case}`);
			}
		}
	}
} }), vl = class {
	constructor(e, t) {
		this.log = new Gc({
			name: "iMeshDevice",
			prettyLogTemplate: "{{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	[{{name}}]	"
		}), this.transport = e, this.deviceStatus = Kc.DeviceDisconnected, this.isConfigured = !1, this.pendingSettingsChanges = !1, this.myNodeInfo = v(D.MyNodeInfoSchema), this.configId = t ?? this.generateRandId(), this.queue = new fl(), this.events = new ul(), this.xModem = new hl(this.sendRaw.bind(this)), this.events.onDeviceStatus.subscribe((e) => {
			this.deviceStatus = e, e === Kc.DeviceConfigured ? this.isConfigured = !0 : e === Kc.DeviceConfiguring ? this.isConfigured = !1 : e === Kc.DeviceDisconnected && (this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete());
		}), this.events.onMyNodeInfo.subscribe((e) => {
			this.myNodeInfo = e;
		}), this.events.onPendingSettingsChange.subscribe((e) => {
			this.pendingSettingsChanges = e;
		}), this.transport.fromDevice.pipeTo(_l(this));
	}
	async sendText(e, t, n, r, i, a) {
		this.log.debug(j[j.SendText], `📤 Sending message to ${t ?? "broadcast"} on channel ${r?.toString() ?? 0}`);
		let o = new TextEncoder();
		return await this.sendPacket(o.encode(e), T.PortNum.TEXT_MESSAGE_APP, t ?? "broadcast", r, n, !1, !0, i, a);
	}
	sendWaypoint(e, t, n) {
		return this.log.debug(j[j.SendWaypoint], `📤 Sending waypoint to ${t} on channel ${n?.toString() ?? 0}`), e.id = this.generateRandId(), this.sendPacket(y(D.WaypointSchema, e), T.PortNum.WAYPOINT_APP, t, n, !0, !1);
	}
	async sendPacket(e, t, n, r = Jc.Primary, i = !0, a = !0, o = !1, s, c) {
		this.log.trace(j[j.SendPacket], `📤 Sending ${T.PortNum[t]} to ${n}`);
		let l = v(D.MeshPacketSchema, {
			payloadVariant: {
				case: "decoded",
				value: {
					payload: e,
					portnum: t,
					wantResponse: a,
					emoji: c,
					replyId: s,
					dest: 0,
					requestId: 0,
					source: 0
				}
			},
			from: this.myNodeInfo.myNodeNum,
			to: n === "broadcast" ? Dc.broadcastNum : n === "self" ? this.myNodeInfo.myNodeNum : n,
			id: this.generateRandId(),
			wantAck: i,
			channel: r
		}), u = v(D.ToRadioSchema, { payloadVariant: {
			case: "packet",
			value: l
		} });
		return o && (l.rxTime = Math.trunc(Date.now() / 1e3), this.handleMeshPacket(l)), await this.sendRaw(y(D.ToRadioSchema, u), l.id);
	}
	async sendRaw(e, t = this.generateRandId()) {
		if (e.length > 512) throw Error("Message longer than 512 bytes, it will not be sent!");
		return this.queue.push({
			id: t,
			data: e
		}), await this.queue.processQueue(this.transport.toDevice), this.queue.wait(t);
	}
	async setConfig(e) {
		this.log.debug(j[j.SetConfig], `⚙️ Setting config, Variant: ${e.payloadVariant.case ?? "Unknown"}`), this.pendingSettingsChanges || await this.beginEditSettings();
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setConfig",
			value: e
		} });
		return this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async setModuleConfig(e) {
		this.log.debug(j[j.SetModuleConfig], "⚙️ Setting module config");
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setModuleConfig",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async setCannedMessages(e) {
		this.log.debug(j[j.SetCannedMessages], "⚙️ Setting CannedMessages");
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setCannedMessageModuleMessages",
			value: e.messages
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async setOwner(e) {
		this.log.debug(j[j.SetOwner], "👤 Setting owner");
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setOwner",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async setChannel(e) {
		this.log.debug(j[j.SetChannel], `📻 Setting Channel: ${e.index}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async enterDfuMode() {
		this.log.debug(j[j.EnterDfuMode], "🔌 Entering DFU mode");
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "enterDfuModeRequest",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async setPosition(e) {
		return await this.sendPacket(y(D.PositionSchema, e), T.PortNum.POSITION_APP, "self");
	}
	async setFixedPosition(e, t) {
		let n = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setFixedPosition",
			value: v(D.PositionSchema, {
				latitudeI: Math.floor(e / 1e-7),
				longitudeI: Math.floor(t / 1e-7)
			})
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, n), T.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async removeFixedPosition() {
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "removeFixedPosition",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async getChannel(e) {
		this.log.debug(j[j.GetChannel], `📻 Requesting Channel: ${e}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "getChannelRequest",
			value: e + 1
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async getConfig(e) {
		this.log.debug(j[j.GetConfig], "⚙️ Requesting config");
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "getConfigRequest",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async getModuleConfig(e) {
		this.log.debug(j[j.GetModuleConfig], "⚙️ Requesting module config");
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "getModuleConfigRequest",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async getOwner() {
		this.log.debug(j[j.GetOwner], "👤 Requesting owner");
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "getOwnerRequest",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async getMetadata(e) {
		this.log.debug(j[j.GetMetadata], `🏷️ Requesting metadata from ${e}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "getDeviceMetadataRequest",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, e, Jc.Admin);
	}
	async clearChannel(e) {
		this.log.debug(j[j.ClearChannel], `📻 Clearing Channel ${e}`);
		let t = v(pi.ChannelSchema, {
			index: e,
			role: pi.Channel_Role.DISABLED
		}), n = v(k.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: t
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, n), T.PortNum.ADMIN_APP, "self");
	}
	async beginEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!0);
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "beginEditSettings",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async commitEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!1);
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "commitEditSettings",
			value: !0
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async resetNodes() {
		this.log.debug(j[j.ResetNodes], "📻 Resetting NodeDB");
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "nodedbReset",
			value: 1
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async removeNodeByNum(e) {
		this.log.debug(j[j.RemoveNodeByNum], `📻 Removing Node ${e} from NodeDB`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "removeByNodenum",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async shutdown(e) {
		this.log.debug(j[j.Shutdown], `🔌 Shutting down ${e > 2 ? "now" : `in ${e} seconds`}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "shutdownSeconds",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async reboot(e) {
		this.log.debug(j[j.Reboot], `🔌 Rebooting node ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "rebootSeconds",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async rebootOta(e) {
		this.log.debug(j[j.RebootOta], `🔌 Rebooting into OTA mode ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = v(k.AdminMessageSchema, { payloadVariant: {
			case: "rebootOtaSeconds",
			value: e
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, t), T.PortNum.ADMIN_APP, "self");
	}
	async factoryResetDevice() {
		this.log.debug(j[j.FactoryReset], "♻️ Factory resetting device");
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetDevice",
			value: 1
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	async factoryResetConfig() {
		this.log.debug(j[j.FactoryReset], "♻️ Factory resetting config");
		let e = v(k.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetConfig",
			value: 1
		} });
		return await this.sendPacket(y(k.AdminMessageSchema, e), T.PortNum.ADMIN_APP, "self");
	}
	configure() {
		this.log.debug(j[j.Configure], "⚙️ Requesting device configuration"), this.updateDeviceStatus(Kc.DeviceConfiguring);
		let e = v(D.ToRadioSchema, { payloadVariant: {
			case: "wantConfigId",
			value: this.configId
		} });
		return this.sendRaw(y(D.ToRadioSchema, e)).catch((e) => {
			throw this.deviceStatus === Kc.DeviceDisconnected ? Error("Device connection lost") : e;
		});
	}
	heartbeat() {
		this.log.debug(j[j.Ping], "❤️ Send heartbeat ping to radio");
		let e = v(D.ToRadioSchema, { payloadVariant: {
			case: "heartbeat",
			value: {}
		} });
		return this.sendRaw(y(D.ToRadioSchema, e));
	}
	setHeartbeatInterval(e) {
		this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this._heartbeatIntervalId = setInterval(() => {
			this.heartbeat().catch((e) => {
				this.log.error(j[j.Ping], `⚠️ Unable to send heartbeat: ${e.message}`);
			});
		}, e);
	}
	async traceRoute(e) {
		let t = v(D.RouteDiscoverySchema, { route: [] });
		return await this.sendPacket(y(D.RouteDiscoverySchema, t), T.PortNum.TRACEROUTE_APP, e);
	}
	async requestPosition(e) {
		return await this.sendPacket(/* @__PURE__ */ new Uint8Array(), T.PortNum.POSITION_APP, e);
	}
	updateDeviceStatus(e) {
		e !== this.deviceStatus && this.events.onDeviceStatus.dispatch(e);
	}
	generateRandId() {
		let e = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1));
		if (!e[0]) throw Error("Cannot generate CSPRN");
		return Math.floor(e[0] * 2 ** -32 * 1e9);
	}
	complete() {
		this.queue.clear();
	}
	async disconnect() {
		this.log.debug(j[j.Disconnect], "🔌 Disconnecting from device"), this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete(), await this.transport.toDevice.close(), await this.transport.disconnect();
	}
	handleMeshPacket(e) {
		switch (this.events.onMeshPacket.dispatch(e), e.from !== this.myNodeInfo.myNodeNum && this.events.onMeshHeartbeat.dispatch(/* @__PURE__ */ new Date()), e.payloadVariant.case) {
			case "decoded":
				this.handleDecodedPacket(e.payloadVariant.value, e);
				break;
			case "encrypted":
				this.log.debug(j[j.HandleMeshPacket], "🔐 Device received encrypted data packet, ignoring.");
				break;
			default: throw Error(`Unhandled case ${e.payloadVariant.case}`);
		}
	}
	handleDecodedPacket(e, t) {
		let n, r, i = {
			id: t.id,
			rxTime: /* @__PURE__ */ new Date(t.rxTime * 1e3),
			type: t.to === Dc.broadcastNum ? "broadcast" : "direct",
			from: t.from,
			to: t.to,
			channel: t.channel
		};
		switch (this.log.trace(j[j.HandleMeshPacket], `📦 Received ${T.PortNum[e.portnum]} packet`), e.portnum) {
			case T.PortNum.TEXT_MESSAGE_APP:
				this.events.onMessagePacket.dispatch({
					...i,
					data: new TextDecoder().decode(e.payload)
				});
				break;
			case T.PortNum.REMOTE_HARDWARE_APP:
				this.events.onRemoteHardwarePacket.dispatch({
					...i,
					data: ai(dc.HardwareMessageSchema, e.payload)
				});
				break;
			case T.PortNum.POSITION_APP:
				this.events.onPositionPacket.dispatch({
					...i,
					data: ai(D.PositionSchema, e.payload)
				});
				break;
			case T.PortNum.NODEINFO_APP:
				this.events.onUserPacket.dispatch({
					...i,
					data: ai(D.UserSchema, e.payload)
				});
				break;
			case T.PortNum.ROUTING_APP:
				switch (r = ai(D.RoutingSchema, e.payload), this.events.onRoutingPacket.dispatch({
					...i,
					data: r
				}), r.variant.case) {
					case "errorReason":
						r.variant.value === D.Routing_Error.NONE ? this.queue.processAck(e.requestId) : this.queue.processError({
							id: e.requestId,
							error: r.variant.value
						});
						break;
					case "routeReply":
					case "routeRequest": break;
					default: throw Error(`Unhandled case ${r.variant.case}`);
				}
				break;
			case T.PortNum.ADMIN_APP:
				switch (n = ai(k.AdminMessageSchema, e.payload), n.payloadVariant.case) {
					case "getChannelResponse":
						this.events.onChannelPacket.dispatch(n.payloadVariant.value);
						break;
					case "getOwnerResponse":
						this.events.onUserPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getConfigResponse":
						this.events.onConfigPacket.dispatch(n.payloadVariant.value);
						break;
					case "getModuleConfigResponse":
						this.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
						break;
					case "getDeviceMetadataResponse":
						this.log.debug(j[j.GetMetadata], `🏷️ Received metadata packet from ${e.source}`), this.events.onDeviceMetadataPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getCannedMessageModuleMessagesResponse":
						this.log.debug(j[j.GetMetadata], "🥫 Received CannedMessage Module Messages response packet"), this.events.onCannedMessageModulePacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					default: this.log.error(j[j.HandleMeshPacket], `⚠️ Received unhandled AdminMessage, type ${n.payloadVariant.case ?? "undefined"}`, e.payload);
				}
				break;
			case T.PortNum.WAYPOINT_APP:
				this.events.onWaypointPacket.dispatch({
					...i,
					data: ai(D.WaypointSchema, e.payload)
				});
				break;
			case T.PortNum.AUDIO_APP:
				this.events.onAudioPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.DETECTION_SENSOR_APP:
				this.events.onDetectionSensorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.REPLY_APP:
				this.events.onPingPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.IP_TUNNEL_APP:
				this.events.onIpTunnelPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.PAXCOUNTER_APP:
				this.events.onPaxcounterPacket.dispatch({
					...i,
					data: ai(ec.PaxcountSchema, e.payload)
				});
				break;
			case T.PortNum.SERIAL_APP:
				this.events.onSerialPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.STORE_FORWARD_APP:
				this.events.onStoreForwardPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.RANGE_TEST_APP:
				this.events.onRangeTestPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.TELEMETRY_APP:
				this.events.onTelemetryPacket.dispatch({
					...i,
					data: ai(Ya.TelemetrySchema, e.payload)
				});
				break;
			case T.PortNum.ZPS_APP:
				this.events.onZpsPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.SIMULATOR_APP:
				this.events.onSimulatorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.TRACEROUTE_APP:
				this.events.onTraceRoutePacket.dispatch({
					...i,
					data: ai(D.RouteDiscoverySchema, e.payload)
				});
				break;
			case T.PortNum.NEIGHBORINFO_APP:
				this.events.onNeighborInfoPacket.dispatch({
					...i,
					data: ai(D.NeighborInfoSchema, e.payload)
				});
				break;
			case T.PortNum.ATAK_PLUGIN:
				this.events.onAtakPluginPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.MAP_REPORT_APP:
				this.events.onMapReportPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.PRIVATE_APP:
				this.events.onPrivatePacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case T.PortNum.ATAK_FORWARDER:
				this.events.onAtakForwarderPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			default: throw Error(`Unhandled case ${e.portnum}`);
		}
	}
}, yl = /* @__PURE__ */ new Map();
async function bl(e, t) {
	(e.readable || e.writable) && (await yl.get(e)?.disconnect(), await xl(e)), await e.open({ baudRate: t });
}
async function xl(e) {
	if (e) try {
		e.readable && !e.readable.locked && await e.readable.cancel().catch(() => {}), e.writable && !e.writable.locked && await e.writable.abort().catch(() => {}), (e.readable || e.writable) && await e.close();
	} catch {}
}
var Sl = class e {
	static async create(t = 115200) {
		let n = await navigator.serial.requestPort();
		return await bl(n, t), new e(n);
	}
	static async createFromPort(t, n = 115200) {
		return await bl(t, n), new e(t);
	}
	constructor(e) {
		if (!e.readable || !e.writable) throw Error("Stream not accessible");
		this.connection = e, this.lastStatus = A.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.abort = new AbortController(), yl.set(e, this);
		let t = gl.toDeviceStream();
		this.pipe = t.readable.pipeTo(e.writable, { signal: this.abort.signal }).catch(() => {
			this.abort.signal.aborted || this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "write-error");
		}), this._toDevice = t.writable, this._fromDevice = new ReadableStream({
			start: async (t) => {
				this.ctrl = t, this.emitStatus(A.DeviceStatusEnum.DeviceConnecting), this.reader = e.readable.pipeThrough(gl.fromDeviceStream()).getReader(), this.onOsDisconnect = (t) => t.port === e && this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "serial-disconnected"), navigator.serial.addEventListener("disconnect", this.onOsDisconnect), this.emitStatus(A.DeviceStatusEnum.DeviceConnected);
				try {
					for (;;) {
						let { value: e, done: n } = await this.reader.read();
						if (n) break;
						t.enqueue(e);
					}
					t.close();
				} catch (e) {
					if (!this.closingByUser) {
						this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "read-error");
						try {
							t.error(e instanceof Error ? e : Error(String(e)));
						} catch {}
					}
				} finally {
					try {
						this.reader.releaseLock();
					} catch {}
					navigator.serial.removeEventListener("disconnect", this.onOsDisconnect);
				}
			},
			cancel: () => this.disconnect()
		});
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	emitStatus(e, t) {
		if (e !== this.lastStatus) {
			this.lastStatus = e;
			try {
				this.ctrl?.enqueue({
					type: "status",
					data: {
						status: e,
						reason: t
					}
				});
			} catch {}
		}
	}
	async disconnect() {
		if (this.closed) return this.closed;
		this.closingByUser = !0;
		let e = this.connection;
		return this.closed = (async () => {
			let t = (e) => Promise.race([Promise.resolve(e).catch(() => {}), new Promise((e) => setTimeout(e, 1500))]);
			this.abort.abort(), await t(this.reader?.cancel()), await t(this.pipe), await t(xl(e)), yl.delete(e), this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "user");
		})(), this.closed;
	}
};
// node_modules/@meshtastic/transport-web-bluetooth/dist/mod.js
function Cl(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var wl = class e {
	static {
		this.ToRadioUuid = "f75c76d2-129e-4dad-a1dd-7866124401e7";
	}
	static {
		this.FromRadioUuid = "2c55e69e-4993-11ed-b878-0242ac120002";
	}
	static {
		this.FromNumUuid = "ed9da18c-a800-4f66-a670-aa7547e34453";
	}
	static {
		this.ServiceUuid = "6ba1b218-15a8-461f-9fa8-5dcae273eafd";
	}
	static async create() {
		let t = await navigator.bluetooth.requestDevice({ filters: [{ services: [e.ServiceUuid] }] });
		return await e.prepareConnection(t);
	}
	static async createFromDevice(t) {
		return await e.prepareConnection(t);
	}
	static async prepareConnection(t) {
		let n = await t.gatt?.connect();
		if (!n) throw Error("Failed to connect to GATT server");
		let r = await n.getPrimaryService(e.ServiceUuid), i = await r.getCharacteristic(e.ToRadioUuid), a = await r.getCharacteristic(e.FromRadioUuid), o = await r.getCharacteristic(e.FromNumUuid);
		if (!i || !a || !o) throw Error("Failed to find required characteristics");
		return new e(i, a, o, n);
	}
	constructor(e, t, n, r) {
		this.lastStatus = A.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.reading = !1, this.onGattDisconnected = () => {
			this.closingByUser || this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "gatt-disconnected");
		}, this.onFromNumChanged = () => {
			this.readFromRadio();
		}, this.toRadioCharacteristic = e, this.fromRadioCharacteristic = t, this.fromNumCharacteristic = n, this.gattServer = r, this._fromDevice = new ReadableStream({ start: async (e) => {
			this.fromDeviceController = e, this.emitStatus(A.DeviceStatusEnum.DeviceConnecting), this.gattServer.device.addEventListener("gattserverdisconnected", this.onGattDisconnected);
			try {
				await this.fromNumCharacteristic.startNotifications(), this.fromNumCharacteristic.addEventListener("characteristicvaluechanged", this.onFromNumChanged), this.emitStatus(A.DeviceStatusEnum.DeviceConnected), this.readFromRadio();
			} catch {
				this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "notify-failed"), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected);
			}
		} }), this._toDevice = new WritableStream({ write: async (e) => {
			try {
				let t = Cl(e);
				await this.toRadioCharacteristic.writeValue(t), this.readFromRadio();
			} catch (e) {
				throw this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "write-error"), e;
			}
		} });
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	disconnect() {
		try {
			this.closingByUser = !0, this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "user");
			try {
				this.fromNumCharacteristic.stopNotifications?.();
			} catch {}
			this.fromNumCharacteristic.removeEventListener("characteristicvaluechanged", this.onFromNumChanged), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected), this.gattServer.disconnect();
		} finally {
			this.closingByUser = !1;
		}
		return Promise.resolve();
	}
	async readFromRadio() {
		if (!this.reading) {
			this.reading = !0;
			try {
				let e = !0;
				for (; e && this.fromRadioCharacteristic;) {
					let t = await this.fromRadioCharacteristic.readValue();
					t.byteLength === 0 ? e = !1 : this.enqueue({
						type: "packet",
						data: new Uint8Array(t.buffer)
					});
				}
			} catch (e) {
				throw this.closingByUser || this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "read-error"), e;
			} finally {
				this.reading = !1;
			}
		}
	}
	emitStatus(e, t) {
		e !== this.lastStatus && (this.lastStatus = e, this.fromDeviceController?.enqueue({
			type: "status",
			data: {
				status: e,
				reason: t
			}
		}));
	}
	enqueue(e) {
		this.fromDeviceController?.enqueue(e);
	}
}, Tl = 3e3, El = 7e3, Dl = 4e3;
function Ol(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var kl = class e {
	static async create(t, n) {
		let r = `${n ? "https" : "http"}://${t}`;
		return await fetch(`${r}/api/v1/toradio`, { method: "OPTIONS" }), new e(r);
	}
	constructor(e) {
		this.lastStatus = A.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.url = e, this.receiveBatchRequests = !1, this.fetchInterval = Tl, this.fetching = !1, this._toDevice = new WritableStream({ write: async (e) => {
			try {
				await this.writeToRadio(e);
			} catch (e) {
				if (!this.closingByUser) {
					this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
					return;
				}
				throw e;
			}
		} }), this._fromDevice = new ReadableStream({
			start: (e) => {
				this.fromDeviceController = e, this.emitStatus(A.DeviceStatusEnum.DeviceConnecting), this.safePoll(), this.interval = setInterval(() => void this.safePoll(), this.fetchInterval);
			},
			cancel: () => {
				this.interval && clearInterval(this.interval), this.interval = void 0;
			}
		});
	}
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(El)]);
			try {
				let t = await fetch(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status} ${t.statusText}`);
				this.emitStatus(A.DeviceStatusEnum.DeviceConnected), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
					type: "packet",
					data: new Uint8Array(e)
				});
			} finally {
				this.inflightReadController = void 0;
			}
		}
	}
	async writeToRadio(e) {
		try {
			let t = await fetch(`${this.url}/api/v1/toradio`, {
				method: "PUT",
				headers: { "Content-Type": "application/x-protobuf" },
				body: Ol(e),
				signal: AbortSignal.timeout(Dl)
			});
			if (!t.ok) throw Error(`toradio ${t.status} ${t.statusText}`);
		} catch (e) {
			if (!this.closingByUser) {
				this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
				return;
			}
			throw e;
		}
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	disconnect() {
		this.closingByUser = !0, this.interval && clearInterval(this.interval), this.interval = void 0, this.fetching = !1;
		try {
			this.inflightReadController?.abort();
		} catch {}
		return this.inflightReadController = void 0, this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, "user"), Promise.resolve();
	}
	emitStatus(e, t) {
		e !== this.lastStatus && (this.lastStatus = e, this.fromDeviceController?.enqueue({
			type: "status",
			data: {
				status: e,
				reason: t
			}
		}));
	}
	isTimeoutOrAbort(e) {
		return e instanceof DOMException && (e.name === "AbortError" || e.name === "TimeoutError") || e instanceof Error && (e.name === "AbortError" || e.name === "TimeoutError");
	}
	async safePoll() {
		if (!this.fetching) {
			this.fetching = !0;
			try {
				await this.readFromRadio();
			} catch (e) {
				this.closingByUser || this.emitStatus(A.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "read-timeout" : "read-error");
			} finally {
				this.fetching = !1;
			}
		}
	}
};
// node_modules/@bufbuild/protobuf/dist/esm/is-message.js
function Al(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
// node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var N;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(N ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
function jl() {
	let e = this.buf, t = this.pos, n = 0, r = 0;
	for (let i = 0; i < 28; i += 7) {
		let a = e[t++];
		if (n |= (a & 127) << i, !(a & 128)) {
			this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
			return;
		}
	}
	let i = e[t++];
	if (n |= (i & 15) << 28, r = (i & 112) >> 4, !(i & 128)) this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
	else {
		for (let i = 3; i <= 31; i += 7) {
			let a = e[t++];
			if (r |= (a & 127) << i, !(a & 128)) {
				this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
				return;
			}
		}
		throw Error("invalid varint");
	}
}
var Ml = 4294967296;
function Nl(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= Ml && (i += r / Ml | 0, r %= Ml);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? Rl(r, i) : Ll(r, i);
}
function Pl(e, t) {
	let n = Ll(e, t), r = n.hi & 0x80000000;
	r && (n = Rl(n.lo, n.hi));
	let i = Fl(n.lo, n.hi);
	return r ? "-" + i : i;
}
function Fl(e, t) {
	if ({lo: e, hi: t} = Il(e, t), t <= 2097151) return String(Ml * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + zl(o) + zl(a);
}
function Il(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function Ll(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function Rl(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, Ll(e, t);
}
var zl = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function Bl(e, t) {
	if (e >>> 0 < 128) t.push(e);
	else if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function Vl() {
	let e = this.buf[this.pos++];
	if (!(e & 128)) return this.assertBounds(), e;
	let t = e & 127;
	if (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
// node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js
var P = /*@__PURE__*/ Hl();
function Hl() {
	let e = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (globalThis.Deno || globalThis.Bun || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
		let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == "bigint" ? e : BigInt(e);
				if (r > n || r < t) throw Error(`invalid int64: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == "bigint" ? e : BigInt(e);
				if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
				return t;
			},
			enc(t) {
				return e.setBigInt64(0, this.parse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			uEnc(t) {
				return e.setBigInt64(0, this.uParse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0);
			}
		};
	}
	return {
		zero: "0",
		supported: !1,
		parse(e) {
			return typeof e != "string" && (e = e.toString()), Ul(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), Wl(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), Ul(e), Nl(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), Wl(e), Nl(e);
		},
		dec(e, t) {
			return Pl(e, t);
		},
		uDec(e, t) {
			return Fl(e, t);
		}
	};
}
function Ul(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function Wl(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/scalar.js
function Gl(e, t) {
	switch (e) {
		case N.STRING: return "";
		case N.BOOL: return !1;
		case N.DOUBLE:
		case N.FLOAT: return 0;
		case N.INT64:
		case N.UINT64:
		case N.SFIXED64:
		case N.FIXED64:
		case N.SINT64: return t ? "0" : P.zero;
		case N.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function Kl(e, t) {
	switch (e) {
		case N.BOOL: return t === !1;
		case N.STRING: return t === "";
		case N.BYTES: return t instanceof Uint8Array && !t.byteLength;
		case N.DOUBLE:
		case N.FLOAT: return Object.is(t, 0);
		default: return t == 0;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/unsafe.js
var ql = 2, Jl = Symbol.for("reflect unsafe local");
function Yl(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function Xl(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != ql) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !Kl(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function Zl(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function Ql(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function $l(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function eu(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, "__proto__", {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
function tu(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
function nu(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != ql) delete e[n];
	else switch (t.fieldKind) {
		case "map":
			e[n] = {};
			break;
		case "list":
			e[n] = [];
			break;
		case "enum":
			e[n] = t.enum.values[0].number;
			break;
		case "scalar": e[n] = Gl(t.scalar, t.longAsString);
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/guard.js
function ru(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function iu(e, t) {
	if (ru(e) && Jl in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function au(e, t) {
	if (ru(e) && Jl in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function ou(e, t) {
	return ru(e) && Jl in e && "desc" in e && ru(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/wrappers.js
function su(e) {
	return du(e.$typeName);
}
function cu(e) {
	let t = e.fields[0];
	return du(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function lu(e) {
	switch (e.typeName) {
		case "google.protobuf.Any":
		case "google.protobuf.Timestamp":
		case "google.protobuf.Duration":
		case "google.protobuf.FieldMask":
		case "google.protobuf.Struct":
		case "google.protobuf.Value":
		case "google.protobuf.ListValue": return !0;
		default: return cu(e);
	}
}
var uu = /*@__PURE__*/ new Set([
	"google.protobuf.DoubleValue",
	"google.protobuf.FloatValue",
	"google.protobuf.Int64Value",
	"google.protobuf.UInt64Value",
	"google.protobuf.Int32Value",
	"google.protobuf.UInt32Value",
	"google.protobuf.BoolValue",
	"google.protobuf.StringValue",
	"google.protobuf.BytesValue"
]);
function du(e) {
	return uu.has(e);
}
// node_modules/@bufbuild/protobuf/dist/esm/create.js
var fu = 999, pu = 998, mu = 2;
function F(e, t) {
	return Al(t, e) ? t : gu(e)(t);
}
var hu = /* @__PURE__ */ new WeakMap();
function gu(e) {
	let t = hu.get(e);
	return t === void 0 && (t = xu(e), hu.set(e, t)), t;
}
var _u = 0, vu = 1, yu = 2, bu = 3;
function xu(e) {
	let t = e.typeName, { properties: n, prototype: r } = Su(e);
	return (e) => {
		let i;
		r === void 0 ? i = { $typeName: t } : (i = Object.create(r), i.$typeName = t);
		for (let t = 0; t < n.length; t++) {
			let r = n[t], a = r.name, o = e?.[a];
			switch (r.kind) {
				case _u:
					o == null ? r.constant !== void 0 && (i[a] = r.constant) : i[a] = r.convert === void 0 ? o : r.convert(o);
					break;
				case vu:
					i[a] = r.convert !== void 0 && Array.isArray(o) ? o.map(r.convert) : o ?? [];
					break;
				case yu:
					if (r.convert === void 0 || !ru(o)) i[a] = o ?? {};
					else {
						let e = {}, t = Object.keys(o);
						for (let n = 0; n < t.length; n++) eu(e, t[n], r.convert(o[t[n]]));
						i[a] = e;
					}
					break;
				case bu: {
					let e = o;
					if (e?.case != null) {
						let t = r.convert.get(e.case);
						if (t !== void 0) {
							i[a] = {
								case: e.case,
								value: t(e.value)
							};
							break;
						}
					}
					i[a] = { case: void 0 };
					break;
				}
			}
		}
		return i;
	};
}
function Su(e) {
	let t = [], n = {}, r = Eu(e);
	for (let i of e.members) {
		let e = i.localName;
		if (i.kind == "oneof") t.push({
			name: e,
			kind: bu,
			constant: void 0,
			convert: Cu(i)
		});
		else switch (i.fieldKind) {
			case "message":
				t.push({
					name: e,
					kind: _u,
					constant: void 0,
					convert: wu(i)
				});
				break;
			case "list":
				t.push({
					name: e,
					kind: vu,
					constant: void 0,
					convert: i.listKind == "message" ? wu(i) ?? ((e) => e) : i.scalar == N.BYTES ? Tu : void 0
				});
				break;
			case "map":
				t.push({
					name: e,
					kind: yu,
					constant: void 0,
					convert: i.mapKind == "message" ? wu(i) ?? ((e) => e) : i.scalar == N.BYTES ? Tu : void 0
				});
				break;
			default: {
				let a = Du(i);
				t.push({
					name: e,
					kind: _u,
					constant: i.presence == mu ? a : void 0,
					convert: i.fieldKind == "scalar" && i.scalar == N.BYTES ? Tu : void 0
				}), r && (n[e] = a);
				break;
			}
		}
	}
	return {
		properties: t,
		prototype: r ? n : void 0
	};
}
function Cu(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.fields) {
		let e;
		n.fieldKind == "message" ? e = wu(n) : n.fieldKind == "scalar" && n.scalar == N.BYTES && (e = Tu), t.set(n.localName, e ?? ((e) => e));
	}
	return t;
}
function wu(e) {
	if (e.fieldKind == "message" && !e.oneof && cu(e.message)) return e.message.fields[0].scalar == N.BYTES ? Tu : void 0;
	if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return;
	let t = e.message, n;
	return (e) => !ru(e) || Al(e, t) ? e : (n ??= gu(t), n(e));
}
function Tu(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function Eu(e) {
	switch (e.file.edition) {
		case fu: return !1;
		case pu: return !0;
		default: return e.fields.some((e) => e.presence != mu && e.fieldKind != "message" && !e.oneof);
	}
}
function Du(e) {
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? Gl(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/error.js
var Ou = [
	"FieldValueInvalidError",
	"FieldListRangeError",
	"ForeignFieldError"
], I = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function ku(e) {
	return e instanceof Error && Ou.includes(e.name) && "field" in e && typeof e.field == "function";
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/text-encoding.js
var Au;
function ju(e) {
	Au = Object.assign(Object.assign({}, e), { encodeUtf8Into: e.encodeUtf8Into ?? Nu(e.encodeUtf8.bind(e)) });
}
function Mu() {
	if (!Au) {
		let e = globalThis;
		if (!e.TextEncoder || !e.TextDecoder) throw Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
		let t = new e.TextEncoder(), n = new e.TextDecoder("utf-8", { ignoreBOM: !0 }), r, i = {
			encodeUtf8(e) {
				return t.encode(e);
			},
			decodeUtf8(t, i) {
				return i ? (r ||= new e.TextDecoder("utf-8", {
					fatal: !0,
					ignoreBOM: !0
				}), r.decode(t)) : n.decode(t);
			},
			checkUtf8(e) {
				try {
					return encodeURIComponent(e), !0;
				} catch {
					return !1;
				}
			}
		};
		t.encodeInto && (i.encodeUtf8Into = t.encodeInto.bind(t));
		let a = String.prototype.isWellFormed;
		a && (i.checkUtf8 = (e) => a.call(e)), ju(i);
	}
	return Au;
}
function Nu(e) {
	return (t, n) => {
		let r = e(t);
		return n.set(r), { written: r.byteLength };
	};
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var L;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(L ||= {});
var Pu = class {
	constructor(e) {
		this.stackPos = [], this.encodeUtf8Into = e ? Nu(e) : Mu().encodeUtf8Into, this.buffer = Lu, this.viewCache = Ru, this.pos = 0;
	}
	ensureCapacity(e) {
		let t = this.pos + e;
		if (t > this.buffer.length) {
			let e = this.buffer.length || Fu;
			for (; e < t;) e *= 2;
			let n = new Uint8Array(e);
			this.pos > 0 && n.set(this.buffer), this.buffer = n;
		}
	}
	view() {
		let e = this.buffer, t = this.viewCache;
		if (t.byteLength === e.byteLength) return t;
		let n = new DataView(e.buffer);
		return this.viewCache = n, n;
	}
	finish() {
		let e = this.buffer.slice(0, this.pos);
		return this.pos = 0, this.stackPos = [], e;
	}
	fork() {
		return this.stackPos.push(this.pos), this.ensureCapacity(Iu), this.buffer[this.pos++] = 0, this;
	}
	join() {
		let e = this.stackPos.pop();
		if (e === void 0) throw Error("invalid state, fork stack empty");
		let t = this.pos - e - Iu, n = Bu(t);
		return n > Iu && (this.ensureCapacity(n - Iu), this.buffer.copyWithin(e + n, e + Iu, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
	}
	uint32(e) {
		if (Uu(e), this.ensureCapacity(5), e < 128) return this.buffer[this.pos++] = e, this;
		for (; e > 127;) this.buffer[this.pos++] = e & 127 | 128, e >>>= 7;
		return this.buffer[this.pos++] = e, this;
	}
	int32(e) {
		if (Hu(e), e >= 0) return this.uint32(e);
		this.ensureCapacity(10);
		for (let t = 0; t < 9; t++) this.buffer[this.pos++] = e & 127 | 128, e >>= 7;
		return this.buffer[this.pos++] = 1, this;
	}
	bool(e) {
		return this.ensureCapacity(1), this.buffer[this.pos++] = +!!e, this;
	}
	bytes(e) {
		return this.uint32(e.byteLength), this.raw(e);
	}
	string(e) {
		typeof e != "string" && (e = String(e));
		let t = e.length;
		if (t <= zu) {
			this.ensureCapacity(t + 1);
			let n = this.buffer, r = this.pos;
			n[r++] = t;
			let i = 0;
			for (; i < t; i++) {
				let t = e.charCodeAt(i);
				if (t > 127) break;
				n[r++] = t;
			}
			if (i == t) return this.pos = r, this;
		}
		this.ensureCapacity(t * 3 + 5);
		let n = Bu(t), r = this.buffer, i = this.pos, { written: a } = this.encodeUtf8Into(e, r.subarray(i + n)), o = Bu(a);
		return o != n && r.copyWithin(i + o, i + n, i + n + a), this.uint32(a), this.pos += a, this;
	}
	float(e) {
		return Wu(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
	}
	double(e) {
		return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
	}
	fixed32(e) {
		return Uu(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
	}
	sfixed32(e) {
		return Hu(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
	}
	sint32(e) {
		return Hu(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	sfixed64(e) {
		let t = P.enc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	fixed64(e) {
		let t = P.uEnc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	int64(e) {
		let t = P.enc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	sint64(e) {
		let t = P.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, i = (t.hi << 1 | t.lo >>> 31) ^ n;
		return this.writeVarint64(r, i);
	}
	uint64(e) {
		let t = P.uEnc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	writeVarint64(e, t) {
		this.ensureCapacity(10);
		let n = this.buffer, r = this.pos;
		for (let i = 0; i < 28; i += 7) {
			let a = e >>> i, o = !(!(a >>> 7) && t == 0);
			if (n[r++] = (o ? a | 128 : a) & 255, !o) return this.pos = r, this;
		}
		let i = e >>> 28 & 15 | (t & 7) << 4, a = !!(t >> 3);
		if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		for (let e = 3; e < 31; e += 7) {
			let i = t >>> e, a = !!(i >>> 7);
			if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		}
		return n[r++] = t >>> 31 & 1, this.pos = r, this;
	}
}, Fu = 128, Iu = 1, Lu = /* @__PURE__ */ new Uint8Array(), Ru = new DataView(Lu.buffer), zu = 32;
function Bu(e) {
	return e < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5;
}
var Vu = class {
	constructor(e, t = Mu().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64Lo = 0, this.varint64Hi = 0, this.varint64 = jl, this.uint32 = Vl, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.pos, t = this.uint32(), n = this.pos - e;
		if (n > 5 || n == 5 && this.buf[this.pos - 1] > 15) throw Error("illegal tag: varint overflows uint32");
		let r = t >>> 3, i = t & 7;
		if (r <= 0 || i > 5) throw Error("illegal tag: field no " + r + " wire type " + i);
		return [r, i];
	}
	skip(e, t, n = 100) {
		let r = this.pos;
		switch (e) {
			case L.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case L.Bit64: this.pos += 4;
			case L.Bit32:
				this.pos += 4;
				break;
			case L.LengthDelimited:
				let r = this.uint32();
				this.pos += r;
				break;
			case L.StartGroup:
				if (n <= 0) throw Error("maximum recursion depth reached");
				for (;;) {
					let [e, r] = this.tag();
					if (r === L.EndGroup) {
						if (t !== void 0 && e !== t) throw Error("invalid end group tag");
						break;
					}
					this.skip(r, e, n - 1);
				}
				break;
			default: throw Error("cant skip wire type " + e);
		}
		return this.assertBounds(), this.buf.subarray(r, this.pos);
	}
	assertBounds() {
		if (this.pos > this.len) throw RangeError("premature EOF");
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	int64() {
		return this.varint64(), P.dec(this.varint64Lo, this.varint64Hi);
	}
	uint64() {
		return this.varint64(), P.uDec(this.varint64Lo, this.varint64Hi);
	}
	sint64() {
		this.varint64();
		let e = this.varint64Lo, t = this.varint64Hi, n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, P.dec(e, t);
	}
	bool() {
		let e = this.buf[this.pos];
		return e < 128 ? (this.pos++, e !== 0) : (this.varint64(), this.varint64Lo !== 0 || this.varint64Hi !== 0);
	}
	fixed32() {
		return this.view.getUint32((this.pos += 4) - 4, !0);
	}
	sfixed32() {
		return this.view.getInt32((this.pos += 4) - 4, !0);
	}
	fixed64() {
		return P.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return P.dec(this.sfixed32(), this.sfixed32());
	}
	float() {
		return this.view.getFloat32((this.pos += 4) - 4, !0);
	}
	double() {
		return this.view.getFloat64((this.pos += 8) - 8, !0);
	}
	bytes() {
		let e = this.uint32(), t = this.pos;
		return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
	}
	string(e) {
		let t = this.uint32(), n = this.pos;
		this.pos += t, this.assertBounds();
		let r = this.buf;
		if (t <= zu) {
			let i = Array(t);
			for (let a = 0; a < t; a++) {
				let t = r[n + a];
				if (t > 127) return this.decodeUtf8(r.subarray(n, this.pos), e);
				i[a] = t;
			}
			return String.fromCharCode.apply(String, i);
		}
		return this.decodeUtf8(r.subarray(n, this.pos), e);
	}
};
function Hu(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > 0x7fffffff || e < -0x80000000) throw Error("invalid int32: " + e);
}
function Uu(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > 0xffffffff || e < 0) throw Error("invalid uint32: " + e);
}
function Wu(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) throw Error("invalid float32: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect-check.js
function Gu(e, t) {
	let n = e.fieldKind == "list" ? iu(t, e) : e.fieldKind == "map" ? au(t, e) : Ju(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${Qu(e)}, got ${R(t)}`;
			break;
		case "map":
			r = `expected ${$u(e)}, got ${R(t)}`;
			break;
		default: r = Xu(e, t, n);
	}
	return new I(e, r);
}
function Ku(e, t, n) {
	let r = Ju(e, n);
	if (r !== !0) return new I(e, `list item #${t + 1}: ${Xu(e, n, r)}`);
}
function qu(e, t, n) {
	let r = Yu(e.mapKey)(t);
	if (r !== !0) return new I(e, `invalid map key: ${Xu({ scalar: e.mapKey }, t, r)}`);
	let i = Ju(e, n);
	if (i !== !0) return new I(e, `map entry ${R(t)}: ${Xu(e, n, i)}`);
}
function Ju(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? ou(t, e.message) : e.enum.open ? Yu(N.INT32)(t) : e.enum.values.some((e) => e.number === t) : Yu(e.scalar)(t);
}
function Yu(e) {
	switch (e) {
		case N.DOUBLE: return (e) => typeof e == "number";
		case N.FLOAT: return (e) => typeof e == "number" ? !Number.isFinite(Math.fround(e)) && Number.isFinite(e) ? `${e.toFixed()} out of range` : !0 : !1;
		case N.INT32:
		case N.SFIXED32:
		case N.SINT32: return (e) => typeof e != "number" || !Number.isInteger(e) ? !1 : e > 0x7fffffff || e < -0x80000000 ? `${e.toFixed()} out of range` : !0;
		case N.FIXED32:
		case N.UINT32: return (e) => typeof e != "number" || !Number.isInteger(e) ? !1 : e > 0xffffffff || e < 0 ? `${e.toFixed()} out of range` : !0;
		case N.BOOL: return (e) => typeof e == "boolean";
		case N.STRING: return (e) => typeof e == "string" ? Mu().checkUtf8(e) || "invalid UTF8" : !1;
		case N.BYTES: return (e) => e instanceof Uint8Array;
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64: return (e) => {
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return P.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		};
		case N.FIXED64:
		case N.UINT64: return (e) => {
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return P.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		};
	}
}
function Xu(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${R(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${Zu(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${ed(e.scalar)}` + n;
}
function R(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : iu(e) ? Qu(e.field()) : au(e) ? $u(e.field()) : ou(e) ? Zu(e.desc) : Al(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function Zu(e) {
	return `ReflectMessage (${e.typeName})`;
}
function Qu(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${N[e.scalar]})`;
	}
}
function $u(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${N[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${N[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${N[e.mapKey]}, ${N[e.scalar]})`;
	}
}
function ed(e) {
	switch (e) {
		case N.STRING: return "string";
		case N.BOOL: return "boolean";
		case N.INT64:
		case N.SINT64:
		case N.SFIXED64: return "bigint (int64)";
		case N.UINT64:
		case N.FIXED64: return "bigint (uint64)";
		case N.BYTES: return "Uint8Array";
		case N.DOUBLE: return "number (float64)";
		case N.FLOAT: return "number (float32)";
		case N.FIXED32:
		case N.UINT32: return "number (uint32)";
		case N.INT32:
		case N.SFIXED32:
		case N.SINT32: return "number (int32)";
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/message.js
var td = 0;
function nd(e) {
	if (rd(e)) return {
		toMessage: (e) => id(e),
		toLocal: (e) => ad(e)
	};
	if (e.fieldKind == "message" && !e.oneof && cu(e.message)) {
		let t = e.message, n = t.fields[0].localName;
		return {
			toMessage: (e) => {
				let r = F(t);
				return e !== void 0 && (r[n] = e), r;
			},
			toLocal: (e) => e[n]
		};
	}
	let t = e.message;
	return {
		toMessage: (e) => e === void 0 ? F(t) : e,
		toLocal: (e) => e
	};
}
function rd(e) {
	return e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value";
}
function id(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (ru(e)) for (let n of Object.keys(e)) eu(t.fields, n, sd(e[n]));
	return t;
}
function ad(e) {
	let t = {};
	for (let n of Object.keys(e.fields)) eu(t, n, od(e.fields[n]));
	return t;
}
function od(e) {
	switch (e.kind.case) {
		case "structValue": return ad(e.kind.value);
		case "listValue": return e.kind.value.values.map(od);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function sd(e) {
	let t = {
		$typeName: "google.protobuf.Value",
		kind: { case: void 0 }
	};
	switch (typeof e) {
		case "number":
			t.kind = {
				case: "numberValue",
				value: e
			};
			break;
		case "string":
			t.kind = {
				case: "stringValue",
				value: e
			};
			break;
		case "boolean":
			t.kind = {
				case: "boolValue",
				value: e
			};
			break;
		case "object": if (e === null) t.kind = {
			case: "nullValue",
			value: td
		};
		else if (Array.isArray(e)) {
			let n = {
				$typeName: "google.protobuf.ListValue",
				values: []
			};
			if (Array.isArray(e)) for (let t of e) n.values.push(sd(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: id(e)
		};
	}
	return t;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect.js
function cd(e, t, n = !0) {
	return new ud(e, t, n);
}
var ld = /* @__PURE__ */ new WeakMap(), ud = class {
	get sortedFields() {
		let e = ld.get(this.desc);
		if (e) return e;
		let t = this.desc.fields.concat().sort((e, t) => e.number - t.number);
		return ld.set(this.desc, t), t;
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[Jl] = t ?? F(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return dd(this.message, e), Yl(this.message, e);
	}
	isSet(e) {
		return dd(this.message, e), Xl(this.message, e);
	}
	clear(e) {
		dd(this.message, e), nu(this.message, e);
	}
	get(e) {
		dd(this.message, e);
		let t = Ql(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[Jl] === t || this.lists.set(e, n = new fd(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[Jl] === t || this.maps.set(e, r = new pd(e, t, this.check)), r;
			case "message": return hd(e, t, this.check);
			case "scalar": return t === void 0 ? Gl(e.scalar, !1) : Sd(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (dd(this.message, e), this.check) {
			let n = Gu(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? md(e, t) : au(t) || iu(t) ? t[Jl] : Cd(e, t), $l(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function dd(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new I(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var fd = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[Jl] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : _d(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new I(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = Ku(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = gd(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = Ku(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(gd(this._field, e));
	}
	clear() {
		this._arr.splice(0, this._arr.length);
	}
	[Symbol.iterator]() {
		return this.values();
	}
	keys() {
		return this._arr.keys();
	}
	*values() {
		for (let e of this._arr) yield _d(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, _d(this._field, this._arr[e], this.check)];
	}
}, pd = class {
	constructor(e, t, n = !0) {
		this.obj = this[Jl] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = qu(this._field, e, t);
			if (n) throw n;
		}
		return eu(this.obj, bd(e), vd(this._field, t)), this;
	}
	delete(e) {
		let t = bd(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = tu(this.obj, bd(e));
		return t !== void 0 && (t = yd(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, bd(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield xd(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [xd(e[0], this._field.mapKey), yd(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield yd(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function md(e, t) {
	return ou(t) ? su(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? ad(t.message) : t.message : t;
}
function hd(e, t, n) {
	return t !== void 0 && (cu(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: Sd(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && ru(t) && (t = id(t))), new ud(e.message, t, n);
}
function gd(e, t) {
	return e.listKind == "message" ? md(e, t) : Cd(e, t);
}
function _d(e, t, n) {
	return e.listKind == "message" ? hd(e, t, n) : Sd(e, t);
}
function vd(e, t) {
	return e.mapKind == "message" ? md(e, t) : Cd(e, t);
}
function yd(e, t, n) {
	return e.mapKind == "message" ? hd(e, t, n) : t;
}
function bd(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function xd(e, t) {
	switch (t) {
		case N.STRING: return e;
		case N.INT32:
		case N.FIXED32:
		case N.UINT32:
		case N.SFIXED32:
		case N.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case N.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case N.UINT64:
		case N.FIXED64:
			try {
				return P.uParse(e);
			} catch {}
			break;
		default: try {
			return P.parse(e);
		} catch {}
	}
	return e;
}
function Sd(e, t) {
	switch (e.scalar) {
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = P.parse(t));
			break;
		case N.FIXED64:
		case N.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = P.uParse(t));
	}
	return t;
}
function Cd(e, t) {
	switch (e.scalar) {
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = P.parse(t));
			break;
		case N.FIXED64:
		case N.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = P.uParse(t));
	}
	return t;
}
// node_modules/@bufbuild/protobuf/dist/esm/clone.js
function wd(e, t) {
	return Td(cd(e, t)).message;
}
function Td(e) {
	let t = cd(e.desc);
	for (let n of e.fields) if (e.isSet(n)) switch (n.fieldKind) {
		case "list":
			let r = t.get(n);
			for (let t of e.get(n)) r.add(Ed(n, t));
			break;
		case "map":
			let i = t.get(n);
			for (let t of e.get(n).entries()) i.set(t[0], Ed(n, t[1]));
			break;
		default: t.set(n, Ed(n, e.get(n)));
	}
	let n = e.getUnknown();
	return n && n.length > 0 && t.setUnknown([...n]), t;
}
function Ed(e, t) {
	return e.message !== void 0 && ou(t) ? Td(t) : e.scalar == N.BYTES && t instanceof Uint8Array ? t.slice() : t;
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/base64-encoding.js
var Dd = Uint8Array.prototype.setFromBase64;
function Od(e) {
	let t = e.length, n = t - (t + 3 >> 2);
	!(t & 3) && e[t - 1] == "=" && (n -= e[t - 2] == "=" ? 2 : 1);
	let r = new Uint8Array(n), i = -1;
	if (Dd) try {
		let n = Dd.call(r, e);
		n.read == t && (i = n.written);
	} catch {}
	return i < 0 && (i = kd(r, e)), i == n ? r : r.subarray(0, i);
}
function kd(e, t) {
	let n = Ld(), r = 0, i = 0, a, o = 0;
	for (let s = 0; s < t.length; s++) {
		if (a = n[t.charCodeAt(s)], a === void 0) switch (t[s]) {
			case "=": i = 0;
			case "\n":
			case "\r":
			case "	":
			case " ": continue;
			default: throw Error("invalid base64 string");
		}
		switch (i) {
			case 0:
				o = a, i = 1;
				break;
			case 1:
				e[r++] = o << 2 | (a & 48) >> 4, o = a, i = 2;
				break;
			case 2:
				e[r++] = (o & 15) << 4 | (a & 60) >> 2, o = a, i = 3;
				break;
			case 3: e[r++] = (o & 3) << 6 | a, i = 0;
		}
	}
	if (i == 1) throw Error("invalid base64 string");
	return r;
}
var Ad = Uint8Array.prototype.toBase64, jd = {
	std: {
		alphabet: "base64",
		omitPadding: !1
	},
	std_raw: {
		alphabet: "base64",
		omitPadding: !0
	},
	url: {
		alphabet: "base64url",
		omitPadding: !0
	}
};
function Md(e, t = "std") {
	if (Ad) return Ad.call(e, jd[t]);
	let n = Id(t), r = t == "std", i = "", a = 0, o, s = 0;
	for (let t = 0; t < e.length; t++) switch (o = e[t], a) {
		case 0:
			i += n[o >> 2], s = (o & 3) << 4, a = 1;
			break;
		case 1:
			i += n[s | o >> 4], s = (o & 15) << 2, a = 2;
			break;
		case 2: i += n[s | o >> 6], i += n[o & 63], a = 0;
	}
	return a && (i += n[s], r && (i += "=", a == 1 && (i += "="))), i;
}
var Nd, Pd, Fd;
function Id(e) {
	return Nd || (Nd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Pd = Nd.slice(0, -2).concat("-", "_")), e == "url" ? Pd : Nd;
}
function Ld() {
	if (!Fd) {
		Fd = [];
		let e = Id("std");
		for (let t = 0; t < e.length; t++) Fd[e[t].charCodeAt(0)] = t;
		Fd[45] = e.indexOf("+"), Fd[95] = e.indexOf("/");
	}
	return Fd;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/names.js
function Rd(e) {
	let t = !1, n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		switch (i) {
			case "_":
				t = !0;
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				n.push(i), t = !1;
				break;
			default: t && (t = !1, i = i.toUpperCase()), n.push(i);
		}
	}
	return n.join("");
}
function zd(e) {
	return e.replace(/[A-Z]/g, (e) => "_" + e.toLowerCase());
}
var Bd = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function Vd(e) {
	return Bd.has(e) ? e + "$" : e;
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/restore-json-names.js
function Hd(e) {
	for (let t of e.field) Zl(t, "jsonName") || (t.jsonName = Rd(t.name));
	e.nestedType.forEach(Hd);
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/text-format.js
function Ud(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function Wd(e, t) {
	switch (e) {
		case N.STRING: return t;
		case N.BYTES: {
			let n = Gd(t);
			if (n === !1) throw Error(`cannot parse ${N[e]} default value: ${t}`);
			return n;
		}
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64: return P.parse(t);
		case N.UINT64:
		case N.FIXED64: return P.uParse(t);
		case N.DOUBLE:
		case N.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case N.BOOL: return t === "true";
		case N.INT32:
		case N.UINT32:
		case N.SINT32:
		case N.FIXED32:
		case N.SFIXED32: return parseInt(t, 10);
	}
}
function Gd(e) {
	let t = [], n = {
		tail: e,
		c: "",
		next() {
			return this.tail.length != 0 && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
		},
		take(e) {
			if (this.tail.length >= e) {
				let t = this.tail.substring(0, e);
				return this.tail = this.tail.substring(e), t;
			}
			return !1;
		}
	};
	for (; n.next();) if (n.c === "\\") {
		if (n.next()) switch (n.c) {
			case "\\":
				t.push(n.c.charCodeAt(0));
				break;
			case "b":
				t.push(8);
				break;
			case "f":
				t.push(12);
				break;
			case "n":
				t.push(10);
				break;
			case "r":
				t.push(13);
				break;
			case "t":
				t.push(9);
				break;
			case "v":
				t.push(11);
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 8);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "x": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "u": {
				let e = n.c, r = n.take(4);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				let a = /* @__PURE__ */ new Uint8Array(4);
				new DataView(a.buffer).setInt32(0, i, !0), t.push(a[0], a[1], a[2], a[3]);
				break;
			}
			case "U": {
				let e = n.c, r = n.take(8);
				if (r === !1) return !1;
				let i = P.uEnc(e + r), a = /* @__PURE__ */ new Uint8Array(8), o = new DataView(a.buffer);
				o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
				break;
			}
		}
	} else t.push(n.c.charCodeAt(0));
	return new Uint8Array(t);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/nested-types.js
function* Kd(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* Kd(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* Kd(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/registry.js
function qd(e, t) {
	return Jd([e, t]);
}
function Jd(e, t) {
	let n = Yd();
	if (!e.length) return n;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let r of e[0].file) t?.(r), vf(r, n);
		return n;
	}
	if ("$typeName" in e[0]) {
		let r = e[0], i = e[1], a = /* @__PURE__ */ new Set();
		function o(e) {
			let t = [];
			for (let r of e.dependency) {
				if (n.getFile(r) != null || a.has(r)) continue;
				let o = i(r);
				if (!o) throw Error(`Unable to resolve ${r}, imported by ${e.name}`);
				"kind" in o ? n.addFile(o, !1, !0) : (a.add(o.name), t.push(o));
			}
			return t.concat(...t.map(o));
		}
		for (let e of [r, ...o(r)].reverse()) t?.(e), vf(e, n);
	} else for (let t of e) for (let e of t.files) n.addFile(e);
	return n;
}
function Yd() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	return {
		kind: "registry",
		types: e,
		extendees: t,
		[Symbol.iterator]() {
			return e.values();
		},
		get files() {
			return n.values();
		},
		addFile(e, t, r) {
			if (n.set(e.proto.name, e), !t) for (let t of Kd(e)) this.add(t);
			if (r) for (let n of e.dependencies) this.addFile(n, t, r);
		},
		add(n) {
			if (n.kind == "extension") {
				let e = t.get(n.extendee.typeName);
				e || t.set(n.extendee.typeName, e = /* @__PURE__ */ new Map()), e.set(n.number, n);
			}
			e.set(n.typeName, n);
		},
		get(t) {
			return e.get(t);
		},
		getFile(e) {
			return n.get(e);
		},
		getMessage(t) {
			let n = e.get(t);
			return n?.kind == "message" ? n : void 0;
		},
		getEnum(t) {
			let n = e.get(t);
			return n?.kind == "enum" ? n : void 0;
		},
		getExtension(t) {
			let n = e.get(t);
			return n?.kind == "extension" ? n : void 0;
		},
		getExtensionFor(e, n) {
			return t.get(e.typeName)?.get(n);
		},
		getService(t) {
			let n = e.get(t);
			return n?.kind == "service" ? n : void 0;
		}
	};
}
var Xd = 998, Zd = 999, Qd = 9999, $d = 9, ef = 10, tf = 11, nf = 12, rf = 14, af = 3, of = 2, sf = 1, cf = 0, lf = 1, uf = 2, df = 3, ff = 1, pf = 2, mf = 1, hf = 2, gf = 1002, _f = {
	998: {
		fieldPresence: 1,
		enumType: 2,
		repeatedFieldEncoding: 2,
		utf8Validation: 3,
		messageEncoding: 1,
		jsonFormat: 2,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	999: {
		fieldPresence: 2,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	1e3: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	1001: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 1,
		defaultSymbolVisibility: 2,
		enforceProtoLimits: 1
	},
	1002: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 3,
		defaultSymbolVisibility: 4,
		enforceProtoLimits: 2
	}
};
function vf(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: Df(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: Of(e, t),
		enums: [],
		messages: [],
		extensions: [],
		services: [],
		toString() {
			return `file ${e.name}`;
		}
	}, r = /* @__PURE__ */ new Map(), i = {
		get(e) {
			return r.get(e);
		},
		add(e) {
			Hf(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) xf(r, n, void 0, t);
	for (let r of e.messageType) Sf(r, n, void 0, t, i);
	for (let r of e.service) Cf(r, n, t);
	yf(n, t);
	for (let e of r.values()) bf(e, t, i);
	for (let e of n.messages) bf(e, t, i), yf(e, t);
	t.addFile(n, !0);
}
function yf(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = Ef(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = Ef(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) yf(n, t);
	}
}
function bf(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => Tf(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = Pf(a, r), s = Ef(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) bf(r, t, n);
}
function xf(e, t, n, r) {
	var i, a;
	let o = kf(e.name, e.value), s = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: Mf(e, n, t),
		value: {},
		values: [],
		sharedPrefix: o,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	s.open = Rf(s), r.add(s);
	for (let t of e.value) {
		let e = t.name, n = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: s,
			name: e,
			localName: Vd(o == null ? e : e.substring(o.length)),
			number: t.number,
			jsonName: Af(t) ?? e,
			toString() {
				return `enum value ${s.typeName}.${e}`;
			}
		};
		s.values.push(n), (i = s.value)[a = t.number] ?? (i[a] = n);
	}
	(n?.nestedEnums ?? t.enums).push(s);
}
function Sf(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: Mf(e, n, t),
		fields: [],
		field: {},
		oneofs: [],
		members: [],
		nestedEnums: [],
		nestedMessages: [],
		nestedExtensions: [],
		toString() {
			return `message ${this.typeName}`;
		}
	};
	e.options?.mapEntry === !0 ? i.add(a) : ((n?.nestedMessages ?? t.messages).push(a), r.add(a));
	for (let n of e.enumType) xf(n, t, a, r);
	for (let n of e.nestedType) Sf(n, t, a, r, i);
}
function Cf(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: Mf(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = wf(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function wf(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(Nf(e.inputType)), a = n.getMessage(Nf(e.outputType));
	Hf(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), Hf(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: Vd(o.length ? Vd(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? cf,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function Tf(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: Vd(Rd(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function Ef(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: Ff(e, r, a, t),
		utf8Validation: Bf(e, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	}, s;
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = Mf(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, s = () => `extension ${a}`;
		let c = n.getMessage(Nf(e.extendee));
		Hf(c, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = c;
	} else {
		let n = t;
		Hf(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? Rd(e.name) : Vd(Rd(e.name)), o.jsonName = e.jsonName, s = () => `field ${n.typeName}.${e.name}`;
	}
	Object.defineProperty(o, "toString", {
		value: s,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
	let c = e.label, l = e.type, u = e.options?.jstype;
	if (c === af) {
		let r = l == tf ? i?.get(Nf(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = Lf(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", l) {
			case tf:
			case ef:
				o.listKind = "message", o.message = n.getMessage(Nf(e.typeName)), Hf(o.message), o.delimitedEncoding = zf(e, t);
				break;
			case rf:
				o.listKind = "enum", o.enum = n.getEnum(Nf(e.typeName)), Hf(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = l, o.longAsString = u == sf;
		}
		return o.packed = If(e, t), o;
	}
	switch (l) {
		case tf:
		case ef:
			o.fieldKind = "message", o.message = n.getMessage(Nf(e.typeName)), Hf(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = zf(e, t), o.getDefaultValue = () => void 0;
			break;
		case rf: {
			let t = n.getEnum(Nf(e.typeName));
			Hf(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(Nf(e.typeName)), o.getDefaultValue = () => Zl(e, "defaultValue") ? Ud(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = l, o.longAsString = u == sf, o.getDefaultValue = () => Zl(e, "defaultValue") ? Wd(l, e.defaultValue) : void 0;
	}
	return o;
}
function Df(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return Xd;
		case "proto3": return Zd;
		case "editions":
			if (e.edition === Qd) return gf;
			if (e.edition in _f) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function Of(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function kf(e, t) {
	let n = jf(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function Af(e) {
	let t;
	for (let n of e.options?.$unknown ?? []) {
		if (n.no !== 998 || n.wireType !== L.LengthDelimited) continue;
		let e = new Vu(new Vu(n.data).bytes());
		for (; e.pos < e.len;) {
			let [n, r] = e.tag();
			n === 1 && r === L.LengthDelimited ? t = e.string() : e.skip(r, n);
		}
	}
	return t;
}
function jf(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function Mf(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function Nf(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function Pf(e, t) {
	if (!Zl(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return Hf(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function Ff(e, t, n, r) {
	if (e.label == of) return df;
	if (e.label == af) return uf;
	if (t || e.proto3Optional || n) return lf;
	let i = Vf("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == uf && (e.type == tf || e.type == ef) ? lf : i;
}
function If(e, t) {
	if (e.label != af) return !1;
	switch (e.type) {
		case $d:
		case nf:
		case ef:
		case tf: return !1;
	}
	let n = e.options;
	return n && Zl(n, "packed") ? n.packed : ff == Vf("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function Lf(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return Hf(t && t.fieldKind == "scalar" && t.scalar != N.BYTES && t.scalar != N.FLOAT && t.scalar != N.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function Rf(e) {
	return mf == Vf("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function zf(e, t) {
	return e.type == ef || pf == Vf("messageEncoding", {
		proto: e,
		parent: t
	});
}
function Bf(e, t) {
	return hf == Vf("utf8Validation", {
		proto: e,
		parent: t
	});
}
function Vf(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return Vf(e, t.parent ?? t.file);
		let n = _f[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return Vf(e, t.parent);
}
function Hf(e, t) {
	if (!e) throw Error(t);
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/boot.js
function Uf(e) {
	let t = Wf(e);
	return t.messageType.forEach(Hd), qd(t, () => void 0).getFile(t.name);
}
function Wf(e) {
	return Object.assign(Object.create({
		syntax: "",
		edition: 0
	}), Object.assign(Object.assign({
		$typeName: "google.protobuf.FileDescriptorProto",
		dependency: [],
		publicDependency: [],
		weakDependency: [],
		optionDependency: [],
		service: [],
		extension: []
	}, e), {
		messageType: e.messageType.map(Gf),
		enumType: e.enumType.map(Jf)
	}));
}
function Gf(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(Kf) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(Gf) ?? [],
		enumType: e.enumType?.map(Jf) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function Kf(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? qf(e.options) : void 0 }));
}
function qf(e) {
	return Object.assign(Object.create({
		ctype: 0,
		packed: !1,
		jstype: 0,
		lazy: !1,
		unverifiedLazy: !1,
		deprecated: !1,
		weak: !1,
		debugRedact: !1,
		retention: 0
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, e), {
		targets: e.targets ?? [],
		editionDefaults: e.editionDefaults?.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e)) ?? [],
		uninterpretedOption: []
	}));
}
function Jf(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/message.js
function Yf(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var Xf = /*@__PURE__*/ Yf(/* @__PURE__ */ Uf({
	name: "google/protobuf/descriptor.proto",
	package: "google.protobuf",
	messageType: [
		{
			name: "FileDescriptorSet",
			field: [{
				name: "file",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.FileDescriptorProto"
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "FileDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "package",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "dependency",
					number: 3,
					type: 9,
					label: 3
				},
				{
					name: "public_dependency",
					number: 10,
					type: 5,
					label: 3
				},
				{
					name: "weak_dependency",
					number: 11,
					type: 5,
					label: 3
				},
				{
					name: "option_dependency",
					number: 15,
					type: 9,
					label: 3
				},
				{
					name: "message_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "service",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ServiceDescriptorProto"
				},
				{
					name: "extension",
					number: 7,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FileOptions"
				},
				{
					name: "source_code_info",
					number: 9,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.SourceCodeInfo"
				},
				{
					name: "syntax",
					number: 12,
					type: 9,
					label: 1
				},
				{
					name: "edition",
					number: 14,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			]
		},
		{
			name: "DescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "field",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "extension",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "nested_type",
					number: 3,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "extension_range",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ExtensionRange"
				},
				{
					name: "oneof_decl",
					number: 8,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.OneofDescriptorProto"
				},
				{
					name: "options",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MessageOptions"
				},
				{
					name: "reserved_range",
					number: 9,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ReservedRange"
				},
				{
					name: "reserved_name",
					number: 10,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 11,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "ExtensionRange",
				field: [
					{
						name: "start",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 2,
						type: 5,
						label: 1
					},
					{
						name: "options",
						number: 3,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.ExtensionRangeOptions"
					}
				]
			}, {
				name: "ReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "ExtensionRangeOptions",
			field: [
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				},
				{
					name: "declaration",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ExtensionRangeOptions.Declaration",
					options: { retention: 2 }
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "verification",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState",
					defaultValue: "UNVERIFIED",
					options: { retention: 2 }
				}
			],
			nestedType: [{
				name: "Declaration",
				field: [
					{
						name: "number",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "full_name",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "type",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "reserved",
						number: 5,
						type: 8,
						label: 1
					},
					{
						name: "repeated",
						number: 6,
						type: 8,
						label: 1
					}
				]
			}],
			enumType: [{
				name: "VerificationState",
				value: [{
					name: "DECLARATION",
					number: 0
				}, {
					name: "UNVERIFIED",
					number: 1
				}]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 3,
					type: 5,
					label: 1
				},
				{
					name: "label",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Label"
				},
				{
					name: "type",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Type"
				},
				{
					name: "type_name",
					number: 6,
					type: 9,
					label: 1
				},
				{
					name: "extendee",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "default_value",
					number: 7,
					type: 9,
					label: 1
				},
				{
					name: "oneof_index",
					number: 9,
					type: 5,
					label: 1
				},
				{
					name: "json_name",
					number: 10,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions"
				},
				{
					name: "proto3_optional",
					number: 17,
					type: 8,
					label: 1
				}
			],
			enumType: [{
				name: "Type",
				value: [
					{
						name: "TYPE_DOUBLE",
						number: 1
					},
					{
						name: "TYPE_FLOAT",
						number: 2
					},
					{
						name: "TYPE_INT64",
						number: 3
					},
					{
						name: "TYPE_UINT64",
						number: 4
					},
					{
						name: "TYPE_INT32",
						number: 5
					},
					{
						name: "TYPE_FIXED64",
						number: 6
					},
					{
						name: "TYPE_FIXED32",
						number: 7
					},
					{
						name: "TYPE_BOOL",
						number: 8
					},
					{
						name: "TYPE_STRING",
						number: 9
					},
					{
						name: "TYPE_GROUP",
						number: 10
					},
					{
						name: "TYPE_MESSAGE",
						number: 11
					},
					{
						name: "TYPE_BYTES",
						number: 12
					},
					{
						name: "TYPE_UINT32",
						number: 13
					},
					{
						name: "TYPE_ENUM",
						number: 14
					},
					{
						name: "TYPE_SFIXED32",
						number: 15
					},
					{
						name: "TYPE_SFIXED64",
						number: 16
					},
					{
						name: "TYPE_SINT32",
						number: 17
					},
					{
						name: "TYPE_SINT64",
						number: 18
					}
				]
			}, {
				name: "Label",
				value: [
					{
						name: "LABEL_OPTIONAL",
						number: 1
					},
					{
						name: "LABEL_REPEATED",
						number: 3
					},
					{
						name: "LABEL_REQUIRED",
						number: 2
					}
				]
			}]
		},
		{
			name: "OneofDescriptorProto",
			field: [{
				name: "name",
				number: 1,
				type: 9,
				label: 1
			}, {
				name: "options",
				number: 2,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.OneofOptions"
			}]
		},
		{
			name: "EnumDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "value",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumValueDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumOptions"
				},
				{
					name: "reserved_range",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange"
				},
				{
					name: "reserved_name",
					number: 5,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "EnumReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "EnumValueDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 2,
					type: 5,
					label: 1
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumValueOptions"
				}
			]
		},
		{
			name: "ServiceDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "method",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.MethodDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.ServiceOptions"
				}
			]
		},
		{
			name: "MethodDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "input_type",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "output_type",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MethodOptions"
				},
				{
					name: "client_streaming",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "server_streaming",
					number: 6,
					type: 8,
					label: 1,
					defaultValue: "false"
				}
			]
		},
		{
			name: "FileOptions",
			field: [
				{
					name: "java_package",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "java_outer_classname",
					number: 8,
					type: 9,
					label: 1
				},
				{
					name: "java_multiple_files",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: {}
				},
				{
					name: "java_generate_equals_and_hash",
					number: 20,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "java_string_check_utf8",
					number: 27,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "optimize_for",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FileOptions.OptimizeMode",
					defaultValue: "SPEED"
				},
				{
					name: "go_package",
					number: 11,
					type: 9,
					label: 1
				},
				{
					name: "cc_generic_services",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generic_services",
					number: 17,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "py_generic_services",
					number: 18,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 23,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "cc_enable_arenas",
					number: 31,
					type: 8,
					label: 1,
					defaultValue: "true",
					options: {}
				},
				{
					name: "objc_class_prefix",
					number: 36,
					type: 9,
					label: 1
				},
				{
					name: "csharp_namespace",
					number: 37,
					type: 9,
					label: 1
				},
				{
					name: "swift_prefix",
					number: 39,
					type: 9,
					label: 1
				},
				{
					name: "php_class_prefix",
					number: 40,
					type: 9,
					label: 1
				},
				{
					name: "php_namespace",
					number: 41,
					type: 9,
					label: 1
				},
				{
					name: "php_metadata_namespace",
					number: 44,
					type: 9,
					label: 1
				},
				{
					name: "ruby_package",
					number: 45,
					type: 9,
					label: 1
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "OptimizeMode",
				value: [
					{
						name: "SPEED",
						number: 1
					},
					{
						name: "CODE_SIZE",
						number: 2
					},
					{
						name: "LITE_RUNTIME",
						number: 3
					}
				]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MessageOptions",
			field: [
				{
					name: "message_set_wire_format",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "no_standard_descriptor_accessor",
					number: 2,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "map_entry",
					number: 7,
					type: 8,
					label: 1
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 11,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 12,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldOptions",
			field: [
				{
					name: "ctype",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.CType",
					defaultValue: "STRING"
				},
				{
					name: "packed",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "jstype",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.JSType",
					defaultValue: "JS_NORMAL"
				},
				{
					name: "lazy",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "unverified_lazy",
					number: 15,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "weak",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: { deprecated: !0 }
				},
				{
					name: "debug_redact",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "retention",
					number: 17,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.OptionRetention"
				},
				{
					name: "targets",
					number: 19,
					type: 14,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.OptionTargetType"
				},
				{
					name: "edition_defaults",
					number: 20,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.EditionDefault"
				},
				{
					name: "features",
					number: 21,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "feature_support",
					number: 22,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			nestedType: [{
				name: "EditionDefault",
				field: [{
					name: "edition",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}, {
					name: "value",
					number: 2,
					type: 9,
					label: 1
				}]
			}, {
				name: "FeatureSupport",
				field: [
					{
						name: "edition_introduced",
						number: 1,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "edition_deprecated",
						number: 2,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "deprecation_warning",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "edition_removed",
						number: 4,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "removal_error",
						number: 5,
						type: 9,
						label: 1
					}
				]
			}],
			enumType: [
				{
					name: "CType",
					value: [
						{
							name: "STRING",
							number: 0
						},
						{
							name: "CORD",
							number: 1
						},
						{
							name: "STRING_PIECE",
							number: 2
						}
					]
				},
				{
					name: "JSType",
					value: [
						{
							name: "JS_NORMAL",
							number: 0
						},
						{
							name: "JS_STRING",
							number: 1
						},
						{
							name: "JS_NUMBER",
							number: 2
						}
					]
				},
				{
					name: "OptionRetention",
					value: [
						{
							name: "RETENTION_UNKNOWN",
							number: 0
						},
						{
							name: "RETENTION_RUNTIME",
							number: 1
						},
						{
							name: "RETENTION_SOURCE",
							number: 2
						}
					]
				},
				{
					name: "OptionTargetType",
					value: [
						{
							name: "TARGET_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "TARGET_TYPE_FILE",
							number: 1
						},
						{
							name: "TARGET_TYPE_EXTENSION_RANGE",
							number: 2
						},
						{
							name: "TARGET_TYPE_MESSAGE",
							number: 3
						},
						{
							name: "TARGET_TYPE_FIELD",
							number: 4
						},
						{
							name: "TARGET_TYPE_ONEOF",
							number: 5
						},
						{
							name: "TARGET_TYPE_ENUM",
							number: 6
						},
						{
							name: "TARGET_TYPE_ENUM_ENTRY",
							number: 7
						},
						{
							name: "TARGET_TYPE_SERVICE",
							number: 8
						},
						{
							name: "TARGET_TYPE_METHOD",
							number: 9
						}
					]
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "OneofOptions",
			field: [{
				name: "features",
				number: 1,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.FeatureSet"
			}, {
				name: "uninterpreted_option",
				number: 999,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.UninterpretedOption"
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumOptions",
			field: [
				{
					name: "allow_alias",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 6,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumValueOptions",
			field: [
				{
					name: "deprecated",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "features",
					number: 2,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "debug_redact",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "feature_support",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "ServiceOptions",
			field: [
				{
					name: "features",
					number: 34,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MethodOptions",
			field: [
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "idempotency_level",
					number: 34,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.MethodOptions.IdempotencyLevel",
					defaultValue: "IDEMPOTENCY_UNKNOWN"
				},
				{
					name: "features",
					number: 35,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "IdempotencyLevel",
				value: [
					{
						name: "IDEMPOTENCY_UNKNOWN",
						number: 0
					},
					{
						name: "NO_SIDE_EFFECTS",
						number: 1
					},
					{
						name: "IDEMPOTENT",
						number: 2
					}
				]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "UninterpretedOption",
			field: [
				{
					name: "name",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption.NamePart"
				},
				{
					name: "identifier_value",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "positive_int_value",
					number: 4,
					type: 4,
					label: 1
				},
				{
					name: "negative_int_value",
					number: 5,
					type: 3,
					label: 1
				},
				{
					name: "double_value",
					number: 6,
					type: 1,
					label: 1
				},
				{
					name: "string_value",
					number: 7,
					type: 12,
					label: 1
				},
				{
					name: "aggregate_value",
					number: 8,
					type: 9,
					label: 1
				}
			],
			nestedType: [{
				name: "NamePart",
				field: [{
					name: "name_part",
					number: 1,
					type: 9,
					label: 2
				}, {
					name: "is_extension",
					number: 2,
					type: 8,
					label: 2
				}]
			}]
		},
		{
			name: "FeatureSet",
			field: [
				{
					name: "field_presence",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.FieldPresence",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [
							{
								value: "EXPLICIT",
								edition: 900
							},
							{
								value: "IMPLICIT",
								edition: 999
							},
							{
								value: "EXPLICIT",
								edition: 1e3
							}
						]
					}
				},
				{
					name: "enum_type",
					number: 2,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnumType",
					options: {
						retention: 1,
						targets: [6, 1],
						editionDefaults: [{
							value: "CLOSED",
							edition: 900
						}, {
							value: "OPEN",
							edition: 999
						}]
					}
				},
				{
					name: "repeated_field_encoding",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "EXPANDED",
							edition: 900
						}, {
							value: "PACKED",
							edition: 999
						}]
					}
				},
				{
					name: "utf8_validation",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.Utf8Validation",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "NONE",
							edition: 900
						}, {
							value: "VERIFY",
							edition: 999
						}]
					}
				},
				{
					name: "message_encoding",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.MessageEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "LENGTH_PREFIXED",
							edition: 900
						}]
					}
				},
				{
					name: "json_format",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.JsonFormat",
					options: {
						retention: 1,
						targets: [
							3,
							6,
							1
						],
						editionDefaults: [{
							value: "LEGACY_BEST_EFFORT",
							edition: 900
						}, {
							value: "ALLOW",
							edition: 999
						}]
					}
				},
				{
					name: "enforce_naming_style",
					number: 7,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle",
					options: {
						retention: 2,
						targets: [
							1,
							2,
							3,
							4,
							5,
							6,
							7,
							8,
							9
						],
						editionDefaults: [
							{
								value: "STYLE_LEGACY",
								edition: 900
							},
							{
								value: "STYLE2024",
								edition: 1001
							},
							{
								value: "STYLE2026",
								edition: 1002
							}
						]
					}
				},
				{
					name: "default_symbol_visibility",
					number: 8,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility",
					options: {
						retention: 2,
						targets: [1],
						editionDefaults: [
							{
								value: "EXPORT_ALL",
								edition: 900
							},
							{
								value: "EXPORT_TOP_LEVEL",
								edition: 1001
							},
							{
								value: "STRICT",
								edition: 1002
							}
						]
					}
				},
				{
					name: "enforce_proto_limits",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.ProtoLimitsFeature.EnforceProtoLimits",
					options: {
						retention: 2,
						targets: [
							6,
							3,
							4,
							5
						],
						editionDefaults: [{
							value: "LEGACY_NO_EXPLICIT_LIMITS",
							edition: 900
						}, {
							value: "PROTO_LIMITS2026",
							edition: 1002
						}]
					}
				}
			],
			nestedType: [{
				name: "VisibilityFeature",
				enumType: [{
					name: "DefaultSymbolVisibility",
					value: [
						{
							name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN",
							number: 0
						},
						{
							name: "EXPORT_ALL",
							number: 1
						},
						{
							name: "EXPORT_TOP_LEVEL",
							number: 2
						},
						{
							name: "LOCAL_ALL",
							number: 3
						},
						{
							name: "STRICT",
							number: 4
						}
					]
				}]
			}, {
				name: "ProtoLimitsFeature",
				enumType: [{
					name: "EnforceProtoLimits",
					value: [
						{
							name: "PROTO_LIMITS_UNKNOWN",
							number: 0
						},
						{
							name: "LEGACY_NO_EXPLICIT_LIMITS",
							number: 1
						},
						{
							name: "PROTO_LIMITS2026",
							number: 2
						}
					]
				}]
			}],
			enumType: [
				{
					name: "FieldPresence",
					value: [
						{
							name: "FIELD_PRESENCE_UNKNOWN",
							number: 0
						},
						{
							name: "EXPLICIT",
							number: 1
						},
						{
							name: "IMPLICIT",
							number: 2
						},
						{
							name: "LEGACY_REQUIRED",
							number: 3
						}
					]
				},
				{
					name: "EnumType",
					value: [
						{
							name: "ENUM_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "OPEN",
							number: 1
						},
						{
							name: "CLOSED",
							number: 2
						}
					]
				},
				{
					name: "RepeatedFieldEncoding",
					value: [
						{
							name: "REPEATED_FIELD_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "PACKED",
							number: 1
						},
						{
							name: "EXPANDED",
							number: 2
						}
					]
				},
				{
					name: "Utf8Validation",
					value: [
						{
							name: "UTF8_VALIDATION_UNKNOWN",
							number: 0
						},
						{
							name: "VERIFY",
							number: 2
						},
						{
							name: "NONE",
							number: 3
						}
					]
				},
				{
					name: "MessageEncoding",
					value: [
						{
							name: "MESSAGE_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "LENGTH_PREFIXED",
							number: 1
						},
						{
							name: "DELIMITED",
							number: 2
						}
					]
				},
				{
					name: "JsonFormat",
					value: [
						{
							name: "JSON_FORMAT_UNKNOWN",
							number: 0
						},
						{
							name: "ALLOW",
							number: 1
						},
						{
							name: "LEGACY_BEST_EFFORT",
							number: 2
						}
					]
				},
				{
					name: "EnforceNamingStyle",
					value: [
						{
							name: "ENFORCE_NAMING_STYLE_UNKNOWN",
							number: 0
						},
						{
							name: "STYLE2024",
							number: 1
						},
						{
							name: "STYLE_LEGACY",
							number: 2
						},
						{
							name: "STYLE2026",
							number: 3
						}
					]
				}
			],
			extensionRange: [
				{
					start: 1e3,
					end: 9995
				},
				{
					start: 9995,
					end: 1e4
				},
				{
					start: 1e4,
					end: 10001
				}
			]
		},
		{
			name: "FeatureSetDefaults",
			field: [
				{
					name: "defaults",
					number: 1,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault"
				},
				{
					name: "minimum_edition",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				},
				{
					name: "maximum_edition",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			],
			nestedType: [{
				name: "FeatureSetEditionDefault",
				field: [
					{
						name: "edition",
						number: 3,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "overridable_features",
						number: 4,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					},
					{
						name: "fixed_features",
						number: 5,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					}
				]
			}]
		},
		{
			name: "SourceCodeInfo",
			field: [{
				name: "location",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.SourceCodeInfo.Location"
			}],
			nestedType: [{
				name: "Location",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "span",
						number: 2,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "leading_comments",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "trailing_comments",
						number: 4,
						type: 9,
						label: 1
					},
					{
						name: "leading_detached_comments",
						number: 6,
						type: 9,
						label: 3
					}
				]
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "GeneratedCodeInfo",
			field: [{
				name: "annotation",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.GeneratedCodeInfo.Annotation"
			}],
			nestedType: [{
				name: "Annotation",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "source_file",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "begin",
						number: 3,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 4,
						type: 5,
						label: 1
					},
					{
						name: "semantic",
						number: 5,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic"
					}
				],
				enumType: [{
					name: "Semantic",
					value: [
						{
							name: "NONE",
							number: 0
						},
						{
							name: "SET",
							number: 1
						},
						{
							name: "ALIAS",
							number: 2
						}
					]
				}]
			}]
		}
	],
	enumType: [{
		name: "Edition",
		value: [
			{
				name: "EDITION_UNKNOWN",
				number: 0
			},
			{
				name: "EDITION_LEGACY",
				number: 900
			},
			{
				name: "EDITION_PROTO2",
				number: 998
			},
			{
				name: "EDITION_PROTO3",
				number: 999
			},
			{
				name: "EDITION_2023",
				number: 1e3
			},
			{
				name: "EDITION_2024",
				number: 1001
			},
			{
				name: "EDITION_2026",
				number: 1002
			},
			{
				name: "EDITION_UNSTABLE",
				number: 9999
			},
			{
				name: "EDITION_1_TEST_ONLY",
				number: 1
			},
			{
				name: "EDITION_2_TEST_ONLY",
				number: 2
			},
			{
				name: "EDITION_99997_TEST_ONLY",
				number: 99997
			},
			{
				name: "EDITION_99998_TEST_ONLY",
				number: 99998
			},
			{
				name: "EDITION_99999_TEST_ONLY",
				number: 99999
			},
			{
				name: "EDITION_MAX",
				number: 0x7fffffff
			}
		]
	}, {
		name: "SymbolVisibility",
		value: [
			{
				name: "VISIBILITY_UNSET",
				number: 0
			},
			{
				name: "VISIBILITY_LOCAL",
				number: 1
			},
			{
				name: "VISIBILITY_EXPORT",
				number: 2
			}
		]
	}]
}), 1), Zf;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})(Zf ||= {});
var Qf;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(Qf ||= {});
var $f;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})($f ||= {});
var ep;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(ep ||= {});
var tp;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(tp ||= {});
var np;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(np ||= {});
var rp;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(rp ||= {});
var ip;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(ip ||= {});
var ap;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(ap ||= {});
var op;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(op ||= {});
var sp;
(function(e) {
	e[e.PROTO_LIMITS_UNKNOWN = 0] = "PROTO_LIMITS_UNKNOWN", e[e.LEGACY_NO_EXPLICIT_LIMITS = 1] = "LEGACY_NO_EXPLICIT_LIMITS", e[e.PROTO_LIMITS2026 = 2] = "PROTO_LIMITS2026";
})(sp ||= {});
var cp;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(cp ||= {});
var lp;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(lp ||= {});
var up;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(up ||= {});
var dp;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(dp ||= {});
var fp;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(fp ||= {});
var pp;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(pp ||= {});
var mp;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY", e[e.STYLE2026 = 3] = "STYLE2026";
})(mp ||= {});
var hp;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(hp ||= {});
var gp;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_2026 = 1002] = "EDITION_2026", e[e.EDITION_UNSTABLE = 9999] = "EDITION_UNSTABLE", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(gp ||= {});
var _p;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(_p ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/from-binary.js
function vp(e) {
	return Object.assign(Object.assign({
		readUnknownFields: !0,
		recursionLimit: 100
	}, e), { depth: 0 });
}
function yp(e, t, n) {
	let r = F(e);
	return xp(e).read(r, new Vu(t), vp(n), t.byteLength), r;
}
var bp = /* @__PURE__ */ new WeakMap();
function xp(e) {
	let t = bp.get(e);
	return t === void 0 && (t = Sp(e)), t;
}
function Sp(e) {
	let t = String(e), n = /* @__PURE__ */ new Map(), r = {
		read: Cp(t, n),
		readGroup: wp(t, n)
	};
	bp.set(e, r);
	for (let t of e.fields) n.set(t.number, Ep(t));
	return r;
}
function Cp(e, t) {
	return (n, r, i, a) => {
		if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${e} from binary: maximum recursion depth of ${i.recursionLimit} reached`);
		let o = r.pos + a, s = n.$unknown ?? [];
		for (; r.pos < o;) {
			let [e, a] = r.tag(), o = t.get(e);
			if (o === void 0) {
				let t = r.skip(a, e, i.recursionLimit - i.depth);
				i.readUnknownFields && s.push({
					no: e,
					wireType: a,
					data: t
				});
			} else o(n, r, i, a);
		}
		s.length > 0 && (n.$unknown = s), i.depth--;
	};
}
function wp(e, t) {
	return (n, r, i, a) => {
		if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${e} from binary: maximum recursion depth of ${i.recursionLimit} reached`);
		let o, s, c = n.$unknown ?? [];
		for (; r.pos < r.len && ([o, s] = r.tag(), s != L.EndGroup);) {
			let e = t.get(o);
			if (e === void 0) {
				let e = r.skip(s, o, i.recursionLimit - i.depth);
				i.readUnknownFields && c.push({
					no: o,
					wireType: s,
					data: e
				});
			} else e(n, r, i, s);
		}
		if (s != L.EndGroup || o !== a) throw Error("invalid end group tag");
		c.length > 0 && (n.$unknown = c), i.depth--;
	};
}
function Tp(e, t, n, r, i) {
	Ep(n)(e[Jl], t, i, r);
}
function Ep(e) {
	switch (e.fieldKind) {
		case "scalar": return Dp(e);
		case "enum": return Op(e);
		case "message": return kp(e);
		case "list": return jp(e);
		case "map": return Mp(e);
	}
}
function Dp(e) {
	let t = Np(e.scalar, e.utf8Validation, e.longAsString), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i) => {
			e[r] = {
				case: n,
				value: t(i)
			};
		};
	}
	return (e, r) => {
		e[n] = t(r);
	};
}
function Op(e) {
	let t = e.localName, n = e.oneof?.localName;
	if (e.enum.open) return n === void 0 ? (e, n) => {
		e[t] = n.int32();
	} : (e, r) => {
		e[n] = {
			case: t,
			value: r.int32()
		};
	};
	let r = e.enum.values, i = e.number;
	return (e, a, o, s) => {
		let c = a.int32();
		if (r.some((e) => e.number === c)) n === void 0 ? e[t] = c : e[n] = {
			case: t,
			value: c
		};
		else if (o.readUnknownFields) {
			let t = [];
			Bl(c, t);
			let n = e.$unknown ?? [];
			n.push({
				no: i,
				wireType: s,
				data: new Uint8Array(t)
			}), e.$unknown = n;
		}
	};
}
function kp(e) {
	let t = e.localName, { toMessage: n, toLocal: r } = nd(e), i = Ap(e);
	if (e.oneof) {
		let a = e.oneof.localName;
		return (e, o, s) => {
			let c = e[a], l = n(c.case === t ? c.value : void 0);
			i(l, o, s), e[a] = {
				case: t,
				value: r(l)
			};
		};
	}
	return (e, a, o) => {
		let s = n(e[t]);
		i(s, a, o), e[t] = r(s);
	};
}
function Ap(e) {
	let t = xp(e.message);
	if (e.delimitedEncoding) {
		let n = e.number;
		return (e, r, i) => t.readGroup(e, r, i, n);
	}
	return (e, n, r) => t.read(e, n, r, n.uint32());
}
function jp(e) {
	let t = e.localName;
	if (e.listKind == "message") {
		let { toMessage: n, toLocal: r } = nd(e), i = Ap(e);
		return (e, a, o) => {
			let s = n(void 0);
			i(s, a, o), e[t].push(r(s));
		};
	}
	let n = e.listKind == "enum" ? N.INT32 : e.scalar, r = e.listKind == "scalar" && e.longAsString, i = Np(n, e.utf8Validation, r), a = n != N.STRING && n != N.BYTES;
	return (e, n, r, o) => {
		let s = e[t];
		if (o == L.LengthDelimited && a) {
			let e = n.uint32() + n.pos;
			for (; n.pos < e;) s.push(i(n));
		} else s.push(i(n));
	};
}
function Mp(e) {
	let t = e.localName, n = Np(e.mapKey, e.utf8Validation, !1), r = Gl(e.mapKey, !1), i, a;
	switch (e.mapKind) {
		case "scalar": {
			let t = e.scalar, n = Np(t, e.utf8Validation, !1);
			if (i = (e) => n(e), t == N.BYTES) a = () => /* @__PURE__ */ new Uint8Array();
			else {
				let e = Gl(t, !1);
				a = () => e;
			}
			break;
		}
		case "enum": {
			let t = e.enum.values[0].number;
			i = (e) => e.int32(), a = () => t;
			break;
		}
		case "message": {
			let { toMessage: t, toLocal: n } = nd(e), r = xp(e.message).read;
			i = (e, i, a) => {
				let o = t(a);
				return r(o, e, i, e.uint32()), n(o);
			}, a = () => n(t(void 0));
			break;
		}
	}
	return (e, o, s) => {
		let c = e[t], l, u, d = o.uint32(), f = o.pos + d;
		for (; o.pos < f;) {
			let [e, t] = o.tag();
			switch (e) {
				case 1:
					l = n(o);
					break;
				case 2:
					u = i(o, s, u);
					break;
				default: o.skip(t, e, s.recursionLimit - s.depth);
			}
		}
		l === void 0 && (l = r), u === void 0 && (u = a()), eu(c, l, u);
	};
}
function Np(e, t, n) {
	switch (e) {
		case N.STRING: return (e) => e.string(t);
		case N.BOOL: return (e) => e.bool();
		case N.DOUBLE: return (e) => e.double();
		case N.FLOAT: return (e) => e.float();
		case N.INT32: return (e) => e.int32();
		case N.INT64: return n ? (e) => String(e.int64()) : (e) => e.int64();
		case N.UINT64: return n ? (e) => String(e.uint64()) : (e) => e.uint64();
		case N.FIXED64: return n ? (e) => String(e.fixed64()) : (e) => e.fixed64();
		case N.BYTES: return (e) => e.bytes();
		case N.FIXED32: return (e) => e.fixed32();
		case N.SFIXED32: return (e) => e.sfixed32();
		case N.SFIXED64: return n ? (e) => String(e.sfixed64()) : (e) => e.sfixed64();
		case N.SINT64: return n ? (e) => String(e.sint64()) : (e) => e.sint64();
		case N.UINT32: return (e) => e.uint32();
		case N.SINT32: return (e) => e.sint32();
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/file.js
function Pp(e, t) {
	let n = yp(Xf, Od(e));
	return n.messageType.forEach(Hd), n.dependency = t?.map((e) => e.proto.name) ?? [], qd(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
var Fp = /*@__PURE__*/ Yf(/* @__PURE__ */ Pp("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), 0), Ip = 2, Lp = 3, Rp = { writeUnknownFields: !0 };
function zp(e) {
	return e ? Object.assign(Object.assign({}, Rp), e) : Rp;
}
function Bp(e, t, n) {
	let r = new Pu();
	return Hp(e)(r, zp(n), t), r.finish();
}
var Vp = /* @__PURE__ */ new WeakMap();
function Hp(e) {
	let t = Vp.get(e);
	return t === void 0 && (t = Up(e)), t;
}
function Up(e) {
	let t = e.typeName, n = e.fields.concat().sort((e, t) => e.number - t.number), r = n[0], i = [], a = (e, n, a) => {
		if (a.$typeName !== t && r !== void 0) throw new I(r, `cannot use ${r} with message ${a.$typeName}`, "ForeignFieldError");
		for (let t = 0; t < i.length; t++) i[t](e, n, a);
		let o = a.$unknown;
		if (o !== void 0 && n.writeUnknownFields) for (let t = 0; t < o.length; t++) {
			let { no: n, wireType: r, data: i } = o[t];
			e.tag(n, r).raw(i);
		}
	};
	Vp.set(e, a);
	for (let e of n) i.push(Wp(e));
	return a;
}
function Wp(e) {
	switch (e.fieldKind) {
		case "message":
		case "scalar":
		case "enum": return Gp(e);
		case "list": return qp(e);
		case "map": return Jp(e);
	}
}
function Gp(e) {
	let t = Kp(e), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i, a) => {
			let o = a[r];
			o.case === n && t(e, i, o.value);
		};
	}
	if (e.presence != Ip) {
		let r = e.presence == Lp ? `cannot encode ${e} to binary: required field not set` : void 0;
		return (e, i, a) => {
			let o = a[n];
			if (o !== void 0 && Object.prototype.hasOwnProperty.call(a, n)) t(e, i, o);
			else if (r !== void 0) throw Error(r);
		};
	}
	if (e.fieldKind == "enum") {
		let r = e.enum.values[0].number;
		return (e, i, a) => {
			let o = a[n];
			o !== r && t(e, i, o);
		};
	}
	switch (e.scalar) {
		case N.BOOL: return (e, r, i) => {
			let a = i[n];
			a !== !1 && t(e, r, a);
		};
		case N.STRING: return (e, r, i) => {
			let a = i[n];
			a !== "" && t(e, r, a);
		};
		case N.BYTES: return (e, r, i) => {
			let a = i[n];
			(!(a instanceof Uint8Array) || a.byteLength > 0) && t(e, r, a);
		};
		case N.DOUBLE:
		case N.FLOAT: return (e, r, i) => {
			let a = i[n];
			Object.is(a, 0) || t(e, r, a);
		};
		default: return (e, r, i) => {
			let a = i[n];
			a != 0 && t(e, r, a);
		};
	}
}
function Kp(e) {
	switch (e.fieldKind) {
		case "message": {
			let { toMessage: t } = nd(e), n = em(e);
			return (e, r, i) => {
				n(e, r, t(i));
			};
		}
		case "scalar":
		case "enum": {
			let t = e.fieldKind == "enum" ? N.INT32 : e.scalar, n = e.number, r = tm(t), i = Zp(t, e.parent.typeName, e.name);
			return (e, t, a) => {
				e.tag(n, r), i(e, a);
			};
		}
	}
}
function qp(e) {
	let t = e.localName, n = e.number;
	switch (e.listKind) {
		case "message": {
			let { toMessage: n } = nd(e), r = em(e);
			return (e, i, a) => {
				let o = a[t];
				for (let t = 0; t < o.length; t++) r(e, i, n(o[t]));
			};
		}
		case "scalar":
		case "enum": {
			let r = e.listKind == "enum" ? N.INT32 : e.scalar, i = Zp(r, e.parent.typeName, e.name);
			if (e.packed) return (e, r, a) => {
				let o = a[t];
				if (o.length != 0) {
					e.tag(n, L.LengthDelimited).fork();
					for (let t = 0; t < o.length; t++) i(e, o[t]);
					e.join();
				}
			};
			let a = tm(r);
			return (e, r, o) => {
				let s = o[t];
				for (let t = 0; t < s.length; t++) e.tag(n, a), i(e, s[t]);
			};
		}
	}
}
function Jp(e) {
	let t = e.localName, n = e.number, r = Yp(e);
	if (e.mapKind == "message") {
		let { toMessage: i } = nd(e), a = Hp(e.message);
		return (e, o, s) => {
			let c = s[t], l = Object.keys(c);
			for (let t = 0; t < l.length; t++) {
				let s = l[t];
				e.tag(n, L.LengthDelimited).fork(), r(e, s), e.tag(2, L.LengthDelimited).fork(), a(e, o, i(c[s])), e.join(), e.join();
			}
		};
	}
	let i = e.mapKind == "enum" ? N.INT32 : e.scalar, a = tm(i), o = Zp(i, e.parent.typeName, e.name);
	return (e, i, s) => {
		let c = s[t], l = Object.keys(c);
		for (let t = 0; t < l.length; t++) {
			let i = l[t];
			e.tag(n, L.LengthDelimited).fork(), r(e, i), e.tag(2, a), o(e, c[i]), e.join();
		}
	};
}
function Yp(e) {
	let t = tm(e.mapKey), n = Zp(e.mapKey, e.parent.typeName, e.name), r = Xp(e.mapKey);
	return (e, i) => {
		e.tag(1, t), n(e, r(i));
	};
}
function Xp(e) {
	switch (e) {
		case N.STRING: return (e) => e;
		case N.BOOL: return (e) => e === "true" || e !== "false" && e;
		case N.UINT64:
		case N.FIXED64: return (e) => {
			try {
				return P.uParse(e);
			} catch {
				return e;
			}
		};
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64: return (e) => {
			try {
				return P.parse(e);
			} catch {
				return e;
			}
		};
		default: return (e) => {
			let t = Number.parseInt(e);
			return Number.isFinite(t) ? t : e;
		};
	}
}
function Zp(e, t, n) {
	let r = Qp(e);
	return (e, i) => {
		try {
			r(e, i);
		} catch (e) {
			throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
		}
	};
}
function Qp(e) {
	switch (e) {
		case N.STRING: return (e, t) => e.string(t);
		case N.BOOL: return (e, t) => e.bool(t);
		case N.DOUBLE: return (e, t) => e.double(t);
		case N.FLOAT: return (e, t) => e.float(t);
		case N.INT32: return (e, t) => e.int32(t);
		case N.INT64: return (e, t) => e.int64(t);
		case N.UINT64: return (e, t) => e.uint64(t);
		case N.FIXED64: return (e, t) => e.fixed64(t);
		case N.BYTES: return (e, t) => e.bytes(t);
		case N.FIXED32: return (e, t) => e.fixed32(t);
		case N.SFIXED32: return (e, t) => e.sfixed32(t);
		case N.SFIXED64: return (e, t) => e.sfixed64(t);
		case N.SINT64: return (e, t) => e.sint64(t);
		case N.UINT32: return (e, t) => e.uint32(t);
		case N.SINT32: return (e, t) => e.sint32(t);
	}
}
function $p(e, t, n, r) {
	Wp(r)(e, t, n[Jl]);
}
function em(e) {
	let t = e.number, n = Hp(e.message);
	return e.delimitedEncoding ? (e, r, i) => {
		e.tag(t, L.StartGroup), n(e, r, i), e.tag(t, L.EndGroup);
	} : (e, r, i) => {
		e.tag(t, L.LengthDelimited).fork(), n(e, r, i), e.join();
	};
}
function tm(e) {
	switch (e) {
		case N.BYTES:
		case N.STRING: return L.LengthDelimited;
		case N.DOUBLE:
		case N.FIXED64:
		case N.SFIXED64: return L.Bit64;
		case N.FIXED32:
		case N.SFIXED32:
		case N.FLOAT: return L.Bit32;
		default: return L.Varint;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/any.js
function nm(e, t, n) {
	let r = !1;
	return n || (n = F(Fp), r = !0), n.value = Bp(e, t), n.typeUrl = am(t.$typeName), r ? n : void 0;
}
function rm(e, t) {
	return e.typeUrl !== "" && (typeof t == "string" ? t : t.typeName) === om(e.typeUrl);
}
function im(e, t) {
	if (e.typeUrl === "") return;
	let n = t.kind == "message" ? t : t.getMessage(om(e.typeUrl));
	if (n && rm(e, n)) return yp(n, e.value);
}
function am(e) {
	return `type.googleapis.com/${e}`;
}
function om(e) {
	let t = e.lastIndexOf("/"), n = t >= 0 ? e.substring(t + 1) : e;
	if (!n.length) throw Error(`invalid type url: ${e}`);
	return n;
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/struct_pb.js
var sm = /*@__PURE__*/ Pp("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), cm = /*@__PURE__*/ Yf(sm, 0), lm = /*@__PURE__*/ Yf(sm, 1), um = /*@__PURE__*/ Yf(sm, 2), dm;
(function(e) {
	e[e.NULL_VALUE = 0] = "NULL_VALUE";
})(dm ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/extensions.js
function fm(e, t, n) {
	gm(t, e);
	let r = mm(e.$unknown, t), [i, a, o] = hm(t), s = vp(n);
	for (let e of r) Tp(i, new Vu(e.data), a, e.wireType, s);
	return o();
}
function pm(e, t, n) {
	gm(t, e);
	let r = (e.$unknown ?? []).filter((e) => e.no !== t.number), [i, a] = hm(t, n), o = new Pu();
	$p(o, { writeUnknownFields: !0 }, i, a);
	let s = new Vu(o.finish());
	for (; s.pos < s.len;) {
		let [e, t] = s.tag(), n = s.skip(t, e);
		r.push({
			no: e,
			wireType: t,
			data: n
		});
	}
	e.$unknown = r;
}
function mm(e, t) {
	if (e === void 0) return [];
	if (t.fieldKind === "enum" || t.fieldKind === "scalar") {
		for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.number) return [e[n]];
		return [];
	}
	return e.filter((e) => e.no === t.number);
}
function hm(e, t) {
	let n = e.typeName, r = Object.assign(Object.assign({}, e), {
		kind: "field",
		parent: e.extendee,
		localName: n
	}), i = Object.assign(Object.assign({}, e.extendee), {
		fields: [r],
		members: [r],
		oneofs: []
	}), a = F(i, t === void 0 ? void 0 : { [n]: t });
	return [
		cd(i, a),
		r,
		() => {
			let t = a[n];
			if (t === void 0) {
				let t = e.message;
				return cu(t) ? Gl(t.fields[0].scalar, t.fields[0].longAsString) : F(t);
			}
			return t;
		}
	];
}
function gm(e, t) {
	if (e.extendee.typeName != t.$typeName) throw Error(`extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/json.js
var _m = /*@__PURE__*/ Date.parse("0001-01-01T00:00:00Z"), vm = /*@__PURE__*/ Date.parse("9999-12-31T23:59:59Z"), ym = 3, bm = 2, xm = {
	alwaysEmitImplicit: !1,
	enumAsInteger: !1,
	useProtoFieldName: !1
};
function Sm(e) {
	return e ? Object.assign(Object.assign({}, xm), e) : xm;
}
function Cm(e, t, n) {
	return Tm(e)(Sm(n), t);
}
var wm = /* @__PURE__ */ new WeakMap();
function Tm(e) {
	let t = wm.get(e);
	return t === void 0 && (t = Em(e)), t;
}
function Em(e) {
	let t = e.typeName, n = Om(e);
	if (n !== void 0) {
		let r = e.fields[0], i = (e, i) => {
			if (i.$typeName !== t && r !== void 0) throw new I(r, `cannot use ${r} with message ${i.$typeName}`, "ForeignFieldError");
			return n(e, i);
		};
		return wm.set(e, i), i;
	}
	let r = e.fields.concat().sort((e, t) => e.number - t.number), i = r[0], a = [], o = (n, r) => {
		if (r.$typeName !== t && i !== void 0) throw new I(i, `cannot use ${i} with message ${r.$typeName}`, "ForeignFieldError");
		let o = {};
		for (let e = 0; e < a.length; e++) a[e](n, r, o);
		return n.registry && Hm(o, n, n.registry, r, e), o;
	};
	wm.set(e, o);
	for (let e of r) {
		let t = km(e);
		a.push(e.jsonName === "__proto__" || e.name === "__proto__" ? Dm(t) : t);
	}
	return o;
}
function Dm(e) {
	return (t, n, r) => {
		let i = Object.create(null);
		e(t, n, i);
		for (let e of Object.keys(i)) eu(r, e, i[e]);
	};
}
function Om(e) {
	if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
		case "google.protobuf.Any": return (e, t) => Um(t, e);
		case "google.protobuf.Timestamp": return (e, t) => Ym(t);
		case "google.protobuf.Duration": return (e, t) => Wm(t);
		case "google.protobuf.FieldMask": return (e, t) => Gm(t);
		case "google.protobuf.Struct": return (e, t) => Km(t);
		case "google.protobuf.Value": return (e, t) => qm(t);
		case "google.protobuf.ListValue": return (e, t) => Jm(t);
		default:
			if (cu(e)) {
				let t = e.fields[0], n = t.localName, r = Gl(t.scalar, !1), i = Bm(t);
				return (e, t) => {
					let a = t[n];
					return i(e, a === void 0 ? r : a);
				};
			}
			return;
	}
}
function km(e) {
	switch (e.fieldKind) {
		case "scalar":
		case "enum":
		case "message": return Am(e);
		case "list":
		case "map": {
			let t = e.fieldKind == "list" ? Pm(e) : Im(e), n = e.name, r = e.jsonName, i = e.localName;
			return (e, a, o) => {
				let s = t(e, a[i]);
				s !== void 0 && (o[e.useProtoFieldName ? n : r] = s);
			};
		}
	}
}
function Am(e) {
	let t = Mm(e), n = e.name, r = e.jsonName, i = e.localName;
	if (e.oneof) {
		let a = e.oneof.localName;
		return (e, o, s) => {
			let c = o[a];
			c.case === i && (s[e.useProtoFieldName ? n : r] = t(e, c.value));
		};
	}
	if (e.presence != bm) {
		let a = e.presence == ym ? `cannot encode ${e} to JSON: required field not set` : void 0;
		return (e, o, s) => {
			let c = o[i];
			if (c !== void 0 && Object.prototype.hasOwnProperty.call(o, i)) s[e.useProtoFieldName ? n : r] = t(e, c);
			else if (a !== void 0) throw Error(a);
		};
	}
	if (e.fieldKind == "enum") {
		let a = e.enum.values[0].number;
		return (e, o, s) => {
			let c = o[i];
			(c !== a || e.alwaysEmitImplicit) && (s[e.useProtoFieldName ? n : r] = t(e, c));
		};
	}
	switch (e.scalar) {
		case N.BOOL: return (e, a, o) => {
			let s = a[i];
			(s !== !1 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case N.STRING: return (e, a, o) => {
			let s = a[i];
			(s !== "" || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case N.BYTES: return (e, a, o) => {
			let s = a[i];
			(!(s instanceof Uint8Array) || s.byteLength > 0 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case N.DOUBLE:
		case N.FLOAT: return (e, a, o) => {
			let s = a[i];
			(!Object.is(s, 0) || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		default: return (e, a, o) => {
			let s = a[i];
			(s != 0 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
	}
}
function jm(e) {
	switch (e.fieldKind) {
		case "scalar":
		case "enum":
		case "message": return Mm(e);
		case "list": return Pm(e);
		case "map": return Im(e);
	}
}
function Mm(e) {
	switch (e.fieldKind) {
		case "scalar": return Bm(e);
		case "enum": return Rm(e);
		case "message": return Nm(e);
	}
}
function Nm(e) {
	let { toMessage: t } = nd(e), n = Tm(e.message);
	return (e, r) => n(e, t(r));
}
function Pm(e) {
	let t = Fm(e);
	return (e, n) => {
		let r = n;
		if (r.length == 0 && !e.alwaysEmitImplicit) return;
		let i = [];
		for (let n = 0; n < r.length; n++) i.push(t(e, r[n]));
		return i;
	};
}
function Fm(e) {
	switch (e.listKind) {
		case "scalar": return Bm(e);
		case "enum": return Rm(e);
		case "message": return Nm(e);
	}
}
function Im(e) {
	let t = Lm(e);
	return (e, n) => {
		let r = n, i = Object.keys(r);
		if (i.length == 0 && !e.alwaysEmitImplicit) return;
		let a = {};
		for (let n = 0; n < i.length; n++) {
			let o = i[n];
			eu(a, o, t(e, r[o]));
		}
		return a;
	};
}
function Lm(e) {
	switch (e.mapKind) {
		case "scalar": return Bm(e);
		case "enum": return Rm(e);
		case "message": return Nm(e);
	}
}
function Rm(e) {
	let t = e.enum;
	return t.typeName == "google.protobuf.NullValue" ? (e, n) => {
		if (typeof n != "number") throw zm(t, n);
		return null;
	} : (e, n) => {
		if (typeof n != "number") throw zm(t, n);
		return e.enumAsInteger ? n : t.value[n]?.jsonName ?? n;
	};
}
function zm(e, t) {
	return /* @__PURE__ */ Error(`cannot encode ${e} to JSON: expected number, got ${R(t)}`);
}
function Bm(e) {
	switch (e.scalar) {
		case N.INT32:
		case N.SFIXED32:
		case N.SINT32:
		case N.FIXED32:
		case N.UINT32: return (t, n) => {
			if (typeof n != "number") throw Vm(e, n);
			return n;
		};
		case N.FLOAT:
		case N.DOUBLE: return (t, n) => {
			if (typeof n != "number") throw Vm(e, n);
			return Number.isNaN(n) ? "NaN" : n === 1e400 ? "Infinity" : n === -1e400 ? "-Infinity" : n;
		};
		case N.STRING: return (t, n) => {
			if (typeof n != "string") throw Vm(e, n);
			return n;
		};
		case N.BOOL: return (t, n) => {
			if (typeof n != "boolean") throw Vm(e, n);
			return n;
		};
		case N.UINT64:
		case N.FIXED64:
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64: return (t, n) => {
			if (typeof n == "bigint" || typeof n == "string" || typeof n == "number" && Number.isInteger(n)) return n.toString();
			throw Vm(e, n);
		};
		case N.BYTES: return (t, n) => {
			if (n instanceof Uint8Array) return Md(n);
			throw Vm(e, n);
		};
	}
}
function Vm(e, t) {
	return /* @__PURE__ */ Error(`cannot encode ${e} to JSON: ${Gu(e, t)?.message}`);
}
function Hm(e, t, n, r, i) {
	let a = r.$unknown;
	if (a === void 0) return;
	let o = /* @__PURE__ */ new Set();
	for (let s = 0; s < a.length; s++) {
		let { no: c } = a[s];
		if (!o.has(c)) {
			o.add(c);
			let a = n.getExtensionFor(i, c);
			if (!a) continue;
			let [s, l] = hm(a, fm(r, a)), u = s[Jl], d = jm(l)(t, u[l.localName]);
			d !== void 0 && (e[a.jsonName] = d);
		}
	}
}
function Um(e, t) {
	if (e.typeUrl === "") return {};
	let { registry: n } = t, r, i;
	if (n && (r = im(e, n), r && (i = n.getMessage(r.$typeName))), !i || !r) throw Error(`cannot encode message ${e.$typeName} to JSON: "${e.typeUrl}" is not in the type registry`);
	let a = lu(i) ? { value: Tm(i)(t, r) } : Tm(i)(t, r);
	return a["@type"] = e.typeUrl, a;
}
function Wm(e) {
	let t = Number(e.seconds), n = e.nanos;
	if (t > 315576e6 || t < -315576e6) throw Error(`cannot encode message ${e.$typeName} to JSON: value out of range`);
	if (t > 0 && n < 0 || t < 0 && n > 0) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos sign must match seconds sign`);
	let r = e.seconds.toString();
	if (n !== 0) {
		let e = Math.abs(n).toString();
		e = "0".repeat(9 - e.length) + e, e.substring(3) === "000000" ? e = e.substring(0, 3) : e.substring(6) === "000" && (e = e.substring(0, 6)), r += "." + e, n < 0 && t == 0 && (r = "-" + r);
	}
	return r + "s";
}
function Gm(e) {
	return e.paths.map((t) => {
		if (zd(Rd(t)) !== t) throw Error(`cannot encode message ${e.$typeName} to JSON: lowerCamelCase of path name "${t}" is irreversible`);
		return Rd(t);
	}).join(",");
}
function Km(e) {
	let t = {}, n = Object.keys(e.fields);
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		eu(t, i, qm(e.fields[i]));
	}
	return t;
}
function qm(e) {
	switch (e.kind.case) {
		case "nullValue": return null;
		case "numberValue":
			if (!Number.isFinite(e.kind.value)) throw Error(`${e.$typeName} cannot be NaN or Infinity`);
			return e.kind.value;
		case "boolValue":
		case "stringValue": return e.kind.value;
		case "structValue": return Km(e.kind.value);
		case "listValue": return Jm(e.kind.value);
		default: throw Error(`${e.$typeName} must have a value`);
	}
}
function Jm(e) {
	return e.values.map(qm);
}
function Ym(e) {
	let t = Number(e.seconds) * 1e3;
	if (t < _m || t > vm) throw Error(`cannot encode message ${e.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
	if (e.nanos < 0) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be negative`);
	if (e.nanos > 999999999) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be greater than 999999999`);
	let n = "Z";
	if (e.nanos > 0) {
		let t = (e.nanos + 1e9).toString().substring(1);
		n = t.substring(3) === "000000" ? "." + t.substring(0, 3) + "Z" : t.substring(6) === "000" ? "." + t.substring(0, 6) + "Z" : "." + t + "Z";
	}
	return new Date(t).toISOString().replace(".000Z", n);
}
// node_modules/@bufbuild/protobuf/dist/esm/from-json.js
var Xm = 2;
function Zm(e) {
	return Object.assign(Object.assign({
		ignoreUnknownFields: !1,
		recursionLimit: 100
	}, e), { depth: 0 });
}
function Qm(e, t, n) {
	let r = F(e);
	return $m(e, r, t, n), r;
}
function $m(e, t, n, r) {
	try {
		th(e)(t, n, Zm(r));
	} catch (e) {
		throw ku(e) ? Error(`cannot decode ${e.field()} from JSON: ${e.message}`, { cause: e }) : e;
	}
}
var eh = /* @__PURE__ */ new WeakMap();
function th(e) {
	let t = eh.get(e);
	return t === void 0 && (t = nh(e)), t;
}
function nh(e) {
	let t = String(e), n = rh(e);
	if (n !== void 0) {
		let r = (e, r, i) => {
			if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${i.recursionLimit} reached`);
			n(e, r, i), i.depth--;
		};
		return eh.set(e, r), r;
	}
	let r = e.typeName, i = /* @__PURE__ */ new Map(), a = (e, n, a) => {
		if (++a.depth > a.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${a.recursionLimit} reached`);
		if (n == null || Array.isArray(n) || typeof n != "object") throw Error(`cannot decode ${t} from JSON: ${R(n)}`);
		let o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), c = Object.keys(n);
		for (let l = 0; l < c.length; l++) {
			let u = c[l], d = n[u], f = i.get(u);
			if (f !== void 0) {
				let t = f.field;
				if (s.has(t)) throw new I(t, "set multiple times");
				if (s.add(t), f.oneofScalarNullSkip && d === null) continue;
				if (f.oneof) {
					let e = o.get(f.oneof);
					if (e !== void 0) throw new I(f.oneof, `oneof set multiple times by ${e.name} and ${t.name}`);
					o.set(f.oneof, t);
				}
				f.read(e, d, a);
			} else {
				let n = u.startsWith("[") && u.endsWith("]") ? a.registry?.getExtension(u.substring(1, u.length - 1)) : void 0;
				if (n?.extendee.typeName == r) {
					let [t, r, i] = hm(n);
					ih(r)(t[Jl], d, a), pm(e, n, i());
				}
				if (n === void 0 && !a.ignoreUnknownFields) throw Error(`cannot decode ${t} from JSON: key "${u}" is unknown`);
			}
		}
		a.depth--;
	};
	eh.set(e, a);
	for (let t of e.fields) {
		let e = {
			read: ih(t),
			field: t,
			oneof: t.oneof,
			oneofScalarNullSkip: t.oneof !== void 0 && t.fieldKind == "scalar"
		};
		i.set(t.name, e).set(t.jsonName, e);
	}
	return a;
}
function rh(e) {
	if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
		case "google.protobuf.Any": return (e, t, n) => bh(e, t, n);
		case "google.protobuf.Timestamp": return (e, t) => xh(e, t);
		case "google.protobuf.Duration": return (e, t) => Sh(e, t);
		case "google.protobuf.FieldMask": return (e, t) => Ch(e, t);
		case "google.protobuf.Struct": return (e, t, n) => wh(e, t, n);
		case "google.protobuf.Value": return (e, t, n) => Th(e, t, n);
		case "google.protobuf.ListValue": return (e, t, n) => Eh(e, t, n);
		default:
			if (cu(e)) {
				let t = e.fields[0], n = t.localName, r = t.scalar, i = t.longAsString, a = hh(t);
				return (e, t) => {
					t === null ? e[n] = Gl(r, i) : e[n] = a(t);
				};
			}
			return;
	}
}
function ih(e) {
	switch (e.fieldKind) {
		case "scalar": return ah(e);
		case "enum": return sh(e);
		case "message": return ch(e);
		case "list": return lh(e);
		case "map": return dh(e);
	}
}
function ah(e) {
	let t = hh(e), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i) => {
			e[r] = {
				case: n,
				value: t(i)
			};
		};
	}
	let r = oh(e);
	return (e, i) => {
		i === null ? r(e) : e[n] = t(i);
	};
}
function oh(e) {
	let t = e.localName;
	if (e.presence != Xm) return (e) => {
		delete e[t];
	};
	if (e.fieldKind == "enum") {
		let n = e.enum.values[0].number;
		return (e) => {
			e[t] = n;
		};
	}
	let n = e.scalar, r = e.longAsString;
	return (e) => {
		e[t] = Gl(n, r);
	};
}
function sh(e) {
	let t = ph(e.enum), n = mh(e.enum), r = e.localName, i = e.enum.typeName != "google.protobuf.NullValue";
	if (e.oneof) {
		let a = e.oneof.localName;
		return (o, s, c) => {
			if (s === null && i) {
				o[a].case === r && (o[a] = { case: void 0 });
				return;
			}
			let l = t(s, c.ignoreUnknownFields);
			if (l === fh) return;
			let u = n(l);
			if (u !== !0) throw new I(e, Xu(e, l, u));
			o[a] = {
				case: r,
				value: l
			};
		};
	}
	let a = oh(e);
	return (o, s, c) => {
		if (s === null && i) {
			a(o);
			return;
		}
		let l = t(s, c.ignoreUnknownFields);
		if (l === fh) return;
		let u = n(l);
		if (u !== !0) throw new I(e, Xu(e, l, u));
		o[r] = l;
	};
}
function ch(e) {
	let t = e.localName, { toMessage: n, toLocal: r } = nd(e), i = th(e.message), a = e.message.typeName != "google.protobuf.Value";
	if (e.oneof) {
		let o = e.oneof.localName;
		return (e, s, c) => {
			let l = e[o];
			if (s === null && a) {
				l.case === t && (e[o] = { case: void 0 });
				return;
			}
			let u = n(l.case === t ? l.value : void 0);
			i(u, s, c), e[o] = {
				case: t,
				value: r(u)
			};
		};
	}
	return (e, o, s) => {
		if (o === null && a) {
			delete e[t];
			return;
		}
		let c = n(e[t]);
		i(c, o, s), e[t] = r(c);
	};
}
function lh(e) {
	let t = e.localName, n = uh(e);
	return (r, i, a) => {
		if (i === null) return;
		if (!Array.isArray(i)) throw new I(e, "expected Array, got " + R(i));
		let o = r[t];
		for (let e = 0; e < i.length; e++) {
			let t = n(i[e], a, o.length);
			t !== fh && o.push(t);
		}
	};
}
function uh(e) {
	switch (e.listKind) {
		case "scalar": {
			let t = gh(e), n = Yu(e.scalar), r = _h(e);
			return (i, a, o) => {
				if (i === null) throw new I(e, "list item must not be null");
				let s = t(i), c = n(s);
				if (c !== !0) throw new I(e, `list item #${o + 1}: ${Xu(e, s, c)}`);
				return r(s);
			};
		}
		case "enum": {
			let t = ph(e.enum), n = mh(e.enum), r = e.enum.typeName != "google.protobuf.NullValue";
			return (i, a, o) => {
				if (i === null && r) throw new I(e, "list item must not be null");
				let s = t(i, a.ignoreUnknownFields);
				if (s === fh) return s;
				let c = n(s);
				if (c !== !0) throw new I(e, `list item #${o + 1}: ${Xu(e, s, c)}`);
				return s;
			};
		}
		case "message": {
			let { toMessage: t, toLocal: n } = nd(e), r = th(e.message), i = e.message.typeName != "google.protobuf.Value";
			return (a, o) => {
				if (a === null && i) throw new I(e, "list item must not be null");
				let s = t(void 0);
				return r(s, a, o), n(s);
			};
		}
	}
}
function dh(e) {
	let t = e.localName, n = e.mapKey, r = vh(n), i = Yu(n), a, o, s = (e) => e, c = !0;
	switch (e.mapKind) {
		case "scalar":
			a = gh(e), o = Yu(e.scalar), s = _h(e);
			break;
		case "enum": {
			let t = ph(e.enum);
			a = (e, n) => t(e, n.ignoreUnknownFields), o = mh(e.enum), c = e.enum.typeName != "google.protobuf.NullValue";
			break;
		}
		case "message": {
			let { toMessage: t, toLocal: n } = nd(e), r = th(e.message);
			c = e.message.typeName != "google.protobuf.Value", a = (e, i) => {
				let a = t(void 0);
				return r(a, e, i), n(a);
			};
			break;
		}
	}
	return (l, u, d) => {
		if (u === null) return;
		if (typeof u != "object" || Array.isArray(u)) throw new I(e, "expected object, got " + R(u));
		let f = l[t], ee = /* @__PURE__ */ new Set(), te = Object.keys(u);
		for (let t = 0; t < te.length; t++) {
			let l = te[t], ne = u[l], re = r(l);
			if (ee.has(re)) throw new I(e, `duplicate map key "${l}"`);
			if (ee.add(re), ne === null && c) throw new I(e, "map value must not be null");
			let ie = a(ne, d);
			if (ie === fh) continue;
			let ae = i(re);
			if (ae !== !0) throw new I(e, `invalid map key: ${Xu({ scalar: n }, re, ae)}`);
			if (o !== void 0) {
				let t = o(ie);
				if (t !== !0) throw new I(e, `map entry ${R(re)}: ${Xu(e, ie, t)}`);
			}
			eu(f, re, s(ie));
		}
	};
}
var fh = Symbol();
function ph(e) {
	let t = e.values[0].number, n = /* @__PURE__ */ new Map();
	for (let t of e.values) n.set(t.jsonName, t.number);
	for (let t of e.values) n.set(t.name, t.number);
	return (r, i) => {
		if (r === null) return t;
		switch (typeof r) {
			case "number":
				if (Number.isInteger(r)) return r;
				break;
			case "string": {
				let e = n.get(r);
				if (e !== void 0) return e;
				if (i) return fh;
				break;
			}
		}
		throw Error(`cannot decode ${e} from JSON: ${R(r)}`);
	};
}
function mh(e) {
	if (e.open) return Yu(N.INT32);
	let t = e.values;
	return (e) => t.some((t) => t.number === e);
}
function hh(e) {
	let t = gh(e), n = Yu(e.scalar), r = _h(e);
	return (i) => {
		let a = t(i), o = n(a);
		if (o !== !0) throw new I(e, Xu(e, a, o));
		return r(a);
	};
}
function gh(e) {
	switch (e.scalar) {
		case N.DOUBLE:
		case N.FLOAT: return (t) => {
			if (t === "NaN") return NaN;
			if (t === "Infinity") return 1e400;
			if (t === "-Infinity") return -1e400;
			if (typeof t == "number") {
				if (Number.isNaN(t)) throw new I(e, "unexpected NaN number");
				if (!Number.isFinite(t)) throw new I(e, "unexpected infinite number");
				return t;
			}
			if (typeof t == "string") {
				if (t === "" || t.trim().length !== t.length) return t;
				let e = Number(t);
				return Number.isFinite(e) ? e : t;
			}
			return t;
		};
		case N.INT32:
		case N.FIXED32:
		case N.SFIXED32:
		case N.SINT32:
		case N.UINT32: return yh;
		case N.BYTES: return (t) => {
			if (typeof t == "string") {
				if (t === "") return /* @__PURE__ */ new Uint8Array();
				try {
					return Od(t);
				} catch (t) {
					throw new I(e, t instanceof Error ? t.message : String(t));
				}
			}
			return t;
		};
		default: return (e) => e;
	}
}
function _h(e) {
	let t = e.fieldKind !== "map" && e.longAsString;
	switch (e.scalar) {
		case N.INT64:
		case N.SFIXED64:
		case N.SINT64: return t ? (e) => String(e) : (e) => typeof e == "string" || typeof e == "number" ? P.parse(e) : e;
		case N.FIXED64:
		case N.UINT64: return t ? (e) => String(e) : (e) => typeof e == "string" || typeof e == "number" ? P.uParse(e) : e;
		default: return (e) => e;
	}
}
function vh(e) {
	switch (e) {
		case N.BOOL: return (e) => {
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			return e;
		};
		case N.INT32:
		case N.FIXED32:
		case N.UINT32:
		case N.SFIXED32:
		case N.SINT32: return yh;
		case N.INT64:
		case N.SINT64:
		case N.SFIXED64:
		case N.UINT64:
		case N.FIXED64: return (e) => /^-?0+$/.test(e) ? "0" : e.replace(/^(-?)0+(?=\d)/, "$1");
		default: return (e) => e;
	}
}
function yh(e) {
	if (typeof e == "string") {
		if (e === "" || e.trim().length !== e.length) return e;
		let t = Number(e);
		return Number.isNaN(t) ? e : t;
	}
	return e;
}
function bh(e, t, n) {
	if (t === null || Array.isArray(t) || typeof t != "object") throw Error(`cannot decode message ${e.$typeName} from JSON: expected object but got ${R(t)}`);
	if (Object.keys(t).length == 0) return;
	let r = t["@type"];
	if (typeof r != "string" || r == "") throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is empty`);
	let i = r.includes("/") ? r.substring(r.lastIndexOf("/") + 1) : r;
	if (!i.length) throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is invalid`);
	let a = n.registry?.getMessage(i);
	if (!a) throw Error(`cannot decode message ${e.$typeName} from JSON: ${r} is not in the type registry`);
	let o = F(a);
	if (lu(a) && Object.prototype.hasOwnProperty.call(t, "value")) th(a)(o, t.value, n);
	else {
		let e = {};
		for (let n of Object.keys(t)) n !== "@type" && eu(e, n, t[n]);
		th(a)(o, e, n);
	}
	nm(a, o, e);
}
function xh(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${R(t)}`);
	let n = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
	if (!n) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
	let r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
	if (Number.isNaN(r)) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
	if (r < _m || r > vm) throw Error(`cannot decode message ${e.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
	e.seconds = P.parse(r / 1e3), e.nanos = 0, n[7] && (e.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9);
}
function Sh(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${R(t)}`);
	let n = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
	if (n === null) throw Error(`cannot decode message ${e.$typeName} from JSON: ${R(t)}`);
	let r = Number(n[1]);
	if (r > 315576e6 || r < -315576e6) throw Error(`cannot decode message ${e.$typeName} from JSON: ${R(t)}`);
	if (e.seconds = P.parse(r), typeof n[2] != "string") return;
	let i = n[2] + "0".repeat(9 - n[2].length);
	e.nanos = parseInt(i), (r < 0 || Object.is(r, -0)) && (e.nanos = -e.nanos);
}
function Ch(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${R(t)}`);
	t !== "" && (e.paths = t.split(",").map((t) => {
		if (t.includes("_")) throw Error(`cannot decode message ${e.$typeName} from JSON: path names must be lowerCamelCase`);
		return zd(t);
	}));
}
function wh(e, t, n) {
	if (typeof t != "object" || !t || Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${R(t)}`);
	let r = Object.keys(t);
	for (let i = 0; i < r.length; i++) {
		let a = r[i], o = F(lm);
		Th(o, t[a], n), eu(e.fields, a, o);
	}
}
function Th(e, t, n) {
	if (++n.depth > n.recursionLimit) throw Error(`cannot decode ${e.$typeName} from JSON: maximum recursion depth of ${n.recursionLimit} reached`);
	switch (typeof t) {
		case "number":
			e.kind = {
				case: "numberValue",
				value: t
			};
			break;
		case "string":
			e.kind = {
				case: "stringValue",
				value: t
			};
			break;
		case "boolean":
			e.kind = {
				case: "boolValue",
				value: t
			};
			break;
		case "object":
			if (t === null) e.kind = {
				case: "nullValue",
				value: dm.NULL_VALUE
			};
			else if (Array.isArray(t)) {
				let r = F(um);
				Eh(r, t, n), e.kind = {
					case: "listValue",
					value: r
				};
			} else {
				let r = F(cm);
				wh(r, t, n), e.kind = {
					case: "structValue",
					value: r
				};
			}
			break;
		default: throw Error(`cannot decode message ${e.$typeName} from JSON ${R(t)}`);
	}
	return n.depth--, e;
}
function Eh(e, t, n) {
	if (!Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${R(t)}`);
	for (let r = 0; r < t.length; r++) {
		let i = F(lm);
		Th(i, t[r], n), e.values.push(i);
	}
}
// src/labels.js
var Dh = {
	device: "Gerät",
	position: "Position & GPS",
	power: "Energie",
	network: "WLAN & Netzwerk",
	display: "Anzeige",
	lora: "Funk (LoRa)",
	bluetooth: "Bluetooth",
	security: "Sicherheit",
	mqtt: "MQTT-Brücke",
	serial: "Serielle Schnittstelle",
	externalNotification: "Buzzer & LEDs",
	storeForward: "Speichern & Weiterleiten",
	rangeTest: "Reichweitentest",
	telemetry: "Telemetrie & Sensoren",
	cannedMessage: "Schnellnachrichten (Modul)",
	audio: "Audio",
	remoteHardware: "Fern-Hardware",
	neighborInfo: "Nachbar-Info",
	ambientLighting: "Umgebungslicht",
	detectionSensor: "Erkennungssensor",
	paxcounter: "Personenzähler",
	statusmessage: "Statusnachricht",
	trafficManagement: "Verkehrssteuerung",
	tak: "TAK",
	meshBeacon: "Mesh-Bake"
}, Oh = {
	useLongNodeName: "Lange Knotennamen",
	enableMessageBubbles: "Nachrichten-Blasen",
	femLnaMode: "FEM/LNA-Modus",
	serialHalOnly: "Nur serielle HAL",
	role: "Rolle",
	rebroadcastMode: "Weiterleiten",
	nodeInfoBroadcastSecs: "Knoten-Info senden alle (s)",
	doubleTapAsButtonPress: "Doppeltippen = Tastendruck",
	isManaged: "Verwaltet (nur Admin)",
	disableTripleClick: "Dreifachklick aus",
	tzdef: "Zeitzone (POSIX)",
	ledHeartbeatDisabled: "LED-Herzschlag aus",
	buzzerMode: "Buzzer-Modus",
	buttonGpio: "Tasten-GPIO",
	buzzerGpio: "Buzzer-GPIO",
	positionBroadcastSecs: "Position senden alle (s)",
	positionBroadcastSmartEnabled: "Intelligente Position",
	fixedPosition: "Feste Position",
	gpsUpdateInterval: "GPS-Abfrage alle (s)",
	positionFlags: "Positions-Felder",
	broadcastSmartMinimumDistance: "Intelligent: min. Abstand (m)",
	broadcastSmartMinimumIntervalSecs: "Intelligent: min. Intervall (s)",
	gpsMode: "GPS",
	gpsEnabled: "GPS an",
	isPowerSaving: "Stromsparmodus",
	onBatteryShutdownAfterSecs: "Auf Akku ausschalten nach (s)",
	adcMultiplierOverride: "ADC-Faktor",
	waitBluetoothSecs: "Bluetooth warten (s)",
	sdsSecs: "Tiefschlaf nach (s)",
	lsSecs: "Leichtschlaf (s)",
	minWakeSecs: "Mindest-Wachzeit (s)",
	deviceBatteryInaAddress: "INA-Adresse",
	wifiEnabled: "WLAN an",
	wifiSsid: "WLAN-Name (SSID)",
	wifiPsk: "WLAN-Passwort",
	ntpServer: "NTP-Server",
	ethEnabled: "Ethernet an",
	addressMode: "Adressmodus",
	ipv4Config: "IPv4",
	rsyslogServer: "Syslog-Server",
	screenOnSecs: "Bildschirm an (s)",
	autoScreenCarouselSecs: "Seitenwechsel automatisch (s)",
	flipScreen: "Bild drehen",
	units: "Einheiten",
	displaymode: "Anzeigemodus",
	headingBold: "Überschriften fett",
	wakeOnTapOrMotion: "Aufwecken bei Bewegung",
	use12hClock: "12-Stunden-Uhr",
	usePreset: "Voreinstellung nutzen",
	modemPreset: "Voreinstellung",
	bandwidth: "Bandbreite (kHz)",
	spreadFactor: "Spreading Factor",
	codingRate: "Coding Rate",
	frequencyOffset: "Frequenz-Versatz",
	region: "Region",
	hopLimit: "Max. Sprünge (Hops)",
	txEnabled: "Senden an",
	txPower: "Sendeleistung (dBm)",
	channelNum: "Frequenz-Slot",
	overrideDutyCycle: "Duty-Cycle ignorieren",
	sx126xRxBoostedGain: "RX-Verstärkung (SX126x)",
	overrideFrequency: "Frequenz überschreiben (MHz)",
	ignoreIncoming: "Ignorierte Knoten",
	ignoreMqtt: "MQTT-Pakete ignorieren",
	configOkToMqtt: "Erlaube MQTT-Weiterleitung",
	enabled: "Aktiv",
	mode: "Modus",
	fixedPin: "Fester PIN",
	publicKey: "Öffentlicher Schlüssel",
	privateKey: "Privater Schlüssel",
	adminKey: "Admin-Schlüssel",
	serialEnabled: "Serielle Konsole",
	debugLogApiEnabled: "Debug-Log über API",
	adminChannelEnabled: "Admin-Kanal (alt)",
	address: "Adresse",
	username: "Benutzer",
	password: "Passwort",
	encryptionEnabled: "Verschlüsselt",
	jsonEnabled: "JSON",
	tlsEnabled: "TLS",
	root: "Topic-Wurzel",
	proxyToClientEnabled: "Über App weiterleiten",
	mapReportingEnabled: "Kartenmeldung",
	mapReportSettings: "Kartenmeldung",
	name: "Name",
	psk: "Schlüssel (PSK, Base64)",
	uplinkEnabled: "Senden zu MQTT",
	downlinkEnabled: "Empfangen von MQTT",
	moduleSettings: "Modul-Einstellungen",
	positionPrecision: "Positionsgenauigkeit",
	isMuted: "Stumm",
	longName: "Langer Name",
	shortName: "Kurzname (4 Zeichen)",
	isLicensed: "Amateurfunk-Lizenz (unverschlüsselt)",
	isUnmessagable: "Nicht anschreibbar",
	rxGpio: "RX-GPIO",
	txGpio: "TX-GPIO",
	gpsEnGpio: "GPS-Enable-GPIO",
	powermonEnables: "Strommessung (Bitmaske)",
	ip: "IP-Adresse",
	gateway: "Gateway",
	subnet: "Subnetzmaske",
	dns: "DNS-Server",
	enabledProtocols: "Protokolle (Bitmaske)",
	ipv6Enabled: "IPv6 an",
	gpsFormat: "Koordinaten-Format",
	compassNorthTop: "Kompass: Norden oben",
	oled: "OLED-Typ",
	compassOrientation: "Kompass-Ausrichtung",
	paFanDisabled: "PA-Lüfter aus",
	version: "Version",
	screenBrightness: "Helligkeit",
	screenTimeout: "Bildschirm-Zeitlimit",
	screenLock: "Bildschirmsperre",
	settingsLock: "Einstellungen sperren",
	pinCode: "PIN-Code",
	theme: "Farbschema",
	alertEnabled: "Hinweise an",
	bannerEnabled: "Banner an",
	ringToneId: "Klingelton",
	language: "Sprache",
	nodeFilter: "Knotenfilter",
	unknownSwitch: "Unbekannte ausblenden",
	offlineSwitch: "Offline ausblenden",
	publicKeySwitch: "Nur mit Schlüssel",
	hopsAway: "Max. Sprünge entfernt",
	positionSwitch: "Nur mit Position",
	nodeName: "Knotenname",
	channel: "Kanal",
	nodeHighlight: "Knoten hervorheben",
	chatSwitch: "Chat",
	telemetrySwitch: "Telemetrie",
	iaqSwitch: "Luftqualität",
	calibrationData: "Kalibrierdaten",
	mapData: "Kartendaten",
	home: "Startpunkt",
	zoom: "Zoom",
	latitude: "Breitengrad",
	longitude: "Längengrad",
	style: "Stil",
	followGps: "GPS folgen",
	publishIntervalSecs: "Sendeintervall (s)",
	shouldReportLocation: "Position melden",
	echo: "Echo",
	rxd: "RX-Pin",
	txd: "TX-Pin",
	baud: "Baudrate",
	timeout: "Zeitlimit",
	overrideConsoleSerialPort: "Konsolen-Port übernehmen",
	outputMs: "Ausgabedauer (ms)",
	output: "Ausgang-GPIO",
	outputVibra: "Vibrations-GPIO",
	outputBuzzer: "Buzzer-GPIO",
	active: "Aktiv high",
	alertMessage: "Bei Nachricht",
	alertMessageVibra: "Bei Nachricht: Vibration",
	alertMessageBuzzer: "Bei Nachricht: Buzzer",
	alertBell: "Bei Glocke",
	alertBellVibra: "Bei Glocke: Vibration",
	alertBellBuzzer: "Bei Glocke: Buzzer",
	usePwm: "PWM-Buzzer",
	nagTimeout: "Wiederholen für (s)",
	useI2sAsBuzzer: "I2S als Buzzer",
	heartbeat: "Herzschlag",
	records: "Einträge",
	historyReturnMax: "Verlauf: max. Einträge",
	historyReturnWindow: "Verlauf: Zeitfenster (min)",
	isServer: "Ist Server",
	sender: "Sendeintervall (s)",
	save: "Ergebnisse speichern",
	deviceUpdateInterval: "Geräte-Telemetrie alle (s)",
	environmentUpdateInterval: "Umwelt-Telemetrie alle (s)",
	environmentMeasurementEnabled: "Umweltsensoren messen",
	environmentScreenEnabled: "Umweltwerte anzeigen",
	environmentDisplayFahrenheit: "Fahrenheit",
	airQualityEnabled: "Luftqualität messen",
	airQualityInterval: "Luftqualität alle (s)",
	powerMeasurementEnabled: "Strom messen",
	powerUpdateInterval: "Strom alle (s)",
	powerScreenEnabled: "Stromwerte anzeigen",
	healthMeasurementEnabled: "Gesundheitswerte messen",
	healthUpdateInterval: "Gesundheitswerte alle (s)",
	healthScreenEnabled: "Gesundheitswerte anzeigen",
	rotary1Enabled: "Drehgeber an",
	inputbrokerPinA: "Drehgeber Pin A",
	inputbrokerPinB: "Drehgeber Pin B",
	inputbrokerPinPress: "Drehgeber Taster-Pin",
	inputbrokerEventCw: "Ereignis rechts",
	inputbrokerEventCcw: "Ereignis links",
	inputbrokerEventPress: "Ereignis Druck",
	updown1Enabled: "Auf/Ab-Tasten an",
	allowInputSource: "Eingabequelle",
	sendBell: "Glocke senden",
	codec2Enabled: "Codec2 an",
	pttPin: "PTT-Pin",
	bitrate: "Bitrate",
	i2sWs: "I2S WS",
	i2sSd: "I2S SD",
	i2sDin: "I2S DIN",
	i2sSck: "I2S SCK",
	allowUndefinedPinAccess: "Undefinierte Pins erlauben",
	availablePins: "Verfügbare Pins",
	updateInterval: "Intervall (s)",
	transmitOverLora: "Über LoRa senden",
	ledState: "LED an",
	current: "Stromstärke",
	red: "Rot",
	green: "Grün",
	blue: "Blau",
	minimumBroadcastSecs: "Min. Sendeabstand (s)",
	stateBroadcastSecs: "Status senden alle (s)",
	monitorPin: "Überwachter Pin",
	detectionTriggerType: "Auslöser",
	usePullup: "Pull-up an",
	paxcounterUpdateInterval: "Intervall (s)",
	wifiThreshold: "WLAN-Schwelle (dBm)",
	bleThreshold: "BLE-Schwelle (dBm)",
	index: "Index",
	settings: "Kanal-Einstellungen",
	id: "ID",
	isClientMuted: "Stumm (Client)",
	hwModel: "Hardware"
};
function kh(e) {
	if (Oh[e]) return Oh[e];
	let t = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function Ah(e) {
	if (jh[e.name]) return jh[e.name];
	if (/\d/.test(e.name) || /^[A-Z]{2,3}$/.test(e.name)) return e.name.replace(/^BAUD_/, "").replace(/_/g, " ");
	let t = e.name.replace(/_/g, " ").toLowerCase();
	return t.charAt(0).toUpperCase() + t.slice(1);
}
var jh = {
	CLIENT: "Teilnehmer (Standard)",
	CLIENT_MUTE: "Teilnehmer stumm (leitet nicht weiter)",
	ROUTER: "Router",
	ROUTER_CLIENT: "Router + Teilnehmer",
	REPEATER: "Verstärker (Repeater)",
	TRACKER: "Tracker",
	SENSOR: "Sensor",
	TAK: "TAK",
	CLIENT_HIDDEN: "Teilnehmer versteckt",
	LOST_AND_FOUND: "Verloren & Gefunden",
	TAK_TRACKER: "TAK-Tracker",
	ROUTER_LATE: "Router (verzögert)",
	ALL: "Alle",
	ALL_SKIP_DECODING: "Alle, ohne Entschlüsseln",
	LOCAL_ONLY: "Nur lokale Kanäle",
	KNOWN_ONLY: "Nur bekannte Knoten",
	NONE: "Keine",
	CORE_PORTNUMS_ONLY: "Nur Kernpakete",
	ALL_ENABLED: "Alles an",
	DISABLED: "Aus",
	NOTIFICATIONS_ONLY: "Nur Benachrichtigungen",
	SYSTEM_ONLY: "Nur Systemtöne",
	ENABLED: "An",
	NOT_PRESENT: "Nicht vorhanden",
	DHCP: "DHCP (automatisch)",
	STATIC: "Statisch",
	DEC: "Dezimalgrad",
	DMS: "Grad/Minuten/Sekunden",
	UTM: "UTM",
	MGRS: "MGRS",
	OLC: "Plus Code",
	OSGR: "OSGR",
	METRIC: "Metrisch",
	IMPERIAL: "Imperial",
	OLED_AUTO: "Automatisch",
	DEFAULT: "Standard",
	TWOCOLOR: "Zweifarbig",
	INVERTED: "Invertiert",
	COLOR: "Farbig",
	DEGREES_0: "0°",
	DEGREES_90: "90°",
	DEGREES_180: "180°",
	DEGREES_270: "270°",
	DEGREES_0_INVERTED: "0° gespiegelt",
	DEGREES_90_INVERTED: "90° gespiegelt",
	DEGREES_180_INVERTED: "180° gespiegelt",
	DEGREES_270_INVERTED: "270° gespiegelt",
	LONG_FAST: "Weit / schnell (Standard)",
	LONG_SLOW: "Weit / langsam",
	VERY_LONG_SLOW: "Sehr weit / langsam",
	MEDIUM_SLOW: "Mittel / langsam",
	MEDIUM_FAST: "Mittel / schnell",
	SHORT_SLOW: "Kurz / langsam",
	SHORT_FAST: "Kurz / schnell",
	LONG_MODERATE: "Weit / mittel",
	SHORT_TURBO: "Kurz / Turbo",
	UNSET: "Nicht gesetzt",
	RANDOM_PIN: "Zufalls-PIN (auf dem Display)",
	FIXED_PIN: "Fester PIN",
	NO_PIN: "Ohne PIN",
	DARK: "Dunkel",
	LIGHT: "Hell",
	RED: "Rot",
	ENGLISH: "Englisch",
	FRENCH: "Französisch",
	GERMAN: "Deutsch",
	ITALIAN: "Italienisch",
	PORTUGUESE: "Portugiesisch",
	SPANISH: "Spanisch",
	SWEDISH: "Schwedisch",
	FINNISH: "Finnisch",
	POLISH: "Polnisch",
	TURKISH: "Türkisch",
	SERBIAN: "Serbisch",
	RUSSIAN: "Russisch",
	DUTCH: "Niederländisch",
	GREEK: "Griechisch",
	NORWEGIAN: "Norwegisch",
	SLOVENIAN: "Slowenisch",
	UKRAINIAN: "Ukrainisch",
	BULGARIAN: "Bulgarisch",
	SIMPLIFIED_CHINESE: "Chinesisch (vereinfacht)",
	TRADITIONAL_CHINESE: "Chinesisch (traditionell)",
	BAUD_DEFAULT: "Standard",
	SIMPLE: "Einfach",
	PROTO: "Protobuf",
	TEXTMSG: "Textnachrichten",
	NMEA: "NMEA",
	CALTOPO: "CalTopo",
	WS85: "WS85",
	VE_DIRECT: "VE.Direct",
	UP: "Hoch",
	DOWN: "Runter",
	LEFT: "Links",
	RIGHT: "Rechts",
	SELECT: "Auswahl",
	BACK: "Zurück",
	CANCEL: "Abbrechen",
	CODEC2_DEFAULT: "Standard",
	LOGIC_LOW: "Pegel LOW",
	LOGIC_HIGH: "Pegel HIGH",
	FALLING_EDGE: "Fallende Flanke",
	RISING_EDGE: "Steigende Flanke",
	EITHER_EDGE_ACTIVE_LOW: "Beide Flanken (aktiv LOW)",
	EITHER_EDGE_ACTIVE_HIGH: "Beide Flanken (aktiv HIGH)",
	PRIMARY: "Primär",
	SECONDARY: "Sekundär"
}, z = {
	min: 0,
	max: 255
}, Mh = {
	min: -128,
	max: 127
}, Nh = {
	min: 0,
	max: 65535
}, Ph = {
	User: {
		longName: 24,
		shortName: 4
	},
	"Config.DeviceConfig": { tzdef: 64 },
	"Config.PowerConfig": { deviceBatteryInaAddress: z },
	"Config.NetworkConfig": {
		wifiSsid: 32,
		wifiPsk: 64,
		ntpServer: 32,
		rsyslogServer: 32
	},
	"Config.LoRaConfig": {
		bandwidth: Nh,
		codingRate: z,
		txPower: Mh,
		channelNum: Nh,
		ignoreIncoming: [null, 3]
	},
	"Config.SecurityConfig": {
		publicKey: 32,
		privateKey: 32,
		adminKey: [32, 3]
	},
	"ModuleConfig.MQTTConfig": {
		address: 63,
		username: 63,
		password: 31,
		root: 31
	},
	"ModuleConfig.DetectionSensorConfig": {
		name: 19,
		monitorPin: z
	},
	"ModuleConfig.AudioConfig": {
		pttPin: z,
		i2sWs: z,
		i2sSd: z,
		i2sDin: z,
		i2sSck: z
	},
	"ModuleConfig.ExternalNotificationConfig": {
		outputVibra: z,
		outputBuzzer: z,
		nagTimeout: Nh
	},
	"ModuleConfig.CannedMessageConfig": { allowInputSource: 15 },
	"ModuleConfig.AmbientLightingConfig": {
		current: z,
		red: z,
		green: z,
		blue: z
	},
	"ModuleConfig.StatusMessageConfig": { nodeStatus: 79 },
	"ModuleConfig.MeshBeaconConfig": {
		broadcastMessage: 60,
		broadcastTargets: [null, 4]
	},
	ChannelSettings: {
		psk: 32,
		name: 11
	}
}, Fh = (e, t) => Ph[e.typeName.replace(/^meshtastic\./, "")]?.[t], Ih = (e) => new TextEncoder().encode(e).length;
function Lh(e, t) {
	if (!t || Ih(e) <= t) return e;
	let n = [...e];
	for (; Ih(n.join("")) > t;) n.pop();
	return n.join("");
}
// src/form.js
var Rh = /* @__PURE__ */ new Set([
	N.INT64,
	N.UINT64,
	N.FIXED64,
	N.SFIXED64,
	N.SINT64
]), zh = /* @__PURE__ */ new Set([N.FLOAT, N.DOUBLE]), Bh = /* @__PURE__ */ new Set([
	N.UINT32,
	N.FIXED32,
	N.UINT64,
	N.FIXED64
]), Vh = (e, t) => zh.has(e) || Rh.has(e) ? {
	min: Bh.has(e) ? 0 : -1e400,
	max: 1e400
} : t?.max === void 0 ? Bh.has(e) ? {
	min: 0,
	max: 0xffffffff
} : {
	min: -0x80000000,
	max: 0x7fffffff
} : t, Hh = /psk|password|privateKey/i, B = (e, t = {}, ...n) => {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e === "class" ? r.className = n : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n != null && r.setAttribute(e, n);
	for (let e of n) e != null && r.append(e);
	return r;
};
function Uh(e) {
	let t = "";
	for (let n of e ?? []) t += String.fromCharCode(n);
	return btoa(t);
}
function Wh(e) {
	let t = atob(e.trim());
	return Uint8Array.from(t, (e) => e.charCodeAt(0));
}
function Gh(e, t, n, r, i) {
	let a = "tk-" + Math.random().toString(36).slice(2), o;
	return t === N.BOOL ? (o = B("input", {
		type: "checkbox",
		id: a,
		class: "form-check-input",
		role: "switch"
	}), o.checked = !!n(), o.addEventListener("change", () => r(o.checked))) : t === N.STRING ? (o = B("input", {
		type: Hh.test(e.localName) ? "password" : "text",
		id: a,
		class: "form-control form-control-sm"
	}), o.value = n() ?? "", o.addEventListener("input", () => {
		let e = Lh(o.value, i);
		e !== o.value && (o.value = e), r(e);
	})) : t === N.BYTES ? (o = B("input", {
		type: Hh.test(e.localName) ? "password" : "text",
		id: a,
		class: "form-control form-control-sm",
		placeholder: "Schlüssel (Base64)"
	}), o.value = Uh(n()), o.addEventListener("change", () => {
		try {
			let e = Wh(o.value);
			if (i && e.length > i) throw Error("zu lang");
			r(e), o.classList.remove("is-invalid");
		} catch {
			o.classList.add("is-invalid");
		}
	})) : (o = B("input", {
		type: "number",
		id: a,
		class: "form-control form-control-sm",
		step: zh.has(t) ? "any" : "1"
	}), o.value = String(n() ?? 0), o.addEventListener("input", () => {
		let { min: e, max: n } = Vh(t, i), a = Number(o.value), s = o.value.trim() !== "" && a >= e && a <= n && (zh.has(t) || Number.isInteger(a));
		o.classList.toggle("is-invalid", !s), s && (Rh.has(t) ? r(BigInt(o.value)) : r(zh.has(t) ? parseFloat(o.value) : parseInt(o.value, 10)));
	})), {
		input: o,
		id: a
	};
}
function Kh(e, t, n) {
	let r = "tk-" + Math.random().toString(36).slice(2), i = B("select", {
		id: r,
		class: "form-select form-select-sm"
	});
	for (let t of e.values) {
		let e = B("option", { value: String(t.number) }, Ah(t));
		i.append(e);
	}
	return i.value = String(t() ?? 0), i.addEventListener("change", () => n(parseInt(i.value, 10))), {
		input: i,
		id: r
	};
}
function qh(e, t, n, r) {
	return t.type === "checkbox" ? B("div", { class: "form-check form-switch mb-2" }, t, B("label", {
		class: "form-check-label",
		for: n
	}, e)) : B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: n
	}, e), t, r ? B("div", { class: "form-text" }, r) : null);
}
function V(e, ...t) {
	return B("fieldset", { class: "border rounded p-3 h-100" }, B("legend", { class: "float-none w-auto px-1 fs-6 fw-bold" }, e), ...t);
}
function Jh(e, t, n = {}) {
	let r = B("div");
	for (let i of e.fields) {
		if (i.deprecated || n.skip?.includes(i.localName)) continue;
		let a = kh(i.localName), o = () => t[i.localName], s = (e) => {
			t[i.localName] = e, n.onChange?.();
		};
		if (!i.oneof) switch (i.fieldKind) {
			case "scalar": {
				let c = n.custom?.[i.localName], { input: l, id: u } = c ? c(o, s) : Gh(i, i.scalar, o, s, Fh(e, i.localName)), d = qh(a, l, u);
				if (i.localName === "fixedPin") {
					let e = () => d.classList.toggle("d-none", t.mode !== 1);
					r.addEventListener("change", e), e();
				}
				r.append(d);
				break;
			}
			case "enum": {
				let { input: e, id: t } = Kh(i.enum, o, s);
				r.append(qh(a, e, t));
				break;
			}
			case "message": {
				t[i.localName] || (t[i.localName] = F(i.message));
				let e = B("fieldset", { class: "border rounded p-2 mb-2" }, B("legend", { class: "float-none w-auto px-1 fs-6 fw-bold" }, a));
				e.append(Jh(i.message, t[i.localName], n)), r.append(e);
				break;
			}
			case "list": {
				if (i.listKind === "message") break;
				let t = "tk-" + Math.random().toString(36).slice(2), n = B("textarea", {
					id: t,
					rows: "2",
					class: "form-control form-control-sm",
					placeholder: "ein Wert pro Zeile"
				});
				n.value = (o() ?? []).map((e) => i.scalar === N.BYTES ? Uh(e) : String(e)).join("\n"), n.addEventListener("change", () => {
					let t = n.value.split("\n").map((e) => e.trim()).filter(Boolean), [r, a] = [Fh(e, i.localName) ?? []].flat(), o;
					try {
						if (o = i.listKind === "enum" ? t.map((e) => parseInt(e, 10)) : i.scalar === N.BYTES ? t.map(Wh) : i.scalar === N.STRING ? t : Rh.has(i.scalar) ? t.map((e) => BigInt(e)) : t.map(Number), o.some((e) => Number.isNaN(e) || r && e.length > r) || a && o.length > a) throw Error("ungültig");
						n.classList.remove("is-invalid");
					} catch {
						return n.classList.add("is-invalid");
					}
					s(o);
				}), r.append(qh(a, n, t, "ein Wert pro Zeile"));
				break;
			}
		}
	}
	return r;
}
var Yh = { telemetry: [[14, "Geräte-Telemetrie ins Netz senden"]] };
function Xh(e, t) {
	return (Yh[e] ?? []).map(([n, r]) => {
		let i = `tk-neu-${e}-${n}`, a = B("input", {
			type: "checkbox",
			class: "form-check-input",
			id: i
		});
		return a.checked = !!t.$unknown?.some((e) => e.no === n && e.data[0]), a.addEventListener("change", () => {
			t.$unknown = [...(t.$unknown ?? []).filter((e) => e.no !== n), {
				no: n,
				wireType: 0,
				data: new Uint8Array([+!!a.checked])
			}];
		}), B("div", { class: "form-check form-switch mb-2" }, a, B("label", {
			class: "form-check-label",
			for: i
		}, r));
	});
}
function Zh(e, t) {
	return t && e.payloadVariant.case === "telemetry" && (e.payloadVariant.value.$unknown = [{
		no: 14,
		wireType: 0,
		data: new Uint8Array([1])
	}]), e;
}
var Qh = (e) => !!e?.$unknown?.some((e) => e.no === 14 && e.data[0]), $h = (e) => Object.assign(Error(e), { de: !0 });
function eg(e) {
	if (e?.de) return e.message;
	let t = e?.name ?? "", n = String(e?.message ?? e ?? "");
	return t === "NotFoundError" || /No port selected|User cancelled/i.test(n) ? "Kein Gerät ausgewählt." : t === "SecurityError" ? "Der Browser hat den Zugriff verweigert. Seite über https öffnen und erneut versuchen." : t === "NetworkError" || /Failed to open serial port|already open/i.test(n) ? "Der USB-Anschluss ist belegt. Andere Programme oder Browser-Tabs mit dem Gerät schließen und neu verbinden." : t === "InvalidStateError" ? "Die Verbindung ist schon offen. Erst trennen, dann neu verbinden." : /timeout|timed out/i.test(n) ? "Zeitüberschreitung: Das Gerät antwortet nicht. Kabel prüfen und neu verbinden." : /Bluetooth|GATT/i.test(n) ? "Bluetooth-Verbindung fehlgeschlagen. Gerät in der Nähe? Bluetooth am Gerät an?" : /Failed to connect|Couldn't sync|Invalid head of packet|Failed to read/i.test(n) ? "Keine Verbindung zum Bootloader. Kabel neu stecken; falls nötig die Taste beim Einstecken gedrückt halten." : "Unerwarteter Fehler (" + n + ").";
}
// src/live.js
var tg = (e) => String(e ?? "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, ""), ng = "local";
async function rg(e, t = {}) {
	if (!e.startsWith("http:")) return fetch(e, t);
	try {
		return await fetch(e, {
			...t,
			targetAddressSpace: ng
		});
	} catch (n) {
		if (n instanceof TypeError && ng === "local" && /targetAddressSpace|enum/i.test(n.message)) return ng = "private", fetch(e, {
			...t,
			targetAddressSpace: ng
		});
		throw n;
	}
}
var ig = class extends kl {
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(7e3)]);
			try {
				let t = await rg(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status}`);
				this.emitStatus(7), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
					type: "packet",
					data: new Uint8Array(e)
				});
			} finally {
				this.inflightReadController = void 0;
			}
		}
	}
	async writeToRadio(e) {
		try {
			let t = await rg(`${this.url}/api/v1/toradio`, {
				method: "PUT",
				headers: { "Content-Type": "application/x-protobuf" },
				body: e.slice().buffer,
				signal: AbortSignal.timeout(4e3)
			});
			if (!t.ok) throw Error(`toradio ${t.status}`);
		} catch (e) {
			if (!this.closingByUser) return void this.emitStatus(2, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
			throw e;
		}
	}
};
async function ag(e) {
	if (e = tg(e), !e) throw $h("Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).");
	let t;
	try {
		let n = await rg(`http://${e}/api/v1/toradio`, {
			method: "OPTIONS",
			signal: AbortSignal.timeout(3e4)
		});
		if (!n.ok) throw Error("toradio " + n.status);
		t = new ig(`http://${e}`);
	} catch {
		try {
			t = await kl.create(e, !0);
		} catch {
			throw Object.assign($h(`Das Gerät unter ${e} ist nicht erreichbar.`), { unreachable: !0 });
		}
	}
	t.interval && clearInterval(t.interval), t.interval = setInterval(() => void t.safePoll(), 400);
	let n = t.writeToRadio.bind(t);
	return t.writeToRadio = async (e) => {
		await n(e), setTimeout(() => void t.safePoll(), 30);
	}, t;
}
var og = (e, t = 3e3) => Promise.race([Promise.resolve(e), new Promise((e) => setTimeout(e, t))]);
function sg(e, t, n, r) {
	let i = Date.now();
	e.events.onFromRadio.subscribe(() => i = Date.now());
	let a = setInterval(() => {
		if (!n()) return void (i = Date.now());
		let e = Date.now() - i;
		e > 25e3 ? (clearInterval(a), r()) : e > 1e4 && t("hb");
	}, 3e3);
	return () => clearInterval(a);
}
// src/devicebar.js
var cg = (e) => B("i", { class: "fas " + e + " me-1" }), lg = () => typeof window < "u" && window.ThinkKiraHost?.version >= 1 ? window.ThinkKiraHost : null, ug = null, dg = 0, fg = 0;
function pg(e) {
	let t = lg();
	if (ug = e, clearTimeout(fg), !t || !t.verbunden || e.connected || e.busy) return;
	let n = dg + 8e3 - Date.now();
	if (n > 0) return void (fg = setTimeout(() => pg(ug), n));
	dg = Date.now(), queueMicrotask(() => e.connect("host"));
}
var mg = !1;
function hg() {
	let e = lg();
	e && !mg && (mg = !0, e.beiAenderung((e) => {
		e.verbunden && ug && !ug.connected && !ug.busy ? (dg = 0, pg(ug)) : !e.verbunden && ug?.connected && ug.disconnect?.();
	}));
}
function gg(e) {
	let { connected: t, busy: n } = e;
	if ((e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	]).some((e) => e !== "serial") && lg()) {
		hg(), pg(e);
		let n = t ? _g(e, t).filter(Boolean) : [];
		return B("div", { class: "card card-body mb-3 tk-devbar tk-devbar-app" + (n.length ? "" : " d-none") }, ...n);
	}
	let r = B("input", {
		type: "text",
		class: "form-control form-control-sm",
		placeholder: "Adresse im WLAN",
		value: e.host ?? "",
		"aria-label": "Adresse des Geräts im WLAN",
		inputmode: "url"
	});
	r.addEventListener("input", () => e.onHost?.(r.value)), r.addEventListener("keydown", (t) => t.key === "Enter" && e.connect("wlan"));
	let i = (t, n) => t in navigator ? () => e.connect(n) : () => e.onError?.((n === "ble" ? "Bluetooth" : "USB") + " geht nur in Chrome oder Edge am Computer. Alternativ per WLAN verbinden."), a = t ? e.status + (e.version ? " · ThinkKira " + e.version : "") : e.status === "getrennt" ? "nicht verbunden" : e.status, o = e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	];
	return B("div", { class: "card card-body mb-3 tk-devbar" }, B("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, B("span", { class: "fw-bold me-1" }, cg("fa-microchip"), "Gerät:"), ...t || n ? [] : [
		o.includes("serial") ? B("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("serial", "serial")
		}, cg("fa-plug"), "USB") : null,
		o.includes("ble") ? B("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("bluetooth", "ble")
		}, cg("fa-broadcast-tower"), "Bluetooth") : null,
		o.includes("wlan") ? B("div", { class: "input-group input-group-sm w-auto" }, r, B("button", {
			type: "button",
			class: "btn btn-primary",
			onclick: () => e.connect("wlan")
		}, cg("fa-wifi"), "WLAN")) : null
	], t || n ? B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => e.disconnect()
	}, cg("fa-times"), "Trennen") : null, B("span", { class: "badge " + (t ? "text-bg-success" : "text-bg-secondary") }, a)), ..._g(e, t), !t && e.hint ? B("div", { class: "form-text" }, e.hint) : null);
}
function _g(e, t) {
	let n = (t || e.panelOffline) && e.panel?.filter(Boolean).length ? e.panel.filter(Boolean) : null, r = e.panelOpen !== !1;
	return [n ? B("div", { class: "border-top mt-2 pt-1" }, B("button", {
		type: "button",
		class: "btn btn-link btn-sm p-0 text-decoration-none fw-bold d-flex align-items-center gap-1",
		style: "color:inherit",
		"aria-expanded": r ? "true" : "false",
		onclick: () => e.onPanel?.(!r)
	}, cg("fa-exchange-alt"), e.panelTitle ?? "Mit dem Gerät", B("i", { class: "fas " + (r ? "fa-chevron-up" : "fa-chevron-down") + " small text-muted ms-1" })), r ? B("div", { class: "d-flex flex-wrap align-items-center" }, ...n) : null) : null];
}
var vg, yg;
function bg(e, t = !1) {
	vg && vg.isConnected || (vg = B("div", {
		class: "position-fixed bottom-0 end-0 p-3 tk-toast",
		style: "z-index:2000;max-width:min(32rem,100vw)",
		role: "status",
		"aria-live": "polite"
	}), document.body.append(vg));
	let n = B("button", {
		type: "button",
		class: "btn-close ms-2",
		"aria-label": "Schließen",
		onclick: () => vg.replaceChildren()
	});
	vg.replaceChildren(B("div", { class: "alert shadow py-2 mb-0 d-flex align-items-start " + (t ? "alert-danger" : "alert-success") }, B("div", { class: "flex-grow-1" }, e), n)), clearTimeout(yg), yg = setTimeout(() => vg.replaceChildren(), t ? 15e3 : 6e3);
}
// src/einstellungen.js
var xg = (e) => e.replace(/ \(.*\)$/, ""), Sg = (e, t) => {
	let n = e.values.find((e) => e.number === (t ?? 0));
	return n ? xg(Ah(n)) : "";
}, Cg = (...e) => e.filter(Boolean).join(" · "), wg = (e, t = []) => e.fields.filter((e) => !e.deprecated && !e.oneof && !t.includes(e.localName)).map((e) => kh(e.localName)), Tg = [
	["Netz", [
		"region",
		"usePreset",
		"modemPreset",
		"hopLimit"
	]],
	["Senden", ["txEnabled", "txPower"]],
	["MQTT", ["ignoreMqtt", "configOkToMqtt"]]
];
function Eg(e, t = []) {
	let n = e.fields.map((e) => e.localName), r = Tg.flatMap(([, e]) => e), i = n.filter((e) => !r.includes(e));
	return [...Tg, ["Feineinstellung", i]].map(([e, r]) => [e, n.filter((e) => !r.includes(e) || t.includes(e))]);
}
function Dg(e) {
	return new Promise((t) => {
		let n = B("input", {
			type: "file",
			accept: e,
			class: "d-none"
		}), r = (e) => (n.remove(), t(e));
		n.addEventListener("change", () => r(n.files[0] ?? null)), n.addEventListener("cancel", () => r(null)), document.body.append(n), n.click();
	});
}
var Og = (e) => B("i", {
	class: "fas " + e,
	"aria-hidden": "true"
}), H = null, kg = null, Ag = !0, jg = "", Mg = 0, Ng = "", Pg = null, Fg = null, Ig = () => H.gruppen.flatMap((e) => e.zeilen.filter(Boolean)), Lg = (e) => Ig().find((t) => t.id === e);
async function Rg(e) {
	let t = Lg(e);
	t && !Bg(t) && (t.aktion ? (document.activeElement?.blur?.(), await t.aktion(), (H.leise ?? H.rerender)()) : (kg.matches || (Mg = window.scrollY), Ag = !1, H.go(e), kg.matches || window.scrollTo(0, 0)));
}
async function zg(e, t) {
	await Lg(e)?.setzen(t), Ng = "", (H.leise ?? H.rerender)();
}
var Bg = (e) => !!H.aus && !e.immer;
function Vg(e, t) {
	let n = Bg(e), r = "tk-e-zeile" + (e.gefahr ? " gefahr" : "") + (!H.aus && kg.matches && H.seite === e.id ? " aktiv" : ""), i = t || (n ? "" : e.wert), a = B("span", { class: "tk-e-text" }, B("b", {}, e.titel), i ? B("small", {}, i) : null);
	if (e.setzen && !e.optionen) {
		let t = B("input", {
			type: "checkbox",
			role: "switch",
			class: "form-check-input",
			"data-id": e.id,
			disabled: n ? "" : null,
			onchange: (t) => zg(e.id, t.target.checked)
		});
		return t.checked = !!e.an && !n, B("label", { class: r + (n ? " aus" : "") }, Og(e.ic), a, B("span", { class: "form-switch" }, t));
	}
	if (e.optionen) {
		let t = B("select", {
			class: "form-select form-select-sm",
			"data-id": e.id,
			"aria-label": e.titel,
			onchange: (t) => zg(e.id, t.target.value)
		}, ...e.optionen.map(([e, t]) => B("option", { value: e }, t)));
		return t.value = e.an, B("label", { class: r }, Og(e.ic), a, t);
	}
	return B("button", {
		type: "button",
		class: r,
		"data-id": e.id,
		disabled: n ? "" : null,
		"aria-current": r.endsWith(" aktiv") ? "true" : null,
		onclick: () => Rg(e.id)
	}, Og(e.ic), a, e.neu ? B("span", { class: "badge text-bg-danger" }, String(e.neu)) : null, Og("fa-chevron-right tk-e-pfeil"));
}
function Hg(e, t) {
	let n = (e) => !!e && (e.toLowerCase().includes(t) || (H.tr?.(e) ?? "").toLowerCase().includes(t));
	return !t || n(e.titel) || !Bg(e) && n(e.wert) ? !0 : e.suche?.find(n) ?? !1;
}
function Ug() {
	let e = jg.trim().toLowerCase(), t = H.gruppen.map((t) => ({
		titel: t.titel,
		zeilen: t.zeilen.filter(Boolean).map((t) => [t, Hg(t, e)]).filter(([, e]) => e)
	})).filter((e) => e.zeilen.length), n = JSON.stringify([
		kg.matches,
		!!H.aus,
		H.seite,
		t.map((e) => [e.titel, e.zeilen.map(([e, t]) => [
			e.id,
			e.titel,
			e.wert,
			e.an,
			e.neu,
			t
		])])
	]);
	if (n === Ng) return;
	Ng = n;
	let r = Pg.gruppen.contains(document.activeElement) ? document.activeElement.dataset.id : null;
	Pg.gruppen.replaceChildren(...t.length ? t.map((e) => B("section", { class: "tk-e-gruppe" }, B("h2", {}, e.titel), B("div", { class: "tk-e-karte" }, ...e.zeilen.map(([e, t]) => Vg(e, typeof t == "string" ? t : ""))))) : [B("p", { class: "tk-e-leer" }, "Nichts gefunden. Versuche ein anderes Wort.")]), r && Pg.gruppen.querySelector(`[data-id="${r}"]`)?.focus({ preventScroll: !0 });
}
function Wg() {
	let e = B("input", {
		type: "search",
		class: "tk-e-feld",
		placeholder: "Einstellungen suchen",
		"aria-label": "Einstellungen suchen",
		autocomplete: "off",
		enterkeyhint: "search"
	});
	e.addEventListener("input", () => {
		jg = e.value, Ug();
	});
	let t = B("div", { class: "tk-e-gruppen" }), n = B("div", { class: "tk-e-links" }, B("label", { class: "tk-e-suche" }, Og("fa-search"), e), t), r = B("div", { class: "tk-e-inhalt" });
	Pg = {
		box: B("div", { class: "tk-e" }, n, r),
		links: n,
		rechts: r,
		gruppen: t
	};
}
function Gg(e, t) {
	H = t;
	let n = window.ThinkKiraHost?.appZeilen?.();
	n?.length && (H.gruppen = [...H.gruppen, {
		titel: "App",
		zeilen: n.map((e) => ({
			...e,
			immer: !0
		}))
	}]), kg || (kg = matchMedia("(min-width: 900px)"), kg.addEventListener("change", () => H.rerender())), Pg || Wg();
	let { box: r, links: i, rechts: a } = Pg;
	H.aus && (Ag = !0);
	let o = !H.aus && (kg.matches || !Ag);
	if (i.hidden = o && !kg.matches, a.hidden = !o, r.classList.toggle("tk-e-pc", kg.matches), r.parentNode !== e) e.replaceChildren(r);
	else for (let t of [...e.children]) t !== r && t.remove();
	if (r.before(...(H.oben ?? []).filter(Boolean)), !(o && H.still && a.childElementCount && Fg === H.seite)) {
		if (o) {
			Fg = H.seite;
			let e = Lg(H.seite)?.titel ?? "", t = kg.matches ? null : B("button", {
				type: "button",
				class: "tk-e-zurueck",
				"aria-label": "Zurück zur Übersicht",
				onclick: () => {
					Ag = !0, H.rerender(), window.scrollTo(0, Mg);
				}
			}, Og("fa-chevron-left"));
			a.replaceChildren(...[B("div", { class: "tk-e-kopf" }, ...[t, B("h2", {}, e)].filter(Boolean)), H.content()].filter(Boolean));
		} else a.replaceChildren();
	}
	i.hidden || Ug();
}
// src/mqtt.js
var Kg = fi, qg = {
	standort: 1,
	werte: 2,
	name: 4,
	text: 8,
	andere: 16
}, Jg = {
	text: 32,
	standort: 64,
	funk: 128,
	zeit: 256
}, Yg = 511, Xg = qg.standort | qg.werte | qg.name | Jg.standort | Jg.zeit, Zg = "mqtt.meshtastic.org", Qg = (e) => new TextEncoder().encode(e).length, $g = {
	wlan: "Das Gerät verbindet sich selbst über sein WLAN.",
	programm: "Über das ThinkKira-Programm oder die App (USB oder Bluetooth). Das Gerät muss dort verbunden sein."
}, e_ = (e) => ({
	maske: +e[0],
	zustand: +e[1]
});
function t_(e) {
	let t = e.moduleConfig.mqtt;
	return t ? t.enabled ? "An, " + n_(e) : "Aus" : "wird gelesen …";
}
var n_ = (e) => window.ThinkKiraHost?.mqttStand?.() || [
	"nicht verbunden",
	"verbunden",
	"über Programm oder App"
][e.mq?.zustand ?? 0] || "nicht verbunden";
function r_(e) {
	let { state: t } = e, n = t.moduleConfig.mqtt;
	if (!n || !t.mq) return V("MQTT", B("div", { class: "text-muted small" }, "wird gelesen …"));
	Date.now() - t.mqFrage < 1e4 || (t.mqFrage = Date.now(), setTimeout(() => e.kiraSend("mqtt"), 0));
	let r = wd(Kg.ModuleConfig.ModuleConfig_MQTTConfigSchema, n), i = !r.enabled && t.mq.maske === Yg ? Xg : t.mq.maske, a = 0, o = (e, t, n, r) => {
		let i = "tk-mqtt-" + a++, o = B("input", {
			type: "checkbox",
			role: "switch",
			class: "form-check-input",
			id: i,
			"aria-label": e,
			onchange: (e) => n(e.target.checked)
		});
		return o.checked = t, B("div", { class: "form-check form-switch mb-2" }, o, B("label", {
			class: "form-check-label",
			for: i
		}, e, r ? B("small", { class: "d-block text-muted" }, r) : null));
	}, s = (e, t, n) => o(e, !!(i & t), (e) => i = e ? i | t : i & ~t, n), c = (e, t, n, i = {}) => {
		let a = "tk-mqtt-" + t, o = B("input", {
			type: "text",
			class: "form-control form-control-sm",
			id: a,
			value: r[t] ?? "",
			autocomplete: "off",
			spellcheck: "false",
			...i
		});
		return o.addEventListener("input", () => {
			r[t] = t === "password" ? o.value : o.value.trim(), o.classList.toggle("is-invalid", Qg(r[t]) > n);
		}), B("div", { class: "mb-2" }, B("label", {
			class: "form-label small mb-1",
			for: a
		}, e), o, B("div", { class: "invalid-feedback" }, `Höchstens ${n} Zeichen.`));
	}, l = n.enabled ? n_(t) : "aus", u = e.weg === "wlan" && !t.config.network?.wifiEnabled, d = V("Server", o("MQTT einschalten", r.enabled, (e) => r.enabled = e, "Status: " + l), u ? B("div", { class: "alert alert-warning small py-2 mb-2" }, "WLAN ist aus. MQTT geht erst, wenn du WLAN einschaltest.") : null, e.weg === "programm" && !window.ThinkKiraHost?.mqttStand ? B("div", { class: "alert alert-warning small py-2 mb-2" }, "Dieses Gerät hat kein WLAN. MQTT braucht das ThinkKira-Programm oder die App in einer Version, die MQTT weiterleitet.") : null, c("Adresse", "address", 63, {
		placeholder: "mqtt.example.com:8883",
		inputmode: "url",
		autocapitalize: "off"
	}), B("div", { class: "form-text mb-2" }, `Leer oder ${Zg}: öffentlicher Server. Dort können Fremde mitlesen.`), c("Benutzer", "username", 63, {
		placeholder: "leer = ohne Anmeldung",
		autocapitalize: "off"
	}), c("Passwort", "password", 31, {
		type: "password",
		autocomplete: "new-password"
	}), o("Verschlüsselte Verbindung (TLS)", r.tlsEnabled, (e) => r.tlsEnabled = e, "Meist Port 8883, ohne TLS Port 1883"), B("div", { class: "small text-muted mb-2" }, "Weg: " + $g[e.weg]), B("details", { class: "small" }, B("summary", {}, "Erweitert"), Jh(Kg.ModuleConfig.ModuleConfig_MQTTConfigSchema, r, { skip: [
		"enabled",
		"address",
		"username",
		"password",
		"encryptionEnabled",
		"jsonEnabled",
		"tlsEnabled",
		"proxyToClientEnabled"
	] }))), f = V("Senden", s("Standort", qg.standort, "Position des Geräts und Wegpunkte"), s("Akku und Gerätewerte", qg.werte, "Akku, Spannung, Laufzeit"), s("Name und Gerätetyp", qg.name), s("Nachrichten", qg.text, "Kanal-Nachrichten und alles Übrige"), s("Daten anderer Geräte im Funknetz", qg.andere, "Bei öffentlichen Servern nur, wenn diese Geräte es erlauben")), ee = V("Holen", s("Uhrzeit", Jg.zeit, e.weg === "wlan" ? "Aus dem Internet per WLAN" : "Vom PC oder Handy"), s("Nachrichten", Jg.text), s("Standorte anderer Geräte", Jg.standort), s("Geholtes ins Funknetz weitergeben", Jg.funk, "Braucht Sendezeit")), te = /* @__PURE__ */ new Map(), ne = V("Kanäle", ...t.channels.filter((e) => e && e.role !== 0).map((e) => {
		let t = "tk-mqtt-ch" + e.index, n = B("select", {
			class: "form-select form-select-sm w-auto",
			id: t
		});
		for (let [e, t] of [
			["0", "aus"],
			["1", "senden"],
			["2", "holen"],
			["3", "senden + holen"]
		]) n.append(B("option", { value: e }, t));
		let r = +!!e.settings?.uplinkEnabled + (e.settings?.downlinkEnabled ? 2 : 0);
		return n.value = String(r), n.addEventListener("change", () => +n.value === r ? te.delete(e.index) : te.set(e.index, +n.value)), B("div", { class: "d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2" }, B("label", { for: t }, `Kanal ${e.index} · ${e.settings?.name || (e.index ? "ohne Name" : "Standard")}`), n);
	}), o("Inhalt verschlüsselt lassen", r.encryptionEnabled, (e) => r.encryptionEnabled = e, "Lesen kann nur, wer den Kanal-Schlüssel hat"));
	return B("div", {}, e.grid(d, f, ee, ne), e.btn("Speichern", async () => {
		let n = t.channels.filter((e) => e && e.role !== 0).map((e) => te.get(e.index) ?? +!!e.settings?.uplinkEnabled + (e.settings?.downlinkEnabled ? 2 : 0));
		if (r.enabled && !n.some(Boolean)) return e.toast("Bitte unten bei „Kanäle“ mindestens einen Kanal auf senden oder holen stellen.", !0);
		if (/^\w+:\/\//.test(r.address)) return e.toast("Bitte die Adresse ohne mqtt:// oder https:// eintragen, z. B. mqtt.example.com:8883.", !0);
		if (Qg(r.address) > 63 || Qg(r.username) > 63 || Qg(r.password) > 31) return e.toast("Bitte zuerst die rot markierten Felder prüfen.", !0);
		if (r.proxyToClientEnabled = e.weg === "programm", !await e.kiraSpeichern("mqtt|" + i)) return;
		let a = t.config.lora, o = r.enabled && a?.ignoreMqtt && n.some((e) => e & 2) && i & (Jg.text | Jg.standort);
		await e.withEdit((e) => {
			let n = [e.setModuleConfig(F(Kg.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
				case: "mqtt",
				value: r
			} }))];
			for (let [r, i] of te) {
				let a = wd(Kg.Channel.ChannelSchema, t.channels[r]);
				a.settings.uplinkEnabled = !!(i & 1), a.settings.downlinkEnabled = !!(i & 2), t.channels[r] = a, n.push(e.setChannel(a));
			}
			return o && (t.config.lora = wd(Kg.Config.Config_LoRaConfigSchema, a), t.config.lora.ignoreMqtt = !1, n.push(e.setConfig(F(Kg.Config.ConfigSchema, { payloadVariant: {
				case: "lora",
				value: t.config.lora
			} })))), Promise.all(n);
		}) && (t.moduleConfig.mqtt = r, t.mq = {
			...t.mq,
			maske: i
		}, te.clear());
	}, "primary", "fa-save"));
}
// src/fueralle.js
var i_ = 287, a_ = 7, o_ = (e) => new Promise((t) => setTimeout(t, e)), s_ = (e) => B("i", {
	class: "fas " + e,
	"aria-hidden": "true"
}), c_ = (e) => ({
	m5: "M5",
	sx: "SX",
	gat: "GAT"
})[e] ?? e ?? "";
function l_() {
	let e = lg();
	if (!e?.alle) return [];
	let t = e.alle();
	return t.length > 1 ? t : [];
}
async function u_(e, t) {
	let n = await lg().transport(e), r = new vl(n);
	try {
		await new Promise((e, t) => {
			let n = setTimeout(() => t(/* @__PURE__ */ Error("Gerät antwortet nicht.")), 3e4);
			r.events.onDeviceStatus.subscribe((t) => t === a_ && (clearTimeout(n), e())), r.configure().catch(() => {});
		}), ((e) => e?.catch?.((e) => console.warn("Für alle:", e)))(t(r, (e) => r.sendPacket(new TextEncoder().encode(e), i_, "self", 0, !1, !1).catch((e) => console.warn(e))));
		let e = Date.now();
		for (; r.queue?.queue?.some((e) => !e.sent);) {
			if (Date.now() - e > 6e4) throw Error("Das Gerät nimmt keine Daten an.");
			await o_(100);
		}
		await o_(300);
	} finally {
		try {
			r.complete?.();
		} catch {}
		try {
			await n.disconnect();
		} catch {}
	}
}
var d_ = (e) => (t) => (t.beginEditSettings?.().catch?.(() => {}), e(t), t.commitEditSettings());
function f_(e) {
	let t = lg(), n = l_();
	return !n.length || e.gleicherTyp && !n.some((e) => e.id !== t.id && e.geraet === t.geraet) ? null : B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-info tk-fa-knopf " + (e.klasse ?? "ms-2 mt-2"),
		onclick: () => p_(e)
	}, s_("fa-layer-group me-1"), "Für alle übernehmen");
}
function p_(e) {
	let t = lg(), n = l_();
	if (!n.length) return;
	let r = t.geraet, i = n.map((n) => {
		let i = n.id === t.id, a = !e.gleicherTyp || n.geraet === r, o = B("input", {
			type: "checkbox",
			class: "form-check-input",
			checked: a ? "" : null,
			disabled: a ? null : ""
		}), c = B("small", {}, [
			c_(n.geraet),
			i ? "dieses Gerät" : null,
			a ? null : "anderer Typ – wird übersprungen"
		].filter(Boolean).join(" · ")), l = B("span", { class: "tk-fa-ende" }), u = B("label", { class: "tk-fa-zeile" + (a ? "" : " aus") }, o, B("span", { class: "tk-fa-text" }, B("b", {}, n.name || n.id), c), l);
		return o.addEventListener("change", s), {
			g: n,
			hier: i,
			box: o,
			ende: l,
			zeile: u
		};
	}), a = B("button", {
		type: "button",
		class: "btn btn-primary"
	}), o = B("button", {
		type: "button",
		class: "btn btn-outline-secondary",
		onclick: () => l.remove()
	}, "Schließen");
	function s() {
		let e = i.filter((e) => e.box.checked).length;
		a.disabled = !e, a.replaceChildren(s_("fa-paper-plane me-1"), e === 1 ? "An 1 Gerät senden" : `An ${e} Geräte senden`);
	}
	s(), a.addEventListener("click", async () => {
		a.disabled = !0, o.disabled = !0, i.forEach((e) => e.box.disabled = !0);
		let t = 0, n = 0;
		for (let r of i) if (r.box.checked) {
			r.ende.replaceChildren(B("span", {
				class: "spinner-border spinner-border-sm",
				"aria-hidden": "true"
			}));
			try {
				r.hier ? (document.activeElement?.blur?.(), await Promise.race([e.hier(), o_(1e4)])) : await u_(r.g.id, e.senden), r.ende.replaceChildren(s_("fa-check text-success")), t++;
			} catch (e) {
				r.ende.replaceChildren(B("span", {
					class: "text-danger small",
					title: String(e?.message ?? e)
				}, s_("fa-times me-1"), "Fehler")), n++;
			}
		}
		c.replaceChildren(B("div", { class: "small " + (n ? "text-warning" : "text-success") }, n ? `${t} übernommen, ${n} mit Fehler.` : `An ${t} ${t === 1 ? "Gerät" : "Geräte"} übertragen.`), o), o.disabled = !1;
	});
	let c = B("div", { class: "tk-fa-fuss" }, o, a), l = B("div", {
		class: "tk-fa-huelle",
		onclick: (e) => e.target === l && !o.disabled && l.remove()
	}, B("div", {
		class: "tk-fa-blatt",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Für alle übernehmen"
	}, B("div", { class: "tk-fa-kopf" }, s_("fa-layer-group"), B("b", {}, "Für alle übernehmen")), B("div", { class: "tk-fa-was" }, e.was), B("div", { class: "small text-muted" }, "Diese Geräte bekommen die Einstellung:"), B("div", { class: "tk-fa-liste" }, ...i.map((e) => e.zeile)), c));
	document.body.append(l), a.focus();
}
// src/speichern.js
var m_ = 287, h_ = (e) => new Promise((t) => setTimeout(t, e));
async function g_(e, t = 15e3) {
	let n = Date.now();
	for (; e.queue?.queue?.some((e) => !e.sent);) {
		if (Date.now() - n > t) return !1;
		await h_(50);
	}
	return !0;
}
async function __(e, t) {
	let n = new TextEncoder().encode(t);
	if (!e || n.length > 233) return !1;
	let r = null;
	return e.sendPacket(n, m_, "self", 0, !1, !1).catch((e) => r = e instanceof Error ? e : null), await g_(e) && !r;
}
function v_() {
	let e = null, t = !1, n = !1, r = (e) => !e.closest?.(".tk-e-links, .tk-msg-input"), i = (e) => r(e.target) && e.target.type !== "file" && (n = !0);
	return {
		an(n) {
			if (e !== n) {
				e = n, n.addEventListener("input", i), n.addEventListener("change", i), n.addEventListener("pointerdown", () => t = !0);
				for (let e of ["pointerup", "pointercancel"]) window.addEventListener(e, () => setTimeout(() => t = !1, 50));
			}
		},
		frei: () => n = !1,
		get gedrueckt() {
			return t;
		},
		get geaendert() {
			return n;
		},
		get tippt() {
			let t = document.activeElement;
			return !!e?.contains(t) && r(t) && (/^(TEXTAREA|SELECT)$/.test(t.tagName) || t.tagName === "INPUT" && !/^(checkbox|radio|file|button)$/.test(t.type));
		}
	};
}
// src/schluessel.js
function y_(e, t) {
	let n = F(fi.Admin.AdminMessageSchema, { payloadVariant: {
		case: "setConfig",
		value: F(fi.Config.ConfigSchema, { payloadVariant: {
			case: "security",
			value: t
		} })
	} });
	return e.sendPacket(Bp(fi.Admin.AdminMessageSchema, n), fi.Portnums.PortNum.ADMIN_APP, "self");
}
function b_(e) {
	let t = e?.deviceId;
	if (!t?.length) {
		let n = e?.$unknown?.find((e) => e.no === 12)?.data;
		t = n?.length === 17 && n[0] === 16 ? n.subarray(1) : n?.length === 16 ? n : null;
	}
	return !t?.length || t.every((e) => e === t[0]) ? "" : [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function x_() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32));
	return e[0] &= 248, e[31] = e[31] & 127 | 64, e;
}
function S_(e, t) {
	let n = e.config?.security?.security;
	if (!n || !(n.privateKey || n.publicKey) || t && e.chip === t) return {
		config: e.config,
		fremd: !1
	};
	let { privateKey: r, publicKey: i, ...a } = n;
	return {
		config: {
			...e.config,
			security: {
				...e.config.security,
				security: a
			}
		},
		fremd: !0
	};
}
// src/standort.js
function C_(e) {
	let t = String(e ?? "").trim();
	if (!t || /[^\d\s.,;°+\-NSEWO]/i.test(t)) return null;
	let n = t.includes("."), r = [...t.matchAll(n ? /([+-]?\d+(?:\.\d+)?)\s*°?\s*([NSEWO])?/gi : /([+-]?\d+(?:,\d+)?)\s*°?\s*([NSEWO])?/gi)];
	if (r.length !== 2) return null;
	let [i, a] = r.map(([, e, t]) => Number(e.replace(",", ".")) * (/[SW]/i.test(t ?? "") ? -1 : 1));
	return Math.abs(i) > 90 || Math.abs(a) > 180 || !i && !a ? null : {
		lat: i,
		lon: a
	};
}
var w_ = (e) => `${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}`, T_ = () => !window.thinkkira && "geolocation" in navigator;
function E_() {
	return new Promise((e, t) => navigator.geolocation.getCurrentPosition((t) => e({
		lat: t.coords.latitude,
		lon: t.coords.longitude
	}), t, {
		enableHighAccuracy: !0,
		maximumAge: 6e4,
		timeout: 2e4
	}));
}
function D_(e, t) {
	if (!T_()) return null;
	let n = B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary me-2 mt-2",
		style: "white-space:nowrap"
	}, B("i", { class: "fas fa-crosshairs me-1" }), "Meinen Standort einsetzen");
	return n.addEventListener("click", async () => {
		n.disabled = !0;
		try {
			e.value = w_(await E_()), e.dispatchEvent(new Event("input", { bubbles: !0 }));
		} catch {
			t("Kein Standort. Bitte den Standort im Handy oder Browser erlauben oder von Hand eintragen.", !0);
		}
		n.disabled = !1;
	}), n;
}
function O_({ state: e, toast: t, renderSoon: n }) {
	let r = e.config.position;
	if (!r) return null;
	let i = e.nodes.get(e.myNodeNum), a = i?.position, o = r.fixedPosition && (a?.latitudeI || a?.longitudeI) ? {
		lat: a.latitudeI / 1e7,
		lon: a.longitudeI / 1e7
	} : null, s = B("input", {
		type: "text",
		id: "tk-fest",
		class: "form-control form-control-sm",
		placeholder: "52.39060, 13.06450",
		autocomplete: "off",
		value: e.festEntwurf ?? (o ? w_(o) : "")
	});
	s.addEventListener("input", () => e.festEntwurf = s.value);
	let c = (e, t, n, r) => B("button", {
		type: "button",
		class: `btn btn-sm btn-${n} me-2 mt-2`,
		style: "white-space:nowrap",
		onclick: r
	}, B("i", { class: `fas ${t} me-1` }), e), l = async (r, a, o) => {
		let s = e.device;
		if (!s) return t("Bitte zuerst das Gerät verbinden.", !0);
		let c = !1;
		if (r(s).catch((e) => c ||= e instanceof Error || !!e?.error && e.error !== 3), !await g_(s) || c) return t("Nicht gespeichert: Das Gerät nimmt keine Daten an.", !0);
		t(a ? "Fester Standort gespeichert." : "Fester Standort ist aus."), e.config.position.fixedPosition = a, i && (i.position = o), e.festEntwurf = null, n();
	};
	return V("Fester Standort", B("div", { class: "form-text mb-2" }, "Für ein Gerät ohne GPS oder ohne Empfang: Es nutzt dann immer diese Position, auch für andere im Mesh sichtbar. Die Zahlen bekommst du in Google Maps mit einem Rechtsklick auf den Ort."), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-fest"
	}, "Breite, Länge"), s), B("div", { class: "small text-muted" }, r.fixedPosition ? o ? "Fester Standort ist an." : "Fester Standort ist an, aber ohne Position." : "Fester Standort ist aus."), c("Standort speichern", "fa-save", "primary", () => {
		let e = C_(s.value);
		return e ? l((t) => t.setFixedPosition(e.lat, e.lon), !0, {
			...a,
			latitudeI: Math.round(e.lat * 1e7),
			longitudeI: Math.round(e.lon * 1e7)
		}) : t("Bitte Breite und Länge eintragen, zum Beispiel 52.3906, 13.0645.", !0);
	}), D_(s, t), r.fixedPosition ? c("Ausschalten", "fa-times", "outline-secondary", () => l((e) => e.removeFixedPosition(), !1, void 0)) : null);
}
// src/mapupload.js
var k_ = fi, A_ = 287, j_ = 162, M_ = (e) => Math.round(e / 1024), N_ = (e) => e.length >= 40 && new TextDecoder().decode(e.subarray(0, 4)) === "TKM1", P_ = class {
	constructor(e, t) {
		this.getDevice = e, this.getMyNode = t, this.waiter = null, this.log = [], this.t0 = 0, this.resume = null;
	}
	mlog(...e) {
		this.log.push(((Date.now() - this.t0) / 1e3).toFixed(1) + " s  " + e.join(" ")), this.log.length > 300 && this.log.splice(1, 1);
	}
	onText(e) {
		let [t, n, r, ...i] = e.split("|");
		return t === "err" ? (this.mlog("Gerät meldet:", n), this.waiter?.reject(Error(n)), !1) : t === "k" && (n === "ready" ? this.waiter?.resolve("ready") : n === "ok" ? this.waiter?.resolve("ok") : n === "info" ? this.waiter?.resolve({
			info: !0,
			size: +r
		}) : n === "none" ? this.waiter?.resolve({
			info: !1,
			size: 0
		}) : n === "a" && this.waiter?.resolve(i.length >= 2 ? {
			got: +r,
			expected: +i[0],
			up: i[1] === "1",
			diag: i.length >= 6 ? `frei ${i[2]}, Befehle ${i[3]}, verzögert ${i[4]}, verloren ${i[5]}` : ""
		} : +r), !0);
	}
	wait(e, t, n = () => !0) {
		return new Promise((r, i) => {
			this.waiter = {
				resolve: (e) => n(e) && r(e),
				reject: i
			}, setTimeout(() => i(Error(t)), e);
		}).finally(() => this.waiter = null);
	}
	async fastSend(e) {
		let t = this.getDevice(), n = t.queue, r = Date.now();
		for (; n?.lock && Date.now() - r < 15e3;) await new Promise((e) => setTimeout(e, 20));
		n && (n.lock = !0);
		let i;
		try {
			i = t.transport.toDevice.getWriter();
			for (let t of e) {
				let e = F(k_.Mesh.MeshPacketSchema, {
					payloadVariant: {
						case: "decoded",
						value: {
							payload: new TextEncoder().encode(t),
							portnum: A_
						}
					},
					from: this.getMyNode(),
					to: this.getMyNode(),
					id: Math.floor(Math.random() * 0x7fffffff) + 1,
					wantAck: !1
				});
				await i.write(Bp(k_.Mesh.ToRadioSchema, F(k_.Mesh.ToRadioSchema, { payloadVariant: {
					case: "packet",
					value: e
				} })));
			}
		} finally {
			i?.releaseLock(), n && (n.lock = !1, n.queue?.some((e) => !e.sent) && n.processQueue(t.transport.toDevice).catch((e) => console.warn(e)));
		}
	}
	async query() {
		let e = this.wait(4e3, "keine Quittung", (e) => typeof e == "object");
		await this.fastSend(["mapq"]);
		try {
			let t = await e;
			return typeof t == "object" ? t : {
				got: t,
				expected: 0,
				up: !1
			};
		} catch {
			return null;
		}
	}
	async info() {
		let e = this.wait(5e3, "keine Antwort", (e) => typeof e == "object" && "info" in e);
		await this.fastSend(["mapi"]);
		try {
			return await e;
		} catch {
			return null;
		}
	}
	async upload(e, t = {}) {
		let n = t.label ?? "Karte", r = t.cancelled ?? (() => !1);
		if (!N_(e)) throw $h("Das ist keine ThinkKira-Kartendatei (.tkm).");
		this.log.length = 0, this.t0 = Date.now(), this.mlog("Start", n, e.length, "Byte");
		let i = 0, a = await this.query();
		if (this.mlog("Stand im Gerät:", a ? `${a.got}/${a.expected} läuft=${a.up} ${a.diag ?? ""}` : "keine Antwort"), a?.up && a.expected === e.length && a.got > 0 && a.got < e.length && this.resume === n) i = a.got, this.mlog("Setze fort bei", i);
		else for (let t = 0;; t++) {
			let n = this.wait(1e4, "Das Gerät antwortet nicht auf den Kartenstart. Bitte Gerät neu starten und erneut verbinden.", (e) => e === "ready");
			await this.fastSend(["mapb|" + e.length]);
			try {
				await n, this.mlog("Gerät bereit");
				break;
			} catch (e) {
				if (this.mlog("Kartenstart ohne Antwort, Versuch", t + 1, e.message), t >= 2 || r()) throw e;
			}
		}
		this.resume = n;
		let o = 0, s = i;
		for (; i < e.length;) {
			if (r()) throw $h("Abgebrochen.");
			let n = "";
			for (let t of e.subarray(i, i + j_)) n += String.fromCharCode(t);
			let a = this.wait(2500, "keine Quittung", (e) => typeof e == "number" && e > i);
			await this.fastSend(["mapd|" + i + "|" + btoa(n)]);
			let c;
			try {
				c = await a;
			} catch (t) {
				if (this.mlog("keine Quittung bei", i, "Versuch", o + 1), t.message !== "keine Quittung") throw t;
				if (++o > 36) throw $h(`Das Gerät quittiert seit 90 Sekunden nicht mehr (bei ${M_(i)} von ${M_(e.length)} KB). Gerät neu starten, neu verbinden und nochmal übertragen – es geht dann an dieser Stelle weiter.`);
				if (o % 3 == 0) {
					let e = await this.query();
					if (this.mlog("Stand im Gerät:", e ? `${e.got}/${e.expected} läuft=${e.up} ${e.diag ?? ""}` : "keine Antwort"), e && !e.up) throw $h("Das Gerät hat den Kartenempfang abgebrochen. Bitte nochmal übertragen.");
					e && (i = e.got);
				}
				continue;
			}
			o = 0, i = c, (i - s >= 4096 || i >= e.length) && (s = i, t.onProgress?.(i, e.length));
		}
		this.mlog("alle Daten übertragen");
		let c = !1;
		for (let e = 0; e < 4 && !c; e++) {
			let t = this.wait(15e3, "Das Gerät hat das Ende nicht bestätigt.", (e) => e === "ok");
			await this.fastSend(["mape"]);
			try {
				await t, c = !0;
			} catch (t) {
				if (this.mlog("Abschluss ohne Bestätigung, Versuch", e + 1, t.message), !t.message.includes("bestätigt")) throw t;
			}
		}
		this.resume = null;
		let l = await this.info();
		if (l ||= await this.info(), this.mlog("Karte im Gerät:", l ? l.info ? l.size + " Byte" : "keine" : "keine Antwort"), l && (!l.info || l.size !== e.length)) throw $h(l.info ? `Die Karte im Gerät ist unvollständig (${M_(l.size)} von ${M_(e.length)} KB). Bitte nochmal übertragen.` : "Das Gerät hat die Karte nicht gespeichert. Bitte nochmal übertragen – hilft das nicht, auf dem Gerät Tracks löschen (Platz) und neu starten.");
		if (!c && !l) throw $h("Alle Daten sind übertragen, aber das Gerät hat den Abschluss nicht bestätigt. Gerät trennen, neu verbinden und unter Karte nachsehen.");
		return this.mlog("fertig"), !0;
	}
}, F_ = {
	"pos.send": ["Position senden", "Position senden"],
	"light.toggle": ["Licht: immer an ↔ bei Taste", "Licht: bei Taste"],
	"light.cycle": ["Licht: aus / bei Taste / immer", "Licht: bei Taste"],
	"light.onoff": ["Beleuchtung ein/aus (ab 0.8.17)", "Beleuchtung: an"],
	"light.timeout": ["Licht aus nach: Automatik / 1 / 2 / 5 / 10 min / nie (ab 0.8.17)", "Licht aus nach: Automatik"],
	"sound.toggle": ["Töne an/aus", "Töne: an"],
	"leds.toggle": ["LED-Hinweise an/aus", "LED-Hinweise: an"],
	"screen.off": ["Bildschirm aus", "Bildschirm aus"],
	"msg.reply": ["Auf letzte Nachricht antworten", "msg.reply"],
	"msg.new": ["Neue Nachricht an alle", "msg.new"],
	"msg.chats": ["Alle Chats anzeigen", "msg.chats"],
	"msg.clear": ["Nachrichten löschen", "msg.clear"],
	"nav.goto": ["Navigieren zu … (feste Liste: Wegpunkt/Knoten/Route)", "nav.goto"],
	"nav.wpsave": ["Wegpunkt hier speichern", "nav.wpsave"],
	"map.follow": ["Karte folgt: immer / erst am Rand / nie (ab 0.7.8)", "Karte folgt: immer"],
	"nav.route": ["Route navigieren/beenden: bei mehreren Routen Auswahl nach Name (Routen aus der Karte, ab 0.7.7)", "Route …"],
	"wp.manage": ["Wegpunkte verwalten", "wp.manage"],
	"nav.stop": ["Navigation stoppen (nur sichtbar, wenn eine läuft)", "Navigation stoppen"],
	"nav.pause": ["Navigation pausieren/fortsetzen (nur sichtbar, wenn eine läuft, ab 0.7.9)", "Navigation pausieren"],
	"nav.towp": ["Navigieren zu Wegpunkt … (ab 0.7.9)", "Wegpunkt …"],
	"nav.tonode": ["Navigieren zu Knoten … (ab 0.7.9)", "Knoten …"],
	"page.nav": ["Zur Seite Navigation (ab 0.7.9)", "Zur Navigation"],
	"page.map": ["Zur Seite Karte (ab 0.7.9)", "Zur Karte"],
	"page.compass": ["Zur Seite Kompass (ab 0.7.9)", "Zum Kompass"],
	"page.weather": ["Zur Seite Wetter (ab 0.9.1)", "Zum Wetter"],
	"weather.refresh": ["Wetter neu laden (ab 0.9.1)", "Wetter neu laden"],
	"weather.toggle": ["Wetter-Seite an/aus (ab 0.9.2)", "Wetter: an"],
	"wifiloc.toggle": ["WLAN-Ortung an/aus (ab 0.9.2)", "WLAN-Ortung: aus"],
	"nav.track": ["Track starten/stoppen", "Track starten"],
	"track.manage": ["Tracks verwalten (ab 0.8.3)", "Tracks verwalten"],
	"track.clear": ["Track löschen", "track.clear"],
	"map.offline": ["Karten-Info", "map.offline"],
	"map.move": ["Karte verschieben (Tasten-Modus)", "map.move"],
	"map.zoomin": ["Hineinzoomen", "map.zoomin"],
	"map.zoomout": ["Herauszoomen", "map.zoomout"],
	"map.center": ["Zur eigenen Position", "map.center"],
	"map.rotate": ["Ausrichtung Norden/Laufrichtung", "Ausrichtung: Laufrichtung"],
	"map.wphere": ["Wegpunkt in Kartenmitte", "map.wphere"],
	"map.gohere": ["Zur Kartenmitte navigieren", "map.gohere"],
	"nodes.list": ["Knotenliste (mit Knoten-Menü)", "nodes.list"],
	ping: ["Reichweitentest (Ping)", "ping"],
	"radio.mode": ["Funkmodus wechseln", "Zu Kira-Funk wechseln"],
	"radio.stats": ["Funk-Statistik", "radio.stats"],
	pages: ["Seiten ein/aus", "pages"],
	"bt.toggle": ["Bluetooth an/aus", "Bluetooth ausschalten"],
	"wifi.toggle": ["WLAN an/aus (Neustart, ab 0.8.17)", "WLAN einschalten"],
	wifi: ["WLAN & Web (Adresse anzeigen)", "wifi"],
	"sys.info": ["System-Info", "sys.info"],
	"display.refresh": ["Volles Auffrischen (Blinken): aus/selten/normal/oft", "Auffrischen: normal"],
	"display.saver": ["Bildschirmschoner: aus/1/5/15/30 min", "Bildschirmschoner: aus"],
	"display.saverstyle": ["Bildschirmschoner: was er zeigt (Uhr, Logo mit Uhr/Datum/Name, Bild, Infos, Text)", "Schoner: Uhr"],
	"display.saverlogo": ["Bildschirmschoner hell oder dunkel (weißer oder schwarzer Hintergrund)", "Schoner hell"],
	"display.saverdemo": ["Bildschirmschoner jetzt zeigen", "Bildschirmschoner zeigen"],
	"display.clean": ["Bildschirm jetzt auffrischen", "Bildschirm auffrischen"],
	"alarm.list": ["Wecker & Erinnerungen", "Wecker"],
	"power.profile": ["Energiesparprofil wählen", "Energiesparen"],
	"sys.time": ["Uhrzeit, Zeitzone, Sommerzeit", "Uhrzeit & Zeitzone"],
	"sys.lang": ["Sprache Deutsch/Englisch (ab 0.8.3)", "Sprache"],
	"live.toggle": ["Live-Standort senden an/aus (ab 0.8.6)", "Live-Standort: an"],
	"sys.update": ["Update suchen und installieren", "Update"],
	"sys.reboot": ["Neustart", "sys.reboot"],
	"sys.off": ["Ausschalten", "sys.off"],
	home: ["Zur Startseite", "Zur Startseite"],
	sos: ["SOS auslösen", "SOS auslösen"]
}, I_ = "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n";
function L_(e) {
	let t = [
		[],
		[],
		[],
		[],
		[],
		[],
		[],
		[]
	], n = -1, r = null;
	if (String(e).split("\n").forEach((e, i) => {
		let a = e.replace(/\r$/, "");
		if (!a) return;
		let o = a[0], s = a.slice(1), c = (e) => {
			throw Error("Menü, Zeile " + (i + 1) + ": " + e);
		};
		if (o === "P") n = +s, n >= 0 && n < 8 && s !== "" || c("ungültige Seite"), r = null;
		else if (n < 0) c("Eintrag ohne Seite");
		else if (o === "I") {
			let e = s.indexOf("|"), i = {
				action: e < 0 ? s : s.slice(0, e),
				label: e < 0 ? "" : s.slice(e + 1)
			};
			if (i.action === "sensor.toggle") return;
			F_[i.action] || c("unbekannte Aktion " + i.action), (r ? r.sub : t[n]).push(i);
		} else o === "S" ? (r && c("höchstens 2 Menü-Ebenen"), r = {
			label: s || "Untermenü",
			sub: []
		}, t[n].push(r)) : o === "E" ? r = null : c("unbekannter Zeilentyp");
	}), !t[5].length) throw Error("Das Menü der Einstellungen darf nicht leer sein.");
	return !t[6].length && e !== "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n" && (t[6] = L_(I_)[6]), !t[7].length && e !== "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n" && (t[7] = L_(I_)[7]), t;
}
var R_ = "nmphosxx", z_ = (e) => typeof e == "string" && e.length === 6 ? e + "xx" : e;
// src/designer.js
function B_(e) {
	if (e = String(e ?? ""), e.length === 6 && [...e].sort().join("") === "012345") e += "67";
	else if (e.length === 7 && [...e].sort().join("") === "0123456") e += "7";
	else if (e.length !== 8 || [...e].sort().join("") !== "01234567") return null;
	return e.replace("5", "") + "5";
}
var V_ = "fltbwh", H_ = "n|mgwlvcB", U_ = (e) => !e || e === "n" || e === "n|mgwlcB" ? H_ : e, W_ = {
	order: "01263475",
	pages: 237,
	start: "cbrgl",
	setp: V_,
	replies: [
		"OK",
		"Ja",
		"Nein",
		"Bin unterwegs",
		"Komme gleich",
		"Alles gut",
		"Wo bist du?",
		"Brauche Hilfe"
	],
	keys: R_,
	bar: H_,
	menus: L_(I_),
	tips: [],
	saver: {
		timeout: 0,
		style: 0,
		refresh: 0,
		text: "",
		image: "",
		logo: 1
	}
};
function G_(e) {
	let t = [];
	for (let n of e.split("\n")) n[0] === "T" ? t.push({
		title: n.slice(1),
		text: ""
	}) : n[0] === "L" && t.length && (t.at(-1).text += (t.at(-1).text ? "\n" : "") + n.slice(1));
	return t;
}
function K_(e) {
	let [t, n, r, i, a] = e, o = e.length > 5 ? e.slice(5).join("|") : void 0, s = String(t ?? "").length;
	return {
		order: B_(t) ?? W_.order,
		pages: n & 255 | (s === 6 ? 64 : 0) | (s < 8 ? 128 : 0),
		start: String(r ?? "").split("/")[0],
		setp: String(r ?? "").includes("/") ? String(r).split("/")[1] : V_,
		replies: (i ?? "").split(";").filter(Boolean),
		keys: z_(a || "nmphosxx"),
		bar: U_(o)
	};
}
function q_(e = ".json,application/json") {
	return new Promise((t) => {
		let n = B("input", {
			type: "file",
			accept: e
		});
		n.addEventListener("change", () => t(n.files[0] ?? null)), n.click();
	});
}
if (typeof document < "u" && !document.getElementById("tk-designer-css")) {
	let e = document.createElement("style");
	e.id = "tk-designer-css", e.textContent = "@media (min-width:992px){.tk-sticky{position:sticky;top:1rem}}", document.head.append(e);
}
// src/main.js
var U = fi, J_ = 7, W = {
	device: null,
	status: "getrennt",
	myNodeNum: 0,
	chip: "",
	metadata: null,
	config: {},
	moduleConfig: {},
	channels: [],
	nodes: /* @__PURE__ */ new Map(),
	waypoints: /* @__PURE__ */ new Map(),
	messages: [],
	unread: 0,
	msgTo: "ch:0",
	wifiNets: null,
	wifi: null,
	wlanHost: localStorage.getItem("tk-wlan-host") ?? "",
	wlanHelp: !1,
	wifiScanning: !1,
	kira: null,
	kiraStats: null,
	kiraPending: null,
	page: "device",
	dirty: !1
}, Y_, X_ = v_();
async function Z_(e) {
	W.wlanHost = tg(e), localStorage.setItem("tk-wlan-host", W.wlanHost);
	try {
		let e = await ag(W.wlanHost);
		return W.wlanHelp = !1, e;
	} catch (e) {
		throw e.unreachable ? (W.wlanHelp = !0, $h(e.message + " Siehe Hinweis unten.")) : e;
	}
}
var Q_ = (e, t) => [
	4e3,
	9e3,
	16e3
].forEach((n) => setTimeout(() => W.device === e && !W.kira && K(t), n));
async function $_(e, t = null) {
	try {
		i1("verbinde …");
		let n = e === "host" ? await window.ThinkKiraHost.transport() : e === "serial" ? t ? await Sl.createFromPort(t, 115200) : await Sl.create(115200) : e === "wlan" ? await Z_(W.wlanHost) : await wl.create();
		W.kind = e, W.lastFrame = Date.now();
		let r = new vl(n);
		W.device = r, W.transport = n, W.transportKind = {
			serial: "USB",
			wlan: "WLAN",
			ble: "Bluetooth",
			host: {
				serial: "USB",
				wlan: "WLAN",
				ble: "Bluetooth"
			}[window.ThinkKiraHost?.art]
		}[e], W.config = {}, W.moduleConfig = {}, W.channels = [], W.nodes.clear(), W.messages = [], W.unread = 0, W.kira = null, W.energy = null, W.sos = null, W.sosX = null, W.sosXDraft = null, W.sosEntwurf = W.nameEntwurf = W.modusEntwurf = W.antwortEntwurf = W.apEntwurf = null, W.live = null, W.liveFrage = 0, W.mq = null, W.mqAlt = void 0, W.mqFrage = 0, W.wifiLoc = null, W.wifiLoc = null, W.lichtAus = void 0, W.battNote = void 0, W.alarms = null, W.alarmsDraft = null, W.boot = null, W.kiraStats = null, W.kiraStatsAsked = !1, W.wifiNets = null, W.wifi = null, W.wifiSaved = W.wifiSavedBuf = null, W.wifiSavedAsked = !1, W.wifiEdit = null, W.ui = null, W.menuText = W.menuBuf = null, W.tips = W.tipsBuf = null, W.devWps = W.wpBuf = null, W.wpAsked = !1, W.mapInfo = void 0, W.mapAsked = !1, W.bootLog = W.bootLogBuf = null, r.events.onDeviceStatus.subscribe((e) => {
			e === J_ ? (W.stopWatch?.(), W.stopWatch = sg(r, K, () => Z("0.7.7"), () => {
				W.device === r && (e1(r, n), n1("Verbindung verloren (Gerät neu gestartet?)"));
			}), i1("verbunden"), K(`time|${Math.floor(Date.now() / 1e3)}`), K("get"), Q_(r, "get"), K("ui"), K("mg"), K("tg")) : e === 2 && W.device === r && !W.closing ? (e1(r, n), n1("Verbindung verloren")) : e === 6 && i1("lese Einstellungen …");
		}), r.events.onMyNodeInfo.subscribe((e) => {
			W.myNodeNum = e.myNodeNum, W.chip = b_(e);
		}), r.events.onDeviceMetadataPacket.subscribe((e) => {
			W.metadata = e.data, G();
		}), r.events.onConfigPacket.subscribe((e) => {
			e.payloadVariant.case && (W.config[e.payloadVariant.case] = e.payloadVariant.value), G();
		}), r.events.onModuleConfigPacket.subscribe((e) => {
			e.payloadVariant.case && (W.moduleConfig[e.payloadVariant.case] = e.payloadVariant.value), G();
		}), r.events.onChannelPacket.subscribe((e) => {
			W.channels[e.index] = e, G();
		}), r.events.onNodeInfoPacket.subscribe((e) => {
			W.nodes.set(e.num, e), G();
		}), r.events.onMeshPacket.subscribe(N1), r.events.onMessagePacket.subscribe((e) => {
			W.messages.push({
				from: e.from,
				to: e.to,
				channel: e.channel,
				text: e.data,
				time: e.rxTime?.getTime?.() || Date.now(),
				mine: e.from === W.myNodeNum
			}), W.messages.length > 300 && W.messages.shift(), e.from !== W.myNodeNum && W.unread++, G();
		}), r.events.onPositionPacket.subscribe((e) => {
			let t = W.nodes.get(e.from);
			t && (t.position = e.data), G();
		}), W.diag = {
			frames: 0,
			packets: 0,
			kira: 0,
			logs: []
		}, r.events.onFromRadio.subscribe(() => {
			W.diag.frames++, W.lastFrame = Date.now();
		}), r.events.onMeshPacket.subscribe(() => W.diag.packets++), r.events.onLogRecord.subscribe((e) => {
			/rate|queue|full|drop|ignore|kira|error|fail/i.test(e.message ?? "") && (W.diag.logs.push(e.message), W.diag.logs.length > 15 && W.diag.logs.shift());
		}), r.events.onWaypointPacket.subscribe((e) => {
			W.waypoints.set(e.data.id, {
				...e.data,
				from: e.from
			}), G();
		});
		let i = setInterval(() => {
			if (W.device !== r || W.status === "verbunden") return clearInterval(i);
			Date.now() - W.lastFrame > 4e3 && r.configure().catch(() => {});
		}, 5e3);
		await r.configure();
	} catch (e) {
		console.error(e), W.device && await e1(W.device, W.transport), n1("Fehler: " + eg(e));
	}
}
async function e1(e, t) {
	try {
		e?.complete?.();
	} catch {}
	try {
		await og(e?.transport?.toDevice?.close());
	} catch {}
	try {
		await og(t?.disconnect());
	} catch {}
}
async function t1(e, t) {
	t && await new Promise((e) => setTimeout(e, 7e3));
	let n = Date.now();
	for (; Date.now() - n < 25e3;) {
		if (W.device !== e) return;
		if (!t && e.queue?.queue?.every((e) => e.sent) && K(Z("0.7.7") ? "hb" : "get"), await new Promise((e) => setTimeout(e, 1e3)), W.device === e && Date.now() - W.lastFrame > 4e3) {
			await e1(e, W.transport), n1("Gerät startet neu. Verbindung getrennt. Bitte danach neu verbinden.");
			return;
		}
	}
}
function n1(e) {
	W.stopWatch?.(), W.stopWatch = null, W.device = null, W.transport = null, W.dirty = !1, W.kira = null, W.energy = null, W.sos = null, W.sosX = null, W.sosXDraft = null, W.live = null, W.alarms = null, W.alarmsDraft = null, W.kiraStats = null, W.wifiNets = null, W.wifiScanning = !1, W.ui = null, W.menuText = W.menuBuf = null, W.tips = W.tipsBuf = null, i1(e);
}
async function r1() {
	W.device && (!W.dirty || confirm("Es gibt ungespeicherte Änderungen. Trotzdem trennen und verwerfen?")) && (W.closing = !0, i1("trenne …"), await e1(W.device, W.transport), W.closing = !1, n1("getrennt – das Gerät kann jetzt abgezogen werden"));
}
window.addEventListener("beforeunload", (e) => {
	W.device && W.dirty && e.preventDefault();
}), window.addEventListener("pagehide", () => {
	W.device && e1(W.device, W.transport);
});
function i1(e) {
	if (W.status === e) return G();
	W.status = e, $();
}
var a1 = 0;
function G() {
	a1 ||= setTimeout(() => {
		if (a1 = 0, X_.gedrueckt) return G();
		$(!0);
	}, 150);
}
async function o1(e, t) {
	let n = W.device;
	if (!n) return Q("Bitte zuerst das Gerät verbinden.", !0);
	if (Y_?.querySelector(".is-invalid")) return Q("Bitte zuerst die rot markierten Felder prüfen.", !0);
	let r = document.activeElement?.tagName === "BUTTON" ? document.activeElement : null, i = r?.innerHTML, a = !1;
	r && (r.disabled = !0, r.replaceChildren(B("span", {
		class: "spinner-border spinner-border-sm me-1",
		"aria-hidden": "true"
	}), "Speichere …")), Q("Speichere …");
	try {
		let i = null, o = (e) => e?.catch?.((e) => {
			console.warn("Speichern:", e), e instanceof Error ? i ??= e : e?.error && e.error !== 3 && (i ??= $h("Das Gerät hat die Einstellung abgelehnt."));
		});
		if (t || o(n.beginEditSettings?.()), o(e(n)), t || o(n.commitEditSettings()), !await g_(n)) throw $h("Das Gerät nimmt keine Daten an.");
		if (i) throw i;
		Q("Gespeichert und ans Gerät übertragen. Es übernimmt die Einstellungen (startet ggf. neu)."), W.dirty = !1, a = !0, t1(n, t), r && (r.replaceChildren(R1("fa-check"), "Gespeichert"), r.classList.add("btn-success"));
	} catch (e) {
		console.error(e), Q("Fehler beim Speichern: " + eg(e), !0), r && r.replaceChildren(R1("fa-exclamation-triangle"), "Fehler");
	} finally {
		r && setTimeout(() => {
			r.disabled = !1, r.classList.remove("btn-success"), r.innerHTML = i;
		}, 3e3);
	}
	return a;
}
var s1 = (e, t, n) => n ? e[t] = n : e[t], c1 = (e, t) => e === "security" ? o1((n) => y_(n, s1(W.config, e, t)), !0) : o1((n) => n.setConfig(F(U.Config.ConfigSchema, { payloadVariant: {
	case: e,
	value: s1(W.config, e, t)
} }))), l1 = (e, t) => (n) => n.setConfig(F(U.Config.ConfigSchema, { payloadVariant: {
	case: e,
	value: s1(W.config, e, t)
} })), u1 = (e, t) => (n) => n.setModuleConfig(F(U.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
	case: e,
	value: s1(W.moduleConfig, e, t)
} })), d1 = (e, t) => o1((n) => n.setModuleConfig(F(U.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
	case: e,
	value: s1(W.moduleConfig, e, t)
} })));
function f1() {
	let e = {
		thinkkira: 1,
		created: (/* @__PURE__ */ new Date()).toISOString(),
		chip: W.chip,
		config: {},
		moduleConfig: {},
		channels: [],
		owner: null
	};
	for (let [t, n] of Object.entries(W.config)) e.config[t] = Cm(U.Config.ConfigSchema, F(U.Config.ConfigSchema, { payloadVariant: {
		case: t,
		value: n
	} }));
	for (let [t, n] of Object.entries(W.moduleConfig)) e.moduleConfig[t] = Cm(U.ModuleConfig.ModuleConfigSchema, F(U.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
		case: t,
		value: n
	} }));
	e.telemetrieSenden = Qh(W.moduleConfig.telemetry);
	for (let t of W.channels) t && e.channels.push(Cm(U.Channel.ChannelSchema, t));
	let t = W.nodes.get(W.myNodeNum);
	return t?.user && (e.owner = Cm(U.Mesh.UserSchema, t.user)), e;
}
function p1() {
	let e = new Blob([JSON.stringify(f1(), null, 2)], { type: "application/json" });
	B("a", {
		href: URL.createObjectURL(e),
		download: `thinkkira-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`
	}).click();
}
async function m1(e) {
	let t = JSON.parse(await e.text());
	if (!t.config) return Q("Keine gültige Sicherung", !0);
	let { config: n, fremd: r } = S_(t, W.chip);
	await o1((e) => {
		let r = [];
		for (let t of Object.values(n)) r.push(e.setConfig(Qm(U.Config.ConfigSchema, t)));
		for (let n of Object.values(t.moduleConfig ?? {})) r.push(e.setModuleConfig(Zh(Qm(U.ModuleConfig.ModuleConfigSchema, n), t.telemetrieSenden ?? Qh(W.moduleConfig.telemetry))));
		for (let n of t.channels ?? []) r.push(e.setChannel(Qm(U.Channel.ChannelSchema, n)));
		return t.owner && r.push(e.setOwner(Qm(U.Mesh.UserSchema, t.owner))), Promise.all(r);
	}) && r && Q("Sicherung eingespielt. Die Mesh-Nummer dieses Geräts bleibt, damit nicht zwei Geräte dieselbe haben.");
}
var h1 = () => W.myNodeNum ? "!" + (W.myNodeNum >>> 0).toString(16).padStart(8, "0") : "–";
async function g1() {
	let e = W.config.security;
	if (!e?.publicKey?.length) return Q("Das Gerät hat noch keinen Schlüssel. Bitte zuerst unter „Funk“ die Region wählen.", !0);
	if (!confirm("Diesem Gerät eine neue Mesh-Nummer geben? Das Gerät startet neu. Andere sehen es dann als neues Gerät, die alte Nummer kommt nicht zurück. Name, Kanäle und Einstellungen bleiben.")) return;
	let t = wd(U.Config.Config_SecurityConfigSchema, e);
	t.privateKey = x_(), t.publicKey = /* @__PURE__ */ new Uint8Array(), await o1((e) => y_(e, t), !0) && Q("Neue Mesh-Nummer wird übernommen. Das Gerät startet neu.");
}
var _1 = () => V("Mesh-Nummer", B("div", { class: "mb-2" }, "Jetzige Nummer: ", B("strong", {}, h1())), X("Jedes Gerät braucht eine eigene Nummer. Haben zwei Geräte dieselbe, gib einem davon hier eine neue."), J("Neue Mesh-Nummer", g1, "outline-danger", "fa-random")), v1 = [{
	name: "potsdam-ludwigsfelde",
	title: "Potsdam – Ludwigsfelde",
	kind: "region",
	bbox: [
		52.26,
		12.95,
		52.45,
		13.32
	]
}];
function y1() {
	W.mapList === void 0 && (W.mapList = null, fetch(D1() + "?maps=1").then((e) => e.ok ? e.json() : Promise.reject()).then((e) => {
		W.mapList = Array.isArray(e.maps) && e.maps.length ? e.maps : null, G();
	}).catch(() => {}));
}
function b1(e) {
	let t = W.nodes.get(W.myNodeNum)?.position;
	if (!t?.latitudeI) return null;
	let n = t.latitudeI * 1e-7, r = t.longitudeI * 1e-7, i = e.filter((e) => n >= e.bbox[0] && n <= e.bbox[2] && r >= e.bbox[1] && r <= e.bbox[3]), a = (e) => ({
		full: 0,
		region: 1
	})[e.kind] ?? 2;
	return i.sort((e, t) => a(e) - a(t) || (e.bbox[2] - e.bbox[0]) * (e.bbox[3] - e.bbox[1]) - (t.bbox[2] - t.bbox[0]) * (t.bbox[3] - t.bbox[1])), i[0] ?? null;
}
var x1 = [
	["region", "Stadt/Gebiet"],
	["full", "Alle Wege"],
	["grid", "Übersicht"]
], S1 = (e) => e.kind === "full" || e.kind === "region" ? e.kind : "grid", C1 = [
	"",
	"nur Hauptstraßen",
	"Straßen und Feldwege",
	"alle Wege"
];
function w1(e) {
	let t = e.title;
	return e.kind === "full" && e.group && t.startsWith(e.group + " – ") && (t = t.slice(e.group.length + 3)), t.replace(/^Umgebung /, "");
}
function T1() {
	y1();
	let e = W.mapList || v1;
	if (!e.length) return B("div", { class: "small text-muted mb-2" }, "Keine passende Karte im Verzeichnis.");
	let t = b1(e);
	W.mapPick && e.some((e) => e.name === W.mapPick) || (W.mapPick = (t ?? e[0]).name);
	let n = e.find((e) => e.name === W.mapPick), r = (e) => e.land ?? "Weitere", i = [...new Set(e.map(r))].sort((e, t) => (e === "Weitere") - (t === "Weitere") || e.localeCompare(t, "de")), a = W.mapLand && i.includes(W.mapLand) ? W.mapLand : r(n), o = e.filter((e) => r(e) === a), s = x1.filter(([e]) => o.some((t) => S1(t) === e)), c = W.mapKind && s.some(([e]) => e === W.mapKind) ? W.mapKind : S1(n.land === a || r(n) === a ? n : o[0]), l = o.filter((e) => S1(e) === c).sort((e, t) => (e.group ?? "").localeCompare(t.group ?? "", "de") || w1(e).localeCompare(w1(t), "de")), u = l.some((e) => e.name === W.mapPick) ? W.mapPick : l[0]?.name;
	W.mapPick = u;
	let d = (e, t, n, r) => {
		let i = B("select", {
			class: "form-select form-select-sm",
			"aria-label": e,
			onchange: r
		});
		for (let e of t) i.append(e);
		return i.value = n, B("div", { class: "mb-2" }, B("label", { class: "form-label small mb-0" }, e), i);
	}, f = d("Bundesland", i.map((e) => B("option", { value: e }, e)), a, (e) => (W.mapLand = e.target.value, W.mapKind = null, W.mapPick = null, $())), ee = B("div", {
		class: "btn-group btn-group-sm mb-2",
		role: "group",
		"aria-label": "Art der Karte"
	}, ...s.map(([e, t]) => B("button", {
		type: "button",
		class: "btn " + (e === c ? "btn-primary" : "btn-outline-primary"),
		onclick: () => (W.mapKind = e, W.mapPick = null, $())
	}, t))), te = [], ne = null, re;
	for (let e of l) {
		let n = B("option", { value: e.name }, (t && e.name === t.name ? "📍 " : "") + w1(e));
		c === "full" && e.group ? (e.group !== re && te.push(ne = B("optgroup", { label: e.group })), re = e.group, ne.append(n)) : te.push(n);
	}
	let ie = d("Karte", te, u, (e) => (W.mapPick = e.target.value, $())), ae = l.find((e) => e.name === u), oe = ae ? B("div", { class: "small text-muted mb-2" }, [
		ae.bytes ? Math.round(ae.bytes / 1024) + " KB" : null,
		C1[ae.level] || null,
		ae.title
	].filter(Boolean).join(" · ")) : null;
	return B("div", {}, t && t.name !== u ? B("button", {
		type: "button",
		class: "btn btn-link btn-sm p-0 mb-2",
		onclick: () => (W.mapLand = r(t), W.mapKind = S1(t), W.mapPick = t.name, $())
	}, "📍 Karte für meinen Standort: " + w1(t)) : null, f, ee, ie, oe);
}
var E1 = new P_(() => W.device, () => W.myNodeNum), D1 = () => Y_?.dataset.firmware || "/_scripts/php/keylink/thinkkira/firmware.php";
function O1() {
	let e = W.diag;
	return e ? `Empfangen: ${e.frames} Datenblöcke, ${e.packets} Pakete, ${e.kira} ThinkKira-Antworten (zuletzt: ${e.lastKira ?? "–"})` + (e.logs.length ? "\nGeräte-Log:\n" + e.logs.join("\n") : "") : "keine Diagnose";
}
var k1 = () => W.page === "map" ? $() : G();
async function A1(e, t) {
	if (!W.device) return Q("Bitte zuerst das Gerät verbinden.", !0);
	if (W.status !== "verbunden") return Q("Das Gerät verbindet sich noch. Bitte warten, bis oben „verbunden“ steht.", !0);
	if (!W.kira) {
		await E1.fastSend(["get"]).catch(() => {});
		for (let e = 0; e < 25 && !W.kira; e++) await new Promise((e) => setTimeout(e, 200));
		if (!W.kira) {
			let e = W.device.queue;
			return W.mapLogText = `ThinkKira antwortet nicht (get). Status ${W.status}, über ${W.transportKind ?? "?"}, Warteschlange ${e?.queue?.length ?? "?"}, gesperrt ${e?.lock ?? "?"}\n${O1()}`, k1(), Q("ThinkKira im Gerät antwortet nicht. Bitte Gerät neu starten (Taste lang drücken oder USB kurz trennen), neu verbinden und 10 Sekunden warten.", !0);
		}
	}
	if (!N_(e)) return Q("Das ist keine ThinkKira-Kartendatei (.tkm).", !0);
	if (!Z("0.4.1")) return Q("Auf dem Gerät läuft ThinkKira " + (W.kira?.version ?? "?") + ". Für Karten bitte zuerst im Loader die neueste Version installieren.", !0);
	W.mapUp = {
		total: e.length,
		sent: 0,
		label: t,
		cancel: !1
	}, W.mapLogText = null, k1();
	try {
		await E1.upload(e, {
			label: t,
			cancelled: () => W.mapUp?.cancel,
			onProgress: (e) => {
				W.mapUp.sent = e, k1();
			}
		}), K("mapi"), Q("Karte „" + t + "“ übertragen (" + Math.round(e.length / 1024) + " KB).");
	} catch (e) {
		E1.mlog("Fehler:", e.message), E1.mlog(O1()), W.mapLogText = E1.log.join("\n"), Q("Karte: " + eg(e), !0);
	} finally {
		W.mapUp = null, k1();
	}
}
var j1 = 287, M1;
function N1(e) {
	let t = e?.payloadVariant?.case === "decoded" ? e.payloadVariant.value : null;
	if (!t || t.portnum !== j1) return;
	let n = new TextDecoder().decode(t.payload);
	W.diag && (W.diag.kira++, W.diag.lastKira = n.slice(0, 30));
	let [r, i, a, ...o] = n.split("|");
	if (r === "LD") {
		W.led = {
			on: i === "1",
			mask: +a,
			beat: o[0] === "1"
		}, W.config.device && (W.config.device.ledHeartbeatDisabled = !W.led.beat), G();
		return;
	}
	if (r === "bn") {
		W.battNote = +i, G();
		return;
	}
	if (r === "lo") {
		W.lichtAus = +i, G();
		return;
	}
	if (r === "WL") {
		W.wifiLoc = {
			on: i === "1",
			status: a ?? ""
		}, G();
		return;
	}
	if (r === "wx") {
		W.wx = {
			on: i === "1",
			url: a ?? "",
			hasToken: o[0] === "1",
			status: o.slice(1).join("|")
		}, G();
		return;
	}
	if (r === "mq") {
		W.mqAlt = !1, W.mq = e_([i, a]), G();
		return;
	}
	if (r === "lv") {
		W.live = {
			on: i === "1",
			every: +a,
			status: o[0] ?? "",
			name: o[1] ?? "",
			url: o.slice(2).join("|")
		}, G();
		return;
	}
	if (r === "Ox") {
		W.sosX = {
			mode: +i,
			mesh: a !== "0",
			urls: W.sosX?.urls ?? [
				"",
				"",
				""
			]
		}, W.sosXDraft?.neu || (W.sosXDraft = null), G();
		return;
	}
	if (r === "Ou") {
		W.sosX && +i >= 1 && +i <= 3 && (W.sosX.urls[i - 1] = [a, ...o].filter((e) => e !== void 0).join("|")), W.sosXDraft?.neu || (W.sosXDraft = null), G();
		return;
	}
	if (r === "O") {
		W.sos = {
			delay: +i,
			repeat: +a,
			channel: +o[0],
			text: o.slice(1).join("|")
		}, G();
		return;
	}
	if (r === "A") {
		W.alarms = p0(n.slice(2)), W.alarmsDraft?.neu || (W.alarmsDraft = null), G();
		return;
	}
	if (r === "E") {
		W.energy = {
			profile: +i,
			battery: +a,
			charging: o[0] === "1",
			gpsRest: o[1] === void 0 ? null : +o[1],
			rate: o[2] === void 0 ? -1 : +o[2]
		}, G();
		return;
	}
	if (r === "b") {
		i === "end" ? (W.bootLog = W.bootLogBuf ?? [], W.bootLogBuf = null) : (W.bootLogBuf ??= []).push({
			reason: i,
			up: a,
			heap: o[0],
			thread: o[1],
			at: o[2],
			crumb: o[3],
			version: o[4]
		}), G();
		return;
	}
	if (r === "B") {
		W.boot = {
			reason: i,
			up: +a,
			heap: +o[0],
			full: o[1],
			fast: o[2],
			at: Date.now()
		}, G();
		return;
	}
	if (r === "Wm") {
		i === "end" ? (W.wifiSaved = W.wifiSavedBuf ?? [], W.wifiSavedBuf = null, W.wifiAktion && W.page === "cfg:network" ? $() : G(), W.wifiAktion = !1) : (W.wifiSavedBuf ??= []).push([a, ...o].join("|"));
		return;
	}
	if (r === "W") {
		W.wifi = {
			on: i === "1",
			up: a === "1",
			ip: o[0] ?? ""
		}, G();
		return;
	}
	if (r === "m") {
		W.kira = {
			mode: i,
			version: a
		}, Z("0.7.2") && !W.bootLog && K("bl"), Z("0.8.6") && !W.live && K("live"), Z("0.8.10") && !W.mq && W.mqAlt === void 0 && (W.mqAlt = !0, K("mqtt")), Z("0.9.0") && !W.wx && K("wx"), Z("0.8.14") && !W.wifiLoc && K("wifiloc"), Z("0.8.26") && !W.led && K("led"), Z("0.9.19") && W.lichtAus === void 0 && K("lightoff"), Z("0.9.21") && W.battNote === void 0 && K("battnote"), G();
		return;
	}
	if (r === "k") {
		i === "info" ? W.mapInfo = {
			size: +a,
			level: +o[0],
			bbox: o.slice(1, 5).map((e) => e * 1e-7)
		} : i === "none" ? W.mapInfo = !1 : (E1.onText(n), i === "ok" && K("mapi")), G();
		return;
	}
	if (r === "p") {
		i === "end" ? (W.devWps = W.wpBuf ?? [], W.wpBuf = null, W.arrive = +o[0] || 20, W.navTarget = o[1] ?? "", W.mapFollow = o[2] === void 0 ? null : +o[2], G()) : (W.wpBuf ??= []).push({
			idx: +i,
			name: a,
			lat: o[0] * 1e-7,
			lon: o[1] * 1e-7,
			time: +o[2]
		});
		return;
	}
	if (r === "M") {
		let e = n.slice(2);
		e === "end" ? (W.menuText = W.menuBuf ?? "", W.menuBuf = "", G()) : e === "ok" ? (Q("Design übertragen. Das Gerät zeigt die neue Oberfläche sofort."), K("ui"), K("mg")) : W.menuBuf = (W.menuBuf ?? "") + e;
		return;
	}
	if (r === "T") {
		let e = n.slice(2);
		e === "end" ? (W.tips = G_(W.tipsBuf ?? ""), W.tipsBuf = "", G()) : /^ok\|\d+$/.test(e) ? (Q(+e.slice(3) ? `${e.slice(3)} Tipps gespeichert.` : "Keine Tipps mehr im Gerät."), K("tg")) : W.tipsBuf = (W.tipsBuf ?? "") + e;
		return;
	}
	if (r === "u") {
		W.ui = K_([
			i,
			a,
			...o
		]), W.uiStart = o[0] ?? "", G();
		return;
	}
	if (r === "s" && i !== "end") {
		let e = [
			i,
			a,
			...o
		].map((e) => parseInt(e, 10));
		W.kiraPending = {
			counters: {
				rxGood: e[0],
				rxBad: e[1],
				tx: e[2],
				relay: e[3],
				pings: e[4],
				pongs: e[5]
			},
			heard: [],
			range: []
		};
		return;
	}
	if (r === "h" && W.kiraPending) {
		W.kiraPending.heard.push({
			from: i,
			rssi: +a,
			snr: +o[0],
			ago: +o[1]
		});
		return;
	}
	if (r === "r") {
		let e = {
			seq: +i,
			from: a,
			rssiThem: +o[0],
			snrThem: +o[1],
			rssiUs: +o[2],
			snrUs: +o[3],
			ago: +o[4]
		};
		W.kiraPending ? W.kiraPending.range.push(e) : (W.kiraStats ??= {
			counters: null,
			heard: [],
			range: []
		}, W.kiraStats.range.unshift(e), W.page === "kira" ? $() : G(), Q("Antwort von " + F1(a) + ": " + e.rssiUs + " dBm"));
		return;
	}
	if (r === "s" && i === "end") {
		W.kiraStats = W.kiraPending, W.kiraPending = null, W.page === "kira" ? $() : G();
		return;
	}
	if (r === "err" && i === "unbekannter Befehl" && W.mqAlt) return void (W.mqAlt = !1);
	if (r === "err") {
		i.startsWith("Karte") && E1.onText(n), Q("Gerät meldet: " + i, !0);
		return;
	}
	if (r !== "w") return;
	if (i === "end") {
		clearTimeout(M1), W.wifiScanning = !1, W.wifiNets.sort((e, t) => t.rssi - e.rssi), W.page === "cfg:network" ? $() : G(), a === "-1" ? Q("Diese Firmware kann keine WLAN-Suche.", !0) : Q(W.wifiNets.length ? W.wifiNets.length + " WLAN-Netze gefunden. Bitte unten auswählen." : "Keine WLAN-Netze gefunden.");
		return;
	}
	let s = o.join("|");
	W.wifiNets && !W.wifiNets.some((e) => e.ssid === s) && W.wifiNets.push({
		ssid: s,
		rssi: parseInt(i, 10),
		open: a === "1"
	});
}
var K = (e) => __(W.device, e);
async function q(e) {
	let t = await K(e);
	return t || Q(new TextEncoder().encode(e).length > 233 ? "Zu lang. Bitte kürzen und noch einmal speichern." : "Nicht gespeichert: Das Gerät nimmt keine Daten an.", !0), t;
}
async function P1(...e) {
	let t = W.device;
	if (!t) return;
	let n = U.Admin.AdminMessage_ConfigType;
	for (let r of e) t.getConfig(n[r.toUpperCase() + "_CONFIG"])?.catch?.(() => {});
	await g_(t), await new Promise((e) => setTimeout(e, 600));
}
function F1(e) {
	let t = W.nodes.get(parseInt(e, 16));
	return t?.user?.shortName || t?.user?.longName || "!" + e;
}
async function I1() {
	if (W.device && !W.wifiScanning) {
		W.wifiScanning = !0, W.wifiNets = [], $();
		try {
			await W.device.sendPacket(new TextEncoder().encode("wifiscan"), j1, "self", 0, !1, !1);
		} catch (e) {
			console.error(e);
		}
		clearTimeout(M1), M1 = setTimeout(() => {
			W.wifiScanning && (W.wifiScanning = !1, $(), Q("Das Gerät antwortet nicht auf die WLAN-Suche. Bitte zuerst die neueste ThinkKira-Firmware über den Loader aufspielen.", !0));
		}, 12e3);
	}
}
function L1(e, t) {
	let n = "tk-ssid", r = "__manuell__", i = e() ?? "", a = W.wifiNets ?? [], o = B("select", {
		id: n,
		class: "form-select form-select-sm"
	});
	o.append(B("option", { value: "" }, a.length ? "– Netz auswählen –" : "– erst „Netze suchen“ klicken –"));
	for (let e of a) {
		let t = e.rssi >= -60 ? "sehr gut" : e.rssi >= -70 ? "gut" : e.rssi >= -80 ? "mäßig" : "schwach";
		o.append(B("option", { value: e.ssid }, e.ssid + " (" + t + ", " + e.rssi + " dBm" + (e.open ? ", offen" : "") + ")"));
	}
	i && !a.some((e) => e.ssid === i) && o.append(B("option", { value: i }, i + " (gespeichert)")), o.append(B("option", { value: r }, "Anderes Netz (manuell eingeben) …")), o.value = i;
	let s = B("input", {
		type: "text",
		class: "form-control form-control-sm mt-2 d-none",
		placeholder: "WLAN-Name eingeben",
		maxlength: "32"
	});
	s.addEventListener("input", () => t(s.value)), o.addEventListener("change", () => {
		let e = o.value === r;
		s.classList.toggle("d-none", !e), e ? (s.value = "", s.focus()) : t(o.value);
	});
	let c = B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: I1
	}, W.wifiScanning ? B("span", { class: "spinner-border spinner-border-sm me-1" }) : R1("fa-search"), W.wifiScanning ? "Suche …" : "Netze suchen");
	return (W.wifiScanning || !W.device) && (c.disabled = !0), {
		input: B("div", {}, B("div", { class: "input-group input-group-sm" }, o, c), s),
		id: n
	};
}
var R1 = (e) => B("i", { class: "fas " + e + " me-1" }), J = (e, t, n = "primary", r) => B("button", {
	type: "button",
	class: "btn btn-sm btn-" + n + " me-2 mt-2",
	onclick: t
}, r ? R1(r) : null, e), z1 = (e, t) => f_({
	was: e,
	hier: () => o1(t),
	senden: d_(t),
	klasse: "me-2 mt-2"
}), Y = (...e) => B("div", { class: "row g-3 mb-3" }, ...e.filter(Boolean).map((e) => B("div", { class: "col-lg-6" }, e))), X = (e) => B("div", { class: "form-text mb-2" }, e), B1 = [
	{
		id: "device",
		title: "Gerät",
		ic: "fa-microchip"
	},
	{
		id: "messages",
		title: "Nachrichten",
		ic: "fa-envelope"
	},
	{
		id: "nodes",
		title: "Knoten",
		ic: "fa-users"
	},
	{
		id: "channels",
		title: "Kanäle",
		ic: "fa-comments"
	},
	{
		id: "cfg:lora",
		title: "Funk",
		ic: "fa-broadcast-tower"
	},
	{
		id: "kira",
		title: "Kira-Funk",
		ic: "fa-satellite-dish"
	},
	{
		id: "cfg:position",
		title: "GPS",
		ic: "fa-map-marker-alt"
	},
	{
		id: "cfg:power",
		title: "Energie",
		ic: "fa-battery-three-quarters"
	},
	{
		id: "cfg:network",
		title: "WLAN",
		ic: "fa-wifi"
	},
	{
		id: "cfg:bluetooth",
		title: "Bluetooth",
		ic: "fa-mobile-alt"
	},
	{
		id: "cfg:display",
		title: "Anzeige",
		ic: "fa-tv"
	},
	{
		id: "cfg:security",
		title: "Sicherheit",
		ic: "fa-lock"
	},
	{
		id: "mqtt",
		title: "MQTT",
		ic: "fa-cloud",
		wenn: () => !!W.mq
	},
	{
		id: "modules",
		title: "Module",
		ic: "fa-puzzle-piece"
	},
	{
		id: "canned",
		title: "Schnellantworten",
		ic: "fa-reply"
	},
	{
		id: "sos",
		title: "SOS & Wecker",
		ic: "fa-bell"
	},
	{
		id: "map",
		title: "Offline-Karte",
		ic: "fa-map"
	},
	{
		id: "system",
		title: "System",
		ic: "fa-cog"
	}
], V1 = (e) => U.Config.ConfigSchema.fields.find((t) => t.localName === e).message, H1 = {
	0: "Wandern",
	1: "Basis",
	2: "Maximal sparen",
	3: "Automatik",
	4: "Nur Nachrichten",
	5: "Tour",
	255: "Eigene Einstellungen"
};
function U1(e) {
	return U.ModuleConfig.ModuleConfigSchema.fields.filter((e) => W.moduleConfig[e.localName] && !(W.kira && Y1.includes(e.localName)) && !(W.mq && e.localName === "mqtt")).filter((t) => {
		if (!e) return !0;
		let n = W.moduleConfig[t.localName];
		return "enabled" in n ? n.enabled : Qh(n) || Object.entries(n).some(([e, t]) => e.endsWith("Enabled") && t === !0);
	}).map((e) => Dh[e.localName] ?? e.localName);
}
async function W1() {
	let e = await Dg("application/json,.json");
	if (e && confirm(`Sicherung „${e.name}“ einspielen? Die jetzigen Einstellungen werden überschrieben.`)) try {
		await m1(e);
	} catch (e) {
		console.error(e), Q("Keine gültige Sicherung", !0);
	}
}
function G1() {
	let e = U.Config, t = W.config, n = W.kira, r = (e, n) => t[e] ? n(t[e]) : "wird gelesen …", i = (e, t, n, i) => ({
		id: "cfg:" + e,
		titel: t,
		ic: n,
		wert: r(e, i),
		suche: [...wg(V1(e), Q1(e)), ...{
			security: ["Mesh-Nummer"],
			position: ["Fester Standort"]
		}[e] ?? []]
	}), a = W.nodes.get(W.myNodeNum), o = W.energy ? W.energy.battery : a?.deviceMetrics?.batteryLevel, s = W.channels.filter((e) => e && e.role !== 0).length, c = [...W.nodes.keys()].filter((e) => e !== W.myNodeNum).length, l = U1(!0), u = !!t.network?.wifiEnabled, d = W.alarms?.find((e) => e.on);
	return n && W.mapInfo === void 0 && !W.mapAsked && (W.mapAsked = !0, setTimeout(() => K("mapi"), 0)), [
		{
			titel: "Einstellungen",
			zeilen: [
				{
					id: "device",
					titel: "Gerät und Name",
					ic: "fa-microchip",
					wert: r("device", (t) => Cg(a?.user?.longName, Sg(e.Config_DeviceConfig_RoleSchema, t.role))),
					suche: [
						"Name",
						"Kurzname",
						...wg(V1("device"), Q1("device"))
					]
				},
				i("lora", "Funk (LoRa)", "fa-broadcast-tower", (t) => Cg(Sg(e.Config_LoRaConfig_RegionCodeSchema, t.region), t.usePreset ? Sg(e.Config_LoRaConfig_ModemPresetSchema, t.modemPreset) : "Eigene Werte")),
				{
					id: "kira",
					titel: "Kira-Funk",
					ic: "fa-satellite-dish",
					wert: n ? n.mode === "kira" ? "Kira-Funk" : "Meshtastic-Netz" : "Keine Antwort",
					suche: [
						"Funkmodus",
						"Reichweite",
						"Ping",
						"Statistik"
					]
				},
				{
					id: "channels",
					titel: "Kanäle",
					ic: "fa-comments",
					wert: `${s} aktiv`,
					suche: [
						"Schlüssel (PSK)",
						"Kanalname",
						"Positionsgenauigkeit"
					]
				},
				i("network", "WLAN", "fa-wifi", (e) => e.wifiEnabled ? W.wifi ? W.wifi.up ? Cg("Verbunden", W.wifi.ip) : "An, nicht verbunden" : "An" : "Aus"),
				i("bluetooth", "Bluetooth", "fa-mobile-alt", (t) => u ? "Aus, weil WLAN an ist" : t.enabled ? Cg("An", Sg(e.Config_BluetoothConfig_PairingModeSchema, t.mode)) : "Aus"),
				i("position", "GPS", "fa-map-marker-alt", (t) => Cg(Sg(e.Config_PositionConfig_GpsModeSchema, t.gpsMode), t.fixedPosition ? "feste Position" : "")),
				i("power", "Energie", "fa-battery-three-quarters", () => Cg(H1[W.energy?.profile], o > 100 ? "lädt (USB)" : o >= 0 ? `Akku ${o} %${W.energy?.charging ? " (lädt)" : ""}` : "")),
				i("display", "Anzeige", "fa-tv", (t) => Cg(Sg(e.Config_DisplayConfig_DisplayUnitsSchema, t.units), t.use12hClock ? "12-Stunden-Uhr" : "24-Stunden-Uhr")),
				i("security", "Sicherheit", "fa-lock", (e) => e.publicKey?.length ? "Schlüssel vorhanden" : "Kein Schlüssel"),
				...W.mq ? [{
					id: "mqtt",
					titel: "MQTT",
					ic: "fa-cloud",
					wert: t_(W),
					suche: [
						"Server",
						"Broker",
						"Senden",
						"Holen",
						"Uhrzeit"
					]
				}] : [],
				{
					id: "modules",
					titel: "Module",
					ic: "fa-puzzle-piece",
					wert: l.length ? l.join(", ") : "Keins aktiv",
					suche: U1(!1)
				}
			]
		},
		{
			titel: "Mesh und Alltag",
			zeilen: [
				{
					id: "messages",
					titel: "Nachrichten",
					ic: "fa-envelope",
					neu: W.unread,
					wert: W.unread ? `${W.unread} neu` : "Keine neuen"
				},
				{
					id: "nodes",
					titel: "Knoten",
					ic: "fa-users",
					wert: c ? `${c} ${c === 1 ? "anderer" : "andere"}` : "Noch keine anderen"
				},
				{
					id: "canned",
					titel: "Schnellantworten",
					ic: "fa-reply",
					wert: W.ui ? W.ui.replies.slice(0, 3).join(", ") : "Eigene Texte für Nachrichten"
				},
				{
					id: "sos",
					titel: "SOS und Wecker",
					ic: "fa-bell",
					wert: d ? "Wecker " + d.time : n && !W.alarms ? "" : "Kein Wecker an",
					suche: [
						"Notfall",
						"Webhook",
						"Erinnerungen"
					]
				},
				{
					id: "map",
					titel: "Offline-Karte",
					ic: "fa-map",
					wert: W.mapInfo ? `Im Gerät: ${Math.round(W.mapInfo.size / 1024)} KB` : W.mapInfo === !1 ? "Keine Karte im Gerät" : n ? "wird gelesen …" : ""
				}
			]
		},
		{
			titel: "Direkt schalten",
			zeilen: [
				{
					id: "sw:ton",
					titel: "Töne",
					ic: "fa-volume-up",
					an: t.device && t.device.buzzerMode !== 1,
					setzen: (e) => (t.device.buzzerMode = +!e, c1("device"))
				},
				W.led || !W.device ? {
					id: "sw:led",
					titel: "Blaue LED",
					ic: "fa-lightbulb",
					an: W.led?.on,
					setzen: async (e) => {
						let t = W.led;
						await q(`led|${+!!e}|${t.mask}|${+!!t.beat}`) && (t.on = e);
					}
				} : null,
				W.wifiLoc || !W.device ? {
					id: "sw:ort",
					titel: "Position über WLAN, wenn GPS fehlt",
					ic: "fa-wifi",
					an: W.wifiLoc?.on,
					setzen: async (e) => {
						await q("wifiloc|" + +!!e) && (W.wifiLoc.on = e);
					}
				} : null
			]
		},
		{
			titel: "Sichern und Wiederherstellen",
			zeilen: [{
				id: "a:sichern",
				titel: "Einstellungen sichern",
				ic: "fa-download",
				wert: "Als Datei speichern",
				suche: ["Backup"],
				aktion: p1
			}, {
				id: "a:laden",
				titel: "Sicherung einspielen",
				ic: "fa-upload",
				wert: "Aus einer Datei",
				suche: ["Backup"],
				aktion: W1
			}]
		},
		{
			titel: "Fortgeschritten",
			zeilen: [
				{
					id: "info",
					titel: "Geräte-Info und Protokoll",
					ic: "fa-file-alt",
					wert: K1(),
					suche: [
						"Firmware",
						"Knoten-Nr.",
						"Laufzeit"
					]
				},
				{
					id: "a:neustart",
					titel: "Neustart",
					ic: "fa-redo",
					wert: "Gerät startet neu",
					aktion: () => confirm("Gerät jetzt neu starten?") && W.device?.reboot(2)
				},
				{
					id: "a:werk",
					titel: "Werkseinstellungen",
					ic: "fa-exclamation-triangle",
					gefahr: !0,
					wert: "Setzt alle Einstellungen zurück",
					aktion: () => confirm("Alle Einstellungen auf Werkseinstellungen zurücksetzen?") && W.device?.factoryResetConfig()
				}
			]
		}
	];
}
var K1 = () => W.kira?.version ? "ThinkKira " + W.kira.version : W.metadata?.firmwareVersion ? "Meshtastic " + W.metadata.firmwareVersion : null;
function q1() {
	let e = W.nodes.get(W.myNodeNum), t = (e, t) => B("div", { class: "col-6 col-md-3" }, B("div", { class: "small text-muted" }, e), B("div", { class: "fw-bold" }, t));
	return B("div", { class: "row g-2 mb-3" }, t("Name", e?.user?.longName ?? "–"), t("Knoten-Nr.", W.myNodeNum ? "!" + W.myNodeNum.toString(16).padStart(8, "0") : "–"), t("Firmware", K1() ?? "–"), t("Andere Knoten", String([...W.nodes.keys()].filter((e) => e !== W.myNodeNum).length)));
}
var J1 = {
	device: [
		"buttonGpio",
		"buzzerGpio",
		"doubleTapAsButtonPress",
		"disableTripleClick",
		"ledHeartbeatDisabled",
		"buzzerMode"
	],
	position: [
		"fixedPosition",
		"rxGpio",
		"txGpio",
		"gpsEnGpio"
	],
	power: [
		"adcMultiplierOverride",
		"deviceBatteryInaAddress",
		"powermonEnables",
		"sdsSecs",
		"isPowerSaving",
		"waitBluetoothSecs",
		"lsSecs",
		"minWakeSecs"
	],
	network: ["ethEnabled"],
	display: [
		"gpsFormat",
		"screenOnSecs",
		"autoScreenCarouselSecs",
		"flipScreen",
		"oled",
		"headingBold",
		"wakeOnTapOrMotion",
		"compassOrientation",
		"compassNorthTop",
		"bearingsViewRadar",
		"radarFavoritesOnly",
		"useLongNodeName",
		"enableMessageBubbles"
	],
	lora: [
		"paFanDisabled",
		"femLnaMode",
		"serialHalOnly"
	]
}, Y1 = [
	"serial",
	"storeForward",
	"rangeTest",
	"audio",
	"remoteHardware",
	"detectionSensor",
	"paxcounter",
	"tak",
	"meshBeacon",
	"cannedMessage",
	"ambientLighting"
], X1 = {
	mqtt: ["jsonEnabled"],
	externalNotification: [
		"output",
		"outputVibra",
		"outputBuzzer",
		"useI2sAsBuzzer",
		"alertMessageVibra",
		"alertBellVibra",
		"active",
		"usePwm",
		"alertMessage",
		"alertBell"
	],
	telemetry: [
		"powerMeasurementEnabled",
		"powerUpdateInterval",
		"powerScreenEnabled",
		"healthMeasurementEnabled",
		"healthUpdateInterval",
		"healthScreenEnabled",
		"environmentMeasurementEnabled",
		"environmentUpdateInterval",
		"environmentDisplayFahrenheit",
		"environmentScreenEnabled",
		"airQualityEnabled",
		"airQualityInterval",
		"airQualityScreenEnabled"
	]
}, Z1 = {
	device: "Die Tasten stellst du im Designer ein. Der Buzzer-Modus unten ist die Ton-Einstellung (am Gerät: Seite Einstellungen → Töne). LEDs stellst du oben im Bereich „LEDs“ ein.",
	position: "Die GPS-Anschlüsse sind beim ThinkNode M5 fest.",
	power: "Die Akku-Messung ist für das Gerät fest eingestellt. Tiefschlaf-Dauer wird nicht genutzt.",
	network: "Das ThinkNode M5 hat keinen LAN-Anschluss.",
	display: "Die ThinkKira-Oberfläche nutzt hier Einheiten (Entfernung, Tempo, Höhe), 12-Stunden-Uhr und Anzeigemodus: nur „Invertiert“ wirkt (E-Ink hat keine Farben). Bildschirmschoner, Seiten und Licht stellst du am Gerät, im Designer oder unter „System“ ein.",
	lora: "Diese Funk-Bauteile hat das ThinkNode M5 nicht.",
	modules: "Diese Module sind in ThinkKira nicht eingebaut. Schnellantworten haben einen eigenen Reiter. RGB-Licht hat das Gerät nicht.",
	mqtt: "JSON-Nachrichten kann die Firmware auf diesem Gerät nicht senden.",
	externalNotification: "Summer-Anschluss fest, keinen Vibrationsmotor. Die LED stellst du unter Gerät → „LEDs“ ein.",
	telemetry: "Strom-, Gesundheits-, Umwelt- und Luftqualitätssensoren nutzt ThinkKira nicht (im ThinkNode M5 nicht eingebaut)."
}, Q1 = (e) => W.kira ? J1[e] ?? [] : [];
function $1(e, t) {
	return null;
}
async function e0(e) {
	if (e.longName = e.longName.trim(), e.shortName = e.shortName.trim(), !e.longName || !e.shortName) return Q("Bitte beide Namen eingeben.", !0);
	if (!await o1((t) => t.setOwner(e))) return;
	let t = W.nodes.get(W.myNodeNum);
	t && (t.user = wd(U.Mesh.UserSchema, e)), W.nameEntwurf = null, window.ThinkKiraHost?.nameGeaendert?.(e.longName), G();
}
function t0() {
	let e = W.nodes.get(W.myNodeNum), t = null;
	if (e?.user) {
		let n = W.nameEntwurf ?? wd(U.Mesh.UserSchema, e.user);
		t = V("Name", Jh(U.Mesh.UserSchema, n, {
			skip: [
				"id",
				"macaddr",
				"hwModel",
				"publicKey",
				"role"
			],
			onChange: () => W.nameEntwurf = n
		}), J("Name speichern", () => e0(n), "primary", "fa-save"));
	}
	let n = W.config.device, r = n ? V("Geräte-Einstellungen", $1(Q1("device"), Z1.device), Jh(U.Config.Config_DeviceConfigSchema, n, { skip: Q1("device") }), J("Speichern", () => c1("device", n), "primary", "fa-save")) : null;
	return Y(t, r);
}
function n0(e) {
	let t = W.config[e];
	if (!t) return B("div", { class: "alert alert-warning" }, "Noch nicht vom Gerät geladen.");
	let n = U.Config.ConfigSchema.fields.find((t) => t.localName === e).message;
	if (e === "lora" && window.ThinkKiraHost) {
		let r = Eg(n, Q1(e)), i = B("div", { class: "tk-e-knoepfe" }, J("Speichern", () => c1(e, t), "primary", "fa-save"), z1(Dh[e], l1(e, t)));
		return B("div", {}, ...r.map(([e, r], i) => V(e, i ? null : X(W.kira ? "Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du unter „Kira-Funk“." : "Für Deutschland: Region EU_868."), Jh(n, t, { skip: r }))), i);
	}
	return Y(V(Dh[e] ?? e, e === "lora" ? X(W.kira ? "Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du im Reiter „Kira-Funk“." : "Für Deutschland: Region EU_868.") : null, $1(Q1(e), Z1[e]), e === "network" ? X("„Netze suchen“ lässt das Gerät die WLAN-Netze in der Nähe suchen (dauert ein paar Sekunden). Ist WLAN an, ist Bluetooth aus.") : null, e === "network" && W.wifi ? i0() : null, e === "network" ? r0() : null, Jh(n, t, e === "network" ? {
		custom: { wifiSsid: L1 },
		skip: Q1(e)
	} : { skip: Q1(e) }), J("Speichern", () => c1(e, t), "primary", "fa-save"), ["network", "security"].includes(e) ? null : z1(Dh[e] ?? e, l1(e, t))), e === "security" ? _1() : null);
}
function r0() {
	if (!W.kira || !Z("0.8.11")) return null;
	!W.wifiSaved && !W.wifiSavedAsked && (W.wifiSavedAsked = !0, setTimeout(() => K("wifil"), 0));
	let e = W.wifiSaved ?? [], t = W.wifiEdit, n = () => {
		let e = B("input", {
			type: "text",
			class: "form-control form-control-sm",
			maxlength: "32",
			value: t.ssid,
			placeholder: "Name (SSID)",
			"aria-label": "Name (SSID)"
		}), n = B("input", {
			type: "password",
			class: "form-control form-control-sm",
			maxlength: "63",
			value: t.psk,
			placeholder: t.i < 0 ? "Passwort (leer = offenes WLAN)" : "Passwort (leer = unverändert)",
			"aria-label": "Passwort"
		});
		return e.addEventListener("input", () => t.ssid = e.value), n.addEventListener("input", () => t.psk = n.value), B("div", { class: "border rounded p-2 mb-2" }, B("div", { class: "row g-2" }, B("div", { class: "col-sm-6" }, e), B("div", { class: "col-sm-6" }, n)), J("Speichern", async () => {
			let e = t.ssid.trim();
			if (!e || e.length > 32 || e.includes("|")) return Q("Bitte einen WLAN-Namen eingeben (höchstens 32 Zeichen, ohne |).", !0);
			if (t.psk && (t.psk.length < 8 || t.psk.length > 63)) return Q("Das Passwort muss 8 bis 63 Zeichen haben.", !0);
			let n = +(t.i >= 0 && !t.psk);
			W.wifiEdit = null, W.wifiAktion = !0, await q(`wifie|${t.i}|${n}|${e}|${t.psk}`) && Q("WLAN gespeichert.");
		}, "primary", "fa-save"), J("Abbrechen", () => (W.wifiEdit = null, $()), "outline-secondary"));
	};
	return B("div", { class: "mb-3" }, B("div", { class: "small fw-bold mb-1" }, "Gemerkte WLANs"), X("Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe. Hier kannst du Namen und Passwörter ändern oder Netze vorab anlegen."), e.length ? B("ul", { class: "list-group list-group-flush small mb-2" }, ...e.map((e, r) => t && t.i === r ? n() : B("li", { class: "list-group-item d-flex justify-content-between align-items-center px-0 py-1" }, B("span", {}, B("i", { class: "fas fa-wifi me-2 text-muted" }), e), B("span", { class: "text-nowrap" }, B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary me-1",
		title: "Bearbeiten",
		onclick: () => (W.wifiEdit = {
			i: r,
			ssid: e,
			psk: ""
		}, $())
	}, B("i", { class: "fas fa-pen" })), B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-danger",
		title: "Vergessen",
		onclick: () => confirm(`WLAN „${e}“ vergessen?`) && (W.wifiAktion = !0, q("wifid|" + r))
	}, B("i", { class: "fas fa-trash" })))))) : B("div", { class: "small text-muted mb-2" }, W.wifiSaved ? "Noch keine gemerkt." : "Wird geladen …"), t && t.i < 0 ? n() : e.length < 8 ? J("WLAN hinzufügen", () => (W.wifiEdit = {
		i: -1,
		ssid: "",
		psk: ""
	}, $()), "outline-primary", "fa-plus") : null);
}
function i0() {
	let e = W.wifi;
	return e.on ? e.up ? B("div", { class: "small mb-2 d-flex flex-wrap align-items-center gap-2" }, `WLAN am Gerät: verbunden, Adresse ${e.ip}`, W.wlanHost === e.ip ? B("span", { class: "badge text-bg-success" }, "für „Per WLAN verbinden“ gemerkt") : B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => {
			W.wlanHost = e.ip, localStorage.setItem("tk-wlan-host", e.ip), $();
		}
	}, "Adresse für „Per WLAN verbinden“ merken")) : B("div", { class: "small mb-2" }, "WLAN am Gerät: an, aber nicht verbunden") : B("div", { class: "small mb-2" }, "WLAN am Gerät: aus");
}
function a0() {
	let e = [];
	for (let t = 0; t < 8; t++) {
		let n = W.channels[t];
		n && e.push(V(`Kanal ${t}${t === 0 ? " (primär)" : ""}`, Jh(U.Channel.ChannelSchema, n, { skip: ["index"] }), J(`Kanal ${t} speichern`, () => o1((e) => e.setChannel(W.channels[t] = n)), "primary", "fa-save")));
	}
	let t = z1("Alle Kanäle (Namen, Schlüssel, Einstellungen)", (e) => W.channels.forEach((t) => t && e.setChannel(t)));
	return B("div", {}, t ? B("div", { class: "mb-2" }, t) : null, Y(...e));
}
function o0() {
	let e = [], t = W.kira ? [...Y1, ...W.mq ? ["mqtt"] : []] : [], n = [];
	for (let r of U.ModuleConfig.ModuleConfigSchema.fields) {
		let i = W.moduleConfig[r.localName];
		if (!i) continue;
		if (t.includes(r.localName)) {
			n.push(r.localName);
			continue;
		}
		let a = W.kira ? X1[r.localName] ?? [] : [];
		e.push(V(Dh[r.localName] ?? r.localName, $1(a.filter((e) => r.message.fields.some((t) => t.localName === e)), Z1[r.localName]), ...Xh(r.localName, i), Jh(r.message, i, { skip: a }), J("Speichern", () => d1(r.localName, i), "primary", "fa-save"), z1(Dh[r.localName] ?? r.localName, u1(r.localName, i))));
	}
	return B("div", {}, $1(n, Z1.modules), Y(...e));
}
function s0() {
	if (!W.kira) return null;
	W.arrive === void 0 && !W.wpAsked && (W.wpAsked = !0, setTimeout(() => K("wpl"), 0));
	let e = B("input", {
		type: "number",
		class: "form-control form-control-sm",
		min: "5",
		max: "500",
		value: String(W.arrive ?? 20),
		id: "tk-arrive"
	});
	return V("Navigation", B("label", {
		class: "form-label small mb-1",
		for: "tk-arrive"
	}, "Ankunftsradius (Meter)"), B("div", { class: "input-group input-group-sm mb-2" }, e, B("button", {
		type: "button",
		class: "btn btn-outline-secondary",
		onclick: () => q("arrive|" + Math.round(+e.value || 20)).then((e) => e && Q("Gespeichert."))
	}, "Speichern")), X("Innerhalb dieses Abstands meldet das Gerät „Ziel erreicht“ (Ton + LED) und beendet die Navigation."), W.mapFollow === null || W.mapFollow === void 0 ? null : B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-mapfollow"
	}, "Karte am Gerät folgt deiner Position"), (() => {
		let e = B("select", {
			class: "form-select form-select-sm",
			id: "tk-mapfollow"
		});
		return [
			"immer (Ausschnitt läuft mit)",
			"erst am Rand (Ausschnitt springt, wenn du fast am Rand bist)",
			"nie (nur über Menü „Zur eigenen Position“)"
		].forEach((t, n) => e.append(B("option", {
			value: String(n),
			selected: n === W.mapFollow ? "" : null
		}, t))), e.addEventListener("change", () => {
			W.mapFollow = +e.value, q("mapfollow|" + e.value).then((e) => e && Q("Gespeichert."));
		}), e;
	})()), X("Wegpunkte, Routen und Track bearbeitest du im Bereich „Karte“."));
}
var c0 = 169;
function l0() {
	if (!W.ui) return Y(V("Schnellantworten", X(W.kira ? "Wird gelesen …" : "Gerät verbinden.")));
	let e = B("textarea", {
		rows: "8",
		class: "form-control form-control-sm",
		"aria-label": "Schnellantworten",
		placeholder: "Eine Nachricht pro Zeile, z. B.\nOK\nBin unterwegs\nBrauche Hilfe"
	});
	return e.value = W.antwortEntwurf ?? W.ui.replies.join("\n"), e.addEventListener("input", () => W.antwortEntwurf = e.value), Y(V("Schnellantworten", X("Erscheinen auf dem Gerät unter Nachrichten → Antworten. Eine Nachricht pro Zeile."), e, J("Speichern", async () => {
		let t = e.value.split("\n").map((e) => e.replace(/[;|]/g, ",").trim()).filter(Boolean);
		if (!t.length) return Q("Bitte mindestens eine Antwort eingeben.", !0);
		if (new TextEncoder().encode(t.join(";")).length > c0) return Q("Zu lang. Bitte kürzen und noch einmal speichern.", !0);
		await q(`ui|||${W.uiStart}|${t.join(";")}`) && (W.ui.replies = t, W.antwortEntwurf = null, Q("Gespeichert."));
	}, "primary", "fa-save")));
}
function Z(e) {
	let t = (W.kira?.version ?? "0").split(".").map(Number), n = e.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((t[e] || 0) !== n[e]) return (t[e] || 0) > n[e];
	return !0;
}
function u0() {
	if (!Z("0.7.2")) return null;
	let e = W.bootLog, t = (e ?? []).map((e) => {
		let t = e.up === "-" ? "?" : d0(+e.up), n = [e.thread === "-" ? "" : "Ablauf: " + e.thread, e.crumb === "-" ? "" : "bei: " + e.crumb].filter(Boolean).join(", ");
		return B("li", {}, `${e.reason} nach ${t}` + (e.heap !== "-" && +e.heap ? ` · min. frei ${e.heap} KB` : "") + (n ? ` · ${n}` : "") + ` · ${e.version}`);
	});
	return B("details", { class: "small mt-2" }, B("summary", {}, "Neustart-Protokoll (für die Fehlersuche)"), e ? t.length ? B("ol", { class: "mb-1 ps-3" }, ...t) : B("div", { class: "text-muted" }, "Noch keine Einträge.") : B("div", { class: "text-muted" }, "Wird gelesen …"), B("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary mt-1",
		onclick: () => K("bl")
	}, "Neu lesen"), B("div", { class: "form-text" }, "Neueste zuerst. „Ablauf“ zeigt, was im Gerät gerade lief, als es neu startete. Bei Problemen bitte diese Liste schicken."));
}
function d0(e) {
	return e < 3600 ? Math.round(e / 60) + " min" : e < 86400 ? (e / 3600).toFixed(1).replace(".", ",") + " h" : (e / 86400).toFixed(1).replace(".", ",") + " Tagen";
}
var f0 = [
	"Mo",
	"Di",
	"Mi",
	"Do",
	"Fr",
	"Sa",
	"So"
];
function p0(e) {
	return e.split(";").filter(Boolean).map((e) => {
		let [t, n, r, ...i] = e.split(",");
		return {
			time: t.slice(0, 2) + ":" + t.slice(2, 4),
			days: +n,
			on: r === "1",
			label: i.join(",")
		};
	});
}
var m0 = (e) => e.map((e) => `${e.time.replace(":", "")},${e.days},${+!!e.on},${e.label.replace(/[;|\n]/g, " ").slice(0, 24)}`).join(";");
function h0() {
	let e = W.live;
	if (!e) {
		let e = W.kira && Z("0.8.6");
		return e && !(Date.now() - W.liveFrage < 5e3) && (W.liveFrage = Date.now(), setTimeout(() => K("live"), 0), setTimeout(G, 5500)), V("Live-Standort", X(W.kira ? e ? "Wird gelesen …" : "Braucht ThinkKira 0.8.6 oder neuer." : "Gerät verbinden."));
	}
	let t = B("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-live-on"
	});
	t.checked = e.on;
	let n = B("input", {
		type: "url",
		id: "tk-live-url",
		class: "form-control form-control-sm",
		maxlength: "159",
		placeholder: "https://example.com/live",
		value: e.url
	}), r = B("input", {
		type: "text",
		id: "tk-live-name",
		class: "form-control form-control-sm",
		maxlength: "39",
		placeholder: W.nodes.get(W.myNodeNum)?.user?.longName || "Gerätename",
		value: e.name
	}), i = B("select", {
		id: "tk-live-every",
		class: "form-select form-select-sm"
	});
	for (let [e, t] of [
		[15, "15 s"],
		[30, "30 s"],
		[60, "1 min"],
		[120, "2 min"],
		[300, "5 min"],
		[600, "10 min"],
		[1800, "30 min"]
	]) i.append(B("option", { value: String(e) }, t));
	return i.value = String([
		15,
		30,
		60,
		120,
		300,
		600,
		1800
	].includes(e.every) ? e.every : 60), V("Live-Standort", X("Das Gerät schickt seine Position regelmäßig per WLAN an diese Adresse. Unterwegs z. B. über einen Handy-Hotspot. Am Gerät an- und ausschalten: Einstellungen → Live-Standort. Es bleibt auch nach einem Neustart an, bis du es ausschaltest. Solange es an ist, zeigt das Gerät oben einen Punkt im Ring. Ist WLAN an, ist Bluetooth aus."), B("div", { class: "form-check form-switch mb-2" }, t, B("label", {
		class: "form-check-label",
		for: "tk-live-on"
	}, "Live-Standort senden")), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-live-url"
	}, "Webhook-Adresse"), n), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-live-name"
	}, "Name auf der Karte (leer = Gerätename)"), r), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-live-every"
	}, "Senden alle"), i), B("div", { class: "small text-muted mb-2" }, "Letzter Versuch: " + (e.status || "–")), J("Live-Standort speichern", async () => {
		let e = n.value.trim(), a = e && !/^\w+:\/\//.test(e) ? "https://" + e : e;
		if (a && !/^https?:\/\/[^\s|]+$/.test(a)) return Q("Bitte eine gültige Adresse eingeben (beginnt mit https://).", !0);
		if (t.checked && !a) return Q("Bitte zuerst die Webhook-Adresse eingeben.", !0);
		let o = r.value.replace(/[|"\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 39);
		await q(`live|${+!!t.checked}|${i.value}|${o}|${a}`) && Q("Live-Standort gespeichert.");
	}, "primary", "fa-save"));
}
function g0() {
	let e = W.wx;
	if (!e) return V("Wetter (WeatherNow)", X(W.kira ? "Braucht ThinkKira 0.9.0 oder neuer." : "Gerät verbinden."));
	let t = B("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-wx-on"
	});
	t.checked = e.on;
	let n = B("input", {
		type: "url",
		id: "tk-wx-url",
		class: "form-control form-control-sm",
		maxlength: "99",
		placeholder: "https://adresse:8780",
		value: e.url
	}), r = B("input", {
		type: "password",
		id: "tk-wx-token",
		class: "form-control form-control-sm",
		maxlength: "71",
		autocomplete: "off",
		placeholder: e.hasToken ? "gespeichert (leer lassen = behalten)" : "wn_…"
	});
	return V("Wetter (WeatherNow)", X("Server und Token gelten für die Seite „Wetter“ auf diesem Gerät (ab 0.9.1): Wetter für die eigene Position, geladen per WLAN, nur solange die Seite offen ist (alle 10 Min oder nach 2 km)."), X("Mit dem Schalter holt dieses Gerät zusätzlich das Wetter für ein ThinkKiraGAT (ohne WLAN): Es fragt per Funk nach dem Wetter für seine GPS-Position, dieses Gerät holt es per WLAN und funkt es zurück (je Gerät höchstens alle 5 Min). WLAN muss an und verbunden sein."), B("div", { class: "form-check form-switch mb-2" }, t, B("label", {
		class: "form-check-label",
		for: "tk-wx-on"
	}, "Wetter für ThinkKiraGAT holen")), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-wx-url"
	}, "WeatherNow-Server"), n), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-wx-token"
	}, "API-Token (AMP-Konsole: apitoken neu thinkkira)"), r), B("div", { class: "small text-muted mb-2" }, "Letzter Abruf: " + (e.status || "–")), J("Wetter-Relais speichern", async () => {
		let i = n.value.trim().replace(/\/+$/, ""), a = r.value.trim();
		if (i && !/^https?:\/\/[^\s|]+$/.test(i)) return Q("Bitte eine gültige Adresse eingeben (beginnt mit https://).", !0);
		if (a && !/^[A-Za-z0-9_-]+$/.test(a)) return Q("Token ungültig.", !0);
		if (t.checked && (!i || !a && !e.hasToken)) return Q("Bitte Server-Adresse und API-Token eingeben.", !0);
		await q(`wx|${+!!t.checked}|${i}|${a}`) && Q("Wetter-Relais gespeichert.");
	}, "primary", "fa-save"));
}
var _0 = [
	[1, "Nachricht empfangen (1× kurz)"],
	[2, "Ziel erreicht (3×)"],
	[4, "SOS läuft (alle 2 s doppelt)"],
	[8, "GPS hat Position gefunden (2×)"],
	[16, "Track läuft (alle 30 s kurz)"],
	[32, "Akku unter 15 % (alle 10 s kurz)"]
];
function v0() {
	let e = W.config.device;
	if (!e) return null;
	let t = B("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-sound"
	});
	return t.checked = e.buzzerMode !== 1, t.addEventListener("change", async () => {
		e.buzzerMode = +!t.checked, await c1("device");
	}), B("div", {}, B("hr", { class: "my-2" }), B("div", { class: "form-check form-switch mb-1" }, t, B("label", {
		class: "form-check-label",
		for: "tk-sound"
	}, "Töne")));
}
function y0() {
	let e = B("select", {
		id: "tk-licht-aus",
		class: "form-select form-select-sm"
	});
	for (let [t, n] of [
		[0, "Automatik"],
		[6, "15 s"],
		[7, "30 s"],
		[1, "1 min"],
		[2, "2 min"],
		[3, "5 min"],
		[4, "10 min"],
		[5, "nie"]
	]) e.append(B("option", { value: String(t) }, n));
	return e.value = String(W.lichtAus), e.addEventListener("change", async () => {
		await q("lightoff|" + e.value) && Q("Gespeichert.");
	}), V("Licht", B("label", {
		class: "form-label small mb-1",
		for: e.id
	}, "Licht aus nach"), e);
}
function b0() {
	let e = W.led;
	if (!e) return V("LEDs und Töne", X(W.kira ? "LEDs: braucht ThinkKira 0.8.26 oder neuer." : "Gerät verbinden."), v0());
	let t = async (e, t, n) => {
		await q(`led|${+!!e}|${t}|${+!!n}`) && Q("Gespeichert.");
	}, n = (e, t, n, r, i = !1) => {
		let a = B("input", {
			type: "checkbox",
			class: "form-check-input",
			id: e,
			disabled: i ? "" : null
		});
		return a.checked = n, a.addEventListener("change", () => r(a.checked)), B("div", { class: "form-check form-switch mb-1" }, a, B("label", {
			class: "form-check-label",
			for: e
		}, t));
	};
	return V("LEDs und Töne", X("Blaue LED: wann sie blinkt. Der Hauptschalter ist auch am Gerät im Menü („LED-Hinweise“). Rote LED: kurzes Blinken als Lebenszeichen (Herzschlag); beim Laden leuchtet sie unabhängig davon."), n("tk-led-on", "Blaue LED an (Hauptschalter)", e.on, (n) => t(n, e.mask, e.beat)), ..._0.map(([r, i]) => n("tk-led-" + r, i, !!(e.mask & r), (n) => t(e.on, n ? e.mask | r : e.mask & ~r, e.beat), !e.on)), B("hr", { class: "my-2" }), n("tk-led-beat", "Rote LED: Herzschlag", e.beat, (n) => t(e.on, e.mask, n)), v0());
}
function x0() {
	let e = W.wifiLoc;
	if (!e) return V("WLAN-Ortung", X(W.kira ? "Braucht ThinkKira 0.8.14 oder neuer." : "Gerät verbinden."));
	let t = B("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-wifiloc"
	});
	return t.checked = e.on, t.addEventListener("change", async () => {
		await q("wifiloc|" + +!!t.checked) && Q("Gespeichert.");
	}), V("WLAN-Ortung", X("Hat das GPS 5 Minuten keine Position und ist das Gerät mit WLAN verbunden, bestimmt es die Position aus den WLANs in der Nähe (höchstens alle 10 Minuten, Genauigkeit etwa 20–200 m). Dafür gehen die Kennungen (MAC-Adressen) der WLANs in der Nähe an beacondb.net. Standard: aus."), B("div", { class: "form-check form-switch mb-2" }, t, B("label", {
		class: "form-check-label",
		for: "tk-wifiloc"
	}, "Position über WLAN, wenn GPS fehlt")), B("div", { class: "small text-muted mb-2" }, "Status: " + (e.status || "–")));
}
function S0() {
	let e = W.sosEntwurf ?? W.sos;
	if (!e) return V("SOS", X(W.kira ? "Braucht ThinkKira 0.7.0 oder neuer." : "Gerät verbinden."));
	let t = (e, t, n, r, i, a) => {
		let o = B("input", {
			id: e,
			type: "number",
			class: "form-control form-control-sm",
			min: String(r),
			max: String(i),
			value: String(n)
		});
		return [B("div", { class: "col-4" }, B("label", {
			class: "form-label small mb-1",
			for: e
		}, `${t} (${a})`), o), o];
	}, [n, r] = t("tk-sos-d", "Countdown", e.delay, 0, 30, "s"), [i, a] = t("tk-sos-r", "Wiederholen alle", e.repeat, 30, 3600, "s"), [o, s] = t("tk-sos-c", "Kanal", e.channel, 0, 7, "0–7"), c = B("input", {
		id: "tk-sos-t",
		type: "text",
		class: "form-control form-control-sm",
		maxlength: "47",
		value: e.text
	});
	for (let e of [
		r,
		a,
		s,
		c
	]) e.addEventListener("input", () => W.sosEntwurf = {
		delay: r.value,
		repeat: a.value,
		channel: s.value,
		text: c.value
	});
	let l = W.sosX, u = l && (W.sosXDraft ??= {
		mode: l.mode,
		mesh: l.mesh,
		urls: [...l.urls]
	}), d = [];
	if (l) {
		let e = B("select", {
			id: "tk-sos-mode",
			class: "form-select form-select-sm"
		});
		if ([[0, W.kira?.mode === "kira" ? "ThinkKira-Netz (Kira-Funk)" : "Meshtastic-Netz (wie bisher)"], [2, "Eigene Einstellungen (Webhooks, Live-Standort)"]].forEach(([t, n]) => e.append(B("option", { value: String(t) }, n))), e.value = u.mode === 2 ? "2" : "0", e.addEventListener("change", () => {
			u.mode = +e.value, u.neu = !0, $();
		}), d.push(B("div", { class: "mb-2" }, B("label", {
			class: "form-label small mb-1",
			for: "tk-sos-mode"
		}, "SOS geht an"), e)), u.mode !== 2 && d.push(X("SOS geht in das Funknetz, in dem das Gerät gerade ist (Meshtastic oder Kira-Funk). Es wird nicht gewechselt. Ist ein Live-Link eingetragen, geht der Live-Standort bei SOS an (alle 10 s, per WLAN) und danach zurück.")), u.mode === 2) {
			let e = B("input", {
				type: "checkbox",
				class: "form-check-input",
				id: "tk-sos-mesh"
			});
			e.checked = u.mesh, e.addEventListener("change", () => (u.mesh = e.checked, u.neu = !0)), d.push(X("Bei SOS geht der Live-Standort automatisch an (alle 10 s) und nach „SOS beenden“ zurück in den alten Zustand. Die Webhooks bekommen alle 15 s die Position mit \"sos\": true (per WLAN)."), B("div", { class: "form-check form-switch mb-2" }, e, B("label", {
				class: "form-check-label",
				for: "tk-sos-mesh"
			}, "Zusätzlich ins Funknetz (Kanal oben)")), ...[
				0,
				1,
				2
			].map((e) => {
				let t = B("input", {
					type: "url",
					id: `tk-sos-u${e}`,
					class: "form-control form-control-sm",
					maxlength: "159",
					placeholder: "https://example.com/sos",
					value: u.urls[e]
				});
				return t.addEventListener("input", () => (u.urls[e] = t.value.trim(), u.neu = !0)), B("div", { class: "mb-2" }, B("label", {
					class: "form-label small mb-1",
					for: t.id
				}, `Webhook ${e + 1}`), t);
			}));
		}
	}
	return V("SOS", X("Zweittaste 3 s halten startet den Countdown (jede Taste bricht ab). Dann geht der Text mit deiner Position an alle im Kanal, wiederholt bis zum Abbruch."), ...d, B("div", { class: "row g-2 mb-2" }, n, i, o), B("div", { class: "mb-2" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-sos-t"
	}, "Text vor der Position"), c), J("SOS speichern", async () => {
		let e = c.value.replace(/[|\n]/g, " ").trim();
		if (!e) return Q("Bitte einen Text eingeben.", !0);
		if (u && u.urls.some((e) => e && !/^https?:\/\/[^\s|]+$/.test(e))) return Q("Bitte gültige Webhook-Adressen eingeben (beginnen mit https://).", !0);
		let t = [`sos|${+r.value}|${+a.value}|${+s.value}|${e}`];
		if (u) {
			t.push(`sosx|${u.mode}|${+!!u.mesh}`);
			for (let e = 0; e < 3; e++) u.urls[e] !== l.urls[e] && t.push(`sosu|${e + 1}|${u.urls[e]}`);
		}
		if (r.value === "" || +r.value < 0 || +r.value > 30 || +a.value < 30 || +a.value > 3600 || s.value === "" || +s.value < 0 || +s.value > 7) return Q("Countdown 0–30 s, Wiederholen 30–3600 s, Kanal 0–7.", !0);
		for (let e of t) if (!await q(e)) return;
		W.sos = {
			delay: +r.value,
			repeat: +a.value,
			channel: +s.value,
			text: e
		}, u && (W.sosX = {
			mode: u.mode,
			mesh: u.mesh,
			urls: [...u.urls]
		}), W.sosEntwurf = W.sosXDraft = null, W.page === "sos" && $(), Q("SOS-Einstellungen gespeichert.");
	}, "primary", "fa-save"));
}
function C0() {
	if (!W.alarms) return V("Wecker & Erinnerungen", X(W.kira ? "Braucht ThinkKira 0.7.0 oder neuer." : "Gerät verbinden."));
	let e = W.alarmsDraft ??= W.alarms.map((e) => ({ ...e })), t = () => e.neu = !0, n = e.map((n, r) => {
		let i = B("input", {
			type: "time",
			class: "form-control form-control-sm",
			value: n.time,
			"aria-label": `Wecker ${r + 1}: Uhrzeit`
		});
		i.addEventListener("change", () => (n.time = i.value || "07:00", t()));
		let a = B("input", {
			type: "text",
			class: "form-control form-control-sm",
			value: n.label,
			maxlength: "24",
			"aria-label": `Wecker ${r + 1}: Text`
		});
		a.addEventListener("input", () => (n.label = a.value, t()));
		let o = B("input", {
			type: "checkbox",
			class: "form-check-input",
			id: `tk-al-on-${r}`
		});
		o.checked = n.on, o.addEventListener("change", () => (n.on = o.checked, t()));
		let s = f0.map((e, i) => {
			let a = B("button", {
				type: "button",
				id: `tk-al-${r}-${i}`
			}, e), o = () => {
				let e = !!(n.days & 1 << i);
				a.className = "btn btn-sm px-1 py-0 " + (e ? "btn-primary" : "btn-outline-secondary"), a.setAttribute("aria-pressed", e ? "true" : "false");
			};
			return a.addEventListener("click", () => {
				n.days ^= 1 << i, t(), o();
			}), o(), a;
		});
		return B("li", { class: "list-group-item px-0" }, B("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, B("div", { class: "form-check form-switch mb-0" }, o, B("label", {
			class: "form-check-label small",
			for: o.id
		}, "an")), B("div", { style: "width:7rem" }, i), B("div", { class: "flex-grow-1" }, a), B("button", {
			type: "button",
			class: "btn btn-sm btn-light",
			title: "Löschen",
			"aria-label": `Wecker ${r + 1} löschen`,
			onclick: () => {
				e.splice(r, 1), t(), $();
			}
		}, B("i", { class: "fas fa-trash" }))), B("div", {
			class: "btn-group mt-1",
			role: "group",
			"aria-label": "Tage"
		}, ...s));
	});
	return V("Wecker & Erinnerungen", X("Bis zu 4 Wecker. Ohne gewählten Tag klingelt er einmal und schaltet sich dann aus. Eine Taste beendet das Klingeln."), n.length ? B("ul", { class: "list-group list-group-flush mb-2" }, ...n) : X("Noch kein Wecker."), e.length < 4 ? J("Wecker hinzufügen", () => {
		e.push({
			time: "07:00",
			days: 31,
			on: !0,
			label: "Wecker"
		}), t(), $();
	}, "outline-secondary", "fa-plus") : null, J("Wecker speichern", async () => {
		await q("al|" + m0(e)) && (W.alarms = p0(m0(e)), W.alarmsDraft = null, W.page === "sos" && $(), Q("Wecker gespeichert."));
	}, "primary", "fa-save"), X("Im Schlafmodus („Maximal sparen“) kann ein Wecker bis zu einige Minuten später klingeln."));
}
function w0() {
	let e = W.kira, t;
	if (!e) t = V("Funkmodus", B("div", { class: "alert alert-warning mb-0" }, "Keine Antwort vom ThinkKira-Modul. Bitte die neueste ThinkKira-Firmware über den Loader aufspielen."));
	else {
		let n = B("select", {
			id: "tk-mode",
			class: "form-select form-select-sm",
			onchange: () => W.modusEntwurf = n.value
		});
		n.append(B("option", { value: "meshtastic" }, "Meshtastic (Standard, kompatibel mit allen Meshtastic-Geräten)")), n.append(B("option", { value: "kira" }, "Kira-Funk (eigenes Netz, nur ThinkKira-Geräte)")), n.value = W.modusEntwurf ?? e.mode, t = V("Funkmodus", B("div", { class: "mb-2" }, B("label", {
			class: "form-label small mb-1",
			for: "tk-mode"
		}, "Modus"), n), X("Kira-Funk nutzt ein eigenes Sync-Word: Die Geräte hören nur noch andere ThinkKira-Geräte im Kira-Funk, nicht mehr das Meshtastic-Netz. Kanäle und Verschlüsselung bleiben gleich. Beim Wechsel startet das Gerät neu."), J("Modus speichern", async () => {
			if (n.value === e.mode) return Q("Der Modus ist schon eingestellt.");
			await q("mode|" + n.value) && Q("Gespeichert. Das Gerät startet neu – danach bitte neu verbinden.");
		}, "primary", "fa-save"));
	}
	let n = V("ThinkKira", B("div", { class: "small mb-1" }, e ? "Version " + e.version : "ThinkKira antwortet nicht."), W.boot ? B("div", { class: "small text-muted" }, `Läuft seit ${d0(W.boot.up)} · letzter Neustart: ${W.boot.reason} · frei ${W.boot.heap} KB` + (W.boot.full === void 0 ? "" : ` · Bildwechsel seit Start: ${W.boot.full} voll (Blinken), ${W.boot.fast} schnell`)) : null, u0()), r = W.kiraStats, i = [];
	if (r?.counters) {
		let e = r.counters, t = (e, t) => B("div", { class: "col-6 col-md-4" }, B("div", { class: "small text-muted" }, e), B("div", { class: "fw-bold" }, String(t)));
		i.push(B("div", { class: "row g-2 mb-3" }, t("Empfangen", e.rxGood), t("Empfangsfehler", e.rxBad), t("Gesendet", e.tx), t("Weitergeleitet", e.relay), t("Pings", e.pings), t("Antworten", e.pongs)));
	}
	r?.heard?.length && (i.push(B("div", { class: "fw-bold small mb-1" }, "Zuletzt gehört")), i.push(D0([
		"Knoten",
		"RSSI",
		"SNR",
		"vor"
	], r.heard.map((e) => [
		F1(e.from),
		e.rssi + " dBm",
		e.snr.toFixed(1) + " dB",
		e.ago + " s"
	])))), r || i.push(X("Noch keine Werte geladen."));
	let a = V("Funk-Statistik", ...i, J("Aktualisieren", () => K("stats"), "outline-secondary", "fa-sync")), o = [X("Sendet einen Ping an alle direkt erreichbaren ThinkKira-Geräte (ohne Weiterleitung). Jede Antwort zeigt, wie gut beide Seiten sich hören.")];
	r?.range?.length && o.push(D0([
		"#",
		"Gerät",
		"dort gehört",
		"hier gehört"
	], r.range.map((e) => [
		String(e.seq),
		F1(e.from),
		e.rssiThem + " dBm / " + e.snrThem.toFixed(1) + " dB",
		e.rssiUs + " dBm / " + e.snrUs.toFixed(1) + " dB"
	])));
	let s = V("Reichweitentest", ...o, J("Ping senden", async () => {
		await K("ping") && Q("Ping gesendet. Antworten erscheinen hier.");
	}, "primary", "fa-satellite-dish"));
	W.device && e && !r && !W.kiraStatsAsked && (W.kiraStatsAsked = !0, setTimeout(() => K("stats"), 0)), e && W.mapInfo === void 0 && !W.mapAsked && (W.mapAsked = !0, setTimeout(() => K("mapi"), 0));
	let c = W.mapInfo, l = W.mapUp, u = V("Offline-Karte", c ? B("div", { class: "small mb-2" }, `Im Gerät: ${Math.round(c.size / 1024)} KB, Detailstufe ${c.level}, ${c.bbox[0].toFixed(2)}–${c.bbox[2].toFixed(2)} N, ${c.bbox[1].toFixed(2)}–${c.bbox[3].toFixed(2)} O`) : B("div", { class: "small text-muted mb-2" }, c === !1 ? "Keine Karte im Gerät." : "Frage das Gerät …"), l ? B("div", {}, B("div", { class: "small mb-1" }, `Übertrage „${l.label}“ … ${Math.round(l.sent / 1024)} von ${Math.round(l.total / 1024)} KB`), B("div", {
		class: "progress mb-2",
		role: "progressbar",
		"aria-label": "Fortschritt"
	}, B("div", {
		class: "progress-bar",
		style: `width:${Math.round(100 * l.sent / l.total)}%`
	})), J("Abbrechen", () => l.cancel = !0, "outline-danger", "fa-times")) : B("div", {}, T1(), J("Karte laden", async () => {
		let e = (W.mapList || v1).find((e) => e.name === W.mapPick) ?? v1[0];
		try {
			Q("Lade Karte „" + e.title + "“ …");
			let t = await fetch(D1() + "?map=" + encodeURIComponent(e.name));
			if (!t.ok) throw $h("Karte nicht erreichbar (" + t.status + ").");
			await A1(new Uint8Array(await t.arrayBuffer()), e.title);
		} catch (e) {
			Q(eg(e), !0);
		}
	}, "primary", "fa-map"), J("Kartendatei wählen …", async () => {
		let e = await q_(".tkm");
		e && await A1(new Uint8Array(await e.arrayBuffer()), e.name);
	}, "outline-secondary", "fa-folder-open"), c ? J("Karte löschen", () => confirm("Die Offline-Karte im Gerät löschen?") && K("mapx"), "outline-danger", "fa-trash") : null, W.mapLogText ? J("Fehlerprotokoll kopieren", () => navigator.clipboard.writeText(W.mapLogText).then(() => Q("Protokoll kopiert – bitte an Sven/Claude schicken.")), "outline-secondary", "fa-clipboard") : null), X("Übertragung per USB dauert einige Minuten. „Alle Wege“ enthält alle Straßen und Wege (auch Feld-, Wander- und Radwege) für ein kleineres Stück. „Übersicht“ und „Stadt/Gebiet“ decken mehr Fläche ab, mit weniger Wegen. Die passende Karte für deinen Standort ist mit 📍 markiert. Kartendaten © OpenStreetMap-Mitwirkende (ODbL).")), d = W.energy, f;
	if (e && d) {
		let e = [
			[
				3,
				"Automatik (empfohlen)",
				"Passt den GPS-Takt selbst an: Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe nach Einstellung unten, beim Laden alle 30 s, bei fast leerem Akku alle 30 min. Bluetooth bleibt an, kein Neustart."
			],
			[
				0,
				"Wandern",
				"GPS alle 30 s, Position alle 15 min, Bluetooth an. Für unterwegs mit Navigation und Track."
			],
			[
				5,
				"Tour",
				"GPS alle 30 s, Bluetooth, WLAN und Licht aus. Für lange Touren mit Track: hält am längsten mit laufendem GPS. Verbinden danach nur noch per USB. Danach startet das Gerät neu."
			],
			[
				1,
				"Basis",
				"GPS alle 5 min, Position alle 30 min, Bluetooth an. Guter Alltag."
			],
			[
				4,
				"Nur Nachrichten",
				"GPS aus, Bluetooth an, Position nur stündlich. Für drinnen oder wenn kein Standort nötig ist."
			],
			[
				2,
				"Maximal sparen",
				"GPS aus, Bluetooth und WLAN aus. Das Gerät schläft und wacht bei Nachrichten und Tastendruck auf. Danach geht keine Verbindung per Bluetooth oder WLAN mehr – zurück über USB oder am Gerät (System → Energiesparen)."
			]
		].filter(([e]) => e < 3 || Z(e === 5 ? "0.8.16" : "0.8.0")), t = B("select", {
			id: "tk-prof",
			class: "form-select form-select-sm"
		});
		d.profile === 255 && t.append(B("option", { value: "255" }, "Eigene Einstellungen")), e.forEach(([e, n]) => t.append(B("option", { value: String(e) }, n))), t.value = String(d.profile);
		let n = B("div", { class: "form-text mb-2" }), r = () => n.textContent = e.find(([e]) => e === +t.value)?.[2] ?? "GPS, Bluetooth und Schlafmodus wurden von Hand oder per App eingestellt.";
		t.addEventListener("change", r), r(), f = V("Energiesparen", d.battery >= 0 ? B("div", { class: "small mb-2" }, `Akku ${d.battery} %${d.charging ? " (lädt)" : ""}`) : null, d.rate > 0 ? B("div", { class: "small mb-2" }, `Verbrauch ${(d.rate / 10).toFixed(1).replace(".", ",")} %/h – noch ca. ${Math.round(d.battery * 10 / d.rate)} h`) : null, B("div", { class: "mb-1" }, B("label", {
			class: "form-label small mb-1",
			for: "tk-prof"
		}, "Profil"), t), n, J("Profil übernehmen", async () => {
			if (t.value === String(d.profile)) return Q("Das Profil ist schon eingestellt.");
			await q("prof|" + t.value) && (Q("Gespeichert. Falls nötig startet das Gerät neu – dann bitte neu verbinden."), t1(W.device), await P1("position", "power", "network", "bluetooth"), W.page === "cfg:power" && $());
		}, "primary", "fa-leaf"), d.profile === 3 && d.gpsRest !== null ? E0(d) : null, T0());
	} else f = V("Energiesparen", X(e ? "Braucht ThinkKira 0.6.0 oder neuer." : "Gerät verbinden."));
	return {
		modeBox: t,
		statBox: a,
		rangeBox: s,
		mapBox: u,
		energyBox: f,
		bootBox: n
	};
}
function T0() {
	if (W.battNote === void 0) return W.kira && !Z("0.9.21") ? X("Akku-Hinweis: braucht ThinkKira 0.9.21 oder neuer.") : null;
	let e = B("select", {
		id: "tk-akku-hinweis",
		class: "form-select form-select-sm"
	});
	for (let [t, n] of [
		[1, "bei 80 %"],
		[2, "bei 90 %"],
		[3, "wenn der Akku voll ist"],
		[0, "aus"]
	]) e.append(B("option", { value: String(t) }, n));
	return e.value = String(W.battNote), e.addEventListener("change", async () => {
		await q("battnote|" + e.value) && Q("Gespeichert.");
	}), B("div", {}, B("hr", { class: "my-2" }), B("label", {
		class: "form-label small mb-1",
		for: e.id
	}, "Beim Laden „bitte abstecken“ zeigen"), e, X("Das Gerät kann das Laden nicht selbst stoppen, es sagt nur Bescheid. Automatisch geht es mit einer schaltbaren Steckdose und der „Ladestation“ in Home Assistant."));
}
function E0(e) {
	let t = [
		"alle 2 min",
		"alle 5 min (Standard)",
		"alle 15 min (spart am meisten)",
		"immer an (schnellster Fix, braucht mehr Akku)"
	], n = B("select", {
		id: "tk-gpsrest",
		class: "form-select form-select-sm"
	});
	return t.forEach((t, r) => n.append(B("option", {
		value: String(r),
		selected: r === e.gpsRest ? "" : null
	}, t))), n.addEventListener("change", async () => {
		await q("gpsrest|" + n.value) && Q("Gespeichert.");
	}), B("div", { class: "mt-3" }, B("label", {
		class: "form-label small mb-1",
		for: "tk-gpsrest"
	}, "GPS in Ruhe"), n, X("Wie oft das GPS sucht, wenn du das Gerät nicht bedienst und nicht navigierst. Dazwischen schläft der Empfänger. „Immer an“: kein Schlaf, Position sofort da, Akku hält kürzer. Bei fast leerem Akku gilt immer 30 min."));
}
function D0(e, t) {
	return B("div", { class: "table-responsive" }, B("table", { class: "table table-sm table-striped mb-2" }, B("thead", {}, B("tr", {}, ...e.map((e) => B("th", {}, e)))), B("tbody", {}, ...t.map((e) => B("tr", {}, ...e.map((e) => B("td", {}, e)))))));
}
function O0() {
	let e = w0().bootBox, t = B("input", {
		type: "file",
		class: "form-control form-control-sm",
		accept: "application/json,.json"
	});
	return t.addEventListener("change", () => m1(t.files[0])), Y(V("Sicherung", X("Alle Einstellungen, Kanäle und den Namen als Datei sichern oder zurückspielen."), J("Alle Einstellungen sichern", p1, "primary", "fa-download"), B("div", { class: "mt-3" }, B("label", { class: "form-label small mb-1" }, "Sicherung wiederherstellen"), t)), V("Gerät", J("Neustart", () => W.device?.reboot(2), "outline-secondary", "fa-redo"), J("Werkseinstellungen", () => {
		confirm("Alle Einstellungen auf Werkseinstellungen zurücksetzen?") && W.device?.factoryResetConfig();
	}, "outline-danger", "fa-exclamation-triangle")), e);
}
var k0 = (e) => "!" + (e >>> 0).toString(16).padStart(8, "0");
function A0(e) {
	if (e === W.myNodeNum) return "Ich";
	let t = W.nodes.get(e)?.user;
	return t?.longName || t?.shortName || k0(e);
}
var j0 = (e) => {
	if (!e) return "–";
	let t = Date.now() / 1e3 - e;
	return t < 90 ? "gerade eben" : t < 5400 ? `vor ${Math.round(t / 60)} min` : t < 172800 ? `vor ${Math.round(t / 3600)} h` : `vor ${Math.round(t / 86400)} Tagen`;
};
function M0(e, t) {
	if (!e?.latitudeI || !t?.latitudeI) return null;
	let n = Math.PI / 180, r = e.latitudeI * 1e-7, i = t.latitudeI * 1e-7, a = Math.sin((i - r) * n / 2) ** 2 + Math.cos(r * n) * Math.cos(i * n) * Math.sin((t.longitudeI - e.longitudeI) * 1e-7 * n / 2) ** 2;
	return 12742 * Math.asin(Math.sqrt(a));
}
var N0 = (e) => e === null ? "–" : e < 1 ? Math.round(e * 1e3) + " m" : e.toFixed(+(e < 10)).replace(".", ",") + " km";
function P0() {
	W.unread && (W.unread = 0, G());
	let e = W.channels.filter((e) => e && e.role !== 0), t = [...W.nodes.values()].filter((e) => e.num !== W.myNodeNum).sort((e, t) => (t.lastHeard ?? 0) - (e.lastHeard ?? 0)), n = B("select", {
		class: "form-select form-select-sm",
		"aria-label": "Empfänger",
		onchange: (e) => (W.msgTo = e.target.value, $())
	});
	n.append(B("optgroup", { label: "An alle im Kanal" }, ...e.map((e) => B("option", { value: "ch:" + e.index }, `Kanal ${e.index}: ${e.settings?.name || (e.index === 0 ? "Standard" : "ohne Namen")}`)))), t.length && n.append(B("optgroup", { label: "Direkt an" }, ...t.map((e) => B("option", { value: "dm:" + e.num }, A0(e.num))))), [...n.querySelectorAll("option")].some((e) => e.value === W.msgTo) || (W.msgTo = "ch:0"), n.value = W.msgTo;
	let [r, i] = W.msgTo.split(":"), a = W.messages.filter((e) => r === "ch" ? e.to === 0xffffffff && e.channel === +i : e.from === +i && e.to === W.myNodeNum || e.mine && e.to === +i), o = document.activeElement?.classList?.contains("tk-msg-input"), s = B("input", {
		type: "text",
		class: "form-control tk-msg-input",
		maxlength: "200",
		placeholder: "Nachricht …",
		"aria-label": "Nachricht",
		value: W.msgDraft ?? ""
	});
	s.addEventListener("input", () => W.msgDraft = s.value), o && setTimeout(() => s.focus(), 0);
	let c = async () => {
		let e = s.value.trim();
		if (e) try {
			let t = r === "ch" ? "broadcast" : +i, n = r === "ch" ? +i : 0;
			W.messages.push({
				from: W.myNodeNum,
				to: r === "ch" ? 0xffffffff : +i,
				channel: n,
				text: e,
				time: Date.now(),
				mine: !0
			}), s.value = W.msgDraft = "", $(), await W.device.sendText(e, t, !0, n);
		} catch (e) {
			Q("Nicht gesendet: " + eg(e), !0);
		}
	};
	s.addEventListener("keydown", (e) => e.key === "Enter" && c());
	let l = B("div", {
		class: "border rounded p-2 mb-2 tk-chat",
		style: "height:50vh;min-height:240px;overflow:auto"
	}, ...a.length ? a.map((e) => B("div", { class: "d-flex mb-2 " + (e.mine ? "justify-content-end" : "") }, B("div", {
		class: "px-2 py-1 rounded " + (e.mine ? "text-bg-primary" : "bg-body-secondary"),
		style: "max-width:80%"
	}, B("div", { class: "small opacity-75" }, (e.mine ? "Ich" : A0(e.from)) + " · " + new Date(e.time).toLocaleTimeString("de-DE", {
		hour: "2-digit",
		minute: "2-digit"
	})), B("div", { style: "white-space:pre-wrap;word-break:break-word" }, e.text)))) : [B("div", { class: "text-muted small" }, "Noch keine Nachrichten in diesem Gespräch.")]);
	return setTimeout(() => l.scrollTop = l.scrollHeight, 0), B("div", {}, B("div", { class: "mb-2" }, n), l, B("div", { class: "input-group" }, s, B("button", {
		type: "button",
		class: "btn btn-primary",
		onclick: c
	}, R1("fa-paper-plane"), "Senden")), X("Hier erscheinen Nachrichten, die ankommen, solange die Seite verbunden ist. Ältere stehen am Gerät unter Nachrichten."));
}
function F0() {
	let e = W.nodes.get(W.myNodeNum), t = [...W.nodes.values()].filter((e) => e.num !== W.myNodeNum).sort((e, t) => (t.lastHeard ?? 0) - (e.lastHeard ?? 0));
	return t.length ? B("div", {}, D0([
		"Knoten",
		"Zuletzt gehört",
		"Akku",
		"Abstand",
		"Signal",
		"Weg",
		""
	], t.map((t) => {
		let n = t.deviceMetrics?.batteryLevel;
		return [
			B("div", {}, B("div", { class: "fw-bold" }, A0(t.num)), B("div", { class: "small text-muted" }, (t.user?.shortName ? t.user.shortName + " · " : "") + k0(t.num))),
			j0(t.lastHeard),
			n ? n > 100 ? "Netzteil" : n + " %" : "–",
			N0(M0(e?.position, t.position)),
			t.snr ? t.snr.toFixed(1) + " dB" : "–",
			t.hopsAway === void 0 ? "–" : t.hopsAway === 0 ? "direkt" : t.hopsAway + " Sprünge",
			B("button", {
				type: "button",
				class: "btn btn-sm btn-outline-primary",
				title: "Nachricht schreiben",
				onclick: () => {
					W.msgTo = "dm:" + t.num, W.page = "messages", $();
				}
			}, B("i", { class: "fas fa-envelope" }))
		];
	})), X("Abstand nur, wenn beide ihre Position senden. Auf der Seite „Karte“ siehst du die Knoten mit Position.")) : B("p", { class: "text-muted" }, "Das Gerät kennt noch keine anderen Knoten.");
}
function I0() {
	let e = W.page;
	if (e === "device") return t0();
	if (e === "info") return B("div", {}, q1(), Y(w0().bootBox));
	if (e === "messages") return P0();
	if (e === "nodes") return F0();
	if (e === "channels") return a0();
	if (e === "mqtt") return r_({
		state: W,
		weg: "wlan",
		btn: J,
		grid: Y,
		toast: Q,
		withEdit: o1,
		kiraSend: K,
		kiraSpeichern: q
	});
	if (e === "cfg:power") return B("div", {}, Y(w0().energyBox), n0("power"));
	if (e === "cfg:position") return B("div", {}, n0("position"), Y(O_({
		state: W,
		toast: Q,
		renderSoon: G
	}), s0(), h0(), x0(), g0()));
	if (e === "cfg:display" && W.lichtAus !== void 0) return B("div", {}, Y(y0()), n0("display"));
	if (e === "cfg:device") return B("div", {}, Y(b0()), n0("device"));
	if (e.startsWith("cfg:")) return n0(e.slice(4));
	if (e === "modules") return B("div", {}, o0());
	if (e === "canned") return l0();
	if (e === "kira") {
		let e = w0();
		return B("div", {}, Y(e.modeBox, e.statBox), Y(e.rangeBox));
	}
	return e === "sos" ? Y(S0(), C0()) : e === "map" ? Y(w0().mapBox) : O0();
}
var Q = (e, t = !1) => bg(e, t);
function L0() {
	let e = "https://" + W.wlanHost;
	return B("div", { class: "alert alert-info" }, B("div", { class: "fw-bold mb-1" }, "So klappt die Verbindung per WLAN:"), B("ol", { class: "mb-0" }, B("li", {}, "Gerät und Computer sind im selben WLAN. WLAN ist am Gerät eingeschaltet (Konfigurator → Einstellungen → WLAN). Bluetooth ist dann aus."), B("li", {}, "Die Adresse steht auf dem Gerät unter Menü → WLAN & Web."), B("li", {}, "„Per WLAN verbinden“ drücken. Fragt der Browser nach Zugriff auf „Geräte im lokalen Netzwerk“: Zulassen. Das gilt dauerhaft für diese Seite."), B("li", {}, "Wurde es abgelehnt: Schloss-Symbol links neben der Adresszeile → „Lokales Netzwerk“ → Zulassen, Seite neu laden."), B("li", {}, "Nur falls es so nicht klappt (älterer Browser): einmal ", B("a", {
		href: e,
		target: "_blank",
		rel: "noopener"
	}, e + " öffnen"), " und die Zertifikats-Warnung bestätigen (Erweitert → Weiter zu …).")));
}
function $(e = !1) {
	if (!Y_) return;
	X_.an(Y_);
	let t = X_.tippt && document.activeElement.tagName === "SELECT", n = e && !!W.device && (W.page === "messages" ? t : X_.geaendert || X_.tippt);
	if (n ? X_.geaendert || setTimeout(G, 500) : X_.frei(), n && !window.ThinkKiraHost) return;
	let r = !!W.device, i = "serial" in navigator, a = "bluetooth" in navigator, o = [gg({
		connected: r,
		busy: !1,
		status: W.status === "verbunden" ? "verbunden" + (W.transportKind ? " per " + W.transportKind : "") : W.status,
		version: W.kira?.version,
		host: W.wlanHost,
		onHost: (e) => W.wlanHost = e,
		connect: (e) => $_(e),
		disconnect: r1,
		onError: (e) => Q(e, !0)
	})];
	!r && W.wlanHelp && o.push(L0()), !i && !a && o.push(B("div", { class: "alert alert-warning" }, "Dein Browser kann nicht auf USB oder Bluetooth zugreifen. Bitte Chrome oder Edge am Computer verwenden."));
	let s = (e) => {
		W.page = e, $();
	};
	if (window.ThinkKiraHost) return Gg(Y_, {
		oben: o.filter(Boolean),
		aus: !r,
		gruppen: G1(),
		seite: W.page,
		go: s,
		content: I0,
		still: n,
		leise: G,
		rerender: $,
		tr: d
	});
	if (!r) o.push(B("p", { class: "text-muted" }, "Gerät per USB-Kabel, Bluetooth oder WLAN verbinden. Danach lassen sich alle Einstellungen ändern. Für WLAN muss das Gerät im selben Netz sein; seine Adresse steht auf dem Gerät unter Menü → WLAN & Web."));
	else {
		o.push(q1());
		let e = B("select", {
			class: "form-select mb-3 d-md-none",
			"aria-label": "Bereich wählen",
			onchange: (e) => s(e.target.value)
		});
		for (let t of B1.filter((e) => !e.wenn || e.wenn())) e.append(B("option", {
			value: t.id,
			selected: W.page === t.id ? "" : null
		}, t.title + (t.id === "messages" && W.unread ? ` (${W.unread} neu)` : "")));
		let t = B("ul", { class: "nav nav-pills flex-wrap gap-1 mb-3 d-none d-md-flex" });
		for (let e of B1.filter((e) => !e.wenn || e.wenn())) t.append(B("li", { class: "nav-item" }, B("button", {
			type: "button",
			class: "nav-link py-1 px-2" + (W.page === e.id ? " active" : ""),
			onclick: () => {
				W.page = e.id, $();
			}
		}, R1(e.ic), e.title, e.id === "messages" && W.unread && W.page !== "messages" ? B("span", { class: "badge text-bg-danger ms-1" }, String(W.unread)) : null)));
		o.push(e, t, I0());
	}
	Y_.replaceChildren(...o.filter(Boolean));
}
function R0(e = "#tk-config") {
	Y_ = typeof e == "string" ? document.querySelector(e) : e, Y_ && $();
}
typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => R0()) : R0()), pe();
export { R0 as mount };
