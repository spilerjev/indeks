/* Poslovne finance 1 - dopolnitev zapiskov za del izpit (december 2026). Vsak ### razdelek je dopolnilo k istoimenskemu ## poglavju v obstoječih zapiskih. Zgledi preračunani v preveri.py. */
module.exports = {
  NOTES_IZPIT: `## Analiza tveganja investicijskega projekta

### Napovedi denarnih tokov in modeli (dopolnilo)

- Kakovost NSV je kakovost napovedi denarnih tokov. Najbolj negotove so cene (energija, surovine) in količine, zato jih preverimo z občutljivostjo, scenariji in simulacijo.
- Vse več podjetij povpraševanje in cene napoveduje z modeli strojnega učenja. Model lahko izboljša osnovno napoved, ne odpravi pa negotovosti.
- Tri pasti modelov:
  - preveliko prilagajanje preteklim podatkom: model se nauči tudi šuma, preteklost pojasni odlično, prihodnost slabo;
  - strukturni prelom: ko se razmere nenadoma spremenijo (npr. skok cen energije), pretekli vzorci ne veljajo več;
  - slaba razložljivost: uprava ne vidi, katere predpostavke vodijo napoved, zato jih težko preveri in zagovarja.
- Delitev dela: model da osnovno napoved, finančnik postavi scenarije, oceni tveganje in sprejme odločitev.
- Pri simulaciji Monte Carlo upoštevamo korelacije: če sta količina in cena pozitivno povezani, slabi izidi nastopajo skupaj. Simulacija brez korelacije podceni standardni odklon NSV in verjetnost, da je NSV negativna.

### Točka preloma cene pri energetskem projektu (dopolnilo)

- Pri projektih, ki nadomestijo nakup energije, je ključna spremenljivka cena energije. Finančna točka preloma pove, pri kateri ceni je NSV enaka nič.
- Notranjo ceno ogljika obravnavamo kot senčno korist izognjenih izpustov: prištejemo jo denarnim tokovom, a je ne obdavčimo, ker ni dejanski priliv. Tako točka preloma cene pade.

> **Zgled (sušilnica lesa).** Žaga vgradi sistem za vračanje toplote: naložba 300 000 €, doba 10 let, amortizacija 30 000 € na leto, prihranek 1 500 MWh plina po 40 €/MWh, vzdrževanje 9 000 € na leto, davek 20 %, r = 7 % (DFA = 7,0236).
> - Denarni tok = (60 000 − 9 000 − 30 000) · 0,8 + 30 000 = 46 800 €; NSV = 46 800 · 7,0236 − 300 000 = 28 704 €.
> - Točka preloma: potreben denarni tok = 300 000 / 7,0236 = 42 713 €, potreben EBIT = (42 713 − 30 000) / 0,8 = 15 892 €, cena = (15 892 + 9 000 + 30 000) / 1 500 = 36,59 €/MWh. Cena lahko pade za dobrih 8 %.
> - Računovodska točka preloma (EBIT = 0): (9 000 + 30 000) / 1 500 = 26 €/MWh.
> - Z notranjo ceno 60 €/t za 300 t CO₂ na leto (18 000 € senčne koristi) mora prihranek pokriti le 42 713 − 18 000 = 24 713 € denarnega toka, zato je točka preloma 21,59 €/MWh.

## Viri financiranja podjetja

### Dolina smrti, poslovni angeli in zasebni trgi (dopolnilo)

- Dolina smrti: zgodnja faza (ideja, seme, zagon), ko podjetje porablja denar, prihodkov pa skoraj nima. Prvi viri (FFF: lastna sredstva, prijatelji, sorodniki in »tepci«) hitro pošlejo.
- Poslovni angeli vlagajo lasten denar, zgodaj in v manjših zneskih, pogosto z znanjem in poznanstvi. Skladi tveganega kapitala vlagajo zbran denar vlagateljev v poznejših krogih.
- Kapital tveganih skladov se seli v poznejše faze in v manj podjetij. Zagonska podjetja zato težje dobijo prvi kapital, pomembnejši so angeli in javni skladi.
- Zasebni naložbeni skladi (private equity) vlagajo v obstoječa podjetja; pogost posel je odkup borzne družbe in umik z borze (public-to-private).
- Zasebni trgi kapitala rastejo, zato številna podjetja kapital dobijo brez borze in se izognejo razkritjem in stroškom kotacije.

### Skupni strošek javne ponudbe (dopolnilo)

- Celotni strošek = marža banke + drugi neposredni stroški + podcenjenost. Podcenjenost ni na nobenem računu, a je pogosto največja sestavina.
- Neposredni stroški imajo velik stalen del, zato so v odstotku zneska najvišji pri majhnih izdajah.

> **Zgled (izdaja 2,5 mio delnic po 16 €).** Bruto znesek 40 mio €, marža banke 6,5 % (2,6 mio €), drugi neposredni stroški 0,9 mio €: neposredni stroški 3,5 mio € = 8,75 %. Prvi dan tečaj zapre pri 18,40 €: podcenjenost 15 % oziroma 6 mio €. Skupni strošek 9,5 mio € = 23,75 % bruto zneska. Če banke izkoristijo opcijo green shoe (15 % izdaje), podjetje proda še 375 000 delnic in dobi dodatnih 375 000 · 16 · 0,935 = 5,61 mio €.

### Stopnjevanje kupona trajnostno vezane obveznice (dopolnilo)

- Kupon (ali marža posojila) se zviša, če podjetje do dogovorjenega datuma ne doseže cilja, in včasih zniža, če ga doseže. Obveznico vrednotimo kot obveznico s spremenljivim kuponom: diskontiramo pričakovane kupone.
- Strošek za podjetje: dodatne obresti so davčno priznane, zato ga računamo po davkih.
> **Zgled.** Izdaja 100 mio €, pribitek 0,25 o. t. ob nedoseganju cilja, davek 22 %: dodatne obresti 250 000 € na leto, po davkih 195 000 €.

## Struktura kapitala

### Dolg kot disciplina: problem prostega denarnega toka (dopolnilo)

- Problem prostega denarnega toka (Jensen): uprava zrelega podjetja z velikim denarnim tokom in malo dobrimi projekti presežek rada porabi za naložbe brez pozitivne NSV. Fiksne obveznosti dolga ta denar odvzamejo.
- Korist discipline z zadolženostjo pada, stroški agentov med lastniki in upniki (zamenjava sredstev, premajhno investiranje) pa rastejo; optimum je, kjer se izenačita.

### Zadolženost po državah in panogah (dopolnilo)

- Zadolženost v praksi pogosto merimo kot (dolg + najemi) / (dolg + najemi + tržna kapitalizacija). Najeme prištejemo, ker so fiksne obveznosti, podobne dolgu.
- Pri tržnih vrednostih visoki tečaji delnic znižajo delež dolga, čeprav podjetja dolga niso odplačala. Država z visokimi vrednotenji je lahko zato »malo zadolžena«.
- Med državami se zadolženost močno razlikuje (davki, bančni ali tržni sistem, vrednotenja, sestava gospodarstva).
- Po panogah: največ dolga imajo nepremičnine, energetika, telekomunikacije in promet, najmanj programska oprema, farmacija in polprevodniki (razlogi so v tabeli zgoraj).

### Ciljni delež dolga in napotki finančnim direktorjem (dopolnilo)

- Ankete kažejo, da ima večina podjetij ciljni delež dolga, a večinoma prožen ali delno strog; strog cilj ima le manjšina. Delež podjetij brez cilja se med državami zelo razlikuje.
- Podjetja se cilju približujejo postopoma, ker prilagajanje stane (izdaje, odkupi, predčasno poplačilo). Optimalne strukture zato v vsakem trenutku ne dosežejo.
- Napotki finančnim direktorjem sledijo tabeli dejavnikov zgoraj; dodatno: če uprava meni, da trg delnice podcenjuje, se izogiba izdaji delnic, izdajo pa tempira ob visokih tečajih.
- V praksi podjetja upoštevajo tako teorijo tehtanja (ciljni delež) kot teorijo vrstnega reda (najprej notranji viri).

## Dividendna politika

### Izplačila v praksi: Evropa, ZDA in glajenje (dopolnilo)

- Velika podjetja lastnikom izplačajo velik del dobička. Skupni delež izplačil je v ZDA in Evropi podoben, razlikuje pa se oblika: v ZDA prevladujejo odkupi lastnih delnic, v Evropi dividende.
- Delež podjetij, ki sploh izplačujejo dividende, je dolgo upadal (»izginjajoče dividende«). Dividende izplačujejo predvsem velika, dobičkonosna in zrela podjetja.
- Finančni direktorji se najbolj izogibajo znižanju dividende na delnico in si prizadevajo za stabilno, glajeno dividendo. Dividendo zvišajo le, če verjamejo, da jo bodo lahko ohranili.
- Zato začasne presežke raje izplačajo z odkupom lastnih delnic ali posebno dividendo: odkup ni obljuba za prihodnost, redna dividenda pa dejansko je.
- Od oblike izplačila so odvisni prožnost, signal in obdavčitev, ne pa znesek prostega denarnega toka, ki ga dobijo lastniki.
- Skupni delež izplačila = (dividende + odkupi) / čisti dobiček; skupna donosnost izplačil = (dividende + odkupi) / tržna kapitalizacija.

## Upravljanje obratnega kapitala

### Optimalni obseg denarja in terjatev (dopolnilo)

- Optimalni obseg denarja C*: oportunitetni stroški (izgubljeni donos) z obsegom denarja rastejo, transakcijski stroški (prodaje kratkoročnih naložb) padajo. C* je pri najnižji vsoti. Višje obrestne mere C* znižajo, dražje transakcije ga zvišajo.
- Optimalni obseg terjatev T*: stroški držanja terjatev (financiranje, slabe terjatve, upravljanje) z obsegom rastejo, oportunitetni stroški izgubljene prodaje padajo. T* je, kjer se dodatni strošek izenači z dodatno koristjo.

### Analiza spremembe kreditne politike po korakih (dopolnilo)

- Popusti: pripadajo samo kupcem, ki plačajo do roka za popust, zato slabe terjatve izločimo: popusti = prodaja · (1 − delež slabih terjatev) · delež plačil s popustom · stopnja popusta.
- Povprečni dnevi vezave terjatev so tehtano povprečje dni plačila; terjatve = prodaja / 365 · dnevi vezave.
- Stroški financiranja terjatev = terjatve · delež spremenljivih stroškov · obrestna mera (financiramo stroške, vezane v terjatvah).
- Odpisi = delež slabih terjatev · prodaja. Na koncu primerjamo čisti dobiček obeh politik; donosnost naložbe v terjatve = sprememba čistega dobička / povečanje terjatev.

### Izterjava po korakih (dopolnilo)

- Spremljanje: vrednost terjatev, povprečni dnevi vezave in starostna struktura (koliko terjatev zamuja in koliko dni).
- Izterjava poteka postopno: opomin, telefonski stik in dogovor o poplačilu, nato agencija ali sodišče. Pri kreditni analizi kupcev danes pomagajo bonitetne ocene in modeli iz plačilne zgodovine.

### Takojšnja plačila, odprto bančništvo in napovedi (dopolnilo)

- Takojšnja plačila: denar je na računu prejemnika v nekaj sekundah, vse dni v letu. Vezava denarja se skrajša, potrebna rezerva se zmanjša.
- Odprto bančništvo: pregled stanj in tokov vseh računov pri različnih bankah na enem mestu in v realnem času.
- Načrt denarnih tokov dopolnijo modeli, ki prilive napovedujejo iz plačilne zgodovine kupcev; finančnik postavi scenarije in ukrepe.

### Financiranje dobavne verige (dopolnilo)

- Faktoring: dobavitelj proda terjatve; strošek sta diskont in provizija, cena je odvisna od bonitete dobavitelja oziroma njegovih kupcev.
- Obratni faktoring: pobudo da kupec; banka ali platforma dobaviteljem plača račune prej, cena temelji na boniteti kupca, ki je pogosto boljša. Dobavitelj dobi cenejši denar, kupec stabilnejšo dobavno verigo.
- Dinamični diskonti: kupec plača prej z lastnim denarjem, popust pa je odvisen od števila dni do zapadlosti.
- Presoja je enaka kot pri kreditu dobavitelja: efektivno letno mero vira primerjamo z donosom ali stroškom sproščenega denarja.

> **Zgled (dinamični diskont).** Kupec plača 30 dni pred zapadlostjo in dobi 0,75 % popusta. LOM = 0,75 / 99,25 · 365 / 30 = 9,19 %, EAR = (1 + 0,75 / 99,25)^(365/30) − 1 = 9,59 %. Če ima kupec presežek denarja na depozitu z nižjo obrestno mero, se predčasno plačilo splača.

### Dejanska obrestna mera kreditne linije (dopolnilo)

- Za črpani del plačamo obresti, za nečrpani provizijo. Minimalno stanje zmanjša razpoložljivo glavnico, a le za denar, ki ga moramo držati dodatno (denar, ki je že na računu, šteje).
- DOM = (obresti + provizija) / (črpani znesek − dodatno potrebno stanje) · m / n.

> **Zgled.** Linija 1 mio € za eno leto, vse leto črpanih 600 000 €, obrestna mera 6,5 %, provizija 0,3 % za nečrpani del, minimalno stanje 15 % črpanega zneska, na računu že 30 000 €. Obresti 39 000 €, provizija 1 200 €, dodatno stanje 90 000 − 30 000 = 60 000 €, na voljo 540 000 €. DOM = 40 200 / 540 000 = 7,44 %.
`,
};
