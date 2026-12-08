/* Statistična analiza - računske naloge in kartice za 2. kolokvij in izpit (8. 12. 2026). Lastni scenariji,
   vse rešitve in kritične vrednosti preračunane s kodo. id vprašanja je stalen (CLAUDE.md). */
const { withId } = require('../ids-lib');
const Q = (id, q, options, correct, explanation) => withId(id, { q, options, correct, explanation });

const racSredine = [
  Q('i1336f8e17c', 'Pekarna trdi, da štruca tehta 50 dag. V vzorcu 25 štruc je povprečje 52,4 dag in vzorčni standardni odklon 6 dag. Kolikšna je preizkusna statistika t za H₀: μ = 50?', [
    '0,40', '2,00', '10,00', '1,20'], 1,
    'se(ȳ) = s / √n = 6 / 5 = 1,2; t = (52,4 − 50) / 1,2 = 2,00 (m = 24).'),
  Q('ic2e1727471', 'Pri preizkusu H₀: μ = 50 proti H₁: μ > 50 je t = 2,00 pri 24 stopinjah prostosti. Kritična vrednost pri α = 0,05 je 1,711. Kaj sklenemo?', [
    'H₀ zavrnemo: povprečje je statistično značilno večje od 50',
    'H₀ ne zavrnemo, ker je t manjši od 2,064',
    'H₀ zavrnemo le, če je vzorec večji od 30 enot',
    'Sklepa ni mogoče narediti brez standardnega odklona populacije'], 0,
    'Preizkus je enostranski (desno), t = 2,00 > 1,711, zato H₀ zavrnemo. Pri dvostranskem preizkusu (±2,064) je ne bi.'),
  Q('i0559ac4e05', 'Stroj polni plastenke; standardni odklon populacije je znan in znaša 14 ml. V vzorcu 49 plastenk je povprečje 503,2 ml. Kolikšna je statistika z za H₀: μ = 500 ml?', [
    '0,23', '1,60', '11,20', '3,20'], 1,
    'SE(ȳ) = σ / √n = 14 / 7 = 2; z = (503,2 − 500) / 2 = 1,60. Pri dvostranskem preizkusu (±1,96) H₀ ne zavrnemo.'),
  Q('ica73b1afcf', 'Petnajstim prodajalcem izmerimo tedensko prodajo pred usposabljanjem in po njem. Povprečna razlika (po − prej) je 3,2 enote, standardni odklon razlik 5,0 enote. Kolikšna je statistika t preizkusa dvojic?', [
    '0,64', '0,83', '2,48', '9,60'], 2,
    'se(d̄) = s_D / √n = 5 / √15 = 1,291; t = 3,2 / 1,291 = 2,48 (m = 14).'),
  Q('i57848e3b0a', 'Dva neodvisna vzorca: n₁ = 20, s₁ = 4 in n₂ = 16, s₂ = 3 (enakost varianc ni podana). Kolikšna je standardna napaka razlike povprečij?', [
    '0,39', '1,17', '1,36', '5,00'], 1,
    'Welch: se = √(s₁²/n₁ + s₂²/n₂) = √(16/20 + 9/16) = √1,3625 = 1,17.'),
  Q('i169db5347b', 'Povprečji dveh neodvisnih vzorcev sta 31 in 28, standardna napaka razlike (Welch) je 1,167, stopinj prostosti je 33. Kritična vrednost dvostranskega preizkusa pri α = 0,05 je 2,03. Kaj velja?', [
    't = 2,57; H₀ o enakih povprečjih zavrnemo',
    't = 2,57; H₀ o enakih povprečjih ne zavrnemo',
    't = 0,39; H₀ o enakih povprečjih ne zavrnemo',
    't = 3,51; H₀ o enakih povprečjih zavrnemo'], 0,
    't = (31 − 28) / 1,167 = 2,57 > 2,03, zato H₀ zavrnemo: povprečji se statistično značilno razlikujeta.'),
  Q('i37826cb4cc', 'Dva neodvisna vzorca z enakima variancama v populaciji: n₁ = 10, s₁ = 6 in n₂ = 12, s₂ = 5. Kolikšna je skupna (združena) ocena variance?', [
    '30,50', '29,95', '5,47', '61,00'], 1,
    's² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²) / (n₁ + n₂ − 2) = (9 · 36 + 11 · 25) / 20 = 599 / 20 = 29,95.'),
  Q('ic1a42ed4be', 'Analiza variance za 4 skupine s skupaj 28 enotami: vsota kvadratov med skupinami je 84, znotraj skupin 192. Kolikšna je statistika F?', [
    '0,44', '2,29', '3,50', '10,50'], 2,
    's_k² = 84 / (4 − 1) = 28; s_e² = 192 / (28 − 4) = 8; F = 28 / 8 = 3,50.'),
  Q('ifcce3cb0ae', 'Pri analizi variance je F = 3,50 z m₁ = 3 in m₂ = 24. Kritična vrednost pri α = 0,05 je 3,01. Kaj sklenemo?', [
    'Vsaj eno povprečje skupine se značilno razlikuje od ostalih',
    'Vsa povprečja skupin se med seboj statistično značilno razlikujejo',
    'Povprečja vseh skupin so s tem preizkusom dokazano enaka',
    'Variance v skupinah se statistično značilno razlikujejo'], 0,
    'F = 3,50 > 3,01, H₀ o enakih sredinah zavrnemo. To pomeni le, da niso vse enake; katere se razlikujejo, pokaže post-hoc analiza.'),
  Q('i409d0e996d', 'V Fisherjevi tabeli analize variance je vsota kvadratov med skupinami 60, skupna vsota kvadratov pa 260. Skupin je 3, vseh enot 23. Kolikšna je ocena variance znotraj skupin?', [
    '10,0', '8,7', '30,0', '11,8'], 0,
    'k_e = 260 − 60 = 200; m₂ = n − k = 20; s_e² = 200 / 20 = 10,0.'),
];

const racOstalo = [
  Q('i68e8286278', 'Standardni odklon premera osi ne sme preseči 0,8 mm. V vzorcu 21 osi je vzorčni standardni odklon 1,1 mm. Kolikšna je statistika χ²?', [
    '27,50', '37,81', '28,88', '39,70'], 1,
    'χ² = (n − 1) s² / σ₀² = 20 · 1,21 / 0,64 = 37,81. Kritična vrednost pri α = 0,05 in m = 20 je 31,41, zato H₀ zavrnemo.'),
  Q('i8a6b391827', 'Varianca donosov prvega sklada je 18 (vzorec 10 mesecev), drugega 6 (vzorec 13 mesecev). Kolikšna je statistika F in kolikšni sta stopinji prostosti?', [
    'F = 3,0; m₁ = 9 in m₂ = 12',
    'F = 3,0; m₁ = 10 in m₂ = 13',
    'F = 12,0; m₁ = 9 in m₂ = 12',
    'F = 1,73; m₁ = 12 in m₂ = 9'], 0,
    'F = s₁² / s₂² = 18 / 6 = 3,0; m₁ = n₁ − 1 = 9, m₂ = n₂ − 1 = 12.'),
  Q('i245c88244a', 'Dobavitelj trdi, da je okvarjenih 15 % pošiljk. Kupec želi dokazati, da jih je manj. V vzorcu 150 pošiljk je okvarjenih 15. Kolikšna je statistika z?', [
    '−2,04', '−1,71', '−0,05', '−1,29'], 1,
    'p = 0,10; SE = √(0,15 · 0,85 / 150) = 0,02915; z = (0,10 − 0,15) / 0,02915 = −1,71. Ker je −1,71 < −1,645, H₀ pri α = 0,05 zavrnemo.'),
  Q('if92428b041', 'V kontingenčni tabeli z 240 enotami je vsota izbrane vrstice 80, vsota izbranega stolpca pa 60. Kolikšna je pričakovana frekvenca v njunem presečišču?', [
    '20', '140', '40', '3'], 0,
    'f′ = (vsota vrstice · vsota stolpca) / n = 80 · 60 / 240 = 20.'),
  Q('ib301913f4c', 'Tabela 2 × 2: med 40 strankami, ki so prejele kupon, jih je kupilo 24; med 40 brez kupona jih je kupilo 12. Kolikšna je statistika χ² (brez popravka)?', [
    '3,84', '6,11', '7,27', '12,00'], 2,
    'Pričakovane frekvence: 18 (nakup) in 22 (brez nakupa) v vsaki vrstici. χ² = 2 · 36/18 + 2 · 36/22 = 4 + 3,27 = 7,27 > 3,84: nakup je povezan s kuponom.'),
  Q('i95e099ad5f', 'Podjetje pričakuje, da 50 % strank izbere paket A, 30 % paket B in 20 % paket C. Med 200 strankami jih je A izbralo 88, B 70 in C 42. Kolikšna je statistika χ² preizkusa skladnosti?', [
    '1,44', '3,21', '5,99', '12,00'], 1,
    'Pričakovano 100, 60, 40. χ² = 144/100 + 100/60 + 4/40 = 1,44 + 1,67 + 0,10 = 3,21 < 5,99 (m = 2): odstopanje ni značilno.'),
  Q('i227c9d0b41', 'V vzorcu 11 podjetij je korelacijski koeficient med stroški raziskav in dobičkom 0,60. Kolikšna je statistika t za H₀: ρ = 0 in kaj sklenemo pri α = 0,05 (dvostransko, kritična vrednost 2,262)?', [
    't = 2,25; povezanost ni statistično značilna',
    't = 2,25; povezanost je statistično značilna',
    't = 1,80; povezanost ni statistično značilna',
    't = 6,60; povezanost je statistično značilna'], 0,
    't = r √(n − 2) / √(1 − r²) = 0,6 · 3 / 0,8 = 2,25 < 2,262, zato H₀ ne moremo zavrniti.'),
  Q('i1737eb4612', 'Dva ocenjevalca sta razvrstila 8 izdelkov. Vsota kvadratov razlik rangov je 14. Kolikšen je Spearmanov koeficient korelacije rangov?', [
    '0,167', '0,750', '0,833', '0,972'], 2,
    'r_S = 1 − 6 Σd² / (n³ − n) = 1 − 84 / 504 = 0,833.'),
  Q('if82f4fa4d4', 'Tabela 2 × 2 z 80 enotami ima v vsaki vrstici pričakovani frekvenci 18 in 22, vsaka opazovana frekvenca pa od pričakovane odstopa za 6. Kolikšna je statistika χ² z Yatesovim popravkom?', [
    '5,50', '6,11', '7,27', '3,06'], 1,
    'Od vsakega odstopanja odštejemo 0,5: χ² = 2 · 5,5² / 18 + 2 · 5,5² / 22 = 3,36 + 2,75 = 6,11 (brez popravka 7,27).'),
  Q('i7f2107f6fe', 'Kontingenčna tabela 4 × 3 da χ² = 11,2. Kritična vrednost pri α = 0,05 je za 6 stopinj prostosti 12,59, za 12 stopinj prostosti pa 21,03. Kaj sklenemo?', [
    'H₀ o nepovezanosti ne zavrnemo, ker je 11,2 < 12,59',
    'H₀ o nepovezanosti zavrnemo, ker je 11,2 > 6',
    'H₀ o nepovezanosti ne zavrnemo, ker je 11,2 < 21,03',
    'H₀ o nepovezanosti zavrnemo, ker je 11,2 blizu 12,59'], 0,
    'm = (4 − 1)(3 − 1) = 6, kritična vrednost 12,59. Ker je 11,2 < 12,59, povezanosti ne moremo potrditi.'),
];

const racRegresija = [
  Q('i6464b926d7', 'Za 12 trgovin velja: povprečna površina x̄ = 10 (sto m²), povprečni promet ȳ = 50 (tisoč €), Σ(x − x̄)(y − ȳ) = 240 in Σ(x − x̄)² = 80. Kakšna je ocenjena regresijska funkcija?', [
    'ŷ = 20 + 3x', 'ŷ = 50 + 3x', 'ŷ = 47 + 0,33x', 'ŷ = 3 + 20x'], 0,
    'b₁ = 240 / 80 = 3; b₀ = ȳ − b₁ x̄ = 50 − 30 = 20.'),
  Q('iff468cfc60', 'Ocenjena regresijska funkcija je ŷ = 20 + 3x, kjer je x površina trgovine (sto m²) in y promet (tisoč €). Trgovina s površino 12 je imela promet 60. Kolikšen je njen ostanek?', [
    '4', '−4', '56', '10'], 0,
    'ŷ = 20 + 3 · 12 = 56; e = y − ŷ = 60 − 56 = 4 (promet je nad premico).'),
  Q('i2bb0f680f6', 'V enostavni regresiji na 16 enotah je celotna vsota kvadratov odklonov 1000, vsota kvadratov ostankov pa 280. Kolikšen je determinacijski koeficient?', [
    '0,28', '0,72', '0,85', '0,53'], 1,
    'r² = 1 − nepojasnjena / celotna = 1 − 280 / 1000 = 0,72.'),
  Q('i195ece3a81', 'V enostavni regresiji na 16 enotah je vsota kvadratov ostankov 280. Kolikšna je standardna napaka ocene s_e?', [
    '4,18', '4,47', '17,50', '20,00'], 1,
    's_e = √(Σe² / (n − 2)) = √(280 / 14) = √20 = 4,47.'),
  Q('i2dba59282e', 'Regresijski koeficient je b₁ = 3, standardna napaka ocene s_e = 4,47, vsota kvadratov odklonov pojasnjevalne spremenljivke Σ(x − x̄)² = 80. Kolikšna je statistika t za H₀: β₁ = 0?', [
    '0,67', '1,49', '6,00', '53,7'], 2,
    'se(b₁) = s_e / √Σ(x − x̄)² = 4,47 / 8,94 = 0,5; t = 3 / 0,5 = 6,00.'),
  Q('i574a631408', 'Multipli regresijski model z 2 pojasnjevalnima spremenljivkama je ocenjen na 30 enotah, R² = 0,72. Kolikšna je statistika F za model kot celoto?', [
    '2,57', '34,71', '69,43', '77,14'], 1,
    'F = (R² / k) / ((1 − R²) / (n − k − 1)) = 0,36 / (0,28 / 27) = 34,71.'),
  Q('i19a2aec9d3', 'Model z 2 pojasnjevalnima spremenljivkama na 30 enotah ima R² = 0,72. Kolikšen je popravljeni R²?', [
    '0,699', '0,720', '0,740', '0,518'], 0,
    'Popravljeni R² = 1 − (1 − R²)(n − 1) / (n − k − 1) = 1 − 0,28 · 29 / 27 = 0,699.'),
  Q('i1e39bf8ee5', 'Regresija pojasnjevalne spremenljivke x₁ na ostale pojasnjevalne spremenljivke ima determinacijski koeficient 0,80. Kolikšen je VIF za x₁?', [
    '1,25', '0,20', '5,00', '0,80'], 2,
    'VIF = 1 / (1 − 0,80) = 5,00, kar je na meji, kjer multikolinearnost postane problematična.'),
  Q('i478a92fc27', 'Ocenjeni model: plača = 40 + 2,5 · staž − 3 · odsotnost + 12 · vodja (plača v sto €, staž v letih, odsotnost v dneh, vodja = 1 za vodje, sicer 0). Kolikšna je ocenjena plača vodje z 20 leti staža in 5 dnevi odsotnosti?', [
    '75', '87', '102', '117'], 1,
    '40 + 2,5 · 20 − 3 · 5 + 12 · 1 = 40 + 50 − 15 + 12 = 87 (sto €).'),
  Q('i6993534eb4', 'V izpisu regresije ima koeficient oceno 1,50 in standardno napako 0,60; model ima 2 pojasnjevalni spremenljivki in je ocenjen na 17 enotah (kritična vrednost t pri α = 0,05 dvostransko in 14 stopinjah prostosti je 2,145). Kaj velja?', [
    't = 2,50; koeficient je statistično značilen',
    't = 2,50; koeficient ni statistično značilen',
    't = 0,40; koeficient ni statistično značilen',
    't = 0,90; koeficient ni statistično značilen'], 0,
    't = 1,50 / 0,60 = 2,50 > 2,145 (m = n − k − 1 = 14), zato H₀: β = 0 zavrnemo.'),
];

const racCasovne = [
  Q('i5811b78665', 'Prodaja podjetja (v tisoč €) v petih zaporednih letih: 120, 126, 135, 141, 153. Čas označimo z t = −2, −1, 0, 1, 2. Kakšen je ocenjeni linearni trend?', [
    'T = 135 + 8,1t', 'T = 120 + 8,25t', 'T = 135 + 33t', 'T = 153 + 8,1t'], 0,
    'a = ȳ = 675 / 5 = 135; b = Σt·y / Σt² = (−240 − 126 + 0 + 141 + 306) / 10 = 8,1.'),
  Q('i74263dbaa0', 'Linearni trend prodaje je T = 135 + 8,1t (v tisoč €), kjer je t = 0 v srednjem od petih opazovanih let. Kolikšna je napoved za prvo leto po koncu opazovanega obdobja?', [
    '143,1', '151,2', '159,3', '175,5'], 2,
    'Zadnje opazovano leto ima t = 2, naslednje t = 3: T = 135 + 8,1 · 3 = 159,3 tisoč €.'),
  Q('i08dd9fc3f8', 'Prodaja je bila predlani 141, lani 153 tisoč €. Kolikšen je verižni indeks za lani?', [
    '92,2', '108,5', '112,0', '8,5'], 1,
    'V = 100 · 153 / 141 = 108,5: prodaja je bila za 8,5 % večja kot leto prej.'),
  Q('i18e94660d0', 'Vrednost pojava je v petih zaporednih letih narasla s 120 na 153. Kolikšna je povprečna letna stopnja rasti?', [
    '5,0 %', '6,3 %', '6,9 %', '27,5 %'], 1,
    'K̄ = (153 / 120)^(1/4) = 1,0626; povprečna stopnja rasti je 6,3 %. Med petimi leti so štiri spremembe, zato četrti koren.'),
  Q('ib7312dc7e5', 'Tri zaporedne mesečne vrednosti so 126, 135 in 141. Kolikšna je tričlenska drseča sredina za srednji mesec?', [
    '133,5', '134,0', '135,0', '138,0'], 1,
    '(126 + 135 + 141) / 3 = 134,0.'),
  Q('ifd6aaf7caa', 'Četrtletne vrednosti so po vrsti 60, 80, 120, 100, 64. Kolikšna je centrirana štiričlenska drseča sredina za tretje četrtletje (vrednost 120)?', [
    '90,0', '90,5', '91,0', '84,8'], 1,
    'Prva sredina (60 + 80 + 120 + 100) / 4 = 90, druga (80 + 120 + 100 + 64) / 4 = 91; centrirana = (90 + 91) / 2 = 90,5.'),
  Q('ia5ec0567f1', 'Trend za četrto četrtletje je 500 enot, sezonski indeks tega četrtletja je 85. Kolikšna je napoved?', [
    '425', '585', '588', '415'], 0,
    'Napoved = T · S / 100 = 500 · 0,85 = 425 enot.'),
  Q('ieddac92723', 'Dejanska prodaja v juliju je 660 enot, sezonski indeks za julij je 110. Kolikšna je desezonirana vrednost?', [
    '550', '600', '726', '770'], 1,
    'Desezonirana vrednost = 660 / 1,10 = 600 enot.'),
  Q('i458477896c', 'Sezonski indeksi prvih treh četrtletij so 90, 110 in 120. Kolikšen mora biti indeks četrtega četrtletja?', [
    '80', '100', '107', '120'], 0,
    'Vsota četrtletnih sezonskih indeksov mora biti 400: 400 − 90 − 110 − 120 = 80.'),
  Q('ia5fe146b06', 'Eksponentni trend števila uporabnikov je T = 200 · 1,05^t (t v letih, t = 0 v izhodiščnem letu). Kolikšna je vrednost trenda pri t = 2 in kaj pove 1,05?', [
    '220,5; povprečna letna rast je 5 %',
    '210,0; povprečna letna rast je 5 %',
    '220,5; povprečna letna rast je 105 %',
    '420,0; povprečna letna rast je 1,05 uporabnika'], 0,
    '200 · 1,05² = 220,5. Osnova 1,05 je povprečni koeficient dinamike: rast 5 % na leto.'),
];

const karticeK2 = [
  ['Štirje koraki preizkusa domneve', '1) H₀ in H₁; 2) preizkusna statistika; 3) primerjava s kritično vrednostjo ali p-vrednost; 4) sklep o H₀ in vsebinski sklep.'],
  ['Kdaj zavrnemo H₀', 'Ko preizkusna statistika pade v kritično območje oziroma ko je p ≤ α.'],
  ['Ena sredina, σ znan', 'z = (ȳ − μ₀) / (σ / √n).'],
  ['Ena sredina, σ neznan', 't = (ȳ − μ₀) / (s / √n), m = n − 1.'],
  ['Preizkus dvojic', 'Odvisna vzorca. Na razlikah d: t = d̄ / (s_D / √n), m = n − 1 (n = število dvojic).'],
  ['Student ali Welch', 'Enaki varianci (izrecno podano) → Student, m = n₁ + n₂ − 2. Sicer Welch: se = √(s₁²/n₁ + s₂²/n₂), m po formuli, zaokroženo navzdol.'],
  ['Skupna varianca (Student)', 's² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²) / (n₁ + n₂ − 2).'],
  ['ANOVA: domnevi', 'H₀: vse sredine so enake. H₁: vsaj ena se razlikuje.'],
  ['ANOVA: statistika', 'F = s_k² / s_e²; s_k² = k_k / (k − 1), s_e² = k_e / (n − k). Kritično območje samo desno.'],
  ['Post-hoc analiza', 'Po značilni ANOVI pove, katere skupine se razlikujejo (primerjave po parih s popravkom, npr. Bonferroni).'],
  ['Preizkus o eni varianci', 'χ² = (n − 1) s² / σ₀², m = n − 1. V formulo gre varianca, ne standardni odklon.'],
  ['Preizkus o dveh variancah', 'F = s₁² / s₂², m₁ = n₁ − 1, m₂ = n₂ − 1. Spodnja meja: 1 / F z zamenjanima stopinjama prostosti.'],
  ['Preizkus o deležu', 'z = (p − Π₀) / √(Π₀(1 − Π₀) / n). Pogoj: nΠ₀ > 5 in n(1 − Π₀) > 5.'],
  ['Neparametrične zamenjave', 'Ena sredina/dvojice → predznaki, Wilcoxon. Dve skupini → Mann-Whitney. Tri ali več → Kruskal-Wallis.'],
  ['Pričakovana frekvenca', 'f′ = (vsota vrstice · vsota stolpca) / n.'],
  ['χ² v kontingenčni tabeli', 'χ² = Σ (f − f′)² / f′, m = (K − 1)(G − 1). H₀: spremenljivki nista povezani.'],
  ['Preizkus skladnosti', 'Ena opisna spremenljivka; f′ = n · predpostavljena verjetnost; m = K − 1.'],
  ['Yatesov popravek', 'Pri tabeli 2 × 2: χ² = Σ (|f − f′| − 0,5)² / f′. Zmanjša χ² pri majhnih vzorcih.'],
  ['Kovarianca in korelacija', 'Kovarianca pove smer (odvisna od enot). r = s_YX / (s_Y · s_X), med −1 in 1, brez enot.'],
  ['Lestvica moči korelacije', 'Pod 0,1 zelo šibka; 0,1-0,3 šibka; 0,3-0,7 srednje močna; 0,7-0,9 močna; nad 0,9 zelo močna.'],
  ['Preizkus o korelaciji', 't = r √(n − 2) / √(1 − r²), m = n − 2.'],
  ['Spearman', 'r_S = 1 − 6 Σd² / (n³ − n); za urejenostne spremenljivke (rangi).'],
  ['Regresijska koeficienta', 'b₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²; b₀ = ȳ − b₁ x̄.'],
  ['Razlaga b₁', 'Če se X poveča za eno enoto, se Y v povprečju spremeni za b₁ enot.'],
  ['Determinacijski koeficient', 'r² = pojasnjena / celotna variabilnost: delež variabilnosti Y, ki ga pojasni model.'],
  ['Standardna napaka ocene', 's_e = √(Σe² / (n − k − 1)); pri enostavni regresiji n − 2.'],
  ['Preizkus regresijskega koeficienta', 't = b_j / se(b_j), m = n − k − 1. H₀: β_j = 0.'],
  ['Preizkus modela kot celote', 'F z m₁ = k in m₂ = n − k − 1. H₀: vsi β_j = 0.'],
  ['Popravljeni R²', '1 − (1 − R²)(n − 1) / (n − k − 1); za primerjavo modelov z različnim številom spremenljivk.'],
  ['Multikolinearnost', 'Močna povezanost med pojasnjevalnimi spremenljivkami. Znak: visok R², neznačilni koeficienti. VIF = 1 / (1 − r_j²).'],
  ['Umetna spremenljivka', 'Vrednosti 0 in 1; koeficient = povprečna razlika med skupinama ob enakih ostalih spremenljivkah.'],
  ['Homoskedastičnost', 'Enaka varianca napak pri vseh vrednostih X. Pahljača v grafikonu ostankov = heteroskedastičnost.'],
];

const karticeIzpit = [
  ['Trenutna in razmična časovna vrsta', 'Trenutna: stanje na trenutek (ne seštevamo). Razmična: tok v obdobju (seštevamo).'],
  ['Indeks s stalno osnovo', 'I = 100 · Y_t / Y_0.'],
  ['Verižni indeks', 'V_t = 100 · Y_t / Y_(t−1); stopnja rasti = V_t − 100.'],
  ['Povprečna stopnja rasti', 'K̄ = (Y_zadnji / Y_prvi)^(1/(N − 1)); geometrijska sredina, ne aritmetična.'],
  ['Sestavine časovne vrste', 'Trend, ciklična, sezonska (periodična) in iregularna sestavina.'],
  ['Linearni trend', 'T = a + b·t. Pri Σt = 0: a = ȳ, b = Σt·y / Σt².'],
  ['Eksponentni trend', 'T = a · b^t; primeren pri približno enakih verižnih indeksih. b = povprečni koeficient dinamike.'],
  ['Drseče sredine', 'Zgladijo vrsto; s številom členov, enakim periodi, izločijo sezonsko in iregularno sestavino. Sodo število členov centriramo.'],
  ['Sezonski indeks', 'Tipično odstopanje sezone od trenda; povprečje indeksov je 100 (vsota 400 oziroma 1200).'],
  ['Desezoniranje in napoved', 'Desezonirano = dejansko / S · 100. Napoved = trend · S / 100.'],
];

module.exports = { racSredine, racOstalo, racRegresija, racCasovne, karticeK2, karticeIzpit };
