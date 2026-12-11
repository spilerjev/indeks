/* Nastavitve fakultet: node build.js [fs], node build-web.js [fs], node assign-ids.js [fs] ...
   Brez argumenta EF (data.json), kot pred uvedbo fakultet. */
const path = require('path');
const FACULTIES = ['ef', 'fs'];
function load(arg) {
  const id = String(arg || 'ef').toLowerCase();
  if (!FACULTIES.includes(id)) throw new Error('Neznana fakulteta »' + arg + '« (možno: ' + FACULTIES.join(', ') + ')');
  const f = require('./' + id);
  const p = (x) => (x ? path.join(__dirname, '..', x) : null);
  return { ...f, path: p };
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
