/* Dopolnitev 2 (16. 12. 2026), 1. letnik: novi kompleti, kartice in razdelki zapiskov iz letnik1-src/dop2/<predmet>-<blok>.js
   (in -zapiski.js). Modul se naloži zadnji (za z-dodatki-*), zato zapiski delov že vsebujejo kopije k1/k2 v izpitu.
   Kompleti gredo v del iz polja part; k1/k2 so prek shareFrom tudi v izpitu. Zapiski: NADOMESTI = kateri obstoječi ##
   razdelki se zamenjajo (glej dop2.js); copyTo izpit = isti razdelki tudi v kopiji zapiskov kolokvija v izpitnem delu.
   Ponovni zagon add-letnik1-vsebina.js ali add-dopolnitev.js ne spremeni ničesar. */
const { attach } = require('../dop2');

function subject(id, bloki, notesOpts) {
  const mod = { id, parts: ['k1', 'k2', 'izpit'].map((p) => ({ id: p })) };
  const notes = { NADOMESTI: {} };
  for (const b of bloki) {
    attach(mod, require(`./dop2/${id}-${b}`), {});
    for (const [k, v] of Object.entries(require(`./dop2/${id}-${b}-zapiski`))) {
      if (k === 'NADOMESTI') { for (const [kk, m] of Object.entries(v)) notes.NADOMESTI[kk] = { ...(notes.NADOMESTI[kk] || {}), ...m }; continue; }
      notes[k] = (notes[k] ? notes[k].trimEnd() + '\n\n' : '') + v.trim() + '\n';   // bloki istega dela zaporedoma (kot združevalnik oddaje)
    }
  }
  attach(mod, {}, notes, { notes: notesOpts });
  mod.parts = mod.parts.filter((p) => p.decks || p.flashcards || p.dop2Notes);
  return mod;
}

module.exports = [
  subject('mng', ['vse']),
  subject('mikro', ['k12', 'k3'], { NOTES_K1: { copyTo: ['izpit'] }, NOTES_K2: { copyTo: ['izpit'] } }),   // izpit nosi kopijo zapiskov k1 in k2
  subject('mat', ['a', 'b', 'c'], { NOTES_K1: { copyTo: ['izpit'] }, NOTES_K2: { copyTo: ['izpit'] } }),
];
