/* Temelji trženja - trženje na osnovi sodobnih tehnologij (16. 12. 2026): vsebine porabnikov in znamke, personalizacija,
   navidezna in obogatena resničnost, metaverzum, umetna inteligenca. Lastne formulacije, izmišljena podjetja; zapiski so
   v trz-dop-zapiski.js. id vprašanja je stalen (CLAUDE.md); dodelil ga je node assign-ids.js. */
const { withId } = require('../ids-lib');
const Q = (id, q, options, correct, explanation) => withId(id, { q, options, correct, explanation });

const vprasanja = [
  Q('i58e1ca7f40', 'Pohodnica na svojem profilu brez kakršnega koli plačila objavi fotografije nahrbtnika znamke Planika in ga pohvali. Za kakšno vsebino gre?', [
    'Za sponzorirano uporabniško ustvarjeno vsebino',
    'Za vsebino znamke, povezano z izdelkom',
    'Za nesponzorirano UGC, povezano z znamko',
    'Za vsebino znamke, nepovezano z izdelkom'], 2,
    'Vsebino je ustvarila porabnica sama in zanjo ni dobila plačila, zato je nesponzorirana uporabniško ustvarjena vsebina (UGC), povezana z znamko. Vsebino znamke (BGC) bi objavila Planika sama.'),
  Q('i8e89b2bac5', 'Znamka Planika vplivnežu plača, da na svojem kanalu objavi posnetek pohoda s Planikinim nahrbtnikom. Kaj drži?', [
    'Gre za nesponzorirano UGC, zato je ni treba posebej označiti',
    'Gre za sponzorirano UGC, ki mora biti jasno označena kot oglas',
    'Gre za vsebino znamke, ker jo je znamka v celoti sama posnela',
    'Gre za trženje od ust do ust, ki ga podjetje ne more spodbujati'], 1,
    'Vsebino je ustvaril vplivnež, a za plačilo, zato je to sponzorirana uporabniško ustvarjena vsebina. Plačano sodelovanje je treba označiti kot oglas, sicer gre za prikrito oglaševanje.'),
  Q('i40d8e9e37c', 'Banka objavlja serijo kratkih humorističnih posnetkov o študentskem življenju, v katerih svojih storitev sploh ne omenja. Kam jih uvrstimo?', [
    'Vsebina znamke, povezana z izdelkom',
    'Sponzorirana vsebina, ki jo ustvarijo porabniki',
    'Uporabniško ustvarjena vsebina, nepovezana z znamko',
    'Vsebina znamke, nepovezana z izdelkom'], 3,
    'Posnetke ustvari banka sama (vsebina znamke, BGC), z njenimi storitvami pa niso povezani. Namen je zabava in krepitev odnosa s ciljno skupino, ne predstavitev izdelka.'),
  Q('i546b435a2a', 'Kaj je za znamko hkrati glavna prednost in glavno tveganje nesponzorirane uporabniško ustvarjene vsebine?', [
    'Visoki stroški priprave, a popoln nadzor nad sporočilom',
    'Velika verodostojnost, a znamka nad vsebino nima nadzora',
    'Natančno ciljanje segmentov, a zelo majhen doseg objav',
    'Pravna varnost uporabe, a nizka verodostojnost sporočila'], 1,
    'Porabniki spontanim objavam drugih porabnikov bolj zaupajo kot oglasom. Ker pa jih ustvarjajo porabniki, znamka ne more določiti, kaj in kako bodo napisali; negativne objave se širijo enako hitro.'),
  Q('i85d9784435', 'Spletna knjigarna Bralnica vsakemu kupcu na podlagi njegovih preteklih nakupov in brskanja prikaže drugačen izbor priporočenih knjig. Kako imenujemo ta pristop?', [
    'Prilagajanje po meri, ker kupec sam sestavi izbor',
    'Množično trženje z enotno ponudbo za vse kupce',
    'Personalizacija, ker ponudbo prilagodi podjetje',
    'Demografsko segmentiranje po starosti kupcev'], 2,
    'Pri personalizaciji podjetje samo prilagodi ponudbo posamezniku na podlagi podatkov o njem. Pri prilagajanju po meri (kustomizaciji) porabnik sam izbere ali sestavi lastnosti izdelka.'),
  Q('i3963b962b1', 'Kolesarska trgovina omogoča, da si kupec na spletni strani sam izbere barvo, velikost in napis na kolesarski majici. Za kaj gre?', [
    'Za prilagajanje po meri (kustomizacijo)',
    'Za personalizacijo na podlagi podatkov',
    'Za lokacijsko trženje prek telefona',
    'Za obogateno resničnost pri nakupu'], 0,
    'Kupec sam določi lastnosti izdelka, zato je to prilagajanje po meri (kustomizacija). Če jo podjetje omogoča v velikem obsegu, govorimo o množičnem prilagajanju. Personalizacijo bi na podlagi podatkov izvedlo podjetje.'),
  Q('i1991a44ab1', 'Kaj opisuje paradoks personalizacije in zasebnosti?', [
    'Bolj ko je ponudba prilagojena, manj podatkov podjetje potrebuje',
    'Personalizacija je dovoljena le pri porabnikih, ki niso dali privolitve',
    'Porabniki želijo prilagojene ponudbe, a jih skrbi zbiranje podatkov zanje',
    'Zasebnost je pomembna samo pri nakupih v fizičnih trgovinah'], 2,
    'Personalizacija potrebuje osebne podatke, prav njihovo zbiranje pa porabnike skrbi. Pretirana personalizacija deluje vsiljivo; podjetje potrebuje pravno podlago po GDPR in mora pojasniti, kaj s podatki počne.'),
  Q('ib850f5ba67', 'Trgovina s pohištvom Lesnik ponudi aplikacijo, ki prek kamere telefona postavi navidezen kavč v kupčevo dnevno sobo. Katero tehnologijo uporablja?', [
    'Navidezno resničnost (VR)',
    'Obogateno resničnost (AR)',
    'Metaverzum z avatarji',
    'Napovedno analitiko'], 1,
    'Obogatena resničnost resničnemu okolju (dnevni sobi v kameri) doda digitalne elemente. Pri navidezni resničnosti bi bil uporabnik z očali potopljen v povsem računalniško ustvarjeno okolje.'),
  Q('id0affa387d', 'Kaj loči navidezno resničnost (VR) od obogatene resničnosti (AR)?', [
    'VR deluje samo prek kamere telefona, AR pa samo z očali za VR',
    'VR prikazuje samo slike izdelkov, AR pa tudi njihove cene',
    'VR uporabljajo le igre, AR pa le spletne trgovine z oblačili',
    'VR uporabnika potopi v ustvarjeno okolje, AR pa dopolni resnično'], 3,
    'Pri VR je celotno okolje računalniško ustvarjeno (praviloma očala ali čelada), pri AR pa vidimo resnično okolje z dodanimi digitalnimi elementi (najpogosteje prek telefona).'),
  Q('i56a7b80aaf', 'Kaj z vidika trženja najbolje opiše metaverzum?', [
    'Trajni skupni navidezni svetovi, v katerih avatarji tudi kupujejo',
    'Spletna trgovina, ki izdelke prikaže na tridimenzionalnih fotografijah',
    'Forum, na katerem si člani skupnosti znamke izmenjujejo nasvete',
    'Aplikacija, ki pošlje kupon, ko porabnik pride v nakupovalno središče'], 0,
    'Metaverzum so trajni, skupni tridimenzionalni navidezni svetovi, kjer se ljudje kot avatarji srečujejo in kupujejo tudi digitalne izdelke. Forum je spletna skupnost, kupon ob prihodu pa lokacijsko trženje.'),
  Q('i2213a776dd', 'Ponudnik pretočnih vsebin iz podatkov o gledanju oceni, kateri naročniki bodo verjetno odpovedali naročnino, in jim pravočasno ponudi ugodnost. Katera uporaba umetne inteligence je to?', [
    'Generativna UI, ki pripravi novo vsebino',
    'Pogovorni vmesnik za odgovore porabnikom',
    'Dinamično oblikovanje cen glede na zaloge',
    'Napovedna analitika vedenja porabnikov'], 3,
    'Napovedna (prediktivna) analitika iz podatkov oceni verjetno prihodnje vedenje posameznika. Generativna UI ustvarja besedila in slike, klepetalni robot odgovarja, dinamične cene pa se spreminjajo s povpraševanjem.'),
  Q('i0b0c006eb6', 'Agencija z generativno UI izdela realističen posnetek, v katerem znana igralka priporoča izdelek, čeprav ga ni nikoli uporabila in za to ni dala soglasja. Kaj drži?', [
    'Posnetek je dovoljen, če je dovolj kakovosten in ga gledalci sploh ne prepoznajo',
    'Gre za globoki ponaredek, ki mora biti označen; brez soglasja krši njene pravice',
    'Akt o UI prepoveduje vsako uporabo generativne UI v oglaševanju',
    'Zadošča, da agencija uporabo UI na kratko omeni v splošnih pogojih spletne strani'], 1,
    'Realističen umetno ustvarjen posnetek resnične osebe je globoki ponaredek. Evropski akt o umetni inteligenci zahteva, da je tak posnetek označen kot umetno ustvarjen; uporaba podobe brez soglasja pa posega v pravice osebe in zavaja porabnike. Generativne UI v oglaševanju akt na splošno ne prepoveduje.'),
];

const kartice = [
  ['UGC in BGC', 'UGC: vsebine, ki jih ustvarijo porabniki (nesponzorirane ali sponzorirane, povezane z znamko ali ne). BGC: vsebine znamke, povezane ali nepovezane z izdelkom. UGC: verodostojnost, a brez nadzora; sponzorirano označi kot oglas.'],
  ['Personalizacija in prilagajanje po meri', 'Personalizacija: ponudbo prilagodi podjetje na podlagi podatkov. Prilagajanje po meri (kustomizacija): porabnik sam izbere lastnosti izdelka. Paradoks: porabniki želijo prilagojeno ponudbo, a jih skrbi zbiranje podatkov.'],
  ['VR in AR', 'VR: povsem ustvarjeno okolje, potopitev (očala). AR: resnično okolje z dodanimi digitalnimi elementi (telefon). Uporaba: preizkus pred nakupom, navidezni saloni, doživetja znamke.'],
  ['Metaverzum in UI v trženju', 'Metaverzum: trajni skupni navidezni svetovi, avatarji, digitalni izdelki. UI: napovedna analitika, priporočila, klepetalni roboti, generativne vsebine, dinamične cene; globoki ponaredki morajo biti označeni.'],
];

module.exports = {
  decks: [{ id: 'trz-sodobne-tehnologije', name: 'Trženje na osnovi sodobnih tehnologij', questions: vprasanja }],
  cards: [{ id: 'trz-c-6', name: 'Sodobne tehnologije v trženju', cards: kartice }],
};
