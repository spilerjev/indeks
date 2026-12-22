# Meritve v strojništvu (FS) – zvezki za zvočne epizode

Viri: `docs/fs/podcast-src/meritve/`. Nastavitve: Deep dive, slovenščina, Default, en vir (Copied text), fokus-prompt iz `podcast/PROMPT.md`.
Deli: 1. kolokvij = ep 1–3, 2. kolokvij = ep 4–7, izpit = ep 1–8.

| Ep | Vir | Zvezek | Sproženo | Stanje |
|---|---|---|---|---|
| 1 | 01-temeljni-meroslovni-pojmi.md | https://notebook.google.com/notebook/e15efe40-9f1b-4c50-9e3f-6e62eee82f7f | 22. 12. 2026 | VGRAJENO · 15:17 · 11,0 MB · iz izvirnika (15:37) izrezan sklep 15:05–15:26 (napačna trditev, da je do 2019 ves sistem enot slonel na kosu kovine) |
| 2 | 02-merilni-sistem-in-signali.md | https://notebook.google.com/notebook/25396ac9-f147-460a-b556-19e352e3c09d | 22. 12. 2026 | VGRAJENO · 36:02 · izvirnik 26,3 MB, v docs stisnjen na 72 kbit/s (19,7 MB) |
| 3 | 03-staticne-lastnosti.md | https://notebook.google.com/notebook/e4368935-6a8c-4399-9def-0f3a1dbf2422 | 22. 12. 2026 | VGRAJENO · 23:51 · 17,4 MB · 3× »iz (našega) vira« (6:01, 9:37, 21:50); nerodno pri 7:31 (»kjer je odvod enak nič«) |
| 4 | 04-dinamicne-lastnosti.md | https://notebook.google.com/notebook/fa0be495-1420-4f3e-9682-01e80c7868b4 | 22. 12. 2026 | VGRAJENO · 33:02 · 24,2 MB · 5× »iz vira«; manjka primer plus 2,2 odstotka; ohlapno pri 15:49 in 22:54 |
| 5 | 05-merilna-negotovost.md | stari: https://notebook.google.com/notebook/78c62ff0-5ec4-4e66-8ced-fbc60dbe8aad · NOVI: https://notebook.google.com/notebook/d01e129a-8929-4715-a4dc-f74d15664e8b | 22. 12. 2026, »Generate later« (po 16. uri) | ZAVRNJEN prvi posnetek (22:43): pri gostoti valja trdita, da premer prispeva »daleč največ« in da je njegova relativna negotovost večja od višine – oboje narobe. Vir popravljen (prispevka skoraj enaka; dodan faktor 13,97 za eno prostostno stopnjo). Čakata DVA nova posnetka v novem zvezku: prvi (po 16. uri) s starim promptom (»tako kot v viru«), drugi (po 18. uri) z novim promptom brez besede »vir« – praviloma vzemi drugega. |
| 6 | 06-piezoelektricna-zaznavala.md | https://notebook.google.com/notebook/a4163095-181a-4864-960c-dd426ef56d93 | 22. 12. 2026, »Generate later« (po 18. uri) | čaka. Prvi posnetek skupnega vira (piezo + uporovna, 14:44, zvezek …/aca3d655-5c96-4891-9a61-8540c42ea754) ZAVRNJEN: povedano pravilno, a manjkajo prečni učinek, vgrajena elektronika, mostični ojačevalnik; termistorji in potenciometer samo našteti. Vir razdeljen na dva. |
| 7 | 07-uporovna-zaznavala.md | https://notebook.google.com/notebook/f604fb89-2f3b-46c8-b526-59ffbd2e3f09 | 22. 12. 2026, »Generate later« (po 18. uri) | čaka |
| 8 | 08-induktivna-in-kapacitivna-zaznavala.md | https://notebook.google.com/notebook/4bf2cb40-2334-47d6-868d-8c5750d91e12 | 22. 12. 2026, »Generate later« (po 18. uri) | čaka. Vir v zvezku ima še glavo »Epizoda 7« (pred razdelitvijo šeste) – v prepisu preveri, da voditelja ne rečeta »sedma epizoda«. V zvezku čakata DVA posnetka: prvi s starim promptom, drugi z novim (brez »vira«, brez številke epizode) – praviloma vzemi drugega. |

Kvota: 22. 12. je šlo šest »Generate now« zapored; po šestem je bila kvota računa porabljena (tudi klepet v zvezkih) do 14.33. »Generate later« deluje tudi ob porabljeni kvoti (posnetek nastane čez nekaj ur).

## Pregled posnetka pred vgradnjo (obvezno)

1. `python3 -I podcast/preveri-izgovorjavo.py <m4a> --model <ggml-small.bin>` – »cela«, ne »vejica« (model ni v repozitoriju).
2. Vsebinska primerjava z virom: cel prepis + ponovni prepis računskih odsekov z zatrtimi števkami (številke z besedami). Navaden prepis številke popači, zato samo iskanje številk po prepisu NE zadošča. Iščemo: napačne številke in sklepe, dodano zunaj vira, izpuščene razdelke, omembe izpita/fakultete/»vira«.
3. Šele nato vrstica v `podcast/fs-audio.js` → `node add-fs-audio.js` → `node build.js fs && node build-web.js fs` → `node add-fs-audio.js --check`.

Ko pridejo ep 5–8: PRED PRENOSOM vprašaj Leona (imena in velikosti datotek). Njegov »da« z 22. 12. je veljal za sedem takratnih posnetkov; šest je porabljenih, zato pokriva kvečjemu še enega. Nato pregled po zgornjih korakih, id `fs-meritve-ep5` … `fs-meritve-ep8`; deli: ep 5, 6, 7 → `['k2', 'izpit']`, ep 8 → `['izpit']`.

Izvirniki in zavrnjeni posnetki: `podcast/fs-meritve/*.izvirnik.m4a` in `podcast/fs-meritve/zavrnjeno/` (v .gitignore, niso v repozitoriju).
