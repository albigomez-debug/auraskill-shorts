# prep voz: acorta silencios > MAXGAP, escribe public/voz/{voz.wav,palabras.json} y src/videos/<v>/palabras.ts
import json, subprocess, sys, numpy as np
from scipy.io import wavfile
src, proj, vid = sys.argv[1:4]; MAXGAP = 0.26; SR = 48000
subprocess.run(["ffmpeg","-y","-v","error","-i",f"{src}/voz.mp3","-ac","1","-ar",str(SR),"/tmp/v.wav"],check=True)
_, x = wavfile.read("/tmp/v.wav"); x = x.astype(np.float64)
P = json.load(open(f"{src}/palabras.json"))["palabras"]
segs=[]; out=[]; t_out=0.0; prev_end=0.0; cut_from=0.0
# cortar entre palabras
pieces=[]; start=0.0; newP=[]; shift=0.0
for i,p in enumerate(P):
    gap = p["ini"] - prev_end
    if i>0 and gap > MAXGAP:
        cut = gap - MAXGAP
        a = prev_end + MAXGAP/2
        pieces.append((start, a)); start = a + cut; shift += cut
    newP.append({"texto":p["texto"],"ini":p["ini"]-shift,"fin":p["fin"]-shift}); prev_end=p["fin"]
pieces.append((start, len(x)/SR))
y = np.concatenate([x[int(a*SR):int(b*SR)] for a,b in pieces])
dur = len(y)/SR
wavfile.write(f"{proj}/public/voz/voz.wav", SR, y.astype(np.int16))
json.dump({"duracion":dur,"palabras":newP}, open(f"{proj}/public/voz/palabras.json","w"), ensure_ascii=False, indent=1)
W=[{"t":p["texto"],"a":round(p["ini"]*30),"b":round(p["fin"]*30)} for p in newP]
open(f"{proj}/src/videos/{vid}/palabras.ts","w").write("export const WORDS: { t: string; a: number; b: number }[] = "+json.dumps(W,ensure_ascii=False)+";\n")
print(f"{dur:.2f}s -> {round(dur*30)} frames")
for i,w in enumerate(W): print(i,w["t"],w["a"],end=" | ")
