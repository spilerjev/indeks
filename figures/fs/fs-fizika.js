/* Fizika (fs-fizika) - slike k nalogam. Za integracijo: skopiraj v indeks-fs-objava/figures/fs/fs-fizika.js
   (tam velja require('../lib')). Številke na slikah so iz istih podatkov (DATA) kot naloge; preveri() jih izračuna znova.
   Nove risarske pomožne funkcije (klanec, vezje, leča/zrcalo) so v tem modulu, ker lib.js svojih zaslonskih pomočnikov
   (bounds, svgWrap, arrowPx, txt) ne izvaža. Grafi v koordinatnem sistemu (v-t, p-V, x-t) uporabljajo razred Fig iz lib.js. */
const path = require('path');
const lib = (() => { try { return require('../lib'); } catch (e) { return require(path.resolve(__dirname, '../../../indeks-fs-objava/figures/lib')); } })();
const { Fig, num, rich } = lib;

/* ---------- zaslonski pomočniki (enako kot v lib.js, ki jih ne izvaža) ---------- */
const r1 = (x) => Math.round(x * 10) / 10;
const D2R = Math.PI / 180;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
const ARW = { F: ['cS', 'tS'], R: ['cD', 'tD'], G: ['c3', 'dt'], B: ['c4', 'dt'] };
function arrowPx(x0, y0, x1, y1, kind = 'F', sw) {
  const [lc, hc] = ARW[kind] || ARW.F, a = Math.atan2(y1 - y0, x1 - x0), hs = 8;
  const ex = x1 - (hs - 1) * Math.cos(a), ey = y1 - (hs - 1) * Math.sin(a);
  const h1 = a + Math.PI - 0.4, h2 = a + Math.PI + 0.4;
  return `<line class="${lc}"${sw ? ` style="stroke-width:${sw}"` : ''} x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(ex)}" y2="${r1(ey)}"/>` +
    `<polygon class="${hc}" points="${r1(x1)},${r1(y1)} ${r1(x1 + hs * Math.cos(h1))},${r1(y1 + hs * Math.sin(h1))} ${r1(x1 + hs * Math.cos(h2))},${r1(y1 + hs * Math.sin(h2))}"/>`;
}
const txt = (x, y, label, cls = 't', anchor = 'middle') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${rich(label)}</text>`;
const line = (x0, y0, x1, y1, cls = 'pl', extra = '') => `<line class="${cls}"${extra} x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(x1)}" y2="${r1(y1)}"/>`;

/* ---------- KLANEC: o = { alpha (°), L (px, dolžina klanca), block: true, forces: [{ name, dir: 'down'|'normal'|'up-slope'|'down-slope'|'angle', deg?, len?, kind? }],
   label (oznaka kota), pulley: true (škripec na vrhu, vrv do visečega telesa), hang: 'm_{2}' (oznaka visečega telesa), title } ---------- */
function klanec(o) {
  const b = bounds(), parts = [], a = o.alpha * D2R, L = o.L || 230;
  const A = [0, 0], B = [L * Math.cos(a), 0], C = [L * Math.cos(a), -L * Math.sin(a)];   // zaslon: y navzdol
  parts.push(`<polygon class="a0" points="${A.join(',')} ${r1(B[0])},${r1(B[1])} ${r1(C[0])},${r1(C[1])}"/>`);
  parts.push(line(A[0], A[1], C[0], C[1]), line(A[0], A[1], B[0] + 10, B[1]), line(B[0], B[1], C[0], C[1]));
  b.add(...A).add(...B).add(...C);
  // kot ob vznožju
  const R = 34;
  parts.push(`<path class="gd" style="fill:none;opacity:1" d="M${R},0 A${R} ${R} 0 0 0 ${r1(R * Math.cos(a))},${r1(-R * Math.sin(a))}"/>`);
  parts.push(txt(R + 14 * Math.cos(a / 2) + 4, -8 * Math.sin(a / 2) - 2, o.label || num(o.alpha) + '°', 't', 'start'));
  // klada na sredini klanca
  const u = [Math.cos(a), -Math.sin(a)], nrm = [-Math.sin(a), -Math.cos(a)], s = 26;   // u: navzgor po klancu, nrm: pravokotno stran od ploskve
  const t = o.at != null ? o.at : 0.55, P = [L * t * u[0], L * t * u[1]];
  const corner = (du, dn) => [P[0] + du * u[0] + dn * nrm[0], P[1] + du * u[1] + dn * nrm[1]];
  const k = [corner(-s / 2, 0), corner(s / 2, 0), corner(s / 2, s), corner(-s / 2, s)];
  parts.push(`<polygon class="a4" points="${k.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/>`);
  parts.push(`<polygon class="pl" points="${k.map((p) => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/>`);
  if (o.mass) { const c = corner(0, s / 2); parts.push(txt(c[0], c[1] + 4, o.mass, 'tv')); }
  const M = corner(0, s / 2);
  if (o.pulley) {
    /* škripec tako, da je vrvica res vzporedna s klancem: tangenta na vrhu škripca je od ploskve klanca oddaljena s/2, enako kot prijemališče na kladi */
    const pr = 8, pc = [C[0] + 16 * u[0] + (s / 2 - pr) * nrm[0], C[1] + 16 * u[1] + (s / 2 - pr) * nrm[1]];
    parts.push(`<circle class="a0" cx="${r1(pc[0])}" cy="${r1(pc[1])}" r="${pr}"/><circle class="pl" style="fill:none" cx="${r1(pc[0])}" cy="${r1(pc[1])}" r="${pr}"/>`);
    const rope0 = corner(s / 2, s / 2), tan = [pc[0] + pr * nrm[0], pc[1] + pr * nrm[1]];
    parts.push(line(rope0[0], rope0[1], tan[0], tan[1], 'pl'));
    const hx = pc[0] + pr, hy = pc[1] + 60;
    parts.push(line(hx, pc[1], hx, hy, 'pl'));
    parts.push(`<rect class="a4" x="${r1(hx - 11)}" y="${r1(hy)}" width="22" height="22"/><rect class="pl" x="${r1(hx - 11)}" y="${r1(hy)}" width="22" height="22"/>`);
    if (o.hang) parts.push(txt(hx, hy + 15, o.hang, 'tv'));
    b.add(pc[0] + pr + 14, pc[1] - pr).add(hx + 12, hy + 24);
  }
  if (o.mass2) { /* ni v uporabi */ }
  for (const f of o.forces || []) {
    let d;
    if (f.dir === 'down') d = [0, 1]; else if (f.dir === 'normal') d = nrm; else if (f.dir === 'up-slope') d = u; else if (f.dir === 'down-slope') d = [-u[0], -u[1]];
    else { const g = f.deg * D2R; d = [Math.cos(g), -Math.sin(g)]; }
    const len = f.len || 52, x1 = M[0] + d[0] * len, y1 = M[1] + d[1] * len;
    parts.push(arrowPx(M[0], M[1], x1, y1, f.kind || 'F'));
    const an = d[0] > 0.35 ? 'start' : d[0] < -0.35 ? 'end' : 'middle';
    const lx = x1 + d[0] * 6, ly = y1 + d[1] * 6 + (d[1] > 0.35 ? 10 : d[1] < -0.35 ? -2 : 4);
    parts.push(txt(lx, ly, f.name, f.kind === 'R' ? 'tD' : 'tS', an)); b.text(lx, ly, f.name, an).add(x1, y1);
  }
  return svgWrap(parts, b, o.title || 'Klanec');
}

/* ---------- VEZJE: o = { nodes: { A: [x, y] } (mreža, 1 = 70 px), edges: [[od, do, tip, oznaka?]], dots: ['A'], title }
   tip: 'w' žica, 'R' upornik, 'C' kondenzator, 'L' tuljava, 'E' baterija (daljša črta = +, pri »od« je minus), 'S' stikalo,
   'A' ampermeter, 'V' voltmeter. Element je na sredini povezave (povezava je vodoravna ali navpična). ---------- */
function vezje(o) {
  const G = o.grid || 70, b = bounds(), parts = [];
  const P = (n) => [o.nodes[n][0] * G, -o.nodes[n][1] * G];
  for (const [p, q, type, lab] of o.edges) {
    const [x0, y0] = P(p), [x1, y1] = P(q), len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
    const nx = -uy, ny = ux, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    b.add(x0, y0).add(x1, y1);
    const at = (s, t) => [mx + ux * s + nx * t, my + uy * s + ny * t];
    const wireTo = (h) => { const a = at(-h, 0), c = at(h, 0); parts.push(line(x0, y0, a[0], a[1]), line(c[0], c[1], x1, y1)); };
    const labAt = (t) => { if (!lab) return; const L = at(0, t), an = Math.abs(nx) > 0.5 ? (nx * Math.sign(t) > 0 ? 'start' : 'end') : 'middle'; const yy = L[1] + (Math.abs(ny) > 0.5 ? (ny * Math.sign(t) > 0 ? 12 : -4) : 4); parts.push(txt(L[0], yy, lab, 'tl', an)); b.text(L[0], yy, lab, an); };
    if (type === 'w' || !type) { parts.push(line(x0, y0, x1, y1)); continue; }
    if (type === 'R') {
      wireTo(16); const c = [at(-16, -6), at(16, -6), at(16, 6), at(-16, 6)];
      parts.push(`<polygon class="a0" points="${c.map((p2) => r1(p2[0]) + ',' + r1(p2[1])).join(' ')}"/><polygon class="pl" points="${c.map((p2) => r1(p2[0]) + ',' + r1(p2[1])).join(' ')}"/>`);
      labAt(-14);
    } else if (type === 'C') {
      wireTo(4); for (const s of [-4, 4]) { const a = at(s, -12), c = at(s, 12); parts.push(line(a[0], a[1], c[0], c[1], 'pl', ' style="stroke-width:2.4"')); }
      labAt(-18);
    } else if (type === 'L') {
      wireTo(18); let d = ''; for (let k = 0; k < 4; k++) { const s0 = -18 + 9 * k, a = at(s0, 0), c = at(s0 + 9, 0), m = at(s0 + 4.5, -9); d += `M${r1(a[0])},${r1(a[1])} Q${r1(m[0])},${r1(m[1])} ${r1(c[0])},${r1(c[1])} `; }
      parts.push(`<path class="pl" style="fill:none" d="${d}"/>`); labAt(-16);
    } else if (type === 'E') {
      wireTo(4); const a = at(-4, -6), c = at(-4, 6), a2 = at(4, -13), c2 = at(4, 13);
      parts.push(line(a[0], a[1], c[0], c[1], 'pl', ' style="stroke-width:3"'), line(a2[0], a2[1], c2[0], c2[1], 'pl', ' style="stroke-width:1.6"'));
      const pl = at(10, -14); parts.push(txt(pl[0], pl[1] + 4, '+', 't')); labAt(-22);
    } else if (type === 'S') {
      wireTo(12); const a = at(-12, 0), c = at(12, -12); parts.push(line(a[0], a[1], c[0], c[1]), `<circle class="dt" cx="${r1(a[0])}" cy="${r1(a[1])}" r="2.2"/>`, `<circle class="dt" cx="${r1(at(12, 0)[0])}" cy="${r1(at(12, 0)[1])}" r="2.2"/>`); labAt(-18);
    } else if (type === 'A' || type === 'V') {
      wireTo(11); parts.push(`<circle class="a0" cx="${r1(mx)}" cy="${r1(my)}" r="11"/><circle class="pl" style="fill:none" cx="${r1(mx)}" cy="${r1(my)}" r="11"/>`, txt(mx, my + 4, type, 'tv')); labAt(-18);
    }
  }
  for (const d of o.dots || []) { const [x, y] = P(d); parts.push(`<circle class="dt" cx="${r1(x)}" cy="${r1(y)}" r="3"/>`); }
  for (const [n, lab] of Object.entries(o.names || {})) { const [x, y] = P(n); parts.push(txt(x - 8, y - 6, lab, 'tv', 'end')); b.text(x - 8, y - 6, lab, 'end'); }
  return svgWrap(parts, b, o.title || 'Vezje');
}

/* ---------- LEČA / ZRCALO: preslikava z glavnimi žarki. o = { f (cm, + zbiralna/konkavno, − razpršilna/konveksno), a (cm, predmet), h (cm),
   type: 'lens' | 'mirror', scale (px/cm), title }. Enačba 1/p + 1/q = 1/f (v kodi a = p, b = q); b > 0: realna slika (za lečo na drugi strani). ---------- */
const preslikava = (f, a) => { const b = 1 / (1 / f - 1 / a); return { b, M: -b / a }; };
function leca(o) {
  const { f, a, h } = o, mir = o.type === 'mirror', { b: bb, M } = preslikava(f, a);
  const S = o.scale || 150 / Math.max(Math.abs(a), Math.abs(bb), 2 * Math.abs(f));
  const Hm = Math.max(Math.abs(h), Math.abs(h * M)), Sy = 55 / Hm;
  const B = bounds(), parts = [], X = (x) => x * S, Y = (y) => -y * Sy;
  // optična os, leča/zrcalo, gorišči
  const span = Math.max(Math.abs(a), Math.abs(bb), 2 * Math.abs(f)) * 1.15;
  const xL = -span, xR = mir ? Math.max(2 * Math.abs(f), bb < 0 ? -bb : 0) * 0.5 + 10 : span;
  parts.push(line(X(xL), 0, X(xR), 0, 'ax'));
  const H = Hm * 1.35;
  B.add(X(xL), Y(H)).add(X(xR), Y(-H));
  if (!mir) {
    if (f > 0) parts.push(arrowPx(0, Y(-H), 0, Y(H), 'G', 1.6), arrowPx(0, Y(H), 0, Y(-H), 'G', 1.6));
    else parts.push(line(0, Y(-H), 0, Y(H), 'c3'), `<path class="c3" d="M-7,${r1(Y(H) - 8)} L0,${r1(Y(H))} L7,${r1(Y(H) - 8)} M-7,${r1(Y(-H) + 8)} L0,${r1(Y(-H))} L7,${r1(Y(-H) + 8)}"/>`);
  } else {
    const Rr = 2 * Math.abs(f) * S, yy = Y(H), dx = Rr - Math.sqrt(Math.max(0, Rr * Rr - yy * yy)), ex = f > 0 ? -dx : dx;
    parts.push(`<path class="c3" d="M${r1(ex)},${r1(yy)} Q${r1(-ex)},0 ${r1(ex)},${r1(-yy)}"/>`);
  }
  for (const s of mir ? [1] : [-1, 1]) { const fx = mir ? -f : s * f; parts.push(`<circle class="dt" cx="${r1(X(fx))}" cy="0" r="2.6"/>`, txt(X(fx), 14, 'F', 't')); }
  // predmet in slika
  parts.push(arrowPx(X(-a), 0, X(-a), Y(h), 'F'), txt(X(-a), Y(h) - 6, o.objLabel || 'P', 'tS'));
  const xi = mir ? -bb : bb, hi = h * M;
  if (o.image !== false) parts.push(arrowPx(X(xi), 0, X(xi), Y(hi), 'R', bb < 0 ? 1.4 : undefined), txt(X(xi), Y(hi) + (hi > 0 ? -6 : 14), o.imgLabel || 'S', 'tD'));
  B.add(X(xi), Y(hi)).add(X(-a), Y(h));
  // glavna žarka: vzporedni (po odboju/lomu skozi gorišče) in žarek skozi središče leče oz. teme zrcala
  if (o.rays !== false && o.image !== false) {
    const P0 = [X(-a), Y(h)], I = [X(xi), Y(hi)], real = bb > 0, ext = 90;
    for (const Qp of [[0, Y(h)], [0, 0]]) {
      parts.push(line(P0[0], P0[1], Qp[0], Qp[1], 'c5'));
      let d = real ? [I[0] - Qp[0], I[1] - Qp[1]] : [Qp[0] - I[0], Qp[1] - I[1]];
      const n = Math.hypot(d[0], d[1]) || 1; d = [d[0] / n, d[1] / n];
      const end = real ? [I[0] + d[0] * ext * 0.4, I[1] + d[1] * ext * 0.4] : [Qp[0] + d[0] * ext, Qp[1] + d[1] * ext];
      parts.push(line(Qp[0], Qp[1], end[0], end[1], 'c5'));
      if (!real) parts.push(line(Qp[0], Qp[1], I[0], I[1], 'c32'));
      B.add(end[0], end[1]);
    }
  }
  return { svg: svgWrap(parts, B, o.title || (mir ? 'Zrcalo' : 'Leča')), b: bb, M };
}

/* ---------- GRAFI s Fig (v-t, x-t, p-V) ---------- */
/* poligonski graf: pts [[t, v]], osi in oznake */
function graf(o) {
  const f = new Fig({ qmin: o.xmin || 0, qmax: o.xmax, pmin: o.ymin || 0, pmax: o.ymax, xl: o.xl, yl: o.yl, title: o.title, w: o.w || 360, h: o.h || 220 });
  if (o.area) f.area(o.area, 'a1');
  for (const s of o.series) f.path(s.pts, s.cls || 'cS');
  for (const [x, lab] of o.xt || []) f.xtick(x, lab);
  for (const [y, lab] of o.yt || []) f.ytick(y, lab);
  for (const [x, y, lab, dx, dy] of o.pts || []) f.pt(x, y, lab, dx || 0, dy || -7);
  for (const [x, y] of o.guides || []) f.guideH(y, x).guideV(x, y);
  return f.svg();
}

/* ====================== podatki in slike (izpolnjeno spodaj) ====================== */
/* ---------- VEKTORSKI DIAGRAM: o = { vecs: [{ from: [x,y], to: [x,y], name, kind }], scale (px na enoto), extra: [svg ...], title } (y navzgor) ---------- */
function vektorji(o) {
  const S = o.scale || 30, P = ([x, y]) => [x * S, -y * S], b = bounds(), parts = [...(o.extra || [])];
  for (const v of o.vecs) {
    const [x0, y0] = P(v.from), [x1, y1] = P(v.to); b.add(x0, y0).add(x1, y1);
    parts.push(arrowPx(x0, y0, x1, y1, v.kind || 'F'));
    if (v.name) { const mx = (x0 + x1) / 2 + (v.dx || 0), my = (y0 + y1) / 2 + (v.dy || 0); parts.push(txt(mx, my, v.name, v.kind === 'R' ? 'tD' : 'tS', v.anchor || 'middle')); b.text(mx, my, v.name, v.anchor || 'middle'); }
  }
  for (const [x, y, lab, an] of o.labels || []) { const [px, py] = P([x, y]); parts.push(txt(px, py, lab, 'tv', an || 'middle')); b.text(px, py, lab, an || 'middle'); }
  for (const [x0, y0, x1, y1] of o.lines || []) { const [a, c] = P([x0, y0]), [d, e] = P([x1, y1]); parts.push(line(a, c, d, e)); b.add(a, c).add(d, e); }
  return svgWrap(parts, b, o.title);
}

/* ---------- PODATKI (iz istih številk kot naloge v vsebina/bloki/*.js) ---------- */
const DATA = {
  tramvaj: { v: 8, t1: 4, t2: 6, t3: 2 },
  kosarka: { h0: 2.2, deg: 55, hObroc: 3.05, x: 5.8, g: 9.81 },
  paket: { h: 0.85, d: 0.50, g: 9.81 },
  brod: { vb: 3.0, vr: 1.2, sirina: 80 },
  dron: { vz: 8.0, veter: 3.0, pot: 1.2 },
  svetilka: { m: 5.5, deg: 8.0 },
  sani: { m: 25, F: 120, deg: 35 },
  kladaSkripec: { m: 3.0, deg: 30 },
  vozicek: { F: 40, x1: 2.0, x2: 5.0 },
  izmetalnik: { F0: 800, L: 0.40, x: 0.30 },
  plosek: { Fmax: 1800, t1: 2.0, t2: 5.0 },
  vrtiljak: { r0: 4.0, l: 6.0, deg: 35 },
  velodrom: { r: 25, deg: 42 },
  letev: { l: 1.00, luknja: 0.20 },
  odmev: { v: 20, f: 400 },
  deska: { L: 4.0, opora: 1.2, m: 30, mSk: 60 },
  drog: { L: 2.0, deg: 35, m: 12, mNapis: 20 },
  lestev: { deg: 65 },
  rezervoar: { h: 2.0, H: 1.2 },
  most: { U: 12, R: [100, 300, 120, 240] },
  dvaVira1: { U1: '9,0', R1: '1,0', U2: '4,5', R2: '0,50', R: '3,0' },
  dvaVira2: { U1: '12', R1: '0,50', U2: '10', R2: '1,0', R: '5,0' },
  rcVzporedno: { U: 12, R1: '4,0', R2: '8,0', C: 10 },
  kondZaporedno: { U: '9,0', C1: '4,7', C2: '2,2' },
  odklon: { L: 4.0, E: '5,0', v: '2,0' },
  nitka: { deg: 12 },
  bazen: { h: 1.80, n: 1.33 },
  zrcaloZasuk: { L: 3.00, deg: 4.0 },
  dveLeci: { f: '10,0', d: 20.0, p: 30.0 },
  dvaVodnika: { I1: 15, I2: 10, d: 6.0, x: 4.0 },
  tracnici: { L: 25, B: '0,40', m: 60, mu: '0,30' },
  stena: { d1: 15, d2: 10, T1: 12, T2: -20 },
  palicaCuAl: { L1: 0.40, L2: 0.25, T1: 100, T2: 0 },
  trikotnik: { s1: [2.0, 1.0], s2: [2.0, 3.0], s3: [6.0, 1.0] },
};
const dec = (x, d) => x.toFixed(d).replace('.', ',');   // število z danim številom decimalk (num() reže končne ničle)
const v0kos = (k) => { const p = k.deg * D2R, dy = k.hObroc - k.h0; return Math.sqrt(k.g * k.x ** 2 / (2 * Math.cos(p) ** 2 * (k.x * Math.tan(p) - dy))); };
const tir = (x0, y0, vx, vy, g, x1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n, t = (x - x0) / vx; return [x, y0 + vy * t - g * t * t / 2]; });

const figs = {};
{ const d = DATA.tramvaj, T = d.t1 + d.t2 + d.t3;
  figs['fs-fizika-kin-tramvaj'] = graf({ xmax: T + 1, ymax: 10, xl: 't [s]', yl: 'v [m/s]', title: 'Hitrost tramvaja v odvisnosti od časa',
    series: [{ pts: [[0, 0], [d.t1, d.v], [d.t1 + d.t2, d.v], [T, 0]] }], xt: [[d.t1, num(d.t1)], [d.t1 + d.t2, num(d.t1 + d.t2)], [T, num(T)]], yt: [[d.v, num(d.v)]], guides: [[d.t1, d.v], [d.t1 + d.t2, d.v]] }); }
{ const k = DATA.kosarka, v0 = v0kos(k), p = k.deg * D2R;
  figs['fs-fizika-kin-kosarka'] = graf({ xmax: 6.6, ymax: 4.6, xl: 'x [m]', yl: 'y [m]', title: 'Met na koš', w: 380,
    series: [{ pts: tir(0, k.h0, v0 * Math.cos(p), v0 * Math.sin(p), k.g, k.x + 0.3), cls: 'cD' }, { pts: [[k.x, k.hObroc], [k.x + 0.45, k.hObroc]], cls: 'cS' }],
    pts: [[0, k.h0, num(k.deg) + '°', 26, 12], [k.x + 0.45, k.hObroc, 'obroč', 8, -10]], xt: [[k.x, dec(k.x, 1)]], yt: [[k.h0, dec(k.h0, 1)], [k.hObroc, dec(k.hObroc, 2)]], guides: [[k.x, k.hObroc]] }); }
{ const k = DATA.paket, t = Math.sqrt(2 * k.h / k.g), vx = k.d / t;
  figs['fs-fizika-kin-paket'] = graf({ xmin: -0.4, xmax: 0.9, ymin: -0.3, ymax: 1.1, xl: 'x [m]', yl: 'y [m]', title: 'Paket pade s traku v zaboj', w: 360,
    series: [{ pts: [[-0.4, k.h], [0, k.h]], cls: 'cS' }, { pts: tir(0, k.h, vx, 0, k.g, k.d), cls: 'cD' }, { pts: [[k.d, 0], [k.d, -0.25], [0.85, -0.25], [0.85, 0]], cls: 'cS' }, { pts: [[-0.4, 0], [0.9, 0]], cls: 'gd' }],
    pts: [[0, k.h, 'konec traku', 0, -8], [0.68, -0.12, 'zaboj', 0, 0]], xt: [[0, '0'], [k.d, dec(k.d, 2)]], yt: [[0, '0'], [k.h, dec(k.h, 2)]], guides: [[0, k.h]] }); }
{ const d = DATA.brod, S = 32;
  figs['fs-fizika-kin-brod'] = vektorji({ scale: S, title: 'Brod na reki: hitrosti',
    lines: [[-1, 0, 4.5, 0], [-1, d.vb + 1.0, 4.5, d.vb + 1.0]],
    vecs: [{ from: [0, 0], to: [0, d.vb], name: dec(d.vb, 1) + ' m/s', dx: -8, anchor: 'end' }, { from: [0, d.vb], to: [d.vr, d.vb], name: dec(d.vr, 1) + ' m/s (tok)', dy: -10 }, { from: [0, 0], to: [d.vr, d.vb], kind: 'R', name: 'glede na breg', dx: 14, anchor: 'start' }],
    labels: [[3.2, -0.45, 'breg'], [3.2, d.vb + 1.35, 'nasprotni breg (širina ' + num(d.sirina) + ' m)']] }); }
{ const d = DATA.dron, vs = Math.sqrt(d.vz ** 2 - d.veter ** 2);
  figs['fs-fizika-kin-dron'] = vektorji({ scale: 18, title: 'Dron v vetru: hitrosti',
    vecs: [{ from: [0, 0], to: [-d.veter, vs], name: dec(d.vz, 1) + ' m/s glede na zrak', dx: -10, anchor: 'end' }, { from: [-d.veter, vs], to: [0, vs], name: 'veter ' + dec(d.veter, 1) + ' m/s', dy: -8 }, { from: [0, 0], to: [0, vs], kind: 'R', name: 'proti severu', dx: 10, anchor: 'start' }],
    labels: [[0, vs + 1.6, 'S (cilj ' + dec(d.pot, 1) + ' km)']] }); }

{ const d = DATA.svetilka, W = 4, h = W * Math.tan(d.deg * D2R);
  figs['fs-fizika-newton-svetilka'] = vektorji({ scale: 40, title: 'Svetilka na sredini napete žice',
    lines: [[-W, 0, 0, -h], [0, -h, W, 0], [-W, 0, -W, -1.2], [W, 0, W, -1.2], [-W, 0, -W + 1.4, 0], [W, 0, W - 1.4, 0]],
    vecs: [{ from: [0, -h], to: [0, -h - 1.1], kind: 'G', name: dec(d.m, 1) + ' kg', dx: 8, anchor: 'start' }],
    labels: [[-W + 1.9, -0.22, dec(d.deg, 1) + '°'], [W - 1.9, -0.22, dec(d.deg, 1) + '°']] }); }
{ const d = DATA.sani, a = d.deg * D2R;
  figs['fs-fizika-newton-sani'] = vektorji({ scale: 34, title: 'Sani, ki jih vlečemo z vrvjo',
    lines: [[-2.5, 0, 4.5, 0], [-1, 0, -1, 0.7], [-1, 0.7, 1, 0.7], [1, 0.7, 1, 0], [1, 0.35, 2.8, 0.35]],
    vecs: [{ from: [1, 0.35], to: [1 + 2.6 * Math.cos(a), 0.35 + 2.6 * Math.sin(a)], name: 'F = ' + num(d.F) + ' N', dx: -10, dy: -12, anchor: 'end' }],
    labels: [[2.6, 0.55, num(d.deg) + '°'], [0, 0.32, num(d.m) + ' kg']] }); }
figs['fs-fizika-newton-klada-skripec'] = klanec({ alpha: DATA.kladaSkripec.deg, L: 230, mass: 'm_{1}', pulley: true, hang: 'm_{2}', forces: [], title: 'Klada (m_{1} = ' + dec(DATA.kladaSkripec.m, 1) + ' kg) na klancu, povezana z visečo utežjo (m_{2})' });
{ const d = DATA.vozicek;
  figs['fs-fizika-energija-vozicek'] = graf({ xmax: d.x2 + 0.6, ymax: d.F * 1.25, xl: 'x [m]', yl: 'F [N]', title: 'Sila na voziček v odvisnosti od lege',
    series: [{ pts: [[0, 0], [d.x1, d.F], [d.x2, d.F]] }], xt: [[d.x1, dec(d.x1, 1)], [d.x2, dec(d.x2, 1)]], yt: [[d.F, num(d.F)]], guides: [[d.x1, d.F], [d.x2, d.F]] }); }
{ const d = DATA.izmetalnik;
  figs['fs-fizika-energija-izmetalnik'] = graf({ xmax: d.L * 1.15, ymax: d.F0 * 1.2, xl: 'x [m]', yl: 'F [N]', title: 'Sila izmetalnika v odvisnosti od lege',
    series: [{ pts: [[0, d.F0], [d.L, 0]] }], xt: [[d.x, dec(d.x, 2)], [d.L, dec(d.L, 2)]], yt: [[d.F0, num(d.F0)]], guides: [[d.x, d.F0 * (1 - d.x / d.L)]] }); }

{ const d = DATA.plosek;
  figs['fs-fizika-gibalna-plosek'] = graf({ xmax: d.t2 + 0.8, ymax: d.Fmax * 1.2, xl: 't [ms]', yl: 'F [N]', title: 'Sila palice na plošček v odvisnosti od časa',
    series: [{ pts: [[0, 0], [d.t1, d.Fmax], [d.t2, 0]] }], xt: [[d.t1, dec(d.t1, 1)], [d.t2, dec(d.t2, 1)]], yt: [[d.Fmax, String(d.Fmax)]], guides: [[d.t1, d.Fmax]] }); }
{ const d = DATA.vrtiljak, a = d.deg * D2R, rx = d.r0 + d.l * Math.sin(a), y1 = -d.l * Math.cos(a);
  figs['fs-fizika-krozenje-vrtiljak'] = vektorji({ scale: 26, title: 'Verižni vrtiljak (prerez skozi os)', vecs: [],
    lines: [[0, 1.5, 0, -6.5], [0, 0, d.r0, 0], [d.r0, 0, rx, y1], [d.r0, 0, d.r0, -2.2], [rx - 0.4, y1, rx + 0.4, y1]],
    labels: [[0, 2.0, 'os vrtenja'], [d.r0 / 2, 0.35, dec(d.r0, 1) + ' m'], [d.r0 + d.l * Math.sin(a) / 2 + 0.7, y1 / 2, dec(d.l, 1) + ' m', 'start'], [d.r0 + 0.45, -1.7, num(d.deg) + '°', 'start'], [rx, y1 - 0.6, 'sedež']] }); }
{ const d = DATA.velodrom, a = d.deg * D2R, W = 3.2;
  figs['fs-fizika-krozenje-velodrom'] = vektorji({ scale: 40, title: 'Prerez nagnjenega zavoja velodroma',
    vecs: [{ from: [-0.4, 1.2], to: [-3.0, 1.2], kind: 'G', name: 'proti središču zavoja', dy: -8 }],
    lines: [[-0.5, 0, W * Math.cos(a) + 0.8, 0], [0, 0, W * Math.cos(a), W * Math.sin(a)]],
    labels: [[1.15, 0.25, num(d.deg) + '°', 'start'], [-1.7, 0.75, 'r = ' + num(d.r) + ' m']] }); }

{ const d = DATA.letev, w = 0.08;
  figs['fs-fizika-nihanje-letev'] = vektorji({ scale: 200, title: 'Letev, obešena na žebelj skozi luknjo', vecs: [],
    lines: [[-w / 2, 0, w / 2, 0], [w / 2, 0, w / 2, -d.l], [w / 2, -d.l, -w / 2, -d.l], [-w / 2, -d.l, -w / 2, 0], [-0.25, -d.luknja, 0.25, -d.luknja], [0.12, 0, 0.3, 0], [0.12, -d.l / 2, 0.3, -d.l / 2], [0.25, 0, 0.25, -d.luknja]],
    labels: [[0.27, -d.luknja / 2, dec(d.luknja * 100, 0) + ' cm', 'start'], [-0.27, -d.luknja + 0.01, 'os (žebelj)', 'end'], [0.32, -d.l / 2 + 0.01, 'težišče', 'start'], [-0.08, -d.l / 2, dec(d.l, 2) + ' m', 'end']] }); }
{ const d = DATA.odmev;
  figs['fs-fizika-zvok-odmev'] = vektorji({ scale: 30, title: 'Avto trobi proti steni',
    lines: [[-1, 0, 7.6, 0], [7.6, 0, 7.6, 3.6], [0, 0.3, 1.8, 0.3], [1.8, 0.3, 1.8, 0.9], [1.8, 0.9, 0, 0.9], [0, 0.9, 0, 0.3]],
    vecs: [{ from: [0.9, 1.4], to: [2.6, 1.4], name: dec(d.v, 0) + ' m/s', dy: -8 }, { from: [2.6, 2.3], to: [7.3, 2.3], kind: 'R', name: 'oddani zvok ' + num(d.f) + ' Hz', dy: -8 }, { from: [7.3, 3.0], to: [2.6, 3.0], kind: 'R', name: 'odbiti zvok', dy: -8 }],
    labels: [[7.9, 1.8, 'stena', 'start']] }); }

{ const d = DATA.deska;
  figs['fs-fizika-vrtenje-deska'] = vektorji({ scale: 60, title: 'Skakalna deska na opori',
    lines: [[0, 0, d.L, 0], [0, 0.06, d.L, 0.06], [-0.3, -0.25, 0.3, -0.25], [0, -0.25, 0, 0], [d.opora - 0.15, -0.25, d.opora, 0], [d.opora, 0, d.opora + 0.15, -0.25], [d.opora - 0.2, -0.25, d.opora + 0.2, -0.25], [0, -0.55, d.opora, -0.55], [0, -0.62, 0, -0.48], [d.opora, -0.62, d.opora, -0.48]],
    vecs: [{ from: [d.L, 0.7], to: [d.L, 0.1], kind: 'G', name: num(d.mSk) + ' kg', dx: 8, anchor: 'start' }],
    labels: [[d.opora / 2, -0.82, dec(d.opora, 1) + ' m'], [d.L / 2, 0.32, 'deska ' + dec(d.L, 1) + ' m, ' + num(d.m) + ' kg'], [0, 0.35, 'pritrditev'], [d.opora, -0.95, 'opora']] }); }
{ const d = DATA.drog, a = d.deg * D2R, h = d.L * Math.tan(a);
  figs['fs-fizika-vrtenje-drog'] = vektorji({ scale: 70, title: 'Drog, ki ga drži jeklenica',
    lines: [[0, -0.6, 0, h + 0.3], [0, 0, d.L, 0], [0, 0.05, d.L, 0.05], [d.L, 0, 0, h], [d.L, 0, d.L, -0.35], [d.L - 0.3, -0.35, d.L + 0.3, -0.35], [d.L + 0.3, -0.35, d.L + 0.3, -0.7], [d.L + 0.3, -0.7, d.L - 0.3, -0.7], [d.L - 0.3, -0.7, d.L - 0.3, -0.35]],
    vecs: [],
    labels: [[d.L - 0.55, 0.12, num(d.deg) + '°', 'end'], [d.L / 2, -0.25, dec(d.L, 1) + ' m, ' + num(d.m) + ' kg'], [d.L, -0.58, num(d.mNapis) + ' kg'], [-0.08, h + 0.45, 'zid', 'start'], [d.L / 2 + 0.15, h / 2 + 0.25, 'jeklenica', 'start']] }); }
{ const d = DATA.lestev, a = d.deg * D2R, L = 3.2;
  figs['fs-fizika-vrtenje-lestev'] = vektorji({ scale: 55, title: 'Lestev ob gladki steni',
    lines: [[-0.3, 0, L * Math.cos(a) + 1.2, 0], [0, 0, 0, L * Math.sin(a) + 0.4], [L * Math.cos(a), 0, 0, L * Math.sin(a)]],
    vecs: [], labels: [[L * Math.cos(a) - 0.35, 0.18, num(d.deg) + '°', 'end'], [-0.12, L * Math.sin(a) + 0.6, 'gladka stena', 'start'], [L * Math.cos(a) + 0.6, -0.3, 'tla (lepenje)']] }); }
{ const d = DATA.rezervoar, W = 1.6, top = d.H + d.h;
  figs['fs-fizika-tekocine-rezervoar'] = vektorji({ scale: 55, title: 'Curek iz luknje na boku rezervoarja',
    lines: [[-0.5, 0, W + 3.4, 0], [0, 0, 0, top + 0.4], [W, 0, W, top + 0.4], [0, top, W, top], [W + 0.15, d.H, W + 0.15, top], [-0.2, 0, -0.2, d.H]],
    vecs: [{ from: [W, d.H], to: [W + 1.0, d.H], kind: 'R', name: 'curek', dy: -8 }],
    labels: [[W + 0.25, (d.H + top) / 2, dec(d.h, 1) + ' m', 'start'], [-0.3, d.H / 2, dec(d.H, 1) + ' m', 'end'], [W / 2, top + 0.2, 'gladina'], [W + 2.0, -0.35, 'tla']] }); }

{ const d = DATA.most;
  figs['fs-fizika-vezja-most'] = vezje({ title: 'Dve vzporedni veji in voltmeter', grid: 80,
    nodes: { a: [0, 2], b: [0, 0], t1: [2, 2], p: [2, 1], b1: [2, 0], t2: [4, 2], q: [4, 1], b2: [4, 0] },
    edges: [['b', 'a', 'E', d.U + ' V'], ['a', 't1', 'w'], ['t1', 't2', 'w'], ['b', 'b1', 'w'], ['b1', 'b2', 'w'],
      ['t1', 'p', 'R', d.R[0] + ' Ω'], ['p', 'b1', 'R', d.R[1] + ' Ω'], ['t2', 'q', 'R', d.R[2] + ' Ω'], ['q', 'b2', 'R', d.R[3] + ' Ω'], ['p', 'q', 'V']],
    dots: ['t1', 'b1', 'p', 'q'], names: { p: 'P', q: 'Q' } }); }
const dvaVira = (d, title) => vezje({ title, grid: 80,
  nodes: { b0: [0, 0], m0: [0, 1], t0: [0, 2], b1: [2, 0], m1: [2, 1], t1: [2, 2], b2: [4, 0], t2: [4, 2] },
  edges: [['b0', 'm0', 'E', d.U1 + ' V'], ['m0', 't0', 'R', 'Rn = ' + d.R1 + ' Ω'], ['b1', 'm1', 'E', d.U2 + ' V'], ['m1', 't1', 'R', 'Rn = ' + d.R2 + ' Ω'],
    ['t2', 'b2', 'R', d.R + ' Ω'], ['t0', 't1', 'w'], ['t1', 't2', 'w'], ['b0', 'b1', 'w'], ['b1', 'b2', 'w']], dots: ['t1', 'b1'] });
figs['fs-fizika-vezja-dva-vira'] = dvaVira(DATA.dvaVira1, 'Dva vira in upornik med vozliščema');
figs['fs-fizika-vezja-dva-vira-2'] = dvaVira(DATA.dvaVira2, 'Dva vira in upornik med vozliščema');
{ const d = DATA.rcVzporedno;
  figs['fs-fizika-vezja-rc-vzporedno'] = vezje({ title: 'Upornik in kondenzator', grid: 80,
    nodes: { a: [0, 2], b: [0, 0], t: [2, 2], tb: [2, 0], t2: [4, 2], b2: [4, 0] },
    edges: [['b', 'a', 'E', d.U + ' V'], ['a', 't', 'R', d.R1 + ' kΩ'], ['t', 'tb', 'R', d.R2 + ' kΩ'], ['t', 't2', 'w'], ['t2', 'b2', 'C', d.C + ' μF'], ['b', 'tb', 'w'], ['tb', 'b2', 'w']], dots: ['t', 'tb'] }); }
{ const d = DATA.kondZaporedno;
  figs['fs-fizika-napetost-zaporedno'] = vezje({ title: 'Zaporedno vezana kondenzatorja', grid: 80,
    nodes: { a: [0, 2], m: [2, 2], t: [4, 2], b: [0, 0], tb: [4, 0] },
    edges: [['b', 'a', 'E', d.U + ' V'], ['a', 'm', 'C', d.C1 + ' μF'], ['m', 't', 'C', d.C2 + ' μF'], ['t', 'tb', 'w'], ['tb', 'b', 'w']] }); }
{ const d = DATA.odklon, k = 0.045, pts = Array.from({ length: 21 }, (_, i) => { const x = d.L * i / 20; return [x, k * x * x]; });
  const slope = 2 * k * d.L, y4 = k * d.L * d.L;
  figs['fs-fizika-elpolje-odklon'] = vektorji({ scale: 45, title: 'Elektron med ploščama',
    lines: [[0, 1.2, d.L, 1.2], [0, -1.2, d.L, -1.2], ...pts.slice(1).map((q, i) => [pts[i][0], pts[i][1], q[0], q[1]]), [d.L, y4, d.L + 1.5, y4 + slope * 1.5], [-1.6, 0, 0, 0], [0, -1.6, d.L, -1.6], [0, -1.7, 0, -1.5], [d.L, -1.7, d.L, -1.5]],
    vecs: [{ from: [-1.6, 0.35], to: [-0.4, 0.35], name: 'v₀ = ' + d.v + '·10⁷ m/s', dy: -8 }, { from: [d.L + 0.7, 1.0], to: [d.L + 0.7, -0.6], kind: 'R', name: 'E = ' + d.E + ' kV/m', dx: 8, anchor: 'start' }],
    labels: [[-0.2, 1.3, '+', 'end'], [-0.2, -1.1, '−', 'end'], [d.L / 2, -1.95, dec(d.L, 1) + ' cm']] }); }
{ const d = DATA.nitka, a = d.deg * D2R, L = 3, bx = L * Math.sin(a), by = -L * Math.cos(a), r = 0.15;
  figs['fs-fizika-elpolje-nitka'] = vektorji({ scale: 55, title: 'Nabita kroglica na nitki',
    lines: [[-0.8, 0, 0.8, 0], [0, 0, bx, by], [0, 0, 0, -L - 0.3], [bx - r, by - r, bx + r, by - r], [bx + r, by - r, bx + r, by + r], [bx + r, by + r, bx - r, by + r], [bx - r, by + r, bx - r, by - r], ...Array.from({ length: 6 }, (_, i) => { const t0 = a * i / 6, t1 = a * (i + 1) / 6; return [1.0 * Math.sin(t0), -1.0 * Math.cos(t0), 1.0 * Math.sin(t1), -1.0 * Math.cos(t1)]; })],
    vecs: [{ from: [1.2, -1.2], to: [2.6, -1.2], kind: 'R', name: 'E', dy: -8 }],
    labels: [[0.42, -0.85, num(d.deg) + '°', 'start']] }); }

{ const d = DATA.bazen, W = 2.6;
  figs['fs-fizika-lom-bazen'] = vektorji({ scale: 55, title: 'Svetilka na dnu bazena',
    lines: [[-W, 0, W, 0], [-W, -d.h, W, -d.h], [W - 0.4, 0, W - 0.4, -d.h], [-0.08, -d.h + 0.08, 0.08, -d.h + 0.08], [-0.08, -d.h + 0.08, 0, -d.h + 0.2], [0.08, -d.h + 0.08, 0, -d.h + 0.2]],
    vecs: [], labels: [[W - 0.3, -d.h / 2, dec(d.h, 2) + ' m', 'start'], [0, 0.25, 'svetel krog, r = ?'], [0, -d.h - 0.3, 'svetilka'], [-W + 0.1, 0.25, 'gladina', 'start']] }); }
{ const d = DATA.zrcaloZasuk, a = d.deg * D2R * 3, m = 0.5;
  figs['fs-fizika-lom-zrcalo-zasuk'] = vektorji({ scale: 70, title: 'Zasuk zrcala in svetla pika na skali',
    lines: [[0, -1.4, 0, 1.4], [d.L, -m, d.L, m], [d.L - m * Math.sin(a), -m * Math.cos(a), d.L + m * Math.sin(a), m * Math.cos(a)], [0, -1.65, d.L, -1.65], [0, -1.75, 0, -1.55], [d.L, -1.75, d.L, -1.55]],
    vecs: [{ from: [-0.6, 0], to: [d.L - 0.05, 0], kind: 'R', name: 'laserski žarek', dy: -8 }],
    labels: [[-0.1, 1.5, 'skala z luknjico', 'start'], [d.L / 2, -1.95, dec(d.L, 2) + ' m'], [d.L + 0.25, 0.65, dec(d.deg, 1) + '°', 'start'], [d.L + 0.05, -0.8, 'zrcalo', 'start']] }); }
{ const d = DATA.dveLeci, H = 6;
  figs['fs-fizika-lece-dve-leci'] = vektorji({ scale: 4.5, title: 'Dve zbiralni leči na skupni osi',
    lines: [[-d.p - 6, 0, d.d + 25, 0], [-d.p, -10, 0, -10], [0, -10, d.d, -10], [-d.p, -11, -d.p, -9], [0, -11, 0, -9], [d.d, -11, d.d, -9]],
    vecs: [{ from: [0, -H], to: [0, H], kind: 'G' }, { from: [0, H], to: [0, -H], kind: 'G' }, { from: [d.d, -H], to: [d.d, H], kind: 'G' }, { from: [d.d, H], to: [d.d, -H], kind: 'G' }, { from: [-d.p, 0], to: [-d.p, 5], kind: 'R' }],
    labels: [[-d.p - 1.5, 3, 'predmet', 'end'], [-d.p / 2, -13, dec(d.p, 1) + ' cm'], [d.d / 2, -13, dec(d.d, 1) + ' cm'], [0, H + 3, 'f = ' + d.f + ' cm'], [d.d, H + 3, 'f = ' + d.f + ' cm']] }); }

{ const d = DATA.dvaVodnika, xT = d.d + d.x;
  figs['fs-fizika-magnetizem-dva-vodnika'] = vektorji({ scale: 30, title: 'Prerez vodnikov (⊙ tok iz ravnine, ⊗ v ravnino)',
    lines: [[-1, 0, xT + 1, 0], [0, -1.2, d.d, -1.2], [d.d, -1.2, xT, -1.2], [0, -1.35, 0, -1.05], [d.d, -1.35, d.d, -1.05], [xT, -1.35, xT, -1.05]],
    vecs: [], labels: [[0, -0.15, '⊙'], [d.d, -0.15, '⊗'], [xT, -0.15, '•'], [0, 0.6, d.I1 + ' A'], [d.d, 0.6, d.I2 + ' A'], [xT, 0.6, 'T'], [d.d / 2, -1.75, dec(d.d, 1) + ' cm'], [d.d + d.x / 2, -1.75, dec(d.x, 1) + ' cm']] }); }
{ const d = DATA.tracnici, W = d.L / 100, Lr = 0.9;
  figs['fs-fizika-magnetizem-tracnici'] = vektorji({ scale: 260, title: 'Palica na tračnicah, pogled od zgoraj',
    lines: [[0, 0, Lr, 0], [0, W, Lr, W], [Lr / 2, -0.03, Lr / 2, W + 0.03], [Lr / 2 + 0.012, -0.03, Lr / 2 + 0.012, W + 0.03], [Lr + 0.05, 0, Lr + 0.05, W], [Lr + 0.04, 0, Lr + 0.06, 0], [Lr + 0.04, W, Lr + 0.06, W]],
    vecs: [], labels: [[Lr + 0.08, W / 2, dec(d.L, 0) + ' cm', 'start'], [Lr / 2 + 0.03, W + 0.07, 'palica ' + d.m + ' g, μs = ' + d.mu, 'start'], [0.02, -0.08, 'B = ' + d.B + ' T, navpično (⊙)', 'start']] }); }

{ const d = DATA.stena, H = 20, x1 = d.d1, x2 = d.d1 + d.d2;
  figs['fs-fizika-toplota-stena'] = vektorji({ scale: 9, title: 'Dvoslojna stena hladilnice',
    lines: [[0, 0, 0, H], [x1, 0, x1, H], [x2, 0, x2, H], [0, 0, x2, 0], [0, H, x2, H], [0, -2.5, x1, -2.5], [x1, -2.5, x2, -2.5], [0, -3.2, 0, -1.8], [x1, -3.2, x1, -1.8], [x2, -3.2, x2, -1.8]],
    vecs: [], labels: [[x1 / 2, H / 2 + 2, 'beton'], [x1 / 2, H / 2 - 1.5, '0,84 W/(m K)'], [x1 + d.d2 / 2, H / 2 + 2, 'pena'], [x1 + d.d2 / 2, H / 2 - 1.5, '0,035 W/(m K)'],
      [x1 / 2, -5, d.d1 + ' cm'], [x1 + d.d2 / 2, -5, d.d2 + ' cm'], [-1.5, H / 2, 'zunaj ' + d.T1 + ' °C', 'end'], [x2 + 1.5, H / 2, 'znotraj −' + Math.abs(d.T2) + ' °C', 'start'], [x1, H + 2, 'T = ?']] }); }
{ const d = DATA.palicaCuAl, h = 0.04, L = d.L1 + d.L2;
  figs['fs-fizika-toplota-palica'] = vektorji({ scale: 450, title: 'Zaporedno spojeni palici',
    lines: [[0, 0, L, 0], [0, h, L, h], [0, 0, 0, h], [d.L1, 0, d.L1, h], [L, 0, L, h], [0, -0.04, d.L1, -0.04], [d.L1, -0.04, L, -0.04], [0, -0.05, 0, -0.03], [d.L1, -0.05, d.L1, -0.03], [L, -0.05, L, -0.03]],
    vecs: [], labels: [[d.L1 / 2, h / 2 - 0.006, 'baker'], [d.L1 + d.L2 / 2, h / 2 - 0.006, 'aluminij'], [d.L1 / 2, -0.07, dec(d.L1, 2) + ' m'], [d.L1 + d.L2 / 2, -0.07, dec(d.L2, 2) + ' m'], [-0.02, h / 2 - 0.006, d.T1 + ' °C', 'end'], [L + 0.02, h / 2 - 0.006, d.T2 + ' °C', 'start']] }); }

{ const d = DATA.trikotnik, k = 1.5, P = (s) => [s[0], s[1] * k], [a, b, c] = [P(d.s1), P(d.s2), P(d.s3)];
  const mid = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
  const ticks = [];
  for (const v of [2, 4, 6]) ticks.push([v, -0.08, v, 0.08]);
  for (const q of [1, 2, 3]) ticks.push([-0.08, q * k, 0.08, q * k]);
  figs['fs-fizika-termodinamika-trikotnik'] = vektorji({ scale: 40, title: 'Krožna sprememba v diagramu p(V)',
    lines: [[0, 0, 7, 0], [0, 0, 0, 3.6 * k], a.concat(b), b.concat(c), c.concat(a), ...ticks],
    vecs: [{ from: mid(a, b, 0.35), to: mid(a, b, 0.6), kind: 'R' }, { from: mid(b, c, 0.4), to: mid(b, c, 0.6), kind: 'R' }, { from: mid(c, a, 0.4), to: mid(c, a, 0.6), kind: 'R' }],
    labels: [[a[0] - 0.15, a[1] - 0.45, '1', 'end'], [b[0] - 0.15, b[1] + 0.1, '2', 'end'], [c[0] + 0.15, c[1] + 0.1, '3', 'start'], [7, -0.6, 'V [L]', 'end'], [0.15, 3.6 * k, 'p [bar]', 'start'],
      ...[2, 4, 6].map((v) => [v, -0.6, String(v)]), ...[1, 2, 3].map((q) => [-0.2, q * k - 0.1, String(q), 'end'])] }); }

const attach = [
  { subj: 'fs-fizika', q: 'Tramvaj iz mirovanja enakomerno pospešuje', fig: 'fs-fizika-kin-tramvaj', given: true },
  { subj: 'fs-fizika', q: 'Košarkar izpusti žogo na višini 2,2 m', fig: 'fs-fizika-kin-kosarka', given: true },
  { subj: 'fs-fizika', q: 'Paket zdrsne s konca vodoravnega tekočega traku', fig: 'fs-fizika-kin-paket', given: true },
  { subj: 'fs-fizika', q: 'Brod pluje s hitrostjo 3,0 m/s glede na vodo', fig: 'fs-fizika-kin-brod', given: true },
  { subj: 'fs-fizika', q: 'Dron leti s hitrostjo 8,0 m/s glede na zrak', fig: 'fs-fizika-kin-dron', given: true },
  { subj: 'fs-fizika', q: 'Svetilka z maso 5,5 kg visi na sredini jeklene žice', fig: 'fs-fizika-newton-svetilka', given: true },
  { subj: 'fs-fizika', q: 'Sani z maso 25 kg vlečemo po vodoravnem snegu', fig: 'fs-fizika-newton-sani', given: true },
  { subj: 'fs-fizika', q: 'Klada z maso 3,0 kg leži na klancu z naklonom 30°', fig: 'fs-fizika-newton-klada-skripec', given: true },
  { subj: 'fs-fizika', q: 'Na voziček z maso 8,0 kg, ki na začetku miruje', fig: 'fs-fizika-energija-vozicek', given: true },
  { subj: 'fs-fizika', q: 'Pnevmatski izmetalnik potiska paket po vodoravnem', fig: 'fs-fizika-energija-izmetalnik', given: true },
  { subj: 'fs-fizika', q: 'Ob udarcu s palico sila na mirujoči hokejski plošček', fig: 'fs-fizika-gibalna-plosek', given: true },
  { subj: 'fs-fizika', q: 'Sedež verižnega vrtiljaka visi na 6,0 m dolgi verigi', fig: 'fs-fizika-krozenje-vrtiljak', given: true },
  { subj: 'fs-fizika', q: 'Zavoj na velodromu ima polmer 25 m', fig: 'fs-fizika-krozenje-velodrom', given: true },
  { subj: 'fs-fizika', q: 'Lesena letev dolžine 1,00 m ima izvrtano luknjo', fig: 'fs-fizika-nihanje-letev', given: true },
  { subj: 'fs-fizika', q: 'Avtomobil se s hitrostjo 20 m/s pelje naravnost proti visoki steni', fig: 'fs-fizika-zvok-odmev', given: true },
  { subj: 'fs-fizika', q: 'Homogena skakalna deska je dolga 4,0 m', fig: 'fs-fizika-vrtenje-deska', given: true },
  { subj: 'fs-fizika', q: 'Vodoraven homogen drog z dolžino 2,0 m', fig: 'fs-fizika-vrtenje-drog', given: true },
  { subj: 'fs-fizika', q: 'Homogena lestev je naslonjena na gladko', fig: 'fs-fizika-vrtenje-lestev', given: true },
  { subj: 'fs-fizika', q: 'Na boku velikega odprtega rezervoarja z vodo', fig: 'fs-fizika-tekocine-rezervoar', given: true },
  { subj: 'fs-fizika', q: 'Idealen vir 12 V napaja dve vzporedni veji', fig: 'fs-fizika-vezja-most', given: true },
  { subj: 'fs-fizika', q: 'Vir 1 z gonilno napetostjo 9,0 V', fig: 'fs-fizika-vezja-dva-vira', given: true },
  { subj: 'fs-fizika', q: 'Vir 1 z gonilno napetostjo 12 V', fig: 'fs-fizika-vezja-dva-vira-2', given: true },
  { subj: 'fs-fizika', q: 'Idealen vir 12 V je zaporedno vezan z upornikom 4,0', fig: 'fs-fizika-vezja-rc-vzporedno', given: true },
  { subj: 'fs-fizika', q: 'Kondenzatorja s kapacitetama 4,7', fig: 'fs-fizika-napetost-zaporedno', given: true },
  { subj: 'fs-fizika', q: 'Elektron prileti s hitrostjo $2{,}0', fig: 'fs-fizika-elpolje-odklon', given: true },
  { subj: 'fs-fizika', q: 'Kroglica z maso 0,80 g in nabojem 25 nC', fig: 'fs-fizika-elpolje-nitka', given: true },
  { subj: 'fs-fizika', q: 'Na dnu 1,80 m globokega bazena', fig: 'fs-fizika-lom-bazen', given: true },
  { subj: 'fs-fizika', q: 'Laserski žarek gre skozi luknjico v merilni skali', fig: 'fs-fizika-lom-zrcalo-zasuk', given: true },
  { subj: 'fs-fizika', q: 'Dve zbiralni leči z goriščnima razdaljama po 10,0 cm', fig: 'fs-fizika-lece-dve-leci', given: true },
  { subj: 'fs-fizika', q: 'Dolga vzporedna vodnika sta 6,0 cm narazen', fig: 'fs-fizika-magnetizem-dva-vodnika', given: true },
  { subj: 'fs-fizika', q: 'Bakrena palica z maso 60 g leži pravokotno čez', fig: 'fs-fizika-magnetizem-tracnici', given: true },
  { subj: 'fs-fizika', q: 'Stena hladilnice je na zunanji strani iz 15 cm betona', fig: 'fs-fizika-toplota-stena', given: true },
  { subj: 'fs-fizika', q: 'Bakrena palica, dolga 0,40 m, in aluminijasta', fig: 'fs-fizika-toplota-palica', given: true },
  { subj: 'fs-fizika', q: 'Plin opravi krožno spremembo med tremi stanji', fig: 'fs-fizika-termodinamika-trikotnik', given: true },
];

/* preveri(E): kliče ga ../preveri.js; vrne število preverjanj. Narisani tir mora iti skozi točke iz naloge. */
function preveri(E) {
  let n = 0;
  const k = DATA.kosarka, v0 = v0kos(k), p = k.deg * D2R, t = k.x / (v0 * Math.cos(p)), y = k.h0 + v0 * Math.sin(p) * t - k.g * t * t / 2; n++;
  if (Math.abs(y - k.hObroc) > 1e-6) E('slika košarka: tir ne gre skozi obroč', y);
  if (Math.abs(v0 - 8.21) > 0.005) { n++; E('slika košarka: v0', v0, 'ni 8,21 m/s kot v nalogi'); }
  const q = DATA.paket, tp = Math.sqrt(2 * q.h / q.g), last = tir(0, q.h, q.d / tp, 0, q.g, q.d).pop(); n++;
  if (Math.abs(last[1]) > 1e-9) E('slika paket: tir ne pristane na robu zaboja', last);
  const d = DATA.dron; n++; if (!(d.vz > d.veter)) E('slika dron: hitrost manjša od vetra');
  return n;
}

module.exports = { data: DATA, figs, attach, preveri, helpers: { klanec, vezje, leca, graf, preslikava, vektorji } };
