/* Blok b: teme 6-10 (funkcije dveh spremenljivk, kompozitum, nedoločeni in določeni integral, finančna matematika). */
const NOTES_K1 = `## Funkcije dveh spremenljivk

Funkcija dveh spremenljivk z = f(x, y) vsakemu paru (x, y) iz definicijskega območja (dela ravnine) priredi eno število. Graf je ploskev v prostoru. V ekonomiji: proizvodnja Q(K, L) je odvisna od kapitala in dela, koristnost U(x, y) od količin dveh dobrin, dobiček π(x, y) od količin dveh izdelkov. Definicijsko območje določamo kot pri eni spremenljivki: imenovalec ≠ 0, pod sodim korenom ≥ 0, argument ln > 0 (npr. f(x, y) = ln(x − 2y) zahteva x > 2y, torej polravnino pod premico y = x/2).

### Parcialni odvodi prvega reda

- **f_x** (odvod po x): y obravnavamo kot konstanto in odvajamo po x. **f_y**: x je konstanta, odvajamo po y.
- Pomen: f_x pove, za koliko se približno spremeni f, če x povečamo za 1 enoto, y pa ostane enak. Geometrijsko je to naklon tangente na prerez ploskve pri stalnem y.
- Ekonomsko: Q_K je **mejni proizvod kapitala**, Q_L **mejni proizvod dela**, U_x **mejna koristnost** prve dobrine.
- **Parcialna elastičnost**: E_f,x = (x/f)·f_x in E_f,y = (y/f)·f_y - za koliko % se spremeni f, če x (oziroma y) povečamo za 1 %, druga spremenljivka pa ostane enaka. Pri Q = A·K^α·L^β sta parcialni elastičnosti kar α in β.
- Pasti: člen, ki vsebuje le drugo spremenljivko, ima odvod 0 (npr. (y³)_x = 0); člen, ki vsebuje obe, odvajamo kot produkt s konstanto (npr. (x²y)_x = 2xy).

### Parcialni in totalni diferencial

- Parcialna diferenciala: d_x f = f_x·Δx in d_y f = f_y·Δy (sprememba ene spremenljivke).
- **Totalni diferencial**: df = f_x·Δx + f_y·Δy (odvoda izračunamo v izhodiščni točki). Velja Δf ≈ df, torej f(x + Δx, y + Δy) ≈ f(x, y) + f_x·Δx + f_y·Δy. To je prirastek na tangentni ravnini; ocena je dobra pri majhnih Δx in Δy.
- **Ohranjanje vrednosti**: če želimo, da f ostane približno enaka, postavimo df = 0 in dobimo Δy ≈ −(f_x/f_y)·Δx.
- Pasti: predznak spremembe (zmanjšanje je negativen Δ); odvoda moraš izračunati v izhodiščni, ne v novi točki.

> **Zgled (totalni diferencial).** f(x, y) = x³y + 2x·√y v točki (1, 4). f_x = 3x²y + 2√y = 12 + 4 = 16, f_y = x³ + x/√y = 1 + 0,5 = 1,5, f(1, 4) = 8. Pri Δx = 0,1 in Δy = −0,2 je df = 16·0,1 + 1,5·(−0,2) = 1,6 − 0,3 = 1,3, torej f(1,1; 3,8) ≈ 9,3 (natančno 9,35). Da f ostane enaka, ko x povečamo za 0,03: Δy ≈ −(16/1,5)·0,03 = −0,32, y zmanjšamo za približno 0,32.

### Parcialni odvodi drugega reda

- f_xx = (f_x)_x, f_yy = (f_y)_y in mešana f_xy = (f_x)_y, f_yx = (f_y)_x.
- Pri »lepih« funkcijah (zvezni mešani odvodi) velja **f_xy = f_yx** - vrstni red odvajanja ni pomemben. Enakost je hkrati dober preizkus računa.

### Stacionarne točke in klasifikacija

1. Izračunaj f_x in f_y ter reši sistem **f_x = 0, f_y = 0**. Rešitve so stacionarne točke (tam je tangentna ravnina vodoravna in df = 0). Ekstrem v notranjosti območja je lahko le v stacionarni točki.
2. Izračunaj f_xx, f_yy, f_xy in za vsako točko posebej **D = f_xx·f_yy − (f_xy)²**.
3. Odločitev:

| D v točki | f_xx v točki | Vrsta točke |
|---|---|---|
| D > 0 | f_xx > 0 | lokalni minimum |
| D > 0 | f_xx < 0 | lokalni maksimum |
| D < 0 | ni pomembno | sedlo (ni ekstrema) |
| D = 0 | - | test ne odloči |

- Pri D > 0 imata f_xx in f_yy vedno isti predznak, zato je vseeno, katerega pogledaš.
- Pasti: deljenje enačbe s spremenljivko (npr. 2xy = 2x deliš z x in izgubiš rešitev x = 0) - raje izpostavi in obravnavaj oba primera; točke zunaj definicijskega območja (npr. x ≤ 0 pri ln x) zavrži; v D je mešani odvod na kvadrat, ne pomnožen z 2; D računaj v vsaki točki posebej.

> **Zgled (stacionarne točke).** f(x, y) = 2x³ + y² − 6xy + 1. f_x = 6x² − 6y = 0 da y = x², f_y = 2y − 6x = 0 da y = 3x. Torej x² = 3x, x(x − 3) = 0: točki T₁(0, 0) in T₂(3, 9). Drugi odvodi: f_xx = 12x, f_yy = 2, f_xy = −6, D = 24x − 36. V T₁: D = −36 < 0, sedlo. V T₂: D = 72 − 36 = 36 > 0 in f_xx = 36 > 0, lokalni minimum z vrednostjo f(3, 9) = 54 + 81 − 162 + 1 = −26.

### Ekonomska uporaba: največji dobiček pri dveh izdelkih

Dobiček π(x, y) = prihodek − stroški; x in y sta količini izdelkov. Maksimum iščemo s π_x = 0, π_y = 0 in preverimo D > 0, π_xx < 0. Na koncu preveri, da sta količini pozitivni.

> **Zgled (dobiček).** Podjetje izdeluje dve vrsti kolesarskih čelad v količinah x in y (v sto kosih na mesec), dobiček v sto EUR je π(x, y) = 40x + 50y − x² − xy − y² − 100. π_x = 40 − 2x − y = 0, π_y = 50 − x − 2y = 0, od tod x = 10 in y = 20. π_xx = −2, π_yy = −2, π_xy = −1, D = 4 − 1 = 3 > 0 in π_xx < 0, torej maksimum. π(10, 20) = 400 + 1000 − 100 − 200 − 400 − 100 = 600 (60.000 EUR).

> **Zgled (mejni proizvod in elastičnost).** Q(K, L) = 20·K^0,5·L^0,4 pri K = 16, L = 32. Q = 20·4·4 = 320. Q_K = 10·K^(−0,5)·L^0,4 = 10·0,25·4 = 10, Q_L = 8·K^0,5·L^(−0,6) = 8·4·0,125 = 4. Parcialni elastičnosti: E_Q,K = 16·10/320 = 0,5 in E_Q,L = 32·4/320 = 0,4 (kar eksponenta). Če delo povečamo za 1 %, proizvodnja zraste za približno 0,4 %.

## Kompozitum

### Definicija in vrstni red

- **Kompozitum** (sestavljena funkcija) f∘g je funkcija (f∘g)(x) = f(g(x)): najprej na x deluje **notranja** funkcija g, na njen rezultat pa **zunanja** f.
- Vrstni red je pomemben: v splošnem f∘g ≠ g∘f. Primer: f(x) = eˣ, g(x) = x² − 1 da (f∘g)(x) = e^(x² − 1), (g∘f)(x) = (eˣ)² − 1 = e^(2x) − 1.
- Vrednost v točki računamo od znotraj navzven: (f∘g)(2) = f(g(2)) = f(3) = e³.

### Definicijsko območje kompozituma

D(f∘g) = {x ∈ D_g : g(x) ∈ D_f}. Postopek: (1) x mora biti v D_g; (2) vrednost g(x) mora ustrezati pogoju zunanje funkcije (pri ln: g(x) > 0, pri √: g(x) ≥ 0, pri ulomku: imenovalec ≠ 0); (3) neenačbo z racionalno funkcijo rešiš s tabelo predznakov (ničle števca in imenovalca razdelijo os na intervale).

> **Zgled (definicijsko območje).** f(x) = ln x, g(x) = (x − 1)/(x + 2). Zahtevamo (x − 1)/(x + 2) > 0. Ničla števca 1, ničla imenovalca −2; predznak: za x < −2 je ulomek pozitiven, na (−2, 1) negativen, za x > 1 pozitiven. D = (−∞, −2) ∪ (1, ∞). Pozor: x = 1 ni vključen, ker ln 0 ne obstaja.

### Razstavljanje (dekompozicija)

Dano funkcijo h zapišemo kot h = f∘g: notranja g je »izraz v oklepaju, eksponentu ali pod korenom«, zunanja f je operacija, ki jo izvedemo zadnjo. Primer: h(x) = √(3x² + 1) ima g(x) = 3x² + 1 in f(u) = √u; h(x) = (ln x)³ ima g(x) = ln x in f(u) = u³, medtem ko ima ln(x³) obratni vrstni red. Razstavljanje je osnova za verižno pravilo in za uvedbo nove spremenljivke pri integralih.

### Odvod kompozituma (verižno pravilo)

- (f∘g)′(x) = f′(g(x))·g′(x): odvod zunanje, izračunan v notranji, krat odvod notranje.
- Pogosti primeri z racionalno notranjo funkcijo r(x): (e^r)′ = e^r·r′, (ln r)′ = r′/r, (√r)′ = r′/(2√r).
- Posledica: e^u, ln u in √u so naraščajoče funkcije, zato imajo e^r, ln r in √r (na svojem definicijskem območju) iste intervale naraščanja in padanja ter iste stacionarne točke kot r. Vrednost ekstrema pa je f(r(x₀)).

> **Zgled (odvod).** h(x) = ln(x² + 4x + 8). h′(x) = (2x + 4)/(x² + 4x + 8); izraz pod ln je vedno pozitiven (diskriminanta 16 − 32 < 0), zato D = ℝ. Stacionarna točka x = −2, ista kot pri r(x) = x² + 4x + 8 (minimum r(−2) = 4), torej minimum h(−2) = ln 4 ≈ 1,39.

### Graf kompozituma z racionalno funkcijo

Najprej skiciraš r(x) (ničle, poli, asimptota, predznak), nato graf »preslikaš«:

| Lastnost | √r(x) | e^r(x) | ln r(x) |
|---|---|---|---|
| Definicijsko območje | r(x) ≥ 0 | kot pri r | r(x) > 0 |
| Ničle | ničle r | ni ničel, graf je nad osjo | kjer je r(x) = 1 |
| Posebne točke | r = 1 da vrednost 1 | r = 0 da vrednost 1 | r = e da vrednost 1 |
| Kje je vrednost pod 1 | kjer 0 ≤ r < 1 (tam √r > r) | kjer r < 0 (tam 0 < e^r < 1) | kjer 0 < r < 1 (tam ln r < 0) |
| Pol r, kjer r → +∞ | → +∞ | → +∞ | → +∞ |
| Pol r, kjer r → −∞ | ni definirano | → 0 (luknja, ne asimptota) | ni definirano |
| r → c pri x → ±∞ | asimptota y = √c | asimptota y = e^c | asimptota y = ln c (c > 0) |
| Ničla r | vrednost 0 | vrednost 1 | navpična asimptota (→ −∞) |

> **Zgled (e na racionalno funkcijo).** h(x) = e^((x − 2)/(x + 1)). D = ℝ \\ {−1}. Ničla notranje funkcije x = 2 da točko (2, 1). Začetna vrednost h(0) = e^(−2) ≈ 0,14. Pri x → −1 z leve je (x − 2)/(x + 1) → +∞, zato h → +∞ (navpična asimptota); z desne je → −∞, zato h → 0. Pri x → ±∞ notranja funkcija gre proti 1, zato je vodoravna asimptota y = e ≈ 2,72. Ničel h nima.

> **Zgled (ln racionalne funkcije).** h(x) = ln((x² − 9)/(x + 1)). Ničli števca ±3, pol −1. Ulomek je pozitiven na (−3, −1) in (3, ∞), zato D = (−3, −1) ∪ (3, ∞). Ničle h: (x² − 9)/(x + 1) = 1 da x² − x − 10 = 0, x = (1 ± √41)/2, torej x ≈ −2,70 in x ≈ 3,70 (obe v D). Pri x → −3 z desne in x → 3 z desne gre h → −∞, pri x → −1 z leve h → +∞.

Pasti: pri ln pozabljena zahteva r > 0 (in ne ≥ 0); pri e^r iskanje ničel (jih ni); zamenjava f∘g in g∘f; pri definicijskem območju pozabljen pol notranje funkcije.

## Nedoločeni integral

### Pojem

- F je **nedoločeni integral** (primitivna funkcija) funkcije f, če je F′(x) = f(x). Pišemo ∫ f(x) dx = F(x) + C.
- Primitivnih funkcij je neskončno, razlikujejo se za konstanto C (odvod konstante je 0). Dva na videz različna rezultata sta lahko oba pravilna, če se razlikujeta le za konstanto.
- **Preizkus**: rezultat odvajaj; dobiti moraš integrand. To je najzanesljivejša kontrola na izpitu.
- Linearnost: ∫(f ± g) = ∫f ± ∫g in ∫k·f = k·∫f. Za produkt in kvocient pravila »integral produkta = produkt integralov« NI.

### Tabela osnovnih integralov

| Funkcija | Integral |
|---|---|
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n + 1) + C |
| 1/x | ln(absolutna vrednost x) + C |
| eˣ | eˣ + C |
| e^(ax + b) | e^(ax + b)/a + C |
| aˣ | aˣ/ln a + C |
| (ax + b)ⁿ, n ≠ −1 | (ax + b)ⁿ⁺¹/(a(n + 1)) + C |
| 1/(ax + b) | (1/a)·ln(absolutna vrednost ax + b) + C |
| cos x / sin x | sin x + C / −cos x + C |

Koren in ulomek najprej zapiši kot potenco: √x = x^(1/2), 1/x³ = x⁻³, zato ∫ 1/x³ dx = −1/(2x²) + C. Pri 1/x pišemo ln|x|, ker je funkcija definirana tudi za negativne x.

### Uvedba nove spremenljivke (substitucija)

Uporabiš jo, ko integrand vsebuje sestavljeno funkcijo f(g(x)) in (do konstante natančno) še odvod notranje funkcije g′(x).
1. Izberi u = g(x) (notranja funkcija).
2. Izračunaj du = g′(x) dx in izrazi dx ali kar celoten izraz g′(x) dx.
3. Ves integral prepiši v spremenljivko u (x ne sme ostati), integriraj.
4. Vrni u = g(x).

Posebej uporabno: ∫ g′(x)/g(x) dx = ln|g(x)| + C (števec je odvod imenovalca).

> **Zgled (substitucija).** ∫ x²·(x³ + 2)⁴ dx: u = x³ + 2, du = 3x² dx, x² dx = du/3. Integral je ∫ u⁴ du/3 = u⁵/15 + C = (x³ + 2)⁵/15 + C. Drugi primer: ∫ (2x + 3)/(x² + 3x + 5) dx = ln(x² + 3x + 5) + C, ker je števec odvod imenovalca (imenovalec je vedno pozitiven, absolutna vrednost ni potrebna).

### Integracija po delih (per partes)

Formula ∫ u dv = u·v − ∫ v du izhaja iz pravila za odvod produkta. Uporabiš jo za produkt polinoma in transcendentne funkcije (eˣ, ln x).
- Izbira: **u** je del, ki se z odvajanjem poenostavi; **dv** del, ki ga znaš integrirati. Pri polinom·eksponentna je u = polinom; pri polinom·ln x je u = ln x (ln x znamo odvajati, ne pa neposredno integrirati).
- Pri x²·eˣ postopek ponoviš dvakrat (vsakič se stopnja polinoma zniža za 1).
- ∫ ln x dx = x·ln x − x + C (u = ln x, dv = dx).

> **Zgled (per partes).** ∫ (2x + 1)·e^(−x) dx: u = 2x + 1, dv = e^(−x) dx, du = 2 dx, v = −e^(−x). Dobimo −(2x + 1)e^(−x) + ∫ 2e^(−x) dx = −(2x + 1)e^(−x) − 2e^(−x) + C = −(2x + 3)·e^(−x) + C. Preizkus: odvod je −2e^(−x) + (2x + 3)e^(−x) = (2x + 1)e^(−x).

> **Zgled (per partes z ln).** ∫ x²·ln x dx: u = ln x, dv = x² dx, v = x³/3. Rezultat x³/3·ln x − ∫ x³/3 · 1/x dx = x³·ln x/3 − x³/9 + C.

### Racionalne funkcije: parcialni ulomki

1. **Stopnja**: če stopnja števca ni manjša od stopnje imenovalca, najprej deli polinoma (kvocient + ostanek/imenovalec).
2. **Razcep imenovalca** na linearne faktorje (ničle imenovalca).
3. **Nastavek**: vsak enostaven faktor (x − a) da člen A/(x − a); dvojni faktor (x − a)² da dva člena B/(x − a) + C/(x − a)².
4. **Koeficienti**: pomnoži z imenovalcem in vstavi ničle (hitro) ali primerjaj koeficiente pri istih potencah.
5. **Integriraj**: ∫ A/(x − a) dx = A·ln|x − a|, ∫ C/(x − a)² dx = −C/(x − a).

> **Zgled (z deljenjem).** ∫ (x² + 2x − 2)/(x² − x − 2) dx. Stopnji sta enaki, deljenje da 1 + 3x/(x² − x − 2). Imenovalec (x − 2)(x + 1); 3x = A(x + 1) + B(x − 2): x = 2 da A = 2, x = −1 da B = 1. Rezultat: x + 2·ln|x − 2| + ln|x + 1| + C.

> **Zgled (dvojni faktor).** ∫ (x + 3)/(x(x − 1)²) dx. Nastavek A/x + B/(x − 1) + C/(x − 1)²; x + 3 = A(x − 1)² + Bx(x − 1) + Cx. x = 0 da A = 3, x = 1 da C = 4, koeficient pri x² da A + B = 0, B = −3. Rezultat: 3·ln|x| − 3·ln|x − 1| − 4/(x − 1) + C.

Pasti: pozabljena konstanta C; ∫ 1/x² ni ln (je −1/x); pri substituciji ostane del integranda v x; pri parcialnih ulomkih pozabljeno deljenje ali en člen pri dvojnem faktorju; znak minus pri v = −e^(−x).

## Določeni integral

### Pojem in Newton-Leibnizova formula

- Za pozitivno funkcijo je ∫ₐᵇ f(x) dx ploščina lika med grafom in osjo x na [a, b]. Določimo jo kot limito vsot pravokotnikov (Riemannove vsote), ko gredo širine delilnih intervalov proti 0.
- **Osnovni izrek analize (Newton-Leibniz)**: če je f zvezna in F katera koli njena primitivna funkcija, je ∫ₐᵇ f(x) dx = F(b) − F(a). Konstanta C se odšteje, zato je ne pišemo.
- Rezultat je **število** (ne funkcija), lahko tudi negativno: dele pod osjo x šteje negativno.

### Lastnosti

- Aditivnost: ∫ₐᵇ f = ∫ₐᶜ f + ∫ᶜᵇ f za vsak c.
- Zamenjava mej spremeni predznak: ∫ᵇₐ f = −∫ₐᵇ f; ∫ₐᵃ f = 0.
- Linearnost: ∫ₐᵇ (αf + βg) = α∫ₐᵇ f + β∫ₐᵇ g.
- **Povprečna vrednost** funkcije na [a, b]: f̄ = (1/(b − a))·∫ₐᵇ f(x) dx.
- Soda funkcija: ∫ od −a do a je 2·∫ od 0 do a; liha funkcija: ∫ od −a do a je 0.
- Integral kot funkcija zgornje meje je odvedljiv in njegov odvod je f(x).
- Pri **substituciji** v določenem integralu preračunaj meje v novo spremenljivko (in se ne vračaš k x). Pri **per partes**: ∫ₐᵇ u dv = [u·v]ₐᵇ − ∫ₐᵇ v du.

### Ploščine

1. Poišči ničle funkcije (oziroma presečišča krivulj), ki razdelijo interval.
2. Na vsakem delu ugotovi, katera krivulja je zgoraj (vstavi testno točko).
3. Ploščina med krivuljama na [a, b] je ∫ₐᵇ (zgornja − spodnja) dx; ploščina med f in osjo x je vsota absolutnih vrednosti integralov po delih, kjer f ne spremeni predznaka.

> **Zgled (ploščina med krivuljama).** y = x² − 2x in y = x + 4. Presečišči: x² − 3x − 4 = 0, x = −1 in x = 4. Na vmesnem intervalu je premica zgoraj (pri x = 0: 4 > 0). Ploščina = ∫ od −1 do 4 (−x² + 3x + 4) dx = [−x³/3 + 3x²/2 + 4x] od −1 do 4 = 56/3 − (−13/6) = 125/6 ≈ 20,83.

Past: integral funkcije, ki seka os x, ni ploščina - npr. ∫ od 0 do 3 (x − 1) dx = 1,5, ploščina pa je 0,5 + 2 = 2,5.

### Posplošeni (izlimitirani) integral

**1. vrsta - neomejen interval**: ∫ₐ^∞ f(x) dx = lim (b → ∞) ∫ₐᵇ f(x) dx. Če limita obstaja in je končna, integral **konvergira**, sicer divergira.
- ∫₁^∞ 1/xᵖ dx konvergira natanko za p > 1 (vrednost 1/(p − 1)); za p ≤ 1 divergira.
- ∫₀^∞ e^(−kx) dx = 1/k za k > 0.

**2. vrsta - neomejena funkcija**: če gre f → ±∞ v točki c (singularna točka, npr. ničla imenovalca), integral razbiješ v c in vsak del izračunaš z limito, ki se točki c približuje od ustrezne strani.
- ∫₀¹ 1/xᵖ dx konvergira natanko za p < 1 (vrednost 1/(1 − p)).
- Če je singularna točka **znotraj** intervala, je obvezno razbitje. Integral konvergira le, če konvergirata oba dela.

> **Zgled (posplošena integrala).** ∫₂^∞ 3/x² dx = lim [−3/x] od 2 do b = 0 − (−3/2) = 1,5. ∫ od −1 do 8 dx/∛x: singularna točka 0 je znotraj, zato razbijemo. Primitivna funkcija je (3/2)·x^(2/3); levi del da (3/2)·(0 − 1) = −1,5, desni (3/2)·(4 − 0) = 6, skupaj 4,5.

> **Zgled (past).** ∫ od −1 do 1 dx/x²: »direktno« bi dobili [−1/x] od −1 do 1 = −2, kar je nesmisel (integrand je pozitiven). Ker 1/x² v 0 ni omejena, razbijemo: ∫₀¹ dx/x² divergira, zato divergira tudi celoten integral.

### Uporaba v ekonomiji

- **Stroški iz mejnih stroškov**: C(q) = ∫ MC(q) dq + K, konstanto K določimo iz fiksnih stroškov (C(0) = FC) ali iz znane vrednosti C(q₀). Sprememba stroškov pri povečanju proizvodnje s q₁ na q₂ je ∫ od q₁ do q₂ MC(q) dq (fiksni stroški se odštejejo).
- **Prihodek in povpraševanje iz mejnega prihodka**: R(q) = ∫ MR(q) dq, konstanta iz R(0) = 0 (brez prodaje ni prihodka). Ker je R = p·q, je funkcija povpraševanja (cena) p(q) = R(q)/q.
- Past: MR ni cena. Pri linearnem povpraševanju p = a − bq je MR = a − 2bq, zato ima cena pol manjši naklon kot MR.

> **Zgled (stroški).** Mejni stroški proizvodnje vrtnih klopi so MC(q) = 0,03q² − 1,2q + 20 (EUR na klop), fiksni stroški 500 EUR. C(q) = 0,01q³ − 0,6q² + 20q + 500, C(50) = 1.250 − 1.500 + 1.000 + 500 = 1.250 EUR. Povečanje proizvodnje s 40 na 50 klopi poveča stroške za C(50) − C(40) = 1.250 − 980 = 270 EUR.

> **Zgled (povpraševanje).** MR(q) = 120 − 0,8q (EUR). R(q) = 120q − 0,4q² (R(0) = 0), cena p(q) = R/q = 120 − 0,4q. Pri q = 100 je cena 80 EUR, mejni prihodek pa le 40 EUR.

## Finančna matematika

Oznake: G₀ začetna (sedanja) vrednost glavnice, Gₙ končna vrednost, p letna obrestna mera v % (p.a.), r = 1 + p/100 obrestovalni faktor, n število obdobij, d število dni.

### Navadni obrestni račun

Obresti se računajo vedno od iste osnove (ne pripisujejo se glavnici).
- Za leto: o = G₀·p/100; za m mesecev: o = G₀·p·m/1200; za d dni: o = G₀·p·d/36500 (način K/365: dnevi po koledarju, leto 365 dni; pri K/360 je v imenovalcu 36000).
- **Dekurzivno**: obresti na koncu obdobja od začetne vrednosti, G = G₀ + o.
- **Anticipativno**: obresti se obračunajo in odtegnejo na začetku od končne vrednosti, G₀ = G·(1 − p·d/36500). Za jemalca manj ugodno: anticipativna mera p ustreza dekurzivni p_d = 100·p/(100 − p).

> **Zgled (navadne obresti).** 4.500 EUR za 75 dni pri 3,2 % p.a. (K/365, dekurzivno): o = 4500·3,2·75/36500 = 29,59 EUR. Posojilo, ki ga moramo čez 90 dni vrniti v znesku 5.000 EUR, pri 8 % p.a. anticipativno: izplačajo nam 5000·(1 − 0,08·90/365) = 4.901,37 EUR. Letna anticipativna mera 8 % ustreza dekurzivni 800/92 = 8,70 %.

### Obrestno obrestni račun

- Obresti se ob koncu vsakega kapitalizacijskega obdobja pripišejo glavnici in se naprej obrestujejo: **Gₙ = G₀·rⁿ** (naobrestenje), **G₀ = Gₙ/rⁿ** (razobrestenje, diskontiranje).
- Primer: 2.400 EUR za 6 let pri 3,5 % p.a. in letni kapitalizaciji da 2400·1,035⁶ = 2.950,21 EUR.

### Relativna in konformna obrestna mera

Ko je kapitalizacija m-krat na leto (m = 2 pri polletni, m = 4 pri četrtletni in m = 12 pri mesečni), potrebujemo obrestno mero za krajše obdobje.

| | Relativna | Konformna |
|---|---|---|
| Obrestna mera za obdobje | p/m | (ᵐ√r − 1)·100 |
| Faktor za obdobje | 1 + p/(100m) | ᵐ√r |
| Končna vrednost po 1 letu | večja kot pri letni kapitalizaciji | enaka kot pri letni kapitalizaciji |
| Efektivna letna mera | ((1 + p/(100m))ᵐ − 1)·100 > p | točno p |

> **Zgled (primerjava).** p = 6 % p.a., četrtletna kapitalizacija. Relativna mera je 1,5 % na četrtletje, efektivno letno (1,015⁴ − 1)·100 = 6,14 %. Konformna mera je (1,06^(1/4) − 1)·100 = 1,47 % na četrtletje in da točno 6 % na leto.

### Periodična plačila (rente)

- **Postnumerandno** = plačilo na koncu obdobja, **prenumerandno** = na začetku. Prenumerandno plačilo je obrestovano eno obdobje dlje, zato je vsaka vrednost pomnožena z r.
- Končna vrednost n plačil a (na dan zadnjega postnumerandnega plačila): a·(rⁿ − 1)/(r − 1); prenumerandno ob koncu n-tega obdobja: a·r·(rⁿ − 1)/(r − 1).
- Sedanja vrednost n postnumerandnih plačil: a·(rⁿ − 1)/(rⁿ·(r − 1)); prenumerandnih: še krat r.
- Če se obdobje plačil ne ujema s kapitalizacijo (npr. plačila četrtletno, kapitalizacija mesečno), vzameš faktor za obdobje plačil (npr. r³ za četrtletje pri mesečnem r) ali posamezne zneske diskontiraš enega za drugim.
- **Večna renta** (neskončno plačil): sedanja vrednost postnumerandne je a/(r − 1), prenumerandne a·r/(r − 1). Obratno: iz glavnice G dobimo večno postnumerandno rento a = G·(r − 1), torej le obresti.
- **Načelo ekvivalence glavnic**: vsota vseh vplačil, preračunanih na isti termin (redukcijski termin), je enaka vsoti vseh izplačil, preračunanih na ta termin. Termin izbereš sam (začetek, konec, zadnje plačilo), rezultat je enak. Najprej nariši časovno premico in označi vsa plačila.

> **Zgled (renta).** 5 let na koncu vsakega četrtletja vlagamo 200 EUR, 4 % p.a., konformna četrtletna kapitalizacija (r = 1,04^(1/4)). Stanje po zadnjem vplačilu: 200·(r²⁰ − 1)/(r − 1) = 4.397,52 EUR; če bi vlagali na začetku četrtletij, bi imeli ob koncu 5. leta 4.440,85 EUR. Večna letna renta 500 EUR pri 4 % ima sedanjo vrednost 500/0,04 = 12.500 EUR (postnumerandno) oziroma 13.000 EUR (prenumerandno).

### Presoja investicij: NSV in interna stopnja donosnosti

- **Neto sedanja vrednost**: NSV = D₁/r + D₂/r² + … + Dₙ/rⁿ − I₀ (I₀ vložek danes, Dₜ donos na koncu leta t, r iz diskontne stopnje p).
- Odločitev: NSV > 0 se splača (donosi pokrijejo vložek in zahtevani donos p), NSV < 0 se ne splača. Med projekti z enakim vložkom ima prednost večja NSV.
- NSV pada, ko diskontna stopnja raste (oddaljeni donosi so vredni manj).
- **Interna stopnja donosnosti (IRR)** je diskontna stopnja, pri kateri je NSV = 0 - »donosnost projekta«. Če je NSV(p) > 0, je IRR > p. IRR iščemo z enačbo (za 2 leti kvadratna v r) ali s poskušanjem med stopnjo s pozitivno in stopnjo z negativno NSV.

> **Zgled (NSV).** Vložek 50.000 EUR, donosi 18.000, 22.000 in 20.000 EUR ob koncu 1., 2. in 3. leta, p = 6 %. NSV = 18000/1,06 + 22000/1,06² + 20000/1,06³ − 50000 = 3.353,44 EUR > 0, naložba se splača. IRR je približno 9,52 % (pri tej stopnji je NSV = 0).

### Zvezno obrestovanje

- Če kapitalizacijo izvajamo vedno pogosteje (m → ∞), gre (1 + p/(100m))ᵐ proti e^(p/100). Končna vrednost po t letih: **G_t = G₀·e^(p·t/100)**, vrednost pred t leti (diskontiranje): G₀·e^(−p·t/100). Čas t je v letih (18 mesecev = 1,5 leta).
- Zvezno obrestovanje da pri isti p malo več kot letna kapitalizacija: 5.000 EUR za 4 leta pri 3 % da zvezno 5000·e^0,12 = 5.637,48 EUR, letno pa 5.627,54 EUR.

### Amortizacija (odplačilo) kredita

Vsaka **anuiteta** (obrok) = **obresti** od ostanka dolga + **razdolžnina** (del, za katerega se dolg zmanjša). Obresti v obdobju k so ostanek dolga po k − 1 obdobjih krat p/100.

| | Obročni način | Anuitetni način |
|---|---|---|
| Kaj je enako | razdolžnina Q = D₀/n | anuiteta a = D₀·rⁿ·(r − 1)/(rⁿ − 1) |
| Anuiteta skozi čas | pada (obresti padajo) | ostaja enaka |
| Razdolžnina skozi čas | enaka | raste |
| Skupne obresti | manjše | večje (dolg se na začetku zmanjšuje počasneje) |

Amortizacijski načrt je tabela po obdobjih: anuiteta, obresti, razdolžnina, ostanek dolga. Preizkus: vsota razdolžnin = začetni dolg; vsota anuitet = vsota obresti + vsota razdolžnin; zadnji ostanek je 0.

> **Zgled (obročni način).** Kredit 24.000 EUR, 5 % p.a., 4 letne postnumerandne anuitete. Q = 6.000 EUR; obresti 1.200, 900, 600, 300 EUR; anuitete 7.200, 6.900, 6.600, 6.300 EUR; skupaj obresti 3.000 EUR.

> **Zgled (anuitetni način, isti kredit).** a = 24000·1,05⁴·0,05/(1,05⁴ − 1) = 6.768,28 EUR.

| Leto | Anuiteta | Obresti | Razdolžnina | Ostanek dolga |
|---|---|---|---|---|
| 0 | - | - | - | 24.000,00 |
| 1 | 6.768,28 | 1.200,00 | 5.568,28 | 18.431,72 |
| 2 | 6.768,28 | 921,59 | 5.846,70 | 12.585,02 |
| 3 | 6.768,28 | 629,25 | 6.139,03 | 6.445,98 |
| 4 | 6.768,28 | 322,30 | 6.445,98 | 0,00 |

Skupne obresti 3.073,14 EUR, kar je več kot pri obročnem načinu.

Pasti: relativna namesto konformne mere (ali obratno); zamenjava pre- in postnumerandnega (napaka za faktor r); napačen eksponent pri odlogu (preštej obdobja na časovni premici); dnevi in meseci v obrestnem računu (18 mesecev = 1,5 leta); obresti pri obročnem načinu od začetnega namesto od ostanka dolga.
`;

module.exports = {
  NOTES_K1,
  NADOMESTI: {
    NOTES_K1: {
      'Funkcije dveh spremenljivk': ['Funkcije dveh spremenljivk'],
      'Kompozitum': [],
      'Nedoločeni integral': ['Integrali'],
      'Določeni integral': [],
      'Finančna matematika': ['Finančna matematika'],
    },
  },
};
