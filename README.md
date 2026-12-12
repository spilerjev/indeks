# indeks.

Slovenski študijski pripomoček za 1. letnik EF UL — kvizi, zapiski, kartice in slovar, zgrajen kot en React/JSX artefakt prek Node build pipeline-a.

## Zgradba

- `indeks-template.jsx` — React aplikacija (motor); vsebuje `const DATA = __DATA_JSON__;`.
- `data.json` — vsa vsebina (predmeti, vprašanja, zapiski, kartice, slovar).
- `build.js` — vstavi `data.json` v template → `dist/indeks-app.jsx`.
- `dist/preview-entry.jsx` — vstopna točka (mountanje Reacta).
- `docs/` — objavljen statični build (GitHub Pages servira to mapo).

## Build

```bash
npm install      # esbuild (in react/lucide za bundle)
npm run build    # data → dist/indeks-app.jsx → docs/preview.js
```

Rezultat je v `docs/` (`index.html` + `preview.js`), ki ga servira GitHub Pages.

## Objava

GitHub Pages je nastavljen na vejo `main`, mapa `/docs`. Vsak `git push` po `npm run build` posodobi objavljeno aplikacijo.

## Fakulteta za strojništvo (FS UL): drugi sveženj

Isti motor (`indeks-template.jsx`), ločena vsebina in izhod. EF (brez argumenta) se gradi kot doslej.

```bash
node build.js fs && node build-web.js fs   # data-fs.json -> dist/fs/indeks-app.jsx -> docs/fs/ (https://indeksapp.com/fs/)
node assign-ids.js fs                      # id novim FS vprašanjem -> ids-manifest-fs.json (samo naključni id)
```

- Nastavitve fakultete: `faculty/ef.js`, `faculty/fs.js` (polje `app` gre v predlogo kot `FACULTY`): besedila uvodne strani in noge, programi (FS: RRP/PAP kot trd filter), predpona nastavitev v brskalniku (`indeks.fs.*`), KaTeX, povezave na druge fakultete (EF: prazno, dokler FS ni pripravljen).
- Vsebina FS: `data-fs.json`, `formulas-fs.js`, grafi v `figures/fs/*.js` (generatorji `beam`, `fbd`, `truss` in izračuna `beamReactions`, `trussSolve` v `figures/lib.js`). ID semestrov, predmetov, kompletov in kartic se začnejo s `fs-`; build pade, če se ne.
- Matematični zapis (samo FS): `$...$` v vrstici, `$$...$$` samostojno, `\$` = znak dolarja. Build pade ob izrazu, ki se ne prevede (`tex-lint.js`). KaTeX je v `docs/fs/preview.js`, CSS in pisave v `docs/fs/katex/`.
- Zaščite (id, PRIVACY_CHECK, sources-lint) veljajo za oba svežnja; noben id vprašanja ne sme biti v obeh manifestih (preverita oba builda).
- Supabase: v Authentication -> URL Configuration -> Redirect URLs mora biti `https://indeksapp.com/fs/`.
- Meni za izbiro fakultete (`FacMenu` v predlogi; uvodna stran, stran letnika, pri neprijavljenih v glavi): seznam je iz `menu`, `sitePath` in `public` v `faculty/*.js`. Izbira odpre sveženj druge fakultete in si jo zapomni (`indeks.faks`); goli naslov korena strani nato preusmeri nanjo. Spremembo teh nastavitev vidita OBA svežnja, zato po njej zgradi oba.
- Predogled (`public: false`, zdaj FS): fakulteta ni v meniju in njena pot kaže samo obvestilo »v pripravi«, razen v brskalniku, ki ga je odklenila povezava `/fs/?kljuc=<koda>` (ali vnos kode na tej strani). V repozitoriju je samo SHA-256 kode (`previewKeyHash`); stran dobi `noindex`. To skrije vmesnik, ne datotek. Javna objava: `public: true`, nato zgradi oba svežnja.
- Zgled predmeta s slikami (nosilec, diagram prostega telesa, paličje): `figures/zgledi/fs-zgled.js` in `fs-zgled-predmet.json`. Ni del gradnje.

## Novice (»Kaj je novega«)

Ob večji novi vsebini (podcasti za predmet, nov komplet vprašanj, novi zapiski) objavi novico. Študenti jo vidijo pod zvončkom v glavi (z značko neprebranih) in kot kartico na domači strani svojega letnika.

1. V `novice.json` dodaj objekt na vrh seznama:
   ```json
   {
     "id": "2026-12-10-mpsp-izpit",
     "date": "2026-12-10",
     "year": 2,
     "title": "Nova vprašanja za MPSP izpit",
     "text": "Kratko besedilo, največ 600 znakov, brez HTML.",
     "links": [{ "label": "MPSP · Izpit", "to": "#/y2s1/mpsp/izpit" }]
   }
   ```
   - `id`: male črke, številke in vezaji; **nikoli ga ne spremeni in ne uporabi znova** (prebrano je shranjeno po id).
   - `date`: LLLL-MM-DD. Značka šteje samo novice zadnjih 30 dni.
   - `year` (neobvezno): letnik, ki mu novica velja za značko. Brez `year` velja za vse. Seznam vidijo vsi.
   - `links` (neobvezno): `to` je del naslova za `#` (npr. `#/y2s1/trz`, `#/y2s1/trz/izpit` ali `#/letnik-2`). `"open": "audio"` odpre razdelek Poslušaj (tudi `quiz`, `calc`, `cards`).
2. `npm run build`. Gradnja pade z razlogom, če je id podvojen, datum napačen ali povezava ne vodi na obstoječ predmet ali del (ali tam ni epizod za `open: "audio"`).
3. Commit (`novice.json` in build) in push. Novica je vidna ob naslednjem odprtju appa.

Prebrano: lokalno (`indeks.news.v1`, tudi za goste) in na računu (`user_metadata.news_read`), brez nove tabele v Supabase. Za novice velja enako kot za vsebino (CLAUDE.md): brez osebnih imen in pripisov virov.
