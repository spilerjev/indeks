/* Statistična analiza - dopolnitev zapiskov za izpit (december 2026): časovne vrste. Dva nova razdelka, ki dopolnjujeta
   obstoječa »Časovne vrste in kazalci dinamike«, »Sestavine časovne vrste in trend« in »Sezonska sestavina«.
   Številčni zgledi so preračunani v preveri.py. */
module.exports = {
  NOTES_IZPIT: `## Trend v izpitni nalogi: ocena, kakovost, prelom (dopolnilo)

### Oznaka časa t = 1, …, N

- V izpitni nalogi in v izpisu R je čas števec obdobij: prvo opazovano obdobje ima t = 1, zadnje t = N.
- Formuli: β₁ = Σ(y − ȳ)(t − t̄) / Σ(t − t̄)² = k_yt / k_t in β₀ = ȳ − β₁ · t̄.
- β₀ je vrednost trenda pri t = 0, torej eno obdobje pred prvim opazovanjem. Vsebinsko ni nujno smiselna.
- Če čas označiš tako, da je Σt = 0 (…, −1, 0, 1, …), dobiš isto premico; konstanta je takrat vrednost v srednjem obdobju. Napoved je enaka, če za napovedno obdobje vzameš pravi t.
- O parametrih trenda ne preizkušamo domnev: vrsta zajame celotno obdobje (ni vzorec), zaporedne vrednosti pa niso neodvisne.

> **Zgled (toplotne črpalke).** Prodaja (sto kosov) 2020 do 2024: 18, 21, 25, 26, 30; t = 1, …, 5, t̄ = 3, ȳ = 24. k_yt = 12 + 3 + 0 + 2 + 12 = 29, k_t = 10, β₁ = 2,9, β₀ = 24 − 2,9 · 3 = 15,3. T = 15,3 + 2,9t: trend se vsako leto poveča za 290 kosov. Napoved za 2026 (t = 7): 15,3 + 2,9 · 7 = 35,6 sto kosov.

### Indeksi: prehodi in povprečna rast

- Iz indeksov s stalno osnovo v verižne: V_t = 100 · I_t / I_(t−1).
- Iz verižnih v indeks s stalno osnovo: zmnožiš koeficiente dinamike K = V / 100 od osnovnega do opazovanega leta in pomnožiš s 100.
- Povprečni koeficient dinamike je geometrijska sredina koeficientov; enak je (y_N / y₁)^(1/(N − 1)). Aritmetična sredina verižnih indeksov rast preceni.
- Razlika dveh indeksov s stalno osnovo je v indeksnih točkah, ne v odstotkih: s 120 na 132 je 12 točk, a 10 % rasti.

> **Zgled (verižni indeksi).** Verižni indeksi 2022, 2023, 2024: 106, 112, 97. Indeks 2024 glede na 2021: 100 · 1,06 · 1,12 · 0,97 = 115,2. Povprečni koeficient: 1,1516^(1/3) = 1,048, torej povprečna letna rast 4,8 % (aritmetična sredina verižnih indeksov bi dala 5 %).

### Eksponentni trend po korakih

1. Logaritmiraš vrednosti: log y (desetiški logaritem).
2. Za log y oceniš linearni trend: log β₁ = Σ(log y − povprečje log y)(t − t̄) / Σ(t − t̄)², log β₀ = povprečje log y − log β₁ · t̄.
3. Antilogaritmiraš: β₁ = 10^(log β₁), β₀ = 10^(log β₀); log β₀ in log β₁ sama nimata vsebinske razlage.
4. Razlaga: trend se na časovno enoto spremeni za (100 · β₁ − 100) %. β₁ je vedno pozitiven.
5. Kakovost (MSE, ρ²) računaš iz netransformiranih odklonov y − T; njihova vsota ni nujno 0.

> **Zgled (uporabniki aplikacije).** Uporabniki (tisoč) v petih letih: 20, 25, 32, 40, 51 (t = 1, …, 5). Povprečje log y = 1,5028, Σ(log y − povprečje)(t − t̄) = 1,0172, k_t = 10. log β₁ = 1,0172 / 10 = 0,10172 → β₁ = 1,2639; log β₀ = 1,5028 − 3 · 0,10172 = 1,1976 → β₀ = 15,76. Trend raste za 26,4 % na leto; napoved za t = 7: 15,76 · 1,2639⁷ = 81,2 tisoč. Preprosti povprečni koeficient (51 / 20)^(1/4) = 1,2637 je tu skoraj enak β₁, ker je rast zelo enakomerna.

### Kakovost prileganja: MSE in ρ²

| Mera | Formula | Razlaga |
|---|---|---|
| MSE | Σ(y − T)² / N = k_e / N | absolutna mera v kvadratih enot pojava; nižja je boljša |
| ρ² | 1 − k_e / k_y | delež celotne variabilnosti pojava, ki ga predstavlja variabilnost trendnih vrednosti; višji je boljši |

- Funkciji trenda primerjaš le, če je pojav v obeh v isti obliki (y, ne log y).
- MSE deliš z N, ne z N − 2 (to bi bila ocena variance odklonov v regresiji).

> **Zgled (nadaljevanje toplotnih črpalk).** Trendne vrednosti 18,2, 21,1, 24,0, 26,9, 29,8; odkloni −0,2, −0,1, 1,0, −0,9, 0,2. k_e = 1,90, MSE = 1,90 / 5 = 0,38; k_y = 86, ρ² = 1 − 1,90 / 86 = 0,978. Variabilnost trendnih vrednosti predstavlja 97,8 % variabilnosti prodaje.

### Strukturni prelom in Chowov preizkus

- Če se je sredi obdobja spremenila raven ali naklon (nov zakon, vstop konkurenta), ena funkcija trenda ne opiše dobro nobenega podobdobja.
- Postopek: oceniš trend za celo obdobje (vsota kvadratov odklonov k_e,celota) in ločena trenda za obe podobdobji (k_e,ločeno = vsota obeh).
- H₀: ni strukturnega preloma (parametri so v obeh podobdobjih enaki).
- F = ((k_e,celota − k_e,ločeno) / k) / (k_e,ločeno / (n₁ + n₂ − 2k)), m₁ = k, m₂ = n₁ + n₂ − 2k, k = število parametrov (pri linearnem trendu 2).
- Predpostavka: odkloni v obeh podobdobjih so neodvisni in normalni z enako varianco.

> **Zgled (prelom).** n₁ = n₂ = 6, linearni trend (k = 2): k_e,celota = 540, k_e,ločeno = 200. F = (340 / 2) / (200 / 8) = 6,8 > F(0,05; 2; 8) = 4,46, zato H₀ zavrneš in modeliraš vsako podobdobje posebej.

### Kako izbereš obliko trenda

- Najprej linijski grafikon: smer, oblika, morebitni prelom.
- Približno enake prve diference (absolutne spremembe) → linearni trend; približno enaki verižni indeksi (relativne spremembe) → eksponentni trend.
- Primerjaš MSE in ρ² obeh funkcij (iz netransformiranih odklonov).
- Preveriš smiselnost napovedi: linearni trend padajočega pojava lahko da negativno napoved, eksponentni nikoli.

### Zapis rešitve pri nalogi s trendom

1. Časovna enota (leto, četrtletje), pojav y in merska enota, oznaka časa (t = 1 za …).
2. Utemeljitev oblike (diference ali verižni indeksi, MSE).
3. Funkcija trenda z vstavljenimi parametri; razlaga β₁ z enotami (absolutno ali v %).
4. Napoved: pravi t, vrednost z enoto in stavek »ob predpostavki, da bodo dejavniki delovali enako kot v opazovanem obdobju«.

## Periodična komponenta: metoda kvocientov po korakih (dopolnilo)

### Perioda in časovna enota znotraj periode

| Podatki | Perioda | M (enot v periodi) | Indeksi |
|---|---|---|---|
| urni | dan | 24 | urni |
| dnevni | teden | 7 | dnevni |
| mesečni | leto | 12 | mesečni sezonski |
| četrtletni | leto | 4 | četrtletni sezonski |

- Sezonska komponenta je periodična komponenta s periodo enega leta.
- Število period L je število ponovitev nihaja v podatkih (npr. 6 let mesečnih podatkov: L = 6).

### Kaj izloči posamezen korak

- Model: y = T · C · P · I.
- Centrirana drseča sredina čez celo periodo (r = M) izloči P in I: ostane T · C.
- Kvocient K = y / ȳ izloči T · C: ostane P · I.
- Povprečje kvocientov iste enote znotraj periode izloči slučajne vplive; modificirano povprečje (brez največjega in najmanjšega kvocienta) še enkratne.

### Centrirana drseča sredina

- Liho M = 2i + 1: navadno povprečje M zaporednih členov, pripada srednjemu.
- Sodo M = 2i: vzameš M + 1 členov, prvi in zadnji imata težo ½, vsoto deliš z M: ȳ_t = (½ y_(t−i) + y_(t−i+1) + … + y_(t+i−1) + ½ y_(t+i)) / M.
- Za prvih i in zadnjih i obdobij sredine ni (pri mesečnih podatkih 6 na vsakem koncu).

### Pet korakov na zgledu

> **Zgled (četrtletna prodaja, tri leta).** Prodaja: 1. leto 62, 88, 124, 70; 2. leto 68, 96, 136, 77; 3. leto 74, 103, 140, 83.
> a) Centrirane drseče sredine od 3. četrtletja 1. leta do 2. četrtletja 3. leta: 86,75, 88,5, 91,0, 93,375, 95,0, 96,625, 98,0, 99,25.
> b) Kvocienti K = y / ȳ: 1,429, 0,791, 0,747, 1,028, 1,432, 0,797, 0,755, 1,038.
> c) Povprečja po četrtletjih: 1. četrtletje 0,7512, 2. 1,0329, 3. 1,4305, 4. 0,7939; vsota 4,0085.
> d) in e) Popravni faktor c = 4 / 4,0085 = 0,9979; sezonski indeksi 75,0, 103,1, 142,7, 79,2 (vsota 400).

### Razlaga periodičnega indeksa

- P_m primerja enoto periode s povprečno enoto iste periode: P = 142,7 pomeni, da je v 3. četrtletju prodaja v povprečju 42,7 % nad četrtletnim povprečjem leta; P = 75,0 pomeni 25 % pod njim.
- Če so vsi indeksi približno 100, periodičnosti ni.

### Pogoste napake pri periodični komponenti

- Necentrirana sredina pri sodem M: povprečje štirih četrtletij pripada sredini med dvema četrtletjema, zato kvocienta y / ȳ z njim ne računaš; najprej centriraš.
- Vsota indeksov ni 100 · M: pozabljen popravni faktor. Preveri vsoto, preden indekse razlagaš.
- Indeks razložen kot rast: P = 120 ne pomeni rasti za 20 % glede na prejšnje obdobje, ampak 20 % nad povprečno enoto periode.
- Napoved brez sezone: trend da raven povprečne enote periode, zato ga za konkretno četrtletje ali mesec pomnožiš s P / 100.
- Napačen t v napovedi: t šteje obdobja od začetka vrste (pri četrtletjih 4 na leto, pri mesecih 12 na leto).

### Desezoniranje in napoved v praksi

- Desezonirana vrednost y / P · 100 vsebuje T · C · I; z njo primerjaš zaporedna obdobja brez vpliva sezone.
- Napoved iz trenda: T_t · P_m / 100 (t je zaporedna številka obdobja, P_m indeks ustrezne enote periode).
- Napoved iz letne vrednosti: (letna napoved / M) · P_m / 100.

> **Zgled (desezoniranje).** Prodaja v 3. četrtletju 1 427 enot (P = 142,7), v 4. četrtletju 990 enot (P = 79,2). Desezonirano: 1 000 in 1 250 enot. Dejanska prodaja je padla za 30,6 %, desezonirana pa je zrasla za 25 %.
`,
};
