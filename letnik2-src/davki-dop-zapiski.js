/* Davki in poslovanje podjetij - zapiski po temah (stanje predpisov za leto 2026, preverjeno decembra 2026).
   Lastna ubeseditev in lastni zgledi; vsi zgledi so preračunani v preveri.js. */

const NOTES = `
## Veljavnost številk

- Stopnje, zneski in pragovi v zapiskih so preverjeni za leto 2026 (stanje decembra 2026) na straneh FURS in gov.si.
- Davčna zakonodaja se pogosto spreminja; kjer je pripisano »preveri veljavno vrednost«, številke ni bilo mogoče zanesljivo potrditi ali je sprememba v postopku.
- Pred izpitom preveri veljavne vrednosti na fu.gov.si (FURS); v računskih nalogah so stopnje vedno podane v besedilu naloge.

## Javne finance in vloga države

### Kaj zajemajo javne finance
- Javne finance obravnavajo **prihodkovno stran** (davki, prispevki, nedavčni prihodki) in **odhodkovno stran** (javne dobrine, transferji, investicije) države. Strani se ne da obravnavati ločeno: vsak izdatek je treba nekako financirati.
- V Sloveniji obseg javnih financ sestavljajo **štiri blagajne**: državni proračun (približno polovica), ZPIZ (pokojninska blagajna), ZZZS (zdravstvena blagajna) in proračuni občin. Med njimi tečejo transferji (npr. državni proračun krije primanjkljaj ZPIZ).
- **Konsolidirana bilanca** združi vse štiri blagajne in pri tem izloči transferje med njimi, da se isti evro ne šteje dvakrat.
- Največji viri so tako imenovana **velika trojica**: prispevki za socialno varnost, DDV (z drugimi davki na potrošnjo) in davki na dohodek (dohodnina, DDPO). Skupaj prinesejo veliko večino javnofinančnih prihodkov.
- **Davek** je neodplačna in nenamenska dajatev (financira splošno porabo). **Prispevek** je namenski: daje pravico iz socialnega zavarovanja (pokojnina, zdravljenje, nadomestilo).

### Štiri funkcije javnih financ
| Funkcija | Vsebina | Primer |
|---|---|---|
| alokacijska | razdelitev produkcijskih faktorjev med zasebne in javne dobrine | obramba, sodstvo, ceste |
| prerazdelitvena | popravek tržne porazdelitve dohodka z davki in transferji | progresivna dohodnina, socialne pomoči |
| stabilizacijska | polna zaposlenost, stabilne cene, rast | avtomatski stabilizatorji v recesiji |
| regulativna | pravni red in institucije za delovanje trga | inšpekcije, varstvo potrošnikov |
- Stabilizacijska funkcija je v evrskem območju omejena: denarna politika je skupna (ECB), fiskalno politiko pa omejujejo evropska fiskalna pravila (referenčni vrednosti 3 % BDP za primanjkljaj in 60 % BDP za dolg).

### Zakaj trg sam ne zadošča (tržne nepopolnosti)
- **Javne dobrine** - mejni strošek dodatnega uporabnika je približno nič, trg jih po ceni nič ne ponudi.
- **Eksternalije** - pri pozitivnih (cepljenje, izobrazba) trg proizvede premalo, pri negativnih (onesnaževanje) preveč. Država obdavči, regulira ali sama zagotavlja.
- **Nepopolna konkurenca** (monopoli, karteli).
- **Nepopolne in asimetrične informacije** (npr. obvezna opozorila na embalaži).
- **Negotovost** (tveganja, ki jih zasebno zavarovanje ne pokrije).

### Taksonomija dobrin
Dve merili: ali je izključitev iz potrošnje **tehnično mogoča** in ali je **zaželena**; dodatno še, ali je potrošnja **tekmovalna** (konkurenčna).
| Vrsta | Izključitev tehnično | Izključitev zaželena | Primer |
|---|---|---|---|
| čista javna dobrina | ni mogoča | ni zaželena | narodna obramba, svetilnik |
| meritorna dobrina | mogoča | ni zaželena (velike pozitivne eksternalije) | osnovno šolstvo, zdravstvo |
| mešana dobrina | mogoča | delno | javni park z vstopnino, avtocesta |
| zasebna dobrina | mogoča | zaželena | kruh, avtomobil |
- **Kako ločiš čisto javno od meritorne:** pri čisti javni dobrini nikogar ne moremo izključiti, pri meritorni bi ga lahko (s ceno), a tega družba noče.
- Pri čisti javni dobrini velja MC = 0, zato bi bila »tržna« cena P = MC = 0 - financira jo proračun.

### Proračun in proračunski proces
- **Faze:** vladna (priprava in predložitev parlamentu), parlamentarna (obravnava in sprejem), izvrševanje (polletno poročilo, zaključni račun, nadzor Računskega sodišča).
- **Hierarhični postopek** - minister za finance (ali predsednik vlade) ima prevladujočo moč nad resornimi ministri. **Dogovorni postopek** - ministri so enakovredni.
- **Zaprti postopek** - amandma, ki poveča izdatke, mora navesti vir pokritja; **odprti** tega ne zahteva. Slovenija ima hierarhičen in zaprt postopek ter sprejema proračun za dve leti, med letom pa po potrebi rebalans.
- **Neposredni proračunski uporabniki**: nevladni (predsednik republike, DZ, DS, Ustavno in Računsko sodišče, varuh), vladni (vlada, ministrstva, vladne službe, npr. statistični urad in urad za makroekonomske analize, upravne enote) in pravosodni (sodišča, tožilstva). **Posredni**: javni zavodi, ki jih ti financirajo (šole, bolnišnice, knjižnice).

### Občine, FURS in Računsko sodišče
- Občine financirajo lokalne zadeve iz **lastnih virov** (npr. davki na nepremičnine, takse), **odstopljenih virov** (delež dohodnine, davek na promet nepremičnin, davek na dediščine in darila) in **sredstev države** (finančna izravnava). Zadolžijo se lahko le omejeno in s soglasjem ministrstva za finance.
- **Finančna uprava RS (FURS)** pobira davke, carine in trošarine, opravlja davčni in finančni nadzor, finančno preiskavo, boj proti delu na črno in izmenjuje podatke z drugimi državami.
- **Računsko sodišče** je najvišji organ nadzora javne porabe; revidira pravilnost in smotrnost poslovanja proračunskih uporabnikov.

## Davčni sistem: načela in osnovni pojmi

### Zaželene lastnosti davčnega sistema
1. **Pravičnost.**
2. **Učinkovitost** - čim manj posega v ekonomske odločitve (čim manjša presežna obremenitev).
3. **Nizki stroški** - administrativni stroški države in stroški izpolnjevanja obveznosti zavezancev.
- Cilji so si v nasprotju: pravičnejši davek je navadno bolj zapleten in bolj izkrivlja odločitve.

### Načela pravičnosti
- **Horizontalna izenačenost** - zavezanci v enakem položaju (enaka sposobnost) plačajo enako.
- **Vertikalna izenačenost** - zavezanci v različnem položaju plačajo različno; odprto ostaja, kako različno.
- **Načelo koristi** - vsak plača sorazmerno koristi od javnih dobrin. Uporabno le, kjer je korist merljiva (cestnine, vozovnice).
- **Načelo ekonomske (plačilne) sposobnosti** - vsak plača glede na sposobnost; merila so dohodek, premoženje in potrošnja. To načelo prevladuje v sodobnih sistemih.

### Davčna osnova in stopnje
- **Davčna osnova** je vrednost ali količina, na katero uporabimo stopnjo. **Ad valorem** davki imajo za osnovo vrednost (DDV, dohodnina), **specifični** davki fizično količino (trošarine na liter, kilogram, kos).
- **Povprečna davčna stopnja (PDS)** = davek / davčna osnova.
- **Mejna davčna stopnja (MDS)** = sprememba davka / sprememba osnove; pove, koliko od dodatnega evra osnove gre za davek.
- **Efektivna davčna stopnja (EDS)** = dejansko plačani davek / osnova pred olajšavami (najširša osnova). Zakonska (nominalna) stopnja je zapisana v zakonu, EDS upošteva olajšave.

### Proporcionalni, progresivni in regresivni davki
| Vrsta | Kaj se dogaja s PDS, ko osnova raste | Primer |
|---|---|---|
| proporcionalni | ostaja enaka (PDS = MDS) | DDV, DDPO, stopnje prispevkov |
| progresivni | raste | dohodninska lestvica |
| regresivni | pada | prispevki z zgornjo mejo osnove (socialna kapica) |
- **Stopničasta progresija** - osnova se razreže na razrede, vsak del se obdavči s stopnjo svojega razreda. Tako deluje dohodninska lestvica.
- **Navadna progresija** - višja stopnja se uporabi za celotno osnovo. Ob preskoku praga lahko neto dohodek pade, zato se v praksi ne uporablja.
- **Indirektna progresija** - ena stopnja, a nad pragom (neobdavčljiv del); PDS raste, ker je neobdavčeni del vse manjši delež osnove. Primer: obresti nad zakonsko oproščenim zneskom.
- **Prikrita regresija** - osnova je obdavčena le do zgornje meje, nad njo ne več. Primer: prispevki samozaposlenih z najvišjo zavarovalno osnovo.

> **Zgled (stopničasta lestvica).** Lestvica: do 8.000 EUR 10 %, od 8.000 do 20.000 EUR 25 %, nad 20.000 EUR 40 %. Osnova 26.000 EUR.
> - Davek = 8.000 · 0,10 + 12.000 · 0,25 + 6.000 · 0,40 = 800 + 3.000 + 2.400 = **6.200 EUR**.
> - PDS = 6.200 / 26.000 = **23,85 %**, MDS = **40 %** (stopnja zadnjega razreda).

> **Zgled (indirektna progresija).** Prag 2.000 EUR, nad njim 20 %. Pri osnovi 5.000 EUR je davek 600 EUR (PDS 12 %), pri 12.000 EUR pa 2.000 EUR (PDS 16,67 %). MDS je v obeh primerih 20 %.

### Olajšave in davčni izdatki
- Olajšava je lahko: **0 % stopnja v prvem razredu**, **odbitek od osnove** (pred uporabo lestvice) ali **znižanje davka** (tax credit, odšteje se od že izračunanega davka). Nasprotje znižanja je **davčna doklada** (dodatek na izračunan davek).
- **Odbitek od osnove je regresiven:** zavezanec v višjem razredu z isto olajšavo prihrani več (olajšava · njegova MDS). Znižanje davka da vsem enak znesek.
- **Davčni izdatek** je izpad prihodkov proračuna zaradi olajšav in oprostitev - »skrita« javna poraba.

> **Zgled (EDS).** Podjetje ima osnovo pred olajšavami 500.000 EUR in olajšave 180.000 EUR, stopnja je 22 %. Davek = 320.000 · 0,22 = 70.400 EUR; EDS = 70.400 / 500.000 = **14,08 %**, nominalna stopnja ostaja 22 %.

### Zavezanec, plačnik, načini plačila
- **Davčni zavezanec** nosi zakonsko obveznost (npr. zaposleni za dohodnino). **Plačnik davka** davek izračuna, odtegne in plača (npr. delodajalec, študentski servis).
- **Davek po odbitku (odtegljaj)** izplačevalec odtegne ob izplačilu. Je lahko **dokončen** (npr. pri domačih dividendah) ali **akontacija** (predplačilo letne obveznosti, npr. pri plači).
- **Neposredni davki** se nanašajo na znano osebo (dohodnina), **posredni** se prevalijo v cene in končni nosilec ni poimensko znan (DDV, trošarine).
- **Davčno izogibanje** je zakonito zmanjševanje davka z izbiro ugodnejših možnosti; **davčna utaja** je nezakonito prikrivanje (neprijavljen dohodek, fiktivni računi).

## Davčna incidenca in učinkovitost obdavčenja

### Zakonska in ekonomska incidenca
- **Zakonska incidenca** pove, kdo mora davek plačati po zakonu. **Ekonomska incidenca** pove, kdo nosi breme (kako se spremenijo cene in dohodki).
- Zaradi **prevaljevanja** se razlikujeta. Davek se lahko prevali **naprej** (na kupce, višja cena) ali **nazaj** (na dobavitelje, delo, kapital).
- Breme nosi **manj elastična stran trga**:
| Situacija | Kdo nosi celotno breme |
|---|---|
| povpraševanje popolnoma neelastično ali ponudba popolnoma elastična | kupec |
| povpraševanje popolnoma elastično ali ponudba popolnoma neelastična | prodajalec |
- Delež, ki ga nosi kupec, je približno E_S / (E_S + |E_D|).

### Presežna obremenitev (mrtva izguba)
- Davek na enoto premakne ponudbo navzgor za znesek davka. Kupec plača več, prodajalec dobi manj, prodana količina pade.
- Del izgubljenega presežka potrošnikov in proizvajalcev dobi država kot davek (pravokotnik), del pa se izgubi - **neto izguba blaginje** (trikotnik): ½ · T · ΔQ.
- Davek ima **dohodkovni učinek** (manj realnega dohodka) in **substitucijski učinek** (spremenjene relativne cene). Presežna obremenitev izvira iz substitucijskega učinka.
- **Glavarina** (enak znesek na osebo) nima substitucijskega učinka in je učinkovita, a je nepravična.

> **Zgled (incidenca in mrtva izguba).** Povpraševanje: P = 120 − 2Q, ponudba: P = 30 + Q. Ravnovesje: Q = 30, P = 60. Država uvede davek 9 EUR na enoto, ki ga plača prodajalec (ponudba P = 39 + Q).
> - Novo ravnovesje: 120 − 2Q = 39 + Q, Q = **27**; kupec plača **66 EUR**, prodajalec dobi **57 EUR**.
> - Kupec nosi 6 EUR (2/3) davka, prodajalec 3 EUR (1/3) - kupec je manj elastičen (strmejša krivulja).
> - Davčni prihodek = 9 · 27 = **243 EUR**, mrtva izguba = ½ · 9 · 3 = **13,5 EUR**.

### Davčna izkrivljanja
Davki spremenijo odločitve o: delu in prostem času (siva ekonomija), strukturi potrošnje, varčevanju in potrošnji skozi čas, kombinaciji delo-kapital, izbiri tehnologije ter kraju bivanja, poslovanja in nakupovanja. Kršijo Paretove pogoje (mejna stopnja substitucije ni več enaka mejni stopnji transformacije).

### Lafferjeva krivulja
- Pri stopnji 0 % in 100 % država pobere nič; vmes obstaja stopnja, pri kateri so prihodki največji.
- Levo od nje prevladuje dohodkovni učinek (višja stopnja, več prihodkov), desno substitucijski (zavezanci manj delajo, se izogibajo, bežijo v sivo ekonomijo).
- Kje je vrh, je empirično vprašanje; krivulja je preveč poenostavljena za oblikovanje celotne politike (ameriško zniževanje davkov v 80. letih je povečalo primanjkljaj).

### Optimalno obdavčenje
- **Ramseyjevo pravilo:** bolj obdavči dobrine z **nizko cenovno elastičnostjo** povpraševanja, ker je tam mrtva izguba manjša. V praksi je to nepravično (osnovne dobrine bi bile najbolj obdavčene), zato se ne uporablja dosledno.
- **Pravilo Corlett-Hague:** bolj obdavči dobrine, ki so **komplementarne prostemu času**, manj tiste, ki so substitut prostemu času. Težko izvedljivo.
- **Optimalna dohodnina** tehta med učinkovitostjo in prerazdelitvijo. Ideja **negativnega davka**: nad pragom ena stopnja, pod pragom država izplača transfer.
- Po teoriji naj se ne bi uporabljali: davki na vmesne proizvode, kaskadni (bruto vsefazni) davki, davki na izvoz, carine in (sporno) davek na dobiček pravnih oseb.

## Davčni postopek

### Zakon o davčnem postopku (ZDavP-2)
- Je **krovni postopkovni zakon** za vse davke: ureja obračunavanje, odmero, plačevanje, vračila, nadzor in izvršbo, pravice in obveznosti zavezancev, varstvo podatkov in mednarodno sodelovanje. Vsebino posameznih davkov urejajo materialni zakoni (o dohodnini, DDV, DDPO ...).
- Davčni organ prve stopnje je **FURS**, organ druge stopnje (o pritožbah) **ministrstvo za finance**.

### Načela davčnega postopka
| Načelo | Bistvo |
|---|---|
| zakonitost | organ odloča samostojno in nepristransko na podlagi zakonov in mednarodnih pogodb |
| materialna resnica | ugotoviti mora vsa pomembna dejstva, tudi tista v korist zavezanca |
| sorazmernost | ukrepi ne smejo preseči tega, kar je nujno za dosego cilja |
| gotovost, seznanjenost in pomoč | zavezanec mora poznati pravila in dobiti pojasnila |
| tajnost podatkov | podatki zavezancev so davčna tajnost |
| zakonito in pravočasno izpolnjevanje obveznosti | zavezanec mora sam pravočasno obračunati in plačati |
| dolžnost dajanja podatkov | zavezanci in tretje osebe morajo organu posredovati zahtevane podatke |

### Kako se ugotovi davčna obveznost
- **Davčni odtegljaj** - plačnik (izplačevalec) izračuna, odtegne in plača davek v imenu zavezanca (plača, dividende).
- **Davčni obračun** - zavezanec sam izračuna in plača (DDV, DDPO, akontacija s. p.).
- **Davčna napoved in odločba** - zavezanec napove, organ z odločbo odmeri (npr. obresti in najemnine, dobiček iz kapitala).
- **Odmera s cenitvijo** - organ oceni osnovo, kadar ni napovedi, so podatki neresnični, poslovne knjige pomanjkljive ali premoženje in poraba znatno presegata prijavljene dohodke.

### Nadzor, izpolnitev in izvršba
- **Davčni nadzor** obsega nadzor obračunov, nadzor posameznega področja in **davčni inšpekcijski nadzor** (celostni - vse vrste davkov za obdobje, ali delni). Pri sumu kršitve sledi **finančna preiskava**.
- Pritožba **ne zadrži** izvršitve odmerne odločbe.
- Obveznost se izpolni s plačilom; zavezanec lahko zaprosi za **odlog** ali **obročno plačilo**, v izjemnih primerih za **odpis**.
- Neplačan davek organ izterja v **davčni izvršbi** (na denarne prejemke, račune, terjatve, premičnine, nepremičnine, deleže, vrednostne papirje); veljata načeli sorazmernosti in spoštovanja dostojanstva dolžnika.
- **Zastaranje**: relativni rok za odmero in izterjavo je 5 let, absolutni 10 let; vsako dejanje davčnega organa, s katerim je zavezanec seznanjen, relativni rok pretrga, absolutnega pa ne.

## Dohodnina

### Pomen in zavezanci
- Dohodnina je davek na dohodek fizičnih oseb, v Sloveniji od leta 1991, del velike trojice. Delež prihodka od dohodnine je v Sloveniji razmeroma nizek, ker visoki prispevki zmanjšajo osnovo, pokojnine pa zaradi posebne olajšave le malo obdavčimo.
- **Rezident** je obdavčen po **načelu svetovnega dohodka** (ves dohodek, kjerkoli ga zasluži), **nerezident** po **načelu vira** (samo dohodek z virom v Sloveniji).
- Rezident je med drugim, kdor ima v Sloveniji stalno prebivališče, običajno bivališče ali središče osebnih in ekonomskih interesov ali je v davčnem letu v Sloveniji prisoten več kot 183 dni.
- Obdavčeno je **vse, kar zakon izrecno ne izvzame** (široka osnova). Socialni transferji (otroški dodatek, štipendije v zakonskih mejah, subvencija prehrane študentov) so praviloma oproščeni.

### Celovit (sintetični) in cedularni pristop
- **Celovit pristop**: vse dohodke seštejemo in obdavčimo po eni progresivni lestvici.
- **Cedularni pristop**: vsako vrsto dohodka obdavčimo posebej, pogosto s proporcionalno stopnjo.
- Slovenija je kombinacija (**dualni sistem**):
| Skupina | Vrste dohodka | Obdavčitev |
|---|---|---|
| aktivni dohodki | iz zaposlitve, iz dejavnosti (če ni normiranec), iz osnovne kmetijske in gozdarske dejavnosti, iz prenosa premoženjske pravice, drugi dohodki | sešteti v letno osnovo, progresivna lestvica |
| pasivni dohodki | obresti, dividende, dobiček iz kapitala, oddajanje premoženja v najem | cedularno, proporcionalna stopnja, dokončen davek |
- **Enota obdavčitve** je pri nas posameznik. Druge možnosti: družinski **cepitveni sistem** (dohodek zakoncev se sešteje, razdeli na pol in obdavči) in **kvocientni sistem** (deli se s kvocientom, ki raste s številom otrok).
- Trendi: manj razredov, nižje najvišje stopnje, širjenje osnove, odmik od celovitega k cedularnemu (dualnemu) pristopu za kapital.

### Od dohodka do dohodnine (aktivni dohodki)
1. **Dohodek** (npr. bruto plača; povračila stroškov v okviru uredbe niso obdavčena).
2. − **obvezni prispevki za socialno varnost** delojemalca (vključno z OZP in prispevkom za dolgotrajno oskrbo) oziroma priznani stroški.
3. − **olajšave** (splošna, osebne, za vzdrževane družinske člane, za prostovoljno pokojninsko zavarovanje).
4. = **neto letna davčna osnova** → lestvica → **dohodnina**.
5. Odšteje se med letom plačana **akontacija**; razliko zavezanec doplača ali dobi vrnjeno.
6. Pri pokojninah se izračunana dohodnina dodatno zniža za 13,5 % pokojnine (znižanje davka), zato večina upokojencev dohodnine ne plača.

### Lestvica za leto 2026 (neto letna davčna osnova)
| Osnova nad (EUR) | do (EUR) | Dohodnina |
|---|---|---|
| 0 | 9.721,43 | 16 % |
| 9.721,43 | 28.592,44 | 1.555,43 + 26 % nad 9.721,43 |
| 28.592,44 | 57.184,88 | 6.461,89 + 33 % nad 28.592,44 |
| 57.184,88 | 82.346,23 | 15.897,40 + 39 % nad 57.184,88 |
| 82.346,23 | - | 25.710,33 + 50 % nad 82.346,23 |
- Zneski olajšav in razredov se vsako leto usklajujejo z rastjo plač (preveri veljavne).

### Olajšave za leto 2026 (letni zneski)
| Olajšava | Znesek 2026 |
|---|---|
| splošna olajšava | 5.551,93 EUR; pri skupnem dohodku do 17.766,18 EUR se poveča za 20.832,39 − 1,17259 · skupni dohodek |
| prvi vzdrževani otrok | 2.995,83 EUR (za vsakega nadaljnjega otroka višja) |
| drug vzdrževan družinski član | 2.995,83 EUR |
| dijak ali študent (posebna osebna) | 3.886,35 EUR |
| zaposleni do dopolnjenega 29. leta | 1.443,50 EUR (sorazmerno mesecem zaposlitve) |
| prostovoljno dodatno pokojninsko zavarovanje | plačana premija, največ 24 % obveznih prispevkov za PIZ oziroma 5,844 % bruto plače in največ 3.224,18 EUR |
- **Dodatna splošna olajšava** z linearno formulo prepreči »prepad«: olajšava se z rastjo dohodka zmanjšuje zvezno, zato en evro več dohodka ne odnese celotne dodatne olajšave.
- Olajšavo za otroke praviloma uveljavlja tisti od staršev, ki ima višjo MDS, saj mu prinese večji prihranek (zakonito izogibanje).
- Do 1 % dohodnine lahko zavezanec nameni splošnokoristnim organizacijam, političnim strankam ali sindikatom.

> **Zgled (letna dohodnina 2026).** Zaposlena ima letno bruto plačo 30.000 EUR in enega vzdrževanega otroka. Prispevki delojemalca 22,1 % = 6.630 EUR, prispevek za dolgotrajno oskrbo 1 % = 300 EUR, OZP 12 · 39,36 = 472,32 EUR (poenostavljeno za celo leto).
> - Osnova pred olajšavami = 30.000 − 6.630 − 300 − 472,32 = 22.597,68 EUR.
> - Neto osnova = 22.597,68 − 5.551,93 − 2.995,83 = **14.049,92 EUR**.
> - Dohodnina = 1.555,43 + 0,26 · (14.049,92 − 9.721,43) = **2.680,84 EUR**; PDS glede na bruto plačo 8,94 %, MDS 26 %.

### Pasivni dohodki (cedularno, stanje 2026)
| Dohodek | Stopnja | Posebnosti |
|---|---|---|
| obresti | 25 % | obresti na denarne depozite do skupaj 1.000 EUR letno pri bankah v EU so oproščene |
| dividende | 25 % | domači izplačevalec odtegne davek ob izplačilu (dokončen davek po odbitku) |
| dobiček iz kapitala (delnice, deleži, nepremičnine) | 25 % do 5 let imetništva, 20 % po 5 letih, 15 % po 10 letih, 0 % po 15 letih | dobiček = prodajna − nabavna vrednost, zmanjšano za normirane in dejanske stroške |
| oddajanje premoženja v najem | 25 % | osnova se zmanjša za 10 % normiranih stroškov ali dejanske stroške vzdrževanja |
- Pri prodaji nepremičnine, v kateri je prodajalec imel stalno prebivališče in dejansko bival vsaj zadnja tri leta, se dobiček iz kapitala ne obdavči.
- Napoved za obresti, dividende iz tujine, dobiček iz vrednostnih papirjev in najemnine se vloži do konca februarja (ob dela prostem dnevu do prvega delovnega dne) za preteklo leto; za dobiček iz prodaje nepremičnine v 15 dneh po sklenitvi pogodbe.
- Obstajajo predlogi za spremembo obdavčitve kapitalskih dobičkov in nov **individualni naložbeni račun** z ugodnejšo obdavčitvijo - stopnje in pragovi se spreminjajo, preveri veljavne.

> **Zgled (cedularni del).** Zavezanec je prodal delnice, ki jih je imel 7 let, z dobičkom 6.500 EUR (stroške zanemarimo) in prejel 1.600 EUR obresti na depozit. Dohodnina od dobička = 6.500 · 0,20 = **1.300 EUR**; od obresti = (1.600 − 1.000) · 0,25 = **150 EUR**. Dohodki se ne prištejejo k letni osnovi.

## Prispevki za socialno varnost in obdavčitev dela

### Sistem prispevkov
- Prispevki so namenski in proporcionalni, osnova je **bruto plača** z vsemi prejemki iz delovnega razmerja (bonitete, nagrade). Osnova navzgor pri zaposlenih **ni omejena**, pravice pa so - zato ima Slovenija visok davčni primež na delo in nima socialne kapice za zaposlene.
- **Najnižja osnova** za prispevke pri zaposlenih je 60 % zadnje znane povprečne letne plače (preračunano na mesec); če je plača nižja, prispevke plačajo od najnižje osnove.
- Delodajalec je pri svojih prispevkih zavezanec in plačnik, pri prispevkih delojemalca pa plačnik (odtegljaj).

### Stopnje prispevkov (delovno razmerje)
| Zavarovanje | Delojemalec | Delodajalec |
|---|---|---|
| pokojninsko in invalidsko (ZPIZ) | 15,50 % | 8,85 % |
| zdravstveno (ZZZS) | 6,36 % | 6,56 % + 0,53 % (poškodbe pri delu) |
| zaposlovanje | 0,14 % | 0,06 % |
| starševsko varstvo | 0,10 % | 0,10 % |
| **skupaj klasični prispevki** | **22,10 %** | **16,10 %** |
| dolgotrajna oskrba (od 1. 7. 2025) | 1 % | 1 % |
| obvezni zdravstveni prispevek (OZP) | 39,36 EUR na mesec (od 1. 3. 2026) | - |
- OZP je pavšalni prispevek, ki je nadomestil dopolnilno zdravstveno zavarovanje; usklajuje se enkrat letno z rastjo plač (preveri veljavne).
- Samozaposleni plačajo obe strani klasičnih prispevkov (38,2 %) in 2 % za dolgotrajno oskrbo ter OZP. Njihova zavarovalna osnova je dobiček, zmanjšan za določen odstotek, navzdol omejena s 60 % povprečne plače in navzgor z večkratnikom povprečne plače (preveri veljavno vrednost) (zgornja meja deluje kot prikrita regresija).

### Bruto, neto in strošek dela
- **Strošek dela (»bruto bruto«)** = bruto plača + prispevki delodajalca.
- **Neto plača** = bruto − prispevki delojemalca (in OZP) − akontacija dohodnine.
- Akontacija se izračuna po mesečni lestvici (letni razredi / 12) in z mesečnim delom olajšav.
- **Davčni primež** (tax wedge) = (prispevki delojemalca in delodajalca + dohodnina) / strošek dela.

> **Zgled (od bruto do neto, 2026).** Mesečna bruto plača 2.400 EUR, samski brez otrok, prispevki delojemalca 23,1 % (22,1 % + 1 %), delodajalca 17,1 % (16,1 % + 1 %), OZP 39,36 EUR, mesečna splošna olajšava 5.551,93 / 12 = 462,66 EUR, mesečna lestvica: 16 % do 810,12 EUR, nad tem 129,62 EUR + 26 %.
> - Strošek dela = 2.400 · 1,171 = **2.810,40 EUR**.
> - Prispevki delojemalca = 554,40 EUR; osnova za akontacijo = 2.400 − 554,40 − 39,36 − 462,66 = 1.343,58 EUR.
> - Akontacija = 129,62 + 0,26 · (1.343,58 − 810,12) = **268,32 EUR**.
> - Neto = 2.400 − 554,40 − 39,36 − 268,32 = **1.537,92 EUR**; davčni primež = (2.810,40 − 1.537,92) / 2.810,40 = **45,3 %**.

### Druge oblike dela (osnovna logika)
| Oblika | Dajatve na izplačilo | Osnova za dohodnino |
|---|---|---|
| podjemna pogodba | prispevki naročnika in izvajalca ter posebni davek na določene prejemke (25 %) | dohodek − 10 % normiranih stroškov − prispevki |
| avtorska pogodba | prispevki, odvisno od tega, ali je avtor vključen v pokojninsko zavarovanje; brez posebnega davka | dohodek − normirani stroški − prispevki |
| študentsko delo | koncesijska dajatev študentskemu servisu, prispevki za PIZ in ZZ ter za poškodbe pri delu | dohodek − 10 % normiranih stroškov − prispevki; študentska olajšava praviloma pokrije večino |
| zaposlitev | 22,1 % + 16,1 % prispevkov (+ dolgotrajna oskrba) | bruto − prispevki |
- Posebni davek na podjemne pogodbe je namenjen temu, da prikrita zaposlitev ni cenejša od redne. Stopnje in pravila za študentsko in pogodbeno delo se spreminjajo - preveri veljavne.

### Samostojni podjetnik (s. p.)
- **S. p. z dejanskimi odhodki:** dobiček = prihodki − dejanski odhodki (tudi prispevki); dobiček vstopi v letno osnovo za dohodnino (progresivna lestvica).
- **Normiranec:** odhodki se priznajo v pavšalnem deležu prihodkov (normirani odhodki), osnova se obdavči cedularno (dokončno), knjigovodstvo je enostavnejše.
- Pravila za normirance so bila za leto 2026 prenovljena z Zakonom o pravici do zimskega regresa ter prenovi ugotavljanja davčne osnove z upoštevanjem normiranih odhodkov (ZPZR): 80 % normiranih odhodkov od prihodkov do 60.000 EUR, nad tem 0 %; dohodnina 20 % do 72.000 EUR osnove in 35 % nad tem (za polno zavarovane), za ostale meja 33.000 EUR; vstopni prag 120.000 EUR oziroma 50.000 EUR. O interventnem zakonu (ZIURS), ki bi spremenil pogoje za 2026, odloča referendum - **stopnje in pragovi se spreminjajo, preveri veljavne**.
- **Popoldanski s. p.** (dejavnost ob zaposlitvi) plača pavšalne mesečne prispevke za PIZ in ZZ (znesek se usklajuje, preveri veljavne).

> **Zgled (normiranec po pravilih ZPZR 2026).** Polno zavarovan s. p. ima 90.000 EUR prihodkov. Normirani odhodki = 60.000 · 0,80 = 48.000 EUR. Osnova = 90.000 − 48.000 = 42.000 EUR, dohodnina = 42.000 · 0,20 = **8.400 EUR** (meja 72.000 EUR ni presežena).

## Socialna varnost: pokojninski in zdravstveni sistem

### Socialna varnost in socialno zavarovanje
- Socialna varnost pokriva tveganja bolezni, invalidnosti, starosti, smrti hranitelja, družine, brezposelnosti, nastanitve in socialne izključenosti. Je širši pojem od socialnega zavarovanja (vključuje tudi otroške dodatke, štipendije, socialne pomoči).
- Gre za **meritorne dobrine**: potrošnja ima pozitivne eksternalije, družba želi solidarnost.
- **Socialno zavarovanje (Bismarck, 1880-ta in 1890-ta):** financira se s prispevki delodajalcev, delojemalcev in države (tripartitnost), udeležba je obvezna, pravice izhajajo iz plačanih prispevkov, sredstva se sproti porabijo.
- Tipi držav blaginje: **Bismarckov** (kontinentalni, korporativistični), **skandinavski** (socialdemokratski, univerzalen, davčno financiran), **Beveridgeov** (liberalni, osnovna zaščita).
- Javno zavarovanje **socializira tveganje** (prispevek ni odvisen od individualnega tveganja), prerazdeljuje (od bogatih k revnim, od zdravih k bolnim, od aktivnih k upokojenim) in odpravlja **negativno selekcijo** (obvezna udeležba). Problem ostaja **moralni hazard**.

### Trije pokojninski stebri
| Steber | Vsebina | Financiranje |
|---|---|---|
| 1. steber | obvezno javno pokojninsko in invalidsko zavarovanje (ZPIZ) | sprotno, PAYG (pay-as-you-go) |
| 2. steber | poklicne (dodatne) pokojninske sheme; obvezne za nekatere poklice in del javnega sektorja, sicer prostovoljne z davčno olajšavo | naložbeni skladi (kapitalsko kritje) |
| 3. steber | individualno prostovoljno varčevanje za starost | zasebno |
- V 1. stebru je pokojnina odvisna od pokojninske osnove (najboljših zaporednih let plač), odmernega odstotka (delovne dobe) in starosti; obstajata najnižja in najvišja pokojnina. Pogoji za upokojitev in odmerni odstotki se z reformami spreminjajo - preveri veljavne.
- Alternative 1. stebra: **točkovni sistem** (zbiraš točke glede na plačo v primerjavi s povprečjem) in **NDC** (navidezni individualni računi).

### Vzdržnost pokojninskega sistema
- Pri PAYG morajo prilivi pokriti odlive: c · w · N_w = b · w · N_p, torej **c = b · N_p / N_w** (c prispevna stopnja, b nadomestitveno razmerje, N_p upokojenci, N_w zavarovanci).
- Ob staranju (N_p / N_w raste) mora država zvišati c, znižati b ali spremeniti razmerje (višja upokojitvena starost, migracije, zaposlenost).
- **Aaron in Samuelson:** donos PAYG je n + g (rast prebivalstva + rast plač), donos kapitalskega kritja r (realna obrestna mera). Če je n + g < r, je za zavarovanca ugodnejše kapitalsko kritje.

> **Zgled (potrebna prispevna stopnja).** Nadomestitveno razmerje je 0,45, na enega upokojenca pride 1,5 zavarovanca. c = 0,45 · 1 / 1,5 = **30 %** plač. Če razmerje pade na 1,2 zavarovanca, mora c zrasti na 0,45 / 1,2 = **37,5 %**.

### Zdravstveno varstvo
- Viri: javni (prispevki, OZP, proračun) in zasebni (premije prostovoljnih zavarovanj, neposredna plačila iz žepa). Izvajalci so javni zavodi in zasebniki s koncesijo ali brez nje.
- Posebnosti trga, ki upravičijo javno financiranje: **asimetrija informacij**, **moralni hazard**, **povpraševanje, ki ga ustvarja ponudnik** (zdravnik kot agent), malo ponudnikov, **Baumolova bolezen** (produktivnost v delovno intenzivnih storitvah raste počasi, zato relativne cene rastejo).
- Izdatki močno rastejo s starostjo, zato staranje prebivalstva pritiska na pokojninsko, zdravstveno in dolgotrajno oskrbo hkrati.

## DDV in trošarine

### Davki na potrošnjo
- Davek na potrošnjo je vpeljan na strani porabe dohodka (Y = C + S); obdavči C.
- **Splošni** davki na potrošnjo: DDV in davek na prodajo na drobno (pobira se le v zadnji fazi, npr. v ZDA). Vsebinsko za končnega kupca ni razlike, razlika je v tehniki pobiranja: DDV se pobira v vseh fazah in omogoča navzkrižno kontrolo (odbitek je treba dokazati z računom).
- **Selektivni** davki (trošarine) obdavčijo izbrane izdelke, praviloma specifično (na količino).
- DDV in trošarine sta v EU **harmonizirana** (skupna osnova, pravila, najnižje stopnje); države določijo svoje stopnje nad minimumom.

### Kako deluje DDV
- DDV je **večfazni neto davek**: vsak zavezanec v verigi obračuna DDV od prodaje in odbije DDV, plačan ob nabavi. Breme nosi končni kupec, podjetje je le pobiralec (DDV je zanj nevtralen).
- Uporablja se **potrošni tip** DDV (nabava investicijskih dobrin se odbije takoj).
| Metoda | Formula | Raba |
|---|---|---|
| indirektna odštevalna (kreditna) | T = t·P − t·N (izstopni − vstopni DDV) | splošno, omogoča različne stopnje |
| direktna odštevalna | T = t·(P − N) | posebne ureditve (rabljeno blago, potovalne agencije, starine) |
| seštevalna | T = t · (plače + dobiček + ...) | v praksi ne |
- **Izstopni (prodajni, output) DDV** zaračuna zavezanec kupcu, **vstopni (nakupni, input) DDV** mu zaračunajo dobavitelji. Če je vstopni večji od izstopnega, ima zavezanec pravico do **vračila** (presežek).
- Ob vsaki fazi gre v proračun t · dodana vrednost; vsota vseh faz je t · končna prodajna cena brez DDV.

> **Zgled (obračun DDV).** Trgovec s kolesi, identificiran za DDV, v mesecu: prodaja doma 150.000 EUR (22 %), izvoz v Srbijo 40.000 EUR (oproščeno s pravico do odbitka), domači nakupi 90.000 EUR + 22 % DDV, nakup blaga od avstrijskega zavezanca 20.000 EUR (obrnjena obveznost, 22 %). Zneski brez DDV.
> - Izstopni DDV: 150.000 · 0,22 = 33.000 EUR + samoobdavčitev 20.000 · 0,22 = 4.400 EUR = 37.400 EUR.
> - Vstopni DDV: 90.000 · 0,22 = 19.800 EUR + odbitek pri samoobdavčitvi 4.400 EUR = 24.200 EUR.
> - Obveznost = 37.400 − 24.200 = **13.200 EUR**. Izvoz ne poveča izstopnega DDV, a ne omeji odbitka.

### Zavezanec, kraj in obdavčljive transakcije
- **Davčni zavezanec** je oseba, ki kjerkoli neodvisno opravlja ekonomsko dejavnost, ne glede na namen ali rezultat (tudi z izgubo). Zaposleni in organi oblasti (razen če bi to izkrivljalo konkurenco) niso zavezanci.
- **Obdavčljive transakcije:** dobava blaga, opravljanje storitev, pridobitev blaga znotraj EU, uvoz blaga.
- **Kraj dobave blaga:** brez prevoza tam, kjer je blago ob dobavi; s prevozom tam, kjer se prevoz začne; pri pridobitvi znotraj EU namembni kraj; pri uvozu država vnosa v EU.
- **Kraj storitev:** za storitve zavezancu (B2B) sedež prejemnika, za storitve končnemu potrošniku (B2C) sedež izvajalca; storitve v zvezi z nepremičnino tam, kjer nepremičnina leži.

### Stopnje DDV v Sloveniji (2026)
| Stopnja | Kaj zajema (izbor) |
|---|---|
| 22 % splošna | večina blaga in storitev |
| 9,5 % znižana | hrana (razen izjem), voda, zdravila, medicinski pripomočki, javni prevoz, kulturne prireditve, nastanitve, stanovanja do zakonsko določene velikosti, uporaba športnih objektov |
| 5 % posebna znižana | knjige, časopisi in revije (tiskani in elektronski) |
- Pravila EU: splošna stopnja vsaj 15 %, znižani stopnji praviloma vsaj 5 % (z izjemami).

### Prave in neprave oprostitve
| | Prava oprostitev (stopnja 0 %) | Neprava oprostitev (izvzetje) |
|---|---|---|
| izstopni DDV | ne obračuna | ne obračuna |
| odbitek vstopnega DDV | **ima pravico** | **nima pravice** |
| primeri | izvoz, dobave v drugo državo EU zavezancu | zdravstvo, šolstvo, finančne in zavarovalne storitve, najem stanovanj, mali zavezanci |
| učinek | blago zapusti državo brez slovenskega DDV | vstopni DDV postane strošek, »skriti« DDV v ceni |
- **Mešana dejavnost**: zavezanec opravlja obdavčen in oproščen promet in ne vodi ločenega knjigovodstva - odbije le del vstopnega DDV, sorazmerno z **odbitnim deležem** = obdavčen promet (z pravico do odbitka) / ves promet; zaokroži se navzgor na celo število odstotkov.

> **Zgled (odbitni delež).** Zavezanec ima 70.000 EUR obdavčenega in 30.000 EUR oproščenega prometa brez pravice do odbitka ter 12.000 EUR vstopnega DDV. Odbitni delež = 70.000 / 100.000 = **70 %**; odbije **8.400 EUR**, 3.600 EUR je zanj strošek.

### Mali zavezanec in identifikacija
- **Mali davčni zavezanec** ne obračunava DDV in nima pravice do odbitka. Od 2025 je prag **60.000 EUR** obdavčljivega prometa v zadnjih 12 mesecih (prej 50.000 EUR); obstaja prehodna toleranca do 66.000 EUR v tekočem letu. Ob preseganju se mora identificirati za DDV.
- Zavezanec pod pragom se lahko **prostovoljno** identificira (izbiro mora uporabljati določeno minimalno obdobje). Splača se, če ima veliko vstopnega DDV ali prodaja drugim zavezancem, ki DDV odbijejo.
- **DDV po plačani realizaciji**: manjši zavezanci (pod zakonskim pragom prometa, preveri veljavne) obračunajo DDV šele ob plačilu računov, kar izboljša likvidnost. Sicer velja **fakturirana realizacija** (obveznost nastane z dobavo oziroma računom).

### Posebne ureditve
- **Kmet pavšalist**: ni identificiran za DDV, kupcem zavezancem pa zaračuna **pavšalno nadomestilo** (odstotek vrednosti, preveri veljavno vrednost), ki v povprečju pokrije njegov vstopni DDV; kupec nadomestilo odbije kot vstopni DDV.
- **Rabljeno blago, umetnine, starine, potovalne agencije**: DDV se obračuna le od razlike (marže), torej po direktni metodi.
- **Nepremičnine**: DDV se obračuna pri prvi dobavi novih stavb; nadaljnji promet z rabljenimi je praviloma oproščen in obdavčen z davkom na promet nepremičnin (2 %), razen če se stranki odločita za DDV.
- **Obrnjena davčna obveznost v domačem prometu**: pri gradbenih storitvah, odpadkih in emisijskih kuponih DDV obračuna prejemnik namesto dobavitelja - to preprečuje utaje v tveganih panogah.

### Trošarine
- Trošarinski izdelki: **alkohol in alkoholne pijače, tobačni izdelki, energenti in električna energija**; v širšem smislu še davek na motorna vozila.
- Osnova je praviloma **količina** (liter čistega alkohola, 1.000 kosov cigaret, liter goriva); pri cigaretah je trošarina kombinirana (specifični in vrednostni del).
- Trošarina se plača ob **sprostitvi v porabo** (izdelki v trošarinskem skladišču so pod odlogom). Zavezanci: proizvajalci, uvozniki, pooblaščeni prejemniki.
- Trošarina **vstopi v osnovo za DDV**: MPC = (cena brez davkov + trošarina) · (1 + t_DDV) - »davek na davek«.
- Zakaj trošarine: zanesljiv prihodek (neelastično povpraševanje, majhna mrtva izguba), popravek **negativnih eksternalij** (okolje, zdravje), zmanjševanje potrošnje škodljivih dobrin. Slabost: kršijo horizontalno in vertikalno pravičnost (so regresivne).

> **Zgled (trošarina v ceni, izmišljena trošarina).** Recimo, da država uvede trošarino na sladkane pijače. Pločevinka: cena brez davkov 0,90 EUR, trošarina 0,12 EUR, DDV 22 %. MPC = (0,90 + 0,12) · 1,22 = **1,2444 EUR**; od tega davkov 0,12 + 0,2244 = 0,3444 EUR, torej **27,7 %** maloprodajne cene.

## DDV v mednarodni menjavi in harmonizacija EU

### Načelo namembne države in načelo države porekla
| | Namembna država (destinacija) | Država porekla (izvor) |
|---|---|---|
| stopnja | države uvoznice | države izvoznice |
| prihodki pripadajo | uvoznici | izvoznici |
| izenači | neto cene (brez davka) - produkcijska učinkovitost | maloprodajne cene - menjalna učinkovitost |
| tehnika | izvoz po 0 %, ob uvozu domači DDV (mejna davčna izravnava) | izvoz z domačim DDV |
- Med zavezanci v EU velja načelo namembne države s **prehodnim sistemom** (velja že od 1993, ker dokončne rešitve ni): dobava v drugo državo članico je oproščena (0 %), kupec pa obračuna DDV po **obrnjeni davčni obveznosti** (reverse charge) - hkrati izstopni in vstopni DDV, neto 0, a transakcija je evidentirana.
- **Uvoz iz tretje države**: DDV se obračuna ob uvozu (carina), uvoznik ga kasneje odbije kot vstopni DDV.
- **Storitve**: B2B po sedežu prejemnika (prejemnik samoobdavči), B2C praviloma po sedežu izvajalca, z izjemami.
- **Prodaja na daljavo končnim kupcem v EU**: nad skupnim pragom 10.000 EUR letno (za vse države EU skupaj) se obračuna DDV države kupca; prodajalec ga lahko plača prek sistema »vse na enem mestu« (OSS).
- **Nakupi fizičnih oseb v drugi državi EU**: velja načelo porekla (plačajo DDV države nakupa), razen pri **novih prevoznih sredstvih**, kjer velja namembna država.

### Davčne utaje v prehodnem sistemu
- Blago se v drugo državo dobavi brez DDV, nato pa izgine v neobdavčeno potrošnjo.
- **Davčni vrtiljak** (carousel): »manjkajoči trgovec« pridobi blago brez DDV, ga proda domačemu kupcu z DDV, DDV pobere in izgine, ne da bi ga plačal; blago nato kroži čez meje, drugi členi pa zahtevajo vračilo vstopnega DDV. Država izgubi znesek, ki ga je pobral manjkajoči trgovec.
- Obramba: izmenjava podatkov med državami, rekapitulacijska poročila, obrnjena obveznost v rizičnih panogah.

### Razvoj harmonizacije
- DDV v Evropski skupnosti v 70. letih, **Bela knjiga o notranjem trgu (1985)** je predlagala obdavčitev po načelu porekla s klirinško hišo (prerazporejanje DDV med državami) - predlog zavrnjen.
- **1992/1993**: minimalni stopnji (splošna vsaj 15 %, znižana vsaj 5 %), minimalne trošarine, prehodni sistem z obrnjeno obveznostjo, trošarinska skladišča.

## Davek od dohodkov pravnih oseb (DDPO)

### Zakaj DDPO
- Obdavči **dohodek lastniškega kapitala** v korporacijskem sektorju (d. o. o., d. d.).
- Razlogi: obdavčuje korist omejene odgovornosti in javnih dobrin; deluje kot **predhodni davek** za dohodnino (sicer bi se zadržani dobički izognili obdavčitvi); obdavčuje **rento** (dobiček nad normalnim donosom).
- **Stiglitzeva kritika:** ker so obresti odbitna postavka, lastniški kapital pa ne, DDPO zapostavlja lastniško financiranje - najbolj prizadene mlada, inovativna podjetja, ki do posojil težko pridejo.
- **Incidenca:** kratkoročno (ponudba kapitala toga) breme nosijo lastniki kapitala; dolgoročno se kapital umakne, dokler neto donos ne doseže svetovnega, breme se prevali na **delavce** (nižje plače) in **potrošnike**.

### Zavezanci in stopnje (2026)
- **Rezident** (pravna oseba s sedežem ali dejanskim upravljanjem v Sloveniji) je obdavčen od svetovnega dohodka, **nerezident** od dohodka z virom v Sloveniji (npr. prek poslovne enote).
- Država, občine in Banka Slovenije niso zavezanci; nepridobitne organizacije (društva, zavodi, stranke, sindikati) so oproščene, razen za pridobitno dejavnost.
| Postavka | Stanje 2026 |
|---|---|
| splošna stopnja | 19 %, za davčne osnove let **2024-2028 22 %** (začasno, za obnovo po poplavah 2023) |
| posebna stopnja | 0 % za določene investicijske sklade, pokojninske sklade in zavarovalnice za pokojninske načrte |
| davčni odtegljaj (dividende, obresti, licenčnine ...) | 15 %; med povezanimi družbami v EU pod pogoji ne |
| obračun in plačilo | obračun do 31. 3. za preteklo leto, med letom mesečne ali trimesečne akontacije |

### Davčna osnova
- **Računovodski dobiček ni davčna osnova.** Osnova se ugotovi v davčnem obračunu (davčni bilanci):
| Izkaz poslovnega izida | Davčni obračun |
|---|---|
| prihodki | − neobdavčeni (izvzeti) prihodki, npr. prejete dividende |
| − odhodki | + davčno nepriznani odhodki |
| = dobiček (zanima lastnike) | = davčna osnova pred olajšavami |
| | − pokrivanje prenesene izgube, − olajšave |
| | = davčna osnova (zanima davčni organ) |
- Odhodki so priznani, če so **pogoj ali posledica opravljanja dejavnosti** in nimajo značaja privatnosti.
- Delno ali v celoti **nepriznani odhodki** (izbor): kazni in globe, 50 % stroškov reprezentance in nadzornega sveta, podkupnine, amortizacija nad predpisanimi stopnjami, obresti od posojil povezanih oseb nad **priznano obrestno mero** (razen če zavezanec dokaže tržnost posla), del oblikovanih rezervacij. Pravilo **tanke kapitalizacije** (nepriznane obresti od posojil lastnika nad štirikratnikom njegovega kapitala) je bilo z novelo ZDDPO-2U odpravljeno za obdobja od 1. 1. 2025.
- **Transferne cene**: posli s povezanimi osebami se pri ugotavljanju osnove upoštevajo po tržnih (primerljivih) cenah.
- Prejete dividende so pod pogoji izvzete, v osnovo pa se šteje 5 % teh dividend kot nepriznani odhodek.
- **Izguba** iz obdobij od 1. 1. 2025 se lahko pokriva v naslednjih **petih** davčnih obdobjih (prej časovno neomejeno; »stare« izgube do vključno leta 2029), v posameznem letu pa največ do **50 %** davčne osnove.

### Olajšave (2026)
| Olajšava | Višina |
|---|---|
| vlaganja v raziskave in razvoj | 100 % vloženega zneska |
| investicije v opremo in neopredmetena sredstva | 40 % |
| investicije v digitalni in zeleni prehod | 40 % |
| zaposlovanje (invalidi, mladi, praktično delo) in donacije | posebna pravila |
- Olajšave in pokrivanje izgub skupaj lahko zmanjšajo osnovo največ za **63 %**; s tem je zagotovljena najnižja EDS (pri stopnji 22 % je to 0,37 · 22 % = 8,14 %).
- Davčne spodbude: olajšave (odbitek od osnove), redkeje znižanje davka, **pospešena amortizacija** (davek se zamakne v prihodnost - podjetje pridobi časovno vrednost denarja).

> **Zgled (davčna osnova in EDS).** IPI: prihodki 900.000 EUR (od tega 20.000 EUR izvzetih dividend hčerinske družbe, 5 % pravilo zanemarimo), odhodki 700.000 EUR (od tega 5.000 EUR kazni in 8.000 EUR reprezentance). Investicije v opremo 150.000 EUR, R in R 50.000 EUR, stopnja 22 %.
> - Davčno priznani odhodki = 700.000 − 5.000 − 0,5 · 8.000 = 691.000 EUR; obdavčljivi prihodki = 880.000 EUR.
> - Osnova pred olajšavami = 880.000 − 691.000 = **189.000 EUR**.
> - Olajšave = 0,40 · 150.000 + 50.000 = 110.000 EUR; meja 0,63 · 189.000 = 119.070 EUR, zato se priznajo v celoti.
> - Osnova = 79.000 EUR, DDPO = **17.380 EUR**, EDS = 17.380 / 189.000 = **9,20 %**.

### Dvojna obdavčitev razdeljenih dobičkov
Dobiček je obdavčen z DDPO, izplačana dividenda pa še z dohodnino. Sistemi:
| Sistem | Kako deluje | Kje |
|---|---|---|
| klasični | ni lajšanja: dividenda gre polno v dohodninsko osnovo | npr. ZDA |
| znižanje osnove / dvojna stopnja | lajšanje na ravni podjetja (razdeljeni dobiček nižje obdavčen) | danes redko |
| imputacija (polna ali delna) | delničarju se dividenda obruti za (del) DDPO, dohodnina se nato zniža za isti znesek | npr. Združeno kraljestvo (delna) |
| eksplicitna cedularnost | dokončen davek po odbitku po posebni stopnji | Slovenija (25 %) |
| implicitna cedularnost | del dividende je izvzet iz osnove, ostanek po lestvici | nekatere države EU |

> **Zgled (primerjava sistemov).** Družba ima 400.000 EUR dobička, DDPO 22 % (88.000 EUR), izplača 312.000 EUR dividend. Delničarjeva MDS je 45 %.
> - Klasični: dohodnina 0,45 · 312.000 = 140.400; neto **171.600 EUR**.
> - Polna imputacija: obrutena dividenda 400.000, dohodnina 180.000 − 88.000 = 92.000; neto **220.000 EUR** (kot da DDPO ne bi bilo).
> - Delna imputacija (50 % DDPO): obrutena 356.000, dohodnina 160.200 − 44.000 = 116.200; neto **195.800 EUR**.
> - Eksplicitna cedularnost 25 %: dohodnina 78.000; neto **234.000 EUR**.
> - Implicitna cedularnost (50 % izvzeto): dohodnina 0,45 · 156.000 = 70.200; neto **241.800 EUR**.

### DDPO in finančne odločitve
- Nevtralnost (OECD) bi zahtevala enako obdavčitev vseh oblik dohodka od kapitala. Dve diskriminaciji: **dolg proti lastniškemu kapitalu** (obresti so odbitne) in **zadržani proti razdeljenim dobičkom** (spodbuja zadrževanje, zavira nova podjetja).

## Mednarodno obdavčenje

### Dvojna obdavčitev in sporazumi
- **Pravna dvojna obdavčitev**: dve državi obdavčita isti dohodek istega zavezanca za isto obdobje. Nastane, ker država rezidentstva obdavčuje svetovni dohodek, država vira pa dohodek, ki nastane pri njej (ali ker obe državi osebo štejeta za rezidenta).
- Država jo odpravlja z domačimi pravili in z **dvostranskimi sporazumi o izogibanju dvojnega obdavčevanja** (vzorec OECD). Sporazum določi, katera država je država rezidentstva, in razdeli pravico do obdavčitve:
| Pravica države vira | Primeri dohodka |
|---|---|
| neomejena | dohodek od nepremičnin, poslovne enote, dohodek iz zaposlitve, umetniki in športniki |
| omejena (najvišja stopnja odtegljaja) | dividende, obresti |
| nobena | praviloma licenčnine in kapitalski dobički od vrednostnih papirjev |
- **Metode odprave** v državi rezidentstva: **metoda odbitka (credit)** - tuj davek se odšteje od domačega, a največ do domačega davka na ta dohodek; **metoda oprostitve (exemption)** - tuji dohodek je doma oproščen (lahko s progresijo).
- Pri dohodnini rezident v napovedi prijavi tuji dohodek in uveljavlja odbitek tujega davka. Sporazumi omogočajo tudi **izmenjavo podatkov** (npr. tuje banke sporočajo obresti rezidentov).

> **Zgled (metoda odbitka).** Rezident prejme 4.000 EUR dividend iz države, ki odtegne 15 % (600 EUR). Domača stopnja je 25 %, domači davek bi bil 1.000 EUR. Doma plača še 1.000 − 600 = **400 EUR**. Če bi tuja država odtegnila 30 % (1.200 EUR), bi se priznalo le 1.000 EUR, doma ne bi plačal nič in presežka ne bi dobil vrnjenega.

### Davčna konkurenca in multinacionalke
- Multinacionalke premeščajo dobiček v države z nizkim davkom (transferne cene, licenčnine, notranja posojila). Zakonske stopnje DDPO po svetu so od 1990-ih močno padle.
- **Pobuda OECD/G20 (2021)** z dvema stebroma: **1. steber** - del pravice do obdavčitve dobička velikih (zlasti digitalnih) skupin se prenese v države trga; **2. steber** - **globalni minimalni davek 15 %** za skupine z letnimi prihodki vsaj **750 milijonov EUR**.
- EU je 2. steber uvedla z direktivo, Slovenija z **Zakonom o minimalnem davku** (velja od 2024): če je efektivna obdavčitev skupine v neki državi pod 15 %, se plača **dodatni davek** do 15 %.

## Davki na premoženje

### Vrste davkov na premoženje
1. **Redni letni davek na premoženje** - osnova je lahko celotno premoženje, **neto premoženje** (premoženje − dolgovi) ali samo nepremičnine. Davek na neto premoženje ima v Evropi le še malo držav (npr. Norveška, Španija, Švica); večina obdavči le nepremičnine.
2. **Davki na prenos brez plačila** - davek na zapuščino (obdavči celotno zapuščino pred delitvijo), davek na dediščine in darila (obdavči vsakega dediča posebej, glede na sorodstvo).
3. **Davki na transakcije** - npr. davek na promet nepremičnin, davki na finančne transakcije.

### Učinkovitost, pravičnost, stroški
- Redni davek na premoženje spodbuja učinkovitejšo rabo premoženja (prazna stanovanja, neizkoriščena zemljišča) in malo vpliva na varčevanje; nepremičnin ni mogoče skriti, zato so dobra osnova za občine.
- **Horizontalna izenačenost**: večje premoženje pomeni večjo sposobnost. Toda dva lastnika enakih hiš nista v enakem položaju, če je eden hišo kupil s prihranki, drugi pa s posojilom - pravično bi bilo obdavčiti neto premoženje.
- **Administrativni problem**: vrednotenje premoženja je drago in sporno, poenostavitve (npr. obdavčitev po površini) pa zmanjšajo pravičnost.

### Davki na premoženje v Sloveniji
| Davek | Osnova in stopnja | Komu pripada |
|---|---|---|
| nadomestilo za uporabo stavbnega zemljišča (NUSZ) | točkovni sistem: površina, lega, komunalna opremljenost, namembnost; merila določi občina z odlokom | občini |
| davek od premoženja | stavbe in stanovanja nad oproščeno površino, počitniški objekti; administrativno določena vrednost, nizke stopnje | občini |
| davek na promet nepremičnin | **2 %** od prodajne (tržne) vrednosti pri prometu, ki ni obdavčen z DDV; plača praviloma prodajalec | občini |
| davek na dediščine in darila | vrednost prejetega premoženja po odbitku dolgov; progresivne stopnje po dednih redih | občini |
| davek na vodna plovila | plovila daljša od 5 m; davek pada s starostjo plovila (do najmanj 50 % davka za novo plovilo) | občini in državi |
- NUSZ je problematičen, ker ni vezan na vrednost nepremičnine; nov enoten davek na nepremičnine po tržni vrednosti se pripravlja že dolgo (preveri veljavne).
- Pri prodaji nepremičnine se srečajo trije davki: **DDV** (prva prodaja nove stavbe) ali **davek na promet nepremičnin** (rabljena), pri prodajalcu fizični osebi pa še **dohodnina od dobička iz kapitala** (razen po 15 letih ali pri prodaji stanovanja, v katerem je prodajalec bival vsaj zadnja tri leta).

### Davek na dediščine in darila (ZDDD)
- Predmet: nepremičnine, premičnine (tudi denar in vrednostni papirji) in premoženjske pravice, prejete z dedovanjem ali darilom, ki niso obdavčene z dohodnino ali DDPO. Premičnine do 5.000 EUR skupne vrednosti niso obdavčene, pri višji vrednosti se osnova za premičnine zmanjša za 5.000 EUR.
- Zavezanec je prejemnik (fizična oseba ali pravna oseba zasebnega prava, npr. društvo, ustanova).
| Dedni red | Kdo | Stopnje |
|---|---|---|
| 1. | zakonec, otroci (in posvojenci) | oproščen |
| 2. | starši, bratje, sestre in njihovi potomci | 5 % do 14 % |
| 3. | stari starši | 8 % do 17 % |
| ostali | drugi | 12 % do 39 % |
- Druge oprostitve: kmetijsko zemljišče, ki ga prejme kmet, kulturni spomeniki, premoženje, ki ga dedič odstopi državi ali občini.
- Stopnje znotraj reda rastejo z vrednostjo dediščine (stopničasto po razredih).

> **Zgled (davek na promet in dobiček iz kapitala).** Fizična oseba proda stanovanje, ki ga je pred osmimi leti kupila za 150.000 EUR in ga oddajala, za 210.000 EUR. Davek na promet nepremičnin = 0,02 · 210.000 = **4.200 EUR**. Dobiček iz kapitala (stroške zanemarimo) = 60.000 EUR, stopnja po 5 letih imetništva 20 %, dohodnina = **12.000 EUR**.

## Prerazdelitev dohodka, neenakost in revščina

### Od primarnega do končnega dohodka gospodinjstva
| Korak | Postavka |
|---|---|
| | **primarni (tržni) dohodek** - plače, dohodek iz dejavnosti, kapital |
| + | nadomestila dohodka (pokojnine, bolniška, porodniška - na podlagi prispevkov) |
| + | socialni transferji (otroški dodatek, socialna pomoč - brez prispevkov) |
| + | zasebni transferji (npr. nakazila sorodnikov iz tujine) |
| − | neposredni davki (dohodnina) in socialni prispevki |
| = | **razpoložljivi dohodek** |
| − | posredni davki |
| + | vrednost javnih storitev (šolstvo, zdravstvo) |
| = | **končni dohodek** |
- Enota primerjave je **gospodinjstvo**, ne posameznik. Dohodke primerjamo z **ekvivalentnim dohodkom** = dohodek / število ekvivalentnih odraslih.
- **Spremenjena OECD lestvica** (uporablja Eurostat): prvi odrasli 1, vsak nadaljnji član 14 let ali več 0,5, otrok mlajši od 14 let 0,3. Prvotna OECD lestvica: 1 / 0,7 / 0,5.

> **Zgled (ekvivalentni dohodek).** Gospodinjstvo A: 2 odrasla in 3 otroci (mlajši od 14 let), 36.000 EUR. Ekvivalentni člani = 1 + 0,5 + 3 · 0,3 = 2,4; ekvivalentni dohodek = **15.000 EUR**. Gospodinjstvo B: en odrasel s 16.000 EUR ima ekvivalentni dohodek 16.000 EUR in je relativno na boljšem, čeprav ima manj denarja.

### Mere neenakosti
- **Lorenzova krivulja**: kumulativni delež gospodinjstev (od najrevnejših) proti kumulativnemu deležu dohodka. Diagonala pomeni popolno enakost.
- **Ginijev koeficient** = A / (A + B), kjer je A ploščina med diagonalo in krivuljo; 0 popolna enakost, 1 popolna neenakost (pogosto izražen v odstotkih). Slovenija ima enega najnižjih v EU (okoli 23-25).
- Če se Lorenzovi krivulji **sekata**, ju z Ginijem ne moremo nedvoumno razvrstiti - uporabimo drugo mero.
- **Atkinsonov indeks** meri izgubo blaginje zaradi neenakosti, odvisno od parametra ε (nenaklonjenost neenakosti): I = 1 − y_e / μ.
- **Robin Hoodov (Hooverjev) indeks**: delež celotnega dohodka, ki bi ga morali prerazdeliti za popolno enakost.
- **Razmerje kvintilnih razredov S80/S20**: dohodek najbogatejše petine / dohodek najrevnejše petine.
- **Piketty**: če je r > g (donos kapitala večji od rasti gospodarstva), se premoženje koncentrira.

### Revščina
- **Absolutna revščina**: dohodek pod fiksnim zneskom za preživetje (mednarodna meja Svetovne banke v USD na dan po pariteti kupne moči).
- **Relativna revščina**: **stopnja tveganja revščine** je delež oseb z ekvivalentnim razpoložljivim dohodkom pod **pragom = 60 % mediane** ekvivalentnega razpoložljivega dohodka. Ker je vezana na mediano, jo zmanjša le manjša neenakost v spodnjem delu porazdelitve, ne pa splošna rast.
- **Materialna prikrajšanost** meri, ali si gospodinjstvo lahko privošči določene dobrine (dopolnilo dohodkovnim meram).

> **Zgled (prag tveganja revščine in S80/S20).** Mediana ekvivalentnega razpoložljivega dohodka je 18.500 EUR, prag = 0,6 · 18.500 = **11.100 EUR**. Če ima najbogatejša petina 46 % in najrevnejša 9,2 % dohodka, je S80/S20 = 46 / 9,2 = **5,0**.

## Javnofinančni računi, primanjkljaj in dolg

### Trije računi (ekonomska klasifikacija)
| Račun | Vsebina |
|---|---|
| A. bilanca prihodkov in odhodkov | davčni, nedavčni, kapitalski prihodki, donacije, sredstva EU; tekoči odhodki, transferji, investicije; saldo = presežek ali primanjkljaj |
| B. račun finančnih terjatev in naložb | dana posojila, kapitalske naložbe, plačila jamstev; vračila posojil in kupnine od prodaje deležev |
| C. račun financiranja | zadolževanje in odplačila glavnic dolga, sprememba stanja sredstev na računih |
- **Obresti** od dolga so odhodek v bilanci A, **odplačilo glavnice** pa v računu C. Nepovratna pomoč je v A, posojilo v B.
- **Sektor država** zajema enote, ki so pretežno netržni proizvajalci (s prodajo pokrijejo manj kot 50 % stroškov) in se financirajo z obveznimi dajatvami ali prerazdeljujejo dohodek.

### Vrste primanjkljaja
- **Konvencionalni** = prihodki − odhodki (bilanca A).
- **Primarni** = konvencionalni brez obresti od javnega dolga; pokaže, ali tekoča politika sama zase ustvarja primanjkljaj.
- **Strukturni (trendni, ciklično prilagojeni)** = saldo, ki bi bil, če bi bilo gospodarstvo na dolgoročnem trendu. V konjunkturi je dejanski saldo boljši od strukturnega, v recesiji slabši (avtomatski stabilizatorji).
- **Operativni** = konvencionalni brez inflacijskega dela obresti.
- Primanjkljaj se financira z zadolževanjem doma (banke, skladi, podjetja) ali v tujini.

> **Zgled (vrste salda).** Prihodki 21,4 mrd EUR, odhodki 22,6 mrd EUR, od tega 0,7 mrd EUR obresti, BDP 68 mrd EUR. Konvencionalni saldo = **−1,2 mrd EUR** (−1,76 % BDP), primarni saldo = −1,2 + 0,7 = **−0,5 mrd EUR**.

### Wagnerjev zakon in posledice primanjkljaja
- **Wagnerjev zakon (1883)**: z rastjo dohodka raste delež javnih izdatkov v BDP. Pozitivna razlaga: povpraševanje po javnih dobrinah raste z dohodkom; negativna: interesne skupine lažje dosežejo višje izdatke kot nižje.
- **Neoklasični pogled**: nižji davki in primanjkljaj povečajo potrošnjo, zasebno varčevanje zraste manj, kot pade javno, zato je skupnega varčevanja in kapitala manj - nižja dolgoročna rast.
- **Keynesianski pogled**: primanjkljaj poveča agregatno povpraševanje, potrošnjo, investicije in rast (zlasti ob neizkoriščenih zmogljivostih).
- **Ricardova ekvivalenca (Barro)**: racionalni posamezniki vedo, da bo dolg treba vrniti z višjimi davki, zato zasebno varčevanje zraste za toliko, kolikor pade javno - primanjkljaj nima realnih učinkov.
- **Fiskalna pravila EU**: referenčni vrednosti 3 % BDP za primanjkljaj in 60 % BDP za dolg; pravila so bila z reformo 2024 spremenjena (poudarek na neto izdatkih in srednjeročnih načrtih) - preveri veljavne.
`;

module.exports = { NOTES };
