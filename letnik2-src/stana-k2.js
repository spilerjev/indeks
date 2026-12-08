/* Statistična analiza - 2. kolokvij in izpit: vprašanja po temah (8. 12. 2026). Vse naloge in primeri so lastni
   (izmišljeni scenariji, nove številke, rešitve preračunane s kodo). id vprašanja je stalen (CLAUDE.md). */
const { withId } = require('../ids-lib');
const Q = (id, q, options, correct, explanation) => withId(id, { q, options, correct, explanation });

/* ------------------------------------------------ preizkusi o aritmetičnih sredinah ------------------------------------------------ */
const sredine = [
  Q('i29d26f1044', 'Kdaj pri preizkusu domneve o eni aritmetični sredini namesto statistike z uporabimo statistiko t?', [
    'Kadar standardnega odklona populacije ne poznamo in ga ocenimo iz vzorca',
    'Kadar je vzorec večji od 30 enot in je standardni odklon populacije znan',
    'Kadar je alternativna domneva dvostranska in je vzorec izbran slučajno',
    'Kadar preizkušamo domnevo o deležu enot z neko lastnostjo v populaciji'], 0,
    'Če σ ni znan, ga ocenimo z vzorčnim s. Dodatno negotovost upošteva porazdelitev t z n − 1 stopinjami prostosti.'),
  Q('i669f9506ec', 'Koliko stopinj prostosti ima statistika t pri preizkusu domneve o eni aritmetični sredini na vzorcu n enot?', [
    'n', 'n − 1', 'n − 2', '2n − 2'], 1,
    'Pri eni sredini je m = n − 1, ker en parameter (sredino) ocenimo iz vzorca.'),
  Q('ib0abfc95ab', 'Kako se porazdelitev t razlikuje od standardizirane normalne porazdelitve?', [
    'Je asimetrična v desno, zato ima samo zgornjo kritično mejo',
    'Ima debelejša repa, z večanjem stopinj prostosti pa se ji približuje',
    'Ima tanjša repa, zato so njene kritične vrednosti vedno manjše',
    'Definirana je samo za pozitivne vrednosti, podobno kot porazdelitev χ²'], 1,
    'Porazdelitev t je simetrična okoli 0 z debelejšima repoma; kritične vrednosti so zato večje kot pri z in se z večanjem m približujejo normalnim.'),
  Q('i8408e92046', 'Kdaj sta vzorca ODVISNA in uporabimo preizkus dvojic?', [
    'Ko iste enote izmerimo dvakrat, na primer pred ukrepom in po njem',
    'Ko iz dveh različnih populacij izberemo dva enako velika slučajna vzorca',
    'Ko sta varianci v obeh populacijah enaki in sta vzorca velika',
    'Ko primerjamo tri ali več skupin, ki so izbrane neodvisno druga od druge'], 0,
    'Pri odvisnih vzorcih je vsaka meritev v prvem vzorcu povezana z natanko eno meritvijo v drugem (iste ali smiselno združene enote).'),
  Q('i85367258b6', 'Kaj je bistvo preizkusa dvojic?', [
    'Dve meritvi pretvorimo v razliko in naredimo preizkus o eni sredini na razlikah',
    'Vzorca združimo v enega in izračunamo skupno varianco obeh meritev',
    'Primerjamo varianci obeh meritev s statistiko F in dvema stopinjama prostosti',
    'Meritvi rangiramo in primerjamo vsoti rangov v obeh skupinah'], 0,
    'Iz dveh spremenljivk dobimo eno (d = y₁ − y₂); t = d̄ / se(d̄), m = n − 1, kjer je n število dvojic.'),
  Q('ie6ffd498ef', 'Pri preizkusu dvojic je bilo izmerjenih 20 oseb pred dieto in po njej. Koliko je stopinj prostosti?', [
    '38', '40', '19', '18'], 2,
    'Štejejo dvojice, ne meritve: n = 20, m = n − 1 = 19.'),
  Q('ica48517055', 'Pri preizkusu dvojic odštevamo »teža prej − teža potem«. Kako zapišemo H₁, če želimo dokazati, da dieta zniža težo?', [
    'H₁: μ_D < 0', 'H₁: μ_D ≠ 0', 'H₁: μ_D > 0', 'H₁: μ_D = 0'], 2,
    'Če se teža zniža, je razlika prej − potem pozitivna, zato H₁: μ_D > 0. Pri obratnem odštevanju bi bila H₁: μ_D < 0.'),
  Q('i8926753a7d', 'V nalogi o dveh neodvisnih vzorcih ni podatka o enakosti varianc v populacijah. Kateri preizkus uporabimo?', [
    'Studentov t-preizkus s skupno varianco in n₁ + n₂ − 2 stopinjami prostosti',
    'Welchev t-preizkus, ki enakosti varianc ne predpostavlja',
    'Preizkus dvojic, ker ta ne potrebuje nobene predpostavke o variancah',
    'Preizkus z, ker pri neodvisnih vzorcih standardni odklon ni pomemben'], 1,
    'Če enakost varianc ni izrecno podana, ravnamo, kot da varianci nista enaki. Welchev preizkus da zanesljiv sklep tudi pri enakih variancah.'),
  Q('ia4f3af7075', 'Koliko stopinj prostosti ima Studentov t-preizkus za dva neodvisna vzorca z enakima variancama (n₁ = 12, n₂ = 15)?', [
    '27', '26', '25', '14'], 2,
    'm = n₁ + n₂ − 2 = 12 + 15 − 2 = 25.'),
  Q('i85e6aa3cd9', 'Welcheva formula da 18,89 stopinj prostosti. Katero vrednost uporabimo pri odčitavanju kritične vrednosti?', [
    '19, ker zaokrožujemo po običajnih pravilih',
    '18, ker stopinje prostosti vedno zaokrožimo navzdol',
    '18,89, ker se kritična vrednost interpolira',
    '20, ker vzamemo naslednjo sodo vrednost v tabeli'], 1,
    'Stopinje prostosti pri Welchevem preizkusu zaokrožimo navzdol; s tem smo na varni strani (večja kritična vrednost).'),
  Q('i254ee5f4c8', 'Zakaj ni priporočljivo najprej s posebnim preizkusom preveriti enakosti varianc in šele nato izbrati t-preizkusa?', [
    'Ker z zaporednimi preizkusi izgubimo nadzor nad skupno verjetnostjo napake 1. vrste',
    'Ker preizkusa enakosti varianc pri neodvisnih vzorcih sploh ni mogoče izvesti',
    'Ker ima preizkus enakosti varianc vedno manj stopinj prostosti kot t-preizkus',
    'Ker sta varianci v dveh različnih populacijah po definiciji vedno enaki'], 0,
    'Vsak dodatni preizkus prinese svojo verjetnost napake; pri zaporedju preizkusov skupna verjetnost napake 1. vrste ni več α.'),
  Q('i3fb2516bf7', 'Standardna napaka razlike pri Welchevem preizkusu je:', [
    '√(s₁²/n₁ + s₂²/n₂)',
    '(s₁ + s₂) / √(n₁ + n₂)',
    '√(s₁² + s₂²) / (n₁ + n₂)',
    's₁²/n₁ − s₂²/n₂'], 0,
    'Varianci povprečij se seštejeta: se(ȳ₁ − ȳ₂) = √(s₁²/n₁ + s₂²/n₂).'),
  Q('ief136deef5', 'Izpis t-preizkusa pokaže p = 0,064 za dvostranski preizkus. Kaj sklenemo pri α = 0,05?', [
    'H₀ zavrnemo, ker je p-vrednost manjša od 0,10',
    'H₀ ne moremo zavrniti, ker je p-vrednost večja od α',
    'H₀ sprejmemo kot dokazano, ker je p-vrednost večja od α',
    'H₁ zavrnemo, ker je p-vrednost manjša od 1 − α'], 1,
    'H₀ zavrnemo le, če je p ≤ α. Pri p = 0,064 > 0,05 je ne moremo zavrniti; to ne pomeni, da je dokazana.'),
  Q('icc91849218', 'Trgovec meri zadovoljstvo istih 30 strank pred prenovo trgovine in po njej. Raziskovalec pomotoma uporabi preizkus za neodvisna vzorca. Kaj je narobe?', [
    'Nič, pri 30 enotah dasta oba preizkusa vedno enako vrednost t',
    'Spregleda povezanost meritev iste stranke, zato je preizkus praviloma manj občutljiv',
    'Preizkus za neodvisna vzorca zahteva vsaj 100 enot v vsaki skupini',
    'Preizkus za neodvisna vzorca je dovoljen samo pri opisnih spremenljivkah'], 1,
    'Meritvi iste stranke sta povezani. Preizkus dvojic izloči razlike med strankami in je zato občutljivejši za učinek prenove.'),
  Q('i12beb2e629', 'Katera trditev o enostranskem in dvostranskem preizkusu pri isti statistiki t in istih stopinjah prostosti drži?', [
    'Kritična vrednost enostranskega preizkusa je po absolutni vrednosti manjša kot pri dvostranskem',
    'Kritična vrednost enostranskega preizkusa je po absolutni vrednosti večja kot pri dvostranskem',
    'Kritični vrednosti sta enaki, razlikuje se le zapis ničelne domneve',
    'Dvostranski preizkus ima polovico manj stopinj prostosti kot enostranski'], 0,
    'Pri enostranskem preizkusu je cela α v enem repu, pri dvostranskem po α/2 v vsakem; zato je enostranska kritična vrednost bližje 0 (npr. 1,645 proti 1,96).'),
  Q('i14b04c0946', 'Zakaj za primerjavo povprečij štirih skupin ne naredimo šestih t-preizkusov po parih?', [
    'Ker bi skupna verjetnost vsaj ene napake 1. vrste narasla precej nad α',
    'Ker t-preizkus pri več kot dveh skupinah nima definiranih stopinj prostosti',
    'Ker bi bile vse p-vrednosti po parih med seboj popolnoma enake',
    'Ker t-preizkus zahteva enako velike skupine, ANOVA pa različno velike'], 0,
    'Pri šestih preizkusih s tveganjem α je verjetnost, da vsaj enkrat po naključju zavrnemo pravo H₀, precej večja od α. ANOVA to preveri z enim preizkusom.'),
];

/* ------------------------------------------------ ANOVA, varianca, delež ------------------------------------------------ */
const anova = [
  Q('i7c7696fa77', 'Kako se glasi alternativna domneva pri enofaktorski analizi variance?', [
    'Vse aritmetične sredine skupin se med seboj razlikujejo',
    'Vsaj ena aritmetična sredina se razlikuje od ostalih',
    'Variance v skupinah se med seboj razlikujejo',
    'Aritmetična sredina prve skupine je večja od vseh ostalih'], 1,
    'H₀: μ₁ = μ₂ = … = μ_k; H₁: niso vse sredine enake (vsaj ena odstopa). Ne trdimo, da so vse različne.'),
  Q('iff29c2c3c1', 'Kateri dve variabilnosti primerja statistika F pri enofaktorski analizi variance?', [
    'Variabilnost med skupinami in variabilnost znotraj skupin',
    'Variabilnost prve skupine in variabilnost zadnje skupine',
    'Variabilnost vzorca in variabilnost celotne populacije',
    'Variabilnost odvisne in variabilnost pojasnjevalne spremenljivke'], 0,
    'F = s_k² / s_e²: ocena variance med skupinami, deljena z oceno variance znotraj skupin.'),
  Q('id076dcf187', 'Kje leži kritično območje pri preizkusu F v analizi variance?', [
    'Vedno na obeh straneh porazdelitve',
    'Vedno samo na levi strani porazdelitve',
    'Vedno samo na desni strani porazdelitve',
    'Na levi ali desni, odvisno od predznaka razlike'], 2,
    'Razlike med skupinami se pokažejo kot velik F, zato H₀ zavrnemo le pri velikih vrednostih (desni rep).'),
  Q('i2ceda0d0ad', 'V analizi variance primerjamo 4 skupine s skupaj 32 enotami. Kolikšni sta stopinji prostosti statistike F?', [
    'm₁ = 4 in m₂ = 32', 'm₁ = 3 in m₂ = 28', 'm₁ = 3 in m₂ = 31', 'm₁ = 4 in m₂ = 28'], 1,
    'm₁ = k − 1 = 3 (med skupinami), m₂ = n − k = 28 (znotraj skupin).'),
  Q('ie36665bd64', 'Analiza variance je pokazala, da se povprečja treh skupin statistično značilno razlikujejo. Kaj še NE vemo?', [
    'Ali se razlikuje vsaj eno povprečje',
    'Katera povprečja se med seboj razlikujejo',
    'Ali je p-vrednost manjša od stopnje značilnosti',
    'Ali je F večji od kritične vrednosti'], 1,
    'ANOVA pove le, da niso vse sredine enake. Katere se razlikujejo, pokaže post-hoc analiza (primerjave po parih s popravkom).'),
  Q('ie420c510a6', 'Kateri predpostavki ima enofaktorska analiza variance?', [
    'Normalna porazdelitev v skupinah in enake variance v skupinah',
    'Enako velike skupine in znan standardni odklon populacije',
    'Urejenostna odvisna spremenljivka in vsaj deset skupin',
    'Odvisni vzorci in simetrična porazdelitev razlik med njimi'], 0,
    'ANOVA predpostavlja normalnost v vseh populacijah in homogenost varianc. Velikosti skupin so lahko različne.'),
  Q('i353cb0bbcb', 'Kaj pomeni vrednost F blizu 1 pri analizi variance?', [
    'Razlike med povprečji skupin so približno take, kot bi jih pričakovali po naključju',
    'Povprečja skupin se med seboj močno in statistično značilno razlikujejo',
    'Variance znotraj skupin so enake 1, zato preizkusa ni mogoče izvesti',
    'V vseh skupinah je enako število enot, zato je preizkus najbolj natančen'], 0,
    'Če H₀ velja, obe oceni variance merita isto slučajno variabilnost in je njuno razmerje okoli 1.'),
  Q('i6bacdfaac4', 'Katero statistiko uporabimo za preizkus domneve o vrednosti ENE variance?', [
    'z', 't', 'χ²', 'F'], 2,
    'χ² = (n − 1) s² / σ₀² z n − 1 stopinjami prostosti. F uporabimo za primerjavo dveh varianc.'),
  Q('i264a83f854', 'Zahteva kupca je, da standardni odklon dolžine vijakov ne presega 0,5 mm. Katero vrednost vstavimo v imenovalec statistike χ²?', [
    '0,5, ker je zahteva podana kot standardni odklon',
    '0,25, ker gre v formulo varianca, torej kvadrat standardnega odklona',
    '0,71, ker gre v formulo koren standardnega odklona',
    '1, ker se standardni odklon pred preizkusom vedno standardizira'], 1,
    'χ² = (n − 1) s² / σ₀². Če je podan σ₀ = 0,5, je σ₀² = 0,25.'),
  Q('i841d0e1cda', 'Kako pri dvostranskem preizkusu enakosti dveh varianc iz tabele zgornjih kritičnih vrednosti dobimo SPODNJO kritično mejo?', [
    'Kot obratno vrednost zgornje meje z zamenjanima stopinjama prostosti',
    'Kot negativno vrednost zgornje kritične meje z istima stopinjama prostosti',
    'Kot polovico zgornje kritične meje z istima stopinjama prostosti',
    'Kot kvadratni koren zgornje meje z zamenjanima stopinjama prostosti'], 0,
    'F(m₁, m₂, 1 − α) = 1 / F(m₂, m₁, α). Porazdelitev F ni simetrična in je definirana le za pozitivne vrednosti.'),
  Q('id7a7ab5ea4', 'Katera lastnost velja za porazdelitvi χ² in F, ne pa za porazdelitev t?', [
    'Sta simetrični okoli vrednosti 0 in imata tanjša repa',
    'Zavzameta samo nenegativne vrednosti in nista simetrični',
    'Nimata stopinj prostosti, ampak samo eno kritično vrednost',
    'Uporabljata se samo pri enostranskih preizkusih na levi'], 1,
    'χ² in F sta razmerji oziroma vsote kvadratov, zato ne moreta biti negativni; sta asimetrični v desno.'),
  Q('i02e8c41f5f', 'Kaj je v imenovalcu statistike z pri preizkusu domneve o deležu?', [
    'Standardna napaka, izračunana z domnevnim deležem Π₀',
    'Standardna napaka, izračunana z vzorčnim deležem p',
    'Standardni odklon spremenljivke v populaciji',
    'Število enot z opazovano lastnostjo v vzorcu'], 0,
    'SE(p) = √(Π₀ (1 − Π₀) / n). Pri preizkusu izhajamo iz tega, da H₀ velja, zato uporabimo Π₀.'),
  Q('i0b71bd9482', 'Kateri pogoj mora biti izpolnjen, da pri preizkusu domneve o deležu smemo uporabiti statistiko z?', [
    'n · Π₀ > 5 in n · (1 − Π₀) > 5',
    'n > 5 in Π₀ > 0,5',
    'vzorčni delež p mora biti manjši od Π₀',
    'standardni odklon populacije mora biti znan'], 0,
    'Normalna aproksimacija je dovolj dobra, če pričakujemo več kot 5 enot z lastnostjo in več kot 5 brez nje. Sicer uporabimo binomski preizkus.'),
  Q('id8d971b104', 'Preizkušamo H₀: Π = 0,02 na vzorcu 100 enot. Zakaj statistika z tu NI primerna?', [
    'Ker je n · Π₀ = 2, kar je manj od 5',
    'Ker je vzorec večji od 30 enot',
    'Ker je domnevni delež manjši od 0,5',
    'Ker je n · (1 − Π₀) = 98, kar je več od 5'], 0,
    'Pogoj n · Π₀ > 5 ni izpolnjen (100 · 0,02 = 2), zato normalna aproksimacija ni dovolj dobra; uporabimo binomski preizkus.'),
  Q('ibed94939a0', 'Kateri preizkus uporabimo, če želimo primerjati raznolikost plač v dveh podjetjih (dva neodvisna vzorca)?', [
    'Preizkus F za enakost dveh varianc',
    'Preizkus χ² za vrednost ene variance',
    'Preizkus dvojic s statistiko t',
    'Preizkus z za delež v velikem vzorcu'], 0,
    'Raznolikost meri varianca; dve varianci primerjamo z F = s₁² / s₂², m₁ = n₁ − 1, m₂ = n₂ − 1.'),
  Q('ie6a77c5b2d', 'Preizkus F za enakost dveh varianc je posebej občutljiv na:', [
    'odstopanje od normalne porazdelitve spremenljivke',
    'različno velika vzorca iz obeh populacij',
    'to, da sta aritmetični sredini populacij različni',
    'to, da je spremenljivka izmerjena v različnih enotah'], 0,
    'Pri nenormalnih porazdelitvah preizkus F daje nezanesljive sklepe; alternative so Levenov in Bartlettov preizkus.'),
];

/* ------------------------------------------------ neparametrični preizkusi in χ² ------------------------------------------------ */
const hi = [
  Q('ie566addc1c', 'Kdaj je neparametrični preizkus primernejši od parametričnega?', [
    'Ko je spremenljivka urejenostna ali so v podatkih izraziti osamelci',
    'Ko je vzorec velik in je spremenljivka normalno porazdeljena',
    'Ko želimo čim večjo moč preizkusa pri izpolnjenih predpostavkah',
    'Ko je standardni odklon populacije znan in je vzorec slučajen'], 0,
    'Neparametrični preizkusi ne predpostavljajo porazdelitve v populaciji; primerni so za urejenostne spremenljivke, osamelce in kadar je mediana boljša srednja vrednost.'),
  Q('ib8ed203330', 'Kaj je glavna slabost neparametričnih preizkusov, kadar predpostavke parametričnega preizkusa približno veljajo?', [
    'Imajo manjšo moč, torej težje zaznajo resnično razliko',
    'Imajo večjo verjetnost napake 1. vrste, kot je izbrana α',
    'Ne omogočajo zapisa ničelne in alternativne domneve',
    'Uporabni so samo pri vzorcih z manj kot desetimi enotami'], 0,
    'Ker uporabljajo le range ali predznake, izgubijo del informacije; pri izpolnjenih predpostavkah je zato parametrični preizkus močnejši.'),
  Q('i844921e41a', 'Kateri neparametrični preizkus nadomesti t-preizkus za dva NEODVISNA vzorca?', [
    'Wilcoxonov preizkus predznačenih rangov',
    'Mann-Whitneyjev U preizkus',
    'Kruskal-Wallisov preizkus',
    'Preizkus s predznaki'], 1,
    'Mann-Whitneyjev preizkus rangira združena vzorca in primerja vsoti rangov. Wilcoxonov preizkus predznačenih rangov je za eno sredino ali dvojice.'),
  Q('i0ee7244cee', 'Kateri neparametrični preizkus nadomesti enofaktorsko analizo variance?', [
    'Mann-Whitneyjev U preizkus',
    'Preizkus s predznaki',
    'Kruskal-Wallisov preizkus',
    'Spearmanov koeficient korelacije rangov'], 2,
    'Kruskal-Wallisov preizkus je razširitev Mann-Whitneyjevega preizkusa na tri ali več neodvisnih skupin.'),
  Q('i02467203ff', 'Kako deluje preizkus s predznaki pri dvojicah?', [
    'Šteje, pri koliko dvojicah je razlika pozitivna, in ta delež primerja z 0,5',
    'Rangira vse meritve obeh vzorcev skupaj in sešteje range ene skupine',
    'Izračuna povprečno razliko in jo deli s standardno napako razlik',
    'Primerja opazovane frekvence s pričakovanimi v kontingenčni tabeli'], 0,
    'Če med meritvama ni razlike, je pozitivnih in negativnih razlik približno enako; preizkus je v bistvu preizkus deleža 0,5.'),
  Q('i65946b057f', 'Kaj je pričakovana (teoretična) frekvenca v kontingenčni tabeli?', [
    'Frekvenca v polju, če spremenljivki ne bi bili povezani',
    'Frekvenca, ki smo jo v polju dejansko prešteli v vzorcu',
    'Največja frekvenca, ki se pojavi v isti vrstici tabele',
    'Povprečje vseh opazovanih frekvenc v celotni tabeli'], 0,
    'f′ = (vsota vrstice · vsota stolpca) / n. To je frekvenca ob nepovezanosti, s katero primerjamo opazovano.'),
  Q('i96a4d3c68f', 'Kontingenčna tabela ima 3 vrstice in 4 stolpce. Koliko stopinj prostosti ima statistika χ²?', [
    '12', '7', '6', '11'], 2,
    'm = (K − 1)(G − 1) = 2 · 3 = 6.'),
  Q('icf7cfa5a4b', 'Kako se glasi ničelna domneva pri χ² preizkusu v kontingenčni tabeli?', [
    'Spremenljivki nista povezani',
    'Spremenljivki sta linearno povezani',
    'Aritmetični sredini spremenljivk sta enaki',
    'Varianci spremenljivk sta enaki'], 0,
    'H₀: opazovane frekvence so enake pričakovanim, torej med spremenljivkama ni povezanosti.'),
  Q('i5ab1fe8b88', 'Kaj pomeni zelo velika vrednost statistike χ² v kontingenčni tabeli?', [
    'Opazovane frekvence močno odstopajo od tistih, ki bi jih pričakovali ob nepovezanosti',
    'Opazovane frekvence se skoraj popolnoma ujemajo s pričakovanimi frekvencami',
    'Vzorec je premajhen, da bi lahko izračunali pričakovane frekvence',
    'Spremenljivki sta številski, zato bi morali uporabiti korelacijo'], 0,
    'χ² sešteva kvadrate odstopanj; velika vrednost govori proti H₀ o nepovezanosti.'),
  Q('ida9f267854', 'Kdaj pri tabeli 2 × 2 uporabimo Yatesov popravek?', [
    'Predvsem pri majhnih vzorcih, kjer bi bila p-vrednost sicer podcenjena',
    'Vedno, kadar so vse pričakovane frekvence večje od 100',
    'Kadar ima tabela več kot dve vrstici ali več kot dva stolpca',
    'Kadar sta spremenljivki številski in normalno porazdeljeni'], 0,
    'Popravek od vsakega absolutnega odstopanja odšteje 0,5 in s tem zmanjša χ²; uporablja se pri tabelah 2 × 2 z majhnimi frekvencami, lahko pa je pretiran.'),
  Q('i21e2348a7d', 'Katero pravilo velja za pričakovane frekvence pri χ² preizkusu?', [
    'V vseh poljih naj bo pričakovana frekvenca vsaj 5',
    'V vseh poljih mora biti pričakovana frekvenca enaka opazovani',
    'Vsota pričakovanih frekvenc mora biti manjša od velikosti vzorca',
    'V vsaj enem polju mora biti pričakovana frekvenca enaka 0'], 0,
    'Pri premajhnih pričakovanih frekvencah porazdelitev statistike ni več dobro opisana s χ².'),
  Q('i3d4a007ba3', 'Kaj preverjamo s preizkusom skladnosti porazdelitve?', [
    'Ali se opazovana porazdelitev spremenljivke ujema s predpostavljeno',
    'Ali sta dve številski spremenljivki med seboj linearno povezani',
    'Ali sta varianci dveh neodvisnih vzorcev med seboj enaki',
    'Ali se povprečji dveh odvisnih vzorcev med seboj razlikujeta'], 0,
    'Opazovane frekvence kategorij primerjamo s frekvencami, ki jih napove predpostavljena porazdelitev (npr. enakomerna).'),
  Q('iddb906c810', 'Preverjamo, ali so prijave škod enakomerno porazdeljene po 12 mesecih. Koliko stopinj prostosti ima statistika χ²?', [
    '12', '11', '10', '24'], 1,
    'Pri preizkusu skladnosti je m = K − 1 = 11.'),
  Q('iebdea0d13e', 'V vzorcu 240 nakupov preverjamo enakomerno porazdelitev po 6 delovnih dneh. Kolikšna je pričakovana frekvenca za vsak dan?', [
    '24', '40', '60', '6'], 1,
    'Pri enakomerni porazdelitvi je f′ = n / K = 240 / 6 = 40.'),
  Q('ie98c474552', 'Kako imenujemo povezanost dveh opisnih spremenljivk v najmanjši možni tabeli 2 × 2?', [
    'Asociacija', 'Regresija', 'Kovarianca', 'Heteroskedastičnost'], 0,
    'Asociacija je poseben primer kontingence za tabelo 2 × 2 (m = 1).'),
  Q('ia7a915c376', 'Katera metoda je primerna za analizo povezanosti med spolom in najljubšo vrsto pijače (kava, čaj, sok)?', [
    'Pearsonov korelacijski koeficient',
    'χ² preizkus v kontingenčni tabeli',
    'Enostavna linearna regresija',
    'Preizkus dvojic s statistiko t'], 1,
    'Obe spremenljivki sta imenski, zato povezanost presojamo s kontingenčno tabelo in χ².'),
];

/* ------------------------------------------------ korelacija in enostavna regresija ------------------------------------------------ */
const regresija = [
  Q('ibc719f4fb2', 'Kaj je razlika med povezanostjo in odvisnostjo?', [
    'Odvisnost je vzročno-posledična povezanost, povezanost pa le usklajeno gibanje vrednosti',
    'Povezanost velja le za številske, odvisnost pa le za opisne spremenljivke',
    'Povezanost je vedno pozitivna, odvisnost pa je vedno negativna',
    'Med pojmoma ni razlike, oba pomenita vzročni vpliv ene spremenljivke na drugo'], 0,
    'Povezanost je tehnična usklajenost vrednosti; iz nje ne smemo sklepati na vzročnost, ki jo predpostavlja odvisnost.'),
  Q('i54d1105607', 'Kaj pove kovarianca dveh spremenljivk?', [
    'Smer linearne povezanosti, njena velikost pa je odvisna od merskih enot',
    'Moč linearne povezanosti na lestvici od −1 do 1 brez enot',
    'Delež variabilnosti odvisne spremenljivke, ki ga pojasni model',
    'Povprečno odstopanje točk od regresijske premice'], 0,
    'Kovarianca je absolutna mera: predznak pove smer, velikosti pa zaradi enot ne moremo primerjati. Zato jo standardiziramo v korelacijski koeficient.'),
  Q('ie34007d804', 'Kaj pomeni korelacijski koeficient r = 0?', [
    'Med spremenljivkama ni linearne povezanosti, nelinearna je mogoča',
    'Med spremenljivkama ni nobene povezanosti, niti nelinearne',
    'Spremenljivki sta popolnoma in negativno linearno povezani med seboj',
    'Ena spremenljivka je vzrok druge, a se učinek pokaže z zamikom'], 0,
    'Pearsonov koeficient meri le linearno povezanost. Točke so lahko na primer razporejene po paraboli in je r vseeno 0.'),
  Q('i4998df94d4', 'Kako po dogovorjeni lestvici opišemo povezanost pri r = −0,82?', [
    'Negativna in močna', 'Negativna in šibka', 'Pozitivna in srednje močna', 'Negativna in zelo šibka'], 0,
    'Predznak pove smer (negativna), absolutna vrednost 0,82 pa spada v razred od 0,7 do pod 0,9 (močna).'),
  Q('i16595aab2f', 'Kolikšne stopinje prostosti ima statistika t pri preizkusu domneve o korelacijskem koeficientu?', [
    'n − 1', 'n − 2', 'n', '2n − 2'], 1,
    't = r √(n − 2) / √(1 − r²), m = n − 2.'),
  Q('id2317ff303', 'Korelacija r = 0,40 je pri vzorcu 12 enot statistično neznačilna, pri vzorcu 100 enot pa značilna. Zakaj?', [
    'Ker je preizkusna statistika odvisna tudi od velikosti vzorca',
    'Ker se pri večjem vzorcu korelacijski koeficient vedno poveča',
    'Ker pri majhnem vzorcu korelacije ni dovoljeno preizkušati',
    'Ker je pri večjem vzorcu stopnja značilnosti α vedno večja'], 0,
    't = r √(n − 2) / √(1 − r²) raste s korenom velikosti vzorca; z več podatki zaznamo tudi šibkejšo povezanost.'),
  Q('i9de84e2df1', 'Kdaj namesto Pearsonovega uporabimo Spearmanov koeficient korelacije?', [
    'Ko sta spremenljivki urejenostni in primerjamo njune range',
    'Ko sta spremenljivki imenski in imata po dve kategoriji',
    'Ko je povezanost popolnoma linearna in brez osamelcev',
    'Ko je vzorec večji od 30 enot in normalno porazdeljen'], 0,
    'Spearmanov koeficient temelji na rangih, zato je primeren za urejenostne spremenljivke in manj občutljiv na osamelce.'),
  Q('i1a646e6a65', 'Po katerem načelu metoda najmanjših kvadratov izbere regresijsko premico?', [
    'Vsota kvadratov ostankov je najmanjša možna',
    'Vsota ostankov je največja možna',
    'Premica gre skozi prvo in zadnjo točko v podatkih',
    'Število točk nad premico je enako številu točk pod njo'], 0,
    'Ostanek je e = y − ŷ; metoda minimizira Σ e².'),
  Q('i8481d8799d', 'Kaj je ostanek (residuum) v regresijski analizi?', [
    'Razlika med dejansko in ocenjeno vrednostjo odvisne spremenljivke',
    'Razlika med dejansko vrednostjo in povprečjem odvisne spremenljivke',
    'Razlika med ocenjeno vrednostjo in povprečjem odvisne spremenljivke',
    'Razlika med vrednostma pojasnjevalne in odvisne spremenljivke'], 0,
    'e = y − ŷ. Razlika y − ȳ je celotno odstopanje, ŷ − ȳ pa pojasnjeni del.'),
  Q('i5d032715d7', 'Ocenjena regresijska funkcija je ŷ = 120 + 8x, kjer je y mesečna prodaja (v €) in x število obiskov spletne strani (v sto). Kako razložimo koeficient 8?', [
    'Če se število obiskov poveča za sto, se prodaja v povprečju poveča za 8 €',
    'Če se prodaja poveča za 1 €, se število obiskov v povprečju poveča za 8',
    'Pri 0 obiskih spletne strani je mesečna prodaja v povprečju 8 €',
    'Obiski spletne strani pojasnijo 8 % variabilnosti mesečne prodaje'], 0,
    'Regresijski koeficient pove povprečno spremembo y ob povečanju x za eno enoto (tu sto obiskov).'),
  Q('i47c011e539', 'Kdaj je razlaga regresijske konstante b₀ vsebinsko smiselna?', [
    'Ko je x = 0 znotraj opazovanega razpona pojasnjevalne spremenljivke',
    'Vedno, ker je b₀ povprečje odvisne spremenljivke v vzorcu',
    'Samo kadar je regresijski koeficient b₁ negativen in značilen',
    'Samo kadar je determinacijski koeficient modela enak 1'], 0,
    'b₀ je ocenjena vrednost y pri x = 0. Če take vrednosti x v podatkih ni, je to ekstrapolacija in razlaga pogosto ni smiselna.'),
  Q('if236403a43', 'Kaj pove determinacijski koeficient r² = 0,64?', [
    'Pojasnjevalna spremenljivka pojasni 64 % variabilnosti odvisne',
    'Natanko 64 % enot iz vzorca leži na ocenjeni regresijski premici',
    'Odvisna spremenljivka se poveča za 0,64 enote ob povečanju x za eno enoto',
    'Verjetnost, da je regresijski koeficient enak 0, je 64 %'], 0,
    'r² = pojasnjena / celotna variabilnost. Preostalih 36 % variabilnosti ostane nepojasnjenih.'),
  Q('i55effc0d72', 'Determinacijski koeficient enostavne regresije je 0,49, regresijski koeficient je negativen. Kolikšen je korelacijski koeficient?', [
    '0,49', '−0,49', '0,70', '−0,70'], 3,
    'r = ±√r² = ±0,70; predznak je enak predznaku regresijskega koeficienta, torej −0,70.'),
  Q('id6215e638e', 'Kaj meri standardna napaka ocene s_e v regresiji?', [
    'Tipično odstopanje dejanskih vrednosti od regresijske premice, v enotah odvisne spremenljivke',
    'Delež variabilnosti odvisne spremenljivke, ki ga pojasni model, v odstotkih',
    'Povprečno spremembo odvisne spremenljivke ob povečanju x za eno enoto',
    'Verjetnost, da je ocenjeni regresijski koeficient po naključju različen od 0'], 0,
    's_e = √(Σ e² / (n − 2)) je standardni odklon ostankov; manjši kot je, bolje se premica prilega podatkom.'),
  Q('i4fcc7f4aa7', 'Kako se glasi ničelna domneva pri običajnem preizkusu regresijskega koeficienta?', [
    'β₁ = 0, torej Y ni linearno odvisen od X',
    'β₁ = 1, torej se Y spreminja enako hitro kot X',
    'β₀ = 0, torej gre premica skozi izhodišče',
    'ρ = 1, torej je povezanost popolna'], 0,
    'Z zavrnitvijo H₀: β₁ = 0 pokažemo, da pojasnjevalna spremenljivka značilno prispeva k pojasnjevanju Y.'),
  Q('i8f812037c6', 'V grafikonu ostankov glede na ocenjene vrednosti se razpršenost ostankov širi kot pahljača. Katera predpostavka je kršena?', [
    'Homoskedastičnost (enaka varianca napak)',
    'Normalna porazdelitev pojasnjevalne spremenljivke',
    'Linearnost v parametrih regresijske funkcije',
    'Odsotnost multikolinearnosti'], 0,
    'Pahljačasta oblika pomeni, da varianca napak ni enaka pri vseh vrednostih: heteroskedastičnost.'),
  Q('ic04454455b', 'Regresijsko funkcijo prodaje smo ocenili pri oglaševalskih proračunih od 5 do 40 tisoč €. Kaj velja za napoved prodaje pri proračunu 120 tisoč €?', [
    'Je ekstrapolacija zunaj opazovanega razpona in zato nezanesljiva',
    'Je enako zanesljiva kot napoved pri proračunu 20 tisoč €',
    'Je natančnejša, ker večji proračun pomeni več prodaje',
    'Ni mogoča, ker regresijska funkcija za to vrednost ni definirana'], 0,
    'Zunaj opazovanega razpona ne vemo, ali ista (linearna) zveza še velja.'),
  Q('ifb15f24de7', 'Pri enostavni linearni regresiji je t-statistika regresijskega koeficienta 3,0. Kolikšna je statistika F za model kot celoto?', [
    '3,0', '6,0', '9,0', '1,73'], 2,
    'Pri eni pojasnjevalni spremenljivki velja F = t² = 9,0; oba preizkusa dasta isti sklep.'),
];

/* ------------------------------------------------ multipla regresija ------------------------------------------------ */
const multipla = [
  Q('ic5f5e3471b', 'Kako razložimo parcialni regresijski koeficient b₂ v multipli regresiji?', [
    'Povprečna sprememba Y ob povečanju x₂ za eno enoto, ob nespremenjenih ostalih spremenljivkah',
    'Povprečna sprememba Y ob povečanju vseh pojasnjevalnih spremenljivk za eno enoto hkrati',
    'Delež variabilnosti Y, ki ga pojasni spremenljivka x₂ skupaj z regresijsko konstanto',
    'Korelacija med x₂ in Y, iz katere niso izločeni vplivi ostalih spremenljivk'], 0,
    'Parcialni koeficient meri vpliv ene spremenljivke ceteris paribus, torej ob enakih vrednostih drugih.'),
  Q('ifc95b62746', 'Zakaj za primerjavo modelov z različnim številom pojasnjevalnih spremenljivk uporabimo popravljeni R²?', [
    'Ker se navadni R² ob dodajanju spremenljivk nikoli ne zmanjša, tudi če te niso koristne',
    'Ker je navadni R² pri več spremenljivkah lahko negativen ali večji od 1',
    'Ker popravljeni R² ni odvisen od velikosti vzorca in števila spremenljivk',
    'Ker navadni R² meri le povezanost med pojasnjevalnimi spremenljivkami'], 0,
    'Popravljeni R² »kaznuje« dodatne spremenljivke: naraste le, če nova spremenljivka dovolj izboljša model.'),
  Q('idd050d1072', 'Kako se glasi ničelna domneva pri preizkusu F za multipli regresijski model kot celoto?', [
    'Vsi koeficienti pojasnjevalnih spremenljivk so enaki 0',
    'Vsaj en regresijski koeficient je statistično različen od 0',
    'Vsi regresijski koeficienti so med seboj enaki in različni od 0',
    'Regresijska konstanta je enaka 0, koeficienti pa poljubni'], 0,
    'H₀: β₁ = β₂ = … = β_k = 0 (model ne pojasni ničesar). H₁: vsaj en koeficient je različen od 0.'),
  Q('ice6d053f43', 'Multipli regresijski model ima 3 pojasnjevalne spremenljivke in je ocenjen na 44 enotah. Koliko stopinj prostosti ima preizkus t za posamezni koeficient?', [
    '43', '41', '40', '3'], 2,
    'm = n − k − 1 = 44 − 3 − 1 = 40.'),
  Q('i579408ffa2', 'V izpisu multiple regresije s 4 pojasnjevalnimi spremenljivkami piše »Residual standard error … on 25 degrees of freedom«. Koliko enot je v vzorcu?', [
    '25', '29', '30', '21'], 2,
    'm = n − k − 1, zato n = 25 + 4 + 1 = 30.'),
  Q('i16342b375e', 'Kaj je značilen znak pretirane multikolinearnosti?', [
    'Visok R² in hkrati neznačilni posamezni regresijski koeficienti',
    'Nizek R² in hkrati značilni vsi regresijski koeficienti',
    'Ostanki, ki se v grafikonu ostankov širijo kot pahljača',
    'Negativen predznak regresijske konstante ob pozitivnih koeficientih'], 0,
    'Ko so pojasnjevalne spremenljivke močno povezane, model kot celota pojasni veliko, posameznih vplivov pa ne more ločiti (velike standardne napake).'),
  Q('ic666e1ca5e', 'Kaj meri VIF (faktor povečanja variance)?', [
    'Kako močno je pojasnjevalna spremenljivka povezana z ostalimi pojasnjevalnimi',
    'Kako močno je odvisna spremenljivka povezana z regresijsko konstanto',
    'Kolikšen delež variabilnosti odvisne spremenljivke ostane nepojasnjen',
    'Kako hitro narašča varianca ostankov z večanjem velikosti vzorca'], 0,
    'VIF_j = 1 / (1 − r_j²), kjer je r_j² determinacijski koeficient regresije x_j na ostale pojasnjevalne spremenljivke.'),
  Q('i440c8cd6bf', 'V model za mesečno porabo elektrike gospodinjstva (v kWh) vključimo umetno spremenljivko »električni avto« (1 = ga ima, 0 = nima) s koeficientom 180. Kaj to pomeni?', [
    'Gospodinjstva z električnim avtom porabijo v povprečju 180 kWh več kot enaka brez njega',
    'Vsak dodatni električni avto poveča porabo za 180 % glede na povprečno porabo',
    'Gospodinjstev z električnim avtom je v opazovanem vzorcu natanko 180',
    'Gospodinjstva brez električnega avta porabijo v povprečju 180 kWh na mesec'], 0,
    'Koeficient umetne spremenljivke je povprečna razlika med skupino 1 in skupino 0 pri enakih ostalih spremenljivkah.'),
  Q('ia620ff4a2f', 'V izpisu multiple regresije za čas dostave je pri spremenljivki »teža paketa« p-vrednost 0,38. Kaj sklenemo pri α = 0,05?', [
    'Ob prisotnosti ostalih ne prispeva značilno; lahko jo izpustimo',
    'Spremenljivka je najpomembnejša v modelu in jo moramo obdržati',
    'Model kot celota ni statistično značilen in ga moramo zavreči',
    'Med pojasnjevalnimi spremenljivkami je zagotovo pretirana multikolinearnost'], 0,
    'p > α: H₀: β_j = 0 ne moremo zavrniti. To govori o tej spremenljivki ob prisotnosti ostalih, ne o modelu kot celoti.'),
  Q('i4c725be5b5', 'Izpis regresije poda pri koeficientu p-vrednost 0,08 (dvostranski preizkus). Raziskovalec želi dokazati, da je koeficient POZITIVEN, ocena je pozitivna. Kolikšna je p-vrednost njegovega preizkusa?', [
    '0,16', '0,08', '0,04', '0,92'], 2,
    'Pri enostranskem preizkusu p-vrednost iz izpisa razpolovimo, če ima ocena predznak iz H₁: 0,08 / 2 = 0,04.'),
  Q('if9e6f14e59', 'Kaj pove koeficient parcialne korelacije med plačo in delovno dobo v modelu, kjer je še stopnja izobrazbe?', [
    'Povezanost med plačo in delovno dobo, ko iz obeh izločimo vpliv izobrazbe',
    'Povezanost med delovno dobo in izobrazbo brez upoštevanja plače',
    'Delež variabilnosti plače, ki ga skupaj pojasnita doba in izobrazba',
    'Povprečno spremembo plače, ko se delovna doba poveča za eno leto'], 0,
    'Parcialna korelacija meri »čisto« povezanost dveh spremenljivk po izločitvi vpliva ostalih.'),
  Q('ie07783d0f9', 'V enostavnem modelu za prodajo je koeficient pri številu prodajalcev 3,1, v multiplem modelu (dodan še oglaševalski proračun) pa 2,4. Zakaj se razlikujeta?', [
    'Ker je v multiplem modelu izločen vpliv oglaševanja, ki je povezano s številom prodajalcev',
    'Ker je pri multiplem modelu velikost vzorca vedno manjša kot pri enostavnem',
    'Ker se pri dodajanju spremenljivk vsi koeficienti samodejno zmanjšajo za isti delež',
    'Ker multipli model uporablja drugo mersko enoto za število prodajalcev'], 0,
    'V enostavnem modelu koeficient »pobere« tudi vpliv izpuščenih spremenljivk, ki so povezane s pojasnjevalno spremenljivko.'),
];

/* ------------------------------------------------ izpit: časovne vrste ------------------------------------------------ */
const casovne = [
  Q('ied375d77d8', 'Katera časovna vrsta je TRENUTNA (momentna)?', [
    'Število zaposlenih na zadnji dan meseca',
    'Mesečna prodaja podjetja, izražena v evrih',
    'Letno število novih naročnikov storitve',
    'Četrtletni izvoz podjetja, izražen v tonah'], 0,
    'Trenutna vrsta meri stanje v določenem trenutku; njenih vrednosti ni smiselno seštevati. Prodaja, novi naročniki in izvoz so razmične vrste.'),
  Q('ia549ed6508', 'Kaj velja za razmično (intervalno) časovno vrsto?', [
    'Vrednosti se nanašajo na obdobje in jih je smiselno seštevati',
    'Vrednosti se nanašajo na trenutek in jih ni smiselno seštevati',
    'Vrednosti so vedno izražene v odstotkih glede na osnovno obdobje',
    'Vrsta nima trenda, ima pa vedno sezonsko sestavino'], 0,
    'Razmična vrsta meri tok v obdobju (npr. mesečna prodaja); vsota mesečnih vrednosti je letna vrednost.'),
  Q('ia6285549c7', 'Kaj so panelni podatki?', [
    'Podatki o več enotah, opazovanih v več zaporednih obdobjih',
    'Podatki o eni enoti, opazovani v enem samem obdobju',
    'Podatki o več enotah, opazovanih v enem samem obdobju',
    'Podatki, pri katerih je čas edina opazovana spremenljivka'], 0,
    'Presečni podatki: več enot, en trenutek. Časovna vrsta: ena enota skozi čas. Panel združuje oboje.'),
  Q('i369f55a551', 'Verižni indeks za leto 2024 je 108. Kaj to pomeni?', [
    'Vrednost pojava je bila leta 2024 za 8 % večja kot leta 2023',
    'Vrednost pojava je bila leta 2024 za 8 % večja kot v osnovnem letu',
    'Vrednost pojava se je od začetka vrste povečala za 108 %',
    'Vrednost pojava je bila leta 2024 za 8 enot večja kot leta 2023'], 0,
    'Verižni indeks primerja vsako obdobje s predhodnim: V = 100 · Y_t / Y_(t−1).'),
  Q('ie4c9d06c0f', 'Kako pravilno izračunamo povprečno letno stopnjo rasti pojava v daljšem obdobju?', [
    'Z geometrijsko sredino koeficientov dinamike',
    'Z aritmetično sredino verižnih indeksov',
    'Z razliko med zadnjo in prvo vrednostjo, deljeno s prvo',
    'Z mediano indeksov s stalno osnovo'], 0,
    'Rast se obrestuje, zato je pravilna geometrijska sredina: K̄ = (Y_zadnji / Y_prvi)^(1/(N − 1)).'),
  Q('ie9cbfd5f5a', 'Katere štiri sestavine ima časovna vrsta?', [
    'Trend, ciklično, sezonsko in iregularno',
    'Trend, linearno, kvadratno in eksponentno',
    'Povprečje, varianco, korelacijo in regresijo',
    'Trenutno, razmično, presečno in panelno'], 0,
    'Trend (dolgoročna smer), cikel (večletna nihanja), sezona (nihanja znotraj leta) in iregularni vplivi.'),
  Q('i294daf17ff', 'Prodaja sladoleda je vsako poletje izrazito višja kot pozimi. Katera sestavina časovne vrste je to?', [
    'Sezonska sestavina',
    'Dolgoročni trend',
    'Ciklična sestavina',
    'Iregularna sestavina'], 0,
    'Nihanja, ki se redno ponavljajo znotraj leta, so sezonska sestavina.'),
  Q('ie9d2822b12', 'Kaj pove parameter b v linearnem trendu T = a + b · t?', [
    'Povprečno absolutno spremembo pojava na časovno enoto',
    'Povprečno relativno spremembo pojava na časovno enoto v odstotkih',
    'Vrednost trenda v izhodiščnem obdobju',
    'Delež variabilnosti pojava, ki ga pojasni čas'], 0,
    'b je naklon premice: za toliko enot se pojav v povprečju spremeni v eni časovni enoti. Vrednost trenda pri t = 0 je a.'),
  Q('ia42c566131', 'Zakaj pri ocenjevanju linearnega trenda čas pogosto označimo tako, da je vsota vrednosti t enaka 0?', [
    'Ker se formuli poenostavita: a je povprečje vrste, b pa Σ t·y / Σ t²',
    'Ker metoda najmanjših kvadratov pri pozitivnih vrednostih t ne deluje',
    'Ker je s tem trend vedno naraščajoč, ne glede na podatke',
    'Ker se tako izloči sezonska sestavina časovne vrste'], 0,
    'Pri Σ t = 0 odpadejo mešani členi v normalnih enačbah, zato sta a in b izračunana neposredno.'),
  Q('i79cf82ff7b', 'Kdaj je eksponentni trend primernejši od linearnega?', [
    'Ko so približno enaki verižni indeksi (relativne spremembe)',
    'Ko so približno enake absolutne spremembe med zaporednimi obdobji',
    'Ko vrsta nima nobene dolgoročne smeri razvoja',
    'Ko ima vrsta izrazito sezonsko sestavino'], 0,
    'Stalna relativna rast pomeni eksponentno gibanje; stalna absolutna rast pomeni linearni trend.'),
  Q('ib8313af260', 'Kaj dosežemo s štiričlenskimi centriranimi drsečimi sredinami na četrtletnih podatkih?', [
    'Izločimo sezonsko in iregularno sestavino, ostaneta trend in cikel',
    'Izločimo trend in cikel, ostaneta sezonska in iregularna sestavina',
    'Izločimo samo trend, vse druge sestavine ostanejo',
    'Povečamo sezonska nihanja, da so bolje vidna'], 0,
    'Povprečje čez celo periodo (4 četrtletja) izravna sezonske vplive in večino slučajnih.'),
  Q('i9866c82acb', 'Zakaj drseče sredine s sodim številom členov centriramo?', [
    'Ker sicer ne pripadajo nobenemu konkretnemu obdobju, ampak sredini med dvema',
    'Ker sicer vsebujejo preveč sezonske sestavine časovne vrste',
    'Ker je sodo število členov dovoljeno le pri letnih podatkih',
    'Ker se s centriranjem izognemo izgubi vrednosti na koncih vrste'], 0,
    'Povprečje štirih četrtletij »pade« med 2. in 3. četrtletje; povprečje dveh zaporednih drsečih sredin ga postavi na konkretno četrtletje.'),
  Q('i8b2213a1c2', 'Sezonski indeks za december je 140. Kaj to pomeni?', [
    'Decembra je pojav običajno 40 % nad ravnjo trenda',
    'Decembra je pojav običajno 140 % nad ravnjo trenda',
    'Decembra je pojav za 40 enot večji kot novembra',
    'Decembra se pojav poveča za 40 % glede na lanski december'], 0,
    'Sezonski indeks 100 pomeni raven trenda; 140 pomeni 40 % nad njo.'),
  Q('i1c7d5e8778', 'Kolikšna mora biti vsota sezonskih indeksov pri mesečnih podatkih?', [
    '100', '400', '1200', '12'], 2,
    'Povprečje sezonskih indeksov mora biti 100, zato je vsota 12 · 100 = 1200 (pri četrtletnih 400).'),
  Q('if040f79a99', 'Kako izračunamo desezonirano vrednost?', [
    'Dejansko vrednost delimo s sezonskim indeksom in pomnožimo s 100',
    'Dejansko vrednost pomnožimo s sezonskim indeksom in delimo s 100',
    'Od dejanske vrednosti odštejemo vrednost trenda',
    'Dejansko vrednost delimo z verižnim indeksom predhodnega obdobja'], 0,
    'Z deljenjem s sezonskim indeksom iz vrednosti odstranimo tipičen sezonski vpliv.'),
  Q('if619ab9e5b', 'Kako sestavimo napoved za prihodnje četrtletje po multiplikativnem modelu?', [
    'Vrednost trenda pomnožimo s sezonskim indeksom in delimo s 100',
    'Vrednost trenda delimo s sezonskim indeksom in pomnožimo s 100',
    'Vrednosti trenda prištejemo povprečje vseh sezonskih indeksov',
    'Zadnjo dejansko vrednost pomnožimo s povprečnim verižnim indeksom'], 0,
    'Napoved = T · S / 100: trend določi raven, sezonski indeks pa tipično odstopanje za to četrtletje.'),
];

module.exports = { sredine, anova, hi, regresija, multipla, casovne };
