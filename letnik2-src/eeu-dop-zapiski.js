/* Ekonomika EU in Slovenija - zapiski za snov po kolokviju (delni izpit): dinamični učinki integracije, trg dela in
   migracije, pravo in institucije EU, evropski monetarni sistem, EMU in ECB, fiskalna politika in SGP, proračun EU.
   Lastna ubeseditev po temah, lastni zgledi (izmišljene države in številke, preračunano s preveri.py).
   Aktualna dejstva preverjena za stanje konec 2026 (glej POROCILO.md). */

const NOTES = `
## Dinamični učinki integracije: gospodarska rast

### Statični in dinamični učinki
- **Statični (alokacijski) učinki** integracije so enkratni: ustvarjanje in preusmerjanje trgovine, prihranki obsega, večja konkurenca. Proizvod se poveča na višjo raven, nato pa ostane tam.
- **Dinamični učinki** vplivajo na **stopnjo rasti** BDP: integracija izboljša investicijsko klimo, pospeši kopičenje kapitala in širjenje znanja.
- Ločimo dve časovni obzorji:

| | Srednjeročni učinki | Dolgoročni učinki |
|---|---|---|
| Kaj se kopiči | fizični kapital (stroji, zgradbe, oprema) | tehnološki kapital (znanje, R&R, inovacije) |
| Mejni donos | padajoč | ne pada (nova znanja so vedno mogoča) |
| Učinek na rast | začasno višja rast do novega ravnotežja | trajno višja stopnja rasti |
| Ravnotežje | se vzpostavi (K/L se ustali) | se ne vzpostavi, rast se nadaljuje |
| Empirični dokazi | razmeroma jasni | težko jih je najti |

### Solowov diagram (srednjeročni okvir)
- Predpostavke: EU obravnavamo kot eno zaprto gospodarstvo s popolnoma integriranim trgom dela in kapitala ter eno samo tehnologijo.
- **Abscisa:** kapitalska opremljenost dela **K/L**. **Ordinata:** BDP na zaposlenega **GDP/L** (produktivnost dela).
- **Krivulja GDP/L** narašča, a vedno počasneje (padajoči mejni produkt kapitala pri dani tehnologiji in danem delu).
- **Krivulja investicij s·(GDP/L):** investicije na zaposlenega so stalen delež s (investicijska stopnja) proizvoda, zato ima enako obliko kot GDP/L, le nižje.
- **Premica amortizacije δ·(K/L):** odliv kapitala zaradi obrabe; narašča linearno z K/L.
- **Ravnotežje (točka A):** investicije = amortizacija. Levo od A je priliv kapitala večji od odliva, zato K/L raste; desno od A je odliv večji in K/L pada. Gospodarstvo se vedno pomakne proti A.

### Trije srednjeročni učinki integracije
1. **Alokacijski učinek (E₀ → E₁):** zaradi prihrankov obsega, združitev in večje konkurence se krivulja GDP/L premakne navzgor. Pri **nespremenjenem K/L** dobimo več proizvoda - brez novih investicij.
2. **Učinek spodbujanja investicij (E₁ → E₂):** ker je proizvod večji, so večje tudi investicije (s·GDP/L); krivulja investicij se premakne navzgor. Pri starem K/L so investicije večje od amortizacije, zato K/L raste do novega presečišča z amortizacijo (točka C). Proizvod na zaposlenega se še poveča (investicijsko spodbujena rast).
3. **Dodatni (bonusni) učinek (E₂ → E₃):** integracija zmanjša tveganja in poveča donosnost, zato se poveča **investicijska stopnja s**. Krivulja investicij se še enkrat premakne navzgor, K/L in GDP/L še narasteta.
> Rast v srednjem roku je torej višja le v **času prehoda** do novega ravnotežja. Ko je K/L dosežen, se stopnja rasti vrne na dolgoročno raven, proizvod pa ostane trajno višji.

> **Zgled (Solow z izmišljeno funkcijo).** Naj bo GDP/L = A·√(K/L), s = 0,20, δ = 0,05. V ravnotežju je s·A·√k = δ·k, torej k* = (s·A/δ)².
> - Pred integracijo (A = 10): k* = (0,2 · 10 / 0,05)² = 1 600; GDP/L = 10 · 40 = **400**.
> - Alokacijski učinek (A = 11, k še 1 600): GDP/L = 11 · 40 = **440**.
> - Učinek spodbujanja investicij: k* = (0,2 · 11 / 0,05)² = 1 936; GDP/L = 11 · 44 = **484**.
> - Bonusni učinek (s naraste na 0,25): k* = (0,25 · 11 / 0,05)² = 3 025; GDP/L = 11 · 55 = **605**.

### Dolgoročni učinki
- Investicije v **tehnološki kapital** (R&R, izobraževanje, IKT) nimajo padajočega mejnega donosa: GDP/L v diagramu je **premica**, investicije so ves čas večje od amortizacije, ravnotežja ni, rast je trajna.
- Integracija lahko dolgoročno rast poveča z večjim trgom za inovacije, hitrejšim širjenjem znanja in večjo konkurenco.
- Empirično je trajno višjo rast težko dokazati, zato se analiza običajno osredotoča na srednji rok.

### Empirična dejstva
- Države so v letih po vstopu praviloma rasle hitreje kot zahodnoevropsko povprečje (največ Španija in Portugalska po 1986, baltske države po 2004); izjema je bila Grčija po 1981.
- Empirične študije (na primer Badinger) ocenjujejo, da sta povojna evropska integracija in liberalizacija v okviru GATT skupaj precej povečali BDP na prebivalca; del učinka pripisujejo kopičenju kapitala, del tehnologiji.
- Rast produktivnosti dela razčlenimo na: rast **celotne faktorske produktivnosti** (tehnološki napredek), **investicije v IKT kapital** in **investicije v ostali kapital** (kapitalsko poglabljanje).
- **Konvergenca:** manj razvite članice (nizek K/L) imajo višji mejni donos kapitala, zato po vstopu pritegnejo investicije in rastejo hitreje (dohitevanje). Slovenija po kupni moči dosega okrog dobrih 90 % povprečja EU, a zaostaja pri produktivnosti, vhodnih tujih neposrednih investicijah in izdatkih za R&R.

## Vpliv integracije na trg dela

### Zakaj je trg dela občutljiv
- Prost pretok delavcev je ena od **štirih svoboščin** (blago, storitve, kapital, osebe) že od Rimske pogodbe.
- Delovna in socialna zakonodaja sta pretežno v **pristojnosti držav članic** (subsidiarnost). Socialno poglavje je prišlo v pravni red z Maastrichtsko pogodbo.
- Ekonomska logika (učinkovitost, prožnost) se tu pogosto bije s socialno (enakost, pridobljene pravice).

### Prožen in tog trg dela
- **Prožen trg:** plača se prilagodi v presečišče ponudbe in povpraševanja (povpraševanje = mejni produkt dela, MPL). Ni neprostovoljne brezposelnosti, le **prostovoljna** (tisti, ki pri tržni plači nočejo delati).
- **Tog trg:** plača je nad ravnotežjem, zato je ponudba dela večja od povpraševanja - **neprostovoljna brezposelnost**.
- Vzroki togosti: kolektivna pogajanja in dolge kolektivne pogodbe, minimalna plača, zakonska zaščita zaposlitve (pogoji odpuščanja), nadomestila za brezposelnost in drugi socialni prejemki.
- **Ciklična brezposelnost:** v recesiji pade povpraševanje po delu; ker se plače ne znižajo, se poveča neprostovoljna brezposelnost.

### Kolektivna pogajanja in sindikati
- Sindikat zastopa delavce kot celoto in izpogaja plačo nad individualno ponudbo: **kolektivna ponudba dela** leži nad individualno.
- Posledica: višja plača, manjša zaposlenost, več neprostovoljne brezposelnosti.
- **Insajderji in outsajderji:** sindikat zastopa zaposlene (insajderje); brezposelni (outsajderji) pri pogajanjih nimajo glasu, zato višje plače plačajo z manjšo možnostjo zaposlitve.

> **Zgled (sindikalna plača).** Povpraševanje po delu: w = 50 − 0,5·L, individualna ponudba: w = 10 + 0,5·L (w v EUR/uro, L v tisočih delavcev).
> - Prožen trg: 50 − 0,5L = 10 + 0,5L → **L = 40**, **w = 30**.
> - Sindikat izpogaja w = 35: podjetja zaposlijo L = (50 − 35) / 0,5 = **30**, delati pa bi želelo L = (35 − 10) / 0,5 = **50**.
> - Neprostovoljna brezposelnost = 50 − 30 = **20 tisoč**; zaposlenost je padla za 10 tisoč.

### Minimalna plača in kazalniki
- Minimalna plača v EU **ni obvezna**; direktiva o ustreznih minimalnih plačah (2022) daje okvir za njihovo določanje, ne pa enotne ravni.
- **Stopnja brezposelnosti mladih** = brezposelni mladi / **aktivni** mladi. **Razmerje brezposelnosti mladih** = brezposelni mladi / **vsi** mladi te starosti. Ker je imenovalec pri razmerju večji, je razmerje vedno **manjše** od stopnje.
- Dolgoročno brezposelni so brez dela 12 mesecev ali več.
- EU ukrepi: **Jamstvo za mlade** (ponudba zaposlitve, šolanja, vajeništva ali pripravništva v štirih mesecih), **Evropski steber socialnih pravic** (20 načel; cilji do 2030: vsaj 78 % zaposlenost 20-64 let, vsaj 60 % odraslih v usposabljanju letno, vsaj 15 milijonov manj revnih ali socialno izključenih), program **SURE** (posojila državam za sheme skrajšanega delovnega časa v pandemiji).

## Prost pretok delavcev in migracije

### Pravni okvir
- **Delavci (PDEU):** prepoved diskriminacije na podlagi državljanstva pri zaposlitvi, plači in delovnih pogojih. Pravica iskati delo v drugi članici, se tam zaposliti brez delovnega dovoljenja, tam prebivati in ostati po koncu zaposlitve. Velja tudi za družinske člane. Omejitve: javni red, javna varnost, javno zdravje, del zaposlitev v javni upravi.
- **Državljanstvo EU** (Maastricht) razširi prosto gibanje tudi na **neaktivne** osebe; prej je veljalo le za ekonomsko aktivne. Dodaja volilno pravico na lokalnih in evropskih volitvah v državi prebivanja, konzularno zaščito, peticijo.
- **Schengen** (sporazum 1985) odpravi mejne kontrole, kar je ločeno od pravice do dela.
- **Koordinacija socialne varnosti** (uredbe, veljajo neposredno): praviloma veljajo predpisi države, kjer oseba dela. **Napoteni delavci** (do 24 mesecev) ostanejo zavarovani v matični državi.
- **Priznavanje poklicnih kvalifikacij** (direktiva iz 2005, posodobljena 2013): (1) **avtomatično** priznavanje na podlagi formalnih dokazil za sektorske poklice (zdravniki, medicinske sestre, zobozdravniki, babice, farmacevti, veterinarji, arhitekti); (2) avtomatično na podlagi poklicnih izkušenj (obrt, industrija, trgovina); (3) **splošni sistem**: medsebojno zaupanje, a priznavanje **ni avtomatično** (vloga), ob občutnih razlikah prilagoditveni ukrepi (preizkus, prilagoditveno obdobje).
- Ob širitvi 2004 so stare članice uvedle **prehodno obdobje do 7 let (2 + 3 + 2)**; trg dela so takoj odprle le VB, Irska in Švedska. Podobno je veljalo za Bolgarijo, Romunijo in Hrvaško.

### Teoretični model selitev (dve državi, MPL)
- Predpostavke: homogena delovna sila, polna zaposlenost, prožna plača = MPL. Domača država H ima višjo plačo kot tuja F, zato se delavci selijo iz F v H, dokler se plači ne izenačita.
- **Država priselitve H:** plača pade. Domači delavci izgubijo ploskev **A** (prenos k lastnikom kapitala); lastniki kapitala dobijo **A + B**. Neto dobiček H = **B**.
- **Država odselitve F:** plača naraste. Preostali delavci dobijo **F** (prenos od kapitala), lastniki kapitala izgubijo **D + F**; proizvod F pade za **D + E** (E so plače, ki so jih prej prejemali izseljenci). Ostali v F neto izgubijo **D** (blaginja preostalih prebivalcev F pade).
- Izseljenci zdaj zaslužijo **C + D + E**; če jih štejemo k F, se blaginja F poveča za **C**.
- **Skupaj:** svetovni proizvod se poveča (**B + C**), ker delo preide tja, kjer je bolj produktivno.

> **Zgled (selitev med Avalonijo in Borejo).** MPL = 60 − L v obeh državah (w v EUR/uro, L v tisočih). V Avaloniji dela 30 tisoč (w = 30), v Boreji 40 tisoč (w = 20).
> - Ob prostem pretoku: 60 − L_A = 60 − (70 − L_A) → L_A = 35, **w = 25**; preseli se **5 tisoč** delavcev.
> - Avalonija: A = (30 − 25) · 30 = 150; B = ½ · 5 · 5 = **12,5** (neto dobiček).
> - Boreja: F = (25 − 20) · 35 = 175; izpad proizvoda D + E = ½ · (25 + 20) · 5 = 112,5, od tega E = 20 · 5 = 100 in D = 12,5.
> - Izseljenci: plače 25 · 5 = 125 = C + D + E → C = 12,5. Svetovni dobiček B + C = **25**.

### Substitucija in komplementarnost
- **Substitucija:** tujci opravljajo isto delo kot domači.
  - Če so pripravljeni delati za **nižjo plačo**, delodajalci nadomestijo domače delavce: povpraševanje po domačih pade, zaposlenost domačih se zmanjša, tujih poveča. Ker tujcev pride več, kot domačih izgubi delo, skupna zaposlenost in BDP rasteta.
  - Če tujci delajo le pod **enakimi pogoji**, se kolektivna in individualna ponudba premakneta (povečata); sindikati prej ali slej privolijo v nižjo plačo, skupna zaposlenost se poveča.
- **Komplementarnost:** tujci (pogosto manj izobraženi) dopolnjujejo domače izobražene delavce in kapital; povpraševanje po domačih delavcih naraste - rezultat »win-win«.
- Empirično priselitve pogosto **povečajo** zaposlenost in BDP in **ne povečajo** brezposelnosti; države z večjim deležem tujcev nimajo višje brezposelnosti.
- Kljub temu je **mobilnost v EU nizka**: jezik, stanovanja, pokojninski sistemi, prenos nadomestil, regulirani poklici, kultura.
- Migracije iz tretjih držav: skupni evropski azilni sistem, dublinska ureditev (odgovorna je praviloma država prvega vstopa), Frontex, pakt o migracijah in azilu (sprejet 2024).

## Pravo EU

### Viri prava
- **Primarno pravo:** ustanovitvene pogodbe (danes Pogodba o EU - PEU in Pogodba o delovanju EU - PDEU) in Listina temeljnih pravic. EU nima ustave.
- **Sekundarno pravo** (akti institucij):

| Akt | Zavezuje | Naslovniki | Prenos v nacionalno pravo |
|---|---|---|---|
| Uredba | v celoti | vsi | ni potreben, velja neposredno (kot zakon) |
| Direktiva | glede cilja | države članice | potreben; država izbere obliko in metode |
| Odločba (sklep) | v celoti | določeni naslovniki | ni potreben |
| Priporočilo | ne | - | - |
| Mnenje | ne | - | - |

- **Sodna praksa** Sodišča EU razlaga pogodbe in akte.
- **Pravni red EU (acquis)** je celota prava, ki ga mora prevzeti vsaka nova članica.

### Temeljna načela prava EU
- **Neposredni učinek:** posamezniki in podjetja se lahko pred nacionalnimi sodišči neposredno sklicujejo na pravo EU (sodba Van Gend en Loos, 1963).
- **Primarnost (prednost):** ob neskladju prevlada pravo EU nad nacionalnim (Costa proti ENEL, 1964; Factortame).
- **Avtonomnost:** pravni red EU je samostojen in ni del mednarodnega ali nacionalnega prava.

### Načeli odločanja
- **Nadnacionalnost:** odločitve EU zavezujejo tudi članice, ki so glasovale proti; Komisija ima neposredno moč (npr. prepove koncentracijo, kaznuje kartele); Sodišče uveljavlja primarnost.
- **Subsidiarnost** (člen 5 PEU): na področjih, ki niso v izključni pristojnosti EU, ukrepa EU le, če ciljev države same ne morejo zadovoljivo doseči in jih je zaradi obsega ali učinkov lažje doseči na ravni EU. Dopolnjuje ga **sorazmernost** (ukrep ne sme presegati potrebnega).
- Pristojnosti: **izključne** (carinska unija, konkurenčna pravila notranjega trga, denarna politika evroobmočja, skupna trgovinska politika, ohranjanje morskih bioloških virov), **deljene** (npr. notranji trg, kmetijstvo, okolje, energija) in **podporne** (npr. kultura, izobraževanje).

### Stebri
- **Maastricht (1993):** tristebrna struktura - 1. Evropske skupnosti (ekonomske zadeve, nadnacionalno), 2. skupna zunanja in varnostna politika, 3. pravosodje in notranje zadeve (oba medvladno). EU je obsegala vse tri stebre, Evropska skupnost le prvega.
- **Lizbona (2009):** EU postane enotna pravna oseba; pravosodje in notranje zadeve preidejo k nadnacionalnemu delu, zunanja in varnostna politika ostane medvladna (»dvostebrna« delitev).

## Institucije EU

| Institucija | Sestava | Glavne naloge | Odločanje |
|---|---|---|---|
| Evropski svet | voditelji držav ali vlad, predsednik Evropskega sveta, predsednica Komisije | politične usmeritve in prednostne naloge; ne sprejema zakonodaje | praviloma soglasje (konsenz) |
| Svet EU | po en minister iz vsake članice, sestava po področjih (npr. ECOFIN) | sozakonodajalec s Parlamentom, proračun, usklajevanje politik, mednarodni sporazumi | večinoma kvalificirana večina |
| Evropska komisija | po en komisar iz vsake članice, 5-letni mandat | predlaga zakonodajo (pobudo), izvršuje proračun in politike, varuh pogodb, zastopa EU (npr. v trgovini) | navadna večina, v praksi soglasje |
| Evropski parlament | 720 poslancev (2024-2029), neposredne volitve na 5 let, politične skupine | sozakonodajalec, proračun, nadzor (potrdi Komisijo, nezaupnica) | navadna večina |
| Sodišče EU | Sodišče (en sodnik iz vsake članice, generalni pravobranilci) in Splošno sodišče; mandat 6 let | enotna razlaga in uporaba prava EU, spori med članicami, institucijami in posamezniki | večina |
| Evropska centralna banka | Izvršilni odbor, Svet ECB, Razširjeni svet | denarna politika evroobmočja, bančni nadzor | glej poglavje o ECB |
| Evropsko računsko sodišče | en član iz vsake članice, sedež Luxembourg | revizija zakonitosti in gospodarnosti porabe sredstev EU | - |

- **Razlikuj:** Evropski svet (voditelji, usmeritve), Svet EU (ministri, zakonodaja) in **Svet Evrope** (mednarodna organizacija iz 1949 zunaj EU, človekove pravice, ESČP v Strasbourgu).
- **Predsednik Evropskega sveta:** mandat 2,5 leta, enkrat ponovljiv (funkcija od Lizbone; od decembra 2024 António Costa).
- **Predsedovanje Svetu EU** kroži na 6 mesecev; tri zaporedne predsedujoče tvorijo **trio**. Slovenija je predsedovala v prvi polovici 2008 in v drugi polovici 2021.
- **Visoki predstavnik za zunanje zadeve in varnostno politiko:** od Lizbone; hkrati podpredsednik Komisije, predseduje Svetu za zunanje zadeve, pomaga mu Evropska služba za zunanje delovanje.
- Evropski parlament zaseda v **Strasbourgu** (plenarna zasedanja) in **Bruslju**, sekretariat je v **Luxembourgu**. Slovenija ima 9 poslancev.

## Sprejemanje odločitev

### Zakonodajni postopki
- **Redni zakonodajni postopek** (prej soodločanje): Komisija predlaga, Parlament (navadna večina) in Svet (kvalificirana večina) sta **enakovredna**; do treh branj, ob nesoglasju **spravni odbor**. Uporablja se za veliko večino zakonodaje.
- **Posebni postopki:**
  - **posvetovanje:** Svet odloči po posvetovanju s Parlamentom (mnenje Parlamenta ni zavezujoče);
  - **odobritev (soglasje):** Parlament akt le sprejme ali zavrne, brez amandmajev (pristopne pogodbe, nekateri mednarodni sporazumi).
- **Nacionalni parlamenti** (Lizbona) nadzirajo subsidiarnost v 8 tednih po objavi predloga: **rumeni karton** - tretjina glasov parlamentov; Komisija mora predlog ponovno pregledati (lahko ga ohrani z obrazložitvijo). **Oranžni karton** - navadna večina glasov; predlog ponovno presodita tudi Parlament in Svet in ga lahko zavrneta.
- **Okrepljeno sodelovanje:** skupina vsaj 9 članic sprejme pravila, ki veljajo le zanje (npr. razveza, enotni patent). Ime od Pogodbe iz Nice, prej (Amsterdam) »tesnejše sodelovanje«.

### Kvalificirana večina v Svetu EU - tri faze
| Obdobje | Pravilo |
|---|---|
| Rimska pogodba do Nice | tehtani glasovi (EU-15: skupaj 87, za sprejem 62) |
| Nica (od 2004/2005 do 2014/2017) | trojna večina: okrog 74 % tehtanih glasov, večina članic, vsaj 62 % prebivalstva na zahtevo |
| Lizbona (od 2014, v celoti od 2017) | **dvojna večina:** vsaj **55 % članic** (15 od 27) in vsaj **65 % prebivalstva** |

- **Blokirna manjšina:** vsaj **4 članice**, ki predstavljajo več kot **35 % prebivalstva**; če proti glasujejo le tri, je večina dosežena ne glede na prebivalstvo.
- **Okrepljena kvalificirana večina** (kadar predlog ne pride od Komisije ali visokega predstavnika): 72 % članic in 65 % prebivalstva.
- Vzdržan glas pri kvalificirani večini šteje kot glas proti.
- Z Nico so največ pridobile srednje velike države (Španija, Poljska), z Lizbono pa največje (po prebivalstvu) in najmanjše države.
- **Verjetnost sprejetja odločitve** (VSO) = število zmagovalnih koalicij / število vseh koalicij (2ⁿ). Pri 27 članicah je bila po Nici okrog 2-3 %, po Lizboni okrog 13 %: odločanje je postalo učinkovitejše.

> **Zgled (VSO v majhnem odboru).** Odbor ima štiri člane s 4, 3, 2 in 1 glasom (skupaj 10), za sprejem je potrebnih vsaj 7 glasov. Vseh koalicij je 2⁴ = 16. Zmagovalne so: {4,3}, {4,3,2}, {4,3,1}, {4,2,1}, {4,3,2,1} → 5 koalicij, **VSO = 5/16 = 31,25 %**. Če prag znižamo na 6 glasov, se dodata {4,2} in {3,2,1} → 7/16 = **43,75 %**: nižji prag pomeni lažje odločanje.

### Pogodbe po Rimski
| Pogodba | Podpis / veljavnost | Bistvo |
|---|---|---|
| Enotni evropski akt | 1986 / 1987 | enotni trg do 1992, več kvalificirane večine |
| Maastricht (PEU) | 1992 / 1993 | EU, tri stebri, državljanstvo, EMU, socialni protokol, subsidiarnost |
| Amsterdam | 1997 / 1999 | več soodločanja, tesnejše sodelovanje, prečiščene pogodbe; reforma institucij ni uspela |
| Nica | 2001 / 2003 | priprava na širitev: nova tehtanja glasov, sestava Komisije |
| Ustavna pogodba | 2004 | zavrnjena na referendumih v Franciji in na Nizozemskem 2005, ni začela veljati |
| Lizbona | 2007 / 2009 | dvojna večina, redni zakonodajni postopek, stalni predsednik Evropskega sveta, visoki predstavnik, rumeni in oranžni karton, Listina temeljnih pravic zavezujoča |

## Evropski monetarni sistem

### Nemogoči trikotnik
- Hkrati ni mogoče imeti vseh treh: **prost pretok kapitala**, **fiksni devizni tečaj** in **neodvisna denarna politika**. Izbrati je mogoče le dve:
  - prost pretok kapitala + neodvisna politika → plavajoči tečaj;
  - prost pretok kapitala + fiksni tečaj → denarna politika podrejena tečaju (ali monetarna unija);
  - fiksni tečaj + neodvisna politika → kapitalske kontrole.
- Logika: če CB poveča količino denarja, padejo obrestne mere, kapital odteka, valuta je pod pritiskom depreciacije. Pri fiksnem tečaju mora CB z deviznimi rezervami odkupovati svojo valuto, s čimer znova zmanjša količino denarja - neodvisnosti ni.

### Pred EMS
- **Bretton Woods (1944-1973):** fiksni tečaji do dolarja, dolar zamenljiv za zlato. Leta 1971 ZDA odpravijo zamenljivost, 1973 glavne valute preidejo na plavajoče tečaje.
- **Wernerjev načrt (1970):** prvi načrt monetarne unije, ki so ga onemogočili naftni šoki in inflacija.
- **Kača v predoru (Baselski sporazum, 1972):** evropske valute nihajo med seboj v pasu **±2,25 %** (največja kumulativna razlika med dvema valutama 4,5 %), skupaj pa v širšem pasu do dolarja (»predor«). Kača je razpadla zaradi **razlik v inflaciji**; po 1973 ostanejo v njej le Nemčija, Danska in Beneluks.

### EMS (1979): ECU, paritetna mreža, ERM
- **ECU:** košarica valut članic, uteži po BDP in deležu v trgovini; obračunska enota, ne gotovina. Vsaka valuta je imela centralni tečaj do ECU, iz njih izhaja **paritetna mreža** bilateralnih tečajev.
- **ERM (tečajni mehanizem):** sistem fiksnih, a prilagodljivih tečajev. Pas nihanja **±2,25 %** (ožji) oziroma **±6 %** (širši, sprva za italijansko liro, kasneje Španija, VB, Portugalska). Sodelovanje v ERM ni bilo obvezno.
- **Simetričnost:** ni sidrne valute, dolar nima vloge, intervencije so **neomejene in obojestranske** (tudi CB z močno valuto mora kupovati šibko). Prilagoditev centralnih tečajev (devalvacija, revalvacija) je terjala soglasje vseh.
- **Sterilizacija:** CB z močno valuto (Nemčija) je denar, ki ga je izdala ob intervencijah, umaknila iz obtoka (prodaja vrednostnih papirjev), da bi preprečila inflacijo.

### Tri faze ERM
| Faza | Obdobje | Značilnosti |
|---|---|---|
| Mehki ERM | 1979-1986 | različne inflacije, pogoste prilagoditve tečajev (okrog 12 do 1987), špekulativni napadi na šibke valute |
| Vodstvo Nemčije | 1987-1993 | države sledijo nizki inflaciji Bundesbanke, skoraj ni devalvacij, asimetričen sistem (»cona marke«) |
| Fleksibilni ERM | avgust 1993-1998 | pas razširjen na **±15 %** |

- **Kriza 1992-1993:** združitev Nemčije (visoke obrestne mere Bundesbanke), danski »ne« Maastrichtu, popolna liberalizacija kapitala (1990) - v nasprotju z nemogočim trikotnikom. Lira in funt **septembra 1992 izstopita** iz ERM; napadi se razširijo na druge valute. Odgovor: pas ±15 %.
- Kriza je pokazala, da so fiksni, a prilagodljivi tečaji ob prostem kapitalu ranljivi - to je okrepilo odločitev za **monetarno unijo**.

### ERM II (od 1999)
| | ERM I | ERM II |
|---|---|---|
| Sidro | ni (simetrična paritetna mreža) | evro (asimetrično, vse paritete do evra) |
| Pas nihanja | ±2,25 % in ±6 %, od 1993 ±15 % | standardni ±15 %, možen ožji (Danska ±2,25 %) |
| Intervencije | avtomatične, neomejene | avtomatične, neomejene, a ECB jih lahko ustavi, če ogrožajo stabilnost cen |

- ERM II je **predsoba evra**: država mora v njem biti vsaj dve leti brez napetosti in devalvacije.
- **Stanje konec 2026:** v ERM II je le še **danska krona** (Danska ima izjemo in evra ne namerava uvesti). Hrvaška (2023) in Bolgarija (2026) sta iz ERM II prešli v evroobmočje. Švedska ni v ERM II in s tem namenoma ne izpolni tečajnega kriterija.

## Evropska monetarna unija

### Teorija optimalnega valutnega območja (OVO)
- Skupna valuta pomeni izgubo **lastne denarne politike in deviznega tečaja**. To je drago ob **asimetričnih šokih** (šok prizadene le eno državo ali različno).
- Območje je »optimalno«, kadar ima druge mehanizme prilagajanja (Mundell in nasledniki):
  - **mobilnost dela** (Mundell): delavci se preselijo iz prizadete regije;
  - **prožnost plač in cen:** realni tečaj se prilagodi brez nominalnega;
  - **raznolikost proizvodnje** (Kenen): šoki posameznih panog se razpršijo;
  - **odprtost in medsebojna trgovina** (McKinnon): tečaj ima manjši učinek, koristi skupne valute so večje;
  - **fiskalni transferji** in politična solidarnost;
  - **podobnost preferenc** glede inflacije in rasti.
- **Endogenost OVO:** skupna valuta poveča trgovino, to uskladi gospodarske cikle, zato območje sčasoma bolj ustreza kriterijem.
- **Koristi skupne valute:** nižji transakcijski stroški, ni tečajnega tveganja, preglednost cen in več konkurence, več trgovine in investicij, verodostojna nizka inflacija. **Stroški:** izguba tečaja in denarne politike, ena obrestna mera za vse (»one size fits all«), nevarnost neravnovesij.
- Evroobmočje vseh kriterijev ne izpolnjuje (nizka mobilnost dela, toge plače, majhen proračun EU), zato so pomembna fiskalna pravila in mehanizmi pomoči.

### Maastrichtski konvergenčni kriteriji
| Kriterij | Referenčna vrednost |
|---|---|
| Inflacija | ne več kot **1,5 o. t.** nad povprečjem treh članic z najnižjo inflacijo |
| Dolgoročne obrestne mere | ne več kot **2 o. t.** nad povprečjem istih treh članic |
| Devizni tečaj | vsaj **2 leti v ERM II** brez hudih napetosti in devalvacije |
| Proračunski primanjkljaj | največ **3 % BDP** (ali znatno in vztrajno zmanjševanje proti 3 %) |
| Javni dolg | največ **60 % BDP** (ali zadovoljivo hitro zmanjševanje) |

- Poleg tega mora biti nacionalna zakonodaja skladna s pogodbami (neodvisnost centralne banke). Izpolnjevanje ocenjujeta Komisija in ECB v **konvergenčnih poročilih**.
- Monetarni kriteriji preprečujejo, da bi država z visoko inflacijo v uniji izgubljala konkurenčnost brez možnosti devalvacije; fiskalni varujejo pred prelivanjem zadolževanja na druge.
- Ob ustanovitvi so pri dolgu popustili (Belgija, Italija nad 60 %).

> **Zgled (konvergenčni test za izmišljeno Kalorijo).** Tri članice z najnižjo inflacijo: 1,0 %, 1,4 % in 1,9 %; njihove dolgoročne obrestne mere 2,6 %, 3,1 % in 3,3 %.
> - Referenčna inflacija = (1,0 + 1,4 + 1,9) / 3 + 1,5 = **2,93 %**.
> - Referenčna obrestna mera = (2,6 + 3,1 + 3,3) / 3 + 2 = **5,0 %**.
> - Kalorija: inflacija 2,7 %, obrestna mera 5,3 %, primanjkljaj 4,5 mrd EUR pri BDP 180 mrd EUR (= **2,5 %**), dolg 117 mrd EUR (= **65 %**). Izpolni inflacijo in primanjkljaj, ne izpolni obrestne mere; dolg je nad 60 % (sprejemljiv le ob zadovoljivem zmanjševanju).

### Faze EMU
| Faza | Obdobje | Vsebina |
|---|---|---|
| 1 | 1. 7. 1990-1993 | prost pretok kapitala, usklajevanje politik, sodelovanje centralnih bank (Delorsovo poročilo 1989) |
| 2 | 1. 1. 1994-1998 | Evropski monetarni inštitut (1994), neodvisnost CB, prepoved monetarnega financiranja države, Pakt stabilnosti in rasti (1997), ustanovitev ECB (1998), izbor članic in nepreklicna določitev tečajev |
| 3 | od 1. 1. 1999 | evro (1 EUR = 1 ECU) kot knjižni denar v 11 državah, enotna denarna politika, ERM II; 1. 1. 2002 bankovci in kovanci, do konca februarja 2002 umik nacionalnih valut |

### Širitev evroobmočja
| Leto vstopa | Države |
|---|---|
| 1999 | Avstrija, Belgija, Finska, Francija, Irska, Italija, Luksemburg, Nemčija, Nizozemska, Portugalska, Španija |
| 2001 | Grčija |
| 2007 | **Slovenija** |
| 2008 | Ciper, Malta |
| 2009 | Slovaška |
| 2011 | Estonija |
| 2014 | Latvija |
| 2015 | Litva |
| 2023 | Hrvaška |
| 2026 | Bolgarija (21. članica) |

- Zunaj evroobmočja so (konec 2026) Danska (izjema), Švedska, Češka, Madžarska, Poljska, Romunija. Vse razen Danske so se zavezale, da evro uvedejo, ko izpolnijo kriterije, a roka ni.
- **Slovenija:** v ERM II od 28. 6. 2004 (centralni tečaj 239,64 SIT/EUR, ves čas blizu paritete), evro 1. 1. 2007. Pred tem je Banka Slovenije vodila restriktivno politiko z nadzorom denarnih agregatov (M3); največ težav je bilo z inflacijo. Z evrom je izgubila denarno suverenost, guverner pa je član Sveta ECB.

## ECB in denarna politika

### Institucionalna ureditev
- **Evrosistem** = ECB + nacionalne centralne banke **držav evroobmočja** (od 2026: 21). **ESCB** = ECB + centralne banke **vseh 27** članic EU.
- **Izvršilni odbor:** predsednik, podpredsednik in 4 člani; mandat 8 let, brez ponovnega imenovanja, imenuje Evropski svet s kvalificirano večino. **Izvaja** denarno politiko in vodi tekoče posle, ne odloča o njej.
- **Svet ECB:** Izvršilni odbor + guvernerji centralnih bank evroobmočja. **Oblikuje** denarno politiko (ključne obrestne mere). Ker je guvernerjev več kot 18, glasovalne pravice guvernerjev **rotirajo** (največje države si delijo manj glasov, kot jih je, ostale prav tako); člani Izvršilnega odbora glasujejo vedno.
- **Razširjeni svet:** predsednik, podpredsednik in guvernerji vseh 27 CB; spremlja države zunaj evra (konvergenčna poročila), svetovalne in statistične naloge; prenehal bo, ko bodo vse članice v evru.
- **Nadzorni odbor:** bančni nadzor v okviru enotnega mehanizma nadzora.
- **Neodvisnost** (institucionalna, osebna, funkcionalna, finančna): ECB in NCB ne smejo sprejemati navodil institucij EU ali vlad. **Prepovedano je monetarno financiranje** (ECB ne sme kupovati obveznic na primarnem trgu).
- **Demokratična odgovornost:** letno poročilo Parlamentu, zaslišanja v Odboru za ekonomske in monetarne zadeve, tiskovne konference po sejah. Predsednik Sveta EU (v praksi predsednik Evroskupine) in član Komisije se lahko udeležita sej Sveta ECB brez glasovalne pravice.
- **Evroskupina:** neformalno srečanje finančnih ministrov evroobmočja; **ECOFIN** je sestava Sveta EU s finančnimi ministri vseh članic.

### Cilj
- Prednostni cilj (PDEU): **stabilnost cen**. Brez poseganja v ta cilj ECB podpira splošne ekonomske politike EU (rast, zaposlenost - cilji iz člena 3 PEU).
- Opredelitev: od strategije 2021 (potrjeno 2025) **simetričen cilj 2-odstotne inflacije (HICP) v srednjem roku** - odklona navzgor in navzdol sta enako nezaželena. Prej (1998-2021): »pod 2 %, a blizu 2 %«.
- Strategija temelji na ekonomski in denarno-finančni analizi.

### Standardni instrumenti
- **Odprte ponudbe:** **mejno posojilo** (banke si čez noč izposodijo pri CB; zgornja meja koridorja) in **mejni depozit** (banke čez noč naložijo presežke; spodnja meja). Tržna medbančna obrestna mera čez noč **€STR** (prej EONIA) se giblje med njima, ker nobena banka ne bo na trgu plačala več ali dobila manj kot pri CB.
- **Operacije odprtega trga:** **operacije glavnega refinanciranja** (tedenske, z dospelostjo en teden) in **dolgoročnejšega refinanciranja** (mesečne, praviloma 3 mesece).
- **Obvezne rezerve:** delež vlog, ki ga banke držijo pri CB.
- Ker je v sistemu veliko presežne likvidnosti, ECB od 2024 usmerja denarno politiko prek **obrestne mere za mejni depozit**; razmik med obrestno mero glavnega refinanciranja in mejnega depozita je bil septembra 2024 zožen na 0,15 o. t.
- ECB neposredno določa le svoje ključne obrestne mere; na tržne obrestne mere, kredite, cene premoženja, tečaj in pričakovanja vpliva posredno (**transmisijski mehanizem**).

### Nestandardni ukrepi
- **Negativna obrestna mera** za mejni depozit (2014-2022).
- **Kvantitativno rahljanje:** program **APP** (od 2015) - nakup obveznic (večinoma državnih) na **sekundarnem** trgu; program **PEPP** (2020, pandemija). Oba sta povečala bilanco Evrosistema; neto nakupi so se končali 2022, ponovno investiranje zapadlih papirjev pa do 2023 (APP) oziroma konca 2024 (PEPP).
- **Dolgoročnejše operacije** z daljšo ročnostjo in fiksno obrestno mero; **ciljno usmerjene (TLTRO)** za spodbujanje kreditiranja; **PELTRO** v pandemiji.
- **Bančna unija:** **enotni mehanizem nadzora** (ECB nadzira pomembne banke) in **enotni mehanizem za reševanje** z enotnim skladom za reševanje, ki ga financirajo banke (reševanje bank brez davkoplačevalskega denarja). Manjka še skupno jamstvo za vloge.

### Razlike v inflaciji med članicami
- Balassa-Samuelsonov učinek (dohitevanje produktivnosti v manj razvitih), napačen začetni konverzijski tečaj, različno oblikovanje plač, ekspanzivna fiskalna politika, asimetrični šoki (npr. cene energije). Država z višjo inflacijo izgublja konkurenčnost, ker ne more devalvirati.

## Fiskalna politika in Pakt stabilnosti in rasti

### Fiskalna politika v monetarni uniji
- Po prevzemu evra je fiskalna politika **edino makroekonomsko orodje** v rokah članice. Je počasnejša, manj zanesljiva in bolj politično pod vplivom kot denarna.
- **Avtomatični stabilizatorji:** davki in transferji (npr. nadomestila za brezposelnost), ki se sami odzovejo na cikel in delujejo **proticiklično**. Empirično pravilo: rast BDP, nižja za 1 o. t., poveča primanjkljaj za okrog **0,5 % BDP**.
- **Diskrecijska politika:** zavestni ukrepi vlade.
- **Ciklično prilagojeni primanjkljaj:** primanjkljaj, ki bi bil, če bi bila proizvodna vrzel (razlika med dejanskim in potencialnim BDP) enaka nič. V **recesiji** je dejanski primanjkljaj **večji** od ciklično prilagojenega, v **konjunkturi manjši**.

> **Zgled (ciklična prilagoditev).** Država Merovija ima primanjkljaj 4,2 % BDP, proizvodna vrzel je −2,4 %. Ciklična komponenta = 0,5 · 2,4 = 1,2 % BDP, ciklično prilagojeni primanjkljaj = 4,2 − 1,2 = **3,0 % BDP**.

### Zakaj usklajevati fiskalne politike
- **Trgovinske eksternalije:** ekspanzija ene države poveča njen uvoz in s tem izvoz partneric.
- **Eksternalije pri stroških zadolževanja:** veliko zadolževanje ene države lahko dvigne obrestne mere v celem območju ali pri šibkejših članicah.
- **Nevarnost monetizacije dolga** (pritisk na ECB) in **bankrota** članice (pritisk na reševanje, čeprav pogodba vsebuje določbo o **nereševanju** - »no bail-out«).
- **Teorija fiskalnega federalizma:** za prenos na raven EU govorijo eksternalije in ekonomije obsega; proti pa to, da je fiskalna politika zadnje nacionalno orodje, da vlade bolje poznajo domače razmere in da so preference različne (subsidiarnost).

### Pakt stabilnosti in rasti (SGP) do 2024
- Sprejet 1997 (velja od 1999), pravne osnove v Maastrichtski pogodbi. Velja za **vse članice**; **kazni** le za članice **evroobmočja**.
- **Preventivni del:** programi stabilnosti (evroobmočje) in konvergenčni programi (ostale), srednjeročni proračunski cilj (MTO).
- **Korektivni del:** **postopek v zvezi s čezmernim primanjkljajem (EDP)** ob preseženih 3 % (izjema pri hudi recesiji). Prvotne kazni: brezobrestni depozit 0,2 % BDP + 0,1 % BDP za vsako o. t. nad 3 %, največ 0,5 % BDP; depozit se lahko spremeni v globo.
- **2003:** Nemčija in Francija presežeta 3 %, Svet postopka ne nadaljuje → kriza verodostojnosti.
- **Reforma 2005:** več prožnosti (upoštevanje »vseh relevantnih dejavnikov«, MTO po državah, daljši roki).
- **Šesterček (2011):** 5 uredb in direktiva - **obrnjena kvalificirana večina** (predlog Komisije velja, razen če ga Svet zavrne s kvalificirano večino), **EDP tudi za dolg** (pravilo 1/20: razlika med dolgom in 60 % naj se letno zmanjša za 1/20), kazni že v preventivnem delu (obrestovani depozit 0,2 % BDP), postopek ob makroekonomskih neravnotežjih (MIP, kazen do 0,1 % BDP).
- **Dvojček (2013):** skupni proračunski koledar evroobmočja (programi do 30. aprila, osnutki proračunov do 15. oktobra, mnenje Komisije) in okrepljen nadzor držav v težavah.
- **Evropski semester** (od 2011): letni cikel usklajevanja proračunskih in strukturnih politik.
- **Fiskalni pakt** (Pogodba o stabilnosti, usklajevanju in upravljanju, 2012, velja od 2013): medvladna pogodba; **zlato pravilo** uravnoteženega proračuna (strukturni primanjkljaj največ **0,5 % BDP**, 1 % ob dolgu pod 60 %) v nacionalnem pravu, po možnosti v ustavi; samodejni korekcijski mehanizem; neodvisna fiskalna institucija (v Sloveniji Fiskalni svet).
- Pomoč državam v težavah: začasni **EFSF** (2010) in stalni **ESM** (2012).
- **Splošna odstopna klavzula** je bila aktivirana 2020-2023 (pandemija, energetska kriza).

### Reformirana pravila (veljajo od 30. 4. 2024)
- Referenčni vrednosti **3 % in 60 % BDP ostaneta** (sta v pogodbi).
- Vsaka država pripravi **nacionalni srednjeročni fiskalno-strukturni načrt** za **4 ali 5 let** (glede na dolžino volilnega mandata).
- Edini operativni kazalnik so **neto primarni izdatki** (izdatki brez obresti, diskrecijskih prihodkovnih ukrepov, sofinanciranja programov EU, cikličnih nadomestil za brezposelnost in enkratnih ukrepov).
- Pot izdatkov izhaja iz **analize vzdržnosti dolga** posamezne države (prilagojeno državi, ne enotno pravilo).
- **Prilagoditveno obdobje 4 leta**, podaljšljivo **do 7 let**, če se država zaveže reformam in naložbam.
- **Varovalo vzdržnosti dolga:** dolg nad 90 % BDP se mora zniževati v povprečju vsaj **1 o. t. BDP na leto**, dolg med 60 in 90 % vsaj **0,5 o. t.**
- **Varovalo odpornosti primanjkljaja:** prilagajanje se nadaljuje, dokler strukturni primanjkljaj ne pade na **1,5 % BDP**; letno vsaj **0,4 o. t.** (0,25 o. t. ob podaljšanem obdobju).
- **EDP zaradi primanjkljaja:** minimalna letna strukturna prilagoditev **0,5 % BDP**. Staro pravilo 1/20 je odpravljeno.
- **Kazni:** do **0,05 % BDP** vsakih 6 mesecev, dokler država ne ukrepa (manjše, a lažje uporabljive kazni).
- **Odstopni klavzuli:** splošna (hud upad v EU ali evroobmočju) in **nacionalna** (izjemne okoliščine v državi). Nacionalno klavzulo je od 2025 aktivirala večina članic za **višje obrambne izdatke** (do 1,5 % BDP letno odstopanja, 2025-2028).

### Kritika pakta
- Spodbuja **prociklično** politiko (v recesiji zahteva varčevanje), v dobrih časih države ne ustvarijo rezerv, velike države so se mu izognile, pravila so zapletena.

## Večletni finančni okvir in proračun EU

### VFO in letni proračun
- **Večletni finančni okvir (VFO):** določa **zgornje meje** odhodkov (skupaj in po razdelkih), prednostne naloge in delitev bremena; trenutno 7-letni (najmanj 5 let). Pred Lizbono »finančna perspektiva« (medinstitucionalni sporazum), od Lizbone **uredba Sveta**, sprejeta **soglasno** po **odobritvi Evropskega parlamenta**; politični dogovor predhodno doseže Evropski svet.
- Zgodovina: Delors I (1988-1992), Delors II (1993-1999), Agenda 2000 (2000-2006), 2007-2013, VFO 2014-2020, **VFO 2021-2027**. Komisija je julija 2025 predlagala naslednji VFO 2028-2034 (pogajanja tečejo).
- **Letni proračun:** predlog pripravi Komisija, sprejmeta ga Svet in Parlament (posebni postopek s spravnim odborom). Če proračun ni sprejet, se začasno uporablja dvanajstina proračuna prejšnjega leta na mesec.
- Proračun mora biti **uravnotežen** - primanjkljaj ni dovoljen. Velikost je okrog 1 % BND EU; nacionalni proračuni so več desetkrat večji. Proračun EU ne financira pokojnin, socialne varnosti ali temeljnih javnih storitev.

### Prihodki (lastni viri)
| Vir | Opis |
|---|---|
| Tradicionalni lastni viri | carine (in kmetijske ter sladkorne dajatve); država članica obdrži **25 %** za stroške pobiranja (do 2020: 20 %) |
| Vir na podlagi DDV | enotna vpoklicna stopnja **0,3 %** na usklajeno in navzgor omejeno osnovo DDV |
| Vir na podlagi nereciklirane plastične embalaže | **0,80 EUR na kg** (od 2021) |
| Vir na podlagi BND | **izravnalni** vir: pokrije razliko do odhodkov, delež države = njen delež v BND EU; daleč največji vir |
| Drugi prihodki | globe, davki uslužbencev EU, presežki prejšnjih let |

- **Zgornja meja lastnih virov** v VFO 2021-2027: **1,40 % BND EU** (prej 1,20 %); za odplačilo dolga NextGenerationEU začasno dodatnih 0,6 % BND.
- **Britanski rabat** (Fontainebleau, 1984): VB je dobila povrnjeni okrog **dve tretjini (66 %)** neto prispevka, ker je imela malo koristi od kmetijske politike; Avstrija, Nemčija, Nizozemska in Švedska so plačevale le **četrtino** svojega deleža za rabat (75-odstotni popust). Z brexitom je rabat odpadel; v VFO 2021-2027 imajo nekatere neto plačnice **pavšalna znižanja** prispevkov na podlagi BND.
- **Novi lastni viri** (na podlagi sistema trgovanja z emisijami - ETS, mehanizma za ogljično prilagoditev na mejah - CBAM in statistični vir na podlagi dobičkov podjetij) so konec 2026 še **predlogi**, o katerih se članice pogajajo.

> **Zgled (prispevek države Tarnije).** Odhodki EU so 190 mrd EUR, drugi viri (carine, DDV, plastika, ostalo) prinesejo 58 mrd EUR. Vir BND mora pokriti 190 − 58 = 132 mrd EUR; Tarnija ima 0,45 % BND EU, zato plača **594 mio EUR**. Na meji pobere 80 mio EUR carin: obdrži 20 mio, v proračun EU odda **60 mio EUR**. Za 40 000 ton nereciklirane plastike plača 40 000 000 kg · 0,80 = **32 mio EUR**.

### Odhodki
- Glavne postavke so zgodovinsko **skupna kmetijska politika** in **kohezijska politika**. Delež kmetijstva v odhodkih je padel s približno 60 % (1988) na slabo tretjino VFO: v VFO 2021-2027 ima SKP nekaj več kot 378 mrd EUR od 1 211 mrd EUR (tekoče cene, brez NextGenerationEU), torej okrog 31 %; z okrog 8 mrd EUR iz NextGenerationEU za razvoj podeželja okrog 387 mrd EUR. Delež kohezije se je povečal in je danes podobno velika postavka kot kmetijstvo; raste delež novih prednostnih nalog (raziskave, digitalizacija, migracije, obramba).
- **Evropski strukturni in investicijski skladi:** Evropski sklad za regionalni razvoj (ESRR), Evropski socialni sklad (ESS+), **Kohezijski sklad**, Evropski kmetijski sklad za razvoj podeželja (EKSRP), sklad za pomorstvo, ribištvo in akvakulturo.
- **Kriteriji kohezije:** Kohezijski sklad je namenjen **državam** z BND na prebivalca (po kupni moči) pod **90 %** povprečja EU; ESRR in ESS+ se dodeljujeta **regijam** glede na BDP na prebivalca (manj razvite pod 75 %, prehodne 75-100 %, bolj razvite nad 100 %). Slovenija ima dve kohezijski regiji: **vzhodno** (manj razvita) in **zahodno**.
- **Neto plačnice** (plačajo več, kot dobijo) so bogatejše članice (Nemčija, Francija, Nizozemska, Švedska, Avstrija, Danska ...), **neto prejemnice** pa manj razvite (Poljska je absolutno največja prejemnica). Slovenija je neto prejemnica.
- Neto položaj države = prejeta sredstva iz proračuna EU − vplačila v proračun EU.

### VFO 2021-2027 in NextGenerationEU
- VFO 2021-2027: okrog **1 074 mrd EUR v cenah 2018** (1 211 mrd v tekočih cenah); skupaj z NGEU okrog 1,8 bilijona EUR (cene 2018).
- **NextGenerationEU** (NGEU): začasni instrument za okrevanje po pandemiji covida-19, **750 mrd EUR** (cene 2018), ki si jih je **Komisija izposodila na finančnih trgih** v imenu EU; odplačilo do 2058.
  - Največji del je **Mehanizem za okrevanje in odpornost (RRF)**: 672,5 mrd EUR (cene 2018), od tega 360 mrd **posojil** in 312,5 mrd **nepovratnih sredstev**. Države ga črpajo na podlagi **načrtov za okrevanje in odpornost** (najmanj 37 % za podnebne in 20 % za digitalne cilje); izplačila so vezana na mejnike in cilje, RRF se izteče konec 2026.
  - Ostalo: REACT-EU, Sklad za pravični prehod, razvoj podeželja, Obzorje Evropa, InvestEU, rescEU.
- **Revizija VFO (februar 2024):** dodatna sredstva, med njimi **Instrument za Ukrajino** (50 mrd EUR za 2024-2027, nepovratna sredstva, posojila in jamstva), migracije in strateške tehnologije (STEP).
- Pet ciljev kohezijske politike 2021-2027: pametnejša, bolj zelena, bolj povezana, bolj socialna Evropa in Evropa bliže državljanom.

### Kako ločiš
- **VFO** (večletne zgornje meje, uredba, soglasje v Svetu) ≠ **letni proračun** (konkretni zneski, Svet + Parlament).
- **Zgornja meja lastnih virov** (% BND, koliko lahko EU največ vpokliče) ≠ **zgornja meja VFO** (koliko lahko porabi po razdelkih).
- **Kohezijski sklad** (država, 90 % BND) ≠ **ESRR/ESS+** (regija, BDP).
- **NGEU posojila** (država jih vrne) ≠ **NGEU nepovratna sredstva** (odplača EU iz proračuna).
`;

module.exports = { NOTES };
