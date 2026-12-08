/* Dopolnitev (8. 12. 2026): lastna vsebina po temah. id vprašanja je stalen (CLAUDE.md). */
/* Davki in poslovanje podjetij - teorijski in računski kompleti ter kartice (stanje predpisov 2026).
   Vsi scenariji so izmišljeni, rešitve računskih nalog preračunane v preveri.js. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* ------------------------------------------------ 1 javne finance ------------------------------------------------ */
const javneFinance = [
  Q('i5d2f9c3a3f', 'Katere štiri blagajne sestavljajo javne finance v Sloveniji?', [
    'Državni proračun, ZPIZ, ZZZS in proračuni občin',
    'Državni proračun, Banka Slovenije, ZPIZ in ZZZS',
    'Državni proračun, SDH, ZZZS in proračuni občin',
    'ZPIZ, ZZZS, Zavod za zaposlovanje in proračuni občin'], 0,
    'Obseg javnih financ določajo državni proračun, pokojninska blagajna (ZPIZ), zdravstvena blagajna (ZZZS) in občinski proračuni.'),
  Q('i53cb659b51', 'Kaj pomeni konsolidacija bilance javnega financiranja?', [
    'Prištevanje prihodkov javnih podjetij k prihodkom države',
    'Izločitev transferjev med blagajnami, da se isti tok ne šteje dvakrat',
    'Preračun vseh prihodkov in odhodkov blagajn v odstotke BDP tekočega leta',
    'Uskladitev proračuna z zaključnim računom preteklega leta'], 1,
    'Ko država nakaže sredstva ZPIZ, bi se ta sicer pojavila dvakrat; konsolidacija take tokove izloči.'),
  Q('i851d93eeb4', 'V čem se prispevek za socialno varnost razlikuje od davka?', [
    'Prispevek plača samo delodajalec, davek pa samo zaposleni',
    'Prispevek je vedno progresiven, davek pa proporcionalen',
    'Prispevek je namenski in daje pravice, davek financira splošno porabo',
    'Prispevek pobira občina za lokalne potrebe, davek pa finančna uprava za državo'], 2,
    'Prispevki so namenski (pokojnina, zdravljenje, nadomestila), davki pa so nenamenski vir proračuna.'),
  Q('iba12d70c6a', 'Katera funkcija javnih financ se nanaša na razporeditev produkcijskih faktorjev med zasebne in javne dobrine?', [
    'Prerazdelitvena funkcija',
    'Stabilizacijska funkcija',
    'Regulativna funkcija',
    'Alokacijska funkcija'], 3,
    'Alokacijska funkcija odloča, koliko virov gre za javne dobrine (obramba, sodstvo) in koliko za zasebne.'),
  Q('icf2cf82437', 'Zakaj je stabilizacijska funkcija javnih financ v Sloveniji omejena?', [
    'Ker denarno politiko vodi ECB, fiskalno pa omejujejo pravila EU',
    'Ker Slovenija nima lastne davčne uprave za pobiranje davkov',
    'Ker ustava prepoveduje vsak proračunski primanjkljaj',
    'Ker o proračunu odloča Evropska komisija namesto parlamenta'], 0,
    'V evrskem območju je denarna politika skupna, fiskalno politiko pa omejujejo evropska fiskalna pravila.'),
  Q('i176bc30c97', 'Katera trditev o čistih javnih dobrinah je pravilna?', [
    'Izključitev je tehnično mogoča, a družbeno ni zaželena',
    'Mejni strošek dodatnega uporabnika je visok, zato jih trg ne ponudi',
    'Izključitev ni mogoča in ni zaželena, potrošnja je netekmovalna',
    'Potrošnja je tekmovalna, zato jih je treba racionirati s ceno'], 2,
    'Čista javna dobrina (npr. narodna obramba) je neizključljiva in netekmovalna; mejni strošek dodatnega uporabnika je približno nič.'),
  Q('i3b934d1312', 'Kaj je značilno za meritorne dobrine?', [
    'Izključitev ni tehnično mogoča, zato jih financira proračun',
    'Izključitev je mogoča, a družba je ne želi zaradi pozitivnih eksternalij',
    'So zasebne dobrine, ki jih država obdavči z višjo stopnjo DDV',
    'Njihova potrošnja povzroča negativne eksternalije, zato jih država omejuje'], 1,
    'Pri šolstvu ali zdravstvu bi lahko izključili tiste, ki ne plačajo, vendar družba želi čim večjo porabo zaradi koristi za vse.'),
  Q('i4360ae5178', 'Kaj se zgodi na prostem trgu pri dobrini s pomembnimi pozitivnimi eksternalijami?', [
    'Proizvede se več, kot je družbeno zaželeno',
    'Cena pade na nič, ker je mejni strošek nič',
    'Proizvedena količina je enaka družbeno optimalni',
    'Proizvede se manj, kot je družbeno zaželeno'], 3,
    'Zasebna korist je manjša od družbene, zato posamezniki kupijo premalo; država subvencionira ali sama zagotavlja.'),
  Q('i5cb4c75489', 'Kaj pomeni »zaprti« proračunski postopek v parlamentu?', [
    'Amandma, ki poveča izdatke, mora navesti vir pokritja',
    'Javnost ne sme spremljati obravnave proračuna',
    'Proračun se sprejme brez možnosti amandmajev',
    'O proračunu odloča le odbor za finance, ne celoten parlament'], 0,
    'Pri zaprtem postopku predlog sprememb ne sme povečati primanjkljaja: kdor predlaga več izdatkov, mora pokazati vir.'),
  Q('ifd3cbc4ba1', 'Kateri je pravilni opis hierarhičnega proračunskega postopka?', [
    'Vsi ministri imajo pri pripravi proračuna enako moč',
    'Proračun pripravijo občine in ga v sprejem posredujejo vladi',
    'Minister za finance ima pri pripravi proračuna prevladujočo moč',
    'Proračun pripravi parlament brez sodelovanja vlade'], 2,
    'Pri hierarhičnem postopku minister za finance (ali predsednik vlade) usmerja in omejuje zahteve resornih ministrstev.'),
  Q('ic48d53a025', 'V katero skupino neposrednih proračunskih uporabnikov sodijo ministrstva in vladne službe, npr. statistični urad?', [
    'Nevladni proračunski uporabniki',
    'Vladni proračunski uporabniki',
    'Pravosodni proračunski uporabniki',
    'Posredni proračunski uporabniki'], 1,
    'Vladni uporabniki so vlada, ministrstva, vladne službe in upravne enote; nevladni so npr. DZ in Računsko sodišče.'),
  Q('iee5da81274', 'Kako se lahko občine zadolžijo?', [
    'Neomejeno, saj imajo lastne vire',
    'Nikakor, zadolževanje je občinam prepovedano',
    'Samo pri Banki Slovenije in brez soglasja države',
    'Omejeno in s soglasjem ministrstva za finance'], 3,
    'Občine financirajo naloge iz lastnih in odstopljenih virov ter sredstev države; zadolžijo se lahko le v omejenem obsegu s soglasjem ministrstva.'),
  Q('ie3ecffb521', 'Kaj so odstopljeni viri občin?', [
    'Davki, ki jih pobira država, pripadajo pa (delno) občinam',
    'Posojila, ki jih občinam pod ugodnimi pogoji odobri država',
    'Sredstva, ki jih občina odstopi državnemu proračunu',
    'Donacije podjetij za lokalne projekte'], 0,
    'Primeri so del dohodnine, davek na promet nepremičnin ter davek na dediščine in darila.'),
  Q('i2f7daadd24', 'Kateri organ je najvišji organ nadzora javne porabe v Sloveniji?', [
    'Finančna uprava RS',
    'Ministrstvo za finance',
    'Računsko sodišče RS',
    'Fiskalni svet'], 2,
    'Računsko sodišče revidira pravilnost in smotrnost poslovanja uporabnikov javnih sredstev.'),
];

/* ------------------------------------------------ 2 davčni sistem ------------------------------------------------ */
const davcniSistem = [
  Q('i269014ef0b', 'Katere tri lastnosti naj bi imel dober davčni sistem?', [
    'Visoke stopnje, ozko osnovo in veliko olajšav',
    'Pravičnost, čim manjše poseganje v odločitve in nizke stroške pobiranja',
    'Progresivnost vseh davkov, namenskost in letno spreminjanje stopenj',
    'Enotno stopnjo za vse davke, brez olajšav in brez davčnega nadzora'], 1,
    'Klasične zahteve so pravičnost, učinkovitost (malo izkrivljanj) in nizki administrativni stroški; med seboj si nasprotujejo.'),
  Q('i90b296e50e', 'Kaj zahteva načelo horizontalne izenačenosti?', [
    'Da zavezanci v enakem položaju plačajo enak davek',
    'Da bogatejši plačajo sorazmerno več kot revnejši',
    'Da vsak plača toliko, kolikor koristi ima od javnih dobrin',
    'Da so vse davčne stopnje enake za vse vrste dohodka'], 0,
    'Horizontalna izenačenost: enaki naj bodo obravnavani enako. Vertikalna se ukvarja z obravnavo različnih.'),
  Q('ia443d71568', 'Zakaj se načelo koristi v praksi uporablja le omejeno?', [
    'Ker bi bili davki za večino zavezancev previsoki in nevzdržni',
    'Ker ga prepoveduje pravo EU',
    'Ker koristi od večine javnih dobrin ni mogoče izmeriti',
    'Ker koristi ne zahtevajo nobenega plačila'], 2,
    'Načelo koristi deluje pri merljivih storitvah (cestnina, vozovnica), pri obrambi ali sodstvu pa ne.'),
  Q('ie774293e1c', 'S čim merimo ekonomsko (plačilno) sposobnost zavezanca?', [
    'S številom vzdrževanih družinskih članov',
    'S koristmi, ki jih ima zavezanec od javnih dobrin',
    'S stopnjo izobrazbe',
    'Z dohodkom, premoženjem in potrošnjo'], 3,
    'Ti trije kazalniki so osnove glavnih skupin davkov: na dohodek, premoženje in potrošnjo.'),
  Q('ide5b8b071f', 'Kaj je mejna davčna stopnja?', [
    'Delež dodatnega evra osnove, ki ga zavezanec plača kot davek',
    'Razmerje med celotnim davkom in celotno osnovo',
    'Najvišja stopnja, ki jo zakon sploh dovoljuje',
    'Razmerje med plačanim davkom in osnovo pred olajšavami'], 0,
    'MDS = sprememba davka / sprememba osnove. PDS je davek / osnova, EDS pa upošteva olajšave.'),
  Q('i3fffdcc385', 'Kako je opredeljena efektivna davčna stopnja?', [
    'Kot stopnja, zapisana v zakonu',
    'Kot plačani davek glede na osnovo pred olajšavami',
    'Kot stopnja zadnjega doseženega razreda davčne lestvice',
    'Kot davek glede na osnovo po odbitku vseh olajšav'], 1,
    'EDS kaže dejansko obremenitev; zaradi olajšav je praviloma nižja od nominalne (zakonske) stopnje.'),
  Q('ic82ae2ca1f', 'Kaj velja za proporcionalni davek?', [
    'Povprečna stopnja raste z osnovo',
    'Mejna stopnja je ves čas višja od povprečne stopnje',
    'Povprečna in mejna stopnja sta enaki in konstantni',
    'Povprečna stopnja pada z osnovo'], 2,
    'Pri proporcionalnem davku (npr. DDV) je PDS = MDS ne glede na velikost osnove.'),
  Q('ic03370c1a7', 'Kaj je značilno za stopničasto progresijo?', [
    'Vsak del osnove se obdavči s stopnjo razreda, v katerega pade',
    'Celotna osnova se obdavči s stopnjo najvišjega doseženega razreda',
    'Osnova se obdavči samo do zgornje meje, nad njo ne več',
    'Vsa osnova nad pragom se obdavči z eno stopnjo, pod pragom pa ne'], 0,
    'Tako deluje dohodninska lestvica; višja stopnja velja le za del osnove v višjem razredu.'),
  Q('if6ac1f629f', 'Zakaj se navadna progresija (višja stopnja za celotno osnovo) v praksi ne uporablja?', [
    'Ker bi bila obremenitev za vse zavezance nižja kot pri stopničasti',
    'Ker ne ustvari nobenega davčnega prihodka',
    'Ker je prepovedana z direktivo EU',
    'Ker lahko ob preskoku praga neto dohodek zavezanca pade'], 3,
    'Če ob en evro višji osnovi celotna osnova preide v višjo stopnjo, se davek skokovito poveča bolj kot dohodek.'),
  Q('ie89a282d66', 'Kateri primer najbolje opiše indirektno progresijo?', [
    'Lestvica z več razredi in naraščajočimi stopnjami',
    'Ena stopnja nad neobdavčenim pragom, npr. pri obrestih',
    'Prispevki, ki se plačajo samo do najvišje zavarovalne osnove',
    'Enak znesek davka za vsakega prebivalca'], 1,
    'Ker je neobdavčeni del vse manjši delež osnove, PDS raste, čeprav je MDS ena sama.'),
  Q('i3538fbc651', 'Zakaj je olajšava v obliki odbitka od osnove regresivna?', [
    'Ker jo lahko uveljavljajo samo zavezanci z nizkimi dohodki',
    'Ker vsem zavezancem zmanjša davek za popolnoma enak znesek',
    'Ker zavezanec z višjo mejno stopnjo z isto olajšavo prihrani več',
    'Ker jo država vsako leto zniža za stopnjo inflacije'], 2,
    'Prihranek = olajšava · MDS. Pri MDS 50 % prihranek doseže polovico olajšave, pri 16 % le šestino.'),
  Q('i2c23674683', 'Kaj je davčni izdatek?', [
    'Strošek, ki ga ima zavezanec z izpolnjevanjem obrazcev',
    'Plačilo davka, ki ga zavezanec vnaprej nakaže kot akontacijo',
    'Strošek delovanja finančne uprave',
    'Izpad proračunskih prihodkov zaradi olajšav in oprostitev'], 3,
    'Davčni izdatki so »skrita« poraba: država ne izplača denarja, ampak se mu odpove prek olajšav.'),
  Q('iacaa801dde', 'Kako se razlikujeta davčni zavezanec in plačnik davka pri plači?', [
    'Zavezanec je zaposleni, plačnik pa delodajalec, ki davek odtegne',
    'Zavezanec je delodajalec, plačnik pa finančna uprava, ki davek pobere',
    'Oba pojma označujeta isto osebo, zaposlenega',
    'Zavezanec je delodajalec, plačnik pa zaposleni'], 0,
    'Zaposleni nosi obveznost, delodajalec kot izplačevalec izračuna, odtegne in nakaže akontacijo.'),
  Q('i9cbce45bfe', 'Kaj loči davčno izogibanje od davčne utaje?', [
    'Izogibanje je vedno kaznivo, utaja pa ne',
    'Izogibanje je zakonito, utaja pa nezakonito prikrivanje',
    'Utaja se nanaša samo na DDV, izogibanje samo na dohodnino',
    'Med njima ni razlike, gre za sopomenki'], 1,
    'Izbira, kateri starš uveljavlja olajšavo za otroka, je izogibanje; neprijavljen dohodek je utaja.'),
  Q('i52fde2c4af', 'Zakaj je DDV posreden davek?', [
    'Ker ga pobira občina namesto države',
    'Ker je njegova stopnja nižja od stopnje dohodnine',
    'Ker se prevali v ceno in končni nosilec ni poimensko znan',
    'Ker ga plačajo samo podjetja, ne pa gospodinjstva'], 2,
    'Neposredni davki (dohodnina) se nanašajo na znano osebo; posredne nosi kupec prek cene.'),
];

/* ------------------------------------------------ 3 incidenca ------------------------------------------------ */
const incidenca = [
  Q('i24c5d72f76', 'Kaj je ekonomska davčna incidenca?', [
    'Kdo mora po zakonu davek obračunati in nakazati v proračun',
    'Kdo dejansko nosi breme davka po prilagoditvi cen',
    'Delež davka v BDP',
    'Pogostost spreminjanja davčnih stopenj v posameznem obdobju'], 1,
    'Zakonska incidenca določa zavezanca, ekonomska pa, čigav dohodek se zaradi davka res zmanjša.'),
  Q('i11092c83e5', 'Kdo nosi celotno breme davka na proizvod, če je povpraševanje popolnoma neelastično?', [
    'Prodajalec',
    'Država, ker pobere manj davka',
    'Breme se razdeli na pol',
    'Kupec, ker plača višjo ceno'], 3,
    'Kupec količine ne spremeni, zato prodajalec lahko celoten davek prevali v ceno.'),
  Q('ib29a9f7d20', 'Kdo nosi celotno breme davka, če je ponudba popolnoma neelastična (npr. fiksna količina zemlje)?', [
    'Prodajalec',
    'Kupec, ker plača višjo ceno',
    'Država, ker pobere manj davka',
    'Delavci'], 0,
    'Ponudnik ne more zmanjšati količine, zato cena za kupca ostane enaka, prodajalec pa dobi manj za ves davek.'),
  Q('i9d1d4ccc93', 'Kaj je presežna davčna obremenitev (mrtva izguba)?', [
    'Del davka, ki ga zavezanci zaradi utaj in izogibanja ne plačajo',
    'Davek, ki presega proračunske potrebe države',
    'Izguba blaginje zaradi manjše količine, ki je država ne dobi kot davek',
    'Razlika med zakonsko in efektivno davčno stopnjo, pomnožena z osnovo'], 2,
    'Del izgubljenega presežka potrošnikov in proizvajalcev ni nikomur v korist - to je trikotnik mrtve izgube.'),
  Q('i189c5b33d4', 'Kateri učinek davka povzroči presežno davčno obremenitev?', [
    'Dohodkovni učinek',
    'Substitucijski učinek',
    'Učinek bogastva',
    'Učinek kapitalizacije'], 1,
    'Davek spremeni relativne cene in zavezanci spremenijo odločitve; prav ta sprememba povzroči mrtvo izgubo.'),
  Q('ie1fd97887e', 'Zakaj je glavarina (enak znesek na osebo) učinkovita, a se ne uporablja?', [
    'Ker ne ustvari prihodkov',
    'Ker ima velik substitucijski in majhen dohodkovni učinek',
    'Ker je zelo draga za pobiranje',
    'Ker nima substitucijskega učinka, je pa nepravična'], 3,
    'Glavarini se ne moreš izogniti s spremembo vedenja, zato ni mrtve izgube; vsi pa plačajo enako ne glede na sposobnost.'),
  Q('id4871b1d45', 'Kakšno razmerje opisuje Lafferjeva krivulja?', [
    'Odvisnost davčnih prihodkov od stopnje, z vrhom pri vmesni stopnji',
    'Odvisnost neenakosti od davčne stopnje',
    'Odvisnost javnega dolga od gospodarske rasti',
    'Odvisnost cene od prodane količine pri obdavčenem proizvodu na trgu'], 0,
    'Pri 0 % in 100 % je prihodek nič; levo od vrha prevladuje dohodkovni, desno substitucijski učinek.'),
  Q('i1857da4f76', 'Kaj priporoča Ramseyjevo pravilo optimalnega obdavčenja?', [
    'Enako stopnjo za vse dobrine',
    'Višjo obdavčitev luksuznih dobrin',
    'Višjo obdavčitev dobrin z nizko cenovno elastičnostjo',
    'Oprostitev dobrin z nizko cenovno elastičnostjo povpraševanja'], 2,
    'Pri neelastičnih dobrinah se količina malo zmanjša, zato je mrtva izguba manjša. Ker so to pogosto osnovne dobrine, je pravilo nepravično.'),
  Q('i5e131ab1ac', 'Kaj pravi pravilo Corlett-Hague?', [
    'Komplemente prostemu času je treba obdavčiti bolj',
    'Dohodek od dela je treba obdavčiti bolj kot dohodek od kapitala',
    'Vse vmesne proizvode je treba obdavčiti',
    'Davek je treba prilagajati letini'], 0,
    'Z obdavčitvijo komplementov prostemu času posredno obdavčimo prosti čas, ki ga neposredno ne moremo.'),
  Q('i51ea76235c', 'Kateri davek po teoriji optimalnega obdavčenja NE spada v dober sistem?', [
    'Davek na končno potrošnjo',
    'Davek na dohodek fizičnih oseb po lestvici',
    'Davek na nepremičnine',
    'Kaskadni (bruto vsefazni) davek'], 3,
    'Kaskadni davek se nalaga v vsaki fazi na celotno vrednost (davek na davek) in izkrivlja organizacijo proizvodnje.'),
  Q('i0713235c70', 'Kaj se zgodi z incidenco DDPO na dolgi rok, ko je kapital mednarodno mobilen?', [
    'Breme ostane v celoti pri lastnikih kapitala',
    'Kapital se umakne, breme nosijo delavci in potrošniki',
    'Breme v celoti prevzamejo tuji vlagatelji in banke',
    'Davek nima nobenega učinka na plače'], 1,
    'Kapital odteka, dokler neto donos ne doseže svetovnega; manj kapitala pomeni nižjo produktivnost in plače.'),
  Q('i6af744aa88', 'Kateri primer je tipično izkrivljanje odločitev zaradi visoke obdavčitve dela?', [
    'Večje varčevanje v pokojninskih skladih',
    'Prehod v sivo ekonomijo',
    'Višja produktivnost kapitala v podjetjih',
    'Nižje cene trošarinskih izdelkov'], 1,
    'Visok davčni primež spremeni izbiro med legalnim delom, prostim časom in delom na črno.'),
  Q('ide3a572a32', 'Kaj je negativni dohodninski davek?', [
    'Vračilo preveč plačane akontacije ob letni odmeri dohodnine',
    'Davek, ki se pri obračunu odšteje od izstopnega DDV podjetja',
    'Transfer zavezancem pod pragom, nad njim enotna stopnja',
    'Olajšava za vzdrževane otroke'], 2,
    'Pod pragom država izplača del razlike do praga, kar bi lahko nadomestilo socialne transferje.'),
];

/* ------------------------------------------------ 4 davčni postopek ------------------------------------------------ */
const postopek = [
  Q('ifa1eb49828', 'Kaj ureja Zakon o davčnem postopku (ZDavP-2)?', [
    'Davčne stopnje vseh davkov',
    'Pobiranje davkov, pravice zavezancev, nadzor in izvršbo',
    'Samo postopek pri DDV',
    'Delitev davčnih prihodkov med državni proračun in proračune občin'], 1,
    'ZDavP-2 je krovni postopkovni zakon; vsebino posameznih davkov določajo zakoni o dohodnini, DDV, DDPO ...'),
  Q('i5d293a78ce', 'Kdo odloča o pritožbi zoper odločbo finančne uprave?', [
    'Ministrstvo za finance',
    'Računsko sodišče RS',
    'Ustavno sodišče',
    'Odbor DZ za finance'], 0,
    'FURS je organ prve stopnje, ministrstvo za finance organ druge stopnje.'),
  Q('i30bc9d273a', 'Kaj zahteva načelo materialne resnice v davčnem postopku?', [
    'Da organ proti zavezancu ukrepa samo v nujno potrebnem obsegu',
    'Da so podatki zavezancev tajni',
    'Da zavezanec sam pravočasno obračuna in plača ves davek',
    'Da organ ugotovi vsa dejstva, tudi tista v korist zavezanca'], 3,
    'Organ mora z enako skrbnostjo ugotoviti dejstva, ki davek povečajo ali zmanjšajo.'),
  Q('i8a94def531', 'Katero načelo določa, da davčni organ pri ukrepih ne sme preseči tistega, kar je nujno potrebno?', [
    'Načelo zakonitosti',
    'Načelo sorazmernosti',
    'Načelo gotovosti in pomoči',
    'Načelo dolžnosti dajanja podatkov'], 1,
    'Načelo sorazmernosti zahteva izbiro najmilejšega ukrepa, ki še doseže cilj.'),
  Q('id4f80079ae', 'Kateri način ugotavljanja obveznosti velja, ko izplačevalec odtegne davek od izplačila?', [
    'Davčni obračun',
    'Davčna napoved',
    'Davčni odtegljaj',
    'Odmera s cenitvijo'], 2,
    'Pri odtegljaju plačnik (npr. delodajalec) izračuna, odtegne in plača davek v imenu zavezanca.'),
  Q('i44f41baae6', 'Kdaj davčni organ odmeri davek s cenitvijo?', [
    'Ko zavezanec plača davek pred rokom',
    'Ko zavezanec zaprosi za odlog ali obročno plačilo davka',
    'Vedno pri DDPO velikih družb',
    'Ko napovedi ni ali so podatki in knjige nezanesljivi'], 3,
    'Cenitev je izjema: uporabi se, ko pravih podatkov ni ali so neverodostojni, tudi ko premoženje presega prijavljene dohodke.'),
  Q('id0cec1e936', 'Kaj velja za pritožbo zoper odmerno odločbo?', [
    'Ne zadrži izvršitve, davek je treba plačati',
    'Samodejno zadrži plačilo do dokončne odločitve o pritožbi',
    'Je mogoča samo pri dohodnini',
    'Mora jo vložiti pooblaščeni davčni svetovalec zavezanca'], 0,
    'Pritožba ne zadrži izvršitve; če zavezanec uspe, mu organ preveč plačani znesek vrne z obrestmi.'),
  Q('icb35d14130', 'Kaj je celostni davčni inšpekcijski nadzor?', [
    'Nadzor ene same vrste davka za izbrani mesec ali četrtletje',
    'Nadzor vseh vrst davkov zavezanca za določeno obdobje',
    'Nadzor, ki ga opravi Računsko sodišče',
    'Pregled poslovanja, ki se izvede samo na zahtevo zavezanca'], 1,
    'Delni nadzor zajame le nekatere davke ali področja, celostni pa vse davke za izbrano obdobje.'),
  Q('iba382aa2d1', 'Kaj lahko zavezanec, ki davka ne zmore plačati naenkrat, zaprosi pri finančni upravi?', [
    'Za znižanje davčne stopnje',
    'Za prenos obveznosti na drugo osebo',
    'Za odlog ali obročno plačilo',
    'Za odmero s cenitvijo'], 2,
    'Zakon omogoča odlog in obročno plačilo, v izjemnih primerih tudi odpis.'),
  Q('ie32380bacb', 'Kaj je predmet davčne izvršbe?', [
    'Samo nepremičnine dolžnika, vpisane v zemljiško knjigo',
    'Samo denar na bančnih računih in v hranilnicah',
    'Samo plača in drugi redni prejemki dolžnika iz zaposlitve',
    'Različno premoženje dolžnika, od prejemkov do nepremičnin'], 3,
    'Izvršba se lahko izvede na različnem premoženju, ob upoštevanju sorazmernosti in zaščitenih prejemkov.'),
  Q('i48b61e3a75', 'Katera trditev o pravni dvojni obdavčitvi je pravilna?', [
    'Nastane, ko dve državi obdavčita isti dohodek istega zavezanca',
    'Nastane, ko je dobiček obdavčen z DDPO in dividenda z dohodnino',
    'Nastane samo pri trošarinah',
    'Odpravi jo lahko le Evropska komisija'], 0,
    'Gospodarska dvojna obdavčitev (DDPO + dohodnina) obdavči isti dohodek pri dveh osebah; pravna pri isti osebi v dveh državah.'),
  Q('ibadd01eb33', 'Kaj pomeni metoda odbitka (credit) pri odpravi dvojne obdavčitve?', [
    'Tuji dohodek je doma v celoti oproščen',
    'Tuji davek se odšteje od domačega, a največ do višine domačega',
    'Tuji davek se doma vrne v celoti',
    'Dohodek se obdavči samo v državi z nižjo davčno stopnjo, druga ga oprosti'], 1,
    'Če je tuji davek višji od domačega, presežka država rezidentstva ne vrne.'),
];

/* ------------------------------------------------ 5 dohodnina ------------------------------------------------ */
const dohodnina = [
  Q('i2e0e61f040', 'Po katerem načelu je obdavčen rezident Slovenije pri dohodnini?', [
    'Po načelu vira dohodka',
    'Po načelu državljanstva zavezanca',
    'Po načelu svetovnega dohodka',
    'Po načelu koristi od javnih dobrin'], 2,
    'Rezident prijavi tudi tuje dohodke; dvojno obdavčitev odpravi odbitek tujega davka. Nerezident je obdavčen po viru.'),
  Q('i8392079671', 'Kdo je med drugim rezident Slovenije za namene dohodnine?', [
    'Kdor je v davčnem letu v Sloveniji več kot 183 dni',
    'Vsak tujec, ki v Sloveniji odpre bančni ali vrednostni račun',
    'Vsak, ki ima v Sloveniji počitniško hišo',
    'Kdor v Sloveniji kupi blago za več kot 10.000 EUR'], 0,
    'Drugi kriteriji so stalno prebivališče, običajno bivališče ali središče osebnih in ekonomskih interesov.'),
  Q('i3c68c4f795', 'Kako so pri slovenski dohodnini obdavčeni dohodki iz kapitala (obresti, dividende, dobički iz kapitala)?', [
    'Prištejejo se k plači in obdavčijo po progresivni letni lestvici',
    'Niso obdavčeni',
    'Obdavčijo se z DDPO',
    'Cedularno, s proporcionalno stopnjo kot dokončen davek'], 3,
    'Slovenija ima dualni sistem: aktivni dohodki po lestvici, pasivni cedularno po 25 % (dobiček iz kapitala z nižanjem stopnje s trajanjem).'),
  Q('i42da95e9d6', 'Kateri dohodek se všteva v letno davčno osnovo (progresivna lestvica)?', [
    'Dividende domače družbe',
    'Dohodek iz delovnega razmerja',
    'Obresti na varčevalni račun',
    'Najemnina za oddano stanovanje'], 1,
    'Dohodek iz zaposlitve je aktivni dohodek; dividende, obresti in najemnine so obdavčene cedularno.'),
  Q('i3b26bfa252', 'Kaj je značilno za cepitveni sistem obdavčitve družine?', [
    'Vsak zakonec je obdavčen popolnoma ločeno',
    'Dohodek se deli s kvocientom, ki je odvisen od števila otrok',
    'Dohodka zakoncev se seštejeta, razpolovita in obdavčita',
    'Obdavči se le dohodek zakonca z višjim dohodkom'], 2,
    'Cepitev zmanjša progresijo pri neenakih dohodkih zakoncev; kvocientni sistem upošteva še otroke.'),
  Q('i4b12dd9a4b', 'Kaj se odšteje od bruto plače, preden uporabimo olajšave pri izračunu davčne osnove?', [
    'Akontacija dohodnine',
    'Prispevki delodajalca na bruto plačo',
    'Obvezni prispevki delojemalca',
    'Regres za letni dopust in božičnica'], 2,
    'Osnova = bruto − obvezni prispevki delojemalca − olajšave. Prispevki delodajalca niso del bruto plače.'),
  Q('ie5b96536b5', 'Čemu služi dodatna splošna olajšava, ki se zmanjšuje po linearni formuli?', [
    'Da z evrom več dohodka zavezanec ne izgubi vse dodatne olajšave',
    'Da imajo zavezanci z višjimi dohodki sorazmerno višjo splošno olajšavo',
    'Da se olajšava vsako leto samodejno usklajuje z inflacijo',
    'Da je olajšava enaka za vse zavezance'], 0,
    'Zvezno zmanjševanje prepreči »prepad« pri pragu, ki bi nastal, če bi olajšava ob preseganju praga v celoti izginila.'),
  Q('ic2bc561086', 'Zakaj večina upokojencev ne plača dohodnine?', [
    'Ker pokojnine po zakonu o dohodnini sploh niso obdavčljiv dohodek',
    'Ker pokojnine obdavči ZPIZ z DDPO',
    'Ker so dohodnino plačali že ob vplačevanju prispevkov v delovni dobi',
    'Ker se izračunana dohodnina zniža za 13,5 % pokojnine'], 3,
    'Znižanje davka (tax credit) v višini 13,5 % pokojnine pri večini upokojencev izniči izračunano dohodnino.'),
  Q('i62565d1652', 'Kateremu od staršev se najbolj splača uveljavljati olajšavo za vzdrževanega otroka?', [
    'Starš z višjo mejno stopnjo',
    'Starš z nižjim dohodkom in nižjo davčno osnovo',
    'Vedno mati',
    'Vseeno je, saj je prihranek pri obeh enak'], 0,
    'Olajšava je odbitek od osnove, prihranek je olajšava · MDS, zato je večji pri staršu v višjem razredu.'),
  Q('i9fb52bc4f1', 'Kako se obdavči dobiček iz kapitala od prodaje delnic po več kot 15 letih imetništva (stanje 2026)?', [
    'Po 25 %',
    'Po 15 %',
    'Ne obdavči se',
    'Po lestvici skupaj s plačo'], 2,
    'Stopnja 25 % se zniža po 5 letih na 20 %, po 10 na 15 %, po 15 letih se davek ne plača.'),
  Q('ia0d341ab61', 'Kako je obdavčen dohodek iz oddajanja stanovanja v najem (stanje 2026)?', [
    'Po lestvici, brez normiranih stroškov',
    'Cedularno po 25 %, z 10 % normiranih ali dejanskimi stroški',
    'Z DDV po 9,5 %',
    'Cedularno po 15 %, brez priznanih normiranih ali dejanskih stroškov'], 1,
    'Najemnine so pasivni dohodek: 25 %, osnova zmanjšana za normirane (10 %) ali dejanske stroške vzdrževanja.'),
  Q('i4ddcda964c', 'Kdaj se pri prodaji stanovanja dobiček iz kapitala ne obdavči, čeprav je bilo v lasti manj kot 15 let?', [
    'Če je kupec rezident Slovenije in nepremičnino kupi za bivanje',
    'Če je prodajna cena nižja od 200.000 EUR in kupec fizična oseba',
    'Če je stanovanje manjše od 120 m² in je bilo kupljeno novo',
    'Če je prodajalec v njem stalno živel vsaj zadnja tri leta'], 3,
    'Ta oprostitev velja za stanovanje oziroma hišo, v kateri je prodajalec živel; davek na promet nepremičnin pa se plača.'),
  Q('ie6e65c651a', 'Kaj velja za akontacijo dohodnine od plače?', [
    'Je predplačilo, poračunano ob letni odmeri',
    'Je dokončen davek, letne odmere ni',
    'Plača jo zaposleni sam ob koncu leta z napovedjo',
    'Plača se le, če zaposleni zahteva'], 0,
    'Ob letni odmeri se akontacije primerjajo z dohodnino; razliko zavezanec doplača ali dobi vrnjeno.'),
  Q('i6593bc0e17', 'Kateri trend je značilen za razvoj dohodnine v razvitih državah zadnjih desetletij?', [
    'Večje število razredov lestvice',
    'Manj razredov, nižje najvišje stopnje, dualni sistem za kapital',
    'Odprava vseh olajšav in enotna (pavšalna) stopnja v vseh državah OECD',
    'Prehod z individualne na skupinsko obdavčitev podjetij'], 1,
    'Lestvice imajo danes navadno 3 do 6 razredov, osnova se širi, kapital pa se pogosto obdavči ločeno.'),
];

/* ------------------------------------------------ 6 prispevki in socialna varnost ------------------------------------------------ */
const prispevki = [
  Q('i2fbec4927a', 'Kolikšna je skupna stopnja klasičnih prispevkov za socialno varnost (brez dolgotrajne oskrbe in OZP) pri zaposlenem?', [
    '22,1 % delojemalec in 16,1 % delodajalec, skupaj 38,2 %',
    '16,1 % delojemalec in 22,1 % delodajalec, skupaj 38,2 %',
    '15,5 % delojemalec in 8,85 % delodajalec, skupaj 24,35 %',
    '20 % delojemalec in 20 % delodajalec, skupaj 40 %'], 0,
    'Delojemalec plača večji del (22,1 %); 15,5 % in 8,85 % sta le prispevka za pokojninsko in invalidsko zavarovanje.'),
  Q('i39bf646d55', 'Kateri prispevek je bil uveden s 1. 7. 2025?', [
    'Prispevek za starševsko varstvo',
    'Obvezni zdravstveni prispevek',
    'Prispevek za zaposlovanje',
    'Prispevek za dolgotrajno oskrbo'], 3,
    'Prispevek za dolgotrajno oskrbo znaša 1 % + 1 % bruto plače, za samozaposlene 2 %, za upokojence 1 % neto pokojnine.'),
  Q('i1ed2aec5d2', 'Kaj je obvezni zdravstveni prispevek (OZP)?', [
    'Odstotek bruto plače, ki ga plača delodajalec',
    'Pavšalni mesečni prispevek namesto dopolnilnega zavarovanja',
    'Doplačilo pri zdravniku za vsak obisk',
    'Prispevek, ki ga od svojih pokojnin plačajo samo upokojenci'], 1,
    'OZP je enak znesek za vse zavezance (od 1. 3. 2026 39,36 EUR na mesec) in se letno usklajuje z rastjo plač.'),
  Q('i096389a8eb', 'Zakaj imajo zaposleni v Sloveniji visoko obremenitev dela s prispevki v primerjavi z drugimi državami?', [
    'Ker je osnova navzgor neomejena, skupna stopnja pa visoka',
    'Ker se prispevki plačujejo tudi od dividend in obresti',
    'Ker prispevke za socialno varnost plačujejo samo delodajalci',
    'Ker so prispevne stopnje progresivne glede na višino plače'], 0,
    'Zaposleni nimajo socialne kapice, zato visoke plače nosijo visoke prispevke, pravice (pokojnina) pa so omejene.'),
  Q('i4f3d388401', 'Kaj je strošek dela (»bruto bruto plača«)?', [
    'Bruto plača minus prispevki delojemalca',
    'Neto plača plus akontacija dohodnine',
    'Bruto plača plus prispevki delodajalca',
    'Bruto plača plus vsi prispevki in dohodnina'], 2,
    'Strošek dela je vse, kar delodajalec plača za zaposlenega: bruto plača in prispevki na plačo.'),
  Q('ie0868f2ef7', 'Kako je opredeljen davčni primež (tax wedge)?', [
    'Dohodnina glede na bruto plačo',
    'Prispevki delojemalca glede na neto plačo zaposlenega',
    'Neto plača zaposlenega glede na celoten strošek dela delodajalca',
    'Vsi prispevki in dohodnina glede na strošek dela'], 3,
    'Davčni primež je razlika med stroškom dela in neto plačo, izražena kot delež stroška dela.'),
  Q('ia7f33e939a', 'Zakaj zakon uvaja posebni davek na določene prejemke (npr. podjemne pogodbe)?', [
    'Da pogodbeno delo ne bi bilo cenejše od zaposlitve',
    'Da bi spodbudil pogodbeno delo namesto redne zaposlitve',
    'Ker podjemne pogodbe niso obdavčene z dohodnino',
    'Da bi nadomestil DDV na storitve'], 0,
    'Brez dodatne dajatve bi delodajalci prikrito zaposlovanje prek pogodb izkoriščali za nižje stroške.'),
  Q('i9078b765ca', 'Kaj je bistvo obdavčitve normiranca (s. p. z normiranimi odhodki)?', [
    'Plača DDPO namesto dohodnine',
    'Odhodki so pavšalni delež prihodkov, osnova se obdavči cedularno',
    'Plača samo prispevke za socialno varnost, dohodnine pa ne',
    'Vsi dejanski odhodki se pri ugotavljanju osnove priznajo v dvojni višini'], 1,
    'Normiranec ne dokazuje dejanskih odhodkov; osnova je prihodek minus normirani odhodki in se obdavči dokončno. Pragovi in stopnje so se za 2026 spremenili - preveri veljavne.'),
  Q('i7a7f86c43f', 'Zakaj zgornja meja zavarovalne osnove pri samozaposlenih pomeni prikrito regresijo?', [
    'Ker nad mejo prispevna stopnja naraste',
    'Ker pod spodnjo mejo prispevkov sploh ni treba plačati',
    'Ker nad mejo ni več prispevkov in povprečna stopnja pada',
    'Ker se prispevki plačajo samo od dividend'], 2,
    'Pri dobičku nad najvišjo osnovo ostane znesek prispevkov enak, njihova povprečna stopnja glede na dobiček pa pada.'),
  Q('i4209f99742', 'Kaj je značilno za Bismarckov model socialnega zavarovanja?', [
    'Financira se s splošnimi davki in zagotavlja enake pravice vsem',
    'Udeležba je prostovoljna',
    'Pravice izhajajo iz prispevkov, udeležba je obvezna',
    'Zagotavlja samo minimalno zaščito pred revščino'], 2,
    'Bismarckov (kontinentalni) model temelji na obveznih prispevkih in pravicah, vezanih na dohodek.'),
  Q('i9a394bf0aa', 'Kako se financira prvi pokojninski steber v Sloveniji?', [
    'Po sistemu sprotnega kritja (PAYG)',
    'S kapitalskim kritjem na osebnih računih zavarovancev',
    'Samo z državnim proračunom',
    'S premijami, ki jih zavarovanci plačujejo zavarovalnicam'], 0,
    'ZPIZ deluje po PAYG; razliko med prispevki in izdatki krije državni proračun.'),
  Q('i6751b04513', 'Kaj velja za drugi pokojninski steber?', [
    'Je obvezno javno zavarovanje pri ZPIZ',
    'Je individualno varčevanje brez kakršnih koli davčnih spodbud',
    'Financira se iz državnega proračuna',
    'So poklicne sheme s kapitalskim kritjem in davčno olajšavo'], 3,
    'Dodatno pokojninsko zavarovanje je obvezno za nekatere poklice in del javnega sektorja, sicer prostovoljno.'),
  Q('ibd79042ba6', 'Kdaj je po Aaronu in Samuelsonu sistem sprotnega kritja (PAYG) za zavarovance ugodnejši od kapitalskega kritja?', [
    'Ko je realna obrestna mera višja od rasti plač in prebivalstva',
    'Ko je rast prebivalstva in plač večja od realne obrestne mere',
    'Ko prebivalstvo upada',
    'Vedno, ne glede na demografijo'], 1,
    'Donos PAYG je n + g, donos kapitalskega kritja r; pri n + g > r je ugodnejši PAYG.'),
  Q('i6f6acd7ed1', 'Kaj je Baumolova bolezen v zdravstvu?', [
    'Prekomerna uporaba antibiotikov',
    'Pomanjkanje zdravnikov in medicinskih sester na podeželju',
    'Moralni hazard zaradi popolnega kritja stroškov iz zavarovanja',
    'Relativna rast cen storitev s počasno rastjo produktivnosti'], 3,
    'Plače rastejo kot v drugih panogah, produktivnost pa ne, zato zdravstvene storitve relativno dražijo.'),
];

/* ------------------------------------------------ 8 DDV in trošarine ------------------------------------------------ */
const ddv = [
  Q('i18ffb7169a', 'Zakaj je DDV za identificiranega zavezanca praviloma nevtralen?', [
    'Ker ga plača samo končni kupec ob nakupu',
    'Ker odbije vstopni DDV in nakaže le razliko do izstopnega',
    'Ker je oproščen plačila DDV',
    'Ker mu država ves plačani DDV vrne ob koncu koledarskega leta'], 1,
    'Zavezanec je pobiralec: DDV, ki ga plača dobaviteljem, odbije od DDV, ki ga zaračuna kupcem.'),
  Q('i0bdcfda84a', 'Katera metoda obračuna DDV se v EU uporablja kot splošna?', [
    'Seštevalna metoda (davek od vsote plač in dobička)',
    'Direktna odštevalna metoda (davek od razlike prodaje in nabav)',
    'Indirektna odštevalna metoda',
    'Metoda bruto prometa'], 2,
    'T = t · P − t · N omogoča različne stopnje in navzkrižno kontrolo prek računov.'),
  Q('id6de6138d2', 'Kdo je davčni zavezanec za DDV?', [
    'Oseba, ki neodvisno opravlja ekonomsko dejavnost, tudi z izgubo',
    'Samo pravna oseba, ki v davčnem letu izkaže dobiček',
    'Vsak zaposleni, ki prejema plačo ali drug dohodek iz dela',
    'Samo oseba, ki izvaža blago ali storitve v tretje države'], 0,
    'Tudi podjetje z izgubo je zavezanec; zaposleni in organi oblasti praviloma niso.'),
  Q('i113fc15283', 'Kje je kraj opravljanja storitve, ki jo slovenski zavezanec opravi zavezancu v drugi državi EU (B2B, splošno pravilo)?', [
    'V Sloveniji, kjer ima sedež izvajalec',
    'V državi, kjer je bila podpisana pogodba',
    'V državi z nižjo stopnjo DDV',
    'V državi prejemnika (obrnjena obveznost)'], 3,
    'Pri B2B storitvah je kraj sedež prejemnika; pri storitvah končnim potrošnikom praviloma sedež izvajalca.'),
  Q('ic6096de246', 'Po kateri stopnji DDV so v Sloveniji obdavčene tiskane in elektronske knjige (stanje 2026)?', [
    '22 %',
    '9,5 %',
    '5 %',
    '0 %'], 2,
    'Za knjige, časopise in revije velja posebna znižana stopnja 5 %; 9,5 % velja npr. za hrano in zdravila.'),
  Q('i5ced646f0d', 'V čem je bistvena razlika med pravo in nepravo oprostitvijo DDV?', [
    'Prava oprostitev daje pravico do odbitka vstopnega DDV, neprava ne',
    'Pri nepravi oprostitvi obračuna 0 %, pri pravi pa znižano stopnjo 5 %',
    'Prava velja za zdravstvo, neprava za izvoz',
    'Razlike ni, oba pojma pomenita izvzetje'], 0,
    'Izvoz je prava oprostitev (stopnja 0 % z odbitkom). Zdravstvo, šolstvo in finančne storitve so neprave (brez odbitka).'),
  Q('ia0bfbd3311', 'Kaj velja za malega davčnega zavezanca (stanje 2026)?', [
    'Obračuna DDV po znižani stopnji',
    'Ne obračunava DDV in ne odbija ga; prag je 60.000 EUR',
    'Ima pravico do odbitka, ne sme pa izdajati računov z DDV',
    'Plača DDV enkrat letno po pavšalu'], 1,
    'Prag za identifikacijo je bil s 50.000 EUR zvišan na 60.000 EUR; vstopni DDV je za malega zavezanca strošek.'),
  Q('ib384b6a561', 'Kdaj se manjšemu podjetju, ki je pod pragom, splača prostovoljna identifikacija za DDV?', [
    'Ko prodaja izključno končnim potrošnikom in ima malo nabav',
    'Nikoli, saj se mu cene zvišajo',
    'Samo, če ima izgubo',
    'Ko ima veliko vstopnega DDV ali prodaja zavezancem'], 3,
    'Kupcem zavezancem DDV ni strošek, podjetje pa pridobi odbitek vstopnega DDV.'),
  Q('i211d0f98db', 'Kaj je odbitni delež?', [
    'Delež vstopnega DDV, ki ga zavezanec z mešanim prometom sme odbiti',
    'Delež prometa, ki ga zavezanec v obdobju izvozi v države zunaj EU',
    'Delež pobranega DDV, ki ga država odstopi občinam',
    'Razlika med splošno in znižano stopnjo DDV, izražena v odstotkih'], 0,
    'Odbitni delež = obdavčen promet / ves promet, zaokrožen navzgor na celo število odstotkov.'),
  Q('i68aa373aed', 'Kako DDV obračuna slovenski zavezanec, ki kupi blago od zavezanca v drugi državi EU?', [
    'Plača DDV države prodajalca, ki ga zaračuna dobavitelj',
    'DDV se sploh ne obračuna',
    'Sam obračuna slovenski DDV in ga hkrati odbije',
    'Plača DDV na carini'], 2,
    'Dobava znotraj EU je pri prodajalcu oproščena, kupec samoobdavči; neto učinek je nič, transakcija pa je evidentirana.'),
  Q('ifb1d3198ce', 'Katero načelo velja za DDV v trgovini z blagom med zavezanci v EU in kaj izenači?', [
    'Načelo porekla, ki izenači maloprodajne cene',
    'Načelo namembne države, ki izenači neto cene brez davka',
    'Načelo porekla, ki izenači neto cene brez davka',
    'Načelo namembne države, ki izenači stopnje DDV v EU'], 1,
    'Blago je obdavčeno po stopnji države uvoznice, zato tuje in domače blago konkurira pod enakimi davčnimi pogoji.'),
  Q('i1075812d26', 'Kako deluje davčni vrtiljak (carousel)?', [
    'Država izplača dvojno vračilo zaradi napake v sistemu',
    'Podjetje izvaža blago po 0 % in ga nikoli ne dobavi',
    'Kupci plačajo DDV dvakrat zaradi obrnjene obveznosti',
    'Manjkajoči trgovec pobere DDV od kupca in izgine brez plačila'], 3,
    'Shema izkorišča oprostitev dobav znotraj EU; država izgubi DDV, ki ga je pobral manjkajoči trgovec.'),
  Q('i9a381116c4', 'Kako se pri prodaji na daljavo končnim kupcem v drugih državah EU določi DDV, ko prodaja preseže skupni prag 10.000 EUR?', [
    'Obračuna se DDV države kupca (prek sistema OSS)',
    'Obračuna se DDV države prodajalca ne glede na znesek',
    'DDV se ne obračuna',
    'Kupec sam plača DDV na carini'], 0,
    'Nad pragom velja načelo namembne države; prodajalec ga izpolni prek posebne ureditve »vse na enem mestu«.'),
  Q('ic012ae15f9', 'Zakaj trošarina vpliva tudi na znesek DDV pri trošarinskem izdelku?', [
    'Ker je trošarina oproščena DDV',
    'Ker trošarina vstopi v osnovo za DDV',
    'Ker se DDV obračuna samo od trošarine',
    'Ker trošarina nadomesti DDV'], 1,
    'MPC = (cena + trošarina) · (1 + t); DDV se obračuna tudi od trošarine.'),
  Q('i3d92347d85', 'Kateri je glavni ekonomski argument za trošarine na tobak in goriva?', [
    'So progresivne in zato zmanjšujejo dohodkovno neenakost',
    'Spodbujajo potrošnjo osnovnih dobrin namesto luksuznih',
    'Popravljajo negativne eksternalije in prinašajo stabilen prihodek',
    'Zahteva jih načelo koristi, ker kadilci in vozniki več koristijo'], 2,
    'Trošarine so regresivne, a zmanjšujejo škodljivo potrošnjo in povzročajo razmeroma majhno mrtvo izgubo.'),
];

/* ------------------------------------------------ 10 DDPO in mednarodno ------------------------------------------------ */
const ddpo = [
  Q('i8c90eac425', 'Kolikšna je stopnja DDPO za davčno leto 2026?', [
    '19 %',
    '22 %',
    '17 %',
    '25 %'], 1,
    'Splošna stopnja je 19 %, za davčne osnove let 2024 do 2028 pa velja začasno zvišana stopnja 22 %.'),
  Q('ie605c367c1', 'Po katerem načelu je obdavčena pravna oseba rezident Slovenije?', [
    'Po teritorialnem načelu',
    'Po načelu koristi od javnih dobrin',
    'Po načelu namembne države',
    'Po načelu svetovnega dohodka'], 3,
    'Rezident je zavezan za dohodke z virom v Sloveniji in v tujini; nerezident le za dohodke z virom v Sloveniji.'),
  Q('i4eecbb9256', 'Kateri odhodek je pri DDPO davčno priznan le v višini 50 %?', [
    'Stroški reprezentance',
    'Plače zaposlenih',
    'Kazni, ki jih izreče državni organ',
    'Amortizacija po predpisanih stopnjah'], 0,
    'Polovično so priznani stroški reprezentance in nadzornega sveta; kazni niso priznane.'),
  Q('ifb85882fa8', 'Kaj pri DDPO (stanje 2026) velja za obresti od posojil, prejetih od povezanih oseb?', [
    'So v celoti davčno nepriznane, ne glede na obrestno mero',
    'Nad 4-kratnikom kapitala lastnika so nepriznane (tanka kapitalizacija)',
    'Priznajo se največ do višine po priznani obrestni meri',
    'Priznajo se vedno v celoti, ker gre za pogodbeni posel'], 2,
    'Odhodki za obresti se priznajo največ po priznani obrestni meri, razen če zavezanec dokaže tržnost. Pravilo tanke kapitalizacije je bilo za obdobja od 1. 1. 2025 odpravljeno.'),
  Q('i5b2b15ff3e', 'Kako se pri DDPO (stanje 2026) pokriva davčna izguba, nastala od leta 2025 dalje?', [
    'Prenaša se največ deset let in v celoti',
    'Pet let, v posameznem letu največ do 50 % osnove',
    'Ne prenaša se',
    'Prenaša se neomejeno in brez omejitve zneska v posameznem letu'], 1,
    'Izgube od leta 2025 se pokrivajo pet let, v posameznem letu največ do 50 % osnove; skupaj z olajšavami osnova ne more pasti za več kot 63 %.'),
  Q('ic9f106dbe2', 'Kolikšna je olajšava za vlaganja v raziskave in razvoj pri DDPO (stanje 2026)?', [
    '40 % vloženega zneska',
    '63 % vloženega zneska',
    '20 % vloženega zneska',
    '100 % vloženega zneska'], 3,
    'R in R prinaša olajšavo 100 %, investicije v opremo ter digitalni in zeleni prehod 40 %; skupaj največ 63 % osnove.'),
  Q('i6fbb422bee', 'Zakaj je uvedena omejitev, da olajšave zmanjšajo davčno osnovo največ za 63 %?', [
    'Da vsako dobičkonosno podjetje plača vsaj nekaj davka',
    'Da bi se neizkoriščene olajšave lahko prenašale v prihodnost',
    'Ker to zahteva direktiva o DDV',
    'Da se izenači stopnja DDPO med državami EU'], 0,
    'Pri stopnji 22 % ostane obdavčenih vsaj 37 % osnove, kar pomeni najnižjo EDS 8,14 %.'),
  Q('i8d4a651c12', 'Kaj je bistvo Stiglitzeve kritike DDPO?', [
    'DDPO je za velika in uveljavljena podjetja prenizek',
    'DDPO pri podjetjih podvaja obdavčitev z DDV',
    'Odbitnost obresti daje prednost dolgu in kaznuje mlada podjetja',
    'DDPO nima nobenega vpliva na investicije in na izbiro virov financiranja'], 2,
    'Mlada, inovativna podjetja se financirajo lastniško, zato plačajo sorazmerno več davka - DDPO je »davek na podjetništvo«.'),
  Q('ia55b5d093f', 'Kako Slovenija lajša gospodarsko dvojno obdavčitev dividend?', [
    'S polno imputacijo DDPO pri delničarju',
    'Z dokončnim davkom po odbitku 25 % (eksplicitna cedularnost)',
    'Dividende fizičnih oseb so v celoti oproščene plačila dohodnine',
    'Z znižanjem osnove za DDPO za del izplačanih dividend'], 1,
    'Dividende se ne vštevajo v letno osnovo, ampak se ob izplačilu obdavčijo s proporcionalno stopnjo.'),
  Q('ie2b8a2e0d9', 'Kaj pomeni polna imputacija (vračunanje) davka družbe?', [
    'Dividenda je pri delničarju oproščena',
    'Družba ne plača DDPO od dobička, ki ga razdeli lastnikom',
    'Dividende so obdavčene po nižji stopnji kot plače',
    'Dividenda se obruti za ves DDPO, dohodnina pa zniža zanj'], 3,
    'Delničar dobi dobropis za ves DDPO, zato je razdeljeni dobiček skupaj obdavčen le z njegovo MDS.'),
  Q('i62ab5b1d70', 'Kateri davčni odtegljaj velja pri DDPO za dividende, obresti in licenčnine, izplačane nerezidentom (brez sporazuma)?', [
    '15 %',
    '22 %',
    '25 %',
    '5 %'], 0,
    'Splošna stopnja odtegljaja je 15 %; sporazumi in direktive EU jo lahko znižajo ali odpravijo.'),
  Q('ic91a94ac9e', 'Kaj vsebuje 2. steber pobude OECD/G20 o obdavčitvi multinacionalk?', [
    'Prenos dela pravice do obdavčitve dobička v države trga',
    'Enotno stopnjo DDV za vse digitalne storitve v državah OECD',
    'Minimalni davek 15 % za skupine s prihodki nad 750 mio EUR',
    'Odpravo DDPO in prehod na davek na promet v državah OECD'], 2,
    'Slovenija ga je uvedla z Zakonom o minimalnem davku: če je efektivna obdavčitev pod 15 %, se plača dodatni davek.'),
  Q('id24a303e5d', 'Kaj je problem transfernih cen pri multinacionalkah?', [
    'Z neobičajnimi cenami med povezanimi družbami se premešča dobiček',
    'Povezane družbe morajo pri medsebojnih dobavah plačati DDV dvakrat',
    'Transferne cene zvišajo maloprodajne cene izdelkov za potrošnike',
    'Povezane družbe ne smejo trgovati med seboj'], 0,
    'Zato zakon zahteva, da se posli s povezanimi osebami pri davčni osnovi upoštevajo po primerljivih tržnih cenah.'),
  Q('if82f892d36', 'Zakaj računovodski dobiček praviloma ni enak davčni osnovi za DDPO?', [
    'Ker davčna osnova vključuje tudi DDV',
    'Ker osnova izloči neobdavčene prihodke in nepriznane odhodke',
    'Ker je davčna osnova vedno višja za 22 %',
    'Ker se računovodski dobiček izračuna po načelu denarnega toka'], 1,
    'Dobiček zanima lastnike, davčna osnova davčni organ; prilagoditve določa zakon o DDPO.'),
];

/* ------------------------------------------------ 12 premoženje ------------------------------------------------ */
const premozenje = [
  Q('i891ee1cfe8', 'Kaj je osnova davka na neto premoženje?', [
    'Vrednost nepremičnin brez upoštevanja dolgov',
    'Letni donos oziroma dohodek, ki ga premoženje prinaša',
    'Vrednost vsega premoženja, zmanjšana za dolgove',
    'Površina zemljišča in stavb v lasti zavezanca'], 2,
    'Davek na neto premoženje upošteva dolgove, zato bolje sledi plačilni sposobnosti; v Evropi ga ima le malo držav.'),
  Q('iaa2d4b9c1c', 'Kaj je glavna administrativna težava davkov na premoženje?', [
    'Vrednotenje premoženja',
    'Prenizke stopnje',
    'Mednarodna dvojna obdavčitev',
    'Pomanjkanje zavezancev'], 0,
    'Vrednotenje je drago in sporno; poenostavitve (npr. obdavčitev po površini) pa zmanjšajo pravičnost.'),
  Q('i3c63fabaec', 'Kaj je značilno za nadomestilo za uporabo stavbnega zemljišča (NUSZ)?', [
    'Obdavči posplošeno tržno vrednost nepremičnine iz registra',
    'Je državni davek po enotni stopnji od tržne vrednosti',
    'Plača ga samo prodajalec ob prodaji nepremičnine kupcu',
    'Temelji na točkah (lega, opremljenost), ne na vrednosti'], 3,
    'NUSZ je zastarel in neenoten, zato se že dolgo pripravlja nov davek na nepremičnine po vrednosti.'),
  Q('ifaff7a220d', 'Kolikšna je stopnja davka na promet nepremičnin in kdo ga praviloma plača?', [
    '2 %, praviloma ga plača prodajalec',
    '2 %, plača ga vedno in izključno kupec',
    '9,5 %, plača ga prodajalec ob overitvi pogodbe',
    '5 %, plača ga kupec'], 0,
    'Davek na promet nepremičnin je 2 % od prodajne (tržne) vrednosti; stranki se lahko dogovorita, da ga plača kupec.'),
  Q('i008f04ac60', 'Kdaj se pri prodaji nepremičnine namesto davka na promet nepremičnin obračuna DDV?', [
    'Pri vsaki prodaji, ki presega 100.000 EUR',
    'Pri prvi dobavi nove stavbe s strani zavezanca',
    'Kadar je prodajalec fizična oseba',
    'Kadar je nepremičnina v lasti več kot 15 let'], 1,
    'Prva dobava nove stavbe je obdavčena z DDV; nadaljnji promet z rabljenimi je praviloma oproščen DDV in obdavčen z 2 %.'),
  Q('ie45df3ac47', 'Kateri dediči so po zakonu o davku na dediščine in darila oproščeni davka?', [
    'Dediči drugega dednega reda',
    'Vsi dediči do 5.000 EUR',
    'Dediči prvega dednega reda',
    'Samo pravne osebe'], 2,
    'Prvi dedni red je oproščen; za druge rede veljajo progresivne stopnje, najvišje za nesorodnike.'),
  Q('ie459473e8a', 'V kateri dedni red sodijo za namene davka na dediščine starši, bratje in sestre zapustnika?', [
    'V prvi',
    'V tretji',
    'Med ostale',
    'V drugi'], 3,
    'Drugi dedni red (starši, bratje, sestre in njihovi potomci) plača 5 % do 14 %, tretji (stari starši) 8 % do 17 %.'),
  Q('i760d2b44da', 'Kaj se šteje v osnovo za davek na dediščine?', [
    'Vrednost prejetega premoženja po odbitku dolgov in bremen',
    'Vrednost celotne zapuščine pred delitvijo med dediče',
    'Letni dohodek dediča v letu dedovanja',
    'Nabavna vrednost premoženja, kot jo je plačal zapustnik'], 0,
    'Slovenija ima davek na dediščine (vsak dedič posebej), ne davek na zapuščino, ki obdavči celotno zapuščino.'),
  Q('ie1de423d07', 'Komu pripadajo davek na promet nepremičnin ter davek na dediščine in darila?', [
    'Državnemu proračunu',
    'ZPIZ',
    'Občinam',
    'Evropski uniji'], 2,
    'Oba sta odstopljena vira občin, prav tako NUSZ in davek od premoženja.'),
  Q('i6de7891988', 'Katera trditev o rednem davku na premoženje z vidika učinkovitosti je pravilna?', [
    'Močno zmanjšuje varčevanje',
    'Spodbuja učinkovito rabo premoženja, varčevanja ne zavira',
    'Povzroča največjo mrtvo izgubo med vsemi davki',
    'Spodbuja puščanje stanovanj praznih, ker je obdavčena le raba'], 1,
    'Ker se davek plača ne glede na rabo, se lastniku splača premoženje uporabljati ali oddati.'),
  Q('ie4bb110255', 'Kako se pri davku na vodna plovila upošteva starost plovila?', [
    'Zniža se za 5 % na leto starosti, a ne pod 50 % davka za novo',
    'Starejša plovila plačajo višji davek zaradi večjega onesnaževanja',
    'Plovila, starejša od 10 let, so v celoti oproščena davka',
    'Starost se ne upošteva, odloča le dolžina in moč motorja'], 0,
    'Davek se plačuje od plovil, daljših od 5 m, in se s starostjo zmanjšuje do spodnje meje 50 %.'),
  Q('ic13adb2dcf', 'Zakaj je z vidika vertikalne pravičnosti sporno, da obdavčimo enako dve enaki hiši, od katerih je ena kupljena s prihranki, druga s posojilom?', [
    'Ker je hiša, kupljena s posojilom, vredna več',
    'Ker banka plača davek namesto lastnika',
    'Ker hiša s posojilom ni obdavčena z DDV',
    'Ker lastnika nimata enakega neto premoženja'], 3,
    'Lastnik s posojilom ima manjše neto premoženje; pravičnejša osnova bi bilo neto premoženje.'),
];

/* ------------------------------------------------ 13 prerazdelitev in saldo ------------------------------------------------ */
const prerazdelitev = [
  Q('id1a83f2418', 'Kaj je razpoložljivi dohodek gospodinjstva?', [
    'Primarni dohodek s transferji, brez neposrednih davkov in prispevkov',
    'Primarni dohodek, zmanjšan za posredne davke ob nakupih',
    'Bruto plača vseh zaposlenih članov gospodinjstva',
    'Končni dohodek, povečan za vrednost javnih storitev in transferjev'], 0,
    'Ko razpoložljivemu dohodku odštejemo posredne davke in prištejemo vrednost javnih storitev, dobimo končni dohodek.'),
  Q('i51755e2848', 'Katere uteži uporablja spremenjena OECD ekvivalenčna lestvica?', [
    '1 / 1 / 1',
    '1 / 0,7 / 0,5',
    '1 / 0,5 / 0,3',
    '1 / 0,3 / 0,5'], 2,
    'Uteži upoštevajo ekonomije obsega v gospodinjstvu; prvotna OECD lestvica je imela 1 / 0,7 / 0,5.'),
  Q('ia729d9613b', 'Kako je izračunan Ginijev koeficient neenakosti?', [
    'Razmerje med dohodkom najbogatejše in najrevnejše petine prebivalstva',
    'Delež oseb pod pragom revščine',
    'Rast povprečnega dohodka',
    'Ploščino med diagonalo in Lorenzovo krivuljo (relativno)'], 3,
    'Gini = A / (A + B); 0 pomeni popolno enakost, 1 popolno neenakost.'),
  Q('i26dab5ca01', 'Kdaj z Ginijevim koeficientom ne moremo nedvoumno primerjati neenakosti dveh držav?', [
    'Ko se njuni Lorenzovi krivulji sekata',
    'Ko imata različno število prebivalcev',
    'Ko je Ginijev koeficient v obeh državah pod 0,3',
    'Ko ena od držav uporablja evro, druga pa ne'], 0,
    'Če se krivulji sekata, je ena država bolj enaka v enem delu porazdelitve, druga v drugem.'),
  Q('i94018f7c16', 'Kako je opredeljen prag tveganja revščine v EU?', [
    '50 % povprečnega ekvivalentnega dohodka',
    '60 % mediane ekvivalentnega dohodka',
    'Znesek minimalne plače',
    '1,90 USD na dan'], 1,
    'Stopnja tveganja revščine je delež oseb z ekvivalentnim razpoložljivim dohodkom pod tem pragom.'),
  Q('i698654b589', 'Zakaj splošna rast vseh dohodkov za enak odstotek ne zniža stopnje tveganja revščine?', [
    'Ker se prag revščine ne spreminja',
    'Ker se revščina meri z absolutnim zneskom',
    'Ker se prag zviša v enakem razmerju',
    'Ker se ekvivalenčne uteži spremenijo'], 2,
    'Relativna revščina je vezana na mediano; zmanjša jo le manjša neenakost v spodnjem delu porazdelitve.'),
  Q('i06a70a629a', 'Kaj meri Robin Hoodov (Hooverjev) indeks?', [
    'Delež dohodka, ki ga je treba prerazdeliti do enakosti',
    'Izgubo družbene blaginje zaradi neenakosti dohodka',
    'Razmerje med dohodkom zgornjega in spodnjega kvintila',
    'Delež davkov in prispevkov v bruto domačem proizvodu'], 0,
    'Atkinsonov indeks meri izgubo blaginje, S80/S20 razmerje med petinama.'),
  Q('ie6a8102fc8', 'Kaj trdi Piketty o koncentraciji premoženja?', [
    'Neenakost se z rastjo samodejno zmanjšuje',
    'Pri r > g se premoženje vse bolj koncentrira',
    'Davki na premoženje povečujejo neenakost',
    'Neenakost je odvisna samo od izobrazbe'], 1,
    'Dohodki iz dela rastejo približno z gospodarstvom, kapital pa hitreje, zato se lastniki oddaljujejo.'),
  Q('i7c306882fd', 'Kaj je primarni javnofinančni saldo?', [
    'Saldo brez transferjev EU',
    'Saldo samo državnega proračuna',
    'Saldo, prilagojen za vpliv gospodarskega cikla',
    'Konvencionalni saldo brez obresti'], 3,
    'Primarni saldo pokaže, ali tekoča politika ustvarja primanjkljaj ne glede na breme preteklega dolga.'),
  Q('ia3336eb714', 'Kje v javnofinančnih računih je izkazano odplačilo glavnice javnega dolga?', [
    'V bilanci prihodkov in odhodkov',
    'V računu finančnih terjatev in naložb',
    'V računu financiranja',
    'Nikjer, izkaže se le v statistiki dolga'], 2,
    'Obresti so odhodek bilance A, odplačila glavnice in zadolževanje pa so v računu financiranja C.'),
  Q('i71c96ddb8a', 'Kaj trdi Ricardova ekvivalenca?', [
    'Nižje davke izniči enako večje zasebno varčevanje',
    'Primanjkljaj vedno poveča gospodarsko rast',
    'Primanjkljaj vedno zmanjša zasebno varčevanje in investicije',
    'Javni dolg je treba vedno odplačati v enem proračunskem letu'], 0,
    'Racionalni posamezniki pričakujejo višje prihodnje davke in zato varčujejo; agregatno varčevanje se ne spremeni.'),
  Q('i38ed7fe8dc', 'Kaj pravi Wagnerjev zakon?', [
    'Javni izdatki se z rastjo dohodka zmanjšujejo',
    'Davčni prihodki so največji pri srednji stopnji',
    'Javni dolg ne sme preseči 60 % BDP',
    'Z rastjo dohodka narašča delež javnih izdatkov v BDP'], 3,
    'Država z razvojem prevzema več funkcij; negativna razlaga govori o moči interesnih skupin.'),
  Q('i697cb996f3', 'Kaj je strukturni (ciklično prilagojeni) saldo?', [
    'Saldo, ko je gospodarstvo na dolgoročnem trendu',
    'Saldo brez javnih investicij in transferjev EU',
    'Saldo brez obresti in inflacijske komponente',
    'Saldo samo občinskih proračunov in javnih zavodov'], 0,
    'V konjunkturi je dejanski saldo boljši od strukturnega, v recesiji slabši zaradi avtomatskih stabilizatorjev.'),
];

/* ================================================ RAČUNSKE ================================================ */
const racPojmi = [
  Q('id4a1365e31', 'Davčna lestvica: do 10.000 EUR 15 %, od 10.000 do 30.000 EUR 30 %, nad 30.000 EUR 45 % (stopničasta progresija). Koliko davka plača zavezanec z osnovo 42.000 EUR?', [
    '18.900 EUR', '12.900 EUR', '6.300 EUR', '15.000 EUR'], 1,
    '10.000 · 0,15 + 20.000 · 0,30 + 12.000 · 0,45 = 1.500 + 6.000 + 5.400 = 12.900 EUR. 18.900 EUR bi dobili z navadno progresijo (45 % od vsega).'),
  Q('i54cc3b55ab', 'Davčna lestvica: do 10.000 EUR 15 %, od 10.000 do 30.000 EUR 30 %, nad 30.000 EUR 45 % (stopničasta progresija). Kolikšna je povprečna davčna stopnja pri osnovi 42.000 EUR?', [
    '30,71 %', '45,00 %', '30,00 %', '28,57 %'], 0,
    'Davek = 12.900 EUR, PDS = 12.900 / 42.000 = 30,71 %; MDS je 45 %.'),
  Q('ifcfe787ade', 'Davek ima neobdavčen prag 3.000 EUR, nad pragom velja stopnja 25 %. Kolikšna je povprečna davčna stopnja pri osnovi 7.000 EUR?', [
    '25,00 %', '42,86 %', '14,29 %', '10,71 %'], 2,
    'Davek = (7.000 − 3.000) · 0,25 = 1.000 EUR; PDS = 1.000 / 7.000 = 14,29 % (indirektna progresija).'),
  Q('if9a8fc1165', 'Podjetje ima davčno osnovo pred olajšavami 2.400.000 EUR in olajšave 900.000 EUR, stopnja davka je 22 %. Kolikšna je efektivna davčna stopnja?', [
    '22,00 %', '35,20 %', '8,14 %', '13,75 %'], 3,
    'Davek = (2.400.000 − 900.000) · 0,22 = 330.000 EUR; EDS = 330.000 / 2.400.000 = 13,75 %.'),
  Q('i083e0879c2', 'Zavezanec uveljavi olajšavo 4.000 EUR kot odbitek od davčne osnove. Njegova mejna davčna stopnja je 39 %. Za koliko se mu zmanjša davek?', [
    '1.560 EUR', '640 EUR', '4.000 EUR', '2.440 EUR'], 0,
    'Prihranek = olajšava · MDS = 4.000 · 0,39 = 1.560 EUR. Zavezanec z MDS 16 % bi prihranil le 640 EUR.'),
  Q('ide531eb9d4', 'Povpraševanje: P = 200 − 4Q, ponudba: P = 20 + 2Q (P v EUR). Država uvede davek 18 EUR na enoto, ki ga plača prodajalec. Za koliko se zviša cena, ki jo plača kupec?', [
    '6 EUR', '18 EUR', '12 EUR', '9 EUR'], 2,
    'Pred davkom Q = 30, P = 80. Po davku 200 − 4Q = 38 + 2Q, Q = 27, kupec plača 92 EUR, torej 12 EUR več (2/3 davka).'),
  Q('icc7514af25', 'Povpraševanje: P = 200 − 4Q, ponudba: P = 20 + 2Q (P v EUR). Država uvede davek 18 EUR na enoto. Kolikšna je mrtva izguba (presežna davčna obremenitev)?', [
    '54 EUR', '27 EUR', '486 EUR', '13,5 EUR'], 1,
    'Količina pade s 30 na 27; mrtva izguba = ½ · 18 · 3 = 27 EUR. 486 EUR je davčni prihodek (18 · 27).'),
  Q('i21e1873db3', 'Liter goriva stane brez davkov 0,80 EUR, trošarina je 0,45 EUR na liter, DDV 22 %. Kolikšna je maloprodajna cena litra?', [
    '1,4260 EUR', '1,2500 EUR', '1,6165 EUR', '1,5250 EUR'], 3,
    'Trošarina vstopi v osnovo za DDV: (0,80 + 0,45) · 1,22 = 1,5250 EUR. 1,4260 EUR bi dobili, če bi DDV obračunali le od 0,80 EUR.'),
  Q('i0aba37b559', 'Liter goriva stane brez davkov 0,80 EUR, trošarina je 0,45 EUR na liter, DDV 22 % (od cene s trošarino). Kolikšen delež maloprodajne cene predstavljajo davki?', [
    '47,54 %', '36,00 %', '29,51 %', '58,00 %'], 0,
    'MPC = 1,525 EUR; DDV = 1,25 · 0,22 = 0,275 EUR; davki = 0,725 EUR; delež = 0,725 / 1,525 = 47,54 %.'),
  Q('i2c4e657733', 'Olajšavo v višini 2.000 EUR (odbitek od osnove) uveljavlja 40.000 zavezancev s povprečno mejno stopnjo 26 %. Kolikšen je letni davčni izdatek?', [
    '80,0 mio EUR', '12,8 mio EUR', '20,8 mio EUR', '5,2 mio EUR'], 2,
    'Izpad = 40.000 · 2.000 · 0,26 = 20.800.000 EUR. 80 mio EUR je skupni znesek olajšav, ne izpad davka.'),
];

const racDohodnina = [
  Q('i9fd7724cf6', 'Lestvica: do 9.721,43 EUR 16 %; od 9.721,43 do 28.592,44 EUR znaša dohodnina 1.555,43 EUR + 26 % nad 9.721,43 EUR. Kolikšna je dohodnina pri neto letni davčni osnovi 20.000 EUR?', [
    '3.200,00 EUR', '5.200,00 EUR', '4.227,86 EUR', '2.672,43 EUR'], 2,
    '1.555,43 + 0,26 · (20.000 − 9.721,43) = 1.555,43 + 2.672,43 = 4.227,86 EUR.'),
  Q('i205b75a4a1', 'Lestvica: od 9.721,43 do 28.592,44 EUR 1.555,43 EUR + 26 % nad 9.721,43; od 28.592,44 do 57.184,88 EUR 6.461,89 EUR + 33 % nad 28.592,44 EUR. Kolikšna je mejna davčna stopnja pri neto osnovi 31.000 EUR?', [
    '26 %', '33 %', '23,41 %', '39 %'], 1,
    'Osnova 31.000 EUR pade v razred od 28.592,44 do 57.184,88 EUR, kjer je MDS 33 %. 23,41 % je PDS.'),
  Q('i2e10036a8c', 'Lestvica: od 28.592,44 do 57.184,88 EUR znaša dohodnina 6.461,89 EUR + 33 % nad 28.592,44 EUR. Kolikšna je povprečna davčna stopnja pri neto letni osnovi 31.000 EUR?', [
    '33,00 %', '20,84 %', '26,00 %', '23,41 %'], 3,
    'Dohodnina = 6.461,89 + 0,33 · 2.407,56 = 7.256,38 EUR; PDS = 7.256,38 / 31.000 = 23,41 %.'),
  Q('i2e0f31f2d8', 'Zaposleni ima letno bruto plačo 26.000 EUR in dva vzdrževana otroka. Prispevki delojemalca so 23,1 %, OZP 472,32 EUR letno (zmanjšata osnovo), splošna olajšava 5.551,93 EUR, olajšava za prvega otroka 2.995,83 EUR, za drugega 3.256,77 EUR. Lestvica: do 9.721,43 EUR 16 %. Kolikšna je letna dohodnina?', [
    '1.234,74 EUR', '2.659,99 EUR', '1.351,92 EUR', '2.718,68 EUR'], 0,
    'Osnova = 26.000 − 6.006 − 472,32 − 5.551,93 − 2.995,83 − 3.256,77 = 7.717,15 EUR; dohodnina = 7.717,15 · 0,16 = 1.234,74 EUR.'),
  Q('iedab82210b', 'Splošna olajšava znaša 5.551,93 EUR; zavezancu s skupnim dohodkom do 17.766,18 EUR se poveča za 20.832,39 − 1,17259 · skupni dohodek. Kolikšna je celotna splošna olajšava pri skupnem dohodku 14.000 EUR?', [
    '5.551,93 EUR', '9.968,06 EUR', '4.416,13 EUR', '20.832,39 EUR'], 1,
    'Dodatna = 20.832,39 − 1,17259 · 14.000 = 4.416,13 EUR; skupaj 5.551,93 + 4.416,13 = 9.968,06 EUR.'),
  Q('i126223f3c1', 'Zavezanec je v letu prejel 2.300 EUR obresti na bančni depozit. Obresti do 1.000 EUR letno so oproščene, nad tem je stopnja 25 %. Koliko dohodnine plača od obresti?', [
    '575 EUR', '250 EUR', '0 EUR', '325 EUR'], 3,
    '(2.300 − 1.000) · 0,25 = 325 EUR. 575 EUR bi bil davek brez oprostitve.'),
  Q('if4bdc3118b', 'Delničar prejme od domače družbe 1.800 EUR bruto dividend; stopnja dohodnine za dividende je 25 %, davek odtegne izplačevalec. Koliko prejme na račun?', [
    '1.350 EUR', '1.404 EUR', '1.800 EUR', '450 EUR'], 0,
    'Neto = 1.800 · (1 − 0,25) = 1.350 EUR; 450 EUR je dokončen davek po odbitku.'),
  Q('ib95dd060fa', 'Vlagatelj proda delnice, ki jih je imel 11 let, kupil jih je za 5.000 EUR, prodal za 13.000 EUR (stroške zanemarimo). Stopnje: 25 % do 5 let, 20 % po 5, 15 % po 10 letih, 0 % po 15 letih. Kolikšna je dohodnina?', [
    '2.000 EUR', '1.600 EUR', '1.200 EUR', '0 EUR'], 2,
    'Dobiček 8.000 EUR, imetništvo nad 10 let: 8.000 · 0,15 = 1.200 EUR.'),
  Q('ibecfb15161', 'Lastnik odda stanovanje za 800 EUR mesečno (9.600 EUR letno). Uveljavlja 10 % normiranih stroškov, stopnja je 25 %. Kolikšna je letna dohodnina od najemnine?', [
    '2.400 EUR', '2.160 EUR', '1.296 EUR', '1.440 EUR'], 1,
    'Osnova = 9.600 · 0,90 = 8.640 EUR; dohodnina = 8.640 · 0,25 = 2.160 EUR.'),
  Q('i9e5d4b14d0', 'Upokojenka ima letno pokojnino 18.000 EUR (brez drugih dohodkov). Splošna olajšava je 5.551,93 EUR; lestvica: do 9.721,43 EUR 16 %, nad tem 1.555,43 EUR + 26 %. Izračunana dohodnina se zniža za 13,5 % pokojnine. Koliko dohodnine plača?', [
    '2.264,36 EUR', '165,64 EUR', '2.430,00 EUR', '0 EUR'], 3,
    'Osnova 12.448,07 EUR, izračunana dohodnina 2.264,36 EUR; znižanje 0,135 · 18.000 = 2.430 EUR je večje, zato plača 0 EUR.'),
];

const racPlaca = [
  Q('i562f76522a', 'Mesečna bruto plača je 3.000 EUR, prispevki delodajalca skupaj 17,1 % (16,1 % + 1 % za dolgotrajno oskrbo). Kolikšen je mesečni strošek dela?', [
    '3.483,00 EUR', '3.693,00 EUR', '3.000,00 EUR', '3.513,00 EUR'], 3,
    'Strošek dela = 3.000 · 1,171 = 3.513 EUR.'),
  Q('if38d5dac5a', 'Mesečna bruto plača je 1.900 EUR, prispevki delojemalca skupaj 23,1 % (22,1 % + 1 %). Koliko znašajo prispevki delojemalca?', [
    '438,90 EUR', '419,90 EUR', '324,90 EUR', '760,00 EUR'], 0,
    '1.900 · 0,231 = 438,90 EUR. 419,90 EUR bi dobili brez prispevka za dolgotrajno oskrbo.'),
  Q('i0e018922b4', 'Bruto 1.900 EUR, prispevki delojemalca 23,1 %, OZP 39,36 EUR (zmanjša osnovo), mesečna splošna olajšava 462,66 EUR. Mesečna lestvica akontacije: 16 % do 810,12 EUR, nad tem 129,62 EUR + 26 %. Kolikšna je neto plača?', [
    '1.292,75 EUR', '1.253,39 EUR', '1.461,10 EUR', '1.307,79 EUR'], 1,
    'Osnova = 1.900 − 438,90 − 39,36 − 462,66 = 959,08 EUR; akontacija = 129,62 + 0,26 · 148,96 = 168,35 EUR; neto = 1.900 − 438,90 − 39,36 − 168,35 = 1.253,39 EUR.'),
  Q('ief5fd8ad91', 'Strošek dela zaposlenega je 3.513 EUR, njegova neto plača 2.050 EUR. Kolikšen je davčni primež?', [
    '58,35 %', '31,67 %', '41,65 %', '48,77 %'], 2,
    'Davčni primež = (3.513 − 2.050) / 3.513 = 41,65 % stroška dela.'),
  Q('i3e461f6132', 'Povprečna letna plača preteklega leta, preračunana na mesec, je 2.500 EUR. Najnižja osnova za prispevke zaposlenih je 60 % tega zneska. Kolikšna je najnižja mesečna osnova?', [
    '1.500 EUR', '1.250 EUR', '2.500 EUR', '1.000 EUR'], 0,
    '0,60 · 2.500 = 1.500 EUR; če je plača nižja, se prispevki obračunajo od 1.500 EUR.'),
  Q('i5e7c23669a', 'Naročnik izplača po podjemni pogodbi 1.200 EUR bruto. Posebni davek na določene prejemke je 25 % od bruto zneska. Koliko posebnega davka plača naročnik?', [
    '264 EUR', '180 EUR', '0 EUR', '300 EUR'], 3,
    '1.200 · 0,25 = 300 EUR; plača ga naročnik poleg prispevkov.'),
  Q('i6057bde6d8', 'Normiranec (polno zavarovan) ima 70.000 EUR prihodkov. Normirani odhodki: 80 % prihodkov do 60.000 EUR, nad tem 0 %. Stopnja dohodnine je 20 % do 72.000 EUR osnove. Koliko dohodnine plača?', [
    '2.800 EUR', '4.400 EUR', '14.000 EUR', '7.700 EUR'], 1,
    'Odhodki = 48.000 EUR, osnova = 22.000 EUR, dohodnina = 4.400 EUR. 2.800 EUR bi dobili, če bi napačno priznali 80 % vseh prihodkov.'),
  Q('ie01e01f3d2', 'Normiranec ima 140.000 EUR prihodkov. Normirani odhodki: 80 % prihodkov do 60.000 EUR, nad tem 0 %. Dohodnina: 20 % do 72.000 EUR osnove, 35 % nad tem. Koliko dohodnine plača?', [
    '18.400 EUR', '32.200 EUR', '21.400 EUR', '16.000 EUR'], 2,
    'Osnova = 140.000 − 48.000 = 92.000 EUR; 72.000 · 0,20 + 20.000 · 0,35 = 14.400 + 7.000 = 21.400 EUR.'),
  Q('i003f71a8f5', 'S. p. ima mesečni dobiček 4.000 EUR. Zavarovalna osnova je dobiček, zmanjšan za 25 %, najmanj 60 % in največ 3,5-kratnik povprečne plače 2.600 EUR. Stopnja prispevkov je 38,2 %. Koliko znašajo mesečni prispevki (brez OZP in dolgotrajne oskrbe)?', [
    '1.146,00 EUR', '1.528,00 EUR', '595,92 EUR', '3.476,20 EUR'], 0,
    'Osnova = 3.000 EUR (med 1.560 in 9.100 EUR); prispevki = 3.000 · 0,382 = 1.146 EUR.'),
  Q('ia9c755e3c8', 'Pokojninski sistem s sprotnim kritjem: nadomestitveno razmerje (pokojnina / plača) je 0,5, na enega upokojenca pride 1,6 zavarovanca. Kolikšna mora biti prispevna stopnja za uravnoteženo blagajno?', [
    '80,00 %', '50,00 %', '20,00 %', '31,25 %'], 3,
    'c = b · N_p / N_w = 0,5 / 1,6 = 31,25 % plač.'),
];

const racDdv = [
  Q('ia1a3114c22', 'Zavezanec v mesecu proda doma za 80.000 EUR blaga po 22 % in 20.000 EUR blaga po 9,5 % ter kupi za 50.000 EUR blaga po 22 % (zneski brez DDV). Kolikšna je obveznost DDV?', [
    '11.000 EUR', '8.500 EUR', '6.600 EUR', '19.500 EUR'], 1,
    'Izstopni DDV = 17.600 + 1.900 = 19.500 EUR; vstopni = 11.000 EUR; obveznost = 8.500 EUR.'),
  Q('i96269aaae5', 'Izvoznik v mesecu izvozi za 200.000 EUR (oproščeno s pravico do odbitka), doma proda za 30.000 EUR (22 %), nabavi pa za 120.000 EUR (22 %). Zneski so brez DDV. Kakšen je rezultat obračuna DDV?', [
    'Plačilo 6.600 EUR', 'Plačilo 0 EUR', 'Vračilo 19.800 EUR', 'Vračilo 26.400 EUR'], 2,
    'Izstopni 6.600 EUR, vstopni 26.400 EUR; presežek vstopnega DDV 19.800 EUR mu država vrne.'),
  Q('ie66c1f1a56', 'Zavezanec ima 131.000 EUR obdavčenega in 69.000 EUR oproščenega prometa brez pravice do odbitka ter 20.000 EUR vstopnega DDV. Odbitni delež se zaokroži navzgor na celo število odstotkov. Koliko vstopnega DDV sme odbiti?', [
    '13.100 EUR', '20.000 EUR', '6.800 EUR', '13.200 EUR'], 3,
    'Odbitni delež = 131.000 / 200.000 = 65,5 % → 66 %; odbitek = 0,66 · 20.000 = 13.200 EUR.'),
  Q('i518a15e21e', 'Maloprodajna cena knjige z DDV je 31,50 EUR, stopnja DDV za knjige je 5 %. Koliko DDV je vključenega v ceno?', [
    '1,50 EUR', '1,58 EUR', '5,68 EUR', '2,73 EUR'], 0,
    'DDV = 31,50 · 5 / 105 = 1,50 EUR. 1,58 EUR bi dobili, če bi 5 % napačno vzeli od cene z DDV.'),
  Q('i6f42633fe0', 'Slovenski zavezanec kupi od nemškega zavezanca blago za 40.000 EUR brez DDV in ga uporabi za obdavčeno dejavnost; slovenska stopnja je 22 %. Za koliko ta nakup spremeni njegovo obveznost DDV v obračunu?', [
    'Poveča jo za 8.800 EUR', 'Ne spremeni je', 'Zmanjša jo za 8.800 EUR', 'Poveča jo za 7.600 EUR'], 1,
    'Po obrnjeni obveznosti obračuna 8.800 EUR izstopnega in hkrati odbije 8.800 EUR vstopnega DDV; neto učinek je nič.'),
  Q('if4496cafb5', 'Podjetje uvozi stroj iz tretje države: carinska vrednost 10.000 EUR, carina 4 %. DDV ob uvozu je 22 % od vrednosti, povečane za carino. Koliko DDV plača ob uvozu?', [
    '2.200 EUR', '2.376 EUR', '988 EUR', '2.288 EUR'], 3,
    'Osnova = 10.000 + 400 = 10.400 EUR; DDV = 10.400 · 0,22 = 2.288 EUR.'),
  Q('i63d7ea03ef', 'Obrtnik prodaja samo končnim kupcem po tržni ceni, ki ostane 60.000 EUR (s kakršnimkoli DDV). Nabave stanejo 30.000 EUR + 22 % DDV. Kolikšen je njegov rezultat (prodaja brez DDV minus stroški), če je identificiran za DDV po 22 %?', [
    '19.180,33 EUR', '23.400,00 EUR', '16.800,00 EUR', '30.000,00 EUR'], 0,
    'Prihodek brez DDV = 60.000 / 1,22 = 49.180,33 EUR, stroški 30.000 EUR (DDV odbije) → 19.180,33 EUR. Kot mali zavezanec bi imel 60.000 − 36.600 = 23.400 EUR.'),
  Q('i1ec608e9ec', 'Trgovec z rabljenimi telefoni kupi telefon od fizične osebe za 150 EUR in ga proda za 210 EUR (cena z DDV). DDV obračuna od marže po 22 %. Koliko DDV plača?', [
    '13,20 EUR', '46,20 EUR', '10,82 EUR', '37,87 EUR'], 2,
    'Marža z DDV = 60 EUR; DDV = 60 · 22 / 122 = 10,82 EUR.'),
  Q('i63b2003f54', 'Slovenska spletna trgovina je letos v druge države EU končnim kupcem prodala za več kot 10.000 EUR. Kupcu na Madžarskem proda izdelek za 200 EUR brez DDV; madžarska stopnja je 27 %, slovenska 22 %. Koliko DDV zaračuna?', [
    '44 EUR', '54 EUR', '0 EUR', '49 EUR'], 1,
    'Nad skupnim pragom velja stopnja države kupca: 200 · 0,27 = 54 EUR (plačilo prek OSS).'),
  Q('ifad9538a1f', 'Zavezanec z DDV po plačani realizaciji je v obdobju izdal račune za 50.000 EUR (plačanih 30.000 EUR) in prejel račune za 20.000 EUR (vsi plačani), vse brez DDV in po 22 %. Kolikšna je obveznost za to obdobje?', [
    '6.600 EUR', '4.400 EUR', '2.200 EUR', '0 EUR'], 2,
    'Upošteva le plačane račune: 30.000 · 0,22 − 20.000 · 0,22 = 6.600 − 4.400 = 2.200 EUR. Po fakturirani realizaciji bi bila 6.600 EUR.'),
];

const racDdpo = [
  Q('i856a8d81f6', 'Prihodki v IPI so 600.000 EUR, odhodki 480.000 EUR, med njimi 3.000 EUR glob in 6.000 EUR reprezentance (priznana 50 %). Kolikšna je davčna osnova pred olajšavami?', [
    '120.000 EUR', '123.000 EUR', '129.000 EUR', '126.000 EUR'], 3,
    'Priznani odhodki = 480.000 − 3.000 − 3.000 = 474.000 EUR; osnova = 600.000 − 474.000 = 126.000 EUR.'),
  Q('ifd091cb614', 'Davčna osnova pred olajšavami je 126.000 EUR, podjetje je investiralo 60.000 EUR v opremo (olajšava 40 %), stopnja DDPO je 22 %. Koliko DDPO plača?', [
    '22.440 EUR', '27.720 EUR', '14.520 EUR', '19.380 EUR'], 0,
    'Olajšava = 24.000 EUR (pod mejo 63 %); osnova 102.000 EUR; DDPO = 102.000 · 0,22 = 22.440 EUR.'),
  Q('i9e5a79addf', 'Davčna osnova pred olajšavami je 240.000 EUR, olajšava za R in R (100 %) bi znašala 200.000 EUR. Olajšave lahko zmanjšajo osnovo največ za 63 %, stopnja je 22 %. Koliko DDPO plača?', [
    '8.800 EUR', '19.536 EUR', '52.800 EUR', '16.872 EUR'], 1,
    'Največ 0,63 · 240.000 = 151.200 EUR olajšav; osnova 88.800 EUR; DDPO = 19.536 EUR (EDS 8,14 %).'),
  Q('ie26cfe4acb', 'Davčna osnova tekočega leta je 300.000 EUR, prenesena izguba iz prejšnjih let 220.000 EUR. Izguba lahko zmanjša osnovo največ za 50 %, stopnja je 22 %. Koliko DDPO plača?', [
    '17.600 EUR', '66.000 EUR', '33.000 EUR', '24.420 EUR'], 2,
    'Pokrije se 0,5 · 300.000 = 150.000 EUR izgube (70.000 EUR se prenese naprej); osnova 150.000 EUR; DDPO = 33.000 EUR.'),
  Q('i1d5a688d4d', 'Družba ima vse leto posojilo povezane osebe 320.000 EUR po 5 % obrestih. Priznana obrestna mera za posle med povezanimi osebami je 3,1 %, tržnosti višje obrestne mere družba ne dokaže. Koliko obresti ni davčno priznanih?', [
    '16.000 EUR', '9.920 EUR', '0 EUR', '6.080 EUR'], 3,
    'Obračunano 16.000 EUR, priznano 320.000 · 0,031 = 9.920 EUR; nepriznanih 16.000 − 9.920 = 6.080 EUR.'),
  Q('i681bb637cd', 'Podjetje je plačalo 30.800 EUR DDPO, davčna osnova pred olajšavami je bila 200.000 EUR. Kolikšna je efektivna davčna stopnja?', [
    '15,40 %', '22,00 %', '13,86 %', '12,32 %'], 0,
    'EDS = 30.800 / 200.000 = 15,40 %.'),
  Q('ie230070d67', 'Matična družba je hčerinski družbi za vse leto posodila 500.000 EUR brez obresti. Za davčne namene se upošteva priznana obrestna mera 4 %. Za koliko se poveča davčna osnova matične družbe?', [
    '0 EUR', '20.000 EUR', '40.000 EUR', '500.000 EUR'], 1,
    'Posli s povezanimi osebami se upoštevajo po tržnih pogojih: 500.000 · 0,04 = 20.000 EUR obresti.'),
  Q('i6ad2059aad', 'Slovenska družba ima 250.000 EUR dobička, plača 22 % DDPO in ves ostanek izplača fizičnim osebam kot dividende, od katerih se odtegne 25 % dohodnine. Koliko neto dividend prejmejo delničarji?', [
    '187.500 EUR', '132.500 EUR', '146.250 EUR', '151.875 EUR'], 2,
    'Dividende = 195.000 EUR; dohodnina 48.750 EUR; neto 146.250 EUR. Skupna obremenitev je 41,5 %, ne 47 %.'),
  Q('i8a7248531f', 'Družba ima 50.000 EUR dobička, stopnja DDPO je 20 %, izplača 40.000 EUR dividend. Velja polna imputacija; MDS delničarja je 40 %. Koliko neto dividend prejme delničar?', [
    '24.000 EUR', '34.000 EUR', '26.000 EUR', '30.000 EUR'], 3,
    'Obrutena dividenda 50.000 EUR, dohodnina 20.000 − 10.000 = 10.000 EUR, neto 30.000 EUR. V klasičnem sistemu bi bilo 24.000 EUR.'),
  Q('i0a553dc655', 'Slovenska družba izplača 80.000 EUR dividend tuji pravni osebi iz države, s katero ni sporazuma in ki ni v EU. Odtegljaj je 15 %. Koliko davka odtegne?', [
    '12.000 EUR', '17.600 EUR', '20.000 EUR', '15.200 EUR'], 0,
    '80.000 · 0,15 = 12.000 EUR.'),
];

const racPremozenje = [
  Q('i0e394b6609', 'Fizična oseba proda rabljeno hišo za 340.000 EUR. Promet ni obdavčen z DDV, stopnja davka na promet nepremičnin je 2 %. Koliko znaša ta davek?', [
    '74.800 EUR', '6.800 EUR', '32.300 EUR', '3.400 EUR'], 1,
    '340.000 · 0,02 = 6.800 EUR.'),
  Q('i829d28b26e', 'Lastnik proda počitniško stanovanje, ki ga je imel 12 let, kupil ga je za 90.000 EUR, prodal za 175.000 EUR (stroške zanemarimo). Stopnje: 25 % do 5 let, 20 % po 5, 15 % po 10 letih, 0 % po 15 letih. Kolikšna je dohodnina od dobička?', [
    '21.250 EUR', '17.000 EUR', '0 EUR', '12.750 EUR'], 3,
    'Dobiček 85.000 EUR · 15 % = 12.750 EUR.'),
  Q('i17c690eafe', 'Prodajalec je stanovanje kupil pred 6 leti, v njem imel stalno prebivališče in v njem živel zadnja 4 leta; dobiček je 40.000 EUR. Stopnja za imetništvo od 5 do 10 let je 20 %. Koliko dohodnine od dobička plača?', [
    '0 EUR', '8.000 EUR', '10.000 EUR', '6.000 EUR'], 0,
    'Prodaja stanovanja, v katerem je prodajalec bival vsaj zadnja tri leta, je oproščena dohodnine; plača le davek na promet nepremičnin.'),
  Q('i2faa93af9b', 'Nečakinja podeduje 60.000 EUR. Za njen dedni red velja stopničasta lestvica: 5 % do 10.000 EUR, 8 % nad 10.000 do 30.000 EUR, 11 % nad 30.000 do 100.000 EUR. Koliko davka plača?', [
    '6.600 EUR', '3.000 EUR', '5.400 EUR', '4.800 EUR'], 2,
    '10.000 · 0,05 + 20.000 · 0,08 + 30.000 · 0,11 = 500 + 1.600 + 3.300 = 5.400 EUR.'),
  Q('i29a2e71cdb', 'Davek za novo plovilo bi znašal 1.200 EUR. Za vsako dopolnjeno leto starosti se zniža za 5 %, a ne pod 50 % davka za novo plovilo. Koliko davka plača lastnik 13 let starega plovila?', [
    '420 EUR', '780 EUR', '1.200 EUR', '600 EUR'], 3,
    'Brez meje bi bilo 1.200 · (1 − 0,65) = 420 EUR, kar je pod 50 %, zato plača 600 EUR.'),
  Q('i1de4515803', 'Gospodinjstvo sestavljajo trije člani, starejši od 14 let, in en otrok, mlajši od 14 let; razpoložljivi dohodek je 42.000 EUR. Po spremenjeni OECD lestvici (1 / 0,5 / 0,3) je ekvivalentni dohodek:', [
    '10.500,00 EUR', '18.260,87 EUR', '14.482,76 EUR', '15.000,00 EUR'], 1,
    'Ekvivalentni člani = 1 + 0,5 + 0,5 + 0,3 = 2,3; 42.000 / 2,3 = 18.260,87 EUR. Prvotna lestvica (1 / 0,7 / 0,5) bi dala 14.482,76 EUR.'),
  Q('ie065f40708', 'Mediana ekvivalentnega razpoložljivega dohodka v državi je 21.400 EUR. Kolikšen je prag tveganja revščine po metodologiji EU?', [
    '10.700 EUR', '21.400 EUR', '12.840 EUR', '17.120 EUR'], 2,
    'Prag = 60 % mediane = 0,6 · 21.400 = 12.840 EUR.'),
  Q('ifb1a72787e', 'Najrevnejša petina oseb ima 8 % vsega ekvivalentnega dohodka, najbogatejša 38,4 %. Kolikšno je razmerje kvintilnih razredov S80/S20?', [
    '4,8', '0,21', '30,4', '3,8'], 0,
    'S80/S20 = 38,4 / 8 = 4,8.'),
  Q('i60a23fb707', 'Javnofinančni prihodki so 24,1 mrd EUR, odhodki 25,0 mrd EUR, od tega 0,9 mrd EUR obresti od dolga. Kolikšen je primarni saldo?', [
    '−0,9 mrd EUR', '−1,8 mrd EUR', '+0,9 mrd EUR', '0,0 mrd EUR'], 3,
    'Konvencionalni saldo = −0,9 mrd EUR; primarni = −0,9 + 0,9 = 0 (brez obresti je proračun uravnotežen).'),
  Q('if8cdce6ec9', 'Javnofinančni prihodki so 18,2 mrd EUR, odhodki 19,6 mrd EUR, BDP 56 mrd EUR. Kolikšen je konvencionalni saldo v odstotkih BDP?', [
    '−1,4 %', '−2,5 %', '−7,1 %', '−3,0 %'], 1,
    'Saldo = −1,4 mrd EUR; −1,4 / 56 = −2,5 % BDP, kar je pod referenčno vrednostjo 3 %.'),
];

/* ================================================ KARTICE ================================================ */
const kartice = [
  ['Funkcije javnih financ', 'Alokacijska, prerazdelitvena, stabilizacijska, regulativna.'],
  ['Tržne nepopolnosti', 'Javne dobrine, eksternalije, nepopolna konkurenca, nepopolne informacije, negotovost.'],
  ['Čista javna dobrina', 'Izključitev ni mogoča in ni zaželena; netekmovalna potrošnja, MC = 0 (obramba).'],
  ['Meritorna dobrina', 'Izključitev je mogoča, a ni zaželena zaradi pozitivnih eksternalij (šolstvo, zdravstvo).'],
  ['Horizontalna in vertikalna izenačenost', 'Enaki plačajo enako; različni plačajo različno.'],
  ['Načelo ekonomske sposobnosti', 'Davek po plačilni sposobnosti: dohodek, premoženje, potrošnja.'],
  ['PDS, MDS, EDS', 'PDS = davek / osnova; MDS = Δdavek / Δosnova; EDS = plačani davek / osnova pred olajšavami.'],
  ['Stopničasta progresija', 'Vsak del osnove po stopnji svojega razreda (dohodninska lestvica).'],
  ['Indirektna progresija', 'Neobdavčen prag + ena stopnja nad njim; PDS raste, MDS je konstantna.'],
  ['Prikrita regresija', 'Osnova obdavčena le do zgornje meje (socialna kapica); PDS pada.'],
  ['Odbitek od osnove proti znižanju davka', 'Odbitek prihrani olajšava · MDS (regresiven); znižanje davka (tax credit) da vsem enak znesek.'],
  ['Davčni izdatek', 'Izpad prihodkov proračuna zaradi olajšav in oprostitev.'],
  ['Zakonska in ekonomska incidenca', 'Kdo mora plačati po zakonu proti kdo dejansko nosi breme; breme nosi manj elastična stran.'],
  ['Mrtva izguba', '½ · T · ΔQ; posledica substitucijskega učinka.'],
  ['Ramseyjevo pravilo', 'Bolj obdavči dobrine z nizko cenovno elastičnostjo povpraševanja.'],
  ['Lafferjeva krivulja', 'Prihodki so pri 0 % in 100 % nič; vrh pri vmesni stopnji.'],
  ['Načela davčnega postopka', 'Zakonitost, materialna resnica, sorazmernost, gotovost in pomoč, tajnost, pravočasno izpolnjevanje, dolžnost dajanja podatkov.'],
  ['Rezident in nerezident', 'Rezident: svetovni dohodek; nerezident: dohodek z virom v državi.'],
  ['Dualna dohodnina', 'Aktivni dohodki po progresivni lestvici, pasivni (kapital, najem) cedularno po 25 %.'],
  ['Lestvica dohodnine 2026', '16 % do 9.721,43; 26 % do 28.592,44; 33 % do 57.184,88; 39 % do 82.346,23; 50 % nad tem (EUR, letno).'],
  ['Splošna olajšava 2026', '5.551,93 EUR; dodatna do skupnega dohodka 17.766,18 EUR: 20.832,39 − 1,17259 · skupni dohodek.'],
  ['Dobiček iz kapitala (2026)', '25 % do 5 let, 20 % po 5, 15 % po 10, 0 % po 15 letih imetništva.'],
  ['Najemnine (2026)', '25 %, osnova zmanjšana za 10 % normiranih ali dejanske stroške.'],
  ['Prispevki zaposlenega (2026)', 'Delojemalec 22,1 % + 1 % dolg. oskrba + OZP 39,36 EUR; delodajalec 16,1 % + 1 %.'],
  ['Davčni primež', '(prispevki + dohodnina) / strošek dela.'],
  ['Normiranec 2026 (ZPZR)', '80 % normiranih odhodkov do 60.000 EUR prihodkov; 20 % do 72.000 EUR osnove, 35 % nad tem (preveri veljavno vrednost).'],
  ['Pokojninski stebri', '1. obvezni PAYG (ZPIZ), 2. poklicne sheme s kapitalskim kritjem, 3. individualno varčevanje.'],
  ['Pogoj vzdržnosti PAYG', 'c = b · N_p / N_w.'],
  ['Aaron-Samuelson', 'Donos PAYG = n + g, kapitalsko kritje = r; PAYG ugodnejši, če n + g > r.'],
  ['Indirektna odštevalna metoda DDV', 'T = t·P − t·N = izstopni − vstopni DDV.'],
  ['Stopnje DDV 2026', '22 % splošna, 9,5 % znižana, 5 % knjige in periodika.'],
  ['Prava in neprava oprostitev', 'Prava: 0 % z odbitkom (izvoz). Neprava: brez DDV in brez odbitka (zdravstvo, finance, mali zavezanec).'],
  ['Mali davčni zavezanec', 'Promet pod 60.000 EUR v 12 mesecih (od 2025); ne obračunava DDV, ne odbija.'],
  ['Odbitni delež', 'Obdavčen promet / ves promet, zaokroženo navzgor na cel odstotek.'],
  ['Obrnjena davčna obveznost', 'DDV obračuna prejemnik in ga hkrati odbije (pridobitve v EU, gradbeništvo, odpadki).'],
  ['Trošarina in DDV', 'MPC = (cena + trošarina) · (1 + t_DDV).'],
  ['Načelo namembne države', 'Obdavčitev po stopnji države uvoznice; izenači neto cene, izvoz po 0 %.'],
  ['DDPO 2026', '19 % splošna, za 2024-2028 22 %; odtegljaj 15 %.'],
  ['Olajšave DDPO', 'R in R 100 %, investicije 40 %, digitalni in zeleni prehod 40 %; z izgubami skupaj največ 63 % osnove.'],
  ['Pokrivanje izgube (DDPO)', 'Izgube od 2025: pet let, največ 50 % davčne osnove leta; z olajšavami skupaj največ 63 %.'],
  ['Obresti med povezanimi osebami (DDPO)', 'Priznane največ po priznani obrestni meri; tanka kapitalizacija odpravljena od 1. 1. 2025.'],
  ['Sistemi dvojne obdavčitve dividend', 'Klasični, imputacija (polna, delna), eksplicitna cedularnost (SLO), implicitna cedularnost.'],
  ['Globalni minimalni davek', '15 % efektivno za skupine s prihodki vsaj 750 mio EUR (2. steber OECD).'],
  ['Davek na promet nepremičnin', '2 % od prodajne vrednosti, praviloma plača prodajalec, pripada občini.'],
  ['Davek na dediščine in darila', '1. red oproščen; 2. red 5-14 %; 3. red 8-17 %; ostali 12-39 %.'],
  ['Spremenjena OECD lestvica', '1 prvi odrasli, 0,5 drugi člani od 14 let, 0,3 otroci do 14 let.'],
  ['Prag tveganja revščine', '60 % mediane ekvivalentnega razpoložljivega dohodka.'],
  ['Primarni saldo', 'Konvencionalni saldo brez obresti od javnega dolga.'],
  ['Ricardova ekvivalenca', 'Primanjkljaj zaradi nižjih davkov poveča zasebno varčevanje za enak znesek; ni realnih učinkov.'],
];

const D = (id, name, tema, vrstniRed, calc, questions) => ({ id, name, tema, vrstniRed, calc, questions });

module.exports = {
  decks: [
    D('davki-javne-finance', 'Javne finance in vloga države', 'Javne finance in vloga države', 1, false, javneFinance),
    D('davki-davcni-sistem', 'Davčni sistem: načela in osnovni pojmi', 'Davčni sistem: načela in osnovni pojmi', 2, false, davcniSistem),
    D('davki-incidenca', 'Davčna incidenca in učinkovitost obdavčenja', 'Davčna incidenca in učinkovitost obdavčenja', 3, false, incidenca),
    D('davki-davcni-postopek', 'Davčni postopek in dvojna obdavčitev', 'Davčni postopek', 4, false, postopek),
    D('davki-dohodnina', 'Dohodnina', 'Dohodnina', 5, false, dohodnina),
    D('davki-prispevki', 'Prispevki, obdavčitev dela in socialna varnost', 'Prispevki za socialno varnost in obdavčitev dela', 6, false, prispevki),
    D('davki-ddv', 'DDV in trošarine', 'DDV in trošarine', 8, false, ddv),
    D('davki-ddpo', 'Davek od dohodkov pravnih oseb in mednarodno obdavčenje', 'Davek od dohodkov pravnih oseb (DDPO)', 10, false, ddpo),
    D('davki-premozenje', 'Davki na premoženje', 'Davki na premoženje', 12, false, premozenje),
    D('davki-prerazdelitev', 'Prerazdelitev dohodka in javnofinančni saldo', 'Prerazdelitev dohodka, neenakost in revščina', 13, false, prerazdelitev),
    D('davki-rac-davcni-pojmi', 'Računske: davčne stopnje, incidenca in trošarine', 'Davčni sistem: načela in osnovni pojmi', 2, true, racPojmi),
    D('davki-rac-dohodnina', 'Računske: dohodnina', 'Dohodnina', 5, true, racDohodnina),
    D('davki-rac-placa', 'Računske: plača, prispevki in s. p.', 'Prispevki za socialno varnost in obdavčitev dela', 6, true, racPlaca),
    D('davki-rac-ddv', 'Računske: DDV', 'DDV in trošarine', 8, true, racDdv),
    D('davki-rac-ddpo', 'Računske: DDPO', 'Davek od dohodkov pravnih oseb (DDPO)', 10, true, racDdpo),
    D('davki-rac-premozenje-saldo', 'Računske: premoženje, neenakost in saldo', 'Davki na premoženje', 12, true, racPremozenje),
  ],
  cards: [
    { id: 'davki-c-1', name: 'Davki in poslovanje podjetij - pojmi in stopnje 2026', cards: kartice },
  ],
};
