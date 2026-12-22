# Epizoda 7 — Uporovna merilna zaznavala

Tema: Meritve v strojništvu. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja in osebe v primerih niso resnični).

<!-- izgovorjava:start -->
> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; 0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. Pika v 1.500 ločuje tisočice (»tisoč petsto«).
<!-- izgovorjava:end -->

## Uporovni merilni listič

- **Uporovna zaznavala** ob obremenitvi ali segrevanju spremenijo svojo električno upornost. Sama ne oddajo nobenega signala, zato potrebujejo napajanje. Spremembo upornosti pretvorimo v napetost, ki jo lahko izmerimo.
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

1. Pri merilnem lističu je relativna sprememba upornosti faktor lističa krat deformacija. Pri kovinskih je faktor približno 2.
2. Iz deformacije dobimo mehansko napetost s Hookovim zakonom: modul elastičnosti krat deformacija.
3. V Wheatstonovem mostiču se sosednje veje odštevajo, nasprotne seštevajo. Polmostič pri upogibu da dvakrat, polni mostič štirikrat večji izhod kot četrtinski.
4. Temperaturo kompenziramo z neobremenjenim lističem v sosednji veji, ki ima enako temperaturo.
5. Piezouporovno zaznavalo tlaka ima v silicijevi membrani štiri upore v polnem mostiču. Spremeni upornost in potrebuje napajanje, naboja ne oddaja.
6. Pt100 ima 100 ohmov pri 0 stopinjah, vpliv vodnikov pa odpravimo s tro- ali štirižilno vezavo.
7. Termistorju NTC upornost s temperaturo pada, termistorju PTC narašča. Potenciometer deli napajalno napetost sorazmerno pomiku.
