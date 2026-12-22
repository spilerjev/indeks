#!/usr/bin/env python3
"""Preveri, ali podcast decimalke izgovarja »cela« in ne »vejica«.

Uporaba:
  python3 -I podcast/preveri-izgovorjavo.py POSNETEK.m4a [--model ggml-small.bin] [--odseki 8]

Potrebuje ffmpeg in whisper-cli (brew install ffmpeg whisper-cpp) ter model
ggml-small.bin (https://huggingface.co/ggerganov/whisper.cpp, ~466 MB; ne v repo).

1. Prepiše cel posnetek (srt) in prešteje besedo »vejica« (whisper jo zapiše kot »vejca«).
2. Whisper decimalke pogosto zapiše kot števke (»2,2«), zato 0 ni dokaz. Skripta zato
   izreže odseke okoli decimalk in jih prepiše z zatrtimi števkami, da se vidi izgovorjena beseda.
Rezultat: vejica > 1 ali odsek z »vej…« → posnetek generiraj znova.
"""
import argparse, os, re, subprocess, sys, tempfile

ap = argparse.ArgumentParser()
ap.add_argument("posnetek")
ap.add_argument("--model", default=os.environ.get("WHISPER_MODEL", "ggml-small.bin"))
ap.add_argument("--odseki", type=int, default=8)
a = ap.parse_args()
if not os.path.exists(a.model):
    sys.exit(f"Ni modela {a.model} (podaj --model ali WHISPER_MODEL).")

tmp = tempfile.mkdtemp(prefix="izgovorjava-")
wav = os.path.join(tmp, "cel.wav")
subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", a.posnetek, "-ar", "16000", "-ac", "1", wav], check=True)
subprocess.run(["whisper-cli", "-m", a.model, "-l", "sl", "-osrt", "-of", os.path.join(tmp, "cel"), wav],
               check=True, stdin=subprocess.DEVNULL, capture_output=True)
bloki = open(os.path.join(tmp, "cel.srt"), encoding="utf-8").read().strip().split("\n\n")

besedilo, zadetki = [], []
for b in bloki:
    v = b.split("\n")
    if len(v) < 3:
        continue
    t = " ".join(v[2:])
    besedilo.append(t)
    if re.search(r"\d,\d", t):
        h, m, s = v[1].split(" --> ")[0].replace(",", ".").split(":")
        zadetki.append((int(h) * 3600 + int(m) * 60 + float(s), t))
vejica = len(re.findall(r"vej[ie]?c", " ".join(besedilo), re.I))
print(f"»vejica« v prepisu: {vejica}×; vrstic z decimalko: {len(zadetki)}")

korak = max(1, len(zadetki) // max(1, a.odseki))
cela = vej = 0
for t, txt in zadetki[::korak][: a.odseki]:
    clip = os.path.join(tmp, "odsek.wav")
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-ss", str(max(0, t - 0.5)), "-t", "6", "-i", wav, clip], check=True)
    out = subprocess.run(["whisper-cli", "-m", a.model, "-l", "sl", "-bs", "5", "--suppress-regex", ".*[0-9,].*",
                          "--no-timestamps", clip], capture_output=True, text=True, stdin=subprocess.DEVNULL).stdout
    out = " ".join(out.split())
    cela += bool(re.search(r"\b[cz]j?[ie]l(a|ah|e|i|ih|o)\b", out, re.I))
    vej += bool(re.search(r"vej[ie]?c", out, re.I))
    print(f"[{int(t) // 60}:{int(t) % 60:02d}] {txt[:55]}  =>  {out[:140]}")
print(f"Odseki: {cela}× »cela«, {vej}× »vejica« (od {min(a.odseki, len(zadetki))})")
print("SLABO – generiraj znova" if vejica > 1 or vej else "V redu")
