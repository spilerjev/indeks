# Epizoda 7 — Preizkusi o aritmetični sredini: en vzorec, dva vzorca, dvojice

Tema: Statistična analiza. Lastna razlaga snovi z lastnimi primeri.

## Najprej vedno: enota, spremenljivka, kaj želimo dokazati

- **Enota** je tisto, kar opazujemo (ena plastenka, en voznik, ena dostava). **Spremenljivka** je lastnost enote, ki jo merimo (prostornina v ml, poraba v litrih, čas v minutah).
- Trditev, ki jo želimo **dokazati**, gre v **H₁**. Enačaj je vedno v **H₀**.
- Sklep ima dva dela: **statistični** (zavrnemo H₀ ali je ne moremo zavrniti pri α) in **vsebinski** (kaj to pomeni za podjetje). Nikoli ne rečemo »sprejmemo H₀«.

## Z ali t?

- **Z-preizkus**: spremenljivka je normalno porazdeljena in **σ populacije poznamo** (ali je vzorec zelo velik). Testna statistika z = (ȳ − μ₀) / (σ/√n).
- **t-preizkus**: σ **ne poznamo** in jo ocenimo s standardnim odklonom vzorca s. Testna statistika t = (ȳ − μ₀) / (s/√n), **stopinje prostosti m = n − 1**.
- t-porazdelitev je simetrična okoli 0, a bolj sploščena od Z: ima debelejše repe, zato so kritične vrednosti večje. Pri velikem številu stopinj prostosti je skoraj enaka Z.
- V imenovalcu je vedno **standardna napaka** (s/√n), ne standardni odklon. To je najpogostejša napaka.

## Lasten primer — polnilnica soka (en vzorec)

Polnilnica trdi, da plastenke vsebujejo 1.000 ml. Inšpektor sumi, da jih polni premalo. Izmeri 16 plastenk: ȳ = 994 ml, s = 12 ml.
- Enota: ena plastenka. Spremenljivka: prostornina soka (ml).
- Domnevi: **H₀: μ ≥ 1.000, H₁: μ < 1.000** (enostranski levi; to, kar želimo dokazati, je »premalo«).
- Standardna napaka: 12 / √16 = 12 / 4 = **3 ml**.
- t = (994 − 1.000) / 3 = **−2,0**, stopinj prostosti 15.
- Kritična vrednost t (α = 0,05, en rep, m = 15) je **−1,753**. −2,0 je levo od nje, v kritičnem območju.
- Statistični sklep: pri α = 0,05 **zavrnemo H₀**. Vsebinski sklep: povprečna prostornina je značilno manjša od 1.000 ml; polnilnica polni premalo.
- Če bi σ = 12 poznali vnaprej, bi uporabili Z: kritična vrednost −1,645, p = P(Z < −2) = **0,023**. Sklep enak.

## Dva neodvisna vzorca: primerjava dveh povprečij

Uporabimo, kadar primerjamo **dve ločeni skupini enot** (npr. dve kurirski službi, dve trgovini). Domnevi: H₀: μ₁ = μ₂, H₁: μ₁ ≠ μ₂ (ali enostransko).
- Najprej preverimo, ali sta varianci enaki: **Levenov preizkus** (H₀: σ₁² = σ₂²). Če je p > 0,05, enakosti varianc ne zavrnemo.
- **Studentov t-preizkus** predpostavlja enaki varianci in ju združi v skupno oceno s_p². Stopinj prostosti je n₁ + n₂ − 2.
- **Welchev t-preizkus** enakih varianc ne predpostavlja; stopinje prostosti izračuna posebej (praviloma niso celo število). Je varnejša izbira, kadar varianci nista enaki.

### Lasten primer — dve kurirski službi
Čas dostave paketa v mestu (minute). Služba A: n₁ = 12, ȳ₁ = 38, s₁ = 6. Služba B: n₂ = 10, ȳ₂ = 33, s₂ = 9. Ali se povprečna časa razlikujeta?
- Enota: ena dostava. Spremenljivka: čas dostave (min). Dva neodvisna vzorca.
- H₀: μ_A = μ_B, H₁: μ_A ≠ μ_B (dvostranski).
- **Welch:** standardna napaka razlike = √(6²/12 + 9²/10) = √(3 + 8,1) = √11,1 = **3,33**. t = (38 − 33) / 3,33 = **1,50**, približno 15 stopinj prostosti, kritična vrednost **±2,13**.
- **Student:** skupna varianca s_p² = (11 · 36 + 9 · 81) / 20 = 56,25, s_p = 7,5; standardna napaka = 7,5 · √(1/12 + 1/10) = **3,21**; t = 5 / 3,21 = **1,56**, 20 stopinj prostosti, kritična vrednost **±2,086**.
- V obeh primerih je t znotraj območja nezavračanja: **H₀ ne moremo zavrniti**. Razlika 5 minut v vzorcu ni statistično značilna; z večjima vzorcema bi jo morda dokazali.

## Odvisna vzorca: preizkus dvojic

Kadar **isto enoto opazujemo dvakrat** (pred in po, levo in desno), vzorca nista neodvisna. Računamo z **razlikami d** za vsako enoto in jih obravnavamo kot en vzorec.
- Domnevi o povprečni razliki μ_d, npr. H₀: μ_d ≤ 0, H₁: μ_d > 0.
- t = d̄ / (s_d / √n), stopinj prostosti **n − 1** (n = število dvojic, ne število meritev).
- Prednost: razlike med enotami (nekateri vozniki pač porabijo več) se izločijo, zato preizkus laže odkrije učinek.

### Lasten primer — tečaj varčne vožnje
Osmim voznikom izmerimo porabo goriva (l/100 km) pred tečajem in po njem. Razlike (pred − po): 0,6; 0,4; 0,9; −0,1; 0,5; 0,7; 0,3; 0,5.
- Enota: en voznik. Spremenljivka: razlika v porabi (l/100 km).
- H₀: μ_d ≤ 0, H₁: **μ_d > 0** (tečaj zmanjša porabo; kritično območje na **desni**).
- d̄ = 3,8 / 8 = **0,475**; s_d = **0,296**; standardna napaka = 0,296 / √8 = **0,105**.
- t = 0,475 / 0,105 = **4,53**, 7 stopinj prostosti, kritična vrednost **1,895**.
- **Zavrnemo H₀**: tečaj povprečno značilno zmanjša porabo goriva. Če bi iste podatke napačno obravnavali kot dva neodvisna vzorca, bi razlike med vozniki »zameglile« učinek.

## Kako izbrati pravi preizkus

| Situacija | Preizkus | Stopinje prostosti |
|---|---|---|
| ena skupina, σ znan | Z | – |
| ena skupina, σ neznan | t za en vzorec | n − 1 |
| dve ločeni skupini | t za dva neodvisna vzorca (Student ali Welch, prej Levene) | n₁ + n₂ − 2 (Student) |
| ista enota dvakrat | t za dvojice (razlike) | število dvojic − 1 |
| tri ali več skupin | analiza variance (F) | k − 1 in n − k |

- Ključno vprašanje: **koliko skupin primerjam in ali so enote iste ali različne?**
- Pri dvostranskem preizkusu je kritično območje na obeh straneh (α/2 + α/2), pri enostranskem le na eni. Smer določimo **vnaprej**, ne po tem, ko vidimo podatke.
