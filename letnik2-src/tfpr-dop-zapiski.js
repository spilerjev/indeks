module.exports = { NOTES: `
## Računovodski izkazi, zakonski okvir in DDV

### Finančno in poslovodno računovodstvo
- **Računovodstvo** je informacijska funkcija, ki vrednostno spremlja poslovanje in pripravlja poročila. Sestavljajo ga knjigovodstvo (preteklost), računovodsko predračunavanje (prihodnost), nadziranje in analiziranje.
- **Finančno računovodstvo** poroča zunanjim uporabnikom o poslovanju podjetja kot celote; pravila (zakon, standardi) in pogostost poročanja so predpisani.
- **Stroškovno računovodstvo** spremlja stroške, učinke in izid posameznih delov podjetja za notranje potrebe.
- **Poslovodno računovodstvo** pripravlja informacije za odločanje poslovodstva; ni predpisano, usmerjeno je v prihodnost in v posamezne segmente.

| | Finančno računovodstvo | Poslovodno računovodstvo |
|---|---|---|
| uporabniki | zunanji (lastniki, upniki, država, kupci) | notranji (poslovodstvo) |
| časovna usmerjenost | preteklost | prihodnost |
| pravila | predpisana (ZGD, SRS, MSRP) | niso predpisana |
| pogostost poročanja | predpisana (praviloma letno) | po potrebi |
| predmet | podjetje kot celota | segmenti, proizvodi, odločitve |

- **Zunanji uporabniki** z izkazi ocenjujejo donosnost, finančni položaj, plačilno sposobnost in uspešnost poslovodstva. Na tej podlagi odločajo o nakupu ali prodaji naložbe, posojilu, obrestni meri, zavarovanjih in poslovnih pogojih.

### Štirje temeljni izkazi
- **Bilanca stanja (BS)** - stanje sredstev in obveznosti do virov sredstev na določen dan. Velja **sredstva = kapital + dolgovi**; noben poslovni dogodek ne spremeni le ene postavke.
- **Izkaz poslovnega izida (IPI)** - prihodki, odhodki in poslovni izid obdobja (gospodarska uspešnost).
- **Izkaz denarnih tokov (IDT)** - prejemki in izdatki po dejavnostih (finančna uspešnost).
- **Izkaz gibanja kapitala (IGK)** - spremembe vseh sestavin kapitala, tudi razporeditev izida.
- Izkazi so povezani: čisti dobiček iz IPI se pojavi v kapitalu v BS, končno stanje denarja iz IDT je postavka v BS.

### Bilanca stanja (skrajšana shema)
- **Aktiva:** A. dolgoročna sredstva (neopredmetena sredstva in dolgoročne AČR, opredmetena osnovna sredstva, naložbene nepremičnine, dolgoročne finančne naložbe, dolgoročne poslovne terjatve, odložene terjatve za davek); B. kratkoročna sredstva (sredstva za prodajo, zaloge, kratkoročne finančne naložbe, kratkoročne poslovne terjatve, denarna sredstva); C. kratkoročne AČR. Razvrstitev po naraščajoči likvidnosti.
- **Pasiva:** A. kapital (osnovni kapital, kapitalske rezerve, rezerve iz dobička, revalorizacijske rezerve, rezerve zaradi vrednotenja po pošteni vrednosti, preneseni čisti poslovni izid, čisti poslovni izid leta); B. rezervacije in dolgoročne PČR; C. dolgoročne obveznosti; Č. kratkoročne obveznosti; D. kratkoročne PČR.

### Izkaz poslovnega izida - dve različici
| I. različica (stroški po naravnih vrstah) | II. različica (stroški po funkcijah) |
|---|---|
| čisti prihodki od prodaje | čisti prihodki od prodaje |
| ± sprememba vrednosti zalog proizvodov in nedokončane proizvodnje | − proizvajalni stroški prodanih proizvodov |
| + usredstveni lastni proizvodi in storitve, drugi poslovni prihodki | = kosmati poslovni izid od prodaje |
| − stroški blaga, materiala in storitev, stroški dela, odpisi vrednosti, drugi poslovni odhodki | − stroški prodajanja in splošnih dejavnosti, + drugi poslovni prihodki |
| = poslovni izid iz poslovanja (EBIT) | = poslovni izid iz poslovanja (EBIT) |

- Nato pri obeh: + finančni prihodki − finančni odhodki = izid iz rednega delovanja; + drugi prihodki − drugi odhodki = celotni poslovni izid; − davek iz dobička ± odloženi davki = **čisti poslovni izid**.
- Obe različici dasta **enak** poslovni izid; razlikuje se le prikaz. I. različica nedokončano proizvodnjo in proizvode v zalogi upošteva s spremembo vrednosti zalog, II. pa med odhodke vzame le stroške prodanih proizvodov.
- **EBITDA** je poslovni izid iz poslovanja, povečan za amortizacijo.

### Ključne kategorije in kontni okvir
- **Prihodki** - povečanje gospodarskih koristi (praviloma ob izstavitvi računa); **prejemki** - povečanje denarja.
- **Stroški** - vrednostno izraženi potroški prvin (material, delo, storitve, amortizacija); **odhodki** - stroški, ki bremenijo izid (npr. stroški prodanih proizvodov); **izdatki** - zmanjšanje denarja.
- **Aktivni konti** (sredstva, stroški, odhodki) se povečujejo v breme (debet), **pasivni** (obveznosti, kapital, prihodki) v dobro (kredit). Popravek vrednosti je pasivni konto na aktivni strani.
- Kontni razredi: 0 dolgoročna sredstva, 1 kratkoročna sredstva razen zalog, 2 kratkoročne obveznosti in PČR, 3 zaloge materiala, 4 stroški, 6 zaloge proizvodov in blaga, 7 odhodki in prihodki, 8 poslovni izid, 9 kapital, dolgoročne obveznosti in rezervacije. Pri knjiženju vedno navedi tudi kontno skupino, npr. »Obveznosti do dobaviteljev (22)«.

### Časovne razmejitve
- **AČR (aktivne)** - kratkoročno odloženi stroški (plačano vnaprej, npr. zavarovalna premija za naslednje leto) in nezaračunani prihodki (prihodek je že nastal, račun bo izstavljen pozneje).
- **PČR (pasivne)** - vnaprej vračunani stroški (strošek je že nastal, račun še ni prejet) in odloženi prihodki (denar prejet vnaprej za storitev v prihodnjem obdobju).
- Namen: stroški in prihodki se pripišejo obdobju, na katero se nanašajo, ne obdobju plačila.

### Zakonski okvir
- **Zakon o gospodarskih družbah (ZGD-1)** določa vodenje poslovnih knjig po sistemu dvostavnega knjigovodstva, sestavo letnega poročila in splošna pravila vrednotenja. Letno poročilo se sestavi **v treh mesecih** po koncu poslovnega leta, konsolidirano v štirih. Poslovno leto se lahko razlikuje od koledarskega.
- **Velikost družb** (ZGD-1): družba se razvrsti po dveh od treh meril (povprečno število zaposlenih, čisti prihodki od prodaje, vrednost aktive). Po veljavni ureditvi (merila, zvišana za približno četrtino z novelo iz leta 2024):

| velikost | zaposleni | čisti prihodki | aktiva |
|---|---|---|---|
| mikro | do 10 | do 900 000 EUR | do 450 000 EUR |
| majhna | do 50 | do 10 mio EUR | do 5 mio EUR |
| srednja | do 250 | do 50 mio EUR | do 25 mio EUR |
| velika | presega merila srednje | | |

- V drug razred se družba prerazvrsti, ko dve zaporedni leti preseže dve od treh meril. Za subjekte javnega interesa, borzo in družbe, ki morajo pripraviti konsolidirano letno poročilo, veljajo pravila za velike družbe.
- **Letno poročilo** velikih in srednjih družb sestavljajo bilanca stanja, IPI, IDT, IGK, priloga s pojasnili ter poslovno poročilo; izkazi s prilogo tvorijo **računovodsko poročilo**. Majhne družbe pripravijo vsaj BS, IPI in prilogo. Letna poročila velikih in srednjih kapitalskih družb se **revidirajo**; revizor izrazi mnenje brez pridržka, s pridržkom, odklonilno mnenje ali zavrne mnenje. Letna poročila se javno objavijo prek AJPES.
- **Splošna pravila vrednotenja:** predpostavka delujočega podjetja, stalnost metod, načelo previdnosti (pripoznajo se vse obveznosti in vsi negativni popravki vrednosti, dobički pa le uresničeni), začetno merjenje po izvirni vrednosti (nabavna vrednost ali stroški proizvajanja).
- **SRS in MSRP:** Slovenske računovodske standarde sprejema Slovenski inštitut za revizijo; v rabi so SRS 2024. Konsolidirana poročila, banke in zavarovalnice morajo uporabljati MSRP; druge družbe jih lahko po odločitvi skupščine, vendar vsaj pet let. SRS v zasnovi ne smejo nasprotovati MSRP.
- Trajnostno poročanje (direktiva CSRD, evropski standardi ESRS) postopno zamenjuje nekdanjo izjavo o nefinančnem poslovanju; obveznost se širi z velikih subjektov javnega interesa na vse velike družbe.

### DDV in mali davčni zavezanec
- **DDV** je potrošni davek. Zavezanec ob prodaji obračuna **izstopni (prodajni) DDV** - to je **obveznost do države**, ne prihodek. Ob nakupu na prejetem računu dobi **vstopni (nabavni) DDV** - to je **terjatev do države**, ne strošek in ne del nabavne vrednosti.
- V obračunskem obdobju se vstopni DDV odšteje od izstopnega: razliko podjetje plača ali jo dobi vrnjeno oziroma poračuna. Pri izvozu se DDV ne obračuna.
- **Mali davčni zavezanec** (podjetje, ki ne presega zakonskega praga obdavčljivega prometa; od leta 2025 znaša 60 000 EUR v koledarskem letu) DDV ne obračunava in vstopnega DDV ne odbija: ta **poveča nabavno vrednost** materiala, storitev ali osnovnih sredstev in zato stroške. Prihodki od prodaje so enaki kot pri zavezancu, terjatve do kupcev pa nižje, ker ne vključujejo DDV. V sistem DDV se lahko vključi tudi prostovoljno, kar je smiselno predvsem, kadar prodaja drugim zavezancem.

> **Zgled (DDV v tiskarni).** Zavezanec kupi papir za 4 000 EUR + 22 % DDV in proda tiskovine za 6 500 EUR + 22 % DDV.
> - Vstopni DDV: 880 EUR (terjatev do države (16)); izstopni DDV: 1 430 EUR (obveznost do države (26)).
> - Ob obračunu podjetje državi plača **550 EUR**. Prihodki od prodaje so 6 500 EUR, zaloga papirja 4 000 EUR.
> - Če bi bila tiskarna mali davčni zavezanec, bi bila zaloga papirja 4 880 EUR, prihodki pa prav tako 6 500 EUR (brez DDV).

## Opredmetena osnovna sredstva

### Pojem in pripoznanje
- **Sredstvo** je gospodarski dejavnik (prinaša koristi), podjetje ga obvladuje in njegovo vrednost je mogoče zanesljivo izmeriti.
- **Opredmeteno osnovno sredstvo (OOS)** podjetje uporablja pri ustvarjanju proizvodov ali storitev več kot eno obračunsko obdobje: zemljišča, zgradbe, proizvajalna in druga oprema, biološka osnovna sredstva.
- Ista zgradba je lahko OOS (lastna proizvodnja), **naložbena nepremičnina** (oddaja v najem) ali **proizvod** oziroma zaloga (gradbinec jo gradi za prodajo).

### Nabavna vrednost
- Nakupna cena, zmanjšana za popuste, + uvozne in nevračljive dajatve + stroški, ki jih je mogoče **neposredno pripisati usposobitvi** za nameravano uporabo (prevoz, namestitev, preizkus).
- Vračljivi vstopni DDV ne spada v nabavno vrednost (pri malem davčnem zavezancu spada). Stroški usposabljanja zaposlenih in splošni stroški niso del nabavne vrednosti.
- Do usposobitve se sredstvo vodi na kontu »OOS v pridobivanju«.

### Amortizacija
- **Amortizacija** je postopno prenašanje nabavne vrednosti med stroške v **dobi koristnosti** (ekonomska doba, praviloma krajša od fizične).
- **Amortizacijska osnova** = nabavna vrednost − ocenjena preostala vrednost.
- **Enakomerno časovno amortiziranje:** letna amortizacija = (NV − preostala vrednost) / doba koristnosti.
- Amortizirati se začne **prvi dan naslednjega meseca** po usposobitvi. **Zemljišča se ne amortizirajo.**
- Nabavna vrednost (konto 02 ali 04) in **popravek vrednosti** (03 ali 05) se vodita ločeno; v bilanci stanja je **neodpisana (knjigovodska) vrednost** = NV − popravek − oslabitve.
- Knjižba: v breme Stroški amortizacije (43), v dobro Popravek vrednosti (05).
- Višja amortizacijska stopnja pomeni višje stroške, nižji dobiček in nižjo neodpisano vrednost; na denarni tok sama po sebi ne vpliva. Davčno priznana amortizacija je omejena z najvišjimi stopnjami; presežek je davčno priznan v kasnejših obdobjih.

> **Zgled (dostavno vozilo pralnice).** Cena 38 000 EUR, popust 1 000 EUR, nadgradnja in dostava 3 000 EUR, preostala vrednost 4 000 EUR, doba 6 let, usposobljeno 20. 5.
> - NV = 38 000 − 1 000 + 3 000 = 40 000 EUR; letna amortizacija = 36 000 / 6 = 6 000 EUR.
> - Amortizacija se začne 1. 6., v prvem letu za 7 mesecev: 6 000 · 7 / 12 = **3 500 EUR**.

### Prodaja (odtujitev)
- Iz knjig se izločita nabavna vrednost in popravek; razlika med prodajno ceno (brez DDV) in neodpisano vrednostjo je **prevrednotovalni poslovni prihodek (76)**, če je cena višja, oziroma **prevrednotovalni poslovni odhodek (72)**, če je nižja.

### Prevrednotenje: model nabavne vrednosti
- **Okrepitev ni dovoljena.** OOS se **oslabi**, ko knjigovodska vrednost presega nadomestljivo vrednost; oslabitev je prevrednotovalni poslovni odhodek (72) in se vodi na kontu oslabitve (dopolnilni konto k NV).
- Po oslabitvi se amortizacija preračuna na preostalo dobo: nova letna amortizacija = nova knjigovodska vrednost / preostala doba.
- **Odprava oslabitve** je mogoča do vrednosti, ki bi jo sredstvo imelo brez oslabitve; je prevrednotovalni poslovni prihodek.

### Prevrednotenje: model revaloriziranja
- Po SRS 2024 ga je mogoče izbrati **le za zemljišča in zgradbe**, in sicer za celotno skupino. Poštena vrednost se ugotavlja s tržnim, nabavnovrednostnim ali na donosu zasnovanim načinom (praviloma pooblaščeni ocenjevalec).
- Ob revaloriziranju se popravek vrednosti izloči v breme NV; preostanek se dvigne ali zniža na pošteno vrednost, ki postane **nova revalorizirana vrednost**, od nje se amortizira v preostali dobi.
- **Okrepitev** gre neposredno v kapital (**revalorizacijske rezerve (94)**); le če odpravlja prejšnjo oslabitev istega sredstva, ki je bremenila izid, gre do tega zneska med prevrednotovalne prihodke.
- **Oslabitev** najprej zmanjša revalorizacijske rezerve istega sredstva, šele presežek je prevrednotovalni poslovni odhodek.
- Revalorizacijska rezerva se ob odtujitvi sredstva prenese v preneseni poslovni izid (ne v IPI).

> **Zgled (skladišče po modelu revaloriziranja).** NV 300 000 EUR, popravek 120 000 EUR, poštena vrednost 225 000 EUR, preostala doba 15 let.
> - Knjigovodska vrednost 180 000 EUR; okrepitev 45 000 EUR → revalorizacijske rezerve.
> - Nova letna amortizacija: 225 000 / 15 = **15 000 EUR** (prej 300 000 / 25 = 12 000 EUR). Kapital je višji, prihodnji dobiček nižji.

| | Model nabavne vrednosti | Model revaloriziranja |
|---|---|---|
| za katera OOS | vsa | le zemljišča in zgradbe |
| okrepitev | ni dovoljena (le odprava oslabitve) | v kapital (revalorizacijske rezerve) |
| oslabitev | prevrednotovalni poslovni odhodek | najprej rezerve, nato odhodek |

## Neopredmetena sredstva in zaloge

### Neopredmetena sredstva
- Nimajo fizične oblike in niso finančna. Poleg treh splošnih pogojev za sredstvo mora biti znesek **pomemben**; manjši zneski so stroški obdobja (posamična vrednost do 500 EUR se lahko obravnava skupinsko ali kot strošek).
- **Pravice do industrijske lastnine:** koncesija (dovoljenje države za izrabo naravnega bogastva ali javno službo), patent (pravica na izumu), licenca (pravica do uporabe tujega patenta, če je plačana vnaprej za daljše obdobje), blagovna znamka.
- **V podjetju ustvarjene** blagovne znamke, seznami kupcev in podobno se **ne pripoznajo** kot sredstvo; izjema je patent, ki ga podjetje razvije in registrira samo.
- **Stroški raziskovanja** (iskanje novega znanja) so vedno strošek obdobja. **Stroški razvijanja** (prenos znanja v načrt novega proizvoda) se lahko usredstvijo kot **dolgoročno odloženi stroški razvijanja**, če je mogoče dokazati izvedljivost dokončanja, namen in zmožnost uporabe ali prodaje, verjetne koristi (trg), razpoložljivost virov in zanesljivo merjenje stroškov. Usredstvijo se notranji stroški (delo, material, amortizacija), zunanje storitve pa ostanejo med odhodki. Ustanovitveni stroški se ne usredstvijo.
- **Dobro ime** nastane le pri prevzemu (razlika med ceno in pošteno vrednostjo čistih sredstev prevzetega); se **ne amortizira**, ampak le slabi.
- Po SRS se neopredmetena sredstva merijo **le po modelu nabavne vrednosti** (MSRP dopuščajo tudi prevrednotenje); amortizirajo in slabijo se kot OOS.

### Zaloge
- Zaloge materiala (in drobnega inventarja), nedokončane proizvodnje, proizvodov in trgovskega blaga. Drobni inventar z dobo nad letom dni se lahko šteje za material, če posamična nabavna cena ne presega 500 EUR.
- Material in blago se vrednotita po **nabavni vrednosti**, nedokončana proizvodnja in proizvodi po **stroških proizvajanja**.
- **Metode zmanjševanja zalog:**
  - **FIFO** (zaporednih cen): najprej se porabijo najstarejše enote; končna zaloga je po zadnjih cenah.
  - **Drseče tehtane povprečne cene:** po vsakem prejemu se izračuna nova povprečna cena = vrednost zaloge / količina; poraba po zadnji povprečni ceni.
- Pri **naraščajočih cenah** FIFO da nižje stroške porabe, **višji dobiček** in višjo končno zalogo kot povprečne cene.

> **Zgled (granulat).** Začetna zaloga 100 kg po 2,00 EUR, nabava 300 kg po 2,40 EUR, nato poraba 250 kg.
> - FIFO: 100 · 2,00 + 150 · 2,40 = **560 EUR**; končna zaloga 150 · 2,40 = 360 EUR.
> - Povprečna cena: (200 + 720) / 400 = 2,30 EUR; poraba 250 · 2,30 = **575 EUR**; končna zaloga 345 EUR.

### Vrednotenje proizvodov
- **Metoda proizvajalnih stroškov** (po SRS praviloma): v zalogo gredo spremenljivi in stalni proizvajalni stroški, stroški uprave in prodaje so takoj odhodki. SRS dopuščajo tudi vrednotenje le s spremenljivimi proizvajalnimi stroški.
- **Obračun proizvodnje:** proizvajalni stroški se prek prenosnega konta (49) prenesejo na nedokončano proizvodnjo (60), neproizvajalni med poslovne odhodke (71); dokončani proizvodi gredo na zalogo proizvodov (63), ob prodaji pa po FIFO ali povprečni ceni med odhodke.
- **Stroškovna cena proizvoda** = proizvajalni stroški dokončanih enot / število dokončanih enot.

### Prevrednotenje zalog
- Zaloge se vrednotijo po **nižji** od izvirne in **čiste iztržljive vrednosti (ČIV)**. ČIV = ocenjena prodajna cena − stroški dokončanja − stroški prodaje.
- Zaloge se **le slabijo, ne krepijo**. Oslabitev je prevrednotovalni poslovni odhodek (72); izvaja se po postavkah ali skupinah podobnih postavk. Zaloge, katerih prodaja je ustavljena, se odpišejo v celoti.

> **Zgled (ČIV).** 50 kosov po nabavni ceni 80 EUR; pričakovana prodajna cena 85 EUR, stroški prodaje 9 EUR → ČIV 76 EUR. Oslabitev: (80 − 76) · 50 = **200 EUR**.

## Terjatve, finančni instrumenti in obveznosti

### Poslovne terjatve
- Pravica zahtevati plačilo (ali pri danih predujmih dobavo). Prihodki od prodaje in terjatev do kupca nastanejo ob izstavitvi računa; plačilo spremeni le obliko sredstev.
- Kratkoročne in dolgoročne; dolgoročne terjatve, ki zapadejo v letu dni, se izkažejo kot kratkoročne. Dani predujmi se izkazujejo pri sredstvih, na katera se nanašajo (zaloge, OOS).
- **Terjatve v tuji valuti** se ob nastanku preračunajo po referenčnem tečaju ECB, na dan bilance po tedaj veljavnem tečaju. Razlika je **finančni prihodek (pozitivne tečajne razlike)** ali **finančni odhodek (negativne)**, zato EBIT ostane nespremenjen.

> **Zgled (izvoz v ZDA).** Račun 11 000 USD, tečaj ob prodaji 1 EUR = 1,10 USD → terjatev in prihodek 10 000 EUR. Na dan bilance 1 EUR = 1,25 USD → 8 800,00 EUR. Negativna tečajna razlika **1 200 EUR** je finančni odhodek.

- **Dvomljiva terjatev** verjetno ne bo poravnana v celoti; **sporna** je v sodnem postopku. Zavarovanja: menice, poroštva, garancije, zavarovanje pri zavarovalnici.
- **Oslabitev terjatev:** posamično ali pavšalno (odstotek na podlagi izkušenj); znesek terjatve vključuje DDV. Knjižba: v breme prevrednotovalni poslovni odhodki (72), v dobro popravek vrednosti terjatev (12). Okrepitev ni dovoljena.
- Če kupec v **naslednjem letu** plača več od oslabljene vrednosti, razlika postane **prevrednotovalni poslovni prihodek** (lanskega odhodka ni mogoče stornirati). Oslabitev ne pomeni, da se izterjava ustavi; dokončni odpis sledi listinam ali koncu sodnega postopka.

> **Zgled (oslabitev).** Terjatev 6 100 EUR (z DDV) je konec leta oslabljena za 40 %: odhodek in popravek **2 440 EUR**, terjatev v BS 3 660 EUR. Če kupec naslednje leto plača vse, nastane 2 440 EUR prevrednotovalnih poslovnih prihodkov.

### Finančni instrumenti in naložbe
- **Finančni instrument** je pogodba, pri kateri ena stranka dobi finančno sredstvo (naložbo), druga pa finančno obveznost ali kapitalski instrument (delnica, obveznica, posojilo).
- Naložbe prinašajo **finančne prihodke**: obresti, dividende, dobičke ob prodaji, pozitivne tečajne razlike.

| skupina finančnih naložb | merjenje | sprememba vrednosti |
|---|---|---|
| po pošteni vrednosti prek poslovnega izida (za trgovanje) | poštena vrednost | finančni prihodki ali odhodki v IPI |
| po pošteni vrednosti skozi drugi vseobsegajoči donos (DVD) | poštena vrednost | rezerve zaradi vrednotenja po pošteni vrednosti (95) v kapitalu |
| v posesti do zapadlosti (dolžniški papirji) | odplačna vrednost | obresti po efektivni obrestni meri |
| dana posojila | odplačna vrednost | obresti po efektivni obrestni meri |

- **Stroški pridobitve** se pri naložbah za trgovanje takoj izkažejo kot odhodek, pri ostalih skupinah povečajo nabavno vrednost.
- **Poštena vrednost** - cena, ki bi se prejela za prodajo v redni transakciji na dan merjenja. Hierarhija: 1. kotirana cena na delujočem trgu, 2. model z opazljivimi tržnimi podatki, 3. lastne ocene.
- Kapitalski instrumenti brez zanesljive poštene vrednosti ter naložbe v odvisne in pridružene družbe se merijo po **nabavni vrednosti**. Prejete dividende so finančni prihodek in ne povečajo vrednosti naložbe.
- Ob prodaji kapitalskega instrumenta, merjenega skozi DVD, se nabrane rezerve prenesejo v **preneseni poslovni izid**, ne v IPI.
- **Odplačna vrednost** - sedanja vrednost prihodnjih denarnih tokov, diskontiranih z **efektivno obrestno mero** (interna stopnja donosa, ki upošteva tudi provizije in stroške). Finančni prihodek = knjigovodska vrednost · efektivna mera; denarni tok = nominalna vrednost · kuponska (nominalna) mera; razlika postopno spremeni knjigovodsko vrednost proti nominalni.
- Oslabitev posojil in naložb do zapadlosti je **prevrednotovalni finančni odhodek** in ne vpliva na EBIT.
- **Izvedeni finančni instrumenti:** terminski posli, standardizirane terminske pogodbe, zamenjave, opcije; uporabljajo se za varovanje pred tveganji, trgovanje ali špekulacijo.
- Pri naložbi v kapital drugega podjetja je obravnava odvisna od vpliva: obvladovanje (večinski delež, konsolidacija), pomemben vpliv (pridruženo podjetje, običajno od 20 %), brez pomembnega vpliva (poštena vrednost).

### Obveznosti in rezervacije
- **Obveznost** se pripozna, ko je verjeten odtok gospodarskih koristi in je znesek mogoče zanesljivo izmeriti.
- **Finančne obveznosti:** prejeta posojila, izdane obveznice, obveznosti za finančni najem, obveznosti za izplačilo dobička. **Poslovne obveznosti:** do dobaviteljev, zaposlenih, države.
- Dolg se povečuje za pripisane obresti in zmanjšuje za odplačila; dolgovi v tuji valuti se na dan bilance preračunajo (tečajne razlike). Pri posojilu s stroški odobritve dolžnik prejme manj od glavnice, zato je efektivna obrestna mera višja od nominalne.
- **Rezervacije** so obveznosti z negotovim časom ali zneskom, ki so verjetne (več kot 50 %), npr. garancije, tožbe, odpravnine. Oblikujejo se v breme stroškov (44) in zmanjšajo izid, ne pa denarja.
- **Pogojna obveznost** je le možna (manj kot 50 %) ali je ni mogoče zanesljivo izmeriti: ne pripozna se v BS, ampak se razkrije v prilogi.
- **Rezerve** so sestavina kapitala, **rezervacije** pa obveznost - ne zamenjuj ju.

## Kapital in razporeditev dobička

### Sestavine kapitala
- **Kapital** = sredstva − dolgovi (čisto premoženje). Je trajen vir, ki ga podjetje dokler posluje ne vrača; imetnikom daje upravljavske pravice (skupščina).
- **Osnovni kapital** (90) - vpisan v sodni register; najnižji znesek je za d.o.o. 7 500 EUR, za d.d. 25 000 EUR. Pri d.d. je razdeljen na delnice (nominalne ali kosovne), pri d.o.o. na poslovne deleže. Ob ustanovitvi se lahko vplača v denarju ali s stvarnimi vložki. Povečanje (dokapitalizacija) je redno (nova vplačila), pogojno (zamenjava zamenljivih obveznic) ali iz sredstev družbe (preoblikovanje rezerv).
- **Kapitalske rezerve** (91) - ne nastanejo iz dobička: vplačani presežek nad nominalno vrednostjo delnic, presežki pri zamenljivih obveznicah, učinki umika lastnih delnic.
- **Rezerve iz dobička** (92): zakonske rezerve, rezerve za lastne delnice, lastne delnice (odbitna postavka), statutarne rezerve, druge rezerve iz dobička.
- **Revalorizacijske rezerve** (94) in **rezerve zaradi vrednotenja po pošteni vrednosti** (95; lahko negativne); **preneseni čisti poslovni izid** in **čisti poslovni izid leta** (93; izguba je negativna postavka).
- **Zakonske in kapitalske rezerve** (vezane rezerve) se smejo uporabiti le za pokrivanje izgube in povečanje osnovnega kapitala, ne za dividende.
- **Knjigovodska vrednost delnice** = celotni kapital / število delnic; tržna vrednost nastane na borzi. Prodaja delnic med vlagatelji na sekundarnem trgu kapitala družbe ne spremeni.

### Lastne delnice
- Družba odkupi svoje delnice (le na sekundarnem trgu, za zakonsko dovoljene namene). Lastne delnice nimajo glasovalnih pravic in **ne prejemajo dividend**; v kapitalu se izkažejo z negativnim predznakom.
- Hkrati je treba oblikovati **rezerve za lastne delnice** v enakem znesku (iz drugih rezerv iz dobička, prenesenega ali tekočega dobička) - to je prerazporeditev znotraj kapitala.
- Nakup lastnih delnic zmanjša kapital in denar (izdatek pri financiranju). Ob umiku se zmanjša osnovni kapital za nominalno vrednost in se sprostijo rezerve.

### Obvezna uporaba čistega dobička (ZGD-1)
Uprava pri sestavi letnega poročila čisti dobiček uporabi po vrstnem redu:
- 1. **pokritje prenesene izgube**,
- 1.a oblikovanje kapitalskih rezerv na podlagi prisilne poravnave (redko),
- 2. **zakonske rezerve**: 5 % dobička, zmanjšanega za pokrito izgubo, dokler zakonske in (določene) kapitalske rezerve skupaj ne dosežejo 10 % osnovnega kapitala (ali višjega odstotka po statutu) - nikoli več, kot manjka do tega praga,
- 3. **rezerve za lastne delnice** v višini odkupljenih lastnih delnic,
- 4. **statutarne rezerve**, kot določa statut.
- Nato smeta uprava in nadzorni svet v **druge rezerve iz dobička** razporediti **največ polovico** preostanka (statut lahko določi drugače).
- **Bilančni dobiček** = preostanek čistega dobička + preneseni dobiček (− prenesena izguba) + sprostitev drugih rezerv − dolgoročno odloženi stroški razvijanja. O njem odloča **skupščina**: dividende, nagrade upravi in zaposlenim (če to dopušča statut), druge rezerve ali prenos v naslednje leto. Bilančni dobiček ni neposredno izkazan v nobenem izkazu.
- Zato je čisti dobiček v IPI praviloma **večji** od postavke »čisti poslovni izid leta« v bilanci stanja.

> **Zgled (d.d., osnovni kapital 300 000 EUR).** Čisti dobiček 50 000 EUR, prenesena izguba 10 000 EUR, zakonske in kapitalske rezerve skupaj 26 000 EUR, statut zahteva 10 % preostanka za statutarne rezerve, uprava in nadzorni svet oblikujeta druge rezerve v največji dovoljeni višini.
> - Po pokritju izgube ostane 40 000 EUR; zakonske rezerve 5 % = 2 000 EUR (do praga 30 000 EUR manjka 4 000 EUR, zato celih 5 %).
> - Preostanek 38 000 EUR; statutarne rezerve 3 800 EUR; preostanek 34 200 EUR; druge rezerve 50 % = 17 100 EUR.
> - **Bilančni dobiček = 17 100 EUR** (prenesenega dobička ni).

### Dividende
- Dividenda na delnico se izplača le za delnice v obtoku: znesek = (izdane delnice − lastne delnice) · dividenda na delnico.
- Izplačilo dividend vidimo v **IGK** (transakcije z lastniki) in v **IDT** (izdatek pri financiranju); v IPI ga ni.

## Izkaz gibanja kapitala, izkaz denarnih tokov in kazalniki

### Izkaz gibanja kapitala
- Morajo ga sestaviti družbe, zavezane k reviziji. Je razpredelnica: **stolpci** so sestavine kapitala, **vrstice** dogodki.
- **Začetno stanje**, nato tri skupine sprememb:
  - **Transakcije z lastniki:** vplačila kapitala, nakup in umik lastnih delnic, izplačilo dividend in nagrad.
  - **Celotni vseobsegajoči donos:** čisti poslovni izid + drugi vseobsegajoči donos (sprememba revalorizacijskih rezerv, sprememba rezerv zaradi vrednotenja finančnih naložb po pošteni vrednosti).
  - **Spremembe v kapitalu** (prerazporeditve znotraj kapitala, skupaj 0): razporeditev dobička v rezerve, pokrivanje izgube, oblikovanje in sprostitev rezerv za lastne delnice, prenos dobička v preneseni izid.
- **Končno stanje**; vsota stolpcev in vsota vrstic se morata ujemati.
- **Celotni vseobsegajoči donos** je sprememba kapitala v obdobju, ki ni posledica poslov z lastniki.

### Izkaz denarnih tokov
- **Denarna sredstva** obsegajo gotovino, knjižni denar in **denarne ustreznike** (hitro unovčljive naložbe z zanemarljivim tveganjem, npr. vezave do treh mesecev).
- Tri dejavnosti:
  - **Poslovanje:** prejemki od kupcev, izdatki za material, storitve, plače in dajatve.
  - **Investiranje (naložbenje):** nakupi in prodaje dolgoročnih sredstev in kratkoročnih finančnih naložb, **prejete obresti in dividende**.
  - **Financiranje:** vplačila kapitala, najeta in vrnjena posojila, **plačane obresti** od finančnih obveznosti, **izplačane dividende**, nakup lastnih delnic.
- **Neposredna metoda** (SRS jo priporočajo) jemlje prejemke in izdatke iz knjig; **posredna** (v praksi prevladuje) izhaja iz IPI in sprememb postavk v BS.

### Posredna metoda
- **Pritoki** sredstev: prihodki (oziroma čisti dobiček in amortizacija), povečanje obveznosti (novo financiranje), zmanjšanje nedenarnih sredstev (dezinvestiranje).
- **Odtoki:** odhodki brez amortizacije, zmanjšanje obveznosti (definanciranje), povečanje nedenarnih sredstev (investiranje).

| sprememba postavke | vpliv na denarni tok pri poslovanju |
|---|---|
| povečanje zalog, terjatev, AČR | odtok (−) |
| zmanjšanje zalog, terjatev, AČR | pritok (+) |
| povečanje poslovnih obveznosti, PČR, rezervacij | pritok (+) |
| zmanjšanje poslovnih obveznosti, PČR, rezervacij | odtok (−) |

- **Skrajšana različica:** čisti dobiček + amortizacija (in drugi nedenarni odhodki) − finančni prihodki (prestavijo se k investiranju) + finančni odhodki (k financiranju) ± spremembe obratnih sredstev, časovnih razmejitev in rezervacij.
- Pri uspešnem podjetju denar ustvarja poslovanje, z njim se financirajo naložbe in odplačujejo dolgovi. Velik pozitiven tok pri financiranju in negativen pri poslovanju je opozorilni znak.

> **Zgled (posredna metoda).** Čisti dobiček 30 000 EUR, amortizacija 12 000 EUR, terjatve do kupcev so se povečale za 8 000 EUR, zaloge zmanjšale za 3 000 EUR, obveznosti do dobaviteljev povečale za 5 000 EUR.
> - Denarni tok pri poslovanju = 30 000 + 12 000 − 8 000 + 3 000 + 5 000 = **42 000 EUR**.

### Kazalniki
- **Likvidnost** (kratkoročna plačilna sposobnost):
  - kratkoročni koeficient = kratkoročna sredstva / kratkoročne obveznosti,
  - hitri (pospešeni) koeficient = (kratkoročna sredstva − zaloge) / kratkoročne obveznosti,
  - denarni (takojšnji) koeficient = denarna sredstva / kratkoročne obveznosti.
- **Dobičkonosnost** (DuPont): **ROE** = čisti dobiček / povprečni kapital = dobičkonosnost prihodkov · obračanje sredstev · finančni vzvod, kjer je
  - dobičkonosnost prihodkov = čisti dobiček / prihodki,
  - obračanje sredstev = prihodki / povprečna sredstva,
  - finančni vzvod = povprečna sredstva / povprečni kapital.
- **ROA** = čisti dobiček / povprečna sredstva = dobičkonosnost prihodkov · obračanje sredstev. Velja ROE = ROA · finančni vzvod.
- Kazalniki temeljijo na računovodskih vrednostih in izbranih metodah vrednotenja; ROE in ROA upoštevata le čisti dobiček, ne celotnega vseobsegajočega donosa.

> **Zgled.** Čisti dobiček 20 000 EUR, kapital na začetku 230 000 EUR in na koncu 270 000 EUR → povprečni kapital 250 000 EUR, **ROE = 8 %**.

## Poslovodno računovodstvo in relevantni stroški

### Namen in predpostavke
- Poslovodno računovodstvo pripravlja informacije za **odločanje, načrtovanje in kontrolo** v podjetju. Informacija je koristna, če je pravočasna, dovolj natančna in se nanaša na prihodnost.
- **Strateške odločitve** so dolgoročne, redke in vplivajo na zmogljivosti (nova tovarna, vstop na trg). **Operativne (kratkoročne)** odločitve so pogoste, izhajajo iz danih zmogljivosti (cena posebnega naročila, sestava proizvodnje).
- Klasične predpostavke: odločevalec je racionalen in podjetje maksimira dobiček. V resnici je racionalnost **omejena** (nepopolne informacije, omejen čas), zato se odločevalci pogosto zadovoljijo z »dovolj dobro« rešitvijo. Ker lastniki (principali) in managerji (agenti) nimajo vedno enakih interesov, nastajajo **agentski problemi**, ki jih blažijo nadzor in nagrajevanje.

### Relevantni stroški in koristi
- Pri odločanju primerjamo **dodatne (diferenčne) koristi in dodatne stroške**: dodatni dobiček = dodatne koristi − dodatni stroški. Izberemo možnost z največjim dodatnim dobičkom.
- **Relevantni** so le stroški in koristi, ki so **prihodnji** in se **razlikujejo** med možnostmi.
- **Nepovratni (zgodovinski) stroški** že nastali so in jih nobena odločitev ne spremeni - niso relevantni (npr. nakupna cena zaloge, ki jo že imamo).
- **Oportunitetni strošek** je izgubljena korist najboljše opuščene možnosti (npr. prodajna vrednost zaloge, ki jo porabimo za naročilo, ali prispevek za kritje izpodrinjenega izdelka). Ni v knjigah, a je relevanten.
- Stalni stroški, ki se ne spremenijo (najemnina, plača vodje), niso relevantni; stalni stroški, ki se jim z odločitvijo izognemo, pa so.
- Primerjava je lahko **absolutna** (celotni prihodki in stroški vsake možnosti) ali **diferenčna** (le razlike); rezultat je enak, diferenčna je hitrejša.
- Poleg številk upoštevamo **kakovostne dejavnike**: kakovost, zanesljivost dobavitelja, odnosi s kupci, zaposleni, ugled, vpliv na okolje.

> **Zgled (relevantni stroški).** Tiskarna dobi naročilo za 2 000 EUR. Porabila bi karton, ki ga ima na zalogi (kupljen za 600 EUR, danes ga lahko proda za 450 EUR), kupila bi barvo za 300 EUR in plačala 20 nadur po 16 EUR; najemnina se ne spremeni.
> - Relevantni stroški: 450 + 300 + 320 = **1 070 EUR**; dodatni dobiček 930 EUR, naročilo je smiselno sprejeti.

### Razvrščanje stroškov
| merilo | skupine |
|---|---|
| naravne vrste | material, storitve, delo, amortizacija |
| funkcija | proizvajalni, prodajni, upravni stroški |
| obdobje | stroški, ki gredo v zaloge, in stroški obdobja (takoj odhodki) |
| odvisnost od obsega | stalni (fiksni) in spremenljivi (variabilni) |
| pripisljivost nosilcu | neposredni in posredni (splošni) |
| čas | predračunski (planirani) in obračunski (dejanski) |
| odločanje | relevantni in nerelevantni |

### Trajnostnost in odgovornost
- Podjetja povzročajo **eksternalije** (npr. onesnaženje), ki jih tradicionalni računovodski izkazi ne zajamejo. Stališče, da je edina družbena odgovornost podjetja povečevanje dobička v okviru pravil (delničarski pogled), dopolnjuje **deležniški pogled**: podjetje odgovarja tudi zaposlenim, skupnosti in okolju.
- Poslovodno računovodstvo lahko meri okoljske stroške, ogljični odtis po izdelkih in stroške blaženja podnebnih sprememb ter jih vključi v odločanje in kalkulacije.

## Obseg, stroški, dobiček in kratkoročne odločitve

### Stalni in spremenljivi stroški
- **Spremenljivi stroški** se v celoti spreminjajo sorazmerno z obsegom; na enoto so stalni.
- **Stalni stroški** se v razponu zmogljivosti ne spreminjajo; na enoto padajo z rastjo obsega (zato ima podjetje z več proizvodnje nižje stalne stroške na enoto - »paradoks« stalnih stroškov).
- Mešane stroške razdelimo z metodo presojanja, metodo najvišje in najnižje točke, razsevnim diagramom ali regresijo.
- **Metoda najvišje in najnižje točke:** spremenljivi strošek na enoto = (stroški pri najvišjem obsegu − stroški pri najnižjem) / (najvišji − najnižji obseg); stalni = celotni − spremenljivi del.

> **Zgled (min-max).** Pralnica: pri 4 000 kg perila 9 400 EUR stroškov, pri 7 000 kg 13 600 EUR. Spremenljivi strošek = 4 200 / 3 000 = **1,40 EUR/kg**, stalni = 9 400 − 5 600 = **3 800 EUR**.

### Analiza CVP
Oznake: P prodajna cena na enoto, s spremenljivi stroški na enoto, F stalni stroški obdobja, Q količina.
- **Prispevek za kritje na enoto** = P − s; celotni prispevek za kritje = prihodki − spremenljivi stroški; **stopnja prispevka za kritje** = (P − s) / P.
- Dobiček = Q · (P − s) − F.
- **Točka preloma** (dobiček 0): Q_TP = F / (P − s); v prihodkih: F / stopnja prispevka za kritje.
- **Ciljna količina** za dobiček D: Q = (F + D) / (P − s).
- **Varnostna razlika** = načrtovana (dejanska) prodaja − prodaja v točki preloma; kot stopnja: varnostna razlika / načrtovana prodaja.
- **Stopnja poslovnega vzvoda** = celotni prispevek za kritje / dobiček = % sprememba dobička / % sprememba obsega. Več stalnih stroškov pomeni večji vzvod in večje tveganje.
- Predpostavke CVP: linearni prihodki in stroški v ustreznem razponu, stalna sestava prodaje, proizvodnja enaka prodaji, stalne cene.

> **Zgled (CVP).** Kolesarska izposojevalnica: cena dnevnega najema 30 EUR, spremenljivi stroški 6 EUR, stalni stroški 36 000 EUR letno.
> - Prispevek za kritje 24 EUR; točka preloma **1 500 najemov**; pri 2 000 najemih dobiček **12 000 EUR**.
> - Varnostna razlika 500 najemov (25 %); poslovni vzvod 48 000 / 12 000 = 4.

### Kratkoročne odločitve
- **Posebno naročilo** po nižji ceni: sprejmemo ga, če je dodatni prispevek za kritje (P − s) · Q, zmanjšan za dodatne stalne in oportunitetne stroške, pozitiven. Pri prostih zmogljivostih stalni stroški niso relevantni. Pazi na odziv rednih kupcev.
- **Omejitveni dejavnik** (ozko grlo, npr. strojne ure): izdelke razvrstimo po **prispevku za kritje na enoto omejitvenega dejavnika** in jih proizvajamo do omejitve povpraševanja, nato naslednji izdelek.
- **Izdelati ali kupiti:** primerjamo nabavno ceno z relevantnimi stroški lastne izdelave = spremenljivi stroški + stalni stroški, ki se jim izognemo + oportunitetni stroški (izgubljeni prispevek zaradi zasedenih zmogljivosti).
- **Opustitev izdelka ali segmenta:** opustimo ga, če je njegov prispevek za kritje manjši od stalnih stroškov, ki se jim z opustitvijo izognemo. Razporejeni splošni stroški ostanejo in ob opustitvi bremenijo druge izdelke.

> **Zgled (omejitveni dejavnik).** Peč ima 1 000 ur. Izdelek X: prispevek 20 EUR, 2 uri; izdelek Y: prispevek 12 EUR, 1 ura. Na uro peči: X 10 EUR, Y **12 EUR** - prednost ima Y, čeprav je njegov prispevek na enoto manjši.

## Lastna cena in razporejanje splošnih stroškov

### Kalkulacije
- **Kalkulacija** je izračun stroškov na enoto učinka (proizvoda, storitve). Služi vrednotenju zalog, oblikovanju cen in odločanju.
- **Enostavna delitvena kalkulacija** (en sam enoten proizvod): lastna cena = vsi stroški obdobja / količina.
- **Kalkulacija po delovnih nalogih** (posamična, naročniška proizvodnja: gradnja, popravila, pohištvo po meri) in **procesna (serijska) kalkulacija** (masovna proizvodnja enakih enot: pijače, cement).
- Ravni lastne cene:
  - **neposredna lastna cena** = neposredni material + neposredno delo + drugi neposredni stroški,
  - **proizvajalna lastna cena** = neposredna lastna cena + splošni proizvajalni stroški,
  - **polna lastna cena** = proizvajalna lastna cena + splošni stroški uprave in prodaje,
  - **prodajna cena** = polna lastna cena + načrtovani dobiček (marža).

### Razporejanje splošnih stroškov
- **Koeficient dodatka splošnih stroškov (KDSS)** = splošni stroški / izbrana osnova (npr. ure neposrednega dela, strojne ure, neposredni material). Splošni stroški enote = KDSS · osnova, ki jo enota porabi.
- Izbira osnove je do neke mere **arbitrarna**; ena sama osnova slabo odraža vzroke stroškov, kadar so proizvodi različno zahtevni.
- **Metoda ABC** (razporejanje po aktivnostih): splošne stroške razdelimo v **stroškovne bazene** po aktivnostih (nabava, priprava serij, kontrola, vzdrževanje), vsaki aktivnosti določimo **povzročitelja** (število naročil, serij, pregledov) in izračunamo **stopnjo povzročitelja** = stroški aktivnosti / skupna količina povzročitelja. Proizvod dobi stroške po porabi povzročiteljev.
- Klasična metoda z eno osnovo praviloma **preceni** preproste proizvode velikih serij in **podceni** zahtevne proizvode majhnih serij. ABC da natančnejše stroške, je pa dražja in zahtevnejša za vzdrževanje, nekateri stroški pa še vedno nimajo jasnega povzročitelja.

> **Zgled (ABC).** Mizarstvo po naročilu ima stroške priprave serij 8 000 EUR za 40 serij → **200 EUR na serijo**. Izdelek iz ene serije po 10 kosov dobi 20 EUR na kos, izdelek iz serije po 200 kosov le 1 EUR na kos.

### Oblikovanje cen
- **Na stroških zasnovana cena** (polna lastna cena + pribitek), **na vrednosti za kupca zasnovana cena** in **cena glede na konkurenco**. Dolgoročno mora cena pokriti polne stroške; kratkoročno je spodnja meja spremenljivi strošek (ob prostih zmogljivostih).

> **Zgled (ravni lastne cene).** Izdelava pergole: material 900 EUR, 20 ur neposrednega dela po 20 EUR, splošni proizvajalni stroški 10 EUR na uro dela, splošni stroški uprave in prodaje 10 % proizvajalne lastne cene.
> - Neposredna lastna cena 1 300 EUR; proizvajalna 1 500 EUR; polna **1 650 EUR**.

## Predračunavanje, kontrola in odmiki

### Načrtovanje in predračuni
- **Načrt** (plan) je cilj, h kateremu podjetje stremi; **napoved** je ocena, kaj se bo verjetno zgodilo. Predračun je načrt, izražen v vrednostih.
- Namen predračunov: načrtovanje, usklajevanje oddelkov, komuniciranje ciljev, motiviranje, podlaga za kontrolo in ocenjevanje uspešnosti.
- **Inkrementalni** predračun izhaja iz preteklega leta s popravki; **ničelni** (od nič) vsako postavko upraviči na novo.
- **Celostni (glavni) predračun** se sestavi po vrsti: predračun prodaje → predračun proizvodnje → predračuni materiala, dela in splošnih stroškov → predračun denarnih tokov → predračunski IPI in bilanca stanja. Začne se pri prodaji, ker je navadno ta omejitveni dejavnik.
- **Proizvodnja** = načrtovana prodaja + želena končna zaloga proizvodov − začetna zaloga proizvodov.
- **Nabava materiala** = potrebna poraba + želena končna zaloga materiala − začetna zaloga materiala.
- **Predračun denarnih tokov** upošteva plačilne roke: prejemki od kupcev v mesecu = delež prodaje tega meseca + delež prodaje preteklih mesecev, ki se plača zdaj.

> **Zgled (predračun proizvodnje).** Načrtovana prodaja maja 4 000 enot, junija 5 000 enot; končna zaloga naj bo 10 % prodaje naslednjega meseca; začetna zaloga maja 350 enot. Proizvodnja maja = 4 000 + 500 − 350 = **4 150 enot**.

### Kontrola
- **Vnaprejšnja** (pred izvedbo), **sprotna** (med izvedbo) in **povratna** kontrola (primerjava dejanskih rezultatov s predračunom).
- **Uspešnost** pomeni doseganje ciljev (pravi rezultati), **učinkovitost** pa razmerje med učinki in porabljenimi prvinami (s čim manj vložka).
- **Odgovornostna mesta:** stroškovno (odgovorno za stroške), prihodkovno, profitno (prihodki in stroški) in investicijsko mesto (tudi naložbe; merilo je npr. donosnost naložb). Manager naj bo ocenjen le po postavkah, ki jih obvladuje.

### Gibljivi predračun in odmiki
- **Togi (statični)** predračun velja za načrtovani obseg; za kontrolo je primernejši **gibljivi** predračun, ki prihodke in spremenljive stroške preračuna na **dejanski obseg** po načrtovanih cenah in normativih.
- **Odmik** je razlika med dejanskim in predračunskim zneskom. Predznak opredelimo po vplivu na dobiček: **ugoden** odmik dobiček povečuje, **neugoden** zmanjšuje.
- Razčlenitev razlike med načrtovanim in dejanskim dobičkom:
  - **količinski odmik** = dobiček po togem predračunu − dobiček po gibljivem predračunu (vpliv obsega),
  - **cenovni odmik prihodkov** = (dejanska cena − načrtovana cena) · dejanska količina,
  - **potroškovni odmik materiala** = (normativna poraba za dejanski obseg − dejanska poraba) · načrtovana cena materiala,
  - **cenovni odmik materiala** = (načrtovana cena − dejanska cena) · dejanska poraba,
  - **učinkovitostni odmik dela** = (normativne ure za dejanski obseg − dejanske ure) · načrtovana urna postavka,
  - **postavkovni odmik dela** = (načrtovana postavka − dejanska postavka) · dejanske ure,
  - **odmik stalnih stroškov** = načrtovani − dejanski stalni stroški.
- Pozitiven rezultat po teh obrazcih je ugoden, negativen neugoden. Vsota vseh odmikov pojasni celotno razliko med načrtovanim in dejanskim dobičkom.
- Odmiki so izhodišče za iskanje vzrokov: ugoden cenovni odmik materiala in hkrati neugoden potroškovni odmik lahko pomenita cenejši, a slabši material.

> **Zgled (odmiki materiala).** Normativ 2 kg po 5 EUR na enoto, izdelanih 1 000 enot, porabljenih 2 100 kg po 4,80 EUR.
> - Potroškovni odmik: (2 000 − 2 100) · 5 = **−500 EUR** (neugoden).
> - Cenovni odmik: (5 − 4,80) · 2 100 = **420 EUR** (ugoden).
` };
