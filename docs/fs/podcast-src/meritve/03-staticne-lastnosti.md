# Epizoda 3 — Statične lastnosti merilne opreme: kako brati podatke o merilu

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Merilna značilnica in merilni razpon

- **Statične lastnosti** opisujejo zvezo med izhodom in vhodom merila, ko se merjena veličina ne spreminja ali se spreminja počasi. Zanima nas torej umirjeno stanje: na tehtnico položimo utež, počakamo in odčitamo.
- Ugotovimo jih s **statičnim umerjanjem**. Generator ustvari stalno vrednost veličine, etalon z dovolj majhno negotovostjo da referenco, mi pa odčitamo izhod merila. To ponovimo v več točkah, najprej naraščajoče, nato padajoče.
- **Merilna značilnica** je zveza med izhodno in vhodno veličino. Podana je z enačbo, tabelo ali grafom. Na grafu je vhod na vodoravni osi, izhod na navpični.
- **Merilni razpon** je razlika med zgornjo in spodnjo mejo območja. Določimo ga posebej za vhod in posebej za izhod.
- Proizvajalec navede še **dopustno preobremenitev**, pri kateri merilo ostane nepoškodovano, in **porušno obremenitev**.
- Pogosta zamenjava: merilno območje in merilni razpon. Območje povemo z dvema mejama, na primer od 0,5 do 4,5 volta. Razpon je ena sama številka, tukaj 4 volte.

## Idealna premica in občutljivost

- **Idealna linearna značilnica** je premica skozi začetno in končno točko območja. Njen naklon je izhodni razpon, deljen z vhodnim razponom. Odsek pove, kakšen je izhod pri vhodu nič.
- Primer: merilnik sile meri od 0 do 5 kilonewtonov, njegov izhod pa gre od 0,5 do 4,5 volta. Izhodni razpon je 4 volte, vhodni 5 kilonewtonov. Naklon je 4 deljeno s 5, torej **0,8 volta na kilonewton**. Odsek je spodnja meja izhoda minus naklon krat spodnja meja vhoda. Ker se območje sile začne pri 0, je odsek kar 0,5 volta.
- Kolikšen je izhod pri sili 3,2 kilonewtona? Najprej 0,8 krat 3,2 je 2,56. Prištejemo 0,5 in dobimo **3,06 volta**.
- **Občutljivost** je sprememba izhoda, deljena s spremembo vhoda. Pri premici je povsod enaka in je kar naklon. Če je občutljivost velika, že majhna sprememba vhoda močno premakne izhod.
- Pri ukrivljeni značilnici se občutljivost spreminja vzdolž območja, zato jo v izbrani točki izračunamo z odvodom. Predstavljajmo si pot v hrib, ki je spodaj strma, višje pa položnejša. Občutljivost je strmina točno tam, kjer stojimo.
- Primer: izhod zaznavala sile v milivoltih je 2 krat sila minus 0,04 krat kvadrat sile, pri čemer je sila v kilonewtonih, območje pa od 0 do 10 kilonewtonov. Odvod je 2 minus 0,08 krat sila. Pri sili 5 kilonewtonov odštejemo 0,08 krat 5, torej 0,4. Občutljivost je **1,6 milivolta na kilonewton**.
- Če se sila okoli te točke spremeni za 0,1 kilonewtona, se izhod spremeni za približno 1,6 krat 0,1, kar je **0,16 milivolta**.
- Najmanjšo in največjo občutljivost iščemo na robovih območja ali tam, kjer je odvod občutljivosti enak nič.

## Mejni pogrešek in razred točnosti

- V dokumentaciji beseda točnost navadno pomeni **mejni pogrešek**: največje dopustno odstopanje od idealne značilnice. Zajema nelinearnost, histerezo in ponovljivost skupaj.
- **Razred točnosti** je mejni pogrešek v odstotkih merilnega razpona. Razred 1,6 torej pomeni 1,6 odstotka razpona.
- Primer: manometer razreda 1,6 meri od 0 do 25 barov. Mejni pogrešek je 0,016 krat 25, torej **0,4 bara**, in to v vsej skali.
- Pri odčitku 5 barov je 0,4 deljeno s 5 že **8 odstotkov** izmerka. Pri polnem odklonu 25 barov je istih 0,4 bara le **1,6 odstotka**. Zato merilo izberemo tako, da merimo v zgornjem delu skale.
- Pogosta zamenjava: razred točnosti ni odstotek trenutnega odčitka, ampak odstotek razpona. Podobno je, če kuhinjska in tovorna tehtnica obe zgrešita za en odstotek svojega razpona. Pri tovorni je to ogromno, če nanjo položimo vrečko moke.

## Nelinearnost, histereza in ponovljivost

- **Nelinearnost** je dejanski izhod minus idealni izhod. Za celotno merilo podamo največje odstopanje v odstotkih izhodnega razpona.
- **Histereza** je razlika izhoda pri isti vhodni vrednosti, ko do nje pridemo z zmanjševanjem ali s povečevanjem. Na grafu bi videli zanko: pot navzgor in pot navzdol se ne pokrivata.
- Vzroki histereze so v materialu, na primer elastična histereza, ali v konstrukciji, na primer trenje in zračnosti. Domača primerjava je volan z nekaj zračnosti: pri obračanju v drugo smer se kolesa ne odzovejo takoj.
- **Ponovljivost** opiše raztros izhoda, ko isto vrednost večkrat izmerimo v kratkem času in v enakih pogojih.
- Primer: tehtnica meri od 0 do 50 kilogramov, idealni izhod pa gre od 0 do 10 milivoltov. Pri 20 kilogramih je idealni izhod 20 deljeno s 50 krat 10, torej **4 milivolte**.
- Pri obremenjevanju izmerimo 3,96 milivolta. Nelinearnost v tej točki je 3,96 minus 4, torej **minus 0,04 milivolta**. Glede na razpon 10 milivoltov je to **minus 0,4 odstotka**.
- Pri razbremenjevanju izmerimo 4,05 milivolta. Histereza je 4,05 minus 3,96, torej **0,09 milivolta** ali **0,9 odstotka** izhodnega razpona.
- Pogosta zamenjava: nelinearnost primerja izhod z idealno premico, histereza pa pot navzdol s potjo navzgor. Pri histerezi idealne vrednosti sploh ne potrebujemo.

## Ločljivost in odčitavanje

- **Ločljivost** je najmanjša sprememba vhoda, ki še povzroči zaznavno spremembo izhoda.
- Pri analognem prikazu osnovno delitev skale delimo s številom navideznih razdelkov, na katere jo z očesom še zanesljivo razdelimo. Primer: črtice na skali so na 1 bar, oko pa razmik zanesljivo razdeli na pet delov. Ločljivost je 1 deljeno s 5, torej **0,2 bara**.
- Pri digitalnem prikazu je ločljivost najmanjši korak zadnje števke. Ta korak ni vedno ena.
- **Mejni pogrešek odčitavanja** je pol ločljivosti. Ker so vse vrednosti v tem intervalu enako verjetne, govorimo o pravokotni porazdelitvi. **Standardna negotovost odčitavanja** je mejni pogrešek, deljen s korenom iz 3.
- Primer: digitalni manometer kaže dve decimalki, zadnja števka pa skače po 2: 0,00, nato 0,02, nato 0,04 bara. Ločljivost je zato 0,02 in ne 0,01 bara. Mejni pogrešek odčitavanja je polovica, torej **0,01 bara**. To delimo s korenom iz 3, ki je približno 1,732, in dobimo približno **0,0058 bara**.
- Pogosta zamenjava: ločljivost in točnost. Veliko decimalk na zaslonu še ne pomeni majhnega pogreška.

## Lezenje in interval umerjanja

- **Lezenje** je sprememba značilnice. Povzročijo ga **vplivne veličine** zunaj referenčnih pogojev, na primer temperatura, vlaga ali napajanje, ali pa **čas**, torej staranje, obraba in umazanija.
- Podamo ga na primer v odstotkih merilnega razpona na stopinjo Celzija ali na leto.
- Kaže se na dva načina. Pri **premiku ničle** se vsa značilnica vzporedno premakne. Pri **spremembi občutljivosti** se spremeni njen naklon.
- Časovno lezenje ocenimo iz zaporednih umerjanj. Če je bilo merilo naravnano, vzamemo pogrešek **pred** sedanjim naravnavanjem in odštejemo pogrešek **po** prejšnjem naravnavanju.
- Primer: merilnik tlaka je imel po lanskem naravnavanju pogrešek plus 0,02 bara, letos pred naravnavanjem plus 0,13 bara. Lezenje v enem letu je 0,13 minus 0,02, torej **0,11 bara**.
- **Interval umerjanja** je čas med zaporednima umerjanjema. Določi ga uporabnik. Kratek interval pomeni več stroškov, dolg pa večje tveganje neustreznih rezultatov. Upoštevamo zahtevano negotovost, posledice napačnih meritev, način uporabe, priporočila proizvajalca in trende prejšnjih umerjanj.

## Kaj si zapomni

1. Merilna značilnica povezuje izhod z vhodom, razpon je zgornja meja minus spodnja.
2. Občutljivost je sprememba izhoda, deljena s spremembo vhoda. Pri premici je stalna, pri krivulji jo da odvod.
3. Razred točnosti je odstotek merilnega razpona, zato merimo v zgornjem delu skale.
4. Nelinearnost je odstopanje od idealne premice, histereza razlika med potjo navzdol in navzgor.
5. Mejni pogrešek odčitavanja je pol ločljivosti, standardna negotovost pa ta polovica, deljena s korenom iz 3.
6. Lezenje se kaže kot premik ničle ali sprememba občutljivosti.
7. Lezenje iz umerjanj je pogrešek pred sedanjim naravnavanjem minus pogrešek po prejšnjem.
8. Interval umerjanja določi uporabnik, ki tehta stroške in tveganje.
