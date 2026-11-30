# Epizoda 9 — Korelacija in regresija: branje izpisa

Tema: Statistična analiza. Lastna razlaga snovi z lastnimi primeri.

## Korelacija

- **Korelacijski koeficient r** meri smer in jakost **linearne** povezave med dvema številskima spremenljivkama; leži med −1 in 1.
- Predznak pove smer (pozitivna: ko ena raste, raste tudi druga), absolutna vrednost jakost (blizu 1 močna, blizu 0 šibka).
- Korelacija **ne pomeni vzročnosti**: obe spremenljivki lahko poganja tretja.
- r = 0 pomeni, da ni **linearne** povezave; nelinearna je lahko še vedno prisotna.

### Preizkus značilnosti korelacije
- H₀: ρ = 0 (v populaciji ni linearne povezave), H₁: ρ ≠ 0.
- **t = r · √(n − 2) / √(1 − r²)**, stopinj prostosti **n − 2**.

**Lasten primer — trgovine:** pri 18 trgovinah je korelacija med prodajno površino in mesečnim prometom r = 0,55.
- t = 0,55 · √16 / √(1 − 0,3025) = 2,2 / 0,835 = **2,63**, 16 stopinj prostosti, kritična vrednost **±2,12**.
- **Zavrnemo H₀**: povezava med površino in prometom je statistično značilna in pozitivna.
- Ista vrednost r = 0,55 pri le 8 trgovinah ne bi bila značilna (t = 1,62 pri 6 stopinjah prostosti, kritična vrednost 2,45). Značilnost je odvisna tudi od velikosti vzorca.

## Enostavna linearna regresija

- Model: **y = a + b · x + napaka**. y je odvisna spremenljivka, x pojasnjevalna.
- **b** (regresijski koeficient) pove, za koliko se v povprečju spremeni y, če x naraste za eno enoto.
- **a** (konstanta) je ocenjena vrednost y pri x = 0; vsebinsko je smiselna le, če je x = 0 v opazovanem razponu.
- **R²** (determinacijski koeficient) pove, kolikšen delež variabilnosti y pojasni model. Pri enostavni regresiji je R² = r².
- Napoved izven opazovanega razpona x je **ekstrapolacija** in je manj zanesljiva.

### Predpostavke regresijskega modela
- povezava je linearna;
- napake (ostanki) imajo povprečje 0 in **enako varianco** pri vseh x (homoskedastičnost);
- napake so med seboj **neodvisne** in normalno porazdeljene;
- pri več pojasnjevalnih spremenljivkah te med seboj niso preveč povezane (ni močne multikolinearnosti).

## Multipla regresija in branje izpisa

**Lasten primer — cena rabljenih avtomobilov:** na vzorcu 30 avtomobilov istega modela pojasnjujemo ceno (v tisoč €) s starostjo (v letih) in prevoženimi kilometri (v 10.000 km).

| | Koeficient | Standardna napaka | t |
|---|---|---|---|
| konstanta | 24,5 | 1,20 | 20,4 |
| starost | −1,30 | 0,25 | −5,2 |
| kilometri | −0,45 | 0,30 | −1,5 |

R² = 0,74; F = 38,4.

**Razlaga koeficientov** (vedno »ob nespremenjenih ostalih spremenljivkah«):
- Vsako leto starosti zniža ceno v povprečju za **1.300 €**, če so kilometri enaki.
- Vsakih 10.000 km zniža ceno v povprečju za **450 €**, če je starost enaka.

**Preizkus posameznega koeficienta:** H₀: β = 0 (spremenljivka ne vpliva), H₁: β ≠ 0.
- t = koeficient / standardna napaka. Stopinj prostosti n − k − 1 = 30 − 2 − 1 = **27**, kritična vrednost **±2,052**.
- Starost: t = −5,2 → **značilen** vpliv. Kilometri: t = −1,5 → **ni značilen** pri α = 0,05 (v tem vzorcu sta starost in kilometri močno povezana, zato kilometri dodatno ne pojasnijo dovolj).

**Tabela ANOVA za model:**

| Vir | Vsota kvadratov | Stopinje prostosti | Povprečni kvadrat |
|---|---|---|---|
| regresija (model) | 740 | 2 (število pojasnjevalnih spremenljivk) | 370 |
| ostanki | 260 | 27 (n − k − 1) | 9,63 |
| skupaj | 1.000 | 29 (n − 1) | |

- **R² = 740 / 1.000 = 0,74**: model pojasni 74 % variabilnosti cene.
- **F = 370 / 9,63 = 38,4**; H₀: vsi regresijski koeficienti so 0 (model nič ne pojasni). F je daleč nad kritično vrednostjo (3,35), zato zavrnemo H₀: model **kot celota** je značilen.
- Stopinje prostosti se seštejejo: 2 + 27 = 29.

**Napoved:** avto star 5 let s 80.000 km: 24,5 − 1,30 · 5 − 0,45 · 8 = 24,5 − 6,5 − 3,6 = **14,4 tisoč €**.

## Pasti pri izpisu

- **Ne zamenjaj standardnega odklona in standardne napake** koeficienta.
- p-vrednost ob koeficientu velja za dvostranski preizkus; pri enostranskem jo razpolovimo, če je predznak v pravi smeri.
- Velik R² ne pomeni, da so vsi koeficienti značilni, in ne dokazuje vzročnosti.
- Koeficienta ne primerjamo po velikosti, če sta spremenljivki v različnih enotah (leta proti kilometrom).
