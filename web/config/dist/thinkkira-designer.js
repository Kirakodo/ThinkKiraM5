globalThis.process === void 0 && (globalThis.process = {
	env: {},
	versions: {},
	platform: "browser",
	cwd: () => "/"
}), globalThis.Buffer === void 0 && (globalThis.Buffer = { isBuffer: () => !1 });
// src/shared-wp.js
var e = "tk-wp-share", t = 9e5, n = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)(?:,(.*))?$/s;
function r(t = new URLSearchParams(location.search).get("wp")) {
	if (t && n.test(t)) try {
		localStorage.setItem(e, JSON.stringify({
			q: t,
			t: Date.now()
		}));
	} catch {}
}
function i() {
	try {
		let r = JSON.parse(localStorage.getItem(e) || "null");
		if (r && Date.now() - r.t < t && n.test(r.q)) return r.q;
	} catch {}
	return null;
}
var a = (e) => !!(e && (e.offsetParent || e.getClientRects().length)), o = "#tk-map, #tk-config, #tk-loader, #tk-overview, #tk-designer";
function s(e = 20) {
	let t = (e) => {
		if (!a(document.getElementById("tk-map"))) {
			for (let e of [
				"[role=\"tab\"]",
				"a",
				"button",
				"li",
				"label"
			]) {
				let t = [...document.querySelectorAll(e)].find((e) => /^(Karte|Map)$/i.test(e.textContent.trim()) && !e.closest(o));
				if (t) return t.click();
			}
			e > 1 && setTimeout(() => t(e - 1), 300);
		}
	};
	t(e);
}
function c() {
	r(), i() && setTimeout(() => s(), 0);
}
// src/i18n-en.js
var l = {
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
}, u = "tk-lang", d = /* @__PURE__ */ new Set([
	"SCRIPT",
	"STYLE",
	"TEXTAREA",
	"PRE",
	"CODE",
	"NOSCRIPT"
]), f = [
	"title",
	"placeholder",
	"aria-label"
], p = re(), ee = null, te = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakMap();
function re() {
	try {
		let e = new URLSearchParams(location.search).get("lang");
		return e === "en" || e === "de" ? e : localStorage.getItem(u) === "en" ? "en" : "de";
	} catch {
		return "de";
	}
}
function ie() {
	if (ee) return ee;
	let e = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), t = Object.keys(l).sort((e, t) => t.length - e.length);
	return ee = new RegExp(t.map(e).join("|"), "gu"), ee;
}
var ae = (e) => !!e && /[\p{L}\p{N}]/u.test(e);
function oe(e) {
	return p !== "en" || typeof e != "string" || !e ? e : e.replace(ie(), (e, t, n) => ae(e[0]) && ae(n[t - 1]) || ae(e[e.length - 1]) && ae(n[t + e.length]) ? e : l[e]);
}
function se(e) {
	for (let t = e.nodeType === 1 ? e : e.parentElement; t; t = t.parentElement) if (d.has(t.tagName) || t.isContentEditable || t.hasAttribute?.("data-no-tr")) return !0;
	return !1;
}
function ce(e) {
	let t = e.nodeValue;
	if (!t || !/\S/.test(t)) return;
	let n = te.get(e);
	n && t === n.out ? p === "de" && n.orig !== t ? e.nodeValue = n.orig : p === "en" && n.orig === t && (n.out = oe(n.orig), n.out !== t && (e.nodeValue = n.out)) : se(e) || (n = {
		orig: t,
		out: p === "en" ? oe(t) : t
	}, te.set(e, n), n.out !== t && (e.nodeValue = n.out));
}
function le(e) {
	let t = ne.get(e);
	for (let n of f) {
		let r = e.getAttribute(n);
		if (r == null || !r) continue;
		t ??= {};
		let i = t[n];
		i && r === i.out || (i = t[n] = { orig: r }), i.out = p === "en" ? oe(i.orig) : i.orig, i.out !== r && e.setAttribute(n, i.out);
	}
	t && ne.set(e, t);
}
function ue(e) {
	if (!e) return;
	if (e.nodeType === 3) return ce(e);
	if (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 || e.nodeType === 1 && (e.hasAttribute("data-no-tr") || (le(e), d.has(e.tagName)))) return;
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => e.nodeType === 1 && e.hasAttribute("data-no-tr") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
	for (let e = t.nextNode(); e; e = t.nextNode()) e.nodeType === 3 ? !se(e) && ce(e) : le(e);
}
var de = null;
function fe() {
	!de && typeof document < "u" && document.body && (ue(document.body), de = new MutationObserver((e) => {
		for (let t of e) t.type === "characterData" ? ce(t.target) : t.type === "attributes" ? le(t.target) : t.addedNodes.forEach(ue);
	}), de.observe(document.body, {
		childList: !0,
		subtree: !0,
		characterData: !0,
		attributes: !0,
		attributeFilter: f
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
		t && (window[e] = (e, ...n) => t(oe(e), ...n));
	}
	let e = () => {
		p === "en" && (document.documentElement.lang = "en", fe());
	};
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
}
// node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var m;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(m ||= {}), m.INT64, m.UINT64, m.FIXED64, m.SFIXED64, m.SINT64, m.FLOAT, m.DOUBLE, m.UINT32, m.FIXED32, m.UINT64, m.FIXED64;
var h = (e, t = {}, ...n) => {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e === "class" ? r.className = n : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n != null && r.setAttribute(e, n);
	for (let e of n) e != null && r.append(e);
	return r;
}, pe = (e) => Object.assign(Error(e), { de: !0 }), me = {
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
}, he = "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n", ge = {
	"nav.route": "0.7.7",
	"map.follow": "0.7.8",
	"nav.pause": "0.7.9",
	"nav.towp": "0.7.9",
	"nav.tonode": "0.7.9",
	"page.nav": "0.7.9",
	"page.map": "0.7.9",
	"page.compass": "0.7.9",
	"track.manage": "0.8.3",
	"sys.lang": "0.8.3",
	"live.toggle": "0.8.6",
	"light.onoff": "0.8.17",
	"light.timeout": "0.8.17",
	"wifi.toggle": "0.8.17",
	"page.weather": "0.9.1",
	"weather.refresh": "0.9.1",
	"weather.toggle": "0.9.2",
	"wifiloc.toggle": "0.9.2"
}, _e = (e, t) => {
	let n = String(e ?? "0").split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((n[e] || 0) !== r[e]) return (n[e] || 0) > r[e];
	return !0;
};
function ve(e, t) {
	if (!t) return e;
	let n = (e) => !ge[e] || _e(t, ge[e]), r = (e) => {
		let t = [];
		for (let i of e) {
			if (i.sub) {
				let e = r(i.sub);
				e.length && t.push({
					label: i.label,
					sub: e
				});
				continue;
			}
			let e = i.action;
			n(e) || (e = e === "nav.towp" || e === "nav.tonode" ? "nav.goto" : null), !e || e !== i.action && t.some((t) => t.action === e) || t.push({
				action: e,
				label: e === i.action ? i.label : "Wegpunkt/Knoten …"
			});
		}
		return t;
	};
	return e.map(r);
}
function ye(e) {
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
			me[i.action] || c("unbekannte Aktion " + i.action), (r ? r.sub : t[n]).push(i);
		} else o === "S" ? (r && c("höchstens 2 Menü-Ebenen"), r = {
			label: s || "Untermenü",
			sub: []
		}, t[n].push(r)) : o === "E" ? r = null : c("unbekannter Zeilentyp");
	}), !t[5].length) throw Error("Das Menü der Einstellungen darf nicht leer sein.");
	return !t[6].length && e !== "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n" && (t[6] = ye(he)[6]), !t[7].length && e !== "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP7\nIweather.refresh|Neu laden\nP5\nIsys.update|\nIpages|Seiten ein/aus\nIlight.onoff|\nIlive.toggle|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIlight.timeout|\nIleds.toggle|\nIsound.toggle|\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIweather.toggle|\nIwifiloc.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.lang|\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n" && (t[7] = ye(he)[7]), t;
}
var be = (e) => String(e ?? "").replace(/[\n\r|]/g, "").trim();
function xe(e, t = 8) {
	let n = "";
	return e.slice(0, t).forEach((e, t) => {
		n += "P" + t + "\n";
		for (let t of e) if (t.sub) {
			n += "S" + (be(t.label) || "Untermenü") + "\n";
			for (let e of t.sub) n += "I" + e.action + "|" + (be(e.label) || (me[e.action][1] === e.action ? me[e.action][0] : "")) + "\n";
			n += "E\n";
		} else n += "I" + t.action + "|" + (be(t.label) || (me[t.action][1] === t.action ? me[t.action][0] : "")) + "\n";
	}), n;
}
var Se = (e) => e.map((e) => e.map((e) => e.sub ? {
	label: e.label,
	sub: e.sub.map((e) => ({ ...e }))
} : { ...e })), Ce = "nmphosxx", we = [
	"Haupttaste kurz",
	"Haupttaste lang (0,5 s)",
	"Zweittaste kurz",
	"Zweittaste lang (0,5 s)",
	"Haupttaste 4 s halten",
	"Zweittaste 3 s halten",
	"Haupttaste doppelt",
	"Zweittaste doppelt"
], Te = {
	n: "Weiter / nächster Eintrag",
	p: "Zurück / eine Ebene zurück",
	m: "Menü öffnen / auswählen",
	h: "Zur Startseite",
	l: "Licht an/aus",
	v: "Bildschirmschoner starten",
	a: "Bildschirm aus",
	r: "Bildschirm auffrischen",
	g: "Position senden",
	w: "Wegpunkt hier speichern",
	x: "nichts"
};
function g(e, t) {
	return t ? [...e.slice(0, 6)].map((e, t) => t < 4 && !"nmphlx".includes(e) ? "x" : e).join("") : e;
}
var Ee = (e) => typeof e == "string" && e.length === 6 ? e + "xx" : e, De = {
	o: "Ausschalten",
	s: "SOS (5 s Countdown)",
	x: "nichts"
};
function Oe(e) {
	return typeof e != "string" || e.length !== 6 && e.length !== 8 || [...e].some((e, t) => !(t === 4 || t === 5 ? De[e] : Te[e])) ? "Tastenbelegung ungültig." : e.slice(0, 4).includes("m") ? e.slice(0, 4).includes("n") ? null : "„Weiter / nächster Eintrag“ muss auf einer Taste liegen." : "„Menü öffnen / auswählen“ muss auf einer Taste liegen.";
}
// src/devicebar.js
var _ = (e) => h("i", { class: "fas " + e + " me-1" }), ke = (e, t, n, r, i = !1, a = "") => h("button", {
	type: "button",
	class: "btn btn-sm btn-" + n + " me-2 mt-2",
	onclick: r,
	disabled: i ? "" : null,
	title: a || null
}, _(t), e), v = () => typeof window < "u" && window.ThinkKiraHost?.version >= 1 ? window.ThinkKiraHost : null, y = null, Ae = 0, je = 0;
function Me(e) {
	let t = v();
	if (y = e, clearTimeout(je), !t || !t.verbunden || e.connected || e.busy) return;
	let n = Ae + 8e3 - Date.now();
	if (n > 0) return void (je = setTimeout(() => Me(y), n));
	Ae = Date.now(), queueMicrotask(() => e.connect("host"));
}
var Ne = !1;
function Pe() {
	let e = v();
	e && !Ne && (Ne = !0, e.beiAenderung((e) => {
		e.verbunden && y && !y.connected && !y.busy ? (Ae = 0, Me(y)) : !e.verbunden && y?.connected && y.disconnect?.();
	}));
}
function Fe(e) {
	let { connected: t, busy: n } = e;
	if ((e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	]).some((e) => e !== "serial") && v()) {
		Pe(), Me(e);
		let n = t ? Ie(e, t).filter(Boolean) : [];
		return h("div", { class: "card card-body mb-3 tk-devbar tk-devbar-app" + (n.length ? "" : " d-none") }, ...n);
	}
	let r = h("input", {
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
	return h("div", { class: "card card-body mb-3 tk-devbar" }, h("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, h("span", { class: "fw-bold me-1" }, _("fa-microchip"), "Gerät:"), ...t || n ? [] : [
		o.includes("serial") ? h("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("serial", "serial")
		}, _("fa-plug"), "USB") : null,
		o.includes("ble") ? h("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("bluetooth", "ble")
		}, _("fa-broadcast-tower"), "Bluetooth") : null,
		o.includes("wlan") ? h("div", { class: "input-group input-group-sm w-auto" }, r, h("button", {
			type: "button",
			class: "btn btn-primary",
			onclick: () => e.connect("wlan")
		}, _("fa-wifi"), "WLAN")) : null
	], t || n ? h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => e.disconnect()
	}, _("fa-times"), "Trennen") : null, h("span", { class: "badge " + (t ? "text-bg-success" : "text-bg-secondary") }, a)), ...Ie(e, t), !t && e.hint ? h("div", { class: "form-text" }, e.hint) : null);
}
function Ie(e, t) {
	let n = (t || e.panelOffline) && e.panel?.filter(Boolean).length ? e.panel.filter(Boolean) : null, r = e.panelOpen !== !1;
	return [n ? h("div", { class: "border-top mt-2 pt-1" }, h("button", {
		type: "button",
		class: "btn btn-link btn-sm p-0 text-decoration-none fw-bold d-flex align-items-center gap-1",
		style: "color:inherit",
		"aria-expanded": r ? "true" : "false",
		onclick: () => e.onPanel?.(!r)
	}, _("fa-exchange-alt"), e.panelTitle ?? "Mit dem Gerät", h("i", { class: "fas " + (r ? "fa-chevron-up" : "fa-chevron-down") + " small text-muted ms-1" })), r ? h("div", { class: "d-flex flex-wrap align-items-center" }, ...n) : null) : null];
}
var b, Le;
function Re(e, t = !1) {
	b && b.isConnected || (b = h("div", {
		class: "position-fixed bottom-0 end-0 p-3 tk-toast",
		style: "z-index:2000;max-width:min(32rem,100vw)",
		role: "status",
		"aria-live": "polite"
	}), document.body.append(b));
	let n = h("button", {
		type: "button",
		class: "btn-close ms-2",
		"aria-label": "Schließen",
		onclick: () => b.replaceChildren()
	});
	b.replaceChildren(h("div", { class: "alert shadow py-2 mb-0 d-flex align-items-start " + (t ? "alert-danger" : "alert-success") }, h("div", { class: "flex-grow-1" }, e), n)), clearTimeout(Le), Le = setTimeout(() => b.replaceChildren(), t ? 15e3 : 6e3);
}
var ze = 0;
function Be(e, t) {
	e = e.filter(Boolean), ze >= e.length && (ze = 0);
	let n = h("div", {
		class: "tk-a-chips",
		role: "tablist"
	}), r = (t) => {
		ze = t, e.forEach((e, n) => e.hidden = n !== t), n.querySelectorAll(".tk-a-chip").forEach((e, n) => {
			e.classList.toggle("aktiv", n === t), e.setAttribute("aria-selected", String(n === t));
		});
	};
	return e.forEach((e, t) => {
		let i = e.querySelector(".card-header")?.textContent.trim() || String(t + 1);
		n.append(h("button", {
			type: "button",
			role: "tab",
			class: "tk-a-chip",
			onclick: () => r(t)
		}, i));
	}), r(ze), h("div", { class: "tk-a-designer" }, h("div", { class: "tk-a-vorschau" }, t), h("div", { class: "tk-a-teile" }, n, ...e));
}
// src/designer.js
var Ve = [
	"Start",
	"Nachrichten",
	"Navigation",
	"Karte",
	"Knoten",
	"Einstellungen",
	"Kompass",
	"Wetter"
];
function He(e) {
	if (e = String(e ?? ""), e.length === 6 && [...e].sort().join("") === "012345") e += "67";
	else if (e.length === 7 && [...e].sort().join("") === "0123456") e += "7";
	else if (e.length !== 8 || [...e].sort().join("") !== "01234567") return null;
	return e.replace("5", "") + "5";
}
var Ue = [5], We = {
	c: "Uhr (groß)",
	b: "Akku",
	r: "Akku-Laufzeit (ungefähr, ab 0.8.25)",
	v: "Verbrauch in %/h (ab 0.8.25)",
	t: "Ziel und Entfernung",
	g: "GPS-Status",
	s: "Letztes Signal",
	k: "Knoten online (Anzahl mit K)",
	n: "Ungelesene Nachrichten",
	m: "Funkmodus",
	p: "Position (Koordinaten)",
	l: "Letzte Position (unten mittig, ab 0.8.25)",
	d: "Datum (ab 0.8.25)",
	h: "Höhe (ab 0.8.25)",
	w: "Verbindung WLAN/Bluetooth (ab 0.8.25)",
	a: "Energieprofil (ab 0.8.25)",
	u: "Update verfügbar (nur wenn es eins gibt, ab 0.8.25)"
}, Ge = "cbtgsknmpe", Ke = {
	f: "Funkmodus",
	l: "Licht",
	t: "Töne",
	b: "Bluetooth",
	w: "WLAN",
	p: "Energieprofil",
	a: "Akku und Laufzeit",
	g: "GPS-Status",
	v: "Version",
	n: "Gerätename",
	u: "Update",
	h: "Hinweis „Lang drücken öffnet das Menü“"
}, qe = "fltbwh", Je = {
	t: "→ WP03 1,2 km",
	b: "Akku 87%",
	r: "Reicht noch ~31 h",
	v: "Verbrauch 2,8 %/h",
	g: "GPS: Fix, 9 Sat.",
	s: "Signal: -92 dBm (vor 2m)",
	k: "Knoten online: 4",
	n: "Ungelesen: 2",
	m: "Funk: Meshtastic",
	p: "52.3906 N  13.0645 O",
	d: "Sa 05.12.2026",
	h: "Höhe: 42 m",
	w: "WLAN: Zuhause",
	a: "Energie: Tour",
	u: "Update 0.8.26 verfügbar"
}, Ye = {
	f: "Funk: Meshtastic",
	l: "Licht: immer",
	t: "Töne: aus",
	b: "Bluetooth: an",
	w: "WLAN: aus",
	p: "Energie: Tour",
	a: "Akku 87 %, ~31 h",
	g: "GPS: Fix, 9 Sat.",
	v: "ThinkKira 0.8.25",
	n: "ThinkKira 1a2b",
	u: "Kein Update"
}, Xe = {
	n: "Seitenname",
	f: "Schriftzug „ThinkKira“",
	c: "Uhrzeit (sobald gestellt)",
	B: "Akku-Symbol (Strich = USB angeschlossen)",
	b: "Akku in %",
	g: "GPS-Symbol (voll = Position, hohl = sucht, GPS aus = kein Symbol)",
	w: "WLAN-Symbol (nur wenn verbunden)",
	l: "Bluetooth-Symbol (nur wenn verbunden)",
	m: "Ungelesene Nachrichten (Brief, nur wenn ungelesen)",
	k: "Knoten online",
	r: "Funkmodus (M = Meshtastic, K = Kira-Funk)",
	v: "Live-Standort (Punkt im Ring, nur wenn an, ab 0.8.7)"
}, Ze = "n|mgwlvcB", Qe = (e) => !e || e === "n" || e === "n|mgwlcB" ? Ze : e, $e = 15, et = (e) => {
	let [t, n = ""] = (e ?? "n|mgwlvcB").split("|");
	return [t, n];
};
function tt(e) {
	return typeof e != "string" || e.length > $e || e.split("|").length > 2 || [...e.replace("|", "")].some((e) => !Xe[e]) ? "Die Statuszeile ist ungültig." : null;
}
var nt = 169, x = {
	order: "01263475",
	pages: 237,
	start: "cbrgl",
	setp: qe,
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
	keys: Ce,
	bar: Ze,
	menus: ye(he),
	tips: [],
	saver: {
		timeout: 0,
		style: 0,
		refresh: 0,
		text: "",
		image: "",
		logo: 1
	}
}, rt = [
	"aus",
	"nach 1 min",
	"nach 5 min",
	"nach 15 min",
	"nach 30 min"
], it = [
	"Uhr (groß, mit Datum)",
	"Logo",
	"Logo + Uhr",
	"Logo + Uhr + Datum",
	"Logo + Name + Akku",
	"Eigenes Bild",
	"Eigenes Bild + Uhr",
	"Infos (Uhr, Akku, Nachrichten, GPS, Wecker)",
	"Eigener Text"
], at = (e) => e.style === 1 ? 1 + ((e.logo ?? 1) & 3) : e.style === 0 ? 0 : Math.min(8, e.style + 3), ot = (e, t) => {
	t >= 1 && t <= 4 ? (e.style = 1, e.logo = (e.logo ?? 1) & 16 | t - 1) : e.style = t === 0 ? 0 : t - 3;
}, st = [
	"aus (nie blinken)",
	"selten (alle 30 Bildwechsel)",
	"normal (alle 10)",
	"oft (alle 5)"
], ct = 5e3, lt = (e) => ({
	timeout: Math.min(4, Math.max(0, +e?.timeout || 0)),
	style: Math.min(5, Math.max(0, +e?.style || 0)),
	refresh: Math.min(3, Math.max(0, e?.refresh === void 0 ? 0 : +e.refresh || 0)),
	text: String(e?.text ?? "").replace(/[|\n\r]/g, " ").slice(0, 63),
	image: typeof e?.image == "string" ? e.image : "",
	logo: (+e?.logo || +(e?.logo === void 0)) & 19
}), ut = (e, t = !1) => `ss|${e.timeout}|${e.style}|${e.refresh}|${e.text}` + (t ? "" : `|${e.logo ?? 1}`);
function dt(e) {
	if (!e) return ["six"];
	let t = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), n = ["sib"];
	for (let e = 0; e < t.length; e += 120) n.push(`sid|${e}|${btoa(String.fromCharCode(...t.subarray(e, e + 120)))}`);
	return n.push("sie"), n;
}
function ft(e, { invert: t = !1, contrast: n = 0, fit: r = "cover" } = {}) {
	let i = document.createElement("canvas");
	i.width = i.height = 200;
	let a = i.getContext("2d");
	a.fillStyle = "#fff", a.fillRect(0, 0, 200, 200);
	let o = (r === "cover" ? Math.max : Math.min)(200 / e.width, 200 / e.height), s = e.width * o, c = e.height * o;
	a.drawImage(e, (200 - s) / 2, (200 - c) / 2, s, c);
	let l = a.getImageData(0, 0, 200, 200).data, u = /* @__PURE__ */ new Float32Array(4e4), d = 259 * (n + 255) / (255 * (259 - n));
	for (let e = 0; e < u.length; e++) {
		let n = .299 * l[e * 4] + .587 * l[e * 4 + 1] + .114 * l[e * 4 + 2];
		n = d * (n - 128) + 128, u[e] = t ? 255 - n : n;
	}
	let f = new Uint8Array(ct);
	for (let e = 0; e < 200; e++) for (let t = 0; t < 200; t++) {
		let n = e * 200 + t, r = u[n], i = r < 128, a = r - (i ? 0 : 255);
		i && (f[e * 25 + (t >> 3)] |= 128 >> (t & 7)), t + 1 < 200 && (u[n + 1] += a * 7 / 16), e + 1 < 200 && (t > 0 && (u[n + 200 - 1] += a * 3 / 16), u[n + 200] += a * 5 / 16, t + 1 < 200 && (u[n + 200 + 1] += a / 16));
	}
	return btoa(String.fromCharCode(...f));
}
function pt(e, t) {
	let n = e.getContext("2d");
	if (n.fillStyle = "#fff", n.fillRect(0, 0, e.width, e.height), !t) return;
	let r = Uint8Array.from(atob(t), (e) => e.charCodeAt(0)), i = e.width / 200;
	n.fillStyle = "#000";
	for (let e = 0; e < 200; e++) for (let t = 0; t < 200; t++) r[e * 25 + (t >> 3)] & 128 >> (t & 7) && n.fillRect(t * i, e * i, i, i);
}
var mt = 2e3, ht = (e) => ({
	title: String(e?.title ?? "").replace(/[\r\n]/g, " ").trim(),
	text: String(e?.text ?? "").replace(/\r/g, "").trim()
});
function gt(e) {
	return e.map((e) => "T" + e.title + "\n" + (e.text ? e.text.split("\n").map((e) => "L" + e + "\n").join("") : "")).join("");
}
function _t(e) {
	let t = [];
	for (let n of e.split("\n")) n[0] === "T" ? t.push({
		title: n.slice(1),
		text: ""
	}) : n[0] === "L" && t.length && (t.at(-1).text += (t.at(-1).text ? "\n" : "") + n.slice(1));
	return t;
}
function vt(e) {
	if (!Array.isArray(e)) return "Die Tipps sind ungültig.";
	if (e.length > 8) return "Höchstens 8 Tipps.";
	for (let [t, n] of e.entries()) {
		if (!n.title) return `Tipp ${t + 1} braucht eine Überschrift.`;
		if (n.title.length > 40) return `Die Überschrift von Tipp ${t + 1} ist zu lang (höchstens 40 Zeichen).`;
		if (n.text.length > 300) return `Der Text von Tipp ${t + 1} ist zu lang (höchstens 300 Zeichen).`;
	}
	return new TextEncoder().encode(gt(e)).length > mt ? "Die Tipps sind zusammen zu lang. Bitte kürzen." : null;
}
function yt(e) {
	let t = gt(e.map(ht)), n = ["tb"];
	for (let e = 0; e < t.length; e += 70) n.push("tl|" + t.slice(e, e + 70));
	return n.push("te"), n;
}
function bt(e) {
	let [t, n, r, i, a] = e, o = e.length > 5 ? e.slice(5).join("|") : void 0, s = String(t ?? "").length;
	return {
		order: He(t) ?? x.order,
		pages: n & 255 | (s === 6 ? 64 : 0) | (s < 8 ? 128 : 0),
		start: String(r ?? "").split("/")[0],
		setp: String(r ?? "").includes("/") ? String(r).split("/")[1] : qe,
		replies: (i ?? "").split(";").filter(Boolean),
		keys: Ee(a || "nmphosxx"),
		bar: Qe(o)
	};
}
function xt(e, t = !1, n = t, r = n, i = r, a = i) {
	let o = t ? e.order.replace("6", "") : e.order;
	a && (o = o.replace("7", ""));
	let s = i ? [...e.start].filter((e) => Ge.includes(e)).join("") : e.start + "/" + (e.setp ?? "fltbwh"), c = (t ? e.pages & 63 : a ? e.pages & 127 : e.pages & 255) | 32;
	return [
		"ui",
		o,
		String(c),
		s,
		e.replies.join(";"),
		g(e.keys, n),
		r ? (e.bar ?? "n|mgwlvcB").replace("v", "") : e.bar ?? "n|mgwlvcB"
	].join("|");
}
var St = (e, t) => e ? 6 : t ? 7 : 8;
function Ct(e, t = !1, n = t) {
	let r = xe(e, St(t, n)), i = ["mb"];
	for (let e = 0; e < r.length; e += 200) i.push("ml|" + r.slice(e, e + 200));
	return i.push("me"), i;
}
var S = (e) => ({
	order: e.order,
	pages: e.pages,
	start: e.start === "cbgspt" ? x.start : e.start.replace(/e/g, ""),
	setp: e.setp ?? "fltbwh",
	replies: [...e.replies],
	keys: Ee(e.keys ?? "nmphosxx"),
	bar: e.bar ?? "n|mgwlvcB",
	menus: Se(e.menus ?? x.menus),
	tips: (e.tips ?? []).map((e) => ({
		title: e.title,
		text: e.text
	})),
	saver: lt(e.saver ?? x.saver)
});
function wt(e) {
	let t = S(e);
	return {
		format: "thinkkira-design",
		version: 6,
		order: t.order,
		pages: t.pages,
		start: t.start,
		setp: t.setp,
		replies: t.replies,
		keys: t.keys,
		bar: t.bar,
		menu: xe(t.menus).split("\n").filter(Boolean),
		tips: t.tips.map(ht),
		saver: t.saver
	};
}
function Tt(e, t = "thinkkira-design.json") {
	let n = JSON.stringify(wt(e), null, 2), r = h("a", {
		href: URL.createObjectURL(new Blob([n], { type: "application/json" })),
		download: t
	});
	r.click(), setTimeout(() => URL.revokeObjectURL(r.href), 1e3);
}
function Et(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		throw Error("Die Datei ist keine gültige Design-Datei (kein JSON).");
	}
	if (t?.format !== "thinkkira-design") throw Error("Das ist keine ThinkKira-Design-Datei.");
	let n = He(t.order);
	if (!n) throw Error("Die Seiten-Reihenfolge in der Datei ist ungültig.");
	let r = String(t.order).length, i = String(t.start ?? "").replace(/e/g, "");
	if (i.length > 20 || [...i].some((e) => !We[e])) throw Error("Die Startseiten-Bausteine in der Datei sind ungültig.");
	let a = t.setp === void 0 ? qe : String(t.setp);
	if (a.length > 12 || [...a].some((e) => !Ke[e])) throw Error("Die Bausteine der Einstellungsseite in der Datei sind ungültig.");
	let o = (Array.isArray(t.replies) ? t.replies : []).map((e) => String(e).replace(/[;|\n]/g, "").trim()).filter(Boolean);
	if (!o.length || o.join(";").length > nt) throw Error("Die Schnellantworten in der Datei fehlen oder sind zu lang.");
	let s = Ee(t.keys ?? "nmphosxx"), c = Oe(s);
	if (c) throw Error(c);
	let l = t.menu ? ye(Array.isArray(t.menu) ? t.menu.join("\n") : t.menu) : ye(he), u = Qe(t.bar), d = tt(u);
	if (d) throw Error(d);
	let f = Array.isArray(t.tips) ? t.tips.map(ht) : void 0;
	if (f) {
		let e = vt(f);
		if (e) throw Error(e);
	}
	let p = t.saver ? lt(t.saver) : void 0;
	if (p?.image && atob(p.image).length !== 5e3) throw Error("Das Bild des Bildschirmschoners in der Datei ist ungültig.");
	return {
		order: n,
		pages: t.pages & 255 | 32 | (r === 6 ? 64 : 0) | (r < 8 ? 128 : 0),
		start: i,
		setp: a,
		replies: o,
		keys: s,
		bar: u,
		menus: l,
		tips: f,
		saver: p
	};
}
function Dt(e = ".json,application/json") {
	return new Promise((t) => {
		let n = h("input", {
			type: "file",
			accept: e
		});
		n.addEventListener("change", () => t(n.files[0] ?? null)), n.click();
	});
}
function Ot(e) {
	return e.replies = e.replies.map((e) => e.trim()).filter(Boolean), e.replies.length ? e.replies.join(";").length > nt ? "Die Schnellantworten sind zusammen zu lang. Bitte kürzen." : Oe(e.keys) || tt(e.bar ?? "n|mgwlvcB") || (e.menus[5].length ? e.menus.some((e) => e.some((e) => e.sub && !e.sub.length)) ? "Ein Untermenü ist leer. Bitte Einträge hinzufügen oder es löschen." : xe(e.menus).length > 3e3 ? "Die Menüs sind zu groß. Bitte Einträge entfernen." : (e.tips = (e.tips ?? []).map(ht), vt(e.tips)) : "Das Menü der Einstellungen darf nicht leer sein.") : "Mindestens eine Schnellantwort wird gebraucht.";
}
var C = (e, t, n) => {
	let r = t + n;
	if (r < 0 || r >= e.length) return e;
	let i = [...e];
	return [i[t], i[r]] = [i[r], i[t]], i;
}, w = (e, t, n, r) => h("button", {
	type: "button",
	class: "btn btn-sm btn-outline-secondary",
	title: t,
	"aria-label": t,
	onclick: n,
	disabled: r ? "" : null
}, h("i", { class: "fas " + e }));
if (typeof document < "u" && !document.getElementById("tk-designer-css")) {
	let e = document.createElement("style");
	e.id = "tk-designer-css", e.textContent = "@media (min-width:992px){.tk-sticky{position:sticky;top:1rem}}", document.head.append(e);
}
var kt = (e, t, ...n) => h("div", { class: "card mb-3" }, h("div", { class: "card-header fw-bold" }, h("i", { class: "fas " + e + " me-1" }), t), h("div", { class: "card-body" }, ...n));
function At(e) {
	return e.sub ? e.label || "Untermenü" : e.label || me[e.action][1];
}
function jt(e, t, n, r) {
	let i = e.getContext("2d");
	if (!i.tkTr) {
		let e = i.fillText.bind(i), t = i.measureText.bind(i);
		i.fillText = (t, ...n) => e(oe(String(t)), ...n), i.measureText = (e) => t(oe(String(e))), i.tkTr = !0;
	}
	i.setTransform(2, 0, 0, 2, 0, 0), i.fillStyle = "#fff", i.fillRect(0, 0, 200, 200), i.fillStyle = "#000", i.strokeStyle = "#000", i.lineWidth = 1, i.textBaseline = "top";
	let a = +t.order[n];
	i.font = "9px sans-serif", Mt(i, t.bar ?? "n|mgwlvcB", a === 0 ? "ThinkKira" : Ve[a]), i.beginPath(), i.moveTo(0, 14.5), i.lineTo(200, 14.5), i.stroke();
	let o = 20;
	if (r) {
		let e = t.menus[a];
		i.font = "13px sans-serif", i.textBaseline = "middle", e.slice(0, 8).forEach((e, t) => {
			let n = 16 + t * 22;
			t === 0 && (i.fillRect(0, n, 200, 22), i.fillStyle = "#fff"), i.fillText(At(e) + (e.sub ? "  ›" : ""), 6, n + 11), i.fillStyle = "#000";
		}), e.length || i.fillText("(kein Menü)", 6, 30);
		return;
	}
	if (a === 0) for (let e of t.start) {
		if (o > 184) break;
		e === "l" ? (i.font = "10px sans-serif", i.textAlign = "center", i.fillText("52.39061 N  13.06452 O", 100, 160), i.fillText("Letzte Position: vor 3m", 100, 173), i.textAlign = "left") : e === "c" ? (i.font = "bold 34px sans-serif", i.textAlign = "center", i.fillText("12:34", 100, o), i.textAlign = "left", o += 42) : (i.font = "13px sans-serif", i.fillText(Je[e] ?? "", 4, o), o += 18);
	}
	else if (a === 5) for (let e of t.setp ?? "fltbwh") {
		if (o > 184) break;
		e === "h" ? (i.font = "10px sans-serif", i.fillText("Lang drücken öffnet das Menü.", 4, o + 2), o += 26) : (i.font = "13px sans-serif", i.fillText(Ye[e] ?? "", 4, o), o += 19);
	}
	else if (a === 7) {
		i.font = "bold 24px sans-serif", i.fillText("6°", 6, 20), i.font = "13px sans-serif", i.fillText("Bedeckt", 50, 22), i.font = "10px sans-serif", i.fillText("gefühlt 3°", 50, 38), [
			"Heute 2° bis 8°, Regen 60 %",
			"Wind 12 km/h, Böen 30 km/h, 81 %",
			"Sonne 08:12 – 16:01"
		].forEach((e, t) => i.fillText(e, 4, 56 + t * 12)), i.font = "13px sans-serif", i.textAlign = "center", i.fillText("Regen in 25 Min", 100, 96);
		for (let e = 0; e < 184; e++) {
			let t = e * 120 / 183, n = t < 25 ? 0 : t < 80 ? .5 + 2.5 * Math.sin((t - 25) / 55 * Math.PI) : 0;
			n >= .1 && i.fillRect(8 + e, 140 - Math.max(1, Math.round(Math.sqrt(Math.min(n, 8) / 8) * 26)), 1, Math.max(1, Math.round(Math.sqrt(Math.min(n, 8) / 8) * 26)));
		}
		i.fillRect(8, 140, 184, 1), i.font = "10px sans-serif", i.fillText("1 h", 100, 145), i.textAlign = "left", i.fillText("jetzt", 8, 145), i.textAlign = "right", i.fillText("2 h", 192, 145), i.textAlign = "center", i.fillText("Stand 15:42, Potsdam", 100, 170), i.textAlign = "left";
	} else if (a === 6) {
		i.beginPath(), i.arc(100, 92, 62, 0, Math.PI * 2), i.lineWidth = 2, i.stroke(), i.lineWidth = 1;
		for (let e = 0; e < 360; e += 15) {
			let t = (e - 30) * Math.PI / 180, n = e % 45 ? 5 : 10;
			i.beginPath(), i.moveTo(100 + 61 * Math.sin(t), 92 - 61 * Math.cos(t)), i.lineTo(100 + (62 - n) * Math.sin(t), 92 - (62 - n) * Math.cos(t)), i.stroke();
		}
		i.textAlign = "center", i.textBaseline = "middle", [
			"N",
			"O",
			"S",
			"W"
		].forEach((e, t) => {
			let n = (t * 90 - 30) * Math.PI / 180;
			i.font = t ? "12px sans-serif" : "bold 16px sans-serif", i.fillText(e, 100 + 42 * Math.sin(n), 92 - 42 * Math.cos(n));
		}), i.beginPath(), i.moveTo(93, 21), i.lineTo(107, 21), i.lineTo(100, 32), i.fill(), i.font = "bold 20px sans-serif", i.fillText("30°", 100, 86), i.font = "13px sans-serif", i.fillText("NO", 100, 106), i.font = "10px sans-serif", i.fillText("4,2 km/h  ·  Richtung aus GPS", 100, 168), i.textAlign = "left", i.textBaseline = "top";
	} else i.font = "13px sans-serif", i.textAlign = "center", i.fillText(Ve[a], 100, 90), i.font = "10px sans-serif", i.fillText("(Inhalt wie auf dem Gerät)", 100, 108), i.textAlign = "left";
	let s = [...t.order].map(Number).filter((e) => t.pages & 1 << e || Ue.includes(e)), c = 100 - (s.length - 1) * 12 / 2;
	for (let e of s) i.beginPath(), i.arc(c, 194, 3, 0, Math.PI * 2), e === a ? i.fill() : i.stroke(), c += 12;
}
function Mt(e, t, n) {
	let [r, i] = et(t), a = (t, r, i) => {
		let a = (e) => i ? r - e : r, o = (t) => {
			let n = e.measureText(t).width;
			return e.fillText(t, a(n), 3), n;
		};
		switch (t) {
			case "n": return o(n);
			case "f": return o("ThinkKira");
			case "c": return o("12:34");
			case "b": return o("87%");
			case "k": return o("4K");
			case "r": return o("M");
			case "v": {
				let t = a(9);
				return e.beginPath(), e.arc(t + 4.5, 7, 4, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(t + 4.5, 7, 2, 0, Math.PI * 2), e.fill(), 9;
			}
			case "B": {
				let t = a(16);
				return e.strokeRect(t + .5, 3.5, 13, 7), e.fillRect(t + 14, 5.5, 2, 3), e.fillRect(t + 2, 5.5, 9, 4), 16;
			}
			case "g": {
				let t = a(7);
				return e.beginPath(), e.arc(t + 3.5, 5.5, 3, 0, Math.PI * 2), e.fill(), e.beginPath(), e.moveTo(t + .5, 7), e.lineTo(t + 6.5, 7), e.lineTo(t + 3.5, 12.5), e.fill(), 7;
			}
			case "w": {
				let t = a(10);
				for (let n = 0; n < 3; n++) e.fillRect(t + n * 4, 12 - (4 + 3 * n), 2, 4 + 3 * n);
				return 10;
			}
			case "l": {
				let t = a(7), n = t + 3.5;
				return e.beginPath(), e.moveTo(n, 2), e.lineTo(n, 12), e.lineTo(n + 3, 9), e.lineTo(t, 5), e.moveTo(n, 2), e.lineTo(n + 3, 5), e.lineTo(t, 9), e.stroke(), 7;
			}
			case "m": {
				let t = a(12 + e.measureText("2").width);
				return e.strokeRect(t + .5, 3.5, 9, 7), e.beginPath(), e.moveTo(t + .5, 3.5), e.lineTo(t + 5, 7), e.lineTo(t + 9.5, 3.5), e.stroke(), e.fillText("2", t + 12, 3), 12 + e.measureText("2").width;
			}
		}
		return 0;
	}, o = 2;
	for (let e of r) o += a(e, o, !1) + 4;
	let s = 198;
	for (let e of [...i].reverse()) s -= a(e, s, !0) + 4;
}
var Nt = {
	invert: !1,
	contrast: 0,
	fit: "cover"
}, Pt = null;
function Ft(e) {
	let { d: t, changed: n, hint: r } = e, i = { uiPreview: e.preview }, a = [...t.order].map((r, a) => {
		let o = +r, s = Ue.includes(o), c = h("input", {
			type: "checkbox",
			class: "form-check-input",
			role: "switch",
			id: "tk-pg" + o
		});
		return c.checked = s || !!(t.pages & 1 << o), c.disabled = s, c.addEventListener("change", () => {
			t.pages ^= 1 << o, n();
		}), h("li", { class: "list-group-item d-flex align-items-center gap-2 py-1" + (a === i.uiPreview ? " active" : "") }, h("span", { class: "badge text-bg-secondary" }, String(a + 1)), h("div", { class: "form-check form-switch mb-0 flex-grow-1" }, c, h("label", {
			class: "form-check-label",
			for: "tk-pg" + o
		}, Ve[o] + " "), h("span", { class: "badge " + (s || t.pages & 1 << o ? "text-bg-success" : "text-bg-secondary") }, s ? "immer an" : t.pages & 1 << o ? "an" : "aus")), w("fa-eye", "Vorschau", () => e.setPreview(a)), w("fa-arrow-up", "Nach oben", () => {
			t.order = C([...t.order], a, -1).join(""), n();
		}, a === 0 || o === 5), w("fa-arrow-down", "Nach unten", () => {
			t.order = C([...t.order], a, 1).join(""), n();
		}, a >= t.order.length - 2 || o === 5));
	}), o = kt("fa-layer-group", "Seiten & Reihenfolge", r("Mit „Weiter“ blätterst du in dieser Reihenfolge, mit „Zurück“ rückwärts (Tasten siehe unten). Mit dem Schalter vor jeder Seite schaltest du sie an oder aus. Einstellungen bleiben immer ganz hinten."), h("ul", { class: "list-group mb-0" }, ...a)), s = (e, i, a, o, s, c) => {
		let l = t[e] ?? "", u = [...l].map((r, a) => h("li", { class: "list-group-item d-flex align-items-center gap-2 py-1" }, h("span", { class: "flex-grow-1" }, i[r]), w("fa-arrow-up", "Nach oben", () => {
			t[e] = C([...l], a, -1).join(""), n();
		}, a === 0), w("fa-arrow-down", "Nach unten", () => {
			t[e] = C([...l], a, 1).join(""), n();
		}, a === l.length - 1), w("fa-trash", "Entfernen", () => {
			t[e] = l.slice(0, a) + l.slice(a + 1), n();
		}))), d = Object.keys(i).filter((e) => !l.includes(e)), f = h("select", {
			class: "form-select form-select-sm",
			"aria-label": "Baustein hinzufügen"
		}, h("option", { value: "" }, "Baustein hinzufügen …"), ...d.map((e) => h("option", { value: e }, i[e])));
		return f.addEventListener("change", () => {
			f.value && (t[e] = l + f.value, n());
		}), kt(a, o, r(s), h("ul", { class: "list-group mb-2" }, ...u.length ? u : [h("li", { class: "list-group-item text-muted" }, "Keine Bausteine")]), d.length && l.length < c ? f : null);
	}, c = s("start", We, "fa-house", "Startseite", "Was auf der Startseite steht, von oben nach unten. „Letzte Position“ steht immer unten mittig. Was nicht mehr auf den Bildschirm passt, wird weggelassen.", 20), l = s("setp", Ke, "fa-sliders-h", "Einstellungsseite (ab 0.8.25)", "Was auf der Seite „Einstellungen“ steht, von oben nach unten. Das Menü (lang drücken) bleibt gleich.", 12), [u, d] = et(t.bar), f = (e, r) => {
		t.bar = e + "|" + r, n();
	}, p = (e) => {
		let t = e === 0 ? u : d, n = (t) => e === 0 ? f(t, d) : f(u, t);
		return [...t].map((r, i) => h("li", { class: "list-group-item d-flex align-items-center gap-2 py-1" }, h("span", { class: "flex-grow-1" }, Xe[r]), w("fa-arrow-up", "Nach vorne", () => n(C([...t], i, -1).join("")), i === 0), w("fa-arrow-down", "Nach hinten", () => n(C([...t], i, 1).join("")), i === t.length - 1), w("fa-exchange-alt", e === 0 ? "Nach rechts" : "Nach links", () => e === 0 ? f(u.slice(0, i) + u.slice(i + 1), r + d) : f(u + r, d.slice(0, i) + d.slice(i + 1))), w("fa-trash", "Entfernen", () => n(t.slice(0, i) + t.slice(i + 1)))));
	}, ee = Object.keys(Xe).filter((e) => !t.bar.includes(e)), te = h("select", {
		class: "form-select form-select-sm",
		"aria-label": "Statuszeile: hinzufügen"
	}, h("option", { value: "" }, "Hinzufügen (rechts) …"), ...ee.map((e) => h("option", { value: e }, Xe[e])));
	te.addEventListener("change", () => {
		te.value && f(u, d + te.value);
	});
	let ne = h("li", { class: "list-group-item text-muted py-1" }, "leer"), re = kt("fa-grip-lines", "Statuszeile oben", r("Steht auf jeder Seite ganz oben. WLAN- und Bluetooth-Symbol erscheinen nur, solange eine Verbindung besteht."), h("div", { class: "small fw-semibold mb-1" }, "Links"), h("ul", { class: "list-group mb-2" }, ...u ? p(0) : [ne.cloneNode(!0)]), h("div", { class: "small fw-semibold mb-1" }, "Rechts"), h("ul", { class: "list-group mb-2" }, ...d ? p(1) : [ne.cloneNode(!0)]), ee.length && t.bar.length < $e ? te : null, h("div", {}, w("fa-undo", "Standard", () => (t.bar = Ze, n())))), ie = () => t.replies.join(";").length, ae = h("div", { class: "form-text" }), oe = () => {
		let e = ie();
		ae.textContent = e + " von 169 Zeichen", ae.className = "form-text" + (e > nt ? " text-danger" : "");
	};
	oe();
	let se = t.replies.map((r, i) => {
		let a = h("input", {
			type: "text",
			class: "form-control form-control-sm",
			value: r,
			maxlength: "40",
			"aria-label": "Schnellantwort " + (i + 1)
		});
		return a.addEventListener("input", () => {
			t.replies[i] = a.value.replace(/[;|]/g, ""), e.typed?.(), oe();
		}), h("div", { class: "input-group input-group-sm mb-1" }, a, w("fa-arrow-up", "Nach oben", () => {
			t.replies = C(t.replies, i, -1), n();
		}, i === 0), w("fa-arrow-down", "Nach unten", () => {
			t.replies = C(t.replies, i, 1), n();
		}, i === t.replies.length - 1), w("fa-trash", "Löschen", () => {
			t.replies.splice(i, 1), n();
		}));
	}), ce = kt("fa-reply", "Schnellantworten", r("Erscheinen auf dem Gerät unter Nachrichten → Antworten. Zeichen ; und | sind nicht erlaubt."), ...se, ae, t.replies.length < 12 ? h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary mt-2",
		onclick: () => {
			t.replies.push("Neue Antwort"), n();
		}
	}, h("i", { class: "fas fa-plus me-1" }), "Antwort hinzufügen") : null), le = +t.order[i.uiPreview], ue = t.menus[le], de = (e, t, n) => {
		let r = h("select", {
			class: "form-select form-select-sm",
			"aria-label": n
		});
		for (let [e, [t]] of Object.entries(me)) r.append(h("option", { value: e }, t));
		return r.value = e, r.addEventListener("change", () => t(r.value)), r;
	}, fe = (t, n, r) => {
		let i = h("input", {
			type: "text",
			class: "form-control form-control-sm",
			value: t.label ?? "",
			placeholder: n,
			maxlength: "28",
			"aria-label": r
		});
		return i.addEventListener("input", () => {
			t.label = i.value.replace(/[|\n]/g, ""), e.typed?.();
		}), i;
	}, m = (e, t, r) => {
		let i = e[t], a = [
			w("fa-arrow-up", "Nach oben", () => {
				e.splice(t - 1, 0, ...e.splice(t, 1)), n();
			}, t === 0),
			w("fa-arrow-down", "Nach unten", () => {
				e.splice(t + 1, 0, ...e.splice(t, 1)), n();
			}, t === e.length - 1),
			w("fa-trash", "Löschen", () => {
				e.splice(t, 1), n();
			})
		];
		if (i.sub) return h("li", { class: "list-group-item py-2" }, h("div", { class: "input-group input-group-sm mb-2" }, h("span", { class: "input-group-text" }, h("i", { class: "fas fa-folder" })), fe(i, "Untermenü", "Name des Untermenüs"), ...a), h("ul", { class: "list-group ms-4" }, ...i.sub.map((e, t) => m(i.sub, t, 2))), pe(i.sub, 2));
		let o = me[i.action][1];
		return h("li", { class: "list-group-item py-1" }, h("div", { class: "input-group input-group-sm" }, fe(i, o === i.action ? me[i.action][0] : o + " (automatisch)", "Text des Eintrags"), de(i.action, (e) => {
			i.action = e, n();
		}, "Aktion"), ...a));
	};
	function pe(e, t) {
		let r = [h("button", {
			type: "button",
			class: "btn btn-sm btn-outline-secondary me-2 mt-1",
			onclick: () => {
				e.push({
					action: "pos.send",
					label: ""
				}), n();
			}
		}, h("i", { class: "fas fa-plus me-1" }), "Eintrag")];
		return t === 1 && r.push(h("button", {
			type: "button",
			class: "btn btn-sm btn-outline-secondary mt-1",
			onclick: () => {
				e.push({
					label: "Neues Untermenü",
					sub: [{
						action: "sys.info",
						label: ""
					}]
				}), n();
			}
		}, h("i", { class: "fas fa-folder-plus me-1" }), "Untermenü")), h("div", { class: t === 2 ? "ms-4" : "" }, ...r);
	}
	let ge = kt("fa-bars", "Menü der Seite „" + Ve[le] + "“", r("Gilt für die Seite in der Vorschau (Auge-Symbol links wählt die Seite). Leerer Text = Standardtext; Schalter zeigen dann automatisch ihren Zustand. Höchstens 2 Ebenen."), h("ul", { class: "list-group mb-2" }, ...ue.length ? ue.map((e, t) => m(ue, t, 1)) : [h("li", { class: "list-group-item text-muted" }, "Kein Menü – langes Drücken zeigt dann einen Hinweis")]), pe(ue, 1), h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary mt-1",
		title: "Menü dieser Seite auf den Standard zurücksetzen",
		onclick: () => {
			t.menus[le] = Se(ye(he))[le], n();
		}
	}, h("i", { class: "fas fa-undo me-1" }), "Standard für diese Seite"), ue.some((e) => e.action === "nav.goto") ? r("„Navigieren zu …“ ist eine feste Liste vom Gerät und lässt sich nicht bearbeiten. Für eine eigene Auswahl ein Untermenü anlegen und dort z. B. „Navigieren zu Wegpunkt …“, „… Knoten …“ und „Route …“ eintragen (ab 0.7.9), oder „Standard für diese Seite“ drücken.") : null), _e = we.map((e, r) => {
		let i = r === 4 || r === 5 ? De : Te, a = h("select", {
			class: "form-select form-select-sm",
			id: "tk-key" + r
		});
		for (let [e, t] of Object.entries(i)) a.append(h("option", { value: e }, t));
		return a.value = t.keys[r], a.addEventListener("change", () => {
			t.keys = t.keys.slice(0, r) + a.value + t.keys.slice(r + 1), n();
		}), h("div", { class: "row g-2 align-items-center mb-1" }, h("label", {
			class: "col-6 col-form-label col-form-label-sm",
			for: "tk-key" + r
		}, e), h("div", { class: "col-6" }, a));
	}), ve = Oe(t.keys), be = kt("fa-keyboard", "Tasten", r("Auf den Seiten und in den Menüs gleich: Weiter = nächste Seite bzw. nächster Eintrag, Zurück = vorige Seite bzw. eine Ebene zurück. Ist ein Doppelklick belegt, wartet das Gerät nach einem kurzen Druck einen Moment auf den zweiten (ab ThinkKira 0.7.4)."), ..._e, ve ? h("div", { class: "alert alert-danger py-1 px-2 mt-2 mb-0 small" }, ve) : null);
	t.tips ??= [];
	let xe = t.tips.map((r, i) => {
		let a = h("input", {
			type: "text",
			class: "form-control form-control-sm mb-1",
			value: r.title,
			maxlength: "40",
			placeholder: "Überschrift",
			"aria-label": `Tipp ${i + 1}: Überschrift`
		});
		a.addEventListener("input", () => {
			r.title = a.value.replace(/[\r\n]/g, " "), e.typed?.();
		});
		let o = h("textarea", {
			class: "form-control form-control-sm",
			rows: "3",
			maxlength: "300",
			placeholder: "Text (Zeilenumbrüche erlaubt)",
			"aria-label": `Tipp ${i + 1}: Text`
		});
		return o.value = r.text, o.addEventListener("input", () => {
			r.text = o.value, e.typed?.();
		}), h("li", { class: "list-group-item px-0" }, h("div", { class: "d-flex align-items-center gap-1 mb-1" }, h("span", { class: "badge text-bg-secondary me-auto" }, "Tipp " + (i + 1)), w("fa-arrow-up", "Nach oben", () => {
			t.tips = C(t.tips, i, -1), n();
		}, i === 0), w("fa-arrow-down", "Nach unten", () => {
			t.tips = C(t.tips, i, 1), n();
		}, i === t.tips.length - 1), w("fa-trash", "Löschen", () => {
			t.tips.splice(i, 1), n();
		})), a, o);
	}), Ce = kt("fa-lightbulb", "Tipps nach dem Start", r("Das Gerät zeigt diese Tipps nach jedem Start nacheinander an, weiter mit einer Taste. Ohne Tipps startet es direkt. Die Meshtastic-Tipps sind entfernt."), xe.length ? h("ul", { class: "list-group list-group-flush" }, ...xe) : h("div", { class: "small text-muted" }, "Keine Tipps angelegt."), t.tips.length < 8 ? h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary mt-2",
		onclick: () => {
			t.tips.push({
				title: "Neuer Tipp",
				text: ""
			}), n();
		}
	}, h("i", { class: "fas fa-plus me-1" }), "Tipp hinzufügen") : null), g = t.saver, Ee = (e, t, r, i, a) => {
		let o = h("select", {
			id: e,
			class: "form-select form-select-sm"
		}, ...r.map((e, t) => h("option", { value: String(t) }, e)));
		return o.value = String(i), o.addEventListener("change", () => {
			a(+o.value), n();
		}), h("div", { class: "mb-2" }, h("label", {
			class: "form-label small mb-1",
			for: e
		}, t), o);
	}, _ = h("input", {
		id: "tk-sv-text",
		type: "text",
		class: "form-control form-control-sm",
		maxlength: "63",
		value: g.text,
		placeholder: "z. B. Gehört Sven; Tel. 0170 …"
	});
	_.addEventListener("input", () => {
		g.text = _.value.replace(/[|\n\r]/g, " "), e.typed();
	});
	let ke = h("canvas", {
		width: "200",
		height: "200",
		class: "border rounded d-block mb-2",
		"aria-label": "Bild des Bildschirmschoners"
	});
	pt(ke, g.image);
	let v = Nt, y = async () => {
		let e = await Dt("image/*");
		if (!e) return;
		let t = new Image();
		t.src = URL.createObjectURL(e), await t.decode(), Pt = t, g.image = ft(t, v), g.removed = !1, n();
	}, Ae = () => {
		Pt && (g.image = ft(Pt, v), n());
	}, je = h("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-sv-inv"
	});
	je.checked = v.invert, je.addEventListener("change", () => {
		v.invert = je.checked, Ae();
	});
	let Me = h("input", {
		type: "range",
		class: "form-range",
		id: "tk-sv-con",
		min: "-120",
		max: "120",
		step: "10",
		value: String(v.contrast)
	});
	Me.addEventListener("change", () => {
		v.contrast = +Me.value, Ae();
	});
	let Ne = kt("fa-display", "Bildschirm & Bildschirmschoner", Ee("tk-sv-ref", "Volles Auffrischen (kurzes Schwarz-Weiß-Blinken gegen Schlieren)", st, g.refresh, (e) => g.refresh = e), Ee("tk-sv-to", "Bildschirmschoner", rt, g.timeout, (e) => g.timeout = e), Ee("tk-sv-st", "Was der Schoner zeigt", it, at(g), (e) => ot(g, e)), Ee("tk-sv-li", "Schoner hell oder dunkel", ["hell (schwarz auf weiß)", "dunkel (weiß auf schwarz)"], (g.logo ?? 1) & 16 ? 1 : 0, (e) => g.logo = (g.logo ?? 1) & 3 | (e ? 16 : 0)), r("E-Paper leuchtet nicht selbst und lässt sich nicht dimmen; „dunkel“ zeigt den Schoner mit schwarzem Hintergrund. Das Bild bleibt auch ohne Strom stehen, der Schoner braucht also keinen Akku."), h("div", { class: "mb-2" }, h("label", {
		class: "form-label small mb-1",
		for: "tk-sv-text"
	}, "Eigener Text (für „Eigener Text“, ; = neue Zeile)"), _), h("div", { class: "small fw-bold mb-1" }, "Eigenes Bild (200 × 200, schwarz/weiß)"), ke, h("div", { class: "d-flex flex-wrap gap-2 align-items-center mb-1" }, h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: y
	}, h("i", { class: "fas fa-image me-1" }), g.image ? "Anderes Bild" : "Bild wählen"), g.image ? h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-danger",
		onclick: () => {
			g.image = "", g.removed = !0, Pt = null, n();
		}
	}, h("i", { class: "fas fa-trash me-1" }), "Bild entfernen") : null, h("div", { class: "form-check mb-0" }, je, h("label", {
		class: "form-check-label small",
		for: "tk-sv-inv"
	}, "Umkehren"))), Pt ? h("div", {}, h("label", {
		class: "form-label small mb-0",
		for: "tk-sv-con"
	}, "Kontrast"), Me) : null, r("Jede Taste beendet den Bildschirmschoner. Am Gerät: Einstellungen → Anzeige & Töne.")), Pe = [...t.order].map((e, t) => [t, +e]).filter(([, e]) => t.pages & 1 << e || Ue.includes(e)).map(([e]) => e), Fe = Math.max(0, Pe.indexOf(i.uiPreview)), Ie = h("canvas", {
		width: "400",
		height: "400",
		class: "border rounded d-block mx-auto mw-100",
		"aria-label": "Vorschau des Bildschirms"
	});
	jt(Ie, t, i.uiPreview, e.previewMenu);
	let b = (t) => e.setPreview(Pe[(Fe + t + Pe.length) % Pe.length]), Le = h("div", { class: "card mb-3 tk-sticky" }, h("div", { class: "card-header fw-bold" }, h("i", { class: "fas fa-display me-1" }), "Vorschau"), h("div", { class: "card-body" }, Ie, h("div", { class: "d-flex justify-content-center align-items-center gap-2 mt-3" }, w("fa-chevron-left", "Vorige Seite", () => b(-1)), h("span", { class: "text-muted small" }, Ve[+t.order[i.uiPreview]] + (Pe.includes(i.uiPreview) ? ` (${Fe + 1}/${Pe.length})` : " (aus)")), w("fa-chevron-right", "Nächste Seite", () => b(1))), h("div", {
		class: "btn-group btn-group-sm d-flex mt-2",
		role: "group"
	}, h("button", {
		type: "button",
		class: "btn " + (e.previewMenu ? "btn-outline-secondary" : "btn-secondary"),
		onclick: () => e.setPreviewMenu(!1)
	}, "Seite"), h("button", {
		type: "button",
		class: "btn " + (e.previewMenu ? "btn-secondary" : "btn-outline-secondary"),
		onclick: () => e.setPreviewMenu(!0)
	}, "Menü")), h("div", { class: "form-text text-center" }, e.previewMenu ? "Menü dieser Seite (lang drücken)." : "Beispieldaten. Schrift am Gerät kann leicht abweichen.")), e.actions?.length ? h("div", { class: "card-footer d-flex flex-wrap gap-2" }, ...e.actions) : null);
	return window.ThinkKiraHost ? Be([
		o,
		c,
		l,
		re,
		be,
		ge,
		ce,
		Ce,
		Ne
	], Le) : h("div", { class: "row g-3" }, h("div", { class: "col-lg-7" }, o, c, l, re, be, ge, ce, Ce, Ne), h("div", { class: "col-lg-5" }, Le));
}
// node_modules/@meshtastic/core/dist/chunk-DbKvDyjX.js
var It = Object.create, Lt = Object.defineProperty, Rt = Object.getOwnPropertyDescriptor, zt = Object.getOwnPropertyNames, Bt = Object.getPrototypeOf, Vt = Object.prototype.hasOwnProperty, T = (e, t) => function() {
	return t || (0, e[zt(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, Ht = (e) => {
	let t = {};
	for (var n in e) Lt(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, Ut = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = zt(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Vt.call(e, s) && s !== n && Lt(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Rt(t, s)) || r.enumerable
	});
	return e;
}, Wt = (e, t, n) => (n = e == null ? {} : It(Bt(e)), Ut(t || !e || !e.__esModule ? Lt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Gt = () => "browser", Kt = (e) => String(e), qt = (e) => typeof e == "string" ? e : e instanceof Error ? e.stack || e.message : (() => {
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
})(), Jt = (e, ...t) => t.map(qt).join(" "), Yt = { isNativeError: (e) => e instanceof Error }, Xt = [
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
typeof Int32Array < "u" && (Xt = new Int32Array(Xt));
var Zt = (e, t) => {
	let n = t === void 0 ? 65535 : ~~t;
	for (let t = 0; t < e.length; t++) n = (Xt[(n >> 8 ^ e[t]) & 255] ^ n << 8) & 65535;
	return n;
}, Qt = Object.defineProperty, E = (e) => {
	let t = {};
	for (var n in e) Qt(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
};
function $t(e) {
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
var en = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function tn(e) {
	return en.has(e) ? e + "$" : e;
}
function nn() {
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
function rn(e, t, n) {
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
var an = 4294967296;
function on(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= an && (i += r / an | 0, r %= an);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? dn(r, i) : un(r, i);
}
function sn(e, t) {
	let n = un(e, t), r = n.hi & 0x80000000;
	r && (n = dn(n.lo, n.hi));
	let i = cn(n.lo, n.hi);
	return r ? "-" + i : i;
}
function cn(e, t) {
	if ({lo: e, hi: t} = ln(e, t), t <= 2097151) return String(an * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + fn(o) + fn(a);
}
function ln(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function un(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function dn(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, un(e, t);
}
var fn = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function pn(e, t) {
	if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function mn() {
	let e = this.buf[this.pos++], t = e & 127;
	if (!(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
var D = /* @__PURE__ */ hn();
function hn() {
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
			return typeof e != "string" && (e = e.toString()), gn(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), _n(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), gn(e), on(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), _n(e), on(e);
		},
		dec(e, t) {
			return sn(e, t);
		},
		uDec(e, t) {
			return cn(e, t);
		}
	};
}
function gn(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function _n(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
var O;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(O ||= {});
function vn(e, t) {
	switch (e) {
		case O.STRING: return "";
		case O.BOOL: return !1;
		case O.DOUBLE:
		case O.FLOAT: return 0;
		case O.INT64:
		case O.UINT64:
		case O.SFIXED64:
		case O.FIXED64:
		case O.SINT64: return t ? "0" : D.zero;
		case O.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function yn(e, t) {
	switch (e) {
		case O.BOOL: return t === !1;
		case O.STRING: return t === "";
		case O.BYTES: return t instanceof Uint8Array && !t.byteLength;
		default: return t == 0;
	}
}
var bn = 2, xn = Symbol.for("reflect unsafe local");
function Sn(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function Cn(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != bn) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !yn(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function wn(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function Tn(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function En(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function Dn(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != bn) delete e[n];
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
		case "scalar": e[n] = vn(t.scalar, t.longAsString);
	}
}
function On(e) {
	for (let t of e.field) wn(t, "jsonName") || (t.jsonName = $t(t.name));
	e.nestedType.forEach(On);
}
function kn(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function An(e, t) {
	switch (e) {
		case O.STRING: return t;
		case O.BYTES: {
			let n = jn(t);
			if (n === !1) throw Error(`cannot parse ${O[e]} default value: ${t}`);
			return n;
		}
		case O.INT64:
		case O.SFIXED64:
		case O.SINT64: return D.parse(t);
		case O.UINT64:
		case O.FIXED64: return D.uParse(t);
		case O.DOUBLE:
		case O.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case O.BOOL: return t === "true";
		case O.INT32:
		case O.UINT32:
		case O.SINT32:
		case O.FIXED32:
		case O.SFIXED32: return parseInt(t, 10);
	}
}
function jn(e) {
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
				let i = D.uEnc(e + r), a = /* @__PURE__ */ new Uint8Array(8), o = new DataView(a.buffer);
				o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
				break;
			}
		}
	} else t.push(n.c.charCodeAt(0));
	return new Uint8Array(t);
}
function* Mn(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* Mn(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* Mn(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
function Nn(...e) {
	let t = Pn();
	if (!e.length) return t;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let n of e[0].file) $n(n, t);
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
		for (let e of [n, ...a(n)].reverse()) $n(e, t);
	} else for (let n of e) for (let e of n.files) t.addFile(e);
	return t;
}
function Pn() {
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
			if (n.set(e.proto.name, e), !t) for (let t of Mn(e)) this.add(t);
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
var Fn = 998, In = 999, Ln = 9, Rn = 10, zn = 11, Bn = 12, Vn = 14, Hn = 3, Un = 2, Wn = 1, Gn = 0, Kn = 1, qn = 2, Jn = 3, Yn = 1, Xn = 2, Zn = 1, Qn = {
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
function $n(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: cr(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: lr(e, t),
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
			k(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) nr(r, n, void 0, t);
	for (let r of e.messageType) rr(r, n, void 0, t, i);
	for (let r of e.service) ir(r, n, t);
	er(n, t);
	for (let e of r.values()) tr(e, t, i);
	for (let e of n.messages) tr(e, t, i), er(e, t);
	t.addFile(n, !0);
}
function er(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = sr(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = sr(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) er(n, t);
	}
}
function tr(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => or(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = mr(a, r), s = sr(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) tr(r, t, n);
}
function nr(e, t, n, r) {
	let i = ur(e.name, e.value), a = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: fr(e, n, t),
		value: {},
		values: [],
		sharedPrefix: i,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	a.open = vr(a), r.add(a);
	for (let t of e.value) {
		let e = t.name;
		a.values.push(a.value[t.number] = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: a,
			name: e,
			localName: tn(i == null ? e : e.substring(i.length)),
			number: t.number,
			toString() {
				return `enum value ${a.typeName}.${e}`;
			}
		});
	}
	(n?.nestedEnums ?? t.enums).push(a);
}
function rr(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: fr(e, n, t),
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
	for (let n of e.enumType) nr(n, t, a, r);
	for (let n of e.nestedType) rr(n, t, a, r, i);
}
function ir(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: fr(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = ar(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function ar(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(pr(e.inputType)), a = n.getMessage(pr(e.outputType));
	k(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), k(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: tn(o.length ? tn(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? Gn,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function or(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: tn($t(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function sr(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: hr(e, r, a, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	};
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = fr(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, o.toString = () => `extension ${a}`;
		let s = n.getMessage(pr(e.extendee));
		k(s, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = s;
	} else {
		let n = t;
		k(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? $t(e.name) : tn($t(e.name)), o.jsonName = e.jsonName, o.toString = () => `field ${n.typeName}.${e.name}`;
	}
	let s = e.label, c = e.type, l = e.options?.jstype;
	if (s === Hn) {
		let r = c == zn ? i?.get(pr(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = _r(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", c) {
			case zn:
			case Rn:
				o.listKind = "message", o.message = n.getMessage(pr(e.typeName)), k(o.message), o.delimitedEncoding = yr(e, t);
				break;
			case Vn:
				o.listKind = "enum", o.enum = n.getEnum(pr(e.typeName)), k(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = c, o.longAsString = l == Wn;
		}
		return o.packed = gr(e, t), o;
	}
	switch (c) {
		case zn:
		case Rn:
			o.fieldKind = "message", o.message = n.getMessage(pr(e.typeName)), k(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = yr(e, t), o.getDefaultValue = () => void 0;
			break;
		case Vn: {
			let t = n.getEnum(pr(e.typeName));
			k(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(pr(e.typeName)), o.getDefaultValue = () => wn(e, "defaultValue") ? kn(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = c, o.longAsString = l == Wn, o.getDefaultValue = () => wn(e, "defaultValue") ? An(c, e.defaultValue) : void 0;
	}
	return o;
}
function cr(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return Fn;
		case "proto3": return In;
		case "editions":
			if (e.edition in Qn) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function lr(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function ur(e, t) {
	let n = dr(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function dr(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function fr(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function pr(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function mr(e, t) {
	if (!wn(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return k(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function hr(e, t, n, r) {
	if (e.label == Un) return Jn;
	if (e.label == Hn) return qn;
	if (t || e.proto3Optional || n) return Kn;
	let i = br("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == qn && (e.type == zn || e.type == Rn) ? Kn : i;
}
function gr(e, t) {
	if (e.label != Hn) return !1;
	switch (e.type) {
		case Ln:
		case Bn:
		case Rn:
		case zn: return !1;
	}
	let n = e.options;
	return n && wn(n, "packed") ? n.packed : Yn == br("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function _r(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return k(t && t.fieldKind == "scalar" && t.scalar != O.BYTES && t.scalar != O.FLOAT && t.scalar != O.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function vr(e) {
	return Zn == br("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function yr(e, t) {
	return e.type == Rn || Xn == br("messageEncoding", {
		proto: e,
		parent: t
	});
}
function br(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return br(e, t.parent ?? t.file);
		let n = Qn[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return br(e, t.parent);
}
function k(e, t) {
	if (!e) throw Error(t);
}
function xr(e) {
	let t = Sr(e);
	return t.messageType.forEach(On), Nn(t, () => void 0).getFile(t.name);
}
function Sr(e) {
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
		messageType: e.messageType.map(Cr),
		enumType: e.enumType.map(Er)
	}));
}
function Cr(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(wr) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(Cr) ?? [],
		enumType: e.enumType?.map(Er) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function wr(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? Tr(e.options) : void 0 }));
}
function Tr(e) {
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
function Er(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
function Dr(e) {
	let t = Mr(), n = e.length * 3 / 4;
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
var Or, kr, Ar;
function jr(e) {
	return Or || (Or = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), kr = Or.slice(0, -2).concat("-", "_")), e == "url" ? kr : Or;
}
function Mr() {
	if (!Ar) {
		Ar = [];
		let e = jr("std");
		for (let t = 0; t < e.length; t++) Ar[e[t].charCodeAt(0)] = t;
		Ar[45] = e.indexOf("+"), Ar[95] = e.indexOf("/");
	}
	return Ar;
}
function Nr(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
var Pr = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function Fr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ir(e, t) {
	if (Fr(e) && xn in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function Lr(e, t) {
	if (Fr(e) && xn in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function Rr(e, t) {
	return Fr(e) && xn in e && "desc" in e && Fr(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
var zr = Symbol.for("@bufbuild/protobuf/text-encoding");
function Br() {
	if (globalThis[zr] == null) {
		let e = new globalThis.TextEncoder(), t = new globalThis.TextDecoder();
		globalThis[zr] = {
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
	return globalThis[zr];
}
var A;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(A ||= {});
var Vr = 34028234663852886e22, Hr = -34028234663852886e22, Ur = 0xffffffff, Wr = 0x7fffffff, Gr = -0x80000000, Kr = class {
	constructor(e = Br().encodeUtf8) {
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
		for (Yr(e); e > 127;) this.buf.push(e & 127 | 128), e >>>= 7;
		return this.buf.push(e), this;
	}
	int32(e) {
		return Jr(e), pn(e, this.buf), this;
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
		Xr(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
	}
	double(e) {
		let t = /* @__PURE__ */ new Uint8Array(8);
		return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
	}
	fixed32(e) {
		Yr(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
	}
	sfixed32(e) {
		Jr(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
	}
	sint32(e) {
		return Jr(e), e = (e << 1 ^ e >> 31) >>> 0, pn(e, this.buf), this;
	}
	sfixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = D.enc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	fixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = D.uEnc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	int64(e) {
		let t = D.enc(e);
		return rn(t.lo, t.hi, this.buf), this;
	}
	sint64(e) {
		let t = D.enc(e), n = t.hi >> 31;
		return rn(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
	}
	uint64(e) {
		let t = D.uEnc(e);
		return rn(t.lo, t.hi, this.buf), this;
	}
}, qr = class {
	constructor(e, t = Br().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64 = nn, this.uint32 = mn, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.uint32(), t = e >>> 3, n = e & 7;
		if (t <= 0 || n < 0 || n > 5) throw Error("illegal tag: field no " + t + " wire type " + n);
		return [t, n];
	}
	skip(e, t) {
		let n = this.pos;
		switch (e) {
			case A.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case A.Bit64: this.pos += 4;
			case A.Bit32:
				this.pos += 4;
				break;
			case A.LengthDelimited:
				let n = this.uint32();
				this.pos += n;
				break;
			case A.StartGroup:
				for (;;) {
					let [e, n] = this.tag();
					if (n === A.EndGroup) {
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
		return D.dec(...this.varint64());
	}
	uint64() {
		return D.uDec(...this.varint64());
	}
	sint64() {
		let [e, t] = this.varint64(), n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, D.dec(e, t);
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
		return D.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return D.dec(this.sfixed32(), this.sfixed32());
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
function Jr(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > Wr || e < Gr) throw Error("invalid int32: " + e);
}
function Yr(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > Ur || e < 0) throw Error("invalid uint32: " + e);
}
function Xr(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (Number.isFinite(e) && (e > Vr || e < Hr)) throw Error("invalid float32: " + e);
}
function Zr(e, t) {
	let n = e.fieldKind == "list" ? Ir(t, e) : e.fieldKind == "map" ? Lr(t, e) : ei(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${ai(e)}, got ${ri(t)}`;
			break;
		case "map":
			r = `expected ${oi(e)}, got ${ri(t)}`;
			break;
		default: r = ni(e, t, n);
	}
	return new Pr(e, r);
}
function Qr(e, t, n) {
	let r = ei(e, n);
	if (r !== !0) return new Pr(e, `list item #${t + 1}: ${ni(e, n, r)}`);
}
function $r(e, t, n) {
	let r = ti(t, e.mapKey);
	if (r !== !0) return new Pr(e, `invalid map key: ${ni({ scalar: e.mapKey }, t, r)}`);
	let i = ei(e, n);
	if (i !== !0) return new Pr(e, `map entry ${ri(t)}: ${ni(e, n, i)}`);
}
function ei(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? Rr(t, e.message) : e.enum.open ? Number.isInteger(t) : e.enum.values.some((e) => e.number === t) : ti(t, e.scalar);
}
function ti(e, t) {
	switch (t) {
		case O.DOUBLE: return typeof e == "number";
		case O.FLOAT: return typeof e == "number" ? Number.isNaN(e) || !Number.isFinite(e) ? !0 : e > Vr || e < Hr ? `${e.toFixed()} out of range` : !0 : !1;
		case O.INT32:
		case O.SFIXED32:
		case O.SINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > Wr || e < Gr ? `${e.toFixed()} out of range` : !0;
		case O.FIXED32:
		case O.UINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > Ur || e < 0 ? `${e.toFixed()} out of range` : !0;
		case O.BOOL: return typeof e == "boolean";
		case O.STRING: return typeof e == "string" ? Br().checkUtf8(e) || "invalid UTF8" : !1;
		case O.BYTES: return e instanceof Uint8Array;
		case O.INT64:
		case O.SFIXED64:
		case O.SINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return D.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		case O.FIXED64:
		case O.UINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return D.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
	}
}
function ni(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${ri(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${ii(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${si(e.scalar)}` + n;
}
function ri(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : Ir(e) ? ai(e.field()) : Lr(e) ? oi(e.field()) : Rr(e) ? ii(e.desc) : Nr(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function ii(e) {
	return `ReflectMessage (${e.typeName})`;
}
function ai(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${O[e.scalar]})`;
	}
}
function oi(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${O[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${O[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${O[e.mapKey]}, ${O[e.scalar]})`;
	}
}
function si(e) {
	switch (e) {
		case O.STRING: return "string";
		case O.BOOL: return "boolean";
		case O.INT64:
		case O.SINT64:
		case O.SFIXED64: return "bigint (int64)";
		case O.UINT64:
		case O.FIXED64: return "bigint (uint64)";
		case O.BYTES: return "Uint8Array";
		case O.DOUBLE: return "number (float64)";
		case O.FLOAT: return "number (float32)";
		case O.FIXED32:
		case O.UINT32: return "number (uint32)";
		case O.INT32:
		case O.SFIXED32:
		case O.SINT32: return "number (int32)";
	}
}
function ci(e) {
	return ui(e.$typeName);
}
function li(e) {
	let t = e.fields[0];
	return ui(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function ui(e) {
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
var di = 999, fi = 998, pi = 2;
function j(e, t) {
	if (Nr(t, e)) return t;
	let n = Ci(e);
	return t !== void 0 && mi(e, n, t), n;
}
function mi(e, t, n) {
	for (let r of e.members) {
		let e = n[r.localName];
		if (e == null) continue;
		let i;
		if (r.kind == "oneof") {
			let t = Sn(n, r);
			if (!t) continue;
			i = t, e = Tn(n, t);
		} else i = r;
		switch (i.fieldKind) {
			case "message":
				e = vi(i, e);
				break;
			case "scalar":
				e = hi(i, e);
				break;
			case "list":
				e = _i(i, e);
				break;
			case "map": e = gi(i, e);
		}
		En(t, i, e);
	}
	return t;
}
function hi(e, t) {
	return e.scalar == O.BYTES ? yi(t) : t;
}
function gi(e, t) {
	if (Fr(t)) {
		if (e.scalar == O.BYTES) return bi(t, yi);
		if (e.mapKind == "message") return bi(t, (t) => vi(e, t));
	}
	return t;
}
function _i(e, t) {
	if (Array.isArray(t)) {
		if (e.scalar == O.BYTES) return t.map(yi);
		if (e.listKind == "message") return t.map((t) => vi(e, t));
	}
	return t;
}
function vi(e, t) {
	if (e.fieldKind == "message" && !e.oneof && li(e.message)) return hi(e.message.fields[0], t);
	if (Fr(t)) {
		if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return t;
		if (!Nr(t, e.message)) return j(e.message, t);
	}
	return t;
}
function yi(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function bi(e, t) {
	let n = {};
	for (let r of Object.entries(e)) n[r[0]] = t(r[1]);
	return n;
}
var xi = Symbol(), Si = /* @__PURE__ */ new WeakMap();
function Ci(e) {
	let t;
	if (wi(e)) {
		let n = Si.get(e), r, i;
		if (n) ({prototype: r, members: i} = n);
		else {
			r = {}, i = /* @__PURE__ */ new Set();
			for (let t of e.members) t.kind != "oneof" && (t.fieldKind == "scalar" || t.fieldKind == "enum") && t.presence != pi && (i.add(t), r[t.localName] = Ti(t));
			Si.set(e, {
				prototype: r,
				members: i
			});
		}
		t = Object.create(r), t.$typeName = e.typeName;
		for (let n of e.members) i.has(n) || (n.kind != "field" || n.fieldKind != "message" && (n.fieldKind != "scalar" && n.fieldKind != "enum" || n.presence == pi)) && (t[n.localName] = Ti(n));
	} else {
		t = { $typeName: e.typeName };
		for (let n of e.members) (n.kind == "oneof" || n.presence == pi) && (t[n.localName] = Ti(n));
	}
	return t;
}
function wi(e) {
	switch (e.file.edition) {
		case di: return !1;
		case fi: return !0;
		default: return e.fields.some((e) => e.presence != pi && e.fieldKind != "message" && !e.oneof);
	}
}
function Ti(e) {
	if (e.kind == "oneof") return { case: void 0 };
	if (e.fieldKind == "list") return [];
	if (e.fieldKind == "map") return {};
	if (e.fieldKind == "message") return xi;
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? vn(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
function Ei(e, t, n = !0) {
	return new Di(e, t, n);
}
var Di = class {
	get sortedFields() {
		return this._sortedFields ??= this.desc.fields.concat().sort((e, t) => e.number - t.number);
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[xn] = t ?? j(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return Oi(this.message, e), Sn(this.message, e);
	}
	isSet(e) {
		return Oi(this.message, e), Cn(this.message, e);
	}
	clear(e) {
		Oi(this.message, e), Dn(this.message, e);
	}
	get(e) {
		Oi(this.message, e);
		let t = Tn(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[xn] === t || this.lists.set(e, n = new ki(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[xn] === t || this.maps.set(e, r = new Ai(e, t, this.check)), r;
			case "message": return Mi(e, t, this.check);
			case "scalar": return t === void 0 ? vn(e.scalar, !1) : zi(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (Oi(this.message, e), this.check) {
			let n = Zr(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? ji(e, t) : Lr(t) || Ir(t) ? t[xn] : Bi(e, t), En(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function Oi(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new Pr(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var ki = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[xn] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : Pi(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new Pr(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = Qr(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = Ni(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = Qr(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(Ni(this._field, e));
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
		for (let e of this._arr) yield Pi(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, Pi(this._field, this._arr[e], this.check)];
	}
}, Ai = class {
	constructor(e, t, n = !0) {
		this.obj = this[xn] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = $r(this._field, e, t);
			if (n) throw n;
		}
		return this.obj[Li(e)] = Fi(this._field, t), this;
	}
	delete(e) {
		let t = Li(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = this.obj[Li(e)];
		return t !== void 0 && (t = Ii(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, Li(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield Ri(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [Ri(e[0], this._field.mapKey), Ii(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield Ii(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function ji(e, t) {
	return Rr(t) ? ci(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? Hi(t.message) : t.message : t;
}
function Mi(e, t, n) {
	return t !== void 0 && (li(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: zi(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && Fr(t) && (t = Vi(t))), new Di(e.message, t, n);
}
function Ni(e, t) {
	return e.listKind == "message" ? ji(e, t) : Bi(e, t);
}
function Pi(e, t, n) {
	return e.listKind == "message" ? Mi(e, t, n) : zi(e, t);
}
function Fi(e, t) {
	return e.mapKind == "message" ? ji(e, t) : Bi(e, t);
}
function Ii(e, t, n) {
	return e.mapKind == "message" ? Mi(e, t, n) : t;
}
function Li(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function Ri(e, t) {
	switch (t) {
		case O.STRING: return e;
		case O.INT32:
		case O.FIXED32:
		case O.UINT32:
		case O.SFIXED32:
		case O.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case O.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case O.UINT64:
		case O.FIXED64:
			try {
				return D.uParse(e);
			} catch {}
			break;
		default: try {
			return D.parse(e);
		} catch {}
	}
	return e;
}
function zi(e, t) {
	switch (e.scalar) {
		case O.INT64:
		case O.SFIXED64:
		case O.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = D.parse(t));
			break;
		case O.FIXED64:
		case O.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = D.uParse(t));
	}
	return t;
}
function Bi(e, t) {
	switch (e.scalar) {
		case O.INT64:
		case O.SFIXED64:
		case O.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = D.parse(t));
			break;
		case O.FIXED64:
		case O.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = D.uParse(t));
	}
	return t;
}
function Vi(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (Fr(e)) for (let [n, r] of Object.entries(e)) t.fields[n] = Wi(r);
	return t;
}
function Hi(e) {
	let t = {};
	for (let [n, r] of Object.entries(e.fields)) t[n] = Ui(r);
	return t;
}
function Ui(e) {
	switch (e.kind.case) {
		case "structValue": return Hi(e.kind.value);
		case "listValue": return e.kind.value.values.map(Ui);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function Wi(e) {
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
			if (Array.isArray(e)) for (let t of e) n.values.push(Wi(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: Vi(e)
		};
	}
	return t;
}
var Gi = 3, Ki = { writeUnknownFields: !0 };
function qi(e) {
	return e ? Object.assign(Object.assign({}, Ki), e) : Ki;
}
function M(e, t, n) {
	return Ji(new Kr(), qi(n), Ei(e, t)).finish();
}
function Ji(e, t, n) {
	for (let r of n.sortedFields) if (n.isSet(r)) Yi(e, t, n, r);
	else if (r.presence == Gi) throw Error(`cannot encode ${r} to binary: required field not set`);
	if (t.writeUnknownFields) for (let { no: t, wireType: r, data: i } of n.getUnknown() ?? []) e.tag(t, r).raw(i);
	return e;
}
function Yi(e, t, n, r) {
	switch (r.fieldKind) {
		case "scalar":
		case "enum":
			Xi(e, n.desc.typeName, r.name, r.scalar ?? O.INT32, r.number, n.get(r));
			break;
		case "list":
			Qi(e, t, r, n.get(r));
			break;
		case "message":
			Zi(e, t, r, n.get(r));
			break;
		case "map": for (let [i, a] of n.get(r)) $i(e, t, r, i, a);
	}
}
function Xi(e, t, n, r, i, a) {
	ea(e.tag(i, ta(r)), t, n, r, a);
}
function Zi(e, t, n, r) {
	n.delimitedEncoding ? Ji(e.tag(n.number, A.StartGroup), t, r).tag(n.number, A.EndGroup) : Ji(e.tag(n.number, A.LengthDelimited).fork(), t, r).join();
}
function Qi(e, t, n, r) {
	if (n.listKind == "message") {
		for (let i of r) Zi(e, t, n, i);
		return;
	}
	let i = n.scalar ?? O.INT32;
	if (n.packed) {
		if (!r.size) return;
		e.tag(n.number, A.LengthDelimited).fork();
		for (let t of r) ea(e, n.parent.typeName, n.name, i, t);
		e.join();
	} else for (let t of r) Xi(e, n.parent.typeName, n.name, i, n.number, t);
}
function $i(e, t, n, r, i) {
	switch (e.tag(n.number, A.LengthDelimited).fork(), Xi(e, n.parent.typeName, n.name, n.mapKey, 1, r), n.mapKind) {
		case "scalar":
		case "enum":
			Xi(e, n.parent.typeName, n.name, n.scalar ?? O.INT32, 2, i);
			break;
		case "message": Ji(e.tag(2, A.LengthDelimited).fork(), t, i).join();
	}
	e.join();
}
function ea(e, t, n, r, i) {
	try {
		switch (r) {
			case O.STRING:
				e.string(i);
				break;
			case O.BOOL:
				e.bool(i);
				break;
			case O.DOUBLE:
				e.double(i);
				break;
			case O.FLOAT:
				e.float(i);
				break;
			case O.INT32:
				e.int32(i);
				break;
			case O.INT64:
				e.int64(i);
				break;
			case O.UINT64:
				e.uint64(i);
				break;
			case O.FIXED64:
				e.fixed64(i);
				break;
			case O.BYTES:
				e.bytes(i);
				break;
			case O.FIXED32:
				e.fixed32(i);
				break;
			case O.SFIXED32:
				e.sfixed32(i);
				break;
			case O.SFIXED64:
				e.sfixed64(i);
				break;
			case O.SINT64:
				e.sint64(i);
				break;
			case O.UINT32:
				e.uint32(i);
				break;
			case O.SINT32: e.sint32(i);
		}
	} catch (e) {
		throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
	}
}
function ta(e) {
	switch (e) {
		case O.BYTES:
		case O.STRING: return A.LengthDelimited;
		case O.DOUBLE:
		case O.FIXED64:
		case O.SFIXED64: return A.Bit64;
		case O.FIXED32:
		case O.SFIXED32:
		case O.FLOAT: return A.Bit32;
		default: return A.Varint;
	}
}
function na(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var ra = /* @__PURE__ */ na(/* @__PURE__ */ xr({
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
}), 1), ia;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})(ia ||= {});
var aa;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(aa ||= {});
var oa;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})(oa ||= {});
var sa;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(sa ||= {});
var ca;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(ca ||= {});
var la;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(la ||= {});
var ua;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(ua ||= {});
var da;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(da ||= {});
var fa;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(fa ||= {});
var pa;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(pa ||= {});
var ma;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(ma ||= {});
var ha;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(ha ||= {});
var ga;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(ga ||= {});
var _a;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(_a ||= {});
var va;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(va ||= {});
var ya;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(ya ||= {});
var ba;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY";
})(ba ||= {});
var xa;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(xa ||= {});
var Sa;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(Sa ||= {});
var Ca;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(Ca ||= {});
function N(e, t, ...n) {
	if (n.length == 0) return e.enums[t];
	let r = n.pop();
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]).nestedEnums[r];
}
var wa = { readUnknownFields: !0 };
function Ta(e) {
	return e ? Object.assign(Object.assign({}, wa), e) : wa;
}
function P(e, t, n) {
	let r = Ei(e, void 0, !1);
	return Ea(r, new qr(t), Ta(n), !1, t.byteLength), r.message;
}
function Ea(e, t, n, r, i) {
	let a = r ? t.len : t.pos + i, o, s, c = e.getUnknown() ?? [];
	for (; t.pos < a && ([o, s] = t.tag(), !(r && s == A.EndGroup));) {
		let r = e.findNumber(o);
		if (r) Da(e, t, r, s, n);
		else {
			let e = t.skip(s, o);
			n.readUnknownFields && c.push({
				no: o,
				wireType: s,
				data: e
			});
		}
	}
	if (r && (s != A.EndGroup || o !== i)) throw Error("invalid end group tag");
	c.length > 0 && e.setUnknown(c);
}
function Da(e, t, n, r, i) {
	switch (n.fieldKind) {
		case "scalar":
			e.set(n, ja(t, n.scalar));
			break;
		case "enum":
			let a = ja(t, O.INT32);
			if (n.enum.open) e.set(n, a);
			else if (n.enum.values.some((e) => e.number === a)) e.set(n, a);
			else if (i.readUnknownFields) {
				let t = [];
				pn(a, t);
				let i = e.getUnknown() ?? [];
				i.push({
					no: n.number,
					wireType: r,
					data: new Uint8Array(t)
				}), e.setUnknown(i);
			}
			break;
		case "message":
			e.set(n, Aa(t, i, n, e.get(n)));
			break;
		case "list":
			ka(t, r, e.get(n), i);
			break;
		case "map": Oa(t, e.get(n), i);
	}
}
function Oa(e, t, n) {
	let r = t.field(), i, a, o = e.uint32(), s = e.pos + o;
	for (; e.pos < s;) {
		let [t] = e.tag();
		switch (t) {
			case 1:
				i = ja(e, r.mapKey);
				break;
			case 2: switch (r.mapKind) {
				case "scalar":
					a = ja(e, r.scalar);
					break;
				case "enum":
					a = e.int32();
					break;
				case "message": a = Aa(e, n, r);
			}
		}
	}
	if (i === void 0 && (i = vn(r.mapKey, !1)), a === void 0) switch (r.mapKind) {
		case "scalar":
			a = vn(r.scalar, !1);
			break;
		case "enum":
			a = r.enum.values[0].number;
			break;
		case "message": a = Ei(r.message, void 0, !1);
	}
	t.set(i, a);
}
function ka(e, t, n, r) {
	let i = n.field();
	if (i.listKind === "message") {
		n.add(Aa(e, r, i));
		return;
	}
	let a = i.scalar ?? O.INT32;
	if (t != A.LengthDelimited || a == O.STRING || a == O.BYTES) {
		n.add(ja(e, a));
		return;
	}
	let o = e.uint32() + e.pos;
	for (; e.pos < o;) n.add(ja(e, a));
}
function Aa(e, t, n, r) {
	let i = n.delimitedEncoding, a = r ?? Ei(n.message, void 0, !1);
	return Ea(a, e, t, i, i ? n.number : e.uint32()), a;
}
function ja(e, t) {
	switch (t) {
		case O.STRING: return e.string();
		case O.BOOL: return e.bool();
		case O.DOUBLE: return e.double();
		case O.FLOAT: return e.float();
		case O.INT32: return e.int32();
		case O.INT64: return e.int64();
		case O.UINT64: return e.uint64();
		case O.FIXED64: return e.fixed64();
		case O.BYTES: return e.bytes();
		case O.FIXED32: return e.fixed32();
		case O.SFIXED32: return e.sfixed32();
		case O.SFIXED64: return e.sfixed64();
		case O.SINT64: return e.sint64();
		case O.UINT32: return e.uint32();
		case O.SINT32: return e.sint32();
	}
}
function F(e, t) {
	let n = P(ra, Dr(e));
	return n.messageType.forEach(On), n.dependency = t?.map((e) => e.proto.name) ?? [], Nn(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
function I(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
Ht({
	ATAK: () => Gc,
	Admin: () => W,
	AppOnly: () => Hc,
	CannedMessages: () => rl,
	Channel: () => Ma,
	ClientOnly: () => ul,
	Config: () => Ba,
	ConnectionStatus: () => ko,
	LocalOnly: () => ol,
	Mesh: () => H,
	ModuleConfig: () => Lo,
	Mqtt: () => pl,
	PaxCount: () => _l,
	Portnums: () => z,
	PowerMon: () => bl,
	RemoteHardware: () => Ol,
	Rtttl: () => Nl,
	StoreForward: () => Il,
	Telemetry: () => hs,
	Xmodem: () => V
});
var Ma = E({
	ChannelSchema: () => Ia,
	ChannelSettingsSchema: () => Pa,
	Channel_Role: () => La,
	Channel_RoleSchema: () => Ra,
	ModuleSettingsSchema: () => Fa,
	file_channel: () => Na
}), Na = /* @__PURE__ */ F("Cg1jaGFubmVsLnByb3RvEgptZXNodGFzdGljIrgBCg9DaGFubmVsU2V0dGluZ3MSFwoLY2hhbm5lbF9udW0YASABKA1CAhgBEgsKA3BzaxgCIAEoDBIMCgRuYW1lGAMgASgJEgoKAmlkGAQgASgHEhYKDnVwbGlua19lbmFibGVkGAUgASgIEhgKEGRvd25saW5rX2VuYWJsZWQYBiABKAgSMwoPbW9kdWxlX3NldHRpbmdzGAcgASgLMhoubWVzaHRhc3RpYy5Nb2R1bGVTZXR0aW5ncyJFCg5Nb2R1bGVTZXR0aW5ncxIaChJwb3NpdGlvbl9wcmVjaXNpb24YASABKA0SFwoPaXNfY2xpZW50X211dGVkGAIgASgIIqEBCgdDaGFubmVsEg0KBWluZGV4GAEgASgFEi0KCHNldHRpbmdzGAIgASgLMhsubWVzaHRhc3RpYy5DaGFubmVsU2V0dGluZ3MSJgoEcm9sZRgDIAEoDjIYLm1lc2h0YXN0aWMuQ2hhbm5lbC5Sb2xlIjAKBFJvbGUSDAoIRElTQUJMRUQQABILCgdQUklNQVJZEAESDQoJU0VDT05EQVJZEAJCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQ2hhbm5lbFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), Pa = /* @__PURE__ */ I(Na, 0), Fa = /* @__PURE__ */ I(Na, 1), Ia = /* @__PURE__ */ I(Na, 2), La = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.PRIMARY = 1] = "PRIMARY", e[e.SECONDARY = 2] = "SECONDARY", e;
}({}), Ra = /* @__PURE__ */ N(Na, 2, 0), za = /* @__PURE__ */ F("Cg9kZXZpY2VfdWkucHJvdG8SCm1lc2h0YXN0aWMivgMKDkRldmljZVVJQ29uZmlnEg8KB3ZlcnNpb24YASABKA0SGQoRc2NyZWVuX2JyaWdodG5lc3MYAiABKA0SFgoOc2NyZWVuX3RpbWVvdXQYAyABKA0SEwoLc2NyZWVuX2xvY2sYBCABKAgSFQoNc2V0dGluZ3NfbG9jaxgFIAEoCBIQCghwaW5fY29kZRgGIAEoDRIgCgV0aGVtZRgHIAEoDjIRLm1lc2h0YXN0aWMuVGhlbWUSFQoNYWxlcnRfZW5hYmxlZBgIIAEoCBIWCg5iYW5uZXJfZW5hYmxlZBgJIAEoCBIUCgxyaW5nX3RvbmVfaWQYCiABKA0SJgoIbGFuZ3VhZ2UYCyABKA4yFC5tZXNodGFzdGljLkxhbmd1YWdlEisKC25vZGVfZmlsdGVyGAwgASgLMhYubWVzaHRhc3RpYy5Ob2RlRmlsdGVyEjEKDm5vZGVfaGlnaGxpZ2h0GA0gASgLMhkubWVzaHRhc3RpYy5Ob2RlSGlnaGxpZ2h0EhgKEGNhbGlicmF0aW9uX2RhdGEYDiABKAwSIQoIbWFwX2RhdGEYDyABKAsyDy5tZXNodGFzdGljLk1hcCKnAQoKTm9kZUZpbHRlchIWCg51bmtub3duX3N3aXRjaBgBIAEoCBIWCg5vZmZsaW5lX3N3aXRjaBgCIAEoCBIZChFwdWJsaWNfa2V5X3N3aXRjaBgDIAEoCBIRCglob3BzX2F3YXkYBCABKAUSFwoPcG9zaXRpb25fc3dpdGNoGAUgASgIEhEKCW5vZGVfbmFtZRgGIAEoCRIPCgdjaGFubmVsGAcgASgFIn4KDU5vZGVIaWdobGlnaHQSEwoLY2hhdF9zd2l0Y2gYASABKAgSFwoPcG9zaXRpb25fc3dpdGNoGAIgASgIEhgKEHRlbGVtZXRyeV9zd2l0Y2gYAyABKAgSEgoKaWFxX3N3aXRjaBgEIAEoCBIRCglub2RlX25hbWUYBSABKAkiPQoIR2VvUG9pbnQSDAoEem9vbRgBIAEoBRIQCghsYXRpdHVkZRgCIAEoBRIRCglsb25naXR1ZGUYAyABKAUiTAoDTWFwEiIKBGhvbWUYASABKAsyFC5tZXNodGFzdGljLkdlb1BvaW50Eg0KBXN0eWxlGAIgASgJEhIKCmZvbGxvd19ncHMYAyABKAgqJQoFVGhlbWUSCAoEREFSSxAAEgkKBUxJR0hUEAESBwoDUkVEEAIqqQIKCExhbmd1YWdlEgsKB0VOR0xJU0gQABIKCgZGUkVOQ0gQARIKCgZHRVJNQU4QAhILCgdJVEFMSUFOEAMSDgoKUE9SVFVHVUVTRRAEEgsKB1NQQU5JU0gQBRILCgdTV0VESVNIEAYSCwoHRklOTklTSBAHEgoKBlBPTElTSBAIEgsKB1RVUktJU0gQCRILCgdTRVJCSUFOEAoSCwoHUlVTU0lBThALEgkKBURVVENIEAwSCQoFR1JFRUsQDRINCglOT1JXRUdJQU4QDhINCglTTE9WRU5JQU4QDxINCglVS1JBSU5JQU4QEBINCglCVUxHQVJJQU4QERIWChJTSU1QTElGSUVEX0NISU5FU0UQHhIXChNUUkFESVRJT05BTF9DSElORVNFEB9CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIORGV2aWNlVUlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Ba = E({
	ConfigSchema: () => Va,
	Config_BluetoothConfigSchema: () => wo,
	Config_BluetoothConfig_PairingMode: () => To,
	Config_BluetoothConfig_PairingModeSchema: () => Eo,
	Config_DeviceConfigSchema: () => Ha,
	Config_DeviceConfig_BuzzerMode: () => qa,
	Config_DeviceConfig_BuzzerModeSchema: () => Ja,
	Config_DeviceConfig_RebroadcastMode: () => Ga,
	Config_DeviceConfig_RebroadcastModeSchema: () => Ka,
	Config_DeviceConfig_Role: () => Ua,
	Config_DeviceConfig_RoleSchema: () => Wa,
	Config_DisplayConfigSchema: () => so,
	Config_DisplayConfig_CompassOrientation: () => _o,
	Config_DisplayConfig_CompassOrientationSchema: () => vo,
	Config_DisplayConfig_DisplayMode: () => ho,
	Config_DisplayConfig_DisplayModeSchema: () => go,
	Config_DisplayConfig_DisplayUnits: () => uo,
	Config_DisplayConfig_DisplayUnitsSchema: () => fo,
	Config_DisplayConfig_GpsCoordinateFormat: () => co,
	Config_DisplayConfig_GpsCoordinateFormatSchema: () => lo,
	Config_DisplayConfig_OledType: () => po,
	Config_DisplayConfig_OledTypeSchema: () => mo,
	Config_LoRaConfigSchema: () => yo,
	Config_LoRaConfig_ModemPreset: () => So,
	Config_LoRaConfig_ModemPresetSchema: () => Co,
	Config_LoRaConfig_RegionCode: () => bo,
	Config_LoRaConfig_RegionCodeSchema: () => xo,
	Config_NetworkConfigSchema: () => to,
	Config_NetworkConfig_AddressMode: () => ro,
	Config_NetworkConfig_AddressModeSchema: () => io,
	Config_NetworkConfig_IpV4ConfigSchema: () => no,
	Config_NetworkConfig_ProtocolFlags: () => ao,
	Config_NetworkConfig_ProtocolFlagsSchema: () => oo,
	Config_PositionConfigSchema: () => Ya,
	Config_PositionConfig_GpsMode: () => Qa,
	Config_PositionConfig_GpsModeSchema: () => $a,
	Config_PositionConfig_PositionFlags: () => Xa,
	Config_PositionConfig_PositionFlagsSchema: () => Za,
	Config_PowerConfigSchema: () => eo,
	Config_SecurityConfigSchema: () => Do,
	Config_SessionkeyConfigSchema: () => Oo,
	file_config: () => L
}), L = /* @__PURE__ */ F("Cgxjb25maWcucHJvdG8SCm1lc2h0YXN0aWMipigKBkNvbmZpZxIxCgZkZXZpY2UYASABKAsyHy5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWdIABI1Cghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnSAASLwoFcG93ZXIYAyABKAsyHi5tZXNodGFzdGljLkNvbmZpZy5Qb3dlckNvbmZpZ0gAEjMKB25ldHdvcmsYBCABKAsyIC5tZXNodGFzdGljLkNvbmZpZy5OZXR3b3JrQ29uZmlnSAASMwoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWdIABItCgRsb3JhGAYgASgLMh0ubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZ0gAEjcKCWJsdWV0b290aBgHIAEoCzIiLm1lc2h0YXN0aWMuQ29uZmlnLkJsdWV0b290aENvbmZpZ0gAEjUKCHNlY3VyaXR5GAggASgLMiEubWVzaHRhc3RpYy5Db25maWcuU2VjdXJpdHlDb25maWdIABI5CgpzZXNzaW9ua2V5GAkgASgLMiMubWVzaHRhc3RpYy5Db25maWcuU2Vzc2lvbmtleUNvbmZpZ0gAEi8KCWRldmljZV91aRgKIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABrMBgoMRGV2aWNlQ29uZmlnEjIKBHJvbGUYASABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRIaCg5zZXJpYWxfZW5hYmxlZBgCIAEoCEICGAESEwoLYnV0dG9uX2dwaW8YBCABKA0SEwoLYnV6emVyX2dwaW8YBSABKA0SSQoQcmVicm9hZGNhc3RfbW9kZRgGIAEoDjIvLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5SZWJyb2FkY2FzdE1vZGUSIAoYbm9kZV9pbmZvX2Jyb2FkY2FzdF9zZWNzGAcgASgNEiIKGmRvdWJsZV90YXBfYXNfYnV0dG9uX3ByZXNzGAggASgIEhYKCmlzX21hbmFnZWQYCSABKAhCAhgBEhwKFGRpc2FibGVfdHJpcGxlX2NsaWNrGAogASgIEg0KBXR6ZGVmGAsgASgJEh4KFmxlZF9oZWFydGJlYXRfZGlzYWJsZWQYDCABKAgSPwoLYnV6emVyX21vZGUYDSABKA4yKi5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuQnV6emVyTW9kZSK/AQoEUm9sZRIKCgZDTElFTlQQABIPCgtDTElFTlRfTVVURRABEgoKBlJPVVRFUhACEhUKDVJPVVRFUl9DTElFTlQQAxoCCAESDAoIUkVQRUFURVIQBBILCgdUUkFDS0VSEAUSCgoGU0VOU09SEAYSBwoDVEFLEAcSEQoNQ0xJRU5UX0hJRERFThAIEhIKDkxPU1RfQU5EX0ZPVU5EEAkSDwoLVEFLX1RSQUNLRVIQChIPCgtST1VURVJfTEFURRALInMKD1JlYnJvYWRjYXN0TW9kZRIHCgNBTEwQABIVChFBTExfU0tJUF9ERUNPRElORxABEg4KCkxPQ0FMX09OTFkQAhIOCgpLTk9XTl9PTkxZEAMSCAoETk9ORRAEEhYKEkNPUkVfUE9SVE5VTVNfT05MWRAFIlQKCkJ1enplck1vZGUSDwoLQUxMX0VOQUJMRUQQABIMCghESVNBQkxFRBABEhYKEk5PVElGSUNBVElPTlNfT05MWRACEg8KC1NZU1RFTV9PTkxZEAMakQUKDlBvc2l0aW9uQ29uZmlnEh8KF3Bvc2l0aW9uX2Jyb2FkY2FzdF9zZWNzGAEgASgNEigKIHBvc2l0aW9uX2Jyb2FkY2FzdF9zbWFydF9lbmFibGVkGAIgASgIEhYKDmZpeGVkX3Bvc2l0aW9uGAMgASgIEhcKC2dwc19lbmFibGVkGAQgASgIQgIYARIbChNncHNfdXBkYXRlX2ludGVydmFsGAUgASgNEhwKEGdwc19hdHRlbXB0X3RpbWUYBiABKA1CAhgBEhYKDnBvc2l0aW9uX2ZsYWdzGAcgASgNEg8KB3J4X2dwaW8YCCABKA0SDwoHdHhfZ3BpbxgJIAEoDRIoCiBicm9hZGNhc3Rfc21hcnRfbWluaW11bV9kaXN0YW5jZRgKIAEoDRItCiVicm9hZGNhc3Rfc21hcnRfbWluaW11bV9pbnRlcnZhbF9zZWNzGAsgASgNEhMKC2dwc19lbl9ncGlvGAwgASgNEjsKCGdwc19tb2RlGA0gASgOMikubWVzaHRhc3RpYy5Db25maWcuUG9zaXRpb25Db25maWcuR3BzTW9kZSKrAQoNUG9zaXRpb25GbGFncxIJCgVVTlNFVBAAEgwKCEFMVElUVURFEAESEAoMQUxUSVRVREVfTVNMEAISFgoSR0VPSURBTF9TRVBBUkFUSU9OEAQSBwoDRE9QEAgSCQoFSFZET1AQEBINCglTQVRJTlZJRVcQIBIKCgZTRVFfTk8QQBIOCglUSU1FU1RBTVAQgAESDAoHSEVBRElORxCAAhIKCgVTUEVFRBCABCI1CgdHcHNNb2RlEgwKCERJU0FCTEVEEAASCwoHRU5BQkxFRBABEg8KC05PVF9QUkVTRU5UEAIahAIKC1Bvd2VyQ29uZmlnEhcKD2lzX3Bvd2VyX3NhdmluZxgBIAEoCBImCh5vbl9iYXR0ZXJ5X3NodXRkb3duX2FmdGVyX3NlY3MYAiABKA0SHwoXYWRjX211bHRpcGxpZXJfb3ZlcnJpZGUYAyABKAISGwoTd2FpdF9ibHVldG9vdGhfc2VjcxgEIAEoDRIQCghzZHNfc2VjcxgGIAEoDRIPCgdsc19zZWNzGAcgASgNEhUKDW1pbl93YWtlX3NlY3MYCCABKA0SIgoaZGV2aWNlX2JhdHRlcnlfaW5hX2FkZHJlc3MYCSABKA0SGAoQcG93ZXJtb25fZW5hYmxlcxggIAEoBBrlAwoNTmV0d29ya0NvbmZpZxIUCgx3aWZpX2VuYWJsZWQYASABKAgSEQoJd2lmaV9zc2lkGAMgASgJEhAKCHdpZmlfcHNrGAQgASgJEhIKCm50cF9zZXJ2ZXIYBSABKAkSEwoLZXRoX2VuYWJsZWQYBiABKAgSQgoMYWRkcmVzc19tb2RlGAcgASgOMiwubWVzaHRhc3RpYy5Db25maWcuTmV0d29ya0NvbmZpZy5BZGRyZXNzTW9kZRJACgtpcHY0X2NvbmZpZxgIIAEoCzIrLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcuSXBWNENvbmZpZxIWCg5yc3lzbG9nX3NlcnZlchgJIAEoCRIZChFlbmFibGVkX3Byb3RvY29scxgKIAEoDRIUCgxpcHY2X2VuYWJsZWQYCyABKAgaRgoKSXBWNENvbmZpZxIKCgJpcBgBIAEoBxIPCgdnYXRld2F5GAIgASgHEg4KBnN1Ym5ldBgDIAEoBxILCgNkbnMYBCABKAciIwoLQWRkcmVzc01vZGUSCAoEREhDUBAAEgoKBlNUQVRJQxABIjQKDVByb3RvY29sRmxhZ3MSEAoMTk9fQlJPQURDQVNUEAASEQoNVURQX0JST0FEQ0FTVBABGvwHCg1EaXNwbGF5Q29uZmlnEhYKDnNjcmVlbl9vbl9zZWNzGAEgASgNEkgKCmdwc19mb3JtYXQYAiABKA4yNC5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkdwc0Nvb3JkaW5hdGVGb3JtYXQSIQoZYXV0b19zY3JlZW5fY2Fyb3VzZWxfc2VjcxgDIAEoDRIZChFjb21wYXNzX25vcnRoX3RvcBgEIAEoCBITCgtmbGlwX3NjcmVlbhgFIAEoCBI8CgV1bml0cxgGIAEoDjItLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcuRGlzcGxheVVuaXRzEjcKBG9sZWQYByABKA4yKS5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLk9sZWRUeXBlEkEKC2Rpc3BsYXltb2RlGAggASgOMiwubWVzaHRhc3RpYy5Db25maWcuRGlzcGxheUNvbmZpZy5EaXNwbGF5TW9kZRIUCgxoZWFkaW5nX2JvbGQYCSABKAgSHQoVd2FrZV9vbl90YXBfb3JfbW90aW9uGAogASgIElAKE2NvbXBhc3Nfb3JpZW50YXRpb24YCyABKA4yMy5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkNvbXBhc3NPcmllbnRhdGlvbhIVCg11c2VfMTJoX2Nsb2NrGAwgASgIIk0KE0dwc0Nvb3JkaW5hdGVGb3JtYXQSBwoDREVDEAASBwoDRE1TEAESBwoDVVRNEAISCAoETUdSUxADEgcKA09MQxAEEggKBE9TR1IQBSIoCgxEaXNwbGF5VW5pdHMSCgoGTUVUUklDEAASDAoISU1QRVJJQUwQASJlCghPbGVkVHlwZRINCglPTEVEX0FVVE8QABIQCgxPTEVEX1NTRDEzMDYQARIPCgtPTEVEX1NIMTEwNhACEg8KC09MRURfU0gxMTA3EAMSFgoST0xFRF9TSDExMDdfMTI4XzY0EAQiQQoLRGlzcGxheU1vZGUSCwoHREVGQVVMVBAAEgwKCFRXT0NPTE9SEAESDAoISU5WRVJURUQQAhIJCgVDT0xPUhADIroBChJDb21wYXNzT3JpZW50YXRpb24SDQoJREVHUkVFU18wEAASDgoKREVHUkVFU185MBABEg8KC0RFR1JFRVNfMTgwEAISDwoLREVHUkVFU18yNzAQAxIWChJERUdSRUVTXzBfSU5WRVJURUQQBBIXChNERUdSRUVTXzkwX0lOVkVSVEVEEAUSGAoUREVHUkVFU18xODBfSU5WRVJURUQQBhIYChRERUdSRUVTXzI3MF9JTlZFUlRFRBAHGqoHCgpMb1JhQ29uZmlnEhIKCnVzZV9wcmVzZXQYASABKAgSPwoMbW9kZW1fcHJlc2V0GAIgASgOMikubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5Nb2RlbVByZXNldBIRCgliYW5kd2lkdGgYAyABKA0SFQoNc3ByZWFkX2ZhY3RvchgEIAEoDRITCgtjb2RpbmdfcmF0ZRgFIAEoDRIYChBmcmVxdWVuY3lfb2Zmc2V0GAYgASgCEjgKBnJlZ2lvbhgHIAEoDjIoLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuUmVnaW9uQ29kZRIRCglob3BfbGltaXQYCCABKA0SEgoKdHhfZW5hYmxlZBgJIAEoCBIQCgh0eF9wb3dlchgKIAEoBRITCgtjaGFubmVsX251bRgLIAEoDRIbChNvdmVycmlkZV9kdXR5X2N5Y2xlGAwgASgIEh4KFnN4MTI2eF9yeF9ib29zdGVkX2dhaW4YDSABKAgSGgoSb3ZlcnJpZGVfZnJlcXVlbmN5GA4gASgCEhcKD3BhX2Zhbl9kaXNhYmxlZBgPIAEoCBIXCg9pZ25vcmVfaW5jb21pbmcYZyADKA0SEwoLaWdub3JlX21xdHQYaCABKAgSGQoRY29uZmlnX29rX3RvX21xdHQYaSABKAgi/gEKClJlZ2lvbkNvZGUSCQoFVU5TRVQQABIGCgJVUxABEgoKBkVVXzQzMxACEgoKBkVVXzg2OBADEgYKAkNOEAQSBgoCSlAQBRIHCgNBTloQBhIGCgJLUhAHEgYKAlRXEAgSBgoCUlUQCRIGCgJJThAKEgoKBk5aXzg2NRALEgYKAlRIEAwSCwoHTE9SQV8yNBANEgoKBlVBXzQzMxAOEgoKBlVBXzg2OBAPEgoKBk1ZXzQzMxAQEgoKBk1ZXzkxORAREgoKBlNHXzkyMxASEgoKBlBIXzQzMxATEgoKBlBIXzg2OBAUEgoKBlBIXzkxNRAVEgsKB0FOWl80MzMQFiKpAQoLTW9kZW1QcmVzZXQSDQoJTE9OR19GQVNUEAASDQoJTE9OR19TTE9XEAESFgoOVkVSWV9MT05HX1NMT1cQAhoCCAESDwoLTUVESVVNX1NMT1cQAxIPCgtNRURJVU1fRkFTVBAEEg4KClNIT1JUX1NMT1cQBRIOCgpTSE9SVF9GQVNUEAYSEQoNTE9OR19NT0RFUkFURRAHEg8KC1NIT1JUX1RVUkJPEAgarQEKD0JsdWV0b290aENvbmZpZxIPCgdlbmFibGVkGAEgASgIEjwKBG1vZGUYAiABKA4yLi5tZXNodGFzdGljLkNvbmZpZy5CbHVldG9vdGhDb25maWcuUGFpcmluZ01vZGUSEQoJZml4ZWRfcGluGAMgASgNIjgKC1BhaXJpbmdNb2RlEg4KClJBTkRPTV9QSU4QABINCglGSVhFRF9QSU4QARIKCgZOT19QSU4QAhq2AQoOU2VjdXJpdHlDb25maWcSEgoKcHVibGljX2tleRgBIAEoDBITCgtwcml2YXRlX2tleRgCIAEoDBIRCglhZG1pbl9rZXkYAyADKAwSEgoKaXNfbWFuYWdlZBgEIAEoCBIWCg5zZXJpYWxfZW5hYmxlZBgFIAEoCBIdChVkZWJ1Z19sb2dfYXBpX2VuYWJsZWQYBiABKAgSHQoVYWRtaW5fY2hhbm5lbF9lbmFibGVkGAggASgIGhIKEFNlc3Npb25rZXlDb25maWdCEQoPcGF5bG9hZF92YXJpYW50QmEKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [za]), Va = /* @__PURE__ */ I(L, 0), Ha = /* @__PURE__ */ I(L, 0, 0), Ua = /* @__PURE__ */ function(e) {
	return e[e.CLIENT = 0] = "CLIENT", e[e.CLIENT_MUTE = 1] = "CLIENT_MUTE", e[e.ROUTER = 2] = "ROUTER", e[e.ROUTER_CLIENT = 3] = "ROUTER_CLIENT", e[e.REPEATER = 4] = "REPEATER", e[e.TRACKER = 5] = "TRACKER", e[e.SENSOR = 6] = "SENSOR", e[e.TAK = 7] = "TAK", e[e.CLIENT_HIDDEN = 8] = "CLIENT_HIDDEN", e[e.LOST_AND_FOUND = 9] = "LOST_AND_FOUND", e[e.TAK_TRACKER = 10] = "TAK_TRACKER", e[e.ROUTER_LATE = 11] = "ROUTER_LATE", e;
}({}), Wa = /* @__PURE__ */ N(L, 0, 0, 0), Ga = /* @__PURE__ */ function(e) {
	return e[e.ALL = 0] = "ALL", e[e.ALL_SKIP_DECODING = 1] = "ALL_SKIP_DECODING", e[e.LOCAL_ONLY = 2] = "LOCAL_ONLY", e[e.KNOWN_ONLY = 3] = "KNOWN_ONLY", e[e.NONE = 4] = "NONE", e[e.CORE_PORTNUMS_ONLY = 5] = "CORE_PORTNUMS_ONLY", e;
}({}), Ka = /* @__PURE__ */ N(L, 0, 0, 1), qa = /* @__PURE__ */ function(e) {
	return e[e.ALL_ENABLED = 0] = "ALL_ENABLED", e[e.DISABLED = 1] = "DISABLED", e[e.NOTIFICATIONS_ONLY = 2] = "NOTIFICATIONS_ONLY", e[e.SYSTEM_ONLY = 3] = "SYSTEM_ONLY", e;
}({}), Ja = /* @__PURE__ */ N(L, 0, 0, 2), Ya = /* @__PURE__ */ I(L, 0, 1), Xa = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ALTITUDE = 1] = "ALTITUDE", e[e.ALTITUDE_MSL = 2] = "ALTITUDE_MSL", e[e.GEOIDAL_SEPARATION = 4] = "GEOIDAL_SEPARATION", e[e.DOP = 8] = "DOP", e[e.HVDOP = 16] = "HVDOP", e[e.SATINVIEW = 32] = "SATINVIEW", e[e.SEQ_NO = 64] = "SEQ_NO", e[e.TIMESTAMP = 128] = "TIMESTAMP", e[e.HEADING = 256] = "HEADING", e[e.SPEED = 512] = "SPEED", e;
}({}), Za = /* @__PURE__ */ N(L, 0, 1, 0), Qa = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.ENABLED = 1] = "ENABLED", e[e.NOT_PRESENT = 2] = "NOT_PRESENT", e;
}({}), $a = /* @__PURE__ */ N(L, 0, 1, 1), eo = /* @__PURE__ */ I(L, 0, 2), to = /* @__PURE__ */ I(L, 0, 3), no = /* @__PURE__ */ I(L, 0, 3, 0), ro = /* @__PURE__ */ function(e) {
	return e[e.DHCP = 0] = "DHCP", e[e.STATIC = 1] = "STATIC", e;
}({}), io = /* @__PURE__ */ N(L, 0, 3, 0), ao = /* @__PURE__ */ function(e) {
	return e[e.NO_BROADCAST = 0] = "NO_BROADCAST", e[e.UDP_BROADCAST = 1] = "UDP_BROADCAST", e;
}({}), oo = /* @__PURE__ */ N(L, 0, 3, 1), so = /* @__PURE__ */ I(L, 0, 4), co = /* @__PURE__ */ function(e) {
	return e[e.DEC = 0] = "DEC", e[e.DMS = 1] = "DMS", e[e.UTM = 2] = "UTM", e[e.MGRS = 3] = "MGRS", e[e.OLC = 4] = "OLC", e[e.OSGR = 5] = "OSGR", e;
}({}), lo = /* @__PURE__ */ N(L, 0, 4, 0), uo = /* @__PURE__ */ function(e) {
	return e[e.METRIC = 0] = "METRIC", e[e.IMPERIAL = 1] = "IMPERIAL", e;
}({}), fo = /* @__PURE__ */ N(L, 0, 4, 1), po = /* @__PURE__ */ function(e) {
	return e[e.OLED_AUTO = 0] = "OLED_AUTO", e[e.OLED_SSD1306 = 1] = "OLED_SSD1306", e[e.OLED_SH1106 = 2] = "OLED_SH1106", e[e.OLED_SH1107 = 3] = "OLED_SH1107", e[e.OLED_SH1107_128_64 = 4] = "OLED_SH1107_128_64", e;
}({}), mo = /* @__PURE__ */ N(L, 0, 4, 2), ho = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.TWOCOLOR = 1] = "TWOCOLOR", e[e.INVERTED = 2] = "INVERTED", e[e.COLOR = 3] = "COLOR", e;
}({}), go = /* @__PURE__ */ N(L, 0, 4, 3), _o = /* @__PURE__ */ function(e) {
	return e[e.DEGREES_0 = 0] = "DEGREES_0", e[e.DEGREES_90 = 1] = "DEGREES_90", e[e.DEGREES_180 = 2] = "DEGREES_180", e[e.DEGREES_270 = 3] = "DEGREES_270", e[e.DEGREES_0_INVERTED = 4] = "DEGREES_0_INVERTED", e[e.DEGREES_90_INVERTED = 5] = "DEGREES_90_INVERTED", e[e.DEGREES_180_INVERTED = 6] = "DEGREES_180_INVERTED", e[e.DEGREES_270_INVERTED = 7] = "DEGREES_270_INVERTED", e;
}({}), vo = /* @__PURE__ */ N(L, 0, 4, 4), yo = /* @__PURE__ */ I(L, 0, 5), bo = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.US = 1] = "US", e[e.EU_433 = 2] = "EU_433", e[e.EU_868 = 3] = "EU_868", e[e.CN = 4] = "CN", e[e.JP = 5] = "JP", e[e.ANZ = 6] = "ANZ", e[e.KR = 7] = "KR", e[e.TW = 8] = "TW", e[e.RU = 9] = "RU", e[e.IN = 10] = "IN", e[e.NZ_865 = 11] = "NZ_865", e[e.TH = 12] = "TH", e[e.LORA_24 = 13] = "LORA_24", e[e.UA_433 = 14] = "UA_433", e[e.UA_868 = 15] = "UA_868", e[e.MY_433 = 16] = "MY_433", e[e.MY_919 = 17] = "MY_919", e[e.SG_923 = 18] = "SG_923", e[e.PH_433 = 19] = "PH_433", e[e.PH_868 = 20] = "PH_868", e[e.PH_915 = 21] = "PH_915", e[e.ANZ_433 = 22] = "ANZ_433", e;
}({}), xo = /* @__PURE__ */ N(L, 0, 5, 0), So = /* @__PURE__ */ function(e) {
	return e[e.LONG_FAST = 0] = "LONG_FAST", e[e.LONG_SLOW = 1] = "LONG_SLOW", e[e.VERY_LONG_SLOW = 2] = "VERY_LONG_SLOW", e[e.MEDIUM_SLOW = 3] = "MEDIUM_SLOW", e[e.MEDIUM_FAST = 4] = "MEDIUM_FAST", e[e.SHORT_SLOW = 5] = "SHORT_SLOW", e[e.SHORT_FAST = 6] = "SHORT_FAST", e[e.LONG_MODERATE = 7] = "LONG_MODERATE", e[e.SHORT_TURBO = 8] = "SHORT_TURBO", e;
}({}), Co = /* @__PURE__ */ N(L, 0, 5, 1), wo = /* @__PURE__ */ I(L, 0, 6), To = /* @__PURE__ */ function(e) {
	return e[e.RANDOM_PIN = 0] = "RANDOM_PIN", e[e.FIXED_PIN = 1] = "FIXED_PIN", e[e.NO_PIN = 2] = "NO_PIN", e;
}({}), Eo = /* @__PURE__ */ N(L, 0, 6, 0), Do = /* @__PURE__ */ I(L, 0, 7), Oo = /* @__PURE__ */ I(L, 0, 8), ko = E({
	BluetoothConnectionStatusSchema: () => Fo,
	DeviceConnectionStatusSchema: () => jo,
	EthernetConnectionStatusSchema: () => No,
	NetworkConnectionStatusSchema: () => Po,
	SerialConnectionStatusSchema: () => Io,
	WifiConnectionStatusSchema: () => Mo,
	file_connection_status: () => Ao
}), Ao = /* @__PURE__ */ F("Chdjb25uZWN0aW9uX3N0YXR1cy5wcm90bxIKbWVzaHRhc3RpYyKxAgoWRGV2aWNlQ29ubmVjdGlvblN0YXR1cxIzCgR3aWZpGAEgASgLMiAubWVzaHRhc3RpYy5XaWZpQ29ubmVjdGlvblN0YXR1c0gAiAEBEjsKCGV0aGVybmV0GAIgASgLMiQubWVzaHRhc3RpYy5FdGhlcm5ldENvbm5lY3Rpb25TdGF0dXNIAYgBARI9CglibHVldG9vdGgYAyABKAsyJS5tZXNodGFzdGljLkJsdWV0b290aENvbm5lY3Rpb25TdGF0dXNIAogBARI3CgZzZXJpYWwYBCABKAsyIi5tZXNodGFzdGljLlNlcmlhbENvbm5lY3Rpb25TdGF0dXNIA4gBAUIHCgVfd2lmaUILCglfZXRoZXJuZXRCDAoKX2JsdWV0b290aEIJCgdfc2VyaWFsImcKFFdpZmlDb25uZWN0aW9uU3RhdHVzEjMKBnN0YXR1cxgBIAEoCzIjLm1lc2h0YXN0aWMuTmV0d29ya0Nvbm5lY3Rpb25TdGF0dXMSDAoEc3NpZBgCIAEoCRIMCgRyc3NpGAMgASgFIk8KGEV0aGVybmV0Q29ubmVjdGlvblN0YXR1cxIzCgZzdGF0dXMYASABKAsyIy5tZXNodGFzdGljLk5ldHdvcmtDb25uZWN0aW9uU3RhdHVzInsKF05ldHdvcmtDb25uZWN0aW9uU3RhdHVzEhIKCmlwX2FkZHJlc3MYASABKAcSFAoMaXNfY29ubmVjdGVkGAIgASgIEhkKEWlzX21xdHRfY29ubmVjdGVkGAMgASgIEhsKE2lzX3N5c2xvZ19jb25uZWN0ZWQYBCABKAgiTAoZQmx1ZXRvb3RoQ29ubmVjdGlvblN0YXR1cxILCgNwaW4YASABKA0SDAoEcnNzaRgCIAEoBRIUCgxpc19jb25uZWN0ZWQYAyABKAgiPAoWU2VyaWFsQ29ubmVjdGlvblN0YXR1cxIMCgRiYXVkGAEgASgNEhQKDGlzX2Nvbm5lY3RlZBgCIAEoCEJlChNjb20uZ2Vla3N2aWxsZS5tZXNoQhBDb25uU3RhdHVzUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), jo = /* @__PURE__ */ I(Ao, 0), Mo = /* @__PURE__ */ I(Ao, 1), No = /* @__PURE__ */ I(Ao, 2), Po = /* @__PURE__ */ I(Ao, 3), Fo = /* @__PURE__ */ I(Ao, 4), Io = /* @__PURE__ */ I(Ao, 5), Lo = E({
	ModuleConfigSchema: () => Ro,
	ModuleConfig_AmbientLightingConfigSchema: () => cs,
	ModuleConfig_AudioConfigSchema: () => Ko,
	ModuleConfig_AudioConfig_Audio_Baud: () => qo,
	ModuleConfig_AudioConfig_Audio_BaudSchema: () => Jo,
	ModuleConfig_CannedMessageConfigSchema: () => as,
	ModuleConfig_CannedMessageConfig_InputEventChar: () => os,
	ModuleConfig_CannedMessageConfig_InputEventCharSchema: () => ss,
	ModuleConfig_DetectionSensorConfigSchema: () => Uo,
	ModuleConfig_DetectionSensorConfig_TriggerType: () => Wo,
	ModuleConfig_DetectionSensorConfig_TriggerTypeSchema: () => Go,
	ModuleConfig_ExternalNotificationConfigSchema: () => ts,
	ModuleConfig_MQTTConfigSchema: () => zo,
	ModuleConfig_MapReportSettingsSchema: () => Bo,
	ModuleConfig_NeighborInfoConfigSchema: () => Ho,
	ModuleConfig_PaxcounterConfigSchema: () => Yo,
	ModuleConfig_RangeTestConfigSchema: () => rs,
	ModuleConfig_RemoteHardwareConfigSchema: () => Vo,
	ModuleConfig_SerialConfigSchema: () => Xo,
	ModuleConfig_SerialConfig_Serial_Baud: () => Zo,
	ModuleConfig_SerialConfig_Serial_BaudSchema: () => Qo,
	ModuleConfig_SerialConfig_Serial_Mode: () => $o,
	ModuleConfig_SerialConfig_Serial_ModeSchema: () => es,
	ModuleConfig_StoreForwardConfigSchema: () => ns,
	ModuleConfig_TelemetryConfigSchema: () => is,
	RemoteHardwarePinSchema: () => ls,
	RemoteHardwarePinType: () => us,
	RemoteHardwarePinTypeSchema: () => ds,
	file_module_config: () => R
}), R = /* @__PURE__ */ F("ChNtb2R1bGVfY29uZmlnLnByb3RvEgptZXNodGFzdGljIuMlCgxNb2R1bGVDb25maWcSMwoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWdIABI3CgZzZXJpYWwYAiABKAsyJS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWdIABJUChVleHRlcm5hbF9ub3RpZmljYXRpb24YAyABKAsyMy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5FeHRlcm5hbE5vdGlmaWNhdGlvbkNvbmZpZ0gAEkQKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWdIABI+CgpyYW5nZV90ZXN0GAUgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmFuZ2VUZXN0Q29uZmlnSAASPQoJdGVsZW1ldHJ5GAYgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuVGVsZW1ldHJ5Q29uZmlnSAASRgoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnSAASNQoFYXVkaW8YCCABKAsyJC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BdWRpb0NvbmZpZ0gAEkgKD3JlbW90ZV9oYXJkd2FyZRgJIAEoCzItLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJlbW90ZUhhcmR3YXJlQ29uZmlnSAASRAoNbmVpZ2hib3JfaW5mbxgKIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZ0gAEkoKEGFtYmllbnRfbGlnaHRpbmcYCyABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BbWJpZW50TGlnaHRpbmdDb25maWdIABJKChBkZXRlY3Rpb25fc2Vuc29yGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuRGV0ZWN0aW9uU2Vuc29yQ29uZmlnSAASPwoKcGF4Y291bnRlchgNIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWdIABqwAgoKTVFUVENvbmZpZxIPCgdlbmFibGVkGAEgASgIEg8KB2FkZHJlc3MYAiABKAkSEAoIdXNlcm5hbWUYAyABKAkSEAoIcGFzc3dvcmQYBCABKAkSGgoSZW5jcnlwdGlvbl9lbmFibGVkGAUgASgIEhQKDGpzb25fZW5hYmxlZBgGIAEoCBITCgt0bHNfZW5hYmxlZBgHIAEoCBIMCgRyb290GAggASgJEh8KF3Byb3h5X3RvX2NsaWVudF9lbmFibGVkGAkgASgIEh0KFW1hcF9yZXBvcnRpbmdfZW5hYmxlZBgKIAEoCBJHChNtYXBfcmVwb3J0X3NldHRpbmdzGAsgASgLMioubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuTWFwUmVwb3J0U2V0dGluZ3MabgoRTWFwUmVwb3J0U2V0dGluZ3MSHQoVcHVibGlzaF9pbnRlcnZhbF9zZWNzGAEgASgNEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgCIAEoDRIeChZzaG91bGRfcmVwb3J0X2xvY2F0aW9uGAMgASgIGoIBChRSZW1vdGVIYXJkd2FyZUNvbmZpZxIPCgdlbmFibGVkGAEgASgIEiIKGmFsbG93X3VuZGVmaW5lZF9waW5fYWNjZXNzGAIgASgIEjUKDmF2YWlsYWJsZV9waW5zGAMgAygLMh0ubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpbhpaChJOZWlnaGJvckluZm9Db25maWcSDwoHZW5hYmxlZBgBIAEoCBIXCg91cGRhdGVfaW50ZXJ2YWwYAiABKA0SGgoSdHJhbnNtaXRfb3Zlcl9sb3JhGAMgASgIGpcDChVEZXRlY3Rpb25TZW5zb3JDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIeChZtaW5pbXVtX2Jyb2FkY2FzdF9zZWNzGAIgASgNEhwKFHN0YXRlX2Jyb2FkY2FzdF9zZWNzGAMgASgNEhEKCXNlbmRfYmVsbBgEIAEoCBIMCgRuYW1lGAUgASgJEhMKC21vbml0b3JfcGluGAYgASgNEloKFmRldGVjdGlvbl90cmlnZ2VyX3R5cGUYByABKA4yOi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcuVHJpZ2dlclR5cGUSEgoKdXNlX3B1bGx1cBgIIAEoCCKIAQoLVHJpZ2dlclR5cGUSDQoJTE9HSUNfTE9XEAASDgoKTE9HSUNfSElHSBABEhAKDEZBTExJTkdfRURHRRACEg8KC1JJU0lOR19FREdFEAMSGgoWRUlUSEVSX0VER0VfQUNUSVZFX0xPVxAEEhsKF0VJVEhFUl9FREdFX0FDVElWRV9ISUdIEAUa5AIKC0F1ZGlvQ29uZmlnEhYKDmNvZGVjMl9lbmFibGVkGAEgASgIEg8KB3B0dF9waW4YAiABKA0SQAoHYml0cmF0ZRgDIAEoDjIvLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkF1ZGlvQ29uZmlnLkF1ZGlvX0JhdWQSDgoGaTJzX3dzGAQgASgNEg4KBmkyc19zZBgFIAEoDRIPCgdpMnNfZGluGAYgASgNEg8KB2kyc19zY2sYByABKA0ipwEKCkF1ZGlvX0JhdWQSEgoOQ09ERUMyX0RFRkFVTFQQABIPCgtDT0RFQzJfMzIwMBABEg8KC0NPREVDMl8yNDAwEAISDwoLQ09ERUMyXzE2MDAQAxIPCgtDT0RFQzJfMTQwMBAEEg8KC0NPREVDMl8xMzAwEAUSDwoLQ09ERUMyXzEyMDAQBhIOCgpDT0RFQzJfNzAwEAcSDwoLQ09ERUMyXzcwMEIQCBp2ChBQYXhjb3VudGVyQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSIgoacGF4Y291bnRlcl91cGRhdGVfaW50ZXJ2YWwYAiABKA0SFgoOd2lmaV90aHJlc2hvbGQYAyABKAUSFQoNYmxlX3RocmVzaG9sZBgEIAEoBRr9BAoMU2VyaWFsQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSDAoEZWNobxgCIAEoCBILCgNyeGQYAyABKA0SCwoDdHhkGAQgASgNEj8KBGJhdWQYBSABKA4yMS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWcuU2VyaWFsX0JhdWQSDwoHdGltZW91dBgGIAEoDRI/CgRtb2RlGAcgASgOMjEubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnLlNlcmlhbF9Nb2RlEiQKHG92ZXJyaWRlX2NvbnNvbGVfc2VyaWFsX3BvcnQYCCABKAgiigIKC1NlcmlhbF9CYXVkEhAKDEJBVURfREVGQVVMVBAAEgwKCEJBVURfMTEwEAESDAoIQkFVRF8zMDAQAhIMCghCQVVEXzYwMBADEg0KCUJBVURfMTIwMBAEEg0KCUJBVURfMjQwMBAFEg0KCUJBVURfNDgwMBAGEg0KCUJBVURfOTYwMBAHEg4KCkJBVURfMTkyMDAQCBIOCgpCQVVEXzM4NDAwEAkSDgoKQkFVRF81NzYwMBAKEg8KC0JBVURfMTE1MjAwEAsSDwoLQkFVRF8yMzA0MDAQDBIPCgtCQVVEXzQ2MDgwMBANEg8KC0JBVURfNTc2MDAwEA4SDwoLQkFVRF85MjE2MDAQDyJuCgtTZXJpYWxfTW9kZRILCgdERUZBVUxUEAASCgoGU0lNUExFEAESCQoFUFJPVE8QAhILCgdURVhUTVNHEAMSCAoETk1FQRAEEgsKB0NBTFRPUE8QBRIICgRXUzg1EAYSDQoJVkVfRElSRUNUEAca6QIKGkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSEQoJb3V0cHV0X21zGAIgASgNEg4KBm91dHB1dBgDIAEoDRIUCgxvdXRwdXRfdmlicmEYCCABKA0SFQoNb3V0cHV0X2J1enplchgJIAEoDRIOCgZhY3RpdmUYBCABKAgSFQoNYWxlcnRfbWVzc2FnZRgFIAEoCBIbChNhbGVydF9tZXNzYWdlX3ZpYnJhGAogASgIEhwKFGFsZXJ0X21lc3NhZ2VfYnV6emVyGAsgASgIEhIKCmFsZXJ0X2JlbGwYBiABKAgSGAoQYWxlcnRfYmVsbF92aWJyYRgMIAEoCBIZChFhbGVydF9iZWxsX2J1enplchgNIAEoCBIPCgd1c2VfcHdtGAcgASgIEhMKC25hZ190aW1lb3V0GA4gASgNEhkKEXVzZV9pMnNfYXNfYnV6emVyGA8gASgIGpcBChJTdG9yZUZvcndhcmRDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIRCgloZWFydGJlYXQYAiABKAgSDwoHcmVjb3JkcxgDIAEoDRIaChJoaXN0b3J5X3JldHVybl9tYXgYBCABKA0SHQoVaGlzdG9yeV9yZXR1cm5fd2luZG93GAUgASgNEhEKCWlzX3NlcnZlchgGIAEoCBpACg9SYW5nZVRlc3RDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIOCgZzZW5kZXIYAiABKA0SDAoEc2F2ZRgDIAEoCBrJAwoPVGVsZW1ldHJ5Q29uZmlnEh4KFmRldmljZV91cGRhdGVfaW50ZXJ2YWwYASABKA0SIwobZW52aXJvbm1lbnRfdXBkYXRlX2ludGVydmFsGAIgASgNEicKH2Vudmlyb25tZW50X21lYXN1cmVtZW50X2VuYWJsZWQYAyABKAgSIgoaZW52aXJvbm1lbnRfc2NyZWVuX2VuYWJsZWQYBCABKAgSJgoeZW52aXJvbm1lbnRfZGlzcGxheV9mYWhyZW5oZWl0GAUgASgIEhsKE2Fpcl9xdWFsaXR5X2VuYWJsZWQYBiABKAgSHAoUYWlyX3F1YWxpdHlfaW50ZXJ2YWwYByABKA0SIQoZcG93ZXJfbWVhc3VyZW1lbnRfZW5hYmxlZBgIIAEoCBIdChVwb3dlcl91cGRhdGVfaW50ZXJ2YWwYCSABKA0SHAoUcG93ZXJfc2NyZWVuX2VuYWJsZWQYCiABKAgSIgoaaGVhbHRoX21lYXN1cmVtZW50X2VuYWJsZWQYCyABKAgSHgoWaGVhbHRoX3VwZGF0ZV9pbnRlcnZhbBgMIAEoDRIdChVoZWFsdGhfc2NyZWVuX2VuYWJsZWQYDSABKAga1gQKE0Nhbm5lZE1lc3NhZ2VDb25maWcSFwoPcm90YXJ5MV9lbmFibGVkGAEgASgIEhkKEWlucHV0YnJva2VyX3Bpbl9hGAIgASgNEhkKEWlucHV0YnJva2VyX3Bpbl9iGAMgASgNEh0KFWlucHV0YnJva2VyX3Bpbl9wcmVzcxgEIAEoDRJZChRpbnB1dGJyb2tlcl9ldmVudF9jdxgFIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISWgoVaW5wdXRicm9rZXJfZXZlbnRfY2N3GAYgASgOMjsubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQ2FubmVkTWVzc2FnZUNvbmZpZy5JbnB1dEV2ZW50Q2hhchJcChdpbnB1dGJyb2tlcl9ldmVudF9wcmVzcxgHIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISFwoPdXBkb3duMV9lbmFibGVkGAggASgIEg8KB2VuYWJsZWQYCSABKAgSGgoSYWxsb3dfaW5wdXRfc291cmNlGAogASgJEhEKCXNlbmRfYmVsbBgLIAEoCCJjCg5JbnB1dEV2ZW50Q2hhchIICgROT05FEAASBgoCVVAQERIICgRET1dOEBISCAoETEVGVBATEgkKBVJJR0hUEBQSCgoGU0VMRUNUEAoSCAoEQkFDSxAbEgoKBkNBTkNFTBAYGmUKFUFtYmllbnRMaWdodGluZ0NvbmZpZxIRCglsZWRfc3RhdGUYASABKAgSDwoHY3VycmVudBgCIAEoDRILCgNyZWQYAyABKA0SDQoFZ3JlZW4YBCABKA0SDAoEYmx1ZRgFIAEoDUIRCg9wYXlsb2FkX3ZhcmlhbnQiZAoRUmVtb3RlSGFyZHdhcmVQaW4SEAoIZ3Bpb19waW4YASABKA0SDAoEbmFtZRgCIAEoCRIvCgR0eXBlGAMgASgOMiEubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpblR5cGUqSQoVUmVtb3RlSGFyZHdhcmVQaW5UeXBlEgsKB1VOS05PV04QABIQCgxESUdJVEFMX1JFQUQQARIRCg1ESUdJVEFMX1dSSVRFEAJCZwoTY29tLmdlZWtzdmlsbGUubWVzaEISTW9kdWxlQ29uZmlnUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Ro = /* @__PURE__ */ I(R, 0), zo = /* @__PURE__ */ I(R, 0, 0), Bo = /* @__PURE__ */ I(R, 0, 1), Vo = /* @__PURE__ */ I(R, 0, 2), Ho = /* @__PURE__ */ I(R, 0, 3), Uo = /* @__PURE__ */ I(R, 0, 4), Wo = /* @__PURE__ */ function(e) {
	return e[e.LOGIC_LOW = 0] = "LOGIC_LOW", e[e.LOGIC_HIGH = 1] = "LOGIC_HIGH", e[e.FALLING_EDGE = 2] = "FALLING_EDGE", e[e.RISING_EDGE = 3] = "RISING_EDGE", e[e.EITHER_EDGE_ACTIVE_LOW = 4] = "EITHER_EDGE_ACTIVE_LOW", e[e.EITHER_EDGE_ACTIVE_HIGH = 5] = "EITHER_EDGE_ACTIVE_HIGH", e;
}({}), Go = /* @__PURE__ */ N(R, 0, 4, 0), Ko = /* @__PURE__ */ I(R, 0, 5), qo = /* @__PURE__ */ function(e) {
	return e[e.CODEC2_DEFAULT = 0] = "CODEC2_DEFAULT", e[e.CODEC2_3200 = 1] = "CODEC2_3200", e[e.CODEC2_2400 = 2] = "CODEC2_2400", e[e.CODEC2_1600 = 3] = "CODEC2_1600", e[e.CODEC2_1400 = 4] = "CODEC2_1400", e[e.CODEC2_1300 = 5] = "CODEC2_1300", e[e.CODEC2_1200 = 6] = "CODEC2_1200", e[e.CODEC2_700 = 7] = "CODEC2_700", e[e.CODEC2_700B = 8] = "CODEC2_700B", e;
}({}), Jo = /* @__PURE__ */ N(R, 0, 5, 0), Yo = /* @__PURE__ */ I(R, 0, 6), Xo = /* @__PURE__ */ I(R, 0, 7), Zo = /* @__PURE__ */ function(e) {
	return e[e.BAUD_DEFAULT = 0] = "BAUD_DEFAULT", e[e.BAUD_110 = 1] = "BAUD_110", e[e.BAUD_300 = 2] = "BAUD_300", e[e.BAUD_600 = 3] = "BAUD_600", e[e.BAUD_1200 = 4] = "BAUD_1200", e[e.BAUD_2400 = 5] = "BAUD_2400", e[e.BAUD_4800 = 6] = "BAUD_4800", e[e.BAUD_9600 = 7] = "BAUD_9600", e[e.BAUD_19200 = 8] = "BAUD_19200", e[e.BAUD_38400 = 9] = "BAUD_38400", e[e.BAUD_57600 = 10] = "BAUD_57600", e[e.BAUD_115200 = 11] = "BAUD_115200", e[e.BAUD_230400 = 12] = "BAUD_230400", e[e.BAUD_460800 = 13] = "BAUD_460800", e[e.BAUD_576000 = 14] = "BAUD_576000", e[e.BAUD_921600 = 15] = "BAUD_921600", e;
}({}), Qo = /* @__PURE__ */ N(R, 0, 7, 0), $o = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.SIMPLE = 1] = "SIMPLE", e[e.PROTO = 2] = "PROTO", e[e.TEXTMSG = 3] = "TEXTMSG", e[e.NMEA = 4] = "NMEA", e[e.CALTOPO = 5] = "CALTOPO", e[e.WS85 = 6] = "WS85", e[e.VE_DIRECT = 7] = "VE_DIRECT", e;
}({}), es = /* @__PURE__ */ N(R, 0, 7, 1), ts = /* @__PURE__ */ I(R, 0, 8), ns = /* @__PURE__ */ I(R, 0, 9), rs = /* @__PURE__ */ I(R, 0, 10), is = /* @__PURE__ */ I(R, 0, 11), as = /* @__PURE__ */ I(R, 0, 12), os = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.UP = 17] = "UP", e[e.DOWN = 18] = "DOWN", e[e.LEFT = 19] = "LEFT", e[e.RIGHT = 20] = "RIGHT", e[e.SELECT = 10] = "SELECT", e[e.BACK = 27] = "BACK", e[e.CANCEL = 24] = "CANCEL", e;
}({}), ss = /* @__PURE__ */ N(R, 0, 12, 0), cs = /* @__PURE__ */ I(R, 0, 13), ls = /* @__PURE__ */ I(R, 1), us = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN = 0] = "UNKNOWN", e[e.DIGITAL_READ = 1] = "DIGITAL_READ", e[e.DIGITAL_WRITE = 2] = "DIGITAL_WRITE", e;
}({}), ds = /* @__PURE__ */ N(R, 0), z = E({
	PortNum: () => ps,
	PortNumSchema: () => ms,
	file_portnums: () => fs
}), fs = /* @__PURE__ */ F("Cg5wb3J0bnVtcy5wcm90bxIKbWVzaHRhc3RpYyrlBAoHUG9ydE51bRIPCgtVTktOT1dOX0FQUBAAEhQKEFRFWFRfTUVTU0FHRV9BUFAQARIXChNSRU1PVEVfSEFSRFdBUkVfQVBQEAISEAoMUE9TSVRJT05fQVBQEAMSEAoMTk9ERUlORk9fQVBQEAQSDwoLUk9VVElOR19BUFAQBRINCglBRE1JTl9BUFAQBhIfChtURVhUX01FU1NBR0VfQ09NUFJFU1NFRF9BUFAQBxIQCgxXQVlQT0lOVF9BUFAQCBINCglBVURJT19BUFAQCRIYChRERVRFQ1RJT05fU0VOU09SX0FQUBAKEg0KCUFMRVJUX0FQUBALEhgKFEtFWV9WRVJJRklDQVRJT05fQVBQEAwSDQoJUkVQTFlfQVBQECASEQoNSVBfVFVOTkVMX0FQUBAhEhIKDlBBWENPVU5URVJfQVBQECISDgoKU0VSSUFMX0FQUBBAEhUKEVNUT1JFX0ZPUldBUkRfQVBQEEESEgoOUkFOR0VfVEVTVF9BUFAQQhIRCg1URUxFTUVUUllfQVBQEEMSCwoHWlBTX0FQUBBEEhEKDVNJTVVMQVRPUl9BUFAQRRISCg5UUkFDRVJPVVRFX0FQUBBGEhQKEE5FSUdIQk9SSU5GT19BUFAQRxIPCgtBVEFLX1BMVUdJThBIEhIKDk1BUF9SRVBPUlRfQVBQEEkSEwoPUE9XRVJTVFJFU1NfQVBQEEoSGAoUUkVUSUNVTFVNX1RVTk5FTF9BUFAQTBIQCgtQUklWQVRFX0FQUBCAAhITCg5BVEFLX0ZPUldBUkRFUhCBAhIICgNNQVgQ/wNCXQoTY29tLmdlZWtzdmlsbGUubWVzaEIIUG9ydG51bXNaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), ps = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN_APP = 0] = "UNKNOWN_APP", e[e.TEXT_MESSAGE_APP = 1] = "TEXT_MESSAGE_APP", e[e.REMOTE_HARDWARE_APP = 2] = "REMOTE_HARDWARE_APP", e[e.POSITION_APP = 3] = "POSITION_APP", e[e.NODEINFO_APP = 4] = "NODEINFO_APP", e[e.ROUTING_APP = 5] = "ROUTING_APP", e[e.ADMIN_APP = 6] = "ADMIN_APP", e[e.TEXT_MESSAGE_COMPRESSED_APP = 7] = "TEXT_MESSAGE_COMPRESSED_APP", e[e.WAYPOINT_APP = 8] = "WAYPOINT_APP", e[e.AUDIO_APP = 9] = "AUDIO_APP", e[e.DETECTION_SENSOR_APP = 10] = "DETECTION_SENSOR_APP", e[e.ALERT_APP = 11] = "ALERT_APP", e[e.KEY_VERIFICATION_APP = 12] = "KEY_VERIFICATION_APP", e[e.REPLY_APP = 32] = "REPLY_APP", e[e.IP_TUNNEL_APP = 33] = "IP_TUNNEL_APP", e[e.PAXCOUNTER_APP = 34] = "PAXCOUNTER_APP", e[e.SERIAL_APP = 64] = "SERIAL_APP", e[e.STORE_FORWARD_APP = 65] = "STORE_FORWARD_APP", e[e.RANGE_TEST_APP = 66] = "RANGE_TEST_APP", e[e.TELEMETRY_APP = 67] = "TELEMETRY_APP", e[e.ZPS_APP = 68] = "ZPS_APP", e[e.SIMULATOR_APP = 69] = "SIMULATOR_APP", e[e.TRACEROUTE_APP = 70] = "TRACEROUTE_APP", e[e.NEIGHBORINFO_APP = 71] = "NEIGHBORINFO_APP", e[e.ATAK_PLUGIN = 72] = "ATAK_PLUGIN", e[e.MAP_REPORT_APP = 73] = "MAP_REPORT_APP", e[e.POWERSTRESS_APP = 74] = "POWERSTRESS_APP", e[e.RETICULUM_TUNNEL_APP = 76] = "RETICULUM_TUNNEL_APP", e[e.PRIVATE_APP = 256] = "PRIVATE_APP", e[e.ATAK_FORWARDER = 257] = "ATAK_FORWARDER", e[e.MAX = 511] = "MAX", e;
}({}), ms = /* @__PURE__ */ N(fs, 0), hs = E({
	AirQualityMetricsSchema: () => ys,
	DeviceMetricsSchema: () => gs,
	EnvironmentMetricsSchema: () => _s,
	HealthMetricsSchema: () => xs,
	HostMetricsSchema: () => Ss,
	LocalStatsSchema: () => bs,
	Nau7802ConfigSchema: () => ws,
	PowerMetricsSchema: () => vs,
	TelemetrySchema: () => Cs,
	TelemetrySensorType: () => Ts,
	TelemetrySensorTypeSchema: () => Es,
	file_telemetry: () => B
}), B = /* @__PURE__ */ F("Cg90ZWxlbWV0cnkucHJvdG8SCm1lc2h0YXN0aWMi8wEKDURldmljZU1ldHJpY3MSGgoNYmF0dGVyeV9sZXZlbBgBIAEoDUgAiAEBEhQKB3ZvbHRhZ2UYAiABKAJIAYgBARIgChNjaGFubmVsX3V0aWxpemF0aW9uGAMgASgCSAKIAQESGAoLYWlyX3V0aWxfdHgYBCABKAJIA4gBARIbCg51cHRpbWVfc2Vjb25kcxgFIAEoDUgEiAEBQhAKDl9iYXR0ZXJ5X2xldmVsQgoKCF92b2x0YWdlQhYKFF9jaGFubmVsX3V0aWxpemF0aW9uQg4KDF9haXJfdXRpbF90eEIRCg9fdXB0aW1lX3NlY29uZHMiggcKEkVudmlyb25tZW50TWV0cmljcxIYCgt0ZW1wZXJhdHVyZRgBIAEoAkgAiAEBEh4KEXJlbGF0aXZlX2h1bWlkaXR5GAIgASgCSAGIAQESIAoTYmFyb21ldHJpY19wcmVzc3VyZRgDIAEoAkgCiAEBEhsKDmdhc19yZXNpc3RhbmNlGAQgASgCSAOIAQESFAoHdm9sdGFnZRgFIAEoAkgEiAEBEhQKB2N1cnJlbnQYBiABKAJIBYgBARIQCgNpYXEYByABKA1IBogBARIVCghkaXN0YW5jZRgIIAEoAkgHiAEBEhAKA2x1eBgJIAEoAkgIiAEBEhYKCXdoaXRlX2x1eBgKIAEoAkgJiAEBEhMKBmlyX2x1eBgLIAEoAkgKiAEBEhMKBnV2X2x1eBgMIAEoAkgLiAEBEhsKDndpbmRfZGlyZWN0aW9uGA0gASgNSAyIAQESFwoKd2luZF9zcGVlZBgOIAEoAkgNiAEBEhMKBndlaWdodBgPIAEoAkgOiAEBEhYKCXdpbmRfZ3VzdBgQIAEoAkgPiAEBEhYKCXdpbmRfbHVsbBgRIAEoAkgQiAEBEhYKCXJhZGlhdGlvbhgSIAEoAkgRiAEBEhgKC3JhaW5mYWxsXzFoGBMgASgCSBKIAQESGQoMcmFpbmZhbGxfMjRoGBQgASgCSBOIAQESGgoNc29pbF9tb2lzdHVyZRgVIAEoDUgUiAEBEh0KEHNvaWxfdGVtcGVyYXR1cmUYFiABKAJIFYgBAUIOCgxfdGVtcGVyYXR1cmVCFAoSX3JlbGF0aXZlX2h1bWlkaXR5QhYKFF9iYXJvbWV0cmljX3ByZXNzdXJlQhEKD19nYXNfcmVzaXN0YW5jZUIKCghfdm9sdGFnZUIKCghfY3VycmVudEIGCgRfaWFxQgsKCV9kaXN0YW5jZUIGCgRfbHV4QgwKCl93aGl0ZV9sdXhCCQoHX2lyX2x1eEIJCgdfdXZfbHV4QhEKD193aW5kX2RpcmVjdGlvbkINCgtfd2luZF9zcGVlZEIJCgdfd2VpZ2h0QgwKCl93aW5kX2d1c3RCDAoKX3dpbmRfbHVsbEIMCgpfcmFkaWF0aW9uQg4KDF9yYWluZmFsbF8xaEIPCg1fcmFpbmZhbGxfMjRoQhAKDl9zb2lsX21vaXN0dXJlQhMKEV9zb2lsX3RlbXBlcmF0dXJlIooCCgxQb3dlck1ldHJpY3MSGAoLY2gxX3ZvbHRhZ2UYASABKAJIAIgBARIYCgtjaDFfY3VycmVudBgCIAEoAkgBiAEBEhgKC2NoMl92b2x0YWdlGAMgASgCSAKIAQESGAoLY2gyX2N1cnJlbnQYBCABKAJIA4gBARIYCgtjaDNfdm9sdGFnZRgFIAEoAkgEiAEBEhgKC2NoM19jdXJyZW50GAYgASgCSAWIAQFCDgoMX2NoMV92b2x0YWdlQg4KDF9jaDFfY3VycmVudEIOCgxfY2gyX3ZvbHRhZ2VCDgoMX2NoMl9jdXJyZW50Qg4KDF9jaDNfdm9sdGFnZUIOCgxfY2gzX2N1cnJlbnQihQUKEUFpclF1YWxpdHlNZXRyaWNzEhoKDXBtMTBfc3RhbmRhcmQYASABKA1IAIgBARIaCg1wbTI1X3N0YW5kYXJkGAIgASgNSAGIAQESGwoOcG0xMDBfc3RhbmRhcmQYAyABKA1IAogBARIfChJwbTEwX2Vudmlyb25tZW50YWwYBCABKA1IA4gBARIfChJwbTI1X2Vudmlyb25tZW50YWwYBSABKA1IBIgBARIgChNwbTEwMF9lbnZpcm9ubWVudGFsGAYgASgNSAWIAQESGwoOcGFydGljbGVzXzAzdW0YByABKA1IBogBARIbCg5wYXJ0aWNsZXNfMDV1bRgIIAEoDUgHiAEBEhsKDnBhcnRpY2xlc18xMHVtGAkgASgNSAiIAQESGwoOcGFydGljbGVzXzI1dW0YCiABKA1ICYgBARIbCg5wYXJ0aWNsZXNfNTB1bRgLIAEoDUgKiAEBEhwKD3BhcnRpY2xlc18xMDB1bRgMIAEoDUgLiAEBEhAKA2NvMhgNIAEoDUgMiAEBQhAKDl9wbTEwX3N0YW5kYXJkQhAKDl9wbTI1X3N0YW5kYXJkQhEKD19wbTEwMF9zdGFuZGFyZEIVChNfcG0xMF9lbnZpcm9ubWVudGFsQhUKE19wbTI1X2Vudmlyb25tZW50YWxCFgoUX3BtMTAwX2Vudmlyb25tZW50YWxCEQoPX3BhcnRpY2xlc18wM3VtQhEKD19wYXJ0aWNsZXNfMDV1bUIRCg9fcGFydGljbGVzXzEwdW1CEQoPX3BhcnRpY2xlc18yNXVtQhEKD19wYXJ0aWNsZXNfNTB1bUISChBfcGFydGljbGVzXzEwMHVtQgYKBF9jbzIi0gIKCkxvY2FsU3RhdHMSFgoOdXB0aW1lX3NlY29uZHMYASABKA0SGwoTY2hhbm5lbF91dGlsaXphdGlvbhgCIAEoAhITCgthaXJfdXRpbF90eBgDIAEoAhIWCg5udW1fcGFja2V0c190eBgEIAEoDRIWCg5udW1fcGFja2V0c19yeBgFIAEoDRIaChJudW1fcGFja2V0c19yeF9iYWQYBiABKA0SGAoQbnVtX29ubGluZV9ub2RlcxgHIAEoDRIXCg9udW1fdG90YWxfbm9kZXMYCCABKA0SEwoLbnVtX3J4X2R1cGUYCSABKA0SFAoMbnVtX3R4X3JlbGF5GAogASgNEh0KFW51bV90eF9yZWxheV9jYW5jZWxlZBgLIAEoDRIYChBoZWFwX3RvdGFsX2J5dGVzGAwgASgNEhcKD2hlYXBfZnJlZV9ieXRlcxgNIAEoDSJ7Cg1IZWFsdGhNZXRyaWNzEhYKCWhlYXJ0X2JwbRgBIAEoDUgAiAEBEhEKBHNwTzIYAiABKA1IAYgBARIYCgt0ZW1wZXJhdHVyZRgDIAEoAkgCiAEBQgwKCl9oZWFydF9icG1CBwoFX3NwTzJCDgoMX3RlbXBlcmF0dXJlIpECCgtIb3N0TWV0cmljcxIWCg51cHRpbWVfc2Vjb25kcxgBIAEoDRIVCg1mcmVlbWVtX2J5dGVzGAIgASgEEhcKD2Rpc2tmcmVlMV9ieXRlcxgDIAEoBBIcCg9kaXNrZnJlZTJfYnl0ZXMYBCABKARIAIgBARIcCg9kaXNrZnJlZTNfYnl0ZXMYBSABKARIAYgBARINCgVsb2FkMRgGIAEoDRINCgVsb2FkNRgHIAEoDRIOCgZsb2FkMTUYCCABKA0SGAoLdXNlcl9zdHJpbmcYCSABKAlIAogBAUISChBfZGlza2ZyZWUyX2J5dGVzQhIKEF9kaXNrZnJlZTNfYnl0ZXNCDgoMX3VzZXJfc3RyaW5nIp4DCglUZWxlbWV0cnkSDAoEdGltZRgBIAEoBxIzCg5kZXZpY2VfbWV0cmljcxgCIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljc0gAEj0KE2Vudmlyb25tZW50X21ldHJpY3MYAyABKAsyHi5tZXNodGFzdGljLkVudmlyb25tZW50TWV0cmljc0gAEjwKE2Fpcl9xdWFsaXR5X21ldHJpY3MYBCABKAsyHS5tZXNodGFzdGljLkFpclF1YWxpdHlNZXRyaWNzSAASMQoNcG93ZXJfbWV0cmljcxgFIAEoCzIYLm1lc2h0YXN0aWMuUG93ZXJNZXRyaWNzSAASLQoLbG9jYWxfc3RhdHMYBiABKAsyFi5tZXNodGFzdGljLkxvY2FsU3RhdHNIABIzCg5oZWFsdGhfbWV0cmljcxgHIAEoCzIZLm1lc2h0YXN0aWMuSGVhbHRoTWV0cmljc0gAEi8KDGhvc3RfbWV0cmljcxgIIAEoCzIXLm1lc2h0YXN0aWMuSG9zdE1ldHJpY3NIAEIJCgd2YXJpYW50Ij4KDU5hdTc4MDJDb25maWcSEgoKemVyb09mZnNldBgBIAEoBRIZChFjYWxpYnJhdGlvbkZhY3RvchgCIAEoAiqsBAoTVGVsZW1ldHJ5U2Vuc29yVHlwZRIQCgxTRU5TT1JfVU5TRVQQABIKCgZCTUUyODAQARIKCgZCTUU2ODAQAhILCgdNQ1A5ODA4EAMSCgoGSU5BMjYwEAQSCgoGSU5BMjE5EAUSCgoGQk1QMjgwEAYSCQoFU0hUQzMQBxIJCgVMUFMyMhAIEgsKB1FNQzYzMTAQCRILCgdRTUk4NjU4EAoSDAoIUU1DNTg4M0wQCxIJCgVTSFQzMRAMEgwKCFBNU0EwMDNJEA0SCwoHSU5BMzIyMRAOEgoKBkJNUDA4NRAPEgwKCFJDV0w5NjIwEBASCQoFU0hUNFgQERIMCghWRU1MNzcwMBASEgwKCE1MWDkwNjMyEBMSCwoHT1BUMzAwMRAUEgwKCExUUjM5MFVWEBUSDgoKVFNMMjU5MTFGThAWEgkKBUFIVDEwEBcSEAoMREZST0JPVF9MQVJLEBgSCwoHTkFVNzgwMhAZEgoKBkJNUDNYWBAaEgwKCElDTTIwOTQ4EBsSDAoITUFYMTcwNDgQHBIRCg1DVVNUT01fU0VOU09SEB0SDAoITUFYMzAxMDIQHhIMCghNTFg5MDYxNBAfEgkKBVNDRDRYECASCwoHUkFEU0VOUxAhEgoKBklOQTIyNhAiEhAKDERGUk9CT1RfUkFJThAjEgoKBkRQUzMxMBAkEgwKCFJBSzEyMDM1ECUSDAoITUFYMTcyNjEQJhILCgdQQ1QyMDc1ECdCZAoTY29tLmdlZWtzdmlsbGUubWVzaEIPVGVsZW1ldHJ5UHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), gs = /* @__PURE__ */ I(B, 0), _s = /* @__PURE__ */ I(B, 1), vs = /* @__PURE__ */ I(B, 2), ys = /* @__PURE__ */ I(B, 3), bs = /* @__PURE__ */ I(B, 4), xs = /* @__PURE__ */ I(B, 5), Ss = /* @__PURE__ */ I(B, 6), Cs = /* @__PURE__ */ I(B, 7), ws = /* @__PURE__ */ I(B, 8), Ts = /* @__PURE__ */ function(e) {
	return e[e.SENSOR_UNSET = 0] = "SENSOR_UNSET", e[e.BME280 = 1] = "BME280", e[e.BME680 = 2] = "BME680", e[e.MCP9808 = 3] = "MCP9808", e[e.INA260 = 4] = "INA260", e[e.INA219 = 5] = "INA219", e[e.BMP280 = 6] = "BMP280", e[e.SHTC3 = 7] = "SHTC3", e[e.LPS22 = 8] = "LPS22", e[e.QMC6310 = 9] = "QMC6310", e[e.QMI8658 = 10] = "QMI8658", e[e.QMC5883L = 11] = "QMC5883L", e[e.SHT31 = 12] = "SHT31", e[e.PMSA003I = 13] = "PMSA003I", e[e.INA3221 = 14] = "INA3221", e[e.BMP085 = 15] = "BMP085", e[e.RCWL9620 = 16] = "RCWL9620", e[e.SHT4X = 17] = "SHT4X", e[e.VEML7700 = 18] = "VEML7700", e[e.MLX90632 = 19] = "MLX90632", e[e.OPT3001 = 20] = "OPT3001", e[e.LTR390UV = 21] = "LTR390UV", e[e.TSL25911FN = 22] = "TSL25911FN", e[e.AHT10 = 23] = "AHT10", e[e.DFROBOT_LARK = 24] = "DFROBOT_LARK", e[e.NAU7802 = 25] = "NAU7802", e[e.BMP3XX = 26] = "BMP3XX", e[e.ICM20948 = 27] = "ICM20948", e[e.MAX17048 = 28] = "MAX17048", e[e.CUSTOM_SENSOR = 29] = "CUSTOM_SENSOR", e[e.MAX30102 = 30] = "MAX30102", e[e.MLX90614 = 31] = "MLX90614", e[e.SCD4X = 32] = "SCD4X", e[e.RADSENS = 33] = "RADSENS", e[e.INA226 = 34] = "INA226", e[e.DFROBOT_RAIN = 35] = "DFROBOT_RAIN", e[e.DPS310 = 36] = "DPS310", e[e.RAK12035 = 37] = "RAK12035", e[e.MAX17261 = 38] = "MAX17261", e[e.PCT2075 = 39] = "PCT2075", e;
}({}), Es = /* @__PURE__ */ N(B, 0), V = E({
	XModemSchema: () => Os,
	XModem_Control: () => ks,
	XModem_ControlSchema: () => As,
	file_xmodem: () => Ds
}), Ds = /* @__PURE__ */ F("Cgx4bW9kZW0ucHJvdG8SCm1lc2h0YXN0aWMitgEKBlhNb2RlbRIrCgdjb250cm9sGAEgASgOMhoubWVzaHRhc3RpYy5YTW9kZW0uQ29udHJvbBILCgNzZXEYAiABKA0SDQoFY3JjMTYYAyABKA0SDgoGYnVmZmVyGAQgASgMIlMKB0NvbnRyb2wSBwoDTlVMEAASBwoDU09IEAESBwoDU1RYEAISBwoDRU9UEAQSBwoDQUNLEAYSBwoDTkFLEBUSBwoDQ0FOEBgSCQoFQ1RSTFoQGkJhChNjb20uZ2Vla3N2aWxsZS5tZXNoQgxYbW9kZW1Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Os = /* @__PURE__ */ I(Ds, 0), ks = /* @__PURE__ */ function(e) {
	return e[e.NUL = 0] = "NUL", e[e.SOH = 1] = "SOH", e[e.STX = 2] = "STX", e[e.EOT = 4] = "EOT", e[e.ACK = 6] = "ACK", e[e.NAK = 21] = "NAK", e[e.CAN = 24] = "CAN", e[e.CTRLZ = 26] = "CTRLZ", e;
}({}), As = /* @__PURE__ */ N(Ds, 0, 0), H = E({
	ChunkedPayloadResponseSchema: () => yc,
	ChunkedPayloadSchema: () => _c,
	ClientNotificationSchema: () => rc,
	CompressedSchema: () => dc,
	Constants: () => Sc,
	ConstantsSchema: () => Cc,
	CriticalErrorCode: () => wc,
	CriticalErrorCodeSchema: () => Tc,
	DataSchema: () => Vs,
	DeviceMetadataSchema: () => mc,
	DuplicatedPublicKeySchema: () => sc,
	ExcludedModules: () => Ec,
	ExcludedModulesSchema: () => Dc,
	FileInfoSchema: () => lc,
	FromRadioSchema: () => nc,
	HardwareModel: () => bc,
	HardwareModelSchema: () => xc,
	HeartbeatSchema: () => hc,
	KeyVerificationFinalSchema: () => oc,
	KeyVerificationNumberInformSchema: () => ic,
	KeyVerificationNumberRequestSchema: () => ac,
	KeyVerificationSchema: () => Hs,
	LogRecordSchema: () => Qs,
	LogRecord_Level: () => $s,
	LogRecord_LevelSchema: () => ec,
	LowEntropyKeySchema: () => cc,
	MeshPacketSchema: () => Gs,
	MeshPacket_Delayed: () => Js,
	MeshPacket_DelayedSchema: () => Ys,
	MeshPacket_Priority: () => Ks,
	MeshPacket_PrioritySchema: () => qs,
	MqttClientProxyMessageSchema: () => Ws,
	MyNodeInfoSchema: () => Zs,
	NeighborInfoSchema: () => fc,
	NeighborSchema: () => pc,
	NodeInfoSchema: () => Xs,
	NodeRemoteHardwarePinSchema: () => gc,
	PositionSchema: () => js,
	Position_AltSource: () => Ps,
	Position_AltSourceSchema: () => Fs,
	Position_LocSource: () => Ms,
	Position_LocSourceSchema: () => Ns,
	QueueStatusSchema: () => tc,
	RouteDiscoverySchema: () => Ls,
	RoutingSchema: () => Rs,
	Routing_Error: () => zs,
	Routing_ErrorSchema: () => Bs,
	ToRadioSchema: () => uc,
	UserSchema: () => Is,
	WaypointSchema: () => Us,
	file_mesh: () => U,
	resend_chunksSchema: () => vc
}), U = /* @__PURE__ */ F("CgptZXNoLnByb3RvEgptZXNodGFzdGljIocHCghQb3NpdGlvbhIXCgpsYXRpdHVkZV9pGAEgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAiABKA9IAYgBARIVCghhbHRpdHVkZRgDIAEoBUgCiAEBEgwKBHRpbWUYBCABKAcSNwoPbG9jYXRpb25fc291cmNlGAUgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5Mb2NTb3VyY2USNwoPYWx0aXR1ZGVfc291cmNlGAYgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5BbHRTb3VyY2USEQoJdGltZXN0YW1wGAcgASgHEh8KF3RpbWVzdGFtcF9taWxsaXNfYWRqdXN0GAggASgFEhkKDGFsdGl0dWRlX2hhZRgJIAEoEUgDiAEBEigKG2FsdGl0dWRlX2dlb2lkYWxfc2VwYXJhdGlvbhgKIAEoEUgEiAEBEgwKBFBET1AYCyABKA0SDAoESERPUBgMIAEoDRIMCgRWRE9QGA0gASgNEhQKDGdwc19hY2N1cmFjeRgOIAEoDRIZCgxncm91bmRfc3BlZWQYDyABKA1IBYgBARIZCgxncm91bmRfdHJhY2sYECABKA1IBogBARITCgtmaXhfcXVhbGl0eRgRIAEoDRIQCghmaXhfdHlwZRgSIAEoDRIUCgxzYXRzX2luX3ZpZXcYEyABKA0SEQoJc2Vuc29yX2lkGBQgASgNEhMKC25leHRfdXBkYXRlGBUgASgNEhIKCnNlcV9udW1iZXIYFiABKA0SFgoOcHJlY2lzaW9uX2JpdHMYFyABKA0iTgoJTG9jU291cmNlEg0KCUxPQ19VTlNFVBAAEg4KCkxPQ19NQU5VQUwQARIQCgxMT0NfSU5URVJOQUwQAhIQCgxMT0NfRVhURVJOQUwQAyJiCglBbHRTb3VyY2USDQoJQUxUX1VOU0VUEAASDgoKQUxUX01BTlVBTBABEhAKDEFMVF9JTlRFUk5BTBACEhAKDEFMVF9FWFRFUk5BTBADEhIKDkFMVF9CQVJPTUVUUklDEARCDQoLX2xhdGl0dWRlX2lCDgoMX2xvbmdpdHVkZV9pQgsKCV9hbHRpdHVkZUIPCg1fYWx0aXR1ZGVfaGFlQh4KHF9hbHRpdHVkZV9nZW9pZGFsX3NlcGFyYXRpb25CDwoNX2dyb3VuZF9zcGVlZEIPCg1fZ3JvdW5kX3RyYWNrIooCCgRVc2VyEgoKAmlkGAEgASgJEhEKCWxvbmdfbmFtZRgCIAEoCRISCgpzaG9ydF9uYW1lGAMgASgJEhMKB21hY2FkZHIYBCABKAxCAhgBEisKCGh3X21vZGVsGAUgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhMKC2lzX2xpY2Vuc2VkGAYgASgIEjIKBHJvbGUYByABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRISCgpwdWJsaWNfa2V5GAggASgMEhwKD2lzX3VubWVzc2FnYWJsZRgJIAEoCEgAiAEBQhIKEF9pc191bm1lc3NhZ2FibGUiWgoOUm91dGVEaXNjb3ZlcnkSDQoFcm91dGUYASADKAcSEwoLc25yX3Rvd2FyZHMYAiADKAUSEgoKcm91dGVfYmFjaxgDIAMoBxIQCghzbnJfYmFjaxgEIAMoBSLiAwoHUm91dGluZxIzCg1yb3V0ZV9yZXF1ZXN0GAEgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKC3JvdXRlX3JlcGx5GAIgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKDGVycm9yX3JlYXNvbhgDIAEoDjIZLm1lc2h0YXN0aWMuUm91dGluZy5FcnJvckgAIrACCgVFcnJvchIICgROT05FEAASDAoITk9fUk9VVEUQARILCgdHT1RfTkFLEAISCwoHVElNRU9VVBADEhAKDE5PX0lOVEVSRkFDRRAEEhIKDk1BWF9SRVRSQU5TTUlUEAUSDgoKTk9fQ0hBTk5FTBAGEg0KCVRPT19MQVJHRRAHEg8KC05PX1JFU1BPTlNFEAgSFAoQRFVUWV9DWUNMRV9MSU1JVBAJEg8KC0JBRF9SRVFVRVNUECASEgoOTk9UX0FVVEhPUklaRUQQIRIOCgpQS0lfRkFJTEVEECISFgoSUEtJX1VOS05PV05fUFVCS0VZECMSGQoVQURNSU5fQkFEX1NFU1NJT05fS0VZECQSIQodQURNSU5fUFVCTElDX0tFWV9VTkFVVEhPUklaRUQQJUIJCgd2YXJpYW50IssBCgREYXRhEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDwoHcGF5bG9hZBgCIAEoDBIVCg13YW50X3Jlc3BvbnNlGAMgASgIEgwKBGRlc3QYBCABKAcSDgoGc291cmNlGAUgASgHEhIKCnJlcXVlc3RfaWQYBiABKAcSEAoIcmVwbHlfaWQYByABKAcSDQoFZW1vamkYCCABKAcSFQoIYml0ZmllbGQYCSABKA1IAIgBAUILCglfYml0ZmllbGQiPgoPS2V5VmVyaWZpY2F0aW9uEg0KBW5vbmNlGAEgASgEEg0KBWhhc2gxGAIgASgMEg0KBWhhc2gyGAMgASgMIrwBCghXYXlwb2ludBIKCgJpZBgBIAEoDRIXCgpsYXRpdHVkZV9pGAIgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAyABKA9IAYgBARIOCgZleHBpcmUYBCABKA0SEQoJbG9ja2VkX3RvGAUgASgNEgwKBG5hbWUYBiABKAkSEwoLZGVzY3JpcHRpb24YByABKAkSDAoEaWNvbhgIIAEoB0INCgtfbGF0aXR1ZGVfaUIOCgxfbG9uZ2l0dWRlX2kibAoWTXF0dENsaWVudFByb3h5TWVzc2FnZRINCgV0b3BpYxgBIAEoCRIOCgRkYXRhGAIgASgMSAASDgoEdGV4dBgDIAEoCUgAEhAKCHJldGFpbmVkGAQgASgIQhEKD3BheWxvYWRfdmFyaWFudCKbBQoKTWVzaFBhY2tldBIMCgRmcm9tGAEgASgHEgoKAnRvGAIgASgHEg8KB2NoYW5uZWwYAyABKA0SIwoHZGVjb2RlZBgEIAEoCzIQLm1lc2h0YXN0aWMuRGF0YUgAEhMKCWVuY3J5cHRlZBgFIAEoDEgAEgoKAmlkGAYgASgHEg8KB3J4X3RpbWUYByABKAcSDgoGcnhfc25yGAggASgCEhEKCWhvcF9saW1pdBgJIAEoDRIQCgh3YW50X2FjaxgKIAEoCBIxCghwcmlvcml0eRgLIAEoDjIfLm1lc2h0YXN0aWMuTWVzaFBhY2tldC5Qcmlvcml0eRIPCgdyeF9yc3NpGAwgASgFEjMKB2RlbGF5ZWQYDSABKA4yHi5tZXNodGFzdGljLk1lc2hQYWNrZXQuRGVsYXllZEICGAESEAoIdmlhX21xdHQYDiABKAgSEQoJaG9wX3N0YXJ0GA8gASgNEhIKCnB1YmxpY19rZXkYECABKAwSFQoNcGtpX2VuY3J5cHRlZBgRIAEoCBIQCghuZXh0X2hvcBgSIAEoDRISCgpyZWxheV9ub2RlGBMgASgNEhAKCHR4X2FmdGVyGBQgASgNIn4KCFByaW9yaXR5EgkKBVVOU0VUEAASBwoDTUlOEAESDgoKQkFDS0dST1VORBAKEgsKB0RFRkFVTFQQQBIMCghSRUxJQUJMRRBGEgwKCFJFU1BPTlNFEFASCAoESElHSBBkEgkKBUFMRVJUEG4SBwoDQUNLEHgSBwoDTUFYEH8iQgoHRGVsYXllZBIMCghOT19ERUxBWRAAEhUKEURFTEFZRURfQlJPQURDQVNUEAESEgoOREVMQVlFRF9ESVJFQ1QQAkIRCg9wYXlsb2FkX3ZhcmlhbnQixwIKCE5vZGVJbmZvEgsKA251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEiYKCHBvc2l0aW9uGAMgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbhILCgNzbnIYBCABKAISEgoKbGFzdF9oZWFyZBgFIAEoBxIxCg5kZXZpY2VfbWV0cmljcxgGIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljcxIPCgdjaGFubmVsGAcgASgNEhAKCHZpYV9tcXR0GAggASgIEhYKCWhvcHNfYXdheRgJIAEoDUgAiAEBEhMKC2lzX2Zhdm9yaXRlGAogASgIEhIKCmlzX2lnbm9yZWQYCyABKAgSIAoYaXNfa2V5X21hbnVhbGx5X3ZlcmlmaWVkGAwgASgIQgwKCl9ob3BzX2F3YXkidAoKTXlOb2RlSW5mbxITCgtteV9ub2RlX251bRgBIAEoDRIUCgxyZWJvb3RfY291bnQYCCABKA0SFwoPbWluX2FwcF92ZXJzaW9uGAsgASgNEhEKCWRldmljZV9pZBgMIAEoDBIPCgdwaW9fZW52GA0gASgJIsABCglMb2dSZWNvcmQSDwoHbWVzc2FnZRgBIAEoCRIMCgR0aW1lGAIgASgHEg4KBnNvdXJjZRgDIAEoCRIqCgVsZXZlbBgEIAEoDjIbLm1lc2h0YXN0aWMuTG9nUmVjb3JkLkxldmVsIlgKBUxldmVsEgkKBVVOU0VUEAASDAoIQ1JJVElDQUwQMhIJCgVFUlJPUhAoEgsKB1dBUk5JTkcQHhIICgRJTkZPEBQSCQoFREVCVUcQChIJCgVUUkFDRRAFIlAKC1F1ZXVlU3RhdHVzEgsKA3JlcxgBIAEoBRIMCgRmcmVlGAIgASgNEg4KBm1heGxlbhgDIAEoDRIWCg5tZXNoX3BhY2tldF9pZBgEIAEoDSL5BQoJRnJvbVJhZGlvEgoKAmlkGAEgASgNEigKBnBhY2tldBgCIAEoCzIWLm1lc2h0YXN0aWMuTWVzaFBhY2tldEgAEikKB215X2luZm8YAyABKAsyFi5tZXNodGFzdGljLk15Tm9kZUluZm9IABIpCglub2RlX2luZm8YBCABKAsyFC5tZXNodGFzdGljLk5vZGVJbmZvSAASJAoGY29uZmlnGAUgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABIrCgpsb2dfcmVjb3JkGAYgASgLMhUubWVzaHRhc3RpYy5Mb2dSZWNvcmRIABIcChJjb25maWdfY29tcGxldGVfaWQYByABKA1IABISCghyZWJvb3RlZBgIIAEoCEgAEjAKDG1vZHVsZUNvbmZpZxgJIAEoCzIYLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnSAASJgoHY2hhbm5lbBgKIAEoCzITLm1lc2h0YXN0aWMuQ2hhbm5lbEgAEi4KC3F1ZXVlU3RhdHVzGAsgASgLMhcubWVzaHRhc3RpYy5RdWV1ZVN0YXR1c0gAEioKDHhtb2RlbVBhY2tldBgMIAEoCzISLm1lc2h0YXN0aWMuWE1vZGVtSAASLgoIbWV0YWRhdGEYDSABKAsyGi5tZXNodGFzdGljLkRldmljZU1ldGFkYXRhSAASRAoWbXF0dENsaWVudFByb3h5TWVzc2FnZRgOIAEoCzIiLm1lc2h0YXN0aWMuTXF0dENsaWVudFByb3h5TWVzc2FnZUgAEigKCGZpbGVJbmZvGA8gASgLMhQubWVzaHRhc3RpYy5GaWxlSW5mb0gAEjwKEmNsaWVudE5vdGlmaWNhdGlvbhgQIAEoCzIeLm1lc2h0YXN0aWMuQ2xpZW50Tm90aWZpY2F0aW9uSAASNAoOZGV2aWNldWlDb25maWcYESABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSABCEQoPcGF5bG9hZF92YXJpYW50IvoDChJDbGllbnROb3RpZmljYXRpb24SFQoIcmVwbHlfaWQYASABKA1IAYgBARIMCgR0aW1lGAIgASgHEioKBWxldmVsGAMgASgOMhsubWVzaHRhc3RpYy5Mb2dSZWNvcmQuTGV2ZWwSDwoHbWVzc2FnZRgEIAEoCRJRCh5rZXlfdmVyaWZpY2F0aW9uX251bWJlcl9pbmZvcm0YCyABKAsyJy5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlckluZm9ybUgAElMKH2tleV92ZXJpZmljYXRpb25fbnVtYmVyX3JlcXVlc3QYDCABKAsyKC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlclJlcXVlc3RIABJCChZrZXlfdmVyaWZpY2F0aW9uX2ZpbmFsGA0gASgLMiAubWVzaHRhc3RpYy5LZXlWZXJpZmljYXRpb25GaW5hbEgAEkAKFWR1cGxpY2F0ZWRfcHVibGljX2tleRgOIAEoCzIfLm1lc2h0YXN0aWMuRHVwbGljYXRlZFB1YmxpY0tleUgAEjQKD2xvd19lbnRyb3B5X2tleRgPIAEoCzIZLm1lc2h0YXN0aWMuTG93RW50cm9weUtleUgAQhEKD3BheWxvYWRfdmFyaWFudEILCglfcmVwbHlfaWQiXgobS2V5VmVyaWZpY2F0aW9uTnVtYmVySW5mb3JtEg0KBW5vbmNlGAEgASgEEhcKD3JlbW90ZV9sb25nbmFtZRgCIAEoCRIXCg9zZWN1cml0eV9udW1iZXIYAyABKA0iRgocS2V5VmVyaWZpY2F0aW9uTnVtYmVyUmVxdWVzdBINCgVub25jZRgBIAEoBBIXCg9yZW1vdGVfbG9uZ25hbWUYAiABKAkicQoUS2V5VmVyaWZpY2F0aW9uRmluYWwSDQoFbm9uY2UYASABKAQSFwoPcmVtb3RlX2xvbmduYW1lGAIgASgJEhAKCGlzU2VuZGVyGAMgASgIEh8KF3ZlcmlmaWNhdGlvbl9jaGFyYWN0ZXJzGAQgASgJIhUKE0R1cGxpY2F0ZWRQdWJsaWNLZXkiDwoNTG93RW50cm9weUtleSIxCghGaWxlSW5mbxIRCglmaWxlX25hbWUYASABKAkSEgoKc2l6ZV9ieXRlcxgCIAEoDSKUAgoHVG9SYWRpbxIoCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXRIABIYCg53YW50X2NvbmZpZ19pZBgDIAEoDUgAEhQKCmRpc2Nvbm5lY3QYBCABKAhIABIqCgx4bW9kZW1QYWNrZXQYBSABKAsyEi5tZXNodGFzdGljLlhNb2RlbUgAEkQKFm1xdHRDbGllbnRQcm94eU1lc3NhZ2UYBiABKAsyIi5tZXNodGFzdGljLk1xdHRDbGllbnRQcm94eU1lc3NhZ2VIABIqCgloZWFydGJlYXQYByABKAsyFS5tZXNodGFzdGljLkhlYXJ0YmVhdEgAQhEKD3BheWxvYWRfdmFyaWFudCJACgpDb21wcmVzc2VkEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDAoEZGF0YRgCIAEoDCKHAQoMTmVpZ2hib3JJbmZvEg8KB25vZGVfaWQYASABKA0SFwoPbGFzdF9zZW50X2J5X2lkGAIgASgNEiQKHG5vZGVfYnJvYWRjYXN0X2ludGVydmFsX3NlY3MYAyABKA0SJwoJbmVpZ2hib3JzGAQgAygLMhQubWVzaHRhc3RpYy5OZWlnaGJvciJkCghOZWlnaGJvchIPCgdub2RlX2lkGAEgASgNEgsKA3NuchgCIAEoAhIUCgxsYXN0X3J4X3RpbWUYAyABKAcSJAocbm9kZV9icm9hZGNhc3RfaW50ZXJ2YWxfc2VjcxgEIAEoDSLXAgoORGV2aWNlTWV0YWRhdGESGAoQZmlybXdhcmVfdmVyc2lvbhgBIAEoCRIcChRkZXZpY2Vfc3RhdGVfdmVyc2lvbhgCIAEoDRITCgtjYW5TaHV0ZG93bhgDIAEoCBIPCgdoYXNXaWZpGAQgASgIEhQKDGhhc0JsdWV0b290aBgFIAEoCBITCgtoYXNFdGhlcm5ldBgGIAEoCBIyCgRyb2xlGAcgASgOMiQubWVzaHRhc3RpYy5Db25maWcuRGV2aWNlQ29uZmlnLlJvbGUSFgoOcG9zaXRpb25fZmxhZ3MYCCABKA0SKwoIaHdfbW9kZWwYCSABKA4yGS5tZXNodGFzdGljLkhhcmR3YXJlTW9kZWwSGQoRaGFzUmVtb3RlSGFyZHdhcmUYCiABKAgSDgoGaGFzUEtDGAsgASgIEhgKEGV4Y2x1ZGVkX21vZHVsZXMYDCABKA0iCwoJSGVhcnRiZWF0IlUKFU5vZGVSZW1vdGVIYXJkd2FyZVBpbhIQCghub2RlX251bRgBIAEoDRIqCgNwaW4YAiABKAsyHS5tZXNodGFzdGljLlJlbW90ZUhhcmR3YXJlUGluImUKDkNodW5rZWRQYXlsb2FkEhIKCnBheWxvYWRfaWQYASABKA0SEwoLY2h1bmtfY291bnQYAiABKA0SEwoLY2h1bmtfaW5kZXgYAyABKA0SFQoNcGF5bG9hZF9jaHVuaxgEIAEoDCIfCg1yZXNlbmRfY2h1bmtzEg4KBmNodW5rcxgBIAMoDSKqAQoWQ2h1bmtlZFBheWxvYWRSZXNwb25zZRISCgpwYXlsb2FkX2lkGAEgASgNEhoKEHJlcXVlc3RfdHJhbnNmZXIYAiABKAhIABIZCg9hY2NlcHRfdHJhbnNmZXIYAyABKAhIABIyCg1yZXNlbmRfY2h1bmtzGAQgASgLMhkubWVzaHRhc3RpYy5yZXNlbmRfY2h1bmtzSABCEQoPcGF5bG9hZF92YXJpYW50KvcPCg1IYXJkd2FyZU1vZGVsEgkKBVVOU0VUEAASDAoIVExPUkFfVjIQARIMCghUTE9SQV9WMRACEhIKDlRMT1JBX1YyXzFfMVA2EAMSCQoFVEJFQU0QBBIPCgtIRUxURUNfVjJfMBAFEg4KClRCRUFNX1YwUDcQBhIKCgZUX0VDSE8QBxIQCgxUTE9SQV9WMV8xUDMQCBILCgdSQUs0NjMxEAkSDwoLSEVMVEVDX1YyXzEQChINCglIRUxURUNfVjEQCxIYChRMSUxZR09fVEJFQU1fUzNfQ09SRRAMEgwKCFJBSzExMjAwEA0SCwoHTkFOT19HMRAOEhIKDlRMT1JBX1YyXzFfMVA4EA8SDwoLVExPUkFfVDNfUzMQEBIUChBOQU5PX0cxX0VYUExPUkVSEBESEQoNTkFOT19HMl9VTFRSQRASEg0KCUxPUkFfVFlQRRATEgsKB1dJUEhPTkUQFBIOCgpXSU9fV00xMTEwEBUSCwoHUkFLMjU2MBAWEhMKD0hFTFRFQ19IUlVfMzYwMRAXEhoKFkhFTFRFQ19XSVJFTEVTU19CUklER0UQGBIOCgpTVEFUSU9OX0cxEBkSDAoIUkFLMTEzMTAQGhIUChBTRU5TRUxPUkFfUlAyMDQwEBsSEAoMU0VOU0VMT1JBX1MzEBwSDQoJQ0FOQVJZT05FEB0SDwoLUlAyMDQwX0xPUkEQHhIOCgpTVEFUSU9OX0cyEB8SEQoNTE9SQV9SRUxBWV9WMRAgEg4KCk5SRjUyODQwREsQIRIHCgNQUFIQIhIPCgtHRU5JRUJMT0NLUxAjEhEKDU5SRjUyX1VOS05PV04QJBINCglQT1JURFVJTk8QJRIPCgtBTkRST0lEX1NJTRAmEgoKBkRJWV9WMRAnEhUKEU5SRjUyODQwX1BDQTEwMDU5ECgSCgoGRFJfREVWECkSCwoHTTVTVEFDSxAqEg0KCUhFTFRFQ19WMxArEhEKDUhFTFRFQ19XU0xfVjMQLBITCg9CRVRBRlBWXzI0MDBfVFgQLRIXChNCRVRBRlBWXzkwMF9OQU5PX1RYEC4SDAoIUlBJX1BJQ08QLxIbChdIRUxURUNfV0lSRUxFU1NfVFJBQ0tFUhAwEhkKFUhFTFRFQ19XSVJFTEVTU19QQVBFUhAxEgoKBlRfREVDSxAyEg4KClRfV0FUQ0hfUzMQMxIRCg1QSUNPTVBVVEVSX1MzEDQSDwoLSEVMVEVDX0hUNjIQNRISCg5FQllURV9FU1AzMl9TMxA2EhEKDUVTUDMyX1MzX1BJQ08QNxINCglDSEFUVEVSXzIQOBIeChpIRUxURUNfV0lSRUxFU1NfUEFQRVJfVjFfMBA5EiAKHEhFTFRFQ19XSVJFTEVTU19UUkFDS0VSX1YxXzAQOhILCgdVTlBIT05FEDsSDAoIVERfTE9SQUMQPBITCg9DREVCWVRFX0VPUkFfUzMQPRIPCgtUV0NfTUVTSF9WNBA+EhYKEk5SRjUyX1BST01JQ1JPX0RJWRA/Eh8KG1JBRElPTUFTVEVSXzkwMF9CQU5ESVRfTkFOTxBAEhwKGEhFTFRFQ19DQVBTVUxFX1NFTlNPUl9WMxBBEh0KGUhFTFRFQ19WSVNJT05fTUFTVEVSX1QxOTAQQhIdChlIRUxURUNfVklTSU9OX01BU1RFUl9FMjEzEEMSHQoZSEVMVEVDX1ZJU0lPTl9NQVNURVJfRTI5MBBEEhkKFUhFTFRFQ19NRVNIX05PREVfVDExNBBFEhYKElNFTlNFQ0FQX0lORElDQVRPUhBGEhMKD1RSQUNLRVJfVDEwMDBfRRBHEgsKB1JBSzMxNzIQSBIKCgZXSU9fRTUQSRIaChZSQURJT01BU1RFUl85MDBfQkFORElUEEoSEwoPTUUyNUxTMDFfNFkxMFREEEsSGAoUUlAyMDQwX0ZFQVRIRVJfUkZNOTUQTBIVChFNNVNUQUNLX0NPUkVCQVNJQxBNEhEKDU01U1RBQ0tfQ09SRTIQThINCglSUElfUElDTzIQTxISCg5NNVNUQUNLX0NPUkVTMxBQEhEKDVNFRUVEX1hJQU9fUzMQURILCgdNUzI0U0YxEFISDAoIVExPUkFfQzYQUxIPCgtXSVNNRVNIX1RBUBBUEg0KCVJPVVRBU1RJQxBVEgwKCE1FU0hfVEFCEFYSDAoITUVTSExJTksQVxISCg5YSUFPX05SRjUyX0tJVBBYEhAKDFRISU5LTk9ERV9NMRBZEhAKDFRISU5LTk9ERV9NMhBaEg8KC1RfRVRIX0VMSVRFEFsSFQoRSEVMVEVDX1NFTlNPUl9IVUIQXBIaChZSRVNFUlZFRF9GUklFRF9DSElDS0VOEF0SFgoSSEVMVEVDX01FU0hfUE9DS0VUEF4SFAoQU0VFRURfU09MQVJfTk9ERRBfEhgKFE5PTUFEU1RBUl9NRVRFT1JfUFJPEGASDQoJQ1JPV1BBTkVMEGESCwoHTElOS18zMhBiEhgKFFNFRUVEX1dJT19UUkFDS0VSX0wxEGMSHQoZU0VFRURfV0lPX1RSQUNLRVJfTDFfRUlOSxBkEhQKEFFXQU5UWl9USU5ZX0FSTVMQZRIOCgpUX0RFQ0tfUFJPEGYSEAoMVF9MT1JBX1BBR0VSEGcSHQoZR0FUNTYyX01FU0hfVFJJQUxfVFJBQ0tFUhBoEg8KClBSSVZBVEVfSFcQ/wEqLAoJQ29uc3RhbnRzEggKBFpFUk8QABIVChBEQVRBX1BBWUxPQURfTEVOEOkBKrQCChFDcml0aWNhbEVycm9yQ29kZRIICgROT05FEAASDwoLVFhfV0FUQ0hET0cQARIUChBTTEVFUF9FTlRFUl9XQUlUEAISDAoITk9fUkFESU8QAxIPCgtVTlNQRUNJRklFRBAEEhUKEVVCTE9YX1VOSVRfRkFJTEVEEAUSDQoJTk9fQVhQMTkyEAYSGQoVSU5WQUxJRF9SQURJT19TRVRUSU5HEAcSEwoPVFJBTlNNSVRfRkFJTEVEEAgSDAoIQlJPV05PVVQQCRISCg5TWDEyNjJfRkFJTFVSRRAKEhEKDVJBRElPX1NQSV9CVUcQCxIgChxGTEFTSF9DT1JSVVBUSU9OX1JFQ09WRVJBQkxFEAwSIgoeRkxBU0hfQ09SUlVQVElPTl9VTlJFQ09WRVJBQkxFEA0qgAMKD0V4Y2x1ZGVkTW9kdWxlcxIRCg1FWENMVURFRF9OT05FEAASDwoLTVFUVF9DT05GSUcQARIRCg1TRVJJQUxfQ09ORklHEAISEwoPRVhUTk9USUZfQ09ORklHEAQSFwoTU1RPUkVGT1JXQVJEX0NPTkZJRxAIEhQKEFJBTkdFVEVTVF9DT05GSUcQEBIUChBURUxFTUVUUllfQ09ORklHECASFAoQQ0FOTkVETVNHX0NPTkZJRxBAEhEKDEFVRElPX0NPTkZJRxCAARIaChVSRU1PVEVIQVJEV0FSRV9DT05GSUcQgAISGAoTTkVJR0hCT1JJTkZPX0NPTkZJRxCABBIbChZBTUJJRU5UTElHSFRJTkdfQ09ORklHEIAIEhsKFkRFVEVDVElPTlNFTlNPUl9DT05GSUcQgBASFgoRUEFYQ09VTlRFUl9DT05GSUcQgCASFQoQQkxVRVRPT1RIX0NPTkZJRxCAQBIUCg5ORVRXT1JLX0NPTkZJRxCAgAFCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTWVzaFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	Na,
	L,
	R,
	fs,
	B,
	Ds,
	za
]), js = /* @__PURE__ */ I(U, 0), Ms = /* @__PURE__ */ function(e) {
	return e[e.LOC_UNSET = 0] = "LOC_UNSET", e[e.LOC_MANUAL = 1] = "LOC_MANUAL", e[e.LOC_INTERNAL = 2] = "LOC_INTERNAL", e[e.LOC_EXTERNAL = 3] = "LOC_EXTERNAL", e;
}({}), Ns = /* @__PURE__ */ N(U, 0, 0), Ps = /* @__PURE__ */ function(e) {
	return e[e.ALT_UNSET = 0] = "ALT_UNSET", e[e.ALT_MANUAL = 1] = "ALT_MANUAL", e[e.ALT_INTERNAL = 2] = "ALT_INTERNAL", e[e.ALT_EXTERNAL = 3] = "ALT_EXTERNAL", e[e.ALT_BAROMETRIC = 4] = "ALT_BAROMETRIC", e;
}({}), Fs = /* @__PURE__ */ N(U, 0, 1), Is = /* @__PURE__ */ I(U, 1), Ls = /* @__PURE__ */ I(U, 2), Rs = /* @__PURE__ */ I(U, 3), zs = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.NO_ROUTE = 1] = "NO_ROUTE", e[e.GOT_NAK = 2] = "GOT_NAK", e[e.TIMEOUT = 3] = "TIMEOUT", e[e.NO_INTERFACE = 4] = "NO_INTERFACE", e[e.MAX_RETRANSMIT = 5] = "MAX_RETRANSMIT", e[e.NO_CHANNEL = 6] = "NO_CHANNEL", e[e.TOO_LARGE = 7] = "TOO_LARGE", e[e.NO_RESPONSE = 8] = "NO_RESPONSE", e[e.DUTY_CYCLE_LIMIT = 9] = "DUTY_CYCLE_LIMIT", e[e.BAD_REQUEST = 32] = "BAD_REQUEST", e[e.NOT_AUTHORIZED = 33] = "NOT_AUTHORIZED", e[e.PKI_FAILED = 34] = "PKI_FAILED", e[e.PKI_UNKNOWN_PUBKEY = 35] = "PKI_UNKNOWN_PUBKEY", e[e.ADMIN_BAD_SESSION_KEY = 36] = "ADMIN_BAD_SESSION_KEY", e[e.ADMIN_PUBLIC_KEY_UNAUTHORIZED = 37] = "ADMIN_PUBLIC_KEY_UNAUTHORIZED", e;
}({}), Bs = /* @__PURE__ */ N(U, 3, 0), Vs = /* @__PURE__ */ I(U, 4), Hs = /* @__PURE__ */ I(U, 5), Us = /* @__PURE__ */ I(U, 6), Ws = /* @__PURE__ */ I(U, 7), Gs = /* @__PURE__ */ I(U, 8), Ks = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.MIN = 1] = "MIN", e[e.BACKGROUND = 10] = "BACKGROUND", e[e.DEFAULT = 64] = "DEFAULT", e[e.RELIABLE = 70] = "RELIABLE", e[e.RESPONSE = 80] = "RESPONSE", e[e.HIGH = 100] = "HIGH", e[e.ALERT = 110] = "ALERT", e[e.ACK = 120] = "ACK", e[e.MAX = 127] = "MAX", e;
}({}), qs = /* @__PURE__ */ N(U, 8, 0), Js = /* @__PURE__ */ function(e) {
	return e[e.NO_DELAY = 0] = "NO_DELAY", e[e.DELAYED_BROADCAST = 1] = "DELAYED_BROADCAST", e[e.DELAYED_DIRECT = 2] = "DELAYED_DIRECT", e;
}({}), Ys = /* @__PURE__ */ N(U, 8, 1), Xs = /* @__PURE__ */ I(U, 9), Zs = /* @__PURE__ */ I(U, 10), Qs = /* @__PURE__ */ I(U, 11), $s = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.CRITICAL = 50] = "CRITICAL", e[e.ERROR = 40] = "ERROR", e[e.WARNING = 30] = "WARNING", e[e.INFO = 20] = "INFO", e[e.DEBUG = 10] = "DEBUG", e[e.TRACE = 5] = "TRACE", e;
}({}), ec = /* @__PURE__ */ N(U, 11, 0), tc = /* @__PURE__ */ I(U, 12), nc = /* @__PURE__ */ I(U, 13), rc = /* @__PURE__ */ I(U, 14), ic = /* @__PURE__ */ I(U, 15), ac = /* @__PURE__ */ I(U, 16), oc = /* @__PURE__ */ I(U, 17), sc = /* @__PURE__ */ I(U, 18), cc = /* @__PURE__ */ I(U, 19), lc = /* @__PURE__ */ I(U, 20), uc = /* @__PURE__ */ I(U, 21), dc = /* @__PURE__ */ I(U, 22), fc = /* @__PURE__ */ I(U, 23), pc = /* @__PURE__ */ I(U, 24), mc = /* @__PURE__ */ I(U, 25), hc = /* @__PURE__ */ I(U, 26), gc = /* @__PURE__ */ I(U, 27), _c = /* @__PURE__ */ I(U, 28), vc = /* @__PURE__ */ I(U, 29), yc = /* @__PURE__ */ I(U, 30), bc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.TLORA_V2 = 1] = "TLORA_V2", e[e.TLORA_V1 = 2] = "TLORA_V1", e[e.TLORA_V2_1_1P6 = 3] = "TLORA_V2_1_1P6", e[e.TBEAM = 4] = "TBEAM", e[e.HELTEC_V2_0 = 5] = "HELTEC_V2_0", e[e.TBEAM_V0P7 = 6] = "TBEAM_V0P7", e[e.T_ECHO = 7] = "T_ECHO", e[e.TLORA_V1_1P3 = 8] = "TLORA_V1_1P3", e[e.RAK4631 = 9] = "RAK4631", e[e.HELTEC_V2_1 = 10] = "HELTEC_V2_1", e[e.HELTEC_V1 = 11] = "HELTEC_V1", e[e.LILYGO_TBEAM_S3_CORE = 12] = "LILYGO_TBEAM_S3_CORE", e[e.RAK11200 = 13] = "RAK11200", e[e.NANO_G1 = 14] = "NANO_G1", e[e.TLORA_V2_1_1P8 = 15] = "TLORA_V2_1_1P8", e[e.TLORA_T3_S3 = 16] = "TLORA_T3_S3", e[e.NANO_G1_EXPLORER = 17] = "NANO_G1_EXPLORER", e[e.NANO_G2_ULTRA = 18] = "NANO_G2_ULTRA", e[e.LORA_TYPE = 19] = "LORA_TYPE", e[e.WIPHONE = 20] = "WIPHONE", e[e.WIO_WM1110 = 21] = "WIO_WM1110", e[e.RAK2560 = 22] = "RAK2560", e[e.HELTEC_HRU_3601 = 23] = "HELTEC_HRU_3601", e[e.HELTEC_WIRELESS_BRIDGE = 24] = "HELTEC_WIRELESS_BRIDGE", e[e.STATION_G1 = 25] = "STATION_G1", e[e.RAK11310 = 26] = "RAK11310", e[e.SENSELORA_RP2040 = 27] = "SENSELORA_RP2040", e[e.SENSELORA_S3 = 28] = "SENSELORA_S3", e[e.CANARYONE = 29] = "CANARYONE", e[e.RP2040_LORA = 30] = "RP2040_LORA", e[e.STATION_G2 = 31] = "STATION_G2", e[e.LORA_RELAY_V1 = 32] = "LORA_RELAY_V1", e[e.NRF52840DK = 33] = "NRF52840DK", e[e.PPR = 34] = "PPR", e[e.GENIEBLOCKS = 35] = "GENIEBLOCKS", e[e.NRF52_UNKNOWN = 36] = "NRF52_UNKNOWN", e[e.PORTDUINO = 37] = "PORTDUINO", e[e.ANDROID_SIM = 38] = "ANDROID_SIM", e[e.DIY_V1 = 39] = "DIY_V1", e[e.NRF52840_PCA10059 = 40] = "NRF52840_PCA10059", e[e.DR_DEV = 41] = "DR_DEV", e[e.M5STACK = 42] = "M5STACK", e[e.HELTEC_V3 = 43] = "HELTEC_V3", e[e.HELTEC_WSL_V3 = 44] = "HELTEC_WSL_V3", e[e.BETAFPV_2400_TX = 45] = "BETAFPV_2400_TX", e[e.BETAFPV_900_NANO_TX = 46] = "BETAFPV_900_NANO_TX", e[e.RPI_PICO = 47] = "RPI_PICO", e[e.HELTEC_WIRELESS_TRACKER = 48] = "HELTEC_WIRELESS_TRACKER", e[e.HELTEC_WIRELESS_PAPER = 49] = "HELTEC_WIRELESS_PAPER", e[e.T_DECK = 50] = "T_DECK", e[e.T_WATCH_S3 = 51] = "T_WATCH_S3", e[e.PICOMPUTER_S3 = 52] = "PICOMPUTER_S3", e[e.HELTEC_HT62 = 53] = "HELTEC_HT62", e[e.EBYTE_ESP32_S3 = 54] = "EBYTE_ESP32_S3", e[e.ESP32_S3_PICO = 55] = "ESP32_S3_PICO", e[e.CHATTER_2 = 56] = "CHATTER_2", e[e.HELTEC_WIRELESS_PAPER_V1_0 = 57] = "HELTEC_WIRELESS_PAPER_V1_0", e[e.HELTEC_WIRELESS_TRACKER_V1_0 = 58] = "HELTEC_WIRELESS_TRACKER_V1_0", e[e.UNPHONE = 59] = "UNPHONE", e[e.TD_LORAC = 60] = "TD_LORAC", e[e.CDEBYTE_EORA_S3 = 61] = "CDEBYTE_EORA_S3", e[e.TWC_MESH_V4 = 62] = "TWC_MESH_V4", e[e.NRF52_PROMICRO_DIY = 63] = "NRF52_PROMICRO_DIY", e[e.RADIOMASTER_900_BANDIT_NANO = 64] = "RADIOMASTER_900_BANDIT_NANO", e[e.HELTEC_CAPSULE_SENSOR_V3 = 65] = "HELTEC_CAPSULE_SENSOR_V3", e[e.HELTEC_VISION_MASTER_T190 = 66] = "HELTEC_VISION_MASTER_T190", e[e.HELTEC_VISION_MASTER_E213 = 67] = "HELTEC_VISION_MASTER_E213", e[e.HELTEC_VISION_MASTER_E290 = 68] = "HELTEC_VISION_MASTER_E290", e[e.HELTEC_MESH_NODE_T114 = 69] = "HELTEC_MESH_NODE_T114", e[e.SENSECAP_INDICATOR = 70] = "SENSECAP_INDICATOR", e[e.TRACKER_T1000_E = 71] = "TRACKER_T1000_E", e[e.RAK3172 = 72] = "RAK3172", e[e.WIO_E5 = 73] = "WIO_E5", e[e.RADIOMASTER_900_BANDIT = 74] = "RADIOMASTER_900_BANDIT", e[e.ME25LS01_4Y10TD = 75] = "ME25LS01_4Y10TD", e[e.RP2040_FEATHER_RFM95 = 76] = "RP2040_FEATHER_RFM95", e[e.M5STACK_COREBASIC = 77] = "M5STACK_COREBASIC", e[e.M5STACK_CORE2 = 78] = "M5STACK_CORE2", e[e.RPI_PICO2 = 79] = "RPI_PICO2", e[e.M5STACK_CORES3 = 80] = "M5STACK_CORES3", e[e.SEEED_XIAO_S3 = 81] = "SEEED_XIAO_S3", e[e.MS24SF1 = 82] = "MS24SF1", e[e.TLORA_C6 = 83] = "TLORA_C6", e[e.WISMESH_TAP = 84] = "WISMESH_TAP", e[e.ROUTASTIC = 85] = "ROUTASTIC", e[e.MESH_TAB = 86] = "MESH_TAB", e[e.MESHLINK = 87] = "MESHLINK", e[e.XIAO_NRF52_KIT = 88] = "XIAO_NRF52_KIT", e[e.THINKNODE_M1 = 89] = "THINKNODE_M1", e[e.THINKNODE_M2 = 90] = "THINKNODE_M2", e[e.T_ETH_ELITE = 91] = "T_ETH_ELITE", e[e.HELTEC_SENSOR_HUB = 92] = "HELTEC_SENSOR_HUB", e[e.RESERVED_FRIED_CHICKEN = 93] = "RESERVED_FRIED_CHICKEN", e[e.HELTEC_MESH_POCKET = 94] = "HELTEC_MESH_POCKET", e[e.SEEED_SOLAR_NODE = 95] = "SEEED_SOLAR_NODE", e[e.NOMADSTAR_METEOR_PRO = 96] = "NOMADSTAR_METEOR_PRO", e[e.CROWPANEL = 97] = "CROWPANEL", e[e.LINK_32 = 98] = "LINK_32", e[e.SEEED_WIO_TRACKER_L1 = 99] = "SEEED_WIO_TRACKER_L1", e[e.SEEED_WIO_TRACKER_L1_EINK = 100] = "SEEED_WIO_TRACKER_L1_EINK", e[e.QWANTZ_TINY_ARMS = 101] = "QWANTZ_TINY_ARMS", e[e.T_DECK_PRO = 102] = "T_DECK_PRO", e[e.T_LORA_PAGER = 103] = "T_LORA_PAGER", e[e.GAT562_MESH_TRIAL_TRACKER = 104] = "GAT562_MESH_TRIAL_TRACKER", e[e.PRIVATE_HW = 255] = "PRIVATE_HW", e;
}({}), xc = /* @__PURE__ */ N(U, 0), Sc = /* @__PURE__ */ function(e) {
	return e[e.ZERO = 0] = "ZERO", e[e.DATA_PAYLOAD_LEN = 233] = "DATA_PAYLOAD_LEN", e;
}({}), Cc = /* @__PURE__ */ N(U, 1), wc = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.TX_WATCHDOG = 1] = "TX_WATCHDOG", e[e.SLEEP_ENTER_WAIT = 2] = "SLEEP_ENTER_WAIT", e[e.NO_RADIO = 3] = "NO_RADIO", e[e.UNSPECIFIED = 4] = "UNSPECIFIED", e[e.UBLOX_UNIT_FAILED = 5] = "UBLOX_UNIT_FAILED", e[e.NO_AXP192 = 6] = "NO_AXP192", e[e.INVALID_RADIO_SETTING = 7] = "INVALID_RADIO_SETTING", e[e.TRANSMIT_FAILED = 8] = "TRANSMIT_FAILED", e[e.BROWNOUT = 9] = "BROWNOUT", e[e.SX1262_FAILURE = 10] = "SX1262_FAILURE", e[e.RADIO_SPI_BUG = 11] = "RADIO_SPI_BUG", e[e.FLASH_CORRUPTION_RECOVERABLE = 12] = "FLASH_CORRUPTION_RECOVERABLE", e[e.FLASH_CORRUPTION_UNRECOVERABLE = 13] = "FLASH_CORRUPTION_UNRECOVERABLE", e;
}({}), Tc = /* @__PURE__ */ N(U, 2), Ec = /* @__PURE__ */ function(e) {
	return e[e.EXCLUDED_NONE = 0] = "EXCLUDED_NONE", e[e.MQTT_CONFIG = 1] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 2] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 4] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 8] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 16] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 32] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 64] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 128] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 256] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 512] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 1024] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 2048] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 4096] = "PAXCOUNTER_CONFIG", e[e.BLUETOOTH_CONFIG = 8192] = "BLUETOOTH_CONFIG", e[e.NETWORK_CONFIG = 16384] = "NETWORK_CONFIG", e;
}({}), Dc = /* @__PURE__ */ N(U, 3), W = E({
	AdminMessageSchema: () => Oc,
	AdminMessage_BackupLocation: () => Pc,
	AdminMessage_BackupLocationSchema: () => Fc,
	AdminMessage_ConfigType: () => Ac,
	AdminMessage_ConfigTypeSchema: () => jc,
	AdminMessage_InputEventSchema: () => kc,
	AdminMessage_ModuleConfigType: () => Mc,
	AdminMessage_ModuleConfigTypeSchema: () => Nc,
	HamParametersSchema: () => Ic,
	KeyVerificationAdminSchema: () => zc,
	KeyVerificationAdmin_MessageType: () => Bc,
	KeyVerificationAdmin_MessageTypeSchema: () => Vc,
	NodeRemoteHardwarePinsResponseSchema: () => Lc,
	SharedContactSchema: () => Rc,
	file_admin: () => G
}), G = /* @__PURE__ */ F("CgthZG1pbi5wcm90bxIKbWVzaHRhc3RpYyLWGAoMQWRtaW5NZXNzYWdlEhcKD3Nlc3Npb25fcGFzc2tleRhlIAEoDBIdChNnZXRfY2hhbm5lbF9yZXF1ZXN0GAEgASgNSAASMwoUZ2V0X2NoYW5uZWxfcmVzcG9uc2UYAiABKAsyEy5tZXNodGFzdGljLkNoYW5uZWxIABIbChFnZXRfb3duZXJfcmVxdWVzdBgDIAEoCEgAEi4KEmdldF9vd25lcl9yZXNwb25zZRgEIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEkEKEmdldF9jb25maWdfcmVxdWVzdBgFIAEoDjIjLm1lc2h0YXN0aWMuQWRtaW5NZXNzYWdlLkNvbmZpZ1R5cGVIABIxChNnZXRfY29uZmlnX3Jlc3BvbnNlGAYgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABJOChlnZXRfbW9kdWxlX2NvbmZpZ19yZXF1ZXN0GAcgASgOMikubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuTW9kdWxlQ29uZmlnVHlwZUgAEj4KGmdldF9tb2R1bGVfY29uZmlnX3Jlc3BvbnNlGAggASgLMhgubWVzaHRhc3RpYy5Nb2R1bGVDb25maWdIABI0CipnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3JlcXVlc3QYCiABKAhIABI1CitnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3Jlc3BvbnNlGAsgASgJSAASJQobZ2V0X2RldmljZV9tZXRhZGF0YV9yZXF1ZXN0GAwgASgISAASQgocZ2V0X2RldmljZV9tZXRhZGF0YV9yZXNwb25zZRgNIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlTWV0YWRhdGFIABIeChRnZXRfcmluZ3RvbmVfcmVxdWVzdBgOIAEoCEgAEh8KFWdldF9yaW5ndG9uZV9yZXNwb25zZRgPIAEoCUgAEi4KJGdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVxdWVzdBgQIAEoCEgAElMKJWdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVzcG9uc2UYESABKAsyIi5tZXNodGFzdGljLkRldmljZUNvbm5lY3Rpb25TdGF0dXNIABIxCgxzZXRfaGFtX21vZGUYEiABKAsyGS5tZXNodGFzdGljLkhhbVBhcmFtZXRlcnNIABIvCiVnZXRfbm9kZV9yZW1vdGVfaGFyZHdhcmVfcGluc19yZXF1ZXN0GBMgASgISAASXAomZ2V0X25vZGVfcmVtb3RlX2hhcmR3YXJlX3BpbnNfcmVzcG9uc2UYFCABKAsyKi5tZXNodGFzdGljLk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZUgAEiAKFmVudGVyX2RmdV9tb2RlX3JlcXVlc3QYFSABKAhIABIdChNkZWxldGVfZmlsZV9yZXF1ZXN0GBYgASgJSAASEwoJc2V0X3NjYWxlGBcgASgNSAASRQoSYmFja3VwX3ByZWZlcmVuY2VzGBggASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJGChNyZXN0b3JlX3ByZWZlcmVuY2VzGBkgASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJMChlyZW1vdmVfYmFja3VwX3ByZWZlcmVuY2VzGBogASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABI/ChBzZW5kX2lucHV0X2V2ZW50GBsgASgLMiMubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuSW5wdXRFdmVudEgAEiUKCXNldF9vd25lchggIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEioKC3NldF9jaGFubmVsGCEgASgLMhMubWVzaHRhc3RpYy5DaGFubmVsSAASKAoKc2V0X2NvbmZpZxgiIAEoCzISLm1lc2h0YXN0aWMuQ29uZmlnSAASNQoRc2V0X21vZHVsZV9jb25maWcYIyABKAsyGC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZ0gAEiwKInNldF9jYW5uZWRfbWVzc2FnZV9tb2R1bGVfbWVzc2FnZXMYJCABKAlIABIeChRzZXRfcmluZ3RvbmVfbWVzc2FnZRglIAEoCUgAEhsKEXJlbW92ZV9ieV9ub2RlbnVtGCYgASgNSAASGwoRc2V0X2Zhdm9yaXRlX25vZGUYJyABKA1IABIeChRyZW1vdmVfZmF2b3JpdGVfbm9kZRgoIAEoDUgAEjIKEnNldF9maXhlZF9wb3NpdGlvbhgpIAEoCzIULm1lc2h0YXN0aWMuUG9zaXRpb25IABIfChVyZW1vdmVfZml4ZWRfcG9zaXRpb24YKiABKAhIABIXCg1zZXRfdGltZV9vbmx5GCsgASgHSAASHwoVZ2V0X3VpX2NvbmZpZ19yZXF1ZXN0GCwgASgISAASPAoWZ2V0X3VpX2NvbmZpZ19yZXNwb25zZRgtIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABI1Cg9zdG9yZV91aV9jb25maWcYLiABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSAASGgoQc2V0X2lnbm9yZWRfbm9kZRgvIAEoDUgAEh0KE3JlbW92ZV9pZ25vcmVkX25vZGUYMCABKA1IABIdChNiZWdpbl9lZGl0X3NldHRpbmdzGEAgASgISAASHgoUY29tbWl0X2VkaXRfc2V0dGluZ3MYQSABKAhIABIwCgthZGRfY29udGFjdBhCIAEoCzIZLm1lc2h0YXN0aWMuU2hhcmVkQ29udGFjdEgAEjwKEGtleV92ZXJpZmljYXRpb24YQyABKAsyIC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbkFkbWluSAASHgoUZmFjdG9yeV9yZXNldF9kZXZpY2UYXiABKAVIABIcChJyZWJvb3Rfb3RhX3NlY29uZHMYXyABKAVIABIYCg5leGl0X3NpbXVsYXRvchhgIAEoCEgAEhgKDnJlYm9vdF9zZWNvbmRzGGEgASgFSAASGgoQc2h1dGRvd25fc2Vjb25kcxhiIAEoBUgAEh4KFGZhY3RvcnlfcmVzZXRfY29uZmlnGGMgASgFSAASFgoMbm9kZWRiX3Jlc2V0GGQgASgFSAAaUwoKSW5wdXRFdmVudBISCgpldmVudF9jb2RlGAEgASgNEg8KB2tiX2NoYXIYAiABKA0SDwoHdG91Y2hfeBgDIAEoDRIPCgd0b3VjaF95GAQgASgNItYBCgpDb25maWdUeXBlEhEKDURFVklDRV9DT05GSUcQABITCg9QT1NJVElPTl9DT05GSUcQARIQCgxQT1dFUl9DT05GSUcQAhISCg5ORVRXT1JLX0NPTkZJRxADEhIKDkRJU1BMQVlfQ09ORklHEAQSDwoLTE9SQV9DT05GSUcQBRIUChBCTFVFVE9PVEhfQ09ORklHEAYSEwoPU0VDVVJJVFlfQ09ORklHEAcSFQoRU0VTU0lPTktFWV9DT05GSUcQCBITCg9ERVZJQ0VVSV9DT05GSUcQCSK7AgoQTW9kdWxlQ29uZmlnVHlwZRIPCgtNUVRUX0NPTkZJRxAAEhEKDVNFUklBTF9DT05GSUcQARITCg9FWFROT1RJRl9DT05GSUcQAhIXChNTVE9SRUZPUldBUkRfQ09ORklHEAMSFAoQUkFOR0VURVNUX0NPTkZJRxAEEhQKEFRFTEVNRVRSWV9DT05GSUcQBRIUChBDQU5ORURNU0dfQ09ORklHEAYSEAoMQVVESU9fQ09ORklHEAcSGQoVUkVNT1RFSEFSRFdBUkVfQ09ORklHEAgSFwoTTkVJR0hCT1JJTkZPX0NPTkZJRxAJEhoKFkFNQklFTlRMSUdIVElOR19DT05GSUcQChIaChZERVRFQ1RJT05TRU5TT1JfQ09ORklHEAsSFQoRUEFYQ09VTlRFUl9DT05GSUcQDCIjCg5CYWNrdXBMb2NhdGlvbhIJCgVGTEFTSBAAEgYKAlNEEAFCEQoPcGF5bG9hZF92YXJpYW50IlsKDUhhbVBhcmFtZXRlcnMSEQoJY2FsbF9zaWduGAEgASgJEhAKCHR4X3Bvd2VyGAIgASgFEhEKCWZyZXF1ZW5jeRgDIAEoAhISCgpzaG9ydF9uYW1lGAQgASgJImYKHk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZRJEChlub2RlX3JlbW90ZV9oYXJkd2FyZV9waW5zGAEgAygLMiEubWVzaHRhc3RpYy5Ob2RlUmVtb3RlSGFyZHdhcmVQaW4iWAoNU2hhcmVkQ29udGFjdBIQCghub2RlX251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEhUKDXNob3VsZF9pZ25vcmUYAyABKAginAIKFEtleVZlcmlmaWNhdGlvbkFkbWluEkIKDG1lc3NhZ2VfdHlwZRgBIAEoDjIsLm1lc2h0YXN0aWMuS2V5VmVyaWZpY2F0aW9uQWRtaW4uTWVzc2FnZVR5cGUSFgoOcmVtb3RlX25vZGVudW0YAiABKA0SDQoFbm9uY2UYAyABKAQSHAoPc2VjdXJpdHlfbnVtYmVyGAQgASgNSACIAQEiZwoLTWVzc2FnZVR5cGUSGQoVSU5JVElBVEVfVkVSSUZJQ0FUSU9OEAASGwoXUFJPVklERV9TRUNVUklUWV9OVU1CRVIQARINCglET19WRVJJRlkQAhIRCg1ET19OT1RfVkVSSUZZEANCEgoQX3NlY3VyaXR5X251bWJlckJgChNjb20uZ2Vla3N2aWxsZS5tZXNoQgtBZG1pblByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	Na,
	L,
	Ao,
	U,
	R,
	za
]), Oc = /* @__PURE__ */ I(G, 0), kc = /* @__PURE__ */ I(G, 0, 0), Ac = /* @__PURE__ */ function(e) {
	return e[e.DEVICE_CONFIG = 0] = "DEVICE_CONFIG", e[e.POSITION_CONFIG = 1] = "POSITION_CONFIG", e[e.POWER_CONFIG = 2] = "POWER_CONFIG", e[e.NETWORK_CONFIG = 3] = "NETWORK_CONFIG", e[e.DISPLAY_CONFIG = 4] = "DISPLAY_CONFIG", e[e.LORA_CONFIG = 5] = "LORA_CONFIG", e[e.BLUETOOTH_CONFIG = 6] = "BLUETOOTH_CONFIG", e[e.SECURITY_CONFIG = 7] = "SECURITY_CONFIG", e[e.SESSIONKEY_CONFIG = 8] = "SESSIONKEY_CONFIG", e[e.DEVICEUI_CONFIG = 9] = "DEVICEUI_CONFIG", e;
}({}), jc = /* @__PURE__ */ N(G, 0, 0), Mc = /* @__PURE__ */ function(e) {
	return e[e.MQTT_CONFIG = 0] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 1] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 2] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 3] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 4] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 5] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 6] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 7] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 8] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 9] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 10] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 11] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 12] = "PAXCOUNTER_CONFIG", e;
}({}), Nc = /* @__PURE__ */ N(G, 0, 1), Pc = /* @__PURE__ */ function(e) {
	return e[e.FLASH = 0] = "FLASH", e[e.SD = 1] = "SD", e;
}({}), Fc = /* @__PURE__ */ N(G, 0, 2), Ic = /* @__PURE__ */ I(G, 1), Lc = /* @__PURE__ */ I(G, 2), Rc = /* @__PURE__ */ I(G, 3), zc = /* @__PURE__ */ I(G, 4), Bc = /* @__PURE__ */ function(e) {
	return e[e.INITIATE_VERIFICATION = 0] = "INITIATE_VERIFICATION", e[e.PROVIDE_SECURITY_NUMBER = 1] = "PROVIDE_SECURITY_NUMBER", e[e.DO_VERIFY = 2] = "DO_VERIFY", e[e.DO_NOT_VERIFY = 3] = "DO_NOT_VERIFY", e;
}({}), Vc = /* @__PURE__ */ N(G, 4, 0), Hc = E({
	ChannelSetSchema: () => Wc,
	file_apponly: () => Uc
}), Uc = /* @__PURE__ */ F("Cg1hcHBvbmx5LnByb3RvEgptZXNodGFzdGljIm8KCkNoYW5uZWxTZXQSLQoIc2V0dGluZ3MYASADKAsyGy5tZXNodGFzdGljLkNoYW5uZWxTZXR0aW5ncxIyCgtsb3JhX2NvbmZpZxgCIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWdCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQXBwT25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [Na, L]), Wc = /* @__PURE__ */ I(Uc, 0), Gc = E({
	ContactSchema: () => Zc,
	GeoChatSchema: () => Jc,
	GroupSchema: () => Yc,
	MemberRole: () => tl,
	MemberRoleSchema: () => nl,
	PLISchema: () => Qc,
	StatusSchema: () => Xc,
	TAKPacketSchema: () => qc,
	Team: () => $c,
	TeamSchema: () => el,
	file_atak: () => Kc
}), Kc = /* @__PURE__ */ F("CgphdGFrLnByb3RvEgptZXNodGFzdGljIvgBCglUQUtQYWNrZXQSFQoNaXNfY29tcHJlc3NlZBgBIAEoCBIkCgdjb250YWN0GAIgASgLMhMubWVzaHRhc3RpYy5Db250YWN0EiAKBWdyb3VwGAMgASgLMhEubWVzaHRhc3RpYy5Hcm91cBIiCgZzdGF0dXMYBCABKAsyEi5tZXNodGFzdGljLlN0YXR1cxIeCgNwbGkYBSABKAsyDy5tZXNodGFzdGljLlBMSUgAEiMKBGNoYXQYBiABKAsyEy5tZXNodGFzdGljLkdlb0NoYXRIABIQCgZkZXRhaWwYByABKAxIAEIRCg9wYXlsb2FkX3ZhcmlhbnQiXAoHR2VvQ2hhdBIPCgdtZXNzYWdlGAEgASgJEg8KAnRvGAIgASgJSACIAQESGAoLdG9fY2FsbHNpZ24YAyABKAlIAYgBAUIFCgNfdG9CDgoMX3RvX2NhbGxzaWduIk0KBUdyb3VwEiQKBHJvbGUYASABKA4yFi5tZXNodGFzdGljLk1lbWJlclJvbGUSHgoEdGVhbRgCIAEoDjIQLm1lc2h0YXN0aWMuVGVhbSIZCgZTdGF0dXMSDwoHYmF0dGVyeRgBIAEoDSI0CgdDb250YWN0EhAKCGNhbGxzaWduGAEgASgJEhcKD2RldmljZV9jYWxsc2lnbhgCIAEoCSJfCgNQTEkSEgoKbGF0aXR1ZGVfaRgBIAEoDxITCgtsb25naXR1ZGVfaRgCIAEoDxIQCghhbHRpdHVkZRgDIAEoBRINCgVzcGVlZBgEIAEoDRIOCgZjb3Vyc2UYBSABKA0qwAEKBFRlYW0SFAoQVW5zcGVjaWZlZF9Db2xvchAAEgkKBVdoaXRlEAESCgoGWWVsbG93EAISCgoGT3JhbmdlEAMSCwoHTWFnZW50YRAEEgcKA1JlZBAFEgoKBk1hcm9vbhAGEgoKBlB1cnBsZRAHEg0KCURhcmtfQmx1ZRAIEggKBEJsdWUQCRIICgRDeWFuEAoSCAoEVGVhbBALEgkKBUdyZWVuEAwSDgoKRGFya19HcmVlbhANEgkKBUJyb3duEA4qfwoKTWVtYmVyUm9sZRIOCgpVbnNwZWNpZmVkEAASDgoKVGVhbU1lbWJlchABEgwKCFRlYW1MZWFkEAISBgoCSFEQAxIKCgZTbmlwZXIQBBIJCgVNZWRpYxAFEhMKD0ZvcndhcmRPYnNlcnZlchAGEgcKA1JUTxAHEgYKAks5EAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKQVRBS1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), qc = /* @__PURE__ */ I(Kc, 0), Jc = /* @__PURE__ */ I(Kc, 1), Yc = /* @__PURE__ */ I(Kc, 2), Xc = /* @__PURE__ */ I(Kc, 3), Zc = /* @__PURE__ */ I(Kc, 4), Qc = /* @__PURE__ */ I(Kc, 5), $c = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed_Color = 0] = "Unspecifed_Color", e[e.White = 1] = "White", e[e.Yellow = 2] = "Yellow", e[e.Orange = 3] = "Orange", e[e.Magenta = 4] = "Magenta", e[e.Red = 5] = "Red", e[e.Maroon = 6] = "Maroon", e[e.Purple = 7] = "Purple", e[e.Dark_Blue = 8] = "Dark_Blue", e[e.Blue = 9] = "Blue", e[e.Cyan = 10] = "Cyan", e[e.Teal = 11] = "Teal", e[e.Green = 12] = "Green", e[e.Dark_Green = 13] = "Dark_Green", e[e.Brown = 14] = "Brown", e;
}({}), el = /* @__PURE__ */ N(Kc, 0), tl = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed = 0] = "Unspecifed", e[e.TeamMember = 1] = "TeamMember", e[e.TeamLead = 2] = "TeamLead", e[e.HQ = 3] = "HQ", e[e.Sniper = 4] = "Sniper", e[e.Medic = 5] = "Medic", e[e.ForwardObserver = 6] = "ForwardObserver", e[e.RTO = 7] = "RTO", e[e.K9 = 8] = "K9", e;
}({}), nl = /* @__PURE__ */ N(Kc, 1), rl = E({
	CannedMessageModuleConfigSchema: () => al,
	file_cannedmessages: () => il
}), il = /* @__PURE__ */ F("ChRjYW5uZWRtZXNzYWdlcy5wcm90bxIKbWVzaHRhc3RpYyItChlDYW5uZWRNZXNzYWdlTW9kdWxlQ29uZmlnEhAKCG1lc3NhZ2VzGAEgASgJQm4KE2NvbS5nZWVrc3ZpbGxlLm1lc2hCGUNhbm5lZE1lc3NhZ2VDb25maWdQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), al = /* @__PURE__ */ I(il, 0), ol = E({
	LocalConfigSchema: () => cl,
	LocalModuleConfigSchema: () => ll,
	file_localonly: () => sl
}), sl = /* @__PURE__ */ F("Cg9sb2NhbG9ubHkucHJvdG8SCm1lc2h0YXN0aWMisgMKC0xvY2FsQ29uZmlnEi8KBmRldmljZRgBIAEoCzIfLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZxIzCghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnEi0KBXBvd2VyGAMgASgLMh4ubWVzaHRhc3RpYy5Db25maWcuUG93ZXJDb25maWcSMQoHbmV0d29yaxgEIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcSMQoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcSKwoEbG9yYRgGIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcSNQoJYmx1ZXRvb3RoGAcgASgLMiIubWVzaHRhc3RpYy5Db25maWcuQmx1ZXRvb3RoQ29uZmlnEg8KB3ZlcnNpb24YCCABKA0SMwoIc2VjdXJpdHkYCSABKAsyIS5tZXNodGFzdGljLkNvbmZpZy5TZWN1cml0eUNvbmZpZyL7BgoRTG9jYWxNb2R1bGVDb25maWcSMQoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWcSNQoGc2VyaWFsGAIgASgLMiUubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnElIKFWV4dGVybmFsX25vdGlmaWNhdGlvbhgDIAEoCzIzLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEkIKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWcSPAoKcmFuZ2VfdGVzdBgFIAEoCzIoLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJhbmdlVGVzdENvbmZpZxI7Cgl0ZWxlbWV0cnkYBiABKAsyKC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5UZWxlbWV0cnlDb25maWcSRAoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnEjMKBWF1ZGlvGAkgASgLMiQubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQXVkaW9Db25maWcSRgoPcmVtb3RlX2hhcmR3YXJlGAogASgLMi0ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmVtb3RlSGFyZHdhcmVDb25maWcSQgoNbmVpZ2hib3JfaW5mbxgLIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZxJIChBhbWJpZW50X2xpZ2h0aW5nGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQW1iaWVudExpZ2h0aW5nQ29uZmlnEkgKEGRldGVjdGlvbl9zZW5zb3IYDSABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcSPQoKcGF4Y291bnRlchgOIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWcSDwoHdmVyc2lvbhgIIAEoDUJkChNjb20uZ2Vla3N2aWxsZS5tZXNoQg9Mb2NhbE9ubHlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z", [L, R]), cl = /* @__PURE__ */ I(sl, 0), ll = /* @__PURE__ */ I(sl, 1), ul = E({
	DeviceProfileSchema: () => fl,
	file_clientonly: () => dl
}), dl = /* @__PURE__ */ F("ChBjbGllbnRvbmx5LnByb3RvEgptZXNodGFzdGljIqkDCg1EZXZpY2VQcm9maWxlEhYKCWxvbmdfbmFtZRgBIAEoCUgAiAEBEhcKCnNob3J0X25hbWUYAiABKAlIAYgBARIYCgtjaGFubmVsX3VybBgDIAEoCUgCiAEBEiwKBmNvbmZpZxgEIAEoCzIXLm1lc2h0YXN0aWMuTG9jYWxDb25maWdIA4gBARI5Cg1tb2R1bGVfY29uZmlnGAUgASgLMh0ubWVzaHRhc3RpYy5Mb2NhbE1vZHVsZUNvbmZpZ0gEiAEBEjEKDmZpeGVkX3Bvc2l0aW9uGAYgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbkgFiAEBEhUKCHJpbmd0b25lGAcgASgJSAaIAQESHAoPY2FubmVkX21lc3NhZ2VzGAggASgJSAeIAQFCDAoKX2xvbmdfbmFtZUINCgtfc2hvcnRfbmFtZUIOCgxfY2hhbm5lbF91cmxCCQoHX2NvbmZpZ0IQCg5fbW9kdWxlX2NvbmZpZ0IRCg9fZml4ZWRfcG9zaXRpb25CCwoJX3Jpbmd0b25lQhIKEF9jYW5uZWRfbWVzc2FnZXNCZQoTY29tLmdlZWtzdmlsbGUubWVzaEIQQ2xpZW50T25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [sl, U]), fl = /* @__PURE__ */ I(dl, 0), pl = E({
	MapReportSchema: () => gl,
	ServiceEnvelopeSchema: () => hl,
	file_mqtt: () => ml
}), ml = /* @__PURE__ */ F("CgptcXR0LnByb3RvEgptZXNodGFzdGljImEKD1NlcnZpY2VFbnZlbG9wZRImCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXQSEgoKY2hhbm5lbF9pZBgCIAEoCRISCgpnYXRld2F5X2lkGAMgASgJIt8DCglNYXBSZXBvcnQSEQoJbG9uZ19uYW1lGAEgASgJEhIKCnNob3J0X25hbWUYAiABKAkSMgoEcm9sZRgDIAEoDjIkLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5Sb2xlEisKCGh3X21vZGVsGAQgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhgKEGZpcm13YXJlX3ZlcnNpb24YBSABKAkSOAoGcmVnaW9uGAYgASgOMigubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5SZWdpb25Db2RlEj8KDG1vZGVtX3ByZXNldBgHIAEoDjIpLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuTW9kZW1QcmVzZXQSGwoTaGFzX2RlZmF1bHRfY2hhbm5lbBgIIAEoCBISCgpsYXRpdHVkZV9pGAkgASgPEhMKC2xvbmdpdHVkZV9pGAogASgPEhAKCGFsdGl0dWRlGAsgASgFEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgMIAEoDRIeChZudW1fb25saW5lX2xvY2FsX25vZGVzGA0gASgNEiEKGWhhc19vcHRlZF9yZXBvcnRfbG9jYXRpb24YDiABKAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTVFUVFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [L, U]), hl = /* @__PURE__ */ I(ml, 0), gl = /* @__PURE__ */ I(ml, 1), _l = E({
	PaxcountSchema: () => yl,
	file_paxcount: () => vl
}), vl = /* @__PURE__ */ F("Cg5wYXhjb3VudC5wcm90bxIKbWVzaHRhc3RpYyI1CghQYXhjb3VudBIMCgR3aWZpGAEgASgNEgsKA2JsZRgCIAEoDRIOCgZ1cHRpbWUYAyABKA1CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUGF4Y291bnRQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), yl = /* @__PURE__ */ I(vl, 0), bl = E({
	PowerMonSchema: () => Sl,
	PowerMon_State: () => Cl,
	PowerMon_StateSchema: () => wl,
	PowerStressMessageSchema: () => Tl,
	PowerStressMessage_Opcode: () => El,
	PowerStressMessage_OpcodeSchema: () => Dl,
	file_powermon: () => xl
}), xl = /* @__PURE__ */ F("Cg5wb3dlcm1vbi5wcm90bxIKbWVzaHRhc3RpYyLgAQoIUG93ZXJNb24i0wEKBVN0YXRlEggKBE5vbmUQABIRCg1DUFVfRGVlcFNsZWVwEAESEgoOQ1BVX0xpZ2h0U2xlZXAQAhIMCghWZXh0MV9PbhAEEg0KCUxvcmFfUlhPbhAIEg0KCUxvcmFfVFhPbhAQEhEKDUxvcmFfUlhBY3RpdmUQIBIJCgVCVF9PbhBAEgsKBkxFRF9PbhCAARIOCglTY3JlZW5fT24QgAISEwoOU2NyZWVuX0RyYXdpbmcQgAQSDAoHV2lmaV9PbhCACBIPCgpHUFNfQWN0aXZlEIAQIv8CChJQb3dlclN0cmVzc01lc3NhZ2USMgoDY21kGAEgASgOMiUubWVzaHRhc3RpYy5Qb3dlclN0cmVzc01lc3NhZ2UuT3Bjb2RlEhMKC251bV9zZWNvbmRzGAIgASgCIp8CCgZPcGNvZGUSCQoFVU5TRVQQABIOCgpQUklOVF9JTkZPEAESDwoLRk9SQ0VfUVVJRVQQAhINCglFTkRfUVVJRVQQAxINCglTQ1JFRU5fT04QEBIOCgpTQ1JFRU5fT0ZGEBESDAoIQ1BVX0lETEUQIBIRCg1DUFVfREVFUFNMRUVQECESDgoKQ1BVX0ZVTExPThAiEgoKBkxFRF9PThAwEgsKB0xFRF9PRkYQMRIMCghMT1JBX09GRhBAEgsKB0xPUkFfVFgQQRILCgdMT1JBX1JYEEISCgoGQlRfT0ZGEFASCQoFQlRfT04QURIMCghXSUZJX09GRhBgEgsKB1dJRklfT04QYRILCgdHUFNfT0ZGEHASCgoGR1BTX09OEHFCYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUG93ZXJNb25Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Sl = /* @__PURE__ */ I(xl, 0), Cl = /* @__PURE__ */ function(e) {
	return e[e.None = 0] = "None", e[e.CPU_DeepSleep = 1] = "CPU_DeepSleep", e[e.CPU_LightSleep = 2] = "CPU_LightSleep", e[e.Vext1_On = 4] = "Vext1_On", e[e.Lora_RXOn = 8] = "Lora_RXOn", e[e.Lora_TXOn = 16] = "Lora_TXOn", e[e.Lora_RXActive = 32] = "Lora_RXActive", e[e.BT_On = 64] = "BT_On", e[e.LED_On = 128] = "LED_On", e[e.Screen_On = 256] = "Screen_On", e[e.Screen_Drawing = 512] = "Screen_Drawing", e[e.Wifi_On = 1024] = "Wifi_On", e[e.GPS_Active = 2048] = "GPS_Active", e;
}({}), wl = /* @__PURE__ */ N(xl, 0, 0), Tl = /* @__PURE__ */ I(xl, 1), El = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.PRINT_INFO = 1] = "PRINT_INFO", e[e.FORCE_QUIET = 2] = "FORCE_QUIET", e[e.END_QUIET = 3] = "END_QUIET", e[e.SCREEN_ON = 16] = "SCREEN_ON", e[e.SCREEN_OFF = 17] = "SCREEN_OFF", e[e.CPU_IDLE = 32] = "CPU_IDLE", e[e.CPU_DEEPSLEEP = 33] = "CPU_DEEPSLEEP", e[e.CPU_FULLON = 34] = "CPU_FULLON", e[e.LED_ON = 48] = "LED_ON", e[e.LED_OFF = 49] = "LED_OFF", e[e.LORA_OFF = 64] = "LORA_OFF", e[e.LORA_TX = 65] = "LORA_TX", e[e.LORA_RX = 66] = "LORA_RX", e[e.BT_OFF = 80] = "BT_OFF", e[e.BT_ON = 81] = "BT_ON", e[e.WIFI_OFF = 96] = "WIFI_OFF", e[e.WIFI_ON = 97] = "WIFI_ON", e[e.GPS_OFF = 112] = "GPS_OFF", e[e.GPS_ON = 113] = "GPS_ON", e;
}({}), Dl = /* @__PURE__ */ N(xl, 1, 0), Ol = E({
	HardwareMessageSchema: () => Al,
	HardwareMessage_Type: () => jl,
	HardwareMessage_TypeSchema: () => Ml,
	file_remote_hardware: () => kl
}), kl = /* @__PURE__ */ F("ChVyZW1vdGVfaGFyZHdhcmUucHJvdG8SCm1lc2h0YXN0aWMi1gEKD0hhcmR3YXJlTWVzc2FnZRIuCgR0eXBlGAEgASgOMiAubWVzaHRhc3RpYy5IYXJkd2FyZU1lc3NhZ2UuVHlwZRIRCglncGlvX21hc2sYAiABKAQSEgoKZ3Bpb192YWx1ZRgDIAEoBCJsCgRUeXBlEgkKBVVOU0VUEAASDwoLV1JJVEVfR1BJT1MQARIPCgtXQVRDSF9HUElPUxACEhEKDUdQSU9TX0NIQU5HRUQQAxIOCgpSRUFEX0dQSU9TEAQSFAoQUkVBRF9HUElPU19SRVBMWRAFQmMKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDlJlbW90ZUhhcmR3YXJlWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Al = /* @__PURE__ */ I(kl, 0), jl = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.WRITE_GPIOS = 1] = "WRITE_GPIOS", e[e.WATCH_GPIOS = 2] = "WATCH_GPIOS", e[e.GPIOS_CHANGED = 3] = "GPIOS_CHANGED", e[e.READ_GPIOS = 4] = "READ_GPIOS", e[e.READ_GPIOS_REPLY = 5] = "READ_GPIOS_REPLY", e;
}({}), Ml = /* @__PURE__ */ N(kl, 0, 0), Nl = E({
	RTTTLConfigSchema: () => Fl,
	file_rtttl: () => Pl
}), Pl = /* @__PURE__ */ F("CgtydHR0bC5wcm90bxIKbWVzaHRhc3RpYyIfCgtSVFRUTENvbmZpZxIQCghyaW5ndG9uZRgBIAEoCUJmChNjb20uZ2Vla3N2aWxsZS5tZXNoQhFSVFRUTENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), Fl = /* @__PURE__ */ I(Pl, 0), Il = E({
	StoreAndForwardSchema: () => Rl,
	StoreAndForward_HeartbeatSchema: () => Vl,
	StoreAndForward_HistorySchema: () => Bl,
	StoreAndForward_RequestResponse: () => Hl,
	StoreAndForward_RequestResponseSchema: () => Ul,
	StoreAndForward_StatisticsSchema: () => zl,
	file_storeforward: () => Ll
}), Ll = /* @__PURE__ */ F("ChJzdG9yZWZvcndhcmQucHJvdG8SCm1lc2h0YXN0aWMinAcKD1N0b3JlQW5kRm9yd2FyZBI3CgJychgBIAEoDjIrLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlJlcXVlc3RSZXNwb25zZRI3CgVzdGF0cxgCIAEoCzImLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlN0YXRpc3RpY3NIABI2CgdoaXN0b3J5GAMgASgLMiMubWVzaHRhc3RpYy5TdG9yZUFuZEZvcndhcmQuSGlzdG9yeUgAEjoKCWhlYXJ0YmVhdBgEIAEoCzIlLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLkhlYXJ0YmVhdEgAEg4KBHRleHQYBSABKAxIABrNAQoKU3RhdGlzdGljcxIWCg5tZXNzYWdlc190b3RhbBgBIAEoDRIWCg5tZXNzYWdlc19zYXZlZBgCIAEoDRIUCgxtZXNzYWdlc19tYXgYAyABKA0SDwoHdXBfdGltZRgEIAEoDRIQCghyZXF1ZXN0cxgFIAEoDRIYChByZXF1ZXN0c19oaXN0b3J5GAYgASgNEhEKCWhlYXJ0YmVhdBgHIAEoCBISCgpyZXR1cm5fbWF4GAggASgNEhUKDXJldHVybl93aW5kb3cYCSABKA0aSQoHSGlzdG9yeRIYChBoaXN0b3J5X21lc3NhZ2VzGAEgASgNEg4KBndpbmRvdxgCIAEoDRIUCgxsYXN0X3JlcXVlc3QYAyABKA0aLgoJSGVhcnRiZWF0Eg4KBnBlcmlvZBgBIAEoDRIRCglzZWNvbmRhcnkYAiABKA0ivAIKD1JlcXVlc3RSZXNwb25zZRIJCgVVTlNFVBAAEhAKDFJPVVRFUl9FUlJPUhABEhQKEFJPVVRFUl9IRUFSVEJFQVQQAhIPCgtST1VURVJfUElORxADEg8KC1JPVVRFUl9QT05HEAQSDwoLUk9VVEVSX0JVU1kQBRISCg5ST1VURVJfSElTVE9SWRAGEhAKDFJPVVRFUl9TVEFUUxAHEhYKElJPVVRFUl9URVhUX0RJUkVDVBAIEhkKFVJPVVRFUl9URVhUX0JST0FEQ0FTVBAJEhAKDENMSUVOVF9FUlJPUhBAEhIKDkNMSUVOVF9ISVNUT1JZEEESEAoMQ0xJRU5UX1NUQVRTEEISDwoLQ0xJRU5UX1BJTkcQQxIPCgtDTElFTlRfUE9ORxBEEhAKDENMSUVOVF9BQk9SVBBqQgkKB3ZhcmlhbnRCagoTY29tLmdlZWtzdmlsbGUubWVzaEIVU3RvcmVBbmRGb3J3YXJkUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Rl = /* @__PURE__ */ I(Ll, 0), zl = /* @__PURE__ */ I(Ll, 0, 0), Bl = /* @__PURE__ */ I(Ll, 0, 1), Vl = /* @__PURE__ */ I(Ll, 0, 2), Hl = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ROUTER_ERROR = 1] = "ROUTER_ERROR", e[e.ROUTER_HEARTBEAT = 2] = "ROUTER_HEARTBEAT", e[e.ROUTER_PING = 3] = "ROUTER_PING", e[e.ROUTER_PONG = 4] = "ROUTER_PONG", e[e.ROUTER_BUSY = 5] = "ROUTER_BUSY", e[e.ROUTER_HISTORY = 6] = "ROUTER_HISTORY", e[e.ROUTER_STATS = 7] = "ROUTER_STATS", e[e.ROUTER_TEXT_DIRECT = 8] = "ROUTER_TEXT_DIRECT", e[e.ROUTER_TEXT_BROADCAST = 9] = "ROUTER_TEXT_BROADCAST", e[e.CLIENT_ERROR = 64] = "CLIENT_ERROR", e[e.CLIENT_HISTORY = 65] = "CLIENT_HISTORY", e[e.CLIENT_STATS = 66] = "CLIENT_STATS", e[e.CLIENT_PING = 67] = "CLIENT_PING", e[e.CLIENT_PONG = 68] = "CLIENT_PONG", e[e.CLIENT_ABORT = 106] = "CLIENT_ABORT", e;
}({}), Ul = /* @__PURE__ */ N(Ll, 0, 0), Wl = {
	broadcastNum: 0xffffffff,
	minFwVer: 2.2
}, Gl = {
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
function Kl(e, t, n, r = !1) {
	let i = String(t), a = (e, t) => `\u001b[${t[0]}m${e}\u001b[${t[1]}m`, o = (e, t) => t != null && typeof t == "string" ? a(e, Gl[t]) : t != null && Array.isArray(t) ? t.reduce((e, t) => o(e, t), e) : t != null && t[e.trim()] != null ? o(e, t[e.trim()]) : t != null && t["*"] != null ? o(e, t["*"]) : e;
	return i.replace(/{{(.+?)}}/g, (t, i) => {
		let s = n[i] == null ? r ? "" : t : String(n[i]);
		return e.stylePrettyLogs ? o(s, e?.prettyLogStyles?.[i] ?? null) + a("", Gl.reset) : s;
	});
}
function K(e, t = 2, n = 0) {
	return e != null && isNaN(e) ? "" : (e = e == null ? e : e + n, t === 2 ? e == null ? "--" : e < 10 ? "0" + e : e.toString() : e == null ? "---" : e < 10 ? "00" + e : e < 100 ? "0" + e : e.toString());
}
function ql(e) {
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
var Jl = {
	getCallerStackFrame: Zl,
	getErrorTrace: Ql,
	getMeta: Xl,
	transportJSON: iu,
	transportFormatted: ru,
	isBuffer: au,
	isError: eu,
	prettyFormatLogObj: tu,
	prettyFormatErrorObj: nu
}, Yl = {
	runtime: "Nodejs",
	runtimeVersion: process?.version,
	hostname: Gt ? Gt() : void 0
};
function Xl(e, t, n, r, i, a) {
	return Object.assign({}, Yl, {
		name: i,
		parentNames: a,
		date: /* @__PURE__ */ new Date(),
		logLevelId: e,
		logLevelName: t,
		path: r ? void 0 : Zl(n)
	});
}
function Zl(e, t = Error()) {
	return $l(t?.stack?.split("\n")?.filter((e) => e.includes("    at "))?.[e]);
}
function Ql(e) {
	return e?.stack?.split("\n")?.reduce((e, t) => (t.includes("    at ") && e.push($l(t)), e), []);
}
function $l(e) {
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
		let n = e.split(" ("), r = e?.slice(-1) === ")" ? e?.match(/\(([^)]+)\)/)?.[1] : e, i = r?.includes(":") ? r?.replace("file://", "")?.replace(process.cwd(), "")?.split(":") : void 0, a = i?.pop(), o = i?.pop(), s = i?.pop(), c = Kt(`${s}:${o}`), l = s?.split("/")?.pop(), u = `${l}:${o}`;
		s != null && s.length > 0 && (t.fullFilePath = r, t.fileName = l, t.fileNameWithLine = u, t.fileColumn = a, t.fileLine = o, t.filePath = s, t.filePathWithLine = c, t.method = n?.[1] == null ? void 0 : n?.[0]);
	}
	return t;
}
function eu(e) {
	return Yt?.isNativeError == null ? e instanceof Error : Yt.isNativeError(e);
}
function tu(e, t) {
	return e.reduce((e, n) => (eu(n) ? e.errors.push(nu(n, t)) : e.args.push(n), e), {
		args: [],
		errors: []
	});
}
function nu(e, t) {
	let n = Ql(e).map((e) => Kl(t, t.prettyErrorStackTemplate, { ...e }, !0)), r = {
		errorName: ` ${e.name} `,
		errorMessage: Object.getOwnPropertyNames(e).reduce((t, n) => (n !== "stack" && t.push(e[n]), t), []).join(", "),
		errorStack: n.join("\n")
	};
	return Kl(t, t.prettyErrorTemplate, r);
}
function ru(e, t, n, r) {
	let i = (n.length > 0 && t.length > 0 ? "\n" : "") + n.join("\n");
	r.prettyInspectOptions.colors = r.stylePrettyLogs, console.log(e + Jt(r.prettyInspectOptions, ...t) + i);
}
function iu(e) {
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
function au(e) {
	return Buffer.isBuffer(e);
}
var ou = class {
	constructor(e, t, n = 4) {
		this.logObj = t, this.stackDepthLevel = n, this.runtime = Jl, this.settings = {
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
		if (e instanceof URL) return ql(e);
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
		t.includes("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}") ? t = t.replace("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}", "{{dateIsoStr}}") : this.settings.prettyLogTimeZone === "UTC" ? (n.yyyy = e?.date?.getUTCFullYear() ?? "----", n.mm = K(e?.date?.getUTCMonth(), 2, 1), n.dd = K(e?.date?.getUTCDate(), 2), n.hh = K(e?.date?.getUTCHours(), 2), n.MM = K(e?.date?.getUTCMinutes(), 2), n.ss = K(e?.date?.getUTCSeconds(), 2), n.ms = K(e?.date?.getUTCMilliseconds(), 3)) : (n.yyyy = e?.date?.getFullYear() ?? "----", n.mm = K(e?.date?.getMonth(), 2, 1), n.dd = K(e?.date?.getDate(), 2), n.hh = K(e?.date?.getHours(), 2), n.MM = K(e?.date?.getMinutes(), 2), n.ss = K(e?.date?.getSeconds(), 2), n.ms = K(e?.date?.getMilliseconds(), 3));
		let r = this.settings.prettyLogTimeZone === "UTC" ? e?.date : /* @__PURE__ */ new Date(e?.date?.getTime() - e?.date?.getTimezoneOffset() * 6e4);
		n.rawIsoStr = r?.toISOString(), n.dateIsoStr = r?.toISOString().replace("T", " ").replace("Z", ""), n.logLevelName = e?.logLevelName, n.fileNameWithLine = e?.path?.fileNameWithLine ?? "", n.filePathWithLine = e?.path?.filePathWithLine ?? "", n.fullFilePath = e?.path?.fullFilePath ?? "";
		let i = this.settings.parentNames?.join(this.settings.prettyErrorParentNamesSeparator);
		return i = i != null && e?.name != null ? i + this.settings.prettyErrorParentNamesSeparator : void 0, n.name = e?.name != null || i != null ? (i ?? "") + e?.name ?? "" : "", n.nameWithDelimiterPrefix = n.name.length > 0 ? this.settings.prettyErrorLoggerNameDelimiter + n.name : "", n.nameWithDelimiterSuffix = n.name.length > 0 ? n.name + this.settings.prettyErrorLoggerNameDelimiter : "", this.settings.overwrite?.addPlaceholders != null && this.settings.overwrite?.addPlaceholders(e, n), Kl(this.settings, t, n);
	}
}, su = class extends ou {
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
}, q = Ht({
	ChannelNumber: () => uu,
	DeviceStatusEnum: () => cu,
	Emitter: () => J,
	EmitterScope: () => lu
}), cu = /* @__PURE__ */ function(e) {
	return e[e.DeviceRestarting = 1] = "DeviceRestarting", e[e.DeviceDisconnected = 2] = "DeviceDisconnected", e[e.DeviceConnecting = 3] = "DeviceConnecting", e[e.DeviceReconnecting = 4] = "DeviceReconnecting", e[e.DeviceConnected = 5] = "DeviceConnected", e[e.DeviceConfiguring = 6] = "DeviceConfiguring", e[e.DeviceConfigured = 7] = "DeviceConfigured", e;
}({}), lu = /* @__PURE__ */ function(e) {
	return e[e.MeshDevice = 1] = "MeshDevice", e[e.SerialConnection = 2] = "SerialConnection", e[e.NodeSerialConnection = 3] = "NodeSerialConnection", e[e.BleConnection = 4] = "BleConnection", e[e.HttpConnection = 5] = "HttpConnection", e;
}({}), J = /* @__PURE__ */ function(e) {
	return e[e.Constructor = 0] = "Constructor", e[e.SendText = 1] = "SendText", e[e.SendWaypoint = 2] = "SendWaypoint", e[e.SendPacket = 3] = "SendPacket", e[e.SendRaw = 4] = "SendRaw", e[e.SetConfig = 5] = "SetConfig", e[e.SetModuleConfig = 6] = "SetModuleConfig", e[e.ConfirmSetConfig = 7] = "ConfirmSetConfig", e[e.SetOwner = 8] = "SetOwner", e[e.SetChannel = 9] = "SetChannel", e[e.ConfirmSetChannel = 10] = "ConfirmSetChannel", e[e.ClearChannel = 11] = "ClearChannel", e[e.GetChannel = 12] = "GetChannel", e[e.GetAllChannels = 13] = "GetAllChannels", e[e.GetConfig = 14] = "GetConfig", e[e.GetModuleConfig = 15] = "GetModuleConfig", e[e.GetOwner = 16] = "GetOwner", e[e.Configure = 17] = "Configure", e[e.HandleFromRadio = 18] = "HandleFromRadio", e[e.HandleMeshPacket = 19] = "HandleMeshPacket", e[e.Connect = 20] = "Connect", e[e.Ping = 21] = "Ping", e[e.ReadFromRadio = 22] = "ReadFromRadio", e[e.WriteToRadio = 23] = "WriteToRadio", e[e.SetDebugMode = 24] = "SetDebugMode", e[e.GetMetadata = 25] = "GetMetadata", e[e.ResetNodes = 26] = "ResetNodes", e[e.Shutdown = 27] = "Shutdown", e[e.Reboot = 28] = "Reboot", e[e.RebootOta = 29] = "RebootOta", e[e.FactoryReset = 30] = "FactoryReset", e[e.EnterDfuMode = 31] = "EnterDfuMode", e[e.RemoveNodeByNum = 32] = "RemoveNodeByNum", e[e.SetCannedMessages = 33] = "SetCannedMessages", e[e.Disconnect = 34] = "Disconnect", e[e.ConnectionStatus = 35] = "ConnectionStatus", e;
}({}), uu = /* @__PURE__ */ function(e) {
	return e[e.Primary = 0] = "Primary", e[e.Channel1 = 1] = "Channel1", e[e.Channel2 = 2] = "Channel2", e[e.Channel3 = 3] = "Channel3", e[e.Channel4 = 4] = "Channel4", e[e.Channel5 = 5] = "Channel5", e[e.Channel6 = 6] = "Channel6", e[e.Admin = 7] = "Admin", e;
}({}), du = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherWrapper.js": ((e) => {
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
}) }), fu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/Subscription.js": ((e) => {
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
}) }), pu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/management/EventManagement.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventManagement = class {
		constructor(e) {
			this.unsub = e, this.propagationStopped = !1;
		}
		stopPropagation() {
			this.propagationStopped = !0;
		}
	};
}) }), mu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = du(), n = fu(), r = pu();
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
}) }), hu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatchError.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatchError = class extends Error {
		constructor(e) {
			super(e);
		}
	};
}) }), gu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/EventListBase.js": ((e) => {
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
}) }), _u = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/handling/HandlingBase.js": ((e) => {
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
}) }), vu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/PromiseSubscription.js": ((e) => {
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
}) }), yu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/PromiseDispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = vu(), n = pu(), r = mu(), i = hu();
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
}) }), bu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SubscriptionChangeEventDispatcher = e.HandlingBase = e.PromiseDispatcherBase = e.PromiseSubscription = e.DispatchError = e.EventManagement = e.EventListBase = e.DispatcherWrapper = e.DispatcherBase = e.Subscription = void 0;
	let t = mu();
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
	let n = hu();
	Object.defineProperty(e, "DispatchError", {
		enumerable: !0,
		get: function() {
			return n.DispatchError;
		}
	});
	let r = du();
	Object.defineProperty(e, "DispatcherWrapper", {
		enumerable: !0,
		get: function() {
			return r.DispatcherWrapper;
		}
	});
	let i = gu();
	Object.defineProperty(e, "EventListBase", {
		enumerable: !0,
		get: function() {
			return i.EventListBase;
		}
	});
	let a = pu();
	Object.defineProperty(e, "EventManagement", {
		enumerable: !0,
		get: function() {
			return a.EventManagement;
		}
	});
	let o = _u();
	Object.defineProperty(e, "HandlingBase", {
		enumerable: !0,
		get: function() {
			return o.HandlingBase;
		}
	});
	let s = yu();
	Object.defineProperty(e, "PromiseDispatcherBase", {
		enumerable: !0,
		get: function() {
			return s.PromiseDispatcherBase;
		}
	});
	let c = vu();
	Object.defineProperty(e, "PromiseSubscription", {
		enumerable: !0,
		get: function() {
			return c.PromiseSubscription;
		}
	});
	let l = fu();
	Object.defineProperty(e, "Subscription", {
		enumerable: !0,
		get: function() {
			return l.Subscription;
		}
	});
}) }), xu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventDispatcher.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = bu();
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
}) }), Su = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = bu(), n = xu();
	e.SimpleEventList = class extends t.EventListBase {
		constructor() {
			super();
		}
		createDispatcher() {
			return new n.SimpleEventDispatcher();
		}
	};
}) }), Cu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventHandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = bu(), n = Su();
	e.SimpleEventHandlingBase = class extends t.HandlingBase {
		constructor() {
			super(new n.SimpleEventList());
		}
	};
}) }), wu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/NonUniformSimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = xu();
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
}) }), Tu = /* @__PURE__ */ T({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.NonUniformSimpleEventList = e.SimpleEventList = e.SimpleEventHandlingBase = e.SimpleEventDispatcher = void 0;
	let t = xu();
	Object.defineProperty(e, "SimpleEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SimpleEventDispatcher;
		}
	});
	let n = Cu();
	Object.defineProperty(e, "SimpleEventHandlingBase", {
		enumerable: !0,
		get: function() {
			return n.SimpleEventHandlingBase;
		}
	});
	let r = wu();
	Object.defineProperty(e, "NonUniformSimpleEventList", {
		enumerable: !0,
		get: function() {
			return r.NonUniformSimpleEventList;
		}
	});
	let i = Su();
	Object.defineProperty(e, "SimpleEventList", {
		enumerable: !0,
		get: function() {
			return i.SimpleEventList;
		}
	});
}) }), Y = /* @__PURE__ */ Wt(Tu(), 1), Eu = class {
	constructor() {
		this.onLogEvent = new Y.SimpleEventDispatcher(), this.onFromRadio = new Y.SimpleEventDispatcher(), this.onMeshPacket = new Y.SimpleEventDispatcher(), this.onMyNodeInfo = new Y.SimpleEventDispatcher(), this.onNodeInfoPacket = new Y.SimpleEventDispatcher(), this.onChannelPacket = new Y.SimpleEventDispatcher(), this.onConfigPacket = new Y.SimpleEventDispatcher(), this.onModuleConfigPacket = new Y.SimpleEventDispatcher(), this.onAtakPacket = new Y.SimpleEventDispatcher(), this.onMessagePacket = new Y.SimpleEventDispatcher(), this.onRemoteHardwarePacket = new Y.SimpleEventDispatcher(), this.onPositionPacket = new Y.SimpleEventDispatcher(), this.onUserPacket = new Y.SimpleEventDispatcher(), this.onRoutingPacket = new Y.SimpleEventDispatcher(), this.onDeviceMetadataPacket = new Y.SimpleEventDispatcher(), this.onCannedMessageModulePacket = new Y.SimpleEventDispatcher(), this.onWaypointPacket = new Y.SimpleEventDispatcher(), this.onAudioPacket = new Y.SimpleEventDispatcher(), this.onDetectionSensorPacket = new Y.SimpleEventDispatcher(), this.onPingPacket = new Y.SimpleEventDispatcher(), this.onIpTunnelPacket = new Y.SimpleEventDispatcher(), this.onPaxcounterPacket = new Y.SimpleEventDispatcher(), this.onSerialPacket = new Y.SimpleEventDispatcher(), this.onStoreForwardPacket = new Y.SimpleEventDispatcher(), this.onRangeTestPacket = new Y.SimpleEventDispatcher(), this.onTelemetryPacket = new Y.SimpleEventDispatcher(), this.onZpsPacket = new Y.SimpleEventDispatcher(), this.onSimulatorPacket = new Y.SimpleEventDispatcher(), this.onTraceRoutePacket = new Y.SimpleEventDispatcher(), this.onNeighborInfoPacket = new Y.SimpleEventDispatcher(), this.onAtakPluginPacket = new Y.SimpleEventDispatcher(), this.onMapReportPacket = new Y.SimpleEventDispatcher(), this.onPrivatePacket = new Y.SimpleEventDispatcher(), this.onAtakForwarderPacket = new Y.SimpleEventDispatcher(), this.onClientNotificationPacket = new Y.SimpleEventDispatcher(), this.onDeviceStatus = new Y.SimpleEventDispatcher(), this.onLogRecord = new Y.SimpleEventDispatcher(), this.onMeshHeartbeat = new Y.SimpleEventDispatcher(), this.onDeviceDebugLog = new Y.SimpleEventDispatcher(), this.onPendingSettingsChange = new Y.SimpleEventDispatcher(), this.onQueueStatus = new Y.SimpleEventDispatcher();
	}
}, Du = /* @__PURE__ */ Wt(Tu(), 1), Ou = class {
	constructor() {
		this.queue = [], this.lock = !1, this.ackNotifier = new Du.SimpleEventDispatcher(), this.errorNotifier = new Du.SimpleEventDispatcher(), this.timeout = 6e4;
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
						let r = P(H.ToRadioSchema, e.data);
						if (r.payloadVariant.case === "heartbeat" || r.payloadVariant.case === "wantConfigId") {
							t(e.id);
							return;
						}
						console.warn(`Packet ${e.id} of type ${r.payloadVariant.case} timed out`), n({
							id: e.id,
							error: H.Routing_Error.TIMEOUT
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
		console.error(`Error received for packet ${e.id}: ${H.Routing_Error[e.error]}`), this.errorNotifier.dispatch(e);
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
}, ku = () => {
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
}, Au = () => new TransformStream({ transform(e, t) {
	let n = e.length, r = new Uint8Array([
		148,
		195,
		n >> 8 & 255,
		n & 255
	]);
	t.enqueue(new Uint8Array([...r, ...e]));
} }), ju = class {
	constructor(e) {
		this.sendRaw = e, this.rxBuffer = [], this.txBuffer = [], this.textEncoder = new TextEncoder(), this.counter = 0;
	}
	async downloadFile(e) {
		return await this.sendCommand(V.XModem_Control.STX, this.textEncoder.encode(e), 0);
	}
	async uploadFile(e, t) {
		for (let e = 0; e < t.length; e += 128) this.txBuffer.push(t.slice(e, e + 128));
		return await this.sendCommand(V.XModem_Control.SOH, this.textEncoder.encode(e), 0);
	}
	async sendCommand(e, t, n, r) {
		let i = j(H.ToRadioSchema, { payloadVariant: {
			case: "xmodemPacket",
			value: {
				buffer: t,
				control: e,
				seq: n,
				crc16: r
			}
		} });
		return await this.sendRaw(M(H.ToRadioSchema, i));
	}
	async handlePacket(e) {
		switch (await new Promise((e) => setTimeout(e, 100)), e.control) {
			case V.XModem_Control.NUL: break;
			case V.XModem_Control.SOH: return this.counter = e.seq, this.validateCrc16(e) ? (this.rxBuffer[this.counter] = e.buffer, this.sendCommand(V.XModem_Control.ACK)) : await this.sendCommand(V.XModem_Control.NAK, void 0, e.seq);
			case V.XModem_Control.STX:
			case V.XModem_Control.EOT: break;
			case V.XModem_Control.ACK:
				if (this.counter++, this.txBuffer[this.counter - 1]) return this.sendCommand(V.XModem_Control.SOH, this.txBuffer[this.counter - 1], this.counter, Zt(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
				if (this.counter === this.txBuffer.length + 1) return this.sendCommand(V.XModem_Control.EOT);
				this.clear();
				break;
			case V.XModem_Control.NAK: return this.sendCommand(V.XModem_Control.SOH, this.txBuffer[this.counter], this.counter, Zt(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
			case V.XModem_Control.CAN:
				this.clear();
				break;
			case V.XModem_Control.CTRLZ:
		}
		return Promise.resolve(0);
	}
	validateCrc16(e) {
		return Zt(e.buffer) === e.crc16;
	}
	clear() {
		this.counter = 0, this.rxBuffer = [], this.txBuffer = [];
	}
}, Mu = Ht({
	EventSystem: () => Eu,
	Queue: () => Ou,
	Xmodem: () => ju,
	fromDeviceStream: () => ku,
	toDeviceStream: () => Au
}), Nu = (e) => new WritableStream({ write(t) {
	switch (t.type) {
		case "status": {
			let { status: n, reason: r } = t.data;
			e.updateDeviceStatus(n), e.log.info(J[J.ConnectionStatus], `🔗 ${cu[n]} ${r ? `(${r})` : ""}`);
			break;
		}
		case "debug": break;
		case "packet": {
			let n;
			try {
				n = P(H.FromRadioSchema, t.data);
			} catch (t) {
				e.log.error(J[J.HandleFromRadio], "⚠️  Received undecodable packet", t);
				break;
			}
			switch (e.events.onFromRadio.dispatch(n), n.payloadVariant.case) {
				case "packet":
					try {
						e.handleMeshPacket(n.payloadVariant.value);
					} catch (t) {
						e.log.error(J[J.HandleFromRadio], "⚠️  Unable to handle mesh packet", t);
					}
					break;
				case "myInfo":
					e.events.onMyNodeInfo.dispatch(n.payloadVariant.value), e.log.info(J[J.HandleFromRadio], "📱 Received Node info for this device");
					break;
				case "nodeInfo":
					e.log.info(J[J.HandleFromRadio], `📱 Received Node Info packet for node: ${n.payloadVariant.value.num}`), e.events.onNodeInfoPacket.dispatch(n.payloadVariant.value), n.payloadVariant.value.position && e.events.onPositionPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: uu.Primary,
						data: n.payloadVariant.value.position
					}), n.payloadVariant.value.user && e.events.onUserPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: uu.Primary,
						data: n.payloadVariant.value.user
					});
					break;
				case "config":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(J[J.HandleFromRadio], `💾 Received Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(J[J.HandleFromRadio], "⚠️ Received Config packet of variant: UNK"), e.events.onConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "logRecord":
					e.log.trace(J[J.HandleFromRadio], "Received onLogRecord"), e.events.onLogRecord.dispatch(n.payloadVariant.value);
					break;
				case "configCompleteId":
					n.payloadVariant.value !== e.configId && e.log.error(J[J.HandleFromRadio], `❌ Invalid config id received from device, expected ${e.configId} but received ${n.payloadVariant.value}`), e.log.info(J[J.HandleFromRadio], `⚙️ Valid config id received from device: ${e.configId}`), e.updateDeviceStatus(cu.DeviceConfigured);
					break;
				case "rebooted":
					e.configure().catch(() => {});
					break;
				case "moduleConfig":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(J[J.HandleFromRadio], `💾 Received Module Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(J[J.HandleFromRadio], "⚠️ Received Module Config packet of variant: UNK"), e.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "channel":
					e.log.trace(J[J.HandleFromRadio], `🔐 Received Channel: ${n.payloadVariant.value.index}`), e.events.onChannelPacket.dispatch(n.payloadVariant.value);
					break;
				case "queueStatus":
					e.log.trace(J[J.HandleFromRadio], `🚧 Received Queue Status: ${n.payloadVariant.value}`), e.events.onQueueStatus.dispatch(n.payloadVariant.value);
					break;
				case "xmodemPacket":
					e.xModem.handlePacket(n.payloadVariant.value);
					break;
				case "metadata":
					Number.parseFloat(n.payloadVariant.value.firmwareVersion) < Wl.minFwVer && e.log.fatal(J[J.HandleFromRadio], `Device firmware outdated. Min supported: ${Wl.minFwVer} got : ${n.payloadVariant.value.firmwareVersion}`), e.log.debug(J[J.GetMetadata], "🏷️ Received metadata packet"), e.events.onDeviceMetadataPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: 0,
						to: 0,
						type: "direct",
						channel: uu.Primary,
						data: n.payloadVariant.value
					});
					break;
				case "mqttClientProxyMessage": break;
				case "clientNotification":
					e.log.trace(J[J.HandleFromRadio], `📣 Received ClientNotification: ${n.payloadVariant.value.message}`), e.events.onClientNotificationPacket.dispatch(n.payloadVariant.value);
					break;
				default: e.log.warn(J[J.HandleFromRadio], `⚠️ Unhandled payload variant: ${n.payloadVariant.case}`);
			}
		}
	}
} }), Pu = class {
	constructor(e, t) {
		this.log = new su({
			name: "iMeshDevice",
			prettyLogTemplate: "{{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	[{{name}}]	"
		}), this.transport = e, this.deviceStatus = cu.DeviceDisconnected, this.isConfigured = !1, this.pendingSettingsChanges = !1, this.myNodeInfo = j(H.MyNodeInfoSchema), this.configId = t ?? this.generateRandId(), this.queue = new Ou(), this.events = new Eu(), this.xModem = new ju(this.sendRaw.bind(this)), this.events.onDeviceStatus.subscribe((e) => {
			this.deviceStatus = e, e === cu.DeviceConfigured ? this.isConfigured = !0 : e === cu.DeviceConfiguring ? this.isConfigured = !1 : e === cu.DeviceDisconnected && (this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete());
		}), this.events.onMyNodeInfo.subscribe((e) => {
			this.myNodeInfo = e;
		}), this.events.onPendingSettingsChange.subscribe((e) => {
			this.pendingSettingsChanges = e;
		}), this.transport.fromDevice.pipeTo(Nu(this));
	}
	async sendText(e, t, n, r, i, a) {
		this.log.debug(J[J.SendText], `📤 Sending message to ${t ?? "broadcast"} on channel ${r?.toString() ?? 0}`);
		let o = new TextEncoder();
		return await this.sendPacket(o.encode(e), z.PortNum.TEXT_MESSAGE_APP, t ?? "broadcast", r, n, !1, !0, i, a);
	}
	sendWaypoint(e, t, n) {
		return this.log.debug(J[J.SendWaypoint], `📤 Sending waypoint to ${t} on channel ${n?.toString() ?? 0}`), e.id = this.generateRandId(), this.sendPacket(M(H.WaypointSchema, e), z.PortNum.WAYPOINT_APP, t, n, !0, !1);
	}
	async sendPacket(e, t, n, r = uu.Primary, i = !0, a = !0, o = !1, s, c) {
		this.log.trace(J[J.SendPacket], `📤 Sending ${z.PortNum[t]} to ${n}`);
		let l = j(H.MeshPacketSchema, {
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
			to: n === "broadcast" ? Wl.broadcastNum : n === "self" ? this.myNodeInfo.myNodeNum : n,
			id: this.generateRandId(),
			wantAck: i,
			channel: r
		}), u = j(H.ToRadioSchema, { payloadVariant: {
			case: "packet",
			value: l
		} });
		return o && (l.rxTime = Math.trunc(Date.now() / 1e3), this.handleMeshPacket(l)), await this.sendRaw(M(H.ToRadioSchema, u), l.id);
	}
	async sendRaw(e, t = this.generateRandId()) {
		if (e.length > 512) throw Error("Message longer than 512 bytes, it will not be sent!");
		return this.queue.push({
			id: t,
			data: e
		}), await this.queue.processQueue(this.transport.toDevice), this.queue.wait(t);
	}
	async setConfig(e) {
		this.log.debug(J[J.SetConfig], `⚙️ Setting config, Variant: ${e.payloadVariant.case ?? "Unknown"}`), this.pendingSettingsChanges || await this.beginEditSettings();
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setConfig",
			value: e
		} });
		return this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async setModuleConfig(e) {
		this.log.debug(J[J.SetModuleConfig], "⚙️ Setting module config");
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setModuleConfig",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async setCannedMessages(e) {
		this.log.debug(J[J.SetCannedMessages], "⚙️ Setting CannedMessages");
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setCannedMessageModuleMessages",
			value: e.messages
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async setOwner(e) {
		this.log.debug(J[J.SetOwner], "👤 Setting owner");
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setOwner",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async setChannel(e) {
		this.log.debug(J[J.SetChannel], `📻 Setting Channel: ${e.index}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async enterDfuMode() {
		this.log.debug(J[J.EnterDfuMode], "🔌 Entering DFU mode");
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "enterDfuModeRequest",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async setPosition(e) {
		return await this.sendPacket(M(H.PositionSchema, e), z.PortNum.POSITION_APP, "self");
	}
	async setFixedPosition(e, t) {
		let n = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setFixedPosition",
			value: j(H.PositionSchema, {
				latitudeI: Math.floor(e / 1e-7),
				longitudeI: Math.floor(t / 1e-7)
			})
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, n), z.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async removeFixedPosition() {
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "removeFixedPosition",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async getChannel(e) {
		this.log.debug(J[J.GetChannel], `📻 Requesting Channel: ${e}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "getChannelRequest",
			value: e + 1
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async getConfig(e) {
		this.log.debug(J[J.GetConfig], "⚙️ Requesting config");
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "getConfigRequest",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async getModuleConfig(e) {
		this.log.debug(J[J.GetModuleConfig], "⚙️ Requesting module config");
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "getModuleConfigRequest",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async getOwner() {
		this.log.debug(J[J.GetOwner], "👤 Requesting owner");
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "getOwnerRequest",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async getMetadata(e) {
		this.log.debug(J[J.GetMetadata], `🏷️ Requesting metadata from ${e}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "getDeviceMetadataRequest",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, e, uu.Admin);
	}
	async clearChannel(e) {
		this.log.debug(J[J.ClearChannel], `📻 Clearing Channel ${e}`);
		let t = j(Ma.ChannelSchema, {
			index: e,
			role: Ma.Channel_Role.DISABLED
		}), n = j(W.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: t
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, n), z.PortNum.ADMIN_APP, "self");
	}
	async beginEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!0);
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "beginEditSettings",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async commitEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!1);
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "commitEditSettings",
			value: !0
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async resetNodes() {
		this.log.debug(J[J.ResetNodes], "📻 Resetting NodeDB");
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "nodedbReset",
			value: 1
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async removeNodeByNum(e) {
		this.log.debug(J[J.RemoveNodeByNum], `📻 Removing Node ${e} from NodeDB`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "removeByNodenum",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async shutdown(e) {
		this.log.debug(J[J.Shutdown], `🔌 Shutting down ${e > 2 ? "now" : `in ${e} seconds`}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "shutdownSeconds",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async reboot(e) {
		this.log.debug(J[J.Reboot], `🔌 Rebooting node ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "rebootSeconds",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async rebootOta(e) {
		this.log.debug(J[J.RebootOta], `🔌 Rebooting into OTA mode ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = j(W.AdminMessageSchema, { payloadVariant: {
			case: "rebootOtaSeconds",
			value: e
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, t), z.PortNum.ADMIN_APP, "self");
	}
	async factoryResetDevice() {
		this.log.debug(J[J.FactoryReset], "♻️ Factory resetting device");
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetDevice",
			value: 1
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	async factoryResetConfig() {
		this.log.debug(J[J.FactoryReset], "♻️ Factory resetting config");
		let e = j(W.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetConfig",
			value: 1
		} });
		return await this.sendPacket(M(W.AdminMessageSchema, e), z.PortNum.ADMIN_APP, "self");
	}
	configure() {
		this.log.debug(J[J.Configure], "⚙️ Requesting device configuration"), this.updateDeviceStatus(cu.DeviceConfiguring);
		let e = j(H.ToRadioSchema, { payloadVariant: {
			case: "wantConfigId",
			value: this.configId
		} });
		return this.sendRaw(M(H.ToRadioSchema, e)).catch((e) => {
			throw this.deviceStatus === cu.DeviceDisconnected ? Error("Device connection lost") : e;
		});
	}
	heartbeat() {
		this.log.debug(J[J.Ping], "❤️ Send heartbeat ping to radio");
		let e = j(H.ToRadioSchema, { payloadVariant: {
			case: "heartbeat",
			value: {}
		} });
		return this.sendRaw(M(H.ToRadioSchema, e));
	}
	setHeartbeatInterval(e) {
		this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this._heartbeatIntervalId = setInterval(() => {
			this.heartbeat().catch((e) => {
				this.log.error(J[J.Ping], `⚠️ Unable to send heartbeat: ${e.message}`);
			});
		}, e);
	}
	async traceRoute(e) {
		let t = j(H.RouteDiscoverySchema, { route: [] });
		return await this.sendPacket(M(H.RouteDiscoverySchema, t), z.PortNum.TRACEROUTE_APP, e);
	}
	async requestPosition(e) {
		return await this.sendPacket(/* @__PURE__ */ new Uint8Array(), z.PortNum.POSITION_APP, e);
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
		this.log.debug(J[J.Disconnect], "🔌 Disconnecting from device"), this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete(), await this.transport.toDevice.close(), await this.transport.disconnect();
	}
	handleMeshPacket(e) {
		switch (this.events.onMeshPacket.dispatch(e), e.from !== this.myNodeInfo.myNodeNum && this.events.onMeshHeartbeat.dispatch(/* @__PURE__ */ new Date()), e.payloadVariant.case) {
			case "decoded":
				this.handleDecodedPacket(e.payloadVariant.value, e);
				break;
			case "encrypted":
				this.log.debug(J[J.HandleMeshPacket], "🔐 Device received encrypted data packet, ignoring.");
				break;
			default: throw Error(`Unhandled case ${e.payloadVariant.case}`);
		}
	}
	handleDecodedPacket(e, t) {
		let n, r, i = {
			id: t.id,
			rxTime: /* @__PURE__ */ new Date(t.rxTime * 1e3),
			type: t.to === Wl.broadcastNum ? "broadcast" : "direct",
			from: t.from,
			to: t.to,
			channel: t.channel
		};
		switch (this.log.trace(J[J.HandleMeshPacket], `📦 Received ${z.PortNum[e.portnum]} packet`), e.portnum) {
			case z.PortNum.TEXT_MESSAGE_APP:
				this.events.onMessagePacket.dispatch({
					...i,
					data: new TextDecoder().decode(e.payload)
				});
				break;
			case z.PortNum.REMOTE_HARDWARE_APP:
				this.events.onRemoteHardwarePacket.dispatch({
					...i,
					data: P(Ol.HardwareMessageSchema, e.payload)
				});
				break;
			case z.PortNum.POSITION_APP:
				this.events.onPositionPacket.dispatch({
					...i,
					data: P(H.PositionSchema, e.payload)
				});
				break;
			case z.PortNum.NODEINFO_APP:
				this.events.onUserPacket.dispatch({
					...i,
					data: P(H.UserSchema, e.payload)
				});
				break;
			case z.PortNum.ROUTING_APP:
				switch (r = P(H.RoutingSchema, e.payload), this.events.onRoutingPacket.dispatch({
					...i,
					data: r
				}), r.variant.case) {
					case "errorReason":
						r.variant.value === H.Routing_Error.NONE ? this.queue.processAck(e.requestId) : this.queue.processError({
							id: e.requestId,
							error: r.variant.value
						});
						break;
					case "routeReply":
					case "routeRequest": break;
					default: throw Error(`Unhandled case ${r.variant.case}`);
				}
				break;
			case z.PortNum.ADMIN_APP:
				switch (n = P(W.AdminMessageSchema, e.payload), n.payloadVariant.case) {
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
						this.log.debug(J[J.GetMetadata], `🏷️ Received metadata packet from ${e.source}`), this.events.onDeviceMetadataPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getCannedMessageModuleMessagesResponse":
						this.log.debug(J[J.GetMetadata], "🥫 Received CannedMessage Module Messages response packet"), this.events.onCannedMessageModulePacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					default: this.log.error(J[J.HandleMeshPacket], `⚠️ Received unhandled AdminMessage, type ${n.payloadVariant.case ?? "undefined"}`, e.payload);
				}
				break;
			case z.PortNum.WAYPOINT_APP:
				this.events.onWaypointPacket.dispatch({
					...i,
					data: P(H.WaypointSchema, e.payload)
				});
				break;
			case z.PortNum.AUDIO_APP:
				this.events.onAudioPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.DETECTION_SENSOR_APP:
				this.events.onDetectionSensorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.REPLY_APP:
				this.events.onPingPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.IP_TUNNEL_APP:
				this.events.onIpTunnelPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.PAXCOUNTER_APP:
				this.events.onPaxcounterPacket.dispatch({
					...i,
					data: P(_l.PaxcountSchema, e.payload)
				});
				break;
			case z.PortNum.SERIAL_APP:
				this.events.onSerialPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.STORE_FORWARD_APP:
				this.events.onStoreForwardPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.RANGE_TEST_APP:
				this.events.onRangeTestPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.TELEMETRY_APP:
				this.events.onTelemetryPacket.dispatch({
					...i,
					data: P(hs.TelemetrySchema, e.payload)
				});
				break;
			case z.PortNum.ZPS_APP:
				this.events.onZpsPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.SIMULATOR_APP:
				this.events.onSimulatorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.TRACEROUTE_APP:
				this.events.onTraceRoutePacket.dispatch({
					...i,
					data: P(H.RouteDiscoverySchema, e.payload)
				});
				break;
			case z.PortNum.NEIGHBORINFO_APP:
				this.events.onNeighborInfoPacket.dispatch({
					...i,
					data: P(H.NeighborInfoSchema, e.payload)
				});
				break;
			case z.PortNum.ATAK_PLUGIN:
				this.events.onAtakPluginPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.MAP_REPORT_APP:
				this.events.onMapReportPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.PRIVATE_APP:
				this.events.onPrivatePacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case z.PortNum.ATAK_FORWARDER:
				this.events.onAtakForwarderPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			default: throw Error(`Unhandled case ${e.portnum}`);
		}
	}
}, Fu = /* @__PURE__ */ new Map();
async function Iu(e, t) {
	(e.readable || e.writable) && (await Fu.get(e)?.disconnect(), await Lu(e)), await e.open({ baudRate: t });
}
async function Lu(e) {
	if (e) try {
		e.readable && !e.readable.locked && await e.readable.cancel().catch(() => {}), e.writable && !e.writable.locked && await e.writable.abort().catch(() => {}), (e.readable || e.writable) && await e.close();
	} catch {}
}
var Ru = class e {
	static async create(t = 115200) {
		let n = await navigator.serial.requestPort();
		return await Iu(n, t), new e(n);
	}
	static async createFromPort(t, n = 115200) {
		return await Iu(t, n), new e(t);
	}
	constructor(e) {
		if (!e.readable || !e.writable) throw Error("Stream not accessible");
		this.connection = e, this.lastStatus = q.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.abort = new AbortController(), Fu.set(e, this);
		let t = Mu.toDeviceStream();
		this.pipe = t.readable.pipeTo(e.writable, { signal: this.abort.signal }).catch(() => {
			this.abort.signal.aborted || this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "write-error");
		}), this._toDevice = t.writable, this._fromDevice = new ReadableStream({
			start: async (t) => {
				this.ctrl = t, this.emitStatus(q.DeviceStatusEnum.DeviceConnecting), this.reader = e.readable.pipeThrough(Mu.fromDeviceStream()).getReader(), this.onOsDisconnect = (t) => t.port === e && this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "serial-disconnected"), navigator.serial.addEventListener("disconnect", this.onOsDisconnect), this.emitStatus(q.DeviceStatusEnum.DeviceConnected);
				try {
					for (;;) {
						let { value: e, done: n } = await this.reader.read();
						if (n) break;
						t.enqueue(e);
					}
					t.close();
				} catch (e) {
					if (!this.closingByUser) {
						this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "read-error");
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
			this.abort.abort(), await t(this.reader?.cancel()), await t(this.pipe), await t(Lu(e)), Fu.delete(e), this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "user");
		})(), this.closed;
	}
};
// node_modules/@meshtastic/transport-web-bluetooth/dist/mod.js
function zu(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var Bu = class e {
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
		this.lastStatus = q.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.reading = !1, this.onGattDisconnected = () => {
			this.closingByUser || this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "gatt-disconnected");
		}, this.onFromNumChanged = () => {
			this.readFromRadio();
		}, this.toRadioCharacteristic = e, this.fromRadioCharacteristic = t, this.fromNumCharacteristic = n, this.gattServer = r, this._fromDevice = new ReadableStream({ start: async (e) => {
			this.fromDeviceController = e, this.emitStatus(q.DeviceStatusEnum.DeviceConnecting), this.gattServer.device.addEventListener("gattserverdisconnected", this.onGattDisconnected);
			try {
				await this.fromNumCharacteristic.startNotifications(), this.fromNumCharacteristic.addEventListener("characteristicvaluechanged", this.onFromNumChanged), this.emitStatus(q.DeviceStatusEnum.DeviceConnected), this.readFromRadio();
			} catch {
				this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "notify-failed"), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected);
			}
		} }), this._toDevice = new WritableStream({ write: async (e) => {
			try {
				let t = zu(e);
				await this.toRadioCharacteristic.writeValue(t), this.readFromRadio();
			} catch (e) {
				throw this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "write-error"), e;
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
			this.closingByUser = !0, this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "user");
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
				throw this.closingByUser || this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "read-error"), e;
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
}, Vu = 3e3, Hu = 7e3, Uu = 4e3;
function Wu(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var Gu = class e {
	static async create(t, n) {
		let r = `${n ? "https" : "http"}://${t}`;
		return await fetch(`${r}/api/v1/toradio`, { method: "OPTIONS" }), new e(r);
	}
	constructor(e) {
		this.lastStatus = q.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.url = e, this.receiveBatchRequests = !1, this.fetchInterval = Vu, this.fetching = !1, this._toDevice = new WritableStream({ write: async (e) => {
			try {
				await this.writeToRadio(e);
			} catch (e) {
				if (!this.closingByUser) {
					this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
					return;
				}
				throw e;
			}
		} }), this._fromDevice = new ReadableStream({
			start: (e) => {
				this.fromDeviceController = e, this.emitStatus(q.DeviceStatusEnum.DeviceConnecting), this.safePoll(), this.interval = setInterval(() => void this.safePoll(), this.fetchInterval);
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
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(Hu)]);
			try {
				let t = await fetch(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status} ${t.statusText}`);
				this.emitStatus(q.DeviceStatusEnum.DeviceConnected), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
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
				body: Wu(e),
				signal: AbortSignal.timeout(Uu)
			});
			if (!t.ok) throw Error(`toradio ${t.status} ${t.statusText}`);
		} catch (e) {
			if (!this.closingByUser) {
				this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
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
		return this.inflightReadController = void 0, this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, "user"), Promise.resolve();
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
				this.closingByUser || this.emitStatus(q.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "read-timeout" : "read-error");
			} finally {
				this.fetching = !1;
			}
		}
	}
}, Ku = 7, qu = 2, Ju = (e) => String(e ?? "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, ""), Yu = "local";
async function Xu(e, t = {}) {
	if (!e.startsWith("http:")) return fetch(e, t);
	try {
		return await fetch(e, {
			...t,
			targetAddressSpace: Yu
		});
	} catch (n) {
		if (n instanceof TypeError && Yu === "local" && /targetAddressSpace|enum/i.test(n.message)) return Yu = "private", fetch(e, {
			...t,
			targetAddressSpace: Yu
		});
		throw n;
	}
}
var Zu = class extends Gu {
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(7e3)]);
			try {
				let t = await Xu(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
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
			let t = await Xu(`${this.url}/api/v1/toradio`, {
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
async function Qu(e) {
	if (e = Ju(e), !e) throw pe("Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).");
	let t;
	try {
		let n = await Xu(`http://${e}/api/v1/toradio`, {
			method: "OPTIONS",
			signal: AbortSignal.timeout(3e4)
		});
		if (!n.ok) throw Error("toradio " + n.status);
		t = new Zu(`http://${e}`);
	} catch {
		try {
			t = await Gu.create(e, !0);
		} catch {
			throw Object.assign(pe(`Das Gerät unter ${e} ist nicht erreichbar.`), { unreachable: !0 });
		}
	}
	t.interval && clearInterval(t.interval), t.interval = setInterval(() => void t.safePoll(), 400);
	let n = t.writeToRadio.bind(t);
	return t.writeToRadio = async (e) => {
		await n(e), setTimeout(() => void t.safePoll(), 30);
	}, t;
}
var $u = (e, t = 3e3) => Promise.race([Promise.resolve(e), new Promise((e) => setTimeout(e, t))]);
function ed(e, t, n, r) {
	let i = Date.now();
	e.events.onFromRadio.subscribe(() => i = Date.now());
	let a = setInterval(() => {
		if (!n()) return void (i = Date.now());
		let e = Date.now() - i;
		e > 25e3 ? (clearInterval(a), r()) : e > 1e4 && t("hb");
	}, 3e3);
	return () => clearInterval(a);
}
var td = (e, t) => {
	let n = (e ?? "0").split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((n[e] || 0) !== r[e]) return (n[e] || 0) > r[e];
	return !0;
}, nd = class {
	constructor(e, t) {
		this.onText = e, this.onStatus = t, this.device = null, this.kind = null;
	}
	get connected() {
		return !!this.device && this.ready;
	}
	async connect(e, t) {
		this.device && await this.disconnect(), this.onStatus("verbinde …", !1);
		try {
			let n = e === "host" ? await window.ThinkKiraHost.transport() : e === "serial" ? await Ru.create(115200) : e === "wlan" ? await Qu(t) : await Bu.create(), r = new Pu(n);
			this.device = r, this.transport = n, this.kind = e, this.ready = !1, r.events.onMeshPacket.subscribe((e) => {
				let t = e?.payloadVariant?.case === "decoded" ? e.payloadVariant.value : null;
				if (t && t.portnum === 287) {
					let e = new TextDecoder().decode(t.payload);
					e.startsWith("m|") && (this.version = e.split("|")[2]), e !== "hb" && this.onText(e);
				}
			}), this.nodes = /* @__PURE__ */ new Map(), this.myNode = 0, r.events.onMyNodeInfo.subscribe((e) => this.myNode = e.myNodeNum), r.events.onNodeInfoPacket.subscribe((e) => {
				this.nodes.set(e.num, {
					...this.nodes.get(e.num),
					...e
				}), this.onNodes?.();
			}), r.events.onPositionPacket.subscribe((e) => {
				let t = this.nodes.get(e.from) ?? { num: e.from };
				this.nodes.set(e.from, {
					...t,
					position: e.data,
					lastHeard: Math.floor(Date.now() / 1e3)
				}), this.onNodes?.();
			}), r.events.onDeviceStatus.subscribe((e) => {
				e === Ku && !this.ready ? (this.ready = !0, this.stopWatch?.(), this.stopWatch = ed(r, (e) => this.send(e), () => td(this.version, "0.7.7"), () => {
					this.device === r && (this.cleanup(r, n), this.onStatus("Verbindung verloren (Gerät neu gestartet?)", !1));
				}), this.onStatus("verbunden", !0)) : e === qu && this.device === r && !this.closing && (this.cleanup(r, n), this.onStatus("Verbindung verloren", !1));
			}), r.configure().catch(() => {});
		} catch (e) {
			throw this.device = null, this.onStatus("nicht verbunden", !1), e;
		}
	}
	send(e) {
		this.device && this.device.sendPacket(new TextEncoder().encode(e), 287, "self", 0, !1, !1).catch((e) => console.warn(e));
	}
	async cleanup(e, t) {
		this.stopWatch?.(), this.stopWatch = null, this.device === e && (this.version = null, this.device = null, this.ready = !1);
		try {
			e?.complete?.();
		} catch {}
		try {
			await $u(e?.transport?.toDevice?.close());
		} catch {}
		try {
			await $u(t?.disconnect());
		} catch {}
	}
	async disconnect() {
		this.closing = !0, await this.cleanup(this.device, this.transport), this.closing = !1, this.onStatus("nicht verbunden", !1);
	}
}, rd = 287, id = 7, ad = (e) => new Promise((t) => setTimeout(t, e)), od = (e) => h("i", {
	class: "fas " + e,
	"aria-hidden": "true"
}), sd = (e) => ({
	m5: "M5",
	sx: "SX",
	gat: "GAT"
})[e] ?? e ?? "";
function cd() {
	let e = v();
	if (!e?.alle) return [];
	let t = e.alle();
	return t.length > 1 ? t : [];
}
async function ld(e, t) {
	let n = await v().transport(e), r = new Pu(n);
	try {
		await new Promise((e, t) => {
			let n = setTimeout(() => t(/* @__PURE__ */ Error("Gerät antwortet nicht.")), 3e4);
			r.events.onDeviceStatus.subscribe((t) => t === id && (clearTimeout(n), e())), r.configure().catch(() => {});
		}), ((e) => e?.catch?.((e) => console.warn("Für alle:", e)))(t(r, (e) => r.sendPacket(new TextEncoder().encode(e), rd, "self", 0, !1, !1).catch((e) => console.warn(e))));
		let e = Date.now();
		for (; r.queue?.queue?.some((e) => !e.sent);) {
			if (Date.now() - e > 6e4) throw Error("Das Gerät nimmt keine Daten an.");
			await ad(100);
		}
		await ad(300);
	} finally {
		try {
			r.complete?.();
		} catch {}
		try {
			await n.disconnect();
		} catch {}
	}
}
function ud(e) {
	let t = v(), n = cd();
	return !n.length || e.gleicherTyp && !n.some((e) => e.id !== t.id && e.geraet === t.geraet) ? null : h("button", {
		type: "button",
		class: "btn btn-sm btn-outline-info tk-fa-knopf " + (e.klasse ?? "ms-2 mt-2"),
		onclick: () => dd(e)
	}, od("fa-layer-group me-1"), "Für alle übernehmen");
}
function dd(e) {
	let t = v(), n = cd();
	if (!n.length) return;
	let r = t.geraet, i = n.map((n) => {
		let i = n.id === t.id, a = !e.gleicherTyp || n.geraet === r, o = h("input", {
			type: "checkbox",
			class: "form-check-input",
			checked: a ? "" : null,
			disabled: a ? null : ""
		}), c = h("small", {}, [
			sd(n.geraet),
			i ? "dieses Gerät" : null,
			a ? null : "anderer Typ – wird übersprungen"
		].filter(Boolean).join(" · ")), l = h("span", { class: "tk-fa-ende" }), u = h("label", { class: "tk-fa-zeile" + (a ? "" : " aus") }, o, h("span", { class: "tk-fa-text" }, h("b", {}, n.name || n.id), c), l);
		return o.addEventListener("change", s), {
			g: n,
			hier: i,
			box: o,
			ende: l,
			zeile: u
		};
	}), a = h("button", {
		type: "button",
		class: "btn btn-primary"
	}), o = h("button", {
		type: "button",
		class: "btn btn-outline-secondary",
		onclick: () => l.remove()
	}, "Schließen");
	function s() {
		let e = i.filter((e) => e.box.checked).length;
		a.disabled = !e, a.replaceChildren(od("fa-paper-plane me-1"), e === 1 ? "An 1 Gerät senden" : `An ${e} Geräte senden`);
	}
	s(), a.addEventListener("click", async () => {
		a.disabled = !0, o.disabled = !0, i.forEach((e) => e.box.disabled = !0);
		let t = 0, n = 0;
		for (let r of i) if (r.box.checked) {
			r.ende.replaceChildren(h("span", {
				class: "spinner-border spinner-border-sm",
				"aria-hidden": "true"
			}));
			try {
				r.hier ? (document.activeElement?.blur?.(), await Promise.race([e.hier(), ad(1e4)])) : await ld(r.g.id, e.senden), r.ende.replaceChildren(od("fa-check text-success")), t++;
			} catch (e) {
				r.ende.replaceChildren(h("span", {
					class: "text-danger small",
					title: String(e?.message ?? e)
				}, od("fa-times me-1"), "Fehler")), n++;
			}
		}
		c.replaceChildren(h("div", { class: "small " + (n ? "text-warning" : "text-success") }, n ? `${t} übernommen, ${n} mit Fehler.` : `An ${t} ${t === 1 ? "Gerät" : "Geräte"} übertragen.`), o), o.disabled = !1;
	});
	let c = h("div", { class: "tk-fa-fuss" }, o, a), l = h("div", {
		class: "tk-fa-huelle",
		onclick: (e) => e.target === l && !o.disabled && l.remove()
	}, h("div", {
		class: "tk-fa-blatt",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Für alle übernehmen"
	}, h("div", { class: "tk-fa-kopf" }, od("fa-layer-group"), h("b", {}, "Für alle übernehmen")), h("div", { class: "tk-fa-was" }, e.was), h("div", { class: "small text-muted" }, "Diese Geräte bekommen die Einstellung:"), h("div", { class: "tk-fa-liste" }, ...i.map((e) => e.zeile)), c));
	document.body.append(l), a.focus();
}
// src/designer-main.js
var fd = "thinkkira-design", pd, X, md = 0, hd = !1, Z = {
	status: "nicht verbunden",
	on: localStorage.getItem("tk-designer-live") !== "0",
	host: localStorage.getItem("tk-wlan-host") ?? "",
	version: null,
	dev: {},
	buf: {
		M: "",
		T: ""
	},
	sent: null,
	timer: null
}, gd = new nd(Td, (e, t) => {
	Z.status = e, t && (Z.dev = {}, Z.sent = null, [
		"get",
		"ui",
		"mg",
		"tg"
	].forEach((e) => gd.send(e))), $();
}), _d = (e, t) => {
	let n = (e ?? "0").split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((n[e] || 0) !== r[e]) return (n[e] || 0) > r[e];
	return !0;
}, vd = () => _d(Z.version, "0.4.4"), yd = () => _d(Z.version, "0.7.0"), bd = () => !_d(Z.version, "0.7.2"), xd = () => !_d(Z.version, "0.7.4"), Sd = () => !_d(Z.version, "0.8.7"), Cd = () => !_d(Z.version, "0.8.25"), wd = () => !_d(Z.version, "0.9.1");
function Td(e) {
	let [t, n, r] = e.split("|"), i = e.slice(2);
	if (t === "m") Z.version = r;
	else if (t === "u") Z.dev.ui = bt(e.split("|").slice(1));
	else if (t === "Z" && n === "ia") return;
	else if (t === "Z") {
		let t = e.split("|"), n = !bd() && t.length >= 7;
		Z.dev.saver = {
			timeout: +t[1],
			style: +t[2],
			refresh: +t[3],
			hasImage: t[4] === "1",
			text: (n ? t.slice(5, -1) : t.slice(5)).join("|"),
			logo: n ? +t[t.length - 1] : 1
		};
	} else if (t === "M") i === "end" ? (Z.dev.menuText = Z.buf.M, Z.buf.M = "") : i === "ok" ? Q("Gerät: Seiten, Startseite, Tasten und Menüs übernommen.") : Z.buf.M += i;
	else if (t === "T") i === "end" ? (Z.dev.tips = Z.buf.T, Z.buf.T = "") : /^ok\|\d+$/.test(i) ? Q("Gerät: Tipps übernommen.") : Z.buf.T += i;
	else if (t === "err") Q("Gerät meldet: " + n, !0);
	else return;
	let a = Z.dev;
	if (!Z.sent && a.ui && a.menuText !== void 0 && (a.tips !== void 0 || !vd()) && (a.saver || !yd())) {
		let e = null;
		try {
			e = ye(a.menuText);
		} catch {}
		if (Z.sent = {
			ui: xt(a.ui, bd(), xd(), Sd(), Cd(), wd()),
			menu: e ? xe(e, St(bd(), wd())) : a.menuText,
			tips: a.tips ?? "",
			saver: a.saver ? ut(a.saver, bd()) : "",
			img: a.saver?.hasImage ? "device" : ""
		}, a.saver) {
			let { timeout: e, style: t, refresh: n, text: r, logo: i } = a.saver;
			X.saver = {
				...X.saver,
				timeout: e,
				style: t,
				refresh: n,
				text: r,
				...bd() ? {} : { logo: i }
			}, Fd();
		}
	}
	$();
}
function Ed() {
	let e = Z.dev;
	if (!e.ui) return null;
	let t;
	try {
		t = ye(e.menuText ?? "");
	} catch {
		t = null;
	}
	let n = e.saver ? {
		...e.saver,
		image: e.saver.hasImage ? X.saver.image : ""
	} : X.saver;
	return {
		...e.ui,
		menus: t && t[5]?.length ? t : S(x).menus,
		tips: _t(e.tips ?? ""),
		saver: n
	};
}
function Dd() {
	let e = S(X);
	if (e.menus = ve(e.menus, Z.version), Ot(e)) return null;
	let t = bd();
	return {
		ui: xt(e, t, xd(), Sd(), Cd(), wd()),
		menu: xe(e.menus, St(t, wd())),
		tips: gt(e.tips),
		saver: ut(e.saver, t),
		img: e.saver.image
	};
}
function Od() {
	let e = S(X);
	e.menus = ve(e.menus, Z.version);
	let t = Ot(e);
	if (t) throw Error(t);
	let n = bd(), r = Dd(), i = [r.ui, ...Ct(e.menus, n, wd())];
	return vd() && i.push(...yt(e.tips)), yd() && i.push(r.saver), yd() && r.img && i.push(...dt(r.img)), i;
}
function kd(e = !1) {
	if (!gd.connected) return;
	let t = S(X);
	t.menus = ve(t.menus, Z.version);
	let n = Ot(t);
	if (n) return Q("Nicht übertragen: " + n, !0);
	let r = bd(), i = Dd(), a = e ? {} : Z.sent ?? {}, o = [];
	if (i.ui !== a.ui && o.push(i.ui), i.menu !== a.menu && o.push(...Ct(t.menus, r, wd())), vd() && i.tips !== a.tips && o.push(...yt(t.tips)), yd() && i.saver !== a.saver && o.push(i.saver), yd() && i.img && i.img !== a.img ? o.push(...dt(i.img)) : yd() && !i.img && a.img && X.saver.removed && (o.push("six"), X.saver.removed = !1), !o.length) return e ? Q("Das Gerät hat schon diesen Stand.") : null;
	o.forEach((e) => gd.send(e)), Z.sent = i, i.ui !== a.ui && i.menu === a.menu && Q("Gerät: Änderung übertragen.");
}
function Ad() {
	Z.on && gd.connected && (clearTimeout(Z.timer), Z.timer = setTimeout(() => kd(), 800));
}
var jd = !0;
function Md(e) {
	return (async () => {
		try {
			e === "wlan" && localStorage.setItem("tk-wlan-host", Z.host = Ju(Z.host)), await gd.connect(e, Z.host);
		} catch (e) {
			Q(e.unreachable ? e.message + " Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden." : "Verbindung fehlgeschlagen: " + (e.message ?? e), !0);
		}
	})();
}
function Nd() {
	let e = gd.connected, t = h("input", {
		type: "checkbox",
		class: "form-check-input",
		role: "switch",
		id: "tk-live"
	});
	t.checked = Z.on, t.addEventListener("change", () => {
		Z.on = t.checked, localStorage.setItem("tk-designer-live", Z.on ? "1" : "0"), Z.on && kd(), $();
	});
	let n = Dd(), r = !!Z.sent && !!n && [
		"ui",
		"menu",
		"tips",
		"saver"
	].every((e) => e === "tips" && !vd() || e === "saver" && !yd() || n[e] === Z.sent[e]), i = [
		e && Z.dev.ui ? h("span", { class: "badge mt-2 me-2 " + (r ? "text-bg-success" : "text-bg-warning") }, r ? "Gerät aktuell" : "Gerät weicht ab") : null,
		e ? ke("Vom Gerät laden", "fa-download", "outline-primary", () => {
			let e = Ed();
			if (!e) return Q("Das Gerät hat sein Design noch nicht geschickt. Bitte kurz warten.", !0);
			X = S(e), md = 0, Fd(), $(), Q("Design vom Gerät geladen.");
		}) : null,
		e ? ke("Aufs Gerät übertragen", "fa-upload", "primary", () => kd(!0)) : null,
		e ? ud({
			was: "Design (Seiten, Menü, Leiste, Start-Tipps, Bildschirmschoner)",
			gleicherTyp: !0,
			klasse: "me-2 mt-2",
			hier: async () => {
				Od(), kd(!0);
			},
			senden: (e, t) => Od().forEach(t)
		}) : null,
		e ? ke("Gerät auf Standard", "fa-undo", "outline-secondary", () => {
			confirm("Gerät und Entwurf auf das Standard-Design zurücksetzen?") && (X = S(x), md = 0, Fd(), kd(!0), $());
		}) : null,
		e ? h("div", { class: "form-check form-switch mt-2 ms-2 mb-0" }, t, h("label", {
			class: "form-check-label",
			for: "tk-live"
		}, "Änderungen sofort übertragen")) : null,
		e && !vd() && Z.version ? h("div", { class: "form-text w-100 mt-1" }, "Tipps brauchen ThinkKira 0.4.4 oder neuer.") : null
	];
	return Fe({
		connected: e,
		busy: !!gd.device && !e,
		status: Z.status,
		version: Z.version,
		host: Z.host,
		onHost: (e) => Z.host = e,
		connect: Md,
		disconnect: () => gd.disconnect(),
		onError: (e) => Q(e, !0),
		hint: "Ohne Gerät: Entwurf bleibt im Browser gespeichert. Mit Gerät (USB, Bluetooth oder WLAN) Design laden und Änderungen sofort übertragen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.",
		panel: i,
		panelTitle: "Design",
		panelOpen: jd,
		onPanel: (e) => {
			jd = e, $();
		}
	});
}
function Pd() {
	try {
		let e = localStorage.getItem(fd);
		if (e) return S(Et(e));
	} catch {}
	return S(x);
}
function Fd() {
	try {
		localStorage.setItem(fd, JSON.stringify(wt(X)));
	} catch {}
}
var Q = (e, t = !1) => Re(e, t);
function $() {
	let e = Ft({
		d: X,
		preview: md,
		hint: (e) => h("div", { class: "form-text mb-2" }, e),
		changed: () => {
			Fd(), $(), Ad();
		},
		typed: () => {
			Fd(), Ad();
		},
		setPreview: (e) => {
			md = e, $();
		},
		previewMenu: hd,
		setPreviewMenu: (e) => {
			hd = e, $();
		},
		actions: [
			ke("Exportieren", "fa-file-export", "outline-primary", () => {
				let e = Ot(X);
				if (e) return Q(e, !0);
				Fd(), Tt(X), Q("Design-Datei gespeichert.");
			}),
			ke("Importieren", "fa-file-import", "outline-primary", async () => {
				let e = await Dt();
				if (e) try {
					let t = Et(await e.text());
					X = S({
						...t,
						tips: t.tips ?? X.tips,
						saver: t.saver ?? X.saver
					}), md = 0, Fd(), $(), Ad(), Q("Design „" + e.name + "“ geladen.");
				} catch (e) {
					Q(e.message, !0);
				}
			}),
			ke("Standard", "fa-undo", "outline-secondary", () => {
				confirm("Den Entwurf auf das Standard-Design zurücksetzen?" + (gd.connected && Z.on ? " Mit „Änderungen sofort übertragen“ geht das auch aufs Gerät." : "")) && (X = S(x), md = 0, Fd(), $(), Ad());
			})
		]
	});
	pd.replaceChildren(h("p", { class: "text-muted" }, "Hier stellst du die Oberfläche des ThinkKira ein, mit oder ohne Gerät. Der Entwurf bleibt in diesem Browser gespeichert."), Nd(), e);
}
function Id() {
	if (pd = document.getElementById("tk-designer"), pd) {
		X = Pd();
		try {
			$();
		} catch (e) {
			console.error("ThinkKira Designer:", e), X = S(x), Fd(), $(), Q("Der gespeicherte Entwurf ließ sich nicht öffnen. Der Designer startet mit dem Standard-Design.", !0);
		}
	}
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Id) : Id(), c();
