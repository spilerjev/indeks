#!/usr/bin/env node
/* FS UL: vpiše zvočne epizode iz podcast/fs-audio.js v polje `audio` delov v data-fs.json.
   Idempotentno: del dobi natanko epizode, ki ga navajajo v `parts` (po vrsti `n`), delu brez epizod se `audio` odstrani.
   Vprašanj, kompletov in id-jev se ne dotika. Zaženi po vsakem `integrate-fs.js` predmeta (ta predmet zgradi na novo
   in `audio` izpusti), nato `node build.js fs && node build-web.js fs`.
     node add-fs-audio.js           vpiše
     node add-fs-audio.js --check   samo preveri (izhod 1, če data-fs.json ni usklajen ali posnetek manjka) */
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data-fs.json');
const AUDIO = require('./podcast/fs-audio');
const check = process.argv.includes('--check');
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const subjects = new Map();
for (const sem of data) for (const s of sem.subjects) subjects.set(s.id, s);

let err = 0, changed = 0;
const fail = (m) => { console.error('NAPAKA: ' + m); err++; };
const seen = new Set();
for (const [sid, eps] of Object.entries(AUDIO)) {
  const subj = subjects.get(sid);
  if (!subj) { fail('predmeta ni v data-fs.json: ' + sid); continue; }
  const partIds = new Set(subj.parts.map((p) => p.id));
  for (const e of eps) {
    for (const k of ['id', 'n', 'title', 'sub', 'file', 'sec', 'parts']) if (e[k] == null) fail(`${sid}: epizoda brez polja ${k}: ${JSON.stringify(e).slice(0, 80)}`);
    if (!String(e.id).startsWith(sid + '-ep')) fail(`${e.id}: id se mora začeti s ${sid}-ep`);
    if (seen.has(e.id)) fail('podvojen id epizode: ' + e.id); seen.add(e.id);
    for (const p of e.parts || []) if (!partIds.has(p)) fail(`${e.id}: dela ${p} ni v predmetu`);
    const f = path.join(__dirname, 'docs', 'fs', e.file);
    if (!fs.existsSync(f)) fail(`${e.id}: posnetka ni: docs/fs/${e.file}`);
    else if (fs.statSync(f).size > 25 * 1048576) fail(`${e.id}: posnetek je večji od 25 MiB (stisni: afconvert -f m4af -d aac -b 72000)`);
  }
  for (const part of subj.parts) {
    const want = eps.filter((e) => e.parts.includes(part.id)).sort((a, b) => a.n - b.n)
      .map(({ id, n, title, sub, file, sec }) => ({ id, n, title, sub, file, sec }));
    const same = JSON.stringify(part.audio || []) === JSON.stringify(want);
    if (!same) { changed++; if (want.length) part.audio = want; else delete part.audio; }
    console.log(`${sid}/${part.id}: ${want.length} epizod${same ? '' : check ? '  (NI USKLAJENO)' : '  (posodobljeno)'}`);
  }
}
// predmet, ki ga v podcast/fs-audio.js ni, ne sme nositi zastarelih epizod
for (const [sid, subj] of subjects) if (!AUDIO[sid]) for (const part of subj.parts) if (part.audio) fail(`${sid}/${part.id} ima audio, ki ga ni v podcast/fs-audio.js`);

if (err) process.exit(1);
if (check) { if (changed) { console.error(`data-fs.json ni usklajen s podcast/fs-audio.js (${changed} delov): zaženi node add-fs-audio.js`); process.exit(1); } console.log('zvok usklajen'); }
else if (changed) { fs.writeFileSync(FILE, JSON.stringify(data)); console.log(`data-fs.json posodobljen (${changed} delov)`); }
else console.log('brez sprememb');
