/* Združevanje sklopov po temah (ob gradnji, data.json ostane nespremenjen). Cilj: sklopi po predavanjih/temah z 10-20 vprašanji.
   Konfiguracija: za vsak del seznam postavk v želenem vrstnem redu; postavka = 'deck-id' (ostane) ali
   { id, name, from: [ids], calc?, split? }. Sklopi, ki v seznamu niso omenjeni, se dodajo na konec (opozorilo).
   split: n razdeli sklop na n enako velikih delov "(1/n)". SPLIT_OVER: sklopi z več vprašanji se samodejno razpolovijo. */
const SPLIT_OVER = 36;

const CFG = {
  's1/mikro/k1': [
    { id: 'mikro-k1-trg', name: 'Razmišljati kot ekonomist, trg in ravnotežje', from: ['mikro-k1-ekonomist', 'mikro-k1-ponudba'] },
    'mikro-k1-ekonomist-dodatno', 'mikro-k1-trg-dodatno',
    { id: 'mikro-k1-elast', name: 'Elastičnost, vloga države in potrošnik (+ povezovanje)', from: ['mikro-k1-elasticnost', 'mikro-k1-potrosnik', 'mikro-k1-povezi'] },
    'mikro-k1-potrosnik-dodatno', 'mikro-k1-povprasevanje-teorija',
    'mikro-k1-stari',
    { id: 'mikro-k1-rac', name: 'Računske naloge (tudi v slogu kolokvija)', from: ['mikro-k1-racunske', 'mikro-k1-stari-rac'], calc: true },
    'mikro-k1-ekonomist-rac', 'mikro-k1-povprasevanje-elasticnosti',
  ],
  's1/mikro/k2': [
    { id: 'mikro-k2-proiz', name: 'Proizvodnja in proizvodni stroški', from: ['mikro-k2-proizvodnja', 'mikro-k2-stroski'] },
    'mikro-k2-proizvodnja-teorija', 'mikro-k2-stroski-teorija',
    { id: 'mikro-k2-konk', name: 'Popolna konkurenca (+ povezovanje)', from: ['mikro-k2-konkurenca', 'mikro-k2-povezi'] },
    'mikro-k2-konkurenca-teorija',
    'mikro-k2-racunske', 'mikro-k2-proizvodnja-rac', 'mikro-k2-stroski-rac', 'mikro-k2-konkurenca-rac',
  ],
  's1/mikro/izpit': [
    { id: 'mikro-iz-strukture', name: 'Tržne strukture in trg dela (+ povezovanje)', from: ['mikro-iz-monopol', 'mikro-iz-oligopol', 'mikro-iz-delo', 'mikro-iz-povezi'] },
    'mikro-iz-monopol-teorija', 'mikro-iz-oligopol-teorija', 'mikro-iz-delo-teorija',
    { id: 'mikro-iz-rac', name: 'Računske naloge (celotna snov)', from: ['mikro-iz-racunske', 'mikro-iz-k1'], calc: true },
    'mikro-iz-monopol-rac', 'mikro-iz-oligopol-rac', 'mikro-iz-delo-rac',
  ],
  's1/mng/izpit': [
    { id: 'mng-uvod2', name: 'Uvod v management (+ povezovanje)', from: ['mng-uvod', 'mng-povezi'] },
    'mng-uvod-okolje', 'mng-plan', 'mng-plan-strategija', 'mng-org', 'mng-org-koncepti', 'mng-vod', 'mng-vod-modeli', 'mng-mot', 'mng-mot-teorije',
    'mng-trajnost', 'mng-druzbena-odg', 'mng-avtenticno-vod', 'mng-stres', 'mng-uceca-org', 'mng-sestanki', 'mng-kont', 'mng-kont-sodobni', 'mng-delni',
  ],
  's1/uvod/k1': [
    { id: 'uvp-k1-gosp', name: 'Gospodarjenje in poslovne prvine (+ povezovanje)', from: ['gospodarjenje', 'uvp-k1-povezi'] },
    'sredstva', 'stroski-kalkulacije', 'uspeh-ekon-produkt', 'racunske',
  ],
  's1/uvod/k2': [
    { id: 'uvp-k2-ekon', name: 'Nominalna in realna ekonomičnost, rentabilnost (+ povezovanje)', from: ['uvp-k2-ekon-rent', 'uvp-k2-povezi'] },
    'uvp-k2-produkcija', 'uvp-k2-stroski', 'uvp-k2-prag-opt', 'uvp-k2-racunske',
  ],
  's1/mat/k1': [
    { id: 'mat-funk-odv', name: 'Funkcije, elastičnost in odvodi', from: ['mat-funkcije', 'mat-odvodi'], calc: true },
    { id: 'mat-dvespr-int', name: 'Funkcije dveh spremenljivk in integrali (+ povezovanje)', from: ['mat-dvespr', 'mat-integrali', 'mat-k1-povezi'], calc: true },
    'mat-financna', 'mat-stari-funkcije', 'mat-stari-financna',
    'mat-elementarne-pojmi', 'mat-elementarne-rac', 'mat-odvod-pojmi', 'mat-odvod-pravila-rac', 'mat-odvod-diferencial-rac', 'mat-potek-pojmi', 'mat-potek-rac',
    'mat-taylor-pojmi', 'mat-taylor-rac', 'mat-ekonomske-pojmi', 'mat-ekonomske-rac', 'mat-kompozitum-pojmi', 'mat-kompozitum-rac', 'mat-dve-spr-pojmi', 'mat-dve-spr-rac',
    'mat-nedoloceni-pojmi', 'mat-nedoloceni-rac', 'mat-doloceni-pojmi', 'mat-doloceni-rac', 'mat-financna-pojmi', 'mat-financna-rac',
  ],
  's1/mat/k2': [
    { id: 'mat-matr-verj', name: 'Matrike, sistemi in verjetnost (+ povezovanje)', from: ['mat-matrike', 'mat-verjetnost', 'mat-k2-povezi'], calc: true },
    'mat-stari-matrike', 'mat-stari-verjetnost',
    'mat-matrike-pojmi', 'mat-matrike-enacbe-rac', 'mat-determinante-pojmi', 'mat-determinante-rac', 'mat-rang-pojmi', 'mat-rang-rac', 'mat-sistemi-pojmi', 'mat-sistemi-rac',
  ],
  's2/makro/izpit': [
    { id: 'mk12', name: 'Temelji, tržne pomanjkljivosti in BDP', from: ['mk1', 'mk2'] },
    { id: 'mk34', name: 'AD–AS, cikli, denar in monetarna politika', from: ['mk3', 'mk4'] },
    { id: 'mk56', name: 'Javne finance, fiskalna politika in odprto gospodarstvo', from: ['mk5', 'mk6'] },
    { id: 'mk7p', name: 'Šole, brezposelnost, inflacija, rast (+ povezovanje)', from: ['mk7', 'makro-povezi'] },
    'makro-pregled', 'makro-kategorije', 'makro-politike', 'makro-roki', 'makro-racunske',
  ],
  's2/ov/izpit': [
    { id: 'ov1p', name: 'Uvod v OV (+ povezovanje)', from: ['ov1', 'ov-povezi'] },
    'ov2', 'ov3', 'ov4', 'ov5', 'ov6', 'ov7', 'ov8', 'ov-poudarki', 'ov-izpit2021',
  ],
  's2/stat/k2': [
    'st-t5-1', 'st-t5-2', 'st-t6',
    { id: 'st-t78', name: 'Skupinski indeksi: Laspeyres, Paasche, Fisher, strukturni premiki', from: ['st-t7', 'st-t8'] },
    'st-nal58',
  ],
  's2/stat/izpit': [
    'st-t12', 'st-t34-1', 'st-t34-2', 'st-t5-1', 'st-t5-2', 'st-t6',
    { id: 'st-t78', name: 'Skupinski indeksi: Laspeyres, Paasche, Fisher, strukturni premiki', from: ['st-t7', 'st-t8'] },
    'st-t9-1', 'st-t9-2', 'st-t9-3', 'st-t10', 'st-t11', 'st-t12b',
    { id: 'st-nal', name: 'Računske naloge: strukture, indeksi in prebivalstvo', from: ['st-nal58', 'st-nal912'], calc: true },
    'st-stari',
  ],
  's2/inf/k1': [
    { id: 'inf-k1-konk2', name: 'Poslovna informatika in konkurenčnost (+ povezovanje)', from: ['inf-k1-konk', 'inf-k1-povezi'] },
    'inf-k1-it', 'inf-k1-pb', 'inf-k1-kom',
  ],
  's2/inf/k2': [
    'biz', 'inf-k2-pis',
    { id: 'inf-k2-bi3', name: 'Podatkovno skladišče, OLAP in rudarjenje (+ povezovanje)', from: ['inf-k2-bi2', 'inf-k2-povezi'] },
  ],
  's2/inf/k3': [
    'is', 'varnost', 'ai', 'blockchain',
    { id: 'inf-k3-ep2', name: 'Elektronsko poslovanje (+ povezovanje)', from: ['inf-k3-ep', 'inf-k3-povezi'] },
  ],
  'y2s1/pf1/k1': [
    { id: 'pf1-cilj2', name: 'Cilj podjetja in vrednost (+ povezovanje)', from: ['cilj', 'pf1-k1-povezi'] },
    'agent', 'pf1-upravljanje', 'izkazi', 'pf1-izkazi2', 'kazalniki', 'pf1-tvm',
    'pf1-rac-vrednost', 'pf1-rac-kazalniki',
    { id: 'pf1-rac-tvm2', name: 'Računske: časovna vrednost denarja (z rešitvami)', from: ['pf1-rac-tvm', 'pf1-maja-rac'], calc: true },
  ],
  'y2s1/pf1/k2': [
    'pf1-obveznice', 'pf1-delnice',
    { id: 'pf1-tveg2', name: 'Tveganje in donosnost (+ povezovanje)', from: ['pf1-tveganje', 'pf1-k2-povezi'] },
    'pf1-capm-teorija',
    { id: 'pf1-rac-ob-del', name: 'Računske: obveznice in delnice', from: ['pf1-rac-obveznice', 'pf1-rac-delnice'], calc: true },
    'pf1-v3', 'pf1-v4', 'pf1-v5', 'pf1-v6',
  ],
  'y2s1/stana/k1': [
    'stana-pojmi',
    { id: 'stana-opisna2', name: 'Opisna statistika in frekvenčne porazdelitve (+ povezovanje)', from: ['stana-opisna', 'stana-k1-povezi'] },
    'stana-porazd', 'stana-vzorcenje', 'stana-intervalna',
    { id: 'stana-vzorcenja2', name: 'Velikost vzorca in vzorčenja z omejitvami', from: ['stana-vzorcenja', 'stana-maja'] },
    'stana-stari', 'stana-stari2',
    'stana-rac-opisna', 'stana-rac-normalna', 'stana-rac-vzorcenje',
    { id: 'stana-rac-int-vel', name: 'Računske: intervalna ocena, velikost vzorca, stratificirano', from: ['stana-rac-intervalna', 'stana-rac-velikost', 'stana-maja-rac'], calc: true },
  ],
  'y2s1/stana/k2': [
    { id: 'stana-domneve2', name: 'Osnove preizkušanja domnev (+ povezovanje)', from: ['stana-domneve', 'stana-k2-povezi'] },
    'stana-sredine', 'stana-anova-var', 'stana-hi2', 'stana-regresija', 'stana-multipla', 'stana-k2-dodatno',
    'stana-2pp-stari',
    'stana-rac-domneve', 'stana-rac-sredine', 'stana-rac-hi-kor', 'stana-rac-regresija',
    'stana-r-izpisi', 'stana-rac-varianca-delez-hi2', 'stana-rac-korelacija-regresija',
  ],
  'y2s1/trz/kvizi': [
    { id: 'trz-usm2', name: 'Opredelitev trženja in usmeritve podjetja (+ povezovanje)', from: ['trz-usmeritve', 'trz-povezi'] },
    { id: 'trz-vred-povp', name: 'Vrednost, zadovoljstvo, merjenje povpraševanja in tržni delež', from: ['trz-vrednost', 'trz-povprasevanje'] },
    'trz-povprasevanje-pojmi',
    'trz-strategija', 'trz-okolje', 'trz-okolje-dejavniki', 'trz-raziskave', 'trz-vedenje', 'trz-ciljno',
    { id: 'trz-vaje', name: 'Lastni primeri: Vizorka, Medvrt in Akord', from: ['trz-glass', 'trz-vaje-argeta-duo'] },
    'trz-izdelek-storitve', 'trz-storitve-kakovost', 'trz-bz-identiteta', 'trz-bz-vrednost-strategije', 'trz-primera-solnica-brinka',
    'trz-zci-novi', 'trz-cena', 'trz-cenovne-strategije', 'trz-trzne-poti', 'trz-komuniciranje', 'trz-komuniciranje-neposredno', 'trz-komuniciranje-osebno-dop', 'trz-sodobne-tehnologije', 'trz-rac-cena', 'trz-rac-trzni-delez',
  ],
  'y2s1/eeu/k1': [
    'eeu-povojna', 'eeu-pristopi', 'eeu-krogi', 'eeu-vzhod', 'eeu-vaje1',
    { id: 'eeu-mm2', name: 'Mednarodna menjava: primerjalne prednosti in mikroekonomska orodja', from: ['eeu-mm', 'eeu-mikro'] },
    { id: 'eeu-carine', name: 'Carine: majhna in velika država, MFN', from: ['eeu-carine-teorija', 'eeu-maja'] },
    { id: 'eeu-pref-all', name: 'Preferencialna liberalizacija (Viner), partnerica, tretje države in empirija', from: ['eeu-pref', 'eeu-pref2'] },
    { id: 'eeu-integr', name: 'Stopnje integracije in sporazumi (z vajami v slogu kolokvija)', from: ['eeu-integr2', 'eeu-integracije'] },
    'eeu-wto', 'eeu-p6b', 'eeu-p7', 'eeu-stari', 'eeu-povezi',
    { id: 'eeu-rac-mm-presezki', name: 'Računske: primerjalne prednosti in presežki', from: ['eeu-rac-mm', 'eeu-rac-v3'], calc: true },
    { id: 'eeu-rac-carine-cu', name: 'Računske: carine in carinska unija', from: ['eeu-rac-carine', 'eeu-rac-v4'], calc: true },
    { id: 'eeu-rac-viner', name: 'Računske: ustvarjanje in preusmerjanje trgovine (z rešitvami)', from: ['eeu-rac-v5', 'eeu-maja-rac'], calc: true },
    'eeu-grafi-carina-becomp',
  ],
  'y2s1/mpsp/k1': [
    { id: 'mpsp-yg2', name: 'Študija primera: strategija in procesi (+ povezovanje)', from: ['mpsp-yg', 'mpsp-k1-povezi'] },
    'mpsp-v2-teorija',
    { id: 'mpsp-v34', name: 'Razmestitev in napovedovanje povpraševanja', from: ['mpsp-v3-teorija', 'mpsp-maja'] },
    { id: 'mpsp-rac-v12', name: 'Računske: Littlov zakon, prispevek za kritje, zmogljivost', from: ['mpsp-rac', 'mpsp-v2-rac'], calc: true },
    { id: 'mpsp-rac-v34', name: 'Računske: razmestitev, napovedovanje, regresija', from: ['mpsp-v3-rac', 'mpsp-maja-rac'], calc: true },
  ],
  'y2s1/mpsp/izpit': [
    'mpsp-sistem-planiranja', 'mpsp-mesecno', 'mpsp-operativno', 'mpsp-zaloge', 'mpsp-mrp', 'mpsp-terminiranje', 'mpsp-projekti', 'mpsp-kakovost', 'mpsp-rac-planiranje', 'mpsp-rac-zaloge', 'mpsp-rac-mrp', 'mpsp-rac-terminiranje', 'mpsp-rac-projekti',
    { id: 'mpsp-izpit12', name: 'Naloge v slogu izpita: zaloge, MRP, planiranje, kakovost', from: ['mpsp-izpit', 'mpsp-izpit2'] },
    'mpsp-izpit3',
    { id: 'mpsp-v56', name: 'Planiranje zmogljivosti, drevo odločanja, simulacija, lokacija', from: ['mpsp-v56-teorija', 'mpsp-v56-drevo'] },
    'mpsp-v56-rac', 'mpsp-rac-zmogljivosti-lokacija',
  ],
};

/* Del z deljenimi kompleti (shareFrom, glej share-decks.js): najprej enaki sklopi kot v izvornih delih (isti vidni ID,
   tudi sklopi, ki v izvoru niso v konfiguraciji), nato lastni sklopi dela po njegovi konfiguraciji ali vrstnem redu. */
function sharedCfg(sem, subj, part, rawIds) {
  const out = [], srcIds = new Set();
  for (const sid of part.shareFrom) {
    const c = CFG[`${sem.id}/${subj.id}/${sid}`] || [];
    const named = new Set(c.flatMap((it) => (typeof it === 'string' ? [it] : it.from)));
    out.push(...c);
    (rawIds[sid] || []).forEach((id) => { srcIds.add(id); if (!named.has(id)) out.push(id); });
  }
  const own = CFG[`${sem.id}/${subj.id}/${part.id}`];
  return [...out, ...(own || (rawIds[part.id] || []).filter((id) => !srcIds.has(id)))];
}

function regroup(data) {
  for (const sem of data) for (const subj of sem.subjects) {
  const rawIds = Object.fromEntries(subj.parts.map((p) => [p.id, (p.decks || []).map((d) => d.id)]));   // pred združevanjem
  for (const part of subj.parts) {
    const key = `${sem.id}/${subj.id}/${part.id}`;
    const cfg = Array.isArray(part.shareFrom) && part.shareFrom.length ? sharedCfg(sem, subj, part, rawIds) : CFG[key];
    const byId = {}; (part.decks || []).forEach((d) => { byId[d.id] = d; });
    const used = new Set();
    let out = [];
    if (cfg) {
      for (const item of cfg) {
        if (typeof item === 'string') { if (!byId[item]) { console.warn(`regroup ${key}: ni sklopa ${item}`); continue; } out.push(byId[item]); used.add(item); continue; }
        const srcs = item.from.filter((id) => { if (!byId[id]) console.warn(`regroup ${key}: ni sklopa ${id}`); return byId[id]; });
        if (!srcs.length) continue;
        const d = { id: item.id, name: item.name, questions: srcs.flatMap((id) => byId[id].questions) };
        const calc = item.calc != null ? item.calc : srcs.every((id) => byId[id].calc);
        if (calc) d.calc = true;
        srcs.forEach((id) => used.add(id));
        out.push(d);
      }
      (part.decks || []).forEach((d) => { if (!used.has(d.id)) { console.warn(`regroup ${key}: sklop ${d.id} ni v konfiguraciji, dodan na konec`); out.push(d); } });
    } else out = part.decks || [];
    // samodejno razpolavljanje velikih sklopov (vrstni red vprašanj ostane)
    const final = [];
    for (const d of out) {
      const n = d.questions.length;
      if (n > SPLIT_OVER) {
        const k = Math.ceil(n / 20) > 2 ? Math.ceil(n / 20) : 2;
        const size = Math.ceil(n / k);
        for (let i = 0; i < k; i++) final.push({ ...d, id: `${d.id}-${i + 1}`, name: `${d.name} (${i + 1}/${k})`, questions: d.questions.slice(i * size, (i + 1) * size) });
      } else final.push(d);
    }
    part.decks = final;
  }
  }
  return data;
}
module.exports = regroup;
