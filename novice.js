/* Novice (»Kaj je novega«): prebere novice.json, preveri vsako novico in jih vrne urejene od najnovejše.
   Kako objaviš novico: README.md, razdelek »Novice«. Gradnja pade ob napaki, da v app ne pride pokvarjena novica. */
const fs = require('fs');
const path = require('path');

const FOLDS = ['audio', 'quiz', 'calc', 'cards'];   // razdelki na strani dela (Fold id v indeks-template.jsx)

function resolveTo(DATA, to) {
  const seg = String(to || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!/^#\//.test(to) || !seg.length) return null;
  const ym = /^letnik-(\d+)$/.exec(seg[0]);
  if (ym) return seg.length === 1 && DATA.some((s) => s.year === +ym[1]) ? { year: +ym[1] } : null;
  const sem = DATA.find((s) => s.id === seg[0]);
  const subj = sem && sem.subjects.find((x) => x.id === seg[1]);
  if (!subj || seg.length > 3) return null;
  if (seg.length === 2) return { sem, subj };
  const part = subj.parts.find((x) => x.id === seg[2]);
  return part ? { sem, subj, part } : null;
}

/* file: datoteka novic (privzeto novice.json za EF). Id-ji novic so na računu skupni vsem fakultetam (user_metadata.news_read). */
function loadNews(DATA, PRIVATE_RE, file) {
  const F = file || 'novice.json';
  const list = JSON.parse(fs.readFileSync(path.join(__dirname, F), 'utf8'));
  if (!Array.isArray(list)) throw new Error(F + ' mora biti seznam ([...])');
  const errs = [];
  const seen = new Set();
  const years = new Set(DATA.map((s) => s.year));
  list.forEach((n, i) => {
    const at = 'novica ' + (n && n.id ? n.id : '#' + (i + 1)) + ': ';
    if (!n || typeof n !== 'object') { errs.push(at + 'ni objekt'); return; }
    if (typeof n.id !== 'string' || !/^[a-z0-9][a-z0-9-]{2,80}$/.test(n.id)) errs.push(at + 'id mora biti iz malih črk, številk in vezajev');
    else if (seen.has(n.id)) errs.push(at + 'podvojen id'); else seen.add(n.id);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.date || '') || isNaN(new Date(n.date + 'T12:00:00').getTime())) errs.push(at + 'date mora biti LLLL-MM-DD');
    if (typeof n.title !== 'string' || !n.title.trim() || n.title.length > 90) errs.push(at + 'title manjka ali je daljši od 90 znakov');
    if (typeof n.text !== 'string' || !n.text.trim() || n.text.length > 600) errs.push(at + 'text manjka ali je daljši od 600 znakov');
    if (n.year != null && !years.has(n.year)) errs.push(at + 'year ' + n.year + ' ne obstaja (letniki: ' + [...years].join(', ') + ')');
    const links = n.links || [];
    if (!Array.isArray(links)) errs.push(at + 'links mora biti seznam');
    else links.forEach((l, j) => {
      const r = resolveTo(DATA, l && l.to);
      if (!l || typeof l.label !== 'string' || !l.label.trim()) errs.push(at + 'povezava ' + (j + 1) + ' nima label');
      if (!r) errs.push(at + 'povezava »' + (l && l.to) + '« ne vodi na obstoječ letnik, predmet ali del (oblika #/y2s1/trz ali #/y2s1/trz/izpit)');
      else if (l.open != null) {
        if (!r.part || FOLDS.indexOf(l.open) < 0) errs.push(at + 'open »' + l.open + '« dovoljen samo pri delu, vrednosti: ' + FOLDS.join(', '));
        else if (l.open === 'audio' && !(r.part.audio || []).length) errs.push(at + l.to + ' nima epizod Poslušaj');
      }
    });
    const txt = [n.title, n.text].concat(Array.isArray(links) ? links.map((l) => (l && l.label) || '') : []).join(' ');
    if (PRIVATE_RE && PRIVATE_RE.test(txt)) errs.push(at + 'osebno ime v besedilu');
  });
  if (errs.length) throw new Error(F + ':\n  ' + errs.join('\n  '));
  return list
    .map((n, i) => ({ n, i }))
    .sort((a, b) => (a.n.date < b.n.date ? 1 : a.n.date > b.n.date ? -1 : a.i - b.i))
    .map(({ n }) => ({ id: n.id, date: n.date, title: n.title.trim(), text: n.text.trim(), ...(n.year != null ? { year: n.year } : {}),
      links: (n.links || []).map((l) => ({ label: l.label.trim(), to: l.to, ...(l.open ? { open: l.open } : {}) })) }));
}

module.exports = { loadNews };
