/* Fakulteta EF (privzeti sveženj): node build.js && node build-web.js
   `app` gre v predlogo kot __FACULTY_JSON__ (FACULTY). Besedila so ENAKA kot pred uvedbo nastavitev fakultet (11. 12. 2026),
   zato se EF sveženj z uvedbo ni spremenil. Pogojev in zasebnosti (legal/*.md, TERMS_VERSION) to ne ureja. */
module.exports = {
  id: 'ef',
  data: 'data.json',
  manifest: 'ids-manifest.json',
  formulas: 'formulas.js',
  news: 'novice.json',
  figures: 'figures',                 // samo datoteke *.js neposredno v mapi (podmape, npr. figures/fs, ne)
  outJsx: 'dist/indeks-app.jsx',
  entry: 'dist/preview-entry.jsx',
  outJs: 'docs/preview.js',
  html: 'docs/index.html',            // ročno vzdrževan; build-web.js zamenja samo preview.js?v=
  privateNames: [],                   // dodatna osebna imena za PRIVACY_CHECK (skupna so v build.js)
  sitePath: '',                       // pot svežnja na strani (koren); iz nje faculty/index.js izračuna povezave v meniju fakultet
  menu: { label: 'Ekonomska fakulteta', short: 'EF' },   // vnos v meniju za izbiro fakultete (FacMenu v predlogi)
  /* Programi 1. stopnje (meni fakulteta -> program). ready: false = program je v meniju naveden, a še nima vsebine.
     Vsa sedanja vsebina EF je UPEŠ; semester brez oznake programa pripada prvemu programu z ready: true.
     Usmeritve (od 2. letnika) niso programi: zanje ostane izbira smeri v profilu (smeri/smerMatch spodaj). */
  programs: [
    { id: 'upes', label: 'UPEŠ', sub: 'univerzitetni program', ready: true },
    { id: 'vps', label: 'VPŠ', sub: 'visokošolski strokovni program', ready: false },
  ],
  public: true,                       // false = predogled: v meniju in na svoji poti viden samo s kodo (previewKeyHash)
  app: {
    id: 'ef',
    name: 'Ekonomska fakulteta UL',
    storePrefix: '',                  // nastavitve (letnik, smer, odprti razdelki) brez predpone
    assetBase: '',                    // pot do skupnih datotek v docs/ (liki/)
    heroSub: 'za študente EF UL.',
    chip: 'EF · UPEŠ',
    termsNote: 'indeks. ni povezan z EF UL',
    notAffiliated: 'indeks. je neuraden študentski pripomoček in ni povezan z Ekonomsko fakulteto UL. Ne nadomešča predavanj, vaj in uradnega gradiva.',
    footerNote: 'Neuraden pripomoček, ni povezan z EF UL.',
    author: 'študent UPEŠ na EF UL (smer Bančni in finančni management)',
    yearInfo: {
      1: { title: '1. letnik', sub: 'UPEŠ · 2025/26', sources: 'snov predmetov 1. letnika UPEŠ (2025/26): avtorjevi lastni zapiski in naloge, sestavljene v slogu kolokvijev in izpitov' },
      2: { title: '2. letnik', sub: 'UPEŠ · 2026/27 · sproti dopolnjeno', sources: 'snov predmetov 2. letnika UPEŠ (2026/27): avtorjevi lastni zapiski in naloge, sestavljene v slogu kolokvijev in izpitov' },
    },
    smeri: ['Poslovna', 'Ekonomska'],                       // izbira v profilu za letnike smerYears
    smerMatch: [['ekonom', 'ekonomska'], ['poslov', 'poslovna']],   // začetek vpisane smeri -> ključ smer v podatkih
    smerYears: [2, 3],
    smerHard: false,                  // false: brez izbrane smeri vidiš vse; true: vedno samo izbrani program
    smerDefault: null,
    smerLabels: {},
    smerSuggest: ['UPEŠ', 'VPŠ', 'Bančni in finančni management', 'Računovodstvo in revizija', 'Trženje', 'Management', 'Mednarodno poslovanje', 'Poslovna informatika', 'Podjetništvo', 'Poslovna logistika', 'Turizem', 'Ekonomija', 'Denar in finance'],
    rankedFormulas: ['stat', 'stana'],   // ranked: formule samo pri teh predmetih
    katex: false,                     // EF vsebina ima navaden znak $ (npr. 5 $), zato brez matematičnega zapisa
    communityGlobal: true,            // »aktivnih od registriranih«, »boljši od x % uporabnikov« iz community_stats (vse fakultete skupaj)
    links: [],                        // povezave na druge fakultete na uvodni strani, npr. [{ label: 'Strojništvo (FS UL)', href: 'fs/' }]
  },
};
