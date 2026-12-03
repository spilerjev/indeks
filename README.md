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
