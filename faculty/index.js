/* Nastavitve fakultet: node build.js [fs], node build-web.js [fs], node assign-ids.js [fs] ...
   Brez argumenta EF (data.json), kot pred uvedbo fakultet. */
const path = require('path');
const FACULTIES = ['ef', 'fs'];
function load(arg) {
  const id = String(arg || 'ef').toLowerCase();
  if (!FACULTIES.includes(id)) throw new Error('Neznana fakulteta »' + arg + '« (možno: ' + FACULTIES.join(', ') + ')');
  const f = require('./' + id);
  const p = (x) => (x ? path.join(__dirname, '..', x) : null);
  /* Meni za izbiro fakultete: seznam VSEH fakultet s povezavo, relativno na ta sveženj (EF -> 'fs/', FS -> '../').
     open: false = predogled (viden samo s kodo; keyHash = SHA-256 kode). Prva v seznamu je privzeta (koren strani). */
  const up = '../'.repeat((f.sitePath || '').split('/').filter(Boolean).length);
  const faculties = FACULTIES.map((x) => {
    const o = require('./' + x);
    return { id: o.id, label: o.menu.label, short: o.menu.short, href: (up + (o.sitePath || '')) || './', open: o.public !== false, keyHash: o.public === false ? o.previewKeyHash || null : null, programs: o.programs || [] };
  });
  return { ...f, app: { ...f.app, faculties, preview: f.public === false }, path: p };
}
/* argv: prvi argument, ki je ime fakultete (ostali ostanejo ukazu) */
function fromArgv(argv) {
  const args = argv.slice(2);
  const i = args.findIndex((a) => FACULTIES.includes(String(a).toLowerCase()));
  const fac = load(i >= 0 ? args[i] : 'ef');
  if (i >= 0) args.splice(i, 1);
  return { fac, args };
}
module.exports = { FACULTIES, load, fromArgv };
