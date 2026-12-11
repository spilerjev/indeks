/* Formule po predmetih FS UL za zavihek »Formule« (kot formulas.js za EF). Matematični zapis: $...$ (KaTeX).
   Oblika: FORMULAS[predmet] = [{ g: skupina, items: [{ n: ime, f: formula, d?: pojasnilo }] }]. Dodaj/uredi tukaj, nato: node build.js fs */
const F = (n, f, d) => (d ? { n, f, d } : { n, f });

module.exports = {
  /* ZGLED (testni predmet, zamenja ga prava vsebina) */
  'fs-zgled': [
    { g: 'Ravnotežje', items: [
      F('Ravnotežje sil', '$\\sum F_x = 0, \\quad \\sum F_y = 0$'),
      F('Momentna enačba', '$\\sum M_A = 0$', 'točko A izberi v podpori z največ neznankami'),
      F('Moment sile', '$M = F \\cdot d$', 'd = pravokotna razdalja do nosilke sile'),
      F('Rezultanta zvezne obremenitve', '$R = q \\cdot a$', 'prijemlje v težišču lika obremenitve'),
    ]},
  ],
};
