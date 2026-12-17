/* indeks. — build: vstavi podatke fakultete v indeks-template.jsx -> dist/.../indeks-app.jsx
     node build.js        EF (data.json -> dist/indeks-app.jsx), kot pred uvedbo fakultet
     node build.js fs     FS UL (data-fs.json -> dist/fs/indeks-app.jsx); nastavitve v faculty/fs.js
   Za obe veljajo iste zaščite: id (ids-lib.js, tudi navzkrižno med manifestoma), PRIVACY_CHECK, sources-lint, podvojeni kompleti;
   FS še: predpona »fs-« v ID in prevod matematičnega zapisa (tex-lint.js). */
const fs = require('fs');
const path = require('path');
const { fac } = require('./faculty').fromArgv(process.argv);
const EF = fac.id === 'ef';
const stop = (msg) => { console.error('GRADNJA USTAVLJENA' + (EF ? '' : ' (' + fac.id + ')') + ' - ' + msg); process.exit(1); };
// PRIVACY_CHECK: osebna imena ne smejo v objavljeno vsebino (imena sklopov, kartic, zapiski)
const PRIVATE_BASE = /Majin|\bMaja\b|Špiler|\bTinkar|\bAljaž|\bMatjaž|Lotrič|Dolinar|Konečnik|Ruzzier/;   // + pedagogi (21. 11. 2026)
const PRIVATE_RE = (fac.privateNames || []).length ? new RegExp(PRIVATE_BASE.source + '|' + fac.privateNames.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')) : PRIVATE_BASE;
function privacyCheck(data) {
  const bad = [];
  data.forEach((s) => s.subjects.forEach((su) => su.parts.forEach((p) => {
    if (PRIVATE_RE.test((p.notes || '').replace(/<[^>]+>/g, ' '))) bad.push(su.id + '/' + p.id + ' zapiski');
    (p.decks || []).forEach((d) => { if (PRIVATE_RE.test(d.name)) bad.push(su.id + '/' + p.id + '/' + d.id + ' ime sklopa'); });
    (p.flashcards || []).forEach((f) => { if (PRIVATE_RE.test(f.name)) bad.push(su.id + '/' + p.id + '/' + f.id + ' ime kartic'); });
  })));
  if (bad.length) throw new Error('Osebni podatki v vsebini: ' + bad.join(', '));
  return data;
}
// ZAŠČITA ID: gradnja pade ob vprašanju brez id, istem id z različno vsebino, izginulem ali upokojenem id, podvojenem ID kompleta (glej ids-lib.js, CLAUDE.md)
const IDS = require('./ids-lib');
const RAW = JSON.parse(fs.readFileSync(fac.path(fac.data), 'utf8'));
const ALIAS = IDS.loadAlias();   // stari ključi statistike (samo EF); v sveženj gre pri obeh fakultetah, ker migracija teče na skupnem localStorage
{
  const names = { manifest: fac.manifest, data: fac.data, cmd: 'node assign-ids.js' + (EF ? '' : ' ' + fac.id) };
  const errs = [...IDS.checkIds(RAW, IDS.loadManifest(fac.path(fac.manifest)), EF ? ALIAS : { alias: {}, copy: {} }, names), ...IDS.crossCheck(), ...(EF ? [] : IDS.prefixCheck(RAW, fac.id + '-'))];
  if (errs.length) stop('napake id (' + errs.length + '):\n  ' + errs.slice(0, 40).join('\n  ') + (errs.length > 40 ? '\n  ...' : ''));
}
{ // DELJENI KOMPLETI (shareFrom, share-decks.js): kopija v izpitu mora biti enaka izvoru
  const errs = require('./share-decks').checkShared(RAW);
  if (errs.length) stop('deljeni kompleti niso usklajeni (zaženi node share-decks.js):\n  ' + errs.slice(0, 40).join('\n  '));
}
let DATA;
try { DATA = privacyCheck(require('./regroup')(RAW)); } catch (e) { stop(e.message); }   // sklopi po temah (regroup.js)
{ // LINT VIROV: brez pripisov predavanj, vaj, pedagogov, učbenika, Canvasa, prosojnic (sources-lint.js, CLAUDE.md)
  const { bad, unused: allUnused } = require('./sources-lint').sourceLint(DATA, (fac.privateNames || []).length ? [[new RegExp(fac.privateNames.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')), 'ime pedagoga (faculty privateNames)']] : []);
  const subjIds = new Set(DATA.flatMap((s) => s.subjects.map((su) => su.id)));
  const unused = allUnused.filter((a) => subjIds.has(a[0].split('/')[0]));   // izjeme drugih fakultet tu niso »neuporabljene«
  if (unused.length) console.warn('  ! sources-lint: neuporabljene izjeme (odstrani jih iz ALLOW):\n    ' + unused.map((a) => a[0] + ': ' + a[1]).join('\n    '));
  if (bad.length) stop('pripis vira v vsebini (' + bad.length + '), popravi vir ali dodaj točno izjemo v sources-lint.js:\n  ' + bad.slice(0, 40).join('\n  ') + (bad.length > 40 ? '\n  ...' : ''));
}
{ // po regroup.js (razpolavljanje velikih sklopov doda -1, -2 ...) ID kompleta v delu še vedno enoličen
  const bad = [];
  DATA.forEach((s) => s.subjects.forEach((su) => su.parts.forEach((p) => { const seen = new Set(); (p.decks || []).forEach((d) => { if (seen.has(d.id)) bad.push(`${s.id}/${su.id}/${p.id}/${d.id}`); seen.add(d.id); }); })));
  if (bad.length) stop('podvojen ID kompleta po regroup.js: ' + bad.join(', '));
}
const FIGS = require('./figures').applyFigures(DATA, fac.path(fac.figures));   // grafi v razlagah (figures/*.js, FS: figures/fs/*.js)
const FORMULAS = fs.existsSync(fac.path(fac.formulas)) ? require(fac.path(fac.formulas)) : {};
if (fac.app.katex) { // MATEMATIČNI ZAPIS: vsak $...$ se mora prevesti (tex-lint.js)
  const bad = require('./tex-lint').texLint(DATA, FORMULAS);
  if (bad.length) stop('napake v matematičnem zapisu (' + bad.length + '):\n  ' + bad.slice(0, 40).join('\n  '));
}

// (po želji) pomožnik za iskanje dela predmeta:
function findPart(sid, pid) {
  for (const sem of DATA) for (const su of sem.subjects) if (su.id === sid)
    for (const p of su.parts) if (p.id === pid) return p;
  return null;
}

// NOVICE (»Kaj je novega«): novice.json, preverjene v novice.js; kako objaviš novico: README.md, razdelek Novice
let NEWS = [];
if (fac.news) { try { NEWS = require('./novice').loadNews(DATA, PRIVATE_RE, fac.news); } catch (e) { stop(e.message); } }

const tpl = fs.readFileSync(path.join(__dirname, 'indeks-template.jsx'), 'utf8');
const CHARACTERS = require(path.join(__dirname, 'characters.js'));
// zamenjava s funkcijo: $ v vsebini (npr. $$ ali $& v matematičnem zapisu) ostane nespremenjen.
// IZJEMA EF podatki: stara zamenjava z nizom je $$ v zapiskih stana/stat (LaTeX, ki ga EF ne izriše) skrčila v $; da je EF sveženj
// bajt za bajtom enak kot pred uvedbo fakultet, EF to obdrži. Ko se odločiš za popravek, zamenjaj z () => JSON.stringify(DATA).
const DATA_REPL = EF ? JSON.stringify(DATA) : () => JSON.stringify(DATA);
const out = tpl.replace('__DATA_JSON__', DATA_REPL).replace('__FORMULAS_JSON__', () => JSON.stringify(FORMULAS)).replace('__CHARACTERS_JSON__', () => JSON.stringify(CHARACTERS)).replace('__FIGS_JSON__', () => JSON.stringify(FIGS)).replace('__LEGAL_JSON__', () => JSON.stringify(require('./legal').loadLegal())).replace('__NEWS_JSON__', () => JSON.stringify(NEWS)).replace('__FACULTY_JSON__', () => JSON.stringify(fac.app)).replace('__QID_ALIAS_JSON__', () => JSON.stringify({ alias: ALIAS.alias || {}, copy: ALIAS.copy || {} }));
fs.mkdirSync(path.dirname(fac.path(fac.outJsx)), { recursive: true });
fs.writeFileSync(fac.path(fac.outJsx), out);

let q = 0; DATA.forEach(s => s.subjects.forEach(su => su.parts.forEach(p => (p.decks||[]).forEach(d => q += (d.questions||[]).length))));
console.log('Written ' + fac.outJsx + '  |  size: ' + (out.length/1024).toFixed(1) + 'KB  |  total questions: ' + q);
console.log('token replaced: ' + !/__[A-Z_]+_JSON__/.test(out) + '  |  grafi: ' + Object.keys(FIGS).length + '  |  novice: ' + NEWS.length);
