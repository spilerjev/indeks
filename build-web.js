/* Bundle vstopne datoteke (React + lucide + supabase + app) -> docs/.../preview.js
     node build-web.js       EF: dist/preview-entry.jsx -> docs/preview.js, v docs/index.html vpiše preview.js?v=<hash>
     node build-web.js fs    FS: dist/fs/preview-entry.jsx (+ KaTeX) -> docs/fs/preview.js; docs/fs/index.html se ustvari
                             iz faculty/fs.js (htmlHead), KaTeX CSS in pisave woff2 v docs/fs/katex/ (brez CDN)
   Hash v ?v= poskrbi, da brskalniki dobijo novo verzijo (cache-busting). */
const esbuild = require('esbuild');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const root = __dirname;
const { fac } = require('./faculty').fromArgv(process.argv);
const EF = fac.id === 'ef';

/* FS: index.html iz nastavitev (enaka glava kot EF, drug opis in naslov; slike in ikone iz korena strani) */
function facultyHtml() {
  const h = fac.htmlHead || {};
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<!doctype html>
<html lang="sl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>indeks. · ${esc(fac.app.name)}</title>
  <meta name="description" content="${esc(h.description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="indeks.">
  <meta property="og:url" content="${esc(h.url)}">
  <meta property="og:title" content="indeks. · ${esc(fac.app.name)}">
  <meta property="og:description" content="${esc(h.description)}">
  <meta property="og:image" content="https://indeksapp.com/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(h.imageAlt)}">
  <meta property="og:locale" content="sl_SI">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://indeksapp.com/og.png">
  <meta name="theme-color" content="#f2ede3">
${fac.app.preview ? '  <meta name="robots" content="noindex, nofollow">\n' : ''}${fac.app.katex ? '  <link rel="stylesheet" href="katex/katex.min.css">\n  <style>.ix-tex .katex{font-size:1.08em;}.ix-texd{display:block;overflow-x:auto;overflow-y:hidden;max-width:100%;}.ix-texd .katex-display{margin:.5em 0;}</style>\n' : ''}  <style>html,body{margin:0;padding:0;background:#efe7d8;}</style>
  <script>try{if(JSON.parse(localStorage.getItem('indeks.theme'))==='dark'){document.documentElement.style.background='#1a1714';}}catch(e){}</script>
</head>
<body>
  <div id="root"></div>
  <script src="preview.js"></script>
</body>
</html>
`;
}

/* KaTeX CSS + samo pisave woff2 (vsi sodobni brskalniki); CSS navaja tudi woff/ttf, ki jih brskalnik ne zahteva, ko ima woff2 */
function copyKatex() {
  const src = path.dirname(require.resolve('katex/dist/katex.min.css'));
  const dst = fac.path(fac.katexDir);
  fs.mkdirSync(path.join(dst, 'fonts'), { recursive: true });
  fs.copyFileSync(path.join(src, 'katex.min.css'), path.join(dst, 'katex.min.css'));
  let n = 0;
  for (const f of fs.readdirSync(path.join(src, 'fonts'))) if (f.endsWith('.woff2')) { fs.copyFileSync(path.join(src, 'fonts', f), path.join(dst, 'fonts', f)); n++; }
  fs.writeFileSync(path.join(dst, 'LICENSE'), fs.readFileSync(path.join(path.dirname(require.resolve('katex/package.json')), 'LICENSE')));
  console.log('KaTeX ' + require('katex/package.json').version + ': katex.min.css + ' + n + ' pisav woff2 -> ' + fac.katexDir);
}

const idxPath = fac.path(fac.html);
if (!EF) {
  fs.mkdirSync(path.dirname(idxPath), { recursive: true });
  fs.writeFileSync(idxPath, facultyHtml());
  if (fac.app.katex) copyKatex();
}

esbuild.build({
  entryPoints: [fac.path(fac.entry)],
  bundle: true,
  format: 'iife',
  outfile: fac.path(fac.outJs),
  loader: { '.jsx': 'jsx' },
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  logLevel: 'info',
}).then(() => {
  const js = fs.readFileSync(fac.path(fac.outJs));
  if (EF && /KaTeX parse error|katex-mathml/.test(js.toString('latin1'))) { console.error('GRADNJA USTAVLJENA - KaTeX je v EF svežnju (dovoljen samo v svežnjih s FACULTY.katex)'); process.exit(1); }
  const hash = crypto.createHash('sha1').update(js).digest('hex').slice(0, 10);
  let html = fs.readFileSync(idxPath, 'utf8');
  html = html.replace(/preview\.js(\?v=[a-f0-9]+)?/, 'preview.js?v=' + hash);
  fs.writeFileSync(idxPath, html);
  console.log(path.relative(root, idxPath) + ' -> preview.js?v=' + hash);
}).catch(() => process.exit(1));
