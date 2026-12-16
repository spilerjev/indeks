/* Temelji trženja - vir: School/.../Temelji trzenja/ZAPISKI.md (predavanja 1-3, uvodna vaja, vzorčni kvizi)
   + EF Zapiski: Zbirka izpitnih vprašanj (P/N trditve z rešitvami). Ocenjevanje: izpit + kvizi na vajah, ni kolokvijev. */
const { withId } = require('../ids-lib');   // stalni id vprašanja (CLAUDE.md): ne spreminjaj in ne briši
const Q = (q, options, correct, explanation) => ({ q, options, correct, explanation });
const PN = (q, drzi, explanation) => ({ q, options: ['Drži', 'Ne drži'], correct: drzi ? 0 : 1, explanation });

const usmeritve = [
  withId('q171oq34', Q('Katere ključne besede vsebuje opredelitev trženja?', ['Oglaševanje, prodaja, dobiček', 'Prostovoljna menjava, obojestransko zadovoljstvo, ciljno trženje, trženjski splet, dolgoročna dobičkonosnost', 'Proizvodnja, distribucija, cena', 'Agresivna prodaja in komuniciranje'], 1,
    'Trženje ni le oglaševanje ali prodaja - je filozofija, ki prežema celo podjetje.')),
  withId('q1up0aae', { q: "Kaj je pravilno? 1) proizvodna usmeritev je smiselna, ko povpraševanje presega ponudbo; 2) izdelčna usmeritev vidi ključ do uspeha v nenehnem izboljševanju izdelka; 3) trženjska usmeritev: podjetje najprej izdela izdelek, nato išče kupce; 4) družbeno odgovorna usmeritev se odpove dobičku v korist družbe",
      options: ["1 in 2","1, 2 in 4","2 in 3","1, 3 in 4"],
      correct: 0,
      explanation: "3 je napačna: trženjska usmeritev začne pri potrebah ciljnih porabnikov, »izdelaj, nato prodaj« je stari pristop. 4 je napačna: družbeno odgovorna usmeritev uravnoteži dobiček podjetja, želje porabnikov in interese družbe, dobičku se ne odpove." }),
  withId('q1z0x98l', Q('Katera usmeritev lahko vodi v trženjsko kratkovidnost?', ['Proizvodna', 'Izdelčna', 'Trženjska', 'Usmeritev v porabnika'], 1,
    'Izdelčna: podjetje izpopolnjuje izdelek, a ga mnenje porabnikov ne zanima.')),
  withId('qcau3in', Q('Usmeritev "porabniki ne bodo kupili, če jih pustimo na miru" je:', ['Proizvodna', 'Izdelčna', 'Prodajna', 'Trženjska'], 2,
    'Prodajna: agresivna prodaja, intenzivno komuniciranje, "prodati, kar imamo". Tipično pri neiskanih izdelkih (življenjska zavarovanja).')),
  withId('q1494nfc', Q('Proizvodna usmeritev je značilna za razmere, ko:', ['Ponudba presega povpraševanje', 'Povpraševanje presega ponudbo', 'Je konkurenca velika', 'Porabniki želijo izdelke po meri'], 1,
    'Podjetje rešuje notranje probleme (stroški, rentabilnost) in se ne ukvarja s prodajo in oglaševanjem.')),
  withId('qctu1i1', Q('Kaj loči družbeno odgovorno trženjsko usmeritev od trženjske?', ['Nižje cene', 'Upošteva še dolgoročno blaginjo posameznika IN celotne družbe', 'Ne upošteva dobička', 'Prodaja samo bio izdelke'], 1,
    'Primer: The Body Shop (dobiček + družbena in okoljska odgovornost).')),
  withId('q18qwg57', Q('Usmeritev v porabnika pomeni:', ['Množično trženje', 'Izdelke po meri posameznika, trženje "eden za enega"', 'Agresivno prodajo', 'Nizke cene'], 1,
    'Sistematično spremljanje posameznih porabnikov. Podjetje lahko hkrati zasleduje več usmeritev.')),
  withId('q1f482b9', Q('Kateri so trije koraki ciljnega trženja (STP)?', ['Segmentacija → ciljanje → pozicioniranje', 'Ciljanje → segmentacija → pozicioniranje', 'Pozicioniranje → ciljanje → segmentacija', 'Analiza → strategija → nadzor'], 0,
    'Segmentacija (prepoznaj skupine), ciljanje (izberi segmente), pozicioniranje (jasno, razločevalno mesto v mislih ciljne skupine).')),
  withId('q2cdmpd', Q('Kateri element je del STORITVENEGA trženjskega spleta (7P), ne pa klasičnih 4P?', ['Cena', 'Tržne poti', 'Fizični dokazi', 'Trženjsko komuniciranje'], 2,
    '4P + ljudje, procesi, fizični dokazi = 7P.')),
  withId('qzhn5gu', { q: "Hotelska veriga vsakemu novemu receptorju pred začetkom dela zagotovi dvotedensko usposabljanje za delo z gosti. Kateri element storitvenega spleta s tem krepi?",
      options: ["Procesi","Ljudje","Fizični dokazi","Tržne poti"],
      correct: 1,
      explanation: "Ljudje (zaposleni v stiku s strankami) so eden od treh dodatnih P-jev storitvenega spleta; izbira in usposabljanje osebja vplivata na kakovost storitve." }),
  withId('q1jimlub', Q('Kaj so trženjske entitete?', ['Samo izdelki', 'Izdelki, storitve, doživetja, dogodki, organizacije, destinacije, osebe, ideje', 'Samo blagovne znamke', 'Samo B2B izdelki'], 1,
    'Trženje ni le za izdelke; entitete se nadgradijo v blagovne znamke.')),
  withId('qhkf6rt', Q('Kateri paradigmi trženja (Rajamannar, 2021) je zadnja?', ['Čustveno trženje', 'Digitalno in družabno trženje', 'Kvantno trženje (napredna tehnologija, neskončni podatki, UI)', 'Trženje izdelkov'], 2,
    'Izdelki → čustveno → podatkovno → digitalno in družabno → kvantno.')),
];

const vrednost = [
  withId('q1oqp32l', { q: "Dve trgovini prodajata isti izdelek po isti ceni, v drugi pa kupec za nakup porabi pol ure manj. Ob enakih koristih je zaznana vrednost v drugi trgovini večja.",
      options: ["Drži","Ne drži"],
      correct: 0,
      explanation: "Zaznana vrednost je razlika med celotno vrednostjo v očeh porabnika in celotnimi stroški. Med stroške štejejo tudi nedenarni (čas, trud, psihični stroški), zato manj porabljenega časa pomeni večjo zaznano vrednost." }),
  withId('q1f9dnzc', Q('Na zadovoljstvo porabnika vplivajo:', ['Samo cena', 'Pričakovanja, kakovost izkušnje, preference', 'Samo oglaševanje', 'Število konkurentov'], 1,
    'Model Anderson in Fornell (1994): kakovost in pričakovanja → zadovoljstvo → ponovni nakup.')),
  withId('q1dwlu2h', Q('Priporočila drugih in mediji so pri oblikovanju pričakovanj:', ['Nadzorovani signali', 'Nenadzorovani signali', 'Ne vplivajo', 'Del trženjskega spleta'], 1,
    'Nadzorovana pričakovanja oblikuje podjetje (oglasi, cena), nenadzorovana pa drugi (priporočila, mediji).')),
  withId('q1tw1jvy', Q('Kako se imenujejo nezadovoljni, a zvesti porabniki, ki ne morejo oditi (monopol, stroški zamenjave)?', ['Apostoli', 'Podkupljivci', 'Talci', 'Teroristi'], 2,
    'Apostoli = zadovoljni + zvesti; podkupljivci = zadovoljni + nezvesti; talci = nezadovoljni + zvesti (ni izbire); teroristi = nezadovoljni + nezvesti, širijo slabe novice.')),
  withId('q7m9rol', Q('Kako se imenujejo zadovoljni, a nezvesti porabniki?', ['Apostoli', 'Podkupljivci', 'Talci', 'Teroristi'], 1,
    'Gredo za najboljšo ponudbo.')),
  withId('qd3l7i4', Q('Odgovori na vprašanje o priporočilu (0-10): 50 % promotorjev, 30 % pasivnih, 20 % obrekovalcev. NPS = ?', ['30', '50', '80', '−20'], 0,
    'NPS = % promotorjev (9-10) − % obrekovalcev (0-6) = 50 − 20 = 30. Pasivnih (7-8) ne štejemo.')),
  withId('q14nv9yj', Q('Kateri razpon ima NPS?', ['0 do 10', '0 do 100', '−100 do +100', '−10 do +10'], 2,
    'Če so vsi obrekovalci −100, če so vsi promotorji +100.')),
  withId('qv2imer', Q('Kaj je vrednost življenjske dobe porabnika (CLV)?', ['Vsota vseh nakupov v enem letu', 'Sedanja vrednost vseh pričakovanih dobičkov iz porabnikovih nakupov skozi vse življenje', 'Število let zvestobe', 'Povprečna košarica'], 1,
    'CLV je osnova za premoženje v porabnikih (CRM).')),
  withId('q1rjo7a9', Q('Kaj je CRM po trženjski teoriji?', ['Programska oprema', 'Poslovna filozofija dolgoročnega kakovostnega odnosa s porabniki in dvosmernega dialoga', 'Prodajna tehnika', 'Oddelek za pritožbe'], 1,
    'Ni le tehnologija; cilj je povečevati premoženje v porabnikih → dolgoročna dobičkonosnost.')),
  withId('q1tggas1', Q('Kaj NI metoda merjenja zadovoljstva?', ['Sistem pritožb in predlogov', 'Navidezno nakupovanje (mystery shopping)', 'Analiza izgubljenih porabnikov', 'Segmentacija trga'], 3,
    'Segmentacija je korak ciljnega trženja.')),
  withId('q1oln2oi', PN('Zadovoljstvo in zvestoba sta tesno povezana in sorazmerna.', false,
    'Povezana sta, a NE sorazmerno. Preučevati je treba vedenjsko (ponovni nakupi) in stališčno zvestobo (naklonjenost).')),
];

const strategija = [
  withId('q5vzx4v', Q('Sodobni strateški trženjski proces je:', ['Izdelati → prodati', 'Iskati ciljni trg → razviti izdelek → sporočiti vrednost', 'Oglaševati → prodati', 'Proizvesti → znižati ceno'], 1,
    '"Izdelati → prodati" je tradicionalno posredovanje vrednosti, ki v 21. stoletju večinoma ni več ustrezno.')),
  withId('q1c6o1u0', Q('Kateri je PRVI element strateškega trženjskega načrta?', ['Strateške analize', 'Poslanstvo', 'Trženjski cilji', 'Finančne projekcije'], 1,
    'Poslanstvo → strateške analize → trženjski cilji → strategije (STP + splet) → programi → finančne projekcije → spremljanje in nadzor.')),
  withId('qjp71kj', Q('Katerih treh izzivov trženja v 21. stoletju ne izpustimo?', ['Inflacija, vojna, energija', 'Vpliv IKT, internacionalizacija in globalizacija, trajnostno trženje', 'Cene, poti, komuniciranje', 'Segmentacija, ciljanje, pozicioniranje'], 1,
    'IKT vpliva na vse elemente (STP in vseh 7P).')),
  withId('q11dt4qq', Q('Kakšna je razlika med SEO in SEM?', ['Ni razlike', 'SEO je neplačana optimizacija za boljšo uvrstitev, SEM plačano trženje v iskalnikih', 'SEO je plačan, SEM brezplačen', 'SEM je del SEO'], 1,
    'Vrste SEO: on-site, off-site (povratne povezave), tehnični, lokalni.')),
  withId('q61rxwi', Q('Oglas je bil prikazan 100-krat in kliknjen 5-krat. CTR = ?', ['5 %', '20 %', '0,5 %', '95 %'], 0,
    'CTR = kliki ÷ prikazi = 5/100 = 5 %.')),
  withId('q1mvsnuo', Q('Kateri so štirje vidiki (dimenzije) internacionalizacije?', ['Kam, kako, kaj, kdaj', 'Kdo, kje, zakaj, koliko', 'Izvoz, uvoz, licenca, franšiza', 'Cena, izdelek, pot, komuniciranje'], 0,
    'Kam = ciljni trgi; kako = način vstopa; kaj = trženjski splet; kdaj = čas (postopno ali born global).')),
  withId('qfcgsm1', { q: "Tuja trgovska veriga pohištvo odkupi kar v tovarni slovenskega proizvajalca in ga sama odpelje v svojo državo. Kateri način vstopa na tuji trg uporablja proizvajalec?",
      options: ["Neposredni izvoz","Posredni izvoz","Pogodbeni","Investicijski"],
      correct: 1,
      explanation: "Posredni izvoz: podjetje proda tujemu kupcu ali posredniku doma in samo na tujem trgu ne nastopa. Neposredni izvoz = podjetje samo ali prek uvoznika v tujini; licenca in franšiza = pogodbeni način; lasten obrat ali skupno vlaganje = investicijski način." }),
  withId('qfgtgwh', Q('Licenciranje in franšizing sta:', ['Izvozna načina', 'Pogodbena načina vstopa', 'Investicijska načina', 'Glokalno trženje'], 1,
    'Investicijski = lasten obrat ali skupno vlaganje v tujini.')),
  withId('q1szzlzg', Q('Kaj pomeni glokalno trženje?', ['Popolnoma standardiziran splet', '"Think global, act local" - vmes med standardiziranim in prilagojenim spletom', 'Samo lokalno trženje', 'Trženje brez znamke'], 1,
    'Dimenzija KAJ: koliko 7P prilagoditi tujemu trgu.')),
  withId('qu7u8qm', Q('Podjetja, ki se internacionalizirajo že ob ustanovitvi, so:', ['Globalno rojena (born global)', 'Multinacionalke', 'Izvozniki', 'Nišna podjetja'], 0,
    'Dimenzija KDAJ: postopna internacionalizacija ali že ob ustanovitvi.')),
  withId('qxbyuov', { q: "Odločitev, ali bo podjetje na tujem trgu prisotno z lastno tovarno ali prek uvoznika, sodi v dimenzijo KAKO.",
      options: ["Drži","Ne drži"],
      correct: 0,
      explanation: "Štiri dimenzije internacionalizacije: KAM (izbira trgov), KAKO (način vstopa: izvoz, pogodbeni, investicijski), KAJ (koliko trženjski splet prilagodimo) in KDAJ (postopno ali že ob ustanovitvi)." }),
  withId('q5anx3e', { q: "Pri trajnostnem trženju šteje le okoljska razsežnost; gospodarski uspeh podjetja pri tem ni pomemben.",
      options: ["Drži","Ne drži"],
      correct: 1,
      explanation: "Trajnostni razvoj ima tri stebre: ekonomskega, okoljskega in družbenega; noben ne sme prevladati na račun drugih. Podjetje, ki ni uspešno, ne more dolgoročno skrbeti za okolje in skupnost. Primer: I feel Slovenia." }),
  withId('qjkk81d', { q: "Pretočne storitve, kot je glasba na zahtevo, kažejo, da IKT lahko spremeni tudi sam izdelek in tržno pot, ne le oglaševanje.",
      options: ["Drži","Ne drži"],
      correct: 0,
      explanation: "Digitalizacija poseže v več elementov spleta hkrati: izdelek (pretok namesto plošče), cena (mesečna naročnina), tržna pot (prenos prek spleta) in komuniciranje (priporočila v aplikaciji)." }),
  withId('q1qi6j7g', { q: "Strateški trženjski načrt podjetje pripravi enkrat, ob ustanovitvi, in ga nato ne spreminja.",
      options: ["Drži","Ne drži"],
      correct: 1,
      explanation: "Zadnji korak strateškega trženjskega načrta je spremljanje in nadzor; načrt sproti dopolnjujemo glede na rezultate in spremembe v okolju. Pripravimo ga lahko za podjetje, strateško poslovno enoto ali izdelek." }),
];

const okolje = [
  withId('q1id4iu3', Q('Kaj je trend?', ['Enkraten dogodek', 'Smer ali zaporedje dogodkov z določeno vztrajnostjo', 'Viralni izziv na TikToku', 'Muha enodnevnica (fad)'], 1,
    'Rast spletnega nakupovanja je trend, viralni izziv ni.')),
  withId('q15gel7m', Q('Kateri zapis je PRAVILNO izražen trend (pogosta izpitna tema)?', ['Starejši prebivalci', 'Zdravje', 'Staranje prebivalstva', 'Spletno nakupovanje'], 2,
    'Trend vedno izrazi kot SMER spremembe: naraščanje, upadanje, povečevanje, prehod od ... k ... "Starejši prebivalci" je tema, ne trend.')),
  withId('qt024t', Q('Katera skupina spada v MIKRO okolje?', ['Tehnološki dejavniki', 'Konkurenti', 'Demografski dejavniki', 'Regulativa'], 1,
    'Mikro (lahko vplivamo): podjetje, porabniki, konkurenti, dobavitelji, posredniki, javnosti. Makro: ekonomski, demografski, sociokulturni, regulativni, tehnološki, naravni.')),
  withId('q1yromm1', Q('Na katero okolje podjetje NE more vplivati, ampak ga mora spremljati in se mu prilagajati?', ['Mikro', 'Makro', 'Notranje', 'Konkurenčno'], 1,
    'Makro sile pritiskajo na vse akterje mikro okolja hkrati. Primer: turški animator se uči kitajščine.')),
  withId('q9k0pwf', PN('Na svoje dobavitelje, posrednike in kupce (mikrookolje) podjetje ne more vplivati.', false, 'Na mikrookolje podjetje lahko vpliva, na makrookolje (demografsko, ekonomsko, politično ...) praviloma ne.')),
  withId('qrwako3', Q('Kateri makro dejavnik je po vplivu najbolj "uničujoč"?', ['Demografski', 'Tehnološki', 'Naravni', 'Sociokulturni'], 1,
    'Lahko čez noč ustvari ali uniči cele trge (Kodak, Nokia, videoteke) - kreativna destrukcija.')),
  withId('q1heww7s', Q('Katere spremembe so počasne in dobro predvidljive, zato podjetij ne bi smele presenetiti?', ['Tehnološke', 'Demografske', 'Regulativne', 'Ekonomske'], 1,
    'Število, starostna, izobrazbena sestava, gospodinjstva (več enočlanskih → manjša pakiranja).')),
  withId('qipzhmx', Q('Engelov zakon pravi, da z rastjo dohodka:', ['Delež za hrano raste', 'Delež za hrano pada, za storitve in prosti čas raste', 'Vse kategorije rastejo enako', 'Varčevanje pada'], 1,
    'Ekonomski dejavnik - vzorci potrošnje.')),
  withId('q18unsu2', Q('Kateri sta dva pristopa za iskanje PRAVIH konkurentov?', ['Po panogi in po velikosti', 'Glede na izbiro porabnikov in strateške skupine', 'Po ceni in kakovosti', 'SWOT in PESTEL'], 1,
    'Izbira porabnika: med čim se dejansko odloča (Nikon vs. pametni telefon). Strateške skupine: podobne strategije (Lidl/Hofer vs. Mercator/Spar).')),
  withId('q112nzup', Q('Liquid Death (voda v pločevinki) dejansko tekmuje z:', ['Evian in Radenska', 'Pivom in energijskimi pijačami', 'Sokovi', 'Kavo'], 1,
    'Konkurenta določi porabnik: ljudje na koncertih in v barih, ki ne pijejo alkohola, a želijo izgledati "kul".')),
  withId('q11hhimw', Q('Kaj pokaže primer Gillette vs. Dollar Shave Club?', ['Boljši izdelek vedno zmaga', 'Nevarnost je pogosto nov vstopnik z drugačnim POSLOVNIM MODELOM (naročnina)', 'Oglaševanje ne deluje', 'Velika podjetja so nepremagljiva'], 1,
    'DSC je z naročniškim modelom odžrl tržni delež; Unilever ga je kupil za ~1 mrd USD.')),
  withId('q1ainh3y', Q('Konkurenčne prednosti podjetja v SWOT predstavljajo:', ['Priložnosti in nevarnosti', 'Prednosti in slabosti', 'Samo priložnosti', 'Makro okolje'], 1,
    'Notranje → S in W; zunanje (ostali mikro akterji + makro) → O in T.')),
  withId('qsxmze9', Q('Kakšno vlogo ima sodoben tržnik glede okolja?', ['Samo detektiv', 'Detektiv (zazna) + svetovalec (pove, kaj narediti)', 'Samo prodajalec', 'Samo analitik podatkov'], 1,
    'Funkcijo detektiva nadgradi funkcija svetovalca.')),
  withId('q1f7k9w0', PN('Sodobni porabniki so v povprečju nezaupljivi do ponudnikov in iščejo avtentično ponudbo.', true,
    'Zato potrebujejo ocene in pričevanja.')),
  withId('qozdde6', { q: "Visoke ovire za vstop v panogo zmanjšujejo grožnjo potencialnih konkurentov.",
      options: ["Drži","Ne drži"],
      correct: 0,
      explanation: "Pri analizi konkurence upoštevamo obstoječe in potencialne konkurente. Kako resna je grožnja novih, je odvisno od ovir za vstop (potrebna vlaganja, patenti, ekonomija obsega, zvestoba znamkam). Primer: B&N vs. Amazon." }),
];

const raziskave = [
  withId('qu9wra2', Q('Kateri korak procesa trženjskega raziskovanja je najpomembnejši?', ['Zbiranje podatkov', 'Opredelitev problema in ciljev raziskave', 'Analiza', 'Predstavitev'], 1,
    'Tehnično brezhibna raziskava napačno opredeljenega problema je brez vrednosti (New Coke 1985: merili so okus, problem je bila čustvena navezanost).')),
  withId('q11x36ul', Q('"Prodaja nove pijače pada. Kaj naj naredimo?" je:', ['Raziskovalni problem', 'Poslovni (managerski) problem - pogosto le simptom', 'Hipoteza', 'Cilj raziskave'], 1,
    'Raziskovalni problem = katere informacije potrebujemo in kako jih dobimo.')),
  withId('qjiu4y5', Q('Kdaj trženjska raziskava NI potrebna?', ['Ko je odločitev pomembna', 'Ko imamo dovolj podatkov, je odločitev nepomembna, ni časa ali raziskava stane več, kot je vredna', 'Nikoli', 'Ko je trg nov'], 1,
    'Štirje razlogi: čas, zadostnost podatkov, nepomembna odločitev, nizka vrednost / visoki stroški.')),
  withId('q12xupx3', Q('Interni podatki podjetja (prodajne evidence, CRM) so:', ['Primarni', 'Sekundarni', 'Kvalitativni', 'Eksperimentalni'], 1,
    'Že obstajajo in so bili zbrani za drug namen. Past za kviz.')),
  withId('q15vfn40', PN('Raziskavo lahko praviloma opravimo samo s sekundarnimi podatki.', false, 'Le včasih (redko). Prednosti sekundarnih: cenejši in hitrejši. Problema: ustreznost in točnost.')),
  withId('qozerko', Q('Opazovanje spletnih skupnosti (forumi, komentarji) je:', ['Etnografija', 'Netnografija', 'Fokusna skupina', 'Delfi'], 1,
    'Etnografija = opazovanje v naravnem okolju; netnografija = spletne skupnosti.')),
  withId('qmihjdj', Q('Fokusna skupina obsega:', ['2-3 ljudi', '8-12 ljudi in moderatorja', '100 anketirancev', 'Panel strokovnjakov v več krogih'], 1,
    'Moderator vodi sproščeno razpravo po grobo začrtanih smernicah.')),
  withId('q12fdimt', Q('Tema je zaupne narave (finance, zdravje). Katero metodo izberemo?', ['Fokusno skupino', 'Posamični globinski intervju', 'Omnibus anketo', 'Opazovanje'], 1,
    'Tudi pri družbeno sprejetih normah, zapletenem odločanju in pogovoru s strokovnjaki (B2B).')),
  withId('q9l4xdu', Q('Kam spada nevrotrženje (eye tracking, EEG, obrazna mimika)?', ['Anketiranje', 'Eksperimentiranje', 'Intervjuvanje', 'Sekundarni podatki'], 1,
    'Daje odgovore o podzavestnih odločitvah, do katerih z drugimi metodami nimamo dostopa.')),
  withId('q1v48cv1', Q('Kaj je značilno za metodo Delfi?', ['Skupinska razprava v živo', 'Več krogov anonimnih ocen strokovnjakov s povratno informacijo do soglasja', 'Anketa na velikem vzorcu', 'Opazovanje porabnikov'], 1,
    'Uporablja se za napovedovanje; anonimnost prepreči vpliv avtoritet.')),
  withId('q13qm7s2', Q('Kateri instrument uporabljamo pri intervjujih in fokusnih skupinah?', ['Vprašalnik', 'Opomnik (vodič)', 'Mehanske naprave', 'Skener'], 1,
    'Vprašalnik → anketa; opomnik → intervju; psihološka orodja (projektivne tehnike) → podzavestno; mehanske naprave → nevrotrženje.')),
  withId('q1iswqtv', Q('"Če bi bila Lisca oseba, kakšna bi bila?" je primer:', ['Zaprtega vprašanja', 'Projektivne tehnike (psihološko orodje)', 'Likertove lestvice', 'Eksperimenta'], 1,
    'Personifikacija znamke - pride do stališč, ki jih ljudje neposredno ne znajo ali nočejo izraziti.')),
  withId('q1f0ncih', Q('Kvotni vzorec je:', ['Verjetnostni', 'Neverjetnostni', 'Stratificirani', 'Enostavni slučajni'], 1,
    'Past: spominja na stratificiranega, a so enote znotraj kvot izbrane priložnostno, ne slučajno.')),
  withId('q12u6l4g', Q('Anketa med sledilci na Instagramu je:', ['Reprezentativna', 'Priložnostni, neverjetnostni vzorec', 'Stratificirani vzorec', 'Klastrski vzorec'], 1,
    'Ni reprezentativna - ne moremo posploševati na populacijo.')),
  withId('q1agsyh0', Q('Katera oblika komuniciranja je najdražja?', ['Internet', 'Telefon', 'Pošta', 'Osebna'], 3,
    'Najcenejša in najhitrejša je spletna; najnižjo odzivnost ima običajno pošta.')),
  withId('q1qkg3hy', Q('Pri katerih raziskavah je pobudnik raziskovalna agencija, ki v en vprašalnik združi vprašanja več naročnikov?', ['Večuporabniških', 'Omnibus', 'Ad-hoc', 'Kontinuiranih'], 1,
    'Pri večuporabniških se združijo podjetja za skupno temo in dobijo iste rezultate. Pri omnibusu vsak dobi le rezultate svojih vprašanj.')),
  withId('q17bxoah', Q('Merjenje gledanosti TV, panel gospodinjstev in NPS vsako četrtletje so:', ['Ad-hoc raziskave', 'Kontinuirane raziskave', 'Omnibus raziskave', 'Eksperimenti'], 1,
    'Redno po enaki metodologiji - spremljanje sprememb skozi čas.')),
  withId('q1gqvzti', Q('Kdo opredeli raziskovalni problem in metodologijo?', ['Naročnik v briefu', 'Agencija v ponudbi', 'Država', 'Porabniki'], 1,
    'Naročnik (brief): kontekst, zaznani problem, uporaba rezultatov, rok, okvirni proračun. Agencija: raziskovalni problem, metodologija, izvedba, stroški, osebe.')),
  withId('qy1hcpn', Q('"Ali bo 10 % nižja cena povečala prodajo za več kot 10 %?" Katera vrsta raziskave?', ['Eksplorativna', 'Opisna', 'Vzročna (kavzalna)', 'Kvalitativna'], 2,
    'Preverjanje vzročno-posledičnih povezav → eksperiment (npr. A/B test).')),
  withId('q16mntpy', Q('Kaj je glavna past UI pri trženjskih raziskavah?', ['Je prepočasna', 'Halucinacije, pristranskosti, neprepoznana ironija, nereprezentativni spletni podatki - potrebna je pazljiva interpretacija', 'Je predraga', 'Ne zna analizirati besedil'], 1,
    'UI je orodje, ne nadomestek raziskovalčeve presoje.')),
];

const povprasevanje = [
  withId('qafqcxo', Q('Koliko vrst ocen povpraševanja lahko pripravimo?', ['12', '60', '90', '20'], 1,
    '4 ravni izdelka × 5 prostorskih ravni × 3 časovne ravni = 60. (Kotler ima 90 - pri tem predmetu velja 60.)')),
  withId('q1chj5f', Q('Razpoložljivi trg so porabniki, ki imajo:', ['Samo zanimanje', 'Zanimanje, dohodek in dostop', 'Že kupljen izdelek', 'Zanimanje in so del ciljnega trga'], 1,
    'Potencialni = zanimanje; razpoložljivi = zanimanje + dohodek + dostop; ciljni = del razpoložljivega, ki ga želi osvojiti; dejanski = že kupili.')),
  withId('q1xbs2qa', { q: "Ponudnik električnih skirojev ugotovi: 40 000 ljudi je izrazilo zanimanje za skiro, 12 000 jih ima tudi dovolj denarja in dostop do prodajnih mest, 3 000 pa jih je skiro že kupilo. Dejanski trg obsega 12 000 porabnikov.",
      options: ["Drži","Ne drži"],
      correct: 1,
      explanation: "12 000 je razpoložljivi trg (zanimanje + dohodek + dostop), 40 000 potencialni trg (zanimanje). Dejanski trg so porabniki, ki so izdelek že kupili: 3 000." }),
  withId('q10vofkm', Q('Tržni minimum je povpraševanje:', ['Pri neskončnih izdatkih za trženje', 'Brez kakršnihkoli izdatkov za trženje', 'Pri načrtovanih izdatkih', 'Enako nič'], 1,
    'Tržna napoved = pri načrtovanih izdatkih; tržni potencial = zgornja meja, ko izdatki gredo proti neskončnosti.')),
  withId('qf3tjh6', PN('Tržni potencial je neodvisen od gospodarskih razmer.', false, 'V razcvetu je krivulja višja, v recesiji nižja.')),
  withId('q1nlaywj', Q('Trg z majhnim razmikom med tržnim minimumom in potencialom (npr. sol) je:', ['Razširljiv', 'Nerazširljiv', 'Ciljni', 'Potencialni'], 1,
    'Oglaševanje skoraj ne poveča skupne porabe.')),
  withId('qldsgqf', Q('Trg 100 mio €, naša prodaja 20 mio €, največji konkurent 30 mio €. Relativni tržni delež?', ['20 %', '67 %', '150 %', '33 %'], 1,
    '20/30 = 67 % - nismo tržni vodja. Celotni delež je 20 %.')),
  withId('qrsyp1x', Q('Relativni tržni delež je nad 100 %. Kaj to pomeni?', ['Napaka v izračunu', 'Podjetje je tržni vodja', 'Podjetje izgublja delež', 'Trg raste'], 1,
    'Če smo vodja, je "največji konkurent" drugi na trgu, zato je razmerje > 100 %.')),
  withId('qsg2jh4', Q('Naša prodaja 20 mio €, naš ciljni trg (premium) obsega 40 mio €. Tržni delež na ciljnem trgu?', ['20 %', '50 %', '200 %', '40 %'], 1,
    '20/40 = 50 %. Ta delež je vedno ≥ celotnega, ker je imenovalec manjši.')),
];

const izpitPN = [
  withId('q1p7btv9', PN('Sodobni porabniki iščejo verodostojne in pristne izdelke, o katerih se pred nakupom sami informirajo.', true, 'Sodobni porabnik je dobro informiran (splet, družbena omrežja) in zaradi individualizma išče pristnost.')),
  withId('qjbtr7p', PN('Porabnik, ki je nezadovoljen, a ne more oditi (npr. zaradi visokih stroškov zamenjave), je talec.', true, 'Talci so nezadovoljni, a ostanejo, ker nimajo prave izbire (monopol, visoki stroški zamenjave).')),
  withId('q115sa76', PN('Fokusna skupina je primernejša od globinskega intervjuja, ko gre za občutljivo temo z družbeno pričakovanimi odgovori.', false, 'Pri občutljivih temah izberemo globinski intervju; v skupini bi ljudje odgovarjali »pravilno«, ne iskreno.')),
  withId('qykaxa', PN('Pri omnibus raziskavi vprašanja več naročnikov združimo v eno anketo.', true, 'Pobudnik je raziskovalna agencija, vsak naročnik plača svoja vprašanja.')),
  withId('qhtq0f8', PN('Relativni tržni delež primerja lastni tržni delež s tržnim deležem največjega konkurenta.', true, 'Nad 100 % pomeni, da je podjetje tržni vodja.')),
  withId('qezodwu', PN('Število ravni tržne poti pove, kako dolga je tržna pot.', true, 'Neposredna pot (brez posrednikov), pot ene ravni, dveh ravni ...')),
  withId('qzhtjs5', PN('Kultura in subkultura sodita med osebne dejavnike nakupnega vedenja.', false, 'Sodita med kulturne dejavnike; osebni so npr. starost, poklic, življenjski slog, osebnost.')),
  withId('q1lilaxv', PN('Strategija počasnega prodora pomeni nizko ceno in skromno komuniciranje.', true, 'Strategije uvajanja: hiter/počasen prodor (nizka cena), hitro/počasno posnemanje smetane (visoka cena).')),
  withId('q1tv2nzr', PN('Cena 49,90 € namesto 50 € je primer psihološkega določanja cen.', true, 'Cena tik pod okroglo številko deluje nižja, kot je.')),
  withId('q1ncsr99', PN('Spletna stran, profili na družbenih omrežjih in mobilna aplikacija podjetja so orodja interaktivnega trženja.', true, 'Interaktivno (digitalno) trženje vključuje splet, družbena omrežja in mobilno trženje.')),
  withId('q1jf36ma', PN('Vsak član družine ima v nakupnem procesu natanko eno vlogo.', false, 'Ena oseba ima lahko več vlog (pobudnik, vplivnež, odločevalec, kupec, porabnik).')),
  withId('q1b72zga', PN('Minljivost storitev pomeni, da neizkoriščenega termina ni mogoče shraniti za pozneje.', true, 'Storitev ne moremo skladiščiti; prazen termin pri frizerju je izgubljen.')),
  withId('q12lu7py', PN('Proces nakupnega odločanja se konča s ponakupnim vedenjem.', true, 'Zadnja faza so ponakupni občutki (zadovoljstvo ali kognitivna disonanca), ne sam nakup.')),
  withId('qhkbw63', PN('Najnižjo ceno, ki jo podjetje lahko dolgoročno postavi, določajo stroški.', true, 'Stroški so spodnja meja cene, zaznana vrednost porabnika zgornja.')),
  withId('qm1vie1', PN('Ime in logotip sta sestavini premoženja blagovne znamke.', false, 'Sestavine premoženja znamke so zavedanje, podoba, zaznana kakovost in zvestoba.')),
  withId('q3cvr4u', PN('Nov okus obstoječega izdelka v trženjskem smislu šteje za nov izdelek.', true, 'Med nove izdelke štejemo tudi izboljšave in spremembe obstoječih izdelkov.')),
  withId('q1kc22vi', PN('Pri storitvah k 4 P dodamo ljudi, procese in fizične dokaze.', true, 'Razširjeni trženjski splet storitev ima 7 P.')),
  withId('qhtmkxh', PN('Ekskluzivna distribucija pomeni, da ima posrednik izključno pravico prodaje na določenem območju.', true, 'Intenzivna = čim več posrednikov, selektivna = nekaj izbranih, ekskluzivna = en posrednik.')),
  withId('qvhxskp', PN('Pri pozicioniranju je edina pravilna strategija poudarjanje ene same prednosti.', false, 'Mnenja so deljena: nekateri zagovarjajo eno, drugi dve ali tri prednosti.')),
  withId('qdnoe16', PN('Oglaševanje je praviloma cenejše od odnosov z javnostmi.', false, 'Prednost odnosov z javnostmi so ravno nižji stroški in večja verodostojnost.')),
  withId('q1epikdc', PN('Tržniki segmente oblikujejo s pomočjo oglaševanja.', false, 'Segmenti obstajajo na trgu; tržniki jih prepoznajo.')),
  withId('q18evh5k', Q('Kaj je pravilno? 1) Fizični dokazi so eden od dodatnih P-jev pri storitvah. 2) Storitve lahko skladiščimo za čas večjega povpraševanja. 3) Neločljivost pomeni, da se storitev izvaja in porablja hkrati. 4) Spremenljivost storitev omilimo s standardizacijo postopkov in usposabljanjem.', ['1, 3 in 4', '1 in 2', '2 in 3', 'Vse štiri'], 0,
    'Storitev ne moremo skladiščiti (minljivost). Ostale trditve so pravilne.')),
];

const kartice = [
  ['Opredelitev trženja', 'Proces prostovoljne menjave, kjer sta obe strani zadovoljni; ciljno trženje + trženjski splet; dobičkonosno na dolgi rok.'],
  ['6 usmeritev podjetja na trg', 'Proizvodna, izdelčna, prodajna, trženjska, družbeno odgovorna trženjska, usmeritev v porabnika.'],
  ['Trženjska kratkovidnost', 'Posledica izdelčne usmeritve: podjetje izpopolnjuje izdelek in ne upošteva porabnikov.'],
  ['7P', '4P (izdelek, cena, tržne poti, trženjsko komuniciranje) + ljudje, procesi, fizični dokazi.'],
  ['Mikro okolje (6)', 'Podjetje (konkurenčne prednosti), porabniki, konkurenti, dobavitelji, posredniki, javnosti - lahko vplivamo.'],
  ['Makro okolje (6)', 'Ekonomski, demografski, sociokulturni, regulativni, tehnološki, naravni - ne moremo vplivati, prilagajamo se.'],
  ['Zaznana vrednost', 'Celotna vrednost (izdelek, dostopnost, izkušnja) − celotni stroški (denarni + nedenarni). Razlika, ne vsota!'],
  ['4 skupine porabnikov', 'Apostoli (zadovoljni + zvesti), podkupljivci (zadovoljni, nezvesti), talci (nezadovoljni, zvesti), teroristi (nezadovoljni, nezvesti).'],
  ['NPS', '% promotorjev (9-10) − % obrekovalcev (0-6); pasivni (7-8) se ne štejejo; −100 do +100.'],
  ['CLV', 'Sedanja vrednost vseh pričakovanih dobičkov iz porabnikovih nakupov skozi vse življenje.'],
  ['Strateški trženjski načrt', 'Poslanstvo → strateške analize → trženjski cilji → strategije (STP + splet) → programi → finančne projekcije → spremljanje in nadzor.'],
  ['Internacionalizacija', 'KAM (trgi), KAKO (izvozni, pogodbeni, investicijski vstop), KAJ (standardiziran ↔ prilagojen splet, glokalno), KDAJ (postopno / born global).'],
  ['Trend', 'Smer ali zaporedje dogodkov z vztrajnostjo. Izrazi s smerjo: "staranje prebivalstva", "rast deleža spletnih nakupov".'],
  ['Proces raziskovanja (6)', 'Problem in cilji → načrtovanje → zbiranje → analiza → predstavitev → odločitev.'],
  ['Načrtovanje raziskave (5 odločitev)', 'Viri podatkov, metode, instrumenti, načrt vzorčenja, oblike komuniciranja.'],
  ['5 raziskovalnih metod', 'Opazovanje (etnografija, netnografija), intervjuvanje, anketiranje, spremljanje nakupnega vedenja, eksperimentiranje (nevrotrženje).'],
  ['4 instrumenti', 'Vprašalnik (anketa), opomnik/vodič (intervju), psihološka orodja (projektivne tehnike), mehanske naprave (eye tracking, EEG).'],
  ['Verjetnostni vzorci', 'Enostavni slučajni, sistematični, stratificirani, skupinski (klastrski) - posplošitev mogoča.'],
  ['Neverjetnostni vzorci', 'Priložnostni, namenski, kvotni, snežna kepa - posplošitev ni zanesljiva.'],
  ['Omnibus vs. večuporabniška', 'Omnibus: pobudnik agencija, več naročnikov, različne teme. Večuporabniška: pobudnik skupina podjetij, ena skupna tema, skupni rezultati.'],
  ['Trgi (lijak)', 'Trg → potencialni (zanimanje) → razpoložljivi (+ dohodek + dostop) → ciljni (del razpoložljivega) → dejanski (že kupili).'],
  ['Tržni minimum / napoved / potencial', 'Brez trženja / pri načrtovanih izdatkih / zgornja meja pri neskončnih izdatkih.'],
  ['3 tržni deleži', 'Celotni (prodaja / prodaja trga), na ciljnem trgu, relativni (glede na največjega konkurenta; > 100 % = vodja).'],
];

const p4 = require('./trz-p4');
const p5 = require('./trz-p5');

// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/trz, lastni primeri z izmišljenimi znamkami)
const AUDIO = [
  { id: 'trz-ep1', n: 1, title: 'Trženje, vrednost in strateški proces', sub: 'Zakaj je popolno električno kolo propadlo', file: 'podcast/trz/01-trzenje-in-vrednost.m4a', sec: 1097 },
  { id: 'trz-ep2', n: 2, title: 'Trženjsko okolje in raziskave', sub: 'Nevidna konkurenca in merjenje tržnega deleža', file: 'podcast/trz/02-okolje-in-raziskave.m4a', sec: 1346 },
  { id: 'trz-ep3', n: 3, title: 'Nakupno vedenje porabnikov', sub: 'Psihologija v ozadju naših nakupovalnih odločitev', file: 'podcast/trz/03-nakupno-vedenje.m4a', sec: 1310 },
  { id: 'trz-ep4', n: 4, title: 'Ciljno trženje: segmentiranje, ciljanje, pozicioniranje', sub: 'Kako kombuča Zelenica zasede misli kupcev', file: 'podcast/trz/04-ciljno-trzenje.m4a', sec: 1171 },
  { id: 'trz-ep5', n: 5, title: 'Izdelek, storitve in blagovne znamke', sub: 'Anatomija ponudbe in nevidni mehanizmi nakupovanja', file: 'podcast/trz/05-izdelek-storitve-znamke.m4a', sec: 944 },
];

module.exports = {
  id: 'trz',
  smer: 'poslovna',   // vidijo ga le študenti brez izbrane smeri in študenti te smeri (profil → smer)
  parts: [
    {
      id: 'kvizi', name: 'Kvizi in sprotna snov', type: 'kolokvij', audio: AUDIO,
      notes: {
        file: '2. letnik (2026-27)/1. semester/Temelji trzenja/ZAPISKI.md',
        skip: ['seminarska naloga', 'uvodna vaja'],
        replace: [[/^- \*\*Predavanja:\*\*.*\n- \*\*Vaje:\*\*.*\n/m, ''], [/^- Slike z uvodne vaje.*\n/m, ''], [/^- Gradivo v mapi.*\n/m, ''], [/^- \*\*Filmi:\*\*.*\n/m, '']],
      },
      decks: [
        { id: 'trz-usmeritve', name: 'Opredelitev trženja in usmeritve podjetja', questions: usmeritve },
        { id: 'trz-vrednost', name: 'Vrednost, zadovoljstvo in zvestoba', questions: vrednost },
        { id: 'trz-strategija', name: 'Strateški proces, IKT, internacionalizacija', questions: strategija },
        { id: 'trz-okolje', name: 'Trženjsko okolje', questions: okolje },
        { id: 'trz-raziskave', name: 'Trženjske raziskave', questions: raziskave },
        { id: 'trz-povprasevanje', name: 'Merjenje povpraševanja in tržni delež', questions: povprasevanje },
        { id: 'trz-glass', name: 'Primer: Vizorka (usmeritve, paradigme, 4P)', questions: p4.glass },
        { id: 'trz-vedenje', name: 'Nakupno vedenje porabnikov', questions: p4.vedenje },
        { id: 'trz-ciljno', name: 'Ciljno trženje: STP', questions: p5.ciljno },
        { id: 'trz-vaje-argeta-duo', name: 'Primera: Medvrt in Akord (internacionalizacija, STP)', questions: p5.vaje },
      ],
      flashcards: [{ id: 'trz-c-1', name: 'Ključni pojmi', cards: kartice.map(([front, back]) => ({ front, back })) },
        { id: 'trz-c-2', name: 'Usmeritve v praksi in nakupno vedenje', cards: p4.kartice.map(([front, back]) => ({ front, back })) },
        { id: 'trz-c-3', name: 'Ciljno trženje (STP)', cards: p5.kartice.map(([front, back]) => ({ front, back })) }],
    },
    {
      // izpitna roka (VIS, 16. 11. 2026); kompleti in kartice kvizov tudi v izpitu (isti id, share-decks.js)
      id: 'izpit', name: 'Izpit', type: 'izpit', dates: ['2027-01-20', '2027-02-03'], shareFrom: ['kvizi'], audio: AUDIO,
      decks: [{ id: 'trz-izpit-pn', name: 'Trditve v slogu izpita (P/N)', questions: izpitPN },
        { id: 'trz-izpit-kombo', name: 'Kaj je pravilno? (kombinacije v slogu izpita)', questions: require('./trz-stari').kombinacije },
        { id: 'trz-izpit-pn2', name: 'Trditve v slogu izpita (P/N) - 2. sklop', questions: require('./trz-stari').pn },
        { id: 'trz-izpit-esej', name: 'Esejske teme v slogu izpita (izbirno)', questions: require('./trz-esej') }],
    },
  ],
};

// Dopolnitev (8. 12. 2026): življenjski cikel in novi izdelki, cena, tržne poti, trženjsko komuniciranje.
// Zapiski dopolnitve so v data.json dodani na KONEC zapiskov dela (oznaka <!--dop-->), glej trz-dop-zapiski.js.
{
  const dop = require('./trz-dop'), p = module.exports.parts.find((x) => x.id === 'kvizi');
  p.decks.push(...dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })));
  p.flashcards.push(...dop.cards.map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })));
}
// Dopolnitev (16. 12. 2026): trženje na osnovi sodobnih tehnologij (UGC/BGC, personalizacija, VR/AR, metaverzum, UI).
// Zapiski so v trz-dop-zapiski.js (blok <!--dop-->).
{
  const teh = require('./trz-tehnologije'), p = module.exports.parts.find((x) => x.id === 'kvizi');
  p.decks.push(...teh.decks);
  p.flashcards.push(...teh.cards.map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })));
}

// Dopolnitev 2 (16. 12. 2026): izdelek in storitve, blagovne znamke, okolje, merjenje povpraševanja, osebna prodaja (vir
// trz-dop2.js, zapiski trz-dop2-zapiski.js). Kompleti kvizov so prek shareFrom tudi v izpitu; trz-izpit-izdelek-znamke samo v izpitu.
require('../dop2').attach(module.exports, require('./trz-dop2'), require('./trz-dop2-zapiski'), {
  notes: { NOTES_KVIZI: { after: {
    'Trženje storitev: vrste trženja in kakovost (dopolnilo)': 'Primer storitvenega spleta 7P: kavarne Pražan',
    'Blagovne znamke: identiteta, lijak, vrednotenje, trajnost in strategije (dopolnilo)': 'Blagovne znamke',
    'Merjenje povpraševanja (dopolnilo)': 'Trženjsko okolje in trženjske raziskave',
    'Osebna prodaja in neposredno trženje (dopolnilo)': 'Osebna prodaja, neposredno, od ust do ust in interaktivno trženje',
  } } },
});

