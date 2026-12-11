/* Matematični zapis (KaTeX) v svežnjih z FACULTY.katex (FS): $...$ v vrstici, $$...$$ kot samostojna vrstica, \$ = navaden znak $.
   Isto pravilo deljenja uporablja predloga (texSplit v indeks-template.jsx). build.js pade, če se izraz ne prevede
   ali če v besedilu ostane osamljen $. V HTML (zapiski, given, htmlExpl) se gleda samo besedilo med oznakami;
   &lt; &gt; &amp; v izrazu se pred prevodom dekodirajo. */
const TEX_RE = /\\\$|\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
const dec = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

function texSplit(s) {
  const out = []; let last = 0, m;
  TEX_RE.lastIndex = 0;
  while ((m = TEX_RE.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    if (m[0] === '\\$') out.push({ text: '$' });
    else out.push({ math: m[1] != null ? m[1] : m[2], display: m[1] != null });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

function texCheck(katex, s, html) {
  const errs = [];
  const runs = html ? String(s).split(/(<[^>]*>)/).filter((x, i) => i % 2 === 0) : [String(s)];
  for (const run of runs) for (const seg of texSplit(run)) {
    if (seg.text != null) { if (seg.text !== '$' && seg.text.indexOf('$') >= 0) errs.push('osamljen $ (za znak dolarja piši \\$): …' + seg.text.slice(0, 60) + '…'); continue; }
    try { katex.renderToString(html ? dec(seg.math) : seg.math, { throwOnError: true, displayMode: seg.display }); }
    catch (e) { errs.push('$' + seg.math + '$: ' + String(e.message).replace(/^KaTeX parse error: /, '')); }
  }
  return errs;
}

/* Vsa besedila, ki jih predloga izriše s KaTeX. cb(pot, besedilo, jeHtml) */
function texTexts(data, formulas, cb) {
  for (const sem of data) for (const su of sem.subjects) for (const pa of su.parts) {
    const b = su.id + '/' + pa.id, put = (p, v, h) => { if (typeof v === 'string' && v) cb(p, v, !!h); };
    put(b + ':notes', pa.notes, true);
    (pa.flashcards || []).forEach((fc) => (fc.cards || []).forEach((c, i) => { put(`${b}/fc:${fc.id}#${i}.front`, c.front); put(`${b}/fc:${fc.id}#${i}.back`, c.back); }));
    (pa.decks || []).forEach((dk) => (dk.questions || []).forEach((q, i) => {
      const pre = `${b}/${dk.id}#${i}`;
      put(pre + '.q', q.q);
      ['explanation', 'more'].forEach((f) => put(`${pre}.${f}`, q[f], q.htmlExpl));
      ['hint', 'given'].forEach((f) => put(`${pre}.${f}`, q[f], true));
      (q.options || []).forEach((o, k) => put(`${pre}.options[${k}]`, o));
      (q.pairs || []).forEach((pp, k) => { put(`${pre}.pairs[${k}].term`, pp.term); put(`${pre}.pairs[${k}].def`, pp.def); });
      Object.entries(q.wrong || {}).forEach(([k, v]) => put(`${pre}.wrong[${k}]`, v));
    }));
  }
  Object.entries(formulas || {}).forEach(([subj, groups]) => (groups || []).forEach((g, gi) => (g.items || []).forEach((it, k) => {
    ['n', 'f', 'd'].forEach((f) => { if (typeof it[f] === 'string' && it[f]) cb(`formule ${subj}#${gi}.${k}.${f}`, it[f], false); });
  })));
}

function texLint(data, formulas) {
  const katex = require('katex');
  const bad = [];
  texTexts(data, formulas, (p, v, h) => texCheck(katex, v, h).forEach((e) => bad.push(p + ': ' + e)));
  return bad;
}

module.exports = { TEX_RE, texSplit, texCheck, texLint, texTexts };
