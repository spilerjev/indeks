/* Temelji finančnega in poslovodnega računovodstva (2. letnik, 2. semester; poslovne smeri). Lastna vsebina po temah (8. 12. 2026).
   Vpis v data.json: enkratno z upsertom (IDS.upsertDecks) v semester y2s2; add-letnik2-vsebina.js tega semestra ne obdeluje.
   Letošnja razdelitev na kolokvije še ni znana, zato je vsa snov v delu 'izpit'; dele za kolokvije dodaj z ISTIMI id kompletov. */
const dop = require('./tfpr-dop');
module.exports = {
  sem: 'y2s2', id: 'tfpr', name: "Temelji finančnega in poslovodnega računovodstva", tier: 'A', smer: 'poslovna',
  parts: [{
    id: 'izpit', name: 'Izpit (celotna snov)', type: 'izpit',
    notesMd: Object.values(require('./tfpr-dop-zapiski')).join('\n'),
    decks: dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })),
    flashcards: (dop.cards || []).map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })),
  }],
};
