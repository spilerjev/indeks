/* Dopolnitev (8. 12. 2026): lastna vsebina po temah. id vprašanja je stalen (CLAUDE.md). */
/* Poslovne finance 1 - kompleti vprašanj za strošek kapitala, investicijske odločitve in teme po njih
   (analiza tveganja projekta, viri financiranja, struktura kapitala, dividendna politika, obratni kapital).
   Vsi scenariji so izmišljeni; računske rešitve preračunane s kodo (preveri.py). id vprašanj dodeli koordinator. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

/* =============================== STROŠEK KAPITALA - teorija =============================== */
const skTeorija = [
  Q('i505eca315b', 'Zakaj strošek kapitala imenujemo oportunitetni strošek?', [
    'Ker je enak obrestni meri, ki jo podjetje plačuje na obstoječa bančna posojila',
    'Ker je to donosnost, ki bi jo vlagatelji dosegli drugje ob enakem tveganju',
    'Ker ga podjetje plača le, če se naložba izkaže za neuspešno',
    'Ker vključuje samo stroške izdaje vrednostnih papirjev in provizije bank'], 1,
    'Vlagatelji se odpovejo drugim naložbam s podobnim tveganjem, zato od podjetja zahtevajo vsaj tolikšno donosnost. To je strošek kapitala.'),
  Q('i8559ed2f06', 'Podjetje je pred šestimi leti najelo posojilo po 2 %, danes bi za nov dolg enakega tveganja plačalo 5,5 %. Katero mero uporabi v WACC?', [
    '2 %, ker je to dejanska obrestna mera, ki jo podjetje še plačuje',
    'Povprečje obeh mer, ker ima podjetje star dolg in bo najelo nov',
    '5,5 %, ker WACC meri mejni strošek novega kapitala danes',
    'Nič od tega, ker se strošek dolga vzame iz kuponske mere obveznic'], 2,
    'WACC je mejni strošek: koliko podjetje stane nov evro kapitala po današnjih tržnih pogojih. Zgodovinska obrestna mera ni pomembna.'),
  Q('i6481f1093d', 'Obveznica podjetja kotira nad nominalno vrednostjo. Kako sta povezana kuponska mera in donosnost do dospetja (YTM)?', [
    'YTM je nižja od kuponske mere, strošek dolga je pod kuponom',
    'YTM je višja od kuponske mere, ker kupec ob nakupu plača premijo',
    'YTM je enaka kuponski meri, ker kupon določa strošek dolga',
    'YTM ni mogoče izračunati, dokler obveznica ne dospe'], 0,
    'Obveznica s premijo ima YTM pod kuponsko mero. Za strošek dolga uporabimo YTM, ne kupona.'),
  Q('id19075e6d4', 'Zakaj strošek lastniškega kapitala v WACC ne pomnožimo z (1 − t)?', [
    'Ker je davčna stopnja za lastnike vedno enaka nič',
    'Ker dividende niso davčno priznan odhodek',
    'Ker je strošek lastniškega kapitala izražen pred davki',
    'Ker davčni ščit pripada samo prednostnim delnicam'], 1,
    'Dividende se izplačajo iz čistega dobička, zato ne zmanjšajo davčne osnove. Strošek lastniškega kapitala je že »po davkih«.'),
  Q('i9442901787', 'Kako izračunamo strošek prednostnih delnic s stalno dividendo D_p, ceno P_p in stroški izdaje f?', [
    'r_p = D_p / P_p · (1 − t)',
    'r_p = D_p / P_p + g',
    'r_p = D_p · (1 − f) / P_p',
    'r_p = D_p / [P_p · (1 − f)]'], 3,
    'Prednostna delnica je kot trajna renta: podjetje prejme P_p(1 − f), plačuje D_p. Davka ne upoštevamo, ker dividenda ni davčno priznana.'),
  Q('i71ce67de81', 'Zakaj uteži v WACC izračunamo iz tržnih vrednosti ali ciljne strukture, ne iz knjigovodskih vrednosti?', [
    'Ker knjigovodske vrednosti niso javno dostopne',
    'Ker računovodski standardi prepovedujejo uporabo knjigovodskih vrednosti v financah',
    'Ker vlagatelji zahtevajo donosnost na tržno vrednost naložbe',
    'Ker so knjigovodske vrednosti vedno višje od tržnih'], 2,
    'Vlagatelj bi lahko naložbo danes prodal po tržni ceni, zato zahteva donosnost na to vrednost. Uteži morajo odražati tržno oziroma ciljno strukturo financiranja.'),
  Q('ic4ff9e6579', 'Ali je zadržani dobiček za podjetje brezplačen vir financiranja?', [
    'Da, ker ga podjetje ne izplača in zanj ne plača obresti',
    'Ne, njegov strošek je zahtevana donosnost delničarjev',
    'Da, če je podjetje v preteklem letu izplačalo dividende',
    'Ne, njegov strošek je enak obrestni meri na depozite'], 1,
    'Zadržani dobiček pripada delničarjem; če ga podjetje ne bi zadržalo, bi ga ti lahko vložili drugje. Njegov strošek je r_E, le brez stroškov izdaje.'),
  Q('ia418d561e6', 'Kateri vir lastniškega kapitala ima zaradi stroškov izdaje najvišji strošek?', [
    'Zadržani dobiček, ker delničarjem zmanjša prihodnje dividende',
    'Vsi viri lastniškega kapitala imajo enak strošek',
    'Nove navadne delnice, ker podjetje prejme manj od cene',
    'Dolg, ker je treba plačevati obresti'], 2,
    'Pri novih delnicah podjetje prejme le P₀(1 − f), zato mora zaslužiti več, da delničarji dobijo zahtevano donosnost.'),
  Q('i52b7f410b0', 'Podjetje nima finančnega dolga. Za oceno r_E po CAPM uporablja bete primerljivih podjetij, ki so zadolžena. Katera beta je primernejša?', [
    'Zadolžena beta, ker je izmerjena neposredno na trgu in je zato zanesljivejša',
    'Nezadolžena beta, ker zadolžena vsebuje še finančno tveganje',
    'Beta 1, ker podjetje brez dolga nima sistematičnega tveganja',
    'Povprečje zadolžene in nezadolžene bete obeh skupin'], 1,
    'Zadolžena beta poleg poslovnega vsebuje tudi finančno tveganje dolga primerljivih podjetij. Za podjetje brez dolga je primernejša nezadolžena beta.'),
  Q('icb92b92a3f', 'Kako se v CAPM upošteva premija za tveganje države, ko netvegano mero vzamemo iz obveznic države z najvišjo boniteto?', [
    'r_E = r_f + β · (MRP + CRP)',
    'r_E = r_f + CRP',
    'r_E = (r_f + β · MRP) · (1 + CRP)',
    'r_E = r_f + β · MRP − CRP'], 0,
    'Premija za tveganje države se prišteje tržni premiji in pomnoži z beto: r_E = r_f + β(MRP + CRP).'),
  Q('i292bd84d51', 'Kaj je glavna slabost ocene r_E z Gordonovim modelom (r_E = D₁/P₀ + g)?', [
    'Ne upošteva cene delnice na trgu',
    'Uporaben je samo za podjetja, ki ne izplačujejo dividend',
    'Vedno da nižjo oceno kot CAPM',
    'Rezultat je zelo odvisen od ocene stopnje rasti g'], 3,
    'Sprememba g za 1 o. t. spremeni oceno r_E za 1 o. t. Stopnjo rasti je težko oceniti, zato rezultat primerjamo z drugimi metodami.'),
  Q('ic471ab09d6', 'Podjetje z delnicami, ki ne kotirajo, ima izdane obveznice z YTM 6 %. Kako lahko oceni r_E?', [
    'r_E je enak YTM, saj imata lastnika in upnika enako tveganje',
    'r_E je enak YTM po davkih',
    'r_E = YTM + premija za večje tveganje lastnikov',
    'r_E ni mogoče oceniti brez tečaja delnice'], 2,
    'Metoda donosnosti dolga s pribitkom: lastniki nosijo več tveganja kot upniki, zato r_E = YTM + premija (pogosto nekaj o. t.).'),
  Q('i36c753b806', 'Po letu dni so se donosnosti državnih obveznic zvišale za 1 o. t., drugo je ostalo enako. Kaj se zgodi z WACC?', [
    'Zviša se, ker se zvišata r_f v CAPM in strošek dolga',
    'Ne spremeni se, ker so uteži enake',
    'Zniža se, ker so obveznice cenejše',
    'Zviša se samo strošek dolga, strošek lastniškega kapitala ostane enak'], 0,
    'Višja netvegana mera zviša r_E (CAPM) in zahtevano donosnost upnikov, zato WACC zraste in vrednost podjetja pade.'),
  Q('i25b317b31d', 'Podjetje s WACC 8 % bi projekt z donosnostjo 7 % v celoti financiralo s posojilom po 5 %. Kaj velja?', [
    'Projekt sprejme, ker je donosnost višja od obrestne mere',
    'Projekt sprejme le, če ga v celoti financira z lastniškim kapitalom',
    'Odločitev je odvisna samo od tega, ali banka posojilo odobri',
    'Projekt zavrne, ker je donosnost nižja od WACC'], 3,
    'Projekt primerjamo s stroškom kapitala, ki ustreza njegovemu tveganju, ne z virom financiranja. Posojilo porabi zmožnost zadolževanja, ki jo podpira lastniški kapital.'),
  Q('ifbea98bcd7', 'Kje je prelomna točka mejnega stroška kapitala zaradi zadržanega dobička?', [
    'Pri znesku zadržanega dobička, deljenem z deležem dolga v ciljni strukturi',
    'Pri znesku zadržanega dobička, deljenem z deležem lastniškega kapitala',
    'Pri znesku čistega dobička, pomnoženem z deležem lastniškega kapitala',
    'Pri znesku vseh načrtovanih naložb v letu'], 1,
    'Ko celotne nove naložbe presežejo ZD / w_E, je zadržani dobiček porabljen; nad to mejo mora podjetje izdati nove delnice, zato WACC zraste.'),
];

/* =============================== STROŠEK KAPITALA - računske =============================== */
const skRac = [
  Q('i74a9701e9a', 'Obveznica podjetja: nominalna vrednost 1000 €, letni kupon 5 %, 8 let do dospetja, tržna cena 962 €. Davčna stopnja je 20 %. Kolikšen je strošek dolga po davkih?', [
    '4,00 %', '4,16 %', '4,48 %', '5,60 %'], 2,
    'YTM izračunamo s poskusi: pri 5,60 % je SV kuponov in glavnice 962 €. Po davkih: 5,60 · (1 − 0,2) = 4,48 %. Kupon po davkih (4,00 %) ni pravi strošek.'),
  Q('ie9d64296a6', 'Netvegana donosnost je 3,0 %, beta podjetja 0,9, tržna premija za tveganje 4,5 %, premija za tveganje države 1,0 %. Kolikšen je r_E po CAPM s premijo države?', [
    '7,05 %', '7,95 %', '8,05 %', '4,95 %'], 1,
    'r_E = r_f + β · (MRP + CRP) = 3,0 + 0,9 · 5,5 = 7,95 %. Če premijo države prištejemo brez bete, dobimo 8,05 %.'),
  Q('i17c7946aac', 'Delnica stane 48 €, pravkar izplačana dividenda je 2,40 €, dividende naj bi rasle po 4 % letno. Kolikšen je strošek zadržanega dobička po Gordonovem modelu?', [
    '9,00 %', '5,20 %', '9,20 %', '9,40 %'], 2,
    'D₁ = 2,40 · 1,04 = 2,496 €; r_E = 2,496 / 48 + 0,04 = 5,20 % + 4 % = 9,20 %. Z D₀ namesto D₁ bi dobili 9,00 %.'),
  Q('i3394752909', 'Delnica stane 48 €, pravkar izplačana dividenda je 2,40 €, rast dividend 4 %. Stroški izdaje novih delnic so 8 % cene. Kolikšen je strošek novih delnic?', [
    '9,65 %', '9,20 %', '9,43 %', '8,78 %'], 0,
    'r_E(nove) = D₁ / [P₀(1 − f)] + g = 2,496 / (48 · 0,92) + 0,04 = 5,65 % + 4 % = 9,65 %.'),
  Q('i92d87f583b', 'Prednostna delnica prinaša stalno letno dividendo 6 €, njena cena je 80 €, stroški izdaje so 3 % cene. Davčna stopnja podjetja je 20 %. Kolikšen je strošek novih prednostnih delnic?', [
    '7,50 %', '6,19 %', '7,27 %', '7,73 %'], 3,
    'r_p = 6 / (80 · 0,97) = 6 / 77,60 = 7,73 %. Davka ne upoštevamo, ker dividenda prednostnih delnic ni davčno priznan odhodek.'),
  Q('icad61d04a0', 'Podjetje ima 4 mio delnic po 25 € in obveznice z nominalno vrednostjo 60 mio €, ki kotirajo po 95 % nominalne vrednosti. r_E = 11 %, YTM obveznic 6 %, davčna stopnja 20 %. Kolikšen je WACC?', [
    '8,68 %', '9,18 %', '8,75 %', '7,90 %'], 2,
    'E = 100 mio €, D = 57 mio €, V = 157 mio €. WACC = 100/157 · 11 + 57/157 · 6 · 0,8 = 7,01 + 1,74 = 8,75 %. Knjigovodska utež dolga (60) bi dala 8,68 %.'),
  Q('i777cbf783e', 'Ciljna struktura: 50 % navadnih delnic (r_E = 12 %), 10 % prednostnih delnic (r_p = 8 %), 40 % dolga (r_D = 5 % pred davki). Davčna stopnja je 22 %. Kolikšen je WACC?', [
    '8,80 %', '8,18 %', '8,36 %', '8,54 %'], 2,
    'WACC = 0,5 · 12 + 0,1 · 8 + 0,4 · 5 · 0,78 = 6,00 + 0,80 + 1,56 = 8,36 %. Davek zmanjša le strošek dolga (8,18 % bi dobili, če bi ga napačno uporabili tudi pri prednostnih delnicah).'),
  Q('ic71b498610', 'Proizvajalec stekla ima ciljno razmerje med dolgom in lastniškim kapitalom D/E = 0,5. Strošek lastniškega kapitala je 12 %, strošek dolga pred davki 6 %, davčna stopnja 20 %. Kolikšen je WACC?', [
    '8,40 %', '9,60 %', '10,00 %', '9,20 %'], 1,
    'D/E = 0,5 pomeni w_D = 0,5 / 1,5 = 1/3 in w_E = 2/3. WACC = 2/3 · 12 + 1/3 · 6 · 0,8 = 8,00 + 1,60 = 9,60 %. Če D/E zamenjamo z deležem dolga 50 %, dobimo 8,40 %.'),
  Q('i026161054c', 'Delnica stane 60 €, pričakovana dividenda prihodnje leto je 3 €. Po CAPM je zahtevana donosnost delničarjev 9 %. Kolikšno stalno stopnjo rasti dividend implicitno pričakuje trg?', [
    '5,00 %', '6,00 %', '3,00 %', '4,00 %'], 3,
    'Iz Gordonovega modela: g = r_E − D₁/P₀ = 9 % − 3/60 = 9 % − 5 % = 4,00 %. 5 % je dividendna donosnost, ne rast.'),
  Q('ibc8994afcc', 'Obveznica: nominalna vrednost 1000 €, kupon 4 % letno, izplačan polletno, 6 let do dospetja, cena 1030 €. Davčna stopnja je 22 %. Kolikšen je letni strošek dolga po davkih (nominalna letna YTM · (1 − t))?', [
    '2,69 %', '3,44 %', '2,71 %', '3,12 %'], 0,
    'Polletna YTM iz 1030 = 20 · DFA(y, 12) + 1000/(1 + y)¹² je 1,72 %; letna nominalna YTM = 3,44 %; po davkih 3,44 · 0,78 = 2,69 %. Kupon po davkih (3,12 %) ni strošek dolga, ker obveznica kotira nad nominalno vrednostjo.'),
];

/* =============================== INVESTICIJSKE ODLOČITVE - teorija =============================== */
const ioTeorija = [
  Q('i277f4dd2a9', 'Kaj pove NSV projekta 2 mio €?', [
    'Projekt bo v življenjski dobi ustvaril 2 mio € računovodskega dobička',
    'Vsota nediskontiranih donosov presega izdatek za 2 mio €',
    'Vrednost podjetja se zaradi projekta poveča za 2 mio €',
    'Projekt bo vlagateljem prinesel 2 mio € dividend'], 2,
    'NSV je sedanja vrednost donosov, zmanjšana za izdatek, pri zahtevani donosnosti. Pove, za koliko evrov projekt poveča vrednost podjetja.'),
  Q('i28a89104c1', 'Projekta X in Y sta neodvisna, oba imata pozitivno NSV, X višjo. Kaj naredi podjetje brez omejitve kapitala?', [
    'Izvede samo X, ker ima višjo NSV',
    'Izvede oba projekta',
    'Izvede samo projekt z višjo IRR',
    'Izvede projekt s krajšo dobo povračila'], 1,
    'Pri neodvisnih projektih sprejmemo vse s pozitivno NSV, ker vsak poveča vrednost podjetja. Izbira med njimi je potrebna le, če se izključujeta.'),
  Q('i7b51fb39a7', 'Kdaj ima projekt lahko več notranjih stopenj donosa?', [
    'Kadar denarni tokovi večkrat spremenijo predznak',
    'Kadar je življenjska doba daljša od deset let',
    'Kadar je diskontna stopnja projekta višja od njegove IRR',
    'Kadar so vsi donosi po začetnem izdatku enaki'], 0,
    'Vsaka sprememba predznaka lahko prinese novo ničlo profila NSV (npr. velik izdatek za sanacijo na koncu). Takrat IRR ni zanesljiva, NSV pa je.'),
  Q('i0625e526ee', 'Projekt ima IRR 18 % in WACC 10 %. Zakaj je njegova MIRR nižja od 18 %?', [
    'Ker MIRR ne upošteva začetnega izdatka',
    'Ker MIRR diskontira vse donose po višji stopnji, kot je IRR',
    'Ker MIRR upošteva davke, IRR pa ne',
    'Ker MIRR predpostavlja reinvestiranje donosov po WACC'], 3,
    'IRR implicitno predpostavlja, da se vmesni donosi obrestujejo po IRR. MIRR jih obrestuje po realnejšem WACC, zato je bližje WACC.'),
  Q('i788ab37043', 'Kaj je Fisherjeva točka dveh medsebojno izključujočih projektov?', [
    'Diskontna stopnja, pri kateri je NSV obeh projektov enaka nič',
    'Diskontna stopnja, pri kateri imata projekta enako NSV',
    'Povprečje IRR obeh projektov',
    'Leto, v katerem se obema projektoma povrne izdatek'], 1,
    'V Fisherjevi točki se profila NSV sekata. Izračunamo jo kot IRR razlike denarnih tokov obeh projektov.'),
  Q('ie803f7f522', 'Kaj je glavna slabost (nediskontirane) dobe povračila?', [
    'Ne upošteva donosov po povrnitvi izdatka in časovne vrednosti denarja',
    'Zahteva oceno WACC, ki je za posamezen projekt v praksi ni mogoče izračunati',
    'Vedno izbere projekt z nižjo NSV, ne glede na velikost in tveganje',
    'Uporabna je samo pri projektih, ki imajo v vseh letih enake donose'], 0,
    'Doba povračila šteje le leta do povrnitve izdatka in ne diskontira. Projekt z velikimi poznimi donosi je zato videti slabši, kot je.'),
  Q('i2b1058cdc1', 'Kako se diskontirana doba povračila razlikuje od navadne pri projektu s pozitivnimi donosi in WACC 10 %?', [
    'Je vedno krajša, ker upošteva tudi preostalo vrednost',
    'Je enaka, če so donosi enakomerni',
    'Je daljša, ker so sedanje vrednosti donosov manjše',
    'Je lahko daljša ali krajša, odvisno od velikosti izdatka'], 2,
    'Diskontirani donosi so manjši od nominalnih, zato je za povrnitev izdatka potrebnih več let.'),
  Q('i3d7f9cea6b', 'Kdaj je indeks donosnosti (PI) še posebej uporaben?', [
    'Ko se izključujoča projekta razlikujeta po življenjski dobi',
    'Ko je kapital omejen in izbiramo med neodvisnimi projekti',
    'Ko denarni tokovi projekta večkrat spremenijo predznak',
    'Ko projekt nima začetnega izdatka in so vsi tokovi pozitivni'], 1,
    'PI pove, koliko SV donosov dobimo na evro izdatka. Pri omejenem kapitalu projekte razvrstimo po PI, da z danim zneskom dosežemo največjo skupno NSV.'),
  Q('id096c8d94f', 'Kaj pomeni indeks donosnosti 0,95?', [
    'Projekt ima negativno NSV in ga zavrnemo',
    'Projekt ima IRR 95 % in ga sprejmemo',
    'Projekt se povrne v 0,95 leta',
    'Projekt ima NSV enako 95 % izdatka'], 0,
    'PI = SV donosov / I₀ = 1 + NSV / I₀. PI < 1 pomeni NSV < 0, zato projekt zavrnemo.'),
  Q('ie70bd252bd', 'Podjetje bi novo skladišče postavilo na lastnem zemljišču, ki bi ga sicer lahko prodalo za 300 000 €. Kako to upoštevamo pri oceni projekta?', [
    'Ne upoštevamo, ker je zemljišče že v lasti podjetja',
    'Upoštevamo le, če je podjetje zemljišče kupilo v zadnjem letu dni',
    'Upoštevamo kot zmanjšanje WACC projekta',
    'Kot oportunitetni strošek (po davkih) v začetnem izdatku'], 3,
    'Če projekt izvedemo, se podjetje odpove izkupičku od prodaje. Ta izgubljeni denarni tok je oportunitetni strošek in sodi v izdatek projekta.'),
  Q('ifb3e7d84e5', 'Projekt bo financiran s posojilom. Ali obresti odštejemo pri oceni denarnih tokov projekta?', [
    'Da, ker so obresti denarni odliv',
    'Ne, ker je strošek financiranja že v diskontni stopnji',
    'Da, vendar le obresti v prvem letu',
    'Ne, ker obresti pri projektih niso davčno priznan odhodek podjetja'], 1,
    'Denarne tokove diskontiramo z WACC, ki že vsebuje strošek dolga (po davkih). Če bi obresti odšteli še v tokovih, bi jih šteli dvakrat.'),
  Q('if825e6750d', 'Kako upoštevamo povečanje neto obratnega kapitala, ki ga potrebuje projekt?', [
    'Kot odliv na začetku in priliv ob koncu projekta',
    'Kot strošek, ki se amortizira skozi življenjsko dobo',
    'Ne upoštevamo ga, ker se ne prikaže v izkazu poslovnega izida',
    'Kot odliv na začetku brez kasnejšega priliva'], 0,
    'Zaloge in terjatve, zmanjšane za obveznosti do dobaviteljev, vežejo denar ob zagonu; ob koncu projekta se sprostijo in vrnejo kot priliv.'),
  Q('i793cc4dfb3', 'Kateri izraz je enak denarnemu toku iz poslovanja projekta (P prihodki, S stroški brez amortizacije, Am amortizacija, t davčna stopnja)?', [
    '(P − S − Am)(1 − t)',
    '(P − S)(1 − t) − Am',
    '(P − S)(1 − t) + t · Am',
    '(P − S − Am)(1 − t) − t · Am'], 2,
    '(P − S − Am)(1 − t) + Am = (P − S)(1 − t) + t · Am. Drugi člen je davčni ščit amortizacije.'),
  Q('i56e049f5ec', 'Napovedi prodaje projekta so v današnjih cenah, WACC pa je izračunan iz tržnih (nominalnih) donosnosti. Kakšna je posledica?', [
    'NSV je precenjena, ker so tokovi previsoki',
    'NSV je pravilna, ker se inflacija v števcu in imenovalcu izniči',
    'NSV je podcenjena, ker inflacijo vsebuje le imenovalec',
    'Napake ni, če je inflacija nižja od 2 %'], 2,
    'Nominalna diskontna stopnja vsebuje pričakovano inflacijo. Tokovi v stalnih cenah so zato premajhni in NSV je podcenjena; dobri projekti se zavračajo.'),
  Q('i41f1530142', 'Oprema se ob koncu projekta proda za 50 000 €, knjigovodska vrednost je 20 000 €, davčna stopnja 20 %. Kateri priliv upoštevamo?', [
    '50 000 €, ker je to tržna cena',
    '40 000 €, ker je obdavčen ves izkupiček',
    '44 000 €, ker je obdavčen le dobiček od prodaje',
    '30 000 €, ker upoštevamo le razliko do knjigovodske vrednosti'], 2,
    'Davek se plača od dobička pri prodaji: (50 000 − 20 000) · 0,2 = 6000 €. Neto priliv = 50 000 − 6000 = 44 000 €.'),
];

/* =============================== INVESTICIJSKE ODLOČITVE - računske =============================== */
const ioRac = [
  Q('i5e8578b0ef', 'Laboratorij za zobne proteze kupi 3D-tiskalnik za 240 tisoč €. Neto denarni tokovi v letih 1 do 4 so 70, 90, 100 in 60 tisoč €, zahtevana donosnost je 9 %. Kolikšna je NSV?', [
    '80,00 tisoč €', '19,70 tisoč €', '259,70 tisoč €', '12,70 tisoč €'], 1,
    'NSV = −240 + 70/1,09 + 90/1,09² + 100/1,09³ + 60/1,09⁴ = −240 + 259,70 = 19,70 tisoč €. 80 je nediskontirana vsota.'),
  Q('i42789bd39f', 'Projekt: izdatek 240 tisoč €, nato 70, 90, 100 in 60 tisoč € v letih 1 do 4. Kolikšna je notranja stopnja donosa (IRR)?', [
    '9,00 %', '11,17 %', '12,70 %', '14,30 %'], 2,
    'IRR je stopnja, pri kateri je NSV = 0. S poskusi (bisekcijo) dobimo 12,70 %. Ker je IRR > 9 %, je NSV pri 9 % pozitivna.'),
  Q('idb7f755a59', 'Projekt: izdatek 240 tisoč €, nato 70, 90, 100 in 60 tisoč € v letih 1 do 4, WACC 9 %. Kolikšna je MIRR (reinvestiranje po WACC)?', [
    '11,17 %', '12,70 %', '7,46 %', '12,41 %'], 0,
    'Prihodnja vrednost donosov v letu 4 = 70 · 1,09³ + 90 · 1,09² + 100 · 1,09 + 60 = 366,58; MIRR = (366,58 / 240)^(1/4) − 1 = 11,17 %.'),
  Q('i19cbfc056d', 'Projekt: izdatek 240 tisoč €, nato 70, 90, 100 in 60 tisoč € v letih 1 do 4. Kolikšna je doba povračila (donosi enakomerno med letom)?', [
    '3,00 leta', '2,89 leta', '3,54 leta', '2,80 leta'], 3,
    'Kumulativno: −240, −170, −80, +20. Po 2 letih manjka 80, v 3. letu pride 100: 2 + 80/100 = 2,80 leta.'),
  Q('ifb99990e6f', 'Projekt: izdatek 240 tisoč €, nato 70, 90, 100 in 60 tisoč € v letih 1 do 4, WACC 9 %. Kolikšna je diskontirana doba povračila?', [
    '2,80 leta', '3,54 leta', '3,23 leta', '4,00 leta'], 1,
    'SV donosov: 64,22; 75,75; 77,22; 42,51. Kumulativa po 3 letih je −22,81, zato 3 + 22,81/42,51 = 3,54 leta.'),
  Q('i27107a88c1', 'Projekt: izdatek 240 tisoč €, SV donosov pri WACC 9 % je 259,70 tisoč €. Kolikšen je indeks donosnosti?', [
    '1,082', '0,924', '0,082', '1,197'], 0,
    'PI = SV donosov / I₀ = 259,70 / 240 = 1,082 (= 1 + NSV/I₀ = 1 + 19,70/240).'),
  Q('i989d695c10', 'Izključujoča projekta (tisoč €): X: −500; 300, 250, 100 in Y: −500; 50, 150, 520. Pri kateri diskontni stopnji imata enako NSV?', [
    '14,89 %', '17,21 %', '11,15 %', '8,00 %'], 2,
    'Fisherjeva točka je IRR razlike tokov X − Y: 0; 250, 100, −420. Bisekcija da 11,15 %. IRR posameznih projektov sta 17,21 % (X) in 14,89 % (Y).'),
  Q('icaaca1b44d', 'Izključujoča projekta (tisoč €): X: −500; 300, 250, 100 (IRR 17,21 %) in Y: −500; 50, 150, 520 (IRR 14,89 %). WACC je 8 %. Katerega izberemo?', [
    'X, ker ima višjo IRR', 'Y, ker ima višjo NSV (87,69 proti 71,50)', 'X, ker ima višjo IRR in se izdatek povrne prej', 'Oba, ker imata pri 8 % pozitivno NSV in IRR nad WACC'], 1,
    'Pri 8 % (pod Fisherjevo točko 11,15 %) ima Y višjo NSV: 87,69 proti 71,50 tisoč €. IRR bi izbrala X, a odločamo po NSV.'),
  Q('i0d13ddf8ba', 'Nova linija prinese 400 tisoč € prihodkov na leto, stroški brez amortizacije so 180 tisoč €, amortizacija 80 tisoč €, davčna stopnja 20 %. Kolikšen je letni denarni tok iz poslovanja?', [
    '112 tisoč €', '176 tisoč €', '220 tisoč €', '192 tisoč €'], 3,
    'EBIT = 400 − 180 − 80 = 140; EBIT po davkih = 112; prištejemo amortizacijo: 112 + 80 = 192 tisoč €. Enako: 220 · 0,8 + 0,2 · 80 = 192.'),
  Q('i90664e0bcb', 'Oprema za 200 000 € se amortizira linearno 4 leta, davčna stopnja je 20 %, diskontna stopnja 10 %. Kolikšna je sedanja vrednost davčnih prihrankov amortizacije?', [
    '40 000 €', '31 699 €', '10 000 €', '158 493 €'], 1,
    'Letna amortizacija 50 000 €, davčni prihranek 0,2 · 50 000 = 10 000 € na leto. SV = 10 000 · DFA(10 %, 4) = 10 000 · 3,1699 = 31 699 €.'),
  Q('i664a8e9b84', 'Ob koncu projekta se oprema proda za 30 tisoč € (knjigovodska vrednost 10 tisoč €) in sprosti 25 tisoč € neto obratnega kapitala. Davčna stopnja je 20 %. Kolikšen je končni denarni tok?', [
    '55 tisoč €', '49 tisoč €', '51 tisoč €', '26 tisoč €'], 2,
    'Davek od dobička pri prodaji = (30 − 10) · 0,2 = 4; izkupiček po davkih 26; skupaj s sprostitvijo obratnega kapitala 26 + 25 = 51 tisoč €.'),
  Q('i46abc5602d', 'Pekarna kupi peč za 300 tisoč €, montaža stane 20 tisoč €. Zaloge in terjatve se povečajo za 45 tisoč €, obveznosti do dobaviteljev za 15 tisoč €. Lani je plačala 12 tisoč € za študijo izvedljivosti. Kolikšen je začetni izdatek?', [
    '362 tisoč €', '365 tisoč €', '320 tisoč €', '350 tisoč €'], 3,
    'Izdatek = 300 + 20 + (45 − 15) = 350 tisoč €. Študija je nepovratni strošek in je ne upoštevamo.'),
  Q('i98bbc51955', 'Ob zamenjavi stroja podjetje staro opremo proda za 40 tisoč €, njena knjigovodska vrednost je 60 tisoč €. Davčna stopnja je 20 %. Kolikšen je neto priliv od prodaje stare opreme?', [
    '44 tisoč €', '36 tisoč €', '40 tisoč €', '32 tisoč €'], 0,
    'Prodaja pod knjigovodsko vrednostjo ustvari izgubo 20 tisoč €, ki zniža davek za 0,2 · 20 = 4 tisoč €. Neto priliv = 40 + 4 = 44 tisoč €.'),
];

/* =============================== ANALIZA TVEGANJA PROJEKTA - teorija =============================== */
const atTeorija = [
  Q('ie2317cbd64', 'Zakaj pri projektu s pozitivno NSV opravimo še analizo tveganja?', [
    'Ker je NSV izračunana iz ocen, ki so lahko napačne',
    'Ker zakon zahteva analizo tveganja za vsako naložbo',
    'Ker pozitivna NSV pomeni, da je projekt tvegan',
    'Ker NSV ne upošteva časovne vrednosti denarja'], 0,
    'Denarni tokovi so ocene. Analiza tveganja pokaže, kako se NSV spremeni, če se ocene ne uresničijo, in katere predpostavke so kritične.'),
  Q('ie3753bb387', 'Kako poteka analiza občutljivosti?', [
    'Vse spremenljivke hkrati nastavimo na pesimistične vrednosti',
    'Spremenimo eno spremenljivko, druge ostanejo osnovne',
    'Računalnik naključno izbira vrednosti vseh spremenljivk',
    'Poiščemo diskontno stopnjo, pri kateri je NSV enaka nič'], 1,
    'Pri analizi občutljivosti spreminjamo po eno spremenljivko (npr. ±10 %) in opazujemo spremembo NSV.'),
  Q('i73c36526e6', 'Na grafu analize občutljivosti je premica za prodajno ceno bolj strma od premice za količino. Kaj to pomeni?', [
    'Cena bo z večjo verjetnostjo drugačna od napovedi kot količina',
    'Projekt ima pozitivno NSV pri vseh mogočih prodajnih cenah',
    'NSV se bolj odziva na ceno, zato je cena kritična',
    'Prodana količina nima nobenega vpliva na NSV projekta'], 2,
    'Bolj strma premica pomeni večjo spremembo NSV ob enaki odstotni spremembi spremenljivke - spremenljivka je kritična.'),
  Q('i94b30f357d', 'Kaj je glavna slabost analize občutljivosti?', [
    'Ne pove verjetnosti in ne spreminja več spremenljivk hkrati',
    'Zahteva oceno korelacij med vsemi vhodnimi spremenljivkami projekta',
    'Daje samo en izračun NSV, zato ne pokaže nobenega razpona',
    'Uporabna je le pri projektih brez davkov'], 0,
    'Analiza občutljivosti ne pove, kako verjetna je sprememba, in spreminja le eno spremenljivko naenkrat.'),
  Q('i58ba0238a8', 'Kaj scenarijska analiza omogoča v primerjavi z analizo občutljivosti?', [
    'Natančno napoved dejanske NSV projekta',
    'Oceno pričakovane NSV in njene variabilnosti',
    'Izračun IRR brez poskusov in brez preglednice',
    'Odpravo potrebe po oceni diskontne stopnje'], 1,
    'Scenarijem pripišemo verjetnosti, zato lahko izračunamo E[NSV], standardni odklon in koeficient variacije NSV.'),
  Q('ibf93362733', 'Katera trditev o simulaciji Monte Carlo drži?', [
    'Uporablja le tri vnaprej določene scenarije z enakimi verjetnostmi',
    'Ne potrebuje ocen porazdelitev spremenljivk, le njihove osnovne vrednosti',
    'Iz porazdelitev in korelacij spremenljivk oceni celotno porazdelitev NSV',
    'Pove, katera diskontna stopnja je prava za tveganje projekta'], 2,
    'Simulacija večkrat naključno izbere vrednosti iz porazdelitev (z upoštevanjem korelacij) in vsakič izračuna NSV.'),
  Q('i0e374cdd38', 'Kaj je finančna točka preloma po količini?', [
    'Količina, pri kateri je dobiček iz poslovanja enak nič',
    'Količina, pri kateri je denarni tok iz poslovanja enak nič',
    'Količina, pri kateri je doba povračila enaka življenjski dobi',
    'Količina, pri kateri je NSV projekta enaka nič'], 3,
    'Finančna točka preloma upošteva tudi zahtevano donosnost kapitala: NSV = 0. Računovodska točka preloma je pri EBIT = 0.'),
  Q('i9b700a1056', 'Zakaj je finančna točka preloma višja od računovodske?', [
    'Ker računovodska točka preloma ne upošteva amortizacije opreme',
    'Ker mora projekt pokriti še zahtevano donosnost kapitala',
    'Ker finančna točka ne upošteva davkov',
    'Ker računovodska točka upošteva preostalo vrednost opreme'], 1,
    'Pri EBIT = 0 se vložek le povrne prek amortizacije, brez donosa. Za NSV = 0 mora projekt zaslužiti še strošek kapitala.'),
  Q('iae7cc2888b', 'Kaj predstavlja IRR v okviru analize točke preloma?', [
    'Točko preloma za diskontno stopnjo',
    'Točko preloma za prodajno ceno',
    'Računovodsko točko preloma',
    'Pričakovano NSV vseh scenarijev'], 0,
    'IRR je diskontna stopnja, pri kateri je NSV = 0, torej točka preloma za strošek kapitala.'),
  Q('i5b462e77d6', 'Podjetje uporablja za vse projekte enoten WACC. Kaj se dogaja?', [
    'Sprejema premalo tveganih projektov in preveč varnih',
    'Vrednost vseh projektov je ocenjena pravilno in nepristransko',
    'Precenjuje NSV tveganih in podcenjuje NSV varnih projektov',
    'Zavrača vse projekte, ki imajo IRR nižjo od nič'], 2,
    'Tvegani projekti bi morali imeti višjo diskontno stopnjo. Z enotnim WACC je njihova NSV previsoka, pri varnih pa prenizka.'),
  Q('ie94cae5265', 'Kako pri metodi primerljivih podjetij (pure play) ocenimo strošek kapitala projekta?', [
    'Vzamemo WACC podjetja in mu prištejemo 2 o. t.',
    'Z beto podjetij iz iste dejavnosti ocenimo r_E in WACC projekta',
    'Uporabimo obrestno mero posojila, s katerim financiramo projekt',
    'Vzamemo IRR podobnih projektov v preteklosti'], 1,
    'Primerljiva podjetja opravljajo le dejavnost projekta, zato njihova beta odraža sistematično tveganje projekta.'),
  Q('iad17d4bc76', 'Kateri projekt podjetje pri subjektivnem pristopu najverjetneje uvrsti v razred z nižjo diskontno stopnjo od WACC?', [
    'Vstop z novim izdelkom na nov trg',
    'Raziskave za povsem novo tehnologijo',
    'Prevzem podjetja v drugi panogi',
    'Zamenjava obstoječega stroja z enakim novim'], 3,
    'Nadomestitev obstoječe opreme ima dobro znane denarne tokove in nizko tveganje; novi trgi in raziskave so bolj tvegani.'),
  Q('i2aca02a61d', 'Pričakovana NSV dveh projektov je enaka, koeficient variacije NSV pa je pri projektu K 0,4 in pri projektu L 1,6. Kaj velja?', [
    'Projekt L je manj tvegan, ker ima višji koeficient',
    'Projekt K ima manj tveganja na enoto pričakovane NSV',
    'Projekta sta enako tvegana, ker imata enako pričakovano NSV',
    'Koeficient variacije pri projektih ni smiseln'], 1,
    'Koeficient variacije = σ / E[NSV]. Nižji pomeni manj tveganja na enoto pričakovane NSV.'),
];

/* =============================== ANALIZA TVEGANJA PROJEKTA - računske =============================== */
const atRac = [
  Q('i5d1a12f756', 'Proizvodnja kolesarskih čelad: naložba 600 tisoč €, 4 leta, linearna amortizacija brez preostale vrednosti. Prodaja 20 000 kosov po 45 €, spremenljivi stroški 28 € na kos, stalni stroški brez amortizacije 120 tisoč € na leto. Davčna stopnja je 20 %, r = 11 %. Kolikšna je NSV?', [
    '39,10 tisoč €', '224,00 tisoč €', '206,00 tisoč €', '−40,80 tisoč €'], 0,
    'Amortizacija 150; EBIT = 20 · 17 − 120 − 150 = 70; denarni tok = 70 · 0,8 + 150 = 206 tisoč € na leto. NSV = 206 · 3,1024 − 600 = 39,10 tisoč €.'),
  Q('i60355382e1', 'Proizvodnja čelad: naložba 600 tisoč €, 4 leta, amortizacija 150 tisoč € na leto, 20 000 kosov, spremenljivi stroški 28 €, stalni 120 tisoč €, davek 20 % (izguba projekta zniža davek drugih dejavnosti), r = 11 %. Kolikšna je NSV, če cena pade s 45 € na 40,50 €?', [
    '−45,28 tisoč €', '−184,27 tisoč €', '−99,89 tisoč €', '−20,00 tisoč €'], 1,
    'Prispevek = 12,50 · 20 000 = 250; EBIT = 250 − 120 − 150 = −20; denarni tok = −20 · 0,8 + 150 = 134; NSV = 134 · 3,1024 − 600 = −184,27 tisoč €.'),
  Q('i3c14dd0d7d', 'Proizvodnja čelad: naložba 600 tisoč €, 4 leta, amortizacija 150 tisoč € na leto, cena 45 €, spremenljivi stroški 28 €, stalni 120 tisoč €, davek 20 %, r = 11 %. Kolikšna je NSV, če prodaja pade z 20 000 na 18 000 kosov?', [
    '−184,27 tisoč €', '5,19 tisoč €', '−45,28 tisoč €', '−99,89 tisoč €'], 2,
    'Prispevek = 17 · 18 000 = 306; EBIT = 36; denarni tok = 36 · 0,8 + 150 = 178,8; NSV = 178,8 · 3,1024 − 600 = −45,28 tisoč €.'),
  Q('i522c9bdd97', 'Proizvodnja čelad: naložba 600 tisoč €, 4 leta, amortizacija 150 tisoč € na leto, cena 45 €, spremenljivi stroški 28 €, stalni 120 tisoč €, davek 20 %, r = 11 %. Pri kateri količini je NSV enaka nič?', [
    '15 882 kosov', '7059 kosov', '20 000 kosov', '19 073 kosov'], 3,
    'Potreben denarni tok = 600 / 3,1024 = 193,40; potreben EBIT = (193,40 − 150) / 0,8 = 54,25; Q = (120 + 150 + 54,25) / 17 = 19 073 kosov.'),
  Q('ice0a4fca80', 'Proizvodnja čelad: cena 45 €, spremenljivi stroški 28 € na kos, stalni stroški brez amortizacije 120 tisoč € na leto, amortizacija 150 tisoč € na leto. Kolikšna je računovodska točka preloma (EBIT = 0)?', [
    '15 882 kosov', '19 073 kosov', '7059 kosov', '6000 kosov'], 0,
    'Q = (stalni stroški + amortizacija) / (cena − spremenljivi stroški) = 270 000 / 17 = 15 882 kosov.'),
  Q('ia2749ffcbd', 'Scenariji NSV projekta: pesimistični −150 tisoč € (verjetnost 0,25), osnovni 40 tisoč € (0,50), optimistični 210 tisoč € (0,25). Kolikšna je pričakovana NSV?', [
    '33,33 tisoč €', '40,00 tisoč €', '35,00 tisoč €', '100,00 tisoč €'], 2,
    'E[NSV] = 0,25 · (−150) + 0,5 · 40 + 0,25 · 210 = −37,5 + 20 + 52,5 = 35 tisoč €. 33,33 je navadno povprečje brez verjetnosti.'),
  Q('ia100b13938', 'Scenariji NSV projekta: −150 tisoč € (verjetnost 0,25), 40 tisoč € (0,50), 210 tisoč € (0,25); pričakovana NSV je 35 tisoč €. Kolikšen je standardni odklon NSV?', [
    '127,38 tisoč €', '16 225 tisoč €', '180,00 tisoč €', '90,07 tisoč €'], 0,
    'σ² = 0,25 · 185² + 0,5 · 5² + 0,25 · 175² = 16 225; σ = √16 225 = 127,38 tisoč €. 16 225 je varianca.'),
  Q('i9b3bc8c76a', 'Pričakovana NSV projekta je 35 tisoč €, standardni odklon NSV 127,38 tisoč €. Kolikšen je koeficient variacije?', [
    '0,27', '3,64', '92,38', '4,46'], 1,
    'KV = σ / E[NSV] = 127,38 / 35 = 3,64. Velik koeficient kaže na zelo tvegan projekt.'),
  Q('i33c9196c29', 'Projekt v novi dejavnosti: beta primerljivih podjetij 1,4, r_f = 3 %, tržna premija 5 %. Projekt bo financiran 70 % z lastniškim kapitalom in 30 % z dolgom po 6 %, davčna stopnja 20 %. Kolikšen je strošek kapitala projekta?', [
    '10,00 %', '8,80 %', '8,44 %', '7,90 %'], 2,
    'r_E = 3 + 1,4 · 5 = 10 %; WACC projekta = 0,7 · 10 + 0,3 · 6 · 0,8 = 7,00 + 1,44 = 8,44 %. Brez davčnega ščita bi dobili 8,80 %.'),
  Q('ibd33cb46d6', 'WACC podjetja je 10 %, za bolj tvegane projekte prišteje 3 o. t. Bolj tvegan projekt: izdatek 100 tisoč €, nato 3 leta po 45 tisoč €. Kolikšna je NSV projekta?', [
    '11,91 tisoč €', '18,09 tisoč €', '35,00 tisoč €', '6,25 tisoč €'], 3,
    'Diskontna stopnja 13 %: NSV = 45 · DFA(13 %, 3) − 100 = 45 · 2,3612 − 100 = 6,25 tisoč €. Pri 10 % bi bila 11,91 (precenjena).'),
];

/* =============================== VIRI FINANCIRANJA - teorija =============================== */
const vfTeorija = [
  Q('i67b290fd37', 'Katera lastnost velja za lastniški kapital, ne pa za dolg?', [
    'Ima dospetje, ob katerem ga je treba vrniti',
    'Donos zanj je pogodbena obveznost podjetja',
    'Nima dospetja in dividenda ni obvezna',
    'Strošek zanj zmanjša davčno osnovo'], 2,
    'Lastniški kapital je trajen vir, dividende pa podjetje izplača po odločitvi lastnikov. Dolg ima dospetje in obvezne obresti.'),
  Q('i60e437ccca', 'Kaj je prednostna pravica navadnih delničarjev?', [
    'Pravica do prednostnega izplačila dividende pred drugimi delničarji',
    'Pravica do nakupa novih delnic sorazmerno z obstoječim deležem',
    'Pravica do poplačila pred upniki ob stečaju',
    'Pravica do glasovanja o višini obrestne mere posojil'], 1,
    'Prednostna pravica omogoča obstoječim delničarjem, da pri novi izdaji ohranijo svoj lastniški delež in se izognejo razvodenitvi.'),
  Q('i61efb00ec9', 'Katera trditev o prednostnih delnicah drži?', [
    'Stalna dividenda, prednost pred navadnimi delnicami, praviloma brez glasovanja',
    'Imajo glasovalno pravico in spremenljivo dividendo, enako kot navadne delnice',
    'So dolg, zato so njihove dividende davčno priznan odhodek',
    'Pri likvidaciji so poplačane pred vsemi upniki'], 0,
    'Prednostne delnice so hibrid: stalna dividenda in prednost pred navadnimi delničarji, a za upniki; dividenda ni davčno priznana.'),
  Q('ie9dd0105ab', 'Zakaj zagonsko podjetje težko pridobi bančno posojilo?', [
    'Ker banke posojajo samo podjetjem, ki kotirajo na borzi',
    'Ker zakon prepoveduje posojila podjetjem, mlajšim od petih let',
    'Ker so obrestne mere za mala podjetja vedno nič',
    'Ker nima stabilnega denarnega toka za obresti in glavnico'], 3,
    'Dolg zahteva redna plačila. Zagonsko podjetje ima pogosto negativne denarne tokove, zato se financira z lastniškim kapitalom (angeli, skladi tveganega kapitala).'),
  Q('i1c452640d2', 'Kaj je značilno za sklade tveganega kapitala?', [
    'Kupujejo samo obveznice velikih podjetij z visoko bonitetno oceno',
    'Vstopijo za nekaj let, sodelujejo pri upravljanju in zahtevajo visoko donosnost',
    'Mladim podjetjem posojajo denar po obrestni meri, nižji od bančne',
    'Vlagajo samo v zrela podjetja, ki že dolgo kotirajo na borzi'], 1,
    'Skladi tveganega kapitala prevzamejo lastniški delež v mladih podjetjih, imajo predstavnike v upravi in izstopijo s prodajo ali javno ponudbo.'),
  Q('ia0c503a173', 'Kaj pomeni prevzem izdaje (underwriting) pri javni ponudbi delnic?', [
    'Banka odkupi celo izdajo in nosi tveganje neprodanih delnic',
    'Investicijska banka delnice le posreduje in ne prevzame nobenega tveganja',
    'Podjetje delnice proda neposredno vlagateljem brez posrednika',
    'Delnice kupijo samo obstoječi delničarji'], 0,
    'Pri prevzemu izdaje banka podjetju zagotovi znesek in sama prodaja delnice. Pri komisijski prodaji (best effort) tveganje ostane podjetju.'),
  Q('i9278965de3', 'Kaj je podcenjenost pri prvi javni ponudbi delnic (IPO)?', [
    'Cena delnic po izdaji dolgoročno pade pod izdajno ceno',
    'Banka zaračuna provizijo, nižjo od dogovorjene',
    'Izdajna cena je nižja od tečaja ob začetku trgovanja',
    'Podjetje izda manj delnic, kot jih je napovedalo'], 2,
    'Delnice se prvi dan pogosto podražijo. Razlika med tečajem in izdajno ceno je posredni strošek izdaje (»denar, ostal na mizi«).'),
  Q('i049ba340cc', 'Zakaj tečaj delnice ob objavi nove izdaje delnic praviloma pade?', [
    'Ker se zmanjša število delnic v obtoku',
    'Ker trg izdajo razume kot znak, da so delnice precenjene',
    'Ker mora podjetje zaradi stroškov izdaje za nekaj let zmanjšati dividende',
    'Ker nova izdaja zniža zadolženost podjetja'], 1,
    'Zaradi asimetrije informacij uprava raje izdaja delnice, ko meni, da so precenjene. Trg to predvidi in ceno zniža.'),
  Q('i82a7c992bf', 'Kaj je slabost javne kotacije delnic za podjetje?', [
    'Težji dostop do dodatnega lastniškega kapitala',
    'Manjša likvidnost premoženja lastnikov',
    'Ni mogoče določiti tržne vrednosti podjetja',
    'Razkritja, stroški poročanja in nevarnost prevzema'], 3,
    'Kotacija prinaša dostop do kapitala in likvidnost, a tudi javno poročanje, stroške in izgubo nadzora nad lastniško strukturo.'),
  Q('i2a64b6631e', 'Kdaj se podjetju najbolj splača odpoklicati obveznice?', [
    'Ko tržne obrestne mere padejo precej pod kuponsko mero',
    'Ko tržne obrestne mere zrastejo precej nad kuponsko mero',
    'Ko obveznica kotira pod nominalno vrednostjo',
    'Ko je do dospetja manj kot en mesec'], 0,
    'Ob padcu obrestnih mer podjetje izda nov, cenejši dolg in z izkupičkom odpokliče staro obveznico (refinanciranje), tudi ob plačilu premije za odpoklic.'),
  Q('i870bb9de13', 'Zakaj vlagatelji za odpoklicno obveznico zahtevajo višjo donosnost kot za enako neodpoklicno?', [
    'Ker odpoklicne obveznice nimajo kuponov in se prodajajo z diskontom',
    'Ker jo podjetje odpokliče, ko je to zanje najmanj ugodno',
    'Ker so odpoklicne obveznice vedno izdane brez zavarovanja s premoženjem',
    'Ker imajo odpoklicne obveznice vedno daljšo ročnost od drugih'], 1,
    'Do odpoklica pride, ko obrestne mere padejo; vlagatelj mora denar znova vložiti po nižji meri. Za to tveganje zahteva premijo.'),
  Q('i0455e813d0', 'Obveznice z obveznim presihajočim skladom kotirajo po 96 % nominalne vrednosti. Kako podjetje letos najceneje umakne zahtevani del izdaje?', [
    'Z žrebom in odkupom po nominalni vrednosti',
    'S plačilom premije za odpoklic vsem imetnikom',
    'Z odkupom na trgu po tržni ceni',
    'Z izdajo novih delnic v zameno za obveznice'], 2,
    'Pod nominalno vrednostjo je ceneje kupiti na trgu (96 %). Nad nominalno vrednostjo bi podjetje uporabilo žreb po nominalni vrednosti.'),
  Q('ieaddd0584a', 'Kaj so omejitvene zaveze (covenants) v posojilni pogodbi?', [
    'Obveznost banke, da posojilo ob dospetju samodejno podaljša za enako obdobje',
    'Pravica podjetja, da posojilo kadarkoli predčasno vrne brez nadomestila',
    'Zavarovanje posojila z zastavo nepremičnine ali zalog podjetja',
    'Pogoji, ki omejujejo dolžnika, npr. najvišjo zadolženost ali dividende'], 3,
    'Zaveze ščitijo upnike pred prelivanjem premoženja k lastnikom, a podjetju zmanjšajo manevrski prostor.'),
  Q('i01b0f950d1', 'Kaj je zamenljiva obveznica?', [
    'Obveznica, ki jo imetnik lahko zamenja za delnice izdajatelja',
    'Obveznica, ki jo lahko izdajatelj odpokliče pred dospetjem',
    'Obveznica, katere kupon se vsako leto spreminja z obrestno mero na trgu',
    'Obveznica, zavarovana s hipoteko na nepremičnini'], 0,
    'Zamenljiva obveznica daje imetniku možnost zamenjave v delnice. Zato ima praviloma nižji kupon od navadne obveznice.'),
];

/* =============================== VIRI FINANCIRANJA - računske =============================== */
const vfRac = [
  Q('i4ab72973b9', 'Podjetje izda 500 000 delnic po 24 €. Provizija banke je 6 % bruto zneska, drugi stroški izdaje 300 000 €. Kolikšni so stroški izdaje v odstotku bruto zneska?', [
    '6,00 %', '8,50 %', '9,29 %', '2,50 %'], 1,
    'Bruto 12 mio €; neto = 12 · 0,94 − 0,3 = 10,98 mio €. Stroški = 1,02 mio € = 8,50 % bruto zneska (9,29 % bi dobili, če bi delili z neto zneskom).'),
  Q('i78082784db', 'Delnica kotira po 30 €. Delničar lahko na vsake 4 stare delnice kupi 1 novo po 22 €. Kolikšna je teoretična vrednost pravice na eno staro delnico?', [
    '1,60 €', '2,00 €', '8,00 €', '28,40 €'], 0,
    'Teoretična cena po izdaji = (4 · 30 + 22) / 5 = 28,40 €; vrednost pravice = 30 − 28,40 = 1,60 €.'),
  Q('i6e7886658c', 'Podjetje ima 4 mio delnic in 12 mio € čistega dobička. Izda 1 mio novih delnic; naložba čisti dobiček poveča na 13 mio €. Kolikšen je EPS po izdaji?', [
    '3,00 €', '3,25 €', '2,40 €', '2,60 €'], 3,
    'EPS = 13 / 5 = 2,60 €. Pred izdajo je bil 3,00 €; dobiček je zrasel počasneje od števila delnic, zato EPS pade (razvodenitev).'),
  Q('i8c71d882be', 'Obveznica: nominalna vrednost 1000 €, letni kupon 6 %, 10 let do dospetja, cena 1060 €. Odpoklicati jo je mogoče čez 4 leta po 1030 €. Kolikšna je donosnost do odpoklica (YTC)?', [
    '5,21 %', '5,66 %', '5,00 %', '4,33 %'], 2,
    'YTC: 1060 = 60 · DFA(y, 4) + 1030 / (1 + y)⁴ → y = 5,00 %. YTM do dospetja je 5,21 %; brez premije za odpoklic bi YTC znašala 4,33 %.'),
  Q('iba3e7ea977', 'Podjetje mora čez 5 let poplačati 10 mio € obveznic. Za presihajoči sklad bo konec vsakega leta enak znesek vlagalo na depozit po 4 % letno. Koliko mora vložiti na leto?', [
    '2,00 mio €', '1,78 mio €', '1,85 mio €', '2,25 mio €'], 2,
    'Znesek = 10 / FVIFA(4 %, 5) = 10 / 5,4163 = 1,85 mio €. Brez obresti bi bilo 2,00 mio €; 1,78 mio € velja za vplačila na začetku leta.'),
  Q('i40b924507e', 'Sklad tveganega kapitala vloži 2 mio € v mlado podjetje za 5 let in zahteva 35 % letno. Ob izstopu pričakuje vrednost podjetja 20 mio €. Kolikšen lastniški delež zahteva?', [
    '10,0 %', '27,5 %', '44,8 %', '13,5 %'], 2,
    'Ob izstopu mora imeti 2 · 1,35⁵ = 8,97 mio €; delež = 8,97 / 20 = 44,8 %. 27,5 % bi dobili z navadnim (ne obrestno-obrestnim) računom.'),
  Q('ie7813766fb', 'Pri prvi javni ponudbi podjetje proda 2 mio delnic po 15 €, prvi dan trgovanja tečaj zapre pri 18 €. Koliko »denarja je ostalo na mizi«?', [
    '30 mio €', '6 mio €', '36 mio €', '3 mio €'], 1,
    'Podcenjenost = (18 − 15) · 2 mio = 6 mio €. Toliko več bi podjetje lahko iztržilo, če bi delnice prodalo po tržni ceni.'),
  Q('i0a48637468', 'Posojilo 1,2 mio € se odplačuje v 4 enakih letnih obrokih glavnice po 300 tisoč €, obrestna mera je 5 % od neodplačanega dela. Koliko obresti plača podjetje v 2. letu?', [
    '60 tisoč €', '30 tisoč €', '345 tisoč €', '45 tisoč €'], 3,
    'Po prvem obroku ostane 900 tisoč € glavnice; obresti v 2. letu = 0,05 · 900 = 45 tisoč €. Celotno plačilo 2. leta je 345 tisoč €.'),
];

/* =============================== STRUKTURA KAPITALA - teorija =============================== */
const scTeorija = [
  Q('i5d170d99b8', 'Kaj sestavlja strukturo kapitala podjetja?', [
    'Vse obveznosti in kapital na pasivi bilance stanja',
    'Lastniški kapital in dolgoročni finančni dolg',
    'Kratkoročna sredstva in kratkoročne obveznosti',
    'Zaloge, terjatve in obveznosti do dobaviteljev'], 1,
    'Struktura kapitala je razmerje med lastniškim kapitalom in finančnim dolgom. Poslovne obveznosti so del obratnega kapitala.'),
  Q('ibd970ae2c0', 'Od česa je odvisen poslovni vzvod (DOL)?', [
    'Od deleža stalnih stroškov v stroških poslovanja',
    'Od deleža finančnega dolga v strukturi kapitala podjetja',
    'Od davčne stopnje podjetja',
    'Od deleža izplačanega dobička'], 0,
    'Stalni stroški povečajo odziv EBIT na spremembo prodaje: DOL = (S − VC) / EBIT.'),
  Q('i966e15d54b', 'Kaj meri finančni vzvod DFL = EBIT / (EBIT − obresti)?', [
    'Odstotno spremembo prodaje ob spremembi EBIT za 1 %',
    'Delež dolga v sredstvih podjetja',
    'Odstotno spremembo EBT ob spremembi EBIT za 1 %',
    'Razmerje med tržno in knjigovodsko vrednostjo dolga podjetja'], 2,
    'Obresti so stalen strošek financiranja; večje kot so, bolj se dobiček (in EPS) odzove na spremembo EBIT.'),
  Q('i2465938bdf', 'Kdaj dodatni dolg poveča ROE?', [
    'Kadar je obrestna mera na dolg višja od donosnosti sredstev',
    'Vedno, ker so obresti davčno priznan odhodek podjetja',
    'Nikoli, ker dolg vedno poveča tveganje lastnikov podjetja',
    'Kadar sredstva pred obrestmi zaslužijo več od obrestne mere'], 3,
    'Če sredstva, financirana z dolgom, zaslužijo več, kot stane dolg, razlika pripade lastnikom in ROE raste. V nasprotnem primeru ROE pade.'),
  Q('i6ee46c0974', 'Kako dolg vpliva na tveganje lastnikov, če se poslovanje ne spremeni?', [
    'Poveča variabilnost ROE, poslovno tveganje pa ostane enako',
    'Zmanjša tveganje lastnikov, ker del poslovnega tveganja prevzamejo upniki',
    'Ne vpliva, ker je tveganje odvisno le od dejavnosti',
    'Poveča poslovno tveganje, finančno pa zmanjša'], 0,
    'Dolg doda finančno tveganje: enaka nihanja EBIT se prenesejo na manjši lastniški kapital, zato ROE niha bolj.'),
  Q('i6b632b7424', 'Kaj trdita Modigliani in Miller v svetu brez davkov in drugih nepopolnosti?', [
    'Optimalna struktura je 100 % dolga',
    'Struktura kapitala ne vpliva na vrednost podjetja',
    'Optimalna struktura je 100 % lastniškega kapitala',
    'Vrednost podjetja je največja pri natanko 50 % dolga'], 1,
    'V popolnem trgu cenejši dolg izniči rast r_E, WACC in vrednost podjetja ostaneta enaka ne glede na zadolženost.'),
  Q('ica41ba7c91', 'Zakaj po MM brez davkov WACC ostane enak, ko podjetje zamenja lastniški kapital za cenejši dolg?', [
    'Ker se strošek dolga ob zadolževanju zviša na raven r_E',
    'Ker se davčni ščit izniči s pričakovanimi stroški stečaja',
    'Ker r_E zraste ravno toliko, da tehtano povprečje ostane enako',
    'Ker se uteži lastniškega kapitala in dolga v WACC ne spremenijo'], 2,
    'r_E = r_A + (r_A − r_D) · D/E: lastniki nosijo več tveganja in zahtevajo več, tehtano povprečje pa ostane r_A.'),
  Q('i03a9df9f39', 'Kaj trdi teorija tempiranja trga (market timing) o financiranju podjetij?', [
    'Podjetja vedno najprej porabijo zadržani dobiček, šele nato dolg',
    'Delnice izdajo ob visokih tečajih, dolg ob nizkih obrestnih merah',
    'Podjetja ohranjajo strukturo kapitala, enako povprečju svoje panoge',
    'Podjetja se zadolžujejo, dokler se WACC ne začne zviševati'], 1,
    'Po teoriji tempiranja trga podjetja izkoriščajo ugodne razmere: delnice izdajo, ko so precenjene, dolg najamejo, ko je poceni. Struktura kapitala je posledica preteklih odločitev.'),
  Q('ie47adc77ad', 'Kaj po teoriji tehtanja določa optimalno strukturo kapitala?', [
    'Ravnotežje med davčnim ščitom in stroški finančne stiske',
    'Razpoložljivost zadržanega dobička za financiranje naložb',
    'Gibanje tečajev delnic na borzi v zadnjem letu',
    'Struktura kapitala največjega konkurenta v panogi'], 0,
    'Podjetje se zadolžuje, dokler dodatna korist davčnega ščita presega dodatne pričakovane stroške finančne stiske.'),
  Q('i84397d2bfb', 'Kateri je posredni strošek finančne stiske?', [
    'Plačilo nagrade stečajnemu upravitelju',
    'Odhod kupcev, ki se bojijo za garancije in servis',
    'Sodne takse in pravni stroški v stečajnem postopku',
    'Redne obresti na obstoječi bančni dolg'], 1,
    'Posredni stroški nastanejo že pred stečajem: kupci, dobavitelji in zaposleni se umikajo, uprava opušča naložbe.'),
  Q('i1f79fb78bf', 'Kaj je problem premajhnega investiranja pri visoko zadolženem podjetju?', [
    'Uprava vlaga v projekte z negativno NSV, da bi povečala obseg podjetja',
    'Podjetje ne more pridobiti nobenega posojila',
    'Lastniki zavrnejo projekte s pozitivno NSV, ker bi koristi dobili upniki',
    'Banke zahtevajo, da podjetje investira več, kot je potrebno'], 2,
    'Če bi donos novega projekta pretežno poplačal upnike, lastniki nimajo interesa vložiti svojega denarja, čeprav je NSV pozitivna.'),
  Q('i26cbd02008', 'Kakšen je vrstni red financiranja po teoriji vrstnega reda (pecking order)?', [
    'Nove delnice, dolg, zadržani dobiček',
    'Dolg, zadržani dobiček, nove delnice',
    'Zadržani dobiček, nove delnice, dolg',
    'Zadržani dobiček, dolg, nove delnice'], 3,
    'Zaradi asimetrije informacij in stroškov izdaje so notranji viri najcenejši, nove delnice pa najdražje in pošljejo slab signal.'),
  Q('i99fd45e734', 'Zakaj so po teoriji vrstnega reda zelo dobičkonosna podjetja pogosto malo zadolžena?', [
    'Ker naložbe financirajo z zadržanim dobičkom',
    'Ker jim banke zaradi regulative ne smejo posojati',
    'Ker imajo zaradi dobičkov nižjo davčno stopnjo',
    'Ker po zakonu ne smejo imeti več kot 20 % dolga v virih'], 0,
    'Po tej teoriji optimalne strukture ni; zadolženost je posledica tega, koliko notranjih virov ima podjetje glede na potrebe po naložbah.'),
  Q('i2a9afe56c7', 'Katero podjetje bo po teoriji tehtanja najverjetneje izbralo višji delež dolga?', [
    'Biotehnološko podjetje z negotovimi prihodki in malo opredmetenih sredstev',
    'Zagonsko programsko podjetje brez dobička',
    'Dobičkonosno podjetje z nepremičninami in stabilnimi denarnimi tokovi',
    'Podjetje z velikim poslovnim vzvodom in nihajočo prodajo'], 2,
    'Visoki dobički (davčni ščit), stabilni tokovi in zastavljiva sredstva zmanjšajo pričakovane stroške finančne stiske in povečajo korist dolga.'),
  Q('i04551e3b82', 'Kaj je indiferenčni EBIT pri analizi EBIT-EPS?', [
    'EBIT, pri katerem je dobiček pred davki pri obeh načinih enak nič',
    'EBIT, pri katerem je EPS pri dolgu in pri novih delnicah enak',
    'EBIT, pri katerem je ROE enak obrestni meri na novi dolg',
    'EBIT, pri katerem je poslovni vzvod podjetja enak 1'], 1,
    'Nad indiferenčnim EBIT daje financiranje z dolgom višji EPS, pod njim financiranje z delnicami.'),
];

/* =============================== STRUKTURA KAPITALA - računske =============================== */
const scRac = [
  Q('i79b871177c', 'Podjetje za izdelavo pohištva ima prodajo 2000 tisoč €, spremenljive stroške 1200 tisoč € in stalne stroške 500 tisoč €. Kolikšen je poslovni vzvod (DOL)?', [
    '1,60', '0,38', '2,67', '6,67'], 2,
    'EBIT = 2000 − 1200 − 500 = 300; DOL = (S − VC) / EBIT = 800 / 300 = 2,67.'),
  Q('i52968a285f', 'EBIT podjetja je 300 tisoč €, obresti 100 tisoč €. Kolikšen je finančni vzvod (DFL)?', [
    '1,50', '0,67', '3,00', '1,33'], 0,
    'DFL = EBIT / (EBIT − obresti) = 300 / 200 = 1,50.'),
  Q('i8a0a7a7626', 'Poslovni vzvod podjetja je 2,67, finančni vzvod 1,50. Za koliko se spremeni EPS, če prodaja zraste za 5 %?', [
    'Za 7,5 %', 'Za 13,3 %', 'Za 4,0 %', 'Za 20,0 %'], 3,
    'DTL = DOL · DFL = 2,67 · 1,50 = 4,0; sprememba EPS = 4,0 · 5 % = 20 %.'),
  Q('i3efe00f7ae', 'Sredstva podjetja so 10 mio €, EBIT 1,5 mio €, davčna stopnja 20 %. Polovico sredstev financira z dolgom po 6 %. Kolikšen je ROE?', [
    '12,0 %', '19,2 %', '24,0 %', '16,0 %'], 1,
    'Obresti = 5 · 0,06 = 0,3 mio €; čisti dobiček = (1,5 − 0,3) · 0,8 = 0,96 mio €; ROE = 0,96 / 5 = 19,2 %. Brez dolga bi bil 12 %.'),
  Q('if9f8cfd659', 'Podjetje brez dolga ima 800 000 delnic. Za naložbo 4 mio € izbira med posojilom po 8 % in izdajo 200 000 delnic po 20 €. Davčna stopnja je 20 %. Pri katerem EBIT je EPS v obeh primerih enak?', [
    '1,6 mio €', '0,32 mio €', '2,0 mio €', '1,28 mio €'], 0,
    '(EBIT − 320 000) · 0,8 / 800 000 = EBIT · 0,8 / 1 000 000 → EBIT = 1 600 000 €.'),
  Q('i9f523c1edc', 'Podjetje brez dolga ima 800 000 delnic; naložbo 4 mio € financira s posojilom po 8 % (obresti 320 000 €). Pričakovani EBIT je 2,4 mio €, davčna stopnja 20 %. Kolikšen je EPS?', [
    '1,92 €', '2,60 €', '2,08 €', '2,40 €'], 2,
    'EPS = (2,4 − 0,32) · 0,8 / 0,8 mio = 2,08 €. Pri financiranju z delnicami bi bil 2,4 · 0,8 / 1,0 = 1,92 €; EBIT je nad indiferenčno točko, zato je dolg ugodnejši.'),
  Q('iba9e842aed', 'Poslovni vzvod podjetja je 2,5. Za koliko odstotkov se spremeni EBIT, če prodaja pade za 8 %?', [
    'Za −3,2 %', 'Za −8,0 %', 'Za −10,5 %', 'Za −20,0 %'], 3,
    'Sprememba EBIT = DOL · sprememba prodaje = 2,5 · (−8 %) = −20 %. Stalni stroški ostanejo, zato EBIT pade bolj kot prodaja.'),
  Q('i1c26eec0a2', 'Nezadolženo podjetje je vredno 50 mio €. Izda trajni dolg 20 mio € in z njim odkupi delnice. Davčna stopnja je 20 %, drugih nepopolnosti ni (MM z davki). Kolikšna je vrednost podjetja?', [
    '50 mio €', '54 mio €', '70 mio €', '46 mio €'], 1,
    'V_L = V_U + t · D = 50 + 0,2 · 20 = 54 mio €.'),
  Q('i2973083cf9', 'Davčna stopnja je 20 %. Pri deležih dolga 0 %, 20 %, 40 % in 60 % je strošek dolga pred davki 4, 5, 6 in 8 %, r_E pa 10,0; 10,8; 12,0 in 15,0 %. Pri katerem deležu dolga je WACC najnižji?', [
    '20 % (WACC 9,44 %)', '0 % (WACC 10,00 %)', '40 % (WACC 9,12 %)', '60 % (WACC 9,84 %)'], 2,
    'WACC = w_E · r_E + w_D · r_D · 0,8: 10,00; 9,44; 9,12; 9,84 %. Najnižji je pri 40 % dolga, tam je vrednost podjetja največja.'),
  Q('i066726c934', 'Podjetje pričakuje trajni prosti denarni tok 4,56 mio € na leto. Pri optimalni strukturi je WACC 9,12 %. Kolikšna je vrednost podjetja?', [
    '45,6 mio €', '48,3 mio €', '41,6 mio €', '50,0 mio €'], 3,
    'V = FCF / WACC = 4,56 / 0,0912 = 50,0 mio €. Pri WACC 10 % bi bila 45,6 mio € - nižji WACC pomeni višjo vrednost.'),
];

/* =============================== DIVIDENDNA POLITIKA - teorija =============================== */
const dpTeorija = [
  Q('i01987d8419', 'Kdo dobi dividendo, če delnico kupi na datum brez dividende (ex-dividend)?', [
    'Kupec, ker je lastnik delnice na datum izplačila',
    'Prodajalec, ker se delnica prodaja brez te dividende',
    'Oba, vsak polovico, sorazmerno z dnevi lastništva',
    'Nihče, dividenda se prenese v naslednje poslovno leto'], 1,
    'Od datuma brez dividende naprej se delnica prodaja brez pravice do že razglašene dividende; prejme jo prejšnji lastnik.'),
  Q('id3ea81dd63', 'Kaj se teoretično zgodi s tečajem delnice na datum brez dividende?', [
    'Zraste za znesek dividende',
    'Ostane nespremenjen do datuma izplačila',
    'Pade za približno znesek dividende',
    'Pade za dvakratnik dividende'], 2,
    'Kupec ne dobi dividende, zato je pripravljen plačati toliko manj. Brez davkov tečaj pade za znesek dividende.'),
  Q('icf9fb12e0d', 'Zakaj sta Miller in Modigliani trdila, da je dividendna politika nepomembna?', [
    'Ker vlagatelj želeni denarni tok sam ustvari s prodajo delnic',
    'Ker so dividende pri vlagateljih vedno obdavčene enako kot obresti',
    'Ker večina podjetij dividend v praksi sploh ne izplačuje',
    'Ker dividende povečajo vrednost podjetja samo v času recesije'], 0,
    'Vrednost določajo naložbe in denarni tokovi podjetja. Kdor želi denar, proda del delnic (»domača dividenda«), kdor ga ne, dividendo znova vloži.'),
  Q('id56f11648c', 'Kaj trdi teorija »ptiča v roki«?', [
    'Vlagatelji bolj cenijo kapitalske dobičke, ker so obdavčeni kasneje',
    'Dividende ne vplivajo na vrednost delnice, ker jih vlagatelj lahko nadomesti',
    'Podjetja morajo ves dobiček zadržati za naložbe s pozitivno NSV',
    'Dividende so gotovejše od kapitalskih dobičkov, zato povečajo vrednost'], 3,
    'Po tej teoriji vlagatelji zahtevajo nižjo donosnost od delnic z višjimi dividendami. Miller in Modigliani sta jo zavrnila.'),
  Q('ie1f3922642', 'Kako dividende vplivajo na vrednost po signalni teoriji?', [
    'Nespremenjena dividenda je vedno slab signal',
    'Dvig dividende sporoča, da uprava pričakuje trajno višje dobičke',
    'Signal pošilja samo odkup lastnih delnic',
    'Znižanje dividende vedno kaže na nove donosne naložbe, zato tečaj zraste'], 1,
    'Uprava ve več kot vlagatelji in dividendo dvigne le, če jo lahko vzdrži. Zato tečaj ob dvigu praviloma zraste, ob znižanju pade.'),
  Q('i619ec936a0', 'Kaj je učinek klientele pri dividendni politiki?', [
    'Vlagatelji izberejo podjetja s politiko dividend, ki jim ustreza',
    'Podjetje izplačuje dividende samo največjim in najstarejšim delničarjem',
    'Kupci podjetja, ki so hkrati delničarji, dobijo popust namesto dividende',
    'Banke kot pogoj za posojilo zahtevajo stalno in nespremenljivo dividendo'], 0,
    'Npr. upokojenci želijo redne dividende, drugi kapitalske dobičke. Pogosto spreminjanje politike zato povzroči stroške prestrukturiranja lastništva.'),
  Q('i09538e4edc', 'Kako po agentski razlagi visoka izplačila dobička vplivajo na vrednost podjetja?', [
    'Znižajo jo, ker podjetje plača več davka',
    'Nimajo vpliva, ker uprava v vsakem primeru ravna v korist lastnikov podjetja',
    'Povečajo jo, ker ima uprava manj denarja za slabe naložbe',
    'Znižajo jo, ker se zviša zadolženost'], 2,
    'Izplačila zmanjšajo prosti denarni tok, ki bi ga uprava lahko porabila za naložbe z negativno NSV ali lastne ugodnosti.'),
  Q('i5256ca8e4f', 'Kako deluje politika preostalega dobička?', [
    'Dividenda je vsako leto enak odstotek čistega dobička',
    'Dividenda je stalen znesek na delnico, ne glede na dobiček',
    'Podjetje izplača ves dobiček, vse naložbe pa financira samo z novim dolgom',
    'Iz dobička se pokrije lastniški del naložb, ostanek se izplača'], 3,
    'Iz načrta naložb in ciljne strukture izračunamo potreben lastniški kapital; to zadržimo, preostanek izplačamo kot dividende.'),
  Q('icd9844f628', 'Kaj je glavna slabost politike preostalega dobička?', [
    'Dividende močno nihajo z dobički in naložbami',
    'Podjetje mora pogosto izdajati nove delnice',
    'Ne upošteva ciljne strukture kapitala podjetja pri naložbah',
    'Zvišuje stroške izdaje vrednostnih papirjev'], 0,
    'Nihajoče dividende so slabe za signaliziranje in za klientelo, zato se politika uporablja predvsem za dolgoročno raven izplačil.'),
  Q('i026e1b1d67', 'Kako se podjetja v praksi najpogosteje vedejo pri dividendah?', [
    'Dividende vsako leto prilagodijo dobičku tega leta',
    'Dividende gladijo in jih nerada znižujejo',
    'Večina podjetij ne izplačuje dividend nikoli',
    'Dividende vedno nadomestijo z odkupi lastnih delnic'], 1,
    'Ker je znižanje dividende močan negativen signal, podjetja dividende spreminjajo počasi in le, ko so prepričana v trajno spremembo dobičkov.'),
  Q('i2a0fba9bc4', 'Kaj se v popolnem trgu zgodi s tečajem, ko podjetje z odvečnim denarjem odkupi lastne delnice po tržni ceni?', [
    'Tečaj zraste za odstotek odkupljenih delnic',
    'Tečaj pade za znesek porabljenega denarja na delnico',
    'Tečaj ostane enak, EPS pa zraste',
    'Tečaj in EPS ostaneta enaka'], 2,
    'Vrednost lastniškega kapitala pade za porabljeni denar, število delnic pa sorazmerno, zato je cena enaka. Dobiček se deli na manj delnic, EPS zraste.'),
  Q('i103d615426', 'Kaj se zgodi z vrednostjo lastniškega kapitala ob delitvi delnic 2 : 1?', [
    'Podvoji se, ker je v obtoku dvakrat več delnic',
    'Prepolovi se, ker se cena vsake delnice prepolovi',
    'Zraste, ker so cenejše delnice likvidnejše in zato vredne več',
    'Ostane enaka, cena delnice se približno prepolovi'], 3,
    'Delitev delnic le razdeli isti lastniški kapital na več delnic. Denar ne priteče in ne odteče.'),
  Q('i603f9e52f1', 'Zakaj podjetje lahko raje kot višjo redno dividendo izbere odkup lastnih delnic?', [
    'Ker odkup ne ustvari pričakovanja, da se bo ponovil vsako leto',
    'Ker je odkup lastnih delnic po zakonu davčno priznan odhodek podjetja',
    'Ker odkup poveča število delnic v obtoku',
    'Ker odkup zniža zadolženost podjetja'], 0,
    'Odkup je prilagodljiv: enkratni presežek vrne lastnikom brez zaveze za prihodnja leta. Odkup poveča (ne zniža) zadolženost.'),
];

/* =============================== DIVIDENDNA POLITIKA - računske =============================== */
const dpRac = [
  Q('i00fed7dd4f', 'Čisti dobiček je 30 mio €, načrtovane naložbe 36 mio €, ciljna struktura 40 % dolga in 60 % lastniškega kapitala. Kolikšen je delež izplačila dobička po politiki preostalega dobička?', [
    '52 %', '72 %', '28 %', '40 %'], 2,
    'Lastniški del naložb = 0,6 · 36 = 21,6 mio €; dividende = 30 − 21,6 = 8,4 mio €; delež izplačila = 8,4 / 30 = 28 %.'),
  Q('ib6a7074ba6', 'Čisti dobiček je 30 mio €, načrtovane naložbe 60 mio €, ciljna struktura 40 % dolga in 60 % lastniškega kapitala. Koliko dividend izplača podjetje po politiki preostalega dobička?', [
    '0 €', '6 mio €', '12 mio €', '18 mio €'], 0,
    'Lastniški del naložb = 36 mio € je večji od dobička, zato se dobiček v celoti zadrži, dividende so 0, manjkajočih 6 mio € pa podjetje zbere z novimi delnicami.'),
  Q('i268e62d016', 'Delnica stane dan pred datumom brez dividende 52,00 €, dividenda je 1,80 €. Kolikšna je teoretična cena na datum brez dividende (brez davkov)?', [
    '52,00 €', '50,20 €', '53,80 €', '51,10 €'], 1,
    'Kupec ne dobi dividende, zato cena teoretično pade za njen znesek: 52,00 − 1,80 = 50,20 €.'),
  Q('i7cb175b05a', 'Podjetje ima 10 mio delnic po 24 € in 15 mio € čistega dobička. Z 24 mio € odvečnega denarja (ki ni prinašal donosa) odkupi delnice po tržni ceni. Kolikšen je EPS po odkupu?', [
    '1,50 €', '1,60 €', '2,40 €', '1,67 €'], 3,
    'Odkupi 24 / 24 = 1 mio delnic; ostane 9 mio. EPS = 15 / 9 = 1,67 € (prej 1,50 €).'),
  Q('i76edb53391', 'Podjetje ima 10 mio delnic po 24 € in 24 mio € odvečnega denarja brez donosa. S tem denarjem odkupi delnice po tržni ceni. Predpostavi popoln trg, brez davkov in brez signalnih učinkov odkupa. Kolikšna je cena delnice po odkupu?', [
    '24,00 €', '26,67 €', '21,60 €', '22,00 €'], 0,
    'Vrednost lastniškega kapitala pade z 240 na 216 mio €, delnic je 9 mio: 216 / 9 = 24 €. 26,67 € bi dobili ob napačni predpostavki nespremenjenega P/E.'),
  Q('idb96afedc1', 'Podjetje ima 1 mio delnic po 44 € in izplača 10-odstotno dividendo v delnicah (vsak delničar dobi 1 novo delnico na 10 starih). Kolikšna je teoretična cena po izplačilu?', [
    '44,00 €', '39,60 €', '40,00 €', '48,40 €'], 2,
    'Vrednost lastniškega kapitala ostane 44 mio €, delnic je 1,1 mio: 44 / 1,1 = 40,00 €. Cena ne pade za 10 % (39,60 €).'),
  Q('i5cb967d9e5', 'Vlagatelj ima 2000 delnic po 40 €. Podjetje dividend ne izplačuje, vlagatelj pa želi letos 1600 € denarja. Koliko delnic mora prodati (brez davkov in stroškov)?', [
    '20 delnic', '80 delnic', '400 delnic', '40 delnic'], 3,
    '1600 / 40 = 40 delnic. To je »domača dividenda«: vlagatelj sam ustvari želeni denarni tok, kar je osnova za teorijo irelevantnosti dividend.'),
  Q('if0057a4577', 'ROE podjetja je 15 %, delež izplačila dobička 40 %. Kolikšna je vzdržna stopnja rasti dobička in dividend?', [
    '6,0 %', '9,0 %', '15,0 %', '25,0 %'], 1,
    'g = ROE · b = 15 % · (1 − 0,4) = 9,0 %. 6 % bi dobili, če bi napačno uporabili delež izplačila namesto deleža zadržanja.'),
  Q('i6849f040d4', 'Podjetje s 5 mio delnicami izplača redno dividendo 0,50 € na delnico in dodatno dividendo v višini 25 % čistega dobička nad 10 mio €. Čisti dobiček je 18 mio €. Kolikšna je skupna dividenda na delnico?', [
    '0,90 €', '1,40 €', '0,50 €', '2,50 €'], 0,
    'Redna 2,5 mio € + dodatna 0,25 · (18 − 10) = 2 mio €; skupaj 4,5 mio € / 5 mio delnic = 0,90 €.'),
];

/* =============================== OBRATNI KAPITAL - teorija =============================== */
const okTeorija = [
  Q('i5eda2085fa', 'Kako izračunamo dneve vezave denarja (obrat denarja)?', [
    'DVZ + DVTK + DVOD',
    'DVZ − DVTK + DVOD',
    'DVZ + DVTK − DVOD',
    'DVTK − DVZ − DVOD'], 2,
    'Denar je vezan od plačila dobavitelju do plačila kupca: zaloge in terjatve ga vežejo, obveznosti do dobaviteljev ga sproščajo.'),
  Q('i0721bd8936', 'Kaj se zgodi s prostim denarnim tokom, ko podjetje zmanjša zaloge ob nespremenjeni prodaji?', [
    'Zmanjša se, ker se zmanjša EBIT',
    'Poveča se, ker se zmanjša naložba v obratni kapital',
    'Ne spremeni se, ker zaloge niso v izkazu poslovnega izida',
    'Zmanjša se, ker se poveča amortizacija'], 1,
    'FCF = EBIT(1 − t) + amortizacija − investicije v OS − povečanje obratnega kapitala. Zmanjšanje obratnega kapitala FCF poveča.'),
  Q('i569e076f45', 'Kaj velja za agresivno politiko financiranja kratkoročnih sredstev?', [
    'Del stalnih potreb financira kratkoročno: ceneje, a bolj tvegano',
    'Vsa kratkoročna sredstva financira dolgoročno, kar je dražje, a varno',
    'Začasna sredstva financira z lastniškim kapitalom',
    'Kratkoročnega dolga sploh ne uporablja'], 0,
    'Agresivna politika se zanaša na kratkoročni dolg tudi za trajne potrebe, zato je izpostavljena tveganju refinanciranja in obrestnih mer.'),
  Q('i0ecfc7d253', 'Pri kateri politiki financiranja obratnega kapitala ima podjetje v obdobjih nizkih potreb presežek denarja za kratkoročne naložbe?', [
    'Pri agresivni politiki',
    'Pri politiki izenačevanja ročnosti',
    'Pri politiki preostalega dobička',
    'Pri konservativni politiki'], 3,
    'Konservativna politika z dolgoročnimi viri pokrije tudi del začasnih potreb; ko so potrebe nizke, presežek vloži v kratkoročne naložbe.'),
  Q('i0dff586187', 'Kateri motiv za držanje denarja je povezan z izkoriščanjem nepričakovanih priložnosti, npr. popustov?', [
    'Transakcijski', 'Previdnostni', 'Špekulativni', 'Kompenzacijski'], 2,
    'Špekulativni motiv omogoča izkoristiti priložnosti; transakcijski služi tekočim plačilom, previdnostni varnostni rezervi.'),
  Q('iaeb6f5e329', 'Kaj je strošek držanja prevelikega stanja denarja na računu?', [
    'Izgubljeni donos, ki bi ga denar prinesel v drugi naložbi',
    'Transakcijski stroški pogoste prodaje kratkoročnih finančnih naložb',
    'Višja davčna stopnja podjetja',
    'Strošek izgubljenega popusta dobavitelja'], 0,
    'Denar na računu ne prinaša donosa - to je oportunitetni strošek. Premalo denarja pa povzroča transakcijske stroške in izgubljene priložnosti.'),
  Q('i86a4f61df4', 'Kaj pove načrt denarnih tokov?', [
    'Koliko dobička bo podjetje ustvarilo v prihodnjem letu',
    'Kdaj bo imelo podjetje presežek ali primanjkljaj',
    'Kolikšna je tržna vrednost podjetja ob koncu leta',
    'Kolikšna je optimalna struktura kapitala podjetja'], 1,
    'Načrt po mesecih ali tednih primerja prilive in odlive z želenim stanjem; vnaprej pokaže potrebo po posojilu ali presežek za naložbe.'),
  Q('ic45f4b15f1', 'Kaj pomenijo plačilni pogoji 3/15 neto 45?', [
    'Kupec plača 3 % obresti za vsak dan zamude, če plača po 15 dneh',
    'Kupec dobi 15 % popusta, če plača v 3 dneh, sicer v 45 dneh',
    'Kupec plača v 45 dneh, po 15. dnevu pa mora plačati 3 % več',
    '3 % popusta ob plačilu v 15 dneh, sicer ves znesek v 45 dneh'], 3,
    'Prva številka je popust v odstotkih, druga rok za popust v dneh, »neto 45« pa skrajni rok plačila celotnega zneska.'),
  Q('i724bf05ab5', 'Kateri od »5 C« pri kreditni analizi kupca se nanaša na premoženje, ki ga kupec zastavi?', [
    'Značaj (character)', 'Zavarovanje (collateral)', 'Kapital (capital)', 'Gospodarske razmere (conditions)'], 1,
    'Collateral je zavarovanje; character je pripravljenost plačati, capacity zmožnost plačila, capital finančna moč, conditions gospodarske razmere.'),
  Q('if12ac2374c', 'Podjetje uvede ohlapnejšo kreditno politiko (daljši rok, večji popust). Kaj se praviloma NE zgodi?', [
    'Prodaja se poveča',
    'Terjatve do kupcev se povečajo',
    'Stroški popustov se povečajo',
    'Delež slabih terjatev se zmanjša'], 3,
    'Ohlapnejša politika pritegne tudi manj zanesljive kupce, zato se slabe terjatve praviloma povečajo, ne zmanjšajo.'),
  Q('ie66aca3750', 'Zakaj kredit dobavitelja ni brezplačen, če se podjetje odpove popustu?', [
    'Ker izgubljeni popust pomeni obresti za odloženo plačilo',
    'Ker dobavitelj zaračuna zamudne obresti že po dnevu za popust',
    'Ker mora podjetje plačati davek na popust',
    'Ker banka zaračuna provizijo za vsak račun'], 0,
    'Kdor plača na zadnji dan, za n − d dni »posodi« znesek po popustu in za to plača izgubljeni popust, ki je na letni ravni pogosto visok.'),
  Q('if5861f16a2', 'Kaj zviša dejansko obrestno mero kratkoročnega bančnega posojila nad navedeno?', [
    'Dekurzivni obračun obresti ob koncu obdobja',
    'Zahtevano minimalno stanje na računu',
    'Daljši rok vračila posojila',
    'Nižja davčna stopnja podjetja'], 1,
    'Pri minimalnem stanju podjetje plačuje obresti na celoten znesek, razpolaga pa z manjšim. Podobno delujejo anticipativne obresti in stroški odobritve.'),
  Q('i51fbf2ce23', 'Kaj je faktoring?', [
    'Najem opreme za večino njene dobe z možnostjo nakupa na koncu',
    'Odlog plačila davka od dobička za financiranje obratnega kapitala',
    'Prodaja terjatev do kupcev za takojšen denar',
    'Zavarovanje zalog in terjatev pri zavarovalnici pred izgubo'], 2,
    'Faktor plača terjatve vnaprej, zmanjšane za provizijo in obresti; pri faktoringu brez regresa prevzame tudi tveganje neplačila.'),
  Q('if638aa2c22', 'Kaj je posledica anticipativnega obračuna obresti pri kratkoročnem posojilu?', [
    'Obresti se plačajo ob dospetju, zato je dejanska mera nižja',
    'Obresti se plačajo vnaprej, zato je dejanska mera višja',
    'Obresti se plačajo v enakih obrokih, dejanska mera je enaka navedeni',
    'Obresti se plačajo samo, če podjetje posojilo črpa'], 1,
    'Pri anticipativnem obračunu se obresti odštejejo ob odobritvi; podjetje razpolaga z glavnico minus obresti, plača pa obresti na celoten znesek.'),
  Q('i623c139e7f', 'Pri kreditni liniji podjetje plačuje provizijo za nečrpani del. Kaj to pomeni za strošek?', [
    'Strošek je nižji, ker podjetje plača le za črpani znesek',
    'Provizija ne vpliva na dejansko obrestno mero, ker ni del obresti',
    'Provizija velja samo, če podjetje linijo v celoti izkoristi',
    'Dejanska obrestna mera je višja od navedene'], 3,
    'Provizija za nečrpani del je dodaten strošek, ki ga prištejemo obrestim pri izračunu dejanske obrestne mere.'),
];

/* =============================== OBRATNI KAPITAL - računske =============================== */
const okRac = [
  Q('ibf3a69767b', 'Trgovec s športno opremo: stroški prodanega blaga 5475 tisoč €, zaloge 900 tisoč €, prodaja 8760 tisoč €, terjatve do kupcev 1200 tisoč €, obveznosti do dobaviteljev 600 tisoč € (dnevi vezave iz stroškov prodanega blaga). Leto ima 365 dni. Koliko so dnevi vezave denarja?', [
    '110 dni', '150 dni', '70 dni', '60 dni'], 2,
    'DVZ = 365 / (5475/900) = 60; DVTK = 365 / (8760/1200) = 50; DVOD = 365 / (5475/600) = 40. DVD = 60 + 50 − 40 = 70 dni.'),
  Q('i30386a691a', 'Stroški prodanega blaga podjetja so 5475 tisoč € na leto (365 dni). Koliko denarja se sprosti, če dneve vezave zalog skrajša za 15 dni?', [
    '225 tisoč €', '150 tisoč €', '365 tisoč €', '82 tisoč €'], 0,
    'Dnevni stroški prodanega blaga = 5475 / 365 = 15 tisoč €; 15 dni · 15 tisoč € = 225 tisoč € manj vezanih zalog.'),
  Q('i437625ffa9', 'Dobavitelj ponuja pogoje 2/15 neto 45, podjetje plača 45. dan. Leto ima 365 dni. Kolikšna je letna obrestna mera (LOM, navadni račun) za odpoved popustu?', [
    '16,55 %', '24,33 %', '27,86 %', '24,83 %'], 3,
    'LOM = 2/98 · 365/30 = 24,83 %. Napaka je deliti z 100 namesto z 98 (24,33 %) ali uporabiti 45 dni namesto 30 (16,55 %).'),
  Q('i0f31c295b6', 'Dobavitelj ponuja pogoje 2/15 neto 45, podjetje plača 45. dan. Leto ima 365 dni. Kolikšna je efektivna letna obrestna mera (EAR) odpovedi popustu?', [
    '24,83 %', '27,86 %', '17,81 %', '20,41 %'], 1,
    'EAR = (1 + 2/98)^(365/30) − 1 = 27,86 %. EAR je višja od LOM, ker upošteva obrestovanje znotraj leta.'),
  Q('i48e495ce3a', 'Dobavitelj ponuja pogoje 1/10 neto 30, podjetje pa brez posledic plačuje šele 60. dan. Leto ima 365 dni. Kolikšna je EAR odpovedi popustu?', [
    '20,13 %', '7,37 %', '7,61 %', '18,43 %'], 2,
    'Kredit traja 60 − 10 = 50 dni: EAR = (1 + 1/99)^(365/50) − 1 = 7,61 %. Če bi plačalo 30. dan, bi bila 20,13 %.'),
  Q('i3842717c9b', 'Posojilo 200 tisoč € za 6 mesecev po 7 % letno, obresti se plačajo vnaprej (anticipativno). Kolikšna je dejanska letna obrestna mera (navadni račun)?', [
    '7,00 %', '7,25 %', '7,39 %', '6,77 %'], 1,
    'Obresti = 200 · 0,07 / 2 = 7 tisoč €; razpoložljivo 193 tisoč €. DOM = 7 / 193 · 2 = 7,25 %.'),
  Q('i05b98ff47b', 'Posojilo 1 mio € za 1 leto po 8 %, banka zahteva minimalno stanje na računu 10 % posojila (podjetje sicer na računu nima denarja). Kolikšna je dejanska obrestna mera?', [
    '8,00 %', '8,80 %', '7,27 %', '8,89 %'], 3,
    'Obresti 80 tisoč €, razpoložljivo 900 tisoč €: DOM = 80 / 900 = 8,89 %.'),
  Q('i3bc477acaf', 'Posojilo 400 tisoč € za 3 mesece po 6 % letno (dekurzivno), stroški odobritve 2 tisoč €. Kolikšna je dejanska letna obrestna mera (navadni račun)?', [
    '8,00 %', '6,00 %', '8,04 %', '8,24 %'], 0,
    'Obresti = 400 · 0,06 / 4 = 6 tisoč €; DOM = (6 + 2) / 400 · 4 = 8,00 %.'),
  Q('i4b0b291281', 'Podjetje proda faktorju 2 mio € terjatev, ki zapadejo v 60 dneh. Faktor odšteje provizijo 2 % in obresti 8 % letno za 60 dni (navadni račun, leto 365 dni); oboje vnaprej. Kolikšna je letna obrestna mera (LOM) faktoringa?', [
    '20,17 %', '8,11 %', '20,86 %', '10,00 %'], 2,
    'Provizija 40 000 €, obresti 2 mio · 0,08 · 60/365 = 26 301 €; podjetje dobi 1 933 699 €. LOM = 66 301 / 1 933 699 · 365/60 = 20,86 %.'),
  Q('i4b758a6665', 'Ohlapnejša kreditna politika poveča prodajo za 1000 tisoč €; spremenljivi stroški so 60 % prodaje, slabe terjatve 3 % dodatne prodaje. Dodatne terjatve 180 tisoč € financira po 9 %. Davčna stopnja 20 %. Za koliko se spremeni čisti dobiček?', [
    '+320,00 tisoč €', '+353,80 tisoč €', '+296,00 tisoč €', '+283,04 tisoč €'], 3,
    'Prispevek 400; slabe terjatve −30; financiranje terjatev −16,2. Dobiček pred davki +353,8; po davkih 353,8 · 0,8 = +283,04 tisoč €.'),
  Q('i50ce1244b4', 'Kupci plačajo 40 % v mesecu nakupa, 50 % naslednji mesec in 10 % dva meseca po nakupu. Prodaja: februar 90, marec 100, april 120 tisoč €. Koliko prilivov od kupcev pričakuje podjetje aprila?', [
    '120 tisoč €', '98 tisoč €', '107 tisoč €', '103 tisoč €'], 2,
    'April: 0,4 · 120 + 0,5 · 100 + 0,1 · 90 = 48 + 50 + 9 = 107 tisoč €.'),
];

/* =============================== KARTICE =============================== */
const karticeTveganjeProjekta = [
  ['Analiza občutljivosti', 'Spreminjamo eno spremenljivko naenkrat (npr. ±10 %), druge ostanejo osnovne; najbolj strma premica NSV = kritična spremenljivka.'],
  ['Scenarijska analiza', 'Nekaj celovitih scenarijev z verjetnostmi → E[NSV], σ(NSV), koeficient variacije.'],
  ['Pričakovana NSV in σ', 'E[NSV] = Σ pⱼ · NSVⱼ; σ = √(Σ pⱼ (NSVⱼ − E[NSV])²).'],
  ['Simulacija Monte Carlo', 'Naključno vzorčenje iz porazdelitev in korelacij spremenljivk → celotna porazdelitev NSV.'],
  ['Finančna točka preloma', 'Vrednost spremenljivke, pri kateri je NSV = 0 (za diskontno stopnjo je to IRR).'],
  ['Računovodska točka preloma', 'EBIT = 0: Q = (stalni stroški + amortizacija) / (cena − spremenljivi stroški na enoto).'],
  ['Strošek kapitala projekta', 'WACC podjetja le za povprečno tvegane projekte; sicer metoda primerljivih podjetij (pure play) ali subjektivni popravek WACC.'],
];

const karticeFinancneOdlocitve = [
  ['Lastniški kapital in dolg', 'LK: trajen, dividenda ni obvezna, brez davčnega ščita. Dolg: dospetje, obvezne obresti, davčni ščit, prednost ob likvidaciji.'],
  ['Prednostna delnica', 'Stalna dividenda, prednost pred navadnimi delnicami, praviloma brez glasovanja; r_p = D_p / [P_p (1 − f)].'],
  ['IPO in SEO', 'IPO: prva javna ponudba delnic. SEO: kasnejša izdaja podjetja, ki že kotira.'],
  ['Prevzem izdaje in komisijska prodaja', 'Underwriting: banka odkupi celo izdajo in nosi tveganje. Best effort: banka le posreduje.'],
  ['Stroški izdaje', 'Provizija, neposredni stroški, posredni stroški, podcenjenost ob IPO, padec tečaja ob objavi izdaje.'],
  ['Vrednost prednostne pravice', 'Teoretična cena = (N · P_stara + P_nova) / (N + 1); pravica = P_stara − teoretična cena.'],
  ['Odpoklic obveznice', 'Podjetje poplača obveznico pred dospetjem (s premijo), ko obrestne mere padejo; donosnost = YTC.'],
  ['Presihajoči sklad', 'Postopno odplačevanje izdaje: žreb po nominalni vrednosti (če kotira nad njo) ali nakup na trgu (če kotira pod njo).'],
  ['Poslovni vzvod (DOL)', 'DOL = (S − VC) / EBIT; odvisen od deleža stalnih stroškov.'],
  ['Finančni vzvod (DFL)', 'DFL = EBIT / (EBIT − obresti); celotni vzvod DTL = DOL · DFL.'],
  ['MM brez davkov', 'Struktura ne vpliva na vrednost; r_E = r_A + (r_A − r_D) · D/E.'],
  ['MM z davki', 'V_L = V_U + t · D (trajni dolg).'],
  ['Teorija tehtanja', 'Optimum, kjer se mejna korist davčnega ščita izenači z mejnimi stroški finančne stiske; WACC najnižji, vrednost največja.'],
  ['Teorija vrstnega reda', 'Zadržani dobiček → dolg → nove delnice; vzrok je asimetrija informacij, optimalne strukture ni.'],
  ['Indiferenčni EBIT', 'EBIT, pri katerem je EPS pri financiranju z dolgom enak EPS pri financiranju z delnicami.'],
  ['Datumi pri dividendi', 'Razglasitev → datum brez dividende (tečaj pade za dividendo) → datum zapisa → izplačilo.'],
  ['Teorije dividend', 'MM: nepomembne; ptič v roki: večajo vrednost; davčna: zmanjšujejo; signalna, agentska, klientela.'],
  ['Politika preostalega dobička', 'Dividende = čisti dobiček − w_E · naložbe (če je pozitivno).'],
  ['Vzdržna rast', 'g = ROE · b; b = delež zadržanega dobička.'],
  ['Odkup lastnih delnic', 'Manj delnic, EPS zraste, cena v popolnem trgu ostane enaka; prilagodljivejši od dividende.'],
];

const karticeObratniKapital = [
  ['Dnevi vezave denarja', 'DVD = DVZ + DVTK − DVOD.'],
  ['Dnevi vezave zalog in terjatev', 'DVZ = 365 / (stroški prodanega blaga / zaloge); DVTK = 365 / (prihodki od prodaje / terjatve).'],
  ['Politike financiranja obratnega kapitala', 'Izenačevanje ročnosti, agresivna (več kratkoročnega dolga, ceneje, bolj tvegano), konservativna (več dolgoročnih virov, dražje, varneje).'],
  ['Motivi za držanje denarja', 'Transakcijski, previdnostni, špekulativni, zahteve bank (minimalno stanje).'],
  ['Kreditni pogoji p/d neto n', 'p % popusta ob plačilu v d dneh, sicer ves znesek v n dneh.'],
  ['5 C kreditne analize', 'Character, capacity, capital, collateral, conditions.'],
  ['Strošek kredita dobavitelja', 'LOM = p/(100 − p) · 365/(n − d); EAR = (1 + p/(100 − p))^(365/(n − d)) − 1.'],
  ['Dejanska obrestna mera posojila', 'DOM = (obresti + drugi stroški) / razpoložljiva glavnica · m/n.'],
  ['Faktoring', 'Prodaja terjatev faktorju za takojšen denar ob plačilu provizije in obresti.'],
];

module.exports = {
  decks: [
    { id: 'pf1-sk-teorija', name: 'Strošek kapitala', tema: 'strosek-kapitala', calc: false, questions: skTeorija },
    { id: 'pf1-rac-sk', name: 'Računske: strošek kapitala', tema: 'strosek-kapitala', calc: true, questions: skRac },
    { id: 'pf1-io-teorija', name: 'Investicijske odločitve: kriteriji in denarni tokovi', tema: 'investicije', calc: false, questions: ioTeorija },
    { id: 'pf1-rac-io', name: 'Računske: investicijski kriteriji in denarni tokovi', tema: 'investicije', calc: true, questions: ioRac },
    { id: 'pf1-tveganje-projekta', name: 'Analiza tveganja projekta', tema: 'analiza-tveganja', calc: false, questions: atTeorija },
    { id: 'pf1-rac-tveganje-projekta', name: 'Računske: analiza tveganja projekta', tema: 'analiza-tveganja', calc: true, questions: atRac },
    { id: 'pf1-viri', name: 'Viri financiranja', tema: 'viri-financiranja', calc: false, questions: vfTeorija },
    { id: 'pf1-rac-viri', name: 'Računske: viri financiranja', tema: 'viri-financiranja', calc: true, questions: vfRac },
    { id: 'pf1-struktura', name: 'Struktura kapitala', tema: 'struktura-kapitala', calc: false, questions: scTeorija },
    { id: 'pf1-rac-struktura', name: 'Računske: struktura kapitala in vzvodi', tema: 'struktura-kapitala', calc: true, questions: scRac },
    { id: 'pf1-dividende', name: 'Dividendna politika', tema: 'dividendna-politika', calc: false, questions: dpTeorija },
    { id: 'pf1-rac-dividende', name: 'Računske: dividendna politika', tema: 'dividendna-politika', calc: true, questions: dpRac },
    { id: 'pf1-obratni', name: 'Upravljanje obratnega kapitala', tema: 'obratni-kapital', calc: false, questions: okTeorija },
    { id: 'pf1-rac-obratni', name: 'Računske: obratni kapital in kratkoročno financiranje', tema: 'obratni-kapital', calc: true, questions: okRac },
  ],
  cards: [
    { id: 'pf1-c-tveganje-projekta', name: 'Analiza tveganja projekta', tema: 'analiza-tveganja', cards: karticeTveganjeProjekta },
    { id: 'pf1-c-financne', name: 'Viri financiranja, struktura kapitala, dividende', tema: 'financne-odlocitve', cards: karticeFinancneOdlocitve },
    { id: 'pf1-c-obratni', name: 'Obratni kapital in kratkoročno financiranje', tema: 'obratni-kapital', cards: karticeObratniKapital },
  ],
};
