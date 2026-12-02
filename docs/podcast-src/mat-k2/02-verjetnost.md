# Epizoda 2 — Verjetnostni račun: kombinatorika, pogojna verjetnost, Bayes in slučajne spremenljivke

Tema: Matematika za poslovne in ekonomske vede. Lastna razlaga snovi z lastnimi primeri.

## Kombinatorika: štetje možnosti

- **Permutacije**: razporeditve n različnih stvari v vrsto, n!. Pet knjig na polici: 5! = 120 vrstnih redov.
- **Variacije brez ponavljanja**: izberemo k od n in vrstni red je pomemben, n!/(n − k)!. Zlata, srebrna in bronasta medalja med 10 tekači: 10·9·8 = 720.
- **Kombinacije**: izberemo k od n in vrstni red ni pomemben, C(n, k) = n!/(k!(n − k)!). Tričlanska komisija iz 10 ljudi: C(10, 3) = 120. Vrstni red v komisiji ni pomemben, zato delimo s 3! = 6 v primerjavi z variacijami 720.
- Pravilo: vprašaj se, ali se izbrane stvari ločijo po vlogi (vrstni red pomemben) ali ne.

## Osnovne verjetnosti

- **Klasična verjetnost**: ugodni izidi deljeno z vsemi, kadar so vsi izidi enako verjetni. Dve kocki: vseh izidov je 36, vsoto 7 da šest parov (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), torej P = 6/36 = 1/6.
- **Nasprotni dogodek**: P(A′) = 1 − P(A). Pogosto lažje: verjetnost, da strelec zadene vsaj enkrat, je 1 minus verjetnost, da zgreši vsakič.
- **Unija**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Primer: P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,2 da P(A ∪ B) = 0,7. Presek odštejemo, ker bi ga sicer šteli dvakrat.
- **Neodvisnost**: dogodka sta neodvisna, če P(A ∩ B) = P(A)·P(B). V zgornjem primeru je 0,5·0,4 = 0,2, torej sta neodvisna.

## Pogojna verjetnost, popolna verjetnost in Bayes

- **Pogojna verjetnost** P(A|B) = P(A ∩ B)/P(B): verjetnost A, če vemo, da se je B zgodil. Primer: P(A ∩ B) = 0,12 in P(B) = 0,4 data P(A|B) = 0,3.
- **Popolna verjetnost**: če se hipoteze H₁, H₂, … izključujejo in pokrijejo vse možnosti, je P(A) = Σ P(Hᵢ)·P(A|Hᵢ).
- **Bayesova formula** obrne vprašanje: P(Hᵢ|A) = P(Hᵢ)·P(A|Hᵢ) / P(A). Vemo, kaj se je zgodilo, in sprašujemo, katera hipoteza je kriva.
- Lastni primer, dva stroja: stroj A naredi 60 % izdelkov z 2 % izmeta, stroj B 40 % s 5 % izmeta. Verjetnost izmeta: 0,6·0,02 + 0,4·0,05 = 0,012 + 0,020 = **0,032**. Če je izdelek izmet, je verjetnost, da ga je naredil stroj B: 0,020/0,032 = **0,625**. Čeprav B naredi manj izdelkov, naredi večino izmeta.
- Lastni primer, dva prostovoljca za pomivanje: prva se javi z verjetnostjo 0,5, drugi z 0,8, neodvisno. Če se javita oba, mama izbere vsakega z verjetnostjo pol. Verjetnost, da pomije prva: 0,5·0,2 (samo ona) + 0,5·0,8·0,5 (oba, izbrana ona) = 0,10 + 0,20 = 0,30. Verjetnost, da nekdo pomije, je 1 − 0,5·0,2 = 0,90. Če vemo, da je nekdo pomil, je pomila prva z verjetnostjo 0,30/0,90 = 1/3.
- Lastni primer z namigom: tekmovalka dobi namig z verjetnostjo 0,4; z namigom reši nalogo z 0,9, brez njega s 0,6. Verjetnost rešitve po popolni verjetnosti: 0,4·0,9 + 0,6·0,6 = 0,36 + 0,36 = 0,72. Če je nalogo rešila, je imela namig z verjetnostjo 0,36/0,72 = 0,5.

## Slučajne spremenljivke

- **Diskretna slučajna spremenljivka** ima shemo: vrednosti xᵢ z verjetnostmi pᵢ, ki se seštejejo v 1.
- **Pričakovana vrednost** E(X) = Σ xᵢpᵢ je tehtano povprečje. **Varianca** Var(X) = E(X²) − E(X)², standardni odklon je koren variance.
- Linearnost: E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X). Konstanta b variance ne spremeni, množenje z a jo poveča za a².
- Lastni primer: tri posode, v prvi 2 beli in 1 rdeča, v drugi 1 rdeča in 3 modre, v tretji 1 bela in 3 modre; iz vsake izvlečemo eno kroglico, X je število rdečih. P(0) = (2/3)·(3/4)·1 = 1/2; P(2) = (1/3)·(1/4) = 1/12; P(1) = 1 − 1/2 − 1/12 = 5/12. E(X) = 0·1/2 + 1·5/12 + 2·1/12 = 7/12. Pogojna: P(X = 2 | X ≥ 1) = (1/12)/(1/2) = 1/6.
- **Binomska porazdelitev** B(n, p): n neodvisnih poskusov z enako verjetnostjo uspeha p; P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ, E(X) = np, Var(X) = np(1 − p).
- Primer: pet neodvisnih tekem, vsako ekipa dobi z verjetnostjo 1/4. Natanko dva: C(5, 2)·(1/4)²·(3/4)³ = 10·(1/16)·(27/64) = 270/1024 = 135/512, približno 26,4 %.
- Primer s pogojem: strelec zadene z 2/5, strelja štirikrat, vemo, da je zadel vsaj enkrat. P(vsaj enkrat) = 1 − (3/5)⁴ = 1 − 81/625 = 544/625. P(natanko enkrat) = 4·(2/5)·(3/5)³ = 216/625. Pogojna verjetnost natanko enega zadetka je 216/544 = 27/68; verjetnost več kot enega zadetka ob istem pogoju je 1 − 27/68 = 41/68.
- **Zvezna slučajna spremenljivka**: gostota f(x) ≥ 0 z ∫f = 1; verjetnost intervala je ploščina pod krivuljo, P(a < X < b) = ∫ₐᵇ f dx. Enakomerna na [a, b]: f = 1/(b − a), E = (a + b)/2.

## Kaj si zapomni

1. Kombinacije, kadar vrstni red ni pomemben; variacije, kadar je; nasprotni dogodek pogosto skrajša pot.
2. Popolna verjetnost sešteje po hipotezah, Bayes obrne vprašanje: delež krive hipoteze v skupni verjetnosti.
3. E(X) = Σxp, Var = E(X²) − E(X)²; binomska: C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ, E = np.
