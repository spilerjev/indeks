/* Statistična analiza - 2. kolokvij: dodatna vprašanja za podteme, ki prej niso imele vprašanj (16. 12. 2026):
   Kendallov τ, Kolmogorov-Smirnovov preizkus, točkovna biserialna korelacija, post-hoc (Bonferroni, Gabriel), past umetnih
   spremenljivk, načelo varčnosti, navidezna povezanost, robustne standardne napake. Lastne formulacije in izmišljeni primeri;
   številke preračunane s kodo. id vprašanja je stalen (CLAUDE.md); dodelil ga je node assign-ids.js. */
const { withId } = require('../ids-lib');
const Q = (id, q, options, correct, explanation) => withId(id, { q, options, correct, explanation });

module.exports = [
  Q('icff0ed7a5a', 'Na čem temelji Kendallov koeficient korelacije rangov τ?', [
    'Na vsoti kvadratov razlik med rangoma vsake enote',
    'Na kovarianci, deljeni s produktom standardnih odklonov',
    'Na štetju usklajenih in neusklajenih parov enot',
    'Na razliki med opazovanimi in pričakovanimi frekvencami'], 2,
    'Kendallov τ primerja vse pare enot: par je usklajen, če ima enota z višjim rangom po prvi spremenljivki višji rang tudi po drugi. Vsoto kvadratov razlik rangov uporablja Spearmanov koeficient, kovarianco Pearsonov, frekvence pa χ² preizkus.'),
  Q('if91f5a9a72', 'Dva degustatorja vsak po svoje razvrstita istih pet vin. Med vsemi 10 pari vin je 7 parov usklajenih in 3 neusklajeni (vezi ni). Koliko je Kendallov τ med njunima razvrstitvama?', [
    '0,70',
    '0,40',
    '0,30',
    '0,57'], 1,
    'τ = (U − N) / (n(n − 1)/2) = (7 − 3) / 10 = 0,40. Napačni odgovori so delež usklajenih parov (0,70), delež neusklajenih (0,30) in razmerje (7 − 3) / 7.'),
  Q('i08a264746e', 'Za katero vprašanje je primeren Kolmogorov-Smirnovov preizkus?', [
    'Ali sta dve opisni spremenljivki v kontingenčni tabeli med seboj povezani',
    'Ali se aritmetični sredini istih enot pred posegom in po njem razlikujeta',
    'Ali so variance spremenljivke v več skupinah enake, preden izvedemo ANOVA',
    'Ali se porazdelitev zvezne spremenljivke sklada na primer z normalno'], 3,
    'Kolmogorov-Smirnovov preizkus je neparametričen preizkus skladnosti porazdelitve zvezne spremenljivke. Povezanost opisnih spremenljivk preverja χ² preizkus, odvisna vzorca t preizkus dvojic, enakost varianc pa Levenov preizkus.'),
  Q('i8469e12a3c', 'Kako Kolmogorov-Smirnovov preizkus primerja vzorec s teoretično porazdelitvijo?', [
    'Poišče največjo absolutno razliko med empirično in teoretično kumulativno porazdelitvijo',
    'Sešteje kvadrate razlik med opazovanimi in pričakovanimi frekvencami, deljene s pričakovanimi',
    'Primerja varianco med razredi z varianco znotraj razredov in izračuna razmerje F',
    'Razvrsti enote po velikosti in sešteje range enot, ki so nad teoretično mediano'], 0,
    'Statistika K-S je največja navpična razdalja med kumulativno porazdelitvijo vzorca in predpostavljeno kumulativno porazdelitvijo. Vsota (f − f′)² / f′ je statistika χ², razmerje varianc je ANOVA, vsota rangov pa sodi k preizkusom na podlagi rangov.'),
  Q('ic78d7ba929', 'Y je mesečna poraba gosta v kavarni (€), X pa je 1, če je gost član programa zvestobe, in 0, če ni. Kako imenujemo Pearsonov koeficient korelacije med X in Y?', [
    'Spearmanov koeficient korelacije rangov',
    'Točkovna biserialna korelacija',
    'Kendallov koeficient korelacije rangov',
    'Kontingenčni koeficient povezanosti'], 1,
    'Ko je ena spremenljivka številska, druga pa dihotomna (0/1), se Pearsonov koeficient imenuje točkovna biserialna korelacija. Spearman in Kendall sta za range, kontingenčni koeficient pa za dve opisni spremenljivki.'),
  Q('ie618c81089', 'Točkovna biserialna korelacija med članstvom v programu zvestobe (1 = član, 0 = nečlan) in mesečno porabo je 0,35. Kaj drži?', [
    'Člani imajo v povprečju višjo porabo, članstvo pa pojasni 35 % variance porabe',
    'Nečlani imajo v povprečju višjo porabo, ker je vrednost manjša od 0,5',
    '35 % članov ima višjo porabo od povprečnega nečlana v vzorcu',
    'Člani v povprečju porabijo več; članstvo pojasni okoli 12 % variance porabe'], 3,
    'Pozitiven predznak pomeni, da imajo enote s kodo 1 (člani) v povprečju višje vrednosti Y. Delež pojasnjene variance je kvadrat koeficienta: 0,35² = 0,1225, torej okoli 12 %, ne 35 %.'),
  Q('i630df742df', 'Enofaktorska ANOVA s štirimi skupinami zavrne H₀. Nato primerjamo vse pare skupin z Bonferronijevim popravkom pri skupni stopnji značilnosti 6 %. Pri kateri ravni preizkusimo posamezen par?', [
    '1,5 %',
    '2 %',
    '1 %',
    '6 %'], 2,
    'Štiri skupine dajo 4 · 3 / 2 = 6 parov. Bonferroni: 6 % / 6 = 1 % za vsako primerjavo. 1,5 % bi dobili z deljenjem s številom skupin, 2 % z deljenjem s 3, 6 % pa je raven brez popravka.'),
  Q('iebf47426ef', 'Zakaj pri primerjavah vseh parov skupin po ANOVA uporabimo Bonferronijev popravek?', [
    'Da skupna verjetnost napake 1. vrste pri vseh primerjavah ne preseže izbrane α',
    'Da se zmanjša verjetnost napake 2. vrste in poveča moč vsake primerjave',
    'Da lahko primerjave izvedemo tudi, kadar so variance skupin zelo različne',
    'Da namesto porazdelitve t uporabimo porazdelitev F z enakimi stopinjami'], 0,
    'Z vsako dodatno primerjavo raste možnost, da vsaj enkrat po naključju zavrnemo pravo H₀. Popravek α / število primerjav to omeji. Cena je manjša moč (večja β), zato popravek velja za strogega.'),
  Q('i483ff98439', 'Kaj velja za Gabrielov post-hoc preizkus?', [
    'Preveri enakost varianc v skupinah in ga zato izvedemo pred enofaktorsko ANOVA',
    'Uporabimo ga, ko ANOVA H₀ ne zavrne, da med skupinami vseeno najdemo razlike',
    'Nadomesti ANOVA, ker vse skupine hkrati primerja brez porazdelitve F',
    'Izpiše homogene podmnožice in je uporaben tudi pri različno velikih skupinah'], 3,
    'Gabrielov preizkus primerja pare skupin in izpiše homogene podmnožice (skupine, med katerimi ni značilnih razlik). Uporaben je tudi, ko skupine niso enako velike; pri zelo različnih velikostih postane preveč liberalen. Enakost varianc preverja Levenov preizkus; post-hoc sledi zavrnitvi H₀ pri ANOVA.'),
  Q('id0adf7f501', 'V regresijski model s konstanto želimo vključiti regijo s štirimi kategorijami (vzhod, zahod, sever, jug). Koliko umetnih spremenljivk (0/1) potrebujemo?', [
    '4',
    '3',
    '2',
    '1'], 1,
    'Za opisno spremenljivko z m kategorijami potrebujemo m − 1 = 3 umetne spremenljivke; izpuščena kategorija je bazna in jo predstavlja konstanta. S štirimi bi padli v past umetnih spremenljivk.'),
  Q('i49c791b6b2', 'Kaj se zgodi, če v model s konstanto vključimo umetno spremenljivko za VSAKO kategorijo opisne spremenljivke?', [
    'Model je natančnejši, ker vsaka kategorija dobi svoj regresijski koeficient',
    'Determinacijski koeficient se zmanjša, ker model izgubi stopinjo prostosti',
    'Nastane popolna multikolinearnost, zato koeficientov ni mogoče enolično oceniti',
    'Koeficient bazne kategorije postane nič, drugi pa ostanejo nespremenjeni'], 2,
    'Vsota vseh umetnih spremenljivk je pri vsaki enoti 1, kar je enako konstanti. Pojasnjevalne spremenljivke so tako popolnoma linearno odvisne (past umetnih spremenljivk). Rešitev: m − 1 umetnih spremenljivk.'),
  Q('i6b7caee723', 'Model A ima 2 pojasnjevalni spremenljivki in prilagojeni determinacijski koeficient 0,61. Model B ima 6 spremenljivk in prilagojeni koeficient 0,62; štiri dodatne spremenljivke niso značilne. Kateri model izberemo po načelu varčnosti?', [
    'Model A, ker je preprostejši in skoraj enako dober',
    'Model B, ker ima višji prilagojeni koeficient',
    'Model B, ker več spremenljivk vedno zmanjša pristranskost',
    'Nobenega, ker modelov z različnim številom spremenljivk ne primerjamo'], 0,
    'Načelo varčnosti (parsimoničnosti): model naj bo toliko zapleten, kot je potrebno. Razlika 0,01 je zanemarljiva, dodatne spremenljivke pa niso značilne. Prav prilagojeni koeficient je namenjen primerjavi modelov z različnim številom spremenljivk.'),
  Q('i8dcf7706e3', 'V trgovini je korelacija med tedensko prodajo dežnikov in prodajo gumijastih škornjev 0,8. Kaj je najbolj smiselna razlaga?', [
    'Prodaja dežnikov povzroča prodajo škornjev, ker korelacija presega vrednost 0,7',
    'Obe prodaji sledita tretji spremenljivki (vreme), zato to ni dokaz vzročnosti',
    'Okoli 80 % kupcev dežnikov hkrati kupi tudi par gumijastih škornjev v tej trgovini',
    'Korelacija je nesmiselna, ker sta obe spremenljivki opisni in nimata merske enote'], 1,
    'Gre za navidezno odvisnost: povezanost obstaja, vzročne zveze med spremenljivkama pa ne, ker obe sledita vremenu. Korelacijski koeficient ni delež kupcev, prodaja v kosih pa je številska spremenljivka.'),
  Q('i194c37a275', 'Na razsevnem grafikonu ostankov enostavne regresije se razpršenost ostankov veča z vrednostjo X. Kaj je primeren ukrep?', [
    'Kršena je neodvisnost ostankov; iz vzorca izločimo vse enote nad povprečno vrednostjo X',
    'Kršena je normalnost X; spremenljivko X standardiziramo in model ponovno ocenimo',
    'Gre za multikolinearnost; iz modela izpustimo regresijsko konstanto in ga ponovno ocenimo',
    'Kršena je homoskedastičnost; pomagajo robustne standardne napake ali logaritmiranje'], 3,
    'Ko se varianca ostankov spreminja z X, je kršena homoskedastičnost. Ocene koeficientov ostanejo nepristranske, standardne napake pa niso zanesljive. Pomagajo robustne standardne napake ali logaritmiranje. Multikolinearnost je problem med pojasnjevalnimi spremenljivkami multiple regresije.'),
];
