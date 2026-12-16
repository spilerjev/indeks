/* 2. letnik: vpiše vsebino iz letnik2-src/*.js v data.json in zapiske pretvori iz School/.../ZAPISKI.md.
   Ponovno zagonljivo: decki/kartice z istim id se zamenjajo, zapiski se na novo zgradijo iz ZAPISKI.md
   (ko dopolniš zapiske v School, samo ponovno zaženi: node add-letnik2-vsebina.js && npm run build). */
const fs = require('fs');
const path = require('path');
const { render } = require('./letnik2-src/md-notes');
const { scrubSources } = require('./letnik2-src/notes-sources');

const DATA_PATH = path.join(__dirname, 'data.json');
const SCHOOL = path.join(process.env.HOME, 'Documents/School');
const ALL = ['stana', 'pf1', 'trz', 'eeu', 'mpsp', 'mikro2'];
// node add-letnik2-vsebina.js mikro2  → samo navedeni predmeti (brez brisanja docs/img in brez ponovne pretvorbe zapiskov drugih predmetov)
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('-'));
for (const m of ONLY) if (!ALL.includes(m)) throw new Error('Neznan predmet ' + m);
const MODULES = (ONLY.length ? ONLY : ALL).map((m) => require('./letnik2-src/' + m));

const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
const bak = DATA_PATH + '.bak-prevsebina2';
if (!fs.existsSync(bak)) fs.writeFileSync(bak, JSON.stringify(data));

const sem = data.find((s) => s.id === 'y2s1');
if (!sem) throw new Error('Ni semestra y2s1 - najprej zaženi add-letnik2.js');

const IDS = require('./ids-lib');   // stalni id vprašanj: iz modula (withId), sicer podedovan iz starega kompleta, sicer nov
const TAKEN = IDS.takenIds(data);
const SHARE = require('./share-decks');   // deljeni kompleti (shareFrom): kopije stran pred harden, na koncu na novo
SHARE.unshare(data);
const upsert = (list, items) => {
  for (const it of items || []) {
    const i = list.findIndex((x) => x.id === it.id);
    if (i >= 0) list[i] = it; else list.push(it);
  }
};

// slike v zapiskih se ob vsakem zagonu na novo prekopirajo (odstranjene/izključene ne ostanejo objavljene)
if (!ONLY.length) fs.rmSync(path.join(__dirname, 'docs/img'), { recursive: true, force: true });
for (const mod of MODULES) {
  let subj = sem.subjects.find((s) => s.id === mod.id);
  // nov predmet (npr. mikro2): modul nosi name in tier; dodan na konec semestra
  if (!subj && mod.name && mod.tier) { subj = { id: mod.id, name: mod.name, tier: mod.tier, parts: [] }; sem.subjects.push(subj); console.log('  + nov predmet', mod.id); }
  if (!subj) throw new Error('Ni predmeta ' + mod.id);
  if (mod.smer) subj.smer = mod.smer; else delete subj.smer;   // 'poslovna' | 'ekonomska' (glej subjVisible v predlogi)
  subj.parts = mod.parts.map((mp) => {
    const ex = subj.parts.find((p) => p.id === mp.id) || {};
    const part = { ...ex, id: mp.id, name: mp.name, type: mp.type, ...(mp.date ? { date: mp.date } : {}), ...(mp.dates ? { dates: mp.dates } : {}), ...(mp.signup ? { signup: mp.signup } : {}), ...(mp.audio ? { audio: mp.audio } : {}), decks: ex.decks ? [...ex.decks] : [] };
    if (mp.shareFrom) part.shareFrom = mp.shareFrom; else delete part.shareFrom;   // izpit pokaže komplete in kartice kolokvijev (share-decks.js)
    IDS.upsertDecks(part.decks, mp.decks, TAKEN, mod.id + '/' + mp.id);
    if (mp.flashcards) { part.flashcards = part.flashcards ? [...part.flashcards] : []; upsert(part.flashcards, mp.flashcards); }
    if (mp.notes) {
      const file = path.join(SCHOOL, mp.notes.file);
      const img = { base: path.dirname(file), outDir: path.join(__dirname, 'docs/img', mod.id), url: 'img/' + mod.id + '/' };
      if (fs.existsSync(file)) part.notes = render(fs.readFileSync(file, 'utf8'), { ...mp.notes, img });
      else console.warn('  ! ni datoteke z zapiski:', file);
    }
    // informacije o predmetu na VRH zapiskov (npr. "kako zapisati rešitev"), idempotentno prek oznake
    if (mp.appendNotesMd || mp.notesHtml) part.notes = (mp.appendNotesMd ? render(mp.appendNotesMd) : '') + (mp.notesHtml || '') + '<!--/dodatek-->' + (part.notes || '').split('<!--/dodatek-->').pop().split('<!--dodatek-->')[0];
    // brez sklicev na prosojnice, PDF, datoteke in osebe (CLAUDE.md); ZAPISKI.md v School jih lahko obdržijo
    if (part.notes) part.notes = scrubSources(part.notes, mod.id + '/' + mp.id);
    // dopolnitev 2 (dop2.js): novi razdelki z oznako <!--nov:del-->, idempotentno; zapiski iz School jih ne prepišejo
    if (mp.dop2Notes) part.notes = require('./dop2').applyNotes(part.notes, mp.dop2Notes, mod.id + '/' + mp.id);
    return part;
  });
  const q = subj.parts.reduce((n, p) => n + p.decks.reduce((m, d) => m + d.questions.length, 0), 0);
  const c = subj.parts.reduce((n, p) => n + (p.flashcards || []).reduce((m, d) => m + d.cards.length, 0), 0);
  console.log(`${subj.name}: ${q} vprašanj, ${c} kartic, zapiski: ${subj.parts.filter((p) => p.notes).map((p) => p.id).join(', ') || '-'}`);
}

// Naloge povezovanja (letnik2-src/povezi.js): dodane k obstoječim delom, sklopi se zamenjajo po id
const SEL = new Set(MODULES.map((m) => m.id));
for (const mod of require('./letnik2-src/povezi').filter((m) => SEL.has(m.id))) {
  const subj = sem.subjects.find((s) => s.id === mod.id);
  if (!subj) throw new Error('Ni predmeta ' + mod.id);
  for (const mp of mod.parts) {
    const part = subj.parts.find((p) => p.id === mp.id);
    if (!part) throw new Error('Ni dela ' + mod.id + '/' + mp.id);
    IDS.upsertDecks(part.decks, mp.decks, TAKEN, mod.id + '/' + mp.id);
  }
}

// Težji odgovori (letnik2-src/harden/<predmet>*.js, glej harden-lib.js)
const { applyHarden } = require('./harden-lib');
for (const subj of sem.subjects.filter((su) => SEL.has(su.id))) {
  const dir = path.join(__dirname, 'letnik2-src/harden');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f === subj.id + '.js' || f.startsWith(subj.id + '-')) : [];
  const qs = subj.parts.flatMap((p) => (p.decks || []).flatMap((d) => d.questions));
  for (const f of files) applyHarden(qs, require(path.join(dir, f)), f);
}

require('./id-patches').applyIdPatches(data);   // popravki po stalnem id (id-patches-data.json)
SHARE.share(data, console.log);   // vedno zadnje: kopije deljenih kompletov iz končnih izvornih kompletov
fs.writeFileSync(DATA_PATH, JSON.stringify(data));
