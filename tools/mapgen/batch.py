#!/usr/bin/env python3
# ThinkKira – viele Offline-Karten auf einmal aus einer OSM-PBF-Datei bauen (für den Workflow „ThinkKira Karten Deutschland“).
# Braucht osmium-tool. Regionen: JSON-Liste mit name, title, bbox [S,W,N,O], optional budget (KB), minLevel, kind.
#
#   python3 tools/mapgen/batch.py --pbf germany-filtered.osm.pbf --regions regions.json --out karten/
#
# Schreibt <name>.tkm je Region und karten.json (Verzeichnis für den Konfigurator).
# Daten: © OpenStreetMap-Mitwirkende, ODbL.
# SPDX-License-Identifier: GPL-3.0-only
import argparse
import json
import os
import subprocess
from concurrent.futures import ThreadPoolExecutor
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

ap = argparse.ArgumentParser()
ap.add_argument("--pbf", required=True)
ap.add_argument("--regions", required=True)
ap.add_argument("--out", default="karten")
ap.add_argument("--chunk", type=int, default=3, help="Regionen je osmium-Durchlauf (je Auszug ca. 2 GB Speicher)")
ap.add_argument("--min-objects", type=int, default=300, help="Regionen mit weniger OSM-Objekten auslassen (Meer, Ausland)")
a = ap.parse_args()

regions = json.load(open(a.regions, encoding="utf-8"))
os.makedirs(a.out, exist_ok=True)
work = os.path.join(a.out, "_work")
os.makedirs(work, exist_ok=True)
index, failed = [], []

for i in range(0, len(regions), a.chunk):
    part = regions[i : i + a.chunk]
    cfg = {"directory": work, "extracts": []}
    for r in part:
        s, w, n, e = r["bbox"]
        cfg["extracts"].append({"output": r["name"] + ".osm.pbf", "bbox": [w, s, e, n]})
    cfg_path = os.path.join(work, "extracts.json")
    json.dump(cfg, open(cfg_path, "w"))
    subprocess.run(["osmium", "extract", "-c", cfg_path, "--overwrite", "-s", "complete_ways", a.pbf], check=True)
    def one(r):
        """Region bauen (alle Straßen und Wege, bei Bedarf in Teilkarten geteilt) → (Region, Ergebnis oder Fehlertext)"""
        pbf = os.path.join(work, r["name"] + ".osm.pbf")
        gj = os.path.join(work, r["name"] + ".geojsonseq")
        subprocess.run(["osmium", "export", "-f", "geojsonseq", "--overwrite", "-o", gj, pbf], check=True, stderr=subprocess.DEVNULL)
        info = os.path.join(work, r["name"] + ".info.json")
        tkm = os.path.join(a.out, r["name"] + ".tkm")
        cmd = [sys.executable, os.path.join(HERE, "mapgen.py"), "--geojson", gj, "--bbox", ",".join(str(x) for x in r["bbox"]),
               "--budget", str(r.get("budget", 700)), "--all", "--out", tkm, "--info", info]
        res = subprocess.run(cmd, capture_output=True, text=True)
        os.remove(pbf)
        os.remove(gj)
        if res.returncode != 0:
            return r, (res.stdout.strip().splitlines()[-1:] or [res.stderr.strip()[-300:]])
        return r, json.load(open(info, encoding="utf-8"))

    with ThreadPoolExecutor(max_workers=len(part)) as pool:
        results = list(pool.map(one, part))
    for r, inf in results:
        if isinstance(inf, list):
            print(f"✗ {r['name']}: {inf}", flush=True)
            failed.append(r["name"])
            continue
        if inf["objects"] < a.min_objects:
            for pt in inf["parts"]:
                os.remove(os.path.join(a.out, pt["file"]))
            print(f"– {r['name']}: leer, ausgelassen", flush=True)
            continue
        parts = inf["parts"]
        for pt in parts:
            pl = pt["places"]
            if r.get("title"):
                title = r["title"] + (" – " + pl[0] if len(parts) > 1 and pl else (f" (Teil {parts.index(pt) + 1})" if len(parts) > 1 else ""))
            else:
                title = "Umgebung " + " / ".join(pl[:2]) if pl else pt["file"][:-4]
            index.append({"name": pt["file"][:-4], "title": title, "kind": r.get("kind", "region"), "group": r.get("title") or r["name"],
                          "bbox": pt["bbox"], "level": 3, "bytes": pt["bytes"]})
        print(f"✓ {r['name']}: {len(parts)} Karte(n), {sum(p['bytes'] for p in parts) // 1024} KB", flush=True)

index.sort(key=lambda x: (x["kind"] != "region", x["group"], x["title"]))
json.dump({"version": 2, "license": "Kartendaten © OpenStreetMap-Mitwirkende, ODbL", "maps": index},
          open(os.path.join(a.out, "karten.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(index)} Karten, {len(failed)} fehlgeschlagen: {', '.join(failed)}")
