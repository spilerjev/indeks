# Epizoda 1 — Matrike, determinante in sistemi linearnih enačb

Tema: Matematika za poslovne in ekonomske vede. Lastna razlaga snovi z lastnimi primeri, brez grafov, vse na uho.

## Matrike in računanje z njimi

- **Matrika** je pravokotna tabela števil z m vrsticami in n stolpci. Seštevamo jo po elementih, kar gre samo pri enakih dimenzijah. Z številom jo množimo tako, da pomnožimo vsak element.
- **Množenje matrik**: A velikosti m×n in B velikosti n×k dasta C velikosti m×k. Element v i-ti vrstici in j-tem stolpcu dobimo tako, da i-to vrstico A pomnožimo z j-tim stolpcem B po elementih in seštejemo. Število stolpcev prve se mora ujemati s številom vrstic druge.
- **Množenje ni komutativno**: AB praviloma ni enako BA. Primer: A = [[1, 2], [3, 4]], B = [[0, 1], [1, 0]]. AB = [[2, 1], [4, 3]], ker prva vrstica A (1, 2) s prvim stolpcem B (0, 1) da 0 + 2 = 2, z drugim stolpcem (1, 0) pa 1 + 0 = 1. BA pa samo zamenja vrstici matrike A, torej [[3, 4], [1, 2]].
- Lastni primer: pekarna proda v dveh trgovinah kruh in rogljičke; matrika količin krat vektor cen da prihodek po trgovinah. Vrstica je trgovina, stolpec je izdelek, in prav zato se dimenzije morajo ujemati.

## Determinanta

- **Determinanta 2×2** matrike [[a, b], [c, d]] je **ad − bc**. Primer: det [[3, 2], [1, 4]] = 12 − 2 = 10.
- **Determinanta 3×3**: Sarrusovo pravilo (prepišemo prva dva stolpca, seštejemo tri produkte po diagonalah navzdol, odštejemo tri po diagonalah navzgor) ali razvoj po vrstici oziroma stolpcu, najraje po tistem z največ ničlami.
- Primer: det [[1, 2, 3], [0, 1, 4], [5, 6, 0]]. Razvoj po prvi vrstici: 1·(1·0 − 4·6) − 2·(0·0 − 4·5) + 3·(0·6 − 1·5) = 1·(−24) − 2·(−20) + 3·(−5) = −24 + 40 − 15 = **1**.
- **Lastnosti**: zamenjava dveh vrstic spremeni predznak; če je vrstica sama ničla ali sta dve vrstici enaki (ali sorazmerni), je determinanta 0; det(AB) = det A · det B; če vrstico pomnožimo s številom, se determinanta pomnoži z istim številom.
- Determinanta kot funkcija parametra: če je det A(x) = 18 − 5x, je matrika obrnljiva za vse x razen 18/5. Če je det A(x) = −2x² + 8x − 3, je največja v temenu parabole pri x = 2, kjer je 5.

## Inverzna matrika

- **A⁻¹ obstaja natanko takrat, ko je det A ≠ 0** (matrika je obrnljiva ali nesingularna). Velja A·A⁻¹ = E (enotska matrika).
- Za 2×2: A⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]]: diagonalna elementa zamenjamo, drugima dvema obrnemo predznak, vse delimo z determinanto.
- Primer: A = [[2, 1], [5, 3]], det = 6 − 5 = 1, torej A⁻¹ = [[3, −1], [−5, 2]]. Preverimo: [[2, 1], [5, 3]] · [[3, −1], [−5, 2]] = [[6 − 5, −2 + 2], [15 − 15, −5 + 6]] = [[1, 0], [0, 1]].
- **Matrične enačbe**: AX = B rešimo z množenjem z leve: X = A⁻¹B. XA = B rešimo z množenjem z desne: X = BA⁻¹. Stran je pomembna, ker množenje ni komutativno.
- Enačba X = XA + B: prenesemo X − XA = B, izpostavimo X(E − A) = B, torej X = B(E − A)⁻¹.

## Rang

- **Rang** je največje število linearno neodvisnih vrstic (enako stolpcev). Določimo ga z Gaussovo eliminacijo: štejemo neničelne vrstice v stopničasti obliki.
- Primer: [[1, 2], [2, 4]] ima rang 1, ker je druga vrstica dvakratnik prve. Determinanta take matrike je 0.

## Sistemi linearnih enačb

- **Gaussova eliminacija**: z vrstičnimi operacijami (zamenjava, množenje s številom, prištevanje večkratnika druge vrstice) pridemo do stopničaste oblike, nato rešujemo od zadnje enačbe navzgor.
- **Cramerjevo pravilo** (samo kadar je det A ≠ 0 in je enačb toliko kot neznank): xᵢ = det Aᵢ / det A, kjer Aᵢ dobimo tako, da i-ti stolpec zamenjamo z desnimi stranmi.
- Primer: x + y = 5, 2x − y = 1. det A = −1 − 2 = −3. det A₁ = 5·(−1) − 1·1 = −6, torej x = 2. det A₂ = 1·1 − 5·2 = −9, torej y = 3. Preverimo: 2 + 3 = 5 in 4 − 3 = 1.
- **Rešljivost (Kronecker-Capelli)**: primerjamo rang matrike koeficientov A in rang razširjene matrike [A|b].
  - rang A = rang [A|b] = n (število neznank): **natanko ena rešitev**;
  - rang A = rang [A|b] = r < n: **neskončno rešitev** z n − r prostimi parametri;
  - rang A < rang [A|b]: **sistem ni rešljiv**, ena enačba je protislovna (vrstica 0 = število).
- Primer: rang A = rang [A|b] = 2 pri treh neznankah pomeni enoparametrično družino rešitev; eno neznanko izberemo prosto, drugi dve izrazimo z njo.
- Kako zapišemo parametrično rešitev: prosto neznanko označimo z z, nato zapišemo x = 1 + z, y = −1 − 2z, u = 2. Vsaka vrednost z da eno rešitev.
- Sistem s parametrom a: ima lahko eno rešitev za večino a, pri posebni vrednosti a pa rang pade in sistem dobi dodatni parameter ali postane nerešljiv. Zato pri nalogah s parametrom najprej izračunamo, kdaj je determinanta nič.
- **Homogeni sistem** (desne strani so nič) je vedno rešljiv: vsaj trivialna rešitev same ničle. Netrivialne rešitve obstajajo, kadar je rang manjši od števila neznank.

## Kaj si zapomni

1. AB ≠ BA; dimenzije se morajo ujemati; inverz obstaja le pri det ≠ 0.
2. AX = B da X = A⁻¹B, XA = B pa X = BA⁻¹.
3. Rang A proti rangu [A|b] in številu neznank odloči: ena rešitev, neskončno z n − r parametri, ali nobena.
