# Epizoda 4 — Dinamične lastnosti merilne opreme: ko merilo lovi resničnost

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Zakaj merilo zaostaja

- **Dinamične lastnosti** opisujejo, kako se merilo obnaša, ko se merjena veličina **spreminja s časom**. Predstavljaj si termometer, ki ga iz hladnega predala potopiš v vroč čaj. Čaj je vroč takoj, termometer pa potrebuje nekaj časa, da to pokaže.
- **Dinamični merilni pogrešek** je v vsakem trenutku razlika: izhod merila, preračunan v enote vhoda, minus merjena veličina v istem trenutku. Če termometer kaže 60 stopinj Celzija, čaj pa jih ima 80, je pogrešek minus 20 stopinj.
- Dinamične lastnosti določimo po dveh poteh. **Eksperimentalno**, z dinamičnim umerjanjem: naprava, ki ji rečemo **dinamični generator**, ustvari znano, časovno spremenljivo veličino, na primer skok, sinus ali impulz. **Teoretično** pa z matematičnim modelom, torej z diferencialno enačbo, ali numerično.
- Primeri dinamičnih generatorjev: hiter prenos tipala med dvema kopelma z različnima temperaturama da **skok temperature**. Udarna cev ali hitro odpiranje ventila da **skok tlaka**. Elektrodinamični vzbujevalnik ustvari **sinusni pospešek**, zvočnik v zaprti komori pa **sinusni tlak**.
- Pri sinusnem vhodu ločimo dva pogreška. **Amplitudni pogrešek** pomeni, da je val na izhodu previsok ali prenizek. **Fazni pogrešek** pomeni, da val na izhodu zaostaja za valom na vhodu.
- **Relativni amplitudni pogrešek** izračunamo tako: amplitudo izhoda delimo z zmnožkom statične občutljivosti in amplitude vhoda, nato odštejemo ena. Če je razmerje 0,9, je pogrešek minus 10 odstotkov.

## Trije modeli: red nič, ena in dva

- **Red nič**: izhod je v vsakem trenutku enak statični občutljivosti, pomnoženi z vhodom. Zaostanka ni. Primera sta potenciometer in idealni uporovni listič.
- **Prvi red**: izhodu prištejemo še časovno konstanto, pomnoženo s hitrostjo spreminjanja izhoda. Vse skupaj je enako občutljivosti, pomnoženi z vhodom. Parametra sta **statična občutljivost** in **časovna konstanta**, ki jo označimo s črko tau. Primer je tipalo temperature brez zaščitne cevi.
- **Drugi red**: poleg hitrosti spreminjanja izhoda nastopa še njegov pospešek. Parametri so trije: statična občutljivost, **lastna krožna frekvenca** in **dušilni razmernik**. Primera sta pospeškomer in elastična membrana.
- Ponazoritev: red nič je toga palica, ki gib prenese takoj. Prvi red je vedro, ki se polni skozi ozko cev. Drugi red je utež na vzmeti, ki lahko tudi zaniha.

## Časovna konstanta

- **Časovna konstanta** je razmerje med **akumulativnostjo** in **prepustnostjo**. Akumulativnost pove, koliko element shrani, prepustnost pa, kako hitro veličino dobiva. Veliko vedro in ozka cev pomenita počasno polnjenje.
- Za tipalo temperature to pomeni: v števcu je masa, pomnožena s specifično toploto, v imenovalcu pa toplotna prestopnost, pomnožena s površino. Maso lahko zapišemo kot gostoto, pomnoženo s prostornino.
- Zato je hitro tisto tipalo, ki je **majhno in tanko** ter ima **dober prestop toplote**, na primer v tekočini, ki se giblje. Časovna konstanta torej ni odvisna le od tipala, ampak tudi od okolice, v katero ga postavimo.
- Računski primer: jeklena kroglica v toku zraka ima premer 2 milimetra, torej 0,002 metra. Gostota je 7.800 kilogramov na kubični meter, specifična toplota 460 joulov na kilogram in kelvin, toplotna prestopnost 120 vatov na kvadratni meter in kelvin.
- Prvi korak: pri krogli je prostornina, deljena s površino, enaka premeru, deljenemu s 6. Drugi korak, števec: 7.800 krat 460 krat 0,002 je 7.176. Tretji korak, imenovalec: 6 krat 120 je 720. Četrti korak: 7.176 deljeno s 720 da časovno konstanto približno **9,97 sekunde**.

## Odziv prvega reda na skok

- Ob skoku vhoda bi na grafu videli krivuljo, ki se najprej strmo dvigne, nato pa se vse počasneje približuje končni vrednosti. **Delež opravljene spremembe** je ena minus e na potenco minus čas, deljen s časovno konstanto. Število e je osnova naravnih logaritmov, približno 2,718.
- Po **eni** časovni konstanti izhod opravi **63,2 odstotka** skoka, po **dveh** 86,5, po **treh** 95,0, po **štirih** 98,2 in po **petih** 99,3 odstotka.
- Pogosta zamenjava: časovna konstanta **ni** čas, v katerem se merilo povsem umiri. Je čas, v katerem doseže 63,2 odstotka skočne spremembe.
- Računski primer: tipalo s časovno konstanto 4 sekunde prestavimo iz 20 v olje s 180 stopinjami Celzija. Kaj kaže po 6 sekundah?
- Prvi korak: skok je 180 minus 20, torej 160 stopinj. Drugi korak: 6 deljeno s 4 je 1,5. Tretji korak: e na minus 1,5 je 0,223. Tolikšen delež skoka še manjka. Četrti korak: 0,223 krat 160 je 35,7 stopinje. Peti korak: 180 minus 35,7 je 144,3. Tipalo torej kaže **144,3 stopinje**, dinamični pogrešek pa je **minus 35,7 stopinje**.
- Obratno vprašanje je, kdaj izhod doseže izbrani delež. Čas je minus časovna konstanta, pomnožena z naravnim logaritmom manjkajočega deleža. Za 99 odstotkov manjka 0,01. Naravni logaritem tega je minus 4,61. Pri istem tipalu je to 4 krat 4,61, torej približno **18,4 sekunde**.
- Če vhod **enakomerno narašča**, izhod po začetnem prehodu zaostaja natanko za eno časovno konstanto. Pogrešek je minus hitrost naraščanja, pomnožena s časovno konstanto. Če se peč segreva za 2 stopinji na sekundo, isto tipalo ves čas kaže 2 krat 4, torej **8 stopinj premalo**.

## Prvi red pri sinusnem vhodu

- **Razmerje amplitud** izračunamo v štirih korakih. Krožno frekvenco pomnožimo s časovno konstanto, zmnožek kvadriramo, prištejemo ena in izračunamo koren. Razmerje je ena, deljeno s tem korenom. **Fazni zaostanek** je arkus tangens istega zmnožka.
- **Lomna krožna frekvenca** je ena, deljeno s časovno konstanto. Tam je zmnožek enak ena, razmerje amplitud pa ena, deljeno s korenom iz 2, torej **0,707**. To je minus 3 decibele. Faza zaostaja za **45 stopinj**.
- Računski primer: časovna konstanta je 4 sekunde. Lomna krožna frekvenca je ena četrtina, torej 0,25 radiana na sekundo. Ko to delimo z dvema pi, dobimo približno **0,04 hertza**. En nihaj traja okrog 25 sekund.
- Če temperatura niha dvakrat hitreje, s krožno frekvenco 0,5 radiana na sekundo, je zmnožek 2. Kvadrat je 4, plus ena je 5, koren iz 5 je 2,236. Razmerje je **0,447**, zaostanek pa približno **63 stopinj**. Izhod pokaže manj kot polovico pravega nihanja.
- Prvi red deluje kot **nizkoprepustni filter**: počasne spremembe prepusti, hitre zaduši.
- Pogosta zamenjava: krožna frekvenca je v radianih na sekundo, navadna frekvenca v hertzih. Med njima je faktor dva pi.

## Drugi red: masa, vzmet in dušilka

- **Lastna krožna frekvenca** je koren iz togosti, deljene z maso. **Dušilni razmernik** je koeficient dušenja, deljen z dvakratnim korenom iz zmnožka togosti in mase.
- Računski primer: masa je 0,1 kilograma, togost 1.000 newtonov na meter, koeficient dušenja 12 newtonsekund na meter. 1.000 deljeno z 0,1 je 10.000, koren je **100 radianov na sekundo**. Zmnožek togosti in mase je 100, koren je 10, dvakratnik 20. 12 deljeno z 20 da dušilni razmernik **0,6**.
- Odziv na skok ima tri oblike. Pod ena je sistem **podkritično dušen**: krivulja preleti končno vrednost in zaniha okoli nje. Pri ena je **kritično dušen**: to je najhitrejši odziv brez prenihaja. Nad ena je **nadkritično dušen**: leze počasi in brez nihanja.
- Pri sinusnem vhodu in majhnem dušenju bi na grafu razmerja amplitud blizu lastne frekvence videli oster vrh. To je **resonanca**. Karakteristika je najdlje ravna pri dušilnem razmerniku **med približno 0,6 in 0,7**.
- **Razmerje amplitud** sestavimo iz dveh delov. Prvi del: ena minus kvadrat razmerja frekvenc, vse skupaj na kvadrat. Drugi del: dvakratni dušilni razmernik, pomnožen z razmerjem frekvenc, vse na kvadrat. Dela seštejemo in korenimo. Razmerje amplitud je ena, deljeno s tem korenom.
- Računski primer: dušilni razmernik je 0,05, frekvenca vhoda pa je 0,3 lastne. Kvadrat od 0,3 je 0,09. Ena minus 0,09 je 0,91, na kvadrat 0,8281. Drugi del: 2 krat 0,05 krat 0,3 je 0,03, na kvadrat 0,0009. Vsota je 0,829, koren 0,9105. Ena, deljeno s tem, je 1,098. Amplitudni pogrešek je **plus 9,8 odstotka**. Pri dušilnem razmerniku 0,6 bi po istem postopku dobili le **plus 2,2 odstotka**.
- Točno pri lastni frekvenci je fazni zaostanek vedno **90 stopinj**, ne glede na dušenje. Razmerje amplitud je tam ena, deljeno z dvakratnim dušilnim razmernikom. Pri 0,05 je to kar **desetkratna** ojačitev.
- Pogosta zamenjava: **lomna** frekvenca pripada prvemu redu in izhaja iz časovne konstante. **Lastna** frekvenca pripada drugemu redu in izhaja iz togosti in mase.

## Kaj si zapomni

1. Dinamični pogrešek je izhod, preračunan v enote vhoda, minus trenutna merjena veličina.
2. Red nič nima zaostanka, prvi red ima časovno konstanto, drugi red ima lastno frekvenco in dušilni razmernik.
3. Časovna konstanta je akumulativnost, deljena s prepustnostjo. Majhno tipalo in dober prestop toplote pomenita hiter odziv.
4. Po eni časovni konstanti je opravljenih 63,2 odstotka skoka, po treh 95, po petih 99,3 odstotka.
5. Pri enakomernem naraščanju prvi red zaostaja za eno časovno konstanto.
6. Pri lomni frekvenci je razmerje amplitud 0,707, faza pa zaostaja za 45 stopinj.
7. Pri drugem redu dušilni razmernik ena loči nihanje od lezenja. Med približno 0,6 in 0,7 je frekvenčna karakteristika najdlje ravna.
