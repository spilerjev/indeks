/* Podjetništvo (2. letnik, 2. semester; poslovne smeri). Lastna vsebina po temah (8. 12. 2026).
   Vpis v data.json: enkratno z upsertom (IDS.upsertDecks) v semester y2s2; add-letnik2-vsebina.js tega semestra ne obdeluje.
   Letošnja razdelitev na kolokvije še ni znana, zato je vsa snov v delu 'izpit'; dele za kolokvije dodaj z ISTIMI id kompletov. */
const dop = require('./podj-dop');
// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/podj, lastni primeri; 12. 12. 2026)
const AUDIO = [
  { id: 'podj-ep1', n: 1, title: 'Kaj je podjetništvo in kdaj ideja postane priložnost', sub: 'Podjetništvo je miselnost, ne stanje na računu', file: 'podcast/podj/01-podjetnistvo-ideja-priloznost.m4a', sec: 1570 },
  { id: 'podj-ep2', n: 2, title: 'Kupci, prototip, MVP in ocena trga', sub: 'Preverjanje poslovne ideje pred razvojem izdelka', file: 'podcast/podj/02-kupci-mvp-trg-konkurenca.m4a', sec: 835 },
  { id: 'podj-ep3', n: 3, title: 'Poslovni model, vitki okvir, poslovni načrt in ekonomika ideje', sub: 'Od vitkega okvira do praga rentabilnosti', file: 'podcast/podj/03-poslovni-model-nacrt-ekonomika.m4a', sec: 1273 },
  { id: 'podj-ep4', n: 4, title: 'Finančni načrt, viri financiranja, pravne oblike, trženje in rast', sub: 'Zakaj dobičkonosna podjetja bankrotirajo', file: 'podcast/podj/04-finance-viri-pravne-oblike-rast.m4a', sec: 1438 },
];
module.exports = {
  sem: 'y2s2', id: 'podj', name: "Podjetništvo", tier: 'B', smer: 'poslovna',
  parts: [{
    id: 'izpit', name: 'Izpit (celotna snov)', type: 'izpit', audio: AUDIO,
    notesMd: Object.values(require('./podj-dop-zapiski')).join('\n'),
    decks: dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })),
    flashcards: (dop.cards || []).map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })),
  }],
};
