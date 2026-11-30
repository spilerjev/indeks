# Epizoda 6 — Tveganje, razpršitev, beta in CAPM

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Tveganje ene naložbe

- **Tveganje** je verjetnost, da bo izid drugačen od pričakovanega (tudi navzgor). Netvegana naložba ima en sam izid in σ = 0.
- **Pričakovana donosnost E[r] = Σ p · r**; **varianca σ² = Σ p · (r − E[r])²**; **standardni odklon σ** = koren variance; **koeficient variacije CV = σ / E[r]** (tveganje na enoto donosnosti).
- Pri scenarijih z verjetnostmi **ne delimo z n − 1**; to delamo le pri preteklih (zgodovinskih) donosnostih.

**Lasten primer — delnica X v treh scenarijih:** recesija (0,25): −10 %; normalno (0,5): 12 %; razcvet (0,25): 30 %.
- E[r] = 0,25 · (−10) + 0,5 · 12 + 0,25 · 30 = **11 %**.
- σ² = 0,25 · 21² + 0,5 · 1² + 0,25 · 19² = 110,25 + 0,5 + 90,25 = **201** → σ = **14,2 %**; CV = 1,29.

**Nenaklonjenost tveganju** ne pomeni izogibanja tveganju, ampak **zahtevo po nagradi**: za več tveganja vlagatelji zahtevajo višjo pričakovano donosnost (premijo). Zato so delnice dolgoročno prinesle več kot obveznice.

## Portfelj in razpršitev

- **E[r_p] = w₁ · E[r₁] + w₂ · E[r₂]**.
- **σ_p² = w₁²σ₁² + w₂²σ₂² + 2 · w₁ · w₂ · ρ · σ₁ · σ₂**; kovarianca = ρ · σ₁ · σ₂.
- Če je korelacija ρ manjša od 1, je tveganje portfelja **manjše od tehtanega povprečja** tveganj.

**Lasten primer:** 60 % v delnici A (E 8 %, σ 12 %), 40 % v delnici B (E 14 %, σ 25 %), ρ = 0,2.
- E[r_p] = 0,6 · 8 + 0,4 · 14 = **10,4 %**.
- σ_p² = 0,36 · 144 + 0,16 · 625 + 2 · 0,6 · 0,4 · 0,2 · 12 · 25 = 51,84 + 100 + 28,8 = **180,6** → σ_p = **13,4 %**.
- Tehtano povprečje σ bi bilo 0,6 · 12 + 0,4 · 25 = 17,2 %. Razpršitev je zmanjšala tveganje za skoraj 4 odstotne točke, pričakovana donosnost pa je ostala tehtano povprečje.

**Sistematično in nesistematično tveganje:**
- **Nesistematično** (specifično) izvira iz dogodkov v podjetju (nov izdelek, tožba, menjava uprave). V portfelju se neodvisni dogodki izravnajo → z razpršitvijo ga **odpravimo**.
- **Sistematično** (tržno) izvira iz dogodkov v gospodarstvu (recesija, obrestne mere, inflacija, cene energije) in prizadene vsa podjetja v isti smeri → **ostane**.
- Že okoli deset do dvajset delnic odpravi večino nesistematičnega tveganja.
- **Trg ne plača premije za tveganje, ki ga lahko vlagatelj skoraj brez stroškov odpravi z razpršitvijo.** Zato šteje le sistematično tveganje.

## Beta

- **Beta** meri občutljivost delnice na trg: naklon premice, če donosnosti delnice pojasnjujemo z donosnostmi tržnega portfelja.
- **β = ρ_im · σ_i / σ_m.** Primer: korelacija s trgom 0,6, σ delnice 30 %, σ trga 15 % → β = 0,6 · 30 / 15 = **1,2**.
- β = 1: giblje se kot trg; β < 1: manj sistematičnega tveganja (npr. oskrba z vodo, hrana); β > 1: več (ciklične panoge, visoki fiksni stroški, veliko dolga).
- Delnica z velikim σ ima lahko nizko beto, če je večina njenega tveganja specifičnega. Zahtevana donosnost je odvisna od **bete, ne od celotnega σ**.
- **Beta portfelja** je tehtano povprečje bet: 50 % z β 0,8, 30 % z β 1,2 in 20 % z β 1,5 → 0,4 + 0,36 + 0,30 = **1,06**.

## CAPM

**E[rᵢ] = r_f + βᵢ · (E[r_m] − r_f)** — zahtevana donosnost = netvegana donosnost + beta × premija za tržno tveganje.
- **r_f**: donosnost najvarnejših državnih vrednostnih papirjev.
- **Premija za tržno tveganje (MRP)** = E[r_m] − r_f. **Past:** če naloga pove »premija za tržno tveganje je 5 %«, je to že cel oklepaj; ne odštevaš še enkrat r_f. Če pa pove »donosnost tržnega portfelja je 8 %« in r_f = 3 %, je premija 8 − 3 = 5 %.
- **Lasten primer:** r_f = 3 %, premija 5 %, β = 1,2 → 3 + 1,2 · 5 = **9 %**.
- Če inflacija dvigne r_f za 2 odstotni točki in premija ostane enaka: 5 + 1,2 · 5 = **11 %**.

**Premica trga vrednostnih papirjev (SML):** na osi x je beta, na osi y zahtevana donosnost; začne se pri r_f (β = 0), gre skozi tržni portfelj (β = 1), naklon je premija za tržno tveganje.
- Delnica **nad SML** (pričakovana donosnost višja od zahtevane) je **podcenjena** → kupi. Primer: β = 1,4, zahtevana 3 + 1,4 · 5 = 10 %, analitiki pričakujejo 12 % → podcenjena.
- Delnica **pod SML** je **precenjena**.
- Zahtevana donosnost delničarjev je za podjetje **strošek lastniškega kapitala r_E**.
- CAPM je približek: premija za tržno tveganje je najbolj negotov parameter (ocene okoli 4–8 %), v praksi ga kljub temu uporablja večina finančnih direktorjev.
