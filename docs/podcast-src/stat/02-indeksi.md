# Epizoda 2 — Enostavni in skupinski indeksi, deflacioniranje, strukturni premiki

Tema: Osnove statistike. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Enostavni indeksi

- **Enostavni indeks** primerja dve vrednosti istega pojava: **i = y₁ / y₀ · 100**. Razlaga: indeks minus 100 pove, **za koliko odstotkov** se je pojav spremenil; indeks deljeno s 100 pove, **kolikokrat** je večji.
- Lastni primer: pekarna je lani prodala 200 tort, letos 240. Indeks je 240 / 200 · 100 = **120**: prodaja je za 20 % višja oziroma 1,2-krat tolikšna.
- Po vsebini: **časovni** indeks primerja dve obdobji, **krajevni** dva kraja, **stvarni** dva pojava (cena kave proti ceni čaja).
- **Bazni** indeksi imajo stalno osnovo (vsako leto proti prvemu), **verižni** primerjajo s predhodnim letom. Lastni primer: prodaja 200, 220, 242. Verižna indeksa sta 110 in 110, bazna 110 in 121. Verižni indeksi povedo tempo, bazni skupno pot.

## Deflacioniranje

- Nominalne vrednosti so v tekočih cenah, realne v stalnih. **Realna vrednost = nominalna / indeks cen · 100**.
- Lastni primer: plača zraste s 1.500 na 1.650 evrov (nominalni indeks 110), cene pa za 5 % (indeks 105). Realna plača je 1.650 / 105 · 100 = **1.571,4** evra v lanskih cenah; realni indeks je 110 / 105 · 100 = **104,8**. Plača je realno višja le za 4,8 %, ne za 10 %.
- **Indeks vrednosti = indeks cen · indeks količin / 100**. Če cene zrastejo za 5 % in količine za 8 %, vrednost zraste za 105 · 108 / 100 = **113,4**, torej 13,4 %.

## Skupinski agregatni indeksi

- Ko imamo več dobrin, cene združimo v **agregat**: vsoto vrednosti Σ(p · q). Vprašanje je, katere **količine** vzamemo za uteži.
- **Laspeyresov** indeks cen uporabi **bazne količine q₀**: Σp₁q₀ / Σp₀q₀ · 100. **Paaschejev** uporabi **tekoče količine q₁**: Σp₁q₁ / Σp₀q₁ · 100. **Fisherjev** je geometrijska sredina obeh: koren iz (L · P).
- Lastni primer, dve dobrini. Kruh: bazna cena 2, bazna količina 100, tekoča cena 2,40, tekoča količina 90. Mleko: bazna cena 1, količina 200, tekoča cena 1,10, količina 220.
  - Σp₀q₀ = 200 + 200 = 400. Σp₁q₀ = 240 + 220 = 460. **Laspeyres = 460 / 400 · 100 = 115**.
  - Σp₀q₁ = 180 + 220 = 400. Σp₁q₁ = 216 + 242 = 458. **Paasche = 458 / 400 · 100 = 114,5**.
  - **Fisher** = koren iz (115 · 114,5) = **114,7**.
- Laspeyres je višji, ker drži stare količine: ne upošteva, da so kupci ob podražitvi kruha kupili manj kruha in več mleka. Zato Laspeyres rast cen praviloma **precenjuje**, Paasche **podcenjuje**.

## Relacija in indeks količin

- **Indeks vrednosti** = Σp₁q₁ / Σp₀q₀ · 100 = 458 / 400 · 100 = **114,5**.
- Velja relacija **»križ«**: **Iᵥ = Iₚ(Laspeyres) · I_q(Paasche) / 100**. Paaschejev indeks količin je Σp₁q₁ / Σp₁q₀ · 100 = 458 / 460 · 100 = **99,6**. Preizkus: 115 · 99,6 / 100 = **114,5**. Cenovni indeks z baznimi utežmi in količinski s tekočimi se vedno ujemata v indeks vrednosti.

## Srednji indeksi

- **Srednji indeks** je tehtana sredina **enostavnih** indeksov. **Tehtana aritmetična sredina** z baznimi vrednostmi p₀q₀ da natanko **Laspeyresa**; **tehtana harmonična sredina** s tekočimi vrednostmi p₁q₁ da natanko **Paascheja**.
- Preizkus na primeru: enostavna indeksa cen sta 120 (kruh) in 110 (mleko), bazni vrednosti po 200. Tehtana aritmetična sredina: (120 · 200 + 110 · 200) / 400 = **115**, enako kot Laspeyres. Tehtana harmonična s tekočima vrednostma 216 in 242: 458 / (216 / 1,20 + 242 / 1,10) = 458 / (180 + 220) = 1,145, torej **114,5**, enako kot Paasche.
- **Prednosti agregatnih** indeksov: neposredna ekonomska razlaga (primerjamo dejansko vrednost košarice), razčlenitev vrednosti na cene in količine. **Slabosti**: potrebujemo cene in količine vseh postavk v obeh obdobjih, izbira uteži premakne rezultat.
- **Prednosti srednjih** indeksov: izračunljivi že iz enostavnih indeksov in vrednostnih uteži (struktura izdatkov), brez posameznih količin; tako se v praksi računa indeks cen življenjskih potrebščin. **Slabosti**: napačna sredina ali napačne uteži dasta pristranski indeks.
- Ključno: **razlika ni v vrednosti, ampak v tem, katere podatke imamo**.

## Stalna in spremenljiva struktura, strukturni premiki

- Indeks cen s **stalno strukturo** drži uteži baznega obdobja (to je Laspeyres). Indeks s **spremenljivo strukturo** je indeks **povprečne cene**, kjer se spremeni tudi sestava košarice. **Strukturni premiki = I(spremenljiva) / I(stalna) · 100**.
- Nadaljevanje primera: povprečna cena na enoto je bila 400 / 300 = 1,333, zdaj je 458 / 310 = 1,477; indeks povprečne cene je **110,8**. Stalna struktura da 115. Strukturni premiki: 110,8 / 115 · 100 = **96,4**. Premik k cenejšemu mleku je rast povprečne cene zavrl za 3,6 %.
- Pravilo: strukturni premiki **zavrejo** rast cen, kadar je Laspeyresov indeks cen višji od Paaschejevega, torej kadar kupci bežijo od podraženih dobrin.

## Kaj si zapomni

1. Enostavni indeks y₁/y₀·100: minus 100 pove odstotke, deljeno s 100 kolikokrat; bazni proti verižnim; realno = nominalno / indeks cen · 100.
2. Laspeyres z baznimi, Paasche s tekočimi količinami, Fisher koren; Iᵥ = L_p · P_q / 100.
3. TAS z baznimi vrednostmi = Laspeyres, THS s tekočimi = Paasche; strukturni premiki = spremenljiva / stalna · 100.
