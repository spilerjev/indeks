/* Ekonomika EU in Slovenija - vir: School/.../Ekonomika EU in Slovenija/ZAPISKI.md (P01 Zgodovina EU)
   + EF Zapiski: "1. kolokvij vprašanja in odgovori" (carine, FTA/CU, WTO - preverjeno in preračunano).
   Kolokvij 24. 11. 2026 (APZ + računske naloge), nato delni izpit. */
const { withId } = require('../ids-lib');   // stalni id vprašanja (CLAUDE.md): ne spreminjaj in ne briši
const Q = (q, options, correct, explanation) => ({ q, options, correct, explanation });

const povojna = [
  withId('q1mhg57i', Q('Kaj je temeljni motiv evropskega povezovanja po 2. svetovni vojni?', ['Skupna valuta', 'Trajni mir (in obnova gospodarstva)', 'Konkurenca ZDA', 'Kolonialna politika'], 1,
    'Veriga: uničenje v vojni → potreba po miru in obnovi → gospodarsko povezovanje kot sredstvo za mir.')),
  withId('q1x0ua87', Q('Kaj je politika "siromašenja sosedov" (beggar-thy-neighbour)?', ['Pomoč revnejšim državam', 'Reševanje sebe na račun drugih s carinami, kvotami in devalvacijami (1930-a)', 'Marshallov načrt', 'Skupna kmetijska politika'], 1,
    'Vodila je v propad trgovine, krizo in nacionalizem - eden od vzrokov za 2. svetovno vojno.')),
  withId('qbxv5u1', Q('Kaj je predvideval Morgenthaujev plan (1944)?', ['Obnovo Nemčije', 'Deindustrializacijo Nemčije in njeno spremembo v kmetijsko državo', 'Skupni trg premoga in jekla', 'Ustanovitev NATO'], 1,
    'Zaradi hladne vojne so ga opustili: namesto "nevtralizacije" močna Zahodna Nemčija + evropska integracija.')),
  withId('q100nkvo', Q('Kako se je ravnanje s poražencem po 2. svetovni vojni razlikovalo od Versaillesa (1919)?', ['Ni se razlikovalo', 'Poraženca so vključili (Marshallova pomoč, ESPJ) namesto kaznovali', 'Reparacije so bile še višje', 'Nemčija je bila razdeljena za vedno'], 1,
    'Versailles: vojna krivda, 132 mrd zlatih mark, ozemeljske izgube → hiperinflacija, revanšizem, Hitler. Keynes je to napovedal.')),
  withId('q1qzryhh', Q('Kaj je bil SEV (CMEA, 1949)?', ['Zahodna vojaška zveza', 'Vzhodni (sovjetski) "odgovor" na Marshallov načrt', 'Evropski monetarni sistem', 'Predhodnik OECD'], 1,
    'Svet za medsebojno ekonomsko pomoč.')),
  withId('qso8zh7', Q('Katera institucija je nastala iz Marshallovega načrta in je 1961 postala OECD?', ['EPU', 'OEEC', 'EFTA', 'ESPJ'], 1,
    'OEEC (1948) je koordinirala ameriško pomoč (ZDA so zahtevale skupen dogovor) in spodbujala svobodno trgovino.')),
  withId('qusiyn8', Q('Kateri problem je reševala Evropska plačilna unija (1950-58)?', ['Inflacijo', 'Nekonvertibilnost valut, zaradi katere je trgovina potekala bilateralno', 'Visoke carine', 'Brezposelnost'], 1,
    'Multilateralni kliring: vsaka država je mesečno poravnala le NETO saldo do EPU (delno v zlatu, delno s krediti). Leta 1958 so valute postale konvertibilne.')),
  withId('q1t6ba99', Q('Francija ima do Nemčije primanjkljaj 100, do Italije presežek 100. Koliko plača v sistemu EPU?', ['100', '200', '0', '50'], 2,
    'V EPU se poravna neto saldo do celote: −100 + 100 = 0.')),
  withId('q25rxwv', Q('Katere države so imele v 1950-58 največjo rast?', ['VB in Francija', 'Države, ki so se najbolj odprle trgovini (Z. Nemčija, Italija, Nizozemska)', 'Nevtralne države', 'Vzhodni blok'], 1,
    'VB (usmerjena v Commonwealth) je najbolj zaostajala → liberalizacija lahko spodbuja rast.')),
  withId('q1k51yo6', Q('Kdaj je bil zgrajen Berlinski zid?', ['1948', '13. 8. 1961', '1955', '9. 11. 1989'], 1,
    'Padel je 9. 11. 1989. Blokada Berlina je bila 1948 (zračni most), ZRN in NDR sta nastali 1949.')),
];

const pristopi = [
  withId('quc20c2', Q('Kaj je značilno za FEDERALNI (nadnacionalni) pristop?', ['Države obdržijo vso suverenost', 'Države prenesejo del suverenosti na skupne institucije; odločitve pogosto z večino', 'Odločanje s soglasjem in vetom', 'Primer je EFTA'], 1,
    'Federalni: ESPJ, EGS → EU. Medvladni: OEEC, Svet Evrope, EFTA.')),
  withId('qywdwsv', Q('Katera značilnost NE sodi k federalnemu pristopu evropskega povezovanja?', ['Prenos dela suverenosti na skupno raven', 'Države ohranijo vso suverenost in sodelujejo le medvladno', 'Nadnacionalne institucije', 'Primer je ESPJ z Visoko oblastjo'], 1,
    'Pogosta izpitna tema. Vso suverenost obdržijo države pri medvladnem pristopu.')),
  withId('qekoydj', Q('Kaj je Svet Evrope?', ['Institucija EU, ki sprejema zakonodajo', 'Mednarodna organizacija za človekove pravice (Strasbourg, 46 držav), NI institucija EU', 'Voditelji držav EU', 'Ministri držav EU'], 1,
    'Ustanovljen 5. 5. 1949 (pobuda Churchill), sodni organ ESČP. Svet EU = ministri; Evropski svet = voditelji držav ali vlad.')),
  withId('q1770fn9', Q('Kdo sestavlja Evropski svet in kaj počne?', ['Ministri; sprejema zakonodajo', 'Voditelji držav ali vlad + predsednik + predsednica Komisije; določa politične usmeritve, ne sprejema zakonodaje', '46 držav; človekove pravice', 'Komisarji; izvaja zakonodajo'], 1,
    'Zakonodajo sprejemata Svet EU (ministri) in Evropski parlament.')),
  withId('q16oq7tp', Q('S čim je bila predstavljena ESPJ in kateri dan je danes dan Evrope?', ['Rimsko pogodbo, 25. 3.', 'Schumanovo deklaracijo, 9. 5. 1950', 'Pariško pogodbo, 18. 4.', 'Maastrichtom, 1. 11.'], 1,
    'Robert Schuman, francoski zunanji minister. Pogodba podpisana 18. 4. 1951 v Parizu, veljala 23. 7. 1952 - 23. 7. 2002 (50 let).')),
  withId('q13zc574', Q('Kdo je bil idejni vodja ESPJ in prvi predsednik Visoke oblasti?', ['Robert Schuman', 'Jean Monnet', 'Konrad Adenauer', 'Walter Hallstein'], 1,
    'Jean Monnet (1888-1979). Visoka oblast je bila nadnacionalni organ, predhodnik Evropske komisije.')),
  withId('q1ttz21g', Q('Zakaj ravno premog in jeklo?', ['Ker sta bila poceni', 'Vojna industrija pod skupnim nadzorom → vojna med Francijo in Nemčijo "materialno nemogoča"', 'Zaradi izvoza v ZDA', 'Ker ju ni bilo dovolj'], 1,
    'Ustanoviteljice (6): Francija, Z. Nemčija, Italija, Belgija, Nizozemska, Luksemburg.')),
  withId('qslhm4x', Q('Kdaj je bila podpisana Rimska pogodba (EGS + Euratom) in kdaj je začela veljati?', ['25. 3. 1957; 1. 1. 1958', '18. 4. 1951; 23. 7. 1952', '1. 7. 1967', '7. 2. 1992; 1. 11. 1993'], 0,
    'Obe skupaj = Rimski pogodbi.')),
  withId('qdaf5gh', Q('Od kdaj imamo Evropsko unijo?', ['1958', '1967', '1. 11. 1993 (Maastricht)', '2004'], 2,
    'Maastrichtska pogodba (Pogodba o EU) podpisana 7. 2. 1992. Pogodba o združitvi (1967) je združila institucije ESPJ, Euratoma in EGS.')),
  withId('q1dl8xd', Q('Kaj loči carinsko unijo od področja proste trgovine?', ['Prost pretok delavcev', 'Skupna zunanja carinska tarifa do nečlanic', 'Skupna valuta', 'Harmonizacija politik'], 1,
    'Balassa: FTA → CU (+ skupna zunanja carina) → skupni trg (+ prost pretok faktorjev) → ekonomska unija (+ harmonizacija) → ekonomska in monetarna unija.')),
  withId('q1byjje5', Q('Katera stopnja integracije je notranji (skupni) trg?', ['Prosta trgovina in vsaka članica svoja carina', 'Prosta trgovina + skupna carina', 'Prosta trgovina + skupna carina + prosta trgovina s storitvami in prost pretok faktorjev', 'Skupna valuta'], 2,
    'Štiri svoboščine: blago, storitve, delo/osebe, kapital.')),
  withId('q1rqrljr', Q('Kaj je po Rimski pogodbi OSTALO IZKLJUČENO iz integracije?', ['Carinska unija', 'Skupna kmetijska politika', 'Monetarna unija, zunanja in varnostna politika, neposredni davki, fiskalna politika', 'Prosto gibanje kapitala'], 2,
    'Rimska pogodba je bila ekonomska (skupni trg), ne politična integracija. EMU, SZVP in PNZ je prinesel Maastricht.')),
  withId('qiy6x9d', Q('Katere davke je Rimska pogodba usklajevala?', ['Neposredne (dohodnina)', 'Le posredne (prometni davek, kasneje DDV, trošarine), v obsegu, potrebnem za skupni trg', 'Vse davke', 'Nobenih'], 1,
    'Države še danes same določajo stopnjo DDV (EU predpiše minimalno standardno stopnjo 15 %).')),
  withId('qd21noq', Q('Kdaj je bilo socialno poglavje vključeno v BESEDILO pogodbe?', ['1957', '1989 (Socialna listina)', '1992 (Maastricht)', '1997 (Amsterdam)'], 3,
    '1989 politična izjava (VB ni podpisala); 1992 le protokol zaradi britanskega opt-outa; 1997 Amsterdam po Blairovi opustitvi opt-outa.')),
  withId('q1asszsw', Q('Kdaj je bila dokončana carinska unija EGS?', ['1958', '1. 7. 1968', '1973', '1992'], 1,
    'Carinska unija EGS je bila dokončana 1. 7. 1968, leto in pol pred rokom iz Rimske pogodbe (konec 1969).')),
];

const krogi = [
  withId('q1gdlz8i', Q('Kaj je bila EFTA ob ustanovitvi (1960)?', ['Carinska unija', 'Prostotrgovinsko območje brez skupne zunanje carine, medvladno', 'Monetarna unija', 'Vojaška zveza'], 1,
    'Pobuda VB: obdržala je preferencialno trgovino s Commonwealthom in suverenost. Stockholmska konvencija.')),
  withId('q1pvw40h', Q('Katere so danes članice EFTA?', ['VB, Danska, Norveška', 'Islandija, Lihtenštajn, Norveška, Švica', 'Avstrija, Švedska, Finska', 'Samo Švica'], 1,
    'Ustanoviteljici, ki sta ostali, sta Norveška in Švica.')),
  withId('qemoaiu', Q('Kaj trdi Baldwinova teorija domin?', ['Integracije razpadajo', 'Preferenčno znižanje carin diskriminira nečlanice → njihovi izvozniki lobirajo za vstop → večji blok → še večji pritisk (samookrepljujoč proces)', 'Države izstopajo ena za drugo', 'Carine se zvišujejo'], 1,
    'Primer: VB zaprosi 1961, za njo Danska, Irska, Norveška.')),
  withId('qqxbkcg', Q('Zakaj je de Gaulle dvakrat (1963, 1967) zavrnil VB?', ['Ker VB ni bila demokracija', '"Evropa narodov", VB preveč povezana z ZDA, plačilnobilančne težave, odvisnost od uvoza (nezdružljivo s SKP)', 'Ker VB ni hotela vstopiti', 'Zaradi Norveške'], 1,
    'Po njegovem odstopu (1969) je Pompidou širitev podprl → 1. 1. 1973 VB, Danska, Irska.')),
  withId('q1tlacsl', Q('Zakaj Norveška ni vstopila v EGS leta 1973?', ['EGS jo je zavrnila', 'Državljani so na referendumu (1972) zavrnili pristop', 'De Gaulle je dal veto', 'Ni zaprosila'], 1,
    'Drugič so zavrnili leta 1994 (ribištvo, kmetijstvo, nafta, suverenost).')),
  withId('q1260kcg', Q('Kaj so preostale države EFTA sklenile po širitvi 1973?', ['Vstopile so v EGS', 'Bilateralne sporazume o prosti trgovini z EGS kot celoto (industrijski izdelki)', 'Carinsko unijo z EGS', 'Nič'], 1,
    'Vsaka s Skupnostjo kot celoto, ker je trgovinska politika v njeni pristojnosti. Kroga se zdaj prekrivata.')),
  withId('q1wdzlh', Q('Kaj je bila politika "praznega stola" (1965-66)?', ['Bojkot olimpijskih iger', 'Francija je umaknila predstavnike iz Sveta zaradi predloga o lastnih sredstvih in prehodu na kvalificirano večino', 'Odstop Komisije', 'Izstop VB'], 1,
    'Končal jo je luksemburški kompromis.')),
  withId('q1bwffel', Q('Kaj je prinesel luksemburški kompromis (1966)?', ['Kvalificirano večino', 'Dejansko pravico veta pri "zelo pomembnih nacionalnih interesih"', 'Skupno valuto', 'Širitev'], 1,
    'Vsaka država si sama določi, kaj je pomemben interes → kriza odločanja. Rešila jo je Enotna evropska listina (1986).')),
  withId('q1989v2g', Q('Kaj NI bil ekonomski šok obdobja evropesimizma (1975-86)?', ['Propad Bretton Woodsa', 'Naftna šoka 1973 in 1979', 'Uvedba evra', 'Naraščajoči stroški SKP'], 2,
    'Evro je prišel 1999/2002. Šoki: Bretton Woods, propadel Wernerjev plan, naftna šoka in stagflacija, tehnične ovire, stroški SKP.')),
  withId('i53fbe5734b', Q('Kaj je stagflacija?', ['Visoka rast in nizka inflacija', 'Visoka inflacija in hkrati stagnacija (nizka rast, brezposelnost)', 'Deflacija', 'Hitra rast cen delnic'], 1,
    'Dražja nafta = šok na strani ponudbe; ekspanzivna politika je inflacijo še pospešila.')),
  withId('q1u46c1h', Q('Kateri dogodek je sprožil 2. naftni šok?', ['Jomkipurska vojna', 'Iranska revolucija (padec šaha)', 'Zalivska vojna', 'Razpad SZ'], 1,
    '1. šok (1973): Egipt in Sirija napadeta Izrael, embargo OAPEC, cena nafte se početveri.')),
  withId('q120hmr7', Q('Katera je bila svetla točka obdobja evropesimizma?', ['Politika praznega stola', 'Demokratizacija juga (širitve 1981 Grčija, 1986 Španija in Portugalska) in EMS (1979)', 'Propad Wernerjevega plana', 'Britanski rabat'], 1,
    'Tudi: prve neposredne volitve v EP (1979), ustanovitev Evropskega sveta (1974), proračunski pogodbi, Cassis de Dijon.')),
  withId('q894fmi', Q('Kaj je uvedla sodba Cassis de Dijon (1979)?', ['Skupno carino', 'Načelo vzajemnega priznavanja - izdelek, zakonito proizveden in prodan v eni članici, se sme prodajati v drugih', 'Prepoved alkohola', 'Harmonizacijo vseh standardov'], 1,
    'Nemčija je zahtevala ≥ 25 % alkohola v sadnih likerjih - ukrep z enakim učinkom kot količinska omejitev. Izjeme le iz nujnih razlogov splošnega interesa.')),
  withId('qingh76', Q('Kaj je prinesla Enotna evropska listina (1986, velja 1987)?', ['Evro', 'Območje brez notranjih meja do 31. 12. 1992 (4 svoboščine), kvalificirano večino za enotni trg', 'Širitev na vzhod', 'Socialno listino'], 1,
    'Temelji na Beli knjigi (1985, Cockfield) s ~300 ukrepi. Predsednik Komisije Jacques Delors (1985-95).')),
  withId('q1kngm2y', Q('Kdaj je bila dosežena polna liberalizacija kapitala?', ['1958', '1968', '1. 7. 1990', '1999'], 2,
    'Kapitalske kontrole so se ohranile dlje kot carine (direktiva 1988).')),
  withId('q1ypa0jz', Q('Kam je Delors preusmeril proračunska sredstva?', ['V SKP', 'Iz kmetijstva v strukturne sklade (regionalna in kohezijska politika)', 'V obrambo', 'V raziskave'], 1,
    'Delors I (1988) podvojitev strukturnih skladov; Delors II (1992) Kohezijski sklad za GR, ES, PT, IRL.')),
  withId('q18w830', Q('Kaj vsebuje EEA (1994)?', ['Carinsko unijo in SKP', 'Štiri svoboščine (enotni trg), konkurenco, horizontalne politike - brez SKP, carinske unije in evra', 'Samo prosto trgovino z blagom', 'Skupno valuto'], 1,
    'Danes EU-27 + Norveška, Islandija, Lihtenštajn. Prevzemajo pravo enotnega trga, a o njem ne glasujejo. Švica je EEA zavrnila 1992.')),
  withId('qca94d', Q('Katere države so vstopile leta 1995?', ['VB, DK, IRL', 'Avstrija, Finska, Švedska', 'Španija, Portugalska', 'Norveška, Švica'], 1,
    'EU-15. Učinek domin 2: enotni trg je povzročil odtok TNI iz EFTA.')),
];

const vzhod = [
  withId('q1m00tz', Q('Kdaj je padel Berlinski zid in kdaj sta se združili Nemčiji?', ['9. 11. 1989; 3. 10. 1990', '13. 8. 1961; 1989', '1991; 1992', '9. 11. 1990; 3. 10. 1991'], 0,
    'Konec 1991 razpad SZ. Slovenija razglasi neodvisnost 25. 6. 1991.')),
  withId('q17vbfrw', Q('Kateri so trije kopenhagenski kriteriji (1993)?', ['Inflacija, obresti, dolg', 'Politični (demokracija, pravna država, manjšine), ekonomski (delujoče tržno gospodarstvo), prevzem pravnega reda (acquis)', 'Velikost, BDP, prebivalstvo', 'NATO, evro, schengen'], 1,
    'Madrid 1995 doda upravno sposobnost; EU mora imeti absorpcijsko sposobnost.')),
  withId('q1mb546m', Q('Pomemben kriterij za vključitev v EU je:', ['Članstvo v NATO', 'Delovanje tržnega gospodarstva in sposobnost spoprijeti se s konkurenčnimi pritiski v EU', 'Uvedba evra', 'BDP nad povprečjem EU'], 1,
    'Ekonomski kopenhagenski kriterij.')),
  withId('q1thvhqo', Q('Kdaj je Slovenija postala članica EU?', ['25. 6. 1991', '15. 1. 1992', '1. 5. 2004', '1. 1. 2007'], 2,
    '15. 1. 1992 priznanje; 10. 6. 1996 prošnja in pridružitveni sporazum; 23. 3. 2003 referendum (≈ 89,6 % ZA).')),
  withId('qbidstx', Q('Kaj pomeni "od Kopenhagna do Kopenhagna"?', ['Od ustanovitve do Maastrichta', 'Od odprtja vrat (junij 1993) do zaključka pogajanj z 10 državami (december 2002)', 'Od EFTA do EEA', 'Od SEV do NATO'], 1,
    'Peta širitev 1. 5. 2004 (10 držav) → EU-25; 2007 Bolgarija in Romunija; 2013 Hrvaška.')),
  withId('qzlya5e', Q('Kdaj je VB izstopila iz EU?', ['23. 6. 2016', '31. 1. 2020', '31. 12. 2020', '2019'], 1,
    'Referendum 23. 6. 2016 (51,9 % za izstop); prehodno obdobje do 31. 12. 2020.')),
  withId('qo11zdk', Q('Kateri program predpristopne pomoči je EU uvedla leta 1989?', ['Erasmus', 'Phare', 'Horizon', 'Marshall'], 1,
    'Leta 1990 še EBRD (London).')),
  withId('q10arpjq', Q('Katera država je le POTENCIALNA kandidatka za članstvo?', ['Albanija', 'Ukrajina', 'Kosovo', 'Turčija'], 2,
    'Turčija je kandidatka od 1999 (pogajanja od 2005, zamrznjena od 2018); Ukrajina in Moldavija od 2022.')),
  withId('qg6f1v0', Q('Kaj je pokazal islandski referendum 29. 8. 2026?', ['Islandija vstopa v EU', '52,8 % proti nadaljevanju pristopnih pogajanj', 'Izstop iz EEA', 'Uvedbo evra'], 1,
    'Islandija ostaja v EEA in schengnu; glavni razlog proti je ribištvo.')),
  withId('q10pxaus', Q('Kaj je glavno sporočilo Draghijevega poročila (2024)?', ['EU naj zniža proračun', 'EU zaostaja v produktivnosti in inovacijah; potrebnih ≈ 750-800 mrd € naložb na leto', 'EU naj izstopi iz WTO', 'Evro je treba ukiniti'], 1,
    'Tri področja: inovacijska vrzel, dekarbonizacija + konkurenčnost, varnost in manjša odvisnost.')),
  withId('q1h8g1t8', Q('Kako IMF ocenjuje notranje ovire na enotnem trgu (von der Leyen, 2025)?', ['Ovir ni več', 'Enake 45-odstotni carini za blago in 110-odstotni za storitve', 'Enake 5-odstotni carini', 'Le pri kmetijstvu'], 1,
    'Enotni trg je nedokončan predvsem pri financah, energiji in telekomunikacijah (Lettovo poročilo).')),
];

const integracije = [
  withId('q1d0g52i', Q('Zakaj so v območju proste trgovine potrebna pravila o poreklu blaga?', ['Da bi preprečila uvoz med članicami', 'Da blago iz tretjih držav ne bi vstopalo prek članice z najnižjo carino (trade deflection)', 'Da bi preprečila izvoz v tretje države', 'Da bi preprečila dvojno obdavčitev dobička'], 1,
    'V FTA ima vsaka članica svojo carino do tretjih držav. V carinski uniji pravil o poreklu ne potrebujemo, ker je zunanja carina skupna.')),
  withId('q34cp2x', Q('Kako WTO obravnava regionalne trgovinske sporazume (RTA)?', ['Kot neposredno uporabo načela MFN', 'Kot izjemo od načela nediskriminacije, ki jo člen XXIV GATT pod pogoji dovoljuje', 'Kot kršitev, zaradi katere država izgubi članstvo v WTO', 'Kot sporazume o stabilnosti deviznih tečajev'], 1,
    'Preferencialna liberalizacija je po definiciji diskriminatorna, zato je potrebna izrecna izjema.')),
  withId('q15azxmy', Q('Pod katerimi pogoji WTO dovoli carinsko unijo?', ['Brez pogojev', 'Če zajema bistveno vso medsebojno trgovino, skupna carina do tretjih držav v povprečju ne naraste in se carine odpravijo v razumnem roku', 'Le če jo sklenejo razvite države', 'Le če vključuje vsaj deset držav'], 1,
    'Člen XXIV GATT: integracija ne sme dvigniti zaščite do tretjih držav in mora zajeti skoraj vso medsebojno trgovino.')),
  withId('q1cz07vv', Q('Katera trditev o poglabljanju integracije v EU drži?', ['Maastrichtska pogodba je uvedla tri stebre: skupnosti, skupno zunanjo in varnostno politiko ter pravosodje in notranje zadeve', 'Amsterdamska pogodba je vzpostavila notranji trg', 'Ustavna pogodba je začela veljati leta 2005', 'Carinska unija je bila dokončana leta 1992'], 0,
    'Carinska unija je bila dokončana 1. 7. 1968, notranji trg do konca 1992 (Enotni evropski akt). Ustavna pogodba ni bila ratificirana.')),
  withId('q1l4s717', Q('Kaj je prinesla Lizbonska pogodba?', ['Uvedbo evra', 'Odpravo stebrov, tri kategorije pristojnosti Unije in možnost izstopa iz EU', 'Ustanovitev carinske unije', 'Ustanovitev ESPJ'], 1,
    'Izključne, deljene in podporne pristojnosti; člen 50 o izstopu (uporabilo ga je Združeno kraljestvo).')),
];

const racCarine = [
  withId('qzp3l03', Q('Poljska, jabolka: S = 2P − 2, D = 22 − P, svetovna cena 5 (prosta trgovina, majhna država). Koliko uvozi?', ['9', '17', '0', '14'], 0,
    'Avtarkija: 2P − 2 = 22 − P → P = 8, Q = 14. Pri P = 5: S = 8, D = 17 → uvoz 9.')),
  withId('q1gwus6m', Q('Poljska, jabolka: S = 2P − 2, D = 22 − P; avtarkična cena 8, svetovna cena 5 (prosta trgovina). Za koliko se zmanjša presežek ponudnikov?', ['33', '46,5', '13,5', '24'], 0,
    'Ploščina med P = 5 in 8 levo od ponudbe: (14 + 8)/2 · 3 = 33.')),
  withId('q1tttiiy', Q('Poljska, jabolka: S = 2P − 2, D = 22 − P; cena pade z 8 (avtarkija) na 5 (prosta trgovina). Kolikšen je neto učinek proste trgovine na blaginjo Poljske?', ['+13,5', '+46,5', '−33', '0'], 0,
    'Potrošniki +(14 + 17)/2 · 3 = +46,5, ponudniki −33 → neto +13,5 (= ½ · 9 · 3).')),
  withId('q1uo85xd', Q('Poljska, jabolka: S = 2P − 2, D = 22 − P, svetovna cena 5; 20 % carina dvigne ceno na 6. Koliko carinskega prihodka pobere država?', ['6', '9', '1,5', '18'], 0,
    'Pri P = 6: S = 10, D = 16, uvoz 6; carina 1 na enoto → 6.')),
  withId('q1t3f1qm', Q('Poljska, jabolka: S = 2P − 2, D = 22 − P, svetovna cena 5; 20 % carina dvigne ceno na 6. Kolikšna je mrtva izguba?', ['1,5', '3', '6', '0'], 0,
    'Proizvodni del: ½ · 1 · (10 − 8) = 1; potrošni del: ½ · 1 · (17 − 16) = 0,5 → 1,5.')),
  withId('q49tp1p', Q('EU, kolesarske čelade: S = 5 + 2P, D = 100 − 3P, MFN carina 40 %. Vietnam 10 €, Maroko 12 €. Od kod in koliko EU uvaža pred FTA?', ['Iz Vietnama, 25', 'Iz Maroka, 35', 'Iz Vietnama, 35', 'Iz Maroka, 25'], 0,
    'S carino: Vietnam 14 €, Maroko 16,8 € → Vietnam. Pri P = 14: S = 33, D = 58 → uvoz 25; carinski prihodek 4 · 25 = 100.')),
  withId('q1dhbmu4', Q('EU: S = 5 + 2P, D = 100 − 3P; pred FTA uvaža 25 iz Vietnama po 14 € (s carino). EU sklene FTA z Marokom (Maroko brez carine 12 € < Vietnam 14 €). Kaj se zgodi?', ['Ustvarjanje trgovine 10 in preusmerjanje 25; izguba carin 100', 'Le ustvarjanje trgovine', 'Nič se ne spremeni', 'Uvoz pade'], 0,
    'Pri P = 12: S = 29, D = 64 → uvoz 35 (+10). Celoten prejšnji uvoz se preusmeri od cenejšega Vietnama k Maroku.')),
  withId('q9lz9b', Q('EU: S = 5 + 2P, D = 100 − 3P; FTA z Marokom zniža ceno s 14 na 12 €, uvoz se preusmeri od Vietnama (carinski prihodek 100 izgine). Kolikšen je neto učinek FTA na blaginjo EU?', ['−40', '+122', '−62', '+10'], 0,
    'Potrošniki +(58 + 64)/2 · 2 = +122; ponudniki −(33 + 29)/2 · 2 = −62; carinski prihodki −100 → −40. Preusmerjanje prevlada.')),
];
racCarine.forEach((q) => { q.calc = true; });

const kartice = [
  ['ESPJ', 'Schumanova deklaracija 9. 5. 1950; Pariška pogodba 18. 4. 1951; velja 23. 7. 1952 - 23. 7. 2002; 6 držav; Visoka oblast (Monnet).'],
  ['Rimski pogodbi', 'EGS + Euratom, podpis 25. 3. 1957, velja 1. 1. 1958.'],
  ['Pogodba o združitvi', 'Podpis 1965, velja 1. 7. 1967: enotna Komisija in Svet za ESPJ, Euratom, EGS.'],
  ['Maastricht', 'Podpis 7. 2. 1992, velja 1. 11. 1993 - nastane EU; EMU, SZVP, PNZ (trije stebri).'],
  ['Balassa (5 stopenj)', 'FTA → carinska unija (skupna zunanja carina) → skupni trg (prost pretok faktorjev) → ekonomska unija (harmonizacija) → ekonomska in monetarna unija.'],
  ['Carinska unija EGS', 'Dokončana 1. 7. 1968.'],
  ['OEEC / EPU', 'OEEC 1948 (→ OECD 1961), koordinacija Marshallove pomoči; EPU 1950-58, multilateralni kliring neto saldov.'],
  ['Federalni vs. medvladni', 'Federalni: prenos suverenosti, večina (ESPJ, EGS, EU). Medvladni: soglasje, veto (OEEC, Svet Evrope, EFTA).'],
  ['Trije "sveti"', 'Svet Evrope (ni EU, človekove pravice, 46 držav); Svet EU (ministri, zakonodaja z EP); Evropski svet (voditelji, politične usmeritve).'],
  ['EFTA', '1960 Stockholmska konvencija, pobuda VB, prosta trgovina brez skupne carine. Danes: Islandija, Lihtenštajn, Norveška, Švica.'],
  ['Teorija domin (Baldwin)', 'Preferenčno znižanje carin diskriminira nečlanice → lobiranje za vstop → večji blok → še večji pritisk.'],
  ['Širitve', '1973 VB, DK, IRL; 1981 GR; 1986 ES, PT; 1995 AT, FI, SE; 2004 deset (tudi SLO); 2007 BG, RO; 2013 HR; 2020 izstop VB.'],
  ['De Gaulle', 'Veto na VB 1963 in 1967; politika praznega stola 1965-66 → luksemburški kompromis (dejanski veto).'],
  ['Cassis de Dijon (1979)', 'Načelo vzajemnega priznavanja; temelji na Dassonville (1974); podlaga za novi pristop (1985) in enotni trg.'],
  ['Enotna evropska listina', '1986 (velja 1. 7. 1987): 4 svoboščine do 31. 12. 1992, kvalificirana večina za enotni trg.'],
  ['Bela knjiga (1985)', '"Dokončanje notranjega trga" (Cockfield): ~300 ukrepov proti fizičnim, tehničnim in davčnim oviram.'],
  ['EEA', '1. 1. 1994; enotni trg brez SKP, carinske unije in evra; EU + Norveška, Islandija, Lihtenštajn.'],
  ['Kopenhagenski kriteriji', 'Politični (demokracija, pravna država, manjšine), ekonomski (tržno gospodarstvo, konkurenčni pritisk), acquis.'],
  ['Slovenija in EU', '15. 1. 1992 priznanje; 10. 6. 1996 prošnja + pridružitveni sporazum; 23. 3. 2003 referendum; 1. 5. 2004 članica.'],
  ['Naftna šoka', '1973 jomkipurska vojna, embargo OAPEC (cena ×4); 1979 iranska revolucija → stagflacija.'],
  ['Ustvarjanje vs. preusmerjanje trgovine', 'Ustvarjanje: nov uvoz zaradi nižje cene (+ blaginja). Preusmerjanje: uvoz od cenejše nečlanice k dražji članici (− izgubljene carine).'],
  ['Pravila o poreklu', 'V FTA preprečijo uvoz prek članice z najnižjo carino (trade deflection).'],
];

const v1 = require('./eeu-v1');
const v2 = require('./eeu-v2');
const v3 = require('./eeu-v3');
const p6b = require('./eeu-p6b');
const p7 = require('./eeu-p7');
const maja = require('./eeu-maja');

module.exports = {
  id: 'eeu',
  parts: [
    {
      id: 'k1', name: 'Kolokvij (24. 11.)', type: 'kolokvij', date: '2026-11-24T17:00', signup: '2026-11-22T23:59',
      // Zvočne razlage (NotebookLM iz očiščenih zapiskov; datoteke v docs/podcast/eeu-k1). sec = dolžina v sekundah.
      audio: [
        { id: 'eeu-ep1d', n: 1, title: 'Zgodovina evropskega povezovanja', sub: 'Premog in jeklo za evropski mir', file: 'podcast/eeu-k1/01d-zgodovina-EU.m4a', sec: 1691 },
        { id: 'eeu-ep2c', n: 2, title: 'Nastanek EU, pogodbe, širitve', sub: 'Od ruševin do enotnega evropskega trga', file: 'podcast/eeu-k1/02c-od-EGS-do-EU27.m4a', sec: 909 },
        { id: 'eeu-ep3c', n: 3, title: 'Teorija primerjalnih prednosti', sub: 'Kako primerjalne prednosti poganjajo mednarodno trgovino', file: 'podcast/eeu-k1/03c-primerjalne-prednosti.m4a', sec: 1618 },
        { id: 'eeu-ep4c', n: 4, title: 'Učinki proste mednarodne trgovine', sub: 'Kdo v resnici plača poceni uvoz', file: 'podcast/eeu-k1/04c-prosta-trgovina.m4a', sec: 1027 },
        { id: 'eeu-ep5c', n: 5, title: 'Učinki uvedbe carin in carinska reforma EU', sub: 'Kdo v resnici plača svetovne carine', file: 'podcast/eeu-k1/05c-carine.m4a', sec: 995 },
        { id: 'eeu-ep6c', n: 6, title: 'Preferencialna liberalizacija', sub: 'Zakaj prosta trgovina včasih osiromaši državo', file: 'podcast/eeu-k1/06c-preferencialna-liberalizacija.m4a', sec: 1224 },
        { id: 'eeu-ep7c', n: 7, title: 'Ekonomske integracije in WTO (1. del)', sub: 'VIP klubi svetovne trgovine', file: 'podcast/eeu-k1/07c-integracije-WTO.m4a', sec: 1397 },
        { id: 'eeu-ep8c', n: 8, title: 'Sporazumi pri WTO, GSP, EGP, EFTA, CEFTA (2. del)', sub: 'Zakaj je enotni globalni trg iluzija', file: 'podcast/eeu-k1/08c-sporazumi-EGP-EFTA-CEFTA.m4a', sec: 1895 },
        { id: 'eeu-ep9c', n: 9, title: 'Velikost trga in prihranki obsega: model BE-COMP', sub: 'Brutalna naravna selekcija v evropskem letalstvu', file: 'podcast/eeu-k1/09c-velikost-trga-BE-COMP.m4a', sec: 1083 },
      ],
      notes: {
        file: '2. letnik (2026-27)/1. semester/Ekonomika EU in Slovenija/ZAPISKI.md',
        skip: ['naša seminarska'],
      },
      notesHtml: require('./eeu-pogodbe'),
      decks: [
        { id: 'eeu-povojna', name: 'Povojna Evropa, OEEC in EPU', questions: povojna },
        { id: 'eeu-pristopi', name: 'Pristopi, ESPJ, Rimska pogodba, stopnje integracije', questions: pristopi },
        { id: 'eeu-krogi', name: 'EFTA, širitve, evropesimizem, enotni trg', questions: krogi },
        { id: 'eeu-vzhod', name: 'Padec komunizma, Kopenhagen, širitve po 2004', questions: vzhod },
        { id: 'eeu-integracije', name: 'Integracije in WTO (vaje v slogu kolokvija)', questions: integracije },
        { id: 'eeu-stari', name: 'Vaje v slogu kolokvija (z rešitvami)', questions: require('./eeu-stari') },
        { id: 'eeu-vaje1', name: 'Nastanek EU, pogodbe, širitve', questions: v1.vaje1 },
        { id: 'eeu-mm', name: 'Mednarodna menjava: primerjalne prednosti', questions: v2.mm },
        { id: 'eeu-rac-mm', name: 'Računske: absolutne in relativne prednosti, pokritost uvoza', calc: true, questions: v2.rac },
        { id: 'eeu-mikro', name: 'Mikroekonomska orodja: presežki in prosta trgovina', questions: v2.mikro },
        { id: 'eeu-carine-teorija', name: 'Carine: majhna in velika država', questions: v2.carine },
        { id: 'eeu-integr2', name: 'Stopnje integracije in sporazumi', questions: v2.integr },
        { id: 'eeu-pref', name: 'Preferencialna liberalizacija (Viner)', questions: v2.pref },
        { id: 'eeu-rac-carine', name: 'Računske: prosta trgovina, carine, FTA', calc: true, questions: racCarine },
        { id: 'eeu-rac-v3', name: 'Računske: presežki in svetovna cena', calc: true, questions: v3.racVaje3 },
        { id: 'eeu-rac-v4', name: 'Računske: carine in carinska unija', calc: true, questions: v3.racVaje4 },
        { id: 'eeu-rac-v5', name: 'Računske: ustvarjanje in preusmerjanje trgovine', calc: true, questions: v3.racVaje5 },
        { id: 'eeu-maja', name: 'Dodatna pojasnila: carine in preferencialna liberalizacija', questions: maja.teorija },
        { id: 'eeu-maja-rac', name: 'Računske: prosta trgovina po korakih (MD, XS, presežki)', calc: true, questions: maja.rac },
        { id: 'eeu-pref2', name: 'Partnerica, tretje države in empirija', questions: v3.teorija },
        { id: 'eeu-wto', name: 'Ekonomske integracije in WTO', questions: v3.wto },
        { id: 'eeu-p6b', name: 'Sporazumi pri WTO, GSP, EGP, EFTA, CEFTA (2. del)', questions: p6b },
        { id: 'eeu-p7', name: 'Velikost trga in prihranki obsega: model BE-COMP, politika konkurence', questions: p7 },
      ],
      flashcards: [{ id: 'eeu-c-zgodovina', name: 'Letnice in pojmi', cards: kartice.map(([front, back]) => ({ front, back })) },
        { id: 'eeu-c-vaje1', name: 'EGS, EFTA, pogodbe', cards: v1.kartice.map(([front, back]) => ({ front, back })) },
        { id: 'eeu-c-vaje2', name: 'Mednarodna menjava, carine, integracije', cards: v2.kartice.map(([front, back]) => ({ front, back })) },
        { id: 'eeu-c-v3', name: 'Računske formule, WTO', cards: v3.kartice.map(([front, back]) => ({ front, back })) }],
    },
    // izpitna roka (VIS, 16. 11. 2026); kompletov kolokvija namerno NE deli (delni izpit, odločitev lastnika še odprta)
    { id: 'izpit', name: 'Delni / celotni izpit', type: 'izpit', dates: ['2027-01-27', '2027-02-11'], decks: [
      { id: 'eeu-izpit-stari', name: 'Institucije, EMU, širitve (vaje v slogu izpita)', questions: require('./eeu-izpit') },
      { id: 'eeu-izpiti-2017-2020', name: 'Vaje v slogu celotnega izpita (z rešitvami)', questions: require('./eeu-izpiti') },
    ] },
  ],
};

// Celotni izpit vključuje snov kolokvija, zato so iste zvočne razlage tudi pod Izpitom (enako kot pri Statistični analizi).
module.exports.parts.find((p) => p.id === 'izpit').audio = module.exports.parts.find((p) => p.id === 'k1').audio;

// Dopolnitev (8. 12. 2026): snov po kolokviju (rast, trg dela, pravo in institucije, EMS, EMU, ECB, fiskalna pravila, proračun).
// Zapiski dopolnitve so v data.json dodani na konec zapiskov dela (oznaka <!--dop-->), glej eeu-dop-zapiski.js.
{
  const dop = require('./eeu-dop'), p = module.exports.parts.find((x) => x.id === 'izpit');
  p.decks.push(...dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })));
  p.flashcards = (p.flashcards || []).concat(dop.cards.map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })));
}

// Dopolnitev 2 (16. 12. 2026): SKP, kohezija, kriza evroobmočja, konkurenca, Slovenija, migracije in branje grafov (vir
// eeu-dop2.js, zapiski eeu-dop2-zapiski.js). Domači del iz polja part (izpit; grafi carin in BE-COMP v k1). Delitve k1 v izpit
// namerno ni (odločitev lastnika še odprta).
require('../dop2').attach(module.exports, require('./eeu-dop2'), require('./eeu-dop2-zapiski'), {
  notes: { NOTES_IZPIT: { after: {
    'Skupna kmetijska politika (SKP)': 'Večletni finančni okvir in proračun EU',
    'Kriza evroobmočja in mehanizmi reševanja': 'Fiskalna politika in Pakt stabilnosti in rasti',
    'Politika konkurence in državne pomoči': '$end',
    'Migracijska in azilna politika EU, cilji EU in SURE': 'Prost pretok delavcev in migracije',
  } } },
});

