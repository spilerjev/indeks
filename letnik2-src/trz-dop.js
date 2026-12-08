/* Dopolnitev (8. 12. 2026): lastna vsebina po temah. id vprašanja je stalen (CLAUDE.md). */
/* Temelji trženja - vprašanja za izpit: ŽCI in novi izdelki, cena, cenovne strategije, tržne poti, trženjsko
   komuniciranje. Lastne formulacije, izmišljena podjetja; računske rešitve preračunane v preveri.py. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* ------------------------------------------------ ŽCI in razvoj novih izdelkov ------------------------------------------------ */
const zci = [
  Q('icbaae05b15', 'Katere so stopnje življenjskega cikla izdelka v pravem zaporedju?', [
    'Rast, uvajanje, zrelost, upadanje',
    'Uvajanje, rast, zrelost, upadanje',
    'Uvajanje, zrelost, rast, upadanje',
    'Razvoj, rast, nasičenje, umik'], 1,
    'ŽCI ima štiri stopnje: uvajanje, rast, zrelost in upadanje. Razvoj izdelka je pred ŽCI in ni njegova stopnja.'),
  Q('i30e0f1b808', 'Na kateri stopnji ŽCI je dobiček praviloma največji?', [
    'Na stopnji uvajanja, ker še ni konkurence',
    'Na stopnji rasti, ker prodaja najhitreje raste',
    'Na stopnji zrelosti, nato začne počasi upadati',
    'Na stopnji upadanja, ker so stroški najnižji'], 2,
    'Pri zrelosti se prodaja umiri, dobiček pa je praviloma največji in se nato počasi zmanjšuje.'),
  Q('i69c834f988', 'Kaj velja za stopnjo zrelosti?', [
    'Traja najdlje in na njej je večina izdelkov na trgu',
    'Je najkrajša stopnja, ker konkurenca hitro izpodrine izdelek',
    'Na njej podjetje praviloma izbira med posnemanjem smetane in prodiranjem',
    'Zanjo je značilna hitra rast prodaje in vstop novih ponudnikov'], 0,
    'Zrelost po navadi traja dlje od drugih stopenj, zato je na njej večina izdelkov. Hitra rast prodaje je značilnost stopnje rasti.'),
  Q('ib71ca1c965', 'Podjetje uvaja povsem nov pametni termostat z visoko ceno in obsežno oglaševalsko kampanjo. Katero strategijo uporablja?', [
    'Počasno posnemanje smetane',
    'Hitro prodiranje na trg',
    'Hitro posnemanje smetane',
    'Počasno prodiranje na trg'], 2,
    'Visoka cena pomeni posnemanje smetane, močno komuniciranje pa »hitro« različico.'),
  Q('i364f93594b', 'Kdaj je na stopnji uvajanja smiselna strategija prodiranja na trg?', [
    'Kadar so kupci manj občutljivi na ceno in cenijo ekskluzivnost',
    'Kadar so kupci cenovno občutljivi in stroški z obsegom padajo',
    'Kadar ima podjetje patent, ki konkurentom onemogoča vstop',
    'Kadar želi podjetje čim hitreje povrniti stroške razvoja'], 1,
    'Nizka cena pritegne cenovno občutljive kupce, večji obseg zniža stroške na enoto, nizka cena pa tudi odvrača konkurente.'),
  Q('id645908133', 'Proizvajalec zrelega malinovega sirupa ga začne tržiti še kot sestavino za domače koktajle. Katera strategija zrelosti je to?', [
    'Sprememba izdelka',
    'Sprememba trženjskega spleta',
    'Umik s trga',
    'Sprememba trga'], 3,
    'Izdelek ostaja enak, poveča se poraba z novo priložnostjo uporabe, kar je strategija spremembe trga.'),
  Q('i10e46bc68d', 'Proizvajalec zrelega šampona uvede steklenico, ki jo kupec lahko večkrat ponovno napolni. Katera strategija zrelosti je to?', [
    'Sprememba izdelka',
    'Sprememba trga',
    'Sprememba ciljnega segmenta',
    'Strategija prodiranja na trg'], 0,
    'Embalaža je del izdelka, zato gre za spremembo izdelka. Sprememba trga bi pomenila nove uporabnike ali večjo porabo.'),
  Q('i5481bb80b2', 'Kaj lahko podjetje stori na stopnji upadanja?', [
    'Uvede strategijo hitrega posnemanja smetane',
    'Se umakne s trga ali zmanjša število ponujenih različic',
    'Poveča distribucijsko pokritost, da doseže nove kupce',
    'Mora izdelek obvezno takoj umakniti s trga'], 1,
    'Pri upadanju sta možnosti umik (odvisno tudi od ovir za izstop) ali krčenje ponudbe na donosne različice.'),
  Q('ia0a2ef03f6', 'Katera trditev o kritikah koncepta ŽCI drži?', [
    'Stopnjo, na kateri je izdelek, je preprosto natančno določiti',
    'Na stopnji zrelosti je praviloma le malo izdelkov',
    'ŽCI je pogosto bolj posledica trženjskih odločitev kot usoda',
    'Padec prodaje vedno pomeni, da je izdelek v upadanju'], 2,
    'Kritiki opozarjajo, da je stopnjo težko določiti in da je potek ŽCI pogosto rezultat trženjskih strategij. Padec prodaje ima lahko druge vzroke.'),
  Q('icdfea78b1a', 'Podjetje uvede nov, bistveno hitrejši način pakiranja v svoji tovarni. Katera vrsta inovacije je to?', [
    'Izdelčna inovacija',
    'Trženjska inovacija',
    'Organizacijska inovacija',
    'Procesna inovacija'], 3,
    'Procesna inovacija je nova ali bistveno izboljšana metoda proizvodnje ali izvedbe.'),
  Q('ia9672235a1', 'Pekarna obstoječi kruh prvič ponudi v naročnini z dostavo na dom in novo embalažo. Katera vrsta inovacije prevladuje?', [
    'Trženjska inovacija',
    'Procesna inovacija',
    'Izdelčna inovacija v svetovnem merilu',
    'Organizacijska inovacija'], 0,
    'Spremembe tržne poti, cenovnega modela in embalaže so trženjska inovacija; kruh sam ostaja enak.'),
  Q('i336aa41c42', 'Kaj se zgodi na stopnji preverjanja koncepta izdelka?', [
    'Izdelek ponudimo v pristnem prodajnem okolju na omejenem območju',
    'Opis zamisli preverimo pri potencialnih porabnikih, še preden obstaja izdelek',
    'Izračunamo pričakovano prodajo, stroške in dobiček v več scenarijih',
    'Izdelamo prototip in preizkusimo njegovo tehnično delovanje'], 1,
    'Koncept je natančna razčlenitev zamisli. Porabnike vprašamo, ali ga razumejo, verjamejo obljubi, bi ga kupili, še preden je izdelek narejen.'),
  Q('i521bb2f4c7', 'Katera stopnja razvoja novega izdelka po Kotlerju sledi razvoju trženjske strategije?', [
    'Ocenjevanje zamisli',
    'Preverjanje na trgu',
    'Poslovna analiza',
    'Razvoj izdelka'], 2,
    'Zaporedje: iskanje zamisli, ocenjevanje, koncept, trženjska strategija, poslovna analiza, razvoj izdelka, preverjanje na trgu, uvedba.'),
  Q('ida74dccb7a', 'Kaj je značilno za stopnjo preverjanja na trgu?', [
    'Zamisli razvrstimo po vnaprej določenih merilih in slabe zavržemo',
    'Izdelek in celoten program preizkusimo v pristnem okolju',
    'Porabnike povprašamo o opisu izdelka, ki ga še nismo izdelali',
    'Odločimo se o poslanstvu, viziji in ciljih celotnega podjetja'], 1,
    'Pri preverjanju na trgu izdelek ponudimo v okolju, ki je za porabnike pristno, in preizkusimo tudi ceno, pot in komuniciranje.'),
  Q('i369bba71f2', 'Katere so tri faze dizajnerskega razmišljanja?', [
    'Analiza, sinteza, vrednotenje in kontrola rešitev',
    'Inspiracija, udejanjanje (ideacija), implementacija',
    'Zamisel, koncept, prototip, preizkus na trgu',
    'Dialog, dostop, ocena tveganja, transparentnost'], 1,
    'Dizajnersko razmišljanje poteka v fazah inspiracije, udejanjanja oziroma ideacije in implementacije. Dialog, dostop in transparentnost so del modela DART.'),
  Q('i2667434bdc', 'Kaj je bistvo odprtega inoviranja?', [
    'Podjetje razvija izdelke, ki jih nato brezplačno deli z vsemi',
    'Inovacije nastajajo izključno v razvojnem oddelku podjetja',
    'Porabniki izdelek ocenijo šele po njegovi uvedbi na trg',
    'Pritok in odtok znanja ter vključevanje zunanjih partnerjev'], 3,
    'Odprto inoviranje (Chesbrough) izkorišča pritok in odtok znanja ter vključuje zunanje subjekte v inovacijski proces.'),
  Q('i336ea85c08', 'Katera kategorija sprejemnikov novosti po Rogersu obsega približno 34 % porabnikov in sprejme novost pred povprečjem?', [
    'Inovatorji',
    'Zgodnji sprejemniki',
    'Zamudniki',
    'Zgodnja večina'], 3,
    'Zgodnja in pozna večina obsegata vsaka po 34 %, inovatorji 2,5 %, zgodnji sprejemniki 13,5 %, zamudniki 16 %.'),
];

/* ------------------------------------------------ cena: dejavniki in metode ------------------------------------------------ */
const cena = [
  Q('i849d64d99c', 'Po čem se cena razlikuje od drugih elementov trženjskega spleta?', [
    'Je edini element, ki podjetju prinaša prihodek',
    'Je edini element, ki ga porabnik ne opazi',
    'Je edini element, ki ga ni mogoče hitro spremeniti',
    'Je edini element, ki ne vpliva na pozicioniranje'], 0,
    'Ostali elementi spleta povzročajo stroške, cena pa prinaša prihodek. Spremeniti jo je hitro, a prenagljene spremembe so tvegane.'),
  Q('i1de50c0467', 'Kaj določa zgornjo mejo cene?', [
    'Stroški izdelka na enoto',
    'Cene glavnih konkurentov',
    'Porabnikovo zaznavanje vrednosti',
    'Zakonsko določena najvišja marža'], 2,
    'Nad ceno, ki ustreza zaznani vrednosti, ni povpraševanja. Stroški določajo spodnjo mejo, konkurenti vplivajo na položaj vmes.'),
  Q('i9333666df8', 'Kaj določa spodnjo mejo cene?', [
    'Cena največjega konkurenta',
    'Stroški, pod njo ni dobička',
    'Spodnji absolutni prag porabnika',
    'Cenovna elastičnost povpraševanja'], 1,
    'Dolgoročno mora cena pokriti stalne in spremenljive stroške, zato stroški določajo spodnjo mejo.'),
  Q('i5c995db127', 'Kakšno predstavo o cenah ima večina porabnikov?', [
    'Natančno poznajo ceno in ne sprejmejo nobenih odstopanj',
    'Ceno dobro poznajo le pri dragih in prestižnih izdelkih',
    'O cenah izdelkov večinoma nimajo prav nobene predstave',
    'Imajo medlo predstavo in so manj občutljivi na odstopanja'], 3,
    'Ceno natančno pozna malo porabnikov, prav tako jih malo nima nobene predstave. Večina ima približno, medlo predstavo.'),
  Q('i9fdc986940', 'Kaj se zgodi, če je cena nižja od spodnje meje intervala pričakovane cene?', [
    'Porabnik podvomi o kakovosti izdelka',
    'Porabnik postane zvest blagovni znamki',
    'Povpraševanje se samodejno poveča',
    'Izdelek postane ekskluziven'], 0,
    'Prenizka cena pri porabniku sproži dvom o kakovosti. Višja cena je lahko signal kakovosti.'),
  Q('i1e44e76b08', 'Kako poteka določanje cene na podlagi vrednosti?', [
    'Izdelek, stroški, cena, nato iskanje kupcev',
    'Cena konkurenta, popust, stroški, izdelek',
    'Porabnik, vrednost, cena, nato stroški in izdelek',
    'Stroški, pribitek, cena, nato vrednost'], 2,
    'Pri vrednostnem pristopu izhajamo iz porabnika in zaznane vrednosti, šele nato prilagodimo stroške in izdelek ciljni ceni.'),
  Q('i7afce52593', 'Trgovska veriga Košarica ima stalno nizke cene in skoraj nobenih akcij. Kateri pristop uporablja?', [
    'Določanje cen na podlagi dodane vrednosti',
    'Vsakodnevno nizke cene (dobra vrednost)',
    'Strategijo visokih in nizkih cen',
    'Strategijo posnemanja smetane'], 1,
    'Vsakodnevno nizke cene so oblika določanja cen na podlagi dobre vrednosti. Pri visokih in nizkih cenah so redne cene višje, akcije pa pogoste.'),
  Q('ifc9bd6b2db', 'Izdelovalec delovnih čevljev Trajna ima višje cene od konkurence, ker čevlji zdržijo dvakrat dlje in imajo brezplačno popravilo. Kateri pristop je to?', [
    'Določanje cen na podlagi dobre vrednosti',
    'Metoda pribitka na stroške izdelka',
    'Določanje cen na podlagi dodane vrednosti',
    'Strategija psiholoških cen za izdelek'], 2,
    'Pri dodani vrednosti podjetje doda koristi, ki upravičijo višjo ceno, in tako uide cenovni konkurenci.'),
  Q('i3032431171', 'Kaj je glavna slabost metode pribitka?', [
    'Je računsko prezahtevna za praktično uporabo',
    'Ne upošteva povpraševanja in zaznane vrednosti',
    'Vedno vodi v ceno, nižjo od stroškov',
    'Uporabna je le pri storitvah'], 1,
    'Metoda pribitka izhaja samo iz stroškov. Posebej tvegana je, kadar konkurenti cene postavljajo glede na zaznano vrednost.'),
  Q('i49199ca23d', 'Kateri od naštetih je splošni cenovni cilj podjetja?', [
    'Maksimiranje tržnega deleža',
    'Zmanjšanje števila posrednikov',
    'Povečanje dosega oglaševanja',
    'Skrajšanje življenjskega cikla'], 0,
    'Cenovni cilji so preživetje, maksimiranje tekočega dobička, maksimiranje tržnega deleža ter zadržanje porabnika in grajenje odnosa.'),
  Q('if8e0e58692', 'Kaj pomeni, da je povpraševanje cenovno neelastično?', [
    'Količina se na spremembo cene sploh ne odzove',
    'Količina se spremeni odstotno manj kot cena',
    'Količina se spremeni odstotno bolj kot cena',
    'Količina se spremeni v isti smeri kot cena'], 1,
    'Pri |E| < 1 je odstotna sprememba količine manjša od odstotne spremembe cene, zato zvišanje cene poveča prihodek.'),
  Q('i44527d6c75', 'V katerem primeru so porabniki MANJ cenovno občutljivi?', [
    'Ko lahko kakovost nadomestkov preprosto primerjajo',
    'Ko izdatek predstavlja velik del njihovega dohodka',
    'Ko izdelka ne morejo skladiščiti',
    'Ko se dobro zavedajo številnih nadomestkov'], 2,
    'Če izdelka ni mogoče kupiti na zalogo ob nizki ceni, se porabnik na ceno odzove manj. Ostali trije primeri elastičnost povečajo.'),
  Q('i3e5e69b07e', 'Lastnik kavnega aparata lahko uporablja le kapsule istega proizvajalca. Zakaj je povpraševanje po kapsulah manj elastično?', [
    'Ker je izdatek za kapsule velik del dohodka',
    'Ker porabnik lahko kapsule skladišči',
    'Ker kapsule dojema kot nekaj povsem nadomestljivega',
    'Ker se uporabljajo s sredstvom, ki ga je že kupil'], 3,
    'Izdelek, ki se uporablja skupaj s predhodno kupljenim sredstvom, ima nižjo cenovno elastičnost.'),
  Q('i051c9b6203', 'Kako je razvoj spleta vplival na cenovno občutljivost porabnikov?', [
    'Povečal jo je, ker lahko cene hitro primerjajo',
    'Zmanjšal jo je, ker je več informacij o kakovosti',
    'Ni vplival, ker cene na spletu niso javne',
    'Povečal jo je le pri storitvah, ne pri izdelkih'], 0,
    'Orodja IKT in primerjalniki cen omogočajo hitro primerjavo, zato so porabniki cenovno bolj občutljivi.'),
  Q('ia9b29e2274', 'Kaj velja za primerjavo s cenami konkurentov?', [
    'Podjetje mora vedno postaviti ceno pod najnižjo konkurenčno',
    'Odločilno je, kako porabniki zaznavajo vrednost naše ponudbe',
    'Cene konkurentov določajo zgornjo mejo naše cene',
    'Konkurenca vpliva na ceno le na stopnji upadanja'], 1,
    'Če porabniki naši ponudbi pripisujejo večjo vrednost kot konkurenčni, lahko podjetje zaračuna več, in obratno.'),
];

/* ------------------------------------------------ cenovne strategije ------------------------------------------------ */
const strategije = [
  Q('iddfd6e6b82', 'Kaj je značilno za strategijo posnemanja smetane?', [
    'Nizka začetna cena za hiter prodor in velik tržni delež',
    'Visoka začetna cena za kupce, ki so pripravljeni plačati več',
    'Cena, ki jo po svoji presoji določi vsak kupec sam',
    'Stalno nizke cene brez popustov in brez akcij'], 1,
    'Posnemanje smetane pomeni visoko začetno ceno, običajno za povsem nove izdelke in podjetja z dobrim ugledom.'),
  Q('ic835c8abc7', 'Proizvajalec novega energijskega napitka ga uvede po zelo nizki ceni brez večjega oglaševanja. Katera strategija je to?', [
    'Počasno prodiranje na trg',
    'Hitro prodiranje na trg',
    'Počasno posnemanje smetane',
    'Hitro posnemanje smetane'], 0,
    'Nizka cena pomeni prodiranje, šibko komuniciranje pa »počasno« različico.'),
  Q('i6bb25c7c8c', 'Dobavitelj pisarniškega materiala da 2 % popusta, če kupec plača v osmih dneh. Katera strategija prilagajanja cen je to?', [
    'Strategija razločevalnih cen',
    'Strategija psiholoških cen',
    'Strategija popustov in ugodnosti',
    'Strategija dinamičnih cen'], 2,
    'Gotovinski popusti, popusti za vnaprejšnje plačilo, količinski popusti in popusti izven sezone so strategija popustov in ugodnosti.'),
  Q('ica2f8d510a', 'Frizerski salon ima ob torkih dopoldne nižje cene kot ob sobotah. Katera vrsta razločevanja cen je to?', [
    'Razločevanje glede na segment porabnikov',
    'Razločevanje glede na lokacijo',
    'Strategija mednarodnih cen',
    'Razločevanje na podlagi časa'], 3,
    'Cene se razlikujejo glede na dan, kar je razločevanje na podlagi časa.'),
  Q('i2c41214f32', 'Za katero podjetje je prihodkovni management (yield management) najbolj primeren?', [
    'Za proizvajalca konzerv z nizkimi stalnimi stroški',
    'Za hotel s stalnimi zmogljivostmi in minljivo ponudbo',
    'Za trgovca na debelo z neomejenimi zalogami',
    'Za pekarno, ki prodaja samo za takojšnji odvzem'], 1,
    'Prihodkovni management ustreza stalnim zmogljivostim, minljivi ponudbi, visokim stalnim in nizkim spremenljivim stroškom ter rezervacijam vnaprej.'),
  Q('id7e221030c', 'Zakaj razločevanje cen pomaga pri storitvah?', [
    'Ker odpravi neločljivost, saj izvedbo loči od porabe storitve',
    'Ker poveča heterogenost storitev med posameznimi izvajalci',
    'Ker ublaži minljivost, saj zapolni sicer prazne zmogljivosti',
    'Ker storitve naredi otipljive in lažje primerljive za porabnika'], 2,
    'Storitev ni mogoče skladiščiti. Nižje cene ob manj zasedenih terminih prerazporedijo povpraševanje in zapolnijo zmogljivosti.'),
  Q('i99af724ab7', 'Trgovina z obutvijo postavi ceno 79,99 € namesto 80 €. Katera strategija je to?', [
    'Strategija promocijskih cen',
    'Strategija taktičnih cen',
    'Strategija psiholoških cen',
    'Strategija razločevalnih cen'], 2,
    'Cene, ki se končajo z liho številko (najpogosteje 9), so psihološke cene: porabnik jih zazna kot bistveno nižje.'),
  Q('i9e9bc88014', 'Kaj je nevarnost prepogostih promocijskih cen?', [
    'Povpraševanje po izdelku postane popolnoma neelastično',
    'Podjetje izgubi nadzor nad svojimi tržnimi potmi',
    'Izdelek preide neposredno v stopnjo upadanja ŽCI',
    'Kupci čakajo na akcije in ne kupujejo po redni ceni'], 3,
    'Kupci se navadijo na znižanja, redna cena izgubi verodostojnost, lahko se sproži tudi cenovna vojna.'),
  Q('i1eb7ed19d7', 'Trgovina zelo poceni prodaja kavo v zrnju, katere ceno kupci dobro poznajo, da bi jih privabila v prodajalno. Kako se imenuje ta pristop?', [
    'Strategija vsakodnevno nizkih cen',
    'Nizke cene vodilnih izdelkov',
    'Strategija mednarodnih cen',
    'Strategija prodiranja na trg'], 1,
    'Nizke cene vodilnih izdelkov so oblika promocijskih cen: izdelki z dobro znano ceno privabijo kupce, ki nato kupijo še kaj drugega.'),
  Q('if7ad73fd2e', 'Turistična kmetija prosto sobo dan pred prihodom ponudi s 40-odstotnim popustom. Kakšna cena je to?', [
    'Strateška cena',
    'Psihološka cena',
    'Mednarodna cena',
    'Taktična cena'], 3,
    'Strateška cena je redna, objavljena cena. Taktična cena je znižana, predvsem za nezasedene zmogljivosti v zadnjem hipu.'),
  Q('if58f6f757e', 'Kaj je bistvo strategije dinamičnih cen?', [
    'Ena in enaka cena za vse kupce na vseh trgih',
    'Nenehno prilagajanje cen kupcem in razmeram na trgu',
    'Cena, ki je vedno za en cent nižja od okrogle',
    'Začasno znižanje cene ob prazniku ali obletnici'], 1,
    'Pri dinamičnih cenah podjetje cene sproti prilagaja, da uravnoteži ponudbo in povpraševanje ter upošteva posameznega kupca.'),
  Q('i9f3519eeb4', 'Zakaj podjetja cene pogosto prilagajajo posameznim državam?', [
    'Ker zakonodaja EU zahteva različne cene v vsaki državi',
    'Zaradi razlik v gospodarskih razmerah, konkurenci in stroških',
    'Ker je enotna cena vedno nižja od stroškov',
    'Ker mednarodne cene določajo izključno posredniki'], 1,
    'Na mednarodno ceno vplivajo gospodarske razmere, konkurenca, zakoni, sistem trgovine ter stroški prevoza, poti in komuniciranja.'),
  Q('i3c1eabc819', 'Spletna šola jezikov študentom in upokojencem zaračuna nižjo naročnino kot ostalim. Katera strategija je to?', [
    'Razločevanje cen glede na segment porabnikov',
    'Strategija popustov za količinske nakupe',
    'Razločevanje cen na podlagi časa nakupa',
    'Strategija psiholoških cen za naročnine'], 0,
    'Različne cene za različne skupine kupcev za isto ponudbo so razločevanje glede na segment.'),
  Q('iec2bd67cb7', 'Kdaj je strategija posnemanja smetane manj primerna?', [
    'Kadar je izdelek povsem nov in inovativen',
    'Kadar ima podjetje močan ugled kakovosti',
    'Kadar je dovolj kupcev, ki so manj občutljivi na ceno',
    'Kadar so kupci zelo cenovno občutljivi'], 3,
    'Pri cenovno občutljivih kupcih je primernejše prodiranje na trg. Ostale tri razmere posnemanje smetane podpirajo.'),
  Q('i1b7ab4a3c7', 'Aplikacija za najem električnih skirojev ceno vožnje sproti prilagaja številu prostih vozil in trenutnemu povpraševanju. Katero strategijo uporablja?', [
    'Strategijo psiholoških cen',
    'Strategijo strateških cen',
    'Strategijo dinamičnih cen',
    'Strategijo posnemanja smetane'], 2,
    'Sprotno prilagajanje cen razmeram (zaloge, povpraševanje) je značilnost dinamičnih cen.'),
];

/* ------------------------------------------------ tržne poti ------------------------------------------------ */
const poti = [
  Q('i495444b165', 'Katere razlike med proizvajalcem in porabnikom premaguje tržna pot?', [
    'V času, prostoru in lastništvu',
    'V ceni, kakovosti in embalaži',
    'V znanju, dohodku in starosti',
    'V zakonodaji, valuti in jeziku'], 0,
    'Tržna pot izdelek približa porabniku: na pravo mesto, ob pravem času in s prenosom lastništva.'),
  Q('id7432d076f', 'V čem se oskrbna veriga razlikuje od tržne poti?', [
    'Oskrbna veriga je ožji pojem in zajema le trgovce na drobno',
    'Oskrbna veriga je širši pojem, ki vključuje še dobavitelje',
    'Oskrbna veriga se nanaša le na storitve',
    'Med pojmoma ni razlike, sta sopomenki'], 1,
    'Tržna pot gleda od proizvajalca naprej k porabniku, oskrbna veriga pa zajema tudi dobavitelje in tok od surovin do porabnika.'),
  Q('i5a6ab4ff90', 'Kaj je značilno za tržne poti pri storitvah, kot je zdraviliški oddih?', [
    'Storitev je treba čim prej prepeljati v skladišče posrednika',
    'Tržna pot mora pogosto porabnika pripeljati k ponudbi',
    'Posrednikov pri storitvah nikoli ne uporabljamo',
    'Storitve vedno prodajamo po poti treh ravni'], 1,
    'Ker izvedba in poraba potekata hkrati, je smer obrnjena: pot približa porabnika entiteti.'),
  Q('ibe8dae49a6', 'Proizvajalec čevljev prodaja v lastnih prodajalnah. Kakšna je ta tržna pot?', [
    'Posredna pot ene ravni',
    'Posredna pot dveh ravni',
    'Neposredna tržna pot',
    'Vodoravni tržni sistem'], 2,
    'Lastne prodajalne so oblika neposredne poti, saj ni neodvisnega posrednika.'),
  Q('ieba01b4fc3', 'Mlekarna prodaja jogurte trgovcu na debelo, ta pa trgovinam na drobno, ki jih prodajo porabnikom. Koliko ravni ima ta pot?', [
    'Eno raven',
    'Dve ravni',
    'Tri ravni',
    'Ničelno raven'], 1,
    'Ravni štejemo po vrstah posrednikov: trgovec na debelo in trgovec na drobno, torej pot dveh ravni.'),
  Q('i9b9ffbe0ce', 'Katere posredne tržne poti so na porabniških trgih najpogostejše?', [
    'Poti ene in dveh ravni',
    'Poti treh in štirih ravni',
    'Izključno poti ničelne ravni',
    'Izključno poti treh ravni'], 0,
    'Na porabniških trgih prevladujejo posredne poti ene in dveh ravni, daljše so redke. Ničelna raven je neposredna pot.'),
  Q('i9585ced0ff', 'Po čem se trgovski posredniki razlikujejo od zastopnikov?', [
    'Trgovci ne prevzamejo lastništva, zastopniki pa ga vedno prevzamejo',
    'Trgovci delujejo le na tujih trgih, zastopniki pa le na domačem',
    'Trgovci so olajševalci pretoka blaga, zastopniki pa trgovski posredniki',
    'Trgovci prevzamejo lastništvo in zaslužijo maržo, zastopniki provizijo'], 3,
    'Trgovci blago kupijo in ga s pribitkom (maržo) prodajo naprej. Zastopniki iščejo kupce v imenu proizvajalca za provizijo, brez lastništva.'),
  Q('i688ace24a1', 'Kaj velja za prevozna podjetja, neodvisna skladišča in banke na tržni poti?', [
    'Prevzamejo lastništvo blaga in zaračunajo maržo',
    'Podaljšajo tržno pot za eno dodatno raven posrednikov',
    'Olajšajo pretok, a ne prevzamejo lastništva in poti ne podaljšajo',
    'So najpomembnejši trgovski posredniki na porabniških trgih'], 2,
    'Olajševalci pretoka pomagajo pri izpolnitvi prodaje za plačilo storitve, ne štejemo jih kot raven tržne poti.'),
  Q('iedc09081ce', 'Proizvajalec žvečilnih gumijev želi, da so na voljo v čim več trgovinah, kioskih in na bencinskih servisih. Katera distribucija je to?', [
    'Ekskluzivna distribucija',
    'Selektivna distribucija',
    'Korporacijska distribucija',
    'Intenzivna distribucija'], 3,
    'Intenzivna distribucija pomeni čim večje število posrednikov in je značilna za izdelke široke potrošnje.'),
  Q('i238855f5ad', 'Proizvajalec luksuznih ur v vsakem mestu izbere enega samega trgovca z izključno pravico prodaje. Katera distribucija je to?', [
    'Ekskluzivna distribucija',
    'Intenzivna distribucija',
    'Selektivna distribucija',
    'Hibridna distribucija'], 0,
    'Pri ekskluzivni distribuciji posrednik dobi izključno pravico, proizvajalec pa ohrani nadzor nad kakovostjo in podobo.'),
  Q('i7bdce06e67', 'Po čem ločimo intenzivno, selektivno in ekskluzivno distribucijo?', [
    'Po vrsti posrednikov na tržni poti',
    'Po številu posrednikov na isti ravni poti',
    'Po dolžini tržne poti oziroma številu ravni',
    'Po tem, kdo je lastnik posrednikov'], 1,
    'Intenzivnost distribucije opisuje, koliko posrednikov uporabimo na posamezni ravni. Dolžino poti opisujejo ravni.'),
  Q('iffaa73d3c3', 'Kateri je prvi korak načrtovanja tržnih poti?', [
    'Ocenjevanje izbirnih možnosti z ekonomskimi kriteriji',
    'Izbira števila posrednikov na vsaki ravni',
    'Analiza porabnikovih želja in preferenc',
    'Pogajanje o pogojih s trgovci na debelo'], 2,
    'Koraki: analiza želja porabnikov, cilji in omejitve, glavne izbirne možnosti, ocena možnosti.'),
  Q('ia7f4e3ae6b', 'S katerimi kriteriji ocenjujemo izbirne možnosti tržnih poti?', [
    'Z ekonomskimi ter s kriteriji kontrole in prilagodljivosti',
    'S številom posrednikov na vsaki ravni in njihovo velikostjo',
    'Z dolžino poti in številom ravni med proizvajalcem in kupcem',
    'Z zaznano vrednostjo izdelka in cenovno elastičnostjo'], 0,
    'Ekonomski kriteriji (prodaja, stroški, dobiček, naložba) in kriteriji nadzora ter prilagodljivosti.'),
  Q('ia2f56e8719', 'Proizvajalec pohištva je lastnik tovarne, skladišč in vseh prodajaln. Kateri tržni sistem je to?', [
    'Pogodbeni navpični tržni sistem',
    'Administrativni navpični tržni sistem',
    'Vodoravni tržni sistem',
    'Korporacijski navpični tržni sistem'], 3,
    'Korporacijski sistem združuje zaporedne stopnje proizvodnje in distribucije v enem lastništvu.'),
  Q('i62dc628198', 'Veriga pekarn deluje tako, da samostojni podjetniki po pogodbi uporabljajo znamko in recepte matičnega podjetja. Kateri sistem je to?', [
    'Korporacijski navpični sistem',
    'Pogodbeni navpični sistem (franšiza)',
    'Administrativni navpični sistem',
    'Ustaljena tržna pot neodvisnih členov'], 1,
    'Neodvisna podjetja, povezana s pogodbo, tvorijo pogodbeni navpični sistem; franšiza je njegova najpogostejša oblika.'),
  Q('ibdf29b6fb0', 'Dva nekonkurenčna proizvajalca na isti ravni ustanovita skupno podjetje za izvoz. Kaj je to?', [
    'Navpični korporacijski sistem',
    'Neposredna tržna pot',
    'Vodoravni tržni sistem',
    'Izumiranje posrednikov'], 2,
    'Vodoravni sistem povezuje podjetja na isti ravni, ki združijo sredstva za izkoriščanje priložnosti.'),
  Q('i2113c649ee', 'Kaj je glavna slabost kombiniranih (hibridnih) tržnih poti?', [
    'Manjša pokritost ciljnega trga',
    'Spori med udeleženci in težji nadzor',
    'Višji stroški na vsaki posamezni poti',
    'Prodaja, ki ni prilagojena posameznemu kupcu'], 1,
    'Hibridne poti povečajo pokritost in znižajo stroške, a povzročajo konflikte med potmi in otežijo nadzor.'),
  Q('i1626e9585d', 'Kaj pomeni izumiranje posrednikov (disintermediation)?', [
    'Posredniki prevzamejo proizvodnjo od proizvajalcev',
    'Tržne poti se podaljšajo zaradi več ravni posrednikov',
    'Država z zakonom prepove delovanje trgovcev na debelo',
    'Neposredna prodaja ali zamenjava posrednikov s spletnimi'], 3,
    'Zaradi IKT proizvajalci vse pogosteje prodajajo neposredno, tradicionalne posrednike pa nadomeščajo novi spletni posredniki.'),
];

/* ------------------------------------------------ komuniciranje: splet, oglaševanje, PP, PR ------------------------------------------------ */
const komunikacija = [
  Q('i980e9c83e5', 'Katera izjava o trženjskem komuniciranju danes drži?', [
    'Je najvidnejši element spleta, a enakovreden ostalim',
    'Je najpomembnejši element, ostali so mu podrejeni',
    'Je od ostalih elementov spleta neodvisno',
    'Je element, ki se mu manjša podjetja lahko odpovejo'], 0,
    'Trženjsko komuniciranje je najbolj viden, a enakovreden in nepogrešljiv element, ki mora biti usklajen z ostalimi.'),
  Q('i36fe3354fe', 'Kako se je spremenil odnos med podjetjem in porabniki v sodobnem komuniciranju?', [
    'Podjetja so prešla z dialoga na monolog',
    'Monolog podjetij se spreminja v dialog s porabniki',
    'Porabniki pri grajenju znamk niso več vključeni',
    'Komuniciranje postaja vse bolj množično in enotno'], 1,
    'Meja med podjetjem in porabnikom se briše, porabniki aktivno sodelujejo, nagovor se spreminja v pogovor.'),
  Q('ic8bcbb5c1c', 'Koliko orodij obsega splet trženjskega komuniciranja in katero od naštetih mu pripada?', [
    'Štiri orodja, med njimi pakiranje izdelka',
    'Pet orodij, med njimi oblikovanje cene izdelka',
    'Sedem orodij, med njimi trženje od ust do ust',
    'Šest orodij, med njimi tržne poti in logistika'], 2,
    'Splet: oglaševanje, pospeševanje prodaje, odnosi z javnostmi, osebna prodaja, neposredno trženje, trženje od ust do ust, interaktivno trženje.'),
  Q('ie352245730', 'Kaj od naštetega NI značilnost oglaševanja?', [
    'Je plačana oblika komuniciranja s ciljno skupino',
    'Naročnik oglasa je znan in jasno razviden',
    'Poteka prek različnih množičnih medijev',
    'Je osebna komunikacija prodajalca s kupcem'], 3,
    'Oglaševanje je plačana, neosebna predstavitev za znanega naročnika prek medijev. Osebni stik je značilnost osebne prodaje.'),
  Q('i1b4dc3d2e3', 'Na kateri stopnji modela AIDA je cilj, da porabnik izdelek kupi?', [
    'Pozornost',
    'Zanimanje',
    'Želja',
    'Dejanje'], 3,
    'AIDA: pozornost, zanimanje, želja, dejanje. Dejanje (nakup) je vedenjska stopnja.'),
  Q('ifc371c815c', 'Oglas za nov lokalni tržni dan želi predvsem, da bi ljudje izvedeli, da sploh obstaja. Na katero stopnjo odziva meri?', [
    'Na spoznavno stopnjo',
    'Na čustveno stopnjo',
    'Na vedenjsko stopnjo',
    'Na stopnjo zvestobe'], 0,
    'Seznanjanje z obstojem je spoznavni cilj. Naklonjenost je čustveni, nakup pa vedenjski cilj.'),
  Q('i2f8d88c684', 'Katero je pravilno zaporedje korakov procesa oglaševanja?', [
    'Proračun, cilji, mediji, sporočilo, merjenje',
    'Cilji, proračun, sporočilo, mediji, merjenje',
    'Sporočilo, mediji, cilji, proračun, merjenje',
    'Cilji, sporočilo, merjenje, proračun, mediji'], 1,
    'Najprej cilji glede na ciljno skupino, nato proračun, sporočilo, izbor medijev in na koncu merjenje rezultatov.'),
  Q('i9694d86a08', 'Podjetje Svetilnik oglaševalski proračun določi tako, da opredeli cilje, naloge za njihovo doseganje in stroške teh nalog. Katera metoda je to?', [
    'Metoda razpoložljivih sredstev',
    'Metoda deleža od prodaje',
    'Metoda primerjave s konkurenti',
    'Metoda ciljev in nalog'], 3,
    'Metoda ciljev in nalog izhaja iz ciljev in je zato najbolj logična, a tudi najzahtevnejša.'),
  Q('iffb9c5a835', 'Kaj je slabost metode deleža od prodaje pri določanju proračuna?', [
    'Prodaja postane vzrok za oglaševanje namesto njegova posledica',
    'Proračun je zaradi metode vedno višji kot pri konkurentih',
    'Metoda zahteva natančno opredelitev vseh nalog in stroškov',
    'Metoda je uporabna le za nove izdelke na stopnji uvajanja'], 0,
    'Ko prodaja pade, se zmanjša tudi proračun, čeprav bi bilo morda treba oglaševati več.'),
  Q('ic726922f6a', 'Oglas za zavarovanje prikazuje, kako družina mirno spi, ker je poskrbljeno zanjo. Kateri poziv prevladuje?', [
    'Razumski poziv',
    'Moralni poziv',
    'Čustveni poziv',
    'Dvostranska predstavitev'], 2,
    'Oglas gradi na občutkih varnosti in miru, zato prevladuje čustveni poziv. Razumski bi poudaril dejstva, na primer kritje in ceno.'),
  Q('i54881ba68e', 'Kaj pri oglaševalskem sporočilu pomeni »vir«?', [
    'Medij, v katerem je oglas objavljen',
    'Oseba ali lik, ki sporočilo posreduje',
    'Proračun, iz katerega je oglas plačan',
    'Raziskava, na kateri temelji vsebina'], 1,
    'Vir je tisti, ki sporočilo posreduje (na primer priljubljena oseba). Medij je kanal in ni vir.'),
  Q('i6a26783db7', 'Kaj meri doseg pri izboru medijev?', [
    'Kolikokrat je bil povprečni porabnik izpostavljen oglasu',
    'Kakovostno vrednost izpostavitve v določenem mediju',
    'Delež ciljne skupine, ki je oglas videl vsaj enkrat',
    'Število prodanih izdelkov v obdobju po kampanji'], 2,
    'Doseg je odstotek ciljne skupine, izpostavljen sporočilu v obdobju. Število izpostavitev na osebo je frekvenca, kakovost pa vpliv medija.'),
  Q('i1bca1bedcf', 'Kaj je pospeševanje prodaje?', [
    'Dolgoročno grajenje ugleda in naklonjenosti pri javnostih',
    'Predvsem kratkoročne spodbude za hitrejši in večji nakup',
    'Plačana neosebna predstavitev izdelka v množičnih medijih',
    'Neposreden stik prodajalca s posameznim kupcem'], 1,
    'Pospeševanje prodaje ponuja spodbudo za nakup v danem trenutku, predvsem kratkoročno.'),
  Q('iedc7dca721', 'Katero orodje pospeševanja prodaje je namenjeno porabnikom in ne posrednikom?', [
    'Dodatek za posebne storitve',
    'Kupon za popust pri naslednjem nakupu',
    'Brezplačno blago ob večjem naročilu',
    'Povabilo na sprejem za trgovce'], 1,
    'Kuponi so cenovno orodje za porabnike. Dodatek za storitve, brezplačno blago in povabila so orodja za posrednike.'),
  Q('i8fda40c033', 'Katero orodje pospeševanja prodaje porabnikom je NECENOVNO?', [
    'Cenovni popust na blagajni',
    'Kupon za naslednji nakup',
    'Vračilo dela kupnine',
    'Brezplačni vzorec'], 3,
    'Necenovna orodja so vzorci, darila, nagradne igre, programi zvestobe, predstavitve, garancije. Ostali trije so cenovna orodja.'),
  Q('i4ed4e6ccf2', 'Kaj je dolgoročna nevarnost pretirane uporabe pospeševanja prodaje?', [
    'Večja zvestoba znamki in manj menjav med konkurenti',
    'Prevelika verodostojnost sporočil v očeh širše javnosti',
    'Prepočasen odziv kupcev, ker spodbude delujejo dolgoročno',
    'Manjša zvestoba znamki, ker privablja cenovno občutljive kupce'], 3,
    'Pospeševanje privlači cenovno občutljive kupce, ki pogosto menjajo znamke, zato prekomerna raba zmanjša zvestobo.'),
  Q('if9e0948876', 'Kaj je glavna prednost odnosov z javnostmi pred oglaševanjem?', [
    'Popoln nadzor nad tem, kaj in kdaj bo objavljeno',
    'Večja kredibilnost sporočila ob nižjih stroških',
    'Možnost poljubnega ponavljanja objav',
    'Takojšen nakup, ki ga sprožijo'], 1,
    'Sporočilo posredujejo novinarji ali mnenjski voditelji, zato je verodostojnejše, stroški pa so nižji. Slabost je pomanjkanje nadzora.'),
  Q('ie1415fa73b', 'Kaj je značilna slabost odnosov z javnostmi?', [
    'Visoki stroški zakupa medijskega prostora',
    'Mediji sami odločijo, ali in kako bodo objavili',
    'Sporočilo je za javnost manj verodostojno kot oglas',
    'Z njimi ni mogoče doseči inovatorjev'], 1,
    'Podjetje nima nadzora nad objavo. Dodatne slabosti so slaba koordinacija z drugimi oddelki in omejeno ponavljanje.'),
];

/* ------------------------------------------------ osebna prodaja, neposredno, od ust do ust, interaktivno ------------------------------------------------ */
const osebno = [
  Q('id128a49d85', 'Kdaj je osebna prodaja posebej pomembna?', [
    'Pri cenenih izdelkih vsakdanje rabe v samopostrežbi',
    'Kadar želimo z enim sporočilom doseči čim več ljudi',
    'Kadar je ciljni trg zelo velik in geografsko razpršen',
    'Pri zapletenih, dragih ali redko kupljenih izdelkih'], 3,
    'Osebni stik omogoča prilagajanje in razlago, kar je vredno pri zapletenih in dragih nakupih ter pri storitvah.'),
  Q('i6237063504', 'Kaj zavzema največji del procesa v k porabniku usmerjenem (novem) modelu prodaje?', [
    'Predstavitev lastnosti in koristi izdelka',
    'Zaključevanje prodaje in pridobitev potrditve',
    'Ustvarjanje zaupanja s kupcem',
    'Ugotavljanje potreb in želja kupca'], 2,
    'V novem modelu ustvarjanje zaupanja zavzema največji delež, sledijo ugotavljanje potreb (30 %), predstavitev (20 %) in zaključek (10 %).'),
  Q('i19831bdb4b', 'Prodajalka na blagajni samopostrežne trgovine kupcu pove, kje so baterije. Katera raven osebne prodaje je to?', [
    'Izvajanje transakcij (rutinska prodaja)',
    'Ustvarjalno (svetovalno) prodajanje',
    'Akviziterstvo (prodaja od vrat do vrat)',
    'Buzz trženje na prodajnem mestu'], 0,
    'Rutinska prodaja zahteva učinkovitost in pripravljenost pomagati, ne pa ustvarjalnosti in psihologije prodaje.'),
  Q('ib9fd681fde', 'Kaj je temelj učinkovitega neposrednega trženja?', [
    'Dobra baza podatkov o posameznih porabnikih',
    'Čim večji doseg v množičnih medijih',
    'Sodelovanje z mnenjskimi voditelji',
    'Intenzivna distribucija prek trgovcev'], 0,
    'Neposredno trženje nagovarja natančno izbrane posameznike, kar omogočajo baze z geografskimi, demografskimi, psihografskimi in vedenjskimi podatki.'),
  Q('i7bc3e482f3', 'Katera je najstarejša oblika neposrednega trženja?', [
    'Kataloško trženje',
    'Trženje po telefonu',
    'Akviziterstvo',
    'Odzivno oglaševanje'], 2,
    'Akviziterstvo, pri katerem prodajalci osebno poiščejo in nagovorijo možne kupce, je prvotna oblika neposrednega trženja.'),
  Q('ibcf0a4bb65', 'Kam uvrščamo televizijski infooglas s telefonsko številko za takojšnje naročilo?', [
    'Med neposredno trženje po televiziji',
    'Med odnose z javnostmi in mediji',
    'Med gverilsko trženje na televiziji',
    'Med pospeševanje prodaje posrednikom'], 0,
    'Odzivno oglaševanje (kratki oglasi in dolgi infooglasi) ter nakupovalni programi so oblike neposrednega trženja po televiziji.'),
  Q('iffcdcefb1f', 'Kaj je značilna slabost neposrednega trženja?', [
    'Visoki stroški na doseženega kupca v primerjavi z množičnimi mediji',
    'Vsiljivost, ki pri porabnikih vzbudi odpor',
    'Nezmožnost ciljanja posameznih porabnikov',
    'Odsotnost takojšnjega odziva'], 1,
    'Moteče in agresivno nagovarjanje lahko vzbudi odpor. Sicer je neposredno trženje ciljno usmerjeno in stroškovno učinkovito.'),
  Q('i0ed25071e5', 'Proizvajalec slušalk pred uvedbo povabi 30 vplivnih glasbenikov, da jih preizkusijo in o njih pripovedujejo znancem. Katera oblika je to?', [
    'Virusno trženje',
    'Gverilsko trženje',
    'Buzz trženje',
    'Akviziterstvo'], 2,
    'Buzz trženje uporablja dogodek ali predstavitev za manjšo skupino agentov, ki nato širijo glas med ljudmi.'),
  Q('ibff33326a8', 'Mlado podjetje z zelo majhnim proračunom ponoči na pločniku izriše domiselno 3D-poslikavo s svojo znamko. Katera oblika je to?', [
    'Gverilsko trženje',
    'Buzz trženje',
    'Neposredno trženje po pošti',
    'Oglaševanje nad črto'], 0,
    'Gverilsko trženje doseže običajne cilje z nekonvencionalnimi, kreativnimi prijemi ob majhnih sredstvih.'),
  Q('i0514b846e6', 'Od česa je odvisen uspeh virusnega trženja?', [
    'Od višine zakupljenega medijskega prostora na TV',
    'Od števila trgovskih posrednikov na tržni poti',
    'Od števila posredovanj sporočila med uporabniki',
    'Od natančnosti in velikosti baze podatkov o kupcih'], 2,
    'Virusno trženje izkoristi komunikacijo med porabniki, zato je uspeh odvisen od tega, kolikokrat sporočilo posredujejo naprej.'),
  Q('ib8e70bc62b', 'Katera trditev o interaktivnem trženju drži?', [
    'Vsi digitalni mediji so po svoji naravi tudi interaktivni',
    'Vsi interaktivni mediji so po svoji naravi tudi digitalni',
    'Ni vsak digitalni medij interaktiven, ni vsak interaktivni digitalen',
    'Interaktivno trženje je le drugo ime za spletno oglaševanje'], 2,
    'Interaktivnost in digitalnost se prekrivata, a nista isto: digitalni oglasni pano je lahko enosmeren, pogovor v trgovini pa interaktiven.'),
  Q('ifecfaafe77', 'Kam uvrščamo mobilno trženje?', [
    'Med interaktivno trženje',
    'Med odnose z javnostmi',
    'Med pospeševanje prodaje posrednikom',
    'Med akviziterstvo'], 0,
    'Mobilno trženje in spletne skupnosti sta pomembni obliki interaktivnega trženja.'),
  Q('i6ce6e78716', 'Spletna stran znamke Sončnica ima 50 000 všečkov. Kaj iz tega sledi za interaktivno trženje?', [
    'Odnos je s tem vzpostavljen, nadaljnje delo ni potrebno',
    'Všečki so le začetek, vrednost nastane z vodenjem dialoga',
    'Všečki so zanesljivo merilo zvestobe kupcev',
    'Število všečkov določa zgornjo mejo cene'], 1,
    'Všečki kažejo pripravljenost na sodelovanje. Za zvestobo mora podjetje aktivno voditi pogovor in poglabljati odnos.'),
  Q('ib4bac8daf8', 'Kaj velja za trženje od ust do ust?', [
    'Obsega le ustno izmenjavo mnenj, ne pa izmenjave na spletu',
    'Je plačana oblika neosebnega komuniciranja za znanega naročnika',
    'Ga podjetje ne more upravljati, ker poteka med porabniki',
    'Zajema ustno, pisno in elektronsko izmenjavo mnenj o izkušnjah'], 3,
    'Gre za vsakršno izmenjavo mnenj o izkušnjah, tudi na spletu. Podjetja ga morajo aktivno upravljati, ker se mnenja širijo hitro.'),
  Q('ia29453fdb0', 'Kaj pomeni integrirano trženjsko komuniciranje?', [
    'Uporabo enega samega orodja za vse ciljne skupine',
    'Prenos vseh komunikacijskih nalog na zunanjo agencijo',
    'Usklajenost vseh orodij in sporočil v enotno sporočilo',
    'Komuniciranje izključno prek spletnih in mobilnih kanalov'], 2,
    'Integrirano komuniciranje uskladi vsa orodja, da porabnik iz različnih virov prejme jasno in skladno sporočilo.'),
  Q('id7f2bd2507', 'Kaj v komunikacijskem procesu pomeni šum?', [
    'Prejemnikov odziv, ki ga pošlje nazaj pošiljatelju',
    'Pretvorbo pošiljateljeve zamisli v besede in slike',
    'Medij ali kanal, po katerem sporočilo potuje do prejemnika',
    'Nenačrtovane motnje, ki popačijo ali prekrijejo sporočilo'], 3,
    'Šum so motnje med prenosom (na primer množica konkurenčnih oglasov). Pretvorba zamisli v znake je kodiranje.'),
];

/* ------------------------------------------------ računske: cena, prag pokritja, elastičnost ------------------------------------------------ */
const racCena = [
  Q('ia12d9f4ec9', 'Strošek izdelave lesene igrače je 16 € na kos. Proizvajalec uporabi pribitek 25 % na stroške. Kolikšna je prodajna cena?', [
    '20,00 €', '21,33 €', '4,00 €', '16,25 €'], 0,
    'P = c · (1 + p) = 16 · 1,25 = 20,00 €. 21,33 € bi dobili, če bi 25 % razumeli kot delež v prodajni ceni (16 / 0,75).'),
  Q('ifdd7cda999', 'Strošek na enoto je 24 €. Podjetje želi, da dobiček predstavlja 20 % prodajne cene (pribitek na prodajno ceno). Kolikšna je cena?', [
    '28,80 €', '30,00 €', '26,00 €', '44,00 €'], 1,
    'P = c / (1 − m) = 24 / 0,8 = 30,00 €. 28,80 € je napačen izračun s pribitkom na stroške (24 · 1,2).'),
  Q('i2c3195c89f', 'Kolesarska delavnica ima mesečne stalne stroške 9 000 €. Servis prodaja po 60 €, spremenljivi stroški (material) so 15 € na servis. Koliko servisov mesečno mora opraviti za prag pokritja?', [
    '150', '120', '200', '600'], 2,
    'Q₀ = F / (P − v) = 9 000 / (60 − 15) = 9 000 / 45 = 200 servisov. 150 dobimo, če pozabimo odšteti spremenljive stroške (9 000 / 60).'),
  Q('i027b9be6df', 'Podjetje ima letne stalne stroške 120 000 €, cena izdelka je 50 €, spremenljivi stroški 30 € na kos. Koliko kosov mora prodati za dobiček 40 000 €?', [
    '6 000', '3 200', '2 000', '8 000'], 3,
    'Q = (F + D) / (P − v) = (120 000 + 40 000) / 20 = 8 000 kosov. 6 000 je le prag pokritja brez dobička.'),
  Q('ia91bf749c5', 'Stalni stroški so 72 000 €, cena 40 € in spremenljivi stroški 22 € na enoto. Kolikšen je prag pokritja v prihodku?', [
    '72 000 €', '160 000 €', '130 909 €', '4 000 €'], 1,
    'Q₀ = 72 000 / (40 − 22) = 4 000 enot; prihodek = 4 000 · 40 = 160 000 €. 4 000 je količina, ne prihodek.'),
  Q('i52bdddf32d', 'Strošek na enoto je 12 €. Podjetje je vložilo 300 000 €, želi 10-odstotno donosnost naložbe in pričakuje prodajo 15 000 enot. Kolikšna je cena po metodi ciljnega donosa?', [
    '14,00 €', '13,20 €', '32,00 €', '12,20 €'], 0,
    'P = c + r · I / Q = 12 + 0,10 · 300 000 / 15 000 = 12 + 2 = 14,00 €. 13,20 € je napačen pribitek 10 % na stroške.'),
  Q('i122d05e7e8', 'Plavalni klub zviša ceno mesečne vadbe s 50 € na 55 €, število vpisanih otrok pa pade z 200 na 170. Kolikšen je koeficient cenovne elastičnosti (odstotne spremembe računaj glede na začetno vrednost)?', [
    '−0,67', '−1,00', '−1,50', '−6,00'], 2,
    'Količina −15 % (30/200), cena +10 % (5/50); E = −15 / 10 = −1,50. Povpraševanje je elastično.'),
  Q('i3f8e80619f', 'Plavalni klub zviša ceno s 50 € na 55 €, vpisanih otrok pa je namesto 200 le še 170. Kaj se zgodi s prihodkom?', [
    'Poveča se za 650 €',
    'Ostane enak, 10 000 €',
    'Zmanjša se za 1 500 €',
    'Zmanjša se za 650 €'], 3,
    'Prej 50 · 200 = 10 000 €, potem 55 · 170 = 9 350 €, torej −650 €. Pri elastičnem povpraševanju zvišanje cene zmanjša prihodek.'),
  Q('i90f31371f1', 'Cena kave v lokalu se zniža z 2,00 € na 1,80 €, dnevna prodaja pa naraste s 400 na 420 skodelic. Kako je povpraševanje elastično (odstotne spremembe glede na začetno vrednost)?', [
    'Elastično, E = −2,0',
    'Neelastično, E = −0,5',
    'Enotsko elastično, E = −1,0',
    'Neelastično, E = −0,05'], 1,
    'Količina +5 % (20/400), cena −10 % (0,20/2,00); E = 5 / (−10) = −0,5. |E| < 1, zato znižanje cene zmanjša prihodek (800 € na 756 €).'),
  Q('ifcd34895b0', 'Proizvajalec prodaja trgovcu na debelo po 20 €. Trgovec na debelo doda 10 % na nabavno ceno, trgovec na drobno pa 30 % na svojo nabavno ceno. Kolikšna je končna cena brez DDV?', [
    '28,00 €', '28,60 €', '26,00 €', '27,50 €'], 1,
    '20 · 1,10 = 22 €; 22 · 1,30 = 28,60 €. 28,00 € dobimo, če pribitka napačno seštejemo (20 · 1,40).'),
  Q('i36abe30c00', 'Podjetje je imelo lani 1 500 000 € prodaje in za oglaševanje nameni 4 % prodaje. Kolikšen je proračun in po kateri metodi je določen?', [
    '60 000 €, metoda deleža od prodaje',
    '6 000 €, metoda deleža od prodaje',
    '60 000 €, metoda ciljev in nalog',
    '375 000 €, metoda razpoložljivih sredstev'], 0,
    '0,04 · 1 500 000 = 60 000 €. Odstotek prodaje je metoda deleža od prodaje.'),
  Q('i898c5c9a88', 'Ciljna skupina kampanje šteje 80 000 ljudi. Kampanja doseže 45 % ciljne skupine, povprečna frekvenca je 3. Koliko je skupaj izpostavitev?', [
    '36 000', '240 000', '108 000', '135'], 2,
    'Doseženih je 0,45 · 80 000 = 36 000 ljudi; vsak je v povprečju videl oglas 3-krat: 108 000 izpostavitev. 36 000 je le doseg.'),
];

/* ------------------------------------------------ kartice ------------------------------------------------ */
const karticeZciCena = [
  ['Stopnje ŽCI', 'Uvajanje, rast, zrelost, upadanje. Najdlje traja zrelost, na njej je večina izdelkov.'],
  ['Dobiček v ŽCI', 'Pri uvajanju majhen ali izguba, raste v rasti, praviloma največji v zrelosti, nato pada.'],
  ['Strategije uvajanja', 'Cena × komuniciranje: hitro ali počasno posnemanje smetane (visoka cena), hitro ali počasno prodiranje (nizka cena).'],
  ['Strategije zrelosti', 'Sprememba trga (več uporabnikov, večja poraba), sprememba izdelka (tudi embalaža), sprememba spleta.'],
  ['Strategije upadanja', 'Umik s trga ali zmanjšanje števila ponujenih različic.'],
  ['Kritike ŽCI', 'Težko določiti stopnjo; ŽCI je pogosto posledica trženjskih odločitev; zanemarja dogajanje na trgu.'],
  ['Štiri vrste inovacij', 'Izdelčna, procesna, trženjska, organizacijska.'],
  ['8 stopenj razvoja novega izdelka', 'Zamisli, ocena zamisli, koncept, trženjska strategija, poslovna analiza, razvoj izdelka, preverjanje na trgu, uvedba.'],
  ['Dizajnersko razmišljanje', 'Inspiracija, udejanjanje (ideacija), implementacija.'],
  ['Odprto inoviranje', 'Chesbrough: pritok in odtok znanja, vključevanje zunanjih partnerjev v inoviranje.'],
  ['Rogersove kategorije sprejemnikov', 'Inovatorji 2,5 %, zgodnji sprejemniki 13,5 %, zgodnja večina 34 %, pozna večina 34 %, zamudniki 16 %.'],
  ['Meje cene', 'Zgornja: porabnikovo zaznavanje vrednosti. Spodnja: stroški.'],
  ['Interval pričakovane cene', 'Razpon, ki se porabniku zdi ustrezen; pod njim dvom o kakovosti.'],
  ['Dobra in dodana vrednost', 'Dobra: razmerje cena-kakovost (vsakodnevno nizke cene). Dodana: več koristi upraviči višjo ceno.'],
  ['Pribitek na stroške / na ceno', 'P = c · (1 + p). P = c / (1 − m).'],
  ['Prag pokritja', 'Q₀ = F / (P − v). Za dobiček D: (F + D) / (P − v).'],
  ['Cenovna elastičnost', 'E = %ΔQ / %ΔP. |E| > 1 elastično (znižanje cene poveča prihodek), |E| < 1 neelastično.'],
  ['Cenovni cilji', 'Preživetje, maks. tekočega dobička, maks. tržnega deleža, zadržanje porabnika.'],
  ['Razločevalne cene', 'Različne cene glede na segment, lokacijo ali čas; prihodkovni management.'],
  ['Strateške in taktične cene', 'Strateška = redna, objavljena. Taktična = znižana, za proste zmogljivosti v zadnjem hipu.'],
];

const karticePotiKom = [
  ['Tržna pot in oskrbna veriga', 'Tržna pot: od proizvajalca do porabnika. Oskrbna veriga: širša, vključuje še dobavitelje.'],
  ['Ravni tržnih poti', 'Ničelna = neposredna; ena (trgovec na drobno), dve (+ na debelo), tri (+ agent).'],
  ['Trgovci, zastopniki, olajševalci', 'Trgovci: lastništvo, marža. Zastopniki: brez lastništva, provizija. Olajševalci: ne podaljšajo poti.'],
  ['Intenzivnost distribucije', 'Intenzivna (čim več posrednikov), selektivna (zmerno), ekskluzivna (en z izključno pravico).'],
  ['Načrtovanje tržnih poti', 'Želje porabnikov, cilji in omejitve, izbirne možnosti, ocena (ekonomski kriteriji, kontrola in prilagodljivost).'],
  ['Navpični tržni sistemi', 'Korporacijski (eno lastništvo), pogodbeni (franšiza), administrativni (moč in velikost).'],
  ['Hibridne tržne poti', 'Več poti hkrati: večja pokritost, nižji stroški; slabost spori in težji nadzor.'],
  ['Izumiranje posrednikov', 'Neposredna prodaja ali zamenjava s spletnimi posredniki; največ v turizmu, bančništvu, letalstvu.'],
  ['Splet trženjskega komuniciranja', 'Oglaševanje, pospeševanje prodaje, odnosi z javnostmi, osebna prodaja, neposredno trženje, od ust do ust, interaktivno.'],
  ['AIDA', 'Pozornost, zanimanje, želja, dejanje (spoznavna, čustvena, vedenjska stopnja).'],
  ['Oglaševanje', 'Plačana, neosebna predstavitev za znanega naročnika prek medijev.'],
  ['Metode oglaševalskega proračuna', 'Razpoložljiva sredstva, delež od prodaje, primerjava s konkurenti, cilji in naloge.'],
  ['Doseg, frekvenca, vpliv', 'Doseg: delež ciljne skupine, izpostavljen vsaj enkrat. Frekvenca: kolikokrat v povprečju. Vpliv: kakovost izpostavitve.'],
  ['Pozivi v sporočilu', 'Razumski, čustveni, moralni (pozitivni ali negativni).'],
  ['Pospeševanje prodaje', 'Kratkoročne spodbude; za porabnike (cenovna, necenovna), posrednike, prodajno osebje.'],
  ['Odnosi z javnostmi', 'Prednosti: kredibilnost, nizki stroški. Slabosti: ni nadzora, slaba koordinacija.'],
  ['Nov model osebne prodaje', 'Zaupanje (največ, 40 %), potrebe 30 %, predstavitev 20 %, zaključek 10 %.'],
  ['Neposredno trženje', 'Natančno izbrani posamezniki, takojšen odziv; temelj so baze podatkov; najstarejša oblika akviziterstvo.'],
  ['Oblike trženja od ust do ust', 'Virusno, buzz, gverilsko, prek družabnih omrežij.'],
  ['Interaktivno trženje', 'Interakcija podjetje-porabnik prek omrežij; mobilno trženje; ni vsak digitalni medij interaktiven.'],
];

module.exports = {
  decks: [
    { id: 'trz-zci-novi', name: 'Življenjski cikel izdelka in razvoj novih izdelkov', calc: false, questions: zci },
    { id: 'trz-cena', name: 'Cena: meje, metode in elastičnost', calc: false, questions: cena },
    { id: 'trz-cenovne-strategije', name: 'Cenovne strategije', calc: false, questions: strategije },
    { id: 'trz-trzne-poti', name: 'Tržne poti', calc: false, questions: poti },
    { id: 'trz-komuniciranje', name: 'Trženjsko komuniciranje: oglaševanje, pospeševanje prodaje, odnosi z javnostmi', calc: false, questions: komunikacija },
    { id: 'trz-komuniciranje-neposredno', name: 'Osebna prodaja, neposredno, od ust do ust in interaktivno trženje', calc: false, questions: osebno },
    { id: 'trz-rac-cena', name: 'Računske naloge: cena, elastičnost in proračun komuniciranja', calc: true, questions: racCena },
  ],
  cards: [
    { id: 'trz-c-4', name: 'ŽCI, novi izdelki in cena', cards: karticeZciCena },
    { id: 'trz-c-5', name: 'Tržne poti in trženjsko komuniciranje', cards: karticePotiKom },
  ],
};
