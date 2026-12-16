/* Poslovne finance 1 - dodatni kvizi in kartice (vir: School/.../Poslovne finance 1/ZAPISKI.md).
   Obstoječi decki (cilj, agent, izkazi, kazalniki) so iz PF1_kviz.html (add-letnik2.js) in ostanejo. */
const { withId } = require('../ids-lib');   // stalni id vprašanja (CLAUDE.md): ne spreminjaj in ne briši
const Q = (q, options, correct, explanation) => ({ q, options, correct, explanation });

const upravljanje = [
  withId('qst43ji', Q('Kateri del agentskih stroškov je po Jensnu in Mecklingu praviloma NAJVEČJI?', ['Stroški nadzora', 'Stroški omejitev (bonding)', 'Preostala izguba', 'Vsi so enaki'], 2,
    'Nadzor je drag in nepopoln, največje izgube (zamujene priložnosti, slabi prevzemi) niso vidne, zato jih ni mogoče prepovedati s pogodbo. Lastniki iščejo minimum vsote vseh treh.')),
  withId('q10vp4rw', Q('Kdo nosi stroške omejitev (bonding)?', ['Principal (lastniki)', 'Agent (manager)', 'Upniki', 'Država'], 1,
    'Manager sam dokazuje, da je vreden zaupanja (zaveze, poročanje, konkurenčna klavzula). Stroške nadzora (revizija, nadzorni svet) nosi principal.')),
  withId('q162po3y', Q('Manager ima 5 % delnic, podjetje mu kupi jahto za 2 mio €. Koliko plača manager sam?', ['2 mio €', '1,9 mio €', '100.000 €', '0 €'], 2,
    'Manager nosi le svoj delež stroška: 5 % · 2 mio = 100.000 €, drugi lastniki 1,9 mio €. Korist pa uživa v celoti → manjši delež = večji problem agenta.')),
  withId('qveod3t', Q('Manager sprejme slabo odločitev, ker "ne zna". Ali je to problem agenta v ožjem smislu?', ['Da, to je moralni hazard', 'Ne - to je nestrokovnost, povezana z nepravilno izbiro (adverse selection)', 'Da, to je preostala izguba', 'Ne, to je problem upnikov'], 1,
    'Jedro problema agenta je lastni interes ("noče") = moralni hazard po pogodbi. Nestrokovnost bi enako prizadela nestrokovnega lastnika; rešitev je boljša izbira.')),
  withId('q1l2msfh', Q('Kje je verjetnejše nasprotje med managerji in razpršenimi lastniki?', ['Krka (razpršeno lastništvo, država ≈ 27 %)', 'Telekom Slovenije (država 72 %)', 'Enako pri obeh', 'Pri nobenem'], 0,
    'Mali lastniki nimajo moči ne spodbude za nadzor (zastonjkar). Pri Telekomu država nadzoruje sama, spor se premakne na veliki ↔ mali lastniki.')),
  withId('q16qxw3g', Q('Kaj spremeni država kot največji lastnik?', ['Odpravi vse agentske probleme', 'Spor se premakne na veliki ↔ mali lastniki; država ima lahko politične cilje in je sama agent', 'Poveča grožnjo s prevzemom', 'Poveča prejemke uprave'], 1,
    'Država: nizke cene, delovna mesta, dividende za proračun, politična imenovanja; veriga državljani → politiki → SDH → NS → uprava.')),
  withId('qvamj1l', Q('Zakaj so opcije za managerja lahko nevarne?', ['Ker so simetrične', 'Asimetrično izplačilo (vse koristi, nič izgube) spodbuja prekomerno tveganje; kratek rok spodbuja kratkoročnost', 'Ker niso vezane na ceno delnice', 'Ker jih nadzorni svet ne odobri'], 1,
    'Rešitve: vesting 3-5 let, obvezno držanje, clawback, odložen bonus, delnice namesto (samo) opcij.')),
  withId('qy1g0nj', Q('Kaj NI rešitev za kratkoročnost pri nagrajevanju z delnicami/opcijami?', ['Daljše obdobje pridobivanja (vesting)', 'Vračilo nagrade (clawback)', 'Bonus vezan na letošnji dobiček', 'Obvezno držanje delnic'], 2,
    'Bonus na letošnji dobiček ravno spodbuja kratkoročnost (rezanje R&R, olepševanje izkazov).')),
  withId('qjfesxc', Q('Kako verodostojna je grožnja s prevzemom v Sloveniji?', ['Zelo visoka - kot v ZDA', 'Nizka: koncentrirano lastništvo, država ohranja strateške naložbe, blokirni deleži, majhen nelikviden trg', 'Ni pomembna, ker prevzemi niso dovoljeni', 'Visoka zaradi Gorenja'], 1,
    'Gorenje (Hisense 2018) je bil prijateljski prevzem. V SLO bolj delujeta odpoklic in nadzor velikega lastnika.')),
  withId('q103mdow', Q('Država ima pri Krki ≈ 27 %. Zakaj je to pomembno?', ['Ima večino', 'Presega 25 % - blokirni delež za odločitve s ¾ večino (npr. spremembe statuta)', 'Nima vpliva', 'Lahko sama imenuje upravo'], 1,
    'Blokirni delež (> 25 %) prepreči odločitve, ki zahtevajo ¾ večino.')),
  withId('q1tf22vm', Q('Kaj NAJMOČNEJE pojasni razlike v prejemkih uprav (NLB 1,8 mio € vs. Telekom 235 tisoč €)?', ['Starost uprave', 'Lastništvo države', 'Število zaposlenih', 'Panoga'], 1,
    'V družbah pod vplivom države so prejemki omejeni. Drugi dejavniki: velikost, dobičkonosnost, delež variabilnega dela.')),
  withId('q1umr1nf', Q('Kaj je korporativno upravljanje (G20/OECD 2023)?', ['Vodenje tekočega poslovanja', 'Sistem razmerij med upravo, nadzornim organom, delničarji in deležniki, ki določa postavljanje in spremljanje ciljev', 'Nagrajevanje uprave', 'Revizija izkazov'], 1,
    'Pravila igre: kdo odloča, kdo nadzoruje, kdo komu odgovarja. Dobro upravljanje → zaupanje → nižji WACC → višja V.')),
  withId('q124iu5u', Q('FCF 500 mio € v neskončnost; zaradi slabega upravljanja WACC 10 % namesto 9 %. Koliko "stane" slabo upravljanje?', ['50 mio €', '556 mio €', '1.000 mio €', '0'], 1,
    '500/0,09 = 5.556; 500/0,10 = 5.000 → razlika 556 mio €.')),
  withId('q58rf14', Q('Sistem, kjer se prepletajo interesi deležnikov (Nemčija, Japonska, Slovenija), je:', ['Delničarski (anglosaški)', 'Managerski', 'Deležniško usmerjen (kontinentalni)', 'Državni'], 2,
    'Delničarski = ZDA, VB; managerski = zelo razpršeno lastništvo in šibek nadzor (ZDA 1950-60).')),
  withId('q18dw59r', Q('Kaj pomeni dvotirni sistem upravljanja?', ['Uprava + nadzorni svet', 'En upravni odbor', 'Dve skupščini', 'Dva predsednika uprave'], 0,
    'Dvotirni: skupščina → nadzorni svet (nadzira) → uprava (vodi), npr. Krka, Telekom. Enotirni: upravni odbor (BP, Tesla).')),
  withId('q1wwkvt1', Q('Kaj pokaže primer Danone (2021)?', ['ESG vedno poveča vrednost', 'Namen brez vrednosti ni vzdržen - lastniki (aktivisti) imajo zadnjo besedo', 'Država mora reševati podjetja', 'Prevzemi niso mogoči'], 1,
    'Odbor je pod pritiskom skladov odstavil E. Faberja, ker je delnica zaostajala - "palica".')),
  withId('q1bw6zjj', Q('Kaj trdita Hart in Zingales (2017) v kritiki Friedmana?', ['Podjetje naj maksimira tržno vrednost', 'Cilj naj bo BLAGINJA delničarjev, ker škode delničar ne more vedno poceni popraviti sam', 'Podjetja naj ne plačujejo davkov', 'Cilj je IV = FV + SV + EV'], 1,
    'Primer: čista proizvodnja 90 vs. umazana 100 + onesnažena reka; če je čiščenje dražje od 10, so delničarji, ki jim je mar, na boljšem z 90.')),
  withId('qtdxxlo', Q('Nova tovarna: FV +50, izpusti 100.000 t × 100 € (EV −10), 300 delovnih mest (SV +5). Koliko je IV?', ['50', '45', '65', '35'], 1,
    'IV = FV + SV + EV = 50 + 5 − 10 = 45. Z internalizacijo (emisijski kuponi) se −10 preseli v FV, IV ostane 45.')),
  withId('qw53gik', Q('Kaj je obseg 2 izpustov?', ['Neposredni izpusti iz lastnih virov', 'Izpusti iz kupljene energije (elektrika)', 'Vsi ostali izpusti v vrednostni verigi', 'Izpusti kupcev'], 1,
    'Obseg 1 = neposredni (kotli v tovarni), 2 = kupljena energija, 3 = vrednostna veriga (navadno največji in najtežje merljiv).')),
  withId('q1kkfrbg', Q('Suša ogrozi vodo za proizvodnjo - za katero pomembnost (ESRS) gre?', ['Pomembnost z vidika učinkov', 'Finančna pomembnost', 'Nobena', 'Obe hkrati vedno'], 1,
    'Finančna: okolje/družba → podjetje (FCF, tveganje). Učinki: podjetje → okolje/družba (npr. odpadne vode v reko).')),
];

const izkazi = [
  withId('qdw1qmu', Q('Kaj je bilanca stanja v primerjavi z IPI in IDT?', ['Tok v obdobju', 'Stanje na določen dan ("fotografija"); IPI in IDT sta toka ("film")', 'Napoved prihodnosti', 'Izkaz denarnih tokov'], 1,
    'Bilanca = stanje na dan; IPI = prihodki/odhodki v obdobju; IDT = prejemki/izdatki denarja v obdobju.')),
  withId('q18ju8jx', Q('Kako se v bilanci prikažejo lastne delnice (Krka −225 mio €)?', ['Med sredstvi', 'Odštejejo se od kapitala', 'Med obveznostmi', 'Med zalogami'], 1,
    'Odkup lastnih delnic je izplačilo lastnikom, zato zmanjša lastniški kapital.')),
  withId('qdxohpx', Q('Kaj so neobvladujoči deleži?', ['Lastne delnice', 'Del odvisnih družb v lasti drugih lastnikov', 'Delnice malih vlagateljev', 'Finančne naložbe'], 1,
    'V konsolidiranih izkazih skupine je del kapitala odvisnih družb v lasti drugih (manjšinskih) lastnikov.')),
  withId('q1ldcm03', Q('Krka: KS 1.982,9, KO 500,3, zaloge 644,1, terjatve do kupcev 609,3, poslovne obveznosti 124,7. Operativni NOK = ?', ['1.482,6', '1.128,8', '1.253,5', '769,1'], 1,
    'Operativni NOK = zaloge + terjatve do kupcev − poslovne obveznosti = 644,1 + 609,3 − 124,7 = 1.128,8. (NOK = KS − KO = 1.482,6 vključuje tudi denar.)')),
  withId('q11wshr3', Q('Zakaj je P/B Krke > 1 (tržno 6,2 mrd € vs. knjigovodsko 2,4 mrd €)?', ['Ker je bilanca napačna', 'Trg vrednoti prihodnje FCF; bilanca je po nabavnih vrednostih in ne zajame znanja, lastno razvitih registracij, blagovne znamke', 'Ker ima Krka veliko dolga', 'Ker so delnice podcenjene'], 1,
    'Sredstva so posledica preteklih dogodkov in morajo biti zanesljivo merljiva - lastno ustvarjena znamka ali človeški kapital niso v bilanci.')),
  withId('qog2k9h', Q('Stroj 10 mio €, plačan takoj, doba koristnosti 10 let. Za koliko se letos zniža dobiček pred davkom?', ['10 mio €', '1 mio €', '0', '5 mio €'], 1,
    'Izdatek je 10 mio € takoj, strošek (amortizacija) pa 1 mio € na leto (načelo ujemanja).')),
  withId('qi3kvz1', Q('Kaj je nakup stroja v treh izkazih?', ['Odhodek v IPI', 'Izdatek v IDT (naložbenje), ne odhodek; v IPI je le amortizacija', 'Prihodek', 'Finančni tok'], 1,
    'Izdatek = odtok denarja; odhodek = zmanjšanje gospodarskih koristi v obdobju. Amortizacija je odhodek, ne izdatek.')),
  withId('q97vmsd', Q('Zakaj pri finančnih odločitvah uporabimo MEJNO davčno stopnjo (22 %) in ne efektivne (18,6 %)?', ['Ker je višja', 'Ker nas zanima davek od DODATNEGA evra dobička, ki ga ustvari odločitev', 'Ker tako zahteva zakon', 'Ker je efektivna vedno napačna'], 1,
    'Efektivna je povprečje preteklosti z olajšavami in tujimi stopnjami, ki za novi evro ne veljajo nujno.')),
  withId('q1fk0264', Q('Efektivna davčna stopnja Krke: davek 92,3, dobiček pred davkom 495,9. Stopnja?', ['18,6 %', '22 %', '19,8 %', '15,0 %'], 0,
    '92,3 / 495,9 = 18,6 %.')),
  withId('q1dl7abt', Q('Predznaki tokov v IDT: poslovanje +, naložbenje −, financiranje −. Kaj to kaže?', ['Mlado podjetje v rasti', 'Zrelo, zdravo podjetje (Krka)', 'Prodaja premoženja za poplačilo dolga', 'Stečaj'], 1,
    '− / − / + = mlado v rasti; + / + / − = prodaja premoženja za poplačilo dolga (lahko težave).')),
  withId('qzo56ya', Q('Krka 2025: CF iz poslovanja 528,6, nakupi osnovnih sredstev 98,3, finančne naložbe ≈ 93. FCF iz IDT = ?', ['430,3', '337,3', '528,6', '288,0'], 0,
    'FCF iz IDT = CF iz poslovanja − naložbe v OSNOVNA sredstva = 528,6 − 98,3 = 430,3. Finančnih naložb ne odštejemo.')),
  withId('q11wjxtf', Q('Zakaj se FCF po formuli (288,0) razlikuje od FCF iz IDT (430,3)?', ['Napaka v izkazih', 'Formula začne pri EBIT in je orodje za napoved; IDT zajame še finančne postavke, rezervacije, razlike v obratnem kapitalu', 'Ker IDT ne upošteva davkov', 'Ker formula vključuje dividende'], 1,
    'Formula = napovedovanje; za pretekle tokove uporabimo IDT.')),
  withId('qmyo4e5', Q('Leta 2023 je bil CF iz poslovanja Krke 227 mio €, dobiček 314 mio €. Zakaj?', ['Izguba', 'Terjatve +104, zaloge +63 in plačani davek > obračunani', 'Večje dividende', 'Nakup stroja'], 1,
    'Dobiček ni denar: rast terjatev in zalog veže denar.')),
  withId('q1jurwl8', Q('Kaj pomeni "FCF je denar za VSE investitorje"?', ['Le za lastnike', 'Za lastnike in upnike - zato je izračunan kot da podjetje nima dolga (NOPAT)', 'Le za upnike', 'Za državo'], 1,
    'Davčni ščit obresti zajamemo v WACC (r_d·(1 − t)), ne v FCF - sicer bi ga šteli dvakrat.')),
  withId('q1uty0xz', Q('Krka: naložbe 98,3 ≈ amortizacija 93,5. Kaj to pomeni?', ['Velike razširitvene naložbe', 'Večinoma nadomestne (vzdrževalne) naložbe, malo rasti → visok FCF', 'Podjetje propada', 'Napaka v izkazih'], 1,
    'Razširitvene naložbe so nad amortizacijo. Nizek FCF zaradi naložb v rast ni nujno slab znak, če je donosnost > WACC.')),
  withId('q169qvx4', Q('Intenzivnost energije Krke −5,6 %, poraba +1 %, prihodki +7 %. Je postala energetsko učinkovitejša?', ['Da, nedvomno', 'Ne nujno - intenzivnost je padla zaradi rasti prihodkov; absolutna poraba je zrasla', 'Ne, ker je intenzivnost padla', 'Da, ker je poraba zrasla'], 1,
    'Pri razmerju vedno preveri števec in imenovalec. Učinkovitost bi merili na enoto proizvodnje.')),
  withId('qg98ncd', Q('Kaj pomeni "omejeno zagotovilo" (limited assurance) pri trajnostnih razkritjih?', ['Enako kot revizija izkazov', 'Šibkejše preverjanje od "reasonable assurance" pri računovodskih izkazih', 'Razkritja niso preverjena', 'Preveri jih država'], 1,
    'Revizor razkritja preveri le z omejenim zagotovilom.')),
  withId('q1yolp3v', Q('Kaj je ESEF / iXBRL?', ['Davčni obrazec', 'Enotna elektronska oblika letnih poročil javnih družb v EU; številke so označene in strojno berljive', 'Borzni indeks', 'Bonitetna ocena'], 1,
    'Pravilo: vsako številko (tudi od UI) preverite pri viru; presoja ostaja analitikova.')),
];

const racVrednost = [
  withId('q1rbzvrt', Q('FCF 500 mio € letno v neskončnost, WACC 10 %. Vrednost podjetja?', ['5.000 mio €', '4.615 mio €', '500 mio €', '50.000 mio €'], 0,
    'Perpetuiteta: V = FCF / WACC = 500 / 0,10 = 5.000.')),
  withId('q1xcevpk', Q('Razširitev: FCF 500 → 600, WACC 10 % → 13 %. Ali razširitev sprejmemo?', ['Da, ker FCF zraste', 'Ne - V pade s 5.000 na 4.615 mio €', 'Da, V zraste na 6.000', 'Vseeno'], 1,
    '600 / 0,13 = 4.615 < 5.000 → vrednost pade za 385, razširitev zavrnemo.')),
  withId('q1wzcqht', Q('Pri katerem WACC je razširitev na FCF 600 vrednostno nevtralna (V = 5.000)?', ['10 %', '12 %', '13 %', '11 %'], 1,
    '600 / WACC = 5.000 → WACC = 12 %. Nad 12 % razširitev uničuje vrednost.')),
  withId('q6hzkp9', Q('Alfa: EBIT 200, t 20 %, amortizacija 30, CapEx 50, povečanje operativnega NOK 20. FCF = ?', ['120', '160', '140', '100'], 0,
    'NOPAT = 200 · 0,8 = 160; FCF = 160 + 30 − 50 − 20 = 120.')),
  withId('q1gkkyz6', Q('Alfa podaljša plačilne roke, terjatve dodatno +40. Kaj se zgodi z dobičkom in FCF?', ['Oba padeta za 40', 'Dobiček enak, FCF = 80', 'Dobiček pade, FCF enak', 'Oba enaka'], 1,
    'Prihodek pripoznamo ob prodaji, zato se dobiček ne spremeni. Povečanje NOK = 60 → FCF = 160 + 30 − 50 − 60 = 80.')),
  withId('q1cbmw8c', Q('Krka: EBIT 465,1, t 18,6 %, amortizacija 93,5, CapEx 98,3, povečanje operativnega NOK 85,7. FCF po formuli ≈ ?', ['288,0', '378,6', '430,3', '374,0'], 0,
    'NOPAT = 465,1 · 0,814 = 378,6; 378,6 + 93,5 − 98,3 − 85,7 = 288,0.')),
  withId('q145tuuw', Q('Če se operativni NOK ZMANJŠA za 30, kaj naredimo v FCF?', ['Odštejemo 30', 'Prištejemo 30', 'Nič', 'Odštejemo 60'], 1,
    'Povečanje NOK odštejemo (veže denar), zmanjšanje prištejemo (sprosti denar).')),
  withId('q1gi8ifv', Q('Delež lastniškega kapitala 60 %, delež dolga 40 %, strošek lastniškega kapitala 12 %, strošek dolga pred davkom 6 %, davčna stopnja 22 %. Kolikšen je tehtani povprečni strošek kapitala (WACC)?', ['9,07 %', '9,6 %', '8,4 %', '10,2 %'], 0,
    '0,6 · 12 % + 0,4 · 6 % · 0,78 = 7,2 % + 1,87 % = 9,07 %.')),
  withId('q1avzu7w', Q('Podjetje plača 1 mio € obresti, t = 22 %. Koliko dolg po davku dejansko stane?', ['1 mio €', '780.000 €', '220.000 €', '1,22 mio €'], 1,
    'Davčni ščit = 1 mio · 22 % = 220.000 € manj davka → strošek po davku 780.000 €.')),
  withId('qrqdx65', Q('Prosti denarni tok FCF 500 letno v neskončnost, WACC 10 % (vrednost podjetja V = 5.000). Cena ogljika zniža FCF za 20, zmanjšanje izpustov zniža WACC na 9,5 %. Kolikšna je nova vrednost podjetja V?', ['4.800', '5.053', '5.000', '5.263'], 1,
    '480 / 0,095 = 5.053 (samo cena ogljika: 480 / 0,10 = 4.800).')),
];
racVrednost.forEach((q) => { q.calc = true; });

const racKazalniki = [
  withId('qu2frlt', { q: "Podjetje Zeta: KS 4.120, KO 2.870. Kratkoročni koeficient?",
      options: ["1,436","0,697","0,777","1,059"],
      correct: 0,
      explanation: "4.120 / 2.870 = 1,436.",
      calc: true }),
  withId('qtrp4gx', { q: "Podjetje Zeta: KS 4.120, zaloge 1.890, KO 2.870. Pospešeni koeficient?",
      options: ["0,777","1,436","0,541","0,223"],
      correct: 0,
      explanation: "(4.120 − 1.890) / 2.870 = 0,777. Zaloge izpustimo, ker so najmanj likvidne.",
      calc: true }),
  withId('q2vxrmd', { q: "Podjetje Zeta: sredstva 12.360, LK 4.944. D/A (vse obveznosti / sredstva)?",
      options: ["0,600","0,400","2,500","0,421"],
      correct: 0,
      explanation: "(12.360 − 4.944) / 12.360 = 0,600.",
      calc: true }),
  withId('q1pfi9nk', { q: "Podjetje Zeta ima dolgoročne finančne obveznosti 1.380, kratkoročne finančne obveznosti 560, kratkoročni del dolgoročnih 140 in LK 4.944. Kolikšen je D/E (finančni dolg / LK)?",
      options: ["0,421","0,392","0,600","1,421"],
      correct: 0,
      explanation: "(1.380 + 560 + 140) / 4.944 = 0,421. Kratkoročni del dolgoročnih fin. obveznosti spada v finančni dolg.",
      calc: true }),
  withId('q1vh7qvt', { q: "Podjetje Zeta: EBIT 1.236, odhodki za obresti 103 (mio €). Kolikokrat dobiček iz poslovanja pokrije obresti (TIE)?",
      options: ["12,00","0,08","11,00","8,00"],
      correct: 0,
      explanation: "TIE = EBIT / obresti = 12,00 - dobiček iz poslovanja 12× pokrije obresti.",
      calc: true }),
  withId('q14h3zi9', { q: "Podjetje Zeta: prihodki 8.240, terjatve do kupcev 905. Koliko dni so vezane terjatve?",
      options: ["40,1 dni","9,1 dni","104,9 dni","219,0 dni"],
      correct: 0,
      explanation: "Koeficient = 8.240 / 905 = 9,105; dnevi = 365 / 9,105 = 40,1. Pri terjatvah v števec PRIHODKE.",
      calc: true }),
  withId('q4syw1o', { q: "Podjetje Zeta: nabavna vrednost prodanega blaga 3.150, zaloge 1.890. Koliko dni so vezane zaloge?",
      options: ["219,0 dni","167 dni","83,7 dni","40 dni"],
      correct: 0,
      explanation: "3.150 / 1.890 = 1,667; 365 / 1,667 = 219,0.",
      calc: true }),
  withId('q1e523ua', { q: "Podjetje Zeta veže zaloge 219,0 dni in terjatve 40,1 dni, dobaviteljem plača po 118,2 dneh. Kolikšen je obrat denarja (DVD)?",
      options: ["140,9 dni","377,3 dni","297,1 dni","100,8 dni"],
      correct: 0,
      explanation: "DVD = DVZ + DVTK − DVOD = 219,0 + 40,1 − 118,2 ≈ 141 dni.",
      calc: true }),
  withId('q1g9gym', { q: "Marža 4 %, sredstva se obrnejo 1,4-krat, sredstva 60, lastniški kapital 25. Koliko je ROE po DuPontu?",
      options: ["13,4 %","5,6 %","15,1 %","18,9 %"],
      correct: 0,
      explanation: "0,04 · 1,4 · (60/25 = 2,4) = 13,4 %.",
      calc: true }),
  withId('q122qn2m', { q: "Podjetje Zeta ima ROA 6,54 % in multiplikator lastniškega kapitala 2,30. Kolikšen je ROE?",
      options: ["15,0 %","8,8 %","2,8 %","6,5 %"],
      correct: 0,
      explanation: "ROE = ROA · A/E = 6,54 % · 2,30 ≈ 15,0 % (natančno 830/5.520 = 15,04 %).",
      calc: true }),
  withId('qwjnug4', { q: "Delež obveznosti v sredstvih (D/A) je 0,55. Kolikšen je multiplikator lastniškega kapitala A/E?",
      options: ["2,22","1,55","0,45","1,82"],
      correct: 0,
      explanation: "A/E = 1 / (1 − D/A) = 1 / 0,45 = 2,22.",
      calc: true }),
  withId('q1nvvzhh', { q: "DuPont za podjetje Zeta: ROE se zniža s 16,7 % na 15,0 % (prispevki: marža −0,67 o. t., obračanje +0,35 o. t., vzvod −1,30 o. t.). Kaj je glavni vzrok?",
      options: ["Nižja marža - več stroškov","Nižje obračanje sredstev","Višji davki na dobiček","Nižji vzvod (več LK)"],
      correct: 3,
      explanation: "A/E = 1 + D/E pade (2,50 → 2,30), ker E zraste za 576 (zadržani dobiček), dolg pa celo malo pade.",
      calc: true }),
];
racKazalniki.forEach((q) => { q.calc = true; });

const kartice = [
  ['Tri skupine odločitev finančnega direktorja', 'Investicijske (v katera sredstva, NSV), finančne (viri, struktura kapitala, dividende), upravljanje obratnega kapitala (zaloge, terjatve, likvidnost).'],
  ['Zakaj dobiček ni dober cilj', '1) donos ≠ denarni tok, 2) čas ni upoštevan, 3) tveganje ni upoštevano.'],
  ['Cilj podjetja', 'Maksimiranje tržne vrednosti lastniškega kapitala (cene delnice) - upošteva denarni tok, čas in tveganje.'],
  ['Vrednost podjetja', 'V = Σ FCFₜ/(1 + WACC)ᵗ; perpetuiteta V = FCF / WACC. Vrednost LK = V − neto finančni dolg.'],
  ['FCF', 'EBIT·(1 − t) + amortizacija − naložbe v osnovna sredstva − povečanje operativnega NOK (= NOPAT + D&A − CapEx − ΔNWC).'],
  ['WACC', 'rₑ·wₑ + r_d·(1 − t)·w_d; uteži le LK in dolgoročne finančne obveznosti (vklj. najemi).'],
  ['Kdaj rast ustvari vrednost', 'Ko donosnost novih naložb preseže strošek kapitala (NSV > 0).'],
  ['Agentski stroški', 'Stroški nadzora (principal), stroški omejitev (agent), preostala izguba (največja).'],
  ['Nepravilna izbira vs. moralni hazard', 'Nepravilna izbira = pred pogodbo ("ne zna"); moralni hazard = po pogodbi, lastni interes ("noče") - jedro problema agenta.'],
  ['Pet nasprotij interesov', 'Lastniki↔managerji, upniki↔lastniki, lastniki↔zaposleni, mali↔veliki lastniki, zunanji↔notranji lastniki.'],
  ['Korenček in palica', 'Korenček: plača, bonus, delnice, opcije. Palica: odpustitev (NS/odbor), prevzem, aktivisti.'],
  ['Jensen (2001)', 'Z več cilji je uspešnost uprave težje presojati → večji problem agenta.'],
  ['IV (Schoenmaker in Schramade)', 'IV = FV + SV + EV; z internalizacijo se SV/EV preliva v FV.'],
  ['Dvojna pomembnost (ESRS)', 'Tema je bistvena, če je bistvena finančno (okolje → podjetje) ALI z vidika učinkov (podjetje → okolje).'],
  ['ESG in vrednost', 'Ni samodejno: mešani rezultati, korelacija ≠ vzročnost, šteje materialnost, bonitete se razhajajo. Vrednost le prek FCF ali WACC.'],
  ['Mejna vs. efektivna stopnja', 'Mejna (22 %) = davek od dodatnega evra → za odločitve; efektivna (davek / EBT) → za merjenje preteklosti.'],
  ['FCF iz IDT', 'CF iz poslovanja − naložbe v osnovna sredstva (Krka: 528,6 − 98,3 = 430,3).'],
  ['Operativni NOK', 'Zaloge + terjatve do kupcev − poslovne obveznosti (brez denarja in finančnih naložb).'],
  ['DuPont', 'ROE = π/S × S/A × A/E = neto marža × obračanje sredstev × multiplikator LK. ROA = marža × obračanje; ROE = ROA × A/E.'],
  ['A/E', 'A/E = 1 + D/E (D = vse obveznosti) = 1/(1 − D/A).'],
  ['Obračanje', 'Pri "koeficientu obračanja X" je X v imenovalcu; dnevi = 365 / koeficient. Terjatve: prihodki; zaloge in dobavitelji: stroški prodaje.'],
  ['DVD (obrat denarja)', 'DVZ + DVTK − DVOD - toliko dni podjetje obratni kapital financira samo.'],
  ['Na listu formul NI', 'Pospešeni, hitri, D/A, D/E, A/E, TIE, obračanje obveznosti do dobaviteljev, P/E, P/B → znati na pamet.'],
  ['P/E in P/B', 'P/E = cena / EPS (EPS = ČD / št. delnic); P/B = cena / BVPS (BVPS = LK / št. delnic).'],
];

const p3 = require('./pf1-p3');
const v36 = require('./pf1-vaje36');
const maja = require('./pf1-maja');

// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/pf1, lastni primeri); k1 = ep 1–3, k2 = ep 4–8, izpit = vse
const AUDIO = [
  { id: 'pf1-ep1', n: 1, title: 'Cilj podjetja, vrednost in problem agenta', sub: 'Kako rekordni dobiček uniči vrednost podjetja', file: 'podcast/pf1/01-cilj-podjetja.m4a', sec: 2406 },
  { id: 'pf1-ep2', n: 2, title: 'Računovodski izkazi in finančna analiza', sub: 'Zakaj dobičkonosna podjetja vseeno propadejo', file: 'podcast/pf1/02-izkazi-analiza.m4a', sec: 1031 },
  { id: 'pf1-ep3', n: 3, title: 'Časovna vrednost denarja', sub: 'Matematika časovne vrednosti denarja', file: 'podcast/pf1/03-casovna-vrednost-denarja.m4a', sec: 1631 },
  { id: 'pf1-ep4', n: 4, title: 'Vrednotenje obveznic', sub: 'Kako obrestne mere spreminjajo cene obveznic', file: 'podcast/pf1/04-obveznice.m4a', sec: 1136 },
  { id: 'pf1-ep5', n: 5, title: 'Vrednotenje delnic', sub: 'Kako dividende določajo vrednost delnice', file: 'podcast/pf1/05-delnice.m4a', sec: 1208 },
  { id: 'pf1-ep6', n: 6, title: 'Tveganje, razpršitev, beta in CAPM', sub: 'Razpršitev portfelja in model CAPM', file: 'podcast/pf1/06-tveganje-capm.m4a', sec: 1488 },
  { id: 'pf1-ep7', n: 7, title: 'Strošek kapitala in WACC', sub: 'Zakaj ugodno posojilo lahko uniči podjetje', file: 'podcast/pf1/07-strosek-kapitala.m4a', sec: 1391 },
  { id: 'pf1-ep8', n: 8, title: 'Investicijske odločitve', sub: 'NPV in IRR pri investicijskih odločitvah', file: 'podcast/pf1/08-investicijske-odlocitve.m4a', sec: 1537 },
];

module.exports = {
  id: 'pf1',
  parts: [
    {
      id: 'k1', name: '1. kolokvij', type: 'kolokvij', audio: AUDIO.filter((e) => e.n <= 3),
      appendNotesMd: `
## Informacije o predmetu: računanje z obrestno mero
- Najprej izračunaj **obrestno mero na obdobje** (npr. 3 % / 12 = 0,0025) in z njo računaj naprej - manj dvojnih ulomkov in napak.
- Neokrogle vmesne vrednosti **shrani v spomin kalkulatorja**, ne zaokrožuj sproti.
`,
      notes: {
        file: '2. letnik (2026-27)/1. semester/Poslovne finance 1/ZAPISKI.md',
        replace: [
          [/\*\*Leonova ugotovitev: /g, '**Ugotovitev: '],
          [/Leonovi zapiski s predavanja: /g, 'Zapiski s predavanja: '],
          [/Leon: \*bilanca/g, '*Bilanca'],
          [/ \(Leon\)/g, ''],
          [/\(Leon: /g, '('],
          [/^> Opomba: merodajna.*$/m, ''],
        ],
      },
      decks: [
        { id: 'pf1-upravljanje', name: 'Upravljanje, nagrajevanje in trajnostnost', questions: upravljanje },
        { id: 'pf1-izkazi2', name: 'Izkazi in FCF: poglobljeno', questions: izkazi },
        { id: 'pf1-rac-vrednost', name: 'Računske: vrednost, FCF in WACC', calc: true, questions: racVrednost },
        { id: 'pf1-rac-kazalniki', name: 'Računske: kazalniki in DuPont', calc: true, questions: racKazalniki },
        { id: 'pf1-tvm', name: 'Časovna vrednost denarja', questions: p3.tvm },
        { id: 'pf1-rac-tvm', name: 'Računske: časovna vrednost denarja', calc: true, questions: p3.tvmRac },
        { id: 'pf1-maja-rac', name: 'Računske: časovna vrednost denarja (2. sklop)', calc: true, questions: maja.rac },
      ],
      flashcards: [{ id: 'pf1-c-k1', name: 'Pojmi in formule', cards: kartice.map(([front, back]) => ({ front, back })) }],
    },
    {
      id: 'k2', name: '2. kolokvij', type: 'kolokvij', audio: AUDIO.filter((e) => e.n >= 4),
      decks: [
        { id: 'pf1-obveznice', name: 'Vrednotenje obveznic', questions: p3.obveznice },
        { id: 'pf1-rac-obveznice', name: 'Računske: obveznice', calc: true, questions: p3.obvRac },
        { id: 'pf1-delnice', name: 'Vrednotenje delnic', questions: p3.delnice },
        { id: 'pf1-rac-delnice', name: 'Računske: delnice', calc: true, questions: p3.delRac },
        { id: 'pf1-v3', name: 'Računske: vrednotenje obveznic', calc: true, questions: v36.v3 },
        { id: 'pf1-v4', name: 'Računske: vrednotenje delnic', calc: true, questions: v36.v4 },
        { id: 'pf1-tveganje', name: 'Tveganje in donosnost (teorija)', questions: v36.teor5 },
        { id: 'pf1-v5', name: 'Računske: tveganje, beta, CAPM', calc: true, questions: v36.v5 },
        { id: 'pf1-capm-teorija', name: 'CAPM in stroški kapitala (teorija)', questions: v36.teor6 },
        { id: 'pf1-v6', name: 'Računske: stroški kapitala in WACC', calc: true, questions: v36.v6 },
      ],
      flashcards: [{ id: 'pf1-c-tvm-vfi', name: 'Časovna vrednost, obveznice, delnice', cards: p3.kartice.map(([front, back]) => ({ front, back })) },
        { id: 'pf1-c-tveganje', name: 'Tveganje, CAPM, stroški kapitala', cards: v36.kartice.map(([front, back]) => ({ front, back })) }],
    },
    // izpitna roka (VIS, 16. 11. 2026); kompleti in kartice k1/k2 tudi v izpitu (isti id, share-decks.js)
    { id: 'izpit', name: 'Izpit', type: 'izpit', dates: ['2027-01-25', '2027-02-09'], shareFrom: ['k1', 'k2'], audio: AUDIO, decks: [
        { id: 'pf1-iz-teorija', name: 'Teorija v slogu izpita', questions: require('./pf1-stari').teorija },
        { id: 'pf1-iz-racunske', name: 'Računske v slogu izpita', calc: true, questions: require('./pf1-stari').racunske },
        { id: 'pf1-iz-teorija2', name: 'Teorija v slogu izpita (2. sklop)', questions: require('./pf1-stari2').teorija },
        { id: 'pf1-iz-racunske2', name: 'Računske v slogu izpita (2. sklop)', calc: true, questions: require('./pf1-stari2').racunske },
      ] },
  ],
};

// Dopolnitev (8. 12. 2026): vprašanja za strošek kapitala in investicijske odločitve ter snov za njimi
// (analiza tveganja projekta, viri financiranja, struktura kapitala, dividendna politika, obratni kapital).
// Zapiski dopolnitve so v data.json dodani na konec zapiskov dela (oznaka <!--dop-->), glej pf1-dop-zapiski.js.
{
  const dop = require('./pf1-dop'), p = module.exports.parts.find((x) => x.id === 'izpit');
  p.decks.push(...dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })));
  p.flashcards = (p.flashcards || []).concat(dop.cards.map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })));
}

// Dopolnitev 2 (16. 12. 2026): tveganje, viri, struktura kapitala, dividende in obratni kapital (vir pf1-dop2.js). Zapiski
// pf1-dop2-zapiski.js imajo iste naslove ## kot obstoječa poglavja izpita: podrazdelki se pripnejo na konec teh poglavij.
require('../dop2').attach(module.exports, require('./pf1-dop2'), require('./pf1-dop2-zapiski'));

