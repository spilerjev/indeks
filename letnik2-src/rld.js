/* Ravnanje z ljudmi pri delu (2. letnik, 2. semester; poslovne smeri). Lastna vsebina po temah (8. 12. 2026).
   Vpis v data.json: enkratno z upsertom (IDS.upsertDecks) v semester y2s2; add-letnik2-vsebina.js tega semestra ne obdeluje.
   Letošnja razdelitev na kolokvije še ni znana, zato je vsa snov v delu 'izpit'; dele za kolokvije dodaj z ISTIMI id kompletov. */
const dop = require('./rld-dop');
// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/rld, lastni primeri; 14. 12. 2026)
const AUDIO = [
  { id: 'rld-ep1', n: 1, title: 'Ljudje kot vir, intelektualni kapital in organizacijska kultura', sub: 'Ljudje kot edina neposnemljiva prednost podjetja', file: 'podcast/rld/01-ljudje-kot-vir-kultura.m4a', sec: 1272 },
  { id: 'rld-ep2', n: 2, title: 'Načrtovanje kadrov, privabljanje, izbiranje in uvajanje', sub: 'Od matematike načrtovanja do psihologije izbire kadrov', file: 'podcast/rld/02-nacrtovanje-privabljanje-izbira.m4a', sec: 1114 },
  { id: 'rld-ep3', n: 3, title: 'Analiza in oblikovanje dela, motivacija in delovna uspešnost', sub: 'Kako samostojnost podvoji motivacijo zaposlenih', file: 'podcast/rld/03-oblikovanje-dela-motivacija-uspesnost.m4a', sec: 1525 },
  { id: 'rld-ep4', n: 4, title: 'Usposabljanje, razvoj, talenti ter plače in nagrajevanje', sub: 'Kako matematika določa vašo plačo', file: 'podcast/rld/04-usposabljanje-talenti-place.m4a', sec: 1252 },
  { id: 'rld-ep5', n: 5, title: 'Delovno pravo, fluktuacija in zmanjševanje števila zaposlenih', sub: 'Zakaj pri odpuščanju najprej odidejo najboljši', file: 'podcast/rld/05-delovno-pravo-fluktuacija.m4a', sec: 1318 },
  { id: 'rld-ep6', n: 6, title: 'Kariera, kadrovska analitika in strateški menedžment človeških virov', sub: 'Zakaj povišanje uniči najboljše strokovnjake', file: 'podcast/rld/06-kariera-analitika-strategija.m4a', sec: 1706 },
];
module.exports = {
  sem: 'y2s2', id: 'rld', name: "Ravnanje z ljudmi pri delu", tier: 'B', smer: 'poslovna',
  parts: [{
    id: 'izpit', name: 'Izpit (celotna snov)', type: 'izpit', audio: AUDIO,
    notesMd: Object.values(require('./rld-dop-zapiski')).join('\n'),
    decks: dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })),
    flashcards: (dop.cards || []).map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })),
  }],
};
