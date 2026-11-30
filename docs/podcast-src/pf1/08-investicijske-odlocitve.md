# Epizoda 8 — Investicijske odločitve: NPV, IRR in denarni tok

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Zakaj so investicije tako pomembne

Investicije odločajo o rasti in preživetju podjetja, so velike, dolgoročne in negotove. Presojamo jih po tem, **kako spremenijo vrednost podjetja**; sprememba vrednosti je NPV projekta.

## Lasten primer, ki gre skozi vso epizodo

Zahtevana donosnost 9 %; v tisoč €:

| Leto | X (pozni donosi) | Y (zgodnji donosi) |
|---|---|---|
| 0 | −200 | −200 |
| 1 | 40 | 170 |
| 2 | 80 | 50 |
| 3 | 150 | 20 |
| vsota donosov | 270 | 240 |

## Neto sedanja vrednost (NPV)

**NPV = −I₀ + Σ CFₜ / (1 + r)ᵗ**
- X: −200 + 36,70 + 67,33 + 115,83 = **19,86**; Y: −200 + 155,96 + 42,08 + 15,44 = **13,49**.
- NPV > 0 → projekt poveča vrednost → sprejmemo. Neodvisna projekta: oba. Izključujoča: **X**, ker ima višjo NPV.
- NPV upošteva velikost, časovno razporeditev, tveganje in vse denarne tokove; je v evrih, zato se NPV projektov seštevajo. **Je edini povsem zanesljiv kriterij.**

## Notranja stopnja donosa (IRR)

- IRR je diskontna stopnja, pri kateri je **NPV = 0**. Sprejmemo, če je IRR višja od zahtevane donosnosti.
- X: IRR ≈ **13,5 %**; Y: IRR ≈ **14,5 %**. IRR bi izbrala **Y**, NPV pa **X** — kriterija si nasprotujeta!
- Zakaj: profila NPV se sekata pri približno **12,2 %** (Fisherjeva točka). Pod to stopnjo je boljši X (pozni donosi so pri nizki diskontni stopnji vredni več), nad njo Y. Pri naših 9 % odloča NPV: **X**.
- Slabosti IRR: predpostavlja reinvestiranje donosov po IRR (nerealno), pri tokovih, ki večkrat spremenijo predznak, ima lahko več rešitev, pri izključujočih projektih različne velikosti ali časovne razporeditve lahko izbere slabšega.

## Popravljena IRR (MIRR)

- Donose obrestujemo **po zahtevani donosnosti** do konca projekta, nato: **MIRR = (FV donosov / I₀)^(1/n) − 1**.
- X: 40 · 1,09² + 80 · 1,09 + 150 = 284,72 → MIRR = **12,5 %**; Y: 276,48 → **11,4 %**. MIRR razvrsti enako kot NPV.

## Doba povračila in indeks donosnosti

- **Doba povračila:** X: po dveh letih je povrnjenih 120, manjka 80 od 150 → **2,53 leta**; Y: po prvem letu manjka 30 od 50 → **1,6 leta**. Ne upošteva časovne vrednosti in tokov po povračilu; **diskontirana doba povračila** odpravi prvo slabost.
- **Indeks donosnosti PI** = SV donosov / I₀ = 1 + NPV / I₀: X **1,10**, Y **1,07**. Uporaben, kadar je kapitala malo; pri projektih različne velikosti ni zanesljiv.
- **Sklep:** odločamo po NPV, drugi kriteriji dajo dodatne informacije.

## Neenaka življenjska doba

Če se izključujoča projekta po izteku ponovita, NPV neposredno ni primerljiva. Pomagamo si z **enakovredno letno anuiteto (EAA)** = NPV / anuitetni faktor ali z verigo ponovitev.
- Lasten primer pri 9 %: stroj C (2 leti): −100, 65, 65 → NPV **14,34**, EAA **8,15**; stroj D (4 leta): −100, 35 × 4 → NPV **13,39**, EAA **4,13**. C, ponovljen čez dve leti, da NPV **26,41** → izberemo **C**.

## Denarni tok investicije

- Kriterije računamo iz **denarnega toka**, ne iz dobička. Amortizacija ni izdatek, zmanjša pa davek.
- Denarni tok iz poslovanja = (prihodki − stroški − amortizacija) · (1 − t) + amortizacija. Primer: prihodki 300, stroški 180, amortizacija 60, davek 22 % → (60 · 0,78) + 60 = **106,8**.
- Upoštevamo le **dodatne (inkrementalne)** denarne tokove: kaj se spremeni, če projekt izvedemo.

| Postavka | Ali jo upoštevamo? |
|---|---|
| že plačana tržna raziskava (nepovratni strošek) | **ne** |
| lastna stavba, ki bi jo sicer oddali (oportunitetni strošek) | **da** |
| manjša prodaja obstoječih izdelkov (kanibalizacija) | **da** |
| obresti in dividende (stroški financiranja) | **ne** — že v zahtevani donosnosti |
| povečanje zalog in terjatev (neto obratni kapital) | **da** — odliv na začetku, priliv na koncu |

- Tri skupine denarnih tokov: na začetku (izdatek in obratni kapital), med poslovanjem (denarni tok iz poslovanja) in na koncu (prodaja opreme po davkih, sprostitev obratnega kapitala).
- Doslednost pri inflaciji: nominalni denarni tokovi z nominalno zahtevano donosnostjo.
- Ocene so pogosto preveč optimistične, zato finančni direktor preverja predpostavke in tveganja.
