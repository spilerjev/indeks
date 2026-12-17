/* MPSP - dopolnitev (december 2026): kartice za dolgoročno planiranje zmogljivosti (izpit) ter razmestitev in
   napovedovanje (kolokvijska snov) in en računski komplet o zmogljivostih in lokaciji. Lastni scenariji;
   računske rešitve preračunane v preveri.py. id vprašanj dodeli integracija. */
/* Integracija 16. 12. 2026: računske naloge o izbiri lokacije (tri lokacije predelave zelenjave, dve lokaciji fitnes centra) so
   izpuščene (odločitev koordinatorja: preblizu zgradbi zgledov z vaj); ostanejo v delovni mapi ef-dopolnitev-2026-12/mpsp. */
const Q = (id, q, options, correct, explanation) => ({ id, q, options, correct, explanation });

module.exports = {
  decks: [
    {
      id: 'mpsp-rac-zmogljivosti-lokacija', name: 'Računske: izbira opreme, zamenjava stroja, velikost zmogljivosti in simulacija', part: 'izpit', tema: 'dolgorocno-planiranje', calc: true,
      questions: [
        Q('i3c91fba2fe', 'Bolnišnična pralnica izbira med obnovo stare linije (investicija 120 000 €, stroški obratovanja 19 000 € na leto) in novo linijo (investicija 165 000 €, stroški obratovanja 10 000 € na leto). Obe zdržita 8 let, diskontna stopnja r = 8 % na leto, prihodki so pri obeh enaki. Katera možnost ima nižjo sedanjo vrednost stroškov?', [
          'Obnova stare linije, za približno 6 720 €',
          'Nova linija, za približno 27 000 €',
          'Nova linija, za približno 6 720 €',
          'Obe imata enako sedanjo vrednost stroškov'], 2,
          'Faktor sedanje vrednosti anuitete (8 let, 8 %) = 5,7466. Obnova: 120 000 + 19 000 · 5,7466 = 229 186 €; nova: 165 000 + 10 000 · 5,7466 = 222 466 €. Nova je cenejša za 6 720 €; brez diskontiranja bi razlika napačno znašala 27 000 €.'),
        Q('i5b84bfc6b3', 'Hladilnica z zmogljivostjo 5 000 m³ je stala 2,5 mio €. Po pravilu šestih desetin (stroški postavitve rastejo z zmogljivostjo na potenco 0,6) ocenite stroške hladilnice z zmogljivostjo 12 500 m³.', [
          'Približno 6,25 mio €',
          'Približno 3,61 mio €',
          'Približno 1,50 mio €',
          'Približno 4,33 mio €'], 3,
          'C₂ = C₁ · (K₂ / K₁)^0,6 = 2,5 · 2,5^0,6 = 2,5 · 1,733 = 4,33 mio €. Linearno sorazmerje bi dalo 6,25 mio € (brez ekonomij obsega), eksponent 0,4 pa 3,61 mio €.'),
        Q('i0349e9c66f', 'Laboratorij za analize vzorcev pričakuje povprečno 3 400 vzorcev na dan in želi imeti 15-odstotno rezervo zmogljivosti (rezerva = 1 − izkoriščenost). Kolikšno dnevno zmogljivost mora načrtovati?', [
          '3 910 vzorcev na dan',
          '4 000 vzorcev na dan',
          '3 400 vzorcev na dan',
          '3 955 vzorcev na dan'], 1,
          'Izkoriščenost naj bo največ 85 %, zato zmogljivost = 3 400 / (1 − 0,15) = 4 000 vzorcev. Napaka 3 400 · 1,15 = 3 910 da prenizko zmogljivost (izkoriščenost bi bila 87 %).'),
        Q('icef314f5ce', 'Komunalno podjetje lahko star stroj za čiščenje ulic proda danes za 30 000 € in kupi novega za 110 000 €. Nov stroj zniža stroške za 22 000 € na leto v 6 letih, nato nima vrednosti (davke zanemarimo). Diskontna stopnja r = 10 % na leto. Kolikšna je neto sedanja vrednost zamenjave?', [
          'Približno −14 184 €, zato stroja ne zamenja',
          'Približno 52 000 €, zato stroj zamenja',
          'Približno 15 816 €, zato stroj zamenja',
          'Približno 95 816 €, zato stroj zamenja'], 2,
          'NSV = −110 000 + 30 000 + 22 000 · 4,3553 = 15 816 € > 0 → zamenjava se splača. Brez prodaje starega stroja bi dobili −14 184 €, brez diskontiranja 52 000 €.'),
        Q('i7813d29fce', 'Izposoja koles ima vsak dan na voljo 55 koles; najem kolesa stane 12 €, dnevni strošek enega kolesa je 3 € (za vsa kolesa). Dnevno povpraševanje: 40 koles (verjetnost 0,15), 50 (0,35), 60 (0,30), 70 (0,20); slučajna števila 00-99 dodelimo po kumulativni verjetnosti. Kolikšen je simulirani dobiček dneva s slučajnim številom 52?', [
          '435 €', '495 €', '555 €', '660 €'], 1,
          'Razponi: 00-14 = 40, 15-49 = 50, 50-79 = 60, 80-99 = 70. Število 52 → povpraševanje 60, oddamo pa največ 55 koles: 12 · 55 − 3 · 55 = 495 €. Brez omejitve 55 koles bi dobili 555 €.'),
      ],
    },
  ],
  cards: [
    {
      id: 'mpsp-c-zmogljivosti', name: 'Pojmi: dolgoročno planiranje zmogljivosti in lokacija', part: 'izpit',
      cards: [
        ['Tri odločitve dolgoročnega planiranja zmogljivosti', 'Katero vrsto zmogljivosti, kdaj in za koliko jo povečati, kje jo locirati. Raven: leta in skupine proizvodov.'],
        ['Ročni, mehanizirani, avtomatizirani procesi', 'Od ročnih k avtomatiziranim: stalni stroški (investicija) rastejo, spremenljivi stroški na enoto padajo, fleksibilnost se zmanjšuje.'],
        ['Prelomna količina med procesoma', 'Q = (FC₂ − FC₁) / (VC₁ − VC₂). Pod njo je cenejši proces z nižjimi stalnimi stroški, nad njo proces z nižjimi spremenljivimi.'],
        ['Prehitevanje povpraševanja', 'Zmogljivost dodamo vnaprej: ob hitri rasti, dragem nepokritem povpraševanju, priložnosti izriniti konkurenco. Slabost: neizkoriščena zmogljivost.'],
        ['Sledenje povpraševanju', 'Zmogljivost dodamo, ko jo povpraševanje že preseže: ko je presežna zmogljivost draga in napoved negotova. Slabost: izgubljena prodaja in tržni delež.'],
        ['Rezerva zmogljivosti', 'Rezerva = 1 − izkoriščenost. Potrebna zmogljivost = povprečno povpraševanje / (1 − želena rezerva).'],
        ['Pravilo šestih desetin', 'Stroški postavitve ∝ zmogljivost^0,6: C₂ = C₁ · (K₂ / K₁)^0,6. Dvakratna zmogljivost stane le okoli 52 % več.'],
        ['Disekonomije obsega', 'Pri prevelikem obratu: dražja distribucija iz enega središča, kompleksnost in birokracija, večja izpostavljenost tveganjem.'],
        ['Reševanje drevesa odločanja', 'Kvadrat = odločitev, krog = naključni dogodek. Od desne proti levi: v krogu pričakovana vrednost, v kvadratu najboljša veja; investicijo odštej, kjer nastane.'],
        ['Vrednost popolne informacije', 'PV s popolno informacijo (za vsak izid najboljša odločitev) − PV najboljše odločitve brez informacije. Več za napoved ni smiselno plačati.'],
        ['Simulacija s slučajnimi števili', 'Vrednostim vložka dodeli razpone 00-99 po kumulativni verjetnosti, izberi slučajna števila, izračunaj izid, ponavljaj; rezultat je porazdelitev (povprečje in tveganje).'],
        ['Kdaj zamenjati delovno sredstvo', 'Ko so povprečni letni stroški (izguba vrednosti + vzdrževanje) najnižji; obdrži ga, dokler je mejni strošek leta pod tem minimumom.'],
        ['Točkovna metoda izbire lokacije', 'Najprej izločilni kriteriji; nato ocena = Σ ponder · točke (vsota pondrov 1). Upošteva nestroškovne dejavnike, a je subjektivna.'],
        ['Stroškovna primerjava lokacij', 'TC = FC + VC · Q za pričakovani obseg; prelomne količine pokažejo, v katerem razponu je katera lokacija najcenejša.'],
      ],
    },
    {
      id: 'mpsp-c-razmestitev-napovedi', name: 'Pojmi: vrste razmestitve in izbira metode napovedovanja', part: 'k1',
      cards: [
        ['Linijska (izdelčna) razmestitev', 'Delovna mesta po zaporedju operacij izdelka; velike količine, ozek program, kratki pretočni časi, visoke investicije, nefleksibilna.'],
        ['Skupinska (procesna, delavniška) razmestitev', 'Enake aktivnosti združene v oddelke; širok program, manjše serije, fleksibilna, a daljši pretočni časi in več zalog nedokončane proizvodnje.'],
        ['Dejanski cikel linije', 'Čas najbolj obremenjenega delovnega mesta po razporeditvi; dejanska zmogljivost = razpoložljivi čas / dejanski cikel.'],
        ['Kvalitativne metode napovedovanja', 'Ocene vodstva in prodajnikov, anketiranje kupcev, tržne raziskave, analogije; ko ni preteklih podatkov ali za nove izdelke.'],
        ['Izbira konstante glajenja α', 'Višja α hitreje sledi trajni spremembi ravni povpraševanja; nižja α bolj zgladi naključna nihanja (stabilnejše napovedi).'],
        ['Regresija pri napovedovanju', 'ŷ = a + b · x; vzročna metoda, primerna za dolgoročne napovedi; r² pove delež pojasnjene variabilnosti, ekstrapolacija je manj zanesljiva.'],
      ],
    },
    {
      id: 'mpsp-c-mrp-projekti-kakovost', name: 'Pojmi: velikost serij, MRP II, CPM in TQM', part: 'izpit',
      cards: [
        ['Serija v velikosti neto potrebe', 'Za vsako obdobje naročimo točno neto potrebo: najmanj zalog, a veliko nalogov in visoki stroški naročanja ali priprave.'],
        ['MRP z zaprto zanko in MRP II', 'Zaprta zanka doda povratno informacijo, ali je plan izvedljiv z vidika zmogljivosti; MRP II je širši sistem planiranja proizvodnih resursov.'],
        ['Računanje naprej in nazaj v mrežnem planu', 'Naprej: prvi možni začetek = največji prvi zaključek predhodnic. Nazaj: zadnji možni zaključek = najmanjši zadnji začetek naslednic.'],
        ['Krog kakovosti', 'Kakovost zagotavljajo vse funkcije: od pričakovanj kupca prek trženja, razvoja izdelka in procesa do izdelave, prodaje in povratne informacije kupca.'],
        ['Načela TQM', 'Usmerjenost h kupcu, voditeljstvo, neprekinjeno izboljševanje, vključevanje vseh zaposlenih, odločanje na podlagi dejstev, partnerstvo z dobavitelji.'],
        ['Statistična kontrola procesa proti prevzemnemu vzorčenju', 'SPC: vzorci med procesom, odločitev teče/ustavi. Prevzemno vzorčenje: vzorec iz serije, serijo sprejmemo ali zavrnemo.'],
      ],
    },
  ],
};
