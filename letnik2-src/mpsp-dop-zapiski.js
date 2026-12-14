/* Management proizvodnih in storitvenih procesov - zapiski za izpit: sistem planiranja, mesečno in operativno
   planiranje, uravnavanje zalog, MRP, terminiranje, projekti, kakovost. Lastna ubeseditev po temah, lastni
   primeri; vse številke preračunane s skripto preveri.py. */

const NOTES = `
## Sistem planiranja in kontrole izdelave

### Hierarhija planov
- Planiranje izdelave poteka v več ravneh. Vsaka nižja raven razčleni odločitve višje ravni in jih naredi bolj podrobne. Na vseh ravneh je cilj enak: **uskladiti potrebno zmogljivost** (izhaja iz predvidenega povpraševanja) **z razpoložljivo zmogljivostjo** (izhaja iz naših odločitev).

| Raven | Horizont | Časovna enota | Kaj planiramo | Stopnja agregiranosti |
|---|---|---|---|---|
| Dolgoročno planiranje fiksnih zmogljivosti | več let | leto | obrati, oprema, lokacija, stopnja avtomatizacije | zelo agregirano (skupine proizvodov) |
| Mesečno planiranje izdelave | 6-18 mesecev, najpogosteje 12 | mesec | obseg izdelave, število zaposlenih, zaloge, nadure, kooperanti | družine proizvodov |
| Operativno planiranje izdelave | nekaj tednov do nekaj mesecev | teden ali dan | kateri modeli, koliko in kdaj | posamezni modeli |
| Planiranje potreb po materialih (MRP) | kot operativni plan | teden ali dan | lansiranje nalogov za komponente in materiale | posamezne komponente |
| Lansiranje nalogov in kontrola izdelave | dnevi | ura, dan | zaporedje nalogov, delovna mesta, spremljanje | posamezni nalogi in operacije |

- Plani se med seboj ne razlikujejo samo po **planskem horizontu**, ampak tudi po **časovni enoti**, **planski frekvenci** (kako pogosto plan delamo) in **stopnji agregiranosti**. Bolj kot je plan dolgoročen, bolj je agregiran.
- Izhodišče vseh planov je **strateški plan** podjetja: kaj bomo proizvajali, za koga, na katerih trgih in s katerimi konkurenčnimi prednostmi.
- **Predvidevanje povpraševanja** je vložek na vseh ravneh: dolgoročno predvidevanje za fiksne zmogljivosti, srednjeročno za mesečni plan, kratkoročno za operativni plan.
- **Lansiranje** je prehod od planov k izvedbi: sprožimo izdelavne aktivnosti in nato spremljamo, ali izvedba sledi planu.

### Kako ločiš ravni
- Odločitev o **novem obratu ali lokaciji** je dolgoročna. Na srednji rok obratov ne moremo graditi, lahko pa spreminjamo število zaposlenih, nadure, zaloge in obseg kooperacije.
- **Število zaposlenih v sezoni in izven nje** je vprašanje mesečnega planiranja.
- **Koliko kosov modela X bo dokončanih v 14. tednu** je vprašanje operativnega plana.
- **Kdaj lansirati nalog za ohišje modela X** določi MRP.
- **Kateri nalog gre naslednji na stroj** določimo pri terminiranju.

### Planiranje zmogljivosti na posameznih ravneh
- Pri mesečnem planu primerjamo **agregatno** potrebno in razpoložljivo zmogljivost (pogosto samo na ozkih grlih).
- Pri operativnem planu izvajamo **grobo planiranje zmogljivosti**: hiter preizkus izvedljivosti plana na kritičnih resursih.
- Na ravni MRP izvajamo **podrobno planiranje zmogljivosti**: obremenitev vseh resursov na podlagi plana lansiranja nalogov.
## Dolgoročno planiranje fiksnih zmogljivosti: strategije

### Tri odločitve
- **Katera vrsta** zmogljivosti (ročni, mehanizirani ali avtomatizirani procesi; izbira po obsegu in širini programa, pogosto s prelomnimi točkami stroškov).
- **Kdaj in za koliko** povečati zmogljivost.
- **Kje** jo locirati (posamezna lokacija ali mreža obratov in skladišč).

### Kdaj: prehitevanje ali sledenje povpraševanju
| | Prehitevanje povpraševanja | Sledenje povpraševanju |
|---|---|---|
| bistvo | zmogljivost dodamo, preden jo povpraševanje potrebuje | zmogljivost dodamo, ko jo povpraševanje že preseže |
| primerno, ko | povpraševanje hitro raste, nepokrito povpraševanje je zelo drago, priložnost izriniti konkurenco | je presežna zmogljivost zelo draga, povpraševanje je zelo negotovo |
| slabost | neizkoriščena zmogljivost (oportunitetni strošek), večje tveganje ob napačni napovedi | izgubljen del povpraševanja, možna trajna izguba tržnega deleža |

### Za koliko: velike ali majhne enote
- **Ekonomije obsega:** stroški postavitve rastejo počasneje od velikosti obrata (**pravilo šestih desetin**: stroški ∝ zmogljivost^0,6), specializirani procesi znižajo stroške na enoto.
- **Disekonomije obsega:** višji stroški distribucije iz enega velikega obrata, večja kompleksnost in birokracija, večja izpostavljenost tveganjem.

> **Zgled (pravilo šestih desetin).** Obrat z zmogljivostjo 10 000 enot stane 4 mio €. Obrat z dvakratno zmogljivostjo stane približno 4 · 2^0,6 = 4 · 1,516 = **6,06 mio €**: za 100 % več zmogljivosti plačamo le okoli 52 % več.

## Ponovitev analize procesa: pretočni čas in variabilnost
- **Teoretični pretočni čas** je najkrajši možni čas za eno enoto (le aktivnosti na kritični poti). **Dejanski pretočni čas** = teoretični + čakanje (pa še priprava, kontrola, transport).
- **Učinkovitost pretočnega časa = teoretični / dejanski pretočni čas.** V storitvah je pogosto nekaj odstotkov.
- **Variabilnost** časov med prihodi in časov izvedbe povzroča čakalne vrste; čakanje hitro narašča, ko se izkoriščenost bliža 100 %. Zato potrebujemo **varnostno zmogljivost** (zmogljivost nad pričakovanim povpraševanjem).
- **Združevanje zmogljivosti** (ena skupna vrsta za več izvajalcev namesto ločenih vrst) skrajša čakanje pri isti zmogljivosti.
- Pretočni čas skrajšamo z manj dela na kritičnih aktivnostih (hitreje, odstranimo delo brez dodane vrednosti), s premikom dela na nekritične aktivnosti (več vzporednosti) in z manj čakanja (manj variabilnosti, več zmogljivosti).

> **Zgled (vloga za posojilo).** Obdelava vloge zahteva 45 minut dela, stranka pa odgovor dobi po treh delovnih dneh (3 · 8 h = 1 440 min). Učinkovitost pretočnega časa = 45 / 1 440 = **3,1 %**: skoraj ves čas vloga čaka.

## Mesečno (agregatno) planiranje izdelave

### Namen
- Usklajujemo zmogljivosti in povpraševanje na **srednji rok (6-18 mesecev)**, po mesecih, za **družine proizvodov** (proizvode s podobnimi zahtevami izdelave).
- Obseg izražamo agregatno: z vrednostjo prodaje, s količinskimi enotami (tone, litri) ali s **pogojnimi enotami**, ki so skupni imenovalec različnih proizvodov.
- Zgornjo mejo zmogljivosti določajo dolgoročne investicijske odločitve. Mesečni plan se ukvarja predvsem s **sezonskimi nihanji** povpraševanja.
- Cilj: usklajenost potrebne in razpoložljive agregatne zmogljivosti v vsakem mesecu, **s čim nižjimi stroški** (ali čim višjim prispevkom h kritju) ob upoštevanju ravni storitve in zadovoljstva zaposlenih.
- Če plan zajema več družin proizvodov, moramo določiti tudi **proizvodni program** (koliko katere družine).

### Dve možnosti usklajevanja
| Izravnavanje prodaje (vplivamo na povpraševanje) | Prilagajanje izdelave (vplivamo na zmogljivost) |
|---|---|
| diferenciacija cen (nižje cene izven sezone) | proizvodnja na zalogo (akumuliranje in črpanje zalog) |
| reklamiranje in promocija izven sezone | nadure in skrajšani delovni čas |
| odlogi dobave in rezervacije | zaposlovanje in odpuščanje (honorarni, za določen čas, redni) |
| uvajanje proizvodov z drugačno sezonsko komponento | več nakupov pri kooperantih v konici, manj izven nje |

- Izravnavanje prodaje je posebej pomembno v **storitvah**, ker storitev ne moremo shraniti v zalogo. Odlog dobave ima slabost: del kupcev je lahko nezadovoljen ali jih izgubimo.
- Diferenciacija cen **zmanjšuje** nihanja: povpraševanje izven sezone poveča, v konici pa ga nekoliko zniža.

### Čisti in kombinirani pristopi
| | Strategija sledenja (lovljenja) | Strategija enakomerne proizvodnje |
|---|---|---|
| Vzvod | spreminjanje števila zaposlenih (obseg izdelave sledi povpraševanju) | sezonske zaloge (akumuliramo izven sezone, črpamo v sezoni) |
| Zaloge | brez sezonskih zalog | visoke sezonske zaloge |
| Zaposleni | število niha | število je stalno |
| Fiksne zmogljivosti | morajo pokriti najvišje povpraševanje, zato so slabo izkoriščene | lahko so manjše in so dobro izkoriščene |
| Primerno, ko | delo je rutinsko, usposabljanje kratko, zaposlovanje poceni (storitve, turizem) | delo je zahtevno, usposabljanje dolgo, zaposlovanje drago |

- **Kombinirani pristop** združi oba: npr. nižja enakomerna proizvodnja v prvih mesecih z delnim akumuliranjem zalog in višja proizvodnja v konici.
- **Metoda »poskusi in popravi«** (v praksi najpogostejša): ovrednotimo stroške nekaj čistih in kombiniranih pristopov in izberemo najcenejšega. Enostavna, a ne zagotavlja optimuma, ker ovrednotimo le nekaj možnosti.
- Druge metode: linearno programiranje, linearna odločitvena pravila, multipla regresija.

### Stroški pri vrednotenju pristopov
- Stroški zaposlovanja in odpuščanja (na delavca).
- Stroški zalog (strošek enote v zalogi na mesec, praviloma na končno zalogo meseca).
- Stroški nadur (višja urna postavka), stroški kooperantov (dodatni strošek na enoto), stroški primanjkljaja.
- Plače rednega dela: če je skupno število delavec-mesecev v obeh pristopih enako, so plače enake in primerjamo le ostale stroške.

> **Zgled (kolesarske čelade).** Povpraševanje po četrtletjih je 1200, 1800, 2800 in 2200 čelad (skupaj 8000). En delavec v četrtletju izdela 100 čelad. Na začetku je 20 delavcev, začetne zaloge ni. Zaposlitev stane 500 EUR, odpustitev 800 EUR, čelada v zalogi 4 EUR na četrtletje (na končno zalogo).
> - **Sledenje:** potrebnih je 12, 18, 28 in 22 delavcev. Odpustimo 8, zaposlimo 6, zaposlimo 10, odpustimo 6: 8 · 800 + 16 · 500 + 6 · 800 = **19 200 EUR**.
> - **Enakomerna proizvodnja:** 8000 / 4 = 2000 čelad na četrtletje = 20 delavcev (brez sprememb). Končne zaloge: 800, 1000, 200, 0. Stroški zalog: 2000 · 4 = **8 000 EUR**.
> - Delavec-četrtletij je v obeh primerih 80, zato so plače enake. Cenejša je enakomerna proizvodnja.

### Linearno programiranje (proizvodni program)
- **Odločitvene spremenljivke** (npr. količine družin proizvodov), **ciljna funkcija** (maksimiramo prispevek h kritju ali minimiziramo stroške), **omejitve** (zmogljivosti oddelkov, povpraševanje, nenegativnost).
- Pri dveh spremenljivkah rešujemo grafično: omejitve določijo **območje možnih rešitev**, optimum je v enem od **vogalov** tega območja.
- Hitro pravilo pri eni omejitvi (eno ozko grlo): prednost ima proizvod z višjim **prispevkom h kritju na enoto časa ozkega grla**, ne tisti z višjim prispevkom na kos.

> **Zgled (ozko grlo v pražarni).** Mešanica A ima prispevek 6 EUR/kg in porabi 3 min pražilnika, mešanica B 4 EUR/kg in porabi 1,5 min. Na minuto ozkega grla: A = 2,00 EUR, B = 2,67 EUR. Prednost ima B, čeprav ima manjši prispevek na kilogram.

## Operativno planiranje izdelave

### Namen in mesto v hierarhiji
- Mesečni plan je agregaten, zato iz njega ne moremo nabavljati materiala ali terminirati operacij. **Operativni plan** določa, **katere modele, koliko in kdaj** bomo dokončali v naslednjih tednih.
- Je osnova za: ustrezno raven storitve in obljube dobavnih rokov, ustrezno izkoriščenost zmogljivosti (**grobo planiranje zmogljivosti**) in izvedbo **MRP**.
- Horizont: nekaj tednov do nekaj mesecev; planska frekvenca najpogosteje **teden** (lahko dan). Horizont mora biti vsaj tako dolg, kot traja izvedba vseh nabavnih in izdelavnih aktivnosti za izdelke v planu.
- Je **ključna vez med trženjem in izdelavo**: trženje prinese naročila in napovedi, izdelava z operativnim planom postavi osnovo za zaloge in zmogljivosti.
- Operativni plan lahko odstopa od predvidenega povpraševanja v posameznih tednih, ker upošteva omejitve zmogljivosti.
- Plan stabiliziramo s **planskimi obdobji**: bližnji tedni so »zamrznjeni« (spremembe niso več možne), oddaljeni so odprti za spremembe.

### Vrste operativnega planiranja
| | Izdelava na zalogo | Izdelava po naročilu | Kombinacija (npr. montaža po naročilu) |
|---|---|---|---|
| Sprožilec | predvideno povpraševanje | prejeto naročilo | komponente po napovedi, montaža po naročilu |
| Prednost | takojšnja dobava | fleksibilnost, upoštevanje posebnih zahtev | krajši dobavni rok kot po naročilu, več fleksibilnosti kot na zalogo |
| Slabost | manj fleksibilnosti, tveganje zalog | kupec čaka dobavni rok | zahtevnejše planiranje |

- Pri izdelavi na zalogo določa operativni plan raven storitve: v koliko primerih lahko povpraševanje pokrijemo iz zaloge.
- Kombinacija pride v poštev, ko so dobavni in izdelavni časi dolgi, kupci pa tako dolgih rokov ne sprejmejo.

### Kategorije operativnega plana (tabela po tednih)
- **Predvideno povpraševanje**: predvideni obseg prodaje v tednu.
- **Sprejeta naročila**: že potrjene odpreme v tednu.
- **Operativni plan izdelave (OP)**: zaveza izdelave, da bo v tednu dokončana določena količina.
- **Končna zaloga** = začetna zaloga + OP tega tedna − povpraševanje tega tedna (vzamemo predvideno povpraševanje oziroma sprejeta naročila, če jih je več). Negativna ali prenizka končna zaloga opozori, da je treba planirati dodatno izdelavo. Končna zaloga vsebuje sezonsko in varnostno zalogo.
- **Razpoložljivo za dobavo (RZD)**: del izdelave, ki še ni dodeljen sprejetim naročilom in ga lahko obljubimo novim kupcem. Omogoča realistične obljube dobavnih rokov.
- **RZD = trenutna zaloga + kumulativni OP − kumulativna sprejeta naročila** (vse do vključno obravnavanega tedna).

> **Zgled (akumulatorski vrtalnik).** Trenutna zaloga je 50 kosov. Predvideno povpraševanje v tednih 1-4 je 40 na teden, sprejeta naročila so 45, 30, 20 in 10, operativni plan je 0, 80, 0 in 80.
> - Končna zaloga: 50 + 0 − 45 = 5; 5 + 80 − 40 = 45; 45 − 40 = 5; 5 + 80 − 40 = **45**.
> - RZD: teden 1: 50 + 0 − 45 = 5; teden 2: 50 + 80 − 75 = 55; teden 3: 50 + 80 − 95 = 35; teden 4: 50 + 160 − 105 = **105**.

### Grobo planiranje zmogljivosti
- Hiter preizkus izvedljivosti operativnega plana na **kritičnih resursih**. Potrebna zmogljivost resursa v tednu = Σ (OP modela · normativ izdelave modela na tem resursu).
- Če je potrebna zmogljivost večja od razpoložljive, **spremenimo operativni plan** (prerazporedimo med tedni) ali **spremenimo zmogljivost** (nadure, dodatni delavci, kooperanti).

> **Zgled (lakirnica).** V tednu je plan 300 kosov modela M (0,2 h/kos v lakirnici) in 150 kosov modela N (0,5 h/kos). Potrebno: 300 · 0,2 + 150 · 0,5 = **135 ur**. Če ima lakirnica 120 ur, manjka 15 ur.

## Uravnavanje zalog

### Zakaj imamo zaloge
- Ločujejo faze procesa in distribucije, varujejo pred **negotovostjo** in omogočajo **ekonomije obsega** (naročanje in proizvodnja v serijah). V mnogih podjetjih predstavljajo velik del sredstev.
- Po mestu v procesu: zaloge vhodnih materialov, nedokončane proizvodnje, dokončanih proizvodov.

| Vrsta zaloge po funkciji | Razlog | Kako jo zmanjšamo |
|---|---|---|
| serijska | ekonomije obsega pri nabavi in proizvodnji | najprej znižamo stroške naročanja oziroma priprave |
| varnostna | negotovost povpraševanja, dobav, proizvodnje | najprej zmanjšamo variabilnost |
| sezonska | usklajevanje zmogljivosti s sezonskim povpraševanjem | izravnavanje prodaje, fleksibilnejša zmogljivost |
| tranzitna | prevoz od dobaviteljev in do kupcev | bližja lokacija, hitrejši prevoz |
| špekulativna | pričakovane spremembe cen ali pomanjkanje | - |
| razbremenilna | neodvisnost delovnih mest na liniji (blok, lakota) | boljše uravnoteženje linije |

- **Neodvisno povpraševanje** (dokončani proizvodi, rezervni deli) določa trg; uporabimo **načelo obnavljanja zalog** (modeli EOQ, TPN). **Odvisno povpraševanje** (surovine, komponente, sklopi) izračunamo iz plana končnih proizvodov; uporabimo **načelo ugotavljanja potreb** (MRP).

### Stroški
| Naraščajo z obsegom zalog | Padajo z obsegom zalog |
|---|---|
| stroški investiranega kapitala (obresti ali oportunitetni strošek) | stroški naročanja (manj naročil) |
| stroški skladiščenja (prostor, oprema, delo) | stroški priprave opreme (manj priprav) |
| davki in zavarovanje | nabavna cena enote (količinski popusti) |
| slaba kakovost (napake odkrijemo pozneje) | stroški izčrpanja zalog (zastoji, izgubljena prodaja) |
| administrativni stroški planiranja in kontrole | |
| zastarevanje, pokvarljivost, razsipi, okvare | |

- Letni strošek držanja enote (V) pogosto izrazimo kot **odstotek nabavne vrednosti** (tipično okoli 20-30 % na leto).

### Model ekonomsko optimalne količine naročila (EOQ)
- Predpostavke: povpraševanje je **enakomerno in deterministično**, nabavna cena ni odvisna od količine, celotno naročilo prispe naenkrat, dobavni rok je znan in zanesljiv, strošek naročila je fiksen, stroški zaloge so linearni.
- Oznake: D letno povpraševanje, S strošek enega naročila (ali priprave), V letni strošek enote v zalogi, Q količina naročila.
- Povprečna (serijska) zaloga = Q/2; število naročil = D/Q.
- **Skupni stroški TC = (Q/2) · V + (D/Q) · S**; **Q_opt = √(2DS/V)**. V optimumu sta stroška zaloge in naročanja enaka.
- Ključni vpogledi: skupni stroški so **malo občutljivi** na manjša odstopanja od Q_opt; pri **4-krat večjem** povpraševanju je Q_opt le **2-krat** večji in naročamo 2-krat pogosteje; serijsko zalogo trajno zmanjšamo le z **nižjimi stroški naročanja ali priprave**. Višji stroški zaloge (V) pomenijo manjši Q_opt in pogostejše naročanje.
- **Točka ponovnega naročila (signalna zaloga)** pri determinističnem povpraševanju: **TPN = d · DR** (d poraba na časovno enoto, DR dobavni rok). Pri primerjavi s TPN štejemo zalogo v skladišču in že naročene, še ne dospele količine. Dobavni rok vpliva na TPN, ne na Q_opt.

> **Zgled (filtri za vodo).** Distributer proda 8000 filtrov na leto, naročilo stane 90 EUR, letni strošek filtra v zalogi je 4 EUR.
> - Q_opt = √(2 · 8000 · 90 / 4) = √360 000 = **600 filtrov**; število naročil 8000 / 600 = 13,3 na leto.
> - TC = 300 · 4 + 13,33 · 90 = 1200 + 1200 = **2 400 EUR**.
> - Pri 250 delovnih dneh je d = 32 filtrov na dan; pri dobavnem roku 5 dni je TPN = 32 · 5 = **160 filtrov**.

### Ekonomsko optimalna proizvodna serija
- Enake predpostavke kot EOQ, razen da se zaloga **povečuje postopoma**: med proizvodnjo serije hkrati poteka poraba. p = proizvodnja na dan, d = poraba na dan (p > d).
- Največja zaloga = Q · (1 − d/p); **TC = (Q/2) · V · (1 − d/p) + (D/Q) · S**; **Q_opt = √(2DS / (V · (1 − d/p)))**.
- Serija je večja kot pri EOQ z enakimi podatki, ker je povprečna zaloga manjša.

> **Zgled (polnilnica sirupov).** D = 9000 steklenic na leto (225 dni, d = 40 na dan), p = 80 na dan, S = 250 EUR, V = 4 EUR.
> - Q_opt = √(2 · 9000 · 250 / (4 · 0,5)) = √2 250 000 = **1500 steklenic**; največja zaloga = 1500 · 0,5 = 750.
> - TC = 750/2 · 4 + 6 · 250 = 1500 + 1500 = **3 000 EUR**.

### Količinski popusti
- Skupni stroški vključujejo še nabavno vrednost: **TC = (Q/2) · V + (D/Q) · S + D · NC**, kjer je NC nabavna cena na enoto (V je pogosto odstotek NC).
- Postopek: (1) izračunaj Q_opt pri najnižji ceni; če je količina dopustna za to ceno, je to rešitev. (2) Sicer ponavljaj pri višjih cenah, dokler Q_opt ni dopusten. (3) Izračunaj TC pri tem Q_opt in pri vseh **mejnih količinah** višjih popustov. Izberi najnižji TC.

> **Zgled (kartuše za tiskalnike).** D = 2400 na leto, S = 40 EUR, V = 25 % cene. Cena je 10 EUR, pri naročilu vsaj 500 kosov 9,50 EUR.
> - Pri 9,50 EUR: Q_opt = √(2 · 2400 · 40 / 2,375) = 284, kar ni dopustno (manj kot 500).
> - Pri 10 EUR: Q_opt = √(2 · 2400 · 40 / 2,5) = 277; TC = 346,4 + 346,4 + 24 000 = **24 692,8 EUR**.
> - Pri Q = 500: TC = 250 · 2,375 + 4,8 · 40 + 22 800 = **23 585,75 EUR**. Naročamo **500 kosov**.

### Stohastično povpraševanje: kontinuirani sistem (sistem Q)
- Zalogo spremljamo **neprekinjeno**, naročamo vedno **enako količino** (npr. Q_opt), **čas med naročili se spreminja**. Odločitveni spremenljivki: **TPN** in **količina naročila**.
- Do izčrpanja pride, če je povpraševanje v dobavnem roku večje od TPN. Brez varnostne zaloge bi se to (pri normalni porazdelitvi) zgodilo v polovici ciklov.
- **TPN = povprečna poraba v DR + VZ**; **VZ = z · σ_DR** (σ_DR je standardni odklon povpraševanja v dobavnem roku). Če poznamo σ na dan in so dnevi neodvisni, je σ_DR = σ_dan · √DR.
- **Raven storitve** je verjetnost, da bo povpraševanje v DR pokrito iz zaloge (lahko tudi delež pokritih potreb ali delež časa z zalogo). Nekaj vrednosti: z = 1 → 84,1 %; z = 1,5 → 93,3 %; z = 2 → 97,7 %; z = 3 → 99,9 %.
- Varnostna zaloga je **večja**, ko so stroški izčrpanja visoki, stroški zaloge nizki, poraba in dobavni roki zelo variabilni ter dobavni roki dolgi. Bližje kot smo 100 % ravni storitve, hitreje narašča potrebna VZ.

> **Zgled (filtri, negotova poraba).** Povprečna poraba v DR je 160 filtrov, σ_DR = 40, želena raven storitve 97,7 % (z = 2). VZ = 2 · 40 = 80; **TPN = 240 filtrov**.

### Periodični sistem (sistem P)
- Zalogo pregledujemo v **stalnih razmikih R**, količina naročila se spreminja: naročimo razliko do **ciljne zaloge**.
- **CZ = povprečna poraba v (R + DR) + VZ**; **VZ = z · σ_(R+DR)**. Varnostna zaloga mora ščititi daljše obdobje (R + DR), zato je **za enako raven storitve večja** kot pri kontinuiranem sistemu.
- Prednosti: več artiklov pri istem dobavitelju in istem prevozu, manj administracije, predvidljiva obremenitev nabavnikov, lažje odkrivanje zastarele zaloge.

> **Zgled (lekarna, tedenski pregled).** R = 2 tedna, DR = 1 teden, poraba 100 škatlic na teden, σ_(R+DR) = 35, z = 1,5. CZ = 300 + 1,5 · 35 = **352,5**. Ob pregledu je v zalogi 140 škatlic: naročimo 352,5 − 140 ≈ **213**.

### Enkratno naročilo (kolporterjev model)
- Za blago, ki ga po obdobju ne moremo več prodati (časopisi, sveže pecivo, sezonski artikli). C_i = strošek izčrpanja (izgubljeni prispevek na enoto), C_p = strošek presežka (izguba na neprodani enoti).
- **Optimalna raven storitve = C_i / (C_i + C_p)**; Q = povprečno povpraševanje + z · σ.

> **Zgled (cvetličarna za valentinovo).** C_i = 16 EUR, C_p = 3 EUR: ORS = 16/19 = 0,84, kar ustreza z ≈ 1. Pri povprečju 200 šopkov in σ = 30 naročimo **230 šopkov**.

### ABC razvrstitev
- Artikle razvrstimo po **letni vrednosti porabe** (količina · cena). Skupina A: malo artiklov, večina vrednosti; C: veliko artiklov, majhen delež vrednosti; B vmes.
- Artikle A spremljamo kontinuirano in natančno (optimalne količine), artikle C periodično z višjo varnostno zalogo, ker je natančno spremljanje dražje od dodatne zaloge.

## Planiranje potreb po materialih (MRP)

### Zakaj poseben pristop
- Povpraševanje po komponentah je **odvisno**: izračunamo ga iz operativnega plana končnih proizvodov. Neodvisno napovedovati komponente bi bilo nesmiselno.
- Pri odvisnem povpraševanju ni negotovosti povpraševanja, ostaja pa negotovost dobav in proizvodnje (zato včasih varnostne zaloge ali varnostni časi).

### Funkcije MRP
- **Plan lansiranja** proizvodnih in nabavnih nalogov: katere komponente, koliko in kdaj.
- **Določanje prioritet**: pospešitve in odložitve odprtih nalogov.
- **Osnova za podrobno planiranje zmogljivosti** (z neomejenim obremenjevanjem).

### Vložki in rezultati
| Vložki v MRP | Rezultati MRP |
|---|---|
| operativni plan (količine in termini končnih enot) | plan lansiranja nalogov (termin lansiranja, termin dospetja, količina) |
| kosovnice z osnovnimi podatki (ravni, količine, proizvodni ali dobavni časi, velikost serije) | obvestila o spremembah (pospešitve, odložitve) |
| stanje zalog: trenutna zaloga in odprti nalogi (pričakovana dospetja) | poročila o izjemah (neskladja, neizvedljivi nalogi) |

- **Kosovnica**: raven 0 je končni proizvod, raven 1 sestavni deli zanj, raven 2 deli teh delov itd. Povezuje neodvisno in odvisno povpraševanje.
- **Odprti nalogi** so v prejšnjih krogih že lansirani, še ne dokončani nalogi; dajejo pričakovana dospetja.

### Štirje koraki za vsako raven kosovnice
- **1. Neto potrebe**: bruto potrebe pokrijemo najprej iz trenutne zaloge, nato iz odprtih nalogov, šele nato z novimi nalogi. Prva neto potreba nastopi v obdobju, ko kumulative bruto potreb ne pokrijeta več zaloga in pričakovana dospetja. Pričakovana dospetja po potrebi **pospešimo ali odložimo**, da sovpadejo s potrebo.
- **2. Velikost serije**: neto potrebe združimo v naloge.
- **3. Časovna komponenta**: od termina dospetja odštejemo proizvodni čas ali dobavni rok in dobimo termin lansiranja (časovni zamik).
- **4. Eksplozija komponent**: planirano lansiranje naloga na višji ravni postane **bruto potreba** na nižji ravni (pomnožena s količino v kosovnici) v **istem** obdobju.

> **Zgled (namizna svetilka).** Operativni plan: 120 svetilk v 5. tednu in 150 v 7. tednu; zaloge svetilk ni, montaža traja 1 teden. Vsaka svetilka ima 2 ročici; izdelava ročic traja 2 tedna; zaloga ročic je 60, odprti nalog za 40 ročic naj bi dospel v 2. tednu.
> - Svetilke: lansiranje montaže v 4. tednu (120) in 6. tednu (150).
> - Ročice: bruto potrebe 240 v 4. tednu in 300 v 6. tednu. Zaloga in odprti nalog pokrijeta 100, zato je neto potreba **140** v 4. tednu in **300** v 6. tednu.
> - Serija v velikosti neto potrebe: lansiranje **140 v 2. tednu** in **300 v 4. tednu**. Odprti nalog odložimo z 2. na 4. teden, ker prej ni potreben.

### Določanje velikosti serije
- **Serija v velikosti neto potrebe**: minimalne zaloge, a veliko nalogov in visoki stroški naročanja ali priprave.
- **Naročilo za fiksno obdobje**: vsakič pokrijemo P obdobij (P lahko ocenimo iz EOQ in povprečnih potreb).
- **Minimalna ali optimalna količina** (npr. EOQ): če je neto potreba manjša, naročimo to količino, presežek pokrije naslednja obdobja.
- **Silver-Meal**: za neenakomerno deterministično povpraševanje izberemo število obdobij T, ki minimizira **(S + stroški zalog do konca obdobja T) / T**. Enota, porabljena v k-tem obdobju naročila, stoji v zalogi k − 1 obdobij. T povečujemo, dokler strošek na obdobje pada; ko prvič naraste, se ustavimo.
- **Algoritem enota-obdobje**: količino prve neto potrebe povečujemo z naslednjimi, dokler so stroški držanja dodane količine manjši od stroška posebnega naročila; s tem približno izravnamo stroške zalog in naročanja.

> **Zgled (Silver-Meal, ohišja črpalk).** Neto potrebe v tednih 1-6: 60, 40, 30, 90, 20, 50. S = 100 EUR, strošek enote v zalogi 1 EUR na teden.
> - Teden 1: T = 1: 100; T = 2: (100 + 40) / 2 = 70; T = 3: (100 + 40 + 60) / 3 = 66,7; T = 4: (200 + 270) / 4 = 117,5. Izberemo T = 3, naročilo **130**.
> - Teden 4: T = 1: 100; T = 2: (100 + 20) / 2 = 60; T = 3: (120 + 100) / 3 = 73,3. Izberemo T = 2, naročilo **110**.
> - Teden 6: naročilo **50**. Skupni stroški: 200 + 120 + 100 = **420 EUR**.

### Podrobno planiranje zmogljivosti in slabosti MRP
- **Podrobno planiranje zmogljivosti** je podrobnejše od grobega: iz plana lansiranja nalogov izračuna obremenitev **vseh** resursov in upošteva neto potrebe. Izvaja **neomejeno obremenjevanje**: s fiksnimi proizvodnimi časi predvidi obremenitev, ne reši pa preobremenitve. Zahteva ogromno podatkov.
- **MRP z zaprto zanko** doda povratno informacijo o izvedljivosti plana z vidika zmogljivosti. **MRP II** (planiranje proizvodnih resursov) je širši, računalniško podprt sistem.
- Organizacijski razlogi za neuspeh: premalo podpore vodstva, slabo usposabljanje, nerealni operativni plani, neažurni podatki.
- Globlji problemi zasnove: predpostavka **neomejene zmogljivosti**; proizvodni časi so **fiksni** in neodvisni od stanja v proizvodnji; v negotovih razmerah težnja k **pesimističnim** ocenam časov, kar poveča število lansiranih nalogov, obremenitev, pretočne čase in zaloge.
- Prilagoditve: modularne kosovnice, upoštevanje deleža izmeta, varnostne zaloge in varnostni časi.

## Terminiranje in kontrola izvedbe

### Cilji in razmestitev
- Terminiranje določa začetke in konce izdelavnih aktivnosti; kontrola spremlja izvedbo in ob odstopanjih sproži popravljalne ukrepe.
- Kriteriji (pogosto v nasprotju): **uresničevanje obljubljenih dobavnih rokov**, **kratki pretočni časi in nizke zaloge** nedokončane proizvodnje, **visoka izkoriščenost** opreme in ljudi.
- **Linijska razmestitev**: zaporedje je vgrajeno v linijo (uravnoteženje), lansiranje prilagodimo ozkemu grlu, določimo vrstni red proizvodov; kontrola je preprosta (**kontrola pretoka** na koncu linije).
- **Skupinska razmestitev**: prekinjen pretok, različne poti, vrste pred oddelki; terminiranje in kontrola sta kompleksna in potrebujeta obsežno dokumentacijo.

### Lansiranje in delovna dokumentacija
- Služba lansiranja preveri material in orodje, izdela proizvodni nalog, nalog za kontrolo kakovosti in za notranji transport.
- Dokumenti: **izdajnica materiala**, nalog za izdajo orodja, **proizvodni nalog** (pooblastilo za izvedbo dela), **delovni list**, **spremnica** (potuje s proizvodom, kaže tok aktivnosti), nalogi za transport in kontrolo, **predajnica** polproizvodov in dokončanih proizvodov.

### Vhodno-izhodna kontrola
- Usklajuje **hitrost lansiranja** nalogov z dejansko razpoložljivo zmogljivostjo in tako kontrolira **vrste nalogov pred oddelki** in s tem **dolžino pretočnih časov**. Ne določa vrstnega reda nalogov in ne zagotavlja kakovosti.
- Kategorije: **vhod** (delo, ki pride v oddelek v obdobju), **izhod** (opravljeno delo), **zmogljivost** (največji možni izhod), **obremenitev** (še neopravljeno delo, ki je že v oddelku).
- Pravilo: nedokončana proizvodnja nad zgornjo mejo → lansiranje **upočasnimo**; pod spodnjo mejo → **pospešimo**; med mejama → hitrost je ustrezna. Večji vhod od izhoda samo povečuje vrsto, pretoka pa ne poveča.

> **Zgled (oddelek varjenja).** Na začetku čaka 30 ur dela, vhod je 50 ur na teden, izhod 45 ur na teden. Po štirih tednih čaka 30 + 4 · 5 = **50 ur**. Če je dovoljeno 20-40 ur, je treba lansiranje upočasniti.

### Izbira delovnega mesta: indeksna metoda
- Problem obremenjevanja: nalog lahko opravimo na več strojih z različnimi časi, stroji pa imajo omejeno zmogljivost.
- Postopek: (1) vsak nalog dodelimo najhitrejšemu stroju; (2) za druge stroje izračunamo **indeks = čas na tem stroju / najkrajši čas**; (3) če je stroj preobremenjen, prestavimo nalog z **najmanjšim indeksom** (skupni čas se najmanj poveča); ponavljamo, dokler obremenitve ne ustrezajo zmogljivostim.

> **Zgled (dve stružnici).** Nalogi: N1 100 kosov, 2 min na stroju X ali 3 min na Y; N2 60 kosov, 4 min na X ali 5 min na Y; N3 80 kosov, 3 min na X ali 6 min na Y. Zmogljivost X je 450 min.
> - Vse na X: 200 + 240 + 240 = 680 min, preveč. Indeksi za Y: N1 1,5; N2 1,25; N3 2,0.
> - Najprej prestavimo **N2** (najmanjši indeks): X = 440 min (ustreza), Y = 300 min.

### Zaporedje nalogov: prednostna načela
| Načelo | Kaj ima prednost | Dobro za |
|---|---|---|
| prvo pride, prvo na vrsti | nalog, ki je prišel prvi | pravičnost, preprostost |
| najkrajši čas izdelave | nalog z najkrajšim časom | kratek povprečni pretočni čas, izkoriščenost |
| najdaljši čas izdelave | nalog z najdaljšim časom | redko dobro |
| minimalni rok dobave | nalog z najzgodnejšim rokom | dobavni roki |
| minimalna časovna rezerva | najmanjša razlika (čas do roka − preostali čas izdelave) | dobavni roki |
| minimalna časovna rezerva na operacijo | rezerva / število preostalih operacij | dobavni roki |
| minimalni kritični koeficient | najmanjši KK = čas do roka / preostali čas izdelave | dobavni roki; KK < 1 pomeni zamujanje |

- Optimalno zaporedje za vse operacije hkrati je preveč kompleksno, zato iščemo **zadovoljivo rešitev za vsako delovno mesto posebej**.
- Pri prednosti lahko upoštevamo tudi pomembnost kupca, nujnost in donosnost naloga.

> **Zgled (en stroj, štirje nalogi).** Nalogi v vrstnem redu prihoda: P (6 dni, rok 8), Q (2 dni, rok 6), R (8 dni, rok 18), S (3 dni, rok 15).
> - Prvo pride, prvo na vrsti: zaključki 6, 8, 16, 19; povprečni pretočni čas **12,25 dni**; povprečna zamuda 1,5 dni.
> - Najkrajši čas (Q, S, P, R): zaključki 2, 5, 11, 19; povprečni pretočni čas **9,25 dni**; povprečna zamuda 1,0 dan.
> - Minimalni rok dobave (Q, P, S, R): zaključki 2, 8, 11, 19; povprečni pretočni čas 10 dni; povprečna zamuda **0,25 dni**.

### Gantogram
- Prikazuje obremenitev strojev ali oddelkov v času in **proste zmogljivosti**; omogoča primerjavo zaporedij po skupnem času izvedbe (vseh nalogov) in izkoriščenosti strojev ter spremljanje, kateri nalogi zamujajo.
- Pri **terminiranju naprej** vsako operacijo začnemo ob najzgodnejšem možnem trenutku: ko je prost stroj in je končana prejšnja operacija istega naloga.
- Izkoriščenost stroja = čas dela stroja / skupni čas izvedbe vseh nalogov.
- Dodatno: pri dveh strojih z enakim zaporedjem operacij da najkrajši skupni čas **Johnsonovo pravilo** (najkrajši čas na prvem stroju gre čim prej, najkrajši na drugem čim pozneje).

> **Zgled (rezanje in šivanje).** Trije nalogi gredo najprej na rez, nato na šivanje: A (rez 4 h, šivanje 2 h), B (1 h, 3 h), C (3 h, 4 h). Zaporedje B, C, A: rez konča ob 1, 4, 8; šivanje ob 4, 8, 10. Skupni čas **10 ur**; izkoriščenost reza 8/10 = 80 %, šivanja 9/10 = 90 %.

### Dispečiranje in zbiranje podatkov
- **Dispečiranje**: preskrba delovnih mest z materialom, orodjem in dokumentacijo ter prenos polproizvodov med delovnimi mesti do predaje v skladišče.
- Kontrola zbira podatke o odprtih in zaključenih nalogih, gibanju nalogov, listah nalogov po delovnih mestih, manjkajočih materialih, zmogljivostih, standardih in deležih slabih proizvodov.

## Planiranje in kontrola projektov

### Značilnosti projekta
- **Enkratna kompleksna dejavnost** iz vrste med seboj povezanih aktivnosti: jasni cilji, kompleksna struktura, enkratnost, časovna omejenost, posebna organizacija, interni ali eksterni naročnik.
- Cilji planiranja: **čim krajše trajanje**, **čim manjša in čim bolj enakomerna poraba sredstev**, **čim nižji stroški**.

### Mrežna analiza: CPM in PERT
| | CPM | PERT |
|---|---|---|
| Trajanje aktivnosti | deterministično (konstanta) | slučajna spremenljivka (porazdelitev beta) |
| Vhodni podatek | normalno trajanje | tri ocene: optimistična a, najverjetnejša m, pesimistična b |
| Primerno | znane, ponovljive aktivnosti | velika negotovost, nove aktivnosti |

- Postopek: (1) **lista aktivnosti** in njihove **neposredne predhodnice**; (2) **mrežni diagram** (aktivnosti v vozliščih ali na puščicah; navidezne aktivnosti nimajo trajanja in kažejo le povezave); (3) **časovna analiza**.
- **Računanje naprej**: prvi možni začetek prvih aktivnosti je 0; prvi možni zaključek = prvi možni začetek + trajanje; če ima aktivnost več predhodnic, je njen prvi možni začetek **maksimum** njihovih prvih možnih zaključkov.
- **Računanje nazaj**: zadnji možni zaključek zadnje aktivnosti = trajanje projekta; zadnji možni začetek = zadnji možni zaključek − trajanje; če ima aktivnost več naslednic, je njen zadnji možni zaključek **minimum** njihovih zadnjih možnih začetkov.
- **Časovna rezerva R = zadnji možni začetek − prvi možni začetek** (= zadnji − prvi možni zaključek). Za toliko lahko odložimo aktivnost, ne da bi zamaknili konec projekta.
- **Kritične aktivnosti** imajo R = 0 in tvorijo **kritično pot**, ki je **najdaljša** pot v mreži; njena dolžina je **najkrajši možni čas** projekta. Kritičnih poti je lahko več.

> **Zgled (prenova pisarne).** A (3 dni, -), B (5, A), C (4, A), D (6, B), E (2, C), F (3, D in E).
> - Naprej: A 0-3, B 3-8, C 3-7, D 8-14, E 7-9, F 14-17. Projekt traja **17 dni**.
> - Nazaj: F 14-17, D 8-14, E 12-14, C 8-12, B 3-8, A 0-3.
> - Rezerve: C in E po **5 dni**, ostale 0. Kritična pot **A-B-D-F**.

### Mrežni časovni diagram in sredstva
- Mrežni plan, narisan na časovni skali: polne črte so trajanja, črtkane rezerve. Iz njega razberemo potrebna sredstva (npr. delavce) po obdobjih.
- Z zamikom nekritičnih aktivnosti v okviru rezerve zgladimo porabo sredstev, ne da bi podaljšali projekt.

### Skrajševanje projekta
- Skrajšanje praviloma zahteva dodatne stroške. Cilj: skrajšati čas z **najmanjšim povečanjem stroškov**.
- Skrajšujemo **samo kritične aktivnosti** (nekritične ne vplivajo na trajanje). Najprej tisto z **najnižjim naklonom** = (stroški skrajšanega trajanja − normalni stroški) / (normalno − skrajšano trajanje).
- Po vsakem koraku preverimo kritično pot: lahko postane kritična še druga pot. Če sta kritični dve poti, moramo skrajšati obe, sicer se projekt ne skrajša.
- Skrajšamo lahko tudi s **premeščanjem sredstev** iz aktivnosti z veliko rezervo na kritične.

> **Zgled (skrajšanje prenove).** Na kritični poti A-B-D-F stane skrajšanje B 300 EUR na dan, D 200 EUR na dan, F 450 EUR na dan. Za en dan krajši projekt skrajšamo **D** (200 EUR). Druga pot A-C-E-F traja 12 dni: ostane nekritična pri skrajšanju za največ 4 dni, pri skrajšanju za 5 dni pa postane kritična tudi ona.

### PERT
- Pričakovano trajanje **t = (a + 4m + b) / 6**; varianca **σ² = ((b − a) / 6)²**.
- S pričakovanimi trajanji naredimo CPM in poiščemo kritično pot. Pričakovano trajanje projekta T_KP je vsota t kritičnih aktivnosti.
- Ob predpostavki neodvisnih aktivnosti: **σ²_KP = vsota varianc kritičnih aktivnosti**, σ_KP = koren te vsote.
- Verjetnost, da bo projekt končan do roka D: **z = (D − T_KP) / σ_KP**, verjetnost odčitamo iz tabele normalne porazdelitve.

> **Zgled (PERT, uvedba programa).** Kritične aktivnosti: K1 (a = 2, m = 4, b = 6), K2 (3, 6, 15), K3 (4, 5, 6) tednov.
> - t: 4, 7, 5 → T_KP = **16 tednov**. Variance: 0,444; 4; 0,111 → vsota 4,556; σ_KP = 2,13.
> - Rok 18 tednov: z = 2 / 2,13 = 0,94, verjetnost približno **83 %**.

## Management kakovosti

### Pomen in dva vidika kakovosti
- Kakovost vpliva **posredno** (konkurenčna prednost, tržni delež, rentabilnost) in **neposredno** (višje prodajne cene, nižji stroški).
- **Zunanji vidik (glas kupca)**: kakovosten je izdelek, ki izpolni ali preseže **pričakovanja kupcev**. Je **subjektiven**, **relativen** (razlikuje se med kupci), **dinamičen** (pričakovanja rastejo) in ima **časovno dimenzijo** (zanesljivost, razpoložljivost v življenjski dobi).
- **Notranji vidik (glas procesa)**: kakovosten je izdelek, ki je narejen **v skladu s specifikacijami**. Je objektiven in merljiv. Izboljšanje notranje kakovosti pomeni manj izmeta, popravil, zastojev in neskladnosti.
- Želje kupcev je treba prevesti v **tehnični jezik** (specifikacije), razumljiv proizvodnji.

### Lastnosti in dimenzije kakovosti
- Skupine lastnosti, ki jih pričakujejo kupci: **tehnološke** (trdnost, hitrost, natančnost), **psihološke** (okus, videz, stil), **časovne** (zanesljivost, razpoložljivost), **pogodbene** (garancija, rok dobave), **etične** (poštenost, prijaznost osebja).
- Osem dimenzij kakovosti izdelka: **delovanje**, **dodatki**, **zanesljivost** (verjetnost, da v obdobju ne bo okvare), **izdelava** (skladnost s specifikacijami), **trajnost** (življenjska doba), **storitve**, **estetika**, **kupčevo dojemanje kakovosti** (ugled, znamka).
- Dimenzije kakovosti storitve: čas in pravočasnost, prijaznost, dostopnost in udobnost, konsistentnost in natančnost, zanesljivost, odzivnost, urejenost.

### Krog kakovosti
- Prikazuje, da kakovost zagotavljajo **vse poslovne funkcije**: kupec opredeli pričakovanja → trženje jih interpretira → razvoj izdelka (proizvodni inženiring) pripravi specifikacije izdelka → procesni inženiring oblikuje proces in specifikacije procesa → izdelava izdela po specifikacijah → kontrola kakovosti planira in izvaja kontrolo.
- Uvajanje poteka v šestih korakih: najprej iz potreb uporabnikov izpeljemo dimenzije kakovosti in za vsako izberemo merilo zadovoljstva; nato jih prevedemo v standarde in specifikacije; sledi postavitev kontrole, ki odstopanja zazna; vzroke odstopanj sproti iščemo in odpravljamo; krog se z nenehnimi izboljšavami ponavlja.
- Prva dva koraka pokrivata zunanji vidik, tretji je prehod na notranji vidik.

### Stroški kakovosti
| Skupina | Kdaj nastanejo | Primeri |
|---|---|---|
| preprečevanje neustrezne kakovosti | preden napaka nastane | planiranje kakovosti, preverjanje novih izdelkov, usposabljanje, planiranje kontrole procesa, podatki o kakovosti, projekti izboljšav |
| preverjanje skladnosti | med merjenjem in pregledi | pregled vhodnih materialov, preverjanje procesov, kontrola končnih izdelkov, laboratoriji |
| notranji stroški neustrezne kakovosti | napako odkrijemo, preden pride do kupca | izmet, popravila, znižana cena, ponovni pregled, zastoji, analiza napak |
| zunanji stroški neustrezne kakovosti | neustrezen izdelek pride do kupca | garancije, zavrnjene pošiljke, pritožbe, rabati, sodni stroški in odškodnine |

- To so **neposredni** stroški. **Posredni** so stroški kupca zaradi okvar po izteku garancije in stroški slabšega ugleda; težko jih izmerimo.
- Z več vlaganja v preprečevanje padajo stroški napak. Vlaganje je smiselno do **minimuma skupnih neposrednih stroškov kakovosti**, ki je praviloma pri zelo majhnem deležu neustreznih izdelkov.

> **Zgled (razvrstitev stroškov pekarne).** Tečaj higiene za peke 2 000 EUR (preprečevanje), laboratorijski pregled moke 1 500 EUR (preverjanje), zavrženo zažgano pecivo 3 000 EUR (notranji), vračila trgovcem 4 500 EUR (zunanji). Skupaj **11 000 EUR**; stroški neustrezne kakovosti so 7 500 EUR (68 %).

### Obvladovanje celovite kakovosti (TQM)
- Kakovost zagotavljamo s sodelovanjem **vseh zaposlenih in vseh funkcij**, ne le kontrole na koncu procesa.
- Načela: usmerjenost h kupcu, voditeljstvo, neprekinjeno izboljševanje, vključevanje vseh zaposlenih, odločanje na podlagi dejstev, partnerski odnosi z dobavitelji.
- **Vzporedni (sočasni) inženiring**: v razvojnem timu od začetka sodelujejo strokovnjaki različnih področij, da se izognemo težavam pri izdelavi.
- Sistemi vodenja kakovosti po mednarodnem standardu **ISO 9001** opredeljujejo zahteve za dokumentiran in presojan sistem; certifikat potrjuje sistem, ne kakovosti posameznega izdelka.

### Variabilnost in statistične metode
- **Naključni (splošni) vzroki** povzročajo naravno variabilnost stabilnega procesa. **Določljivi (posebni) vzroki** (obrabljeno orodje, slaba serija materiala, neusposobljen delavec) povzročijo nenormalna odstopanja; poiščemo in odpravimo jih.
- **Statistična kontrola procesa**: med procesom jemljemo vzorce in odločimo, ali proces teče naprej ali ga ustavimo in iščemo določljive vzroke. Z odpravo določljivih vzrokov proces vrnemo v stanje, ko ga povzročajo le naključni vzroki.
- **Vzorčno preverjanje (prevzemno vzorčenje)**: iz večje serije materiala ali izdelkov vzamemo vzorec in na njegovi podlagi serijo **sprejmemo ali zavrnemo**.
- Druga orodja: preglednica (zbiranje podatkov), histogram, **Paretov diagram** (malo vzrokov povzroči večino napak), **diagram vzrokov in posledic** (ribja kost), diagram raztrosa.
`;

module.exports = { NOTES };
