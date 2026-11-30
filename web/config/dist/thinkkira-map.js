// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n));
globalThis.process === void 0 && (globalThis.process = {
	env: {},
	versions: {},
	platform: "browser",
	cwd: () => "/"
}), globalThis.Buffer === void 0 && (globalThis.Buffer = { isBuffer: () => !1 });
// src/i18n-en.js
var l = {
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
	"„Gerät auslesen“ zeigt Chip, Speicher, installierte Firmware und Einstellungen, ohne etwas zu ändern. Das Backup ist ein komplettes Abbild des Geräts (Firmware, Einstellungen, Knoten, Schlüssel) als .bin-Datei. Zurückspielen stellt genau diesen Stand wieder her. „Log mitlesen“ zeigt, was das Gerät über USB meldet (z. B. während eines Updates am Gerät).": "“Read device” shows chip, memory, installed firmware and settings without changing anything. The backup is a complete image of the device (firmware, settings, nodes, keys) as a .bin file. Restoring brings back exactly that state. “Follow log” shows what the device reports over USB (e.g. during an update on the device).",
	"Übertragung per USB dauert einige Minuten. Karten unter „Alle Wege“ enthalten alle Straßen und Wege (auch Feld-, Wander- und Radwege) und sind dafür kleiner. Die anderen decken mehr Fläche ab, mit weniger Wegen. Die passende Karte für deinen Standort ist mit 📍 markiert. Kartendaten © OpenStreetMap-Mitwirkende (ODbL).": "Transfer via USB takes a few minutes. Maps under “All paths” contain all roads and paths (also field, hiking and cycle paths) and cover a smaller area. The others cover more area with fewer paths. The matching map for your location is marked with 📍. Map data © OpenStreetMap contributors (ODbL).",
	"Chip und Speicher ausgelesen, nichts wurde verändert. Die laufende Firmware hat nach dem Neustart nicht rechtzeitig geantwortet. Das heißt nicht, dass keine Firmware drauf ist: Zeigt das Display die ThinkKira-Oberfläche, ist alles in Ordnung. Die genaue Version steht im Konfigurator unter ThinkKira.": "Chip and memory read, nothing was changed. The running firmware did not answer in time after the restart. That does not mean there is no firmware: if the display shows the ThinkKira interface, everything is fine. The exact version is shown in the configurator under ThinkKira.",
	"Ein BME280, BME680, SHT31 o. ä. am I2C-Anschluss wird von Meshtastic erkannt. Einschalten am Gerät unter System → Umweltsensor oder hier unter Module → Telemetrie (Umweltmessung). Die Werte zeigt der Baustein „Umweltsensor“ auf der Startseite (Designer) und sie gehen als Telemetrie ins Mesh.": "A BME280, BME680, SHT31 or similar on the I2C port is detected by Meshtastic. Turn it on at the device under System → Environment sensor or here under Modules → Telemetry (environment measurement). The values are shown by the “Environment sensor” block on the start page (designer) and go into the mesh as telemetry.",
	"„Navigieren zu …“ ist eine feste Liste vom Gerät und lässt sich nicht bearbeiten. Für eine eigene Auswahl ein Untermenü anlegen und dort z. B. „Navigieren zu Wegpunkt …“, „… Knoten …“ und „Route …“ eintragen (ab 0.7.9), oder „Standard für diese Seite“ drücken.": "“Navigate to …” is a fixed list from the device and cannot be edited. For your own selection, create a submenu and add e.g. “Navigate to waypoint …”, “… node …” and “Route …” (from 0.7.9), or press “Default for this page”.",
	"Auf den Seiten und in den Menüs gleich: Weiter = nächste Seite bzw. nächster Eintrag, Zurück = vorige Seite bzw. eine Ebene zurück. Ist ein Doppelklick belegt, wartet das Gerät nach einem kurzen Druck einen Moment auf den zweiten (ab ThinkKira 0.7.4).": "The same on the pages and in the menus: Next = next page or next entry, Back = previous page or one level up. If a double click is assigned, the device waits a moment after a short press for the second one (from ThinkKira 0.7.4).",
	"Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden.": "Device and computer on the same Wi-Fi, Wi-Fi on the device turned on? If the browser asks about “devices on your local network”: allow. If that was denied: lock icon left of the address bar → Local network → Allow, then connect again.",
	"Passt den GPS-Takt selbst an: Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe alle 15 min, beim Laden alle 30 s, bei fast leerem Akku alle 30 min. Bluetooth bleibt an, kein Neustart.": "Adapts the GPS rate itself: navigation, compass, map or track every 2 s, while in use every 2 min, at rest every 15 min, while charging every 30 s, with an almost empty battery every 30 min. Bluetooth stays on, no restart.",
	"GPS aus, Bluetooth und WLAN aus. Das Gerät schläft und wacht bei Nachrichten und Tastendruck auf. Danach geht keine Verbindung per Bluetooth oder WLAN mehr – zurück über USB oder am Gerät (System → Energiesparen).": "GPS off, Bluetooth and Wi-Fi off. The device sleeps and wakes on messages and button presses. Afterwards no connection via Bluetooth or Wi-Fi works – go back via USB or on the device (System → Power saving).",
	"Kira-Funk nutzt ein eigenes Sync-Word: Die Geräte hören nur noch andere ThinkKira-Geräte im Kira-Funk, nicht mehr das Meshtastic-Netz. Kanäle und Verschlüsselung bleiben gleich. Beim Wechsel startet das Gerät neu.": "Kira radio uses its own sync word: the devices only hear other ThinkKira devices in Kira radio, no longer the Meshtastic network. Channels and encryption stay the same. The device restarts when switching.",
	"Noch kein Track. Vom Gerät holen: oben „Alles herunterladen (vom Gerät)“. Oder eine GPX-Datei mit Track über „Wegpunkte importieren“ öffnen. Ein im Konfigurator geladener Track erscheint hier automatisch.": "No track yet. Fetch from the device: above “Download everything (from device)”. Or open a GPX file with a track via “Import waypoints”. A track loaded in the configurator appears here automatically.",
	"Gerät per USB-Kabel, Bluetooth oder WLAN verbinden. Danach lassen sich alle Einstellungen ändern. Für WLAN muss das Gerät im selben Netz sein; seine Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Connect the device via USB cable, Bluetooth or Wi-Fi. Afterwards all settings can be changed. For Wi-Fi the device must be on the same network; its address is shown on the device under Menu → Wi-Fi & Web.",
	"E-Paper leuchtet nicht selbst und lässt sich nicht dimmen; „dunkel“ zeigt den Schoner mit schwarzem Hintergrund. Das Bild bleibt auch ohne Strom stehen, der Schoner braucht also keinen Akku.": "E-paper does not glow by itself and cannot be dimmed; “dark” shows the screensaver with a black background. The image stays even without power, so the screensaver needs no battery.",
	"Erlaubt sind komplette Abbilder (*.factory.bin, an Adresse 0) und reine App-Dateien (*.bin, an Adresse 0x10000). Nur Dateien für den ESP32-S3 im ThinkNode M5 verwenden!": "Allowed are full images (*.factory.bin, at address 0) and plain app files (*.bin, at address 0x10000). Only use files for the ESP32-S3 in the ThinkNode M5!",
	"Gilt für die Seite in der Vorschau (Auge-Symbol links wählt die Seite). Leerer Text = Standardtext; Schalter zeigen dann automatisch ihren Zustand. Höchstens 2 Ebenen.": "Applies to the page in the preview (the eye icon on the left selects the page). Empty text = default text; switches then show their state automatically. At most 2 levels.",
	"Achtung: Mit der originalen Meshtastic-Firmware fehlen Kira-Funk, eigene Oberfläche, Navigation und Offline-Karte. Zurück zu ThinkKira geht jederzeit hier im Loader.": "Note: with the original Meshtastic firmware, Kira radio, the own interface, navigation and offline map are missing. You can go back to ThinkKira any time here in the loader.",
	"Das Gerät führt Punkt für Punkt in Luftlinie hin, nicht entlang von Wegen, und schaltet am Punkt automatisch zum nächsten. Punkte deshalb an Abzweigungen setzen.": "The device guides you point by point in a straight line, not along paths, and switches to the next point automatically. So set points at junctions.",
	"Alle Daten sind übertragen, aber das Gerät hat den Abschluss nicht bestätigt. Meist ist die Karte trotzdem fertig: Gerät trennen, neu verbinden und nachsehen.": "All data has been transferred, but the device did not confirm the finish. Usually the map is still complete: disconnect the device, reconnect and check.",
	"Mit „Weiter“ blätterst du in dieser Reihenfolge, mit „Zurück“ rückwärts (Tasten siehe unten). Mit dem Schalter vor jeder Seite schaltest du sie an oder aus.": "“Next” pages through in this order, “Back” goes backwards (buttons see below). The switch in front of each page turns it on or off.",
	"Nötig: Chrome oder Edge am Computer (für USB und Bluetooth). Lizenz GPL-3.0, Grundlage ist die Meshtastic-Firmware. Kartendaten © OpenStreetMap-Mitwirkende.": "Required: Chrome or Edge on a computer (for USB and Bluetooth). Licence GPL-3.0, based on the Meshtastic firmware. Map data © OpenStreetMap contributors.",
	"Gut lesbare E-Ink-Seiten: Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Einstellungen. Auf Deutsch oder Englisch, frei gestaltbar im Designer.": "Easy-to-read e-ink pages: start, messages, navigation, compass, map, nodes, settings. In German or English, freely designable in the designer.",
	"Zweittaste 3 s halten startet den Countdown (jede Taste bricht ab). Dann geht der Text mit deiner Position an alle im Kanal, wiederholt bis zum Abbruch.": "Holding the second button for 3 s starts the countdown (any button cancels). Then the text with your position goes to everyone in the channel, repeated until cancelled.",
	"Das Gerät zeigt diese Tipps nach jedem Start nacheinander an, weiter mit einer Taste. Ohne Tipps startet es direkt. Die Meshtastic-Tipps sind entfernt.": "The device shows these tips one after another after every start, continue with a button. Without tips it starts directly. The Meshtastic tips are removed.",
	"Optional: Gerät verbinden, um sein Design zu laden und Änderungen live zu sehen. Für WLAN steht die Adresse auf dem Gerät unter Menü → WLAN & Web.": "Optional: connect a device to load its design and see changes live. For Wi-Fi, the address is shown on the device under Menu → Wi-Fi & Web.",
	"Automatik passt GPS an Navigation, Kompass und Ruhe an. Dazu Wandern, Basis, Nur Nachrichten und Maximal sparen. Akku-Anzeige in der Statuszeile.": "Automatic adapts GPS to navigation, compass and rest. Plus Hiking, Basic, Messages only and Max saving. Battery indicator in the status bar.",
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
	"Was auf der Startseite steht, von oben nach unten. Was nicht mehr auf den Bildschirm passt, wird weggelassen.": "What is on the start page, from top to bottom. Whatever no longer fits on the screen is left out.",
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
	"Live-Modus an: jede Änderung geht sofort aufs Gerät. Aus: erst mit „Design hochladen (ins Gerät)“.": "Live mode on: every change goes to the device right away. Off: only with “Upload design (to device)”.",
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
	"Für Deutschland: Region EU_868. Der eigene ThinkKira-Funkmodus kommt mit Firmware-Phase 2.": "For Germany: region EU_868. The own ThinkKira radio mode comes with firmware phase 2.",
	"GPS alle 30 s, Position alle 15 min, Bluetooth an. Für unterwegs mit Navigation und Track.": "GPS every 30 s, position every 15 min, Bluetooth on. For outings with navigation and track.",
	"Schalter „Punkte auf der Karte setzen“ einschalten und nacheinander auf die Karte klicken.": "Turn on the switch “Set points on the map” and click on the map one after another.",
	"Passt GPS an: Navigation/Kompass/Karte 2 s, Bedienen 2 min, Ruhe 15 min, Akku leer 30 min": "Adapts GPS: navigation/compass/map 2 s, in use 2 min, idle 15 min, battery low 30 min",
	"). Die Datei enthält Firmware, Einstellungen, Knoten und Schlüssel – sicher aufbewahren!": "). The file contains firmware, settings, nodes and keys – keep it safe!",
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
	"Einschalten im Konfigurator unter Einstellungen → WLAN": "Turn on in the configurator under Settings → Wi-Fi",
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
	"Im Live-Modus geht das auch sofort aufs Gerät.": "In live mode this goes to the device right away.",
	"Inhalt geändert – bitte „Karte bauen“ drücken.": "Contents changed – please press “Build map”.",
	"Kira-Funk (eigenes Netz, nur ThinkKira-Geräte)": "Kira radio (own network, ThinkKira devices only)",
	"Mindestens eine Schnellantwort wird gebraucht.": "At least one quick reply is needed.",
	"Wegpunkte übernommen: eine Route hat höchstens": "Waypoints taken over: a route has at most",
	"Zum Aufs-Gerät-Laden oben das Gerät verbinden.": "To load onto the device, connect the device above.",
	"Karte: Daten konnten nicht geschrieben werden": "Map: data could not be written",
	"nicht gefunden – Gerät ist leer oder gelöscht": "not found – device is empty or erased",
	"Wegpunkte, Routen und Track im Gerät löschen": "Delete waypoints, routes and track on the device",
	"Das ist keine ThinkKira-Kartendatei (.tkm).": "This is not a ThinkKira map file (.tkm).",
	"Infos (Uhr, Akku, Nachrichten, GPS, Wecker)": "Info (clock, battery, messages, GPS, alarm)",
	"Kein WLAN: in den Einstellungen einschalten": "No Wi-Fi: turn it on in the settings",
	"WLAN-Netze gefunden. Bitte unten auswählen.": "Wi-Fi networks found. Please choose below.",
	"Wegpunkte, Routen und Track vom Gerät holen": "Fetch waypoints, routes and track from the device",
	"📍 = passt zur aktuellen Position des Geräts": "📍 = matches the current position of the device",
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
	"Umweltsensor (Temperatur, Feuchte, Druck)": "Environment sensor (temperature, humidity, pressure)",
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
	"Design hochladen (in den Designer)": "Upload design (into the designer)",
	"Lese Geräte-Infos vor dem Update …": "Reading device info before the update …",
	"Losgehen, dann dreht sich die Rose": "Start walking and the rose turns",
	"Route auf dem Gerät gelöscht. Noch": "Route deleted on the device. Remaining",
	"So klappt die Verbindung per WLAN:": "How the Wi-Fi connection works:",
	"Umweltsensor an/aus (BME280 o. ä.)": "Environment sensor on/off (BME280 or similar)",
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
	"Design herunterladen (vom Gerät)": "Download design (from device)",
	"Frage die laufende Firmware ab …": "Querying the running firmware …",
	"Karte verschieben (Tasten-Modus)": "Move map (button mode)",
	"Updater lässt sich nicht starten": "Updater cannot be started",
	"für „Per WLAN verbinden“ gemerkt": "remembered for “Connect via Wi-Fi”",
	"Akku fast leer: GPS alle 30 min": "Battery low: GPS every 30 min",
	"Alles herunterladen (vom Gerät)": "Download everything (from device)",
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
	"Ungelesene Nachrichten (Brief)": "Unread messages (envelope)",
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
	"Design hochladen (ins Gerät)": "Upload design (to device)",
	"Frequenz überschreiben (MHz)": "Override frequency (MHz)",
	"GPS-Symbol (voll = Position)": "GPS icon (filled = position)",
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
	"Umweltsensor an (Neustart)": "Environment sensor on (restart)",
	"Umweltsensor aus (Neustart": "Environment sensor off (restart",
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
	"Standard wiederherstellen": "Restore default",
	"Umbenennen fehlgeschlagen": "Rename failed",
	"Umweltsensor an (Neustart": "Environment sensor on (restart",
	"Wander-, Fuß- und Radwege": "Hiking, foot and cycle paths",
	"Weit / schnell (Standard)": "Long / fast (default)",
	"Weiter / nächster Eintrag": "Next / next entry",
	"braucht eine Überschrift.": "needs a heading.",
	"dunkel (weiß auf schwarz)": "dark (white on black)",
	"km/h  ·  Richtung aus GPS": "km/h  ·  direction from GPS",
	"· Bildwechsel seit Start:": "· screen changes since start:",
	"--- wieder verbunden ---": "--- reconnected ---",
	"Alle, ohne Entschlüsseln": "All, without decrypting",
	"Alles löschen (im Gerät)": "Delete everything (on device)",
	"Ausrichtung: Norden oben": "Orientation: north up",
	"Bedienen: GPS alle 2 min": "In use: GPS every 2 min",
	"Bei Nachricht: Vibration": "On message: vibration",
	"Bildschirmschoner zeigen": "Show screensaver",
	"Bluetooth aus (Neustart)": "Bluetooth off (restart)",
	"Chinesisch (vereinfacht)": "Chinese (simplified)",
	"Die Tipps sind ungültig.": "The tips are invalid.",
	"Die Überschrift von Tipp": "The heading of tip",
	"Ein: BME280 & Co. am I2C": "On: BME280 & co. on I2C",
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
	"Tracks im Gerät anzeigen": "Show tracks on the device",
	"Verbinde mit dem Gerät …": "Connecting to the device …",
	"Vorschau des Bildschirms": "Screen preview",
	"– ziehen zum Verschieben": "– drag to move",
	"Alle Punkte der Route „": "Remove all points of the route “",
	"Bluetooth aus (Neustart": "Bluetooth off (restart",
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
	"Bluetooth an (Neustart": "Bluetooth on (restart",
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
	"Stand nach Abschluss:": "State after finish:",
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
	"Wegpunkte exportieren": "Export waypoints",
	"Wegpunkte importieren": "Import waypoints",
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
	"Von der Karte nehmen": "Remove from map",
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
	"Holen und anzeigen": "Fetch and show",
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
	"Routen exportieren": "Export routes",
	"Routen importieren": "Import routes",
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
	"Als GPX speichern": "Save as GPX",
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
	"Kein Upload aktiv": "No upload active",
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
	"Aufs Gerät laden": "Load onto device",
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
	"Funkmodus (M/K)": "Radio mode (M/K)",
	"Gespeichert als": "Saved as",
	"Haupttaste kurz": "Main button short",
	"Ins Mesh senden": "Send to mesh",
	"KB, Detailstufe": "KB, detail level",
	"Keine Bausteine": "No blocks",
	"Knoten wählen …": "Choose node …",
	"Kommt mit Phase": "Comes with phase",
	"Licht: immer an": "Light: always on",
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
	"– Beispielwerte": "– sample values",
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
	"GPS: kein Fix": "GPS: no fix",
	"Gerät meldet:": "Device reports:",
	"Glocke senden": "Send bell",
	"Intervall (s)": "Interval (s)",
	"Karte löschen": "Delete map",
	Kartenmeldung: "Map reporting",
	"Kein Speicher": "No memory",
	"Knoten online": "Nodes online",
	"Knoten wählen": "Choose node",
	"MB eingebaut,": "MB built in,",
	"Menü → Update": "Menu → Update",
	"Mit dem Gerät": "With the device",
	"Name und Akku": "Name and battery",
	"Nicht gesetzt": "Not set",
	"Nicht möglich": "Not possible",
	"Offline-Karte": "Offline map",
	"PA-Lüfter aus": "PA fan off",
	"Ping gesendet": "Ping sent",
	Portugiesisch: "Portuguese",
	"Punkte leeren": "Clear points",
	"Route beenden": "End route",
	"Route beendet": "Route ended",
	"SOS speichern": "Save SOS",
	"Tipps zu lang": "Tips too long",
	"Track löschen": "Delete track",
	"Track starten": "Start track",
	"Track stoppen": "Stop track",
	"Uhr und Datum": "Clock and date",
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
	"Alle löschen": "Delete all",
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
	"nur Logo": "logo only",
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
	Zeigen: "Show",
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
	So: "Su"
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
// node_modules/leaflet/dist/leaflet.css?inline
var m = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? i(e) : typeof r == "function" && r.amd ? r(["exports"], i) : (n = typeof globalThis < "u" ? globalThis : n || self, i(n.leaflet = {}));
	})(n, (function(e) {
		var t = "1.9.4";
		function n(e) {
			for (var t, n = 1, r = arguments.length, i; n < r; n++) for (t in i = arguments[n], i) e[t] = i[t];
			return e;
		}
		var r = Object.create || (function() {
			function e() {}
			return function(t) {
				return e.prototype = t, new e();
			};
		})();
		function i(e, t) {
			var n = Array.prototype.slice;
			if (e.bind) return e.bind.apply(e, n.call(arguments, 1));
			var r = n.call(arguments, 2);
			return function() {
				return e.apply(t, r.length ? r.concat(n.call(arguments)) : arguments);
			};
		}
		var a = 0;
		function o(e) {
			return "_leaflet_id" in e || (e._leaflet_id = ++a), e._leaflet_id;
		}
		function s(e, t, n) {
			var r, i, a, o = function() {
				r = !1, i &&= (a.apply(n, i), !1);
			};
			return a = function() {
				r ? i = arguments : (e.apply(n, arguments), setTimeout(o, t), r = !0);
			}, a;
		}
		function c(e, t, n) {
			var r = t[1], i = t[0], a = r - i;
			return e === r && n ? e : ((e - i) % a + a) % a + i;
		}
		function l() {
			return !1;
		}
		function u(e, t) {
			if (t === !1) return e;
			var n = 10 ** (t === void 0 ? 6 : t);
			return Math.round(e * n) / n;
		}
		function d(e) {
			return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
		}
		function f(e) {
			return d(e).split(/\s+/);
		}
		function p(e, t) {
			for (var n in Object.prototype.hasOwnProperty.call(e, "options") || (e.options = e.options ? r(e.options) : {}), t) e.options[n] = t[n];
			return e.options;
		}
		function ee(e, t, n) {
			var r = [];
			for (var i in e) r.push(encodeURIComponent(n ? i.toUpperCase() : i) + "=" + encodeURIComponent(e[i]));
			return (!t || t.indexOf("?") === -1 ? "?" : "&") + r.join("&");
		}
		var te = /\{ *([\w_ -]+) *\}/g;
		function ne(e, t) {
			return e.replace(te, function(e, n) {
				var r = t[n];
				if (r === void 0) throw Error("No value provided for variable " + e);
				return typeof r == "function" && (r = r(t)), r;
			});
		}
		var re = Array.isArray || function(e) {
			return Object.prototype.toString.call(e) === "[object Array]";
		};
		function ie(e, t) {
			for (var n = 0; n < e.length; n++) if (e[n] === t) return n;
			return -1;
		}
		var ae = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
		function oe(e) {
			return window["webkit" + e] || window["moz" + e] || window["ms" + e];
		}
		var se = 0;
		function ce(e) {
			var t = +/* @__PURE__ */ new Date(), n = Math.max(0, 16 - (t - se));
			return se = t + n, window.setTimeout(e, n);
		}
		var le = window.requestAnimationFrame || oe("RequestAnimationFrame") || ce, ue = window.cancelAnimationFrame || oe("CancelAnimationFrame") || oe("CancelRequestAnimationFrame") || function(e) {
			window.clearTimeout(e);
		};
		function de(e, t, n) {
			if (n && le === ce) e.call(t);
			else return le.call(window, i(e, t));
		}
		function fe(e) {
			e && ue.call(window, e);
		}
		var m = {
			__proto__: null,
			extend: n,
			create: r,
			bind: i,
			get lastId() {
				return a;
			},
			stamp: o,
			throttle: s,
			wrapNum: c,
			falseFn: l,
			formatNum: u,
			trim: d,
			splitWords: f,
			setOptions: p,
			getParamString: ee,
			template: ne,
			isArray: re,
			indexOf: ie,
			emptyImageUrl: ae,
			requestFn: le,
			cancelFn: ue,
			requestAnimFrame: de,
			cancelAnimFrame: fe
		};
		function pe() {}
		pe.extend = function(e) {
			var t = function() {
				p(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
			}, i = t.__super__ = this.prototype, a = r(i);
			for (var o in a.constructor = t, t.prototype = a, this) Object.prototype.hasOwnProperty.call(this, o) && o !== "prototype" && o !== "__super__" && (t[o] = this[o]);
			return e.statics && n(t, e.statics), e.includes && (me(e.includes), n.apply(null, [a].concat(e.includes))), n(a, e), delete a.statics, delete a.includes, a.options && (a.options = i.options ? r(i.options) : {}, n(a.options, e.options)), a._initHooks = [], a.callInitHooks = function() {
				if (!this._initHooksCalled) {
					i.callInitHooks && i.callInitHooks.call(this), this._initHooksCalled = !0;
					for (var e = 0, t = a._initHooks.length; e < t; e++) a._initHooks[e].call(this);
				}
			}, t;
		}, pe.include = function(e) {
			var t = this.prototype.options;
			return n(this.prototype, e), e.options && (this.prototype.options = t, this.mergeOptions(e.options)), this;
		}, pe.mergeOptions = function(e) {
			return n(this.prototype.options, e), this;
		}, pe.addInitHook = function(e) {
			var t = Array.prototype.slice.call(arguments, 1), n = typeof e == "function" ? e : function() {
				this[e].apply(this, t);
			};
			return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(n), this;
		};
		function me(e) {
			if (typeof L < "u" && L && L.Mixin) {
				e = re(e) ? e : [e];
				for (var t = 0; t < e.length; t++) e[t] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", (/* @__PURE__ */ Error()).stack);
			}
		}
		var h = {
			on: function(e, t, n) {
				if (typeof e == "object") for (var r in e) this._on(r, e[r], t);
				else {
					e = f(e);
					for (var i = 0, a = e.length; i < a; i++) this._on(e[i], t, n);
				}
				return this;
			},
			off: function(e, t, n) {
				if (!arguments.length) delete this._events;
				else if (typeof e == "object") for (var r in e) this._off(r, e[r], t);
				else {
					e = f(e);
					for (var i = arguments.length === 1, a = 0, o = e.length; a < o; a++) i ? this._off(e[a]) : this._off(e[a], t, n);
				}
				return this;
			},
			_on: function(e, t, n, r) {
				if (typeof t != "function") console.warn("wrong listener type: " + typeof t);
				else if (this._listens(e, t, n) === !1) {
					n === this && (n = void 0);
					var i = {
						fn: t,
						ctx: n
					};
					r && (i.once = !0), this._events = this._events || {}, this._events[e] = this._events[e] || [], this._events[e].push(i);
				}
			},
			_off: function(e, t, n) {
				var r, i, a;
				if (this._events && (r = this._events[e], r)) {
					if (arguments.length === 1) {
						if (this._firingCount) for (i = 0, a = r.length; i < a; i++) r[i].fn = l;
						delete this._events[e];
					} else if (typeof t != "function") console.warn("wrong listener type: " + typeof t);
					else {
						var o = this._listens(e, t, n);
						if (o !== !1) {
							var s = r[o];
							this._firingCount && (s.fn = l, this._events[e] = r = r.slice()), r.splice(o, 1);
						}
					}
				}
			},
			fire: function(e, t, r) {
				if (!this.listens(e, r)) return this;
				var i = n({}, t, {
					type: e,
					target: this,
					sourceTarget: t && t.sourceTarget || this
				});
				if (this._events) {
					var a = this._events[e];
					if (a) {
						this._firingCount = this._firingCount + 1 || 1;
						for (var o = 0, s = a.length; o < s; o++) {
							var c = a[o], l = c.fn;
							c.once && this.off(e, l, c.ctx), l.call(c.ctx || this, i);
						}
						this._firingCount--;
					}
				}
				return r && this._propagateEvent(i), this;
			},
			listens: function(e, t, n, r) {
				typeof e != "string" && console.warn("\"string\" type argument expected");
				var i = t;
				typeof t != "function" && (r = !!t, i = void 0, n = void 0);
				var a = this._events && this._events[e];
				if (a && a.length && this._listens(e, i, n) !== !1) return !0;
				if (r) {
					for (var o in this._eventParents) if (this._eventParents[o].listens(e, t, n, r)) return !0;
				}
				return !1;
			},
			_listens: function(e, t, n) {
				if (!this._events) return !1;
				var r = this._events[e] || [];
				if (!t) return !!r.length;
				n === this && (n = void 0);
				for (var i = 0, a = r.length; i < a; i++) if (r[i].fn === t && r[i].ctx === n) return i;
				return !1;
			},
			once: function(e, t, n) {
				if (typeof e == "object") for (var r in e) this._on(r, e[r], t, !0);
				else {
					e = f(e);
					for (var i = 0, a = e.length; i < a; i++) this._on(e[i], t, n, !0);
				}
				return this;
			},
			addEventParent: function(e) {
				return this._eventParents = this._eventParents || {}, this._eventParents[o(e)] = e, this;
			},
			removeEventParent: function(e) {
				return this._eventParents && delete this._eventParents[o(e)], this;
			},
			_propagateEvent: function(e) {
				for (var t in this._eventParents) this._eventParents[t].fire(e.type, n({
					layer: e.target,
					propagatedFrom: e.target
				}, e), !0);
			}
		};
		h.addEventListener = h.on, h.removeEventListener = h.clearAllEventListeners = h.off, h.addOneTimeEventListener = h.once, h.fireEvent = h.fire, h.hasEventListeners = h.listens;
		var he = pe.extend(h);
		function g(e, t, n) {
			this.x = n ? Math.round(e) : e, this.y = n ? Math.round(t) : t;
		}
		var ge = Math.trunc || function(e) {
			return e > 0 ? Math.floor(e) : Math.ceil(e);
		};
		g.prototype = {
			clone: function() {
				return new g(this.x, this.y);
			},
			add: function(e) {
				return this.clone()._add(_(e));
			},
			_add: function(e) {
				return this.x += e.x, this.y += e.y, this;
			},
			subtract: function(e) {
				return this.clone()._subtract(_(e));
			},
			_subtract: function(e) {
				return this.x -= e.x, this.y -= e.y, this;
			},
			divideBy: function(e) {
				return this.clone()._divideBy(e);
			},
			_divideBy: function(e) {
				return this.x /= e, this.y /= e, this;
			},
			multiplyBy: function(e) {
				return this.clone()._multiplyBy(e);
			},
			_multiplyBy: function(e) {
				return this.x *= e, this.y *= e, this;
			},
			scaleBy: function(e) {
				return new g(this.x * e.x, this.y * e.y);
			},
			unscaleBy: function(e) {
				return new g(this.x / e.x, this.y / e.y);
			},
			round: function() {
				return this.clone()._round();
			},
			_round: function() {
				return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
			},
			floor: function() {
				return this.clone()._floor();
			},
			_floor: function() {
				return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
			},
			ceil: function() {
				return this.clone()._ceil();
			},
			_ceil: function() {
				return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
			},
			trunc: function() {
				return this.clone()._trunc();
			},
			_trunc: function() {
				return this.x = ge(this.x), this.y = ge(this.y), this;
			},
			distanceTo: function(e) {
				e = _(e);
				var t = e.x - this.x, n = e.y - this.y;
				return Math.sqrt(t * t + n * n);
			},
			equals: function(e) {
				return e = _(e), e.x === this.x && e.y === this.y;
			},
			contains: function(e) {
				return e = _(e), Math.abs(e.x) <= Math.abs(this.x) && Math.abs(e.y) <= Math.abs(this.y);
			},
			toString: function() {
				return "Point(" + u(this.x) + ", " + u(this.y) + ")";
			}
		};
		function _(e, t, n) {
			return e instanceof g ? e : re(e) ? new g(e[0], e[1]) : e == null ? e : typeof e == "object" && "x" in e && "y" in e ? new g(e.x, e.y) : new g(e, t, n);
		}
		function v(e, t) {
			if (e) for (var n = t ? [e, t] : e, r = 0, i = n.length; r < i; r++) this.extend(n[r]);
		}
		v.prototype = {
			extend: function(e) {
				var t, n;
				if (!e) return this;
				if (e instanceof g || typeof e[0] == "number" || "x" in e) t = n = _(e);
				else if (e = _e(e), t = e.min, n = e.max, !t || !n) return this;
				return !this.min && !this.max ? (this.min = t.clone(), this.max = n.clone()) : (this.min.x = Math.min(t.x, this.min.x), this.max.x = Math.max(n.x, this.max.x), this.min.y = Math.min(t.y, this.min.y), this.max.y = Math.max(n.y, this.max.y)), this;
			},
			getCenter: function(e) {
				return _((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, e);
			},
			getBottomLeft: function() {
				return _(this.min.x, this.max.y);
			},
			getTopRight: function() {
				return _(this.max.x, this.min.y);
			},
			getTopLeft: function() {
				return this.min;
			},
			getBottomRight: function() {
				return this.max;
			},
			getSize: function() {
				return this.max.subtract(this.min);
			},
			contains: function(e) {
				var t, n;
				return e = typeof e[0] == "number" || e instanceof g ? _(e) : _e(e), e instanceof v ? (t = e.min, n = e.max) : t = n = e, t.x >= this.min.x && n.x <= this.max.x && t.y >= this.min.y && n.y <= this.max.y;
			},
			intersects: function(e) {
				e = _e(e);
				var t = this.min, n = this.max, r = e.min, i = e.max, a = i.x >= t.x && r.x <= n.x, o = i.y >= t.y && r.y <= n.y;
				return a && o;
			},
			overlaps: function(e) {
				e = _e(e);
				var t = this.min, n = this.max, r = e.min, i = e.max, a = i.x > t.x && r.x < n.x, o = i.y > t.y && r.y < n.y;
				return a && o;
			},
			isValid: function() {
				return !!(this.min && this.max);
			},
			pad: function(e) {
				var t = this.min, n = this.max, r = Math.abs(t.x - n.x) * e, i = Math.abs(t.y - n.y) * e;
				return _e(_(t.x - r, t.y - i), _(n.x + r, n.y + i));
			},
			equals: function(e) {
				return e ? (e = _e(e), this.min.equals(e.getTopLeft()) && this.max.equals(e.getBottomRight())) : !1;
			}
		};
		function _e(e, t) {
			return !e || e instanceof v ? e : new v(e, t);
		}
		function ve(e, t) {
			if (e) for (var n = t ? [e, t] : e, r = 0, i = n.length; r < i; r++) this.extend(n[r]);
		}
		ve.prototype = {
			extend: function(e) {
				var t = this._southWest, n = this._northEast, r, i;
				if (e instanceof y) r = e, i = e;
				else if (e instanceof ve) {
					if (r = e._southWest, i = e._northEast, !r || !i) return this;
				} else return e ? this.extend(b(e) || ye(e)) : this;
				return !t && !n ? (this._southWest = new y(r.lat, r.lng), this._northEast = new y(i.lat, i.lng)) : (t.lat = Math.min(r.lat, t.lat), t.lng = Math.min(r.lng, t.lng), n.lat = Math.max(i.lat, n.lat), n.lng = Math.max(i.lng, n.lng)), this;
			},
			pad: function(e) {
				var t = this._southWest, n = this._northEast, r = Math.abs(t.lat - n.lat) * e, i = Math.abs(t.lng - n.lng) * e;
				return new ve(new y(t.lat - r, t.lng - i), new y(n.lat + r, n.lng + i));
			},
			getCenter: function() {
				return new y((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2);
			},
			getSouthWest: function() {
				return this._southWest;
			},
			getNorthEast: function() {
				return this._northEast;
			},
			getNorthWest: function() {
				return new y(this.getNorth(), this.getWest());
			},
			getSouthEast: function() {
				return new y(this.getSouth(), this.getEast());
			},
			getWest: function() {
				return this._southWest.lng;
			},
			getSouth: function() {
				return this._southWest.lat;
			},
			getEast: function() {
				return this._northEast.lng;
			},
			getNorth: function() {
				return this._northEast.lat;
			},
			contains: function(e) {
				e = typeof e[0] == "number" || e instanceof y || "lat" in e ? b(e) : ye(e);
				var t = this._southWest, n = this._northEast, r, i;
				return e instanceof ve ? (r = e.getSouthWest(), i = e.getNorthEast()) : r = i = e, r.lat >= t.lat && i.lat <= n.lat && r.lng >= t.lng && i.lng <= n.lng;
			},
			intersects: function(e) {
				e = ye(e);
				var t = this._southWest, n = this._northEast, r = e.getSouthWest(), i = e.getNorthEast(), a = i.lat >= t.lat && r.lat <= n.lat, o = i.lng >= t.lng && r.lng <= n.lng;
				return a && o;
			},
			overlaps: function(e) {
				e = ye(e);
				var t = this._southWest, n = this._northEast, r = e.getSouthWest(), i = e.getNorthEast(), a = i.lat > t.lat && r.lat < n.lat, o = i.lng > t.lng && r.lng < n.lng;
				return a && o;
			},
			toBBoxString: function() {
				return [
					this.getWest(),
					this.getSouth(),
					this.getEast(),
					this.getNorth()
				].join(",");
			},
			equals: function(e, t) {
				return e ? (e = ye(e), this._southWest.equals(e.getSouthWest(), t) && this._northEast.equals(e.getNorthEast(), t)) : !1;
			},
			isValid: function() {
				return !!(this._southWest && this._northEast);
			}
		};
		function ye(e, t) {
			return e instanceof ve ? e : new ve(e, t);
		}
		function y(e, t, n) {
			if (isNaN(e) || isNaN(t)) throw Error("Invalid LatLng object: (" + e + ", " + t + ")");
			this.lat = +e, this.lng = +t, n !== void 0 && (this.alt = +n);
		}
		y.prototype = {
			equals: function(e, t) {
				return e ? (e = b(e), Math.max(Math.abs(this.lat - e.lat), Math.abs(this.lng - e.lng)) <= (t === void 0 ? 1e-9 : t)) : !1;
			},
			toString: function(e) {
				return "LatLng(" + u(this.lat, e) + ", " + u(this.lng, e) + ")";
			},
			distanceTo: function(e) {
				return xe.distance(this, b(e));
			},
			wrap: function() {
				return xe.wrapLatLng(this);
			},
			toBounds: function(e) {
				var t = 180 * e / 40075017, n = t / Math.cos(Math.PI / 180 * this.lat);
				return ye([this.lat - t, this.lng - n], [this.lat + t, this.lng + n]);
			},
			clone: function() {
				return new y(this.lat, this.lng, this.alt);
			}
		};
		function b(e, t, n) {
			return e instanceof y ? e : re(e) && typeof e[0] != "object" ? e.length === 3 ? new y(e[0], e[1], e[2]) : e.length === 2 ? new y(e[0], e[1]) : null : e == null ? e : typeof e == "object" && "lat" in e ? new y(e.lat, "lng" in e ? e.lng : e.lon, e.alt) : t === void 0 ? null : new y(e, t, n);
		}
		var be = {
			latLngToPoint: function(e, t) {
				var n = this.projection.project(e), r = this.scale(t);
				return this.transformation._transform(n, r);
			},
			pointToLatLng: function(e, t) {
				var n = this.scale(t), r = this.transformation.untransform(e, n);
				return this.projection.unproject(r);
			},
			project: function(e) {
				return this.projection.project(e);
			},
			unproject: function(e) {
				return this.projection.unproject(e);
			},
			scale: function(e) {
				return 256 * 2 ** e;
			},
			zoom: function(e) {
				return Math.log(e / 256) / Math.LN2;
			},
			getProjectedBounds: function(e) {
				if (this.infinite) return null;
				var t = this.projection.bounds, n = this.scale(e);
				return new v(this.transformation.transform(t.min, n), this.transformation.transform(t.max, n));
			},
			infinite: !1,
			wrapLatLng: function(e) {
				var t = this.wrapLng ? c(e.lng, this.wrapLng, !0) : e.lng;
				return new y(this.wrapLat ? c(e.lat, this.wrapLat, !0) : e.lat, t, e.alt);
			},
			wrapLatLngBounds: function(e) {
				var t = e.getCenter(), n = this.wrapLatLng(t), r = t.lat - n.lat, i = t.lng - n.lng;
				if (r === 0 && i === 0) return e;
				var a = e.getSouthWest(), o = e.getNorthEast();
				return new ve(new y(a.lat - r, a.lng - i), new y(o.lat - r, o.lng - i));
			}
		}, xe = n({}, be, {
			wrapLng: [-180, 180],
			R: 6371e3,
			distance: function(e, t) {
				var n = Math.PI / 180, r = e.lat * n, i = t.lat * n, a = Math.sin((t.lat - e.lat) * n / 2), o = Math.sin((t.lng - e.lng) * n / 2), s = a * a + Math.cos(r) * Math.cos(i) * o * o, c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
				return this.R * c;
			}
		}), Se = 6378137, Ce = {
			R: Se,
			MAX_LATITUDE: 85.0511287798,
			project: function(e) {
				var t = Math.PI / 180, n = this.MAX_LATITUDE, r = Math.max(Math.min(n, e.lat), -n), i = Math.sin(r * t);
				return new g(this.R * e.lng * t, this.R * Math.log((1 + i) / (1 - i)) / 2);
			},
			unproject: function(e) {
				var t = 180 / Math.PI;
				return new y((2 * Math.atan(Math.exp(e.y / this.R)) - Math.PI / 2) * t, e.x * t / this.R);
			},
			bounds: (function() {
				var e = Se * Math.PI;
				return new v([-e, -e], [e, e]);
			})()
		};
		function we(e, t, n, r) {
			re(e) ? (this._a = e[0], this._b = e[1], this._c = e[2], this._d = e[3]) : (this._a = e, this._b = t, this._c = n, this._d = r);
		}
		we.prototype = {
			transform: function(e, t) {
				return this._transform(e.clone(), t);
			},
			_transform: function(e, t) {
				return t ||= 1, e.x = t * (this._a * e.x + this._b), e.y = t * (this._c * e.y + this._d), e;
			},
			untransform: function(e, t) {
				return t ||= 1, new g((e.x / t - this._b) / this._a, (e.y / t - this._d) / this._c);
			}
		};
		function Te(e, t, n, r) {
			return new we(e, t, n, r);
		}
		var Ee = n({}, xe, {
			code: "EPSG:3857",
			projection: Ce,
			transformation: function() {
				var e = .5 / (Math.PI * Ce.R);
				return Te(e, .5, -e, .5);
			}()
		}), De = n({}, Ee, { code: "EPSG:900913" });
		function Oe(e) {
			return document.createElementNS("http://www.w3.org/2000/svg", e);
		}
		function ke(e, t) {
			for (var n = "", r = 0, i, a = e.length, o, s, c; r < a; r++) {
				for (s = e[r], i = 0, o = s.length; i < o; i++) c = s[i], n += (i ? "L" : "M") + c.x + " " + c.y;
				n += t ? x.svg ? "z" : "x" : "";
			}
			return n || "M0 0";
		}
		var Ae = document.documentElement.style, je = "ActiveXObject" in window, Me = je && !document.addEventListener, Ne = "msLaunchUri" in navigator && !("documentMode" in document), Pe = pt("webkit"), Fe = pt("android"), Ie = pt("android 2") || pt("android 3"), Le = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Re = Fe && pt("Google") && Le < 537 && !("AudioNode" in window), ze = !!window.opera, Be = !Ne && pt("chrome"), Ve = pt("gecko") && !Pe && !ze && !je, He = !Be && pt("safari"), Ue = pt("phantom"), We = "OTransition" in Ae, Ge = navigator.platform.indexOf("Win") === 0, Ke = je && "transition" in Ae, qe = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Ie, Je = "MozPerspective" in Ae, Ye = !window.L_DISABLE_3D && (Ke || qe || Je) && !We && !Ue, Xe = typeof orientation < "u" || pt("mobile"), Ze = Xe && Pe, Qe = Xe && qe, $e = !window.PointerEvent && window.MSPointerEvent, et = !!(window.PointerEvent || $e), tt = "ontouchstart" in window || !!window.TouchEvent, nt = !window.L_NO_TOUCH && (tt || et), rt = Xe && ze, it = Xe && Ve, at = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1, ot = function() {
			var e = !1;
			try {
				var t = Object.defineProperty({}, "passive", { get: function() {
					e = !0;
				} });
				window.addEventListener("testPassiveEventSupport", l, t), window.removeEventListener("testPassiveEventSupport", l, t);
			} catch {}
			return e;
		}(), st = function() {
			return !!document.createElement("canvas").getContext;
		}(), ct = !!(document.createElementNS && Oe("svg").createSVGRect), lt = !!ct && (function() {
			var e = document.createElement("div");
			return e.innerHTML = "<svg/>", (e.firstChild && e.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
		})(), ut = !ct && function() {
			try {
				var e = document.createElement("div");
				e.innerHTML = "<v:shape adj=\"1\"/>";
				var t = e.firstChild;
				return t.style.behavior = "url(#default#VML)", t && typeof t.adj == "object";
			} catch {
				return !1;
			}
		}(), dt = navigator.platform.indexOf("Mac") === 0, ft = navigator.platform.indexOf("Linux") === 0;
		function pt(e) {
			return navigator.userAgent.toLowerCase().indexOf(e) >= 0;
		}
		var x = {
			ie: je,
			ielt9: Me,
			edge: Ne,
			webkit: Pe,
			android: Fe,
			android23: Ie,
			androidStock: Re,
			opera: ze,
			chrome: Be,
			gecko: Ve,
			safari: He,
			phantom: Ue,
			opera12: We,
			win: Ge,
			ie3d: Ke,
			webkit3d: qe,
			gecko3d: Je,
			any3d: Ye,
			mobile: Xe,
			mobileWebkit: Ze,
			mobileWebkit3d: Qe,
			msPointer: $e,
			pointer: et,
			touch: nt,
			touchNative: tt,
			mobileOpera: rt,
			mobileGecko: it,
			retina: at,
			passiveEvents: ot,
			canvas: st,
			svg: ct,
			vml: ut,
			inlineSvg: lt,
			mac: dt,
			linux: ft
		}, mt = x.msPointer ? "MSPointerDown" : "pointerdown", ht = x.msPointer ? "MSPointerMove" : "pointermove", gt = x.msPointer ? "MSPointerUp" : "pointerup", _t = x.msPointer ? "MSPointerCancel" : "pointercancel", vt = {
			touchstart: mt,
			touchmove: ht,
			touchend: gt,
			touchcancel: _t
		}, yt = {
			touchstart: kt,
			touchmove: Ot,
			touchend: Ot,
			touchcancel: Ot
		}, bt = {}, xt = !1;
		function St(e, t, n) {
			return t === "touchstart" && Dt(), yt[t] ? (n = yt[t].bind(this, n), e.addEventListener(vt[t], n, !1), n) : (console.warn("wrong event specified:", t), l);
		}
		function Ct(e, t, n) {
			vt[t] ? e.removeEventListener(vt[t], n, !1) : console.warn("wrong event specified:", t);
		}
		function wt(e) {
			bt[e.pointerId] = e;
		}
		function Tt(e) {
			bt[e.pointerId] && (bt[e.pointerId] = e);
		}
		function Et(e) {
			delete bt[e.pointerId];
		}
		function Dt() {
			xt ||= (document.addEventListener(mt, wt, !0), document.addEventListener(ht, Tt, !0), document.addEventListener(gt, Et, !0), document.addEventListener(_t, Et, !0), !0);
		}
		function Ot(e, t) {
			if (t.pointerType !== (t.MSPOINTER_TYPE_MOUSE || "mouse")) {
				for (var n in t.touches = [], bt) t.touches.push(bt[n]);
				t.changedTouches = [t], e(t);
			}
		}
		function kt(e, t) {
			t.MSPOINTER_TYPE_TOUCH && t.pointerType === t.MSPOINTER_TYPE_TOUCH && _n(t), Ot(e, t);
		}
		function At(e) {
			var t = {}, n, r;
			for (r in e) n = e[r], t[r] = n && n.bind ? n.bind(e) : n;
			return e = t, t.type = "dblclick", t.detail = 2, t.isTrusted = !1, t._simulated = !0, t;
		}
		var jt = 200;
		function S(e, t) {
			e.addEventListener("dblclick", t);
			var n = 0, r;
			function i(e) {
				if (e.detail !== 1) r = e.detail;
				else if (!(e.pointerType === "mouse" || e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents)) {
					var i = yn(e);
					if (!i.some(function(e) {
						return e instanceof HTMLLabelElement && e.attributes.for;
					}) || i.some(function(e) {
						return e instanceof HTMLInputElement || e instanceof HTMLSelectElement;
					})) {
						var a = Date.now();
						a - n <= jt ? (r++, r === 2 && t(At(e))) : r = 1, n = a;
					}
				}
			}
			return e.addEventListener("click", i), {
				dblclick: t,
				simDblclick: i
			};
		}
		function Mt(e, t) {
			e.removeEventListener("dblclick", t.dblclick), e.removeEventListener("click", t.simDblclick);
		}
		var Nt = qt([
			"transform",
			"webkitTransform",
			"OTransform",
			"MozTransform",
			"msTransform"
		]), Pt = qt([
			"webkitTransition",
			"transition",
			"OTransition",
			"MozTransition",
			"msTransition"
		]), Ft = Pt === "webkitTransition" || Pt === "OTransition" ? Pt + "End" : "transitionend";
		function It(e) {
			return typeof e == "string" ? document.getElementById(e) : e;
		}
		function Lt(e, t) {
			var n = e.style[t] || e.currentStyle && e.currentStyle[t];
			if ((!n || n === "auto") && document.defaultView) {
				var r = document.defaultView.getComputedStyle(e, null);
				n = r ? r[t] : null;
			}
			return n === "auto" ? null : n;
		}
		function C(e, t, n) {
			var r = document.createElement(e);
			return r.className = t || "", n && n.appendChild(r), r;
		}
		function w(e) {
			var t = e.parentNode;
			t && t.removeChild(e);
		}
		function Rt(e) {
			for (; e.firstChild;) e.removeChild(e.firstChild);
		}
		function zt(e) {
			var t = e.parentNode;
			t && t.lastChild !== e && t.appendChild(e);
		}
		function Bt(e) {
			var t = e.parentNode;
			t && t.firstChild !== e && t.insertBefore(e, t.firstChild);
		}
		function Vt(e, t) {
			if (e.classList !== void 0) return e.classList.contains(t);
			var n = Wt(e);
			return n.length > 0 && RegExp("(^|\\s)" + t + "(\\s|$)").test(n);
		}
		function T(e, t) {
			if (e.classList !== void 0) for (var n = f(t), r = 0, i = n.length; r < i; r++) e.classList.add(n[r]);
			else if (!Vt(e, t)) {
				var a = Wt(e);
				Ut(e, (a ? a + " " : "") + t);
			}
		}
		function Ht(e, t) {
			e.classList === void 0 ? Ut(e, d((" " + Wt(e) + " ").replace(" " + t + " ", " "))) : e.classList.remove(t);
		}
		function Ut(e, t) {
			e.className.baseVal === void 0 ? e.className = t : e.className.baseVal = t;
		}
		function Wt(e) {
			return e.correspondingElement && (e = e.correspondingElement), e.className.baseVal === void 0 ? e.className : e.className.baseVal;
		}
		function Gt(e, t) {
			"opacity" in e.style ? e.style.opacity = t : "filter" in e.style && Kt(e, t);
		}
		function Kt(e, t) {
			var n = !1, r = "DXImageTransform.Microsoft.Alpha";
			try {
				n = e.filters.item(r);
			} catch {
				if (t === 1) return;
			}
			t = Math.round(t * 100), n ? (n.Enabled = t !== 100, n.Opacity = t) : e.style.filter += " progid:" + r + "(opacity=" + t + ")";
		}
		function qt(e) {
			for (var t = document.documentElement.style, n = 0; n < e.length; n++) if (e[n] in t) return e[n];
			return !1;
		}
		function E(e, t, n) {
			var r = t || new g(0, 0);
			e.style[Nt] = (x.ie3d ? "translate(" + r.x + "px," + r.y + "px)" : "translate3d(" + r.x + "px," + r.y + "px,0)") + (n ? " scale(" + n + ")" : "");
		}
		function Jt(e, t) {
			e._leaflet_pos = t, x.any3d ? E(e, t) : (e.style.left = t.x + "px", e.style.top = t.y + "px");
		}
		function Yt(e) {
			return e._leaflet_pos || new g(0, 0);
		}
		var Xt, Zt, Qt;
		if ("onselectstart" in document) Xt = function() {
			D(window, "selectstart", _n);
		}, Zt = function() {
			O(window, "selectstart", _n);
		};
		else {
			var $t = qt([
				"userSelect",
				"WebkitUserSelect",
				"OUserSelect",
				"MozUserSelect",
				"msUserSelect"
			]);
			Xt = function() {
				if ($t) {
					var e = document.documentElement.style;
					Qt = e[$t], e[$t] = "none";
				}
			}, Zt = function() {
				$t && (document.documentElement.style[$t] = Qt, Qt = void 0);
			};
		}
		function en() {
			D(window, "dragstart", _n);
		}
		function tn() {
			O(window, "dragstart", _n);
		}
		var nn, rn;
		function an(e) {
			for (; e.tabIndex === -1;) e = e.parentNode;
			e.style && (on(), nn = e, rn = e.style.outlineStyle, e.style.outlineStyle = "none", D(window, "keydown", on));
		}
		function on() {
			nn && (nn.style.outlineStyle = rn, nn = void 0, rn = void 0, O(window, "keydown", on));
		}
		function sn(e) {
			do
				e = e.parentNode;
			while ((!e.offsetWidth || !e.offsetHeight) && e !== document.body);
			return e;
		}
		function cn(e) {
			var t = e.getBoundingClientRect();
			return {
				x: t.width / e.offsetWidth || 1,
				y: t.height / e.offsetHeight || 1,
				boundingClientRect: t
			};
		}
		var ln = {
			__proto__: null,
			TRANSFORM: Nt,
			TRANSITION: Pt,
			TRANSITION_END: Ft,
			get: It,
			getStyle: Lt,
			create: C,
			remove: w,
			empty: Rt,
			toFront: zt,
			toBack: Bt,
			hasClass: Vt,
			addClass: T,
			removeClass: Ht,
			setClass: Ut,
			getClass: Wt,
			setOpacity: Gt,
			testProp: qt,
			setTransform: E,
			setPosition: Jt,
			getPosition: Yt,
			get disableTextSelection() {
				return Xt;
			},
			get enableTextSelection() {
				return Zt;
			},
			disableImageDrag: en,
			enableImageDrag: tn,
			preventOutline: an,
			restoreOutline: on,
			getSizedParentNode: sn,
			getScale: cn
		};
		function D(e, t, n, r) {
			if (t && typeof t == "object") for (var i in t) fn(e, i, t[i], n);
			else {
				t = f(t);
				for (var a = 0, o = t.length; a < o; a++) fn(e, t[a], n, r);
			}
			return this;
		}
		var un = "_leaflet_events";
		function O(e, t, n, r) {
			if (arguments.length === 1) dn(e), delete e[un];
			else if (t && typeof t == "object") for (var i in t) pn(e, i, t[i], n);
			else if (t = f(t), arguments.length === 2) dn(e, function(e) {
				return ie(t, e) !== -1;
			});
			else for (var a = 0, o = t.length; a < o; a++) pn(e, t[a], n, r);
			return this;
		}
		function dn(e, t) {
			for (var n in e[un]) {
				var r = n.split(/\d/)[0];
				(!t || t(r)) && pn(e, r, null, null, n);
			}
		}
		var k = {
			mouseenter: "mouseover",
			mouseleave: "mouseout",
			wheel: !("onwheel" in window) && "mousewheel"
		};
		function fn(e, t, n, r) {
			var i = t + o(n) + (r ? "_" + o(r) : "");
			if (e[un] && e[un][i]) return this;
			var a = function(t) {
				return n.call(r || e, t || window.event);
			}, s = a;
			!x.touchNative && x.pointer && t.indexOf("touch") === 0 ? a = St(e, t, a) : x.touch && t === "dblclick" ? a = S(e, a) : "addEventListener" in e ? t === "touchstart" || t === "touchmove" || t === "wheel" || t === "mousewheel" ? e.addEventListener(k[t] || t, a, x.passiveEvents ? { passive: !1 } : !1) : t === "mouseenter" || t === "mouseleave" ? (a = function(t) {
				t ||= window.event, Cn(e, t) && s(t);
			}, e.addEventListener(k[t], a, !1)) : e.addEventListener(t, s, !1) : e.attachEvent("on" + t, a), e[un] = e[un] || {}, e[un][i] = a;
		}
		function pn(e, t, n, r, i) {
			i ||= t + o(n) + (r ? "_" + o(r) : "");
			var a = e[un] && e[un][i];
			if (!a) return this;
			!x.touchNative && x.pointer && t.indexOf("touch") === 0 ? Ct(e, t, a) : x.touch && t === "dblclick" ? Mt(e, a) : "removeEventListener" in e ? e.removeEventListener(k[t] || t, a, !1) : e.detachEvent("on" + t, a), e[un][i] = null;
		}
		function mn(e) {
			return e.stopPropagation ? e.stopPropagation() : e.originalEvent ? e.originalEvent._stopped = !0 : e.cancelBubble = !0, this;
		}
		function hn(e) {
			return fn(e, "wheel", mn), this;
		}
		function gn(e) {
			return D(e, "mousedown touchstart dblclick contextmenu", mn), e._leaflet_disable_click = !0, this;
		}
		function _n(e) {
			return e.preventDefault ? e.preventDefault() : e.returnValue = !1, this;
		}
		function vn(e) {
			return _n(e), mn(e), this;
		}
		function yn(e) {
			if (e.composedPath) return e.composedPath();
			for (var t = [], n = e.target; n;) t.push(n), n = n.parentNode;
			return t;
		}
		function bn(e, t) {
			if (!t) return new g(e.clientX, e.clientY);
			var n = cn(t), r = n.boundingClientRect;
			return new g((e.clientX - r.left) / n.x - t.clientLeft, (e.clientY - r.top) / n.y - t.clientTop);
		}
		var xn = x.linux && x.chrome ? window.devicePixelRatio : x.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
		function Sn(e) {
			return x.edge ? e.wheelDeltaY / 2 : e.deltaY && e.deltaMode === 0 ? -e.deltaY / xn : e.deltaY && e.deltaMode === 1 ? -e.deltaY * 20 : e.deltaY && e.deltaMode === 2 ? -e.deltaY * 60 : e.deltaX || e.deltaZ ? 0 : e.wheelDelta ? (e.wheelDeltaY || e.wheelDelta) / 2 : e.detail && Math.abs(e.detail) < 32765 ? -e.detail * 20 : e.detail ? e.detail / -32765 * 60 : 0;
		}
		function Cn(e, t) {
			var n = t.relatedTarget;
			if (!n) return !0;
			try {
				for (; n && n !== e;) n = n.parentNode;
			} catch {
				return !1;
			}
			return n !== e;
		}
		var wn = {
			__proto__: null,
			on: D,
			off: O,
			stopPropagation: mn,
			disableScrollPropagation: hn,
			disableClickPropagation: gn,
			preventDefault: _n,
			stop: vn,
			getPropagationPath: yn,
			getMousePosition: bn,
			getWheelDelta: Sn,
			isExternalTarget: Cn,
			addListener: D,
			removeListener: O
		}, Tn = he.extend({
			run: function(e, t, n, r) {
				this.stop(), this._el = e, this._inProgress = !0, this._duration = n || .25, this._easeOutPower = 1 / Math.max(r || .5, .2), this._startPos = Yt(e), this._offset = t.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
			},
			stop: function() {
				this._inProgress && (this._step(!0), this._complete());
			},
			_animate: function() {
				this._animId = de(this._animate, this), this._step();
			},
			_step: function(e) {
				var t = +/* @__PURE__ */ new Date() - this._startTime, n = this._duration * 1e3;
				t < n ? this._runFrame(this._easeOut(t / n), e) : (this._runFrame(1), this._complete());
			},
			_runFrame: function(e, t) {
				var n = this._startPos.add(this._offset.multiplyBy(e));
				t && n._round(), Jt(this._el, n), this.fire("step");
			},
			_complete: function() {
				fe(this._animId), this._inProgress = !1, this.fire("end");
			},
			_easeOut: function(e) {
				return 1 - (1 - e) ** this._easeOutPower;
			}
		}), A = he.extend({
			options: {
				crs: Ee,
				center: void 0,
				zoom: void 0,
				minZoom: void 0,
				maxZoom: void 0,
				layers: [],
				maxBounds: void 0,
				renderer: void 0,
				zoomAnimation: !0,
				zoomAnimationThreshold: 4,
				fadeAnimation: !0,
				markerZoomAnimation: !0,
				transform3DLimit: 8388608,
				zoomSnap: 1,
				zoomDelta: 1,
				trackResize: !0
			},
			initialize: function(e, t) {
				t = p(this, t), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(e), this._initLayout(), this._onResize = i(this._onResize, this), this._initEvents(), t.maxBounds && this.setMaxBounds(t.maxBounds), t.zoom !== void 0 && (this._zoom = this._limitZoom(t.zoom)), t.center && t.zoom !== void 0 && this.setView(b(t.center), t.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = Pt && x.any3d && !x.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), D(this._proxy, Ft, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
			},
			setView: function(e, t, r) {
				return t = t === void 0 ? this._zoom : this._limitZoom(t), e = this._limitCenter(b(e), t, this.options.maxBounds), r ||= {}, this._stop(), this._loaded && !r.reset && r !== !0 && (r.animate !== void 0 && (r.zoom = n({ animate: r.animate }, r.zoom), r.pan = n({
					animate: r.animate,
					duration: r.duration
				}, r.pan)), this._zoom === t ? this._tryAnimatedPan(e, r.pan) : this._tryAnimatedZoom && this._tryAnimatedZoom(e, t, r.zoom)) ? (clearTimeout(this._sizeTimer), this) : (this._resetView(e, t, r.pan && r.pan.noMoveStart), this);
			},
			setZoom: function(e, t) {
				return this._loaded ? this.setView(this.getCenter(), e, { zoom: t }) : (this._zoom = e, this);
			},
			zoomIn: function(e, t) {
				return e ||= x.any3d ? this.options.zoomDelta : 1, this.setZoom(this._zoom + e, t);
			},
			zoomOut: function(e, t) {
				return e ||= x.any3d ? this.options.zoomDelta : 1, this.setZoom(this._zoom - e, t);
			},
			setZoomAround: function(e, t, n) {
				var r = this.getZoomScale(t), i = this.getSize().divideBy(2), a = (e instanceof g ? e : this.latLngToContainerPoint(e)).subtract(i).multiplyBy(1 - 1 / r), o = this.containerPointToLatLng(i.add(a));
				return this.setView(o, t, { zoom: n });
			},
			_getBoundsCenterZoom: function(e, t) {
				t ||= {}, e = e.getBounds ? e.getBounds() : ye(e);
				var n = _(t.paddingTopLeft || t.padding || [0, 0]), r = _(t.paddingBottomRight || t.padding || [0, 0]), i = this.getBoundsZoom(e, !1, n.add(r));
				if (i = typeof t.maxZoom == "number" ? Math.min(t.maxZoom, i) : i, i === 1e400) return {
					center: e.getCenter(),
					zoom: i
				};
				var a = r.subtract(n).divideBy(2), o = this.project(e.getSouthWest(), i), s = this.project(e.getNorthEast(), i);
				return {
					center: this.unproject(o.add(s).divideBy(2).add(a), i),
					zoom: i
				};
			},
			fitBounds: function(e, t) {
				if (e = ye(e), !e.isValid()) throw Error("Bounds are not valid.");
				var n = this._getBoundsCenterZoom(e, t);
				return this.setView(n.center, n.zoom, t);
			},
			fitWorld: function(e) {
				return this.fitBounds([[-90, -180], [90, 180]], e);
			},
			panTo: function(e, t) {
				return this.setView(e, this._zoom, { pan: t });
			},
			panBy: function(e, t) {
				if (e = _(e).round(), t ||= {}, !e.x && !e.y) return this.fire("moveend");
				if (t.animate !== !0 && !this.getSize().contains(e)) return this._resetView(this.unproject(this.project(this.getCenter()).add(e)), this.getZoom()), this;
				if (this._panAnim || (this._panAnim = new Tn(), this._panAnim.on({
					step: this._onPanTransitionStep,
					end: this._onPanTransitionEnd
				}, this)), t.noMoveStart || this.fire("movestart"), t.animate !== !1) {
					T(this._mapPane, "leaflet-pan-anim");
					var n = this._getMapPanePos().subtract(e).round();
					this._panAnim.run(this._mapPane, n, t.duration || .25, t.easeLinearity);
				} else this._rawPanBy(e), this.fire("move").fire("moveend");
				return this;
			},
			flyTo: function(e, t, n) {
				if (n ||= {}, n.animate === !1 || !x.any3d) return this.setView(e, t, n);
				this._stop();
				var r = this.project(this.getCenter()), i = this.project(e), a = this.getSize(), o = this._zoom;
				e = b(e), t = t === void 0 ? o : t;
				var s = Math.max(a.x, a.y), c = s * this.getZoomScale(o, t), l = i.distanceTo(r) || 1, u = 1.42, d = u * u;
				function f(e) {
					var t = e ? -1 : 1, n = e ? c : s, r = (c * c - s * s + t * d * d * l * l) / (2 * n * d * l), i = Math.sqrt(r * r + 1) - r;
					return i < 1e-9 ? -18 : Math.log(i);
				}
				function p(e) {
					return (Math.exp(e) - Math.exp(-e)) / 2;
				}
				function ee(e) {
					return (Math.exp(e) + Math.exp(-e)) / 2;
				}
				function te(e) {
					return p(e) / ee(e);
				}
				var ne = f(0);
				function re(e) {
					return s * (ee(ne) / ee(ne + u * e));
				}
				function ie(e) {
					return s * (ee(ne) * te(ne + u * e) - p(ne)) / d;
				}
				function ae(e) {
					return 1 - (1 - e) ** 1.5;
				}
				var oe = Date.now(), se = (f(1) - ne) / u, ce = n.duration ? 1e3 * n.duration : 1e3 * se * .8;
				function le() {
					var n = (Date.now() - oe) / ce, a = ae(n) * se;
					n <= 1 ? (this._flyToFrame = de(le, this), this._move(this.unproject(r.add(i.subtract(r).multiplyBy(ie(a) / l)), o), this.getScaleZoom(s / re(a), o), { flyTo: !0 })) : this._move(e, t)._moveEnd(!0);
				}
				return this._moveStart(!0, n.noMoveStart), le.call(this), this;
			},
			flyToBounds: function(e, t) {
				var n = this._getBoundsCenterZoom(e, t);
				return this.flyTo(n.center, n.zoom, t);
			},
			setMaxBounds: function(e) {
				return e = ye(e), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), e.isValid() ? (this.options.maxBounds = e, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
			},
			setMinZoom: function(e) {
				var t = this.options.minZoom;
				return this.options.minZoom = e, this._loaded && t !== e && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(e) : this;
			},
			setMaxZoom: function(e) {
				var t = this.options.maxZoom;
				return this.options.maxZoom = e, this._loaded && t !== e && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(e) : this;
			},
			panInsideBounds: function(e, t) {
				this._enforcingBounds = !0;
				var n = this.getCenter(), r = this._limitCenter(n, this._zoom, ye(e));
				return n.equals(r) || this.panTo(r, t), this._enforcingBounds = !1, this;
			},
			panInside: function(e, t) {
				t ||= {};
				var n = _(t.paddingTopLeft || t.padding || [0, 0]), r = _(t.paddingBottomRight || t.padding || [0, 0]), i = this.project(this.getCenter()), a = this.project(e), o = this.getPixelBounds(), s = _e([o.min.add(n), o.max.subtract(r)]), c = s.getSize();
				if (!s.contains(a)) {
					this._enforcingBounds = !0;
					var l = a.subtract(s.getCenter()), u = s.extend(a).getSize().subtract(c);
					i.x += l.x < 0 ? -u.x : u.x, i.y += l.y < 0 ? -u.y : u.y, this.panTo(this.unproject(i), t), this._enforcingBounds = !1;
				}
				return this;
			},
			invalidateSize: function(e) {
				if (!this._loaded) return this;
				e = n({
					animate: !1,
					pan: !0
				}, e === !0 ? { animate: !0 } : e);
				var t = this.getSize();
				this._sizeChanged = !0, this._lastCenter = null;
				var r = this.getSize(), a = t.divideBy(2).round(), o = r.divideBy(2).round(), s = a.subtract(o);
				return !s.x && !s.y ? this : (e.animate && e.pan ? this.panBy(s) : (e.pan && this._rawPanBy(s), this.fire("move"), e.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(i(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
					oldSize: t,
					newSize: r
				}));
			},
			stop: function() {
				return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
			},
			locate: function(e) {
				if (e = this._locateOptions = n({
					timeout: 1e4,
					watch: !1
				}, e), !("geolocation" in navigator)) return this._handleGeolocationError({
					code: 0,
					message: "Geolocation not supported."
				}), this;
				var t = i(this._handleGeolocationResponse, this), r = i(this._handleGeolocationError, this);
				return e.watch ? this._locationWatchId = navigator.geolocation.watchPosition(t, r, e) : navigator.geolocation.getCurrentPosition(t, r, e), this;
			},
			stopLocate: function() {
				return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
			},
			_handleGeolocationError: function(e) {
				if (this._container._leaflet_id) {
					var t = e.code, n = e.message || (t === 1 ? "permission denied" : t === 2 ? "position unavailable" : "timeout");
					this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
						code: t,
						message: "Geolocation error: " + n + "."
					});
				}
			},
			_handleGeolocationResponse: function(e) {
				if (this._container._leaflet_id) {
					var t = new y(e.coords.latitude, e.coords.longitude), n = t.toBounds(e.coords.accuracy * 2), r = this._locateOptions;
					if (r.setView) {
						var i = this.getBoundsZoom(n);
						this.setView(t, r.maxZoom ? Math.min(i, r.maxZoom) : i);
					}
					var a = {
						latlng: t,
						bounds: n,
						timestamp: e.timestamp
					};
					for (var o in e.coords) typeof e.coords[o] == "number" && (a[o] = e.coords[o]);
					this.fire("locationfound", a);
				}
			},
			addHandler: function(e, t) {
				if (!t) return this;
				var n = this[e] = new t(this);
				return this._handlers.push(n), this.options[e] && n.enable(), this;
			},
			remove: function() {
				if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id) throw Error("Map container is being reused by another instance");
				try {
					delete this._container._leaflet_id, delete this._containerId;
				} catch {
					this._container._leaflet_id = void 0, this._containerId = void 0;
				}
				for (var e in this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), w(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest &&= (fe(this._resizeRequest), null), this._clearHandlers(), this._loaded && this.fire("unload"), this._layers) this._layers[e].remove();
				for (e in this._panes) w(this._panes[e]);
				return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
			},
			createPane: function(e, t) {
				var n = C("div", "leaflet-pane" + (e ? " leaflet-" + e.replace("Pane", "") + "-pane" : ""), t || this._mapPane);
				return e && (this._panes[e] = n), n;
			},
			getCenter: function() {
				return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
			},
			getZoom: function() {
				return this._zoom;
			},
			getBounds: function() {
				var e = this.getPixelBounds();
				return new ve(this.unproject(e.getBottomLeft()), this.unproject(e.getTopRight()));
			},
			getMinZoom: function() {
				return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
			},
			getMaxZoom: function() {
				return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1e400 : this._layersMaxZoom : this.options.maxZoom;
			},
			getBoundsZoom: function(e, t, n) {
				e = ye(e), n = _(n || [0, 0]);
				var r = this.getZoom() || 0, i = this.getMinZoom(), a = this.getMaxZoom(), o = e.getNorthWest(), s = e.getSouthEast(), c = this.getSize().subtract(n), l = _e(this.project(s, r), this.project(o, r)).getSize(), u = x.any3d ? this.options.zoomSnap : 1, d = c.x / l.x, f = c.y / l.y, p = t ? Math.max(d, f) : Math.min(d, f);
				return r = this.getScaleZoom(p, r), u && (r = Math.round(r / (u / 100)) * (u / 100), r = t ? Math.ceil(r / u) * u : Math.floor(r / u) * u), Math.max(i, Math.min(a, r));
			},
			getSize: function() {
				return (!this._size || this._sizeChanged) && (this._size = new g(this._container.clientWidth || 0, this._container.clientHeight || 0), this._sizeChanged = !1), this._size.clone();
			},
			getPixelBounds: function(e, t) {
				var n = this._getTopLeftPoint(e, t);
				return new v(n, n.add(this.getSize()));
			},
			getPixelOrigin: function() {
				return this._checkIfLoaded(), this._pixelOrigin;
			},
			getPixelWorldBounds: function(e) {
				return this.options.crs.getProjectedBounds(e === void 0 ? this.getZoom() : e);
			},
			getPane: function(e) {
				return typeof e == "string" ? this._panes[e] : e;
			},
			getPanes: function() {
				return this._panes;
			},
			getContainer: function() {
				return this._container;
			},
			getZoomScale: function(e, t) {
				var n = this.options.crs;
				return t = t === void 0 ? this._zoom : t, n.scale(e) / n.scale(t);
			},
			getScaleZoom: function(e, t) {
				var n = this.options.crs;
				t = t === void 0 ? this._zoom : t;
				var r = n.zoom(e * n.scale(t));
				return isNaN(r) ? 1e400 : r;
			},
			project: function(e, t) {
				return t = t === void 0 ? this._zoom : t, this.options.crs.latLngToPoint(b(e), t);
			},
			unproject: function(e, t) {
				return t = t === void 0 ? this._zoom : t, this.options.crs.pointToLatLng(_(e), t);
			},
			layerPointToLatLng: function(e) {
				var t = _(e).add(this.getPixelOrigin());
				return this.unproject(t);
			},
			latLngToLayerPoint: function(e) {
				return this.project(b(e))._round()._subtract(this.getPixelOrigin());
			},
			wrapLatLng: function(e) {
				return this.options.crs.wrapLatLng(b(e));
			},
			wrapLatLngBounds: function(e) {
				return this.options.crs.wrapLatLngBounds(ye(e));
			},
			distance: function(e, t) {
				return this.options.crs.distance(b(e), b(t));
			},
			containerPointToLayerPoint: function(e) {
				return _(e).subtract(this._getMapPanePos());
			},
			layerPointToContainerPoint: function(e) {
				return _(e).add(this._getMapPanePos());
			},
			containerPointToLatLng: function(e) {
				var t = this.containerPointToLayerPoint(_(e));
				return this.layerPointToLatLng(t);
			},
			latLngToContainerPoint: function(e) {
				return this.layerPointToContainerPoint(this.latLngToLayerPoint(b(e)));
			},
			mouseEventToContainerPoint: function(e) {
				return bn(e, this._container);
			},
			mouseEventToLayerPoint: function(e) {
				return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(e));
			},
			mouseEventToLatLng: function(e) {
				return this.layerPointToLatLng(this.mouseEventToLayerPoint(e));
			},
			_initContainer: function(e) {
				var t = this._container = It(e);
				if (!t) throw Error("Map container not found.");
				if (t._leaflet_id) throw Error("Map container is already initialized.");
				D(t, "scroll", this._onScroll, this), this._containerId = o(t);
			},
			_initLayout: function() {
				var e = this._container;
				this._fadeAnimated = this.options.fadeAnimation && x.any3d, T(e, "leaflet-container" + (x.touch ? " leaflet-touch" : "") + (x.retina ? " leaflet-retina" : "") + (x.ielt9 ? " leaflet-oldie" : "") + (x.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
				var t = Lt(e, "position");
				t !== "absolute" && t !== "relative" && t !== "fixed" && t !== "sticky" && (e.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
			},
			_initPanes: function() {
				var e = this._panes = {};
				this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), Jt(this._mapPane, new g(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (T(e.markerPane, "leaflet-zoom-hide"), T(e.shadowPane, "leaflet-zoom-hide"));
			},
			_resetView: function(e, t, n) {
				Jt(this._mapPane, new g(0, 0));
				var r = !this._loaded;
				this._loaded = !0, t = this._limitZoom(t), this.fire("viewprereset");
				var i = this._zoom !== t;
				this._moveStart(i, n)._move(e, t)._moveEnd(i), this.fire("viewreset"), r && this.fire("load");
			},
			_moveStart: function(e, t) {
				return e && this.fire("zoomstart"), t || this.fire("movestart"), this;
			},
			_move: function(e, t, n, r) {
				t === void 0 && (t = this._zoom);
				var i = this._zoom !== t;
				return this._zoom = t, this._lastCenter = e, this._pixelOrigin = this._getNewPixelOrigin(e), r ? n && n.pinch && this.fire("zoom", n) : ((i || n && n.pinch) && this.fire("zoom", n), this.fire("move", n)), this;
			},
			_moveEnd: function(e) {
				return e && this.fire("zoomend"), this.fire("moveend");
			},
			_stop: function() {
				return fe(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
			},
			_rawPanBy: function(e) {
				Jt(this._mapPane, this._getMapPanePos().subtract(e));
			},
			_getZoomSpan: function() {
				return this.getMaxZoom() - this.getMinZoom();
			},
			_panInsideMaxBounds: function() {
				this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
			},
			_checkIfLoaded: function() {
				if (!this._loaded) throw Error("Set map center and zoom first.");
			},
			_initEvents: function(e) {
				this._targets = {}, this._targets[o(this._container)] = this;
				var t = e ? O : D;
				t(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && t(window, "resize", this._onResize, this), x.any3d && this.options.transform3DLimit && (e ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
			},
			_onResize: function() {
				fe(this._resizeRequest), this._resizeRequest = de(function() {
					this.invalidateSize({ debounceMoveend: !0 });
				}, this);
			},
			_onScroll: function() {
				this._container.scrollTop = 0, this._container.scrollLeft = 0;
			},
			_onMoveEnd: function() {
				var e = this._getMapPanePos();
				Math.max(Math.abs(e.x), Math.abs(e.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
			},
			_findEventTargets: function(e, t) {
				for (var n = [], r, i = t === "mouseout" || t === "mouseover", a = e.target || e.srcElement, s = !1; a;) {
					if (r = this._targets[o(a)], r && (t === "click" || t === "preclick") && this._draggableMoved(r)) {
						s = !0;
						break;
					}
					if (r && r.listens(t, !0) && (i && !Cn(a, e) || (n.push(r), i)) || a === this._container) break;
					a = a.parentNode;
				}
				return !n.length && !s && !i && this.listens(t, !0) && (n = [this]), n;
			},
			_isClickDisabled: function(e) {
				for (; e && e !== this._container;) {
					if (e._leaflet_disable_click) return !0;
					e = e.parentNode;
				}
			},
			_handleDOMEvent: function(e) {
				var t = e.target || e.srcElement;
				if (!(!this._loaded || t._leaflet_disable_events || e.type === "click" && this._isClickDisabled(t))) {
					var n = e.type;
					n === "mousedown" && an(t), this._fireDOMEvent(e, n);
				}
			},
			_mouseEvents: [
				"click",
				"dblclick",
				"mouseover",
				"mouseout",
				"contextmenu"
			],
			_fireDOMEvent: function(e, t, r) {
				if (e.type === "click") {
					var i = n({}, e);
					i.type = "preclick", this._fireDOMEvent(i, i.type, r);
				}
				var a = this._findEventTargets(e, t);
				if (r) {
					for (var o = [], s = 0; s < r.length; s++) r[s].listens(t, !0) && o.push(r[s]);
					a = o.concat(a);
				}
				if (a.length) {
					t === "contextmenu" && _n(e);
					var c = a[0], l = { originalEvent: e };
					if (e.type !== "keypress" && e.type !== "keydown" && e.type !== "keyup") {
						var u = c.getLatLng && (!c._radius || c._radius <= 10);
						l.containerPoint = u ? this.latLngToContainerPoint(c.getLatLng()) : this.mouseEventToContainerPoint(e), l.layerPoint = this.containerPointToLayerPoint(l.containerPoint), l.latlng = u ? c.getLatLng() : this.layerPointToLatLng(l.layerPoint);
					}
					for (s = 0; s < a.length; s++) if (a[s].fire(t, l, !0), l.originalEvent._stopped || a[s].options.bubblingMouseEvents === !1 && ie(this._mouseEvents, t) !== -1) return;
				}
			},
			_draggableMoved: function(e) {
				return e = e.dragging && e.dragging.enabled() ? e : this, e.dragging && e.dragging.moved() || this.boxZoom && this.boxZoom.moved();
			},
			_clearHandlers: function() {
				for (var e = 0, t = this._handlers.length; e < t; e++) this._handlers[e].disable();
			},
			whenReady: function(e, t) {
				return this._loaded ? e.call(t || this, { target: this }) : this.on("load", e, t), this;
			},
			_getMapPanePos: function() {
				return Yt(this._mapPane) || new g(0, 0);
			},
			_moved: function() {
				var e = this._getMapPanePos();
				return e && !e.equals([0, 0]);
			},
			_getTopLeftPoint: function(e, t) {
				return (e && t !== void 0 ? this._getNewPixelOrigin(e, t) : this.getPixelOrigin()).subtract(this._getMapPanePos());
			},
			_getNewPixelOrigin: function(e, t) {
				var n = this.getSize()._divideBy(2);
				return this.project(e, t)._subtract(n)._add(this._getMapPanePos())._round();
			},
			_latLngToNewLayerPoint: function(e, t, n) {
				var r = this._getNewPixelOrigin(n, t);
				return this.project(e, t)._subtract(r);
			},
			_latLngBoundsToNewLayerBounds: function(e, t, n) {
				var r = this._getNewPixelOrigin(n, t);
				return _e([
					this.project(e.getSouthWest(), t)._subtract(r),
					this.project(e.getNorthWest(), t)._subtract(r),
					this.project(e.getSouthEast(), t)._subtract(r),
					this.project(e.getNorthEast(), t)._subtract(r)
				]);
			},
			_getCenterLayerPoint: function() {
				return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
			},
			_getCenterOffset: function(e) {
				return this.latLngToLayerPoint(e).subtract(this._getCenterLayerPoint());
			},
			_limitCenter: function(e, t, n) {
				if (!n) return e;
				var r = this.project(e, t), i = this.getSize().divideBy(2), a = new v(r.subtract(i), r.add(i)), o = this._getBoundsOffset(a, n, t);
				return Math.abs(o.x) <= 1 && Math.abs(o.y) <= 1 ? e : this.unproject(r.add(o), t);
			},
			_limitOffset: function(e, t) {
				if (!t) return e;
				var n = this.getPixelBounds(), r = new v(n.min.add(e), n.max.add(e));
				return e.add(this._getBoundsOffset(r, t));
			},
			_getBoundsOffset: function(e, t, n) {
				var r = _e(this.project(t.getNorthEast(), n), this.project(t.getSouthWest(), n)), i = r.min.subtract(e.min), a = r.max.subtract(e.max);
				return new g(this._rebound(i.x, -a.x), this._rebound(i.y, -a.y));
			},
			_rebound: function(e, t) {
				return e + t > 0 ? Math.round(e - t) / 2 : Math.max(0, Math.ceil(e)) - Math.max(0, Math.floor(t));
			},
			_limitZoom: function(e) {
				var t = this.getMinZoom(), n = this.getMaxZoom(), r = x.any3d ? this.options.zoomSnap : 1;
				return r && (e = Math.round(e / r) * r), Math.max(t, Math.min(n, e));
			},
			_onPanTransitionStep: function() {
				this.fire("move");
			},
			_onPanTransitionEnd: function() {
				Ht(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
			},
			_tryAnimatedPan: function(e, t) {
				var n = this._getCenterOffset(e)._trunc();
				return (t && t.animate) !== !0 && !this.getSize().contains(n) ? !1 : (this.panBy(n, t), !0);
			},
			_createAnimProxy: function() {
				var e = this._proxy = C("div", "leaflet-proxy leaflet-zoom-animated");
				this._panes.mapPane.appendChild(e), this.on("zoomanim", function(e) {
					var t = Nt, n = this._proxy.style[t];
					E(this._proxy, this.project(e.center, e.zoom), this.getZoomScale(e.zoom, 1)), n === this._proxy.style[t] && this._animatingZoom && this._onZoomTransitionEnd();
				}, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
			},
			_destroyAnimProxy: function() {
				w(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
			},
			_animMoveEnd: function() {
				var e = this.getCenter(), t = this.getZoom();
				E(this._proxy, this.project(e, t), this.getZoomScale(t, 1));
			},
			_catchTransitionEnd: function(e) {
				this._animatingZoom && e.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd();
			},
			_nothingToAnimate: function() {
				return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
			},
			_tryAnimatedZoom: function(e, t, n) {
				if (this._animatingZoom) return !0;
				if (n ||= {}, !this._zoomAnimated || n.animate === !1 || this._nothingToAnimate() || Math.abs(t - this._zoom) > this.options.zoomAnimationThreshold) return !1;
				var r = this.getZoomScale(t), i = this._getCenterOffset(e)._divideBy(1 - 1 / r);
				return n.animate !== !0 && !this.getSize().contains(i) ? !1 : (de(function() {
					this._moveStart(!0, n.noMoveStart || !1)._animateZoom(e, t, !0);
				}, this), !0);
			},
			_animateZoom: function(e, t, n, r) {
				this._mapPane && (n && (this._animatingZoom = !0, this._animateToCenter = e, this._animateToZoom = t, T(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
					center: e,
					zoom: t,
					noUpdate: r
				}), this._tempFireZoomEvent ||= this._zoom !== this._animateToZoom, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(i(this._onZoomTransitionEnd, this), 250));
			},
			_onZoomTransitionEnd: function() {
				this._animatingZoom && (this._mapPane && Ht(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
			}
		}), En = pe.extend({
			options: { position: "topright" },
			initialize: function(e) {
				p(this, e);
			},
			getPosition: function() {
				return this.options.position;
			},
			setPosition: function(e) {
				var t = this._map;
				return t && t.removeControl(this), this.options.position = e, t && t.addControl(this), this;
			},
			getContainer: function() {
				return this._container;
			},
			addTo: function(e) {
				this.remove(), this._map = e;
				var t = this._container = this.onAdd(e), n = this.getPosition(), r = e._controlCorners[n];
				return T(t, "leaflet-control"), n.indexOf("bottom") === -1 ? r.appendChild(t) : r.insertBefore(t, r.firstChild), this._map.on("unload", this.remove, this), this;
			},
			remove: function() {
				return this._map &&= (w(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), null), this;
			},
			_refocusOnMap: function(e) {
				this._map && e && e.screenX > 0 && e.screenY > 0 && this._map.getContainer().focus();
			}
		}), Dn = function(e) {
			return new En(e);
		};
		A.include({
			addControl: function(e) {
				return e.addTo(this), this;
			},
			removeControl: function(e) {
				return e.remove(), this;
			},
			_initControlPos: function() {
				var e = this._controlCorners = {}, t = "leaflet-", n = this._controlContainer = C("div", t + "control-container", this._container);
				function r(r, i) {
					var a = t + r + " " + t + i;
					e[r + i] = C("div", a, n);
				}
				r("top", "left"), r("top", "right"), r("bottom", "left"), r("bottom", "right");
			},
			_clearControlPos: function() {
				for (var e in this._controlCorners) w(this._controlCorners[e]);
				w(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
			}
		});
		var On = En.extend({
			options: {
				collapsed: !0,
				position: "topright",
				autoZIndex: !0,
				hideSingleBase: !1,
				sortLayers: !1,
				sortFunction: function(e, t, n, r) {
					return n < r ? -1 : +(r < n);
				}
			},
			initialize: function(e, t, n) {
				for (var r in p(this, n), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1, e) this._addLayer(e[r], r);
				for (r in t) this._addLayer(t[r], r, !0);
			},
			onAdd: function(e) {
				this._initLayout(), this._update(), this._map = e, e.on("zoomend", this._checkDisabledLayers, this);
				for (var t = 0; t < this._layers.length; t++) this._layers[t].layer.on("add remove", this._onLayerChange, this);
				return this._container;
			},
			addTo: function(e) {
				return En.prototype.addTo.call(this, e), this._expandIfNotCollapsed();
			},
			onRemove: function() {
				this._map.off("zoomend", this._checkDisabledLayers, this);
				for (var e = 0; e < this._layers.length; e++) this._layers[e].layer.off("add remove", this._onLayerChange, this);
			},
			addBaseLayer: function(e, t) {
				return this._addLayer(e, t), this._map ? this._update() : this;
			},
			addOverlay: function(e, t) {
				return this._addLayer(e, t, !0), this._map ? this._update() : this;
			},
			removeLayer: function(e) {
				e.off("add remove", this._onLayerChange, this);
				var t = this._getLayer(o(e));
				return t && this._layers.splice(this._layers.indexOf(t), 1), this._map ? this._update() : this;
			},
			expand: function() {
				T(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
				var e = this._map.getSize().y - (this._container.offsetTop + 50);
				return e < this._section.clientHeight ? (T(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = e + "px") : Ht(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
			},
			collapse: function() {
				return Ht(this._container, "leaflet-control-layers-expanded"), this;
			},
			_initLayout: function() {
				var e = "leaflet-control-layers", t = this._container = C("div", e), n = this.options.collapsed;
				t.setAttribute("aria-haspopup", !0), gn(t), hn(t);
				var r = this._section = C("section", e + "-list");
				n && (this._map.on("click", this.collapse, this), D(t, {
					mouseenter: this._expandSafely,
					mouseleave: this.collapse
				}, this));
				var i = this._layersLink = C("a", e + "-toggle", t);
				i.href = "#", i.title = "Layers", i.setAttribute("role", "button"), D(i, {
					keydown: function(e) {
						e.keyCode === 13 && this._expandSafely();
					},
					click: function(e) {
						_n(e), this._expandSafely();
					}
				}, this), n || this.expand(), this._baseLayersList = C("div", e + "-base", r), this._separator = C("div", e + "-separator", r), this._overlaysList = C("div", e + "-overlays", r), t.appendChild(r);
			},
			_getLayer: function(e) {
				for (var t = 0; t < this._layers.length; t++) if (this._layers[t] && o(this._layers[t].layer) === e) return this._layers[t];
			},
			_addLayer: function(e, t, n) {
				this._map && e.on("add remove", this._onLayerChange, this), this._layers.push({
					layer: e,
					name: t,
					overlay: n
				}), this.options.sortLayers && this._layers.sort(i(function(e, t) {
					return this.options.sortFunction(e.layer, t.layer, e.name, t.name);
				}, this)), this.options.autoZIndex && e.setZIndex && (this._lastZIndex++, e.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
			},
			_update: function() {
				if (!this._container) return this;
				Rt(this._baseLayersList), Rt(this._overlaysList), this._layerControlInputs = [];
				var e, t, n, r, i = 0;
				for (n = 0; n < this._layers.length; n++) r = this._layers[n], this._addItem(r), t ||= r.overlay, e ||= !r.overlay, i += +!r.overlay;
				return this.options.hideSingleBase && (e &&= i > 1, this._baseLayersList.style.display = e ? "" : "none"), this._separator.style.display = t && e ? "" : "none", this;
			},
			_onLayerChange: function(e) {
				this._handlingClick || this._update();
				var t = this._getLayer(o(e.target)), n = t.overlay ? e.type === "add" ? "overlayadd" : "overlayremove" : e.type === "add" ? "baselayerchange" : null;
				n && this._map.fire(n, t);
			},
			_createRadioElement: function(e, t) {
				var n = "<input type=\"radio\" class=\"leaflet-control-layers-selector\" name=\"" + e + "\"" + (t ? " checked=\"checked\"" : "") + "/>", r = document.createElement("div");
				return r.innerHTML = n, r.firstChild;
			},
			_addItem: function(e) {
				var t = document.createElement("label"), n = this._map.hasLayer(e.layer), r;
				e.overlay ? (r = document.createElement("input"), r.type = "checkbox", r.className = "leaflet-control-layers-selector", r.defaultChecked = n) : r = this._createRadioElement("leaflet-base-layers_" + o(this), n), this._layerControlInputs.push(r), r.layerId = o(e.layer), D(r, "click", this._onInputClick, this);
				var i = document.createElement("span");
				i.innerHTML = " " + e.name;
				var a = document.createElement("span");
				return t.appendChild(a), a.appendChild(r), a.appendChild(i), (e.overlay ? this._overlaysList : this._baseLayersList).appendChild(t), this._checkDisabledLayers(), t;
			},
			_onInputClick: function() {
				if (!this._preventClick) {
					var e = this._layerControlInputs, t, n, r = [], i = [];
					this._handlingClick = !0;
					for (var a = e.length - 1; a >= 0; a--) t = e[a], n = this._getLayer(t.layerId).layer, t.checked ? r.push(n) : t.checked || i.push(n);
					for (a = 0; a < i.length; a++) this._map.hasLayer(i[a]) && this._map.removeLayer(i[a]);
					for (a = 0; a < r.length; a++) this._map.hasLayer(r[a]) || this._map.addLayer(r[a]);
					this._handlingClick = !1, this._refocusOnMap();
				}
			},
			_checkDisabledLayers: function() {
				for (var e = this._layerControlInputs, t, n, r = this._map.getZoom(), i = e.length - 1; i >= 0; i--) t = e[i], n = this._getLayer(t.layerId).layer, t.disabled = n.options.minZoom !== void 0 && r < n.options.minZoom || n.options.maxZoom !== void 0 && r > n.options.maxZoom;
			},
			_expandIfNotCollapsed: function() {
				return this._map && !this.options.collapsed && this.expand(), this;
			},
			_expandSafely: function() {
				var e = this._section;
				this._preventClick = !0, D(e, "click", _n), this.expand();
				var t = this;
				setTimeout(function() {
					O(e, "click", _n), t._preventClick = !1;
				});
			}
		}), kn = function(e, t, n) {
			return new On(e, t, n);
		}, An = En.extend({
			options: {
				position: "topleft",
				zoomInText: "<span aria-hidden=\"true\">+</span>",
				zoomInTitle: "Zoom in",
				zoomOutText: "<span aria-hidden=\"true\">&#x2212;</span>",
				zoomOutTitle: "Zoom out"
			},
			onAdd: function(e) {
				var t = "leaflet-control-zoom", n = C("div", t + " leaflet-bar"), r = this.options;
				return this._zoomInButton = this._createButton(r.zoomInText, r.zoomInTitle, t + "-in", n, this._zoomIn), this._zoomOutButton = this._createButton(r.zoomOutText, r.zoomOutTitle, t + "-out", n, this._zoomOut), this._updateDisabled(), e.on("zoomend zoomlevelschange", this._updateDisabled, this), n;
			},
			onRemove: function(e) {
				e.off("zoomend zoomlevelschange", this._updateDisabled, this);
			},
			disable: function() {
				return this._disabled = !0, this._updateDisabled(), this;
			},
			enable: function() {
				return this._disabled = !1, this._updateDisabled(), this;
			},
			_zoomIn: function(e) {
				!this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
			},
			_zoomOut: function(e) {
				!this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
			},
			_createButton: function(e, t, n, r, i) {
				var a = C("a", n, r);
				return a.innerHTML = e, a.href = "#", a.title = t, a.setAttribute("role", "button"), a.setAttribute("aria-label", t), gn(a), D(a, "click", vn), D(a, "click", i, this), D(a, "click", this._refocusOnMap, this), a;
			},
			_updateDisabled: function() {
				var e = this._map, t = "leaflet-disabled";
				Ht(this._zoomInButton, t), Ht(this._zoomOutButton, t), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || e._zoom === e.getMinZoom()) && (T(this._zoomOutButton, t), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || e._zoom === e.getMaxZoom()) && (T(this._zoomInButton, t), this._zoomInButton.setAttribute("aria-disabled", "true"));
			}
		});
		A.mergeOptions({ zoomControl: !0 }), A.addInitHook(function() {
			this.options.zoomControl && (this.zoomControl = new An(), this.addControl(this.zoomControl));
		});
		var jn = function(e) {
			return new An(e);
		}, Mn = En.extend({
			options: {
				position: "bottomleft",
				maxWidth: 100,
				metric: !0,
				imperial: !0
			},
			onAdd: function(e) {
				var t = "leaflet-control-scale", n = C("div", t), r = this.options;
				return this._addScales(r, t + "-line", n), e.on(r.updateWhenIdle ? "moveend" : "move", this._update, this), e.whenReady(this._update, this), n;
			},
			onRemove: function(e) {
				e.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
			},
			_addScales: function(e, t, n) {
				e.metric && (this._mScale = C("div", t, n)), e.imperial && (this._iScale = C("div", t, n));
			},
			_update: function() {
				var e = this._map, t = e.getSize().y / 2, n = e.distance(e.containerPointToLatLng([0, t]), e.containerPointToLatLng([this.options.maxWidth, t]));
				this._updateScales(n);
			},
			_updateScales: function(e) {
				this.options.metric && e && this._updateMetric(e), this.options.imperial && e && this._updateImperial(e);
			},
			_updateMetric: function(e) {
				var t = this._getRoundNum(e), n = t < 1e3 ? t + " m" : t / 1e3 + " km";
				this._updateScale(this._mScale, n, t / e);
			},
			_updateImperial: function(e) {
				var t = e * 3.2808399, n, r, i;
				t > 5280 ? (n = t / 5280, r = this._getRoundNum(n), this._updateScale(this._iScale, r + " mi", r / n)) : (i = this._getRoundNum(t), this._updateScale(this._iScale, i + " ft", i / t));
			},
			_updateScale: function(e, t, n) {
				e.style.width = Math.round(this.options.maxWidth * n) + "px", e.innerHTML = t;
			},
			_getRoundNum: function(e) {
				var t = 10 ** ((Math.floor(e) + "").length - 1), n = e / t;
				return n = n >= 10 ? 10 : n >= 5 ? 5 : n >= 3 ? 3 : n >= 2 ? 2 : 1, t * n;
			}
		}), Nn = function(e) {
			return new Mn(e);
		}, Pn = En.extend({
			options: {
				position: "bottomright",
				prefix: "<a href=\"https://leafletjs.com\" title=\"A JavaScript library for interactive maps\">" + (x.inlineSvg ? "<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"8\" viewBox=\"0 0 12 8\" class=\"leaflet-attribution-flag\"><path fill=\"#4C7BE1\" d=\"M0 0h12v4H0z\"/><path fill=\"#FFD500\" d=\"M0 4h12v3H0z\"/><path fill=\"#E0BC00\" d=\"M0 7h12v1H0z\"/></svg> " : "") + "Leaflet</a>"
			},
			initialize: function(e) {
				p(this, e), this._attributions = {};
			},
			onAdd: function(e) {
				for (var t in e.attributionControl = this, this._container = C("div", "leaflet-control-attribution"), gn(this._container), e._layers) e._layers[t].getAttribution && this.addAttribution(e._layers[t].getAttribution());
				return this._update(), e.on("layeradd", this._addAttribution, this), this._container;
			},
			onRemove: function(e) {
				e.off("layeradd", this._addAttribution, this);
			},
			_addAttribution: function(e) {
				e.layer.getAttribution && (this.addAttribution(e.layer.getAttribution()), e.layer.once("remove", function() {
					this.removeAttribution(e.layer.getAttribution());
				}, this));
			},
			setPrefix: function(e) {
				return this.options.prefix = e, this._update(), this;
			},
			addAttribution: function(e) {
				return e && (this._attributions[e] || (this._attributions[e] = 0), this._attributions[e]++, this._update()), this;
			},
			removeAttribution: function(e) {
				return e && this._attributions[e] && (this._attributions[e]--, this._update()), this;
			},
			_update: function() {
				if (this._map) {
					var e = [];
					for (var t in this._attributions) this._attributions[t] && e.push(t);
					var n = [];
					this.options.prefix && n.push(this.options.prefix), e.length && n.push(e.join(", ")), this._container.innerHTML = n.join(" <span aria-hidden=\"true\">|</span> ");
				}
			}
		});
		A.mergeOptions({ attributionControl: !0 }), A.addInitHook(function() {
			this.options.attributionControl && new Pn().addTo(this);
		}), En.Layers = On, En.Zoom = An, En.Scale = Mn, En.Attribution = Pn, Dn.layers = kn, Dn.zoom = jn, Dn.scale = Nn, Dn.attribution = function(e) {
			return new Pn(e);
		};
		var Fn = pe.extend({
			initialize: function(e) {
				this._map = e;
			},
			enable: function() {
				return this._enabled || (this._enabled = !0, this.addHooks()), this;
			},
			disable: function() {
				return this._enabled && (this._enabled = !1, this.removeHooks()), this;
			},
			enabled: function() {
				return !!this._enabled;
			}
		});
		Fn.addTo = function(e, t) {
			return e.addHandler(t, this), this;
		};
		var In = { Events: h }, Ln = x.touch ? "touchstart mousedown" : "mousedown", Rn = he.extend({
			options: { clickTolerance: 3 },
			initialize: function(e, t, n, r) {
				p(this, r), this._element = e, this._dragStartTarget = t || e, this._preventOutline = n;
			},
			enable: function() {
				this._enabled ||= (D(this._dragStartTarget, Ln, this._onDown, this), !0);
			},
			disable: function() {
				this._enabled && (Rn._dragging === this && this.finishDrag(!0), O(this._dragStartTarget, Ln, this._onDown, this), this._enabled = !1, this._moved = !1);
			},
			_onDown: function(e) {
				if (this._enabled && (this._moved = !1, !Vt(this._element, "leaflet-zoom-anim"))) {
					if (e.touches && e.touches.length !== 1) Rn._dragging === this && this.finishDrag();
					else if (!(Rn._dragging || e.shiftKey || e.which !== 1 && e.button !== 1 && !e.touches) && (Rn._dragging = this, this._preventOutline && an(this._element), en(), Xt(), !this._moving)) {
						this.fire("down");
						var t = e.touches ? e.touches[0] : e, n = sn(this._element);
						this._startPoint = new g(t.clientX, t.clientY), this._startPos = Yt(this._element), this._parentScale = cn(n);
						var r = e.type === "mousedown";
						D(document, r ? "mousemove" : "touchmove", this._onMove, this), D(document, r ? "mouseup" : "touchend touchcancel", this._onUp, this);
					}
				}
			},
			_onMove: function(e) {
				if (this._enabled) {
					if (e.touches && e.touches.length > 1) this._moved = !0;
					else {
						var t = e.touches && e.touches.length === 1 ? e.touches[0] : e, n = new g(t.clientX, t.clientY)._subtract(this._startPoint);
						(n.x || n.y) && (Math.abs(n.x) + Math.abs(n.y) < this.options.clickTolerance || (n.x /= this._parentScale.x, n.y /= this._parentScale.y, _n(e), this._moved || (this.fire("dragstart"), this._moved = !0, T(document.body, "leaflet-dragging"), this._lastTarget = e.target || e.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), T(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(n), this._moving = !0, this._lastEvent = e, this._updatePosition()));
					}
				}
			},
			_updatePosition: function() {
				var e = { originalEvent: this._lastEvent };
				this.fire("predrag", e), Jt(this._element, this._newPos), this.fire("drag", e);
			},
			_onUp: function() {
				this._enabled && this.finishDrag();
			},
			finishDrag: function(e) {
				Ht(document.body, "leaflet-dragging"), this._lastTarget &&= (Ht(this._lastTarget, "leaflet-drag-target"), null), O(document, "mousemove touchmove", this._onMove, this), O(document, "mouseup touchend touchcancel", this._onUp, this), tn(), Zt();
				var t = this._moved && this._moving;
				this._moving = !1, Rn._dragging = !1, t && this.fire("dragend", {
					noInertia: e,
					distance: this._newPos.distanceTo(this._startPos)
				});
			}
		});
		function zn(e, t, n) {
			for (var r, i = [
				1,
				4,
				2,
				8
			], a = 0, o, s, c, l, u = e.length, d, f; a < u; a++) e[a]._code = Qn(e[a], t);
			for (s = 0; s < 4; s++) {
				for (d = i[s], r = [], a = 0, u = e.length, o = u - 1; a < u; o = a++) c = e[a], l = e[o], c._code & d ? l._code & d || (f = Zn(l, c, d, t, n), f._code = Qn(f, t), r.push(f)) : (l._code & d && (f = Zn(l, c, d, t, n), f._code = Qn(f, t), r.push(f)), r.push(c));
				e = r;
			}
			return e;
		}
		function Bn(e, t) {
			var n, r, i, a, o, s, c, l, u;
			if (!e || e.length === 0) throw Error("latlngs not passed");
			tr(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
			var d = b([0, 0]), f = ye(e);
			f.getNorthWest().distanceTo(f.getSouthWest()) * f.getNorthEast().distanceTo(f.getNorthWest()) < 1700 && (d = Vn(e));
			var p = e.length, ee = [];
			for (n = 0; n < p; n++) {
				var te = b(e[n]);
				ee.push(t.project(b([te.lat - d.lat, te.lng - d.lng])));
			}
			for (s = c = l = 0, n = 0, r = p - 1; n < p; r = n++) i = ee[n], a = ee[r], o = i.y * a.x - a.y * i.x, c += (i.x + a.x) * o, l += (i.y + a.y) * o, s += o * 3;
			u = s === 0 ? ee[0] : [c / s, l / s];
			var ne = t.unproject(_(u));
			return b([ne.lat + d.lat, ne.lng + d.lng]);
		}
		function Vn(e) {
			for (var t = 0, n = 0, r = 0, i = 0; i < e.length; i++) {
				var a = b(e[i]);
				t += a.lat, n += a.lng, r++;
			}
			return b([t / r, n / r]);
		}
		var Hn = {
			__proto__: null,
			clipPolygon: zn,
			polygonCenter: Bn,
			centroid: Vn
		};
		function Un(e, t) {
			if (!t || !e.length) return e.slice();
			var n = t * t;
			return e = Jn(e, n), e = Kn(e, n), e;
		}
		function Wn(e, t, n) {
			return Math.sqrt(er(e, t, n, !0));
		}
		function Gn(e, t, n) {
			return er(e, t, n);
		}
		function Kn(e, t) {
			var n = e.length, r = new (typeof Uint8Array < "u" ? Uint8Array : Array)(n);
			r[0] = r[n - 1] = 1, qn(e, r, t, 0, n - 1);
			var i, a = [];
			for (i = 0; i < n; i++) r[i] && a.push(e[i]);
			return a;
		}
		function qn(e, t, n, r, i) {
			for (var a = 0, o, s = r + 1, c; s <= i - 1; s++) c = er(e[s], e[r], e[i], !0), c > a && (o = s, a = c);
			a > n && (t[o] = 1, qn(e, t, n, r, o), qn(e, t, n, o, i));
		}
		function Jn(e, t) {
			for (var n = [e[0]], r = 1, i = 0, a = e.length; r < a; r++) $n(e[r], e[i]) > t && (n.push(e[r]), i = r);
			return i < a - 1 && n.push(e[a - 1]), n;
		}
		var Yn;
		function Xn(e, t, n, r, i) {
			var a = r ? Yn : Qn(e, n), o = Qn(t, n), s, c, l;
			for (Yn = o;;) {
				if (!(a | o)) return [e, t];
				if (a & o) return !1;
				s = a || o, c = Zn(e, t, s, n, i), l = Qn(c, n), s === a ? (e = c, a = l) : (t = c, o = l);
			}
		}
		function Zn(e, t, n, r, i) {
			var a = t.x - e.x, o = t.y - e.y, s = r.min, c = r.max, l, u;
			return n & 8 ? (l = e.x + a * (c.y - e.y) / o, u = c.y) : n & 4 ? (l = e.x + a * (s.y - e.y) / o, u = s.y) : n & 2 ? (l = c.x, u = e.y + o * (c.x - e.x) / a) : n & 1 && (l = s.x, u = e.y + o * (s.x - e.x) / a), new g(l, u, i);
		}
		function Qn(e, t) {
			var n = 0;
			return e.x < t.min.x ? n |= 1 : e.x > t.max.x && (n |= 2), e.y < t.min.y ? n |= 4 : e.y > t.max.y && (n |= 8), n;
		}
		function $n(e, t) {
			var n = t.x - e.x, r = t.y - e.y;
			return n * n + r * r;
		}
		function er(e, t, n, r) {
			var i = t.x, a = t.y, o = n.x - i, s = n.y - a, c = o * o + s * s, l;
			return c > 0 && (l = ((e.x - i) * o + (e.y - a) * s) / c, l > 1 ? (i = n.x, a = n.y) : l > 0 && (i += o * l, a += s * l)), o = e.x - i, s = e.y - a, r ? o * o + s * s : new g(i, a);
		}
		function tr(e) {
			return !re(e[0]) || typeof e[0][0] != "object" && e[0][0] !== void 0;
		}
		function nr(e) {
			return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), tr(e);
		}
		function rr(e, t) {
			var n, r, i, a, o, s, c, l;
			if (!e || e.length === 0) throw Error("latlngs not passed");
			tr(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
			var u = b([0, 0]), d = ye(e);
			d.getNorthWest().distanceTo(d.getSouthWest()) * d.getNorthEast().distanceTo(d.getNorthWest()) < 1700 && (u = Vn(e));
			var f = e.length, p = [];
			for (n = 0; n < f; n++) {
				var ee = b(e[n]);
				p.push(t.project(b([ee.lat - u.lat, ee.lng - u.lng])));
			}
			for (n = 0, r = 0; n < f - 1; n++) r += p[n].distanceTo(p[n + 1]) / 2;
			if (r === 0) l = p[0];
			else for (n = 0, a = 0; n < f - 1; n++) if (o = p[n], s = p[n + 1], i = o.distanceTo(s), a += i, a > r) {
				c = (a - r) / i, l = [s.x - c * (s.x - o.x), s.y - c * (s.y - o.y)];
				break;
			}
			var te = t.unproject(_(l));
			return b([te.lat + u.lat, te.lng + u.lng]);
		}
		var ir = {
			__proto__: null,
			simplify: Un,
			pointToSegmentDistance: Wn,
			closestPointOnSegment: Gn,
			clipSegment: Xn,
			_getEdgeIntersection: Zn,
			_getBitCode: Qn,
			_sqClosestPointOnSegment: er,
			isFlat: tr,
			_flat: nr,
			polylineCenter: rr
		}, ar = {
			project: function(e) {
				return new g(e.lng, e.lat);
			},
			unproject: function(e) {
				return new y(e.y, e.x);
			},
			bounds: new v([-180, -90], [180, 90])
		}, or = {
			R: 6378137,
			R_MINOR: 6356752.314245179,
			bounds: new v([-20037508.34279, -15496570.73972], [20037508.34279, 18764656.23138]),
			project: function(e) {
				var t = Math.PI / 180, n = this.R, r = e.lat * t, i = this.R_MINOR / n, a = Math.sqrt(1 - i * i), o = a * Math.sin(r), s = Math.tan(Math.PI / 4 - r / 2) / ((1 - o) / (1 + o)) ** (a / 2);
				return r = -n * Math.log(Math.max(s, 1e-10)), new g(e.lng * t * n, r);
			},
			unproject: function(e) {
				for (var t = 180 / Math.PI, n = this.R, r = this.R_MINOR / n, i = Math.sqrt(1 - r * r), a = Math.exp(-e.y / n), o = Math.PI / 2 - 2 * Math.atan(a), s = 0, c = .1, l; s < 15 && Math.abs(c) > 1e-7; s++) l = i * Math.sin(o), l = ((1 - l) / (1 + l)) ** (i / 2), c = Math.PI / 2 - 2 * Math.atan(a * l) - o, o += c;
				return new y(o * t, e.x * t / n);
			}
		}, sr = {
			__proto__: null,
			LonLat: ar,
			Mercator: or,
			SphericalMercator: Ce
		}, cr = n({}, xe, {
			code: "EPSG:3395",
			projection: or,
			transformation: function() {
				var e = .5 / (Math.PI * or.R);
				return Te(e, .5, -e, .5);
			}()
		}), lr = n({}, xe, {
			code: "EPSG:4326",
			projection: ar,
			transformation: Te(1 / 180, 1, -1 / 180, .5)
		}), ur = n({}, be, {
			projection: ar,
			transformation: Te(1, 0, -1, 0),
			scale: function(e) {
				return 2 ** e;
			},
			zoom: function(e) {
				return Math.log(e) / Math.LN2;
			},
			distance: function(e, t) {
				var n = t.lng - e.lng, r = t.lat - e.lat;
				return Math.sqrt(n * n + r * r);
			},
			infinite: !0
		});
		be.Earth = xe, be.EPSG3395 = cr, be.EPSG3857 = Ee, be.EPSG900913 = De, be.EPSG4326 = lr, be.Simple = ur;
		var dr = he.extend({
			options: {
				pane: "overlayPane",
				attribution: null,
				bubblingMouseEvents: !0
			},
			addTo: function(e) {
				return e.addLayer(this), this;
			},
			remove: function() {
				return this.removeFrom(this._map || this._mapToAdd);
			},
			removeFrom: function(e) {
				return e && e.removeLayer(this), this;
			},
			getPane: function(e) {
				return this._map.getPane(e ? this.options[e] || e : this.options.pane);
			},
			addInteractiveTarget: function(e) {
				return this._map._targets[o(e)] = this, this;
			},
			removeInteractiveTarget: function(e) {
				return delete this._map._targets[o(e)], this;
			},
			getAttribution: function() {
				return this.options.attribution;
			},
			_layerAdd: function(e) {
				var t = e.target;
				if (t.hasLayer(this)) {
					if (this._map = t, this._zoomAnimated = t._zoomAnimated, this.getEvents) {
						var n = this.getEvents();
						t.on(n, this), this.once("remove", function() {
							t.off(n, this);
						}, this);
					}
					this.onAdd(t), this.fire("add"), t.fire("layeradd", { layer: this });
				}
			}
		});
		A.include({
			addLayer: function(e) {
				if (!e._layerAdd) throw Error("The provided object is not a Layer.");
				var t = o(e);
				return this._layers[t] || (this._layers[t] = e, e._mapToAdd = this, e.beforeAdd && e.beforeAdd(this), this.whenReady(e._layerAdd, e)), this;
			},
			removeLayer: function(e) {
				var t = o(e);
				return this._layers[t] && (this._loaded && e.onRemove(this), delete this._layers[t], this._loaded && (this.fire("layerremove", { layer: e }), e.fire("remove")), e._map = e._mapToAdd = null), this;
			},
			hasLayer: function(e) {
				return o(e) in this._layers;
			},
			eachLayer: function(e, t) {
				for (var n in this._layers) e.call(t, this._layers[n]);
				return this;
			},
			_addLayers: function(e) {
				e = e ? re(e) ? e : [e] : [];
				for (var t = 0, n = e.length; t < n; t++) this.addLayer(e[t]);
			},
			_addZoomLimit: function(e) {
				isNaN(e.options.maxZoom) && isNaN(e.options.minZoom) || (this._zoomBoundLayers[o(e)] = e, this._updateZoomLevels());
			},
			_removeZoomLimit: function(e) {
				var t = o(e);
				this._zoomBoundLayers[t] && (delete this._zoomBoundLayers[t], this._updateZoomLevels());
			},
			_updateZoomLevels: function() {
				var e = 1e400, t = -1e400, n = this._getZoomSpan();
				for (var r in this._zoomBoundLayers) {
					var i = this._zoomBoundLayers[r].options;
					e = i.minZoom === void 0 ? e : Math.min(e, i.minZoom), t = i.maxZoom === void 0 ? t : Math.max(t, i.maxZoom);
				}
				this._layersMaxZoom = t === -1e400 ? void 0 : t, this._layersMinZoom = e === 1e400 ? void 0 : e, n !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
			}
		});
		var fr = dr.extend({
			initialize: function(e, t) {
				p(this, t), this._layers = {};
				var n, r;
				if (e) for (n = 0, r = e.length; n < r; n++) this.addLayer(e[n]);
			},
			addLayer: function(e) {
				var t = this.getLayerId(e);
				return this._layers[t] = e, this._map && this._map.addLayer(e), this;
			},
			removeLayer: function(e) {
				var t = e in this._layers ? e : this.getLayerId(e);
				return this._map && this._layers[t] && this._map.removeLayer(this._layers[t]), delete this._layers[t], this;
			},
			hasLayer: function(e) {
				return (typeof e == "number" ? e : this.getLayerId(e)) in this._layers;
			},
			clearLayers: function() {
				return this.eachLayer(this.removeLayer, this);
			},
			invoke: function(e) {
				var t = Array.prototype.slice.call(arguments, 1), n, r;
				for (n in this._layers) r = this._layers[n], r[e] && r[e].apply(r, t);
				return this;
			},
			onAdd: function(e) {
				this.eachLayer(e.addLayer, e);
			},
			onRemove: function(e) {
				this.eachLayer(e.removeLayer, e);
			},
			eachLayer: function(e, t) {
				for (var n in this._layers) e.call(t, this._layers[n]);
				return this;
			},
			getLayer: function(e) {
				return this._layers[e];
			},
			getLayers: function() {
				var e = [];
				return this.eachLayer(e.push, e), e;
			},
			setZIndex: function(e) {
				return this.invoke("setZIndex", e);
			},
			getLayerId: function(e) {
				return o(e);
			}
		}), pr = function(e, t) {
			return new fr(e, t);
		}, mr = fr.extend({
			addLayer: function(e) {
				return this.hasLayer(e) ? this : (e.addEventParent(this), fr.prototype.addLayer.call(this, e), this.fire("layeradd", { layer: e }));
			},
			removeLayer: function(e) {
				return this.hasLayer(e) ? (e in this._layers && (e = this._layers[e]), e.removeEventParent(this), fr.prototype.removeLayer.call(this, e), this.fire("layerremove", { layer: e })) : this;
			},
			setStyle: function(e) {
				return this.invoke("setStyle", e);
			},
			bringToFront: function() {
				return this.invoke("bringToFront");
			},
			bringToBack: function() {
				return this.invoke("bringToBack");
			},
			getBounds: function() {
				var e = new ve();
				for (var t in this._layers) {
					var n = this._layers[t];
					e.extend(n.getBounds ? n.getBounds() : n.getLatLng());
				}
				return e;
			}
		}), hr = function(e, t) {
			return new mr(e, t);
		}, gr = pe.extend({
			options: {
				popupAnchor: [0, 0],
				tooltipAnchor: [0, 0],
				crossOrigin: !1
			},
			initialize: function(e) {
				p(this, e);
			},
			createIcon: function(e) {
				return this._createIcon("icon", e);
			},
			createShadow: function(e) {
				return this._createIcon("shadow", e);
			},
			_createIcon: function(e, t) {
				var n = this._getIconUrl(e);
				if (!n) {
					if (e === "icon") throw Error("iconUrl not set in Icon options (see the docs).");
					return null;
				}
				var r = this._createImg(n, t && t.tagName === "IMG" ? t : null);
				return this._setIconStyles(r, e), (this.options.crossOrigin || this.options.crossOrigin === "") && (r.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), r;
			},
			_setIconStyles: function(e, t) {
				var n = this.options, r = n[t + "Size"];
				typeof r == "number" && (r = [r, r]);
				var i = _(r), a = _(t === "shadow" && n.shadowAnchor || n.iconAnchor || i && i.divideBy(2, !0));
				e.className = "leaflet-marker-" + t + " " + (n.className || ""), a && (e.style.marginLeft = -a.x + "px", e.style.marginTop = -a.y + "px"), i && (e.style.width = i.x + "px", e.style.height = i.y + "px");
			},
			_createImg: function(e, t) {
				return t ||= document.createElement("img"), t.src = e, t;
			},
			_getIconUrl: function(e) {
				return x.retina && this.options[e + "RetinaUrl"] || this.options[e + "Url"];
			}
		}), _r = gr.extend({
			options: {
				iconUrl: "marker-icon.png",
				iconRetinaUrl: "marker-icon-2x.png",
				shadowUrl: "marker-shadow.png",
				iconSize: [25, 41],
				iconAnchor: [12, 41],
				popupAnchor: [1, -34],
				tooltipAnchor: [16, -28],
				shadowSize: [41, 41]
			},
			_getIconUrl: function(e) {
				return typeof _r.imagePath != "string" && (_r.imagePath = this._detectIconPath()), (this.options.imagePath || _r.imagePath) + gr.prototype._getIconUrl.call(this, e);
			},
			_stripUrl: function(e) {
				var t = function(e, t, n) {
					var r = t.exec(e);
					return r && r[n];
				};
				return e = t(e, /^url\((['"])?(.+)\1\)$/, 2), e && t(e, /^(.*)marker-icon\.png$/, 1);
			},
			_detectIconPath: function() {
				var e = C("div", "leaflet-default-icon-path", document.body), t = Lt(e, "background-image") || Lt(e, "backgroundImage");
				if (document.body.removeChild(e), t = this._stripUrl(t), t) return t;
				var n = document.querySelector("link[href$=\"leaflet.css\"]");
				return n ? n.href.substring(0, n.href.length - 11 - 1) : "";
			}
		}), vr = Fn.extend({
			initialize: function(e) {
				this._marker = e;
			},
			addHooks: function() {
				var e = this._marker._icon;
				this._draggable ||= new Rn(e, e, !0), this._draggable.on({
					dragstart: this._onDragStart,
					predrag: this._onPreDrag,
					drag: this._onDrag,
					dragend: this._onDragEnd
				}, this).enable(), T(e, "leaflet-marker-draggable");
			},
			removeHooks: function() {
				this._draggable.off({
					dragstart: this._onDragStart,
					predrag: this._onPreDrag,
					drag: this._onDrag,
					dragend: this._onDragEnd
				}, this).disable(), this._marker._icon && Ht(this._marker._icon, "leaflet-marker-draggable");
			},
			moved: function() {
				return this._draggable && this._draggable._moved;
			},
			_adjustPan: function(e) {
				var t = this._marker, n = t._map, r = this._marker.options.autoPanSpeed, i = this._marker.options.autoPanPadding, a = Yt(t._icon), o = n.getPixelBounds(), s = n.getPixelOrigin(), c = _e(o.min._subtract(s).add(i), o.max._subtract(s).subtract(i));
				if (!c.contains(a)) {
					var l = _((Math.max(c.max.x, a.x) - c.max.x) / (o.max.x - c.max.x) - (Math.min(c.min.x, a.x) - c.min.x) / (o.min.x - c.min.x), (Math.max(c.max.y, a.y) - c.max.y) / (o.max.y - c.max.y) - (Math.min(c.min.y, a.y) - c.min.y) / (o.min.y - c.min.y)).multiplyBy(r);
					n.panBy(l, { animate: !1 }), this._draggable._newPos._add(l), this._draggable._startPos._add(l), Jt(t._icon, this._draggable._newPos), this._onDrag(e), this._panRequest = de(this._adjustPan.bind(this, e));
				}
			},
			_onDragStart: function() {
				this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
			},
			_onPreDrag: function(e) {
				this._marker.options.autoPan && (fe(this._panRequest), this._panRequest = de(this._adjustPan.bind(this, e)));
			},
			_onDrag: function(e) {
				var t = this._marker, n = t._shadow, r = Yt(t._icon), i = t._map.layerPointToLatLng(r);
				n && Jt(n, r), t._latlng = i, e.latlng = i, e.oldLatLng = this._oldLatLng, t.fire("move", e).fire("drag", e);
			},
			_onDragEnd: function(e) {
				fe(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", e);
			}
		}), yr = dr.extend({
			options: {
				icon: new _r(),
				interactive: !0,
				keyboard: !0,
				title: "",
				alt: "Marker",
				zIndexOffset: 0,
				opacity: 1,
				riseOnHover: !1,
				riseOffset: 250,
				pane: "markerPane",
				shadowPane: "shadowPane",
				bubblingMouseEvents: !1,
				autoPanOnFocus: !0,
				draggable: !1,
				autoPan: !1,
				autoPanPadding: [50, 50],
				autoPanSpeed: 10
			},
			initialize: function(e, t) {
				p(this, t), this._latlng = b(e);
			},
			onAdd: function(e) {
				this._zoomAnimated = this._zoomAnimated && e.options.markerZoomAnimation, this._zoomAnimated && e.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
			},
			onRemove: function(e) {
				this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && e.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
			},
			getEvents: function() {
				return {
					zoom: this.update,
					viewreset: this.update
				};
			},
			getLatLng: function() {
				return this._latlng;
			},
			setLatLng: function(e) {
				var t = this._latlng;
				return this._latlng = b(e), this.update(), this.fire("move", {
					oldLatLng: t,
					latlng: this._latlng
				});
			},
			setZIndexOffset: function(e) {
				return this.options.zIndexOffset = e, this.update();
			},
			getIcon: function() {
				return this.options.icon;
			},
			setIcon: function(e) {
				return this.options.icon = e, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
			},
			getElement: function() {
				return this._icon;
			},
			update: function() {
				if (this._icon && this._map) {
					var e = this._map.latLngToLayerPoint(this._latlng).round();
					this._setPos(e);
				}
				return this;
			},
			_initIcon: function() {
				var e = this.options, t = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), n = e.icon.createIcon(this._icon), r = !1;
				n !== this._icon && (this._icon && this._removeIcon(), r = !0, e.title && (n.title = e.title), n.tagName === "IMG" && (n.alt = e.alt || "")), T(n, t), e.keyboard && (n.tabIndex = "0", n.setAttribute("role", "button")), this._icon = n, e.riseOnHover && this.on({
					mouseover: this._bringToFront,
					mouseout: this._resetZIndex
				}), this.options.autoPanOnFocus && D(n, "focus", this._panOnFocus, this);
				var i = e.icon.createShadow(this._shadow), a = !1;
				i !== this._shadow && (this._removeShadow(), a = !0), i && (T(i, t), i.alt = ""), this._shadow = i, e.opacity < 1 && this._updateOpacity(), r && this.getPane().appendChild(this._icon), this._initInteraction(), i && a && this.getPane(e.shadowPane).appendChild(this._shadow);
			},
			_removeIcon: function() {
				this.options.riseOnHover && this.off({
					mouseover: this._bringToFront,
					mouseout: this._resetZIndex
				}), this.options.autoPanOnFocus && O(this._icon, "focus", this._panOnFocus, this), w(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
			},
			_removeShadow: function() {
				this._shadow && w(this._shadow), this._shadow = null;
			},
			_setPos: function(e) {
				this._icon && Jt(this._icon, e), this._shadow && Jt(this._shadow, e), this._zIndex = e.y + this.options.zIndexOffset, this._resetZIndex();
			},
			_updateZIndex: function(e) {
				this._icon && (this._icon.style.zIndex = this._zIndex + e);
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center).round();
				this._setPos(t);
			},
			_initInteraction: function() {
				if (this.options.interactive && (T(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), vr)) {
					var e = this.options.draggable;
					this.dragging && (e = this.dragging.enabled(), this.dragging.disable()), this.dragging = new vr(this), e && this.dragging.enable();
				}
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._map && this._updateOpacity(), this;
			},
			_updateOpacity: function() {
				var e = this.options.opacity;
				this._icon && Gt(this._icon, e), this._shadow && Gt(this._shadow, e);
			},
			_bringToFront: function() {
				this._updateZIndex(this.options.riseOffset);
			},
			_resetZIndex: function() {
				this._updateZIndex(0);
			},
			_panOnFocus: function() {
				var e = this._map;
				if (e) {
					var t = this.options.icon.options, n = t.iconSize ? _(t.iconSize) : _(0, 0), r = t.iconAnchor ? _(t.iconAnchor) : _(0, 0);
					e.panInside(this._latlng, {
						paddingTopLeft: r,
						paddingBottomRight: n.subtract(r)
					});
				}
			},
			_getPopupAnchor: function() {
				return this.options.icon.options.popupAnchor;
			},
			_getTooltipAnchor: function() {
				return this.options.icon.options.tooltipAnchor;
			}
		}), br = dr.extend({
			options: {
				stroke: !0,
				color: "#3388ff",
				weight: 3,
				opacity: 1,
				lineCap: "round",
				lineJoin: "round",
				dashArray: null,
				dashOffset: null,
				fill: !1,
				fillColor: null,
				fillOpacity: .2,
				fillRule: "evenodd",
				interactive: !0,
				bubblingMouseEvents: !0
			},
			beforeAdd: function(e) {
				this._renderer = e.getRenderer(this);
			},
			onAdd: function() {
				this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
			},
			onRemove: function() {
				this._renderer._removePath(this);
			},
			redraw: function() {
				return this._map && this._renderer._updatePath(this), this;
			},
			setStyle: function(e) {
				return p(this, e), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && e && Object.prototype.hasOwnProperty.call(e, "weight") && this._updateBounds()), this;
			},
			bringToFront: function() {
				return this._renderer && this._renderer._bringToFront(this), this;
			},
			bringToBack: function() {
				return this._renderer && this._renderer._bringToBack(this), this;
			},
			getElement: function() {
				return this._path;
			},
			_reset: function() {
				this._project(), this._update();
			},
			_clickTolerance: function() {
				return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
			}
		}), xr = br.extend({
			options: {
				fill: !0,
				radius: 10
			},
			initialize: function(e, t) {
				p(this, t), this._latlng = b(e), this._radius = this.options.radius;
			},
			setLatLng: function(e) {
				var t = this._latlng;
				return this._latlng = b(e), this.redraw(), this.fire("move", {
					oldLatLng: t,
					latlng: this._latlng
				});
			},
			getLatLng: function() {
				return this._latlng;
			},
			setRadius: function(e) {
				return this.options.radius = this._radius = e, this.redraw();
			},
			getRadius: function() {
				return this._radius;
			},
			setStyle: function(e) {
				var t = e && e.radius || this._radius;
				return br.prototype.setStyle.call(this, e), this.setRadius(t), this;
			},
			_project: function() {
				this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
			},
			_updateBounds: function() {
				var e = this._radius, t = this._radiusY || e, n = this._clickTolerance(), r = [e + n, t + n];
				this._pxBounds = new v(this._point.subtract(r), this._point.add(r));
			},
			_update: function() {
				this._map && this._updatePath();
			},
			_updatePath: function() {
				this._renderer._updateCircle(this);
			},
			_empty: function() {
				return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
			},
			_containsPoint: function(e) {
				return e.distanceTo(this._point) <= this._radius + this._clickTolerance();
			}
		}), Sr = xr.extend({
			initialize: function(e, t, r) {
				if (typeof t == "number" && (t = n({}, r, { radius: t })), p(this, t), this._latlng = b(e), isNaN(this.options.radius)) throw Error("Circle radius cannot be NaN");
				this._mRadius = this.options.radius;
			},
			setRadius: function(e) {
				return this._mRadius = e, this.redraw();
			},
			getRadius: function() {
				return this._mRadius;
			},
			getBounds: function() {
				var e = [this._radius, this._radiusY || this._radius];
				return new ve(this._map.layerPointToLatLng(this._point.subtract(e)), this._map.layerPointToLatLng(this._point.add(e)));
			},
			setStyle: br.prototype.setStyle,
			_project: function() {
				var e = this._latlng.lng, t = this._latlng.lat, n = this._map, r = n.options.crs;
				if (r.distance === xe.distance) {
					var i = Math.PI / 180, a = this._mRadius / xe.R / i, o = n.project([t + a, e]), s = n.project([t - a, e]), c = o.add(s).divideBy(2), l = n.unproject(c).lat, u = Math.acos((Math.cos(a * i) - Math.sin(t * i) * Math.sin(l * i)) / (Math.cos(t * i) * Math.cos(l * i))) / i;
					(isNaN(u) || u === 0) && (u = a / Math.cos(Math.PI / 180 * t)), this._point = c.subtract(n.getPixelOrigin()), this._radius = isNaN(u) ? 0 : c.x - n.project([l, e - u]).x, this._radiusY = c.y - o.y;
				} else {
					var d = r.unproject(r.project(this._latlng).subtract([this._mRadius, 0]));
					this._point = n.latLngToLayerPoint(this._latlng), this._radius = this._point.x - n.latLngToLayerPoint(d).x;
				}
				this._updateBounds();
			}
		}), Cr = br.extend({
			options: {
				smoothFactor: 1,
				noClip: !1
			},
			initialize: function(e, t) {
				p(this, t), this._setLatLngs(e);
			},
			getLatLngs: function() {
				return this._latlngs;
			},
			setLatLngs: function(e) {
				return this._setLatLngs(e), this.redraw();
			},
			isEmpty: function() {
				return !this._latlngs.length;
			},
			closestLayerPoint: function(e) {
				for (var t = 1e400, n = null, r = er, i, a, o = 0, s = this._parts.length; o < s; o++) for (var c = this._parts[o], l = 1, u = c.length; l < u; l++) {
					i = c[l - 1], a = c[l];
					var d = r(e, i, a, !0);
					d < t && (t = d, n = r(e, i, a));
				}
				return n && (n.distance = Math.sqrt(t)), n;
			},
			getCenter: function() {
				if (!this._map) throw Error("Must add layer to map before using getCenter()");
				return rr(this._defaultShape(), this._map.options.crs);
			},
			getBounds: function() {
				return this._bounds;
			},
			addLatLng: function(e, t) {
				return t ||= this._defaultShape(), e = b(e), t.push(e), this._bounds.extend(e), this.redraw();
			},
			_setLatLngs: function(e) {
				this._bounds = new ve(), this._latlngs = this._convertLatLngs(e);
			},
			_defaultShape: function() {
				return tr(this._latlngs) ? this._latlngs : this._latlngs[0];
			},
			_convertLatLngs: function(e) {
				for (var t = [], n = tr(e), r = 0, i = e.length; r < i; r++) n ? (t[r] = b(e[r]), this._bounds.extend(t[r])) : t[r] = this._convertLatLngs(e[r]);
				return t;
			},
			_project: function() {
				var e = new v();
				this._rings = [], this._projectLatlngs(this._latlngs, this._rings, e), this._bounds.isValid() && e.isValid() && (this._rawPxBounds = e, this._updateBounds());
			},
			_updateBounds: function() {
				var e = this._clickTolerance(), t = new g(e, e);
				this._rawPxBounds && (this._pxBounds = new v([this._rawPxBounds.min.subtract(t), this._rawPxBounds.max.add(t)]));
			},
			_projectLatlngs: function(e, t, n) {
				var r = e[0] instanceof y, i = e.length, a, o;
				if (r) {
					for (o = [], a = 0; a < i; a++) o[a] = this._map.latLngToLayerPoint(e[a]), n.extend(o[a]);
					t.push(o);
				} else for (a = 0; a < i; a++) this._projectLatlngs(e[a], t, n);
			},
			_clipPoints: function() {
				var e = this._renderer._bounds;
				if (this._parts = [], this._pxBounds && this._pxBounds.intersects(e)) {
					if (this.options.noClip) this._parts = this._rings;
					else for (var t = this._parts, n = 0, r, i = 0, a = this._rings.length, o, s, c; n < a; n++) for (c = this._rings[n], r = 0, o = c.length; r < o - 1; r++) s = Xn(c[r], c[r + 1], e, r, !0), s && (t[i] = t[i] || [], t[i].push(s[0]), (s[1] !== c[r + 1] || r === o - 2) && (t[i].push(s[1]), i++));
				}
			},
			_simplifyPoints: function() {
				for (var e = this._parts, t = this.options.smoothFactor, n = 0, r = e.length; n < r; n++) e[n] = Un(e[n], t);
			},
			_update: function() {
				this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
			},
			_updatePath: function() {
				this._renderer._updatePoly(this);
			},
			_containsPoint: function(e, t) {
				var n, r, i, a, o, s, c = this._clickTolerance();
				if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
				for (n = 0, a = this._parts.length; n < a; n++) for (s = this._parts[n], r = 0, o = s.length, i = o - 1; r < o; i = r++) if ((t || r !== 0) && Wn(e, s[i], s[r]) <= c) return !0;
				return !1;
			}
		});
		Cr._flat = nr;
		var wr = Cr.extend({
			options: { fill: !0 },
			isEmpty: function() {
				return !this._latlngs.length || !this._latlngs[0].length;
			},
			getCenter: function() {
				if (!this._map) throw Error("Must add layer to map before using getCenter()");
				return Bn(this._defaultShape(), this._map.options.crs);
			},
			_convertLatLngs: function(e) {
				var t = Cr.prototype._convertLatLngs.call(this, e), n = t.length;
				return n >= 2 && t[0] instanceof y && t[0].equals(t[n - 1]) && t.pop(), t;
			},
			_setLatLngs: function(e) {
				Cr.prototype._setLatLngs.call(this, e), tr(this._latlngs) && (this._latlngs = [this._latlngs]);
			},
			_defaultShape: function() {
				return tr(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
			},
			_clipPoints: function() {
				var e = this._renderer._bounds, t = this.options.weight, n = new g(t, t);
				if (e = new v(e.min.subtract(n), e.max.add(n)), this._parts = [], this._pxBounds && this._pxBounds.intersects(e)) {
					if (this.options.noClip) this._parts = this._rings;
					else for (var r = 0, i = this._rings.length, a; r < i; r++) a = zn(this._rings[r], e, !0), a.length && this._parts.push(a);
				}
			},
			_updatePath: function() {
				this._renderer._updatePoly(this, !0);
			},
			_containsPoint: function(e) {
				var t = !1, n, r, i, a, o, s, c, l;
				if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
				for (a = 0, c = this._parts.length; a < c; a++) for (n = this._parts[a], o = 0, l = n.length, s = l - 1; o < l; s = o++) r = n[o], i = n[s], r.y > e.y != i.y > e.y && e.x < (i.x - r.x) * (e.y - r.y) / (i.y - r.y) + r.x && (t = !t);
				return t || Cr.prototype._containsPoint.call(this, e, !0);
			}
		}), Tr = mr.extend({
			initialize: function(e, t) {
				p(this, t), this._layers = {}, e && this.addData(e);
			},
			addData: function(e) {
				var t = re(e) ? e : e.features, n, r, i;
				if (t) {
					for (n = 0, r = t.length; n < r; n++) i = t[n], (i.geometries || i.geometry || i.features || i.coordinates) && this.addData(i);
					return this;
				}
				var a = this.options;
				if (a.filter && !a.filter(e)) return this;
				var o = Er(e, a);
				return o ? (o.feature = Nr(e), o.defaultOptions = o.options, this.resetStyle(o), a.onEachFeature && a.onEachFeature(e, o), this.addLayer(o)) : this;
			},
			resetStyle: function(e) {
				return e === void 0 ? this.eachLayer(this.resetStyle, this) : (e.options = n({}, e.defaultOptions), this._setLayerStyle(e, this.options.style), this);
			},
			setStyle: function(e) {
				return this.eachLayer(function(t) {
					this._setLayerStyle(t, e);
				}, this);
			},
			_setLayerStyle: function(e, t) {
				e.setStyle && (typeof t == "function" && (t = t(e.feature)), e.setStyle(t));
			}
		});
		function Er(e, t) {
			var n = e.type === "Feature" ? e.geometry : e, r = n ? n.coordinates : null, i = [], a = t && t.pointToLayer, o = t && t.coordsToLatLng || Or, s, c, l, u;
			if (!r && !n) return null;
			switch (n.type) {
				case "Point": return s = o(r), Dr(a, e, s, t);
				case "MultiPoint":
					for (l = 0, u = r.length; l < u; l++) s = o(r[l]), i.push(Dr(a, e, s, t));
					return new mr(i);
				case "LineString":
				case "MultiLineString": return c = kr(r, n.type === "LineString" ? 0 : 1, o), new Cr(c, t);
				case "Polygon":
				case "MultiPolygon": return c = kr(r, n.type === "Polygon" ? 1 : 2, o), new wr(c, t);
				case "GeometryCollection":
					for (l = 0, u = n.geometries.length; l < u; l++) {
						var d = Er({
							geometry: n.geometries[l],
							type: "Feature",
							properties: e.properties
						}, t);
						d && i.push(d);
					}
					return new mr(i);
				case "FeatureCollection":
					for (l = 0, u = n.features.length; l < u; l++) {
						var f = Er(n.features[l], t);
						f && i.push(f);
					}
					return new mr(i);
				default: throw Error("Invalid GeoJSON object.");
			}
		}
		function Dr(e, t, n, r) {
			return e ? e(t, n) : new yr(n, r && r.markersInheritOptions && r);
		}
		function Or(e) {
			return new y(e[1], e[0], e[2]);
		}
		function kr(e, t, n) {
			for (var r = [], i = 0, a = e.length, o; i < a; i++) o = t ? kr(e[i], t - 1, n) : (n || Or)(e[i]), r.push(o);
			return r;
		}
		function Ar(e, t) {
			return e = b(e), e.alt === void 0 ? [u(e.lng, t), u(e.lat, t)] : [
				u(e.lng, t),
				u(e.lat, t),
				u(e.alt, t)
			];
		}
		function jr(e, t, n, r) {
			for (var i = [], a = 0, o = e.length; a < o; a++) i.push(t ? jr(e[a], tr(e[a]) ? 0 : t - 1, n, r) : Ar(e[a], r));
			return !t && n && i.length > 0 && i.push(i[0].slice()), i;
		}
		function Mr(e, t) {
			return e.feature ? n({}, e.feature, { geometry: t }) : Nr(t);
		}
		function Nr(e) {
			return e.type === "Feature" || e.type === "FeatureCollection" ? e : {
				type: "Feature",
				properties: {},
				geometry: e
			};
		}
		var Pr = { toGeoJSON: function(e) {
			return Mr(this, {
				type: "Point",
				coordinates: Ar(this.getLatLng(), e)
			});
		} };
		yr.include(Pr), Sr.include(Pr), xr.include(Pr), Cr.include({ toGeoJSON: function(e) {
			var t = !tr(this._latlngs), n = jr(this._latlngs, +!!t, !1, e);
			return Mr(this, {
				type: (t ? "Multi" : "") + "LineString",
				coordinates: n
			});
		} }), wr.include({ toGeoJSON: function(e) {
			var t = !tr(this._latlngs), n = t && !tr(this._latlngs[0]), r = jr(this._latlngs, n ? 2 : +!!t, !0, e);
			return t || (r = [r]), Mr(this, {
				type: (n ? "Multi" : "") + "Polygon",
				coordinates: r
			});
		} }), fr.include({
			toMultiPoint: function(e) {
				var t = [];
				return this.eachLayer(function(n) {
					t.push(n.toGeoJSON(e).geometry.coordinates);
				}), Mr(this, {
					type: "MultiPoint",
					coordinates: t
				});
			},
			toGeoJSON: function(e) {
				var t = this.feature && this.feature.geometry && this.feature.geometry.type;
				if (t === "MultiPoint") return this.toMultiPoint(e);
				var n = t === "GeometryCollection", r = [];
				return this.eachLayer(function(t) {
					if (t.toGeoJSON) {
						var i = t.toGeoJSON(e);
						if (n) r.push(i.geometry);
						else {
							var a = Nr(i);
							a.type === "FeatureCollection" ? r.push.apply(r, a.features) : r.push(a);
						}
					}
				}), n ? Mr(this, {
					geometries: r,
					type: "GeometryCollection"
				}) : {
					type: "FeatureCollection",
					features: r
				};
			}
		});
		function Fr(e, t) {
			return new Tr(e, t);
		}
		var Ir = Fr, Lr = dr.extend({
			options: {
				opacity: 1,
				alt: "",
				interactive: !1,
				crossOrigin: !1,
				errorOverlayUrl: "",
				zIndex: 1,
				className: ""
			},
			initialize: function(e, t, n) {
				this._url = e, this._bounds = ye(t), p(this, n);
			},
			onAdd: function() {
				this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (T(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
			},
			onRemove: function() {
				w(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._image && this._updateOpacity(), this;
			},
			setStyle: function(e) {
				return e.opacity && this.setOpacity(e.opacity), this;
			},
			bringToFront: function() {
				return this._map && zt(this._image), this;
			},
			bringToBack: function() {
				return this._map && Bt(this._image), this;
			},
			setUrl: function(e) {
				return this._url = e, this._image && (this._image.src = e), this;
			},
			setBounds: function(e) {
				return this._bounds = ye(e), this._map && this._reset(), this;
			},
			getEvents: function() {
				var e = {
					zoom: this._reset,
					viewreset: this._reset
				};
				return this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			setZIndex: function(e) {
				return this.options.zIndex = e, this._updateZIndex(), this;
			},
			getBounds: function() {
				return this._bounds;
			},
			getElement: function() {
				return this._image;
			},
			_initImage: function() {
				var e = this._url.tagName === "IMG", t = this._image = e ? this._url : C("img");
				T(t, "leaflet-image-layer"), this._zoomAnimated && T(t, "leaflet-zoom-animated"), this.options.className && T(t, this.options.className), t.onselectstart = l, t.onmousemove = l, t.onload = i(this.fire, this, "load"), t.onerror = i(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (t.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), e ? this._url = t.src : (t.src = this._url, t.alt = this.options.alt);
			},
			_animateZoom: function(e) {
				var t = this._map.getZoomScale(e.zoom), n = this._map._latLngBoundsToNewLayerBounds(this._bounds, e.zoom, e.center).min;
				E(this._image, n, t);
			},
			_reset: function() {
				var e = this._image, t = new v(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast())), n = t.getSize();
				Jt(e, t.min), e.style.width = n.x + "px", e.style.height = n.y + "px";
			},
			_updateOpacity: function() {
				Gt(this._image, this.options.opacity);
			},
			_updateZIndex: function() {
				this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
			},
			_overlayOnError: function() {
				this.fire("error");
				var e = this.options.errorOverlayUrl;
				e && this._url !== e && (this._url = e, this._image.src = e);
			},
			getCenter: function() {
				return this._bounds.getCenter();
			}
		}), Rr = function(e, t, n) {
			return new Lr(e, t, n);
		}, zr = Lr.extend({
			options: {
				autoplay: !0,
				loop: !0,
				keepAspectRatio: !0,
				muted: !1,
				playsInline: !0
			},
			_initImage: function() {
				var e = this._url.tagName === "VIDEO", t = this._image = e ? this._url : C("video");
				if (T(t, "leaflet-image-layer"), this._zoomAnimated && T(t, "leaflet-zoom-animated"), this.options.className && T(t, this.options.className), t.onselectstart = l, t.onmousemove = l, t.onloadeddata = i(this.fire, this, "load"), e) {
					for (var n = t.getElementsByTagName("source"), r = [], a = 0; a < n.length; a++) r.push(n[a].src);
					this._url = n.length > 0 ? r : [t.src];
				} else {
					re(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(t.style, "objectFit") && (t.style.objectFit = "fill"), t.autoplay = !!this.options.autoplay, t.loop = !!this.options.loop, t.muted = !!this.options.muted, t.playsInline = !!this.options.playsInline;
					for (var o = 0; o < this._url.length; o++) {
						var s = C("source");
						s.src = this._url[o], t.appendChild(s);
					}
				}
			}
		}), Br = Lr.extend({ _initImage: function() {
			var e = this._image = this._url;
			T(e, "leaflet-image-layer"), this._zoomAnimated && T(e, "leaflet-zoom-animated"), this.options.className && T(e, this.options.className), e.onselectstart = l, e.onmousemove = l;
		} }), Vr = dr.extend({
			options: {
				interactive: !1,
				offset: [0, 0],
				className: "",
				pane: void 0,
				content: ""
			},
			initialize: function(e, t) {
				e && (e instanceof y || re(e)) ? (this._latlng = b(e), p(this, t)) : (p(this, e), this._source = t), this.options.content && (this._content = this.options.content);
			},
			openOn: function(e) {
				return e = arguments.length ? e : this._source._map, e.hasLayer(this) || e.addLayer(this), this;
			},
			close: function() {
				return this._map && this._map.removeLayer(this), this;
			},
			toggle: function(e) {
				return this._map ? this.close() : (arguments.length ? this._source = e : e = this._source, this._prepareOpen(), this.openOn(e._map)), this;
			},
			onAdd: function(e) {
				this._zoomAnimated = e._zoomAnimated, this._container || this._initLayout(), e._fadeAnimated && Gt(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), e._fadeAnimated && Gt(this._container, 1), this.bringToFront(), this.options.interactive && (T(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
			},
			onRemove: function(e) {
				e._fadeAnimated ? (Gt(this._container, 0), this._removeTimeout = setTimeout(i(w, void 0, this._container), 200)) : w(this._container), this.options.interactive && (Ht(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
			},
			getLatLng: function() {
				return this._latlng;
			},
			setLatLng: function(e) {
				return this._latlng = b(e), this._map && (this._updatePosition(), this._adjustPan()), this;
			},
			getContent: function() {
				return this._content;
			},
			setContent: function(e) {
				return this._content = e, this.update(), this;
			},
			getElement: function() {
				return this._container;
			},
			update: function() {
				this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
			},
			getEvents: function() {
				var e = {
					zoom: this._updatePosition,
					viewreset: this._updatePosition
				};
				return this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			isOpen: function() {
				return !!this._map && this._map.hasLayer(this);
			},
			bringToFront: function() {
				return this._map && zt(this._container), this;
			},
			bringToBack: function() {
				return this._map && Bt(this._container), this;
			},
			_prepareOpen: function(e) {
				var t = this._source;
				if (!t._map) return !1;
				if (t instanceof mr) {
					t = null;
					var n = this._source._layers;
					for (var r in n) if (n[r]._map) {
						t = n[r];
						break;
					}
					if (!t) return !1;
					this._source = t;
				}
				if (!e) {
					if (t.getCenter) e = t.getCenter();
					else if (t.getLatLng) e = t.getLatLng();
					else if (t.getBounds) e = t.getBounds().getCenter();
					else throw Error("Unable to get source layer LatLng.");
				}
				return this.setLatLng(e), this._map && this.update(), !0;
			},
			_updateContent: function() {
				if (this._content) {
					var e = this._contentNode, t = typeof this._content == "function" ? this._content(this._source || this) : this._content;
					if (typeof t == "string") e.innerHTML = t;
					else {
						for (; e.hasChildNodes();) e.removeChild(e.firstChild);
						e.appendChild(t);
					}
					this.fire("contentupdate");
				}
			},
			_updatePosition: function() {
				if (this._map) {
					var e = this._map.latLngToLayerPoint(this._latlng), t = _(this.options.offset), n = this._getAnchor();
					this._zoomAnimated ? Jt(this._container, e.add(n)) : t = t.add(e).add(n);
					var r = this._containerBottom = -t.y, i = this._containerLeft = -Math.round(this._containerWidth / 2) + t.x;
					this._container.style.bottom = r + "px", this._container.style.left = i + "px";
				}
			},
			_getAnchor: function() {
				return [0, 0];
			}
		});
		A.include({ _initOverlay: function(e, t, n, r) {
			var i = t;
			return i instanceof e || (i = new e(r).setContent(t)), n && i.setLatLng(n), i;
		} }), dr.include({ _initOverlay: function(e, t, n, r) {
			var i = n;
			return i instanceof e ? (p(i, r), i._source = this) : (i = t && !r ? t : new e(r, this), i.setContent(n)), i;
		} });
		var Hr = Vr.extend({
			options: {
				pane: "popupPane",
				offset: [0, 7],
				maxWidth: 300,
				minWidth: 50,
				maxHeight: null,
				autoPan: !0,
				autoPanPaddingTopLeft: null,
				autoPanPaddingBottomRight: null,
				autoPanPadding: [5, 5],
				keepInView: !1,
				closeButton: !0,
				autoClose: !0,
				closeOnEscapeKey: !0,
				className: ""
			},
			openOn: function(e) {
				return e = arguments.length ? e : this._source._map, !e.hasLayer(this) && e._popup && e._popup.options.autoClose && e.removeLayer(e._popup), e._popup = this, Vr.prototype.openOn.call(this, e);
			},
			onAdd: function(e) {
				Vr.prototype.onAdd.call(this, e), e.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof br || this._source.on("preclick", mn));
			},
			onRemove: function(e) {
				Vr.prototype.onRemove.call(this, e), e.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof br || this._source.off("preclick", mn));
			},
			getEvents: function() {
				var e = Vr.prototype.getEvents.call(this);
				return (this.options.closeOnClick === void 0 ? this._map.options.closePopupOnClick : this.options.closeOnClick) && (e.preclick = this.close), this.options.keepInView && (e.moveend = this._adjustPan), e;
			},
			_initLayout: function() {
				var e = "leaflet-popup", t = this._container = C("div", e + " " + (this.options.className || "") + " leaflet-zoom-animated"), n = this._wrapper = C("div", e + "-content-wrapper", t);
				if (this._contentNode = C("div", e + "-content", n), gn(t), hn(this._contentNode), D(t, "contextmenu", mn), this._tipContainer = C("div", e + "-tip-container", t), this._tip = C("div", e + "-tip", this._tipContainer), this.options.closeButton) {
					var r = this._closeButton = C("a", e + "-close-button", t);
					r.setAttribute("role", "button"), r.setAttribute("aria-label", "Close popup"), r.href = "#close", r.innerHTML = "<span aria-hidden=\"true\">&#215;</span>", D(r, "click", function(e) {
						_n(e), this.close();
					}, this);
				}
			},
			_updateLayout: function() {
				var e = this._contentNode, t = e.style;
				t.width = "", t.whiteSpace = "nowrap";
				var n = e.offsetWidth;
				n = Math.min(n, this.options.maxWidth), n = Math.max(n, this.options.minWidth), t.width = n + 1 + "px", t.whiteSpace = "", t.height = "";
				var r = e.offsetHeight, i = this.options.maxHeight, a = "leaflet-popup-scrolled";
				i && r > i ? (t.height = i + "px", T(e, a)) : Ht(e, a), this._containerWidth = this._container.offsetWidth;
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center), n = this._getAnchor();
				Jt(this._container, t.add(n));
			},
			_adjustPan: function() {
				if (this.options.autoPan) {
					if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) this._autopanning = !1;
					else {
						var e = this._map, t = parseInt(Lt(this._container, "marginBottom"), 10) || 0, n = this._container.offsetHeight + t, r = this._containerWidth, i = new g(this._containerLeft, -n - this._containerBottom);
						i._add(Yt(this._container));
						var a = e.layerPointToContainerPoint(i), o = _(this.options.autoPanPadding), s = _(this.options.autoPanPaddingTopLeft || o), c = _(this.options.autoPanPaddingBottomRight || o), l = e.getSize(), u = 0, d = 0;
						a.x + r + c.x > l.x && (u = a.x + r - l.x + c.x), a.x - u - s.x < 0 && (u = a.x - s.x), a.y + n + c.y > l.y && (d = a.y + n - l.y + c.y), a.y - d - s.y < 0 && (d = a.y - s.y), (u || d) && (this.options.keepInView && (this._autopanning = !0), e.fire("autopanstart").panBy([u, d]));
					}
				}
			},
			_getAnchor: function() {
				return _(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
			}
		}), Ur = function(e, t) {
			return new Hr(e, t);
		};
		A.mergeOptions({ closePopupOnClick: !0 }), A.include({
			openPopup: function(e, t, n) {
				return this._initOverlay(Hr, e, t, n).openOn(this), this;
			},
			closePopup: function(e) {
				return e = arguments.length ? e : this._popup, e && e.close(), this;
			}
		}), dr.include({
			bindPopup: function(e, t) {
				return this._popup = this._initOverlay(Hr, this._popup, e, t), this._popupHandlersAdded ||= (this.on({
					click: this._openPopup,
					keypress: this._onKeyPress,
					remove: this.closePopup,
					move: this._movePopup
				}), !0), this;
			},
			unbindPopup: function() {
				return this._popup &&= (this.off({
					click: this._openPopup,
					keypress: this._onKeyPress,
					remove: this.closePopup,
					move: this._movePopup
				}), this._popupHandlersAdded = !1, null), this;
			},
			openPopup: function(e) {
				return this._popup && (this instanceof mr || (this._popup._source = this), this._popup._prepareOpen(e || this._latlng) && this._popup.openOn(this._map)), this;
			},
			closePopup: function() {
				return this._popup && this._popup.close(), this;
			},
			togglePopup: function() {
				return this._popup && this._popup.toggle(this), this;
			},
			isPopupOpen: function() {
				return this._popup ? this._popup.isOpen() : !1;
			},
			setPopupContent: function(e) {
				return this._popup && this._popup.setContent(e), this;
			},
			getPopup: function() {
				return this._popup;
			},
			_openPopup: function(e) {
				if (this._popup && this._map) {
					vn(e);
					var t = e.layer || e.target;
					this._popup._source === t && !(t instanceof br) ? this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(e.latlng) : (this._popup._source = t, this.openPopup(e.latlng));
				}
			},
			_movePopup: function(e) {
				this._popup.setLatLng(e.latlng);
			},
			_onKeyPress: function(e) {
				e.originalEvent.keyCode === 13 && this._openPopup(e);
			}
		});
		var Wr = Vr.extend({
			options: {
				pane: "tooltipPane",
				offset: [0, 0],
				direction: "auto",
				permanent: !1,
				sticky: !1,
				opacity: .9
			},
			onAdd: function(e) {
				Vr.prototype.onAdd.call(this, e), this.setOpacity(this.options.opacity), e.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
			},
			onRemove: function(e) {
				Vr.prototype.onRemove.call(this, e), e.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
			},
			getEvents: function() {
				var e = Vr.prototype.getEvents.call(this);
				return this.options.permanent || (e.preclick = this.close), e;
			},
			_initLayout: function() {
				var e = "leaflet-tooltip " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
				this._contentNode = this._container = C("div", e), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + o(this));
			},
			_updateLayout: function() {},
			_adjustPan: function() {},
			_setPosition: function(e) {
				var t, n, r = this._map, i = this._container, a = r.latLngToContainerPoint(r.getCenter()), o = r.layerPointToContainerPoint(e), s = this.options.direction, c = i.offsetWidth, l = i.offsetHeight, u = _(this.options.offset), d = this._getAnchor();
				s === "top" ? (t = c / 2, n = l) : s === "bottom" ? (t = c / 2, n = 0) : s === "center" ? (t = c / 2, n = l / 2) : s === "right" ? (t = 0, n = l / 2) : s === "left" ? (t = c, n = l / 2) : o.x < a.x ? (s = "right", t = 0, n = l / 2) : (s = "left", t = c + (u.x + d.x) * 2, n = l / 2), e = e.subtract(_(t, n, !0)).add(u).add(d), Ht(i, "leaflet-tooltip-right"), Ht(i, "leaflet-tooltip-left"), Ht(i, "leaflet-tooltip-top"), Ht(i, "leaflet-tooltip-bottom"), T(i, "leaflet-tooltip-" + s), Jt(i, e);
			},
			_updatePosition: function() {
				var e = this._map.latLngToLayerPoint(this._latlng);
				this._setPosition(e);
			},
			setOpacity: function(e) {
				this.options.opacity = e, this._container && Gt(this._container, e);
			},
			_animateZoom: function(e) {
				var t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
				this._setPosition(t);
			},
			_getAnchor: function() {
				return _(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
			}
		}), Gr = function(e, t) {
			return new Wr(e, t);
		};
		A.include({
			openTooltip: function(e, t, n) {
				return this._initOverlay(Wr, e, t, n).openOn(this), this;
			},
			closeTooltip: function(e) {
				return e.close(), this;
			}
		}), dr.include({
			bindTooltip: function(e, t) {
				return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(Wr, this._tooltip, e, t), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
			},
			unbindTooltip: function() {
				return this._tooltip &&= (this._initTooltipInteractions(!0), this.closeTooltip(), null), this;
			},
			_initTooltipInteractions: function(e) {
				if (e || !this._tooltipHandlersAdded) {
					var t = e ? "off" : "on", n = {
						remove: this.closeTooltip,
						move: this._moveTooltip
					};
					this._tooltip.options.permanent ? n.add = this._openTooltip : (n.mouseover = this._openTooltip, n.mouseout = this.closeTooltip, n.click = this._openTooltip, this._map ? this._addFocusListeners() : n.add = this._addFocusListeners), this._tooltip.options.sticky && (n.mousemove = this._moveTooltip), this[t](n), this._tooltipHandlersAdded = !e;
				}
			},
			openTooltip: function(e) {
				return this._tooltip && (this instanceof mr || (this._tooltip._source = this), this._tooltip._prepareOpen(e) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
			},
			closeTooltip: function() {
				if (this._tooltip) return this._tooltip.close();
			},
			toggleTooltip: function() {
				return this._tooltip && this._tooltip.toggle(this), this;
			},
			isTooltipOpen: function() {
				return this._tooltip.isOpen();
			},
			setTooltipContent: function(e) {
				return this._tooltip && this._tooltip.setContent(e), this;
			},
			getTooltip: function() {
				return this._tooltip;
			},
			_addFocusListeners: function() {
				this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
			},
			_addFocusListenersOnLayer: function(e) {
				var t = typeof e.getElement == "function" && e.getElement();
				t && (D(t, "focus", function() {
					this._tooltip._source = e, this.openTooltip();
				}, this), D(t, "blur", this.closeTooltip, this));
			},
			_setAriaDescribedByOnLayer: function(e) {
				var t = typeof e.getElement == "function" && e.getElement();
				t && t.setAttribute("aria-describedby", this._tooltip._container.id);
			},
			_openTooltip: function(e) {
				if (this._tooltip && this._map) {
					if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
						this._openOnceFlag = !0;
						var t = this;
						this._map.once("moveend", function() {
							t._openOnceFlag = !1, t._openTooltip(e);
						});
					} else this._tooltip._source = e.layer || e.target, this.openTooltip(this._tooltip.options.sticky ? e.latlng : void 0);
				}
			},
			_moveTooltip: function(e) {
				var t = e.latlng, n, r;
				this._tooltip.options.sticky && e.originalEvent && (n = this._map.mouseEventToContainerPoint(e.originalEvent), r = this._map.containerPointToLayerPoint(n), t = this._map.layerPointToLatLng(r)), this._tooltip.setLatLng(t);
			}
		});
		var Kr = gr.extend({
			options: {
				iconSize: [12, 12],
				html: !1,
				bgPos: null,
				className: "leaflet-div-icon"
			},
			createIcon: function(e) {
				var t = e && e.tagName === "DIV" ? e : document.createElement("div"), n = this.options;
				if (n.html instanceof Element ? (Rt(t), t.appendChild(n.html)) : t.innerHTML = n.html === !1 ? "" : n.html, n.bgPos) {
					var r = _(n.bgPos);
					t.style.backgroundPosition = -r.x + "px " + -r.y + "px";
				}
				return this._setIconStyles(t, "icon"), t;
			},
			createShadow: function() {
				return null;
			}
		});
		gr.Default = _r;
		var qr = dr.extend({
			options: {
				tileSize: 256,
				opacity: 1,
				updateWhenIdle: x.mobile,
				updateWhenZooming: !0,
				updateInterval: 200,
				zIndex: 1,
				bounds: null,
				minZoom: 0,
				maxZoom: void 0,
				maxNativeZoom: void 0,
				minNativeZoom: void 0,
				noWrap: !1,
				pane: "tilePane",
				className: "",
				keepBuffer: 2
			},
			initialize: function(e) {
				p(this, e);
			},
			onAdd: function() {
				this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
			},
			beforeAdd: function(e) {
				e._addZoomLimit(this);
			},
			onRemove: function(e) {
				this._removeAllTiles(), w(this._container), e._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
			},
			bringToFront: function() {
				return this._map && (zt(this._container), this._setAutoZIndex(Math.max)), this;
			},
			bringToBack: function() {
				return this._map && (Bt(this._container), this._setAutoZIndex(Math.min)), this;
			},
			getContainer: function() {
				return this._container;
			},
			setOpacity: function(e) {
				return this.options.opacity = e, this._updateOpacity(), this;
			},
			setZIndex: function(e) {
				return this.options.zIndex = e, this._updateZIndex(), this;
			},
			isLoading: function() {
				return this._loading;
			},
			redraw: function() {
				if (this._map) {
					this._removeAllTiles();
					var e = this._clampZoom(this._map.getZoom());
					e !== this._tileZoom && (this._tileZoom = e, this._updateLevels()), this._update();
				}
				return this;
			},
			getEvents: function() {
				var e = {
					viewprereset: this._invalidateAll,
					viewreset: this._resetView,
					zoom: this._resetView,
					moveend: this._onMoveEnd
				};
				return this.options.updateWhenIdle || (this._onMove ||= s(this._onMoveEnd, this.options.updateInterval, this), e.move = this._onMove), this._zoomAnimated && (e.zoomanim = this._animateZoom), e;
			},
			createTile: function() {
				return document.createElement("div");
			},
			getTileSize: function() {
				var e = this.options.tileSize;
				return e instanceof g ? e : new g(e, e);
			},
			_updateZIndex: function() {
				this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
			},
			_setAutoZIndex: function(e) {
				for (var t = this.getPane().children, n = -e(-1e400, 1e400), r = 0, i = t.length, a; r < i; r++) a = t[r].style.zIndex, t[r] !== this._container && a && (n = e(n, +a));
				isFinite(n) && (this.options.zIndex = n + e(-1, 1), this._updateZIndex());
			},
			_updateOpacity: function() {
				if (this._map && !x.ielt9) {
					Gt(this._container, this.options.opacity);
					var e = +/* @__PURE__ */ new Date(), t = !1, n = !1;
					for (var r in this._tiles) {
						var i = this._tiles[r];
						if (i.current && i.loaded) {
							var a = Math.min(1, (e - i.loaded) / 200);
							Gt(i.el, a), a < 1 ? t = !0 : (i.active ? n = !0 : this._onOpaqueTile(i), i.active = !0);
						}
					}
					n && !this._noPrune && this._pruneTiles(), t && (fe(this._fadeFrame), this._fadeFrame = de(this._updateOpacity, this));
				}
			},
			_onOpaqueTile: l,
			_initContainer: function() {
				this._container || (this._container = C("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
			},
			_updateLevels: function() {
				var e = this._tileZoom, t = this.options.maxZoom;
				if (e !== void 0) {
					for (var n in this._levels) n = Number(n), this._levels[n].el.children.length || n === e ? (this._levels[n].el.style.zIndex = t - Math.abs(e - n), this._onUpdateLevel(n)) : (w(this._levels[n].el), this._removeTilesAtZoom(n), this._onRemoveLevel(n), delete this._levels[n]);
					var r = this._levels[e], i = this._map;
					return r || (r = this._levels[e] = {}, r.el = C("div", "leaflet-tile-container leaflet-zoom-animated", this._container), r.el.style.zIndex = t, r.origin = i.project(i.unproject(i.getPixelOrigin()), e).round(), r.zoom = e, this._setZoomTransform(r, i.getCenter(), i.getZoom()), r.el.offsetWidth, this._onCreateLevel(r)), this._level = r, r;
				}
			},
			_onUpdateLevel: l,
			_onRemoveLevel: l,
			_onCreateLevel: l,
			_pruneTiles: function() {
				if (this._map) {
					var e, t, n = this._map.getZoom();
					if (n > this.options.maxZoom || n < this.options.minZoom) this._removeAllTiles();
					else {
						for (e in this._tiles) t = this._tiles[e], t.retain = t.current;
						for (e in this._tiles) if (t = this._tiles[e], t.current && !t.active) {
							var r = t.coords;
							this._retainParent(r.x, r.y, r.z, r.z - 5) || this._retainChildren(r.x, r.y, r.z, r.z + 2);
						}
						for (e in this._tiles) this._tiles[e].retain || this._removeTile(e);
					}
				}
			},
			_removeTilesAtZoom: function(e) {
				for (var t in this._tiles) this._tiles[t].coords.z === e && this._removeTile(t);
			},
			_removeAllTiles: function() {
				for (var e in this._tiles) this._removeTile(e);
			},
			_invalidateAll: function() {
				for (var e in this._levels) w(this._levels[e].el), this._onRemoveLevel(Number(e)), delete this._levels[e];
				this._removeAllTiles(), this._tileZoom = void 0;
			},
			_retainParent: function(e, t, n, r) {
				var i = Math.floor(e / 2), a = Math.floor(t / 2), o = n - 1, s = new g(+i, +a);
				s.z = +o;
				var c = this._tileCoordsToKey(s), l = this._tiles[c];
				return l && l.active ? (l.retain = !0, !0) : (l && l.loaded && (l.retain = !0), o > r && this._retainParent(i, a, o, r));
			},
			_retainChildren: function(e, t, n, r) {
				for (var i = 2 * e; i < 2 * e + 2; i++) for (var a = 2 * t; a < 2 * t + 2; a++) {
					var o = new g(i, a);
					o.z = n + 1;
					var s = this._tileCoordsToKey(o), c = this._tiles[s];
					c && c.active ? c.retain = !0 : (c && c.loaded && (c.retain = !0), n + 1 < r && this._retainChildren(i, a, n + 1, r));
				}
			},
			_resetView: function(e) {
				var t = e && (e.pinch || e.flyTo);
				this._setView(this._map.getCenter(), this._map.getZoom(), t, t);
			},
			_animateZoom: function(e) {
				this._setView(e.center, e.zoom, !0, e.noUpdate);
			},
			_clampZoom: function(e) {
				var t = this.options;
				return t.minNativeZoom !== void 0 && e < t.minNativeZoom ? t.minNativeZoom : t.maxNativeZoom !== void 0 && t.maxNativeZoom < e ? t.maxNativeZoom : e;
			},
			_setView: function(e, t, n, r) {
				var i = Math.round(t);
				i = this.options.maxZoom !== void 0 && i > this.options.maxZoom || this.options.minZoom !== void 0 && i < this.options.minZoom ? void 0 : this._clampZoom(i);
				var a = this.options.updateWhenZooming && i !== this._tileZoom;
				(!r || a) && (this._tileZoom = i, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), i !== void 0 && this._update(e), n || this._pruneTiles(), this._noPrune = !!n), this._setZoomTransforms(e, t);
			},
			_setZoomTransforms: function(e, t) {
				for (var n in this._levels) this._setZoomTransform(this._levels[n], e, t);
			},
			_setZoomTransform: function(e, t, n) {
				var r = this._map.getZoomScale(n, e.zoom), i = e.origin.multiplyBy(r).subtract(this._map._getNewPixelOrigin(t, n)).round();
				x.any3d ? E(e.el, i, r) : Jt(e.el, i);
			},
			_resetGrid: function() {
				var e = this._map, t = e.options.crs, n = this._tileSize = this.getTileSize(), r = this._tileZoom, i = this._map.getPixelWorldBounds(this._tileZoom);
				i && (this._globalTileRange = this._pxBoundsToTileRange(i)), this._wrapX = t.wrapLng && !this.options.noWrap && [Math.floor(e.project([0, t.wrapLng[0]], r).x / n.x), Math.ceil(e.project([0, t.wrapLng[1]], r).x / n.y)], this._wrapY = t.wrapLat && !this.options.noWrap && [Math.floor(e.project([t.wrapLat[0], 0], r).y / n.x), Math.ceil(e.project([t.wrapLat[1], 0], r).y / n.y)];
			},
			_onMoveEnd: function() {
				this._map && !this._map._animatingZoom && this._update();
			},
			_getTiledPixelBounds: function(e) {
				var t = this._map, n = t._animatingZoom ? Math.max(t._animateToZoom, t.getZoom()) : t.getZoom(), r = t.getZoomScale(n, this._tileZoom), i = t.project(e, this._tileZoom).floor(), a = t.getSize().divideBy(r * 2);
				return new v(i.subtract(a), i.add(a));
			},
			_update: function(e) {
				var t = this._map;
				if (t) {
					var n = this._clampZoom(t.getZoom());
					if (e === void 0 && (e = t.getCenter()), this._tileZoom !== void 0) {
						var r = this._getTiledPixelBounds(e), i = this._pxBoundsToTileRange(r), a = i.getCenter(), o = [], s = this.options.keepBuffer, c = new v(i.getBottomLeft().subtract([s, -s]), i.getTopRight().add([s, -s]));
						if (!(isFinite(i.min.x) && isFinite(i.min.y) && isFinite(i.max.x) && isFinite(i.max.y))) throw Error("Attempted to load an infinite number of tiles");
						for (var l in this._tiles) {
							var u = this._tiles[l].coords;
							u.z === this._tileZoom && c.contains(new g(u.x, u.y)) || (this._tiles[l].current = !1);
						}
						if (Math.abs(n - this._tileZoom) > 1) this._setView(e, n);
						else {
							for (var d = i.min.y; d <= i.max.y; d++) for (var f = i.min.x; f <= i.max.x; f++) {
								var p = new g(f, d);
								if (p.z = this._tileZoom, this._isValidTile(p)) {
									var ee = this._tiles[this._tileCoordsToKey(p)];
									ee ? ee.current = !0 : o.push(p);
								}
							}
							if (o.sort(function(e, t) {
								return e.distanceTo(a) - t.distanceTo(a);
							}), o.length !== 0) {
								this._loading || (this._loading = !0, this.fire("loading"));
								var te = document.createDocumentFragment();
								for (f = 0; f < o.length; f++) this._addTile(o[f], te);
								this._level.el.appendChild(te);
							}
						}
					}
				}
			},
			_isValidTile: function(e) {
				var t = this._map.options.crs;
				if (!t.infinite) {
					var n = this._globalTileRange;
					if (!t.wrapLng && (e.x < n.min.x || e.x > n.max.x) || !t.wrapLat && (e.y < n.min.y || e.y > n.max.y)) return !1;
				}
				if (!this.options.bounds) return !0;
				var r = this._tileCoordsToBounds(e);
				return ye(this.options.bounds).overlaps(r);
			},
			_keyToBounds: function(e) {
				return this._tileCoordsToBounds(this._keyToTileCoords(e));
			},
			_tileCoordsToNwSe: function(e) {
				var t = this._map, n = this.getTileSize(), r = e.scaleBy(n), i = r.add(n);
				return [t.unproject(r, e.z), t.unproject(i, e.z)];
			},
			_tileCoordsToBounds: function(e) {
				var t = this._tileCoordsToNwSe(e), n = new ve(t[0], t[1]);
				return this.options.noWrap || (n = this._map.wrapLatLngBounds(n)), n;
			},
			_tileCoordsToKey: function(e) {
				return e.x + ":" + e.y + ":" + e.z;
			},
			_keyToTileCoords: function(e) {
				var t = e.split(":"), n = new g(+t[0], +t[1]);
				return n.z = +t[2], n;
			},
			_removeTile: function(e) {
				var t = this._tiles[e];
				t && (w(t.el), delete this._tiles[e], this.fire("tileunload", {
					tile: t.el,
					coords: this._keyToTileCoords(e)
				}));
			},
			_initTile: function(e) {
				T(e, "leaflet-tile");
				var t = this.getTileSize();
				e.style.width = t.x + "px", e.style.height = t.y + "px", e.onselectstart = l, e.onmousemove = l, x.ielt9 && this.options.opacity < 1 && Gt(e, this.options.opacity);
			},
			_addTile: function(e, t) {
				var n = this._getTilePos(e), r = this._tileCoordsToKey(e), a = this.createTile(this._wrapCoords(e), i(this._tileReady, this, e));
				this._initTile(a), this.createTile.length < 2 && de(i(this._tileReady, this, e, null, a)), Jt(a, n), this._tiles[r] = {
					el: a,
					coords: e,
					current: !0
				}, t.appendChild(a), this.fire("tileloadstart", {
					tile: a,
					coords: e
				});
			},
			_tileReady: function(e, t, n) {
				t && this.fire("tileerror", {
					error: t,
					tile: n,
					coords: e
				});
				var r = this._tileCoordsToKey(e);
				n = this._tiles[r], n && (n.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (Gt(n.el, 0), fe(this._fadeFrame), this._fadeFrame = de(this._updateOpacity, this)) : (n.active = !0, this._pruneTiles()), t || (T(n.el, "leaflet-tile-loaded"), this.fire("tileload", {
					tile: n.el,
					coords: e
				})), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), x.ielt9 || !this._map._fadeAnimated ? de(this._pruneTiles, this) : setTimeout(i(this._pruneTiles, this), 250)));
			},
			_getTilePos: function(e) {
				return e.scaleBy(this.getTileSize()).subtract(this._level.origin);
			},
			_wrapCoords: function(e) {
				var t = new g(this._wrapX ? c(e.x, this._wrapX) : e.x, this._wrapY ? c(e.y, this._wrapY) : e.y);
				return t.z = e.z, t;
			},
			_pxBoundsToTileRange: function(e) {
				var t = this.getTileSize();
				return new v(e.min.unscaleBy(t).floor(), e.max.unscaleBy(t).ceil().subtract([1, 1]));
			},
			_noTilesToLoad: function() {
				for (var e in this._tiles) if (!this._tiles[e].loaded) return !1;
				return !0;
			}
		}), Jr = qr.extend({
			options: {
				minZoom: 0,
				maxZoom: 18,
				subdomains: "abc",
				errorTileUrl: "",
				zoomOffset: 0,
				tms: !1,
				zoomReverse: !1,
				detectRetina: !1,
				crossOrigin: !1,
				referrerPolicy: !1
			},
			initialize: function(e, t) {
				this._url = e, t = p(this, t), t.detectRetina && x.retina && t.maxZoom > 0 ? (t.tileSize = Math.floor(t.tileSize / 2), t.zoomReverse ? (t.zoomOffset--, t.minZoom = Math.min(t.maxZoom, t.minZoom + 1)) : (t.zoomOffset++, t.maxZoom = Math.max(t.minZoom, t.maxZoom - 1)), t.minZoom = Math.max(0, t.minZoom)) : t.zoomReverse ? t.minZoom = Math.min(t.maxZoom, t.minZoom) : t.maxZoom = Math.max(t.minZoom, t.maxZoom), typeof t.subdomains == "string" && (t.subdomains = t.subdomains.split("")), this.on("tileunload", this._onTileRemove);
			},
			setUrl: function(e, t) {
				return this._url === e && t === void 0 && (t = !0), this._url = e, t || this.redraw(), this;
			},
			createTile: function(e, t) {
				var n = document.createElement("img");
				return D(n, "load", i(this._tileOnLoad, this, t, n)), D(n, "error", i(this._tileOnError, this, t, n)), (this.options.crossOrigin || this.options.crossOrigin === "") && (n.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (n.referrerPolicy = this.options.referrerPolicy), n.alt = "", n.src = this.getTileUrl(e), n;
			},
			getTileUrl: function(e) {
				var t = {
					r: x.retina ? "@2x" : "",
					s: this._getSubdomain(e),
					x: e.x,
					y: e.y,
					z: this._getZoomForUrl()
				};
				if (this._map && !this._map.options.crs.infinite) {
					var r = this._globalTileRange.max.y - e.y;
					this.options.tms && (t.y = r), t["-y"] = r;
				}
				return ne(this._url, n(t, this.options));
			},
			_tileOnLoad: function(e, t) {
				x.ielt9 ? setTimeout(i(e, this, null, t), 0) : e(null, t);
			},
			_tileOnError: function(e, t, n) {
				var r = this.options.errorTileUrl;
				r && t.getAttribute("src") !== r && (t.src = r), e(n, t);
			},
			_onTileRemove: function(e) {
				e.tile.onload = null;
			},
			_getZoomForUrl: function() {
				var e = this._tileZoom, t = this.options.maxZoom, n = this.options.zoomReverse, r = this.options.zoomOffset;
				return n && (e = t - e), e + r;
			},
			_getSubdomain: function(e) {
				var t = Math.abs(e.x + e.y) % this.options.subdomains.length;
				return this.options.subdomains[t];
			},
			_abortLoading: function() {
				var e, t;
				for (e in this._tiles) if (this._tiles[e].coords.z !== this._tileZoom && (t = this._tiles[e].el, t.onload = l, t.onerror = l, !t.complete)) {
					t.src = ae;
					var n = this._tiles[e].coords;
					w(t), delete this._tiles[e], this.fire("tileabort", {
						tile: t,
						coords: n
					});
				}
			},
			_removeTile: function(e) {
				var t = this._tiles[e];
				if (t) return t.el.setAttribute("src", ae), qr.prototype._removeTile.call(this, e);
			},
			_tileReady: function(e, t, n) {
				if (!(!this._map || n && n.getAttribute("src") === ae)) return qr.prototype._tileReady.call(this, e, t, n);
			}
		});
		function Yr(e, t) {
			return new Jr(e, t);
		}
		var Xr = Jr.extend({
			defaultWmsParams: {
				service: "WMS",
				request: "GetMap",
				layers: "",
				styles: "",
				format: "image/jpeg",
				transparent: !1,
				version: "1.1.1"
			},
			options: {
				crs: null,
				uppercase: !1
			},
			initialize: function(e, t) {
				this._url = e;
				var r = n({}, this.defaultWmsParams);
				for (var i in t) i in this.options || (r[i] = t[i]);
				t = p(this, t);
				var a = t.detectRetina && x.retina ? 2 : 1, o = this.getTileSize();
				r.width = o.x * a, r.height = o.y * a, this.wmsParams = r;
			},
			onAdd: function(e) {
				this._crs = this.options.crs || e.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
				var t = this._wmsVersion >= 1.3 ? "crs" : "srs";
				this.wmsParams[t] = this._crs.code, Jr.prototype.onAdd.call(this, e);
			},
			getTileUrl: function(e) {
				var t = this._tileCoordsToNwSe(e), n = this._crs, r = _e(n.project(t[0]), n.project(t[1])), i = r.min, a = r.max, o = (this._wmsVersion >= 1.3 && this._crs === lr ? [
					i.y,
					i.x,
					a.y,
					a.x
				] : [
					i.x,
					i.y,
					a.x,
					a.y
				]).join(","), s = Jr.prototype.getTileUrl.call(this, e);
				return s + ee(this.wmsParams, s, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + o;
			},
			setParams: function(e, t) {
				return n(this.wmsParams, e), t || this.redraw(), this;
			}
		});
		Jr.WMS = Xr, Yr.wms = function(e, t) {
			return new Xr(e, t);
		};
		var Zr = dr.extend({
			options: { padding: .1 },
			initialize: function(e) {
				p(this, e), o(this), this._layers = this._layers || {};
			},
			onAdd: function() {
				this._container || (this._initContainer(), T(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
			},
			onRemove: function() {
				this.off("update", this._updatePaths, this), this._destroyContainer();
			},
			getEvents: function() {
				var e = {
					viewreset: this._reset,
					zoom: this._onZoom,
					moveend: this._update,
					zoomend: this._onZoomEnd
				};
				return this._zoomAnimated && (e.zoomanim = this._onAnimZoom), e;
			},
			_onAnimZoom: function(e) {
				this._updateTransform(e.center, e.zoom);
			},
			_onZoom: function() {
				this._updateTransform(this._map.getCenter(), this._map.getZoom());
			},
			_updateTransform: function(e, t) {
				var n = this._map.getZoomScale(t, this._zoom), r = this._map.getSize().multiplyBy(.5 + this.options.padding), i = this._map.project(this._center, t), a = r.multiplyBy(-n).add(i).subtract(this._map._getNewPixelOrigin(e, t));
				x.any3d ? E(this._container, a, n) : Jt(this._container, a);
			},
			_reset: function() {
				for (var e in this._update(), this._updateTransform(this._center, this._zoom), this._layers) this._layers[e]._reset();
			},
			_onZoomEnd: function() {
				for (var e in this._layers) this._layers[e]._project();
			},
			_updatePaths: function() {
				for (var e in this._layers) this._layers[e]._update();
			},
			_update: function() {
				var e = this.options.padding, t = this._map.getSize(), n = this._map.containerPointToLayerPoint(t.multiplyBy(-e)).round();
				this._bounds = new v(n, n.add(t.multiplyBy(1 + e * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
			}
		}), Qr = Zr.extend({
			options: { tolerance: 0 },
			getEvents: function() {
				var e = Zr.prototype.getEvents.call(this);
				return e.viewprereset = this._onViewPreReset, e;
			},
			_onViewPreReset: function() {
				this._postponeUpdatePaths = !0;
			},
			onAdd: function() {
				Zr.prototype.onAdd.call(this), this._draw();
			},
			_initContainer: function() {
				var e = this._container = document.createElement("canvas");
				D(e, "mousemove", this._onMouseMove, this), D(e, "click dblclick mousedown mouseup contextmenu", this._onClick, this), D(e, "mouseout", this._handleMouseOut, this), e._leaflet_disable_events = !0, this._ctx = e.getContext("2d");
			},
			_destroyContainer: function() {
				fe(this._redrawRequest), delete this._ctx, w(this._container), O(this._container), delete this._container;
			},
			_updatePaths: function() {
				if (!this._postponeUpdatePaths) {
					var e;
					for (var t in this._redrawBounds = null, this._layers) e = this._layers[t], e._update();
					this._redraw();
				}
			},
			_update: function() {
				if (!(this._map._animatingZoom && this._bounds)) {
					Zr.prototype._update.call(this);
					var e = this._bounds, t = this._container, n = e.getSize(), r = x.retina ? 2 : 1;
					Jt(t, e.min), t.width = r * n.x, t.height = r * n.y, t.style.width = n.x + "px", t.style.height = n.y + "px", x.retina && this._ctx.scale(2, 2), this._ctx.translate(-e.min.x, -e.min.y), this.fire("update");
				}
			},
			_reset: function() {
				Zr.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
			},
			_initPath: function(e) {
				this._updateDashArray(e), this._layers[o(e)] = e;
				var t = e._order = {
					layer: e,
					prev: this._drawLast,
					next: null
				};
				this._drawLast && (this._drawLast.next = t), this._drawLast = t, this._drawFirst = this._drawFirst || this._drawLast;
			},
			_addPath: function(e) {
				this._requestRedraw(e);
			},
			_removePath: function(e) {
				var t = e._order, n = t.next, r = t.prev;
				n ? n.prev = r : this._drawLast = r, r ? r.next = n : this._drawFirst = n, delete e._order, delete this._layers[o(e)], this._requestRedraw(e);
			},
			_updatePath: function(e) {
				this._extendRedrawBounds(e), e._project(), e._update(), this._requestRedraw(e);
			},
			_updateStyle: function(e) {
				this._updateDashArray(e), this._requestRedraw(e);
			},
			_updateDashArray: function(e) {
				if (typeof e.options.dashArray == "string") {
					for (var t = e.options.dashArray.split(/[, ]+/), n = [], r, i = 0; i < t.length; i++) {
						if (r = Number(t[i]), isNaN(r)) return;
						n.push(r);
					}
					e.options._dashArray = n;
				} else e.options._dashArray = e.options.dashArray;
			},
			_requestRedraw: function(e) {
				this._map && (this._extendRedrawBounds(e), this._redrawRequest = this._redrawRequest || de(this._redraw, this));
			},
			_extendRedrawBounds: function(e) {
				if (e._pxBounds) {
					var t = (e.options.weight || 0) + 1;
					this._redrawBounds = this._redrawBounds || new v(), this._redrawBounds.extend(e._pxBounds.min.subtract([t, t])), this._redrawBounds.extend(e._pxBounds.max.add([t, t]));
				}
			},
			_redraw: function() {
				this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
			},
			_clear: function() {
				var e = this._redrawBounds;
				if (e) {
					var t = e.getSize();
					this._ctx.clearRect(e.min.x, e.min.y, t.x, t.y);
				} else this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore();
			},
			_draw: function() {
				var e, t = this._redrawBounds;
				if (this._ctx.save(), t) {
					var n = t.getSize();
					this._ctx.beginPath(), this._ctx.rect(t.min.x, t.min.y, n.x, n.y), this._ctx.clip();
				}
				this._drawing = !0;
				for (var r = this._drawFirst; r; r = r.next) e = r.layer, (!t || e._pxBounds && e._pxBounds.intersects(t)) && e._updatePath();
				this._drawing = !1, this._ctx.restore();
			},
			_updatePoly: function(e, t) {
				if (this._drawing) {
					var n, r, i, a, o = e._parts, s = o.length, c = this._ctx;
					if (s) {
						for (c.beginPath(), n = 0; n < s; n++) {
							for (r = 0, i = o[n].length; r < i; r++) a = o[n][r], c[r ? "lineTo" : "moveTo"](a.x, a.y);
							t && c.closePath();
						}
						this._fillStroke(c, e);
					}
				}
			},
			_updateCircle: function(e) {
				if (this._drawing && !e._empty()) {
					var t = e._point, n = this._ctx, r = Math.max(Math.round(e._radius), 1), i = (Math.max(Math.round(e._radiusY), 1) || r) / r;
					i !== 1 && (n.save(), n.scale(1, i)), n.beginPath(), n.arc(t.x, t.y / i, r, 0, Math.PI * 2, !1), i !== 1 && n.restore(), this._fillStroke(n, e);
				}
			},
			_fillStroke: function(e, t) {
				var n = t.options;
				n.fill && (e.globalAlpha = n.fillOpacity, e.fillStyle = n.fillColor || n.color, e.fill(n.fillRule || "evenodd")), n.stroke && n.weight !== 0 && (e.setLineDash && e.setLineDash(t.options && t.options._dashArray || []), e.globalAlpha = n.opacity, e.lineWidth = n.weight, e.strokeStyle = n.color, e.lineCap = n.lineCap, e.lineJoin = n.lineJoin, e.stroke());
			},
			_onClick: function(e) {
				for (var t = this._map.mouseEventToLayerPoint(e), n, r, i = this._drawFirst; i; i = i.next) n = i.layer, n.options.interactive && n._containsPoint(t) && (e.type !== "click" && e.type !== "preclick" || !this._map._draggableMoved(n)) && (r = n);
				this._fireEvent(r ? [r] : !1, e);
			},
			_onMouseMove: function(e) {
				if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
					var t = this._map.mouseEventToLayerPoint(e);
					this._handleMouseHover(e, t);
				}
			},
			_handleMouseOut: function(e) {
				var t = this._hoveredLayer;
				t && (Ht(this._container, "leaflet-interactive"), this._fireEvent([t], e, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
			},
			_handleMouseHover: function(e, t) {
				if (!this._mouseHoverThrottled) {
					for (var n, r, a = this._drawFirst; a; a = a.next) n = a.layer, n.options.interactive && n._containsPoint(t) && (r = n);
					r !== this._hoveredLayer && (this._handleMouseOut(e), r && (T(this._container, "leaflet-interactive"), this._fireEvent([r], e, "mouseover"), this._hoveredLayer = r)), this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : !1, e), this._mouseHoverThrottled = !0, setTimeout(i(function() {
						this._mouseHoverThrottled = !1;
					}, this), 32);
				}
			},
			_fireEvent: function(e, t, n) {
				this._map._fireDOMEvent(t, n || t.type, e);
			},
			_bringToFront: function(e) {
				var t = e._order;
				if (t) {
					var n = t.next, r = t.prev;
					if (n) n.prev = r;
					else return;
					r ? r.next = n : n && (this._drawFirst = n), t.prev = this._drawLast, this._drawLast.next = t, t.next = null, this._drawLast = t, this._requestRedraw(e);
				}
			},
			_bringToBack: function(e) {
				var t = e._order;
				if (t) {
					var n = t.next, r = t.prev;
					if (r) r.next = n;
					else return;
					n ? n.prev = r : r && (this._drawLast = r), t.prev = null, t.next = this._drawFirst, this._drawFirst.prev = t, this._drawFirst = t, this._requestRedraw(e);
				}
			}
		});
		function $r(e) {
			return x.canvas ? new Qr(e) : null;
		}
		var ei = (function() {
			try {
				return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(e) {
					return document.createElement("<lvml:" + e + " class=\"lvml\">");
				};
			} catch {}
			return function(e) {
				return document.createElement("<" + e + " xmlns=\"urn:schemas-microsoft.com:vml\" class=\"lvml\">");
			};
		})(), ti = {
			_initContainer: function() {
				this._container = C("div", "leaflet-vml-container");
			},
			_update: function() {
				this._map._animatingZoom || (Zr.prototype._update.call(this), this.fire("update"));
			},
			_initPath: function(e) {
				var t = e._container = ei("shape");
				T(t, "leaflet-vml-shape " + (this.options.className || "")), t.coordsize = "1 1", e._path = ei("path"), t.appendChild(e._path), this._updateStyle(e), this._layers[o(e)] = e;
			},
			_addPath: function(e) {
				var t = e._container;
				this._container.appendChild(t), e.options.interactive && e.addInteractiveTarget(t);
			},
			_removePath: function(e) {
				var t = e._container;
				w(t), e.removeInteractiveTarget(t), delete this._layers[o(e)];
			},
			_updateStyle: function(e) {
				var t = e._stroke, n = e._fill, r = e.options, i = e._container;
				i.stroked = !!r.stroke, i.filled = !!r.fill, r.stroke ? (t ||= e._stroke = ei("stroke"), i.appendChild(t), t.weight = r.weight + "px", t.color = r.color, t.opacity = r.opacity, r.dashArray ? t.dashStyle = re(r.dashArray) ? r.dashArray.join(" ") : r.dashArray.replace(/( *, *)/g, " ") : t.dashStyle = "", t.endcap = r.lineCap.replace("butt", "flat"), t.joinstyle = r.lineJoin) : t && (i.removeChild(t), e._stroke = null), r.fill ? (n ||= e._fill = ei("fill"), i.appendChild(n), n.color = r.fillColor || r.color, n.opacity = r.fillOpacity) : n && (i.removeChild(n), e._fill = null);
			},
			_updateCircle: function(e) {
				var t = e._point.round(), n = Math.round(e._radius), r = Math.round(e._radiusY || n);
				this._setPath(e, e._empty() ? "M0 0" : "AL " + t.x + "," + t.y + " " + n + "," + r + " 0,23592600");
			},
			_setPath: function(e, t) {
				e._path.v = t;
			},
			_bringToFront: function(e) {
				zt(e._container);
			},
			_bringToBack: function(e) {
				Bt(e._container);
			}
		}, ni = x.vml ? ei : Oe, ri = Zr.extend({
			_initContainer: function() {
				this._container = ni("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = ni("g"), this._container.appendChild(this._rootGroup);
			},
			_destroyContainer: function() {
				w(this._container), O(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
			},
			_update: function() {
				if (!(this._map._animatingZoom && this._bounds)) {
					Zr.prototype._update.call(this);
					var e = this._bounds, t = e.getSize(), n = this._container;
					this._svgSize && this._svgSize.equals(t) || (this._svgSize = t, n.setAttribute("width", t.x), n.setAttribute("height", t.y)), Jt(n, e.min), n.setAttribute("viewBox", [
						e.min.x,
						e.min.y,
						t.x,
						t.y
					].join(" ")), this.fire("update");
				}
			},
			_initPath: function(e) {
				var t = e._path = ni("path");
				e.options.className && T(t, e.options.className), e.options.interactive && T(t, "leaflet-interactive"), this._updateStyle(e), this._layers[o(e)] = e;
			},
			_addPath: function(e) {
				this._rootGroup || this._initContainer(), this._rootGroup.appendChild(e._path), e.addInteractiveTarget(e._path);
			},
			_removePath: function(e) {
				w(e._path), e.removeInteractiveTarget(e._path), delete this._layers[o(e)];
			},
			_updatePath: function(e) {
				e._project(), e._update();
			},
			_updateStyle: function(e) {
				var t = e._path, n = e.options;
				t && (n.stroke ? (t.setAttribute("stroke", n.color), t.setAttribute("stroke-opacity", n.opacity), t.setAttribute("stroke-width", n.weight), t.setAttribute("stroke-linecap", n.lineCap), t.setAttribute("stroke-linejoin", n.lineJoin), n.dashArray ? t.setAttribute("stroke-dasharray", n.dashArray) : t.removeAttribute("stroke-dasharray"), n.dashOffset ? t.setAttribute("stroke-dashoffset", n.dashOffset) : t.removeAttribute("stroke-dashoffset")) : t.setAttribute("stroke", "none"), n.fill ? (t.setAttribute("fill", n.fillColor || n.color), t.setAttribute("fill-opacity", n.fillOpacity), t.setAttribute("fill-rule", n.fillRule || "evenodd")) : t.setAttribute("fill", "none"));
			},
			_updatePoly: function(e, t) {
				this._setPath(e, ke(e._parts, t));
			},
			_updateCircle: function(e) {
				var t = e._point, n = Math.max(Math.round(e._radius), 1), r = Math.max(Math.round(e._radiusY), 1) || n, i = "a" + n + "," + r + " 0 1,0 ", a = e._empty() ? "M0 0" : "M" + (t.x - n) + "," + t.y + i + n * 2 + ",0 " + i + -n * 2 + ",0 ";
				this._setPath(e, a);
			},
			_setPath: function(e, t) {
				e._path.setAttribute("d", t);
			},
			_bringToFront: function(e) {
				zt(e._path);
			},
			_bringToBack: function(e) {
				Bt(e._path);
			}
		});
		x.vml && ri.include(ti);
		function ii(e) {
			return x.svg || x.vml ? new ri(e) : null;
		}
		A.include({
			getRenderer: function(e) {
				var t = e.options.renderer || this._getPaneRenderer(e.options.pane) || this.options.renderer || this._renderer;
				return t ||= this._renderer = this._createRenderer(), this.hasLayer(t) || this.addLayer(t), t;
			},
			_getPaneRenderer: function(e) {
				if (e === "overlayPane" || e === void 0) return !1;
				var t = this._paneRenderers[e];
				return t === void 0 && (t = this._createRenderer({ pane: e }), this._paneRenderers[e] = t), t;
			},
			_createRenderer: function(e) {
				return this.options.preferCanvas && $r(e) || ii(e);
			}
		});
		var ai = wr.extend({
			initialize: function(e, t) {
				wr.prototype.initialize.call(this, this._boundsToLatLngs(e), t);
			},
			setBounds: function(e) {
				return this.setLatLngs(this._boundsToLatLngs(e));
			},
			_boundsToLatLngs: function(e) {
				return e = ye(e), [
					e.getSouthWest(),
					e.getNorthWest(),
					e.getNorthEast(),
					e.getSouthEast()
				];
			}
		});
		ri.create = ni, ri.pointsToPath = ke, Tr.geometryToLayer = Er, Tr.coordsToLatLng = Or, Tr.coordsToLatLngs = kr, Tr.latLngToCoords = Ar, Tr.latLngsToCoords = jr, Tr.getFeature = Mr, Tr.asFeature = Nr, A.mergeOptions({ boxZoom: !0 });
		var oi = Fn.extend({
			initialize: function(e) {
				this._map = e, this._container = e._container, this._pane = e._panes.overlayPane, this._resetStateTimeout = 0, e.on("unload", this._destroy, this);
			},
			addHooks: function() {
				D(this._container, "mousedown", this._onMouseDown, this);
			},
			removeHooks: function() {
				O(this._container, "mousedown", this._onMouseDown, this);
			},
			moved: function() {
				return this._moved;
			},
			_destroy: function() {
				w(this._pane), delete this._pane;
			},
			_resetState: function() {
				this._resetStateTimeout = 0, this._moved = !1;
			},
			_clearDeferredResetState: function() {
				this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
			},
			_onMouseDown: function(e) {
				if (!e.shiftKey || e.which !== 1 && e.button !== 1) return !1;
				this._clearDeferredResetState(), this._resetState(), Xt(), en(), this._startPoint = this._map.mouseEventToContainerPoint(e), D(document, {
					contextmenu: vn,
					mousemove: this._onMouseMove,
					mouseup: this._onMouseUp,
					keydown: this._onKeyDown
				}, this);
			},
			_onMouseMove: function(e) {
				this._moved || (this._moved = !0, this._box = C("div", "leaflet-zoom-box", this._container), T(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(e);
				var t = new v(this._point, this._startPoint), n = t.getSize();
				Jt(this._box, t.min), this._box.style.width = n.x + "px", this._box.style.height = n.y + "px";
			},
			_finish: function() {
				this._moved && (w(this._box), Ht(this._container, "leaflet-crosshair")), Zt(), tn(), O(document, {
					contextmenu: vn,
					mousemove: this._onMouseMove,
					mouseup: this._onMouseUp,
					keydown: this._onKeyDown
				}, this);
			},
			_onMouseUp: function(e) {
				if ((e.which === 1 || e.button === 1) && (this._finish(), this._moved)) {
					this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(i(this._resetState, this), 0);
					var t = new ve(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point));
					this._map.fitBounds(t).fire("boxzoomend", { boxZoomBounds: t });
				}
			},
			_onKeyDown: function(e) {
				e.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
			}
		});
		A.addInitHook("addHandler", "boxZoom", oi), A.mergeOptions({ doubleClickZoom: !0 });
		var si = Fn.extend({
			addHooks: function() {
				this._map.on("dblclick", this._onDoubleClick, this);
			},
			removeHooks: function() {
				this._map.off("dblclick", this._onDoubleClick, this);
			},
			_onDoubleClick: function(e) {
				var t = this._map, n = t.getZoom(), r = t.options.zoomDelta, i = e.originalEvent.shiftKey ? n - r : n + r;
				t.options.doubleClickZoom === "center" ? t.setZoom(i) : t.setZoomAround(e.containerPoint, i);
			}
		});
		A.addInitHook("addHandler", "doubleClickZoom", si), A.mergeOptions({
			dragging: !0,
			inertia: !0,
			inertiaDeceleration: 3400,
			inertiaMaxSpeed: 1e400,
			easeLinearity: .2,
			worldCopyJump: !1,
			maxBoundsViscosity: 0
		});
		var ci = Fn.extend({
			addHooks: function() {
				if (!this._draggable) {
					var e = this._map;
					this._draggable = new Rn(e._mapPane, e._container), this._draggable.on({
						dragstart: this._onDragStart,
						drag: this._onDrag,
						dragend: this._onDragEnd
					}, this), this._draggable.on("predrag", this._onPreDragLimit, this), e.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), e.on("zoomend", this._onZoomEnd, this), e.whenReady(this._onZoomEnd, this));
				}
				T(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
			},
			removeHooks: function() {
				Ht(this._map._container, "leaflet-grab"), Ht(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
			},
			moved: function() {
				return this._draggable && this._draggable._moved;
			},
			moving: function() {
				return this._draggable && this._draggable._moving;
			},
			_onDragStart: function() {
				var e = this._map;
				if (e._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
					var t = ye(this._map.options.maxBounds);
					this._offsetLimit = _e(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
				} else this._offsetLimit = null;
				e.fire("movestart").fire("dragstart"), e.options.inertia && (this._positions = [], this._times = []);
			},
			_onDrag: function(e) {
				if (this._map.options.inertia) {
					var t = this._lastTime = +/* @__PURE__ */ new Date(), n = this._lastPos = this._draggable._absPos || this._draggable._newPos;
					this._positions.push(n), this._times.push(t), this._prunePositions(t);
				}
				this._map.fire("move", e).fire("drag", e);
			},
			_prunePositions: function(e) {
				for (; this._positions.length > 1 && e - this._times[0] > 50;) this._positions.shift(), this._times.shift();
			},
			_onZoomEnd: function() {
				var e = this._map.getSize().divideBy(2), t = this._map.latLngToLayerPoint([0, 0]);
				this._initialWorldOffset = t.subtract(e).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
			},
			_viscousLimit: function(e, t) {
				return e - (e - t) * this._viscosity;
			},
			_onPreDragLimit: function() {
				if (this._viscosity && this._offsetLimit) {
					var e = this._draggable._newPos.subtract(this._draggable._startPos), t = this._offsetLimit;
					e.x < t.min.x && (e.x = this._viscousLimit(e.x, t.min.x)), e.y < t.min.y && (e.y = this._viscousLimit(e.y, t.min.y)), e.x > t.max.x && (e.x = this._viscousLimit(e.x, t.max.x)), e.y > t.max.y && (e.y = this._viscousLimit(e.y, t.max.y)), this._draggable._newPos = this._draggable._startPos.add(e);
				}
			},
			_onPreDragWrap: function() {
				var e = this._worldWidth, t = Math.round(e / 2), n = this._initialWorldOffset, r = this._draggable._newPos.x, i = (r - t + n) % e + t - n, a = (r + t + n) % e - t - n, o = Math.abs(i + n) < Math.abs(a + n) ? i : a;
				this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = o;
			},
			_onDragEnd: function(e) {
				var t = this._map, n = t.options, r = !n.inertia || e.noInertia || this._times.length < 2;
				if (t.fire("dragend", e), r) t.fire("moveend");
				else {
					this._prunePositions(+/* @__PURE__ */ new Date());
					var i = this._lastPos.subtract(this._positions[0]), a = (this._lastTime - this._times[0]) / 1e3, o = n.easeLinearity, s = i.multiplyBy(o / a), c = s.distanceTo([0, 0]), l = Math.min(n.inertiaMaxSpeed, c), u = s.multiplyBy(l / c), d = l / (n.inertiaDeceleration * o), f = u.multiplyBy(-d / 2).round();
					!f.x && !f.y ? t.fire("moveend") : (f = t._limitOffset(f, t.options.maxBounds), de(function() {
						t.panBy(f, {
							duration: d,
							easeLinearity: o,
							noMoveStart: !0,
							animate: !0
						});
					}));
				}
			}
		});
		A.addInitHook("addHandler", "dragging", ci), A.mergeOptions({
			keyboard: !0,
			keyboardPanDelta: 80
		});
		var j = Fn.extend({
			keyCodes: {
				left: [37],
				right: [39],
				down: [40],
				up: [38],
				zoomIn: [
					187,
					107,
					61,
					171
				],
				zoomOut: [
					189,
					109,
					54,
					173
				]
			},
			initialize: function(e) {
				this._map = e, this._setPanDelta(e.options.keyboardPanDelta), this._setZoomDelta(e.options.zoomDelta);
			},
			addHooks: function() {
				var e = this._map._container;
				e.tabIndex <= 0 && (e.tabIndex = "0"), D(e, {
					focus: this._onFocus,
					blur: this._onBlur,
					mousedown: this._onMouseDown
				}, this), this._map.on({
					focus: this._addHooks,
					blur: this._removeHooks
				}, this);
			},
			removeHooks: function() {
				this._removeHooks(), O(this._map._container, {
					focus: this._onFocus,
					blur: this._onBlur,
					mousedown: this._onMouseDown
				}, this), this._map.off({
					focus: this._addHooks,
					blur: this._removeHooks
				}, this);
			},
			_onMouseDown: function() {
				if (!this._focused) {
					var e = document.body, t = document.documentElement, n = e.scrollTop || t.scrollTop, r = e.scrollLeft || t.scrollLeft;
					this._map._container.focus(), window.scrollTo(r, n);
				}
			},
			_onFocus: function() {
				this._focused = !0, this._map.fire("focus");
			},
			_onBlur: function() {
				this._focused = !1, this._map.fire("blur");
			},
			_setPanDelta: function(e) {
				for (var t = this._panKeys = {}, n = this.keyCodes, r = 0, i = n.left.length; r < i; r++) t[n.left[r]] = [-1 * e, 0];
				for (r = 0, i = n.right.length; r < i; r++) t[n.right[r]] = [e, 0];
				for (r = 0, i = n.down.length; r < i; r++) t[n.down[r]] = [0, e];
				for (r = 0, i = n.up.length; r < i; r++) t[n.up[r]] = [0, -1 * e];
			},
			_setZoomDelta: function(e) {
				for (var t = this._zoomKeys = {}, n = this.keyCodes, r = 0, i = n.zoomIn.length; r < i; r++) t[n.zoomIn[r]] = e;
				for (r = 0, i = n.zoomOut.length; r < i; r++) t[n.zoomOut[r]] = -e;
			},
			_addHooks: function() {
				D(document, "keydown", this._onKeyDown, this);
			},
			_removeHooks: function() {
				O(document, "keydown", this._onKeyDown, this);
			},
			_onKeyDown: function(e) {
				if (!(e.altKey || e.ctrlKey || e.metaKey)) {
					var t = e.keyCode, n = this._map, r;
					if (t in this._panKeys) {
						if (!n._panAnim || !n._panAnim._inProgress) {
							if (r = this._panKeys[t], e.shiftKey && (r = _(r).multiplyBy(3)), n.options.maxBounds && (r = n._limitOffset(_(r), n.options.maxBounds)), n.options.worldCopyJump) {
								var i = n.wrapLatLng(n.unproject(n.project(n.getCenter()).add(r)));
								n.panTo(i);
							} else n.panBy(r);
						}
					} else if (t in this._zoomKeys) n.setZoom(n.getZoom() + (e.shiftKey ? 3 : 1) * this._zoomKeys[t]);
					else if (t === 27 && n._popup && n._popup.options.closeOnEscapeKey) n.closePopup();
					else return;
					vn(e);
				}
			}
		});
		A.addInitHook("addHandler", "keyboard", j), A.mergeOptions({
			scrollWheelZoom: !0,
			wheelDebounceTime: 40,
			wheelPxPerZoomLevel: 60
		});
		var li = Fn.extend({
			addHooks: function() {
				D(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
			},
			removeHooks: function() {
				O(this._map._container, "wheel", this._onWheelScroll, this);
			},
			_onWheelScroll: function(e) {
				var t = Sn(e), n = this._map.options.wheelDebounceTime;
				this._delta += t, this._lastMousePos = this._map.mouseEventToContainerPoint(e), this._startTime ||= +/* @__PURE__ */ new Date();
				var r = Math.max(n - (+/* @__PURE__ */ new Date() - this._startTime), 0);
				clearTimeout(this._timer), this._timer = setTimeout(i(this._performZoom, this), r), vn(e);
			},
			_performZoom: function() {
				var e = this._map, t = e.getZoom(), n = this._map.options.zoomSnap || 0;
				e._stop();
				var r = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), i = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(r)))) / Math.LN2, a = n ? Math.ceil(i / n) * n : i, o = e._limitZoom(t + (this._delta > 0 ? a : -a)) - t;
				this._delta = 0, this._startTime = null, o && (e.options.scrollWheelZoom === "center" ? e.setZoom(t + o) : e.setZoomAround(this._lastMousePos, t + o));
			}
		});
		A.addInitHook("addHandler", "scrollWheelZoom", li);
		var ui = 600;
		A.mergeOptions({
			tapHold: x.touchNative && x.safari && x.mobile,
			tapTolerance: 15
		});
		var di = Fn.extend({
			addHooks: function() {
				D(this._map._container, "touchstart", this._onDown, this);
			},
			removeHooks: function() {
				O(this._map._container, "touchstart", this._onDown, this);
			},
			_onDown: function(e) {
				if (clearTimeout(this._holdTimeout), e.touches.length === 1) {
					var t = e.touches[0];
					this._startPos = this._newPos = new g(t.clientX, t.clientY), this._holdTimeout = setTimeout(i(function() {
						this._cancel(), this._isTapValid() && (D(document, "touchend", _n), D(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", t));
					}, this), ui), D(document, "touchend touchcancel contextmenu", this._cancel, this), D(document, "touchmove", this._onMove, this);
				}
			},
			_cancelClickPrevent: function e() {
				O(document, "touchend", _n), O(document, "touchend touchcancel", e);
			},
			_cancel: function() {
				clearTimeout(this._holdTimeout), O(document, "touchend touchcancel contextmenu", this._cancel, this), O(document, "touchmove", this._onMove, this);
			},
			_onMove: function(e) {
				var t = e.touches[0];
				this._newPos = new g(t.clientX, t.clientY);
			},
			_isTapValid: function() {
				return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
			},
			_simulateEvent: function(e, t) {
				var n = new MouseEvent(e, {
					bubbles: !0,
					cancelable: !0,
					view: window,
					screenX: t.screenX,
					screenY: t.screenY,
					clientX: t.clientX,
					clientY: t.clientY
				});
				n._simulated = !0, t.target.dispatchEvent(n);
			}
		});
		A.addInitHook("addHandler", "tapHold", di), A.mergeOptions({
			touchZoom: x.touch,
			bounceAtZoomLimits: !0
		});
		var fi = Fn.extend({
			addHooks: function() {
				T(this._map._container, "leaflet-touch-zoom"), D(this._map._container, "touchstart", this._onTouchStart, this);
			},
			removeHooks: function() {
				Ht(this._map._container, "leaflet-touch-zoom"), O(this._map._container, "touchstart", this._onTouchStart, this);
			},
			_onTouchStart: function(e) {
				var t = this._map;
				if (!(!e.touches || e.touches.length !== 2 || t._animatingZoom || this._zooming)) {
					var n = t.mouseEventToContainerPoint(e.touches[0]), r = t.mouseEventToContainerPoint(e.touches[1]);
					this._centerPoint = t.getSize()._divideBy(2), this._startLatLng = t.containerPointToLatLng(this._centerPoint), t.options.touchZoom !== "center" && (this._pinchStartLatLng = t.containerPointToLatLng(n.add(r)._divideBy(2))), this._startDist = n.distanceTo(r), this._startZoom = t.getZoom(), this._moved = !1, this._zooming = !0, t._stop(), D(document, "touchmove", this._onTouchMove, this), D(document, "touchend touchcancel", this._onTouchEnd, this), _n(e);
				}
			},
			_onTouchMove: function(e) {
				if (e.touches && e.touches.length === 2 && this._zooming) {
					var t = this._map, n = t.mouseEventToContainerPoint(e.touches[0]), r = t.mouseEventToContainerPoint(e.touches[1]), a = n.distanceTo(r) / this._startDist;
					if (this._zoom = t.getScaleZoom(a, this._startZoom), !t.options.bounceAtZoomLimits && (this._zoom < t.getMinZoom() && a < 1 || this._zoom > t.getMaxZoom() && a > 1) && (this._zoom = t._limitZoom(this._zoom)), t.options.touchZoom === "center") {
						if (this._center = this._startLatLng, a === 1) return;
					} else {
						var o = n._add(r)._divideBy(2)._subtract(this._centerPoint);
						if (a === 1 && o.x === 0 && o.y === 0) return;
						this._center = t.unproject(t.project(this._pinchStartLatLng, this._zoom).subtract(o), this._zoom);
					}
					this._moved ||= (t._moveStart(!0, !1), !0), fe(this._animRequest);
					var s = i(t._move, t, this._center, this._zoom, {
						pinch: !0,
						round: !1
					}, void 0);
					this._animRequest = de(s, this, !0), _n(e);
				}
			},
			_onTouchEnd: function() {
				!this._moved || !this._zooming ? this._zooming = !1 : (this._zooming = !1, fe(this._animRequest), O(document, "touchmove", this._onTouchMove, this), O(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom)));
			}
		});
		A.addInitHook("addHandler", "touchZoom", fi), A.BoxZoom = oi, A.DoubleClickZoom = si, A.Drag = ci, A.Keyboard = j, A.ScrollWheelZoom = li, A.TapHold = di, A.TouchZoom = fi, e.Bounds = v, e.Browser = x, e.CRS = be, e.Canvas = Qr, e.Circle = Sr, e.CircleMarker = xr, e.Class = pe, e.Control = En, e.DivIcon = Kr, e.DivOverlay = Vr, e.DomEvent = wn, e.DomUtil = ln, e.Draggable = Rn, e.Evented = he, e.FeatureGroup = mr, e.GeoJSON = Tr, e.GridLayer = qr, e.Handler = Fn, e.Icon = gr, e.ImageOverlay = Lr, e.LatLng = y, e.LatLngBounds = ve, e.Layer = dr, e.LayerGroup = fr, e.LineUtil = ir, e.Map = A, e.Marker = yr, e.Mixin = In, e.Path = br, e.Point = g, e.PolyUtil = Hn, e.Polygon = wr, e.Polyline = Cr, e.Popup = Hr, e.PosAnimation = Tn, e.Projection = sr, e.Rectangle = ai, e.Renderer = Zr, e.SVG = ri, e.SVGOverlay = Br, e.TileLayer = Jr, e.Tooltip = Wr, e.Transformation = we, e.Util = m, e.VideoOverlay = zr, e.bind = i, e.bounds = _e, e.canvas = $r, e.circle = function(e, t, n) {
			return new Sr(e, t, n);
		}, e.circleMarker = function(e, t) {
			return new xr(e, t);
		}, e.control = Dn, e.divIcon = function(e) {
			return new Kr(e);
		}, e.extend = n, e.featureGroup = hr, e.geoJSON = Fr, e.geoJson = Ir, e.gridLayer = function(e) {
			return new qr(e);
		}, e.icon = function(e) {
			return new gr(e);
		}, e.imageOverlay = Rr, e.latLng = b, e.latLngBounds = ye, e.layerGroup = pr, e.map = function(e, t) {
			return new A(e, t);
		}, e.marker = function(e, t) {
			return new yr(e, t);
		}, e.point = _, e.polygon = function(e, t) {
			return new wr(e, t);
		}, e.polyline = function(e, t) {
			return new Cr(e, t);
		}, e.popup = Ur, e.rectangle = function(e, t) {
			return new ai(e, t);
		}, e.setOptions = p, e.stamp = o, e.svg = ii, e.svgOverlay = function(e, t, n) {
			return new Br(e, t, n);
		}, e.tileLayer = Yr, e.tooltip = Gr, e.transformation = Te, e.version = t, e.videoOverlay = function(e, t, n) {
			return new zr(e, t, n);
		};
		var pi = window.L;
		e.noConflict = function() {
			return window.L = pi, this;
		}, window.L = e;
	}));
})))(), 1), pe = ".leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer{position:absolute;top:0;left:0}.leaflet-container{overflow:hidden}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow{-webkit-user-select:none;user-select:none;-webkit-user-drag:none}.leaflet-tile::selection{background:0 0}.leaflet-safari .leaflet-tile{image-rendering:-webkit-optimize-contrast}.leaflet-safari .leaflet-tile-container{-webkit-transform-origin:0 0;width:1600px;height:1600px}.leaflet-marker-icon,.leaflet-marker-shadow{display:block}.leaflet-container .leaflet-overlay-pane svg{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{width:auto;padding:0;max-width:none!important;max-height:none!important}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container.leaflet-touch-zoom{-ms-touch-action:pan-x pan-y;touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{-ms-touch-action:pinch-zoom;touch-action:none;touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{-ms-touch-action:none;touch-action:none}.leaflet-container{-webkit-tap-highlight-color:transparent}.leaflet-container a{-webkit-tap-highlight-color:#33b5e566}.leaflet-tile{filter:inherit;visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{box-sizing:border-box;z-index:800;width:0;height:0}.leaflet-overlay-pane svg{-moz-user-select:none}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-vml-shape{width:1px;height:1px}.lvml{behavior:url(#default#VML);display:inline-block;position:absolute}.leaflet-control{z-index:800;pointer-events:visiblePainted;pointer-events:auto;position:relative}.leaflet-top,.leaflet-bottom{z-index:1000;pointer-events:none;position:absolute}.leaflet-top{top:0}.leaflet-right{right:0}.leaflet-bottom{bottom:0}.leaflet-left{left:0}.leaflet-control{float:left;clear:both}.leaflet-right .leaflet-control{float:right}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-right .leaflet-control{margin-right:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{-webkit-transition:-webkit-transform .25s cubic-bezier(0,0,.25,1);-moz-transition:-moz-transform .25s cubic-bezier(0,0,.25,1);transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-tile,.leaflet-pan-anim .leaflet-tile{transition:none}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:-webkit-grab;cursor:-moz-grab;cursor:grab}.leaflet-crosshair,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging .leaflet-grab,.leaflet-dragging .leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:move;cursor:-webkit-grabbing;cursor:-moz-grabbing;cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:visiblePainted;pointer-events:auto}.leaflet-container{outline-offset:1px;background:#ddd}.leaflet-container a{color:#0078a8}.leaflet-zoom-box{background:#ffffff80;border:2px dotted #38f}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:.75rem;line-height:1.5}.leaflet-bar{border-radius:4px;box-shadow:0 1px 5px #000000a6}.leaflet-bar a{text-align:center;color:#000;background-color:#fff;border-bottom:1px solid #ccc;width:26px;height:26px;line-height:26px;text-decoration:none;display:block}.leaflet-bar a,.leaflet-control-layers-toggle{background-position:50%;background-repeat:no-repeat;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus{background-color:#f4f4f4}.leaflet-bar a:first-child{border-top-left-radius:4px;border-top-right-radius:4px}.leaflet-bar a:last-child{border-bottom:none;border-bottom-right-radius:4px;border-bottom-left-radius:4px}.leaflet-bar a.leaflet-disabled{cursor:default;color:#bbb;background-color:#f4f4f4}.leaflet-touch .leaflet-bar a{width:30px;height:30px;line-height:30px}.leaflet-touch .leaflet-bar a:first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-touch .leaflet-bar a:last-child{border-bottom-right-radius:2px;border-bottom-left-radius:2px}.leaflet-control-zoom-in,.leaflet-control-zoom-out{text-indent:1px;font:700 18px Lucida Console,Monaco,monospace}.leaflet-touch .leaflet-control-zoom-in,.leaflet-touch .leaflet-control-zoom-out{font-size:22px}.leaflet-control-layers{background:#fff;border-radius:5px;box-shadow:0 1px 5px #0006}.leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAQAAAADQ4RFAAACf0lEQVR4AY1UM3gkARTePdvdoTxXKc+qTl3aU5U6b2Kbkz3Gtq3Zw6ziLGNPzrYx7946Tr6/ee/XeCQ4D3ykPtL5tHno4n0d/h3+xfuWHGLX81cn7r0iTNzjr7LrlxCqPtkbTQEHeqOrTy4Yyt3VCi/IOB0v7rVC7q45Q3Gr5K6jt+3Gl5nCoDD4MtO+j96Wu8atmhGqcNGHObuf8OM/x3AMx38+4Z2sPqzCxRFK2aF2e5Jol56XTLyggAMTL56XOMoS1W4pOyjUcGGQdZxU6qRh7B9Zp+PfpOFlqt0zyDZckPi1ttmIp03jX8gyJ8a/PG2yutpS/Vol7peZIbZcKBAEEheEIAgFbDkz5H6Zrkm2hVWGiXKiF4Ycw0RWKdtC16Q7qe3X4iOMxruonzegJzWaXFrU9utOSsLUmrc0YjeWYjCW4PDMADElpJSSQ0vQvA1Tm6/JlKnqFs1EGyZiFCqnRZTEJJJiKRYzVYzJck2Rm6P4iH+cmSY0YzimYa8l0EtTODFWhcMIMVqdsI2uiTvKmTisIDHJ3od5GILVhBCarCfVRmo4uTjkhrhzkiBV7SsaqS+TzrzM1qpGGUFt28pIySQHR6h7F6KSwGWm97ay+Z+ZqMcEjEWebE7wxCSQwpkhJqoZA5ivCdZDjJepuJ9IQjGGUmuXJdBFUygxVqVsxFsLMbDe8ZbDYVCGKxs+W080max1hFCarCfV+C1KATwcnvE9gRRuMP2prdbWGowm1KB1y+zwMMENkM755cJ2yPDtqhTI6ED1M/82yIDtC/4j4BijjeObflpO9I9MwXTCsSX8jWAFeHr05WoLTJ5G8IQVS/7vwR6ohirYM7f6HzYpogfS3R2OAAAAAElFTkSuQmCC);width:36px;height:36px}.leaflet-retina .leaflet-control-layers-toggle{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAQAAABvcdNgAAAEsklEQVR4AWL4TydIhpZK1kpWOlg0w3ZXP6D2soBtG42jeI6ZmQTHzAxiTbSJsYLjO9HhP+WOmcuhciVnmHVQcJnp7DFvScowZorad/+V/fVzMdMT2g9Cv9guXGv/7pYOrXh2U+RRR3dSd9JRx6bIFc/ekqHI29JC6pJ5ZEh1yWkhkbcFeSjxgx3L2m1cb1C7bceyxA+CNjT/Ifff+/kDk2u/w/33/IeCMOSaWZ4glosqT3DNnNZQ7Cs58/3Ce5HL78iZH/vKVIaYlqzfdLu8Vi7dnvUbEza5Idt36tquZFldl6N5Z/POLof0XLK61mZCmJSWjVF9tEjUluu74IUXvgttuVIHE7YxSkaYhJZam7yiM9Pv82JYfl9nptxZaxMJE4YSPty+vF0+Y2up9d3wwijfjZbabqm/3bZ9ecKHsiGmRflnn1MW4pjHf9oLufyn2z3y1D6n8g8TZhxyzipLNPnAUpsOiuWimg52psrTZYnOWYNDTMuWBWa0tJb4rgq1UvmutpaYEbZlwU3CLJm/ayYjHW5/h7xWLn9Hh1vepDkyf7dE7MtT5LR4e7yYpHrkhOUpEfssBLq2pPhAqoSWKUkk7EDqkmK6RrCEzqDjhNDWNE+XSMvkJRDWlZTmCW0l0PHQGRZY5t1L83kT0Y3l2SItk5JAWHl2dCOBm+fPu3fo5/3v61RMCO9Jx2EEYYhb0rmNQMX/vm7gqOEJLcXTGw3CAuRNeyaPWwjR8PRqKQ1PDA/dpv+on9Shox52WFnx0KY8onHayrJzm87i5h9xGw/tfkev0jGsQizqezUKjk12hBMKJ4kbCqGPVNXudyyrShovGw5CgxsRICxF6aRmSjlBnHRzg7Gx8fKqEubI2rahQYdR1YgDIRQO7JvQyD52hoIQx0mxa0ODtW2Iozn1le2iIRdzwWewedyZzewidueOGqlsn1MvcnQpuVwLGG3/IR1hIKxCjelIDZ8ldqWz25jWAsnldEnK0Zxro19TGVb2ffIZEsIO89EIEDvKMPrzmBOQcKQ+rroye6NgRRxqR4U8EAkz0CL6uSGOm6KQCdWjvjRiSP1BPalCRS5iQYiEIvxuBMJEWgzSoHADcVMuN7IuqqTeyUPq22qFimFtxDyBBJEwNyt6TM88blFHao/6tWWhuuOM4SAK4EI4QmFHA+SEyWlp4EQoJ13cYGzMu7yszEIBOm2rVmHUNqwAIQabISNMRstmdhNWcFLsSm+0tjJH1MdRxO5Nx0WDMhCtgD6OKgZeljJqJKc9po8juskR9XN0Y1lZ3mWjLR9JCO1jRDMd0fpYC2VnvjBSEFg7wBENc0R9HFlb0xvF1+TBEpF68d+DHR6IOWVv2BECtxo46hOFUBd/APU57WIoEwJhIi2CdpyZX0m93BZicktMj1AS9dClteUFAUNUIEygRZCtik5zSxI9MubTBH1GOiHsiLJ3OCoSZkILa9PxiN0EbvhsAo8tdAf9Seepd36lGWHmtNANTv5Jd0z4QYyeo/UEJqxKRpg5LZx6btLPsOaEmdMyxYdlc8LMaJnikDlhclqmPiQnTEpLUIZEwkRagjYkEibQErwhkTAKCLQEbUgkzJQWc/0PstHHcfEdQ+UAAAAASUVORK5CYII=);background-size:26px 26px}.leaflet-touch .leaflet-control-layers-toggle{width:44px;height:44px}.leaflet-control-layers .leaflet-control-layers-list,.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-expanded{color:#333;background:#fff;padding:6px 10px 6px 6px}.leaflet-control-layers-scrollbar{padding-right:5px;overflow:hidden scroll}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{font-size:1.08333em;display:block}.leaflet-control-layers-separator{border-top:1px solid #ddd;height:0;margin:5px -10px 5px -6px}.leaflet-default-icon-path{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=)}.leaflet-container .leaflet-control-attribution{background:#fffc;margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{color:#333;padding:0 5px;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{width:1em;height:.6669em;vertical-align:baseline!important;display:inline!important}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{white-space:nowrap;box-sizing:border-box;text-shadow:1px 1px #fff;background:#fffc;border:2px solid #777;border-top:none;padding:2px 5px 1px;line-height:1.1}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-touch .leaflet-control-attribution,.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{box-shadow:none}.leaflet-touch .leaflet-control-layers,.leaflet-touch .leaflet-bar{background-clip:padding-box;border:2px solid #0003}.leaflet-popup{text-align:center;margin-bottom:20px;position:absolute}.leaflet-popup-content-wrapper{text-align:left;border-radius:12px;padding:1px}.leaflet-popup-content{min-height:1px;margin:13px 24px 13px 20px;font-size:1.08333em;line-height:1.3}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{pointer-events:none;width:40px;height:20px;margin-top:-1px;margin-left:-20px;position:absolute;left:50%;overflow:hidden}.leaflet-popup-tip{pointer-events:auto;width:17px;height:17px;margin:-10px auto 0;padding:1px;transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{color:#333;background:#fff;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{text-align:center;color:#757575;background:0 0;border:none;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;text-decoration:none;position:absolute;top:0;right:0}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-oldie .leaflet-popup-content-wrapper{-ms-zoom:1}.leaflet-oldie .leaflet-popup-tip{-ms-filter:\"progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)\";width:24px;filter:progid:DXImageTransform.Microsoft.Matrix(M11=.707107, M12=.707107, M21=-.707107, M22=.707107);margin:0 auto}.leaflet-oldie .leaflet-control-zoom,.leaflet-oldie .leaflet-control-layers,.leaflet-oldie .leaflet-popup-content-wrapper,.leaflet-oldie .leaflet-popup-tip{border:1px solid #999}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{color:#222;white-space:nowrap;-webkit-user-select:none;user-select:none;pointer-events:none;background-color:#fff;border:1px solid #fff;border-radius:3px;padding:6px;position:absolute;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{pointer-events:none;content:\"\";background:0 0;border:6px solid #0000;position:absolute}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-bottom:before,.leaflet-tooltip-top:before{margin-left:-6px;left:50%}.leaflet-tooltip-top:before{border-top-color:#fff;margin-bottom:-12px;bottom:0}.leaflet-tooltip-bottom:before{border-bottom-color:#fff;margin-top:-12px;margin-left:-6px;top:0}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{margin-top:-6px;top:50%}.leaflet-tooltip-left:before{border-left-color:#fff;margin-right:-12px;right:0}.leaflet-tooltip-right:before{border-right-color:#fff;margin-left:-12px;left:0}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}}";
// node_modules/@bufbuild/protobuf/dist/esm/is-message.js
function me(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
// node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var h;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(h ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
var he = 4294967296;
function g(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= he && (i += r / he | 0, r %= he);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? ve(r, i) : _e(r, i);
}
function ge(e, t) {
	let n = _e(e, t), r = n.hi & 0x80000000;
	r && (n = ve(n.lo, n.hi));
	let i = _(n.lo, n.hi);
	return r ? "-" + i : i;
}
function _(e, t) {
	if ({lo: e, hi: t} = v(e, t), t <= 2097151) return String(he * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + ye(o) + ye(a);
}
function v(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function _e(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function ve(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, _e(e, t);
}
var ye = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
}, y = /*@__PURE__*/ b();
function b() {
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
			return typeof e != "string" && (e = e.toString()), be(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), xe(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), be(e), g(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), xe(e), g(e);
		},
		dec(e, t) {
			return ge(e, t);
		},
		uDec(e, t) {
			return _(e, t);
		}
	};
}
function be(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function xe(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/scalar.js
function Se(e, t) {
	switch (e) {
		case h.STRING: return "";
		case h.BOOL: return !1;
		case h.DOUBLE:
		case h.FLOAT: return 0;
		case h.INT64:
		case h.UINT64:
		case h.SFIXED64:
		case h.FIXED64:
		case h.SINT64: return t ? "0" : y.zero;
		case h.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/unsafe.js
function Ce(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, "__proto__", {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/guard.js
function we(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/wrappers.js
function Te(e) {
	let t = e.fields[0];
	return De(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
var Ee = /*@__PURE__*/ new Set([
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
function De(e) {
	return Ee.has(e);
}
// node_modules/@bufbuild/protobuf/dist/esm/create.js
var Oe = 999, ke = 998, Ae = 2;
function je(e, t) {
	return me(t, e) ? t : Ne(e)(t);
}
var Me = /* @__PURE__ */ new WeakMap();
function Ne(e) {
	let t = Me.get(e);
	return t === void 0 && (t = Re(e), Me.set(e, t)), t;
}
var Pe = 0, Fe = 1, Ie = 2, Le = 3;
function Re(e) {
	let t = e.typeName, { properties: n, prototype: r } = ze(e);
	return (e) => {
		let i;
		r === void 0 ? i = { $typeName: t } : (i = Object.create(r), i.$typeName = t);
		for (let t = 0; t < n.length; t++) {
			let r = n[t], a = r.name, o = e?.[a];
			switch (r.kind) {
				case Pe:
					o == null ? r.constant !== void 0 && (i[a] = r.constant) : i[a] = r.convert === void 0 ? o : r.convert(o);
					break;
				case Fe:
					i[a] = r.convert !== void 0 && Array.isArray(o) ? o.map(r.convert) : o ?? [];
					break;
				case Ie:
					if (r.convert === void 0 || !we(o)) i[a] = o ?? {};
					else {
						let e = {}, t = Object.keys(o);
						for (let n = 0; n < t.length; n++) Ce(e, t[n], r.convert(o[t[n]]));
						i[a] = e;
					}
					break;
				case Le: {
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
function ze(e) {
	let t = [], n = {}, r = Ue(e);
	for (let i of e.members) {
		let e = i.localName;
		if (i.kind == "oneof") t.push({
			name: e,
			kind: Le,
			constant: void 0,
			convert: Be(i)
		});
		else switch (i.fieldKind) {
			case "message":
				t.push({
					name: e,
					kind: Pe,
					constant: void 0,
					convert: Ve(i)
				});
				break;
			case "list":
				t.push({
					name: e,
					kind: Fe,
					constant: void 0,
					convert: i.listKind == "message" ? Ve(i) ?? ((e) => e) : i.scalar == h.BYTES ? He : void 0
				});
				break;
			case "map":
				t.push({
					name: e,
					kind: Ie,
					constant: void 0,
					convert: i.mapKind == "message" ? Ve(i) ?? ((e) => e) : i.scalar == h.BYTES ? He : void 0
				});
				break;
			default: {
				let a = We(i);
				t.push({
					name: e,
					kind: Pe,
					constant: i.presence == Ae ? a : void 0,
					convert: i.fieldKind == "scalar" && i.scalar == h.BYTES ? He : void 0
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
function Be(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.fields) {
		let e;
		n.fieldKind == "message" ? e = Ve(n) : n.fieldKind == "scalar" && n.scalar == h.BYTES && (e = He), t.set(n.localName, e ?? ((e) => e));
	}
	return t;
}
function Ve(e) {
	if (e.fieldKind == "message" && !e.oneof && Te(e.message)) return e.message.fields[0].scalar == h.BYTES ? He : void 0;
	if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return;
	let t = e.message, n;
	return (e) => !we(e) || me(e, t) ? e : (n ??= Ne(t), n(e));
}
function He(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function Ue(e) {
	switch (e.file.edition) {
		case Oe: return !1;
		case ke: return !0;
		default: return e.fields.some((e) => e.presence != Ae && e.fieldKind != "message" && !e.oneof);
	}
}
function We(e) {
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? Se(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/error.js
var Ge = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
}, Ke;
function qe(e) {
	Ke = Object.assign(Object.assign({}, e), { encodeUtf8Into: e.encodeUtf8Into ?? Ye(e.encodeUtf8.bind(e)) });
}
function Je() {
	if (!Ke) {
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
		a && (i.checkUtf8 = (e) => a.call(e)), qe(i);
	}
	return Ke;
}
function Ye(e) {
	return (t, n) => {
		let r = e(t);
		return n.set(r), { written: r.byteLength };
	};
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var Xe;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(Xe ||= {});
var Ze = class {
	constructor(e) {
		this.stackPos = [], this.encodeUtf8Into = e ? Ye(e) : Je().encodeUtf8Into, this.buffer = et, this.viewCache = tt, this.pos = 0;
	}
	ensureCapacity(e) {
		let t = this.pos + e;
		if (t > this.buffer.length) {
			let e = this.buffer.length || Qe;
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
		return this.stackPos.push(this.pos), this.ensureCapacity($e), this.buffer[this.pos++] = 0, this;
	}
	join() {
		let e = this.stackPos.pop();
		if (e === void 0) throw Error("invalid state, fork stack empty");
		let t = this.pos - e - $e, n = rt(t);
		return n > $e && (this.ensureCapacity(n - $e), this.buffer.copyWithin(e + n, e + $e, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
	}
	uint32(e) {
		if (at(e), this.ensureCapacity(5), e < 128) return this.buffer[this.pos++] = e, this;
		for (; e > 127;) this.buffer[this.pos++] = e & 127 | 128, e >>>= 7;
		return this.buffer[this.pos++] = e, this;
	}
	int32(e) {
		if (it(e), e >= 0) return this.uint32(e);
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
		if (t <= nt) {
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
		let n = rt(t), r = this.buffer, i = this.pos, { written: a } = this.encodeUtf8Into(e, r.subarray(i + n)), o = rt(a);
		return o != n && r.copyWithin(i + o, i + n, i + n + a), this.uint32(a), this.pos += a, this;
	}
	float(e) {
		return ot(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
	}
	double(e) {
		return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
	}
	fixed32(e) {
		return at(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
	}
	sfixed32(e) {
		return it(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
	}
	sint32(e) {
		return it(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	sfixed64(e) {
		let t = y.enc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	fixed64(e) {
		let t = y.uEnc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	int64(e) {
		let t = y.enc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	sint64(e) {
		let t = y.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, i = (t.hi << 1 | t.lo >>> 31) ^ n;
		return this.writeVarint64(r, i);
	}
	uint64(e) {
		let t = y.uEnc(e);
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
}, Qe = 128, $e = 1, et = /* @__PURE__ */ new Uint8Array(), tt = new DataView(et.buffer), nt = 32;
function rt(e) {
	return e < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5;
}
function it(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > 0x7fffffff || e < -0x80000000) throw Error("invalid int32: " + e);
}
function at(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > 0xffffffff || e < 0) throw Error("invalid uint32: " + e);
}
function ot(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) throw Error("invalid float32: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/message.js
var st = 0;
function ct(e) {
	if (lt(e)) return {
		toMessage: (e) => ut(e),
		toLocal: (e) => dt(e)
	};
	if (e.fieldKind == "message" && !e.oneof && Te(e.message)) {
		let t = e.message, n = t.fields[0].localName;
		return {
			toMessage: (e) => {
				let r = je(t);
				return e !== void 0 && (r[n] = e), r;
			},
			toLocal: (e) => e[n]
		};
	}
	let t = e.message;
	return {
		toMessage: (e) => e === void 0 ? je(t) : e,
		toLocal: (e) => e
	};
}
function lt(e) {
	return e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value";
}
function ut(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (we(e)) for (let n of Object.keys(e)) Ce(t.fields, n, pt(e[n]));
	return t;
}
function dt(e) {
	let t = {};
	for (let n of Object.keys(e.fields)) Ce(t, n, ft(e.fields[n]));
	return t;
}
function ft(e) {
	switch (e.kind.case) {
		case "structValue": return dt(e.kind.value);
		case "listValue": return e.kind.value.values.map(ft);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function pt(e) {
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
			value: st
		};
		else if (Array.isArray(e)) {
			let n = {
				$typeName: "google.protobuf.ListValue",
				values: []
			};
			if (Array.isArray(e)) for (let t of e) n.values.push(pt(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: ut(e)
		};
	}
	return t;
}
// node_modules/@bufbuild/protobuf/dist/esm/to-binary.js
var x = 2, mt = 3, ht = { writeUnknownFields: !0 };
function gt(e) {
	return e ? Object.assign(Object.assign({}, ht), e) : ht;
}
function _t(e, t, n) {
	let r = new Ze();
	return yt(e)(r, gt(n), t), r.finish();
}
var vt = /* @__PURE__ */ new WeakMap();
function yt(e) {
	let t = vt.get(e);
	return t === void 0 && (t = bt(e)), t;
}
function bt(e) {
	let t = e.typeName, n = e.fields.concat().sort((e, t) => e.number - t.number), r = n[0], i = [], a = (e, n, a) => {
		if (a.$typeName !== t && r !== void 0) throw new Ge(r, `cannot use ${r} with message ${a.$typeName}`, "ForeignFieldError");
		for (let t = 0; t < i.length; t++) i[t](e, n, a);
		let o = a.$unknown;
		if (o !== void 0 && n.writeUnknownFields) for (let t = 0; t < o.length; t++) {
			let { no: n, wireType: r, data: i } = o[t];
			e.tag(n, r).raw(i);
		}
	};
	vt.set(e, a);
	for (let e of n) i.push(xt(e));
	return a;
}
function xt(e) {
	switch (e.fieldKind) {
		case "message":
		case "scalar":
		case "enum": return St(e);
		case "list": return wt(e);
		case "map": return Tt(e);
	}
}
function St(e) {
	let t = Ct(e), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i, a) => {
			let o = a[r];
			o.case === n && t(e, i, o.value);
		};
	}
	if (e.presence != x) {
		let r = e.presence == mt ? `cannot encode ${e} to binary: required field not set` : void 0;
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
		case h.BOOL: return (e, r, i) => {
			let a = i[n];
			a !== !1 && t(e, r, a);
		};
		case h.STRING: return (e, r, i) => {
			let a = i[n];
			a !== "" && t(e, r, a);
		};
		case h.BYTES: return (e, r, i) => {
			let a = i[n];
			(!(a instanceof Uint8Array) || a.byteLength > 0) && t(e, r, a);
		};
		case h.DOUBLE:
		case h.FLOAT: return (e, r, i) => {
			let a = i[n];
			Object.is(a, 0) || t(e, r, a);
		};
		default: return (e, r, i) => {
			let a = i[n];
			a != 0 && t(e, r, a);
		};
	}
}
function Ct(e) {
	switch (e.fieldKind) {
		case "message": {
			let { toMessage: t } = ct(e), n = At(e);
			return (e, r, i) => {
				n(e, r, t(i));
			};
		}
		case "scalar":
		case "enum": {
			let t = e.fieldKind == "enum" ? h.INT32 : e.scalar, n = e.number, r = jt(t), i = Ot(t, e.parent.typeName, e.name);
			return (e, t, a) => {
				e.tag(n, r), i(e, a);
			};
		}
	}
}
function wt(e) {
	let t = e.localName, n = e.number;
	switch (e.listKind) {
		case "message": {
			let { toMessage: n } = ct(e), r = At(e);
			return (e, i, a) => {
				let o = a[t];
				for (let t = 0; t < o.length; t++) r(e, i, n(o[t]));
			};
		}
		case "scalar":
		case "enum": {
			let r = e.listKind == "enum" ? h.INT32 : e.scalar, i = Ot(r, e.parent.typeName, e.name);
			if (e.packed) return (e, r, a) => {
				let o = a[t];
				if (o.length != 0) {
					e.tag(n, Xe.LengthDelimited).fork();
					for (let t = 0; t < o.length; t++) i(e, o[t]);
					e.join();
				}
			};
			let a = jt(r);
			return (e, r, o) => {
				let s = o[t];
				for (let t = 0; t < s.length; t++) e.tag(n, a), i(e, s[t]);
			};
		}
	}
}
function Tt(e) {
	let t = e.localName, n = e.number, r = Et(e);
	if (e.mapKind == "message") {
		let { toMessage: i } = ct(e), a = yt(e.message);
		return (e, o, s) => {
			let c = s[t], l = Object.keys(c);
			for (let t = 0; t < l.length; t++) {
				let s = l[t];
				e.tag(n, Xe.LengthDelimited).fork(), r(e, s), e.tag(2, Xe.LengthDelimited).fork(), a(e, o, i(c[s])), e.join(), e.join();
			}
		};
	}
	let i = e.mapKind == "enum" ? h.INT32 : e.scalar, a = jt(i), o = Ot(i, e.parent.typeName, e.name);
	return (e, i, s) => {
		let c = s[t], l = Object.keys(c);
		for (let t = 0; t < l.length; t++) {
			let i = l[t];
			e.tag(n, Xe.LengthDelimited).fork(), r(e, i), e.tag(2, a), o(e, c[i]), e.join();
		}
	};
}
function Et(e) {
	let t = jt(e.mapKey), n = Ot(e.mapKey, e.parent.typeName, e.name), r = Dt(e.mapKey);
	return (e, i) => {
		e.tag(1, t), n(e, r(i));
	};
}
function Dt(e) {
	switch (e) {
		case h.STRING: return (e) => e;
		case h.BOOL: return (e) => e === "true" || e !== "false" && e;
		case h.UINT64:
		case h.FIXED64: return (e) => {
			try {
				return y.uParse(e);
			} catch {
				return e;
			}
		};
		case h.INT64:
		case h.SFIXED64:
		case h.SINT64: return (e) => {
			try {
				return y.parse(e);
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
function Ot(e, t, n) {
	let r = kt(e);
	return (e, i) => {
		try {
			r(e, i);
		} catch (e) {
			throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
		}
	};
}
function kt(e) {
	switch (e) {
		case h.STRING: return (e, t) => e.string(t);
		case h.BOOL: return (e, t) => e.bool(t);
		case h.DOUBLE: return (e, t) => e.double(t);
		case h.FLOAT: return (e, t) => e.float(t);
		case h.INT32: return (e, t) => e.int32(t);
		case h.INT64: return (e, t) => e.int64(t);
		case h.UINT64: return (e, t) => e.uint64(t);
		case h.FIXED64: return (e, t) => e.fixed64(t);
		case h.BYTES: return (e, t) => e.bytes(t);
		case h.FIXED32: return (e, t) => e.fixed32(t);
		case h.SFIXED32: return (e, t) => e.sfixed32(t);
		case h.SFIXED64: return (e, t) => e.sfixed64(t);
		case h.SINT64: return (e, t) => e.sint64(t);
		case h.UINT32: return (e, t) => e.uint32(t);
		case h.SINT32: return (e, t) => e.sint32(t);
	}
}
function At(e) {
	let t = e.number, n = yt(e.message);
	return e.delimitedEncoding ? (e, r, i) => {
		e.tag(t, Xe.StartGroup), n(e, r, i), e.tag(t, Xe.EndGroup);
	} : (e, r, i) => {
		e.tag(t, Xe.LengthDelimited).fork(), n(e, r, i), e.join();
	};
}
function jt(e) {
	switch (e) {
		case h.BYTES:
		case h.STRING: return Xe.LengthDelimited;
		case h.DOUBLE:
		case h.FIXED64:
		case h.SFIXED64: return Xe.Bit64;
		case h.FIXED32:
		case h.SFIXED32:
		case h.FLOAT: return Xe.Bit32;
		default: return Xe.Varint;
	}
}
h.INT64, h.UINT64, h.FIXED64, h.SFIXED64, h.SINT64, h.FLOAT, h.DOUBLE;
var S = (e, t = {}, ...n) => {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e === "class" ? r.className = n : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n != null && r.setAttribute(e, n);
	for (let e of n) e != null && r.append(e);
	return r;
}, Mt = (e) => Object.assign(Error(e), { de: !0 }), Nt = Object.create, Pt = Object.defineProperty, Ft = Object.getOwnPropertyDescriptor, It = Object.getOwnPropertyNames, Lt = Object.getPrototypeOf, C = Object.prototype.hasOwnProperty, w = (e, t) => function() {
	return t || (0, e[It(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, Rt = (e) => {
	let t = {};
	for (var n in e) Pt(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, zt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = It(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !C.call(e, s) && s !== n && Pt(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Ft(t, s)) || r.enumerable
	});
	return e;
}, Bt = (e, t, n) => (n = e == null ? {} : Nt(Lt(e)), zt(t || !e || !e.__esModule ? Pt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Vt = () => "browser", T = (e) => String(e), Ht = (e) => typeof e == "string" ? e : e instanceof Error ? e.stack || e.message : (() => {
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
})(), Ut = (e, ...t) => t.map(Ht).join(" "), Wt = { isNativeError: (e) => e instanceof Error }, Gt = [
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
typeof Int32Array < "u" && (Gt = new Int32Array(Gt));
var Kt = (e, t) => {
	let n = t === void 0 ? 65535 : ~~t;
	for (let t = 0; t < e.length; t++) n = (Gt[(n >> 8 ^ e[t]) & 255] ^ n << 8) & 65535;
	return n;
}, qt = Object.defineProperty, E = (e) => {
	let t = {};
	for (var n in e) qt(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
};
function Jt(e) {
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
var Yt = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function Xt(e) {
	return Yt.has(e) ? e + "$" : e;
}
function Zt() {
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
function Qt(e, t, n) {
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
var $t = 4294967296;
function en(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= $t && (i += r / $t | 0, r %= $t);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? on(r, i) : an(r, i);
}
function tn(e, t) {
	let n = an(e, t), r = n.hi & 0x80000000;
	r && (n = on(n.lo, n.hi));
	let i = nn(n.lo, n.hi);
	return r ? "-" + i : i;
}
function nn(e, t) {
	if ({lo: e, hi: t} = rn(e, t), t <= 2097151) return String($t * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + sn(o) + sn(a);
}
function rn(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function an(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function on(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, an(e, t);
}
var sn = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function cn(e, t) {
	if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function ln() {
	let e = this.buf[this.pos++], t = e & 127;
	if (!(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
var D = /* @__PURE__ */ un();
function un() {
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
			return typeof e != "string" && (e = e.toString()), O(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), dn(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), O(e), en(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), dn(e), en(e);
		},
		dec(e, t) {
			return tn(e, t);
		},
		uDec(e, t) {
			return nn(e, t);
		}
	};
}
function O(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function dn(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
var k;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(k ||= {});
function fn(e, t) {
	switch (e) {
		case k.STRING: return "";
		case k.BOOL: return !1;
		case k.DOUBLE:
		case k.FLOAT: return 0;
		case k.INT64:
		case k.UINT64:
		case k.SFIXED64:
		case k.FIXED64:
		case k.SINT64: return t ? "0" : D.zero;
		case k.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function pn(e, t) {
	switch (e) {
		case k.BOOL: return t === !1;
		case k.STRING: return t === "";
		case k.BYTES: return t instanceof Uint8Array && !t.byteLength;
		default: return t == 0;
	}
}
var mn = 2, hn = Symbol.for("reflect unsafe local");
function gn(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function _n(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != mn) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !pn(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function vn(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function yn(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function bn(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function xn(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != mn) delete e[n];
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
		case "scalar": e[n] = fn(t.scalar, t.longAsString);
	}
}
function Sn(e) {
	for (let t of e.field) vn(t, "jsonName") || (t.jsonName = Jt(t.name));
	e.nestedType.forEach(Sn);
}
function Cn(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function wn(e, t) {
	switch (e) {
		case k.STRING: return t;
		case k.BYTES: {
			let n = Tn(t);
			if (n === !1) throw Error(`cannot parse ${k[e]} default value: ${t}`);
			return n;
		}
		case k.INT64:
		case k.SFIXED64:
		case k.SINT64: return D.parse(t);
		case k.UINT64:
		case k.FIXED64: return D.uParse(t);
		case k.DOUBLE:
		case k.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case k.BOOL: return t === "true";
		case k.INT32:
		case k.UINT32:
		case k.SINT32:
		case k.FIXED32:
		case k.SFIXED32: return parseInt(t, 10);
	}
}
function Tn(e) {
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
function* A(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* A(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* A(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
function En(...e) {
	let t = Dn();
	if (!e.length) return t;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let n of e[0].file) Kn(n, t);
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
		for (let e of [n, ...a(n)].reverse()) Kn(e, t);
	} else for (let n of e) for (let e of n.files) t.addFile(e);
	return t;
}
function Dn() {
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
			if (n.set(e.proto.name, e), !t) for (let t of A(e)) this.add(t);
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
var On = 998, kn = 999, An = 9, jn = 10, Mn = 11, Nn = 12, Pn = 14, Fn = 3, In = 2, Ln = 1, Rn = 0, zn = 1, Bn = 2, Vn = 3, Hn = 1, Un = 2, Wn = 1, Gn = {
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
function Kn(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: tr(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: nr(e, t),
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
			mr(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) Yn(r, n, void 0, t);
	for (let r of e.messageType) Xn(r, n, void 0, t, i);
	for (let r of e.service) Zn(r, n, t);
	qn(n, t);
	for (let e of r.values()) Jn(e, t, i);
	for (let e of n.messages) Jn(e, t, i), qn(e, t);
	t.addFile(n, !0);
}
function qn(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = er(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = er(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) qn(n, t);
	}
}
function Jn(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => $n(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = sr(a, r), s = er(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) Jn(r, t, n);
}
function Yn(e, t, n, r) {
	let i = rr(e.name, e.value), a = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: ar(e, n, t),
		value: {},
		values: [],
		sharedPrefix: i,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	a.open = dr(a), r.add(a);
	for (let t of e.value) {
		let e = t.name;
		a.values.push(a.value[t.number] = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: a,
			name: e,
			localName: Xt(i == null ? e : e.substring(i.length)),
			number: t.number,
			toString() {
				return `enum value ${a.typeName}.${e}`;
			}
		});
	}
	(n?.nestedEnums ?? t.enums).push(a);
}
function Xn(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: ar(e, n, t),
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
	for (let n of e.enumType) Yn(n, t, a, r);
	for (let n of e.nestedType) Xn(n, t, a, r, i);
}
function Zn(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: ar(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = Qn(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function Qn(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(or(e.inputType)), a = n.getMessage(or(e.outputType));
	mr(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), mr(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: Xt(o.length ? Xt(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? Rn,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function $n(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: Xt(Jt(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function er(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: cr(e, r, a, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	};
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = ar(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, o.toString = () => `extension ${a}`;
		let s = n.getMessage(or(e.extendee));
		mr(s, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = s;
	} else {
		let n = t;
		mr(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? Jt(e.name) : Xt(Jt(e.name)), o.jsonName = e.jsonName, o.toString = () => `field ${n.typeName}.${e.name}`;
	}
	let s = e.label, c = e.type, l = e.options?.jstype;
	if (s === Fn) {
		let r = c == Mn ? i?.get(or(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = ur(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", c) {
			case Mn:
			case jn:
				o.listKind = "message", o.message = n.getMessage(or(e.typeName)), mr(o.message), o.delimitedEncoding = fr(e, t);
				break;
			case Pn:
				o.listKind = "enum", o.enum = n.getEnum(or(e.typeName)), mr(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = c, o.longAsString = l == Ln;
		}
		return o.packed = lr(e, t), o;
	}
	switch (c) {
		case Mn:
		case jn:
			o.fieldKind = "message", o.message = n.getMessage(or(e.typeName)), mr(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = fr(e, t), o.getDefaultValue = () => void 0;
			break;
		case Pn: {
			let t = n.getEnum(or(e.typeName));
			mr(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(or(e.typeName)), o.getDefaultValue = () => vn(e, "defaultValue") ? Cn(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = c, o.longAsString = l == Ln, o.getDefaultValue = () => vn(e, "defaultValue") ? wn(c, e.defaultValue) : void 0;
	}
	return o;
}
function tr(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return On;
		case "proto3": return kn;
		case "editions":
			if (e.edition in Gn) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function nr(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function rr(e, t) {
	let n = ir(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function ir(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function ar(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function or(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function sr(e, t) {
	if (!vn(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return mr(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function cr(e, t, n, r) {
	if (e.label == In) return Vn;
	if (e.label == Fn) return Bn;
	if (t || e.proto3Optional || n) return zn;
	let i = pr("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == Bn && (e.type == Mn || e.type == jn) ? zn : i;
}
function lr(e, t) {
	if (e.label != Fn) return !1;
	switch (e.type) {
		case An:
		case Nn:
		case jn:
		case Mn: return !1;
	}
	let n = e.options;
	return n && vn(n, "packed") ? n.packed : Hn == pr("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function ur(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return mr(t && t.fieldKind == "scalar" && t.scalar != k.BYTES && t.scalar != k.FLOAT && t.scalar != k.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function dr(e) {
	return Wn == pr("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function fr(e, t) {
	return e.type == jn || Un == pr("messageEncoding", {
		proto: e,
		parent: t
	});
}
function pr(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return pr(e, t.parent ?? t.file);
		let n = Gn[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return pr(e, t.parent);
}
function mr(e, t) {
	if (!e) throw Error(t);
}
function hr(e) {
	let t = gr(e);
	return t.messageType.forEach(Sn), En(t, () => void 0).getFile(t.name);
}
function gr(e) {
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
		messageType: e.messageType.map(_r),
		enumType: e.enumType.map(br)
	}));
}
function _r(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(vr) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(_r) ?? [],
		enumType: e.enumType?.map(br) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function vr(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? yr(e.options) : void 0 }));
}
function yr(e) {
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
function br(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
function xr(e) {
	let t = Er(), n = e.length * 3 / 4;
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
var Sr, Cr, wr;
function Tr(e) {
	return Sr || (Sr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Cr = Sr.slice(0, -2).concat("-", "_")), e == "url" ? Cr : Sr;
}
function Er() {
	if (!wr) {
		wr = [];
		let e = Tr("std");
		for (let t = 0; t < e.length; t++) wr[e[t].charCodeAt(0)] = t;
		wr[45] = e.indexOf("+"), wr[95] = e.indexOf("/");
	}
	return wr;
}
function Dr(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
var Or = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function kr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ar(e, t) {
	if (kr(e) && hn in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function jr(e, t) {
	if (kr(e) && hn in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function Mr(e, t) {
	return kr(e) && hn in e && "desc" in e && kr(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
var Nr = Symbol.for("@bufbuild/protobuf/text-encoding");
function Pr() {
	if (globalThis[Nr] == null) {
		let e = new globalThis.TextEncoder(), t = new globalThis.TextDecoder();
		globalThis[Nr] = {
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
	return globalThis[Nr];
}
var Fr;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(Fr ||= {});
var Ir = 34028234663852886e22, Lr = -34028234663852886e22, Rr = 0xffffffff, zr = 0x7fffffff, Br = -0x80000000, Vr = class {
	constructor(e = Pr().encodeUtf8) {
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
		for (Wr(e); e > 127;) this.buf.push(e & 127 | 128), e >>>= 7;
		return this.buf.push(e), this;
	}
	int32(e) {
		return Ur(e), cn(e, this.buf), this;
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
		Gr(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
	}
	double(e) {
		let t = /* @__PURE__ */ new Uint8Array(8);
		return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
	}
	fixed32(e) {
		Wr(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
	}
	sfixed32(e) {
		Ur(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
	}
	sint32(e) {
		return Ur(e), e = (e << 1 ^ e >> 31) >>> 0, cn(e, this.buf), this;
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
		return Qt(t.lo, t.hi, this.buf), this;
	}
	sint64(e) {
		let t = D.enc(e), n = t.hi >> 31;
		return Qt(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
	}
	uint64(e) {
		let t = D.uEnc(e);
		return Qt(t.lo, t.hi, this.buf), this;
	}
}, Hr = class {
	constructor(e, t = Pr().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64 = Zt, this.uint32 = ln, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.uint32(), t = e >>> 3, n = e & 7;
		if (t <= 0 || n < 0 || n > 5) throw Error("illegal tag: field no " + t + " wire type " + n);
		return [t, n];
	}
	skip(e, t) {
		let n = this.pos;
		switch (e) {
			case Fr.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case Fr.Bit64: this.pos += 4;
			case Fr.Bit32:
				this.pos += 4;
				break;
			case Fr.LengthDelimited:
				let n = this.uint32();
				this.pos += n;
				break;
			case Fr.StartGroup:
				for (;;) {
					let [e, n] = this.tag();
					if (n === Fr.EndGroup) {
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
function Ur(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > zr || e < Br) throw Error("invalid int32: " + e);
}
function Wr(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > Rr || e < 0) throw Error("invalid uint32: " + e);
}
function Gr(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (Number.isFinite(e) && (e > Ir || e < Lr)) throw Error("invalid float32: " + e);
}
function Kr(e, t) {
	let n = e.fieldKind == "list" ? Ar(t, e) : e.fieldKind == "map" ? jr(t, e) : Yr(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${ei(e)}, got ${Qr(t)}`;
			break;
		case "map":
			r = `expected ${ti(e)}, got ${Qr(t)}`;
			break;
		default: r = Zr(e, t, n);
	}
	return new Or(e, r);
}
function qr(e, t, n) {
	let r = Yr(e, n);
	if (r !== !0) return new Or(e, `list item #${t + 1}: ${Zr(e, n, r)}`);
}
function Jr(e, t, n) {
	let r = Xr(t, e.mapKey);
	if (r !== !0) return new Or(e, `invalid map key: ${Zr({ scalar: e.mapKey }, t, r)}`);
	let i = Yr(e, n);
	if (i !== !0) return new Or(e, `map entry ${Qr(t)}: ${Zr(e, n, i)}`);
}
function Yr(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? Mr(t, e.message) : e.enum.open ? Number.isInteger(t) : e.enum.values.some((e) => e.number === t) : Xr(t, e.scalar);
}
function Xr(e, t) {
	switch (t) {
		case k.DOUBLE: return typeof e == "number";
		case k.FLOAT: return typeof e == "number" ? Number.isNaN(e) || !Number.isFinite(e) ? !0 : e > Ir || e < Lr ? `${e.toFixed()} out of range` : !0 : !1;
		case k.INT32:
		case k.SFIXED32:
		case k.SINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > zr || e < Br ? `${e.toFixed()} out of range` : !0;
		case k.FIXED32:
		case k.UINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > Rr || e < 0 ? `${e.toFixed()} out of range` : !0;
		case k.BOOL: return typeof e == "boolean";
		case k.STRING: return typeof e == "string" ? Pr().checkUtf8(e) || "invalid UTF8" : !1;
		case k.BYTES: return e instanceof Uint8Array;
		case k.INT64:
		case k.SFIXED64:
		case k.SINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return D.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		case k.FIXED64:
		case k.UINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return D.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
	}
}
function Zr(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${Qr(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${$r(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${ni(e.scalar)}` + n;
}
function Qr(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : Ar(e) ? ei(e.field()) : jr(e) ? ti(e.field()) : Mr(e) ? $r(e.desc) : Dr(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function $r(e) {
	return `ReflectMessage (${e.typeName})`;
}
function ei(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${k[e.scalar]})`;
	}
}
function ti(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${k[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${k[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${k[e.mapKey]}, ${k[e.scalar]})`;
	}
}
function ni(e) {
	switch (e) {
		case k.STRING: return "string";
		case k.BOOL: return "boolean";
		case k.INT64:
		case k.SINT64:
		case k.SFIXED64: return "bigint (int64)";
		case k.UINT64:
		case k.FIXED64: return "bigint (uint64)";
		case k.BYTES: return "Uint8Array";
		case k.DOUBLE: return "number (float64)";
		case k.FLOAT: return "number (float32)";
		case k.FIXED32:
		case k.UINT32: return "number (uint32)";
		case k.INT32:
		case k.SFIXED32:
		case k.SINT32: return "number (int32)";
	}
}
function ri(e) {
	return ai(e.$typeName);
}
function ii(e) {
	let t = e.fields[0];
	return ai(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function ai(e) {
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
var oi = 999, si = 998, ci = 2;
function j(e, t) {
	if (Dr(t, e)) return t;
	let n = vi(e);
	return t !== void 0 && li(e, n, t), n;
}
function li(e, t, n) {
	for (let r of e.members) {
		let e = n[r.localName];
		if (e == null) continue;
		let i;
		if (r.kind == "oneof") {
			let t = gn(n, r);
			if (!t) continue;
			i = t, e = yn(n, t);
		} else i = r;
		switch (i.fieldKind) {
			case "message":
				e = pi(i, e);
				break;
			case "scalar":
				e = ui(i, e);
				break;
			case "list":
				e = fi(i, e);
				break;
			case "map": e = di(i, e);
		}
		bn(t, i, e);
	}
	return t;
}
function ui(e, t) {
	return e.scalar == k.BYTES ? mi(t) : t;
}
function di(e, t) {
	if (kr(t)) {
		if (e.scalar == k.BYTES) return hi(t, mi);
		if (e.mapKind == "message") return hi(t, (t) => pi(e, t));
	}
	return t;
}
function fi(e, t) {
	if (Array.isArray(t)) {
		if (e.scalar == k.BYTES) return t.map(mi);
		if (e.listKind == "message") return t.map((t) => pi(e, t));
	}
	return t;
}
function pi(e, t) {
	if (e.fieldKind == "message" && !e.oneof && ii(e.message)) return ui(e.message.fields[0], t);
	if (kr(t)) {
		if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return t;
		if (!Dr(t, e.message)) return j(e.message, t);
	}
	return t;
}
function mi(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function hi(e, t) {
	let n = {};
	for (let r of Object.entries(e)) n[r[0]] = t(r[1]);
	return n;
}
var gi = Symbol(), _i = /* @__PURE__ */ new WeakMap();
function vi(e) {
	let t;
	if (yi(e)) {
		let n = _i.get(e), r, i;
		if (n) ({prototype: r, members: i} = n);
		else {
			r = {}, i = /* @__PURE__ */ new Set();
			for (let t of e.members) t.kind != "oneof" && (t.fieldKind == "scalar" || t.fieldKind == "enum") && t.presence != ci && (i.add(t), r[t.localName] = bi(t));
			_i.set(e, {
				prototype: r,
				members: i
			});
		}
		t = Object.create(r), t.$typeName = e.typeName;
		for (let n of e.members) i.has(n) || (n.kind != "field" || n.fieldKind != "message" && (n.fieldKind != "scalar" && n.fieldKind != "enum" || n.presence == ci)) && (t[n.localName] = bi(n));
	} else {
		t = { $typeName: e.typeName };
		for (let n of e.members) (n.kind == "oneof" || n.presence == ci) && (t[n.localName] = bi(n));
	}
	return t;
}
function yi(e) {
	switch (e.file.edition) {
		case oi: return !1;
		case si: return !0;
		default: return e.fields.some((e) => e.presence != ci && e.fieldKind != "message" && !e.oneof);
	}
}
function bi(e) {
	if (e.kind == "oneof") return { case: void 0 };
	if (e.fieldKind == "list") return [];
	if (e.fieldKind == "map") return {};
	if (e.fieldKind == "message") return gi;
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? fn(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
function xi(e, t, n = !0) {
	return new Si(e, t, n);
}
var Si = class {
	get sortedFields() {
		return this._sortedFields ??= this.desc.fields.concat().sort((e, t) => e.number - t.number);
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[hn] = t ?? j(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return Ci(this.message, e), gn(this.message, e);
	}
	isSet(e) {
		return Ci(this.message, e), _n(this.message, e);
	}
	clear(e) {
		Ci(this.message, e), xn(this.message, e);
	}
	get(e) {
		Ci(this.message, e);
		let t = yn(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[hn] === t || this.lists.set(e, n = new wi(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[hn] === t || this.maps.set(e, r = new Ti(e, t, this.check)), r;
			case "message": return Di(e, t, this.check);
			case "scalar": return t === void 0 ? fn(e.scalar, !1) : Pi(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (Ci(this.message, e), this.check) {
			let n = Kr(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? Ei(e, t) : jr(t) || Ar(t) ? t[hn] : Fi(e, t), bn(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function Ci(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new Or(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var wi = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[hn] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : ki(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new Or(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = qr(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = Oi(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = qr(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(Oi(this._field, e));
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
		for (let e of this._arr) yield ki(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, ki(this._field, this._arr[e], this.check)];
	}
}, Ti = class {
	constructor(e, t, n = !0) {
		this.obj = this[hn] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = Jr(this._field, e, t);
			if (n) throw n;
		}
		return this.obj[Mi(e)] = Ai(this._field, t), this;
	}
	delete(e) {
		let t = Mi(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = this.obj[Mi(e)];
		return t !== void 0 && (t = ji(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, Mi(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield Ni(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [Ni(e[0], this._field.mapKey), ji(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield ji(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function Ei(e, t) {
	return Mr(t) ? ri(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? Li(t.message) : t.message : t;
}
function Di(e, t, n) {
	return t !== void 0 && (ii(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: Pi(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && kr(t) && (t = Ii(t))), new Si(e.message, t, n);
}
function Oi(e, t) {
	return e.listKind == "message" ? Ei(e, t) : Fi(e, t);
}
function ki(e, t, n) {
	return e.listKind == "message" ? Di(e, t, n) : Pi(e, t);
}
function Ai(e, t) {
	return e.mapKind == "message" ? Ei(e, t) : Fi(e, t);
}
function ji(e, t, n) {
	return e.mapKind == "message" ? Di(e, t, n) : t;
}
function Mi(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function Ni(e, t) {
	switch (t) {
		case k.STRING: return e;
		case k.INT32:
		case k.FIXED32:
		case k.UINT32:
		case k.SFIXED32:
		case k.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case k.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case k.UINT64:
		case k.FIXED64:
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
function Pi(e, t) {
	switch (e.scalar) {
		case k.INT64:
		case k.SFIXED64:
		case k.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = D.parse(t));
			break;
		case k.FIXED64:
		case k.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = D.uParse(t));
	}
	return t;
}
function Fi(e, t) {
	switch (e.scalar) {
		case k.INT64:
		case k.SFIXED64:
		case k.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = D.parse(t));
			break;
		case k.FIXED64:
		case k.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = D.uParse(t));
	}
	return t;
}
function Ii(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (kr(e)) for (let [n, r] of Object.entries(e)) t.fields[n] = zi(r);
	return t;
}
function Li(e) {
	let t = {};
	for (let [n, r] of Object.entries(e.fields)) t[n] = Ri(r);
	return t;
}
function Ri(e) {
	switch (e.kind.case) {
		case "structValue": return Li(e.kind.value);
		case "listValue": return e.kind.value.values.map(Ri);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function zi(e) {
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
			if (Array.isArray(e)) for (let t of e) n.values.push(zi(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: Ii(e)
		};
	}
	return t;
}
var Bi = 3, Vi = { writeUnknownFields: !0 };
function Hi(e) {
	return e ? Object.assign(Object.assign({}, Vi), e) : Vi;
}
function M(e, t, n) {
	return Ui(new Vr(), Hi(n), xi(e, t)).finish();
}
function Ui(e, t, n) {
	for (let r of n.sortedFields) if (n.isSet(r)) Wi(e, t, n, r);
	else if (r.presence == Bi) throw Error(`cannot encode ${r} to binary: required field not set`);
	if (t.writeUnknownFields) for (let { no: t, wireType: r, data: i } of n.getUnknown() ?? []) e.tag(t, r).raw(i);
	return e;
}
function Wi(e, t, n, r) {
	switch (r.fieldKind) {
		case "scalar":
		case "enum":
			Gi(e, n.desc.typeName, r.name, r.scalar ?? k.INT32, r.number, n.get(r));
			break;
		case "list":
			qi(e, t, r, n.get(r));
			break;
		case "message":
			Ki(e, t, r, n.get(r));
			break;
		case "map": for (let [i, a] of n.get(r)) Ji(e, t, r, i, a);
	}
}
function Gi(e, t, n, r, i, a) {
	Yi(e.tag(i, Xi(r)), t, n, r, a);
}
function Ki(e, t, n, r) {
	n.delimitedEncoding ? Ui(e.tag(n.number, Fr.StartGroup), t, r).tag(n.number, Fr.EndGroup) : Ui(e.tag(n.number, Fr.LengthDelimited).fork(), t, r).join();
}
function qi(e, t, n, r) {
	if (n.listKind == "message") {
		for (let i of r) Ki(e, t, n, i);
		return;
	}
	let i = n.scalar ?? k.INT32;
	if (n.packed) {
		if (!r.size) return;
		e.tag(n.number, Fr.LengthDelimited).fork();
		for (let t of r) Yi(e, n.parent.typeName, n.name, i, t);
		e.join();
	} else for (let t of r) Gi(e, n.parent.typeName, n.name, i, n.number, t);
}
function Ji(e, t, n, r, i) {
	switch (e.tag(n.number, Fr.LengthDelimited).fork(), Gi(e, n.parent.typeName, n.name, n.mapKey, 1, r), n.mapKind) {
		case "scalar":
		case "enum":
			Gi(e, n.parent.typeName, n.name, n.scalar ?? k.INT32, 2, i);
			break;
		case "message": Ui(e.tag(2, Fr.LengthDelimited).fork(), t, i).join();
	}
	e.join();
}
function Yi(e, t, n, r, i) {
	try {
		switch (r) {
			case k.STRING:
				e.string(i);
				break;
			case k.BOOL:
				e.bool(i);
				break;
			case k.DOUBLE:
				e.double(i);
				break;
			case k.FLOAT:
				e.float(i);
				break;
			case k.INT32:
				e.int32(i);
				break;
			case k.INT64:
				e.int64(i);
				break;
			case k.UINT64:
				e.uint64(i);
				break;
			case k.FIXED64:
				e.fixed64(i);
				break;
			case k.BYTES:
				e.bytes(i);
				break;
			case k.FIXED32:
				e.fixed32(i);
				break;
			case k.SFIXED32:
				e.sfixed32(i);
				break;
			case k.SFIXED64:
				e.sfixed64(i);
				break;
			case k.SINT64:
				e.sint64(i);
				break;
			case k.UINT32:
				e.uint32(i);
				break;
			case k.SINT32: e.sint32(i);
		}
	} catch (e) {
		throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
	}
}
function Xi(e) {
	switch (e) {
		case k.BYTES:
		case k.STRING: return Fr.LengthDelimited;
		case k.DOUBLE:
		case k.FIXED64:
		case k.SFIXED64: return Fr.Bit64;
		case k.FIXED32:
		case k.SFIXED32:
		case k.FLOAT: return Fr.Bit32;
		default: return Fr.Varint;
	}
}
function Zi(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var Qi = /* @__PURE__ */ Zi(/* @__PURE__ */ hr({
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
}), 1), $i;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})($i ||= {});
var ea;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(ea ||= {});
var ta;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})(ta ||= {});
var na;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(na ||= {});
var ra;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(ra ||= {});
var ia;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(ia ||= {});
var aa;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(aa ||= {});
var oa;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(oa ||= {});
var sa;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(sa ||= {});
var ca;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(ca ||= {});
var la;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(la ||= {});
var ua;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(ua ||= {});
var da;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(da ||= {});
var fa;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(fa ||= {});
var pa;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(pa ||= {});
var ma;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(ma ||= {});
var ha;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY";
})(ha ||= {});
var ga;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(ga ||= {});
var _a;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(_a ||= {});
var va;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(va ||= {});
function N(e, t, ...n) {
	if (n.length == 0) return e.enums[t];
	let r = n.pop();
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]).nestedEnums[r];
}
var ya = { readUnknownFields: !0 };
function ba(e) {
	return e ? Object.assign(Object.assign({}, ya), e) : ya;
}
function xa(e, t, n) {
	let r = xi(e, void 0, !1);
	return Sa(r, new Hr(t), ba(n), !1, t.byteLength), r.message;
}
function Sa(e, t, n, r, i) {
	let a = r ? t.len : t.pos + i, o, s, c = e.getUnknown() ?? [];
	for (; t.pos < a && ([o, s] = t.tag(), !(r && s == Fr.EndGroup));) {
		let r = e.findNumber(o);
		if (r) Ca(e, t, r, s, n);
		else {
			let e = t.skip(s, o);
			n.readUnknownFields && c.push({
				no: o,
				wireType: s,
				data: e
			});
		}
	}
	if (r && (s != Fr.EndGroup || o !== i)) throw Error("invalid end group tag");
	c.length > 0 && e.setUnknown(c);
}
function Ca(e, t, n, r, i) {
	switch (n.fieldKind) {
		case "scalar":
			e.set(n, Da(t, n.scalar));
			break;
		case "enum":
			let a = Da(t, k.INT32);
			if (n.enum.open) e.set(n, a);
			else if (n.enum.values.some((e) => e.number === a)) e.set(n, a);
			else if (i.readUnknownFields) {
				let t = [];
				cn(a, t);
				let i = e.getUnknown() ?? [];
				i.push({
					no: n.number,
					wireType: r,
					data: new Uint8Array(t)
				}), e.setUnknown(i);
			}
			break;
		case "message":
			e.set(n, Ea(t, i, n, e.get(n)));
			break;
		case "list":
			Ta(t, r, e.get(n), i);
			break;
		case "map": wa(t, e.get(n), i);
	}
}
function wa(e, t, n) {
	let r = t.field(), i, a, o = e.uint32(), s = e.pos + o;
	for (; e.pos < s;) {
		let [t] = e.tag();
		switch (t) {
			case 1:
				i = Da(e, r.mapKey);
				break;
			case 2: switch (r.mapKind) {
				case "scalar":
					a = Da(e, r.scalar);
					break;
				case "enum":
					a = e.int32();
					break;
				case "message": a = Ea(e, n, r);
			}
		}
	}
	if (i === void 0 && (i = fn(r.mapKey, !1)), a === void 0) switch (r.mapKind) {
		case "scalar":
			a = fn(r.scalar, !1);
			break;
		case "enum":
			a = r.enum.values[0].number;
			break;
		case "message": a = xi(r.message, void 0, !1);
	}
	t.set(i, a);
}
function Ta(e, t, n, r) {
	let i = n.field();
	if (i.listKind === "message") {
		n.add(Ea(e, r, i));
		return;
	}
	let a = i.scalar ?? k.INT32;
	if (t != Fr.LengthDelimited || a == k.STRING || a == k.BYTES) {
		n.add(Da(e, a));
		return;
	}
	let o = e.uint32() + e.pos;
	for (; e.pos < o;) n.add(Da(e, a));
}
function Ea(e, t, n, r) {
	let i = n.delimitedEncoding, a = r ?? xi(n.message, void 0, !1);
	return Sa(a, e, t, i, i ? n.number : e.uint32()), a;
}
function Da(e, t) {
	switch (t) {
		case k.STRING: return e.string();
		case k.BOOL: return e.bool();
		case k.DOUBLE: return e.double();
		case k.FLOAT: return e.float();
		case k.INT32: return e.int32();
		case k.INT64: return e.int64();
		case k.UINT64: return e.uint64();
		case k.FIXED64: return e.fixed64();
		case k.BYTES: return e.bytes();
		case k.FIXED32: return e.fixed32();
		case k.SFIXED32: return e.sfixed32();
		case k.SFIXED64: return e.sfixed64();
		case k.SINT64: return e.sint64();
		case k.UINT32: return e.uint32();
		case k.SINT32: return e.sint32();
	}
}
function Oa(e, t) {
	let n = xa(Qi, xr(e));
	return n.messageType.forEach(Sn), n.dependency = t?.map((e) => e.proto.name) ?? [], En(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
function P(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var ka = Rt({
	ATAK: () => Kc,
	Admin: () => V,
	AppOnly: () => Uc,
	CannedMessages: () => il,
	Channel: () => Aa,
	ClientOnly: () => dl,
	Config: () => Ra,
	ConnectionStatus: () => Do,
	LocalOnly: () => sl,
	Mesh: () => z,
	ModuleConfig: () => Fo,
	Mqtt: () => ml,
	PaxCount: () => vl,
	Portnums: () => R,
	PowerMon: () => xl,
	RemoteHardware: () => kl,
	Rtttl: () => Pl,
	StoreForward: () => Ll,
	Telemetry: () => ps,
	Xmodem: () => Es
}), Aa = E({
	ChannelSchema: () => Pa,
	ChannelSettingsSchema: () => Ma,
	Channel_Role: () => Fa,
	Channel_RoleSchema: () => Ia,
	ModuleSettingsSchema: () => Na,
	file_channel: () => ja
}), ja = /* @__PURE__ */ Oa("Cg1jaGFubmVsLnByb3RvEgptZXNodGFzdGljIrgBCg9DaGFubmVsU2V0dGluZ3MSFwoLY2hhbm5lbF9udW0YASABKA1CAhgBEgsKA3BzaxgCIAEoDBIMCgRuYW1lGAMgASgJEgoKAmlkGAQgASgHEhYKDnVwbGlua19lbmFibGVkGAUgASgIEhgKEGRvd25saW5rX2VuYWJsZWQYBiABKAgSMwoPbW9kdWxlX3NldHRpbmdzGAcgASgLMhoubWVzaHRhc3RpYy5Nb2R1bGVTZXR0aW5ncyJFCg5Nb2R1bGVTZXR0aW5ncxIaChJwb3NpdGlvbl9wcmVjaXNpb24YASABKA0SFwoPaXNfY2xpZW50X211dGVkGAIgASgIIqEBCgdDaGFubmVsEg0KBWluZGV4GAEgASgFEi0KCHNldHRpbmdzGAIgASgLMhsubWVzaHRhc3RpYy5DaGFubmVsU2V0dGluZ3MSJgoEcm9sZRgDIAEoDjIYLm1lc2h0YXN0aWMuQ2hhbm5lbC5Sb2xlIjAKBFJvbGUSDAoIRElTQUJMRUQQABILCgdQUklNQVJZEAESDQoJU0VDT05EQVJZEAJCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQ2hhbm5lbFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), Ma = /* @__PURE__ */ P(ja, 0), Na = /* @__PURE__ */ P(ja, 1), Pa = /* @__PURE__ */ P(ja, 2), Fa = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.PRIMARY = 1] = "PRIMARY", e[e.SECONDARY = 2] = "SECONDARY", e;
}({}), Ia = /* @__PURE__ */ N(ja, 2, 0), La = /* @__PURE__ */ Oa("Cg9kZXZpY2VfdWkucHJvdG8SCm1lc2h0YXN0aWMivgMKDkRldmljZVVJQ29uZmlnEg8KB3ZlcnNpb24YASABKA0SGQoRc2NyZWVuX2JyaWdodG5lc3MYAiABKA0SFgoOc2NyZWVuX3RpbWVvdXQYAyABKA0SEwoLc2NyZWVuX2xvY2sYBCABKAgSFQoNc2V0dGluZ3NfbG9jaxgFIAEoCBIQCghwaW5fY29kZRgGIAEoDRIgCgV0aGVtZRgHIAEoDjIRLm1lc2h0YXN0aWMuVGhlbWUSFQoNYWxlcnRfZW5hYmxlZBgIIAEoCBIWCg5iYW5uZXJfZW5hYmxlZBgJIAEoCBIUCgxyaW5nX3RvbmVfaWQYCiABKA0SJgoIbGFuZ3VhZ2UYCyABKA4yFC5tZXNodGFzdGljLkxhbmd1YWdlEisKC25vZGVfZmlsdGVyGAwgASgLMhYubWVzaHRhc3RpYy5Ob2RlRmlsdGVyEjEKDm5vZGVfaGlnaGxpZ2h0GA0gASgLMhkubWVzaHRhc3RpYy5Ob2RlSGlnaGxpZ2h0EhgKEGNhbGlicmF0aW9uX2RhdGEYDiABKAwSIQoIbWFwX2RhdGEYDyABKAsyDy5tZXNodGFzdGljLk1hcCKnAQoKTm9kZUZpbHRlchIWCg51bmtub3duX3N3aXRjaBgBIAEoCBIWCg5vZmZsaW5lX3N3aXRjaBgCIAEoCBIZChFwdWJsaWNfa2V5X3N3aXRjaBgDIAEoCBIRCglob3BzX2F3YXkYBCABKAUSFwoPcG9zaXRpb25fc3dpdGNoGAUgASgIEhEKCW5vZGVfbmFtZRgGIAEoCRIPCgdjaGFubmVsGAcgASgFIn4KDU5vZGVIaWdobGlnaHQSEwoLY2hhdF9zd2l0Y2gYASABKAgSFwoPcG9zaXRpb25fc3dpdGNoGAIgASgIEhgKEHRlbGVtZXRyeV9zd2l0Y2gYAyABKAgSEgoKaWFxX3N3aXRjaBgEIAEoCBIRCglub2RlX25hbWUYBSABKAkiPQoIR2VvUG9pbnQSDAoEem9vbRgBIAEoBRIQCghsYXRpdHVkZRgCIAEoBRIRCglsb25naXR1ZGUYAyABKAUiTAoDTWFwEiIKBGhvbWUYASABKAsyFC5tZXNodGFzdGljLkdlb1BvaW50Eg0KBXN0eWxlGAIgASgJEhIKCmZvbGxvd19ncHMYAyABKAgqJQoFVGhlbWUSCAoEREFSSxAAEgkKBUxJR0hUEAESBwoDUkVEEAIqqQIKCExhbmd1YWdlEgsKB0VOR0xJU0gQABIKCgZGUkVOQ0gQARIKCgZHRVJNQU4QAhILCgdJVEFMSUFOEAMSDgoKUE9SVFVHVUVTRRAEEgsKB1NQQU5JU0gQBRILCgdTV0VESVNIEAYSCwoHRklOTklTSBAHEgoKBlBPTElTSBAIEgsKB1RVUktJU0gQCRILCgdTRVJCSUFOEAoSCwoHUlVTU0lBThALEgkKBURVVENIEAwSCQoFR1JFRUsQDRINCglOT1JXRUdJQU4QDhINCglTTE9WRU5JQU4QDxINCglVS1JBSU5JQU4QEBINCglCVUxHQVJJQU4QERIWChJTSU1QTElGSUVEX0NISU5FU0UQHhIXChNUUkFESVRJT05BTF9DSElORVNFEB9CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIORGV2aWNlVUlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Ra = E({
	ConfigSchema: () => za,
	Config_BluetoothConfigSchema: () => So,
	Config_BluetoothConfig_PairingMode: () => Co,
	Config_BluetoothConfig_PairingModeSchema: () => wo,
	Config_DeviceConfigSchema: () => Ba,
	Config_DeviceConfig_BuzzerMode: () => Ga,
	Config_DeviceConfig_BuzzerModeSchema: () => Ka,
	Config_DeviceConfig_RebroadcastMode: () => Ua,
	Config_DeviceConfig_RebroadcastModeSchema: () => Wa,
	Config_DeviceConfig_Role: () => Va,
	Config_DeviceConfig_RoleSchema: () => Ha,
	Config_DisplayConfigSchema: () => ao,
	Config_DisplayConfig_CompassOrientation: () => ho,
	Config_DisplayConfig_CompassOrientationSchema: () => go,
	Config_DisplayConfig_DisplayMode: () => po,
	Config_DisplayConfig_DisplayModeSchema: () => mo,
	Config_DisplayConfig_DisplayUnits: () => co,
	Config_DisplayConfig_DisplayUnitsSchema: () => lo,
	Config_DisplayConfig_GpsCoordinateFormat: () => oo,
	Config_DisplayConfig_GpsCoordinateFormatSchema: () => so,
	Config_DisplayConfig_OledType: () => uo,
	Config_DisplayConfig_OledTypeSchema: () => fo,
	Config_LoRaConfigSchema: () => _o,
	Config_LoRaConfig_ModemPreset: () => bo,
	Config_LoRaConfig_ModemPresetSchema: () => xo,
	Config_LoRaConfig_RegionCode: () => vo,
	Config_LoRaConfig_RegionCodeSchema: () => yo,
	Config_NetworkConfigSchema: () => $a,
	Config_NetworkConfig_AddressMode: () => to,
	Config_NetworkConfig_AddressModeSchema: () => no,
	Config_NetworkConfig_IpV4ConfigSchema: () => eo,
	Config_NetworkConfig_ProtocolFlags: () => ro,
	Config_NetworkConfig_ProtocolFlagsSchema: () => io,
	Config_PositionConfigSchema: () => qa,
	Config_PositionConfig_GpsMode: () => Xa,
	Config_PositionConfig_GpsModeSchema: () => Za,
	Config_PositionConfig_PositionFlags: () => Ja,
	Config_PositionConfig_PositionFlagsSchema: () => Ya,
	Config_PowerConfigSchema: () => Qa,
	Config_SecurityConfigSchema: () => To,
	Config_SessionkeyConfigSchema: () => Eo,
	file_config: () => F
}), F = /* @__PURE__ */ Oa("Cgxjb25maWcucHJvdG8SCm1lc2h0YXN0aWMipigKBkNvbmZpZxIxCgZkZXZpY2UYASABKAsyHy5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWdIABI1Cghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnSAASLwoFcG93ZXIYAyABKAsyHi5tZXNodGFzdGljLkNvbmZpZy5Qb3dlckNvbmZpZ0gAEjMKB25ldHdvcmsYBCABKAsyIC5tZXNodGFzdGljLkNvbmZpZy5OZXR3b3JrQ29uZmlnSAASMwoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWdIABItCgRsb3JhGAYgASgLMh0ubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZ0gAEjcKCWJsdWV0b290aBgHIAEoCzIiLm1lc2h0YXN0aWMuQ29uZmlnLkJsdWV0b290aENvbmZpZ0gAEjUKCHNlY3VyaXR5GAggASgLMiEubWVzaHRhc3RpYy5Db25maWcuU2VjdXJpdHlDb25maWdIABI5CgpzZXNzaW9ua2V5GAkgASgLMiMubWVzaHRhc3RpYy5Db25maWcuU2Vzc2lvbmtleUNvbmZpZ0gAEi8KCWRldmljZV91aRgKIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABrMBgoMRGV2aWNlQ29uZmlnEjIKBHJvbGUYASABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRIaCg5zZXJpYWxfZW5hYmxlZBgCIAEoCEICGAESEwoLYnV0dG9uX2dwaW8YBCABKA0SEwoLYnV6emVyX2dwaW8YBSABKA0SSQoQcmVicm9hZGNhc3RfbW9kZRgGIAEoDjIvLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5SZWJyb2FkY2FzdE1vZGUSIAoYbm9kZV9pbmZvX2Jyb2FkY2FzdF9zZWNzGAcgASgNEiIKGmRvdWJsZV90YXBfYXNfYnV0dG9uX3ByZXNzGAggASgIEhYKCmlzX21hbmFnZWQYCSABKAhCAhgBEhwKFGRpc2FibGVfdHJpcGxlX2NsaWNrGAogASgIEg0KBXR6ZGVmGAsgASgJEh4KFmxlZF9oZWFydGJlYXRfZGlzYWJsZWQYDCABKAgSPwoLYnV6emVyX21vZGUYDSABKA4yKi5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuQnV6emVyTW9kZSK/AQoEUm9sZRIKCgZDTElFTlQQABIPCgtDTElFTlRfTVVURRABEgoKBlJPVVRFUhACEhUKDVJPVVRFUl9DTElFTlQQAxoCCAESDAoIUkVQRUFURVIQBBILCgdUUkFDS0VSEAUSCgoGU0VOU09SEAYSBwoDVEFLEAcSEQoNQ0xJRU5UX0hJRERFThAIEhIKDkxPU1RfQU5EX0ZPVU5EEAkSDwoLVEFLX1RSQUNLRVIQChIPCgtST1VURVJfTEFURRALInMKD1JlYnJvYWRjYXN0TW9kZRIHCgNBTEwQABIVChFBTExfU0tJUF9ERUNPRElORxABEg4KCkxPQ0FMX09OTFkQAhIOCgpLTk9XTl9PTkxZEAMSCAoETk9ORRAEEhYKEkNPUkVfUE9SVE5VTVNfT05MWRAFIlQKCkJ1enplck1vZGUSDwoLQUxMX0VOQUJMRUQQABIMCghESVNBQkxFRBABEhYKEk5PVElGSUNBVElPTlNfT05MWRACEg8KC1NZU1RFTV9PTkxZEAMakQUKDlBvc2l0aW9uQ29uZmlnEh8KF3Bvc2l0aW9uX2Jyb2FkY2FzdF9zZWNzGAEgASgNEigKIHBvc2l0aW9uX2Jyb2FkY2FzdF9zbWFydF9lbmFibGVkGAIgASgIEhYKDmZpeGVkX3Bvc2l0aW9uGAMgASgIEhcKC2dwc19lbmFibGVkGAQgASgIQgIYARIbChNncHNfdXBkYXRlX2ludGVydmFsGAUgASgNEhwKEGdwc19hdHRlbXB0X3RpbWUYBiABKA1CAhgBEhYKDnBvc2l0aW9uX2ZsYWdzGAcgASgNEg8KB3J4X2dwaW8YCCABKA0SDwoHdHhfZ3BpbxgJIAEoDRIoCiBicm9hZGNhc3Rfc21hcnRfbWluaW11bV9kaXN0YW5jZRgKIAEoDRItCiVicm9hZGNhc3Rfc21hcnRfbWluaW11bV9pbnRlcnZhbF9zZWNzGAsgASgNEhMKC2dwc19lbl9ncGlvGAwgASgNEjsKCGdwc19tb2RlGA0gASgOMikubWVzaHRhc3RpYy5Db25maWcuUG9zaXRpb25Db25maWcuR3BzTW9kZSKrAQoNUG9zaXRpb25GbGFncxIJCgVVTlNFVBAAEgwKCEFMVElUVURFEAESEAoMQUxUSVRVREVfTVNMEAISFgoSR0VPSURBTF9TRVBBUkFUSU9OEAQSBwoDRE9QEAgSCQoFSFZET1AQEBINCglTQVRJTlZJRVcQIBIKCgZTRVFfTk8QQBIOCglUSU1FU1RBTVAQgAESDAoHSEVBRElORxCAAhIKCgVTUEVFRBCABCI1CgdHcHNNb2RlEgwKCERJU0FCTEVEEAASCwoHRU5BQkxFRBABEg8KC05PVF9QUkVTRU5UEAIahAIKC1Bvd2VyQ29uZmlnEhcKD2lzX3Bvd2VyX3NhdmluZxgBIAEoCBImCh5vbl9iYXR0ZXJ5X3NodXRkb3duX2FmdGVyX3NlY3MYAiABKA0SHwoXYWRjX211bHRpcGxpZXJfb3ZlcnJpZGUYAyABKAISGwoTd2FpdF9ibHVldG9vdGhfc2VjcxgEIAEoDRIQCghzZHNfc2VjcxgGIAEoDRIPCgdsc19zZWNzGAcgASgNEhUKDW1pbl93YWtlX3NlY3MYCCABKA0SIgoaZGV2aWNlX2JhdHRlcnlfaW5hX2FkZHJlc3MYCSABKA0SGAoQcG93ZXJtb25fZW5hYmxlcxggIAEoBBrlAwoNTmV0d29ya0NvbmZpZxIUCgx3aWZpX2VuYWJsZWQYASABKAgSEQoJd2lmaV9zc2lkGAMgASgJEhAKCHdpZmlfcHNrGAQgASgJEhIKCm50cF9zZXJ2ZXIYBSABKAkSEwoLZXRoX2VuYWJsZWQYBiABKAgSQgoMYWRkcmVzc19tb2RlGAcgASgOMiwubWVzaHRhc3RpYy5Db25maWcuTmV0d29ya0NvbmZpZy5BZGRyZXNzTW9kZRJACgtpcHY0X2NvbmZpZxgIIAEoCzIrLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcuSXBWNENvbmZpZxIWCg5yc3lzbG9nX3NlcnZlchgJIAEoCRIZChFlbmFibGVkX3Byb3RvY29scxgKIAEoDRIUCgxpcHY2X2VuYWJsZWQYCyABKAgaRgoKSXBWNENvbmZpZxIKCgJpcBgBIAEoBxIPCgdnYXRld2F5GAIgASgHEg4KBnN1Ym5ldBgDIAEoBxILCgNkbnMYBCABKAciIwoLQWRkcmVzc01vZGUSCAoEREhDUBAAEgoKBlNUQVRJQxABIjQKDVByb3RvY29sRmxhZ3MSEAoMTk9fQlJPQURDQVNUEAASEQoNVURQX0JST0FEQ0FTVBABGvwHCg1EaXNwbGF5Q29uZmlnEhYKDnNjcmVlbl9vbl9zZWNzGAEgASgNEkgKCmdwc19mb3JtYXQYAiABKA4yNC5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkdwc0Nvb3JkaW5hdGVGb3JtYXQSIQoZYXV0b19zY3JlZW5fY2Fyb3VzZWxfc2VjcxgDIAEoDRIZChFjb21wYXNzX25vcnRoX3RvcBgEIAEoCBITCgtmbGlwX3NjcmVlbhgFIAEoCBI8CgV1bml0cxgGIAEoDjItLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcuRGlzcGxheVVuaXRzEjcKBG9sZWQYByABKA4yKS5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLk9sZWRUeXBlEkEKC2Rpc3BsYXltb2RlGAggASgOMiwubWVzaHRhc3RpYy5Db25maWcuRGlzcGxheUNvbmZpZy5EaXNwbGF5TW9kZRIUCgxoZWFkaW5nX2JvbGQYCSABKAgSHQoVd2FrZV9vbl90YXBfb3JfbW90aW9uGAogASgIElAKE2NvbXBhc3Nfb3JpZW50YXRpb24YCyABKA4yMy5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkNvbXBhc3NPcmllbnRhdGlvbhIVCg11c2VfMTJoX2Nsb2NrGAwgASgIIk0KE0dwc0Nvb3JkaW5hdGVGb3JtYXQSBwoDREVDEAASBwoDRE1TEAESBwoDVVRNEAISCAoETUdSUxADEgcKA09MQxAEEggKBE9TR1IQBSIoCgxEaXNwbGF5VW5pdHMSCgoGTUVUUklDEAASDAoISU1QRVJJQUwQASJlCghPbGVkVHlwZRINCglPTEVEX0FVVE8QABIQCgxPTEVEX1NTRDEzMDYQARIPCgtPTEVEX1NIMTEwNhACEg8KC09MRURfU0gxMTA3EAMSFgoST0xFRF9TSDExMDdfMTI4XzY0EAQiQQoLRGlzcGxheU1vZGUSCwoHREVGQVVMVBAAEgwKCFRXT0NPTE9SEAESDAoISU5WRVJURUQQAhIJCgVDT0xPUhADIroBChJDb21wYXNzT3JpZW50YXRpb24SDQoJREVHUkVFU18wEAASDgoKREVHUkVFU185MBABEg8KC0RFR1JFRVNfMTgwEAISDwoLREVHUkVFU18yNzAQAxIWChJERUdSRUVTXzBfSU5WRVJURUQQBBIXChNERUdSRUVTXzkwX0lOVkVSVEVEEAUSGAoUREVHUkVFU18xODBfSU5WRVJURUQQBhIYChRERUdSRUVTXzI3MF9JTlZFUlRFRBAHGqoHCgpMb1JhQ29uZmlnEhIKCnVzZV9wcmVzZXQYASABKAgSPwoMbW9kZW1fcHJlc2V0GAIgASgOMikubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5Nb2RlbVByZXNldBIRCgliYW5kd2lkdGgYAyABKA0SFQoNc3ByZWFkX2ZhY3RvchgEIAEoDRITCgtjb2RpbmdfcmF0ZRgFIAEoDRIYChBmcmVxdWVuY3lfb2Zmc2V0GAYgASgCEjgKBnJlZ2lvbhgHIAEoDjIoLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuUmVnaW9uQ29kZRIRCglob3BfbGltaXQYCCABKA0SEgoKdHhfZW5hYmxlZBgJIAEoCBIQCgh0eF9wb3dlchgKIAEoBRITCgtjaGFubmVsX251bRgLIAEoDRIbChNvdmVycmlkZV9kdXR5X2N5Y2xlGAwgASgIEh4KFnN4MTI2eF9yeF9ib29zdGVkX2dhaW4YDSABKAgSGgoSb3ZlcnJpZGVfZnJlcXVlbmN5GA4gASgCEhcKD3BhX2Zhbl9kaXNhYmxlZBgPIAEoCBIXCg9pZ25vcmVfaW5jb21pbmcYZyADKA0SEwoLaWdub3JlX21xdHQYaCABKAgSGQoRY29uZmlnX29rX3RvX21xdHQYaSABKAgi/gEKClJlZ2lvbkNvZGUSCQoFVU5TRVQQABIGCgJVUxABEgoKBkVVXzQzMxACEgoKBkVVXzg2OBADEgYKAkNOEAQSBgoCSlAQBRIHCgNBTloQBhIGCgJLUhAHEgYKAlRXEAgSBgoCUlUQCRIGCgJJThAKEgoKBk5aXzg2NRALEgYKAlRIEAwSCwoHTE9SQV8yNBANEgoKBlVBXzQzMxAOEgoKBlVBXzg2OBAPEgoKBk1ZXzQzMxAQEgoKBk1ZXzkxORAREgoKBlNHXzkyMxASEgoKBlBIXzQzMxATEgoKBlBIXzg2OBAUEgoKBlBIXzkxNRAVEgsKB0FOWl80MzMQFiKpAQoLTW9kZW1QcmVzZXQSDQoJTE9OR19GQVNUEAASDQoJTE9OR19TTE9XEAESFgoOVkVSWV9MT05HX1NMT1cQAhoCCAESDwoLTUVESVVNX1NMT1cQAxIPCgtNRURJVU1fRkFTVBAEEg4KClNIT1JUX1NMT1cQBRIOCgpTSE9SVF9GQVNUEAYSEQoNTE9OR19NT0RFUkFURRAHEg8KC1NIT1JUX1RVUkJPEAgarQEKD0JsdWV0b290aENvbmZpZxIPCgdlbmFibGVkGAEgASgIEjwKBG1vZGUYAiABKA4yLi5tZXNodGFzdGljLkNvbmZpZy5CbHVldG9vdGhDb25maWcuUGFpcmluZ01vZGUSEQoJZml4ZWRfcGluGAMgASgNIjgKC1BhaXJpbmdNb2RlEg4KClJBTkRPTV9QSU4QABINCglGSVhFRF9QSU4QARIKCgZOT19QSU4QAhq2AQoOU2VjdXJpdHlDb25maWcSEgoKcHVibGljX2tleRgBIAEoDBITCgtwcml2YXRlX2tleRgCIAEoDBIRCglhZG1pbl9rZXkYAyADKAwSEgoKaXNfbWFuYWdlZBgEIAEoCBIWCg5zZXJpYWxfZW5hYmxlZBgFIAEoCBIdChVkZWJ1Z19sb2dfYXBpX2VuYWJsZWQYBiABKAgSHQoVYWRtaW5fY2hhbm5lbF9lbmFibGVkGAggASgIGhIKEFNlc3Npb25rZXlDb25maWdCEQoPcGF5bG9hZF92YXJpYW50QmEKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [La]), za = /* @__PURE__ */ P(F, 0), Ba = /* @__PURE__ */ P(F, 0, 0), Va = /* @__PURE__ */ function(e) {
	return e[e.CLIENT = 0] = "CLIENT", e[e.CLIENT_MUTE = 1] = "CLIENT_MUTE", e[e.ROUTER = 2] = "ROUTER", e[e.ROUTER_CLIENT = 3] = "ROUTER_CLIENT", e[e.REPEATER = 4] = "REPEATER", e[e.TRACKER = 5] = "TRACKER", e[e.SENSOR = 6] = "SENSOR", e[e.TAK = 7] = "TAK", e[e.CLIENT_HIDDEN = 8] = "CLIENT_HIDDEN", e[e.LOST_AND_FOUND = 9] = "LOST_AND_FOUND", e[e.TAK_TRACKER = 10] = "TAK_TRACKER", e[e.ROUTER_LATE = 11] = "ROUTER_LATE", e;
}({}), Ha = /* @__PURE__ */ N(F, 0, 0, 0), Ua = /* @__PURE__ */ function(e) {
	return e[e.ALL = 0] = "ALL", e[e.ALL_SKIP_DECODING = 1] = "ALL_SKIP_DECODING", e[e.LOCAL_ONLY = 2] = "LOCAL_ONLY", e[e.KNOWN_ONLY = 3] = "KNOWN_ONLY", e[e.NONE = 4] = "NONE", e[e.CORE_PORTNUMS_ONLY = 5] = "CORE_PORTNUMS_ONLY", e;
}({}), Wa = /* @__PURE__ */ N(F, 0, 0, 1), Ga = /* @__PURE__ */ function(e) {
	return e[e.ALL_ENABLED = 0] = "ALL_ENABLED", e[e.DISABLED = 1] = "DISABLED", e[e.NOTIFICATIONS_ONLY = 2] = "NOTIFICATIONS_ONLY", e[e.SYSTEM_ONLY = 3] = "SYSTEM_ONLY", e;
}({}), Ka = /* @__PURE__ */ N(F, 0, 0, 2), qa = /* @__PURE__ */ P(F, 0, 1), Ja = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ALTITUDE = 1] = "ALTITUDE", e[e.ALTITUDE_MSL = 2] = "ALTITUDE_MSL", e[e.GEOIDAL_SEPARATION = 4] = "GEOIDAL_SEPARATION", e[e.DOP = 8] = "DOP", e[e.HVDOP = 16] = "HVDOP", e[e.SATINVIEW = 32] = "SATINVIEW", e[e.SEQ_NO = 64] = "SEQ_NO", e[e.TIMESTAMP = 128] = "TIMESTAMP", e[e.HEADING = 256] = "HEADING", e[e.SPEED = 512] = "SPEED", e;
}({}), Ya = /* @__PURE__ */ N(F, 0, 1, 0), Xa = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.ENABLED = 1] = "ENABLED", e[e.NOT_PRESENT = 2] = "NOT_PRESENT", e;
}({}), Za = /* @__PURE__ */ N(F, 0, 1, 1), Qa = /* @__PURE__ */ P(F, 0, 2), $a = /* @__PURE__ */ P(F, 0, 3), eo = /* @__PURE__ */ P(F, 0, 3, 0), to = /* @__PURE__ */ function(e) {
	return e[e.DHCP = 0] = "DHCP", e[e.STATIC = 1] = "STATIC", e;
}({}), no = /* @__PURE__ */ N(F, 0, 3, 0), ro = /* @__PURE__ */ function(e) {
	return e[e.NO_BROADCAST = 0] = "NO_BROADCAST", e[e.UDP_BROADCAST = 1] = "UDP_BROADCAST", e;
}({}), io = /* @__PURE__ */ N(F, 0, 3, 1), ao = /* @__PURE__ */ P(F, 0, 4), oo = /* @__PURE__ */ function(e) {
	return e[e.DEC = 0] = "DEC", e[e.DMS = 1] = "DMS", e[e.UTM = 2] = "UTM", e[e.MGRS = 3] = "MGRS", e[e.OLC = 4] = "OLC", e[e.OSGR = 5] = "OSGR", e;
}({}), so = /* @__PURE__ */ N(F, 0, 4, 0), co = /* @__PURE__ */ function(e) {
	return e[e.METRIC = 0] = "METRIC", e[e.IMPERIAL = 1] = "IMPERIAL", e;
}({}), lo = /* @__PURE__ */ N(F, 0, 4, 1), uo = /* @__PURE__ */ function(e) {
	return e[e.OLED_AUTO = 0] = "OLED_AUTO", e[e.OLED_SSD1306 = 1] = "OLED_SSD1306", e[e.OLED_SH1106 = 2] = "OLED_SH1106", e[e.OLED_SH1107 = 3] = "OLED_SH1107", e[e.OLED_SH1107_128_64 = 4] = "OLED_SH1107_128_64", e;
}({}), fo = /* @__PURE__ */ N(F, 0, 4, 2), po = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.TWOCOLOR = 1] = "TWOCOLOR", e[e.INVERTED = 2] = "INVERTED", e[e.COLOR = 3] = "COLOR", e;
}({}), mo = /* @__PURE__ */ N(F, 0, 4, 3), ho = /* @__PURE__ */ function(e) {
	return e[e.DEGREES_0 = 0] = "DEGREES_0", e[e.DEGREES_90 = 1] = "DEGREES_90", e[e.DEGREES_180 = 2] = "DEGREES_180", e[e.DEGREES_270 = 3] = "DEGREES_270", e[e.DEGREES_0_INVERTED = 4] = "DEGREES_0_INVERTED", e[e.DEGREES_90_INVERTED = 5] = "DEGREES_90_INVERTED", e[e.DEGREES_180_INVERTED = 6] = "DEGREES_180_INVERTED", e[e.DEGREES_270_INVERTED = 7] = "DEGREES_270_INVERTED", e;
}({}), go = /* @__PURE__ */ N(F, 0, 4, 4), _o = /* @__PURE__ */ P(F, 0, 5), vo = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.US = 1] = "US", e[e.EU_433 = 2] = "EU_433", e[e.EU_868 = 3] = "EU_868", e[e.CN = 4] = "CN", e[e.JP = 5] = "JP", e[e.ANZ = 6] = "ANZ", e[e.KR = 7] = "KR", e[e.TW = 8] = "TW", e[e.RU = 9] = "RU", e[e.IN = 10] = "IN", e[e.NZ_865 = 11] = "NZ_865", e[e.TH = 12] = "TH", e[e.LORA_24 = 13] = "LORA_24", e[e.UA_433 = 14] = "UA_433", e[e.UA_868 = 15] = "UA_868", e[e.MY_433 = 16] = "MY_433", e[e.MY_919 = 17] = "MY_919", e[e.SG_923 = 18] = "SG_923", e[e.PH_433 = 19] = "PH_433", e[e.PH_868 = 20] = "PH_868", e[e.PH_915 = 21] = "PH_915", e[e.ANZ_433 = 22] = "ANZ_433", e;
}({}), yo = /* @__PURE__ */ N(F, 0, 5, 0), bo = /* @__PURE__ */ function(e) {
	return e[e.LONG_FAST = 0] = "LONG_FAST", e[e.LONG_SLOW = 1] = "LONG_SLOW", e[e.VERY_LONG_SLOW = 2] = "VERY_LONG_SLOW", e[e.MEDIUM_SLOW = 3] = "MEDIUM_SLOW", e[e.MEDIUM_FAST = 4] = "MEDIUM_FAST", e[e.SHORT_SLOW = 5] = "SHORT_SLOW", e[e.SHORT_FAST = 6] = "SHORT_FAST", e[e.LONG_MODERATE = 7] = "LONG_MODERATE", e[e.SHORT_TURBO = 8] = "SHORT_TURBO", e;
}({}), xo = /* @__PURE__ */ N(F, 0, 5, 1), So = /* @__PURE__ */ P(F, 0, 6), Co = /* @__PURE__ */ function(e) {
	return e[e.RANDOM_PIN = 0] = "RANDOM_PIN", e[e.FIXED_PIN = 1] = "FIXED_PIN", e[e.NO_PIN = 2] = "NO_PIN", e;
}({}), wo = /* @__PURE__ */ N(F, 0, 6, 0), To = /* @__PURE__ */ P(F, 0, 7), Eo = /* @__PURE__ */ P(F, 0, 8), Do = E({
	BluetoothConnectionStatusSchema: () => No,
	DeviceConnectionStatusSchema: () => ko,
	EthernetConnectionStatusSchema: () => jo,
	NetworkConnectionStatusSchema: () => Mo,
	SerialConnectionStatusSchema: () => Po,
	WifiConnectionStatusSchema: () => Ao,
	file_connection_status: () => Oo
}), Oo = /* @__PURE__ */ Oa("Chdjb25uZWN0aW9uX3N0YXR1cy5wcm90bxIKbWVzaHRhc3RpYyKxAgoWRGV2aWNlQ29ubmVjdGlvblN0YXR1cxIzCgR3aWZpGAEgASgLMiAubWVzaHRhc3RpYy5XaWZpQ29ubmVjdGlvblN0YXR1c0gAiAEBEjsKCGV0aGVybmV0GAIgASgLMiQubWVzaHRhc3RpYy5FdGhlcm5ldENvbm5lY3Rpb25TdGF0dXNIAYgBARI9CglibHVldG9vdGgYAyABKAsyJS5tZXNodGFzdGljLkJsdWV0b290aENvbm5lY3Rpb25TdGF0dXNIAogBARI3CgZzZXJpYWwYBCABKAsyIi5tZXNodGFzdGljLlNlcmlhbENvbm5lY3Rpb25TdGF0dXNIA4gBAUIHCgVfd2lmaUILCglfZXRoZXJuZXRCDAoKX2JsdWV0b290aEIJCgdfc2VyaWFsImcKFFdpZmlDb25uZWN0aW9uU3RhdHVzEjMKBnN0YXR1cxgBIAEoCzIjLm1lc2h0YXN0aWMuTmV0d29ya0Nvbm5lY3Rpb25TdGF0dXMSDAoEc3NpZBgCIAEoCRIMCgRyc3NpGAMgASgFIk8KGEV0aGVybmV0Q29ubmVjdGlvblN0YXR1cxIzCgZzdGF0dXMYASABKAsyIy5tZXNodGFzdGljLk5ldHdvcmtDb25uZWN0aW9uU3RhdHVzInsKF05ldHdvcmtDb25uZWN0aW9uU3RhdHVzEhIKCmlwX2FkZHJlc3MYASABKAcSFAoMaXNfY29ubmVjdGVkGAIgASgIEhkKEWlzX21xdHRfY29ubmVjdGVkGAMgASgIEhsKE2lzX3N5c2xvZ19jb25uZWN0ZWQYBCABKAgiTAoZQmx1ZXRvb3RoQ29ubmVjdGlvblN0YXR1cxILCgNwaW4YASABKA0SDAoEcnNzaRgCIAEoBRIUCgxpc19jb25uZWN0ZWQYAyABKAgiPAoWU2VyaWFsQ29ubmVjdGlvblN0YXR1cxIMCgRiYXVkGAEgASgNEhQKDGlzX2Nvbm5lY3RlZBgCIAEoCEJlChNjb20uZ2Vla3N2aWxsZS5tZXNoQhBDb25uU3RhdHVzUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), ko = /* @__PURE__ */ P(Oo, 0), Ao = /* @__PURE__ */ P(Oo, 1), jo = /* @__PURE__ */ P(Oo, 2), Mo = /* @__PURE__ */ P(Oo, 3), No = /* @__PURE__ */ P(Oo, 4), Po = /* @__PURE__ */ P(Oo, 5), Fo = E({
	ModuleConfigSchema: () => Io,
	ModuleConfig_AmbientLightingConfigSchema: () => os,
	ModuleConfig_AudioConfigSchema: () => Wo,
	ModuleConfig_AudioConfig_Audio_Baud: () => Go,
	ModuleConfig_AudioConfig_Audio_BaudSchema: () => Ko,
	ModuleConfig_CannedMessageConfigSchema: () => rs,
	ModuleConfig_CannedMessageConfig_InputEventChar: () => is,
	ModuleConfig_CannedMessageConfig_InputEventCharSchema: () => as,
	ModuleConfig_DetectionSensorConfigSchema: () => Vo,
	ModuleConfig_DetectionSensorConfig_TriggerType: () => Ho,
	ModuleConfig_DetectionSensorConfig_TriggerTypeSchema: () => Uo,
	ModuleConfig_ExternalNotificationConfigSchema: () => $o,
	ModuleConfig_MQTTConfigSchema: () => Lo,
	ModuleConfig_MapReportSettingsSchema: () => Ro,
	ModuleConfig_NeighborInfoConfigSchema: () => Bo,
	ModuleConfig_PaxcounterConfigSchema: () => qo,
	ModuleConfig_RangeTestConfigSchema: () => ts,
	ModuleConfig_RemoteHardwareConfigSchema: () => zo,
	ModuleConfig_SerialConfigSchema: () => Jo,
	ModuleConfig_SerialConfig_Serial_Baud: () => Yo,
	ModuleConfig_SerialConfig_Serial_BaudSchema: () => Xo,
	ModuleConfig_SerialConfig_Serial_Mode: () => Zo,
	ModuleConfig_SerialConfig_Serial_ModeSchema: () => Qo,
	ModuleConfig_StoreForwardConfigSchema: () => es,
	ModuleConfig_TelemetryConfigSchema: () => ns,
	RemoteHardwarePinSchema: () => ss,
	RemoteHardwarePinType: () => cs,
	RemoteHardwarePinTypeSchema: () => ls,
	file_module_config: () => I
}), I = /* @__PURE__ */ Oa("ChNtb2R1bGVfY29uZmlnLnByb3RvEgptZXNodGFzdGljIuMlCgxNb2R1bGVDb25maWcSMwoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWdIABI3CgZzZXJpYWwYAiABKAsyJS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWdIABJUChVleHRlcm5hbF9ub3RpZmljYXRpb24YAyABKAsyMy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5FeHRlcm5hbE5vdGlmaWNhdGlvbkNvbmZpZ0gAEkQKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWdIABI+CgpyYW5nZV90ZXN0GAUgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmFuZ2VUZXN0Q29uZmlnSAASPQoJdGVsZW1ldHJ5GAYgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuVGVsZW1ldHJ5Q29uZmlnSAASRgoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnSAASNQoFYXVkaW8YCCABKAsyJC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BdWRpb0NvbmZpZ0gAEkgKD3JlbW90ZV9oYXJkd2FyZRgJIAEoCzItLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJlbW90ZUhhcmR3YXJlQ29uZmlnSAASRAoNbmVpZ2hib3JfaW5mbxgKIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZ0gAEkoKEGFtYmllbnRfbGlnaHRpbmcYCyABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BbWJpZW50TGlnaHRpbmdDb25maWdIABJKChBkZXRlY3Rpb25fc2Vuc29yGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuRGV0ZWN0aW9uU2Vuc29yQ29uZmlnSAASPwoKcGF4Y291bnRlchgNIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWdIABqwAgoKTVFUVENvbmZpZxIPCgdlbmFibGVkGAEgASgIEg8KB2FkZHJlc3MYAiABKAkSEAoIdXNlcm5hbWUYAyABKAkSEAoIcGFzc3dvcmQYBCABKAkSGgoSZW5jcnlwdGlvbl9lbmFibGVkGAUgASgIEhQKDGpzb25fZW5hYmxlZBgGIAEoCBITCgt0bHNfZW5hYmxlZBgHIAEoCBIMCgRyb290GAggASgJEh8KF3Byb3h5X3RvX2NsaWVudF9lbmFibGVkGAkgASgIEh0KFW1hcF9yZXBvcnRpbmdfZW5hYmxlZBgKIAEoCBJHChNtYXBfcmVwb3J0X3NldHRpbmdzGAsgASgLMioubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuTWFwUmVwb3J0U2V0dGluZ3MabgoRTWFwUmVwb3J0U2V0dGluZ3MSHQoVcHVibGlzaF9pbnRlcnZhbF9zZWNzGAEgASgNEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgCIAEoDRIeChZzaG91bGRfcmVwb3J0X2xvY2F0aW9uGAMgASgIGoIBChRSZW1vdGVIYXJkd2FyZUNvbmZpZxIPCgdlbmFibGVkGAEgASgIEiIKGmFsbG93X3VuZGVmaW5lZF9waW5fYWNjZXNzGAIgASgIEjUKDmF2YWlsYWJsZV9waW5zGAMgAygLMh0ubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpbhpaChJOZWlnaGJvckluZm9Db25maWcSDwoHZW5hYmxlZBgBIAEoCBIXCg91cGRhdGVfaW50ZXJ2YWwYAiABKA0SGgoSdHJhbnNtaXRfb3Zlcl9sb3JhGAMgASgIGpcDChVEZXRlY3Rpb25TZW5zb3JDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIeChZtaW5pbXVtX2Jyb2FkY2FzdF9zZWNzGAIgASgNEhwKFHN0YXRlX2Jyb2FkY2FzdF9zZWNzGAMgASgNEhEKCXNlbmRfYmVsbBgEIAEoCBIMCgRuYW1lGAUgASgJEhMKC21vbml0b3JfcGluGAYgASgNEloKFmRldGVjdGlvbl90cmlnZ2VyX3R5cGUYByABKA4yOi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcuVHJpZ2dlclR5cGUSEgoKdXNlX3B1bGx1cBgIIAEoCCKIAQoLVHJpZ2dlclR5cGUSDQoJTE9HSUNfTE9XEAASDgoKTE9HSUNfSElHSBABEhAKDEZBTExJTkdfRURHRRACEg8KC1JJU0lOR19FREdFEAMSGgoWRUlUSEVSX0VER0VfQUNUSVZFX0xPVxAEEhsKF0VJVEhFUl9FREdFX0FDVElWRV9ISUdIEAUa5AIKC0F1ZGlvQ29uZmlnEhYKDmNvZGVjMl9lbmFibGVkGAEgASgIEg8KB3B0dF9waW4YAiABKA0SQAoHYml0cmF0ZRgDIAEoDjIvLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkF1ZGlvQ29uZmlnLkF1ZGlvX0JhdWQSDgoGaTJzX3dzGAQgASgNEg4KBmkyc19zZBgFIAEoDRIPCgdpMnNfZGluGAYgASgNEg8KB2kyc19zY2sYByABKA0ipwEKCkF1ZGlvX0JhdWQSEgoOQ09ERUMyX0RFRkFVTFQQABIPCgtDT0RFQzJfMzIwMBABEg8KC0NPREVDMl8yNDAwEAISDwoLQ09ERUMyXzE2MDAQAxIPCgtDT0RFQzJfMTQwMBAEEg8KC0NPREVDMl8xMzAwEAUSDwoLQ09ERUMyXzEyMDAQBhIOCgpDT0RFQzJfNzAwEAcSDwoLQ09ERUMyXzcwMEIQCBp2ChBQYXhjb3VudGVyQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSIgoacGF4Y291bnRlcl91cGRhdGVfaW50ZXJ2YWwYAiABKA0SFgoOd2lmaV90aHJlc2hvbGQYAyABKAUSFQoNYmxlX3RocmVzaG9sZBgEIAEoBRr9BAoMU2VyaWFsQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSDAoEZWNobxgCIAEoCBILCgNyeGQYAyABKA0SCwoDdHhkGAQgASgNEj8KBGJhdWQYBSABKA4yMS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWcuU2VyaWFsX0JhdWQSDwoHdGltZW91dBgGIAEoDRI/CgRtb2RlGAcgASgOMjEubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnLlNlcmlhbF9Nb2RlEiQKHG92ZXJyaWRlX2NvbnNvbGVfc2VyaWFsX3BvcnQYCCABKAgiigIKC1NlcmlhbF9CYXVkEhAKDEJBVURfREVGQVVMVBAAEgwKCEJBVURfMTEwEAESDAoIQkFVRF8zMDAQAhIMCghCQVVEXzYwMBADEg0KCUJBVURfMTIwMBAEEg0KCUJBVURfMjQwMBAFEg0KCUJBVURfNDgwMBAGEg0KCUJBVURfOTYwMBAHEg4KCkJBVURfMTkyMDAQCBIOCgpCQVVEXzM4NDAwEAkSDgoKQkFVRF81NzYwMBAKEg8KC0JBVURfMTE1MjAwEAsSDwoLQkFVRF8yMzA0MDAQDBIPCgtCQVVEXzQ2MDgwMBANEg8KC0JBVURfNTc2MDAwEA4SDwoLQkFVRF85MjE2MDAQDyJuCgtTZXJpYWxfTW9kZRILCgdERUZBVUxUEAASCgoGU0lNUExFEAESCQoFUFJPVE8QAhILCgdURVhUTVNHEAMSCAoETk1FQRAEEgsKB0NBTFRPUE8QBRIICgRXUzg1EAYSDQoJVkVfRElSRUNUEAca6QIKGkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSEQoJb3V0cHV0X21zGAIgASgNEg4KBm91dHB1dBgDIAEoDRIUCgxvdXRwdXRfdmlicmEYCCABKA0SFQoNb3V0cHV0X2J1enplchgJIAEoDRIOCgZhY3RpdmUYBCABKAgSFQoNYWxlcnRfbWVzc2FnZRgFIAEoCBIbChNhbGVydF9tZXNzYWdlX3ZpYnJhGAogASgIEhwKFGFsZXJ0X21lc3NhZ2VfYnV6emVyGAsgASgIEhIKCmFsZXJ0X2JlbGwYBiABKAgSGAoQYWxlcnRfYmVsbF92aWJyYRgMIAEoCBIZChFhbGVydF9iZWxsX2J1enplchgNIAEoCBIPCgd1c2VfcHdtGAcgASgIEhMKC25hZ190aW1lb3V0GA4gASgNEhkKEXVzZV9pMnNfYXNfYnV6emVyGA8gASgIGpcBChJTdG9yZUZvcndhcmRDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIRCgloZWFydGJlYXQYAiABKAgSDwoHcmVjb3JkcxgDIAEoDRIaChJoaXN0b3J5X3JldHVybl9tYXgYBCABKA0SHQoVaGlzdG9yeV9yZXR1cm5fd2luZG93GAUgASgNEhEKCWlzX3NlcnZlchgGIAEoCBpACg9SYW5nZVRlc3RDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIOCgZzZW5kZXIYAiABKA0SDAoEc2F2ZRgDIAEoCBrJAwoPVGVsZW1ldHJ5Q29uZmlnEh4KFmRldmljZV91cGRhdGVfaW50ZXJ2YWwYASABKA0SIwobZW52aXJvbm1lbnRfdXBkYXRlX2ludGVydmFsGAIgASgNEicKH2Vudmlyb25tZW50X21lYXN1cmVtZW50X2VuYWJsZWQYAyABKAgSIgoaZW52aXJvbm1lbnRfc2NyZWVuX2VuYWJsZWQYBCABKAgSJgoeZW52aXJvbm1lbnRfZGlzcGxheV9mYWhyZW5oZWl0GAUgASgIEhsKE2Fpcl9xdWFsaXR5X2VuYWJsZWQYBiABKAgSHAoUYWlyX3F1YWxpdHlfaW50ZXJ2YWwYByABKA0SIQoZcG93ZXJfbWVhc3VyZW1lbnRfZW5hYmxlZBgIIAEoCBIdChVwb3dlcl91cGRhdGVfaW50ZXJ2YWwYCSABKA0SHAoUcG93ZXJfc2NyZWVuX2VuYWJsZWQYCiABKAgSIgoaaGVhbHRoX21lYXN1cmVtZW50X2VuYWJsZWQYCyABKAgSHgoWaGVhbHRoX3VwZGF0ZV9pbnRlcnZhbBgMIAEoDRIdChVoZWFsdGhfc2NyZWVuX2VuYWJsZWQYDSABKAga1gQKE0Nhbm5lZE1lc3NhZ2VDb25maWcSFwoPcm90YXJ5MV9lbmFibGVkGAEgASgIEhkKEWlucHV0YnJva2VyX3Bpbl9hGAIgASgNEhkKEWlucHV0YnJva2VyX3Bpbl9iGAMgASgNEh0KFWlucHV0YnJva2VyX3Bpbl9wcmVzcxgEIAEoDRJZChRpbnB1dGJyb2tlcl9ldmVudF9jdxgFIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISWgoVaW5wdXRicm9rZXJfZXZlbnRfY2N3GAYgASgOMjsubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQ2FubmVkTWVzc2FnZUNvbmZpZy5JbnB1dEV2ZW50Q2hhchJcChdpbnB1dGJyb2tlcl9ldmVudF9wcmVzcxgHIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISFwoPdXBkb3duMV9lbmFibGVkGAggASgIEg8KB2VuYWJsZWQYCSABKAgSGgoSYWxsb3dfaW5wdXRfc291cmNlGAogASgJEhEKCXNlbmRfYmVsbBgLIAEoCCJjCg5JbnB1dEV2ZW50Q2hhchIICgROT05FEAASBgoCVVAQERIICgRET1dOEBISCAoETEVGVBATEgkKBVJJR0hUEBQSCgoGU0VMRUNUEAoSCAoEQkFDSxAbEgoKBkNBTkNFTBAYGmUKFUFtYmllbnRMaWdodGluZ0NvbmZpZxIRCglsZWRfc3RhdGUYASABKAgSDwoHY3VycmVudBgCIAEoDRILCgNyZWQYAyABKA0SDQoFZ3JlZW4YBCABKA0SDAoEYmx1ZRgFIAEoDUIRCg9wYXlsb2FkX3ZhcmlhbnQiZAoRUmVtb3RlSGFyZHdhcmVQaW4SEAoIZ3Bpb19waW4YASABKA0SDAoEbmFtZRgCIAEoCRIvCgR0eXBlGAMgASgOMiEubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpblR5cGUqSQoVUmVtb3RlSGFyZHdhcmVQaW5UeXBlEgsKB1VOS05PV04QABIQCgxESUdJVEFMX1JFQUQQARIRCg1ESUdJVEFMX1dSSVRFEAJCZwoTY29tLmdlZWtzdmlsbGUubWVzaEISTW9kdWxlQ29uZmlnUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Io = /* @__PURE__ */ P(I, 0), Lo = /* @__PURE__ */ P(I, 0, 0), Ro = /* @__PURE__ */ P(I, 0, 1), zo = /* @__PURE__ */ P(I, 0, 2), Bo = /* @__PURE__ */ P(I, 0, 3), Vo = /* @__PURE__ */ P(I, 0, 4), Ho = /* @__PURE__ */ function(e) {
	return e[e.LOGIC_LOW = 0] = "LOGIC_LOW", e[e.LOGIC_HIGH = 1] = "LOGIC_HIGH", e[e.FALLING_EDGE = 2] = "FALLING_EDGE", e[e.RISING_EDGE = 3] = "RISING_EDGE", e[e.EITHER_EDGE_ACTIVE_LOW = 4] = "EITHER_EDGE_ACTIVE_LOW", e[e.EITHER_EDGE_ACTIVE_HIGH = 5] = "EITHER_EDGE_ACTIVE_HIGH", e;
}({}), Uo = /* @__PURE__ */ N(I, 0, 4, 0), Wo = /* @__PURE__ */ P(I, 0, 5), Go = /* @__PURE__ */ function(e) {
	return e[e.CODEC2_DEFAULT = 0] = "CODEC2_DEFAULT", e[e.CODEC2_3200 = 1] = "CODEC2_3200", e[e.CODEC2_2400 = 2] = "CODEC2_2400", e[e.CODEC2_1600 = 3] = "CODEC2_1600", e[e.CODEC2_1400 = 4] = "CODEC2_1400", e[e.CODEC2_1300 = 5] = "CODEC2_1300", e[e.CODEC2_1200 = 6] = "CODEC2_1200", e[e.CODEC2_700 = 7] = "CODEC2_700", e[e.CODEC2_700B = 8] = "CODEC2_700B", e;
}({}), Ko = /* @__PURE__ */ N(I, 0, 5, 0), qo = /* @__PURE__ */ P(I, 0, 6), Jo = /* @__PURE__ */ P(I, 0, 7), Yo = /* @__PURE__ */ function(e) {
	return e[e.BAUD_DEFAULT = 0] = "BAUD_DEFAULT", e[e.BAUD_110 = 1] = "BAUD_110", e[e.BAUD_300 = 2] = "BAUD_300", e[e.BAUD_600 = 3] = "BAUD_600", e[e.BAUD_1200 = 4] = "BAUD_1200", e[e.BAUD_2400 = 5] = "BAUD_2400", e[e.BAUD_4800 = 6] = "BAUD_4800", e[e.BAUD_9600 = 7] = "BAUD_9600", e[e.BAUD_19200 = 8] = "BAUD_19200", e[e.BAUD_38400 = 9] = "BAUD_38400", e[e.BAUD_57600 = 10] = "BAUD_57600", e[e.BAUD_115200 = 11] = "BAUD_115200", e[e.BAUD_230400 = 12] = "BAUD_230400", e[e.BAUD_460800 = 13] = "BAUD_460800", e[e.BAUD_576000 = 14] = "BAUD_576000", e[e.BAUD_921600 = 15] = "BAUD_921600", e;
}({}), Xo = /* @__PURE__ */ N(I, 0, 7, 0), Zo = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.SIMPLE = 1] = "SIMPLE", e[e.PROTO = 2] = "PROTO", e[e.TEXTMSG = 3] = "TEXTMSG", e[e.NMEA = 4] = "NMEA", e[e.CALTOPO = 5] = "CALTOPO", e[e.WS85 = 6] = "WS85", e[e.VE_DIRECT = 7] = "VE_DIRECT", e;
}({}), Qo = /* @__PURE__ */ N(I, 0, 7, 1), $o = /* @__PURE__ */ P(I, 0, 8), es = /* @__PURE__ */ P(I, 0, 9), ts = /* @__PURE__ */ P(I, 0, 10), ns = /* @__PURE__ */ P(I, 0, 11), rs = /* @__PURE__ */ P(I, 0, 12), is = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.UP = 17] = "UP", e[e.DOWN = 18] = "DOWN", e[e.LEFT = 19] = "LEFT", e[e.RIGHT = 20] = "RIGHT", e[e.SELECT = 10] = "SELECT", e[e.BACK = 27] = "BACK", e[e.CANCEL = 24] = "CANCEL", e;
}({}), as = /* @__PURE__ */ N(I, 0, 12, 0), os = /* @__PURE__ */ P(I, 0, 13), ss = /* @__PURE__ */ P(I, 1), cs = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN = 0] = "UNKNOWN", e[e.DIGITAL_READ = 1] = "DIGITAL_READ", e[e.DIGITAL_WRITE = 2] = "DIGITAL_WRITE", e;
}({}), ls = /* @__PURE__ */ N(I, 0), R = E({
	PortNum: () => ds,
	PortNumSchema: () => fs,
	file_portnums: () => us
}), us = /* @__PURE__ */ Oa("Cg5wb3J0bnVtcy5wcm90bxIKbWVzaHRhc3RpYyrlBAoHUG9ydE51bRIPCgtVTktOT1dOX0FQUBAAEhQKEFRFWFRfTUVTU0FHRV9BUFAQARIXChNSRU1PVEVfSEFSRFdBUkVfQVBQEAISEAoMUE9TSVRJT05fQVBQEAMSEAoMTk9ERUlORk9fQVBQEAQSDwoLUk9VVElOR19BUFAQBRINCglBRE1JTl9BUFAQBhIfChtURVhUX01FU1NBR0VfQ09NUFJFU1NFRF9BUFAQBxIQCgxXQVlQT0lOVF9BUFAQCBINCglBVURJT19BUFAQCRIYChRERVRFQ1RJT05fU0VOU09SX0FQUBAKEg0KCUFMRVJUX0FQUBALEhgKFEtFWV9WRVJJRklDQVRJT05fQVBQEAwSDQoJUkVQTFlfQVBQECASEQoNSVBfVFVOTkVMX0FQUBAhEhIKDlBBWENPVU5URVJfQVBQECISDgoKU0VSSUFMX0FQUBBAEhUKEVNUT1JFX0ZPUldBUkRfQVBQEEESEgoOUkFOR0VfVEVTVF9BUFAQQhIRCg1URUxFTUVUUllfQVBQEEMSCwoHWlBTX0FQUBBEEhEKDVNJTVVMQVRPUl9BUFAQRRISCg5UUkFDRVJPVVRFX0FQUBBGEhQKEE5FSUdIQk9SSU5GT19BUFAQRxIPCgtBVEFLX1BMVUdJThBIEhIKDk1BUF9SRVBPUlRfQVBQEEkSEwoPUE9XRVJTVFJFU1NfQVBQEEoSGAoUUkVUSUNVTFVNX1RVTk5FTF9BUFAQTBIQCgtQUklWQVRFX0FQUBCAAhITCg5BVEFLX0ZPUldBUkRFUhCBAhIICgNNQVgQ/wNCXQoTY29tLmdlZWtzdmlsbGUubWVzaEIIUG9ydG51bXNaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), ds = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN_APP = 0] = "UNKNOWN_APP", e[e.TEXT_MESSAGE_APP = 1] = "TEXT_MESSAGE_APP", e[e.REMOTE_HARDWARE_APP = 2] = "REMOTE_HARDWARE_APP", e[e.POSITION_APP = 3] = "POSITION_APP", e[e.NODEINFO_APP = 4] = "NODEINFO_APP", e[e.ROUTING_APP = 5] = "ROUTING_APP", e[e.ADMIN_APP = 6] = "ADMIN_APP", e[e.TEXT_MESSAGE_COMPRESSED_APP = 7] = "TEXT_MESSAGE_COMPRESSED_APP", e[e.WAYPOINT_APP = 8] = "WAYPOINT_APP", e[e.AUDIO_APP = 9] = "AUDIO_APP", e[e.DETECTION_SENSOR_APP = 10] = "DETECTION_SENSOR_APP", e[e.ALERT_APP = 11] = "ALERT_APP", e[e.KEY_VERIFICATION_APP = 12] = "KEY_VERIFICATION_APP", e[e.REPLY_APP = 32] = "REPLY_APP", e[e.IP_TUNNEL_APP = 33] = "IP_TUNNEL_APP", e[e.PAXCOUNTER_APP = 34] = "PAXCOUNTER_APP", e[e.SERIAL_APP = 64] = "SERIAL_APP", e[e.STORE_FORWARD_APP = 65] = "STORE_FORWARD_APP", e[e.RANGE_TEST_APP = 66] = "RANGE_TEST_APP", e[e.TELEMETRY_APP = 67] = "TELEMETRY_APP", e[e.ZPS_APP = 68] = "ZPS_APP", e[e.SIMULATOR_APP = 69] = "SIMULATOR_APP", e[e.TRACEROUTE_APP = 70] = "TRACEROUTE_APP", e[e.NEIGHBORINFO_APP = 71] = "NEIGHBORINFO_APP", e[e.ATAK_PLUGIN = 72] = "ATAK_PLUGIN", e[e.MAP_REPORT_APP = 73] = "MAP_REPORT_APP", e[e.POWERSTRESS_APP = 74] = "POWERSTRESS_APP", e[e.RETICULUM_TUNNEL_APP = 76] = "RETICULUM_TUNNEL_APP", e[e.PRIVATE_APP = 256] = "PRIVATE_APP", e[e.ATAK_FORWARDER = 257] = "ATAK_FORWARDER", e[e.MAX = 511] = "MAX", e;
}({}), fs = /* @__PURE__ */ N(us, 0), ps = E({
	AirQualityMetricsSchema: () => vs,
	DeviceMetricsSchema: () => hs,
	EnvironmentMetricsSchema: () => gs,
	HealthMetricsSchema: () => bs,
	HostMetricsSchema: () => xs,
	LocalStatsSchema: () => ys,
	Nau7802ConfigSchema: () => Cs,
	PowerMetricsSchema: () => _s,
	TelemetrySchema: () => Ss,
	TelemetrySensorType: () => ws,
	TelemetrySensorTypeSchema: () => Ts,
	file_telemetry: () => ms
}), ms = /* @__PURE__ */ Oa("Cg90ZWxlbWV0cnkucHJvdG8SCm1lc2h0YXN0aWMi8wEKDURldmljZU1ldHJpY3MSGgoNYmF0dGVyeV9sZXZlbBgBIAEoDUgAiAEBEhQKB3ZvbHRhZ2UYAiABKAJIAYgBARIgChNjaGFubmVsX3V0aWxpemF0aW9uGAMgASgCSAKIAQESGAoLYWlyX3V0aWxfdHgYBCABKAJIA4gBARIbCg51cHRpbWVfc2Vjb25kcxgFIAEoDUgEiAEBQhAKDl9iYXR0ZXJ5X2xldmVsQgoKCF92b2x0YWdlQhYKFF9jaGFubmVsX3V0aWxpemF0aW9uQg4KDF9haXJfdXRpbF90eEIRCg9fdXB0aW1lX3NlY29uZHMiggcKEkVudmlyb25tZW50TWV0cmljcxIYCgt0ZW1wZXJhdHVyZRgBIAEoAkgAiAEBEh4KEXJlbGF0aXZlX2h1bWlkaXR5GAIgASgCSAGIAQESIAoTYmFyb21ldHJpY19wcmVzc3VyZRgDIAEoAkgCiAEBEhsKDmdhc19yZXNpc3RhbmNlGAQgASgCSAOIAQESFAoHdm9sdGFnZRgFIAEoAkgEiAEBEhQKB2N1cnJlbnQYBiABKAJIBYgBARIQCgNpYXEYByABKA1IBogBARIVCghkaXN0YW5jZRgIIAEoAkgHiAEBEhAKA2x1eBgJIAEoAkgIiAEBEhYKCXdoaXRlX2x1eBgKIAEoAkgJiAEBEhMKBmlyX2x1eBgLIAEoAkgKiAEBEhMKBnV2X2x1eBgMIAEoAkgLiAEBEhsKDndpbmRfZGlyZWN0aW9uGA0gASgNSAyIAQESFwoKd2luZF9zcGVlZBgOIAEoAkgNiAEBEhMKBndlaWdodBgPIAEoAkgOiAEBEhYKCXdpbmRfZ3VzdBgQIAEoAkgPiAEBEhYKCXdpbmRfbHVsbBgRIAEoAkgQiAEBEhYKCXJhZGlhdGlvbhgSIAEoAkgRiAEBEhgKC3JhaW5mYWxsXzFoGBMgASgCSBKIAQESGQoMcmFpbmZhbGxfMjRoGBQgASgCSBOIAQESGgoNc29pbF9tb2lzdHVyZRgVIAEoDUgUiAEBEh0KEHNvaWxfdGVtcGVyYXR1cmUYFiABKAJIFYgBAUIOCgxfdGVtcGVyYXR1cmVCFAoSX3JlbGF0aXZlX2h1bWlkaXR5QhYKFF9iYXJvbWV0cmljX3ByZXNzdXJlQhEKD19nYXNfcmVzaXN0YW5jZUIKCghfdm9sdGFnZUIKCghfY3VycmVudEIGCgRfaWFxQgsKCV9kaXN0YW5jZUIGCgRfbHV4QgwKCl93aGl0ZV9sdXhCCQoHX2lyX2x1eEIJCgdfdXZfbHV4QhEKD193aW5kX2RpcmVjdGlvbkINCgtfd2luZF9zcGVlZEIJCgdfd2VpZ2h0QgwKCl93aW5kX2d1c3RCDAoKX3dpbmRfbHVsbEIMCgpfcmFkaWF0aW9uQg4KDF9yYWluZmFsbF8xaEIPCg1fcmFpbmZhbGxfMjRoQhAKDl9zb2lsX21vaXN0dXJlQhMKEV9zb2lsX3RlbXBlcmF0dXJlIooCCgxQb3dlck1ldHJpY3MSGAoLY2gxX3ZvbHRhZ2UYASABKAJIAIgBARIYCgtjaDFfY3VycmVudBgCIAEoAkgBiAEBEhgKC2NoMl92b2x0YWdlGAMgASgCSAKIAQESGAoLY2gyX2N1cnJlbnQYBCABKAJIA4gBARIYCgtjaDNfdm9sdGFnZRgFIAEoAkgEiAEBEhgKC2NoM19jdXJyZW50GAYgASgCSAWIAQFCDgoMX2NoMV92b2x0YWdlQg4KDF9jaDFfY3VycmVudEIOCgxfY2gyX3ZvbHRhZ2VCDgoMX2NoMl9jdXJyZW50Qg4KDF9jaDNfdm9sdGFnZUIOCgxfY2gzX2N1cnJlbnQihQUKEUFpclF1YWxpdHlNZXRyaWNzEhoKDXBtMTBfc3RhbmRhcmQYASABKA1IAIgBARIaCg1wbTI1X3N0YW5kYXJkGAIgASgNSAGIAQESGwoOcG0xMDBfc3RhbmRhcmQYAyABKA1IAogBARIfChJwbTEwX2Vudmlyb25tZW50YWwYBCABKA1IA4gBARIfChJwbTI1X2Vudmlyb25tZW50YWwYBSABKA1IBIgBARIgChNwbTEwMF9lbnZpcm9ubWVudGFsGAYgASgNSAWIAQESGwoOcGFydGljbGVzXzAzdW0YByABKA1IBogBARIbCg5wYXJ0aWNsZXNfMDV1bRgIIAEoDUgHiAEBEhsKDnBhcnRpY2xlc18xMHVtGAkgASgNSAiIAQESGwoOcGFydGljbGVzXzI1dW0YCiABKA1ICYgBARIbCg5wYXJ0aWNsZXNfNTB1bRgLIAEoDUgKiAEBEhwKD3BhcnRpY2xlc18xMDB1bRgMIAEoDUgLiAEBEhAKA2NvMhgNIAEoDUgMiAEBQhAKDl9wbTEwX3N0YW5kYXJkQhAKDl9wbTI1X3N0YW5kYXJkQhEKD19wbTEwMF9zdGFuZGFyZEIVChNfcG0xMF9lbnZpcm9ubWVudGFsQhUKE19wbTI1X2Vudmlyb25tZW50YWxCFgoUX3BtMTAwX2Vudmlyb25tZW50YWxCEQoPX3BhcnRpY2xlc18wM3VtQhEKD19wYXJ0aWNsZXNfMDV1bUIRCg9fcGFydGljbGVzXzEwdW1CEQoPX3BhcnRpY2xlc18yNXVtQhEKD19wYXJ0aWNsZXNfNTB1bUISChBfcGFydGljbGVzXzEwMHVtQgYKBF9jbzIi0gIKCkxvY2FsU3RhdHMSFgoOdXB0aW1lX3NlY29uZHMYASABKA0SGwoTY2hhbm5lbF91dGlsaXphdGlvbhgCIAEoAhITCgthaXJfdXRpbF90eBgDIAEoAhIWCg5udW1fcGFja2V0c190eBgEIAEoDRIWCg5udW1fcGFja2V0c19yeBgFIAEoDRIaChJudW1fcGFja2V0c19yeF9iYWQYBiABKA0SGAoQbnVtX29ubGluZV9ub2RlcxgHIAEoDRIXCg9udW1fdG90YWxfbm9kZXMYCCABKA0SEwoLbnVtX3J4X2R1cGUYCSABKA0SFAoMbnVtX3R4X3JlbGF5GAogASgNEh0KFW51bV90eF9yZWxheV9jYW5jZWxlZBgLIAEoDRIYChBoZWFwX3RvdGFsX2J5dGVzGAwgASgNEhcKD2hlYXBfZnJlZV9ieXRlcxgNIAEoDSJ7Cg1IZWFsdGhNZXRyaWNzEhYKCWhlYXJ0X2JwbRgBIAEoDUgAiAEBEhEKBHNwTzIYAiABKA1IAYgBARIYCgt0ZW1wZXJhdHVyZRgDIAEoAkgCiAEBQgwKCl9oZWFydF9icG1CBwoFX3NwTzJCDgoMX3RlbXBlcmF0dXJlIpECCgtIb3N0TWV0cmljcxIWCg51cHRpbWVfc2Vjb25kcxgBIAEoDRIVCg1mcmVlbWVtX2J5dGVzGAIgASgEEhcKD2Rpc2tmcmVlMV9ieXRlcxgDIAEoBBIcCg9kaXNrZnJlZTJfYnl0ZXMYBCABKARIAIgBARIcCg9kaXNrZnJlZTNfYnl0ZXMYBSABKARIAYgBARINCgVsb2FkMRgGIAEoDRINCgVsb2FkNRgHIAEoDRIOCgZsb2FkMTUYCCABKA0SGAoLdXNlcl9zdHJpbmcYCSABKAlIAogBAUISChBfZGlza2ZyZWUyX2J5dGVzQhIKEF9kaXNrZnJlZTNfYnl0ZXNCDgoMX3VzZXJfc3RyaW5nIp4DCglUZWxlbWV0cnkSDAoEdGltZRgBIAEoBxIzCg5kZXZpY2VfbWV0cmljcxgCIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljc0gAEj0KE2Vudmlyb25tZW50X21ldHJpY3MYAyABKAsyHi5tZXNodGFzdGljLkVudmlyb25tZW50TWV0cmljc0gAEjwKE2Fpcl9xdWFsaXR5X21ldHJpY3MYBCABKAsyHS5tZXNodGFzdGljLkFpclF1YWxpdHlNZXRyaWNzSAASMQoNcG93ZXJfbWV0cmljcxgFIAEoCzIYLm1lc2h0YXN0aWMuUG93ZXJNZXRyaWNzSAASLQoLbG9jYWxfc3RhdHMYBiABKAsyFi5tZXNodGFzdGljLkxvY2FsU3RhdHNIABIzCg5oZWFsdGhfbWV0cmljcxgHIAEoCzIZLm1lc2h0YXN0aWMuSGVhbHRoTWV0cmljc0gAEi8KDGhvc3RfbWV0cmljcxgIIAEoCzIXLm1lc2h0YXN0aWMuSG9zdE1ldHJpY3NIAEIJCgd2YXJpYW50Ij4KDU5hdTc4MDJDb25maWcSEgoKemVyb09mZnNldBgBIAEoBRIZChFjYWxpYnJhdGlvbkZhY3RvchgCIAEoAiqsBAoTVGVsZW1ldHJ5U2Vuc29yVHlwZRIQCgxTRU5TT1JfVU5TRVQQABIKCgZCTUUyODAQARIKCgZCTUU2ODAQAhILCgdNQ1A5ODA4EAMSCgoGSU5BMjYwEAQSCgoGSU5BMjE5EAUSCgoGQk1QMjgwEAYSCQoFU0hUQzMQBxIJCgVMUFMyMhAIEgsKB1FNQzYzMTAQCRILCgdRTUk4NjU4EAoSDAoIUU1DNTg4M0wQCxIJCgVTSFQzMRAMEgwKCFBNU0EwMDNJEA0SCwoHSU5BMzIyMRAOEgoKBkJNUDA4NRAPEgwKCFJDV0w5NjIwEBASCQoFU0hUNFgQERIMCghWRU1MNzcwMBASEgwKCE1MWDkwNjMyEBMSCwoHT1BUMzAwMRAUEgwKCExUUjM5MFVWEBUSDgoKVFNMMjU5MTFGThAWEgkKBUFIVDEwEBcSEAoMREZST0JPVF9MQVJLEBgSCwoHTkFVNzgwMhAZEgoKBkJNUDNYWBAaEgwKCElDTTIwOTQ4EBsSDAoITUFYMTcwNDgQHBIRCg1DVVNUT01fU0VOU09SEB0SDAoITUFYMzAxMDIQHhIMCghNTFg5MDYxNBAfEgkKBVNDRDRYECASCwoHUkFEU0VOUxAhEgoKBklOQTIyNhAiEhAKDERGUk9CT1RfUkFJThAjEgoKBkRQUzMxMBAkEgwKCFJBSzEyMDM1ECUSDAoITUFYMTcyNjEQJhILCgdQQ1QyMDc1ECdCZAoTY29tLmdlZWtzdmlsbGUubWVzaEIPVGVsZW1ldHJ5UHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), hs = /* @__PURE__ */ P(ms, 0), gs = /* @__PURE__ */ P(ms, 1), _s = /* @__PURE__ */ P(ms, 2), vs = /* @__PURE__ */ P(ms, 3), ys = /* @__PURE__ */ P(ms, 4), bs = /* @__PURE__ */ P(ms, 5), xs = /* @__PURE__ */ P(ms, 6), Ss = /* @__PURE__ */ P(ms, 7), Cs = /* @__PURE__ */ P(ms, 8), ws = /* @__PURE__ */ function(e) {
	return e[e.SENSOR_UNSET = 0] = "SENSOR_UNSET", e[e.BME280 = 1] = "BME280", e[e.BME680 = 2] = "BME680", e[e.MCP9808 = 3] = "MCP9808", e[e.INA260 = 4] = "INA260", e[e.INA219 = 5] = "INA219", e[e.BMP280 = 6] = "BMP280", e[e.SHTC3 = 7] = "SHTC3", e[e.LPS22 = 8] = "LPS22", e[e.QMC6310 = 9] = "QMC6310", e[e.QMI8658 = 10] = "QMI8658", e[e.QMC5883L = 11] = "QMC5883L", e[e.SHT31 = 12] = "SHT31", e[e.PMSA003I = 13] = "PMSA003I", e[e.INA3221 = 14] = "INA3221", e[e.BMP085 = 15] = "BMP085", e[e.RCWL9620 = 16] = "RCWL9620", e[e.SHT4X = 17] = "SHT4X", e[e.VEML7700 = 18] = "VEML7700", e[e.MLX90632 = 19] = "MLX90632", e[e.OPT3001 = 20] = "OPT3001", e[e.LTR390UV = 21] = "LTR390UV", e[e.TSL25911FN = 22] = "TSL25911FN", e[e.AHT10 = 23] = "AHT10", e[e.DFROBOT_LARK = 24] = "DFROBOT_LARK", e[e.NAU7802 = 25] = "NAU7802", e[e.BMP3XX = 26] = "BMP3XX", e[e.ICM20948 = 27] = "ICM20948", e[e.MAX17048 = 28] = "MAX17048", e[e.CUSTOM_SENSOR = 29] = "CUSTOM_SENSOR", e[e.MAX30102 = 30] = "MAX30102", e[e.MLX90614 = 31] = "MLX90614", e[e.SCD4X = 32] = "SCD4X", e[e.RADSENS = 33] = "RADSENS", e[e.INA226 = 34] = "INA226", e[e.DFROBOT_RAIN = 35] = "DFROBOT_RAIN", e[e.DPS310 = 36] = "DPS310", e[e.RAK12035 = 37] = "RAK12035", e[e.MAX17261 = 38] = "MAX17261", e[e.PCT2075 = 39] = "PCT2075", e;
}({}), Ts = /* @__PURE__ */ N(ms, 0), Es = E({
	XModemSchema: () => Os,
	XModem_Control: () => ks,
	XModem_ControlSchema: () => As,
	file_xmodem: () => Ds
}), Ds = /* @__PURE__ */ Oa("Cgx4bW9kZW0ucHJvdG8SCm1lc2h0YXN0aWMitgEKBlhNb2RlbRIrCgdjb250cm9sGAEgASgOMhoubWVzaHRhc3RpYy5YTW9kZW0uQ29udHJvbBILCgNzZXEYAiABKA0SDQoFY3JjMTYYAyABKA0SDgoGYnVmZmVyGAQgASgMIlMKB0NvbnRyb2wSBwoDTlVMEAASBwoDU09IEAESBwoDU1RYEAISBwoDRU9UEAQSBwoDQUNLEAYSBwoDTkFLEBUSBwoDQ0FOEBgSCQoFQ1RSTFoQGkJhChNjb20uZ2Vla3N2aWxsZS5tZXNoQgxYbW9kZW1Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Os = /* @__PURE__ */ P(Ds, 0), ks = /* @__PURE__ */ function(e) {
	return e[e.NUL = 0] = "NUL", e[e.SOH = 1] = "SOH", e[e.STX = 2] = "STX", e[e.EOT = 4] = "EOT", e[e.ACK = 6] = "ACK", e[e.NAK = 21] = "NAK", e[e.CAN = 24] = "CAN", e[e.CTRLZ = 26] = "CTRLZ", e;
}({}), As = /* @__PURE__ */ N(Ds, 0, 0), z = E({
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
	file_mesh: () => B,
	resend_chunksSchema: () => vc
}), B = /* @__PURE__ */ Oa("CgptZXNoLnByb3RvEgptZXNodGFzdGljIocHCghQb3NpdGlvbhIXCgpsYXRpdHVkZV9pGAEgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAiABKA9IAYgBARIVCghhbHRpdHVkZRgDIAEoBUgCiAEBEgwKBHRpbWUYBCABKAcSNwoPbG9jYXRpb25fc291cmNlGAUgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5Mb2NTb3VyY2USNwoPYWx0aXR1ZGVfc291cmNlGAYgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5BbHRTb3VyY2USEQoJdGltZXN0YW1wGAcgASgHEh8KF3RpbWVzdGFtcF9taWxsaXNfYWRqdXN0GAggASgFEhkKDGFsdGl0dWRlX2hhZRgJIAEoEUgDiAEBEigKG2FsdGl0dWRlX2dlb2lkYWxfc2VwYXJhdGlvbhgKIAEoEUgEiAEBEgwKBFBET1AYCyABKA0SDAoESERPUBgMIAEoDRIMCgRWRE9QGA0gASgNEhQKDGdwc19hY2N1cmFjeRgOIAEoDRIZCgxncm91bmRfc3BlZWQYDyABKA1IBYgBARIZCgxncm91bmRfdHJhY2sYECABKA1IBogBARITCgtmaXhfcXVhbGl0eRgRIAEoDRIQCghmaXhfdHlwZRgSIAEoDRIUCgxzYXRzX2luX3ZpZXcYEyABKA0SEQoJc2Vuc29yX2lkGBQgASgNEhMKC25leHRfdXBkYXRlGBUgASgNEhIKCnNlcV9udW1iZXIYFiABKA0SFgoOcHJlY2lzaW9uX2JpdHMYFyABKA0iTgoJTG9jU291cmNlEg0KCUxPQ19VTlNFVBAAEg4KCkxPQ19NQU5VQUwQARIQCgxMT0NfSU5URVJOQUwQAhIQCgxMT0NfRVhURVJOQUwQAyJiCglBbHRTb3VyY2USDQoJQUxUX1VOU0VUEAASDgoKQUxUX01BTlVBTBABEhAKDEFMVF9JTlRFUk5BTBACEhAKDEFMVF9FWFRFUk5BTBADEhIKDkFMVF9CQVJPTUVUUklDEARCDQoLX2xhdGl0dWRlX2lCDgoMX2xvbmdpdHVkZV9pQgsKCV9hbHRpdHVkZUIPCg1fYWx0aXR1ZGVfaGFlQh4KHF9hbHRpdHVkZV9nZW9pZGFsX3NlcGFyYXRpb25CDwoNX2dyb3VuZF9zcGVlZEIPCg1fZ3JvdW5kX3RyYWNrIooCCgRVc2VyEgoKAmlkGAEgASgJEhEKCWxvbmdfbmFtZRgCIAEoCRISCgpzaG9ydF9uYW1lGAMgASgJEhMKB21hY2FkZHIYBCABKAxCAhgBEisKCGh3X21vZGVsGAUgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhMKC2lzX2xpY2Vuc2VkGAYgASgIEjIKBHJvbGUYByABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRISCgpwdWJsaWNfa2V5GAggASgMEhwKD2lzX3VubWVzc2FnYWJsZRgJIAEoCEgAiAEBQhIKEF9pc191bm1lc3NhZ2FibGUiWgoOUm91dGVEaXNjb3ZlcnkSDQoFcm91dGUYASADKAcSEwoLc25yX3Rvd2FyZHMYAiADKAUSEgoKcm91dGVfYmFjaxgDIAMoBxIQCghzbnJfYmFjaxgEIAMoBSLiAwoHUm91dGluZxIzCg1yb3V0ZV9yZXF1ZXN0GAEgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKC3JvdXRlX3JlcGx5GAIgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKDGVycm9yX3JlYXNvbhgDIAEoDjIZLm1lc2h0YXN0aWMuUm91dGluZy5FcnJvckgAIrACCgVFcnJvchIICgROT05FEAASDAoITk9fUk9VVEUQARILCgdHT1RfTkFLEAISCwoHVElNRU9VVBADEhAKDE5PX0lOVEVSRkFDRRAEEhIKDk1BWF9SRVRSQU5TTUlUEAUSDgoKTk9fQ0hBTk5FTBAGEg0KCVRPT19MQVJHRRAHEg8KC05PX1JFU1BPTlNFEAgSFAoQRFVUWV9DWUNMRV9MSU1JVBAJEg8KC0JBRF9SRVFVRVNUECASEgoOTk9UX0FVVEhPUklaRUQQIRIOCgpQS0lfRkFJTEVEECISFgoSUEtJX1VOS05PV05fUFVCS0VZECMSGQoVQURNSU5fQkFEX1NFU1NJT05fS0VZECQSIQodQURNSU5fUFVCTElDX0tFWV9VTkFVVEhPUklaRUQQJUIJCgd2YXJpYW50IssBCgREYXRhEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDwoHcGF5bG9hZBgCIAEoDBIVCg13YW50X3Jlc3BvbnNlGAMgASgIEgwKBGRlc3QYBCABKAcSDgoGc291cmNlGAUgASgHEhIKCnJlcXVlc3RfaWQYBiABKAcSEAoIcmVwbHlfaWQYByABKAcSDQoFZW1vamkYCCABKAcSFQoIYml0ZmllbGQYCSABKA1IAIgBAUILCglfYml0ZmllbGQiPgoPS2V5VmVyaWZpY2F0aW9uEg0KBW5vbmNlGAEgASgEEg0KBWhhc2gxGAIgASgMEg0KBWhhc2gyGAMgASgMIrwBCghXYXlwb2ludBIKCgJpZBgBIAEoDRIXCgpsYXRpdHVkZV9pGAIgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAyABKA9IAYgBARIOCgZleHBpcmUYBCABKA0SEQoJbG9ja2VkX3RvGAUgASgNEgwKBG5hbWUYBiABKAkSEwoLZGVzY3JpcHRpb24YByABKAkSDAoEaWNvbhgIIAEoB0INCgtfbGF0aXR1ZGVfaUIOCgxfbG9uZ2l0dWRlX2kibAoWTXF0dENsaWVudFByb3h5TWVzc2FnZRINCgV0b3BpYxgBIAEoCRIOCgRkYXRhGAIgASgMSAASDgoEdGV4dBgDIAEoCUgAEhAKCHJldGFpbmVkGAQgASgIQhEKD3BheWxvYWRfdmFyaWFudCKbBQoKTWVzaFBhY2tldBIMCgRmcm9tGAEgASgHEgoKAnRvGAIgASgHEg8KB2NoYW5uZWwYAyABKA0SIwoHZGVjb2RlZBgEIAEoCzIQLm1lc2h0YXN0aWMuRGF0YUgAEhMKCWVuY3J5cHRlZBgFIAEoDEgAEgoKAmlkGAYgASgHEg8KB3J4X3RpbWUYByABKAcSDgoGcnhfc25yGAggASgCEhEKCWhvcF9saW1pdBgJIAEoDRIQCgh3YW50X2FjaxgKIAEoCBIxCghwcmlvcml0eRgLIAEoDjIfLm1lc2h0YXN0aWMuTWVzaFBhY2tldC5Qcmlvcml0eRIPCgdyeF9yc3NpGAwgASgFEjMKB2RlbGF5ZWQYDSABKA4yHi5tZXNodGFzdGljLk1lc2hQYWNrZXQuRGVsYXllZEICGAESEAoIdmlhX21xdHQYDiABKAgSEQoJaG9wX3N0YXJ0GA8gASgNEhIKCnB1YmxpY19rZXkYECABKAwSFQoNcGtpX2VuY3J5cHRlZBgRIAEoCBIQCghuZXh0X2hvcBgSIAEoDRISCgpyZWxheV9ub2RlGBMgASgNEhAKCHR4X2FmdGVyGBQgASgNIn4KCFByaW9yaXR5EgkKBVVOU0VUEAASBwoDTUlOEAESDgoKQkFDS0dST1VORBAKEgsKB0RFRkFVTFQQQBIMCghSRUxJQUJMRRBGEgwKCFJFU1BPTlNFEFASCAoESElHSBBkEgkKBUFMRVJUEG4SBwoDQUNLEHgSBwoDTUFYEH8iQgoHRGVsYXllZBIMCghOT19ERUxBWRAAEhUKEURFTEFZRURfQlJPQURDQVNUEAESEgoOREVMQVlFRF9ESVJFQ1QQAkIRCg9wYXlsb2FkX3ZhcmlhbnQixwIKCE5vZGVJbmZvEgsKA251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEiYKCHBvc2l0aW9uGAMgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbhILCgNzbnIYBCABKAISEgoKbGFzdF9oZWFyZBgFIAEoBxIxCg5kZXZpY2VfbWV0cmljcxgGIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljcxIPCgdjaGFubmVsGAcgASgNEhAKCHZpYV9tcXR0GAggASgIEhYKCWhvcHNfYXdheRgJIAEoDUgAiAEBEhMKC2lzX2Zhdm9yaXRlGAogASgIEhIKCmlzX2lnbm9yZWQYCyABKAgSIAoYaXNfa2V5X21hbnVhbGx5X3ZlcmlmaWVkGAwgASgIQgwKCl9ob3BzX2F3YXkidAoKTXlOb2RlSW5mbxITCgtteV9ub2RlX251bRgBIAEoDRIUCgxyZWJvb3RfY291bnQYCCABKA0SFwoPbWluX2FwcF92ZXJzaW9uGAsgASgNEhEKCWRldmljZV9pZBgMIAEoDBIPCgdwaW9fZW52GA0gASgJIsABCglMb2dSZWNvcmQSDwoHbWVzc2FnZRgBIAEoCRIMCgR0aW1lGAIgASgHEg4KBnNvdXJjZRgDIAEoCRIqCgVsZXZlbBgEIAEoDjIbLm1lc2h0YXN0aWMuTG9nUmVjb3JkLkxldmVsIlgKBUxldmVsEgkKBVVOU0VUEAASDAoIQ1JJVElDQUwQMhIJCgVFUlJPUhAoEgsKB1dBUk5JTkcQHhIICgRJTkZPEBQSCQoFREVCVUcQChIJCgVUUkFDRRAFIlAKC1F1ZXVlU3RhdHVzEgsKA3JlcxgBIAEoBRIMCgRmcmVlGAIgASgNEg4KBm1heGxlbhgDIAEoDRIWCg5tZXNoX3BhY2tldF9pZBgEIAEoDSL5BQoJRnJvbVJhZGlvEgoKAmlkGAEgASgNEigKBnBhY2tldBgCIAEoCzIWLm1lc2h0YXN0aWMuTWVzaFBhY2tldEgAEikKB215X2luZm8YAyABKAsyFi5tZXNodGFzdGljLk15Tm9kZUluZm9IABIpCglub2RlX2luZm8YBCABKAsyFC5tZXNodGFzdGljLk5vZGVJbmZvSAASJAoGY29uZmlnGAUgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABIrCgpsb2dfcmVjb3JkGAYgASgLMhUubWVzaHRhc3RpYy5Mb2dSZWNvcmRIABIcChJjb25maWdfY29tcGxldGVfaWQYByABKA1IABISCghyZWJvb3RlZBgIIAEoCEgAEjAKDG1vZHVsZUNvbmZpZxgJIAEoCzIYLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnSAASJgoHY2hhbm5lbBgKIAEoCzITLm1lc2h0YXN0aWMuQ2hhbm5lbEgAEi4KC3F1ZXVlU3RhdHVzGAsgASgLMhcubWVzaHRhc3RpYy5RdWV1ZVN0YXR1c0gAEioKDHhtb2RlbVBhY2tldBgMIAEoCzISLm1lc2h0YXN0aWMuWE1vZGVtSAASLgoIbWV0YWRhdGEYDSABKAsyGi5tZXNodGFzdGljLkRldmljZU1ldGFkYXRhSAASRAoWbXF0dENsaWVudFByb3h5TWVzc2FnZRgOIAEoCzIiLm1lc2h0YXN0aWMuTXF0dENsaWVudFByb3h5TWVzc2FnZUgAEigKCGZpbGVJbmZvGA8gASgLMhQubWVzaHRhc3RpYy5GaWxlSW5mb0gAEjwKEmNsaWVudE5vdGlmaWNhdGlvbhgQIAEoCzIeLm1lc2h0YXN0aWMuQ2xpZW50Tm90aWZpY2F0aW9uSAASNAoOZGV2aWNldWlDb25maWcYESABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSABCEQoPcGF5bG9hZF92YXJpYW50IvoDChJDbGllbnROb3RpZmljYXRpb24SFQoIcmVwbHlfaWQYASABKA1IAYgBARIMCgR0aW1lGAIgASgHEioKBWxldmVsGAMgASgOMhsubWVzaHRhc3RpYy5Mb2dSZWNvcmQuTGV2ZWwSDwoHbWVzc2FnZRgEIAEoCRJRCh5rZXlfdmVyaWZpY2F0aW9uX251bWJlcl9pbmZvcm0YCyABKAsyJy5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlckluZm9ybUgAElMKH2tleV92ZXJpZmljYXRpb25fbnVtYmVyX3JlcXVlc3QYDCABKAsyKC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlclJlcXVlc3RIABJCChZrZXlfdmVyaWZpY2F0aW9uX2ZpbmFsGA0gASgLMiAubWVzaHRhc3RpYy5LZXlWZXJpZmljYXRpb25GaW5hbEgAEkAKFWR1cGxpY2F0ZWRfcHVibGljX2tleRgOIAEoCzIfLm1lc2h0YXN0aWMuRHVwbGljYXRlZFB1YmxpY0tleUgAEjQKD2xvd19lbnRyb3B5X2tleRgPIAEoCzIZLm1lc2h0YXN0aWMuTG93RW50cm9weUtleUgAQhEKD3BheWxvYWRfdmFyaWFudEILCglfcmVwbHlfaWQiXgobS2V5VmVyaWZpY2F0aW9uTnVtYmVySW5mb3JtEg0KBW5vbmNlGAEgASgEEhcKD3JlbW90ZV9sb25nbmFtZRgCIAEoCRIXCg9zZWN1cml0eV9udW1iZXIYAyABKA0iRgocS2V5VmVyaWZpY2F0aW9uTnVtYmVyUmVxdWVzdBINCgVub25jZRgBIAEoBBIXCg9yZW1vdGVfbG9uZ25hbWUYAiABKAkicQoUS2V5VmVyaWZpY2F0aW9uRmluYWwSDQoFbm9uY2UYASABKAQSFwoPcmVtb3RlX2xvbmduYW1lGAIgASgJEhAKCGlzU2VuZGVyGAMgASgIEh8KF3ZlcmlmaWNhdGlvbl9jaGFyYWN0ZXJzGAQgASgJIhUKE0R1cGxpY2F0ZWRQdWJsaWNLZXkiDwoNTG93RW50cm9weUtleSIxCghGaWxlSW5mbxIRCglmaWxlX25hbWUYASABKAkSEgoKc2l6ZV9ieXRlcxgCIAEoDSKUAgoHVG9SYWRpbxIoCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXRIABIYCg53YW50X2NvbmZpZ19pZBgDIAEoDUgAEhQKCmRpc2Nvbm5lY3QYBCABKAhIABIqCgx4bW9kZW1QYWNrZXQYBSABKAsyEi5tZXNodGFzdGljLlhNb2RlbUgAEkQKFm1xdHRDbGllbnRQcm94eU1lc3NhZ2UYBiABKAsyIi5tZXNodGFzdGljLk1xdHRDbGllbnRQcm94eU1lc3NhZ2VIABIqCgloZWFydGJlYXQYByABKAsyFS5tZXNodGFzdGljLkhlYXJ0YmVhdEgAQhEKD3BheWxvYWRfdmFyaWFudCJACgpDb21wcmVzc2VkEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDAoEZGF0YRgCIAEoDCKHAQoMTmVpZ2hib3JJbmZvEg8KB25vZGVfaWQYASABKA0SFwoPbGFzdF9zZW50X2J5X2lkGAIgASgNEiQKHG5vZGVfYnJvYWRjYXN0X2ludGVydmFsX3NlY3MYAyABKA0SJwoJbmVpZ2hib3JzGAQgAygLMhQubWVzaHRhc3RpYy5OZWlnaGJvciJkCghOZWlnaGJvchIPCgdub2RlX2lkGAEgASgNEgsKA3NuchgCIAEoAhIUCgxsYXN0X3J4X3RpbWUYAyABKAcSJAocbm9kZV9icm9hZGNhc3RfaW50ZXJ2YWxfc2VjcxgEIAEoDSLXAgoORGV2aWNlTWV0YWRhdGESGAoQZmlybXdhcmVfdmVyc2lvbhgBIAEoCRIcChRkZXZpY2Vfc3RhdGVfdmVyc2lvbhgCIAEoDRITCgtjYW5TaHV0ZG93bhgDIAEoCBIPCgdoYXNXaWZpGAQgASgIEhQKDGhhc0JsdWV0b290aBgFIAEoCBITCgtoYXNFdGhlcm5ldBgGIAEoCBIyCgRyb2xlGAcgASgOMiQubWVzaHRhc3RpYy5Db25maWcuRGV2aWNlQ29uZmlnLlJvbGUSFgoOcG9zaXRpb25fZmxhZ3MYCCABKA0SKwoIaHdfbW9kZWwYCSABKA4yGS5tZXNodGFzdGljLkhhcmR3YXJlTW9kZWwSGQoRaGFzUmVtb3RlSGFyZHdhcmUYCiABKAgSDgoGaGFzUEtDGAsgASgIEhgKEGV4Y2x1ZGVkX21vZHVsZXMYDCABKA0iCwoJSGVhcnRiZWF0IlUKFU5vZGVSZW1vdGVIYXJkd2FyZVBpbhIQCghub2RlX251bRgBIAEoDRIqCgNwaW4YAiABKAsyHS5tZXNodGFzdGljLlJlbW90ZUhhcmR3YXJlUGluImUKDkNodW5rZWRQYXlsb2FkEhIKCnBheWxvYWRfaWQYASABKA0SEwoLY2h1bmtfY291bnQYAiABKA0SEwoLY2h1bmtfaW5kZXgYAyABKA0SFQoNcGF5bG9hZF9jaHVuaxgEIAEoDCIfCg1yZXNlbmRfY2h1bmtzEg4KBmNodW5rcxgBIAMoDSKqAQoWQ2h1bmtlZFBheWxvYWRSZXNwb25zZRISCgpwYXlsb2FkX2lkGAEgASgNEhoKEHJlcXVlc3RfdHJhbnNmZXIYAiABKAhIABIZCg9hY2NlcHRfdHJhbnNmZXIYAyABKAhIABIyCg1yZXNlbmRfY2h1bmtzGAQgASgLMhkubWVzaHRhc3RpYy5yZXNlbmRfY2h1bmtzSABCEQoPcGF5bG9hZF92YXJpYW50KvcPCg1IYXJkd2FyZU1vZGVsEgkKBVVOU0VUEAASDAoIVExPUkFfVjIQARIMCghUTE9SQV9WMRACEhIKDlRMT1JBX1YyXzFfMVA2EAMSCQoFVEJFQU0QBBIPCgtIRUxURUNfVjJfMBAFEg4KClRCRUFNX1YwUDcQBhIKCgZUX0VDSE8QBxIQCgxUTE9SQV9WMV8xUDMQCBILCgdSQUs0NjMxEAkSDwoLSEVMVEVDX1YyXzEQChINCglIRUxURUNfVjEQCxIYChRMSUxZR09fVEJFQU1fUzNfQ09SRRAMEgwKCFJBSzExMjAwEA0SCwoHTkFOT19HMRAOEhIKDlRMT1JBX1YyXzFfMVA4EA8SDwoLVExPUkFfVDNfUzMQEBIUChBOQU5PX0cxX0VYUExPUkVSEBESEQoNTkFOT19HMl9VTFRSQRASEg0KCUxPUkFfVFlQRRATEgsKB1dJUEhPTkUQFBIOCgpXSU9fV00xMTEwEBUSCwoHUkFLMjU2MBAWEhMKD0hFTFRFQ19IUlVfMzYwMRAXEhoKFkhFTFRFQ19XSVJFTEVTU19CUklER0UQGBIOCgpTVEFUSU9OX0cxEBkSDAoIUkFLMTEzMTAQGhIUChBTRU5TRUxPUkFfUlAyMDQwEBsSEAoMU0VOU0VMT1JBX1MzEBwSDQoJQ0FOQVJZT05FEB0SDwoLUlAyMDQwX0xPUkEQHhIOCgpTVEFUSU9OX0cyEB8SEQoNTE9SQV9SRUxBWV9WMRAgEg4KCk5SRjUyODQwREsQIRIHCgNQUFIQIhIPCgtHRU5JRUJMT0NLUxAjEhEKDU5SRjUyX1VOS05PV04QJBINCglQT1JURFVJTk8QJRIPCgtBTkRST0lEX1NJTRAmEgoKBkRJWV9WMRAnEhUKEU5SRjUyODQwX1BDQTEwMDU5ECgSCgoGRFJfREVWECkSCwoHTTVTVEFDSxAqEg0KCUhFTFRFQ19WMxArEhEKDUhFTFRFQ19XU0xfVjMQLBITCg9CRVRBRlBWXzI0MDBfVFgQLRIXChNCRVRBRlBWXzkwMF9OQU5PX1RYEC4SDAoIUlBJX1BJQ08QLxIbChdIRUxURUNfV0lSRUxFU1NfVFJBQ0tFUhAwEhkKFUhFTFRFQ19XSVJFTEVTU19QQVBFUhAxEgoKBlRfREVDSxAyEg4KClRfV0FUQ0hfUzMQMxIRCg1QSUNPTVBVVEVSX1MzEDQSDwoLSEVMVEVDX0hUNjIQNRISCg5FQllURV9FU1AzMl9TMxA2EhEKDUVTUDMyX1MzX1BJQ08QNxINCglDSEFUVEVSXzIQOBIeChpIRUxURUNfV0lSRUxFU1NfUEFQRVJfVjFfMBA5EiAKHEhFTFRFQ19XSVJFTEVTU19UUkFDS0VSX1YxXzAQOhILCgdVTlBIT05FEDsSDAoIVERfTE9SQUMQPBITCg9DREVCWVRFX0VPUkFfUzMQPRIPCgtUV0NfTUVTSF9WNBA+EhYKEk5SRjUyX1BST01JQ1JPX0RJWRA/Eh8KG1JBRElPTUFTVEVSXzkwMF9CQU5ESVRfTkFOTxBAEhwKGEhFTFRFQ19DQVBTVUxFX1NFTlNPUl9WMxBBEh0KGUhFTFRFQ19WSVNJT05fTUFTVEVSX1QxOTAQQhIdChlIRUxURUNfVklTSU9OX01BU1RFUl9FMjEzEEMSHQoZSEVMVEVDX1ZJU0lPTl9NQVNURVJfRTI5MBBEEhkKFUhFTFRFQ19NRVNIX05PREVfVDExNBBFEhYKElNFTlNFQ0FQX0lORElDQVRPUhBGEhMKD1RSQUNLRVJfVDEwMDBfRRBHEgsKB1JBSzMxNzIQSBIKCgZXSU9fRTUQSRIaChZSQURJT01BU1RFUl85MDBfQkFORElUEEoSEwoPTUUyNUxTMDFfNFkxMFREEEsSGAoUUlAyMDQwX0ZFQVRIRVJfUkZNOTUQTBIVChFNNVNUQUNLX0NPUkVCQVNJQxBNEhEKDU01U1RBQ0tfQ09SRTIQThINCglSUElfUElDTzIQTxISCg5NNVNUQUNLX0NPUkVTMxBQEhEKDVNFRUVEX1hJQU9fUzMQURILCgdNUzI0U0YxEFISDAoIVExPUkFfQzYQUxIPCgtXSVNNRVNIX1RBUBBUEg0KCVJPVVRBU1RJQxBVEgwKCE1FU0hfVEFCEFYSDAoITUVTSExJTksQVxISCg5YSUFPX05SRjUyX0tJVBBYEhAKDFRISU5LTk9ERV9NMRBZEhAKDFRISU5LTk9ERV9NMhBaEg8KC1RfRVRIX0VMSVRFEFsSFQoRSEVMVEVDX1NFTlNPUl9IVUIQXBIaChZSRVNFUlZFRF9GUklFRF9DSElDS0VOEF0SFgoSSEVMVEVDX01FU0hfUE9DS0VUEF4SFAoQU0VFRURfU09MQVJfTk9ERRBfEhgKFE5PTUFEU1RBUl9NRVRFT1JfUFJPEGASDQoJQ1JPV1BBTkVMEGESCwoHTElOS18zMhBiEhgKFFNFRUVEX1dJT19UUkFDS0VSX0wxEGMSHQoZU0VFRURfV0lPX1RSQUNLRVJfTDFfRUlOSxBkEhQKEFFXQU5UWl9USU5ZX0FSTVMQZRIOCgpUX0RFQ0tfUFJPEGYSEAoMVF9MT1JBX1BBR0VSEGcSHQoZR0FUNTYyX01FU0hfVFJJQUxfVFJBQ0tFUhBoEg8KClBSSVZBVEVfSFcQ/wEqLAoJQ29uc3RhbnRzEggKBFpFUk8QABIVChBEQVRBX1BBWUxPQURfTEVOEOkBKrQCChFDcml0aWNhbEVycm9yQ29kZRIICgROT05FEAASDwoLVFhfV0FUQ0hET0cQARIUChBTTEVFUF9FTlRFUl9XQUlUEAISDAoITk9fUkFESU8QAxIPCgtVTlNQRUNJRklFRBAEEhUKEVVCTE9YX1VOSVRfRkFJTEVEEAUSDQoJTk9fQVhQMTkyEAYSGQoVSU5WQUxJRF9SQURJT19TRVRUSU5HEAcSEwoPVFJBTlNNSVRfRkFJTEVEEAgSDAoIQlJPV05PVVQQCRISCg5TWDEyNjJfRkFJTFVSRRAKEhEKDVJBRElPX1NQSV9CVUcQCxIgChxGTEFTSF9DT1JSVVBUSU9OX1JFQ09WRVJBQkxFEAwSIgoeRkxBU0hfQ09SUlVQVElPTl9VTlJFQ09WRVJBQkxFEA0qgAMKD0V4Y2x1ZGVkTW9kdWxlcxIRCg1FWENMVURFRF9OT05FEAASDwoLTVFUVF9DT05GSUcQARIRCg1TRVJJQUxfQ09ORklHEAISEwoPRVhUTk9USUZfQ09ORklHEAQSFwoTU1RPUkVGT1JXQVJEX0NPTkZJRxAIEhQKEFJBTkdFVEVTVF9DT05GSUcQEBIUChBURUxFTUVUUllfQ09ORklHECASFAoQQ0FOTkVETVNHX0NPTkZJRxBAEhEKDEFVRElPX0NPTkZJRxCAARIaChVSRU1PVEVIQVJEV0FSRV9DT05GSUcQgAISGAoTTkVJR0hCT1JJTkZPX0NPTkZJRxCABBIbChZBTUJJRU5UTElHSFRJTkdfQ09ORklHEIAIEhsKFkRFVEVDVElPTlNFTlNPUl9DT05GSUcQgBASFgoRUEFYQ09VTlRFUl9DT05GSUcQgCASFQoQQkxVRVRPT1RIX0NPTkZJRxCAQBIUCg5ORVRXT1JLX0NPTkZJRxCAgAFCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTWVzaFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	ja,
	F,
	I,
	us,
	ms,
	Ds,
	La
]), js = /* @__PURE__ */ P(B, 0), Ms = /* @__PURE__ */ function(e) {
	return e[e.LOC_UNSET = 0] = "LOC_UNSET", e[e.LOC_MANUAL = 1] = "LOC_MANUAL", e[e.LOC_INTERNAL = 2] = "LOC_INTERNAL", e[e.LOC_EXTERNAL = 3] = "LOC_EXTERNAL", e;
}({}), Ns = /* @__PURE__ */ N(B, 0, 0), Ps = /* @__PURE__ */ function(e) {
	return e[e.ALT_UNSET = 0] = "ALT_UNSET", e[e.ALT_MANUAL = 1] = "ALT_MANUAL", e[e.ALT_INTERNAL = 2] = "ALT_INTERNAL", e[e.ALT_EXTERNAL = 3] = "ALT_EXTERNAL", e[e.ALT_BAROMETRIC = 4] = "ALT_BAROMETRIC", e;
}({}), Fs = /* @__PURE__ */ N(B, 0, 1), Is = /* @__PURE__ */ P(B, 1), Ls = /* @__PURE__ */ P(B, 2), Rs = /* @__PURE__ */ P(B, 3), zs = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.NO_ROUTE = 1] = "NO_ROUTE", e[e.GOT_NAK = 2] = "GOT_NAK", e[e.TIMEOUT = 3] = "TIMEOUT", e[e.NO_INTERFACE = 4] = "NO_INTERFACE", e[e.MAX_RETRANSMIT = 5] = "MAX_RETRANSMIT", e[e.NO_CHANNEL = 6] = "NO_CHANNEL", e[e.TOO_LARGE = 7] = "TOO_LARGE", e[e.NO_RESPONSE = 8] = "NO_RESPONSE", e[e.DUTY_CYCLE_LIMIT = 9] = "DUTY_CYCLE_LIMIT", e[e.BAD_REQUEST = 32] = "BAD_REQUEST", e[e.NOT_AUTHORIZED = 33] = "NOT_AUTHORIZED", e[e.PKI_FAILED = 34] = "PKI_FAILED", e[e.PKI_UNKNOWN_PUBKEY = 35] = "PKI_UNKNOWN_PUBKEY", e[e.ADMIN_BAD_SESSION_KEY = 36] = "ADMIN_BAD_SESSION_KEY", e[e.ADMIN_PUBLIC_KEY_UNAUTHORIZED = 37] = "ADMIN_PUBLIC_KEY_UNAUTHORIZED", e;
}({}), Bs = /* @__PURE__ */ N(B, 3, 0), Vs = /* @__PURE__ */ P(B, 4), Hs = /* @__PURE__ */ P(B, 5), Us = /* @__PURE__ */ P(B, 6), Ws = /* @__PURE__ */ P(B, 7), Gs = /* @__PURE__ */ P(B, 8), Ks = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.MIN = 1] = "MIN", e[e.BACKGROUND = 10] = "BACKGROUND", e[e.DEFAULT = 64] = "DEFAULT", e[e.RELIABLE = 70] = "RELIABLE", e[e.RESPONSE = 80] = "RESPONSE", e[e.HIGH = 100] = "HIGH", e[e.ALERT = 110] = "ALERT", e[e.ACK = 120] = "ACK", e[e.MAX = 127] = "MAX", e;
}({}), qs = /* @__PURE__ */ N(B, 8, 0), Js = /* @__PURE__ */ function(e) {
	return e[e.NO_DELAY = 0] = "NO_DELAY", e[e.DELAYED_BROADCAST = 1] = "DELAYED_BROADCAST", e[e.DELAYED_DIRECT = 2] = "DELAYED_DIRECT", e;
}({}), Ys = /* @__PURE__ */ N(B, 8, 1), Xs = /* @__PURE__ */ P(B, 9), Zs = /* @__PURE__ */ P(B, 10), Qs = /* @__PURE__ */ P(B, 11), $s = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.CRITICAL = 50] = "CRITICAL", e[e.ERROR = 40] = "ERROR", e[e.WARNING = 30] = "WARNING", e[e.INFO = 20] = "INFO", e[e.DEBUG = 10] = "DEBUG", e[e.TRACE = 5] = "TRACE", e;
}({}), ec = /* @__PURE__ */ N(B, 11, 0), tc = /* @__PURE__ */ P(B, 12), nc = /* @__PURE__ */ P(B, 13), rc = /* @__PURE__ */ P(B, 14), ic = /* @__PURE__ */ P(B, 15), ac = /* @__PURE__ */ P(B, 16), oc = /* @__PURE__ */ P(B, 17), sc = /* @__PURE__ */ P(B, 18), cc = /* @__PURE__ */ P(B, 19), lc = /* @__PURE__ */ P(B, 20), uc = /* @__PURE__ */ P(B, 21), dc = /* @__PURE__ */ P(B, 22), fc = /* @__PURE__ */ P(B, 23), pc = /* @__PURE__ */ P(B, 24), mc = /* @__PURE__ */ P(B, 25), hc = /* @__PURE__ */ P(B, 26), gc = /* @__PURE__ */ P(B, 27), _c = /* @__PURE__ */ P(B, 28), vc = /* @__PURE__ */ P(B, 29), yc = /* @__PURE__ */ P(B, 30), bc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.TLORA_V2 = 1] = "TLORA_V2", e[e.TLORA_V1 = 2] = "TLORA_V1", e[e.TLORA_V2_1_1P6 = 3] = "TLORA_V2_1_1P6", e[e.TBEAM = 4] = "TBEAM", e[e.HELTEC_V2_0 = 5] = "HELTEC_V2_0", e[e.TBEAM_V0P7 = 6] = "TBEAM_V0P7", e[e.T_ECHO = 7] = "T_ECHO", e[e.TLORA_V1_1P3 = 8] = "TLORA_V1_1P3", e[e.RAK4631 = 9] = "RAK4631", e[e.HELTEC_V2_1 = 10] = "HELTEC_V2_1", e[e.HELTEC_V1 = 11] = "HELTEC_V1", e[e.LILYGO_TBEAM_S3_CORE = 12] = "LILYGO_TBEAM_S3_CORE", e[e.RAK11200 = 13] = "RAK11200", e[e.NANO_G1 = 14] = "NANO_G1", e[e.TLORA_V2_1_1P8 = 15] = "TLORA_V2_1_1P8", e[e.TLORA_T3_S3 = 16] = "TLORA_T3_S3", e[e.NANO_G1_EXPLORER = 17] = "NANO_G1_EXPLORER", e[e.NANO_G2_ULTRA = 18] = "NANO_G2_ULTRA", e[e.LORA_TYPE = 19] = "LORA_TYPE", e[e.WIPHONE = 20] = "WIPHONE", e[e.WIO_WM1110 = 21] = "WIO_WM1110", e[e.RAK2560 = 22] = "RAK2560", e[e.HELTEC_HRU_3601 = 23] = "HELTEC_HRU_3601", e[e.HELTEC_WIRELESS_BRIDGE = 24] = "HELTEC_WIRELESS_BRIDGE", e[e.STATION_G1 = 25] = "STATION_G1", e[e.RAK11310 = 26] = "RAK11310", e[e.SENSELORA_RP2040 = 27] = "SENSELORA_RP2040", e[e.SENSELORA_S3 = 28] = "SENSELORA_S3", e[e.CANARYONE = 29] = "CANARYONE", e[e.RP2040_LORA = 30] = "RP2040_LORA", e[e.STATION_G2 = 31] = "STATION_G2", e[e.LORA_RELAY_V1 = 32] = "LORA_RELAY_V1", e[e.NRF52840DK = 33] = "NRF52840DK", e[e.PPR = 34] = "PPR", e[e.GENIEBLOCKS = 35] = "GENIEBLOCKS", e[e.NRF52_UNKNOWN = 36] = "NRF52_UNKNOWN", e[e.PORTDUINO = 37] = "PORTDUINO", e[e.ANDROID_SIM = 38] = "ANDROID_SIM", e[e.DIY_V1 = 39] = "DIY_V1", e[e.NRF52840_PCA10059 = 40] = "NRF52840_PCA10059", e[e.DR_DEV = 41] = "DR_DEV", e[e.M5STACK = 42] = "M5STACK", e[e.HELTEC_V3 = 43] = "HELTEC_V3", e[e.HELTEC_WSL_V3 = 44] = "HELTEC_WSL_V3", e[e.BETAFPV_2400_TX = 45] = "BETAFPV_2400_TX", e[e.BETAFPV_900_NANO_TX = 46] = "BETAFPV_900_NANO_TX", e[e.RPI_PICO = 47] = "RPI_PICO", e[e.HELTEC_WIRELESS_TRACKER = 48] = "HELTEC_WIRELESS_TRACKER", e[e.HELTEC_WIRELESS_PAPER = 49] = "HELTEC_WIRELESS_PAPER", e[e.T_DECK = 50] = "T_DECK", e[e.T_WATCH_S3 = 51] = "T_WATCH_S3", e[e.PICOMPUTER_S3 = 52] = "PICOMPUTER_S3", e[e.HELTEC_HT62 = 53] = "HELTEC_HT62", e[e.EBYTE_ESP32_S3 = 54] = "EBYTE_ESP32_S3", e[e.ESP32_S3_PICO = 55] = "ESP32_S3_PICO", e[e.CHATTER_2 = 56] = "CHATTER_2", e[e.HELTEC_WIRELESS_PAPER_V1_0 = 57] = "HELTEC_WIRELESS_PAPER_V1_0", e[e.HELTEC_WIRELESS_TRACKER_V1_0 = 58] = "HELTEC_WIRELESS_TRACKER_V1_0", e[e.UNPHONE = 59] = "UNPHONE", e[e.TD_LORAC = 60] = "TD_LORAC", e[e.CDEBYTE_EORA_S3 = 61] = "CDEBYTE_EORA_S3", e[e.TWC_MESH_V4 = 62] = "TWC_MESH_V4", e[e.NRF52_PROMICRO_DIY = 63] = "NRF52_PROMICRO_DIY", e[e.RADIOMASTER_900_BANDIT_NANO = 64] = "RADIOMASTER_900_BANDIT_NANO", e[e.HELTEC_CAPSULE_SENSOR_V3 = 65] = "HELTEC_CAPSULE_SENSOR_V3", e[e.HELTEC_VISION_MASTER_T190 = 66] = "HELTEC_VISION_MASTER_T190", e[e.HELTEC_VISION_MASTER_E213 = 67] = "HELTEC_VISION_MASTER_E213", e[e.HELTEC_VISION_MASTER_E290 = 68] = "HELTEC_VISION_MASTER_E290", e[e.HELTEC_MESH_NODE_T114 = 69] = "HELTEC_MESH_NODE_T114", e[e.SENSECAP_INDICATOR = 70] = "SENSECAP_INDICATOR", e[e.TRACKER_T1000_E = 71] = "TRACKER_T1000_E", e[e.RAK3172 = 72] = "RAK3172", e[e.WIO_E5 = 73] = "WIO_E5", e[e.RADIOMASTER_900_BANDIT = 74] = "RADIOMASTER_900_BANDIT", e[e.ME25LS01_4Y10TD = 75] = "ME25LS01_4Y10TD", e[e.RP2040_FEATHER_RFM95 = 76] = "RP2040_FEATHER_RFM95", e[e.M5STACK_COREBASIC = 77] = "M5STACK_COREBASIC", e[e.M5STACK_CORE2 = 78] = "M5STACK_CORE2", e[e.RPI_PICO2 = 79] = "RPI_PICO2", e[e.M5STACK_CORES3 = 80] = "M5STACK_CORES3", e[e.SEEED_XIAO_S3 = 81] = "SEEED_XIAO_S3", e[e.MS24SF1 = 82] = "MS24SF1", e[e.TLORA_C6 = 83] = "TLORA_C6", e[e.WISMESH_TAP = 84] = "WISMESH_TAP", e[e.ROUTASTIC = 85] = "ROUTASTIC", e[e.MESH_TAB = 86] = "MESH_TAB", e[e.MESHLINK = 87] = "MESHLINK", e[e.XIAO_NRF52_KIT = 88] = "XIAO_NRF52_KIT", e[e.THINKNODE_M1 = 89] = "THINKNODE_M1", e[e.THINKNODE_M2 = 90] = "THINKNODE_M2", e[e.T_ETH_ELITE = 91] = "T_ETH_ELITE", e[e.HELTEC_SENSOR_HUB = 92] = "HELTEC_SENSOR_HUB", e[e.RESERVED_FRIED_CHICKEN = 93] = "RESERVED_FRIED_CHICKEN", e[e.HELTEC_MESH_POCKET = 94] = "HELTEC_MESH_POCKET", e[e.SEEED_SOLAR_NODE = 95] = "SEEED_SOLAR_NODE", e[e.NOMADSTAR_METEOR_PRO = 96] = "NOMADSTAR_METEOR_PRO", e[e.CROWPANEL = 97] = "CROWPANEL", e[e.LINK_32 = 98] = "LINK_32", e[e.SEEED_WIO_TRACKER_L1 = 99] = "SEEED_WIO_TRACKER_L1", e[e.SEEED_WIO_TRACKER_L1_EINK = 100] = "SEEED_WIO_TRACKER_L1_EINK", e[e.QWANTZ_TINY_ARMS = 101] = "QWANTZ_TINY_ARMS", e[e.T_DECK_PRO = 102] = "T_DECK_PRO", e[e.T_LORA_PAGER = 103] = "T_LORA_PAGER", e[e.GAT562_MESH_TRIAL_TRACKER = 104] = "GAT562_MESH_TRIAL_TRACKER", e[e.PRIVATE_HW = 255] = "PRIVATE_HW", e;
}({}), xc = /* @__PURE__ */ N(B, 0), Sc = /* @__PURE__ */ function(e) {
	return e[e.ZERO = 0] = "ZERO", e[e.DATA_PAYLOAD_LEN = 233] = "DATA_PAYLOAD_LEN", e;
}({}), Cc = /* @__PURE__ */ N(B, 1), wc = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.TX_WATCHDOG = 1] = "TX_WATCHDOG", e[e.SLEEP_ENTER_WAIT = 2] = "SLEEP_ENTER_WAIT", e[e.NO_RADIO = 3] = "NO_RADIO", e[e.UNSPECIFIED = 4] = "UNSPECIFIED", e[e.UBLOX_UNIT_FAILED = 5] = "UBLOX_UNIT_FAILED", e[e.NO_AXP192 = 6] = "NO_AXP192", e[e.INVALID_RADIO_SETTING = 7] = "INVALID_RADIO_SETTING", e[e.TRANSMIT_FAILED = 8] = "TRANSMIT_FAILED", e[e.BROWNOUT = 9] = "BROWNOUT", e[e.SX1262_FAILURE = 10] = "SX1262_FAILURE", e[e.RADIO_SPI_BUG = 11] = "RADIO_SPI_BUG", e[e.FLASH_CORRUPTION_RECOVERABLE = 12] = "FLASH_CORRUPTION_RECOVERABLE", e[e.FLASH_CORRUPTION_UNRECOVERABLE = 13] = "FLASH_CORRUPTION_UNRECOVERABLE", e;
}({}), Tc = /* @__PURE__ */ N(B, 2), Ec = /* @__PURE__ */ function(e) {
	return e[e.EXCLUDED_NONE = 0] = "EXCLUDED_NONE", e[e.MQTT_CONFIG = 1] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 2] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 4] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 8] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 16] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 32] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 64] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 128] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 256] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 512] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 1024] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 2048] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 4096] = "PAXCOUNTER_CONFIG", e[e.BLUETOOTH_CONFIG = 8192] = "BLUETOOTH_CONFIG", e[e.NETWORK_CONFIG = 16384] = "NETWORK_CONFIG", e;
}({}), Dc = /* @__PURE__ */ N(B, 3), V = E({
	AdminMessageSchema: () => kc,
	AdminMessage_BackupLocation: () => Fc,
	AdminMessage_BackupLocationSchema: () => Ic,
	AdminMessage_ConfigType: () => jc,
	AdminMessage_ConfigTypeSchema: () => Mc,
	AdminMessage_InputEventSchema: () => Ac,
	AdminMessage_ModuleConfigType: () => Nc,
	AdminMessage_ModuleConfigTypeSchema: () => Pc,
	HamParametersSchema: () => Lc,
	KeyVerificationAdminSchema: () => Bc,
	KeyVerificationAdmin_MessageType: () => Vc,
	KeyVerificationAdmin_MessageTypeSchema: () => Hc,
	NodeRemoteHardwarePinsResponseSchema: () => Rc,
	SharedContactSchema: () => zc,
	file_admin: () => Oc
}), Oc = /* @__PURE__ */ Oa("CgthZG1pbi5wcm90bxIKbWVzaHRhc3RpYyLWGAoMQWRtaW5NZXNzYWdlEhcKD3Nlc3Npb25fcGFzc2tleRhlIAEoDBIdChNnZXRfY2hhbm5lbF9yZXF1ZXN0GAEgASgNSAASMwoUZ2V0X2NoYW5uZWxfcmVzcG9uc2UYAiABKAsyEy5tZXNodGFzdGljLkNoYW5uZWxIABIbChFnZXRfb3duZXJfcmVxdWVzdBgDIAEoCEgAEi4KEmdldF9vd25lcl9yZXNwb25zZRgEIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEkEKEmdldF9jb25maWdfcmVxdWVzdBgFIAEoDjIjLm1lc2h0YXN0aWMuQWRtaW5NZXNzYWdlLkNvbmZpZ1R5cGVIABIxChNnZXRfY29uZmlnX3Jlc3BvbnNlGAYgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABJOChlnZXRfbW9kdWxlX2NvbmZpZ19yZXF1ZXN0GAcgASgOMikubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuTW9kdWxlQ29uZmlnVHlwZUgAEj4KGmdldF9tb2R1bGVfY29uZmlnX3Jlc3BvbnNlGAggASgLMhgubWVzaHRhc3RpYy5Nb2R1bGVDb25maWdIABI0CipnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3JlcXVlc3QYCiABKAhIABI1CitnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3Jlc3BvbnNlGAsgASgJSAASJQobZ2V0X2RldmljZV9tZXRhZGF0YV9yZXF1ZXN0GAwgASgISAASQgocZ2V0X2RldmljZV9tZXRhZGF0YV9yZXNwb25zZRgNIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlTWV0YWRhdGFIABIeChRnZXRfcmluZ3RvbmVfcmVxdWVzdBgOIAEoCEgAEh8KFWdldF9yaW5ndG9uZV9yZXNwb25zZRgPIAEoCUgAEi4KJGdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVxdWVzdBgQIAEoCEgAElMKJWdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVzcG9uc2UYESABKAsyIi5tZXNodGFzdGljLkRldmljZUNvbm5lY3Rpb25TdGF0dXNIABIxCgxzZXRfaGFtX21vZGUYEiABKAsyGS5tZXNodGFzdGljLkhhbVBhcmFtZXRlcnNIABIvCiVnZXRfbm9kZV9yZW1vdGVfaGFyZHdhcmVfcGluc19yZXF1ZXN0GBMgASgISAASXAomZ2V0X25vZGVfcmVtb3RlX2hhcmR3YXJlX3BpbnNfcmVzcG9uc2UYFCABKAsyKi5tZXNodGFzdGljLk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZUgAEiAKFmVudGVyX2RmdV9tb2RlX3JlcXVlc3QYFSABKAhIABIdChNkZWxldGVfZmlsZV9yZXF1ZXN0GBYgASgJSAASEwoJc2V0X3NjYWxlGBcgASgNSAASRQoSYmFja3VwX3ByZWZlcmVuY2VzGBggASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJGChNyZXN0b3JlX3ByZWZlcmVuY2VzGBkgASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJMChlyZW1vdmVfYmFja3VwX3ByZWZlcmVuY2VzGBogASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABI/ChBzZW5kX2lucHV0X2V2ZW50GBsgASgLMiMubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuSW5wdXRFdmVudEgAEiUKCXNldF9vd25lchggIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEioKC3NldF9jaGFubmVsGCEgASgLMhMubWVzaHRhc3RpYy5DaGFubmVsSAASKAoKc2V0X2NvbmZpZxgiIAEoCzISLm1lc2h0YXN0aWMuQ29uZmlnSAASNQoRc2V0X21vZHVsZV9jb25maWcYIyABKAsyGC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZ0gAEiwKInNldF9jYW5uZWRfbWVzc2FnZV9tb2R1bGVfbWVzc2FnZXMYJCABKAlIABIeChRzZXRfcmluZ3RvbmVfbWVzc2FnZRglIAEoCUgAEhsKEXJlbW92ZV9ieV9ub2RlbnVtGCYgASgNSAASGwoRc2V0X2Zhdm9yaXRlX25vZGUYJyABKA1IABIeChRyZW1vdmVfZmF2b3JpdGVfbm9kZRgoIAEoDUgAEjIKEnNldF9maXhlZF9wb3NpdGlvbhgpIAEoCzIULm1lc2h0YXN0aWMuUG9zaXRpb25IABIfChVyZW1vdmVfZml4ZWRfcG9zaXRpb24YKiABKAhIABIXCg1zZXRfdGltZV9vbmx5GCsgASgHSAASHwoVZ2V0X3VpX2NvbmZpZ19yZXF1ZXN0GCwgASgISAASPAoWZ2V0X3VpX2NvbmZpZ19yZXNwb25zZRgtIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABI1Cg9zdG9yZV91aV9jb25maWcYLiABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSAASGgoQc2V0X2lnbm9yZWRfbm9kZRgvIAEoDUgAEh0KE3JlbW92ZV9pZ25vcmVkX25vZGUYMCABKA1IABIdChNiZWdpbl9lZGl0X3NldHRpbmdzGEAgASgISAASHgoUY29tbWl0X2VkaXRfc2V0dGluZ3MYQSABKAhIABIwCgthZGRfY29udGFjdBhCIAEoCzIZLm1lc2h0YXN0aWMuU2hhcmVkQ29udGFjdEgAEjwKEGtleV92ZXJpZmljYXRpb24YQyABKAsyIC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbkFkbWluSAASHgoUZmFjdG9yeV9yZXNldF9kZXZpY2UYXiABKAVIABIcChJyZWJvb3Rfb3RhX3NlY29uZHMYXyABKAVIABIYCg5leGl0X3NpbXVsYXRvchhgIAEoCEgAEhgKDnJlYm9vdF9zZWNvbmRzGGEgASgFSAASGgoQc2h1dGRvd25fc2Vjb25kcxhiIAEoBUgAEh4KFGZhY3RvcnlfcmVzZXRfY29uZmlnGGMgASgFSAASFgoMbm9kZWRiX3Jlc2V0GGQgASgFSAAaUwoKSW5wdXRFdmVudBISCgpldmVudF9jb2RlGAEgASgNEg8KB2tiX2NoYXIYAiABKA0SDwoHdG91Y2hfeBgDIAEoDRIPCgd0b3VjaF95GAQgASgNItYBCgpDb25maWdUeXBlEhEKDURFVklDRV9DT05GSUcQABITCg9QT1NJVElPTl9DT05GSUcQARIQCgxQT1dFUl9DT05GSUcQAhISCg5ORVRXT1JLX0NPTkZJRxADEhIKDkRJU1BMQVlfQ09ORklHEAQSDwoLTE9SQV9DT05GSUcQBRIUChBCTFVFVE9PVEhfQ09ORklHEAYSEwoPU0VDVVJJVFlfQ09ORklHEAcSFQoRU0VTU0lPTktFWV9DT05GSUcQCBITCg9ERVZJQ0VVSV9DT05GSUcQCSK7AgoQTW9kdWxlQ29uZmlnVHlwZRIPCgtNUVRUX0NPTkZJRxAAEhEKDVNFUklBTF9DT05GSUcQARITCg9FWFROT1RJRl9DT05GSUcQAhIXChNTVE9SRUZPUldBUkRfQ09ORklHEAMSFAoQUkFOR0VURVNUX0NPTkZJRxAEEhQKEFRFTEVNRVRSWV9DT05GSUcQBRIUChBDQU5ORURNU0dfQ09ORklHEAYSEAoMQVVESU9fQ09ORklHEAcSGQoVUkVNT1RFSEFSRFdBUkVfQ09ORklHEAgSFwoTTkVJR0hCT1JJTkZPX0NPTkZJRxAJEhoKFkFNQklFTlRMSUdIVElOR19DT05GSUcQChIaChZERVRFQ1RJT05TRU5TT1JfQ09ORklHEAsSFQoRUEFYQ09VTlRFUl9DT05GSUcQDCIjCg5CYWNrdXBMb2NhdGlvbhIJCgVGTEFTSBAAEgYKAlNEEAFCEQoPcGF5bG9hZF92YXJpYW50IlsKDUhhbVBhcmFtZXRlcnMSEQoJY2FsbF9zaWduGAEgASgJEhAKCHR4X3Bvd2VyGAIgASgFEhEKCWZyZXF1ZW5jeRgDIAEoAhISCgpzaG9ydF9uYW1lGAQgASgJImYKHk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZRJEChlub2RlX3JlbW90ZV9oYXJkd2FyZV9waW5zGAEgAygLMiEubWVzaHRhc3RpYy5Ob2RlUmVtb3RlSGFyZHdhcmVQaW4iWAoNU2hhcmVkQ29udGFjdBIQCghub2RlX251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEhUKDXNob3VsZF9pZ25vcmUYAyABKAginAIKFEtleVZlcmlmaWNhdGlvbkFkbWluEkIKDG1lc3NhZ2VfdHlwZRgBIAEoDjIsLm1lc2h0YXN0aWMuS2V5VmVyaWZpY2F0aW9uQWRtaW4uTWVzc2FnZVR5cGUSFgoOcmVtb3RlX25vZGVudW0YAiABKA0SDQoFbm9uY2UYAyABKAQSHAoPc2VjdXJpdHlfbnVtYmVyGAQgASgNSACIAQEiZwoLTWVzc2FnZVR5cGUSGQoVSU5JVElBVEVfVkVSSUZJQ0FUSU9OEAASGwoXUFJPVklERV9TRUNVUklUWV9OVU1CRVIQARINCglET19WRVJJRlkQAhIRCg1ET19OT1RfVkVSSUZZEANCEgoQX3NlY3VyaXR5X251bWJlckJgChNjb20uZ2Vla3N2aWxsZS5tZXNoQgtBZG1pblByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	ja,
	F,
	Oo,
	B,
	I,
	La
]), kc = /* @__PURE__ */ P(Oc, 0), Ac = /* @__PURE__ */ P(Oc, 0, 0), jc = /* @__PURE__ */ function(e) {
	return e[e.DEVICE_CONFIG = 0] = "DEVICE_CONFIG", e[e.POSITION_CONFIG = 1] = "POSITION_CONFIG", e[e.POWER_CONFIG = 2] = "POWER_CONFIG", e[e.NETWORK_CONFIG = 3] = "NETWORK_CONFIG", e[e.DISPLAY_CONFIG = 4] = "DISPLAY_CONFIG", e[e.LORA_CONFIG = 5] = "LORA_CONFIG", e[e.BLUETOOTH_CONFIG = 6] = "BLUETOOTH_CONFIG", e[e.SECURITY_CONFIG = 7] = "SECURITY_CONFIG", e[e.SESSIONKEY_CONFIG = 8] = "SESSIONKEY_CONFIG", e[e.DEVICEUI_CONFIG = 9] = "DEVICEUI_CONFIG", e;
}({}), Mc = /* @__PURE__ */ N(Oc, 0, 0), Nc = /* @__PURE__ */ function(e) {
	return e[e.MQTT_CONFIG = 0] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 1] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 2] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 3] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 4] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 5] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 6] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 7] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 8] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 9] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 10] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 11] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 12] = "PAXCOUNTER_CONFIG", e;
}({}), Pc = /* @__PURE__ */ N(Oc, 0, 1), Fc = /* @__PURE__ */ function(e) {
	return e[e.FLASH = 0] = "FLASH", e[e.SD = 1] = "SD", e;
}({}), Ic = /* @__PURE__ */ N(Oc, 0, 2), Lc = /* @__PURE__ */ P(Oc, 1), Rc = /* @__PURE__ */ P(Oc, 2), zc = /* @__PURE__ */ P(Oc, 3), Bc = /* @__PURE__ */ P(Oc, 4), Vc = /* @__PURE__ */ function(e) {
	return e[e.INITIATE_VERIFICATION = 0] = "INITIATE_VERIFICATION", e[e.PROVIDE_SECURITY_NUMBER = 1] = "PROVIDE_SECURITY_NUMBER", e[e.DO_VERIFY = 2] = "DO_VERIFY", e[e.DO_NOT_VERIFY = 3] = "DO_NOT_VERIFY", e;
}({}), Hc = /* @__PURE__ */ N(Oc, 4, 0), Uc = E({
	ChannelSetSchema: () => Gc,
	file_apponly: () => Wc
}), Wc = /* @__PURE__ */ Oa("Cg1hcHBvbmx5LnByb3RvEgptZXNodGFzdGljIm8KCkNoYW5uZWxTZXQSLQoIc2V0dGluZ3MYASADKAsyGy5tZXNodGFzdGljLkNoYW5uZWxTZXR0aW5ncxIyCgtsb3JhX2NvbmZpZxgCIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWdCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQXBwT25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [ja, F]), Gc = /* @__PURE__ */ P(Wc, 0), Kc = E({
	ContactSchema: () => Qc,
	GeoChatSchema: () => Yc,
	GroupSchema: () => Xc,
	MemberRole: () => nl,
	MemberRoleSchema: () => rl,
	PLISchema: () => $c,
	StatusSchema: () => Zc,
	TAKPacketSchema: () => Jc,
	Team: () => el,
	TeamSchema: () => tl,
	file_atak: () => qc
}), qc = /* @__PURE__ */ Oa("CgphdGFrLnByb3RvEgptZXNodGFzdGljIvgBCglUQUtQYWNrZXQSFQoNaXNfY29tcHJlc3NlZBgBIAEoCBIkCgdjb250YWN0GAIgASgLMhMubWVzaHRhc3RpYy5Db250YWN0EiAKBWdyb3VwGAMgASgLMhEubWVzaHRhc3RpYy5Hcm91cBIiCgZzdGF0dXMYBCABKAsyEi5tZXNodGFzdGljLlN0YXR1cxIeCgNwbGkYBSABKAsyDy5tZXNodGFzdGljLlBMSUgAEiMKBGNoYXQYBiABKAsyEy5tZXNodGFzdGljLkdlb0NoYXRIABIQCgZkZXRhaWwYByABKAxIAEIRCg9wYXlsb2FkX3ZhcmlhbnQiXAoHR2VvQ2hhdBIPCgdtZXNzYWdlGAEgASgJEg8KAnRvGAIgASgJSACIAQESGAoLdG9fY2FsbHNpZ24YAyABKAlIAYgBAUIFCgNfdG9CDgoMX3RvX2NhbGxzaWduIk0KBUdyb3VwEiQKBHJvbGUYASABKA4yFi5tZXNodGFzdGljLk1lbWJlclJvbGUSHgoEdGVhbRgCIAEoDjIQLm1lc2h0YXN0aWMuVGVhbSIZCgZTdGF0dXMSDwoHYmF0dGVyeRgBIAEoDSI0CgdDb250YWN0EhAKCGNhbGxzaWduGAEgASgJEhcKD2RldmljZV9jYWxsc2lnbhgCIAEoCSJfCgNQTEkSEgoKbGF0aXR1ZGVfaRgBIAEoDxITCgtsb25naXR1ZGVfaRgCIAEoDxIQCghhbHRpdHVkZRgDIAEoBRINCgVzcGVlZBgEIAEoDRIOCgZjb3Vyc2UYBSABKA0qwAEKBFRlYW0SFAoQVW5zcGVjaWZlZF9Db2xvchAAEgkKBVdoaXRlEAESCgoGWWVsbG93EAISCgoGT3JhbmdlEAMSCwoHTWFnZW50YRAEEgcKA1JlZBAFEgoKBk1hcm9vbhAGEgoKBlB1cnBsZRAHEg0KCURhcmtfQmx1ZRAIEggKBEJsdWUQCRIICgRDeWFuEAoSCAoEVGVhbBALEgkKBUdyZWVuEAwSDgoKRGFya19HcmVlbhANEgkKBUJyb3duEA4qfwoKTWVtYmVyUm9sZRIOCgpVbnNwZWNpZmVkEAASDgoKVGVhbU1lbWJlchABEgwKCFRlYW1MZWFkEAISBgoCSFEQAxIKCgZTbmlwZXIQBBIJCgVNZWRpYxAFEhMKD0ZvcndhcmRPYnNlcnZlchAGEgcKA1JUTxAHEgYKAks5EAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKQVRBS1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), Jc = /* @__PURE__ */ P(qc, 0), Yc = /* @__PURE__ */ P(qc, 1), Xc = /* @__PURE__ */ P(qc, 2), Zc = /* @__PURE__ */ P(qc, 3), Qc = /* @__PURE__ */ P(qc, 4), $c = /* @__PURE__ */ P(qc, 5), el = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed_Color = 0] = "Unspecifed_Color", e[e.White = 1] = "White", e[e.Yellow = 2] = "Yellow", e[e.Orange = 3] = "Orange", e[e.Magenta = 4] = "Magenta", e[e.Red = 5] = "Red", e[e.Maroon = 6] = "Maroon", e[e.Purple = 7] = "Purple", e[e.Dark_Blue = 8] = "Dark_Blue", e[e.Blue = 9] = "Blue", e[e.Cyan = 10] = "Cyan", e[e.Teal = 11] = "Teal", e[e.Green = 12] = "Green", e[e.Dark_Green = 13] = "Dark_Green", e[e.Brown = 14] = "Brown", e;
}({}), tl = /* @__PURE__ */ N(qc, 0), nl = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed = 0] = "Unspecifed", e[e.TeamMember = 1] = "TeamMember", e[e.TeamLead = 2] = "TeamLead", e[e.HQ = 3] = "HQ", e[e.Sniper = 4] = "Sniper", e[e.Medic = 5] = "Medic", e[e.ForwardObserver = 6] = "ForwardObserver", e[e.RTO = 7] = "RTO", e[e.K9 = 8] = "K9", e;
}({}), rl = /* @__PURE__ */ N(qc, 1), il = E({
	CannedMessageModuleConfigSchema: () => ol,
	file_cannedmessages: () => al
}), al = /* @__PURE__ */ Oa("ChRjYW5uZWRtZXNzYWdlcy5wcm90bxIKbWVzaHRhc3RpYyItChlDYW5uZWRNZXNzYWdlTW9kdWxlQ29uZmlnEhAKCG1lc3NhZ2VzGAEgASgJQm4KE2NvbS5nZWVrc3ZpbGxlLm1lc2hCGUNhbm5lZE1lc3NhZ2VDb25maWdQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), ol = /* @__PURE__ */ P(al, 0), sl = E({
	LocalConfigSchema: () => ll,
	LocalModuleConfigSchema: () => ul,
	file_localonly: () => cl
}), cl = /* @__PURE__ */ Oa("Cg9sb2NhbG9ubHkucHJvdG8SCm1lc2h0YXN0aWMisgMKC0xvY2FsQ29uZmlnEi8KBmRldmljZRgBIAEoCzIfLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZxIzCghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnEi0KBXBvd2VyGAMgASgLMh4ubWVzaHRhc3RpYy5Db25maWcuUG93ZXJDb25maWcSMQoHbmV0d29yaxgEIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcSMQoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcSKwoEbG9yYRgGIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcSNQoJYmx1ZXRvb3RoGAcgASgLMiIubWVzaHRhc3RpYy5Db25maWcuQmx1ZXRvb3RoQ29uZmlnEg8KB3ZlcnNpb24YCCABKA0SMwoIc2VjdXJpdHkYCSABKAsyIS5tZXNodGFzdGljLkNvbmZpZy5TZWN1cml0eUNvbmZpZyL7BgoRTG9jYWxNb2R1bGVDb25maWcSMQoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWcSNQoGc2VyaWFsGAIgASgLMiUubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnElIKFWV4dGVybmFsX25vdGlmaWNhdGlvbhgDIAEoCzIzLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEkIKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWcSPAoKcmFuZ2VfdGVzdBgFIAEoCzIoLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJhbmdlVGVzdENvbmZpZxI7Cgl0ZWxlbWV0cnkYBiABKAsyKC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5UZWxlbWV0cnlDb25maWcSRAoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnEjMKBWF1ZGlvGAkgASgLMiQubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQXVkaW9Db25maWcSRgoPcmVtb3RlX2hhcmR3YXJlGAogASgLMi0ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmVtb3RlSGFyZHdhcmVDb25maWcSQgoNbmVpZ2hib3JfaW5mbxgLIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZxJIChBhbWJpZW50X2xpZ2h0aW5nGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQW1iaWVudExpZ2h0aW5nQ29uZmlnEkgKEGRldGVjdGlvbl9zZW5zb3IYDSABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcSPQoKcGF4Y291bnRlchgOIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWcSDwoHdmVyc2lvbhgIIAEoDUJkChNjb20uZ2Vla3N2aWxsZS5tZXNoQg9Mb2NhbE9ubHlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z", [F, I]), ll = /* @__PURE__ */ P(cl, 0), ul = /* @__PURE__ */ P(cl, 1), dl = E({
	DeviceProfileSchema: () => pl,
	file_clientonly: () => fl
}), fl = /* @__PURE__ */ Oa("ChBjbGllbnRvbmx5LnByb3RvEgptZXNodGFzdGljIqkDCg1EZXZpY2VQcm9maWxlEhYKCWxvbmdfbmFtZRgBIAEoCUgAiAEBEhcKCnNob3J0X25hbWUYAiABKAlIAYgBARIYCgtjaGFubmVsX3VybBgDIAEoCUgCiAEBEiwKBmNvbmZpZxgEIAEoCzIXLm1lc2h0YXN0aWMuTG9jYWxDb25maWdIA4gBARI5Cg1tb2R1bGVfY29uZmlnGAUgASgLMh0ubWVzaHRhc3RpYy5Mb2NhbE1vZHVsZUNvbmZpZ0gEiAEBEjEKDmZpeGVkX3Bvc2l0aW9uGAYgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbkgFiAEBEhUKCHJpbmd0b25lGAcgASgJSAaIAQESHAoPY2FubmVkX21lc3NhZ2VzGAggASgJSAeIAQFCDAoKX2xvbmdfbmFtZUINCgtfc2hvcnRfbmFtZUIOCgxfY2hhbm5lbF91cmxCCQoHX2NvbmZpZ0IQCg5fbW9kdWxlX2NvbmZpZ0IRCg9fZml4ZWRfcG9zaXRpb25CCwoJX3Jpbmd0b25lQhIKEF9jYW5uZWRfbWVzc2FnZXNCZQoTY29tLmdlZWtzdmlsbGUubWVzaEIQQ2xpZW50T25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [cl, B]), pl = /* @__PURE__ */ P(fl, 0), ml = E({
	MapReportSchema: () => _l,
	ServiceEnvelopeSchema: () => gl,
	file_mqtt: () => hl
}), hl = /* @__PURE__ */ Oa("CgptcXR0LnByb3RvEgptZXNodGFzdGljImEKD1NlcnZpY2VFbnZlbG9wZRImCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXQSEgoKY2hhbm5lbF9pZBgCIAEoCRISCgpnYXRld2F5X2lkGAMgASgJIt8DCglNYXBSZXBvcnQSEQoJbG9uZ19uYW1lGAEgASgJEhIKCnNob3J0X25hbWUYAiABKAkSMgoEcm9sZRgDIAEoDjIkLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5Sb2xlEisKCGh3X21vZGVsGAQgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhgKEGZpcm13YXJlX3ZlcnNpb24YBSABKAkSOAoGcmVnaW9uGAYgASgOMigubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5SZWdpb25Db2RlEj8KDG1vZGVtX3ByZXNldBgHIAEoDjIpLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuTW9kZW1QcmVzZXQSGwoTaGFzX2RlZmF1bHRfY2hhbm5lbBgIIAEoCBISCgpsYXRpdHVkZV9pGAkgASgPEhMKC2xvbmdpdHVkZV9pGAogASgPEhAKCGFsdGl0dWRlGAsgASgFEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgMIAEoDRIeChZudW1fb25saW5lX2xvY2FsX25vZGVzGA0gASgNEiEKGWhhc19vcHRlZF9yZXBvcnRfbG9jYXRpb24YDiABKAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTVFUVFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [F, B]), gl = /* @__PURE__ */ P(hl, 0), _l = /* @__PURE__ */ P(hl, 1), vl = E({
	PaxcountSchema: () => bl,
	file_paxcount: () => yl
}), yl = /* @__PURE__ */ Oa("Cg5wYXhjb3VudC5wcm90bxIKbWVzaHRhc3RpYyI1CghQYXhjb3VudBIMCgR3aWZpGAEgASgNEgsKA2JsZRgCIAEoDRIOCgZ1cHRpbWUYAyABKA1CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUGF4Y291bnRQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), bl = /* @__PURE__ */ P(yl, 0), xl = E({
	PowerMonSchema: () => Cl,
	PowerMon_State: () => wl,
	PowerMon_StateSchema: () => Tl,
	PowerStressMessageSchema: () => El,
	PowerStressMessage_Opcode: () => Dl,
	PowerStressMessage_OpcodeSchema: () => Ol,
	file_powermon: () => Sl
}), Sl = /* @__PURE__ */ Oa("Cg5wb3dlcm1vbi5wcm90bxIKbWVzaHRhc3RpYyLgAQoIUG93ZXJNb24i0wEKBVN0YXRlEggKBE5vbmUQABIRCg1DUFVfRGVlcFNsZWVwEAESEgoOQ1BVX0xpZ2h0U2xlZXAQAhIMCghWZXh0MV9PbhAEEg0KCUxvcmFfUlhPbhAIEg0KCUxvcmFfVFhPbhAQEhEKDUxvcmFfUlhBY3RpdmUQIBIJCgVCVF9PbhBAEgsKBkxFRF9PbhCAARIOCglTY3JlZW5fT24QgAISEwoOU2NyZWVuX0RyYXdpbmcQgAQSDAoHV2lmaV9PbhCACBIPCgpHUFNfQWN0aXZlEIAQIv8CChJQb3dlclN0cmVzc01lc3NhZ2USMgoDY21kGAEgASgOMiUubWVzaHRhc3RpYy5Qb3dlclN0cmVzc01lc3NhZ2UuT3Bjb2RlEhMKC251bV9zZWNvbmRzGAIgASgCIp8CCgZPcGNvZGUSCQoFVU5TRVQQABIOCgpQUklOVF9JTkZPEAESDwoLRk9SQ0VfUVVJRVQQAhINCglFTkRfUVVJRVQQAxINCglTQ1JFRU5fT04QEBIOCgpTQ1JFRU5fT0ZGEBESDAoIQ1BVX0lETEUQIBIRCg1DUFVfREVFUFNMRUVQECESDgoKQ1BVX0ZVTExPThAiEgoKBkxFRF9PThAwEgsKB0xFRF9PRkYQMRIMCghMT1JBX09GRhBAEgsKB0xPUkFfVFgQQRILCgdMT1JBX1JYEEISCgoGQlRfT0ZGEFASCQoFQlRfT04QURIMCghXSUZJX09GRhBgEgsKB1dJRklfT04QYRILCgdHUFNfT0ZGEHASCgoGR1BTX09OEHFCYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUG93ZXJNb25Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Cl = /* @__PURE__ */ P(Sl, 0), wl = /* @__PURE__ */ function(e) {
	return e[e.None = 0] = "None", e[e.CPU_DeepSleep = 1] = "CPU_DeepSleep", e[e.CPU_LightSleep = 2] = "CPU_LightSleep", e[e.Vext1_On = 4] = "Vext1_On", e[e.Lora_RXOn = 8] = "Lora_RXOn", e[e.Lora_TXOn = 16] = "Lora_TXOn", e[e.Lora_RXActive = 32] = "Lora_RXActive", e[e.BT_On = 64] = "BT_On", e[e.LED_On = 128] = "LED_On", e[e.Screen_On = 256] = "Screen_On", e[e.Screen_Drawing = 512] = "Screen_Drawing", e[e.Wifi_On = 1024] = "Wifi_On", e[e.GPS_Active = 2048] = "GPS_Active", e;
}({}), Tl = /* @__PURE__ */ N(Sl, 0, 0), El = /* @__PURE__ */ P(Sl, 1), Dl = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.PRINT_INFO = 1] = "PRINT_INFO", e[e.FORCE_QUIET = 2] = "FORCE_QUIET", e[e.END_QUIET = 3] = "END_QUIET", e[e.SCREEN_ON = 16] = "SCREEN_ON", e[e.SCREEN_OFF = 17] = "SCREEN_OFF", e[e.CPU_IDLE = 32] = "CPU_IDLE", e[e.CPU_DEEPSLEEP = 33] = "CPU_DEEPSLEEP", e[e.CPU_FULLON = 34] = "CPU_FULLON", e[e.LED_ON = 48] = "LED_ON", e[e.LED_OFF = 49] = "LED_OFF", e[e.LORA_OFF = 64] = "LORA_OFF", e[e.LORA_TX = 65] = "LORA_TX", e[e.LORA_RX = 66] = "LORA_RX", e[e.BT_OFF = 80] = "BT_OFF", e[e.BT_ON = 81] = "BT_ON", e[e.WIFI_OFF = 96] = "WIFI_OFF", e[e.WIFI_ON = 97] = "WIFI_ON", e[e.GPS_OFF = 112] = "GPS_OFF", e[e.GPS_ON = 113] = "GPS_ON", e;
}({}), Ol = /* @__PURE__ */ N(Sl, 1, 0), kl = E({
	HardwareMessageSchema: () => jl,
	HardwareMessage_Type: () => Ml,
	HardwareMessage_TypeSchema: () => Nl,
	file_remote_hardware: () => Al
}), Al = /* @__PURE__ */ Oa("ChVyZW1vdGVfaGFyZHdhcmUucHJvdG8SCm1lc2h0YXN0aWMi1gEKD0hhcmR3YXJlTWVzc2FnZRIuCgR0eXBlGAEgASgOMiAubWVzaHRhc3RpYy5IYXJkd2FyZU1lc3NhZ2UuVHlwZRIRCglncGlvX21hc2sYAiABKAQSEgoKZ3Bpb192YWx1ZRgDIAEoBCJsCgRUeXBlEgkKBVVOU0VUEAASDwoLV1JJVEVfR1BJT1MQARIPCgtXQVRDSF9HUElPUxACEhEKDUdQSU9TX0NIQU5HRUQQAxIOCgpSRUFEX0dQSU9TEAQSFAoQUkVBRF9HUElPU19SRVBMWRAFQmMKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDlJlbW90ZUhhcmR3YXJlWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), jl = /* @__PURE__ */ P(Al, 0), Ml = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.WRITE_GPIOS = 1] = "WRITE_GPIOS", e[e.WATCH_GPIOS = 2] = "WATCH_GPIOS", e[e.GPIOS_CHANGED = 3] = "GPIOS_CHANGED", e[e.READ_GPIOS = 4] = "READ_GPIOS", e[e.READ_GPIOS_REPLY = 5] = "READ_GPIOS_REPLY", e;
}({}), Nl = /* @__PURE__ */ N(Al, 0, 0), Pl = E({
	RTTTLConfigSchema: () => Il,
	file_rtttl: () => Fl
}), Fl = /* @__PURE__ */ Oa("CgtydHR0bC5wcm90bxIKbWVzaHRhc3RpYyIfCgtSVFRUTENvbmZpZxIQCghyaW5ndG9uZRgBIAEoCUJmChNjb20uZ2Vla3N2aWxsZS5tZXNoQhFSVFRUTENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), Il = /* @__PURE__ */ P(Fl, 0), Ll = E({
	StoreAndForwardSchema: () => zl,
	StoreAndForward_HeartbeatSchema: () => Hl,
	StoreAndForward_HistorySchema: () => Vl,
	StoreAndForward_RequestResponse: () => Ul,
	StoreAndForward_RequestResponseSchema: () => Wl,
	StoreAndForward_StatisticsSchema: () => Bl,
	file_storeforward: () => Rl
}), Rl = /* @__PURE__ */ Oa("ChJzdG9yZWZvcndhcmQucHJvdG8SCm1lc2h0YXN0aWMinAcKD1N0b3JlQW5kRm9yd2FyZBI3CgJychgBIAEoDjIrLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlJlcXVlc3RSZXNwb25zZRI3CgVzdGF0cxgCIAEoCzImLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlN0YXRpc3RpY3NIABI2CgdoaXN0b3J5GAMgASgLMiMubWVzaHRhc3RpYy5TdG9yZUFuZEZvcndhcmQuSGlzdG9yeUgAEjoKCWhlYXJ0YmVhdBgEIAEoCzIlLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLkhlYXJ0YmVhdEgAEg4KBHRleHQYBSABKAxIABrNAQoKU3RhdGlzdGljcxIWCg5tZXNzYWdlc190b3RhbBgBIAEoDRIWCg5tZXNzYWdlc19zYXZlZBgCIAEoDRIUCgxtZXNzYWdlc19tYXgYAyABKA0SDwoHdXBfdGltZRgEIAEoDRIQCghyZXF1ZXN0cxgFIAEoDRIYChByZXF1ZXN0c19oaXN0b3J5GAYgASgNEhEKCWhlYXJ0YmVhdBgHIAEoCBISCgpyZXR1cm5fbWF4GAggASgNEhUKDXJldHVybl93aW5kb3cYCSABKA0aSQoHSGlzdG9yeRIYChBoaXN0b3J5X21lc3NhZ2VzGAEgASgNEg4KBndpbmRvdxgCIAEoDRIUCgxsYXN0X3JlcXVlc3QYAyABKA0aLgoJSGVhcnRiZWF0Eg4KBnBlcmlvZBgBIAEoDRIRCglzZWNvbmRhcnkYAiABKA0ivAIKD1JlcXVlc3RSZXNwb25zZRIJCgVVTlNFVBAAEhAKDFJPVVRFUl9FUlJPUhABEhQKEFJPVVRFUl9IRUFSVEJFQVQQAhIPCgtST1VURVJfUElORxADEg8KC1JPVVRFUl9QT05HEAQSDwoLUk9VVEVSX0JVU1kQBRISCg5ST1VURVJfSElTVE9SWRAGEhAKDFJPVVRFUl9TVEFUUxAHEhYKElJPVVRFUl9URVhUX0RJUkVDVBAIEhkKFVJPVVRFUl9URVhUX0JST0FEQ0FTVBAJEhAKDENMSUVOVF9FUlJPUhBAEhIKDkNMSUVOVF9ISVNUT1JZEEESEAoMQ0xJRU5UX1NUQVRTEEISDwoLQ0xJRU5UX1BJTkcQQxIPCgtDTElFTlRfUE9ORxBEEhAKDENMSUVOVF9BQk9SVBBqQgkKB3ZhcmlhbnRCagoTY29tLmdlZWtzdmlsbGUubWVzaEIVU3RvcmVBbmRGb3J3YXJkUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), zl = /* @__PURE__ */ P(Rl, 0), Bl = /* @__PURE__ */ P(Rl, 0, 0), Vl = /* @__PURE__ */ P(Rl, 0, 1), Hl = /* @__PURE__ */ P(Rl, 0, 2), Ul = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ROUTER_ERROR = 1] = "ROUTER_ERROR", e[e.ROUTER_HEARTBEAT = 2] = "ROUTER_HEARTBEAT", e[e.ROUTER_PING = 3] = "ROUTER_PING", e[e.ROUTER_PONG = 4] = "ROUTER_PONG", e[e.ROUTER_BUSY = 5] = "ROUTER_BUSY", e[e.ROUTER_HISTORY = 6] = "ROUTER_HISTORY", e[e.ROUTER_STATS = 7] = "ROUTER_STATS", e[e.ROUTER_TEXT_DIRECT = 8] = "ROUTER_TEXT_DIRECT", e[e.ROUTER_TEXT_BROADCAST = 9] = "ROUTER_TEXT_BROADCAST", e[e.CLIENT_ERROR = 64] = "CLIENT_ERROR", e[e.CLIENT_HISTORY = 65] = "CLIENT_HISTORY", e[e.CLIENT_STATS = 66] = "CLIENT_STATS", e[e.CLIENT_PING = 67] = "CLIENT_PING", e[e.CLIENT_PONG = 68] = "CLIENT_PONG", e[e.CLIENT_ABORT = 106] = "CLIENT_ABORT", e;
}({}), Wl = /* @__PURE__ */ N(Rl, 0, 0), Gl = {
	broadcastNum: 0xffffffff,
	minFwVer: 2.2
}, Kl = {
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
function ql(e, t, n, r = !1) {
	let i = String(t), a = (e, t) => `\u001b[${t[0]}m${e}\u001b[${t[1]}m`, o = (e, t) => t != null && typeof t == "string" ? a(e, Kl[t]) : t != null && Array.isArray(t) ? t.reduce((e, t) => o(e, t), e) : t != null && t[e.trim()] != null ? o(e, t[e.trim()]) : t != null && t["*"] != null ? o(e, t["*"]) : e;
	return i.replace(/{{(.+?)}}/g, (t, i) => {
		let s = n[i] == null ? r ? "" : t : String(n[i]);
		return e.stylePrettyLogs ? o(s, e?.prettyLogStyles?.[i] ?? null) + a("", Kl.reset) : s;
	});
}
function Jl(e, t = 2, n = 0) {
	return e != null && isNaN(e) ? "" : (e = e == null ? e : e + n, t === 2 ? e == null ? "--" : e < 10 ? "0" + e : e.toString() : e == null ? "---" : e < 10 ? "00" + e : e < 100 ? "0" + e : e.toString());
}
function Yl(e) {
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
var Xl = {
	getCallerStackFrame: $l,
	getErrorTrace: eu,
	getMeta: Ql,
	transportJSON: ou,
	transportFormatted: au,
	isBuffer: su,
	isError: nu,
	prettyFormatLogObj: ru,
	prettyFormatErrorObj: iu
}, Zl = {
	runtime: "Nodejs",
	runtimeVersion: process?.version,
	hostname: Vt ? Vt() : void 0
};
function Ql(e, t, n, r, i, a) {
	return Object.assign({}, Zl, {
		name: i,
		parentNames: a,
		date: /* @__PURE__ */ new Date(),
		logLevelId: e,
		logLevelName: t,
		path: r ? void 0 : $l(n)
	});
}
function $l(e, t = Error()) {
	return tu(t?.stack?.split("\n")?.filter((e) => e.includes("    at "))?.[e]);
}
function eu(e) {
	return e?.stack?.split("\n")?.reduce((e, t) => (t.includes("    at ") && e.push(tu(t)), e), []);
}
function tu(e) {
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
		let n = e.split(" ("), r = e?.slice(-1) === ")" ? e?.match(/\(([^)]+)\)/)?.[1] : e, i = r?.includes(":") ? r?.replace("file://", "")?.replace(process.cwd(), "")?.split(":") : void 0, a = i?.pop(), o = i?.pop(), s = i?.pop(), c = T(`${s}:${o}`), l = s?.split("/")?.pop(), u = `${l}:${o}`;
		s != null && s.length > 0 && (t.fullFilePath = r, t.fileName = l, t.fileNameWithLine = u, t.fileColumn = a, t.fileLine = o, t.filePath = s, t.filePathWithLine = c, t.method = n?.[1] == null ? void 0 : n?.[0]);
	}
	return t;
}
function nu(e) {
	return Wt?.isNativeError == null ? e instanceof Error : Wt.isNativeError(e);
}
function ru(e, t) {
	return e.reduce((e, n) => (nu(n) ? e.errors.push(iu(n, t)) : e.args.push(n), e), {
		args: [],
		errors: []
	});
}
function iu(e, t) {
	let n = eu(e).map((e) => ql(t, t.prettyErrorStackTemplate, { ...e }, !0)), r = {
		errorName: ` ${e.name} `,
		errorMessage: Object.getOwnPropertyNames(e).reduce((t, n) => (n !== "stack" && t.push(e[n]), t), []).join(", "),
		errorStack: n.join("\n")
	};
	return ql(t, t.prettyErrorTemplate, r);
}
function au(e, t, n, r) {
	let i = (n.length > 0 && t.length > 0 ? "\n" : "") + n.join("\n");
	r.prettyInspectOptions.colors = r.stylePrettyLogs, console.log(e + Ut(r.prettyInspectOptions, ...t) + i);
}
function ou(e) {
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
function su(e) {
	return Buffer.isBuffer(e);
}
var cu = class {
	constructor(e, t, n = 4) {
		this.logObj = t, this.stackDepthLevel = n, this.runtime = Xl, this.settings = {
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
		if (e instanceof URL) return Yl(e);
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
		t.includes("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}") ? t = t.replace("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}", "{{dateIsoStr}}") : this.settings.prettyLogTimeZone === "UTC" ? (n.yyyy = e?.date?.getUTCFullYear() ?? "----", n.mm = Jl(e?.date?.getUTCMonth(), 2, 1), n.dd = Jl(e?.date?.getUTCDate(), 2), n.hh = Jl(e?.date?.getUTCHours(), 2), n.MM = Jl(e?.date?.getUTCMinutes(), 2), n.ss = Jl(e?.date?.getUTCSeconds(), 2), n.ms = Jl(e?.date?.getUTCMilliseconds(), 3)) : (n.yyyy = e?.date?.getFullYear() ?? "----", n.mm = Jl(e?.date?.getMonth(), 2, 1), n.dd = Jl(e?.date?.getDate(), 2), n.hh = Jl(e?.date?.getHours(), 2), n.MM = Jl(e?.date?.getMinutes(), 2), n.ss = Jl(e?.date?.getSeconds(), 2), n.ms = Jl(e?.date?.getMilliseconds(), 3));
		let r = this.settings.prettyLogTimeZone === "UTC" ? e?.date : /* @__PURE__ */ new Date(e?.date?.getTime() - e?.date?.getTimezoneOffset() * 6e4);
		n.rawIsoStr = r?.toISOString(), n.dateIsoStr = r?.toISOString().replace("T", " ").replace("Z", ""), n.logLevelName = e?.logLevelName, n.fileNameWithLine = e?.path?.fileNameWithLine ?? "", n.filePathWithLine = e?.path?.filePathWithLine ?? "", n.fullFilePath = e?.path?.fullFilePath ?? "";
		let i = this.settings.parentNames?.join(this.settings.prettyErrorParentNamesSeparator);
		return i = i != null && e?.name != null ? i + this.settings.prettyErrorParentNamesSeparator : void 0, n.name = e?.name != null || i != null ? (i ?? "") + e?.name ?? "" : "", n.nameWithDelimiterPrefix = n.name.length > 0 ? this.settings.prettyErrorLoggerNameDelimiter + n.name : "", n.nameWithDelimiterSuffix = n.name.length > 0 ? n.name + this.settings.prettyErrorLoggerNameDelimiter : "", this.settings.overwrite?.addPlaceholders != null && this.settings.overwrite?.addPlaceholders(e, n), ql(this.settings, t, n);
	}
}, lu = class extends cu {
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
}, uu = Rt({
	ChannelNumber: () => pu,
	DeviceStatusEnum: () => du,
	Emitter: () => H,
	EmitterScope: () => fu
}), du = /* @__PURE__ */ function(e) {
	return e[e.DeviceRestarting = 1] = "DeviceRestarting", e[e.DeviceDisconnected = 2] = "DeviceDisconnected", e[e.DeviceConnecting = 3] = "DeviceConnecting", e[e.DeviceReconnecting = 4] = "DeviceReconnecting", e[e.DeviceConnected = 5] = "DeviceConnected", e[e.DeviceConfiguring = 6] = "DeviceConfiguring", e[e.DeviceConfigured = 7] = "DeviceConfigured", e;
}({}), fu = /* @__PURE__ */ function(e) {
	return e[e.MeshDevice = 1] = "MeshDevice", e[e.SerialConnection = 2] = "SerialConnection", e[e.NodeSerialConnection = 3] = "NodeSerialConnection", e[e.BleConnection = 4] = "BleConnection", e[e.HttpConnection = 5] = "HttpConnection", e;
}({}), H = /* @__PURE__ */ function(e) {
	return e[e.Constructor = 0] = "Constructor", e[e.SendText = 1] = "SendText", e[e.SendWaypoint = 2] = "SendWaypoint", e[e.SendPacket = 3] = "SendPacket", e[e.SendRaw = 4] = "SendRaw", e[e.SetConfig = 5] = "SetConfig", e[e.SetModuleConfig = 6] = "SetModuleConfig", e[e.ConfirmSetConfig = 7] = "ConfirmSetConfig", e[e.SetOwner = 8] = "SetOwner", e[e.SetChannel = 9] = "SetChannel", e[e.ConfirmSetChannel = 10] = "ConfirmSetChannel", e[e.ClearChannel = 11] = "ClearChannel", e[e.GetChannel = 12] = "GetChannel", e[e.GetAllChannels = 13] = "GetAllChannels", e[e.GetConfig = 14] = "GetConfig", e[e.GetModuleConfig = 15] = "GetModuleConfig", e[e.GetOwner = 16] = "GetOwner", e[e.Configure = 17] = "Configure", e[e.HandleFromRadio = 18] = "HandleFromRadio", e[e.HandleMeshPacket = 19] = "HandleMeshPacket", e[e.Connect = 20] = "Connect", e[e.Ping = 21] = "Ping", e[e.ReadFromRadio = 22] = "ReadFromRadio", e[e.WriteToRadio = 23] = "WriteToRadio", e[e.SetDebugMode = 24] = "SetDebugMode", e[e.GetMetadata = 25] = "GetMetadata", e[e.ResetNodes = 26] = "ResetNodes", e[e.Shutdown = 27] = "Shutdown", e[e.Reboot = 28] = "Reboot", e[e.RebootOta = 29] = "RebootOta", e[e.FactoryReset = 30] = "FactoryReset", e[e.EnterDfuMode = 31] = "EnterDfuMode", e[e.RemoveNodeByNum = 32] = "RemoveNodeByNum", e[e.SetCannedMessages = 33] = "SetCannedMessages", e[e.Disconnect = 34] = "Disconnect", e[e.ConnectionStatus = 35] = "ConnectionStatus", e;
}({}), pu = /* @__PURE__ */ function(e) {
	return e[e.Primary = 0] = "Primary", e[e.Channel1 = 1] = "Channel1", e[e.Channel2 = 2] = "Channel2", e[e.Channel3 = 3] = "Channel3", e[e.Channel4 = 4] = "Channel4", e[e.Channel5 = 5] = "Channel5", e[e.Channel6 = 6] = "Channel6", e[e.Admin = 7] = "Admin", e;
}({}), mu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherWrapper.js": ((e) => {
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
}) }), hu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/Subscription.js": ((e) => {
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
}) }), gu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/management/EventManagement.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventManagement = class {
		constructor(e) {
			this.unsub = e, this.propagationStopped = !1;
		}
		stopPropagation() {
			this.propagationStopped = !0;
		}
	};
}) }), _u = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = mu(), n = hu(), r = gu();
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
}) }), vu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatchError.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatchError = class extends Error {
		constructor(e) {
			super(e);
		}
	};
}) }), yu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/EventListBase.js": ((e) => {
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
}) }), bu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/handling/HandlingBase.js": ((e) => {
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
}) }), xu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/PromiseSubscription.js": ((e) => {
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
}) }), Su = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/PromiseDispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = xu(), n = gu(), r = _u(), i = vu();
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
}) }), Cu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SubscriptionChangeEventDispatcher = e.HandlingBase = e.PromiseDispatcherBase = e.PromiseSubscription = e.DispatchError = e.EventManagement = e.EventListBase = e.DispatcherWrapper = e.DispatcherBase = e.Subscription = void 0;
	let t = _u();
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
	let n = vu();
	Object.defineProperty(e, "DispatchError", {
		enumerable: !0,
		get: function() {
			return n.DispatchError;
		}
	});
	let r = mu();
	Object.defineProperty(e, "DispatcherWrapper", {
		enumerable: !0,
		get: function() {
			return r.DispatcherWrapper;
		}
	});
	let i = yu();
	Object.defineProperty(e, "EventListBase", {
		enumerable: !0,
		get: function() {
			return i.EventListBase;
		}
	});
	let a = gu();
	Object.defineProperty(e, "EventManagement", {
		enumerable: !0,
		get: function() {
			return a.EventManagement;
		}
	});
	let o = bu();
	Object.defineProperty(e, "HandlingBase", {
		enumerable: !0,
		get: function() {
			return o.HandlingBase;
		}
	});
	let s = Su();
	Object.defineProperty(e, "PromiseDispatcherBase", {
		enumerable: !0,
		get: function() {
			return s.PromiseDispatcherBase;
		}
	});
	let c = xu();
	Object.defineProperty(e, "PromiseSubscription", {
		enumerable: !0,
		get: function() {
			return c.PromiseSubscription;
		}
	});
	let l = hu();
	Object.defineProperty(e, "Subscription", {
		enumerable: !0,
		get: function() {
			return l.Subscription;
		}
	});
}) }), wu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventDispatcher.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Cu();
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
}) }), Tu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Cu(), n = wu();
	e.SimpleEventList = class extends t.EventListBase {
		constructor() {
			super();
		}
		createDispatcher() {
			return new n.SimpleEventDispatcher();
		}
	};
}) }), Eu = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventHandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Cu(), n = Tu();
	e.SimpleEventHandlingBase = class extends t.HandlingBase {
		constructor() {
			super(new n.SimpleEventList());
		}
	};
}) }), Du = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/NonUniformSimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = wu();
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
}) }), Ou = /* @__PURE__ */ w({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.NonUniformSimpleEventList = e.SimpleEventList = e.SimpleEventHandlingBase = e.SimpleEventDispatcher = void 0;
	let t = wu();
	Object.defineProperty(e, "SimpleEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SimpleEventDispatcher;
		}
	});
	let n = Eu();
	Object.defineProperty(e, "SimpleEventHandlingBase", {
		enumerable: !0,
		get: function() {
			return n.SimpleEventHandlingBase;
		}
	});
	let r = Du();
	Object.defineProperty(e, "NonUniformSimpleEventList", {
		enumerable: !0,
		get: function() {
			return r.NonUniformSimpleEventList;
		}
	});
	let i = Tu();
	Object.defineProperty(e, "SimpleEventList", {
		enumerable: !0,
		get: function() {
			return i.SimpleEventList;
		}
	});
}) }), U = /* @__PURE__ */ Bt(Ou(), 1), ku = class {
	constructor() {
		this.onLogEvent = new U.SimpleEventDispatcher(), this.onFromRadio = new U.SimpleEventDispatcher(), this.onMeshPacket = new U.SimpleEventDispatcher(), this.onMyNodeInfo = new U.SimpleEventDispatcher(), this.onNodeInfoPacket = new U.SimpleEventDispatcher(), this.onChannelPacket = new U.SimpleEventDispatcher(), this.onConfigPacket = new U.SimpleEventDispatcher(), this.onModuleConfigPacket = new U.SimpleEventDispatcher(), this.onAtakPacket = new U.SimpleEventDispatcher(), this.onMessagePacket = new U.SimpleEventDispatcher(), this.onRemoteHardwarePacket = new U.SimpleEventDispatcher(), this.onPositionPacket = new U.SimpleEventDispatcher(), this.onUserPacket = new U.SimpleEventDispatcher(), this.onRoutingPacket = new U.SimpleEventDispatcher(), this.onDeviceMetadataPacket = new U.SimpleEventDispatcher(), this.onCannedMessageModulePacket = new U.SimpleEventDispatcher(), this.onWaypointPacket = new U.SimpleEventDispatcher(), this.onAudioPacket = new U.SimpleEventDispatcher(), this.onDetectionSensorPacket = new U.SimpleEventDispatcher(), this.onPingPacket = new U.SimpleEventDispatcher(), this.onIpTunnelPacket = new U.SimpleEventDispatcher(), this.onPaxcounterPacket = new U.SimpleEventDispatcher(), this.onSerialPacket = new U.SimpleEventDispatcher(), this.onStoreForwardPacket = new U.SimpleEventDispatcher(), this.onRangeTestPacket = new U.SimpleEventDispatcher(), this.onTelemetryPacket = new U.SimpleEventDispatcher(), this.onZpsPacket = new U.SimpleEventDispatcher(), this.onSimulatorPacket = new U.SimpleEventDispatcher(), this.onTraceRoutePacket = new U.SimpleEventDispatcher(), this.onNeighborInfoPacket = new U.SimpleEventDispatcher(), this.onAtakPluginPacket = new U.SimpleEventDispatcher(), this.onMapReportPacket = new U.SimpleEventDispatcher(), this.onPrivatePacket = new U.SimpleEventDispatcher(), this.onAtakForwarderPacket = new U.SimpleEventDispatcher(), this.onClientNotificationPacket = new U.SimpleEventDispatcher(), this.onDeviceStatus = new U.SimpleEventDispatcher(), this.onLogRecord = new U.SimpleEventDispatcher(), this.onMeshHeartbeat = new U.SimpleEventDispatcher(), this.onDeviceDebugLog = new U.SimpleEventDispatcher(), this.onPendingSettingsChange = new U.SimpleEventDispatcher(), this.onQueueStatus = new U.SimpleEventDispatcher();
	}
}, Au = /* @__PURE__ */ Bt(Ou(), 1), ju = class {
	constructor() {
		this.queue = [], this.lock = !1, this.ackNotifier = new Au.SimpleEventDispatcher(), this.errorNotifier = new Au.SimpleEventDispatcher(), this.timeout = 6e4;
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
						let r = xa(z.ToRadioSchema, e.data);
						if (r.payloadVariant.case === "heartbeat" || r.payloadVariant.case === "wantConfigId") {
							t(e.id);
							return;
						}
						console.warn(`Packet ${e.id} of type ${r.payloadVariant.case} timed out`), n({
							id: e.id,
							error: z.Routing_Error.TIMEOUT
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
		console.error(`Error received for packet ${e.id}: ${z.Routing_Error[e.error]}`), this.errorNotifier.dispatch(e);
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
}, Mu = () => {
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
}, Nu = () => new TransformStream({ transform(e, t) {
	let n = e.length, r = new Uint8Array([
		148,
		195,
		n >> 8 & 255,
		n & 255
	]);
	t.enqueue(new Uint8Array([...r, ...e]));
} }), Pu = class {
	constructor(e) {
		this.sendRaw = e, this.rxBuffer = [], this.txBuffer = [], this.textEncoder = new TextEncoder(), this.counter = 0;
	}
	async downloadFile(e) {
		return await this.sendCommand(Es.XModem_Control.STX, this.textEncoder.encode(e), 0);
	}
	async uploadFile(e, t) {
		for (let e = 0; e < t.length; e += 128) this.txBuffer.push(t.slice(e, e + 128));
		return await this.sendCommand(Es.XModem_Control.SOH, this.textEncoder.encode(e), 0);
	}
	async sendCommand(e, t, n, r) {
		let i = j(z.ToRadioSchema, { payloadVariant: {
			case: "xmodemPacket",
			value: {
				buffer: t,
				control: e,
				seq: n,
				crc16: r
			}
		} });
		return await this.sendRaw(M(z.ToRadioSchema, i));
	}
	async handlePacket(e) {
		switch (await new Promise((e) => setTimeout(e, 100)), e.control) {
			case Es.XModem_Control.NUL: break;
			case Es.XModem_Control.SOH: return this.counter = e.seq, this.validateCrc16(e) ? (this.rxBuffer[this.counter] = e.buffer, this.sendCommand(Es.XModem_Control.ACK)) : await this.sendCommand(Es.XModem_Control.NAK, void 0, e.seq);
			case Es.XModem_Control.STX:
			case Es.XModem_Control.EOT: break;
			case Es.XModem_Control.ACK:
				if (this.counter++, this.txBuffer[this.counter - 1]) return this.sendCommand(Es.XModem_Control.SOH, this.txBuffer[this.counter - 1], this.counter, Kt(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
				if (this.counter === this.txBuffer.length + 1) return this.sendCommand(Es.XModem_Control.EOT);
				this.clear();
				break;
			case Es.XModem_Control.NAK: return this.sendCommand(Es.XModem_Control.SOH, this.txBuffer[this.counter], this.counter, Kt(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
			case Es.XModem_Control.CAN:
				this.clear();
				break;
			case Es.XModem_Control.CTRLZ:
		}
		return Promise.resolve(0);
	}
	validateCrc16(e) {
		return Kt(e.buffer) === e.crc16;
	}
	clear() {
		this.counter = 0, this.rxBuffer = [], this.txBuffer = [];
	}
}, Fu = Rt({
	EventSystem: () => ku,
	Queue: () => ju,
	Xmodem: () => Pu,
	fromDeviceStream: () => Mu,
	toDeviceStream: () => Nu
}), Iu = (e) => new WritableStream({ write(t) {
	switch (t.type) {
		case "status": {
			let { status: n, reason: r } = t.data;
			e.updateDeviceStatus(n), e.log.info(H[H.ConnectionStatus], `🔗 ${du[n]} ${r ? `(${r})` : ""}`);
			break;
		}
		case "debug": break;
		case "packet": {
			let n;
			try {
				n = xa(z.FromRadioSchema, t.data);
			} catch (t) {
				e.log.error(H[H.HandleFromRadio], "⚠️  Received undecodable packet", t);
				break;
			}
			switch (e.events.onFromRadio.dispatch(n), n.payloadVariant.case) {
				case "packet":
					try {
						e.handleMeshPacket(n.payloadVariant.value);
					} catch (t) {
						e.log.error(H[H.HandleFromRadio], "⚠️  Unable to handle mesh packet", t);
					}
					break;
				case "myInfo":
					e.events.onMyNodeInfo.dispatch(n.payloadVariant.value), e.log.info(H[H.HandleFromRadio], "📱 Received Node info for this device");
					break;
				case "nodeInfo":
					e.log.info(H[H.HandleFromRadio], `📱 Received Node Info packet for node: ${n.payloadVariant.value.num}`), e.events.onNodeInfoPacket.dispatch(n.payloadVariant.value), n.payloadVariant.value.position && e.events.onPositionPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: pu.Primary,
						data: n.payloadVariant.value.position
					}), n.payloadVariant.value.user && e.events.onUserPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: pu.Primary,
						data: n.payloadVariant.value.user
					});
					break;
				case "config":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(H[H.HandleFromRadio], `💾 Received Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(H[H.HandleFromRadio], "⚠️ Received Config packet of variant: UNK"), e.events.onConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "logRecord":
					e.log.trace(H[H.HandleFromRadio], "Received onLogRecord"), e.events.onLogRecord.dispatch(n.payloadVariant.value);
					break;
				case "configCompleteId":
					n.payloadVariant.value !== e.configId && e.log.error(H[H.HandleFromRadio], `❌ Invalid config id received from device, expected ${e.configId} but received ${n.payloadVariant.value}`), e.log.info(H[H.HandleFromRadio], `⚙️ Valid config id received from device: ${e.configId}`), e.updateDeviceStatus(du.DeviceConfigured);
					break;
				case "rebooted":
					e.configure().catch(() => {});
					break;
				case "moduleConfig":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(H[H.HandleFromRadio], `💾 Received Module Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(H[H.HandleFromRadio], "⚠️ Received Module Config packet of variant: UNK"), e.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "channel":
					e.log.trace(H[H.HandleFromRadio], `🔐 Received Channel: ${n.payloadVariant.value.index}`), e.events.onChannelPacket.dispatch(n.payloadVariant.value);
					break;
				case "queueStatus":
					e.log.trace(H[H.HandleFromRadio], `🚧 Received Queue Status: ${n.payloadVariant.value}`), e.events.onQueueStatus.dispatch(n.payloadVariant.value);
					break;
				case "xmodemPacket":
					e.xModem.handlePacket(n.payloadVariant.value);
					break;
				case "metadata":
					Number.parseFloat(n.payloadVariant.value.firmwareVersion) < Gl.minFwVer && e.log.fatal(H[H.HandleFromRadio], `Device firmware outdated. Min supported: ${Gl.minFwVer} got : ${n.payloadVariant.value.firmwareVersion}`), e.log.debug(H[H.GetMetadata], "🏷️ Received metadata packet"), e.events.onDeviceMetadataPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: 0,
						to: 0,
						type: "direct",
						channel: pu.Primary,
						data: n.payloadVariant.value
					});
					break;
				case "mqttClientProxyMessage": break;
				case "clientNotification":
					e.log.trace(H[H.HandleFromRadio], `📣 Received ClientNotification: ${n.payloadVariant.value.message}`), e.events.onClientNotificationPacket.dispatch(n.payloadVariant.value);
					break;
				default: e.log.warn(H[H.HandleFromRadio], `⚠️ Unhandled payload variant: ${n.payloadVariant.case}`);
			}
		}
	}
} }), Lu = class {
	constructor(e, t) {
		this.log = new lu({
			name: "iMeshDevice",
			prettyLogTemplate: "{{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	[{{name}}]	"
		}), this.transport = e, this.deviceStatus = du.DeviceDisconnected, this.isConfigured = !1, this.pendingSettingsChanges = !1, this.myNodeInfo = j(z.MyNodeInfoSchema), this.configId = t ?? this.generateRandId(), this.queue = new ju(), this.events = new ku(), this.xModem = new Pu(this.sendRaw.bind(this)), this.events.onDeviceStatus.subscribe((e) => {
			this.deviceStatus = e, e === du.DeviceConfigured ? this.isConfigured = !0 : e === du.DeviceConfiguring ? this.isConfigured = !1 : e === du.DeviceDisconnected && (this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete());
		}), this.events.onMyNodeInfo.subscribe((e) => {
			this.myNodeInfo = e;
		}), this.events.onPendingSettingsChange.subscribe((e) => {
			this.pendingSettingsChanges = e;
		}), this.transport.fromDevice.pipeTo(Iu(this));
	}
	async sendText(e, t, n, r, i, a) {
		this.log.debug(H[H.SendText], `📤 Sending message to ${t ?? "broadcast"} on channel ${r?.toString() ?? 0}`);
		let o = new TextEncoder();
		return await this.sendPacket(o.encode(e), R.PortNum.TEXT_MESSAGE_APP, t ?? "broadcast", r, n, !1, !0, i, a);
	}
	sendWaypoint(e, t, n) {
		return this.log.debug(H[H.SendWaypoint], `📤 Sending waypoint to ${t} on channel ${n?.toString() ?? 0}`), e.id = this.generateRandId(), this.sendPacket(M(z.WaypointSchema, e), R.PortNum.WAYPOINT_APP, t, n, !0, !1);
	}
	async sendPacket(e, t, n, r = pu.Primary, i = !0, a = !0, o = !1, s, c) {
		this.log.trace(H[H.SendPacket], `📤 Sending ${R.PortNum[t]} to ${n}`);
		let l = j(z.MeshPacketSchema, {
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
			to: n === "broadcast" ? Gl.broadcastNum : n === "self" ? this.myNodeInfo.myNodeNum : n,
			id: this.generateRandId(),
			wantAck: i,
			channel: r
		}), u = j(z.ToRadioSchema, { payloadVariant: {
			case: "packet",
			value: l
		} });
		return o && (l.rxTime = Math.trunc(Date.now() / 1e3), this.handleMeshPacket(l)), await this.sendRaw(M(z.ToRadioSchema, u), l.id);
	}
	async sendRaw(e, t = this.generateRandId()) {
		if (e.length > 512) throw Error("Message longer than 512 bytes, it will not be sent!");
		return this.queue.push({
			id: t,
			data: e
		}), await this.queue.processQueue(this.transport.toDevice), this.queue.wait(t);
	}
	async setConfig(e) {
		this.log.debug(H[H.SetConfig], `⚙️ Setting config, Variant: ${e.payloadVariant.case ?? "Unknown"}`), this.pendingSettingsChanges || await this.beginEditSettings();
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setConfig",
			value: e
		} });
		return this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async setModuleConfig(e) {
		this.log.debug(H[H.SetModuleConfig], "⚙️ Setting module config");
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setModuleConfig",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async setCannedMessages(e) {
		this.log.debug(H[H.SetCannedMessages], "⚙️ Setting CannedMessages");
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setCannedMessageModuleMessages",
			value: e.messages
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async setOwner(e) {
		this.log.debug(H[H.SetOwner], "👤 Setting owner");
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setOwner",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async setChannel(e) {
		this.log.debug(H[H.SetChannel], `📻 Setting Channel: ${e.index}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async enterDfuMode() {
		this.log.debug(H[H.EnterDfuMode], "🔌 Entering DFU mode");
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "enterDfuModeRequest",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async setPosition(e) {
		return await this.sendPacket(M(z.PositionSchema, e), R.PortNum.POSITION_APP, "self");
	}
	async setFixedPosition(e, t) {
		let n = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setFixedPosition",
			value: j(z.PositionSchema, {
				latitudeI: Math.floor(e / 1e-7),
				longitudeI: Math.floor(t / 1e-7)
			})
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, n), R.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async removeFixedPosition() {
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "removeFixedPosition",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async getChannel(e) {
		this.log.debug(H[H.GetChannel], `📻 Requesting Channel: ${e}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "getChannelRequest",
			value: e + 1
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async getConfig(e) {
		this.log.debug(H[H.GetConfig], "⚙️ Requesting config");
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "getConfigRequest",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async getModuleConfig(e) {
		this.log.debug(H[H.GetModuleConfig], "⚙️ Requesting module config");
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "getModuleConfigRequest",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async getOwner() {
		this.log.debug(H[H.GetOwner], "👤 Requesting owner");
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "getOwnerRequest",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async getMetadata(e) {
		this.log.debug(H[H.GetMetadata], `🏷️ Requesting metadata from ${e}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "getDeviceMetadataRequest",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, e, pu.Admin);
	}
	async clearChannel(e) {
		this.log.debug(H[H.ClearChannel], `📻 Clearing Channel ${e}`);
		let t = j(Aa.ChannelSchema, {
			index: e,
			role: Aa.Channel_Role.DISABLED
		}), n = j(V.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: t
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, n), R.PortNum.ADMIN_APP, "self");
	}
	async beginEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!0);
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "beginEditSettings",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async commitEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!1);
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "commitEditSettings",
			value: !0
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async resetNodes() {
		this.log.debug(H[H.ResetNodes], "📻 Resetting NodeDB");
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "nodedbReset",
			value: 1
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async removeNodeByNum(e) {
		this.log.debug(H[H.RemoveNodeByNum], `📻 Removing Node ${e} from NodeDB`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "removeByNodenum",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async shutdown(e) {
		this.log.debug(H[H.Shutdown], `🔌 Shutting down ${e > 2 ? "now" : `in ${e} seconds`}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "shutdownSeconds",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async reboot(e) {
		this.log.debug(H[H.Reboot], `🔌 Rebooting node ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "rebootSeconds",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async rebootOta(e) {
		this.log.debug(H[H.RebootOta], `🔌 Rebooting into OTA mode ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = j(V.AdminMessageSchema, { payloadVariant: {
			case: "rebootOtaSeconds",
			value: e
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, t), R.PortNum.ADMIN_APP, "self");
	}
	async factoryResetDevice() {
		this.log.debug(H[H.FactoryReset], "♻️ Factory resetting device");
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetDevice",
			value: 1
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	async factoryResetConfig() {
		this.log.debug(H[H.FactoryReset], "♻️ Factory resetting config");
		let e = j(V.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetConfig",
			value: 1
		} });
		return await this.sendPacket(M(V.AdminMessageSchema, e), R.PortNum.ADMIN_APP, "self");
	}
	configure() {
		this.log.debug(H[H.Configure], "⚙️ Requesting device configuration"), this.updateDeviceStatus(du.DeviceConfiguring);
		let e = j(z.ToRadioSchema, { payloadVariant: {
			case: "wantConfigId",
			value: this.configId
		} });
		return this.sendRaw(M(z.ToRadioSchema, e)).catch((e) => {
			throw this.deviceStatus === du.DeviceDisconnected ? Error("Device connection lost") : e;
		});
	}
	heartbeat() {
		this.log.debug(H[H.Ping], "❤️ Send heartbeat ping to radio");
		let e = j(z.ToRadioSchema, { payloadVariant: {
			case: "heartbeat",
			value: {}
		} });
		return this.sendRaw(M(z.ToRadioSchema, e));
	}
	setHeartbeatInterval(e) {
		this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this._heartbeatIntervalId = setInterval(() => {
			this.heartbeat().catch((e) => {
				this.log.error(H[H.Ping], `⚠️ Unable to send heartbeat: ${e.message}`);
			});
		}, e);
	}
	async traceRoute(e) {
		let t = j(z.RouteDiscoverySchema, { route: [] });
		return await this.sendPacket(M(z.RouteDiscoverySchema, t), R.PortNum.TRACEROUTE_APP, e);
	}
	async requestPosition(e) {
		return await this.sendPacket(/* @__PURE__ */ new Uint8Array(), R.PortNum.POSITION_APP, e);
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
		this.log.debug(H[H.Disconnect], "🔌 Disconnecting from device"), this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete(), await this.transport.toDevice.close(), await this.transport.disconnect();
	}
	handleMeshPacket(e) {
		switch (this.events.onMeshPacket.dispatch(e), e.from !== this.myNodeInfo.myNodeNum && this.events.onMeshHeartbeat.dispatch(/* @__PURE__ */ new Date()), e.payloadVariant.case) {
			case "decoded":
				this.handleDecodedPacket(e.payloadVariant.value, e);
				break;
			case "encrypted":
				this.log.debug(H[H.HandleMeshPacket], "🔐 Device received encrypted data packet, ignoring.");
				break;
			default: throw Error(`Unhandled case ${e.payloadVariant.case}`);
		}
	}
	handleDecodedPacket(e, t) {
		let n, r, i = {
			id: t.id,
			rxTime: /* @__PURE__ */ new Date(t.rxTime * 1e3),
			type: t.to === Gl.broadcastNum ? "broadcast" : "direct",
			from: t.from,
			to: t.to,
			channel: t.channel
		};
		switch (this.log.trace(H[H.HandleMeshPacket], `📦 Received ${R.PortNum[e.portnum]} packet`), e.portnum) {
			case R.PortNum.TEXT_MESSAGE_APP:
				this.events.onMessagePacket.dispatch({
					...i,
					data: new TextDecoder().decode(e.payload)
				});
				break;
			case R.PortNum.REMOTE_HARDWARE_APP:
				this.events.onRemoteHardwarePacket.dispatch({
					...i,
					data: xa(kl.HardwareMessageSchema, e.payload)
				});
				break;
			case R.PortNum.POSITION_APP:
				this.events.onPositionPacket.dispatch({
					...i,
					data: xa(z.PositionSchema, e.payload)
				});
				break;
			case R.PortNum.NODEINFO_APP:
				this.events.onUserPacket.dispatch({
					...i,
					data: xa(z.UserSchema, e.payload)
				});
				break;
			case R.PortNum.ROUTING_APP:
				switch (r = xa(z.RoutingSchema, e.payload), this.events.onRoutingPacket.dispatch({
					...i,
					data: r
				}), r.variant.case) {
					case "errorReason":
						r.variant.value === z.Routing_Error.NONE ? this.queue.processAck(e.requestId) : this.queue.processError({
							id: e.requestId,
							error: r.variant.value
						});
						break;
					case "routeReply":
					case "routeRequest": break;
					default: throw Error(`Unhandled case ${r.variant.case}`);
				}
				break;
			case R.PortNum.ADMIN_APP:
				switch (n = xa(V.AdminMessageSchema, e.payload), n.payloadVariant.case) {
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
						this.log.debug(H[H.GetMetadata], `🏷️ Received metadata packet from ${e.source}`), this.events.onDeviceMetadataPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getCannedMessageModuleMessagesResponse":
						this.log.debug(H[H.GetMetadata], "🥫 Received CannedMessage Module Messages response packet"), this.events.onCannedMessageModulePacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					default: this.log.error(H[H.HandleMeshPacket], `⚠️ Received unhandled AdminMessage, type ${n.payloadVariant.case ?? "undefined"}`, e.payload);
				}
				break;
			case R.PortNum.WAYPOINT_APP:
				this.events.onWaypointPacket.dispatch({
					...i,
					data: xa(z.WaypointSchema, e.payload)
				});
				break;
			case R.PortNum.AUDIO_APP:
				this.events.onAudioPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.DETECTION_SENSOR_APP:
				this.events.onDetectionSensorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.REPLY_APP:
				this.events.onPingPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.IP_TUNNEL_APP:
				this.events.onIpTunnelPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.PAXCOUNTER_APP:
				this.events.onPaxcounterPacket.dispatch({
					...i,
					data: xa(vl.PaxcountSchema, e.payload)
				});
				break;
			case R.PortNum.SERIAL_APP:
				this.events.onSerialPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.STORE_FORWARD_APP:
				this.events.onStoreForwardPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.RANGE_TEST_APP:
				this.events.onRangeTestPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.TELEMETRY_APP:
				this.events.onTelemetryPacket.dispatch({
					...i,
					data: xa(ps.TelemetrySchema, e.payload)
				});
				break;
			case R.PortNum.ZPS_APP:
				this.events.onZpsPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.SIMULATOR_APP:
				this.events.onSimulatorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.TRACEROUTE_APP:
				this.events.onTraceRoutePacket.dispatch({
					...i,
					data: xa(z.RouteDiscoverySchema, e.payload)
				});
				break;
			case R.PortNum.NEIGHBORINFO_APP:
				this.events.onNeighborInfoPacket.dispatch({
					...i,
					data: xa(z.NeighborInfoSchema, e.payload)
				});
				break;
			case R.PortNum.ATAK_PLUGIN:
				this.events.onAtakPluginPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.MAP_REPORT_APP:
				this.events.onMapReportPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.PRIVATE_APP:
				this.events.onPrivatePacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case R.PortNum.ATAK_FORWARDER:
				this.events.onAtakForwarderPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			default: throw Error(`Unhandled case ${e.portnum}`);
		}
	}
}, Ru = /* @__PURE__ */ new Map();
async function zu(e, t) {
	(e.readable || e.writable) && (await Ru.get(e)?.disconnect(), await Bu(e)), await e.open({ baudRate: t });
}
async function Bu(e) {
	if (e) try {
		e.readable && !e.readable.locked && await e.readable.cancel().catch(() => {}), e.writable && !e.writable.locked && await e.writable.abort().catch(() => {}), (e.readable || e.writable) && await e.close();
	} catch {}
}
var Vu = class e {
	static async create(t = 115200) {
		let n = await navigator.serial.requestPort();
		return await zu(n, t), new e(n);
	}
	static async createFromPort(t, n = 115200) {
		return await zu(t, n), new e(t);
	}
	constructor(e) {
		if (!e.readable || !e.writable) throw Error("Stream not accessible");
		this.connection = e, this.lastStatus = uu.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.abort = new AbortController(), Ru.set(e, this);
		let t = Fu.toDeviceStream();
		this.pipe = t.readable.pipeTo(e.writable, { signal: this.abort.signal }).catch(() => {
			this.abort.signal.aborted || this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "write-error");
		}), this._toDevice = t.writable, this._fromDevice = new ReadableStream({
			start: async (t) => {
				this.ctrl = t, this.emitStatus(uu.DeviceStatusEnum.DeviceConnecting), this.reader = e.readable.pipeThrough(Fu.fromDeviceStream()).getReader(), this.onOsDisconnect = (t) => t.port === e && this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "serial-disconnected"), navigator.serial.addEventListener("disconnect", this.onOsDisconnect), this.emitStatus(uu.DeviceStatusEnum.DeviceConnected);
				try {
					for (;;) {
						let { value: e, done: n } = await this.reader.read();
						if (n) break;
						t.enqueue(e);
					}
					t.close();
				} catch (e) {
					if (!this.closingByUser) {
						this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "read-error");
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
			this.abort.abort(), await t(this.reader?.cancel()), await t(this.pipe), await t(Bu(e)), Ru.delete(e), this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "user");
		})(), this.closed;
	}
};
// node_modules/@meshtastic/transport-web-bluetooth/dist/mod.js
function Hu(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var Uu = class e {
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
		this.lastStatus = uu.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.reading = !1, this.onGattDisconnected = () => {
			this.closingByUser || this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "gatt-disconnected");
		}, this.onFromNumChanged = () => {
			this.readFromRadio();
		}, this.toRadioCharacteristic = e, this.fromRadioCharacteristic = t, this.fromNumCharacteristic = n, this.gattServer = r, this._fromDevice = new ReadableStream({ start: async (e) => {
			this.fromDeviceController = e, this.emitStatus(uu.DeviceStatusEnum.DeviceConnecting), this.gattServer.device.addEventListener("gattserverdisconnected", this.onGattDisconnected);
			try {
				await this.fromNumCharacteristic.startNotifications(), this.fromNumCharacteristic.addEventListener("characteristicvaluechanged", this.onFromNumChanged), this.emitStatus(uu.DeviceStatusEnum.DeviceConnected), this.readFromRadio();
			} catch {
				this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "notify-failed"), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected);
			}
		} }), this._toDevice = new WritableStream({ write: async (e) => {
			try {
				let t = Hu(e);
				await this.toRadioCharacteristic.writeValue(t), this.readFromRadio();
			} catch (e) {
				throw this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "write-error"), e;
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
			this.closingByUser = !0, this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "user");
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
				throw this.closingByUser || this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "read-error"), e;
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
}, Wu = 3e3, Gu = 7e3, Ku = 4e3;
function qu(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var Ju = class e {
	static async create(t, n) {
		let r = `${n ? "https" : "http"}://${t}`;
		return await fetch(`${r}/api/v1/toradio`, { method: "OPTIONS" }), new e(r);
	}
	constructor(e) {
		this.lastStatus = uu.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.url = e, this.receiveBatchRequests = !1, this.fetchInterval = Wu, this.fetching = !1, this._toDevice = new WritableStream({ write: async (e) => {
			try {
				await this.writeToRadio(e);
			} catch (e) {
				if (!this.closingByUser) {
					this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
					return;
				}
				throw e;
			}
		} }), this._fromDevice = new ReadableStream({
			start: (e) => {
				this.fromDeviceController = e, this.emitStatus(uu.DeviceStatusEnum.DeviceConnecting), this.safePoll(), this.interval = setInterval(() => void this.safePoll(), this.fetchInterval);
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
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(Gu)]);
			try {
				let t = await fetch(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status} ${t.statusText}`);
				this.emitStatus(uu.DeviceStatusEnum.DeviceConnected), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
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
				body: qu(e),
				signal: AbortSignal.timeout(Ku)
			});
			if (!t.ok) throw Error(`toradio ${t.status} ${t.statusText}`);
		} catch (e) {
			if (!this.closingByUser) {
				this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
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
		return this.inflightReadController = void 0, this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, "user"), Promise.resolve();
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
				this.closingByUser || this.emitStatus(uu.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "read-timeout" : "read-error");
			} finally {
				this.fetching = !1;
			}
		}
	}
}, Yu = 7, Xu = 2, Zu = (e) => String(e ?? "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, ""), Qu = "local";
async function $u(e, t = {}) {
	if (!e.startsWith("http:")) return fetch(e, t);
	try {
		return await fetch(e, {
			...t,
			targetAddressSpace: Qu
		});
	} catch (n) {
		if (n instanceof TypeError && Qu === "local" && /targetAddressSpace|enum/i.test(n.message)) return Qu = "private", fetch(e, {
			...t,
			targetAddressSpace: Qu
		});
		throw n;
	}
}
var ed = class extends Ju {
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(7e3)]);
			try {
				let t = await $u(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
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
			let t = await $u(`${this.url}/api/v1/toradio`, {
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
async function td(e) {
	if (e = Zu(e), !e) throw Mt("Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).");
	let t;
	try {
		let n = await $u(`http://${e}/api/v1/toradio`, {
			method: "OPTIONS",
			signal: AbortSignal.timeout(3e4)
		});
		if (!n.ok) throw Error("toradio " + n.status);
		t = new ed(`http://${e}`);
	} catch {
		try {
			t = await Ju.create(e, !0);
		} catch {
			throw Object.assign(Mt(`Das Gerät unter ${e} ist nicht erreichbar.`), { unreachable: !0 });
		}
	}
	t.interval && clearInterval(t.interval), t.interval = setInterval(() => void t.safePoll(), 400);
	let n = t.writeToRadio.bind(t);
	return t.writeToRadio = async (e) => {
		await n(e), setTimeout(() => void t.safePoll(), 30);
	}, t;
}
var nd = (e, t = 3e3) => Promise.race([Promise.resolve(e), new Promise((e) => setTimeout(e, t))]);
function rd(e, t, n, r) {
	let i = Date.now();
	e.events.onFromRadio.subscribe(() => i = Date.now());
	let a = setInterval(() => {
		if (!n()) return void (i = Date.now());
		let e = Date.now() - i;
		e > 25e3 ? (clearInterval(a), r()) : e > 1e4 && t("hb");
	}, 3e3);
	return () => clearInterval(a);
}
var id = (e, t) => {
	let n = (e ?? "0").split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((n[e] || 0) !== r[e]) return (n[e] || 0) > r[e];
	return !0;
}, ad = class {
	constructor(e, t) {
		this.onText = e, this.onStatus = t, this.device = null, this.kind = null;
	}
	get connected() {
		return !!this.device && this.ready;
	}
	async connect(e, t) {
		this.device && await this.disconnect(), this.onStatus("verbinde …", !1);
		try {
			let n = e === "serial" ? await Vu.create(115200) : e === "wlan" ? await td(t) : await Uu.create(), r = new Lu(n);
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
				e === Yu && !this.ready ? (this.ready = !0, this.stopWatch?.(), this.stopWatch = rd(r, (e) => this.send(e), () => id(this.version, "0.7.7"), () => {
					this.device === r && (this.cleanup(r, n), this.onStatus("Verbindung verloren (Gerät neu gestartet?)", !1));
				}), this.onStatus("verbunden", !0)) : e === Xu && this.device === r && !this.closing && (this.cleanup(r, n), this.onStatus("Verbindung verloren", !1));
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
			await nd(e?.transport?.toDevice?.close());
		} catch {}
		try {
			await nd(t?.disconnect());
		} catch {}
	}
	async disconnect() {
		this.closing = !0, await this.cleanup(this.device, this.transport), this.closing = !1, this.onStatus("nicht verbunden", !1);
	}
}, od = (e) => S("i", { class: "fas " + e + " me-1" }), sd = (e, t, n, r, i = !1, a = "") => S("button", {
	type: "button",
	class: "btn btn-sm btn-" + n + " me-2 mt-2",
	onclick: r,
	disabled: i ? "" : null,
	title: a || null
}, od(t), e);
function cd(e) {
	let { connected: t, busy: n } = e, r = S("input", {
		type: "text",
		class: "form-control form-control-sm",
		placeholder: "Adresse im WLAN",
		value: e.host ?? "",
		"aria-label": "Adresse des Geräts im WLAN",
		inputmode: "url"
	});
	r.addEventListener("input", () => e.onHost?.(r.value)), r.addEventListener("keydown", (t) => t.key === "Enter" && e.connect("wlan"));
	let i = (t, n) => t in navigator ? () => e.connect(n) : () => e.onError?.((n === "ble" ? "Bluetooth" : "USB") + " geht nur in Chrome oder Edge am Computer. Alternativ per WLAN verbinden."), a = t ? e.status + (e.version ? " · ThinkKira " + e.version : "") : e.status === "getrennt" ? "nicht verbunden" : e.status, o = (t || e.panelOffline) && e.panel?.filter(Boolean).length ? e.panel.filter(Boolean) : null, s = e.panelOpen !== !1, c = e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	];
	return S("div", { class: "card card-body mb-3 tk-devbar" }, S("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, S("span", { class: "fw-bold me-1" }, od("fa-microchip"), "Gerät:"), ...t || n ? [] : [
		c.includes("serial") ? S("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("serial", "serial")
		}, od("fa-plug"), "USB") : null,
		c.includes("ble") ? S("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("bluetooth", "ble")
		}, od("fa-broadcast-tower"), "Bluetooth") : null,
		c.includes("wlan") ? S("div", { class: "input-group input-group-sm w-auto" }, r, S("button", {
			type: "button",
			class: "btn btn-primary",
			onclick: () => e.connect("wlan")
		}, od("fa-wifi"), "WLAN")) : null
	], t || n ? S("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => e.disconnect()
	}, od("fa-times"), "Trennen") : null, S("span", { class: "badge " + (t ? "text-bg-success" : "text-bg-secondary") }, a)), o ? S("div", { class: "border-top mt-2 pt-1" }, S("button", {
		type: "button",
		class: "btn btn-link btn-sm p-0 text-decoration-none fw-bold d-flex align-items-center gap-1",
		style: "color:inherit",
		"aria-expanded": s ? "true" : "false",
		onclick: () => e.onPanel?.(!s)
	}, od("fa-exchange-alt"), e.panelTitle ?? "Mit dem Gerät", S("i", { class: "fas " + (s ? "fa-chevron-up" : "fa-chevron-down") + " small text-muted ms-1" })), s ? S("div", { class: "d-flex flex-wrap align-items-center" }, ...o) : null) : null, !t && e.hint ? S("div", { class: "form-text" }, e.hint) : null);
}
var ld, ud;
function dd(e, t = !1) {
	ld && ld.isConnected || (ld = S("div", {
		class: "position-fixed bottom-0 end-0 p-3 tk-toast",
		style: "z-index:2000;max-width:min(32rem,100vw)",
		role: "status",
		"aria-live": "polite"
	}), document.body.append(ld));
	let n = S("button", {
		type: "button",
		class: "btn-close ms-2",
		"aria-label": "Schließen",
		onclick: () => ld.replaceChildren()
	});
	ld.replaceChildren(S("div", { class: "alert shadow py-2 mb-0 d-flex align-items-start " + (t ? "alert-danger" : "alert-success") }, S("div", { class: "flex-grow-1" }, e), n)), clearTimeout(ud), ud = setTimeout(() => ld.replaceChildren(), t ? 15e3 : 6e3);
}
// src/mapgen.js
var fd = .01, pd = .015, md = 1e-5, hd = 1, gd = 2, _d = 3, vd = 4, yd = 5, bd = 6, xd = 7, Sd = 8, Cd = 20, wd = 21, Td = 22, Ed = 23, Dd = 24, Od = {
	motorway: [hd, 1],
	trunk: [hd, 1],
	primary: [hd, 1],
	secondary: [hd, 1],
	motorway_link: [hd, 1],
	trunk_link: [hd, 1],
	primary_link: [hd, 1],
	tertiary: [gd, 1],
	secondary_link: [gd, 1],
	tertiary_link: [gd, 1],
	unclassified: [_d, 2],
	residential: [_d, 2],
	living_street: [_d, 2],
	service: [_d, 3],
	track: [vd, 2],
	pedestrian: [yd, 3],
	footway: [yd, 3],
	path: [yd, 3],
	cycleway: [yd, 3],
	bridleway: [yd, 3],
	steps: [yd, 3]
}, kd = {
	city: [Cd, 1],
	town: [wd, 1],
	village: [Td, 1],
	suburb: [Ed, 1],
	hamlet: [Td, 2]
}, Ad = /* @__PURE__ */ new Set([
	hd,
	bd,
	xd,
	Sd,
	Cd,
	wd
]), jd = {
	lat: .8,
	lon: 1.2
}, Md = [
	{
		key: "major",
		label: "Haupt- und Landstraßen",
		types: [hd, gd]
	},
	{
		key: "res",
		label: "Wohn- und Seitenstraßen",
		types: [_d]
	},
	{
		key: "track",
		label: "Feld- und Waldwege",
		types: [vd]
	},
	{
		key: "path",
		label: "Wander-, Fuß- und Radwege",
		types: [yd]
	},
	{
		key: "rail",
		label: "Bahnstrecken",
		types: [bd]
	},
	{
		key: "water",
		label: "Flüsse, Bäche und Seen",
		types: [xd, Sd]
	},
	{
		key: "place",
		label: "Ortsnamen",
		types: [
			Cd,
			wd,
			Td,
			Ed
		]
	},
	{
		key: "poi",
		label: "Bahnhöfe, Apotheken, Kliniken",
		types: [Dd]
	}
], Nd = Md.map((e) => e.key), Pd = {
	major: "motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link",
	res: "unclassified|residential|living_street|service",
	track: "track",
	path: "pedestrian|footway|path|cycleway|bridleway|steps"
}, Fd = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
async function Id([e, t, n, r], i = () => {}, a = Nd) {
	let o = new Set(a), s = `(${e},${t},${n},${r})`, c = Object.keys(Pd).filter((e) => o.has(e)).map((e) => Pd[e]).join("|"), l = [];
	if (c && l.push(`way["highway"~"^(${c})$"]${s};`), o.has("rail") && l.push(`way["railway"~"^(rail|light_rail|subway|tram)$"]${s};`), o.has("water") && l.push(`way["waterway"~"^(river|canal|stream)$"]${s};`, `way["natural"="water"]${s};`), o.has("place") && l.push(`node["place"~"^(city|town|village|suburb|hamlet)$"]${s};`), o.has("poi") && l.push(`node["amenity"~"^(hospital|pharmacy|police|fire_station)$"]${s};`, `node["railway"="station"]${s};`), !l.length) throw Error("Bitte mindestens einen Inhalt auswählen.");
	let u = `[out:json][timeout:180];\n(\n  ${l.join("\n  ")}\n);\nout geom;`, d;
	for (let e = 0; e < 4; e++) {
		let t = Fd[e % Fd.length];
		try {
			i(e ? `OpenStreetMap-Server ausgelastet, neuer Versuch (${e + 1}/4) …` : "Lade OpenStreetMap-Daten …");
			let n = await fetch(t, {
				method: "POST",
				body: new URLSearchParams({ data: u })
			});
			if (!n.ok) throw Error("Server antwortet " + n.status);
			return i("Daten empfangen, baue Karte …"), await n.json();
		} catch (t) {
			d = t, await new Promise((t) => setTimeout(t, 5e3 * (e + 1)));
		}
	}
	throw Error("OpenStreetMap-Daten nicht erreichbar (" + (d?.message ?? d) + "). Bitte später nochmal versuchen.");
}
function Ld(e) {
	let t = e.tags ?? {};
	return e.type === "node" ? kd[t.place] && t.name ? [...kd[t.place], t.name] : t.name && (t.amenity || t.railway === "station") ? [
		Dd,
		3,
		t.name
	] : null : Od[t.highway] ? t.area === "yes" ? null : [...Od[t.highway], null] : t.railway ? [
		bd,
		1,
		null
	] : t.waterway === "river" || t.waterway === "canal" ? [
		xd,
		1,
		null
	] : t.waterway === "stream" ? [
		xd,
		3,
		null
	] : t.natural === "water" ? [
		Sd,
		1,
		null
	] : null;
}
function Rd(e, t, n) {
	if (e.length < 3) return e;
	let r = Math.cos(n * Math.PI / 180), i = e.map(([e, t]) => [t * 111320 * r, e * 110540]), a = Array(e.length).fill(!1);
	a[0] = a[e.length - 1] = !0;
	let o = [[0, e.length - 1]];
	for (; o.length;) {
		let [e, n] = o.pop(), [r, s] = i[e], [c, l] = i[n], u = c - r, d = l - s, f = Math.hypot(u, d) || 1e-9, p = -1, ee = -1;
		for (let t = e + 1; t < n; t++) {
			let e = Math.abs(d * (i[t][0] - r) - u * (i[t][1] - s)) / f;
			e > p && (p = e, ee = t);
		}
		p > t && (a[ee] = !0, o.push([e, ee], [ee, n]));
	}
	return e.filter((e, t) => a[t]);
}
function zd(e, t, n) {
	let r = [e[0]];
	for (let i = 1; i < e.length; i++) {
		let [a, o] = e[i - 1], [s, c] = e[i], l = Math.floor(Math.max(Math.abs(s - a) / t, Math.abs(c - o) / n));
		for (let e = 1; e <= l; e++) r.push([a + (s - a) * e / (l + 1), o + (c - o) * e / (l + 1)]);
		r.push([s, c]);
	}
	return r;
}
var Bd = class {
	constructor([e, t, n, r]) {
		Object.assign(this, {
			s: e,
			w: t,
			n,
			e: r
		}), this.nx = Math.max(1, Math.ceil((r - t) / pd)), this.ny = Math.max(1, Math.ceil((n - e) / fd)), this.tiles = Array.from({ length: this.nx * this.ny }, () => []);
	}
	tileOf(e, t) {
		return [Math.min(this.nx - 1, Math.max(0, Math.floor((t - this.w) / pd))), Math.min(this.ny - 1, Math.max(0, Math.floor((e - this.s) / fd)))];
	}
	put(e, t, n, r, i = null) {
		let a = this.s + t * fd, o = this.w + e * pd, s = r.map(([e, t]) => [Math.round((e - a) / md), Math.round((t - o) / md)]), c = s.map((e, t) => t ? [e[0] - s[t - 1][0], e[1] - s[t - 1][1]] : e);
		if (c.some((e) => e.some((e) => e < -32768 || e > 32767))) return;
		let l = [c[0], ...c.slice(1).filter((e) => e[0] || e[1])];
		if (i === null && l.length < 2) return;
		let u = this.tiles[t * this.nx + e];
		u.push(n, l.length & 255, l.length >> 8);
		for (let [e, t] of l) u.push(e & 255, e >> 8 & 255, t & 255, t >> 8 & 255);
		if (i !== null) {
			let e = new TextEncoder().encode(i);
			e.length > 40 && (e = e.subarray(0, 40)), u.push(e.length, ...e);
		}
	}
	addLine(e, t) {
		if (t.filter(([e, t]) => e >= this.s - .02 && e <= this.n + .02 && t >= this.w - .03 && t <= this.e + .03).length < 2) return;
		t = zd(t, fd / 2, pd / 2);
		let n = [], r = null;
		for (let i = 0; i < t.length; i++) {
			let a = this.tileOf(...t[i]);
			r ? a[0] === r[0] && a[1] === r[1] ? n.push(t[i]) : (n.push(t[i]), this.put(r[0], r[1], e, n), r = a, n = [t[i - 1], t[i]]) : (r = a, n = [t[i]]);
		}
		n.length >= 2 && this.put(r[0], r[1], e, n);
	}
	addPoint(e, t, n, r) {
		t >= this.s && t <= this.n && n >= this.w && n <= this.e && this.put(...this.tileOf(t, n), e, [[t, n]], r);
	}
	build(e) {
		let t = 8 * this.tiles.length, n = 32 + t + this.tiles.reduce((e, t) => e + t.length, 0), r = new Uint8Array(n), i = new DataView(r.buffer);
		r.set([
			84,
			75,
			77,
			49
		], 0), i.setUint16(4, 1, !0), i.setUint16(6, e, !0), [
			this.s,
			this.w,
			this.n,
			this.e
		].forEach((e, t) => i.setInt32(8 + 4 * t, Math.round(e * 1e7), !0)), i.setUint16(24, this.nx, !0), i.setUint16(26, this.ny, !0), i.setUint32(28, 0, !0);
		let a = 32 + t;
		return this.tiles.forEach((e, t) => {
			i.setUint32(32 + 8 * t, a, !0), i.setUint32(32 + 8 * t + 4, e.length, !0), r.set(e, a), a += e.length;
		}), r;
	}
};
function Vd(e, t, n, r, i = null) {
	let a = new Bd(t), o = (t[0] + t[2]) / 2;
	for (let t of e.elements) {
		let e = Ld(t);
		if (!e || e[1] > Math.max(n, 1)) continue;
		let [s, , c] = e;
		if ((n !== 0 || Ad.has(s)) && (!i || i.has(s))) {
			if (t.type === "node") a.addPoint(s, t.lat, t.lon, c);
			else if (t.geometry) {
				let e = t.geometry.filter(Boolean).map((e) => [e.lat, e.lon]);
				e.length >= 2 && a.addLine(s, Rd(e, r, o));
			}
		}
	}
	return a.build(n);
}
async function Hd(e, t, n = 700, r = Nd, i = () => {}) {
	let a = new Set(r), o = new Set(Md.filter((e) => a.has(e.key)).flatMap((e) => e.types)), s = null;
	for (let r of [
		6,
		10,
		15,
		20
	]) if (i(`Baue Karte (Vereinfachung ${r} m) …`), await new Promise((e) => setTimeout(e, 0)), s = {
		bytes: Vd(e, t, 3, r, o),
		level: 3,
		tol: r
	}, s.bytes.length / 1024 <= n) return {
		...s,
		fits: !0
	};
	return {
		...s,
		fits: !1
	};
}
// src/mapupload.js
var Ud = ka, Wd = 287, Gd = 162, Kd = (e) => Math.round(e / 1024), qd = (e) => e.length >= 40 && new TextDecoder().decode(e.subarray(0, 4)) === "TKM1", Jd = class {
	constructor(e, t) {
		this.getDevice = e, this.getMyNode = t, this.waiter = null, this.log = [], this.t0 = 0, this.resume = null;
	}
	mlog(...e) {
		this.log.push(((Date.now() - this.t0) / 1e3).toFixed(1) + " s  " + e.join(" ")), this.log.length > 300 && this.log.splice(1, 1);
	}
	onText(e) {
		let [t, n, r, ...i] = e.split("|");
		return t === "err" ? (this.mlog("Gerät meldet:", n), this.waiter?.reject(Error(n)), !1) : t === "k" && (n === "ready" ? this.waiter?.resolve("ready") : n === "ok" ? this.waiter?.resolve("ok") : n === "a" && this.waiter?.resolve(i.length >= 2 ? {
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
				let e = je(Ud.Mesh.MeshPacketSchema, {
					payloadVariant: {
						case: "decoded",
						value: {
							payload: new TextEncoder().encode(t),
							portnum: Wd
						}
					},
					from: this.getMyNode(),
					to: this.getMyNode(),
					id: Math.floor(Math.random() * 0x7fffffff) + 1,
					wantAck: !1
				});
				await i.write(_t(Ud.Mesh.ToRadioSchema, je(Ud.Mesh.ToRadioSchema, { payloadVariant: {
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
	async upload(e, t = {}) {
		let n = t.label ?? "Karte", r = t.cancelled ?? (() => !1);
		if (!qd(e)) throw Mt("Das ist keine ThinkKira-Kartendatei (.tkm).");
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
			if (r()) throw Mt("Abgebrochen.");
			let n = "";
			for (let t of e.subarray(i, i + Gd)) n += String.fromCharCode(t);
			let a = this.wait(2500, "keine Quittung", (e) => typeof e == "number" && e > i);
			await this.fastSend(["mapd|" + i + "|" + btoa(n)]);
			let c;
			try {
				c = await a;
			} catch (t) {
				if (this.mlog("keine Quittung bei", i, "Versuch", o + 1), t.message !== "keine Quittung") throw t;
				if (++o > 36) throw Mt(`Das Gerät quittiert seit 90 Sekunden nicht mehr (bei ${Kd(i)} von ${Kd(e.length)} KB). Gerät neu starten, neu verbinden und nochmal übertragen – es geht dann an dieser Stelle weiter.`);
				if (o % 3 == 0) {
					let e = await this.query();
					if (this.mlog("Stand im Gerät:", e ? `${e.got}/${e.expected} läuft=${e.up} ${e.diag ?? ""}` : "keine Antwort"), e && !e.up) throw Mt("Das Gerät hat den Kartenempfang abgebrochen. Bitte nochmal übertragen.");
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
		if (!c) {
			let t = await this.query();
			this.mlog("Stand nach Abschluss:", t ? `${t.got}/${t.expected} läuft=${t.up} ${t.diag ?? ""}` : "keine Antwort"), c = !!t && !t.up && t.got === e.length && t.expected === e.length;
		}
		if (this.resume = null, !c) throw Mt("Alle Daten sind übertragen, aber das Gerät hat den Abschluss nicht bestätigt. Meist ist die Karte trotzdem fertig: Gerät trennen, neu verbinden und nachsehen.");
		return this.mlog("fertig"), !0;
	}
}, Yd = "thinkkira-waypoints", Xd = 64, Zd = 19, Qd, W, $d, G = ff(), ef = null, tf = !1, nf = !0, K = {
	status: "nicht verbunden",
	host: localStorage.getItem("tk-wlan-host") ?? "",
	version: null,
	dev: null,
	buf: [],
	uploading: !1
}, q = new ad(rf, (e, t) => {
	K.status = e, K.dev = null, Mp = null, Np = !1, Pp = [], Jf = null, of = null, K.wpImport = !1, t || Cm(), gm(), t && ["get", "wpl"].forEach((e) => q.send(e)), $(), e.startsWith("Verbindung verloren") && Q(e + " Bitte neu verbinden.", !0);
});
function rf(e) {
	Qf = Date.now();
	let t = e.split("|");
	if (t[0] === "m") K.version = t[2];
	else if (t[0] === "p" && t[1] === "end") K.dev = K.buf, K.buf = [], K.wpImport && (K.wpImport = !1, df());
	else if (t[0] === "p") K.buf.push({
		name: t[2],
		lat: t[3] * 1e-7,
		lon: t[4] * 1e-7
	});
	else if (t[0] === "t") return rp(e.slice(2));
	else if (t[0] === "tk") return bp(t);
	else if (t[0] === "P") return xm(t);
	else if (t[0] === "k") {
		Vf.onText(e);
		return;
	} else if (t[0] === "R") return Zp(t);
	else if (t[0] === "err" && t[1]?.startsWith("Karte") && J.up) return void Vf.onText(e);
	else if (t[0] === "err") Np = !1, Pp = [], Q("Gerät meldet: " + t[1], !0);
	else return;
	$();
}
var af = (e, t) => {
	let n = (e ?? "0").split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if ((n[e] || 0) !== r[e]) return (n[e] || 0) > r[e];
	return !0;
}, of = null;
function sf(e, t, n = !1) {
	if (!of?.wait.has(e)) return Q(t, n);
	if (of.wait.delete(e), of.out.push(t), of.bad ||= n, of.wait.size) return;
	let r = of;
	of = null, Q(r.out.join(" "), r.bad), $();
}
function cf(e) {
	let t = of = e.length ? {
		wait: new Set(e),
		out: [],
		bad: !1
	} : null;
	setTimeout(() => {
		of === t && (of = null, Q([...t.out, "Das Gerät hat nicht auf alles geantwortet. Bitte nochmal versuchen."].join(" "), !0), $());
	}, 3e4);
}
var lf = (e, t) => e.name === t.name && Math.abs(e.lat - t.lat) < 2e-6 && Math.abs(e.lon - t.lon) < 2e-6;
async function uf() {
	if (!K.dev) return sf("wp", "Das Gerät hat seine Wegpunkte noch nicht geschickt. Bitte kurz warten.", !0);
	let e = G.filter((e) => !K.dev.some((t) => lf(t, e)));
	if (!e.length) return sf("wp", G.length ? "Alle Wegpunkte sind schon auf dem Gerät." : "Keine Wegpunkte zum Hochladen.");
	let t = Xd - K.dev.length;
	if (e.length > t) return sf("wp", `Auf dem Gerät ist nur Platz für ${t} weitere Wegpunkte (höchstens ${Xd}). Bitte auf dem Gerät welche löschen oder weniger auswählen.`, !0);
	let n = af(K.version, "0.5.1");
	K.uploading = !0, $();
	for (let t of e) q.send(`${n ? "wpq" : "wpa"}|${hf(t.name)}|${Math.round(t.lat * 1e7)}|${Math.round(t.lon * 1e7)}`), await new Promise((e) => setTimeout(e, n ? 150 : 600));
	K.dev = null, q.send("wpl"), K.uploading = !1, sf("wp", `${e.length} Wegpunkt${e.length === 1 ? "" : "e"} aufs Gerät geladen.`), $();
}
function df() {
	if (!K.dev) return sf("wp", "Das Gerät hat seine Wegpunkte noch nicht geschickt. Bitte kurz warten.", !0);
	let e = K.dev.filter((e) => !G.some((t) => lf(e, t)));
	e.forEach((e) => G.push({
		id: mf(),
		...e
	})), pf(), Sf(), e.length && wf(), sf("wp", e.length ? `${e.length} Wegpunkt${e.length === 1 ? "" : "e"} vom Gerät übernommen.` : "Keine neuen Wegpunkte auf dem Gerät."), $();
}
function ff() {
	try {
		let e = JSON.parse(localStorage.getItem(Yd) ?? "[]");
		return Array.isArray(e) ? e.filter((e) => isFinite(e.lat) && isFinite(e.lon)) : [];
	} catch {
		return [];
	}
}
function pf() {
	localStorage.setItem(Yd, JSON.stringify(G));
}
var mf = () => Math.random().toString(36).slice(2, 10), hf = (e) => String(e ?? "").replace(/[|\n\r]/g, " ").trim().slice(0, Zd) || "WP";
function gf() {
	for (let e = 1;; e++) if (!G.some((t) => t.name === "WP " + e)) return "WP " + e;
}
function _f(e) {
	let t = (e) => String(e).replace(/[<>&"]/g, (e) => ({
		"<": "&lt;",
		">": "&gt;",
		"&": "&amp;",
		"\"": "&quot;"
	})[e]);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ThinkKira" xmlns="http://www.topografix.com/GPX/1/1">\n${e.map((e) => `  <wpt lat="${e.lat.toFixed(7)}" lon="${e.lon.toFixed(7)}"><name>${t(e.name)}</name></wpt>`).join("\n")}\n</gpx>\n`;
}
function vf(e) {
	let t = new DOMParser().parseFromString(e, "application/xml");
	if (t.querySelector("parsererror")) throw Error("Die Datei ist keine gültige GPX-Datei.");
	return [...t.querySelectorAll("wpt")].map((e) => ({
		id: mf(),
		lat: parseFloat(e.getAttribute("lat")),
		lon: parseFloat(e.getAttribute("lon")),
		name: hf(e.querySelector("name")?.textContent)
	})).filter((e) => isFinite(e.lat) && isFinite(e.lon) && Math.abs(e.lat) <= 90 && Math.abs(e.lon) <= 180);
}
function yf() {
	if (!G.length) return Q("Es sind noch keine Wegpunkte gesetzt.", !0);
	let e = S("a", {
		href: URL.createObjectURL(new Blob([_f(G)], { type: "application/gpx+xml" })),
		download: "thinkkira-wegpunkte.gpx"
	});
	document.body.append(e), e.click(), e.remove(), setTimeout(() => URL.revokeObjectURL(e.href), 5e3);
}
function bf() {
	let e = S("input", {
		type: "file",
		accept: ".gpx,application/gpx+xml,application/xml"
	});
	e.addEventListener("change", async () => {
		let t = e.files[0];
		if (t) try {
			let e = await t.text(), n = vf(e), r = tp(e);
			if (r.length >= 2 && np(r, t.name.replace(/\.gpx$/i, "")), !n.length) return r.length >= 2 ? Q(`Track mit ${r.length} Punkten geladen.`) : Q("In der Datei sind keine Wegpunkte und kein Track.", !0);
			let i = n.filter((e) => !G.some((t) => lf(t, e)));
			G.push(...i), pf(), Sf(), wf(), $(), Q(`${i.length} Wegpunkt${i.length === 1 ? "" : "e"} aus der Datei geladen.` + (r.length >= 2 ? ` Dazu ein Track mit ${r.length} Punkten.` : ""));
		} catch (e) {
			Q(e.message, !0);
		}
	}), e.click();
}
function xf(e) {
	let t = e.id === ef ? "#dc3545" : "#0d6efd";
	return m.default.divIcon({
		className: "",
		html: `<i class="fas fa-map-marker-alt" style="font-size:28px;color:${t};text-shadow:0 0 2px #fff"></i>`,
		iconSize: [22, 28],
		iconAnchor: [11, 28],
		tooltipAnchor: [0, -26]
	});
}
function Sf() {
	if ($d.clearLayers(), !tf) for (let e of G) {
		let t = m.default.marker([e.lat, e.lon], {
			icon: xf(e),
			draggable: !0,
			title: e.name
		});
		t.bindTooltip(e.name, {
			permanent: !0,
			direction: "top",
			className: "small"
		}), t.on("click", () => Cf(e.id)), t.on("dragend", () => {
			let n = t.getLatLng();
			e.lat = +n.lat.toFixed(7), e.lon = +n.lng.toFixed(7), pf(), $();
		}), $d.addLayer(t);
	}
}
function Cf(e, t = !1) {
	ef = e, Sf(), $();
	let n = G.find((t) => t.id === e);
	t && n && W.setView([n.lat, n.lon], Math.max(W.getZoom(), 14)), Qd.querySelector(`[data-wp="${e}"]`)?.scrollIntoView({ block: "nearest" });
}
function wf() {
	G.length === 1 ? W.setView([G[0].lat, G[0].lon], 14) : G.length && W.fitBounds(m.default.latLngBounds(G.map((e) => [e.lat, e.lon])), {
		padding: [30, 30],
		maxZoom: 15
	});
}
async function Tf(e) {
	if (e = e.trim(), e) try {
		let [t] = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=de&q=" + encodeURIComponent(e))).json();
		if (!t) return Q("Ort nicht gefunden.", !0);
		W.setView([+t.lat, +t.lon], 14);
	} catch {
		Q("Die Ortssuche ist gerade nicht erreichbar.", !0);
	}
}
var J = {
	area: null,
	rect: null,
	m1: null,
	m2: null,
	edges: null,
	corners: [],
	busy: !1,
	status: "",
	result: null,
	data: null,
	dataBox: null,
	dataCats: [],
	cats: Ef()
};
function Ef() {
	try {
		let e = JSON.parse(localStorage.getItem("tk-map-cats") || "null");
		if (Array.isArray(e) && e.length) return e.filter((e) => Nd.includes(e));
	} catch {}
	return [...Nd];
}
var Df = (e, t) => !!e && !!t && e.every((e, n) => e === t[n]);
async function Of(e, t) {
	J.cats = t ? [.../* @__PURE__ */ new Set([...J.cats, e])] : J.cats.filter((t) => t !== e), localStorage.setItem("tk-map-cats", JSON.stringify(J.cats));
	let n = J.area?.box;
	J.data && Df(n, J.dataBox) && J.cats.every((e) => J.dataCats.includes(e)) && J.cats.length ? (J.busy = !0, $(), J.result = {
		...J.result,
		...await Hd(J.data, n, 700, J.cats, () => {})
	}, J.busy = !1) : J.result &&= {
		...J.result,
		stale: !0
	}, $();
}
var kf = (e) => [(e[2] - e[0]) * 111.1, (e[3] - e[1]) * 111.3 * Math.cos((e[0] + e[2]) / 2 * Math.PI / 180)], Af = (e) => e[2] - e[0] > jd.lat + .001 || e[3] - e[1] > jd.lon + .001, jf = (e) => m.default.divIcon({
	className: "",
	html: `<div style="width:26px;height:26px;border-radius:50%;background:#198754;color:#fff;font-weight:bold;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 0 3px #000;cursor:move">${e}</div>`,
	iconSize: [26, 26],
	iconAnchor: [13, 13]
});
function Mf() {
	let [e, t] = J.corners;
	if (!e || (J.m1 || (J.m1 = m.default.marker(e, {
		icon: jf(1),
		draggable: !0,
		title: "Ecke 1 – ziehen zum Verschieben"
	}).addTo(W), J.m1.on("drag", () => Ff(0)), J.m1.on("dragend", () => Lf())), J.m1.setLatLng(e), !t)) return;
	J.m2 || (J.m2 = m.default.marker(t, {
		icon: jf(2),
		draggable: !0,
		title: "Ecke 2 – ziehen zum Verschieben"
	}).addTo(W), J.m2.on("drag", () => Ff(1)), J.m2.on("dragend", () => Lf())), J.m2.setLatLng(t);
	let n = Pf(), r = {
		color: Af(n) ? "#dc3545" : "#198754",
		weight: 3,
		fillOpacity: .08,
		interactive: !1
	};
	J.rect ? J.rect.setBounds([[n[0], n[1]], [n[2], n[3]]]).setStyle(r) : J.rect = m.default.rectangle([[n[0], n[1]], [n[2], n[3]]], r).addTo(W);
	let i = {
		n: [n[2], (n[1] + n[3]) / 2],
		s: [n[0], (n[1] + n[3]) / 2],
		w: [(n[0] + n[2]) / 2, n[1]],
		e: [(n[0] + n[2]) / 2, n[3]]
	};
	if (J.edges) for (let e of Object.keys(i)) J.edges[e].setLatLng(i[e]);
	else {
		J.edges = {};
		for (let e of Object.keys(i)) {
			let t = e === "n" || e === "s", n = m.default.marker(i[e], {
				icon: m.default.divIcon({
					className: "",
					html: `<div style="width:${t ? 30 : 12}px;height:${t ? 12 : 30}px;border-radius:4px;background:#fff;border:2px solid #198754;box-shadow:0 0 3px #000;cursor:${t ? "ns" : "ew"}-resize"></div>`,
					iconSize: t ? [30, 12] : [12, 30],
					iconAnchor: t ? [15, 6] : [6, 15]
				}),
				draggable: !0,
				title: "Grenze verschieben"
			}).addTo(W);
			n.on("drag", () => Nf(e)), n.on("dragend", () => Lf()), J.edges[e] = n;
		}
	}
}
function Nf(e) {
	let t = J.edges[e].getLatLng(), [n, r, i, a] = Pf(), o = .005, s = (e, t, n) => {
		for (let r of J.corners) e && r.lat === t && (r.lat = n), !e && r.lng === t && (r.lng = n);
	};
	e === "n" && s(!0, i, Math.min(n + jd.lat, Math.max(n + o, t.lat))), e === "s" && s(!0, n, Math.max(i - jd.lat, Math.min(i - o, t.lat))), e === "e" && s(!1, a, Math.min(r + jd.lon, Math.max(r + o, t.lng))), e === "w" && s(!1, r, Math.max(a - jd.lon, Math.min(a - o, t.lng))), J.corners = J.corners.map((e) => m.default.latLng(e.lat, e.lng)), J.result = null, Mf();
	let c = Qd.querySelector(".tk-area-info");
	c && (c.textContent = zf(Pf()));
}
var Pf = () => {
	let [e, t] = J.corners;
	return [
		Math.min(e.lat, t.lat),
		Math.min(e.lng, t.lng),
		Math.max(e.lat, t.lat),
		Math.max(e.lng, t.lng)
	];
};
function Ff(e) {
	let t = e ? J.m2 : J.m1, n = t.getLatLng(), r = J.corners[1 - e];
	if (r) {
		let e = Math.max(r.lat - jd.lat, Math.min(r.lat + jd.lat, n.lat)), i = Math.max(r.lng - jd.lon, Math.min(r.lng + jd.lon, n.lng));
		(e !== n.lat || i !== n.lng) && (n = m.default.latLng(e, i), t.setLatLng(n));
	}
	J.corners[e] = n, J.result = null, Mf();
	let i = Qd.querySelector(".tk-area-info");
	i && J.corners[1] && (i.textContent = zf(Pf()));
}
function If() {
	J.m1?.remove(), J.m2?.remove(), J.rect?.remove(), Object.values(J.edges ?? {}).forEach((e) => e.remove()), J.m1 = J.m2 = J.rect = J.edges = null, J.corners = [], J.area = null, J.result = null;
}
function Lf(e) {
	e && (If(), J.corners = [m.default.latLng(e[0], e[1]), m.default.latLng(e[2], e[3])]), J.corners.length === 2 && (J.area = { box: Pf().map((e) => +e.toFixed(4)) }, Mf()), J.result = null, $();
}
function Rf(e) {
	if (!J.area?.pick) return !1;
	if (!J.corners.length) return J.corners = [e], Mf(), Q("Ecke 1 ist gesetzt. Jetzt die gegenüberliegende Ecke 2 anklicken."), !0;
	let t = e, n = J.corners[0];
	return t = m.default.latLng(Math.max(n.lat - jd.lat, Math.min(n.lat + jd.lat, t.lat)), Math.max(n.lng - jd.lon, Math.min(n.lng + jd.lon, t.lng))), J.corners[1] = t, t.lat !== e.lat || t.lng !== e.lng ? Q("Das Gebiet wurde auf die erlaubte Größe begrenzt.") : Q("Ecke 2 ist gesetzt. Die Ecken lassen sich noch verschieben."), Lf(), !0;
}
var zf = (e) => {
	let [t, n] = kf(e);
	return `Gebiet: ${n.toFixed(0)} × ${t.toFixed(0)} km` + (Af(e) ? " – zu groß, höchstens etwa 80 × 90 km. Ecken oder Seiten zusammenschieben." : ". Ecken (1, 2) und Seiten lassen sich verschieben, bis die Höchstgröße erreicht ist.");
};
async function Bf() {
	let e = J.area?.box;
	if (!e) return;
	if (Af(e)) return Q("Das Gebiet ist zu groß. Bitte höchstens etwa 80 × 90 km wählen.", !0);
	let [t, n] = kf(e);
	if (t * n > 1600 && J.cats.some((e) => e === "res" || e === "track" || e === "path")) return Q(`Mit Wohnstraßen, Feld- oder Wanderwegen passt höchstens etwa 15 × 15 km (gewählt: ${n.toFixed(0)} × ${t.toFixed(0)} km). Gebiet verkleinern oder diese Haken entfernen.`, !0);
	J.busy = !0, J.result = null;
	let r = (e) => {
		J.status = e, $();
	};
	try {
		let t = await Id(e, r, J.cats);
		J.data = t, J.dataBox = [...e], J.dataCats = [...J.cats];
		let n = await Hd(t, e, 700, J.cats, r), i = {
			city: 0,
			town: 1,
			village: 2
		}, a = t.elements.filter((t) => t.type === "node" && i[t.tags?.place] !== void 0 && t.tags.name && t.lat >= e[0] && t.lat <= e[2] && t.lon >= e[1] && t.lon <= e[3]).sort((e, t) => i[e.tags.place] - i[t.tags.place] || (+t.tags.population || 0) - (+e.tags.population || 0))[0], o = (a?.tags.name ?? "gebiet").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
		J.result = {
			...n,
			name: `karte-${o || "gebiet"}.tkm`,
			place: a?.tags.name
		}, J.status = "";
	} catch (e) {
		J.status = "", Q(e.message ?? String(e), !0);
	}
	J.busy = !1, $();
}
var Vf = new Jd(() => q.device, () => q.myNode);
async function Hf() {
	let e = J.result;
	if (e && e.fits && !e.stale && q.connected) {
		if (!af(K.version, "0.4.1")) return Q("Für Karten bitte zuerst im Loader die neueste ThinkKira installieren.", !0);
		if (confirm(`Karte „${e.place ?? e.name}“ (${Math.round(e.bytes.length / 1024)} KB) aufs Gerät laden? Eine vorhandene Offline-Karte wird ersetzt. Dauert per USB einige Minuten.`)) {
			J.up = {
				sent: 0,
				total: e.bytes.length,
				cancel: !1
			}, $();
			try {
				await Vf.upload(e.bytes, {
					label: e.name,
					cancelled: () => J.up?.cancel,
					onProgress: (e) => {
						J.up.sent = e, $();
					}
				}), Q(`Karte aufs Gerät geladen (${Math.round(e.bytes.length / 1024)} KB). Am Gerät: Seite „Karte“.`);
			} catch (e) {
				Q("Karte: " + (e.message ?? e), !0);
			} finally {
				J.up = null, $();
			}
		}
	}
}
function Uf() {
	let e = J.result, t = S("a", {
		href: URL.createObjectURL(new Blob([e.bytes], { type: "application/octet-stream" })),
		download: e.name
	});
	document.body.append(t), t.click(), t.remove(), setTimeout(() => URL.revokeObjectURL(t.href), 5e3);
}
function Wf() {
	let e = J.area?.box, t = !!J.area?.pick, n = (e) => Math.round(e.bytes.length / 1024), r = S("div", { class: "mt-2" }, S("div", { class: "small fw-semibold mb-1" }, "Inhalt der Karte"), ...Md.map((e) => S("div", { class: "form-check form-check-sm small mb-0" }, S("input", {
		class: "form-check-input",
		type: "checkbox",
		id: "tk-cat-" + e.key,
		checked: J.cats.includes(e.key) ? "" : null,
		disabled: J.busy ? "" : null,
		onchange: (t) => Of(e.key, t.target.checked)
	}), S("label", {
		class: "form-check-label",
		for: "tk-cat-" + e.key
	}, e.label))), S("div", { class: "form-text" }, "Mit allen Wegen passen etwa 15 × 15 km auf das Gerät, in Städten weniger. Weniger Haken = größeres Gebiet möglich.")), i = e ? S("div", { class: "small tk-area-info " + (Af(e) ? "text-danger" : "text-muted") }, zf(e)) : t ? S("div", { class: "small text-warning-emphasis" }, J.corners.length ? "Ecke 1 ist gesetzt (grüne 1). Jetzt Ecke 2 anklicken." : "Erste Ecke auf der Karte anklicken.") : null;
	return om("offline", "fa-map", "Eigene Offline-Karte erstellen", null, S("div", { class: "form-text" }, "Gebiet wählen, Karte bauen lassen (höchstens 700 KB), dann direkt aufs Gerät laden oder als Datei speichern."), S("div", {}, sm(t ? "Abbrechen" : e ? "Neu wählen" : "Gebiet auf der Karte wählen", t ? "fa-times" : "fa-vector-square", t ? "warning" : "outline-primary", () => {
		If(), t || (J.area = { pick: [] }, Q("Erste Ecke des Gebiets auf der Karte anklicken.")), $();
	}, J.busy), sm("Sichtbaren Ausschnitt nehmen", "fa-crop", "outline-primary", () => {
		let e = W.getBounds(), t = e.getCenter(), n = Math.min(jd.lat, e.getNorth() - e.getSouth()) / 2, r = Math.min(jd.lon, e.getEast() - e.getWest()) / 2;
		Lf([
			t.lat - n,
			t.lng - r,
			t.lat + n,
			t.lng + r
		]), (n * 2 >= jd.lat || r * 2 >= jd.lon) && Q("Der Ausschnitt war zu groß und wurde auf die Höchstgröße verkleinert. Ecken und Seiten lassen sich verschieben.");
	}, J.busy)), i, r, e ? sm("Gebiet entfernen", "fa-eraser", "outline-secondary", () => (If(), $()), J.busy) : null, e ? sm(J.busy ? "Wird gebaut …" : "Karte bauen", "fa-cogs", "primary", Bf, J.busy || Af(e)) : null, J.status ? S("div", { class: "small mt-2" }, S("i", { class: "fas fa-spinner fa-spin me-1" }), J.status) : null, J.result ? S("div", { class: "mt-2" }, S("div", { class: "small " + (J.result.fits && !J.result.stale ? "" : "text-danger") }, J.result.stale ? "Inhalt geändert – bitte „Karte bauen“ drücken." : J.result.fits ? `Fertig: ${J.result.place ? J.result.place + ", " : ""}${n(J.result)} KB von höchstens 700 KB` + (J.result.tol > 6 ? ` (Linien um ${J.result.tol} m vereinfacht)` : "") + "." : `Zu groß: ${n(J.result)} KB, höchstens 700 KB passen. Gebiet verkleinern oder Haken entfernen.`), !J.result.fits || J.result.stale ? null : J.up ? S("div", {}, S("div", { class: "small mt-2" }, `Übertrage … ${Math.round(J.up.sent / 1024)} von ${Math.round(J.up.total / 1024)} KB`), S("div", {
		class: "progress my-1",
		role: "progressbar",
		"aria-label": "Fortschritt"
	}, S("div", {
		class: "progress-bar",
		style: `width:${Math.round(100 * J.up.sent / J.up.total)}%`
	})), sm("Abbrechen", "fa-times", "outline-danger", () => J.up.cancel = !0)) : q.connected ? sm("Aufs Gerät laden", "fa-upload", "primary", Hf) : S("div", { class: "form-text" }, "Zum Aufs-Gerät-Laden oben das Gerät verbinden."), J.up || !J.result.fits || J.result.stale ? null : sm("Als Datei speichern (.tkm)", "fa-save", "outline-secondary", Uf)) : null, S("div", { class: "form-text" }, "Kartendaten © OpenStreetMap-Mitwirkende (ODbL)."));
}
var Gf = "thinkkira-track", Y = ep(), Kf, qf, Jf = null, Yf = 0, Xf, Zf = 0, Qf = 0;
function $f() {
	clearTimeout(Xf), Xf = setTimeout(() => {
		if (Jf === null) return;
		if (Jf === "" && Zf++ < 1) return q.send("trk"), $f();
		let e = Jf.length;
		Jf = null;
		let t = Date.now() - Qf < 2e4;
		sf("tr", e ? `Der Track kam nur teilweise an (${e} Zeichen). Bitte nochmal holen.` : t ? "Das Gerät antwortet, schickt aber keinen Track. Bitte Gerät neu starten und nochmal versuchen." : "Vom Gerät kommt gerade gar keine Antwort. Bitte trennen, neu verbinden und nochmal versuchen.", !0), $();
	}, 1e4);
}
function ep() {
	try {
		let e = JSON.parse(localStorage.getItem(Gf) ?? "null");
		return e && Array.isArray(e.pts) && e.pts.length >= 2 ? e : null;
	} catch {
		return null;
	}
}
function tp(e) {
	return [...new DOMParser().parseFromString(e, "application/xml").querySelectorAll("trkpt, rtept")].map((e) => {
		let t = Date.parse(e.querySelector("time")?.textContent ?? "");
		return [
			parseFloat(e.getAttribute("lat")),
			parseFloat(e.getAttribute("lon")),
			isFinite(t) ? Math.round(t / 1e3) : 0
		];
	}).filter(([e, t]) => isFinite(e) && isFinite(t) && Math.abs(e) <= 90 && Math.abs(t) <= 180 && (e || t));
}
function np(e, t = "ThinkKira Track") {
	Y = {
		name: t,
		pts: e
	}, Yf = 0;
	try {
		localStorage.setItem(Gf, JSON.stringify(Y));
	} catch {
		Q("Der Track ist zu groß, um ihn im Browser zu behalten. Er wird nur bis zum Neuladen angezeigt.", !0);
	}
	mp(!0), $();
}
function rp(e) {
	if (e === "cleared") return sf("trc", "Track im Gerät gelöscht.");
	if (Jf === null) return;
	if (!e.startsWith("end|")) {
		Jf = (Jf ?? "") + e, $f();
		return;
	}
	clearTimeout(Xf);
	let t = (Jf ?? "").split("\n").filter(Boolean).map((e) => e.split(",").map(Number)).filter((e) => e.length >= 2 && (e[0] || e[1])).map(([e, t, n]) => [
		e * 1e-7,
		t * 1e-7,
		n || 0
	]);
	if (Jf = null, t.length < 2) return sf("tr", t.length ? "Im Track ist erst ein Punkt." : "Kein Track im Gerät.", !of), $();
	np(t, "ThinkKira Track " + (/* @__PURE__ */ new Date((t[0][2] || Date.now() / 1e3) * 1e3)).toLocaleDateString("de-DE")), sf("tr", `${t.length} Track-Punkte vom Gerät geholt.`);
}
var ip = (e, t) => {
	let n = Math.PI / 180, r = (t[0] - e[0]) * n, i = (t[1] - e[1]) * n, a = Math.sin(r / 2) ** 2 + Math.cos(e[0] * n) * Math.cos(t[0] * n) * Math.sin(i / 2) ** 2;
	return 12742e3 * Math.asin(Math.sqrt(a));
}, ap = (e) => e.reduce((t, n, r) => (t.push(r ? t[r - 1] + ip(e[r - 1], n) : 0), t), []), op = (e) => e < 1e3 ? Math.round(e) + " m" : (e / 1e3).toFixed(e < 1e4 ? 2 : 1).replace(".", ",") + " km", sp = (e) => e >= 3600 ? `${Math.floor(e / 3600)} h ${String(Math.floor(e % 3600 / 60)).padStart(2, "0")} min` : `${Math.max(0, Math.round(e / 60))} min`, cp = (e) => e ? (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString("de-DE", {
	day: "2-digit",
	month: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
}) : "ohne Zeit", lp = (e, t) => m.default.divIcon({
	className: "",
	html: `<div style="padding:1px 6px;border-radius:10px;background:${t};color:#fff;font-weight:bold;font-size:12px;border:2px solid #fff;box-shadow:0 0 3px #000;white-space:nowrap">${e}</div>`,
	iconSize: null,
	iconAnchor: [10, 10]
});
function up(e, t = Y.cum, n = Y.pts) {
	let r = Math.max(0, e - 2), i = Math.min(n.length - 1, e + 2), a = n[i][2] - n[r][2];
	return n[r][2] && n[i][2] && a > 0 ? (t[i] - t[r]) / a * 3.6 : null;
}
var dp = (e) => e.toFixed(1).replace(".", ",") + " km/h";
function fp(e, t) {
	let n = 0, r = 0, i = 0;
	for (let i = 1; i < e.length; i++) {
		let a = e[i][2] - e[i - 1][2], o = t[i] - t[i - 1];
		!e[i][2] || !e[i - 1][2] || a <= 0 || a <= 300 && o / a * 3.6 >= 1 && (n += a, r += o);
	}
	for (let n = 0; n < e.length; n++) i = Math.max(i, up(n, t, e) ?? 0);
	return {
		moving: n,
		avg: n ? r / n * 3.6 : 0,
		vmax: i
	};
}
function pp(e) {
	let t = Y.pts[e], n = Y.cum, r = Y.pts[0][2], i = up(e), a = e ? Y.pts[e - 1] : null, o = a ? `<br>vom vorigen Punkt: ${op(n[e] - n[e - 1])}${t[2] && a[2] && t[2] > a[2] ? ` in ${t[2] - a[2]} s` : ""}` : "";
	return `Punkt ${e + 1} von ${Y.pts.length}<br>${cp(t[2])}${t[2] && r ? " · nach " + sp(t[2] - r) : ""}<br>${op(n[e])} ab Start${i === null ? "" : `<br>Tempo hier ca. ${dp(i)} (geschätzt)`}${o}`;
}
function mp(e = !1) {
	if (Kf?.remove(), Kf = null, qf = null, !Y || !W) return;
	Y.cum = ap(Y.pts);
	let t = Y.pts.map((e) => [e[0], e[1]]);
	Kf = m.default.layerGroup().addTo(W), m.default.polyline(t, {
		color: "#fff",
		weight: 8,
		opacity: .8,
		interactive: !1
	}).addTo(Kf);
	let n = m.default.polyline(t, {
		color: "#6f42c1",
		weight: 4,
		bubblingMouseEvents: !1
	}).addTo(Kf);
	Y.pts.length <= 3e3 && t.forEach((e, t) => m.default.circleMarker(e, {
		radius: 3,
		color: "#6f42c1",
		weight: 1,
		fillColor: "#fff",
		fillOpacity: 1,
		bubblingMouseEvents: !1
	}).bindTooltip(() => pp(t)).on("click", () => hp(t)).addTo(Kf)), n.on("mousemove", (e) => {
		let t = 0, r = 1e400;
		Y.pts.forEach((n, i) => {
			let a = (n[0] - e.latlng.lat) ** 2 + (n[1] - e.latlng.lng) ** 2;
			a < r && (r = a, t = i);
		}), n.bindTooltip(pp(t), { sticky: !0 }).openTooltip(e.latlng);
	}), m.default.marker(t[0], {
		icon: lp("Start", "#198754"),
		interactive: !1
	}).addTo(Kf), m.default.marker(t[t.length - 1], {
		icon: lp("Ende", "#dc3545"),
		interactive: !1
	}).addTo(Kf), qf = m.default.circleMarker(t[Yf] ?? t[0], {
		radius: 8,
		color: "#fd7e14",
		weight: 3,
		fillColor: "#fff",
		fillOpacity: 1,
		interactive: !1
	}), Yf && qf.addTo(Kf), e && W.fitBounds(n.getBounds(), {
		padding: [30, 30],
		maxZoom: 17
	});
}
function hp(e, t = !1) {
	if (Yf = e, !qf) return;
	qf.setLatLng([Y.pts[e][0], Y.pts[e][1]]), Kf.hasLayer(qf) || qf.addTo(Kf), t && W.panTo(qf.getLatLng(), { animate: !1 });
	let n = Qd.querySelector(".tk-trk-pos");
	n && (n.innerHTML = pp(e));
	let r = Qd.querySelector(".tk-trk-slider");
	r && +r.value !== e && (r.value = String(e));
}
function gp() {
	let e = Y.pts.map(([e, t, n]) => `    <trkpt lat="${e.toFixed(7)}" lon="${t.toFixed(7)}">${n ? `<time>${(/* @__PURE__ */ new Date(n * 1e3)).toISOString()}</time>` : ""}</trkpt>`).join("\n"), t = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ThinkKira" xmlns="http://www.topografix.com/GPX/1/1">\n<trk><name>${((e) => String(e).replace(/[<>&]/g, (e) => ({
		"<": "&lt;",
		">": "&gt;",
		"&": "&amp;"
	})[e]))(Y.name)}</name><trkseg>\n${e}\n</trkseg></trk>\n</gpx>\n`, n = S("a", {
		href: URL.createObjectURL(new Blob([t], { type: "application/gpx+xml" })),
		download: "thinkkira-track.gpx"
	});
	document.body.append(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(n.href), 5e3);
}
var _p = null, vp = [], yp = null;
function bp(e) {
	if (e[1] !== "end") return void vp.push({
		id: +e[1],
		start: +e[2],
		points: +e[3],
		running: e[4] === "1"
	});
	_p = vp.reverse(), vp = [], _p.some((e) => e.id === yp) || (yp = _p[0]?.id ?? null), $();
}
var xp = () => q.connected && af(K.version, "0.8.3");
function Sp() {
	xp() && (vp = [], q.send("tls"));
}
var Cp = (e) => (e.start ? (/* @__PURE__ */ new Date(e.start * 1e3)).toLocaleString("de-DE", {
	timeZone: "UTC",
	day: "2-digit",
	month: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
}) : "Track " + e.id) + ` · ${e.points} Punkte` + (e.running ? " · läuft" : "");
function wp() {
	if (!xp()) return null;
	if (!_p) return S("div", { class: "mt-2" }, sm("Tracks im Gerät anzeigen", "fa-list", "outline-primary", Sp));
	if (!_p.length) return S("div", { class: "form-text mt-2" }, "Im Gerät sind keine Tracks gespeichert.");
	let e = S("select", {
		class: "form-select form-select-sm",
		"aria-label": "Track im Gerät",
		onchange: (e) => yp = +e.target.value
	});
	for (let t of _p) e.append(S("option", { value: String(t.id) }, Cp(t)));
	return e.value = String(yp), S("div", { class: "mt-2" }, S("div", { class: "small fw-semibold mb-1" }, `Tracks im Gerät (${_p.length} von 5)`), e, sm("Holen und anzeigen", "fa-download", "primary", () => {
		Jf = "", Zf = 0, q.send("trk|" + yp), $f(), $();
	}), sm("Im Gerät löschen", "fa-trash", "outline-danger", () => {
		let e = _p.find((e) => e.id === yp);
		e && confirm(`Track „${Cp(e)}“ im Gerät löschen?`) && q.send("trc|" + e.id);
	}));
}
function Tp() {
	if (!Y) return om("track", "fa-route", "Track (aufgezeichneter Weg)", null, S("div", { class: "form-text" }, "Noch kein Track. Vom Gerät holen: oben „Alles herunterladen (vom Gerät)“. Oder eine GPX-Datei mit Track über „Wegpunkte importieren“ öffnen. Ein im Konfigurator geladener Track erscheint hier automatisch."), wp());
	let e = Y.pts, t = e.length, n = Y.cum ?? ap(e), r = e[0][2], i = e[t - 1][2], a = r && i > r ? i - r : 0, o = fp(e, n), s = S("input", {
		type: "range",
		class: "form-range tk-trk-slider",
		min: "0",
		max: String(t - 1),
		value: String(Yf),
		"aria-label": "Punkt im Track wählen"
	});
	s.addEventListener("input", () => hp(+s.value, !0));
	let c = S("div", { class: "small tk-trk-pos" }, "Regler bewegen oder auf die Linie bzw. einen Punkt zeigen, um Zeit und Strecke zu sehen.");
	return Yf && Y.cum && (c.innerHTML = pp(Yf)), om("track", "fa-route", "Track (aufgezeichneter Weg)", S("span", { class: "badge text-bg-primary" }, t + " Punkte"), S("div", { class: "small" }, S("b", {}, Y.name)), S("div", { class: "small text-muted" }, `${t} Punkte · ${op(n[t - 1])}` + (a ? ` · ${sp(a)} · Ø ${dp(n[t - 1] / a * 3.6)}` : ""), r ? S("br") : null, r ? `${cp(r)} bis ${cp(i)}` : null, o.moving ? S("br") : null, o.moving ? `In Bewegung ${sp(o.moving)} · Ø ${dp(o.avg)} · schnellstens ca. ${dp(o.vmax)}` : null, a ? S("div", { class: "form-text mt-0" }, "Tempo geschätzt aus Strecke und Zeit zwischen den Punkten (Luftlinie, Punkt alle ≥ 10 s und ≥ 10 m)") : null), S("label", { class: "form-label small mt-2 mb-0" }, "Weg abfahren (Regler):"), s, c, S("div", {}, sm("Zeigen", "fa-expand", "outline-secondary", () => mp(!0)), sm("Als GPX speichern", "fa-save", "outline-primary", gp), sm("Von der Karte nehmen", "fa-eye-slash", "outline-danger", () => {
		Y = null, localStorage.removeItem(Gf), mp(), $();
	})), wp());
}
var Ep = "thinkkira-routes", Dp = 40, Op = 12, X = Rp(), kp = Math.min(+(localStorage.getItem(Ep + "-sel") ?? 0) || 0, X.length - 1), Z = X[kp].pts, Ap = !1, jp, Mp = null, Np = !1, Pp = [], Fp = 0, Ip = (e) => String(e ?? "").replace(/[|\n\r]/g, " ").replace(/^#+/, "").trim().slice(0, Zd);
function Lp(e) {
	return Array.isArray(e) ? e.filter((e) => isFinite(e?.lat) && isFinite(e?.lon)).slice(0, Dp) : [];
}
function Rp() {
	let e = [];
	try {
		let t = JSON.parse(localStorage.getItem(Ep) ?? "null");
		if (Array.isArray(t)) e = t.filter((e) => e && typeof e.name == "string").map((e) => ({
			name: Ip(e.name) || "Route",
			pts: Lp(e.pts)
		}));
		else {
			let t = Lp(JSON.parse(localStorage.getItem("thinkkira-route") ?? "[]"));
			t.length && (e = [{
				name: "Route",
				pts: t
			}]);
		}
	} catch {}
	return e.length ? e.slice(0, Op) : [{
		name: "Route 1",
		pts: []
	}];
}
function zp() {
	localStorage.setItem(Ep, JSON.stringify(X)), localStorage.setItem(Ep + "-sel", String(kp));
}
function Bp(e) {
	kp = Math.max(0, Math.min(e, X.length - 1)), Z = X[kp].pts, zp(), Wp(), Qp(), $();
}
function Vp(e) {
	let t = Ip(e) || "Route";
	for (let n = 2; X.some((e) => e.name === t); n++) t = `${Ip(e).slice(0, 16)} ${n}`;
	return t;
}
var Hp = () => Z.reduce((e, t, n) => e + (n ? ip([Z[n - 1].lat, Z[n - 1].lon], [t.lat, t.lon]) : 0), 0), Up = (e) => m.default.divIcon({
	className: "",
	html: `<div style="background:#6f42c1;color:#fff;border:2px solid #fff;border-radius:50%;width:24px;height:24px;line-height:20px;text-align:center;font:bold 12px sans-serif;box-shadow:0 0 3px #000">${e}</div>`,
	iconSize: [24, 24],
	iconAnchor: [12, 12]
});
function Wp() {
	jp?.remove(), Z.length && (jp = m.default.layerGroup().addTo(W), Z.length > 1 && m.default.polyline(Z.map((e) => [e.lat, e.lon]), {
		color: "#6f42c1",
		weight: 4,
		dashArray: "8 6"
	}).addTo(jp), Z.forEach((e, t) => {
		let n = m.default.marker([e.lat, e.lon], {
			icon: Up(t + 1),
			draggable: !0,
			title: `${t + 1}. ${e.name} – ziehen zum Verschieben`
		}).addTo(jp);
		n.on("dragend", () => {
			let t = n.getLatLng();
			e.lat = +t.lat.toFixed(7), e.lon = +t.lng.toFixed(7), zp(), Wp(), $();
		});
	}));
}
function Gp(e) {
	return Ap ? Z.length >= Dp ? (Q(`Mehr als ${Dp} Punkte kann das Gerät nicht speichern.`, !0), !0) : (Z.push({
		name: "Punkt " + (Z.length + 1),
		lat: +e.lat.toFixed(7),
		lon: +e.lng.toFixed(7)
	}), zp(), Wp(), $(), !0) : !1;
}
var Kp = () => af(K.version, "0.7.9");
function qp(e) {
	q.send(Kp() ? `rtb|${Ip(e.name)}` : "rtb");
	for (let t of e.pts) q.send(`rta|${hf(t.name)}|${Math.round(t.lat * 1e7)}|${Math.round(t.lon * 1e7)}`);
	q.send("rte");
}
var Jp;
function Yp() {
	clearTimeout(Jp), Jp = setTimeout(() => {
		Np && (Np = !1, Pp = [], sf("rt", "Das Gerät hat das Speichern der Route nicht bestätigt. Bitte nochmal versuchen.", !0), $());
	}, 2e4);
}
function Xp() {
	if (Pp = (Kp() ? X : [X[kp]]).filter((e) => e.pts.length), !Pp.length) return sf("rt", "Keine Route zum Hochladen.");
	Fp = Pp.length, Np = !0, $(), qp(Pp[0]), Yp();
}
function Zp(e) {
	if (e[1] === "ok") {
		let t = Pp.shift();
		if (Pp.length) {
			qp(Pp[0]), Yp();
			return;
		}
		Np = !1, clearTimeout(Jp);
		let n = (e) => +e == 1 ? "1 Route" : `${e} Routen`;
		t ? sf("rt", `${Fp > 1 ? `${Fp} Routen` : `„${t.name}“`} aufs Gerät geladen.${e[3] ? ` Auf dem Gerät: ${n(e[3])}.` : ""}` + (of ? "" : " Am Gerät: Navigation → Menü → „Navigation zu …“ → „Route …“.")) : e[2] === "0" && sf("rtd", +e[3] ? `Route auf dem Gerät gelöscht. Noch ${n(e[3])}.` : "Routen auf dem Gerät gelöscht.");
	} else if (e[1] === "end") {
		if (Mp === null) return;
		let e = Mp.filter((e) => e.pts.length);
		if (e.length) {
			for (let t of e) {
				let e = X.findIndex((e) => e.name === t.name);
				e >= 0 ? X[e].pts = t.pts : X.length < Op && (X.length === 1 && !X[0].pts.length ? X[0] = t : X.push(t));
			}
			kp = Math.max(0, X.findIndex((t) => t.name === e[0].name)), Z = X[kp].pts, zp(), Wp(), Qp(), sf("rt", e.length === 1 ? `Route „${e[0].name}“ mit ${e[0].pts.length} Punkten vom Gerät geholt.` : `${e.length} Routen vom Gerät geholt.`);
		} else sf("rt", "Keine Route auf dem Gerät.", !of);
		Mp = null;
	} else Mp !== null && (e[1] === "#" ? Mp.push({
		name: Ip(e[2]) || "Route",
		pts: []
	}) : (Mp.length || Mp.push({
		name: "Route",
		pts: []
	}), Mp.at(-1).pts.push({
		name: e[1],
		lat: e[2] * 1e-7,
		lon: e[3] * 1e-7
	})));
	$();
}
function Qp() {
	Z.length && W.fitBounds(m.default.latLngBounds(Z.map((e) => [e.lat, e.lon])).pad(.2));
}
var $p = (e) => String(e).replace(/[<&>"]/g, "");
function em() {
	let e = X.filter((e) => e.pts.length);
	if (!e.length) return Q("Es gibt noch keine Route mit Punkten.", !0);
	let t = e.map((e) => `<rte><name>${$p(e.name)}</name>\n` + e.pts.map((e) => `  <rtept lat="${e.lat.toFixed(7)}" lon="${e.lon.toFixed(7)}"><name>${$p(e.name)}</name></rtept>`).join("\n") + "\n</rte>").join("\n"), n = S("a", {
		href: URL.createObjectURL(new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ThinkKira" xmlns="http://www.topografix.com/GPX/1/1">\n${t}\n</gpx>\n`], { type: "application/gpx+xml" })),
		download: e.length === 1 ? `thinkkira-${e[0].name.replace(/[^\w-]+/g, "_")}.gpx` : "thinkkira-routen.gpx"
	});
	document.body.append(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(n.href), 5e3);
}
function tm() {
	let e = S("input", {
		type: "file",
		accept: ".gpx,application/gpx+xml,application/xml"
	});
	e.addEventListener("change", async () => {
		let t = e.files[0];
		if (!t) return;
		let n = new DOMParser().parseFromString(await t.text(), "application/xml");
		if (n.querySelector("parsererror")) return Q("Die Datei ist keine gültige GPX-Datei.", !0);
		let r = [...n.querySelectorAll("rte")].map((e, n) => ({
			name: Ip(e.querySelector(":scope > name")?.textContent) || Ip(t.name.replace(/\.gpx$/i, "")) || `Route ${n + 1}`,
			pts: Lp([...e.querySelectorAll("rtept")].map((e, t) => ({
				name: hf(e.querySelector("name")?.textContent || "Punkt " + (t + 1)),
				lat: parseFloat(e.getAttribute("lat")),
				lon: parseFloat(e.getAttribute("lon"))
			})))
		})).filter((e) => e.pts.length);
		if (!r.length) return Q("In der Datei ist keine Route (GPX mit <rte>).", !0);
		let i = 0;
		for (let e of r) {
			let t = X.findIndex((t) => t.name === e.name);
			if (t >= 0) X[t].pts = e.pts;
			else if (X.length === 1 && !X[0].pts.length) X[0] = e;
			else if (X.length < Op) X.push(e);
			else continue;
			i++;
		}
		Bp(Math.max(0, X.findIndex((e) => e.name === r[0].name))), Q(i === r.length ? `${i} Route${i === 1 ? "" : "n"} aus der Datei geladen.` : `${i} von ${r.length} Routen geladen (höchstens ${Op}).`, i < r.length);
	}), e.click();
}
function nm(e, t) {
	let n = S("input", {
		type: "text",
		class: "form-control form-control-sm",
		value: e.name,
		maxlength: String(Zd),
		"aria-label": `Name von Punkt ${t + 1}`
	});
	n.addEventListener("input", () => {
		e.name = hf(n.value), zp();
	});
	let r = (e) => () => {
		Z.splice(t + e, 0, Z.splice(t, 1)[0]), zp(), Wp(), $();
	}, i = t ? ip([Z[t - 1].lat, Z[t - 1].lon], [e.lat, e.lon]) : 0;
	return S("li", { class: "list-group-item px-2 py-1" }, S("div", { class: "d-flex gap-1 align-items-center" }, S("span", {
		class: "badge rounded-pill",
		style: "background:#6f42c1"
	}, String(t + 1)), n, S("button", {
		type: "button",
		class: "btn btn-sm btn-light",
		title: "Nach oben",
		"aria-label": "Nach oben",
		onclick: r(-1),
		disabled: t ? null : ""
	}, S("i", { class: "fas fa-arrow-up" })), S("button", {
		type: "button",
		class: "btn btn-sm btn-light",
		title: "Nach unten",
		"aria-label": "Nach unten",
		onclick: r(1),
		disabled: t < Z.length - 1 ? null : ""
	}, S("i", { class: "fas fa-arrow-down" })), S("button", {
		type: "button",
		class: "btn btn-sm btn-light",
		title: "Entfernen",
		"aria-label": "Entfernen",
		onclick: () => {
			Z.splice(t, 1), zp(), Wp(), $();
		}
	}, S("i", { class: "fas fa-trash" }))), t ? S("div", { class: "small text-muted" }, `${op(i)} ab Punkt ${t}`) : null);
}
function rm() {
	let e = S("select", {
		class: "form-select form-select-sm",
		"aria-label": "Route wählen",
		onchange: (e) => Bp(+e.target.value)
	}, ...X.map((e, t) => S("option", {
		value: String(t),
		selected: t === kp ? "" : null
	}, `${e.name} (${e.pts.length})`))), t = S("input", {
		type: "text",
		class: "form-control form-control-sm",
		value: X[kp].name,
		maxlength: String(Zd),
		"aria-label": "Name der Route",
		placeholder: "Name der Route"
	});
	return t.addEventListener("change", () => {
		let e = Ip(t.value);
		!e || X.some((t, n) => n !== kp && t.name === e) ? (Q(e ? `Es gibt schon eine Route „${e}“.` : "Die Route braucht einen Namen.", !0), t.value = X[kp].name) : (X[kp].name = e, zp(), $());
	}), S("div", { class: "mt-1" }, S("div", { class: "d-flex gap-1" }, e, S("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary text-nowrap",
		title: "Neue Route",
		disabled: X.length >= Op ? "" : null,
		onclick: () => {
			X.push({
				name: Vp(`Route ${X.length + 1}`),
				pts: []
			}), Ap = !0, Bp(X.length - 1);
		}
	}, S("i", { class: "fas fa-plus" }), " Neu"), S("button", {
		type: "button",
		class: "btn btn-sm btn-outline-danger",
		title: "Route hier löschen",
		"aria-label": "Route hier löschen",
		onclick: () => {
			(!X[kp].pts.length || confirm(`Route „${X[kp].name}“ hier im Browser löschen?`)) && (X.splice(kp, 1), X.length || X.push({
				name: "Route 1",
				pts: []
			}), Bp(Math.min(kp, X.length - 1)));
		}
	}, S("i", { class: "fas fa-trash" }))), S("div", { class: "input-group input-group-sm mt-1" }, S("span", { class: "input-group-text" }, "Name"), t));
}
function im() {
	let e = q.connected, t = e && af(K.version, "0.7.7");
	return om("route", "fa-map-signs", "Route planen", Z.length ? S("span", {
		class: "badge",
		style: "background:#6f42c1"
	}, `${Z.length} · ${op(Hp())}`) : null, rm(), S("div", { class: "d-flex align-items-center gap-2 mt-2" }, S("div", { class: "form-check form-switch mb-0" }, S("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-route-plan",
		checked: Ap ? "" : null,
		onchange: (e) => {
			Ap = e.target.checked, $();
		}
	}), S("label", {
		class: "form-check-label small",
		for: "tk-route-plan"
	}, "Punkte auf der Karte setzen")), S("i", {
		class: "fas fa-info-circle text-muted",
		title: "Das Gerät führt Punkt für Punkt in Luftlinie hin, nicht entlang von Wegen, und schaltet am Punkt automatisch zum nächsten. Punkte deshalb an Abzweigungen setzen."
	})), Ap ? S("div", { class: "form-text mt-0" }, "Auf die Karte klicken – oder Karte verschieben und „Punkt hier setzen“ (Fadenkreuz in der Kartenmitte).") : null, S("div", {}, sm("Routen exportieren", "fa-file-export", "primary", em, !X.some((e) => e.pts.length)), sm("Routen importieren", "fa-file-import", "outline-secondary", tm), sm("Wegpunkte übernehmen", "fa-plus", "outline-secondary", () => {
		let e = Math.min(G.length, Dp - Z.length);
		for (let t of G.slice(0, e)) Z.push({
			name: t.name,
			lat: t.lat,
			lon: t.lon
		});
		zp(), Wp(), $(), e < G.length && Q(`Nur ${e} Wegpunkte übernommen: eine Route hat höchstens ${Dp} Punkte.`, !0);
	}, !G.length || Z.length >= Dp), sm("Punkte leeren", "fa-eraser", "outline-danger", () => {
		confirm(`Alle Punkte der Route „${X[kp].name}“ hier im Browser entfernen?`) && (Z.length = 0, zp(), Wp(), $());
	}, !Z.length)), e && !t ? S("div", { class: "form-text text-danger" }, "Routen kann das Gerät ab ThinkKira 0.7.7. Bitte zuerst aktualisieren.") : null, t && !Kp() ? S("div", { class: "form-text" }, "Dieses Gerät speichert nur eine Route. Mehrere Routen mit Namen ab ThinkKira 0.7.9.") : null, Z.length ? S("ul", {
		class: "list-group mt-2",
		style: "max-height:40vh;overflow:auto"
	}, ...Z.map(nm)) : S("div", { class: "form-text" }, "Schalter „Punkte auf der Karte setzen“ einschalten und nacheinander auf die Karte klicken."));
}
var am = /* @__PURE__ */ new Set([
	"wps",
	"route",
	"track",
	"offline"
]);
function om(e, t, n, r, ...i) {
	let a = am.has(e);
	return S("div", { class: "card card-body mb-3 py-2" }, S("button", {
		type: "button",
		class: "btn btn-link p-0 text-start text-decoration-none fw-bold w-100 d-flex align-items-center gap-1",
		style: "color:inherit",
		"aria-expanded": a ? "false" : "true",
		onclick: () => {
			a ? am.delete(e) : am.add(e), $();
		}
	}, S("i", { class: "fas " + t + " me-1" }), S("span", { class: "flex-grow-1" }, n), r ?? null, S("i", { class: "fas " + (a ? "fa-chevron-down" : "fa-chevron-up") + " small text-muted" })), ...a ? [] : i.filter(Boolean));
}
var Q = (e, t = !1) => dd(e, t), sm = (e, t, n, r, i = !1) => S("button", {
	type: "button",
	class: "btn btn-sm btn-" + n + " me-2 mt-2",
	onclick: r,
	disabled: i ? "" : null
}, S("i", { class: "fas " + t + " me-1" }), e);
function cm() {
	let e = af(K.version, "0.7.7");
	cf([
		"wp",
		"tr",
		...e ? ["rt"] : []
	]), K.wpImport = !0, q.send("wpl"), e && (Mp = [], q.send("rtl")), Jf = "", Zf = 0, q.send("trk"), $f(), Sp(), $();
}
async function lm() {
	let e = af(K.version, "0.7.7");
	cf(["wp", ...e ? ["rt"] : []]), await uf(), e && Xp();
}
async function um() {
	if (!confirm("Alle Wegpunkte, Routen und den Track IM GERÄT löschen? Das lässt sich nicht rückgängig machen. Hier im Browser bleibt alles erhalten.")) return;
	let e = af(K.version, "0.7.7");
	if (cf(["trc", ...e ? ["rtd"] : []]), K.uploading = !0, $(), af(K.version, "0.7.15")) q.send("wpx");
	else for (let e = (K.dev?.length ?? 0) - 1; e >= 0; e--) q.send("wpd|" + e), await new Promise((e) => setTimeout(e, 300));
	e && q.send(Kp() ? "rtd|" : "rtd"), q.send("trc"), K.uploading = !1, K.dev = null, q.send("wpl"), $();
}
function dm() {
	let e = q.connected, t = K.uploading || Np || Jf !== null || !!of, n = K.dev ? `Auf dem Gerät: ${K.dev.length} von ${Xd} Wegpunkten.` : "Wegpunkte werden gelesen …";
	return cd({
		connected: e,
		busy: !!q.device && !e,
		status: K.status,
		version: K.version,
		host: K.host,
		onHost: (e) => K.host = e,
		connect: async (e) => {
			try {
				e === "wlan" && localStorage.setItem("tk-wlan-host", K.host = Zu(K.host)), await q.connect(e, K.host);
			} catch (e) {
				Q(e.unreachable ? e.message + " Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden." : "Verbindung fehlgeschlagen: " + (e.message ?? e), !0);
			}
		},
		disconnect: () => q.disconnect(),
		onError: (e) => Q(e, !0),
		hint: "Optional: Gerät verbinden, um Wegpunkte, Routen und Track auszutauschen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.",
		panel: [
			sd(Jf !== null || K.wpImport ? "Wird gelesen …" : "Alles herunterladen (vom Gerät)", "fa-download", "outline-primary", cm, t, "Wegpunkte, Routen und Track vom Gerät holen"),
			sd(K.uploading || Np ? "Lädt …" : "Alles hochladen (ins Gerät)", "fa-upload", "primary", lm, t || !G.length && !X.some((e) => e.pts.length), "Wegpunkte und Routen aufs Gerät laden"),
			sd("Alles löschen (im Gerät)", "fa-trash", "outline-danger", um, t, "Wegpunkte, Routen und Track im Gerät löschen"),
			S("div", { class: "form-text w-100 mt-1" }, n + " Schon vorhandene Wegpunkte werden nicht doppelt angelegt.")
		],
		panelOpen: nf,
		onPanel: (e) => {
			nf = e, $();
		}
	});
}
function fm(e) {
	let t = S("input", {
		type: "text",
		class: "form-control form-control-sm",
		value: e.name,
		maxlength: String(Zd),
		"aria-label": "Name des Wegpunkts"
	});
	return t.addEventListener("input", () => {
		e.name = hf(t.value), pf();
	}), t.addEventListener("change", () => Sf()), S("li", {
		class: "list-group-item px-2 py-1" + (e.id === ef ? " active" : ""),
		"data-wp": e.id
	}, S("div", { class: "d-flex gap-1 align-items-center" }, t, S("button", {
		type: "button",
		class: "btn btn-sm btn-light",
		title: "Auf der Karte zeigen",
		"aria-label": "Auf der Karte zeigen",
		onclick: () => Cf(e.id, !0)
	}, S("i", { class: "fas fa-crosshairs" })), S("button", {
		type: "button",
		class: "btn btn-sm btn-light",
		title: "Löschen",
		"aria-label": "Löschen",
		onclick: () => {
			G = G.filter((t) => t !== e), pf(), Sf(), $();
		}
	}, S("i", { class: "fas fa-trash" }))), S("div", { class: "small " + (e.id === ef ? "" : "text-muted") }, `${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}`));
}
function $() {
	let e = Qd.querySelector(".tk-side");
	if (!e) return;
	let t = e.querySelector(".list-group")?.scrollTop ?? 0;
	Qd.querySelector(".tk-devbar-slot")?.replaceChildren(dm()), e.replaceChildren(om("wps", "fa-map-marker-alt", "Wegpunkte", S("span", { class: "badge text-bg-primary" }, String(G.length)), S("div", { class: "form-text mt-0" }, "Diese Wegpunkte sind in diesem Browser gespeichert, getrennt vom Gerät. Löschen oder Zurücksetzen des Geräts ändert sie nicht."), S("div", {}, sm("Wegpunkte exportieren", "fa-file-export", "primary", yf, !G.length), sm("Wegpunkte importieren", "fa-file-import", "outline-secondary", bf), sm(tf ? "Alle zeigen" : "Alle verstecken", tf ? "fa-eye" : "fa-eye-slash", "outline-secondary", () => {
		tf = !tf, Sf(), tf || wf(), $();
	}, !G.length), G.length ? sm("Alle löschen", "fa-trash", "outline-danger", () => {
		confirm("Alle Wegpunkte hier im Browser entfernen? Das Gerät bleibt unverändert.") && (G = [], pf(), Sf(), $());
	}) : null), G.length ? S("ul", {
		class: "list-group mt-2",
		style: "max-height:50vh;overflow:auto"
	}, ...G.map(fm)) : S("div", { class: "form-text" }, "Noch keine Wegpunkte. Auf die Karte klicken, um einen zu setzen. Punkte lassen sich mit der Maus verschieben.")), im(), Tp(), Wf());
	let n = e.querySelector(".list-group");
	n && (n.scrollTop = t), Em();
}
function pm(e) {
	if (Rf(e) || Gp(e)) return;
	let t = {
		id: mf(),
		name: gf(),
		lat: +e.lat.toFixed(7),
		lon: +e.lng.toFixed(7)
	};
	G.push(t), pf(), Cf(t.id);
}
function mm() {
	return J.area?.pick ? J.corners.length ? "Ecke 2 hier setzen" : "Ecke 1 hier setzen" : Ap ? "Routenpunkt hier setzen" : null;
}
var hm = null;
q.onNodes = () => {
	clearTimeout(gm.t), gm.t = setTimeout(gm, 300);
};
function gm() {
	if (!W || (hm ??= m.default.layerGroup().addTo(W), hm.clearLayers(), !q.connected || !q.nodes)) return;
	let e = (e) => String(e).replace(/[<>&"]/g, "");
	for (let t of q.nodes.values()) {
		let n = t.position;
		if (t.num === q.myNode || !n?.latitudeI) continue;
		let r = t.user?.longName || t.user?.shortName || "!" + (t.num >>> 0).toString(16), i = t.lastHeard ? Math.round(Date.now() / 1e3 - t.lastHeard) : null, a = i === null ? "" : i < 90 ? "gerade eben" : i < 5400 ? `vor ${Math.round(i / 60)} min` : `vor ${Math.round(i / 3600)} h`;
		m.default.circleMarker([n.latitudeI * 1e-7, n.longitudeI * 1e-7], {
			radius: 7,
			color: "#fff",
			weight: 2,
			fillColor: "#198754",
			fillOpacity: .9
		}).bindTooltip(`<b>${e(r)}</b>${a ? "<br>" + a : ""}`, { direction: "top" }).addTo(hm);
	}
}
var _m = () => q.connected && af(K.version, "0.7.15"), vm = null, ym = null, bm = !1;
function xm(e) {
	let t = e[1] * 1e-7, n = e[2] * 1e-7;
	if (!t && !n) {
		bm && Q("Das Gerät hat noch keine GPS-Position" + (+e[4] ? ` (${e[4]} Satelliten)` : "") + ". Bitte draußen kurz warten.", !0), bm = !1;
		return;
	}
	let r = [t, n];
	vm ? vm.setLatLng(r) : vm = m.default.circleMarker(r, {
		radius: 9,
		color: "#fff",
		weight: 3,
		fillColor: "#0d6efd",
		fillOpacity: 1
	}).bindTooltip("Gerät (live)").addTo(W), vm.setStyle({ fillColor: e[3] === "1" ? "#0d6efd" : "#6c757d" }), bm && W.setView(r, Math.max(W.getZoom(), 16)), bm = !1;
}
function Sm() {
	if (_m()) {
		bm = !0, q.send("pos"), clearInterval(ym), ym = setInterval(() => q.connected ? q.send("pos") : Cm(), 5e3);
		return;
	}
	let e = Y?.pts?.at(-1);
	e && W.setView([e[0], e[1]], Math.max(W.getZoom(), 16));
}
function Cm() {
	clearInterval(ym), ym = null, vm?.remove(), vm = null;
}
var wm = -1;
function Tm() {
	let e = Qd?.querySelector(".tk-jump");
	if (!e) return;
	let t = [_m() || Y?.pts?.length ? sm("Spring zum Standort", "fa-location-arrow", "outline-primary", Sm) : null, G.length ? sm(wm >= 0 && G.length > 1 ? `Spring zu Wegpunkten (${wm % G.length + 1}/${G.length})` : "Spring zu Wegpunkten", "fa-map-marker-alt", "outline-primary", () => {
		wm = (wm + 1) % G.length, Cf(G[wm].id, !0);
	}) : null];
	e.replaceChildren(...t.filter(Boolean));
}
function Em() {
	let e = Qd?.querySelector(".tk-mapbox");
	if (!e) return;
	let t = mm();
	e.classList.toggle("tk-aim", !!t);
	let n = e.querySelector(".tk-aim-btn");
	n && (n.lastChild.textContent = t ?? "", n.style.display = t ? "" : "none"), Tm();
}
var Dm = "\n.tk-mapbox{position:relative}\n.tk-mapbox .leaflet-container,.tk-mapbox .leaflet-grab{cursor:crosshair}\n.tk-mapbox .leaflet-dragging .leaflet-grab{cursor:grabbing}\n.tk-mapbox .tk-cross,.tk-mapbox .tk-aim-btn{display:none}\n.tk-mapbox.tk-aim .tk-cross{display:block;position:absolute;left:50%;top:50%;width:36px;height:36px;margin:-18px 0 0 -18px;z-index:500;pointer-events:none;\n background:linear-gradient(#dc3545,#dc3545) center/2px 100% no-repeat,linear-gradient(#dc3545,#dc3545) center/100% 2px no-repeat;\n border:2px solid #dc3545;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.8)}\n.tk-mapbox.tk-aim .tk-aim-btn{display:inline-block;position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:500}\n.tk-more{position:relative}.tk-more>summary{list-style:none}.tk-more>summary::-webkit-details-marker{display:none}\n";
function Om(e) {
	Qd = e, document.getElementById("tk-leaflet-css") || document.head.append(S("style", { id: "tk-leaflet-css" }, pe + Dm));
	let t = S("input", {
		type: "search",
		class: "form-control form-control-sm",
		placeholder: "Ort suchen, z. B. Potsdam",
		"aria-label": "Ort suchen"
	});
	t.addEventListener("keydown", (e) => e.key === "Enter" && Tf(t.value));
	let n = S("div", {
		class: "border rounded",
		style: "height:70vh;min-height:380px"
	});
	Qd.replaceChildren(S("div", { class: "tk-devbar-slot" }), S("div", { class: "row g-3" }, S("div", { class: "col-lg-8" }, S("div", { class: "input-group input-group-sm mb-2" }, t, S("button", {
		type: "button",
		class: "btn btn-outline-secondary",
		onclick: () => Tf(t.value)
	}, S("i", { class: "fas fa-search me-1" }), "Suchen")), S("div", { class: "tk-mapbox" }, n, S("div", {
		class: "tk-cross",
		"aria-hidden": "true"
	}), S("button", {
		type: "button",
		class: "btn btn-danger btn-sm shadow tk-aim-btn",
		onclick: () => W && pm(W.getCenter())
	}, S("i", { class: "fas fa-crosshairs me-1" }), "")), S("div", { class: "tk-jump" }), S("div", { class: "form-text" }, "Klick auf die Karte (Fadenkreuz-Zeiger) setzt einen Wegpunkt. Wegpunkte bleiben in diesem Browser gespeichert.")), S("div", { class: "col-lg-4 tk-side" }))), W = m.default.map(n, { zoomControl: !0 }).setView([51.16, 10.45], 6), m.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
		maxZoom: 19,
		attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>"
	}).addTo(W), $d = m.default.layerGroup().addTo(W), W.on("click", (e) => pm(e.latlng)), Sf(), Wp(), Y ? mp(!0) : G.length && wf(), $(), Y && Yf && hp(Yf), window.addEventListener("storage", (e) => {
		e.key === Gf && (Y = ep(), Yf = 0, mp(!0), $());
	});
}
var km = document.getElementById("tk-map");
km && Om(km);
