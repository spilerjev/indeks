# Epizoda 2 — Merilni sistem in signali: pot od zaznavala do številke

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Merilni sistem in merilna veriga

- **Merilni sistem** je sklop enega ali več merilnih instrumentov in pomožnih naprav, na primer napajanja in kablov. Skupaj določijo vrednost merjene veličine.
- **Merilna veriga** je zaporedje elementov, skozi katere potuje signal od merjene veličine do prikazane vrednosti. Podobna je štafeti: vsak tekač prevzame palico in jo preda naprej. Če jo eden izpusti, naslednji tega ne more popraviti.
- Tipična električna veriga ima šest členov. Prvi je **merilno zaznavalo**, na katerega veličina neposredno deluje. Drugi je **merilni pretvornik** s prilagoditvijo signala. Sledijo **ojačevalnik**, **filter**, **analogno-digitalni pretvornik** in nazadnje **digitalna obdelava** s prikazom in shranjevanjem.
- Primer: v preizkuševališču merijo tlak v hidravličnem valju. Tlak deluje na membrano z uporovnimi lističi. Signal gre skozi mostič, ojačevalnik in nizkoprepustni filter do kartice, ki ga spremeni v števila. Program iz tlaka izračuna še silo valja.

## Zaznavala in vrste signalov

- Zaznavalo deluje na podlagi **merilnega učinka**, torej fizikalnega pojava. Primeri so termoelektrični, uporovni, piezoelektrični, induktivni in kapacitivni učinek, pa tudi temperaturni raztezek in elastična deformacija.
- **Aktivno zaznavalo** dobi energijo signala iz merjenca in ne potrebuje zunanjega napajanja. Primera sta termopar in piezoelektrično zaznavalo.
- **Pasivno zaznavalo** potrebuje zunanje napajanje, ki mu rečemo tudi vzbujanje. Primera sta uporovni merilni listič in kapacitivno zaznavalo.
- Pogosta zamenjava: ime aktivno zveni, kot da mora biti zaznavalo priključeno na napajanje. Velja ravno obratno. Pomagamo si s kolesom: dinamo daje elektriko sam, ko se kolo vrti, svetilka na baterije pa brez baterije ne sveti. Aktivno zaznavalo je kakor dinamo.
- **Merilni signal** nosi informacijo o merjeni veličini. Lahko je električen, na primer napetost, tok ali naboj, ali neelektričen, na primer pomik kazalca.
- **Analogni signal** je zvezen po času in po vrednosti. **Digitalni signal** je diskreten po obojem: imamo posamezne vzorce in končno število nivojev. Analogni signal je kakor klančina, digitalni kakor stopnice.
- V industriji je za prenos na daljavo pogost **tokovni signal od 4 do 20 miliamperov**. Tok ni odvisen od upornosti vodnikov. Tok 4 miliampere pomeni začetek merilnega območja, čemur rečemo **živa ničla**. Če tok pade na 0, vemo, da je zanka prekinjena. Tako ne zamenjamo praznega rezervoarja s pretrganim kablom.

## Periodični signal, spekter in efektivna vrednost

- **Periodični signal** se ponavlja s stalno periodo. **Frekvenca** je ena deljeno s periodo, merimo jo v hertzih. **Krožna frekvenca**, označena s črko omega, je dva pi krat frekvenca.
- Sinusni signal opišejo štirje podatki: **povprečna vrednost**, okoli katere niha, **amplituda**, **frekvenca** in **začetna faza**.
- **Amplitudni frekvenčni spekter** pokaže, katere frekvence so v signalu in s kakšnimi amplitudami. Na vodoravni osi je frekvenca, nad njo pa stojijo črte. Čisti sinus ima eno samo črto. Pravokotni signal ima črto pri osnovni frekvenci in še črte pri njenih lihih mnogokratnikih, torej pri trikratniku, petkratniku in tako naprej.
- Spekter je podoben notnemu zapisu akorda: uho sliši en zvok, zapis pa pokaže posamezne tone.
- **Efektivna vrednost** je povezana z močjo signala. Signal kvadriramo, kvadrat povprečimo čez eno periodo in rezultat korenimo. Pri sinusu brez odmika je efektivna vrednost amplituda, deljena s korenom iz 2.

## Šum, ojačevalnik in filter

- **Šum** je nekoristen del signala. Nastane lahko že v zaznavalu, na poti do merilnika ali v pretvorniku. Med vrstami so toplotni šum, triboelektrični šum zaradi trenja v kablu, elektromagnetni šum, na primer iz omrežja s 50 hertzi, in kvantizacijski šum.
- **Razmerje med signalom in šumom** je moč koristnega signala, deljena z močjo šuma. Moč je sorazmerna s kvadratom efektivne vrednosti, zato razmerje efektivnih vrednosti kvadriramo.
- Primer: koristni signal ima efektivno vrednost 2 volta, šum 5 milivoltov, torej 0,005 volta. Najprej delimo: 2 deljeno z 0,005 je 400. Razmerje moči je 400 na kvadrat, torej **160.000**. V decibelih vzamemo dvajsetkratnik desetiškega logaritma števila 400 in dobimo približno **52,0 decibela**.
- Pogosta zamenjava: faktor 10 in faktor 20 pred logaritmom. Pri razmerju moči uporabimo 10, pri razmerju efektivnih vrednosti 20. Oba računa dasta isti rezultat.
- **Ojačevalnik** poveča amplitudo signala pred prenosom ali pretvorbo. **Ojačanje** je izhodna napetost, deljena z vhodno.
- **Filter** izloča neželene frekvence, koristne pa prepušča čim manj spremenjene. Poznamo **nizkoprepustni** in **visokoprepustni** filter, **pasovno prepustni** filter in **pasovno zaporo**. Filter ni nujno elektronski: pri manometru nihanje duši že ozka kapilara, v računalniku pa filtrira algoritem.
- Idealni filter bi frekvence ločil z ostrim rezom. Realni ima postopen prehod in tudi koristni del malo spremeni po amplitudi in fazi. **Lomna** ali **mejna frekvenca** je tista, pri kateri razmerje amplitud pade na približno 0,707, kar je minus 3 decibele.

## Analogno-digitalna pretvorba

- Pretvornik naredi dva koraka. **Vzorčenje** odčita signal v enakomernih časovnih presledkih. **Kvantizacija** vsak vzorec zaokroži na enega izmed končno mnogo nivojev.
- Predstavljajmo si, da temperaturo zapisujemo vsako uro in le v celih stopinjah. Vsaka ura je vzorčenje, zaokrožitev na celo stopinjo je kvantizacija.
- Število nivojev je 2 na potenco števila bitov. **Amplitudna ločljivost** je merilni razpon, deljen s številom nivojev. Največji kvantizacijski pogrešek je pol ločljivosti.
- Primer: pretvornik meri od minus 10 do plus 10 voltov in ima 16 bitov. Merilni razpon je 20 voltov. Nivojev je 2 na šestnajsto, torej 65.536. Ker je 20 deljeno s 65.536 približno 0,000305 volta, je ločljivost približno **0,305 milivolta**. Največji kvantizacijski pogrešek je pol tega, približno **0,15 milivolta**.
- Pogosta zamenjava: merilni razpon tu ni 10, ampak 20 voltov, ker štejemo od spodnje do zgornje meje.

## Kako hitro vzorčiti

- Pogoj za vzorčenje brez izgube je, da je frekvenca vzorčenja **več kot dvakrat** višja od frekvence signala. Polovici frekvence vzorčenja rečemo **Nyquistova frekvenca**.
- V praksi izberemo vsaj petkrat do desetkrat višjo frekvenco vzorčenja, da dobro opišemo tudi obliko signala.
- Če je v signalu frekvenca nad Nyquistovo, pride do **podvzorčenja**. V digitalnem zapisu se pokaže navidezna, nižja frekvenca. Podobno je v filmu, kjer se zdi, da se kolo voza vrti počasi ali celo nazaj, čeprav drvi naprej.
- Navidezno frekvenco izračunamo v treh korakih. Frekvenco signala delimo s frekvenco vzorčenja in rezultat zaokrožimo na **najbližje** celo število. S tem številom pomnožimo frekvenco vzorčenja. Nazadnje vzamemo absolutno razliko med zmnožkom in frekvenco signala.
- Primer: signal ima 130 hertzov, vzorčimo pa s 100 hertzi. Razmerje je 1,3, najbližje celo število je 1. Zmnožek je 100, razlika do 130 pa **30 hertzov**. Na zaslonu torej vidimo počasno nihanje, ki ga v resnici ni.
- Navidezna frekvenca je vedno med 0 in polovico frekvence vzorčenja. Pri 100 hertzih je to med 0 in 50 hertzi, in 30 je res vmes.
- Zato **pred** pretvornik vgradimo analogni nizkoprepustni filter. Po pretvorbi navideznih 30 hertzov ne ločimo več od pravih.
- Po pretvorbi sledi **digitalna obdelava**: filtriranje, računanje povprečja in efektivne vrednosti ter frekvenčna analiza.

## Kaj si zapomni

1. Veriga: zaznavalo, pretvornik, ojačevalnik, filter, analogno-digitalni pretvornik, digitalna obdelava.
2. Aktivno zaznavalo ne potrebuje zunanjega napajanja, pasivno ga potrebuje.
3. Pri signalu od 4 do 20 miliamperov tok 0 razkrije prekinjeno zanko.
4. Efektivna vrednost sinusa brez odmika je amplituda, deljena s korenom iz 2.
5. Pri lomni frekvenci razmerje amplitud pade na 0,707, to je minus 3 decibele.
6. Ločljivost pretvornika je merilni razpon, deljen z 2 na potenco števila bitov.
7. Vzorčimo več kot dvakrat hitreje od frekvence signala, v praksi petkrat do desetkrat.
8. Filter proti podvzorčenju mora biti analogen in vgrajen pred pretvornikom.
