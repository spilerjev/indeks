# Epizoda 5 — Umetna inteligenca, veriženje blokov in elektronsko poslovanje

Tema: Informatika. Lastna razlaga snovi z lastnimi, izmišljenimi primeri (podjetja v primerih niso resnična).

## Umetna inteligenca: osnove

- **Umetna inteligenca** je programska oprema, ki opravlja naloge, ki sicer zahtevajo človeško kognicijo. Spekter sega od **ozke** (en nalogo: prepoznava slik) do **splošne** (karkoli, kar zmore človek), ki je še ni.
- **Tesslerjev izrek**: umetna inteligenca je karkoli, kar še ni bilo narejeno; ko postane rutinsko (črkovalnik, navigacija), tega nihče več ne imenuje umetna inteligenca.
- Mejniki: leta 1950 Turingov članek o računalniški inteligenci, leta 1956 na konferenci v Dartmouthu McCarthy uvede izraz, leta 1997 šahovski računalnik premaga svetovnega prvaka, od leta 2022 generativni pogovorni modeli.
- **Hierarhija**: umetna inteligenca obsega **strojno učenje** (uči se iz podatkov brez eksplicitnega programiranja), to obsega **globoko učenje** (nevronske mreže z mnogimi plastmi), to pa **generativno umetno inteligenco** (ustvarja besedilo, slike, zvok).

## Veliki jezikovni modeli

- Delovanje: **tokenizacija** (besedilo razbije na koščke), **vdelovanje** (vsak košček postane vektor pomena), **samo-pozornost** (model uteži, kateri koščki so povezani), nevronska mreža, izhod **žeton po žeton, verjetnostno**. Primer pomenske aritmetike: kralj − moški + ženska ≈ kraljica.
- Izboljšave z **učenjem iz človeških povratnih informacij**: ljudje ocenjujejo odgovore, model se prilagaja.
- **Halucinacije so lastnost, ne hrošč**: model odgovarja **statistično verjetno**, ne nujno resnično. Bolj specifično in redko vprašanje pomeni večjo verjetnost halucinacije, ker je v podatkih manj opore.
- Druge omejitve: **pristranskost** (slabi podatki, slabi odgovori), nerazumevanje konteksta in sarkazma, visoki stroški, **presečni datum znanja**.
- **Model proti orodju**: model je inteligenca, orodje je vmesnik, ki model pokliče in doda iskanje ali dokumente. Isti model v različnih orodjih da različno izkušnjo.
- Regulativa: **evropski akt o umetni inteligenci** razvršča sisteme po tveganju (nesprejemljivo, visoko, omejeno, minimalno), **GDPR** varuje osebne podatke. Tveganja: globoki ponaredki, dezinformacije, ciljano ribarjenje, **umetna gotovost** (model zveni prepričano, tudi ko se moti).
- Lastni primer: trgovina s kolesi uvede pogovornega pomočnika za stranke. Ko stranka vpraša za zelo redek model, pomočnik samozavestno navede neobstoječo težo in ceno. Rešitev: pomočnik odgovarja le iz kataloga trgovine (orodje z dokumenti), za vse drugo pa preusmeri na človeka.

## Veriženje blokov

- **Veriženje blokov** je tehnologija **porazdeljenih** (decentraliziranih) podatkovnih zbirk na osnovi **porazdeljene glavne knjige**: vsak udeleženec ima kopijo, vsak nov dogodek potrdi **večina** udeležencev, **brez centralnega posrednika**. Zapisov za nazaj ni mogoče spremeniti, ker so bloki kriptografsko veriženi.
- Veriženje blokov **ni le kriptovaluta**: je infrastrukturna tehnologija, kot internet ni bil le elektronska pošta.
- **Pametne pogodbe**: programi v verigi blokov, ki se **samodejno izvršijo**, ko so izpolnjeni pogoji; prva platforma zanje je zaživela leta 2015. Moto: koda je zakon.
- **Izzivi**: **skalabilnost** (prve verige zmorejo le nekaj do nekaj deset transakcij na sekundo, kartični sistemi več deset tisoč), **poraba energije** (rudarjenje največje verige porabi več elektrike kot celotna srednje velika država), podvajanje podatkov pri vsakem vozlišču, regulacija, nezaupanje, koncentracija moči v združenjih rudarjev in napadi z večino.
- Prihodnost: digitalne valute centralnih bank, decentraliziran splet, decentralizirane finance, decentralizirane avtonomne organizacije, alternativa mednarodnim bančnim nakazilom.
- Lastni primer: pekarna Zrno z dobaviteljem moke sklene pametno pogodbo: ko senzor v skladišču potrdi prevzem 500 kilogramov, se plačilo sproži samo, brez računa in čakanja na odobritev.

## Elektronsko poslovanje

- **E-trgovanje** (e-commerce) je nakup, prodaja in izmenjava prek omrežij. **E-poslovanje** (e-business) je širše: tudi sodelovanje s partnerji, učenje na daljavo, sodelovanje zaposlenih.
- Razvoj: bančni elektronski prenos sredstev → **računalniška izmenjava podatkov** (nadomesti papirne listine, sprva le za velika podjetja) → internet.
- **Vrste** po udeležencih: **B2B** (med podjetji, največ transakcij), **B2C** (podjetje potrošniku), **C2C** (med potrošniki, oglasniki), **G2B** (država podjetjem: javni razpisi, davek), **G2C** (država državljanom: dohodnina), **G2G**.
- **E-tržnica**: veliko ponudnikov in povpraševalcev na enem mestu; **vertikalna** (ena panoga) ali **funkcijska** (ena funkcija, na primer prevozi). **Javna** tržnica: kupuje kdor koli. **Zasebna**: za oskrbo lastnika, na primer skupna tržnica več proizvajalcev, da zmanjšajo moč dobaviteljev.
- **E-trgovina** prodaja blago enega prodajalca; **e-blagovnica** združuje več neodvisnih e-trgovin; **e-oglasnik** je preprosta e-tržnica s fiksno ceno.
- **Modeli prihodkov**: prodaja, **provizija od transakcij** (glede na število in obseg), **naročnina**, **oglaševanje** (plača se prostor), **provizija za preusmerjanje** (plača se po številu preusmerjenih obiskovalcev ali nakupov).
- **Zaloge, ki jih vodi dobavitelj**: zaloge pri trgovcu spremlja dobavitelj; ko padejo pod mejo, sistem **samodejno sproži naročilo**. Pekarna Zrno ne naroča moke več sama; mlinar vidi silos in dostavi, ko je prazen do tretjine.
- **Oskrbovalna veriga**: **preprosta** z izločanjem posrednikov (proizvajalec prodaja neposredno) in **skrajšana** z e-poslovanjem med obstoječimi členi.
- **Slabosti** za podjetja: konflikti med prodajnimi kanali (lastna spletna trgovina proti trgovcem), visoke naložbe, ostrejša konkurenca. Za posameznike: prevare in ogrožena zasebnost.

## Kaj si zapomni

1. Umetna inteligenca obsega strojno učenje, to globoko učenje, to generativno; jezikovni modeli delajo žeton po žeton verjetnostno, zato halucinirajo; model proti orodju; evropski akt razvršča po tveganju.
2. Veriženje blokov: porazdeljena glavna knjiga, potrditev večine, brez posrednika; pametne pogodbe se izvršijo same; izzivi skalabilnost, energija, regulacija.
3. E-trgovanje proti e-poslovanju; B2B največ, B2C, C2C, G2B, G2C; javna proti zasebni tržnici; modeli prihodkov; zaloge pri dobavitelju.
