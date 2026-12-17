/* Dopolnitev 2 (december 2026): novi kompleti, kartice in razdelki zapiskov iz ločenih datotek (letnik2-src/<predmet>-dop2*.js,
   letnik1-src/dop2/*.js), vgrajeni v module predmetov.

   attach(mod, dop, notes, opts)  modulu predmeta (letnik1/2) doda komplete in kartice v del, ki ga nosi polje `part`,
                                  in delom pripne opis novih zapiskov (mp.dop2Notes). Vprašanja z id '?' (še nedodeljen) gredo
                                  brez id; dodeli ga `node assign-ids.js` (nato se id zapiše v izvorno datoteko).
   applyNotes(html, specs, label) v HTML zapiskov dela vstavi nove razdelke. Vsak nov razdelek je zavit v oznako
                                  <!--nov:KLJUČ--> ... <!--/nov:KLJUČ--> (dopolnilo k istoimenskemu razdelku: <!--nov+:KLJUČ-->),
                                  zato je ponovni zagon brez učinka: označeni razdelki se zamenjajo na istem mestu.
                                  Oznaka ni <!--dop-->, ki ga piše prejšnja dopolnitev (letnik2-delo-2026-12).

   Opis zapiskov (en vnos na ključ, ključ = id dela, iz katerega so zapiski, npr. 'k1'; izpit, ki nosi kopijo zapiskov k1,
   dobi isti vnos prek copyTo):
     { key, md, replace: { 'Nov naslov': ['Obstoječi naslov', ...] }, after: { 'Nov naslov': 'Obstoječi naslov' | '$end' } }
   Postavitev novega razdelka:
     - replace: na mesto prvega nadomeščenega razdelka (nadomeščeni se odstranijo; ob prvem zagonu morajo obstajati);
     - naslov je enak obstoječemu razdelku (in ni v replace): vsebina se pripne na konec tega razdelka (oznaka nov+);
     - after: za navedeni razdelek ('$end' = na konec zapiskov);
     - sicer za prejšnji nov razdelek istega ključa (vodilni brez mesta: pred prvi razdelek z mestom; nobenega mesta: na konec). */
const { render } = require('./letnik2-src/md-notes');

const norm = (s) => (s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const h2Title = (html) => { const m = /^<h2[^>]*>([\s\S]*?)<\/h2>/.exec(html); return m ? norm(m[1]) : null; };

/* ---------------------------------------------------------------- module ---------------------------------------------------------------- */
const cardObj = ([front, back]) => ({ front, back });
const question = (q) => { const { id, ...rest } = q; return id && id !== '?' ? { id, ...rest } : rest; };

function attach(mod, dop, notes, opts = {}) {
  const part = (id) => { const p = mod.parts.find((x) => x.id === id); if (!p) throw new Error(`dop2 ${mod.id}: ni dela ${id}`); return p; };
  const where = (x) => (opts.partOf && opts.partOf[x.id]) || x.part;
  for (const d of dop.decks || []) {
    const p = part(where(d));
    p.decks = p.decks || [];
    if (p.decks.some((x) => x.id === d.id)) throw new Error(`dop2 ${mod.id}: komplet ${d.id} že obstaja v ${p.id}`);
    p.decks.push({ id: d.id, name: d.name, ...(d.calc ? { calc: true } : {}), questions: d.questions.map(question) });
    (p.dop2Decks = p.dop2Decks || []).push(d.id);
  }
  for (const c of dop.cards || []) {
    const p = part(where(c));
    p.flashcards = p.flashcards || [];
    if (p.flashcards.some((x) => x.id === c.id)) throw new Error(`dop2 ${mod.id}: kartice ${c.id} že obstajajo v ${p.id}`);
    p.flashcards.push({ id: c.id, name: c.name, cards: c.cards.map(cardObj) });
    (p.dop2Cards = p.dop2Cards || []).push(c.id);
  }
  for (const [k, md] of Object.entries(notes || {})) {
    if (!/^NOTES_/.test(k)) continue;
    const key = k.slice(6).toLowerCase();
    const o = (opts.notes && opts.notes[k]) || {};
    const spec = { key, md, replace: (notes.NADOMESTI && notes.NADOMESTI[k]) || {}, after: o.after || {} };
    for (const pid of [key, ...(o.copyTo || [])]) (part(pid).dop2Notes = part(pid).dop2Notes || []).push(spec);
  }
  return mod;
}

/* ---------------------------------------------------------------- notes ---------------------------------------------------------------- */
function parse(html) {
  const re = /<!--nov(\+?):([\w-]+)-->[\s\S]*?<!--\/nov\1:\2-->|<!--[\s\S]*?-->|<h2(?=[\s>])/g;
  const toks = [];
  let open = { t: 'pre', from: 0 }, m;
  const close = (end) => { if (open) { open.html = html.slice(open.from, end); if (open.t === 'sec' || open.html) toks.push(open); } open = null; };
  while ((m = re.exec(html))) {
    close(m.index);
    if (m[0].startsWith('<h2')) { open = { t: 'sec', from: m.index }; continue; }
    const end = m.index + m[0].length;
    if (m[0].startsWith('<!--nov')) {
      const inner = m[0].slice(m[0].indexOf('-->') + 3, m[0].lastIndexOf('<!--'));
      toks.push({ t: 'unit', into: m[1] === '+', key: m[2], html: m[0], title: m[1] ? null : h2Title(inner) });
    } else toks.push({ t: 'cmt', html: m[0] });
    open = { t: 'pre', from: end };
    re.lastIndex = end;
  }
  close(html.length);
  for (const t of toks) if (t.t === 'sec') t.title = h2Title(t.html);
  return toks;
}

function applyOne(html, spec, label) {
  const secs = render(spec.md).trim().split(/(?=<h2[\s>])/).map((h) => h.trim()).filter(Boolean);
  const news = secs.map((h) => { const title = h2Title(h); if (!title) throw new Error(`dop2 ${label}/${spec.key}: zapiski se ne začnejo z ## naslovom`); return { title, html: h }; });
  const toks = parse(html || '');
  const marked = {};
  toks.forEach((t, i) => { if (t.t === 'unit' && t.key === spec.key) { t.dead = true; if (!t.into && !(t.title in marked)) marked[t.title] = i; } });
  const live = (title) => toks.map((t, i) => (!t.dead && t.t === 'sec' && t.title === title ? i : -1)).filter((i) => i >= 0);
  const liveUnit = (title) => toks.findIndex((t) => !t.dead && t.t === 'unit' && !t.into && t.title === title);
  const consumed = new Set();   // isti obstoječi razdelek lahko nadomesti več novih: mesto dobi prvi, ostali gredo za njim
  const place = news.map((s) => {
    const srcs = (spec.replace[s.title] || []).map(norm);
    const idx = [];
    if (s.title in marked) idx.push(marked[s.title]);
    for (const old of srcs) {
      const hit = live(old);
      if (!hit.length && !(s.title in marked) && !consumed.has(old)) throw new Error(`dop2 ${label}/${spec.key}: za »${s.title}« ni razdelka »${old}«`);
      consumed.add(old);
      if (hit.length > 1) console.warn(`  ! dop2 ${label}/${spec.key}: razdelek »${old}« je ${hit.length}-krat, nadomeščeni so vsi`);
      for (const i of hit) { toks[i].dead = true; idx.push(i); }
    }
    if (idx.length) return { pos: Math.min(...idx), mode: 'at' };
    const same = live(s.title);
    if (same.length) return { pos: same[0], mode: 'into' };
    const a = spec.after[s.title];
    if (a === '$end') return { pos: toks.length, mode: 'at' };
    if (a) {
      let i = live(norm(a))[0];
      if (i === undefined) i = liveUnit(norm(a));
      if (i === undefined || i < 0) throw new Error(`dop2 ${label}/${spec.key}: za »${s.title}« ni razdelka »${a}« (after)`);
      return { pos: i, mode: 'after' };
    }
    return null;
  });
  const firstAnch = place.findIndex(Boolean);
  for (let i = 0; i < place.length; i++) {
    if (place[i]) continue;
    if (firstAnch < 0) place[i] = { pos: toks.length, mode: 'at' };
    else if (i < firstAnch) place[i] = { ...place[firstAnch], mode: place[firstAnch].mode === 'into' ? 'after' : place[firstAnch].mode };
    else place[i] = { ...place[i - 1], mode: place[i - 1].mode === 'into' ? 'after' : place[i - 1].mode };
  }
  const unit = (s, into) => into
    ? `<!--nov+:${spec.key}-->${s.html.replace(/^<h2[^>]*>[\s\S]*?<\/h2>\s*/, '')}<!--/nov+:${spec.key}-->`
    : `<!--nov:${spec.key}-->${s.html}<!--/nov:${spec.key}-->`;
  const at = {}, into = {}, after = {};
  place.forEach((p, i) => { const box = p.mode === 'at' ? at : p.mode === 'into' ? into : after; (box[p.pos] = box[p.pos] || []).push(unit(news[i], p.mode === 'into')); });
  let out = '';
  for (let i = 0; i <= toks.length; i++) {
    if (at[i]) out += at[i].join('');
    if (i === toks.length) break;
    if (!toks[i].dead) out += toks[i].html;
    if (into[i]) out += into[i].join('');
    if (after[i]) out += after[i].join('');
  }
  return out;
}

function applyNotes(html, specs, label) {
  let out = html || '';
  for (const s of specs || []) out = applyOne(out, s, label);
  return out;
}

module.exports = { attach, applyNotes, parse, norm };
