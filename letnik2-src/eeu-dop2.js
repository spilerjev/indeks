/* Ekonomika EU in Slovenija - dopolnitev (december 2026): SKP in kohezija, kriza evroobmočja, politika konkurence,
   Slovenija v EU, migracijska politika in cilji EU, branje grafov z lastnimi številkami.
   Lastni scenariji z izmišljenimi državami, regijami in podjetji; računske rešitve preračunane v preveri.py.
   id vprašanj dodeli integracija. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

module.exports = {
  decks: [
    // ------------------------------------------------------------------ SKP in kohezija (teorija)
    {
      id: 'eeu-skp-kohezija', name: 'Skupna kmetijska in kohezijska politika', part: 'izpit', tema: 'proracun-vfo', calc: false,
      questions: [
        Q('ibd94232102', 'Kateri sklad financira prvi steber skupne kmetijske politike (neposredna plačila kmetom in tržne ukrepe)?', [
          'Evropski kmetijski sklad za razvoj podeželja (EKSRP)',
          'Evropski sklad za regionalni razvoj (ESRR)',
          'Evropski kmetijski jamstveni sklad (EKJS)',
          'Kohezijski sklad (KS)'], 2,
          'Prvi steber (neposredna plačila, tržni ukrepi) financira EKJS. Drugi steber, razvoj podeželja, financira EKSRP; ESRR in Kohezijski sklad sodita v kohezijsko politiko.'),
        Q('i6f6f856ec8', 'V čem se prvi in drugi steber skupne kmetijske politike razlikujeta pri financiranju?', [
          'Prvi plača v celoti EU, drugega sofinancirajo tudi članice',
          'Prvega sofinancirajo članice, drugega v celoti plača EU',
          'Oba plačujejo le članice same, EU določa samo skupna pravila',
          'Prvega financirajo carine, drugega vir na podlagi DDV'], 0,
          'Neposredna plačila in tržni ukrepi so v celoti breme proračuna EU in se načrtujejo letno. Ukrepi razvoja podeželja so večletni in jih sofinancirajo tudi nacionalni proračuni.'),
        Q('i3ffeb2b10c', 'Kaj NI eden od ciljev skupne kmetijske politike, kot jih je zapisala že Rimska pogodba?', [
          'Povečati produktivnost kmetijstva',
          'Zagotoviti primeren življenjski standard kmetov',
          'Stabilizirati trge kmetijskih proizvodov',
          'Doseči samooskrbo vsake članice posebej'], 3,
          'Pogodbeni cilji so produktivnost, primeren življenjski standard kmečkega prebivalstva, stabilni trgi, zanesljiva oskrba in razumne cene za potrošnike. Zanesljiva oskrba velja za Unijo kot celoto, ne za samooskrbo vsake države.'),
        Q('i94b91fb890', 'Zakaj je zgodnja skupna kmetijska politika z zajamčenimi cenami in intervencijskimi odkupi ustvarjala velike presežke (»gore masla«)?', [
          'Neposredna plačila na hektar so kmete spodbujala k opuščanju pridelave',
          'Zajamčena cena nad tržno je spodbujala proizvodnjo ne glede na povpraševanje',
          'Prosta trgovina v okviru WTO je v EU prinesla preveč poceni uvožene hrane',
          'Obvezna praha je zmanjšala ponudbo, zato so se zaloge kopičile v skladiščih'], 1,
          'Ko je cena zajamčena nad tržno ravnjo, se kmetu splača pridelati več, potrošniki pa po višji ceni kupijo manj. Presežek je odkupila in skladiščila EU, kar je bilo drago in je vodilo v reforme.'),
        Q('ieb2fd783ca', 'Kaj je bistvo razvezave neposrednih plačil od proizvodnje v reformi skupne kmetijske politike leta 2003?', [
          'Kmetijska politika je v celoti prešla v pristojnost članic',
          'Uvedene so bile nove izvozne subvencije za tržne presežke',
          'Plačilo ni več odvisno od tega, koliko kmet pridela',
          'Ukinjen je bil drugi steber, namenjen razvoju podeželja'], 2,
          'Z razvezavo kmet dobi podporo ne glede na količino in vrsto pridelka, zato ga plačilo ne spodbuja k prekomerni pridelavi. Plačilo je bilo vezano na spoštovanje osnovnih pravil (navzkrižna skladnost, danes pogojenost).'),
        Q('i556792b6a4', 'Kaj pomeni pogojenost v skupni kmetijski politiki 2023-2027?', [
          'Plačila dobi le kmet, ki se vključi v vsaj eno prostovoljno ekoshemo',
          'Plačila so odvisna od količine pridelka na hektar zemljišča',
          'Plačila dobijo le kmetije, ki so mlajše od petih let',
          'Polna plačila dobi le kmet, ki spoštuje osnovne predpisane zahteve'], 3,
          'Pogojenost veže plačila na spoštovanje predpisanih zahtev ravnanja in standardov dobrega kmetijskega in okoljskega stanja ter delovnih pravic. Ekosheme so za kmeta prostovoljne in prinašajo dodatno plačilo.'),
        Q('i6ebb115628', 'Kolikšen delež neposrednih plačil mora članica v skupni kmetijski politiki 2023-2027 nameniti vsaj ekoshemam?', [
          '10 %',
          '25 %',
          '35 %',
          '3 %'], 1,
          'Za ekosheme mora članica rezervirati vsaj 25 % neposrednih plačil. 35 % je spodnja meja za okoljske in podnebne ukrepe v razvoju podeželja (EKSRP), 3 % neposrednih plačil pa za mlade kmete.'),
        Q('i9ec198ea0e', 'Kaj je strateški načrt skupne kmetijske politike v obdobju 2023-2027?', [
          'Načrt članice, ki za oba stebra določi ukrepe za skupne cilje EU',
          'Letni proračun kmetijske politike, ki ga sprejmeta Svet in Parlament',
          'Načrt Komisije za enotne odkupne cene žita v celotni EU',
          'Pogodba med posameznim kmetom in agencijo za plačila'], 0,
          'Od 2023 vsaka članica (Belgija po regijah) pripravi en strateški načrt, ki združuje neposredna plačila, tržne ukrepe in razvoj podeželja. Komisija ga odobri, če prispeva k skupnim ciljem.'),
        Q('i737f9eeec6', 'Katera trditev o skupni kmetijski politiki v VFO 2021-2027 drži?', [
          'Večina njenih sredstev gre za razvoj podeželja v drugem stebru',
          'Financira se zunaj proračuna EU s posebno kmetijsko dajatvijo',
          'Ukinjena je bila in nadomeščena s kohezijsko politiko',
          'Ima okrog 387 mrd EUR (tekoče cene), večino v prvem stebru'], 3,
          'Za obdobje 2021-2027 je za SKP namenjenih okrog 387 mrd EUR v tekočih cenah (vključno z delom NGEU); okrog tri četrtine gre za EKJS (neposredna plačila in trg), ostalo za EKSRP.'),
        Q('i0bfb32287f', 'Kateri sklad kohezijske politike 2021-2027 je namenjen predvsem regijam, ki so najbolj odvisne od premoga in drugih ogljično intenzivnih dejavnosti?', [
          'Sklad za pravični prehod',
          'Kohezijski sklad',
          'Evropski socialni sklad plus',
          'Solidarnostni sklad EU'], 0,
          'Sklad za pravični prehod (17,5 mrd EUR v cenah 2018, del iz NGEU) blaži socialne in gospodarske posledice opuščanja premoga in drugih fosilnih dejavnosti. Solidarnostni sklad pomaga ob naravnih nesrečah.'),
        Q('i23aab5f0cb', 'Po katerem kazalniku se regije NUTS 2 v kohezijski politiki 2021-2027 razvrstijo v manj razvite, prehodne in bolj razvite?', [
          'BND na prebivalca celotne države v tekočih cenah',
          'Stopnja brezposelnosti glede na povprečje države',
          'BDP na prebivalca po kupni moči glede na EU-27',
          'Delež kmetijstva v dodani vrednosti regije'], 2,
          'Odločilen je regionalni BDP na prebivalca v standardih kupne moči kot odstotek povprečja EU-27: pod 75 % manj razvita, 75-100 % prehodna, nad 100 % bolj razvita. BND na prebivalca države je merilo za Kohezijski sklad.'),
        Q('i7db960f4e9', 'Kako sta razvrščeni kohezijski regiji Slovenije v obdobju 2021-2027?', [
          'Obe sta prehodni regiji z enako stopnjo sofinanciranja',
          'Vzhodna je manj razvita, zahodna bolj razvita regija',
          'Zahodna je manj razvita, vzhodna pa prehodna regija',
          'Slovenija je ena sama kohezijska regija na ravni države'], 1,
          'Slovenija ima dve regiji NUTS 2: Vzhodna Slovenija (osem statističnih regij) je manj razvita, Zahodna Slovenija (Osrednjeslovenska, Gorenjska, Goriška, Obalno-kraška) pa bolj razvita. Zato se razlikujeta tudi največji stopnji sofinanciranja.'),
        Q('i2c04762373', 'Zakaj je največja stopnja sofinanciranja iz EU v manj razvitih regijah (do 85 %) višja kot v bolj razvitih (do 40 %)?', [
          'Ker manj razvite regije v proračun EU vplačajo sorazmerno več',
          'Ker bolj razvite regije po pravilih ne smejo prejemati ESRR',
          'Ker revnejše regije težje zberejo lastni delež, cilj pa je zbliževanje',
          'Ker tako določa korektivni del Pakta stabilnosti in rasti'], 2,
          'Kohezijska politika zmanjšuje razlike v razvitosti. Revnejše regije in države imajo manj lastnih virov, zato EU krije večji del upravičenih stroškov; bolj razvite regije prav tako prejemajo sredstva, a z večjim lastnim deležem.'),
        Q('i71883ba6f8', 'Kaj zahteva načelo partnerstva v kohezijski politiki?', [
          'Da projekt vedno vključuje partnerje iz vsaj dveh različnih članic',
          'Da pri programih sodelujejo regionalni, lokalni in socialni partnerji',
          'Da vsak evro iz EU država pokrije z enim evrom iz svojega proračuna',
          'Da regija vrne sredstva, če v roku ne doseže 75 % povprečja EU'], 1,
          'Programov ne pripravi le vlada: vključeni morajo biti regionalni in lokalni organi, socialni partnerji in civilna družba, tudi v odborih za spremljanje. Čezmejno sodelovanje je posebna veja (Interreg), ne splošni pogoj.'),
        Q('i63d091ccf7', 'Kaj je Komisija julija 2025 predlagala za VFO 2028-2034 glede kmetijske in kohezijske politike?', [
          'Podvojitev sredstev SKP ob hkratni ukinitvi drugega stebra',
          'Popolno ukinitev kohezije in prenos sredstev v obrambo',
          'Združitev v en sklad, ki ga članice črpajo prek partnerskih načrtov',
          'Sprejem VFO z navadno večino v Svetu namesto s soglasjem'], 2,
          'Predlog združuje sredstva z deljenim upravljanjem (kohezija, SKP, notranje zadeve) v nacionalne in regionalne partnerske načrte. Konec 2026 je to še predlog, o katerem se Svet in Parlament pogajata; VFO se še vedno sprejema soglasno.'),
        Q('iad849bf0c9', 'Kateri sklad kohezijske politike financira predvsem zaposlovanje, izobraževanje in socialno vključevanje?', [
          'Evropski socialni sklad plus (ESS+)',
          'Evropski sklad za regionalni razvoj (ESRR)',
          'Kohezijski sklad (KS)',
          'Evropski kmetijski jamstveni sklad (EKJS)'], 0,
          'ESS+ vlaga v ljudi: zaposljivost, znanje, socialno vključenost. ESRR financira podjetja, inovacije in infrastrukturo v regijah, Kohezijski sklad promet in okolje na ravni države.'),
        Q('i511eadf177', 'Kaj financira Kohezijski sklad?', [
          'Neposredna plačila kmetom v manj razvitih članicah EU in regijah',
          'Vseevropska prometna omrežja in okoljsko infrastrukturo',
          'Plače javnih uslužbencev v manj razvitih regijah',
          'Sheme skrajšanega delovnega časa ob krizah'], 1,
          'Kohezijski sklad je namenjen državam z BND na prebivalca pod 90 % povprečja EU in financira velike projekte prometa (vseevropska omrežja) in okolja. Del sredstev se prenese v Instrument za povezovanje Evrope.'),
      ],
    },

    // ------------------------------------------------------------------ računske: skladi, sofinanciranje, ESM
    {
      id: 'eeu-rac-skladi-esm', name: 'Računske: kategorije regij, sofinanciranje, ekosheme in kapital ESM', part: 'izpit', tema: 'proracun-vfo', calc: true,
      questions: [
        Q('ia24187b783', 'Regija Lunarija (NUTS 2) ima BDP na prebivalca 29 100 SKM (standardov kupne moči), povprečje EU-27 v referenčnem obdobju je 38 800 SKM. Kolikšen je indeks razvitosti in v katero kategorijo kohezijske politike 2021-2027 sodi regija?', [
          '75,0 % - prehodna regija',
          '75,0 % - manj razvita regija',
          '133,3 % - bolj razvita regija',
          '25,0 % - manj razvita regija'], 0,
          'Indeks = 29 100 / 38 800 · 100 = 75,0 %. Manj razvite so regije pod 75 %, zato je Lunarija (natanko 75 %) prehodna regija (75-100 %).'),
        Q('i9926c758ad', 'Regija Orvela (NUTS 2) ima BDP na prebivalca 41 500 SKM (standardov kupne moči), povprečje EU-27 je 38 800 SKM. Kolikšen je indeks in kam sodi regija v kohezijski politiki 2021-2027?', [
          '93,5 % - prehodna regija',
          '107,0 % - prehodna regija',
          '107,0 % - bolj razvita regija',
          '117,0 % - bolj razvita regija'], 2,
          'Indeks = 41 500 / 38 800 · 100 = 107,0 %, kar je nad 100 % povprečja EU-27, torej bolj razvita regija. 93,5 % dobiš, če obrneš ulomek.'),
        Q('i65ee2b2b52', 'Država Valdrija ima BND na prebivalca 31 300 SKM, povprečje EU-27 je 35 600 SKM. Kolikšen je njen indeks in ali je upravičena do Kohezijskega sklada (meja 90 % povprečja)?', [
          '113,7 % - ni upravičena',
          '87,9 % - ni upravičena, ker je nad 75 %',
          '12,1 % - upravičena',
          '87,9 % - upravičena'], 3,
          'Indeks = 31 300 / 35 600 · 100 = 87,9 %. Za Kohezijski sklad šteje meja 90 % BND na prebivalca na ravni države; meja 75 % velja za regije pri ESRR in ESS+.'),
        Q('iafd8930a83', 'Projekt čistilne naprave v manj razviti regiji ima upravičene stroške 4,0 mio EUR, največja stopnja sofinanciranja iz EU je 85 %. Koliko mora najmanj prispevati domači (nacionalni ali lastni) vir?', [
          '3,40 mio EUR',
          '0,60 mio EUR',
          '2,40 mio EUR',
          '1,60 mio EUR'], 1,
          'Delež EU = 0,85 · 4,0 = 3,40 mio EUR; domači delež = 4,0 − 3,40 = 0,60 mio EUR. 2,40 mio bi bil domači delež pri 40-odstotni stopnji, 1,60 mio pa delež EU pri tej stopnji.'),
        Q('ibdb1aef25f', 'Občina v bolj razviti regiji želi za kolesarske poti dobiti 1,2 mio EUR iz ESRR, največja stopnja sofinanciranja iz EU je 40 %. Kolikšni morajo biti najmanj skupni upravičeni stroški projekta?', [
          '2,00 mio EUR',
          '0,48 mio EUR',
          '3,00 mio EUR',
          '1,68 mio EUR'], 2,
          'Delež EU je največ 40 % stroškov, zato stroški ≥ 1,2 / 0,40 = 3,00 mio EUR (domači delež 1,80 mio). 0,48 mio dobiš z množenjem namesto deljenjem, 2,00 mio z deljenjem s 60 %.'),
        Q('i34af2d744a', 'Država ima manj razvito regijo Vzhod (največje sofinanciranje EU 85 %) in bolj razvito regijo Zahod (40 %). Program digitalizacije šol stane 6 mio EUR na Vzhodu in 4 mio EUR na Zahodu. Koliko lahko največ prispeva EU?', [
          '6,25 mio EUR',
          '8,50 mio EUR',
          '4,00 mio EUR',
          '6,70 mio EUR'], 3,
          'EU = 0,85 · 6 + 0,40 · 4 = 5,10 + 1,60 = 6,70 mio EUR. 6,25 mio je napačno povprečje stopenj (62,5 % · 10), 8,50 mio pa 85 % celote.'),
        Q('ib11c32f17e', 'Država Feralija ima v mehanizmu ESM-tipa ključ za kapital 3,5 %. Skupni vpisani kapital mehanizma je 700 mrd EUR, od tega 80 mrd EUR vplačanega in 620 mrd EUR vpoklicljivega. Koliko vpoklicljivega kapitala odpade na Feralijo?', [
          '21,7 mrd EUR',
          '24,5 mrd EUR',
          '2,8 mrd EUR',
          '28,0 mrd EUR'], 0,
          'Vpoklicljivi del = 0,035 · 620 = 21,7 mrd EUR. Ves vpisani kapital Feralije je 0,035 · 700 = 24,5 mrd EUR, od tega vplačani 0,035 · 80 = 2,8 mrd EUR.'),
        Q('ie5188ad211', 'Poenostavljen ključ za kapital mehanizma pomoči je 50 % delež države v prebivalstvu evroobmočja + 50 % delež v BDP. Država Tarsija ima 1,2 % prebivalstva in 0,9 % BDP, skupni vpisani kapital je 700 mrd EUR. Koliko kapitala vpiše Tarsija?', [
          '8,40 mrd EUR',
          '7,35 mrd EUR',
          '6,30 mrd EUR',
          '0,84 mrd EUR'], 1,
          'Ključ = 0,5 · 1,2 + 0,5 · 0,9 = 1,05 %; kapital = 0,0105 · 700 = 7,35 mrd EUR. Samo prebivalstvo da 8,40 mrd, samo BDP 6,30 mrd.'),
        Q('i138e3ac05c', 'Država ima v strateškem načrtu SKP za neposredna plačila na voljo 520 mio EUR na leto. Koliko mora najmanj nameniti ekoshemam (spodnja meja 25 % neposrednih plačil)?', [
          '182,0 mio EUR',
          '15,6 mio EUR',
          '130,0 mio EUR',
          '52,0 mio EUR'], 2,
          'Ekosheme ≥ 0,25 · 520 = 130 mio EUR. 15,6 mio EUR je 3 % (spodnja meja za mlade kmete), 182 mio pa 35 % (meja za okoljske ukrepe v razvoju podeželja, ne v neposrednih plačilih).'),
        Q('i324e2e0437', 'Država ima za razvoj podeželja (EKSRP) v obdobju 260 mio EUR. Koliko mora najmanj nameniti ukrepom za okolje, podnebje in dobrobit živali (spodnja meja 35 % sredstev EKSRP)?', [
          '65,0 mio EUR',
          '7,8 mio EUR',
          '169,0 mio EUR',
          '91,0 mio EUR'], 3,
          'Najmanj 0,35 · 260 = 91 mio EUR. 65 mio je 25 % (meja za ekosheme v neposrednih plačilih), 169 mio pa preostalih 65 %.'),
      ],
    },

    // ------------------------------------------------------------------ kriza evroobmočja
    {
      id: 'eeu-kriza-evroobmocja', name: 'Kriza evroobmočja in mehanizmi reševanja', part: 'izpit', tema: 'emu-ecb', calc: false,
      questions: [
        Q('i4c7b13233f', 'Kaj je konec leta 2009 sprožilo dolžniško krizo evroobmočja?', [
          'Grčija je izstopila iz evroobmočja in ponovno uvedla drahmo',
          'ECB je nenadoma dvignila inflacijski cilj in vse ključne obrestne mere',
          'Grčija je razkrila, da je primanjkljaj precej višji od prijavljenega',
          'Nemčija je presegla mejo 3 % in sprožila postopek proti sebi'], 2,
          'Nova grška vlada je jeseni 2009 močno popravila podatke o primanjkljaju navzgor. Vlagatelji so začeli dvomiti o vzdržnosti dolga, donosnosti grških (in nato drugih) obveznic so poskočile.'),
        Q('ie0c35f4ad8', 'Kaj je »začarani krog« med bankami in državo v krizi evroobmočja?', [
          'Banke imajo veliko domačih obveznic, država pa jamči za banke',
          'Banke ne smejo kupovati državnih obveznic, zato država propade',
          'ECB posoja državam neposredno, banke pa ostanejo brez likvidnosti',
          'Država obdavči banke tako visoko, da te prenehajo kreditirati'], 0,
          'Če pade vrednost državnih obveznic, izgubijo banke, ki jih imajo v bilancah; če mora država reševati banke, se poveča njen dolg. Težave ene strani se prelijejo na drugo. Bančna unija naj bi to povezavo pretrgala.'),
        Q('i3d0a1fa033', 'Zakaj članica monetarne unije težje prebrodi dolžniško krizo kot država z lastno valuto?', [
          'Ker mora vse dolgove odplačati v tujih valutah izven EU',
          'Ker ji pogodbe prepovedujejo zadolževanje na finančnih trgih',
          'Ker ji ECB določa višino davkov in javnih izdatkov',
          'Ker ne more devalvirati in nima lastne centralne banke za pomoč'], 3,
          'Brez lastne valute ni devalvacije za hitro izboljšanje konkurenčnosti, centralna banka pa državi ne sme posojati (prepoved monetarnega financiranja). Vlagatelji zato lažje izgubijo zaupanje in zahtevajo višje donosnosti.'),
        Q('ia3a4179e66', 'Kaj je bil Evropski mehanizem za finančno stabilizacijo (EFSM, 2010) in kako se je razlikoval od EFSF?', [
          'EFSM je bil sklad Mednarodnega denarnega sklada, EFSF pa del ECB',
          'EFSM: posojila Komisije z jamstvom proračuna EU; EFSF: jamstva držav evra',
          'EFSM je kupoval obveznice na trgu, EFSF je dajal nepovratna sredstva',
          'EFSM je bil namenjen samo bankam, EFSF pa izključno grški vladi'], 1,
          'EFSM je Komisiji omogočil izposojo do 60 mrd EUR za vse članice EU ob implicitnem jamstvu proračuna EU. EFSF je bila družba držav evroobmočja z jamstvi držav (posojilna zmogljivost 440 mrd EUR).'),
        Q('i12c419bffd', 'Na kakšni pravni podlagi deluje Evropski mehanizem za stabilnost (ESM)?', [
          'Na uredbi Sveta EU, sprejeti s kvalificirano večino',
          'Na statutu ECB, po katerem je ESM eden od njenih notranjih oddelkov',
          'Na medvladni pogodbi držav evroobmočja, ki jo omogoča člen 136 PDEU',
          'Na Pogodbi iz Nice in protokolu o kohezijskih skladih'], 2,
          'ESM je mednarodna finančna institucija s sedežem v Luksemburgu, ustanovljena z medvladno pogodbo (deluje od oktobra 2012). Člen 136 PDEU so dopolnili, da lahko države evroobmočja ustanovijo mehanizem stabilnosti.'),
        Q('ife09f859e4', 'Katera trditev o finančni zmogljivosti ESM drži?', [
          'Kapital 60 mrd EUR iz proračuna EU, posojila do 440 mrd EUR',
          'Kapital 80 mrd EUR, posojilna zmogljivost pa neomejena prek ECB',
          'Kapitala nima, posojila v celoti financira Mednarodni denarni sklad',
          'Vpisani kapital okrog 700 mrd EUR, posojilna zmogljivost 500 mrd EUR'], 3,
          'Vpisani kapital je bil ob ustanovitvi 700 mrd EUR (80 mrd vplačanega, 620 mrd vpoklicljivega), največja posojilna zmogljivost 500 mrd EUR. Ob vstopu novih članic (Hrvaška, Bolgarija) se je kapital nekoliko povečal.'),
        Q('i69f7eb215f', 'Kaj pomeni pogojenost pri pomoči ESM državi v težavah?', [
          'Posojilo dobi v obrokih, če izvaja dogovorjene reforme in fiskalno prilagoditev',
          'Država mora najprej izstopiti iz evroobmočja in uvesti lastno valuto',
          'Pomoč dobi le država, ki je v preteklih letih imela proračunski presežek',
          'Pomoč je nepovratna, vrniti jo mora le, če se gospodarstvo opomore'], 0,
          'Pogoji so zapisani v memorandumu o soglasju (fiskalna konsolidacija, strukturne reforme, sanacija bank). Izplačila sledijo preverjanju napredka; posojila je treba vrniti.'),
        Q('i0c83d6070b', 'Katere institucije so kot »trojka« pripravljale in spremljale programe pomoči državam evroobmočja?', [
          'Evropski parlament, Svet EU in Evropska komisija',
          'Evropska komisija, ECB in Mednarodni denarni sklad',
          'ECB, Svetovna banka in OECD',
          'Evroskupina, upravni odbor ESM in Evropska investicijska banka'], 1,
          'Programe za Grčijo, Irsko, Portugalsko in Ciper so pripravile in nadzorovale Komisija, ECB in MDS; MDS je del programov tudi sofinanciral.'),
        Q('i09884042d0', 'Kaj je bila posebnost drugega programa pomoči Grčiji (2012)?', [
          'Grčija je prejela le nepovratna sredstva iz proračuna EU',
          'Program je financirala izključno ECB s tiskanjem denarja',
          'Zasebni upniki so pristali na odpis velikega dela grškega dolga',
          'Grčija je v zameno začasno izstopila iz Schengna'], 2,
          'Ob posojilih EFSF so zasebni imetniki grških obveznic zamenjali obveznice za nove z znatno nižjo nominalno vrednostjo (sodelovanje zasebnega sektorja, PSI). Tretji program (2015-2018) je nato financiral ESM.'),
        Q('ie1aea9781a', 'Katera država je leta 2012 dobila program ESM, namenjen predvsem dokapitalizaciji bank?', [
          'Španija',
          'Irska',
          'Portugalska',
          'Slovenija'], 0,
          'Pomoč Španiji je bila usmerjena v sanacijo bančnega sektorja. Irska in Portugalska sta imeli celovita programa (EFSF, EFSM, MDS), Slovenija pa je banke leta 2013 sanirala sama, brez programa pomoči.'),
        Q('i0b458d9c61', 'Katera trditev o članstvu v ESM konec leta 2026 drži?', [
          'Članice so vse države EU, ne glede na valuto',
          'Bolgarija je po prevzemu evra postala 21. članica ESM',
          'Članice so le države, ki so prejele program pomoči',
          'Hrvaška še ni članica, ker ni prejela posojila ESM'], 1,
          'Članice ESM so države evroobmočja. Bolgarija je evro prevzela 1. 1. 2026 in ESM pristopila junija 2026 kot 21. članica; Hrvaška je pristopila že 2023.'),
        Q('iace8cb3b52', 'Kaj je bila posebnost programa pomoči Cipru (2013)?', [
          'Pri reševanju dveh največjih bank so izgube nosili tudi veliki vlagatelji',
          'Ciper je kot prva država izstopil iz evroobmočja in ESM',
          'Program je v celoti financiral Mednarodni denarni sklad',
          'Ciper je dobil le nepovratna sredstva iz kohezijskih skladov'], 0,
          'Del bremena sanacije bank so nosili lastniki, upniki in nezavarovane vloge nad 100 000 EUR (»bail-in«), ne le davkoplačevalci. To načelo so nato vgradili v pravila bančne unije.'),
        Q('i6ec4785593', 'Kaj velja za tretji program pomoči Grčiji?', [
          'Financirala ga je ECB z neposrednimi nakupi grških obveznic',
          'Grčija ga je odklonila in uvedla lastno valuto',
          'Financiral ga je EFSM iz proračuna EU v celoti',
          'Financiral ga je ESM (2015-2018), končal se je avgusta 2018'], 3,
          'Tretji program je bil sklenjen avgusta 2015 z ESM (do 86 mrd EUR, izplačanih okrog 62 mrd EUR) in se je končal 20. 8. 2018; po tem se je Grčija spet financirala na trgu pod okrepljenim nadzorom.'),
        Q('i13456349e2', 'Kaj je predsednik ECB Mario Draghi julija 2012 sporočil s stavkom »whatever it takes«?', [
          'Da bo ECB za vsako ceno dvignila obrestne mere proti inflaciji',
          'Da bo prezadolžene članice prisilila v izstop iz evroobmočja',
          'Da bo ECB državam posojala neposredno na primarnem trgu',
          'Da bo ECB v okviru mandata storila vse za ohranitev evra'], 3,
          'Izjava je pomenila, da ECB ne bo dopustila razpada evroobmočja zaradi strahu vlagateljev. Sledila je napoved programa OMT; nakupi na primarnem trgu ECB so prepovedani.'),
        Q('ic75aba7b49', 'Kaj je predvideval program dokončnih denarnih transakcij (OMT), ki ga je ECB napovedala septembra 2012?', [
          'Nakupe delnic bank, ki niso izpolnjevale kapitalskih zahtev',
          'Nakupe kratkoročnih obveznic na sekundarnem trgu za države s programom',
          'Neposredna posojila ECB vladam ob vsakem preseženem proračunskem primanjkljaju',
          'Odpis vseh državnih obveznic v lasti ECB za države v krizi'], 1,
          'OMT omogoča neomejene nakupe kratkoročnih državnih obveznic na sekundarnem trgu, a le za države, ki so v programu EFSF/ESM in izpolnjujejo njegove pogoje. Sodišče EU je program leta 2015 potrdilo kot skladen s pogodbami.'),
        Q('if24e404df4', 'Zakaj OMT velja za uspešen ukrep, čeprav ga ECB ni nikoli uporabila?', [
          'Ker so ga članice same financirale prek proračuna EU',
          'Ker je ECB z njim odkupila ves grški dolg',
          'Ker je že napoved znižala donosnosti, saj so vlagatelji verjeli ECB',
          'Ker je dokončno odpravil potrebo po skupnih fiskalnih pravilih v evroobmočju'], 2,
          'Verodostojna zaveza neomejenih nakupov je zmanjšala strah pred razpadom evroobmočja, zato so zahtevane donosnosti italijanskih, španskih in drugih obveznic padle brez enega samega nakupa.'),
        Q('i4dff9b6fc1', 'Zakaj je bila po krizi evroobmočja ustanovljena bančna unija?', [
          'Da bi prekinili povezavo med šibkimi bankami in javnimi financami',
          'Da bi vse banke evroobmočja združili v eno državno banko',
          'Da bi ECB lahko neposredno financirala proračune članic',
          'Da bi odpravili potrebo po kapitalskih zahtevah za banke'], 0,
          'S skupnim nadzorom (ECB) in skupnim reševanjem bank (sklad iz prispevkov bank) naj bi propade bank uredili brez reševanja z davkoplačevalskim denarjem in tako pretrgali začarani krog banke-država.'),
        Q('i193164d6d4', 'Kaj bi prinesla reforma Pogodbe o ESM, podpisana leta 2021?', [
          'Pristop vseh 27 članic EU k ESM ne glede na valuto',
          'Prenos vseh nalog ESM na Evropsko investicijsko banko',
          'Možnost, da ESM odkupuje delnice podjetij v težavah',
          'Skupno varovalo ESM za enotni sklad za reševanje bank'], 3,
          'Reforma uvaja skupno varovalo (backstop) za enotni sklad za reševanje in poenostavi preventivne kreditne linije. Ker je po razpoložljivih podatkih (2026) ni ratificirala Italija, še ne velja.'),
        Q('i82b2fc4888', 'Čemu je namenjen instrument za zaščito transmisije (TPI), ki ga je ECB sprejela julija 2022?', [
          'Neposrednemu financiranju obrambnih izdatkov članic evroobmočja',
          'Preprečevanju neurejenih skokov donosnosti, ki ovirajo denarno politiko',
          'Nadomestitvi ESM pri dajanju posojil državam v programih pomoči',
          'Določanju minimalnih plač in pokojnin v članicah evroobmočja'], 1,
          'Ko je ECB začela dvigovati obrestne mere, je s TPI dobila orodje za nakupe obveznic držav, pri katerih bi donosnosti zrasle neupravičeno glede na osnovne kazalnike. Gre za instrument denarne politike, ne za posojila državam.'),
      ],
    },

    // ------------------------------------------------------------------ politika konkurence in državne pomoči
    {
      id: 'eeu-konkurenca-pomoci', name: 'Politika konkurence in državne pomoči', part: 'izpit', tema: 'velikost-trga-konkurenca', calc: false,
      questions: [
        Q('i46ba8f1ce4', 'Podjetji Alfakem in Betakem, največja proizvajalca industrijskega lepila v dveh sosednjih članicah, se dogovorita, da bo prvo prodajalo le v svoji državi, drugo pa le v svoji. Kaj velja po pravu konkurence EU?', [
          'Dogovor je dovoljen, ker ne gre za združitev podjetij',
          'Gre za zlorabo prevladujočega položaja po členu 102',
          'Gre za nedovoljeno državno pomoč po členu 107',
          'Gre za prepovedano delitev trga po členu 101'], 3,
          'Člen 101 PDEU prepoveduje sporazume in usklajeno ravnanje podjetij, ki omejujejo konkurenco, med drugim določanje cen in delitev trgov. Takšen sporazum je ničen, Komisija lahko naloži globo.'),
        Q('i5a3e5449fd', 'Podjetje Vodnik ima 80 % trga omrežnih stikal v EU. Ko na trg vstopi manjši tekmec, Vodnik začasno prodaja pod svojimi stroški, da bi ga izrinil. Kaj velja?', [
          'Kršitev je šele sam 80-odstotni tržni delež',
          'To je zloraba prevladujočega položaja po členu 102',
          'Ravnanje je vedno dovoljeno, ker cene padejo',
          'To je kartel po členu 101, ker sta na trgu dve podjetji'], 1,
          'Prevladujoči položaj sam ni prepovedan, prepovedana je njegova zloraba, npr. plenilske cene, vezana prodaja ali zavrnitev dobave. Kratkoročno nižje cene ne odtehtajo izrinjanja konkurence.'),
        Q('ib4ad74523c', 'Kdaj je sporazum med podjetji, ki omejuje konkurenco, po členu 101(3) PDEU vseeno lahko dovoljen?', [
          'Kadar ima vsako od udeleženih podjetij manj kot 50 zaposlenih',
          'Kadar prinaša učinkovitost in korist potrošnikom, konkurenca pa ostane',
          'Kadar ga vnaprej odobri vlada države, kjer ima podjetje sedež',
          'Kadar podjetji skupaj izvozita več kot polovico svoje proizvodnje'], 1,
          'Izjema velja, če sporazum prinaša učinkovitost (boljša proizvodnja, distribucija, tehnični napredek), potrošniki dobijo pravičen delež koristi, omejitve so nujne in konkurenca ni odpravljena. Dokazno breme je na podjetjih.'),
        Q('i5ac26e4ff3', 'Kaj velja za nadzor nad koncentracijami (združitvami in prevzemi) na ravni EU?', [
          'Komisija združitve presoja šele, ko se nanje pritoži tekmec',
          'Združitve so v EU prepovedane, če sta podjetji iz različnih članic',
          'Večje koncentracije je treba priglasiti Komisiji pred izvedbo',
          'O vseh združitvah odloča Sodišče EU na prvi stopnji'], 2,
          'Koncentracije z razsežnostjo EU (nad pragovi prometa) je treba priglasiti in jih ni dovoljeno izvesti pred odobritvijo. Komisija jih odobri, odobri s pogoji (npr. prodaja dela dejavnosti) ali prepove, če bi bistveno ovirale učinkovito konkurenco.'),
        Q('i8fa8f68369', 'Vlada države Ostrija tovarni Gamastroj, ki izvaža v druge članice, odobri brezobrestno posojilo, kakršnega druga podjetja ne morejo dobiti. Kaj velja?', [
          'Gre za državno pomoč, ki jo je treba priglasiti Komisiji',
          'Gre za kartel, za katerega odgovarja tovarna Gamastroj',
          'Pomoč je dovoljena, ker je posojilo in ne subvencija',
          'Pomoč je dovoljena, ker o njej odloča nacionalna vlada'], 0,
          'Izpolnjeni so pogoji iz člena 107(1): državna sredstva, selektivna ugodnost, izkrivljanje konkurence in vpliv na trgovino med članicami. Pomoč je treba priglasiti; nezakonito in nezdružljivo pomoč mora podjetje vrniti z obrestmi.'),
        Q('i1635e4149d', 'Katera vrsta pomoči je po členu 107(2) PDEU že po pogodbi združljiva z notranjim trgom?', [
          'Pomoč za reševanje velikega podjetja v težavah',
          'Regionalna investicijska pomoč v bolj razvitih regijah',
          'Pomoč za odpravo škode zaradi naravnih nesreč',
          'Izvozna subvencija za prodajo v druge članice'], 2,
          'Člen 107(2) našteje pomoči, ki so združljive po samem pravu (socialna pomoč potrošnikom, škoda zaradi naravnih nesreč, posledice delitve Nemčije). Ostale (107(3)) so lahko združljive po presoji Komisije; izvozne subvencije znotraj EU niso dovoljene.'),
        Q('i3e4cf6a7dd', 'Kaj je pomoč de minimis?', [
          'Pomoč, ki jo Komisija odobri le ob soglasju vseh članic',
          'Pomoč, ki jo država vedno dodeli podjetjem v težavah',
          'Pomoč za raziskave, ki jo dodeli Evropska investicijska banka',
          'Majhen znesek na podjetje, ki ga ni treba priglasiti Komisiji'], 3,
          'Ker zelo majhni zneski ne vplivajo opazno na konkurenco, jih ni treba priglasiti. Od 2024 je zgornja meja 300 000 EUR na enotno podjetje v treh letih (drseče obdobje).'),
        Q('ide61e508b2', 'Kolikšna je najvišja globa, ki jo lahko Komisija naloži podjetju za kršitev pravil o kartelih ali zlorabi prevladujočega položaja?', [
          'Do 10 % celotnega letnega prometa podjetja',
          'Do 1 mio EUR ne glede na velikost podjetja',
          'Do 3 % BDP države, v kateri je podjetje',
          'Do 50 % dobička na trgu, kjer je bila kršitev'], 0,
          'Globa je omejena na 10 % celotnega letnega prometa v preteklem poslovnem letu. Program prizanesljivosti omogoča, da prvi član kartela, ki ga prijavi z dokazi, globe ne plača.'),
        Q('i87ca9d7299', 'Kaj omogoča program prizanesljivosti (leniency) pri odkrivanju kartelov?', [
          'Da kartel deluje, če ga vnaprej prijavi nacionalni vladi',
          'Da prvi član, ki kartel prijavi z dokazi, ne plača globe',
          'Da manjša podjetja v kartelu vedno plačajo polovico globe',
          'Da Komisija kartele preganja šele po pritožbi potrošnikov'], 1,
          'Karteli so tajni, zato Komisija nagradi tistega, ki prvi prinese dokaze: dobi popoln odpust globe, kasnejši prijavitelji pa znižanje. To zmanjša zaupanje med člani kartela.'),
        Q('ibe6e1f7cb8', 'Kdo izvaja pravila konkurence EU?', [
          'Le nacionalna sodišča, Komisija lahko daje kvečjemu nezavezujoča mnenja',
          'Evropski parlament, ki glasuje o vsaki globi',
          'Komisija in nacionalni organi, pod nadzorom sodišč EU',
          'ECB, ker konkurenca vpliva na cene in inflacijo'], 2,
          'Komisija in nacionalni organi za konkurenco (v Sloveniji Agencija za varstvo konkurence) sodelujejo v Evropski mreži za konkurenco. Odločbe Komisije presojata Splošno sodišče in Sodišče EU.'),
      ],
    },

    // ------------------------------------------------------------------ Slovenija v EU
    {
      id: 'eeu-slovenija-eu', name: 'Slovenija v EU: razvitost, evro in kohezija', part: 'izpit', tema: 'rast-slovenija', calc: false,
      questions: [
        Q('i4cab29f359', 'V kakšnem zaporedju je Slovenija stopila v EU, mehanizem ERM II in evroobmočje?', [
          'ERM II 2002, EU 2004, evro 2004',
          'EU 2004, ERM II 2004, evro 2007',
          'EU 2004, evro 2007, ERM II 2009',
          'EU 2004, ERM II 2006, evro 2009'], 1,
          'Članica EU 1. 5. 2004, v ERM II od 28. 6. 2004, po dveh letih brez napetosti je izpolnila tečajni kriterij in 1. 1. 2007 kot prva od novih članic iz 2004 prevzela evro.'),
        Q('if7d22abbdc', 'Zakaj je Slovenija lahko prevzela evro že dve leti in pol po vstopu v EU?', [
          'Ker je ERM II preskočila po posebni izjemi za majhne države',
          'Ker je evro uvedla enostransko, brez soglasja Sveta EU',
          'Ker je bila v ERM II takoj po vstopu in tam ostala dve leti',
          'Ker kriterija javnega dolga in primanjkljaja zanjo nista veljala'], 2,
          'Tečajni kriterij zahteva vsaj dve leti v ERM II brez hudih napetosti. Slovenija je vstopila konec junija 2004, zato je pogoj izpolnila junija 2006; ostale kriterije je izpolnila v oceni, ki je temeljila na podatkih do marca 2006.'),
        Q('i668f965010', 'Kakšni sta bili ob oceni konvergence leta 2006 slovenska dolgoročna obrestna mera in njena referenčna vrednost?', [
          'Okrog 3,8 % ob referenci okrog 5,9 % - kriterij izpolnjen',
          'Okrog 5,9 % ob referenci okrog 3,8 % - kriterij ni izpolnjen',
          'Okrog 6,5 % ob referenci okrog 5,9 % - kriterij ni izpolnjen',
          'Okrog 3,8 % ob referenci okrog 2,6 % - kriterij ni izpolnjen'], 0,
          'Dolgoročna obrestna mera je bila v letu do marca 2006 okrog 3,8 %, krepko pod referenco okrog 5,9 %. Tesnejši je bil inflacijski kriterij, ki ga je Slovenija izpolnila z restriktivno politiko pred vstopom.'),
        Q('i1207a82fbe', 'Kaj se je za Banko Slovenije spremenilo s prevzemom evra?', [
          'Postala je navadna podružnica ECB brez lastnih organov in brez guvernerja',
          'Še vedno samostojno določa obrestne mere za Slovenijo',
          'Prevzela je nadzor nad proračunom in davki države',
          'Denarno politiko odloča Svet ECB, kjer je guverner Banke Slovenije'], 3,
          'Slovenija je izgubila samostojno denarno in tečajno politiko. Odločitve sprejema Svet ECB (centralizirano), izvajajo pa jih nacionalne centralne banke (decentralizirano); guverner sodeluje v Svetu ECB.'),
        Q('i2ff9fdf888', 'Koliko je po ocenah Eurostata za leti 2024 in 2025 približno znašal BDP na prebivalca Slovenije po kupni moči glede na povprečje EU-27?', [
          'Okrog 70 % povprečja',
          'Okrog 110 % povprečja',
          'Okrog 55 % povprečja',
          'Okrog 90 % povprečja'], 3,
          'Slovenija je tik pod povprečjem EU (Eurostat, ocena marca 2026: okrog 90-91 %). Približno takšno raven je dosegla že pred krizo 2008-2009, nato je zaostala in spet dohitevala.'),
        Q('i9a2253f923', 'Kaj se je dogajalo s slovenskim BDP v obdobju po vstopu v EU do sredine 2010-ih?', [
          'Hitra rast do 2008, močan padec 2009 in nova recesija 2012-2013',
          'Neprekinjena rast brez ene same recesije do 2020',
          'Recesija takoj po vstopu 2004, nato hitra rast po 2009',
          'Upad zaradi evra 2007, nato rast z izstopom iz ERM II'], 0,
          'Pred 2008 je rast poganjalo poceni zadolževanje bank v tujini. Leta 2009 je BDP padel za skoraj 8 %, v letih 2012-2013 je sledila druga recesija z bančno krizo; okrevanje se je začelo po 2014.'),
        Q('i9c6ad3722e', 'Zakaj je bila rast v Sloveniji v letih pred 2008 tako visoka, a ranljiva?', [
          'Ker je država s subvencijami izvoza presegla kvote WTO',
          'Ker je evro močno oslabel in pocenil slovenski izvoz',
          'Ker so banke s tujimi posojili financirale hitro kreditno rast',
          'Ker so plače padale hitreje kot cene in spodbujale potrošnjo'], 2,
          'Ob nizkih obrestnih merah po prevzemu evra so se banke zadolževale v tujini in hitro kreditirale podjetja (tudi menedžerske prevzeme in gradbeništvo). Ko se je financiranje ustavilo, je sledil zlom investicij in slabih terjatev.'),
        Q('if5a4c04805', 'V katero skupino se je Slovenija uvrstila po Evropskem inovacijskem indeksu 2026?', [
          'Vodilne inovatorke',
          'Močne inovatorke',
          'Zmerne inovatorke',
          'Nastajajoče inovatorke'], 2,
          'Po indeksu 2026 je Slovenija z oceno okrog 87 % povprečja EU med zmernimi inovatorkami (17. mesto v EU), kar je padec glede na prejšnje leto. Za močne inovatorke je potrebnih več kot 100 % povprečja.'),
        Q('i565f79ad1a', 'Kaj velja za stanje vhodnih tujih neposrednih investicij (TNI) v Sloveniji?', [
          'Je med najvišjimi v EU, nad 100 % BDP',
          'Je razmeroma nizko, okrog tretjine BDP',
          'Ni ga, ker tuji vlagatelji v Sloveniji ne smejo kupovati podjetij',
          'Je skoraj v celoti iz držav zunaj Evrope'], 1,
          'Po podatkih Banke Slovenije je bilo stanje vhodnih TNI konec 2024 okrog 34 % BDP, manj kot v primerljivih državah (npr. Hrvaška, Češka), z izjemo Nemčije.'),
        Q('ib2840ccf6b', 'Kako se Slovenija uvršča v EU po stopnji brezposelnosti (Eurostat, jesen 2026)?', [
          'Med državami z najnižjo stopnjo brezposelnosti',
          'Ima najvišjo brezposelnost v evroobmočju',
          'Je točno na povprečju EU in evroobmočja',
          'Brezposelnosti ne meri, ker ni del evroobmočja'], 0,
          'Slovenija je imela jeseni 2026 drugo najnižjo stopnjo brezposelnosti v EU. Ker je delovno sposobnih vse manj, se težave trga dela kažejo bolj v pomanjkanju delavcev kot v brezposelnosti.'),
        Q('i29a4394392', 'Kaj po oceni UMAR (Poročilo o razvoju 2025) najbolj upočasnjuje dohitevanje razvitejših članic EU?', [
          'Previsoka stopnja brezposelnosti',
          'Precejšen zaostanek v produktivnosti',
          'Prenizka kakovost življenja',
          'Prevelik javni dolg nad 100 % BDP'], 1,
          'UMAR ugotavlja visoko kakovost življenja ob precejšnjem zaostanku v produktivnosti; za hitrejše dohitevanje predlaga prehod na rast, ki temelji na inovacijah, digitalizaciji in naložbah v znanje.'),
        Q('ifb903fe2fa', 'Kateri kazalnik po navedbah Eurostata bolje kot BDP na prebivalca pokaže materialno blaginjo gospodinjstev pri primerjavi držav?', [
          'Stopnja brezposelnosti mladih med 15 in 24 leti',
          'Javni dolg na prebivalca v tekočih cenah',
          'Delež izvoza blaga in storitev v BDP',
          'Dejanska individualna potrošnja na prebivalca (AIC)'], 3,
          'BDP na prebivalca zajema tudi dohodke, ki odtečejo v tujino, in investicije. Dejanska individualna potrošnja (AIC) meri blago in storitve, ki jih gospodinjstva dejansko porabijo, tudi tiste, ki jih plača država.'),
        Q('iad17aa25a8', 'Kdaj je Slovenija vstopila v schengensko območje in kaj se je takrat zgodilo z mejo s Hrvaško?', [
          'Decembra 2007; meja s Hrvaško je postala zunanja schengenska meja',
          'Maja 2004; meja s Hrvaško je takoj postala notranja meja',
          'Januarja 2007; kontrole so odpadle na vseh mejah Slovenije',
          'Leta 2013; ko je Hrvaška vstopila v EU, je odpadla tudi kontrola'], 0,
          'Kontrole na kopenskih mejah z Italijo, Avstrijo in Madžarsko so odpadle 21. 12. 2007. Meja s Hrvaško je bila zunanja schengenska meja do vstopa Hrvaške v schengen 1. 1. 2023 (vstop v EU 2013 tega ni spremenil).'),
        Q('i953b58442f', 'Kaj velja za Slovenijo v kohezijski politiki 2021-2027?', [
          'Ni upravičena do Kohezijskega sklada, ker je v evroobmočju',
          'Upravičena je do Kohezijskega sklada, ker ima BND na prebivalca pod 90 %',
          'Prejema le sredstva SKP, kohezijskih sredstev ne prejema',
          'Obe regiji sta bolj razviti, zato je sofinanciranje iz EU povsod največ 40 %'], 1,
          'Slovenija je med 15 članicami s Kohezijskim skladom 2021-2027 (BND na prebivalca pod 90 %). Za ESRR in ESS+ je vzhodna regija manj razvita, zahodna bolj razvita; skupaj prejme okrog 3,2 mrd EUR kohezijskih sredstev.'),
      ],
    },

    // ------------------------------------------------------------------ migracije, cilji EU, SURE
    {
      id: 'eeu-migracije-cilji', name: 'Migracijska in azilna politika EU, cilji 2020 in 2030, SURE', part: 'izpit', tema: 'trg-dela-migracije', calc: false,
      questions: [
        Q('i9658f26154', 'Katera trditev o schengenskem območju drži?', [
          'Vanj so vključene prav vse članice EU, tudi Irska in Ciper',
          'Na notranjih mejah ni rednih kontrol, zunanje se nadzorujejo skupaj',
          'Pomeni isto kot prost pretok delavcev in pravica do dela',
          'Kontrol na notranjih mejah ni mogoče nikoli več ponovno uvesti'], 1,
          'Schengen odpravlja kontrole na notranjih mejah ob okrepljenem nadzoru zunanjih meja. Irska in Ciper nista polni članici, sodelujejo pa nekatere države zunaj EU; začasno ponovno uvedbo kontrol pravila dopuščajo.'),
        Q('i4446a80e6c', 'Kdaj sta Bolgarija in Romunija postali polni članici schengenskega območja z odpravo kontrol tudi na kopenskih mejah?', [
          '1. 1. 2007',
          '1. 1. 2014',
          '31. 3. 2024',
          '1. 1. 2025'], 3,
          'Marca 2024 so odpadle kontrole na zračnih in morskih mejah, z 1. 1. 2025 pa še na kopenskih. Leta 2007 sta državi vstopili v EU.'),
        Q('ib5ab534994', 'Katero načelo je v jedru dublinske ureditve azila?', [
          'Prosilec lahko izbere katerokoli članico za obravnavo prošnje',
          'O vseh prošnjah odloča agencija EU za azil v Bruslju',
          'Za prošnjo je praviloma odgovorna država prvega vstopa v EU',
          'Prošnjo obravnava država z najnižjo brezposelnostjo'], 2,
          'Dublinska pravila določajo eno odgovorno državo, s čimer preprečujejo vlaganje prošenj v več državah. Ker je to praviloma država vstopa, je breme padlo na obmejne članice ob Sredozemlju.'),
        Q('i4847d29e15', 'Zakaj je dublinski sistem ob begunski krizi 2015 v praksi odpovedal?', [
          'Ker je pravilo prvega vstopa preobremenilo Grčijo in Italijo',
          'Ker je ECB ustavila financiranje sprejemnih centrov',
          'Ker so vse članice takrat za nedoločen čas izstopile iz schengenskega območja',
          'Ker je Turčija vstopila v EU in odprla meje'], 0,
          'Ob več kot milijonu prihodov obmejne države niso zmogle registracije in obravnave, prosilci so potovali naprej, več članic je uvedlo kontrole na notranjih mejah. Premestitve med članicami so se izvajale le delno.'),
        Q('i125f149245', 'Kaj je Frontex?', [
          'Skupna vojska EU, ki brani vzhodno kopensko mejo Unije',
          'Agencija EU za mejno in obalno stražo za pomoč na zunanjih mejah',
          'Agencija, ki namesto članic odloča o vseh prošnjah za azil',
          'Policija, ki nadzira notranje meje schengenskega območja'], 1,
          'Frontex deluje od 2005 (ustanovljen 2004), leta 2016 je postal Evropska agencija za mejno in obalno stražo s širšimi pooblastili. O azilu odločajo članice, ne Frontex.'),
        Q('i2d8d78d318', 'Kaj je predvidevala izjava EU-Turčija iz marca 2016?', [
          'Takojšnje članstvo Turčije v EU in v schengenskem območju',
          'Prepoved vseh prošenj za azil v EU za državljane Sirije',
          'Skupno carinsko unijo za kmetijske proizvode in storitve',
          'Vračanje migrantov z grških otokov v Turčijo in pomoč beguncem tam'], 3,
          'Nedovoljeni migranti z grških otokov naj bi se vračali v Turčijo, za vsakega vrnjenega Sirca bi EU iz Turčije preselila drugega, EU pa je za begunce v Turčiji zagotovila 6 mrd EUR (2016-2019). Prihodi čez Egejsko morje so močno upadli.'),
        Q('i065508a48a', 'Kaj je posebnost začasne zaščite, ki jo je EU marca 2022 prvič aktivirala za razseljene iz Ukrajine?', [
          'Velja le za tiste, ki so prej delali v EU vsaj eno leto',
          'Zahteva individualen azilni postopek za vsako osebo',
          'Dovoljuje prebivanje, a izrecno prepoveduje zaposlitev',
          'Takojšnja skupinska zaščita s pravico do dela brez azilnega postopka'], 3,
          'Direktiva o začasni zaščiti iz 2001 je bila prvič uporabljena 2022. Zaščita se podaljšuje po letih (sprejeto do 4. 3. 2027, politično dogovorjeno nadaljnje podaljšanje); vključuje prebivanje, delo, nastanitev in zdravstvo.'),
        Q('i482ae5d983', 'Od kdaj se uporablja pakt o migracijah in azilu?', [
          'Od marca 2016, skupaj z izjavo EU-Turčija',
          'Od septembra 2020, ko ga je Komisija prvič predlagala',
          'Od maja 2024, ko je bil sprejet',
          'Od 12. junija 2026, po dveletnem prehodnem obdobju'], 3,
          'Komisija je pakt predlagala 2020, sprejet je bil 2024 (deset zakonodajnih aktov), v vseh članicah se uporablja od 12. 6. 2026.'),
        Q('i716a30c140', 'Kaj pomeni »obvezna, a prožna solidarnost« po paktu o migracijah in azilu?', [
          'Vsaka članica mora sprejeti enako število prosilcev na prebivalca',
          'Članice pomagajo obremenjenim, a same izberejo obliko pomoči',
          'Solidarnost je prostovoljna, Komisija lahko le priporoča premestitve',
          'Obremenjena država lahko prosilce brez postopka vrne v tretje države'], 1,
          'Vsako leto se oblikuje solidarnostni fond (referenca je 30 000 premestitev ali 600 mio EUR finančnih prispevkov, končne številke določi Svet). Članica, ki ne sprejme prosilcev, lahko prispeva denar ali drugo podporo.'),
        Q('i2d4a15d2ba', 'Kaj pakt o migracijah in azilu uvaja na zunanjih mejah EU?', [
          'Obvezen pregled prihodov in hiter mejni postopek za nekatere prošnje',
          'Popolno zaprtje zunanjih meja za vse državljane tretjih držav',
          'Ukinitev podatkovne zbirke Eurodac in jemanja prstnih odtisov',
          'Prenos nadzora meja na Frontex brez soglasja prizadetih držav'], 0,
          'Pregled (identiteta, varnost, zdravje, vpis v posodobljeni Eurodac) in hitrejši mejni postopek naj bi ločila prosilce z verjetno utemeljeno prošnjo od tistih, ki zaščite verjetno ne bodo dobili.'),
        Q('ia1254b3928', 'Kako se razlikujeta cilja zaposlenosti prebivalcev, starih 20-64 let, v strategiji Evropa 2020 in v ciljih EU do 2030?', [
          '70 % do 2020 in 75 % do 2030',
          '75 % do 2020 in 78 % do 2030',
          '78 % do 2020 in 80 % do 2030',
          '75 % do 2020 in 75 % do 2030'], 1,
          'Evropa 2020 (sprejeta 2010) je imela cilj 75 % zaposlenosti. Akcijski načrt Evropskega stebra socialnih pravic (potrjen v Portu 2021) cilj do 2030 dvigne na vsaj 78 %.'),
        Q('i0c83d491f7', 'Kateri cilj NI bil del strategije Evropa 2020?', [
          'Vsaj 60 % odraslih vsako leto v usposabljanju',
          'Vlaganja v raziskave in razvoj 3 % BDP',
          'Manj kot 10 % mladih, ki zgodaj opustijo šolanje',
          'Vsaj 40 % 30-34-letnikov s terciarno izobrazbo'], 0,
          'Evropa 2020: 75 % zaposlenost, 3 % BDP za R&R, podnebno-energetski cilji 20/20/20, osip pod 10 %, 40 % terciarno izobraženih, 20 mio manj revnih. Cilj 60 % odraslih v usposabljanju je cilj do 2030.'),
        Q('ie391751aee', 'Kakšen je cilj EU do leta 2030 glede revščine in socialne izključenosti?', [
          'Število revnih ostane enako kot leta 2020',
          'Vsaj 15 mio ljudi manj, od tega 5 mio otrok',
          'Vsaj 20 mio ljudi manj, enako kot v Evropi 2020',
          'Popolna odprava revščine v vseh članicah'], 1,
          'Cilji do 2030 so trije: 78 % zaposlenost (20-64), 60 % odraslih letno v usposabljanju in vsaj 15 mio manj ljudi v tveganju revščine ali socialne izključenosti (od tega 5 mio otrok).'),
        Q('i733b1e41f1', 'Kako je bil financiran instrument SURE (2020-2022)?', [
          'Z nepovratnimi sredstvi iz rezerv Evropske centralne banke',
          'Z novim davkom EU na finančne transakcije velikih bank',
          'Komisija se je zadolžila s socialnimi obveznicami in posojala',
          'Z vplačili držav zunaj EU prek Mednarodnega denarnega sklada'], 2,
          'Komisija si je na trgu izposodila sredstva (prve socialne obveznice EU) in jih pod enakimi pogoji posodila članicam (»back-to-back«). Članice so dale jamstva za vsaj 25 mrd EUR.'),
        Q('i2e34fa8bdb', 'Za kaj so članice večinoma porabile posojila SURE?', [
          'Za sheme skrajšanega delovnega časa',
          'Za dokapitalizacijo bank, ki jih je prizadela pandemija covida-19',
          'Za redno plačilo obveznosti držav do proračuna EU',
          'Za nakupe državnih obveznic drugih članic na trgu'], 0,
          'SURE je financiral sheme, pri katerih država krije del plače delavcem, ki delajo manj ali začasno ne delajo, da podjetja ne odpuščajo. Brezposelnost je zato zrasla precej manj kot ob prejšnjih krizah.'),
        Q('i1136c63787', 'Katera trditev o obsegu instrumenta SURE drži?', [
          'Do 100 mrd EUR posojil; izplačanih okrog 98 mrd EUR 19 članicam',
          'Do 750 mrd EUR nepovratnih sredstev za vseh 27 članic',
          'Do 60 mrd EUR posojil, a le za države, ki so članice evroobmočja',
          'Neomejena posojila, ki jih je odobrila ECB'], 0,
          'Uredba je omogočala do 100 mrd EUR posojil; do konca 2022 je bilo izplačanih 98,4 mrd EUR 19 članicam, med njimi Sloveniji okrog 1,1 mrd EUR. 750 mrd EUR je obseg NextGenerationEU.'),
      ],
    },

    // ------------------------------------------------------------------ grafi: Solow in selitve (izpit)
    {
      id: 'eeu-grafi-rast-selitve', name: 'Branje grafov: Solowov diagram in model selitev', part: 'izpit', tema: 'grafi', calc: true,
      questions: [
        Q('i54b8afb1dd', 'V Solowovem diagramu (abscisa K/L, ordinata GDP/L) pri K/L = 40 odčitaš: krivulja GDP/L = 20, krivulja investicij s·(GDP/L) = 5, premica amortizacije δ·(K/L) = 4. Kolikšna je investicijska stopnja s in kaj se dogaja s K/L?', [
          's = 0,20 - K/L narašča',
          's = 0,25 - K/L pada',
          's = 0,25 - K/L narašča',
          's = 4,00 - K/L miruje'], 2,
          's = investicije / proizvod = 5 / 20 = 0,25. Ker so investicije (5) večje od amortizacije (4), K/L narašča proti ravnotežju. 0,20 dobiš, če deliš amortizacijo s proizvodom.'),
        Q('i77ebe9d957', 'Gospodarstvo Kirena ima GDP/L = 8 · (K/L)^(1/3), investicijsko stopnjo s = 0,2 in stopnjo amortizacije δ = 0,1. Kolikšen je GDP/L v Solowovem ravnotežju, kjer s·(GDP/L) = δ·(K/L)?', [
          '64,0',
          '32,0',
          '16,0',
          '6,4'], 1,
          'Ravnotežje: 0,2 · 8 · k^(1/3) = 0,1 · k → k^(2/3) = 16 → k* = 64; GDP/L = 8 · 64^(1/3) = 8 · 4 = 32. 64 je K/L, 6,4 so investicije na zaposlenega.'),
        Q('i0fc5ee954a', 'V Kireni je GDP/L = 8 · (K/L)^(1/3) in K/L = 64. Integracija prinese alokacijski učinek: tehnološki parameter se poveča z 8 na 9, K/L se še ne spremeni. Za koliko odstotkov se poveča GDP/L?', [
          '11,1 %',
          '4,0 %',
          '36,0 %',
          '12,5 %'], 3,
          'Pred: 8 · 4 = 32; po: 9 · 4 = 36. Povečanje = (36 − 32) / 32 = 12,5 %. To je premik krivulje GDP/L navzgor pri istem K/L, brez novih investicij; 11,1 % je napačno računano glede na novo raven.'),
        Q('i5e143f1d17', 'Po alokacijskem učinku je v Kireni GDP/L = 9 · (K/L)^(1/3), s = 0,2 in δ = 0,1. Kolikšen je GDP/L v novem ravnotežju po učinku spodbujanja investicij (zaokroženo na eno decimalko)?', [
          '38,2',
          '36,0',
          '42,7',
          '76,4'], 0,
          'k* = (s · 9 / δ)^(3/2) = 18^(1,5) = 76,4; GDP/L = 9 · 18^(0,5) = 38,2. Ker je proizvod večji, so večje investicije, K/L zraste z 64 na 76,4 in proizvod še naraste.'),
        Q('ic8e7933114', 'V Kireni je GDP/L = 9 · (K/L)^(1/3) in δ = 0,1. Integracija zmanjša tveganja in investicijska stopnja s zraste z 0,20 na 0,25 (bonusni učinek). Za koliko se ravnotežni GDP/L poveča samo zaradi tega učinka (zaokroženo na eno decimalko)?', [
          '6,7',
          '4,5',
          '42,7',
          '10,7'], 1,
          'Pri s = 0,20: GDP/L = 9 · √18 = 38,18; pri s = 0,25: GDP/L = 9 · √22,5 = 42,69. Razlika 4,5. 6,7 je skupni učinek od alokacijskega naprej (42,69 − 36), 10,7 pa vsi trije učinki od začetnih 32.'),
        Q('ica32578c26', 'V Kireni je GDP/L = 8 · (K/L)^(1/3), s = 0,2, δ = 0,1, trenutni K/L pa je 50 (manj od ravnotežja). Kolikšna je neto sprememba kapitala na zaposlenega s·(GDP/L) − δ·(K/L) in kam se giblje K/L?', [
          '−0,89 - K/L pada',
          '5,89 - K/L narašča',
          '0,89 - K/L narašča',
          '5,00 - K/L miruje'], 2,
          'GDP/L = 8 · 50^(1/3) = 29,47; investicije = 0,2 · 29,47 = 5,89; amortizacija = 0,1 · 50 = 5,00. Neto = +0,89 > 0, zato K/L narašča proti ravnotežju 64.'),
        Q('iabf37a979d', 'Model selitev: v domači državi H je MPL_H: w = 100 − 2·L (L v tisočih, w v EUR/uro), dela 26 tisoč ljudi (w = 48). V tuji F je MPL_F: w = 80 − L, dela 50 tisoč (w = 30). Ob prostem pretoku se plači izenačita. Kolikšna je nova plača in koliko delavcev se preseli iz F v H?', [
          '39 EUR/uro, 3 tisoč',
          '36 EUR/uro, 6 tisoč',
          '36 EUR/uro, 12 tisoč',
          '42 EUR/uro, 6 tisoč'], 1,
          'Skupaj je 76 tisoč delavcev. 100 − 2·L_H = 80 − (76 − L_H) → 3·L_H = 96 → L_H = 32, w = 36 EUR/uro; preseli se 32 − 26 = 6 tisoč. 39 EUR je le povprečje začetnih plač.'),
        Q('i8f750ed335', 'Model selitev: v H je MPL_H: w = 100 − 2·L (L v tisočih), pred selitvijo dela 26 tisoč domačih delavcev pri w = 48 EUR/uro. Po priselitvi 6 tisoč delavcev iz F plača pade na 36 EUR/uro. Koliko na uro izgubijo domači delavci v H (prenos k lastnikom kapitala)?', [
          '348 tisoč EUR',
          '36 tisoč EUR',
          '312 tisoč EUR',
          '264 tisoč EUR'], 2,
          'Izguba domačih delavcev = (48 − 36) · 26 = 312 tisoč EUR na uro. Lastniki kapitala dobijo to in še trikotnik ½ · 6 · 12 = 36, skupaj 348; neto dobiček države H je 36.'),
        Q('i7efd7361f4', 'Model selitev: v H je MPL_H: w = 100 − 2·L (L v tisočih), pred selitvijo dela 26 tisoč (w = 48 EUR/uro), po priselitvi 6 tisoč delavcev pa 32 tisoč pri w = 36 EUR/uro. Kolikšen je neto dobiček države H (domači delavci in kapital skupaj) na uro?', [
          '36 tisoč EUR',
          '312 tisoč EUR',
          '348 tisoč EUR',
          '54 tisoč EUR'], 0,
          'Proizvod H naraste za ploščino pod MPL med 26 in 32: ½ · (48 + 36) · 6 = 252; priseljencem gre 36 · 6 = 216, domačim ostane 252 − 216 = 36 tisoč EUR (trikotnik ½ · 6 · 12).'),
        Q('i5a5f0fe858', 'Model selitev: v tuji državi F je MPL_F: w = 80 − L (L v tisočih), pred odselitvijo dela 50 tisoč pri w = 30 EUR/uro. Po odselitvi 6 tisoč delavcev ostane 44 tisoč pri w = 36 EUR/uro. Koliko na uro pridobijo delavci, ki ostanejo v F?', [
          '198 tisoč EUR',
          '282 tisoč EUR',
          '180 tisoč EUR',
          '264 tisoč EUR'], 3,
          'Ostalim 44 tisoč delavcem plača zraste za 6 EUR: (36 − 30) · 44 = 264 tisoč EUR na uro (prenos od lastnikov kapitala). 198 je izpad proizvoda F, 180 plače, ki so jih prej prejemali odseljeni.'),
        Q('i00f24c7467', 'Model selitev: v F je MPL_F: w = 80 − L (L v tisočih); pred odselitvijo dela 50 tisoč pri w = 30 EUR/uro, po odselitvi 6 tisoč delavcev 44 tisoč pri w = 36 EUR/uro. Koliko na uro izgubijo lastniki kapitala v F?', [
          '264 tisoč EUR',
          '282 tisoč EUR',
          '198 tisoč EUR',
          '18 tisoč EUR'], 1,
          'Proizvod F pade za ½ · (36 + 30) · 6 = 198; delavci, ki ostanejo, dobijo 264. Kapital izgubi 264 (prenos) + 18 (trikotnik med MPL in starimi plačami) = 282 tisoč EUR.'),
        Q('ic3a9f83c92', 'Model selitev: MPL_H: w = 100 − 2·L in MPL_F: w = 80 − L (L v tisočih, w v EUR/uro). Pred selitvijo je w_H = 48 (26 tisoč delavcev) in w_F = 30 (50 tisoč); po selitvi 6 tisoč delavcev je plača povsod 36. Kolikšen je skupni (svetovni) dobiček obeh držav na uro?', [
          '36 tisoč EUR',
          '72 tisoč EUR',
          '54 tisoč EUR',
          '198 tisoč EUR'], 2,
          'Proizvod H zraste za ½ · (48 + 36) · 6 = 252, proizvod F pade za ½ · (36 + 30) · 6 = 198. Skupni dobiček = 252 − 198 = 54 tisoč EUR (trikotnik med krivuljama MPL), ker delo preide tja, kjer je bolj produktivno.'),
      ],
    },

    // ------------------------------------------------------------------ grafi: carina velike države in BE-COMP (kolokvijska snov)
    {
      id: 'eeu-grafi-carina-becomp', name: 'Branje grafov: carina velike države in model BE-COMP', part: 'k1', tema: 'grafi', calc: true,
      questions: [
        Q('i38658b25be', 'Velika država H: domače povpraševanje Q = 360 − 2P, domača ponudba Q = −40 + P; izvozna ponudba tujine XS = 4,5P − 350 (P v EUR). Ob prosti trgovini je cena 100 EUR. H uvede specifično carino 20 EUR na enoto. Kolikšni sta nova cena na meji (ki jo prejmejo tuji izvozniki) in domača cena?', [
          'Na meji 100 EUR, doma 120 EUR',
          'Na meji 92 EUR, doma 112 EUR',
          'Na meji 80 EUR, doma 100 EUR',
          'Na meji 92 EUR, doma 120 EUR'], 1,
          'Uvozno povpraševanje MD = 400 − 3P. Ravnotežje s carino: MD(P′ + 20) = XS(P′) → 340 − 3P′ = 4,5P′ − 350 → P′ = 92, domača cena 112. Velika država z carino zniža ceno na meji; cena doma zraste le za 12, ne za 20.'),
        Q('ibcb10f3dcd', 'Velika država H: domače povpraševanje Q = 360 − 2P, domača ponudba Q = −40 + P (P v EUR). Ob prosti trgovini je cena 100 EUR, po uvedbi carine 20 EUR je domača cena 112 EUR. Za koliko enot se zmanjša uvoz?', [
          '24',
          '12',
          '64',
          '36'], 3,
          'Uvoz pri 100 EUR: 160 − 60 = 100; pri 112 EUR: 136 − 72 = 64. Uvoz pade za 36 enot (za 24 zaradi manjšega povpraševanja in za 12 zaradi večje domače ponudbe).'),
        Q('i725eb0d923', 'Velika država H uvede carino 20 EUR na enoto: cena na meji pade s 100 na 92 EUR, domača cena zraste na 112 EUR, uvoz je 64 enot. Koliko carinskih prihodkov v resnici plačajo tuji izvozniki (učinek pogojev menjave)?', [
          '512 EUR',
          '768 EUR',
          '1 280 EUR',
          '800 EUR'], 0,
          'Vsi carinski prihodki so 20 · 64 = 1 280 EUR. Del, ki ga nosijo tuji izvozniki zaradi nižje cene na meji, je (100 − 92) · 64 = 512 EUR; domači potrošniki plačajo (112 − 100) · 64 = 768 EUR.'),
        Q('i436f8170d0', 'Velika država H: domače povpraševanje Q = 360 − 2P, domača ponudba Q = −40 + P. Carina 20 EUR zniža ceno na meji s 100 na 92 EUR, domača cena je 112 EUR, uvoz 64 enot. Kolikšna je neto sprememba blaginje države H?', [
          '−216 EUR',
          '+296 EUR',
          '+512 EUR',
          '−1 776 EUR'], 1,
          'Izgubi neučinkovitosti: proizvodna ½ · 12 · 12 = 72, potrošna ½ · 12 · 24 = 144, skupaj 216. Dobiček pogojev menjave 8 · 64 = 512. ΔW = 512 − 216 = +296 EUR: velika država s to carino pridobi.'),
        Q('ic7fe4947ee', 'Velika država H z domačo ponudbo Q = −40 + P uvede carino; domača cena zraste s 100 na 112 EUR. Za koliko se poveča presežek domačih proizvajalcev?', [
          '720 EUR',
          '864 EUR',
          '792 EUR',
          '1 776 EUR'], 2,
          'Ponudba pri 100 EUR je 60, pri 112 EUR 72. ΔPS = 12 · (60 + 72) / 2 = 792 EUR. 1 776 EUR je izguba potrošnikov (12 · (160 + 136) / 2).'),
        Q('ifb1cba1432', 'Model BE-COMP za eno državo: krivulja COMP μ = 100 / n, krivulja BE μ = n · F / S, kjer je μ pribitek v EUR, n število podjetij, F = 250 EUR fiksnih stroškov podjetja in S = 1 000 enot prodaje na trgu. Kolikšna sta ravnotežno število podjetij in pribitek?', [
          '40 podjetij, pribitek 2,5 EUR',
          '80 podjetij, pribitek 1,25 EUR',
          '20 podjetij, pribitek 5 EUR',
          '10 podjetij, pribitek 10 EUR'], 2,
          'BE: μ = 250n / 1 000 = n / 4. Presečišče z COMP: n / 4 = 100 / n → n² = 400 → n = 20, μ = 100 / 20 = 5 EUR.'),
        Q('i1184cadad5', 'Štiri enake države imajo vsaka 20 podjetij s pribitkom 5 EUR (COMP μ = 100 / n, BE μ = n · 250 / S, S = 1 000 enot na državo). Trgi se združijo v enega. Kaj se zgodi tik po integraciji, preden podjetja izstopijo?', [
          '80 podjetij, pribitek 1,25 EUR - podjetja imajo izgube',
          '20 podjetij, pribitek 5 EUR - nič se ne spremeni',
          '40 podjetij, pribitek 2,5 EUR - dobiček je nič',
          '80 podjetij, pribitek 5 EUR - podjetja imajo dobičke'], 0,
          'Tik po združitvi je na skupnem trgu 4 · 20 = 80 podjetij, konkurenca je ostrejša: μ = 100 / 80 = 1,25 EUR. Na krivulji BE bi pri 80 podjetjih potrebovali μ = 80 · 250 / 4 000 = 5 EUR, zato imajo izgube.'),
        Q('i62ede70de0', 'Model BE-COMP po integraciji štirih enakih držav: COMP μ = 100 / n, BE μ = n · F / S s F = 250 EUR in skupnim trgom S = 4 000 enot (prej 1 000 na državo, 20 podjetij in pribitek 5 EUR v vsaki). Koliko podjetij in kolikšen pribitek je v dolgoročnem ravnotežju?', [
          '80 podjetij, pribitek 1,25 EUR',
          '20 podjetij, pribitek 5 EUR',
          '160 podjetij, pribitek 0,625 EUR',
          '40 podjetij, pribitek 2,5 EUR'], 3,
          'BE: μ = 250n / 4 000 = n / 16. Z COMP: n / 16 = 100 / n → n² = 1 600 → n = 40, μ = 2,5 EUR. Polovica od 80 podjetij izstopi ali se združi, preživela so večja in cenejša, pribitek je nižji kot pred integracijo.'),
        Q('i93fc61ef43', 'V modelu BE-COMP je bil pred integracijo pribitek 5 EUR, v dolgoročnem ravnotežju po integraciji pa 2,5 EUR (tik po integraciji 1,25 EUR). Za koliko odstotkov se je pribitek dolgoročno znižal glede na izhodišče?', [
          '75 %',
          '50 %',
          '25 %',
          '100 %'], 1,
          '(5 − 2,5) / 5 = 50 %. 75 % je kratkoročno znižanje (na 1,25 EUR), ki pa ni vzdržno, ker imajo podjetja izgube.'),
      ],
    },
  ],

  cards: [
    {
      id: 'eeu-c-skp-kohezija', name: 'Kmetijska in kohezijska politika', part: 'izpit', cards: [
        ['Stebra SKP', '1. steber: EKJS - neposredna plačila in tržni ukrepi, v celoti EU, letno. 2. steber: EKSRP - razvoj podeželja, sofinanciran, večleten.'],
        ['Pogojenost (SKP)', 'Polna neposredna plačila le ob spoštovanju predpisanih zahtev ravnanja, standardov dobrega kmetijskega in okoljskega stanja ter delovnih pravic.'],
        ['Ekosheme', 'Prostovoljne okoljske sheme za kmete; članica jim nameni vsaj 25 % neposrednih plačil. Mladi kmetje vsaj 3 %, okolje v EKSRP vsaj 35 %.'],
        ['Strateški načrt SKP', 'Od 2023 en načrt na članico za oba stebra; Komisija ga odobri glede na skupne cilje EU.'],
        ['Kategorije regij 2021-2027', 'BDP na prebivalca po kupni moči: pod 75 % EU-27 manj razvita, 75-100 % prehodna, nad 100 % bolj razvita.'],
        ['Največje stopnje sofinanciranja EU', 'Manj razvite regije in Kohezijski sklad do 85 %, prehodne do 60 %, bolj razvite do 40 % (z izjemami 70 % in 50 %).'],
        ['Sklad za pravični prehod', 'Del kohezijske politike 2021-2027 za regije, odvisne od premoga in ogljično intenzivne industrije (17,5 mrd EUR v cenah 2018).'],
        ['Partnerski načrti 2028-2034 (predlog)', 'Komisija (julij 2025) predlaga en sklad za kohezijo, SKP in notranje zadeve prek nacionalnih in regionalnih partnerskih načrtov; konec 2026 še v pogajanjih.'],
      ],
    },
    {
      id: 'eeu-c-kriza-evro', name: 'Kriza evroobmočja in reševanje', part: 'izpit', cards: [
        ['EFSF in EFSM', 'Začasna mehanizma iz 2010: EFSF - družba držav evroobmočja z jamstvi (440 mrd EUR); EFSM - zadolževanje Komisije z jamstvom proračuna EU (60 mrd EUR).'],
        ['ESM', 'Stalni mehanizem od 2012, medvladna pogodba (člen 136 PDEU); kapital okrog 700 mrd EUR, posojila do 500 mrd EUR; pomoč s pogojenostjo.'],
        ['Memorandum o soglasju', 'Dogovor o pogojih programa pomoči (fiskalna prilagoditev, reforme, banke); izplačila po obrokih ob napredku.'],
        ['OMT', 'Program ECB (2012): neomejeni nakupi kratkoročnih obveznic na sekundarnem trgu za države s programom EFSF/ESM; nikoli uporabljen, a je umiril trge.'],
        ['Začarani krog banke-država', 'Banke držijo domače obveznice, država jamči za banke; težave ene strani zadenejo drugo. Odgovor: bančna unija.'],
      ],
    },
    {
      id: 'eeu-c-konkurenca', name: 'Politika konkurence in državne pomoči', part: 'izpit', cards: [
        ['Člen 101 PDEU v praksi', 'Prepoved kartelov: dogovori o cenah, delitvi trgov, omejevanju proizvodnje; izjema 101(3) ob učinkovitosti in koristi za potrošnike.'],
        ['Zloraba prevladujočega položaja', 'Člen 102: prepovedana je zloraba (plenilske cene, vezana prodaja, zavrnitev dobave), ne sam velik tržni delež.'],
        ['Državna pomoč (člen 107)', 'Državna sredstva + selektivna ugodnost + izkrivljanje konkurence + vpliv na trgovino med članicami; priglasitev Komisiji, nezakonito pomoč je treba vrniti.'],
        ['De minimis', 'Majhna pomoč (do 300 000 EUR na podjetje v treh letih), ki je ni treba priglasiti.'],
      ],
    },
    {
      id: 'eeu-c-slovenija-migracije', name: 'Slovenija v EU, migracije in cilji EU', part: 'izpit', cards: [
        ['Slovenija: pot do evra', 'EU 1. 5. 2004, ERM II 28. 6. 2004 (vsaj 2 leti), evro 1. 1. 2007; najtesnejši je bil inflacijski kriterij.'],
        ['Slovenija in Schengen', 'Od 21. 12. 2007; meja s Hrvaško zunanja schengenska meja do 1. 1. 2023.'],
        ['Razvitost Slovenije', 'BDP na prebivalca po kupni moči okrog 90 % povprečja EU (Eurostat, ocene za 2024-2025); po inovacijskem indeksu 2026 zmerna inovatorka.'],
        ['Dublinska ureditev', 'Za prošnjo za azil je praviloma odgovorna država prvega vstopa; preobremenila je obmejne države.'],
        ['Izjava EU-Turčija (2016)', 'Vračanje z grških otokov v Turčijo, preselitev Sircev 1 : 1, 6 mrd EUR za begunce v Turčiji.'],
        ['Pakt o migracijah in azilu', 'Sprejet 2024, uporablja se od 12. 6. 2026: pregled na meji, mejni postopek, Eurodac, obvezna a prožna solidarnost.'],
        ['Evropa 2020 proti 2030', '2020: zaposlenost 75 %, R&R 3 % BDP, 20/20/20, osip pod 10 %, terciarno 40 %, 20 mio manj revnih. 2030: 78 %, 60 % odraslih v usposabljanju, 15 mio manj revnih.'],
        ['SURE', 'Posojila EU (do 100 mrd EUR, 2020-2022) za sheme skrajšanega delovnega časa; financirana s socialnimi obveznicami, 98,4 mrd EUR 19 članicam.'],
      ],
    },
  ],
};
