/* Deljeni kompleti (16. 12. 2026): del s poljem `shareFrom` (npr. izpit: ['k1', 'k2']) prikaže VSE komplete in kartice
   navedenih delov z ISTIM ID kompleta in istimi id vprašanj, kot ga ima predmet stat (vzorec iz data.json).
   - Vir resnice je `shareFrom` na delu v modulu (letnik1-src/<predmet>.js, letnik2-src/<predmet>.js); add-letnik1-vsebina.js
     in add-letnik2-vsebina.js ga preneseta v data.json.
   - Kopije v data.json so izpeljane: unshare() jih odstrani (pred harden, ki ob dvojnikih preskoči popravek), share() jih na
     koncu na novo prepiše iz izvornih delov (vedno sveže). Kličejo jih add-letnik1-vsebina.js, add-letnik2-vsebina.js,
     sync-decks.js in apply-harden-pravo.js. build.js pade, če kopija ni enaka izvoru (checkShared).
   - Kopija kompleta je pred lastnimi kompleti dela (kolokviji po vrstnem redu iz shareFrom). regroup.js za tak del sestavi
     enake združene sklope kot v kolokviju (isti vidni ID).
   - Statistika: obvladanost (qstat) je po id vprašanja, zato velja v obeh delih; rezultati po kompletih so po poti
     sem/predmet/del/komplet, zato ima komplet v izpitu svoje rezultate.
   Ročno: node share-decks.js (osveži kopije v data.json), node share-decks.js --check (samo preveri). */
const clone = (x) => JSON.parse(JSON.stringify(x));

function* sharedParts(data) {
  for (const sem of data) for (const subj of sem.subjects) for (const part of subj.parts)
    if (Array.isArray(part.shareFrom) && part.shareFrom.length) yield { sem, subj, part };
}
function sources(subj, part) {
  return part.shareFrom.map((id) => {
    const p = subj.parts.find((x) => x.id === id);
    if (!p) throw new Error(`shareFrom: ${subj.id}/${part.id} -> ni dela ${id}`);
    if (p === part || p.shareFrom) throw new Error(`shareFrom: ${subj.id}/${part.id} -> ${id} ne sme biti sam ali deljen del`);
    return p;
  });
}
const idsOf = (parts, key) => new Set(parts.flatMap((p) => (p[key] || []).map((x) => x.id)));

/* odstrani kopije (komplete in kartice z ID iz izvornih delov); vrne število odstranjenih */
function unshare(data) {
  let n = 0;
  for (const { subj, part } of sharedParts(data)) {
    const src = sources(subj, part);
    for (const key of ['decks', 'flashcards']) {
      if (!part[key]) continue;
      const ids = idsOf(src, key), before = part[key].length;
      part[key] = part[key].filter((x) => !ids.has(x.id));
      n += before - part[key].length;
      if (key === 'flashcards' && !part[key].length) delete part.flashcards;
    }
  }
  return n;
}

/* kopije na novo iz izvornih delov, pred lastnimi kompleti dela */
function share(data, log) {
  unshare(data);
  for (const { sem, subj, part } of sharedParts(data)) {
    const src = sources(subj, part);
    for (const key of ['decks', 'flashcards']) {
      const seen = new Set(), copies = [];
      for (const p of src) for (const x of p[key] || []) if (!seen.has(x.id)) { seen.add(x.id); copies.push(clone(x)); }
      const own = part[key] || [];
      for (const x of own) if (seen.has(x.id)) throw new Error(`shareFrom: ${sem.id}/${subj.id}/${part.id}: lasten ${key} ${x.id} ima isti ID kot v ${part.shareFrom.join('/')}`);
      if (copies.length || key === 'decks') part[key] = [...copies, ...own];
    }
    if (log) {
      const q = (ds) => ds.reduce((n, d) => n + d.questions.length, 0);
      const shared = idsOf(src, 'decks');
      log(`  deljeno ${sem.id}/${subj.id}/${part.id} <- ${part.shareFrom.join(', ')}: ${q(part.decks.filter((d) => shared.has(d.id)))} vprašanj v ${shared.size} kompletih, lastnih ${q(part.decks.filter((d) => !shared.has(d.id)))}`);
    }
  }
  return data;
}

/* build.js: kopija mora biti enaka izvoru (sicer je bil izvor spremenjen brez share) */
function checkShared(data) {
  const err = [];
  for (const { sem, subj, part } of sharedParts(data)) {
    let src;
    try { src = sources(subj, part); } catch (e) { err.push(e.message); continue; }
    for (const key of ['decks', 'flashcards']) {
      const mine = new Map((part[key] || []).map((x) => [x.id, x]));
      for (const p of src) for (const x of p[key] || []) {
        const c = mine.get(x.id);
        if (!c) err.push(`${sem.id}/${subj.id}/${part.id}: manjka deljen ${key} ${x.id} iz ${p.id}`);
        else if (JSON.stringify(c) !== JSON.stringify(x)) err.push(`${sem.id}/${subj.id}/${part.id}: deljen ${key} ${x.id} ni enak kot v ${p.id}`);
      }
    }
  }
  return err;
}

module.exports = { share, unshare, checkShared };

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const P = path.join(__dirname, 'data.json');
  const data = JSON.parse(fs.readFileSync(P, 'utf8'));
  if (process.argv.includes('--check')) {
    const e = checkShared(data);
    if (e.length) { console.error('NAPAKA deljeni kompleti (' + e.length + '):\n  ' + e.join('\n  ')); process.exit(1); }
    console.log('deljeni kompleti v redu');
  } else {
    share(data, console.log);
    fs.writeFileSync(P, JSON.stringify(data));
  }
}
