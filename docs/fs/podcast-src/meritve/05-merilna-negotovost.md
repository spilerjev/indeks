# Epizoda 5 — Merilna negotovost: koliko lahko verjamemo rezultatu

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Zakaj ena številka ni dovolj

- Predstavljaj si, da delavnica naroči os s premerom 25 milimetrov. Merilec sporoči: »Izmeril sem 25,00.« Je to dobro? Ne vemo, dokler ne pove še, koliko je v rezultat prepričan. **Merilna negotovost** pove, kako širok je pas okoli rezultata, v katerem pričakujemo pravo vrednost.
- Pot do negotovosti ima vedno enak vrstni red. Najprej zapišemo **model** merjenja, torej kako rezultat izračunamo iz vhodnih veličin, vključno s korekcijami. Nato poiščemo vse **vire negotovosti**.
- Vsakemu viru določimo **standardno negotovost** in **koeficient občutljivosti**. Iz prispevkov izračunamo **sestavljeno standardno negotovost**. Na koncu izberemo **faktor razširitve** in dobimo **razširjeno negotovost**.
- Rezultat zapišemo skupaj z negotovostjo, faktorjem razširitve in verjetnostjo pokritja.
- Vse prispevke zberemo v **proračunu negotovosti**. To je preglednica, v kateri ima vsak vir svojo vrstico: vrednost, porazdelitev, standardno negotovost, koeficient občutljivosti in prispevek. Podobna je družinskemu proračunu: takoj se vidi, kje gre največ.

## Od kod negotovost prihaja

- Iz **merilne opreme**: negotovost umerjanja iz certifikata, sistematični pogreški, ki jih nismo korigirali, časovno lezenje, ločljivost in odčitavanje.
- Iz **okolice in postopka**: vpliv temperature, dinamični vplivi in način namestitve merila.
- Iz **merjenca in podatkov**: merjena veličina ni popolnoma določena, ker je merjenec na primer nehomogen. Tudi konstante in podatki iz literature imajo svojo negotovost.
- Ponazoritev: ko tehtaš moko na kuhinjski tehtnici, je lahko vir negotovosti tehtnica sama, zadnja številka na zaslonu, neraven pult ali prepih.

## Metoda A: ponovimo in računamo

- **Metoda A** je statistična obdelava ponovljenih meritev. Najprej izračunamo **povprečje**. Nato **eksperimentalni standardni odmik**: vsakemu izmerku odštejemo povprečje, razliko kvadriramo, kvadrate seštejemo, vsoto delimo s številom ponovitev, zmanjšanim za ena, in korenimo.
- Ta odmik opiše raztros **posameznih** izmerkov. Ker kot rezultat podamo povprečje, nas zanima **standardni odmik povprečja**. Dobimo ga, če eksperimentalni standardni odmik delimo s korenom iz števila ponovitev. To je standardna negotovost tipa A.
- Računski primer: Neža petkrat odčita tlak v rezervoarju. Odčitki so 4,012, nato 4,018, 4,009, 4,015 in 4,016 bara. Povprečje je **4,014 bara**.
- Zaradi lažjega računanja preidemo na milibare, tisočinke bara. Odmiki od povprečja so minus 2, plus 4, minus 5, plus 1 in plus 2 milibara. Kvadrati so 4, 16, 25, 1 in 4. Vsota je 50.
- 50 delimo s 4, ker je ponovitev pet, in dobimo 12,5. Koren je 3,54 milibara. To je raztros posameznih odčitkov. Zdaj delimo še s korenom iz 5, ki je 2,236. Standardna negotovost povprečja je **1,58 milibara**, zaokroženo 0,0016 bara.
- Pogosta zamenjava: standardni odmik **izmerkov** ni isto kot standardni odmik **povprečja**. Drugi je manjši za koren iz števila ponovitev.

## Metoda B: uporabimo, kar že vemo

- Pri **metodi B** ne ponavljamo meritev, ampak uporabimo druge informacije: podatke proizvajalca, certifikat o umerjanju, razred točnosti, ločljivost, izkušnje ali literaturo.
- **Normalna porazdelitev**: certifikat navaja razširjeno negotovost in faktor razširitve. Standardna negotovost je razširjena negotovost, **deljena s faktorjem**. Če certifikat navaja 8 milibarov pri faktorju 2, je standardna negotovost 4 milibare.
- **Pravokotna porazdelitev**: poznamo le meji, vse vrednosti med njima pa so enako verjetne. Na sliki bi videli raven pravokotnik. Polovično širino intervala delimo s **korenom iz 3**. Tako obravnavamo ločljivost, razred točnosti, temperaturni vpliv in lezenje.
- **Trikotna porazdelitev**: poznamo meji, vrednosti blizu sredine pa so bolj verjetne. Na sliki bi videli streho z vrhom na sredini. Polovično širino delimo s **korenom iz 6**.
- Računski primer: zaslon merilnika tlaka kaže korake po 1 milibar. Prava vrednost je zato lahko do 0,5 milibara nad ali pod prikazano. 0,5 delimo s korenom iz 3, ki je 1,732. Standardna negotovost zaradi ločljivosti je približno **0,29 milibara**.
- Pogosta zamenjava: pri pravokotni porazdelitvi s korenom iz 3 delimo **polovično** širino intervala, ne cele.

## Sestavljena negotovost

- **Koeficient občutljivosti** pove, za koliko se spremeni rezultat, če se vhod malo spremeni. Matematično je to odvod modela po tem vhodu, torej naklon funkcije. **Prispevek** vira je absolutna vrednost tega koeficienta, pomnožena s standardno negotovostjo vhoda.
- Če so vhodi med seboj neodvisni, prispevke seštejemo **kvadratno**: vsakega kvadriramo, kvadrate seštejemo in korenimo. To je kot Pitagorov izrek: kateti 3 in 4 data hipotenuzo 5, ne 7.
- Računski primer: združimo tri prispevke pri tlaku, vse s koeficientom občutljivosti ena. Ponovitve prispevajo 1,58, certifikat 4 in ločljivost 0,29 milibara. Kvadrati so 2,5, nato 16 in 0,08. Vsota je 18,58, koren pa **4,31 milibara**. Certifikat močno prevlada, ločljivost pa se skoraj ne pozna.
- Kadar je rezultat zmnožek ali količnik potenc, je priročnejša **relativna** oblika. Relativno negotovost vsakega vhoda pomnožimo z njegovo potenco, nato zmnožke seštejemo kvadratno.
- Računski primer: gostota valja je 4 krat masa, deljeno s pi, kvadratom premera in višino. Masa je 245,0 grama z negotovostjo 0,1 grama. Premer je 25,00 milimetra z negotovostjo 0,01 milimetra. Višina je 64,0 milimetra z negotovostjo 0,05 milimetra.
- Najprej gostota: prostornina je 31,416 kubičnega centimetra. 245 deljeno z 31,416 je **7,799 grama na kubični centimeter**.
- Nato relativne negotovosti, izražene v desettisočinkah. Masa: 0,1 deljeno z 245 je 4,1 desettisočinke. Višina: 0,05 deljeno s 64 je 7,8 desettisočinke. Premer: 0,01 deljeno s 25 je 4 desettisočinke. Relativna negotovost premera je torej približno pol manjša od relativne negotovosti višine.
- Premer pa v formuli nastopa na kvadrat, zato njegovo relativno negotovost podvojimo: iz 4 dobimo 8 desettisočink. Prispevki so torej trije: masa 4,1, premer 8 in višina 7,8 desettisočinke.
- Kvadrati so 16,8, nato 64 in 60,8. Vsota je 141,6, koren 11,9 desettisočinke, kar je **0,119 odstotka**. To pomnožimo s 7,799 in dobimo sestavljeno standardno negotovost **0,0093 grama na kubični centimeter**.
- Kaj nam to pove? Prispevka premera in višine sta **skoraj enaka**: 8 proti 7,8 desettisočinke. Masa prispeva najmanj. Premer je izmerjen z manjšo negotovostjo kot višina, a zaradi druge potence v formuli se njegov prispevek podvoji in višino ravno dohiti. Noben prispevek ne prevlada, zato bi morali za boljši rezultat izboljšati meritvi premera in višine hkrati.
- Pogosta zamenjava: druga potenca ne pomeni, da premer prispeva daleč največ. Pomeni samo, da njegovo relativno negotovost podvojimo, preden jo primerjamo z drugimi.

## Razširjena negotovost

- **Razširjena negotovost** je faktor razširitve, pomnožen s sestavljeno standardno negotovostjo. S faktorjem razširimo pas, da z večjo verjetnostjo zajame pravo vrednost.
- Pri normalni porazdelitvi faktor **1** pokrije **68,27 odstotka**, faktor **2** pokrije **95,45** in faktor **3** pokrije **99,73 odstotka**.
- Nadaljujmo primer s tlakom: 2 krat 4,31 je 8,6 milibara. Rezultat povemo takole: tlak je 4,014 bara plus minus 0,0086 bara, pri faktorju razširitve 2 in verjetnosti pokritja približno 95 odstotkov.
- Kadar je ponovitev **malo** in prevladuje prispevek tipa A, uporabimo **Studentovo porazdelitev**. Število prostostnih stopenj je število ponovitev, zmanjšano za ena. Manj ko je ponovitev, večji je faktor.
- Za verjetnost 95,45 odstotka je faktor pri eni prostostni stopnji 13,97, pri dveh 4,53, pri štirih 2,87, pri devetih 2,32, pri devetnajstih 2,14. Pri neskončno mnogo se ustali pri 2,00.
- Računski primer: če bi pri tlaku upoštevali samo pet Nežinih ponovitev, bi imeli štiri prostostne stopnje. 2,87 krat 1,58 je približno **4,5 milibara**. S faktorjem 2 bi dobili le 3,2 milibara in negotovost podcenili.
- Če negotovost sestavimo iz več virov, efektivno število prostostnih stopenj ocenimo z enačbo **Welch-Satterthwaite**.
- Pogosta zamenjava: Studentov faktor, pomnožen s standardnim odmikom povprečja, je že **razširjena** negotovost. **Standardna** negotovost ima vedno faktor ena.

## Kaj si zapomni

1. Vrstni red je: model, viri, standardne negotovosti, koeficienti občutljivosti, sestavljena negotovost, razširjena negotovost, zapis rezultata.
2. Metoda A je statistika ponovitev. Negotovost povprečja je standardni odmik izmerkov, deljen s korenom iz števila ponovitev.
3. Metoda B uporablja druge informacije. Razširjeno negotovost iz certifikata delimo s faktorjem, polovično širino pravokotne porazdelitve s korenom iz 3, trikotne s korenom iz 6.
4. Neodvisne prispevke seštevamo kvadratno, zato največji prispevek hitro prevlada.
5. Pri zmnožkih potenc relativno negotovost vhoda pomnožimo z njegovo potenco.
6. Razširjena negotovost je faktor razširitve krat sestavljena. Faktor 2 pri normalni porazdelitvi pokrije 95,45 odstotka.
7. Pri malo ponovitvah vzamemo večji, Studentov faktor.
