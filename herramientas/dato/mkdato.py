# Uso: python3 mkdato.py slug  (en animados/). Crea slug-remotion desde pimpin50-remotion con el motor genérico y la spec de specs/slug.py
import json, os, re, shutil, subprocess, sys, unicodedata
slug = sys.argv[1]; T = os.path.dirname(os.path.abspath(__file__))
src, dst = "pimpin50-remotion", f"{slug}-remotion"
comp = slug.capitalize()
if not os.path.exists(dst):
    subprocess.run(f"mkdir {dst} && (cd {src} && tar cf - --exclude=node_modules --exclude=render --exclude='public/voz/*' --exclude=youtube.json .) | (cd {dst} && tar xf -)", shell=True, check=True)
    os.rename(f"{dst}/src/videos/pimpin50", f"{dst}/src/videos/{slug}")
    r = open(f"{dst}/src/Root.tsx").read().replace("pimpin50", slug).replace("Pimpin50", comp); open(f"{dst}/src/Root.tsx", "w").write(r)
V = f"{dst}/src/videos/{slug}"
for fn in ["world.ts", "story.ts", "draws.ts", "sets.ts"]: shutil.copy(f"{T}/motor/{fn}", f"{V}/{fn}")
os.makedirs(f"{dst}/public/voz", exist_ok=True)
subprocess.run([sys.executable, f"{T}/prep.py", slug, dst, slug], check=True, stdout=subprocess.DEVNULL)
P = json.load(open(f"{dst}/public/voz/palabras.json"))["palabras"]
nrm = lambda s: re.sub(r"[^a-z0-9ñ]", "", unicodedata.normalize("NFD", s.lower()).replace("ñ", "ñ").encode("ascii", "ignore").decode())
WN = [nrm(p["texto"]) for p in P]; WF = [round(p["ini"] * 30) for p in P]
TOTAL = round(P[-1]["fin"] * 30) + 18
def find(key, start):
    m = re.match(r"^(.*?)(?:@(\d+))?([+-]\d+)?$", key); w, n, off = nrm(m.group(1)), int(m.group(2) or 1), int(m.group(3) or 0)
    for i in range(start, len(WN)):
        if WN[i] == w or (len(w) > 3 and WN[i].startswith(w)):
            n -= 1
            if n == 0: return i, WF[i] + off
    raise SystemExit(f"[{slug}] no encuentro '{key}' desde la palabra {start}")
ns = {}; exec(open(f"{T}/specs/{slug}.py").read(), ns); S = ns["SPEC"]
shots, idx = [], 0
ig = max(i for i, w in enumerate(WN) if w == "gustado"); cta_a = WF[ig - 4] - 3
for s in S["shots"]:
    i, fr = (0, 0) if not shots else find(s["k"], idx); idx = i
    s = dict(s); s["a"] = 0 if not shots else fr - 3; s["_i"] = i; shots.append(s)
shots.append({"cta": S.get("cta_role", "senor"), "set": S.get("cta_set", "plaza"), "a": cta_a, "_i": ig, "dale": find("dale", ig)[1]})
for j, s in enumerate(shots): s["b"] = shots[j + 1]["a"] + 6 if j + 1 < len(shots) else TOTAL
ev, shakes = [], []
for j, s in enumerate(shots):
    if j: ev.append(("whoosh(0.4)", s["a"] + 3, 0.28))
    for it in s.get("items", []):
        for k in ["from", "to", "at", "fall", "mxk"]:
            if isinstance(it.get(k), str): it[k] = find(it[k], s["_i"])[1]
        if it.get("d") == "txt" and "from" in it: ev.append(("crack()", it["from"], 0.3)); shakes.append(it["from"])
        if it.get("d") == "bub" and "from" in it: ev.append(("ping(1320)", it["from"], 0.2))
        if "fall" in it: ev.append(("knock()", it["fall"], 0.35))
        if it.get("sfx") and "from" in it: ev.append((it["sfx"], it["from"], 0.3))
    s.pop("_i", None); s.pop("k", None)
for name, key, g in S.get("sfx", []): ev.append((name, find(key, 0)[1], g))
spec = {"shots": shots, "mark": S.get("mark"), "gold": S.get("gold", []), "shakes": sorted(set(shakes))}
open(f"{V}/spec.ts", "w").write("export const SPEC: any = " + json.dumps(spec, ensure_ascii=False) + ";\n")
st = open(f"{V}/story.ts").read().replace("export const TOTAL = 0;", f"export const TOTAL = {TOTAL};"); open(f"{V}/story.ts", "w").write(st)
so = open(f"{src}/sonido.py").read()
so = re.sub(r"DUR = \d+ / FPS", f"DUR = {TOTAL} / FPS", so)
a, b = so.index("put(sfx, whoosh(0.4)"), so.index("# ---------------- music")
so = so[:a] + "".join(f"put(sfx, {e}, {fr}, {g})\n" for e, fr, g in ev) + "\n" + so[b:]
so = re.sub(r"if frame >= \d+", f"if frame >= {cta_a}", so)
so = re.sub(r"dk \*= 1 - 0\.75.*\n", "", so)
so = so.replace("BPM = 128", f"BPM = {S.get('bpm', 132)}")
open(f"{dst}/sonido.py", "w").write(so)
subprocess.run([sys.executable, "sonido.py"], cwd=dst, check=True, stdout=subprocess.DEVNULL)
json.dump(S["yt"], open(f"{dst}/youtube.json", "w"), ensure_ascii=False)
print(slug, TOTAL, "frames,", len(shots), "tomas")
