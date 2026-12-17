/* Davki in poslovanje podjetij (2. letnik, 2. semester; poslovne smeri). Lastna vsebina po temah (8. 12. 2026).
   Vpis v data.json: enkratno z upsertom (IDS.upsertDecks) v semester y2s2; add-letnik2-vsebina.js tega semestra ne obdeluje.
   Letošnja razdelitev na kolokvije še ni znana, zato je vsa snov v delu 'izpit'; dele za kolokvije dodaj z ISTIMI id kompletov. */
const dop = require('./davki-dop');
// Poslušaj: podcasti (Gemini Notebook, viri docs/podcast-src/davki, lastni primeri; 12. 12. 2026)
const AUDIO = [
  { id: 'davki-ep1', n: 1, title: 'Javne finance, vrste dobrin in načela davčnega sistema', sub: 'Zakaj davčne olajšave najbolj pomagajo bogatim', file: 'podcast/davki/01-javne-finance-nacela.m4a', sec: 1338 },
  { id: 'davki-ep2', n: 2, title: 'Davčna incidenca, mrtva izguba in davčni postopek', sub: 'Kdo v resnici nosi davčno breme', file: 'podcast/davki/02-incidenca-ucinkovitost-postopek.m4a', sec: 978 },
  { id: 'davki-ep3', n: 3, title: 'Dohodnina, prispevki in pot od bruto do neto plače', sub: 'Davčni primež in prihodnost slovenskih pokojnin', file: 'podcast/davki/03-dohodnina-prispevki-socialna-varnost.m4a', sec: 1180 },
  { id: 'davki-ep4', n: 4, title: 'DDV in trošarine: od verige dodane vrednosti do mednarodne menjave', sub: 'Kdo dejansko plača DDV in trošarine', file: 'podcast/davki/04-ddv-trosarine-eu.m4a', sec: 1744 },
  { id: 'davki-ep5', n: 5, title: 'Davek od dohodkov pravnih oseb in mednarodno obdavčenje', sub: 'Kako podjetja zakonito plačajo manj davka', file: 'podcast/davki/05-ddpo-mednarodno.m4a', sec: 1223 },
  { id: 'davki-ep6', n: 6, title: 'Davki na premoženje, neenakost in javnofinančni računi', sub: 'Obdavčitev premoženja, neenakost in javne finance', file: 'podcast/davki/06-premozenje-neenakost-javni-racuni.m4a', sec: 1614 },
];
module.exports = {
  sem: 'y2s2', id: 'davki', name: "Davki in poslovanje podjetij", tier: 'A', smer: 'poslovna',
  parts: [{
    id: 'izpit', name: 'Izpit (celotna snov)', type: 'izpit', audio: AUDIO,
    notesMd: Object.values(require('./davki-dop-zapiski')).join('\n'),
    decks: dop.decks.map((k) => ({ id: k.id, name: k.name, ...(k.calc ? { calc: true } : {}), questions: k.questions })),
    flashcards: (dop.cards || []).map((f) => ({ id: f.id, name: f.name, cards: f.cards.map(([front, back]) => ({ front, back })) })),
  }],
};
