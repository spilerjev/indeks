/* Temelji finančnega in poslovodnega računovodstva (2. letnik, 2. semester; poslovne smeri). Lastna vsebina po temah (8. 12. 2026).
   Vpis v data.json: enkratno z upsertom (IDS.upsertDecks) v semester y2s2; add-letnik2-vsebina.js tega semestra ne obdeluje.
   Letošnja razdelitev na kolokvije še ni znana, zato je vsa snov v delu 'izpit'; dele za kolokvije dodaj z ISTIMI id kompletov. */
const dop = require('./tfpr-dop');
// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/tfpr, lastni primeri; 12. 12. 2026)
const AUDIO = [
  { id: 'tfpr-ep1', n: 1, title: 'Računovodski izkazi, zakonski okvir in DDV v knjigah', sub: 'Zakaj podjetja propadejo kljub dobičku', file: 'podcast/tfpr/01-izkazi-okvir-ddv.m4a', sec: 1804 },
  { id: 'tfpr-ep2', n: 2, title: 'Osnovna sredstva, amortizacija in zaloge', sub: 'Kaj računovodstvo prizna kot premoženje podjetja', file: 'podcast/tfpr/02-osnovna-sredstva-zaloge.m4a', sec: 1389 },
  { id: 'tfpr-ep3', n: 3, title: 'Terjatve, obveznosti, kapital in denarni tokovi', sub: 'Zakaj je dobiček podjetja le ocena', file: 'podcast/tfpr/03-terjatve-obveznosti-kapital-denarni-tokovi.m4a', sec: 832 },
  { id: 'tfpr-ep4', n: 4, title: 'Poslovodno računovodstvo: relevantni stroški, prag, kalkulacije in odmiki', sub: 'Pasti nepovratnih stroškov pri poslovnem odločanju', file: 'podcast/tfpr/04-poslovodno-racunovodstvo-odlocanje.m4a', sec: 1201 },
];
module.exports = {
  sem: 'y2s2', id: 'tfpr', name: "Temelji finančnega in poslovodnega računovodstva", tier: 'A', smer: 'poslovna',
  parts: [{
    id: 'izpit', name: 'Izpit (celotna snov)', type: 'izpit', audio: AUDIO,
    notesMd: Object.values(require('./tfpr-dop-zapiski')).join('\n'),
    decks: dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })),
    flashcards: (dop.cards || []).map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })),
  }],
};
