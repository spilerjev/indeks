/* mikro k12: zapiski za 1. kolokvij (pogl. 1-4) in 2. kolokvij (pogl. 5-7). Integracija jih prezrcali v izpitni del. */

const CH4 = `## 4 · Posameznikovo in tržno povpraševanje

### Od optimuma potrošnika do krivulje povpraševanja (PCC)

- Izhodišče je optimum potrošnika (razdelek o obnašanju potrošnikov): premica cene se dotika najvišje dosegljive indiferenčne krivulje, MRS = Px/Py.
- Spreminjamo **samo ceno dobrine X**; dohodek M, cena Y in okusi ostanejo enaki (ceteris paribus). Premica cene se suče okoli presečišča z osjo Y (M/Py se ne spremeni).
- **Krivulja cena-potrošnja (PCC)** poveže optimalne košarice, ki jih potrošnik izbere pri različnih cenah X.
- Iz vsake točke PCC preberemo par (Px, X) in ga prenesemo v nov graf: tako nastane **krivulja posameznikovega povpraševanja** po X.
- Dve lastnosti krivulje povpraševanja:
  - vzdolž nje se raven koristnosti spreminja: nižja cena pomeni višjo dosegljivo indiferenčno krivuljo;
  - vsaka njena točka je optimum, zato v vsaki velja MRS = Px/Py. Ko Px pada, pada tudi MRS: za dodatno enoto je potrošnik pripravljen dati vse manj.
- Naklon PCC (X na vodoravni osi) izdaja elastičnost povpraševanja po X:

| Ko Px pada, poraba Y ... | izdatki za X | povpraševanje po X |
|---|---|---|
| raste (PCC narašča) | padajo | neelastično |
| se ne spremeni (PCC vodoravna) | so stalni | enotsko elastično (E = −1) |
| pada (PCC pada) | rastejo | elastično |

- Razlog: dohodek je stalen, zato vsak evro, ki ga potrošnik prihrani pri Y, porabi za X in obratno.

> **Zgled (PCC pri U = X·Y).** M = 80 €, Py = 4 €. Pri U = X·Y gre za vsako dobrino polovica dohodka: X = M/(2Px), Y = M/(2Py) = 80/8 = 10. Pri Px = 2 je X = 20, pri Px = 4 je X = 10, pri Px = 8 je X = 5; Y ostane 10. PCC je vodoravna premica Y = 10, povpraševanje X = 40/Px, izdatki za X so vedno 40 € (E = −1 povsod).

### Sprememba dohodka: ICC in Engelova krivulja

- Cene so stalne, spreminja se dohodek: premica cene se premika **vzporedno** (naklon −Px/Py ostane).
- **Krivulja dohodek-potrošnja (ICC)** poveže optimume pri različnih dohodkih.
- **Engelova krivulja** prikazuje, koliko dobrine potrošnik kupi pri posameznem dohodku (dohodek je običajno na navpični osi, količina na vodoravni).

| Oblika | Pomen |
|---|---|
| ICC narašča, Engelova krivulja narašča | dobrina je normalna (E_M > 0) |
| ICC se zavije proti osi druge dobrine, Engelova krivulja se zavije nazaj | dobrina je (od tega dohodka naprej) inferiorna (E_M < 0) |

- Ista dobrina je lahko pri nizkih dohodkih normalna, pri visokih pa inferiorna (Engelova krivulja najprej raste, nato se obrne).
- Pri dveh dobrinah ne moreta biti obe inferiorni: z večjim dohodkom mora potrošnik kupiti več vsaj ene od njiju, sicer dohodka ne bi porabil.
- Rast dohodka pri normalni dobrini premakne krivuljo povpraševanja v desno, pri inferiorni v levo.

> **Zgled (Engelova krivulja).** U = X·Y³, Px = 2 €. Za X gre 1/(1 + 3) = 1/4 dohodka: X = M/(4 · 2) = M/8. Pri M = 400 € je X = 50, pri M = 800 € je X = 100. Engelova krivulja je premica M = 8X skozi izhodišče, dohodkovna elastičnost je povsod 1.

### Učinek substitucije in učinek dohodka

- Sprememba cene ima dva hkratna učinka na kupljeno količino:
  - **učinek substitucije**: dobrina postane relativno cenejša (ali dražja) od drugih, potrošnik jo nadomesti z drugimi oziroma z njo nadomesti druge. Vedno deluje **nasproti** spremembi cene.
  - **učinek dohodka**: nižja cena poveča realni dohodek (kupno moč), višja ga zmanjša. Smer je odvisna od vrste dobrine.
- Učinek dohodka je tem večji, čim večji del dohodka potrošnik porabi za dobrino.

| Dobrina (cena pade) | učinek substitucije | učinek dohodka | skupni učinek |
|---|---|---|---|
| normalna | več | več | več (krivulja D pada) |
| inferiorna, ne Giffenova | več | manj, a šibkejši | več (krivulja D pada) |
| Giffenova | več | manj in močnejši | manj (krivulja D raste) |

- **Giffenova dobrina** mora biti inferiorna, ni pa vsaka inferiorna dobrina Giffenova.
- Kako ločimo oba učinka (kompenzacija dohodka):
  - **Hicks**: dohodek prilagodimo tako, da potrošnik ob novih cenah ostane na **prvotni indiferenčni krivulji**;
  - **Slutsky**: dohodek prilagodimo tako, da si ob novih cenah lahko kupi **prvotno košarico**: M' = M + X₀ · ΔPx.
- Slutskyjeva kompenzacija je lažja za izračun (ne potrebujemo ravni koristnosti), a potrošnika pusti na prvotni ali celo nekoliko višji indiferenčni krivulji, ker prvotna košarica pri novih cenah ni več optimalna. Skupni učinek je pri obeh enak, razlikuje se le razdelitev.

> **Zgled (podražitev, Slutsky in Hicks).** U = X·Y, M = 200 €, Py = 5 €, Px zraste z 2 € na 8 €. Prej: X₀ = 200/4 = 50, Y₀ = 200/10 = 20, U₀ = 1000. Potem: X₁ = 200/16 = 12,5 (skupni učinek −37,5).
> Slutsky: M' = 200 + 50 · 6 = 500 €, X_S = 500/16 = 31,25 → substitucija −18,75, dohodek −18,75.
> Hicks: ob novih cenah velja Y/X = 8/5, zato X · 1,6X = 1000 → X_H = 25 (Y = 40, stane 8 · 25 + 5 · 40 = 400 €) → substitucija −25, dohodek −12,5.
> Slutsky potrebuje 500 €, Hicks le 400 €: Slutskyjev potrošnik je nekoliko na boljšem.

### Tržno povpraševanje

- Tržno povpraševanje po zasebni dobrini dobimo z **vodoravnim seštevanjem**: pri vsaki ceni seštejemo količine vseh kupcev.
- Kupec, ki pri dani ceni ne kupuje, prispeva 0 (negativnih količin ni). Zato ima tržna krivulja **lome** pri cenah, kjer se pridruži nov kupec, in ni nujno premica, čeprav so posamezne krivulje premice.
- Tržna krivulja pada, ker padajo vse posamezne. Premakne se v desno, ko na trg pride več kupcev, nanjo pa vplivajo isti dejavniki kot na posameznike (dohodki, cene drugih dobrin, pričakovanja, okusi).
- n enakih kupcev s q = a − bP: Q = n·a − n·b·P. Pri dani ceni je tržna elastičnost enaka posameznikovi, ker se količina in naklon povečata n-krat.

> **Zgled (vodoravna vsota).** q₁ = 30 − 3P (kupuje pri P < 10), q₂ = 18 − P (kupuje pri P < 18). Za 10 ≤ P ≤ 18 kupuje le drugi: Q = 18 − P (pri P = 12 je Q = 6). Za P < 10 kupujeta oba: Q = 48 − 4P (pri P = 6 je Q = 24). Lom je pri P = 10 in Q = 8.

### Potrošnikov presežek

- Za posamezno enoto: najvišja cena, ki bi jo kupec zanjo še plačal (višina krivulje D pri tej enoti), minus cena, ki jo dejansko plača.
- Za vse kupljene enote: **ploščina pod krivuljo povpraševanja in nad tržno ceno** (do kupljene količine). Pri nelinearni krivulji velja enako - računamo ploščino.
- Agregatni presežek = vsota presežkov vseh kupcev na trgu.
- Zakaj je pomemben: meri korist, ki jo imajo kupci od menjave na trgu; skupaj z dobičkom (presežkom) proizvajalcev omogoča primerjavo tržnih struktur in ukrepov države.
- Podražitev presežek zmanjša dvakrat: kupec plača več za enote, ki jih še kupuje (pravokotnik), in izgubi enote, ki jih ne kupi več (trikotnik).

> **Zgled (presežek po enotah in s premico).** Kupec je za zaporedne enote pripravljen plačati 15, 13, 11, 9 in 7 €, cena je 8 €. Kupi 4 enote (peta mu je vredna le 7 €), presežek je 7 + 5 + 3 + 1 = 16 €. Pri premici Q = 60 − 2P in P = 10 je Q = 40, najvišja cena (pri Q = 0) je 30, presežek pa (30 − 10) · 40/2 = 400 €.

### Cenovna elastičnost: ločna in točkovna

- **Ločna (sredinska) elastičnost** se uporablja, ko imamo dve opazovanji (diskretni podatki):
  - E = [(Q₂ − Q₁) / ((Q₁ + Q₂)/2)] / [(P₂ − P₁) / ((P₁ + P₂)/2)] = (ΔQ/ΔP) · (P₁ + P₂)/(Q₁ + Q₂).
  - Če bi delili z začetnimi vrednostmi, bi podražitev in pocenitev med istima točkama dali različna rezultata; povprečje da en sam, simetričen koeficient.
- **Točkovna elastičnost** se uporablja, ko poznamo funkcijo povpraševanja: E = (dQ/dP) · (P/Q).
  - Pri premici Q = a − bP je dQ/dP = −b povsod enak, E = −b · P/Q pa se spreminja: zgoraj je povpraševanje elastično, spodaj neelastično, na sredini E = −1.

> **Zgled (trije izračuni na istih podatkih).** Cena zraste s 4 na 6 €, količina pade s 50 na 30. Z začetnimi vrednostmi: (−20/50)/(2/4) = −0,8. S končnimi: (−20/30)/(2/6) = −2. Ločna: (−20/40)/(2/5) = −1,25 - ena vrednost, ki ne zavisi od smeri spremembe.

### Elastičnost, celotni in mejni prihodek

- Celotni prihodek prodajalcev = izdatki kupcev: TR = P · Q.
- Mejni prihodek: MR = dTR/dQ = P + Q · dP/dQ = **P · (1 + 1/E)**.

| Elastičnost | MR | Kaj poveča TR |
|---|---|---|
| E < −1 (elastično) | MR > 0 | nižja cena |
| E = −1 (enotsko) | MR = 0 | TR je največji |
| −1 < E ≤ 0 (neelastično) | MR < 0 | višja cena |

- Pri linearni inverzni funkciji P = a − bQ je MR = a − 2bQ; MR = 0 pri polovici količinskega odseka, kjer je E = −1.
- Od česa je odvisna cenovna elastičnost: število in bližina substitutov, delež dobrine v proračunu (zanemarljiv delež - neelastično), čas za prilagoditev (dolgoročno bolj elastično).
- Poslovna uporaba: na delu trga z neelastičnim povpraševanjem prihodek poveča podražitev, na delu z elastičnim pa pocenitev.

> **Zgled (MR iz elastičnosti).** Pri P = 20 € in E = −2,5 je MR = 20 · (1 − 0,4) = 12 €: dodatna prodana enota prinese 12 €. Pri P = 20 € in E = −0,8 je MR = 20 · (1 − 1,25) = −5 €: dodatna enota prihodek zmanjša.

### Dohodkovna in križna elastičnost

- Dohodkovna: E_M = (dQ/dM) · (M/Q); ločna: (Q₂ − Q₁)/(M₂ − M₁) · (M₂ + M₁)/(Q₂ + Q₁).

| E_M | Dobrina | Delež dohodka za dobrino, ko dohodek raste |
|---|---|---|
| E_M < 0 | inferiorna | pada (količina pada) |
| 0 < E_M < 1 | normalna, nujna | pada (izdatki rastejo počasneje od dohodka) |
| E_M > 1 | normalna, luksuzna | raste |

- Križna: E_xy = (dQx/dPy) · (Py/Qx), ločna enako kot zgoraj s Py namesto M. E_xy > 0 substituta, E_xy < 0 komplementa, E_xy = 0 nepovezani dobrini.

> **Zgled (ločna dohodkovna).** Dohodek zraste s 1.000 na 1.400 €, poraba s 20 na 30 enot: (10/400) · (2.400/50) = 0,025 · 48 = 1,2 > 1 → luksuzna dobrina.

### Kako ločiš in tipične pasti

- PCC (spreminja se cena, premica se suče) ≠ ICC (spreminja se dohodek, premica se premakne vzporedno).
- Krivulja povpraševanja (cena - količina) ≠ Engelova krivulja (dohodek - količina).
- Inferiorna ≠ Giffenova: o Giffenovi dobrini odloča velikost učinka dohodka ob spremembi cene.
- Naklon premice povpraševanja ni elastičnost: naklon je stalen, elastičnost se spreminja.
- Tržno povpraševanje seštevamo vodoravno (količine pri isti ceni), nikoli cen pri isti količini.
`;

const CH5 = `## 5 · Proizvodnja

### Proizvodnja in produkcijska funkcija

- **Proizvodnja** je dejavnost, ki ustvarja korist: sedanjo (dobrine za končno potrošnjo, npr. stanovanje) ali bodočo (investicijske dobrine, npr. stroj, s katerim bomo proizvajali pozneje).
- Proizvodnja spreminja **inpute** (delo, zemlja, kapital) v **outpute** (proizvode in storitve).
- **Produkcijska funkcija** Q = f(K, L) pove, koliko je **največ** mogoče proizvesti z dano kombinacijo dela L in kapitala K pri dani tehnologiji.
- **Tehnologija** je nabrano znanje o tem, kako inpute spremeniti v outpute. Nova tehnologija premakne produkcijsko funkcijo (z istimi inputi več proizvoda).
- Enak obseg je praviloma mogoče doseči z več kombinacijami dejavnikov; katero podjetje izbere, je odvisno od cen dejavnikov (glej razdelek o stroških).

### Kratko in dolgo obdobje

- **Stalni (fiksni) dejavniki**: njihove količine v opazovanem obdobju ni mogoče spremeniti (npr. prostori v dolgoročnem najemu, velika strojna oprema). **Spremenljivi dejavniki**: količino lahko prilagajamo (npr. število ur dela, material).
- **Kratko obdobje**: vsaj en dejavnik je stalen, tehnologija je dana. **Dolgo obdobje**: vsi dejavniki so spremenljivi, podjetje lahko zgradi nov obrat ali zamenja en dejavnik z drugim.
- V tabeli produkcijske funkcije kratko obdobje dobimo tako, da en dejavnik držimo na stalni ravni in beremo eno vrstico (ali stolpec); dolgo obdobje pomeni, da se lahko premikamo po vsej tabeli.

### Celotni, mejni in povprečni proizvod

- **Celotni proizvod** TP = Q pri dani količini spremenljivega dejavnika.
- **Mejni proizvod** MPL = ΔQ/ΔL (oziroma odvod dQ/dL): koliko proizvoda prinese dodatna enota dela.
- **Povprečni proizvod** APL = Q/L: proizvod na enoto dela (na delavca).
- **Zakon o padajočem donosu**: če k stalnim dejavnikom dodajamo vedno enake količine enega spremenljivega dejavnika, začne njegov mejni proizvod od neke točke naprej padati. Velja v kratkem obdobju.
- Zakaj MPL najprej raste: delitev dela, specializacija, delavci si pomagajo. Zakaj nato pada: na stalno opremo in prostor pride vse več delavcev, ki si začnejo biti v napoto.

| Mejni proizvod | Oblika krivulje TP |
|---|---|
| MPL raste | TP narašča vse hitreje (konveksna) |
| MPL je največji | prevoj krivulje TP |
| MPL pada, a je pozitiven | TP narašča vse počasneje (konkavna) |
| MPL = 0 | TP je največji |
| MPL < 0 | TP pada |

- Na grafu TP: **MPL = naklon tangente**, **APL = naklon premice iz izhodišča** do točke na krivulji. APL je največji, kjer se premica iz izhodišča krivulje TP ravno dotakne - tam sta naklona enaka, torej MPL = APL.
- Povezava MPL in APL: MPL > APL → APL raste; MPL < APL → APL pada; MPL = APL v maksimumu APL. Največji APL je pri večjem L kot največji MPL.

> **Zgled (TP, MP, AP).** Kapital je stalen, Q = 9L² − 0,5L³. MPL = 18L − 1,5L², APL = 9L − 0,5L².
> Največji MPL: 18 − 3L = 0 → L = 6, MPL = 108 − 54 = 54 (prevoj TP, od tu velja zakon o padajočem donosu).
> Največji APL: 9 − L = 0 → L = 9, APL = 81 − 40,5 = 40,5; MPL(9) = 162 − 121,5 = 40,5 = APL.
> Največji Q: MPL = 0 → L = 12, Q = 1296 − 864 = 432.

### Izokvanta in MRTS

- **Izokvanta** (krivulja enakega proizvoda) poveže vse kombinacije K in L, s katerimi proizvedemo enak Q. Zemljevid izokvant: bolj oddaljena izokvanta = večji Q.
- Izokvanta pada: če zmanjšamo K, moramo dodati L, da ohranimo Q (oba mejna proizvoda sta pozitivna). Izokvanti se ne sekata.
- **Mejna stopnja tehnične nadomestljivosti**: MRTS_L = −ΔK/ΔL - za koliko lahko zmanjšamo K, ko dodamo enoto L, da Q ostane enak. Je absolutni naklon izokvante.
- Ker vzdolž izokvante velja MPL · ΔL + MPK · ΔK = 0, je **MRTS_L = MPL/MPK**.
- Vzdolž konveksne izokvante (več L, manj K) MRTS pada: MPL pada, MPK raste.
- Cobb-Douglas Q = A · K^α · L^β: MPL/MPK = (β/α) · (K/L).

| Primer | Izokvanta | MRTS |
|---|---|---|
| Cobb-Douglas | konveksna | pada vzdolž izokvante |
| popolni substituti Q = aK + bL | premica | stalna, b/a |
| stalno razmerje Q = min(K/a, L/b) | oblika črke L | 0 ali neskončno |

> **Zgled (MRTS).** Q = 4 · L^0,5 · K^0,25 pri L = 12 in K = 9: MRTS_L = (0,5/0,25) · (9/12) = 1,5. Dodatna ura dela nadomesti 1,5 enote kapitala.

### Merilo proizvodnje in donosi obsega

- **Povečanje merila**: vse dejavnike povečamo v istem razmerju t (t > 1). Gre za dolgo obdobje.
- **Donosi obsega** povedo, kako se ob tem odzove proizvod:

| Če velja | Donosi obsega | Cobb-Douglas |
|---|---|---|
| Q(tK, tL) > t · Q(K, L) | naraščajoči | α + β > 1 |
| Q(tK, tL) = t · Q(K, L) | konstantni | α + β = 1 |
| Q(tK, tL) < t · Q(K, L) | padajoči | α + β < 1 |

- Koeficient A na donose obsega ne vpliva. Q = aK + bL in Q = min(K/a, L/b) imata konstantne donose, Q = a√K + b√L padajoče.
- Na zemljevidu izokvant (izokvante za Q, 2Q, 3Q na žarku iz izhodišča): razmiki se manjšajo pri naraščajočih, so enaki pri konstantnih in se večajo pri padajočih donosih.
- **Zakon o padajočem donosu ≠ padajoči donosi obsega.** Prvi govori o enem spremenljivem dejavniku v kratkem obdobju, drugi o vseh dejavnikih hkrati v dolgem. Oboje lahko velja hkrati z naraščajočimi donosi obsega.

> **Zgled (padajoči MPL, a naraščajoči donosi obsega).** Q = K^0,8 · L^0,8. MPL = 0,8 · K^0,8 · L^(−0,2) z rastjo L pada (zakon o padajočem donosu), vsota eksponentov 1,6 > 1 pa pomeni naraščajoče donose obsega: podvojitev K in L poveča Q 2^1,6 = 3,03-krat.

### Pasti

- MRTS vedno preberi glede na os: MRTS_L = MPL/MPK, MRTS_K je obratna vrednost.
- Maksimum TP (MPL = 0) ni optimum podjetja; ta je odvisen tudi od cen (stroškov).
- Koeficient pred funkcijo (npr. 3 v 3K^⅓L^½) ne spremeni donosov obsega.
`;

const CH6 = `## 6 · Stroški

### Ekonomski in računovodski stroški

- **Stroški** so denarni izraz porabe proizvodnih dejavnikov: cena inputa × količina (npr. w · L za delo, r · K za kapital).
- **Računovodski (eksplicitni) stroški**: dejanska plačila (plače, material, najemnine, energija).
- **Ekonomski stroški** = eksplicitni + **implicitni (oportunitetni)** stroški: vrednost najboljše opuščene alternative za vire, ki jih podjetje že ima (lastnikovo delo, lasten kapital in prostor).
- Zato so ekonomski stroški večji (ali enaki), ekonomski dobiček pa manjši od računovodskega.

> **Zgled (dva pogleda na dobiček).** Lastnica pekarne ima letno 90.000 € prihodkov in 60.000 € eksplicitnih stroškov. Drugje bi kot zaposlena zaslužila 25.000 €, njenih 50.000 € lastnega kapitala pa bi prineslo 4 % = 2.000 €. Računovodski dobiček: 30.000 €. Ekonomski dobiček: 30.000 − 25.000 − 2.000 = 3.000 €.

### Kratkoročni stroški

- **Stalni stroški (FC)** nastanejo ne glede na obseg (tudi pri Q = 0): FC = TC(Q = 0). **Spremenljivi stroški (VC)** se spreminjajo z obsegom. TC = FC + VC.
- Krivulji TC in VC sta vzporedni; navpična razdalja med njima je pri vsakem Q enaka FC.
- **Mejni stroški**: MC = ΔTC/ΔQ = ΔVC/ΔQ (odvod). Fiksni stroški nanje ne vplivajo.
- **Povprečni stroški**: AFC = FC/Q (z obsegom ves čas pada), AVC = VC/Q, ATC = TC/Q = AFC + AVC. Ko Q raste, AFC gre proti nič, zato se ATC približuje AVC.
- Povezava mejnih in povprečnih: MC < AVC → AVC pada; MC > AVC → AVC raste; MC = AVC v minimumu AVC. Enako za ATC. Po vrsti glede na Q: najprej minimum MC, nato minimum AVC, nato minimum ATC.
- Povezava s proizvodnjo (en spremenljiv dejavnik, plača w): **MC = w/MPL**, **AVC = w/APL**. Največji MPL ustreza najnižjemu MC, največji APL najnižjemu AVC. Dokler MPL raste, MC pada (TC narašča vse počasneje).

| Ukrep | Premakne se | Ostane |
|---|---|---|
| pavšalni znesek (taksa, fiksni davek) | FC, AFC, ATC | VC, MC, AVC |
| davek na enoto t | VC, MC, AVC, ATC (navzgor za t) | FC, AFC |

> **Zgled (krivulje stroškov).** VC = Q³ − 9Q² + 40Q, FC = 108. MC = 3Q² − 18Q + 40, AVC = Q² − 9Q + 40, ATC = AVC + 108/Q.

| Q | VC | TC | MC | AVC | ATC |
|---|---|---|---|---|---|
| 3 | 66 | 174 | 13 | 22 | 58 |
| 4,5 | 88,875 | 196,875 | 19,75 | 19,75 | 43,75 |
| 6 | 132 | 240 | 40 | 22 | 40 |

> Najnižji MC je pri Q = 3 (MC = 13), najnižji AVC pri Q = 4,5 (AVC = MC = 19,75), najnižji ATC pri Q = 6 (ATC = MC = 40).

### Dolgoročni stroški: optimalna kombinacija dejavnikov

- V dolgem obdobju so vsi dejavniki spremenljivi; dolgo obdobje je **plansko**: podjetje deluje v kratkem, a izbira velikost obrata za prihodnost.
- **Izokosta** (krivulja enakih stroškov): TC = wL + rK → K = TC/r − (w/r) · L. Naklon je −w/r, presečišči sta TC/r in TC/w. Višji TC → vzporedni premik navzven; višja plača w → izokosta se zasuka navznoter okoli presečišča z osjo K.
- Cilj: dani Q proizvesti z najnižjimi stroški (najnižja izokosta, ki se še dotakne izokvante) ali z danimi stroški proizvesti največ. Pogoj je v obeh primerih enak.
- **Optimum (tangenta)**: MRTS = w/r, oziroma **MPL/w = MPK/r** - zadnji evro, porabljen za delo, prinese enako proizvoda kot zadnji evro za kapital.
- Če je MPL/w > MPK/r, se splača zaposliti več dela in manj kapitala (in obratno).
- Posebni primeri: popolni substituti - kotna rešitev, uporabimo le dejavnik z večjim MP na evro; stalno razmerje - oglišče izokvante, LAC = (stroški dejavnikov za eno enoto proizvoda).
- **Krivulja razvoja** (razvojna pot) poveže optimalne kombinacije K in L pri različnih obsegih ob danih cenah dejavnikov.

> **Zgled (Cobb-Douglas).** Q = L^0,5 · K^0,5, w = 10 €, r = 40 €, Q = 100. MRTS = K/L = w/r = 1/4 → L = 4K (krivulja razvoja K = L/4). Q = √(4K · K) = 2K = 100 → K = 50, L = 200. TC = 10 · 200 + 40 · 50 = 4.000 €, povprečni strošek 40 € na enoto.

### Dolgoročne krivulje stroškov

- **LTC**: najnižji stroški za vsak obseg, ko lahko prilagodimo vse dejavnike. **LAC** = LTC/Q, **LMC** = ΔLTC/ΔQ. LMC seka LAC v njenem minimumu.
- **LAC je ovojnica** kratkoročnih krivulj povprečnih stroškov: za vsak obseg pokaže stroške na enoto pri najprimernejši velikosti obrata.
- Zakaj ima LAC obliko črke U: pri majhnem obsegu prednosti specializacije in delitve dela znižujejo stroške na enoto, pri velikem obsegu postane usklajevanje vse težje.

| Donosi obsega | LAC |
|---|---|
| naraščajoči | pada |
| konstantni | vodoravna |
| padajoči | narašča |

### Pasti

- Fiksni stroški ne vplivajo na MC in na odločitev o količini, vplivajo pa na dobiček.
- MC ni povprečje: MC seka AVC in ATC od spodaj v njunem minimumu.
- Ekonomski dobiček 0 ne pomeni, da lastnik nič ne zasluži: pokrit je tudi oportunitetni strošek njegovih virov.
`;

const CH7 = `## 7 · Popolna konkurenca

### Predpostavke in posledice

- Predpostavke: (1) standardiziran, homogen proizvod; (2) veliko kupcev in prodajalcev; (3) popolna mobilnost dejavnikov na dolgi rok - podjetja lahko brez ovir pridejo v panogo ali jo zapustijo; (4) popolna informiranost kupcev in podjetij.
- Posledica (1) in (2): podjetje ne vpliva na ceno, ceno **sprejme** (price taker).
- Posledica (3): na dolgi rok je ekonomski dobiček 0, P = AC.
- Krivulja povpraševanja **za podjetje** je vodoravna pri tržni ceni (popolnoma elastična), krivulja **tržnega** povpraševanja pa pada.

### Prihodki podjetja

- TR = P · Q: premica iz izhodišča z naklonom P.
- AR = TR/Q = P - velja za **vsako** podjetje.
- MR = dTR/dQ = P - velja **samo** za popolnega konkurenta (cena se z obsegom ne spremeni).

### Kratkoročni optimum

- Dobiček π = TR − TC je največji, ko dπ/dQ = 0 → **MR = MC** (velja za vsako podjetje). Pri popolni konkurenci: **P = MC** (potrebni pogoj).
- Če ima P = MC dve rešitvi, je pravi optimum tista, pri kateri MC **narašča** (pri drugi je dobiček najmanjši).
- Inkrementalna analiza: proizvodnjo povečujemo, dokler je MR ≥ MC; ko dodatna enota stane več, kot prinese, nehamo.
- Na grafu TR in TC je dobiček največji tam, kjer je navpična razdalja TR − TC največja: tangenta na TC je vzporedna s TR (MC = P).
- **Zadostni pogoj**: P ≥ AVCmin - cena mora pokriti vsaj spremenljive stroške.

| Cena | Položaj podjetja v kratkem roku |
|---|---|
| P > ATCmin | ekonomski dobiček, (P − ATC) · Q > 0 |
| P = ATCmin | točka preloma, dobiček 0 |
| AVCmin < P < ATCmin | izguba, a manjša od FC - proizvaja |
| P = AVCmin | točka indiferentnosti (zaprtja), izguba = FC |
| P < AVCmin | ne proizvaja, Q = 0, izguba = FC |

> **Zgled (optimum pri dveh cenah).** TC = 64 + 2Q + Q², MC = 2 + 2Q, AVC = 2 + Q (najnižji 2), ATC = 64/Q + 2 + Q (najnižji pri Q = 8, ATC = 18).
> P = 30: 2 + 2Q = 30 → Q = 14, TR = 420, TC = 64 + 28 + 196 = 288, dobiček 132.
> P = 12: Q = 5, TR = 60, TC = 64 + 10 + 25 = 99, izguba 39 < FC = 64 → proizvaja naprej (zapreti bi pomenilo izgubo 64).

### Kratkoročna ponudba

- **Ponudba podjetja** je del krivulje MC nad AVCmin; pod AVCmin je ponudba 0.
- **Ponudba panoge** v kratkem roku je vodoravna vsota ponudb vseh podjetij (pri vsaki ceni seštejemo količine).

> **Zgled (ponudba panoge).** 25 enakih podjetij z MC = 2 + 2Q in AVCmin = 2. Podjetje: q = (P − 2)/2 za P ≥ 2. Panoga: Q = 25 · (P − 2)/2 = 12,5P − 25.

### Dolgo obdobje

- Podjetje lahko spremeni vse dejavnike in velikost obrata; podjetja prosto vstopajo in izstopajo.
- Ekonomski dobiček privabi nova podjetja → ponudba panoge se premakne desno → cena pada. Izguba povzroči izstop → cena raste. Proces se ustavi pri **P = LMC = LACmin**.
- Ekonomski dobiček 0 (ničelna točka dobička) pomeni, da lastnik dobi **normalni donos** - toliko, kot bi kapital prinesel drugje. Zato ne izstopi.
- Podjetja vstopajo, čeprav vedo, da bo dobiček na dolgi rok 0, zaradi dobičkov v kratkem obdobju.
- Dolgoročno ravnotežje: (1) vsa podjetja maksimirajo dobiček (P = LMC); (2) nobeno ne želi vstopiti ali izstopiti (P = LAC); (3) trg je izravnan (ponujena = povpraševana količina).
- Število podjetij: n = tržna količina pri P = LACmin / količina enega podjetja.

> **Zgled (število podjetij).** LTC = q³ − 6q² + 20q, LAC = q² − 6q + 20. Minimum: 2q − 6 = 0 → q = 3, LAC = 9 − 18 + 20 = 11, zato P = 11. Povpraševanje Q = 1.200 − 30P = 870 → n = 870/3 = 290 podjetij.

### Dolgoročna ponudba panoge

- Ne dobimo je s seštevanjem, ker se število podjetij spreminja.

| Panoga | Ko panoga raste | Dolgoročna ponudba SL |
|---|---|---|
| s stalnimi stroški | cene dejavnikov se ne spremenijo | vodoravna pri LACmin |
| z eksternimi disekonomijami | dejavniki se podražijo, stroški vseh podjetij rastejo | naraščajoča |
| z eksternimi ekonomijami | infrastruktura in dobavitelji znižajo stroške | padajoča |

- V vseh treh primerih je dolgoročni ekonomski dobiček 0. Pri stalnih stroških o obsegu panoge odloča povpraševanje, cena ostane LACmin.

### Učinkovitost konkurenčnih trgov

- Cena raciona redke dobrine (zviša se, dokler se ponujena in povpraševana količina ne izenačita) in usmerja dejavnike tja, kjer so najbolj cenjeni.
- **Alokacijska učinkovitost**: P = MC - proizvede se toliko, kolikor kupci cenijo vsaj toliko, kot stane dodatna enota.
- **Proizvodna učinkovitost**: P = LACmin - proizvaja se z najnižjimi stroški na enoto.
- V praksi popolne konkurence skoraj ni. Število podjetij ni ne potreben ne zadosten pogoj zanjo (tudi 10-20 podjetij se lahko dogovori o ceni, malo podjetij pa se lahko obnaša konkurenčno, če je povpraševanje zelo elastično). Ključni sta lahkost in strošek vstopa na trg in izstopa z njega.

### Pasti

- P = MC je potrebni, P ≥ AVCmin zadostni pogoj; pri izgubi gleda podjetje AVC, ne ATC.
- Pri dveh rešitvah P = MC vzemi večjo (MC narašča).
- Ekonomski dobiček 0 ≠ računovodski dobiček 0.
`;

const CH1 = `## 1 · Razmišljati kot ekonomist

### Predmet ekonomije

- **Ekonomski problem**: materialna sredstva (proizvodni dejavniki, dobrine, dohodek) so omejena, potrebe pa ne. Zato se je treba odločati, kaj zadovoljiti in česa ne.
- **Gospodarjenje (ekonomiziranje)** je zavestno odločanje, kako omejena sredstva uporabiti in razporediti med različne rabe, da bi čim bolj pokrili potrebe.
- **Ekonomija** proučuje, kako posamezniki in družba razdeljujejo omejene (redke) vire med alternativne rabe - med sedanjo in prihodnjo potrošnjo ter med posameznike in skupine. Na kratko: znanost o alokaciji redkih resursov.
- **Proste dobrine** so na voljo v izobilju (z njimi ni treba gospodariti, npr. zrak). **Ekonomske (relativno redke) dobrine**: pri ceni 0 bi bilo povpraševanje večje od razpoložljive količine, zato imajo ceno. Relativna redkost se s časom spreminja (z njo tudi cena).

### Ekonomski problem posameznika: premica cene

- Za posameznika je relativno redka dobrina **dohodek (denar)**. Njegov problem prikažemo s **premico cene** (premico alternativnih možnosti potrošnje): Px · X + Py · Y = M.
- Presečišči z osema: M/Px (samo X) in M/Py (samo Y). Naklon: −Px/Py.
- Točke na premici: ves dohodek porabljen. Pod premico: dohodek ni porabljen v celoti. Nad premico: nedosegljivo.
- **Oportunitetni (alternativni) strošek** = količina (vrednost) najboljše alternative, ki se ji odpovemo. Na premici cene je oportunitetni strošek ene enote X enak Px/Py enot Y; oportunitetni strošek Y je obratna vrednost, Py/Px.

> **Zgled (premica cene).** M = 60 €, Px = 3 €, Py = 6 €. Največ X = 20, največ Y = 10, naklon −0,5. Dodatni X stane pol enote Y, dodatni Y dve enoti X.

- Oportunitetni strošek ni le denarni izdatek: pri študiju ali delu vštejemo tudi izgubljeni zaslužek, ne pa stroškov, ki bi jih imeli v vsakem primeru.

> **Zgled (oportunitetni strošek leta študija).** Šolnina 3.000 €, gradivo 500 €, izgubljena plača zaposlitve 18.000 €, hrana 2.400 € (bi jo plačal tudi kot zaposleni). Oportunitetni strošek: 3.000 + 500 + 18.000 = 21.500 €; hrana ni vključena.

### Ekonomski problem družbe: transformacijska krivulja

- Za družbo so omejeni **proizvodni dejavniki**. Delitev: po vlogi v gospodarjenju **delo in proizvodna sredstva**, po generičnem nastanku **zemlja, delo in kapital**.
- **Kapital** v fizičnem smislu je proizvedeno proizvodno sredstvo (stroji, oprema), ki poveča proizvod; v vrednostnem smislu je premoženje, ki prinaša dohodek v obliki obresti.
- **Transformacijska krivulja** prikazuje vse kombinacije dveh dobrin, ki jih gospodarstvo lahko proizvede z vsemi danimi dejavniki in tehnologijo.

| Točka | Pomen |
|---|---|
| na krivulji | učinkovita raba vseh dejavnikov |
| znotraj krivulje | neučinkovito - dejavniki niso polno zaposleni (npr. brezposelnost) |
| zunaj krivulje | pri danih dejavnikih in tehnologiji nedosegljivo |

- Oportunitetni strošek dobrine na vodoravni osi = absolutni naklon krivulje (−dY/dX); med dvema točkama je povprečni oportunitetni strošek ΔY/ΔX.
- Krivulja je **izbočena** (konkavna glede na izhodišče), ker oportunitetni stroški naraščajo: dejavniki so specializirani in niso enako primerni za obe dobrini. Če bi bili povsod enako produktivni, bi bila krivulja premica (stalni oportunitetni stroški).
- **Gospodarska rast** (več dejavnikov, boljša tehnologija) premakne krivuljo navzven; šok v enem sektorju jo zasuka. Država, ki danes nameni več investicijski potrošnji, bo imela pozneje krivuljo bolj oddaljeno od izhodišča.

> **Zgled (krivulja v obliki enačbe).** 4X² + Y² = 400: največ X = 10, največ Y = 20. Oportunitetni strošek X je −dY/dX = 4X/Y. Pri X = 6 je Y = 16 in strošek 24/16 = 1,5 enote Y; pri X = 8 je Y = 12 in strošek 32/12 = 2,67 - narašča. Točka X = 5, Y = 15: 100 + 225 = 325 < 400, torej je znotraj krivulje (neučinkovita).

### Trg, gospodarski sistemi in tržni osebki

- **Naturalno gospodarstvo**: proizvodnja za neposredno lastno porabo, usklajevanje s celovitim planiranjem. **Blagovno gospodarstvo**: delitve dela ne ureja planski organ, temveč trg prek cen.
- **Trg** je stik med kupci in prodajalci, na katerem se določita cena in količina.
- Tržni mehanizem rešuje tri temeljna vprašanja: **kaj in koliko** (odločajo kupci s svojo izbiro), **kako** (konkurenca med proizvajalci), **za koga** (trg proizvodnih dejavnikov, ki določa dohodke).
- Trg ne zagotavlja vedno učinkovitosti, stabilne rasti, enakosti in varstva okolja → **mešano gospodarstvo** (trg in država).
- Tržni osebki: **gospodinjstva** (racionalni potrošniki, želijo čim večje zadovoljstvo, so lastniki dejavnikov in od njih dobivajo dohodke), **podjetja** (zaposlujejo dejavnike, proizvajajo za menjavo, maksimirajo dobiček), **država** (vse javne institucije; da se obnaša racionalno, je »šibka« predpostavka).
- Sektorji: glede na to, kje se ustvari dohodek, **tržni in netržni**; glede na lastnika **zasebni in javni**.
- **Krožni tok**: gospodinjstva dajejo dejavnike podjetjem in dobijo dohodke (plače, najemnine, obresti, dobičke); s temi dohodki kupujejo proizvode, kar so prihodki podjetij. Država pobira davke in plačuje transferje, finančni trgi povezujejo prihranke in posojila.
- **Mikroekonomija** analizira posamezne osebke in trge; **makroekonomija** gospodarstvo kot celoto in ima mikroekonomsko podlago.

### Pasti

- Oportunitetni strošek ene dobrine je obratna vrednost oportunitetnega stroška druge.
- Točka znotraj transformacijske krivulje je dosegljiva, a neučinkovita; zunaj je nedosegljiva.
- Pri oportunitetnem strošku ne štejemo stroškov, ki nastanejo pri vseh možnostih.
`;

const CH2 = `## 2 · Ponudba, povpraševanje, elastičnost

### Trg in konkurenca

- Trg opazujemo za **panogo** - skupino proizvodov (ne podjetij), ki jih kupci vidijo kot večinoma istovrstne.
- Kupci in prodajalci imajo nasprotne interese; med seboj konkurirajo s ceno, pa tudi s kakovostjo in oglaševanjem.
- **Tržno strukturo** določajo: število kupcev in prodajalcev, stopnja diferenciacije proizvodov, mobilnost proizvodnih dejavnikov (kako težak je vstop v panogo).
- **Popolna konkurenca**: veliko kupcev in prodajalcev, homogeno blago, popolna mobilnost dejavnikov, popolna informiranost.

### Povpraševanje in ponudba

- Povpraševanje (D) so vse sile, ki delujejo prek kupcev: Qd = f(P; M, Ps, Pk, pričakovanja, okusi).
- **Zakon o padajočem povpraševanju**: ceteris paribus višja cena zmanjša obseg povpraševanja (dQd/dP ≤ 0).
- Ponudba (S) so vse sile, ki delujejo prek prodajalcev: Qs = f(P; tehnologija, cene inputov, pričakovanja, želja po likvidnosti, zaloge). Obseg ponudbe je naraščajoča funkcija cene.

| Dogodek | Premik |
|---|---|
| rast dohodka (normalna dobrina) | D desno |
| rast dohodka (inferiorna dobrina) | D levo |
| podražitev substituta / komplementa | D desno / D levo |
| kupci pričakujejo podražitev | D desno (danes kupijo več) |
| boljša tehnologija, cenejši inputi | S desno |
| prodajalci pričakujejo podražitev | S levo (prodajo pozneje) |
| prodajalci nujno potrebujejo denar (likvidnost) | S desno |
| sprememba cene same dobrine | gibanje po krivulji, ne premik |

### Ravnotežje in spremembe ravnotežja

- **Ravnotežna cena**: Qs = Qd, sile obeh strani se izenačijo, cena nima težnje po spremembi.
- Cena nad ravnotežno → presežek ponudbe → konkurenca med prodajalci potiska ceno navzdol. Cena pod ravnotežno → presežek povpraševanja → konkurenca med kupci jo dviga.
- **Hkratna premika**: zanesljivo vemo le smer ene spremenljivke.

| D | S | P | Q |
|---|---|---|---|
| desno | desno | ? | gor |
| levo | levo | ? | dol |
| desno | levo | gor | ? |
| levo | desno | dol | ? |

### Cenovna elastičnost povpraševanja

- **Elastičnost** meri občutljivost ene spremenljivke na drugo: E = %ΔX / %ΔY. Cenovna elastičnost povpraševanja: E = %ΔQd / %ΔP = (dQ/dP) · (P/Q).
- Razponi (po absolutni vrednosti): 0 popolnoma neelastično (navpična D), med 0 in 1 neelastično, 1 enotsko (usklajeno) elastično, nad 1 elastično, neskončno popolnoma elastično (vodoravna D).
- Linearna D (Q = a − bP): naklon je povsod enak, elastičnost pa se spreminja; zgornji del je elastičen, spodnji neelastičen, na sredini (Q = a/2) je E = −1. Krivulja Q = k/P ima povsod E = −1.
- **Celotni izdatki** CE = P · Q: pri neelastičnem povpraševanju podražitev CE poveča, pri elastičnem zmanjša, pri enotskem ostanejo enaki.
- Od česa je odvisna elastičnost: število in bližina substitutov, delež v proračunu, čas. Povpraševanje je dolgoročno bolj elastično (navade, s potrošnjo povezane dobrine se spreminjajo počasi).

### Dohodkovna, križna in cenovna elastičnost ponudbe

- **Dohodkovna**: E_M < 0 inferiorna, 0 < E_M < 1 nujna, E_M > 1 luksuzna dobrina. Za večino dobrin je dolgoročno večja kot kratkoročno; izjema so **trajne dobrine** (avtomobili, gospodinjski aparati), pri katerih kratkoročne spremembe dohodka močno vplivajo na nakupe (ciklične panoge).
- **Križna**: E > 0 substituta, E < 0 komplementa, E = 0 nepovezani dobrini.
- **Cenovna elastičnost ponudbe**: E_S = %ΔQs / %ΔP. Ponudba je dolgoročno bolj elastična, ker podjetja potrebujejo čas za povečanje zmogljivosti. Izjema so trajne dobrine, ki jih je mogoče reciklirati: kratkoročno je ponudba odpadnega materiala bolj elastična.

### Vmešavanje države

- **Najvišja (maksimalna) cena** Pmax < P* (npr. neprofitna najemnina): Qd > Qs, primanjkljaj, vrste, črni trg. Prodana količina = Qs.
- **Najnižja (minimalna) cena** Pmin > P* (npr. minimalna plača, odkupna cena pšenice): Qs > Qd, presežek ponudbe. Prodana količina = Qd.
- **Trošarina** t na enoto: med ceno kupca in ceno prodajalca nastane razlika t (Pk − Pp = t), količina pade.
  - Breme se razdeli po elastičnostih: kupci nosijo delež E_S/(E_S + absolutna vrednost E_D). Bolj neelastična stran nosi več.
  - Ni pomembno, ali davek zakonsko odvajajo kupci ali prodajalci - Pk, Pp in Q so enaki.
  - Skrajnosti: navpična ponudba ali vodoravno povpraševanje → vse breme na prodajalcih; navpično povpraševanje ali vodoravna ponudba → vse na kupcih.
  - Davčni prihodek = t · Qt; mrtva izguba = t · (Q* − Qt)/2.
- **Subvencija** na enoto deluje obratno: kupec plača manj, prodajalec dobi več, količina zraste.

> **Zgled (trošarina).** Qd = 120 − 4P, Qs = −30 + 6P → P* = 15, Q* = 60. Elastičnosti v ravnotežju: E_D = −4 · 15/60 = −1, E_S = 6 · 15/60 = 1,5.
> Trošarina 5 € (odvajajo prodajalci): 120 − 4Pk = −30 + 6(Pk − 5) → Pk = 18, Pp = 13, Qt = 48.
> Breme kupcev (18 − 15) · 48 = 144 (60 % = 1,5/2,5), breme prodajalcev (15 − 13) · 48 = 96, davčni prihodek 240, mrtva izguba 5 · 12/2 = 30.
> Najvišja cena 12 €: Qd = 72, Qs = 42 → primanjkljaj 30. Najnižja cena 18 €: Qd = 48, Qs = 78 → presežek 30.

### Pasti

- Premik krivulje (necenovni dejavnik) ≠ gibanje po krivulji (lastna cena).
- Naklon ni elastičnost; pri premici se elastičnost spreminja.
- Ekonomsko breme davka ne določa zakon, ampak elastičnosti.
`;

const CH3 = `## 3 · Obnašanje potrošnikov

### Premica cene (proračunska omejitev)

- Potrošnik izbira v dveh korakih: (1) kaj si lahko privošči - premica cene, (2) kaj ima najraje - preference.
- Px · X + Py · Y = M → Y = M/Py − (Px/Py) · X. Naklon −Px/Py, presečišči M/Px in M/Py.
- **Sprememba cene** ene dobrine premico **zasuka** okoli presečišča z osjo druge dobrine (pocenitev X navzven). **Sprememba dohodka** jo **vzporedno premakne**.
- **Realni dohodek** je kupna moč. Če se dohodek in obe ceni spremenijo za enak odstotek, se premica ne premakne in realni dohodek je enak. Če se ena cena zniža, druga pa zviša, se nova premica s staro seka: nekatere košarice postanejo dosegljive, druge ne, zato realni dohodek ne zraste ali pade enoznačno.

### Preference in indiferenčne krivulje

- Predpostavke: **popolnost** (zna primerjati vsako dvojico košaric), **tranzitivnost**, **»več je bolje kot manj«** (nenasičenost).
- **Indiferenčna krivulja** poveže košarice, ki jih potrošnik ceni enako. Pada (za več ene dobrine se mora odpovedati drugi), se ne seka z drugimi (to bi kršilo tranzitivnost), višja krivulja pomeni večjo koristnost.
- **Ordinalno razvrščanje**: vemo le vrstni red košaric, ne pa, za koliko je ena boljša. Zato vsaka funkcija koristnosti, ki ohrani vrstni red (npr. U = X · Y in V = 3X · Y + 10), opisuje iste preference in ima isto MRS.
- Funkcija koristnosti U(X, Y) je »hrib« v treh razsežnostih; indiferenčne krivulje so njegove vrstnice (prerezi na enaki višini).
- **MRS** (mejna stopnja nadomestljivosti): koliko Y se potrošnik odpove za dodatno enoto X ob enaki koristnosti; absolutni naklon indiferenčne krivulje; MRS = MUx/MUy. Vzdolž konveksne krivulje pada.
- Dva potrošnika: tisti, ki ima pri isti košarici bolj strmo krivuljo (X na vodoravni osi), X ceni bolj - ima večjo MRS_X.

| Preference | Indiferenčne krivulje | MRS | Opomba |
|---|---|---|---|
| običajne (Cobb-Douglas) | konveksne | pada | notranji optimum |
| popolna substituta | premice | stalna | pogosto kotna rešitev |
| popolna komplementa | oblika črke L | 0 ali neskončno | »več je bolje« ne velja za eno samo dobrino |
| ena nevtralna dobrina | navpične ali vodoravne premice | 0 ali neskončno | »več je bolje« ne velja za nevtralno dobrino |

### Optimalna potrošna izbira

- Optimum mora ležati (1) na premici cene in (2) na najvišji dosegljivi indiferenčni krivulji.
- Notranji optimum: premica je tangenta na indiferenčno krivuljo, **MRS = Px/Py**. Pomen: menjalno razmerje, po katerem je potrošnik pripravljen menjati dobrini, je enako tržnemu razmerju (mejna korist dodatnega X, izražena v Y, je enaka njegovemu mejnemu strošku Px/Py).
- **Kotna rešitev**: če je MRS povsod večja od Px/Py, kupi samo X; če je povsod manjša, samo Y. Tangente ni.
- Cobb-Douglas U = X^a · Y^b: za X gre delež a/(a + b) dohodka, X = a/(a + b) · M/Px.
- Popolna komplementa: kupuje »pakete« v stalnem razmerju; število paketov = M / cena paketa.

> **Zgled (kotna rešitev in paketi).** U = 2X + Y, Px = 3 €, Py = 1 €, M = 30 €: MRS = 2 < Px/Py = 3, zato vsak evro prinese več koristi pri Y; kupi le Y = 30. Komplementa v razmerju 1 X : 2 Y, Px = 4 €, Py = 3 €, M = 50 €: paket stane 4 + 2 · 3 = 10 €, kupi 5 paketov (X = 5, Y = 10).

### Model koristnosti (kardinalni pristop)

- Kardinalni pristop predpostavlja, da koristnost lahko merimo (utili). **Mejna koristnost** MU je dodatna koristnost dodatne enote ob nespremenjeni porabi drugih dobrin.
- **Zakon padajoče mejne koristnosti**: MU z vsako dodatno enoto pada; TU raste, dokler je MU > 0, in je največja pri MU = 0.
- Ravnotežje: **MUx/Px = MUy/Py** - zadnji evro prinese enako dodatne koristnosti v vsaki dobrini. Če je MUx/Px > MUy/Py, preusmeri porabo k X.
- Povezava z ordinalnim pristopom: MRS = MUx/MUy, zato je MRS = Px/Py isti pogoj kot MUx/Px = MUy/Py. Sodobna teorija raje uporablja ordinalni pristop, ker zahteva šibkejše predpostavke.

> **Zgled (kardinalni pogoj).** Px = 5 €, MUx = 20, Py = 2 €, MUy = 10: MUx/Px = 4 < MUy/Py = 5. Potrošnik naj kupi več Y in manj X, dokler se razmerji ne izenačita (MU pri tem pade pri Y in zraste pri X).

### Pasti

- Pri MRS vedno preveri, katera dobrina je na kateri osi: MRS_X = MUx/MUy, MRS_Y je obratna vrednost.
- Naklon indiferenčne krivulje ni odvisen od cen; naklon premice cene ni odvisen od okusov.
- Pri popolnih substitutih ne iščemo tangente: primerjamo MRS s Px/Py.
`;

module.exports = {
  NOTES_K1: CH1 + '\n' + CH2 + '\n' + CH3 + '\n' + CH4,
  NOTES_K2: CH5 + '\n' + CH6 + '\n' + CH7,
  NADOMESTI: {
    NOTES_K1: { '1 · Razmišljati kot ekonomist': ['1 · Razmišljati kot ekonomist'], '2 · Ponudba, povpraševanje, elastičnost': ['2 · Ponudba, povpraševanje, elastičnost'], '3 · Obnašanje potrošnikov': ['3 · Obnašanje potrošnikov'], '4 · Posameznikovo in tržno povpraševanje': [] },
    NOTES_K2: { '5 · Proizvodnja': ['5 · Proizvodnja'], '6 · Stroški': ['6 · Stroški'], '7 · Popolna konkurenca': ['7 · Popolna konkurenca'] },
  },
};
