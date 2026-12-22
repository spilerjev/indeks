# Epizoda 1 — Temeljni meroslovni pojmi: od pogreška do zaupanja vrednega rezultata

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Meroslovje in merjenje

- **Meroslovje** ali metrologija je veda o merjenju in njegovi uporabi. Obsega teorijo in prakso, ne glede na področje uporabe in raven točnosti.
- **Znanstveno meroslovje** razvija sistem enot, vzdržuje etalone in išče nove merilne metode. **Industrijsko meroslovje** skrbi za umerjanje opreme v proizvodnji, za kakovost in sledljivost ter za usposobljenost izvajalcev. **Zakonsko meroslovje** predpisuje zahteve za merila, kjer gre za javni interes: zdravje, varnost, okolje in pošteno trgovino.
- **Zakonska merila** srečujemo vsak dan: vodomer v kleti, tehtnica na tržnici, merilnik na bencinski črpalki, taksimeter in radar za hitrost. Kupec ne more sam preveriti, ali je na tržnici res dobil kilogram jabolk, zato mora tehtnica izpolnjevati predpisane zahteve.
- **Merjenje** je eksperimentalni postopek, s katerim veličini pripišemo eno ali več vrednosti. **Merjenec** je predmet ali pojav, ki ga merimo, **merjena veličina** pa je njegova lastnost, ki nas zanima. Pri tehtanju jabolka je merjenec jabolko, merjena veličina pa njegova masa.

## Kaj vpliva na rezultat

- Na rezultat vpliva pet stvari: **merilna oprema**, **merilec**, **merjenec**, **okolica** in **merilna metoda**.
- Predstavljajmo si grelnik vode, v katerega vstavimo tipalo temperature. Tipalo samo odvaja nekaj toplote, torej merilo zmoti merjenca. Voda je v grelniku plastena, zgoraj toplejša kot spodaj, zato je pomembno mesto vgradnje. Vpliva tudi temperatura ohišja, na koncu pa še način, kako odčitamo prikaz.
- Nauk primera: številka na prikazu ni kar lastnost vode. Je rezultat celotnega postopka.

## Pogrešek, korekcija in zmota

- **Merilni pogrešek** je izmerjena vrednost minus referenčna vrednost. Če je pogrešek pozitiven, merilo kaže preveč.
- **Merilna korekcija** je vrednost, ki jo izmerku prištejemo, da odpravimo ocenjeni sistematični pogrešek. Zato ima nasprotni predznak kot pogrešek.
- Primer s tehtnico: v certifikatu piše, da je pri obremenitvi 2 kilograma korekcija minus 1,5 grama. Tehtnica pokaže 2.004,1 grama. Korekcijo prištejemo: 2.004,1 minus 1,5 je **2.002,6 grama**. Sistematični pogrešek v tej točki je torej **plus 1,5 grama**, tehtnica kaže preveč.
- **Sistematični pogrešek** pri ponavljanju ostaja enak ali se spreminja predvidljivo. Ocenimo ga kot razliko med povprečjem izmerkov in referenčno vrednostjo. Podoben je uri, ki vedno prehiteva za pet minut: ko to vemo, ga lahko upoštevamo.
- **Naključni pogrešek** se pri ponavljanju nepredvidljivo spreminja. Ne moremo ga korigirati, njegov vpliv pa zmanjšamo s povprečenjem več ponovitev.
- **Zmota** ali groba napaka je posledica neobvladanega vpliva. Primeri so poševno odčitan kazalec, zamenjane enote ali napačno priključen kanal. Zmote ne vključimo v negotovost. Odkrijemo jo in meritev ponovimo.
- Pogosta zamenjava: pogrešek in korekcija. Imata enako velikost, a nasproten predznak. Pogrešek pove, koliko merilo zgreši, korekcija pa, koliko moramo prišteti.

## Točnost, pravilnost in natančnost

- **Pravilnost** pove, kako blizu referenčni vrednosti je povprečje mnogih ponovitev. Povezana je s sistematičnimi pogreški.
- **Natančnost** pove, kako blizu so si izmerki med seboj. Povezana je z naključnimi pogreški, torej z raztrosom.
- **Točnost** pove, kako blizu je posamezni izmerek pravi vrednosti, zato zajema oboje. To je opisni pojem in ga ne zapišemo s številom. Številčno podamo negotovost ali mejni pogrešek.
- Predstavljajmo si tarčo. Če so vsi zadetki tesno skupaj, a daleč od središča, je strelec natančen, ni pa pravilen. Če so zadetki raztreseni okoli središča, je v povprečju pravilen, ni pa natančen.
- **Ponovljivost** preverjamo v enakih pogojih in v kratkem času: isti merilec, ista oprema, isti kraj. Pri **obnovljivosti** pogoje spremenimo, na primer merilca, laboratorij ali opremo.
- Pogosta zamenjava: v vsakdanjem govoru sta točno in natančno skoraj isto. V meroslovju nista. Merilo je lahko zelo natančno in vztrajno kaže narobe.

## Merilna negotovost in zapis rezultata

- Prave vrednosti nikoli ne poznamo povsem, le ocenjujemo jo. **Merilna negotovost** je nenegativen parameter, ki opiše razpršenost vrednosti, ki jih merjeni veličini upravičeno pripišemo.
- Rezultat zapišemo kot izmerek plus minus razširjena negotovost. **Razširjena negotovost** je sestavljena standardna negotovost, pomnožena s **faktorjem razširitve**. Pri normalni porazdelitvi faktor 2 da interval s približno 95-odstotno verjetnostjo pokritja.
- Pravilo zaokroževanja ima dva koraka. Najprej negotovost zaokrožimo na **dve značilni mesti**. Nato izmerek zaokrožimo na **isto decimalno mesto**.
- Primer iz delavnice: izračunani premer čepa je 12,48637 milimetra, sestavljena standardna negotovost pa 0,0117 milimetra. Pomnožimo jo z 2 in dobimo 0,0234, zaokroženo 0,023 milimetra. Izmerek zato zaokrožimo na tri decimalke. Rezultat je **12,486 plus minus 0,023 milimetra** pri faktorju razširitve 2.
- Zakaj ne zapišemo vseh decimalk? Ker bi obljubljale znanje, ki ga nimamo. Če je negotova že druga decimalka, peta ne pove ničesar uporabnega.

## Sledljivost, umerjanje in enote

- **Meroslovna sledljivost** pomeni, da rezultat navežemo na referenco prek neprekinjene in dokumentirane verige umerjanj. Spominja na rodovnik: vsako merilo ve, po kom se je zgledovalo.
- Predstavljajmo si piramido. Na vrhu so definicija enote in mednarodni etaloni, pod njimi državni etaloni, nato referenčni etaloni akreditiranih laboratorijev, delovni etaloni v podjetju in čisto spodaj delovna merila v proizvodnji. Vsak člen doda svojo negotovost, zato ta proti dnu **narašča**.
- **Umerjanje** ali kalibracija najprej ugotovi zvezo med vrednostmi etalonov in kazanji merila, oboje z negotovostjo. Nato to zvezo uporabimo, da iz kazanja določimo rezultat. Pri primerjalnem umerjanju isto veličino, na primer tlak, hkrati izmerita etalon in umerjano merilo. Etalon mora imeti bistveno manjšo negotovost.
- Pogosta zamenjava: umerjanje in **naravnavanje**. Umerjanje ugotovi, kako merilo kaže. Naravnavanje ali justiranje je poseg v merilo, s katerim pogrešek zmanjšamo. Kdor uro samo primerja s točnim časom, jo umerja. Kdor premakne kazalce, jo naravnava. Če stranka naroči tudi naravnavanje, laboratorij poda rezultate umerjanja pred njim in po njem.
- Skupni dogovor o enotah ima dolgo zgodovino. **Metrska konvencija** iz leta 1875 je ustanovila mednarodne meroslovne organizacije. **Mednarodni sistem enot** ali SI je bil sprejet leta 1960. Od 20. maja 2019 osnovne enote določa **sedem definicijskih konstant** z natančno določenimi vrednostmi.
- Sekundo določa frekvenca prehoda v atomu cezija 133, meter hitrost svetlobe v vakuumu, ki je natanko 299.792.458 metrov na sekundo, kilogram Planckova konstanta in amper osnovni naboj. Kelvin določa Boltzmannova konstanta, mol Avogadrova konstanta, kandelo pa svetlobna učinkovitost sevanja z določeno frekvenco.
- Iz osnovnih enot sestavimo izpeljane. Newton je kilogram krat meter na sekundo na kvadrat. Iz njega dobimo paskal, ki je newton na kvadratni meter, in džul, ki je newton krat meter. Vat je džul na sekundo. Tako se vsaka izpeljana enota na koncu vrne k osnovnim, te pa k definicijskim konstantam.

## Kaj si zapomni

1. Na rezultat vplivajo oprema, merilec, merjenec, okolica in metoda.
2. Pogrešek je izmerjena minus referenčna vrednost, korekcija ima nasprotni predznak in jo izmerku prištejemo.
3. Sistematični pogrešek lahko korigiramo, vpliv naključnega zmanjšamo s povprečenjem, pri zmoti meritev ponovimo.
4. Pravilnost govori o povprečju, natančnost o raztrosu, točnost zajema oboje in je opisna.
5. Negotovost zaokrožimo na dve značilni mesti, izmerek pa na isto decimalno mesto.
6. Sledljivost je neprekinjena veriga umerjanj, v kateri negotovost proti delovnemu merilu narašča.
7. Umerjanje ugotovi, kako merilo kaže, naravnavanje pa vanj poseže.
8. Osnovne enote SI od leta 2019 določa sedem konstant.
