/* Dopolnitev (8. 12. 2026): lastna vsebina po temah. id vprašanja je stalen (CLAUDE.md). */
/* Management proizvodnih in storitvenih procesov - vprašanja za izpit (sistem planiranja, mesečno in operativno
   planiranje, zaloge, MRP, terminiranje, projekti, kakovost). Lastni scenariji in številke; računske rešitve
   preračunane s preveri.py. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* ------------------------------------------------ sistem planiranja ------------------------------------------------ */
const sistem = [
  Q('i578b142d47', 'Po čem se poleg planskega horizonta razlikujejo dolgoročni, srednjeročni in kratkoročni plan izdelave?', [
    'Samo po tem, kateri oddelek plan pripravi in kdo ga potrdi',
    'Po časovni enoti, planski frekvenci in stopnji agregiranosti',
    'Po tem, ali vsebujejo napoved povpraševanja ali ne',
    'Po valuti, v kateri so izraženi stroški posameznega plana'], 1,
    'Plani se razlikujejo po horizontu, časovni enoti (leto, mesec, teden), pogostosti planiranja in podrobnosti. Bolj dolgoročni plani so bolj agregirani.'),
  Q('iccd9edeef8', 'Proizvajalec pohištva se odloča, ali bo čez tri leta zgradil nov obrat v drugi regiji. Na kateri ravni planiranja je ta odločitev?', [
    'Pri operativnem planiranju izdelave po tednih',
    'Pri mesečnem planiranju izdelave za družine proizvodov',
    'Pri dolgoročnem planiranju zmogljivosti',
    'Pri planiranju potreb po materialih in komponentah'], 2,
    'Obrati, oprema in lokacija so fiksne zmogljivosti, ki jih planiramo dolgoročno, za več let vnaprej.'),
  Q('i57bbcdd140', 'Kaj je skupni cilj vseh ravni planiranja izdelave?', [
    'Uskladiti potrebno zmogljivost z razpoložljivo zmogljivostjo',
    'Zagotoviti čim višje zaloge dokončanih proizvodov v vseh obdobjih',
    'Čim bolj natančno napovedati povpraševanje za vsak posamezen dan',
    'Zmanjšati število zaposlenih na najmanjšo možno raven'], 0,
    'Potrebna zmogljivost izhaja iz povpraševanja, razpoložljiva iz naših odločitev; na vsaki ravni ju usklajujemo z drugačno podrobnostjo.'),
  Q('ibf12171b0c', 'Katera raven planiranja določa, koliko kosov posameznega modela bo dokončanih v določenem tednu?', [
    'Mesečno planiranje izdelave',
    'Dolgoročno planiranje fiksnih zmogljivosti',
    'Terminiranje izdelavnih aktivnosti',
    'Operativno planiranje izdelave'], 3,
    'Operativni plan je izražen v specifičnih modelih, količinah in terminih, praviloma po tednih.'),
  Q('i49be6e826c', 'Katera trditev o stopnji agregiranosti planov je pravilna?', [
    'Bolj kot je plan kratkoročen, bolj je agregiran',
    'Bolj kot je plan dolgoročen, bolj je agregiran',
    'Vsi plani so izraženi v enakih enotah kot operativni plan',
    'Agregiranost je odvisna samo od velikosti podjetja'], 1,
    'Dolgoročni plani obravnavajo skupine proizvodov in zmogljivosti v celoti, kratkoročni pa posamezne modele in naloge.'),
  Q('i09bd0caad8', 'Kaj pomeni lansiranje nalogov v sistemu planiranja in kontrole izdelave?', [
    'Pripravo dolgoročne napovedi povpraševanja za novo družino proizvodov',
    'Izbiro dobavitelja na podlagi primerjave ponudb',
    'Prehod od planov k izvedbi, ko sprožimo izdelavne aktivnosti',
    'Določanje proizvodnega programa z linearnim programiranjem'], 2,
    'Z lansiranjem sprožimo izvedbo; nato spremljamo, ali izdelava sledi planu (kontrola).'),
  Q('i72a5af0675', 'Katero predvidevanje povpraševanja je vložek za mesečno planiranje izdelave?', [
    'Dolgoročno predvidevanje za celotno življenjsko dobo opreme',
    'Kratkoročno predvidevanje po dnevih za posamezne modele',
    'Predvidevanje, ki temelji samo na že sprejetih naročilih',
    'Srednjeročno predvidevanje po mesecih, ki zajame sezonsko komponento'], 3,
    'Mesečni plan sega približno leto naprej in odgovarja predvsem na sezonska nihanja, zato potrebuje srednjeročne mesečne napovedi.'),
  Q('i88d5700def', 'Kaj določa strateški plan, ki je izhodišče planiranja izdelave?', [
    'Zaporedje nalogov na posameznih strojih v naslednjem tednu',
    'Izdelke, kupce, trge in konkurenčne prednosti podjetja',
    'Količine in termine lansiranja nalogov za vse komponente',
    'Število nadur v posameznem mesecu prihodnjega leta'], 1,
    'Strateški plan postavi okvir (izdelki, kupci, trgi, konkurenčne prednosti), ki ga nižji plani razčlenijo.'),
  Q('i43d4262460', 'Kje v hierarhiji planiranja izvajamo podrobno planiranje zmogljivosti vseh resursov?', [
    'Na ravni planiranja potreb po materialih, na podlagi plana lansiranja nalogov',
    'Na ravni dolgoročnega planiranja, na podlagi scenarijev razvoja trga',
    'Na ravni mesečnega planiranja, na podlagi družin proizvodov',
    'Pri izbiri lokacije, na podlagi tehtanih dejavnikov'], 0,
    'Podrobno planiranje zmogljivosti izhaja iz MRP (plan lansiranja nalogov komponent); grobo planiranje izhaja iz operativnega plana.'),
  Q('i7355a7e8e8', 'Proizvajalec vrtne opreme se odloča, koliko delavcev za določen čas bo zaposlil za pomladansko sezono. Na kateri ravni planiranja je ta odločitev?', [
    'Pri dolgoročnem planiranju fiksnih zmogljivosti',
    'Pri terminiranju izdelavnih aktivnosti',
    'Pri mesečnem planiranju izdelave',
    'Pri planiranju potreb po materialih'], 2,
    'Število zaposlenih v sezoni in izven nje je značilna odločitev srednjeročnega (mesečnega) plana.'),
];

/* ------------------------------------------------ mesečno planiranje ------------------------------------------------ */
const mesecno = [
  Q('ic9dabe9124', 'Kaj je osnovni problem, ki ga rešujemo z mesečnim planiranjem izdelave?', [
    'Izbira lokacije za novo regionalno skladišče',
    'Določanje zaporedja nalogov na ozkem grlu',
    'Izračun neto potreb po komponentah po tednih',
    'Usklajevanje izdelave s sezonskimi nihanji'], 3,
    'Na srednji rok fiksnih zmogljivosti ne moremo spreminjati, zato se na sezonska nihanja odzovemo z načini kratkoročnega prilagajanja.'),
  Q('i5429c86bd5', 'Kateri ukrep spada med izravnavanje prodaje in ne med prilagajanje izdelave?', [
    'Zaposlovanje honorarnih delavcev v konici',
    'Nižje cene izven sezone (diferenciacija cen)',
    'Večji nakupi pri kooperantih v konici',
    'Akumuliranje zalog v mesecih z nizkim povpraševanjem'], 1,
    'Z diferenciacijo cen vplivamo na povpraševanje in zmanjšamo sezonska nihanja; ostali ukrepi prilagajajo zmogljivost.'),
  Q('i07dd7432ea', 'Kateri ukrep NI način kratkoročnega prilagajanja zmogljivosti izdelave?', [
    'Nadure in skrajšani delovni čas',
    'Spreminjanje obsega nakupov pri kooperantih',
    'Gradnja dodatne proizvodne hale',
    'Proizvodnja na zalogo'], 2,
    'Nova hala je sprememba fiksnih zmogljivosti, ki je na srednji rok ne moremo izvesti.'),
  Q('icd85ac1ea2', 'Kaj je značilno za strategijo sledenja (lovljenja) povpraševanju?', [
    'Obseg izdelave sledi povpraševanju s spreminjanjem števila zaposlenih',
    'Stalno število zaposlenih in visoke sezonske zaloge',
    'Popolna izkoriščenost fiksnih zmogljivosti v vseh mesecih',
    'Povpraševanje v konici pokrijemo samo z odlogi dobave'], 0,
    'Pri sledenju ni sezonskih zalog; število zaposlenih niha, fiksne zmogljivosti pa so polno izkoriščene le v konici.'),
  Q('iec9b6d0079', 'Kdaj je strategija enakomerne proizvodnje primernejša od sledenja?', [
    'Ko je delo rutinsko in ga lahko opravi vsak brez usposabljanja',
    'Ko gre za storitev, ki je ne moremo shraniti v zalogo',
    'Ko so stroški zaposlovanja in odpuščanja zelo nizki',
    'Ko je delo zahtevno, usposabljanje dolgo, zaposlovanje pa drago'], 3,
    'Pri enakomerni proizvodnji je število zaposlenih stalno, zato se izognemo dragemu zaposlovanju in usposabljanju; nihanja pokrijemo z zalogami.'),
  Q('i24a17376c9', 'Zakaj so v storitvah ukrepi za izravnavanje povpraševanja posebej pomembni?', [
    'Ker storitve nimajo sezonskih nihanj',
    'Ker storitev ne moremo izdelati vnaprej in shraniti v zalogo',
    'Ker so v storitvah stroški zaposlovanja vedno višji kot v industriji',
    'Ker storitvena podjetja ne smejo uporabljati nadur'], 1,
    'Brez možnosti zalog ostanejo za prilagajanje le zmogljivost (ljudje) in vplivanje na povpraševanje.'),
  Q('i353aed4979', 'Kaj velja za metodo »poskusi in popravi« pri mesečnem planiranju?', [
    'Vedno najde optimalni plan, ker preizkusi vse kombinacije',
    'Uporabna je samo za eno družino proizvodov in en mesec',
    'Je enostavna, a ne zagotavlja optimuma, ker ovrednotimo le nekaj pristopov',
    'Temelji na reševanju sistema linearnih enačb za vse mesece hkrati'], 2,
    'Ovrednotimo stroške nekaj čistih in kombiniranih pristopov in izberemo najcenejšega; rešitev je dobra, ne nujno optimalna.'),
  Q('i46305a2d7a', 'Kaj je kombinirani pristop k mesečnemu planiranju?', [
    'Delno sezonske zaloge, delno višja proizvodnja v konici',
    'Uporaba dveh napovedi povpraševanja hkrati in izbira povprečja',
    'Planiranje po mesecih za en izdelek in po tednih za drugega',
    'Prenos celotne proizvodnje v konici na kooperante'], 0,
    'Kombinirani pristop združi elemente čistih pristopov, npr. nižjo enakomerno proizvodnjo z akumuliranjem zalog in višjo proizvodnjo v sezoni.'),
  Q('i952931e25b', 'V kakšnih enotah praviloma izražamo obseg proizvodnje v mesečnem planu?', [
    'Za vsak model posebej v kosih in po posameznih dnevih',
    'Samo v urah dela na vsakem posameznem stroju v oddelku',
    'Samo v številu proizvodnih in nabavnih nalogov',
    'Agregatno (vrednostno ali v pogojnih enotah) za družine'], 3,
    'Mesečni plan ni specifičen po modelih; različne proizvode združimo v družine in jih izrazimo s skupnim imenovalcem.'),
  Q('ic77d5db68a', 'Kateri trije elementi sestavljajo model linearnega programiranja?', [
    'Napoved, varnostna zaloga in raven storitve',
    'Odločitvene spremenljivke, ciljna funkcija in omejitve',
    'Kosovnica, operativni plan in stanje zalog',
    'Kritična pot, časovna rezerva in naklon stroškov'], 1,
    'Odločitvene spremenljivke so pod našo kontrolo, ciljno funkcijo maksimiramo ali minimiziramo, omejitve določijo območje možnih rešitev.'),
  Q('i4722937f51', 'Pri dveh izdelkih in eni sami ozki omejitvi (ozko grlo) ima pri določanju proizvodnega programa prednost izdelek z najvišjim:', [
    'prispevkom h kritju na kos izdelka',
    'prodajno ceno na kos izdelka',
    'prispevkom na enoto časa ozkega grla',
    'povpraševanjem v planskem obdobju'], 2,
    'Omejen je čas ozkega grla, zato štejemo, koliko prispevka ustvari ena minuta (ura) tega resursa.'),
  Q('if061624a11', 'Kaj se pri strategiji enakomerne proizvodnje zgodi v mesecih, ko je povpraševanje nižje od proizvodnje?', [
    'Podjetje začasno odpusti del delavcev',
    'Podjetje akumulira zaloge, ki jih bo črpalo v konici',
    'Podjetje zmanjša obseg proizvodnje na raven povpraševanja',
    'Podjetje poveča nakupe pri kooperantih'], 1,
    'Proizvodnja je enaka v vseh mesecih; razliko izven sezone shranimo v sezonske zaloge.'),
];

/* ------------------------------------------------ operativno planiranje ------------------------------------------------ */
const operativno = [
  Q('i19503c6386', 'Zakaj na podlagi mesečnega plana ne moremo neposredno nabavljati materiala in terminirati operacij?', [
    'Ker vsebuje samo že sprejeta naročila',
    'Ker je izražen agregatno, ne po modelih',
    'Ker ne upošteva sezonskih nihanj',
    'Ker ga pripravlja samo prodajna funkcija'], 1,
    'Za nabavo in terminiranje potrebujemo specifične modele, količine in termine, ki jih določi operativni plan.'),
  Q('ia077aa7228', 'Kaj NI neposredna vloga operativnega plana?', [
    'Osnova za obljube dobavnih rokov in raven storitve',
    'Osnova za grobo planiranje zmogljivosti',
    'Izbira lokacije novega proizvodnega obrata',
    'Osnova za planiranje potreb po materialih'], 2,
    'Lokacija je dolgoročna odločitev. Operativni plan služi obljubam rokov, grobemu planiranju zmogljivosti in MRP.'),
  Q('icfa7403e87', 'Kaj pomeni kategorija »razpoložljivo za dobavo« v operativnem planu?', [
    'Zaloga in plan, ki še nista obljubljena nobenemu kupcu',
    'Celotna zaloga dokončanih izdelkov v skladišču ob koncu tedna',
    'Predvideno povpraševanje, zmanjšano za varnostno zalogo',
    'Razlika med razpoložljivo in potrebno zmogljivostjo ozkega grla'], 0,
    'RZD = trenutna zaloga + kumulativni operativni plan − kumulativna sprejeta naročila; omogoča realistične obljube dobavnih rokov.'),
  Q('i96d461fe28', 'Kaj je glavna prednost izdelave na zalogo?', [
    'Upoštevanje posebnih zahtev vsakega kupca',
    'Nizke zaloge dokončanih proizvodov',
    'Večja fleksibilnost pri spremembah izdelka',
    'Takojšnja dobava iz zaloge'], 3,
    'Povpraševanje pokrijemo iz zaloge standardnih izdelkov, zato kupcu ni treba čakati.'),
  Q('id38fadb73a', 'Kaj je prednost montaže po naročilu v primerjavi s čisto izdelavo po naročilu?', [
    'Krajši dobavni roki, ker so komponente pripravljene',
    'Ni več potrebe po napovedovanju povpraševanja',
    'Ni nobenih zalog komponent in dokončanih izdelkov',
    'Daljši, a zanesljivejši dobavni roki za vse kupce'], 0,
    'Del aktivnosti začnemo že po napovedi, montažo pa po naročilu; dobavni rok se skrajša, fleksibilnost ostane večja kot pri izdelavi na zalogo.'),
  Q('if63e6cb5f7', 'Kako izračunamo končno zalogo tedna v operativnem planu?', [
    'Operativni plan tedna minus sprejeta naročila prejšnjega tedna',
    'Začetna zaloga + operativni plan tedna − povpraševanje tedna',
    'Trenutna zaloga + kumulativni plan − kumulativna naročila',
    'Povprečje začetne zaloge in operativnega plana'], 1,
    'Od začetne zaloge in izdelave tedna odštejemo povpraševanje tedna (napoved ali naročila, če jih je več). Tretja možnost je formula za RZD.'),
  Q('ice33b7e8da', 'Kaj je grobo planiranje zmogljivosti?', [
    'Natančen izračun obremenitve vseh strojev na podlagi plana lansiranja komponent',
    'Izbor števila izmen za naslednjih pet let',
    'Hiter preizkus izvedljivosti operativnega plana na kritičnih resursih',
    'Določanje zaporedja nalogov po pravilu najkrajšega časa'], 2,
    'Z normativi izdelave na kritičnih resursih preverimo, ali je operativni plan izvedljiv; podrobno planiranje izhaja šele iz MRP.'),
  Q('i58a8c0e744', 'Grobo planiranje pokaže, da operativni plan v 6. tednu preseže zmogljivost lakirnice. Kateri odziv je ustrezen?', [
    'Ignoriramo, ker grobo planiranje ni zanesljivo',
    'Povečamo varnostno zalogo vhodnih materialov',
    'Skrajšamo planski horizont operativnega plana',
    'Del izdelave prestavimo v drug teden ali uvedemo nadure'], 3,
    'Neskladje rešimo s spremembo operativnega plana ali s spremembo zmogljivosti (nadure, dodatni delavci, kooperanti).'),
  Q('idf187a19de', 'Od česa je odvisna najmanjša dolžina planskega horizonta operativnega plana?', [
    'Od skupnega trajanja nabave in izdelave',
    'Od dolžine koledarskega in poslovnega leta',
    'Od števila zaposlenih v prodajni službi',
    'Od življenjske dobe proizvodne opreme'], 0,
    'Plan mora segati vsaj tako daleč, da lahko pravočasno sprožimo vse aktivnosti za izdelke, ki jih planiramo.'),
  Q('ie38a8dd3d7', 'Kaj je namen planskih obdobij (npr. zamrznjenih tednov) v operativnem planu?', [
    'Določijo, katere stroje bomo v teh tednih vzdrževali',
    'Stabilizirajo plan: bližnjih tednov ne spreminjamo',
    'Zagotovijo, da se operativni plan ujema z napovedjo v vsakem tednu',
    'Omogočijo, da prodaja sama spreminja plan brez usklajevanja'], 1,
    'Zaradi nabavnih in izdelavnih časov so spremembe v bližnjih tednih drage ali neizvedljive, zato jih omejimo.'),
  Q('i60229fc655', 'Kaj je planska frekvenca operativnega plana?', [
    'Najpogosteje eno leto, redkeje pol leta',
    'Najpogosteje četrtletje, včasih mesec',
    'Najpogosteje teden, lahko tudi dan',
    'Najpogosteje mesec, nikoli krajše'], 2,
    'Operativni plan je kratkoročen in podroben; običajno ga osvežujemo tedensko.'),
];

/* ------------------------------------------------ zaloge ------------------------------------------------ */
const zaloge = [
  Q('ia8ef27f5ad', 'Katera vrsta zaloge nastane zaradi nabave in proizvodnje v ekonomsko optimalnih količinah?', [
    'Varnostna zaloga',
    'Serijska zaloga',
    'Špekulativna zaloga',
    'Tranzitna zaloga'], 1,
    'Serijska zaloga je posledica ekonomij obsega: stroške naročanja ali priprave porazdelimo na več enot.'),
  Q('i11443cf855', 'Kako lahko trajno zmanjšamo serijsko zalogo, ne da bi povečali skupne stroške?', [
    'S povečanjem obsega varnostne zaloge',
    'S podaljšanjem dogovorjenega dobavnega roka',
    'Z nižjimi stroški naročanja ali priprave',
    'S povečanjem letnega povpraševanja'], 2,
    'Q_opt = √(2DS/V); serijska zaloga se zmanjša, ko se zniža S. Dobavni rok vpliva na TPN, ne na velikost naročila.'),
  Q('ic827cff83c', 'Kaj je pogoj za trajno zmanjšanje varnostne zaloge ob enaki ravni storitve?', [
    'Manjša variabilnost povpraševanja in dobav',
    'Večja količina vsakega posameznega naročila',
    'Prehod s kontinuiranega na periodični sistem',
    'Višji stroški naročanja in prevzema'], 0,
    'Varnostna zaloga ščiti pred negotovostjo; ko se ta zmanjša, potrebujemo manj VZ.'),
  Q('ic6322edc9f', 'Kateri strošek PADA, ko se povprečna zaloga povečuje?', [
    'Strošek investiranega kapitala',
    'Strošek zavarovanja zalog',
    'Strošek zastarevanja',
    'Strošek naročanja'], 3,
    'Z večjimi naročili naročamo redkeje, zato stroški naročanja padajo; ostali našteti stroški naraščajo z zalogo.'),
  Q('i30590e322a', 'Katera predpostavka NE velja za klasični model EOQ?', [
    'Povpraševanje je enakomerno in znano',
    'Nabavna cena se zniža pri večjih naročilih',
    'Celotno naročilo prispe naenkrat',
    'Strošek naročila je neodvisen od naročene količine'], 1,
    'Klasični EOQ predpostavlja stalno ceno; količinske popuste obravnava ločen model.'),
  Q('i32e116ed0b', 'Povpraševanje po izdelku se poveča za 4-krat, drugi podatki ostanejo enaki. Kaj se zgodi z ekonomsko optimalno količino naročila?', [
    'Poveča se za 4-krat, naročamo enako pogosto',
    'Ostane enaka, naročamo 4-krat pogosteje',
    'Poveča se za 2-krat, naročamo 2-krat pogosteje',
    'Zmanjša se za polovico, naročamo 8-krat pogosteje'], 2,
    'Q_opt raste s korenom iz D: √4 = 2. Ker je D 4-krat večji, Q pa 2-krat, je število naročil 2-krat večje.'),
  Q('i3aff546b82', 'Kaj se zgodi z optimalno količino naročila, če se povečajo letni stroški držanja enote v zalogi?', [
    'Q_opt se zmanjša, naročamo pogosteje',
    'Q_opt se poveča, naročamo redkeje',
    'Q_opt ostane enak, poveča se le TPN',
    'Q_opt se poveča, ker so stroški zalog del števca'], 0,
    'V je v imenovalcu formule Q_opt = √(2DS/V), zato večji V pomeni manjša, pogostejša naročila.'),
  Q('i4d1f0c2b67', 'Kaj velja za skupne stroške zalog in naročanja v bližini ekonomsko optimalne količine?', [
    'Že majhno odstopanje od Q_opt močno poveča skupne stroške',
    'Manjše odstopanje od Q_opt jih le malo poveča',
    'So neodvisni od količine posameznega naročila',
    'Pri Q_opt so stroški naročanja dvakrat večji od stroškov zalog'], 1,
    'Krivulja skupnih stroškov je okoli minimuma plitva; v optimumu sta stroška zalog in naročanja enaka.'),
  Q('if31bd0a460', 'V čem se model ekonomsko optimalne proizvodne serije razlikuje od klasičnega EOQ?', [
    'Upošteva količinske popuste, ki jih ponuja dobavitelj',
    'Upošteva stohastično in sezonsko povpraševanje',
    'Ne upošteva stroškov priprave opreme in linije',
    'Zaloga raste postopoma, ker hkrati poteka poraba'], 3,
    'Ker p > d in sočasno poteka poraba, je največja zaloga Q(1 − d/p) in ne Q.'),
  Q('ia99c83f5a3', 'Kaj je značilno za kontinuirani sistem spremljanja zalog pri stohastičnem povpraševanju?', [
    'Čas med naročili je stalen, količina se spreminja',
    'Zalogo pregledamo samo enkrat na mesec ali redkeje',
    'Količina je stalna, čas med naročili se spreminja',
    'Varnostna zaloga mora pokriti obdobje R + DR'], 2,
    'Naročimo vedno enako količino, ko zaloga pade na TPN; kdaj se to zgodi, je odvisno od hitrosti porabe.'),
  Q('i5a12f5499f', 'Kaj pokriva varnostna zaloga v kontinuiranem sistemu?', [
    'Nepričakovano višjo porabo v dobavnem roku',
    'Povprečno porabo v času med dvema naročiloma',
    'Celotno letno povpraševanje po artiklu',
    'Razliko med Q_opt in dejansko naročeno količino'], 0,
    'Izčrpanje grozi samo v dobavnem roku; VZ = z · σ_DR pokrije odstopanje porabe v DR nad povprečjem.'),
  Q('i8516b912ab', 'Kateri dejavnik poveča potrebno varnostno zalogo?', [
    'Nižji stroški izčrpanja zaloge',
    'Krajši in zanesljivejši dobavni roki',
    'Nižja želena raven storitve',
    'Večja variabilnost dobavnih rokov'], 3,
    'VZ je večja pri visokih stroških izčrpanja, nizkih stroških zaloge, variabilni porabi in dolgih ali variabilnih dobavnih rokih.'),
  Q('i19a16378ee', 'Zakaj periodični sistem za enako raven storitve potrebuje večjo varnostno zalogo kot kontinuirani?', [
    'Ker pri njem naročamo večje količine kot sicer',
    'Ker mora VZ ščititi obdobje R + DR, ne le DR',
    'Ker je dobavni rok pri periodičnem sistemu vedno daljši',
    'Ker periodični sistem ne upošteva standardnega odklona'], 1,
    'Med pregledi ne reagiramo na porabo, zato je obdobje negotovosti daljše in σ večji.'),
  Q('i561e188dbe', 'Kdaj je periodični sistem naročanja posebej primeren?', [
    'Ko pri enem dobavitelju naročamo več artiklov',
    'Ko gre za najdražje artikle iz skupine A',
    'Ko je povpraševanje popolnoma enakomerno in znano',
    'Ko želimo imeti čim manjšo varnostno zalogo'], 0,
    'Skupna naročila pri enem dobavitelju, skupen prevoz, manj administracije in predvidljiva obremenitev nabavnikov so prednosti periodičnega sistema.'),
  Q('ib528e5e4ca', 'Kako pri ABC razvrstitvi ravnamo z artikli skupine C?', [
    'Spremljamo jih neprekinjeno in natančno računamo EOQ',
    'Jih ne naročamo, dokler jih v skladišču ne zmanjka',
    'Spremljamo jih periodično, z nekaj več zaloge',
    'Za njih vedno uporabimo postopek MRP'], 2,
    'Artikli C imajo majhen delež vrednosti porabe; natančno spremljanje bi stalo več, kot prihrani manjša zaloga.'),
  Q('i45f432f952', 'Pekarna se odloča, koliko pirinih kruhov speče za en dan; neprodani kruh zavrže. Kateri model je primeren?', [
    'Klasični EOQ model s točko ponovnega naročila',
    'Model ekonomsko optimalne proizvodne serije',
    'Periodični sistem s ciljno zalogo',
    'Kolporterjev model (enkratno naročilo)'], 3,
    'Pri enkratnem naročilu za eno obdobje izberemo raven storitve C_i / (C_i + C_p) in iz nje količino.'),
];

/* ------------------------------------------------ MRP ------------------------------------------------ */
const mrp = [
  Q('ia383340701', 'Zakaj povpraševanja po komponentah ne napovedujemo neodvisno?', [
    'Ker je povpraševanje po komponentah vedno enakomerno',
    'Ker ga lahko izračunamo iz plana končnih proizvodov in kosovnice',
    'Ker komponent nikoli ne prodajamo kot rezervne dele',
    'Ker so komponente cenejše od končnih proizvodov'], 1,
    'Odvisno povpraševanje izhaja iz neodvisnega; neodvisna napoved bi bila nesmiselna in nenatančna.'),
  Q('i3ffa7d77c4', 'Kateri podatek NI vložek v MRP?', [
    'Operativni plan proizvodnje',
    'Kosovnice končnih enot',
    'Stanje zalog in odprti nalogi',
    'Plan lansiranja nalogov'], 3,
    'Plan lansiranja nalogov je rezultat MRP, ne vložek.'),
  Q('i904a3dadd3', 'Kaj so odprti nalogi v MRP?', [
    'Že lansirani, še ne dokončani nalogi (pričakovana dospetja)',
    'Nalogi, ki jih bomo lansirali v naslednjem krogu',
    'Naročila kupcev, ki jih prodaja še ni potrdila',
    'Nalogi, ki so bili preklicani zaradi pomanjkanja materiala'], 0,
    'Odprti nalogi so del stanja zalog; MRP jih po potrebi pospeši ali odloži.'),
  Q('i22c5d3f8f2', 'Planer je v MRP za ohišje svetilke že določil neto potrebe in velikost serij. Kateri korak sledi za to raven kosovnice?', [
    'Napoved povpraševanja po ohišjih z drsečo sredino',
    'Izbira prednostnega načela za lakirni stroj',
    'Vključevanje časovne komponente (termini lansiranja)',
    'Izračun varnostne zaloge za želeno raven storitve'], 2,
    'Po neto potrebah in velikosti serije od terminov dospetja odštejemo proizvodni čas, nato pa z eksplozijo dobimo bruto potrebe nižje ravni.'),
  Q('iefb6da1436', 'Kaj pomeni neto potreba po komponenti v MRP?', [
    'Del bruto potrebe, ki ga ne pokrijeta zaloga in dospetja',
    'Celotna potreba po komponenti, ki izhaja iz kosovnice',
    'Del potrebe, ki ga pokrijemo iz odprtih nalogov',
    'Del bruto potrebe, ki ga dobavitelj ne more dobaviti'], 0,
    'Potrebe pokrijemo najprej iz zaloge, nato iz odprtih nalogov; ostanek je neto potreba, ki zahteva nov nalog.'),
  Q('i53bae131ea', 'Zakaj v MRP vključimo časovno komponento?', [
    'Da ugotovimo, kdaj bo izdelek prodan kupcu',
    'Da iz terminov dospetja dobimo termine lansiranja',
    'Da izračunamo letne stroške držanja zalog',
    'Da določimo prioritete posameznih kupcev'], 1,
    'Od potrebnega termina dospetja odštejemo proizvodni čas ali dobavni rok in dobimo termin lansiranja.'),
  Q('iccda33746d', 'Kaj je eksplozija komponent?', [
    'Nenadno povečanje povpraševanja po komponentah',
    'Razpad kosovnice zaradi spremembe zasnove izdelka',
    'Izračun potreb po komponentah iz potreb po izdelkih',
    'Združevanje neto potreb več obdobij v eno serijo'], 2,
    'Planirano lansiranje na višji ravni postane bruto potreba na nižji ravni (pomnožena s količino iz kosovnice).'),
  Q('ie0fc06549e', 'Kaj je značilno za serijo v velikosti neto potrebe?', [
    'Najmanj nalogov in hkrati najvišje zaloge',
    'Vedno enaka količina vsakega naročila',
    'Optimalno razmerje med stroški naročanja in zalog',
    'Najnižje zaloge, a veliko nalogov in priprav'], 3,
    'Naročimo natanko neto potrebo vsakega obdobja: zalog skoraj ni, nalogov pa je veliko.'),
  Q('ib9a2ec725d', 'Kaj minimizira metoda Silver-Meal pri izbiri števila obdobij T, ki jih pokrije naročilo?', [
    'Stroške naročila in zalog na obdobje',
    'Skupne stroške zalog v celotnem horizontu',
    'Število nalogov v planskem horizontu',
    'Zalogo ob koncu planskega horizonta'], 0,
    'Kriterij je (S + stroški zalog do konca obdobja T) / T; T povečujemo, dokler strošek na obdobje pada.'),
  Q('ia6f32b20e2', 'Kaj je bistvena slabost klasičnega MRP?', [
    'Ne upošteva kosovnic in njihovih ravni',
    'Predpostavlja neomejeno zmogljivost',
    'Ne more obravnavati več kot ene ravni kosovnice',
    'Ne potrebuje točnih podatkov o stanju zalog'], 1,
    'MRP jemlje proizvodne čase kot lastnost serije, neodvisno od obremenitve; zato je plan lahko neizvedljiv z vidika zmogljivosti.'),
  Q('i4fa87ca482', 'Kaj se zgodi, če v MRP zaradi negotovosti uporabljamo pesimistične (predolge) proizvodne in dobavne čase?', [
    'Pretočni časi se skrajšajo in zaloge zmanjšajo',
    'Plan postane bolj zanesljiv, raven storitve pa višja brez stranskih učinkov',
    'Lansiramo prej in več, kar poveča obremenitev, pretočne čase in zaloge',
    'MRP samodejno upošteva omejitve zmogljivosti'], 2,
    'Predolgi časi pomenijo zgodnejše lansiranje, več nalogov v proizvodnji, daljše vrste in višje zaloge.'),
  Q('ie7058539cf', 'Kaj je MRP z zaprto zanko?', [
    'MRP, ki ne dovoli sprememb operativnega plana',
    'MRP, ki ga izvajamo samo enkrat na leto',
    'MRP, ki ne upošteva odprtih nalogov',
    'MRP s povratno informacijo o zmogljivosti'], 3,
    'Zaprta zanka doda preverjanje zmogljivosti in povratno informacijo; širši sistem je MRP II.'),
  Q('i0c20a93eae', 'Kateri dejavnik je organizacijski razlog za neuspešno uvedbo MRP?', [
    'Neažurni podatki in nerealni plani',
    'Preveč podrobne in natančne kosovnice',
    'Prekratki dobavni roki dobaviteljev',
    'Prenizka cena programske opreme za MRP'], 0,
    'Pogosti razlogi so slaba podpora vodstva, pomanjkljivo usposabljanje, nerealni plani in neažurni podatki.'),
];

/* ------------------------------------------------ terminiranje ------------------------------------------------ */
const terminiranje = [
  Q('ic57afd7cb5', 'Kateri kriterij NI med osnovnimi kriteriji terminiranja in kontrole izvedbe?', [
    'Uresničevanje obljubljenih dobavnih rokov',
    'Kratki pretočni časi in nizke zaloge nedokončane proizvodnje',
    'Visoka izkoriščenost opreme in ljudi',
    'Najvišja možna prodajna cena izdelka'], 3,
    'Terminiranje zasleduje roke, pretočne čase in zaloge ter izkoriščenost; cena ni njegov kriterij.'),
  Q('i234e37aa9b', 'Zakaj sta terminiranje in kontrola v skupinski razmestitvi bolj zapletena kot v linijski?', [
    'Ker v skupinski razmestitvi ni nobenih ozkih grl',
    'Ker imajo izdelki različne poti in prekinjen tok',
    'Ker skupinska razmestitev ne potrebuje dokumentacije',
    'Ker v skupinski razmestitvi proizvajamo samo en izdelek'], 1,
    'Različne poti in vrste zahtevajo spremljanje gibanja vsakega naloga po aktivnostih in obsežnejšo dokumentacijo.'),
  Q('i1aec1533ea', 'Kaj je naloga vhodno-izhodne kontrole?', [
    'Izbrati najhitrejši stroj za vsak posamezen nalog',
    'Izračunati neto potrebe po komponentah oddelka',
    'Uskladiti hitrost lansiranja z dejansko zmogljivostjo',
    'Izbrati najcenejšega dobavitelja za vsak material'], 2,
    'Tako kontrolira vrste nalogov pred oddelki in s tem pretočne čase; stroj izbiramo z indeksno metodo, neto potrebe računa MRP.'),
  Q('iefb26c1de7', 'Nedokončana proizvodnja v oddelku je narasla nad zgornjo dovoljeno mejo. Kaj predlaga vhodno-izhodna kontrola?', [
    'Upočasniti lansiranje nalogov v oddelek',
    'Pospešiti lansiranje nalogov v oddelek',
    'Hitrosti lansiranja ne spreminjati',
    'Povečati varnostno zalogo vhodnih materialov'], 0,
    'Prevelika zaloga pomeni, da lansiramo hitreje, kot oddelek dela; večji vhod bi samo podaljšal vrsto.'),
  Q('if72dae05dc', 'Kaj pri vhodno-izhodni kontroli pomeni »obremenitev« delovnega centra?', [
    'Največji izhod, ki ga center lahko doseže v obdobju',
    'Delo, ki ga je center opravil v obdobju',
    'Delo, ki je v obdobju prišlo v center',
    'Delo, ki je že v centru in ga je treba še opraviti'], 3,
    'Vhod je prihod dela, izhod opravljeno delo, zmogljivost največji izhod, obremenitev pa še neopravljeno delo v centru.'),
  Q('i7415883b1e', 'Kdaj uporabimo indeksno metodo?', [
    'Ko nalog lahko opravimo na več strojih z različnimi časi',
    'Ko določamo kritično pot in rezerve projekta',
    'Ko izbiramo med kontinuiranim in periodičnim sistemom zalog',
    'Ko imamo samo eno delovno mesto in več nalogov'], 0,
    'Indeksna metoda rešuje problem obremenjevanja: razporeditev nalogov po strojih z omejeno zmogljivostjo.'),
  Q('i0687659fa0', 'Kateri nalog pri indeksni metodi najprej prestavimo s preobremenjenega stroja?', [
    'Nalog z največjim indeksom na drugem stroju',
    'Nalog z najmanjšim indeksom na drugem stroju',
    'Nalog z najdaljšim časom na preobremenjenem stroju',
    'Nalog, ki je prišel zadnji'], 1,
    'Najmanjši indeks pomeni najmanjše podaljšanje skupnega časa izdelave ob prestavitvi.'),
  Q('ice22dbb5f5', 'Katero prednostno načelo praviloma da najkrajši povprečni pretočni čas?', [
    'Minimalni rok dobave',
    'Najdaljši čas izdelave',
    'Najkrajši čas izdelave',
    'Prvo pride, prvo na vrsti'], 2,
    'Kratki nalogi gredo hitro skozi, zato je povprečni čas v sistemu najkrajši; za roke so boljša načela z rokom ali rezervo.'),
  Q('i4e08f70b77', 'Kaj pomeni kritični koeficient, manjši od 1?', [
    'Nalog bo končan pred rokom z veliko rezervo',
    'Nalog nima več nobene preostale operacije',
    'Nalog je naslednji po pravilu prvo pride, prvo na vrsti',
    'Nalog zamuja: do roka je manj časa kot dela'], 3,
    'KK = čas do roka / preostali čas izdelave; pod 1 je dela več, kot je časa.'),
  Q('i988ed82f10', 'Kaj je časovna rezerva naloga pri prednostnih načelih?', [
    'Čas do roka minus čas preostalih operacij',
    'Čas, ki ga je nalog že preživel v vrsti pred strojem',
    'Čas med dvema zaporednima lansiranjema nalogov',
    'Razlika med zmogljivostjo in obremenitvijo oddelka'], 0,
    'Pravilo minimalne časovne rezerve da prednost nalogu z najmanj »prostega« časa do roka.'),
  Q('i3925b90d12', 'Kaj prikazuje gantogram pri terminiranju?', [
    'Strukturo izdelka po ravneh kosovnice',
    'Porazdelitev povpraševanja v času dobavnega roka',
    'Obremenitev strojev v času in proste zmogljivosti',
    'Povezavo med stroški kakovosti in deležem napak'], 2,
    'Gantogram omogoča primerjavo zaporedij po skupnem času izvedbe in izkoriščenosti ter spremljanje zamud.'),
  Q('i3c5921429c', 'Kaj je naloga dispečiranja?', [
    'Izbira prednostnega načela za celotno podjetje',
    'Preskrba mest z materialom, orodjem, dokumenti',
    'Priprava dolgoročne napovedi povpraševanja za obrat',
    'Izračun neto potreb po komponentah za MRP'], 1,
    'Dispečer dvigne material in orodje, preda dokumentacijo in poskrbi za premik polproizvodov do naslednjega mesta.'),
  Q('i46844edbd0', 'Kateri dokument potuje skupaj s proizvodom in kaže tok njegovih izdelavnih aktivnosti?', [
    'Izdajnica materiala',
    'Predajnica',
    'Nalog za izdajo orodja',
    'Spremnica'], 3,
    'Spremnica obvešča skladišče, kontrolo in transport o naslednjih aktivnostih in omogoča evidenco dobrih in slabih kosov.'),
];

/* ------------------------------------------------ projekti ------------------------------------------------ */
const projekti = [
  Q('i93abf139ff', 'Kaj NI značilnost projekta?', [
    'Enkratnost in posebne zahteve',
    'Vnaprej določen rok izvedbe',
    'Neprekinjeno ponavljanje enakih aktivnosti',
    'Kompleksna struktura med seboj povezanih aktivnosti'], 2,
    'Projekt je enkratna dejavnost; ponavljajoče se aktivnosti so značilne za serijsko ali množično proizvodnjo.'),
  Q('ia80a8dcac8', 'V čem se metoda PERT razlikuje od metode CPM?', [
    'PERT za trajanje uporabi tri ocene in porazdelitev',
    'PERT ne uporablja mrežnega diagrama projekta',
    'PERT upošteva samo stroške, ne pa trajanja',
    'PERT predpostavlja, da so trajanja točno znana'], 0,
    'CPM jemlje trajanja kot konstante, PERT pa iz optimistične, najverjetnejše in pesimistične ocene izračuna pričakovano trajanje in varianco.'),
  Q('iddc3ff8cf3', 'Kako določimo prvi možni začetek aktivnosti, ki ima več neposrednih predhodnic?', [
    'Kot minimum prvih možnih zaključkov predhodnic',
    'Kot maksimum prvih možnih zaključkov predhodnic',
    'Kot vsoto trajanj vseh predhodnic',
    'Kot povprečje zadnjih možnih začetkov predhodnic'], 1,
    'Aktivnost se lahko začne šele, ko se končajo vse predhodnice, torej ob najpoznejšem prvem možnem zaključku.'),
  Q('i11b71debc8', 'Kako pri računanju nazaj določimo zadnji možni zaključek aktivnosti z več neposrednimi naslednicami?', [
    'Kot maksimum zadnjih možnih zaključkov naslednic',
    'Kot vsoto trajanj naslednic',
    'Kot prvi možni začetek najkrajše naslednice',
    'Kot minimum zadnjih možnih začetkov naslednic'], 3,
    'Aktivnost se mora končati dovolj zgodaj, da lahko vsaka naslednica začne najpozneje ob svojem zadnjem možnem začetku.'),
  Q('icfc0f4873c', 'Kaj je časovna rezerva aktivnosti?', [
    'Dopustni zamik začetka aktivnosti brez zamude projekta',
    'Čas, za katerega aktivnost skrajšamo brez dodatnih stroškov',
    'Razlika med pesimističnim in optimističnim trajanjem',
    'Čas med koncem projekta in pogodbenim rokom'], 0,
    'R = zadnji možni začetek − prvi možni začetek; kritične aktivnosti imajo R = 0.'),
  Q('i7abb59b1b1', 'Katera trditev o kritični poti je pravilna?', [
    'Je najkrajša pot v mreži in določa najdaljši čas projekta',
    'Sestavljajo jo aktivnosti z največjo časovno rezervo',
    'Je najdaljša pot v mreži in določa najkrajši možni čas projekta',
    'V vsakem projektu obstaja natanko ena kritična pot'], 2,
    'Kritična pot je najdaljša; projekt ne more trajati manj. Kritičnih poti je lahko več.'),
  Q('if27327c586', 'Kaj se zgodi s trajanjem projekta, če nekritično aktivnost z rezervo 4 dni zamaknemo za 3 dni?', [
    'Projekt se podaljša za 3 dni',
    'Projekt se skrajša za 1 dan',
    'Projekt se podaljša za 1 dan',
    'Trajanje projekta se ne spremeni'], 3,
    'Zamik je manjši od rezerve, zato konec projekta ostane enak; rezerva aktivnosti se zmanjša na 1 dan.'),
  Q('if40683aae6', 'Katero aktivnost najprej skrajšamo, če želimo projekt skrajšati z najmanjšim povečanjem stroškov?', [
    'Kritično aktivnost z najnižjim stroškom na dan',
    'Nekritično aktivnost z največjo časovno rezervo',
    'Kritično aktivnost z najdaljšim trajanjem',
    'Katerokoli aktivnost z najnižjimi normalnimi stroški'], 0,
    'Skrajšanje nekritičnih aktivnosti ne skrajša projekta; med kritičnimi izberemo najnižji naklon krivulje trajanje-stroški.'),
  Q('i72958d2abe', 'Zakaj skrajšanje kritične aktivnosti ne skrajša vedno projekta?', [
    'Ker kritične aktivnosti nimajo stroškov',
    'Ker je lahko kritičnih več poti in je treba skrajšati vse',
    'Ker se skrajšanje vedno prenese na nekritične aktivnosti',
    'Ker PERT ne dovoli skrajševanja aktivnosti'], 1,
    'Če ima vzporedna pot enako dolžino, ostane ta pot kritična in projekt traja enako.'),
  Q('i20a97e2e55', 'Kako pri metodi PERT izračunamo varianco trajanja projekta?', [
    'Kot vsoto varianc vseh aktivnosti v celotnem projektu',
    'Kot kvadrat vsote standardnih odklonov kritičnih aktivnosti',
    'Kot vsoto varianc samo kritičnih aktivnosti',
    'Kot povprečje varianc aktivnosti na kritični poti'], 2,
    'σ²_KP = Σσ² kritičnih aktivnosti; σ_KP je koren iz te vsote.'),
  Q('id696c28b64', 'Kaj prikazuje mrežni časovni diagram?', [
    'Mrežni plan na časovni skali za načrtovanje sredstev',
    'Porazdelitev verjetnosti trajanja projekta',
    'Seznam aktivnosti brez njihovih medsebojnih povezav',
    'Primerjavo stroškov kakovosti po fazah projekta'], 0,
    'Trajanja so narisana kot polne črte, rezerve črtkano; tako načrtujemo sredstva in glajenje porabe.'),
  Q('ib1e4e6a2b3', 'Kaj je navidezna aktivnost v mrežnem diagramu?', [
    'Aktivnost z zelo negotovim trajanjem',
    'Aktivnost, ki jo izvede zunanji izvajalec',
    'Aktivnost, ki je bila iz projekta izločena',
    'Povezava brez trajanja, ki kaže le odvisnost'], 3,
    'Navidezne aktivnosti ne porabljajo časa ne sredstev; potrebne so za pravilen prikaz odvisnosti v mreži.'),
];

/* ------------------------------------------------ kakovost ------------------------------------------------ */
const kakovost = [
  Q('i42c462fbcc', 'Kaj je značilno za zunanji vidik kakovosti?', [
    'Je objektiven, ker temelji na tehničnih specifikacijah',
    'Je subjektiven in odvisen od pričakovanj kupcev',
    'Zanima ga samo delež izmeta v proizvodnji',
    'Ostaja enak skozi čas, ker se pričakovanja ne spreminjajo'], 1,
    'Zunanji vidik je glas kupca: subjektiven, relativen in dinamičen.'),
  Q('ieb723d0404', 'Kdaj je izdelek kakovosten z notranjega vidika?', [
    'Ko preseže pričakovanja večine kupcev',
    'Ko ima več dodatkov od konkurenčnih izdelkov',
    'Ko je narejen v skladu s specifikacijami',
    'Ko je njegova cena nižja od konkurenčne'], 2,
    'Notranji vidik je glas procesa: skladnost s specifikacijami, ki jih postavijo projektanti.'),
  Q('i8824e312dc', 'Kaj prinese izboljšanje notranje kakovosti?', [
    'Manj izmeta, popravil in zastojev',
    'Samodejno višjo ceno izdelka na vseh trgih',
    'Več dodatkov in funkcij v izdelku',
    'Večjo subjektivnost ocenjevanja kakovosti'], 0,
    'Boljša skladnost s specifikacijami zniža stroške neustrezne kakovosti.'),
  Q('id0c4aa984e', 'Kateri element NI med osmimi dimenzijami kakovosti izdelka?', [
    'Zanesljivost',
    'Estetika',
    'Trajnost',
    'Tržni delež'], 3,
    'Dimenzije so delovanje, dodatki, zanesljivost, izdelava, trajnost, storitve, estetika in kupčevo dojemanje kakovosti.'),
  Q('i1894aabcbb', 'Kaj pomeni dimenzija »zanesljivost« pri kakovosti izdelka?', [
    'Verjetnost delovanja brez okvare v obdobju',
    'Skupna pričakovana življenjska doba izdelka',
    'Stopnja skladnosti izdelka s specifikacijami',
    'Ugled blagovne znamke med kupci'], 0,
    'Zanesljivost je verjetnost delovanja brez okvare v obdobju; življenjska doba je trajnost, skladnost je izdelava.'),
  Q('i1218fe2e73', 'Kaj prikazuje krog kakovosti?', [
    'Zaporedje kontrol na koncu proizvodne linije',
    'Sodelovanje vseh funkcij od kupca do kontrole',
    'Življenjski cikel izdelka na trgu od uvedbe',
    'Krivuljo skupnih neposrednih stroškov kakovosti'], 1,
    'Kupec, trženje, razvoj izdelka, procesni inženiring, izdelava in kontrola kakovosti skupaj zagotavljajo kakovost.'),
  Q('i4cee2c0b68', 'Kateri korak je prvi pri uvajanju kroga kakovosti?', [
    'Vzpostavitev sistema kontrole kakovosti',
    'Odpravljanje vzrokov slabe kakovosti',
    'Določitev dimenzij kakovosti po potrebah kupcev',
    'Postavitev standardov in specifikacij'], 2,
    'Začnemo pri kupcu (zunanji vidik): katere dimenzije so mu pomembne; sledijo merjenje zadovoljstva, standardi, kontrola, odpravljanje vzrokov, izboljšave.'),
  Q('i49c22a969e', 'Kam spadajo stroški usposabljanja zaposlenih za delo po novih postopkih?', [
    'Med stroške preverjanja skladnosti',
    'Med notranje stroške neustrezne kakovosti',
    'Med zunanje stroške neustrezne kakovosti',
    'Med stroške preprečevanja neustrezne kakovosti'], 3,
    'Usposabljanje zmanjšuje možnost napak, preden nastanejo, zato je strošek preprečevanja.'),
  Q('i02502b3694', 'Proizvajalec kolesarskih okvirjev zavrže okvirje z napakami v varih, ki jih odkrije pred odpremo. Kam spada ta strošek?', [
    'Med notranje stroške neustrezne kakovosti',
    'Med zunanje stroške neustrezne kakovosti',
    'Med stroške preprečevanja',
    'Med posredne stroške kakovosti'], 0,
    'Napaka je odkrita, preden izdelek pride do kupca, zato gre za izmet kot notranji strošek.'),
  Q('ieed47d7c64', 'Kateri strošek je zunanji strošek neustrezne kakovosti?', [
    'Ponovni pregled popravljenih izdelkov',
    'Popravila v garancijski dobi',
    'Laboratorijsko testiranje vhodnih surovin',
    'Planiranje kontrole procesa'], 1,
    'Garancijska popravila nastanejo, ker je neustrezen izdelek prišel do kupca.'),
  Q('i45746456f5', 'Kaj velja za posredne stroške kakovosti?', [
    'So vedno večji od neposrednih stroškov',
    'So del stroškov preverjanja skladnosti',
    'Sem spadajo slabši ugled in okvare po garanciji',
    'Mednje spadajo stroški izmeta in popravil'], 2,
    'Posredni stroški niso v knjigovodstvu podjetja kot jasna postavka, zato jih podjetja redko merijo.'),
  Q('id7583ee4aa', 'Do kod je smiselno povečevati stroške preprečevanja neustrezne kakovosti?', [
    'Do minimuma skupnih neposrednih stroškov kakovosti',
    'Dokler niso enaki stroškom preverjanja',
    'Vedno čim više, ker nimajo vpliva na ostale stroške',
    'Dokler ni delež napak natanko nič'], 0,
    'Z vlaganjem v preprečevanje padajo stroški napak; smiselno je do minimuma skupnih stroškov, ki je praviloma pri zelo majhnem deležu napak.'),
  Q('i0529e2587c', 'Kaj NI načelo obvladovanja celovite kakovosti (TQM)?', [
    'Usmerjenost h kupcu in njegovim potrebam',
    'Neprekinjeno izboljševanje procesov',
    'Odločanje na podlagi dejstev in podatkov',
    'Kakovost je naloga samo oddelka kontrole'], 3,
    'TQM poudarja vključenost vseh zaposlenih in funkcij; kontrola na koncu sama ne zagotovi kakovosti.'),
  Q('ie62d6d60ad', 'Kaj je določljivi (posebni) vzrok variabilnosti procesa?', [
    'Naravna, majhna nihanja, ki so vedno prisotna v stabilnem procesu',
    'Poseben dogodek, npr. obrabljeno orodje',
    'Razlika med kontrolno mejo in specifikacijo izdelka',
    'Vsako odstopanje od povprečja, ne glede na velikost'], 1,
    'Določljive vzroke lahko poiščemo in odpravimo; naključni vzroki povzročajo naravno variabilnost.'),
  Q('ic202e7fbf2', 'Kaj je namen vzorčnega (prevzemnega) preverjanja?', [
    'Na podlagi vzorca sprejeti ali zavrniti serijo',
    'Med procesom odločiti, ali stroj ustavimo',
    'Izmeriti zadovoljstvo kupcev z obsežno anketo',
    'Razvrstiti vzroke napak po njihovi pogostosti'], 0,
    'Prevzemno vzorčenje odloča o seriji; statistična kontrola procesa pa o nadaljevanju ali ustavitvi procesa.'),
];

/* ================================================ RAČUNSKE NALOGE ================================================ */

/* ------------------------------------------------ mesečno in operativno planiranje ------------------------------------------------ */
const racPlaniranje = [
  Q('ibc21ca2c5f', 'Proizvajalec vrtnih kosilnic ima za marec-junij predvideno povpraševanje 900, 1500, 2100 in 1200 kosilnic. En delavec izdela 150 kosilnic na mesec, na začetku je zaposlenih 8 delavcev, zaloge ni. Zaposlitev delavca stane 600 EUR, odpustitev 900 EUR. Kolikšni so stroški zaposlovanja in odpuščanja pri strategiji sledenja povpraševanju?', [
    '10 200 EUR', '12 000 EUR', '4 800 EUR', '14 400 EUR'], 1,
    'Potrebni delavci: 6, 10, 14, 8. Odpustimo 2 (1 800), zaposlimo 4 (2 400) in 4 (2 400), odpustimo 6 (5 400): skupaj 12 000 EUR.'),
  Q('ibc6ba7a04c', 'Proizvajalec vrtnih kosilnic mora v štirih mesecih izdelati skupaj 5700 kosilnic (900, 1500, 2100, 1200), zaloge na začetku ni. Delavec izdela 150 kosilnic na mesec. Koliko delavcev potrebuje pri enakomerni proizvodnji, da v nobenem mesecu ne zmanjka kosilnic?', [
    '9', '14', '10', '8'], 2,
    'Povprečno 5700 / 4 = 1425 kosilnic na mesec = 9,5 delavca; zaokrožimo navzgor na 10 (1500 na mesec). Kumulativna proizvodnja 1500, 3000, 4500, 6000 vedno pokrije povpraševanje 900, 2400, 4500, 5700.'),
  Q('i6496acc792', 'Pri enakomerni proizvodnji 1500 kosilnic na mesec in povpraševanju 900, 1500, 2100 in 1200 kosilnic (brez začetne zaloge) stane kosilnica v zalogi 3 EUR na mesec, računano na končno zalogo meseca. Kolikšni so stroški zalog v štirih mesecih?', [
    '4 500 EUR', '3 600 EUR', '1 500 EUR', '6 300 EUR'], 0,
    'Končne zaloge: 600, 600, 0, 300 = 1500 kosilnic-mesecev; 1500 · 3 = 4 500 EUR.'),
  Q('i28f00a2b0e', 'Podjetje zaposli toliko delavcev, da pokrije najnižje mesečno povpraševanje (900 kosov), presežek nad tem pokrije kooperant z dodatnim stroškom 12 EUR na kos. Povpraševanje je 900, 1500, 2100 in 1200 kosov. Kolikšen je dodatni strošek kooperacije?', [
    '21 600 EUR', '68 400 EUR', '14 400 EUR', '25 200 EUR'], 3,
    'Lastna proizvodnja 900 na mesec; kooperant izdela 600 + 1200 + 300 = 2100 kosov; 2100 · 12 = 25 200 EUR.'),
  Q('ia98b295087', 'V konici je treba izdelati 2100 enot, normativ je 1,2 ure na enoto. Zaposlenih je 12 delavcev s po 160 rednimi urami na mesec. Koliko nadur je potrebnih?', [
    '600 ur', '180 ur', '420 ur', '2 520 ur'], 0,
    'Potrebno 2100 · 1,2 = 2520 ur, redno na voljo 12 · 160 = 1920 ur; nadur je 2520 − 1920 = 600.'),
  Q('i449539a942', 'V mesecu je predvidenih 2380 enot, normativ izdelave je 8 ur na enoto, delavec ima 170 delovnih ur na mesec. Koliko delavcev je potrebnih pri strategiji sledenja?', [
    '140', '112', '14', '298'], 1,
    'Potrebne ure 2380 · 8 = 19 040; 19 040 / 170 = 112 delavcev.'),
  Q('i7649e6937f', 'Mizarska delavnica izdeluje mize (prispevek h kritju 80 EUR, 4 ure na CNC stroju) in stole (30 EUR, 1 ura na CNC). Na voljo je 200 ur CNC, prodati je mogoče največ 30 miz in 120 stolov. Kolikšen je največji mogoči prispevek h kritju?', [
    '4 800 EUR', '6 000 EUR', '5 200 EUR', '3 600 EUR'], 2,
    'Na uro CNC: stoli 30 EUR, mize 20 EUR. Najprej 120 stolov (120 ur, 3 600 EUR), nato 80 / 4 = 20 miz (1 600 EUR): skupaj 5 200 EUR.'),
  Q('i3a4032df54', 'Model: maksimiraj 5x + 4y pri omejitvah 2x + y ≤ 100 (oddelek 1) in x + 2y ≤ 110 (oddelek 2), x, y ≥ 0. Katera kombinacija je optimalna?', [
    'x = 50, y = 0', 'x = 0, y = 55', 'x = 40, y = 30', 'x = 30, y = 40'], 3,
    'Vogali: (0, 55) → 220; (50, 0) → 250; presečišče 2x + y = 100 in x + 2y = 110 → (30, 40) → 150 + 160 = 310, kar je največ.'),
  Q('i4c70dc179e', 'Trenutna zaloga modela je 70 kosov. Predvideno povpraševanje je 50 kosov na teden, sprejeta naročila so 60, 40 in 20 kosov v tednih 1-3, operativni plan je 0, 100 in 0 kosov. Kolikšna je končna zaloga 3. tedna (odštevamo večje od napovedi in naročil)?', [
    '10', '50', '20', '−90'], 0,
    'Teden 1: 70 − 60 = 10; teden 2: 10 + 100 − 50 = 60; teden 3: 60 − 50 = 10.'),
  Q('i3063390099', 'Trenutna zaloga modela je 70 kosov, operativni plan v tednih 1-3 je 0, 100 in 0 kosov, sprejeta naročila so 60, 40 in 20 kosov. Koliko je razpoložljivo za dobavo do vključno 3. tedna (RZD = trenutna zaloga + kumulativni plan − kumulativna naročila)?', [
    '10', '50', '80', '170'], 1,
    'RZD = 70 + 100 − (60 + 40 + 20) = 50 kosov, ki jih lahko obljubimo novim kupcem.'),
  Q('i5f07390730', 'V tednu je planiranih 200 kosov modela K (0,15 ure na brusilnici) in 120 kosov modela L (0,4 ure). Brusilnica ima na voljo 70 ur. Koliko ur zmogljivosti manjka?', [
    '78 ur', '22 ur', '8 ur', 'Nič, zmogljivost zadošča'], 2,
    'Potrebno 200 · 0,15 + 120 · 0,4 = 30 + 48 = 78 ur; manjka 78 − 70 = 8 ur.'),
];

/* ------------------------------------------------ zaloge ------------------------------------------------ */
const racZaloge = [
  Q('i56b4649d5f', 'Vrtni center proda 4500 vreč substrata na leto. Naročilo stane 80 EUR, vreča stane 16 EUR, letni strošek zaloge je 25 % nabavne cene. Kolikšna je ekonomsko optimalna količina naročila?', [
    '300 vreč', '424 vreč', '212 vreč', '600 vreč'], 1,
    'V = 0,25 · 16 = 4 EUR; Q_opt = √(2 · 4500 · 80 / 4) = √180 000 = 424 vreč.'),
  Q('id70c237975', 'Letno povpraševanje je 4500 vreč, strošek naročila 80 EUR, letni strošek vreče v zalogi 4 EUR. Kolikšni so skupni letni stroški zalog in naročanja pri ekonomsko optimalni količini?', [
    '849 EUR', '1 200 EUR', '3 394 EUR', '1 697 EUR'], 3,
    'Q_opt = 424,3; TC = 212,1 · 4 + (4500 / 424,3) · 80 = 848,5 + 848,5 = 1 697 EUR.'),
  Q('i05d0e15d15', 'Letno povpraševanje je 4500 vreč, strošek naročila 80 EUR, letni strošek vreče v zalogi 4 EUR. Kolikšni so skupni letni stroški zalog in naročanja, če podjetje naroča po 900 vreč?', [
    '2 200 EUR', '1 800 EUR', '400 EUR', '1 697 EUR'], 0,
    'TC = (900 / 2) · 4 + (4500 / 900) · 80 = 1 800 + 400 = 2 200 EUR.'),
  Q('i77ccbbd46d', 'Podjetje porabi 4500 kosov na leto in ima 250 delovnih dni. Naroča po 450 kosov. Koliko delovnih dni mine med dvema naročiloma?', [
    '10 dni', '18 dni', '25 dni', '50 dni'], 2,
    'Naročil je 4500 / 450 = 10 na leto; 250 / 10 = 25 dni.'),
  Q('i82303d0107', 'Letna poraba je 4500 kosov pri 250 delovnih dneh, dobavni rok je 6 dni, povpraševanje je enakomerno in znano. Kolikšna je točka ponovnega naročila?', [
    '108 kosov', '18 kosov', '450 kosov', '216 kosov'], 0,
    'd = 4500 / 250 = 18 kosov na dan; TPN = 18 · 6 = 108 kosov.'),
  Q('ic5feb5b10c', 'Ekonomsko optimalna količina naročila je 400 kosov. Letno povpraševanje se poveča za 4-krat, drugi podatki ostanejo enaki. Kolikšna je nova optimalna količina?', [
    '1 600 kosov', '566 kosov', '400 kosov', '800 kosov'], 3,
    'Q_opt je sorazmeren korenu iz D: 400 · √4 = 800 kosov.'),
  Q('i005fad174b', 'Polnilnica sokov potrebuje 14 400 plastenk soka na leto (240 delovnih dni, d = 60 na dan), dnevno lahko napolni 240 plastenk. Priprava linije stane 120 EUR, letni strošek plastenke v zalogi je 2 EUR. Kolikšna je ekonomsko optimalna proizvodna serija?', [
    '1 315 plastenk', '1 518 plastenk', '1 138 plastenk', '1 859 plastenk'], 1,
    'Q_opt = √(2 · 14 400 · 120 / (2 · (1 − 60/240))) = √(3 456 000 / 1,5) = √2 304 000 = 1 518 plastenk.'),
  Q('i8203b55116', 'Proizvodna serija je 1600 enot, dnevna proizvodnja je 240 enot, dnevna poraba 60 enot. Kolikšna je največja zaloga med ciklom?', [
    '1 600', '400', '1 200', '800'], 2,
    'Največja zaloga = Q · (1 − d/p) = 1600 · 0,75 = 1 200 enot.'),
  Q('ie782d22621', 'Letna potreba je 1200 kosov, strošek naročila 50 EUR, letni strošek zaloge 20 % cene. Cena je 25 EUR, pri naročilu vsaj 300 kosov pa 23 EUR. Koliko naj podjetje naroča?', [
    '155 kosov', '162 kosov', '299 kosov', '300 kosov'], 3,
    'Pri 23 EUR: Q_opt = 161,5, ni dopusten. Pri 25 EUR: Q_opt = 155, TC = 774,6 + 30 000 = 30 774,6 EUR. Pri 300 kosih: 690 + 200 + 27 600 = 28 490 EUR, kar je najmanj.'),
  Q('i555bcf140f', 'Dnevna poraba je v povprečju 40 kosov s standardnim odklonom 10 kosov na dan (dnevi so neodvisni), dobavni rok je 9 dni. Želena raven storitve je 97,7 % (z = 2). Kolikšna je točka ponovnega naročila?', [
    '420 kosov', '380 kosov', '540 kosov', '360 kosov'], 0,
    'σ_DR = 10 · √9 = 30; VZ = 2 · 30 = 60; TPN = 40 · 9 + 60 = 420 kosov.'),
  Q('i2f468db130', 'Pri periodičnem sistemu je R = 4 tedne, DR = 2 tedna, poraba 250 enot na teden, standardni odklon porabe v R + DR je 80 enot, z = 1,5. Ob pregledu je v zalogi 420 enot, odprtih naročil ni. Koliko naročimo?', [
    '1 080 enot', '700 enot', '1 200 enot', '200 enot'], 2,
    'CZ = 250 · 6 + 1,5 · 80 = 1500 + 120 = 1620; naročimo 1620 − 420 = 1 200 enot.'),
  Q('i9196123d3a', 'Kiosk prodaja sezonski koledar po 5 EUR, nabavi ga po 2 EUR, neprodane vrne dobavitelju za 0,50 EUR. Povpraševanje je normalno porazdeljeno s povprečjem 400 in standardnim odklonom 50 (z = 0,44 ustreza 67 %). Koliko koledarjev naj naroči?', [
    '400', '422', '450', '378'], 1,
    'C_i = 5 − 2 = 3, C_p = 2 − 0,5 = 1,5; ORS = 3 / 4,5 = 0,67 → z = 0,44; Q = 400 + 0,44 · 50 = 422.'),
];

/* ------------------------------------------------ MRP ------------------------------------------------ */
const racMrp = [
  Q('i3c66fd0cda', 'Plan lansiranja montaže omar je 80 omar v 3. tednu in 120 omar v 5. tednu. Vsaka omara ima 3 police. Kolikšna je bruto potreba po policah v 5. tednu?', [
    '120', '360', '600', '240'], 1,
    'Bruto potreba komponente nastopi ob lansiranju nadrejenega izdelka: 120 · 3 = 360 polic.'),
  Q('ie481b204c4', 'Bruto potrebe po policah so 240 v 3. tednu in 360 v 5. tednu. Zaloga je 150 polic, odprti nalog za 50 polic dospe v 2. tednu. Kolikšna je neto potreba v 3. tednu?', [
    '40', '90', '240', '0'], 0,
    'Zaloga in odprti nalog pokrijeta 150 + 50 = 200; neto potreba 3. tedna je 240 − 200 = 40.'),
  Q('i53469a7131', 'Neto potreba po komponenti nastopi v 7. tednu, izdelava komponente traja 3 tedne. Kdaj je treba lansirati nalog?', [
    'V 10. tednu', 'V 7. tednu', 'V 4. tednu', 'V 3. tednu'], 2,
    'Termin lansiranja = termin dospetja − proizvodni čas = 7 − 3 = 4. teden.'),
  Q('i8c8cce07b5', 'Za izdelek P (montaža 1 teden) potrebujemo 2 sklopa S (izdelava 2 tedna), za vsak sklop pa 4 vijake (dobava 1 teden). V 6. tednu mora biti dokončanih 50 izdelkov P; zalog ni. Koliko vijakov in kdaj naročimo?', [
    '200 v 5. tednu', '400 v 3. tednu', '800 v 2. tednu', '400 v 2. tednu'], 3,
    'P lansiramo v 5. tednu (50) → bruto S 100 v 5. tednu → S lansiramo v 3. tednu → bruto vijakov 400 v 3. tednu → naročilo v 2. tednu.'),
  Q('ifbfb07b334', 'Bruto potrebe v tednih 1-4 so 30, 50, 40 in 60 kosov. Trenutna zaloga je 70 kosov, odprti nalog za 40 kosov naj bi dospel v 3. tednu. Kdaj nastopi prva neto potreba in kolikšna je?', [
    'V 3. tednu, 10 kosov', 'V 2. tednu, 10 kosov', 'V 4. tednu, 70 kosov', 'V 3. tednu, 50 kosov'], 0,
    'Zaloga in odprti nalog pokrijeta 110 kosov; kumulativa bruto potreb (30, 80, 120, 180) to preseže v 3. tednu za 10. Odprti nalog je treba pospešiti v 2. teden, sicer bi v 2. tednu zmanjkalo 10 kosov.'),
  Q('i0ae8c06fb8', 'Neto potrebe v tednih 1-5 so 80, 30, 50, 20 in 70 kosov. Naročilo stane 150 EUR, strošek kosa v zalogi je 2 EUR na teden. Kolikšno je prvo naročilo po metodi Silver-Meal?', [
    '80', '160', '110', '250'], 2,
    'T = 1: 150; T = 2: (150 + 30 · 2) / 2 = 105; T = 3: (210 + 50 · 2 · 2) / 3 = 136,7. Najmanj pri T = 2: naročilo 80 + 30 = 110.'),
  Q('id6d623e798', 'Neto potrebe v tednih 1-5 so 80, 30, 50, 20 in 70 kosov, naročilo stane 150 EUR, kos v zalogi 2 EUR na teden. Kolikšni so skupni stroški naročanja in zalog po metodi Silver-Meal?', [
    '750 EUR', '550 EUR', '610 EUR', '460 EUR'], 1,
    'Naročila: 110 v 1. tednu (150 + 60 = 210), 70 v 3. tednu (150 + 40 = 190), 70 v 5. tednu (150). Skupaj 550 EUR; naročanje vsak teden bi stalo 750 EUR.'),
  Q('if414ff4e1a', 'Neto potrebe v tednih 1-3 so 90, 40 in 120 kosov. Najmanjša serija je 100 kosov; če je neto potreba manjša, naročimo 100, sicer neto potrebo. Kolikšna je zaloga ob koncu 3. tedna?', [
    '50', '0', '70', '30'], 0,
    'Teden 1: 100, zaloga 10. Teden 2: potreba 40 − 10 = 30 → 100, zaloga 70. Teden 3: 120 − 70 = 50 → 100, zaloga 50.'),
  Q('iba2ed6c1b1', 'Ekonomsko optimalna količina komponente je 200 kosov, povprečna neto potreba je 50 kosov na teden. Za koliko tednov naj pokrije vsako naročilo pri naročanju za fiksno obdobje?', [
    '2 tedna', '1 teden', '10 tednov', '4 tedne'], 3,
    'P ≈ EOQ / povprečna potreba = 200 / 50 = 4 tedne.'),
  Q('i5d0e8d0834', 'Neto potreba po dobrih kosih je 380, pri izdelavi je v povprečju 5 % izmeta. Koliko kosov lansiramo?', [
    '399', '400', '380', '361'], 1,
    'Lansirana količina · 0,95 = 380, zato 380 / 0,95 = 400. Pribitek 5 % na 380 (399) je premalo.'),
];

/* ------------------------------------------------ terminiranje ------------------------------------------------ */
const racTerminiranje = [
  Q('i51bacdbd4a', 'Na stroju čakajo nalogi (v vrstnem redu prihoda): A 5 dni (rok 7), B 3 dni (rok 12), C 8 dni (rok 20), D 2 dni (rok 4). Kolikšen je povprečni pretočni čas pri pravilu najkrajšega časa izdelave?', [
    '11,75 dni', '8,75 dni', '9,25 dni', '13,75 dni'], 1,
    'Zaporedje D, B, A, C: zaključki 2, 5, 10, 18; povprečje 35 / 4 = 8,75 dni.'),
  Q('i12a8c35428', 'Na stroju čakajo nalogi (v vrstnem redu prihoda): A 5 dni (rok 7), B 3 dni (rok 12), C 8 dni (rok 20), D 2 dni (rok 4). Kolikšna je povprečna zamuda pri pravilu prvo pride, prvo na vrsti?', [
    '3,5 dni', '14 dni', '0 dni', '2,75 dni'], 0,
    'Zaključki 5, 8, 16, 18; zamuja samo D (18 − 4 = 14 dni); povprečje 14 / 4 = 3,5 dni.'),
  Q('i5e0420bd49', 'Na stroju čakajo nalogi: A 5 dni (rok 7), B 3 dni (rok 12), C 8 dni (rok 20), D 2 dni (rok 4). Kolikšen je povprečni pretočni čas pri pravilu minimalnega roka dobave?', [
    '8,75 dni', '11,75 dni', '9,25 dni', '10,00 dni'], 2,
    'Zaporedje D, A, B, C: zaključki 2, 7, 10, 18; povprečje 37 / 4 = 9,25 dni, zamud ni.'),
  Q('iebff08347a', 'Na stroju čakajo nalogi: A 5 dni, B 3 dni, C 8 dni, D 2 dni. Kolikšen je povprečni pretočni čas pri pravilu najdaljšega časa izdelave?', [
    '8,75 dni', '11,75 dni', '18,00 dni', '13,75 dni'], 3,
    'Zaporedje C, A, B, D: zaključki 8, 13, 16, 18; povprečje 55 / 4 = 13,75 dni.'),
  Q('i206fece6ab', 'Danes je 10. dan. Nalog X ima rok 18. dan in še 6 dni dela, nalog Y rok 14. dan in 2 dni dela, nalog Z rok 15. dan in 5 dni dela. Kateri nalog ima prednost po pravilu minimalnega kritičnega koeficienta?', [
    'Y, ker ima najzgodnejši rok', 'X, ker ima KK = 1,33', 'Z, ker ima KK = 1,00', 'Y, ker ima KK = 2,00'], 2,
    'KK = čas do roka / preostali čas dela: X 8/6 = 1,33; Y 4/2 = 2,00; Z 5/5 = 1,00. Najmanjši je pri Z.'),
  Q('i36ae48e7b8', 'Do roka naloga je še 12 dni, preostalo delo traja 6 dni in obsega 3 operacije. Kolikšna je časovna rezerva na operacijo?', [
    '2 dni', '6 dni', '4 dni', '0,5 dneva'], 0,
    'Rezerva = 12 − 6 = 6 dni; na operacijo 6 / 3 = 2 dni.'),
  Q('i48a6009b6d', 'Nalogi: N1 50 kosov (stroj M 6 min, stroj K 9 min), N2 40 kosov (M 5 min, K 6 min), N3 30 kosov (M 8 min, K 8,8 min). Zmogljivost M je 600 min, K ima dovolj časa. Kateri nalog po indeksni metodi prestavimo z M na K?', [
    'N1', 'N2', 'N2 in N3', 'N3'], 3,
    'Vse na M: 300 + 200 + 240 = 740 min > 600. Indeksi za K: N1 1,5; N2 1,2; N3 1,1. Prestavimo N3 (najmanjši indeks): M = 500 min.'),
  Q('i07a74bd5f8', 'Po indeksni metodi sta N1 (50 kosov po 6 min) in N2 (40 kosov po 5 min) na stroju M, N3 (30 kosov po 8,8 min) pa na stroju K. Kolikšen je skupni čas izdelave vseh nalogov?', [
    '740 min', '764 min', '780 min', '890 min'], 1,
    'M: 300 + 200 = 500 min; K: 30 · 8,8 = 264 min; skupaj 764 min.'),
  Q('i0c7f347ccc', 'Trije nalogi gredo najprej na tisk, nato na vezavo: X (tisk 2 h, vezava 5 h), Y (4 h, 1 h), Z (3 h, 3 h). Kolikšen je skupni čas izvedbe vseh nalogov pri zaporedju X, Y, Z (terminiranje naprej)?', [
    '11 ur', '9 ur', '18 ur', '12 ur'], 3,
    'Tisk: X 0-2, Y 2-6, Z 6-9. Vezava: X 2-7, Y 7-8, Z 9-12. Skupni čas 12 ur.'),
  Q('i25fb2e76c9', 'Oddelek ima na začetku 40 ur čakajočega dela. V štirih tednih pride 60, 55, 70 in 50 ur dela, oddelek vsak teden opravi 58 ur. Koliko ur dela čaka po 4. tednu?', [
    '43 ur', '40 ur', '3 ure', '275 ur'], 0,
    'Vhod 235 ur, izhod 4 · 58 = 232 ur; čakajoče delo 40 + 235 − 232 = 43 ur.'),
];

/* ------------------------------------------------ projekti ------------------------------------------------ */
const racProjekti = [
  Q('ie56feceb77', 'Projekt uvedbe spletne trgovine: A (4 dni, brez predhodnic), B (6, A), C (3, A), D (5, C), E (2, B ter D), F (3, B). Koliko dni traja projekt?', [
    '13 dni', '14 dni', '23 dni', '12 dni'], 1,
    'Poti: A-B-E 12, A-B-F 13, A-C-D-E 4 + 3 + 5 + 2 = 14 dni. Najdaljša pot določa trajanje.'),
  Q('i19a5d12c0b', 'Projekt: A (4 dni, brez predhodnic), B (6, A), C (3, A), D (5, C), E (2, B ter D), F (3, B). Katera je kritična pot?', [
    'A-B-F', 'A-B-E', 'A-C-D-E', 'A-C-D-F'], 2,
    'A-C-D-E traja 14 dni, A-B-F 13, A-B-E 12; A-C-D-F ni pot v tej mreži.'),
  Q('iec4b5a57ef', 'Projekt: A (4 dni, brez predhodnic), B (6, A), C (3, A), D (5, C), E (2, B ter D), F (3, B). Kolikšna je časovna rezerva aktivnosti B?', [
    '0 dni', '2 dni', '4 dni', '1 dan'], 3,
    'Prvi možni začetek B je 4. Zadnji možni zaključek B = min(zadnji začetek E = 12, zadnji začetek F = 11) = 11, zadnji začetek 5. R = 5 − 4 = 1 dan.'),
  Q('i8e7f523863', 'Projekt: A (4 dni, brez predhodnic), B (6, A), C (3, A), D (5, C), E (2, B ter D), F (3, B). Kolikšen je prvi možni začetek aktivnosti E?', [
    '12. dan', '10. dan', '7. dan', '14. dan'], 0,
    'E čaka na B (konča 10) in D (konča 4 + 3 + 5 = 12); prvi možni začetek = max(10, 12) = 12.'),
  Q('ib454de974d', 'Projekt traja 14 dni. Aktivnost F (3 dni) je zadnja aktivnost na svoji poti in nima naslednic. Kolikšen je njen zadnji možni začetek?', [
    '10. dan', '14. dan', '11. dan', '13. dan'], 2,
    'Zadnji možni zaključek F je konec projekta (14); zadnji možni začetek = 14 − 3 = 11.'),
  Q('i3f8211249c', 'Projekt ima kritično pot A-C-D-E (14 dni), drugi poti sta A-B-F (13) in A-B-E (12). Skrajšanje stane na dan: A 500, B 100, C 300, D 200, E 400 EUR. Katero aktivnost skrajšamo, če želimo projekt skrajšati za 1 dan čim ceneje?', [
    'D za 200 EUR', 'B za 100 EUR', 'A za 500 EUR', 'C za 300 EUR'], 0,
    'Skrajšamo le kritične aktivnosti (A, C, D, E); najcenejša je D. B je nekritična, njeno skrajšanje projekta ne skrajša.'),
  Q('i4d92afb5ea', 'Kritična pot A-C-D-E traja 14 dni, pot A-B-F 13 dni, pot A-B-E 12 dni. Skrajšanje stane na dan: A 500, B 100, C 300, D 200, E 400, F 250 EUR; vsako aktivnost lahko skrajšamo največ za 2 dni. Koliko najmanj stane skrajšanje projekta za 2 dni?', [
    '400 EUR', '700 EUR', '500 EUR', '300 EUR'], 2,
    'Prvi dan D (200): obe daljši poti trajata 13. Drugi dan moramo skrajšati obe: D + B (200 + 100 = 300) je ceneje od A (500). Skupaj 500 EUR.'),
  Q('ic9a5ad1016', 'Za aktivnost so ocene trajanja: optimistično 3, najverjetnejše 5, pesimistično 13 dni. Kolikšno je pričakovano trajanje po metodi PERT?', [
    '7 dni', '5 dni', '8 dni', '6 dni'], 3,
    't = (3 + 4 · 5 + 13) / 6 = 36 / 6 = 6 dni. Navadno povprečje treh ocen (7) je napačno.'),
  Q('i8f396d94e4', 'Za aktivnost so ocene trajanja: optimistično 3, najverjetnejše 5, pesimistično 13 dni. Kolikšna je varianca trajanja po metodi PERT?', [
    '2,78', '1,67', '10,00', '16,67'], 0,
    'σ² = ((13 − 3) / 6)² = 1,667² = 2,78; standardni odklon je 1,67.'),
  Q('i827c23c3f6', 'Kritične aktivnosti imajo variance 1, 4 in 2,25 (tedni²). Kolikšen je standardni odklon trajanja projekta?', [
    '4,50 tedna', '2,69 tedna', '7,25 tedna', '2,25 tedna'], 1,
    'σ²_KP = 1 + 4 + 2,25 = 7,25; σ_KP = √7,25 = 2,69. Seštevanje standardnih odklonov (1 + 2 + 1,5 = 4,5) je napačno.'),
  Q('iaab56a8993', 'Pričakovano trajanje projekta je 30 tednov, standardni odklon 4 tedne. Kolikšna je verjetnost, da bo projekt končan v 34 tednih (z = 1 ustreza 84,1 %)?', [
    '15,9 %', '97,7 %', '84,1 %', '50,0 %'], 2,
    'z = (34 − 30) / 4 = 1; P(Z ≤ 1) = 84,1 %.'),
];

/* ================================================ KARTICE ================================================ */
const karticePlaniranje = [
  ['Hierarhija planov', 'Dolgoročni plan fiksnih zmogljivosti → mesečni plan → operativni plan → MRP → lansiranje in kontrola izdelave.'],
  ['Mesečno planiranje', '6-18 mesecev, po mesecih, za družine proizvodov; usklajevanje s sezonskimi nihanji.'],
  ['Izravnavanje prodaje', 'Diferenciacija cen, promocija izven sezone, odlogi dobave in rezervacije, proizvodi z drugačno sezonsko komponento.'],
  ['Načini kratkoročnega prilagajanja', 'Zaloge, nadure in skrajšani delovni čas, zaposlovanje in odpuščanje, več ali manj kooperantov.'],
  ['Strategija sledenja', 'Obseg izdelave sledi povpraševanju; število zaposlenih niha, sezonskih zalog ni.'],
  ['Strategija enakomerne proizvodnje', 'Stalna proizvodnja in število zaposlenih; nihanja pokrijejo sezonske zaloge.'],
  ['Metoda »poskusi in popravi«', 'Ovrednotimo stroške nekaj pristopov in izberemo najcenejšega; ni nujno optimum.'],
  ['Linearno programiranje', 'Odločitvene spremenljivke, ciljna funkcija, omejitve; optimum v vogalu območja možnih rešitev.'],
  ['Operativni plan', 'Kateri modeli, koliko in kdaj; tedenski, nekaj tednov do mesecev; vez med trženjem in izdelavo.'],
  ['Razpoložljivo za dobavo', 'Trenutna zaloga + kumulativni operativni plan − kumulativna sprejeta naročila.'],
  ['Končna zaloga v operativnem planu', 'Začetna zaloga + operativni plan − povpraševanje tedna (napoved ali naročila, če jih je več).'],
  ['Grobo planiranje zmogljivosti', 'Preizkus operativnega plana na kritičnih resursih: Σ plan · normativ.'],
  ['Podrobno planiranje zmogljivosti', 'Iz plana lansiranja (MRP) za vse resurse; neomejeno obremenjevanje.'],
  ['Vhodno-izhodna kontrola', 'Hitrost lansiranja uskladi z zmogljivostjo; kontrolira vrste in pretočne čase.'],
  ['Indeksna metoda', 'Indeks = čas na stroju / najkrajši čas; s preobremenjenega stroja najprej prestavimo nalog z najmanjšim indeksom.'],
  ['Kritični koeficient', 'Čas do roka / preostali čas izdelave; KK < 1 pomeni zamujanje.'],
  ['Najkrajši čas izdelave', 'Prednostno načelo, ki da najkrajši povprečni pretočni čas.'],
  ['Dispečiranje', 'Preskrba delovnih mest z materialom, orodjem, dokumentacijo; prenos polproizvodov.'],
];

const karticeZalogeKakovost = [
  ['EOQ', 'Q_opt = √(2DS/V); TC = (Q/2)·V + (D/Q)·S.'],
  ['Točka ponovnega naročila', 'TPN = d · DR (deterministično); TPN = poraba v DR + VZ (stohastično).'],
  ['Varnostna zaloga', 'VZ = z · σ_DR; periodični sistem: VZ = z · σ_(R+DR).'],
  ['Proizvodna serija', 'Q_opt = √(2DS / (V(1 − d/p))); največja zaloga Q(1 − d/p).'],
  ['Količinski popusti', 'TC = (Q/2)V + (D/Q)S + D·NC; primerjaj dopustni Q_opt in mejne količine popustov.'],
  ['Ciljna zaloga', 'CZ = poraba v (R + DR) + VZ; naročimo CZ − trenutna zaloga.'],
  ['Kolporterjev model', 'Optimalna raven storitve = C_i / (C_i + C_p).'],
  ['ABC razvrstitev', 'Po letni vrednosti porabe; A kontinuirano in natančno, C periodično z več zaloge.'],
  ['Neodvisno in odvisno povpraševanje', 'Neodvisno določa trg (obnavljanje zalog); odvisno izračunamo iz plana (MRP).'],
  ['Vložki MRP', 'Operativni plan, kosovnice, stanje zalog z odprtimi nalogi.'],
  ['Koraki MRP', 'Neto potrebe → velikost serije → časovni zamik → eksplozija komponent.'],
  ['Silver-Meal', 'Izberi T z najmanjšim (S + stroški zalog do T) / T; ustavi se, ko strošek na obdobje naraste.'],
  ['Časovna rezerva', 'R = zadnji možni začetek − prvi možni začetek; kritične aktivnosti imajo R = 0.'],
  ['PERT', 't = (a + 4m + b)/6; σ² = ((b − a)/6)²; z = (D − T_KP)/σ_KP.'],
  ['Skrajševanje projekta', 'Skrajšaj kritično aktivnost z najnižjim stroškom na dan; preveri, ali je kritičnih več poti.'],
  ['Notranji in zunanji vidik kakovosti', 'Notranji: skladnost s specifikacijami (glas procesa). Zunanji: pričakovanja kupcev (glas kupca).'],
  ['Stroški kakovosti', 'Preprečevanje, preverjanje skladnosti, notranji in zunanji stroški neustrezne kakovosti.'],
  ['Določljivi vzroki variabilnosti', 'Posebni dogodki (orodje, material, delavec); poiščemo in odpravimo jih.'],
];

module.exports = {
  decks: [
    { id: 'mpsp-sistem-planiranja', name: 'Sistem planiranja in kontrole izdelave', calc: false, questions: sistem },
    { id: 'mpsp-mesecno', name: 'Mesečno (agregatno) planiranje izdelave', calc: false, questions: mesecno },
    { id: 'mpsp-operativno', name: 'Operativno planiranje izdelave', calc: false, questions: operativno },
    { id: 'mpsp-zaloge', name: 'Uravnavanje zalog', calc: false, questions: zaloge },
    { id: 'mpsp-mrp', name: 'Planiranje potreb po materialih (MRP)', calc: false, questions: mrp },
    { id: 'mpsp-terminiranje', name: 'Terminiranje in kontrola izvedbe', calc: false, questions: terminiranje },
    { id: 'mpsp-projekti', name: 'Planiranje in kontrola projektov', calc: false, questions: projekti },
    { id: 'mpsp-kakovost', name: 'Management kakovosti', calc: false, questions: kakovost },
    { id: 'mpsp-rac-planiranje', name: 'Računske: mesečno in operativno planiranje', calc: true, questions: racPlaniranje },
    { id: 'mpsp-rac-zaloge', name: 'Računske: uravnavanje zalog', calc: true, questions: racZaloge },
    { id: 'mpsp-rac-mrp', name: 'Računske: MRP in velikost serij', calc: true, questions: racMrp },
    { id: 'mpsp-rac-terminiranje', name: 'Računske: terminiranje', calc: true, questions: racTerminiranje },
    { id: 'mpsp-rac-projekti', name: 'Računske: projekti (CPM, PERT)', calc: true, questions: racProjekti },
  ],
  cards: [
    { id: 'mpsp-c-planiranje', name: 'Pojmi: planiranje in terminiranje', cards: karticePlaniranje },
    { id: 'mpsp-c-zaloge-kakovost', name: 'Pojmi: zaloge, MRP, projekti, kakovost', cards: karticeZalogeKakovost },
  ],
};
