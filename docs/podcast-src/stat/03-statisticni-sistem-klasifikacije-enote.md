# Epizoda 3 — Statistični sistem, klasifikacije in statistične enote

Tema: Osnove statistike. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Evropski statistični sistem

- **Evropski statistični sistem** vodi **Eurostat**, statistični urad Evropske unije, ki usklajuje metodologijo, da so podatki med državami primerljivi. V Sloveniji je glavni izvajalec **Statistični urad Republike Slovenije (SURS)**; poleg njega podatke zbirajo še pooblaščeni izvajalci, na primer centralna banka.
- **Metapodatki** so **podatki o podatkih**: kaj točno meri posamezna številka, kdaj in kako je bila zbrana, katera klasifikacija je uporabljena. Brez metapodatkov je številka neuporabna.

## Klasifikacije

- Klasifikacije so dogovorjeni šifranti, ki omogočajo primerjavo. **NACE** je evropska klasifikacija dejavnosti, njena slovenska različica je **SKD**. Osnova za NACE je **ISIC**, klasifikacija Združenih narodov.
- Za blago in carino velja **HS** (harmonizirani sistem). **PRODCOM** zajema industrijske proizvode, **CPA** proizvode po dejavnosti (vsak proizvod je povezan z dejavnostjo, ki ga tipično proizvaja).
- Lastni primer: pekarna je po SKD v dejavnosti proizvodnje kruha, njen kruh je v CPA proizvod te dejavnosti, pri izvozu pa dobi šifro HS za carino. Tri šifre za isto stvar, vsaka za svoj namen.

## Glavna dejavnost

- Podjetje ima lahko več dejavnosti. **Glavna dejavnost** je tista z **največ zaposlenimi** (oziroma največjo dodano vrednostjo).
- Pri več hierarhičnih ravneh se uporabi **metoda od zgoraj navzdol**: najprej ugotovimo, katero **področje** ima največ zaposlenih, znotraj njega kateri oddelek, in tako navzdol do razreda. Ne izberemo preprosto razreda z največ zaposlenimi, ker lahko več manjših razredov istega področja skupaj prevlada.
- Lastni primer: podjetje Morje ima 30 zaposlenih v trgovini na drobno, 18 v restavraciji in 15 v baru. Če bi gledali samo razrede, zmaga trgovina. Po metodi od zgoraj navzdol pa restavracija in bar spadata v isto področje gostinstva s 33 zaposlenimi, kar je več kot 30 v trgovini. Glavna dejavnost je gostinstvo, znotraj njega restavracija.

## Štiri vrste statističnih enot

- Iste podatke o podjetju razvrstimo v štiri vrste enot, vsako po svojem kriteriju.
- **Podjetje** (institucionalna oziroma pravna enota): ena na pravni subjekt. Kriterij je **pravni status**.
- **Lokalna enota (LE)**: podjetje ali njegov del na **enem naslovu**. Število lokalnih enot je število **različnih lokacij**. Kriterij je **geografija**. Na enem naslovu je vedno ena lokalna enota, tudi če tam tečeta dve dejavnosti.
- **Enota enovrstne dejavnosti (EED)**: del podjetja, ki opravlja **eno vrsto dejavnosti** (eno šifro), ne glede na lokacijo. Število je število **različnih šifer**. Kriterij je **dejavnost**.
- **Lokalna enota enovrstne dejavnosti (LEVED)**: **ena dejavnost na eni lokaciji**. Število je število **dejansko obstoječih parov** lokacija–šifra. Kriterij sta **lokacija in dejavnost hkrati**.
- Pozor: LEVED **ni** produkt števila lokacij in števila šifer. Šteješ samo kombinacije, ki res obstajajo.

## Lastni primer: podjetje Morje

- Podjetje Morje ima tri lokacije. V Kopru opravlja trgovino na drobno. V Izoli opravlja trgovino na drobno in gostinstvo. V Piranu opravlja samo gostinstvo.
- **Podjetje**: 1.
- **Lokalne enote**: 3 (Koper, Izola, Piran), ker so tri naslovi.
- **Enote enovrstne dejavnosti**: 2 (trgovina, gostinstvo), ker sta samo dve različni šifri, čeprav se vsaka pojavi na dveh lokacijah.
- **Lokalne enote enovrstne dejavnosti**: 4 (Koper–trgovina, Izola–trgovina, Izola–gostinstvo, Piran–gostinstvo). Ne 3 · 2 = 6, ker v Kopru ni gostinstva in v Piranu ni trgovine.
- **Skupaj**: 1 + 3 + 2 + 4 = **10 enot**.
- Mini pravilo: **LE šteje naslove, EED šteje šifre, LEVED šteje pare (naslov, šifra)**.

## Zakaj toliko vrst enot

- Različne statistike potrebujejo različne enote: regionalna statistika (koliko zaposlenih je v obalni regiji) potrebuje lokalne enote; statistika dejavnosti (koliko ustvari gostinstvo) potrebuje enote enovrstne dejavnosti; finančna statistika (bilance) potrebuje podjetje kot pravno enoto. Če bi vse šteli po podjetju, bi celotno Morje pripisali trgovini v Kopru, kjer je sedež, čeprav največ ljudi dela v gostinstvu.

## Kaj si zapomni

1. Eurostat na vrhu, SURS doma; metapodatki so podatki o podatkih; NACE/SKD za dejavnosti, ISIC osnova, HS blago, PRODCOM proizvodi, CPA proizvodi po dejavnosti.
2. Glavna dejavnost po zaposlenih, od zgoraj navzdol po ravneh.
3. Podjetje 1; LE = naslovi; EED = šifre; LEVED = obstoječi pari naslov–šifra, ne produkt.
