# Epizoda 7 — Strošek kapitala in WACC

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Kaj je strošek kapitala

- **Strošek kapitala** je donosnost, ki jo vlagatelji zahtevajo za tveganje, ki ga prevzamejo. Ista številka je za vlagatelje zahtevana donosnost, za podjetje pa strošek financiranja.
- Kapital: **lastniški kapital E** (lastniki zahtevajo r_E: dividende in rast vrednosti) in **dolg D** (upniki zahtevajo r_D: obresti).

## WACC

**WACC = r_E · E/(E + D) + r_D · (1 − t) · D/(E + D)**
- Uteži so **tržne vrednosti** ali ciljna struktura, ne knjigovodske.
- WACC je diskontna stopnja za **prosti denarni tok** podjetja in za projekte s povprečnim tveganjem podjetja.

**Lasten primer:** tržna vrednost lastniškega kapitala 600 mio €, dolga 400 mio €, r_E = 10 %, r_D = 6 %, davek 22 %.
- WACC = 0,6 · 10 + 0,4 · 6 · 0,78 = 6 + 1,87 = **7,87 %**.

## Davčni ščit

- Obresti so davčno priznan odhodek, zato zmanjšajo davek. Zato v WACC strošek dolga množimo z **(1 − t)**.
- **Lasten primer:** dobiček iz poslovanja 500 tisoč €; podjetje ima 2 mio € dolga po 6 % (obresti 120 tisoč €), davek 22 %. Obresti zmanjšajo davek za 0,22 · 120 = **26,4 tisoč €** — toliko več denarja ostane vsem vlagateljem skupaj.

## Strošek dolga

- Strošek dolga je **donosnost do dospetja (YTM)** obveznic podjetja ali obrestna mera, po kateri bi si podjetje **danes** izposodilo.
- Primer: YTM obveznic podjetja je 6 %, davek 22 % → strošek dolga po davkih 6 · 0,78 = **4,68 %**.
- Uporabimo **mejni** strošek: če je podjetje pred leti dobilo posojilo po 2 %, danes pa bi novo dobilo po 5 %, v WACC vzamemo **5 %**.

## Strošek lastniškega kapitala

r_E ni dogovorjen vnaprej, zato ga ocenimo z modelom:
1. **CAPM:** r_E = r_f + β · premija. Primer: r_f 3 %, β 1,1, premija 5,5 % → 3 + 6,05 = **9,05 %**. Pri podjetju v manj razviti državi lahko premiji dodamo še premijo za tveganje države.
2. **Iz tečaja (model dividend):** r_E = D₁ / P₀ + g. Primer: pričakovana dividenda 3 €, tečaj 60 €, rast 4 % → 5 % + 4 % = **9 %**.
3. **Nove delnice in stroški izdaje:** r_E = D₁ / [P₀ · (1 − f)] + g, kjer je f delež stroškov izdaje. Pri f = 10 %: 3 / 54 + 4 % = **9,56 %**. Nov lastniški kapital je dražji od zadržanega dobička.

Beta: pri podjetju, ki ne kotira, vzamemo beto primerljivih podjetij ali panoge. Podjetje brez dolga uporabi **nezadolženo** beto, ker zadolžena beta vsebuje še finančno tveganje dolga drugih podjetij.

## WACC v praksi

- **Projekt primerjamo z WACC, ne z obrestno mero posojila.** Lasten primer: projekt prinaša 7 %, podjetje bi ga financiralo s posojilom po 6 %, WACC pa je 7,87 %. Projekt **zavrnemo**: posojilo je le del financiranja, dolg je poceni zato, ker ga podpira lastniški kapital, in tudi ta ima svoj strošek.
- WACC podjetja velja za projekte s **povprečnim tveganjem** podjetja. Projekt v dejavnosti z bistveno višjim sistematičnim tveganjem vrednotimo z **WACC podjetij iz te dejavnosti**. Odloča tveganje naložbe, ne to, kdo jo izvaja.
- Če bi vse projekte presojali z enim WACC, bi podjetje sprejemalo preveč tveganih projektov in zavračalo dobre varne.
- Nižji strošek kapitala pomeni višjo vrednost podjetja: ista prihodnost, diskontirana z nižjo stopnjo, je danes vredna več. Zato podjetja, ki jih vlagatelji ocenjujejo kot manj tvegana ali bolj trajnostna, lažje pridobijo kapital.
