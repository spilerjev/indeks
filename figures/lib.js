/* indeks. — knjižnica SVG grafov za razlage (polje `fig` pri vprašanju).
   Barve niso zapečene: razredi (.cS, .a1 ...) so definirani v CSS predloge (.ix-fig) in sledijo svetli/temni temi.
   Oznake: "P_{W}" -> P s podpisanim W. Številke v slovenskem zapisu (decimalna vejica, pike za tisočice). */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// "P_{W}+T" -> P<tspan sub>W</tspan><tspan>+T</tspan>
function rich(s) {
  const m = /_\{([^}]*)\}/.exec(s);
  if (!m) return esc(s);
  const before = s.slice(0, m.index), sub = m[1], after = s.slice(m.index + m[0].length);
  return esc(before) + `<tspan dy="3" font-size="74%">${esc(sub)}</tspan>` + (after ? `<tspan dy="-3">${rich(after)}</tspan>` : '');
}
const plain = (s) => String(s).replace(/_\{([^}]*)\}/g, '$1');

function num(x) {
  const r = Math.round(x * 1000) / 1000;
  const neg = r < 0;
  let [i, d] = String(Math.abs(r)).split('.');
  if (i.length > 3) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '−' : '') + i + (d ? ',' + d : '');
}
const sgn = (x) => (x > 0 ? '+' : '') + num(x);
const r1 = (x) => Math.round(x * 10) / 10;

class Fig {
  constructor(o = {}) {
    this.qmin = o.qmin || 0; this.qmax = o.qmax; this.pmin = o.pmin || 0; this.pmax = o.pmax;
    this.W = o.w || 360; this.H = o.h || 236;
    this.ml = o.ml != null ? o.ml : 42; this.mr = o.mr != null ? o.mr : 64; this.mt = o.mt != null ? o.mt : 16; this.mb = o.mb != null ? o.mb : 30;
    this.xl = o.xl == null ? 'Q' : o.xl; this.yl = o.yl == null ? 'P' : o.yl;
    this.noAxes = !!o.noAxes;
    this.bg = []; this.mid = []; this.fg = []; this.xt = []; this.yt = []; this.leg = []; this.title = o.title || '';
  }
  X(q) { return r1(this.ml + (q - this.qmin) / (this.qmax - this.qmin) * (this.W - this.ml - this.mr)); }
  Y(p) { return r1(this.mt + (1 - (p - this.pmin) / (this.pmax - this.pmin)) * (this.H - this.mt - this.mb)); }
  inP(p) { return p >= this.pmin - 1e-9 && p <= this.pmax + 1e-9; }
  // ploskev (poligon v podatkovnih koordinatah)
  area(pts, cls, label, at) {
    if (!pts.length) return this;
    this.bg.push(`<polygon class="${cls}" points="${pts.map(([q, p]) => this.X(q) + ',' + this.Y(p)).join(' ')}"/>`);
    if (label) {
      const c = at || [pts.reduce((s, x) => s + x[0], 0) / pts.length, pts.reduce((s, x) => s + x[1], 0) / pts.length];
      this.fg.push(`<text class="tl" x="${this.X(c[0])}" y="${this.Y(c[1]) + 4}" text-anchor="middle">${rich(label)}</text>`);
    }
    return this;
  }
  rect(q0, p0, q1, p1, cls, label, at) { return this.area([[q0, p0], [q1, p0], [q1, p1], [q0, p1]], cls, label, at); }
  // krivulja p = f(q), samo del znotraj okvira
  fn(f, q0, q1, cls, n = 80) {
    const runs = []; let cur = [];
    for (let k = 0; k <= n; k++) {
      const q = q0 + (q1 - q0) * k / n, p = f(q);
      if (isFinite(p) && this.inP(p)) cur.push([q, p]); else if (cur.length) { runs.push(cur); cur = []; }
    }
    if (cur.length) runs.push(cur);
    runs.forEach((r) => { if (r.length > 1) this.mid.push(`<polyline class="${cls}" points="${r.map(([q, p]) => this.X(q) + ',' + this.Y(p)).join(' ')}"/>`); });
    return this;
  }
  // krivulja v parametrični obliki ali točke
  path(pts, cls) { this.mid.push(`<polyline class="${cls}" points="${pts.map(([q, p]) => this.X(q) + ',' + this.Y(p)).join(' ')}"/>`); return this; }
  seg(q0, p0, q1, p1, cls) { return this.path([[q0, p0], [q1, p1]], cls); }
  arrow(q0, p0, q1, p1, cls = 'ar') {
    this.fg.push(`<line class="${cls}" x1="${this.X(q0)}" y1="${this.Y(p0)}" x2="${this.X(q1)}" y2="${this.Y(p1)}" marker-end="url(#ixArr)"/>`); return this;
  }
  hline(p, q0, q1, cls = 'pl') { return this.seg(q0, p, q1, p, cls); }
  vline(q, p0, p1, cls = 'pl') { return this.seg(q, p0, q, p1, cls); }
  guideH(p, q) { this.bg.push(`<line class="gd" x1="${this.X(this.qmin)}" y1="${this.Y(p)}" x2="${this.X(q)}" y2="${this.Y(p)}"/>`); return this; }
  guideV(q, p) { this.bg.push(`<line class="gd" x1="${this.X(q)}" y1="${this.Y(p)}" x2="${this.X(q)}" y2="${this.Y(this.pmin)}"/>`); return this; }
  dot(q, p, cls = 'dt') { this.fg.push(`<circle class="${cls}" cx="${this.X(q)}" cy="${this.Y(p)}" r="2.6"/>`); return this; }
  // oznaka oglišča/točke
  pt(q, p, label, dx = 0, dy = 0, cls = 'tv') {
    this.dot(q, p);
    this.fg.push(`<text class="${cls}" x="${this.X(q) + dx}" y="${this.Y(p) + dy}" text-anchor="middle">${rich(label)}</text>`); return this;
  }
  text(q, p, label, o = {}) {
    this.fg.push(`<text class="${o.cls || 't'}" x="${this.X(q) + (o.dx || 0)}" y="${this.Y(p) + (o.dy || 0)}" text-anchor="${o.anchor || 'middle'}">${rich(label)}</text>`); return this;
  }
  // oznaka na desnem koncu krivulje / črte (v desnem robu)
  tag(q, p, label, cls = 'tc', dy = 4) {
    this.fg.push(`<text class="${cls}" x="${this.X(q) + 5}" y="${this.Y(p) + dy}" text-anchor="start">${rich(label)}</text>`); return this;
  }
  xtick(q, label) { this.xt.push({ x: this.X(q), label: String(label) }); return this; }
  ytick(p, label) { this.yt.push({ y: this.Y(p), label: String(label) }); return this; }
  legend(cls, text) { this.leg.push({ cls, text }); return this; }

  svg() {
    const W = this.W, x0 = this.X(this.qmin), y0 = this.Y(this.pmin), xEnd = W - this.mr + 14, yTop = this.mt - 6;
    const out = [];
    out.push(`<defs><marker id="ixArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="arh"/></marker></defs>`);
    out.push(...this.bg, ...this.mid);
    if (!this.noAxes) {
      out.push(`<line class="ax" x1="${x0}" y1="${y0}" x2="${xEnd}" y2="${y0}" marker-end="url(#ixArr)"/>`);
      out.push(`<line class="ax" x1="${x0}" y1="${y0}" x2="${x0}" y2="${yTop}" marker-end="url(#ixArr)"/>`);
      if (this.pmin > 0) out.push(`<path class="ax" d="M${x0 - 5},${y0 - 9} l10,-4 M${x0 - 5},${y0 - 14} l10,-4"/>`);
      if (plain(this.yl).length > 2) out.push(`<text class="t" x="${x0 + 7}" y="${yTop + 6}" text-anchor="start">${rich(this.yl)}</text>`);
      else out.push(`<text class="t" x="${x0 - 6}" y="${yTop + 4}" text-anchor="end">${rich(this.yl)}</text>`);
    }
    // x oznake: izogni se prekrivanju (2. vrsta)
    let extra = 0;
    const xs = this.xt.slice().sort((a, b) => a.x - b.x); const lastEnd = [-1e9, -1e9];
    xs.forEach((t) => {
      const w = plain(t.label).length * 6.2 + 6; let row = 0;
      if (t.x - w / 2 < lastEnd[0]) row = 1;
      if (row === 1 && t.x - w / 2 < lastEnd[1]) row = 0;
      lastEnd[row] = t.x + w / 2; if (row) extra = 12;
      out.push(`<line class="ax" x1="${t.x}" y1="${y0}" x2="${t.x}" y2="${y0 + 3}"/><text class="t" x="${t.x}" y="${y0 + 14 + row * 12}" text-anchor="middle">${rich(t.label)}</text>`);
    });
    // y oznake: najmanj 11 px narazen
    const ys = this.yt.slice().sort((a, b) => a.y - b.y);
    for (let k = 1; k < ys.length; k++) if (ys[k].y - ys[k - 1].y < 11) ys[k].yy = (ys[k - 1].yy || ys[k - 1].y) + 11;
    ys.forEach((t) => {
      const ty = (t.yy || t.y) + 4;
      out.push(`<line class="ax" x1="${x0 - 3}" y1="${t.y}" x2="${x0}" y2="${t.y}"/><text class="t" x="${x0 - 6}" y="${ty}" text-anchor="end">${rich(t.label)}</text>`);
    });
    // oznaka osi x: kratka ob puščici, dolga pod oznakami (da se ne prekriva z njimi)
    if (!this.noAxes) {
      if (plain(this.xl).length > 2) { out.push(`<text class="t" x="${xEnd}" y="${y0 + 27 + extra}" text-anchor="end">${rich(this.xl)}</text>`); extra += 12; }
      else out.push(`<text class="t" x="${xEnd}" y="${y0 + 15}" text-anchor="end">${rich(this.xl)}</text>`);
    }
    out.push(...this.fg);
    // legenda
    let ly = this.H + extra + 4;
    this.leg.forEach((l) => {
      ly += 17;
      if (l.cls) out.push(`<rect class="${l.cls}" x="10" y="${ly - 10}" width="13" height="11" rx="2"/>`);
      out.push(`<text class="lg" x="${l.cls ? 29 : 10}" y="${ly}">${rich(l.text)}</text>`);
    });
    const H = ly + (this.leg.length ? 8 : extra);
    return `<svg viewBox="0 0 ${W} ${r1(H)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(plain(this.title || 'graf'))}">${out.join('')}</svg>`;
  }
}

/* ---------- trg: linearni Q = a + bP ---------- */
const Q = (f, P) => f[0] + f[1] * P;           // količina pri ceni
const P = (f, q) => (q - f[0]) / f[1];          // inverzna funkcija
const eq = (qd, qs) => { const p = (qs[0] - qd[0]) / (qd[1] - qs[1]); return { p, q: Q(qd, p) }; };

// samodejni razpon osi
function frame(prices, qty, o = {}) {
  const hi = Math.max(...prices), lo = Math.min(...prices), span = Math.max(hi - lo, hi * 0.08);
  let pmin = o.pmin != null ? o.pmin : Math.max(0, lo - 1.1 * span);
  if (o.pmin == null && pmin < hi * 0.45) pmin = 0;
  const pmax = o.pmax != null ? o.pmax : hi + 0.75 * span;
  const qmax = o.qmax != null ? o.qmax : Math.max(...qty) * 1.14;
  return { pmin, pmax, qmax };
}
function curves(f, qd, qs, o = {}) {
  f.fn((q) => P(qd, q), 0, f.qmax, 'cD').fn((q) => P(qs, q), 0, f.qmax, 'cS');
  // D: oznaka ob zgornjem levem začetku; S: ob zgornjem desnem koncu (desni rob je za oznake cen)
  const pTop = f.pmin + (f.pmax - f.pmin) * 0.94;
  let qD = Q(qd, pTop), pD = pTop; if (qD < 0) { qD = 0; pD = P(qd, 0); }
  f.text(qD, pD, o.dName || 'D', qD === 0 ? { cls: 'tD', anchor: 'start', dx: 6, dy: 12 } : { cls: 'tD', anchor: 'end', dx: -5, dy: 4 });
  let qS = Q(qs, pTop), pS = pTop; if (qS > f.qmax) { qS = f.qmax * 0.98; pS = P(qs, qS); }
  f.text(qS, pS, o.sName || 'S', { cls: 'tS', anchor: 'start', dx: 6, dy: 4 });
}
const lbl = (n, name) => (n == null ? name : num(n));

/* Prosta trgovina: uvoznica (P_W < P*) ali izvoznica (P_W > P*); oglišča A–E po prosojnicah 20–21. */
function trade(o) {
  const { qd, qs, pw } = o, a = eq(qd, qs), imp = pw < a.p, sym = !!o.symbolic, hide = sym || !o.values, u = o.unit ? ' ' + o.unit : '';
  const qS = Q(qs, pw), qD = Q(qd, pw);
  const fr = frame([a.p, pw, ...(o.extraP || [])], [qS, qD, a.q], o);
  const f = new Fig({ ...fr, title: imp ? 'Prosta trgovina, država uvoznica' : 'Prosta trgovina, država izvoznica' });
  const nP = o.nP || 'P*', nW = o.nW || 'P_{W}';
  if (imp) {
    // A=(0,P*), B=(0,PW), C=S pri PW, D=D pri PW, E=avtarkija
    f.area([[0, a.p], [0, pw], [qS, pw], [a.q, a.p]], 'a2 hz');
    f.area([[qS, pw], [qD, pw], [a.q, a.p]], 'a1', 'CDE', [(qS + qD + a.q) / 3, (2 * pw + a.p) / 3 + (a.p - pw) * 0.02]);
    f.hline(pw, 0, f.qmax * 0.96).tag(f.qmax * 0.96, pw, nW, 'tc');
    f.guideH(a.p, a.q).guideV(a.q, a.p).guideV(qS, pw).guideV(qD, pw);
    curves(f, qd, qs);
    f.pt(0, a.p, 'A', 9, -5).pt(0, pw, 'B', 9, 14).pt(qS, pw, 'C', -4, 14).pt(qD, pw, 'D', 6, 14).pt(a.q, a.p, 'E', 0, -8);
    f.ytick(a.p, sym ? nP : num(a.p)).ytick(pw, sym ? nW : num(pw));
    f.xtick(qS, sym ? 'q_{1}' : num(qS)).xtick(a.q, sym ? 'q*' : num(a.q)).xtick(qD, sym ? 'q_{2}' : num(qD));
    const cs = (a.p - pw) * (a.q + qD) / 2, ps = (a.p - pw) * (a.q + qS) / 2, nb = cs - ps;
    f.legend('sw12', `ABDE = rast potrošnikovega presežka${hide ? '' : ' = ' + sgn(cs) + u}`);
    f.legend('a2 hz', `ABCE = padec proizvajalčevega presežka${hide ? '' : ' = −' + num(ps) + u}`);
    f.legend('a1', `CDE = neto korist države${hide ? '' : ' = ' + sgn(nb) + u}`);
    f.legend(null, `uvoz = CD = ${hide ? 'q_{2} − q_{1}' : num(qD) + ' − ' + num(qS) + ' = ' + num(qD - qS)}`);
  } else {
    // A=(0,PW), B=D pri PW, C=S pri PW, D=(0,P*), E=avtarkija
    f.area([[0, pw], [qD, pw], [a.q, a.p], [0, a.p]], 'a2 hz');
    f.area([[qD, pw], [qS, pw], [a.q, a.p]], 'a1', 'BEC', [(qD + qS + a.q) / 3, (2 * pw + a.p) / 3]);
    f.hline(pw, 0, f.qmax * 0.96).tag(f.qmax * 0.96, pw, nW, 'tc');
    f.guideH(a.p, a.q).guideV(a.q, a.p).guideV(qS, pw).guideV(qD, pw);
    curves(f, qd, qs);
    f.pt(0, pw, 'A', 9, -5).pt(qD, pw, 'B', -4, -7).pt(qS, pw, 'C', 4, -7).pt(0, a.p, 'D', 9, 14).pt(a.q, a.p, 'E', 0, 15);
    f.ytick(a.p, sym ? nP : num(a.p)).ytick(pw, sym ? nW : num(pw));
    f.xtick(qD, sym ? 'q_{D}' : num(qD)).xtick(a.q, sym ? 'q*' : num(a.q)).xtick(qS, sym ? 'q_{S}' : num(qS));
    const cs = (pw - a.p) * (a.q + qD) / 2, ps = (pw - a.p) * (a.q + qS) / 2;
    f.legend('a2 hz', `ABED = padec potrošnikovega presežka${hide ? '' : ' = −' + num(cs) + u}`);
    f.legend('sw12', `ACED = rast proizvajalčevega presežka${hide ? '' : ' = ' + sgn(ps) + u}`);
    f.legend('a1', `BEC = neto korist države${hide ? '' : ' = ' + sgn(ps - cs) + u}`);
    f.legend(null, `izvoz = BC = ${hide ? 'q_{S} − q_{D}' : num(qS) + ' − ' + num(qD) + ' = ' + num(qS - qD)}`);
  }
  return f.svg();
}

/* Carina: majhna država (ploskve A, B, C, D) ali velika (+ E, cena na meji pade na pb). */
function tariff(o) {
  const { qd, qs, pw, pt } = o, pb = o.pb != null ? o.pb : pw, large = pb < pw, sym = !!o.symbolic, hide = sym || !o.values, u = o.unit ? ' ' + o.unit : '';
  const a = eq(qd, qs), q1 = Q(qs, pw), q2 = Q(qs, pt), q3 = Q(qd, pt), q4 = Q(qd, pw);
  const fr = frame([pt, pw, pb, a.p], [q4, q1, a.q], o);
  const f = new Fig({ ...fr, title: large ? 'Carina velike države' : 'Carina majhne države' });
  const neutral = !!o.neutral;
  f.area([[0, pw], [q1, pw], [q2, pt], [0, pt]], neutral ? 'a0' : 'a2', 'A', [Math.min(q1, q2) * 0.45, (pw + pt) / 2]);
  f.area([[q1, pw], [q2, pw], [q2, pt]], neutral ? 'a0' : 'a5', 'B', [q2 - (q2 - q1) * 0.3, pw + (pt - pw) * 0.3]);
  f.rect(q2, pw, q3, pt, neutral ? 'a0' : 'a3', 'C');
  f.area([[q3, pt], [q3, pw], [q4, pw]], neutral ? 'a0' : 'a5', 'D', [q3 + (q4 - q3) * 0.3, pw + (pt - pw) * 0.3]);
  if (large) f.rect(q2, pb, q3, pw, neutral ? 'a0' : 'a4', 'E');
  f.hline(pt, 0, f.qmax * 0.96).tag(f.qmax * 0.96, pt, o.nT || (large ? 'P′+T' : 'P_{FT}+T'));
  f.hline(pw, 0, f.qmax * 0.96, 'pl dsh').tag(f.qmax * 0.96, pw, o.nW || 'P_{FT}');
  if (large) f.hline(pb, 0, f.qmax * 0.96, 'pl dsh').tag(f.qmax * 0.96, pb, 'P′');
  [q1, q4].forEach((q) => f.guideV(q, pw)); [q2, q3].forEach((q) => f.guideV(q, pt));
  curves(f, qd, qs);
  f.ytick(pt, sym ? (large ? 'P′+T' : 'P_{FT}+T') : num(pt)).ytick(pw, sym ? 'P_{FT}' : num(pw));
  if (large) f.ytick(pb, sym ? 'P′' : num(pb));
  [[q1, 'q_{1}'], [q2, 'q_{2}'], [q3, 'q_{3}'], [q4, 'q_{4}']].forEach(([q, n]) => f.xtick(q, sym ? n : num(q)));
  if (!neutral) {
    const A = (pt - pw) * (q1 + q2) / 2, B = (pt - pw) * (q2 - q1) / 2, C = (pt - pw) * (q3 - q2), D = (pt - pw) * (q4 - q3) / 2, E = (pw - pb) * (q3 - q2);
    const v = (x) => (hide ? '' : ' = ' + num(x) + u);
    f.legend('a2', `A: k proizvajalcem (ΔPrP = +A)${v(A)}`);
    f.legend('a5', `B: proizvodna izguba, D: potrošna izguba${hide ? '' : ' (' + num(B) + ' + ' + num(D) + ')'}`);
    f.legend('a3', `C: carinski prihodek od domačih potrošnikov${v(C)}`);
    if (large) f.legend('a4', `E: carino plačajo tuji izvozniki${v(E)}`);
    f.legend(null, `ΔPP = −(A + B + C + D)${hide ? '' : ' = −' + num(A + B + C + D) + u}`);
    f.legend(null, large ? `ΔW = E − (B + D)${hide ? '' : ' = ' + sgn(E - B - D) + u}` : `ΔW = −(B + D)${hide ? '' : ' = −' + num(B + D) + u}`);
  } else {
  }
  return f.svg();
}

/* Preferencialna liberalizacija majhne države: cena pade s p0 (pred, s carino) na p1 (cena partnerice).
   pw = cena na meji pred integracijo, če je partnerica manj učinkovita (ploskev G). */
function pref(o) {
  const { qd, qs, p0, p1 } = o, pw = o.pw, worse = pw != null && pw < p1, sym = !!o.symbolic, hide = sym || !o.values, u = o.unit ? ' ' + o.unit : '';
  const q1 = Q(qs, p1), q2 = Q(qs, p0), q3 = Q(qd, p0), q4 = Q(qd, p1), a = eq(qd, qs);
  const fr = frame([p0, p1, ...(worse ? [pw] : []), a.p], [q4, q1, a.q], o);
  const f = new Fig({ ...fr, title: worse ? 'Integracija z manj učinkovito partnerico' : 'Integracija z učinkovitejšo partnerico' });
  f.area([[0, p1], [q1, p1], [q2, p0], [0, p0]], 'a2', 'A', [Math.min(q1, q2) * 0.45, (p0 + p1) / 2]);
  f.area([[q1, p1], [q2, p1], [q2, p0]], 'a1', 'B', [q2 - (q2 - q1) * 0.3, p1 + (p0 - p1) * 0.3]);
  f.rect(q2, p1, q3, p0, 'a3', 'C');
  f.area([[q3, p0], [q3, p1], [q4, p1]], 'a1', 'D', [q3 + (q4 - q3) * 0.3, p1 + (p0 - p1) * 0.3]);
  if (worse) f.rect(q2, pw, q3, p1, 'a5', 'G');
  const nm = o.names || {};
  const n0 = nm.p0 || (worse ? 'P_{W}+T' : 'P_{P}+T'), n1 = nm.p1 || 'P_{P}', nw = nm.pw || 'P_{W}';
  f.hline(p0, 0, f.qmax * 0.96).tag(f.qmax * 0.96, p0, n0);
  f.hline(p1, 0, f.qmax * 0.96).tag(f.qmax * 0.96, p1, n1);
  if (worse) f.hline(pw, 0, f.qmax * 0.96, 'pl dsh').tag(f.qmax * 0.96, pw, nw);
  [q1, q4].forEach((q) => f.guideV(q, p1)); [q2, q3].forEach((q) => f.guideV(q, p0));
  curves(f, qd, qs);
  f.ytick(p0, sym ? n0 : num(p0)).ytick(p1, sym ? n1 : num(p1)); if (worse) f.ytick(pw, sym ? nw : num(pw));
  [[q1, 'q_{1}'], [q2, 'q_{2}'], [q3, 'q_{3}'], [q4, 'q_{4}']].forEach(([q, n]) => f.xtick(q, sym ? n : num(q)));
  const d = p0 - p1, A = d * (q1 + q2) / 2, B = d * (q2 - q1) / 2, C = d * (q3 - q2), D = d * (q4 - q3) / 2, G = worse ? (p1 - pw) * (q3 - q2) : 0;
  const v = (x) => (hide ? '' : ' = ' + num(x) + u);
  f.legend('a2', `A: od proizvajalcev k potrošnikom (ΔPrP = −A)${v(A)}`);
  f.legend('a1', `B + D: ustvarjanje trgovine${hide ? '' : ' = ' + num(B) + ' + ' + num(D) + ' = ' + num(B + D) + u}`);
  f.legend('a3', `C: izgubljen carinski prihodek → potrošnikom${v(C)}`);
  if (worse) f.legend('a5', `G: preusmerjanje (višja cena na meji)${v(G)}`);
  f.legend(null, worse ? `ΔW = (B + D) − G${hide ? '' : ' = ' + sgn(B + D - G) + u}` : `ΔW = B + D${hide ? '' : ' = ' + sgn(B + D) + u}`);
  return f.svg();
}

/* Osnovni trg: potrošnikov in proizvajalčev presežek. */
function surplus(o) {
  const { qd, qs } = o, a = eq(qd, qs), sym = !!o.symbolic, hide = sym || !o.values, u = o.unit ? ' ' + o.unit : '';
  const pD = P(qd, 0), pS = P(qs, 0);
  const f = new Fig({ pmin: 0, pmax: pD * 1.12, qmax: Math.max(Q(qd, 0), a.q) * 1.1, title: 'Potrošnikov in proizvajalčev presežek' });
  f.area([[0, pD], [0, a.p], [a.q, a.p]], 'a1', sym ? 'CS' : 'CS', [a.q * 0.3, a.p + (pD - a.p) * 0.3]);
  f.area([[0, a.p], [0, Math.max(pS, 0)], [a.q, a.p]], 'a2', 'PS', [a.q * 0.3, a.p - (a.p - Math.max(pS, 0)) * 0.3]);
  f.guideH(a.p, a.q).guideV(a.q, a.p); curves(f, qd, qs); f.dot(a.q, a.p);
  f.ytick(pD, sym ? 'a' : num(pD)).ytick(a.p, sym ? 'P*' : num(a.p)); if (pS > 0) f.ytick(pS, sym ? 'c' : num(pS));
  f.xtick(a.q, sym ? 'Q*' : num(a.q));
  f.legend('a1', 'CS = trikotnik pod D in nad ceno = ½ · (izsek D − P*) · Q*');
  f.legend('a2', 'PS = trikotnik nad S in pod ceno = ½ · (P* − izsek S) · Q*');
  return f.svg();
}


/* ===================== MEHANIKA (statika): nosilec, diagram prostega telesa, paličje =====================
   Lastne risbe v istih razredih kot ostali grafi (.ix-fig v predlogi), zato sledijo svetli/temni temi:
   obremenitve = terra (cS/tS), reakcije = teal (cD/tD), telo in podpore = ink (a0, pl), kote in mere = ink2 (t, gd, ax).
   Vsak generator ima tudi računski del (beamReactions, trussSolve), da preveri.py / skripta ponovno izračuna iste številke,
   kot so na sliki. Enote: dolžine v m, sile v kN, momenti v kNm (oznake enot se lahko spremenijo z o.uF, o.uM, o.uL).
   Kot sile: v stopinjah od +x v nasprotni smeri urinega kazalca (−90 = navpično navzdol, 90 = navzgor). */
const D2R = Math.PI / 180;
function bounds() {
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  b.add = (x, y) => { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); return b; };
  b.text = (x, y, label, anchor) => { const w = plain(label).length * 6.4 + 4; const xs = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2; b.add(xs, y - 12); b.add(xs + w, y + 4); return b; };
  return b;
}
function svgWrap(parts, b, title, pad = 8, minW = 340) {
  // najmanjša širina: slika se v aplikaciji raztegne na širino kartice, majhna risba bi imela prevelike napise
  const ex = Math.max(0, minW - (b.x1 - b.x0 + 2 * pad)) / 2;
  const x = r1(b.x0 - pad - ex), y = r1(b.y0 - pad), w = r1(b.x1 - b.x0 + 2 * pad + 2 * ex), h = r1(b.y1 - b.y0 + 2 * pad);
  return `<svg viewBox="${x} ${y} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(plain(title || 'slika'))}">${parts.join('')}</svg>`;
}
// puščica od (x0,y0) do konice (x1,y1) v zaslonskih koordinatah; kind: F = obremenitev, R = reakcija, G = ostalo
const ARW = { F: ['cS', 'tS'], R: ['cD', 'tD'], G: ['c3', 'dt'] };
function arrowPx(x0, y0, x1, y1, kind = 'F', sw) {
  const [lc, hc] = ARW[kind] || ARW.F, a = Math.atan2(y1 - y0, x1 - x0), hs = 8;
  const ex = x1 - (hs - 1) * Math.cos(a), ey = y1 - (hs - 1) * Math.sin(a);
  const h1 = a + Math.PI - 0.4, h2 = a + Math.PI + 0.4;
  return `<line class="${lc}"${sw ? ` style="stroke-width:${sw}"` : ''} x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(ex)}" y2="${r1(ey)}"/>` +
    `<polygon class="${hc}" points="${r1(x1)},${r1(y1)} ${r1(x1 + hs * Math.cos(h1))},${r1(y1 + hs * Math.sin(h1))} ${r1(x1 + hs * Math.cos(h2))},${r1(y1 + hs * Math.sin(h2))}"/>`;
}
/* oznaka kota med vodoravnico in premico iz (ox,oy) v smeri (ux,uy) (zaslon, enotski vektor): črtkana vodoravnica, lok, »30°« */
function angleMark(ox, oy, ux, uy, b, r = 22) {
  const hx = ux >= 0 ? 1 : -1, ref = Math.atan2(Math.abs(uy), Math.abs(ux)) / D2R;
  const sx = ox + hx * r, ex = ox + ux * r, ey = oy + uy * r;
  const sweep = (hx > 0) === (uy < 0) ? 0 : 1;
  const mid = Math.atan2(uy / 2, (hx + ux) / 2), tx = ox + Math.cos(mid) * (r + 12), ty = oy + Math.sin(mid) * (r + 12) + 4;
  if (b) b.text(tx, ty, num(ref) + '°').add(ox + hx * (r + 12), oy);
  return `<line class="gd" x1="${r1(ox)}" y1="${r1(oy)}" x2="${r1(ox + hx * (r + 12))}" y2="${r1(oy)}"/>` +
    `<path class="gd" style="fill:none;opacity:1" d="M${r1(sx)},${r1(oy)} A${r} ${r} 0 0 ${sweep} ${r1(ex)},${r1(ey)}"/>` + txt(tx, ty, num(ref) + '°', 't');
}
const txt = (x, y, label, cls = 't', anchor = 'middle') => `<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${rich(label)}</text>`;
// moment (krožna puščica) okoli (cx,cy); ccw = v nasprotni smeri urinega kazalca (pozitiven)
function momentPx(cx, cy, r, ccw, kind = 'F') {
  const [lc, hc] = ARW[kind] || ARW.F;
  const a0 = ccw ? 200 : -20, a1 = ccw ? -20 : 200;   // stopinje, zaslon: y navzdol
  const P = (deg) => [cx + r * Math.cos(deg * D2R), cy - r * Math.sin(deg * D2R)];
  const [sx, sy] = P(a0), [ex, ey] = P(a1);
  const tang = ccw ? (a1 - 90) * D2R : (a1 + 90) * D2R;   // smer gibanja v konici (matematično)
  const dx = Math.cos(tang), dy = -Math.sin(tang), hs = 8;
  const h1 = Math.atan2(dy, dx) + Math.PI - 0.4, h2 = Math.atan2(dy, dx) + Math.PI + 0.4;
  return `<path class="${lc}" d="M${r1(sx)},${r1(sy)} A${r} ${r} 0 1 ${ccw ? 0 : 1} ${r1(ex)},${r1(ey)}"/>` +
    `<polygon class="${hc}" points="${r1(ex)},${r1(ey)} ${r1(ex + hs * Math.cos(h1))},${r1(ey + hs * Math.sin(h1))} ${r1(ex + hs * Math.cos(h2))},${r1(ey + hs * Math.sin(h2))}"/>`;
}
// podpore v zaslonskih koordinatah, (x,y) = točka nosilca/vozlišča; nepomična (pin), pomična (roller), vpetje (fixed, side = -1 levo / 1 desno)
function supportPx(x, y, type, b, side) {
  const out = [];
  if (type === 'fixed') {
    const wx = x + (side || -1) * 0, h = 26;
    out.push(`<line class="pl" style="stroke-width:2.4" x1="${r1(wx)}" y1="${r1(y - h)}" x2="${r1(wx)}" y2="${r1(y + h)}"/>`);
    for (let k = -h; k < h; k += 7) out.push(`<line class="gd" x1="${r1(wx)}" y1="${r1(y + k + 7)}" x2="${r1(wx + (side || -1) * 7)}" y2="${r1(y + k)}"/>`);
    b.add(wx + (side || -1) * 9, y - h).add(wx, y + h);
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

/* Komponente obremenitev nosilca (vse v kN, x v m od levega konca). Zvezna obremenitev q: q0 -> q1 (kN/m, navzdol pozitivno). */
function beamLoads(o) {
  const pts = [];   // { x, fx, fy, m }
  (o.loads || []).forEach((l) => {
    if (l.type === 'q') {
      const q0 = l.q0 != null ? l.q0 : l.q, q1 = l.q1 != null ? l.q1 : l.q, len = l.x1 - l.x0, R = (q0 + q1) / 2 * len;
      const xc = q0 + q1 === 0 ? (l.x0 + l.x1) / 2 : l.x0 + len * (q0 + 2 * q1) / (3 * (q0 + q1));
      pts.push({ x: xc, fx: 0, fy: -R, m: 0 });
    } else if (l.type === 'M') pts.push({ x: l.x, fx: 0, fy: 0, m: l.M });
    else { const a = (l.angle == null ? -90 : l.angle) * D2R; pts.push({ x: l.x, fx: l.F * Math.cos(a), fy: l.F * Math.sin(a), m: 0 }); }
  });
  return pts;
}
/* Reakcije statično določenega nosilca: prostoležeč (pin + roller) ali konzola (fixed). Pozitivno: x desno, y gor, M v nasprotni smeri urinega kazalca.
   Vrne { [ime podpore]: { x, y, M? } }. */
const cl = (v) => (Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e9) / 1e9);
function beamReactions(o) {
  const sup = o.supports || [], pts = beamLoads(o);
  const sFx = pts.reduce((s, p) => s + p.fx, 0), sFy = pts.reduce((s, p) => s + p.fy, 0);
  const fixed = sup.find((s) => s.type === 'fixed');
  if (fixed && sup.length === 1) {
    const a = fixed.x, Mo = pts.reduce((s, p) => s + p.fy * (p.x - a) + p.m, 0);
    return { [fixed.name || 'A']: { x: cl(-sFx), y: cl(-sFy), M: cl(-Mo) } };
  }
  const pin = sup.find((s) => s.type === 'pin'), rol = sup.find((s) => s.type === 'roller');
  if (!pin || !rol || sup.length !== 2) throw new Error('beamReactions: podprti so samo prostoležeč nosilec (pin + roller) in konzola (fixed)');
  const Ma = pts.reduce((s, p) => s + p.fy * (p.x - pin.x) + p.m, 0);
  const By = -Ma / (rol.x - pin.x), Ay = -sFy - By;
  return { [pin.name || 'A']: { x: cl(-sFx), y: cl(Ay) }, [rol.name || 'B']: { x: 0, y: cl(By) } };
}
/* Nosilec: o = { L, supports: [{ name, x, type: 'pin'|'roller'|'fixed' }], loads: [{ type: 'F', x, F, angle?, label? } | { type: 'q', x0, x1, q | q0,q1, label? } | { type: 'M', x, M, label? }],
   reactions: 'values' | 'symbols' | false (privzeto false: slika naloge brez rešitve), dims: true, w: 360, title }.
   Oznake brez label: F z vrednostjo (»12 kN«), q (»4 kN/m«), M (»6 kNm«). */
function beam(o) {
  const uF = o.uF || 'kN', uM = o.uM || 'kNm', uL = o.uL || 'm';
  const W = o.w || 360, L = o.L, x0 = 40, s = (W - 80) / L, yb = 0, th = 9;
  const X = (x) => x0 + x * s;
  const b = bounds(), parts = [];
  b.add(X(0), yb - th / 2).add(X(L), yb + th / 2);
  // zvezne obremenitve (nad nosilcem)
  const qs = (o.loads || []).filter((l) => l.type === 'q');
  const qmax = Math.max(1e-9, ...qs.map((l) => Math.max(l.q0 != null ? l.q0 : l.q, l.q1 != null ? l.q1 : l.q)));
  const top = yb - th / 2 - 2;
  qs.forEach((l) => {
    const q0 = l.q0 != null ? l.q0 : l.q, q1 = l.q1 != null ? l.q1 : l.q, a = X(l.x0), c = X(l.x1);
    /* trikotna obremenitev (en konec 0): višina sorazmerna s q, da se lik na ničelnem koncu res spusti do nosilca (prej je bil videti kot trapez) */
    const qEnd = Math.max(q0, q1), tri = Math.min(q0, q1) === 0 && qEnd > 0, hEnd = 12 + 26 * qEnd / qmax;
    const qH = (q) => (tri ? hEnd * q / qEnd : 12 + 26 * q / qmax), hMin = tri ? 7 : 12;
    parts.push(`<polygon class="a2" points="${r1(a)},${r1(top)} ${r1(a)},${r1(top - qH(q0))} ${r1(c)},${r1(top - qH(q1))} ${r1(c)},${r1(top)}"/>`);
    const n = Math.max(2, Math.round((c - a) / 22));
    for (let k = 0; k <= n; k++) { const xx = a + (c - a) * k / n, qq = q0 + (q1 - q0) * k / n; if (qH(qq) > hMin) parts.push(arrowPx(xx, top - qH(qq), xx, top, 'F', 1.3)); }
    parts.push(`<line class="cS" style="stroke-width:1.5" x1="${r1(a)}" y1="${r1(top - qH(q0))}" x2="${r1(c)}" y2="${r1(top - qH(q1))}"/>`);
    const lab = l.label || (q0 === q1 ? num(q0) + ' ' + uF + '/' + uL : num(Math.max(q0, q1)) + ' ' + uF + '/' + uL);
    const ly = top - Math.max(qH(q0), qH(q1)) - 6;
    parts.push(txt((a + c) / 2, ly, lab, 'tS')); b.text((a + c) / 2, ly, lab);
  });
  // nosilec
  parts.push(`<rect class="a0" x="${r1(X(0))}" y="${r1(yb - th / 2)}" width="${r1(L * s)}" height="${th}" rx="1.5"/>`);
  parts.push(`<rect class="pl" style="fill:none" x="${r1(X(0))}" y="${r1(yb - th / 2)}" width="${r1(L * s)}" height="${th}" rx="1.5"/>`);
  // točkovne sile in momenti
  (o.loads || []).forEach((l) => {
    if (l.type === 'F' || l.type == null) {
      const a = (l.angle == null ? -90 : l.angle) * D2R, len = 46, dx = Math.cos(a), dy = -Math.sin(a);   // zaslon: y navzdol
      const tipY = dy > 0 ? top : yb + th / 2 + 2, tipX = X(l.x);
      const tx0 = tipX - dx * len, ty0 = tipY - dy * len;
      parts.push(arrowPx(tx0, ty0, tipX, tipY, 'F'));
      const lab = l.label || num(l.F) + ' ' + uF, lx = tx0 + (dx > 0.3 ? -4 : dx < -0.3 ? 4 : 0), ly = ty0 + (dy > 0 ? -6 : 14);
      const an = dx > 0.3 ? 'end' : dx < -0.3 ? 'start' : 'middle';
      parts.push(txt(lx, ly, lab, 'tS', an)); b.text(lx, ly, lab, an).add(tx0, ty0);
      if (Math.abs(dx) > 0.02 && Math.abs(dy) > 0.02) parts.push(angleMark(tipX, tipY, -dx, -dy, b));   // poševna sila: kot do osi nosilca
    } else if (l.type === 'M') {
      parts.push(momentPx(X(l.x), yb, 16, l.M > 0, 'F'));
      const lab = l.label || num(Math.abs(l.M)) + ' ' + uM;
      parts.push(txt(X(l.x), yb - 24, lab, 'tS')); b.text(X(l.x), yb - 24, lab).add(X(l.x) - 18, yb - 18).add(X(l.x) + 18, yb + 18);
    }
  });
  // podpore
  (o.supports || []).forEach((sp) => {
    const side = sp.x <= 1e-9 ? -1 : 1;
    parts.push(supportPx(X(sp.x), sp.type === 'fixed' ? yb : yb + th / 2, sp.type, b, side));
    const nx = sp.type === 'fixed' ? X(sp.x) + side * 4 : X(sp.x) + (sp.x <= 1e-9 ? -15 : sp.x >= L - 1e-9 ? 15 : -15);
    const ny = sp.type === 'fixed' ? yb - 34 : yb - th / 2 - 6;
    parts.push(txt(nx, ny, sp.name || 'A', 'tl', 'middle')); b.text(nx, ny, sp.name || 'A');
  });
  // reakcije
  if (o.reactions) {
    const R = beamReactions(o), sym = o.reactions === 'symbols';
    (o.supports || []).forEach((sp) => {
      const r = R[sp.name || 'A'], n = sp.name || 'A', baseY = yb + th / 2 + (sp.type === 'roller' ? 30 : sp.type === 'pin' ? 22 : 0);
      if (!r) return;
      const inw = sp.x <= 1e-9 ? 1 : -1;   // smer od podpore proti notranjosti nosilca
      const anc = inw > 0 ? 'start' : 'end';
      if (Math.abs(r.y) > 1e-9 || sym) {
        const up = sym || r.y > 0, len = 34;
        if (sp.type !== 'fixed') {
          const x = X(sp.x) + 14 * inw;
          parts.push(arrowPx(x, up ? baseY + len : baseY, x, up ? baseY : baseY + len, 'R'));
          const lab = n + '_{y}' + (sym ? '' : ' = ' + num(Math.abs(r.y)) + ' ' + uF);
          parts.push(txt(x + 6 * inw, baseY + len, lab, 'tD', anc)); b.text(x + 6 * inw, baseY + len, lab, anc).add(x, baseY + len);
        } else {   // vpetje: navpična reakcija tik ob steni, pod nosilcem
          const x = X(sp.x) + 12 * inw, yy = yb + th / 2;
          parts.push(arrowPx(x, up ? yy + 44 : yy, x, up ? yy : yy + 44, 'R'));
          const lab = n + '_{y}' + (sym ? '' : ' = ' + num(Math.abs(r.y)) + ' ' + uF);
          parts.push(txt(x + 6 * inw, yy + 50, lab, 'tD', anc)); b.text(x + 6 * inw, yy + 50, lab, anc).add(x, yy + 44);
        }
      }
      if (sp.type !== 'roller' && (Math.abs(r.x) > 1e-9 || (sym && (o.symbolsAx || sp.type === 'fixed')))) {
        const right = sym || r.x > 0, len = 32;
        // nepomična podpora: pod podporo; vpetje: pod nosilcem, desno od navpične reakcije
        const y = sp.type === 'fixed' ? yb + th / 2 + 24 : baseY + 12, xa = sp.type === 'fixed' ? X(sp.x) + 22 * inw : X(sp.x) - 16 * inw;
        const xb = xa + (sp.type === 'fixed' ? len * inw : -len * inw), lo = Math.min(xa, xb), hi = Math.max(xa, xb);
        parts.push(arrowPx(right ? lo : hi, y, right ? hi : lo, y, 'R'));
        const lab = n + '_{x}' + (sym ? '' : ' = ' + num(Math.abs(r.x)) + ' ' + uF);
        const lx = sp.type === 'fixed' ? (inw > 0 ? hi + 4 : lo - 4) : (inw > 0 ? lo - 4 : hi + 4), la = sp.type === 'fixed' ? anc : (inw > 0 ? 'end' : 'start');
        parts.push(txt(lx, y + 4, lab, 'tD', la)); b.text(lx, y + 4, lab, la).add(lo, y);
      }
      if (sp.type === 'fixed' && (sym || Math.abs(r.M) > 1e-9)) {   // moment vpetja: lok okoli stika s steno, nad nosilcem
        const x = X(sp.x) + 20 * inw;
        parts.push(momentPx(x, yb, 14, sym || r.M > 0, 'R'));
        const lab = 'M_{' + n + '}' + (sym ? '' : ' = ' + num(Math.abs(r.M)) + ' ' + uM);
        parts.push(txt(x + 18 * inw, yb - 18, lab, 'tD', anc)); b.text(x + 18 * inw, yb - 18, lab, anc).add(x - 16, yb - 16).add(x + 16, yb + 16);
      }
    });
  }
  // mere
  if (o.dims !== false) {
    const xs = new Set([0, L]);
    (o.supports || []).forEach((sp) => xs.add(sp.x));
    (o.loads || []).forEach((l) => { if (l.type === 'q') { xs.add(l.x0); xs.add(l.x1); } else xs.add(l.x); });
    const v = [...xs].map((x) => Math.round(x * 1000) / 1000).sort((p, q) => p - q).filter((x, i, a) => i === 0 || x - a[i - 1] > 1e-6);
    const dy = Math.max(b.y1, yb + 44) + 14;
    parts.push(`<line class="ax" x1="${r1(X(v[0]))}" y1="${r1(dy)}" x2="${r1(X(v[v.length - 1]))}" y2="${r1(dy)}"/>`);
    v.forEach((x) => parts.push(`<line class="ax" x1="${r1(X(x))}" y1="${r1(dy - 5)}" x2="${r1(X(x))}" y2="${r1(dy + 5)}"/>`));
    for (let k = 1; k < v.length; k++) { const lab = num(v[k] - v[k - 1]) + ' ' + uL; parts.push(txt((X(v[k]) + X(v[k - 1])) / 2, dy - 4, lab, 't')); }
    b.add(X(0), dy + 6);
  }
  return svgWrap(parts, b, o.title || 'Nosilec');
}

/* Diagram prostega telesa: o = { body: 'box' | 'circle' | 'dot', size: 46, forces: [{ F?, angle, at?: [dx,dy] (px od središča), label, kind?: 'F'|'R', toward?: true, len? }],
   angles: true (lok kota od vodoravnice), axes: true, title }. toward: puščica kaže v telo (npr. normalna sila), sicer iz njega. */
function fbd(o) {
  const b = bounds(), parts = [], S = o.size || 46, cx = 0, cy = 0;
  if (o.body === 'circle') parts.push(`<circle class="a0" cx="0" cy="0" r="${S / 2}"/><circle class="pl" style="fill:none" cx="0" cy="0" r="${S / 2}"/>`);
  else if (o.body === 'dot') parts.push(`<circle class="dt" cx="0" cy="0" r="4"/>`);
  else parts.push(`<rect class="a0" x="${-S / 2}" y="${-S / 2}" width="${S}" height="${S}" rx="3"/><rect class="pl" style="fill:none" x="${-S / 2}" y="${-S / 2}" width="${S}" height="${S}" rx="3"/>`);
  b.add(-S / 2, -S / 2).add(S / 2, S / 2);
  const Fmax = Math.max(1e-9, ...(o.forces || []).map((f) => f.F || 0));
  (o.forces || []).forEach((f) => {
    const a = f.angle * D2R, dx = Math.cos(a), dy = -Math.sin(a);
    const [ax, ay] = f.at || (o.body === 'dot' ? [0, 0] : [0, 0]);
    const len = f.len || (o.scaled && f.F ? 30 + 40 * f.F / Fmax : 62);
    const edge = o.body === 'dot' ? 5 : 0;
    let x0, y0, x1, y1;
    if (f.toward) { x1 = ax - dx * edge; y1 = ay - dy * edge; x0 = x1 - dx * len; y0 = y1 - dy * len; }
    else { x0 = ax + dx * edge; y0 = ay + dy * edge; x1 = x0 + dx * len; y1 = y0 + dy * len; }
    parts.push(arrowPx(x0, y0, x1, y1, f.kind || 'F'));
    b.add(x0, y0).add(x1, y1);
    const far = f.toward ? [x0, y0] : [x1, y1];
    const an = dx > 0.35 ? 'start' : dx < -0.35 ? 'end' : 'middle';
    const lx = far[0] + dx * 6, ly = far[1] + dy * 6 + (dy > 0.35 ? 10 : dy < -0.35 ? -2 : 4);
    const lab = f.label || (f.F != null ? num(f.F) + ' ' + (o.uF || 'N') : 'F');
    parts.push(txt(lx, ly, lab, f.kind === 'R' ? 'tD' : 'tS', an)); b.text(lx, ly, lab, an);
    if (o.angles !== false && Math.abs(dx) > 0.02 && Math.abs(dy) > 0.02) {   // kot od vodoravnice: pri puščici iz telesa ob začetku, pri puščici v telo ob konici
      if (f.toward) parts.push(angleMark(x1, y1, -dx, -dy, b)); else parts.push(angleMark(x0 + dx * 14, y0 + dy * 14, dx, dy, b, 26));
    }
  });
  if (o.axes !== false) {
    const ox = b.x0 - 4, oy = b.y1 + 2;
    parts.push(arrowPx(ox, oy, ox + 30, oy, 'G', 1.2), arrowPx(ox, oy, ox, oy - 30, 'G', 1.2), txt(ox + 34, oy + 4, 'x', 't', 'start'), txt(ox, oy - 34, 'y', 't'));
    b.add(ox - 4, oy + 4).add(ox + 40, oy - 44);
  }
  return svgWrap(parts, b, o.title || 'Diagram prostega telesa');
}

/* Ravninsko paličje, metoda vozlišč z linearnim sistemom (2 enačbi na vozlišče). nodes: { A: [x, y] } v m (y gor),
   members: [['A','B'], ...], supports: { A: 'pin', B: 'roller' } (roller = navpična reakcija), loads: [{ node, F, angle? (−90) }].
   Vrne { members: { 'A-B': N } (natezna > 0, tlačna < 0), reactions: { A: { x, y }, B: { x: 0, y } } }; napaka, če ni statično določeno. */
function trussSolve(o) {
  const names = Object.keys(o.nodes), idx = Object.fromEntries(names.map((n, i) => [n, i]));
  const unk = [];   // { kind: 'm', i } | { kind: 'r', node, dir: 'x'|'y' }
  o.members.forEach((m, i) => unk.push({ kind: 'm', i }));
  Object.entries(o.supports || {}).forEach(([n, t]) => { if (t === 'pin') unk.push({ kind: 'r', node: n, dir: 'x' }); unk.push({ kind: 'r', node: n, dir: 'y' }); });
  const neq = 2 * names.length;
  if (unk.length !== neq) throw new Error(`trussSolve: ${unk.length} neznank, ${neq} enačb (paličje ni statično določeno)`);
  const A = Array.from({ length: neq }, () => new Array(neq + 1).fill(0));
  unk.forEach((u, j) => {
    if (u.kind === 'm') {
      const [p, q] = o.members[u.i], P = o.nodes[p], Q = o.nodes[q], len = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
      const ex = (Q[0] - P[0]) / len, ey = (Q[1] - P[1]) / len;   // natezna sila vleče vozlišče p proti q
      A[2 * idx[p]][j] += ex; A[2 * idx[p] + 1][j] += ey; A[2 * idx[q]][j] -= ex; A[2 * idx[q] + 1][j] -= ey;
    } else A[2 * idx[u.node] + (u.dir === 'x' ? 0 : 1)][j] += 1;
  });
  (o.loads || []).forEach((l) => { const a = (l.angle == null ? -90 : l.angle) * D2R; A[2 * idx[l.node]][neq] -= l.F * Math.cos(a); A[2 * idx[l.node] + 1][neq] -= l.F * Math.sin(a); });
  for (let c = 0; c < neq; c++) {   // Gauss z delnim pivotiranjem
    let piv = c; for (let r = c + 1; r < neq; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
    if (Math.abs(A[piv][c]) < 1e-10) throw new Error('trussSolve: singularen sistem (paličje je mehanizem ali preveč podprto)');
    [A[c], A[piv]] = [A[piv], A[c]];
    for (let r = 0; r < neq; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k <= neq; k++) A[r][k] -= f * A[c][k]; }
  }
  const x = A.map((row, i) => row[neq] / row[i]), clean = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
  const res = { members: {}, reactions: {} };
  unk.forEach((u, j) => {
    if (u.kind === 'm') res.members[o.members[u.i].join('-')] = clean(x[j]);
    else { res.reactions[u.node] = res.reactions[u.node] || { x: 0, y: 0 }; res.reactions[u.node][u.dir] = clean(x[j]); }
  });
  return res;
}
/* Paličje: kot trussSolve + forces: 'values' | false (sile v palicah ob palicah), reactions: 'values' | 'symbols' | false,
   memberNames: true (oznake palic 1, 2, 3 ... ob palicah), w: 360, title. */
function truss(o) {
  const W = o.w || 360, xs = Object.values(o.nodes).map((p) => p[0]), ys = Object.values(o.nodes).map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = (W - 90) / Math.max(1e-9, maxX - minX), X = (x) => 45 + (x - minX) * s, Y = (y) => (maxY - y) * s;
  const b = bounds(), parts = [];
  const sol = (o.forces || o.reactions) ? trussSolve(o) : null;
  o.members.forEach(([p, q], i) => {
    const P = o.nodes[p], Q = o.nodes[q];
    parts.push(`<line class="pl" style="stroke-width:2.6;stroke-linecap:round" x1="${r1(X(P[0]))}" y1="${r1(Y(P[1]))}" x2="${r1(X(Q[0]))}" y2="${r1(Y(Q[1]))}"/>`);
    const mx = (X(P[0]) + X(Q[0])) / 2, my = (Y(P[1]) + Y(Q[1])) / 2, ang = Math.atan2(Y(Q[1]) - Y(P[1]), X(Q[0]) - X(P[0]));
    const nx = -Math.sin(ang) * 10, ny = Math.cos(ang) * 10;
    if (o.memberNames) parts.push(txt(mx - nx, my - ny + 4, String(i + 1), 'tv'));
    if (o.forces && sol) { const N = sol.members[p + '-' + q]; const lab = num(Math.abs(N)) + (Math.abs(N) < 1e-9 ? '' : N > 0 ? ' (nat.)' : ' (tlač.)'); parts.push(txt(mx + nx, my + ny + 4, lab, 't')); b.text(mx + nx, my + ny + 4, lab); }
  });
  Object.entries(o.supports || {}).forEach(([n, t]) => parts.push(supportPx(X(o.nodes[n][0]), Y(o.nodes[n][1]), t, b)));
  const cxm = xs.reduce((a, v) => a + v, 0) / xs.length;
  Object.entries(o.nodes).forEach(([n, [x, y]]) => {
    parts.push(`<circle class="dt" cx="${r1(X(x))}" cy="${r1(Y(y))}" r="3.3"/>`);
    const hor = x < cxm - 1e-9 ? -1 : 1, an = hor < 0 ? 'end' : 'start';   // oznaka vozlišča stran od sredine (ne čez puščico obremenitve)
    const lx = X(x) + hor * 8, ly = Y(y) - 7;
    parts.push(txt(lx, ly, n, 'tl', an)); b.text(lx, ly, n, an).add(X(x), Y(y));
  });
  (o.loads || []).forEach((l) => {
    const a = (l.angle == null ? -90 : l.angle) * D2R, dx = Math.cos(a), dy = -Math.sin(a), [x, y] = o.nodes[l.node], tx = X(x), ty = Y(y), len = 44;
    parts.push(arrowPx(tx - dx * (len + 4), ty - dy * (len + 4), tx - dx * 4, ty - dy * 4, 'F'));
    const lab = l.label || num(l.F) + ' ' + (o.uF || 'kN'), lx = tx - dx * (len + 8), ly = ty - dy * (len + 8) + (dy > 0 ? -2 : 12);
    const an = dx > 0.3 ? 'end' : dx < -0.3 ? 'start' : 'middle';
    parts.push(txt(lx, ly, lab, 'tS', an)); b.text(lx, ly, lab, an).add(tx - dx * (len + 4), ty - dy * (len + 4));
  });
  if (o.reactions && sol) {
    const sym = o.reactions === 'symbols';
    Object.entries(o.supports || {}).forEach(([n, t]) => {
      const r = sol.reactions[n], x = X(o.nodes[n][0]), y = Y(o.nodes[n][1]) + (t === 'roller' ? 30 : 22);
      if (sym || Math.abs(r.y) > 1e-9) {
        const up = sym || r.y > 0; parts.push(arrowPx(x + 16, up ? y + 30 : y, x + 16, up ? y : y + 30, 'R'));
        const lab = n + '_{y}' + (sym ? '' : ' = ' + num(Math.abs(r.y)) + ' ' + (o.uF || 'kN')); parts.push(txt(x + 22, y + 30, lab, 'tD', 'start')); b.text(x + 22, y + 30, lab, 'start').add(x, y + 30);
      }
      if (t === 'pin' && (sym || Math.abs(r.x) > 1e-9)) {
        const right = sym || r.x > 0, xs = x - 18; parts.push(arrowPx(right ? xs - 30 : xs, y + 12, right ? xs : xs - 30, y + 12, 'R'));
        const lab = n + '_{x}' + (sym ? '' : ' = ' + num(Math.abs(r.x)) + ' ' + (o.uF || 'kN')); parts.push(txt(xs - 30, y + 46, lab, 'tD', 'start')); b.text(xs - 30, y + 46, lab, 'start');
      }
    });
  }
  return svgWrap(parts, b, o.title || 'Paličje');
}

module.exports = { Fig, num, sgn, rich, Q, P, eq, frame, curves, trade, tariff, pref, surplus, beam, beamReactions, beamLoads, fbd, truss, trussSolve };
