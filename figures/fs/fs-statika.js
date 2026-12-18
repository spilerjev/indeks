/* SESTAVLJENO z node sestavi-slike.js iz figures/_gen.js in figures/deli/*.js (ne urejaj ročno).
   Slike za predmet Statika in kinematika (fs-statika). Pri integraciji gre ta datoteka v figures/fs/fs-statika.js
   (zato '../lib'; v delovni mapi statika/ '../lib' kaže na statika/lib.js, ki preusmeri na motor).
   Vsaka slika je narisana iz objekta v `data`; isti objekt uporabi chk v vsebina/vprasanja.js, zato so številke na sliki in v nalogi iste.
   preveri.js še preveri, da so vse številke s slike zapisane tudi v besedilu vprašanja.
   Generatorji beam/truss/fbd so iz lib.js; lastni (spodaj) so lik, obesa, klanec, nosilecG, okvir in mehanizem. Pomožne funkcije
   (puščica, podpora, ovoj SVG) so prepis nerazkritih funkcij iz lib.js (arrowPx, supportPx, svgWrap ...), ker jih lib ne izvaža. */
const lib = require('../lib');
const { beam, truss, trussSolve, beamReactions, num } = lib;

/* ───────── pomožno (prepis iz lib.js, ki teh funkcij ne izvaža) ───────── */
const D2R = Math.PI / 180;
const r1 = (x) => Math.round(x * 10) / 10;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rich(s) {
  const m = /_\{([^}]*)\}/.exec(s);
  if (!m) return esc(s);
  const before = s.slice(0, m.index), sub = m[1], after = s.slice(m.index + m[0].length);
  return esc(before) + `<tspan dy="3" font-size="74%">${esc(sub)}</tspan>` + (after ? `<tspan dy="-3">${rich(after)}</tspan>` : '');
}
const plain = (s) => String(s).replace(/_\{([^}]*)\}/g, '$1');
function bounds() {
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  b.add = (x, y) => { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); return b; };
  b.text = (x, y, label, anchor) => { const w = plain(label).length * 6.4 + 4; const xs = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2; b.add(xs, y - 12); b.add(xs + w, y + 4); return b; };
  return b;
}
function svgWrap(parts, b, title, pad = 8, minW = 340) {
  const ex = Math.max(0, minW - (b.x1 - b.x0 + 2 * pad)) / 2;
  const x = r1(b.x0 - pad - ex), y = r1(b.y0 - pad), w = r1(b.x1 - b.x0 + 2 * pad + 2 * ex), h = r1(b.y1 - b.y0 + 2 * pad);
  return `<svg viewBox="${x} ${y} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(plain(title || 'slika'))}">${parts.join('')}</svg>`;
}
const ARW = { F: ['cS', 'tS'], R: ['cD', 'tD'], G: ['c3', 'dt'] };
function arrowPx(x0, y0, x1, y1, kind = 'F', sw) {
  const [lc, hc] = ARW[kind] || ARW.F, a = Math.atan2(y1 - y0, x1 - x0), hs = 8;
  const ex = x1 - (hs - 1) * Math.cos(a), ey = y1 - (hs - 1) * Math.sin(a);
  const h1 = a + Math.PI - 0.4, h2 = a + Math.PI + 0.4;
  return `<line class="${lc}"${sw ? ` style="stroke-width:${sw}"` : ''} x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(ex)}" y2="${r1(ey)}"/>` +
    `<polygon class="${hc}" points="${r1(x1)},${r1(y1)} ${r1(x1 + hs * Math.cos(h1))},${r1(y1 + hs * Math.sin(h1))} ${r1(x1 + hs * Math.cos(h2))},${r1(y1 + hs * Math.sin(h2))}"/>`;
}
const txt = (x, y, label, cls = 't', anchor = 'middle') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${rich(label)}</text>`;
function momentPx(cx, cy, r, ccw, kind = 'F') {
  const [lc, hc] = ARW[kind] || ARW.F;
  const a0 = ccw ? 200 : -20, a1 = ccw ? -20 : 200;
  const P = (deg) => [cx + r * Math.cos(deg * D2R), cy - r * Math.sin(deg * D2R)];
  const [sx, sy] = P(a0), [ex, ey] = P(a1);
  const tang = ccw ? (a1 - 90) * D2R : (a1 + 90) * D2R;
  const dx = Math.cos(tang), dy = -Math.sin(tang), hs = 8;
  const h1 = Math.atan2(dy, dx) + Math.PI - 0.4, h2 = Math.atan2(dy, dx) + Math.PI + 0.4;
  return `<path class="${lc}" d="M${r1(sx)},${r1(sy)} A${r} ${r} 0 1 ${ccw ? 0 : 1} ${r1(ex)},${r1(ey)}"/>` +
    `<polygon class="${hc}" points="${r1(ex)},${r1(ey)} ${r1(ex + hs * Math.cos(h1))},${r1(ey + hs * Math.sin(h1))} ${r1(ex + hs * Math.cos(h2))},${r1(ey + hs * Math.sin(h2))}"/>`;
}
function supportPx(x, y, type, b, side) {
  const out = [];
  if (type === 'fixed') {
    const h = 26, s = side || -1;
    out.push(`<line class="pl" style="stroke-width:2.4" x1="${r1(x)}" y1="${r1(y - h)}" x2="${r1(x)}" y2="${r1(y + h)}"/>`);
    for (let k = -h; k < h; k += 7) out.push(`<line class="gd" x1="${r1(x)}" y1="${r1(y + k + 7)}" x2="${r1(x + s * 7)}" y2="${r1(y + k)}"/>`);
    b.add(x + s * 9, y - h).add(x, y + h);
    return out.join('');
  }
  const t = 15, w = 11;
  out.push(`<polygon class="a0" points="${r1(x)},${r1(y)} ${r1(x - w)},${r1(y + t)} ${r1(x + w)},${r1(y + t)}"/>`);
  out.push(`<circle class="dt" cx="${r1(x)}" cy="${r1(y)}" r="2.4"/>`);
  let gy = y + t;
  if (type === 'roller') { out.push(`<circle class="a0" cx="${r1(x - 5)}" cy="${r1(gy + 3.5)}" r="3"/><circle class="a0" cx="${r1(x + 5)}" cy="${r1(gy + 3.5)}" r="3"/>`); gy += 7; }
  out.push(`<line class="pl" x1="${r1(x - w - 5)}" y1="${r1(gy)}" x2="${r1(x + w + 5)}" y2="${r1(gy)}"/>`);
  for (let k = -w - 3; k <= w + 3; k += 6) out.push(`<line class="gd" x1="${r1(x + k)}" y1="${r1(gy)}" x2="${r1(x + k - 5)}" y2="${r1(gy + 6)}"/>`);
  b.add(x - w - 10, y).add(x + w + 5, gy + 7);
  return out.join('');
}
// kotirna črta med (x0,y0) in (x1,y1) v px, zamaknjena za off px pravokotno; oznaka na sredini
function dimPx(x0, y0, x1, y1, label, off, b) {
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  const ax = x0 + nx * off, ay = y0 + ny * off, bx = x1 + nx * off, by = y1 + ny * off;
  const out = [`<line class="ax" x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}"/>`,
    `<line class="gd" x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(ax + nx * 4)}" y2="${r1(ay + ny * 4)}"/>`,
    `<line class="gd" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx + nx * 4)}" y2="${r1(by + ny * 4)}"/>`,
    `<line class="ax" x1="${r1(ax - nx * 4)}" y1="${r1(ay - ny * 4)}" x2="${r1(ax + nx * 4)}" y2="${r1(ay + ny * 4)}"/>`,
    `<line class="ax" x1="${r1(bx - nx * 4)}" y1="${r1(by - ny * 4)}" x2="${r1(bx + nx * 4)}" y2="${r1(by + ny * 4)}"/>`];
  const mx = (ax + bx) / 2 + nx * 9, my = (ay + by) / 2 + ny * 9 + 4;
  out.push(txt(mx, my, label, 't')); b.text(mx, my, label).add(ax, ay).add(bx, by);
  return out.join('');
}
// lok kota v središču (ox,oy) od smeri a0 do a1 (stopinje, matematično, y gor) z oznako
function arcPx(ox, oy, a0, a1, r, label, b) {
  const P = (deg) => [ox + r * Math.cos(deg * D2R), oy - r * Math.sin(deg * D2R)];
  const [sx, sy] = P(a0), [ex, ey] = P(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
  const [tx, ty] = P((a0 + a1) / 2).map((v, i) => v + (i ? 4 : 0));
  const [lx, ly] = [ox + (r + 13) * Math.cos((a0 + a1) / 2 * D2R), oy - (r + 13) * Math.sin((a0 + a1) / 2 * D2R) + 4];
  if (b) b.text(lx, ly, label).add(sx, sy).add(ex, ey);
  return `<path class="gd" style="fill:none;opacity:1" d="M${r1(sx)},${r1(sy)} A${r} ${r} 0 ${large} ${sweep} ${r1(ex)},${r1(ey)}"/>` + txt(lx, ly, label, 't') + (tx && ty ? '' : '');
}

/* ───────── lastni generatorji ───────── */

/* Sestavljen ravninski lik: o = { parts: [{ t: 'rect', x, y, w, h } | { t: 'tri', pts: [[x,y]x3] } | { t: 'circ', x, y, r } | { t: 'semi', x, y, r, dir: 'up'|'down'|'left'|'right' } | { t: 'quarter', x, y, r, q: 1..4 }],
   vsak del ima lahko hole: true (izrez); dims: [{ a: [x,y], b: [x,y], label, off }], axes: true (osi x, y skozi izhodišče), unit: 'cm', w: 340, title }. Koordinate v enotah lika, y gor. */
function lik(o) {
  const all = [];
  o.parts.forEach((p) => {
    if (p.t === 'rect') all.push([p.x, p.y], [p.x + p.w, p.y + p.h]);
    else if (p.t === 'tri') p.pts.forEach((q) => all.push(q));
    else all.push([p.x - p.r, p.y - p.r], [p.x + p.r, p.y + p.r]);
  });
  const xs = all.map((p) => p[0]).concat(0), ys = all.map((p) => p[1]).concat(0);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = (o.w || 300) / Math.max(maxX - minX, (maxY - minY) * 1.15), X = (x) => (x - minX) * s, Y = (y) => (maxY - y) * s;
  const b = bounds(), parts = [];
  const shapeSvg = (p, cls) => {
    if (p.t === 'rect') return `<rect class="${cls}" x="${r1(X(p.x))}" y="${r1(Y(p.y + p.h))}" width="${r1(p.w * s)}" height="${r1(p.h * s)}"/>`;
    if (p.t === 'tri') return `<polygon class="${cls}" points="${p.pts.map((q) => r1(X(q[0])) + ',' + r1(Y(q[1]))).join(' ')}"/>`;
    if (p.t === 'circ') return `<circle class="${cls}" cx="${r1(X(p.x))}" cy="${r1(Y(p.y))}" r="${r1(p.r * s)}"/>`;
    const a0 = p.t === 'semi' ? { up: 0, left: 90, down: 180, right: 270 }[p.dir || 'up'] : (p.q - 1) * 90, a1 = a0 + (p.t === 'semi' ? 180 : 90);
    const P = (deg) => [X(p.x + p.r * Math.cos(deg * D2R)), Y(p.y + p.r * Math.sin(deg * D2R))];
    const [sx, sy] = P(a0), [ex, ey] = P(a1);
    return `<path class="${cls}" d="M${r1(X(p.x))},${r1(Y(p.y))} L${r1(sx)},${r1(sy)} A${r1(p.r * s)} ${r1(p.r * s)} 0 0 0 ${r1(ex)},${r1(ey)} Z"/>`;
  };
  o.parts.filter((p) => !p.hole).forEach((p) => { parts.push(shapeSvg(p, 'a1')); });
  o.parts.filter((p) => p.hole).forEach((p) => { parts.push(shapeSvg(p, 'a0')); parts.push(shapeSvg(p, 'pl').replace('class="pl"', 'class="pl" style="fill:none;stroke-dasharray:4 3"')); });
  o.parts.filter((p) => !p.hole).forEach((p) => { parts.push(shapeSvg(p, 'pl').replace('class="pl"', 'class="pl" style="fill:none"')); });
  b.add(X(minX), Y(maxY)).add(X(maxX), Y(minY));
  if (o.axes !== false) {
    const ox = X(0), oy = Y(0);
    parts.push(arrowPx(ox, oy, X(maxX) + 26, oy, 'G', 1.2), arrowPx(ox, oy, ox, Y(maxY) - 26, 'G', 1.2), txt(X(maxX) + 30, oy + 4, 'x', 't', 'start'), txt(ox - 6, Y(maxY) - 28, 'y', 't', 'end'), txt(ox - 6, oy + 14, 'O', 't', 'end'));
    b.add(ox - 16, oy + 16).add(X(maxX) + 40, Y(maxY) - 40);
  }
  (o.dims || []).forEach((d) => parts.push(dimPx(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), d.label || num(Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1])) + ' ' + (o.unit || 'cm'), d.off == null ? 16 : d.off, b)));
  return svgWrap(parts, b, o.title || 'Sestavljen lik');
}

/* Breme na vrveh (sile s skupnim prijemališčem): o = { ropes: [{ angle (od vodoravnice, stopinje, smer od vozla proti sidrišču), len?: px, label, anchor: 'ceil'|'wall' }],
   load: { label } (navpično navzdol), title }. Vozel je v izhodišču. */
function obesa(o) {
  const b = bounds(), parts = [];
  o.ropes.forEach((r) => {
    const L = r.len || 110, a = r.angle * D2R, ex = L * Math.cos(a), ey = -L * Math.sin(a);
    parts.push(`<line class="pl" style="stroke-width:1.8" x1="0" y1="0" x2="${r1(ex)}" y2="${r1(ey)}"/>`);
    // sidrišče: kratka črta s šrafuro
    if (Math.abs(Math.sin(a)) > 0.5) { parts.push(`<line class="pl" style="stroke-width:2.4" x1="${r1(ex - 18)}" y1="${r1(ey)}" x2="${r1(ex + 18)}" y2="${r1(ey)}"/>`); for (let k = -16; k <= 14; k += 6) parts.push(`<line class="gd" x1="${r1(ex + k)}" y1="${r1(ey)}" x2="${r1(ex + k + 5)}" y2="${r1(ey - 6)}"/>`); b.add(ex - 20, ey - 8).add(ex + 20, ey); }
    else { const sx = Math.sign(ex); parts.push(`<line class="pl" style="stroke-width:2.4" x1="${r1(ex)}" y1="${r1(ey - 18)}" x2="${r1(ex)}" y2="${r1(ey + 18)}"/>`); for (let k = -16; k <= 14; k += 6) parts.push(`<line class="gd" x1="${r1(ex)}" y1="${r1(ey + k)}" x2="${r1(ex + sx * 6)}" y2="${r1(ey + k - 5)}"/>`); b.add(ex - 8, ey - 20).add(ex + 8, ey + 20); }
    const lx = ex * 0.55 + (ex >= 0 ? 8 : -8), ly = ey * 0.55 - 4;
    if (r.label) { parts.push(txt(lx, ly, r.label, 'tl', ex >= 0 ? 'start' : 'end')); b.text(lx, ly, r.label, ex >= 0 ? 'start' : 'end'); }
    // kot od vodoravnice ob vozlu
    if (Math.abs(Math.cos(a)) > 0.02 && Math.abs(Math.sin(a)) > 0.02) {
      const hx = Math.sign(Math.cos(a)), base = hx > 0 ? 0 : 180, deg = r.angle;
      parts.push(`<line class="gd" x1="0" y1="0" x2="${r1(hx * 44)}" y2="0"/>`);
      parts.push(arcPx(0, 0, Math.min(base, deg), Math.max(base, deg), 30, num(hx > 0 ? deg : 180 - deg) + '°', b));
    }
    b.add(ex, ey);
  });
  parts.push(`<circle class="dt" cx="0" cy="0" r="3.4"/>`);
  parts.push(`<line class="pl" x1="0" y1="0" x2="0" y2="40"/><rect class="a0" x="-18" y="40" width="36" height="26" rx="2"/><rect class="pl" style="fill:none" x="-18" y="40" width="36" height="26" rx="2"/>`);
  if (o.load) { parts.push(txt(0, 58, o.load.label, 'tS')); b.text(0, 58, o.load.label); }
  b.add(-20, 0).add(20, 70);
  return svgWrap(parts, b, o.title || 'Breme na vrveh');
}

/* Telo na klancu: o = { angle (stopinje), label (oznaka telesa), force?: { angle: kot glede na klanec navzgor (stopinje, 0 = vzporedno navzgor), label }, title }. */
function klanec(o) {
  const b = bounds(), parts = [], a = o.angle * D2R, L = 240, H = L * Math.tan(a);
  parts.push(`<polygon class="a0" points="0,0 ${r1(L)},0 ${r1(L)},${r1(-H)}"/><polygon class="pl" style="fill:none" points="0,0 ${r1(L)},0 ${r1(L)},${r1(-H)}"/>`);
  parts.push(arcPx(0, 0, 0, o.angle, 40, num(o.angle) + '°', b));
  const ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);   // ux,uy navzgor po klancu (zaslon), n pravokotno ven
  const cx = L * 0.55 * ux, cy = L * 0.55 * uy, S = 34;
  const c = [[0, 0], [S, 0], [S, S], [0, S]].map(([p, q]) => [cx + p * ux - (S / 2) * ux + q * nx, cy + p * uy - (S / 2) * uy + q * ny]);
  parts.push(`<polygon class="a1" points="${c.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/><polygon class="pl" style="fill:none" points="${c.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/>`);
  const mx = cx + (S / 2) * nx, my = cy + (S / 2) * ny;
  parts.push(txt(mx, my + 4, o.label || 'm', 'tl'));
  if (o.force) {
    const fa = a + o.force.angle * D2R, dx = Math.cos(fa), dy = -Math.sin(fa), len = 60;
    const sx = mx + dx * (S / 2 + 2), sy = my + dy * (S / 2 + 2);
    parts.push(arrowPx(sx, sy, sx + dx * len, sy + dy * len, 'F'));
    const lx = sx + dx * (len + 8), ly = sy + dy * (len + 8) + 4;
    parts.push(txt(lx, ly, o.force.label, 'tS', dx > 0.3 ? 'start' : dx < -0.3 ? 'end' : 'middle')); b.text(lx, ly, o.force.label, dx > 0.3 ? 'start' : 'middle').add(sx + dx * len, sy + dy * len);
  }
  b.add(0, 4).add(L, -H);
  return svgWrap(parts, b, o.title || 'Telo na klancu');
}

/* Nosilec s členki (Gerberjev) ali več podporami: o = { L, supports: [{ name, x, type: 'pin'|'roller'|'fixed' }], hinges: [x...], loads (kot pri beam), title, uF, uL, uM }.
   Riše enako kot lib.beam (brez reakcij), doda členke (krožec v osi nosilca). */
function nosilecG(o) {
  const svg = beam({ ...o, reactions: false });
  const W = o.w || 360, s = (W - 80) / o.L, X = (x) => 40 + x * s;
  const hinges = (o.hinges || []).map((x, i) => `<circle class="a0" cx="${r1(X(x))}" cy="0" r="5"/><circle class="pl" style="fill:none" cx="${r1(X(x))}" cy="0" r="5"/>` + txt(X(x), 22, (o.hingeNames || [])[i] || 'G', 'tl'));
  // členke dodamo pred zaprtjem </svg>: viewBox nosilca jih že zajame (so na osi), oznako nad osjo pa tudi (zvezne obremenitve so višje)
  return svg.replace('</svg>', hinges.join('') + '</svg>');
}

/* Ravninski okvir (lomljen nosilec): o = { nodes: { A: [x,y] (m, y gor) }, members: [['A','B'], ...], supports: { A: 'pin'|'roller'|'fixed', ... }, sides: { A: -1|1 } (stran vpetja),
   loads: [{ node? | at: [x,y], F, angle (stopinje, −90 = navzdol), label } | { type: 'q', from: 'A', to: 'B', q, label } | { type: 'M', node, M, label }], dims: [{ a: [x,y], b: [x,y], label, off }], title }. */
function okvir(o) {
  const P = Object.values(o.nodes), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = (o.w || 260) / Math.max(1e-9, maxX - minX, maxY - minY), X = (x) => (x - minX) * s, Y = (y) => (maxY - y) * s;
  const b = bounds(), parts = [];
  o.members.forEach(([p, q]) => { const A = o.nodes[p], B = o.nodes[q]; parts.push(`<line class="pl" style="stroke-width:5;stroke-linecap:round;opacity:.55" x1="${r1(X(A[0]))}" y1="${r1(Y(A[1]))}" x2="${r1(X(B[0]))}" y2="${r1(Y(B[1]))}"/><line class="pl" style="stroke-width:1.4" x1="${r1(X(A[0]))}" y1="${r1(Y(A[1]))}" x2="${r1(X(B[0]))}" y2="${r1(Y(B[1]))}"/>`); b.add(X(A[0]), Y(A[1])).add(X(B[0]), Y(B[1])); });
  Object.entries(o.supports || {}).forEach(([n, t]) => parts.push(supportPx(X(o.nodes[n][0]), Y(o.nodes[n][1]) + (t === 'fixed' ? 0 : 3), t, b, (o.sides || {})[n] || -1)));
  const cx = (minX + maxX) / 2;
  Object.entries(o.nodes).forEach(([n, [x, y]]) => { if ((o.hide || []).includes(n)) return; const hx = x < cx ? -1 : 1, lx = X(x) + hx * 9, ly = Y(y) - 8; parts.push(txt(lx, ly, n, 'tl', hx < 0 ? 'end' : 'start')); b.text(lx, ly, n, hx < 0 ? 'end' : 'start'); });
  (o.hinges || []).forEach((n) => { const [x, y] = o.nodes[n]; parts.push(`<circle class="a0" cx="${r1(X(x))}" cy="${r1(Y(y))}" r="5"/><circle class="pl" style="fill:none" cx="${r1(X(x))}" cy="${r1(Y(y))}" r="5"/>`); });
  (o.loads || []).forEach((l) => {
    if (l.type === 'q') {
      const A = o.nodes[l.from], B = o.nodes[l.to], ax = X(A[0]), ay = Y(A[1]), bx = X(B[0]), by = Y(B[1]), h = 26;
      parts.push(`<polygon class="a2" points="${r1(ax)},${r1(ay - 4)} ${r1(ax)},${r1(ay - 4 - h)} ${r1(bx)},${r1(by - 4 - h)} ${r1(bx)},${r1(by - 4)}"/>`);
      const nn = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 22));
      for (let k = 0; k <= nn; k++) { const xx = ax + (bx - ax) * k / nn, yy = ay + (by - ay) * k / nn; parts.push(arrowPx(xx, yy - 4 - h, xx, yy - 4, 'F', 1.3)); }
      const lx = (ax + bx) / 2, ly = Math.min(ay, by) - h - 10; parts.push(txt(lx, ly, l.label, 'tS')); b.text(lx, ly, l.label);
    } else if (l.type === 'M') {
      const [x, y] = o.nodes[l.node]; parts.push(momentPx(X(x), Y(y), 16, l.M > 0, 'F')); const lx = X(x), ly = Y(y) - 24; parts.push(txt(lx, ly, l.label, 'tS')); b.text(lx, ly, l.label).add(X(x) - 18, Y(y) - 18).add(X(x) + 18, Y(y) + 18);
    } else {
      const [x, y] = l.at || o.nodes[l.node], a = (l.angle == null ? -90 : l.angle) * D2R, dx = Math.cos(a), dy = -Math.sin(a), len = 46;
      const tx = X(x) - dx * 4, ty = Y(y) - dy * 4, sx = tx - dx * len, sy = ty - dy * len;
      parts.push(arrowPx(sx, sy, tx, ty, 'F'));
      const an = dx > 0.3 ? 'end' : dx < -0.3 ? 'start' : 'middle', lx = sx - dx * 4, ly = sy - dy * 4 + (dy > 0.3 ? -4 : 12);
      parts.push(txt(lx, ly, l.label, 'tS', an)); b.text(lx, ly, l.label, an).add(sx, sy);
    }
  });
  (o.dims || []).forEach((d) => parts.push(dimPx(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), d.label, d.off == null ? -22 : d.off, b)));
  return svgWrap(parts, b, o.title || 'Okvir');
}

/* ───────── slike po temah (iz figures/deli/*.js) ───────── */
const gen = { lik, obesa, klanec, nosilecG, okvir };
const helpers = { bounds, svgWrap, arrowPx, txt, momentPx, supportPx, dimPx, arcPx, rich, r1, D2R };
const CTX = { gen, lib, helpers };
const DELI = [];

/* ═══════ lomljeni.js ═══════ */
DELI.push(['lomljeni.js', (({ gen, lib, helpers }) => {
  const { okvir, nosilecG } = gen;
  const { num } = lib;
  const { bounds, arrowPx, txt, supportPx, dimPx, arcPx, r1 } = helpers;
  const D = Math.PI / 180;

  /* doda dele v obstoječ SVG in razširi viewBox, da zajame meje b */
  const razsiri = (svg, parts, b) => {
    const m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg);
    const [x, y, w, h] = m.slice(1).map(Number);
    const x0 = Math.min(x, b.x0 - 8), y0 = Math.min(y, b.y0 - 8), x1 = Math.max(x + w, b.x1 + 8), y1 = Math.max(y + h, b.y1 + 8);
    return svg.replace(m[0], `viewBox="${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}"`).replace('</svg>', parts.join('') + '</svg>');
  };
  const ovoj = (parts, b, title) => {
    const pad = 8, ex = Math.max(0, 340 - (b.x1 - b.x0 + 2 * pad)) / 2;
    return `<svg viewBox="${r1(b.x0 - pad - ex)} ${r1(b.y0 - pad)} ${r1(b.x1 - b.x0 + 2 * pad + 2 * ex)} ${r1(b.y1 - b.y0 + 2 * pad)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">${parts.join('')}</svg>`;
  };
  /* preslikava koordinat okvirja (enaka kot v gen.okvir) */
  const tf = (o) => {
    const P = Object.values(o.nodes), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const s = (o.w || 260) / Math.max(1e-9, maxX - minX, maxY - minY);
    return { X: (x) => (x - minX) * s, Y: (y) => (maxY - y) * s };
  };
  /* vpetje v tla (vodoravna podlaga) */
  const tla = (x, y, b) => {
    const out = [`<line class="pl" style="stroke-width:2.4" x1="${r1(x - 24)}" y1="${r1(y)}" x2="${r1(x + 24)}" y2="${r1(y)}"/>`];
    for (let k = -22; k <= 22; k += 7) out.push(`<line class="gd" x1="${r1(x + k)}" y1="${r1(y)}" x2="${r1(x + k - 6)}" y2="${r1(y + 7)}"/>`);
    b.add(x - 30, y).add(x + 26, y + 9);
    return out.join('');
  };
  /* Gerberjev nosilec z mero, ki vključuje tudi členke */
  const gerber = (o) => {
    const svg = nosilecG({ ...o, dims: false });
    const W = o.w || 360, s = (W - 80) / o.L, X = (x) => 40 + x * s;
    const xs = new Set([0, o.L]);
    o.supports.forEach((sp) => xs.add(sp.x)); (o.hinges || []).forEach((h) => xs.add(h));
    (o.loads || []).forEach((l) => { if (l.type === 'q') { xs.add(l.x0); xs.add(l.x1); } else xs.add(l.x); });
    const v = [...xs].map((x) => Math.round(x * 1000) / 1000).sort((p, q) => p - q).filter((x, i, a) => i === 0 || x - a[i - 1] > 1e-6);
    const m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg), dy = Number(m[2]) + Number(m[4]) + 8;
    const b = bounds(), parts = [`<line class="ax" x1="${r1(X(v[0]))}" y1="${r1(dy)}" x2="${r1(X(v[v.length - 1]))}" y2="${r1(dy)}"/>`];
    v.forEach((x) => parts.push(`<line class="ax" x1="${r1(X(x))}" y1="${r1(dy - 5)}" x2="${r1(X(x))}" y2="${r1(dy + 5)}"/>`));
    for (let k = 1; k < v.length; k++) parts.push(txt((X(v[k]) + X(v[k - 1])) / 2, dy - 4, num(v[k] - v[k - 1]) + ' m', 't'));
    b.add(X(v[0]), dy - 16).add(X(v[v.length - 1]), dy + 6);
    return razsiri(svg, parts, b);
  };
  const clen = (x, y) => `<circle class="a0" cx="${r1(x)}" cy="${r1(y)}" r="5"/><circle class="pl" style="fill:none" cx="${r1(x)}" cy="${r1(y)}" r="5"/>`;
  const krivulja = (pts) => {
    const d = pts.map((p, i) => (i ? 'L' : 'M') + r1(p[0]) + ',' + r1(p[1])).join(' ');
    return `<path class="pl" style="fill:none;stroke-width:5;stroke-linecap:round;opacity:.55" d="${d}"/><path class="pl" style="fill:none;stroke-width:1.4" d="${d}"/>`;
  };
  const crtkano = (x0, y0, x1, y1) => `<line class="gd" style="stroke-dasharray:4 3" x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(x1)}" y2="${r1(y1)}"/>`;

  const data = {
    LOM_TABLA: { nodes: { A: [0, 0], K: [0, 1], B: [0, 3], C: [2, 3] }, members: [['A', 'K'], ['K', 'B'], ['B', 'C']], F: 4, H: 1.5 },
    LOM_STOP1: { nodes: { A: [0, 0], B: [4, 2.5] }, members: [['A', 'B']], supports: { A: 'pin', B: 'roller' }, q: 3 },
    LOM_STOP2: { nodes: { A: [0, 0], B: [4, 3] }, members: [['A', 'B']], supports: { A: 'pin', B: 'roller' }, q: 2.5 },
    LOM_RAMPA: { nodes: { A: [0, 0], B: [2, 3], C: [6, 3] }, members: [['A', 'B'], ['B', 'C']], supports: { A: 'pin', C: 'roller' }, F: 10, xF: 4, H: 4 },
    LOM_TRI3: { nodes: { A: [0, 0], C: [0, 4], G: [4, 4], D: [8, 4], B: [8, 0] }, members: [['A', 'C'], ['C', 'G'], ['G', 'D'], ['D', 'B']], supports: { A: 'pin', B: 'pin' }, hinges: ['G'], q: 3 },
    LOM_TRI3F: { nodes: { A: [0, 0], C: [0, 3], G: [4, 3], D: [8, 3], B: [8, 0] }, members: [['A', 'C'], ['C', 'G'], ['G', 'D'], ['D', 'B']], supports: { A: 'pin', B: 'pin' }, hinges: ['G'], F: 12, xF: 2 },
    LOM_GAB: { nodes: { A: [0, 0], C: [0, 3], G: [5, 5], D: [10, 3], B: [10, 0] }, members: [['A', 'C'], ['C', 'G'], ['G', 'D'], ['D', 'B']], supports: { A: 'pin', B: 'pin' }, hinges: ['G'], q: 4 },
    LOM_ROKA: { nodes: { A: [0, 0], B: [4 * Math.cos(30 * D), 4 * Math.sin(30 * D)] }, members: [['A', 'B']], supports: { A: 'fixed' }, L: 4, alfa: 30, F: 5 },
    LOM_PAR: { L: 20, f: 4, q: 5 },
    LOM_SVET: { R: 1.2, F: 350 },
    LOM_LOK3: { R: 3, F: 20 },
    LOM_GER1: { L: 5, supports: [{ name: 'A', x: 0, type: 'fixed' }, { name: 'B', x: 5, type: 'roller' }], hinges: [3], loads: [{ type: 'q', x0: 0, x1: 5, q: 2 }] },
    LOM_GER2: { L: 8, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 4, type: 'roller' }, { name: 'C', x: 8, type: 'roller' }], hinges: [5], loads: [{ type: 'F', x: 6.5, F: 12 }] },
    LOM_GER3: { L: 9, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 4, type: 'roller' }, { name: 'C', x: 9, type: 'roller' }], hinges: [5], loads: [{ type: 'q', x0: 5, x1: 9, q: 3 }] },
    LOM_GER4: { L: 6, supports: [{ name: 'A', x: 0, type: 'fixed' }, { name: 'B', x: 6, type: 'roller' }], hinges: [2.5], loads: [{ type: 'F', x: 4.5, F: 9 }] },
  };

  /* ── okvirji ── */
  const T = data.LOM_TABLA, tT = tf(T), bT = bounds();
  const tablaSvg = razsiri(okvir({ ...T, loads: [{ node: 'C', F: T.F, angle: -90, label: '4 kN' }, { node: 'B', F: T.H, angle: 0, label: '1,5 kN' }],
    dims: [{ a: [0, 0], b: [0, 1], label: '1 m', off: -26 }, { a: [0, 1], b: [0, 3], label: '2 m', off: -26 }, { a: [0, 3], b: [2, 3], label: '2 m', off: 22 }], title: 'Steber z ročico in tablo' }),
  [tla(tT.X(0), tT.Y(0), bT)], bT);

  const st = (o, label, dx, dy) => okvir({ ...o, loads: [{ type: 'q', from: 'A', to: 'B', q: o.q, label }],
    dims: [{ a: [0, 0], b: [o.nodes.B[0], 0], label: dx, off: 34 }, { a: [o.nodes.B[0], 0], b: o.nodes.B, label: dy, off: 28 }], title: 'Poševna stopniščna rama' });

  const RA = data.LOM_RAMPA;
  const rampaSvg = okvir({ ...RA, loads: [{ at: [RA.xF, 3], F: RA.F, angle: -90, label: '10 kN' }, { node: 'C', F: RA.H, angle: 180, label: '4 kN' }],
    dims: [{ a: [0, 0], b: [2, 0], label: '2 m', off: 36 }, { a: [2, 0], b: [4, 0], label: '2 m', off: 36 }, { a: [4, 0], b: [6, 0], label: '2 m', off: 36 }, { a: [0, 0], b: [0, 3], label: '3 m', off: -24 }],
    title: 'Okvir s poševnim stebrom' });

  const t3 = okvir({ ...data.LOM_TRI3, loads: [{ type: 'q', from: 'C', to: 'D', q: 3, label: '3 kN/m' }],
    dims: [{ a: [0, 0], b: [4, 0], label: '4 m', off: 36 }, { a: [4, 0], b: [8, 0], label: '4 m', off: 36 }, { a: [8, 0], b: [8, 4], label: '4 m', off: 24 }], title: 'Tričlenski okvir' });
  const F3 = data.LOM_TRI3F;
  const t3f = okvir({ ...F3, loads: [{ at: [F3.xF, 3], F: F3.F, angle: -90, label: '12 kN' }],
    dims: [{ a: [0, 0], b: [2, 0], label: '2 m', off: 36 }, { a: [2, 0], b: [4, 0], label: '2 m', off: 36 }, { a: [4, 0], b: [8, 0], label: '4 m', off: 36 }, { a: [8, 0], b: [8, 3], label: '3 m', off: 24 }], title: 'Tričlenski okvir s točkovno silo' });
  const gab = okvir({ ...data.LOM_GAB, loads: [{ type: 'q', from: 'C', to: 'G', q: 4, label: '4 kN/m' }, { type: 'q', from: 'G', to: 'D', q: 4, label: '4 kN/m' }],
    dims: [{ a: [0, 0], b: [5, 0], label: '5 m', off: 36 }, { a: [5, 0], b: [10, 0], label: '5 m', off: 36 }, { a: [0, 0], b: [0, 3], label: '3 m', off: -24 }, { a: [10, 3], b: [10, 5], label: '2 m', off: 24 }], title: 'Tričlenski dvokapni okvir' });

  const RK = data.LOM_ROKA, tR = tf(RK), bR = bounds();
  const roka = razsiri(okvir({ ...RK, loads: [{ node: 'B', F: RK.F, angle: -90, label: '5 kN' }], dims: [{ a: RK.nodes.A, b: RK.nodes.B, label: '4 m', off: 20 }], title: 'Poševna konzola' }),
    [crtkano(tR.X(0), tR.Y(0), tR.X(0) + 70, tR.Y(0)), arcPx(tR.X(0), tR.Y(0), 0, 30, 44, '30°', bR)], bR.add(tR.X(0) + 70, tR.Y(0)));

  /* ── loki ── */
  const lokPar = () => {
    const o = data.LOM_PAR, s = 16, X = (x) => x * s, Y = (y) => -y * s, yA = (x) => 4 * o.f * x * (o.L - x) / o.L ** 2;
    const b = bounds(), parts = [], pts = [];
    for (let i = 0; i <= 40; i++) { const x = o.L * i / 40; pts.push([X(x), Y(yA(x))]); }
    parts.push(krivulja(pts));
    const top = Y(o.f) - 34;
    parts.push(`<rect class="a2" x="${r1(X(0))}" y="${r1(top)}" width="${r1(X(o.L))}" height="14"/>`);
    for (let x = 0; x <= o.L + 1e-9; x += 2) parts.push(arrowPx(X(x), top + 14, X(x), Y(yA(x)) - 4, 'F', 1.3));
    parts.push(txt(X(o.L / 2), top - 6, '5 kN/m', 'tS')); b.text(X(o.L / 2), top - 6, '5 kN/m');
    parts.push(supportPx(X(0), 3, 'pin', b), supportPx(X(o.L), 3, 'pin', b), clen(X(o.L / 2), Y(o.f)));
    parts.push(txt(X(0) - 14, -6, 'A', 'tl'), txt(X(o.L) + 14, -6, 'B', 'tl'), txt(X(o.L / 2) + 10, Y(o.f) + 16, 'C', 'tl', 'start'));
    parts.push(dimPx(X(0), 0, X(o.L), 0, '20 m', 40, b), dimPx(X(o.L / 2), 0, X(o.L / 2), Y(o.f), '4 m', 0, b));
    b.add(X(0) - 20, top).add(X(o.L) + 20, 30);
    return ovoj(parts, b, 'Tričlenski parabolični lok');
  };
  const svetilka = () => {
    const o = data.LOM_SVET, s = 150, X = (x) => x * s, Y = (y) => -y * s, P = (f) => [o.R - o.R * Math.cos(f * D), o.R * Math.sin(f * D)];
    const b = bounds(), parts = [], pts = [];
    for (let f = 0; f <= 90; f += 3) { const p = P(f); pts.push([X(p[0]), Y(p[1])]); }
    parts.push(krivulja(pts), tla(X(0), Y(0), b));
    const K = P(40), Cx = X(o.R), Cy = Y(o.R);
    parts.push(crtkano(X(o.R), 0, X(0), 0), crtkano(X(o.R), 0, X(K[0]), Y(K[1])), `<circle class="dt" cx="${r1(X(o.R))}" cy="0" r="2.6"/>`);
    parts.push(arcPx(X(o.R), 0, 140, 180, 40, 'φ', b));
    parts.push(txt(X(o.R) + 6, 14, 'O', 'tl', 'start'), txt(X(0) - 8, -8, 'A', 'tl', 'end'), txt(Cx - 4, Cy - 10, 'C', 'tl', 'end'), txt(X(K[0]) - 8, Y(K[1]) - 4, 'K', 'tl', 'end'));
    parts.push(`<circle class="dt" cx="${r1(X(K[0]))}" cy="${r1(Y(K[1]))}" r="3"/>`);
    parts.push(arrowPx(Cx, Cy + 4, Cx, Cy + 52, 'F'), txt(Cx - 6, Cy + 46, '350 N', 'tS', 'end')); b.text(Cx - 6, Cy + 46, '350 N', 'end');
    parts.push(dimPx(Cx, 0, Cx, Cy, 'R = 1,2 m', 30, b));
    b.add(X(0) - 20, Cy - 16).add(Cx + 60, 20);
    return ovoj(parts, b, 'Ukrivljen drog svetilke');
  };
  const lok3 = () => {
    const o = data.LOM_LOK3, s = 40, X = (x) => x * s, Y = (y) => -y * s, P = (f) => [-o.R * Math.cos(f * D), o.R * Math.sin(f * D)];
    const b = bounds(), parts = [], pts = [];
    for (let f = 0; f <= 180; f += 4) { const p = P(f); pts.push([X(p[0]), Y(p[1])]); }
    parts.push(krivulja(pts));
    const K = P(45);
    parts.push(crtkano(0, 0, X(-o.R), 0), crtkano(0, 0, X(K[0]), Y(K[1])), `<circle class="dt" cx="0" cy="0" r="2.6"/>`, arcPx(0, 0, 135, 180, 34, 'φ', b));
    parts.push(supportPx(X(-o.R), 3, 'pin', b), supportPx(X(o.R), 3, 'pin', b), clen(0, Y(o.R)));
    parts.push(arrowPx(0, Y(o.R) - 52, 0, Y(o.R) - 7, 'F'), txt(8, Y(o.R) - 40, '20 kN', 'tS', 'start')); b.text(8, Y(o.R) - 40, '20 kN', 'start').add(0, Y(o.R) - 54);
    parts.push(txt(X(-o.R) - 14, -6, 'A', 'tl'), txt(X(o.R) + 14, -6, 'B', 'tl'), txt(-10, Y(o.R) - 8, 'C', 'tl', 'end'), txt(4, 16, 'O', 'tl', 'start'), txt(X(K[0]) - 8, Y(K[1]) - 4, 'K', 'tl', 'end'));
    parts.push(`<circle class="dt" cx="${r1(X(K[0]))}" cy="${r1(Y(K[1]))}" r="3"/>`);
    parts.push(dimPx(0, 0, X(o.R), 0, 'R = 3 m', 38, b));
    b.add(X(-o.R) - 20, Y(o.R) - 20).add(X(o.R) + 20, 30);
    return ovoj(parts, b, 'Tričlenski polkrožni lok');
  };

  const figs = {
    'fs-statika-lomljeni-tabla': tablaSvg,
    'fs-statika-lomljeni-stopnice1': st(data.LOM_STOP1, '3 kN/m', '4 m', '2,5 m'),
    'fs-statika-lomljeni-stopnice2': st(data.LOM_STOP2, '2,5 kN/m', '4 m', '3 m'),
    'fs-statika-lomljeni-rampa': rampaSvg,
    'fs-statika-lomljeni-tri3': t3,
    'fs-statika-lomljeni-tri3f': t3f,
    'fs-statika-lomljeni-dvokapni': gab,
    'fs-statika-lomljeni-roka': roka,
    'fs-statika-lomljeni-parabola': lokPar(),
    'fs-statika-lomljeni-svetilka': svetilka(),
    'fs-statika-lomljeni-lok3': lok3(),
    'fs-statika-lomljeni-gerber1': gerber({ ...data.LOM_GER1, title: 'Gerberjev nosilec z vpetjem' }),
    'fs-statika-lomljeni-gerber2': gerber({ ...data.LOM_GER2, title: 'Gerberjev nosilec na treh podporah' }),
    'fs-statika-lomljeni-gerber3': gerber({ ...data.LOM_GER3, title: 'Gerberjev nosilec z obremenjenim nošenim delom' }),
    'fs-statika-lomljeni-gerber4': gerber({ ...data.LOM_GER4, title: 'Gerberjev nosilec s točkovno silo' }),
  };
  const a = (q, fig) => ({ subj: 'fs-statika', q, fig, given: true });
  const attach = [
    a('Steber prometne table', 'fs-statika-lomljeni-tabla'),
    a('Stopniščna rama s spodnjim koncem', 'fs-statika-lomljeni-stopnice1'),
    a('Poševna rama dostopnega mostu', 'fs-statika-lomljeni-stopnice2'),
    a('Nosilna konstrukcija klančine', 'fs-statika-lomljeni-rampa'),
    a('Tričlenski okvir hale ima stebra', 'fs-statika-lomljeni-tri3'),
    a('V tričlenskem okviru hale (stebra', 'fs-statika-lomljeni-tri3'),
    a('Tričlenski okvir nadstreška', 'fs-statika-lomljeni-tri3f'),
    a('Tričlenski dvokapni okvir', 'fs-statika-lomljeni-dvokapni'),
    a('Ročica dvigala je poševna konzola', 'fs-statika-lomljeni-roka'),
    a('Tričlenski parabolični lok mostu', 'fs-statika-lomljeni-parabola'),
    a('Parabolični tričlenski lok razpetine', 'fs-statika-lomljeni-parabola'),
    a('Drog ulične svetilke je ukrivljen', 'fs-statika-lomljeni-svetilka'),
    a('Ukrivljen drog svetilke', 'fs-statika-lomljeni-svetilka'),
    a('Polkrožni tričlenski lok', 'fs-statika-lomljeni-lok3'),
    a('Gerberjev nosilec je na levem koncu', 'fs-statika-lomljeni-gerber1'),
    a('Gerberjev nosilec ima nepomično podporo $A$ pri $x = 0$, pomično $B$ pri $x = 4$ m in členek', 'fs-statika-lomljeni-gerber2'),
    a('Gerberjev nosilec sestavljata', 'fs-statika-lomljeni-gerber3'),
    a('Gerberjev nosilec z vpetjem', 'fs-statika-lomljeni-gerber4'),
  ];
  return { data, figs, attach };
})(CTX)]);

/* ═══════ nosilci.js ═══════ */
DELI.push(['nosilci.js', (({ gen, lib, helpers }) => {
  const { beam } = lib;
  const A0 = (x) => ({ name: 'A', x, type: 'pin' }), B0 = (x) => ({ name: 'B', x, type: 'roller' });
  const data = {
    NOS_BRV: { L: 5, supports: [A0(0), B0(5)], loads: [{ type: 'q', x0: 0, x1: 5, q: 3.2 }] },
    NOS_ZER: { L: 6, supports: [A0(0), B0(6)], loads: [{ type: 'F', x: 2, F: 18 }] },
    NOS_BALK: { L: 1.8, supports: [{ name: 'A', x: 0, type: 'fixed' }], loads: [{ type: 'q', x0: 0, x1: 1.8, q: 4.5 }, { type: 'F', x: 1.8, F: 2 }] },
    NOS_PREV: { L: 5.5, supports: [A0(0), B0(4)], loads: [{ type: 'q', x0: 0, x1: 4, q: 2 }, { type: 'F', x: 5.5, F: 6 }] },
    NOS_DEL: { L: 6, supports: [A0(0), B0(6)], loads: [{ type: 'q', x0: 0, x1: 3, q: 5 }] },
    NOS_TRI: { L: 3, supports: [A0(0), B0(3)], loads: [{ type: 'q', x0: 0, x1: 3, q0: 0, q1: 6 }] },
    NOS_TRI2: { L: 4.5, supports: [A0(0), B0(4.5)], loads: [{ type: 'q', x0: 0, x1: 4.5, q0: 0, q1: 8 }] },
    NOS_POS: { L: 4, supports: [A0(0), B0(4)], loads: [{ type: 'F', x: 1.5, F: 10, angle: 210 }] },
    NOS_DVE: { L: 5, supports: [A0(0), B0(5)], loads: [{ type: 'F', x: 1, F: 8 }, { type: 'F', x: 3.5, F: 12 }] },
    NOS_DVOJ: { L: 4, supports: [A0(0), B0(4)], loads: [{ type: 'M', x: 1, M: -12 }] },
    NOS_KONZD: { L: 2.4, supports: [{ name: 'A', x: 2.4, type: 'fixed' }], loads: [{ type: 'q', x0: 0, x1: 2.4, q: 2.25 }] },
    NOS_CEV: { L: 6, supports: [A0(1), B0(5)], loads: [{ type: 'q', x0: 0, x1: 6, q: 4 }] },
    NOS_NIC: { L: 5, supports: [A0(0), B0(4)], loads: [{ type: 'q', x0: 0, x1: 5, q: 2 }] },
    NOS_TRIK: { L: 2.4, supports: [{ name: 'A', x: 0, type: 'fixed' }], loads: [{ type: 'q', x0: 0, x1: 2.4, q0: 5, q1: 0 }] },
    NOS_DESNO: { L: 4, supports: [A0(0), B0(3)], loads: [{ type: 'F', x: 1.5, F: 8 }, { type: 'F', x: 4, F: 5 }] },
    NOS_SKOK: { L: 6, supports: [A0(0), B0(6)], loads: [{ type: 'q', x0: 0, x1: 6, q: 2 }, { type: 'F', x: 2, F: 10 }] },
  };
  const B = (k, title) => beam({ ...data[k], reactions: false, title });
  const figs = {
    'fs-statika-nosilci-brv': B('NOS_BRV', 'Prostoležeč nosilec z enakomerno obremenitvijo'),
    'fs-statika-nosilci-zerjav': B('NOS_ZER', 'Prostoležeč nosilec s točkovno silo'),
    'fs-statika-nosilci-balkon': B('NOS_BALK', 'Konzola z zvezno obremenitvijo in silo na koncu'),
    'fs-statika-nosilci-previs': B('NOS_PREV', 'Nosilec s previsom'),
    'fs-statika-nosilci-delna': B('NOS_DEL', 'Delno obremenjen prostoležeč nosilec'),
    'fs-statika-nosilci-trikotna': B('NOS_TRI', 'Trikotna obremenitev'),
    'fs-statika-nosilci-trikotna2': B('NOS_TRI2', 'Trikotna obremenitev'),
    'fs-statika-nosilci-posevna': B('NOS_POS', 'Poševna sila na prostoležečem nosilcu'),
    'fs-statika-nosilci-dve': B('NOS_DVE', 'Dve točkovni sili'),
    'fs-statika-nosilci-dvojica': B('NOS_DVOJ', 'Dvojica na prostoležečem nosilcu'),
    'fs-statika-nosilci-konzola-desno': B('NOS_KONZD', 'Konzola, vpeta na desnem koncu'),
    'fs-statika-nosilci-cev': B('NOS_CEV', 'Nosilec s previsoma na obeh straneh'),
    'fs-statika-nosilci-nicla': B('NOS_NIC', 'Nosilec s previsom in enakomerno obremenitvijo'),
    'fs-statika-nosilci-trikotna-konzola': B('NOS_TRIK', 'Konzola s trikotno obremenitvijo'),
    'fs-statika-nosilci-desno': B('NOS_DESNO', 'Nosilec s previsom in dvema silama'),
    'fs-statika-nosilci-skok': B('NOS_SKOK', 'Zvezna obremenitev in točkovna sila'),
  };
  const a = (q, fig) => ({ subj: 'fs-statika', q, fig, given: true });
  const attach = [
    a('Lesena brv za pešce', 'fs-statika-nosilci-brv'),
    a('Tekalna proga dvigala', 'fs-statika-nosilci-zerjav'),
    a('Nosilec balkona', 'fs-statika-nosilci-balkon'),
    a('Nosilec s previsom: nepomična podpora', 'fs-statika-nosilci-previs'),
    a('Prostoležeč nosilec razpetine 6 m je obremenjen samo na levi polovici', 'fs-statika-nosilci-delna'),
    a('Na prostoležeč nosilec dolžine 3 m je nasut', 'fs-statika-nosilci-trikotna'),
    a('Prostoležeč nosilec razpetine 4,5 m nosi trikotno', 'fs-statika-nosilci-trikotna2'),
    a('Prostoležeč nosilec razpetine 4 m (nepomična podpora $A$ levo', 'fs-statika-nosilci-posevna'),
    a('Na prostoležeč nosilec razpetine 5 m delujeta', 'fs-statika-nosilci-dve'),
    a('Na prostoležeč nosilec razpetine 4 m deluje', 'fs-statika-nosilci-dvojica'),
    a('Konzola dolžine 2,4 m je vpeta na desnem', 'fs-statika-nosilci-konzola-desno'),
    a('Cev dolžine 6 m', 'fs-statika-nosilci-cev'),
    a('Nosilec dolžine 5 m leži', 'fs-statika-nosilci-nicla'),
    a('Konzola dolžine 2,4 m je vpeta na levem', 'fs-statika-nosilci-trikotna-konzola'),
    a('Nosilec ima nepomično podporo $A$ na levem koncu', 'fs-statika-nosilci-desno'),
    a('Prostoležeč nosilec razpetine 6 m nosi enakomerno', 'fs-statika-nosilci-skok'),
  ];
  return { data, figs, attach };
})(CTX)]);

/* ═══════ palicja.js ═══════ */
DELI.push(['palicja.js', (({ gen, lib, helpers }) => {
  const { truss, num } = lib;
  const { bounds, txt, r1 } = helpers;

  /* kotirna črta z oznako ob črti; off > 0 v smeri normale (-dy, dx) na zaslonu */
  function mera(x0, y0, x1, y1, label, off, b) {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L, sg = off < 0 ? -1 : 1;
    const ax = x0 + nx * off, ay = y0 + ny * off, bx = x1 + nx * off, by = y1 + ny * off;
    const out = [`<line class="ax" x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}"/>`,
      `<line class="gd" x1="${r1(x0 + nx * sg * 6)}" y1="${r1(y0 + ny * sg * 6)}" x2="${r1(ax + nx * sg * 4)}" y2="${r1(ay + ny * sg * 4)}"/>`,
      `<line class="gd" x1="${r1(x1 + nx * sg * 6)}" y1="${r1(y1 + ny * sg * 6)}" x2="${r1(bx + nx * sg * 4)}" y2="${r1(by + ny * sg * 4)}"/>`,
      `<line class="ax" x1="${r1(ax - nx * 4)}" y1="${r1(ay - ny * 4)}" x2="${r1(ax + nx * 4)}" y2="${r1(ay + ny * 4)}"/>`,
      `<line class="ax" x1="${r1(bx - nx * 4)}" y1="${r1(by - ny * 4)}" x2="${r1(bx + nx * 4)}" y2="${r1(by + ny * 4)}"/>`];
    const mx = (ax + bx) / 2, my = (ay + by) / 2, sx = nx * sg, sy = ny * sg;
    let lx, ly, an;
    if (Math.abs(sx) > 0.7) { lx = mx + Math.sign(sx) * 5; ly = my + 4; an = sx > 0 ? 'start' : 'end'; }
    else { lx = mx; ly = my + (sy > 0 ? 14 : -5); an = 'middle'; }
    out.push(txt(lx, ly, label, 't', an)); b.text(lx, ly, label, an).add(ax, ay).add(bx, by);
    return out.join('');
  }
  /* paličje iz lib.truss + kotirne mere (ista preslikava kot lib.truss: s = (W - 90)/(maxX - minX), X = 45 + (x - minX) s, Y = (maxY - y) s) */
  function palicje(o) {
    const svg = truss({ memberNames: true, ...o });
    const W = o.w || 360, P = Object.values(o.nodes), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), maxY = Math.max(...ys), s = (W - 90) / (maxX - minX);
    const X = (x) => 45 + (x - minX) * s, Y = (y) => (maxY - y) * s;
    const b = bounds(), parts = (o.dims || []).map((d) => mera(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), num(Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1])) + ' m', d.off, b));
    if (!parts.length) return svg;
    const m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg), x = +m[1], y = +m[2], w = +m[3], h = +m[4];
    const x0 = Math.min(x, b.x0 - 8), y0 = Math.min(y, b.y0 - 8), x1 = Math.max(x + w, b.x1 + 8), y1 = Math.max(y + h, b.y1 + 8);
    return svg.replace(m[0], `viewBox="${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}"`).replace('</svg>', parts.join('') + '</svg>');
  }
  const L = (F, angle) => ({ F, ...(angle == null ? {} : { angle }), label: num(F) + ' kN' });

  const data = {
    /* nesimetrična trikotna streha nadstreška: veter in teža v slemenu */
    PAL_NADSTRESEK: { nodes: { A: [0, 0], B: [5, 0], C: [2, 1.5] }, members: [['A', 'B'], ['A', 'C'], ['B', 'C']], supports: { A: 'pin', B: 'roller' },
      loads: [{ node: 'C', ...L(10) }, { node: 'C', ...L(4, 0) }], dims: [{ a: [0, 0], b: [2, 0], off: 40 }, { a: [2, 0], b: [5, 0], off: 40 }, { a: [5, 0], b: [5, 1.5], off: 30 }] },
    /* Prattovo paličje, 4 polja po 2 m, višina 2 m, obremenitve v zgornjih vozliščih */
    PAL_PRATT: { nodes: { A: [0, 0], C: [2, 0], E: [4, 0], G: [6, 0], B: [8, 0], D: [2, 2], F: [4, 2], H: [6, 2] },
      members: [['A', 'C'], ['C', 'E'], ['E', 'G'], ['G', 'B'], ['D', 'F'], ['F', 'H'], ['A', 'D'], ['H', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H'], ['D', 'E'], ['H', 'E']],
      supports: { A: 'pin', B: 'roller' }, loads: [{ node: 'D', ...L(9) }, { node: 'F', ...L(6) }, { node: 'H', ...L(3) }],
      dims: [{ a: [0, 0], b: [2, 0], off: 40 }, { a: [2, 0], b: [4, 0], off: 40 }, { a: [4, 0], b: [6, 0], off: 40 }, { a: [6, 0], b: [8, 0], off: 40 }, { a: [8, 0], b: [8, 2], off: 30 }] },
    /* Warrenovo paličje brez vertikal */
    PAL_WARREN: { nodes: { A: [0, 0], C: [3, 0], E: [6, 0], B: [9, 0], D: [1.5, 2], F: [4.5, 2], H: [7.5, 2] },
      members: [['A', 'C'], ['C', 'E'], ['E', 'B'], ['D', 'F'], ['F', 'H'], ['A', 'D'], ['D', 'C'], ['C', 'F'], ['F', 'E'], ['E', 'H'], ['H', 'B']],
      supports: { A: 'pin', B: 'roller' }, loads: [{ node: 'D', ...L(12) }, { node: 'F', ...L(12) }, { node: 'H', ...L(12) }],
      dims: [{ a: [0, 0], b: [3, 0], off: 40 }, { a: [3, 0], b: [6, 0], off: 40 }, { a: [6, 0], b: [9, 0], off: 40 }, { a: [9, 0], b: [9, 2], off: 30 }] },
    /* isto Warrenovo paličje z enakimi silami F (dopustna sila) */
    PAL_WARREN_F: { dopustna: 60 },
    /* stojalo iz dveh palic z dvema nepomičnima podporama */
    PAL_KOZA: { nodes: { A: [0, 0], B: [3, 0], C: [1, 2.5] }, members: [['A', 'C'], ['B', 'C']], supports: { A: 'pin', B: 'pin' },
      loads: [{ node: 'C', ...L(15) }, { node: 'C', ...L(5, 0) }], dims: [{ a: [0, 0], b: [1, 0], off: 40 }, { a: [1, 0], b: [3, 0], off: 40 }, { a: [3, 0], b: [3, 2.5], off: 30 }] },
    /* strešno paličje s stebričkom in poševnima opornikoma */
    PAL_STREHA: { nodes: { A: [0, 0], C: [4, 0], B: [8, 0], E: [2, 1.5], D: [4, 3], G: [6, 1.5] },
      members: [['A', 'E'], ['E', 'D'], ['D', 'G'], ['G', 'B'], ['A', 'C'], ['C', 'B'], ['C', 'D'], ['C', 'E'], ['C', 'G']],
      supports: { A: 'pin', B: 'roller' }, loads: [{ node: 'E', ...L(4) }, { node: 'D', ...L(4) }, { node: 'G', ...L(4) }],
      dims: [{ a: [0, 0], b: [4, 0], off: 40 }, { a: [4, 0], b: [8, 0], off: 40 }, { a: [8, 0], b: [8, 3], off: 30 }] },
    /* ista streha z vetrom pravokotno na levo strešino v E (5 kN) in lastno težo v slemenu */
    PAL_STREHA_V: { veter: 5 },
    /* konzolno paličje s previsom: podpori v A in B, breme na koncu E */
    PAL_KONZOLA: { nodes: { A: [0, 0], B: [2, 0], C: [4, 0], E: [6, 0], D: [2, 1.5], G: [4, 1.5] },
      members: [['A', 'B'], ['B', 'C'], ['C', 'E'], ['D', 'G'], ['A', 'D'], ['B', 'D'], ['D', 'C'], ['C', 'G'], ['G', 'E']],
      supports: { A: 'pin', B: 'roller' }, loads: [{ node: 'E', ...L(5) }],
      dims: [{ a: [0, 0], b: [2, 0], off: 40 }, { a: [2, 0], b: [4, 0], off: 40 }, { a: [4, 0], b: [6, 0], off: 40 }, { a: [0, 1.5], b: [0, 0], off: 30 }] },
    /* štirikotnik brez diagonale (mehanizem) in z obema diagonalama (preveč palic) */
    PAL_MEH: { nodes: { A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2] }, members: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], supports: { A: 'pin', B: 'roller' } },
    PAL_DVE: { nodes: { A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], E: [6, 0], G: [6, 2] }, members: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['E', 'G'], ['G', 'C'], ['B', 'G']], supports: { A: 'pin', E: 'roller' } },
  };
  const W = data.PAL_WARREN;
  data.PAL_WARREN_F = { ...data.PAL_WARREN_F, nodes: W.nodes, members: W.members, supports: W.supports, dims: W.dims, loads: ['D', 'F', 'H'].map((n) => ({ node: n, F: 1, label: 'F' })) };
  const S = data.PAL_STREHA, sn = 1.5 / 2.5, cs = 2 / 2.5;   // enotska normala na levo strešino, navzdol-desno: (sin, -cos)
  data.PAL_STREHA_V = { ...data.PAL_STREHA_V, nodes: S.nodes, members: S.members, supports: S.supports, dims: S.dims,
    loads: [{ node: 'E', F: data.PAL_STREHA_V.veter, angle: -Math.atan2(cs, sn) * 180 / Math.PI, label: num(data.PAL_STREHA_V.veter) + ' kN' }, { node: 'D', ...L(6) }] };

  const figs = {
    'fs-statika-palicja-nadstresek': palicje({ ...data.PAL_NADSTRESEK, w: 300, title: 'Paličje nadstreška' }),
    'fs-statika-palicja-nadstresek-b': palicje({ ...data.PAL_NADSTRESEK, w: 300, title: 'Paličje nadstreška' }),
    'fs-statika-palicja-pratt': palicje({ ...data.PAL_PRATT, title: 'Prattovo paličje' }),
    'fs-statika-palicja-pratt-b': palicje({ ...data.PAL_PRATT, title: 'Prattovo paličje' }),
    'fs-statika-palicja-pratt-nic': palicje({ ...data.PAL_PRATT, title: 'Prattovo paličje' }),
    'fs-statika-palicja-warren': palicje({ ...data.PAL_WARREN, title: 'Warrenovo paličje' }),
    'fs-statika-palicja-warren-b': palicje({ ...data.PAL_WARREN, title: 'Warrenovo paličje' }),
    'fs-statika-palicja-warren-f': palicje({ ...data.PAL_WARREN_F, title: 'Warrenovo paličje z enakimi silami F' }),
    'fs-statika-palicja-koza': palicje({ ...data.PAL_KOZA, w: 260, title: 'Stojalo iz dveh palic' }),
    'fs-statika-palicja-koza-b': palicje({ ...data.PAL_KOZA, w: 260, title: 'Stojalo iz dveh palic' }),
    'fs-statika-palicja-streha': palicje({ ...data.PAL_STREHA, title: 'Strešno paličje' }),
    'fs-statika-palicja-streha-b': palicje({ ...data.PAL_STREHA, title: 'Strešno paličje' }),
    'fs-statika-palicja-streha-p': palicje({ ...data.PAL_STREHA, loads: S.loads.map((l) => ({ ...l, label: 'P' })), title: 'Strešno paličje z enakimi silami P' }),
    'fs-statika-palicja-streha-v': palicje({ ...data.PAL_STREHA_V, title: 'Strešno paličje z vetrom' }),
    'fs-statika-palicja-konzola': palicje({ ...data.PAL_KONZOLA, title: 'Konzolno paličje' }),
    'fs-statika-palicja-konzola-b': palicje({ ...data.PAL_KONZOLA, title: 'Konzolno paličje' }),
    'fs-statika-palicja-konzola-c': palicje({ ...data.PAL_KONZOLA, title: 'Konzolno paličje' }),
    'fs-statika-palicja-meh': truss({ ...data.PAL_MEH, memberNames: true, w: 240, title: 'Štirikotnik brez diagonale' }),
    'fs-statika-palicja-dve': truss({ ...data.PAL_DVE, memberNames: true, w: 320, title: 'Paličje z dvema diagonalama v levem polju' }),
  };

  const attach = [
    ['Nadstrešek nosi paličje iz treh palic', 'nadstresek'], ['Trikotno paličje nadstreška', 'nadstresek-b'],
    ['Prattovo paličje s štirimi polji', 'pratt'], ['V Prattovem paličju', 'pratt-b'], ['Koliko ničelnih palic ima Prattovo paličje', 'pratt-nic'],
    ['Warrenovo paličje brez vertikal', 'warren'], ['Spodnji pas Warrenovega paličja', 'warren-b'], ['Palice Warrenovega paličja', 'warren-f'],
    ['Stojalo sestavljata dve palici', 'koza'], ['Pri stojalu iz dveh palic', 'koza-b'],
    ['Strešno paličje razpona 8 m', 'streha'], ['Spodnji pas strešnega paličja', 'streha-b'], ['V vseh treh zgornjih vozliščih strešnega paličja', 'streha-p'], ['Na strešno paličje razpona 8 m piha veter', 'streha-v'],
    ['Konzolno paličje je podprto', 'konzola'], ['Pri konzolnem paličju', 'konzola-b'], ['Vertikala BD konzolnega paličja', 'konzola-c'],
    ['Štiri palice so povezane v pravokotnik', 'meh'], ['Paličje na sliki ima v levem polju', 'dve'],
  ].map(([q, f]) => ({ subj: 'fs-statika', q, fig: 'fs-statika-palicja-' + f, given: true }));

  return { data, figs, attach };
})(CTX)]);

/* ═══════ sile.js ═══════ */
/* Slike za temo sile (sile s skupnim prijemališčem). Podatki v data so tudi vir za chk v vsebina/deli/sile.js. */
DELI.push(['sile.js', (({ gen, lib, helpers }) => {
  const { fbd } = lib; const { obesa, klanec } = gen;
  const data = {
    // semafor na dveh žicah: kota od vodoravnice (levo, desno), masa v kg
    SILE_SEMAFOR: { a1: 15, a2: 50, m: 25 },
    // zaboj na gladkem klancu, vrv pod kotom glede na klanec
    SILE_KLANEC: { alpha: 30, beta: 20, m: 40 },
    // obroček s tremi silami: F1 navpično navzdol, F2 in F3 s koti od vodoravnice (desno, levo)
    SILE_OBROC: { F1: 600, a2: 20, a3: 45 },
    // vozel z bremenom, vrv čez škripec s protiutežjo in vodoravna vrv do stene
    SILE_PROTIUTEZ: { m: 30, a: 50 },
    // valj v žlebu z gladkima stenama (naklona sten od vodoravnice), masa v kg
    SILE_ZLEB: { m: 30, a1: 40, a2: 60 },
  };
  const S = data.SILE_SEMAFOR, K = data.SILE_KLANEC, O = data.SILE_OBROC, P = data.SILE_PROTIUTEZ, Z = data.SILE_ZLEB;
  // dotikališče na obodu valja (polmer 26 px), nasproti smeri normale; zaslonske koordinate (y navzdol)
  const zat = (a) => [-26 * Math.cos(a * Math.PI / 180), 26 * Math.sin(a * Math.PI / 180)];
  const figs = {
    'fs-statika-sile-semafor': obesa({ ropes: [{ angle: 180 - S.a1, len: 130, label: 'S_{1}' }, { angle: S.a2, len: 100, label: 'S_{2}' }], load: { label: S.m + ' kg' }, title: 'Semafor na dveh žicah' }),
    'fs-statika-sile-klanec': klanec({ angle: K.alpha, label: K.m + ' kg', force: { angle: K.beta, label: 'S' }, title: 'Zaboj na gladkem klancu, vrv pod kotom' }),
    'fs-statika-sile-obroc': fbd({ body: 'dot', forces: [{ angle: -90, label: O.F1 + ' N' }, { angle: O.a2, label: 'F_{2}' }, { angle: 180 - O.a3, label: 'F_{3}' }], title: 'Obroček s tremi silami' }),
    'fs-statika-sile-protiutez': obesa({ ropes: [{ angle: P.a, len: 110, label: 'k protiuteži' }, { angle: 180, len: 90, label: 'stena' }], load: { label: P.m + ' kg' }, title: 'Vozel z vrvjo k protiuteži' }),
    'fs-statika-sile-zleb': fbd({ body: 'circle', size: 52, angles: false, axes: false, forces: [{ angle: 90 - Z.a1, at: zat(90 - Z.a1), len: 50, label: 'N_{1}', kind: 'R', toward: true }, { angle: 90 + Z.a2, at: zat(90 + Z.a2), len: 50, label: 'N_{2}', kind: 'R', toward: true }, { angle: -90, len: 50, label: 'G' }], title: 'Valj v žlebu: diagram prostega telesa' }),
  };
  const attach = [
    { subj: 'fs-statika', q: 'Semafor z maso', fig: 'fs-statika-sile-semafor', given: true },
    { subj: 'fs-statika', q: 'Zaboj z maso 40 kg miruje na gladkem klancu', fig: 'fs-statika-sile-klanec', given: true },
    { subj: 'fs-statika', q: 'Na majhen obroček delujejo tri sile', fig: 'fs-statika-sile-obroc', given: true },
    { subj: 'fs-statika', q: 'Na vozlu visi breme z maso 30 kg', fig: 'fs-statika-sile-protiutez', given: true },
    { subj: 'fs-statika', q: 'Gladek valj z maso 30 kg leži v žlebu', fig: 'fs-statika-sile-zleb' },
  ];
  return { data, figs, attach };
})(CTX)]);

/* ═══════ tezisca.js ═══════ */
DELI.push(['tezisca.js', (({ gen, lib, helpers }) => {
  const { lik } = gen;
  const { beam, num } = lib;
  const { bounds, svgWrap, arrowPx, txt, supportPx, r1, D2R } = helpers;

  /* kotirna črta z oznako ob črti (pri navpičnih merah oznaka levo ali desno od črte, da je ne prečka); off > 0 v smeri normale (-dy, dx) */
  function mera(x0, y0, x1, y1, label, off, b) {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    const ax = x0 + nx * off, ay = y0 + ny * off, bx = x1 + nx * off, by = y1 + ny * off;
    const out = [`<line class="ax" x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}"/>`];
    if (Math.abs(off) > 2) out.push(`<line class="gd" x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(ax + nx * Math.sign(off) * 4)}" y2="${r1(ay + ny * Math.sign(off) * 4)}"/>`, `<line class="gd" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx + nx * Math.sign(off) * 4)}" y2="${r1(by + ny * Math.sign(off) * 4)}"/>`);
    out.push(`<line class="ax" x1="${r1(ax - nx * 4)}" y1="${r1(ay - ny * 4)}" x2="${r1(ax + nx * 4)}" y2="${r1(ay + ny * 4)}"/>`, `<line class="ax" x1="${r1(bx - nx * 4)}" y1="${r1(by - ny * 4)}" x2="${r1(bx + nx * 4)}" y2="${r1(by + ny * 4)}"/>`);
    const mx = (ax + bx) / 2, my = (ay + by) / 2, sd = off < 0 ? -1 : 1, sx = nx * sd, sy = ny * sd;
    let lx, ly, an;
    if (Math.abs(sx) > 0.7) { lx = mx + Math.sign(sx) * 5; ly = my + 4; an = sx > 0 ? 'start' : 'end'; }
    else { lx = mx; ly = my + (sy > 0 ? 14 : -5); an = 'middle'; }
    out.push(txt(lx, ly, label, 't', an)); b.text(lx, ly, label, an).add(ax, ay).add(bx, by);
    return out.join('');
  }
  /* doda dele v obstoječ SVG in razširi viewBox */
  function dodaj(svg, parts, b) {
    const m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg), x = +m[1], y = +m[2], w = +m[3], h = +m[4];
    const x0 = Math.min(x, b.x0 - 8), y0 = Math.min(y, b.y0 - 8), x1 = Math.max(x + w, b.x1 + 8), y1 = Math.max(y + h, b.y1 + 8);
    return svg.replace(m[0], `viewBox="${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}"`).replace('</svg>', parts.join('') + '</svg>');
  }
  /* lik z lastnimi merami (ista preslikava kot gen.lik) */
  function likM(o) {
    const all = [];
    o.parts.forEach((p) => { if (p.t === 'rect') all.push([p.x, p.y], [p.x + p.w, p.y + p.h]); else if (p.t === 'tri') p.pts.forEach((q) => all.push(q)); else all.push([p.x - p.r, p.y - p.r], [p.x + p.r, p.y + p.r]); });
    const xs = all.map((p) => p[0]).concat(0), ys = all.map((p) => p[1]).concat(0);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const s = (o.w || 300) / Math.max(maxX - minX, (maxY - minY) * 1.15), X = (x) => (x - minX) * s, Y = (y) => (maxY - y) * s;
    const b = bounds(), parts = (o.dims || []).map((d) => mera(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), num(Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1])) + ' ' + (o.unit || 'mm'), d.off == null ? 16 : d.off, b));
    return dodaj(lik({ ...o, dims: [] }), parts, b);
  }

  /* Žice, loki in plošče v enem liku (linijski elementi + ploskve): o = { plates: [{ pts }], lines: [[[x,y],[x,y]]], arcs: [{ c: [x,y], r, a0, a1 }] (stopinje, a0 < a1, v nasprotni smeri urinega),
     names: [{ at: [x,y], label }] (oznake delov, razred tv), dims: [{ a, b, label?, off? }], unit, w, axes, title }. Koordinate y gor. */
  function crte(o) {
    const P = [];
    (o.plates || []).forEach((p) => p.pts.forEach((q) => P.push(q)));
    (o.lines || []).forEach((l) => P.push(l[0], l[1]));
    (o.arcs || []).forEach((a) => { for (let k = 0; k <= 24; k++) { const t = (a.a0 + (a.a1 - a.a0) * k / 24) * D2R; P.push([a.c[0] + a.r * Math.cos(t), a.c[1] + a.r * Math.sin(t)]); } });
    P.push([0, 0]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const s = (o.w || 280) / Math.max(maxX - minX, (maxY - minY) * 1.1), X = (x) => (x - minX) * s, Y = (y) => (maxY - y) * s;
    const b = bounds(), parts = [];
    (o.plates || []).forEach((p) => {
      const pts = p.pts.map((q) => r1(X(q[0])) + ',' + r1(Y(q[1]))).join(' ');
      parts.push(`<polygon class="a1" points="${pts}"/><polygon class="pl" style="fill:none" points="${pts}"/>`);
    });
    (o.lines || []).forEach(([p, q]) => parts.push(`<line class="pl" style="stroke-width:3.2;stroke-linecap:round" x1="${r1(X(p[0]))}" y1="${r1(Y(p[1]))}" x2="${r1(X(q[0]))}" y2="${r1(Y(q[1]))}"/>`));
    (o.arcs || []).forEach((a) => {
      const S = [X(a.c[0] + a.r * Math.cos(a.a0 * D2R)), Y(a.c[1] + a.r * Math.sin(a.a0 * D2R))], E = [X(a.c[0] + a.r * Math.cos(a.a1 * D2R)), Y(a.c[1] + a.r * Math.sin(a.a1 * D2R))];
      parts.push(`<path class="pl" style="fill:none;stroke-width:3.2;stroke-linecap:round" d="M${r1(S[0])},${r1(S[1])} A${r1(a.r * s)} ${r1(a.r * s)} 0 ${a.a1 - a.a0 > 180 ? 1 : 0} 0 ${r1(E[0])},${r1(E[1])}"/>`);
    });
    b.add(X(minX), Y(maxY)).add(X(maxX), Y(minY));
    if (o.axes !== false) {
      const ox = X(0), oy = Y(0);
      parts.push(arrowPx(ox, oy, X(maxX) + 26, oy, 'G', 1.2), arrowPx(ox, oy, ox, Y(maxY) - 26, 'G', 1.2), txt(X(maxX) + 30, oy + 4, 'x', 't', 'start'), txt(ox - 6, Y(maxY) - 28, 'y', 't', 'end'), txt(ox - 6, oy + 14, 'O', 't', 'end'));
      b.add(ox - 16, oy + 16).add(X(maxX) + 40, Y(maxY) - 40);
    }
    (o.names || []).forEach((n) => { parts.push(txt(X(n.at[0]), Y(n.at[1]) + 4, n.label, 'tl')); b.text(X(n.at[0]), Y(n.at[1]) + 4, n.label); });
    (o.dims || []).forEach((d) => parts.push(mera(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), num(Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1])) + ' ' + (o.unit || 'm'), d.off == null ? 16 : d.off, b)));
    return svgWrap(parts, b, o.title || 'Linijska konstrukcija');
  }

  /* Nosilec s porazdeljeno obremenitvijo q(x) poljubne oblike: o = { L, q: (x) => vrednost, qmax, label, labelAt (x), supports: [{ name, x, type }], dims: [[x0, x1]], uL, w, title }. */
  function qkriv(o) {
    const W = o.w || 340, s = (W - 60) / o.L, X = (x) => 30 + x * s, th = 9, top = -th / 2 - 2, H = 46;
    const qH = (x) => H * o.q(x) / o.qmax, b = bounds(), parts = [];
    const n = 60, pts = [];
    for (let k = 0; k <= n; k++) { const x = o.L * k / n; pts.push([X(x), top - qH(x)]); }
    parts.push(`<polygon class="a2" points="${r1(X(0))},${r1(top)} ${pts.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')} ${r1(X(o.L))},${r1(top)}"/>`);
    const na = Math.max(4, Math.round(o.L * s / 22));
    for (let k = 0; k <= na; k++) { const x = o.L * k / na; if (qH(x) > 9) parts.push(arrowPx(X(x), top - qH(x), X(x), top, 'F', 1.3)); }
    parts.push(`<polyline class="cS" style="fill:none;stroke-width:1.5" points="${pts.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/>`);
    const lx = X(o.labelAt == null ? o.L / 2 : o.labelAt), ly = top - H - 10;
    parts.push(txt(lx, ly, o.label, 'tS')); b.text(lx, ly, o.label);
    parts.push(`<rect class="a0" x="${r1(X(0))}" y="${-th / 2}" width="${r1(o.L * s)}" height="${th}" rx="1.5"/><rect class="pl" style="fill:none" x="${r1(X(0))}" y="${-th / 2}" width="${r1(o.L * s)}" height="${th}" rx="1.5"/>`);
    b.add(X(0), top - H).add(X(o.L), th);
    (o.supports || []).forEach((sp) => {
      const side = sp.x <= 1e-9 ? -1 : 1;
      parts.push(supportPx(X(sp.x), sp.type === 'fixed' ? 0 : th / 2, sp.type, b, side));
      const nx = sp.type === 'fixed' ? X(sp.x) - side * 12 : X(sp.x) - 16, ny = sp.type === 'fixed' ? -34 : 30;
      parts.push(txt(nx, ny, sp.name, 'tl')); b.text(nx, ny, sp.name);
    });
    const dy = 50;
    (o.dims || []).forEach(([x0, x1]) => parts.push(mera(X(x0), dy, X(x1), dy, num(x1 - x0) + ' ' + (o.uL || 'm'), 0, b)));
    parts.push(arrowPx(X(0), dy + 26, X(0) + 40, dy + 26, 'G', 1.2), txt(X(0) + 44, dy + 30, 'x', 't', 'start'));
    b.add(X(0), dy + 30);
    return svgWrap(parts, b, o.title || 'Porazdeljena obremenitev');
  }

  const data = {
    /* L-profil iz dveh pravokotnikov (mm) */
    TEZ_L: { parts: [{ t: 'rect', x: 0, y: 0, w: 15, h: 100 }, { t: 'rect', x: 15, y: 0, w: 75, h: 15 }], unit: 'mm',
      dims: [{ a: [0, 0], b: [90, 0], off: 18 }, { a: [0, 100], b: [0, 0], off: 18 }, { a: [90, 0], b: [90, 15], off: 14 }] },
    /* pravokotna plošča s krožno luknjo (mm) */
    TEZ_LUKNJA: { parts: [{ t: 'rect', x: 0, y: 0, w: 240, h: 160 }, { t: 'circ', x: 170, y: 90, r: 40, hole: true }], unit: 'mm',
      dims: [{ a: [0, 0], b: [240, 0], off: 18 }, { a: [0, 160], b: [0, 0], off: 18 }, { a: [0, 90], b: [170, 90], off: 0 }, { a: [170, 90], b: [170, 0], off: 0 }] },
    /* iskanje lege luknje (mm); x luknje je rešitev naloge in ni kotiran */
    TEZ_ISKANJE: { R: { w: 200, h: 120 }, r: 30, xT: 92 },
    /* T-profil (mm) */
    TEZ_T: { parts: [{ t: 'rect', x: 0, y: 100, w: 120, h: 20 }, { t: 'rect', x: 50, y: 0, w: 20, h: 100 }], unit: 'mm',
      dims: [{ a: [120, 120], b: [0, 120], off: 12 }, { a: [120, 100], b: [120, 120], off: 14 }, { a: [50, 0], b: [70, 0], off: 16 }, { a: [50, 100], b: [50, 0], off: 14 }] },
    /* ploščica v obliki hiške: pravokotnik + enakokrak trikotnik (cm) */
    TEZ_HISA: { parts: [{ t: 'rect', x: 0, y: 0, w: 60, h: 40 }, { t: 'tri', pts: [[0, 40], [60, 40], [30, 70]] }], unit: 'cm',
      dims: [{ a: [0, 0], b: [60, 0], off: 18 }, { a: [0, 40], b: [0, 0], off: 18 }, { a: [60, 40], b: [60, 70], off: 24 }] },
    /* kvadrat z izrezano četrtino kroga v oglišču O (mm) */
    TEZ_CETRT: { parts: [{ t: 'rect', x: 0, y: 0, w: 100, h: 100 }, { t: 'quarter', x: 0, y: 0, r: 60, q: 1, hole: true }], unit: 'mm',
      dims: [{ a: [100, 100], b: [0, 100], off: 12 }, { a: [100, 0], b: [100, 100], off: 16 }, { a: [0, 0], b: [60, 0], off: 18 }] },
    /* pravokotnik s polkrogom na desnem koncu (mm) */
    TEZ_JEZIK: { parts: [{ t: 'rect', x: 0, y: 0, w: 120, h: 60 }, { t: 'semi', x: 120, y: 30, r: 30, dir: 'right' }], unit: 'mm',
      dims: [{ a: [0, 0], b: [120, 0], off: 18 }, { a: [0, 60], b: [0, 0], off: 18 }, { a: [120, 30], b: [150, 30], off: 0 }] },
    /* pravokotni trikotnik s krožno luknjo (mm) */
    TEZ_TRIKOTNIK: { parts: [{ t: 'tri', pts: [[0, 0], [150, 0], [0, 90]] }, { t: 'circ', x: 35, y: 25, r: 20, hole: true }], unit: 'mm',
      dims: [{ a: [0, 0], b: [150, 0], off: 18 }, { a: [0, 90], b: [0, 0], off: 18 }] },
    /* plošča z luknjo, obešena v levem zgornjem oglišču (mm) */
    TEZ_OBESEN: { parts: [{ t: 'rect', x: 0, y: 0, w: 400, h: 200 }, { t: 'circ', x: 300, y: 100, r: 60, hole: true }], unit: 'mm',
      dims: [{ a: [0, 0], b: [400, 0], off: 18 }, { a: [0, 200], b: [0, 0], off: 18 }, { a: [300, 100], b: [360, 100], off: 0 }] },
    /* polkrožni kolobar (mm) */
    TEZ_POLKOLOBAR: { parts: [{ t: 'semi', x: 0, y: 0, r: 80, dir: 'up' }, { t: 'semi', x: 0, y: 0, r: 50, dir: 'up', hole: true }], unit: 'mm',
      dims: [{ a: [0, 0], b: [80, 0], off: 18 }, { a: [-50, 0], b: [0, 0], off: 18 }] },
    /* kljuka iz žice: ravni del + polkrožni lok (mm) */
    TEZ_KLJUKA: { h: 250, r: 50 },
    /* okvir iz dveh materialov (m, kg/m) */
    TEZ_OKVIR: { a: 0.8, b: 0.6, mu1: 2.4, mu2: 1.5 },
    /* prometni znak: drog + ročica + tabla (m, kg/m, kg/m²) */
    TEZ_TABLA: { H: 2.4, La: 0.9, x1: 0.3, w: 0.5, h: 0.4, muL: 4.5, muA: 16 },
    /* konzola s trapezno obremenitvijo (kN, m) */
    TEZ_KONZOLA: { L: 5, q0: 2, q1: 6 },
    /* previsni nosilec s q(x) = q0 (x/L)^2 (kN/m, m) */
    TEZ_PREVIS: { L: 3, xB: 2, q0: 4 },
    /* parabolični lik pod y = h (x/b)^2 (mm) */
    TEZ_PARABOLA: { b: 120, h: 90 },
  };
  const I = data.TEZ_ISKANJE, xh = (I.R.w * I.R.h * I.R.w / 2 - I.xT * (I.R.w * I.R.h - Math.PI * I.r ** 2)) / (Math.PI * I.r ** 2);
  data.TEZ_ISKANJE.parts = [{ t: 'rect', x: 0, y: 0, w: I.R.w, h: I.R.h }, { t: 'circ', x: xh, y: I.R.h / 2, r: I.r, hole: true }];
  data.TEZ_ISKANJE.dims = [{ a: [0, 0], b: [I.R.w, 0], off: 18 }, { a: [0, I.R.h], b: [0, 0], off: 18 }, { a: [xh, I.R.h / 2], b: [xh + I.r, I.R.h / 2], off: 0 }];
  data.TEZ_ISKANJE.unit = 'mm';

  const K = data.TEZ_KLJUKA, O = data.TEZ_OKVIR, T = data.TEZ_TABLA, Pp = data.TEZ_PARABOLA;
  const parab = []; for (let k = 0; k <= 40; k++) { const x = Pp.b * k / 40; parab.push([x, Pp.h * (x / Pp.b) ** 2]); }
  parab.push([Pp.b, 0]);

  const figs = {
    'fs-statika-tezisca-l': likM({ ...data.TEZ_L, w: 220, title: 'L-profil' }),
    'fs-statika-tezisca-luknja': likM({ ...data.TEZ_LUKNJA, w: 280, title: 'Plošča s krožno luknjo' }),
    'fs-statika-tezisca-iskanje': likM({ ...data.TEZ_ISKANJE, w: 280, title: 'Plošča z luknjo na simetrali' }),
    'fs-statika-tezisca-t': likM({ ...data.TEZ_T, w: 230, title: 'T-profil' }),
    'fs-statika-tezisca-hisa': likM({ ...data.TEZ_HISA, w: 220, title: 'Ploščica v obliki hiške' }),
    'fs-statika-tezisca-cetrt': likM({ ...data.TEZ_CETRT, w: 230, title: 'Kvadrat z izrezano četrtino kroga' }),
    'fs-statika-tezisca-jezik': likM({ ...data.TEZ_JEZIK, w: 280, title: 'Pravokotnik s polkrogom' }),
    'fs-statika-tezisca-trikotnik': likM({ ...data.TEZ_TRIKOTNIK, w: 260, title: 'Trikotnik z luknjo' }),
    'fs-statika-tezisca-obesen': likM({ ...data.TEZ_OBESEN, w: 290, title: 'Obešena plošča z luknjo' }),
    'fs-statika-tezisca-polkolobar': likM({ ...data.TEZ_POLKOLOBAR, w: 260, title: 'Polkrožni kolobar' }),
    'fs-statika-tezisca-kljuka': crte({ lines: [[[0, 0], [0, K.h]]], arcs: [{ c: [K.r, K.h], r: K.r, a0: 0, a1: 180 }], unit: 'mm', w: 150,
      dims: [{ a: [0, K.h], b: [0, 0], off: 22 }, { a: [K.r, K.h], b: [2 * K.r, K.h], off: 0 }], title: 'Kljuka iz žice' }),
    'fs-statika-tezisca-okvir': crte({ lines: [[[0, 0], [O.a, 0]], [[0, 0], [0, O.b]], [[O.a, 0], [0, O.b]]], unit: 'm', w: 240,
      names: [{ at: [O.a / 2, 0.05], label: 'jeklo' }, { at: [0.1, O.b / 2 - 0.1], label: 'jeklo' }, { at: [O.a / 2 + 0.13, O.b / 2 + 0.06], label: 'aluminij' }],
      dims: [{ a: [0, 0], b: [O.a, 0], off: 20 }, { a: [0, O.b], b: [0, 0], off: 22 }], title: 'Trikotni okvir iz dveh materialov' }),
    'fs-statika-tezisca-tabla': crte({ lines: [[[0, 0], [0, T.H]], [[0, T.H], [T.La, T.H]]], plates: [{ pts: [[T.x1, T.H - T.h], [T.x1 + T.w, T.H - T.h], [T.x1 + T.w, T.H], [T.x1, T.H]] }],
      unit: 'm', w: 360, dims: [{ a: [0, T.H], b: [0, 0], off: 20 }, { a: [0, T.H], b: [T.La, T.H], off: -14 }, { a: [T.x1 + T.w, T.H], b: [T.x1 + T.w, T.H - T.h], off: -14 },
        { a: [0, T.H - T.h], b: [T.x1, T.H - T.h], off: 16 }, { a: [T.x1, T.H - T.h], b: [T.x1 + T.w, T.H - T.h], off: 16 }], title: 'Prometni znak' }),
    'fs-statika-tezisca-konzola': beam({ L: data.TEZ_KONZOLA.L, supports: [{ name: 'A', x: 0, type: 'fixed' }], loads: [{ type: 'q', x0: 0, x1: data.TEZ_KONZOLA.L, q0: data.TEZ_KONZOLA.q0, q1: data.TEZ_KONZOLA.q1, label: num(data.TEZ_KONZOLA.q0) + ' do ' + num(data.TEZ_KONZOLA.q1) + ' kN/m' }], title: 'Konzola s trapezno obremenitvijo' }),
    'fs-statika-tezisca-previs': qkriv({ L: data.TEZ_PREVIS.L, q: (x) => data.TEZ_PREVIS.q0 * (x / data.TEZ_PREVIS.L) ** 2, qmax: data.TEZ_PREVIS.q0, label: 'q_{0} = ' + num(data.TEZ_PREVIS.q0) + ' kN/m', labelAt: data.TEZ_PREVIS.L * 0.86,
      supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: data.TEZ_PREVIS.xB, type: 'roller' }], dims: [[0, data.TEZ_PREVIS.xB], [data.TEZ_PREVIS.xB, data.TEZ_PREVIS.L]], title: 'Nosilec s previsom in parabolično obremenitvijo' }),
    'fs-statika-tezisca-parabola': crte({ plates: [{ pts: parab }], unit: 'mm', w: 230, dims: [{ a: [0, 0], b: [Pp.b, 0], off: 18 }, { a: [Pp.b, 0], b: [Pp.b, Pp.h], off: 16 }], title: 'Lik pod parabolo' }),
  };

  const attach = [
    ['Ploščica ima obliko črke L', 'l'], ['Iz pravokotne jeklene plošče', 'luknja'], ['V pravokotno ploščo 200', 'iskanje'], ['Nosilec ima T-prerez', 't'],
    ['Ploščica v obliki hiške', 'hisa'], ['Iz kvadratne plošče s stranico 100 mm', 'cetrt'], ['Ploščica je sestavljena iz pravokotnika 120', 'jezik'],
    ['Iz pravokotnega trikotnika s katetama', 'trikotnik'], ['Pravokotno ploščo 400', 'obesen'], ['Polkrožni kolobar', 'polkolobar'],
    ['Kljuka za obešanje je upognjena', 'kljuka'], ['Trikotni okvir je zvarjen', 'okvir'], ['Prometni znak sestavljajo', 'tabla'],
    ['Konzola dolžine 5 m', 'konzola'], ['Nosilec dolžine 3 m', 'previs'], ['Ploščica ima obliko lika pod parabolo', 'parabola'],
  ].map(([q, f]) => ({ subj: 'fs-statika', q, fig: 'fs-statika-tezisca-' + f, given: f !== 'iskanje' }));
  /* »iskanje«: slika je v merilu in luknjo nariše na rešitvi, zato je le v razlagi (given: false). */

  return { data, figs, attach };
})(CTX)]);

/* ═══════ togo.js ═══════ */
/* Slike za temo togo (ravnotežje togega telesa). Podatki v data so tudi vir za chk v vsebina/deli/togo.js (kN, m). */
DELI.push(['togo.js', (({ gen, lib, helpers }) => {
  const { beam } = lib; const { okvir } = gen;
  const data = {
    // prostoležeč nosilec: sila 8 kN pri 2 m, enakomerna 3 kN/m od 3 m do 6 m
    TOGO_NOS: { L: 6, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 6, type: 'roller' }], loads: [{ type: 'F', x: 2, F: 8 }, { type: 'q', x0: 3, x1: 6, q: 3 }] },
    // konzola, vpeta levo: enakomerna 2 kN/m na prvih 2 m, sila 3 kN na prostem koncu (2,5 m)
    TOGO_KONZ: { L: 2.5, supports: [{ name: 'A', x: 0, type: 'fixed' }], loads: [{ type: 'q', x0: 0, x1: 2, q: 2 }, { type: 'F', x: 2.5, F: 3 }] },
    // nosilec s previsom: A pri 0, B pri 4, konec pri 5,5; sili 2 kN pri 1,5 m in 6 kN na koncu
    TOGO_PREVIS: { L: 5.5, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 4, type: 'roller' }], loads: [{ type: 'F', x: 1.5, F: 2 }, { type: 'F', x: 5.5, F: 6 }] },
    // trikotna obremenitev od 5 kN/m pri A do 0 pri 3 m, nosilec 5 m
    TOGO_TRIK: { L: 5, supports: [{ name: 'A', x: 0, type: 'pin' }, { name: 'B', x: 5, type: 'roller' }], loads: [{ type: 'q', x0: 0, x1: 3, q0: 5, q1: 0 }] },
    // stenska konzola: vodoravna ročica A-D-B, poševna opora C-D, breme v B (m, kN)
    TOGO_KONZOLA: { nodes: { A: [0, 0], D: [0.6, 0], B: [0.8, 0], C: [0, -0.6] }, F: 1.2 },
    // tričlenski okvir: A in B členkasti podpori, C vmesni členek, sila 12 kN na sredini kraka AC
    TOGO_OKVIR: { nodes: { A: [0, 0], C: [2, 3], B: [5, 0] }, F: 12 },
  };
  const KZ = data.TOGO_KONZOLA, OK = data.TOGO_OKVIR;
  // navpična kota (px): črta pri x od y0 do y1, oznaka ob strani (stran 1 desno, -1 levo); okvir ima kotiranje samo z oznako na črti
  const vdim = (x, y0, y1, label, side) => `<line class="ax" x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/><line class="ax" x1="${x - 4}" y1="${y0}" x2="${x + 4}" y2="${y0}"/><line class="ax" x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}"/>` + helpers.txt(x + side * 5, (y0 + y1) / 2 + 4, label, 't', side > 0 ? 'start' : 'end');
  const figs = {
    'fs-statika-togo-nosilec': beam({ ...data.TOGO_NOS, title: 'Prostoležeč nosilec s silo in enakomerno obremenitvijo' }),
    'fs-statika-togo-konzola-q': beam({ ...data.TOGO_KONZ, title: 'Konzola z enakomerno obremenitvijo in silo' }),
    'fs-statika-togo-previs': beam({ ...data.TOGO_PREVIS, title: 'Nosilec s previsom' }),
    'fs-statika-togo-trikotna': beam({ ...data.TOGO_TRIK, title: 'Nosilec s trikotno obremenitvijo' }),
    'fs-statika-togo-stenska': okvir({ nodes: KZ.nodes, members: [['A', 'D'], ['D', 'B'], ['C', 'D']], supports: { A: 'pin', C: 'pin' }, hinges: ['D'],
      loads: [{ node: 'B', F: KZ.F, angle: -90, label: '1,2 kN' }],
      dims: [{ a: [0, 0], b: [0.6, 0], label: '0,6 m', off: 24 }, { a: [0.6, 0], b: [0.8, 0], label: '0,2 m', off: 24 }], w: 220, title: 'Stenska konzola s poševno oporo' }).replace('</svg>', vdim(-14, 0, 165, '0,6 m', 1) + '</svg>'),
    'fs-statika-togo-okvir': okvir({ nodes: OK.nodes, members: [['A', 'C'], ['C', 'B']], supports: { A: 'pin', B: 'pin' }, hinges: ['C'],
      loads: [{ at: [1, 1.5], F: OK.F, angle: -90, label: '12 kN' }],
      dims: [{ a: [0, 0], b: [2, 0], label: '2 m', off: 26 }, { a: [2, 0], b: [5, 0], label: '3 m', off: 26 }], w: 240, title: 'Tričlenski okvir' }).replace('</svg>', vdim(96, 0, 144, '3 m', 1) + '</svg>'),
  };
  const attach = [
    { subj: 'fs-statika', q: 'Prostoležeči jekleni nosilec dolžine 6 m', fig: 'fs-statika-togo-nosilec', given: true },
    { subj: 'fs-statika', q: 'Jeklena konzola dolžine 2,5 m', fig: 'fs-statika-togo-konzola-q', given: true },
    { subj: 'fs-statika', q: 'Na nosilcu s previsom', fig: 'fs-statika-togo-previs', given: true },
    { subj: 'fs-statika', q: 'Lesen nosilec dolžine 5 m', fig: 'fs-statika-togo-trikotna', given: true },
    { subj: 'fs-statika', q: 'Stenska konzola je sestavljena', fig: 'fs-statika-togo-stenska', given: true },
    { subj: 'fs-statika', q: 'Tričlenski okvir sestavljata', fig: 'fs-statika-togo-okvir', given: true },
  ];
  return { data, figs, attach };
})(CTX)]);

/* ═══════ trenje.js ═══════ */
DELI.push(['trenje.js', (({ gen, lib, helpers }) => {
  const { klanec } = gen;
  const { num } = lib;
  const { bounds, svgWrap, arrowPx, txt, momentPx, supportPx, dimPx, arcPx, r1, D2R } = helpers;

  /* vrv čez nepremičen drog: levo visi breme, desno vrv zapušča drog pod kotom kot pod vodoravnico (vleče P) */
  function drogVrv(o) {
    const b = bounds(), parts = [], R = 34;
    parts.push(`<circle class="a0" cx="0" cy="0" r="${R}"/><circle class="pl" style="fill:none" cx="0" cy="0" r="${R}"/><circle class="dt" cx="0" cy="0" r="2.4"/>`);
    const f1 = (90 - o.kot) * D2R, f2 = Math.PI;
    const P = (f) => [R * Math.cos(f), -R * Math.sin(f)];
    const [ax, ay] = P(f1), [bx, by] = P(f2);
    parts.push(`<path class="pl" style="fill:none;stroke-width:2" d="M${r1(ax)},${r1(ay)} A${R} ${R} 0 0 0 ${r1(bx)},${r1(by)}"/>`);
    // levo: breme
    parts.push(`<line class="pl" style="stroke-width:2" x1="${r1(bx)}" y1="${r1(by)}" x2="${r1(bx)}" y2="90"/>`);
    parts.push(`<rect class="a1" x="${r1(bx - 17)}" y="90" width="34" height="26" rx="2"/><rect class="pl" style="fill:none" x="${r1(bx - 17)}" y="90" width="34" height="26" rx="2"/>`);
    parts.push(txt(bx, 108, o.label || 'm', 'tl'));
    b.add(bx - 20, 90).add(bx + 20, 118);
    // desno: vrv pod kotom navzdol, na koncu sila P
    const dx = Math.cos(o.kot * D2R), dy = Math.sin(o.kot * D2R), L = 100;
    const ex = ax + dx * L, ey = ay + dy * L;
    parts.push(`<line class="pl" style="stroke-width:2" x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(ex)}" y2="${r1(ey)}"/>`);
    parts.push(arrowPx(ex, ey, ex + dx * 46, ey + dy * 46, 'F'));
    parts.push(txt(ex + dx * 52 + 4, ey + dy * 52 + 4, o.sila || 'P', 'tS', 'start'));
    b.text(ex + dx * 52 + 4, ey + dy * 52 + 4, o.sila || 'P', 'start').add(ex + dx * 46, ey + dy * 46);
    // kot pod vodoravnico ob koncu vrvi
    const kx = ax + dx * 55, ky = ay + dy * 55;
    parts.push(`<line class="gd" style="stroke-dasharray:4 3" x1="${r1(kx)}" y1="${r1(ky)}" x2="${r1(kx + 60)}" y2="${r1(ky)}"/>`);
    parts.push(arcPx(kx, ky, -o.kot, 0, 40, num(o.kot) + '°', b));
    b.add(-R, -R).add(R, R).add(kx + 60, ky);
    return svgWrap(parts, b, o.title || 'Vrv čez drog');
  }

  /* pasovna zavora: trak objema zgornjo polovico bobna, oba konca navpično navzdol na vzvod; vrtišče vzvoda pod levim koncem */
  function pasZavora(o) {
    const b = bounds(), parts = [], R = 45, s = R / o.r, yL = R + 62, xP = -R + o.l * s;
    parts.push(`<circle class="a0" cx="0" cy="0" r="${R}"/><circle class="pl" style="fill:none" cx="0" cy="0" r="${R}"/><circle class="dt" cx="0" cy="0" r="2.4"/>`);
    parts.push(`<path class="pl" style="fill:none;stroke-width:3" d="M${R + 1.5},0 A${R + 1.5} ${R + 1.5} 0 0 0 ${-R - 1.5},0"/>`);
    parts.push(`<line class="pl" style="stroke-width:2" x1="${-R - 1.5}" y1="0" x2="${-R}" y2="${yL}"/><line class="pl" style="stroke-width:2" x1="${R + 1.5}" y1="0" x2="${R}" y2="${yL}"/>`);
    parts.push(`<line class="pl" style="stroke-width:5;stroke-linecap:round;opacity:.55" x1="${-R}" y1="${yL}" x2="${r1(xP)}" y2="${yL}"/><line class="pl" style="stroke-width:1.4" x1="${-R}" y1="${yL}" x2="${r1(xP)}" y2="${yL}"/>`);
    parts.push(supportPx(-R, yL + 3, 'pin', b));
    parts.push(txt(-R - 10, yL - 6, 'O', 'tl', 'end')); b.text(-R - 10, yL - 6, 'O', 'end');
    parts.push(arrowPx(xP, yL - 52, xP, yL - 4, 'F'));
    parts.push(txt(xP + 8, yL - 36, 'P', 'tS', 'start')); b.text(xP + 8, yL - 36, 'P', 'start').add(xP, yL - 52);
    parts.push(momentPx(0, 0, 22, false, 'F').replace('<path class="cS"', '<path class="cS" style="fill:none"'));
    parts.push(txt(0, -28, 'M', 'tS'));
    const rx = R * Math.cos(-50 * D2R), ry = -R * Math.sin(-50 * D2R);
    parts.push(`<line class="gd" x1="0" y1="0" x2="${r1(rx)}" y2="${r1(ry)}"/>`, txt(rx * 0.55 + 8, ry * 0.55, 'r', 't', 'start'));
    parts.push(dimPx(-R, yL, R, yL, num(2 * o.r) + ' m', 34, b));
    parts.push(dimPx(-R, yL, xP, yL, num(o.l) + ' m', 58, b));
    b.add(-R - 4, -R - 4).add(xP + 6, yL);
    return svgWrap(parts, b, o.title || 'Pasovna zavora');
  }

  const data = {
    TRE_KLANEC: { m: 60, alpha: 25, beta: 20, mu: 0.3 },
    TRE_DROG: { m: 30, mu: 0.2, kot: 30 },
    TRE_PAS: { r: 0.15, mu: 0.25, l: 0.9, P: 200 },
  };
  const figs = {
    'fs-statika-trenje-klanec': klanec({ angle: data.TRE_KLANEC.alpha, label: 'm', force: { angle: data.TRE_KLANEC.beta, label: 'F' }, title: 'Zaboj na klancu, vlečen z vrvjo pod kotom' }),
    'fs-statika-trenje-drog': drogVrv({ kot: data.TRE_DROG.kot, title: 'Vrv čez nepremičen drog' }),
    'fs-statika-trenje-pas': pasZavora({ ...data.TRE_PAS, title: 'Pasovna zavora z vzvodom' }),
  };
  const attach = [
    { subj: 'fs-statika', q: 'Zaboj z maso 60 kg leži na klancu', fig: 'fs-statika-trenje-klanec', given: true },
    { subj: 'fs-statika', q: 'Vedro z maso 30 kg dvigujemo z vrvjo', fig: 'fs-statika-trenje-drog', given: true },
    { subj: 'fs-statika', q: 'Pasovna zavora: trak objema zgornjo polovico bobna', fig: 'fs-statika-trenje-pas', given: true },
  ];
  return { data, figs, attach };
})(CTX)]);

/* ═══════ vrvi.js ═══════ */
DELI.push(['vrvi.js', (({ gen, lib, helpers }) => {
  const { num } = lib;
  const { bounds, svgWrap, arrowPx, txt, supportPx, dimPx, r1 } = helpers;

  /* breztežna vrv s točkovnimi bremeni: o = { pts: [[x,y] v m, y gor; prva točka A, zadnja B], loads: [{ i (indeks točke), label }],
     dims: [{ a: [x,y], b: [x,y], label, off }], ref: y (črtkana vodoravnica na tej višini), w } */
  function vrvTocke(o) {
    const xs = o.pts.map((p) => p[0]), ys = o.pts.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), maxY = Math.max(...ys);
    const s = (o.w || 300) / (maxX - minX), X = (x) => (x - minX) * s, Y = (y) => (maxY - y) * s * (o.sy || 1);
    const b = bounds(), parts = [];
    if (o.ref != null) parts.push(`<line class="gd" style="stroke-dasharray:4 3" x1="${r1(X(minX))}" y1="${r1(Y(o.ref))}" x2="${r1(X(maxX))}" y2="${r1(Y(o.ref))}"/>`);
    parts.push(`<polyline class="pl" style="fill:none;stroke-width:1.8" points="${o.pts.map((p) => r1(X(p[0])) + ',' + r1(Y(p[1]))).join(' ')}"/>`);
    const A = o.pts[0], B = o.pts[o.pts.length - 1];
    parts.push(supportPx(X(A[0]), Y(A[1]), 'fixed', b, -1), supportPx(X(B[0]), Y(B[1]), 'fixed', b, 1));
    parts.push(txt(X(A[0]) - 12, Y(A[1]) - 30, 'A', 'tl', 'end'), txt(X(B[0]) + 12, Y(B[1]) - 30, 'B', 'tl', 'start'));
    b.text(X(A[0]) - 12, Y(A[1]) - 30, 'A', 'end').text(X(B[0]) + 12, Y(B[1]) - 30, 'B', 'start');
    (o.loads || []).forEach((l) => {
      const [x, y] = o.pts[l.i], px = X(x), py = Y(y);
      parts.push(`<circle class="dt" cx="${r1(px)}" cy="${r1(py)}" r="2.6"/>`, arrowPx(px, py + 3, px, py + 40, 'F'));
      parts.push(txt(px, py + 54, l.label, 'tS')); b.text(px, py + 54, l.label).add(px, py + 40);
    });
    (o.dims || []).forEach((d) => {
      if (!d.v) { parts.push(dimPx(X(d.a[0]), Y(d.a[1]), X(d.b[0]), Y(d.b[1]), d.label, d.off == null ? 20 : d.off, b)); return; }
      // navpična kota z oznako ob strani (d.v = 'l' ali 'r')
      const x = X(d.a[0]), y0 = Y(d.a[1]), y1 = Y(d.b[1]), an = d.v === 'l' ? 'end' : 'start', lx = x + (d.v === 'l' ? -6 : 6), ly = (y0 + y1) / 2 + 4;
      parts.push(`<line class="ax" x1="${r1(x)}" y1="${r1(y0)}" x2="${r1(x)}" y2="${r1(y1)}"/><line class="ax" x1="${r1(x - 4)}" y1="${r1(y0)}" x2="${r1(x + 4)}" y2="${r1(y0)}"/><line class="ax" x1="${r1(x - 4)}" y1="${r1(y1)}" x2="${r1(x + 4)}" y2="${r1(y1)}"/>`);
      parts.push(txt(lx, ly, d.label, 't', an)); b.text(lx, ly, d.label, an).add(x, y0).add(x, y1);
    });
    o.pts.forEach((p) => b.add(X(p[0]), Y(p[1])));
    return svgWrap(parts, b, o.title || 'Vrv s točkovnimi bremeni');
  }

  /* VRV_TRI: podpori na isti višini, tri bremena; H iz povesa pod referenčnim bremenom (analogija z nosilcem) */
  const TRI = { l: 9, loads: [[2, 400], [5, 600], [7, 300]], xRef: 5, fRef: 0.8 };
  const Mn = (o, x) => { const Ay = o.loads.reduce((a, [xi, F]) => a + F * (o.l - xi) / o.l, 0); return Ay * x - o.loads.reduce((a, [xi, F]) => a + (xi < x ? F * (x - xi) : 0), 0); };
  TRI.H = Mn(TRI, TRI.xRef) / TRI.fRef;
  const NAGIB = { pts: [[0, 0], [2, -0.6], [6, 1.2]], F: 900 };
  const data = { VRV_TRI: TRI, VRV_NAGIB: NAGIB };

  const triPts = [[0, 0], ...TRI.loads.map(([x]) => [x, -Mn(TRI, x) / TRI.H]), [TRI.l, 0]];
  const figs = {
    'fs-statika-vrvi-tri': vrvTocke({ pts: triPts, sy: 2.2, ref: 0, loads: TRI.loads.map(([, F], k) => ({ i: k + 1, label: num(F) + ' N' })),
      dims: [{ a: [0, 0], b: [2, 0], label: '2 m', off: -26 }, { a: [2, 0], b: [5, 0], label: '3 m', off: -26 }, { a: [5, 0], b: [7, 0], label: '2 m', off: -26 }, { a: [7, 0], b: [9, 0], label: '2 m', off: -26 },
        { a: [5, 0], b: [5, -TRI.fRef], label: '0,8 m', v: 'r' }], title: 'Vrv s tremi bremeni' }),
    'fs-statika-vrvi-nagib': vrvTocke({ pts: NAGIB.pts, sy: 1.5, ref: 0, w: 280, loads: [{ i: 1, label: num(NAGIB.F) + ' N' }],
      dims: [{ a: [0, 1.2], b: [2, 1.2], label: '2 m', off: -14 }, { a: [2, 1.2], b: [6, 1.2], label: '4 m', off: -14 }, { a: [2, 0], b: [2, -0.6], label: '0,6 m', v: 'l' }, { a: [6.5, 0], b: [6.5, 1.2], label: '1,2 m', v: 'r' }],
      title: 'Vrv med podporama na različnih višinah' }),
  };
  const attach = [
    { subj: 'fs-statika', q: 'Vrv med stebroma na isti višini z razpetino 9 m', fig: 'fs-statika-vrvi-tri', given: true },
    { subj: 'fs-statika', q: 'Vrv je pripeta v dveh točkah na različnih višinah', fig: 'fs-statika-vrvi-nagib', given: true },
  ];
  return { data, figs, attach };
})(CTX)]);

const data = {}, figs = {}, attach = [], preveri = {};
for (const [f, p] of DELI) {
  for (const [k, v] of Object.entries(p.data || {})) { if (k in data) throw new Error('fs-statika: podvojen ključ data ' + k + ' (' + f + ')'); data[k] = v; }
  for (const [k, v] of Object.entries(p.figs || {})) { if (k in figs) throw new Error('fs-statika: podvojena slika ' + k + ' (' + f + ')'); figs[k] = v; }
  attach.push(...(p.attach || []));
  for (const [k, v] of Object.entries(p.preveri || {})) preveri[f + ':' + k] = v;
}
module.exports = { data, figs, attach, preveri };

