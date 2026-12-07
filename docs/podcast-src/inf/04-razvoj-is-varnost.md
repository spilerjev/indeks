# Epizoda 4 — Digitalizacija in razvoj informacijskih sistemov, varnost in zaščita

Tema: Informatika. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Tri ravni načrtovanja digitalizacije

- **Strateški načrt podjetja**: poslanstvo, vizija, cilji, smernice; vsebuje tudi strateški načrt digitalizacije.
- **Prioritetni seznam delnih informacijskih sistemov**: kateri sistemi najprej, glede na ekonomsko upravičenost, usklajenost s strategijo, metode razvoja in informacijsko arhitekturo.
- **Načrt prenove ali razvoja delnega sistema**: viri, trajanje, funkcije, vodenje projekta, omejitve.
- Na strateški načrt vplivata dve smeri: **poslovne potrebe od spodaj navzgor** (prodaja hoče spletno naročanje) in **vpliv tehnologije od zgoraj navzdol** (nova tehnologija omogoči nov način poslovanja).

## Življenjski cikel informacijskega sistema (pet faz)

- **Začetek in načrtovanje**: **študija izvedljivosti** (tehnična, ekonomska, organizacijska) in načrtovanje projekta. Ekonomska upravičenost se presoja z **analizo stroškov in koristi**: izberemo alternativo z največjo razliko med dolgoročnimi koristmi in stroški.
- **Analiza**: podrobna analiza potreb z uporabniki, **podatkovni model** (entitete, relacije) in odločitev **naredi ali kupi**.
- **Izdelava ali nakup**: programiranje, testiranje programa, dokumentiranje programa, testiranje sistema, dokumentiranje sistema.
- **Uvajanje**: načrt uvajanja, **urjenje uporabnikov**, prehod na nov sistem, testiranje ustreznosti.
- **Izvajanje in vzdrževanje**: pomoč uporabnikom, popravki napak, nadgradnje. Ta faza je najdaljša in najdražja.
- Tipičen problem: vsak udeleženec (naročnik, vodja projekta, projektant, inženir, prodajalec) **razume zahteve drugače**, zato rezultat pogosto ni to, kar je naročnik želel. Zato je faza analize z uporabniki ključna.
- **Napačne odločitve**: uvedba tehnologije samo zato, ker je nova, ali vztrajanje pri zastareli. Smernice prihodnosti: nižji stroški opreme, vpliv umetne inteligence, boljša pismenost uporabnikov, omrežja 5G in 6G, povezovanje naprav interneta stvari, varstvo osebnih podatkov.
- Lastni primer: softversko podjetje Kodra za trgovino s kolesi razvija sistem naročil. V študiji izvedljivosti primerja lastni razvoj (30.000 evrov, natanko po meri) in nakup (12.000 evrov, pokrije 85 % potreb). Ker nakup pokrije več kot 80 % potreb, izbere nakup s prilagoditvami.

## Tveganje in njegovo upravljanje

- **Tveganje = P1 · P2 · L**: verjetnost grožnje krat verjetnost, da uspe, krat izguba. Lastni primer: verjetnost napada z izsiljevalskim programom v letu je 5 %, verjetnost, da uspe skozi zaščito, 20 %, izguba ob uspehu 400.000 evrov: tveganje je 0,05 · 0,20 · 400.000 = **4.000 evrov** na leto. Zaščita, ki stane 3.000 na leto in prepolovi verjetnost uspeha, se splača.
- **Štirje izidi upravljanja tveganj**: **sprejetje** (živimo z njim), **zmanjšanje** (kontrole), **prenos** (zavarovanje, zunanje izvajanje), **opustitev** preveč tvegane dejavnosti.
- **Vzroki nesreč**: napačno ravnanje človeka (tudi socialni inženiring in nenadzorovana uporaba orodij umetne inteligence), poškodbe opreme, strojne okvare, napake v programih in podatkih. Proti odpovedi diska pomaga **RAID**, polje več diskov, kjer izpad enega ne uniči podatkov.
- Primer programske napake: **prekoračitev celoštevilskega obsega**: šestnajstbitni števec po 32.767 skoči na nič.

## Računalniški kriminal

- Storilci: zaposleni (notranji), zunanji napadalci, hekerji in krekerji. Trend: potrebnega je **manj tehničnega znanja**, orodja so dostopnejša.
- Tehnike kraje: vohunski programi, beleženje tipkanja, prisluškovanje omrežju, **socialni inženiring**, ribarjenje (phishing).
- **Socialni inženiring** je psihološka manipulacija: izkorišča **človeške slabosti, ne tehničnih ranljivosti**. Klic »tukaj IT, povejte mi geslo za nujno posodobitev« obide vsak požarni zid.
- **Zloraba poslovne pošte**: napadalec ukrade geslo, nastavi tajno posredovanje pošte, tedne spremlja dopisovanje, nato na pravem računu spremeni bančni račun; denar gre k denarni muli. Je med najškodljivejšimi napadi.
- **Virus** se pripne na program in se širi, ko ga zaženemo; **črv** se širi sam po omrežju brez uporabnika; **trojanski konj** se izdaja za koristen program in v ozadju škodi; **hrošč** pa je nenamerna napaka programerja, ne zlonamerna koda.
- Avtorska pravica traja do avtorjeve smrti in še 70 let.

## Standardi in načelo CIA

- **ISO/IEC 27001** ureja sistem upravljanja varnosti, **27002** najboljše prakse; skupaj pokrivata deset področij varnosti. **ITIL** opisuje procese upravljanja storitev IT, **COBIT** kontrolne cilje (34 ciljev, 215 kontrol, 4 domene).
- **Trikotnik CIA**: **zaupnost** (do podatkov dostopajo le pooblaščeni), **celovitost** (podatki so nespremenjeni in pravilni), **razpoložljivost** (sistem deluje, ko ga potrebujemo). Izsiljevalski program napade razpoložljivost, kraja gesla zaupnost, ponarejen račun celovitost.

## Nadzor dostopa in šifriranje

- **Trije faktorji avtentikacije**: nekaj, kar **veš** (geslo), kar **imaš** (kartica, telefon), kar **si** (prstni odtis). Kombinacija dveh ali več je **večfaktorska avtentikacija**.
- **Simetrično šifriranje**: isti ključ za šifriranje in dešifriranje; hitro, a problem je **varna izmenjava ključa** (že Cezarjeva šifra). **Asimetrično**: par **javni in zasebni ključ**; sporočilo šifriramo s prejemnikovim **javnim** ključem, odpre ga le njegov **zasebni**; počasnejše. V praksi **hibrid**: z asimetričnim šifriranjem varno preneseš simetrični ključ, nato hitro šifriraš simetrično.
- **Digitalno potrdilo** izda **overitelj**; potrjuje, komu pripada javni ključ, in omogoča šifriranje, dešifriranje in elektronski podpis.
- **Elektronski podpis** je »prstni odtis« besedila, izračunan z **zgoščevalno funkcijo** in šifriran s podpisnikovim zasebnim ključem; vsaka sprememba besedila podpis razveljavi. **Digitaliziran ročni podpis** na tablici **ni** elektronski podpis.
- Lastni primer: trgovina s kolesi pošlje dobavitelju naročilo. Zgoščena vrednost naročila, šifrirana s trgovininim zasebnim ključem, je podpis; dobavitelj jo odklene s trgovininim javnim ključem iz digitalnega potrdila in primerja z lastno zgoščeno vrednostjo. Če se ujemata, naročilo ni bilo spremenjeno in res prihaja iz trgovine.

## Kaj si zapomni

1. Tri ravni načrtovanja; pet faz cikla: načrtovanje (izvedljivost), analiza (naredi ali kupi), izdelava, uvajanje (urjenje), vzdrževanje; nakup se splača nad 80 % potreb.
2. Tveganje = P1 · P2 · L; sprejmi, zmanjšaj, prenesi, opusti; CIA: zaupnost, celovitost, razpoložljivost; socialni inženiring cilja ljudi; virus, črv, trojanec, hrošč.
3. Trije faktorji avtentikacije; simetrično hitro s problemom ključa, asimetrično javni in zasebni ključ, hibrid; potrdilo od overitelja; e-podpis je šifriran prstni odtis, podpis na tablici ni e-podpis.
