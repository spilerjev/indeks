# Epizoda 3 — Časovna vrednost denarja

Tema: Poslovne finance. Lastna razlaga snovi z lastnimi primeri.

## Evro danes je vreden več kot evro jutri

- Denar danes lahko naložimo in zasluži obresti, prihodnost je negotova, inflacija pa zmanjšuje kupno moč.
- Zato zneske iz različnih trenutkov **preračunamo na isti trenutek**, preden jih primerjamo ali seštejemo.

## Prihodnja in sedanja vrednost

- **FV = PV · (1 + r)ⁿ**. Lasten primer: 1.500 € pri 4 % za 6 let → 1.500 · 1,04⁶ = **1.897,98 €**.
- Pri enostavnem obrestovanju bi dobili le 1.500 · (1 + 0,04 · 6) = 1.860 €. Razlika so **obresti na obresti** (obrestno-obrestni račun); pri dolgih obdobjih postane velika.
- **PV = FV / (1 + r)ⁿ** (diskontiranje). Lasten primer: koliko je danes vrednih 20.000 €, ki jih dobiš čez 8 let, pri 5 %? 20.000 / 1,05⁸ = **13.536,79 €**.

## Pogostost pripisa obresti in efektivna obrestna mera

- Če se obresti pripisujejo m-krat na leto: mera na obdobje = r / m, število obdobij = n · m.
- **Efektivna obrestna mera (EOM)** = (1 + r/m)ᵐ − 1 — dejanska letna donosnost ali strošek.
- Lasten primer pri nominalni meri 6 %: četrtletni pripis → **6,14 %**, mesečni → **6,17 %**. Več pripisov = višja EOM.
- m pomeni, **kolikokrat na leto se obresti pripišejo**, ne število mesecev.
- Pri potrošniških kreditih EOM vključuje tudi stroške kredita, zato je lahko precej višja od obrestne mere.
- Nasvet: najprej izračunaj obrestno mero na obdobje (npr. 6 % / 12 = 0,5 %), nato računaj naprej.

## Anuitete in večna renta

**Anuiteta** = enaki zneski v enakih presledkih.
- **Sedanja vrednost:** PV = C · [1 − (1 + r)⁻ⁿ] / r. Formula da vrednost **eno obdobje pred prvim plačilom**.
- **Prihodnja vrednost:** FV = C · [(1 + r)ⁿ − 1] / r. Formula da vrednost **ob zadnjem plačilu**.

**Lasten primer — posojilo za avto:** 15.000 €, 5 let, 6 % letno, letni obrok na koncu leta.
- Anuitetni faktor = (1 − 1,06⁻⁵) / 0,06 = 4,2124 → obrok = 15.000 / 4,2124 = **3.560,95 €**.
- Skupaj plačaš 17.804,73 €; razlika so obresti.
- **Preostali dolg** po dveh plačanih obrokih = sedanja vrednost treh preostalih obrokov = **9.518,45 €**.

**Lasten primer — varčevanje:** 200 € na mesec, 10 let, 3 % letno (0,25 % na mesec, 120 vplačil).
- FV = 200 · (1,0025¹²⁰ − 1) / 0,0025 = **27.948,28 €**; vplačal si 24.000 €, ostalo so obresti.

**Večna renta:** **PV = C / r**. Lasten primer: 600 € na leto v neskončnost pri 4 % → **15.000 €**; pri 5 % le 12.000 €. Vrednost je zelo občutljiva na obrestno mero.

## Neenaki denarni tokovi

Če zneski niso enaki, **anuitetne formule ne smeš uporabiti**; vsak tok diskontiraš posebej.
- Lasten primer: 300 € čez eno leto, 400 € čez dve, 500 € čez tri, pri 8 %: 300/1,08 + 400/1,08² + 500/1,08³ = **1.017,63 €**.
- To je ena najpogostejših napak: za neenake zneske nekdo vzame povprečje in anuitetno formulo.

## Koliko časa?

- n = ln(FV / PV) / ln(1 + r). Lasten primer: podvojitev pri 6 % → ln 2 / ln 1,06 = **11,9 let**, zato **12 let** (čas nikoli ne zaokrožimo navzdol, ker se denar po 11,8 leta še ni podvojil).
- **Pravilo 72:** 72 / 6 = 12 let — hiter približek za podvojitev.

## Nominalna in realna obrestna mera

- **Fisherjeva enačba:** (1 + nominalna) = (1 + realna) · (1 + inflacija) → realna = (1 + nom) / (1 + inf) − 1.
- Lasten primer: nominalna 5 %, inflacija 3 % → realna = 1,05 / 1,03 − 1 = **1,94 %** (približek 5 − 3 = 2 %).
- Varčevalni račun z 2 % pri inflaciji 4 % → realno **−1,92 %**: kupna moč pada, čeprav stanje na računu raste.
- **Doslednost:** nominalne denarne tokove diskontiramo z nominalno mero, realne z realno.
