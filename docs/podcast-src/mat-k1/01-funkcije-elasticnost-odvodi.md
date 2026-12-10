# Epizoda 1 — Funkcije, definicijsko območje, elastičnost in odvodi z ekstremi

Tema: Matematika, funkcije ene spremenljivke in njihova uporaba. Lastna razlaga snovi z lastnimi, izmišljenimi primeri.

## Definicijsko območje in zaloga vrednosti

- **Definicijsko območje** D_f so vsi x, pri katerih lahko f(x) izračunamo. Tri pasti: **imenovalec ne sme biti nič**, pod **sodim korenom** mora biti nenegativno število, **logaritem** vzamemo samo iz pozitivnega števila.
- **Ekonomsko definicijsko območje** dodatno zahteva smiselne vrednosti: cena p ≥ 0 in količina q ≥ 0.
- Lastni primer: povpraševanje po skodelicah je q(p) = 10 − √p. Matematično je definirano za p ≥ 0. Ekonomsko mora biti še q ≥ 0, torej √p ≤ 10 in p ≤ 100. Ekonomsko območje je [0, 100]: pri ceni 100 nihče več ne kupuje.
- Drugi primer: f(x) = ln(6 − 2x). Zahtevamo 6 − 2x > 0, torej x < 3, D_f = (−∞, 3).
- **Zaloga vrednosti** Z_f so vse vrednosti, ki jih funkcija zavzame. Pri q(p) = 10 − √p na ekonomskem območju je to [0, 10].

## Koeficient elastičnosti

- **Elastičnost** E = (x / y) · y′ pove, za koliko odstotkov se spremeni y, če x povečamo za en odstotek.
- |E| > 1 je **elastično**, |E| < 1 **neelastično**, |E| = 1 **enotsko (usklajeno) elastično**. Negativen predznak pomeni, da se y spreminja v nasprotni smeri kot x.
- Pravila: elastičnost konstante je 0; elastičnost **produkta** je vsota elastičnosti faktorjev; elastičnost **količnika** je razlika elastičnosti.
- Lastni primer: povpraševanje po sendvičih je D(p) = 600 − 40p. Pri ceni p = 10 je D = 200 in D′ = −40, torej E = (10 / 200) · (−40) = **−2**: podražitev za 1 % zmanjša povpraševanje za približno 2 %, povpraševanje je elastično. Pri p = 5 je D = 400 in E = (5 / 400) · (−40) = **−0,5**, neelastično. Enotsko elastično je pri p = 7,5, kjer je D = 300 in E = −1.

## Pravila odvajanja

- Potenca: (xⁿ)′ = n · xⁿ⁻¹. Eksponentna: (eˣ)′ = eˣ, (aˣ)′ = aˣ · ln a. Logaritem: (ln x)′ = 1/x.
- **Produkt**: (f · g)′ = f′g + fg′. **Količnik**: (f/g)′ = (f′g − fg′)/g². **Verižno pravilo**: (f(g(x)))′ = f′(g(x)) · g′(x): najprej odvajamo zunanjo funkcijo, nato pomnožimo z odvodom notranje.
- Lastni primer verižnega pravila: f(x) = ln(x² + 1), f′(x) = 2x / (x² + 1). Primer produkta: f(x) = x · eˣ, f′(x) = eˣ + x · eˣ = eˣ(1 + x).

## Ekstremi in potek funkcije

- **Stacionarne točke** so tam, kjer je f′(x) = 0; vedno preverimo, da so v definicijskem območju. Če je f″ < 0, je **maksimum**, če je f″ > 0, **minimum**.
- f′ > 0 pomeni, da funkcija **narašča**, f′ < 0, da **pada**. f″ > 0 pomeni **konveksno** (obrnjena navzgor), f″ < 0 **konkavno**. **Prevoj** je tam, kjer f″ spremeni predznak.
- Lastni primer: f(x) = x³ − 6x² + 9x + 1. Odvod f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3), stacionarni točki x = 1 in x = 3. Drugi odvod f″ = 6x − 12: f″(1) = −6 < 0, torej **maksimum M(1, 5)**; f″(3) = 6 > 0, torej **minimum m(3, 1)**. Funkcija narašča na (−∞, 1), pada na (1, 3) in narašča na (3, ∞). Prevoj pri f″ = 0, torej x = 2, kjer je f(2) = 3.
- Primer z logaritmom, kjer definicijsko območje izloči rešitev: f(x) = 4 ln(5 − x) − x². D_f = (−∞, 5). Odvod f′ = −4/(5 − x) − 2x. Enačba −4 = 2x(5 − x) da 2x² − 10x − 4 = 0, torej x² − 5x − 2 = 0 in x = (5 ± √33)/2, približno 5,37 in −0,37. Točka 5,37 ni v D_f; ostane x ≈ −0,37, kjer je maksimum, saj je f″ = −4/(5 − x)² − 2 povsod negativna.

## Ekonomske uporabe odvoda

- **Mejni stroški** MC = C′(q): koliko stane še ena enota. **Povprečni stroški** AC = C(q)/q. **Mejni prihodek** MR = R′(q). **Dobiček** π = R − C je največji tam, kjer je **MR = MC** (in se mejni stroški že dvigajo).
- Lastni primer: stroški delavnice so C(q) = q² + 4q + 100, cena je stalna, 24 evrov, torej R(q) = 24q. MC = 2q + 4, MR = 24. Enačba 2q + 4 = 24 da **q = 10**. Dobiček: R = 240, C = 100 + 40 + 100 = 240, torej π = 0: pri tej ceni delavnica ravno pokrije stroške. Povprečni stroški AC = q + 4 + 100/q so najmanjši, kjer je AC′ = 1 − 100/q² = 0, torej pri q = 10, in znašajo 24. Minimum povprečnih stroškov je ravno tam, kjer jih seka krivulja mejnih stroškov.

## Kaj si zapomni

- Definicijsko območje: imenovalec ni nič, sodi koren iz nenegativnega, logaritem iz pozitivnega; ekonomsko še p ≥ 0 in q ≥ 0.
- E = (x/y) · y′; |E| > 1 elastično.
- Verižno pravilo: odvod zunanje krat odvod notranje.
- f′ = 0 da kandidate; f″ odloči o maksimumu ali minimumu; vedno preveri definicijsko območje.
- Dobiček je največji pri MR = MC; mejni stroški sekajo povprečne v njihovem minimumu.
