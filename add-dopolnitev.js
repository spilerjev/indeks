/* Dopolnitev 2 (december 2026): vpiše v data.json SAMO nove komplete, kartice in razdelke zapiskov navedenih predmetov
   (dop2.js; viri letnik2-src/<predmet>-dop2*.js in letnik1-src/dop2/*.js prek letnik1-src/z-dop2.js).
   Obstoječih kompletov ne gradi na novo, zapiskov ne pretvarja iz School in ne poganja harden. Zato je pot za 2. letnik
   (pf1, stana, trz, eeu, mpsp), kjer bi add-letnik2-vsebina.js zapiske k1/kvizi zgradil iz ZAPISKI.md in izgubil blok
   <!--dop-->. Za 1. letnik da enak rezultat kot add-letnik1-vsebina.js (ta prav tako upošteva z-dop2.js).
   Ponovno zagonljivo (drugi zagon ne spremeni ničesar). Vprašanja brez id (prvi vpis): nato node assign-ids.js.
   Zagon: node add-dopolnitev.js mpsp stana ... */
const fs = require('fs');
const path = require('path');
const DOP2 = require('./dop2');
const SHARE = require('./share-decks');

const DATA_PATH = path.join(__dirname, 'data.json');
const L2 = ['stana', 'pf1', 'trz', 'eeu', 'mpsp'];
const L1 = require('./letnik1-src/z-dop2');
const ONLY = process.argv.slice(2);
if (!ONLY.length) throw new Error('Navedi predmete, npr. node add-dopolnitev.js mpsp');

const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
SHARE.unshare(data);
const clone = (x) => JSON.parse(JSON.stringify(x));

for (const id of ONLY) {
  let mod, subj;
  if (L2.includes(id)) { mod = require('./letnik2-src/' + id); subj = data.find((s) => s.id === 'y2s1').subjects.find((s) => s.id === id); }
  else { mod = L1.find((m) => m.id === id); subj = data.filter((s) => s.year === 1).flatMap((s) => s.subjects).find((s) => s.id === id); }
  if (!mod || !subj) throw new Error('Ni predmeta ' + id);
  let nd = 0, nq = 0, nc = 0;
  for (const mp of mod.parts) {
    if (!mp.dop2Decks && !mp.dop2Cards && !mp.dop2Notes) continue;
    const part = subj.parts.find((p) => p.id === mp.id);
    if (!part) throw new Error(`Ni dela ${id}/${mp.id}`);
    for (const did of mp.dop2Decks || []) {
      const d = clone(mp.decks.find((x) => x.id === did));
      part.decks = part.decks || [];
      const i = part.decks.findIndex((x) => x.id === did);
      // id iz modula; sicer (pred vpisom id v izvor) id vprašanja z enakim besedilom iz prejšnjega zagona
      const prev = {};
      if (i >= 0) for (const q of part.decks[i].questions) if (q.id) prev[q.q] = q.id;
      d.questions = d.questions.map((q) => (q.id || !prev[q.q] ? q : { id: prev[q.q], ...q }));
      if (i >= 0) part.decks[i] = d; else part.decks.push(d);
      nd++; nq += d.questions.length;
    }
    for (const cid of mp.dop2Cards || []) {
      const c = clone(mp.flashcards.find((x) => x.id === cid));
      part.flashcards = part.flashcards || [];
      const i = part.flashcards.findIndex((x) => x.id === cid);
      if (i >= 0) part.flashcards[i] = c; else part.flashcards.push(c);
      nc += c.cards.length;
    }
    if (mp.dop2Notes) part.notes = DOP2.applyNotes(part.notes, mp.dop2Notes, id + '/' + mp.id);
  }
  console.log(`${id}: ${nd} kompletov (${nq} vprašanj), ${nc} kartic`);
}

require('./id-patches').applyIdPatches(data);   // popravki po stalnem id (id-patches-data.json)
SHARE.share(data, console.log);   // vedno zadnje: kopije deljenih kompletov
fs.writeFileSync(DATA_PATH, JSON.stringify(data));
