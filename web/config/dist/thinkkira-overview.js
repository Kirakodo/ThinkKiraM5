// node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var e;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(e ||= {}), e.INT64, e.UINT64, e.FIXED64, e.SFIXED64, e.SINT64, e.FLOAT, e.DOUBLE;
var t = (e, t = {}, ...n) => {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e === "class" ? r.className = n : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n != null && r.setAttribute(e, n);
	for (let e of n) e != null && r.append(e);
	return r;
}, n = {
	"pos.send": ["Position senden", "Position senden"],
	"light.toggle": ["Licht: immer an ↔ bei Taste", "Licht: bei Taste"],
	"light.cycle": ["Licht: aus / bei Taste / immer", "Licht: bei Taste"],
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
	"bt.toggle": ["Bluetooth an/aus", "Bluetooth aus (Neustart)"],
	wifi: ["WLAN & Web (Adresse anzeigen)", "wifi"],
	"sys.info": ["System-Info", "sys.info"],
	"display.refresh": ["Volles Auffrischen (Blinken): aus/selten/normal/oft", "Auffrischen: normal"],
	"display.saver": ["Bildschirmschoner: aus/1/5/15/30 min", "Bildschirmschoner: aus"],
	"display.saverstyle": ["Bildschirmschoner: was er zeigt (Uhr, Logo mit Uhr/Datum/Name, Bild, Infos, Text)", "Schoner: Uhr"],
	"display.saverlogo": ["Bildschirmschoner hell oder dunkel (weißer oder schwarzer Hintergrund)", "Schoner hell"],
	"display.saverdemo": ["Bildschirmschoner jetzt zeigen", "Bildschirmschoner zeigen"],
	"display.clean": ["Bildschirm jetzt auffrischen", "Bildschirm auffrischen"],
	"alarm.list": ["Wecker & Erinnerungen", "Wecker"],
	"sensor.toggle": ["Umweltsensor an/aus (BME280 o. ä.)", "Umweltsensor an (Neustart)"],
	"power.profile": ["Energiesparprofil wählen", "Energiesparen"],
	"sys.time": ["Uhrzeit, Zeitzone, Sommerzeit", "Uhrzeit & Zeitzone"],
	"sys.update": ["Update suchen und installieren", "Update"],
	"sys.reboot": ["Neustart", "sys.reboot"],
	"sys.off": ["Ausschalten", "sys.off"],
	home: ["Zur Startseite", "Zur Startseite"],
	sos: ["SOS auslösen", "SOS auslösen"]
}, r = "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP5\nIsys.update|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIleds.toggle|\nIsound.toggle|\nIpages|Seiten ein/aus\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIsensor.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n";
function i(e) {
	let t = [
		[],
		[],
		[],
		[],
		[],
		[],
		[]
	], a = -1, o = null;
	if (String(e).split("\n").forEach((e, r) => {
		let i = e.replace(/\r$/, "");
		if (!i) return;
		let s = i[0], c = i.slice(1), l = (e) => {
			throw Error("Menü, Zeile " + (r + 1) + ": " + e);
		};
		if (s === "P") a = +c, a >= 0 && a < 7 && c !== "" || l("ungültige Seite"), o = null;
		else if (a < 0) l("Eintrag ohne Seite");
		else if (s === "I") {
			let e = c.indexOf("|"), r = {
				action: e < 0 ? c : c.slice(0, e),
				label: e < 0 ? "" : c.slice(e + 1)
			};
			n[r.action] || l("unbekannte Aktion " + r.action), (o ? o.sub : t[a]).push(r);
		} else s === "S" ? (o && l("höchstens 2 Menü-Ebenen"), o = {
			label: c || "Untermenü",
			sub: []
		}, t[a].push(o)) : s === "E" ? o = null : l("unbekannter Zeilentyp");
	}), !t[5].length) throw Error("Das Menü der Einstellungen darf nicht leer sein.");
	return !t[6].length && e !== "P0\nIpos.send|Position senden\nIlight.toggle|\nIsound.toggle|\nIscreen.off|Bildschirm aus\nP1\nImsg.reply|Antworten\nImsg.new|Neue Nachricht (alle)\nImsg.chats|Alle Chats\nImsg.clear|Löschen\nP2\nSNavigation zu …\nInav.towp|\nInav.tonode|\nInav.route|\nE\nInav.pause|\nInav.stop|\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP3\nImap.move|Karte verschieben\nImap.zoomin|Hineinzoomen\nImap.zoomout|Herauszoomen\nImap.center|Zur eigenen Position\nImap.rotate|\nImap.follow|\nImap.wphere|Wegpunkt in Kartenmitte\nImap.gohere|Hierhin navigieren\nImap.offline|Karten-Info\nP4\nInodes.list|Knoten wählen …\nIping|Reichweitentest (Ping)\nP6\nInav.wpsave|Wegpunkt hier speichern\nIwp.manage|Wegpunkte verwalten\nSTrack\nInav.track|\nItrack.manage|Tracks verwalten\nE\nP5\nIsys.update|\nSFunk\nIradio.mode|\nIradio.stats|Statistik\nIping|Reichweitentest (Ping)\nE\nSAnzeige & Töne\nIlight.cycle|\nIleds.toggle|\nIsound.toggle|\nIpages|Seiten ein/aus\nIdisplay.saver|\nIdisplay.saverstyle|\nIdisplay.saverlogo|\nIdisplay.refresh|\nIdisplay.clean|Bildschirm auffrischen\nE\nSVerbindungen\nIbt.toggle|\nIwifi|WLAN & Web\nE\nSSystem\nIpower.profile|Energiesparen\nIalarm.list|Wecker\nIsensor.toggle|\nIsys.info|Info\nIsys.time|Uhrzeit & Zeitzone\nIsys.reboot|Neustart\nIsys.off|Ausschalten\nE\n" && (t[6] = i(r)[6]), t;
}
var a = (e) => e.map((e) => e.map((e) => e.sub ? {
	label: e.label,
	sub: e.sub.map((e) => ({ ...e }))
} : { ...e })), o = "nmphosxx", s = (e) => typeof e == "string" && e.length === 6 ? e + "xx" : e, c = [
	"Start",
	"Nachrichten",
	"Navigation",
	"Karte",
	"Knoten",
	"Einstellungen",
	"Kompass"
], l = [0, 5], u = {
	t: "→ WP03 1,2 km",
	b: "Akku 87%",
	g: "GPS: Fix, 9 Sat.",
	s: "Signal: -92 dBm (vor 2m)",
	k: "Knoten online: 4",
	n: "Ungelesen: 2",
	m: "Funk: Meshtastic",
	p: "52.3906 N  13.0645 O",
	e: "21.4°C 48% 1013 hPa"
}, d = "n|mgwlcB", f = (e) => {
	let [t, n = ""] = (e ?? "n|mgwlcB").split("|");
	return [t, n];
}, p = {
	order: "0126345",
	pages: 127,
	start: "cbgspt",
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
	keys: o,
	bar: d,
	menus: i(r),
	tips: [],
	saver: {
		timeout: 0,
		style: 0,
		refresh: 0,
		text: "",
		image: "",
		logo: 1
	}
}, m = (e) => ({
	timeout: Math.min(4, Math.max(0, +e?.timeout || 0)),
	style: Math.min(5, Math.max(0, +e?.style || 0)),
	refresh: Math.min(3, Math.max(0, e?.refresh === void 0 ? 0 : +e.refresh || 0)),
	text: String(e?.text ?? "").replace(/[|\n\r]/g, " ").slice(0, 63),
	image: typeof e?.image == "string" ? e.image : "",
	logo: (+e?.logo || +(e?.logo === void 0)) & 19
}), h = (e) => ({
	order: e.order,
	pages: e.pages,
	start: e.start,
	replies: [...e.replies],
	keys: s(e.keys ?? "nmphosxx"),
	bar: e.bar ?? "n|mgwlcB",
	menus: a(e.menus ?? p.menus),
	tips: (e.tips ?? []).map((e) => ({
		title: e.title,
		text: e.text
	})),
	saver: m(e.saver ?? p.saver)
});
function g(e) {
	return e.sub ? e.label || "Untermenü" : e.label || n[e.action][1];
}
function _(e, t, n, r) {
	let i = e.getContext("2d");
	i.setTransform(2, 0, 0, 2, 0, 0), i.fillStyle = "#fff", i.fillRect(0, 0, 200, 200), i.fillStyle = "#000", i.strokeStyle = "#000", i.lineWidth = 1, i.textBaseline = "top";
	let a = +t.order[n];
	i.font = "9px sans-serif", v(i, t.bar ?? "n|mgwlcB", a === 0 ? "ThinkKira" : c[a]), i.beginPath(), i.moveTo(0, 14.5), i.lineTo(200, 14.5), i.stroke();
	let o = 20;
	if (r) {
		let e = t.menus[a];
		i.font = "13px sans-serif", i.textBaseline = "middle", e.slice(0, 8).forEach((e, t) => {
			let n = 16 + t * 22;
			t === 0 && (i.fillRect(0, n, 200, 22), i.fillStyle = "#fff"), i.fillText(g(e) + (e.sub ? "  ›" : ""), 6, n + 11), i.fillStyle = "#000";
		}), e.length || i.fillText("(kein Menü)", 6, 30);
		return;
	}
	if (a === 0) for (let e of t.start) {
		if (o > 184) break;
		e === "c" ? (i.font = "bold 34px sans-serif", i.textAlign = "center", i.fillText("12:34", 100, o), i.textAlign = "left", o += 42) : (i.font = "13px sans-serif", i.fillText(u[e] ?? "", 4, o), o += 18);
	}
	else if (a === 6) {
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
	} else i.font = "13px sans-serif", i.textAlign = "center", i.fillText(c[a], 100, 90), i.font = "10px sans-serif", i.fillText("(Inhalt wie auf dem Gerät)", 100, 108), i.textAlign = "left";
	let s = [...t.order].map(Number).filter((e) => t.pages & 1 << e || l.includes(e)), d = 100 - (s.length - 1) * 12 / 2;
	for (let e of s) i.beginPath(), i.arc(d, 194, 3, 0, Math.PI * 2), e === a ? i.fill() : i.stroke(), d += 12;
}
function v(e, t, n) {
	let [r, i] = f(t), a = (t, r, i) => {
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
// src/overview-main.js
var y = (e) => t("i", { class: "fas " + e + " me-2 text-primary" }), b = [
	[
		"fa-broadcast-tower",
		"Funk",
		"Meshtastic-kompatibel. Dazu „Kira-Funk“: ein eigenes Netz nur für ThinkKira-Geräte. Funk-Statistik und Reichweitentest."
	],
	[
		"fa-tv",
		"Eigene Oberfläche",
		"Gut lesbare E-Ink-Seiten: Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Einstellungen. Alles auf Deutsch, frei gestaltbar im Designer."
	],
	[
		"fa-location-arrow",
		"Navigation",
		"Zu Wegpunkten und Knoten navigieren, Routen mit mehreren Punkten, Kompass, aufgezeichneter Track."
	],
	[
		"fa-map",
		"Offline-Karten",
		"Karten für ganz Deutschland, ohne Internet auf dem Gerät. Eigene Gebiete baust du dir auf der Seite „Karte“."
	],
	[
		"fa-life-ring",
		"SOS & Wecker",
		"SOS mit Position an alle (Taste lange drücken), Wecker und Erinnerungen."
	],
	[
		"fa-battery-three-quarters",
		"Strom sparen",
		"Automatik passt GPS an Navigation, Kompass und Ruhe an. Dazu Wandern, Basis, Nur Nachrichten und Maximal sparen. Akku-Anzeige in der Statuszeile."
	],
	[
		"fa-wifi",
		"Verbindungen",
		"USB, Bluetooth und WLAN. Konfigurator, Designer und Karte verbinden sich direkt im Browser."
	],
	[
		"fa-sync",
		"Updates am Gerät",
		"Neue Versionen lädt das Gerät selbst über WLAN: Menü → System → Update."
	]
], x = [
	["Loader", "Firmware aufspielen: Gerät per USB-C anschließen, „USB“ klicken, „Installieren“. Vorher am besten ein Backup."],
	["Konfigurator", "Name, Funk-Region (EU_868), Kanäle und WLAN einstellen. Nachrichten lesen und schreiben, Knoten ansehen."],
	["Designer", "Seiten, Startseite, Menüs, Tasten und Bildschirmschoner gestalten. Mit Live-Modus siehst du jede Änderung sofort am Gerät."],
	["Karte", "Wegpunkte und Routen planen, Track ansehen, eigene Offline-Karte bauen und aufs Gerät laden."]
];
function S() {
	let e = h(p);
	return [...e.order].map((n, r) => {
		let i = t("canvas", {
			width: "400",
			height: "400",
			class: "border rounded w-100",
			"aria-label": "Bildschirm " + c[+n]
		});
		try {
			_(i, e, r, !1);
		} catch (e) {
			console.warn(e);
		}
		return t("div", { class: "col-6 col-md-4 col-xl-3" }, i, t("div", { class: "small text-center text-muted mt-1" }, c[+n]));
	});
}
function C(e) {
	let n = e.dataset.firmware || "/_scripts/php/keylink/thinkkira/firmware.php", r = t("span", { class: "badge text-bg-primary" }, "Version wird geladen …"), i = t("a", {
		href: "https://github.com/Kirakodo/ThinkKiraM5/releases/latest",
		target: "_blank",
		rel: "noopener",
		class: "btn btn-sm btn-outline-secondary"
	}, t("i", { class: "fab fa-github me-1" }), "Download & Änderungen");
	fetch(n + "?asset=manifest.json", { cache: "no-store" }).then((e) => e.json()).then((e) => {
		r.textContent = "Aktuell: ThinkKira " + e.version, e.release_url && (i.href = e.release_url);
	}).catch(() => r.textContent = "Version gerade nicht abrufbar"), e.replaceChildren(t("div", { class: "mb-4" }, t("p", { class: "lead mb-2" }, "ThinkKira ist eine eigene Firmware für das Elecrow ThinkNode M5: ein LoRa-Funkgerät mit E-Ink-Anzeige, GPS und langer Akkulaufzeit."), t("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, r, i)), t("h5", { class: "fw-bold" }, "Was es kann"), t("div", { class: "row g-3 mb-4" }, ...b.map(([e, n, r]) => t("div", { class: "col-md-6 col-xl-3" }, t("div", { class: "card card-body h-100" }, t("div", { class: "fw-bold mb-1" }, y(e), n), t("div", { class: "small" }, r))))), t("h5", { class: "fw-bold" }, "Die Bildschirme"), t("p", { class: "small text-muted" }, "So sehen die Seiten im Standard-Design aus (Beispielwerte). Im Designer kannst du alles anpassen."), t("div", { class: "row g-3 mb-4" }, ...S()), t("h5", { class: "fw-bold" }, "So fängst du an"), t("ol", { class: "mb-4" }, ...x.map(([e, n]) => t("li", { class: "mb-1" }, t("b", {}, e + ": "), n))), t("p", { class: "small text-muted" }, "Nötig: Chrome oder Edge am Computer (für USB und Bluetooth). Lizenz GPL-3.0, Grundlage ist die Meshtastic-Firmware. Kartendaten © OpenStreetMap-Mitwirkende."));
}
var w = document.getElementById("tk-overview");
w && C(w);
