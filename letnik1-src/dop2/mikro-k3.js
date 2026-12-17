/* Mikroekonomija 1 - blok K3 (samo izpit): monopol, monopolistična konkurenca in oligopol, trg dela.
   Vsi scenariji, podjetja in števila so izmišljeni; rešitve računskih nalog so preračunane v preveri.js. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* =============================== 9 · Monopol =============================== */
const monopolTeorija = [
  Q('i33a34386f2', 'Kateri od naštetih NI vzrok za nastanek monopola oziroma vir monopolne moči?', [
    'Izključni nadzor nad ključno surovino ali lokacijo',
    'Patent, ki za omejen čas varuje izum podjetja',
    'Veliko bližnjih substitutov za proizvod podjetja',
    'Ekonomija obsega na celotnem obsegu tržnega povpraševanja'], 2,
    'Monopol nastane zaradi nadzora nad ključnimi dejavniki, ekonomije obsega (naravni monopol), patentov in državnih licenc. Bližnji substituti monopolno moč zmanjšujejo: čim večja je križna elastičnost z najbližjim substitutom, tem manj je podjetje monopolist.'),
  Q('i41db961870', 'Katera trditev o Lernerjevem indeksu L = (P − MC)/P drži?', [
    'Pri popolni konkurenci je enak 0, ker je P = MC',
    'Pri vsakem monopolistu je enak natanko 1',
    'Večji je, čim bolj elastično je povpraševanje po proizvodu',
    'Enak je tržnemu deležu največjega podjetja'], 0,
    'L meri relativni pribitek cene nad MC: pri P = MC je 0, z monopolno močjo raste proti 1. V optimumu je L = −1/E, zato je pri bolj elastičnem povpraševanju manjši. Praktična slabost: MC je težko izmeriti.'),
  Q('i28d219d286', 'Koeficient koncentracije štirih največjih podjetij v panogi znaša 85 %. Kaj lahko sklepamo?', [
    'Panoga deluje kot monopol, zato so cene zagotovo nad MC',
    'Vsako od štirih podjetij ima natanko 21,25 % prodaje celotne panoge',
    'Lernerjev indeks monopolne moči v tej panogi znaša 0,85',
    'Štiri podjetja imajo 85 % prodaje, kar kaže le možno tržno moč'], 3,
    'Koeficient koncentracije pove delež prodaje največjih podjetij. Visoka koncentracija je potreben, ne pa zadosten pogoj za izvajanje monopolne moči - o dejanski moči nič ne pove (npr. ob grožnji vstopa novih podjetij).'),
  Q('i6b1cfe08dd', 'Zakaj je Herfindahl-Hirschmanov indeks (HHI) natančnejše merilo koncentracije kot koeficient koncentracije?', [
    'Ker poleg tržnih deležev upošteva tudi stroške, cene in dobičke podjetij',
    'Ker zajame vsa podjetja in z kvadriranjem da večjim deležem večjo težo',
    'Ker je vedno manjši od 100 in ga je zato lažje primerjati',
    'Ker upošteva samo največje podjetje, ki določa ceno'], 1,
    'HHI je vsota kvadratov tržnih deležev (v %) vseh podjetij. Enak koeficient koncentracije lahko skriva enake ali zelo neenake deleže; HHI to razliko zazna. Razpon: od blizu 0 (razdrobljen trg) do 10.000 (monopol).'),
  Q('id1ff9d07d6', 'Konkurenčna panoga se spremeni v monopol, stroški ostanejo enaki. Kaj predstavlja pravokotnik med monopolno in konkurenčno ceno nad monopolno količino?', [
    'Mrtvo izgubo družbene blaginje zaradi monopola',
    'Del presežka proizvajalca, ki ga monopolist izgubi',
    'Prerazdelitev presežka od potrošnikov k monopolistu',
    'Fiksne stroške, ki jih pokrije višja monopolna cena'], 2,
    'Ta pravokotnik potrošniki izgubijo, monopolist pa ga pridobi - za družbo kot celoto je to le prerazdelitev. Izguba za družbo je samo mrtva izguba: lik med povpraševanjem in MC od monopolne do konkurenčne količine.'),
  Q('iec1c947a73', 'Pri katerem načinu uravnavanja naravnega monopola država natančno opiše storitev in jo zaupa ponudniku, ki ponudi najboljše pogoje?', [
    'Podržavljanje podjetja s ceno P = MC',
    'Reguliranje stopnje donosa na vloženi kapital',
    'Politika laissez faire (brez posega)',
    'Konkurenca med možnimi izvajalci storitve'], 3,
    'Država ima pet možnosti: podržavljanje (P = MC, izgubo krije država), reguliranje stopnje donosa (približno P = AC), konkurenca za pravico izvajanja (razpis), protimonopolna zakonodaja in laissez faire. Slabost razpisa: pogodba mora biti tako podrobna, da je skoraj enaka neposredni regulaciji.'),
  Q('if431a14eae', 'Kaj je regulacijski zamik pri reguliranju stopnje donosa?', [
    'Čas med spremembo razmer in odobritvijo nove regulirane cene',
    'Razlika med regulirano ceno in mejnimi stroški podjetja',
    'Obdobje, ko je regulirano podjetje oproščeno davka na dobiček',
    'Zamuda pri vstopu novih podjetij na reguliran trg'], 0,
    'Poročila in postopki odobritve trajajo, razmere na trgu pa se medtem spremenijo, zato dovoljeni »pošten« donos v resnici ni dosežen. Drugi težavi: vrednost kapitala je težko izmeriti, podjetja pa pritiskajo na regulatorja za višje cene.'),
  Q('i413d8f143e', 'Pražarna prodaja 250-gramsko vrečko kave po 5 EUR, kilogramsko pa po 16 EUR; vsak kupec sam izbere velikost. Za katero vrsto cenovne diskriminacije gre?', [
    'Prve stopnje (popolna diskriminacija)',
    'Druge stopnje',
    'Tretje stopnje',
    'Ne gre za diskriminacijo, ker sta pakiranji različni'], 1,
    'Pri drugi stopnji podjetje kupcev ne zna razvrstiti po vidnih lastnostih, zato ponudi več paketov ali količinske popuste in kupci se razvrstijo sami. Tretja stopnja loči kupce po prepoznavnih skupinah (študenti, upokojenci), prva vsakemu zaračuna njegovo največjo pripravljenost plačati.'),
  Q('i53cf609aa4', 'Brez česa cenovna diskriminacija ne more delovati?', [
    'Brez konstantnih mejnih stroškov podjetja',
    'Brez enake elastičnosti povpraševanja v vseh skupinah kupcev',
    'Brez preprečene preprodaje med kupci z različnimi cenami',
    'Brez posebnega državnega dovoljenja za vsako ceno'], 2,
    'Če bi kupci s popustom blago preprodali tistim, ki plačajo več, bi se cene izenačile. Zato je diskriminacija pogosta pri storitvah, ki jih ni mogoče preprodati. Različne elastičnosti so razlog za diskriminacijo, ne ovira.'),
  Q('i86eb60b5f4', 'Monopolist z enakimi mejnimi stroški prodaja na dveh ločenih trgih in diskriminira tretje stopnje. Kje postavi višjo ceno?', [
    'Na trgu z bolj elastičnim povpraševanjem',
    'Na trgu z večjim številom kupcev',
    'Na obeh trgih postavi enako ceno',
    'Na trgu z manj elastičnim povpraševanjem'], 3,
    'Optimum je MR₁ = MR₂ = MC. Ker je MR = P(1 + 1/E), mora biti cena višja tam, kjer je elastičnost po absolutni vrednosti manjša, torej na manj elastičnem trgu.'),
  Q('i095fe284cb', 'Krivulja povpraševanja leži pri vsaki količini pod krivuljo povprečnih celotnih stroškov (ATC). Kaj velja za monopolista?', [
    'Pri eni ceni ima izgubo, s popolno diskriminacijo pa lahko doseže dobiček',
    'Stroškov ne more pokriti ne pri eni ceni ne s katero koli cenovno diskriminacijo',
    'Pri eni ceni ima dobiček, če proizvaja tam, kjer je MR = MC',
    'Mora povečevati količino, dokler cena ne doseže ATC'], 0,
    'Pri eni ceni je P < ATC pri vsaki količini, zato je dobiček negativen. Popolna diskriminacija pobere vso površino pod povpraševanjem; če je ta večja od celotnih stroškov, postane proizvodnja donosna.'),
  Q('iada2de2d7b', 'Država monopolistu naloži pavšalni davek (fiksen znesek, neodvisen od prodane količine). Kaj se zgodi?', [
    'Cena se zviša za celoten znesek davka',
    'Cena in količina se ne spremenita, zmanjša se le dobiček',
    'Količina se zmanjša, ker davek zviša mejne stroške vsake enote',
    'Cena se zviša za polovico davka, količina pade'], 1,
    'Pavšalni davek deluje kot fiksni strošek: MC in MR se ne spremenita, zato ostane optimum MR = MC enak. Davek na enoto pa zviša MC, s tem ceno, in zmanjša količino.'),
];

const monopolRac = [
  Q('i97fc3b3f73', 'Podjetje Termika je edini proizvajalec toplotnih črpalk v regiji. Povpraševanje je P = 240 − 3Q, celotni stroški pa TC = 150 + 2Q² (Q v kosih na mesec, P in TC v EUR). Kolikšen je največji mesečni dobiček?', [
    '2.880', '1.302', '2.730', '4.032'], 2,
    'MC = 4Q, MR = 240 − 6Q. MR = MC → Q = 24, P = 168. Dobiček = 168 · 24 − (150 + 2 · 576) = 4.032 − 1.302 = 2.730. Rezultat 2.880 dobiš, če pozabiš fiksne stroške.'),
  Q('i1a3742910c', 'Monopolist Lumina proizvaja svetilke. Povpraševanje je P = 150 − 2Q, celotni stroški TC = 80 + Q² (Q v tisoč kosih, P v EUR, presežki v tisoč EUR). Kolikšna je mrtva izguba v primerjavi s konkurenčnim izidom P = MC?', [
    '625', '312,5', '156,25', '468,75'], 1,
    'MC = 2Q, MR = 150 − 4Q = 2Q → Q = 25, P = 100, MC(25) = 50. Konkurenčno: 150 − 2Q = 2Q → Q = 37,5. Mrtva izguba = ½ · (100 − 50) · (37,5 − 25) = 312,5. Spodnja stranica trikotnika je MC pri monopolni količini, ne konkurenčna cena (to bi dalo 156,25).'),
  Q('ia24a7a4d18', 'Kamnolom Breg je edini dobavitelj okrasnega kamna. Povpraševanje je P = 90 − Q (Q v tonah, P v EUR na tono), mejni stroški so stalni, MC = 18 EUR. Kolikšen je Lernerjev indeks v optimumu?', [
    '0,33', '2,00', '1,50', '0,67'], 3,
    'MR = 90 − 2Q = 18 → Q = 36, P = 54. L = (54 − 18)/54 = 0,67. Vrednost 0,33 je MC/P, 2,00 pribitek glede na MC, 1,50 pa P/(P − MC).'),
  Q('i8e381c312d', 'Monopolist Aroma prodaja kavne kapsule po 0,80 EUR za kos, mejni stroški kapsule so 0,60 EUR. Kolikšna je cenovna elastičnost povpraševanja v njegovem optimumu, če maksimira dobiček?', [
    '−4', '−0,25', '−1,33', '−3'], 0,
    'Lernerjev indeks L = (0,80 − 0,60)/0,80 = 0,25 = −1/E → E = −4. Vrednost −0,25 je Lernerjev indeks s predznakom, −1,33 pa razmerje −P/MC.'),
  Q('i5923753b51', 'V panogi deluje šest podjetij s tržnimi deleži 30 %, 25 %, 20 %, 10 %, 10 % in 5 %. Koliko znaša Herfindahl-Hirschmanov indeks (HHI)?', [
    '2.025', '2.150', '1.667', '85'], 1,
    'HHI = 30² + 25² + 20² + 10² + 10² + 5² = 900 + 625 + 400 + 100 + 100 + 25 = 2.150. Samo štiri največja podjetja dajo 2.025, 85 je koeficient koncentracije štirih največjih, 1.667 pa HHI šestih enakih podjetij.'),
  Q('ia49b68e395', 'Na trgu gradbenih profilov se združita podjetji s tržnima deležema 15 % in 12 %, deleži drugih podjetij ostanejo enaki. Za koliko se zviša HHI?', [
    '729', '27', '360', '180'], 2,
    'Pred združitvijo prispevata 15² + 12² = 369, po njej 27² = 729. HHI zraste za 729 − 369 = 360 = 2 · 15 · 12. Vrednost 729 je prispevek novega podjetja, ne sprememba.'),
  Q('ic3c26c4ca1', 'Vodovod Bistrica je naravni monopol: povpraševanje je P = 120 − 0,5Q, celotni stroški TC = 2.000 + 20Q (Q v tisoč m³ vode na mesec, P v EUR na tisoč m³). Regulator postavi ceno na raven povprečnih stroškov (P = AC, večja od obeh količin). Kolikšna je regulirana cena?', [
    '20', '70', '108,73', '31,27'], 3,
    'P = AC: 120 − 0,5Q = 20 + 2.000/Q → 0,5Q² − 100Q + 2.000 = 0 → Q = 177,46 (večja rešitev), P = 120 − 88,73 = 31,27. Cena 20 je P = MC (izguba), 70 neregulirani monopol, 108,73 pa manjša rešitev enačbe.'),
  Q('i30fd01bec6', 'Monopolist Pekarna Zlatica ima povpraševanje P = 200 − 4Q (Q v kosih, P v EUR) in stalne mejne stroške MC = 20 EUR. Država uvede davek 16 EUR na prodano enoto. Za koliko EUR se zviša cena?', [
    '8', '16', '0', '4'], 0,
    'Brez davka: MR = 200 − 8Q = 20 → Q = 22,5, P = 110. Z davkom je MC = 36: Q = 20,5, P = 118. Cena zraste za 8 - pri linearnem povpraševanju in konstantnih MC za polovico davka. Nespremenjena cena (0) velja za pavšalni davek.'),
  Q('ia3b122349c', 'Termalno kopališče Vrelec loči dva trga vstopnic: odrasle (Q_A = 100 − 2P_A) in študente (Q_S = 120 − 4P_S), kjer je Q število vstopnic na dan, P cena v EUR; mejni strošek obiska je 10 EUR. Kateri ceni postavi pri cenovni diskriminaciji tretje stopnje?', [
    'P_A = 20, P_S = 30', 'P_A = 23,33, P_S = 23,33', 'P_A = 30, P_S = 30', 'P_A = 30, P_S = 20'], 3,
    'Odrasli: P_A = 50 − Q_A/2, MR = 50 − Q_A = 10 → Q_A = 40, P_A = 30. Študenti: P_S = 30 − Q_S/4, MR = 30 − Q_S/2 = 10 → Q_S = 40, P_S = 20. Višja cena je pri odraslih, kjer je povpraševanje manj elastično (−1,5 proti −2). Enotna cena 23,33 velja brez diskriminacije.'),
  Q('ic52b28ba21', 'Glasbena šola Arpeggio je edina na podeželju. Povpraševanje po urah pouka je P = 60 − Q (Q v urah na teden, P v EUR na uro), mejni stroški so MC = 12 EUR, fiksni stroški 300 EUR na teden. Kolikšen je tedenski dobiček, če šola popolno cenovno diskriminira?', [
    '276', '852', '1.152', '1.428'], 1,
    'Pri popolni diskriminaciji prodaja do P = MC: Q = 48. Prihodek = površina pod povpraševanjem = 12 · 48 + ½ · 48 · 48 = 1.728. Dobiček = 1.728 − 576 − 300 = 852. Pri eni ceni (Q = 24, P = 36) bi bil le 276.'),
];

/* ============ 10 · Monopolistična konkurenca, oligopol, kartel (in teorija iger) ============ */
const oligopolTeorija = [
  Q('if94b8fdaaf', 'Podjetje v monopolistični konkurenci ima kratkoročno ekonomski dobiček. Kaj se zgodi s povpraševanjem po njegovem proizvodu, ko v panogo vstopijo nova podjetja?', [
    'Premakne se v desno, ker panoga kot celota raste',
    'Premakne se v levo in postane bolj elastično',
    'Ostane enako, spremeni se le krivulja povprečnih stroškov',
    'Postane vodoravno, enako kot pri popolni konkurenci'], 1,
    'Nove znamke odvzamejo del kupcev (premik v levo), več bližnjih substitutov pa poveča elastičnost. Vstopanje se ustavi, ko se povpraševanje podjetja le še dotika krivulje AC: P = AC, ekonomski dobiček je 0.'),
  Q('i0e22ee073c', 'Kaj pomenijo presežne zmogljivosti v dolgoročnem ravnotežju monopolistične konkurence?', [
    'Podjetje proizvaja več, kot je količina pri minimumu AC',
    'Podjetje ima zaloge, ki jih po dani ceni ne more prodati',
    'Podjetje proizvaja manj, kot je količina pri minimumu AC',
    'Podjetje ima kapital, ki ga dolgoročno ne more prodati'], 2,
    'Padajoče povpraševanje se dotika krivulje AC levo od njenega minimuma, zato je količina manjša od količine pri ACmin in AC je višji od najnižjega. Skupaj s P > MC je to vir neučinkovitosti, ki pa je majhna in je v praksi zaradi raznolikosti ponudbe ne regulirajo.'),
  Q('i718da624ad', 'Katera od naštetih vstopnih ovir v oligopolu je strateška (in ne naravna)?', [
    'Ekonomija obsega, ki jo omogoča velika tovarna',
    'Patentna zaščita, ki varuje ključno tehnologijo',
    'Visoki stroški za oblikovanje blagovne znamke',
    'Grožnja obstoječega podjetja z nizko ceno ob vstopu'], 3,
    'Naravne ovire izhajajo iz tehnologije in trga: ekonomija obsega, patenti, dostop do tehnologije, stroški blagovne znamke. Strateške ovire obstoječe podjetje ustvari namenoma, npr. z verodostojno grožnjo cenovne vojne ali s presežnimi zmogljivostmi.'),
  Q('if4d9b99e8f', 'Dve podjetji z enakimi konstantnimi mejnimi stroški prodajata homogen proizvod in hkrati postavita ceno (Bertrandov model). Kakšen je izid?', [
    'Cena je enaka MC, dobiček obeh podjetij je 0',
    'Cena je enaka monopolni, dobiček si razdelita na pol',
    'Cena je med MC in monopolno, enako kot pri Cournotu',
    'Ravnotežja ni, ker cene ves čas nihajo navzgor in navzdol'], 0,
    'Ker so proizvodi homogeni, vsi kupci kupijo pri cenejšem; vsako ceno nad MC tekmec spodreže za malenkost. Edino Nashevo ravnotežje je P = MC - že dve podjetji dasta konkurenčni izid.'),
  Q('i55262f8fe1', 'Kje na sliki krivulj reagiranja (količina podjetja 1 na eni, količina podjetja 2 na drugi osi) leži Cournotovo ravnotežje?', [
    'Kjer krivulja reagiranja seka os, na kateri je tekmečeva količina 0',
    'Na presečišču krivulj reagiranja obeh podjetij',
    'Na premici dogovora, kjer je skupna količina enaka monopolni',
    'Tam, kjer je naklon obeh krivulj reagiranja enak −1'], 1,
    'Krivulja reagiranja pove najboljšo količino podjetja pri vsaki količini tekmeca. Na presečišču je vsaka količina najboljši odgovor na drugo - to je Nashevo ravnotežje, zato nobeno podjetje ne želi enostransko spremeniti količine.'),
  Q('i2b711566b4', 'Tržno povpraševanje je linearno, mejni stroški vseh podjetij so enaki in konstantni. Kako so razvrščene skupne količine na trgu v posameznih modelih?', [
    'Cournot < kartel < Bertrand < Stackelberg',
    'Kartel < Stackelberg < Cournot < Bertrand',
    'Kartel < Cournot < Stackelberg < Bertrand',
    'Bertrand < Cournot < Stackelberg < kartel'], 2,
    'Kartel deluje kot monopolist (najmanjša količina), Cournot da več, pri Stackelbergu vodilno podjetje proizvede še več, Bertrand s homogenim proizvodom pa doseže konkurenčno količino (P = MC). Cene so razvrščene obratno.'),
  Q('ie39ce4208e', 'Zakaj so cene pri modelu lomljene krivulje povpraševanja toge?', [
    'Ker država v oligopolnih panogah praviloma predpiše najvišjo ceno',
    'Ker tekmeci sledijo vsakemu dvigu cene, znižanju cene pa ne sledijo',
    'Ker so mejni stroški vseh podjetij v panogi konstantni in enaki',
    'Ker ima MR pri obstoječi količini vrzel, v kateri premik MC ne spremeni optimuma'], 3,
    'Tekmeci sledijo znižanju cene (pod lomom je povpraševanje manj elastično), dvigu pa ne (nad lomom bolj elastično). Na lomu ima MR navpično vrzel; dokler MC seka MR znotraj nje, ostaneta cena in količina enaki, tudi če se stroški spremenijo.'),
  Q('i813c69f38b', 'Kako se v modelu vodenih cen (vodilno podjetje in sledilci) obnašajo sledilci?', [
    'Ceno vodilnega podjetja vzamejo kot dano in proizvajajo, kjer je P = MC',
    'Izberejo količino, pri kateri je njihov MR = MC na preostalem povpraševanju',
    'Postavijo ceno malenkost pod ceno vodilnega podjetja in pridobijo trg',
    'Vedno proizvedejo natanko polovico količine vodilnega podjetja'], 0,
    'Sledilci se obnašajo kot popolni konkurenti, zato je njihova ponudba vsota njihovih krivulj MC. Vodilno podjetje od tržnega povpraševanja odšteje ponudbo sledilcev, na tem preostalem povpraševanju izbere MR = MC in postavi ceno.'),
  Q('i95cef0f08d', 'Zakaj so karteli pogosto nestabilni?', [
    'Ker je kartelna cena praviloma nižja od mejnih stroškov članic',
    'Ker vsaka članica pri kartelni ceni z dodatno prodajo poveča svoj dobiček',
    'Ker kartel kot celota ne more vplivati na tržno ceno in prodano količino',
    'Ker morajo imeti vse članice kartela povsem enake mejne in fiksne stroške'], 1,
    'Kartelna cena je visoko nad mejnimi stroški posamezne članice; če druge držijo kvoto, prinese vsaka skrivaj prodana enota dodaten dobiček. Ker tako razmišljajo vse, dogovor razpada - podobno kot v pripornikovi dilemi. Za uspeh kartela sta potrebna dogovor o cenah in količinah ter monopolna moč (neelastično povpraševanje).'),
  Q('ie0dedb4b4e', 'Katera trditev opisuje pripornikovo (zapornikovo) dilemo?', [
    'Igralca nimata dominantne strategije, zato ravnotežja ni',
    'Sodelovanje je Nashevo ravnotežje, ker je skupni izid največji',
    'Dominantni strategiji vodita v izid, slabši za oba od sodelovanja',
    'Samo en igralec ima dominantno strategijo, drugi pa mu sledi'], 2,
    'Vsakemu igralcu se splača »izdati« ne glede na drugega (dominantna strategija), zato je Nashevo ravnotežje izid, ki je za oba slabši od skupnega sodelovanja. Enako logiko imata cenovna vojna v oligopolu in kršenje kartelnega dogovora.'),
  Q('i3b27f4333b', 'Zakaj vodilno podjetje v Stackelbergovem modelu proizvede več kot v Cournotovem?', [
    'Ker ima vodilno podjetje vedno nižje mejne stroške od sledilca',
    'Ker mu država kot prvemu na trgu dodeli večjo proizvodno kvoto',
    'Ker sledilec čaka in ne proizvaja ničesar, dokler ne vidi odločitve vodje',
    'Ker izbere prvo in ve, da bo sledilec odgovoril z manjšo količino'], 3,
    'Vodilno podjetje vstavi krivuljo reagiranja sledilca v svojo funkcijo dobička. Ker sledilec na večjo q₁ odgovori z manjšo q₂, se vodilnemu podjetju splača zavezati k večji količini (prednost prve poteze); sledilec ima manjšo količino in manjši dobiček.'),
  Q('ice3ac0cbfa', 'Kakšen naklon imajo krivulje reagiranja pri cenovni konkurenci z diferenciranimi proizvodi?', [
    'Pozitiven: višja cena tekmeca je razlog tudi za mojo višjo ceno',
    'Negativen: višja cena tekmeca zniža mojo optimalno prodajno ceno',
    'Ničeln: optimalna cena je neodvisna od cene tekmeca',
    'Navpičen: vsako podjetje postavi ceno enako svojemu MC'], 0,
    'Ko tekmec dvigne ceno, se povpraševanje po mojem proizvodu poveča (proizvoda sta substituta), zato je moja optimalna cena višja: krivulje reagiranja v cenah naraščajo. Pri Cournotu (količine) pa padajo - večja količina tekmeca pomeni manjšo mojo.'),
];

const oligopolRac = [
  Q('i7ca024a20e', 'Na trgu cementa delujeta podjetji Kamnit in Trdnjava, ki hkrati izbirata količino (Cournot). Povpraševanje je P = 130 − 2Q, kjer je Q = q₁ + q₂ v tisoč tonah, P cena v EUR na tono; mejni stroški obeh so 10 EUR. Kolikšni sta količina posameznega podjetja in tržna cena?', [
    'q = 15, P = 70', 'q = 20, P = 50', 'q = 30, P = 10', 'q = 40, P = 50'], 1,
    'Dobiček Kamnita: (130 − 2q₁ − 2q₂ − 10) · q₁ → krivulja reagiranja q₁ = 30 − q₂/2. Simetrično q₁ = q₂ = q → q = 20, Q = 40, P = 130 − 80 = 50. Možnost q = 15, P = 70 je kartelni izid.'),
  Q('i03cae721f1', 'Letalska prevoznika Alba (MC₁ = 20 EUR) in Boreal (MC₂ = 50 EUR) na isti progi hkrati izbirata število sedežev (Cournot). Povpraševanje je P = 200 − 2Q, kjer je Q skupno število sedežev na dan, P cena vozovnice v EUR. Koliko sedežev ponudi vsak?', [
    'q₁ = 27,5, q₂ = 27,5', 'q₁ = 20, q₂ = 35', 'q₁ = 35, q₂ = 20', 'q₁ = 45, q₂ = 37,5'], 2,
    'Krivulji reagiranja: q₁ = 45 − q₂/2 in q₂ = 37,5 − q₁/2. Rešitev: q₁ = 35, q₂ = 20, P = 200 − 110 = 90. Podjetje z nižjimi MC proizvede več. Vrednosti 45 in 37,5 sta le odseka krivulj reagiranja (odgovor na količino 0).'),
  Q('i96cdc6efdf', 'Podjetji Vitra in Zefir proizvajata enak izdelek; povpraševanje je P = 90 − Q, kjer je Q = q₁ + q₂ (v kosih), P cena v EUR, mejni stroški Vitre pa so MC₁ = 6 EUR. Katera je krivulja reagiranja Vitre v Cournotovem modelu?', [
    'q₁ = 84 − q₂', 'q₁ = 45 − 0,5q₂', 'q₁ = 42 − q₂', 'q₁ = 42 − 0,5q₂'], 3,
    'Dobiček (90 − q₁ − q₂ − 6) · q₁, odvod po q₁: 84 − 2q₁ − q₂ = 0 → q₁ = 42 − 0,5q₂. Brez deljenja z 2 dobiš 84 − q₂, ob pozabljenih MC pa 45 − 0,5q₂.'),
  Q('ia9b665321d', 'Proizvajalec vijakov Kovina izbere količino prvi, tekmec Matica jo opazi in nato izbere svojo (Stackelberg). Povpraševanje je P = 120 − Q (Q v tisoč škatlah, P v EUR na škatlo), mejni stroški obeh so 12 EUR. Kolikšna je tržna cena?', [
    '39', '48', '66', '12'], 0,
    'Matica: q₂ = (108 − q₁)/2. Kovina maksimira (120 − q₁ − q₂ − 12) · q₁ = (54 − q₁/2) · q₁ → q₁ = 54, q₂ = 27, P = 120 − 81 = 39. Cena 48 velja za Cournot, 66 za monopol (kartel), 12 za Bertranda.'),
  Q('iaa36e325b0', 'Pralnici Snežna (MC₁ = 8 EUR) in Bela (MC₂ = 11 EUR) ponujata povsem enako storitev in hkrati postavita ceno (Bertrand). Povpraševanje je Q = 90 − 2P (Q v pranjih na dan, P v EUR). Koliko približno dnevno zasluži Snežna v ravnotežju?', [
    '0', '204', '102', '684,5'], 1,
    'Snežna postavi ceno tik pod 11 EUR (nižje Bela ne more brez izgube) in pridobi ves trg: Q ≈ 90 − 22 = 68, dobiček ≈ (11 − 8) · 68 = 204. Njena monopolna cena 26,5 EUR bi bila višja, zato jo omejuje MC tekmeca; 684,5 bi bil monopolni dobiček.'),
  Q('if3765190b6', 'Slaščičarni Rogljič in Štruca prodajata podobni, a ne enaki torti in hkrati izbirata ceno. Povpraševanji sta q₁ = 120 − 3P₁ + P₂ in q₂ = 120 − 3P₂ + P₁ (q v tortah na teden, P v EUR), mejni strošek torte je pri obeh 10 EUR. Kolikšna je cena v Nashevem ravnotežju?', [
    '24', '10', '30', '35'], 2,
    'Dobiček Rogljiča (P₁ − 10)(120 − 3P₁ + P₂), odvod: 150 − 6P₁ + P₂ = 0 → P₁ = (150 + P₂)/6. Simetrično P = 150/5 = 30. Cena 35 bi maksimirala skupni dobiček (dogovor), 24 dobiš, če pozabiš MC.'),
  Q('i47d9b86108', 'Spletni trgovini Klik (vrstice) in Košarica (stolpci) se odločata, ali bosta uvedli brezplačno dostavo (Dostava) ali ne (Brez). Dobički v tisoč EUR (Klik, Košarica): Dostava/Dostava = 50, 20; Dostava/Brez = 60, 35; Brez/Dostava = 30, 40; Brez/Brez = 45, 30. Kaj je Nashevo ravnotežje?', [
    '(Dostava, Dostava) z dobičkoma 50 in 20', '(Brez, Dostava) z dobičkoma 30 in 40', 'V čistih strategijah ravnotežja ni', '(Dostava, Brez) z dobičkoma 60 in 35'], 3,
    'Klik ima dominantno strategijo Dostava (50 > 30 in 60 > 45). Košarica nima dominantne strategije: na Dostavo odgovori z Brez (35 > 20), na Brez z Dostavo (40 > 30). Ker Klik zagotovo uvede dostavo, Košarica izbere Brez: ravnotežje (Dostava, Brez).'),
  Q('i333519498a', 'Proizvajalca polnilnikov Volt in Amper hkrati izbereta priključek: skupni standard (S) ali lastni priključek (L). Dobički (Volt, Amper): S/S = 8, 6; S/L = 2, 1; L/S = 1, 2; L/L = 6, 8. Koliko Nashevih ravnotežij v čistih strategijah ima igra?', [
    'Dve: (S, S) in (L, L)', 'Eno: (S, S), ker da Voltu največ', 'Nobenega, ker nihče nima dominantne strategije', 'Eno: (L, L), ker da Amperu največ'], 0,
    'Najboljši odgovor na S je S (Volt 8 > 1, Amper 6 > 1), na L pa L (Volt 6 > 2, Amper 8 > 2). Zato sta ravnotežji dve (koordinacijska igra). Ravnotežje lahko obstaja tudi brez dominantnih strategij.'),
  Q('i7738c64f46', 'Smučišči Snežnik (vrstice) in Vršac (stolpci) hkrati izbirata nizko (N) ali visoko (V) ceno vozovnice. Dobički v tisoč EUR (Snežnik, Vršac): N/N = 40, 30; N/V = 70, 20; V/N = 30, 60; V/V = 60, 45. Kaj velja?', [
    'Oba imata dominantno strategijo V, ravnotežje je (V, V)',
    'Oba imata dominantno strategijo N, ravnotežje (N, N) je za oba slabše od (V, V)',
    'Snežnik ima dominantno strategijo N, Vršac nima dominantne strategije',
    'Ravnotežji sta dve: (N, N) ter (V, V)'], 1,
    'Snežnik: 40 > 30 in 70 > 60, torej vedno N. Vršac: 30 > 20 in 60 > 45, torej vedno N. Ravnotežje (N, N) da 40 in 30, (V, V) pa bi dal 60 in 45 - pripornikova dilema.'),
  Q('i9fd022690a', 'V panogi deluje vodilno podjetje Granit in več majhnih sledilcev. Tržno povpraševanje je Q = 500 − 5P, ponudba sledilcev Q_F = 3P (Q v tisoč tonah, P v EUR na tono). Mejni stroški Granita so stalni, 10 EUR. Kolikšni sta cena in količina Granita?', [
    'P = 55, Q_L = 225', 'P = 10, Q_L = 420', 'P = 36,25, Q_L = 210', 'P = 36,25, Q_L = 318,75'], 2,
    'Preostalo povpraševanje: Q_L = 500 − 5P − 3P = 500 − 8P → P = 62,5 − Q_L/8, MR = 62,5 − Q_L/4 = 10 → Q_L = 210, P = 36,25. Sledilci ponudijo 108,75, skupaj 318,75. P = 55 bi postavil monopolist na celotnem trgu.'),
  Q('ic72c546745', 'Enaka proizvajalca Ledenka in Hladilka sta oblikovala kartel na trgu s povpraševanjem P = 100 − Q (Q v tisoč kosih, P v EUR) in stalnimi MC = 10 EUR; vsak proizvede polovico kartelne količine. Koliko zasluži Ledenka (v tisoč EUR), če Hladilka drži kvoto, Ledenka pa skrivaj proizvede svojo najboljšo količino?', [
    '1.012,50', '900', '2.025', '1.139,06'], 3,
    'Kartel: Q = 45, vsak 22,5, P = 55, dobiček vsakega 1.012,5. Najboljši odgovor na 22,5: q = (90 − 22,5)/2 = 33,75, P = 43,75, dobiček 33,75 · 33,75 = 1.139,06. Kršitev se splača, zato je kartel nestabilen; 900 je Cournotov dobiček.'),
  Q('icacacba9f1', 'Frizerski salon Škarjica deluje v monopolistični konkurenci. Povpraševanje po njegovih storitvah je P = 50 − 0,5q, celotni stroški TC = 200 + 10q (q število strank na dan, P in TC v EUR). Kolikšen je kratkoročni dnevni dobiček in kaj se zgodi dolgoročno?', [
    '600 EUR; povpraševanje po salonu se bo z vstopom novih salonov zmanjšalo',
    '600 EUR; dobiček bo dolgoročno ostal, ker je storitev diferencirana',
    '800 EUR; povpraševanje po salonu se bo z vstopom novih salonov zmanjšalo',
    '−200 EUR; salon bo dolgoročno izstopil iz panoge'], 0,
    'MR = 50 − q = 10 → q = 40, P = 30. Dobiček = 30 · 40 − (200 + 400) = 600 (800 je brez fiksnih stroškov). Pozitiven dobiček privabi nova podjetja, povpraševanje salona se zmanjša, dokler ni P = AC in dobiček 0.'),
];

/* =============================== 11 · Trg dela =============================== */
const deloTeorija = [
  Q('i3e29489391', 'Zakaj pravimo, da je povpraševanje po delu izvedeno povpraševanje?', [
    'Ker ga izračunamo iz krivulje ponudbe dela na celotnem trgu dela',
    'Ker ga s predpisano minimalno mezdo določi država',
    'Ker ga izpeljemo iz funkcije koristnosti delavcev',
    'Ker izhaja iz povpraševanja po proizvodih, ki jih delo ustvari'], 3,
    'Podjetje ne kupuje dela zaradi dela samega, temveč zaradi proizvodov, ki jih proda. Povpraševanje po delu je zato odvisno od cene proizvoda (oziroma MR) in mejnega proizvoda dela: MRP_L = MR · MPL.'),
  Q('i7590c00916', 'Podjetje je monopolist na trgu proizvodov, na trgu dela pa sprejema dano mezdo. Katera trditev drži?', [
    'MRP_L = MR · MPL leži pod VMP_L = P · MPL, zato zaposli manj',
    'Zaposluje, dokler je P · MPL = w, enako kot popolni konkurent',
    'Zaposluje, dokler je MPL = w, saj cena proizvoda zanj ni pomembna',
    'Ker je MR večji od P, je njegov MRP_L nad VMP_L in zaposli več'], 0,
    'Ker je MR < P, je krivulja MRP_L = MR · MPL pod krivuljo VMP_L = P · MPL. Pri dani mezdi podjetje zaposluje do MRP_L = w, torej manj delavcev, kot bi ustrezalo vrednosti mejnega proizvoda.'),
  Q('if010777cf0', 'Zakaj je tržna krivulja povpraševanja po delu manj elastična od preproste vodoravne vsote krivulj MRP_L posameznih podjetij pri dani ceni proizvoda?', [
    'Ker posamezna podjetja ob nižji mezdi zaposlijo manj delavcev',
    'Ker ob nižji mezdi vsa podjetja proizvedejo več in cena proizvoda pade',
    'Ker delavci ob nižji mezdi ponudijo manj ur dela na trgu',
    'Ker se ob nižji mezdi mejni proizvod dela vseh podjetij v panogi poveča'], 1,
    'Ko mezda pade, vsa podjetja v panogi zaposlijo več in proizvedejo več; ponudba proizvoda se poveča, cena pade in krivulje MRP_L se pomaknejo navzdol. Zato se zaposlenost poveča manj, kot bi kazala vsota pri nespremenjeni ceni.'),
  Q('i3db0427d3a', 'Kakšni sta krivulji povprečnih izdatkov (AE) in mejnih izdatkov (ME) za delo pri podjetju, ki na konkurenčnem trgu dela sprejema mezdo?', [
    'AE je vodoravna, ME pa naraščajoča in leži ves čas nad njo',
    'Obe naraščata, pri čemer je ME dvakrat strmejša',
    'Obe sta vodoravni na višini tržne mezde in se prekrivata',
    'AE je padajoča, ME pa leži pod njo'], 2,
    'Majhno podjetje lahko pri tržni mezdi zaposli, kolikor želi, zato vsak dodatni delavec stane w: AE = ME = w in pogoj optimuma je MRP_L = w. ME nad AE nastane šele pri monopsonu, ki se sooča z naraščajočo ponudbo dela.'),
  Q('i63fae258ac', 'Kje na sliki trga dela (mezda na navpični, število delavcev na vodoravni osi) leži ekonomska renta delavcev pri ravnotežju w*, L*?', [
    'Pod krivuljo ponudbe dela od 0 do L*',
    'Pod krivuljo povpraševanja in nad mezdo w*',
    'Med krivuljama povpraševanja in ponudbe desno od točke L*',
    'Nad krivuljo ponudbe dela in pod mezdo w*, od 0 do L*'], 3,
    'Ekonomska renta je razlika med tem, kar delavci prejmejo (w* · L*), in najmanjšim zneskom, za katerega bi to delo ponudili (površina pod krivuljo ponudbe). Lik pod povpraševanjem in nad w* pripada podjetjem.'),
  Q('i70aaadf103', 'Kolikšna je ekonomska renta, če je ponudba proizvodnega dejavnika popolnoma neelastična (navpična, npr. zemlja)?', [
    'Enaka je celotnemu plačilu za dejavnik',
    'Nič, ker se količina ne odziva na ceno',
    'Enaka je polovici celotnega plačila za dejavnik',
    'Negativna, ker je ponudba omejena'], 0,
    'Pri navpični ponudbi bi bil dejavnik na voljo tudi pri ceni 0, zato je celotno plačilo renta. Pri popolnoma elastični (vodoravni) ponudbi pa je renta 0, ker vsako enoto plačamo natanko toliko, kolikor je potrebno za njeno ponudbo.'),
  Q('i69f7295462', 'Mezda se zviša. Kaj bi moralo veljati, da bi tudi učinek dohodka povečal število ur dela?', [
    'Prosti čas bi moral biti normalna dobrina',
    'Prosti čas bi moral biti inferiorna dobrina',
    'Učinek substitucije bi moral biti negativen',
    'Mezda bi morala biti nižja od minimalne mezde'], 1,
    'Višja mezda poveča dohodek. Če je prosti čas normalna dobrina, si delavec z večjim dohodkom »kupi« več prostega časa in dela manj; le pri inferiornem prostem času bi bogatejši delavec delal več. Učinek substitucije (dražji prosti čas) vedno poveča ure dela.'),
  Q('i0e90290e43', 'Zakaj leži krivulja mejnih izdatkov monopsonista nad krivuljo ponudbe dela?', [
    'Ker mora delavcem plačati več, kot znaša njihov MRP_L',
    'Ker je ponudba dela zanj popolnoma elastična',
    'Ker mora za dodatnega delavca zvišati mezdo vsem že zaposlenim',
    'Ker so prispevki delodajalca vedno višji od same izplačane mezde'], 2,
    'Ponudba dela je hkrati krivulja AE (mezda, ki jo dobi vsak delavec). Ker narašča, mora monopsonist za dodatnega delavca dvigniti mezdo tudi vsem dosedanjim, zato je ME > w. Pri linearni ponudbi w = a + bL je ME = a + 2bL.'),
  Q('id657da132b', 'Monopsonist plačuje mezdo w_M, na konkurenčnem trgu dela bi bila mezda w_K > w_M. Država predpiše minimalno mezdo med w_M in w_K. Kaj se zgodi?', [
    'Zaposlenost se zmanjša, ker je delo dražje',
    'Mezda se poveča, zaposlenost ostane enaka',
    'Nastane brezposelnost kot na konkurenčnem trgu',
    'Zaposlenost in mezda se povečata'], 3,
    'Z minimalno mezdo postane ME vodoraven na njeni višini, dokler je ponudba dela ne doseže. Monopsonist z manjšo zaposlitvijo ne zniža več mezde, zato se mu splača zaposliti več - do ponudbe dela pri minimalni mezdi, če je MRP_L tam še višji. Največja zaposlenost je pri w_K.'),
  Q('ibbd491c02f', 'Na konkurenčnem trgu dela država predpiše minimalno mezdo nad ravnotežno. Kaj sledi?', [
    'Zaposlenost se zmanjša, ponudba dela preseže povpraševanje',
    'Zaposlenost se poveča, ker je delo bolje plačano',
    'Mezda ostane ravnotežna, ker se podjetja predpisu hitro prilagodijo',
    'Krivulja povpraševanja po delu se premakne v desno'], 0,
    'Pri mezdi nad ravnotežno podjetja zaposlijo manj (gibanje po krivulji povpraševanja), več ljudi pa želi delati - razlika je brezposelnost. Zaposleni dobijo višjo mezdo, del delavcev pa ostane brez dela.'),
  Q('ic0c93aa39b', 'Sindikat se sooča z linearnim povpraševanjem po delu in naraščajočo ponudbo dela (točka MR_L = 0 je levo od presečišča povpraševanja in ponudbe). Kako so razvrščene mezde pri treh ciljih sindikata?', [
    'Največja zaposlenost > največje skupno plačilo > največja renta',
    'Največja renta > največje skupno plačilo > največja zaposlenost',
    'Največje skupno plačilo > največja renta > največja zaposlenost',
    'Vse tri mezde so enake, razlikuje se le število zaposlenih'], 1,
    'Renta: MR_L = S_L (najmanj zaposlenih, najvišja mezda na D_L). Skupno plačilo: MR_L = 0 (več zaposlenih, nižja mezda). Zaposlenost: D_L = S_L (največ zaposlenih, najnižja mezda). Zaposlenost je razvrščena obratno.'),
  Q('ic60022701a', 'Sindikat v panogi Alfa izposluje mezdo nad konkurenčno. Delavci, ki tam ne dobijo dela, se zaposlijo v panogi Beta brez sindikata. Kaj se zgodi z mezdo v panogi Beta?', [
    'Zviša se, ker sindikat vpliva na vse panoge',
    'Ostane enaka, ker sta trga dela ločena',
    'Zniža se, ker se ponudba dela v panogi Beta poveča',
    'Zviša se, ker podjetja v Beta posnemajo panogo Alfa'], 2,
    'Dvosektorski model: višja mezda v sindikalni panogi zmanjša zaposlenost tam, odvečni delavci povečajo ponudbo dela v nesindikalni panogi in tam mezda pade. Del koristi sindikalnih delavcev plačajo delavci druge panoge.'),
];

const deloRac = [
  Q('i591601aeeb', 'Delavnica Zložljivka izdeluje lesene kuhalnice s funkcijo Q = 4 · L^0,5 · K^0,5, kjer je K = 64 enot kapitala (stalno), L število delavcev, Q število kuhalnic na dan. Kuhalnico prodaja na konkurenčnem trgu po P = 5 EUR, dnevna mezda je w = 20 EUR. Koliko delavcev zaposli?', [
    '4', '16', '0,64', '64'], 1,
    'MPL = 2 · K^0,5 · L^−0,5 = 16/√L. Pogoj P · MPL = w: 80/√L = 20 → √L = 4 → L = 16. Brez cene (MPL = w) bi dobil 0,64, rezultat 4 pa je le √L.'),
  Q('if940ff2d17', 'Pralnica preprog Puh ima kratkoročno proizvodno funkcijo Q = 60 · L^0,5 (Q v m² opranih preprog na teden, L število delavcev) in pranje prodaja na konkurenčnem trgu po P = 2 EUR na m². Katera je njena krivulja povpraševanja po delu (L kot funkcija tedenske mezde w)?', [
    'L = 60/w²', 'L = 900/w²', 'L = 3.600/w²', 'L = 3.600/w'], 2,
    'MPL = 30 · L^−0,5, pogoj P · MPL = w: 60/√L = w → L = 3.600/w². Če pozabiš ceno proizvoda, dobiš 900/w².'),
  Q('i8ae1367366', 'Podjetje Unikat je edini proizvajalec posebnih ključavnic; povpraševanje po njih je P = 100 − 0,5Q, proizvodna funkcija pa Q = 2L (Q v kosih na dan, L število delavcev, P v EUR). Na trgu dela sprejema mezdo w = 36 EUR na dan. Koliko delavcev zaposli?', [
    '82', '20', '32', '41'], 3,
    'MR = 100 − Q = 100 − 2L, MPL = 2, MRP_L = 2 · (100 − 2L) = 200 − 4L = 36 → L = 41. Če uporabiš ceno namesto MR (VMP_L = 200 − 2L), dobiš 82, če pozabiš MPL, pa 32.'),
  Q('i8e38daeac7', 'Mlekarna Planina je edini delodajalec v odmaknjeni dolini (monopson). Ponudba dela je w = 20 + 2L, mejni prihodek proizvoda dela MRP_L = 200 − L (w dnevna mezda v EUR, L število delavcev). Koliko delavcev zaposli in kolikšno mezdo plača?', [
    'L = 36, w = 92', 'L = 36, w = 164', 'L = 60, w = 140', 'L = 45, w = 110'], 0,
    'Celotni izdatek (20 + 2L) · L, ME = 20 + 4L. ME = MRP_L → 20 + 4L = 200 − L → L = 36; mezdo odčitaš na ponudbi: w = 20 + 72 = 92. Mezda 164 bi bila odčitana na MRP_L, L = 60 in w = 140 pa je konkurenčni izid.'),
  Q('i9204a10466', 'Ladjedelnica Sidro je monopsonist na lokalnem trgu varilcev: ponudba dela je w = 30 + L, MRP_L = 270 − 2L (w dnevna mezda v EUR, L število varilcev). Kolikšna je mrtva izguba monopsona v primerjavi s konkurenčnim trgom dela (v EUR na dan)?', [
    '1.200', '600', '400', '200'], 1,
    'ME = 30 + 2L = 270 − 2L → L = 60, w = 90. Konkurenčno: 30 + L = 270 − 2L → L = 80. Mrtva izguba = ½ · (MRP_L(60) − w(60)) · (80 − 60) = ½ · (150 − 90) · 20 = 600.'),
  Q('i2a42a4b60a', 'Bolnišnica Zdravje je edini delodajalec medicinskih sester v regiji. Ponudba dela je w = 40 + L, MRP_L = 160 − L (w dnevna mezda v EUR, L število sester). Država predpiše minimalno dnevno mezdo 90 EUR. Koliko sester zaposli bolnišnica?', [
    '40', '70', '50', '60'], 2,
    'Brez predpisa: ME = 40 + 2L = 160 − L → L = 40, w = 80. Pri minimalni mezdi 90 je ME = 90, dokler ponudba dela ne doseže 90: L = 50; tam je MRP_L = 110 > 90, zato zaposli 50 (več kot brez predpisa). Pri 70 bi bilo povpraševanje, a toliko sester pri 90 EUR ni na voljo.'),
  Q('i54a8001524', 'Na trgu dostavljavcev je povpraševanje po delu w = 100 − L, ponudba dela pa w = 10 + 0,5L (w dnevna mezda v EUR, L število dostavljavcev). Kolikšna je ekonomska renta dostavljavcev v ravnotežju (v EUR na dan)?', [
    '2.400', '1.800', '1.500', '900'], 3,
    'Ravnotežje: 100 − L = 10 + 0,5L → L = 60, w = 40. Renta = površina med w = 40 in ponudbo: ½ · (40 − 10) · 60 = 900. Skupno plačilo je 2.400, najmanjši potrebni izdatki (pod ponudbo) pa 1.500.'),
  Q('i40e179cac3', 'Vsi pristaniški delavci so člani sindikata, ki maksimira ekonomsko rento članov. Povpraševanje po delu je w = 360 − 3L, ponudba dela w = 30 + 2L (w dnevna mezda v EUR, L število delavcev). Kolikšno mezdo izposluje sindikat?', [
    '236,25', '180', '162', '112,5'], 0,
    'MR_L = 360 − 6L. Največja renta: MR_L = S_L → 360 − 6L = 30 + 2L → L = 41,25; mezda se odčita na povpraševanju: 360 − 123,75 = 236,25. Mezda 180 velja za največje skupno plačilo (MR_L = 0), 162 za največjo zaposlenost, 112,5 je napačno odčitana na ponudbi.'),
  Q('i0297cac034', 'Edini delodajalec v rudarskem mestu ima MRP_L = 300 − 2L, ponudba dela je w = 20 + L (w dnevna mezda v EUR, L število rudarjev). Rudarji so v sindikatu, ki maksimira ekonomsko rento. V katerem razponu bo izpogajana mezda (bilateralni monopol)?', [
    'med 90 in 160 EUR', 'med 90 in 188 EUR', 'med 113,33 in 188 EUR', 'med 56 in 70 EUR'], 1,
    'Podjetje: ME = 20 + 2L = 300 − 2L → L = 70, želena mezda na ponudbi 90. Sindikat: MR_L = 300 − 4L = 20 + L → L = 56, želena mezda na povpraševanju 300 − 112 = 188. Izid je med 90 in 188 in je odvisen od pogajalske moči; 113,33 je konkurenčna mezda.'),
  Q('i70b0edf78c', 'Pekarna Drobtina prodaja štruce na konkurenčnem trgu po P = 4 EUR in plača w = 30 EUR na izmeno. Z L = 1, 2, 3, 4 ali 5 delavci na izmeno speče Q = 12, 22, 30, 36 ali 40 štruc. Koliko delavcev zaposli?', [
    '4', '3', '2', '5'], 1,
    'Mejni proizvodi: 12, 10, 8, 6, 4; VMP_L = 4 · MPL: 48, 40, 32, 24, 16. Delavca zaposli, dokler je VMP_L ≥ w = 30: tretji prinese 32, četrti le 24 - zaposli 3.'),
  Q('ia967eb17ad', 'Na konkurenčnem trgu natakarjev je povpraševanje po delu L = 400 − 2w, ponudba dela L = 3w − 100 (L število natakarjev, w dnevna mezda v EUR). Država predpiše minimalno mezdo 110 EUR. Koliko natakarjev ostane brez dela, čeprav bi pri tej mezdi želeli delati?', [
    '20', '30', '50', '0'], 2,
    'Ravnotežje: 400 − 2w = 3w − 100 → w = 100, L = 200. Pri 110 EUR podjetja povprašujejo 180, ponudi se 230 natakarjev: brezposelnih je 50. Od tega 20 izgubi delo, 30 pa jih na novo išče delo zaradi višje mezde.'),
];

/* ======================= kartice ======================= */
const karticeMonopol = [
  ['Vzroki monopola', 'Izključni nadzor nad ključnim dejavnikom, ekonomija obsega (naravni monopol), patenti, državne licence.'],
  ['Monopolist in elastičnost', 'MR = P(1 + 1/E). MR > 0 le, če je elastičnost po absolutni vrednosti večja od 1 - monopolist proizvaja na elastičnem delu.'],
  ['Lernerjev indeks', 'L = (P − MC)/P = −1/E. Pri popolni konkurenci 0, bližje 1 = več moči. Težava: MC je težko izmeriti.'],
  ['Koeficient koncentracije', 'Delež prodaje največjih (npr. štirih ali osmih) podjetij. Kaže možno, ne dejanske monopolne moči.'],
  ['HHI', 'Vsota kvadratov deležev v %. Pri n enakih podjetjih 10.000/n, monopol 10.000. Združitev deležev s₁ in s₂ zviša HHI za 2 · s₁ · s₂.'],
  ['Mrtva izguba ali prerazdelitev?', 'Pravokotnik (P_M − P_K) · Q_M je prerazdelitev od potrošnikov k monopolistu. Lik med D in MC od Q_M do Q_K je mrtva izguba.'],
  ['Naravni monopol - 5 možnosti države', 'Podržavljanje (P = MC, izgubo krije država), regulacija stopnje donosa (P = AC), konkurenca za trg (razpis), protimonopolna zakonodaja, laissez faire.'],
  ['Cenovna diskriminacija - stopnje', 'Prva: vsak plača največ, kar je pripravljen (CS = 0, ni mrtve izgube). Druga: meni paketov, kupci se razvrstijo sami. Tretja: različne cene za prepoznavne skupine, višja cena manj elastični skupini.'],
  ['Pavšalni davek ali davek na enoto', 'Pavšalni: P in Q ostaneta, pade dobiček. Na enoto: MC zraste, P zraste (pri linearni D in konstantnih MC za polovico davka), Q pade.'],
];

const karticeOligopol = [
  ['Monopolistična konkurenca - dolgi rok', 'Vstop do P = AC (dobiček 0). D se dotika AC levo od minimuma: P > MC, presežne zmogljivosti, majhna mrtva izguba.'],
  ['Vstopne ovire v oligopolu', 'Naravne: ekonomija obsega, patenti, dostop do tehnologije, stroški blagovne znamke. Strateške: grožnja cenovne vojne, presežne zmogljivosti.'],
  ['Cournot - postopek', 'Dobiček podjetja zapiši kot funkcijo q₁ in q₂, odvajaj po svoji količini, izrazi krivuljo reagiranja, reši sistem. Linearno P = a − bQ: q₁ = (a − 2c₁ + c₂)/(3b).'],
  ['Stackelberg', 'Vodja vstavi krivuljo reagiranja sledilca v svoj dobiček. Pri enakih konstantnih MC proizvede monopolno količino (a − c)/(2b), sledilec polovico tega.'],
  ['Bertrand (homogeni proizvod)', 'Konkurenca s cenami: P = MC in dobiček 0 že pri dveh podjetjih. Različni MC: nižji MC postavi ceno tik pod MC tekmeca in pobere ves trg.'],
  ['Cene pri diferenciranih proizvodih', 'Odvod dobička po svoji ceni = 0 da naraščajočo krivuljo reagiranja v cenah. Nashevo ravnotežje je nad MC, dogovorna cena še višja.'],
  ['Lomljena krivulja povpraševanja', 'Tekmeci sledijo znižanju, ne pa dvigu cene. MR ima vrzel, zato premiki MC znotraj nje ne spremenijo cene - toge cene.'],
  ['Vodene cene (vodilno podjetje)', 'D_L = D_trg − S_sledilcev; vodilno podjetje: MR_L = MC_L, ceno odčita na D_L; sledilci ceno sprejmejo (P = MC).'],
  ['Kartel', 'Deluje kot monopolist. Za uspeh: dogovor o cenah in količinah ter monopolna moč (neelastično povpraševanje). Nestabilen: vsaki članici se splača prodati več.'],
  ['Iskanje Nashevega ravnotežja v matriki', 'Za vsako potezo tekmeca označi svoj najboljši odgovor, nato enako za tekmeca. Polje, kjer sta označeni obe izplačili, je Nashevo ravnotežje.'],
  ['Pripornikova dilema', 'Oba imata dominantno strategijo; ravnotežje je za oba slabše od sodelovanja (cenovna vojna, kršenje kartela).'],
];

const karticeDelo = [
  ['Izvedeno povpraševanje po delu', 'Delo povprašujemo zaradi proizvodov, ki jih ustvari; odvisno je od MPL in cene proizvoda (MR).'],
  ['VMP_L in MRP_L', 'VMP_L = P · MPL (konkurenca na trgu proizvodov), MRP_L = MR · MPL (monopol: MRP_L < VMP_L, zaposli manj). Optimum: MRP_L = ME, na konkurenčnem trgu dela MRP_L = w.'],
  ['AE in ME za delo', 'AE = ponudba dela (mezda na delavca). Konkurenčni trg dela: AE = ME = w (vodoravni). Monopson: ME nad AE; pri w = a + bL je ME = a + 2bL.'],
  ['Tržno povpraševanje po delu', 'Ni preprosta vsota MRP_L podjetij: nižja mezda → vsa podjetja proizvedejo več → cena proizvoda pade → MRP_L pade. Zato je manj elastično.'],
  ['Učinek substitucije in dohodka pri višji mezdi', 'Substitucija: dražji prosti čas → več dela. Dohodek (prosti čas normalen): bogatejši → manj dela. Če prevlada dohodek, je ponudba nazaj zavita.'],
  ['Ekonomska renta', 'Plačilo dejavniku minus najmanjši potrebni izdatek (lik med mezdo in ponudbo). Vodoravna ponudba: renta 0. Navpična ponudba: vse plačilo je renta.'],
  ['Monopson', 'ME = MRP_L določi L, mezdo odčitaš na ponudbi. Manj zaposlenih in nižja mezda kot na konkurenčnem trgu; mrtva izguba med MRP_L in ponudbo.'],
  ['Minimalna mezda', 'Konkurenčni trg dela: manj zaposlenih in brezposelnost. Monopson: minimalna mezda med w_M in w_K poveča mezdo in zaposlenost.'],
  ['Sindikat - trije cilji', 'Največja renta: MR_L = S_L. Največje skupno plačilo: MR_L = 0. Največja zaposlenost: D_L = S_L. Mezdo vedno odčitaš na povpraševanju D_L.'],
  ['Bilateralni monopol', 'Monopsonist proti sindikatu. Mezda je med mezdo monopsonista (ME = MRP_L, na ponudbi) in mezdo sindikata (na povpraševanju); natančno jo določi pogajalska moč.'],
  ['Dvosektorski model', 'Sindikat zviša mezdo v svoji panogi, zaposlenost tam pade, odvečni delavci povečajo ponudbo v nesindikalni panogi in tam mezda pade.'],
];

module.exports = {
  decks: [
    { id: 'mikro-iz-monopol-teorija', name: 'Monopol: moč, regulacija in diskriminacija', tema: '9 · Monopol', part: 'izpit', calc: false, questions: monopolTeorija },
    { id: 'mikro-iz-monopol-rac', name: 'Monopol: računske naloge', tema: '9 · Monopol', part: 'izpit', calc: true, questions: monopolRac },
    { id: 'mikro-iz-oligopol-teorija', name: 'Oligopol, kartel in monopolistična konkurenca: pojmi', tema: '10 · Monopolistična konkurenca, oligopol, kartel', part: 'izpit', calc: false, questions: oligopolTeorija },
    { id: 'mikro-iz-oligopol-rac', name: 'Oligopol in teorija iger: računske naloge', tema: '10 · Monopolistična konkurenca, oligopol, kartel', part: 'izpit', calc: true, questions: oligopolRac },
    { id: 'mikro-iz-delo-teorija', name: 'Trg dela: povpraševanje, ponudba, monopson in sindikati', tema: '11 · Trg dela', part: 'izpit', calc: false, questions: deloTeorija },
    { id: 'mikro-iz-delo-rac', name: 'Trg dela: računske naloge', tema: '11 · Trg dela', part: 'izpit', calc: true, questions: deloRac },
  ],
  cards: [
    { id: 'mikro-c-iz-monopol', name: 'Monopol: pojmi in formule', part: 'izpit', cards: karticeMonopol },
    { id: 'mikro-c-iz-oligopol', name: 'Oligopol in teorija iger: pojmi in postopki', part: 'izpit', cards: karticeOligopol },
    { id: 'mikro-c-iz-delo', name: 'Trg dela: pojmi in formule', part: 'izpit', cards: karticeDelo },
  ],
};
