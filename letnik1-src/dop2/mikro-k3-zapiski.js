/* Mikroekonomija 1 - blok K3: zapiski za izpitni del (snov, ki je samo na izpitu).
   Lastna ubeseditev in lastni zgledi; vse številke zgledov so preračunane v preveri.js. */

const IZPIT = `
## Kako poteka izpit

- Opis sledi zadnjemu razpoložljivemu učnemu načrtu (študijsko leto 2025/26). **Za tekoče leto strukturo preveri v aktualnem učnem načrtu in obvestilih predmeta.**
- Izpit je pisni in ima tri dele: **prvi del** (snov 1. kolokvija: ekonomsko razmišljanje, ponudba in povpraševanje, potrošnik, tržno povpraševanje), **drugi del** (snov 2. kolokvija: proizvodnja, stroški, popolna konkurenca) in **tretji del** (preostanek: monopol, monopolistična konkurenca, oligopol in kartel, trg dela).
- Teža v končni oceni: prvi del 33 %, drugi del 33 %, tretji del 34 %.
- Kdor je pri obeh kolokvijih dosegel vsaj 50 % točk, piše **samo tretji del**. Kdor kolokvija ni opravil ali ga ni pisal, ta del piše na izpitu. Kdor želi popravljati že opravljen kolokvij, piše celoten izpit.
- Kolokviji in bonus točke domačih nalog se upoštevajo le na januarskem in februarskem roku.
- Za pozitivno oceno potrebuješ **vsaj 50 % pri vsakem delu** in vsaj 50 % vseh možnih točk. Lestvica: 50-60 % ocena 6, 60-70 % ocena 7, 70-80 % ocena 8, 80-90 % ocena 9, od 90 % naprej ocena 10.

### Oblika nalog
- Najprej vprašanja izbirnega tipa z enim pravilnim odgovorom (pogosto je med možnostmi tudi »noben odgovor ni pravilen«). Pri računskih je poleg obkroženega odgovora obvezen **izračun in skica**; točke dobiš le za v celoti pravilno rešitev.
- Nato daljše naloge: izračun ravnotežja, risanje krivulj in označevanje površin (dobiček, mrtva izguba, renta), razlaga modela po korakih.
- Kviz v appu preverja izračun in razumevanje; skice vadi na papirju po opisih »kako narišeš« v razdelkih spodaj.

### Pravila dobre skice
- Osi vedno poimenuj (cena in količina, mezda in število delavcev, količina podjetja 1 in podjetja 2).
- Vsako krivuljo označi (D, MR, MC, ATC, S_L, ME ...), ravnotežne točke projiciraj na obe osi s črtkano črto in vrednosti zapiši ob osi.
- Površine (dobiček, mrtva izguba, renta, prerazdelitev) šrafiraj in poimenuj.

## 9 · Monopol

### Kaj je monopol
- **Monopol**: en sam prodajalec oskrbuje veliko kupcev, njegov proizvod nima bližnjega substituta, vstop drugih podjetij je zaprt ali zelo otežen.
- Kako blizu je podjetje monopolu, odločajo kupci: če je križna elastičnost z najbližjim substitutom majhna, ga kupci dojemajo kot edinega ponudnika.
- Ključna razlika do popolne konkurence je cenovna elastičnost povpraševanja, s katero se sooča podjetje: popolni konkurent ima vodoravno (popolnoma elastično) povpraševanje, monopolist pa celotno, padajoče tržno povpraševanje.

### Vzroki (vstopne ovire)
- Izključni nadzor nad ključnim proizvodnim dejavnikom (surovina, lokacija, omrežje).
- Ekonomija obsega: če AC pada na celotnem obsegu tržnega povpraševanja, en proizvajalec oskrbi trg ceneje kot več podjetij - **naravni monopol**.
- Patenti (zakonita, časovno omejena izključna pravica do izuma).
- Državne licence in koncesije.

### Prihodek monopolista: TR, AR in MR
- AR = TR/Q = P, zato je krivulja povpraševanja hkrati krivulja povprečnega prihodka.
- Da proda dodatno enoto, mora znižati ceno vsem enotam, zato je MR < P (enaka sta le pri prvi enoti).
- Linearno povpraševanje P = a − bQ: TR = aQ − bQ², **MR = a − 2bQ**. MR ima isto presečišče z osjo cene kot D, a dvakrat strmejši naklon, zato seka os količine pri polovici količine, pri kateri D seka os.
- Zveza z elastičnostjo: **MR = P · (1 + 1/E)**, E je negativna.
  - Elastični del (E po absolutni vrednosti > 1): MR > 0, TR z večjo količino raste.
  - Enotska elastičnost: MR = 0, TR je največji.
  - Neelastični del: MR < 0, TR z večjo količino pada.
- Ker je MC > 0, mora biti v optimumu MR > 0: **monopolist proizvaja le na elastičnem delu povpraševanja**.

### Optimum in dobiček
- Pogoj 1. reda: **MR = MC**. Pogoj 2. reda: MC seka MR od spodaj (naklon MC je večji od naklona MR).
- Količino odčitaš v presečišču MR in MC, **ceno pa na krivulji povpraševanja** nad to količino. Pogosta napaka je cena, odčitana na MC ali MR.
- Dobiček = (P − ATC) · Q. Če je P < ATC, ima izgubo; kratkoročno proizvaja, dokler je P ≥ AVC.
- Monopolist **nima krivulje ponudbe**: ob različnih povpraševanjih lahko ista količina pomeni različne cene (in ista cena različne količine), zato enolične zveze med P in Q ni.

> **Zgled (monopolist s kvadratnimi stroški).** P = 180 − 4Q, TC = 50 + 2Q². MR = 180 − 8Q, MC = 4Q. MR = MC → 12Q = 180 → Q = 15, P = 180 − 60 = 120. TR = 1.800, TC = 50 + 450 = 500, dobiček = 1.300. V optimumu je MC = 60, Lernerjev indeks (120 − 60)/120 = 0,5. Pogoj 2. reda drži: naklon MC (4) je večji od naklona MR (−8).

### Kako narišeš monopol
- Navpična os cena, vodoravna količina. Nariši padajočo D = AR, pod njo MR (pri premici: isti začetek na osi cene, polovica količine na osi Q).
- Dodaj MC (naraščajočo ali vodoravno) in ATC v obliki črke U.
- V presečišču MR in MC spusti navpičnico do osi (Q_M), nato jo podaljšaj navzgor do D in vodoravno do osi cene (P_M).
- Dobiček: pravokotnik med P_M in ATC pri Q_M, širok Q_M.
- Konkurenčni izid je presečišče D in MC (Q_K, P_K). Mrtva izguba je trikotnik med D (zgoraj) in MC (spodaj) od Q_M do Q_K.

### Monopolna moč in njeno merjenje
- Iz MR = MC in MR = P(1 + 1/E) sledi **P = MC / (1 + 1/E)**: pribitek nad MC je tem večji, čim manj elastično je povpraševanje. Popoln monopol ne obstaja, moč je stopnja - edini proizvajalec z veliko bližnjimi substituti ima lahko manj moči kot dve podjetji brez njih.
- **Lernerjev indeks** L = (P − MC)/P = −1/E. Pri popolni konkurenci je 0, bližje 1 pomeni več moči. Slabosti: MC je težko izmeriti (pogosto ga nadomestijo z AC), indeks ne zajame dinamičnih sprememb povpraševanja.
- **Koeficient koncentracije**: delež prodaje štirih ali osmih največjih podjetij. Kaže možno, ne dejanske moči - visoka koncentracija je potreben, ne pa zadosten pogoj.
- **Herfindahl-Hirschmanov indeks** HHI = Σ s², kjer je s tržni delež podjetja v %. Upošteva vsa podjetja in neenakost deležev. Pri n enakih podjetjih je HHI = 10.000/n, pri monopolu 10.000. Ko se združita podjetji z deležema s₁ in s₂, HHI zraste za 2 · s₁ · s₂.
- Pragove za »koncentriran trg« določajo organi za varstvo konkurence v svojih smernicah in se s časom spreminjajo, zato jih ni treba znati na pamet. Za izpit je bistveno: višji HHI pomeni večjo nevarnost tržne moči.
- **Visok ekonomski dobiček skozi daljše obdobje** kljub možnosti vstopa je znak dolgoročne tržne moči.

> **Zgled (HHI).** Deleži 40 %, 30 %, 20 % in 10 %: HHI = 1.600 + 900 + 400 + 100 = 3.000. Če se združita podjetji z 20 % in 10 %, zraste HHI za 2 · 20 · 10 = 400, torej na 3.400.

### Neučinkovitost monopola
- Popolna konkurenca da P = MC (**alokacijska učinkovitost**) in proizvodnjo v ATCmin (**proizvodna učinkovitost**).
- Pri linearnem povpraševanju in konstantnih MC je konkurenčna količina **dvakrat večja** od monopolne (Q_K = 2 · Q_M), ker MR seka MC pri polovici količine, pri kateri D seka MC.
- Monopolist svoj (manjši) obseg proizvede z najnižjimi stroški za ta obseg, a ker je P > MC, proizvede premalo: kupci, ki ostanejo brez blaga, bi plačali več, kot znaša mejni strošek.
- Primerjava z istimi stroški: pravokotnik (P_M − P_K) · Q_M je **prerazdelitev** od potrošnikov k monopolistu (ni izguba družbe). **Mrtva izguba** je lik med D in MC od Q_M do Q_K - del izgubijo potrošniki, del proizvajalci.

> **Zgled (mrtva izguba).** Pri P = 180 − 4Q in MC = 4Q je konkurenčni izid 180 − 4Q = 4Q → Q = 22,5, P = 90. Monopol: Q = 15, P = 120, MC(15) = 60. Mrtva izguba = ½ · (120 − 60) · (22,5 − 15) = 225. Potrošnikov presežek pri monopolu = ½ · 15 · (180 − 120) = 450, prerazdelitev = (120 − 90) · 15 = 450.

### Naravni monopol in njegovo uravnavanje
- Visoki fiksni in nizki (pogosto konstantni) mejni stroški; ATC pada na celotnem obsegu povpraševanja, MC leži pod ATC.
- Brez regulacije: MR = MC, visoka cena, dobiček in mrtva izguba.
- Pet možnosti države:
  - **Podržavljanje** s ceno P = MC: ni mrtve izgube, a ker je MC < ATC, podjetje posluje z izgubo (pri konstantnem MC je izguba enaka FC), ki jo pokrije država; spodbuda za racionalno poslovanje je šibka.
  - **Reguliranje stopnje donosa**: najvišja dovoljena cena pokrije vse (tudi implicitne) stroške in »pošten« donos na kapital, približno P = AC. Ekonomski dobiček je 0, mrtva izguba majhna. Deluje dobro v stabilnih razmerah. Težave: vrednost kapitala je težko izmeriti, regulacijski zamik (razmere se spremenijo, preden je nova cena odobrena), pritisk podjetij na regulatorja.
  - **Konkurenca za trg**: država natančno opiše storitev in jo zaupa ponudniku z najboljšimi pogoji; pogodbe morajo biti zelo podrobne.
  - **Protimonopolna zakonodaja**: prepoveduje dogovore o cenah in nastajanje monopolov, kjer bi tehnologija dopuščala več podjetij.
  - **Laissez faire**: država ne posega; izgube učinkovitosti ostanejo (manjše so, če podjetje cenovno diskriminira).
- Kako prebereš nalogo: »najmanjša mrtva izguba« pomeni P = MC, »normalen donos na kapital« pa P = AC.
- Skica: D, MR, padajoči ATC nad vodoravnim MC. Neregulirano: MR = MC. P = MC: presečišče D in MC, izguba je pravokotnik med ATC in P pri tej količini. P = AC: presečišče D in ATC, dobiček 0.

> **Zgled (naravni monopol).** P = 100 − Q, TC = 900 + 10Q. Brez regulacije: MR = 100 − 2Q = 10 → Q = 45, P = 55, dobiček = 45 · 45 − 900 = 1.125. P = MC: Q = 90, P = 10, izguba = FC = 900. P = AC: 100 − Q = 10 + 900/Q → Q² − 90Q + 900 = 0 → Q = 78,54, P = 21,46 (vzamemo večjo rešitev, ki da nižjo ceno in večjo količino).

### Cenovna diskriminacija
- Prodaja istega blaga po različnih cenah, ki niso posledica razlik v stroških. Razlog: različni kupci so za isto blago pripravljeni plačati različno, en kupec pa različno za različne enote.
- Pogoji: tržna moč, sposobnost razvrstiti kupce in **preprečena preprodaja** (zato je pogosta pri storitvah).
- **Prva stopnja (popolna)**: vsaka enota gre po najvišji ceni, ki jo je kupec pripravljen plačati. Povpraševanje postane krivulja MR, količina je enaka konkurenčni (D = MC), potrošnikov presežek je 0, mrtve izgube ni, ves presežek dobi podjetje.
- **Druga stopnja**: podjetje ve, da so na trgu različni kupci, a jih ne prepozna; ponudi meni paketov ali količinske popuste in kupci se razvrstijo sami.
- **Tretja stopnja**: podjetje loči skupine po vidnih lastnostih (starost, status, kraj). Pogoj: MR₁ = MR₂ = MC; višjo ceno dobi skupina z manj elastičnim povpraševanjem.
- Posledice: večji prihodek pri vsaki količini, večji obseg proizvodnje kot pri eni ceni, potrošniki izgubijo presežek (vprašanje učinkovitosti in vprašanje razdelitve sta ločeni). Diskriminacija lahko omogoči proizvodnjo tudi, ko je D povsod pod ATC.

> **Zgled (diskriminacija tretje stopnje).** Trg X: P = 80 − Q, trg Y: P = 50 − 0,5Q, MC = 20. X: MR = 80 − 2Q = 20 → Q = 30, P = 50. Y: MR = 50 − Q = 20 → Q = 30, P = 35. Elastičnost v optimumu: na X −1,67, na Y −2,33 - višja cena je na manj elastičnem trgu.

### Davki in monopolist
- **Pavšalni davek** (fiksni znesek): MC in MR se ne spremenita, P in Q ostaneta, zmanjša se dobiček.
- **Davek na enoto** t: MC se zviša za t; pri linearnem povpraševanju in konstantnih MC cena zraste za t/2, količina pade.

### Tipične pasti
- Cena se odčita na D, ne na MR ali MC.
- MR = P(1 + 1/E) uporabljaj s predznakom (E je negativna).
- Pri mrtvi izgubi z naraščajočim MC je spodnje oglišče trikotnika MC(Q_M), ne konkurenčna cena.
- Prerazdelitev ni izguba družbe.
- Pri naravnem monopolu P = MC pomeni izgubo podjetja, P = AC pa ničelni ekonomski dobiček.

## 10 · Monopolistična konkurenca, oligopol, kartel

### Monopolistična konkurenca
- Značilnosti: veliko podjetij z razmeroma majhnim deležem, približno enaki stroški, **diferencirani proizvodi** (bližnji, a ne popolni substituti), prost vstop in izstop. Primeri: frizerji, restavracije, kozmetika, športna oprema, trgovine, ki se razlikujejo po lokaciji in storitvi.
- Zaradi diferenciacije ima vsako podjetje padajoče povpraševanje (nekaj monopolne moči), ki je bolj elastično od tržnega.
- **Kratki rok**: podjetje ravna kot monopolist - MR = MC, ceno odčita na svojem povpraševanju; ima lahko dobiček ali izgubo.
- **Dolgi rok**: dobiček privabi nove znamke, povpraševanje vsakega podjetja se premakne v levo in postane bolj elastično, dokler se le še dotika krivulje AC: P = AC, ekonomski dobiček 0. Pri izgubi poteka obratno (izstop).
- Neučinkovitost: P > MC (mrtva izguba) in **presežne zmogljivosti** - količina je levo od minimuma AC, povprečni stroški so višji od najnižjih. Ker je izguba majhna in kupci cenijo raznolikost, teh panog običajno ne regulirajo.
- Skica dolgega roka: padajoča D se dotika U-krivulje AC levo od njenega minimuma; pri isti količini MR seka MC. Ob njej nariši popolno konkurenco: vodoravna D se dotika AC v minimumu (P = MC = ACmin).

### Oligopol in vstopne ovire
- Malo podjetij, homogeni ali diferencirani proizvodi, otežen vstop; odločitve so **soodvisne** - vsako podjetje mora upoštevati odziv tekmecev. Obstoječa podjetja imajo zaradi ovir pogosto visoke dobičke.
- **Naravne ovire**: ekonomija obsega, patenti, dostop do tehnologije, stroški vzpostavitve blagovne znamke. **Strateške ovire**: dejanja obstoječih podjetij, ki odvrnejo vstop (grožnja z nizko ceno, presežne zmogljivosti).
- Druga strateška orodja: oglaševanje, diferenciacija in diverzifikacija, raziskave in razvoj, združitve in prevzemi.

### Cournotov model (konkurenca s količinami)
- Dve podjetji, homogen proizvod, količini izbereta hkrati; vsako vzame količino tekmeca kot dano, ceno določi trg: P = a − b · (q₁ + q₂).
- Postopek: dobiček π₁ = P · q₁ − TC₁ zapiši s q₁ in q₂ → odvod po q₁ = 0 → **krivulja reagiranja** q₁(q₂); enako za drugo podjetje; reši sistem dveh enačb.
- Linearno povpraševanje in konstantni MC: q₁ = (a − c₁ − b · q₂)/(2b). Ravnotežje: q₁ = (a − 2c₁ + c₂)/(3b), q₂ = (a − 2c₂ + c₁)/(3b); pri enakih MC je q = (a − c)/(3b).
- Cournotovo ravnotežje je **Nashevo**: presečišče krivulj reagiranja, kjer nihče ne želi spremeniti količine. Model je statičen (enkratna hkratna odločitev).
- Skica: q₁ na eni, q₂ na drugi osi. Krivulja reagiranja podjetja 1 se začne pri monopolni količini (odgovor na q₂ = 0) in doseže nič pri konkurenčni količini tekmeca. Krivulji se sekata v ravnotežju; dogovorne točke ležijo na premici, kjer je q₁ + q₂ enako monopolni količini.

> **Zgled (primerjava modelov).** P = 90 − Q, MC = 30 za obe podjetji. Cournot: q₁ = 30 − q₂/2 → q₁ = q₂ = 20, Q = 40, P = 50, dobiček vsakega 400. Kartel (monopol): MR = 90 − 2Q = 30 → Q = 30, P = 60, vsak proizvede 15 in zasluži 450. Stackelberg: vodja q₁ = 30, sledilec q₂ = 15, P = 45, dobička 450 in 225. Bertrand: P = MC = 30, Q = 60, dobiček 0.

### Stackelbergov model (vodja in sledilec)
- Vodilno podjetje izbere količino prvo, sledilec jo opazi in odgovori po svoji krivulji reagiranja.
- Vodja vstavi sledilčevo krivuljo reagiranja v svojo funkcijo dobička in jo maksimira po q₁. **Prednost prve poteze**: vodja proizvede več in zasluži več kot pri Cournotu, sledilec manj; skupna količina je večja, cena nižja.

### Bertrandov model (konkurenca s cenami, homogen proizvod)
- Podjetja hkrati postavijo cene, kupci kupijo pri cenejšem. Vsako ceno nad MC tekmec spodreže, zato je ravnotežje **P = MC** in dobiček 0 že pri dveh podjetjih (Bertrandov paradoks).
- Različni MC: podjetje z nižjim MC postavi ceno tik pod MC tekmeca (če je ta nižja od njegove monopolne cene) in pokrije ves trg.

> **Zgled (Bertrand z različnimi stroški).** Q = 100 − P, MC₁ = 6, MC₂ = 9. Podjetje 1 postavi ceno tik pod 9 in proda približno 91 enot; dobiček ≈ (9 − 6) · 91 = 273. Njegova monopolna cena (53) je višja, zato ga omejuje MC tekmeca.

### Cenovna konkurenca z diferenciranimi proizvodi
- Proizvoda sta bližnja, a ne popolna substituta, zato cena nad MC ne odžene vseh kupcev. Povpraševanje podjetja pada z lastno ceno in raste s ceno tekmeca (križna elastičnost je pozitivna).
- Postopek: π₁ = (P₁ − MC₁) · q₁(P₁, P₂) − FC → odvod po P₁ = 0 → krivulja reagiranja P₁(P₂), ki je **naraščajoča**. Presečišče obeh krivulj je Nashevo ravnotežje; fiksni stroški nanj ne vplivajo.
- Dogovorna cena (maksimum skupnega dobička) je višja od ravnotežne, a se vsakemu podjetju splača odstopiti - logika pripornikove dileme.

> **Zgled (diferencirani proizvodi).** q₁ = 60 − 2P₁ + P₂, q₂ = 60 − 2P₂ + P₁, MC = 6 pri obeh. Odvod (P₁ − 6)(60 − 2P₁ + P₂) po P₁: 72 − 4P₁ + P₂ = 0 → P₁ = (72 + P₂)/4. Simetrično P = 24, vsako podjetje proda 36 enot in zasluži 648. Pri dogovoru (P = 33) bi vsako zaslužilo 729.

### Lomljena krivulja povpraševanja (toge cene)
- Izhodišče: eksplicitni dogovori so prepovedani, implicitni so nestabilni, cenovnih vojn pa si nihče ne želi - zato se cene v oligopolu pogosto dolgo ne spremenijo, tudi ko se spremenijo stroški.
- Predpostavka: če podjetje ceno zniža, mu tekmeci sledijo (pod obstoječo ceno je povpraševanje manj elastično); če jo zviša, mu ne sledijo (nad njo je bolj elastično). D ima pri obstoječi ceni lom.
- MR ima pod lomom **navpično vrzel**. Dokler MC (tudi po spremembi stroškov) seka MR znotraj vrzeli, ostaneta cena in količina enaki.
- Slabost modela: pojasni, zakaj cena ostane, ne pa, kako je bila določena.

### Vodene cene in prevladujoče podjetje
- Vodene cene so implicitni dogovor: eno podjetje določi ceno, ostala ji sledijo. Tako se izognejo vprašanju, kakšna naj bo »prava« cena, ko se stroški in povpraševanje spreminjajo.
- Model prevladujočega podjetja: sledilci so cenovni prejemniki in ponujajo po svojih MC (ponudba S_F).
  - Korak 1: preostalo povpraševanje vodje D_L = D_trg − S_F (pri vsaki ceni vodoravna razlika).
  - Korak 2: vodja na D_L deluje kot monopolist: MR_L = MC_L → Q_L, ceno odčita na D_L.
  - Korak 3: sledilci pri tej ceni ponudijo Q_F; skupna količina Q_L + Q_F je enaka tržnemu povpraševanju pri tej ceni.
- Skica: D_trg in S_F; D_L doseže nič pri ceni, kjer S_F seka D_trg, in je položnejša od D_trg; pod njo MR_L, ki seka MC_L.

> **Zgled (prevladujoče podjetje).** D_trg: Q = 400 − 4P, sledilci S_F: Q = 4P, MC_L = 20. D_L: Q_L = 400 − 8P → P = 50 − Q_L/8, MR_L = 50 − Q_L/4 = 20 → Q_L = 120, P = 35. Sledilci ponudijo 140, skupaj 260, kar je ravno tržno povpraševanje pri P = 35.

### Kartel
- Člani se dogovorijo o cenah in količinah in skupaj delujejo kot monopolist (MR = MC za kartel kot celoto). Kartel pogosto ne združuje vseh proizvajalcev.
- Pogoja za uspeh: (1) dogovor o cenah in količinah, ki se ga članice držijo; (2) monopolna moč - neelastično povpraševanje in dovolj velik delež trga. Pri elastičnem povpraševanju dogovor malo prinese.
- Nestabilnost: pri kartelni ceni je P > MC vsake članice, zato se ji splača skrivaj prodati več. Dolgoročno sta povpraševanje in ponudba nečlanic bolj elastična, zato zelo visoke cene niso vzdržne.
- Kartel, ki ne zajema vseh proizvajalcev (npr. kartel proizvajalk nafte), se obnaša kot prevladujoče podjetje: povpraševanje po kartelu = tržno povpraševanje − ponudba nečlanic, nato MR = MC kartela, ceno odčita na povpraševanju po kartelu, nečlanice pa pri tej ceni ponudijo po svoji ponudbi. Na izpitu se pogosto zahteva skica tega postopka po korakih.
- Dogovori o cenah so v večini držav prepovedani (varstvo konkurence).

> **Zgled (kršenje kartela).** Pri P = 90 − Q in MC = 30 kartel proizvede 30 (vsak 15) in vsak zasluži 450. Če eno podjetje drži 15, je najboljši odgovor drugega q = (60 − 15)/2 = 22,5: cena pade na 52,5, kršitelj zasluži 506,25 namesto 450.

### Teorija iger
- Elementi igre: igralci, strategije (vse možne poteze), izplačila za vsako kombinacijo. Predpostavke: izplačila so znana in fiksna, igralci racionalni, pravila znana vsem.
- **Dominantna strategija**: najboljša ne glede na izbiro tekmeca.
- **Nashevo ravnotežje** (tudi ravnovesje): kombinacija strategij, v kateri je vsaka najboljši odgovor na drugo - nihče nima razloga enostransko spremeniti strategije. Če imata oba dominantno strategijo, je njun izid Nashevo ravnotežje; obratno ne velja.
- Igra ima lahko eno, več ali nobenega ravnotežja v čistih strategijah (npr. koordinacijska igra ima dve).
- **Pripornikova (zapornikova) dilema**: oba imata dominantno strategijo (izdaja), ravnotežje pa je za oba slabše od sodelovanja. Enaka logika: cenovna vojna, kršenje kartela, prekomerno oglaševanje.
- Postopek v matriki: za vsako strategijo tekmeca označi najboljše izplačilo vrstičnega igralca, nato za vsako vrstico najboljše izplačilo stolpčnega; polje z dvema oznakama je Nashevo ravnotežje.

> **Zgled (matrika).** Podjetji Sever (vrstice) in Jug (stolpci) izbirata Razširi ali Čakaj. Izplačila (Sever, Jug): Razširi/Razširi = 20, 15; Razširi/Čakaj = 35, 10; Čakaj/Razširi = 25, 30; Čakaj/Čakaj = 30, 20. Jug ima dominantno strategijo Razširi (15 > 10 in 30 > 20). Sever nima dominantne strategije (na Razširi odgovori s Čakaj, na Čakaj z Razširi), a ker ve, da bo Jug razširil, izbere Čakaj. Nashevo ravnotežje je (Čakaj, Razširi) z izplačiloma 25 in 30.

### Primerjava tržnih struktur
| Struktura | Število ponudnikov | Vstop | Proizvod | Cena in MC |
|---|---|---|---|---|
| Popolna konkurenca | veliko | prost | homogen | P = MC |
| Monopolistična konkurenca | veliko | prost | diferenciran | P > MC, dolgoročno dobiček 0 |
| Oligopol | malo | otežen | homogen ali diferenciran | odvisno od modela (Bertrand P = MC, Cournot P > MC) |
| Monopol | eden | zelo otežen | brez bližnjih substitutov | P > MC, največji pribitek |

### Tipične pasti
- Krivulja reagiranja: odvajaj dobiček po svoji količini (ali ceni), tekmečevo spremenljivko drži stalno.
- Pri Cournotu z različnimi MC ravnotežje ni simetrično - ne računaj s povprečnim MC.
- Pri vodenih cenah se cena odčita na preostalem povpraševanju D_L, ne na tržnem.
- Nashevo ravnotežje ni nujno najboljši izid za igralce; dominantna strategija ni pogoj za ravnotežje.

## 11 · Trg dela

### Trgi proizvodnih dejavnikov - pregled
- Na trgu dejavnikov so vloge obrnjene: podjetja povprašujejo, gospodinjstva (delavci) ponujajo. Cena dela je **mezda** (plača) w.
- Možne kombinacije: popolna konkurenca na trgu dela ali nepopolna (monopson - en kupec dela; monopol na strani ponudbe - sindikat; bilateralni monopol - oba), vsaka v kombinaciji s popolno konkurenco ali monopolom na trgu proizvodov.
- Povpraševanje po dejavnikih je **izvedeno**: podjetje najame delo zaradi proizvodov, ki jih proda. Krivulje povpraševanja po dejavnikih so padajoče (padajoči mejni proizvod).

### Povpraševanje podjetja po delu
- Kratki rok: kapital je dan, proizvodnjo lahko poveča le z dodatnim delom. Vprašanje je, ali se dodatni delavec izplača.
- **MRP_L = MR · MPL** (mejni prihodek proizvoda dela): koliko prihodka prinese dodatni delavec. Na konkurenčnem trgu proizvodov je MR = P, zato **VMP_L = P · MPL** (vrednost mejnega proizvoda dela).
- Pravilo: delavca zaposli, če je MRP_L večji od izdatka zanj. Optimum: **MRP_L = ME** (mejni izdatek za delo). Na konkurenčnem trgu dela je ME = w, zato MRP_L = w.
- Monopolist na trgu proizvodov ima MR < P, zato je njegova krivulja MRP_L pod VMP_L in pri isti mezdi zaposli manj.
- Krivulja MRP_L (padajoči del) je krivulja povpraševanja podjetja po delu.

> **Zgled (optimalno število delavcev).** Q = 10 · L^0,5 (kapital stalen), P = 6 EUR, w = 15 EUR. MPL = 5 · L^−0,5, VMP_L = 30/√L. Pogoj 30/√L = 15 → √L = 2 → L = 4. Krivulja povpraševanja po delu: L = 900/w².

### Tržno povpraševanje po delu
- Najprej povpraševanje posamezne panoge, nato vsota vseh panog, ki uporabljajo to vrsto dela.
- Ni preprosta vodoravna vsota MRP_L podjetij pri dani ceni: ko mezda pade, vsa podjetja zaposlijo in proizvedejo več, cena proizvoda pade in krivulje MRP_L se pomaknejo navzdol. Panožna krivulja je zato **manj elastična** od vsote.

### Ponudba dela in izdatki podjetja
- Za posamezno podjetje je krivulja ponudbe dela hkrati krivulja **povprečnih izdatkov AE** (mezda, ki jo plača vsakemu delavcu). Krivulja **mejnih izdatkov ME** pove, za koliko se celotni izdatek (w · L) poveča z dodatnim delavcem.
- Konkurenčni trg dela: podjetje je cenovni prejemnik, AE = ME = w sta vodoravni premici.
- Tržna ponudba dela je običajno naraščajoča: dodatno delo je mogoče pridobiti le ob višji mezdi.

### Individualna ponudba dela: učinek substitucije in dohodka
- Delavec izbira med delom (dohodkom) in prostim časom; mezda je cena prostega časa (oportunitetni strošek ure počitka).
- Višja mezda:
  - **učinek substitucije**: prosti čas je dražji → manj prostega časa, **več dela**;
  - **učinek dohodka**: delavec je bogatejši; če je prosti čas normalna dobrina, »kupi« več prostega časa → **manj dela**.
- Pri nizkih mezdah navadno prevlada učinek substitucije (krivulja ponudbe narašča), pri visokih lahko prevlada učinek dohodka - **nazaj zavita krivulja ponudbe dela** (višja mezda, manj ur).
- Skica: mezda na navpični, ure dela na vodoravni osi; krivulja najprej gre desno navzgor, nad določeno mezdo se zavije nazaj v levo.

### Ekonomska renta
- **Ekonomska renta** = plačilo za dejavnik minus najmanjši izdatek, za katerega bi bil dejavnik še ponujen. Na sliki: lik nad krivuljo ponudbe in pod ravnotežno mezdo, od 0 do L*.
- Popolnoma elastična (vodoravna) ponudba: renta 0. Popolnoma neelastična (navpična, npr. zemlja): celotno plačilo je renta.

> **Zgled (ekonomska renta).** D: w = 200 − 2L, S: w = 20 + L. Ravnotežje: 200 − 2L = 20 + L → L = 60, w = 80. Renta = ½ · (80 − 20) · 60 = 1.800; skupno plačilo je 4.800.

### Monopson
- En sam kupec dela (edini delodajalec v kraju). Sooča se z naraščajočo tržno ponudbo dela (= AE); za dodatnega delavca mora dvigniti mezdo vsem, zato je **ME > AE**. Pri linearni ponudbi w = a + bL je celotni izdatek (a + bL) · L in **ME = a + 2bL**.
- Optimum: **ME = MRP_L** → L_M; mezdo odčitaš na **ponudbi dela** (ne na MRP_L!).
- Posledica: manj zaposlenih in nižja mezda kot na konkurenčnem trgu (D = S), mrtva izguba je trikotnik med MRP_L in ponudbo od L_M do L_K.
- Skica: padajoča D = MRP_L, naraščajoča S = AE, nad njo strmejša ME. Iz presečišča ME in MRP_L spusti navpičnico do osi L in odčitaj mezdo na S (spodaj).

> **Zgled (monopson).** S: w = 10 + L, MRP_L = 130 − 2L. ME = 10 + 2L = 130 − 2L → L = 30, mezda na ponudbi w = 40. Konkurenčno: 10 + L = 130 − 2L → L = 40, w = 50. Mrtva izguba = ½ · (MRP_L(30) − 40) · 10 = ½ · 30 · 10 = 150.

### Minimalna mezda
- **Konkurenčni trg dela**: minimalna mezda nad ravnotežno zmanjša zaposlenost (podjetja se premaknejo po povpraševanju), več ljudi želi delati - nastane brezposelnost.
- **Monopson**: minimalna mezda med monopsonsko (w_M) in konkurenčno mezdo (w_K) naredi ME vodoraven na njeni višini do ponudbe dela. Monopsonist z manjšo zaposlitvijo ne prihrani več pri mezdi, zato zaposli več: **mezda in zaposlenost se povečata**. Največja zaposlenost je pri minimalni mezdi, enaki w_K; previsoka minimalna mezda spet zmanjša zaposlenost.
- Dejanske zneske minimalne plače določa zakonodaja in se spreminjajo; za izpit je pomemben mehanizem.

> **Zgled (minimalna mezda pri monopsonu).** Pri S: w = 10 + L in MRP_L = 130 − 2L monopsonist brez predpisa zaposli 30 po 40 EUR. Z minimalno mezdo 46 EUR je ponudba pri tej mezdi 36 delavcev, MRP_L(36) = 58 > 46, zato zaposli 36 - več kot prej.

### Sindikat (monopol na strani ponudbe dela)
- Sindikat obravnava povpraševanje po delu D_L kot »povpraševanje po svojem proizvodu« in iz njega izpelje mejni prihodek MR_L (pri D_L: w = a − bL je MR_L = a − 2bL). Mezdo vedno odčita na **D_L**.
- Trije možni cilji:
  - **največja ekonomska renta**: MR_L = S_L - najmanj zaposlenih, najvišja mezda;
  - **največje skupno plačilo** (w · L): MR_L = 0;
  - **največja zaposlenost**: D_L = S_L - konkurenčni izid.
- **Dvosektorski model**: sindikat zviša mezdo v svoji panogi, zaposlenost tam pade; odvečni delavci povečajo ponudbo v panogi brez sindikata in tam mezda pade.

> **Zgled (trije cilji sindikata).** D_L: w = 200 − 2L, S_L: w = 20 + L, MR_L = 200 − 4L. Renta: 200 − 4L = 20 + L → L = 36, w = 128. Skupno plačilo: MR_L = 0 → L = 50, w = 100. Zaposlenost: L = 60, w = 80. Skupna plačila: 4.608, 5.000 in 4.800.

### Bilateralni monopol
- Monopsonist (edini delodajalec) se pogaja s sindikatom (edinim ponudnikom dela).
- Podjetje želi mezdo, ki jo določa ME = MRP_L (odčitano na ponudbi); sindikat želi svojo mezdo (npr. pri največji renti MR_L = S_L, odčitano na povpraševanju).
- Izid leži **med obema mezdama**; natančno ga določi pogajalska moč, iz krivulj ga ne moremo izračunati.

> **Zgled (bilateralni monopol).** Povpraševanje MRP_L: w = 200 − 2L, ponudba w = 20 + L. Monopsonist: ME = 20 + 2L = 200 − 2L → L = 45, želena mezda 65. Sindikat (največja renta) želi 128. Mezda bo med 65 in 128 EUR.

### Tipične pasti
- Na konkurenčnem trgu proizvodov uporabi P · MPL, pri monopolu MR · MPL; ne pozabi pomnožiti z MPL.
- Monopsonist mezdo odčita na ponudbi, sindikat na povpraševanju.
- Renta je nad ponudbo, ne pod njo; lik pod ponudbo so najmanjši potrebni izdatki.
- Nazaj zavita ponudba pomeni, da je prevladal učinek dohodka - ne da je prosti čas inferioren.
`;

module.exports = {
  NOTES_IZPIT: IZPIT,
  NADOMESTI: {
    NOTES_IZPIT: {
      'Kako poteka izpit': ['Kako poteka kolokvij'],
      '9 · Monopol': ['9 · Monopol'],
      '10 · Monopolistična konkurenca, oligopol, kartel': ['10 · Monopolistična konkurenca, oligopol, kartel'],
      '11 · Trg dela': ['11 · Trg dela'],
    },
  },
};
