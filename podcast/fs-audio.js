/* FS UL: zvočne razlage (sklop Poslušaj) po predmetih in delih. Vir resnice za polje `audio` v data-fs.json;
   vpiše ga `node add-fs-audio.js` (idempotentno). Posnetki: docs/fs/podcast/<predmet>/, viri (lastni zapiski,
   pisani za uho): docs/fs/podcast-src/<predmet>/, zvezki: podcast/fs-<predmet>/NOTEBOOKS.md.
   `file` je relativen na /fs/. `id` epizode se ne spreminja (nanj je vezan položaj poslušanja), ob ponovnem
   posnetku se spremeni samo `sec` (in po potrebi `sub`). `parts` pove, v katerih delih je epizoda. */
const MERITVE = [
  { id: 'fs-meritve-ep1', n: 1, title: 'Temeljni meroslovni pojmi', sub: 'Od pogreška do zaupanja vrednega rezultata', file: 'podcast/meritve/01-temeljni-meroslovni-pojmi.m4a', sec: 917, parts: ['k1', 'izpit'] },
  { id: 'fs-meritve-ep2', n: 2, title: 'Merilni sistem in signali', sub: 'Pot signala skozi merilno verigo', file: 'podcast/meritve/02-merilni-sistem-in-signali.m4a', sec: 2162, parts: ['k1', 'izpit'] },
  { id: 'fs-meritve-ep3', n: 3, title: 'Statične lastnosti merilne opreme', sub: 'Zakaj decimalke ne zagotavljajo točnih meritev', file: 'podcast/meritve/03-staticne-lastnosti.m4a', sec: 1431, parts: ['k1', 'izpit'] },
  { id: 'fs-meritve-ep4', n: 4, title: 'Dinamične lastnosti merilne opreme', sub: 'Zakaj merilne naprave kažejo preteklost', file: 'podcast/meritve/04-dinamicne-lastnosti.m4a', sec: 1982, parts: ['k2', 'izpit'] },
  { id: 'fs-meritve-ep5', n: 5, title: 'Merilna negotovost', sub: 'Koliko lahko verjamemo rezultatu', file: 'podcast/meritve/05-merilna-negotovost.m4a', sec: 1451, parts: ['k2', 'izpit'] },
  { id: 'fs-meritve-ep6', n: 6, title: 'Piezoelektrična merilna zaznavala', sub: 'Od drobnega naboja do pospeška', file: 'podcast/meritve/06-piezoelektricna-zaznavala.m4a', sec: 1083, parts: ['k2', 'izpit'] },
  { id: 'fs-meritve-ep7', n: 7, title: 'Uporovna merilna zaznavala', sub: 'Od merilnega lističa do Wheatstonovega mostiča', file: 'podcast/meritve/07-uporovna-zaznavala.m4a', sec: 954, parts: ['k2', 'izpit'] },
  { id: 'fs-meritve-ep8', n: 8, title: 'Induktivna in kapacitivna merilna zaznavala', sub: 'Kako merimo brez dotika', file: 'podcast/meritve/08-induktivna-in-kapacitivna-zaznavala.m4a', sec: 1079, parts: ['izpit'] },
];

module.exports = { 'fs-meritve': MERITVE };
