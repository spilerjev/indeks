# Epizoda 2 — Podatkovne baze in elektronske komunikacije

Tema: Informatika. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Podatkovna baza

- **Podatkovna baza** je strukturirana zbirka medsebojno povezanih podatkov na računalniškem nosilcu. Je **integrirana**: podatki služijo mnogim uporabnikom z **minimalnim podvajanjem**. Naslov kupca je zapisan enkrat, uporabljajo ga prodaja, dostava in računovodstvo.
- **Entiteta** je predmet ali dogodek, ki ga opazujemo (kupec, naročilo). **Atribut** je lastnost entitete (ime, datum). **Domena** je množica dopustnih vrednosti atributa (ocena od 1 do 10). **Entitetni tip** je vzorec za vse entitete iste vrste (KUPEC).
- Vrste atributov: **sestavljeni** (naslov iz ulice, kraja in poštne številke), **elementarni** (poštna številka), **izpeljani** (starost iz datuma rojstva), **večvrednostni** (več telefonskih številk).

## Relacijski model

- Podatki so v **dvodimenzionalnih tabelah**: vrstica je ena entiteta, stolpec je en atribut, vrednosti so elementarne, **vrstni red vrstic ni pomemben**.
- **Glavni ključ** enolično loči vrstice (v shemi podčrtan); **sestavljeni ključ** je iz več atributov. **Tuji ključ** je atribut, ki vsebuje vrednost glavnega ključa druge tabele in tako **poveže** tabeli.
- **Povezava ena proti mnogo**: en kupec ima mnogo naročil; v tabelo NAROČILO damo tuji ključ ID kupca.
- **Povezava mnogo proti mnogo** (kupec kupuje mnogo izdelkov, izdelek kupuje mnogo kupcev) se **ne da** zapisati neposredno. Razrešimo jo z **vmesno tabelo**, katere ključ sestavljata ključa obeh tabel.
- Lastni primer: pekarna Zrno ima tabeli KUPEC (ID kupca, ime, naslov) in IZDELEK (ID izdelka, ime, cena). Ker en kupec kupi več izdelkov in en izdelek kupi več kupcev, dodamo vmesno tabelo NAKUP (ID kupca, ID izdelka, datum, količina), kjer sta ID kupca in ID izdelka tuja ključa in skupaj z datumom tvorita sestavljeni glavni ključ.
- **Operacije**: izbor vrstic (samo kupci iz Kranja), izbor stolpcev (samo imena), **združevanje** tabel po skupnih atributih (kupci z njihovimi nakupi).
- **Sistem za upravljanje podatkovnih baz** skrbi za tvorbo baze, uporabo, **celovitost** (ni naročila brez kupca), **zaščito** (pravice dostopa) in **varnostne kopije**. Načrtovanje podpirajo orodja **CASE**.

## Večdimenzionalni model

- Za odločanje podatke uredimo v **kocko**: stranice so **dimenzije** (izdelek, regija, čas), elementi so **mere** (vrednost prodaje). Vprašanje »koliko kruha smo prodali na Gorenjskem v novembru« je ena celica kocke. V relacijski bazi to zapišemo z **zvezdno shemo**: osrednja tabela mer in okrog nje tabele dimenzij.

## Elektronske komunikacije

- **Komunikacijski sistem** sestavljajo terminalne naprave, povezave in vozlišča. Pot sporočila se določi s **preklapljanjem** (vnaprej vzpostavljena pot) ali z **usmerjanjem paketov** (vsak paket potuje sam, lahko po drugi poti).
- **Model OSI** ima sedem ravni: 1 fizična (kabli, signali), 2 povezave (Ethernet), 3 omrežje (IP, naslavljanje in usmerjanje), 4 transportna (zanesljiv prenos), 5 seja, 6 predstavitvena (oblika, šifriranje), 7 aplikacijska (elektronska pošta, splet). Vsaka raven uporablja storitve spodnje in jih ponuja zgornji.
- **LAN**, krajevno omrežje: lastnik medija je lastnik omrežja, je hitro in poceni, povezuje ga stikalo. **WAN**, prostrano omrežje: zakupljene povezave in hrbtenice. **Usmerjevalnik** povezuje omrežja in usmerja pakete po naslovih IP.
- **Internet** je omrežje omrežij s protokolom **TCP/IP**. **Svetovni splet** je le **ena storitev** interneta: hiperbesedilni dokumenti v HTML, protokol HTTP, model odjemalec–strežnik. Elektronska pošta je druga storitev, prenos datotek tretja.
- **DNS** pretvarja domenska imena v naslove IP; je hierarhičen in decentraliziran, zato en izpad ne ustavi vsega.
- **Intranet** je informacijski sistem podjetja na tehnologiji TCP/IP, dostopen le zaposlenim. **Ekstranet** povezuje intranete več podjetij (pekarna in njeni dobavitelji). **VPN** je šifrirana povezava prek javnega omrežja, kot zaseben tunel skozi internet.
- **Trinivojska arhitektura**: predstavitvena raven (kar vidi uporabnik), raven poslovnih pravil (logika: popust nad 100 evrov) in podatkovna raven (baza). Ločitev omogoča, da spremenimo videz brez spreminjanja pravil.
- **Računalništvo v oblaku**: računalniški viri kot **storitev prek interneta**. Lastnosti: samopostrežba, hitra elastičnost (več strežnikov v minutah), merjena storitev (plačaš po porabi), univerzalen dostop. Prednosti: predvidljivi stroški, dostop od koder koli, brez lastnih strežnikov.
- Lastni primer: pekarna Zrno preseli naročilni sistem v oblak. Pred prazniki, ko naročila poskočijo, ponudnik samodejno dodeli več zmogljivosti; januarja plača manj. Blagajne v poslovalnicah dostopajo prek VPN, dobavitelj moke pa prek ekstraneta vidi stanje zalog.

## Kaj si zapomni

1. Baza je integrirana zbirka; entiteta, atribut, domena; relacijski model: tabele, glavni in tuji ključ; mnogo proti mnogo se razreši z vmesno tabelo s sestavljenim ključem.
2. Kocka: dimenzije in mere, zvezdna shema.
3. OSI sedem ravni; LAN proti WAN; internet je omrežje omrežij, splet le ena storitev; DNS; intranet, ekstranet, VPN; trinivojska arhitektura; oblak: samopostrežba, elastičnost, merjena storitev.
