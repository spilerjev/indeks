# Standardni fokus-prompt za Audio Overview (Gemini Notebook / NotebookLM)

Nastavitve: **Deep dive**, jezik **slovenščina**, dolžina Default, en vir (Copied text iz `docs/podcast-src/<predmet>/<NN>-*.md`).

Prompt (»What should the AI hosts focus on in this episode?«) – zamenjaj `<tema>`:

```
Razlagalni pogovor v slovenščini o <tema>. Držita se izključno vira, ne izmišljujta primerov, imen in številk; številke iz vira navajajta natančno. Decimalno vejico vedno izgovorita kot »cela«, nikoli kot »vejica«: 2,2 = dve cela dve; 1,96 = ena cela šestindevetdeset; 0,05 = nič cela nič pet; 0,0278 = nič cela nič dve sedem osem. Razložita počasi in korak za korakom. Drugi voditelj naj igra radovednega poslušalca, ki sprašuje. Ne omenjajta kolokvija, izpita, fakultete, letnika, predavanj, vaj, profesorjev ali izvora gradiva. Konec: 60-sekundni povzetek.
```

Pred vstavitvijo vira: `node podcast/izgovorjava.js --check` (vsak vir z decimalkami mora imeti blok »Izgovorjava števil«).

## Obvezna preverba pred vgradnjo posnetka

Navodilo pomaga, a ne zagotavlja (16. 12. 2026: ep 4 je z navodilom enkrat rekel »vejica«). Pred vgradnjo novega posnetka zaženi:

```bash
python3 -I podcast/preveri-izgovorjavo.py ~/Downloads/<posnetek>.m4a --model <pot>/ggml-small.bin
```

Skripta prešteje »vejica« v whisper prepisu in, ker whisper decimalke pogosto zapiše kot »2,2«, posluša še odseke okoli decimalk (števke zatrte). »SLABO« → generiraj znova. Potrebuje `ffmpeg`, `whisper-cli` (Homebrew `whisper-cpp`) in model ggml-small (~466 MB, ne v repo).

Pravila iz `CLAUDE.md` veljajo: viri so samo naši zapiski; v promptu in viru nič o letniku, kolokviju, izpitu, fakulteti.

## FS UL (drugi sveženj)

Viri: `docs/fs/podcast-src/<predmet>/<NN>-*.md`, posnetki: `docs/fs/podcast/<predmet>/<NN>-*.m4a` (pot v `audio.file` je relativna na `/fs/`, torej `podcast/<predmet>/…`). `node podcast/izgovorjava.js` obdela obe mapi. Vir je pisan za uho: brez LaTeXa in simbolov, vsaka formula z besedami, vsak račun po korakih.

### Dopolnitev fokus-prompta (22. 12. 2026)

V posnetkih Meritev sta voditelja kljub navodilu »ne omenjajta izvora gradiva« večkrat rekla »iz našega vira«. Od ep 5 naprej prompt namesto tega vsebuje:

> Držita se izključno zapisanega … Nikoli ne recita »vir«, »viri«, »gradivo« ali »besedilo«; snov razlagata, kot da jo poznata sama.

Pri dolgih virih dodaj še: »Pokrijta vse razdelke in vse alineje« in naštej tiste, ki jih voditelja rada preskočita. Vir z več kot približno 1.400 besedami raje razdeli na dve epizodi (šesta epizoda Meritev s 1.856 besedami je dala samo 14 minut in izpustila cele razdelke).
