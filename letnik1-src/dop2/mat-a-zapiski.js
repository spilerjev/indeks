/* mat, blok a (teme 1-5: funkcije ene spremenljivke) - zapiski za 1. kolokvij (integracija jih prenese tudi v izpit).
   Lastna ubeseditev, lastni zgledi; številke zgledov so preračunane v preveri.js (T.notes). */

const NOTES_K1 = `
## Elementarne funkcije

### Funkcija, definicijsko območje in zaloga vrednosti
- **Funkcija** f vsakemu argumentu x iz domene priredi natanko eno vrednost y = f(x). x je neodvisna, y odvisna spremenljivka.
- **Definicijsko območje** D_f so vsi x, pri katerih se f(x) da izračunati. Pogoje zbereš po delih formule in jih na koncu združiš (presek):

| Del formule | Pogoj | Pozor |
|---|---|---|
| ulomek A/B | B ≠ 0 | točko izločiš, interval ostane odprt |
| sodi koren √A, ⁴√A | A ≥ 0 | krajišče je vključeno |
| lihi koren ∛A | ni pogoja | ∛ negativnega števila obstaja |
| ln A | A > 0 | krajišče ni vključeno |
| ln A v imenovalcu | A > 0 in A ≠ 1 | ln 1 = 0 |
| eᴬ, polinom | ni pogoja | D = ℝ |

- **Zaloga vrednosti** Z_f so vse vrednosti, ki jih f zares zavzame. Najlažje jo prebereš iz grafa ali iz poteka (minimum, maksimum, limite na robu).
- Primeri: x² + 4 ima Z = [4, ∞); 3 − eˣ ima Z = (−∞, 3), ker je eˣ > 0; ln x ima Z = ℝ.

> **Zgled (definicijsko območje).** f(x) = √(6 − 2x)/ln(x + 1). Koren: 6 − 2x ≥ 0, torej x ≤ 3. Logaritem: x + 1 > 0, torej x > −1. Imenovalec: ln(x + 1) ≠ 0, torej x ≠ 0. Presek: D_f = (−1, 0) ∪ (0, 3]. Krajišče 3 je vključeno (koren iz 0 obstaja), −1 ni.

### Inverzna funkcija
- f⁻¹ »vrne« argument: f⁻¹(f(x)) = x in f(f⁻¹(x)) = x. Obstaja, če f različnim x priredi različne y (na primer strogo naraščajoča ali padajoča funkcija).
- Velja D_f⁻¹ = Z_f in Z_f⁻¹ = D_f. Graf f⁻¹ je zrcalna slika grafa f čez premico y = x.
- **Postopek:** zapiši y = f(x), iz enačbe izrazi x z y, nato zamenjaj oznaki x in y.

> **Zgled (inverz ulomljene funkcije).** f(x) = (2x − 1)/(x + 3). Iz y(x + 3) = 2x − 1 dobimo yx − 2x = −1 − 3y, torej x = (1 + 3y)/(2 − y). Inverz je f⁻¹(x) = (1 + 3x)/(2 − x). Preizkus: f(1) = 1/4 in f⁻¹(1/4) = 1,75/1,75 = 1. Ker je D_f = ℝ ∖ {−3} in Z_f = ℝ ∖ {2}, ima f⁻¹ definicijsko območje ℝ ∖ {2}.

- Eksponentna in logaritemska funkcija sta inverzni: iz y = 2 + e^(x − 1) sledi x = 1 + ln(y − 2), torej f⁻¹(x) = 1 + ln(x − 2) za x > 2.

### Linearna funkcija
- f(x) = kx + n, D = ℝ. **Smerni koeficient** k pove, za koliko se y spremeni, ko x povečamo za 1 enoto: k > 0 narašča, k < 0 pada, k = 0 konstanta. Vzporedne premice imajo enak k.
- **Začetna vrednost** n = f(0) je presečišče z osjo y; ničla (presečišče z osjo x) je x = −n/k.
- **Premica skozi dve točki** (x₁, y₁), (x₂, y₂): k = (y₂ − y₁)/(x₂ − x₁), n = y₁ − k·x₁.
- V ekonomiji: v stroškovni premici C(q) = kq + n je k spremenljivi strošek na enoto (hkrati mejni strošek), n pa fiksni stroški.

> **Zgled (stroškovna premica).** Pekarna ima pri 200 hlebcih na dan 380 EUR stroškov, pri 500 hlebcih pa 650 EUR. k = (650 − 380)/(500 − 200) = 270/300 = 0,9 EUR na hlebec, n = 380 − 0,9·200 = 200 EUR fiksnih stroškov, torej C(q) = 0,9q + 200. Pri ceni 1,4 EUR je prihodek R = 1,4q; R = C pri 0,5q = 200, torej pri q = 400 hlebcih (prag pokritja).

### Potenčna funkcija in polinomi
- xⁿ s sodim n je soda funkcija (graf simetričen glede na os y, Z = [0, ∞)); z lihim n je liha (simetrična glede na izhodišče, Z = ℝ).
- x⁻ⁿ = 1/xⁿ ima D = ℝ ∖ {0} in os y kot navpično asimptoto, os x kot vodoravno.
- Sodi koren je definiran za x ≥ 0, lihi za vse x; koren je inverz potence.
- Polinom stopnje n ima največ n realnih ničel. Če je stopnja liha, obstaja vsaj ena realna ničla (graf gre od −∞ do +∞ ali obratno). Za velike |x| se polinom obnaša kot vodilni člen aₙxⁿ.
- **Kratnost ničle:** če je p(x) = (x − a)ᵐ·q(x) in q(a) ≠ 0, ima ničla kratnost m. Liha kratnost: graf os x seka (predznak se zamenja). Soda kratnost: graf se osi x le dotakne.

> **Zgled (graf polinoma brez računanja odvoda).** p(x) = −2(x − 1)²(x + 3). Ničli: x = 1 (dvojna, dotik) in x = −3 (enojna, presek). p(0) = −2·1·3 = −6. Vodilni člen je −2x³, zato p → −∞, ko x → ∞, in p → +∞, ko x → −∞. Levo od −3 je graf nad osjo, med −3 in 1 pod njo, v x = 1 se osi dotakne in ostane pod njo.

### Ulomljene racionalne funkcije
- f(x) = P(x)/Q(x). **Ničle** so ničle števca (ki niso hkrati ničle imenovalca), **poli** so ničle imenovalca: tam ima graf navpično asimptoto. Pri polu lihe stopnje f zamenja predznak, pri polu sode stopnje ne.
- Če se isti faktor pokrajša, v tisti točki ni pola, ampak »luknja« (točka ni v D_f).
- **Asimptota** (obnašanje pri x → ±∞), stopnja števca n, stopnja imenovalca m:

| Primer | Asimptota |
|---|---|
| n < m | vodoravna y = 0 |
| n = m | vodoravna y = količnik vodilnih koeficientov |
| n = m + 1 | poševna premica, količnik pri deljenju P : Q |
| n > m + 1 | asimptota je polinom (krivulja), količnik deljenja |

- Presečišče grafa z asimptoto dobiš iz enačbe f(x) = asimptota (pri deljenju: ostanek = 0).

> **Zgled (vodoravna asimptota).** f(x) = (2x² − 8)/(x² − 2x − 3) = 2(x − 2)(x + 2)/((x − 3)(x + 1)). Ničli ±2, pola x = 3 in x = −1 (oba enojna, predznak se zamenja), f(0) = 8/3. Stopnji sta enaki, zato je asimptota y = 2/1 = 2. Presečišče z asimptoto: 2x² − 8 = 2x² − 4x − 6, torej x = 1/2.

> **Zgled (poševna asimptota).** f(x) = (x² + 3x)/(x − 1). Deljenje: x² + 3x = (x − 1)(x + 4) + 4, zato je poševna asimptota y = x + 4, pol x = 1, ničli x = 0 in x = −3. Ker ostanek 4 nikoli ni 0, graf asimptote ne seka.

### Eksponentna in logaritemska funkcija
- eˣ: D = ℝ, Z = (0, ∞), povsod narašča, e⁰ = 1; ko x → −∞, gre eˣ → 0 (vodoravna asimptota y = 0). aˣ z 0 < a < 1 pada.
- ln x: D = (0, ∞), Z = ℝ, narašča, ln 1 = 0, ln e = 1; ko x → 0⁺, gre ln x → −∞ (navpična asimptota x = 0).
- Pravila: ln(ab) = ln a + ln b, ln(a/b) = ln a − ln b, ln(aʳ) = r·ln a, e^(ln x) = x, ln(eˣ) = x.
- Enačbe: e^(2x − 1) = 5 da 2x − 1 = ln 5, x = (1 + ln 5)/2 ≈ 1,30; ln(x − 2) = 1 da x = 2 + e.

### Tipične pasti
- ln(a + b) ni ln a + ln b. ln(x²) je definiran za x ≠ 0, 2·ln x pa le za x > 0: funkciji nista enaki.
- Pri korenu je krajišče vključeno, pri logaritmu in imenovalcu ne.
- Pri inverzu zamenjaš definicijsko območje in zalogo vrednosti, ne samo formulo.
- Asimptota racionalne funkcije: najprej primerjaj stopnji, šele nato deli.
`;

const NOTES_K1_2 = `
## Odvod in diferencial

### Pomen odvoda
- **Diferenčni količnik** (f(a + h) − f(a))/h je naklon sekante skozi točki grafa pri a in a + h: povprečna hitrost spreminjanja.
- **Odvod** f′(a) je limita diferenčnega količnika, ko h → 0: hitrost spreminjanja v točki in **smerni koeficient tangente** na graf v točki (a, f(a)).
- **Tangenta:** y = f(a) + f′(a)·(x − a).
- f′(a) > 0: f v točki a narašča; f′(a) < 0: pada; f′(a) = 0: tangenta je vodoravna (stacionarna točka).
- Odvod po definiciji za f(x) = x² − 3x: (f(a + h) − f(a))/h = (2ah + h² − 3h)/h = 2a + h − 3, ko h → 0, dobimo f′(a) = 2a − 3.
- Funkcija je odvedljiva v a, če f′(a) obstaja. Na primer √x ni odvedljiva v 0 (navpična tangenta), |x| ne v 0 (»špica«).

### Odvodi osnovnih funkcij

| f(x) | f′(x) |
|---|---|
| c (konstanta) | 0 |
| xⁿ | n·xⁿ⁻¹ (tudi za ulomljene in negativne n) |
| √x | 1/(2√x) |
| 1/x | −1/x² |
| eˣ | eˣ |
| aˣ | aˣ·ln a |
| ln x | 1/x |

### Pravila odvajanja
- (f ± g)′ = f′ ± g′; (k·f)′ = k·f′.
- **Produkt:** (f·g)′ = f′·g + f·g′.
- **Količnik:** (f/g)′ = (f′·g − f·g′)/g². Vrstni red v števcu je pomemben: najprej odvod števca.
- **Verižno pravilo:** (f(g(x)))′ = f′(g(x))·g′(x): zunanji odvod, izračunan pri notranji funkciji, krat odvod notranje funkcije.
- Posebej uporabno: (e^(g(x)))′ = g′(x)·e^(g(x)); (ln g(x))′ = g′(x)/g(x); (√g(x))′ = g′(x)/(2√g(x)).
- **Kako se lotiš sestavljene funkcije:** najprej ugotovi zadnjo operacijo (produkt, količnik ali zunanja funkcija), uporabi ustrezno pravilo in šele nato odvajaj posamezne dele. Pri gnezdenju (npr. ln(√(x² + 1))) gre verižno pravilo v več korakih ali pa izraz najprej poenostaviš: ln(√(x² + 1)) = ½·ln(x² + 1), odvod je x/(x² + 1).
- Korene in ulomke s potenco zapiši kot potenco: 4/√x = 4x^(−1/2), zato je odvod −2x^(−3/2).

> **Zgled (verižno, produkt, količnik).** (e^(x² − 3x))′ = (2x − 3)·e^(x² − 3x). ((x² − 1)·ln x)′ = 2x·ln x + (x² − 1)/x. (x²/(2x + 1))′ = (2x(2x + 1) − 2x²)/(2x + 1)² = (2x² + 2x)/(2x + 1)².

> **Zgled (tangenta).** f(x) = x·e^(x − 2) v točki a = 2. f(2) = 2, f′(x) = e^(x − 2)·(1 + x), f′(2) = 3. Tangenta: y = 3(x − 2) + 2 = 3x − 4.

### Diferencial in linearni približek
- **Diferencial** df = f′(x)·dx je sprememba po tangenti, ko se x premakne za dx. Prava sprememba je Δf = f(x + dx) − f(x).
- Za majhne dx velja Δf ≈ df, zato **f(a + h) ≈ f(a) + f′(a)·h** (linearni približek, tangenta kot nadomestek grafa).
- Točko a izberi tako, da f(a) in f′(a) izračunaš brez kalkulatorja (popoln kvadrat, e⁰, ln 1), h pa naj bo čim manjši.
- df ima isti predznak kot Δf: če tangenta v smeri premika narašča, narašča tudi funkcija.
- Približek je boljši, čim manjši je h in čim manj je graf ukrivljen. Če je f konveksna, tangenta leži pod grafom in približek je premajhen; pri konkavni je prevelik.

> **Zgled (približek korena).** √49,7: f(x) = √x, a = 49, h = 0,7, f(49) = 7, f′(49) = 1/14. √49,7 ≈ 7 + 0,7/14 = 7,05. Točno je 7,0498: približek je malo prevelik, ker je √x konkavna.

> **Zgled (sprememba povpraševanja).** Povpraševanje po kolesarskih čeladah je D(p) = 120 − 2p² (p v deset-evrih). Pri p = 5 je D = 70, D′(p) = −4p = −20. Pri dvigu na p = 5,1 je dD = −20·0,1 = −2, torej D(5,1) ≈ 68. Točna vrednost je 67,98.

- **Relativna sprememba:** Δf/f ≈ f′(a)·h/f(a). Iz tega izhaja elastičnost (razdelek o ekonomskih uporabah).
- Hitri približki okrog 0 (iz tangente): eʰ ≈ 1 + h, ln(1 + h) ≈ h, (1 + h)ʳ ≈ 1 + r·h. Na primer ln(1,04) ≈ 0,04 (točno 0,0392) in e^(−0,03) ≈ 0,97 (točno 0,9704).

### Odvodi višjih redov
- f″ = (f′)′, f‴ = (f″)′, f⁽ⁿ⁾ = n-ti odvod. Drugi odvod meri ukrivljenost (konveksnost), uporabljamo ga pri ekstremih, prevojih in Taylorjevem polinomu.
- Polinom stopnje n ima n-ti odvod konstanten (n!·aₙ), vse višje odvode pa enake 0.
- Pri produktu z eksponentno funkcijo se oblika ponavlja; to izkoristiš za vzorec.

> **Zgled (višji odvodi).** f(x) = x·e^(2x): f′ = e^(2x)(1 + 2x), f″ = e^(2x)(4 + 4x), f‴ = e^(2x)(12 + 8x). Vzorec: f⁽ⁿ⁾(x) = 2ⁿ⁻¹·e^(2x)·(2x + n), zato f‴(0) = 12.

### Tipične pasti
- (f·g)′ ni f′·g′; (f/g)′ ni f′/g′.
- Pozabljen odvod notranje funkcije: (ln(5x))′ = 5/(5x) = 1/x, (e^(−x))′ = −e^(−x).
- Konstanta v eksponentu: (2ˣ)′ = 2ˣ·ln 2, ne x·2ˣ⁻¹.
- Linearni približek uporabi le za majhne spremembe; za velike h je napaka velika.
`;

const NOTES_K1_3 = `
## Potek funkcije

### Postopek (klasična izpitna naloga)
- Korak 1 - **definicijsko območje** D_f.
- Korak 2 - **ničle** (f(x) = 0), **začetna vrednost** f(0) (če je 0 v D_f) in predznak funkcije med ničlami in poli.
- Korak 3 - **poli in robovi** D_f: limite ob polu (x → a⁻ in x → a⁺) in na robu (npr. x → 0⁺ pri ln x).
- Korak 4 - **obnašanje pri x → ±∞** in asimptote (vodoravna, poševna).
- Korak 5 - **prvi odvod:** stacionarne točke (f′ = 0, samo tiste v D_f), intervali naraščanja (f′ > 0) in padanja (f′ < 0).
- Korak 6 - **ekstremi:** v stacionarni točki f′ zamenja predznak iz + v − (maksimum) ali iz − v + (minimum); ali test z drugim odvodom: f″ < 0 maksimum, f″ > 0 minimum.
- Korak 7 - **drugi odvod:** konveksnost (f″ > 0), konkavnost (f″ < 0), **prevoji** (f″ zamenja predznak).
- Korak 8 - vrednosti v pomembnih točkah, tabela predznakov, skica.

### Stacionarne točke in ekstremi
- **Stacionarna točka:** f′(a) = 0, tangenta je vodoravna. Odvedljiva funkcija ima lokalni ekstrem lahko le v stacionarni točki, a ni vsaka stacionarna točka ekstrem (x³ v 0 je prevoj z vodoravno tangento).
- Minimum: graf je v okolici nad tangento (funkcija pred točko pada, za njo narašča). Maksimum: graf je pod tangento.
- Če je f′(a) = 0 in f″(a) = 0, drugi odvod ne odloči: pomagaš si z menjavo predznaka f′ ali z višjimi odvodi (glej Taylorjev polinom).
- Ekstrem je lahko tudi na **robu** zaprtega definicijskega območja (npr. √x·(3 − x) v x = 0) ali v točki, kjer odvod ne obstaja. Take točke preveriš posebej.
- Menjava predznaka f′ čez pol ni ekstrem (točke ni v D_f).

### Konveksnost in prevoji
- **Konveksna** v okolici a: graf leži nad tangento, f″(a) > 0 (oblika ∪). **Konkavna:** graf pod tangento, f″(a) < 0 (oblika ∩).
- **Prevoj:** točka v D_f, kjer f″ zamenja predznak. f″ = 0 je le kandidat: f(x) = x⁴ ima f″(0) = 0, a prevoja nima.
- Pol lahko loči konveksni in konkavni del, ni pa prevoj.

### Limite in asimptote
- Polinom pri x → ±∞ sledi vodilnemu členu; racionalna funkcija: glej tabelo asimptot v razdelku o elementarnih funkcijah.
- **Hierarhija rasti** pri x → ∞: ln x raste počasneje od vsake potence xᵃ (a > 0), potenca počasneje od eˣ. Zato x²·e⁻ˣ → 0, ln x/x → 0, eˣ/x³ → ∞.
- Ob x → 0⁺: xᵃ·ln x → 0 za a > 0 (potenca »premaga« logaritem).
- Ob polu: predznak limite določiš s predznakom števca in imenovalca tik levo in desno od pola.

> **Zgled (eksponentna funkcija).** f(x) = (4 − x)·eˣ. D = ℝ, ničla x = 4, f(0) = 4. f′(x) = −eˣ + (4 − x)eˣ = (3 − x)eˣ: narašča na (−∞, 3), pada na (3, ∞), maksimum (3, e³ ≈ 20,09). f″(x) = (2 − x)eˣ: konveksna za x < 2, konkavna za x > 2, prevoj (2, 2e² ≈ 14,78). Ko x → −∞, f → 0 (eˣ premaga linearni faktor), zato je y = 0 vodoravna asimptota na levi; ko x → ∞, f → −∞.

> **Zgled (racionalna funkcija).** f(x) = x²/(x − 2). D = ℝ ∖ {2}, dvojna ničla x = 0 (dotik), pol x = 2: levo f → −∞, desno f → +∞. Deljenje x² = (x − 2)(x + 2) + 4 da poševno asimptoto y = x + 2. f′(x) = x(x − 4)/(x − 2)²: narašča na (−∞, 0) in (4, ∞), pada na (0, 2) in (2, 4); maksimum (0, 0), minimum (4, 8). f″(x) = 8/(x − 2)³: konkavna za x < 2, konveksna za x > 2, prevoja ni (x = 2 ni v D_f).

- Opazi: lokalni maksimum 0 je manjši od lokalnega minimuma 8. Lokalni ekstrem primerja le bližnjo okolico.

> **Zgled (logaritem kvadratne funkcije).** f(x) = ln(x² − 4x + 5). Diskriminanta 16 − 20 < 0, zato je x² − 4x + 5 > 0 in D = ℝ. Ničla: x² − 4x + 5 = 1, (x − 2)² = 0, x = 2. f′(x) = (2x − 4)/(x² − 4x + 5): pada na (−∞, 2), narašča na (2, ∞), minimum (2, 0). f″(x) = −2(x − 1)(x − 3)/(x² − 4x + 5)²: konveksna na (1, 3), konkavna zunaj, prevoja (1, ln 2) in (3, ln 2), ln 2 ≈ 0,69. Ko x → ±∞, f → ∞, a počasneje od vsake potence.

> **Zgled (robni ekstrem).** f(x) = x·√(6 − x). D = (−∞, 6]. f′(x) = (12 − 3x)/(2√(6 − x)): stacionarna točka x = 4, maksimum (4, 4√2 ≈ 5,66). Na (4, 6) funkcija pada do f(6) = 0; v x = 6 odvod ne obstaja, točka (6, 0) je robni lokalni minimum. Ko x → −∞, f → −∞.

### Tabela predznakov
- Faktoriziraj f′ in f″; predznak vsakega faktorja (tudi imenovalca in eksponentnega dela, ki je vedno pozitiven) zapiši po intervalih med ničlami in poli. eˣ, e^(−x²) in (x − a)² ne vplivajo na menjavo predznaka.
- Intervale zapiši ločeno, če jih loči pol: pri x²/(x − 2) funkcija pada »na (0, 2) in na (2, 4)«, ne »na (0, 4)«, ker x = 2 ni v D_f in med deloma ni povezave.

### Tipične pasti
- Stacionarna točka zunaj D_f (npr. pri ln(2 − x)) ni ekstrem; najprej vedno D_f.
- f″ = 0 ni dovolj za prevoj; preveri menjavo predznaka.
- Pri ekstremu navedi točko z obema koordinatama: x in f(x).
- Ne zamenjaj ničle funkcije (f = 0) in stacionarne točke (f′ = 0).
`;

const NOTES_K1_4 = `
## Taylorjev polinom

### Zamisel
- Linearni približek (tangenta) T₁(x) = f(a) + f′(a)(x − a) je prvi korak. Če dodamo člene z višjimi odvodi, dobimo polinom, ki se grafu v okolici a prilega še bolje.
- **Taylorjev polinom stopnje n okrog točke a:** Tₙ(x) = f(a) + f′(a)(x − a) + f″(a)/2!·(x − a)² + f‴(a)/3!·(x − a)³ + … + f⁽ⁿ⁾(a)/n!·(x − a)ⁿ.
- Koeficient pri (x − a)ᵏ je f⁽ᵏ⁾(a)/k!. Tₙ ima v točki a enako vrednost in enake prve odvode do n-tega kot f.
- **Taylorjeva vrsta** je neskončno nadaljevanje: f(x) = Tₙ(x) + Rₙ(x), kjer ostanek Rₙ ob x → a gre proti 0 hitreje kot (x − a)ⁿ. Čim bližje je x točki a in čim višja je stopnja, tem manjša je napaka.
- »Vrsta do člena s tretjim odvodom« pomeni T₃: člene do (x − a)³.

### Postopek
- Korak 1 - izračunaj f, f′, f″, … do zahtevanega reda (splošno, kot funkcije x).
- Korak 2 - vstavi x = a.
- Korak 3 - deli k-ti odvod s k! (2! = 2, 3! = 6, 4! = 24, 5! = 120).
- Korak 4 - zapiši člene s potencami (x − a), ne x (razen ko je a = 0).
- Korak 5 - ničelne člene izpusti, zapiši »+ …« na koncu, če gre za vrsto.

### Znane vrste okrog 0
| Funkcija | Začetek vrste |
|---|---|
| eˣ | 1 + x + x²/2 + x³/6 + x⁴/24 + … |
| ln(1 + x) | x − x²/2 + x³/3 − x⁴/4 + … |
| 1/(1 − x) | 1 + x + x² + x³ + … (za majhne x) |
| √(1 + x) | 1 + x/2 − x²/8 + … |
- Iz znanih vrst dobiš nove z vstavljanjem: e^(−2x) = 1 − 2x + 2x² − (4/3)x³ + …, ker namesto x vstaviš −2x. To je dober preizkus računa z odvodi.

> **Zgled (logaritem).** f(x) = ln(1 + 2x) okrog a = 0 do člena s tretjim odvodom. f′ = 2/(1 + 2x), f″ = −4/(1 + 2x)², f‴ = 16/(1 + 2x)³; pri 0: 0, 2, −4, 16. T₃(x) = 2x − 4/2·x² + 16/6·x³ = 2x − 2x² + (8/3)x³. Preizkus z vrsto ln(1 + u) za u = 2x da isto.

> **Zgled (polinom okrog druge točke).** p(x) = x³ − 3x² + 5 okrog a = 1. p(1) = 3, p′ = 3x² − 6x da −3, p″ = 6x − 6 da 0, p‴ = 6 da 6/3! = 1. Torej p(x) = 3 − 3(x − 1) + (x − 1)³, točno (vrsta polinoma je končna). Preizkus pri x = 2: levo 8 − 12 + 5 = 1, desno 3 − 3 + 1 = 1.

> **Zgled (vstavljanje v znano vrsto).** f(x) = x·e^(−x) okrog 0 do člena s tretjim odvodom. e^(−x) = 1 − x + x²/2 − …, zato f(x) = x − x² + x³/2 + … Preizkus z odvodi: f⁽ⁿ⁾(0) = (−1)ⁿ⁻¹·n, torej f″(0) = −2 (koeficient −2/2 = −1) in f‴(0) = 3 (koeficient 3/6 = 1/2).

### Kaj pove posamezen člen
- Konstanta f(a) je vrednost, linearni člen naklon, kvadratni člen ukrivljenost: če je koeficient pri (x − a)² pozitiven, je f v a konveksna, če negativen, konkavna.
- Iz že znane vrste lahko odvode preberemo nazaj: f⁽ᵏ⁾(a) = k!·(koeficient pri (x − a)ᵏ). Iz eˣ = … + x⁴/24 + … sledi, da je četrti odvod eˣ v 0 enak 24/24 = 1.

### Približno računanje
- Izberi a, kjer so vrednosti preproste, in x blizu a. T₁ je diferencial, T₂ doda popravek zaradi ukrivljenosti.

> **Zgled (√4,2).** f(x) = √x, a = 4: f(4) = 2, f′(4) = 1/4, f″(x) = −1/(4x√x), f″(4) = −1/32. T₂(4,2) = 2 + 0,2/4 − (1/32)/2·0,2² = 2 + 0,05 − 0,000625 = 2,049375. Točno je 2,049390; T₁ bi dal 2,05.

### Višji odvodi in vrsta stacionarne točke
- Naj bo f′(a) = f″(a) = … = f⁽ᵐ⁻¹⁾(a) = 0 in f⁽ᵐ⁾(a) ≠ 0 (prvi neničelni odvod ima red m). Potem je v okolici a približno f(x) − f(a) ≈ f⁽ᵐ⁾(a)/m!·(x − a)ᵐ, zato:

| m | Predznak f⁽ᵐ⁾(a) | V točki a |
|---|---|---|
| sod | > 0 | lokalni minimum |
| sod | < 0 | lokalni maksimum |
| lih (m ≥ 3) | poljuben | prevoj z vodoravno tangento, ni ekstrema |

- Pri m = 2 je to običajni test z drugim odvodom. Kriterij pride prav, ko je f″(a) = 0 in test z drugim odvodom ne odloči.

> **Zgled (sod red).** f(x) = x⁴ − 4x³ + 6x² − 4x + 7 = (x − 1)⁴ + 6. V a = 1 so f′, f″ in f‴ enaki 0, f⁽⁴⁾ = 24 > 0, m = 4 je sod: minimum (1, 6).

> **Zgled (lih red).** f(x) = x³·eˣ. f′(x) = eˣ(x³ + 3x²), stacionarni točki 0 in −3. V 0 je f″(0) = 0, f‴(0) = 6 ≠ 0, m = 3 je lih: v 0 je prevoj, ne ekstrem. V −3 je f″(−3) = 9e⁻³ > 0: minimum.

### Tipične pasti
- Pozabljen faktorial: koeficient je f⁽ᵏ⁾(a)/k!, ne f⁽ᵏ⁾(a).
- Odvod vstaviš pri a, ne pustiš ga kot funkcijo x.
- Okrog a ≠ 0 pišeš potence (x − a), ne x.
- Ničelni odvod ne pomeni konca vrste: naslednji odvod je lahko spet različen od 0.
`;

const NOTES_K1_5 = `
## Ekonomske uporabe odvoda

### Ekonomsko definicijsko območje
- Matematično D_f so vsi x, pri katerih formula obstaja. **Ekonomsko** definicijsko območje doda smiselnost: cena p ≥ 0, količina q ≥ 0 (stroški, prihodek in podobne količine nenegativni). Rezultat je ponavadi zaprt interval.
- Postopek: zapiši pogoje formule, nato p ≥ 0 in D(p) ≥ 0, reši neenačbe in vzemi presek.

> **Zgled (logaritemsko povpraševanje).** q(p) = ln(10 − p). Matematično: 10 − p > 0, torej p < 10. Ekonomsko: p ≥ 0 in ln(10 − p) ≥ 0, torej 10 − p ≥ 1, p ≤ 9. Ekonomsko definicijsko območje je [0, 9].

### Mejne in povprečne vrednosti
- **Mejna vrednost** je odvod celotne vrednosti: približna sprememba, ko neodvisno spremenljivko povečamo za 1 enoto (diferencial z dx = 1).
- Mejni stroški MC = C′(q), mejni prihodek MR = R′(q), mejni dobiček π′(q). Pri produkcijski funkciji je odvod mejni proizvod.
- **Povprečni stroški** AC = C(q)/q (strošek na enoto), povprečni variabilni AVC = (C − FC)/q.
- Zveza: (AC)′ = (MC − AC)/q. Dokler je MC < AC, povprečje pada; ko je MC > AC, raste. **AC je najmanjši tam, kjer MC = AC.**

> **Zgled (stroški).** C(q) = 0,5q² + 4q + 50. MC = q + 4, AC = 0,5q + 4 + 50/q. AC′ = 0,5 − 50/q² = 0 da q = 10, AC(10) = 5 + 4 + 5 = 14 = MC(10). Mejni strošek pri q = 10 je 14, prava razlika C(11) − C(10) pa 14,5: mejna vrednost je približek.

### Optimizacija dobička
- Dobiček π(q) = R(q) − C(q), kjer je R = p·q (če je dana inverzna funkcija povpraševanja p(q), je R = q·p(q)).
- Pogoj 1. reda: π′(q) = 0, kar je enako **MR = MC**. Pogoj 2. reda: π″(q) < 0 (maksimum).
- Preveri, da je rešitev v ekonomskem definicijskem območju (q ≥ 0, p ≥ 0), in izračunaj ceno in dobiček.

> **Zgled (maksimalni dobiček).** p = 90 − q, C(q) = q²/2 + 30q + 400. π = 90q − q² − q²/2 − 30q − 400 = 60q − 1,5q² − 400. π′ = 60 − 3q = 0 da q = 20, π″ = −3 < 0. Cena p = 70, dobiček π = 1.200 − 600 − 400 = 200. Preverba: MR = 90 − 2q = 50 in MC = q + 30 = 50.

### Koeficient elastičnosti
- **E_y,x = (x/y)·y′**: za približno koliko odstotkov se spremeni y, če x povečamo za 1 %. Za majhne spremembe: relativna sprememba y ≈ E · relativna sprememba x.
- Elastičnost je brez enot, smerni koeficient y′ pa ima enote (zato se ne smeta zamenjati).
- Razvrstitev po absolutni vrednosti E: **elastična** (večja od 1), **neelastična** (manjša od 1), **usklajeno (enotsko) elastična** (enaka 1), popolnoma neelastična (E = 0). Negativen predznak: y in x se gibljeta v nasprotnih smereh (običajno pri povpraševanju).
- **Pravila:** E konstante = 0; E(c·f) = E(f); E(f·g) = E(f) + E(g); E(f/g) = E(f) − E(g); E(xʳ) = r (potenčna funkcija ima konstantno elastičnost); E(e^(g(x))) = x·g′(x); E(ln x) = 1/ln x.
- Linearno povpraševanje D = a − bp: E = −bp/(a − bp). Elastičnost se vzdolž premice spreminja: pri nizkih cenah je neelastično, pri p > a/(2b) elastično, pri p = a/(2b) usklajeno elastično.

> **Zgled (linearno povpraševanje).** D(p) = 80 − 4p. Ekonomsko območje [0, 20]. E = −4p/(80 − 4p) = −p/(20 − p). Pri p = 10 je E = −1, pri p < 10 je povpraševanje neelastično, pri 10 < p ≤ 20 elastično. Pri p = 15 je E = −3: dvig cene za 2 % zmanjša količino za približno 6 %.

> **Zgled (eksponentno povpraševanje).** D(p) = 200·e^(−0,05p). E = p·(−0,05) = −0,05p. Pri p = 30 je E = −1,5 (elastično: 1 % dražje pomeni približno 1,5 % manj prodaje). E = −1 pri p = 20.

> **Zgled (pravilo za produkt).** D(p) = (20 − p)·e^(−0,1p). E(20 − p) = −p/(20 − p), E(e^(−0,1p)) = −0,1p. Pri p = 10: E = −1 + (−1) = −2.

### Elastičnost in prihodek
- R(p) = p·D(p), R′(p) = D + p·D′ = D·(1 + E). Pri neelastičnem povpraševanju (E med −1 in 0) dvig cene poveča prihodek, pri elastičnem ga zmanjša.
- Isto po količini: MR = p·(1 + 1/E). Pri elastičnem povpraševanju je MR > 0, pri neelastičnem MR < 0, pri E = −1 je MR = 0.
- Povprečni prihodek R/q je enak ceni p.
- **Prihodek je največji pri ceni, kjer je E = −1.** Pri D(p) = 200·e^(−0,05p) je to p = 20, R = 20·200·e⁻¹ ≈ 1.471,52.

### Tipične pasti
- Pozabljen faktor p/q (napišeš le odvod D′).
- Ekonomsko območje: pri q ≥ 0 je krajišče vključeno (q = 0 je dopustno).
- E = −1 rešuješ kot enačbo v p; rezultat preveri, da je v ekonomskem območju.
- MR = MC je pogoj za dobiček, AC = MC pa za najnižji povprečni strošek; ne zamenjaj.
`;

module.exports = {
  NOTES_K1: [NOTES_K1, NOTES_K1_2, NOTES_K1_3, NOTES_K1_4, NOTES_K1_5].join(''),
  NADOMESTI: {
    NOTES_K1: {
      'Elementarne funkcije': ['Funkcije in elastičnost'],
      'Odvod in diferencial': ['Odvodi in ekstremi'],
      'Potek funkcije': ['Odvodi in ekstremi'],
      'Taylorjev polinom': [],
      'Ekonomske uporabe odvoda': ['Funkcije in elastičnost', 'Odvodi in ekstremi'],
    },
  },
};
