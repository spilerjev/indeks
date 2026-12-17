/* Poslovne finance 1 - zapiski za teme po investicijskih kriterijih in oceni denarnih tokov:
   analiza tveganja projekta, viri financiranja, struktura kapitala, dividendna politika, upravljanje obratnega kapitala.
   Lastna ubeseditev po temah, lastni primeri; vse številke preračunane s kodo (preveri.py). */

const NOTES = `
## Analiza tveganja investicijskega projekta

### Zakaj pozitivna NSV še ni zagotovilo
- NSV izračunamo iz **ocen** prihodnjih denarnih tokov. Če smo tokove precenili, je lahko pozitivna NSV le posledica optimizma; če smo jih podcenili, zavrnemo dober projekt.
- Zato si postavimo vprašanje **»kaj pa če«**: kako se NSV spremeni, če so prodaja, cena, stroški ali diskontna stopnja drugačni od osnovne ocene?
- Analiza tveganja ne spremeni odločitvenega pravila (sprejmemo projekte z NSV > 0), pokaže pa, **kako zanesljiva** je ocena in katere predpostavke moramo preveriti natančneje.

### Diskontna stopnja mora odražati tveganje projekta
- **WACC podjetja** je prava diskontna stopnja le za projekt s **povprečnim tveganjem** podjetja (enako kot obstoječe poslovanje).
- Za bolj tvegan projekt uporabimo višjo, za manj tveganega nižjo stopnjo. Sicer z enotnim WACC sprejemamo preveč tveganih projektov (njihova NSV je precenjena) in zavračamo varne (NSV podcenjena).
- **Metoda primerljivih podjetij** (*pure play*): poiščemo podjetja na borzi, ki opravljajo samo dejavnost projekta, vzamemo njihovo beto, s CAPM ocenimo r_E in nato s strukturo financiranja projekta izračunamo WACC projekta.
- **Subjektivni pristop:** projekte razvrstimo v razrede tveganja in WACC podjetja za vsak razred popravimo za nekaj odstotnih točk (npr. +3 o. t. za nov trg, −2 o. t. za nadomestitev obstoječe opreme).

> **Zgled (strošek kapitala projekta).** Primerljiva podjetja imajo beto 1,2; r_f = 3 %, tržna premija 5 %. r_E = 3 + 1,2 · 5 = **9 %**. Projekt bo financiran 60 % z lastniškim kapitalom in 40 % z dolgom po 5 %, davek 20 %: WACC = 0,6 · 9 + 0,4 · 5 · 0,8 = 5,4 + 1,6 = **7,0 %**.
> **Zgled (razredi tveganja).** WACC podjetja je 10 %; za nadomestitev opreme uporablja 7 %, za razširitev obstoječe dejavnosti 10 %, za novo dejavnost 15 %. Projekt v novi dejavnosti ima IRR 12 %: z enotnim WACC bi ga sprejeli (12 % > 10 %), z razredom tveganja ga zavrnemo (12 % < 15 %). Nadomestitev z IRR 8 % bi z enotnim WACC zavrnili, z razredom pa sprejeli.

### Trajnostni projekti in notranja cena ogljika
- Metoda ostane enaka (NSV iz dodatnih denarnih tokov), spremeni se le nabor koristi: podjetje lahko izognjenim izpustom pripiše **notranjo (senčno) ceno ogljika** in tako upošteva koristi, ki jih trg še ne plača.
- Takšni projekti so pogosto **mejni**, zato je pri njih posebej pomembna analiza občutljivosti (npr. na ceno energije).

> **Zgled (toplotna črpalka v obratu).** Izdatek 300 000 €, prihranek po davku 40 000 € na leto 10 let, WACC 8 % (DFA = 6,7101). NSV = −300 000 + 40 000 · 6,7101 = **−31 597 €**. Če podjetje izognjenim 60 t CO₂ na leto pripiše notranjo ceno 80 €/t, je dodatna korist 4 800 € na leto, SV = 32 208 €, razširjena NSV = **+611 €**: projekt postane (komaj) sprejemljiv.

### Analiza občutljivosti
- Spreminjamo **eno spremenljivko naenkrat** (npr. ±10 %), vse druge ostanejo na osnovni vrednosti, in vsakič izračunamo NSV.
- Spremenljivka, pri kateri se NSV spremeni najbolj (najbolj strma premica na grafu NSV), je **najbolj kritična** - njeni oceni posvetimo največ pozornosti.
- Slabost: ne pove, **kako verjetna** je posamezna sprememba, in ne upošteva, da se spremenljivke pogosto spreminjajo hkrati (npr. nižja cena in večja prodaja).

> **Zgled (pražarna kave).** Naložba 400 000 €, doba 5 let, linearna amortizacija 80 000 € na leto, brez preostale vrednosti. Prodaja 50 000 kg po 14 €/kg, spremenljivi stroški 9 €/kg, stalni stroški (brez amortizacije) 120 000 € na leto, davek 20 %, r = 10 %.
> - Denarni tok iz poslovanja = (prispevek − stalni stroški − amortizacija)(1 − t) + amortizacija = (250 000 − 120 000 − 80 000) · 0,8 + 80 000 = **120 000 €**.
> - NSV = 120 000 · 3,7908 − 400 000 = **54 894 €**.
> - Cena −10 % (12,60 €/kg): NSV = **−157 390 €**. Količina −10 % (45 000 kg): NSV = **−20 921 €**. Spremenljivi stroški +10 % (9,90 €/kg): NSV = **−81 574 €**.
> - Najbolj kritična je **cena**: 10 % nižja cena spremeni NSV za več kot 200 000 €, ker se izpad v celoti prelije v dobiček.

### Scenarijska analiza
- Določimo nekaj **celovitih scenarijev** (pesimistični, osnovni, optimistični), v vsakem nastavimo vse ključne spremenljivke hkrati in mu pripišemo **verjetnost**.
- Iz porazdelitve izračunamo **pričakovano NSV**, **standardni odklon NSV** in **koeficient variacije** (σ / E) - merilo samostojnega tveganja projekta.
- **E[NSV] = Σ pⱼ · NSVⱼ**, **σ = √(Σ pⱼ · (NSVⱼ − E[NSV])²)**.
- Slabosti: le nekaj izidov, v pesimističnem se zgodi »vse slabo« hkrati, odvisnosti med spremenljivkami niso izrecno modelirane.

> **Zgled (scenariji).** Pesimistični: NSV −120 tisoč € (p = 0,3), osnovni: 55 tisoč € (p = 0,5), optimistični: 190 tisoč € (p = 0,2).
> - E[NSV] = 0,3 · (−120) + 0,5 · 55 + 0,2 · 190 = **29,5 tisoč €**.
> - σ = √(0,3 · 149,5² + 0,5 · 25,5² + 0,2 · 160,5²) = **110,4 tisoč €**; koeficient variacije = 110,4 / 29,5 = **3,74**.
> - Pričakovana NSV je pozitivna, a je s 30-odstotno verjetnostjo NSV negativna - projekt je zelo tvegan.

### Simulacija Monte Carlo
- Za vsako ključno spremenljivko ocenimo **verjetnostno porazdelitev** in **korelacije** med spremenljivkami.
- Računalnik tisočkrat naključno izbere vrednosti in vsakič izračuna NSV. Dobimo celotno porazdelitev NSV (npr. verjetnost, da je NSV < 0).
- Najbolj popolna metoda, a zahtevna: rezultat je toliko dober, kolikor so dobre ocene porazdelitev in korelacij.

### Točka preloma
- **Finančna točka preloma:** vrednost spremenljivke (količina, cena, stroški na enoto), pri kateri je **NSV = 0**. Točka preloma za diskontno stopnjo je kar **IRR**.
- **Računovodska točka preloma:** količina, pri kateri je **EBIT = 0**: Q = (stalni stroški + amortizacija) / (cena − spremenljivi stroški na enoto).
- Finančna točka preloma je **višja** od računovodske, ker mora projekt poleg stroškov pokriti še **zahtevano donosnost** na vložen kapital.
- Postopek za finančno točko po količini: potreben letni denarni tok = I₀ / DFA(r, n); iz njega izračunamo potreben EBIT in nato količino.

> **Zgled (pražarna, nadaljevanje).** Potreben denarni tok = 400 000 / 3,7908 = 105 519 €; potreben EBIT = (105 519 − 80 000) / 0,8 = 31 899 €; Q = (120 000 + 80 000 + 31 899) / 5 = **46 380 kg**. Računovodska točka preloma: Q = 200 000 / 5 = **40 000 kg**. Osnovna ocena (50 000 kg) je od finančne točke preloma oddaljena le dobrih 7 %.

### Kako ločiš metode
| Metoda | Kaj spreminjamo | Kaj dobimo | Glavna slabost |
|---|---|---|---|
| občutljivost | eno spremenljivko naenkrat | katera spremenljivka je kritična | brez verjetnosti |
| scenariji | vse spremenljivke hkrati, nekaj kombinacij | E[NSV], σ, koeficient variacije | le nekaj izidov |
| simulacija | vse spremenljivke po porazdelitvah | celotna porazdelitev NSV | zahtevne ocene vhodov |
| točka preloma | iščemo vrednost, kjer NSV = 0 | rezerva do neuspeha | ne pove verjetnosti |

## Viri financiranja podjetja

### Lastniški in dolžniški kapital
| Lastnost | Lastniški kapital | Dolg |
|---|---|---|
| dospetje | ga ni (trajni vir) | ima dospetje, glavnico je treba vrniti |
| donos vlagatelju | dividenda, ni obvezna | obresti, pogodbena obveznost |
| davki | dividende niso davčno priznan odhodek | obresti zmanjšajo davčno osnovo (davčni ščit) |
| nadzor | glasovalna pravica | brez glasovanja, a z zavezami v pogodbi |
| položaj ob likvidaciji | zadnji (preostala terjatev) | pred lastniki |
| zahtevana donosnost | višja | nižja |
- **Navadne delnice:** glasovalna pravica, pravica do dividende in do ostanka ob likvidaciji, **prednostna pravica** do nakupa novih delnic (ščiti delež obstoječih delničarjev pred razvodenitvijo).
- **Prednostne delnice:** hibrid - stalna dividenda in prednost pred navadnimi delnicami pri izplačilu in ob likvidaciji, praviloma brez glasovalne pravice. Dividenda ni davčno priznana, zato strošek prednostnih delnic ni zmanjšan za davek.
- Prednosti dolga: cenejši, davčni ščit, lastniki ohranijo nadzor, presežni donos ostane lastnikom. Slabosti: fiksne obveznosti, nevarnost stečaja, **omejitvene zaveze** (*covenants*), višja zadolženost podraži ves kapital.

### Življenjski cikel podjetja in viri
- **Ideja in zagon:** visoko tveganje, negativni denarni tokovi. Viri: lastna sredstva, družina in prijatelji, **poslovni angeli**, množično financiranje. Banke tu praviloma ne posojajo, ker ni denarnega toka za obresti.
- **Rast:** **skladi tveganega kapitala** (*venture capital*) - vstopijo za nekaj let, aktivno sodelujejo pri upravljanju, zahtevajo zelo visoko donosnost (pogosto 30 % in več), izstopijo s prodajo ali z javno ponudbo delnic.
- **Zrelost:** stabilni denarni tokovi, nižje tveganje - bančna posojila, obveznice, javna ponudba delnic. **Zasebni naložbeni skladi** (*private equity*) vlagajo v obstoječa podjetja, tudi z odkupom borznega podjetja z borze.

> **Zgled (zahtevani delež sklada tveganega kapitala).** Sklad vloži 3 mio € in zahteva 40 % letno. Po 6 letih pričakuje vrednost podjetja 50 mio €. Ob izstopu mora imeti 3 · 1,4⁶ = 22,59 mio €, zato zahteva delež **22,59 / 50 = 45,2 %**.

### Javna ponudba delnic
- **IPO** (*initial public offering*) - prva javna ponudba; **SEO** (*seasoned equity offering*) - kasnejša izdaja podjetja, ki že kotira.
- **Zaprta (privatna) izdaja** - znanemu krogu vlagateljev; **javna izdaja** - širokemu krogu; **izdaja s prednostno pravico** (*rights issue*) - najprej obstoječim delničarjem.
- Vloga investicijske banke: **prevzem izdaje** (*underwriting*; banka odkupi celo izdajo in nosi tveganje neprodanih delnic) ali **komisijska prodaja** (*best effort*; banka le posreduje).
- **Stroški izdaje:** razlika med ceno za vlagatelje in zneskom, ki ga dobi podjetje (provizija), neposredni stroški (pravni, borzni, revizijski), posredni stroški (čas uprave), **podcenjenost** ob prvi izdaji (»denar, ostal na mizi«) in padec tečaja ob objavi izdaje (negativen signal zaradi asimetrije informacij).
- **Opcija green shoe:** če je povpraševanje večje od ponudbe, lahko banke pri izdajatelju kupijo dodatne delnice (do 15 % izdaje) po ceni izdaje.
- Pri majhnih izdajah so neposredni stroški sorazmerno največji (lahko četrtina zbranega zneska); skupaj s podcenjenostjo so stroški javne ponudbe v povprečju **blizu 30 %**.
- Prednosti kotacije: lažji dostop do kapitala, tržna cena kot merilo vrednosti, likvidnost in razpršitev premoženja lastnikov. Slabosti: razkritja in stroški poročanja, izguba nadzora in možnost prevzema.

> **Zgled (stroški izdaje).** Podjetje izda 2 mio delnic po 15 €. Provizija banke je 5 % bruto zneska, drugi stroški 0,4 mio €. Neto priliv = 30 · 0,95 − 0,4 = **28,1 mio €**; stroški izdaje znašajo 1,9 mio € oziroma **6,33 %** bruto zneska.

> **Zgled (vrednost prednostne pravice).** Na vsakih 5 starih delnic po 40 € lahko delničar kupi 1 novo po 28 €. Teoretična cena po izdaji = (5 · 40 + 28) / 6 = **38 €**; vrednost pravice za eno staro delnico = 40 − 38 = **2 €**. Delničar, ki pravice ne uporabi ali ne proda, izgubi 2 € na delnico.

### Dolžniški viri
- **Bančna posojila:** pogosto namenska (osnovna sredstva, prevzemi), odplačilo v obrokih; višina in rok sta odvisna od kreditne sposobnosti. **Sindicirano posojilo** - več bank skupaj.
- **Obveznice:** dolg pri številnih vlagateljih na trgu, investicija je tržljiva. Vrste: kuponske, brezkuponske, brez dospetja, **zamenljive** (v delnice), zavarovane s premoženjem.
- **Pogodba o izdaji obveznic** (*indenture*) določa pravice in obveznosti; v imenu imetnikov jo spremlja **skrbnik** (*trustee*).
- **Pravica do odpoklica:** podjetje lahko obveznico poplača pred dospetjem (navadno s **premijo za odpoklic**). Koristno, ko obrestne mere padejo - podjetje refinancira dolg ceneje. Vlagatelji zato za odpoklicno obveznico zahtevajo višjo donosnost; namesto YTM izračunamo **donosnost do odpoklica (YTC)**.
- **Presihajoči sklad** (*sinking fund*): podjetje dolg odplačuje postopoma - z odpoklicem dela izdaje po nominalni vrednosti (žreb) ali z nakupom na trgu, kar je ceneje (če obveznice kotirajo nad nominalno vrednostjo, podjetje kupi po nominalni z žrebom, sicer na trgu).
- **Refinanciranje** se splača, če je sedanja vrednost prihrankov pri obrestih (po davkih) večja od stroškov predčasnega poplačila in nove izdaje (po davkih).
- **Trajnostno vezano financiranje:** posojila in obveznice, pri katerih se marža oziroma kupon **zniža**, če podjetje doseže dogovorjene merljive trajnostne cilje, in **zviša**, če jih ne. Cilji morajo biti preverljivi, sicer grozi očitek zelenega zavajanja.
- **Alternativni viri:** množično financiranje (lastniško ali dolžniško), platforme za posojanje, **zasebni dolg** (skladi posojajo neposredno podjetjem) in financiranje v okviru prodajnih platform. Za mala in srednja podjetja ostaja banka glavni vir; alternative pridejo v poštev, ko šteje hitrost ali je projekt nenavaden.

## Struktura kapitala

### Kaj je struktura kapitala in zakaj je pomembna
- Razmerje med **lastniškim kapitalom in dolgom** med dolgoročnimi viri. Poslovne obveznosti (do dobaviteljev) niso del strukture kapitala.
- Cilj je enak kot pri drugih odločitvah: **največja vrednost podjetja**. Struktura vpliva na vrednost prek **WACC** (imenovalec) in prek **denarnih tokov** (stroški finančne stiske, stroški agentov).

### Poslovno in finančno tveganje, vzvodi
- **Poslovno tveganje** izhaja iz dejavnosti (negotovost prodaje, cen, stroškov). Povečuje ga **poslovni vzvod** - delež stalnih stroškov.
- **DOL = (S − VC) / EBIT = (S − VC) / (S − VC − FC)** - za koliko odstotkov se spremeni EBIT ob 1-odstotni spremembi prodaje.
- **Finančno tveganje** je dodatno tveganje lastnikov zaradi dolga. Meri ga **finančni vzvod**: **DFL = EBIT / (EBIT − obresti) = EBIT / EBT**.
- **Celotni vzvod: DTL = DOL · DFL** - odstotna sprememba dobička (in EPS) ob 1-odstotni spremembi prodaje.

> **Zgled (vzvodi).** Prodaja 1 500, spremenljivi stroški 900, stalni stroški 400 (tisoč €), obresti 80. EBIT = 200. DOL = 600 / 200 = **3,0**; DFL = 200 / 120 = **1,67**; DTL = **5,0**. Če prodaja zraste za 4 %, EBIT zraste za 12 %, dobiček pred davki (in EPS) pa za **20 %**.

### Finančni vzvod in donosnost lastniškega kapitala
- Če je **donosnost sredstev (pred obrestmi) višja od obrestne mere**, dolg ROE poveča; če je nižja, ga zmanjša.
- Dolg ne spremeni tveganja sredstev, poveča pa **razpon ROE** - lastniki nosijo vso spremembo na manjšem kapitalu.

> **Zgled (vzvod in ROE).** Sredstva 2 mio €, EBIT v recesiji 100, normalno 300, v razcvetu 500 (tisoč €), davek 20 %. Brez dolga: ROE **4 %, 12 %, 20 %**. S 50 % dolga po 6 % (obresti 60 tisoč €): ROE = (EBIT − 60) · 0,8 / 1 000 = **3,2 %, 19,2 %, 35,2 %**. Razpon ROE se je podvojil (s 16 na 32 o. t.); v recesiji (donosnost sredstev 5 % < 6 %) je ROE nižji kot brez dolga.

### Analiza EBIT-EPS
- Primerjamo EPS pri financiranju z dolgom in z novimi delnicami: **EPS = (EBIT − obresti)(1 − t) / število delnic**.
- **Indiferenčni EBIT** je raven, pri kateri sta EPS enaka. Nad njo je ugodnejši dolg (višji EPS), pod njo delnice. Analiza ne upošteva tveganja - višji EPS pri dolgu je hkrati bolj nihajoč.

### Teorija Modiglianija in Millerja
- **MM brez davkov (1958):** v popolnem trgu struktura kapitala **ne vpliva na vrednost** podjetja: V_L = V_U. Cenejši dolg izniči rast r_E: **r_E = r_A + (r_A − r_D) · D/E**; WACC ostane enak r_A.
- **MM z davki (1963):** obresti ustvarijo davčni ščit, zato **V_L = V_U + t · D** (pri trajnem dolgu). Brez drugih učinkov bi bilo optimalno 100 % dolga - kar v praksi ne velja.

> **Zgled (MM).** r_A = 9 %, r_D = 4 %, D/E = 0,5: r_E = 9 + (9 − 4) · 0,5 = **11,5 %**. Z davki: V_U = 30 mio €, trajni dolg 10 mio €, t = 20 % → V_L = 30 + 0,2 · 10 = **32 mio €**.

### Teorija tehtanja (*trade-off*)
- Podjetje tehta **koristi dolga** (davčni ščit, dolg kot disciplina za upravo - manj problema prostega denarnega toka) in **stroške dolga** (stroški finančne stiske, agentski stroški med lastniki in upniki).
- **Stroški finančne stiske:** neposredni (pravni stroški stečaja, prisilna prodaja premoženja) in posredni (odhod kupcev in dobaviteljev, izguba ključnih zaposlenih, opuščene naložbe) - nastanejo že pred stečajem.
- **Agentski problemi visokega dolga:** **zamenjava sredstev** (lastniki prevzemajo prevelika tveganja na račun upnikov) in **premajhno investiranje** (opustitev projektov s pozitivno NSV, ker bi koristi pobrali upniki).
- **Optimalna struktura:** WACC najnižji, vrednost največja; V_L = V_U + SV davčnega ščita − SV stroškov finančne stiske.

### Teorija vrstnega reda (*pecking order*) in tempiranje trga
- Zaradi **asimetrije informacij** uprava izdaja delnice, ko so precenjene - trg to ve, zato ob objavi izdaje delnic tečaj pade.
- Vrstni red: najprej **notranji viri** (zadržani dobiček), nato **dolg**, šele nazadnje **nove delnice**. Optimalne strukture ni - zadolženost je posledica dobičkonosnosti in potreb po naložbah (dobičkonosna podjetja so manj zadolžena).
- **Tempiranje trga** (*market timing*): podjetja izdajajo delnice, ko so tečaji visoki, in dolg, ko so obrestne mere nizke.

### Kaj vpliva na izbiro v praksi
| Dejavnik | Vpliv na zadolženost |
|---|---|
| visoki dobički in davki | več dolga (večji davčni ščit) |
| visoko poslovno tveganje, velik poslovni vzvod | manj dolga |
| veliko opredmetenih sredstev za zavarovanje | več dolga |
| neopredmetena sredstva, raziskave, rastne priložnosti | manj dolga |
| visok prosti denarni tok, agentski problemi | več dolga (disciplina) |
| stabilni denarni tokovi (npr. komunalne storitve) | več dolga |

## Dividendna politika

### Kaj obsega
- **Koliko** dobička razdeliti (delež izplačila, *payout ratio* = dividende / čisti dobiček), **v kakšni obliki** (dividenda ali **odkup lastnih delnic**) in **kako stabilno**.
- Zadržani dobiček je najcenejši vir lastniškega kapitala (brez stroškov izdaje) - visoka izplačila pomenijo več zunanjega financiranja.
- **Vzdržna rast: g = ROE · b**, kjer je b delež zadržanega dobička (1 − delež izplačila).

### Postopek izplačila
1. **Datum razglasitve** - podjetje napove dividendo.
2. **Datum brez dividende** (*ex-dividend*) - kdor kupi delnico na ta dan ali pozneje, dividende ne dobi. Je pred datumom zapisa zaradi časa poravnave poslov. Tečaj ta dan teoretično pade za znesek dividende.
3. **Datum zapisa** (*record date*) - iz delniške knjige se ugotovi, kdo je upravičen.
4. **Datum izplačila** - dividenda se nakaže.

### Teorije o vplivu dividend na vrednost
| Teorija | Trditev | Utemeljitev |
|---|---|---|
| irelevantnost (Miller in Modigliani, 1961) | dividende ne vplivajo na vrednost | v popolnem trgu vlagatelj »domačo dividendo« ustvari s prodajo delnic |
| »ptič v roki« (Gordon, Lintner) | višje dividende, višja vrednost | dividenda je gotova, kapitalski dobiček negotov |
| davčna preferenca | nižje dividende, višja vrednost | kapitalski dobiček je lahko obdavčen ugodneje in kasneje |
| signalna | sprememba dividende nosi informacijo | uprava dvigne dividendo le, če je prepričana v trajno višje dobičke |
| agentska | višja izplačila večajo vrednost | manj prostega denarja za naložbe z negativno NSV |
| učinek klientele | politika privabi svoje vlagatelje | spreminjanje politike povzroči stroške prestrukturiranja lastnikov |
- Miller in Modigliani teoriji ptiča v roki ugovarjata: tveganje določajo denarni tokovi podjetja, ne način izplačila; vlagatelj, ki dividendo ponovno vloži v isto delnico, nosi enako tveganje.

### Načini določanja dividend
- **Politika preostalega dobička:** (1) načrt naložb, (2) koliko lastniškega kapitala zahteva ciljna struktura, (3) toliko dobička zadržimo, (4) **ostanek izplačamo**. Minimizira stroške izdaje, a dividende močno nihajo - zato je primerna za določanje dolgoročne ravni, ne za letne dividende.
- **Stabilne (enakomerno rastoče) dividende:** podjetja dividende **gladijo** in jih nerada znižujejo (znižanje je slab signal).
- **Stalen delež izplačila:** dividenda niha z dobičkom.
- **Nizka redna dividenda z dodatno dividendo** v dobrih letih - kompromis med stabilnostjo in prilagodljivostjo.

> **Zgled (preostali dobiček).** Čisti dobiček 12 mio €, načrtovane naložbe 15 mio €, ciljna struktura 30 % dolga in 70 % lastniškega kapitala. Potreben lastniški kapital = 0,7 · 15 = 10,5 mio €; dividende = 12 − 10,5 = **1,5 mio €** (delež izplačila **12,5 %**).

### Odkup lastnih delnic
- Alternativa dividendi: podjetje kupi svoje delnice. Število delnic pade, **EPS zraste**, cena se v popolnem trgu ne spremeni (z blagajne odteče toliko, kolikor je vrednost odkupljenih delnic).
- Prednosti: prilagodljivost (ni pričakovanja, da se ponovi), lahko davčno ugodnejši, signal podcenjenosti, uporaba za spremembo strukture kapitala ali za nagrajevanje z delnicami.
- **Delitev delnic** (*split*) in **dividenda v delnicah** ne spremenita vrednosti lastniškega kapitala - le razdelita jo na več delnic.

> **Zgled (odkup).** Čisti dobiček 8 mio €, 4 mio delnic po 30 € (EPS 2 €). Podjetje z 12 mio € odvečnega denarja, ki ni prinašal donosa, odkupi 0,4 mio delnic. Novi EPS = 8 / 3,6 = **2,22 €**, cena = (120 − 12) / 3,6 = **30 €** - nespremenjena, P/E pade s 15 na **13,5**. Delničar je enako bogat, kot bi bil pri dividendi 3 € na delnico (27 € delnica + 3 € denarja).

## Upravljanje obratnega kapitala

### Obrat denarja
- **Neto obratni kapital** v ožjem (poslovnem) smislu = zaloge + terjatve do kupcev − obveznosti do dobaviteljev. Povečanje obratnega kapitala zmanjša prosti denarni tok, zmanjšanje ga poveča - zato vpliva na vrednost podjetja.
- **Dnevi vezave denarja: DVD = DVZ + DVTK − DVOD** (zaloge + terjatve − obveznosti do dobaviteljev).
- **DVZ = 365 / (stroški prodanega blaga / zaloge)**, **DVTK = 365 / (prihodki od prodaje / terjatve)**, DVOD podobno iz nabave ali stroškov prodanega blaga in obveznosti do dobaviteljev.
- Krajši obrat pomeni manj vezanega denarja; podjetje ga skrajša s hitrejšim obračanjem zalog, hitrejšo izterjavo ali kasnejšim plačevanjem dobaviteljem (dokler to ni predrago).

> **Zgled (obrat denarja).** Stroški prodanega blaga 3 650, zaloge 500, prodaja 5 475, terjatve 600, obveznosti do dobaviteljev 400 (tisoč €). DVZ = 365 / 7,3 = **50 dni**, DVTK = 365 / 9,125 = **40 dni**, DVOD = 365 / 9,125 = **40 dni**; DVD = 50 + 40 − 40 = **50 dni**.

### Politika obratnega kapitala
- **Obseg:** malo kratkoročnih sredstev (zaloge, terjatve, denar) - donosnejše, a bolj tvegano (zastoji, izgubljena prodaja); veliko - varnejše, a manj donosno.
- **Financiranje:** razlikujemo **stalna** kratkoročna sredstva (trajna raven) in **začasna** (sezonska) sredstva.

| Politika | Kako financira | Tveganje in strošek |
|---|---|---|
| izenačevanje ročnosti | stalna sredstva dolgoročno, začasna kratkoročno | srednje |
| agresivna | tudi del stalnih kratkoročnih sredstev kratkoročno | ceneje, a tveganje refinanciranja |
| konservativna | tudi del začasnih dolgoročno, presežke v kratkoročne naložbe | dražje, a varno |

### Upravljanje denarja
- Motivi za držanje denarja: **transakcijski** (tekoča plačila), **previdnostni** (varnostna rezerva), **špekulativni** (priložnosti, popusti) in zahteve bank (minimalno stanje).
- Strošek držanja denarja je **oportunitetni** (izgubljen donos), korist pa so prihranjeni **transakcijski stroški** prodaje naložb. Optimum je pri najnižjih skupnih stroških.
- Orodje v praksi je **načrt denarnih tokov** (mesečno ali tedensko): prilivi od kupcev po plačilnih navadah, odlivi za nabavo, plače, davke, najemnine; primerjava z želenim stanjem pokaže presežek (naložba) ali primanjkljaj (kratkoročno posojilo).

### Terjatve do kupcev - kreditna politika
- **Kreditni pogoji:** rok plačila in popust. Zapis **2/10 neto 30**: 2 % popusta ob plačilu v 10 dneh, sicer celoten znesek v 30 dneh.
- **Kreditni standardi:** komu prodamo na kredit - kreditna analiza po **5 C**: značaj, sposobnost plačila, kapital, zavarovanje, gospodarske razmere.
- **Politika izterjave:** spremljanje starostne strukture terjatev, opomini, dogovor, izterjava prek posrednika ali sodišča.
- Ohlapnejša politika poveča prodajo, a tudi **stroške financiranja terjatev, popuste in slabe terjatve**. Spremembo presojamo po spremembi čistega dobička oziroma donosnosti dodatne naložbe v terjatve.

### Kratkoročno financiranje
- **Spontani viri:** obveznosti do dobaviteljev, plače in davki, ki se plačujejo za nazaj.
- **Kredit dobavitelja ni zastonj**, če se odpovemo popustu. Pri pogojih p/d neto n plačamo na n-ti dan in za n − d dni »posodimo« znesek po popustu:
  - **LOM = p / (100 − p) · 365 / (n − d)**
  - **EAR = (1 + p / (100 − p))^(365 / (n − d)) − 1**
- **Bančna posojila:** kreditna linija (provizija za nečrpani del), revolving posojilo. Dejansko ceno zvišajo **anticipativne obresti** (plačane vnaprej, razpoložljiva glavnica je manjša), **stroški odobritve** in **minimalno stanje na računu** (*compensating balance*).
  - **DOM = (obresti + drugi stroški) / razpoložljiva glavnica · m / n**
- **Faktoring:** prodaja terjatev specializiranemu podjetju - takoj dobimo denar, plačamo provizijo in obresti; pri faktoringu brez regresa tveganje neplačila prevzame faktor.

> **Zgled (kredit dobavitelja).** Pogoji 1/10 neto 40, podjetje plača 40. dan. LOM = 1/99 · 365/30 = **12,29 %**, EAR = (1 + 1/99)^(365/30) − 1 = **13,01 %**. Če banka posoja ceneje, se splača najeti posojilo in izkoristiti popust.

> **Zgled (dejanska obrestna mera posojila).** Posojilo 300 000 € za 3 mesece po 6 % letno, obresti (4 500 €) se plačajo vnaprej: DOM = 4 500 / 295 500 · 4 = **6,09 %**. Posojilo 500 000 € za 1 leto po 7 % z zahtevanim minimalnim stanjem 15 %: DOM = 35 000 / 425 000 = **8,24 %**.
`;

module.exports = { NOTES };
