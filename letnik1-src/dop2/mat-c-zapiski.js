/* mat, blok c: zapiski za teme 11-18 (matrike, determinante, rang, sistemi; kombinatorika, verjetnost, slučajne spremenljivke). */
const NOTES_K2 = `## Matrike in matrične enačbe

Matrika velikosti m × n je pravokotna tabela števil z m vrsticami in n stolpci. Element v i-ti vrstici in j-tem stolpcu označimo a_ij (najprej vrstica, nato stolpec). Matrike pišemo po vrsticah, npr. A = [[2, −1, 3], [0, 4, 1]] je matrika 2 × 3 (dve vrstici, trije stolpci).

### Posebne matrike
- **Kvadratna** matrika: m = n. Glavna diagonala so elementi a₁₁, a₂₂, …, aₙₙ.
- **Enotska (identična)** matrika I (ponekod E): enke na diagonali, drugod ničle. Velja A·I = A in I·A = A - pri množenju se obnaša kot število 1.
- **Ničelna** matrika 0: same ničle. A + (−A) = 0.
- **Transponirana** matrika Aᵀ: vrstice postanejo stolpci (prezrcalimo čez glavno diagonalo). Iz m × n nastane n × m.
- **Simetrična** matrika: Aᵀ = A (mogoče le pri kvadratni matriki).
- **Stolpec** (n × 1) in **vrstica** (1 × n) sta tudi matriki; sistem enačb zapišemo kot A·x = b, kjer je x stolpec neznank, b stolpec desnih strani.

### Računske operacije
- **Seštevanje in odštevanje**: le pri matrikah iste velikosti, po istoležnih elementih.
- **Množenje s številom**: vsak element pomnožimo s številom (kA).
- **Množenje matrik**: A (m × n) in B (n × p) lahko zmnožimo le, če ima A toliko stolpcev, kot ima B vrstic. Produkt AB je velikosti m × p; element c_ij je »vrstica i iz A krat stolpec j iz B« (vsota produktov istoležnih števil).
- **Množenje ni komutativno**: v splošnem AB ≠ BA. Lahko je AB definiran, BA pa ne, ali pa sta obe definirani, a različnih velikosti.
- Veljajo pa asociativnost (AB)C = A(BC), distributivnost A(B + C) = AB + AC in (A + B)C = AC + BC ter k(AB) = (kA)B = A(kB).
- Transponiranje: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ, (Aᵀ)ᵀ = A in **(AB)ᵀ = BᵀAᵀ** (vrstni red se obrne).

> **Zgled (produkt in vrstni red).** A = [[2, −1, 3], [0, 4, 1]] je 2 × 3, B = [[1, 5], [−2, 0], [3, 2]] je 3 × 2. AB je 2 × 2: prvi element je 2·1 + (−1)·(−2) + 3·3 = 13, skupaj AB = [[13, 16], [−5, 2]]. BA pa je 3 × 3: BA = [[2, 19, 8], [−4, 2, −6], [6, 5, 11]]. Že velikosti kažeta, da AB ≠ BA.

> **Zgled (uporaba: prihodek po trgovinah).** Matrika Q = [[20, 15, 10], [8, 30, 12]] pove prodane količine treh izdelkov (stolpci) v dveh trgovinah (vrstici), stolpec p = [[3], [2], [5]] pa cene v EUR. Q·p = [[20·3 + 15·2 + 10·5], [8·3 + 30·2 + 12·5]] = [[140], [144]] je prihodek vsake trgovine. Produkt p·Q ni definiran (3 × 1 krat 2 × 3).

### Inverzna matrika
- Za kvadratno matriko A je A⁻¹ tista matrika, za katero velja A·A⁻¹ = A⁻¹·A = I.
- A⁻¹ obstaja natanko takrat, ko je det A ≠ 0 (matrika je **obrnljiva** oziroma **nesingularna**). Pri det A = 0 je **singularna**.
- Za 2 × 2: A = [[a, b], [c, d]] → A⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]] (zamenjaj diagonalna elementa, izvendiagonalnima spremeni predznak, deli z determinanto).
- Za večje matrike: Gauss-Jordanova metoda [A | I] ~ [I | A⁻¹] (glej razdelek o sistemih) ali adjungiranka: A⁻¹ = adj A / det A, kjer je adj A transponirana matrika kofaktorjev.
- Lastnosti: (A⁻¹)⁻¹ = A, **(AB)⁻¹ = B⁻¹A⁻¹**, (Aᵀ)⁻¹ = (A⁻¹)ᵀ, (kA)⁻¹ = (1/k)·A⁻¹.

### Matrične enačbe - postopek
Matrik ne delimo. Enačbo najprej rešimo **algebrajsko** (z matrikami kot črkami), šele nato računamo.
1. Vse člene z X prestavi na eno stran, ostale na drugo.
2. X izpostavi **na pravi strani**: AX + kX = (A + kI)X (X ostane desno), XA − X = X(A − I) (X ostane levo). Število k pred X pišemo kot kI, ker matrike in števila ne moremo sešteti.
3. Pomnoži z inverzom z iste strani, na kateri stoji ob X:
   - AX = B → X = A⁻¹B (z leve),
   - XA = B → X = BA⁻¹ (z desne),
   - AXB = C → X = A⁻¹CB⁻¹.
4. Preveri velikosti (produkt mora biti definiran) in po možnosti naredi preizkus.

| Enačba | Preoblikovanje | Rešitev |
|---|---|---|
| AX + B = C | AX = C − B | X = A⁻¹(C − B) |
| XA + B = C | XA = C − B | X = (C − B)A⁻¹ |
| AX = kX + B | (A − kI)X = B | X = (A − kI)⁻¹B |
| XA = X + B | X(A − I) = B | X = B(A − I)⁻¹ |
| AXᵀ = B | Xᵀ = A⁻¹B | X = (A⁻¹B)ᵀ = Bᵀ(A⁻¹)ᵀ |

> **Zgled (enačba AX + 2X = B).** A = [[3, 2], [7, 1]], B = [[1, 0], [−2, 4]]. Izpostavimo X z desne: (A + 2I)X = B, A + 2I = [[5, 2], [7, 3]], det = 15 − 14 = 1, (A + 2I)⁻¹ = [[3, −2], [−7, 5]]. X = (A + 2I)⁻¹B = [[3·1 + (−2)·(−2), 0 − 8], [−7 + (−10), 20]] = [[7, −8], [−17, 20]]. Kdor množi z napačne strani, dobi B(A + 2I)⁻¹ = [[3, −2], [−34, 24]], kar ni rešitev.

### Tipične pasti
- Pisanje A + 2 namesto A + 2I.
- Množenje z inverzom z napačne strani (AX = B ne da X = BA⁻¹).
- »Krajšanje«: iz AX = AY ne sledi X = Y, če A ni obrnljiva; iz AB = 0 ne sledi A = 0 ali B = 0.
- (A + B)² = A² + AB + BA + B², ne A² + 2AB + B² (ker AB ≠ BA).
- Inverz produkta je produkt inverzov v obratnem vrstnem redu.
- Pri enačbi z neznanim stolpcem ali vrstico (npr. X·A = B, B je vrstica) ima tudi X obliko vrstice.

## Determinante in Cramerjevo pravilo

Determinanta je število, ki ga priredimo **kvadratni** matriki; zapišemo det A. Pove, ali je matrika obrnljiva (det A ≠ 0) in ali ima kvadratni sistem enolično rešitev.

### Računanje
- **2 × 2**: det [[a, b], [c, d]] = ad − bc.
- **3 × 3, Sarrusovo pravilo**: desno dopišemo prva dva stolpca; seštejemo produkte treh »padajočih« diagonal in odštejemo produkte treh »naraščajočih«. Velja le za 3 × 3.
- **Razvoj po vrstici ali stolpcu (Laplace)**: det A = Σ a_ij·A_ij po izbrani vrstici (ali stolpcu), kjer je kofaktor A_ij = (−1)^(i+j) · poddeterminanta, ki jo dobimo, ko izpustimo i-to vrstico in j-ti stolpec. Predznaki tvorijo šahovnico: + − + / − + − / + − +.
- **Izberi vrstico ali stolpec z največ ničlami** - ničelni členi odpadejo.
- **Večje determinante (4 × 4)**: z vrstičnimi operacijami naredimo ničle v enem stolpcu, nato razvijemo po tem stolpcu; ali pa prevedemo na zgornjetrikotno obliko.

> **Zgled (Sarrus).** det [[2, −3, 1], [4, 1, −2], [−1, 5, 3]] = 2·1·3 + (−3)·(−2)·(−1) + 1·4·5 − [1·1·(−1) + 2·(−2)·5 + (−3)·4·3] = 6 − 6 + 20 − (−1 − 20 − 36) = 20 + 57 = 77.

> **Zgled (razvoj po stolpcu z ničlami).** det [[3, 0, 2], [1, 4, −1], [5, 0, 6]]: v 2. stolpcu je neničeln le element 4 na mestu (2, 2), predznak (−1)⁴ = +. det = 4 · det [[3, 2], [5, 6]] = 4·(18 − 10) = 32.

### Lastnosti (veljajo za vrstice in stolpce)
1. Transponiranje ne spremeni determinante: det Aᵀ = det A.
2. Ničelna vrstica (ali stolpec) → det = 0.
3. Zamenjava dveh vrstic spremeni predznak.
4. Dve enaki ali sorazmerni vrstici → det = 0.
5. Če vse elemente **ene** vrstice pomnožimo s k, se determinanta pomnoži s k. Zato za n × n velja **det(kA) = kⁿ·det A** (vsaka od n vrstic prispeva faktor k).
6. Če neki vrstici prištejemo večkratnik druge vrstice, se determinanta ne spremeni - to je glavno orodje za računanje.
7. Determinanta trikotne (ali diagonalne) matrike je produkt diagonalnih elementov.
8. det(AB) = det A · det B; zato det(A⁻¹) = 1/det A in det(Aⁿ) = (det A)ⁿ. Za vsoto podobno pravilo NE velja: det(A + B) ≠ det A + det B.

> **Zgled (4 × 4 z vrstičnimi operacijami).** A = [[1, 2, 0, 3], [2, 5, 1, 4], [−1, 0, 3, 2], [3, 6, 1, 7]]. V2 − 2·V1 → (0, 1, 1, −2); V3 + V1 → (0, 2, 3, 5); V4 − 3·V1 → (0, 0, 1, −2). Razvoj po 1. stolpcu: det A = 1 · det [[1, 1, −2], [2, 3, 5], [0, 1, −2]]. Spet V2 − 2·V1 → (0, 1, 9), razvoj: det = 1 · det [[1, 9], [1, −2]] = −2 − 9 = −11.

### Determinanta s parametrom
Če je v matriki parameter, determinanto izračunamo kot izraz (polinom) v parametru. Matrika je obrnljiva za vse vrednosti, pri katerih ta izraz ni 0. Pri reševanju enačbe det = 0 **ne deli** z izrazom, ki je lahko 0 - izgubiš rešitev; raje izpostavi in uporabi »produkt je 0, ko je eden od faktorjev 0«.

> **Zgled (obrnljivost).** A = [[1, 2, t], [2, t, 2], [1, 1, 1]]. Razvoj po 1. vrstici: det A = 1·(t − 2) − 2·(2 − 2) + t·(2 − t) = −t² + 3t − 2 = −(t − 1)(t − 2). A je obrnljiva za t ≠ 1 in t ≠ 2.

### Cramerjevo pravilo
Kvadratni sistem n enačb z n neznankami ima **natanko eno** rešitev natanko takrat, ko je determinanta sistema D = det A ≠ 0. Tedaj je
- xₖ = Dₖ / D, kjer je Dₖ determinanta matrike, ki ji k-ti stolpec nadomestimo z desnimi stranmi sistema.
- Če je D = 0, Cramer ne da odgovora: sistem nima rešitve ali jih ima neskončno - odloči Gauss oziroma primerjava rangov.
- Pravilo je praktično za 2 × 2 in 3 × 3 ter za sisteme s parametrom (D kot funkcija parametra pove, kdaj je rešitev enolična).

> **Zgled (Cramer 3 × 3).** 2x + y − z = 8, x − 3y + 2z = −15, 3x + 2y + z = 9. D = det [[2, 1, −1], [1, −3, 2], [3, 2, 1]] = −20. Zamenjamo stolpce: D_x = −20, D_y = −80, D_z = 40. Torej x = 1, y = 4, z = −2. Preizkus v 3. enačbi: 3 + 8 − 2 = 9.

### Tipične pasti
- Sarrusovo pravilo uporabljeno na 4 × 4 (ne velja).
- Pozabljen predznak kofaktorja (−1)^(i+j).
- Pri množenju vrstice s številom se determinanta spremeni; pri prištevanju večkratnika druge vrstice pa ne. Pri zamenjavi vrstic ne pozabi predznaka.
- det(3A) za 3 × 3 je 27·det A, ne 3·det A.

## Rang matrike

Rang matrike A, oznaka r(A) ali rang A, je **največje število linearno neodvisnih vrstic** (enako je številu linearno neodvisnih stolpcev). Enakovredni opisi:
- velikost največje neničelne poddeterminante (minorja) matrike;
- število neničelnih vrstic v stopničasti obliki po Gaussovi eliminaciji;
- število pivotov v vrstični kanonični formi.

### Osnovna dejstva
- Za matriko m × n velja 0 ≤ r(A) ≤ min(m, n). Rang 0 ima le ničelna matrika.
- r(Aᵀ) = r(A).
- Kvadratna matrika n × n ima poln rang n natanko takrat, ko je det A ≠ 0 (in je takrat obrnljiva).
- Če je ena vrstica vsota ali večkratnik drugih, ne prispeva k rangu.

### Elementarne transformacije
Rang se ne spremeni, če
- zamenjamo dve vrstici,
- vrstico pomnožimo z neničelnim številom,
- vrstici prištejemo večkratnik druge vrstice.
Matriki, ki ju povezujejo take transformacije, sta **ekvivalentni** (A ~ B) in imata enak rang. Te transformacije so tudi osnova Gaussove eliminacije pri sistemih.

### Vrstična kanonična forma
Z elementarnimi transformacijami vsako matriko preoblikujemo tako, da:
- je prvi neničelni element vsake neničelne vrstice enak 1 (**pivot**),
- so ničelne vrstice na dnu,
- je pivot vsake naslednje vrstice bolj desno kot v prejšnji,
- je pivot edini neničelni element v svojem stolpcu.
Rang je število pivotov. Pri sistemih stolpci **brez pivota** določajo proste neznanke (parametre).

> **Zgled (kanonična forma in rang).** A = [[1, 3, −2, 1], [2, 6, 1, −8], [3, 9, −1, −7]]. V2 − 2·V1 → (0, 0, 5, −10); V3 − 3·V1 → (0, 0, 5, −10); V3 − V2 → ničelna vrstica. V2 : 5 → (0, 0, 1, −2); V1 + 2·V2 → (1, 3, 0, −3). Kanonična forma [[1, 3, 0, −3], [0, 0, 1, −2], [0, 0, 0, 0]] ima dva pivota (v 1. in 3. stolpcu), zato r(A) = 2. Že na začetku se vidi, da je 3. vrstica vsota prvih dveh.

### Rang z minorji
Če najdemo neničelno poddeterminanto velikosti k, je rang vsaj k. Če so vse poddeterminante velikosti k + 1 enake 0, je rang natanko k. Za večje matrike je ta pot dolga (minorjev je veliko), zato je Gaussova eliminacija praviloma hitrejša.

> **Zgled (minorji).** B = [[2, 1, 3], [4, 2, 6]]: druga vrstica je dvakratnik prve, zato so vse tri poddeterminante 2 × 2 enake 0 (npr. 2·2 − 1·4 = 0) in r(B) = 1. Pri C = [[1, 2, 3], [2, 1, 0]] je že det [[1, 2], [2, 1]] = −3 ≠ 0, zato r(C) = 2 (več ne more biti, ker ima C le dve vrstici).

### Rang in sistemi enačb
- Rang matrike sistema A primerjamo z rangom razširjene matrike [A, b] (Kronecker-Capellijev izrek, glej sistemi).
- Število parametrov v rešitvi je n − r(A), kjer je n število neznank.
- Za produkt velja r(AB) ≤ min(r(A), r(B)); množenje z obrnljivo matriko ranga ne spremeni.

> **Zgled (rang in parametri homogenega sistema).** A = [[1, −2, 4, 5], [3, −6, 13, 14], [4, −8, 17, 19]] je matrika homogenega sistema A·x = 0 z neznankami x₁, x₂, x₃, x₄. Tretja vrstica je vsota prvih dveh; V2 − 3·V1 → (0, 0, 1, −1), V1 − 4·V2 → (1, −2, 0, 9). Kanonična forma [[1, −2, 0, 9], [0, 0, 1, −1], [0, 0, 0, 0]] ima pivota v 1. in 3. stolpcu, torej r(A) = 2 in 4 − 2 = 2 parametra (proste so x₂ = s in x₄ = t). Rešitev: x₃ = t, x₁ = 2s − 9t, torej x = (2s − 9t, s, t, t). Preizkus v prvi enačbi: (2s − 9t) − 2s + 4t + 5t = 0.

### Kako ločiš: rang matrike ali število rešitev?
- Rang je lastnost **ene matrike**; o rešljivosti sistema pove šele primerjava r(A) z r([A | b]).
- Poln rang po vrsticah (r(A) = m) pomeni, da je sistem rešljiv za vsako desno stran b; poln rang po stolpcih (r(A) = n) pomeni, da je rešitev, če obstaja, ena sama.
- Homogeni sistem je vedno rešljiv; rang odloča le o tem, ali je rešitev samo ničelna (r = n) ali jih je neskončno (r < n, n − r parametrov).

### Rang s parametrom
Eliminacijo izvedemo tako, da parameter ostane čim dlje v zadnji vrstici; nato obravnavamo primere, ko je izraz s parametrom 0 ali ne.

> **Zgled (parameter).** M = [[1, 3, 2], [2, 7, 3], [−1, 1, a]]. V2 − 2·V1 → (0, 1, −1); V3 + V1 → (0, 4, a + 2); V3 − 4·V2 → (0, 0, a + 6). Za a ≠ −6 je r(M) = 3 (in det M = a + 6 ≠ 0), za a = −6 je zadnja vrstica ničelna in r(M) = 2.

### Tipične pasti
- Rang ni število neničelnih vrstic **pred** eliminacijo (odvisne vrstice so lahko vse neničelne).
- Rang ni nikoli večji od števila vrstic ali stolpcev: matrika 3 × 5 ima rang največ 3.
- Deljenje vrstice z izrazom s parametrom (npr. a + 6) je dovoljeno le, če ta ni 0 - primer, ko je 0, obravnavaj posebej.

## Sistemi linearnih enačb in inverzna matrika

Sistem m linearnih enačb z n neznankami zapišemo kot A·x = b: A je matrika sistema (m × n), x stolpec neznank, b stolpec desnih strani. **Razširjena matrika** [A | b] ima b dodan kot zadnji stolpec.

### Gaussova eliminacija
1. Zapiši razširjeno matriko.
2. Z vrstičnimi operacijami dosezi stopničasto obliko (pod pivoti same ničle); za neposredno odčitavanje nadaljuj do kanonične forme (Gauss-Jordan).
3. Odčitaj range in rešitev (vstavljanje nazaj ali neposredno iz kanonične forme).
Operacije izvajamo **na celih vrsticah razširjene matrike**, vključno z desno stranjo. Stolpcev ne zamenjujemo (pomenili bi zamenjavo neznank).

### Kronecker-Capellijev izrek (rešljivost)
Naj bo n število neznank.

| Primer | Rešitev |
|---|---|
| r(A) = r([A, b]) = n | natanko ena rešitev |
| r(A) = r([A, b]) = r < n | neskončno rešitev z n − r parametri |
| r(A) < r([A, b]) | sistem ni rešljiv (protislovna vrstica 0 = c, c ≠ 0) |

- Parametri so neznanke v stolpcih **brez pivota**; vse ostale izrazimo z njimi.
- Število enačb samo po sebi ne odloča: tudi sistem z več enačbami kot neznankami je lahko rešljiv (odvečne enačbe so kombinacije drugih), sistem z manj enačbami kot neznankami pa nikoli nima natanko ene rešitve.

> **Zgled (enolična rešitev).** x + 2y − z = −2, 2x − y + 3z = 11, −x + 3y + 2z = −7. V2 − 2·V1 → (0, −5, 5 | 15), V3 + V1 → (0, 5, 1 | −9); V3 + V2 → (0, 0, 6 | 6). Torej z = 1, iz −5y + 5z = 15 je y = −2, iz 1. enačbe x = −2 − 2y + z = 3. Rešitev (3, −2, 1), rang 3 = n.

> **Zgled (dva parametra).** x + 3y − 2z + t = 5, 2x + 6y + z − 8t = 0, 3x + 9y − z − 7t = 5. Po eliminaciji ostaneta vrstici (1, 3, 0, −3 | 1) in (0, 0, 1, −2 | −2), tretja je ničelna (3. enačba je vsota prvih dveh). Pivota sta v stolpcih x in z, zato sta y in t parametra: x = 1 − 3y + 3t, z = −2 + 2t, y, t ∈ ℝ. Če bi bila desna stran 3. enačbe 6 namesto 5, bi dobili vrstico 0 = 1 in sistem ne bi bil rešljiv.

### Sistem s parametrom
Eliminiraj do vrstice, v kateri ostane parameter, in obravnavaj vse primere.

> **Zgled (parametra a in b).** x + y + z = 2, x + 2y + 3z = 5, 2x + 3y + a·z = b. Po eliminaciji: (1, 1, 1 | 2), (0, 1, 2 | 3), (0, 0, a − 4 | b − 7). Za a ≠ 4 je rešitev ena (za vsak b). Za a = 4 in b = 7 je zadnja vrstica ničelna: neskončno rešitev z enim parametrom (z). Za a = 4 in b ≠ 7 dobimo 0 = b − 7 ≠ 0: ni rešitve.

### Homogeni sistem (b = 0)
- Vedno je rešljiv: x = 0 (trivialna rešitev) vedno ustreza, ker je r(A) = r([A, 0]).
- Netrivialne rešitve obstajajo natanko takrat, ko je r(A) < n; pri kvadratnem sistemu natanko takrat, ko je det A = 0.
- Rešitev je tedaj vedno neskončno (z n − r parametri).

> **Zgled (kdaj obstaja netrivialna rešitev).** x + 2y − z = 0, 2x + 5y + z = 0, x + 3y + k·z = 0. Eliminacija da zadnjo vrstico (0, 0, k − 2). Za k ≠ 2 je rešitev le trivialna. Za k = 2 je z parameter: y = −3z, x = −2y + z = 7z, torej (7z, −3z, z), z ∈ ℝ.

### Inverzna matrika z Gauss-Jordanovo metodo
Zapišemo [A | I] in z vrstičnimi operacijami levo stran preoblikujemo v I; desno dobimo A⁻¹: [A | I] ~ [I | A⁻¹]. Če na levi nastane ničelna vrstica, A ni obrnljiva (r(A) < n).

> **Zgled (inverz 3 × 3).** A = [[1, 2, 0], [2, 5, 1], [0, 2, 3]], det A = 1. Gauss-Jordan da A⁻¹ = [[13, −6, 2], [−6, 3, −1], [4, −2, 1]]. Preizkus prve vrstice produkta A·A⁻¹: (13 − 12 + 0, −6 + 6 + 0, 2 − 2 + 0) = (1, 0, 0).

### Sistem in inverz
Pri kvadratnem sistemu z det A ≠ 0 je x = A⁻¹b. Ta pot je smiselna, ko rešujemo več sistemov z isto matriko A in različnimi desnimi stranmi; za en sam sistem je Gauss hitrejši.

### Tipične pasti
- Pozabljena desna stran pri vrstični operaciji.
- Napačna izbira parametra: parameter je neznanka **brez pivota**, ne poljubna neznanka.
- Iz »det A = 0« sklepati, da sistem ni rešljiv - lahko ima neskončno rešitev.
- Pri parametru deliti z izrazom, ki je lahko 0, brez ločene obravnave.
- Ena rešitev ni isto kot »rešitev x = 0«: homogeni sistem z det A ≠ 0 ima le trivialno rešitev.
`;

const NOTES_IZPIT = `## Kombinatorika

Kombinatorika šteje, na koliko načinov lahko izbiramo ali razporejamo elemente. Pri verjetnosti jo rabimo za štetje vseh in ugodnih izidov.

### Osnovni izrek kombinatorike
Če je odločitev sestavljena iz k zaporednih faz in imamo v i-ti fazi nᵢ možnosti (ne glede na izbire v prejšnjih fazah), je vseh možnosti n₁ · n₂ · … · nₖ. Pomagamo si s kombinatoričnim drevesom.

> **Zgled (meni).** Restavracija ponuja 4 predjedi, 5 glavnih jedi in 3 sladice. Različnih kosil (po ena jed iz vsake skupine) je 4·5·3 = 60.

### Kako prepoznaš vrsto naloge
Postavi si tri vprašanja:
1. Ali razporejamo **vse** elemente ali izberemo le **nekatere** (r od n)?
2. Ali je **vrstni red pomemben**?
3. Ali se elementi lahko **ponavljajo**?

| Vrsta | Vsi / nekateri | Vrstni red | Število brez ponavljanja | S ponavljanjem |
|---|---|---|---|---|
| Permutacije | vsi | pomemben | n! | n!/(k₁!·k₂!·…·kᵣ!) |
| Variacije | r od n | pomemben | n!/(n − r)! = n·(n − 1)·…·(n − r + 1) | nʳ |
| Kombinacije | r od n | ni pomemben | C(n, r) = n!/(r!·(n − r)!) | C(n + r − 1, r) |

- n! = 1·2·…·n, 0! = 1.
- Binomski simbol C(n, r) (»n nad r«) pove, koliko podmnožic z r elementi ima množica z n elementi. Velja C(n, r) = C(n, n − r), C(n, 0) = C(n, n) = 1, C(n, 1) = n.
- Kombinacije brez ponavljanja so variacije, deljene z r! (vsako izbiro r elementov lahko uredimo na r! načinov): C(n, r) = V(n, r)/r!.

### Zgledi po vrstah
> **Zgled (permutacije brez ponavljanja).** 6 različnih knjig na polici lahko zložimo na 6! = 720 načinov.

> **Zgled (permutacije s ponavljanjem).** Iz črk besede ANANAS (A trikrat, N dvakrat, S enkrat) sestavimo 6!/(3!·2!·1!) = 720/12 = 60 različnih »besed«.

> **Zgled (variacije brez ponavljanja).** Med 8 tekači podelimo zlato, srebrno in bronasto medaljo: 8·7·6 = 336 načinov (vrstni red šteje, nihče ne dobi dveh medalj).

> **Zgled (variacije s ponavljanjem).** Štirimestnih kod iz števk 0-9, kjer se števke lahko ponavljajo, je 10⁴ = 10 000.

> **Zgled (kombinacije brez ponavljanja).** Iz 9 sodelavcev izberemo tričlansko delovno skupino: C(9, 3) = 84 (vrstni red izbire ne šteje).

> **Zgled (kombinacije s ponavljanjem).** V kornet damo 4 kepice sladoleda, na voljo je 5 okusov, okusi se lahko ponavljajo, vrstni red ni pomemben: C(5 + 4 − 1, 4) = C(8, 4) = 70.

### Vezane kombinacije (vzorci iz več skupin)
Če množico sestavljajo ločene skupine (npr. M dobrih in N pokvarjenih izdelkov) in iz prve izberemo m, iz druge n elementov, je možnosti C(M, m)·C(N, n). To je osnova za verjetnosti pri izbiri **brez vračanja** (hipergeometrijski model).

> **Zgled (vzorec iz pošiljke).** V pošiljki je 15 izdelkov, od tega 4 pokvarjeni. Kontrolor naključno izbere 5 izdelkov hkrati. Vseh vzorcev je C(15, 5) = 3003. Vzorcev z natanko enim pokvarjenim je C(4, 1)·C(11, 4) = 4·330 = 1320, torej P = 1320/3003 = 440/1001 ≈ 0,4396.

### Pogosti prijemi
- **Komplement**: »vsaj eden« je pogosto lažje prešteti kot »vsi« minus »nobeden«.
- **Elementi, ki morajo stati skupaj**: zlepimo jih v en blok, permutiramo bloke in nato še elemente znotraj bloka.
- **Pogoji na posameznih mestih** (npr. koda se ne sme začeti z 0): najprej zapolni omejena mesta, nato ostala (osnovni izrek).
- Izbor »hkrati« ali »brez vračanja« in vrstni red ni pomemben → kombinacije; izbor »z vračanjem« in zaporedje šteje → variacije s ponavljanjem.

> **Zgled (blok).** Pet sodelavcev sede v vrsto, Ana in Bor želita sedeti skupaj. Ana in Bor tvorita blok, razporejamo 4 enote: 4! = 24, znotraj bloka 2! = 2, skupaj 48 razporedov (od vseh 5! = 120).

> **Zgled (omejeno prvo mesto).** Štirimestnih števil (prva števka ni 0, ponavljanje dovoljeno) je 9·10·10·10 = 9000.

### Tipične pasti
- Variacije namesto kombinacij (komisija nima vrstnega reda; predsednik, tajnik in blagajnik ga imajo).
- Pozabljeno deljenje s k! pri ponavljajočih se elementih.
- Seštevanje namesto množenja pri zaporednih fazah (in obratno: možnosti, ki se izključujejo, seštevamo).
- C(n, r) z r > n je 0, ne napaka v formuli.

## Verjetnostni račun

### Poskus, izidi, dogodki
- **Poskus** je postopek z negotovim izidom; množica vseh izidov je **gotov dogodek** G (ali Ω).
- **Dogodek** je podmnožica izidov. Nemogoč dogodek N nima izidov.
- **Nasprotni dogodek** A′ (ali Ā) se zgodi, ko se A ne zgodi.
- **Vsota** A ∪ B (»A ali B«, vsaj eden), **produkt** A ∩ B (»A in hkrati B«).
- A ⊂ B: kadar se zgodi A, se zgodi tudi B (A je način dogodka B).
- **Nezdružljiva** (nezdružljiva = izključujoča) dogodka: A ∩ B = N, ne moreta se zgoditi hkrati.
- **Popoln sistem dogodkov** H₁, …, Hₙ: paroma nezdružljivi, skupaj gotov dogodek (natanko eden se vedno zgodi).
- De Morganovi pravili: (A ∪ B)′ = A′ ∩ B′ in (A ∩ B)′ = A′ ∪ B′.

### Klasična definicija in osnovna pravila
- Če so vsi izidi enako verjetni: P(A) = število ugodnih izidov / število vseh izidov (štejemo s kombinatoriko).
- 0 ≤ P(A) ≤ 1, P(G) = 1, P(N) = 0.
- P(A′) = 1 − P(A).
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B); za nezdružljiva dogodka P(A ∪ B) = P(A) + P(B).
- Če A ⊂ B, je P(A) ≤ P(B).

> **Zgled (dva dogodka).** Med zaposlenimi jih 35 % bere strokovno revijo (dogodek R), 45 % obiskuje izobraževanja (dogodek O), 15 % oboje. P(R ∪ O) = 0,35 + 0,45 − 0,15 = 0,65; nobenega ne počne 0,35; samo revijo bere 0,35 − 0,15 = 0,20.

### Pogojna verjetnost
- P(A | B) = P(A ∩ B) / P(B), P(B) > 0: verjetnost A, če vemo, da se je zgodil B. Prostor izidov se skrči na B.
- Pravilo produkta: P(A ∩ B) = P(B)·P(A | B) = P(A)·P(B | A).
- Pozor: P(A | B) in P(B | A) sta v splošnem različni.

> **Zgled (nadaljevanje podatkov o zaposlenih).** P(R | O) = 0,15/0,45 = 1/3 ≈ 0,333: med obiskovalci izobraževanj revijo bere tretjina.

### Neodvisnost
- A in B sta **neodvisna**, če P(A ∩ B) = P(A)·P(B); ekvivalentno P(A | B) = P(A).
- Če sta A in B neodvisna, so neodvisni tudi pari A′ in B, A in B′, A′ in B′.
- Neodvisnost ni nezdružljivost: dva nezdružljiva dogodka s pozitivnima verjetnostma sta vedno **odvisna** (če se zgodi eden, se drugi gotovo ne).
- Pri zaporednih neodvisnih poskusih verjetnosti množimo; »vsaj eden« računamo prek komplementa: P(vsaj eden) = 1 − P(nobeden).
- Za tri dogodke: P(A ∪ B ∪ C) = P(A) + P(B) + P(C) − P(A ∩ B) − P(A ∩ C) − P(B ∩ C) + P(A ∩ B ∩ C).

> **Zgled (vsaj en uspeh).** Prodajalec opravi 4 neodvisne klice, vsak se konča s prodajo z verjetnostjo 0,2. P(vsaj ena prodaja) = 1 − 0,8⁴ = 1 − 0,4096 = 0,5904.

> **Zgled (preverjanje neodvisnosti).** Z zgornjimi podatki je P(R)·P(O) = 0,35·0,45 = 0,1575 ≠ 0,15, zato R in O nista neodvisna.

> **Zgled (dva neodvisna strežnika).** Prvi deluje z verjetnostjo 0,9, drugi z 0,8, neodvisno. Oba: 0,72. Vsaj eden: 1 − 0,1·0,2 = 0,98. Natanko eden: 0,9·0,2 + 0,1·0,8 = 0,26.

### Poskusi v več korakih (drevo)
Pri zaporednem izbiranju **brez vračanja** se verjetnosti v drugem koraku spremenijo. Narišemo drevo: verjetnosti na veji množimo, različne veje, ki vodijo do istega dogodka, seštejemo.

> **Zgled (žrebanje brez vračanja).** V škatli je 5 rdečih in 3 modre kroglice; izvlečemo dve zapored brez vračanja. P(obe rdeči) = 5/8 · 4/7 = 5/14. P(druga rdeča) = 5/8·4/7 + 3/8·5/7 = 35/56 = 5/8 - enako kot za prvo, kar je pričakovano, ker nič ne vemo o prvi.

### Formula popolne verjetnosti in Bayesova formula
Naj bodo H₁, …, Hₙ popoln sistem dogodkov (hipoteze).
- Popolna verjetnost: P(A) = Σ P(Hᵢ)·P(A | Hᵢ).
- Bayes: P(Hₖ | A) = P(Hₖ)·P(A | Hₖ) / P(A) - kako verjetna je hipoteza, ko vemo, da se je A zgodil (»sklepanje nazaj«).

> **Zgled (dva mlina).** Pekarna kupi 70 % moke v mlinu K in 30 % v mlinu L. Vlažne je 3 % moke iz K in 8 % iz L. P(vlažna) = 0,7·0,03 + 0,3·0,08 = 0,021 + 0,024 = 0,045. Vreča je vlažna; verjetnost, da je iz L, je 0,024/0,045 ≈ 0,533. Čeprav L dobavi le 30 % moke, je med vlažnimi vrečami večina iz L.

### Tipične pasti
- Seštevanje verjetnosti dogodkov, ki niso nezdružljivi, brez odštetja preseka.
- Množenje verjetnosti dogodkov, ki niso neodvisni.
- Zamenjava P(A | B) in P(B | A) (npr. verjetnost pozitivnega testa pri bolnem ni verjetnost bolezni pri pozitivnem testu).
- Pri pogoju »vsaj eden« deliti s P(vsaj eden), ne z 1.
- Pri Bayesu v števec vzeti le P(Hₖ) ali le P(A | Hₖ) namesto njunega produkta.

## Diskretne slučajne spremenljivke

Slučajna spremenljivka X vsakemu izidu poskusa priredi število (npr. število pokvarjenih izdelkov v vzorcu, čas obravnave, dobiček). **Diskretna** zavzame končno (ali števno) mnogo vrednosti.

### Verjetnostna shema (porazdelitev)
- Zapišemo vrednosti x₁, x₂, … in njihove verjetnosti pᵢ = P(X = xᵢ).
- Vse pᵢ so med 0 in 1, njihova vsota je 1 - to je obvezen preizkus.
- Verjetnosti za posamezne vrednosti dobimo s kombinatoriko, drevesom ali formulo popolne verjetnosti.
- **Porazdelitvena funkcija** diskretne spremenljivke F(x) = P(X ≤ x) je stopničasta: v vsaki vrednosti xᵢ poskoči za pᵢ.

> **Zgled (shema iz neodvisnih dogodkov).** Podjetje prijavi dva projekta; prvi uspe z verjetnostjo 0,6, drugi z 0,3, neodvisno. X = število uspešnih projektov. P(X = 0) = 0,4·0,7 = 0,28, P(X = 1) = 0,6·0,7 + 0,4·0,3 = 0,54, P(X = 2) = 0,6·0,3 = 0,18; vsota 1. E(X) = 0,54 + 0,36 = 0,9 (enako 0,6 + 0,3), E(X²) = 0,54 + 0,72 = 1,26, Var(X) = 1,26 − 0,81 = 0,45.

### Pričakovana vrednost, varianca, standardni odklon
- **Pričakovana vrednost (matematično upanje)**: E(X) = Σ xᵢ·pᵢ - povprečje vrednosti, uteženo z verjetnostmi; ni nujno ena od vrednosti X.
- **Varianca (disperzija)**: Var(X) = D(X) = E((X − E(X))²) = E(X²) − E(X)², kjer je E(X²) = Σ xᵢ²·pᵢ. Varianca je vedno ≥ 0.
- **Standardni odklon**: σ(X) = √Var(X), v istih enotah kot X.
- **Začetni moment** reda k: E(Xᵏ) = Σ xᵢᵏ·pᵢ; **centralni moment** reda k: E((X − E(X))ᵏ). Varianca je drugi centralni moment.

### Linearna preobrazba in vsota
- E(aX + b) = a·E(X) + b.
- Var(aX + b) = a²·Var(X) (konstanta b ne vpliva na razpršenost), σ(aX + b) = absolutna vrednost a krat σ(X).
- E(X + Y) = E(X) + E(Y) vedno; Var(X + Y) = Var(X) + Var(Y), če sta X in Y neodvisni.
- Za drugo funkcijo, npr. Y = g(X), zapišemo novo shemo (vrednosti g(xᵢ) z istimi pᵢ) in računamo E(Y) = Σ g(xᵢ)·pᵢ.

> **Zgled (izbira brez vračanja).** V zabojčku je 5 brezhibnih in 3 poškodovani kozarci; naključno vzamemo 3. X = število poškodovanih. Vseh izbir je C(8, 3) = 56. P(X = 0) = C(5, 3)/56 = 10/56, P(X = 1) = 3·10/56 = 30/56, P(X = 2) = 3·5/56 = 15/56, P(X = 3) = 1/56; vsota 56/56 = 1. E(X) = (30 + 30 + 3)/56 = 9/8 = 1,125. E(X²) = (30 + 60 + 9)/56 = 99/56. Var(X) = 99/56 − 81/64 = 225/448 ≈ 0,502, σ ≈ 0,709.

> **Zgled (funkcija spremenljivke in pogoj).** Če obdelava vzorca stane 40 EUR in še 25 EUR za vsak poškodovan kozarec, je strošek Y = 40 + 25X, E(Y) = 40 + 25·1,125 = 68,125 EUR. Verjetnost, da je poškodovan natanko eden, če vemo, da je poškodovan vsaj eden: P(X = 1 | X ≥ 1) = (30/56)/(46/56) = 15/23 ≈ 0,652.

### Bernoullijevo zaporedje in binomska porazdelitev
- n **neodvisnih** ponovitev istega poskusa, v vsaki uspeh z enako verjetnostjo p (neuspeh q = 1 − p). X = število uspehov.
- P(X = k) = C(n, k)·pᵏ·qⁿ⁻ᵏ, k = 0, 1, …, n. Oznaka X ~ B(n, p).
- E(X) = n·p, Var(X) = n·p·q.
- Model velja za izbiro **z vračanjem** ali za neodvisne dogodke; pri izbiri **brez vračanja** iz majhne množice uporabimo vezane kombinacije (verjetnost se med izbirami spreminja).

### Vlečenje »dokler ne« in porazdelitvena funkcija
- Pri nalogah »ponavljamo, dokler ne uspemo« je X število poskusov. Verjetnost P(X = k) je produkt verjetnosti k − 1 neuspehov in uspeha v k-tem poskusu; pri izbiri brez vračanja se verjetnosti po vsakem poskusu spremenijo.
- Če je število poskusov omejeno (npr. največ trikrat), zadnja vrednost zbere vse preostale izide (tudi neuspešen zadnji poskus).
- F(x) zapišemo po intervalih: levo od najmanjše vrednosti je 0, na vsakem naslednjem intervalu prištejemo verjetnost vrednosti na levem robu, desno od največje vrednosti je 1. Uporaba: P(X ≤ a) = F(a), P(X > a) = 1 − F(a), P(a < X ≤ b) = F(b) − F(a).

> **Zgled (preizkušanje ključev).** Od 5 ključev v šopu 2 odpirata vrata. Ključe preizkušamo naključno brez ponavljanja, dokler vrata ne odprejo; X = število preizkušenih ključev. P(X = 1) = 2/5, P(X = 2) = 3/5·2/4 = 3/10, P(X = 3) = 3/5·2/4·2/3 = 1/5, P(X = 4) = 3/5·2/4·1/3 = 1/10 (po treh neuspehih četrti ključ zagotovo odpre); vsota 1. E(X) = 0,4 + 0,6 + 0,6 + 0,4 = 2. Porazdelitvena funkcija: F(x) = 0 za x < 1, 0,4 na [1, 2), 0,7 na [2, 3), 0,9 na [3, 4) in 1 za x ≥ 4. Zato P(X > 2) = 1 − F(2) = 0,3 in F(2,5) = 0,7.

> **Zgled (binomska).** Stroj naredi napako pri 10 % izdelkov, neodvisno. Med 6 izdelki: P(X = 0) = 0,9⁶ ≈ 0,5314; P(X ≤ 1) = 0,9⁶ + 6·0,1·0,9⁵ ≈ 0,5314 + 0,3543 = 0,8857. E(X) = 0,6, Var(X) = 0,54.

### Tipične pasti
- Shema, katere verjetnosti se ne seštejejo v 1 (pozabljena vrednost, npr. X = 0).
- Var(X) = E(X²) − E(X), brez kvadrata pri E(X).
- Var(2X) = 2·Var(X) namesto 4·Var(X); Var(X − 3) ≠ Var(X) − 3.
- σ namesto Var (ali obratno) pri odgovoru.
- Binomska porazdelitev pri izbiri brez vračanja.
- Pri pogojni verjetnosti za X deliti z verjetnostjo pogoja (npr. P(X ≥ 1)), ne s celoto.

## Zvezne slučajne spremenljivke

Zvezna slučajna spremenljivka zavzame vrednosti na intervalu (čas, teža, donos). Verjetnost posamezne vrednosti je 0; verjetnosti računamo za intervale s ploščino pod **gostoto**.

### Gostota in porazdelitvena funkcija
- **Gostota** f(x): f(x) ≥ 0 za vse x in ∫ f(x) dx po vsej realni osi = 1. Gostota sama ni verjetnost in je lahko večja od 1.
- P(a < X < b) = ∫ₐᵇ f(x) dx. Ker je P(X = a) = 0, je vseeno, ali pišemo < ali ≤.
- **Porazdelitvena funkcija** F(x) = P(X ≤ x) = ∫ f(t) dt od −∞ do x. F narašča od 0 do 1, F′(x) = f(x), P(a < X < b) = F(b) − F(a), P(X > a) = 1 − F(a).
- Če je gostota podana s konstanto c, jo določimo iz pogoja, da je ploščina 1.

> **Zgled (od F do gostote).** F(x) = x³/27 za 0 ≤ x ≤ 3 (levo 0, desno 1). Gostota f(x) = F′(x) = x²/9 na [0, 3]. P(1 < X < 2) = (8 − 1)/27 = 7/27. Mediana: m³/27 = 1/2 → m³ = 13,5 → m ≈ 2,381.

### Pričakovana vrednost, varianca, momenti, mediana
- E(X) = ∫ x·f(x) dx.
- E(X²) = ∫ x²·f(x) dx; Var(X) = E(X²) − E(X)²; σ = √Var(X).
- Začetni moment reda k: E(Xᵏ) = ∫ xᵏ·f(x) dx. Centralni moment reda k: E((X − E(X))ᵏ).
- Pravili E(aX + b) = a·E(X) + b in Var(aX + b) = a²·Var(X) veljata kot pri diskretnih.
- **Mediana** m: F(m) = 1/2 (polovica verjetnosti levo, polovica desno). Pri nesimetrični gostoti se razlikuje od E(X).

> **Zgled (gostota s konstanto).** f(x) = c·(2x + 1) za 0 ≤ x ≤ 2, drugje 0. ∫₀² (2x + 1) dx = 4 + 2 = 6, zato c = 1/6. F(x) = (x² + x)/6 na [0, 2]. P(X > 1) = 1 − F(1) = 1 − 2/6 = 2/3. E(X) = (1/6)·∫₀² (2x² + x) dx = (1/6)·(16/3 + 2) = 11/9 ≈ 1,222. E(X²) = (1/6)·∫₀² (2x³ + x²) dx = (1/6)·(8 + 8/3) = 16/9. Var(X) = 16/9 − 121/81 = 23/81 ≈ 0,284. Mediana: (m² + m)/6 = 1/2 → m² + m − 3 = 0 → m = (−1 + √13)/2 ≈ 1,3028.

### Enakomerna porazdelitev na [a, b]
- f(x) = 1/(b − a) na [a, b], drugje 0; F(x) = (x − a)/(b − a) na [a, b].
- E(X) = (a + b)/2 (tudi mediana), Var(X) = (b − a)²/12.
- Verjetnost podintervala je njegova dolžina, deljena z b − a.

> **Zgled (enakomerna).** Čakalni čas je enakomeren na [4, 10] minut. E(X) = 7, Var(X) = 36/12 = 3, P(5 < X < 8) = 3/6 = 0,5.

### Eksponentna porazdelitev s parametrom λ > 0
- f(x) = λ·e^(−λx) za x ≥ 0, F(x) = 1 − e^(−λx), P(X > a) = e^(−λa).
- E(X) = 1/λ, Var(X) = 1/λ², mediana ln 2/λ (manjša od E(X)).
- Uporaba: čas do okvare, čas med prihodi strank.
- Lastnost »brez spomina«: P(X > s + t | X > s) = P(X > t) - če naprava že deluje s časa, je verjetnost, da zdrži še t, enaka kot pri novi.

> **Zgled (eksponentna).** Čas do prve reklamacije v mesecih ima λ = 0,25. E(X) = 4 meseci, P(X > 6) = e^(−1,5) ≈ 0,2231, mediana ln 2/0,25 ≈ 2,7726 meseca.

### Normalna porazdelitev N(μ, σ²)
- Zvonasta, simetrična okoli μ; μ je hkrati pričakovana vrednost, mediana in modus, σ je standardni odklon.
- **Standardizacija**: Z = (X − μ)/σ ima standardizirano normalno porazdelitev N(0, 1). Zato P(X < x) = Φ((x − μ)/σ), kjer je Φ porazdelitvena funkcija N(0, 1) (vrednosti iz tabele).
- Simetrija: Φ(−z) = 1 − Φ(z), Φ(0) = 0,5.
- P(a < X < b) = Φ((b − μ)/σ) − Φ((a − μ)/σ); P(X > a) = 1 − Φ((a − μ)/σ).
- Obratna naloga (kvantil): iz P(X < a) = p poiščemo z, za katerega je Φ(z) = p, in a = μ + z·σ.
- Pravilo 68-95-99,7: v intervalu μ ± σ je približno 68 %, v μ ± 2σ 95 %, v μ ± 3σ 99,7 % verjetnosti.

| z | 0,50 | 0,75 | 1,00 | 1,25 | 1,50 | 2,00 |
|---|---|---|---|---|---|---|
| Φ(z) | 0,6915 | 0,7734 | 0,8413 | 0,8944 | 0,9332 | 0,9772 |

Pogosti kvantili: Φ(1,2816) = 0,90, Φ(1,645) = 0,95, Φ(1,96) = 0,975.

> **Zgled (normalna).** Teža zavitka je N(500, 40²) v gramih. P(X < 560) = Φ(1,5) = 0,9332. P(470 < X < 540) = Φ(1) − Φ(−0,75) = 0,8413 − (1 − 0,7734) = 0,6147. Mejo a, pod katero je 90 % zavitkov, dobimo iz z = 1,2816: a = 500 + 1,2816·40 ≈ 551,26 g.

### Tipične pasti
- Gostoto zamenjati z verjetnostjo (f(2) ni P(X = 2)).
- Pozabiti, da je F na desni od nosilca enaka 1 in na levi 0.
- Pri standardizaciji deliti z varianco σ² namesto s σ.
- Φ(−z) vzeti kot −Φ(z).
- Mediano zamenjati s pričakovano vrednostjo pri nesimetrični porazdelitvi.
`;

module.exports = {
  NOTES_K2,
  NOTES_IZPIT,
  NADOMESTI: {
    NOTES_K2: {
      'Matrike in matrične enačbe': ['Matrike in determinante'],
      'Determinante in Cramerjevo pravilo': [],
      'Rang matrike': [],
      'Sistemi linearnih enačb in inverzna matrika': ['Sistemi linearnih enačb'],
    },
    NOTES_IZPIT: {
      Kombinatorika: [],
      'Verjetnostni račun': ['Verjetnostni račun'],
      'Diskretne slučajne spremenljivke': ['Slučajne spremenljivke (izpit)'],
      'Zvezne slučajne spremenljivke': [],
    },
  },
};
