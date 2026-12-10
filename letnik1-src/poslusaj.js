/* 1. letnik: zvočne razlage (sklop Poslušaj) po delih. Modul je seznam predmetov; add-letnik1-vsebina.js prenese mp.audio.
   Posnetki: docs/podcast/<predmet-del>/, viri (lastni zapiski): docs/podcast-src/<predmet-del>/. */
// Statistika: k1 = ep 1, k2 = ep 1–2, izpit = vse
const STAT_AUDIO = [
  { id: 'stat-ep1', n: 1, title: 'Temeljni pojmi, merske lestvice, prikazi, srednje vrednosti in razpršenost', sub: 'Kako prepoznati statistične iluzije v številkah', file: 'podcast/stat/01-pojmi-lestvice-opisne-mere.m4a', sec: 1381 },
  { id: 'stat-ep2', n: 2, title: 'Enostavni in skupinski indeksi, deflacioniranje, strukturni premiki', sub: 'Matematika za inflacijo in realne plače', file: 'podcast/stat/02-indeksi.m4a', sec: 1390 },
  { id: 'stat-ep3', n: 3, title: 'Statistični sistem, klasifikacije in statistične enote', sub: 'Zakaj ima podjetje deset statističnih enot', file: 'podcast/stat/03-statisticni-sistem-klasifikacije-enote.m4a', sec: 1479 },
  { id: 'stat-ep4', n: 4, title: 'Prebivalstvo, stopnje in koeficienti, napovedovanje, ekonomska aktivnost', sub: 'Demografija in ekonomija v laboratoriju Vesnova', file: 'podcast/stat/04-prebivalstvo-ekonomska-aktivnost.m4a', sec: 1667 },
];
// Informatika: k1 = ep 1–2, k2 = ep 3, k3 = ep 4–5, izpit = vse
const INF_AUDIO = [
  { id: 'inf-ep1', n: 1, title: 'Poslovna informatika in konkurenčnost, podatek in informacija, strojna in programska oprema', sub: 'Zakaj z najboljšo tehnologijo zaslužimo manj', file: 'podcast/inf/01-poslovna-informatika-podatki-oprema.m4a', sec: 973 },
  { id: 'inf-ep2', n: 2, title: 'Podatkovne baze in elektronske komunikacije', sub: 'Pot podatkov od baze do oblaka', file: 'podcast/inf/02-podatkovne-baze-komunikacije.m4a', sec: 1931 },
  { id: 'inf-ep3', n: 3, title: 'Poslovni informacijski sistemi, odločanje in poslovna inteligenca', sub: 'Od blagajniškega piska do podatkovnega rudarjenja', file: 'podcast/inf/03-poslovni-is-odlocanje-bi.m4a', sec: 1381 },
  { id: 'inf-ep4', n: 4, title: 'Digitalizacija in razvoj informacijskih sistemov, varnost in zaščita', sub: 'Gradnja in obramba informacijskih sistemov', file: 'podcast/inf/04-razvoj-is-varnost.m4a', sec: 1259 },
  { id: 'inf-ep5', n: 5, title: 'Umetna inteligenca, veriženje blokov in elektronsko poslovanje', sub: 'Nevidni mehanizmi umetne inteligence, verig blokov in e-poslovanja', file: 'podcast/inf/05-umetna-inteligenca-blockchain-e-poslovanje.m4a', sec: 1126 },
];
module.exports = [
  { id: 'pravo', parts: [
    { id: 'k1', audio: [
      { id: 'pravo-k1-ep1', n: 1, title: 'Uvod v pravoznanstvo', sub: 'Osnove poslovnega prava in izpitne pasti', file: 'podcast/pravo-k1/01-pravoznanstvo.m4a', sec: 1498 },
      { id: 'pravo-k1-ep2b', n: 2, title: 'Pravo Evropske unije', sub: 'Kako evropsko pravo povozi slovensko ustavo', file: 'podcast/pravo-k1/02b-pravo-EU-lastni-primeri.m4a', sec: 1235 },
      { id: 'pravo-k1-ep3b', n: 3, title: 'Stvarno pravo', sub: 'Ekonomska logika stvarnega prava', file: 'podcast/pravo-k1/03b-stvarno-pravo-lastni-primeri.m4a', sec: 1291 },
      { id: 'pravo-k1-ep4', n: 4, title: 'Obligacijsko pravo', sub: 'Skrite pasti obligacijskega prava', file: 'podcast/pravo-k1/04-obligacijsko-pravo.m4a', sec: 1732 },
    ] },
    { id: 'k2', audio: [
      { id: 'pravo-k2-ep1', n: 1, title: 'Gospodarske družbe: splošna pravila, s.p. in osebne družbe', sub: 'Kdaj podjetnik odgovarja z osebnim premoženjem', file: 'podcast/pravo-k2/01-druzbe-splosno-sp-osebne.m4a', sec: 1665 },
      { id: 'pravo-k2-ep2', n: 2, title: 'Kapitalske družbe: d.o.o. in d.d.', sub: 'Pravila igre v d.o.o. in d.d.', file: 'podcast/pravo-k2/02-doo-dd.m4a', sec: 1623 },
      { id: 'pravo-k2-ep3', n: 3, title: 'Prenehanje družb, izvršba in intelektualna lastnina', sub: 'Pasti zaprtja podjetja in zaščita idej', file: 'podcast/pravo-k2/03-prenehanje-izvrsba-intelektualna.m4a', sec: 1748 },
    ] },
    { id: 'izpit', audio: [   // izpit zajema snov obeh kolokvijev: iste epizode (isti id → skupen položaj poslušanja)
      { id: 'pravo-k1-ep1', n: 1, title: 'Uvod v pravoznanstvo', sub: 'Osnove poslovnega prava in izpitne pasti', file: 'podcast/pravo-k1/01-pravoznanstvo.m4a', sec: 1498 },
      { id: 'pravo-k1-ep2b', n: 2, title: 'Pravo Evropske unije', sub: 'Kako evropsko pravo povozi slovensko ustavo', file: 'podcast/pravo-k1/02b-pravo-EU-lastni-primeri.m4a', sec: 1235 },
      { id: 'pravo-k1-ep3b', n: 3, title: 'Stvarno pravo', sub: 'Ekonomska logika stvarnega prava', file: 'podcast/pravo-k1/03b-stvarno-pravo-lastni-primeri.m4a', sec: 1291 },
      { id: 'pravo-k1-ep4', n: 4, title: 'Obligacijsko pravo', sub: 'Skrite pasti obligacijskega prava', file: 'podcast/pravo-k1/04-obligacijsko-pravo.m4a', sec: 1732 },
      { id: 'pravo-k2-ep1', n: 5, title: 'Gospodarske družbe: splošna pravila, s.p. in osebne družbe', sub: 'Kdaj podjetnik odgovarja z osebnim premoženjem', file: 'podcast/pravo-k2/01-druzbe-splosno-sp-osebne.m4a', sec: 1665 },
      { id: 'pravo-k2-ep2', n: 6, title: 'Kapitalske družbe: d.o.o. in d.d.', sub: 'Pravila igre v d.o.o. in d.d.', file: 'podcast/pravo-k2/02-doo-dd.m4a', sec: 1623 },
      { id: 'pravo-k2-ep3', n: 7, title: 'Prenehanje družb, izvršba in intelektualna lastnina', sub: 'Pasti zaprtja podjetja in zaščita idej', file: 'podcast/pravo-k2/03-prenehanje-izvrsba-intelektualna.m4a', sec: 1748 },
    ] },
  ] },
  { id: 'mikro', parts: [
    { id: 'k1', audio: [
      { id: 'mikro-k1-ep1', n: 1, title: 'Razmišljati kot ekonomist: redkost, oportunitetni strošek, trg in ravnotežje', sub: 'Od redkosti virov do tržnega ravnotežja', file: 'podcast/mikro-k1/01-ekonomist-trg-ravnotezje.m4a', sec: 957 },
      { id: 'mikro-k1-ep2', n: 2, title: 'Elastičnost, prihodek in posegi države: najvišja cena, trošarina, presežki', sub: 'Cenovna elastičnost in resnično davčno breme', file: 'podcast/mikro-k1/02-elasticnost-drzava.m4a', sec: 1558 },
      { id: 'mikro-k1-ep3', n: 3, title: 'Obnašanje potrošnika: premica cene, indiferenčne krivulje, optimum, substitucija in dohodek', sub: 'Mikroekonomski zakoni naših nakupovalnih odločitev', file: 'podcast/mikro-k1/03-potrosnik.m4a', sec: 985 },
    ] },
    { id: 'k2', audio: [
      { id: 'mikro-k2-ep1', n: 1, title: 'Proizvodnja: produkcijska funkcija, mejni proizvod, izokvante', sub: 'Zakaj več delavcev lahko zmanjša proizvodnjo', file: 'podcast/mikro-k2/01-proizvodnja.m4a', sec: 2031 },
      { id: 'mikro-k2-ep2', n: 2, title: 'Stroški: kratkoročne krivulje in dolgoročni optimum', sub: 'Kdaj se splača poslovati z izgubo', file: 'podcast/mikro-k2/02-stroski.m4a', sec: 1674 },
      { id: 'mikro-k2-ep3', n: 3, title: 'Popolna konkurenca: odločitev podjetja in ravnovesje panoge', sub: 'Cena, mejni stroški in vstop v panogo', file: 'podcast/mikro-k2/03-popolna-konkurenca.m4a', sec: 1862 },
    ] },
    { id: 'izpit', audio: [   // izpit zajema snov obeh kolokvijev: iste epizode (isti id → skupen položaj poslušanja)
      { id: 'mikro-k1-ep1', n: 1, title: 'Razmišljati kot ekonomist: redkost, oportunitetni strošek, trg in ravnotežje', sub: 'Od redkosti virov do tržnega ravnotežja', file: 'podcast/mikro-k1/01-ekonomist-trg-ravnotezje.m4a', sec: 957 },
      { id: 'mikro-k1-ep2', n: 2, title: 'Elastičnost, prihodek in posegi države: najvišja cena, trošarina, presežki', sub: 'Cenovna elastičnost in resnično davčno breme', file: 'podcast/mikro-k1/02-elasticnost-drzava.m4a', sec: 1558 },
      { id: 'mikro-k1-ep3', n: 3, title: 'Obnašanje potrošnika: premica cene, indiferenčne krivulje, optimum, substitucija in dohodek', sub: 'Mikroekonomski zakoni naših nakupovalnih odločitev', file: 'podcast/mikro-k1/03-potrosnik.m4a', sec: 985 },
      { id: 'mikro-k2-ep1', n: 4, title: 'Proizvodnja: produkcijska funkcija, mejni proizvod, izokvante', sub: 'Zakaj več delavcev lahko zmanjša proizvodnjo', file: 'podcast/mikro-k2/01-proizvodnja.m4a', sec: 2031 },
      { id: 'mikro-k2-ep2', n: 5, title: 'Stroški: kratkoročne krivulje in dolgoročni optimum', sub: 'Kdaj se splača poslovati z izgubo', file: 'podcast/mikro-k2/02-stroski.m4a', sec: 1674 },
      { id: 'mikro-k2-ep3', n: 6, title: 'Popolna konkurenca: odločitev podjetja in ravnovesje panoge', sub: 'Cena, mejni stroški in vstop v panogo', file: 'podcast/mikro-k2/03-popolna-konkurenca.m4a', sec: 1862 },
    ] },
  ] },
  { id: 'mat', parts: [
    { id: 'k1', audio: [
      { id: 'mat-k1-ep1', n: 1, title: 'Funkcije, definicijsko območje, elastičnost in odvodi z ekstremi', sub: 'Zakaj optimalno poslovanje prinese nič dobička', file: 'podcast/mat-k1/01-funkcije-elasticnost-odvodi.m4a', sec: 1995 },
      { id: 'mat-k1-ep2', n: 2, title: 'Funkcije dveh spremenljivk, Lagrangeova funkcija in integrali', sub: 'Kako odvodi in integrali optimizirajo dobiček', file: 'podcast/mat-k1/02-dve-spremenljivki-lagrange-integrali.m4a', sec: 1670 },
      { id: 'mat-k1-ep3', n: 3, title: 'Finančna matematika: obresti, konformna mera, vplačila, naložbe in krediti', sub: 'Skrita matematika obresti in kreditov', file: 'podcast/mat-k1/03-financna-matematika.m4a', sec: 1713 },
    ] },
    { id: 'k2', audio: [
      { id: 'mat-k2-ep1', n: 1, title: 'Matrike, determinante in sistemi linearnih enačb', sub: 'Matrični račun, determinante in sistemi enačb', file: 'podcast/mat-k2/01-matrike-sistemi.m4a', sec: 1503 },
      { id: 'mat-k2-ep2', n: 2, title: 'Verjetnostni račun: kombinatorika, Bayes, slučajne spremenljivke', sub: 'Kombinatorika in Bayesova logika odločitev', file: 'podcast/mat-k2/02-verjetnost.m4a', sec: 1477 },
    ] },
    { id: 'izpit', audio: [   // izpit zajema snov obeh kolokvijev: iste epizode (isti id → skupen položaj poslušanja)
      { id: 'mat-k1-ep1', n: 1, title: 'Funkcije, definicijsko območje, elastičnost in odvodi z ekstremi', sub: 'Zakaj optimalno poslovanje prinese nič dobička', file: 'podcast/mat-k1/01-funkcije-elasticnost-odvodi.m4a', sec: 1995 },
      { id: 'mat-k1-ep2', n: 2, title: 'Funkcije dveh spremenljivk, Lagrangeova funkcija in integrali', sub: 'Kako odvodi in integrali optimizirajo dobiček', file: 'podcast/mat-k1/02-dve-spremenljivki-lagrange-integrali.m4a', sec: 1670 },
      { id: 'mat-k1-ep3', n: 3, title: 'Finančna matematika: obresti, konformna mera, vplačila, naložbe in krediti', sub: 'Skrita matematika obresti in kreditov', file: 'podcast/mat-k1/03-financna-matematika.m4a', sec: 1713 },
      { id: 'mat-k2-ep1', n: 4, title: 'Matrike, determinante in sistemi linearnih enačb', sub: 'Matrični račun, determinante in sistemi enačb', file: 'podcast/mat-k2/01-matrike-sistemi.m4a', sec: 1503 },
      { id: 'mat-k2-ep2', n: 5, title: 'Verjetnostni račun: kombinatorika, Bayes, slučajne spremenljivke', sub: 'Kombinatorika in Bayesova logika odločitev', file: 'podcast/mat-k2/02-verjetnost.m4a', sec: 1477 },
    ] },
  ] },
  { id: 'uvod', parts: [
    { id: 'k1', audio: [
      { id: 'uvod-k1-ep1', n: 1, title: 'Gospodarjenje, poslovne prvine, sredstva podjetja in amortizacija', sub: 'Obratna sredstva in izračun amortizacije strojev', file: 'podcast/uvod-k1/01-gospodarjenje-sredstva-amortizacija.m4a', sec: 1147 },
      { id: 'uvod-k1-ep2', n: 2, title: 'Stroški po vrstah, vrednotenje materiala in kalkulacije lastne cene', sub: 'Kako izbira računovodske metode spremeni dobiček', file: 'podcast/uvod-k1/02-stroski-kalkulacije.m4a', sec: 1216 },
      { id: 'uvod-k1-ep3', n: 3, title: 'Poslovni izid, tokovi v podjetju in kazalniki uspešnosti', sub: 'Zakaj dobičkonosna podjetja bankrotirajo', file: 'podcast/uvod-k1/03-uspeh-ekonomicnost-kazalniki.m4a', sec: 1554 },
    ] },
    { id: 'k2', audio: [
      { id: 'uvod-k2-ep1', n: 1, title: 'Nominalna in realna ekonomičnost, rentabilnost, DuPont', sub: 'Od realne ekonomičnosti do donosnosti kapitala', file: 'podcast/uvod-k2/01-ekonomicnost-rentabilnost.m4a', sec: 1092 },
      { id: 'uvod-k2-ep2', n: 2, title: 'Teorija produkcije: mejni in povprečni proizvod, tri področja, donosi obsega', sub: 'Kdaj dodaten delavec zmanjša proizvodnjo', file: 'podcast/uvod-k2/02-teorija-produkcije.m4a', sec: 1013 },
      { id: 'uvod-k2-ep3', n: 3, title: 'Stroški, prag rentabilnosti in optimalni obseg', sub: 'Kdaj mora podjetje delati kljub izgubi', file: 'podcast/uvod-k2/03-stroski-prag-optimum.m4a', sec: 1055 },
    ] },
    { id: 'izpit', audio: [   // izpit zajema snov obeh kolokvijev: iste epizode (isti id → skupen položaj poslušanja)
      { id: 'uvod-k1-ep1', n: 1, title: 'Gospodarjenje, poslovne prvine, sredstva podjetja in amortizacija', sub: 'Obratna sredstva in izračun amortizacije strojev', file: 'podcast/uvod-k1/01-gospodarjenje-sredstva-amortizacija.m4a', sec: 1147 },
      { id: 'uvod-k1-ep2', n: 2, title: 'Stroški po vrstah, vrednotenje materiala in kalkulacije lastne cene', sub: 'Kako izbira računovodske metode spremeni dobiček', file: 'podcast/uvod-k1/02-stroski-kalkulacije.m4a', sec: 1216 },
      { id: 'uvod-k1-ep3', n: 3, title: 'Poslovni izid, tokovi v podjetju in kazalniki uspešnosti', sub: 'Zakaj dobičkonosna podjetja bankrotirajo', file: 'podcast/uvod-k1/03-uspeh-ekonomicnost-kazalniki.m4a', sec: 1554 },
      { id: 'uvod-k2-ep1', n: 4, title: 'Nominalna in realna ekonomičnost, rentabilnost, DuPont', sub: 'Od realne ekonomičnosti do donosnosti kapitala', file: 'podcast/uvod-k2/01-ekonomicnost-rentabilnost.m4a', sec: 1092 },
      { id: 'uvod-k2-ep2', n: 5, title: 'Teorija produkcije: mejni in povprečni proizvod, tri področja, donosi obsega', sub: 'Kdaj dodaten delavec zmanjša proizvodnjo', file: 'podcast/uvod-k2/02-teorija-produkcije.m4a', sec: 1013 },
      { id: 'uvod-k2-ep3', n: 6, title: 'Stroški, prag rentabilnosti in optimalni obseg', sub: 'Kdaj mora podjetje delati kljub izgubi', file: 'podcast/uvod-k2/03-stroski-prag-optimum.m4a', sec: 1055 },
    ] },
  ] },
  { id: 'mng', parts: [
    { id: 'izpit', audio: [
      { id: 'mng-ep1', n: 1, title: 'Uvod v management: funkcije, ravni, vloge, spretnosti, okolje in kultura', sub: 'Zakaj učinkovita podjetja vseeno propadejo', file: 'podcast/mng/01-uvod-v-management.m4a', sec: 1516 },
      { id: 'mng-ep2', n: 2, title: 'Planiranje in strategije', sub: 'Zakaj operativno popolna podjetja vseeno propadejo', file: 'podcast/mng/02-planiranje-strategije.m4a', sec: 1311 },
      { id: 'mng-ep3', n: 3, title: 'Organiziranje: struktura, avtoriteta, vrste struktur in sestanki', sub: 'Zakaj strategija odpove brez prave organizacije', file: 'podcast/mng/03-organiziranje-sestanki.m4a', sec: 1674 },
      { id: 'mng-ep4', n: 4, title: 'Vodenje: moč, stili, transformacijsko in avtentično vodenje', sub: 'Zakaj ljudje prostovoljno sledijo pravim vodjem', file: 'podcast/mng/04-vodenje.m4a', sec: 1277 },
      { id: 'mng-ep5', n: 5, title: 'Motivacija in kontroliranje', sub: 'Zakaj višja plača ne motivira zaposlenih', file: 'podcast/mng/05-motivacija-kontroliranje.m4a', sec: 1335 },
    ] },
  ] },
  { id: 'makro', parts: [
    { id: 'izpit', audio: [
      { id: 'makro-ep1', n: 1, title: 'Temelji makroekonomije, tržne pomanjkljivosti in merjenje BDP', sub: 'Zakaj razlitje nafte poveča BDP', file: 'podcast/makro/01-temelji-merjenje-bdp.m4a', sec: 1064 },
      { id: 'makro-ep2', n: 2, title: 'AD-AS, multiplikator, denar in monetarna politika', sub: 'Zakaj bi kolektivno varčevanje uničilo gospodarstvo', file: 'podcast/makro/02-ad-as-multiplikator-denar.m4a', sec: 2065 },
      { id: 'makro-ep3', n: 3, title: 'Javne finance, fiskalna politika, odprto gospodarstvo in tečaji', sub: 'Avtopilot gospodarstva od davkov do tečajev', file: 'podcast/makro/03-javne-finance-odprto-gospodarstvo.m4a', sec: 1522 },
      { id: 'makro-ep4', n: 4, title: 'Ekonomske šole, IS-LM, brezposelnost, inflacija in rast', sub: 'Zakaj tiskanje denarja ne prinaša blaginje', file: 'podcast/makro/04-sole-brezposelnost-inflacija-rast.m4a', sec: 1601 },
    ] },
  ] },
  { id: 'rac', parts: [
    { id: 'izpit', audio: [
      { id: 'rac-ep1', n: 1, title: 'Temelji računovodstva, zakonski okvir, bilanca stanja in knjižbe', sub: 'Od bilance stanja do štirih temeljnih knjižb', file: 'podcast/rac/01-temelji-bilanca-knjizbe.m4a', sec: 1593 },
      { id: 'rac-ep2', n: 2, title: 'Osnovna sredstva in amortizacija, vrednotenje zalog, časovne razmejitve', sub: 'Kako amortizacija in vrednotenje zalog krojita dobiček', file: 'podcast/rac/02-osnovna-sredstva-zaloge-razmejitve.m4a', sec: 1550 },
      { id: 'rac-ep3', n: 3, title: 'Izkaz poslovnega izida (različici I in II), EBIT, davek in denarni tokovi', sub: 'Dobiček ni denar: izid in denarni tokovi', file: 'podcast/rac/03-izkaz-poslovnega-izida-denarni-tokovi.m4a', sec: 1580 },
      { id: 'rac-ep4', n: 4, title: 'Letno poročilo, revidiranje in analiza s kazalniki', sub: 'Kaj povedo kazalniki in letno poročilo', file: 'podcast/rac/04-letno-porocilo-revidiranje-analiza.m4a', sec: 1075 },
    ] },
  ] },
  { id: 'stat', parts: [
    { id: 'k1', audio: STAT_AUDIO.filter((e) => e.n <= 1) },
    { id: 'k2', audio: STAT_AUDIO.filter((e) => e.n <= 2) },
    { id: 'izpit', audio: STAT_AUDIO },
  ] },
  { id: 'inf', parts: [
    { id: 'k1', audio: INF_AUDIO.filter((e) => e.n <= 2) },
    { id: 'k2', audio: INF_AUDIO.filter((e) => e.n === 3) },
    { id: 'k3', audio: INF_AUDIO.filter((e) => e.n >= 4) },
    { id: 'izpit', audio: INF_AUDIO },
  ] },
  { id: 'ov', parts: [
    { id: 'izpit', audio: [
      { id: 'ov-ep1', n: 1, title: 'Uvod v organizacijsko vedenje, skupine, norme in timi', sub: 'Kako delovne vloge in skupine oblikujejo zaposlene', file: 'podcast/ov/01-uvod-skupine-timi.m4a', sec: 936 },
      { id: 'ov-ep2', n: 2, title: 'Motivacija in oblikovanje dela, stališča, čustva in zaznavanje', sub: 'Psihologija motivacije in zaznavanja zaposlenih', file: 'podcast/ov/02-motivacija-stalisca-custva.m4a', sec: 1000 },
      { id: 'ov-ep3', n: 3, title: 'Etika in vrednote, stres', sub: 'Vrednote, etika in stres pri delu', file: 'podcast/ov/03-etika-vrednote-stres.m4a', sec: 1049 },
      { id: 'ov-ep4', n: 4, title: 'Vodenje, osebnost, moč in konflikt, kultura, komunikacija in učenje', sub: 'Skriti psihološki mehanizmi vodenja in moči', file: 'podcast/ov/04-vodenje-osebnost-moc-kultura.m4a', sec: 1368 },
    ] },
  ] },
];
