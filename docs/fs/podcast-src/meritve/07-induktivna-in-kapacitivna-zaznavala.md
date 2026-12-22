# Epizoda 7 — Induktivna in kapacitivna merilna zaznavala

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Tuljava, jedro in zračna reža

- Številna zaznavala pomika merijo brez dotika. **Induktivna** izkoriščajo magnetno polje tuljave, **kapacitivna** pa električno polje med dvema ploščama. V obeh primerih pomik spremeni lastnost električnega elementa, elektronika pa to spremembo prevede v napetost ali frekvenco.
- **Induktivnost tuljave je kvadrat števila ovojev, deljen z magnetno upornostjo jedra.** Magnetna upornost pove, kako težko gre magnetni pretok skozi snov, podobno kot električna upornost pove, kako težko teče tok.
- **Magnetna upornost** je večja pri daljši poti in manjša pri večjem prerezu ter pri večji permeabilnosti snovi. Permeabilnost pove, kako dobro snov prevaja magnetni pretok. Zrak ima relativno permeabilnost približno 1, železo pa nekaj tisoč.
- Predstavljajte si široko avtocesto, ki jo prekine kratek odsek blatnega kolovoza. Železno jedro je avtocesta, **zračna reža** pa kolovoz: čeprav je kratka, prispeva velik delež celotne upornosti. Zato že majhna sprememba reže opazno spremeni induktivnost, in prav to izkoriščamo pri merjenju.

## Zaznavalo z zračno režo

- Merjeni pomik spreminja **širino zračne reže**. Ko se reža poveča, se magnetna upornost poveča in induktivnost pade.
- Zvezo povemo takole: **induktivnost je začetna induktivnost, deljena z vsoto ena plus konstanta zaznavala krat širina reže**. Konstanto označimo z grško črko alfa in ima enoto »na milimeter«.
- Če bi narisali značilnico, bi pri majhni reži strmo padala, nato bi se vse bolj izravnavala. Zaznavalo je torej **nelinearno**: najbolj občutljivo je pri majhni reži, z večanjem reže pa občutljivost hitro pada.
- Primer: začetna induktivnost je 50 milihenryjev, konstanta alfa pa 2 na milimeter. Pri reži 0,5 milimetra je imenovalec 1 plus 2 krat 0,5, torej 2. Induktivnost je 50 deljeno z 2, to je **25 milihenryjev**. Pri reži 1,5 milimetra je imenovalec 1 plus 3, torej 4, induktivnost pa **12,5 milihenryja**.
- Kaj pa občutljivost? Ta pada s kvadratom istega imenovalca. Imenovalec se je z 2 povečal na 4, torej dvakrat, zato je občutljivost pri večji reži **štirikrat manjša**. Isti premik za stotinko milimetra da pri večji reži štirikrat šibkejši odziv.
- Takšno zaznavalo je primerno za majhne pomike, od nekaj desetink milimetra do nekaj deset milimetrov.
- **Diferencialna izvedba** ima dve tuljavi. Isti pomik eno režo poveča, drugo pa zmanjša, zato se ena induktivnost zmanjša, druga poveča. Opazujemo razliko. Tako izboljšamo linearnost in občutljivost.
- Induktivnost lahko merimo z mostičem ali z **oscilatorjem**. Pri oscilatorju tuljavo in kondenzator povežemo v nihajni krog. Njegova lastna krožna frekvenca, omega, je ena, deljena s korenom iz zmnožka induktivnosti in kapacitivnosti. Ko se reža poveča, induktivnost pade in frekvenca naraste. Pomik tako preberemo kot spremembo frekvence, kot bi poslušali spremembo višine tona.

## Induktivno stikalo in diferencialni transformator

- **Induktivno stikalo**, imenovano tudi zaznavalo bližine, ne meri, koliko je predmet oddaljen, ampak samo pove, ali je blizu. Visokofrekvenčni oscilator pred čelom zaznavala ustvari izmenično magnetno polje. Ko se približa kovinski predmet, v njem nastanejo **vrtinčni tokovi**, ki jemljejo energijo. Oscilator se zaduši in elektronika preklopi izhod.
- Induktivno stikalo zaznava **samo električno prevodne predmete**. Deluje brez dotika, je robustno in hitro. Uporablja se za štetje izdelkov, kot končno stikalo in za zaznavanje zobnikov. Lastni primer: na tekočem traku prešteje kovinske pokrove, kartonske škatle pa ne opazi.
- **LVDT** ali **diferencialni transformator** je zaznavalo pomika s tremi tuljavami in premičnim feromagnetnim jedrom. Primarno tuljavo napajamo z izmenično napetostjo. Dve sekundarni tuljavi sta povezani tako, da njuni napetosti delujeta druga proti drugi, čemur pravimo **protitaktna vezava**. Merimo njuno razliko.
- Ko je jedro na sredini, sta sekundarni napetosti enaki, zato je izhod **nič**. Predstavljajte si gugalnico v ravnotežju. Ko se jedro premakne na eno stran, ena napetost prevlada in amplituda izhoda narašča **linearno** s pomikom.
- Sama amplituda pove, kako daleč je jedro od sredine, ne pove pa, na kateri strani je. **Smer pove faza.** Zato elektronika vključuje fazno občutljivi demodulator in za njim nizkoprepustni filter. Skupaj dasta enosmerni signal s predznakom.
- Primerjava: LVDT meri do približno 1.000 milimetrov in ima zelo dobro linearnost, z odstopanjem pod 0,5 % merilnega razpona. Zaznavalo z režo meri do nekaj deset milimetrov, odstopanje od linearnosti pa je od 1 do 10 % merilnega razpona.

## Indukcijska zaznavala merijo hitrost

- **Indukcijsko** ali elektrodinamično zaznavalo deluje kot majhen generator. Ko se vodnik giblje v magnetnem polju, se v njem inducira napetost. **Napetost je gostota magnetnega polja krat dolžina vodnika krat hitrost.**
- Lastni primer: gostota polja je 0,5 tesle, dolžina vodnika 0,1 metra, hitrost pa 2 metra na sekundo. Najprej 0,5 krat 0,1, to je 0,05. Nato krat 2, to je 0,1. Inducirana napetost je **0,1 volta** ali 100 milivoltov. Če hitrost podvojimo, se podvoji tudi napetost.
- Zaznavalo je **aktivno**, saj napetost ustvari samo. Meri **hitrost**, ne lege. Ko vodnik miruje, napetosti ni, ne glede na to, kje stoji. Tak je na primer seizmični merilnik hitrosti nihanja.
- **Hitrost vrtenja** merimo s tahogeneratorjem ali z zobatim kolesom, ki se vrti pred tuljavo z magnetom. Vsak zob sproži električni impulz. Frekvenca impulzov je sorazmerna vrtilni hitrosti: dvakrat hitrejše kolo da dvakrat več impulzov na sekundo.
- **Pogosta zamenjava**: imeni **induktivno** in **indukcijsko** zvenita skoraj enako. Induktivno zaznavalo spreminja induktivnost ali sklop med tuljavami, meri pomik ali bližino in potrebuje napajanje. Indukcijsko zaznavalo samo ustvari napetost in meri hitrost.

## Kapacitivna zaznavala

- **Ploščni kondenzator** sta dve vzporedni prevodni ploščici z izolatorjem med njima. Izolator imenujemo **dielektrik**. **Kapacitivnost je dielektričnost, pomnožena s prekrivno površino in deljena z razdaljo med ploščicama.** Večji ploščici pomenita več, večja razdalja pa manj kapacitivnosti.
- Merjena veličina lahko spreminja tri stvari. Prva je **razdalja**. Zveza je nelinearna, a pri majhnih razdaljah zelo občutljiva. Primer je merilnik tlaka, pri katerem tlak upogne membrano in jo približa nasprotni ploščici.
- Druga je **prekrivna površina**. Ploščici drsita ena mimo druge kot dve karti v kupčku. Zveza je **linearna**, zato je primerna za merjenje pomika ali zasuka.
- Tretja je **dielektrik**. Zrak ima relativno dielektričnost približno 1, natančneje 1,0006, voda pa okoli 80. Zato lahko merimo nivo tekočine ali vlažnost. Ko voda v posodi med ploščama izpodrine zrak, se kapacitivnost močno poveča.
- Primer: kvadratni ploščici s stranico 20 milimetrov sta v zraku na razdalji 0,10 milimetra. Površina je 20 krat 20, torej 400 kvadratnih milimetrov ali 0,0004 kvadratnega metra. Dielektričnost praznega prostora je 8,854 pikofarada na meter. Pomnožimo jo z 1,0006 in s površino ter delimo z razdaljo 0,0001 metra. Kapacitivnost je približno **35,4 pikofarada**. Pikofarad je bilijoninka farada.
- Razdaljo zmanjšamo na 0,08 milimetra, torej za petino. Kapacitivnost se poveča v razmerju 0,10 proti 0,08, to je za faktor 1,25, na približno **44,3 pikofarada**. Razdalja se je zmanjšala za 20 %, kapacitivnost pa povečala za 25 %, kar lepo pokaže nelinearnost.

## Motnje in izbira zaznavala

- Kapacitivnosti so majhne, reda pikofaradov, zato so **moteče kapacitivnosti** kablov in okolice zelo pomembne. Merjenje je podobno poslušanju šepeta v hrupni sobi: signal je šibek, okolica pa ga zlahka preglasi.
- Pomagajo trije ukrepi: **oklopljeni kabli**, **zaščitna elektroda** okoli merilne in **elektronika tik ob zaznavalu**, da je kabel čim krajši.
- **Pogosta zamenjava**: induktivno stikalo zaznava le prevodne predmete, **kapacitivno zaznavalo bližine** pa tudi nekovinske. Kapacitivno na primer opazi plastično posodo ali karton.
- Lastni primer izbire: v izmišljeni polnilnici štejejo kovinske pokrove z induktivnim stikalom, nivo v posodi merijo kapacitivno, dolg pomik podajalne mize z LVDT, vrtilno hitrost gredi pa z zobatim kolesom in tuljavo z magnetom. Vsaka naloga ima svoje zaznavalo.

## Kaj si zapomni

1. Induktivnost je kvadrat števila ovojev, deljen z magnetno upornostjo. Zračna reža prispeva velik delež te upornosti.
2. Zaznavalo z režo je nelinearno in najbolj občutljivo pri majhni reži. Diferencialna izvedba izboljša linearnost in občutljivost.
3. Pri LVDT amplituda pove velikost pomika, faza pa smer. V sredinskem položaju je izhod nič.
4. Induktivno stikalo zaznava samo prevodne predmete, ker v njih nastanejo vrtinčni tokovi. Kapacitivno zazna tudi nekovinske.
5. Indukcijsko zaznavalo je aktivno in meri hitrost: napetost je gostota polja krat dolžina vodnika krat hitrost.
6. Kapacitivnost spreminjamo z razdaljo, prekrivno površino ali dielektrikom. Z razdaljo je zveza nelinearna, s površino linearna.
7. Kapacitivnosti so majhne, zato potrebujemo oklopljene kable, zaščitno elektrodo in elektroniko blizu zaznavala.
