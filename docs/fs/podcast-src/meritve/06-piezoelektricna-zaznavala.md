# Epizoda 6 — Piezoelektrična merilna zaznavala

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

## Kaj si zapomni

1. Piezoelektrično zaznavalo ob obremenitvi odda naboj, ki je sorazmeren sili. Pri neposrednem učinku merimo, pri obratnem premikamo ali oddajamo zvok.
2. Kremen je stabilen in malo občutljiv, piezokeramika zelo občutljiva in manj stabilna.
3. Pri vzdolžnem učinku se naboji vzporedno vezanih ploščic seštejejo. Pri prečnem občutljivost povečamo z obliko ploščice, strižna izvedba pa je manj občutljiva na temperaturo in deformacijo podlage.
4. Večja masa v pospeškomeru poveča občutljivost in zniža lastno frekvenco. Za 1 % pogreška merimo do desetine lastne frekvence.
5. Nabojni ojačevalnik pretvori naboj v napetost: naboj, deljen s kapacitivnostjo povratnega kondenzatorja. Izhod ni odvisen od kapacitivnosti kabla.
6. Ker naboj odteka, statičnih meritev ni. Spodnjo mejno frekvenco določa časovna konstanta.
7. Zaznavalo je aktivno, togo in majhno, moti pa ga temperatura in premikanje kabla.
