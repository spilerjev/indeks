# Epizoda 3 — Finančna matematika: obresti, konformna obrestna mera, vplačila, naložbe in krediti

Tema: Matematika, finančna matematika. Lastna razlaga snovi z lastnimi, izmišljenimi primeri.

## Navadni obrestni račun

- Obresti so sorazmerne z glavnico, obrestno mero in časom: letno o = G₀ · p/100, mesečno o = G₀ · p · m/1200, za dneve o = G₀ · p · d/36500 (leto s 365 dnevi).
- **Dekurzivno** obrestovanje: obresti se obračunajo na koncu obdobja od začetne glavnice. **Anticipativno**: obresti se odtegnejo na začetku od končne glavnice, kar je za jemalca posojila manj ugodno.
- Lastni primer: 4.000 evrov za 9 mesecev pri 6 % letno: o = 4.000 · 6 · 9/1200 = **180 evrov**. Isti znesek za 73 dni: o = 4.000 · 6 · 73/36500 = **48 evrov**.
- Primer anticipativnega: kdor hoče na koncu leta vrniti 1.000 evrov pri 10 % anticipativno, dobi na začetku le 900 evrov. Plača torej 100 evrov obresti na 900 evrov dejansko prejetega denarja, kar je 100/900 = **11,11 %** dekurzivno. Zato velja: 10 % anticipativno ustreza približno 11,11 % dekurzivno.

## Obrestno obrestni račun

- Pri **obrestnem obrestovanju** se obresti pripišejo glavnici in se naprej tudi same obrestujejo: **Gₙ = G₀ · rⁿ**, kjer je **r = 1 + p/100** obrestovalni faktor. Naobrestimo tako, da množimo z rⁿ, razobrestimo tako, da delimo z rⁿ.
- Lastni primer: 5.000 evrov pri 4 % letno za 3 leta: G₃ = 5.000 · 1,04³ = 5.000 · 1,124864 = **5.624,32 evra**. Obratno: koliko moramo vložiti danes, da bomo čez 3 leta imeli 10.000 evrov? 10.000 / 1,124864 = **8.889,96 evra**.

## Relativna in konformna obrestna mera

- Če se obresti pripisujejo m-krat na leto, **relativna** obrestna mera je p/m (preprosto deljenje), **konformna** pa je tista, ki pri m pripisih da enako končno vrednost kot ena letna kapitalizacija: k_r = ᵐ√r in k_p = (ᵐ√(1 + p/100) − 1) · 100.
- Lastni primer: 8 % letno pri četrtletnem pripisu. Relativna mera je 2 % na četrtletje; po enem letu je faktor 1,02⁴ = 1,08243, torej dejansko 8,243 % na leto, več kot 8 %. Konformna mera je ⁴√1,08 − 1 = 1,01943 − 1 = **1,943 %** na četrtletje; po štirih pripisih da natanko faktor 1,08.

## Prenumerandna in postnumerandna vplačila

- **Prenumerandno** vplačilo je na začetku obdobja, **postnumerandno** na koncu. Načelo **ekvivalence glavnic**: vsota vplačil in vsota izplačil, preračunani na isti trenutek, morata biti enaki.
- **Končna vrednost n postnumerandnih vplačil** a: S = a · (rⁿ − 1)/(r − 1).
- Lastni primer: vsako leto na koncu leta vložimo 1.000 evrov, 5 let, 5 % letno. r = 1,05, r⁵ = 1,276282. S = 1.000 · (1,276282 − 1)/0,05 = 1.000 · 5,52563 = **5.525,63 evra**. Pri prenumerandnih vplačilih (na začetku leta) se vsak znesek obrestuje eno leto dlje, torej S · 1,05 = **5.801,91 evra**.

## Naložbe in zvezno obrestovanje

- **Neto sedanja vrednost** NSV = vsota Dₜ/rᵗ − I₀: vse prihodnje donose razobrestimo na danes in odštejemo začetni vložek. Naložba se splača, če je NSV > 0. **Interna stopnja donosnosti** je obrestna mera, pri kateri je NSV = 0.
- Lastni primer: naložba 10.000 evrov prinese 4.000 evrov na koncu vsakega od naslednjih treh let, zahtevana donosnost je 8 %. NSV = 4.000/1,08 + 4.000/1,08² + 4.000/1,08³ − 10.000 = 3.703,70 + 3.429,36 + 3.175,33 − 10.000 = 10.308,39 − 10.000 = **308,39 evra** > 0, naložba se splača. Pri 10 % bi bila NSV = 3.636,36 + 3.305,79 + 3.005,26 − 10.000 = −52,59 evra, torej je interna stopnja donosnosti med 8 in 10 %, blizu 9,7 %.
- **Zvezno obrestovanje**: G_t = G₀ · e^(p·t/100). 1.000 evrov pri 5 % za 2 leti: 1.000 · e^0,1 = 1.000 · 1,105171 = **1.105,17 evra**, malenkost več kot pri letnem pripisu (1.102,50).

## Amortizacija kreditov

- **Obročni način**: vsako obdobje odplačamo enako **razdolžnino** Q = D₀/n, anuiteta pa je razdolžnina plus obresti od preostalega dolga, zato **anuitete padajo**.
- **Anuitetni način**: vse **anuitete so enake**, a = D₀ · rⁿ(r − 1)/(rⁿ − 1); na začetku je v anuiteti več obresti, na koncu več razdolžnine.
- **Preverba**: vsota razdolžnin je enaka začetnemu dolgu; vsota anuitet je enaka vsoti obresti in razdolžnin.
- Lastni primer, obročni način: dolg 6.000 evrov, 3 leta, 5 %. Razdolžnina 2.000 evrov. Prva anuiteta 2.000 + 300 = 2.300, druga 2.000 + 200 = 2.200, tretja 2.000 + 100 = 2.100. Vsota anuitet 6.600 = 6.000 razdolžnin + 600 obresti.
- Isti dolg, anuitetni način: a = 6.000 · 1,05³ · 0,05 / (1,05³ − 1) = 6.000 · 1,157625 · 0,05 / 0,157625 = 347,2875 / 0,157625 = **2.203,25 evra** vsako leto. Prvo leto so obresti 300, razdolžnina 1.903,25; ostanek dolga 4.096,75. Drugo leto obresti 204,84, razdolžnina 1.998,41; ostanek 2.098,33. Tretje leto obresti 104,92, razdolžnina 2.098,33 in dolg je poplačan. Skupne obresti 609,76 so malo višje kot pri obročnem načinu, ker dolg odplačujemo počasneje.

## Kaj si zapomni

- Navadne obresti: G₀ · p · d/36500; anticipativno je dražje od dekurzivnega z isto številko.
- Gₙ = G₀ · rⁿ, r = 1 + p/100; razobrestimo z deljenjem.
- Konformna mera: ᵐ√r, da enako kot letna kapitalizacija; relativna p/m da več.
- Končna vrednost postnumerandnih vplačil: a · (rⁿ − 1)/(r − 1).
- NSV > 0 pomeni, da se naložba splača; obročni način ima padajoče anuitete, anuitetni enake.
