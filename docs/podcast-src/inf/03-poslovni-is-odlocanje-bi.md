# Epizoda 3 — Poslovni informacijski sistemi, odločanje in poslovna inteligenca

Tema: Informatika. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Transakcijski sistemi in poslovna inteligenca

- **Transakcijski informacijski sistemi (TPS)** podpirajo osnovno dejavnost: zbirajo in hranijo podatke o **ponavljajočih se transakcijah** (naročila, računi, plače). Operacije so preproste in vnaprej znane, zato so skoraj povsem avtomatizirani. Delujejo na **operativni ravni**, podatki morajo biti **natančni** do centa.
- **Poslovnointeligenčni sistemi (BI)** podpirajo **načrtovanje in nadzor**. Vhod so podatki iz transakcijskih sistemov; primerjajo dejansko z načrtovanim. Podatki so **agregirani** in ne nujno zelo natančni (prodaja po regijah na tisoč evrov natančno), rezultati se uporabljajo znotraj organizacije.
- Lastni primer: v trgovini s kolesi blagajna vsak račun zapiše na cent natančno (transakcijski sistem). Vodja ob koncu meseca pogleda prodajo po znamkah v primerjavi z načrtom (poslovna inteligenca); zanj je 48 tisoč proti 50 tisoč dovolj.

## Celovite programske rešitve

- **ERP**, celovita programska rešitev, je **en informacijski sistem s centralno bazo** za vse oddelke: nabava, proizvodnja, zaloge, finance, prodaja, kadri. Naročilo, vneseno v prodaji, takoj vidi skladišče in računovodstvo.
- Težave: zahtevna uvedba in vprašanje, **ali prilagoditi rešitev procesom ali procese rešitvi**. Nakup se splača, če rešitev pokrije **vsaj 80 %** potreb; preostalo prilagodimo.
- **Tipi podatkov**: **organizacijski** (struktura podjetja, skladišča), **matični** (o kom ali čem: kupci, dobavitelji, materiali; se redko spreminjajo) in **transakcijski** (posledica izvajanja procesa: količina, datum, znesek naročila; nastajajo nenehno).
- **Otoki informacij**: nepovezane baze in sistemi v eni organizaciji, podatki se podvajajo, informacije ne pretekajo. **Funkcijski silosi**: vsak oddelek vidi le svoje, nihče nima pregleda nad celotnim procesom.
- Obseg povezovanja: individualno, skupinsko, organizacijsko, **medorganizacijsko** (z dobavitelji in kupci).
- Lastni primer: trgovina s kolesi ima naročila v enem programu, zaloge v preglednici, računovodstvo pri zunanjem servisu. Ko kupec vpraša, kdaj pride kolo, prodajalec kliče skladišče. To so otoki; po uvedbi celovite rešitve vidi vse na enem zaslonu.

## Upravljanje in odločanje

- **Upravljalna zanka**: podsistem **operativnih** procesov (peka, prodaja) in podsistem **upravljalnih** procesov (načrtovanje, nadzor). Izhodi enega so vhodi drugega: operativa pošilja podatke, uprava vrača odločitve. To je **povratna zveza**.
- **Problem** je razlika med **želenim in dejanskim stanjem**. Upravljalno dejanje izbiramo ob upoštevanju **omejitev** sistema in okolja. Lastni primer: želimo računalnik za obdelavo videa (želeno stanje), imamo 800 evrov (omejitev); brez jasnega želenega stanja in omejitev izbira ni mogoča.
- **Simonov model odločanja**: **spoznavanje** (da problem obstaja), **oblikovanje** (možne rešitve), **izbira** (optimalna ali zadovoljiva rešitev). V praksi pogosto vzamemo prvo dovolj dobro rešitev, ne najboljše.
- **Štiri vrste odgovorov informacijskega sistema**: **opisni** (kaj se je zgodilo: podatki in vizualizacija), **razlagalni** (zakaj), **napovedni** (kaj bo, kaj če), **predpisovalni** (kaj storiti: predlogi in optimizacija).
- Problemi so **strukturirani** (optimizacija zalog, da se rešiti po postopku), **polstrukturirani** in **nestrukturirani** (izbira direktorja).

## Poslovna inteligenca: skladišče, OLAP, rudarjenje

- Poslovna inteligenca ima dva dela: **kakovostni integrirani podatki** v podatkovnem skladišču, ki jih napolni **transformacijski in integracijski sloj** (poenotenje šifer in oblik, čiščenje podvojenih in napačnih zapisov), ter **dostop in analiza**.
- **Podatkovno skladišče** je **integrirano**, urejeno **po poslovnih področjih**, vsebuje **zgodovinske** podatke s časovno dimenzijo, je **nespremenljivo** (podatki se ne popravljajo, le dodajajo) in hrani **detajlne in sumarne** podatke. **Področno skladišče** je podmnožica za en oddelek in je najprimernejši vir za sprotno analizo.
- **OLAP**: managerji si **sami** pripravijo poglede, kot v vrtilni tabeli. Operacije: **vrtanje v globino** (iz leta na mesece), **zvijanje** (iz mesecev na leto), **vrtenje** (zamenjava vrstic in stolpcev), **rezanje** (podkocka: samo ena regija) in **prikaz izjem** (celice, ki odstopajo).
- **Podatkovno rudarjenje**: **avtomatizirano** iskanje **prej neznanih** vzorcev in pravil v velikih količinah podatkov. Razlika: OLAP je **uporabniško vodeno** (uporabnik ve, kaj išče), rudarjenje je **podatkovno vodeno** (algoritem najde, česar nismo pričakovali).
- Lastni primer: vodja trgovine s kolesi z OLAP preveri, ali je prodaja čelad v Ljubljani padla (ve, kaj išče). Rudarjenje pa samo odkrije, da kupci, ki kupijo otroško kolo, v treh mesecih pogosto kupijo še nosilec za avto, česar nihče ni iskal.
- Uporaba v odnosih s kupci: segmentacija, profili kupcev, analiza nakupne košarice, navzkrižno trženje, obdržanje kupca, ciljanje reklam.
- **Nadzorna plošča**: ključni kazalniki, grafično, integrirano in pravočasno, z možnostjo vrtanja v globino.

## Kaj si zapomni

1. Transakcijski sistemi: operativna raven, natančno, avtomatizirano; poslovna inteligenca: načrtovanje in nadzor, agregirano; ERP ena baza za vse, matični proti transakcijskim podatkom, otoki in silosi.
2. Upravljalna zanka s povratno zvezo; problem je razlika med želenim in dejanskim ob omejitvah; Simon: spoznavanje, oblikovanje, izbira; odgovori opisni, razlagalni, napovedni, predpisovalni.
3. Skladišče: integrirano, po področjih, zgodovinsko, nespremenljivo; OLAP uporabniško vodeno (vrtanje, zvijanje, vrtenje, rezanje), rudarjenje podatkovno vodeno.
