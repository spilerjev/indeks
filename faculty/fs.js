/* Fakulteta za strojništvo UL: node build.js fs && node build-web.js fs  ->  docs/fs/ (https://indeksapp.com/fs/)
   Ločen sveženj iz iste predloge: lastni podatki (data-fs.json), lastni manifest id (ids-manifest-fs.json), lastne formule in grafi.
   ID semestrov, predmetov in kompletov se začnejo s »fs-« (npr. fs-rrp-y1s1, fs-statika), da se statistika ne prekriva z EF.
   Načrt: strojna-fs-2026-12/NACRT.md (izven repozitorija). */
module.exports = {
  id: 'fs',
  data: 'data-fs.json',
  manifest: 'ids-manifest-fs.json',
  formulas: 'formulas-fs.js',
  news: null,                         // FS še nima novic (če jih dobi: novice-fs.json, id-ji z začetkom »fs-«)
  figures: 'figures/fs',
  outJsx: 'dist/fs/indeks-app.jsx',
  entry: 'dist/fs/preview-entry.jsx', // uvozi KaTeX (samo v tem svežnju)
  outJs: 'docs/fs/preview.js',
  html: 'docs/fs/index.html',         // ustvari build-web.js iz htmlHead spodaj
  katexDir: 'docs/fs/katex',          // katex.min.css + pisave woff2 (brez CDN)
  privateNames: [],                   // TODO lastnik: imena pedagogov FS (PRIVACY_CHECK); ne ugibaj
  sitePath: 'fs/',
  menu: { label: 'Fakulteta za strojništvo', short: 'FS' },
  /* Programi 1. stopnje (meni fakulteta -> program); id = ključ smer v podatkih (smerHard: program je trd filter). */
  programs: [
    { id: 'rrp', label: 'RRP', sub: 'univerzitetni program', ready: true },
    { id: 'pap', label: 'PAP', sub: 'visokošolski strokovni program', ready: false },
  ],
  /* PREDOGLED (12. 12. 2026): dokler je public false, se FS v meniju fakultet ne pokaže in /fs/ kaže samo obvestilo »v pripravi«,
     razen v brskalniku, ki ga je odklenila povezava /fs/?kljuc=<koda>. V repozitoriju je samo SHA-256 kode; kodo ima lastnik.
     To skrije vmesnik, NE datotek (repozitorij in strežnik sta javna). Za javno objavo: public: true, nato zgradi OBA svežnja. */
  public: false,
  previewKeyHash: '91577a4719fe0ae7326b71abe89711cfd5dd32e7830903e8bc38b6f51379adae',
  htmlHead: {
    description: 'Študijski pripomoček za Fakulteto za strojništvo UL - kvizi, zapiski, kartice.',
    url: 'https://indeksapp.com/fs/',
    imageAlt: 'indeks. - študijski pripomoček za FS UL',
  },
  app: {
    id: 'fs',
    name: 'Fakulteta za strojništvo UL',
    storePrefix: 'indeks.fs.',        // indeks.year -> indeks.fs.year (ostane pod »indeks.«, da ga izbris računa pobriše)
    assetBase: '../',
    heroSub: 'za študente FS UL.',
    chip: 'FS · RRP',
    termsNote: 'indeks. ni povezan s Fakulteto za strojništvo UL',
    notAffiliated: 'indeks. je neuraden študentski pripomoček in ni povezan s Fakulteto za strojništvo UL. Ne nadomešča predavanj, vaj in uradnega gradiva.',
    footerNote: 'Neuraden pripomoček, ni povezan s FS UL.',
    author: 'študent UPEŠ na EF UL (smer Bančni in finančni management)',
    yearInfo: {
      1: { title: '1. letnik', sub: 'RRP · 2026/27 · v pripravi', sources: 'snov predmetov 1. letnika RRP (2026/27): avtorjevi lastni zapiski in naloge, sestavljene v slogu kolokvijev in izpitov' },
    },
    smeri: ['RRP', 'PAP'],
    smerMatch: [['rrp', 'rrp'], ['pap', 'pap']],
    smerYears: [1, 2, 3],
    smerHard: true,                   // program je trd filter: vidiš samo predmete izbranega programa
    smerDefault: 'rrp',               // dokler program ni izbran (ali je v profilu smer z EF)
    smerLabels: { rrp: 'RRP (UNI)', pap: 'PAP (VS)' },
    smerSuggest: ['RRP', 'PAP'],
    rankedFormulas: [],
    katex: true,                      // $...$ in $$...$$ v vprašanjih, možnostih, razlagah, zapiskih, karticah in formulah
    communityGlobal: false,           // community_stats šteje vse fakultete skupaj; FS prikaže le povprečje po svojih kompletih
    links: [],                        // povezave na druge fakultete zdaj ureja meni fakultet (menu/public zgoraj)
  },
};
