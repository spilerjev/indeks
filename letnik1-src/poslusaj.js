/* 1. letnik: zvočne razlage (sklop Poslušaj) po delih. Modul je seznam predmetov; add-letnik1-vsebina.js prenese mp.audio.
   Posnetki: docs/podcast/<predmet-del>/, viri (lastni zapiski): docs/podcast-src/<predmet-del>/. */
module.exports = [
  { id: 'pravo', parts: [
    { id: 'k1', audio: [
      { id: 'pravo-k1-ep1', n: 1, title: 'Uvod v pravoznanstvo', sub: 'Osnove poslovnega prava in izpitne pasti', file: 'podcast/pravo-k1/01-pravoznanstvo.m4a', sec: 1498 },
      { id: 'pravo-k1-ep2b', n: 2, title: 'Pravo Evropske unije', sub: 'Kako evropsko pravo povozi slovensko ustavo', file: 'podcast/pravo-k1/02b-pravo-EU-lastni-primeri.m4a', sec: 1235 },
      { id: 'pravo-k1-ep3b', n: 3, title: 'Stvarno pravo', sub: 'Ekonomska logika stvarnega prava', file: 'podcast/pravo-k1/03b-stvarno-pravo-lastni-primeri.m4a', sec: 1291 },
      { id: 'pravo-k1-ep4', n: 4, title: 'Obligacijsko pravo', sub: 'Skrite pasti obligacijskega prava', file: 'podcast/pravo-k1/04-obligacijsko-pravo.m4a', sec: 1732 },
    ] },
    { id: 'k2', audio: [
      { id: 'pravo-k2-ep1', n: 1, title: 'Gospodarske družbe: splošna pravila, s.p. in osebne družbe', sub: 'Kdaj podjetnik odgovarja z osebnim premoženjem', file: 'podcast/pravo-k2/01-druzbe-splosno-sp-osebne.m4a', sec: 1593 },
      { id: 'pravo-k2-ep2', n: 2, title: 'Kapitalske družbe: d.o.o. in d.d.', sub: 'Pravila igre v d.o.o. in d.d.', file: 'podcast/pravo-k2/02-doo-dd.m4a', sec: 1246 },
    ] },
  ] },
  { id: 'mikro', parts: [
    { id: 'k2', audio: [
      { id: 'mikro-k2-ep1', n: 1, title: 'Proizvodnja: produkcijska funkcija, mejni proizvod, izokvante', sub: 'Zakaj več delavcev lahko zmanjša proizvodnjo', file: 'podcast/mikro-k2/01-proizvodnja.m4a', sec: 1565 },
      { id: 'mikro-k2-ep2', n: 2, title: 'Stroški: kratkoročne krivulje in dolgoročni optimum', sub: 'Kdaj se splača poslovati z izgubo', file: 'podcast/mikro-k2/02-stroski.m4a', sec: 1749 },
      { id: 'mikro-k2-ep3', n: 3, title: 'Popolna konkurenca: odločitev podjetja in ravnovesje panoge', sub: 'Cena, mejni stroški in vstop v panogo', file: 'podcast/mikro-k2/03-popolna-konkurenca.m4a', sec: 1082 },
    ] },
  ] },
  { id: 'mat', parts: [
    { id: 'k2', audio: [
      { id: 'mat-k2-ep1', n: 1, title: 'Matrike, determinante in sistemi linearnih enačb', sub: 'Matrični račun, determinante in sistemi enačb', file: 'podcast/mat-k2/01-matrike-sistemi.m4a', sec: 2061 },
      { id: 'mat-k2-ep2', n: 2, title: 'Verjetnostni račun: kombinatorika, Bayes, slučajne spremenljivke', sub: 'Kombinatorika in Bayesova logika odločitev', file: 'podcast/mat-k2/02-verjetnost.m4a', sec: 1392 },
    ] },
  ] },
];
