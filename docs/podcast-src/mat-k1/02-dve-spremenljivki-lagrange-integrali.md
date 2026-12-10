# Epizoda 2 — Funkcije dveh spremenljivk, vezani ekstrem z Lagrangeovo funkcijo in integrali

Tema: Matematika, parcialni odvodi, Lagrangeova metoda in integriranje z uporabo v ekonomiji. Lastna razlaga snovi z lastnimi, izmišljenimi primeri.

## Parcialni odvodi

- Pri funkciji dveh spremenljivk f(x, y) **parcialni odvod** f_x dobimo tako, da y obravnavamo kot konstanto in odvajamo po x; pri f_y je konstanta x.
- Lastni primer: f(x, y) = x²y + 3xy² − 5y. Potem f_x = 2xy + 3y² in f_y = x² + 6xy − 5. Drugi odvodi: f_xx = 2y, f_yy = 6x, mešani f_xy = 2x + 6y (enak v obeh vrstnih redih).

## Prosti ekstrem funkcije dveh spremenljivk

- **Stacionarna točka**: hkrati f_x = 0 in f_y = 0.
- **Test z determinanto** D = f_xx · f_yy − (f_xy)². Če je D > 0 in f_xx > 0, je **minimum**; če je D > 0 in f_xx < 0, **maksimum**; če je D < 0, je **sedlo**; če je D = 0, test ne odloči.
- Lastni primer: dobiček delavnice, ki izdeluje dva izdelka v količinah x in y, je π(x, y) = 40x + 60y − 2x² − 3y² − 2xy − 100.
- π_x = 40 − 4x − 2y = 0 in π_y = 60 − 6y − 2x = 0. Iz prve je y = 20 − 2x; vstavimo v drugo: 60 − 120 + 12x − 2x = 0, torej 10x = 60, **x = 6, y = 8**.
- π_xx = −4, π_yy = −6, π_xy = −2, torej D = 24 − 4 = **20 > 0** in π_xx < 0: **maksimum**. Največji dobiček je 240 + 480 − 72 − 192 − 96 − 100 = **260**.

## Vezani ekstrem: Lagrangeova funkcija

- Ko iščemo ekstrem f(x, y) pri **pogoju** g(x, y) = c, sestavimo **Lagrangeovo funkcijo** L = f(x, y) − λ · (g(x, y) − c) in rešimo sistem L_x = 0, L_y = 0, g = c.
- Lastni primer: koristnost je U = x · y, dohodek 120 evrov, cena x je 2 evra, cena y je 6 evrov. Pogoj: 2x + 6y = 120.
- L = xy − λ(2x + 6y − 120). L_x = y − 2λ = 0 in L_y = x − 6λ = 0, torej y = 2λ in x = 6λ, od koder je **x = 3y**. Vstavimo v pogoj: 6y + 6y = 120, **y = 10, x = 30**, λ = 5. Koristnost je 300.
- Razlaga: v optimumu je razmerje mejnih koristnosti enako razmerju cen: U_x/U_y = y/x = 10/30 = 1/3 = 2/6. Množitelj λ = 5 pove, za koliko se koristnost poveča, če dohodek zraste za en evro.

## Nedoločeni integral

- Integral je obratna operacija odvoda. ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C za n ≠ −1; ∫1/x dx = ln|x| + C; ∫eᵃˣ dx = eᵃˣ/a + C.
- Konstanto C določimo iz dodatnega podatka (začetnega pogoja).
- Lastni primer: ∫(6x² − 4x + 3) dx = 2x³ − 2x² + 3x + C. Preverba z odvodom: 6x² − 4x + 3.

## Določeni integral in ploščina

- **Newton-Leibnizova formula**: ∫ₐᵇ f(x) dx = F(b) − F(a), kjer je F primitivna funkcija.
- **Ploščina med krivuljama** = ∫(zgornja − spodnja) na odseku, kjer se krivulji sekata.
- Lastni primer: ploščina med premico y = x + 2 in parabolo y = x². Presečišči: x² = x + 2, torej x² − x − 2 = 0, x = −1 in x = 2. Na tem odseku je premica nad parabolo. Ploščina = ∫ od −1 do 2 (x + 2 − x²) dx = [x²/2 + 2x − x³/3] od −1 do 2 = (2 + 4 − 8/3) − (1/2 − 2 + 1/3) = 10/3 − (−7/6) = 20/6 + 7/6 = **27/6 = 4,5**.

## Integral v ekonomiji

- Iz mejnih stroškov dobimo celotne: **C(q) = ∫MC dq + stalni stroški** (konstanta integracije so stalni stroški). Iz mejnega prihodka dobimo prihodek: **R(q) = ∫MR dq** s pogojem R(0) = 0; cena je potem p = R(q)/q.
- Lastni primer: mejni stroški so MC = 3q² − 12q + 20, stalni stroški 50. C(q) = q³ − 6q² + 20q + 50; preverba C(0) = 50. Mejni prihodek je MR = 100 − 4q, torej R(q) = 100q − 2q² (ker je R(0) = 0) in cena p = 100 − 2q: pri q = 10 je cena 80 in prihodek 800.
- Strošek povečanja proizvodnje z 2 na 5 enot je ∫ od 2 do 5 MC dq = C(5) − C(2) = (125 − 150 + 100 + 50) − (8 − 24 + 40 + 50) = 125 − 74 = **51**.

## Kaj si zapomni

- Parcialni odvod: drugo spremenljivko imej za konstanto; mešana odvoda sta enaka.
- Stacionarna točka: oba parcialna odvoda nič; D = f_xx f_yy − f_xy² odloči (D > 0 ekstrem, D < 0 sedlo).
- Lagrange: L = f − λ(g − c); iz L_x = 0 in L_y = 0 dobimo razmerje med x in y, pogoj da številki.
- ∫xⁿ dx = xⁿ⁺¹/(n+1) + C; določeni integral F(b) − F(a); ploščina = ∫(zgornja − spodnja).
- C(q) = ∫MC + stalni stroški; R(q) = ∫MR z R(0) = 0.
