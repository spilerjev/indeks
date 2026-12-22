# Epizoda 6 — Piezoelektrična in uporovna merilna zaznavala

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Piezoelektrični učinek in materiali

- Prva skupina zaznaval ob obremenitvi sama odda električni naboj, druga ob obremenitvi ali segrevanju spremeni električno upornost. To je glavna razlika med **piezoelektričnimi** in **uporovnimi** zaznavali.
- **Neposredni piezoelektrični učinek**: ko material mehansko obremenimo, se na njegovih površinah loči naboj. Domač primer je vžigalnik: s prstom sprožimo udarec na kristal in preskoči iskra. Isti učinek uporabljajo zaznavala sile, tlaka in pospeška.
- **Obratni piezoelektrični učinek**: električna napetost povzroči deformacijo. Uporabljajo ga natančni pozicionirniki, izvori ultrazvoka in brenčači.
- **Pogosta zamenjava**: pri neposrednem učinku gre pot od sile k naboju, zato merimo. Pri obratnem gre od napetosti k deformaciji, zato premikamo ali oddajamo zvok.
- Učinek je linearen in povračljiv. **Naboj je piezoelektrični koeficient, pomnožen s silo.** Pri kremenu je koeficient za vzdolžni učinek približno 2,3 pikokulona na newton. En pikokulon je bilijoninka kulona, torej izredno malo naboja.
- **Kremen** je monokristal, naraven ali gojen. Ima majhno občutljivost, zelo dobro stabilnost in majhno temperaturno odvisnost, zato je primeren za merilnike sile in tlaka visoke točnosti.
- **Piezokeramika** je sintran polikristal, ki ga je treba najprej polarizirati. Je približno stokrat občutljivejša od kremena, vendar se stara, nad Curiejevo temperaturo pa polarizacijo izgubi. Najdemo jo v pospeškomerih, aktuatorjih in ultrazvočnih napravah.

## Kako je zaznavalo zgrajeno in kako meri pospešek

- Pri **vzdolžnem učinku** naboj nastaja na ploskvah, na katere pritiska sila. Če več ploščic zložimo v paket in jih električno vežemo vzporedno, se naboji seštejejo.
- Primer: paket štirih kremenovih ploščic obremenimo s silo 500 newtonov, koeficient vsake je 2,3 pikokulona na newton. Ena ploščica da 2,3 krat 500, torej 1.150 pikokulonov. Štiri dajo skupaj **4.600 pikokulonov**.
- Pri **prečnem učinku** naboj nastaja na ploskvah, ki so vzporedne s silo. Občutljivost je odvisna od razmerja dimenzij ploščice, zato jo lahko povečamo že z obliko.
- Pri **strižnem učinku** je element obremenjen strižno. Izvedba je pogosta v pospeškomerih, ker je manj občutljiva na temperaturo in na deformacijo podlage.
- **Pospeškomer** ima v ohišju maso, ki pritiska na piezoelement. Ko se ohišje sunkovito premakne, masa zaradi vztrajnosti pritisne na element, kot vas ob pospeševanju avtomobila potisne v sedež. Sila je masa krat pospešek, zato je **občutljivost pospeškomera masa, pomnožena z občutljivostjo elementa na silo**.
- Tu se pojavi kompromis: **večja masa pomeni večjo občutljivost, a nižjo lastno frekvenco**. Lastna frekvenca je koren iz razmerja med togostjo in maso, deljen z dvakratnikom števila pi.
- Pospeškomer je zelo malo dušen sistem drugega reda, zato v bližini resonance močno pretirava. Uporabljamo ga precej pod njo: za 1 % amplitudnega pogreška do 0,10 lastne frekvence, za 5 % do 0,22, za 3 decibele pa do 0,54 lastne frekvence.
- Lastni primer: pospeškomer ima lastno frekvenco 30 kilohertzov. Z 1 % pogreška meri do **3 kilohertze**, s 5 % do **6,6 kilohertza**, s 3 decibeli pa do **16,2 kilohertza**.
- Tudi **namestitev** šteje. Privijačen pospeškomer ohrani visoko resonanco, magnetni podstavek in lepilni vosek jo znižata, ročna sonda pa najbolj.

## Od naboja do napetosti

- Piezoelement odda zelo malo naboja in ima zelo veliko notranjo upornost, zato običajen voltmeter ni primeren. Potrebujemo **nabojni ojačevalnik**.
- Vezje si predstavljajte takole: zaznavalo je s kablom povezano na vhod operacijskega ojačevalnika. Od izhoda nazaj na vhod je vezan kondenzator, to je povratna vezava. Naboj se tako prenese na ta kondenzator, mi pa merimo napetost na izhodu.
- **Izhodna napetost je naboj, deljen s kapacitivnostjo povratnega kondenzatorja.** Manjši kondenzator torej pomeni večje ojačenje. Pomembna prednost je, da izhod ni odvisen od kapacitivnosti kabla.
- **Občutljivost celotne verige je zmnožek občutljivosti zaznavala in ojačevalnika.** Primer: pospeškomer da 3,2 pikokulona za vsak meter na sekundo na kvadrat, ojačevalnik pa 5 milivoltov na pikokulon. Zmnožek je 16 milivoltov za vsak meter na sekundo na kvadrat. Na izhodu odčitamo 0,80 volta, to je 800 milivoltov. Ko 800 delimo s 16, dobimo pospešek **50 metrov na sekundo na kvadrat**. Delimo še z normnim težnim pospeškom 9,80665 in dobimo približno **5,1-kratnik normnega težnega pospeška**.
- Naboj počasi odteka, kot voda iz vedra z majhno luknjico, ker izolacija ni popolna in ker je v povratni vezavi tudi upor. Zato piezoelektrična zaznavala **niso primerna za statične meritve**. Spodnjo mejno frekvenco določa časovna konstanta, zmnožek upornosti in kapacitivnosti: večja kot je, nižje frekvence še merimo.
- Danes so pogosti pospeškomeri z **vgrajeno elektroniko**. Ti dajejo že napetostni izhod, merilna kartica pa jih napaja s stalnim tokom.
- **Prednosti**: velika togost, visoka lastna frekvenca, majhna masa in mere ter širok merilni razpon. Samo zaznavalo ne potrebuje napajanja, zato je **aktivno**.
- **Slabosti**: brez statičnih meritev, občutljivost na temperaturo, šum zaradi premikanja kabla in potreba po elektroniki z veliko vhodno upornostjo.

## Uporovni merilni listič

- **Uporovni merilni listič** je tanka, vijugasta kovinska folija ali žica na nosilni foliji, prilepljena na površino strojnega dela. Z delom se raztegne ali skrči. Pri raztegu postane vodnik daljši in tanjši, zato se mu upornost poveča.
- **Relativna sprememba upornosti je faktor lističa, pomnožen z deformacijo.** Pri kovinskih lističih je faktor približno 2 in prevladuje sprememba geometrije. Pri polprevodniških je lahko od 50 do 150, ker se močno spremeni specifična upornost. Cena za to sta večja temperaturna odvisnost in nelinearnost.
- Običajne upornosti lističev so 120, 350 in 1.000 ohmov. Deformacije podajamo v **mikrometrih na meter**: za koliko milijonink svoje dolžine se del raztegne.
- Primer: faktor lističa je 2,1, deformacija pa 600 mikrometrov na meter. Relativna sprememba upornosti je 2,1 krat 600 milijonink, torej 1.260 milijonink ali **0,126 %**. Pri lističu s 350 ohmi je to le približno **0,44 ohma**. Tako majhno spremembo merimo z mostičem.
- Do napetosti v materialu pridemo s **Hookovim zakonom**: v elastičnem območju je mehanska napetost modul elastičnosti krat deformacija. Pri osni sili je napetost sila, deljena s prerezom.
- Ko palico raztegnemo, se prečno skrči. **Prečna deformacija je vzdolžna, pomnožena s Poissonovim številom, in ima nasprotni predznak.**
- Pri upogibu konzole, na primer police, vpete v steno, je površina ob obremenitvi navzdol zgoraj raztegnjena in spodaj stisnjena. Deformaciji sta enako veliki in imata nasprotna predznaka. **Napetost na površini je upogibni moment, deljen z odpornostnim momentom prereza.** Upogibni moment je sila krat razdalja do lističa, odpornostni moment pravokotnika pa širina krat kvadrat višine, deljeno s 6.
- Lastni primer: konzola je široka 20 in visoka 6 milimetrov, sila 60 newtonov deluje 200 milimetrov od lističa, modul elastičnosti je 200.000 megapaskalov. Upogibni moment je 60 krat 200, torej 12.000 newton milimetrov. Odpornostni moment je 20 krat 36 deljeno s 6, torej 120 kubičnih milimetrov. Napetost je 12.000 deljeno s 120, to je **100 megapaskalov**. Ko jo delimo z modulom elastičnosti, dobimo deformacijo **500 mikrometrov na meter**.

## Wheatstonov mostič in vpliv temperature

- **Wheatstonov mostič** ima štiri upore. Predstavljajte si dve vzporedni poti med istima napajalnima sponkama, na vsaki poti pa zaporedno dva upora, zgornjega in spodnjega. Merimo napetost med sredino prve in sredino druge poti. Ko so vsi upori enaki, sta sredini na enakem potencialu in izhod je nič. Ko se eden spremeni, se ravnotežje poruši in pojavi se majhna napetost.
- Mesto vsakega upora imenujemo **veja**. Štiri veje so kot stranice kvadrata: napajanje priključimo na en par nasprotnih oglišč, izhod merimo na drugem. Upora na isti poti sta v sosednjih vejah, prav tako oba zgornja in oba spodnja. Zgornji na prvi in spodnji na drugi poti sta v nasprotnih vejah. Vsaka veja ima torej dve sosednji in eno nasprotno. **Deformacije sosednjih vej se odštevajo, nasprotnih pa seštevajo.** To je najpomembnejše pravilo mostiča.
- **Četrtinski mostič** ima en aktivni listič. Izhod je četrtina zmnožka napajalne napetosti, faktorja lističa in deformacije. **Polmostič** pri upogibu ima raztegnjen in stisnjen listič v sosednjih vejah, izhod je dvakrat večji. **Polni mostič** pri upogibu ima štiri aktivne lističe in štirikrat večji izhod kot četrtinski.
- Primer osno obremenjene palice: vzdolžna deformacija je 400 mikrometrov na meter, Poissonovo število 0,3, faktor lističa 2, napajanje 10 voltov. Dva lističa sta nalepljena vzdolžno v nasprotnih vejah, dva prečno v preostalih dveh. Prečna deformacija je 0,3 krat 400, torej 120, z negativnim predznakom. Ker se prečna lističa odštevata in sta negativna, se prispevki seštejejo: 400, 120, 400 in 120 je 1.040 mikrometrov na meter ali 1.040 milijonink. Napajanje krat faktor, deljeno s 4, je 10 krat 2 deljeno s 4, torej 5 voltov. Zmnožek 1.040 milijonink in 5 voltov je 5.200 mikrovoltov, torej **5,2 milivolta**.
- Temperatura spremeni upornost lističa in raztegne podlago, mostič pa bi to zaznal kot deformacijo. Rešitev je **temperaturna kompenzacija**: v sosednjo vejo vežemo listič z enako temperaturo, ki ni obremenjen. Enaki spremembi se odštejeta. Pol- in polni mostič z aktivnimi lističi se kompenzirata sama. Pomaga tudi listič, prilagojen razteznosti podlage.
- **Mostični ojačevalnik** napaja mostič in ojača njegov izhod. Previsoka napajalna napetost listič segreva in poveča lezenje ničle.

## Tlak, temperatura in pomik z uporom

- **Piezouporovno zaznavalo tlaka** ima tanko silicijevo membrano na debelejšem okvirju. V membrano so vdelani štirje upori, vezani v polni mostič. Dva sta obremenjena natezno, dva tlačno, zato se prispevki seštevajo, vplivi temperature pa se delno izničijo.
- **Pogosta zamenjava**: piezoelektrično zaznavalo odda naboj, piezouporovno pa spremeni upornost in potrebuje napajanje.
- **Platinasto zaznavalo temperature** z oznako Pt100 ima pri 0 stopinjah Celzija upornost 100 ohmov. Od 0 do 850 stopinj velja: upornost je začetna upornost, pomnožena z vsoto treh členov. Prvi je ena, drugi je linearni koeficient krat temperatura, tretji je kvadratni koeficient krat kvadrat temperature. Uporabljata se tudi nikelj in baker.
- Primer: Pt100 je pri 120 stopinjah. Linearni koeficient je 0,0039083 na stopinjo, kvadratni pa je negativen in znaša 0,5775 milijoninke na stopinjo na kvadrat. Linearni člen prispeva 100 krat 0,0039083 krat 120, torej 46,90 ohma. Kvadrat temperature je 14.400, zato kvadratni člen odšteje približno 0,83 ohma. Upornost je 100 plus 46,90 minus 0,83, torej **146,07 ohma**.
- Pri **dvožilnem priključku** se upornost vodnikov prišteje zaznavalu. Občutljivost Pt100 je približno 0,385 ohma na stopinjo, zato vod z 0,8 ohma povzroči pogrešek približno **2,1 stopinje**. Tro- in štirižilna vezava ta vpliv odpravita.
- **Termistorji** so polprevodniški upori z veliko in nelinearno temperaturno odvisnostjo. Pri vrsti **NTC** upornost s temperaturo pada, pri vrsti **PTC** narašča.
- **Potenciometrično zaznavalo pomika** ima drsnik na uporovni stezi, podobno kot drsni gumb za glasnost. Drsnik deli napajalno napetost sorazmerno pomiku. Merilnik mora imeti mnogo večjo notranjo upornost od potenciometra, sicer obremeni delilnik in povzroči nelinearnost.

## Kaj si zapomni

1. Piezoelektrično zaznavalo ob obremenitvi odda naboj, ki je sorazmeren sili. Kremen je stabilen in malo občutljiv, piezokeramika zelo občutljiva in manj stabilna.
2. Večja masa v pospeškomeru poveča občutljivost in zniža lastno frekvenco. Za 1 % pogreška merimo do desetine lastne frekvence.
3. Nabojni ojačevalnik pretvori naboj v napetost, naboj deljen s kapacitivnostjo. Ker naboj odteka, statičnih meritev ni.
4. Pri merilnem lističu je relativna sprememba upornosti faktor lističa krat deformacija. Pri kovinskih je faktor približno 2.
5. V Wheatstonovem mostiču se sosednje veje odštevajo, nasprotne seštevajo. Polni mostič pri upogibu da štirikrat večji izhod kot četrtinski.
6. Temperaturo kompenziramo z lističem v sosednji veji, ki ima enako temperaturo.
7. Pt100 ima 100 ohmov pri 0 stopinjah, vpliv vodnikov pa odpravimo s tro- ali štirižilno vezavo.
