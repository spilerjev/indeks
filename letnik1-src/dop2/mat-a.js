/* mat, blok a (teme 1-5: funkcije ene spremenljivke) - novi kompleti in kartice.
   Vse funkcije in scenariji so izmišljeni; rešitve računskih nalog so preračunane v preveri.js. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });
const D = (id, name, tema, calc, questions) => ({ id, name, tema, part: 'k1', share: ['izpit'], calc, questions });

/* ------------------------------------------ 1 Elementarne funkcije ------------------------------------------ */
const elemPojmi = [
  Q('if00e5cb321', 'Funkcija f ima definicijsko območje [1, ∞) in zalogo vrednosti [0, ∞) ter je strogo naraščajoča. Kakšno je definicijsko območje inverzne funkcije f⁻¹?', [
    '[1, ∞)', '[0, ∞)', '(0, ∞)', 'ℝ'], 1,
    'Inverz zamenja vlogi: definicijsko območje f⁻¹ je zaloga vrednosti f, torej [0, ∞), zaloga vrednosti f⁻¹ pa je [1, ∞).'),
  Q('i04e8a5cb37', 'Kako iz grafa funkcije f dobimo graf njene inverzne funkcije f⁻¹?', [
    'Z zrcaljenjem čez os y',
    'Z zrcaljenjem čez os x',
    'Z zrcaljenjem čez premico y = x',
    'Z vrtenjem za 180° okrog izhodišča'], 2,
    'Točka (a, b) na grafu f postane točka (b, a) na grafu f⁻¹, kar je ravno zrcaljenje čez simetralo lihih kvadrantov y = x.'),
  Q('i695574c1c4', 'Katera od naštetih funkcij, definiranih na vseh realnih številih, NIMA inverzne funkcije?', [
    'f(x) = x³ + 1', 'f(x) = eˣ − 2', 'f(x) = 3x − 5', 'f(x) = x² + 1'], 3,
    'x² + 1 da isto vrednost za x in −x (npr. f(2) = f(−2) = 5), zato iz vrednosti ne moremo enolično vrniti argumenta. Ostale tri so strogo naraščajoče.'),
  Q('i1a26d8eda8', 'Povpraševanje po izposoji koles je q = 300 − 4p (q v izposojah na teden, p cena v EUR). Kaj pove število −4?', [
    'Ko se cena poveča za 1 EUR, se tedenska količina zmanjša za 4 izposoje',
    'Ko se cena poveča za 1 %, se tedenska količina zmanjša za 4 %',
    'Ko se količina poveča za 1 izposojo, cena pade za 4 EUR',
    'Pri ceni 0 EUR je tedenska količina enaka 4 izposojam'], 0,
    'Smerni koeficient pove spremembo odvisne spremenljivke (q), ko neodvisno (p) povečamo za 1 enoto. Odstotki bi bili elastičnost, ne smerni koeficient.'),
  Q('iaba765cd43', 'Polinom p ima v točki x = 2 ničlo sode kratnosti. Kaj velja za njegov graf v tej točki?', [
    'Graf v x = 2 seka os x in p tam zamenja predznak',
    'Graf se osi x dotakne, predznak p se ne zamenja',
    'Graf ima v x = 2 navpično asimptoto (pol)',
    'Graf ima v x = 2 nujno prevoj z vodoravno tangento'], 1,
    'Pri p(x) = (x − 2)ᵐ·q(x) s sodim m faktor (x − 2)ᵐ ne spremeni predznaka, zato se graf osi le dotakne. Pri lihi kratnosti bi os sekal.'),
  Q('i7c77457273', 'Pri racionalni funkciji je stopnja števca za 1 večja od stopnje imenovalca. Kakšno asimptoto ima graf, ko x → ±∞?', [
    'Vodoravno y = 0',
    'Vodoravno y = količnik vodilnih koeficientov',
    'Poševno premico, ki je količnik pri deljenju',
    'Samo navpično asimptoto v ničli imenovalca'], 2,
    'Deljenje števca z imenovalcem da linearni količnik kx + n in ostanek; ulomek ostanka gre proti 0, zato se graf približuje premici y = kx + n.'),
  Q('i5e1dd49de7', 'Števec in imenovalec racionalne funkcije imata skupni faktor (x − 1), ki se pokrajša in ga v imenovalcu ni več. Kaj je v točki x = 1?', [
    'Pol z navpično asimptoto x = 1',
    'Ničla funkcije',
    'Dvojna ničla, kjer se graf dotakne osi',
    'Luknja: točka ni v D_f, pola pa ni'], 3,
    'x = 1 ni v definicijskem območju (imenovalec prvotne formule je 0), a po krajšanju funkcija tam ostane omejena, zato v grafu nastane le prazna točka, ne asimptota.'),
  Q('i8d9712378d', 'Katera trditev o funkcijah g(x) = ln(x²) in h(x) = 2·ln x drži?', [
    'g obstaja za x ≠ 0, h le za x > 0; za x > 0 sta enaki',
    'Obe sta definirani za vse x ≠ 0 in sta tam povsod enaki',
    'Obe sta definirani le za x > 0 in sta tam povsod enaki',
    'g je definirana le za x > 0, h pa za x ≠ 0; nista enaki'], 0,
    'x² > 0 za vsak x ≠ 0, zato ima g širše definicijsko območje. Pravilo ln(aʳ) = r·ln a velja le za pozitiven a, zato se funkciji ujemata samo za x > 0.'),
  Q('i3dc835d707', 'Katera trditev velja za VSAK polinom pete stopnje z realnimi koeficienti?', [
    'Ima natanko pet realnih ničel',
    'Ima vsaj eno realno ničlo',
    'Je liha funkcija, simetrična glede na izhodišče',
    'Ima vsaj dva lokalna ekstrema'], 1,
    'Pri lihi stopnji gre polinom na eni strani proti −∞, na drugi proti +∞, zato vsaj enkrat seka os x. Realnih ničel ima lahko tudi le eno (npr. x⁵ + 1), ekstremov pa nič (x⁵).'),
];

const elemRac = [
  Q('i2a17ec81cd', 'Kakšno je definicijsko območje funkcije realne spremenljivke x, podane s f(x) = ln(8 − 2x) + √(x + 1)?', [
    '(−1, 4)', '[−1, 4]', '[−1, 4)', '(−∞, 4)'], 2,
    'Logaritem: 8 − 2x > 0, torej x < 4 (krajišče ni vključeno). Koren: x + 1 ≥ 0, torej x ≥ −1 (vključeno). Presek je [−1, 4).'),
  Q('i8f5a159d1d', 'Kakšno je definicijsko območje funkcije realne spremenljivke x, podane s f(x) = (2x + 7)/√(x² − 5x + 4)?', [
    '(−∞, 1) ∪ (4, ∞)', '(−∞, 1] ∪ [4, ∞)', '(1, 4)', 'ℝ ∖ {1, 4}'], 0,
    'Koren stoji v imenovalcu, zato mora biti x² − 5x + 4 = (x − 1)(x − 4) strogo pozitiven: x < 1 ali x > 4. Krajišči nista vključeni, ker bi bil imenovalec 0.'),
  Q('i5dc516b1c4', 'Kakšno je definicijsko območje funkcije realne spremenljivke x, podane s f(x) = 1/ln(x − 3)?', [
    '(3, ∞)', '[3, 4) ∪ (4, ∞)', '(4, ∞)', '(3, 4) ∪ (4, ∞)'], 3,
    'ln zahteva x − 3 > 0, torej x > 3. Imenovalec ne sme biti 0: ln(x − 3) = 0 pri x − 3 = 1, torej x ≠ 4.'),
  Q('ifec2e2d2cc', 'Kakšna je zaloga vrednosti funkcije realne spremenljivke x, podane s f(x) = 5 − 2·e^(−x)?', [
    '(−∞, 5]', '(−∞, 5)', '(5, ∞)', '[3, 5)'], 1,
    'e^(−x) zavzame vse vrednosti iz (0, ∞), zato 2·e^(−x) prav tako, in 5 − 2·e^(−x) vse vrednosti pod 5. Vrednosti 5 ne doseže, ker eksponentna funkcija ni nikoli 0; f(0) = 3 ni meja.'),
  Q('ia682891716', 'Funkcija realne spremenljivke x je f(x) = (3x + 7)/(x − 4), x ≠ 4. Kakšna je njena inverzna funkcija?', [
    'f⁻¹(x) = (x − 4)/(3x + 7)',
    'f⁻¹(x) = (4x − 7)/(x − 3)',
    'f⁻¹(x) = (4x + 7)/(x − 3)',
    'f⁻¹(x) = (4x + 7)/(3 − x)'], 2,
    'y(x − 4) = 3x + 7 → x(y − 3) = 4y + 7 → x = (4y + 7)/(y − 3); zamenjamo oznaki. Ulomek (x − 4)/(3x + 7) je obratna vrednost 1/f, ne inverz.'),
  Q('iea975be212', 'Funkcija realne spremenljivke x je f(x) = 6 + ln(3x − 2), x > 2/3. Kakšna je njena inverzna funkcija?', [
    'f⁻¹(x) = (2 + e^(x − 6))/3',
    'f⁻¹(x) = (e^(x − 6) − 2)/3',
    'f⁻¹(x) = (2 + e^(x + 6))/3',
    'f⁻¹(x) = 1/(6 + ln(3x − 2))'], 0,
    'y − 6 = ln(3x − 2) → 3x − 2 = e^(y − 6) → x = (2 + e^(y − 6))/3. Zadnja možnost je obratna vrednost funkcije, ne inverz.'),
  Q('i230c9d54fd', 'Čistilni servis ima pri 12 očiščenih pisarnah na mesec 1.020 EUR stroškov, pri 30 pisarnah pa 1.830 EUR. Stroški C (v EUR) so linearna funkcija števila pisarn q. Kakšna je stroškovna funkcija?', [
    'C(q) = 61q',
    'C(q) = 45q + 480',
    'C(q) = 45q + 1.020',
    'C(q) = 85q'], 1,
    'k = (1.830 − 1.020)/(30 − 12) = 810/18 = 45 EUR na pisarno, n = 1.020 − 45·12 = 480 EUR fiksnih stroškov. 85q in 61q sta povprečna stroška pri eni od točk, ne premica skozi obe.'),
  Q('i8b16cfee51', 'Tiskarna ima stroške C(q) = 0,35q + 1.200 (C v EUR, q število natisnjenih letakov). Za koliko EUR se stroški povečajo, če natisnejo 400 letakov več?', [
    '1.340 EUR', '0,35 EUR', '1.200 EUR', '140 EUR'], 3,
    'Smerni koeficient 0,35 EUR je strošek dodatnega letaka: 400·0,35 = 140 EUR. 1.340 EUR so celotni stroški pri 400 letakih, ne sprememba.'),
  Q('if1daf6c877', 'Premica v ravnini (x, y) poteka skozi točki A(2, 7) in B(6, −1). V kateri točki seka os x?', [
    'x = 5,5', 'x = 11', 'x = −5,5', 'x = 2,75'], 0,
    'k = (−1 − 7)/(6 − 2) = −2, n = 7 − (−2)·2 = 11, premica y = −2x + 11. Ničla: x = −n/k = 11/2 = 5,5. Število 11 je presečišče z osjo y.'),
  Q('i2a9a585928', 'Funkcija realne spremenljivke x je f(x) = (3x² − 12)/(x² + x − 6). Katere so njene ničle, poli in vodoravna asimptota?', [
    'Ničli ±2, pola −3 in 2, asimptota y = 3',
    'Ničla −2, pol −3, asimptota y = 3; v x = 2 je luknja',
    'Ničla −2, pol −3, asimptota y = 0; v x = 2 je luknja',
    'Ničli ±2, pol −3, asimptota y = 1/3'], 1,
    'f(x) = 3(x − 2)(x + 2)/((x + 3)(x − 2)): faktor (x − 2) se pokrajša, zato x = 2 ni ne ničla ne pol, ampak luknja. Ostane ničla −2 in pol −3; stopnji sta enaki, asimptota y = 3/1 = 3.'),
  Q('ia9c2447749', 'Funkcija realne spremenljivke x je f(x) = (2x² − x + 7)/(x + 1). Kakšna je enačba njene poševne asimptote?', [
    'y = 2x + 3', 'y = 2x − 1', 'y = 2x − 3', 'y = 2'], 2,
    'Deljenje: 2x² − x + 7 = (x + 1)(2x − 3) + 10. Ostanek 10/(x + 1) gre proti 0, zato je asimptota y = 2x − 3. y = 2 bi bila asimptota le pri enakih stopnjah.'),
  Q('ic6e76ee476', 'Funkcija realne spremenljivke x je f(x) = (4x² + 1)/(x² − x). V kateri točki graf seka svojo vodoravno asimptoto?', [
    'x = 0,25', 'Graf asimptote ne seka', 'x = 4', 'x = −0,25'], 3,
    'Asimptota je y = 4 (enaki stopnji). 4x² + 1 = 4(x² − x) → 1 = −4x → x = −1/4 = −0,25; ta točka je v D_f (x ≠ 0, 1).'),
  Q('i774178f6cc', 'Polinom realne spremenljivke x je p(x) = −(x + 2)³·(x − 4)². Kako se graf obnaša v ničlah in pri x → ∞?', [
    'V x = −2 seka os x, v x = 4 se je dotakne; ko x → ∞, p → −∞',
    'V x = −2 se osi dotakne, v x = 4 jo seka; ko x → ∞, p → −∞',
    'V x = −2 seka os x, v x = 4 se je dotakne; ko x → ∞, p → +∞',
    'V obeh ničlah seka os x; ko x → ∞, p → −∞'], 0,
    'Ničla −2 ima liho kratnost 3 (presek), ničla 4 sodo kratnost 2 (dotik). Vodilni člen je −x⁵, zato p → −∞, ko x → ∞.'),
  Q('i928141cc31', 'Reši enačbo 7·e^(2x − 5) = 63 za realno število x (rezultat na dve decimalki).', [
    'x ≈ 4,57', 'x ≈ 6,10', 'x ≈ 3,60', 'x ≈ −1,40'], 2,
    'e^(2x − 5) = 9 → 2x − 5 = ln 9 → x = (ln 9 + 5)/2 ≈ 3,60. Rezultat 4,57 nastane, če pozabimo deliti s 7 (ln 63), −1,40 ob napačnem predznaku pri 5, 6,10 pa, če s 2 delimo le ln 9.'),
  Q('ifd00fc6782', 'Reši enačbo ln x + ln(x − 3) = ln 10 za realno število x.', [
    'x = 5 in x = −2', 'x = −2', 'x = 6,5', 'x = 5'], 3,
    'ln x + ln(x − 3) = ln(x(x − 3)), zato x² − 3x − 10 = 0, x = 5 ali x = −2. x = −2 ni v definicijskem območju (x > 3). 6,5 dobi, kdor ln x + ln(x − 3) napačno združi v ln(2x − 3).'),
];

/* ------------------------------------------ 2 Odvod in diferencial ------------------------------------------ */
const odvodPojmi = [
  Q('ib498b41457', 'Kaj geometrijsko pomeni odvod f′(a)?', [
    'Naklon sekante skozi točki grafa pri x = 0 in x = a',
    'Ploščino pod grafom funkcije f na intervalu od 0 do a',
    'Smerni koeficient tangente na graf v točki (a, f(a))',
    'Vrednost funkcije f v točki a, torej višino grafa'], 2,
    'Odvod je limita naklona sekant skozi (a, f(a)) in (a + h, f(a + h)), ko h → 0; v limiti sekanta postane tangenta.'),
  Q('if4a6a579e7', 'Kaj meri diferencial df = f′(a)·dx?', [
    'Spremembo po tangenti, ko se x premakne za dx',
    'Točno spremembo vrednosti na grafu, f(a + dx) − f(a)',
    'Povprečno vrednost funkcije f na intervalu [a, a + dx]',
    'Ukrivljenost grafa, torej drugi odvod v točki a'], 0,
    'df je prirastek na tangenti; točna sprememba Δf je prirastek na grafu. Za majhne dx sta približno enaka, zato je df približek za Δf.'),
  Q('i2d4bbeb5cc', 'Funkcija f je v okolici točke a konveksna. Kakšen je linearni približek f(a) + f′(a)·h v primerjavi s točno vrednostjo f(a + h) za majhen h ≠ 0?', [
    'Prevelik, ker tangenta leži nad grafom',
    'Premajhen, ker tangenta leži pod grafom',
    'Točen, ker je h majhen',
    'Prevelik za h > 0 in premajhen za h < 0'], 1,
    'Pri konveksni funkciji graf leži nad tangento, zato vrednost na tangenti ne doseže prave vrednosti, ne glede na smer premika.'),
  Q('iecda13de07', 'V kateri točki funkcija f(x) = |x − 3| ni odvedljiva?', [
    'V x = 0', 'V x = −3', 'Odvedljiva je povsod', 'V x = 3'], 3,
    'Levo od 3 je naklon −1, desno +1; v x = 3 ima graf »špico« in tangenta ne obstaja, zato f′(3) ne obstaja.'),
  Q('ib3fa5efef2', 'Za odvedljivo funkcijo velja f′(a) < 0. Kaj iz tega sledi?', [
    'f v okolici točke a pada',
    'f ima v točki a lokalni maksimum',
    'f je v točki a konkavna',
    'Vrednost f(a) je negativna'], 0,
    'Negativni naklon tangente pomeni, da funkcija v okolici a pada. O ukrivljenosti govori f″, o predznaku vrednosti pa f(a).'),
  Q('idcd2799cd0', 'Koliko je peti odvod polinoma četrte stopnje p(x) = a₄x⁴ + a₃x³ + a₂x² + a₁x + a₀?', [
    'Konstanta 24·a₄',
    'Konstanta 120·a₄',
    'Povsod 0',
    'Linearna funkcija 24·a₄·x'], 2,
    'Vsako odvajanje zniža stopnjo za 1: četrti odvod je konstanta 24·a₄, peti odvod konstante pa je 0.'),
  Q('i24ccad36bd', 'Kako se glasi verižno pravilo za odvod sestavljene funkcije f(g(x))?', [
    'f′(x)·g′(x)',
    'f′(g(x))·g′(x)',
    'f′(g′(x))',
    'f(g′(x))·g′(x)'], 1,
    'Zunanjo funkcijo odvajamo in jo izračunamo pri notranji funkciji g(x), nato pomnožimo z odvodom notranje funkcije.'),
  Q('i7b954c7a51', 'Limita katerega izraza je odvod f′(a), ko gre h proti 0?', [
    'f(a + h) − f(a)',
    'f(a + h)/h',
    '(f(a + h) + f(a))/h',
    '(f(a + h) − f(a))/h'], 3,
    'To je diferenčni količnik, naklon sekante. Sama razlika f(a + h) − f(a) gre pri zvezni funkciji proti 0, zato je treba deliti s h.'),
];

const odvodPravila = [
  Q('i3725aaa6f7', 'Funkcija realne spremenljivke x je f(x) = (2x + 1)·e^(−x). Koliko je f′(x)?', [
    'e^(−x)·(1 − 2x)', '−2e^(−x)', 'e^(−x)·(2x + 3)', 'e^(−x)·(2x − 1)'], 0,
    'Produkt: 2·e^(−x) + (2x + 1)·(−e^(−x)) = e^(−x)(2 − 2x − 1) = e^(−x)(1 − 2x). Možnost s (2x + 3) pozabi minus pri odvodu e^(−x).'),
  Q('i4f388c9db1', 'Funkcija realne spremenljivke x je f(x) = ln((x − 1)/(x + 2)), x > 1. Koliko je f′(x)?', [
    '(x + 2)/(x − 1)',
    '3/((x − 1)(x + 2))',
    '−3/((x − 1)(x + 2))',
    '1/(x − 1) + 1/(x + 2)'], 1,
    'ln(x − 1) − ln(x + 2) da f′ = 1/(x − 1) − 1/(x + 2) = 3/((x − 1)(x + 2)). (x + 2)/(x − 1) je le zunanji odvod brez notranjega.'),
  Q('id0c313da17', 'Funkcija realne spremenljivke x je f(x) = (x² + 3)/(x − 1), x ≠ 1. Koliko je f′(x)?', [
    '(3x² − 2x + 3)/(x − 1)²',
    '(−x² + 2x + 3)/(x − 1)²',
    '2x',
    '(x² − 2x − 3)/(x − 1)²'], 3,
    '(2x(x − 1) − (x² + 3)·1)/(x − 1)² = (x² − 2x − 3)/(x − 1)². Obrnjen vrstni red v števcu da nasprotni predznak, 2x pa je napačno »odvod števca skozi odvod imenovalca«.'),
  Q('i65251fbef9', 'Funkcija realne spremenljivke x je f(x) = √(5 − 2x²) za |x| < √2,5. Koliko je f′(x)?', [
    '1/(2√(5 − 2x²))',
    '−4x/√(5 − 2x²)',
    '−2x/√(5 − 2x²)',
    '−x/√(5 − 2x²)'], 2,
    'Verižno: 1/(2√(5 − 2x²))·(−4x) = −2x/√(5 − 2x²). Prva možnost pozabi notranji odvod, −4x/√… pa faktor ½.'),
  Q('i1daebc0495', 'Funkcija realne spremenljivke x je f(x) = x³·ln x, x > 0. Koliko je f′(x)?', [
    'x²·(3 ln x + 1)', '3x', '3x²·ln x', 'x²·(3 ln x − 1)'], 0,
    'Produkt: 3x²·ln x + x³·(1/x) = x²(3 ln x + 1). Možnost 3x nastane ob napačnem pravilu (f·g)′ = f′·g′.'),
  Q('i5e7ba1b707', 'Funkcija realne spremenljivke x je f(x) = 3^(2x). Koliko je f′(x)?', [
    '2x·3^(2x − 1)', '2·ln 3·3^(2x)', '3^(2x)·ln 3', '2·3^(2x)'], 1,
    '(aᵘ)′ = aᵘ·ln a·u′, tu u = 2x: f′ = 3^(2x)·ln 3·2. Prva možnost napačno uporabi pravilo za potenco, tretja pozabi notranji odvod 2.'),
  Q('i1648a6822d', 'Funkcija realne spremenljivke x je f(x) = 6/∛x, x > 0. Koliko je f′(x)?', [
    '2x^(−2/3)', '−6x^(−4/3)', '−2x^(−2/3)', '−2x^(−4/3)'], 3,
    'f(x) = 6x^(−1/3), f′ = 6·(−1/3)·x^(−4/3) = −2x^(−4/3). Pri −6x^(−4/3) manjka faktor 1/3, pri x^(−2/3) je eksponent napačno povečan za 1.'),
  Q('i9fac128327', 'Funkcija realne spremenljivke x je f(x) = e^(x²). Koliko je drugi odvod f″(x)?', [
    '2x·e^(x²)', '4x²·e^(x²)', 'e^(x²)·(2 + 4x²)', 'e^(x²)·(2 + 2x²)'], 2,
    'f′ = 2x·e^(x²); f″ = 2·e^(x²) + 2x·2x·e^(x²) = e^(x²)(2 + 4x²). 4x²·e^(x²) pozabi odvod faktorja 2x.'),
  Q('i06827b7e2a', 'Polinom realne spremenljivke x je f(x) = x⁴ − 2x³ + 5x. Koliko je tretji odvod v točki 2, f‴(2)?', [
    '24', '36', '13', '48'], 1,
    'f′ = 4x³ − 6x² + 5, f″ = 12x² − 12x, f‴ = 24x − 12, f‴(2) = 36. 24 je f″(2), 13 je f′(2), 48 pozabi člen −12.'),
  Q('i083bf8ca2e', 'Funkcija realne spremenljivke x je f(x) = (x² − 1)/(x² + 1). Koliko je f′(1)?', [
    '0', '2', '1/2', '1'], 3,
    'f′(x) = (2x(x² + 1) − (x² − 1)·2x)/(x² + 1)² = 4x/(x² + 1)², f′(1) = 4/4 = 1. Vrednost 0 je f(1), ne odvod.'),
];

const odvodDiferencial = [
  Q('ia8abd13d8c', 'Funkcija realne spremenljivke x je f(x) = ln(2x − 1). Kakšna je enačba tangente na graf funkcije pri x = 1?', [
    'y = 2x', 'y = x − 1', 'y = 2x + 2', 'y = 2x − 2'], 3,
    'f(1) = ln 1 = 0, f′(x) = 2/(2x − 1), f′(1) = 2. Tangenta y = 2(x − 1) + 0 = 2x − 2. y = x − 1 pozabi notranji odvod 2.'),
  Q('i9cfb975854', 'Funkcija realne spremenljivke x je f(x) = (x + 3)/(x − 1). Kakšna je enačba tangente na graf funkcije pri x = 3?', [
    'y = −x + 6', 'y = −x + 3', 'y = −4x + 15', 'y = x'], 0,
    'f(3) = 3, f′(x) = −4/(x − 1)², f′(3) = −1. y = −1·(x − 3) + 3 = −x + 6. Pri y = −4x + 15 je pozabljen kvadrat v imenovalcu odvoda.'),
  Q('iae64e2ae01', 'S pomočjo diferenciala funkcije f(x) = √x okrog x = 64 oceni √64,8 (na dve decimalki).', [
    '8,10', '8,05', '8,40', '8,01'], 1,
    'f(64) = 8, f′(64) = 1/(2·8) = 1/16, df = 0,8/16 = 0,05, √64,8 ≈ 8,05 (točno 8,0498). 8,10 pozabi faktor ½, 8,40 pa uporabi f′ = ½.'),
  Q('i8041cc7135', 'S pomočjo diferenciala funkcije f(x) = ∛x okrog x = 27 oceni ∛27,9 (na tri decimalke).', [
    '3,300', '3,100', '3,033', '3,011'], 2,
    'f(27) = 3, f′(x) = 1/(3·∛x²), f′(27) = 1/27; df = 0,9/27 ≈ 0,033, zato ∛27,9 ≈ 3,033. 3,300 dobi, kdor deli le s 3, 3,100 kdor deli z 9.'),
  Q('i900bf84e2a', 'Povpraševanje po vstopnicah za muzej je D(p) = 900/(p + 2) (D v obiskovalcih na dan, p cena v EUR). Z diferencialom oceni D(8,3), če izhajaš iz p = 8.', [
    '≈ 92,7', '≈ 81,0', '≈ 87,3', '≈ 89,7'], 2,
    'D(8) = 90, D′(p) = −900/(p + 2)², D′(8) = −9; dD = −9·0,3 = −2,7, zato D(8,3) ≈ 87,3 (točno 87,38). 92,7 ima napačen predznak, 81,0 vzame premik 1 namesto 0,3.'),
  Q('ifbdc93c21d', 'Proizvodnja delavnice je Q(L) = 20√L (Q v kosih na dan, L število delovnih ur na dan). Za približno koliko kosov se poveča proizvodnja, če L povečamo s 100 na 104 ure? Uporabi diferencial.', [
    'Za približno 4 kose', 'Za približno 40 kosov', 'Za približno 8 kosov', 'Za približno 0,4 kosa'], 0,
    'Q′(L) = 20/(2√L) = 10/√L, Q′(100) = 1; dQ = 1·4 = 4 kosi. 8 kosov dobi, kdor pozabi faktor ½ pri odvodu korena.'),
  Q('i112455afd3', 'Funkcija realne spremenljivke x je f(x) = x²·eˣ. Koliko je diferencial df v točki x = 1 pri dx = 0,1 (na dve decimalki)?', [
    '≈ 0,27', '≈ 0,54', '≈ 8,15', '≈ 0,82'], 3,
    'f′(x) = eˣ(x² + 2x), f′(1) = 3e ≈ 8,15; df = 3e·0,1 ≈ 0,82. 8,15 je sam odvod brez dx, 0,54 upošteva le člen 2x·eˣ.'),
  Q('i3896d9a269', 'Stranico kvadratne parcele izmerimo kot x = 50 m z napako dx = 0,2 m. Za koliko m² se zaradi te napake približno spremeni izračunana ploščina A = x²?', [
    'Za približno 10 m²', 'Za približno 20 m²', 'Za približno 0,04 m²', 'Za približno 40 m²'], 1,
    'dA = 2x·dx = 2·50·0,2 = 20 m². 0,04 m² je (dx)², 10 m² pozabi faktor 2 v odvodu.'),
  Q('i7966e5ee8e', 'Funkcija realne spremenljivke x je f(x) = x³ − 2x. Z diferencialom okrog x = 2 oceni f(2,05) (na dve decimalki).', [
    '4,05', '4,60', '4,50', '5,00'], 2,
    'f(2) = 4, f′(x) = 3x² − 2, f′(2) = 10; f(2,05) ≈ 4 + 10·0,05 = 4,50. 4,60 vzame f′ = 12 (brez −2), 5,00 premik 0,1.'),
  Q('i11cb99cf72', 'Funkcija realne spremenljivke x je f(x) = 1/x. Kolikšna sta diferencial df in prava sprememba Δf, ko se x premakne z 2 na 2,5?', [
    'df = −0,125; Δf = −0,1',
    'df = −0,1; Δf = −0,125',
    'df = 0,125; Δf = 0,1',
    'df = −0,25; Δf = −0,1'], 0,
    'f′(x) = −1/x², f′(2) = −1/4, df = −1/4·0,5 = −0,125; Δf = 1/2,5 − 1/2 = 0,4 − 0,5 = −0,1. Diferencial je tu večji po absolutni vrednosti, ker je 1/x konveksna.'),
];

/* ------------------------------------------ 3 Potek funkcije ------------------------------------------ */
const potekPojmi = [
  Q('i8b1004a61b', 'Za odvedljivo funkcijo velja f′(a) = 0 in f″(a) = 0. Kaj lahko o točki a zagotovo trdimo?', [
    'V a je zagotovo prevoj z vodoravno tangento',
    'V a je zagotovo lokalni minimum funkcije',
    'Vrste točke iz tega še ne moremo določiti',
    'Funkcija je v okolici točke a konstantna'], 2,
    'Vse tri možnosti se lahko zgodijo: x⁴ ima v 0 minimum, −x⁴ maksimum, x³ prevoj, in vse imajo f′(0) = f″(0) = 0. Odloči menjava predznaka f′ ali prvi neničelni višji odvod.'),
  Q('i78248f57c0', 'V točki a iz definicijskega območja je f″(a) = 0. Kdaj je a prevoj funkcije?', [
    'Vedno, ker je f″(a) = 0',
    'Kadar je tudi f′(a) = 0',
    'Kadar je tudi f(a) = 0',
    'Kadar f″ v a zamenja predznak'], 3,
    'Prevoj je meja med konveksnim in konkavnim delom, zato mora f″ zamenjati predznak. f(x) = x⁴ ima f″(0) = 0, a je povsod konveksna.'),
  Q('ia558835af9', 'Zakaj pri iskanju ekstremov funkcije f(x) = x·√(6 − x) poleg stacionarnih točk pregledamo tudi točko x = 6?', [
    'Ker je x = 6 rob D_f, kjer odvod ne obstaja',
    'Ker je x = 6 stacionarna točka, saj je f′(6) = 0',
    'Ker ima graf v x = 6 navpično asimptoto (pol)',
    'Ker je x = 6 prevoj, kjer f″ zamenja predznak'], 0,
    'Ekstrem je lahko tudi na robu zaprtega definicijskega območja ali kjer f′ ne obstaja; tam f′ = 0 ni nujno. Pri x = 6 je f = 0, levo od 6 funkcija pada proti 0.'),
  Q('i47a7b54819', 'Odvod f′ je levo od pola x = 2 pozitiven, desno od njega negativen. Ima f v x = 2 lokalni maksimum?', [
    'Da, ker f′ zamenja predznak iz + v −',
    'Ne, ker x = 2 ni v definicijskem območju',
    'Ne, v x = 2 ima f lokalni minimum, ne maksimum',
    'Da, a le če je tudi drugi odvod f″(2) < 0'], 1,
    'Ekstrem je vrednost funkcije v točki, pol pa ni v D_f; menjava predznaka f′ čez pol pove le, da funkcija na obeh straneh raste proti navpični asimptoti (ali pada od nje).'),
  Q('if62d795c13', 'Čemu se približuje x³·e^(−x), ko x → ∞?', [
    '∞', '0', '1', '−∞'], 1,
    'Eksponentna funkcija raste hitreje od vsake potence, zato e^(−x) = 1/eˣ »premaga« x³ in produkt gre proti 0.'),
  Q('ia4649a6f22', 'Ali je lahko lokalni maksimum funkcije manjši od njenega lokalnega minimuma?', [
    'Da, lokalni ekstrem se primerja le z bližnjo okolico',
    'Ne, lokalni maksimum je vedno večji od minimuma',
    'Le pri polinomih in nikoli pri racionalnih funkcijah',
    'Ne, to kaže na napako pri računanju odvoda'], 0,
    'Pri f(x) = x²/(x − 2) je lokalni maksimum (0, 0), lokalni minimum pa (4, 8). Med njima je pol, zato vrednosti nista v isti »dolini«.'),
  Q('i8813ca148e', 'Na nekem intervalu velja f′ > 0 in f″ < 0. Kako se tam obnaša graf?', [
    'Narašča vedno hitreje',
    'Pada vedno počasneje',
    'Pada vedno hitreje',
    'Narašča vedno počasneje'], 3,
    'f′ > 0 pomeni naraščanje, f″ < 0 pa, da se naklon f′ zmanjšuje: graf je konkaven, rast se umirja (tipično pri padajočih donosih).'),
  Q('i72d2adf8c6', 'Zakaj je pri obravnavi poteka funkcije prvi korak določitev definicijskega območja?', [
    'Ker iz D_f takoj preberemo ekstreme in intervale naraščanja',
    'Ker vse stacionarne točke in prevoji ležijo na robu D_f',
    'Ker točke zunaj D_f odpadejo, robovi D_f pa dajo asimptote',
    'Ker je D_f vedno enako zalogi vrednosti funkcije'], 2,
    'Stacionarna točka ali kandidat za prevoj zunaj D_f nista veljavna (npr. pri ln(2 − x)), na robovih D_f pa iščemo navpične asimptote in robne vrednosti.'),
];

const potekRac = [
  Q('i6541bbac7b', 'Funkcija realne spremenljivke x je f(x) = x⁴ − 6x² + 1. Na katerem intervalu je konkavna?', [
    '(−∞, −1) ∪ (1, ∞)', '(−√3, √3)', '(0, ∞)', '(−1, 1)'], 3,
    'f″(x) = 12x² − 12 = 12(x − 1)(x + 1) < 0 za −1 < x < 1. ±√3 sta stacionarni točki (f′ = 4x(x² − 3)), ne meji konkavnosti.'),
  Q('i7eae289c77', 'Funkcija realne spremenljivke x je f(x) = x·e^(−x²/2). V katerih točkah ima prevoje?', [
    'x = 0 in x = ±√3', 'x = ±1', 'Samo x = 0', 'Samo x = ±√3'], 0,
    'f′ = e^(−x²/2)(1 − x²), f″ = e^(−x²/2)(x³ − 3x) = x(x² − 3)·e^(−x²/2). f″ zamenja predznak v 0 in ±√3. ±1 sta ekstrema.'),
  Q('idbbe594567', 'Funkcija realne spremenljivke x je f(x) = ln x/√x, x > 0. Kako se obnaša na robu definicijskega območja in pri x → ∞?', [
    'x → 0⁺: f → 0; x → ∞: f → 0',
    'x → 0⁺: f → −∞; x → ∞: f → 0',
    'x → 0⁺: f → −∞; x → ∞: f → ∞',
    'x → 0⁺: f → ∞; x → ∞: f → 0'], 1,
    'Pri x → 0⁺ gre ln x → −∞, √x → 0⁺, zato kvocient → −∞. Pri x → ∞ potenca √x raste hitreje od ln x, zato f → 0 (vodoravna asimptota y = 0).'),
  Q('i15243fa8be', 'Funkcija realne spremenljivke x je f(x) = (x² + 5)/(x − 2). Na katerih intervalih pada?', [
    'Na (−1, 5)',
    'Na (−∞, −1) in na (5, ∞)',
    'Na (−1, 2) in na (2, 5)',
    'Samo na (2, 5)'], 2,
    'f′(x) = (x² − 4x − 5)/(x − 2)² = (x − 5)(x + 1)/(x − 2)² < 0 za −1 < x < 5, a x = 2 je pol in ni v D_f, zato interval razpade na dva dela.'),
  Q('id6a9fe60b4', 'Funkcija realne spremenljivke x je f(x) = (x² + 5)/(x − 2). Kje ima lokalna ekstrema?', [
    'Maksimum (−1, −2), minimum (5, 10)',
    'Minimum (−1, −2), maksimum (5, 10)',
    'Maksimum (−1, 2), minimum (5, 10)',
    'Ekstremov nima, ker ima pol'], 0,
    'Stacionarni točki iz f′ = (x − 5)(x + 1)/(x − 2)² sta −1 in 5. f′ preide iz + v − pri −1 (maksimum, f(−1) = 6/(−3) = −2) in iz − v + pri 5 (minimum, f(5) = 30/3 = 10).'),
  Q('i5d231d0c07', 'Funkcija realne spremenljivke x je f(x) = x²·√(4 − x) na intervalu [0, 4]. Pri katerem x doseže največjo vrednost in kolikšna je (na dve decimalki)?', [
    'x = 2; f ≈ 5,66', 'x = 8/3; f ≈ 8,21', 'x = 3,2; f ≈ 9,16', 'x = 1,6; f ≈ 3,97'], 2,
    'f′(x) = x(16 − 5x)/(2√(4 − x)) = 0 pri x = 16/5 = 3,2; f(3,2) = 10,24·√0,8 ≈ 9,16. Na robovih je f(0) = f(4) = 0, zato je to največja vrednost.'),
  Q('ib7276883d9', 'Funkcija realne spremenljivke x je f(x) = (x − 1)³·(x + 2). Kakšne so njene stacionarne točke?', [
    'Minimum v x = −5/4 in maksimum v x = 1',
    'Maksimum v x = −5/4 in minimum v x = 1',
    'Minimum v x = 1; v x = −5/4 ni ekstrema',
    'Minimum v x = −5/4; v x = 1 ni ekstrema'], 3,
    'f′(x) = (x − 1)²(4x + 5). Pri −5/4 f′ preide iz − v + (minimum). Faktor (x − 1)² v x = 1 ne zamenja predznaka, zato je tam prevoj z vodoravno tangento.'),
  Q('if218549aa4', 'Funkcija realne spremenljivke x je f(x) = (x + 1)/(x − 3)². Kako se obnaša ob polu x = 3?', [
    'Levo f → −∞, desno f → +∞',
    'Na obeh straneh f → +∞',
    'Levo f → +∞, desno f → −∞',
    'Na obeh straneh f → −∞'], 1,
    'Števec je blizu 3 enak približno 4 > 0, imenovalec (x − 3)² je pozitiven na obeh straneh, zato f → +∞ z obeh strani (pol sode stopnje, brez menjave predznaka).'),
];

/* ------------------------------------------ 4 Taylorjev polinom ------------------------------------------ */
const taylorPojmi = [
  Q('i9bbb40b251', 'Kolikšen je koeficient pri (x − a)ᵏ v Taylorjevi vrsti funkcije f okrog točke a?', [
    'f⁽ᵏ⁾(a)', 'f⁽ᵏ⁾(a)/k!', 'f⁽ᵏ⁾(x)/k!', 'k!·f⁽ᵏ⁾(a)'], 1,
    'Taylorjev polinom ima v a iste odvode kot f; odvod člena c·(x − a)ᵏ k-krat da k!·c, zato je c = f⁽ᵏ⁾(a)/k!. Odvod je izračunan pri a, ne pri x.'),
  Q('i54682139df', 'Kaj je Taylorjev polinom prve stopnje T₁ funkcije f okrog točke a?', [
    'Tangenta na graf f v točki (a, f(a))',
    'Sekanta skozi točki (0, f(0)) in (a, f(a))',
    'Vodoravna premica y = f(a)',
    'Parabola, ki se grafu prilega v a'], 0,
    'T₁(x) = f(a) + f′(a)(x − a) je enačba tangente; linearni približek z diferencialom je torej Taylorjev polinom stopnje 1.'),
  Q('i8542255033', 'V stacionarni točki a velja f′(a) = f″(a) = f‴(a) = 0 in f⁽⁴⁾(a) > 0. Kaj je točka a?', [
    'Lokalni maksimum', 'Prevoj z vodoravno tangento', 'Lokalni minimum', 'Iz tega ni mogoče sklepati'], 2,
    'Prvi neničelni odvod je sodega reda (4) in pozitiven, zato se f v okolici a obnaša kot f(a) + c·(x − a)⁴ s c > 0: minimum.'),
  Q('if392641bf1', 'V stacionarni točki a velja f′(a) = f″(a) = 0 in f‴(a) ≠ 0. Kaj je točka a?', [
    'Lokalni minimum, če je f‴(a) > 0',
    'Lokalni maksimum, če je f‴(a) < 0',
    'Ekstrem, katerega vrsta je odvisna od f⁽⁴⁾(a)',
    'Prevoj z vodoravno tangento, ne ekstrem'], 3,
    'Prvi neničelni odvod je lihega reda, zato se f obnaša kot c·(x − a)³, ki zamenja predznak: ekstrema ni, je prevoj (kot x³ v 0).'),
  Q('i83463c9d95', 'Kaj velja za Taylorjevo vrsto polinoma tretje stopnje okrog poljubne točke a?', [
    'Je neskončna, ostanek pa gre proti 0',
    'Konča se pri (x − a)³ in je enaka polinomu',
    'Ima člene le do (x − a)², ker je f‴ konstanta',
    'Obstaja le okrog a = 0 in ne okrog drugih točk'], 1,
    'Četrti in višji odvodi so 0, zato se vrsta konča pri (x − a)³; to je isti polinom, zapisan v potencah (x − a).'),
  Q('idd307dc919', 'Kdaj je Taylorjev polinom Tₙ okrog a praviloma dober približek za f(x)?', [
    'Kadar je x blizu a; z večjim n se približek izboljša',
    'Vedno, ne glede na to, kako daleč od a je točka x',
    'Le kadar razvijamo okrog a = 0 in je x majhen',
    'Le pri n = 1, ker višji členi približek pokvarijo'], 0,
    'Ostanek Rₙ(x) gre proti 0 hitreje kot (x − a)ⁿ, ko x → a. Daleč od a je približek lahko slab, višja stopnja pa ga v okolici a izboljša.'),
  Q('i850e54c80f', 'Taylorjeva vrsta funkcije f okrog a ima pri (x − a)² koeficient −3. Kaj to pove o funkciji v točki a?', [
    'f v točki a pada',
    'Velja f″(a) = −3',
    'f je v a konkavna',
    'f ima v točki a ničlo'], 2,
    'Koeficient je f″(a)/2, torej f″(a) = −6 < 0: funkcija je v a konkavna. O naraščanju odloča koeficient pri (x − a).'),
  Q('ia7840386f9', 'Taylorjeva vrsta funkcije okrog 0 je 2 − x + 5x³ + … Koliko je f‴(0)?', [
    '30', '5', '5/6', '15'], 0,
    'Koeficient pri x³ je f‴(0)/3!, zato f‴(0) = 6·5 = 30.'),
];

const taylorRac = [
  Q('i6b3a83e639', 'Kakšen je Taylorjev polinom druge stopnje funkcije realne spremenljivke f(x) = e^(3x) okrog točke 0?', [
    '1 + 3x + 9x²', '1 + 3x + 3x²/2', '1 + x + x²/2', '1 + 3x + 9x²/2'], 3,
    'f(0) = 1, f′(0) = 3, f″(0) = 9; T₂ = 1 + 3x + 9x²/2!. Možnost 1 + 3x + 9x² pozabi deliti z 2!.'),
  Q('i0f03caf9d1', 'Kakšen je Taylorjev polinom druge stopnje funkcije realne spremenljivke f(x) = √(1 + 8x) okrog točke 0?', [
    '1 + 4x − 8x²', '1 + 4x − 16x²', '1 + 4x + 8x²', '1 + 8x − 8x²'], 0,
    'f′ = 4(1 + 8x)^(−1/2), f″ = −16(1 + 8x)^(−3/2); f(0) = 1, f′(0) = 4, f″(0) = −16, T₂ = 1 + 4x − 16x²/2. Možnost z −16x² pozabi 2!, možnost z 8x pozabi faktor ½ pri odvodu korena.'),
  Q('i89a4e5de29', 'Polinom realne spremenljivke x je p(x) = x³ − 6x² + 10x. Kako se zapiše v potencah (x − 1) (Taylorjeva vrsta okrog a = 1)?', [
    '5 + (x − 1) − 6(x − 1)² + 6(x − 1)³',
    '5 + (x − 1) − 3(x − 1)² − (x − 1)³',
    '5 + (x − 1) − 3(x − 1)² + (x − 1)³',
    '5 + x − 3x² + x³'], 2,
    'p(1) = 5, p′(1) = 3 − 12 + 10 = 1, p″(1) = 6 − 12 = −6 → −6/2! = −3, p‴ = 6 → 6/3! = 1. Prva možnost pozabi faktoriale, zadnja premik v (x − 1).'),
  Q('i9dd23c101f', 'Funkcija realne spremenljivke x je f(x) = x·ln x, x > 0. Kolikšen je koeficient pri (x − 1)² v njeni Taylorjevi vrsti okrog a = 1?', [
    '1', '1/2', '−1/2', '2'], 1,
    'f′ = ln x + 1, f″ = 1/x, f″(1) = 1; koeficient je f″(1)/2! = 1/2. 1 je sam f″(1) brez faktoriala.'),
  Q('if34793a3e7', 'Kakšen je Taylorjev polinom druge stopnje funkcije f(x) = ln x (x > 0) okrog točke a = e?', [
    '1 + (x − e)/e − (x − e)²/e²',
    '1 + x/e − x²/(2e²)',
    '1 + (x − e)/e + (x − e)²/(2e²)',
    '1 + (x − e)/e − (x − e)²/(2e²)'], 3,
    'f(e) = 1, f′(e) = 1/e, f″(x) = −1/x², f″(e) = −1/e², deljeno z 2!. Druga možnost pozabi premik v (x − e), prva faktorial.'),
  Q('i4fa7d08662', 'S Taylorjevim polinomom druge stopnje funkcije f(x) = ln(1 + x) okrog 0 oceni ln 1,2 (na tri decimalke).', [
    '0,200', '0,160', '0,180', '0,220'], 2,
    'f′ = 1/(1 + x), f″ = −1/(1 + x)², zato T₂(x) = x − x²/2 in T₂(0,2) = 0,2 − 0,02 = 0,180 (točno 0,1823). 0,200 je T₁, 0,160 pozabi deliti z 2, 0,220 ima napačen predznak kvadratnega člena.'),
  Q('ibbc789a63a', 'S Taylorjevim polinomom druge stopnje funkcije f(x) = ∛x okrog a = 8 oceni ∛8,3 (na štiri decimalke).', [
    '2,0247', '2,0250', '2,0244', '2,0253'], 0,
    'f(8) = 2, f′(8) = 1/12, f″(x) = −2/(9x^(5/3)), f″(8) = −1/144. T₂ = 2 + 0,3/12 − (1/144)/2·0,09 = 2,0247. 2,0250 je T₁, 2,0244 pozabi 2!.'),
  Q('iff6be6e2a5', 'Funkcija realne spremenljivke x je f(x) = x⁴·eˣ. Kakšna je stacionarna točka x = 0 in kateri odvod to odloči?', [
    'Prevoj; prvi neničelni je tretji odvod',
    'Minimum; prvi neničelni je četrti odvod, f⁽⁴⁾(0) = 24',
    'Maksimum; prvi neničelni je četrti odvod, f⁽⁴⁾(0) = −24',
    'Vrste ni mogoče določiti, ker je f″(0) = 0'], 1,
    'Okrog 0 je f(x) = x⁴(1 + x + …) = x⁴ + x⁵ + …, zato f′(0) = f″(0) = f‴(0) = 0 in f⁽⁴⁾(0) = 4! = 24 > 0. Sod red in pozitiven odvod: minimum.'),
  Q('i0a3166e47b', 'Funkcija realne spremenljivke x je f(x) = x³ − 6x² + 12x + 1. Kaj je točka x = 2?', [
    'Lokalni minimum, ker je f‴(2) > 0',
    'Lokalni maksimum, ker je f″(2) = 0',
    'Ni stacionarna točka',
    'Prevoj z vodoravno tangento, ker je f‴(2) = 6 ≠ 0'], 3,
    'f′(2) = 12 − 24 + 12 = 0, f″(2) = 12 − 12 = 0, f‴ = 6. Prvi neničelni odvod je lihega reda, zato ekstrema ni; f(x) = (x − 2)³ + 9.'),
  Q('i35f9b6ce1e', 'Kakšen je začetek Taylorjeve vrste funkcije realne spremenljivke f(x) = eˣ·ln(1 + x) okrog 0 do člena s tretjim odvodom?', [
    'x − x²/2 + x³/3 + …',
    'x + x²/2 + x³/3 + …',
    'x + x² + x³/3 + …',
    'x + x²/2 + x³/6 + …'], 1,
    'Zmnožimo vrsti: (1 + x + x²/2)(x − x²/2 + x³/3) = x + (1 − 1/2)x² + (1/3 − 1/2 + 1/2)x³ = x + x²/2 + x³/3. Prva možnost je le vrsta ln(1 + x).'),
  Q('idc00dbab25', 'Kakšen je Taylorjev polinom tretje stopnje funkcije realne spremenljivke f(x) = 1/(1 + 5x) okrog točke 0?', [
    '1 + 5x + 25x² + 125x³',
    '1 − 5x + 12,5x² − (125/6)x³',
    '1 − 5x + 25x² − 125x³',
    '1 − 5x + 25x² − 25x³'], 2,
    'f⁽ᵏ⁾(0) = (−5)ᵏ·k!, zato je koeficient (−5)ᵏ: 1 − 5x + 25x² − 125x³ (tudi iz 1/(1 − u) z u = −5x). Druga možnost deli s k! še enkrat.'),
];

/* ------------------------------------------ 5 Ekonomske uporabe odvoda ------------------------------------------ */
const ekonPojmi = [
  Q('i0039ef289f', 'Pri kateri količini so povprečni stroški AC = C(q)/q najmanjši (za običajno U-obliko AC)?', [
    'Kjer je MC = 0',
    'Kjer je MC = AC',
    'Kjer je MR = MC',
    'Kjer so fiksni stroški enaki 0'], 1,
    '(C/q)′ = (MC − AC)/q, zato je AC stacionaren, ko se mejni in povprečni strošek izenačita. MR = MC je pogoj za največji dobiček.'),
  Q('if50677b158', 'Pri kateri vrednosti koeficienta cenovne elastičnosti povpraševanja je prihodek R = p·D(p) največji?', [
    'E = 0', 'E = 1', 'E = −1', 'Pri največji absolutni vrednosti E'], 2,
    'R′(p) = D(p)·(1 + E). Prihodek je stacionaren, ko je 1 + E = 0, torej pri usklajeno elastičnem povpraševanju.'),
  Q('i37e51bf191', 'Povpraševanje je pri trenutni ceni neelastično, E = −0,6. Kaj se zgodi s prihodkom, če ceno nekoliko dvignemo?', [
    'Prihodek se zmanjša',
    'Prihodek se ne spremeni',
    'Prodana količina se poveča',
    'Prihodek se poveča'], 3,
    'Cena zraste za 1 %, količina pade le za približno 0,6 %, zato se produkt p·q poveča (R′ = D·(1 + E) = 0,4·D > 0).'),
  Q('i4dd59fc403', 'Kolikšna je elastičnost funkcije y = 7·x^(−3) za x > 0?', [
    '−3 za vsak x', '−21x^(−4)', '−3x', 'Pri x = 1 je −21, drugje drugačna'], 0,
    'E = x·y′/y = x·(−21x^(−4))/(7x^(−3)) = −3. Potenčna funkcija ima konstantno elastičnost, enako eksponentu; konstanta 7 nima vpliva.'),
  Q('i041f78c224', 'V isti točki x imata funkciji f in g elastičnosti E_f = 2 in E_g = −0,5. Kolikšna je elastičnost količnika f/g v tej točki?', [
    '1,5', '−4', '2,5', '−1'], 2,
    'Elastičnost količnika je razlika elastičnosti: 2 − (−0,5) = 2,5. 1,5 bi bila elastičnost produkta (vsota), −4 in −1 pa nastaneta ob deljenju ali množenju elastičnosti.'),
  Q('iacb5ed0c88', 'Zakaj za primerjavo občutljivosti povpraševanja dveh različnih izdelkov uporabimo elastičnost in ne odvod D′(p)?', [
    'Ker je odvod funkcije povpraševanja vedno negativen',
    'Ker je elastičnost neodvisna od višine cene',
    'Ker odvoda funkcije povpraševanja ne znamo izračunati',
    'Ker je elastičnost brez enot, odvod pa ima enote'], 3,
    'Elastičnost je razmerje relativnih (odstotnih) sprememb, zato je primerljiva med izdelki. D′ meri kose na evro in se spremeni že ob zamenjavi enot.'),
  Q('i2300a7f832', 'V čem se ekonomsko definicijsko območje funkcije povpraševanja q(p) razlikuje od matematičnega?', [
    'Izloči vse cene, pri katerih je q′(p) = 0',
    'Dodatno zahteva p ≥ 0 in q(p) ≥ 0',
    'Ekonomsko območje je vedno cela množica ℝ',
    'Dodatno zahteva, da je količina večja od cene'], 1,
    'Matematično območje so vsi p, pri katerih formula obstaja; ekonomsko obdrži le smiselne vrednosti: nenegativno ceno in nenegativno količino.'),
  Q('i291aa48c94', 'Mejni strošek podjetja pri q = 50 kosih je MC(50) = 12 EUR. Kaj to pomeni?', [
    'Proizvodnja dodatnega, 51. kosa stane približno 12 EUR',
    'Povprečni strošek enega od 50 kosov je 12 EUR',
    'Skupni stroški proizvodnje vseh 50 kosov znašajo 12 EUR',
    'Fiksni stroški na posamezen kos pri q = 50 so 12 EUR'], 0,
    'Mejna vrednost je odvod celotne vrednosti: približna sprememba stroškov ob povečanju proizvodnje za eno enoto (diferencial z dq = 1).'),
  Q('i9dd81083e0', 'Za linearno povpraševanje D(p) = a − b·p (a, b > 0) pri kateri ceni je E = −1?', [
    'p = a/b', 'p = b/a', 'p = a/2', 'p = a/(2b)'], 3,
    'E = −bp/(a − bp) = −1 → bp = a − bp → p = a/(2b), na sredini ekonomskega območja [0, a/b]. Pri p = a/b je količina 0.'),
];

const ekonRac = [
  Q('icf9c30a214', 'Povpraševanje po sezonskih vstopnicah je q(p) = 40 − e^(p/10) (q v tisoč vstopnicah, p cena v EUR). Kakšno je ekonomsko definicijsko območje?', [
    '[0, 10·ln 40] ≈ [0; 36,89]', '[0, 40]', '[0, ln 40] ≈ [0; 3,69]', '(−∞, 10·ln 40]'], 0,
    'p ≥ 0 in q ≥ 0: e^(p/10) ≤ 40 → p/10 ≤ ln 40 → p ≤ 10·ln 40 ≈ 36,89. (−∞, 10·ln 40] pozabi pogoj p ≥ 0, [0, ln 40] pozabi faktor 10.'),
  Q('i26541955d6', 'Povpraševanje po kosilih v menzi je D(p) = 500/(p + 5)² (D v kosilih na dan, p cena v EUR). Kakšen je koeficient cenovne elastičnosti kot funkcija cene?', [
    'E = −2/(p + 5)', 'E = −2p/(p + 5)', 'E = −1.000p/(p + 5)³', 'E = −p/(p + 5)'], 1,
    'D′(p) = −1.000/(p + 5)³, E = p·D′/D = −1.000p/(p + 5)³ · (p + 5)²/500 = −2p/(p + 5). −1.000p/(p + 5)³ je le p·D′ brez deljenja z D.'),
  Q('ib33f31866c', 'Povpraševanje po kosilih v menzi je D(p) = 500/(p + 5)² (D v kosilih na dan, p cena v EUR). Pri kateri ceni je povpraševanje usklajeno elastično?', [
    'p = 2,5 EUR', 'p = 10 EUR', 'p = 5 EUR', 'p = 0 EUR'], 2,
    'E = −2p/(p + 5) = −1 → 2p = p + 5 → p = 5 EUR. Za p > 5 je povpraševanje elastično, za p < 5 neelastično.'),
  Q('i86eb72b1f3', 'Povpraševanje po aplikaciji je D(p) = 60·p^(−1,5) (D v tisoč prenosih, p cena v EUR). Za približno koliko odstotkov se spremeni povpraševanje, če ceno povečamo za 4 %?', [
    '−1,5 %', '+6 %', '−2,67 %', '−6 %'], 3,
    'Potenčna funkcija ima konstantno elastičnost E = −1,5, zato je relativna sprememba ≈ −1,5·4 % = −6 %. −2,67 % nastane ob deljenju 4/1,5.'),
  Q('iff4f790b8a', 'Povpraševanje po kolesarskih servisih je D(p) = √(100 − p)·e^(−p/50) (D v servisih na mesec, p cena v EUR). Kolikšna je elastičnost pri p = 50 EUR in kakšno je povpraševanje?', [
    '−0,5 (neelastično)', '−1,5 (elastično)', '−1,0 (usklajeno elastično)', '−2,0 (elastično)'], 1,
    'Elastičnost produkta je vsota: E(√(100 − p)) = ½·(−p/(100 − p)) = −0,5, E(e^(−p/50)) = −p/50 = −1. Skupaj −1,5, absolutna vrednost > 1, zato elastično.'),
  Q('icba51ae70f', 'Stroški pekarne so C(q) = 0,02q³ − 1,2q² + 30q + 500 (C v EUR, q v pladnjih peciva na dan). Koliko sta mejni in povprečni strošek pri q = 30?', [
    'MC = 12; AC ≈ 28,67', 'MC = 28,67; AC ≈ 12', 'MC = 860; AC ≈ 28,67', 'MC = 12; AC ≈ 12'], 0,
    'MC = 0,06q² − 2,4q + 30 = 54 − 72 + 30 = 12; AC = C(30)/30 = 860/30 ≈ 28,67. 860 so celotni stroški, AC ≈ 12 pa izpusti fiksne stroške 500.'),
  Q('i08973074cb', 'Stroški tiskanja majic so C(q) = 2q² + 18q + 800 (C v EUR, q v majicah). Pri kateri količini so povprečni stroški najmanjši in koliko znašajo?', [
    'q = 20; AC = 58', 'q = 10; AC = 118', 'q ≈ 28,28; AC ≈ 102,85', 'q = 20; AC = 98'], 3,
    'AC = 2q + 18 + 800/q, AC′ = 2 − 800/q² = 0 → q = 20, AC(20) = 40 + 18 + 40 = 98 = MC(20). AC = 58 pozabi fiksne stroške, q ≈ 28,28 pozabi koeficient 2.'),
  Q('i9d917b0ba7', 'Inverzna funkcija povpraševanja po izletih je p = 120 − 0,5q, stroški so C(q) = 0,25q² + 30q + 900 (p in C v EUR, q število izletov na mesec). Pri kateri količini je dobiček največji in kolikšni sta cena in dobiček?', [
    'q = 90; p = 75; π = 1.125',
    'q = 60; p = 90; π = 1.800',
    'q = 60; p = 90; π = 2.700',
    'q = 72; p = 84; π = 1.692'], 1,
    'π = 120q − 0,5q² − 0,25q² − 30q − 900 = 90q − 0,75q² − 900; π′ = 90 − 1,5q = 0 → q = 60, π″ < 0; p = 90, π = 1.800. q = 90 dobimo, če namesto MR izenačimo ceno z MC; π = 2.700 izpusti fiksne stroške.'),
  Q('id218b16cd0', 'Povpraševanje po vodenih ogledih je D(p) = 300·e^(−0,04p) (D v ogledih na mesec, p cena v EUR). Pri kateri ceni je prihodek R = p·D(p) največji in koliko znaša (na eno decimalko)?', [
    'p = 25; R ≈ 7.500,0', 'p = 12,5; R ≈ 2.274,5', 'p = 25; R ≈ 2.759,1', 'p = 40; R ≈ 2.422,8'], 2,
    'E = −0,04p = −1 → p = 25 EUR; R = 25·300·e⁻¹ ≈ 2.759,1 EUR. 7.500 pozabi faktor e⁻¹, p = 40 pa ni stacionarna točka R.'),
  Q('ia7518a7597', 'Inverzna funkcija povpraševanja po urah jezikovnega tečaja je p = 80 − 0,2q (p v EUR, q v urah na mesec). Kolikšen je mejni prihodek pri q = 150?', [
    '50 EUR', '7.500 EUR', '−40 EUR', '20 EUR'], 3,
    'R = q·p = 80q − 0,2q², MR = 80 − 0,4q = 80 − 60 = 20 EUR. 50 EUR je cena pri q = 150, 7.500 EUR celotni prihodek, −40 EUR pa vzame koeficient 0,8.'),
  Q('i4f52e53030', 'Povpraševanje po kosih pohištva je D(p) = 1.200 − 3p² (D v kosih na leto, p cena v sto EUR). Kolikšna je elastičnost pri p = 10 in kakšno je povpraševanje?', [
    'E ≈ −0,67; neelastično', 'E ≈ −1,5; elastično', 'E = −60; elastično', 'E ≈ −0,33; neelastično'], 0,
    'D(10) = 900, D′ = −6p = −60; E = 10·(−60)/900 ≈ −0,67. −60 je le odvod, −1,5 obrnjeno razmerje, −0,33 pozabi faktor 2 pri odvodu.'),
];

module.exports = {
  decks: [
    D('mat-elementarne-pojmi', 'Elementarne funkcije: inverz, premica, polinomi, asimptote', 'Elementarne funkcije', false, elemPojmi),
    D('mat-elementarne-rac', 'Elementarne funkcije: definicijsko območje, inverz, asimptote (računsko)', 'Elementarne funkcije', true, elemRac),
    D('mat-odvod-pojmi', 'Odvod in diferencial: pomen in pravila', 'Odvod in diferencial', false, odvodPojmi),
    D('mat-odvod-pravila-rac', 'Pravila odvajanja in višji odvodi (računsko)', 'Odvod in diferencial', true, odvodPravila),
    D('mat-odvod-diferencial-rac', 'Tangenta, diferencial in linearni približek (računsko)', 'Odvod in diferencial', true, odvodDiferencial),
    D('mat-potek-pojmi', 'Potek funkcije: ekstremi, konveksnost, prevoji, limite', 'Potek funkcije', false, potekPojmi),
    D('mat-potek-rac', 'Potek funkcije: konveksnost, poli, robni ekstremi (računsko)', 'Potek funkcije', true, potekRac),
    D('mat-taylor-pojmi', 'Taylorjev polinom: pomen in vrsta stacionarne točke', 'Taylorjev polinom', false, taylorPojmi),
    D('mat-taylor-rac', 'Taylorjev polinom in približki (računsko)', 'Taylorjev polinom', true, taylorRac),
    D('mat-ekonomske-pojmi', 'Mejne vrednosti, elastičnost in prihodek', 'Ekonomske uporabe odvoda', false, ekonPojmi),
    D('mat-ekonomske-rac', 'Elastičnost, stroški in dobiček (računsko)', 'Ekonomske uporabe odvoda', true, ekonRac),
  ],
  cards: [
    { id: 'mat-c-funkcije-odvod', name: 'Funkcije, odvod, Taylor, elastičnost', part: 'k1', share: ['izpit'], cards: [
      ['Definicijsko območje - pogoji', 'Imenovalec ≠ 0; sodi koren: izraz ≥ 0 (krajišče vključeno); ln: izraz > 0 (krajišče izključeno); ln v imenovalcu še ≠ 1. Pogoje združiš s presekom.'],
      ['Inverzna funkcija - postopek', 'y = f(x) → izrazi x z y → zamenjaj x in y. D_f⁻¹ = Z_f, Z_f⁻¹ = D_f; graf zrcalimo čez y = x.'],
      ['Premica skozi (x₁, y₁) in (x₂, y₂)', 'k = (y₂ − y₁)/(x₂ − x₁), n = y₁ − k·x₁. V C(q) = kq + n je k strošek na enoto, n fiksni stroški.'],
      ['Kratnost ničle polinoma', 'Liha kratnost: graf seka os x (predznak se zamenja). Soda kratnost: graf se osi dotakne.'],
      ['Tangenta v točki a', 'y = f(a) + f′(a)·(x − a); f′(a) je smerni koeficient tangente.'],
      ['Diferencial, linearni približek', 'df = f′(x)·dx; f(a + h) ≈ f(a) + f′(a)·h (za majhne h; df ima isti predznak kot Δf).'],
      ['Taylorjev polinom stopnje n', 'Tₙ(x) = Σ f⁽ᵏ⁾(a)/k!·(x − a)ᵏ, k = 0 … n; T₁ je tangenta.'],
      ['Vrste okrog 0', 'eˣ = 1 + x + x²/2 + x³/6 + …; ln(1 + x) = x − x²/2 + x³/3 − …; 1/(1 − x) = 1 + x + x² + …'],
      ['Stacionarna točka z višjimi odvodi', 'Prvi neničelni odvod reda m: m sod in f⁽ᵐ⁾ > 0 minimum, f⁽ᵐ⁾ < 0 maksimum; m lih: prevoj, ni ekstrema.'],
      ['Hierarhija rasti (x → ∞)', 'ln x raste počasneje od xᵃ (a > 0), ta počasneje od eˣ: x²·e⁻ˣ → 0, ln x/x → 0; ob x → 0⁺: xᵃ·ln x → 0.'],
      ['Pravila za elastičnost', 'E(konstanta) = 0; E(f·g) = E_f + E_g; E(f/g) = E_f − E_g; E(xʳ) = r; E(e^(g(x))) = x·g′(x).'],
      ['Elastičnost in prihodek', 'R′(p) = D·(1 + E): neelastično - dvig cene poveča R; elastično - zmanjša; R največji pri E = −1.'],
      ['AC in MC', 'AC = C/q; (AC)′ = (MC − AC)/q; AC je najmanjši pri MC = AC. Dobiček največji pri MR = MC (π″ < 0).'],
    ] },
  ],
};
