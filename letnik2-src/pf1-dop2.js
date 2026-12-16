/* Poslovne finance 1 - dopolnitev (december 2026). Lastni scenariji; računske rešitve preračunane v preveri.py. id vprašanj dodeli integracija. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* ============ ANALIZA TVEGANJA PROJEKTA - teorija ============ */
const tveganjeT = [
  Q('i1fcf8a9d26', 'Podjetje projekte razvrsti v razrede tveganja in vsakemu razredu pripiše svojo diskontno stopnjo. Kako je ta pristop povezan s premico trga vrednostnih papirjev (SML)?', [
    'Razredi premaknejo SML navzgor za vse projekte za enako število točk',
    'Razredi stopničasto približajo SML: višje tveganje, višja stopnja',
    'Razredi nadomestijo SML, ker beta projekta pri odločanju ne šteje',
    'Razredi veljajo samo za projekte, ki imajo negativno NSV pri WACC'], 1,
    'Zahtevana donosnost po SML raste z beto. Razredi (npr. nadomestitev, razširitev, nova dejavnost) to premico približajo z nekaj stopnicami, zato je napaka manjša kot pri enem WACC.'),
  Q('i9032f25640', 'Podjetje z WACC 9 % uporablja eno diskontno stopnjo za vse projekte. Zamenjava starega stroja z enakim novim ima IRR 7,5 %, za tak projekt pa bi ustrezala stopnja 6 %. Kaj se zgodi?', [
    'Podjetje projekt pravilno zavrne, ker je IRR nižja od WACC',
    'Podjetje projekt sprejme, ker je IRR višja od netvegane mere',
    'Odločitev je pravilna, ker so nadomestitve vedno brez tveganja',
    'Podjetje zavrne projekt, ki bi vrednost podjetja povečal'], 3,
    'Pri stopnji, ki ustreza tveganju (6 %), je IRR 7,5 % višja, zato je NSV pozitivna. Enoten WACC 9 % tak manj tvegan projekt napačno zavrne.'),
  Q('idd7e2a255a', 'Model strojnega učenja se je cene energije za projekt naučil iz obdobja, ko so bile cene stabilne. Katera past je pri tem najbolj nevarna?', [
    'Strukturni prelom: po nenadnem skoku cen pretekli vzorci ne veljajo več',
    'Model ne more upoštevati inflacije, ker deluje le z realnimi cenami',
    'Model vedno precenjuje ceno, ker ga učimo na povprečnih vrednostih',
    'Model ne potrebuje diskontne stopnje, zato je izračunana NSV napačna'], 0,
    'Model se uči iz preteklosti. Če se razmere spremenijo (npr. cene energije poskočijo), so napovedi lahko močno napačne, čeprav se je model na preteklih podatkih odrezal odlično.'),
  Q('ib7578d559d', 'Kaj pomeni, da je model za napovedovanje denarnih tokov preveč prilagojen preteklim podatkom (overfitting)?', [
    'Napoved je sistematično prenizka, ker model upošteva samo krizna leta',
    'Model preteklih podatkov ne pozna, zato napoveduje povsem naključno',
    'Pretekle podatke pojasni odlično, nova obdobja pa napoveduje slabo',
    'Model upošteva preveč spremenljivk, zato je NSV vedno negativna'], 2,
    'Preveč prilagojen model se nauči tudi naključnega šuma v preteklih podatkih. Na novih podatkih zato napoveduje slabše od preprostejšega modela.'),
  Q('ib31a615707', 'Podjetje pri projektu oceni povpraševanje z modelom strojnega učenja. Katera delitev dela med modelom in finančnikom je smiselna?', [
    'Model izračuna NSV in odloči, finančnik le preveri formule v preglednici',
    'Finančnik napoved prepiše iz modela, scenariji niso več potrebni',
    'Model nadomesti analizo občutljivosti, ker je njegova napoved točna',
    'Model izboljša osnovno napoved, finančnik postavi scenarije in odloči'], 3,
    'Model lahko izboljša osnovno oceno, negotovost pa ostane. Scenarije, analizo tveganja in odločitev pripravi in sprejme finančnik.'),
  Q('ia38fb7ae3a', 'Zakaj je slaba razložljivost modela napovedi pri investicijski odločitvi problem?', [
    'Ker predpisi uporabe modelov pri investicijskih odločitvah ne dovolijo',
    'Ker uprava ne vidi, katere predpostavke vodijo napoved, in jih težko preveri',
    'Ker razložljiv model vedno da višjo NSV kot model, ki ni razložljiv',
    'Ker model, ki ni razložljiv, ne more izračunati IRR in dobe povračila'], 1,
    'NSV je toliko dobra, kolikor so dobre predpostavke. Če ne vemo, zakaj model napove določeno prodajo ali ceno, tega ne moremo preveriti, zagovarjati ali uporabiti v scenarijih.'),
  Q('i6f980bbac3', 'Podjetje želi pri projektih upoštevati tveganje prehoda v nizkoogljično gospodarstvo, npr. prihodnje stroške izpustov. Kako to naredi najbolj pregledno?', [
    'Vsem projektom pavšalno zviša WACC za dve odstotni točki',
    'Projekte z izpusti izloči iz presoje, ne glede na njihovo NSV',
    'Izpustom projekta pripiše notranjo ceno ogljika v denarnih tokovih',
    'Notranjo ceno ogljika v €/t prišteje k diskontni stopnji projekta'], 2,
    'Tveganje prehoda praviloma upoštevamo v denarnih tokovih (strošek izpustov po notranji ceni), ne s pavšalnim popravkom stroška kapitala. Tako je vidno, koliko k odločitvi prispeva.'),
  Q('iea67c064ba', 'Projekt brez notranje cene ogljika ima negativno NSV, z njo (razširjena NSV) pa pozitivno. Kako je treba razumeti tak rezultat?', [
    'Projekt zagotovo poveča denarni tok podjetja že v prvem letu',
    'Razširjena NSV je napačna, ker cene ogljika ni v izkazu poslovnega izida',
    'Projekt ustvari vrednost, če se stroški izpustov uresničijo; to ni današnji priliv',
    'Projekt je treba zavrniti, ker se rezultata metod med seboj razlikujeta'], 2,
    'Notranja cena ogljika je senčna vrednost: upošteva koristi, ki jih trg danes še ne plača. Odločitev je zato odvisna od verjetnosti, da bodo izpusti res dražji, kar je smiselno preveriti z analizo občutljivosti.'),
  Q('i096d8c7767', 'V simulaciji Monte Carlo sta prodana količina in prodajna cena pozitivno povezani: ko je ena nizka, je nizka tudi druga. Kaj se zgodi, če to povezanost prezremo?', [
    'Precenimo pričakovano NSV za vsoto vplivov obeh spremenljivk',
    'Podcenimo razpršenost NSV in verjetnost, da bo NSV negativna',
    'Ne zgodi se nič, ker simulacijo ponovimo več tisočkrat',
    'Precenimo tveganje, ker se slabi izidi med seboj izničijo'], 1,
    'Ob pozitivni korelaciji slabi izidi nastopajo skupaj, zato je porazdelitev NSV širša. Simulacija brez korelacije pokaže manjši standardni odklon in nižjo verjetnost izgube, kot sta v resnici.'),
  Q('ifbc5985552', 'Projekt ima prihodke 500 tisoč €, spremenljive stroške 300 tisoč € in prispevek za kritje 200 tisoč € na leto. Zakaj 10-odstotna sprememba cene bolj spremeni NSV kot 10-odstotna sprememba količine?', [
    'Ker cena vpliva tudi na amortizacijo, količina pa nanjo ne vpliva',
    'Ker količina vpliva le na davek, cena pa na vse postavke izkaza',
    'Ker se sprememba cene diskontira po višji stopnji kot količina',
    'Ker cena spremeni vse prihodke (50 tisoč €), količina le prispevek (20 tisoč €)'], 3,
    'Nižja cena zmanjša prihodke, stroški pa ostanejo enaki: izpad 50 tisoč € gre v celoti v dobiček. Manjša količina zmanjša prihodke in spremenljive stroške, zato se dobiček zmanjša le za 10 % prispevka.'),
];

/* ============ ANALIZA TVEGANJA PROJEKTA - računske ============ */
const P9 = 'Industrijska pralnica vgradi sistem za vračanje toplote: naložba I₀ = 480 000 €, doba 12 let, linearna amortizacija brez preostale vrednosti (40 000 € na leto), prihranek 1 800 MWh zemeljskega plina na leto, vzdrževanje 15 000 € na leto, davčna stopnja 20 %, diskontna stopnja projekta r = 8 %.';
const tveganjeR = [
  Q('i951d52db89', P9 + ' Cena plina je p = 44 €/MWh. Kolikšna je NSV projekta?', [
    '−32 658 €', '3 816 €', '−93 029 €', '−334 102 €'], 0,
    'Denarni tok = (1 800 · 44 − 15 000 − 40 000) · 0,8 + 40 000 = 59 360 €; DFA(8 %, 12) = 7,5361; NSV = 59 360 · 7,5361 − 480 000 = −32 658 €.'),
  Q('i33a7087f37', P9 + ' Pri kateri ceni plina p (€/MWh) je NSV projekta enaka nič?', [
    '30,56 €/MWh', '43,72 €/MWh', '47,01 €/MWh', '44,00 €/MWh'], 2,
    'Potreben denarni tok = 480 000 / 7,5361 = 63 694 €; potreben EBIT = (63 694 − 40 000) / 0,8 = 29 617 €; p = (29 617 + 15 000 + 40 000) / 1 800 = 47,01 €/MWh.'),
  Q('i8fbbd88acb', P9 + ' Cena plina je 44 €/MWh. Podjetje izognjenim 360 t CO₂ na leto pripiše notranjo ceno ogljika 50 €/t; ta senčna vrednost ni dejanski priliv, zato se ne obdavči. Kolikšna je razširjena NSV?', [
    '75 861 €', '102 991 €', '−14 658 €', '135 649 €'], 1,
    'NSV brez ogljika je −32 658 €. SV senčne koristi = 360 · 50 · 7,5361 = 135 649 €. Razširjena NSV = −32 658 + 135 649 = 102 991 €.'),
  Q('i87d296c8c5', P9 + ' Podjetje izognjenim 360 t CO₂ na leto pripiše notranjo ceno ogljika 50 €/t (senčna vrednost, ni obdavčena). Pri kateri ceni plina je razširjena NSV enaka nič?', [
    '37,01 €/MWh', '47,01 €/MWh', '30,56 €/MWh', '34,51 €/MWh'], 3,
    'Senčna korist 18 000 € na leto nadomesti del prihranka: potreben denarni tok iz prihranka = 63 694 − 18 000 = 45 694 €; EBIT = (45 694 − 40 000) / 0,8 = 7 117 €; p = (7 117 + 55 000) / 1 800 = 34,51 €/MWh.'),
  Q('i8354d98e8f', P9 + ' Cena plina pade na 40 €/MWh, podjetje pa izognjenih 360 t CO₂ na leto vrednoti po notranji ceni ogljika (senčna vrednost, ni obdavčena). Kolikšna mora biti notranja cena ogljika, da je razširjena NSV enaka nič?', [
    '28,04 €/t', '35,05 €/t', '50,00 €/t', '22,43 €/t'], 0,
    'NSV pri 40 €/MWh = −76 066 €. Potrebna letna senčna korist = 76 066 / 7,5361 = 10 094 €; cena = 10 094 / 360 = 28,04 €/t.'),
  Q('idef7148519', P9 + ' Za koliko se spremeni NSV projekta, če se cena plina spremeni za 1 €/MWh?', [
    'Za 13 565 €', 'Za 1 440 €', 'Za 10 852 €', 'Za 1 800 €'], 2,
    'Letni prihranek se spremeni za 1 800 €, po davku za 1 440 €. Sedanja vrednost 12 let: 1 440 · 7,5361 = 10 852 €. To je naklon premice na grafu občutljivosti.'),
  Q('ic7f7d1df3b', P9 + ' Pri kateri ceni plina je dobiček iz poslovanja projekta (EBIT) enak nič (računovodska točka preloma)?', [
    '22,22 €/MWh', '30,56 €/MWh', '47,01 €/MWh', '8,33 €/MWh'], 1,
    'EBIT = 1 800 · p − 15 000 − 40 000 = 0, torej p = 55 000 / 1 800 = 30,56 €/MWh. Finančna točka preloma (47,01 €/MWh) je višja, ker mora projekt pokriti še strošek kapitala.'),
  Q('i382f37c8d7', P9 + ' Cena plina bo z verjetnostjo 0,3 znašala 36 €/MWh, z verjetnostjo 0,5 44 €/MWh in z verjetnostjo 0,2 55 €/MWh. Kolikšna je pričakovana NSV?', [
    '−21 806 €', '−32 658 €', '−119 474 €', '−34 829 €'], 3,
    'NSV pri 36, 44 in 55 €/MWh: −119 474 €, −32 658 € in 86 713 €. E[NSV] = 0,3 · (−119 474) + 0,5 · (−32 658) + 0,2 · 86 713 = −34 829 €.'),
  Q('i219ecc352b', 'Podjetje ima WACC 9 %, za projekte nizkega tveganja pa uporablja WACC − 3 o. t. Projekt nizkega tveganja: izdatek 500 tisoč €, nato 8 let po 90 tisoč € (konec leta). Kolikšna je NSV pri diskontni stopnji razreda?', [
    '−1,87 tisoč €', '58,88 tisoč €', '220,00 tisoč €', '−52,92 tisoč €'], 1,
    'Stopnja razreda je 6 %: NSV = 90 · DFA(6 %, 8) − 500 = 90 · 6,2098 − 500 = 58,88 tisoč €. Pri enotnem WACC 9 % bi bila NSV −1,87 tisoč € in projekt bi bil zavrnjen.'),
];

/* ============ VIRI FINANCIRANJA - teorija ============ */
const viriT = [
  Q('ibd6ccf6aca', 'Kaj pomeni »dolina smrti« v življenjskem ciklu podjetja?', [
    'Obdobje po prvi javni ponudbi, ko tečaj pade pod izdajno ceno',
    'Faza zrelosti, ko prodaja upada in banke umaknejo posojila',
    'Obdobje, ko podjetje preneha plačevati obresti in gre v stečaj',
    'Zgodnja faza, ko je denarni tok še negativen, prvi viri pa pošlejo'], 3,
    'Med idejo oziroma zagonom in rastjo podjetje porablja denar, prihodkov pa še skoraj nima. Mnoga podjetja propadejo, ker v tej fazi ne dobijo dodatnega kapitala.'),
  Q('i97539f205f', 'Podjetnica razvija prototip pametnega zalivalnika in še nima prihodkov. Kateri viri so v tej fazi najbolj realni?', [
    'Lastni prihranki, družina in prijatelji, nato poslovni angeli',
    'Bančno posojilo z enakimi mesečnimi obroki glavnice',
    'Izdaja obveznic, zavarovanih s premoženjem podjetja',
    'Prva javna ponudba delnic prek investicijske banke'], 0,
    'V fazi ideje in semena so tipični viri FFF (lastna sredstva, prijatelji, sorodniki in »tepci«) ter poslovni angeli. Dolg zahteva pozitiven denarni tok, borza pa zrelo podjetje.'),
  Q('icf409dc57d', 'Po čem se poslovni angel praviloma razlikuje od sklada tveganega kapitala?', [
    'Vlaga denar pokojninskih skladov in zahteva nižjo donosnost',
    'Vlaga lasten denar, v zgodnejši fazi in v manjših zneskih',
    'Posoja denar z zavarovanjem in ne prevzame lastniškega deleža',
    'Vlaga samo v podjetja, ki že kotirajo na organiziranem trgu'], 1,
    'Poslovni angel je premožen posameznik, ki vlaga svoj denar, pogosto tudi znanje in poznanstva. Skladi tveganega kapitala upravljajo zbran denar vlagateljev in vstopajo v poznejših krogih.'),
  Q('i17788bc1a9', 'Vlagatelji tveganega kapitala vse več denarja namenijo poznejšim fazam in manjšemu številu podjetij. Kaj to pomeni za zagonska podjetja?', [
    'Lažje pridobijo prvi kapital, ker je na trgu več denarja',
    'Prvi kapital nadomestijo bančna posojila brez zavarovanja',
    'Težje pridobijo prvi kapital, pomembnejši so angeli in javni skladi',
    'Nič, ker semenska faza zunanjega kapitala ne potrebuje'], 2,
    'Če skladi vlagajo večje zneske v manj in zrelejših podjetij, za semenske in zagonske posle ostane manj denarja. Vrzel zapolnjujejo poslovni angeli in javni skladi.'),
  Q('ib6fb88221d', 'Zasebni naložbeni sklad kupi vse delnice borzne družbe in jo umakne z borze. Kako imenujemo tak posel?', [
    'Izdaja s prednostno pravico (rights issue)',
    'Prva javna ponudba delnic (IPO)',
    'Komisijska prodaja delnic (best efforts)',
    'Prevzem z umikom z borze (public-to-private)'], 3,
    'Zasebni naložbeni skladi (private equity) vlagajo v obstoječa podjetja. Pogost posel je odkup javne delniške družbe in njen umik z borze.'),
  Q('ieded9ffb30', 'Zakaj številna podjetja kljub dobremu trgu prvih javnih ponudb ostajajo zasebna?', [
    'Kapital dobijo tudi od zasebnih skladov, kotacija pa prinaša razkritja in stroške',
    'Zasebna podjetja ne plačujejo davka od dobička, borzna pa ga plačujejo',
    'Predpisi zasebnim podjetjem prepovedujejo izdajo novih delnic',
    'Javna ponudba ne prinese novih sredstev, le višjo knjigovodsko vrednost'], 0,
    'Zasebni trgi kapitala (zasebni naložbeni skladi, zasebni dolg) so zrasli, zato podjetje kapital dobi tudi brez borze. Kotacija pomeni razkritja, stroške poročanja in možnost prevzema.'),
  Q('ie71ad725aa', 'Kaj je značilno za množično (skupinsko) financiranje?', [
    'Sindikat bank skupaj odobri veliko posojilo za prevzem podjetja',
    'Manjše zneske zbere od velikega števila vlagateljev, lastniško ali dolžniško',
    'Sklad posoja velike zneske neposredno enemu zrelemu podjetju',
    'Podjetje prek borze izda obveznice institucionalnim vlagateljem'], 1,
    'Pri množičnem financiranju podjetje prek platforme zbere veliko manjših vložkov. Vlagatelji so lahko lastniki (delež) ali posojilodajalci (obresti).'),
  Q('i49b7d8ecab', 'Kaj je zasebni dolg (private debt)?', [
    'Posojilo, ki ga lastnik da podjetju iz zasebnega premoženja',
    'Dolg, ki ga podjetje ne razkrije v bilanci stanja',
    'Posojila, ki jih skladi dajo neposredno podjetjem, mimo bank',
    'Obveznice, s katerimi se trguje samo zunaj organiziranih trgov'], 2,
    'Zasebni dolg je hitro rastoč segment: skladi (pogosto z denarjem zavarovalnic in pokojninskih skladov) posojajo podjetjem neposredno, mimo bank in trga obveznic.'),
  Q('ie0a2b8fdad', 'Spletna tržnica trgovcu, ki prodaja prek nje, ponudi posojilo na podlagi podatkov o njegovi prodaji na platformi. Za kakšen vir gre?', [
    'Za množično financiranje',
    'Za faktoring terjatev',
    'Za tvegani kapital',
    'Za vgrajene finance'], 3,
    'Vgrajene finance so financiranje, ponujeno znotraj nefinančne (npr. prodajne) platforme. Platforma pozna podatke o prodaji, zato hitro oceni tveganje.'),
  Q('i4b0d5ee068', 'Po čem se trajnostno vezana obveznica (SLB) razlikuje od zelene obveznice?', [
    'Denar lahko porabi za kar koli, kupon pa je vezan na trajnostne cilje podjetja',
    'Denar mora porabiti za zelene projekte, kupon pa je ves čas nespremenljiv',
    'Kupon je vezan na donosnost zelenih projektov, ne na cilje celega podjetja',
    'Izda jo lahko le država ali občina, podjetje pa ne'], 0,
    'Zelena obveznica je namenska (denar za zelene projekte). Pri SLB je izkupiček splošen, kupon pa se zviša ali zniža glede na to, ali podjetje doseže merljive trajnostne cilje.'),
  Q('i62bfdd6aa2', 'Pri katerem trajnostno vezanem posojilu je očitek zelenega zavajanja najbolj upravičen?', [
    'Cilj je merljiv, zahteven in ga preveri neodvisen preveritelj',
    'Marža se ob nedoseganju cilja zviša za vnaprej dogovorjen pribitek',
    'Cilj podjetje doseže že brez dodatnega truda in ga nihče ne preveri',
    'Cilj se nanaša na izpuste, ki so za dejavnost podjetja ključni'], 2,
    'Trajnostno vezano financiranje je verodostojno, če so cilji merljivi, ambiciozni, pomembni za dejavnost in neodvisno preverjeni. Lahki in nepreverjeni cilji pomenijo »zeleno« oznako brez vsebine.'),
  Q('idc3920693f', 'Pri prvi javni ponudbi je povpraševanje precej večje od ponujenih delnic. Kaj omogoča opcija green shoe?', [
    'Izdajatelj lahko ceno izdaje po prvem dnevu trgovanja zviša za 15 %',
    'Banke lahko pri izdajatelju kupijo do 15 % dodatnih delnic po ceni izdaje',
    'Vlagatelji lahko delnice v 15 dneh vrnejo izdajatelju po ceni izdaje',
    'Banka lahko neprodane delnice vrne izdajatelju brez stroškov'], 1,
    'Opcija green shoe (opcija prekomerne dodelitve) bankam omogoči, da ob presežnem vpisu prodajo več delnic in jih nato kupijo pri izdajatelju po ceni izdaje, do 15 % izdaje.'),
  Q('i8d8ba4535f', 'Zakaj so neposredni stroški javne ponudbe v odstotku zbranega zneska pri majhnih izdajah višji kot pri velikih?', [
    'Ker banke pri majhnih izdajah ne zaračunajo nobene marže',
    'Ker je podcenjenost pri majhnih izdajah vedno enaka nič',
    'Ker za majhne izdaje velja višja davčna stopnja izdajatelja',
    'Ker so pravni, revizijski in borzni stroški skoraj neodvisni od zneska'], 3,
    'Velik del neposrednih stroškov je stalen. Pri majhnem zbranem znesku zato pomenijo velik odstotek, pri velikem pa majhnega.'),
  Q('i1759b8ecd2', 'Katera sestavina pogosto največ prispeva k celotnemu strošku prve javne ponudbe, čeprav je ni na nobenem računu?', [
    'Podcenjenost: delnice so prodane pod ceno, ki jo trg plača prvi dan',
    'Provizija borze za uvrstitev delnic na organizirani trg',
    'Stroški revizije računovodskih izkazov pred izdajo',
    'Davek, ki ga vlagatelji plačajo ob nakupu delnic'], 0,
    'Podcenjenost je posreden strošek: obstoječi lastniki delnice prodajo pod tržno vrednostjo. Skupaj z neposrednimi stroški je lahko celotni strošek javne ponudbe zelo visok.'),
];

/* ============ VIRI FINANCIRANJA - računske ============ */
const viriR = [
  Q('i9e47b1fcce', 'Proizvajalec laboratorijske opreme pri prvi javni ponudbi proda 4 mio delnic po izdajni ceni 12,50 €. Marža investicijske banke je 7 % bruto zneska, drugi neposredni stroški znašajo 1,1 mio €, prvi dan trgovanja tečaj zapre pri 14,75 €. Koliko znašajo skupni stroški izdaje v evrih, vključno s podcenjenostjo?', [
    '4,6 mio €', '9,0 mio €', '13,6 mio €', '12,5 mio €'], 2,
    'Marža 0,07 · 50 = 3,5 mio €, drugi neposredni stroški 1,1 mio €, podcenjenost 4 · (14,75 − 12,50) = 9,0 mio €. Skupaj 13,6 mio € (27,2 % bruto zneska).'),
  Q('i29c1f608f6', 'Podjetje za aplikacije v kmetijstvu proda 1,5 mio delnic po 4,00 €; marža banke je 9 % bruto zneska, drugi neposredni stroški 0,75 mio €, prvi dan tečaj zapre pri 4,60 €. Kolikšna je vsota neposrednih stroškov (v % bruto zneska) in podcenjenosti (donosnost prvega dne)?', [
    '21,5 %', '36,5 %', '24,0 %', '31,7 %'], 1,
    'Bruto znesek 6 mio €; neposredni stroški 0,54 + 0,75 = 1,29 mio € = 21,5 %. Podcenjenost (4,60 − 4,00) / 4,00 = 15 %. Vsota 36,5 % kaže, da so majhne izdaje sorazmerno drage.'),
  Q('if6c0a35b04', 'Proizvajalec medicinskih pripomočkov prodaja 6 mio delnic po 20 €, marža banke je 6 % bruto zneska. Ker je vpis presežen, banke v celoti izkoristijo opcijo green shoe (15 % izdaje) po ceni izdaje. Koliko dodatnega neto priliva (po marži) dobi podjetje?', [
    '18,00 mio €', '1,08 mio €', '112,80 mio €', '16,92 mio €'], 3,
    'Dodatnih delnic je 0,15 · 6 mio = 0,9 mio; bruto 0,9 · 20 = 18 mio €; po 6-odstotni marži 18 · 0,94 = 16,92 mio €.'),
  Q('i6808958961', 'Prevoznik izda trajnostno vezane obveznice v skupni nominalni vrednosti 250 mio €. Če do konca 3. leta ne zmanjša izpustov za dogovorjeni odstotek, se kupon od 4. leta zviša za 0,25 odstotne točke. Davčna stopnja je 22 %. Za koliko se zvišajo letni stroški obresti po davkih, če cilja ne doseže?', [
    'Za 487 500 €', 'Za 625 000 €', 'Za 137 500 €', 'Za 48 750 €'], 0,
    'Dodatne obresti pred davki: 250 mio · 0,0025 = 625 000 €. Obresti so davčno priznane, zato po davkih 625 000 · 0,78 = 487 500 €.'),
  Q('i4abe09e1e6', 'Trajnostno vezana obveznica: nominalna vrednost 1 000 €, 6 let do dospetja, letni kupon 3,8 %, ki se od 4. leta zviša na 4,05 %, če izdajatelj ne doseže cilja. Vlagatelj pričakuje, da cilja ne bo dosegel, njegova zahtevana donosnost je 4,4 %. Koliko je obveznica zanj vredna danes?', [
    '968,95 €', '975,00 €', '1 000,00 €', '981,89 €'], 1,
    'Kuponi 38 € v letih 1 do 3 in 40,50 € v letih 4 do 6, v 6. letu še 1 000 €; diskontirano po 4,4 % je vrednost 975,00 €. Brez zvišanja kupona bi bila 968,95 €.'),
  Q('i5948968157', 'Trgovska veriga ima trajnostno vezano posojilo 30 mio € z obrestno mero Euribor + 1,8 o. t. Marža se zniža za 0,1 o. t., če veriga doseže cilj zmanjšanja odpadne hrane, in zviša za 0,1 o. t., če ga ne. Davčna stopnja je 22 %. Za koliko so letne obresti po davkih višje, če cilja ne doseže, kot če ga doseže?', [
    'Za 60 000 €', 'Za 23 400 €', 'Za 46 800 €', 'Za 30 000 €'], 2,
    'Razlika marž je 0,2 o. t.: 30 mio · 0,002 = 60 000 € pred davki, po davkih 60 000 · 0,78 = 46 800 €.'),
  Q('i98ab33bed5', 'Pivovarna zbere 400 000 € z dolžniškim množičnim financiranjem: obrestna mera 9 % letno, obresti plača konec vsakega leta, glavnico vrne po 3 letih. Platforma ob izplačilu zadrži provizijo 4 % zbranega zneska. Kolikšen je dejanski letni strošek tega vira (notranja stopnja donosa, IRR, denarnih tokov podjetja)?', [
    '9,00 %', '13,00 %', '10,33 %', '10,63 %'], 3,
    'Podjetje prejme 384 000 €, plača 36 000 € v 1. in 2. letu ter 436 000 € v 3. letu. Stopnja, pri kateri je SV plačil enaka 384 000 €, je 10,63 %.'),
  Q('i2c1f3d524f', 'Borzno podjetje ima 20 mio delnic po 40 €. Ob objavi izdaje novih delnic v vrednosti 200 mio € tečaj pade za 3 %. Kolikšen je padec tržne vrednosti obstoječih delnic v odstotku zneska izdaje?', [
    '12,0 %', '3,0 %', '1,2 %', '24,0 %'], 0,
    'Tržna vrednost pade za 0,03 · 800 mio = 24 mio €, kar je 24 / 200 = 12 % zneska izdaje. Negativen signal ob objavi je lahko velik posredni strošek izdaje.'),
];

/* ============ STRUKTURA KAPITALA V PRAKSI - teorija ============ */
const strukturaT = [
  Q('ic8d6c34203', 'Zrelo podjetje ustvarja velik prosti denarni tok, donosnih projektov pa ima malo. Zakaj je zanj lahko koristna višja zadolženost?', [
    'Ker dolg zniža poslovno tveganje in s tem stroške finančne stiske',
    'Ker obresti in glavnica vežejo denar, ki bi ga uprava sicer slabo naložila',
    'Ker upniki prevzamejo odločanje o vseh naložbah podjetja',
    'Ker višja zadolženost samodejno zviša dividende delničarjem'], 1,
    'Problem prostega denarnega toka (Jensen): uprava presežni denar rada porabi za rast brez pozitivne NSV. Fiksne obveznosti iz dolga ta denar odvzamejo in upravo disciplinirajo.'),
  Q('id3be5882e6', 'Pri katerem podjetju je problem prostega denarnega toka najbolj izrazit?', [
    'Pri zagonskem podjetju z negativnim tokom in veliko priložnostmi',
    'Pri hitro rastočem podjetju, ki ves denar vloži v donosne naložbe',
    'Pri podjetju v stečaju, ki je že prodalo večino premoženja',
    'Pri zrelem podjetju z visokim tokom in malo projekti s pozitivno NSV'], 3,
    'Problem nastane, ko ima uprava veliko denarja, ki ga ne potrebuje za dobre naložbe. Pri rastočih in zagonskih podjetjih denarja ni preveč.'),
  Q('ic758653731', 'Kako po teoriji tehtanja stroški agentov vplivajo na optimalno zadolženost?', [
    'Dolg najprej zmanjša stroške agentov (disciplina), pri visoki zadolženosti jih poveča',
    'Dolg stroške agentov vedno povečuje, zato je optimum podjetje brez dolga',
    'Dolg stroške agentov vedno zmanjšuje, zato je optimum skoraj ves dolg',
    'Stroški agentov na optimalno strukturo kapitala nimajo nobenega vpliva'], 0,
    'Zmerno zadolževanje omeji zapravljanje denarja. Pri visoki zadolženosti pa nastaneta zamenjava sredstev in premajhno investiranje. Optimum je tam, kjer se dodatna korist in dodatni strošek izenačita.'),
  Q('ic3914d84ef', 'Zakaj imajo podjetja z veliko otipljivimi sredstvi (nepremičnine, omrežja, elektrarne) praviloma več dolga?', [
    'Ker taka sredstva ustvarjajo višje davke, zato potrebujejo več davčnega ščita',
    'Ker se taka sredstva ne amortizirajo, zato je dobiček stabilnejši',
    'Ker so dobro zavarovanje in ob stiski ohranijo vrednost',
    'Ker banke takim podjetjem po predpisih ne smejo zavrniti posojila'], 2,
    'Otipljiva sredstva lahko zastavimo, ob finančni stiski pa jih je mogoče prodati brez velike izgube. Pričakovani stroški stiske so zato nižji, dolg pa cenejši.'),
  Q('ic1c13a4e56', 'Katera panoga ima ob drugih enakih pogojih praviloma najnižji delež dolga?', [
    'Oskrba z električno energijo',
    'Razvoj programske opreme',
    'Upravljanje nepremičnin',
    'Telekomunikacijska omrežja'], 1,
    'Programska podjetja imajo predvsem neopredmetena sredstva in rastne priložnosti, ki ob stiski izgubijo vrednost. Energetika, nepremičnine in telekomunikacije imajo otipljiva sredstva in stabilne tokove.'),
  Q('i47c728ca48', 'Delež dolga merimo kot dolg / (dolg + tržna kapitalizacija). Zakaj imajo podjetja v državi z zelo visokimi tečaji delnic lahko nizek delež dolga, čeprav se niso razdolžila?', [
    'Ker visoki tečaji samodejno znižajo obrestne mere na obstoječi dolg',
    'Ker podjetja ob visokih tečajih dolg praviloma takoj odplačajo',
    'Ker se pri visokih tečajih kapitalizacija v kazalniku ne upošteva',
    'Ker visoki tečaji povečajo imenovalec, zato delež dolga pade'], 3,
    'Pri tržnih vrednostih se delež dolga spremeni že zaradi tečaja. Pri primerjavi držav je zato treba vedeti, ali je nizek delež posledica malo dolga ali visokih vrednotenj.'),
  Q('ic351a3c789', 'Kaj ankete med finančnimi direktorji v Evropi in ZDA kažejo o ciljnem deležu dolga?', [
    'Skoraj vsa podjetja imajo strog cilj, ki ga dosežejo vsako leto',
    'Nobeno podjetje nima cilja, ker odloča le vrstni red virov',
    'Večina ima prožen ali delno strog cilj, strog cilj ima le manjšina',
    'Cilj imajo le podjetja brez dolga, ki se želijo zadolžiti'], 2,
    'Ankete kažejo, da ima večina podjetij ciljni delež, a prožen. Delež podjetij brez cilja se med državami precej razlikuje, strog cilj pa ima povsod le majhen del podjetij.'),
  Q('ia96cf5a7fc', 'Zakaj se podjetja k ciljnemu deležu dolga približujejo postopoma in ne v enem koraku?', [
    'Ker prilagajanje stane (izdaje, odkupi, refinanciranje), zato odmik nekaj časa sprejmejo',
    'Ker predpisi dovolijo spremembo strukture kapitala le enkrat na pet let',
    'Ker je optimalna struktura vedno kar enaka trenutni strukturi podjetja',
    'Ker davčni ščit velja samo za dolg, ki je bil najet pred več leti'], 0,
    'Vsaka sprememba strukture ima stroške izdaje, odkupa ali predčasnega poplačila. Zato podjetja do cilja pridejo postopoma, kar je skladno s teorijo tehtanja s stroški prilagajanja.'),
  Q('i9f4b020a34', 'Uprava meni, da trg podcenjuje delnice podjetja, za nov projekt pa potrebuje 40 mio €. Kaj je najbolj smiselno?', [
    'Izdati delnice, ker bo trg ob izdaji spoznal njihovo pravo vrednost',
    'Projekt opustiti, ker je podjetje na trgu podcenjeno',
    'Izdati delnice in z izkupičkom odplačati ves obstoječi dolg',
    'Financirati z notranjimi viri ali dolgom in se izogniti izdaji delnic'], 3,
    'Ob asimetriji informacij izdaja podcenjenih delnic prenese vrednost na nove delničarje, trg pa jo razume kot slab signal. Če uprava vidi prihodnost bolje kot trg, raje uporabi dolg.'),
  Q('i2e51b4f3f1', 'Podjetje ima velike prenesene davčne izgube in nekaj let ne bo plačevalo davka od dobička. Kako to vpliva na odločitev o dolgu?', [
    'Dolg je še privlačnejši, ker obresti dodatno povečajo izgubo',
    'Davčni ščit obresti je zanj manj vreden, zato je dolg manj privlačen',
    'Na odločitev ne vpliva, ker davki ne vplivajo na strošek dolga',
    'Podjetje mora zaradi izgub obvezno izdati nove delnice'], 1,
    'Davčni ščit koristi le, če ima podjetje obdavčljiv dobiček. Zato imajo podjetja z več dobička in višjim davkom praviloma več dolga, podjetja z izgubami pa manj.'),
  Q('i51d30ae893', 'Zelo dobičkonosno podjetje z veliko neopredmetenimi sredstvi (patenti, razvoj) skoraj nima dolga. Kaj velja?', [
    'To je v nasprotju z obema teorijama, saj bi moralo imeti največ dolga',
    'To lahko pojasni le tempiranje trga, ker so tečaji visoki',
    'To je skladno z vrstnim redom (notranji viri) in s tehtanjem (malo zavarovanja)',
    'To pomeni, da podjetje ne plačuje davka od dobička'], 2,
    'Po teoriji vrstnega reda dobičkonosno podjetje naložbe financira z zadržanim dobičkom. Po teoriji tehtanja neopredmetena sredstva pomenijo visoke stroške stiske, zato je optimalni dolg nizek.'),
];

/* ============ STRUKTURA KAPITALA - računske ============ */
const strukturaR = [
  Q('i16f8dc58b1', 'Podjetje ima sredstva 3 mio € in je financirano samo z lastniškim kapitalom. Donosnost sredstev bo prihodnje leto 20 % (verjetnost 0,25), 8 % (0,5) ali −6 % (0,25). Podjetje 40 % sredstev refinancira z dolgom po 5 %; davkov ni. Kolikšna je pričakovana donosnost lastniškega kapitala (ROE) po zadolžitvi?', [
    '7,50 %', '12,50 %', '9,17 %', '10,00 %'], 2,
    'ROE = (r_A − 0,4 · 5 %) / 0,6: 30 %, 10 % in −13,33 %. Pričakovana ROE = 0,25 · 30 + 0,5 · 10 + 0,25 · (−13,33) = 9,17 % (brez dolga 7,50 %).'),
  Q('i7639fa315f', 'Donosnost sredstev podjetja bo 20 % (verjetnost 0,25), 8 % (0,5) ali −6 % (0,25), standardni odklon donosnosti sredstev je 9,21 %. Podjetje 40 % sredstev financira z dolgom po 5 %; davkov ni. Kolikšen je standardni odklon donosnosti lastniškega kapitala?', [
    '15,34 %', '9,21 %', '23,01 %', '25,57 %'], 0,
    'ROE je 30 %, 10 % ali −13,33 % s pričakovano vrednostjo 9,17 %; σ = 15,34 % (= 9,21 % / 0,6). Dolg poveča tveganje lastnikov, poslovno tveganje sredstev pa ostane enako.'),
  Q('iab0dfc0a51', 'Proizvajalec opreme ima sredstva 5 mio €, donosnost sredstev bo 20 % (verjetnost 0,25), 8 % (0,5) ali −6 % (0,25). 40 % sredstev financira z dolgom po 9 %; davkov ni. Kolikšna je pričakovana donosnost lastniškega kapitala (ROE)?', [
    '7,50 %', '9,17 %', '12,50 %', '6,50 %'], 3,
    'Pričakovana donosnost sredstev je 7,5 %; ROE = (7,5 − 0,4 · 9) / 0,6 = 6,50 %. Ker je obrestna mera (9 %) višja od pričakovane donosnosti sredstev, dolg pričakovano ROE zniža.'),
  Q('id345718fa4', 'Podjetje ima sredstva 8 mio €, od tega jih 3 mio € financira z dolgom po 6 %; davčna stopnja je 22 %. Pri katerem dobičku iz poslovanja (EBIT) je ROE enak, kot bi bil brez dolga?', [
    'Pri 180 000 €', 'Pri 480 000 €', 'Pri 615 385 €', 'Pri 374 400 €'], 1,
    'Dolg ROE ne spremeni, ko je donosnost sredstev pred obrestmi enaka obrestni meri: EBIT / 8 mio = 6 %, EBIT = 480 000 €. Takrat je ROE v obeh primerih 4,68 %.'),
  Q('i0df7d66474', 'Banka v posojilni pogodbi zahteva, da je dobiček iz poslovanja (EBIT) vsaj 3,5-krat večji od obresti. Podjetje ima EBIT 4,2 mio €, obrestna mera za ves dolg je 6 %. Koliko dolga ima lahko največ?', [
    '1,2 mio €', '70,0 mio €', '20,0 mio €', '14,7 mio €'], 2,
    'Največje obresti = 4,2 / 3,5 = 1,2 mio €; največji dolg = 1,2 / 0,06 = 20 mio €. Omejitvene zaveze tako omejijo zadolženost.'),
  Q('i3982af3e3f', 'Podjetje ima 180 mio € finančnega dolga, 40 mio € obveznosti iz najemov in 25 mio delnic. Delež dolga merimo kot (dolg + najemi) / (dolg + najemi + tržna kapitalizacija). Kolikšen je delež, ko tečaj zraste z 32 € na 40 €?', [
    '21,6 %', '15,3 %', '22,0 %', '18,0 %'], 3,
    'Kapitalizacija = 25 · 40 = 1 000 mio €; delež = 220 / 1 220 = 18,0 % (pri 32 € je bil 21,6 %). Delež pade, čeprav se dolg ni spremenil.'),
  Q('icf8926020a', 'Podjetje brez dolga ima 10 mio delnic po 25 € in EBIT 12 mio €; davčna stopnja je 22 %. Najame 30 mio € posojila po 5 % in z njim odkupi delnice po 25 €. Kolikšen je čisti dobiček na delnico (EPS) po odkupu, če se EBIT ne spremeni?', [
    '0,931 €', '0,936 €', '1,064 €', '0,819 €'], 0,
    'Obresti 1,5 mio €; čisti dobiček = (12 − 1,5) · 0,78 = 8,19 mio €; odkupijo 1,2 mio delnic, ostane 8,8 mio; EPS = 0,931 € (prej 0,936 €). EPS pade, ker je donos na ceno delnice (3,74 %) nižji od obrestne mere po davkih (3,9 %).'),
  Q('i556c7e8361', 'Podjetji Gaber in Javor imata vsako 40 mio € dolga po 5 %. Gaber ima dovolj obdavčljivega dobička (davčna stopnja 22 %), Javor ima prenesene davčne izgube in davka še nekaj let ne bo plačevalo. Koliko letnega davčnega prihranka zaradi obresti ima vsako?', [
    '440 000 € Gaber in 440 000 € Javor',
    '2 000 000 € Gaber in 0 € Javor',
    '440 000 € Gaber in 0 € Javor',
    '1 560 000 € Gaber in 2 000 000 € Javor'], 2,
    'Obresti so 2 mio € na leto; Gaber prihrani 0,22 · 2 mio = 440 000 €. Javor davka ne plačuje, zato mu obresti davka ne znižajo: davčni ščit je zanj (vsaj začasno) brez vrednosti.'),
];

/* ============ DIVIDENDNA POLITIKA V PRAKSI - teorija ============ */
const dividendeT = [
  Q('i68eb893c01', 'Kako se izplačila lastnikom velikih podjetij v ZDA v zadnjih letih razlikujejo od evropskih?', [
    'V ZDA večino dobička izplačajo kot dividende, v Evropi ga zadržijo',
    'Skupni delež izplačil je podoben, v ZDA prevladujejo odkupi, v Evropi dividende',
    'V Evropi odkupi lastnih delnic niso dovoljeni, zato so vsa izplačila dividende',
    'V ZDA podjetja lastnikom izplačajo bistveno manjši del dobička kot v Evropi'], 1,
    'Velika podjetja na obeh straneh izplačajo velik del dobička. Razlika je v obliki: v ZDA so odkupi lastnih delnic večina izplačil, v Evropi prevladujejo dividende.'),
  Q('i2fea1fe084', 'Delež podjetij, ki izplačujejo dividende, je v ZDA in Evropi dolgo upadal. Katera podjetja dividende izplačujejo najpogosteje?', [
    'Velika, dobičkonosna in zrela podjetja',
    'Majhna, hitro rastoča tehnološka podjetja',
    'Podjetja z izgubo, ki želijo pomiriti delničarje',
    'Podjetja tik pred prvo javno ponudbo delnic'], 0,
    'Dividende izplačujejo predvsem podjetja s stabilnim dobičkom in malo rastnimi priložnostmi. Mlada rastoča podjetja denar potrebujejo za naložbe.'),
  Q('i7b11a2257f', 'Dobiček podjetja letos poskoči za 40 %, uprava pa ni prepričana, da bo tako ostalo. Kaj bo storila, če sledi praksi glajenja dividend?', [
    'Dividendo zviša za 40 %, da ohrani enak delež izplačila',
    'Dividendo zniža, ker bo dobiček prihodnje leto verjetno padel',
    'Ves dobiček zadrži, redno dividendo pa ukine',
    'Redno dividendo zviša le malo ali izplača enkratno dodatno izplačilo'], 3,
    'Podjetja dividendo zvišajo le, če verjamejo, da jo bodo lahko ohranila. Začasen presežek raje izplačajo kot dodatno dividendo ali z odkupom, da ne ustvarijo trajnega pričakovanja.'),
  Q('i5b816524ca', 'Podjetje v slabem letu raje odloži del naložb ali se zadolži, kot da bi znižalo dividendo. Zakaj?', [
    'Ker je znižanje dividende po predpisih o družbah prepovedano',
    'Ker je dolg v vsakem primeru cenejši od zadržanega dobička',
    'Ker trg znižanje razume kot slab signal o prihodnjih dobičkih',
    'Ker imajo delničarji do dividende pogodbeno terjatev kot upniki'], 2,
    'Ob asimetriji informacij je sprememba dividende signal. Znižanje sporoča, da uprava ne pričakuje okrevanja, zato tečaj običajno močno pade.'),
  Q('i7512ec4753', 'Podjetje je prodalo poslovno enoto in ima enkraten presežek denarja. Kako ga lastnikom izplača, ne da bi ustvarilo pričakovanja za prihodnja leta?', [
    'Z odkupom lastnih delnic ali enkratno posebno dividendo',
    'S trajnim zvišanjem redne dividende na delnico',
    'Z zvišanjem ciljnega deleža izplačila za vsa prihodnja leta',
    'Z izdajo novih delnic obstoječim delničarjem'], 0,
    'Odkup in posebna dividenda nista obljuba za prihodnost. Zvišanje redne dividende pa trg razume kot trajno.'),
  Q('ica1f54bb5a', 'Uprava napove velik odkup lastnih delnic, čeprav se mora zanj zadolžiti. Kaj s tem najverjetneje sporoča trgu?', [
    'Da pričakuje padec dobičkov',
    'Da namerava izdati nove delnice',
    'Da bo prihodnje leto ukinila dividende',
    'Da meni, da so delnice podcenjene'], 3,
    'Uprava, ki ima boljše informacije, kupuje delnice, ko meni, da so poceni. Trg zato napoved odkupa pogosto razume kot dober signal.'),
  Q('ifcb7620f7f', 'Kaj velja za izbiro med dividendo in odkupom lastnih delnic?', [
    'Odkup lastnih delnic ustvari vrednost za lastnike, dividenda pa jo uniči',
    'Oblika vpliva na prožnost, signal in davke, ne na višino izplačila',
    'Dividenda je vedno davčno ugodnejša od odkupa lastnih delnic',
    'Odkup ni izplačilo lastnikom, ker denar ostane v podjetju'], 1,
    'Oba načina lastnikom izplačata prosti denarni tok. Razlikujeta se po tem, ali ustvarita pričakovanje (dividenda), kaj sporočata in kako sta obdavčena.'),
  Q('i2ecfc2d53c', 'Podjetje izplača ves dobiček, nato pa za nove naložbe izda delnice. Po kateri razlagi dividende v takem primeru zmanjšajo vrednost?', [
    'Dividende so gotovejše od kapitalskih dobičkov, zato jih vlagatelji cenijo',
    'Visoka izplačila zmanjšajo stroške agentov, ker je manj prostega denarja',
    'Zunanji viri so zaradi stroškov izdaje dražji od zadržanega dobička',
    'Vlagatelji izberejo podjetje po svojih preferencah glede dividend'], 2,
    'Zadržani dobiček nima stroškov izdaje. Če podjetje izplača dobiček in nato zbira nov lastniški kapital, plača stroške izdaje, kar zmanjša vrednost.'),
  Q('i6492640d12', 'Kateremu podjetju najbolj ustreza politika nizke redne dividende z dodatnimi izplačili v dobrih letih?', [
    'Podjetju s stabilnimi dobički in malo naložbami',
    'Zagonskemu podjetju, ki še nima dobička',
    'Podjetju, ki želi, da dividenda vedno natančno sledi dobičku',
    'Podjetju z močno cikličnimi dobički, ki želi stabilno osnovo'], 3,
    'Nizko redno dividendo lahko izplača tudi v slabih letih, presežke dobrih let pa izplača kot dodatno dividendo. Tako se izogne znižanjem redne dividende.'),
  Q('i46a151b026', 'Pri poravnavi poslov T+2 je presečni dan (dan zapisa) v ponedeljek, 14. junija. Kateri je dan brez dividende, če so delovni dnevi od ponedeljka do petka?', [
    'Ponedeljek, 14. junija',
    'Četrtek, 10. junija',
    'Petek, 11. junija',
    'Torek, 15. junija'], 2,
    'Pri T+2 je dan brez dividende en delovni dan pred presečnim dnem. Kdor kupi v petek, je v delniški knjigi šele v torek, zato dividende ne dobi.'),
];

/* ============ DIVIDENDNA POLITIKA - računske ============ */
const dividendeR = [
  Q('i9a5cc29456', 'Podjetje ima 80 mio € čistega dobička, izplača 46 mio € dividend in za 22 mio € odkupi lastne delnice. Kolikšen je skupni delež izplačila čistega dobička lastnikom?', [
    '57,5 %', '27,5 %', '85,0 %', '68,0 %'], 2,
    'Skupna izplačila = 46 + 22 = 68 mio €; delež = 68 / 80 = 85,0 %. Samo dividende bi pomenile 57,5 %.'),
  Q('if24188ad57', 'Podjetje ima 80 mio € čistega dobička, lastnikom pa izplača 46 mio € dividend in 22 mio € prek odkupa lastnih delnic. Kolikšen delež vseh izplačil lastnikom predstavljajo odkupi?', [
    '32,4 %', '27,5 %', '47,8 %', '67,6 %'], 0,
    'Odkupi / vsa izplačila = 22 / 68 = 32,4 %. Delež 27,5 % bi dobili, če bi odkupe delili s čistim dobičkom.'),
  Q('i8adc5b6f56', 'Podjetje ima 40 mio delnic po 25 €. V zadnjem letu izplača 46 mio € dividend in 22 mio € nameni odkupu lastnih delnic. Kolikšna je skupna donosnost izplačil (dividende in odkupi glede na tržno kapitalizacijo)?', [
    '4,6 %', '6,8 %', '2,2 %', '0,7 %'], 1,
    'Tržna kapitalizacija = 40 · 25 = 1 000 mio €; skupna donosnost izplačil = 68 / 1 000 = 6,8 % (dividendna donosnost sama 4,6 %).'),
  Q('id53c330069', 'Vlagatelj ima 300 000 od 12 mio delnic podjetja. Podjetje odkupi 1,5 mio delnic, vlagatelj svojih ne proda. Kolikšen je njegov lastniški delež po odkupu?', [
    '2,50 %', '2,22 %', '3,00 %', '2,86 %'], 3,
    'V obtoku ostane 10,5 mio delnic; delež = 0,3 / 10,5 = 2,86 % (prej 2,50 %). Delničar, ki ne proda, ob odkupu poveča svoj delež.'),
  Q('i6e54239531', 'Podjetje ima ciljni delež izplačila 40 % dobička. Lani je izplačalo 1,20 € dividende na delnico, letos je EPS 4,00 €. Dividendo vsako leto prilagodi le za polovico razlike med ciljno dividendo in lansko dividendo. Kolikšna je letošnja dividenda?', [
    '1,40 €', '1,60 €', '1,20 €', '2,00 €'], 0,
    'Ciljna dividenda = 0,4 · 4,00 = 1,60 €; razlika do lanske 0,40 €, polovica 0,20 €; dividenda = 1,20 + 0,20 = 1,40 €. Tako podjetje dividendo gladi.'),
  Q('i77a280af3e', 'Podjetje ima 10 mio delnic po 40 € in 20 mio € čistega dobička, ki vključuje obresti na 30 mio € denarja (3 % letno pred davki). Davčna stopnja je 22 %. Z vsem tem denarjem odkupi delnice po 40 €. Kolikšen je čisti dobiček na delnico (EPS) po odkupu?', [
    '2,16 €', '2,00 €', '2,09 €', '2,06 €'], 2,
    'Odkupi 0,75 mio delnic, ostane 9,25 mio. Izgubi obresti po davkih 30 · 0,03 · 0,78 = 0,702 mio €; čisti dobiček 19,298 mio €; EPS = 19,298 / 9,25 = 2,09 € (prej 2,00 €).'),
  Q('i381df55557', 'Podjetje ima 50 mio € čistega dobička in 45 mio € načrtovanih naložb; ciljna struktura je 40 % dolga in 60 % lastniškega kapitala. Kot redno dividendo izplača 40 % čistega dobička, preostanek, ki ga po politiki preostalega dobička ne potrebuje za naložbe, pa nameni odkupu lastnih delnic. Koliko nameni odkupu?', [
    '23 mio €', '12 mio €', '0 €', '3 mio €'], 3,
    'Lastniški del naložb = 0,6 · 45 = 27 mio €; za izplačila ostane 50 − 27 = 23 mio €. Dividenda 0,4 · 50 = 20 mio €, za odkup ostanejo 3 mio €.'),
  Q('i7d13096313', 'Delničar ima 1 000 delnic po 60 €. Podjetje izplača 2,40 € dividende na delnico, delničar pa celotno dividendo takoj vloži v nakup delnic po teoretičnem tečaju na dan brez dividende. Koliko delnic kupi (popoln trg, brez davkov in stroškov)?', [
    '40,00 delnic', '41,67 delnic', '24,00 delnic', '43,48 delnic'], 1,
    'Tečaj pade na 60 − 2,40 = 57,60 €; za 2 400 € kupi 2 400 / 57,60 = 41,67 delnice. Premoženje ostane 60 000 €, kot bi bilo brez dividende.'),
];

/* ============ OBRATNI KAPITAL - teorija ============ */
const obratniT = [
  Q('i770b62a979', 'Kje je optimalni obseg denarja C*?', [
    'Pri obsegu, kjer so oportunitetni stroški držanja denarja enaki nič',
    'Pri obsegu, ki pokrije vse načrtovane odlive celega prihodnjega leta',
    'Pri obsegu, kjer so transakcijski stroški prodaje naložb najvišji',
    'Kjer je vsota oportunitetnih in transakcijskih stroškov najnižja'], 3,
    'Več denarja pomeni več izgubljenega donosa (oportunitetni stroški rastejo), a redkejše prodaje naložb (transakcijski stroški padajo). Optimum je pri najnižjih skupnih stroških.'),
  Q('i297e3c54a5', 'Obrestne mere za kratkoročne depozite in zakladne menice se zvišajo. Kaj se ob drugih enakih pogojih zgodi z optimalnim obsegom denarja na računu?', [
    'Zmanjša se, ker je držanje denarja dražje',
    'Poveča se, ker so naložbe bolj tvegane',
    'Ne spremeni se, ker ga določajo le plačila',
    'Poveča se, ker se transakcijski stroški znižajo'], 0,
    'Višja obrestna mera poveča izgubljeni donos vsakega evra na računu. Krivulja oportunitetnih stroškov postane strmejša, zato je C* nižji.'),
  Q('i528c9a98c1', 'Banka podraži vsako prodajo kratkoročnih finančnih naložb. Kaj se zgodi z optimalnim obsegom denarja?', [
    'Zmanjša se, ker so naložbe manj donosne',
    'Poveča se, ker se splača redkeje prodajati naložbe',
    'Ne spremeni se, ker gre za strošek banke',
    'Pade na nič, ker podjetje naložb ne bo več prodajalo'], 1,
    'Višji transakcijski stroški povečajo korist večjega stanja denarja (manj prodaj). Optimum se premakne k večjemu obsegu.'),
  Q('i1116c96fb2', 'Kje je optimalni obseg terjatev do kupcev T*?', [
    'Kjer so terjatve enake nič, ker takrat v njih ni vezanega denarja',
    'Kjer so slabe terjatve najmanjše, ne glede na obseg prodaje',
    'Kjer se dodatni strošek terjatev izenači z dodatno koristjo prodaje',
    'Kjer je prodaja na kredit največja, ne glede na stroške terjatev'], 2,
    'Ohlapnejša politika poveča prodajo (manj izgubljene prodaje), a tudi stroške financiranja, slabih terjatev in upravljanja. Optimum je, kjer se mejni strošek in mejna korist izenačita.'),
  Q('iad1aa7d721', 'Kateri strošek se z ohlapnejšo kreditno politiko (večjim obsegom terjatev) ZMANJŠA?', [
    'Strošek financiranja terjatev do kupcev',
    'Strošek odpisov slabih terjatev kupcev',
    'Strošek upravljanja in izterjave terjatev',
    'Oportunitetni strošek izgubljene prodaje'], 3,
    'Ohlapnejša politika pritegne kupce, ki bi sicer kupili drugje, zato je izgubljene prodaje manj. Vsi stroški držanja terjatev pa se povečajo.'),
  Q('i094ac73d7f', 'Kupec zamuja s plačilom 20 dni. Kateri vrstni red ukrepov izterjave je običajen?', [
    'Opomin, telefonski dogovor o poplačilu, nato agencija ali sodišče',
    'Sodišče, nato opomin in nazadnje telefonski dogovor',
    'Takojšnja izterjava prek agencije, ker zamuda pomeni slabo terjatev',
    'Odpis terjatve, nato opomin in dogovor s kupcem'], 0,
    'Izterjava poteka postopno od najcenejših ukrepov, ki ohranijo odnos s kupcem, do dražjih: opomin, osebni stik in dogovor, šele nato posrednik ali pravna sredstva.'),
  Q('i83a4f17024', 'Kaj je značilno za obratni faktoring?', [
    'Dobavitelj proda vse svoje terjatve faktorju po lastni boniteti',
    'Kupec dobaviteljem omogoči zgodnje plačilo prek banke po svoji boniteti',
    'Kupec dobavitelju plača pozneje in mu zato zaračuna obresti',
    'Banka kupi zaloge kupca in mu jih da v najem'], 1,
    'Pri obratnem faktoringu pobudo da kupec: banka ali platforma dobavitelju plača račun prej, strošek pa temelji na tveganju kupca, ki je navadno manjše.'),
  Q('if0e6aaf99e', 'Majhen dobavitelj velike trgovske verige ima slabo boniteto. Zakaj mu obratni faktoring prek kupca ponuja cenejši denar kot navaden faktoring?', [
    'Ker obratni faktoring po predpisih ni obdavčen z davkom',
    'Ker banka pri njem ne zaračuna obresti, temveč le provizijo',
    'Ker banka tveganje oceni po boniteti kupca, ne dobavitelja',
    'Ker je pri njem rok plačila vedno krajši od deset dni'], 2,
    'Banka bo poplačana od kupca, zato zahteva donosnost, ki ustreza tveganju kupca. Če je kupec boljši dolžnik od dobavitelja, je denar za dobavitelja cenejši.'),
  Q('i917b3948d5', 'Kaj so dinamični diskonti?', [
    'Popust, ki ga dobavitelj določi enkrat letno za vse kupce',
    'Zamudne obresti, ki rastejo s številom dni zamude',
    'Diskontna stopnja, ki sledi obrestnim meram centralne banke',
    'Popust za predčasno plačilo, ki se sproti prilagaja dnevom do zapadlosti'], 3,
    'Pri dinamičnih diskontih kupec plača račun prej z lastnim denarjem, popust pa je odvisen od tega, koliko dni pred zapadlostjo plača.'),
  Q('ib69ba6a116', 'Kako kupec presodi, ali naj izkoristi ponudbo dinamičnih diskontov in plača račun prej?', [
    'Efektivno letno donosnost popusta primerja z donosom ali stroškom svojega denarja',
    'Višino popusta v odstotkih primerja z letno stopnjo inflacije',
    'Popust izkoristi vedno, ker vsak popust zmanjša stroške nabave',
    'Popusta ne izkoristi nikoli, ker plačilo prej podaljša obrat denarja'], 0,
    'Popust preračunamo v letno (efektivno) obrestno mero in jo primerjamo z donosom, ki bi ga denar prinesel drugje, ali s stroškom posojila, s katerim bi plačal prej.'),
  Q('iaa7c09fd3e', 'Kaj takojšnja plačila pomenijo za upravljanje z denarjem?', [
    'Podjetje mora imeti na računu večjo varnostno rezervo denarja',
    'Denar od kupcev pride v sekundah vse dni, zato je krajši čas vezan',
    'Plačila potekajo le v delovnem času banke in ob delovnih dneh',
    'Kupci lahko vsako plačilo brez razloga prekličejo v 30 dneh'], 1,
    'Takojšnja plačila skrajšajo čas med plačilom kupca in razpoložljivim denarjem. Podjetje zato potrebuje manj denarja na računu.'),
  Q('if21aee5e0d', 'Podjetje ima račune pri štirih bankah. Kaj mu omogoča odprto bančništvo?', [
    'Brezplačno posojilo pri vseh štirih bankah hkrati',
    'Samodejno združitev vseh štirih računov v en sam račun',
    'Sprotni pregled stanj in tokov vseh računov na enem mestu',
    'Odprtje novega računa brez preverjanja identitete lastnika'], 2,
    'Odprto bančništvo prek standardiziranih vmesnikov poveže podatke vseh računov. Finančnik vidi celotno likvidnost sproti, kar izboljša načrt denarnih tokov.'),
  Q('i90cf215d42', 'Po čem se obnavljajoče se posojilo (revolving) razlikuje od navadnega kratkoročnega posojila?', [
    'Za nečrpani del ne plača ničesar, za črpani pa le provizijo',
    'Odobri ga lahko le javna razvojna banka, ne poslovna',
    'Vedno je dolgoročno, z rokom vračila nad deset let',
    'Ob dospetju se samodejno obnovi, če so pogoji izpolnjeni'], 3,
    'Revolving posojilo se ob dospetju obnovi brez nove odobritve, če podjetje izpolnjuje pogoje. Podobno kot kreditna linija je hitro in prilagodljivo.'),
];

/* ============ OBRATNI KAPITAL - računske ============ */
const KP = 'Proizvajalec akustičnih plošč primerja kreditni politiki. Sedanja: pogoji 1/10 neto 30, prodaja 12 mio €, kupci plačajo 50 % 10. dan (s popustom), 45 % 30. dan in 5 % 70. dan, slabe terjatve 1 % prodaje. Nova: pogoji 2/15 neto 45, prodaja 14,4 mio €, 60 % 15. dan (s popustom), 30 % 45. dan, 10 % 80. dan, slabe terjatve 2,5 % prodaje. Popust pripada samo kupcem, ki plačajo do roka za popust; delež plačil se nanaša na prodajo brez slabih terjatev. Spremenljivi stroški so 70 % prodaje, strošek financiranja terjatev 9 % letno se računa od spremenljivih stroškov, vezanih v terjatvah, leto ima 365 dni, davčna stopnja je 22 %.';
const obratniR = [
  Q('if4cd6de430', 'Podjetje ima kreditno linijo 500 000 € za eno leto: obrestna mera 7 % letno za črpani znesek, provizija 0,4 % letno za nečrpani del, minimalno stanje na računu 12 % črpanega zneska. Na računu že ima 20 000 €, ki štejejo v minimalno stanje. Vse leto črpa 300 000 €. Kolikšna je dejanska obrestna mera (DOM)?', [
    '7,39 %', '7,27 %', '8,26 %', '7,68 %'], 3,
    'Obresti 21 000 € + provizija 0,004 · 200 000 = 800 €. Dodatno mora držati 36 000 − 20 000 = 16 000 €, na voljo ima 284 000 €. DOM = 21 800 / 284 000 = 7,68 %.'),
  Q('i1569b02041', 'Kreditna linija za 6 mesecev v višini 2 mio €: obrestna mera 6 % letno, provizija 0,5 % letno za nečrpani del, minimalno stanje 10 % črpanega zneska; podjetje na računu nima drugega denarja. Ves čas črpa 1,5 mio €. Kolikšna je letna dejanska obrestna mera (navadni račun, m/n = 12/6)?', [
    '6,85 %', '3,43 %', '6,67 %', '7,04 %'], 0,
    'Obresti 1,5 mio · 0,06 · 0,5 = 45 000 €, provizija 0,5 mio · 0,005 · 0,5 = 1 250 €; na voljo 1,35 mio €. DOM = 46 250 / 1 350 000 · 2 = 6,85 %.'),
  Q('i23e584309a', 'Kreditna linija za 6 mesecev v višini 2 mio €: obrestna mera 6 % letno, provizija 0,5 % letno za nečrpani del, minimalno stanje 10 % črpanega zneska. Na računu podjetje že ima 200 000 €, ki štejejo v minimalno stanje. Ves čas črpa 1,5 mio €. Kolikšna je letna dejanska obrestna mera (m/n = 12/6)?', [
    '6,85 %', '6,17 %', '6,00 %', '6,33 %'], 1,
    'Zahtevano stanje 150 000 € je že pokrito, zato ima na voljo vseh 1,5 mio €. DOM = (45 000 + 1 250) / 1 500 000 · 2 = 6,17 %: ceno zviša le provizija.'),
  Q('i1331ccb5ea', KP + ' Koliko znašajo letni stroški financiranja terjatev pri NOVI politiki?', [
    '108 296 €', '76 860 €', '75 807 €', '111 846 €'], 2,
    'Povprečni dnevi vezave = 0,6 · 15 + 0,3 · 45 + 0,1 · 80 = 30,5 dneva; terjatve = 14,4 mio / 365 · 30,5 = 1 203 288 €; stroški = 1 203 288 · 0,7 · 0,09 = 75 807 €.'),
  Q('i156abd0798', KP + ' Za koliko se spremeni čisti dobiček, če podjetje preide na novo politiko?', [
    '+340 680 €', '+452 930 €', '+262 829 €', '+265 730 €'], 3,
    'Sedanja: popusti 59 400, financiranje 45 567, odpisi 120 000; nova: popusti 168 480, financiranje 75 807, odpisi 360 000. Dobiček pred davki zraste za 340 680 €, čisti za 340 680 · 0,78 = 265 730 €.'),
  Q('ibb1654af7f', 'Nova kreditna politika poveča čisti dobiček za 265 730 € na leto. Prodaja se poveča z 12 mio € na 14,4 mio €, povprečni dnevi vezave terjatev pa z 22 na 30,5 dneva (leto 365 dni). Donosnost naložbe v terjatve je sprememba čistega dobička, deljena s povečanjem terjatev (terjatve = prodaja / 365 · dnevi vezave). Kolikšna je?', [
    '55,4 %', '22,1 %', '79,1 %', '11,1 %'], 0,
    'Terjatve: 12 mio / 365 · 22 = 723 288 € in 14,4 mio / 365 · 30,5 = 1 203 288 €; povečanje 480 000 €. Donosnost = 265 730 / 480 000 = 55,4 %.'),
  Q('ifae0cdaeda', 'Dobavitelj ima do velikega kupca terjatev 100 000 €, ki zapade čez 60 dni. Prek obratnega faktoringa mu banka plača takoj in odšteje obresti 4,5 % letno vnaprej (navadni račun, leto 365 dni). Koliko denarja dobi dobavitelj danes?', [
    '95 500,00 €', '99 260,27 €', '97 520,55 €', '99 250,00 €'], 1,
    'Obresti = 100 000 · 0,045 · 60 / 365 = 739,73 €; dobavitelj dobi 99 260,27 €. Pri navadnem faktoringu po svoji boniteti (npr. 9 % in 1 % provizije) bi dobil le 97 520,55 €.'),
  Q('iaadb6c0ae1', 'Kupec ponudi dobavitelju plačilo računa za 50 000 € 40 dni pred zapadlostjo, če mu dobavitelj odobri popust 0,02 % za vsak dan predčasnega plačila. Leto ima 365 dni. Kolikšna je efektivna letna donosnost (EAR), ki jo kupec zasluži s predčasnim plačilom?', [
    '7,36 %', '7,30 %', '7,60 %', '0,80 %'], 2,
    'Popust = 40 · 0,02 % = 0,8 % (400 €). Na plačanih 99,2 % zasluži 0,8 % v 40 dneh: EAR = (1 + 0,8 / 99,2)^(365/40) − 1 = 7,60 % (LOM 7,36 %).'),
  Q('i5c10c0b7e4', 'Kupci podjetja: 25 % jih plača že v mesecu nakupa in odšteje 2 % popusta, 45 % naslednji mesec, 28 % dva meseca po nakupu, 2 % ne plača nikoli. Prodaja je bila maja 300, junija 340, julija pa 280 tisoč €. Koliko prilivov od kupcev pričakuje podjetje julija?', [
    '307,0 tisoč €', '311,6 tisoč €', '280,0 tisoč €', '305,6 tisoč €'], 3,
    'Julij: 280 · 0,25 · 0,98 = 68,6; junij: 340 · 0,45 = 153,0; maj: 300 · 0,28 = 84,0. Skupaj 305,6 tisoč €.'),
  Q('ie0d42c53f2', 'Prodaja podjetja je 36,5 mio € na leto (leto ima 365 dni). Zaradi takojšnjih plačil kupci denar v povprečju nakažejo 3 dni prej. Podjetje obratni kapital financira s kratkoročnim posojilom po 6 % letno. Koliko stroškov financiranja letno prihrani?', [
    '18 000 €', '300 000 €', '6 000 €', '54 000 €'], 0,
    'Terjatve se zmanjšajo za 36,5 mio / 365 · 3 = 300 000 €; prihranek obresti = 300 000 · 0,06 = 18 000 € na leto.'),
];

/* ============ KARTICE ============ */
const karticeInvesticije = [
  ['NSV (NPV): pravilo odločanja', 'NSV = −I₀ + Σ CFₜ/(1 + r)ᵗ. Neodvisni projekti: sprejmi vse z NSV > 0; izključujoči: najvišja NSV. Meri prirast vrednosti podjetja v €.'],
  ['IRR in njene pasti', 'Stopnja, pri kateri je NSV = 0; sprejmi, če IRR > r. Pasti: reinvestiranje po IRR, napačen izbor med izključujočimi projekti (velikost, časovni razpored), več IRR ob večkratni menjavi predznaka.'],
  ['MIRR (popravljena IRR)', 'MIRR = (FV donosov po WACC / I₀)^(1/n) − 1. Donose obrestuje po WACC do konca projekta; pri IRR > WACC je MIRR nižja od IRR.'],
  ['Indeks donosnosti (PI)', 'PI = SV donosov / I₀. PI > 1 pomeni NSV > 0. Uporaben pri omejenem kapitalu: neodvisne projekte razvrstimo po PI.'],
  ['Doba povračila in diskontirana doba povračila', 'PP: leta do povrnitve izdatka iz nediskontiranih donosov; DPP iz diskontiranih (daljša). Obe prezreta donose po povrnitvi.'],
  ['Enakovredna letna anuiteta (EAA)', 'EAA = NSV / PVIFA(r, n). Izključujoča projekta z različno dobo, ki ju lahko ponavljamo: izberemo višjo EAA.'],
  ['Fisherjeva točka (presečna stopnja)', 'Diskontna stopnja, pri kateri imata izključujoča projekta enako NSV (IRR razlike tokov). Na eni strani NSV izbere en projekt, na drugi drugega; IRR vedno istega.'],
  ['Dodatni (inkrementalni) denarni tokovi', 'Upoštevamo: izdatek s prevozom in montažo, spremembo NWC, oportunitetne stroške, vpliv na druge izdelke, davke, prodajo opreme po davku. Ne upoštevamo nepovratnih stroškov in obresti (so v diskontni stopnji).'],
];
const karticeStrosekKapitala = [
  ['Prelomna točka mejnega stroška kapitala', 'BP = zadržani dobiček / w_E. Do BP lastniški del financira zadržani dobiček, nad njo nove delnice s stroški izdaje, zato WACC skoči.'],
  ['Odloča tveganje, ne vir financiranja', 'Projekt s povprečnim tveganjem primerjamo z WACC, ne z obrestno mero posojila zanj: dolg porabi zmožnost zadolžitve, naslednje naložbe bodo dražje.'],
  ['Zahtevana stopnja donosa (hurdle rate)', 'Podjetja v praksi zahtevajo precej več od WACC: omejeni kadri in viri, preveč optimistične napovedi, vrednost opcije odložitve. WACC je spodnja meja.'],
  ['Beta za podjetje brez dolga', 'Podjetje brez posojil uporabi nezadolženo beto primerljivih podjetij; njihova zadolžena beta vsebuje še finančno tveganje njihovega dolga.'],
];
const karticeSodobno = [
  ['Razredi tveganja projektov', 'Projekte razvrstimo po tveganju (nadomestitev, razširitev, nova dejavnost), vsak razred ima svojo stopnjo: stopničasti približek SML.'],
  ['Notranja (senčna) cena ogljika', 'Cena na tono CO₂, ki jo podjetje pripiše izpustom v denarnih tokovih projekta, tudi če je danes ne plača. Razširjena NSV = NSV + SV koristi izognjenih izpustov. Ni pribitek k WACC.'],
  ['Pasti modelov napovedi', 'Preveliko prilagajanje preteklim podatkom, strukturni prelomi, slaba razložljivost. Model izboljša osnovno napoved; scenarije in odločitev postavi finančnik.'],
  ['Dolina smrti in FFF', 'Zgodnja faza z negativnim denarnim tokom, ko prvi viri pošlejo. Viri: FFF (lastna sredstva, prijatelji, sorodniki, »tepci«), poslovni angeli, javni skladi.'],
  ['Javni v zasebno (public-to-private)', 'Zasebni naložbeni sklad odkupi delnice borzne družbe in jo umakne z borze.'],
  ['Opcija green shoe', 'Ob presežnem vpisu banke pri izdajatelju kupijo do 15 % dodatnih delnic po ceni izdaje.'],
  ['SLL in SLB', 'Trajnostno vezano posojilo ali obveznica: marža oziroma kupon je nižji, če podjetje merljive cilje doseže, in višji, če jih ne. Denar ni namenski. Šibki ali nepreverjeni cilji = zeleno zavajanje.'],
  ['Problem prostega denarnega toka', 'Uprava presežni denar porabi za naložbe z negativno NSV; fiksne obveznosti dolga jo disciplinirajo.'],
  ['Zadolženost po panogah', 'Več dolga: otipljiva sredstva in stabilni tokovi (nepremičnine, energija, telekomunikacije). Malo dolga: neopredmetena sredstva in rast (programska oprema, farmacija).'],
  ['Ciljni delež dolga v praksi', 'Večina podjetij ima prožen ali delno strog cilj; približujejo se mu postopoma zaradi stroškov prilagajanja.'],
  ['Izplačila v Evropi in ZDA', 'Skupni delež izplačil je podoben; v ZDA prevladujejo odkupi lastnih delnic, v Evropi dividende. Dividende podjetja gladijo, odkup ni obljuba za prihodnost.'],
  ['Optimalni obseg denarja C*', 'Najnižja vsota oportunitetnih stroškov (rastejo z obsegom) in transakcijskih stroškov (padajo z obsegom).'],
  ['Optimalni obseg terjatev T*', 'Dodatni strošek držanja terjatev (financiranje, slabe terjatve, upravljanje) = dodatna korist večje prodaje.'],
  ['Obratni faktoring in dinamični diskonti', 'Obratni faktoring: kupec dobaviteljem omogoči zgodnje plačilo prek banke po svoji boniteti. Dinamični diskonti: popust za predčasno plačilo glede na dni do zapadlosti. Presoja: EAR vira proti donosu denarja.'],
  ['DOM kreditne linije', 'DOM = (obresti na črpani znesek + provizija za nečrpani del) / (črpani znesek − dodatni denar za minimalno stanje) · m/n.'],
  ['Kreditna linija in revolving posojilo', 'Linija: limit, obresti za črpani del, provizija za nečrpani. Revolving: ob dospetju se samodejno obnovi, če so pogoji izpolnjeni. Prednosti: hitrost, prilagodljivost.'],
];

module.exports = {
  decks: [
    { id: 'pf1-tveganje-projekta-sodobno', name: 'Analiza tveganja: razredi tveganja, modeli napovedi in cena ogljika', part: 'izpit', tema: 'analiza-tveganja', calc: false, questions: tveganjeT },
    { id: 'pf1-rac-tveganje-ogljik', name: 'Računske: točka preloma cene in notranja cena ogljika', part: 'izpit', tema: 'analiza-tveganja', calc: true, questions: tveganjeR },
    { id: 'pf1-viri-sodobni', name: 'Viri financiranja: faze razvoja, zasebni trgi in trajnostno vezan dolg', part: 'izpit', tema: 'viri-financiranja', calc: false, questions: viriT },
    { id: 'pf1-rac-viri-ipo-slb', name: 'Računske: stroški javne ponudbe in trajnostno vezan dolg', part: 'izpit', tema: 'viri-financiranja', calc: true, questions: viriR },
    { id: 'pf1-struktura-praksa', name: 'Struktura kapitala v praksi: agenti, panoge, države, ciljni delež', part: 'izpit', tema: 'struktura-kapitala', calc: false, questions: strukturaT },
    { id: 'pf1-rac-struktura-tveganje', name: 'Računske: zadolženost, tveganje lastnikov in omejitve dolga', part: 'izpit', tema: 'struktura-kapitala', calc: true, questions: strukturaR },
    { id: 'pf1-dividende-praksa', name: 'Izplačila lastnikom v praksi: glajenje, odkupi, Evropa in ZDA', part: 'izpit', tema: 'dividendna-politika', calc: false, questions: dividendeT },
    { id: 'pf1-rac-izplacila', name: 'Računske: izplačila lastnikom in odkupi lastnih delnic', part: 'izpit', tema: 'dividendna-politika', calc: true, questions: dividendeR },
    { id: 'pf1-obratni-sodobni', name: 'Obratni kapital: optimalni obseg, izterjava, dobavna veriga, digitalna plačila', part: 'izpit', tema: 'obratni-kapital', calc: false, questions: obratniT },
    { id: 'pf1-rac-obratni-linija', name: 'Računske: kreditna linija, kreditna politika in financiranje dobavne verige', part: 'izpit', tema: 'obratni-kapital', calc: true, questions: obratniR },
  ],
  cards: [
    { id: 'pf1-c-investicije', name: 'Investicijski kriteriji in denarni tokovi', part: 'izpit', cards: karticeInvesticije },
    { id: 'pf1-c-strosek-kapitala', name: 'Strošek kapitala v praksi', part: 'izpit', cards: karticeStrosekKapitala },
    { id: 'pf1-c-financne-sodobno', name: 'Tveganje projekta, viri, struktura, izplačila in obratni kapital: sodobne teme', part: 'izpit', cards: karticeSodobno },
  ],
};
