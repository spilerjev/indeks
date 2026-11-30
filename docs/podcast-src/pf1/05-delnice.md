# Epizoda 5 — Vrednotenje delnic

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Delnica in obveznica

| | Obveznica | Delnica |
|---|---|---|
| Plačila | dogovorjeni kuponi in glavnica | dividende po sklepu skupščine, niso obljubljene |
| Zapadlost | da | ne |
| Ob stečaju | poplačilo pred lastniki | lastniki zadnji, le preostanek |
| Zahtevana donosnost | nižja | višja (večje tveganje) |

## Donosnost delnice v enem obdobju

**r = D₁/P₀ + (P₁ − P₀)/P₀** = dividendna donosnost + kapitalska donosnost.

**Lasten primer:** delnico kupiš za 48 €, prejmeš dividendo 1,80 € in jo prodaš za 51 €.
- dividendna donosnost 1,80 / 48 = **3,75 %**;
- kapitalska donosnost 3 / 48 = **6,25 %**;
- skupaj **10 %**. Če bi jo prodal za 45 €, bi bila skupna donosnost 3,75 % − 6,25 % = **−2,5 %**.

**Dan brez dividende:** prvi dan, ko kupec ne dobi več dividende, tečaj pade približno za znesek dividende. Vrednost dividende se preseli na račun delničarja.

## Model diskontiranih dividend

Vrednost delnice je **sedanja vrednost vseh pričakovanih dividend**, diskontiranih z zahtevano donosnostjo lastnikov r_E.

**Stalna dividenda (večna renta):** P = D / r_E. Primer: dividenda 3 €, r_E = 12 % → **25 €**.

**Stalna rast (Gordonov model):** **P₀ = D₁ / (r_E − g)**, kjer je **D₁ = D₀ · (1 + g)** in velja r_E > g.
- **Lasten primer:** zadnja izplačana dividenda D₀ = 2,40 €, rast 4 %, r_E = 10 %. D₁ = 2,40 · 1,04 = 2,496 € → P₀ = 2,496 / 0,06 = **41,60 €**.
- **Najpogostejša napaka:** v števec dati D₀. Potem dobiš 2,40 / 0,06 = 40 €, kar je napačno.
- **Občutljivost:** če rast zraste na 6 %, je D₁ = 2,544 € in P₀ = 2,544 / 0,04 = **63,60 €** (+53 %). Ko se g približa r_E, vrednost »eksplodira«; dolgoročno rast ne more presegati rasti gospodarstva.

**Obrnjen Gordon — zahtevana donosnost iz tečaja:** **r_E = D₁ / P₀ + g**. Primer: tečaj 50 €, pričakovana dividenda 2 €, rast 5 % → 4 % + 5 % = **9 %**.

**Od kod rast:** **g ≈ b · ROE**, kjer je b delež zadržanega dobička (1 − izplačilno razmerje), ROE pa donosnost novih naložb. Primer: podjetje izplača 40 % dobička (b = 0,6), ROE je 12 % → g ≈ **7,2 %**.
- Rast poveča vrednost le, če so nove naložbe donosnejše od zahtevane donosnosti. Če podjetje zadrži dobiček za naložbe z donosnostjo pod r_E, vrednost delnice pade.

## Sestavljeni model

Najprej hitra rast nekaj let, nato stalna rast. Postopek: napoveš dividende hitre rasti, nato z Gordonom izračunaš **preostalo vrednost** ob koncu hitre rasti in vse diskontiraš na danes.

**Lasten primer:** D₀ = 1,00 €, dve leti rast 20 %, nato 5 % v neskončnost, r_E = 12 %.
- D₁ = 1,20 €; D₂ = 1,44 €; D₃ = 1,44 · 1,05 = 1,512 €.
- Preostala vrednost ob koncu 2. leta: P₂ = D₃ / (0,12 − 0,05) = 1,512 / 0,07 = **21,60 €**.
- P₀ = 1,20 / 1,12 + (1,44 + 21,60) / 1,12² = 1,07 + 18,37 = **19,44 €**.
- Večina vrednosti je v preostali vrednosti, zato je ocena zelo občutljiva na dolgoročno rast.

## Odkupi delnic in prosti denarni tok

- Podjetja izplačujejo denar tudi z **odkupom lastnih delnic**. Ker je delnic manj, ima vsaka večji delež v prihodnjih izplačilih.
- Podjetje, ki dividend ne izplačuje, vrednotimo s **prostim denarnim tokom (FCF)**:
  1. vrednost podjetja = FCF₁ / (WACC − g);
  2. vrednost lastniškega kapitala = vrednost podjetja − neto dolg (ali + neto denarna sredstva);
  3. vrednost delnice = vrednost lastniškega kapitala / število delnic.
- **Lasten primer:** FCF prihodnje leto 12 mio €, WACC 9 %, rast 3 % → vrednost podjetja 12 / 0,06 = **200 mio €**; neto dolg 50 mio € → lastniški kapital **150 mio €**; 5 mio delnic → **30 € na delnico**.
- Pozor: pri FCF diskontiramo z **WACC** (denar za vse vlagatelje), pri dividendah pa z **r_E** (denar samo za lastnike).

## Cene in informacije

Tečaj se spremeni, ko se spremenijo **pričakovanja** o prihodnjih denarnih tokovih ali tveganju, ne le ob objavi rezultatov. Slaba novica lahko zniža pričakovane dividende (števec) ali poveča zahtevano donosnost (imenovalec).
