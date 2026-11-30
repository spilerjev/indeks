# Epizoda 8 — Delež, varianca in primerjava več skupin (ANOVA)

Tema: Statistična analiza. Lastna razlaga snovi z lastnimi primeri.

## Preizkus o deležu

Uporabimo, kadar je spremenljivka **dihotomna** (da/ne) in nas zanima delež enot z lastnostjo v populaciji (Π).
- Ocena iz vzorca: p = število »da« / n.
- Standardna napaka pod H₀: **SE = √(Π₀ · (1 − Π₀) / n)**. V SE je **Π₀ iz domneve**, ne p iz vzorca.
- Testna statistika z = (p − Π₀) / SE, primerjamo z normalno porazdelitvijo.
- Pogoj za z: n · Π₀ > 5 in n · (1 − Π₀) > 5. Sicer uporabimo binomski preizkus.

### Lasten primer — vračila v spletni trgovini
Trgovina trdi, da kupci vrnejo **največ 10 %** paketov. V vzorcu 200 naročil jih je vrnjenih 29.
- Enota: eno naročilo. Spremenljivka: ali je bilo vrnjeno (da/ne).
- H₀: Π ≤ 0,10, H₁: **Π > 0,10** (dokazati želimo, da trditev ne drži).
- p = 29 / 200 = **0,145**. SE = √(0,10 · 0,90 / 200) = **0,0212**.
- z = (0,145 − 0,10) / 0,0212 = **2,12**. Kritična vrednost (desni rep, α = 0,05) je 1,645; p-vrednost ≈ **0,017**.
- Pogoj: 200 · 0,10 = 20 > 5 in 180 > 5. **Zavrnemo H₀**: delež vrnjenih paketov je značilno večji od 10 %.

## Preizkus o varianci (χ²)

Kadar nas zanima **razpršenost**, ne povprečje (npr. enakomernost polnjenja, natančnost stroja).
- Testna statistika **χ² = (n − 1) · s² / σ₀²**, stopinj prostosti n − 1.
- χ²-porazdelitev je asimetrična, samo pozitivna, s pričakovano vrednostjo m in varianco 2m.
- Če je domneva zapisana s standardnim odklonom (σ ≤ 4), jo prevedemo v varianco (σ² ≤ 16), v formuli pa σ₀ **kvadriramo**.

### Lasten primer — avtomat za kavo
Proizvajalec zagotavlja, da standardni odklon količine kave ni večji od 4 ml. Na 15 skodelicah izmerimo s = 5,5 ml.
- Enota: ena skodelica. Spremenljivka: količina kave (ml).
- H₀: σ² ≤ 16, H₁: **σ² > 16**.
- χ² = 14 · 5,5² / 4² = 14 · 30,25 / 16 = **26,5**. Kritična vrednost χ² (α = 0,05, 14 stopinj prostosti, desni rep) je **23,68**.
- **Zavrnemo H₀**: avtomat polni bolj neenakomerno, kot zagotavlja proizvajalec.

## Primerjava dveh varianc (F)

- **F = s₁² / s₂²** (praviloma večja varianca v števcu), stopinje prostosti n₁ − 1 (števec) in n₂ − 1 (imenovalec).
- Če sta varianci enaki, je F blizu 1.

### Lasten primer — dve liniji za rezanje desk
Odstopanje dolžine desk (mm²): linija A s² = 2,25 (13 desk), linija B s² = 0,81 (11 desk). Ali je linija A manj natančna?
- H₀: σ_A² ≤ σ_B², H₁: σ_A² > σ_B².
- F = 2,25 / 0,81 = **2,78**, stopinje prostosti 12 in 10. Kritična vrednost F (α = 0,05) je **2,91**.
- 2,78 < 2,91: **H₀ ne moremo zavrniti**. Razlika v vzorcu je opazna, a pri tako majhnih vzorcih ni statistično značilna.

## Analiza variance (ANOVA): več povprečij hkrati

Kadar primerjamo **tri ali več skupin** (ena kategorialna spremenljivka razdeli enote v neodvisne skupine, druga je številska).
- H₀: μ₁ = μ₂ = … = μ_k; H₁: **vsaj dve** povprečji se razlikujeta (ne »vsa so različna«).
- Zakaj ne več t-preizkusov po parih? Ker bi se verjetnost napake 1. vrste seštevala.
- **Razstavitev variabilnosti:** skupna vsota kvadratov = vsota kvadratov **med skupinami** + vsota kvadratov **znotraj skupin**.
  - med skupinami: koliko se povprečja skupin razlikujejo od skupnega povprečja (to je »signal«);
  - znotraj skupin: koliko se enote razlikujejo od povprečja svoje skupine (to je »šum«).
- Oceni varianc: s²_med = K_med / (k − 1), s²_zn = K_zn / (n − k). **F = s²_med / s²_zn**.
- Velik F pomeni, da so razlike med skupinami velike v primerjavi z razlikami znotraj njih.
- Kritično območje je samo na **desni**, zato pri ANOVI ne govorimo o eno- ali dvostranskem preizkusu.
- **Predpostavke:** normalnost v vsaki skupini, neodvisni vzorci, enake variance (preverimo z Levenovim preizkusom).
- Na preizkusu ANOVE ne računamo peš do konca: razumeti moramo **računalniški izpis** (Df, Sum Sq, Mean Sq, F, p).

### Lasten primer — trije načini učenja
24 dijakov razdelimo v tri skupine po 8: učenje z aplikacijo, učenje v skupini, samostojno učenje. Točke na testu: aplikacija ȳ = 72, s = 8; skupina ȳ = 78, s = 7; samostojno ȳ = 66, s = 9. Skupno povprečje je 72.
- Enota: en dijak. Spremenljivki: način učenja (kategorialna, 3 skupine) in točke (številska).
- Med skupinami: 8 · (72 − 72)² + 8 · (78 − 72)² + 8 · (66 − 72)² = 0 + 288 + 288 = **576**; s²_med = 576 / 2 = **288**.
- Znotraj skupin: 7 · 64 + 7 · 49 + 7 · 81 = **1.358**; s²_zn = 1.358 / 21 = **64,7**.
- F = 288 / 64,7 = **4,45**, stopinje prostosti 2 in 21. Kritična vrednost F (α = 0,05) je **3,47**.
- **Zavrnemo H₀**: vsaj dva načina učenja se v povprečnih točkah značilno razlikujeta. ANOVA pa ne pove, katera dva; za to so potrebne dodatne primerjave.
- Stopinje prostosti se seštejejo: 2 + 21 = 23 = n − 1.

## Pregled: katera porazdelitev pri katerem preizkusu

| Kaj preverjamo | Porazdelitev |
|---|---|
| povprečje, σ znan; delež pri velikem n | Z |
| povprečje, σ neznan; dve povprečji; dvojice | t |
| varianca ene populacije | χ² |
| dve varianci; tri ali več povprečij (ANOVA) | F |

- p-vrednost je najmanjša α, pri kateri bi še zavrnili H₀. Če je **p ≤ α, zavrnemo H₀**.
- Statistično značilno ne pomeni nujno pomembno v praksi: pri ogromnem vzorcu je značilna tudi zanemarljiva razlika.
