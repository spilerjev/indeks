# Epizoda 4 — Vrednotenje obveznic

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Obveznica je obljuba plačil

- **Izdajatelj** si izposodi denar (je dolžnik), **imetnik** posodi (je upnik).
- **Nominalna vrednost F** (običajno 1.000 €) se vrne ob zapadlosti. **Kuponska mera** je določena ob izdaji in je fiksna; **kupon C** = kuponska mera × F.
- Primer: F = 1.000 €, kupon 5 %, zapadlost 6 let → vsako leto 50 €, v 6. letu še 1.000 € (skupaj 1.050 €).

## Cena obveznice = sedanja vrednost kuponov in glavnice

**P = C · [1 − (1 + r)⁻ⁿ] / r + F / (1 + r)ⁿ** — kuponi so anuiteta, glavnica je enkratni znesek.

Najpomembnejše: **r ni kuponska mera**, ampak **zahtevana donosnost**, ki jo trg danes zahteva za obveznice s podobnim tveganjem. Kupon pove, koliko obveznica plača; r pove, koliko je to danes vredno.

**Lasten primer — 6-letna obveznica s kuponom 5 %:**
- r = 5 %: cena **1.000,00 €** (kupon = zahtevana donosnost → po nominalni vrednosti).
- r = 3,5 %: kuponi 50 · 5,3286 = 266,43 €, glavnica 1.000 / 1,035⁶ = 813,50 € → **1.079,93 €** (premija).
- r = 7 %: kuponi 50 · 4,7665 = 238,33 €, glavnica 666,34 € → **904,67 €** (diskont).

**Pravilo:** kuponska mera > r → cena nad F (**premija**); enaka → cena = F; manjša → cena pod F (**diskont**). Cena in zahtevana donosnost se vedno gibljeta v **nasprotni smeri**.
- Pri premiji kupiš »preveč dober« kupon, zato plačaš več; pri diskontu dobiš del donosa kot razliko do 1.000 € ob zapadlosti.
- Ko r zraste s 3,5 % na 7 %, glavnica izgubi več (−18 %) kot kuponi (−10,5 %): najbolj oddaljen denarni tok je najbolj občutljiv.

## Posebne vrste

- **Brezkuponska obveznica**: edino plačilo je glavnica. P = F / (1 + y)ⁿ. Pri pozitivni donosnosti se vedno prodaja z diskontom. Primer: 4 leta, donosnost 4,5 % → 1.000 / 1,045⁴ = **838,56 €**.
- **Obveznica brez zapadlosti** (samo kuponi): **P = C / r**. Primer: kupon 45 €, r = 5 % → **900 €**.

## Donosnost do dospetja (YTM)

- **YTM** je diskontna stopnja, pri kateri je sedanja vrednost vseh plačil enaka **tržni ceni**. Ceno poznamo, iščemo donosnost (s poskušanjem ali s kalkulatorjem).
- **Lasten primer:** 3-letna obveznica s kuponom 4 % stane 960 €. YTM je približno **5,48 %**: višja od kupona, ker se obveznica prodaja z diskontom.
- **Tekoča donosnost** = letni kupon / cena = 40 / 960 = **4,17 %**. Ne upošteva dobička ob zapadlosti (od 960 do 1.000 €), zato je pri diskontu nižja od YTM, pri premiji pa višja.
- **Polletni kuponi:** kupon delimo z 2, zahtevano donosnost z 2, število obdobij pomnožimo z 2. Primer: kupon 6 % polletno (30 €), 4 leta (8 polletij), zahtevana donosnost 7 % (3,5 % na polletje) → **965,63 €**.

## Čista in polna cena

- Na tečajnici je **čista cena** (brez natečenih obresti), v odstotkih nominalne vrednosti (98,50 pomeni 985 €).
- Kupec plača **polno ceno** = čista cena + **natečene obresti** = kupon × delež obdobja od zadnjega kupona.
- Primer: letni kupon 60 €, od zadnjega kupona so minili 3 meseci → natečene obresti 60 · 3/12 = **15 €**. Te pripadajo prodajalcu za čas, ko je imel obveznico; celoten naslednji kupon pa dobi kupec.

## Zakaj se cene spreminjajo: obrestno in kreditno tveganje

**Obrestno tveganje** — ko obrestne mere zrastejo, cene obstoječih obveznic padejo. Večje je pri:
- **daljši zapadlosti** (oddaljena plačila se diskontirajo z višjo potenco);
- **nižjem kuponu** (večji del vrednosti je v oddaljeni glavnici).

**Lasten primer:** obveznici s kuponom 3 %, zahtevana donosnost zraste s 3 % na 4 %:
- 2-letna: 1.000 → 981,14 € (**−1,9 %**);
- 15-letna: 1.000 → 888,82 € (**−11,1 %**).
Tudi državna obveznica z odlično boniteto ni brez tveganja, če jo prodaš pred zapadlostjo.

**Kreditno tveganje** — tveganje, da izdajatelj ne bo plačal.
- **Bonitetne ocene:** od AAA navzdol; do BBB− je **investicijski razred**, nižje je špekulativni. Nižja ocena → višja zahtevana donosnost.
- **Lasten primer:** 5-letna obveznica s kuponom 4 %. Država z odlično oceno, r = 3 % → **1.045,80 €**; podjetje s slabšo oceno, r = 5,5 % → **935,95 €**. Enaka obljubljena plačila, a višja zahtevana donosnost pomeni nižjo ceno.
- Razlika v donosnosti do najvarnejše obveznice je **pribitek** (premija za kreditno tveganje).

## Trajnostne obveznice

- **Zelene** (izkupiček za okoljske projekte), **socialne**, **trajnostne** in **vezane na trajnostne cilje**: pri slednjih se kupon zviša, če izdajatelj cilja ne doseže, zato imetnik takrat dobi več.
- Zelene obveznice imajo lahko nekoliko nižjo donosnost (**zelena premija**), ker jih vlagatelji radi kupujejo; vrednotimo jih z isto formulo.
