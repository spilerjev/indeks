/* Dopolnitev (8. 12. 2026): lastna vsebina po temah. id vprašanja je stalen (CLAUDE.md). */
/* Ravnanje z ljudmi pri delu - teorijski kompleti in kartice. Lastna vprašanja in lastni (izmišljeni) primeri;
   številčna vprašanja preračuna preveri.py. id vprašanja je '?' (dodeli koordinator). */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

const uvod = [
  Q('i600ada4f28', 'Zakaj so ljudje po logiki MČV poseben vir med vsemi viri podjetja?', [
    'Ker so edini vir, ki sprejema odločitve o vseh drugih virih',
    'Ker so v bilanci stanja največja postavka med sredstvi',
    'Ker jih podjetje lahko povsem nadzira s pogodbo o zaposlitvi',
    'Ker se njihova vrednost s časom vedno samodejno povečuje'], 0,
    'Ljudje odločajo o kapitalu, opremi in podatkih; hkrati jih podjetje ne poseduje in ima nad njimi omejen nadzor.'),
  Q('i1f76556a51', 'Podjetje za razvoj programske opreme zapiše postopke testiranja v interni priročnik, po katerem delajo tudi novi sodelavci. Kateri kapital s tem gradi?', [
    'Socialni kapital', 'Psihološki kapital', 'Strukturni kapital', 'Človeški kapital'], 2,
    'Znanje, ujeto v postopke, sisteme in dokumente, je strukturni kapital; v podjetju ostane tudi, ko posamezniki odidejo.'),
  Q('i9493f1e2b6', 'Medicinski tehnik se po neuspešnem posegu hitro zbere in že naslednji dan dela z enako zavzetostjo. Katero sestavino psihološkega kapitala kaže?', [
    'Vestnost', 'Trdoživost', 'Ekstravertnost', 'Sprejemljivost'], 1,
    'Trdoživost je sposobnost, da se po neuspehu ali stresu hitro opomoremo; druge tri možnosti so dimenzije osebnosti iz modela velikih pet.'),
  Q('icaacbfdad7', 'Kaj od naštetega NI sestavina psihološkega kapitala po Luthansu?', [
    'Samoučinkovitost', 'Trdoživost', 'Optimizem', 'Inteligentnost'], 3,
    'Psihološki kapital sestavljajo samoučinkovitost, optimizem, upanje in trdoživost; inteligentnost je kognitivna sposobnost.'),
  Q('if1698548c0', 'Na kaj se nanaša izraz »črna škatla« v raziskovanju MČV?', [
    'Na še slabo pojasnjene poti vpliva praks na uspešnost', 'Na zaupne podatke o plačah, ki jih hrani kadrovska služba',
    'Na neobjavljene poslovne rezultate zasebnih družb', 'Na prepoved merjenja uspešnosti v nekaterih državah'], 0,
    'Vemo, da so prakse MČV povezane z uspešnostjo podjetja, manj pa, prek katerih mehanizmov; to raziskujejo teoretični modeli.'),
  Q('iaa9a53b166', 'Kako se kadrovska funkcija razlikuje od kadrovske dejavnosti?', [
    'Funkcija je operativna, dejavnost pa strateška raven kadrovskega dela',
    'Funkcija je v organizaciji, dejavnost pa na ravni celotne družbe',
    'Funkcijo izvajajo vodje, dejavnost pa izključno kadrovska služba podjetja',
    'Funkcija ureja plače, dejavnost pa vse druge naloge, povezane z ljudmi'], 1,
    'Kadrovska funkcija so dejavnosti, povezane z ljudmi, v organizaciji; kadrovska dejavnost zajema šolstvo, zavode, posrednike in druge institucije na ravni družbe.'),
  Q('if525203213', 'V podjetju Arnika odslej vodje oddelkov sami izvajajo zaposlitvene razgovore in predlagajo nagrade, kadrovska služba pa jim svetuje. Kako imenujemo ta pojav?', [
    'Decentralizacija lastništva', 'Zunanje izvajanje kadrovske funkcije', 'Devolucija kadrovske funkcije', 'Reinženiring kadrovske službe'], 2,
    'Devolucija pomeni prenos kadrovskih nalog s kadrovske službe na linijske vodje.'),
  Q('id2173c0f83', 'Vodja izmene v tovarni embalaže meni, da sta motivacija in razvoj njegovih ljudi izključno naloga kadrovske službe. Kaj je narobe s tem stališčem?', [
    'Nič, saj je to naloga kadrovske službe', 'Vodja je ključni nosilec dela s svojimi ljudmi',
    'Za motivacijo je pristojen izključno sindikat', 'Za razvoj ljudi skrbi le vrhnji menedžment'], 1,
    'Neposredni vodje vsak dan vplivajo na motivacijo, uspešnost in razvoj sodelavcev; kadrovska služba jih pri tem podpira.'),
  Q('idf92858b2e', 'Kadrovica vodi uvajanje novega informacijskega sistema in pomaga zaposlenim, da sprejmejo nov način dela. Katero Ulrichovo vlogo opravlja?', [
    'Agent sprememb', 'Funkcionalni strokovnjak', 'Zaveznik zaposlenih', 'Notranji revizor'], 0,
    'Agent sprememb je usmerjen v ljudi in prihodnost: vodi preobrazbe in spremembe kulture.'),
  Q('i7b3fbc32f4', 'Kaj je bilo značilno za zgodnje obdobje razvoja kadrovske funkcije (kadrovska administracija)?', [
    'Vključenost kadrovikov v oblikovanje poslovne strategije',
    'Poudarek na administrativnih opravilih, evidencah in pogodbah',
    'Merjenje donosnosti naložb v človeški kapital',
    'Prenos odgovornosti za uspešnost ljudi na linijske vodje'], 1,
    'Kadrovska administracija se je ukvarjala predvsem z evidencami in formalnostmi; strateški poudarek je prišel šele z MČV.'),
  Q('ic3a84c7a70', 'Kdaj so ljudje po logiki virov vir TRAJNE konkurenčne prednosti?', [
    'Ko ima podjetje več zaposlenih kot konkurenti v panogi',
    'Ko podjetje zaposli nekaj znanih strokovnjakov s trga',
    'Ko je ravnanje z ljudmi vredno, redko in težko posnemljivo',
    'Ko so plače zaposlenih opazno nižje od povprečja panoge'], 2,
    'Trajna prednost izhaja iz vrednosti, redkosti, težke posnemljivosti in nezamenljivosti; posameznega zvezdnika konkurent lahko preprosto zaposli.'),
  Q('iefe5d82500', 'Kaj danes najbolj zaostruje boj za kadre v Sloveniji in drugih razvitih državah?', [
    'Upadanje števila delovnih mest zaradi deindustrializacije',
    'Hitro naraščanje števila mladih, ki vstopajo na trg dela',
    'Odprava minimalne plače in drugih zakonskih omejitev',
    'Staranje prebivalstva in več upokojitev kot vstopov na trg'], 3,
    'Demografske spremembe pomenijo veliko nadomestitvenih potreb in premalo novih delavcev, zato je trg dela tesen.'),
  Q('i3d697c6122', 'Med katere tri temeljne naloge menedžmenta pri gradnji prednosti z ljudmi sodi poleg pridobivanja pravih ljudi in zagotavljanja njihove uspešnosti še:', [
    'zmanjševanje tveganj, povezanih z ljudmi',
    'zniževanje plač pod raven panoge',
    'čim večje število zaposlenih za določen čas',
    'centralizacija vseh odločitev v kadrovski službi'], 0,
    'Tveganja so npr. odhod ključnih ljudi, zdravstvene težave in etične kršitve.'),
  Q('i2e9392f6fa', 'Kako se sodobni MČV razlikuje od klasičnega kadrovskega menedžmenta?', [
    'Ukvarja se le z zaposlovanjem in odpuščanjem',
    'Kadrovske prakse povezuje s strategijo in spremlja njihove učinke',
    'Odgovornost za ljudi prenese izključno na kadrovsko službo',
    'Ne upošteva interesov zaposlenih, le cilje lastnikov'], 1,
    'Značilnosti MČV so strateški pristop, usklajenost praks, odgovornost vodij in spremljanje uspešnosti kadrovskih aktivnosti.'),
];

const kultura = [
  Q('i423a031213', 'Kateri ukrep po modelu zmožnosti × motivacija × priložnosti neposredno izboljša PRILOŽNOSTI za uspešno delo?', [
    'Usposabljanje za novo programsko opremo', 'Zanesljivejša oprema in jasna pooblastila',
    'Bonus za doseganje mesečnih ciljev', 'Izbira kandidatov z več izkušnjami'], 1,
    'Priložnosti so pogoji za delo: oprema, sredstva, pooblastila in podpora. Usposabljanje in izbira krepita zmožnosti, bonus pa motivacijo.'),
  Q('i5d876da3b3', 'Kuharica je odlično usposobljena in zelo zagnana, a kuhinja nima delujoče opreme in surovin. Kateri dejavnik uspešnosti ji manjka?', [
    'Zmožnosti oz. znanje', 'Priložnosti oz. pogoji', 'Motivacija za delo', 'Samoučinkovitost'], 1,
    'Pogoji za delo (oprema, sredstva, podpora) so tretji člen modela uspešnosti.'),
  Q('ib358bba9c2', 'Katera dimenzija modela velikih pet opisuje odgovornost, natančnost in spoštovanje rokov?', [
    'Sprejemljivost', 'Ekstravertnost', 'Odprtost za izkušnje', 'Vestnost'], 3,
    'Vestnost je med vsemi dimenzijami najbolj splošno povezana z delovno uspešnostjo.'),
  Q('i76c99df77e', 'Katera lastnost NE sodi v model velikih pet?', [
    'Natančnost', 'Čustvena stabilnost', 'Sprejemljivost', 'Ekstravertnost'], 0,
    'Model sestavljajo odprtost, vestnost, ekstravertnost, sprejemljivost in čustvena stabilnost (nevroticizem).'),
  Q('i8ef059612f', 'Katera plast organizacijske kulture je najgloblja in najmanj vidna?', [
    'Artefakti, kot so prostori in način oblačenja',
    'Rituali in simboli organizacije',
    'Temeljne, samoumevne predpostavke',
    'Zapisane vrednote na spletni strani'], 2,
    'V modelu ledene gore so na površju artefakti, pod njimi vrednote in norme, najgloblje pa skrite temeljne predpostavke.'),
  Q('i02638f01d1', 'V razvojni agenciji cenijo eksperimentiranje, tveganje in hitro uvajanje novosti na trg. Kateri tip kulture po Cameronu in Quinnu je to?', [
    'Hierarhična (birokratska) kultura', 'Razvojna kultura (adhokracija)', 'Klanska (družinska) kultura', 'Racionalna (tržna) kultura'], 1,
    'Razvojna kultura združuje fleksibilnost in zunanji fokus: inovacije in prilagajanje trgu.'),
  Q('id45068ff8c', 'Kateri par osi uporablja model kulture Trompenaarsa in Woolliamsove?', [
    'Fleksibilnost ali stabilnost ter notranji ali zunanji fokus',
    'Neodvisnost ali soodvisnost ter fleksibilnost ali stabilnost',
    'Individualizem ali kolektivizem ter kratkoročnost ali dolgoročnost',
    'Egalitarnost ali hierarhija ter usmerjenost k ljudem ali k nalogam'], 3,
    'Iz teh osi nastanejo družina, Eifflov stolp, vodena raketa in inkubator.'),
  Q('i7a7c8361e1', 'Projektna organizacija z ravno strukturo je usmerjena v cilje in rezultate projektov, vodje pa imajo malo formalne moči. Kateri tip po Trompenaarsu je to?', [
    'Vodena raketa', 'Družinski tip', 'Eifflov stolp', 'Inkubator'], 0,
    'Vodena raketa je egalitarna in usmerjena k nalogam; inkubator je egalitaren, a usmerjen k ljudem in ustvarjalnosti.'),
  Q('i36b9caf183', 'Kaj opisuje načelo ASA (privlačnost, izbira, odhajanje)?', [
    'Postopek uvajanja novinca v prvih treh mesecih zaposlitve',
    'Zaporedje korakov pri spreminjanju kulture od zgoraj navzdol',
    'Kako organizacija z izbiro in odhodi postaja vse bolj enotna',
    'Tri vrste fluktuacije, ki jih spremljamo v kadrovski analitiki'], 2,
    'Ljudi privlačijo organizacije, ki so jim podobne, te izbirajo podobne, neprilagojeni pa odidejo.'),
  Q('i8c2eb46312', 'Katera trditev o močni organizacijski kulturi drži?', [
    'Je vedno prednost, ker zmanjša potrebo po nadzoru',
    'Lahko je slabost, če ni usklajena s strategijo in okoljem',
    'Nastane, kadar vodstvo zapiše vrednote v pravilnik',
    'Je značilna za organizacije brez subkultur'], 1,
    'Močna kultura usmerja vedenje, a zavira spremembe in raznolikost; neusklajena je lahko velika ovira.'),
  Q('idd812a2972', 'Kako je pri spreminjanju organizacijske kulture najbolje začeti?', [
    'Z razglasitvijo novih vrednot na zboru zaposlenih',
    'Z zamenjavo vseh vodij v enem letu',
    'Z delavnicami o kulturi za vse zaposlene hkrati',
    'Z ugotavljanjem trenutne kulture in opredelitvijo želene'], 3,
    'Najprej ugotovimo, kakšna kultura je in kakšno želimo; spremembo nato podpremo z vodji, pogovori, strukturo in sistemi.'),
  Q('i8b05afd559', 'V čem se klima razlikuje od kulture?', [
    'Klima je trenutna zaznava okolja, kultura pa globlje skupne vrednote',
    'Klima je zapisana v aktih podjetja, kultura pa je neformalna',
    'Klima velja za celotno državo, kultura pa za posamezno organizacijo',
    'Klima se spreminja počasneje kot kultura, ker je globlje zakoreninjena'], 0,
    'Klima je bolj površinska in hitreje spremenljiva; kultura pojasnjuje, zakaj je okolje tako.'),
  Q('i4bd3d0a3b6', 'V timu razvijalcev lahko vsak brez strahu pred posledicami pove za svojo napako ali nestrinjanje z vodjo. Kako imenujemo takšno ozračje?', [
    'Obrambna klima', 'Klima tržnega okolja', 'Psihološka varnost', 'Izmenjava vodja-zaposleni'], 2,
    'Psihološka varnost je prepričanje, da je v skupini varno tvegati, govoriti o napakah in izražati nestrinjanje.'),
  Q('i1af3458ccc', 'Kaj pomeni, da so »prave« vrednote podjetja razvidne iz kadrovskih odločitev?', [
    'Da morajo vrednote biti zapisane v pogodbi o zaposlitvi',
    'Da o vrednotah sklepamo iz tega, kdo je nagrajen in kdo odpuščen',
    'Da kadrovska služba sama in brez vodstva določa vrednote podjetja',
    'Da so vrednote pomembne le pri izbiri novih sodelavcev'], 1,
    'Izbira, nagrajevanje, napredovanje in odpuščanje dejansko vzpostavljajo in vzdržujejo kulturo.'),
];

const nacrtovanje = [
  Q('i33ed5b6167', 'Pekarna načrtuje za prihodnje leto 2.880.000 € prodaje, en zaposleni pa ustvari 96.000 € prodaje. Zdaj ima 27 zaposlenih, med letom pa pričakuje 2 upokojitvi. Koliko ljudi mora dodatno zagotoviti?', [
    '3', '5', '30', '7'], 1,
    'Potreba = 2.880.000 / 96.000 = 30; notranja ponudba = 27 − 2 = 25; primanjkljaj = 30 − 25 = 5.'),
  Q('i45e4a2b85f', 'Skupina vodij brez medsebojnega stika v več krogih anonimno oceni, koliko programerjev bo podjetje potrebovalo čez tri leta, in po vsakem krogu vidi povzetek ocen drugih. Katera metoda je to?', [
    'Analiza trenda', 'Regresijska analiza', 'Delfi metoda', 'Ocena na palec'], 2,
    'Delfi metoda je kvalitativna: anonimni strokovnjaki v več krogih zbližujejo ocene.'),
  Q('i4f9f629d9c', 'Za kaj podjetje predvsem uporablja matriko prehodnosti?', [
    'Za napoved notranje ponudbe ljudi na posameznih delovnih mestih',
    'Za izbiro najboljšega kandidata med več prijavljenimi',
    'Za določanje višine nagrade za uspešnost posameznika',
    'Za vrednotenje zahtevnosti delovnih mest pri določanju plač'], 0,
    'Matrika prikazuje verjetnosti, da zaposleni ostanejo, napredujejo, nazadujejo ali odidejo, in tako napove notranjo ponudbo.'),
  Q('i64e7671718', 'V matriki prehodnosti je pri prodajalcih v stolpcu »odhod« vrednost 0,25. Podjetje ima 40 prodajalcev. Koliko jih bo po napovedi v letu odšlo?', [
    '10', '4', '25', '30'], 0,
    'Napovedani odhodi = 40 · 0,25 = 10 prodajalcev.'),
  Q('i42c9937b9f', 'Kaj prikazuje nadomestitvena shema?', [
    'Verjetnosti prehodov med skupinami delovnih mest',
    'Možne naslednike za ključna mesta in njihovo zrelost',
    'Gibanje števila zaposlenih skozi pretekla leta',
    'Razmerje med stalno in začasno zaposlenimi'], 1,
    'Shema nasledstev za vsako ključno mesto navede kandidate in koliko razvoja še potrebujejo.'),
  Q('i997d4b6809', 'Po modelu arhitekture človeških virov (Lepak in Snell) kako ravnamo s skupino, katere človeški kapital ima visoko vrednost in visoko specifičnost?', [
    'Najamemo jo prek agencije, kadar jo potrebujemo',
    'Delo zaupamo zunanjim izvajalcem z natančno pogodbo',
    'Ljudi razvijamo sami in jih dolgoročno zadržujemo',
    'Sodelujemo z njimi le za čas posameznega projekta'], 2,
    'Ključni zaposleni (visoka vrednost, visoka specifičnost) so jedro, v katero podjetje dolgoročno vlaga.'),
  Q('i32e691da4a', 'Proizvajalec sladoleda poleti začasno najame agencijske delavce in uvede nadure, pozimi pa jih opusti. Katero vrsto prilagodljivosti uporablja?', [
    'Funkcionalno prilagodljivost', 'Plačno prilagodljivost', 'Prostorsko prilagodljivost', 'Numerično prilagodljivost'], 3,
    'Numerična prilagodljivost spreminja število ljudi ali delovnih ur; funkcionalna razporeja iste ljudi na različne naloge.'),
  Q('i8954f76a20', 'Kateri od ukrepov za reševanje primanjkljaja NI alternativa klasični zaposlitvi za nedoločen čas?', [
    'Najem zunanjih svetovalcev', 'Izločanje dejavnosti k podizvajalcu', 'Študentsko delo prek napotnice', 'Napredovanje sodelavca na višje mesto'], 3,
    'Napredovanje je notranji vir kandidatov za mesto, a primanjkljaja ljudi v podjetju ne zmanjša; druge možnosti nadomestijo novo zaposlitev.'),
  Q('i2c9135ffbd', 'Kaj je privabljanje kandidatov?', [
    'Oblikovanje dovolj velikega bazena ustreznih kandidatov',
    'Proces izločanja neprimernih kandidatov iz bazena prijavljenih',
    'Postopek sklenitve pogodbe o zaposlitvi z izbranim kandidatom',
    'Uvajanje novinca v delo in kolektiv v prvih tednih'], 0,
    'Privabljanje ustvari bazen kandidatov; izbiranje iz njega izloča.'),
  Q('i3d468965cc', 'Katera je tipična SLABOST zapolnjevanja mest z notranjimi kandidati?', [
    'Višji stroški oglaševanja in izbire',
    'Manj novih idej in možne zamere neizbranih sodelavcev',
    'Slabše poznavanje kandidatovih preteklih rezultatov',
    'Daljši čas, potreben za zapolnitev mesta'], 1,
    'Notranji viri so cenejši in hitrejši, a prinesejo manj svežih pogledov in lahko sprožijo verigo premestitev ter zamere.'),
  Q('i496cadc136', 'Kandidatka se za delodajalca zanima, ker ga dojema kot inovativnega in prestižnega. Na katero sestavino znamke delodajalca se odziva?', [
    'Na instrumentalno', 'Na izkustveno', 'Na simbolno', 'Na zakonsko'], 2,
    'Simbolne sestavine so lastnosti, ki jih pripisujemo organizaciji; instrumentalne so plača, lokacija, ugodnosti.'),
  Q('i979469949d', 'Kaj je ponudba vrednosti za zaposlene (EVP)?', [
    'Edinstven skupek ugodnosti, ki jih nudi prav ta delodajalec',
    'Zakonsko določen minimalni paket pravic iz delovnega razmerja',
    'Ocena tržne vrednosti posameznega zaposlenega pri prevzemu',
    'Seznam pogojev za opravljanje dela, objavljen v razpisu'], 0,
    'EVP je jedro znamke delodajalca: kaj ponujamo in v čem se razlikujemo od drugih delodajalcev.'),
  Q('id360747acf', 'Podjetje oglas za programerje objavi le v tiskanem regionalnem časopisu. Kaj s tem že vnaprej naredi?', [
    'Vpliva na to, kdo izve za mesto in se prijavi', 'Zagotovi, da se prijavijo vsi ustrezni programerji',
    'Izpolni zakonsko zahtevo po objavi v tisku', 'Poveča veljavnost poznejših izbirnih metod'], 0,
    'Izbira kanala in vsebine oglasa določi, kdo bo oglas sploh opazil; način privabljanja je zato že neke vrste predizbor.'),
  Q('i2a16dbf04c', 'Kaj je glavna past spletnega in avtomatiziranega privabljanja?', [
    'Višji stroški in počasnejši postopek od klasičnih oglasov',
    'Varstvo podatkov in izključevanje digitalno manj veščih',
    'Bistveno manjši doseg kandidatov kot pri tiskanih oglasih',
    'Nemožnost ciljanja določenih skupin in profilov kandidatov'], 1,
    'E-privabljanje je cenejše in hitrejše, odpira pa vprašanja zasebnosti (GDPR), pristranskosti algoritmov in dostopnosti.'),
];

const izbiranje = [
  Q('ifa90e58efa', 'Podjetje pri izbiri preverja predvsem, ali bo kandidat delil vrednote podjetja in se ujemal z njegovo strategijo. Katero raven ujemanja ocenjuje?', [
    'Mikro raven: oseba - delovno mesto', 'Makro raven: oseba - organizacija', 'Mezo raven: oseba - skupina', 'Raven oseba - poklic'], 1,
    'Makro raven je ujemanje z organizacijo, njeno kulturo in strategijo.'),
  Q('i0a9ae9d641', 'Pri katerem intervjuju več spraševalcev hkrati intervjuva enega kandidata?', [
    'Pri skupinskem', 'Pri stresnem', 'Pri situacijskem', 'Pri panelnem'], 3,
    'Panelni intervju: več spraševalcev, en kandidat. Pri skupinskem je hkrati prisotnih več kandidatov.'),
  Q('i4b4d1fd632', '»Opišite konkreten primer, ko ste morali v zadnjem letu pomiriti jeznega kupca. Kaj ste naredili?« Za kakšno vprašanje gre?', [
    'Vedenjsko vprašanje o preteklosti', 'Hipotetično situacijsko vprašanje', 'Stresno vprašanje pod pritiskom', 'Vprašanje za preverjanje reference'], 0,
    'Vedenjsko vprašanje izhaja iz predpostavke, da preteklo vedenje napoveduje prihodnje; situacijsko sprašuje »kaj bi storili, če«.'),
  Q('i71169adbde', 'Kaj naredi intervju STRUKTURIRAN?', [
    'Da ga vodi več spraševalcev iz različnih oddelkov',
    'Da poteka po videokonferenci in je v celoti posnet',
    'Da vsi kandidati dobijo ista vprašanja in enako lestvico',
    'Da kandidata namerno izpostavimo pritisku in stresu'], 2,
    'Enaka vprašanja in ocenjevalna lestvica povečajo primerljivost in veljavnost.'),
  Q('iae095b07d3', 'Katera metoda izbire ima med naštetimi NAJVIŠJO napovedno veljavnost za bodočo uspešnost pri delu?', [
    'Nestrukturiran pogovor s kandidatom', 'Analiza pisave (grafologija)', 'Pisna priporočila prejšnjih delodajalcev', 'Strukturiran intervju'], 3,
    'Strukturirani intervju, testi splošnih sposobnosti in delovni vzorci sodijo med najbolj veljavne metode; grafologija praktično nima veljavnosti.'),
  Q('ib38464e334', 'Kaj pomeni veljavnost izbirne metode?', [
    'Da metoda ob ponovitvi da podoben rezultat',
    'Da metoda res napoveduje uspešnost pri delu',
    'Da je metoda zakonita in je kandidati ne zavrnejo',
    'Da je metoda poceni in jo lahko izvedemo hitro'], 1,
    'Veljavnost je napovedna moč; ponovljivost rezultatov je zanesljivost.'),
  Q('i8c30608103', 'Pri izbiri prevajalca so uteži merila: znanje jezika 0,5, hitrost 0,3, poznavanje stroke 0,2. Kandidat dobi ocene 3, 5 in 4 (lestvica 1-5). Kolikšen je njegov uteženi seštevek?', [
    '4,00', '3,80', '3,40', '12,00'], 1,
    '0,5 · 3 + 0,3 · 5 + 0,2 · 4 = 1,5 + 1,5 + 0,8 = 3,8.'),
  Q('ic0666966dd', 'Kandidat ima pri uteženem seštevku najvišjo oceno, a ne izpolnjuje izločilnega merila (zahtevane licence). Kaj naredimo?', [
    'Ga izberemo, ker visoka skupna ocena nadomesti manjkajoče merilo',
    'Ga uvrstimo na drugo mesto in izberemo, če prvi odstopi',
    'Ga izločimo, ker izločilnega merila ni mogoče nadomestiti z drugimi',
    'Mu odštejemo nekaj točk in ponovno izračunamo vrstni red'], 2,
    'Izločilna merila so nekompenzacijska: kdor jih ne izpolni, izpade ne glede na druge ocene.'),
  Q('i28d1c0eba3', 'Zakaj izbira poteka v več krogih, kjer na začetku uporabimo cenejše metode?', [
    'Ker zakon zahteva najmanj tri kroge izbire',
    'Ker kandidati v prvem krogu niso dovolj pripravljeni',
    'Ker so dražje metode manj veljavne od cenejših',
    'Ker drage metode uporabimo le na ožjem krogu'], 3,
    'Zaporedna »gostejša sita« zmanjšajo stroške: veliko kandidatov presejemo poceni, drage metode pa uporabimo na ožjem krogu.'),
  Q('iac5ba45443', 'Kaj sme delodajalec po ZDR-1 od kandidatov zahtevati v postopku zaposlovanja?', [
    'Le dokazila o izpolnjevanju pogojev za delo', 'Tudi podatke o družinskih načrtih',
    'Tudi potrdilo, da kandidat ni član sindikata', 'Tudi podatke o veroizpovedi kandidata'], 0,
    'Delodajalec sme zahtevati le dokazila o izpolnjevanju pogojev za delo; podatki o družini, veri ali sindikalnem članstvu niso povezani z delom.'),
  Q('ib64793c3f8', 'Kaj je značilno za socializacijo novega sodelavca?', [
    'Seznanjanje z delovnimi postopki, orodji in standardi dela',
    'Spoznavanje sodelavcev, vrednot in nepisanih pravil',
    'Preverjanje znanja ob koncu poskusnega dela',
    'Usposabljanje za varno delo na delovnem mestu'], 1,
    'Socializacija je uvajanje v kolektiv in kulturo; orientacija je uvajanje v delo.'),
  Q('i5e16aa70f5', 'Kdaj se uvajanje novega sodelavca dejansko začne?', [
    'Prvi dan dela, ko dobi dostop do prostorov',
    'Po koncu poskusnega dela in prve ocene',
    'Ko mu vodja dodeli prvo samostojno nalogo',
    'Že med izbiro, ko si ustvari prvi vtis'], 3,
    'Prvi vtis nastane že v zaposlitvenem postopku; uvajanje je dolgotrajen proces, ki traja več mesecev.'),
  Q('ib82deebfac', 'Novinca v logističnem podjetju v drugem mesecu vključijo v simulacijo izrednega dogodka v skladišču, kjer se uči z delom. Kateri rezultat uvajanja (pet »I«) s tem krepijo?', [
    'Vtis', 'Družbeno vključevanje', 'Vsrkanje', 'Neodvisno delovanje'], 2,
    'Vsrkanje pomeni učenje z delom skozi zahtevne in zapomnljive izkušnje, npr. simulacije in igre vlog.'),
  Q('i6b5f2fa968', 'Kaj je ocenjevalni center?', [
    'Postopek z več nalogami in več ocenjevalci, ki opazujejo vedenje kandidatov',
    'Zunanja agencija, ki namesto podjetja izvede celoten izbor',
    'Spletna platforma za razvrščanje življenjepisov po ključnih besedah',
    'Oddelek kadrovske službe, ki hrani rezultate testov'], 0,
    'V ocenjevalnem centru kandidati opravljajo več simuliranih nalog (razprava, igra vlog), ocenjuje pa jih več opazovalcev.'),
];

const analizaDela = [
  Q('i0aa18df5d4', 'Kaj je razlika med delovnim mestom in pozicijo?', [
    'Na enem delovnem mestu je lahko več pozicij, po ena na izvajalca',
    'Delovno mesto je v javnem sektorju, pozicija pa v zasebnem',
    'Pozicija je širša od delovnega mesta, saj zajema več oddelkov',
    'Delovno mesto je vezano na osebo, pozicija pa na organizacijsko enoto'], 0,
    'Na enem delovnem mestu je lahko več pozicij, za vsakega izvajalca ena.'),
  Q('i9956895a07', 'Kaj od naštetega sodi v analizo potrebnih zmožnosti, ne pa v analizo dela?', [
    'Pristojnosti', 'Delovne razmere', 'Sredstva in pripomočki za delo', 'Funkcionalna znanja'], 3,
    'Analiza dela opisuje, kaj se dela (naloge, odgovornosti, pristojnosti, razmere); analiza zmožnosti, koga potrebujemo (izobrazba, izkušnje, znanja, psihofizične lastnosti).'),
  Q('i937f0df552', 'Kateri akt podjetja določa delovna mesta, njihove opise in pogoje za njihovo zasedbo?', [
    'Akt o sistemizaciji delovnih mest', 'Kolektivna pogodba dejavnosti', 'Letni načrt usposabljanja', 'Pravilnik o ocenjevanju uspešnosti'], 0,
    'Sistemizacija je temeljni organizacijski akt s seznamom delovnih mest, opisi in zahtevami.'),
  Q('i8ed059ee81', 'Izkušeni gasilci opišejo konkretne intervencije, pri katerih je ravnanje posameznika odločilno pripomoglo k uspehu ali neuspehu, analitik pa iz opisov izlušči ključna vedenja. Katera metoda analize dela je to?', [
    'Dnevnik dela (samoopazovanje)', 'Strukturiran vprašalnik', 'Metoda kritičnih dogodkov', 'Opazovanje pri delu'], 2,
    'Metoda kritičnih dogodkov temelji na opisih izrazito uspešnega in neuspešnega ravnanja.'),
  Q('i9e03012d46', 'Pri katerem delu je študija gibov in časa NAJMANJ uporabna?', [
    'Pri ročnem sestavljanju elektronskih vezij', 'Pri razvrščanju pošiljk v sortirnem centru',
    'Pri pripravi strateškega načrta trženja', 'Pri polnjenju steklenic na polnilni liniji'], 2,
    'Študija gibov in časa razčleni ponavljajoče se fizične operacije; umskega, ustvarjalnega dela tako ni mogoče razčleniti.'),
  Q('if305ed1bcd', 'Za katero delo je najbolj primerna metoda dnevnika dela (samoopazovanja)?', [
    'Za rutinsko delo na tekočem traku', 'Za umsko delo, ki ga ni mogoče opazovati', 'Za delo, ki ga želimo primerjati med več podjetji', 'Za fizično zahtevno delo na prostem'], 1,
    'Umskega dela ni mogoče opazovati, zato ga izvajalec sam beleži; metoda je najbolj subjektivna.'),
  Q('ifa7fc7da79', 'Kaj je kompetenca v smislu MČV?', [
    'Pravica zaposlenega, da o nečem samostojno odloča',
    'Formalna izobrazba, zahtevana za delovno mesto',
    'Zapisana naloga v opisu dela posameznika',
    'Vzorec znanj in vedenj, ki loči odlične od povprečnih'], 3,
    'Kompetenca je zmožnost, ne pristojnost; razlikuje odlične izvajalce od povprečnih.'),
  Q('icc3231eeb9', 'Proizvajalec koles razdeli sestavljanje na zelo kratke, ponavljajoče se operacije, da skrajša usposabljanje. Katero tveganje je pri tem največje?', [
    'Več poškodb zaradi težkega dvigovanja', 'Upad zadovoljstva zaradi monotonije',
    'Daljše uvajanje novih delavcev', 'Večja potreba po samostojnem odločanju'], 1,
    'Mehanistični pristop prinese učinkovitost in kratko usposabljanje, a delo postane enolično, kar zniža zadovoljstvo in motivacijo.'),
  Q('i0487b24069', 'Kaj je glavna SLABOST biološkega (ergonomskega) pristopa k oblikovanju dela?', [
    'Monotonija in dolgočasje pri delu', 'Večja možnost napak in nesreč pri delu',
    'Stroški prilagoditve opreme', 'Daljši čas usposabljanja delavcev'], 2,
    'Ergonomski pristop zmanjša fizični napor in zdravstvene težave, zahteva pa vlaganja v opremo in prostore.'),
  Q('i5e69b15472', 'Delovno mesto ima ocene (lestvica 1-7): raznolikost 6, zaokroženost 5, pomen 4, samostojnost 1, povratna informacija 5. Kolikšen je motivacijski potencial dela po Hackmanu in Oldhamu?', [
    '21', '75', '25', '125'], 2,
    'MPD = ((6 + 5 + 4) / 3) · 1 · 5 = 5 · 1 · 5 = 25. Nizka samostojnost močno zniža potencial.'),
  Q('i82c72e8dc8', 'Katera značilnost dela po Hackmanu in Oldhamu pove, da delavec opravi zaokroženo celoto in vidi končni izdelek?', [
    'Raznolikost potrebnih veščin', 'Pomen naloge za druge', 'Samostojnost pri delu', 'Zaokroženost naloge'], 3,
    'Zaokroženost naloge je opravljanje celote od začetka do konca.'),
  Q('i306b005162', 'Knjižničarki, ki doslej le izposoja gradivo, prepustijo še načrtovanje programa dogodkov in odločanje o nakupu knjig v okviru proračuna. Katera tehnika je to?', [
    'Obogatitev dela', 'Razširitev dela', 'Kroženje med delovnimi mesti', 'Poenostavljanje dela'], 0,
    'Dodajanje načrtovanja, odločanja in odgovornosti je navpična obogatitev; več istovrstnih nalog bi bila razširitev.'),
  Q('i8fbd4c7ec8', 'Skladiščnici, ki doslej le prevzema blago, dodajo še izdajo blaga in štetje zalog podobne zahtevnosti. Kaj je to?', [
    'Obogatitev dela', 'Avtonomna delovna skupina', 'Razširitev dela', 'Reinženiring'], 2,
    'Vodoravno dodajanje nalog podobne zahtevnosti je razširitev dela.'),
  Q('if8bef02eb6', 'Kaj je samoiniciativno oblikovanje dela (job crafting)?', [
    'Ko kadrovska služba na novo napiše vse opise delovnih mest',
    'Ko zaposleni sam prilagodi naloge svojim interesom',
    'Ko vodja zaposlenemu odvzame del nalog zaradi preobremenjenosti',
    'Ko podjetje delo preda zunanjemu izvajalcu'], 1,
    'Job crafting izhaja od zaposlenega in je pogost v decentraliziranih organizacijah.'),
];

const uspesnost = [
  Q('i5bdeab2a2a', 'Kaj uravnava motivacija za delo?', [
    'Raven, smer in vztrajnost vlaganja truda',
    'Višino plače, napredovanje in delovni čas',
    'Izobrazbo, izkušnje in sposobnosti',
    'Kulturo, strukturo in strategijo organizacije'], 0,
    'Motivacija določa, koliko truda vložimo, kam ga usmerimo in kako dolgo vztrajamo.'),
  Q('i36bd5257f1', 'Po Herzbergu kaj se zgodi, če podjetje izboljša delovne pogoje in nadzor, ne spremeni pa vsebine dela?', [
    'Zaposleni bodo bistveno bolj motivirani za delo',
    'Zmanjša se nezadovoljstvo, motivacija pa ne naraste bistveno',
    'Poveča se zadovoljstvo, nezadovoljstvo pa ostane enako',
    'Nič se ne spremeni, ker so pogoji motivatorji'], 1,
    'Pogoji in nadzor so higieniki: preprečujejo nezadovoljstvo, motivatorji pa so dosežek, priznanje, delo samo in odgovornost.'),
  Q('i77214f7656', 'Katere tri potrebe preučuje McClelland?', [
    'Eksistenčne, povezanosti in rasti',
    'Avtonomijo, kompetentnost in povezanost',
    'Varnost, pripadnost in samouresničevanje',
    'Dosežke, pripadnost in moč'], 3,
    'McClelland govori o pridobljenih potrebah po dosežkih, pripadnosti in moči; eksistenčne, povezanosti in rasti so Alderferjeve.'),
  Q('ib0e53b405c', 'Receptor izve, da prijatelj na enakem delu v drugem hotelu za enak trud prejme opazno več. Katera teorija najbolje pojasni njegovo nezadovoljstvo?', [
    'Teorija pričakovanj (Vroom)', 'Teorija pravičnosti (Adams)', 'Teorija potreb (Maslow)', 'Teorija samoodločanja'], 1,
    'Adams: razmerje svojih prejemkov in vložkov primerjamo z razmerjem drugih; neenakost zmanjša motivacijo.'),
  Q('i98dd177038', 'Zaposlena je prepričana, da bo z dodatnim trudom zanesljivo dosegla cilj (pričakovanje 0,9) in da ji je nagrada zelo všeč (valenca 8), a ve, da podjetje obljubljenih nagrad nikoli ne izplača (instrumentalnost 0). Kolikšna je njena motivacija po Vroomu?', [
    '7,2', '8,9', '0', '0,9'], 2,
    'M = pričakovanje × instrumentalnost × valenca = 0,9 · 0 · 8 = 0. Če je en člen nič, motivacije ni.'),
  Q('i1e2e02e1ae', 'Kateri trije dejavniki po teoriji samoodločanja hranijo notranjo motivacijo?', [
    'Plača, varnost in napredovanje', 'Pohvala, kazen in nadzor', 'Cilji, povratna informacija in nagrada', 'Avtonomija, kompetentnost in povezanost'], 3,
    'Deci in Ryan: avtonomija, zaznana kompetentnost in povezanost z drugimi.'),
  Q('ie242a292de', 'Vodja klicnega centra vsem operaterjem določi, da morajo na dan obdelati najmanj 60 klicev. Za kaj gre?', [
    'Za individualni cilj', 'Za standard delovne uspešnosti', 'Za ključni kazalnik podjetja', 'Za osebni razvojni načrt'], 1,
    'Standard je enak za vse na istem delovnem mestu in dosegljiv za večino; individualni cilj bi bil prilagojen posamezniku in dogovorjen z njim.'),
  Q('i0f21fde9f5', 'Kaj dodaja črka S v razširitvi SMARTS?', [
    'Da je cilj podprt s sistemom nagrajevanja', 'Da cilj predstavlja izziv, ki zahteva napor', 'Da je cilj zapisan v sistemizaciji', 'Da cilj določi izključno vodja'], 1,
    'SMARTS doda »stretch«: cilj naj bo zahteven, a dosegljiv.'),
  Q('ie26dca770d', 'Bolnišnica pri medicinskih sestrah spremlja delež pacientov, ki so ob odpustu zadovoljni z oskrbo. Kakšno merilo uspešnosti je to?', [
    'Vhodno merilo', 'Procesno (vedenjsko) merilo', 'Izhodno merilo (rezultat)', 'Merilo osebnostnih lastnosti'], 2,
    'Zadovoljstvo pacientov je rezultat dela; procesno merilo bi opisovalo ravnanje sester, vhodno pa npr. njihovo izobrazbo.'),
  Q('i27d1899a73', 'Ocenjevalec skoraj vsem zaposlenim da oceno 3 na lestvici od 1 do 5, da se izogne razpravam. Katera napaka je to?', [
    'Halo učinek', 'Napaka kontrasta', 'Napaka podobnosti', 'Centralna tendenca'], 3,
    'Pri centralni tendenci vsi dobijo srednje ocene, zato razlik v uspešnosti ne vidimo.'),
  Q('i880a5e0f0d', 'Vodja oceni sodelavca visoko pri vseh merilih samo zato, ker zelo dobro nastopa na sestankih. Katera napaka je to?', [
    'Halo učinek', 'Blago ocenjevanje', 'Stereotip', 'Centralna tendenca'], 0,
    'Ena izstopajoča lastnost obarva oceno vseh drugih meril.'),
  Q('i40c1befa54', 'Kaj pomeni ocenjevanje 360°?', [
    'Ocenjevanje vseh vidikov dela z enim celovitim vprašalnikom',
    'Ocene iz več virov: vodja, sodelavci, podrejeni, stranke in sam',
    'Ocenjevanje, ki ga vodja ponovi vsak mesec skozi vse leto',
    'Medsebojno ocenjevanje članov tima ob koncu projekta'], 1,
    'Bistvo je več virov informacij, kar zmanjša vpliv subjektivnosti enega ocenjevalca.'),
  Q('ib07ad5b9cc', 'Mlad tehnik je zelo zagnan, a mu pri zahtevnejših popravilih manjka znanja. Kateri ukrep je najprimernejši?', [
    'Zadržanje povišice in razmislek o prekinitvi pogodbe',
    'Pogovor o vzrokih nizke motivacije in povezava nagrad z uspešnostjo',
    'Trenerstvo, usposabljanje in pogostejša povratna informacija',
    'Javna pohvala in vključitev v program za talente'], 2,
    'Visoka motivacija in nizke zmožnosti pomenita napačno usmerjene napore: pomagamo z razvojem znanja in podporo.'),
  Q('if6e13003bd', 'Kaj je značilno za dobro povratno informacijo o uspešnosti?', [
    'Nanaša se na osebnost, da delavec spozna svoje slabosti',
    'Negativno povemo pred timom, da se učijo vsi',
    'Zajame čim več stvari hkrati, da nič ne ostane neomenjeno',
    'Je specifična, sprotna in se nanaša na vedenje'], 3,
    'Dobra povratna informacija je dialog, specifična, sprotna, o vedenju in ne o osebnosti, negativna pa zasebna.'),
  Q('if9defd33d7', 'Kaj je bistvo pristopa ROWE?', [
    'Kdaj in kje delajo, odločajo sami, šteje le rezultat',
    'Vsak zaposleni ima natančno predpisan delovni čas in prostor',
    'Uspešnost ocenjujejo izključno sodelavci, brez vodje',
    'Letni razgovor zamenja mesečno ocenjevanje z lestvico'], 0,
    'ROWE (okolje, usmerjeno le v rezultate) ne meri prisotnosti, ampak dosežene cilje.'),
];

const usposabljanje = [
  Q('i94b20a11bc', 'Kako je opredeljeno učenje?', [
    'Kot udeležba na formalnem izobraževalnem programu',
    'Kot trajnejša sprememba vedenja zaradi izkušnje',
    'Kot pridobitev potrdila o opravljenem tečaju',
    'Kot pomnjenje dejstev za preverjanje znanja'], 1,
    'Učenje se kaže v spremenjenem vedenju; vir je lahko lastna izkušnja ali opazovanje drugih.'),
  Q('iee41b47be4', 'Katere tri ravni upoštevamo pri ugotavljanju potreb po usposabljanju?', [
    'Ministrstvo, panogo in posamezno podjetje',
    'Vodstvo, kadrovsko službo in sindikat',
    'Organizacijo, nalogo in posameznika',
    'Preteklost, sedanjost in prihodnost podjetja'], 2,
    'Analiziramo potrebe organizacije, zahteve dela in vrzeli posameznika.'),
  Q('if1d7b60926', 'Pri pripravi programa usposabljanja za terenske serviserje - kaj določimo najprej, takoj po ugotovitvi potreb?', [
    'Izvajalca usposabljanja', 'Učne metode', 'Termin in prostor', 'Cilje usposabljanja'], 3,
    'Cilji usmerjajo izbiro vsebin, metod in izvajalcev.'),
  Q('i0919d45d85', 'Kaj ugotavljamo z analizo potreb po usposabljanju na ravni POSAMEZNIKA?', [
    'Ali ima podjetje dovolj sredstev', 'Kdo potrebuje usposabljanje in kakšno',
    'Kakšni so strateški cilji podjetja', 'Kateri zunanji izvajalec je najcenejši'], 1,
    'Na ravni posameznika primerjamo zahteve dela z zmožnostmi zaposlenega in tako prepoznamo vrzel.'),
  Q('ic460175ce4', 'Katera metoda je najprimernejša, da prodajalci vadijo pogovor z nezadovoljnim kupcem?', [
    'Igra vlog', 'Frontalna razlaga', 'Branje priročnika', 'Ogled posnetka predstavitve'], 0,
    'Pri igri vlog udeleženci aktivno preizkusijo vedenje v varnem okolju in dobijo povratno informacijo.'),
  Q('i411ef7f020', 'Kaj je značilno za obrnjeno učenje?', [
    'Vsebino predelajo doma, skupaj jo uporabljajo', 'Učitelj in udeleženci zamenjata vlogi',
    'Učenje poteka od rezultata nazaj k teoriji', 'Učijo se izključno v navidezni resničnosti'], 0,
    'Pri obrnjenem učenju udeleženci snov spoznajo vnaprej, skupni čas pa namenijo vajam, razpravi in reševanju primerov.'),
  Q('ia62a89938d', 'V čem se razvoj razlikuje od usposabljanja?', [
    'Razvoj je cenejši, ker poteka le pri delu',
    'Razvoj izvaja vedno zunanji, specializiran izvajalec',
    'Razvoj je obvezen, usposabljanje pa prostovoljno',
    'Razvoj cilja na prihodnje vloge, ne na sedanje delo'], 3,
    'Usposabljanje odpravlja vrzel za sedanje delo; razvoj ni nujno povezan s trenutnim delovnim mestom.'),
  Q('i56d66e8895', 'Kaj trdi pravilo 70:20:10?', [
    'Da se največ razvoja zgodi z izkušnjami pri delu, najmanj na tečajih',
    'Da naj 70 % proračuna gre za tečaje, 20 % za mentorje in 10 % za izkušnje',
    'Da 70 % udeležencev pozabi vsebino tečaja v 20 dneh',
    'Da naj bo 70 % zaposlenih vključenih v usposabljanje vsako leto'], 0,
    'Približno 70 % razvoja izhaja iz izkušenj, 20 % iz odnosov in povratnih informacij, 10 % iz formalnega učenja.'),
  Q('ia22a390c72', 'Kaj najbolje opiše coaching (trenerstvo)?', [
    'Izkušen sodelavec dolgoročno prenaša svoje znanje na mlajšega',
    'Z vprašanji pomagamo posamezniku, da sam najde pot do cilja',
    'Vodja natančno pokaže, kako se opravi naloga, sodelavec pa ga posnema',
    'Zunanji strokovnjak oceni zmožnosti zaposlenega z več testi'], 1,
    'Coach ne svetuje iz lastnih izkušenj kot mentor, ampak spodbuja samostojno iskanje rešitev.'),
  Q('i977252f606', 'Po treh mesecih od usposabljanja za vodje opazujemo, ali vodje dejansko dajejo bolj redne povratne informacije. Katero raven vrednotenja po Kirkpatricku merimo?', [
    'Odziv', 'Učenje', 'Vedenje', 'Rezultate'], 2,
    'Spremembo ravnanja pri delu meri tretja raven (vedenje); test znanja bi meril učenje.'),
  Q('i3a1ec05eed', 'Udeleženci so usposabljanje ocenili z odlično oceno. Kaj lahko iz tega sklepamo?', [
    'Da se je izboljšala uspešnost oddelka',
    'Da so se udeleženci naučili vse vsebine',
    'Da se je naložba v usposabljanje povrnila',
    'Le to, da jim je bilo všeč, ne pa učinkov'], 3,
    'Dober odziv (1. raven) še ne pomeni učenja, spremembe vedenja ali rezultatov.'),
  Q('i5b9dc282b4', 'Kaj pomeni EKSKLUZIVNI pogled na talent?', [
    'Da ima talent le manjši del zaposlenih',
    'Da ima vsak zaposleni neki talent, ki ga je treba odkriti',
    'Da talente lahko pridobimo le od zunaj',
    'Da talent pomeni izključno visoko izobrazbo'], 0,
    'Ekskluzivni pogled izpostavi peščico izjemnih; inkluzivni pravi, da ima talent vsak.'),
  Q('icbad06165f', 'Kaj je pri strateškem menedžmentu talentov prvi korak?', [
    'Povišanje plač vsem zaposlenim z visoko oceno',
    'Prepoznavanje ključnih pozicij za uspeh podjetja',
    'Zaposlitev zunanjih zvezdnikov na vse vodilne položaje',
    'Uvedba enakega programa razvoja za vse zaposlene'], 1,
    'Najprej prepoznamo ključne (A) pozicije, nato razvijamo bazen talentov in prilagojene prakse za njihovo zapolnitev in zadržanje.'),
  Q('if2d9a98ad4', 'Zakaj visoka sedanja uspešnost še ne pomeni visokega potenciala?', [
    'Ker potencial merimo le z leti delovne dobe',
    'Ker je potencial v celoti prirojen in se ne spreminja',
    'Ker potencial pomeni rast v drugačne, zahtevnejše vloge',
    'Ker uspešnosti ni mogoče izmeriti objektivno'], 2,
    'Odličen strokovnjak ni nujno dober bodoči vodja; prepoznavanje potenciala zahteva pogled v prihodnost.'),
];

const place = [
  Q('i15dc6f13a8', 'Kaj je značilno za STALNI del plače?', [
    'Odvisen je od tega, kako dobro zaposleni opravlja delo',
    'Odvisen je od tega, kakšno delo zaposleni opravlja',
    'Izplača se le ob uspešnem poslovnem letu',
    'Določi ga vsakič sproti neposredni vodja'], 1,
    'Stalni del (osnovna plača, dodatki, nadomestila) je odvisen od dela; gibljivi del od uspešnosti.'),
  Q('i787cce263e', 'Zaposleni prejme dodatek za delo v nedeljo. V kateri del plače sodi?', [
    'V gibljivi del, odvisen od uspešnosti', 'V stalni del, odvisen od pogojev dela',
    'Med dolgoročne spodbude podjetja', 'Med nematerialne nagrade za trud'], 1,
    'Dodatki za neugodne pogoje in delovni čas so del stalnega dela plače; gibljivi del je vezan na uspešnost.'),
  Q('i2023227f05', 'Katera sestavina po svojem učinku najbolj MOTIVIRA za uspešnost, manj pa zadržuje?', [
    'Osnovna plača', 'Ugodnosti, kot so dodatna zavarovanja', 'Kratkoročne spodbude, npr. letni bonusi', 'Dolgoročne spodbude, npr. delnice z zamikom'], 2,
    'Kratkoročne spodbude visoko motivirajo, zadržujejo pa zmerno; osnovna plača in ugodnosti predvsem privabljajo in zadržujejo.'),
  Q('i3610d7328e', 'Kaj sestavlja trikotnik pravičnosti (Hilb)?', [
    'Notranja, zunanja in poslovna pravičnost',
    'Razdelitvena, postopkovna in medosebna pravičnost',
    'Zakonska, pogodbena in kolektivna pravičnost',
    'Individualna, skupinska in organizacijska pravičnost'], 0,
    'Notranja (razmerja v podjetju), zunanja (primerjava s trgom) in poslovna (povezava z rezultati).'),
  Q('ie00ce5b126', 'Komisija vsako delovno mesto oceni po več natančno opisanih faktorjih z utežmi in stopnjami ter točke sešteje. Katero metodo vrednotenja dela uporablja?', [
    'Rangiranje', 'Primerjavo v parih', 'Klasificiranje', 'Točkovno metodo'], 3,
    'Točkovna metoda je analitična: več faktorjev, uteži in stopnje, seštevek točk.'),
  Q('i7d330377c6', 'Kaj ugotavljamo z vrednotenjem dela?', [
    'Kako uspešno posameznik opravlja svoje delo',
    'Relativno zahtevnost delovnih mest v podjetju',
    'Koliko plačujejo konkurenti za podobna dela',
    'Koliko let delovne dobe ima zaposleni'], 1,
    'Vrednotenje dela meri zahtevnost delovnega mesta, ne uspešnosti človeka na njem.'),
  Q('i8ff5b98422', 'Kaj omogočajo široki plačni pasovi?', [
    'Natančno ločevanje med številnimi ozkimi plačnimi razredi',
    'Določanje plače izključno po delovni dobi',
    'Napredovanje v plači brez menjave delovnega mesta',
    'Enako plačo za vse zaposlene v istem oddelku'], 2,
    'Malo razredov z velikimi, prekrivajočimi se razponi omogoča vodoravno napredovanje in prilagodljivost.'),
  Q('i4cc4b4e181', 'Podjetje se zavestno odloči plačevati nad tržnim povprečjem, da bi pritegnilo najboljše kandidate. Kakšno plačno politiko vodi?', [
    'Politiko sledenja trgu', 'Politiko zaostajanja', 'Politiko senioritete', 'Politiko vodenja na trgu'], 3,
    'Vodenje pomeni plače nad trgom; sledenje na ravni trga; zaostajanje pod trgom.'),
  Q('i4a728da631', 'Kaj je učinek razvrščanja pri plačilu po uspešnosti?', [
    'Da sistem privlači uspešne ljudi in odvrača manj uspešne',
    'Da se zaposleni, ki so že v podjetju, bolj potrudijo',
    'Da se plače razvrstijo v vnaprej določene razrede',
    'Da vodje razvrstijo zaposlene po uspešnosti od najboljšega do najslabšega'], 0,
    'Učinek spodbude vpliva na trud obstoječih, učinek razvrščanja na to, kdo pride in kdo ostane.'),
  Q('i0619df59bb', 'Kateri pogoj je pomemben za učinkovito plačilo po uspešnosti?', [
    'Merila naj zajemajo predvsem tisto, česar zaposleni ne morejo nadzirati',
    'Merila naj zajemajo tisto, na kar zaposleni s svojim delom vplivajo',
    'Pravila izplačila naj ostanejo zaupna, da ne pride do primerjav',
    'Zneski naj bodo simbolični, da ne povečajo stroškov dela'], 1,
    'Zaposleni morajo videti povezavo med svojim vedenjem in izplačilom; pravila morajo biti jasna, zneski pa dovolj veliki.'),
  Q('ida7396ae92', 'Tiskarna želi predvsem dvigniti produktivnost in zmanjšati stroške dela v proizvodnih enotah. Kateri program je najprimernejši?', [
    'Udeležba zaposlenih v dobičku', 'Delniške opcije za vse zaposlene', 'Delitev prihrankov (gainsharing)', 'Letni individualni bonusi vodij'], 2,
    'Delitev prihrankov meri stroške in produktivnost enote glede na standard in del prihrankov razdeli zaposlenim.'),
  Q('i1ee7de9c2b', 'Podjetje zasleduje več operativnih ciljev hkrati: zanesljivost dobav, nižje stroške reklamacij in večjo lojalnost kupcev. Kateri program nagrajevanja se najbolje ujema?', [
    'Nagrada za dosežene cilje (goal-sharing)', 'Udeležba zaposlenih v dobičku', 'Individualno plačilo po kosu', 'Povišica osnovne plače po senioriteti'], 0,
    'Goal-sharing poveže bonus z več utežnimi cilji in tehtano realizacijo.'),
  Q('ie73b3b940f', 'Ciljni bonus je 8 % plače pri 100-odstotni realizaciji. Cilja imata enaki uteži (po 0,5); prvi je realiziran 120-odstotno, drugi 80-odstotno. Kolikšen je bonus?', [
    '9,6 % plače', '6,4 % plače', '16 % plače', '8 % plače'], 3,
    'Tehtana realizacija = 0,5 · 120 + 0,5 · 80 = 100 %; bonus = 8 % · 1,00 = 8 %.'),
  Q('i44b8058cd6', 'Kaj je glavna slabost udeležbe zaposlenih v dobičku kot motivacijskega orodja?', [
    'Je zakonsko prepovedana v večini evropskih držav',
    'Dobiček je oddaljen od truda posameznika',
    'Podjetju vedno poveča fiksne stroške dela',
    'Velja le za vodstvo in ne za druge zaposlene'], 1,
    'Povezava med trudom posameznika in dobičkom je šibka, izplačilo je pozno, dobiček pa odvisen tudi od računovodskih odločitev.'),
  Q('i8bbce35382', 'Vodja na zboru zaposlenih javno pohvali tim za uspešno zaključen projekt. Kakšna nagrada je to?', [
    'Nedenarna materialna nagrada', 'Denarna nagrada', 'Nematerialna nagrada', 'Boniteta iz pogodbe'], 2,
    'Pohvala in priznanje sta nematerialni nagradi; materialne nagrade podjetje stanejo denar, tudi če niso izplačane v gotovini.'),
  Q('idc32be11cb', 'Kaj pojasnjuje teorija principala in agenta pri plačah menedžerjev?', [
    'Zakaj morajo biti plače menedžerjev javno objavljene',
    'Zakaj imajo menedžerji vedno enako plačo kot delavci',
    'Zakaj menedžerji ne smejo prejemati delnic podjetja',
    'Kako uskladiti interese menedžerjev in lastnikov'], 3,
    'Lastniki (principali) z dolgoročnimi spodbudami, npr. delnicami, poskušajo menedžerje (agente) spodbuditi k ravnanju v korist lastnikov.'),
];

const pravo = [
  Q('i43f91e16b4', 'Kaj je temeljni namen delovnega prava?', [
    'Varstvo delavca kot šibkejše stranke v odvisnem razmerju',
    'Varstvo delodajalca pred izgubami zaradi slabega dela',
    'Določanje višine plač za vse poklice',
    'Urejanje razmerij med podjetji in njihovimi dobavitelji'], 0,
    'Delavcu je plača navadno glavni vir preživetja, zato pravo omejuje pogodbeno svobodo v njegovo korist.'),
  Q('i91e2c6c8e6', 'Kolektivna pogodba dejavnosti določa 27 dni letnega dopusta, pogodba o zaposlitvi pa 24 dni. Koliko dni dopusta ima delavec v zasebnem podjetju?', [
    '24 dni, ker velja individualna pogodba', 'Najmanj 20 dni, kolikor je zakonski minimum', '27 dni, ker velja ugodnejša določba', 'Toliko, kolikor določi delodajalec s splošnim aktom'], 2,
    'Po načelu ugodnosti lahko nižji vir da več pravic, manj pa ne; velja ugodnejša določba.'),
  Q('iae173abd1b', 'Kateri element NI značilnost delovnega razmerja?', [
    'Delo opravlja osebno in nepretrgano', 'Delo opravlja po navodilih in pod nadzorom delodajalca', 'Delo opravlja za plačilo delodajalca', 'Delo opravlja na lastno tveganje'], 3,
    'Samostojnost in lastno tveganje sta značilni za samozaposlene in civilnopravne pogodbe, ne za delovno razmerje.'),
  Q('i5f8f6ec52b', 'Kdaj mora delodajalec kandidatu izročiti pisni predlog pogodbe o zaposlitvi?', [
    'Na dan začetka dela, ob podpisu', 'Praviloma tri dni pred sklenitvijo', 'V osmih dneh po začetku dela', 'Najpozneje do konca poskusnega dela'], 1,
    'ZDR-1 določa, da delodajalec predlog izroči praviloma tri dni pred sklenitvijo; pogodba mora biti pisna.'),
  Q('i546e0bf7ec', 'Kolikšen je najkrajši dopustni rok za prijavo na javno objavljeno prosto delovno mesto?', [
    'Tri delovne dni', 'Osem dni', 'Petnajst dni', 'Zakon roka ne določa'], 0,
    'Po ZDR-1 rok za prijavo ne sme biti krajši od treh delovnih dni.'),
  Q('i54ce6179d8', 'Turistična agencija zaporedoma sklepa pogodbe za določen čas z istim vodnikom za isto delo. Kaj velja po ZDR-1?', [
    'Pogodbe lahko sklepa neomejeno, če gre za turizem',
    'Skupno trajanje za isto delo praviloma ne sme presegati enega leta',
    'Skupno trajanje za isto delo praviloma ne sme presegati dveh let',
    'Po treh pogodbah mora vodnika obvezno odpustiti'], 2,
    'Zaporedne pogodbe za določen čas za isto delo praviloma ne smejo neprekinjeno trajati več kot dve leti; posledica kršitve je zaposlitev za nedoločen čas.'),
  Q('ib4f3305d05', 'Delodajalec z gradbincem sklene pogodbo za določen čas, čeprav za to ni zakonskega razloga. Kaj velja?', [
    'Pogodba je nična in delavec nima nobenih pravic',
    'Delodajalec plača globo, pogodba pa preneha',
    'Pogodba se samodejno podaljša za eno leto',
    'Šteje se, da je pogodba sklenjena za nedoločen čas'], 3,
    'Pretvorba v pogodbo za nedoločen čas varuje delavca pred zlorabo pogodb za določen čas.'),
  Q('i4767986621', 'Koliko časa lahko največ traja poskusno delo po ZDR-1?', [
    'Tri mesece, brez možnosti podaljšanja', 'Šest mesecev, z izjemo začasne odsotnosti', 'Eno leto, če se stranki dogovorita', 'Toliko, kolikor se dogovorita stranki'], 1,
    'Poskusno delo traja največ šest mesecev; podaljša se le v primeru začasne odsotnosti z dela.'),
  Q('if768435e9e', 'Koliko nadur lahko po ZDR-1 največ odredi delodajalec v enem mesecu?', [
    '8 ur', '40 ur', '20 ur', 'Ni omejitve, če so nadure plačane'], 2,
    'Omejitve: 8 ur na teden, 20 ur na mesec in 170 ur na leto (s soglasjem delavca do 230 ur).'),
  Q('ie42bd62a15', 'Kaj velja za odmor med delovnim časom pri polnem delovnem času?', [
    'Traja 15 minut in se ne všteva v delovni čas', 'Traja 60 minut in ga delodajalec ne plača', 'Delavec ga dobi le, če dela več kot 10 ur', 'Traja 30 minut in se všteva v delovni čas'], 3,
    'Delavec s polnim delovnim časom ima 30 minut odmora, ki šteje v delovni čas; pri krajšem delovnem času (vsaj 4 ure) sorazmerno.'),
  Q('i1f0fd3c1ee', 'Delavka dela pet dni na teden in ima dva otroka, stara 9 in 17 let. Do koliko dni letnega dopusta je upravičena najmanj po zakonu (brez drugih podlag za dodatne dni)?', [
    '20 dni', '21 dni', '22 dni', '24 dni'], 1,
    'Minimum so štirje tedni = 20 dni, plus en dan za vsakega otroka, mlajšega od 15 let; starejši otrok ne šteje.'),
  Q('i333d283537', 'Kaj velja za regres za letni dopust po ZDR-1?', [
    'Izplača se najmanj v višini minimalne plače, praviloma do 1. julija',
    'Izplača se po presoji delodajalca, če je poslovno leto uspešno',
    'Izplača se le delavcem s pogodbo za nedoločen čas',
    'Znaša polovico povprečne plače in se izplača decembra'], 0,
    'Regres znaša najmanj minimalno plačo in se izplača do 1. julija; ob nelikvidnosti lahko kolektivna pogodba dejavnosti rok podaljša najpozneje do 1. novembra.'),
  Q('i785a17a16c', 'Kako ZDR-1 opredeljuje nočno delo?', [
    'Kot delo med 23. in 6. uro', 'Kot delo med 20. in 4. uro', 'Kot vsako delo po 18. uri', 'Nočnega dela ne opredeljuje'], 0,
    'Nočno delo je delo med 23. in 6. uro naslednjega dne; zanj pripada dodatek.'),
  Q('id216aa965b', 'Kateri od naštetih NI zakonit razlog za redno odpoved, ki jo da delodajalec?', [
    'Poslovni razlog delodajalca', 'Razlog nesposobnosti delavca', 'Krivdni razlog delavca', 'Tožba delavca zoper delodajalca'], 3,
    'ZDR-1 pozna poslovni, krivdni in razlog nesposobnosti (ter nekatere posebne); uveljavljanje pravic pred sodiščem ni utemeljen razlog.'),
  Q('i16d72e4523', 'Delavec je pri delodajalcu zaposlen 8 mesecev in sam da redno odpoved. Kolikšen je najkrajši odpovedni rok?', [
    '7 dni', '15 dni', '30 dni', '60 dni'], 1,
    'Pri odpovedi delavca je odpovedni rok 15 dni do enega leta zaposlitve pri delodajalcu in 30 dni od enega leta naprej.'),
  Q('i4e2556b5c2', 'Delavcu, zaposlenemu 6 let, delodajalec odpove iz poslovnega razloga. Povprečna plača zadnjih treh mesecev je 1.800 €. Kolikšna je najnižja zakonska odpravnina?', [
    '2.160 €', '2.700 €', '3.600 €', '10.800 €'], 0,
    'Do 10 let zaposlitve pripada 1/5 osnove za vsako leto: 6 · 1.800 / 5 = 2.160 €.'),
];

const zadrzanje = [
  Q('id253725b2c', 'Podjetje je imelo na začetku leta 110, na koncu pa 90 zaposlenih; v letu je odšlo 15 ljudi. Kolikšna je stopnja fluktuacije?', [
    '13,6 %', '16,7 %', '15 %', '7,5 %'], 2,
    'Povprečno število zaposlenih = (110 + 90) / 2 = 100; stopnja = 15 / 100 · 100 % = 15 %.'),
  Q('ic22f3a3500', 'Podjetje odpove pogodbo zaposlenemu, ki je večkrat huje kršil delovne obveznosti. Kakšna fluktuacija je to?', [
    'Prostovoljna in neželena', 'Prostovoljna in želena', 'Neprostovoljna in neželena', 'Neprostovoljna in želena'], 3,
    'O odhodu odloči podjetje (neprostovoljna), odhod pa je zanj koristen (želena).'),
  Q('i5f60f1d2ac', 'Katera trditev o fluktuaciji je po raziskavah ZMOTA?', [
    'Ena strategija zadrževanja zadošča za vse', 'Nekaj fluktuacije je lahko koristne',
    'Vodje pomembno vplivajo na odhode ljudi', 'Odhod ključnega človeka odnese znanje'], 0,
    'Zadrževanje mora biti ciljno, prilagojeno različnim skupinam; druge tri trditve so pravilne.'),
  Q('if19222a37b', 'Kateri trije vidiki sestavljajo vpetost zaposlenega po teoriji vpetosti?', [
    'Zadovoljstvo, pripadnost in zavzetost',
    'Ujemanje, povezave in žrtev',
    'Plača, napredovanje in varnost',
    'Zmožnosti, motivacija in priložnosti'], 1,
    'Vpetost sestavljajo ujemanje, povezave in to, čemu bi se moral odpovedati (žrtev) - v organizaciji in v skupnosti.'),
  Q('i02588614e3', 'Inženirka zavrne boljšo ponudbo v drugem mestu, ker bi morala otroka prepisati v drugo šolo in zapustiti pevski zbor. Kateri vidik vpetosti jo zadržuje?', [
    'Ujemanje z organizacijo', 'Povezave znotraj organizacije', 'Žrtev v skupnosti', 'Psihološka pogodba'], 2,
    'Odpovedati bi se morala vrednim stvarem v skupnosti (šola, zbor) - to je žrtev v skupnosti.'),
  Q('ieddc9c5f05', 'Kaj je glavni namen izhodnega intervjuja?', [
    'Prepričati odhajajočega, da podpiše izjavo o konkurenčni prepovedi',
    'Ugotoviti, koliko bo zaposleni zaslužil pri novem delodajalcu',
    'Odhajajočemu povedati, kje je delal slabo',
    'Ugotoviti vzroke za odhod in pridobiti informacije za izboljšave'], 3,
    'Izhodni intervju pomaga razumeti vzroke fluktuacije; poteka brez prepira, saj se lahko poti še srečajo.'),
  Q('ic2bf9387f1', 'Zavarovalnica vsem zaposlenim enako ponudi odpravnino za prostovoljni odhod, ne da bi izbirala, kdo naj odide. Kaj pri tem tvega?', [
    'Da bodo odšli predvsem najmanj uspešni', 'Da odidejo tudi najboljši, ki hitro najdejo delo',
    'Da ponudbe ne bo sprejel prav nihče od zaposlenih', 'Da bo morala takoj zaposliti veliko novih ljudi'], 1,
    'Neciljno zmanjševanje z enakimi mehkimi metodami za vse (pristop rulete) pomeni, da podjetje ne vpliva na to, kdo odide.'),
  Q('i33f450b7e9', 'Katera kombinacija dejavnikov najbolj vpliva na izbiro pristopa k zmanjševanju?', [
    'Število sindikatov in velikost oddelka', 'Finančno stanje in razpoložljivi čas', 'Starost vodstva in lastniška struktura', 'Panoga in sedež podjetja'], 1,
    'Ko časa in denarja ni dovolj, mehkejše metode, kot je naravni odliv, niso izvedljive.'),
  Q('i2fa6d6b598', 'Kateri način zmanjševanja je NAJMEHKEJŠI?', [
    'Odpuščanje s pomočjo', 'Neprostovoljna premestitev', 'Premestitev s spodbudo', 'Naravni odliv ob zamrznitvi'], 3,
    'Pri naravnem odlivu podjetje le ne nadomešča upokojitev in odpovedi; nihče ni prisiljen oditi.'),
  Q('ica4cacf4eb', 'Proizvodno podjetje mora število zaposlenih zmanjšati v šestih tednih. Kateri način sam po sebi ne bo zadoščal?', [
    'Odpuščanje s programom pomoči', 'Prerazporeditev s spodbudo za odhod', 'Naravni odliv ob zamrznitvi zaposlovanja', 'Neprostovoljna prerazporeditev na drugo delo'], 2,
    'Naravni odliv je počasen, saj čaka na upokojitve in prostovoljne odhode, zato v kratkem času ne zadošča.'),
  Q('id906b0e7aa', 'Kaj je outplacement?', [
    'Pomoč odpuščenim pri iskanju nove službe',
    'Premestitev delavca v drugo enoto istega podjetja',
    'Zunanje izvajanje kadrovske službe',
    'Napotitev delavca na delo v tujino'], 0,
    'Programi vključujejo svetovanje, preusposabljanje, pomoč pri življenjepisu in psihološko podporo.'),
  Q('i646cd474a1', 'Komu je treba po raziskavah po zmanjševanju nameniti največ pozornosti, da bo organizacija spet uspešna?', [
    'Odpuščenim delavcem', 'Sindikalnim predstavnikom', 'Zunanjim svetovalcem, ki vodijo proces', 'Preostalim zaposlenim'], 3,
    'Preostali trpijo za sindromom preživelih (negotovost, nezaupanje, preobremenjenost), od njih pa je odvisna prihodnja uspešnost.'),
  Q('i6d7a134a73', 'Kateri ukrep najbolj omili negativne učinke zmanjševanja pri preostalih zaposlenih?', [
    'Odprto komuniciranje in pravična merila', 'Molk vodstva, dokler proces ni končan',
    'Takojšnje povečanje obremenitve preostalih', 'Odpuščanje brez vnaprejšnje napovedi'], 0,
    'Jasna, sprotna komunikacija in pravična merila zmanjšajo negotovost in nezaupanje preostalih.'),
  Q('ica6ae01141', 'Zakaj zmanjševanje pogosto ne prinese pričakovanega znižanja stroškov?', [
    'Ker se plače preostalih zakonsko samodejno zvišajo',
    'Ker država takrat zviša prispevke delodajalcev',
    'Ker nastanejo skriti stroški in pade produktivnost',
    'Ker se število zaposlenih v resnici ne zmanjša'], 2,
    'Skriti stroški in izguba znanja ter morale pogosto izničijo načrtovane prihranke.'),
];

const kariera = [
  Q('i27ba5811d2', 'Komu po sodobnem pojmovanju pripada kariera?', [
    'Organizaciji, ki določa karierne poti',
    'Posamezniku, ob sodelovanju organizacije',
    'Državi, ki financira izobraževanje',
    'Neposrednemu vodji, ki odloča o napredovanju'], 1,
    'Kariera je posameznikov vzorec izkušenj; načrtovanje je dvotirni proces posameznika in organizacije.'),
  Q('ic95f40c363', 'Strokovnjak za statiko gradbenih konstrukcij si v karieri najbolj želi postati mojster na svojem področju. Katero karierno sidro (Schein) ga zaznamuje?', [
    'Menedžersko sidro', 'Avtonomija in neodvisnost', 'Tehnično-funkcionalno', 'Čisti izziv'], 2,
    'Tehnično-funkcionalno sidro pomeni rast v strokovnosti; menedžersko pa vodenje ljudi.'),
  Q('i5d477b6cd4', 'Medicinska sestra je zavrnila napredovanje v drugo mesto, ker bi ji nov urnik onemogočal skrb za družino. Katero sidro se kaže?', [
    'Varnost in stabilnost', 'Podjetniška ustvarjalnost', 'Predanost poslanstvu', 'Življenjski slog'], 3,
    'Sidro življenjskega sloga postavlja na prvo mesto usklajenost dela z zasebnim življenjem.'),
  Q('i079593db8d', 'Kariera, ki jo posameznik sam vodi, jo pogosto spreminja glede na svoje vrednote in interese ter uspeh meri s psihološkim zadovoljstvom, je:', [
    'protejska kariera', 'tradicionalna kariera', 'dvojna karierna lestev', 'karierni plato'], 0,
    'Protejska kariera (Hall) poudarja odgovornost posameznika, pogoste spremembe in psihološki uspeh.'),
  Q('ie71cec6d96', 'Kaj pravi Petrovo načelo?', [
    'Da karierni uspeh določajo predvsem naključni dogodki',
    'Da je treba vsakega zaposlenega vsaki dve leti premestiti',
    'Da v hierarhiji vsak napreduje do ravni svoje nesposobnosti',
    'Da imajo zunanji kandidati prednost pred notranjimi'], 2,
    'Uspeh na sedanjem mestu ni dokaz, da bo človek uspešen na višjem.'),
  Q('id8626f6a25', 'Podjetje zaposluje le na začetnih položajih, obsežno usposablja in skrbno spremlja sodelavce z visokim potencialom, napreduje pa se po individualnem prispevku. Kateri karierni model (Sonnenfeld in Peiperl) je to?', [
    'Klub', 'Trdnjava', 'Baseball tim', 'Akademija'], 3,
    'Akademija: nizka odprtost za zunanji trg in poudarek na individualnem prispevku ter razvoju.'),
  Q('idb2fd29ac8', 'Kaj je značilno za karierni model »baseball tim«?', [
    'Odprtost za zunanji trg in kupovanje zvezdnikov',
    'Zaposlovanje le na dnu in počasno napredovanje po letih',
    'Boj za preživetje, pri katerem podjetje zadrži le ključne ljudi',
    'Poudarek na pripadnosti in skupinskem prispevku'], 0,
    'Baseball tim kupuje talente s trga in nagrajuje individualni prispevek; pripadnost je značilna za klub.'),
  Q('ic420ad08c4', 'Kaj omogoča dvojna karierna lestev?', [
    'Hkratno zaposlitev pri dveh delodajalcih',
    'Napredovanje po strokovni poti brez vodenja ljudi',
    'Hitrejše napredovanje zaposlenih z dvema diplomama',
    'Menjavanje vodstvene in strokovne vloge vsako leto'], 1,
    'Strokovnjak lahko dobi višji naziv in plačo, ne da bi postal vodja.'),
  Q('i9a0fad0bc5', 'Kaj je stekleni strop?', [
    'Najvišji plačni razred v sistemizaciji',
    'Obdobje, ko zaposleni nima več novih izzivov',
    'Nenaden padec kariere po izgubi položaja',
    'Nevidna ovira za vzpon določenih skupin na vrh'], 3,
    'Stekleni strop je sistemska ovira, npr. za ženske; obdobje brez izzivov je karierni plato, nenaden padec pa karierni klif.'),
  Q('i5fc27fdcd0', 'Kateri od naštetih je SUBJEKTIVNI vidik kariernega uspeha?', [
    'Višina letne plače in bonusov', 'Število napredovanj v karieri', 'Občutek smisla in učenja', 'Prejete javne nagrade in priznanja'], 2,
    'Subjektivni uspeh je posameznikovo doživljanje (zadovoljstvo, smisel, učenje); plača in napredovanja so objektivni kazalniki.'),
  Q('i68060c8d6c', 'Kateri karierni vir opisuje »vem koga«?', [
    'Mreže, odnose in sposobnost najti prave ljudi',
    'Vrednote, motive in karierno identiteto',
    'Strokovna znanja, veščine in izkušnje',
    'Formalno izobrazbo in pridobljene certifikate'], 0,
    'Arthur in sodelavci: vem zakaj (vrednote), vem kako (znanja), vem koga (mreže).'),
  Q('i4f56954a9f', 'Kaj so karierne epizode?', [
    'Obdobja brezposelnosti med dvema zaposlitvama',
    'Dogovor za konkretno nalogo, ki koristi obema stranema',
    'Obvezne rotacije vseh zaposlenih na vsakih šest mesecev',
    'Kratki tečaji za razvoj vodstvenih veščin'], 1,
    'Namesto obljube dolgoročne zaposlitve se dogovorita za konkretno poslanstvo, pogosto za eno do dve leti.'),
  Q('i1cb9215320', 'Katera trditev o sodobnih karierah drži?', [
    'Tradicionalne kariere so popolnoma izginile',
    'Sodobne kariere vodi izključno organizacija',
    'Karierni uspeh se meri le s položajem v hierarhiji',
    'Tradicionalne in sodobne kariere danes sobivajo'], 3,
    'Raziskave kažejo, da sodobna kariera tradicionalne ni nadomestila - obe sobivata.'),
];

const strateski = [
  Q('i3079f011ab', 'Kaj je najvišja stopnja kadrovske analitike?', [
    'Beleženje podatkov o prisotnosti in plačah',
    'Primerjava kazalnikov z drugimi podjetji',
    'Napovedovanje prihodnjega vedenja zaposlenih',
    'Povezovanje kadrovskih podatkov s cilji organizacije'], 2,
    'Stopnje si sledijo od beleženja prek povezovanja, primerjave in pojasnjevanja do napovedovanja.'),
  Q('i5f3ab09c34', 'Zaposleni ima nizko sedanjo uspešnost, a visok potencial. Kam ga uvrstimo v kadrovskem portfelju?', [
    'Med zvezde', 'Med potenciale', 'Med problematične', 'Med izkušene'], 1,
    'Potenciali imajo visok razvojni potencial, a še nizko uspešnost; pogosto so to novi ali premeščeni sodelavci.'),
  Q('i03df767cea', 'Zaposleni ima visoko uspešnost, a nizek razvojni potencial. Kam ga uvrstimo v kadrovskem portfelju?', [
    'Med zvezde', 'Med potenciale', 'Med problematične', 'Med izkušene'], 3,
    'Izkušeni so zanesljivo uspešni na sedanjem mestu, a z omejenim potencialom za rast.'),
  Q('ieccbfe72d2', 'Kaj je navpično ujemanje v strateškem MČV?', [
    'Usklajenost kadrovskih praks med seboj in v času',
    'Usklajenost kadrovskih praks s poslovno strategijo',
    'Usklajenost plač med hierarhičnimi ravnmi',
    'Usklajenost ocen vodje in samoocene zaposlenega'], 1,
    'Navpično ujemanje povezuje kadrovsko s poslovno strategijo; vodoravno pomeni usklajenost praks med seboj.'),
  Q('i073cba1c72', 'Podjetje pri izbiri, ocenjevanju in nagrajevanju uporablja ista merila, npr. sodelovanje in skrb za stranko. Za kakšno ujemanje gre?', [
    'Navpično ujemanje', 'Zunanje ujemanje', 'Vodoravno ujemanje', 'Ujemanje oseba - delovno mesto'], 2,
    'Usklajenost kadrovskih praks med seboj je vodoravno ujemanje.'),
  Q('ic09d309f54', 'Katera kombinacija praks je »smrtonosna«?', [
    'Skrbna izbira, obsežno usposabljanje in varnost zaposlitve',
    'Široki opisi dela, timsko usposabljanje in skupinski bonusi',
    'Notranje napredovanje, mentorstvo in razvojni načrti',
    'Timsko delo ob strogo individualnem razvrščanju'], 3,
    'Prakse, ki pošiljajo nasprotujoča si sporočila, se med seboj izničijo.'),
  Q('i0c3b76e454', 'Katera kadrovska praksa ustreza strategiji STROŠKOVNE UČINKOVITOSTI?', [
    'Ozki opisi delovnih mest in podrobno načrtovanje dela',
    'Široki opisi delovnih mest in ohlapno načrtovanje dela',
    'Zunanje privabljanje ustvarjalnih strokovnjakov',
    'Nagrajevanje uspešnosti kot mehanizem za razvoj'], 0,
    'Stroškovna strategija poudarja nadzor, natančnost in učinkovitost; široki opisi in razvoj sodijo k diferenciaciji.'),
  Q('i325ec79268', 'Kaj zagovarja pristop najboljših praks (Pfeffer)?', [
    'Da so prakse uspešne le, če se ujemajo s strategijo',
    'Da nekateri sklopi praks koristijo skoraj vsem organizacijam',
    'Da na prakse najbolj vplivajo zakonodaja in sindikati',
    'Da mora vsako podjetje prakse oblikovati povsem na novo'], 1,
    'Univerzalni pristop trdi, da prakse, kot so selektivno zaposlovanje, usposabljanje in deljenje informacij, koristijo povsod.'),
  Q('ifb93fad63a', 'Katera praksa sodi med Pfefferjeve najboljše prakse?', [
    'Manjše statusne razlike', 'Strogo hierarhično odločanje',
    'Čim manj deljenja informacij', 'Varčevanje pri usposabljanju'], 0,
    'Pfeffer med drugim zagovarja manjše statusne razlike, deljenje informacij, obsežno usposabljanje in decentralizacijo.'),
  Q('i08f440c1ad', 'Hotelska veriga gradi prednost na izjemni izkušnji gostov, kadrovska služba pa zaposluje najcenejše kandidate in jih skoraj ne uvaja. Kaj manjka?', [
    'Navpično ujemanje', 'Vodoravno ujemanje', 'Kadrovska analitika', 'Znamka delodajalca'], 0,
    'Kadrovske prakse niso usklajene s poslovno strategijo diferenciacije, zato manjka navpično ujemanje.'),
  Q('i537ea6fe04', 'Zavarovalnica ima 3.200.000 € stroškov plač in porabi 96.000 € za usposabljanje. Kolikšen je delež stroškov usposabljanja v stroških plač?', [
    '3 %', '0,3 %', '30 %', '33 %'], 0,
    '96.000 / 3.200.000 · 100 % = 3 %.'),
  Q('iaeb3308dc5', 'Kaj poudarja kontekstualni model MČV (Paauwe)?', [
    'Da je MČV odvisen le od izbire menedžmenta',
    'Da na prakse vplivajo tudi institucije in deležniki',
    'Da je treba vse prakse poenotiti po svetu',
    'Da je kadrovska analitika pomembnejša od strategije'], 1,
    'Model dopolni ujemanje s strategijo z institucionalnim okoljem in vlogo deležnikov.'),
  Q('i3876e717e0', 'Kateri je tipičen korak pri oblikovanju kadrovske strategije takoj po opredelitvi želenih zmožnosti zaposlenih?', [
    'Izplačilo letnih bonusov', 'Analiza obstoječih zmožnosti', 'Zaposlitev novih vodij oddelkov', 'Objava vrednot na spletu'], 1,
    'Primerjava želenih in obstoječih zmožnosti pokaže vrzel, ki jo strategija MČV zapolni s pridobivanjem, razvojem in uporabo zmožnosti.'),
  Q('iacd2ef8eea', 'Katero načelo je v kodeksih kadrovskih strokovnjakov posebej poudarjeno?', [
    'Zaupnost plač pred davčnim organom',
    'Prednost zaposlovanja sorodnikov zaposlenih',
    'Varstvo osebnih podatkov in enakopravna obravnava',
    'Prednost interesov lastnikov pred interesi zaposlenih'], 2,
    'Etična načela vključujejo spoštovanje integritete osebnosti, enakopravno obravnavo in varstvo osebnih podatkov.'),
];

const decks = [
  { id: 'rld-uvod', name: 'Vloga in razvoj ravnanja z ljudmi pri delu', tema: 'Vloga in razvoj ravnanja z ljudmi pri delu', vrstniRed: 1, calc: false, questions: uvod },
  { id: 'rld-kultura', name: 'Organizacijski kontekst, kultura in posameznik', tema: 'Organizacijski kontekst, kultura in posameznik', vrstniRed: 2, calc: false, questions: kultura },
  { id: 'rld-nacrtovanje', name: 'Načrtovanje kadrov, privabljanje in znamka delodajalca', tema: 'Načrtovanje kadrov, privabljanje in znamka delodajalca', vrstniRed: 3, calc: false, questions: nacrtovanje },
  { id: 'rld-izbiranje', name: 'Izbiranje in uvajanje sodelavcev', tema: 'Izbiranje in uvajanje sodelavcev', vrstniRed: 4, calc: false, questions: izbiranje },
  { id: 'rld-analiza-dela', name: 'Analiza dela in (pre)oblikovanje dela', tema: 'Analiza dela in (pre)oblikovanje dela', vrstniRed: 5, calc: false, questions: analizaDela },
  { id: 'rld-uspesnost', name: 'Motivacija in zagotavljanje delovne uspešnosti', tema: 'Motivacija in zagotavljanje delovne uspešnosti', vrstniRed: 6, calc: false, questions: uspesnost },
  { id: 'rld-usposabljanje', name: 'Usposabljanje, razvoj in menedžment talentov', tema: 'Usposabljanje, razvoj in menedžment talentov', vrstniRed: 7, calc: false, questions: usposabljanje },
  { id: 'rld-place', name: 'Plače in nagrajevanje', tema: 'Plače in nagrajevanje', vrstniRed: 8, calc: false, questions: place },
  { id: 'rld-delovno-pravo', name: 'Osnove delovnega prava', tema: 'Osnove delovnega prava', vrstniRed: 9, calc: false, questions: pravo },
  { id: 'rld-zadrzanje', name: 'Zadržanje, fluktuacija in zmanjševanje števila zaposlenih', tema: 'Zadržanje, fluktuacija in zmanjševanje števila zaposlenih', vrstniRed: 10, calc: false, questions: zadrzanje },
  { id: 'rld-kariera', name: 'Kariera', tema: 'Kariera', vrstniRed: 11, calc: false, questions: kariera },
  { id: 'rld-strateski', name: 'Strateški MČV in kadrovska analitika', tema: 'Strateški MČV in kadrovska analitika', vrstniRed: 12, calc: false, questions: strateski },
];

const cards = [
  { id: 'rld-c-1', name: 'Ravnanje z ljudmi: osnove, kultura, kadrovanje', cards: [
    ['MČV', 'Strateški in usklajen način, kako organizacija pridobi, razvija in spodbuja ljudi, da prispevajo k njenim ciljem, pri čemer upošteva tudi njihove interese.'],
    ['Človeški, socialni, strukturni kapital', 'Znanje posameznikov; odnosi in mreže med ljudmi; znanje, ujeto v sisteme in postopke podjetja.'],
    ['Psihološki kapital', 'Samoučinkovitost, optimizem, upanje in trdoživost (Luthans).'],
    ['Devolucija', 'Prenos kadrovskih nalog s kadrovske službe na linijske vodje.'],
    ['Ulrichove vloge', 'Strateški partner, agent sprememb, funkcionalni strokovnjak, zaveznik zaposlenih.'],
    ['Model uspešnosti ZMP', 'Uspešnost = zmožnosti × motivacija × priložnosti; manjkajočega dejavnika drugi ne nadomestita.'],
    ['Velikih pet', 'Odprtost, vestnost, ekstravertnost, sprejemljivost, čustvena stabilnost.'],
    ['Plasti kulture', 'Artefakti in prakse → vrednote in norme → temeljne predpostavke (od vidnega k skritemu).'],
    ['Cameron in Quinn', 'Klanska, razvojna (adhokracija), hierarhična, racionalna (tržna) kultura; osi fleksibilnost-stabilnost in notranji-zunanji fokus.'],
    ['Načelo ASA', 'Privlačnost, izbira, odhajanje - organizacija postaja vse bolj enotna.'],
    ['Delfi metoda', 'Kvalitativna napoved: anonimni strokovnjaki v več krogih zbližujejo ocene.'],
    ['Matrika prehodnosti', 'Verjetnosti, da zaposleni z mesta ostane, napreduje, nazaduje ali odide; napoved notranje ponudbe.'],
    ['Arhitektura človeških virov', 'Vrednost × specifičnost: ključni, tradicionalni, pogodbeniki, partnerji (Lepak in Snell).'],
    ['Znamka delodajalca', 'Podoba organizacije kot delodajalca; instrumentalne, simbolne in izkustvene sestavine; jedro je EVP.'],
    ['Ujemanje oseba-okolje', 'Mikro: oseba-delo; mezo: oseba-skupina; makro: oseba-organizacija.'],
    ['Orientacija in socializacija', 'Uvajanje v delo proti uvajanju v kolektiv in kulturo.'],
  ] },
  { id: 'rld-c-2', name: 'Ravnanje z ljudmi: delo, uspešnost, razvoj, kariera', cards: [
    ['Analiza dela in analiza zmožnosti', 'Kaj ljudje delajo (naloge, odgovornosti, pristojnosti, razmere) proti koga potrebujemo (izobrazba, izkušnje, znanja).'],
    ['Metoda kritičnih dogodkov', 'Zbiranje opisov izrazito uspešnega in neuspešnega ravnanja ter njihovih vzrokov.'],
    ['Kompetenca', 'Vzorec znanj in vedenj, ki loči odlične od povprečnih.'],
    ['Motivacijski potencial dela', 'MPD = ((raznolikost + zaokroženost + pomen) / 3) × samostojnost × povratna informacija.'],
    ['Razširitev in obogatitev dela', 'Več nalog podobne zahtevnosti (vodoravno) proti več odločanja in odgovornosti (navpično).'],
    ['Herzberg', 'Higieniki preprečujejo nezadovoljstvo, motivatorji ustvarjajo zadovoljstvo.'],
    ['Vroom', 'Motivacija = pričakovanje × instrumentalnost × valenca.'],
    ['Adams', 'Primerjamo razmerje prejemkov in vložkov z razmerjem drugih; neenakost zmanjša motivacijo.'],
    ['Standard in cilj', 'Standard: enak za vse, brez soglasja. Cilj: individualen, izziv, dogovorjen.'],
    ['Vedenjsko sidrana lestvica', 'Ocenjevalna lestvica, kjer ima vsaka stopnja opis značilnega vedenja.'],
    ['Ocenjevanje 360°', 'Ocena iz več virov: vodja, sodelavci, podrejeni, stranke, samoocena.'],
    ['Kirkpatrick', 'Odziv, učenje, vedenje, rezultati (+ donosnost po Phillipsu).'],
    ['Pravilo 70:20:10', 'Razvoj: 70 % izkušnje pri delu, 20 % odnosi in povratne informacije, 10 % tečaji.'],
    ['Karierna sidra (Schein)', 'Tehnično-funkcionalno, menedžersko, avtonomija, varnost, podjetniško, poslanstvo, čisti izziv, življenjski slog.'],
    ['Protejska kariera', 'Kariero vodi posameznik po svojih vrednotah, pogoste spremembe, merilo je psihološki uspeh.'],
    ['Petrovo načelo', 'V hierarhiji vsak napreduje do ravni svoje nesposobnosti.'],
  ] },
  { id: 'rld-c-3', name: 'Ravnanje z ljudmi: plače, delovno pravo, odhodi, strategija', cards: [
    ['Stalni in gibljivi del plače', 'Stalni je odvisen od tega, kakšno delo opravljaš; gibljivi od tega, kako dobro ga opravljaš.'],
    ['Trikotnik pravičnosti', 'Notranja, zunanja in poslovna pravičnost (Hilb).'],
    ['Točkovna metoda', 'Analitično vrednotenje dela: faktorji z utežmi in stopnjami, seštevek točk določi razred.'],
    ['Gainsharing', 'Zaposleni dobijo del prihrankov pri stroških glede na standard; spodbuja produktivnost.'],
    ['Goal-sharing', 'Bonus glede na tehtano realizacijo več vnaprej postavljenih poslovnih ciljev.'],
    ['Profit sharing', 'Del dobička podjetja zaposlenim takoj ali z odlogom; šibka povezava s posameznikovim trudom.'],
    ['Načelo ugodnosti', 'Kolektivna pogodba in pogodba o zaposlitvi lahko dajeta delavcu več pravic od zakona, manj pa ne.'],
    ['Pogodba za določen čas', 'Le iz zakonskih razlogov; za isto delo praviloma največ dve leti; nezakonita velja kot pogodba za nedoločen čas.'],
    ['Poskusno delo', 'Največ šest mesecev; podaljša se le zaradi začasne odsotnosti.'],
    ['Delovni čas in nadure', 'Polni do 40 ur na teden; nadure do 8 na teden, 20 na mesec, 170 na leto (s soglasjem 230).'],
    ['Letni dopust', 'Najmanj štiri tedne; najmanj 3 dodatni dnevi za posebne skupine; 1 dan za vsakega otroka do 15 let.'],
    ['Odpravnina', 'Osnova: povprečna plača zadnjih treh mesecev; 1/5, 1/4 ali 1/3 osnove za vsako leto glede na delovno dobo; največ 10-kratnik osnove.'],
    ['Stopnja fluktuacije', 'Odhodi v obdobju / povprečno število zaposlenih · 100 %.'],
    ['Teorija vpetosti', 'Ujemanje, povezave in žrtev - v organizaciji in v skupnosti.'],
    ['Sindrom preživelih', 'Negotovost, nezaupanje in preobremenjenost zaposlenih, ki po zmanjševanju ostanejo.'],
    ['Navpično in vodoravno ujemanje', 'Usklajenost kadrovskih praks s poslovno strategijo proti usklajenosti praks med seboj.'],
  ] },
];

module.exports = { decks, cards };
