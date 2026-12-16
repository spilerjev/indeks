/* Statistična analiza - zapiski za 2. kolokvij (preizkusi domnev o parametrih, analiza odvisnosti, regresija) in
   dodatek za izpit (časovne vrste). Lastna ubeseditev po temah, lastni primeri; vse številke so preračunane s kodo
   (kritične vrednosti iz porazdelitev t, χ² in F). Brez sklicev na interne vire (CLAUDE.md). */

const K2 = `
## Osnove preizkušanja domnev: napaki, značilnost, moč in p-vrednost

### Domnevi in kritično območje
- **Ničelna domneva H₀** vedno vsebuje enačaj (=, ≤ ali ≥). **Alternativna domneva H₁** je trditev, ki jo želimo z vzorcem dokazati.
- **Dvostranski preizkus** (H₁: μ ≠ μ₀) ima kritično območje na obeh straneh, **enostranski** (H₁: μ > μ₀ ali μ < μ₀) samo na strani, ki jo napoveduje H₁.
- **Kritična vrednost** loči območje, kjer H₀ zavrnemo, od območja, kjer je ne moremo zavrniti. Določi jo izbrana stopnja značilnosti α.
- Sklep vedno velja za populacijo, ne za vzorec: vzorec je le dokaz, na katerem temelji odločitev.

### Dve vrsti napak
| Odločitev | H₀ v populaciji drži | H₀ v populaciji ne drži |
|---|---|---|
| H₀ zavrnemo | **napaka 1. vrste** (verjetnost α) | pravilna odločitev (moč 1 − β) |
| H₀ ne zavrnemo | pravilna odločitev (verjetnost 1 − α) | **napaka 2. vrste** (verjetnost β) |
- **Stopnja značilnosti α** je največja verjetnost napake 1. vrste, ki jo dopustimo. Izberemo jo **pred** izračunom, običajno 5 % ali 1 %.
- Pri istem vzorcu velja: če α zmanjšamo (kritično mejo odmaknemo), se β poveča. **Obe napaki hkrati zmanjšamo le z večjim vzorcem.**
- **Moč preizkusa (1 − β)** je verjetnost, da napačno H₀ res zavrnemo. Moč je večja, ko je resnična razlika od μ₀ večja, ko je vzorec večji, ko je razpršenost manjša in ko je α večji.
- Zato ob nezavrnitvi ne pišemo »H₀ drži«: morda je bila razlika premajhna ali vzorec premajhen, da bi jo zaznali.

### p-vrednost
- **p-vrednost** je verjetnost, da bi ob veljavni H₀ dobili tako ali še bolj skrajen vzorčni rezultat (v smeri H₁), kot smo ga dobili. Hkrati je **najmanjša α, pri kateri bi H₀ še zavrnili**.
- Pravilo: **p ≤ α → H₀ zavrnemo**, p > α → H₀ ne moremo zavrniti. Pravilo je enakovredno primerjavi s kritično vrednostjo.
- p-vrednost **ni** verjetnost, da H₀ drži, in ne pove, kako velika ali pomembna je razlika.
- Če je vzorčna ocena na strani, ki jo napoveduje H₁, je enostranska p-vrednost polovica dvostranske. Programi (npr. R) privzeto izpišejo dvostransko.
- **Statistično značilno ni isto kot vsebinsko pomembno:** pri zelo velikem vzorcu postane značilna tudi zanemarljivo majhna razlika.

> **Zgled (čas popravila).** Servis koles trdi, da popravilo traja povprečno največ 40 minut. Sumimo, da traja dlje. Na vzorcu 36 popravil je povprečje 43 minut, standardni odklon populacije je znan, σ = 9 minut.
> - H₀: μ ≤ 40, H₁: μ > 40 (enostranski preizkus, kritično območje na desni).
> - se(ȳ) = 9 / √36 = 1,5; z = (43 − 40) / 1,5 = **2,00**.
> - Pri α = 5 % je kritična vrednost 1,645. Ker je 2,00 > 1,645, H₀ zavrnemo: s tveganjem 5 % trdimo, da popravilo v povprečju traja več kot 40 minut.
> - p-vrednost = P(Z > 2,00) = **0,0228**. Pri α = 1 % (kritična vrednost 2,326) H₀ ne bi zavrnili, ker je p > 0,01.
> - Moč pri α = 5 %, če je resnično povprečje 44 minut: H₀ zavrnemo, ko je ȳ > 40 + 1,645 · 1,5 = 42,47 minute. β = P(ȳ ≤ 42,47 | μ = 44) = P(Z ≤ −1,022) = **0,153**, moč = **0,847**.

## Kako izbereš preizkus

### Štirje koraki, ki so pri vseh preizkusih enaki
- **1. Domnevi:** ničelna H₀ (vedno z enačajem) in alternativna H₁ (to, kar želimo dokazati).
- **2. Preizkusna statistika:** iz vzorca izračunamo z, t, χ² ali F.
- **3. Značilnost:** izračunano vrednost primerjamo s kritično vrednostjo iz tabele ali pogledamo p-vrednost.
- **4. Sklep:** najprej o H₀ (zavrnemo ali ne moremo zavrniti), nato vsebinsko, z besedami naloge.
> H₀ zavrnemo, če preizkusna statistika pade v kritično območje, kar je isto, kot če je **p ≤ α**. Če H₀ ne zavrnemo, ne rečemo, da velja, ampak le, da je z vzorcem nismo uspeli ovreči.

### Katera statistika za kateri parameter
| Kaj preizkušamo | Statistika | Stopinje prostosti (m) |
|---|---|---|
| ena aritmetična sredina, σ znan | z | - |
| ena aritmetična sredina, σ neznan | t | n − 1 |
| dve sredini, odvisna vzorca (dvojice) | t na razlikah | n − 1 (n = število dvojic) |
| dve sredini, neodvisna vzorca, enaki varianci | t (Student) | n₁ + n₂ − 2 |
| dve sredini, neodvisna vzorca, različni varianci | t_W (Welch) | po formuli, zaokroženo navzdol |
| tri ali več sredin | F (enofaktorska ANOVA) | k − 1 in n − k |
| ena varianca | χ² | n − 1 |
| dve varianci | F | n₁ − 1 in n₂ − 1 |
| delež (velik vzorec) | z | - |
| povezanost dveh opisnih spremenljivk | χ² | (K − 1)(G − 1) |
| skladnost porazdelitve | χ² | K − 1 |
| korelacijski koeficient | t | n − 2 |
| regresijski koeficient | t | n − k − 1 |
| regresijski model kot celota | F | k in n − k − 1 |

### Parametrični in neparametrični preizkusi
- **Parametrični** preizkusi predpostavljajo porazdelitev spremenljivke v populaciji, običajno normalno.
- **Neparametrični** preizkusi te predpostavke nimajo. Primerni so za urejenostne spremenljivke, pri izrazitih osamelcih in kadar je mediana boljša srednja vrednost kot aritmetična sredina.
- Slabost neparametričnih: če predpostavke parametričnega preizkusa približno veljajo, imajo **manjšo moč** (težje zaznajo resnično razliko).

### Kako v nalogi prepoznaš pravi preizkus
V nalogi praviloma ne piše, kateri preizkus uporabiti. Najprej določi **enoto**, **spremenljivke in njihov tip** ter **koliko vzorcev** imaš, šele nato izberi preizkus.

| Kaj opisuje naloga | Preizkus |
|---|---|
| ena številska spremenljivka, primerjava z mejno ali obljubljeno vrednostjo | t (ali z, če je σ znan) za eno sredino |
| iste enote izmerjene dvakrat (prej in potem, levo in desno) | t za dvojice na razlikah |
| dve ločeni skupini enot, ena številska spremenljivka | Welchev t (Student le, če so variance izrecno enake) |
| tri ali več skupin, ena številska spremenljivka | enofaktorska ANOVA (F) |
| zahteva glede izenačenosti, razpršenosti, natančnosti | χ² za varianco (ena skupina) ali F (dve skupini) |
| »delež«, »odstotek« enot z lastnostjo, velik vzorec | z za delež |
| dve opisni spremenljivki, »ali sta povezani« | χ² (kontingenca; 2 × 2 = asociacija) |
| ena opisna spremenljivka, »ali je porazdelitev enakomerna / takšna, kot trdijo« | χ² skladnosti |
| dve številski spremenljivki, »ali sta linearno povezani« | t za korelacijski koeficient (ali za b₁) |
| številska Y pojasnjena z več spremenljivkami | multipla regresija (F za model, t za koeficiente) |

### Predpostavke na enem mestu
- **Preizkusi o sredinah (t, ANOVA):** spremenljivka je v populaciji vsaj približno normalno porazdeljena; pri ANOVA še enake variance v skupinah. Pri velikih vzorcih je normalnost manj pomembna.
- **Preizkusi o varianci (χ², F):** normalnost je zelo pomembna; F za dve varianci je na odstopanja posebej občutljiv.
- **Delež (z):** n · Π₀ > 5 in n · (1 − Π₀) > 5.
- **χ² za opisne spremenljivke:** neodvisna opazovanja (vsaka enota enkrat) in dovolj velike pričakovane frekvence (Cochranovo pravilo spodaj).
- **Regresija:** linearnost, normalno porazdeljene napake, homoskedastičnost, neodvisne napake; pri multipli še n > k in brez pretirane multikolinearnosti.

## Preizkus domneve o eni aritmetični sredini

### Standardni odklon populacije je znan (z)
- Predpostavka: spremenljivka je v populaciji porazdeljena normalno, σ poznamo.
- **z = (ȳ − μ₀) / SE(ȳ)**, kjer je **SE(ȳ) = σ / √n**.
- Kritične vrednosti: dvostranski preizkus ±z(α/2), enostranski z(α). Pri α = 0,05 sta to ±1,96 oziroma 1,645.

### Standardni odklon populacije ni znan (t)
- σ ocenimo z vzorčnim standardnim odklonom s. Ker je to dodatna negotovost, namesto z uporabimo **t**.
- **t = (ȳ − μ₀) / se(ȳ)**, kjer je **se(ȳ) = s / √n**, stopinj prostosti **m = n − 1**.
- Porazdelitev t je podobna normalni, a ima debelejša repa. Z večanjem m se ji približuje.

> **Zgled (avtomat za kavo).** Avtomat naj bi natočil 200 ml. Lastnik sumi, da toči premalo. V 12 skodelicah izmeri povprečje 196,8 ml in standardni odklon 4,5 ml.
> - H₀: μ = 200, H₁: μ < 200 (enostranski preizkus, kritično območje na levi).
> - se(ȳ) = 4,5 / √12 = 1,299; t = (196,8 − 200) / 1,299 = **−2,46**; m = 11.
> - Kritična vrednost pri α = 0,05 je −1,796. Ker je −2,46 < −1,796, **H₀ zavrnemo** (p = 0,016).
> - Sklep: avtomat v povprečju natoči manj kot 200 ml. Pri α = 0,01 (kritična vrednost −2,718) tega še ne bi mogli trditi.

## Dve aritmetični sredini

### Odvisna vzorca (preizkus dvojic)
- Iste enote opazujemo dvakrat (prej in potem) ali pa so enote smiselno združene v pare.
- Dve meritvi pretvorimo v **eno spremenljivko, razliko d = y₁ − y₂**, in naredimo preizkus o eni sredini na razlikah.
- **t = (d̄ − A₀) / se(d̄)**, **se(d̄) = s_D / √n**, **m = n − 1**, kjer je n število dvojic. Najpogosteje je A₀ = 0.
- Pri enostranskem preizkusu pazi na **smer razlike**: če odštevaš »prej − potem« in pričakuješ znižanje, je H₁: μ_D > 0.

> **Zgled (tečaj varčne vožnje).** Osmim voznikom izmerimo porabo goriva pred tečajem in po njem. Razlike (prej − potem) so 0,5, 0,1, 0,8, 0,1, 0,1, 0,7, 0,2 in 0,1 l/100 km.
> - d̄ = 0,325; s_D = 0,296; se(d̄) = 0,296 / √8 = 0,105.
> - H₀: μ_D = 0, H₁: μ_D > 0; t = 0,325 / 0,105 = **3,10**; m = 7.
> - Kritična vrednost pri α = 0,05 je 1,895 (pri α = 0,01 je 2,998). H₀ zavrnemo: poraba se je po tečaju v povprečju znižala.

### Neodvisna vzorca (preizkus skupin)
- Dve populaciji, iz vsake svoj slučajni vzorec; velikosti vzorcev sta lahko različni.
- H₀: μ₁ − μ₂ = A₀ (najpogosteje 0, torej μ₁ = μ₂).
- Katero različico uporabimo, je odvisno od **predpostavke o enakih variancah** (homogenost varianc):

| | Enaki varianci (Student) | Različni varianci (Welch) |
|---|---|---|
| standardna napaka razlike | s_skupni · √((n₁ + n₂) / (n₁ · n₂)) | √(s₁²/n₁ + s₂²/n₂) |
| skupna varianca | s² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²) / (n₁ + n₂ − 2) | je ne računamo |
| stopinje prostosti | n₁ + n₂ − 2 | po Welchevi formuli, **zaokroženo navzdol** |
- **Welcheve stopinje prostosti:** m = (s₁²/n₁ + s₂²/n₂)² / [(s₁²/n₁)² / (n₁ − 1) + (s₂²/n₂)² / (n₂ − 1)]. Vrednost **vedno zaokrožimo navzdol** (bolj previdno, večja kritična vrednost).

- **Če v nalogi ni izrecno rečeno, da sta varianci enaki, ravnamo, kot da nista**, in uporabimo Welchev preizkus. Ta da zanesljiv sklep tudi, kadar sta varianci v resnici enaki.
- Enakosti varianc ni priporočljivo najprej preverjati s posebnim preizkusom: z več zaporednimi preizkusi izgubimo nadzor nad skupno verjetnostjo napake 1. vrste.

> **Zgled (dve poslovalnici).** Čakanje na postrežbo: poslovalnica A n₁ = 14, ȳ₁ = 6,8 min, s₁ = 1,9; poslovalnica B n₂ = 11, ȳ₂ = 5,2 min, s₂ = 1,1. Ali se povprečna časa razlikujeta?
> - Enakost varianc ni podana, zato Welch: se = √(1,9²/14 + 1,1²/11) = √(0,258 + 0,110) = 0,607.
> - t_W = (6,8 − 5,2) / 0,607 = **2,64**; m = 21,4 → **21**.
> - Kritična vrednost (dvostransko, α = 0,05) je ±2,080. H₀ zavrnemo (p = 0,015): povprečna časa čakanja se razlikujeta.

## Enofaktorska analiza variance (ANOVA)

### Zakaj ne več t-preizkusov
- Primerjamo **tri ali več** aritmetičnih sredin hkrati. Z več zaporednimi t-preizkusi po parih bi skupna verjetnost napake 1. vrste narasla nad α.
- H₀: μ₁ = μ₂ = … = μ_k. H₁: **vsaj ena** sredina se razlikuje od ostalih (ne: vse so različne).
- Predpostavki: normalna porazdelitev v vsaki skupini in **enake variance** v skupinah.

### Ideja in Fisherjeva tabela
- Celotno variabilnost razdelimo na del **med skupinami** (pojasnjen s faktorjem) in del **znotraj skupin** (nepojasnjen, slučajen).
- Če so sredine v resnici enake, sta oceni variance iz obeh delov podobni in je F blizu 1. Velik F pomeni, da se skupine razlikujejo bolj, kot bi pričakovali po naključju.

| Vir | Vsota kvadratov | Stopinje prostosti | Ocena variance |
|---|---|---|---|
| med skupinami | k_k = Σ n_j (ȳ_j − ȳ)² | m₁ = k − 1 | s_k² = k_k / (k − 1) |
| znotraj skupin | k_e = Σ (n_j − 1) s_j² | m₂ = n − k | s_e² = k_e / (n − k) |
| skupaj | k_y = k_k + k_e | n − 1 | |

- **F = s_k² / s_e²**. Kritično območje je **vedno samo na desni**: H₀ zavrnemo, če je F večji od kritične vrednosti F(m₁, m₂, α).
- ANOVA pove le, **ali** se sredine razlikujejo, ne pa **katere**. Za to sledi post-hoc analiza (primerjave po parih s popravkom, npr. Bonferroni).
- **Homogenost varianc** preverimo z **Levenovim preizkusom** (H₀: variance v skupinah so enake). Če H₀ ne zavrnemo, je predpostavka ANOVA sprejemljiva.
- **Post-hoc analiza:** Bonferronijev popravek pri večkratnih primerjavah po parih (vsaka primerjava pri strožji ravni α / število primerjav) ali razvrstitev skupin v **homogene podmnožice** (skupine, med katerimi ni značilnih razlik).
- **Bonferroni:** pri k skupinah je k(k − 1)/2 primerjav po parih. Vsako izvedemo pri ravni α / število primerjav, da skupna verjetnost napake 1. vrste ne preseže α. Popravek je preprost, a strog (konzervativen): pri veliko primerjavah težje zazna resnične razlike. Zgled: 4 skupine → 6 primerjav, pri skupni α = 5 % je raven za posamezno primerjavo 0,05 / 6 ≈ 0,0083.
- **Gabrielov preizkus** primerja pare skupin s porazdelitvijo studentiziranega maksimalnega modula in izpiše **homogene podmnožice** sredin. Uporaben je tudi, ko skupine niso enako velike; če se velikosti skupin zelo razlikujejo, postane preveč popustljiv (liberalen), torej prepogosto pokaže razliko.
- **Sklep piši previdno:** »vsaj ena povprečna vrednost se razlikuje«, ne »vse se razlikujejo«.
- V računalniškem izpisu ANOVA (funkcija aov, nato summary) prebereš stopinje prostosti (Df), vsote kvadratov (Sum Sq), oceni varianc (Mean Sq), F in p-vrednost. Skupino najprej pretvoriš v faktor.

> **Zgled (tri izmene).** Število sestavljenih izdelkov na uro, po pet delavcev v vsaki izmeni: jutranja 12, 14, 11, 15, 13; popoldanska 16, 15, 18, 17, 14; nočna 13, 12, 14, 11, 15.
> - Povprečja skupin: 13, 16 in 13; skupno povprečje 14.
> - k_k = 5·(13 − 14)² + 5·(16 − 14)² + 5·(13 − 14)² = 30; k_e = 10 + 10 + 10 = 30.
> - s_k² = 30 / 2 = 15; s_e² = 30 / 12 = 2,5; **F = 6,0**; m₁ = 2, m₂ = 12.
> - Kritična vrednost pri α = 0,05 je 3,89. H₀ zavrnemo (p = 0,016): povprečna storilnost ni enaka v vseh izmenah. Pri α = 0,01 (6,93) je ne bi zavrnili.

## Preizkusi o varianci in o deležu

### Ena varianca (χ²)
- Varianca je mera raznolikosti. Preizkus uporabimo, kadar je zahteva postavljena za izenačenost (npr. standardni odklon ne sme preseči neke vrednosti).
- **χ² = (n − 1) · s² / σ₀²**, **m = n − 1**. Predpostavka: normalna porazdelitev.
- Pazi: zahteva je pogosto dana kot **standardni odklon**, v formulo pa gre **varianca** (kvadrat).
- Porazdelitev χ² ni simetrična. V tabeli so zgornje kritične meje; spodnjo mejo za α odčitamo kot zgornjo mejo za 1 − α.

> **Zgled (polnilni stroj).** Standardni odklon polnitve ne sme preseči 2 g. V vzorcu 16 zavitkov je s² = 6,5 g².
> - H₀: σ² = 4, H₁: σ² > 4; χ² = 15 · 6,5 / 4 = **24,4**; m = 15.
> - Kritična vrednost pri α = 0,05 je 25,0. Ker je 24,4 < 25,0, H₀ **ne moremo zavrniti** (p = 0,059). Ne moremo trditi, da stroj krši zahtevo.

### Dve varianci (F)
- **F = s₁² / s₂²**, **m₁ = n₁ − 1**, **m₂ = n₂ − 1**. Predpostavka: normalna porazdelitev v obeh populacijah.
- Pri dvostranskem preizkusu ima kritično območje dva dela. Spodnjo kritično mejo dobimo kot **obratno vrednost** zgornje meje z **zamenjanima** stopinjama prostosti: F(m₁, m₂, 1 − α) = 1 / F(m₂, m₁, α).
- Ta preizkus je zelo občutljiv na odstopanje od normalne porazdelitve. Sorodna preizkusa sta Levenov in Bartlettov.
> **Zgled (dve pekarni).** Teža hlebcev: pekarna A n₁ = 10, s₁² = 36 g²; pekarna B n₂ = 13, s₂² = 16 g². Ali je izenačenost teže v pekarnah enaka?
> - H₀: σ₁² = σ₂², H₁: σ₁² ≠ σ₂²; F = 36 / 16 = **2,25**; m₁ = 9, m₂ = 12.
> - Zgornja kritična meja F(9, 12, 0,025) = 3,44; spodnja = 1 / F(12, 9, 0,025) = 1 / 3,87 = **0,26**.
> - 0,26 < 2,25 < 3,44, zato H₀ **ne moremo zavrniti** (p = 0,19): razlike v izenačenosti teže ne moremo potrditi.
> - Past: spodnje meje ne odčitaš kot 1 / 3,44, ampak z **zamenjanima** stopinjama prostosti.

### Delež (z, velik vzorec)
- Vzorčni delež **p = n_a / n**, domnevni delež v populaciji Π₀.
- **z = (p − Π₀) / SE(p)**, **SE(p) = √(Π₀ (1 − Π₀) / n)**. V standardni napaki je **domnevni delež Π₀**, ne vzorčni p.
- Pogoj za uporabo: **n · Π₀ > 5 in n · (1 − Π₀) > 5**. Če ni izpolnjen, uporabimo binomski preizkus.

> **Zgled (program zvestobe).** Trgovec želi dokazati, da kartico zvestobe uporablja več kot 30 % kupcev. V vzorcu 200 kupcev jo ima 72.
> - p = 0,36; SE(p) = √(0,3 · 0,7 / 200) = 0,0324; z = (0,36 − 0,30) / 0,0324 = **1,85**.
> - H₁: Π > 0,30, kritična vrednost 1,645. H₀ zavrnemo (p = 0,032). Pri dvostranskem preizkusu (±1,96) je ne bi zavrnili.

## Neparametrični preizkusi namesto preizkusov o sredinah

| Parametrični preizkus | Neparametrična zamenjava | Kako deluje |
|---|---|---|
| ena sredina (z ali t) | preizkus s predznaki; Wilcoxonov preizkus predznačenih rangov | šteje pozitivne in negativne odklone; Wilcoxon rangira absolutne odklone in jim vrne predznak |
| dvojice (t) | preizkus s predznaki (urejenostne); Wilcoxonov preizkus predznačenih rangov (številske) | enako, na razlikah v dvojicah |
| dve neodvisni skupini (t ali t_W) | Mann-Whitneyjev U preizkus | rangira združena vzorca in primerja vsoti rangov |
| tri ali več skupin (ANOVA) | Kruskal-Wallisov preizkus | razširitev Mann-Whitneyjevega preizkusa na več skupin |

- Neparametrični preizkusi delajo z **rangi ali predznaki**, ne z izmerjenimi vrednostmi, zato so odporni na osamelce.
- Wilcoxonov preizkus predznačenih rangov predpostavlja **simetrično** porazdelitev.

## Povezanost opisnih spremenljivk: χ² preizkus

### Povezanost in odvisnost
- **Povezanost** je usklajeno gibanje vrednosti dveh spremenljivk. **Odvisnost** je vzročno-posledična povezanost: ena spremenljivka vpliva na drugo.
- Povezanost ne dokazuje vzročnosti. Navidezno povezanost lahko povzroči tretja spremenljivka.
- Vrsta analize glede na tip spremenljivk: številski → korelacija (Pearson) in regresija; urejenostni → korelacija rangov (Spearman); imenski → kontingenca.
| Kaj zanima | Spremenljivke | Metoda |
|---|---|---|
| povezanost (spremenljivki enakovredni) | številski | Pearsonova korelacija |
| povezanost | urejenostni | Spearmanova korelacija rangov |
| povezanost | imenski | kontingenca (χ²) |
| odvisnost (ena je pojasnjevana) | številska od številskih | regresijska analiza |
| odvisnost | številska od opisne | preizkus skupin (t), ANOVA |
| odvisnost | opisna od številskih | logit in probit modeli |

- **Deterministična (funkcijska)** odvisnost: vrednost Y natančno določajo vrednosti X. **Stohastična (regresijska)**: Y = f(X) + slučajna napaka; zakonitost se pokaže šele na večjem številu enot, ko se individualni vplivi izničijo.
- Statistično odvisnosti ne dokažemo; dobimo pa podlago za razumevanje pojava in boljše odločanje.

### Kontingenčna tabela in pričakovane frekvence
- V kontingenčni tabeli so **opazovane frekvence** f za vse kombinacije kategorij dveh opisnih spremenljivk.
- **Pričakovana frekvenca** je frekvenca, ki bi jo v polju pričakovali, če spremenljivki ne bi bili povezani: **f′ = (vsota vrstice · vsota stolpca) / n**.
- **χ² = Σ (f − f′)² / f′**, sešteto po vseh poljih; **m = (K − 1)(G − 1)**, kjer sta K in G števili kategorij.
- H₀: spremenljivki nista povezani. Kritično območje je samo na desni. Velik χ² pomeni velika odstopanja od nepovezanosti.
- **Cochranovo pravilo:** pričakovana frekvenca naj bo **vsaj 5 v vsaj 80 % polj** in v **nobenem polju manjša od 1**. Če pravilo ni izpolnjeno, ima preizkus manjšo moč; povečamo vzorec ali **združimo kategorije**.
- Predpostavka: opazovanja so **neodvisna**, vsako enoto štejemo samo enkrat.
- χ² pove le, **ali** sta spremenljivki povezani, ne pa **kako**. Vsebino povezanosti razbereš iz **relativnih struktur** (npr. deleži po vrsticah: kateri način plačila je pri kateri skupini pogostejši).

> **Zgled (način plačila in starost).** 200 kupcev: mlajši (100) plačajo z gotovino 20, s kartico 45, s telefonom 35; starejši (100) z gotovino 40, s kartico 45, s telefonom 15.
> - Vsote stolpcev 60, 90, 50; pričakovane frekvence v obeh vrsticah 30, 45, 25.
> - χ² = 2 · (10² / 30) + 0 + 2 · (10² / 25) = 6,67 + 8 = **14,67**; m = (2 − 1)(3 − 1) = 2.
> - Kritična vrednost pri α = 0,05 je 5,99. H₀ zavrnemo: način plačila je povezan s starostjo.

### Asociacija (tabela 2 × 2)
- Poseben primer kontingence z najmanjšo tabelo; m = 1, kritična vrednost pri α = 0,05 je 3,84.
- Pravilo: **v vseh poljih naj bo pričakovana frekvenca vsaj 5**.
- **Yatesov popravek** od vsakega absolutnega odstopanja odšteje 0,5: χ² = Σ (|f − f′| − 0,5)² / f′. Prepreči podcenjevanje p-vrednosti pri majhnih vzorcih, lahko pa je pretiran.
> **Zgled (obisk vaj in kolokvij).** 60 študentov: med 34, ki so redno hodili na vaje, jih je kolokvij opravilo 26; med 26, ki niso, 12.
> - Vsote: vrstici 34 in 26, stolpca (opravil / ni opravil) 38 in 22. Pričakovane frekvence: 34 · 38 / 60 = 21,53; 12,47; 16,47; 9,53 (vse ≥ 5).
> - Z Yatesovim popravkom: χ² = Σ (|f − f′| − 0,5)² / f′ = **4,60**; m = 1; kritična vrednost 3,84 → H₀ zavrnemo (p = 0,032).
> - Brez popravka bi dobili 5,83 (p = 0,016): popravek χ² zmanjša.
> - Kako: delež uspešnih je pri rednih obiskovalcih 26 / 34 = 76 %, pri ostalih 12 / 26 = 46 %.

### Preizkus skladnosti porazdelitve
- Ena opisna spremenljivka; preverjamo, ali se opazovana porazdelitev ujema s predpostavljeno (npr. enakomerno).
- Pričakovana frekvenca kategorije: **f′ = n · (predpostavljena verjetnost)**; pri enakomerni porazdelitvi f′ = n / K.
- **χ² = Σ (f − f′)² / f′**, **m = K − 1**.
- Za **zvezne** spremenljivke (razvrščene v razrede) lahko uporabimo tudi neparametrični **Kolmogorov-Smirnovov** preizkus.

> **Zgled (klici po dnevih).** Klicni center je v tednu prejel 300 klicev: pon 72, tor 55, sre 50, čet 58, pet 65. Pri enakomerni porazdelitvi pričakujemo 60 na dan.
> - χ² = (144 + 25 + 100 + 4 + 25) / 60 = **4,97**; m = 4; kritična vrednost 9,49.
> - H₀ ne moremo zavrniti (p = 0,29): ne moremo trditi, da klici niso enakomerno porazdeljeni po dnevih.

## Korelacija

### Kovarianca in korelacijski koeficient
- **Kovarianca** je absolutna mera linearne povezanosti: s_YX = Σ (y − ȳ)(x − x̄) / (n − 1). Njen predznak pove smer, velikost pa je odvisna od merskih enot.
- **Pearsonov korelacijski koeficient** kovarianco deli s standardnima odklonoma: **r = s_YX / (s_Y · s_X)**. Je brez enot in leži med −1 in 1.
- r = 0: ni **linearne** povezanosti (nelinearna je še vedno mogoča). r = ±1: točke ležijo natanko na premici.
- Mera je simetrična: r med Y in X je enak r med X in Y.

| Absolutna vrednost r | Moč linearne povezanosti |
|---|---|
| 0,0 do pod 0,1 | zelo šibka |
| 0,1 do pod 0,3 | šibka |
| 0,3 do pod 0,7 | srednje močna |
| 0,7 do pod 0,9 | močna |
| 0,9 do 1,0 | zelo močna |

### Preizkus domneve o korelacijskem koeficientu
- H₀: ρ = 0 (v populaciji ni linearne povezanosti).
- **t = r · √(n − 2) / √(1 − r²)**, **m = n − 2**.
- Značilnost je odvisna od velikosti vzorca: isti r je pri majhnem vzorcu lahko neznačilen, pri velikem pa značilen.

> **Zgled.** Pri 27 trgovinah je korelacija med oddaljenostjo od središča mesta in dnevnim prometom r = −0,45.
> - t = −0,45 · √25 / √(1 − 0,2025) = −2,25 / 0,893 = **−2,52**; m = 25; kritična vrednost ±2,060.
> - H₀ zavrnemo (p = 0,019): povezanost je negativna, srednje močna in statistično značilna.

### Korelacija rangov (Spearman)
- Za **urejenostne** spremenljivke ali kadar nas motijo osamelci. Vrednosti nadomestimo z rangi.
- **r_S = 1 − 6 · Σ d² / (n³ − n)**, kjer je d razlika rangov iste enote pri obeh spremenljivkah.
- Razlaga je enaka kot pri Pearsonovem koeficientu. Sorodna mera je Kendallov koeficient, ki šteje usklajene in neusklajene pare.
- **Kendallov τ:** par enot je **usklajen**, če ima enota, ki je višje po prvi spremenljivki, višji rang tudi po drugi, in **neusklajen**, če je obratno. Brez vezi je τ = (U − N) / (n(n − 1)/2), kjer je U število usklajenih in N število neusklajenih parov. Zgled: 6 izdelkov, 15 parov, 12 usklajenih in 3 neusklajeni → τ = 9 / 15 = **0,6**. Razpon je od −1 do 1, kot pri Spearmanovem koeficientu.
- **Preizkus** H₀: ρ_S = 0 pri n ≥ 10: t = r_S · √(n − 2) / √(1 − r_S²), m = n − 2 (neparametričen preizkus).

> **Zgled (dva ocenjevalca).** Ocenjevalca razvrstita šest prijav: rangi prvega 1, 2, 3, 4, 5, 6, drugega 2, 1, 4, 3, 6, 5. Razlike so ±1, Σ d² = 6.
> - r_S = 1 − 6 · 6 / (216 − 6) = **0,83**: močna pozitivna povezanost rangov (ocenjevalca se večinoma strinjata).
> - Pri 12 prijavah in r_S = 0,62 bi bil t = 0,62 · √10 / √(1 − 0,3844) = **2,50** > 2,228 (m = 10, α = 0,05): povezanost je značilna (p = 0,032).

## Enostavna linearna regresija

### Model in ocenjevanje
- **Odvisna spremenljivka** Y, **pojasnjevalna** (neodvisna) X. Najprej narišemo **razsevni grafikon**: smer, oblika (linearna ali ne), moč in osamelci.
- Model v populaciji: y = β₀ + β₁ x + ε. Ocena na vzorcu: **ŷ = b₀ + b₁ x**.
- **Metoda najmanjših kvadratov** izbere premico, pri kateri je vsota kvadratov ostankov Σ e² najmanjša. **Ostanek** je e = y − ŷ.
- **b₁ = Σ (y − ȳ)(x − x̄) / Σ (x − x̄)²** (regresijski koeficient, naklon); **b₀ = ȳ − b₁ x̄** (regresijska konstanta). Premica gre vedno skozi točko (x̄, ȳ).

### Razlaga parametrov
- **b₁:** če se X poveča za eno enoto, se Y **v povprečju** spremeni za b₁ enot. Vedno povej konkretno, z enotami naloge.
- **b₀:** ocenjena vrednost Y pri X = 0. Vsebinsko je smiselna le, če je X = 0 v opazovanem razponu.
- Napoved zunaj opazovanega razpona X je **ekstrapolacija** in je nezanesljiva.

### Kako dober je model
- Razčlenitev variabilnosti: **celotna = pojasnjena + nepojasnjena** (Σ (y − ȳ)² = Σ (ŷ − ȳ)² + Σ (y − ŷ)²).
- **Determinacijski koeficient r² = pojasnjena / celotna**: delež variabilnosti Y, ki ga pojasni X. Leži med 0 in 1; pri enostavni regresiji je enak kvadratu korelacijskega koeficienta.
- **Standardna napaka ocene s_e = √(Σ e² / (n − 2))**: tipično odstopanje dejanskih vrednosti od regresijske premice, v enotah Y.

### Preizkusi v regresiji
- **Regresijski koeficient:** H₀: β₁ = 0 (Y ni linearno odvisen od X). **t = b₁ / se(b₁)**, **se(b₁) = s_e / √Σ (x − x̄)²**, **m = n − 2**.
- **Model kot celota:** F = pojasnjena varianca / nepojasnjena varianca, m₁ = 1 in m₂ = n − 2. Pri enostavni regresiji je **F = t²** in oba preizkusa dasta isti sklep, enak tudi preizkusu o korelacijskem koeficientu.
| Vir variabilnosti Y | Vsota kvadratov | m | Ocena variance |
|---|---|---|---|
| pojasnjena (regresija) | k_R = Σ (ŷ − ȳ)² | 1 (v multipli k) | s_R² = k_R / m₁ |
| nepojasnjena (ostanki) | k_e = Σ (y − ŷ)² | n − 2 (v multipli n − k − 1) | s_e² = k_e / m₂ |
| skupaj | k_Y = Σ (y − ȳ)² | n − 1 | |

- F = s_R² / s_e². Pri zgledu z oglaševanjem spodaj: k_R = 105,66, k_e = 4,34, F = 105,66 / (4,34 / 4) = **97,3** ≈ t² = 9,9²; kritična vrednost F(1, 4) = 7,71.

> **Zgled (oglaševanje in prodaja).** Šest mesecev: stroški oglaševanja x = 1, 2, 3, 4, 5, 6 (tisoč €), prodaja y = 12, 15, 15, 20, 22, 24 (tisoč €).
> - x̄ = 3,5; ȳ = 18; Σ (x − x̄)² = 17,5; Σ (y − ȳ)(x − x̄) = 43; Σ (y − ȳ)² = 110.
> - b₁ = 43 / 17,5 = **2,46**; b₀ = 18 − 2,46 · 3,5 = **9,4**. Vsakih dodatnih tisoč € oglaševanja pomeni v povprečju 2,46 tisoč € več prodaje.
> - r² = 43² / (17,5 · 110) = **0,96**: oglaševanje pojasni 96 % variabilnosti prodaje. s_e = √(4,34 / 4) = 1,04 tisoč €.
> - se(b₁) = 1,04 / √17,5 = 0,249; t = 2,46 / 0,249 = **9,9**; m = 4; kritična vrednost ±2,776. Koeficient je statistično značilen.
> - Napoved pri x = 7 bi bila 26,6 tisoč €, a je to že ekstrapolacija.

### Predpostavke modela
- povezava je **linearna** v parametrih;
- slučajne napake so **normalno porazdeljene** s povprečjem 0 (preverimo s histogramom standardiziranih ostankov; vrednosti zunaj intervala od −3 do 3 so osamelci);
- **homoskedastičnost:** varianca napak je enaka pri vseh vrednostih X (v grafikonu ostankov je enakomeren pas; »pahljača« pomeni heteroskedastičnost);
- napake so med seboj **neodvisne**.
- Ukrepi ob kršitvah: dodamo manjkajočo pojasnjevalno spremenljivko, spremenljivke **logaritmiramo**, po premisleku izločimo izstopajočo enoto in jo obravnavamo posebej; pri heteroskedastičnosti lahko uporabimo robustne standardne napake.

### Kako zapišeš razlago
- **b₁:** »Če se [X] poveča za 1 [enoto X], se [Y] v povprečju poveča/zmanjša za [b₁] [enot Y].«
- **r:** »Linearna povezanost med [Y] in [X] je pozitivna/negativna in [moč po lestvici].«
- **r²:** »Z linearnim vplivom [X] pojasnimo [r² · 100] % variabilnosti [Y].«
- **Sklep preizkusa:** »Pri α = … zavrnemo H₀ (oziroma je ne moremo zavrniti) in sklepamo, da …« – vedno z besedami naloge.

## Multipla regresija

### Model
- Več pojasnjevalnih spremenljivk hkrati: **ŷ = b₀ + b₁ x₁ + b₂ x₂ + … + b_k x_k**.
- **Parcialni regresijski koeficient b_j:** če se x_j poveča za eno enoto, se Y v povprečju spremeni za b_j enot, **ob nespremenjenih ostalih pojasnjevalnih spremenljivkah** (ceteris paribus).
- Koeficient iste spremenljivke se v multiplem modelu praviloma razlikuje od koeficienta v enostavnem, ker je iz njega izločen vpliv drugih spremenljivk.

### Umetna (slamnata) spremenljivka
- Opisno lastnost z dvema vrednostma vključimo kot spremenljivko z vrednostma **0 in 1**.
- Njen koeficient pove, za koliko se Y **v povprečju razlikuje** med skupino z vrednostjo 1 in skupino z vrednostjo 0, pri enakih ostalih spremenljivkah.
- Skupina z vrednostjo 0 je **bazna (referenčna)**. Umetna spremenljivka premakne le **konstanto**: pri x_D = 1 je konstanta b₀ + b_D, nakloni ostanejo enaki.
- Opisna spremenljivka z **m kategorijami** potrebuje **m − 1 umetnih spremenljivk**; izpuščena kategorija je bazna. Z m spremenljivkami bi nastala popolna multikolinearnost (**past umetnih spremenljivk**). Primer: vrsta vozila (kolo, skuter, avto) → dve spremenljivki, skuter (0/1) in avto (0/1); kolo je bazno.
- Če želimo, da ima skupina tudi drugačen naklon, dodamo **zmnožek** umetne in številske spremenljivke (x_D · x_j).

### Kakovost in preizkusi
- **Koeficient multiple determinacije R²:** delež variabilnosti Y, ki ga pojasnijo vse pojasnjevalne spremenljivke skupaj. Z dodajanjem spremenljivk se R² nikoli ne zmanjša.
- **Popravljeni R²** upošteva število spremenljivk: popravljeni R² = 1 − (1 − R²) · (n − 1) / (n − k − 1). Z njim primerjamo modele z različnim številom spremenljivk.
- **Preizkus modela kot celote (F):** H₀: β₁ = β₂ = … = β_k = 0; **m₁ = k**, **m₂ = n − k − 1**. Zavrnitev pomeni, da je vsaj en koeficient različen od 0.
- **Preizkus posameznega koeficienta (t):** H₀: β_j = 0; t = b_j / se(b_j), **m = n − k − 1**. Če H₀ ne zavrnemo, spremenljivka ob prisotnosti ostalih ne prispeva značilno in jo lahko izpustimo.
- **Koeficient parcialne korelacije:** povezanost med Y in eno pojasnjevalno spremenljivko, ko iz obeh izločimo vpliv ostalih.
  - Izračunamo ga kot korelacijo **ostankov**: ostanke regresije Y na ostale spremenljivke koreliramo z ostanki regresije x_j na ostale spremenljivke.
- **Koeficient multiple korelacije R = √R²:** moč linearne povezanosti med Y in vsemi pojasnjevalnimi skupaj (razlaga po lestvici, brez predznaka).
- Pred ocenjevanjem pogledamo **matriko razsevnih grafikonov** (Y z vsako x_j) in **korelacijsko matriko** (kvadratna, simetrična, na diagonali 1). Korelacija z dihotomno spremenljivko (0/1) je **točkovna biserialna korelacija**.

### Izbira boljšega modela
- parcialni koeficienti so **značilni** (neznačilno spremenljivko obdržimo le, če to zahteva vsebina);
- čim **večji delež pojasnjene variabilnosti** (višji popravljeni R², nižji s_e);
- **načelo varčnosti (parsimoničnosti):** model naj bo toliko zapleten, kot je potrebno, in ne bolj.

### Multikolinearnost
- Pojasnjevalne spremenljivke so med seboj močno povezane, zato modela ne moremo zanesljivo ločiti na posamezne vplive.
- Značilen znak: **visok R² in hkrati neznačilni posamezni koeficienti**.
- Mera: **VIF_j = 1 / (1 − r_j²)**, kjer je r_j² determinacijski koeficient regresije spremenljivke x_j na ostale pojasnjevalne. Vrednosti pod 5 običajno ne pomenijo težave.
- **VIF > 5** pomeni pretirano multikolinearnost: problematično spremenljivko izpustimo ali spremenljivke združimo. Primer: r_j² = 0,84 → VIF = 1 / 0,16 = **6,25** (preveč).
- Nekaj multikolinearnosti je vedno prisotne, ker pojasnjevalne spremenljivke praviloma niso neodvisne.

### Kako bereš računalniški izpis
| V izpisu | Kaj pomeni |
|---|---|
| Estimate (koeficient) | ocene b₀, b₁, …, b_k |
| Std. Error | standardna napaka ocene koeficienta |
| t value | koeficient / standardna napaka |
| Pr(>∣t∣) | p-vrednost **dvostranskega** preizkusa H₀: β_j = 0 |
| Residual standard error | s_e, s stopinjami prostosti n − k − 1 |
| Multiple R-squared, Adjusted R-squared | R² in popravljeni R² |
| F-statistic in njena p-vrednost | preizkus modela kot celote |

- Za **enostranski** preizkus p-vrednost iz izpisa razpoloviš, če ima ocena predznak, ki ga napoveduje H₁.
- Iz stopinj prostosti ostanka izračunaš velikost vzorca: **n = m + k + 1**.

> **Zgled (poraba energije).** Mesečna poraba elektrike (kWh) v 40 gospodinjstvih, tri pojasnjevalne spremenljivke; pojasnjena vsota kvadratov 5400, nepojasnjena 1800.
> - R² = 5400 / 7200 = **0,75**; popravljeni R² = 1 − 0,25 · 39 / 36 = **0,73**.
> - F = (5400 / 3) / (1800 / 36) = 1800 / 50 = **36**; m₁ = 3, m₂ = 36; kritična vrednost 2,87. Model kot celota je značilen.
> - s_e = √50 = 7,07 kWh; posamezni koeficient je značilen (α = 0,05), če je |t| > 2,03.
> **Zgled (čas dostave paketov).** Kurirska služba za 50 dostav oceni model: čas dostave (min) = 8,0 + 2,4 · razdalja (km) + 1,8 · število postankov + 6,5 · dež (1 = dežuje, 0 = ne). Skupna vsota kvadratov 4800, pojasnjena 3600.
> - R² = 3600 / 4800 = **0,75**; popravljeni R² = 1 − (1200 / 46) / (4800 / 49) = **0,73**; s_e = √(1200 / 46) = 5,1 min.
> - F = (3600 / 3) / (1200 / 46) = **46**; m₁ = 3, m₂ = 46; kritična vrednost 2,81 → model kot celota je značilen.
> - Dež: b = 6,5, se = 2,48 → t = **2,62** > 2,013 (m = 46): v dežju je dostava pri enaki razdalji in enakem številu postankov v povprečju 6,5 min daljša (značilno, p = 0,012).
> - Postanki: b = 1,8, se = 1,2 → t = **1,5** < 2,013 (p = 0,14): ob ostalih spremenljivkah niso značilni; po načelu varčnosti jih lahko izpustimo, če jih vsebina ne zahteva.
> - Razdalja: vsak dodaten km pomeni v povprečju 2,4 min daljšo dostavo, ceteris paribus.
`;

const IZPIT = `
## Kje je ostala snov
- Snov do vzorčenja, intervalne ocene in velikosti vzorca je v zapiskih 1. kolokvija, preizkusi domnev, analiza odvisnosti in regresija pa v zapiskih 2. kolokvija.
- Spodaj je snov, ki pride na vrsto po 2. kolokviju: časovne vrste.

## Časovne vrste in kazalci dinamike

### Kaj je časovna vrsta
- **Časovna vrsta** je zaporedje vrednosti pojava, opazovanih v enakih časovnih presledkih.
- **Trenutna (momentna)** vrsta: pojav obstaja ves čas in ga izmerimo na določen trenutek (npr. število zaposlenih na zadnji dan meseca). Vrednosti ni smiselno seštevati.
- **Razmična (intervalna)** vrsta: pojav se »zgodi« v obdobju (npr. mesečna prodaja). Vrednosti lahko seštevamo.
- Presečni podatki: več enot v enem trenutku. Časovna vrsta: ena enota skozi čas. **Panel:** več enot skozi čas.
- Vrsto najprej prikažemo z **linijskim grafikonom**, ki pokaže smer in obliko gibanja.

### Kazalci dinamike
| Kazalec | Formula | Kaj pove |
|---|---|---|
| indeks s stalno osnovo | I = 100 · Y_t / Y_0 | raven glede na izbrano osnovno obdobje |
| verižni indeks | V_t = 100 · Y_t / Y_(t−1) | raven glede na predhodno obdobje |
| koeficient dinamike | K_t = Y_t / Y_(t−1) | kolikokratnik predhodne vrednosti |
| stopnja rasti | S_t = V_t − 100 | odstotna sprememba glede na predhodno obdobje |

- **Povprečni koeficient dinamike** je **geometrijska** sredina koeficientov: K̄ = (Y_zadnji / Y_prvi)^(1 / (N − 1)), kjer je N število členov vrste. Povprečna stopnja rasti je (K̄ − 1) · 100 %.
- Aritmetična sredina verižnih indeksov ni pravilna, ker se rast obrestuje.

> **Zgled.** Število naročnikov (v tisoč) v letih 2019 do 2023: 40, 44, 50, 53, 58.
> - Indeksi z osnovo 2019: 100, 110, 125, 132,5 in 145. Verižni indeksi: 110,0, 113,6, 106,0 in 109,4.
> - Povprečni koeficient dinamike: (58 / 40)^(1/4) = 1,0973; povprečna letna stopnja rasti je **9,7 %**.

## Sestavine časovne vrste in trend

### Štiri sestavine
- **Trend (T):** dolgoročna smer razvoja.
- **Ciklična sestavina (C):** večletna nihanja okoli trenda (npr. gospodarski cikli).
- **Periodična ali sezonska sestavina (S):** nihanja, ki se ponavljajo znotraj leta (ali druge stalne periode).
- **Iregularna sestavina (I):** slučajni, nepredvidljivi vplivi.
- Aditivni model: Y = T + C + S + I. **Multiplikativni model:** Y = T · C · S · I (sezonski vpliv kot indeks).

### Linearni trend
- **T = a + b · t**. Trend ocenimo z metodo najmanjših kvadratov, čas pa je pojasnjevalna spremenljivka.
- Račun poenostavimo, če čas označimo tako, da je **Σ t = 0** (pri lihem številu let …, −2, −1, 0, 1, 2, …). Potem velja **a = ȳ** in **b = Σ t·y / Σ t²**.
- **a** je vrednost trenda v izhodiščnem obdobju (t = 0), **b** povprečna absolutna sprememba pojava na časovno enoto.
- Linearni trend je primeren, kadar so **absolutne spremembe** (prve diference) približno enake.

> **Zgled.** Naročniki 40, 44, 50, 53, 58 (t = −2, …, 2).
> - a = 245 / 5 = **49**; b = (−80 − 44 + 0 + 53 + 116) / 10 = **4,5**. Število naročnikov raste v povprečju za 4,5 tisoč na leto.
> - Napoved za leto 2025 (t = 4): 49 + 4,5 · 4 = **67 tisoč**.

### Eksponentni trend
- **T = a · b^t**. Primeren je, kadar so približno enaki **verižni indeksi** (relativne spremembe).
- Ocenimo ga z logaritmiranjem: log T = log a + t · log b, kar je linearna funkcija časa.
- **b** je povprečni koeficient dinamike; (b − 1) · 100 % je povprečna stopnja rasti na časovno enoto.

### Drseče sredine
- Vrsto zgladimo tako, da vsako vrednost nadomestimo s povprečjem nekaj sosednjih členov.
- Če je število členov enako dolžini periode (npr. 4 pri četrtletnih, 12 pri mesečnih podatkih), drseče sredine **izločijo sezonsko in iregularno sestavino**; ostaneta trend in cikel.
- Pri sodem številu členov sredine **centriramo** (povprečje dveh zaporednih drsečih sredin), da pripadajo točno določenemu obdobju. Na začetku in koncu vrste nekaj vrednosti izgubimo.

## Sezonska sestavina

### Sezonski indeksi
- **Sezonski indeks** pove, za koliko odstotkov je pojav v posamezni sezoni običajno nad ali pod trendom (cikel vključen). Indeks 130 pomeni 30 % nad, indeks 80 pa 20 % pod.
- Postopek (metoda razmerij do drsečih sredin): 1) centrirane drseče sredine, 2) razmerje dejanska vrednost / drseča sredina · 100, 3) povprečje razmerij za isto sezono, 4) popravek, da je **povprečje sezonskih indeksov 100** (vsota 400 pri četrtletnih, 1200 pri mesečnih podatkih).

### Desezoniranje in napoved
- **Desezonirana vrednost = dejanska vrednost / sezonski indeks · 100.** Z njo primerjamo obdobja brez vpliva sezone.
- **Napoved = vrednost trenda · sezonski indeks / 100.**

> **Zgled.** Sezonski indeksi četrtletij so 80, 95, 130 in 95 (vsota 400). Trend za 3. četrtletje prihodnjega leta je 240 enot.
> - Napoved: 240 · 1,30 = **312 enot**.
> - Če je bila v nekem 3. četrtletju dejanska prodaja 286 enot, je desezonirana vrednost 286 / 1,30 = **220 enot**.
`;

module.exports = { K2, IZPIT };
