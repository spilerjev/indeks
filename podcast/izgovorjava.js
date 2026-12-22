#!/usr/bin/env node
/* Izgovorjava decimalnih števil v podcastih (NotebookLM / Gemini Notebook).
   Voditelja sta decimalke brala »52 vejica 2«; v slovenščini se bere »52 cela 2«.
   Skripta v vsak vir docs/podcast-src/**.md in docs/fs/podcast-src/**.md z decimalkami vstavi (ali posodobi)
   blok »Izgovorjava števil« takoj pod vrstico »Tema: …«. Telo vira ostane nespremenjeno.

   Uporaba:
     node podcast/izgovorjava.js            # vstavi/posodobi blok, kjer manjka (idempotentno)
     node podcast/izgovorjava.js --check    # samo preveri; izhod 1, če kje manjka
     node podcast/izgovorjava.js --stats    # število decimalk po viru (za oceno prizadetih epizod)

   Isto pravilo gre tudi v fokus-prompt (glej PROMPT_VRSTICA spodaj in podcast/PROMPT.md). */
const fs = require('fs');
const path = require('path');

// EF: docs/podcast-src, FS: docs/fs/podcast-src. Mapa lahko manjka (sparse checkout v delovnem drevesu FS izključuje vire EF).
const DOCS = path.join(__dirname, '..', 'docs');
const ROOTS = [path.join(DOCS, 'podcast-src'), path.join(DOCS, 'fs', 'podcast-src')].filter((d) => fs.existsSync(d));
const START = '<!-- izgovorjava:start -->';
const END = '<!-- izgovorjava:end -->';
const BLOK = [
  START,
  '> **Izgovorjava števil (za voditelja):** decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«. ' +
  'Primeri: 2,2 = »dve cela dve«; 52,2 = »dvainpetdeset cela dve«; 1,96 = »ena cela šestindevetdeset«; ' +
  '0,05 = »nič cela nič pet«; 114,5 % = »sto štirinajst cela pet odstotka«. ' +
  'Pri treh ali več decimalkah berita števke posamično: 0,0278 = »nič cela nič dve sedem osem«. ' +
  'Pika v 1.500 ločuje tisočice (»tisoč petsto«).',
  END,
].join('\n');
const PROMPT_VRSTICA =
  'Decimalno vejico vedno izgovorita kot »cela«, nikoli »vejica« (2,2 = dve cela dve; 0,05 = nič cela nič pet).';

const DEC = /\d,\d/g;

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return files(p);
    return e.name.endsWith('.md') ? [p] : [];
  });
}

function decimals(text) {
  const body = text.replace(new RegExp(`${START}[\\s\\S]*?${END}\\n*`), '');
  return (body.match(DEC) || []).length;
}

function apply(text) {
  const re = new RegExp(`${START}[\\s\\S]*?${END}`);
  if (re.test(text)) return text.replace(re, BLOK);
  const lines = text.split('\n');
  let i = lines.findIndex((l) => /^Tema:/.test(l));
  if (i < 0) i = lines.findIndex((l) => /^# /.test(l));
  // vstavi za izbrano vrstico, z eno prazno vrstico pred in po bloku
  lines.splice(i + 1, 0, '', BLOK);
  return lines.join('\n').replace(new RegExp(`${END}\\n(?!\\n)`), `${END}\n\n`);
}

const mode = process.argv[2] || '';
if (mode === '--prompt') { console.log(PROMPT_VRSTICA); process.exit(0); }
const all = ROOTS.flatMap((r) => files(r)).sort();
let missing = 0;
let changed = 0;
for (const f of all) {
  const rel = path.relative(DOCS, f);
  const text = fs.readFileSync(f, 'utf8');
  const n = decimals(text);
  if (mode === '--stats') {
    if (n) console.log(String(n).padStart(4), rel);
    continue;
  }
  if (!n) continue;
  const next = apply(text);
  if (next === text) continue;
  if (mode === '--check') {
    missing++;
    console.log('manjka/zastarel:', rel);
  } else {
    fs.writeFileSync(f, next);
    changed++;
    console.log('posodobljen:', rel, `(${n} decimalk)`);
  }
}
if (mode === '--check') {
  console.log(missing ? `${missing} virov brez bloka` : 'vsi viri z decimalkami imajo blok');
  process.exit(missing ? 1 : 0);
}
if (!mode) console.log(`${changed} virov posodobljenih`);
module.exports = { BLOK, PROMPT_VRSTICA };
