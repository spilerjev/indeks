/* Statistična analiza - dopolnitev (december 2026): časovne vrste (trend, sezonska komponenta), dolge naloge v slogu
   izpita, dodatne računske naloge (varianca, delež, predznaki, χ², korelacija, regresija) in branje izpisov R.
   Lastni scenariji; računske rešitve in izpisi R preračunani v preveri.py. id vprašanj dodeli integracija. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

const trendTeorija = [
  Q('i3bd9080362', 'Zakaj pri funkciji trenda ne preizkušamo domnev o parametrih β₀ in β₁?', [
    'Ker časovna vrsta zajame celotno obdobje in zaporedne vrednosti niso neodvisne',
    'Ker je pri časovnih vrstah stopnja značilnosti vedno enaka 0,01',
    'Ker metoda najmanjših kvadratov s časom kot spremenljivko ne deluje',
    'Ker sta oba parametra trenda po definiciji vedno statistično značilna'], 0,
    'Časovna vrsta je popolno opazovanje obdobja (ne slučajni vzorec), vrednosti pa so med seboj odvisne. Zato trend le opišemo, ne posplošujemo.'),
  Q('i52822b584c', 'Linearni trend letnega števila prenočitev v kampu je ocenjen s časom t = 1, 2, …, 10, pri čemer je t = 1 leto 2015. Kaj pove konstanta β₀?', [
    'Povprečno število prenočitev v vseh desetih opazovanih letih',
    'Vrednost trenda za leto 2014, eno leto pred prvim opazovanjem',
    'Vrednost trenda za leto 2015, torej za prvo opazovano leto',
    'Povprečno absolutno spremembo števila prenočitev na leto'], 1,
    'β₀ je vrednost trenda pri t = 0. Ker ima prvo leto t = 1, je to leto pred začetkom vrste (2014); vsebinsko ni nujno smiselna.'),
  Q('ic81094ce02', 'Eksponentni trend letnega števila izdanih papirnatih računov v podjetju ima regresijski koeficient β₁ = 0,94 (t v letih). Kaj to pomeni?', [
    'Vrednost trenda se vsako leto zmanjša za 0,94 računa',
    'Vrednost trenda se vsako leto poveča za 94 %',
    'Vrednost trenda se vsako leto zmanjša za 6 %',
    'Čas pojasni 94 % variabilnosti števila računov'], 2,
    'Pri eksponentnem trendu je β₁ relativna sprememba: (100 · 0,94 − 100) = −6 %, torej se trend vsako leto zmanjša za 6 %.'),
  Q('idb24102952', 'Kaj velja za regresijski koeficient β₁ eksponentne funkcije trenda T = β₀ · β₁^t?', [
    'Lahko je negativen, kadar opazovani pojav skozi čas upada',
    'Vedno je večji od 1, sicer funkcija ni eksponentna',
    'Enak je verižnemu indeksu zadnjega opazovanega leta',
    'Vedno je pozitiven; vrednost pod 1 pomeni padajoč trend'], 3,
    'β₁ dobimo z antilogaritmiranjem (10 na log β₁), zato je vedno pozitiven. β₁ > 1 pomeni rast, β₁ < 1 upadanje, β₁ = 1 konstanten trend.'),
  Q('iea89e49eed', 'Zakaj koeficienta determinacije eksponentnega trenda ne računamo iz odklonov logaritmov (log y − log T)?', [
    'Ker tako dobljen ρ² ni primerljiv z ρ² linearnega trenda',
    'Ker logaritmi negativnih odklonov sploh ne obstajajo',
    'Ker je tako dobljen ρ² vedno natanko enak 1',
    'Ker logaritmiranje spremeni število opazovanj v vrsti'], 0,
    'Primerjava funkcij trenda je smiselna le, če je odvisna spremenljivka v isti obliki. Zato ρ² eksponentnega trenda izračunamo iz netransformiranih odklonov y − T.'),
  Q('i7082c5eafb', 'Kaj velja za povprečno kvadratno napako MSE pri primerjavi dveh funkcij trenda za isto časovno vrsto?', [
    'Je relativna mera med 0 in 1; boljša je funkcija z višjo MSE',
    'Je absolutna mera; boljša je funkcija z nižjo MSE',
    'Izračunamo jo kot vsoto kvadratov odklonov, deljeno z N − 2',
    'Z njo smemo primerjati tudi trend logaritmov s trendom vrednosti'], 1,
    'MSE = Σ(y − T)² / N je v kvadratih merskih enot pojava (absolutna mera). Nižja MSE pomeni boljše prileganje, pojav pa mora biti v obeh funkcijah v isti obliki.'),
  Q('i99d2669989', 'Linearni trend mesečnega prometa trgovine z gradbenim materialom ima koeficient determinacije ρ² = 0,93. Katera razlaga je pravilna?', [
    'Promet se po trendu vsak mesec poveča za 93 % glede na prejšnji mesec',
    'Funkcija trenda pravilno napove 93 % vseh opazovanih mesečnih vrednosti',
    'Trendne vrednosti zajamejo 93 % celotne variabilnosti prometa',
    'Povprečni kvadrat odklona dejanskega prometa od trenda znaša 0,93'], 2,
    'ρ² = 1 − k_e / k_y pove, kolikšen del celotne variabilnosti pojava zajame variabilnost vrednosti, izračunanih s funkcijo trenda.'),
  Q('iddaaaf1446', 'Pri eksponentnem trendu seštejemo netransformirane odklone e_t = y_t − T_t. Kaj velja za to vsoto?', [
    'Vedno je enaka 0, tako kot pri linearnem trendu',
    'Enaka je MSE, pomnoženi s številom obdobij',
    'Vedno je negativna, ker trend sistematično precenjuje',
    'Praviloma ni enaka 0, ker smo ocenjevali logaritme'], 3,
    'Metoda najmanjših kvadratov je bila uporabljena na log y, zato je 0 vsota odklonov logaritmov, ne vsota odklonov y − T.'),
  Q('i8d6d952e90', 'Kakšno ničelno domnevo preverja Chowov preizkus pri časovni vrsti?', [
    'Trend ima v obeh podobdobjih enake parametre (preloma ni)',
    'Trend je v obeh podobdobjih linearen in ne eksponenten',
    'Odkloni od trenda so v obeh podobdobjih enaki nič',
    'Vrsta v nobenem podobdobju nima sezonske komponente'], 0,
    'H₀: ni strukturnega preloma, ena funkcija trenda velja za celo obdobje. Če H₀ zavrnemo, ocenimo ločena trenda pred prelomom in po njem.'),
  Q('i57084e2b91', 'Država je sredi opazovanega obdobja izrazito znižala davek na električna kolesa; prodaja je takrat skočila na višjo raven in odtlej raste počasneje kot prej. Kaj je pri modeliranju trenda smiselno?', [
    'Oceniti en linearni trend za celo obdobje, ker ima največ podatkov',
    'Preveriti strukturni prelom in oceniti ločena trenda za obe podobdobji',
    'Namesto funkcije trenda uporabiti le verižne indekse vseh let',
    'Leto spremembe izločiti kot osamelec in nadaljevati brez sprememb'], 1,
    'Sprememba ravni in naklona kaže na strukturni prelom. Ena funkcija za celo obdobje bi slabo opisala obe podobdobji; prelom preverimo s Chowovim preizkusom.'),
  Q('i1ca8b18574', 'Na kateri predpostavki temelji napoved pojava s funkcijo trenda?', [
    'Odkloni od trenda bodo v prihodnje enaki nič in neodvisni',
    'Pojav se v prihodnje ne bo spreminjal za več kot MSE',
    'Dejavniki, ki so vplivali na pojav, bodo enako delovali tudi v prihodnje',
    'Pojav bo v prihodnje rasel po zadnjem verižnem indeksu'], 2,
    'Napoved je podaljšanje trenda: t povečamo na napovedno obdobje ob predpostavki, da se pogoji, ki so oblikovali pojav, ne bodo spremenili.'),
  Q('ib558724c4a', 'Linearni trend letne prodaje faks naprav pada tako hitro, da napoved za čez šest let pride negativna. Kaj sklenemo?', [
    'Napoved je pravilna, ker izhaja iz metode najmanjših kvadratov',
    'Negativno napoved zaokrožimo na nič in obdržimo linearni trend',
    'Trend ocenimo brez zadnjih let, ki preveč znižajo naklon',
    'Linearna oblika ni primerna; eksponentna da smiselno pozitivno napoved'], 3,
    'Obliko trenda izberemo tudi po smiselnosti napovedi. Eksponentni trend se nikoli ne spusti pod nič, zato je za pojemajoč pojav primernejši.'),
  Q('i9ed81ef9ca', 'Zakaj se regresijski koeficient β₁ eksponentnega trenda praviloma razlikuje od preprostega povprečnega koeficienta dinamike?', [
    'Preprosti upošteva le prvo in zadnjo vrednost, β₁ pa vse vrednosti vrste',
    'Preprosti je aritmetična, β₁ pa geometrijska sredina verižnih indeksov',
    'β₁ izloči sezonsko komponento, preprosti koeficient pa je ne',
    'Preprosti koeficient velja le za linearne trende, β₁ pa za vse'], 0,
    'K̄ = (y_N / y₁)^(1/(N − 1)) je odvisen samo od skrajnih vrednosti. β₁ je ocenjen po metodi najmanjših kvadratov iz vseh N vrednosti.'),
  Q('iae4458bb57', 'Epidemija je za nekaj mesecev skoraj ustavila obisk muzejev, nato se je obisk vrnil na običajno pot. Kateri del časovne vrste je to?', [
    'Ciklična komponenta',
    'Enkratni iregularni vpliv',
    'Sprememba dolgoročnega trenda',
    'Slučajni iregularni vpliv'], 1,
    'Enkratni vplivi so redki, nepričakovani in močni ter za kratek čas odmaknejo vrsto od običajnega gibanja. Slučajni vplivi so šibki in stalno prisotni.'),
  Q('ie266ea6fd2', 'V čem se ciklična komponenta časovne vrste razlikuje od periodične?', [
    'Cikli se ponovijo vsako leto, periodični nihaji pa vsakih nekaj let',
    'Cikel izločimo z drsečimi sredinami, periodične komponente pa ne',
    'Cikli so daljši in nepravilni, periodični nihaji so enako dolgi',
    'Ciklična komponenta je vedno večja od trenda, periodična manjša'], 2,
    'Cikli (npr. gospodarski) trajajo več let in niso enako dolgi ali intenzivni. Periodični nihaji imajo stalno dolžino (perioda) in podobno obliko.'),
  Q('ie63ab11b7e', 'Kateri sestavini klasičnega modela sta zagotovo prisotni v vsaki časovni vrsti?', [
    'Trend in periodična komponenta',
    'Cikel in enkratni vplivi',
    'Periodična komponenta in cikel',
    'Trend in slučajni iregularni vplivi'], 3,
    'Vsak pojav ima neko osnovno smer (tudi konstantno) in slučajna nihanja. Cikla, periodičnosti ali enkratnih vplivov ni nujno.'),
  Q('ib310bb4af6', 'Za neko časovno vrsto imamo samo verižne indekse zaporednih let. Kako dobimo indeks zadnjega leta glede na prvo leto?', [
    'Zmnožimo koeficiente dinamike vmesnih let in rezultat pomnožimo s 100',
    'Seštejemo verižne indekse in vsoto delimo s številom let',
    'Seštejemo stopnje rasti vseh let in vsoti prištejemo 100',
    'Zadnji verižni indeks delimo s prvim in pomnožimo s 100'], 0,
    'Y_N / Y₁ = (Y₂ / Y₁) · (Y₃ / Y₂) · … · (Y_N / Y_(N−1)), zato je indeks s stalno osnovo zmnožek koeficientov dinamike, pomnožen s 100.'),
];

const sezonaTeorija = [
  Q('i9e028c303e', 'Klicni center beleži število klicev v vsaki uri tri zaporedne tedne; dnevni vzorec obremenitve se ponavlja dan za dnem. Kaj sta perioda in časovna enota znotraj periode?', [
    'Perioda je teden, časovna enota znotraj periode je dan',
    'Perioda je dan, časovna enota znotraj periode je ura',
    'Perioda je ura, časovna enota znotraj periode je klic',
    'Perioda so trije tedni, časovna enota je en teden'], 1,
    'En nihaj traja en dan, znotraj njega opazujemo 24 ur (M = 24). Izračunali bi urne periodične indekse.'),
  Q('i7c08af9eb2', 'Pri metodi kvocientov na vrsto drsečih sredin izračunamo K = y / ȳ (dejanska vrednost deljeno s centrirano drsečo sredino). Kateri sestavini ostaneta v kvocientih?', [
    'Trend in ciklična komponenta',
    'Trend in periodična komponenta',
    'Periodična komponenta in iregularni vplivi',
    'Samo iregularni (slučajni in enkratni) vplivi'], 2,
    'Drseča sredina čez celo periodo vsebuje T · C. Iz y = T · C · P · I zato ostane K = P · I.'),
  Q('i5a0e1bc2a0', 'S katerim korakom metode kvocientov na vrsto drsečih sredin izločimo iregularne vplive?', [
    'Z izračunom centriranih drsečih sredin čez celo periodo',
    'Z deljenjem dejanske vrednosti s centrirano drsečo sredino',
    'S popravnim faktorjem, da je vsota indeksov 100 · M',
    'S povprečjem kvocientov za isto časovno enoto znotraj periode'], 3,
    'Kvociente istega meseca (četrtletja) iz več let povprečimo; slučajni odmiki se pri tem izravnajo, ostane periodična komponenta.'),
  Q('i741bbd5332', 'Zakaj pri modificirani aritmetični sredini kvocientov izpustimo največji in najmanjši kvocient?', [
    'Da poleg slučajnih izločimo tudi enkratne vplive',
    'Da je vsota periodičnih indeksov natanko 100 · M',
    'Da se izognemo izgubi členov na koncih vrste',
    'Da kvocienti postanejo neodvisni od trenda'], 0,
    'Skrajna kvocienta sta pogosto posledica enkratnih dogodkov (stavka, neurje). Brez njiju je povprečje odpornejše.'),
  Q('i3fad5a402b', 'Vsota povprečnih kvocientov štirih četrtletij je 4,06 namesto 4. Kaj naredimo s periodičnimi indeksi?', [
    'Od vsakega indeksa odštejemo 1,5 indeksne točke',
    'Vse indekse pomnožimo s popravnim faktorjem 4 / 4,06',
    'Indeks z največjim kvocientom zmanjšamo za 6 točk',
    'Nič, saj je odstopanje od 4 manjše od 5 %'], 1,
    'Popravni faktor c = M / ΣK̄ = 4 / 4,06 zmanjša vse indekse v enakem razmerju, da je njihova vsota 400 (povprečje 100).'),
  Q('idbfe3f9a65', 'Mesečni periodični indeksi porabe vode v poslovni stavbi so vsi med 98 in 102. Kaj sklenemo?', [
    'Sezonska komponenta je zelo izrazita',
    'Trend porabe vode je negativen',
    'Izrazite sezonske komponente ni',
    'Indekse je treba še popraviti'], 2,
    'Če so vsi indeksi približno 100, je pojav v vseh mesecih približno na ravni letnega povprečja, periodičnosti torej ni.'),
  Q('id3f971275f', 'Četrtletni sezonski indeks prodaje smučarske opreme za 2. četrtletje je 38. Kaj to pomeni?', [
    'V 2. četrtletju se proda 38 % celotne letne prodaje',
    'Prodaja je v 2. četrtletju za 38 % nižja kot v 1. četrtletju',
    'Prodaja je v 2. četrtletju v povprečju 38 % pod četrtletnim povprečjem leta',
    'Prodaja je v 2. četrtletju v povprečju 62 % pod četrtletnim povprečjem leta'], 3,
    'Indeks primerja četrtletje s povprečnim četrtletjem istega leta: 38 − 100 = −62, torej 62 % manj, kot če bi bila prodaja enakomerno razporejena.'),
  Q('iec75881bcc', 'Kako izračunamo centrirano 12-člensko drsečo sredino za julij pri mesečnih podatkih?', [
    'Iz 13 mesecev (januar do januar), skrajna dva z utežjo ½',
    'Iz 12 mesecev (februar do januar), vsi z enako utežjo',
    'Iz 13 mesecev z enako utežjo, vsoto delimo s 13',
    'Iz 7 mesecev okoli julija, vsi z enako utežjo'], 0,
    'Pri sodem M = 12 vzamemo 6 mesecev pred in 6 po juliju (13 členov), skrajna dva z utežjo ½, vsoto delimo z 12. Tako sredina pripada točno juliju.'),
  Q('i0ec76eadb1', 'Pri dnevnih podatkih s tedensko periodo računamo 7-členske drseče sredine. Zakaj jih ni treba centrirati?', [
    'Ker so dnevni podatki vedno trenutna časovna vrsta',
    'Ker je število členov liho in sredina pripada srednjemu dnevu',
    'Ker tedenska perioda nima iregularnih vplivov',
    'Ker se pri dnevnih podatkih na koncih ne izgubi noben člen'], 1,
    'Pri lihem številu členov (M = 2i + 1) ima sredina naravno središče (četrti dan od sedmih). Centriramo le pri sodem številu členov.'),
  Q('ic22331d21c', 'Kdaj periodični komponenti rečemo tudi sezonska komponenta?', [
    'Kadar so podatki zbrani vsak dan',
    'Kadar je perioda krajša od enega meseca',
    'Kadar je perioda dolga natanko eno leto',
    'Kadar je vsaj en indeks večji od 100'], 2,
    'Sezonska komponenta je poseben primer periodične: nihaj se ponovi vsako leto (mesečni ali četrtletni podatki).'),
  Q('ia0ab1da6e6', 'Kaj po multiplikativnem modelu ostane v desezonirani vrsti y / P · 100?', [
    'Samo trend',
    'Periodična komponenta in iregularni vplivi',
    'Trend in periodična komponenta',
    'Trend, cikel in iregularni vplivi'], 3,
    'Iz y = T · C · P · I z deljenjem s P odstranimo le periodično komponento; T · C · I ostanejo.'),
  Q('ifcfbdc5314', 'Zakaj pri multiplikativnem modelu dejansko vrednost delimo z drsečo sredino, namesto da bi jo odšteli?', [
    'Ker so sestavine zmnožene, zato periodičnost izrazimo relativno',
    'Ker bi odštevanje dalo negativne drseče sredine in kvociente',
    'Ker deljenje izloči trend, odštevanje pa bi izločilo le cikel',
    'Ker je tako dobljeni kvocient vedno večji od 1 in lažje berljiv'], 0,
    'V modelu y = T · C · P · I z deljenjem s T · C dobimo P · I, relativni odmik (npr. 1,25 = 25 % nad ravnjo).'),
];

const trendRac = [
  Q('ic85374b86c', 'Spletna knjigarna Listnica ima za število prodanih e-knjig verižne indekse: 2021 = 104, 2022 = 110, 2023 = 95, 2024 = 108 (vsak glede na predhodno leto). Kolikšen je indeks za leto 2024 s stalno osnovo 2020 = 100?', [
    '117,4', '117,0', '104,3', '108,0'], 0,
    'I₂₀₂₄/₂₀₂₀ = 100 · 1,04 · 1,10 · 0,95 · 1,08 = 117,4. Seštevanje stopnj rasti (100 + 4 + 10 − 5 + 8 = 117) ne upošteva, da se rast obrestuje.'),
  Q('i66f4005828', 'Verižni indeksi števila obiskovalcev zabaviščnega parka Vrtiljak so bili v petih zaporednih letih 112, 96, 105, 115 in 108. Kolikšna je povprečna letna stopnja rasti obiska v teh petih letih?', [
    '7,2 %', '7,0 %', '8,0 %', '5,8 %'], 1,
    'K̄ = (1,12 · 0,96 · 1,05 · 1,15 · 1,08)^(1/5) = 1,4022^(1/5) = 1,0700, torej 7,0 % na leto. Aritmetična sredina verižnih indeksov (107,2) rast preceni.'),
  Q('i83ac7315e8', 'Indeksa prevoženih kilometrov flote dostavnih vozil s stalno osnovo 2019 = 100 sta za leto 2022 enak 125 in za leto 2023 enak 140. Kolikšen je verižni indeks za leto 2023?', [
    '115,0', '140,0', '112,0', '89,3'], 2,
    'V₂₀₂₃ = 100 · I₂₀₂₃ / I₂₀₂₂ = 100 · 140 / 125 = 112,0. Razlika 140 − 125 = 15 so indeksne točke, ne odstotki.'),
  Q('i53164cb15d', 'Število članov fitnes verige Ritmo (v tisoč) je bilo v letih 2019 do 2024 po vrsti 12,4, 13,1, 14,3, 14,9, 16,0 in 16,8; čas je označen s t = 1 (2019), 2, …, 6 (2024). Kolikšen je regresijski koeficient β₁ linearnega trenda v tisoč članih na leto?', [
    '0,880', '0,172', '11,453', '0,894'], 3,
    't̄ = 3,5, ȳ = 14,583; k_yt = Σ(y − ȳ)(t − t̄) = 15,65, k_t = 17,5; β₁ = 15,65 / 17,5 = 0,894: trend se vsako leto poveča za 894 članov. 0,880 je le povprečje prvih diferenc.'),
  Q('i7bb71b7313', 'Število članov fitnes verige Ritmo (v tisoč) je bilo v letih 2019 do 2024 po vrsti 12,4, 13,1, 14,3, 14,9, 16,0 in 16,8 (t = 1 za 2019, …, t = 6 za 2024). Kolikšna je napoved števila članov za leto 2027 z linearnim trendom?', [
    '19,5 tisoč', '18,6 tisoč', '17,7 tisoč', '20,4 tisoč'], 0,
    'β₁ = 15,65 / 17,5 = 0,8943; β₀ = 14,583 − 0,8943 · 3,5 = 11,453. Leto 2027 ima t = 9: T = 11,453 + 0,8943 · 9 = 19,5 tisoč članov (ob nespremenjenih razmerah).'),
  Q('i6b973641d1', 'Linearni trend letne prodaje sadnih sokov polnilnice Bistra je T = 202,2 + 11,4t (v tisoč litrih, t = 1 za leto 2020). Dejanska prodaja v letih 2020 do 2024 je bila 214, 231, 226, 249 in 262 tisoč litrov. Kolikšna je povprečna kvadratna napaka MSE?', [
    '51,20', '30,72', '153,60', '5,54'], 1,
    'Trendne vrednosti: 213,6, 225,0, 236,4, 247,8, 259,2; odkloni: 0,4, 6,0, −10,4, 1,2, 2,8; Σe² = 153,6; MSE = 153,6 / 5 = 30,72 (tisoč litrov)².'),
  Q('i5992a3a9a3', 'Pri linearnem trendu mesečnega števila izposoj v mestni knjižnici je vsota kvadratov odklonov od trenda k_e = 420, vsota kvadratov odklonov vrednosti od povprečja pa k_y = 5 600. Kolikšen je koeficient determinacije ρ²?', [
    '0,075', '0,962', '0,925', '0,931'], 2,
    'ρ² = 1 − k_e / k_y = 1 − 420 / 5 600 = 0,925: variabilnost trendnih vrednosti predstavlja 92,5 % celotne variabilnosti izposoj. 0,962 je koren (ρ).'),
  Q('ibde95a122a', 'Za 12 let podatkov o številu prijav na tekaški maraton smo ocenili linearni in eksponentni trend. Vsota kvadratov netransformiranih odklonov k_e je pri linearnem trendu 2 400, pri eksponentnem 900. Katera funkcija se bolje prilega in kolikšna je njena MSE?', [
    'Linearna, MSE = 200,0', 'Eksponentna, MSE = 81,8', 'Linearna, MSE = 218,2', 'Eksponentna, MSE = 75,0'], 3,
    'MSE = k_e / N: linearna 2 400 / 12 = 200, eksponentna 900 / 12 = 75. Nižja MSE pomeni boljše prileganje, zato eksponentna. Deljenje z N − 1 (81,8) ni pravilno.'),
  Q('i1a489bc768', 'Eksponentni trend števila naročnikov pretočne glasbene storitve Tonik (v tisoč) je ocenjen iz desetiških logaritmov za 6 let (t = 1, …, 6; t̄ = 3,5). Vmesni rezultati: povprečje log y = 1,4200, Σ(log y − povprečje log y)(t − t̄) = 0,6120 in Σ(t − t̄)² = 17,5. Za koliko odstotkov se vrednost trenda spremeni vsako leto?', [
    'za +8,4 %', 'za +3,5 %', 'za +108,4 %', 'za +6,1 %'], 0,
    'log β₁ = 0,6120 / 17,5 = 0,03497; β₁ = 10^0,03497 = 1,0839. Vrednost eksponentnega trenda se vsako leto poveča za (100 · 1,0839 − 100) = 8,4 %.'),
  Q('i07cb458cb2', 'Za eksponentni trend števila naročnikov storitve Tonik (v tisoč) imamo iz desetiških logaritmov za 6 let (t = 1, …, 6; t̄ = 3,5): povprečje log y = 1,4200, Σ(log y − povprečje log y)(t − t̄) = 0,6120, Σ(t − t̄)² = 17,5. Kolikšna je napoved trenda za t = 8?', [
    '50,1 tisoč', '37,8 tisoč', '34,9 tisoč', '41,0 tisoč'], 1,
    'log β₁ = 0,03497 → β₁ = 1,0839; log β₀ = 1,4200 − 0,03497 · 3,5 = 1,2976 → β₀ = 19,84. T₈ = 19,84 · 1,0839⁸ = 37,8 tisoč naročnikov.'),
  Q('if073e7edf9', 'Eksponentni trend letnega prometa franšize pekarn Klasek je T = 48,0 · 1,072^t (v milijonih €, t = 1 za leto 2019). Kolikšna je vrednost trenda za leto 2026?', [
    '78,1', '89,7', '83,7', '75,6'], 2,
    'Leto 2026 ima t = 8: T = 48,0 · 1,072⁸ = 48,0 · 1,744 = 83,7 milijona €. Linearni račun 48 · (1 + 8 · 0,072) = 75,6 pozabi na obrestovanje rasti.'),
  Q('if417eb8b0e', 'Pojav je imel v prvem od sedmih zaporednih let vrednost 40, v zadnjem (sedmem) letu pa 61. Kolikšen je preprosti povprečni koeficient dinamike?', [
    '1,088', '1,062', '1,075', '1,073'], 3,
    'Sprememb je N − 1 = 6: K̄ = (61 / 40)^(1/6) = 1,525^(1/6) = 1,073, povprečna rast 7,3 % na leto.'),
  Q('ib9d77839de', 'Chowov preizkus za letno vrsto s 15 leti (prvo podobdobje 8 let, drugo 7 let), linearni trend s k = 2 parametroma: vsota kvadratov odklonov za trend celotnega obdobja je 860, vsota kvadratov odklonov obeh ločenih trendov skupaj pa 380. Kolikšna je statistika F in kaj sklenemo pri α = 0,05 (F_krit(2; 11) = 3,98)?', [
    'F = 6,95; strukturni prelom je statistično značilen',
    'F = 8,21; strukturni prelom je statistično značilen',
    'F = 1,26; strukturnega preloma ne moremo potrditi',
    'F = 6,95; strukturnega preloma ne moremo potrditi'], 0,
    'F = ((860 − 380) / 2) / (380 / (8 + 7 − 4)) = 240 / 34,55 = 6,95 > 3,98, zato H₀ (ni preloma) zavrnemo in ocenimo ločena trenda.'),
  Q('iac39d2d802', 'Linearni trend letnega števila izdanih gradbenih dovoljenj v neki občini je T = 52,4 + 3,15t (t = 1 za leto 2018). Leta 2023 je bilo izdanih 73 dovoljenj. Kolikšen je odklon dejanske vrednosti od trenda za leto 2023?', [
    '71,3', '1,7', '4,9', '−1,5'], 1,
    'Leto 2023 ima t = 6: T = 52,4 + 3,15 · 6 = 71,3; e = y − T = 73 − 71,3 = 1,7 dovoljenja (dejanska vrednost je nad trendom).'),
  Q('i600f22465f', 'Indeks prihodkov podjetja Kovinar s stalno osnovo 2017 = 100 je za leto 2024 enak 163. Kolikšna je povprečna letna stopnja rasti prihodkov med letoma 2017 in 2024?', [
    '9,0 %', '6,3 %', '7,2 %', '16,3 %'], 2,
    'Med 2017 in 2024 je 7 sprememb: K̄ = 1,63^(1/7) = 1,0723, torej 7,2 % na leto. 63 / 7 = 9,0 % ne upošteva obrestovanja.'),
];

const sezonaRac = [
  Q('i3f53d9808e', 'Četrtletno število nočitev v hotelu Jezero (v sto) je bilo po vrsti: 1. četrtletje 410, 2. četrtletje 520, 3. četrtletje 760, 4. četrtletje 380 in naslednje 1. četrtletje 450. Kolikšna je centrirana štiričlenska drseča sredina za 3. četrtletje?', [
    '517,5', '527,5', '504,0', '522,5'], 3,
    'ȳ = (410 / 2 + 520 + 760 + 380 + 450 / 2) / 4 = 2 090 / 4 = 522,5. To je povprečje necentriranih sredin 517,5 in 527,5.'),
  Q('i0616e18883', 'Četrtletne nočitve v hotelu Jezero (v sto) so bile po vrsti 410, 520, 760, 380 in 450 (od 1. četrtletja enega leta do 1. četrtletja naslednjega). Kolikšen je kvocient na centrirano štiričlensko drsečo sredino za 3. četrtletje, izražen v odstotkih?', [
    '145,5', '146,9', '144,1', '150,8'], 0,
    'Centrirana sredina: (205 + 520 + 760 + 380 + 225) / 4 = 522,5; K = 760 / 522,5 · 100 = 145,5. Nočitev je bilo 45,5 % nad ravnjo trenda in cikla.'),
  Q('ie07b0f9165', 'Mesečni najemi koles izposojevalnice Pedalko od januarja 2025 do januarja 2026 (13 mesecev) so bili: 310, 295, 402, 560, 748, 930, 1 105, 1 060, 820, 540, 365, 330, 342. Kolikšna je centrirana 12-členska drseča sredina za julij 2025?', [
    '622,1', '623,4', '624,8', '600,5'], 1,
    'ȳ_julij = (310 / 2 + 295 + … + 330 + 342 / 2) / 12 = 7 481 / 12 = 623,4. Prvi in zadnji januar imata polovično težo.'),
  Q('ie8471b326a', 'Izposojevalnica Pedalko je od januarja 2025 do januarja 2026 imela mesečno 310, 295, 402, 560, 748, 930, 1 105, 1 060, 820, 540, 365, 330 in 342 najemov koles. Kolikšen je kvocient K = y / ȳ za julij 2025 glede na centrirano 12-člensko drsečo sredino?', [
    '1,776', '1,840', '1,772', '1,769'], 2,
    'Centrirana sredina za julij je 7 481 / 12 = 623,42; K = 1 105 / 623,42 = 1,772. Julija je bilo najemov 77 % nad ravnjo trenda in cikla.'),
  Q('ia355eb8a8d', 'Kino je marca prodal 1 284 vstopnic, centrirana 12-členska drseča sredina za ta marec pa je 1 070 vstopnic. Kolikšen je kvocient na drsečo sredino v odstotkih?', [
    '83,3', '20,0', '112,0', '120,0'], 3,
    'K = 1 284 / 1 070 · 100 = 120,0: marca je bila prodaja 20 % nad ravnjo, ki jo določata trend in cikel.'),
  Q('ib61e06d63b', 'Povprečni kvocienti na drseče sredine za prodajo vrtnega pohištva so po četrtletjih 0,84, 1,06, 1,31 in 0,83. Kolikšen je popravljeni sezonski indeks za 3. četrtletje?', [
    '129,7', '131,0', '132,3', '127,0'], 0,
    'ΣK̄ = 4,04; popravni faktor c = 4 / 4,04 = 0,9901; P₃ = 131 · 0,9901 = 129,7. Popravljeni indeksi imajo vsoto 400.'),
  Q('ie6a8963ee0', 'Vsota dvanajstih povprečnih mesečnih kvocientov na drseče sredine je 11,88, povprečni kvocient za julij pa 1,452. Kolikšen je popravljeni sezonski indeks za julij?', [
    '145,2', '146,7', '143,7', '157,2'], 1,
    'c = 12 / 11,88 = 1,0101; P_julij = 145,2 · 1,0101 = 146,7. Indeksi se povečajo, ker je bila vsota kvocientov pod 12.'),
  Q('i62a890246f', 'Kvocienti na drseče sredine za marec v šestih letih so 0,91, 0,88, 0,95, 0,79, 0,90 in 0,93. Kolikšen je marčni periodični indeks pred popravkom, če uporabimo modificirano aritmetično sredino?', [
    '89,3', '91,4', '90,5', '87,0'], 2,
    'Izpustimo največji (0,95) in najmanjši (0,79) kvocient: (0,91 + 0,88 + 0,90 + 0,93) / 4 = 0,905; P = 90,5. Navadna sredina vseh šestih bi dala 89,3.'),
  Q('i00f867fba3', 'Dejanska prodaja vrtnarije je bila v 1. četrtletju 2 610 enot (sezonski indeks 87), v 2. četrtletju pa 3 336 enot (sezonski indeks 116). Za koliko odstotkov se je spremenila desezonirana prodaja iz 1. v 2. četrtletje?', [
    '+27,8 %', '+4,3 %', '+33,3 %', '−4,1 %'], 3,
    'Desezonirano: 2 610 / 0,87 = 3 000 in 3 336 / 1,16 = 2 875,9; sprememba 2 875,9 / 3 000 − 1 = −4,1 %. Dejanska rast 27,8 % je le posledica sezone.'),
  Q('i8c4d4c26ff', 'Linearni trend četrtletne prodaje kosilnic je T = 2 400 + 35t (v kosih, t = 1 za 1. četrtletje 2022). Sezonski indeks 4. četrtletja je 78,5. Kolikšna je napoved prodaje za 4. četrtletje 2026?', [
    '2 433,5', '2 406,0', '3 949,0', '3 100,0'], 0,
    '4. četrtletje 2026 je 20. četrtletje: T = 2 400 + 35 · 20 = 3 100; napoved = 3 100 · 78,5 / 100 = 2 433,5 kosa.'),
  Q('i79afaa9f06', 'Eksponentni trend mesečnega števila nočitev v počitniškem naselju je T = 820 · 1,006^t (t = 1 za januar 2023). Sezonski indeks avgusta je 137,2. Kolikšna je napoved števila nočitev za avgust 2026?', [
    '1 455,1', '1 463,8', '777,6', '1 066,9'], 1,
    'Avgust 2026 je 44. mesec (36 mesecev do konca 2025 + 8): T = 820 · 1,006⁴⁴ = 1 066,9; napoved = 1 066,9 · 1,372 = 1 463,8 nočitve.'),
  Q('i4108c10478', 'Napoved letne prodaje klimatskih naprav trgovca je 48 000 kosov, sezonski indeksi četrtletij pa so 80, 95, 135 in 90. Koliko naprav lahko trgovec pričakuje v 3. četrtletju?', [
    '5 400', '12 000', '16 200', '64 800'], 2,
    'Povprečno četrtletje: 48 000 / 4 = 12 000 kosov; 3. četrtletje: 12 000 · 135 / 100 = 16 200 kosov.'),
  Q('i65236f9c6a', 'Imamo mesečne podatke za 5 polnih let (60 mesecev). Koliko centriranih 12-členskih drsečih sredin lahko izračunamo?', [
    '60', '54', '47', '48'], 3,
    'Za prvih 6 in zadnjih 6 mesecev sredine ne moremo izračunati: 60 − 12 = 48.'),
];

const PAK = 'Število paketov, dostavljenih v paketnike podjetja Paketko (v tisoč), je bilo v letih 2017 do 2024 po vrsti 52, 61, 73, 85, 104, 121, 146 in 170 (t = 1 za 2017, …, t = 8 za 2024). Izpis R za lm(y ~ t): (Intercept) 25,750, t 16,833, vsota kvadratov odklonov k_e = 332,83. Izpis R za lm(log10(y) ~ t): (Intercept) 1,6392, t 0,0743, vsota kvadratov netransformiranih odklonov y − T je 9,19.';
const CEB = 'Čebelarska zveza Satje ima N = 2 450 čebelarjev članov. Iz seznama je brez ponavljanja slučajno izbrala n = 196 čebelarjev: povprečni letni pridelek medu je ȳ = 182,4 kg, vzorčni standardni odklon s = 64,0 kg. Uporabimo α = 0,05 (z = 1,96) in popravek za končno populacijo √(1 − n/N).';
const KOL = 'Mesto Rečica ima N = 85 000 odraslih prebivalcev. V slučajnem vzorcu brez ponavljanja n = 1 200 prebivalcev jih 372 vsaj enkrat na mesec uporabi mestni sistem izposoje koles. Standardna napaka deleža je se(p) = √(p(1 − p)/n) · √(1 − n/N).';
const PAK_Z = 'Zapis: časovna enota leto, pojav y = število paketov (tisoč), t = 1 za 2017. ';
const CEB_Z = 'Zapis: enota čebelar, spremenljivka Y = letni pridelek medu (kg), parameter μ (vsota Y_tot = N · μ); pri n = 196 je Ȳ približno ~ N(μ, SE(ȳ)). ';
const KOL_Z = 'Zapis: enota odrasel prebivalec, spremenljivka uporaba izposoje (da/ne), parameter Π (število N_a = N · Π); pri velikem n je p približno ~ N(Π, SE(p)). ';

const dolgeNaloge = [
  Q('i4b4f02d536', PAK + ' Kako zapišemo razlago koeficienta pri t v linearni funkciji trenda?', [
    'Vrednost trenda se vsako leto poveča za 16,833 %',
    'Vrednost trenda se vsako leto poveča za 16,833 tisoč paketov',
    'Čas pojasni 16,833 % variabilnosti števila paketov',
    'Vrednost trenda za leto 2016 je 16,833 tisoč paketov'], 1,
    PAK_Z + 'T = 25,750 + 16,833t; β₁ je absolutna sprememba. Sklep: med 2017 in 2024 se je vrednost linearnega trenda vsako leto povečala za 16 833 paketov (25,750 je vrednost trenda za 2016).'),
  Q('i49b69eaa2d', PAK + ' Katera funkcija trenda se podatkom bolje prilega glede na povprečno kvadratno napako MSE?', [
    'Linearna: MSE = 41,60 proti 1,15 pri eksponentni',
    'Eksponentna: MSE = 1,53 proti 55,47 pri linearni',
    'Eksponentna: MSE = 1,15 proti 41,60 pri linearni',
    'Linearna: MSE = 332,83 proti 9,19 pri eksponentni'], 2,
    PAK_Z + 'MSE = k_e / N: linearna 332,83 / 8 = 41,60, eksponentna 9,19 / 8 = 1,15 (tisoč paketov)²; obe iz netransformiranih odklonov, zato primerljivi. Sklep: eksponentna funkcija se prilega bolje (deljenje z N − 2 ni pravilno).'),
  Q('i7b8bc7ad78', PAK + ' Za koliko odstotkov se po eksponentni funkciji trenda vrednost trenda poveča vsako leto?', [
    'za 7,4 %', 'za 18,4 %', 'za 43,6 %', 'za 18,7 %'], 3,
    PAK_Z + 'log β₁ = 0,0743 → β₁ = 10^0,0743 = 1,1866; T = 43,57 · 1,1866^t. Sklep: eksponentni trend paketov je med 2017 in 2024 rasel s faktorjem 1,1866 na leto (+18,7 %). Preprosti povprečni koeficient (170 / 52)^(1/7) = 1,184 upošteva le prvo in zadnje leto.'),
  Q('ifcfd3e186a', PAK + ' Kolikšna je napoved števila paketov za leto 2026 s funkcijo trenda, ki se bolje prilega?', [
    '241,1 tisoč', '194,1 tisoč', '203,2 tisoč', '286,1 tisoč'], 0,
    PAK_Z + 'Bolje se prilega eksponentna: β₀ = 10^1,6392 = 43,57, β₁ = 1,1866; leto 2026 ima t = 10: T = 43,57 · 1,1866¹⁰ = 241,1. Sklep: ob predpostavki, da bodo dejavniki delovali enako kot doslej, pričakujemo leta 2026 približno 241 tisoč paketov.'),
  Q('i5a992e5b8d', CEB + ' Kolikšna je ocena standardne napake vzorčnega povprečja se(ȳ)?', [
    '4,57', '4,38', '0,33', '8,59'], 1,
    CEB_Z + 'se(ȳ) = s/√n · √(1 − f) = 64 / 14 · √(1 − 196 / 2 450) = 4,571 · 0,9592 = 4,38 kg. Brez popravka (4,57) bi natančnost podcenili.'),
  Q('i4d4b441474', CEB + ' Kolikšna je 95-odstotna intervalna ocena povprečnega letnega pridelka medu na čebelarja?', [
    '173,4 do 191,4 kg', '178,0 do 186,8 kg', '173,8 do 191,0 kg', '175,2 do 189,6 kg'], 2,
    CEB_Z + 'μ = ȳ ± z · se(ȳ) = 182,4 ± 1,96 · 4,385 = 182,4 ± 8,59. Sklep: pri α = 0,05 ocenjujemo, da čebelar član v povprečju pridela od 173,8 do 191,0 kg medu na leto.'),
  Q('i0c44046439', CEB + ' Kolikšna je 95-odstotna intervalna ocena skupnega letnega pridelka medu vseh čebelarjev članov?', [
    '424,9 do 468,8 tone', '34,1 do 37,4 tone', '436,1 do 457,6 tone', '425,8 do 467,9 tone'], 3,
    CEB_Z + 'Meje za μ (173,81 in 190,99 kg) pomnožimo z N = 2 450: od 425 824 do 467 936 kg. Sklep: pri α = 0,05 vsi člani skupaj pridelajo približno od 425,8 do 467,9 tone medu na leto. Množenje z n = 196 je napačno.'),
  Q('iab0420c45e', CEB + ' Koliko čebelarjev bi morali izbrati (brez ponavljanja), da bi bil odklon zaupanja za povprečje največ D = 6 kg, če vzamemo σ ≈ 64,0 kg?', [
    '371', '438', '274', '21'], 0,
    CEB_Z + 'nₛ = (z · σ / D)² = (1,96 · 64 / 6)² = 437,1; brez ponavljanja n = nₛ / (1 + nₛ / N) = 437,1 / 1,1784 = 370,9. Sklep: izbrati moramo vsaj 371 čebelarjev (zaokrožimo navzgor).'),
  Q('if323f729af', KOL + ' Kolikšna je ocena standardne napake deleža se(p)?', [
    '0,0134', '0,0133', '0,0002', '0,4625'], 1,
    KOL_Z + 'p = 372 / 1 200 = 0,31; se(p) = √(0,31 · 0,69 / 1 200) · √(1 − 1 200 / 85 000) = 0,01335 · 0,9929 = 0,0133.'),
  Q('icdc27d14b7', KOL + ' Kolikšna je 95-odstotna intervalna ocena deleža uporabnikov izposoje (z = 1,96)?', [
    '0,297 do 0,323', '0,288 do 0,332', '0,284 do 0,336', '0,276 do 0,344'], 2,
    KOL_Z + 'Π = p ± z · se(p) = 0,31 ± 1,96 · 0,01326 = 0,31 ± 0,026. Sklep: pri α = 0,05 ocenjujemo, da izposojo uporablja od 28,4 % do 33,6 % odraslih prebivalcev.'),
  Q('i3b7f773a14', KOL + ' Kolikšna je 95-odstotna intervalna ocena števila odraslih prebivalcev, ki uporabljajo izposojo (z = 1,96)?', [
    '25 200 do 27 500', '341 do 403', '23 500 do 29 200', '24 100 do 28 600'], 3,
    KOL_Z + 'Meje za Π (0,2840 in 0,3360) pomnožimo z N = 85 000. Sklep: pri α = 0,05 izposojo uporablja približno od 24 100 do 28 600 odraslih prebivalcev. Množenje z n bi dalo število v vzorcu, ne v mestu.'),
  Q('i276b248cfa', KOL + ' Koliko prebivalcev bi morali anketirati brez ponavljanja, da bi bil odklon zaupanja za delež največ 2 odstotni točki (z = 1,96, Π ≈ 0,31)?', [
    '2 006', '2 055', '1 423', '1 200'], 0,
    KOL_Z + 'nₛ = z² · Π(1 − Π) / D² = 1,96² · 0,31 · 0,69 / 0,02² = 2 054,3; n = nₛ / (1 + nₛ / N) = 2 054,3 / 1,0242 = 2 005,8. Sklep: pri α = 0,05 potrebujemo vsaj 2 006 anketiranih.'),
  Q('i6c680d1cfe', KOL + ' Mestna uprava trdi, da izposojo uporablja vsaj 35 % odraslih. Ali lahko to trditev zavrnemo pri α = 0,05 (H₀: Π ≥ 0,35, H₁: Π < 0,35, z_krit = −1,645, standardna napaka iz Π₀ brez popravka)?', [
    'z = −3,00; H₀ zavrnemo, delež je manjši od 35 %',
    'z = −2,91; H₀ ne moremo zavrniti, trditev drži',
    'z = −2,91; H₀ zavrnemo, delež je manjši od 35 %',
    'z = −1,10; H₀ ne moremo zavrniti, trditev drži'], 2,
    KOL_Z + 'SE(p) = √(0,35 · 0,65 / 1 200) = 0,01377; z = (0,31 − 0,35) / 0,01377 = −2,91 < −1,645, p = 0,0018. Sklep: pri α = 0,05 H₀ zavrnemo; delež uporabnikov je statistično značilno manjši od 35 %, trditev uprave ne drži.'),
];

const varDelezHi2 = [
  Q('ia229c811d0', 'Polnilnica olja deklarira standardni odklon prostornine stekleničk σ₀ = 1,5 ml. Vzorec 8 stekleničk (ml): 49,8, 52,1, 50,6, 47,9, 51,4, 53,0, 48,7 in 50,9. Dvostranski preizkus o varianci pri α = 0,05 (kritični vrednosti χ² pri m = n − 1 = 7 stopinjah prostosti sta 1,69 in 16,01). Kolikšna je statistika χ² in kakšen je sklep?', [
    'χ² = 7,94; H₀ ne moremo zavrniti', 'χ² = 13,51; H₀ ne moremo zavrniti', 'χ² = 10,29; H₀ ne moremo zavrniti', 'χ² = 9,00; H₀ ne moremo zavrniti'], 3,
    'ȳ = 50,55; s² = 20,26 / 7 = 2,894; χ² = (n − 1) s² / σ₀² = 7 · 2,894 / 2,25 = 9,00. Ker je 1,69 < 9,00 < 16,01, H₀: σ² = 2,25 ne moremo zavrniti.'),
  Q('i4601f8bd51', 'Avtomat za doziranje zdravila mora imeti standardni odklon odmerka σ₀ = 0,25 mg; dvostransko preverjamo, ali se razpršenost razlikuje (α = 0,05; kritični vrednosti χ² pri m = 9 sta 2,70 in 19,02). Deset odmerkov (mg): 12,1, 11,9, 12,0, 12,2, 11,8, 12,0, 12,1, 11,9, 12,0 in 12,0. Kaj velja?', [
    'χ² = 1,92; H₀ zavrnemo, razpršenost je manjša od dovoljene',
    'χ² = 1,92; H₀ ne moremo zavrniti, razpršenost je ustrezna',
    'χ² = 0,48; H₀ zavrnemo, razpršenost je manjša od dovoljene',
    'χ² = 2,13; H₀ zavrnemo, razpršenost je manjša od dovoljene'], 0,
    's² = 0,12 / 9 = 0,01333; χ² = 9 · 0,01333 / 0,0625 = 1,92 < 2,70 (spodnja meja), zato H₀ zavrnemo: varianca odmerkov je manjša od 0,0625 mg².'),
  Q('i4bcf3bbfc7', 'Varianca dnevnega števila reklamacij je v trgovini Kotiček s₁² = 2,1 (n₁ = 11 dni), v trgovini Vogal s₂² = 7,6 (n₂ = 21 dni). Dvostranski F-preizkus pri α = 0,05; tabela daje zgornji meji F(0,025; 10; 20) = 2,77 in F(0,025; 20; 10) = 3,42. Kolikšna je spodnja kritična vrednost za F = s₁²/s₂²?', [
    '0,361', '0,292', '2,770', '0,276'], 1,
    'Spodnja meja = 1 / F(0,025; m₂; m₁) = 1 / F(0,025; 20; 10) = 1 / 3,42 = 0,292. Stopinje prostosti obrnemo; 1 / 2,77 = 0,361 je napaka.'),
  Q('ic3ffb0b589', 'Trgovina Kotiček ima varianco dnevnega števila reklamacij s₁² = 2,1 (n₁ = 11 dni), trgovina Vogal s₂² = 7,6 (n₂ = 21 dni). Dvostranski preizkus enakosti varianc pri α = 0,05; kritični meji za F = s₁²/s₂² sta 0,292 in 2,77. Kolikšna je statistika F in kakšen je sklep?', [
    'F = 0,526; H₀ ne moremo zavrniti',
    'F = 0,276; H₀ ne moremo zavrniti',
    'F = 0,276; H₀ zavrnemo, varianci se razlikujeta',
    'F = 5,500; H₀ zavrnemo, varianci se razlikujeta'], 2,
    'F = 2,1 / 7,6 = 0,276 (m₁ = 10, m₂ = 20) < 0,292, torej v levem kritičnem območju: H₀ zavrnemo. 0,526 je razmerje standardnih odklonov.'),
  Q('i4e9e971660', 'Proizvajalec trdi, da ima napako največ 10 % izdelkov (Π₀ = 0,10). V vzorcu 40 izdelkov jih ima napako 6 (p = 0,15). Ali je za preizkus o deležu primeren z-preizkus?', [
    'Da: np = 6 > 5, zato je z-preizkus primeren',
    'Da: n = 40 > 30, vzorec je dovolj velik',
    'Ne: n(1 − Π₀) = 36, kar je preveč za z',
    'Ne: nΠ₀ = 4 < 5, uporabimo binomski preizkus'], 3,
    'Pogoj preverimo z Π₀ iz H₀: nΠ₀ = 40 · 0,10 = 4 < 5 (n(1 − Π₀) = 36 je v redu). Pogoj ni izpolnjen, zato binomski preizkus. Vzorčni p v pogoj ne sodi.'),
  Q('ib8c53c72e0', 'Lani je na sejmu 42 % obiskovalcev kupilo vsaj en izdelek. Letos jih je v slučajnem vzorcu 250 obiskovalcev kupilo 95. Ali se je delež spremenil (dvostranski preizkus)? Kolikšni sta statistika z in p-vrednost?', [
    'z = −1,28; p = 0,200', 'z = −1,30; p = 0,193', 'z = −1,28; p = 0,100', 'z = −0,08; p = 0,936'], 0,
    'p = 95 / 250 = 0,38; SE = √(0,42 · 0,58 / 250) = 0,0312 (iz Π₀); z = (0,38 − 0,42) / 0,0312 = −1,28; dvostranski p = 2 · 0,100 = 0,200. Pri α = 0,05 H₀ ne moremo zavrniti.'),
  Q('i7436f574c6', 'Desetim tekačem izmerimo čas na 5 km pred šestimi tedni vadbe in po njih. Pri 8 tekačih se je čas skrajšal, pri 2 podaljšal, izenačenj ni. Preizkus s predznaki (H₁: vadba skrajša čas, delež skrajšanj > 0,5), zaradi majhnega vzorca z binomsko porazdelitvijo. Kolikšna je p-vrednost?', [
    '0,0439', '0,0547', '0,1094', '0,0289'], 1,
    'Pri H₀ je X (število skrajšanj) ~ B(10; 0,5): P(X ≥ 8) = (45 + 10 + 1) / 1 024 = 0,0547 > 0,05, zato H₀ ne moremo zavrniti. 0,0439 je le P(X = 8).'),
  Q('i3f63e0815b', 'Dvanajst kupcev je primerjalo nov in star okus jogurta: 9 jih je raje izbralo novega, 2 starega, 1 ni imel mnenja. Preizkus s predznaki (H₁: novi okus je priljubljenejši) z binomsko porazdelitvijo. Kolikšna sta število upoštevanih kupcev n in p-vrednost?', [
    'n = 12; p = 0,0730', 'n = 11; p = 0,0654', 'n = 11; p = 0,0327', 'n = 12; p = 0,0193'], 2,
    'Izenačenje izpustimo: n = 11. P(X ≥ 9) = (55 + 11 + 1) / 2 048 = 0,0327 < 0,05, zato H₀ zavrnemo: novi okus ima prednost. Dvostranski p bi bil 0,0654.'),
  Q('ia458b750ce', 'Spletna trgovina je 200 kupcev razvrstila po načinu plačila (kartica, spletna denarnica, po povzetju) in starosti. Do 35 let: 42, 31, 27; nad 35 let: 18, 39, 43. Kolikšna sta statistika χ² in število stopinj prostosti m?', [
    'χ² = 7,09; m = 2', 'χ² = 14,17; m = 5', 'χ² = 14,17; m = 6', 'χ² = 14,17; m = 2'], 3,
    'Vsote: vrstici 100 in 100, stolpci 60, 70, 70; pričakovane f′ = 30, 35, 35 v obeh vrsticah. χ² = Σ(f − f′)²/f′ = 14,17, m = (2 − 1)(3 − 1) = 2 > kritična 5,99: način plačila je povezan s starostjo.'),
  Q('i98399109f2', 'Kontingenčna tabela 2 × 3 ima n = 55 enot: prva vrstica 7, 4, 2; druga vrstica 23, 11, 8. Kolikšen delež polj ima pričakovano frekvenco vsaj 5 in ali je Cochranovo pravilo izpolnjeno?', [
    '66,7 %; pravilo ni izpolnjeno', '66,7 %; pravilo je izpolnjeno', '83,3 %; pravilo je izpolnjeno', '50,0 %; pravilo ni izpolnjeno'], 0,
    'Vsote: vrstici 13 in 42, stolpci 30, 15, 10. Prva vrstica: f′ = 7,09, 3,55, 2,36 (dve polji pod 5); druga: 22,91, 11,45, 7,64. Vsaj 5 ima 4 od 6 polj = 66,7 % < 80 %, zato kategorije združimo ali povečamo vzorec.'),
  Q('i10b4f8be60', 'Podjetje ima šest enakih proizvodnih linij; v letu je bilo 180 okvar, po linijah 31, 24, 40, 28, 22 in 35. Ali so okvare enakomerno razporejene po linijah (α = 0,05, χ²_krit = 11,07 pri m = 5)?', [
    'χ² = 7,67; H₀ zavrnemo, okvare niso enakomerne',
    'χ² = 7,67; H₀ ne moremo zavrniti',
    'χ² = 46,00; H₀ zavrnemo, okvare niso enakomerne',
    'χ² = 1,28; H₀ ne moremo zavrniti'], 1,
    'f′ = 180 / 6 = 30; χ² = (1 + 36 + 100 + 4 + 64 + 25) / 30 = 230 / 30 = 7,67 < 11,07. Ne moremo trditi, da so okvare neenakomerno razporejene.'),
  Q('i792a4be00a', 'Med 20 strankami, ki jih je zavarovalnica osebno poklicala, jih je 14 podaljšalo pogodbo (6 ne); med 25 strankami brez klica jih je podaljšalo 9 (16 ne). Preizkus χ² z Yatesovim popravkom pri α = 0,05 (χ²_krit = 3,84). Kaj velja?', [
    'χ² = 5,14; H₀ zavrnemo',
    'χ² = 3,87; H₀ ne moremo zavrniti',
    'χ² = 3,87; H₀ zavrnemo',
    'χ² = 2,81; H₀ ne moremo zavrniti'], 2,
    'f′: 10,22, 9,78, 12,78, 12,22; χ² = Σ(|f − f′| − 0,5)²/f′ = 3,87 > 3,84 (p = 0,049), zato H₀ zavrnemo: klic in podaljšanje sta povezana. Brez popravka bi bil χ² = 5,14.'),
];

const korRegresija = [
  Q('if843d5ab00', 'V vzorcu 18 mest je korelacijski koeficient med povprečno najemnino in deležem zelenih površin r = −0,46. Preverjamo H₁: ρ < 0 pri α = 0,05 (t_krit = −1,746 pri m = 16). Kaj velja?', [
    't = −2,07; H₀ ne moremo zavrniti', 't = −8,29; H₀ zavrnemo', 't = −0,52; H₀ ne moremo zavrniti', 't = −2,07; H₀ zavrnemo'], 3,
    't = r √(n − 2) / √(1 − r²) = −0,46 · 4 / √0,7884 = −2,07 < −1,746, zato H₀ zavrnemo: povezanost je negativna in statistično značilna.'),
  Q('i1568d7a5f5', 'Za 8 prodajalcev imamo x = leta izkušenj in y = mesečno prodajo (tisoč €): Σx = 60, Σy = 236, Σxy = 1 924, Σx² = 548, Σy² = 7 218. Kolikšen je regresijski koeficient b₁?', [
    '1,571', '3,511', '0,602', '17,714'], 0,
    'k_XY = Σxy − Σx Σy / n = 1 924 − 60 · 236 / 8 = 154; k_X = 548 − 60² / 8 = 98; b₁ = 154 / 98 = 1,571 tisoč € več prodaje na leto izkušenj.'),
  Q('i7ccaeffcc4', 'Pri 8 prodajalcih je x = leta izkušenj in y = mesečna prodaja (tisoč €), znane pa so vsote Σx = 60, Σy = 236, Σxy = 1 924, Σx² = 548 in Σy² = 7 218. Kolikšen je determinacijski koeficient r²?', [
    '0,972', '0,945', '0,602', '0,055'], 1,
    'k_XY = 154, k_X = 98, k_Y = 7 218 − 236² / 8 = 256; r² = k_XY² / (k_X · k_Y) = 23 716 / 25 088 = 0,945. Izkušnje pojasnijo 94,5 % variabilnosti prodaje; 0,972 je r.'),
  Q('idb1acce12c', 'Za 8 prodajalcev (x = leta izkušenj, y = mesečna prodaja v tisoč €) so vsote Σx = 60, Σy = 236, Σxy = 1 924, Σx² = 548 in Σy² = 7 218. Kolikšna je standardna napaka ocene s_e?', [
    '1,41', '1,32', '1,53', '2,33'], 2,
    'b₁ = 154 / 98 = 1,5714; k_e = k_Y − b₁ · k_XY = 256 − 1,5714 · 154 = 14,0; s_e = √(14 / (8 − 2)) = 1,53 tisoč €. 2,33 je s_e², ne s_e.'),
  Q('icdfd2b32d1', 'V enostavni regresiji na 20 enotah ima regresijski koeficient t-statistiko t = −3,2. Kolikšen je determinacijski koeficient r²?', [
    '0,902', '0,160', '0,602', '0,363'], 3,
    'Pri enostavni regresiji je F = t² = 10,24 in r² = t² / (t² + n − 2) = 10,24 / 28,24 = 0,363.'),
  Q('id62acd4bf0', 'Izpis summary(lm) za model prodaje s 3 pojasnjevalnimi spremenljivkami, ocenjen na 26 enotah: pri izdatkih za oglase je Estimate = 0,842 in Std. Error = 0,311. Preverjamo H₁: β_oglasi > 0 pri α = 0,01 (t_krit = 2,508 pri m = 22). Kaj velja?', [
    't = 2,71; H₀ zavrnemo, oglasi značilno povečajo prodajo',
    't = 2,71; H₀ ne moremo zavrniti pri α = 0,01',
    't = 0,37; H₀ ne moremo zavrniti pri α = 0,01',
    't = 0,26; H₀ ne moremo zavrniti pri α = 0,01'], 0,
    't = 0,842 / 0,311 = 2,71, m = 26 − 3 − 1 = 22; enostransko 2,71 > 2,508 (p = 0,0064), zato H₀ zavrnemo. Z dvostransko mejo 2,819 bi napačno ne zavrnili.'),
  Q('i98e1364920', 'Regresijski model s 4 pojasnjevalnimi spremenljivkami je ocenjen na 32 enotah; pojasnjena vsota kvadratov je 4 860, nepojasnjena pa 1 740. Kolikšna sta R² in popravljeni R²?', [
    'R² = 0,736; popravljeni R² = 0,708', 'R² = 0,736; popravljeni R² = 0,697', 'R² = 0,642; popravljeni R² = 0,589', 'R² = 0,264; popravljeni R² = 0,155'], 1,
    'R² = 4 860 / 6 600 = 0,736; popravljeni R² = 1 − (1 740 / 27) / (6 600 / 31) = 1 − 64,44 / 212,90 = 0,697 (m = n − k − 1 = 27).'),
  Q('iaa524fa1cf', 'Regresijski model s 4 pojasnjevalnimi spremenljivkami na 32 enotah ima pojasnjeno vsoto kvadratov 4 860 in nepojasnjeno 1 740. Kolikšna je statistika F za model kot celoto?', [
    '2,79', '22,34', '18,85', '75,41'], 2,
    's_R² = 4 860 / 4 = 1 215; s_e² = 1 740 / 27 = 64,44; F = 1 215 / 64,44 = 18,85 (m₁ = 4, m₂ = 27) > F_krit 2,73, model kot celota je značilen.'),
  Q('i785d9de5bc', 'Dva modela za isto odvisno spremenljivko sta ocenjena na 24 enotah: model Alfa z 2 pojasnjevalnima spremenljivkama ima R² = 0,640, model Beta s 4 pojasnjevalnimi R² = 0,668. Kateri model je boljši po popravljenem R²?', [
    'Beta: 0,668 proti 0,640',
    'Alfa: 0,624 proti 0,618',
    'Beta: 0,694 proti 0,671',
    'Alfa: 0,606 proti 0,598'], 3,
    'Alfa: 1 − 0,36 · 23 / 21 = 0,606; Beta: 1 − 0,332 · 23 / 19 = 0,598. Višji R² modela Beta ne odtehta dveh dodatnih spremenljivk.'),
  Q('ie28c79c65f', 'Model najemnine počitniških hiš (€ na noč): ŷ = 38,0 + 1,84 · površina (m²) + 14,5 · bazen (1 = ima bazen, 0 = nima) − 2,6 · oddaljenost od morja (km). Hiša Galeb ima bazen in 60 m², hiša Školjka nima bazena in ima 75 m²; obe sta 4 km od morja. Kako se razlikujeta ocenjeni najemnini?', [
    'Galeb je dražji za 14,5 €',
    'Galeb je cenejši za 13,1 €',
    'Galeb je dražji za 41,1 €',
    'Galeb je cenejši za 27,6 €'], 1,
    'Razlika Galeb − Školjka = 14,5 · 1 + 1,84 · (60 − 75) − 2,6 · 0 = 14,5 − 27,6 = −13,1 €: bazen poveča najemnino za 14,5 €, 15 m² manj površine pa jo zniža za 27,6 €.'),
];

const W = 'R: t.test(cas ~ kurir) za čas dostave (min) dveh kurirskih služb, Hitrik (n = 9, povprečje 36,11) in Strela (n = 12, povprečje 32,42). Izpis Welchevega preizkusa: t = 2,0116, df = 12,482, p-value = 0,06636, alternativna domneva: razlika povprečij ni enaka 0; 95-odstotni interval zaupanja za razliko povprečij od −0,290 do 7,679.';
const CH = 'R: chisq.test(tabela) za 200 strank spletne trgovine; osebno priporočilo (DA 60, NE 140) in ponovni nakup (DA 90, NE 110); opazovane frekvence: priporočilo DA in nakup DA 38, priporočilo DA in nakup NE 22, priporočilo NE in nakup DA 52, priporočilo NE in nakup NE 88. Izpis Pearsonovega preizkusa χ² z Yatesovim popravkom: X-squared = 10,606, df = 1, p-value = 0,001127.';
const LM = 'R: summary(lm(prihodek ~ oglasi + cena + center)) za 20 lokalov pražarne Zrno; prihodek = tedenski prihodek (sto €), oglasi = izdatki za oglase (sto €), cena = cena kave (€ za kg), center = 1 za lokal v središču mesta, sicer 0. Coefficients (Estimate; Std. Error; t value; Pr(>|t|)): (Intercept) 179,275; 53,040; 3,380; 0,00382 · oglasi 6,503; 1,560; 4,168; 0,000725 · cena −4,776; 2,534; −1,885; 0,0778 · center 10,738; 3,753; 2,861; 0,0113. Residual standard error: 7,659 on 16 degrees of freedom; Multiple R-squared: 0,8970, Adjusted R-squared: 0,8777; F-statistic: 46,46 on 3 and 16 DF, p-value: 4,02e-08.';
const AOV = 'R: summary(aov(trajanje ~ model)) za trajanje baterije (ure) treh modelov telefonov (povprečja 14,5, 19,5 in 16,5 ure). Izpis: model Df 2, Sum Sq 76,0, Mean Sq 38,0, F value 10,86, Pr(>F) 0,00121; Residuals Df 15, Sum Sq 52,5, Mean Sq 3,5.';

const rIzpisi = [
  Q('ic3f0e3a75b', W + ' Logistik želi dokazati, da Hitrik dostavlja počasneje (H₁: μ_Hitrik > μ_Strela). Kaj sklene pri α = 0,05?', [
    'p = 0,0664 > 0,05; H₀ ne moremo zavrniti',
    'p = 0,9668 > 0,05; H₀ ne moremo zavrniti',
    'p = 0,0332 < 0,05; H₀ zavrnemo, Hitrik je počasnejši',
    'p = 0,1327 > 0,05; H₀ ne moremo zavrniti'], 2,
    'R izpiše dvostransko p. Ocena razlike (36,11 − 32,42 > 0) je v smeri H₁, zato p = 0,06636 / 2 = 0,0332 < 0,05: H₀ zavrnemo, Hitrik je v povprečju statistično značilno počasnejši.'),
  Q('ic8c8e6e822', W + ' Kaj pove izpisani 95-odstotni interval zaupanja?', [
    'Razlika povprečij je zagotovo med −0,290 in 7,679 minute',
    '95 % dostav Hitrika traja od 0,290 do 7,679 minute dlje',
    'Ker vsebuje 0, dvostranski preizkus pri α = 0,05 razlike ne potrdi',
    'Ker vsebuje 0, sta kurirja dokazano enako hitra'], 2,
    'Interval za μ_Hitrik − μ_Strela vsebuje 0, kar ustreza p = 0,066 > 0,05 pri dvostranskem preizkusu. Nezavrnitev H₀ ne pomeni dokaza enakosti.'),
  Q('iec04af808a', CH + ' Kaj sklenemo pri α = 0,05?', [
    'Priporočilo in ponovni nakup sta povezani spremenljivki',
    'Spremenljivki nista povezani, ker je X² večji od 1',
    'Dokazali smo, da priporočilo povzroči ponovni nakup',
    'Preizkus ni veljaven, ker ima le eno stopinjo prostosti'], 0,
    'p = 0,0011 < 0,05, zato H₀ (spremenljivki nista povezani) zavrnemo. χ² pove le, da povezanost obstaja, ne pa vzročnosti.'),
  Q('i4a41ae1dfb', CH + ' Kaj bi pokazal isti preizkus brez Yatesovega popravka (correct = FALSE)?', [
    'X² = 9,64 je manjši, p-vrednost večja',
    'X² = 10,61 je enak, spremeni se le df',
    'X² = 11,64 je večji, p-vrednost manjša',
    'X² = 21,21 je dvakrat večji, p je enak'], 2,
    'Pričakovane frekvence 27, 33, 63, 77 (npr. 60 · 90 / 200 = 27); brez odbitka 0,5 je χ² = Σ(f − f′)²/f′ = 11,64 > 10,61. Popravek χ² zmanjša in p poveča, sklep (zavrnemo H₀) pa ostane.'),
  Q('ie7b0554508', LM + ' Lastnik želi dokazati, da višja cena ob nespremenjenih ostalih spremenljivkah zniža prihodek (H₁: β_cena < 0). Kaj sklene pri α = 0,05?', [
    'p = 0,0778 > 0,05; H₀ ne moremo zavrniti, cena ni značilna',
    'p = 0,0389 < 0,05; H₀ zavrnemo, vpliv cene je negativen',
    'p = 0,9611 > 0,05; H₀ ne moremo zavrniti, cena ni značilna',
    'p = 0,1556 > 0,05; H₀ ne moremo zavrniti, cena ni značilna'], 1,
    'Ocena −4,776 je v smeri H₁, zato dvostranski p razpolovimo: 0,0778 / 2 = 0,0389 < 0,05. H₀ zavrnemo: višja cena ceteris paribus značilno zniža tedenski prihodek.'),
  Q('i534dbdb869', LM + ' Kako razložimo koeficient pri spremenljivki center?', [
    'Lokal v središču ima ob enakih oglasih in ceni v povprečju za 10,738 % višji tedenski prihodek',
    'Vsak dodatni lokal v središču mesta poveča skupni tedenski prihodek vseh lokalov za 10,738 €',
    'Lokali v središču imajo ne glede na oglase in ceno tedenski prihodek natanko 10,738 sto €',
    'Ob enakih oglasih in ceni ima lokal v središču v povprečju 1 073,8 € več prihodka na teden'], 3,
    'Umetna spremenljivka: center = 1 v primerjavi z bazno kategorijo (0). Prihodek je v sto €, torej 10,738 · 100 = 1 073,8 € več, ceteris paribus (p = 0,011).'),
  Q('ie084a214d3', LM + ' Kaj pove podatek Adjusted R-squared = 0,8777?', [
    'Upošteva število spremenljivk; z njim primerjamo modele z isto odvisno spremenljivko',
    'Model pojasni natanko 87,77 % variabilnosti tedenskega prihodka lokalov',
    'Vse tri pojasnjevalne spremenljivke so statistično značilne pri α = 0,05',
    'Je kvadrat koeficienta parcialne korelacije med prihodkom in oglasi'], 0,
    'Popravljeni R² = 1 − (1 − 0,897) · 19 / 16 = 0,878 kaznuje dodatne spremenljivke in ni delež. Delež pojasnjene variabilnosti je R² = 89,7 %.'),
  Q('i937aa987a6', AOV + ' Kaj sklenemo pri α = 0,05?', [
    'Vsi trije modeli imajo različno povprečno trajanje baterije',
    'Povprečna trajanja baterije so dokazano enaka',
    'Razlikujeta se samo modela s 14,5 in 19,5 ure',
    'Vsaj dva modela se razlikujeta v povprečnem trajanju baterije'], 3,
    'p = 0,0012 < 0,05, zato H₀: μ₁ = μ₂ = μ₃ zavrnemo. Katera modela se razlikujeta, pokaže šele post-hoc analiza.'),
  Q('i7f4e90b9b7', AOV + ' Katera vrednost v izpisu je ocena variance znotraj skupin in kako je izračunan F?', [
    'Sum Sq ostankov 52,5; F = 76,0 / 52,5',
    'Mean Sq ostankov 3,5; F = 38,0 / 3,5',
    'Sum Sq modela 76,0; F = 76,0 / 3,5',
    'Mean Sq ostankov 3,5; F = 52,5 / 3,5'], 1,
    's_e² = 52,5 / 15 = 3,5 (Mean Sq ostankov), s_k² = 76 / 2 = 38; F = 38,0 / 3,5 = 10,86.'),
  Q('id6e5d69f59', AOV + ' Koliko telefonov je v analizi in kolikšna je kritična vrednost F pri α = 0,05?', [
    'n = 17; F_krit(2; 14) = 3,74',
    'n = 15; F_krit(2; 15) = 3,68',
    'n = 18; F_krit(2; 15) = 3,68',
    'n = 18; F_krit(3; 18) = 3,16'], 2,
    'n − k = 15 in k − 1 = 2, torej n = 15 + 3 = 18 telefonov; F(0,05; 2; 15) = 3,68 < 10,86.'),
];

module.exports = {
  decks: [
    { id: 'stana-casovne-trend-teorija', name: 'Časovne vrste: trend, kakovost in strukturni prelom', part: 'izpit', tema: 'casovne-trend', calc: false, questions: trendTeorija },
    { id: 'stana-casovne-sezona-teorija', name: 'Časovne vrste: periodična komponenta po korakih', part: 'izpit', tema: 'casovne-sezona', calc: false, questions: sezonaTeorija },
    { id: 'stana-casovne-trend-rac', name: 'Računske: indeksi, linearni in eksponentni trend', part: 'izpit', tema: 'casovne-trend', calc: true, questions: trendRac },
    { id: 'stana-casovne-sezona-rac', name: 'Računske: drseče sredine, sezonski indeksi in napoved', part: 'izpit', tema: 'casovne-sezona', calc: true, questions: sezonaRac },
    { id: 'stana-izpit-dolge-naloge', name: 'Dolge naloge v slogu izpita: trend, povprečje, delež', part: 'izpit', tema: 'izpitne-naloge', calc: true, questions: dolgeNaloge },
    { id: 'stana-rac-varianca-delez-hi2', name: 'Računske: varianca, delež, predznaki in χ² (dodatne)', part: 'izpit', tema: 'preizkusi-hi2', calc: true, questions: varDelezHi2 },
    { id: 'stana-rac-korelacija-regresija', name: 'Računske: korelacija, enostavna in multipla regresija (dodatne)', part: 'izpit', tema: 'regresija', calc: true, questions: korRegresija },
    { id: 'stana-r-izpisi', name: 'Branje izpisov R: t.test, chisq.test, lm, aov', part: 'izpit', tema: 'izpisi-r', calc: false, questions: rIzpisi },
  ],
  cards: [
    { id: 'stana-c-casovne-dopolnilo', name: 'Časovne vrste: trend in periodični indeksi', part: 'izpit', cards: [
      ['Zakaj pri trendu ni preizkusov domnev', 'Časovna vrsta je popolno opazovanje obdobja (ne vzorec), zaporedne vrednosti pa niso neodvisne.'],
      ['β₀ pri oznaki t = 1, …, N', 'Vrednost trenda pri t = 0, torej eno časovno enoto pred prvim opazovanjem.'],
      ['Eksponentni trend iz logaritmov', 'log β₁ = k_(log y, t) / k_t; log β₀ = povprečje log y − log β₁ · t̄; β = 10^(log β).'],
      ['Razlaga β₁ eksponentnega trenda', 'Trend se na časovno enoto spremeni za (100 · β₁ − 100) %; β₁ > 1 rast, β₁ < 1 upadanje.'],
      ['MSE funkcije trenda', 'MSE = Σ(y − T)² / N = k_e / N; absolutna mera, nižja je boljša.'],
      ['ρ² funkcije trenda', 'ρ² = 1 − k_e / k_y; delež celotne variabilnosti pojava, ki ga predstavlja variabilnost trendnih vrednosti.'],
      ['ρ² in MSE eksponentnega trenda', 'Računamo ju iz netransformiranih odklonov y − T, sicer nista primerljiva z linearnim trendom.'],
      ['Chowov preizkus', 'H₀: ni strukturnega preloma. F = ((k_e,celota − k_e,ločeno) / k) / (k_e,ločeno / (n₁ + n₂ − 2k)), m₁ = k, m₂ = n₁ + n₂ − 2k.'],
      ['Preprosti povprečni koeficient dinamike proti β₁', 'K̄ = (y_N / y₁)^(1/(N − 1)) upošteva le prvo in zadnjo vrednost; β₁ eksponentnega trenda upošteva vse.'],
      ['Iz verižnih indeksov v indeks s stalno osnovo', 'Zmnožimo koeficiente dinamike (V / 100) od osnovnega do opazovanega leta in pomnožimo s 100.'],
      ['Slučajni in enkratni iregularni vplivi', 'Slučajni: šibki, ves čas prisotni. Enkratni: redki, močni, kratkotrajni (potres, stavka, epidemija).'],
      ['Perioda in časovna enota znotraj periode', 'Perioda = trajanje enega nihaja (npr. leto); časovne enote znotraj nje so opazovanja (npr. 12 mesecev, M = 12).'],
      ['Metoda kvocientov na vrsto drsečih sredin', '1) centrirane drseče sredine ȳ; 2) kvocienti K = y / ȳ; 3) (modificirane) sredine kvocientov po enotah periode; 4) P = 100 · K̄; 5) popravek na vsoto 100 · M.'],
      ['Centrirana 12-členska drseča sredina', '(½ y_(t−6) + y_(t−5) + … + y_(t+5) + ½ y_(t+6)) / 12; za prvih in zadnjih 6 mesecev je ni.'],
      ['Popravni faktor periodičnih indeksov', 'c = M / ΣK̄; P_pop = P · c, da je povprečje indeksov 100.'],
      ['Modificirana sredina kvocientov', 'Iz povprečja izpustimo največji in najmanjši kvocient, da izločimo še enkratne vplive.'],
    ] },
    { id: 'stana-c-multipla-dopolnilo', name: 'Multipla regresija: dopolnilo', part: 'izpit', cards: [
      ['Koeficient parcialne korelacije', 'Smer in moč linearne povezanosti med Y in X_j, ko iz obeh izločimo vpliv ostalih pojasnjevalnih spremenljivk.'],
      ['R² ali popravljeni R²: kdaj katerega', 'R² je delež pojasnjene variabilnosti in z vsako dodano spremenljivko zraste ali ostane enak. Popravljeni R² kaznuje število spremenljivk, ni delež; z njim primerjamo modele z isto Y.'],
      ['Parcialni regresijski koeficient b_j', 'Pričakovana sprememba Y (v enotah Y), ko X_j zraste za 1 enoto, vse druge pojasnjevalne pa ostanejo enake (ceteris paribus).'],
      ['Koeficient multiple korelacije', 'R = √R² pove, kako močno je Y linearno povezan z vsemi pojasnjevalnimi hkrati (brez predznaka).'],
      ['Enostranska H₁ in Pr(>|t|) v izpisu R', 'R izpiše dvostransko p; pri enostranski H₁ jo razpolovimo, če ima ocena predznak v smeri H₁.'],
      ['Enostavna regresija: povezava F, t in r²', 'F = t²; r² = t² / (t² + n − 2).'],
    ] },
  ],
};
