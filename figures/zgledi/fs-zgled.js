/* ZGLED za grafe FS (nosilec, diagram prostega telesa, paličje) - NI del gradnje: figures/index.js bere samo figures/ (EF) in
   figures/fs (FS), podmape zgledi ne. Pripadajoči zgledni predmet (vprašanja s slikami, $...$, računska z given) je v
   fs-zgled-predmet.json. Za pravi predmet: skopiraj v figures/fs/<predmet>.js, zamenjaj subj in id grafov (začetek »fs-«). */
const { beam, fbd, truss } = require('../lib');

const NOSILEC = { L: 6, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 6, type: 'roller' }], loads: [{ type: 'F', x: 2, F: 12 }, { type: 'q', x0: 3, x1: 6, q: 4 }] };
const PALICJE = { nodes: { A: [0, 0], B: [4, 0], C: [2, 2] }, members: [['A', 'B'], ['A', 'C'], ['B', 'C']], supports: { A: 'pin', B: 'roller' }, loads: [{ node: 'C', F: 10 }] };

module.exports = {
  data: { NOSILEC, PALICJE },
  figs: {
    'fs-zgled-nosilec': beam({ ...NOSILEC, title: 'Prostoležeči nosilec s točkovno in zvezno obremenitvijo' }),
    'fs-zgled-nosilec-r': beam({ ...NOSILEC, reactions: 'values', title: 'Prostoležeči nosilec: reakciji' }),
    'fs-zgled-dpt': fbd({ body: 'box', forces: [{ angle: -90, F: 200, label: 'G = 200 N' }, { angle: 30, F: 120, label: 'F_{1}' }, { angle: 150, F: 120, label: 'F_{2}' }], title: 'Diagram prostega telesa' }),
    'fs-zgled-palicje': truss({ ...PALICJE, memberNames: true, title: 'Trikotno paličje' }),
  },
  attach: [
    { subj: 'fs-zgled', q: 'Prostoležeči nosilec na sliki', fig: 'fs-zgled-nosilec', given: true },
    { subj: 'fs-zgled', q: 'Prostoležeči nosilec na sliki', fig: 'fs-zgled-nosilec-r' },
    { subj: 'fs-zgled', q: 'Trikotno paličje na sliki', fig: 'fs-zgled-palicje', given: true },
    { subj: 'fs-zgled', q: 'Breme visi na dveh enakih vrveh', fig: 'fs-zgled-dpt', given: true },
  ],
};
