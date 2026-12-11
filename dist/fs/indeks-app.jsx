import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  GraduationCap, BookOpen, ChevronLeft, ChevronRight, FileText,
  CheckCircle2, XCircle, RotateCcw, Trophy, Layers, Lock,
  BarChart3, Brain, Shuffle, Check, X, Moon, Sun, ChevronDown, Calculator, LogOut, Users, Sigma, Search,
  Swords, UserPlus, Pencil, UserRound, Crown, Clock, Zap, Bookmark, BookmarkCheck, ChevronUp, ChevronsDownUp, ChevronsUpDown, List, ListChecks, Plus, Headphones, Play, Pause, Volume2, VolumeX, Mail, Copy, Bell
} from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { createPortal } from "react-dom";

/* =========================================================================
   semester {id, year, name, subjects} -> predmet -> parts (kolokviji + izpit)
   part: { id, name, type, notes?, decks:[{id,name,questions}], flashcards:[{id,name,cards}] }
   Vprašanje: { q, options:[...], correct:<index>, explanation }
   Kartica:   { front, back }
   ========================================================================= */
const DATA = [{"id":"fs-rrp-y1s1","name":"1. semester","year":1,"smer":"rrp","subjects":[{"id":"fs-zgled","name":"ZGLED: testni predmet (ni prava vsebina)","tier":"C","smer":"rrp","parts":[{"id":"k1","name":"1. kolokvij","type":"kolokvij","notes":"<h2>O tem zgledu</h2>\n<div class=\"tip\">To je <b>testni predmet</b> za preizkus svežnja FS (matematični zapis, slike, kviz). Zamenja ga prava vsebina.</div>\n<h2>Ravnotežje togega telesa v ravnini</h2>\n<p>Telo miruje, ko sta vsota sil in vsota momentov enaki nič:</p>\n<p>$$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_A = 0$$</p>\n<ul><li>Točko $A$ za momentno enačbo izberi v podpori z največ neznankami, da odpadejo iz enačbe.</li>\n<li>Zvezno obremenitev $q$ na dolžini $a$ nadomesti z rezultanto $R = q \\cdot a$ v težišču lika obremenitve (pri enakomerni na sredini, $a/2$).</li>\n<li>Moment sile okoli točke: $M = F \\cdot d$, kjer je $d$ pravokotna razdalja od točke do nosilke sile; pozitivno v nasprotni smeri urinega kazalca.</li></ul>\n<h2>Podpore</h2>\n<ul><li><b>Nepomična podpora</b>: dve neznanki ($A_x$, $A_y$).</li><li><b>Pomična podpora</b>: ena neznanka, pravokotno na podlago.</li><li><b>Vpetje</b>: tri neznanke ($A_x$, $A_y$, $M_A$).</li></ul>","decks":[{"id":"fs-zgled-k1-osnove","name":"Zgled: ravnotežje, nosilec in paličje","calc":true,"questions":[{"id":"i43b13e8083","q":"Prostoležeči nosilec na sliki (razpon 6 m) nosi točkovno silo 12 kN na razdalji 2 m od podpore A in enakomerno zvezno obremenitev 4 kN/m na zadnjih 3 m. Kolikšna je reakcija v podpori B?","options":["13 kN","11 kN","12 kN","8 kN"],"correct":0,"explanation":"Momentna enačba okoli A (rezultanta zvezne obremenitve $R = 4 \\cdot 3 = 12$ kN deluje 4,5 m od A): $$B_y \\cdot 6 - 12 \\cdot 2 - 12 \\cdot 4{,}5 = 0 \\;\\Rightarrow\\; B_y = \\frac{78}{6} = 13\\ \\text{kN}$$ Iz $\\sum F_y = 0$ sledi še $A_y = 24 - 13 = 11$ kN.","wrong":{"11 kN":"To je reakcija v A ($A_y$), ne v B.","12 kN":"Polovica vseh navpičnih sil (24 kN / 2) velja samo za simetrično obremenitev."},"givenFig":"fs-zgled-nosilec","fig":"fs-zgled-nosilec-r"},{"id":"i52cf2bf4d9","q":"Kolikšna je rezultanta enakomerne zvezne obremenitve $q = 4\\ \\text{kN/m}$ na dolžini $a = 3\\ \\text{m}$ in kje prijemlje?","options":["$R = 12\\ \\text{kN}$, na sredini ($a/2$)","$R = 12\\ \\text{kN}$, na začetku obremenitve","$R = 1{,}33\\ \\text{kN}$, na sredini ($a/2$)","$R = 6\\ \\text{kN}$, v tretjini ($a/3$)"],"correct":0,"explanation":"$R = q \\cdot a = 4 \\cdot 3 = 12$ kN. Pri enakomerni obremenitvi je težišče pravokotnika na sredini, $a/2 = 1{,}5$ m od začetka. (V tretjini prijemlje rezultanta trikotne obremenitve, ki je $R = q\\,a/2$.)"},{"id":"idc80833f0c","q":"Trikotno paličje na sliki ima podpori A in B 4 m narazen, vozlišče C je 2 m nad sredino. V C deluje sila 10 kN navzdol. Kolikšna je sila v spodnji palici 1 (A–B)?","options":["5 kN (natezna)","5 kN (tlačna)","7,07 kN (tlačna)","10 kN (natezna)"],"correct":0,"explanation":"Poševni palici oklepata z vodoravnico $45^\\circ$. Vozlišče C: $2\\,N_{AC} \\sin 45^\\circ = -10$, zato $N_{AC} = N_{BC} = -7{,}07$ kN (tlak). Vozlišče A: $N_{AB} + N_{AC} \\cos 45^\\circ = 0 \\Rightarrow N_{AB} = +5$ kN, palica je natezna.","wrong":{"7,07 kN (tlačna)":"To je sila v poševnih palicah 2 in 3, ne v spodnji palici."},"givenFig":"fs-zgled-palicje"},{"id":"ib088271447","q":"Breme visi na dveh enakih vrveh, ki z vodoravnico oklepata 30° (slika). Teža bremena je G = 200 N. Kolikšna je sila v vsaki vrvi?","options":["200 N","100 N","115,5 N","400 N"],"correct":0,"explanation":"Vodoravni komponenti se izničita, navpični nosita težo: $$2F \\sin 30^\\circ = G \\;\\Rightarrow\\; F = \\frac{G}{2 \\sin 30^\\circ} = \\frac{200}{2 \\cdot 0{,}5} = 200\\ \\text{N}$$ Pri plitvem kotu je sila v vrvi lahko večja od polovice teže, pri $30^\\circ$ je enaka celi teži.","wrong":{"100 N":"To bi veljalo za navpični vrvi ($\\sin 90^\\circ = 1$).","115,5 N":"Uporabljen je $\\cos 30^\\circ$ namesto $\\sin 30^\\circ$: kot je merjen od vodoravnice."},"givenFig":"fs-zgled-dpt"}]}],"flashcards":[{"id":"fs-zgled-k1-kartice","name":"Zgled: ravnotežje","cards":[{"front":"Pogoji ravnovesja v ravnini","back":"$\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_A = 0$ (tri enačbe za tri neznanke)"},{"front":"Rezultanta enakomerne zvezne obremenitve","back":"$R = q \\cdot a$, prijemlje na sredini dolžine $a$"}]}]}]},{"id":"fs-meritve","name":"Meritve v strojništvu","tier":"B","smer":"rrp","parts":[{"id":"k1","name":"1. kolokvij","type":"kolokvij","notes":"<h2>Kaj obsega 1. kolokvij</h2>\n<div class=\"tip\">Predpostavka: prvi kolokvij pokriva temeljne meroslovne pojme, zgradbo merilnega sistema s signali in statične lastnosti merilne opreme. Naloge so kombinacija teoretičnih vprašanj in kratkih izračunov (ločljivost A/D pretvornika, merilna značilnica, občutljivost, nelinearnost, histereza, mejni pogrešek).</div>\n<h2>Temeljni meroslovni pojmi</h2>\n<div class=\"note-card\"><h3>Meroslovje in njegova področja</h3>\n<p><b>Meroslovje</b> (metrologija) je veda o merjenju in njegovi uporabi. Obsega teoretične in praktične vidike merjenja, ne glede na področje uporabe in raven točnosti.</p>\n<div class=\"tbl\"><table><thead><tr><th>Področje</th><th>Kaj vključuje</th></tr></thead><tbody><tr><td>znanstveno (temeljno)</td><td>razvoj sistema enot SI, realizacija in vzdrževanje etalonov, razvoj novih merilnih metod</td></tr><tr><td>industrijsko (aplikativno)</td><td>umerjanje merilne opreme v proizvodnji, zagotavljanje kakovosti in sledljivosti, usposobljenost izvajalcev</td></tr><tr><td>zakonsko</td><td>predpisane zahteve za merila, kjer gre za javni interes: zdravje, varnost, okolje in poštena trgovina</td></tr></tbody></table></div>\n<p>Primeri <b>zakonskih meril</b>: vodomer, plinomer, števec električne energije, trgovska tehtnica, merilnik na bencinskem črpalnem mestu, taksimeter, radar za hitrost, alkotest (etilometer), merilnik tlaka v pnevmatikah.</p>\n</div>\n<div class=\"note-card\"><h3>Merjenje in kaj nanj vpliva</h3>\n<p><b>Merjenje</b> je eksperimentalni postopek, s katerim veličini pripišemo eno ali več vrednosti. <b>Merjena veličina</b> je lastnost <b>merjenca</b> (predmeta ali pojava), ki jo želimo izmeriti.</p>\n<p>Na rezultat vplivajo:</p>\n<ul><li>\n<b>merilna oprema</b> (zaznavalo, pretvorniki, prikaz),\n</li><li>\n<b>merilec</b> (človek, ki meri in odčitava),\n</li><li>\n<b>merjenec</b> (nehomogenost, spremenljivost; merilo lahko merjenca tudi zmoti),\n</li><li>\n<b>okolica</b> (temperatura, vlaga, tresljaji, elektromagnetne motnje),\n</li><li>\n<b>merilna metoda</b> (postopek, izbira točk, čas).\n</li></ul>\n<div class=\"tip\">Primer: pri merjenju temperature vode v grelniku z vstavljenim tipalom vpliva tipalo samo (odvaja toploto), mesto vgradnje (plastenje vode), okolica (temperatura ohišja) in način odčitavanja.</div>\n</div>\n<div class=\"note-card\"><h3>Pogrešek, korekcija in zmota</h3>\n<p><b>Merilni pogrešek</b> je razlika med izmerjeno in referenčno vrednostjo: $$e = q_{mer} - q_{ref}$$ <b>Merilna korekcija</b> je vrednost, ki jo prištejemo izmerku, da odpravimo ocenjeni sistematični pogrešek, zato ima nasprotni predznak: $$k = q_{ref} - q_{mer} = -e$$ Pogrešek razstavimo na <b>sistematični</b> del (pri ponavljanju ostaja enak ali se spreminja predvidljivo) in <b>naključni</b> del (pri ponavljanju se nepredvidljivo spreminja): $$e = e_s + e_n, \\qquad e_s = \\bar q_{mer} - q_{ref}$$ Sistematični pogrešek lahko z umerjanjem ocenimo in korigiramo. Naključnega ne moremo korigirati, njegov vpliv pa zmanjšamo s povprečenjem več ponovitev.</p>\n<p><b>Zmota</b> (groba napaka) je posledica neobvladanega vpliva, ki ni zajet v oceni negotovosti: napačno odčitavanje zaradi paralakse, zamenjava enot, napačno priključen kanal. Zmoto odkrijemo in meritev ponovimo, ne vključimo je v negotovost.</p>\n<div class=\"tip\">Primer: v certifikatu tehtnice piše, da je pri obremenitvi 2 kg korekcija $k = -1{,}5$ g. Tehtnica pri tehtanju pokaže 2004,1 g, popravljena vrednost je $2004{,}1 - 1{,}5 = 2002{,}6$ g. Sistematični pogrešek tehtnice v tej točki je $+1{,}5$ g (kaže preveč).</div>\n</div>\n<div class=\"note-card\"><h3>Točnost, pravilnost, natančnost</h3>\n<div class=\"tbl\"><table><thead><tr><th>Pojem</th><th>Pomen</th><th>Povezan s</th></tr></thead><tbody><tr><td><b>točnost</b> (accuracy)</td><td>kako blizu je izmerek pravi vrednosti</td><td>sistematičnim in naključnim pogreškom skupaj</td></tr><tr><td><b>pravilnost</b> (trueness)</td><td>kako blizu je povprečje mnogih ponovitev referenčni vrednosti</td><td>sistematičnim pogreškom</td></tr><tr><td><b>natančnost</b> (precision)</td><td>kako blizu so si izmerki pri ponavljanju</td><td>naključnim pogreškom (raztros)</td></tr></tbody></table></div>\n<p>Točnost je <b>opisni</b> pojem: ne zapišemo je s številom, številčno podamo negotovost ali mejni pogrešek. Pri <b>ponovljivosti</b> ponavljamo v enakih pogojih v kratkem času (isti merilec, oprema, kraj). Pri <b>obnovljivosti</b> se pogoji spremenijo (drug merilec, laboratorij, oprema).</p>\n<div class=\"tip\">Analogija s tarčo: zadetki tesno skupaj, a stran od središča = natančno, ne pa pravilno. Zadetki razpršeni okoli središča = pravilno v povprečju, ne pa natančno.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna negotovost in zapis rezultata</h3>\n<p><b>Merilna negotovost</b> je nenegativen parameter, ki opiše razpršenost vrednosti, ki jih upravičeno pripišemo merjeni veličini. Pravo vrednost le ocenjujemo, negotovost pa pove, v katerem intervalu okoli izmerka leži z določeno verjetnostjo.</p>\n<p>Rezultat zapišemo kot $q = q_{mer} \\pm U$, kjer je $U = k \\cdot u_c$ <b>razširjena negotovost</b>. Faktor razširitve $k = 2$ pri normalni porazdelitvi da interval s približno 95 % verjetnostjo pokritja.</p>\n<p>Pravilo zaokroževanja:</p>\n<ol><li>\nnegotovost zaokrožimo na <b>dve značilni mesti</b>,\n</li><li>\nizmerek zaokrožimo na <b>isto decimalno mesto</b> kot negotovost.\n</li></ol>\n<div class=\"tip\">Primer: izračun da 12,48637 mm, sestavljena standardna negotovost je 0,0117 mm. Z $k = 2$ je $U = 0{,}0234$ mm $\\approx 0{,}023$ mm, zapis: $(12{,}486 \\pm 0{,}023)$ mm, $k = 2$.</div>\n</div>\n<div class=\"note-card\"><h3>Sledljivost in umerjanje</h3>\n<p><b>Meroslovna sledljivost</b> je lastnost rezultata, da ga lahko prek neprekinjene in dokumentirane verige umerjanj navežemo na referenco (državni etalon, definicijo enote SI). Vsak člen verige prispeva svojo negotovost, zato negotovost proti delovnemu merilu narašča.</p>\n<p>Piramida sledljivosti (od vrha navzdol, negotovost raste):</p>\n<ol><li>\ndefinicija enote SI in mednarodni etaloni (BIPM),\n</li><li>\ndržavni (nacionalni) etaloni v nacionalnem meroslovnem inštitutu,\n</li><li>\nreferenčni etaloni akreditiranih kalibracijskih laboratorijev (ISO/IEC 17025),\n</li><li>\ndelovni etaloni v podjetju,\n</li><li>\ndelovna merila v proizvodnji.\n</li></ol>\n<p><b>Umerjanje</b> (kalibracija) je postopek, ki v prvem koraku pri danih pogojih ugotovi zvezo med vrednostmi, ki jih dajo etaloni, in kazanji merila (oboje z negotovostjo), v drugem pa to zvezo uporabi za določanje rezultata iz kazanja. Pri primerjalnem umerjanju generator ustvari veličino (npr. tlak), ki jo hkrati izmerita <b>etalon</b> in umerjano merilo. Etalon da referenčno vrednost, zato mora imeti bistveno manjšo negotovost od merila.</p>\n<p><b>Naravnavanje</b> (justiranje) je poseg v merilo, s katerim zmanjšamo njegov pogrešek. To ni isto kot umerjanje. Če stranka naroči tudi naravnavanje, laboratorij poda rezultate umerjanja <b>pred</b> in <b>po</b> naravnavanju.</p>\n</div>\n<div class=\"note-card\"><h3>Mednarodni sistem enot SI</h3>\n<p>Metrska konvencija (1875) je ustanovila mednarodne meroslovne organizacije (BIPM, CIPM, CGPM). SI je bil sprejet leta 1960. Od 20. maja 2019 so vse osnovne enote določene s <b>sedmimi definicijskimi konstantami</b> z natančno določenimi vrednostmi.</p>\n<div class=\"tbl\"><table><thead><tr><th>Veličina</th><th>Enota</th><th>Določena s konstanto</th></tr></thead><tbody><tr><td>čas</td><td>sekunda (s)</td><td>frekvenca prehoda v atomu cezija 133, $\\Delta\\nu_{Cs} = 9\\,192\\,631\\,770$ Hz</td></tr><tr><td>dolžina</td><td>meter (m)</td><td>hitrost svetlobe v vakuumu, $c = 299\\,792\\,458$ m/s</td></tr><tr><td>masa</td><td>kilogram (kg)</td><td>Planckova konstanta, $h = 6{,}626\\,070\\,15 \\cdot 10^{-34}$ J s</td></tr><tr><td>električni tok</td><td>amper (A)</td><td>osnovni naboj, $e = 1{,}602\\,176\\,634 \\cdot 10^{-19}$ C</td></tr><tr><td>temperatura</td><td>kelvin (K)</td><td>Boltzmannova konstanta, $k = 1{,}380\\,649 \\cdot 10^{-23}$ J/K</td></tr><tr><td>množina snovi</td><td>mol (mol)</td><td>Avogadrova konstanta, $N_A = 6{,}022\\,140\\,76 \\cdot 10^{23}$ mol⁻¹</td></tr><tr><td>svetilnost</td><td>kandela (cd)</td><td>svetlobna učinkovitost sevanja 540 THz, $K_{cd} = 683$ lm/W</td></tr></tbody></table></div>\n<p>Izpeljane enote sestavimo iz osnovnih: $1\\ \\text{N} = 1\\ \\text{kg m/s}^2$, $1\\ \\text{Pa} = 1\\ \\text{N/m}^2$, $1\\ \\text{J} = 1\\ \\text{N m}$, $1\\ \\text{W} = 1\\ \\text{J/s}$.</p>\n</div>\n<h2>Merilni sistem in merilni signali</h2>\n<div class=\"note-card\"><h3>Merilni sistem in merilna veriga</h3>\n<p><b>Merilni sistem</b> je sklop enega ali več merilnih instrumentov in pomožnih naprav (napajanje, kabli), ki skupaj določijo vrednost merjene veličine. <b>Merilna veriga</b> je zaporedje elementov, skozi katere potuje merilni signal od merjene veličine do prikazane vrednosti.</p>\n<p>Tipična električna merilna veriga:</p>\n<ol><li>\n<b>merilno zaznavalo</b> (primarni element, na katerega neposredno deluje merjena veličina),\n</li><li>\n<b>merilni pretvornik</b> in prilagoditev signala (npr. mostič, nabojni ojačevalnik),\n</li><li>\n<b>ojačevalnik</b>,\n</li><li>\n<b>filter</b> (frekvenčno sito),\n</li><li>\n<b>A/D pretvornik</b>,\n</li><li>\n<b>digitalna obdelava</b>, prikaz in shranjevanje.\n</li></ol>\n<div class=\"tip\">Primer: tlak v hidravličnem valju → membrana z uporovnimi lističi → mostič → ojačevalnik → nizkoprepustni filter → A/D kartica → program, ki izračuna silo valja.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna zaznavala</h3>\n<p>Zaznavalo deluje na podlagi <b>merilnega učinka</b> (fizikalnega pojava): termoelektrični, uporovni, piezoelektrični, piezouporovni, induktivni, kapacitivni, Hallov, fotoelektrični, temperaturni raztezek, elastična deformacija.</p>\n<div class=\"tbl\"><table><thead><tr><th>Vrsta</th><th>Energija signala</th><th>Primeri</th></tr></thead><tbody><tr><td><b>aktivno</b></td><td>dobi jo iz merjenca, zunanje napajanje ni potrebno</td><td>termopar, piezoelektrično zaznavalo, indukcijsko zaznavalo hitrosti</td></tr><tr><td><b>pasivno</b></td><td>potrebuje zunanje napajanje (vzbujanje)</td><td>uporovni merilni listič, Pt100, kapacitivno zaznavalo, LVDT</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Merilni signal</h3>\n<p><b>Merilni signal</b> nosi informacijo o merjeni veličini. Lahko je električen (napetost, tok, naboj, frekvenca) ali neelektričen (pomik kazalca, tlak v pnevmatski cevi).</p>\n<ul><li>\n<b>Analogni</b> signal je zvezen po času in po vrednosti.\n</li><li>\n<b>Digitalni</b> signal je diskreten po času (vzorci) in po vrednosti (končno število nivojev), zapisan dvojiško.\n</li></ul>\n<p>Za prenos na daljavo v industriji je pogost <b>tokovni signal 4–20 mA</b>: tok ni odvisen od upornosti vodnikov, 4 mA pomeni začetek merilnega območja (»živa ničla«), zato tok 0 mA razkrije prekinjeno zanko.</p>\n</div>\n<div class=\"note-card\"><h3>Periodični signal in spekter</h3>\n<p>Periodični signal se ponavlja s periodo $T$: $q(t) = q(t + T)$, frekvenca je $f = 1/T$, krožna frekvenca $\\omega = 2\\pi f$. Sinusni signal z odmikom povprečne vrednosti: $$q(t) = q_0 + A \\sin(2\\pi f t + \\varphi)$$ $q_0$ je povprečna vrednost (premik), $A$ amplituda, $f$ frekvenca, $\\varphi$ začetna faza.</p>\n<p><b>Amplitudni frekvenčni spekter</b> prikazuje amplitude posameznih frekvenčnih komponent signala. Čisti sinus ima eno črto, pravokotni signal pa osnovno frekvenco in lihe višje harmonike.</p>\n<p><b>Efektivna (RMS) vrednost</b> je povezana z močjo signala: $$A_{RMS} = \\sqrt{\\frac{1}{T}\\int_t^{t+T} q^2(t)\\,dt}$$ Za sinus brez odmika velja $A_{RMS} = A/\\sqrt{2}$.</p>\n</div>\n<div class=\"note-card\"><h3>Šum in razmerje signal/šum</h3>\n<p><b>Šum</b> (motnja) je nekoristen del signala; nastane lahko že v zaznavalu, na poti do merilnika ali v pretvorniku. Vrste: toplotni (termični), termoelektrični, triboelektrični (trenje v kablu), elektrostatični (kapacitivni sklop), elektromagnetni (induktivni sklop, npr. 50 Hz omrežje), kvantizacijski.</p>\n<p><b>SNR</b> primerja moč koristnega signala (KS) z močjo šuma (NS): $$SNR = \\frac{P_{KS}}{P_{NS}} = \\frac{A_{RMS,KS}^2}{A_{RMS,NS}^2}, \\qquad SNR_{dB} = 10 \\log_{10} SNR = 20 \\log_{10}\\frac{A_{RMS,KS}}{A_{RMS,NS}}$$</p>\n<div class=\"tip\">Primer: koristni signal ima RMS 2,0 V, šum 5,0 mV. $SNR = (2{,}0/0{,}005)^2 = 160\\,000$, $SNR_{dB} = 20\\log_{10} 400 = 52{,}0$ dB.</div>\n</div>\n<div class=\"note-card\"><h3>Ojačevalnik in filter</h3>\n<p><b>Ojačevalnik</b> poveča amplitudo (moč) signala pred prenosom ali pretvorbo. Ojačanje je $K_{oj} = U_i/U_v$, v decibelih $20\\log_{10} K_{oj}$. Pogost je operacijski ojačevalnik (integrirano vezje).</p>\n<p><b>Filter</b> iz signala izloča neželene frekvenčne komponente in koristne prepušča čim manj spremenjene.</p>\n<ul><li>\nvrste: <b>nizkoprepustni</b> (prepušča nizke frekvence), <b>visokoprepustni</b>, <b>pasovno prepustni</b>, <b>pasovna zapora</b>,\n</li><li>\nizvedba: neelektrični (dušilna kapilara pri manometru), elektronski (RC vezje), računski (digitalni algoritem).\n</li></ul>\n<p>Idealni filter ima oster prehod med prepustnim in zapornim območjem. Realni ima prehodno območje in tudi v prepustnem delu malo spremeni amplitudo in fazo. <b>Lomna (mejna) frekvenca</b> je frekvenca, pri kateri razmerje amplitud pade na $1/\\sqrt{2} \\approx 0{,}707$, kar je $-3$ dB.</p>\n</div>\n<div class=\"note-card\"><h3>A/D pretvorba</h3>\n<p>A/D pretvornik spremeni analogni (navadno napetostni) signal v zaporedje števil v dveh korakih:</p>\n<ul><li>\n<b>vzorčenje</b>: odčitek ob enakomernih časovnih presledkih $\\Delta t = 1/f_{vz}$ (časovna ločljivost),\n</li><li>\n<b>kvantizacija</b>: zaokrožitev vzorca na enega izmed $N = 2^B$ nivojev (amplitudna ločljivost).\n</li></ul>\n<p>Amplitudna ločljivost pretvornika z merilnim razponom $MR$ in $B$ biti: $$\\text{loč} = \\frac{MR}{2^B}$$ Največji kvantizacijski pogrešek je pol ločljivosti.</p>\n<div class=\"tip\">Primer: pretvornik ±10 V (MR = 20 V) s 16 biti: $\\text{loč} = 20/65\\,536 = 0{,}305$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Vzorčenje in podvzorčenje</h3>\n<p>Pogoj za vzorčenje brez izgube (Nyquist-Shannon): $f_{vz} &gt; 2 f_{sig}$. Frekvenca $f_{vz}/2$ je <b>Nyquistova frekvenca</b>. V praksi izberemo $f_{vz} \\geq (5 \\text{ do } 10)\\, f_{sig}$, da je tudi oblika signala dobro opisana.</p>\n<p><b>Podvzorčenje</b> (aliasing): komponenta nad $f_{vz}/2$ se v digitalnem zapisu pokaže kot navidezna nižja frekvenca $$f^*_{sig} = \\left| f_{vz} \\cdot \\mathrm{Int}\\!\\left(\\frac{f_{sig}}{f_{vz}}\\right) - f_{sig} \\right|$$ kjer $\\mathrm{Int}$ zaokroži na <b>najbližje</b> celo število. Navidezna frekvenca je vedno med 0 in $f_{vz}/2$. Pred A/D pretvornik zato vgradimo analogni nizkoprepustni filter (»anti-aliasing«).</p>\n<div class=\"tip\">Primer: signal 130 Hz, vzorčenje 100 Hz. $\\mathrm{Int}(1{,}3) = 1$, $f^* = |100 - 130| = 30$ Hz.</div>\n<p><b>Digitalna obdelava</b> po pretvorbi: filtriranje, statistika (povprečje, RMS), frekvenčna analiza (FFT), oknjenje, decimacija, modulacija in demodulacija.</p>\n</div>\n<h2>Statične lastnosti merilne opreme</h2>\n<div class=\"note-card\"><h3>Statično umerjanje in merilna značilnica</h3>\n<p><b>Statične lastnosti</b> opisujejo zvezo med izhodom in vhodom, ko se merjena veličina ne spreminja ali se spreminja počasi. Ugotovimo jih s <b>statičnim umerjanjem</b>: generator ustvari stalno vrednost veličine, etalon z dovolj majhno negotovostjo da referenco, odčitamo izhod merila. Postopek ponovimo v več točkah naraščajoče in padajoče.</p>\n<p><b>Merilna značilnica</b> je funkcijska zveza izhodne veličine $I$ od vhodne $V$ (enačba, tabela ali graf).</p>\n<p><b>Merilni razpon</b> je razlika med zgornjo in spodnjo mejo območja: $$MR_V = V_{maks} - V_{min}, \\qquad MR_I = I_{maks} - I_{min}$$ Poleg merilnega območja proizvajalec navede še dopustno preobremenitev (merilo ostane nepoškodovano) in porušno obremenitev.</p>\n</div>\n<div class=\"note-card\"><h3>Idealna linearna značilnica</h3>\n<p>Idealna linearna značilnica poteka skozi točki $(V_{min}, I_{min})$ in $(V_{maks}, I_{maks})$: $$I = k V + n, \\qquad k = \\frac{MR_I}{MR_V}, \\qquad n = I_{min} - k V_{min}$$</p>\n<div class=\"tip\">Primer: merilnik sile z območjem 0–5 kN ima napetostni izhod 0,5–4,5 V. $k = 4/5 = 0{,}8$ V/kN, $n = 0{,}5$ V, torej $I = 0{,}8V + 0{,}5$ (I v V, V v kN). Pri sili 3,2 kN je izhod $0{,}8 \\cdot 3{,}2 + 0{,}5 = 3{,}06$ V.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna občutljivost</h3>\n<p><b>Občutljivost</b> je razmerje med spremembo izhoda in spremembo vhoda: $$OB = \\frac{dI}{dV}$$ Pri linearni značilnici je stalna in enaka $k$. Pri nelinearni se spreminja vzdolž območja, zato jo računamo z odvodom v izbrani točki. Najmanjšo in največjo vrednost iščemo na robovih območja ali v točki, kjer je odvod občutljivosti enak nič.</p>\n<div class=\"tip\">Primer: zaznavalo sile ima značilnico $U = 2{,}0F - 0{,}04F^2$ (U v mV, F v kN) na območju 0–10 kN. $OB = 2{,}0 - 0{,}08F$, pri 5 kN je $OB = 1{,}6$ mV/kN. Majhna sprememba sile za 0,1 kN okoli te točke spremeni izhod za približno $1{,}6 \\cdot 0{,}1 = 0{,}16$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Točnost in razred točnosti</h3>\n<p>V dokumentaciji pomeni »točnost« navadno <b>mejni pogrešek</b>, največje dopustno odstopanje od idealne značilnice, ki zajame nelinearnost, histerezo in ponovljivost skupaj. Za opremo, izdelano po standardih, se podaja <b>razred točnosti</b> $RT$ (npr. 0,1; 0,2; 0,5; 1; 1,6; 2,5) v odstotkih merilnega razpona: $$a = \\frac{RT}{100} \\cdot MR$$</p>\n<div class=\"tip\">Primer: manometer razreda 1,6 z območjem 0–25 bar ima mejni pogrešek $a = 0{,}016 \\cdot 25 = 0{,}4$ bar v <b>vsej</b> skali. Pri odčitku 5 bar je to že 8 % izmerka, zato merilo izberemo tako, da merimo v zgornjem delu skale.</div>\n</div>\n<div class=\"note-card\"><h3>Nelinearnost, histereza, ponovljivost</h3>\n<p><b>Nelinearnost</b> je odstopanje izhoda od idealne (linearne) značilnice; podamo jo z največjim odstopanjem v odstotkih izhodnega razpona: $$N = I - I_{id}, \\qquad N_{maks,\\%} = \\frac{|N|_{maks}}{MR_I} \\cdot 100\\ \\%$$ <b>Histereza</b> je razlika izhoda pri isti vhodni vrednosti glede na to, ali je bila dosežena z zmanjševanjem ali povečevanjem: $$H = I_{V\\downarrow} - I_{V\\uparrow}, \\qquad H_{maks,\\%} = \\frac{|H|_{maks}}{MR_I} \\cdot 100\\ \\%$$ Vzroki histereze so lastnosti materialov (elastična histereza, viskoelastičnost) in konstrukcije (trenje, zračnosti, kapilarni pojavi).</p>\n<p><b>Ponovljivost</b> opiše raztros izhoda pri ponovljenem merjenju iste vhodne vrednosti v kratkem času in enakih pogojih (isti postopek, merilec, oprema, kraj).</p>\n<div class=\"tip\">Primer: tehtnica 0–50 kg, idealni izhod 0–10 mV. Pri 20 kg izmerimo naraščajoče 3,96 mV, padajoče 4,05 mV. Idealno 4,00 mV. Nelinearnost naraščajoče $-0{,}04$ mV $= -0{,}4$ % MR, histereza $4{,}05 - 3{,}96 = 0{,}09$ mV $= 0{,}9$ % MR.</div>\n</div>\n<div class=\"note-card\"><h3>Ločljivost in mejni pogrešek odčitavanja</h3>\n<p><b>Ločljivost</b> je najmanjša sprememba vhoda, ki še povzroči zaznavno spremembo izhoda.</p>\n<ul><li>\nAnalogni prikaz: $\\text{loč} = OD/n$, kjer je $OD$ osnovna delitev skale, $n$ pa število navideznih razdelkov, na katere jo še zanesljivo razdelimo z očesom.\n</li><li>\nDigitalni prikaz: najmanjši korak zadnje števke (lahko je večji od 1 v zadnjem mestu, če prikaz skače npr. po 2 ali 5).\n</li></ul>\n<p><b>Mejni pogrešek odčitavanja</b> je pol ločljivosti, $a = \\text{loč}/2$. Ker je vsaka vrednost v intervalu $\\pm a$ enako verjetna (pravokotna porazdelitev), je standardna negotovost odčitavanja $$u = \\frac{a}{\\sqrt{3}}$$</p>\n<div class=\"tip\">Primer: digitalni prikaz manometra ima dve decimalki, zadnja števka pa se spreminja po 2 (0,00; 0,02; 0,04 bar). Ločljivost je 0,02 bar, ne 0,01 bar: $a = 0{,}01$ bar, $u = 0{,}01/\\sqrt{3} = 0{,}0058$ bar.</div>\n</div>\n<div class=\"note-card\"><h3>Lezenje in interval umerjanja</h3>\n<p><b>Lezenje</b> (drift) je sprememba značilnice:</p>\n<ul><li>\nzaradi <b>vplivnih veličin</b> zunaj referenčnih pogojev (temperatura, vlaga, napajanje); podaja se npr. kot % MR na °C,\n</li><li>\ns <b>časom</b> (staranje materialov, obraba, umazanija); podaja se npr. kot % MR na leto.\n</li></ul>\n<p>Lezenje se kaže kot <b>premik ničle</b> (vzporeden premik značilnice) ali <b>sprememba občutljivosti</b> (spremeni se naklon).</p>\n<p>Časovno lezenje ocenimo iz zaporednih umerjanj. Če je bilo merilo ob prejšnjem umerjanju naravnano, primerjamo pogrešek <b>pred</b> sedanjim naravnavanjem s pogreškom <b>po</b> prejšnjem: $$D = e_{novo,\\,pred} - e_{staro,\\,po}$$</p>\n<div class=\"tip\">Primer: po lanskem naravnavanju je bil pogrešek +0,02 bar, letos pred naravnavanjem +0,13 bar. Lezenje v letu je $0{,}13 - 0{,}02 = 0{,}11$ bar.</div>\n<p><b>Interval umerjanja</b> je čas med zaporednima umerjanjema; določi ga uporabnik. Kratek interval pomeni več stroškov, dolg večje tveganje neustreznih rezultatov. Na izbiro vplivajo zahtevana negotovost, posledice napačnih meritev, priporočila proizvajalca, pogostost in način uporabe, trendi prejšnjih umerjanj in vmesnih preverjanj, usposobljenost osebja in cena umerjanja.</p>\n</div>","decks":[{"id":"fs-meritve-pojmi","name":"Temeljni meroslovni pojmi","questions":[{"id":"ic454bcb7e3","q":"Kako je definiran merilni pogrešek?","options":["Razlika med izmerkom in referenčno vrednostjo","Polovica ločljivosti prikazovalnika","Interval, v katerem z določeno verjetnostjo leži prava vrednost","Razlika med referenčno vrednostjo in izmerkom"],"correct":0,"explanation":"$e = q_{mer} - q_{ref}$: od izmerka odštejemo referenčno vrednost. Pozitiven pogrešek pomeni, da merilo kaže preveč.","wrong":{"Razlika med referenčno vrednostjo in izmerkom":"To je merilna korekcija, ki ima nasprotni predznak kot pogrešek.","Interval, v katerem z določeno verjetnostjo leži prava vrednost":"To opisuje merilna negotovost, ne pogrešek."}},{"id":"i82f8270f05","q":"V kakšni zvezi sta merilna korekcija in ocenjeni sistematični pogrešek?","options":["Imata enako velikost in nasproten predznak","Korekcija je polovica pogreška","Korekcija je vedno pozitivna, pogrešek pa negativen","Korekcija je enaka kvadratu pogreška"],"correct":0,"explanation":"$k = q_{ref} - q_{mer} = -e_s$. Ko korekcijo prištejemo izmerku, se sistematični pogrešek izniči."},{"id":"i8370607658","q":"Katerega dela merilnega pogreška ne moremo odpraviti s korekcijo?","options":["Pogreška zaradi znanega premika ničle","Pogreška, ugotovljenega pri umerjanju","Naključnega","Sistematičnega"],"correct":2,"explanation":"Naključni pogrešek se pri vsaki ponovitvi spremeni nepredvidljivo, zato zanj ne obstaja stalna vrednost, ki bi jo prišteli. Njegov vpliv zmanjšamo s povprečenjem več ponovitev."},{"id":"i3a2f4ce576","q":"Kako najbolj neposredno zmanjšamo vpliv naključnega pogreška na rezultat?","options":["S prištevanjem korekcije iz certifikata","Z naravnavanjem merila pred vsako serijo meritev","Z uporabo povprečja več ponovljenih meritev","Z izbiro merila z manjšim merilnim razponom"],"correct":2,"explanation":"Raztros povprečja pada s korenom števila ponovitev ($s/\\sqrt{n}$). Naravnavanje in korekcija odpravljata sistematični del."},{"id":"i2194b8d350","q":"Merilec pri odčitavanju gleda na skalo poševno in zato odčita napačno vrednost. Kam spada takšna napaka?","options":["Med sistematične pogreške, ki jih korigiramo","Med zmote, ki jih odkrijemo in meritev ponovimo","Med prispevke ločljivosti","Med naključne pogreške, ki jih zajamemo v negotovosti tipa A"],"correct":1,"explanation":"Paralaksa zaradi nepravilnega odčitavanja je zmota (groba napaka) zaradi neobvladanega vpliva. Ni del ocene negotovosti; meritev ponovimo pravilno."},{"id":"i0a665bb791","q":"Izmerki so tesno skupaj, njihovo povprečje pa je daleč od referenčne vrednosti. Kaj velja?","options":["Meritev je natančna, ni pa pravilna","Meritev je pravilna, ni pa natančna","Meritev je pravilna in natančna","Meritev ni niti natančna niti ponovljiva"],"correct":0,"explanation":"Majhen raztros pomeni dobro natančnost (majhen naključni pogrešek). Velik odmik povprečja pomeni velik sistematični pogrešek, torej slabo pravilnost."},{"id":"i65bf92b433","q":"Zakaj točnosti merjenja ne izražamo s številom?","options":["Ker je odvisna samo od izkušenosti merilca","Ker velja samo za merila z analognim prikazom","Ker je opisni pojem; številčno podamo negotovost","Ker je vedno enaka ločljivosti prikaza"],"correct":3,"explanation":"Prave vrednosti ne poznamo, zato točnost opisuje le kakovost ujemanja. V dokumentaciji pod besedo »točnost« navadno najdemo mejni pogrešek, v rezultatu pa podamo negotovost."},{"id":"ib38e119752","q":"Isti kos izmerita dva merilca v dveh laboratorijih z različno opremo. Kaj pove raztros njunih rezultatov?","options":["Ponovljivost","Ločljivost","Obnovljivost","Histerezo"],"correct":2,"explanation":"Pri obnovljivosti se pogoji spremenijo (merilec, kraj, oprema). Ponovljivost velja za enake pogoje v kratkem času."},{"id":"i1b1ad8698a","q":"Kaj pomeni meroslovna sledljivost rezultata?","options":["Rezultat je s podatki o merilcu vpisan v laboratorijski dnevnik","Rezultat je prek verige umerjanj z znanimi negotovostmi navezan na referenco","Merilo ima serijsko številko, iz katere je razviden izdelovalec","Rezultat je izmerjen z digitalnim merilom s samodejnim zapisom"],"correct":1,"explanation":"Sledljivost je lastnost rezultata, ne merila: obstaja dokumentirana veriga umerjanj do državnega etalona oziroma definicije enote SI, v kateri je za vsak korak znana tudi negotovost."},{"id":"i039fa63511","q":"Kako se spreminja merilna negotovost po piramidi sledljivosti od državnega etalona proti delovnemu merilu v proizvodnji?","options":["Narašča, ker vsak korak umerjanja doda svojo negotovost","Pada, ker so delovna merila novejša in sodobnejša","Ostane enaka, ker vsi uporabljajo isto enoto SI","Pada na nič, ko merilo umeri akreditiran laboratorij"],"correct":0,"explanation":"Vsako umerjanje v verigi doda negotovost etalona višje ravni in svojega postopka, zato je najmanjša na vrhu piramide."},{"id":"ia326799d5c","q":"Kaj je naravnavanje merila?","options":["Ugotavljanje zveze med kazanjem merila in etalonom","Ocena negotovosti merila po metodi B iz certifikata","Poseg v merilo, s katerim zmanjšamo njegov pogrešek","Izbira časovnega intervala med dvema umerjanjema"],"correct":2,"explanation":"Naravnavanje (justiranje) spremeni merilo. Umerjanje samo ugotovi zvezo med kazanjem in referenco in merila ne spreminja.","wrong":{"Ugotavljanje zveze med kazanjem merila in etalonom":"To je umerjanje (kalibracija), ki merila ne spreminja."}},{"id":"i850698d08b","q":"Laboratorij je manometer umeril in ga na željo naročnika tudi naravnal. Kaj mora vsebovati poročilo?","options":["Samo izjavo, da merilo ustreza razredu točnosti","Samo rezultate umerjanja po opravljenem naravnavanju","Rezultate umerjanja pred naravnavanjem in po njem","Samo datum naravnavanja in podpis izvajalca"],"correct":2,"explanation":"Rezultat pred naravnavanjem pove, kako je merilo merilo v preteklem obdobju (pomembno za oceno lezenja in za že opravljene meritve), rezultat po naravnavanju pa stanje za naprej."},{"id":"i376c4dc20c","q":"Kakšno vlogo ima etalon pri primerjalnem umerjanju merila?","options":["Ustvari merjeno veličino, ki jo nato izmeri umerjano merilo","Prikaže rezultat umerjanega merila v digitalni obliki","Zmanjša raztros umerjanega merila na sprejemljivo raven","Da referenčno vrednost z bistveno manjšo negotovostjo od merila"],"correct":3,"explanation":"Generator ustvari veličino, ki jo hkrati izmerita etalon in umerjano merilo. Kazanje etalona je referenca, s katero primerjamo merilo."},{"id":"i7a32804ce6","q":"S katero konstanto je od leta 2019 določen kilogram?","options":["Z Boltzmannovo konstanto","S Planckovo konstanto","Z Avogadrovo konstanto","Z maso mednarodnega prototipa iz platine in iridija"],"correct":1,"explanation":"Od 20. 5. 2019 je kilogram določen z natančno vrednostjo Planckove konstante $h = 6{,}626\\,070\\,15\\cdot10^{-34}$ J s. Prototip ne določa več enote."},{"id":"ie51c2c6dc9","q":"Katera od naštetih enot NI osnovna enota SI?","options":["newton","kandela","kelvin","mol"],"correct":0,"explanation":"Newton je izpeljana enota: $1\\ \\text{N} = 1\\ \\text{kg m/s}^2$. Osnovne so s, m, kg, A, K, mol in cd."},{"id":"i22690fc420","q":"Kateri merilnik spada med zakonska merila?","options":["Osciloskop v razvojnem laboratoriju","Števec električne energije v stanovanju","Pomično merilo za interno kontrolo v delavnici","Termometer za šolski poskus"],"correct":1,"explanation":"Zakonsko meroslovje ureja merila, kjer gre za javni interes, na primer obračun med dobaviteljem in porabnikom. Števec električne energije je tak primer."},{"id":"idf42b06bcf","q":"Izračunani tlak je 0,483725 MPa, sestavljena standardna negotovost 0,00686 MPa. Kateri zapis rezultata s faktorjem razširitve k = 2 je pravilen?","options":["(0,483725 ± 0,014) MPa","(0,484 ± 0,014) MPa","(0,4837 ± 0,0137) MPa","(0,48 ± 0,01) MPa"],"correct":1,"explanation":"Razširjena negotovost je $U = 2 \\cdot 0{,}00686 = 0{,}01372$ MPa. Zaokrožimo jo na dve značilni mesti (0,014), izmerek pa na isto decimalno mesto (tretja decimalka): 0,484.","wrong":{"(0,4837 ± 0,0137) MPa":"Negotovost ima tri značilna mesta, priporočilo pa je dve.","(0,48 ± 0,01) MPa":"Z eno značilno števko negotovosti izgubimo preveč informacije (0,01372 bi postalo 0,01).","(0,483725 ± 0,014) MPa":"Izmerek ima več decimalnih mest kot negotovost; zadnje števke nimajo pomena."}},{"id":"ide8f71b136","type":"match","q":"Poveži pojem z opisom.","pairs":[{"term":"Merilni pogrešek","def":"Izmerek minus referenčna vrednost"},{"term":"Merilna korekcija","def":"Vrednost, ki jo prištejemo izmerku, da odpravimo sistematični pogrešek"},{"term":"Merilna negotovost","def":"Parameter, ki opiše razpršenost vrednosti, pripisanih merjeni veličini"},{"term":"Umerjanje","def":"Ugotavljanje zveze med kazanji merila in vrednostmi etalona"},{"term":"Naravnavanje","def":"Poseg v merilo, ki zmanjša njegov pogrešek"}],"explanation":"Pogrešek in korekcija se razlikujeta le v predznaku. Umerjanje merila ne spreminja, naravnavanje ga."}]},{"id":"fs-meritve-sistem","name":"Merilni sistem in signali","questions":[{"id":"ic589b97324","q":"Kaj je merilno zaznavalo?","options":["Prvi element verige, na katerega neposredno deluje merjena veličina","Naprava, ki analogni signal vzorči in pretvori v števila","Prikazovalnik, ki pokaže izmerjeno vrednost merilcu","Element, ki signal ojača pred prenosom do pretvornika"],"correct":0,"explanation":"Zaznavalo je prvi člen merilne verige. Na podlagi merilnega učinka (npr. uporovnega, piezoelektričnega) merjeno veličino pretvori v signal."},{"id":"ib7c892dd85","q":"Katero zaznavalo je aktivno (za signal ne potrebuje zunanjega napajanja)?","options":["Platinasti uporovni termometer","Termopar","Kapacitivno zaznavalo pomika","Uporovni merilni listič"],"correct":1,"explanation":"Termopar ustvari termonapetost iz temperaturne razlike. Upornost in kapacitivnost pa lahko izmerimo le, če skozi zaznavalo poženemo tok oziroma ga vzbujamo."},{"id":"i8c01ef7827","q":"Kaj označuje »živa ničla« pri tokovnem signalu 4–20 mA?","options":["Signal ima pri ničli šum, ki ga je treba filtrirati","Pri 0 mA je merilo v stanju pripravljenosti in čaka","Pri 20 mA se merilno območje začne ponovno od začetka","Začetku območja ustreza 4 mA, zato 0 mA razkrije napako v zanki"],"correct":3,"explanation":"Ker je začetek območja pri 4 mA in ne pri 0 mA, lahko ločimo pravo spodnjo vrednost od prekinjenega vodnika ali izpada napajanja."},{"id":"i17bd6e7fa6","q":"Zakaj je tokovni signal primeren za prenos na večje razdalje?","options":["Ker za prenos toka zadošča en sam vodnik brez povratka","Ker je tok vedno večji od napetosti na istem vodu","Ker tokovni signal samodejno odstrani motnjo 50 Hz","Ker tok v zanki ni odvisen od upornosti vodnikov"],"correct":3,"explanation":"Vir toka vzdržuje predpisan tok ne glede na padec napetosti na vodnikih (v mejah napajanja), napetostni signal pa bi se na dolgem vodu zmanjšal."},{"id":"iec3c42040f","q":"Kateri parametri opišejo sinusni merilni signal z odmikom?","options":["Amplituda in frekvenca, druge vrednosti so vedno nič","Ločljivost, histereza, ponovljivost in nelinearnost","Frekvenca vzorčenja, število bitov in merilni razpon","Povprečna vrednost, amplituda, frekvenca in faza"],"correct":3,"explanation":"$q(t) = q_0 + A\\sin(2\\pi f t + \\varphi)$: $q_0$ povprečna vrednost (odmik), $A$ amplituda, $f$ frekvenca in $\\varphi$ začetna faza."},{"id":"i013626604c","q":"Kaj prikazuje amplitudni frekvenčni spekter signala?","options":["Potek trenutne vrednosti signala v odvisnosti od časa","Amplitude frekvenčnih komponent v odvisnosti od frekvence","Odvisnost izhodne veličine merila od vhodne veličine","Porazdelitev ponovljenih izmerkov okoli povprečja"],"correct":1,"explanation":"Spekter razstavi signal na sinusne komponente. Čisti sinus ima v spektru eno samo črto."},{"id":"i786cb15950","q":"Kaj pove razmerje SNR?","options":["Razmerje med izhodnim in vhodnim razponom","Razmerje med frekvenco signala in frekvenco vzorčenja","Razmerje med amplitudo in povprečno vrednostjo","Razmerje med močjo koristnega dela signala in močjo šuma"],"correct":3,"explanation":"$SNR = P_{KS}/P_{NS}$, pogosto v decibelih: $SNR_{dB} = 10\\log_{10} SNR$. Večji SNR pomeni čistejši signal."},{"id":"i5e62682b51","q":"Signal na dolgem nezaščitenem kablu ob elektromotorju vsebuje močno komponento 50 Hz. Kateri vir motnje je najverjetnejši?","options":["Termični šum uporov v ojačevalniku","Podvzorčenje zaradi prenizke frekvence","Kvantizacijski šum A/D pretvornika","Induktivni sklop z omrežjem"],"correct":3,"explanation":"Izmenični tokovi omrežne frekvence ustvarjajo magnetno polje, ki v zanki kabla inducira napetost 50 Hz. Pomagajo oklopljen in sukan kabel ter manjša površina zanke."},{"id":"ic11072c89f","q":"Kaj naredi nizkoprepustni filter?","options":["Prepušča samo ozek pas okoli ene izbrane frekvence","Enakomerno poveča amplitudo vseh komponent signala","Prepušča komponente pod lomno frekvenco, višje duši","Prepušča komponente nad lomno frekvenco, nižje duši"],"correct":2,"explanation":"Nizkoprepustni filter odstrani višjefrekvenčni šum. Visokoprepustni pa odstrani počasne spremembe in enosmerni del."},{"id":"ib8b250b645","q":"Kako je definirana lomna frekvenca filtra?","options":["Kot frekvenca, pri kateri ima filter največje ojačanje","Kot frekvenca, pri kateri izhod filtra pade na nič","Kot polovica frekvence vzorčenja A/D pretvornika","Kot frekvenca, pri kateri razmerje amplitud pade na 0,707"],"correct":3,"explanation":"Pri lomni frekvenci je razmerje amplitud $1/\\sqrt{2}$, moč signala pa pade na polovico, kar je $-3$ dB."},{"id":"i0e0d3f81dd","q":"V čem se realni filter razlikuje od idealnega?","options":["Realni filter sploh nima zapornega frekvenčnega območja","Ima postopen prehod med območjema in spremeni tudi fazo","Realni filter deluje samo pri enosmernem signalu","Realni filter vedno ojača signal v prepustnem območju"],"correct":1,"explanation":"Idealni filter ima pravokotno karakteristiko, realni pa prehodno območje. Tudi v prepustnem delu malo spremeni amplitudo in povzroči fazni zamik."},{"id":"i11f027a9f8","q":"Kaj je kvantizacija pri A/D pretvorbi?","options":["Odčitavanje vrednosti ob enakih časovnih presledkih","Ojačanje signala na razpon pretvornika pred pretvorbo","Zaokrožitev vzorca na enega od končnega števila nivojev","Odstranjevanje šuma iz signala pred zapisom v pomnilnik"],"correct":2,"explanation":"Merilni razpon je razdeljen na $2^B$ nivojev. Vzorec se zaokroži na najbližjega, zato nastane kvantizacijski pogrešek do pol ločljivosti.","wrong":{"Odčitavanje vrednosti ob enakih časovnih presledkih":"To je vzorčenje (časovna diskretizacija)."}},{"id":"i5f68cce5b9","q":"Kaj pravi pogoj Nyquist-Shannon za frekvenco vzorčenja?","options":["Večja mora biti od dvakratnika najvišje frekvence signala","Enaka mora biti najvišji frekvenci v signalu","Manjša mora biti od polovice frekvence signala","Vsaj tisočkrat večja mora biti od frekvence signala"],"correct":0,"explanation":"$f_{vz} > 2 f_{sig}$. V praksi izberemo $f_{vz}$ 5- do 10-krat večjo od $f_{sig}$, da je tudi oblika signala dovolj dobro zajeta."},{"id":"ie1488cb406","q":"Kaj se zgodi s komponento signala nad Nyquistovo frekvenco, če pred A/D pretvornikom ni filtra?","options":["V digitalnem zapisu se pojavi kot navidezna nižja frekvenca","Pojavi se z večjo amplitudo pri isti frekvenci","Pretvornik se samodejno preklopi na višjo frekvenco vzorčenja","Pretvornik jo zavrže"],"correct":0,"explanation":"To je podvzorčenje (aliasing): komponenta se preslika v območje med 0 in $f_{vz}/2$ in je od pravih nizkih frekvenc ne moremo več ločiti. Zato pred pretvornik vgradimo analogni nizkoprepustni filter."},{"id":"i43760849ed","q":"Zakaj filtra proti podvzorčenju ne moremo nadomestiti z digitalnim filtrom za A/D pretvornikom?","options":["Ker digitalni filter ne more delovati na vzorčenih podatkih","Ker je vsak digitalni filter po naravi visokoprepustni","Ker se preslikana komponenta po vzorčenju ne loči od prave","Ker digitalni filter vedno poveča kvantizacijski šum"],"correct":2,"explanation":"Po vzorčenju je preslikana komponenta v podatkih že na nizki frekvenci. Digitalni filter ne ve, ali je ta nizka frekvenca prava ali preslikana, zato je treba višje komponente odstraniti še v analogni obliki."},{"id":"i7776888f48","q":"Kaj se zgodi, če pri istem merilnem razponu povečamo število bitov pretvornika z 12 na 16?","options":["Merilni razpon se poveča 16-krat","Amplitudna ločljivost postane 16-krat finejša","Nyquistova frekvenca se poveča 16-krat","Frekvenca vzorčenja se poveča 16-krat"],"correct":1,"explanation":"Število nivojev se poveča z $2^{12}$ na $2^{16}$, to je $2^4 = 16$-krat. Na časovno ločljivost število bitov ne vpliva."},{"id":"i4f40d7bf19","type":"match","q":"Poveži element merilne verige z nalogo.","pairs":[{"term":"Zaznavalo","def":"Merjeno veličino pretvori v signal na podlagi fizikalnega učinka"},{"term":"Ojačevalnik","def":"Poveča amplitudo signala pred prenosom ali pretvorbo"},{"term":"Filter","def":"Izloči nezaželene frekvenčne komponente"},{"term":"A/D pretvornik","def":"Analogni signal vzorči in kvantizira v števila"},{"term":"Digitalna obdelava","def":"Iz vzorcev izračuna npr. povprečje, RMS ali spekter"}],"explanation":"Tipična električna merilna veriga gre od zaznavala prek pretvornika, ojačevalnika in filtra do A/D pretvorbe in obdelave."}]},{"id":"fs-meritve-staticne","name":"Statične lastnosti merilne opreme","questions":[{"id":"i33e3a56fc5","q":"Kaj opisujejo statične lastnosti merila?","options":["Porazdelitev izmerkov pri vzorčenju signala","Odziv merila na hitre spremembe merjene veličine","Zvezo izhoda z vhodom pri stalni ali počasni veličini","Mehansko trdnost in zunanjo obliko merila"],"correct":2,"explanation":"Statične lastnosti (značilnica, občutljivost, nelinearnost, histereza, ponovljivost, ločljivost) ugotovimo s statičnim umerjanjem v več stalnih točkah."},{"id":"ia9f8747aa6","q":"Kaj je merilna značilnica?","options":["Funkcijska zveza med izhodno in vhodno veličino merila","Največja obremenitev, ki merila še ne poškoduje","Seznam vseh sestavnih delov merila s tolerancami","Napis na ohišju merila z oznako razreda točnosti"],"correct":0,"explanation":"Značilnica je lahko podana z enačbo, tabelo ali grafom."},{"id":"ifbc4b4ec48","q":"Kako je definirana merilna občutljivost?","options":["Kot razlika med zgornjo in spodnjo mejo območja","Kot obratna vrednost negotovosti","Kot razmerje med spremembo izhoda in spremembo vhoda","Kot najmanjša vrednost, ki jo merilo še pokaže"],"correct":2,"explanation":"$OB = dI/dV$; pri linearni značilnici je stalna in enaka naklonu $k$.","wrong":{"Kot najmanjša vrednost, ki jo merilo še pokaže":"To bolj spominja na ločljivost ali prag zaznavanja."}},{"id":"if167ec11fd","q":"Kaj velja za občutljivost zaznavala z nelinearno značilnico?","options":["Je vedno največja na sredini merilnega območja","Je vedno enaka razmerju med izhodnim in vhodnim razponom","Je enaka v vsem območju in jo podamo z eno številko","Spreminja se po območju, zato jo izračunamo z odvodom"],"correct":3,"explanation":"Razmerje razponov da le povprečno občutljivost. Lokalno vrednost določa naklon tangente na značilnico."},{"id":"i63c7d222af","q":"Manometer ima razred točnosti 1,0 in območje 0–16 bar. Kaj to pomeni?","options":["Mejni pogrešek je ±0,16 bar v vsej skali","Ločljivost skale je 1 % merilnega razpona","Pogrešek je največ 1 % trenutno odčitane vrednosti","Pogrešek je največ 1 bar kjer koli na skali"],"correct":0,"explanation":"Razred točnosti se nanaša na merilni razpon, zato je absolutni mejni pogrešek enak povsod na skali, relativni glede na izmerek pa narašča proti začetku skale."},{"id":"i6d58c646fd","q":"Zakaj merilo z razredom točnosti izberemo tako, da merimo v zgornjem delu skale?","options":["Ker je tam ločljivost odčitavanja najboljša","Ker je tam relativni pogrešek glede na izmerek najmanjši","Ker je spodnji del skale namenjen preobremenitvi","Ker histereza na vrhu skale povsem izgine"],"correct":1,"explanation":"Absolutni mejni pogrešek je stalen, zato je njegov delež izmerka najmanjši, ko je izmerek blizu konca območja."},{"id":"ia7ce737aaf","q":"Kaj je histereza merila?","options":["Raztros ponovljenih meritev v kratkem času","Odstopanje izhoda od idealne premice","Sprememba značilnice merila s časom","Odvisnost izhoda od tega, ali vhod narašča ali pada"],"correct":3,"explanation":"Histerezo vidimo, ko pri umerjanju vrednosti dosežemo enkrat od spodaj in enkrat od zgoraj.","wrong":{"Raztros ponovljenih meritev v kratkem času":"To je ponovljivost.","Odstopanje izhoda od idealne premice":"To je nelinearnost.","Sprememba značilnice merila s časom":"To je časovno lezenje."}},{"id":"i3290a949c7","q":"Kateri vzrok vodi do histereze?","options":["Motnja omrežne frekvence 50 Hz","Kvantizacija signala v A/D pretvorniku","Trenje med deli in elastična histereza materiala","Previsoka frekvenca vzorčenja signala"],"correct":2,"explanation":"Histereza nastane, ko se del energije pri obremenjevanju izgubi (viskoelastičnost, notranje trenje) ali ko trenje in zračnost zadržita gibljive dele."},{"id":"icf729fd6a6","q":"Kako podamo nelinearnost merila v specifikaciji?","options":["Kot povprečno odstopanje od premice v enotah vhoda","Kot število točk, v katerih je bilo merilo umerjeno","Kot razmerje med največjo in najmanjšo občutljivostjo","Kot največje odstopanje od idealne premice v % MR"],"correct":3,"explanation":"$N_{maks,\\%} = |N|_{maks}/MR_I \\cdot 100\\ \\%$, kjer je $N = I - I_{id}$."},{"id":"i0a8de7007a","q":"Kaj določa ponovljivost merila?","options":["Spremembo ničle merila s temperaturo okolice","Raztros izhoda pri ponavljanju v enakih pogojih","Ujemanje rezultatov dveh različnih laboratorijev","Razliko med naraščajočim in padajočim umerjanjem"],"correct":1,"explanation":"Pri ponovljivosti so isti postopek, merilec, oprema, kraj in pogoji. Ujemanje laboratorijev je obnovljivost."},{"id":"ia21eddeacb","q":"Digitalni prikaz ima dve decimalki, zadnja števka pa se spreminja v korakih po 5. Kolikšna je ločljivost prikaza?","options":["0,05","0,01","0,005","0,025"],"correct":0,"explanation":"Ločljivost je najmanjši korak prikaza, tu 0,05 enote, čeprav ima prikaz dve decimalki.","wrong":{"0,01":"Ločljivost ni vedno enaka eni enoti zadnjega mesta; tu prikaz skače po 5."}},{"id":"i359fec733a","q":"Kaj pomeni število navideznih razdelkov n pri analognem prikazu?","options":["Število ponovitev, ki jih zahteva postopek","Število vseh črtic na celotni skali merila","Na koliko delov z očesom razdelimo osnovno delitev","Število decimalnih mest, ki jih pokaže prikaz"],"correct":2,"explanation":"Ločljivost analognega prikaza je $\\text{loč} = OD/n$; $n$ je odvisen od širine kazalca, razmika črtic in izkušenj merilca."},{"id":"ia9b3ec0a92","q":"Zakaj mejni pogrešek odčitavanja delimo s √3, ko računamo standardno negotovost?","options":["Ker je skala analognega merila razdeljena na tri dele","Ker postopek zahteva tri ponovitve vsakega odčitka","Ker je odčitek vedno porazdeljen normalno","Ker so vse vrednosti v intervalu ±a enako verjetne"],"correct":3,"explanation":"Standardni odmik pravokotne porazdelitve na intervalu $\\pm a$ je $a/\\sqrt{3}$."},{"id":"i1e8d1abbcb","q":"Kako se kaže lezenje, ki spremeni samo občutljivost merila?","options":["Spremeni se naklon, pogrešek raste z izmerkom","Izhod merila začne nihati okoli prave vrednosti","Poveča se ločljivost prikaza, ničla ostane ista","Značilnica se vzporedno premakne za stalno vrednost"],"correct":0,"explanation":"Premik ničle premakne značilnico vzporedno (enak pogrešek povsod). Sprememba občutljivosti spremeni naklon, zato je pogrešek pri ničli majhen, na koncu območja pa največji."},{"id":"ia81ab6ad17","q":"Kdo izbere interval umerjanja merila?","options":["Uporabnik merila na podlagi zahtev in izkušenj","Državni urad, enotno za vsa merila iste vrste","Proizvajalec merila, enkrat za vso življenjsko dobo","Kalibracijski laboratorij ob vsakem umerjanju"],"correct":0,"explanation":"Uporabnik pozna zahtevano negotovost, posledice napačnih meritev in način uporabe. Upošteva tudi priporočila proizvajalca in trende prejšnjih umerjanj."},{"id":"if38d4f7188","q":"Kaj je slabost predolgega intervala umerjanja?","options":["Večje tveganje neustreznih rezultatov dlje časa","Slabša ločljivost merila zaradi obrabe prikaza","Pogostejše naravnavanje in s tem daljši izpadi","Višji letni stroški umerjanja merilne opreme"],"correct":0,"explanation":"Če lezenje preseže dopustno mejo, so lahko neustrezni vsi rezultati od zadnjega umerjanja. Kratek interval pa pomeni višje stroške."},{"id":"ibdf10e19f4","type":"match","q":"Poveži neidealnost merila z opisom.","pairs":[{"term":"Nelinearnost","def":"Odstopanje izhoda od idealne premice"},{"term":"Histereza","def":"Odvisnost izhoda od smeri, iz katere dosežemo vhodno vrednost"},{"term":"Ponovljivost","def":"Raztros izhoda pri ponavljanju v enakih pogojih"},{"term":"Ločljivost","def":"Najmanjša sprememba vhoda, ki še spremeni izhod"},{"term":"Lezenje","def":"Sprememba značilnice zaradi časa ali vplivnih veličin"}],"explanation":"Te neidealnosti skupaj določajo mejni pogrešek, ki ga proizvajalec pogosto poda kot »točnost« v % MR."}]},{"id":"fs-meritve-k1-rac","name":"Računske naloge: 1. kolokvij","calc":true,"questions":[{"id":"i4b9104390d","q":"Pri preverjanju manometra kaže etalon 6,250 bar, manometer pa 6,32 bar. Kolikšna je merilna korekcija manometra v tej točki?","options":["+0,035 bar","+0,07 bar","−0,07 bar","−0,035 bar"],"correct":2,"explanation":"Korekcija je referenčna vrednost minus izmerek: $k = 6{,}250 - 6{,}32 = -0{,}07$ bar. Pogrešek je $+0{,}07$ bar (manometer kaže preveč).","wrong":{"+0,07 bar":"To je pogrešek ($q_{mer} - q_{ref}$), korekcija ima nasprotni predznak."}},{"id":"i0d2c5d0b09","q":"Merilnik se vsako leto umeri in naravna. Lani je bil pogrešek pred naravnavanjem +0,35 % MR, po naravnavanju +0,04 % MR. Letos je pred naravnavanjem +0,21 % MR. Kolikšno je časovno lezenje v zadnjem letu?","options":["+0,31 % MR","+0,21 % MR","−0,14 % MR","+0,17 % MR"],"correct":3,"explanation":"Primerjamo letošnji pogrešek pred naravnavanjem z lanskim po naravnavanju: $D = 0{,}21 - 0{,}04 = 0{,}17$ % MR. Lanski pogrešek pred naravnavanjem velja za prejšnje leto.","wrong":{"−0,14 % MR":"Lanski pogrešek pred naravnavanjem (+0,35 %) opisuje merilo pred lanskim posegom, ne izhodišča za zadnje leto.","+0,21 % MR":"Od letošnjega pogreška je treba odšteti stanje po lanskem naravnavanju (+0,04 %)."}},{"id":"ideb9f05ee0","q":"A/D pretvornik ima merilni razpon 0–5 V in 12 bitov. Kolikšna je njegova amplitudna ločljivost?","options":["2,44 mV","0,61 mV","0,417 V","1,22 mV"],"correct":3,"explanation":"$\\text{loč} = MR/2^B = 5/4096 = 1{,}22$ mV.","wrong":{"2,44 mV":"To bi veljalo za 11 bitov ($2^{11} = 2048$).","0,417 V":"Razpon je treba deliti z $2^{12}$, ne z 12."}},{"id":"i52a39c1101","q":"Pretvornik z razponom ±5 V mora ločiti spremembo 0,5 mV. Najmanj koliko bitov mora imeti?","options":["15","16","13","14"],"correct":0,"explanation":"Razpon je 10 V. Potrebujemo $2^B \\geq 10/0{,}0005 = 20\\,000$. $2^{14} = 16\\,384$ ne zadošča, $2^{15} = 32\\,768$ zadošča, torej 15 bitov.","wrong":{"14":"Pozor na razpon: ±5 V pomeni 10 V. S 14 biti je ločljivost 0,61 mV."}},{"id":"i56b924d348","q":"Merilnik pretoka z območjem 0–60 m³/h ima izhod 1–5 V. Izhod zajemamo z 10-bitnim pretvornikom z razponom 0–5 V. Kolikšna je ločljivost zajema, izražena v pretoku?","options":["0,0049 m³/h","0,29 m³/h","0,059 m³/h","0,073 m³/h"],"correct":3,"explanation":"Občutljivost merilnika: $OB = 4\\ \\text{V}/60\\ \\text{m}^3\\text{/h} = 0{,}0667$ V/(m³/h). Ločljivost pretvornika: $5/1024 = 4{,}88$ mV. V pretoku: $0{,}00488/0{,}0667 = 0{,}073$ m³/h.","wrong":{"0,059 m³/h":"To bi dobili, če bi ločljivost delili s 5 V/60 m³/h; izhodni razpon merilnika je 1–5 V, torej 4 V.","0,0049 m³/h":"To je ločljivost pretvornika v voltih (4,88 mV), ne preračunana v pretok."}},{"id":"id9259c3ae7","q":"Koristni del signala ima efektivno vrednost 0,8 V, šum pa 12 mV. Koliko znaša SNR v decibelih?","options":["36,5 dB","73,0 dB","66,7 dB","18,2 dB"],"correct":0,"explanation":"Razmerje moči je razmerje kvadratov efektivnih vrednosti: $SNR_{dB} = 20\\log_{10}(0{,}8/0{,}012) = 20\\log_{10} 66{,}7 = 36{,}5$ dB.","wrong":{"18,2 dB":"To je $10log_{10}$ razmerja amplitud; za moči velja kvadrat, zato $20log_{10}$.","66,7 dB":"To je samo razmerje amplitud brez logaritma."}},{"id":"i2469250ece","q":"Signal je $q(t) = 1{,}5 + 2{,}0\\sin(2\\pi f t)$ V. Kolikšna je njegova efektivna (RMS) vrednost?","options":["2,06 V","2,92 V","3,50 V","1,41 V"],"correct":0,"explanation":"Za odmik in sinus se kvadrata seštejeta: $A_{RMS} = \\sqrt{q_0^2 + A^2/2} = \\sqrt{2{,}25 + 2} = 2{,}06$ V.","wrong":{"1,41 V":"To je RMS samo sinusnega dela, brez odmika.","2,92 V":"Efektivni vrednosti se ne seštevata linearno ($1{,}5 + 1{,}41$), temveč kvadratno."}},{"id":"icf5692e2b8","q":"Signal s frekvenco 380 Hz vzorčimo s 500 Hz. Pri kateri frekvenci se pojavi v digitalnem zapisu?","options":["880 Hz","380 Hz","250 Hz","120 Hz"],"correct":3,"explanation":"Nyquistova frekvenca je 250 Hz, signal je nad njo. $\\mathrm{Int}(380/500) = \\mathrm{Int}(0{,}76) = 1$, $f^* = |500 - 380| = 120$ Hz."},{"id":"ief61d2591a","q":"Tresljaj s frekvenco 2,3 kHz zajamemo s frekvenco vzorčenja 1 kHz. Kolikšna je navidezna frekvenca v zapisu?","options":["1300 Hz","2300 Hz","300 Hz","700 Hz"],"correct":2,"explanation":"$\\mathrm{Int}(2{,}3) = 2$, $f^* = |2 \\cdot 1000 - 2300| = 300$ Hz. Navidezna frekvenca je vedno med 0 in $f_{vz}/2 = 500$ Hz.","wrong":{"700 Hz":"To je $|3000 - 2300|$; Int zaokroži na najbližje celo število (2), ne navzgor."}},{"id":"i40162d9cb3","q":"Zaznavalo sile ima značilnico $U = 2{,}0F - 0{,}075F^2$ (U v mV, F v kN). Pri kateri sili je občutljivost polovica tiste pri $F = 0$?","options":["6,67 kN","3,33 kN","26,7 kN","13,3 kN"],"correct":0,"explanation":"$OB = dU/dF = 2{,}0 - 0{,}15F$. Pri ničli je 2,0 mV/kN, polovica je 1,0 mV/kN: $2{,}0 - 0{,}15F = 1{,}0 \\Rightarrow F = 6{,}67$ kN.","wrong":{"13,3 kN":"Odvod $0{,}075F^2$ je $0{,}15F$, ne $0{,}075F$."}},{"id":"i80e36a8971","q":"Merilo sile 0–100 N ima idealni izhod 0–2 mV. Pri 25, 50 in 75 N izmerimo 0,512; 1,018 in 1,507 mV. Kolikšna je nelinearnost v % izhodnega razpona?","options":["0,6 %","2,4 %","0,9 %","1,8 %"],"correct":2,"explanation":"Idealne vrednosti so 0,5; 1,0 in 1,5 mV. Odstopanja: 0,012; 0,018; 0,007 mV. Največje: $0{,}018/2 \\cdot 100 = 0{,}9$ % MR.","wrong":{"1,8 %":"Odstopanje je treba deliti z izhodnim razponom 2 mV, ne z 1 mV."}},{"id":"i39697ba8b8","q":"Merilnik z izhodnim razponom 0–10 mV smo umerili naraščajoče in padajoče. Pri 40 % območja dobimo 3,982 mV (naraščajoče) in 4,026 mV (padajoče), pri 80 % pa 7,991 mV in 8,018 mV. Kolikšna je histereza v % MR?","options":["0,71 %","0,22 %","0,27 %","0,44 %"],"correct":3,"explanation":"$H = I_{\\downarrow} - I_{\\uparrow}$: pri 40 % je $0{,}044$ mV, pri 80 % je $0{,}027$ mV. Največja je $0{,}044/10 \\cdot 100 = 0{,}44$ % MR.","wrong":{"0,71 %":"Histerezi v dveh točkah se ne seštevata; vzamemo največjo."}},{"id":"i982da198d0","q":"Ampermeter razreda točnosti 0,5 z območjem 0–30 A pokaže 6,0 A. Kolikšen je največji relativni pogrešek glede na izmerek?","options":["2,5 %","5,0 %","0,5 %","0,1 %"],"correct":0,"explanation":"Mejni pogrešek je $0{,}005 \\cdot 30 = 0{,}15$ A v vsej skali. Glede na izmerek: $0{,}15/6{,}0 = 2{,}5$ %.","wrong":{"0,5 %":"Razred točnosti velja za merilni razpon, ne za izmerek."}},{"id":"i0fdafdd1cf","q":"Digitalni debelinomer prikazuje v milimetrih s korakom 0,005 mm. Kolikšna je standardna negotovost zaradi ločljivosti?","options":["2,9 µm","1,4 µm","5,0 µm","2,5 µm"],"correct":1,"explanation":"$a = \\text{loč}/2 = 2{,}5$ µm, pravokotna porazdelitev: $u = a/\\sqrt{3} = 1{,}4$ µm.","wrong":{"2,5 µm":"To je mejni pogrešek $a$; standardna negotovost je $a/sqrt{3}$.","2,9 µm":"Deliti je treba $a$ (pol ločljivosti), ne celotno ločljivost."}},{"id":"iffc266102c","q":"Merilnik sile z območjem 0–5 kN ima idealni linearni izhod 0,5–4,5 V. Kolikšna je sila, ko izhod kaže 3,6 V?","options":["3,875 kN","3,1 kN","3,6 kN","4,5 kN"],"correct":0,"explanation":"$k = 4\\ \\text{V}/5\\ \\text{kN} = 0{,}8$ V/kN, $n = 0{,}5$ V. $V = (3{,}6 - 0{,}5)/0{,}8 = 3{,}875$ kN.","wrong":{"3,1 kN":"To je $3{,}6 - 0{,}5$ v voltih; deliti je treba še z občutljivostjo 0,8 V/kN."}}]}],"flashcards":[{"id":"fs-meritve-k1-kartice","name":"Kartice: 1. kolokvij","cards":[{"front":"Merilni pogrešek","back":"$e = q_{mer} - q_{ref}$; deli se na sistematični in naključni del."},{"front":"Merilna korekcija","back":"$k = q_{ref} - q_{mer}$: enaka velikost kot sistematični pogrešek, nasproten predznak."},{"front":"Zmota (groba napaka)","back":"Neobvladan vpliv, ki ni zajet v negotovosti (paralaksa, zamenjava enot). Meritev ponovimo."},{"front":"Natančnost proti pravilnosti","back":"Natančnost = majhen raztros (naključni pogrešek). Pravilnost = povprečje blizu reference (sistematični pogrešek)."},{"front":"Ponovljivost proti obnovljivosti","back":"Ponovljivost: enaki pogoji, kratek čas. Obnovljivost: drug merilec, kraj ali oprema."},{"front":"Meroslovna sledljivost","back":"Neprekinjena dokumentirana veriga umerjanj do reference; vsak korak ima znano negotovost."},{"front":"Umerjanje proti naravnavanju","back":"Umerjanje ugotovi zvezo med kazanjem in etalonom. Naravnavanje poseže v merilo in zmanjša pogrešek."},{"front":"Zaokroževanje rezultata","back":"Negotovost na dve značilni mesti, izmerek na isto decimalno mesto."},{"front":"Definicijske konstante SI (2019)","back":"$\\Delta\\nu_{Cs}$, $c$, $h$, $e$, $k$, $N_A$, $K_{cd}$"},{"front":"Področja meroslovja","back":"Znanstveno (enote, etaloni), industrijsko (umerjanje, kakovost), zakonsko (merila v javnem interesu)."},{"front":"Aktivno proti pasivnemu zaznavalu","back":"Aktivno dobi energijo iz merjenca (termopar, piezo). Pasivno potrebuje napajanje (listič, Pt100, kapacitivno)."},{"front":"Tokovni signal 4–20 mA","back":"Neodvisen od upornosti vodnikov; 4 mA = začetek območja, 0 mA = prekinjena zanka."},{"front":"RMS sinusa","back":"$A_{RMS} = A/\\sqrt{2}$; z odmikom $\\sqrt{q_0^2 + A^2/2}$."},{"front":"SNR v decibelih","back":"$SNR_{dB} = 10\\log_{10}(P_{KS}/P_{NS}) = 20\\log_{10}(A_{RMS,KS}/A_{RMS,NS})$"},{"front":"Lomna frekvenca","back":"Razmerje amplitud pade na $1/\\sqrt{2} = 0{,}707$, to je $-3$ dB."},{"front":"Ločljivost A/D pretvornika","back":"$\\text{loč} = MR/2^B$"},{"front":"Pogoj vzorčenja","back":"$f_{vz} > 2f_{sig}$; v praksi 5- do 10-krat."},{"front":"Navidezna frekvenca","back":"$f^* = |f_{vz}\\,\\mathrm{Int}(f_{sig}/f_{vz}) - f_{sig}|$, Int = najbližje celo število."},{"front":"Idealna linearna značilnica","back":"$I = kV + n$, $k = MR_I/MR_V$, $n = I_{min} - kV_{min}$"},{"front":"Občutljivost","back":"$OB = dI/dV$; pri linearni značilnici $= k$."},{"front":"Razred točnosti","back":"$a = RT/100 \\cdot MR$; velja v vsej skali, zato meri v zgornjem delu."},{"front":"Nelinearnost in histereza","back":"$N = I - I_{id}$, $H = I_{\\downarrow} - I_{\\uparrow}$; oboje v % $MR_I$."},{"front":"Mejni pogrešek odčitavanja","back":"$a = \\text{loč}/2$, $u = a/\\sqrt{3}$ (pravokotna porazdelitev)."},{"front":"Časovno lezenje","back":"$D = e_{novo,\\,pred} - e_{staro,\\,po}$; premik ničle ali sprememba občutljivosti."},{"front":"Interval umerjanja","back":"Določi ga uporabnik. Kratek = dražje, dolg = tveganje neustreznih rezultatov."}]}]},{"id":"k2","name":"2. kolokvij","type":"kolokvij","notes":"<h2>Kaj obsega 2. kolokvij</h2>\n<div class=\"tip\">Predpostavka: drugi kolokvij pokriva dinamične lastnosti, merilno negotovost ter piezoelektrična in uporovna merilna zaznavala. Računsko so najpogostejši sistem 1. reda (časovna konstanta), negotovost posredno merjene veličine, pospeškomer z nabojnim ojačevalnikom in Wheatstonov mostič z merilnimi lističi.</div>\n<h2>Dinamične lastnosti merilne opreme</h2>\n<div class=\"note-card\"><h3>Dinamični pogrešek in dinamično umerjanje</h3>\n<p>Dinamične lastnosti opisujejo merilo, ko se merjena veličina spreminja s časom. <b>Dinamični merilni pogrešek</b> je razlika med izhodom (preračunanim v enote vhoda) in merjeno veličino zaradi spreminjanja: $$e_d(t) = q_i(t) - q_v(t)$$ Dinamične lastnosti določimo:</p>\n<ul><li>\n<b>eksperimentalno</b> z dinamičnim umerjanjem: dinamični generator ustvari znano časovno spremenljivo veličino (skok, sinus, impulz),\n</li><li>\n<b>teoretično</b> z matematičnim modelom (diferencialna enačba) ali numerično.\n</li></ul>\n<p>Primeri dinamičnih generatorjev: hiter preklop med dvema kopelma različnih temperatur (skok temperature), udarna cev ali hitro odpiranje ventila (skok tlaka), elektrodinamični vzbujevalnik (sinusni pospešek), zvočnik v zaprti komori (sinusni tlak).</p>\n<p>Pri sinusnem vhodu ločimo <b>amplitudni</b> pogrešek (izhodna amplituda je drugačna) in <b>fazni</b> pogrešek (izhod zaostaja, $\\Delta\\varphi = \\varphi_i - \\varphi_v$). Relativni amplitudni pogrešek je $A_i/(K A_v) - 1$.</p>\n</div>\n<div class=\"note-card\"><h3>Modeli reda 0, 1 in 2</h3>\n<div class=\"tbl\"><table><thead><tr><th>Red</th><th>Enačba</th><th>Parametri</th><th>Primer</th></tr></thead><tbody><tr><td>0</td><td>$q_i = K q_v$</td><td>$K$</td><td>potenciometer, idealni uporovni listič</td></tr><tr><td>1</td><td>$\\tau \\dot q_i + q_i = K q_v$</td><td>$K$, $\\tau$</td><td>tipalo temperature brez zaščitne cevi</td></tr><tr><td>2</td><td>$\\frac{1}{\\omega_0^2}\\ddot q_i + \\frac{2\\zeta}{\\omega_0}\\dot q_i + q_i = K q_v$</td><td>$K$, $\\omega_0$, $\\zeta$</td><td>pospeškomer, elastični zaznavalni element (membrana)</td></tr></tbody></table></div>\n<p>$K$ je statična občutljivost, $\\tau$ časovna konstanta, $\\omega_0$ lastna krožna frekvenca, $\\zeta$ dušilni razmernik.</p>\n</div>\n<div class=\"note-card\"><h3>Sistem 1. reda: časovna konstanta</h3>\n<p>Časovna konstanta je razmerje med <b>akumulativnostjo</b> (koliko »shrani« element) in <b>prepustnostjo</b> (kako hitro dobiva veličino). Za tipalo temperature iz energijske bilance $m c_p\\, dT/dt = \\alpha A (T_m - T)$ sledi $$\\tau = \\frac{m c_p}{\\alpha A} = \\frac{\\rho c_p V}{\\alpha A}$$ Manjše in tanjše tipalo (majhen $V/A$) ter boljši prestop toplote (večji $\\alpha$, npr. v tekočini, ki se giblje) pomenijo manjši $\\tau$ in hitrejši odziv. Za kroglico premera $d$ je $V/A = d/6$.</p>\n<div class=\"tip\">Primer: jeklena kroglica $d = 2$ mm, $\\rho = 7800$ kg/m³, $c_p = 460$ J/(kg K), v toku zraka z $\\alpha = 120$ W/(m² K). $\\tau = 7800 \\cdot 460 \\cdot 0{,}002/(6 \\cdot 120) = 9{,}97$ s.</div>\n</div>\n<div class=\"note-card\"><h3>Odziv 1. reda na skok</h3>\n<p>Brezdimenzijski odziv na skok vhoda z $q_z$ na $q_k$: $$\\theta_i = \\frac{q_i - q_z}{q_k - q_z} = 1 - e^{-t/\\tau}$$</p>\n<div class=\"tbl\"><table><thead><tr><th>$t$</th><th>$\\tau$</th><th>$2\\tau$</th><th>$3\\tau$</th><th>$4\\tau$</th><th>$5\\tau$</th></tr></thead><tbody><tr><td>$\\theta_i$</td><td>63,2 %</td><td>86,5 %</td><td>95,0 %</td><td>98,2 %</td><td>99,3 %</td></tr></tbody></table></div>\n<p>Časovna konstanta je torej čas, v katerem izhod doseže 63,2 % skočne spremembe. Čas do določenega deleža: $t = -\\tau \\ln(1 - \\theta_i)$.</p>\n<div class=\"tip\">Primer: tipalo s $\\tau = 4$ s prestavimo iz 20 °C v olje s 180 °C. Po 6 s kaže $20 + 160(1 - e^{-1{,}5}) = 144{,}3$ °C. Dinamični pogrešek je v tem trenutku še $-160\\,e^{-1{,}5} = -35{,}7$ °C.</div>\n<p>Pri vhodu, ki narašča enakomerno s hitrostjo $r$ (rampa), izhod v ustaljenem stanju zaostaja za časom $\\tau$; dinamični pogrešek je $-r\\tau$.</p>\n</div>\n<div class=\"note-card\"><h3>Frekvenčni odziv 1. reda</h3>\n<p>Za sinusni vhod s krožno frekvenco $\\omega$: $$\\frac{A_i}{K A_v} = \\frac{1}{\\sqrt{1 + (\\omega\\tau)^2}}, \\qquad \\Delta\\varphi = -\\arctan(\\omega\\tau)$$ <b>Lomna frekvenca</b> $\\omega_l = 1/\\tau$ ($f_l = 1/(2\\pi\\tau)$): razmerje amplitud je $0{,}707$ ($-3$ dB), faza zaostaja za $45^\\circ$. Sistem 1. reda je po obnašanju nizkoprepustni filter.</p>\n</div>\n<div class=\"note-card\"><h3>Sistem 2. reda</h3>\n<p>Za sistem masa-vzmet-dušilka ($m$, $k$, $c$): $$\\omega_0 = \\sqrt{\\frac{k}{m}}, \\qquad \\zeta = \\frac{c}{2\\sqrt{k m}}$$ Odziv na skok:</p>\n<ul><li>\n$\\zeta &lt; 1$ podkritično dušen: niha okoli končne vrednosti, ima prenihaj,\n</li><li>\n$\\zeta = 1$ kritično dušen: najhitrejši odziv brez prenihaja,\n</li><li>\n$\\zeta &gt; 1$ nadkritično dušen: počasen, brez nihanja.\n</li></ul>\n<p>Amplitudna frekvenčna karakteristika: $$\\frac{A_i}{K A_v} = \\frac{1}{\\sqrt{\\left(1 - \\frac{\\omega^2}{\\omega_0^2}\\right)^2 + \\left(2\\zeta\\frac{\\omega}{\\omega_0}\\right)^2}}$$ Pri majhnem dušenju ima izrazit vrh (resonanco) blizu $\\omega_0$. Z $\\zeta \\approx 0{,}6$–$0{,}7$ je karakteristika najdlje ravna. Pri $\\omega = \\omega_0$ je fazni zaostanek $90^\\circ$ ne glede na dušenje, razmerje amplitud pa $1/(2\\zeta)$.</p>\n<div class=\"tip\">Primer: $\\zeta = 0{,}05$, $\\omega/\\omega_0 = 0{,}3$: $A_i/(KA_v) = 1/\\sqrt{(1 - 0{,}09)^2 + 0{,}03^2} = 1{,}098$; amplitudni pogrešek $+9{,}8$ %.</div>\n</div>\n<h2>Merilna negotovost</h2>\n<div class=\"note-card\"><h3>Postopek vrednotenja</h3>\n<p>Vrednotenje sledi smernicam GUM (JCGM 100):</p>\n<ol><li>\nzapišemo <b>model</b> merjenja $y = f(x_1, x_2, \\dots, x_N)$, ki vključuje tudi korekcije,\n</li><li>\npoiščemo vse <b>vire negotovosti</b> (vhodne veličine),\n</li><li>\nvsakemu viru določimo <b>standardno negotovost</b> $u(x_i)$ po metodi A ali B,\n</li><li>\ndoločimo <b>koeficiente občutljivosti</b> $c_i = \\partial f/\\partial x_i$,\n</li><li>\nizračunamo <b>sestavljeno standardno negotovost</b> $u_c(y)$,\n</li><li>\nizberemo faktor razširitve $k$ in izračunamo <b>razširjeno negotovost</b> $U = k\\, u_c$,\n</li><li>\nzapišemo rezultat z negotovostjo, $k$ in verjetnostjo pokritja.\n</li></ol>\n<p>Pregled prispevkov zberemo v <b>proračunu negotovosti</b> (tabela: vir, vrednost, porazdelitev, $u(x_i)$, $c_i$, prispevek $u_i(y)$).</p>\n</div>\n<div class=\"note-card\"><h3>Viri negotovosti</h3>\n<p>Pogosti prispevki merilne opreme in postopka: negotovost umerjanja (iz certifikata), nekorigirani sistematični pogreški, časovno lezenje, ločljivost in odčitavanje, vpliv okolice (temperatura), dinamični vplivi, način namestitve, nepopolna definicija merjene veličine (nehomogenost merjenca), negotovost konstant in podatkov iz literature.</p>\n</div>\n<div class=\"note-card\"><h3>Metoda A: statistična obdelava ponovitev</h3>\n<p>Iz $n$ ponovitev izračunamo povprečje in eksperimentalni standardni odmik: $$\\bar q = \\frac{1}{n}\\sum_{j=1}^{n} q_j, \\qquad s = \\sqrt{\\frac{1}{n-1}\\sum_{j=1}^{n}(q_j - \\bar q)^2}$$ $s$ opiše raztros posameznih izmerkov. Ker kot rezultat podamo povprečje, je negotovost tipa A <b>standardni odmik povprečja</b>: $$u_A = s(\\bar q) = \\frac{s}{\\sqrt{n}}$$</p>\n<div class=\"tip\">Primer: pet odčitkov tlaka v rezervoarju 4,012; 4,018; 4,009; 4,015; 4,016 bar. $\\bar q = 4{,}0140$ bar, $s = 0{,}0035$ bar, $u_A = 0{,}0035/\\sqrt{5} = 0{,}0016$ bar.</div>\n</div>\n<div class=\"note-card\"><h3>Metoda B: druge informacije</h3>\n<p>Negotovost ocenimo iz podatkov proizvajalca, certifikata o umerjanju, razreda točnosti, ločljivosti, izkušenj ali literature.</p>\n<div class=\"tbl\"><table><thead><tr><th>Podatek</th><th>Porazdelitev</th><th>Standardna negotovost</th></tr></thead><tbody><tr><td>certifikat: $U$ s faktorjem $k$</td><td>normalna</td><td>$u = U/k$</td></tr><tr><td>meje $\\pm a$, vse vrednosti enako verjetne (ločljivost, razred točnosti, temperaturni vpliv, lezenje)</td><td>pravokotna</td><td>$u = a/\\sqrt{3}$</td></tr><tr><td>meje $\\pm a$, vrednosti blizu sredine bolj verjetne</td><td>trikotna</td><td>$u = a/\\sqrt{6}$</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Koeficienti občutljivosti in sestavljena negotovost</h3>\n<p>Pri posredno merjeni veličini se negotovost vhoda prenese na rezultat prek <b>koeficienta občutljivosti</b> (naklona funkcije): $$u_i(y) = \\left|\\frac{\\partial f}{\\partial x_i}\\right| u(x_i)$$ Za medsebojno neodvisne (nekorelirane) vhode prispevke seštejemo kvadratno: $$u_c(y) = \\sqrt{\\sum_{i=1}^{N} u_i^2(y)}$$ Za produkt potenc $y = C\\, x_1^{p_1} x_2^{p_2} \\cdots$ je bolj priročna relativna oblika: $$\\frac{u_c(y)}{|y|} = \\sqrt{\\sum_i \\left(p_i \\frac{u(x_i)}{x_i}\\right)^2}$$</p>\n<div class=\"tip\">Primer: gostota valja $\\rho = 4m/(\\pi d^2 h)$ z $m = 245{,}0$ g ($u = 0{,}1$ g), $d = 25{,}00$ mm ($u = 0{,}01$ mm), $h = 64{,}0$ mm ($u = 0{,}05$ mm). $\\rho = 7{,}799$ g/cm³. Relativno: $\\sqrt{(0{,}1/245)^2 + (2 \\cdot 0{,}01/25)^2 + (0{,}05/64)^2} = 0{,}00119$, torej $u_c(\\rho) = 0{,}0093$ g/cm³. Premer prispeva največ, ker nastopa s potenco 2.</div>\n</div>\n<div class=\"note-card\"><h3>Razširjena negotovost</h3>\n<p>$$U = k\\, u_c(y)$$ Pri normalni porazdelitvi:</p>\n<div class=\"tbl\"><table><thead><tr><th>$k$</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>verjetnost pokritja</td><td>68,27 %</td><td>95,45 %</td><td>99,73 %</td></tr></tbody></table></div>\n<p>Pri malem številu ponovitev, ko prevladuje prispevek tipa A, uporabimo Studentovo porazdelitev s $\\nu = n - 1$ prostostnimi stopnjami: $k = t_p(\\nu)$. Pri sestavljeni negotovosti iz več virov efektivno število prostostnih stopenj ocenimo z enačbo Welch-Satterthwaite.</p>\n<div class=\"tbl\"><table><thead><tr><th>$\\nu$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>9</th><th>19</th><th>$\\infty$</th></tr></thead><tbody><tr><td>$t$ za 95,45 %</td><td>4,53</td><td>3,31</td><td>2,87</td><td>2,65</td><td>2,32</td><td>2,14</td><td>2,00</td></tr></tbody></table></div>\n<div class=\"tip\">Pozor na izraze: interval $t \\cdot s/\\sqrt{n}$ je <b>razširjena</b> negotovost (ima faktor razširitve), ne standardna. Standardna negotovost je vedno pri $k = 1$.</div>\n</div>\n<h2>Piezoelektrična merilna zaznavala</h2>\n<div class=\"note-card\"><h3>Piezoelektrični učinek</h3>\n<p><b>Neposredni</b> učinek: ko piezoelektrični material obremenimo mehansko, se na njegovih površinah loči naboj. Uporaba: zaznavala sile, tlaka, pospeška, vžigalniki.</p>\n<p><b>Obratni</b> učinek: električna napetost povzroči deformacijo. Uporaba: aktuatorji (pozicionirniki), izvori ultrazvoka, brenčači.</p>\n<p>Učinek je linearen in povračljiv. Ustvarjeni naboj je sorazmeren sili: $$q = d \\cdot F$$ $d$ je piezoelektrični koeficient (pri kremenu za vzdolžni učinek $d_{11} \\approx 2{,}3$ pC/N).</p>\n</div>\n<div class=\"note-card\"><h3>Materiali</h3>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Kremen (monokristal)</th><th>Piezokeramika (npr. PZT)</th></tr></thead><tbody><tr><td>izvor</td><td>naravni ali gojeni kristal</td><td>sintran polikristal, ki ga je treba polarizirati</td></tr><tr><td>občutljivost</td><td>majhna</td><td>velika (red velikosti 100-krat večja)</td></tr><tr><td>stabilnost</td><td>zelo dobra, majhna temperaturna odvisnost</td><td>slabša, starenje, izguba polarizacije nad Curiejevo temperaturo</td></tr><tr><td>uporaba</td><td>merilniki sile in tlaka visoke točnosti</td><td>pospeškomeri, aktuatorji, ultrazvok</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Izvedbe zaznavalnega elementa</h3>\n<ul><li>\n<b>Vzdolžni</b> učinek: naboj nastaja na ploskvah, na katere deluje sila. Z $n$ ploščicami, vezanimi električno vzporedno, se naboj sešteje: $q = n\\, d_{xx} F$, občutljivost $K_f = n\\, d_{xx}$.\n</li><li>\n<b>Prečni</b> učinek: naboj nastaja na ploskvah, vzporednih s silo; občutljivost je sorazmerna razmerju dimenzij ploščice, $K_f = \\frac{b}{a} d_{xy}$, zato jo lahko povečamo z obliko.\n</li><li>\n<b>Strižni</b> učinek: element je obremenjen strižno; pogost v pospeškomerih, ker je manj občutljiv na temperaturo in deformacijo podlage.\n</li></ul>\n<div class=\"tip\">Primer: paket 4 kremenovih ploščic ($d = 2{,}3$ pC/N) obremenimo s 500 N: $q = 4 \\cdot 2{,}3 \\cdot 500 = 4600$ pC.</div>\n</div>\n<div class=\"note-card\"><h3>Pospeškomer</h3>\n<p>Seizmična masa $m$ pritiska na piezoelement s togostjo $k$. Pri pospešku $a$ deluje sila $F = m a$, zato je občutljivost $$K_{zaz} = \\frac{q}{a} = m K_f$$ Lastna frekvenca $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$: večja masa da večjo občutljivost in nižjo lastno frekvenco. Piezoelektrični pospeškomer je zelo malo dušen sistem 2. reda, zato je uporabno območje omejeno pod resonanco:</p>\n<div class=\"tbl\"><table><thead><tr><th>dovoljen amplitudni pogrešek</th><th>uporabno do</th></tr></thead><tbody><tr><td>1 %</td><td>$0{,}10\\, f_0$</td></tr><tr><td>5 %</td><td>$0{,}22\\, f_0$</td></tr><tr><td>3 dB</td><td>$0{,}54\\, f_0$</td></tr></tbody></table></div>\n<p>Pospešek pogosto podajamo v enotah $g$; normni težni pospešek je $g_n = 9{,}80665$ m/s².</p>\n<p>Namestitev vpliva na zgornjo mejo: privijačen pospeškomer ohrani visoko resonanco, magnetni podstavek ali lepilni vosek jo zmanjšata, ročna sonda pa najbolj.</p>\n</div>\n<div class=\"note-card\"><h3>Nabojni ojačevalnik</h3>\n<p>Piezoelement odda majhen naboj pri zelo veliki notranji upornosti. <b>Nabojni ojačevalnik</b> (operacijski ojačevalnik s kondenzatorjem $C$ v povratni vezavi) ga pretvori v napetost: $$u = \\frac{q}{C}, \\qquad K_{no} = \\frac{u}{q} = \\frac{1}{C}$$ Izhod ni odvisen od kapacitivnosti kabla. Občutljivost celotne verige je produkt: $$K = K_{zaz} \\cdot K_{no}$$ Naboj počasi odteka (končna izolacijska upornost, upor v povratni vezavi), zato piezoelektrična zaznavala niso primerna za statične meritve; spodnjo mejno frekvenco določa časovna konstanta $R C$ ($f_s = 1/(2\\pi R C)$), kvazistatično lahko merimo le kratek čas.</p>\n<div class=\"tip\">Primer: pospeškomer 3,2 pC/(m/s²), ojačevalnik 5 mV/pC. $K = 16$ mV/(m/s²). Izhod 0,80 V pomeni pospešek 50 m/s² $= 5{,}10\\, g$.</div>\n<p>Danes so pogosti pospeškomeri z <b>vgrajeno elektroniko</b> (IEPE), ki imajo napetostni izhod in jih napaja merilna kartica s stalnim tokom.</p>\n</div>\n<div class=\"note-card\"><h3>Prednosti in slabosti</h3>\n<p>Prednosti: velika togost in visoka lastna frekvenca (širok frekvenčni obseg), majhna masa in dimenzije, širok merilni razpon, ni potrebno napajanje zaznavala (aktivno zaznavalo).</p>\n<p>Slabosti: ni statičnih meritev, temperaturna občutljivost (piroelektrični učinek pri keramiki), triboelektrični šum premikajočega se kabla, potrebna je posebna elektronika z veliko vhodno upornostjo.</p>\n</div>\n<h2>Uporovna merilna zaznavala</h2>\n<div class=\"note-card\"><h3>Uporovni merilni listič</h3>\n<p>Uporovni listič je tanka vijugasta kovinska folija (ali žica) na nosilni foliji, prilepljena na površino elementa. Ko se element deformira, se listič raztegne ali skrči in spremeni upornost. Relativna sprememba upornosti je sorazmerna deformaciji: $$\\frac{\\Delta R}{R} = K\\, \\varepsilon$$ $K$ je <b>faktor lističa</b> (k-faktor). Upornost žice $R = \\rho l/A$ se spremeni zaradi spremembe dolžine, prečnega prereza (Poissonov pojav) in specifične upornosti: $$K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$$ $\\mu$ je Poissonovo število (pogosto tudi $\\nu$). Pri kovinskih lističih je $K \\approx 2$ (prevladuje geometrija), pri polprevodniških (piezouporovnih) je zaradi velike spremembe $\\rho$ tudi 50–150, a z večjo temperaturno odvisnostjo in nelinearnostjo.</p>\n<p>Običajne upornosti lističev so 120 Ω, 350 Ω in 1000 Ω. Deformacije so majhne, zato jih podajamo v µm/m (»mikrostrain«, $10^{-6}$).</p>\n<div class=\"tip\">Primer: listič s $K = 2{,}1$ pri $\\varepsilon = 600$ µm/m: $\\Delta R/R = 2{,}1 \\cdot 600 \\cdot 10^{-6} = 1{,}26\\cdot10^{-3} = 0{,}126$ %. Sprememba je tako majhna, da jo merimo z mostičem.</div>\n</div>\n<div class=\"note-card\"><h3>Deformacija, napetost in Poissonov pojav</h3>\n<p>Pri enoosni obremenitvi v elastičnem območju velja Hookov zakon $\\sigma = E\\varepsilon$, pri osni sili $\\sigma = F/A$. Prečna deformacija je nasprotnega predznaka: $\\varepsilon_{\\text{prečna}} = -\\mu\\, \\varepsilon_{\\text{vzdolžna}}$.</p>\n<p>Pri upogibu konzole z obremenitvijo $F$ na razdalji $L$ od mesta lističa je napetost na površini $\\sigma = M/W = F L/W$, za pravokotni prerez $W = b h^2/6$. Zgornja in spodnja površina imata deformaciji enake velikosti in nasprotnega predznaka.</p>\n</div>\n<div class=\"note-card\"><h3>Wheatstonov mostič</h3>\n<p>Spremembe upornosti so zelo majhne, zato lističe vežemo v Wheatstonov mostič, ki da izhodno napetost, sorazmerno razliki: $$U_{izh} = \\left(\\frac{R_3}{R_3 + R_4} - \\frac{R_2}{R_1 + R_2}\\right) U_{nap}$$ $R_1$ in $R_2$ tvorita eno polovico mostiča, $R_3$ in $R_4$ drugo; $R_1$ in $R_3$ ležita v nasprotnih vejah. Ob enakih nazivnih upornostih $R$ in majhnih spremembah: $$U_{izh} = \\frac{U_{nap}}{4}\\cdot\\frac{\\Delta R_1 - \\Delta R_2 + \\Delta R_3 - \\Delta R_4}{R} = \\frac{U_{nap} K}{4}\\left(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4\\right)$$</p>\n<p>Pravilo: deformacije <b>sosednjih</b> vej se odštevajo, <b>nasprotnih</b> pa seštevajo.</p>\n<div class=\"tbl\"><table><thead><tr><th>Vezava</th><th>Aktivni lističi</th><th>Izhod (enoosna $\\varepsilon$, upogib $\\pm\\varepsilon$)</th></tr></thead><tbody><tr><td>četrtinski mostič</td><td>1</td><td>$\\frac{U_{nap}K}{4}\\varepsilon$</td></tr><tr><td>polmostič (upogib, $+\\varepsilon$ in $-\\varepsilon$ v sosednjih vejah)</td><td>2</td><td>$\\frac{U_{nap}K}{2}\\varepsilon$</td></tr><tr><td>polni mostič (upogib, štirje lističi)</td><td>4</td><td>$U_{nap}K\\varepsilon$</td></tr><tr><td>polni mostič (osna sila, dva vzdolžna, dva prečna)</td><td>4</td><td>$\\frac{U_{nap}K}{2}(1+\\mu)\\varepsilon$</td></tr></tbody></table></div>\n<div class=\"tip\">Primer: palica pri osni obremenitvi, $\\varepsilon = 400$ µm/m, $\\mu = 0{,}3$, polni mostič z dvema vzdolžnima in dvema prečnima lističema, $K = 2$, $U_{nap} = 10$ V. $U_{izh} = \\frac{10 \\cdot 2}{4}(0{,}0004 + 0{,}00012 + 0{,}0004 + 0{,}00012) = 5{,}2$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Temperaturna kompenzacija</h3>\n<p>Temperatura spremeni upornost lističa in raztezek podlage, kar bi mostič zaznal kot deformacijo. Ker se enake spremembe v sosednjih vejah odštejejo, kompenziramo z <b>lističem v sosednji veji</b>, ki ima enako temperaturo, a ni obremenjen (kompenzacijski listič), ali pa z aktivnimi lističi v vseh vejah (pol- in polni mostič se kompenzirata sama). Pomaga tudi samokompenzacijski listič, prilagojen razteznosti materiala podlage.</p>\n<p><b>Mostični ojačevalnik</b> napaja mostič in ojača njegov izhod (mostič + instrumentacijski ojačevalnik). Pri napajanju pazimo na samosegrevanje lističa; previsoka napetost poveča lezenje ničle. Termični šum pri majhnih signalih zmanjša SNR.</p>\n</div>\n<div class=\"note-card\"><h3>Piezouporovno zaznavalo tlaka</h3>\n<p>Tanka silicijeva membrana na debelejšem okvirju ima vdelane štiri piezouporovne upore, vezane v polni Wheatstonov mostič. Dva sta obremenjena natezno, dva tlačno, zato se njuni prispevki seštevajo, temperaturni vplivi pa se delno izničijo.</p>\n</div>\n<div class=\"note-card\"><h3>Uporovna zaznavala temperature</h3>\n<p>Kovinski upor spreminja upornost s temperaturo. Za platinasto zaznavalo (Pt100: 100 Ω pri 0 °C) velja za 0–850 °C enačba Callendar-van Dusen: $$R(T) = R_0\\,(1 + A T + B T^2), \\quad A = 3{,}9083\\cdot10^{-3}\\ \\text{°C}^{-1},\\ B = -5{,}775\\cdot10^{-7}\\ \\text{°C}^{-2}$$ Uporabljajo se tudi nikelj in baker. <b>Termistorji</b> so polprevodniški upori z veliko, nelinearno temperaturno odvisnostjo: NTC (upornost pada s temperaturo) in PTC (narašča).</p>\n<p>Pri meritvi z dvožilnim priključkom se upornost vodnikov prišteje zaznavalu; tro- in štirižilna vezava ta vpliv odpravita.</p>\n<div class=\"tip\">Primer: Pt100 pri 120 °C: $R = 100(1 + 3{,}9083\\cdot10^{-3}\\cdot120 - 5{,}775\\cdot10^{-7}\\cdot120^2) = 146{,}07$ Ω. Upornost dvožilnega voda 0,8 Ω bi povzročila pogrešek približno $0{,}8/0{,}385 = 2{,}1$ °C.</div>\n</div>\n<div class=\"note-card\"><h3>Potenciometrično zaznavalo pomika</h3>\n<p>Drsnik na uporovni stezi deli napajalno napetost sorazmerno pomiku (red 0). Merilnik z končno notranjo upornostjo obremeni delilnik in povzroči nelinearnost, zato mora biti njegova upornost mnogo večja od upornosti potenciometra.</p>\n</div>","decks":[{"id":"fs-meritve-dinamicne","name":"Dinamične lastnosti merilne opreme","questions":[{"id":"icbb9f5fcaa","q":"Kaj je dinamični merilni pogrešek?","options":["Pogrešek, ki ga povzroči vibriranje ohišja merila","Razlika med rezultatoma dveh zaporednih umerjanj","Največji dopustni pogrešek iz razreda točnosti","Razlika med izhodom in vhodom zaradi spreminjanja vhoda s časom"],"correct":3,"explanation":"$e_d(t) = q_i(t) - q_v(t)$. Pri stalni veličini izgine, pri hitrem spreminjanju pa merilo ne sledi vhodu."},{"id":"i550d0d61d0","q":"Čemu služi dinamični generator pri dinamičnem umerjanju?","options":["Ohranja stalno temperaturo v laboratoriju","Napaja merilo med postopkom umerjanja","Ustvari znano časovno spremenljivo merjeno veličino","Odstrani šum iz izhodnega signala merila"],"correct":2,"explanation":"Z znanim vhodom (npr. skokom temperature ali sinusnim pospeškom) primerjamo odziv merila in določimo parametre, kot so časovna konstanta ali frekvenčna karakteristika."},{"id":"i594a78068e","q":"Kateri parameter v celoti opiše dinamiko sistema 1. reda (poleg statične občutljivosti)?","options":["Lastna frekvenca","Dušilni razmernik","Časovna konstanta","Ločljivost"],"correct":2,"explanation":"Model $\\tau\\dot q_i + q_i = K q_v$ ima en dinamični parameter, $\\tau$."},{"id":"ic72cc06e9f","q":"Od česa je odvisna časovna konstanta temperaturnega tipala?","options":["Od ločljivosti prikaza, ki je priključen na tipalo","Od števila bitov pretvornika v merilni verigi","Samo od temperature okolice, v kateri tipalo miruje","Od toplotne kapacitete tipala in prenosa toplote nanj"],"correct":3,"explanation":"$\\tau = m c_p/(\\alpha A)$: akumulativnost (masa, specifična toplota) proti prepustnosti (toplotna prestopnost, površina)."},{"id":"i823b6b327c","q":"Kako najlaže zmanjšamo časovno konstanto temperaturnega tipala?","options":["Z večjo maso tipala, ki hrani več toplote","Z daljšim in tanjšim priključnim kablom","Z debelejšo zaščitno cevjo okoli tipala","Z manjšim tipalom in boljšim prestopom toplote"],"correct":3,"explanation":"Manjši $V/A$ zmanjša akumulativnost, večji $\\alpha$ poveča prepustnost; oboje zmanjša $\\tau$. Zaščitna cev doda maso in toplotni upor, zato je tipalo počasnejše."},{"id":"iecfd7d7fe5","q":"Koliko skočne spremembe doseže sistem 1. reda po času, enakem časovni konstanti?","options":["95 %","50 %","63,2 %","86,5 %"],"correct":2,"explanation":"$\\theta = 1 - e^{-1} = 0{,}632$. Po $3\\tau$ je 95 %, po $5\\tau$ 99,3 %."},{"id":"ie7c0b25dfb","q":"Merjena temperatura enakomerno narašča. Kaj kaže tipalo 1. reda v ustaljenem stanju?","options":["Vrednost, ki niha okoli prave s periodo τ","Stalno vrednost, ki je bila na začetku rampe","Pravo vrednost, saj se zaostanek s časom izniči","Vrednost, ki za pravo zaostaja za časom τ"],"correct":3,"explanation":"Pri rampi s hitrostjo $r$ je izhod po prehodnem pojavu vzporeden vhodu, a zamaknjen za $\\tau$; dinamični pogrešek je $-r\\tau$."},{"id":"icba0bcdc0d","q":"Koliko je razmerje amplitud pri lomni frekvenci sistema 1. reda?","options":["1,0","0,707","0,5","0,632"],"correct":1,"explanation":"Pri $\\omega = 1/\\tau$ je $1/\\sqrt{1 + 1} = 0{,}707$ ($-3$ dB), fazni zaostanek pa $45^\\circ$.","wrong":{"0,632":"63,2 % velja za skočni odziv ob času τ, ne za frekvenčni odziv."}},{"id":"ie927cadd55","q":"Kakšen filter je po obnašanju sistem 1. reda?","options":["Pasovna zapora","Nizkoprepustni","Pasovno prepustni","Visokoprepustni"],"correct":1,"explanation":"Počasne spremembe prepusti skoraj nespremenjene, hitre pa duši; nad lomno frekvenco amplituda pada."},{"id":"idc26db4d02","q":"Katera parametra (poleg statične občutljivosti) opišeta sistem 2. reda?","options":["Lastna frekvenca in dušilni razmernik","Razred točnosti in histereza","Frekvenca vzorčenja in število bitov","Časovna konstanta in ločljivost"],"correct":0,"explanation":"$\\omega_0 = \\sqrt{k/m}$ in $\\zeta = c/(2\\sqrt{km})$ pri modelu masa-vzmet-dušilka."},{"id":"i7ea94d6af4","q":"Kako se na skok odzove kritično dušen sistem 2. reda?","options":["Najhitreje doseže končno vrednost brez prenihaja","Najprej preseže končno vrednost za približno 50 %","Končne vrednosti ne doseže, ker ga dušenje ustavi","Niha okoli končne vrednosti s stalno amplitudo"],"correct":0,"explanation":"Pri $\\zeta = 1$ ni nihanja. Podkritično dušen ($\\zeta < 1$) niha s prenihajem, nadkritično dušen se počasi približuje."},{"id":"i5656e8a38e","q":"Kaj se zgodi z razmerjem amplitud malo dušenega sistema 2. reda blizu lastne frekvence?","options":["Pade na 0,707 kot pri lomni frekvenci","Pade na nič, ker sistem ne prepušča","Izrazito naraste zaradi resonance","Ostane enako 1 kot pri nizkih frekvencah"],"correct":2,"explanation":"Pri $\\omega = \\omega_0$ je razmerje $1/(2\\zeta)$; pri majhnem $\\zeta$ je zelo veliko. Zato malo dušeno merilo uporabljamo daleč pod resonanco."},{"id":"i3315e4dfef","q":"Pri katerem dušilnem razmerniku ostane amplitudna karakteristika sistema 2. reda najdlje ravna?","options":["Pri približno 0,6 do 0,7","Pri točno 1,0","Pri več kot 2","Pri približno 0,05"],"correct":0,"explanation":"Z $\\zeta \\approx 0{,}6$–$0{,}7$ karakteristika nima izrazitega vrha in ostane blizu 1 do večjega dela $\\omega_0$."},{"id":"iba10c7d728","q":"Kolikšen je fazni zaostanek sistema 2. reda pri lastni frekvenci?","options":["180°","0°","45°","90°"],"correct":3,"explanation":"Pri lastni frekvenci zaostaja izhod za 90° ne glede na dušenje; pri zelo visokih frekvencah gre zaostanek proti 180°."},{"id":"i328d0c01ba","type":"match","q":"Poveži merilni element z modelom dinamike.","pairs":[{"term":"Potenciometrično zaznavalo pomika","def":"Sistem reda 0"},{"term":"Neoplaščeno temperaturno tipalo","def":"Sistem 1. reda"},{"term":"Piezoelektrični pospeškomer","def":"Sistem 2. reda (malo dušen)"},{"term":"Membrana tlačnega zaznavala","def":"Sistem 2. reda (elastični element z maso)"}],"explanation":"Red modela določa število elementov, ki shranjujejo energijo: toplotna kapaciteta pri tipalu, masa in vzmet pri pospeškomeru."}]},{"id":"fs-meritve-negotovost","name":"Merilna negotovost","questions":[{"id":"i0e685dad86","q":"Kaj je prvi korak pri vrednotenju merilne negotovosti?","options":["Izračun razširjene negotovosti iz standardne","Izbira faktorja razširitve glede na zahtevano verjetnost","Zapis modela, ki povezuje rezultat z vhodnimi veličinami","Zaokroževanje rezultata na dve značilni mesti"],"correct":2,"explanation":"Brez modela $y = f(x_1, \\dots, x_N)$ ne vemo, katere vhodne veličine prispevajo in s kakšnimi koeficienti občutljivosti."},{"id":"i2a01bedca7","q":"Kako ocenimo negotovost po metodi A?","options":["S statistično obdelavo ponovljenih meritev","S podatkom iz certifikata o umerjanju","Z razredom točnosti, ki ga navaja proizvajalec","Z oceno izkušenega merilca brez meritev"],"correct":0,"explanation":"Metoda A uporabi raztros ponovitev. Vse druge informacije (certifikat, razred točnosti, ločljivost, literatura) so metoda B."},{"id":"i0c24dd7095","q":"Kateri podatek je primer vrednotenja po metodi B?","options":["Raztros rezultatov, izmerjenih v istem dnevu","Standardni odmik desetih ponovitev meritve","Standardni odmik povprečja dvajsetih meritev","Negotovost etalona iz certifikata o umerjanju"],"correct":3,"explanation":"Certifikat, specifikacija proizvajalca, ločljivost in temperaturni vpliv so informacije zunaj trenutne serije meritev."},{"id":"i766948c03a","q":"Kaj je standardna negotovost tipa A, ko kot rezultat podamo povprečje n meritev?","options":["$s/n$","Standardni odmik posameznih meritev s","$s/\\sqrt{n}$","$s \\cdot n$"],"correct":2,"explanation":"Povprečje je manj razpršeno od posameznih meritev; njegov standardni odmik je $s/\\sqrt{n}$.","wrong":{"Standardni odmik posameznih meritev s":"$s$ opiše raztros posamezne meritve; za povprečje delimo z $\\sqrt{n}$."}},{"id":"i0fa4e68fbb","q":"V certifikatu piše U = 0,12 °C (k = 2). Kolikšna je standardna negotovost etalona?","options":["0,12 °C","0,24 °C","0,06 °C","0,069 °C"],"correct":2,"explanation":"$u = U/k = 0{,}12/2 = 0{,}06$ °C (normalna porazdelitev).","wrong":{"0,069 °C":"Deljenje s $\\sqrt{3}$ velja za pravokotno porazdelitev z mejami $\\pm a$, ne za razširjeno negotovost s podanim $k$."}},{"id":"i03d98885c8","q":"Kateri porazdelitvi pripišemo prispevek, za katerega poznamo samo meje ±a in nimamo razloga, da bi bila katera vrednost bolj verjetna?","options":["Trikotni","Studentovi","Normalni","Pravokotni"],"correct":3,"explanation":"Pravokotna porazdelitev, $u = a/\\sqrt{3}$. Tako obravnavamo ločljivost, razred točnosti, temperaturni vpliv ali lezenje."},{"id":"id79bbd8746","q":"Kaj pove koeficient občutljivosti pri posredno merjeni veličini?","options":["Koliko ponovitev potrebujemo za to vhodno veličino","Kolikšen faktor razširitve izberemo za rezultat","Kako se rezultat spremeni ob spremembi vhodne veličine","Kolikšna je ločljivost merila za to vhodno veličino"],"correct":2,"explanation":"$c_i = \\partial f/\\partial x_i$ je naklon modela glede na vhod; z njim negotovost vhoda pretvorimo v enote rezultata: $u_i(y) = |c_i|\\,u(x_i)$."},{"id":"id551f2a6df","q":"Kako združimo med seboj neodvisne prispevke k sestavljeni standardni negotovosti?","options":["Upoštevamo samo največji prispevek","Seštejemo kvadrate in korenimo","Prispevke med seboj pomnožimo","Prispevke preprosto seštejemo"],"correct":1,"explanation":"$u_c = \\sqrt{\\sum u_i^2}$. Navadna vsota bi precenila negotovost, ker se neodvisni vplivi ne seštejejo vedno v isto smer."},{"id":"i624e65dc6c","q":"Rezultat je $y = x_1^2 \\cdot x_2$. Kako relativna negotovost $x_1$ vpliva na relativno negotovost $y$?","options":["Z enako težo kot pri $x_2$","Z dvojno težo (potenca 2)","S polovično težo","Sploh ne vpliva"],"correct":1,"explanation":"Pri produktu potenc je $u(y)/y = \\sqrt{(2\\,u(x_1)/x_1)^2 + (u(x_2)/x_2)^2}$; potenca pomnoži relativni prispevek."},{"id":"ie6f670bd41","q":"Kolikšna je verjetnost pokritja pri k = 2 in normalni porazdelitvi?","options":["95,45 %","99,73 %","68,27 %","90,00 %"],"correct":0,"explanation":"k = 1 da 68,27 %, k = 2 da 95,45 % in k = 3 da 99,73 %."},{"id":"ic8b6bac0f5","q":"Kdaj namesto k = 2 uporabimo večji faktor iz Studentove porazdelitve?","options":["Kadar je prikaz merila digitalen","Kadar prevladuje tip A iz malo ponovitev","Kadar je negotovost zelo majhna","Vedno, kadar merimo temperaturo"],"correct":1,"explanation":"Iz malo ponovitev je ocena standardnega odmika negotova, zato je interval za isto verjetnost širši. Pri velikem številu prostostnih stopenj gre t proti 2."},{"id":"i9eae81be74","q":"Izraz $t \\cdot s/\\sqrt{n}$ (npr. pri 95 %) je:","options":["sistematični pogrešek","standardna negotovost","razširjena negotovost","ločljivost"],"correct":2,"explanation":"Faktor $t$ ima vlogo faktorja razširitve, zato je rezultat razširjena negotovost. Standardna negotovost povprečja je $s/\\sqrt{n}$ (k = 1)."},{"id":"ida519959fc","q":"Kateri prispevek ni povezan z merilno opremo, temveč z merjencem?","options":["Ločljivost prikaza merila pri odčitavanju","Negotovost umerjanja merila iz certifikata","Lezenje merila od zadnjega umerjanja","Nehomogenost merjenca, npr. različen premer gredi"],"correct":3,"explanation":"Nepopolna definicija merjene veličine je pogost vir negotovosti: »premer gredi« je odvisen od mesta merjenja, če gred ni idealno valjasta."},{"id":"i29a15a2836","q":"Kaj vsebuje proračun negotovosti?","options":["Tabelo virov s porazdelitvami, $u(x_i)$, $c_i$ in prispevki","Seznam merilcev, ki so sodelovali pri meritvi","Ceno umerjanja in rok za naslednje umerjanje","Samo končni rezultat z razširjeno negotovostjo"],"correct":0,"explanation":"Tabela pokaže, kateri vir prevladuje, in omogoči, da izboljšamo prav tistega."},{"id":"i3aeb68e194","type":"match","q":"Poveži podatek s standardno negotovostjo, ki iz njega sledi.","pairs":[{"term":"Certifikat: U s faktorjem k","def":"U/k"},{"term":"Meje ±a, vse vrednosti enako verjetne","def":"a/√3"},{"term":"Meje ±a, sredina bolj verjetna","def":"a/√6"},{"term":"n ponovitev s standardnim odmikom s","def":"s/√n"}],"explanation":"Prvi trije so metoda B (iz informacij), zadnji je metoda A (iz ponovitev)."}]},{"id":"fs-meritve-piezo","name":"Piezoelektrična merilna zaznavala","questions":[{"id":"i72ef1bfc32","q":"Kaj je neposredni piezoelektrični učinek?","options":["Magnetno polje v kristalu inducira napetost","Električna napetost povzroči deformacijo kristala","Mehanska obremenitev povzroči ločitev naboja","Sprememba temperature spremeni upornost kristala"],"correct":2,"explanation":"Neposredni učinek izkoriščajo zaznavala sile, tlaka in pospeška. Obratni učinek (napetost → deformacija) izkoriščajo aktuatorji in izvori ultrazvoka."},{"id":"i8a5c267a8b","q":"Kje se uporablja obratni piezoelektrični učinek?","options":["V uporovnem lističu na nosilcu","V nabojnem ojačevalniku za pospeškomere","V aktuatorju za fino pozicioniranje","V termoparu za merjenje temperature"],"correct":2,"explanation":"Napetost na piezoelementu povzroči majhen, a zelo natančen pomik, ki ga uporabljajo pozicionirniki in vzbujevalniki ultrazvoka."},{"id":"iebe2ace65c","q":"Kako je naboj piezoelementa odvisen od sile?","options":["Naboj je neodvisen od sile","Sorazmerno, q = d·F","Kvadratno","Obratno sorazmerno"],"correct":1,"explanation":"Učinek je linearen: $q = d \\cdot F$, kjer je $d$ piezoelektrični koeficient (za kremen okoli 2,3 pC/N)."},{"id":"i3640d07446","q":"Kaj je prednost kremena pred piezokeramiko?","options":["Večja piezoelektrična občutljivost","Nižja cena in lažja izdelava","Boljša časovna in temperaturna stabilnost","Za delovanje ne potrebuje elektrod"],"correct":2,"explanation":"Kremen je manj občutljiv, a zelo stabilen, zato ga izberemo za merilnike sile in tlaka visoke točnosti. Keramika ima veliko večjo občutljivost."},{"id":"i4f842bc5d5","q":"Zakaj pri zaznavalu sile z vzdolžnim učinkom zložimo več ploščic?","options":["Da vpliv temperature na naboj povsem izgine","Da zaznavalo lahko meri tudi stalno silo","Da zmanjšamo togost in povečamo pomik zaznavala","Da se naboji vzporedno vezanih ploščic seštejejo"],"correct":3,"explanation":"$K_f = n\\, d_{xx}$: vsaka ploščica prispeva enak naboj, elektrode pa so vezane vzporedno."},{"id":"if6f1b04e82","q":"S čim povečamo občutljivost elementa s prečnim piezoelektričnim učinkom?","options":["Z višjo napajalno napetostjo","Z višjo delovno temperaturo","Z razmerjem dimenzij ploščice b/a","S številom elektrod na ploščici"],"correct":2,"explanation":"$K_f = (b/a)\\,d_{xy}$: daljša in tanjša ploščica da več naboja pri isti sili."},{"id":"id208a47423","q":"Kaj se zgodi, če pospeškomeru povečamo seizmično maso?","options":["Občutljivost pade, lastna frekvenca se poveča","Občutljivost in lastna frekvenca ostaneta enaki","Občutljivost in lastna frekvenca se povečata","Občutljivost se poveča, lastna frekvenca pade"],"correct":3,"explanation":"$K_{zaz} = m K_f$ raste z maso, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$ pa pada. Izbira pospeškomera je kompromis med občutljivostjo in frekvenčnim obsegom."},{"id":"i3cf24ffe93","q":"Do katere frekvence je piezoelektrični pospeškomer uporaben, če dovolimo 5 % amplitudni pogrešek?","options":["Do približno 0,22 lastne frekvence","Do približno 0,54 lastne frekvence","Do 2-kratnika lastne frekvence","Do lastne frekvence"],"correct":0,"explanation":"Pospeškomer je malo dušen sistem 2. reda; razmerje amplitud se pri 0,22 f0 poveča za približno 5 %. Za 1 % je meja 0,10 f0, za 3 dB pa 0,54 f0."},{"id":"ic3debcdc61","q":"Zakaj piezoelektrično zaznavalo ni primerno za merjenje stalne sile?","options":["Ker ga je treba napajati z izmenično napetostjo","Ker naboj zaradi končne upornosti počasi odteka","Ker je zaznavalo za stalno silo preveč togo","Ker ima zaznavalo prenizko lastno frekvenco"],"correct":1,"explanation":"Ločeni naboj se prazni skozi upornost zaznavala, kabla in ojačevalnika. Spodnjo mejno frekvenco določa časovna konstanta $RC$."},{"id":"i2911d2e372","q":"Kaj naredi nabojni ojačevalnik?","options":["Ojača tok, ki teče iz zaznavala","Napaja pospeškomer s stalno napetostjo","Iz signala odstrani visoke frekvence","Naboj pretvori v napetost, $u = q/C$"],"correct":3,"explanation":"$u = q/C$, $K_{no} = 1/C$. Izhod ni odvisen od kapacitivnosti kabla, kar je glavna prednost pred navadnim napetostnim ojačevalnikom."},{"id":"ibfdb50f239","q":"Kako izračunamo občutljivost verige pospeškomer + nabojni ojačevalnik?","options":["Kot vsoto obeh občutljivosti","Kot produkt obeh občutljivosti","Kot razmerje obeh občutljivosti","Upoštevamo le občutljivost ojačevalnika"],"correct":1,"explanation":"$K = K_{zaz} \\cdot K_{no}$, npr. pC/(m/s²) · mV/pC = mV/(m/s²)."},{"id":"i7f151e6c0e","q":"Kateri način pritrditve pospeškomera ohrani najvišjo uporabno frekvenco?","options":["Privijačenje na gladko ravno površino","Pritrditev s tanko plastjo voska","Ročna sonda, pritisnjena na površino","Magnetni podstavek na jekleni površini"],"correct":0,"explanation":"Toga povezava ne zniža resonance sklopa pospeškomer-podlaga. Magnet, vosek in posebej ročna sonda vnesejo mehkejšo vez in nižjo resonanco."},{"id":"ib5be1b55a6","q":"Kaj je triboelektrični šum pri piezoelektričnih meritvah?","options":["Šum zaradi magnetnega polja motorjev","Šum zaradi trenja v kablu, ki se premika","Šum zaradi kvantizacije v pretvorniku","Šum zaradi bližine omrežne napeljave"],"correct":1,"explanation":"Ker so naboji majhni, že trenje med izolacijo in oklopom premikajočega kabla ustvari motilni naboj. Kabel zato pritrdimo in uporabimo nizkošumne kable."},{"id":"ief3735a004","q":"Kaj pomeni oznaka IEPE pri pospeškomeru?","options":["Primernost za merjenje stalnega pospeška","Nabojni izhod, ki potrebuje zunanji ojačevalnik","Vgrajena elektronika, napetostni izhod, napajanje s tokom","Kremenov element brez elektronike v ohišju"],"correct":2,"explanation":"Vgrajeni ojačevalnik pretvori naboj v napetost že v ohišju, zato zadošča navaden kabel; merilna kartica zagotovi stalni napajalni tok."},{"id":"icaf3e51fa0","type":"match","q":"Poveži izraz z opisom.","pairs":[{"term":"Neposredni učinek","def":"Sila povzroči naboj"},{"term":"Obratni učinek","def":"Napetost povzroči deformacijo"},{"term":"Nabojni ojačevalnik","def":"Naboj pretvori v napetost, u = q/C"},{"term":"Seizmična masa","def":"Pospešek pretvori v silo na piezoelement"},{"term":"Časovna konstanta RC","def":"Določa spodnjo mejno frekvenco"}],"explanation":"Pospeškomer z nabojnim ojačevalnikom zajema celotno verigo: a → F = ma → q = K_f F → u = q/C."}]},{"id":"fs-meritve-uporovna","name":"Uporovna merilna zaznavala","questions":[{"id":"if2d27a6c73","q":"Na čem temelji uporovni merilni listič?","options":["Deformacija spremeni magnetno upornost pod lističem","Relativna sprememba upornosti je sorazmerna deformaciji","Deformacija ustvari naboj na površini lističa","Deformacija spremeni kapacitivnost med vodniki lističa"],"correct":1,"explanation":"$\\Delta R/R = K\\varepsilon$, kjer je $K$ faktor lističa."},{"id":"ib8572d1b70","q":"Zakaj je faktor kovinskega lističa približno 2?","options":["Ker prevladuje sprememba geometrije vodnika","Ker je kovina pri deformaciji piezoelektrična","Ker so vsi kovinski lističi izdelani iz zlata","Ker se specifična upornost kovine močno spremeni"],"correct":0,"explanation":"$K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$; pri $\\mu \\approx 0{,}3$ je geometrijski del približno 1,6, sprememba $\\rho$ doda še malo."},{"id":"ife62b62267","q":"Kaj je značilno za polprevodniške (piezouporovne) lističe v primerjavi s kovinskimi?","options":["Mnogo večji K, a večja temperaturna odvisnost","Ne potrebujejo mostiča, ker je izhod velik","Delujejo samo pri visokih temperaturah","Manjši faktor K in manjša temperaturna odvisnost"],"correct":0,"explanation":"Pri polprevodniku se zaradi deformacije močno spremeni specifična upornost, zato je K lahko 50 do 150."},{"id":"i1d3f9aa196","q":"Zakaj lističe vežemo v Wheatstonov mostič?","options":["Ker mostič odpravi potrebo po napajalni napetosti","Ker so spremembe upornosti majhne, mostič pa zazna razliko","Ker listič brez mostiča ne prevaja električnega toka","Ker mostič poveča lastno frekvenco nosilca z lističem"],"correct":1,"explanation":"Pri deformaciji 1000 µm/m se upornost 120 Ω spremeni le za približno 0,24 Ω. Mostič v ravnovesju da ničelni izhod, pri deformaciji pa napetost, sorazmerno spremembi."},{"id":"iab1a6851fd","q":"Kako vplivajo deformacije lističev v sosednjih vejah mostiča na izhod?","options":["Odštevajo se","Množijo se","Ne vplivajo","Seštevajo se"],"correct":0,"explanation":"$U_{izh} \\propto \\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4$: sosednji se odštevajo, nasprotni seštevajo."},{"id":"if21bf28617","q":"Kako s polmostičem kompenziramo vpliv temperature?","options":["Uporabimo daljši kabel do merilne kartice","Enako temperiran listič damo v sosednjo vejo","Drugi listič damo v nasprotno vejo mostiča","Povečamo napajalno napetost celotnega mostiča"],"correct":1,"explanation":"Temperatura spremeni oba lističa enako. V sosednjih vejah se taki spremembi izničita, deformacija pa ostane, če je drugi listič neobremenjen ali obremenjen nasprotno."},{"id":"i595b22e5c0","q":"Na upogibni nosilec namestimo listič zgoraj (nateg) in listič spodaj (tlak) v sosednji veji mostiča. Kaj dosežemo?","options":["Merimo samo osno silo, upogib se izniči","Izhod je nič, ker se deformaciji odštejeta","Dvojni izhod in kompenzacijo temperature","Polovični izhod, vpliv temperature pa ostane"],"correct":2,"explanation":"$\\varepsilon_1 - \\varepsilon_2 = \\varepsilon - (-\\varepsilon) = 2\\varepsilon$; enaka temperaturna sprememba obeh se odšteje."},{"id":"i78868686d9","q":"Na palico pri osni obremenitvi namestimo vzdolžni in prečni listič v sosednji veji. Kolikokrat je izhod večji kot pri enem vzdolžnem lističu?","options":["$(1 + \\mu)$-krat","$(1 - \\mu)$-krat","$\\mu$-krat","$2$-krat"],"correct":0,"explanation":"Prečna deformacija je $-\\mu\\varepsilon$, zato $\\varepsilon_1 - \\varepsilon_2 = \\varepsilon(1 + \\mu)$."},{"id":"iff14f10729","q":"Kaj povzroči previsoka napajalna napetost mostiča?","options":["Negativen faktor lističa K","Podvzorčenje izhodnega signala","Manjšo občutljivost mostiča","Samosegrevanje in lezenje ničle"],"correct":3,"explanation":"Večja napetost sicer poveča izhod, a moč na lističu ga segreje; slabo odvajanje toplote (plastična podlaga) povzroči lezenje."},{"id":"i2711467d12","q":"Zakaj ima piezouporovno zaznavalo tlaka štiri upore v polnem mostiču?","options":["Vsak upor meri tlak v drugi točki membrane","Dva sta v natezu, dva v tlaku: večji izhod in kompenzacija","En sam upor v siliciju ne prevaja električnega toka","Vsak upor potrebuje svoje ločeno napajanje"],"correct":1,"explanation":"Polni mostič da največji izhod in samodejno temperaturno kompenzacijo."},{"id":"i55667e0c0d","q":"Kako se upornost NTC termistorja spreminja s temperaturo?","options":["Pada, in to močno nelinearno","Ostane stalna","Narašča skokovito pri Curiejevi temperaturi","Narašča linearno"],"correct":0,"explanation":"NTC ima negativen temperaturni koeficient in veliko občutljivost. PTC upornost s temperaturo povečuje."},{"id":"i7ff9b52f03","q":"Zakaj pri natančnem merjenju s Pt100 uporabimo štirižilno vezavo?","options":["Da zmanjšamo samosegrevanje zaznavala","Da upornost vodnikov ne vpliva na meritev","Da povečamo občutljivost zaznavala","Ker Pt100 z dvema žilama ne deluje"],"correct":1,"explanation":"Dve žili vodita tok, drugi dve merita napetost neposredno na zaznavalu, skozi kateri teče zanemarljiv tok."},{"id":"i2cfcc1c660","q":"Kaj določa enačba Callendar-van Dusen za Pt100?","options":["Odvisnost upornosti od temperature","Odvisnost naboja od delujoče sile","Odvisnost induktivnosti od reže","Odvisnost faktorja lističa od deformacije"],"correct":0,"explanation":"$R(T) = R_0(1 + AT + BT^2)$ nad 0 °C, z $A = 3{,}9083\\cdot10^{-3}$ °C⁻¹ in $B = -5{,}775\\cdot10^{-7}$ °C⁻²."},{"id":"id5db68920b","q":"Kaj povzroči končna notranja upornost merilnika pri potenciometričnem zaznavalu pomika?","options":["Histerezo zaradi trenja drsnika","Podvzorčenje pri hitrih pomikih","Nelinearnost, ker obremeni delilnik napetosti","Večjo ločljivost zaradi manjšega toka"],"correct":2,"explanation":"Merilnik je vzporeden delu potenciometra in zmanjša napetost; vpliv je odvisen od položaja drsnika. Upornost merilnika naj bo mnogo večja od upornosti potenciometra."},{"id":"i2162b37c8e","type":"match","q":"Poveži vezavo lističev z izhodom mostiča (upogib, enaka velikost deformacije).","pairs":[{"term":"En aktivni listič","def":"$U_{nap}K\\varepsilon/4$"},{"term":"Dva lističa ± v sosednjih vejah","def":"$U_{nap}K\\varepsilon/2$"},{"term":"Štirje lističi ± v polnem mostiču","def":"$U_{nap}K\\varepsilon$"},{"term":"Dva enaka lističa v sosednjih vejah","def":"Izhod nič"}],"explanation":"Vsak dodaten aktivni listič s pravim predznakom prispeva četrtino. Enaki deformaciji v sosednjih vejah se odštejeta."}]},{"id":"fs-meritve-k2-rac","name":"Računske naloge: 2. kolokvij","calc":true,"questions":[{"id":"ia2441cf22e","q":"Valjasto bakreno tipalo premera 3 mm (konci so zanemarljivi) je v vodi s toplotno prestopnostjo 450 W/(m² K). Gostota bakra je 8900 kg/m³, specifična toplota 385 J/(kg K). Kolikšna je časovna konstanta?","options":["5,71 s","3,81 s","11,4 s","2,86 s"],"correct":0,"explanation":"Za dolg valj je $V/A = (\\pi d^2 L/4)/(\\pi d L) = d/4$. $\\tau = \\rho c_p d/(4\\alpha) = 8900 \\cdot 385 \\cdot 0{,}003/(4 \\cdot 450) = 5{,}71$ s.","wrong":{"3,81 s":"To bi veljalo za kroglo ($V/A = d/6$), ne za valj.","2,86 s":"Za valj je $V/A = d/4$, ne $d/8$."}},{"id":"ia7dfaacd0b","q":"Peč se segreva enakomerno s hitrostjo 6 °C/min. Termoelement v njej ima časovno konstanto 20 s. Za koliko kazanje v ustaljenem stanju zaostaja za pravo temperaturo?","options":["0,33 °C","2,0 °C","120 °C","6,0 °C"],"correct":1,"explanation":"Pri rampi je zaostanek $r\\tau = (6/60)\\ \\text{°C/s} \\cdot 20\\ \\text{s} = 2{,}0$ °C.","wrong":{"120 °C":"Hitrost je treba pretvoriti v °C/s (0,1 °C/s)."}},{"id":"i203165e57d","q":"Tipalo 1. reda prestavimo iz okolice z 20 °C v kopel s 60 °C. Po 2 s kaže 50 °C. Koliko bo kazalo po 4 s?","options":["57,5 °C","54,6 °C","42,5 °C","55,0 °C"],"correct":0,"explanation":"Po 2 s je preostanek $e^{-2/\\tau} = (60 - 50)/40 = 0{,}25$. Po 4 s je $e^{-4/\\tau} = 0{,}25^2 = 0{,}0625$, zato kazanje $60 - 40 \\cdot 0{,}0625 = 57{,}5$ °C. ($\\tau = 2/\\ln 4 = 1{,}44$ s.)","wrong":{"54,6 °C":"To bi veljalo za $\\tau = 2$ s; iz podatkov pa sledi $\\tau = 1{,}44$ s.","42,5 °C":"Kvadrirati je treba preostanek (0,25), ne doseženi delež (0,75).","55,0 °C":"Preostanek se v vsakih 2 s zmanjša na četrtino, ne na polovico."}},{"id":"idd458e242a","q":"Tipalo s časovno konstanto 0,8 s meri temperaturo, ki sinusno niha s periodo 20 s. Kolikšen je relativni amplitudni pogrešek?","options":["−4,0 %","−0,08 %","−24 %","−3,0 %"],"correct":3,"explanation":"$\\omega = 2\\pi/20 = 0{,}314$ s⁻¹, $\\omega\\tau = 0{,}251$. $A_i/(KA_v) = 1/\\sqrt{1 + 0{,}0632} = 0{,}970$, pogrešek $-3{,}0$ %.","wrong":{"−0,08 %":"Uporabiti je treba krožno frekvenco $\\omega = 2\\pi/T$, ne $f = 1/T$."}},{"id":"i75f330e2ba","q":"Sistem 1. reda ima lomno frekvenco 5 Hz. Kolikšen je fazni zaostanek izhoda pri 12 Hz?","options":["45°","22,6°","67,4°","90°"],"correct":2,"explanation":"$\\Delta\\varphi = -\\arctan(\\omega\\tau) = -\\arctan(f/f_l) = -\\arctan(2{,}4) = -67{,}4^\\circ$.","wrong":{"22,6°":"To je $\\arctan(5/12)$; razmerje je $f/f_l$."}},{"id":"ie285f89e4b","q":"Model zaznavala: masa 0,05 kg, togost 2·10⁵ N/m, dušenje 12 N s/m. Kolikšen je dušilni razmernik?","options":["0,06","0,0012","0,6","0,12"],"correct":0,"explanation":"$\\zeta = c/(2\\sqrt{km}) = 12/(2\\sqrt{2\\cdot10^5 \\cdot 0{,}05}) = 12/200 = 0{,}06$. Lastna frekvenca je $f_0 = \\frac{1}{2\\pi}\\sqrt{4\\cdot10^6} = 318$ Hz."},{"id":"i6fffcb487b","q":"Sistem 2. reda ima dušilni razmernik 0,1. Kolikšen je amplitudni pogrešek pri frekvenci 0,4 lastne frekvence?","options":["+40 %","−16 %","+4,0 %","+18,5 %"],"correct":3,"explanation":"$A_i/(KA_v) = 1/\\sqrt{(1 - 0{,}16)^2 + (2 \\cdot 0{,}1 \\cdot 0{,}4)^2} = 1/\\sqrt{0{,}7056 + 0{,}0064} = 1{,}185$, torej $+18{,}5$ %."},{"id":"i3e4e434db3","q":"Pretok vode izmerimo šestkrat: 12,46; 12,51; 12,43; 12,49; 12,47; 12,52 L/min. Kolikšna je standardna negotovost tipa A povprečja?","options":["0,0056 L/min","0,030 L/min","0,033 L/min","0,014 L/min"],"correct":3,"explanation":"$\\bar q = 12{,}48$ L/min, $s = 0{,}0335$ L/min, $u_A = s/\\sqrt{6} = 0{,}014$ L/min.","wrong":{"0,033 L/min":"To je standardni odmik posamezne meritve; za povprečje delimo z $\\sqrt{6}$.","0,030 L/min":"Pri vzorčnem standardnem odmiku delimo z $n - 1 = 5$, ne s 6."}},{"id":"iedbb926029","q":"Tlačni pretvornik razreda točnosti 0,2 ima območje 0–400 bar. Kolikšna je standardna negotovost, ki jo pripišemo razredu točnosti?","options":["0,40 bar","0,23 bar","0,80 bar","0,46 bar"],"correct":3,"explanation":"Mejni pogrešek $a = 0{,}002 \\cdot 400 = 0{,}8$ bar, pravokotna porazdelitev: $u = 0{,}8/\\sqrt{3} = 0{,}46$ bar.","wrong":{"0,80 bar":"To je mejni pogrešek, ne standardna negotovost.","0,23 bar":"Meje so $\\pm 0{,}8$ bar, deliti je treba $a$ s $\\sqrt{3}$, ne $a/2$."}},{"id":"i5d8d64d456","q":"Pri merjenju temperature imamo tri neodvisne prispevke: negotovost umerjanja termometra U = 0,10 °C (k = 2), ločljivost prikaza 0,1 °C in standardno negotovost ponovitev 0,04 °C. Kolikšna je razširjena negotovost (k = 2)?","options":["0,14 °C","0,07 °C","0,24 °C","0,19 °C"],"correct":0,"explanation":"$u_1 = 0{,}10/2 = 0{,}05$; $u_2 = 0{,}05/\\sqrt{3} = 0{,}029$; $u_3 = 0{,}04$. $u_c = \\sqrt{0{,}0025 + 0{,}00083 + 0{,}0016} = 0{,}070$ °C, $U = 0{,}14$ °C.","wrong":{"0,07 °C":"To je sestavljena standardna negotovost; razširjena je $2u_c$.","0,24 °C":"Prispevkov ne seštevamo linearno, temveč kvadratno."}},{"id":"i4b7f973968","q":"Kinetična energija vozička je E = ½mv², z m = 2,40 kg (u = 0,01 kg) in v = 3,50 m/s (u = 0,02 m/s). Kolikšna je sestavljena standardna negotovost E?","options":["0,18 J","0,10 J","0,08 J","0,23 J"],"correct":0,"explanation":"$E = 14{,}7$ J. Relativno: $\\sqrt{(0{,}01/2{,}40)^2 + (2 \\cdot 0{,}02/3{,}50)^2} = 0{,}0122$, $u_c(E) = 0{,}18$ J.","wrong":{"0,10 J":"Hitrost nastopa s potenco 2, zato njen relativni prispevek pomnožimo z 2."}},{"id":"i419ec63db6","q":"Silo izmerimo 5-krat; standardni odmik izmerkov je 0,8 N. Za 95,45 % pokritje uporabimo Studentov faktor 2,87 (4 prostostne stopnje). Kolikšna je razširjena negotovost povprečja?","options":["1,0 N","0,72 N","0,46 N","2,3 N"],"correct":0,"explanation":"$u_A = 0{,}8/\\sqrt{5} = 0{,}358$ N, $U = 2{,}87 \\cdot 0{,}358 = 1{,}0$ N.","wrong":{"0,72 N":"Uporabljen je k = 2 namesto Studentovega faktorja 2,87.","2,3 N":"Faktor je treba pomnožiti s standardnim odmikom povprečja, ne posamezne meritve."}},{"id":"i5ef97c2362","q":"Povprečje 9 meritev ima standardno negotovost tipa A 0,020 mm. Kolikšna bi bila pri istem merilu in postopku, če bi izvedli samo 4 meritve?","options":["0,013 mm","0,060 mm","0,030 mm","0,045 mm"],"correct":2,"explanation":"Standardni odmik posamezne meritve je $s = u_A\\sqrt{n} = 0{,}020 \\cdot 3 = 0{,}060$ mm. Pri 4 meritvah: $u_A = 0{,}060/\\sqrt{4} = 0{,}030$ mm.","wrong":{"0,045 mm":"Negotovost povprečja se spreminja z $1/\\sqrt{n}$, ne z $1/n$.","0,013 mm":"Z manj meritvami negotovost povprečja naraste, ne pade.","0,060 mm":"To je standardni odmik posamezne meritve, ne negotovost povprečja."}},{"id":"ie6dc39650b","q":"Najmanj koliko kremenovih ploščic (2,3 pC/N, vzdolžni učinek, električno vzporedno) potrebujemo, da sila 200 N ustvari vsaj 2500 pC?","options":["11","3","5","6"],"correct":3,"explanation":"Ena ploščica da $2{,}3 \\cdot 200 = 460$ pC. $2500/460 = 5{,}4$, torej 6 ploščic.","wrong":{"5":"Pet ploščic da 2300 pC, kar je premalo; zaokrožiti je treba navzgor."}},{"id":"if082fe6e59","q":"Ploščica s prečnim piezoelektričnim učinkom ima razmerje dimenzij b = 12 mm, a = 1,5 mm, koeficient 2,3 pC/N. Kolikšna je občutljivost?","options":["27,6 pC/N","18,4 pC/N","2,3 pC/N","0,29 pC/N"],"correct":1,"explanation":"$K_f = (b/a)\\,d_{xy} = (12/1{,}5) \\cdot 2{,}3 = 18{,}4$ pC/N.","wrong":{"0,29 pC/N":"Razmerje je $b/a$, ne $a/b$."}},{"id":"i30baa3a794","q":"Pospeškomer ima seizmično maso 0,01 kg in togost elementa 4·10⁸ N/m. Do katere frekvence ga lahko uporabljamo, če dovolimo 5 % amplitudni pogrešek?","options":["31,8 kHz","7,0 kHz","3,2 kHz","17,2 kHz"],"correct":1,"explanation":"$f_0 = \\frac{1}{2\\pi}\\sqrt{4\\cdot10^8/0{,}01} = 31{,}8$ kHz. Meja za 5 %: $0{,}22 f_0 = 7{,}0$ kHz.","wrong":{"3,2 kHz":"To je meja za 1 % pogrešek ($0{,}10 f_0$).","17,2 kHz":"To je meja za 3 dB ($0{,}54 f_0$)."}},{"id":"i0690eb0e41","q":"Pospeškomer ima občutljivost 2,5 pC/(m/s²). Kolikšna mora biti kapacitivnost v povratni vezavi nabojnega ojačevalnika, da bo občutljivost verige 10 mV/(m/s²)?","options":["4 pF","25 pF","250 pF","2,5 nF"],"correct":2,"explanation":"Potrebujemo $K_{no} = 10/2{,}5 = 4$ mV/pC $= 4\\cdot10^9$ V/C. $C = 1/K_{no} = 2{,}5\\cdot10^{-10}$ F $= 250$ pF.","wrong":{"25 pF":"Pozor na enote: 4 mV/pC je $4\\cdot10^{9}$ V/C."}},{"id":"i80c979349e","q":"Nabojni ojačevalnik ima v povratni vezavi kondenzator 1 nF in vzporedni upor 10 GΩ. Kolikšna je spodnja mejna frekvenca?","options":["10 Hz","1,6 Hz","0,016 Hz","0,1 Hz"],"correct":2,"explanation":"$\\tau = RC = 10^{10} \\cdot 10^{-9} = 10$ s, $f_s = 1/(2\\pi\\tau) = 0{,}016$ Hz.","wrong":{"0,1 Hz":"To je $1/\\tau$ v s⁻¹; frekvenca je $1/(2\\pi\\tau)$."}},{"id":"i7dabce960d","q":"Listič 120 Ω s faktorjem 2,08 se pri obremenitvi spremeni za 0,150 Ω. Kolikšna je deformacija?","options":["0,6 µm/m","601 µm/m","1250 µm/m","312 µm/m"],"correct":1,"explanation":"$\\varepsilon = \\Delta R/(RK) = 0{,}150/(120 \\cdot 2{,}08) = 6{,}01\\cdot10^{-4} = 601$ µm/m."},{"id":"i1de6270af7","q":"En aktivni listič (K = 2,1) v četrtinskem mostiču, napajanje 5 V, zazna tlačno deformacijo −350 µm/m. Kolikšna je izhodna napetost?","options":["−0,92 mV","−1,84 mV","−3,68 mV","+0,92 mV"],"correct":0,"explanation":"$U_{izh} = \\frac{U_{nap}K}{4}\\varepsilon = \\frac{5 \\cdot 2{,}1}{4}(-3{,}5\\cdot10^{-4}) = -0{,}92$ mV.","wrong":{"−1,84 mV":"Z enim aktivnim lističem je faktor 1/4, ne 1/2."}},{"id":"ie7078cbadc","q":"Cev z zunanjim premerom 40 mm in notranjim 32 mm je tlačno obremenjena s 60 kN (E = 210 GPa, Poissonovo število 0,3). Polni mostič ima dva vzdolžna in dva prečna lističa (K = 2,0), napajanje 10 V. Kolikšna je velikost izhodne napetosti?","options":["4,11 mV","12,6 mV","6,32 mV","8,21 mV"],"correct":3,"explanation":"$A = \\frac{\\pi}{4}(40^2 - 32^2) = 452{,}4$ mm², $\\varepsilon = F/(AE) = 6{,}32\\cdot10^{-4}$. $|U_{izh}| = \\frac{U_{nap}K}{2}(1 + \\mu)\\varepsilon = 10 \\cdot 1{,}3 \\cdot 6{,}32\\cdot10^{-4} = 8{,}21$ mV.","wrong":{"6,32 mV":"To je izhod samo dveh vzdolžnih lističev ($U_{nap}K\\varepsilon/2$); prečna lističa dodata še faktor $(1 + \\mu)$.","4,11 mV":"Pri štirih aktivnih lističih je faktor $U K/2 \\cdot (1+\\mu)$, ne $U K/4 \\cdot (1+\\mu)$."}},{"id":"ie716f025c3","q":"V aluminijasti palici (E = 70 GPa, Poissonovo število 0,33) je osna natezna napetost 150 MPa. Vzdolžni in prečni listič (K = 2,0) sta v sosednjih vejah polmostiča, napajanje 8 V. Kolikšen je izhod?","options":["22,8 mV","8,57 mV","11,4 mV","5,74 mV"],"correct":2,"explanation":"$\\varepsilon = 150/70\\,000 = 2{,}14\\cdot10^{-3}$. $U_{izh} = \\frac{8 \\cdot 2{,}0}{4}(1 + 0{,}33)\\cdot 2{,}14\\cdot10^{-3} = 11{,}4$ mV.","wrong":{"5,74 mV":"Prečni listič ima deformacijo nasprotnega predznaka, zato se v sosednji veji prispevka seštejeta (1 + μ), ne odštejeta (1 − μ).","8,57 mV":"To je izhod samo vzdolžnega lističa brez prečnega."}},{"id":"i2145fadd83","q":"Pt100 ($R_0 = 100$ Ω, $A = 3{,}9083\\cdot10^{-3}$ °C⁻¹, $B = -5{,}775\\cdot10^{-7}$ °C⁻²) ima upornost 127,08 Ω. Kolikšna je temperatura?","options":["69,3 °C","70,0 °C","67,7 °C","72,1 °C"],"correct":1,"explanation":"Rešimo $1 + AT + BT^2 = 1{,}2708$: $T = \\frac{-A + \\sqrt{A^2 - 4B(-0{,}2708)}}{2B} = 70{,}0$ °C.","wrong":{"69,3 °C":"To je linearni približek $0{,}2708/A$, ki zanemari člen $BT^2$."}},{"id":"i29e0c6b8f4","q":"Pt100 pri približno 100 °C priključimo dvožilno; skupna upornost obeh vodnikov je 1,2 Ω. Za koliko je zaradi tega izmerjena temperatura previsoka?","options":["3,2 °C","0,32 °C","12 °C","1,2 °C"],"correct":0,"explanation":"Občutljivost pri 100 °C: $dR/dT = R_0(A + 2BT) = 0{,}379$ Ω/°C. Pogrešek: $1{,}2/0{,}379 = 3{,}2$ °C."}]}],"flashcards":[{"id":"fs-meritve-k2-kartice","name":"Kartice: 2. kolokvij","cards":[{"front":"Dinamični merilni pogrešek","back":"$e_d(t) = q_i(t) - q_v(t)$ zaradi spreminjanja merjene veličine."},{"front":"Sistem 1. reda","back":"$\\tau\\dot q_i + q_i = Kq_v$"},{"front":"Časovna konstanta tipala","back":"$\\tau = mc_p/(\\alpha A) = \\rho c_p V/(\\alpha A)$; krogla $V/A = d/6$, valj $d/4$."},{"front":"Skočni odziv 1. reda","back":"$\\theta = 1 - e^{-t/\\tau}$: $\\tau$ → 63,2 %, $3\\tau$ → 95 %, $5\\tau$ → 99,3 %."},{"front":"Rampa pri sistemu 1. reda","back":"Zaostanek $\\tau$, pogrešek $-r\\tau$."},{"front":"Frekvenčni odziv 1. reda","back":"$A_i/(KA_v) = 1/\\sqrt{1 + (\\omega\\tau)^2}$, $\\Delta\\varphi = -\\arctan(\\omega\\tau)$, $\\omega_l = 1/\\tau$."},{"front":"Sistem 2. reda","back":"$\\omega_0 = \\sqrt{k/m}$, $\\zeta = c/(2\\sqrt{km})$; najbolj ravna karakteristika pri $\\zeta \\approx 0{,}6$–$0{,}7$."},{"front":"Postopek GUM","back":"Model → viri → u(x_i) → koeficienti c_i → u_c → U = k·u_c → zapis."},{"front":"Tip A","back":"$u_A = s/\\sqrt{n}$ (standardni odmik povprečja)."},{"front":"Tip B","back":"Certifikat $U/k$; pravokotna $a/\\sqrt{3}$; trikotna $a/\\sqrt{6}$."},{"front":"Sestavljena negotovost","back":"$u_c = \\sqrt{\\sum (c_i\\,u(x_i))^2}$, $c_i = \\partial f/\\partial x_i$."},{"front":"Relativna oblika za produkt","back":"$u_c/|y| = \\sqrt{\\sum (p_i\\,u(x_i)/x_i)^2}$ za $y = C\\prod x_i^{p_i}$."},{"front":"Faktor razširitve","back":"k = 1 → 68,27 %, k = 2 → 95,45 %, k = 3 → 99,73 %; pri malo ponovitvah Studentov t."},{"front":"Piezoelektrični učinek","back":"Neposredni: sila → naboj. Obratni: napetost → deformacija."},{"front":"Naboj in občutljivost","back":"$q = dF$; vzdolžno $K_f = n\\,d_{xx}$, prečno $K_f = (b/a)\\,d_{xy}$."},{"front":"Pospeškomer","back":"$K_{zaz} = mK_f$, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$."},{"front":"Uporabno območje pospeškomera","back":"1 % → $0{,}10f_0$, 5 % → $0{,}22f_0$, 3 dB → $0{,}54f_0$."},{"front":"Nabojni ojačevalnik","back":"$u = q/C$, $K_{no} = 1/C$; veriga $K = K_{zaz}K_{no}$; spodnja meja $1/(2\\pi RC)$."},{"front":"Faktor lističa","back":"$\\Delta R/R = K\\varepsilon$, $K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$; kovina ≈ 2."},{"front":"Wheatstonov mostič","back":"$U_{izh} = \\frac{U_{nap}K}{4}(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4)$"},{"front":"Sosednje in nasprotne veje","back":"Sosednje se odštevajo (kompenzacija temperature), nasprotne seštevajo."},{"front":"Poissonov listič","back":"Prečni listič zazna $-\\mu\\varepsilon$; v sosednji veji da faktor $(1 + \\mu)$."},{"front":"Pt100","back":"$R = R_0(1 + AT + BT^2)$, $R_0 = 100$ Ω, $A = 3{,}9083\\cdot10^{-3}$, $B = -5{,}775\\cdot10^{-7}$."},{"front":"Termistor","back":"NTC: upornost pada s temperaturo, PTC: narašča; zelo občutljiv in nelinearen."},{"front":"Štirižilna vezava","back":"Ločeni tokovni in napetostni žili: upornost vodnikov ne vpliva na meritev."}]}]},{"id":"izpit","name":"Izpit (celotna snov)","type":"izpit","notes":"<h2>Kaj obsega izpit</h2>\n<div class=\"tip\">Predpostavka: izpit pokriva vso snov obeh kolokvijev in še induktivna ter kapacitivna merilna zaznavala. Vprašanje ima običajno teoretični del in kratek izračun.</div>\n<h2>Temeljni meroslovni pojmi</h2>\n<div class=\"note-card\"><h3>Meroslovje in njegova področja</h3>\n<p><b>Meroslovje</b> (metrologija) je veda o merjenju in njegovi uporabi. Obsega teoretične in praktične vidike merjenja, ne glede na področje uporabe in raven točnosti.</p>\n<div class=\"tbl\"><table><thead><tr><th>Področje</th><th>Kaj vključuje</th></tr></thead><tbody><tr><td>znanstveno (temeljno)</td><td>razvoj sistema enot SI, realizacija in vzdrževanje etalonov, razvoj novih merilnih metod</td></tr><tr><td>industrijsko (aplikativno)</td><td>umerjanje merilne opreme v proizvodnji, zagotavljanje kakovosti in sledljivosti, usposobljenost izvajalcev</td></tr><tr><td>zakonsko</td><td>predpisane zahteve za merila, kjer gre za javni interes: zdravje, varnost, okolje in poštena trgovina</td></tr></tbody></table></div>\n<p>Primeri <b>zakonskih meril</b>: vodomer, plinomer, števec električne energije, trgovska tehtnica, merilnik na bencinskem črpalnem mestu, taksimeter, radar za hitrost, alkotest (etilometer), merilnik tlaka v pnevmatikah.</p>\n</div>\n<div class=\"note-card\"><h3>Merjenje in kaj nanj vpliva</h3>\n<p><b>Merjenje</b> je eksperimentalni postopek, s katerim veličini pripišemo eno ali več vrednosti. <b>Merjena veličina</b> je lastnost <b>merjenca</b> (predmeta ali pojava), ki jo želimo izmeriti.</p>\n<p>Na rezultat vplivajo:</p>\n<ul><li>\n<b>merilna oprema</b> (zaznavalo, pretvorniki, prikaz),\n</li><li>\n<b>merilec</b> (človek, ki meri in odčitava),\n</li><li>\n<b>merjenec</b> (nehomogenost, spremenljivost; merilo lahko merjenca tudi zmoti),\n</li><li>\n<b>okolica</b> (temperatura, vlaga, tresljaji, elektromagnetne motnje),\n</li><li>\n<b>merilna metoda</b> (postopek, izbira točk, čas).\n</li></ul>\n<div class=\"tip\">Primer: pri merjenju temperature vode v grelniku z vstavljenim tipalom vpliva tipalo samo (odvaja toploto), mesto vgradnje (plastenje vode), okolica (temperatura ohišja) in način odčitavanja.</div>\n</div>\n<div class=\"note-card\"><h3>Pogrešek, korekcija in zmota</h3>\n<p><b>Merilni pogrešek</b> je razlika med izmerjeno in referenčno vrednostjo: $$e = q_{mer} - q_{ref}$$ <b>Merilna korekcija</b> je vrednost, ki jo prištejemo izmerku, da odpravimo ocenjeni sistematični pogrešek, zato ima nasprotni predznak: $$k = q_{ref} - q_{mer} = -e$$ Pogrešek razstavimo na <b>sistematični</b> del (pri ponavljanju ostaja enak ali se spreminja predvidljivo) in <b>naključni</b> del (pri ponavljanju se nepredvidljivo spreminja): $$e = e_s + e_n, \\qquad e_s = \\bar q_{mer} - q_{ref}$$ Sistematični pogrešek lahko z umerjanjem ocenimo in korigiramo. Naključnega ne moremo korigirati, njegov vpliv pa zmanjšamo s povprečenjem več ponovitev.</p>\n<p><b>Zmota</b> (groba napaka) je posledica neobvladanega vpliva, ki ni zajet v oceni negotovosti: napačno odčitavanje zaradi paralakse, zamenjava enot, napačno priključen kanal. Zmoto odkrijemo in meritev ponovimo, ne vključimo je v negotovost.</p>\n<div class=\"tip\">Primer: v certifikatu tehtnice piše, da je pri obremenitvi 2 kg korekcija $k = -1{,}5$ g. Tehtnica pri tehtanju pokaže 2004,1 g, popravljena vrednost je $2004{,}1 - 1{,}5 = 2002{,}6$ g. Sistematični pogrešek tehtnice v tej točki je $+1{,}5$ g (kaže preveč).</div>\n</div>\n<div class=\"note-card\"><h3>Točnost, pravilnost, natančnost</h3>\n<div class=\"tbl\"><table><thead><tr><th>Pojem</th><th>Pomen</th><th>Povezan s</th></tr></thead><tbody><tr><td><b>točnost</b> (accuracy)</td><td>kako blizu je izmerek pravi vrednosti</td><td>sistematičnim in naključnim pogreškom skupaj</td></tr><tr><td><b>pravilnost</b> (trueness)</td><td>kako blizu je povprečje mnogih ponovitev referenčni vrednosti</td><td>sistematičnim pogreškom</td></tr><tr><td><b>natančnost</b> (precision)</td><td>kako blizu so si izmerki pri ponavljanju</td><td>naključnim pogreškom (raztros)</td></tr></tbody></table></div>\n<p>Točnost je <b>opisni</b> pojem: ne zapišemo je s številom, številčno podamo negotovost ali mejni pogrešek. Pri <b>ponovljivosti</b> ponavljamo v enakih pogojih v kratkem času (isti merilec, oprema, kraj). Pri <b>obnovljivosti</b> se pogoji spremenijo (drug merilec, laboratorij, oprema).</p>\n<div class=\"tip\">Analogija s tarčo: zadetki tesno skupaj, a stran od središča = natančno, ne pa pravilno. Zadetki razpršeni okoli središča = pravilno v povprečju, ne pa natančno.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna negotovost in zapis rezultata</h3>\n<p><b>Merilna negotovost</b> je nenegativen parameter, ki opiše razpršenost vrednosti, ki jih upravičeno pripišemo merjeni veličini. Pravo vrednost le ocenjujemo, negotovost pa pove, v katerem intervalu okoli izmerka leži z določeno verjetnostjo.</p>\n<p>Rezultat zapišemo kot $q = q_{mer} \\pm U$, kjer je $U = k \\cdot u_c$ <b>razširjena negotovost</b>. Faktor razširitve $k = 2$ pri normalni porazdelitvi da interval s približno 95 % verjetnostjo pokritja.</p>\n<p>Pravilo zaokroževanja:</p>\n<ol><li>\nnegotovost zaokrožimo na <b>dve značilni mesti</b>,\n</li><li>\nizmerek zaokrožimo na <b>isto decimalno mesto</b> kot negotovost.\n</li></ol>\n<div class=\"tip\">Primer: izračun da 12,48637 mm, sestavljena standardna negotovost je 0,0117 mm. Z $k = 2$ je $U = 0{,}0234$ mm $\\approx 0{,}023$ mm, zapis: $(12{,}486 \\pm 0{,}023)$ mm, $k = 2$.</div>\n</div>\n<div class=\"note-card\"><h3>Sledljivost in umerjanje</h3>\n<p><b>Meroslovna sledljivost</b> je lastnost rezultata, da ga lahko prek neprekinjene in dokumentirane verige umerjanj navežemo na referenco (državni etalon, definicijo enote SI). Vsak člen verige prispeva svojo negotovost, zato negotovost proti delovnemu merilu narašča.</p>\n<p>Piramida sledljivosti (od vrha navzdol, negotovost raste):</p>\n<ol><li>\ndefinicija enote SI in mednarodni etaloni (BIPM),\n</li><li>\ndržavni (nacionalni) etaloni v nacionalnem meroslovnem inštitutu,\n</li><li>\nreferenčni etaloni akreditiranih kalibracijskih laboratorijev (ISO/IEC 17025),\n</li><li>\ndelovni etaloni v podjetju,\n</li><li>\ndelovna merila v proizvodnji.\n</li></ol>\n<p><b>Umerjanje</b> (kalibracija) je postopek, ki v prvem koraku pri danih pogojih ugotovi zvezo med vrednostmi, ki jih dajo etaloni, in kazanji merila (oboje z negotovostjo), v drugem pa to zvezo uporabi za določanje rezultata iz kazanja. Pri primerjalnem umerjanju generator ustvari veličino (npr. tlak), ki jo hkrati izmerita <b>etalon</b> in umerjano merilo. Etalon da referenčno vrednost, zato mora imeti bistveno manjšo negotovost od merila.</p>\n<p><b>Naravnavanje</b> (justiranje) je poseg v merilo, s katerim zmanjšamo njegov pogrešek. To ni isto kot umerjanje. Če stranka naroči tudi naravnavanje, laboratorij poda rezultate umerjanja <b>pred</b> in <b>po</b> naravnavanju.</p>\n</div>\n<div class=\"note-card\"><h3>Mednarodni sistem enot SI</h3>\n<p>Metrska konvencija (1875) je ustanovila mednarodne meroslovne organizacije (BIPM, CIPM, CGPM). SI je bil sprejet leta 1960. Od 20. maja 2019 so vse osnovne enote določene s <b>sedmimi definicijskimi konstantami</b> z natančno določenimi vrednostmi.</p>\n<div class=\"tbl\"><table><thead><tr><th>Veličina</th><th>Enota</th><th>Določena s konstanto</th></tr></thead><tbody><tr><td>čas</td><td>sekunda (s)</td><td>frekvenca prehoda v atomu cezija 133, $\\Delta\\nu_{Cs} = 9\\,192\\,631\\,770$ Hz</td></tr><tr><td>dolžina</td><td>meter (m)</td><td>hitrost svetlobe v vakuumu, $c = 299\\,792\\,458$ m/s</td></tr><tr><td>masa</td><td>kilogram (kg)</td><td>Planckova konstanta, $h = 6{,}626\\,070\\,15 \\cdot 10^{-34}$ J s</td></tr><tr><td>električni tok</td><td>amper (A)</td><td>osnovni naboj, $e = 1{,}602\\,176\\,634 \\cdot 10^{-19}$ C</td></tr><tr><td>temperatura</td><td>kelvin (K)</td><td>Boltzmannova konstanta, $k = 1{,}380\\,649 \\cdot 10^{-23}$ J/K</td></tr><tr><td>množina snovi</td><td>mol (mol)</td><td>Avogadrova konstanta, $N_A = 6{,}022\\,140\\,76 \\cdot 10^{23}$ mol⁻¹</td></tr><tr><td>svetilnost</td><td>kandela (cd)</td><td>svetlobna učinkovitost sevanja 540 THz, $K_{cd} = 683$ lm/W</td></tr></tbody></table></div>\n<p>Izpeljane enote sestavimo iz osnovnih: $1\\ \\text{N} = 1\\ \\text{kg m/s}^2$, $1\\ \\text{Pa} = 1\\ \\text{N/m}^2$, $1\\ \\text{J} = 1\\ \\text{N m}$, $1\\ \\text{W} = 1\\ \\text{J/s}$.</p>\n</div>\n<h2>Merilni sistem in merilni signali</h2>\n<div class=\"note-card\"><h3>Merilni sistem in merilna veriga</h3>\n<p><b>Merilni sistem</b> je sklop enega ali več merilnih instrumentov in pomožnih naprav (napajanje, kabli), ki skupaj določijo vrednost merjene veličine. <b>Merilna veriga</b> je zaporedje elementov, skozi katere potuje merilni signal od merjene veličine do prikazane vrednosti.</p>\n<p>Tipična električna merilna veriga:</p>\n<ol><li>\n<b>merilno zaznavalo</b> (primarni element, na katerega neposredno deluje merjena veličina),\n</li><li>\n<b>merilni pretvornik</b> in prilagoditev signala (npr. mostič, nabojni ojačevalnik),\n</li><li>\n<b>ojačevalnik</b>,\n</li><li>\n<b>filter</b> (frekvenčno sito),\n</li><li>\n<b>A/D pretvornik</b>,\n</li><li>\n<b>digitalna obdelava</b>, prikaz in shranjevanje.\n</li></ol>\n<div class=\"tip\">Primer: tlak v hidravličnem valju → membrana z uporovnimi lističi → mostič → ojačevalnik → nizkoprepustni filter → A/D kartica → program, ki izračuna silo valja.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna zaznavala</h3>\n<p>Zaznavalo deluje na podlagi <b>merilnega učinka</b> (fizikalnega pojava): termoelektrični, uporovni, piezoelektrični, piezouporovni, induktivni, kapacitivni, Hallov, fotoelektrični, temperaturni raztezek, elastična deformacija.</p>\n<div class=\"tbl\"><table><thead><tr><th>Vrsta</th><th>Energija signala</th><th>Primeri</th></tr></thead><tbody><tr><td><b>aktivno</b></td><td>dobi jo iz merjenca, zunanje napajanje ni potrebno</td><td>termopar, piezoelektrično zaznavalo, indukcijsko zaznavalo hitrosti</td></tr><tr><td><b>pasivno</b></td><td>potrebuje zunanje napajanje (vzbujanje)</td><td>uporovni merilni listič, Pt100, kapacitivno zaznavalo, LVDT</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Merilni signal</h3>\n<p><b>Merilni signal</b> nosi informacijo o merjeni veličini. Lahko je električen (napetost, tok, naboj, frekvenca) ali neelektričen (pomik kazalca, tlak v pnevmatski cevi).</p>\n<ul><li>\n<b>Analogni</b> signal je zvezen po času in po vrednosti.\n</li><li>\n<b>Digitalni</b> signal je diskreten po času (vzorci) in po vrednosti (končno število nivojev), zapisan dvojiško.\n</li></ul>\n<p>Za prenos na daljavo v industriji je pogost <b>tokovni signal 4–20 mA</b>: tok ni odvisen od upornosti vodnikov, 4 mA pomeni začetek merilnega območja (»živa ničla«), zato tok 0 mA razkrije prekinjeno zanko.</p>\n</div>\n<div class=\"note-card\"><h3>Periodični signal in spekter</h3>\n<p>Periodični signal se ponavlja s periodo $T$: $q(t) = q(t + T)$, frekvenca je $f = 1/T$, krožna frekvenca $\\omega = 2\\pi f$. Sinusni signal z odmikom povprečne vrednosti: $$q(t) = q_0 + A \\sin(2\\pi f t + \\varphi)$$ $q_0$ je povprečna vrednost (premik), $A$ amplituda, $f$ frekvenca, $\\varphi$ začetna faza.</p>\n<p><b>Amplitudni frekvenčni spekter</b> prikazuje amplitude posameznih frekvenčnih komponent signala. Čisti sinus ima eno črto, pravokotni signal pa osnovno frekvenco in lihe višje harmonike.</p>\n<p><b>Efektivna (RMS) vrednost</b> je povezana z močjo signala: $$A_{RMS} = \\sqrt{\\frac{1}{T}\\int_t^{t+T} q^2(t)\\,dt}$$ Za sinus brez odmika velja $A_{RMS} = A/\\sqrt{2}$.</p>\n</div>\n<div class=\"note-card\"><h3>Šum in razmerje signal/šum</h3>\n<p><b>Šum</b> (motnja) je nekoristen del signala; nastane lahko že v zaznavalu, na poti do merilnika ali v pretvorniku. Vrste: toplotni (termični), termoelektrični, triboelektrični (trenje v kablu), elektrostatični (kapacitivni sklop), elektromagnetni (induktivni sklop, npr. 50 Hz omrežje), kvantizacijski.</p>\n<p><b>SNR</b> primerja moč koristnega signala (KS) z močjo šuma (NS): $$SNR = \\frac{P_{KS}}{P_{NS}} = \\frac{A_{RMS,KS}^2}{A_{RMS,NS}^2}, \\qquad SNR_{dB} = 10 \\log_{10} SNR = 20 \\log_{10}\\frac{A_{RMS,KS}}{A_{RMS,NS}}$$</p>\n<div class=\"tip\">Primer: koristni signal ima RMS 2,0 V, šum 5,0 mV. $SNR = (2{,}0/0{,}005)^2 = 160\\,000$, $SNR_{dB} = 20\\log_{10} 400 = 52{,}0$ dB.</div>\n</div>\n<div class=\"note-card\"><h3>Ojačevalnik in filter</h3>\n<p><b>Ojačevalnik</b> poveča amplitudo (moč) signala pred prenosom ali pretvorbo. Ojačanje je $K_{oj} = U_i/U_v$, v decibelih $20\\log_{10} K_{oj}$. Pogost je operacijski ojačevalnik (integrirano vezje).</p>\n<p><b>Filter</b> iz signala izloča neželene frekvenčne komponente in koristne prepušča čim manj spremenjene.</p>\n<ul><li>\nvrste: <b>nizkoprepustni</b> (prepušča nizke frekvence), <b>visokoprepustni</b>, <b>pasovno prepustni</b>, <b>pasovna zapora</b>,\n</li><li>\nizvedba: neelektrični (dušilna kapilara pri manometru), elektronski (RC vezje), računski (digitalni algoritem).\n</li></ul>\n<p>Idealni filter ima oster prehod med prepustnim in zapornim območjem. Realni ima prehodno območje in tudi v prepustnem delu malo spremeni amplitudo in fazo. <b>Lomna (mejna) frekvenca</b> je frekvenca, pri kateri razmerje amplitud pade na $1/\\sqrt{2} \\approx 0{,}707$, kar je $-3$ dB.</p>\n</div>\n<div class=\"note-card\"><h3>A/D pretvorba</h3>\n<p>A/D pretvornik spremeni analogni (navadno napetostni) signal v zaporedje števil v dveh korakih:</p>\n<ul><li>\n<b>vzorčenje</b>: odčitek ob enakomernih časovnih presledkih $\\Delta t = 1/f_{vz}$ (časovna ločljivost),\n</li><li>\n<b>kvantizacija</b>: zaokrožitev vzorca na enega izmed $N = 2^B$ nivojev (amplitudna ločljivost).\n</li></ul>\n<p>Amplitudna ločljivost pretvornika z merilnim razponom $MR$ in $B$ biti: $$\\text{loč} = \\frac{MR}{2^B}$$ Največji kvantizacijski pogrešek je pol ločljivosti.</p>\n<div class=\"tip\">Primer: pretvornik ±10 V (MR = 20 V) s 16 biti: $\\text{loč} = 20/65\\,536 = 0{,}305$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Vzorčenje in podvzorčenje</h3>\n<p>Pogoj za vzorčenje brez izgube (Nyquist-Shannon): $f_{vz} &gt; 2 f_{sig}$. Frekvenca $f_{vz}/2$ je <b>Nyquistova frekvenca</b>. V praksi izberemo $f_{vz} \\geq (5 \\text{ do } 10)\\, f_{sig}$, da je tudi oblika signala dobro opisana.</p>\n<p><b>Podvzorčenje</b> (aliasing): komponenta nad $f_{vz}/2$ se v digitalnem zapisu pokaže kot navidezna nižja frekvenca $$f^*_{sig} = \\left| f_{vz} \\cdot \\mathrm{Int}\\!\\left(\\frac{f_{sig}}{f_{vz}}\\right) - f_{sig} \\right|$$ kjer $\\mathrm{Int}$ zaokroži na <b>najbližje</b> celo število. Navidezna frekvenca je vedno med 0 in $f_{vz}/2$. Pred A/D pretvornik zato vgradimo analogni nizkoprepustni filter (»anti-aliasing«).</p>\n<div class=\"tip\">Primer: signal 130 Hz, vzorčenje 100 Hz. $\\mathrm{Int}(1{,}3) = 1$, $f^* = |100 - 130| = 30$ Hz.</div>\n<p><b>Digitalna obdelava</b> po pretvorbi: filtriranje, statistika (povprečje, RMS), frekvenčna analiza (FFT), oknjenje, decimacija, modulacija in demodulacija.</p>\n</div>\n<h2>Statične lastnosti merilne opreme</h2>\n<div class=\"note-card\"><h3>Statično umerjanje in merilna značilnica</h3>\n<p><b>Statične lastnosti</b> opisujejo zvezo med izhodom in vhodom, ko se merjena veličina ne spreminja ali se spreminja počasi. Ugotovimo jih s <b>statičnim umerjanjem</b>: generator ustvari stalno vrednost veličine, etalon z dovolj majhno negotovostjo da referenco, odčitamo izhod merila. Postopek ponovimo v več točkah naraščajoče in padajoče.</p>\n<p><b>Merilna značilnica</b> je funkcijska zveza izhodne veličine $I$ od vhodne $V$ (enačba, tabela ali graf).</p>\n<p><b>Merilni razpon</b> je razlika med zgornjo in spodnjo mejo območja: $$MR_V = V_{maks} - V_{min}, \\qquad MR_I = I_{maks} - I_{min}$$ Poleg merilnega območja proizvajalec navede še dopustno preobremenitev (merilo ostane nepoškodovano) in porušno obremenitev.</p>\n</div>\n<div class=\"note-card\"><h3>Idealna linearna značilnica</h3>\n<p>Idealna linearna značilnica poteka skozi točki $(V_{min}, I_{min})$ in $(V_{maks}, I_{maks})$: $$I = k V + n, \\qquad k = \\frac{MR_I}{MR_V}, \\qquad n = I_{min} - k V_{min}$$</p>\n<div class=\"tip\">Primer: merilnik sile z območjem 0–5 kN ima napetostni izhod 0,5–4,5 V. $k = 4/5 = 0{,}8$ V/kN, $n = 0{,}5$ V, torej $I = 0{,}8V + 0{,}5$ (I v V, V v kN). Pri sili 3,2 kN je izhod $0{,}8 \\cdot 3{,}2 + 0{,}5 = 3{,}06$ V.</div>\n</div>\n<div class=\"note-card\"><h3>Merilna občutljivost</h3>\n<p><b>Občutljivost</b> je razmerje med spremembo izhoda in spremembo vhoda: $$OB = \\frac{dI}{dV}$$ Pri linearni značilnici je stalna in enaka $k$. Pri nelinearni se spreminja vzdolž območja, zato jo računamo z odvodom v izbrani točki. Najmanjšo in največjo vrednost iščemo na robovih območja ali v točki, kjer je odvod občutljivosti enak nič.</p>\n<div class=\"tip\">Primer: zaznavalo sile ima značilnico $U = 2{,}0F - 0{,}04F^2$ (U v mV, F v kN) na območju 0–10 kN. $OB = 2{,}0 - 0{,}08F$, pri 5 kN je $OB = 1{,}6$ mV/kN. Majhna sprememba sile za 0,1 kN okoli te točke spremeni izhod za približno $1{,}6 \\cdot 0{,}1 = 0{,}16$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Točnost in razred točnosti</h3>\n<p>V dokumentaciji pomeni »točnost« navadno <b>mejni pogrešek</b>, največje dopustno odstopanje od idealne značilnice, ki zajame nelinearnost, histerezo in ponovljivost skupaj. Za opremo, izdelano po standardih, se podaja <b>razred točnosti</b> $RT$ (npr. 0,1; 0,2; 0,5; 1; 1,6; 2,5) v odstotkih merilnega razpona: $$a = \\frac{RT}{100} \\cdot MR$$</p>\n<div class=\"tip\">Primer: manometer razreda 1,6 z območjem 0–25 bar ima mejni pogrešek $a = 0{,}016 \\cdot 25 = 0{,}4$ bar v <b>vsej</b> skali. Pri odčitku 5 bar je to že 8 % izmerka, zato merilo izberemo tako, da merimo v zgornjem delu skale.</div>\n</div>\n<div class=\"note-card\"><h3>Nelinearnost, histereza, ponovljivost</h3>\n<p><b>Nelinearnost</b> je odstopanje izhoda od idealne (linearne) značilnice; podamo jo z največjim odstopanjem v odstotkih izhodnega razpona: $$N = I - I_{id}, \\qquad N_{maks,\\%} = \\frac{|N|_{maks}}{MR_I} \\cdot 100\\ \\%$$ <b>Histereza</b> je razlika izhoda pri isti vhodni vrednosti glede na to, ali je bila dosežena z zmanjševanjem ali povečevanjem: $$H = I_{V\\downarrow} - I_{V\\uparrow}, \\qquad H_{maks,\\%} = \\frac{|H|_{maks}}{MR_I} \\cdot 100\\ \\%$$ Vzroki histereze so lastnosti materialov (elastična histereza, viskoelastičnost) in konstrukcije (trenje, zračnosti, kapilarni pojavi).</p>\n<p><b>Ponovljivost</b> opiše raztros izhoda pri ponovljenem merjenju iste vhodne vrednosti v kratkem času in enakih pogojih (isti postopek, merilec, oprema, kraj).</p>\n<div class=\"tip\">Primer: tehtnica 0–50 kg, idealni izhod 0–10 mV. Pri 20 kg izmerimo naraščajoče 3,96 mV, padajoče 4,05 mV. Idealno 4,00 mV. Nelinearnost naraščajoče $-0{,}04$ mV $= -0{,}4$ % MR, histereza $4{,}05 - 3{,}96 = 0{,}09$ mV $= 0{,}9$ % MR.</div>\n</div>\n<div class=\"note-card\"><h3>Ločljivost in mejni pogrešek odčitavanja</h3>\n<p><b>Ločljivost</b> je najmanjša sprememba vhoda, ki še povzroči zaznavno spremembo izhoda.</p>\n<ul><li>\nAnalogni prikaz: $\\text{loč} = OD/n$, kjer je $OD$ osnovna delitev skale, $n$ pa število navideznih razdelkov, na katere jo še zanesljivo razdelimo z očesom.\n</li><li>\nDigitalni prikaz: najmanjši korak zadnje števke (lahko je večji od 1 v zadnjem mestu, če prikaz skače npr. po 2 ali 5).\n</li></ul>\n<p><b>Mejni pogrešek odčitavanja</b> je pol ločljivosti, $a = \\text{loč}/2$. Ker je vsaka vrednost v intervalu $\\pm a$ enako verjetna (pravokotna porazdelitev), je standardna negotovost odčitavanja $$u = \\frac{a}{\\sqrt{3}}$$</p>\n<div class=\"tip\">Primer: digitalni prikaz manometra ima dve decimalki, zadnja števka pa se spreminja po 2 (0,00; 0,02; 0,04 bar). Ločljivost je 0,02 bar, ne 0,01 bar: $a = 0{,}01$ bar, $u = 0{,}01/\\sqrt{3} = 0{,}0058$ bar.</div>\n</div>\n<div class=\"note-card\"><h3>Lezenje in interval umerjanja</h3>\n<p><b>Lezenje</b> (drift) je sprememba značilnice:</p>\n<ul><li>\nzaradi <b>vplivnih veličin</b> zunaj referenčnih pogojev (temperatura, vlaga, napajanje); podaja se npr. kot % MR na °C,\n</li><li>\ns <b>časom</b> (staranje materialov, obraba, umazanija); podaja se npr. kot % MR na leto.\n</li></ul>\n<p>Lezenje se kaže kot <b>premik ničle</b> (vzporeden premik značilnice) ali <b>sprememba občutljivosti</b> (spremeni se naklon).</p>\n<p>Časovno lezenje ocenimo iz zaporednih umerjanj. Če je bilo merilo ob prejšnjem umerjanju naravnano, primerjamo pogrešek <b>pred</b> sedanjim naravnavanjem s pogreškom <b>po</b> prejšnjem: $$D = e_{novo,\\,pred} - e_{staro,\\,po}$$</p>\n<div class=\"tip\">Primer: po lanskem naravnavanju je bil pogrešek +0,02 bar, letos pred naravnavanjem +0,13 bar. Lezenje v letu je $0{,}13 - 0{,}02 = 0{,}11$ bar.</div>\n<p><b>Interval umerjanja</b> je čas med zaporednima umerjanjema; določi ga uporabnik. Kratek interval pomeni več stroškov, dolg večje tveganje neustreznih rezultatov. Na izbiro vplivajo zahtevana negotovost, posledice napačnih meritev, priporočila proizvajalca, pogostost in način uporabe, trendi prejšnjih umerjanj in vmesnih preverjanj, usposobljenost osebja in cena umerjanja.</p>\n</div>\n<h2>Dinamične lastnosti merilne opreme</h2>\n<div class=\"note-card\"><h3>Dinamični pogrešek in dinamično umerjanje</h3>\n<p>Dinamične lastnosti opisujejo merilo, ko se merjena veličina spreminja s časom. <b>Dinamični merilni pogrešek</b> je razlika med izhodom (preračunanim v enote vhoda) in merjeno veličino zaradi spreminjanja: $$e_d(t) = q_i(t) - q_v(t)$$ Dinamične lastnosti določimo:</p>\n<ul><li>\n<b>eksperimentalno</b> z dinamičnim umerjanjem: dinamični generator ustvari znano časovno spremenljivo veličino (skok, sinus, impulz),\n</li><li>\n<b>teoretično</b> z matematičnim modelom (diferencialna enačba) ali numerično.\n</li></ul>\n<p>Primeri dinamičnih generatorjev: hiter preklop med dvema kopelma različnih temperatur (skok temperature), udarna cev ali hitro odpiranje ventila (skok tlaka), elektrodinamični vzbujevalnik (sinusni pospešek), zvočnik v zaprti komori (sinusni tlak).</p>\n<p>Pri sinusnem vhodu ločimo <b>amplitudni</b> pogrešek (izhodna amplituda je drugačna) in <b>fazni</b> pogrešek (izhod zaostaja, $\\Delta\\varphi = \\varphi_i - \\varphi_v$). Relativni amplitudni pogrešek je $A_i/(K A_v) - 1$.</p>\n</div>\n<div class=\"note-card\"><h3>Modeli reda 0, 1 in 2</h3>\n<div class=\"tbl\"><table><thead><tr><th>Red</th><th>Enačba</th><th>Parametri</th><th>Primer</th></tr></thead><tbody><tr><td>0</td><td>$q_i = K q_v$</td><td>$K$</td><td>potenciometer, idealni uporovni listič</td></tr><tr><td>1</td><td>$\\tau \\dot q_i + q_i = K q_v$</td><td>$K$, $\\tau$</td><td>tipalo temperature brez zaščitne cevi</td></tr><tr><td>2</td><td>$\\frac{1}{\\omega_0^2}\\ddot q_i + \\frac{2\\zeta}{\\omega_0}\\dot q_i + q_i = K q_v$</td><td>$K$, $\\omega_0$, $\\zeta$</td><td>pospeškomer, elastični zaznavalni element (membrana)</td></tr></tbody></table></div>\n<p>$K$ je statična občutljivost, $\\tau$ časovna konstanta, $\\omega_0$ lastna krožna frekvenca, $\\zeta$ dušilni razmernik.</p>\n</div>\n<div class=\"note-card\"><h3>Sistem 1. reda: časovna konstanta</h3>\n<p>Časovna konstanta je razmerje med <b>akumulativnostjo</b> (koliko »shrani« element) in <b>prepustnostjo</b> (kako hitro dobiva veličino). Za tipalo temperature iz energijske bilance $m c_p\\, dT/dt = \\alpha A (T_m - T)$ sledi $$\\tau = \\frac{m c_p}{\\alpha A} = \\frac{\\rho c_p V}{\\alpha A}$$ Manjše in tanjše tipalo (majhen $V/A$) ter boljši prestop toplote (večji $\\alpha$, npr. v tekočini, ki se giblje) pomenijo manjši $\\tau$ in hitrejši odziv. Za kroglico premera $d$ je $V/A = d/6$.</p>\n<div class=\"tip\">Primer: jeklena kroglica $d = 2$ mm, $\\rho = 7800$ kg/m³, $c_p = 460$ J/(kg K), v toku zraka z $\\alpha = 120$ W/(m² K). $\\tau = 7800 \\cdot 460 \\cdot 0{,}002/(6 \\cdot 120) = 9{,}97$ s.</div>\n</div>\n<div class=\"note-card\"><h3>Odziv 1. reda na skok</h3>\n<p>Brezdimenzijski odziv na skok vhoda z $q_z$ na $q_k$: $$\\theta_i = \\frac{q_i - q_z}{q_k - q_z} = 1 - e^{-t/\\tau}$$</p>\n<div class=\"tbl\"><table><thead><tr><th>$t$</th><th>$\\tau$</th><th>$2\\tau$</th><th>$3\\tau$</th><th>$4\\tau$</th><th>$5\\tau$</th></tr></thead><tbody><tr><td>$\\theta_i$</td><td>63,2 %</td><td>86,5 %</td><td>95,0 %</td><td>98,2 %</td><td>99,3 %</td></tr></tbody></table></div>\n<p>Časovna konstanta je torej čas, v katerem izhod doseže 63,2 % skočne spremembe. Čas do določenega deleža: $t = -\\tau \\ln(1 - \\theta_i)$.</p>\n<div class=\"tip\">Primer: tipalo s $\\tau = 4$ s prestavimo iz 20 °C v olje s 180 °C. Po 6 s kaže $20 + 160(1 - e^{-1{,}5}) = 144{,}3$ °C. Dinamični pogrešek je v tem trenutku še $-160\\,e^{-1{,}5} = -35{,}7$ °C.</div>\n<p>Pri vhodu, ki narašča enakomerno s hitrostjo $r$ (rampa), izhod v ustaljenem stanju zaostaja za časom $\\tau$; dinamični pogrešek je $-r\\tau$.</p>\n</div>\n<div class=\"note-card\"><h3>Frekvenčni odziv 1. reda</h3>\n<p>Za sinusni vhod s krožno frekvenco $\\omega$: $$\\frac{A_i}{K A_v} = \\frac{1}{\\sqrt{1 + (\\omega\\tau)^2}}, \\qquad \\Delta\\varphi = -\\arctan(\\omega\\tau)$$ <b>Lomna frekvenca</b> $\\omega_l = 1/\\tau$ ($f_l = 1/(2\\pi\\tau)$): razmerje amplitud je $0{,}707$ ($-3$ dB), faza zaostaja za $45^\\circ$. Sistem 1. reda je po obnašanju nizkoprepustni filter.</p>\n</div>\n<div class=\"note-card\"><h3>Sistem 2. reda</h3>\n<p>Za sistem masa-vzmet-dušilka ($m$, $k$, $c$): $$\\omega_0 = \\sqrt{\\frac{k}{m}}, \\qquad \\zeta = \\frac{c}{2\\sqrt{k m}}$$ Odziv na skok:</p>\n<ul><li>\n$\\zeta &lt; 1$ podkritično dušen: niha okoli končne vrednosti, ima prenihaj,\n</li><li>\n$\\zeta = 1$ kritično dušen: najhitrejši odziv brez prenihaja,\n</li><li>\n$\\zeta &gt; 1$ nadkritično dušen: počasen, brez nihanja.\n</li></ul>\n<p>Amplitudna frekvenčna karakteristika: $$\\frac{A_i}{K A_v} = \\frac{1}{\\sqrt{\\left(1 - \\frac{\\omega^2}{\\omega_0^2}\\right)^2 + \\left(2\\zeta\\frac{\\omega}{\\omega_0}\\right)^2}}$$ Pri majhnem dušenju ima izrazit vrh (resonanco) blizu $\\omega_0$. Z $\\zeta \\approx 0{,}6$–$0{,}7$ je karakteristika najdlje ravna. Pri $\\omega = \\omega_0$ je fazni zaostanek $90^\\circ$ ne glede na dušenje, razmerje amplitud pa $1/(2\\zeta)$.</p>\n<div class=\"tip\">Primer: $\\zeta = 0{,}05$, $\\omega/\\omega_0 = 0{,}3$: $A_i/(KA_v) = 1/\\sqrt{(1 - 0{,}09)^2 + 0{,}03^2} = 1{,}098$; amplitudni pogrešek $+9{,}8$ %.</div>\n</div>\n<h2>Merilna negotovost</h2>\n<div class=\"note-card\"><h3>Postopek vrednotenja</h3>\n<p>Vrednotenje sledi smernicam GUM (JCGM 100):</p>\n<ol><li>\nzapišemo <b>model</b> merjenja $y = f(x_1, x_2, \\dots, x_N)$, ki vključuje tudi korekcije,\n</li><li>\npoiščemo vse <b>vire negotovosti</b> (vhodne veličine),\n</li><li>\nvsakemu viru določimo <b>standardno negotovost</b> $u(x_i)$ po metodi A ali B,\n</li><li>\ndoločimo <b>koeficiente občutljivosti</b> $c_i = \\partial f/\\partial x_i$,\n</li><li>\nizračunamo <b>sestavljeno standardno negotovost</b> $u_c(y)$,\n</li><li>\nizberemo faktor razširitve $k$ in izračunamo <b>razširjeno negotovost</b> $U = k\\, u_c$,\n</li><li>\nzapišemo rezultat z negotovostjo, $k$ in verjetnostjo pokritja.\n</li></ol>\n<p>Pregled prispevkov zberemo v <b>proračunu negotovosti</b> (tabela: vir, vrednost, porazdelitev, $u(x_i)$, $c_i$, prispevek $u_i(y)$).</p>\n</div>\n<div class=\"note-card\"><h3>Viri negotovosti</h3>\n<p>Pogosti prispevki merilne opreme in postopka: negotovost umerjanja (iz certifikata), nekorigirani sistematični pogreški, časovno lezenje, ločljivost in odčitavanje, vpliv okolice (temperatura), dinamični vplivi, način namestitve, nepopolna definicija merjene veličine (nehomogenost merjenca), negotovost konstant in podatkov iz literature.</p>\n</div>\n<div class=\"note-card\"><h3>Metoda A: statistična obdelava ponovitev</h3>\n<p>Iz $n$ ponovitev izračunamo povprečje in eksperimentalni standardni odmik: $$\\bar q = \\frac{1}{n}\\sum_{j=1}^{n} q_j, \\qquad s = \\sqrt{\\frac{1}{n-1}\\sum_{j=1}^{n}(q_j - \\bar q)^2}$$ $s$ opiše raztros posameznih izmerkov. Ker kot rezultat podamo povprečje, je negotovost tipa A <b>standardni odmik povprečja</b>: $$u_A = s(\\bar q) = \\frac{s}{\\sqrt{n}}$$</p>\n<div class=\"tip\">Primer: pet odčitkov tlaka v rezervoarju 4,012; 4,018; 4,009; 4,015; 4,016 bar. $\\bar q = 4{,}0140$ bar, $s = 0{,}0035$ bar, $u_A = 0{,}0035/\\sqrt{5} = 0{,}0016$ bar.</div>\n</div>\n<div class=\"note-card\"><h3>Metoda B: druge informacije</h3>\n<p>Negotovost ocenimo iz podatkov proizvajalca, certifikata o umerjanju, razreda točnosti, ločljivosti, izkušenj ali literature.</p>\n<div class=\"tbl\"><table><thead><tr><th>Podatek</th><th>Porazdelitev</th><th>Standardna negotovost</th></tr></thead><tbody><tr><td>certifikat: $U$ s faktorjem $k$</td><td>normalna</td><td>$u = U/k$</td></tr><tr><td>meje $\\pm a$, vse vrednosti enako verjetne (ločljivost, razred točnosti, temperaturni vpliv, lezenje)</td><td>pravokotna</td><td>$u = a/\\sqrt{3}$</td></tr><tr><td>meje $\\pm a$, vrednosti blizu sredine bolj verjetne</td><td>trikotna</td><td>$u = a/\\sqrt{6}$</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Koeficienti občutljivosti in sestavljena negotovost</h3>\n<p>Pri posredno merjeni veličini se negotovost vhoda prenese na rezultat prek <b>koeficienta občutljivosti</b> (naklona funkcije): $$u_i(y) = \\left|\\frac{\\partial f}{\\partial x_i}\\right| u(x_i)$$ Za medsebojno neodvisne (nekorelirane) vhode prispevke seštejemo kvadratno: $$u_c(y) = \\sqrt{\\sum_{i=1}^{N} u_i^2(y)}$$ Za produkt potenc $y = C\\, x_1^{p_1} x_2^{p_2} \\cdots$ je bolj priročna relativna oblika: $$\\frac{u_c(y)}{|y|} = \\sqrt{\\sum_i \\left(p_i \\frac{u(x_i)}{x_i}\\right)^2}$$</p>\n<div class=\"tip\">Primer: gostota valja $\\rho = 4m/(\\pi d^2 h)$ z $m = 245{,}0$ g ($u = 0{,}1$ g), $d = 25{,}00$ mm ($u = 0{,}01$ mm), $h = 64{,}0$ mm ($u = 0{,}05$ mm). $\\rho = 7{,}799$ g/cm³. Relativno: $\\sqrt{(0{,}1/245)^2 + (2 \\cdot 0{,}01/25)^2 + (0{,}05/64)^2} = 0{,}00119$, torej $u_c(\\rho) = 0{,}0093$ g/cm³. Premer prispeva največ, ker nastopa s potenco 2.</div>\n</div>\n<div class=\"note-card\"><h3>Razširjena negotovost</h3>\n<p>$$U = k\\, u_c(y)$$ Pri normalni porazdelitvi:</p>\n<div class=\"tbl\"><table><thead><tr><th>$k$</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>verjetnost pokritja</td><td>68,27 %</td><td>95,45 %</td><td>99,73 %</td></tr></tbody></table></div>\n<p>Pri malem številu ponovitev, ko prevladuje prispevek tipa A, uporabimo Studentovo porazdelitev s $\\nu = n - 1$ prostostnimi stopnjami: $k = t_p(\\nu)$. Pri sestavljeni negotovosti iz več virov efektivno število prostostnih stopenj ocenimo z enačbo Welch-Satterthwaite.</p>\n<div class=\"tbl\"><table><thead><tr><th>$\\nu$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>9</th><th>19</th><th>$\\infty$</th></tr></thead><tbody><tr><td>$t$ za 95,45 %</td><td>4,53</td><td>3,31</td><td>2,87</td><td>2,65</td><td>2,32</td><td>2,14</td><td>2,00</td></tr></tbody></table></div>\n<div class=\"tip\">Pozor na izraze: interval $t \\cdot s/\\sqrt{n}$ je <b>razširjena</b> negotovost (ima faktor razširitve), ne standardna. Standardna negotovost je vedno pri $k = 1$.</div>\n</div>\n<h2>Piezoelektrična merilna zaznavala</h2>\n<div class=\"note-card\"><h3>Piezoelektrični učinek</h3>\n<p><b>Neposredni</b> učinek: ko piezoelektrični material obremenimo mehansko, se na njegovih površinah loči naboj. Uporaba: zaznavala sile, tlaka, pospeška, vžigalniki.</p>\n<p><b>Obratni</b> učinek: električna napetost povzroči deformacijo. Uporaba: aktuatorji (pozicionirniki), izvori ultrazvoka, brenčači.</p>\n<p>Učinek je linearen in povračljiv. Ustvarjeni naboj je sorazmeren sili: $$q = d \\cdot F$$ $d$ je piezoelektrični koeficient (pri kremenu za vzdolžni učinek $d_{11} \\approx 2{,}3$ pC/N).</p>\n</div>\n<div class=\"note-card\"><h3>Materiali</h3>\n<div class=\"tbl\"><table><thead><tr><th></th><th>Kremen (monokristal)</th><th>Piezokeramika (npr. PZT)</th></tr></thead><tbody><tr><td>izvor</td><td>naravni ali gojeni kristal</td><td>sintran polikristal, ki ga je treba polarizirati</td></tr><tr><td>občutljivost</td><td>majhna</td><td>velika (red velikosti 100-krat večja)</td></tr><tr><td>stabilnost</td><td>zelo dobra, majhna temperaturna odvisnost</td><td>slabša, starenje, izguba polarizacije nad Curiejevo temperaturo</td></tr><tr><td>uporaba</td><td>merilniki sile in tlaka visoke točnosti</td><td>pospeškomeri, aktuatorji, ultrazvok</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Izvedbe zaznavalnega elementa</h3>\n<ul><li>\n<b>Vzdolžni</b> učinek: naboj nastaja na ploskvah, na katere deluje sila. Z $n$ ploščicami, vezanimi električno vzporedno, se naboj sešteje: $q = n\\, d_{xx} F$, občutljivost $K_f = n\\, d_{xx}$.\n</li><li>\n<b>Prečni</b> učinek: naboj nastaja na ploskvah, vzporednih s silo; občutljivost je sorazmerna razmerju dimenzij ploščice, $K_f = \\frac{b}{a} d_{xy}$, zato jo lahko povečamo z obliko.\n</li><li>\n<b>Strižni</b> učinek: element je obremenjen strižno; pogost v pospeškomerih, ker je manj občutljiv na temperaturo in deformacijo podlage.\n</li></ul>\n<div class=\"tip\">Primer: paket 4 kremenovih ploščic ($d = 2{,}3$ pC/N) obremenimo s 500 N: $q = 4 \\cdot 2{,}3 \\cdot 500 = 4600$ pC.</div>\n</div>\n<div class=\"note-card\"><h3>Pospeškomer</h3>\n<p>Seizmična masa $m$ pritiska na piezoelement s togostjo $k$. Pri pospešku $a$ deluje sila $F = m a$, zato je občutljivost $$K_{zaz} = \\frac{q}{a} = m K_f$$ Lastna frekvenca $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$: večja masa da večjo občutljivost in nižjo lastno frekvenco. Piezoelektrični pospeškomer je zelo malo dušen sistem 2. reda, zato je uporabno območje omejeno pod resonanco:</p>\n<div class=\"tbl\"><table><thead><tr><th>dovoljen amplitudni pogrešek</th><th>uporabno do</th></tr></thead><tbody><tr><td>1 %</td><td>$0{,}10\\, f_0$</td></tr><tr><td>5 %</td><td>$0{,}22\\, f_0$</td></tr><tr><td>3 dB</td><td>$0{,}54\\, f_0$</td></tr></tbody></table></div>\n<p>Pospešek pogosto podajamo v enotah $g$; normni težni pospešek je $g_n = 9{,}80665$ m/s².</p>\n<p>Namestitev vpliva na zgornjo mejo: privijačen pospeškomer ohrani visoko resonanco, magnetni podstavek ali lepilni vosek jo zmanjšata, ročna sonda pa najbolj.</p>\n</div>\n<div class=\"note-card\"><h3>Nabojni ojačevalnik</h3>\n<p>Piezoelement odda majhen naboj pri zelo veliki notranji upornosti. <b>Nabojni ojačevalnik</b> (operacijski ojačevalnik s kondenzatorjem $C$ v povratni vezavi) ga pretvori v napetost: $$u = \\frac{q}{C}, \\qquad K_{no} = \\frac{u}{q} = \\frac{1}{C}$$ Izhod ni odvisen od kapacitivnosti kabla. Občutljivost celotne verige je produkt: $$K = K_{zaz} \\cdot K_{no}$$ Naboj počasi odteka (končna izolacijska upornost, upor v povratni vezavi), zato piezoelektrična zaznavala niso primerna za statične meritve; spodnjo mejno frekvenco določa časovna konstanta $R C$ ($f_s = 1/(2\\pi R C)$), kvazistatično lahko merimo le kratek čas.</p>\n<div class=\"tip\">Primer: pospeškomer 3,2 pC/(m/s²), ojačevalnik 5 mV/pC. $K = 16$ mV/(m/s²). Izhod 0,80 V pomeni pospešek 50 m/s² $= 5{,}10\\, g$.</div>\n<p>Danes so pogosti pospeškomeri z <b>vgrajeno elektroniko</b> (IEPE), ki imajo napetostni izhod in jih napaja merilna kartica s stalnim tokom.</p>\n</div>\n<div class=\"note-card\"><h3>Prednosti in slabosti</h3>\n<p>Prednosti: velika togost in visoka lastna frekvenca (širok frekvenčni obseg), majhna masa in dimenzije, širok merilni razpon, ni potrebno napajanje zaznavala (aktivno zaznavalo).</p>\n<p>Slabosti: ni statičnih meritev, temperaturna občutljivost (piroelektrični učinek pri keramiki), triboelektrični šum premikajočega se kabla, potrebna je posebna elektronika z veliko vhodno upornostjo.</p>\n</div>\n<h2>Uporovna merilna zaznavala</h2>\n<div class=\"note-card\"><h3>Uporovni merilni listič</h3>\n<p>Uporovni listič je tanka vijugasta kovinska folija (ali žica) na nosilni foliji, prilepljena na površino elementa. Ko se element deformira, se listič raztegne ali skrči in spremeni upornost. Relativna sprememba upornosti je sorazmerna deformaciji: $$\\frac{\\Delta R}{R} = K\\, \\varepsilon$$ $K$ je <b>faktor lističa</b> (k-faktor). Upornost žice $R = \\rho l/A$ se spremeni zaradi spremembe dolžine, prečnega prereza (Poissonov pojav) in specifične upornosti: $$K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$$ $\\mu$ je Poissonovo število (pogosto tudi $\\nu$). Pri kovinskih lističih je $K \\approx 2$ (prevladuje geometrija), pri polprevodniških (piezouporovnih) je zaradi velike spremembe $\\rho$ tudi 50–150, a z večjo temperaturno odvisnostjo in nelinearnostjo.</p>\n<p>Običajne upornosti lističev so 120 Ω, 350 Ω in 1000 Ω. Deformacije so majhne, zato jih podajamo v µm/m (»mikrostrain«, $10^{-6}$).</p>\n<div class=\"tip\">Primer: listič s $K = 2{,}1$ pri $\\varepsilon = 600$ µm/m: $\\Delta R/R = 2{,}1 \\cdot 600 \\cdot 10^{-6} = 1{,}26\\cdot10^{-3} = 0{,}126$ %. Sprememba je tako majhna, da jo merimo z mostičem.</div>\n</div>\n<div class=\"note-card\"><h3>Deformacija, napetost in Poissonov pojav</h3>\n<p>Pri enoosni obremenitvi v elastičnem območju velja Hookov zakon $\\sigma = E\\varepsilon$, pri osni sili $\\sigma = F/A$. Prečna deformacija je nasprotnega predznaka: $\\varepsilon_{\\text{prečna}} = -\\mu\\, \\varepsilon_{\\text{vzdolžna}}$.</p>\n<p>Pri upogibu konzole z obremenitvijo $F$ na razdalji $L$ od mesta lističa je napetost na površini $\\sigma = M/W = F L/W$, za pravokotni prerez $W = b h^2/6$. Zgornja in spodnja površina imata deformaciji enake velikosti in nasprotnega predznaka.</p>\n</div>\n<div class=\"note-card\"><h3>Wheatstonov mostič</h3>\n<p>Spremembe upornosti so zelo majhne, zato lističe vežemo v Wheatstonov mostič, ki da izhodno napetost, sorazmerno razliki: $$U_{izh} = \\left(\\frac{R_3}{R_3 + R_4} - \\frac{R_2}{R_1 + R_2}\\right) U_{nap}$$ $R_1$ in $R_2$ tvorita eno polovico mostiča, $R_3$ in $R_4$ drugo; $R_1$ in $R_3$ ležita v nasprotnih vejah. Ob enakih nazivnih upornostih $R$ in majhnih spremembah: $$U_{izh} = \\frac{U_{nap}}{4}\\cdot\\frac{\\Delta R_1 - \\Delta R_2 + \\Delta R_3 - \\Delta R_4}{R} = \\frac{U_{nap} K}{4}\\left(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4\\right)$$</p>\n<p>Pravilo: deformacije <b>sosednjih</b> vej se odštevajo, <b>nasprotnih</b> pa seštevajo.</p>\n<div class=\"tbl\"><table><thead><tr><th>Vezava</th><th>Aktivni lističi</th><th>Izhod (enoosna $\\varepsilon$, upogib $\\pm\\varepsilon$)</th></tr></thead><tbody><tr><td>četrtinski mostič</td><td>1</td><td>$\\frac{U_{nap}K}{4}\\varepsilon$</td></tr><tr><td>polmostič (upogib, $+\\varepsilon$ in $-\\varepsilon$ v sosednjih vejah)</td><td>2</td><td>$\\frac{U_{nap}K}{2}\\varepsilon$</td></tr><tr><td>polni mostič (upogib, štirje lističi)</td><td>4</td><td>$U_{nap}K\\varepsilon$</td></tr><tr><td>polni mostič (osna sila, dva vzdolžna, dva prečna)</td><td>4</td><td>$\\frac{U_{nap}K}{2}(1+\\mu)\\varepsilon$</td></tr></tbody></table></div>\n<div class=\"tip\">Primer: palica pri osni obremenitvi, $\\varepsilon = 400$ µm/m, $\\mu = 0{,}3$, polni mostič z dvema vzdolžnima in dvema prečnima lističema, $K = 2$, $U_{nap} = 10$ V. $U_{izh} = \\frac{10 \\cdot 2}{4}(0{,}0004 + 0{,}00012 + 0{,}0004 + 0{,}00012) = 5{,}2$ mV.</div>\n</div>\n<div class=\"note-card\"><h3>Temperaturna kompenzacija</h3>\n<p>Temperatura spremeni upornost lističa in raztezek podlage, kar bi mostič zaznal kot deformacijo. Ker se enake spremembe v sosednjih vejah odštejejo, kompenziramo z <b>lističem v sosednji veji</b>, ki ima enako temperaturo, a ni obremenjen (kompenzacijski listič), ali pa z aktivnimi lističi v vseh vejah (pol- in polni mostič se kompenzirata sama). Pomaga tudi samokompenzacijski listič, prilagojen razteznosti materiala podlage.</p>\n<p><b>Mostični ojačevalnik</b> napaja mostič in ojača njegov izhod (mostič + instrumentacijski ojačevalnik). Pri napajanju pazimo na samosegrevanje lističa; previsoka napetost poveča lezenje ničle. Termični šum pri majhnih signalih zmanjša SNR.</p>\n</div>\n<div class=\"note-card\"><h3>Piezouporovno zaznavalo tlaka</h3>\n<p>Tanka silicijeva membrana na debelejšem okvirju ima vdelane štiri piezouporovne upore, vezane v polni Wheatstonov mostič. Dva sta obremenjena natezno, dva tlačno, zato se njuni prispevki seštevajo, temperaturni vplivi pa se delno izničijo.</p>\n</div>\n<div class=\"note-card\"><h3>Uporovna zaznavala temperature</h3>\n<p>Kovinski upor spreminja upornost s temperaturo. Za platinasto zaznavalo (Pt100: 100 Ω pri 0 °C) velja za 0–850 °C enačba Callendar-van Dusen: $$R(T) = R_0\\,(1 + A T + B T^2), \\quad A = 3{,}9083\\cdot10^{-3}\\ \\text{°C}^{-1},\\ B = -5{,}775\\cdot10^{-7}\\ \\text{°C}^{-2}$$ Uporabljajo se tudi nikelj in baker. <b>Termistorji</b> so polprevodniški upori z veliko, nelinearno temperaturno odvisnostjo: NTC (upornost pada s temperaturo) in PTC (narašča).</p>\n<p>Pri meritvi z dvožilnim priključkom se upornost vodnikov prišteje zaznavalu; tro- in štirižilna vezava ta vpliv odpravita.</p>\n<div class=\"tip\">Primer: Pt100 pri 120 °C: $R = 100(1 + 3{,}9083\\cdot10^{-3}\\cdot120 - 5{,}775\\cdot10^{-7}\\cdot120^2) = 146{,}07$ Ω. Upornost dvožilnega voda 0,8 Ω bi povzročila pogrešek približno $0{,}8/0{,}385 = 2{,}1$ °C.</div>\n</div>\n<div class=\"note-card\"><h3>Potenciometrično zaznavalo pomika</h3>\n<p>Drsnik na uporovni stezi deli napajalno napetost sorazmerno pomiku (red 0). Merilnik z končno notranjo upornostjo obremeni delilnik in povzroči nelinearnost, zato mora biti njegova upornost mnogo večja od upornosti potenciometra.</p>\n</div>\n<h2>Induktivna in kapacitivna merilna zaznavala</h2>\n<div class=\"note-card\"><h3>Induktivnost tuljave in magnetna upornost</h3>\n<p>Tuljava z $n$ ovoji na jedru z magnetno upornostjo $R_m$ ima induktivnost $$L = \\frac{n^2}{R_m}, \\qquad R_m = \\frac{l}{\\mu_0 \\mu_r A}$$ Zračna reža ima velik delež magnetne upornosti, ker je $\\mu_r$ zraka približno 1, železa pa nekaj tisoč. $\\mu_0 = 1{,}257\\cdot10^{-6}$ V s/(A m).</p>\n</div>\n<div class=\"note-card\"><h3>Zaznavalo z zračno režo</h3>\n<p>Merjeni pomik spreminja širino zračne reže $x$. Magnetna upornost narašča z režo, $R_m = R_{m0}(1 + \\alpha x)$, zato $$L = \\frac{L_0}{1 + \\alpha x}, \\qquad OB = \\frac{dL}{dx} = -\\frac{L_0 \\alpha}{(1 + \\alpha x)^2}$$ Značilnica je nelinearna, občutljivost je največja pri majhni reži in hitro pada. Uporabna je za majhne pomike (nekaj desetink mm do nekaj deset mm). Diferencialna izvedba (dve tuljavi, pomik eno režo poveča, drugo zmanjša) izboljša linearnost in občutljivost.</p>\n<p>Induktivnost lahko merimo z mostičem ali z <b>oscilatorjem</b>: lastna frekvenca nihajnega kroga $\\omega_0 = 1/\\sqrt{LC}$ se s pomikom spreminja ($\\omega_0 \\propto \\sqrt{1 + \\alpha x}$).</p>\n<div class=\"tip\">Primer: $L_0 = 50$ mH, $\\alpha = 2$ mm⁻¹. Pri $x = 0{,}5$ mm je $L = 25$ mH, pri $x = 1{,}5$ mm pa $12{,}5$ mH. Ker ima odvod v imenovalcu kvadrat, je občutljivost pri večji reži $\\left(\\frac{1 + 3}{1 + 1}\\right)^2 = 4$-krat manjša: zaznavalo je izrazito nelinearno.</div>\n</div>\n<div class=\"note-card\"><h3>Induktivna stikala (zaznavala bližine)</h3>\n<p>Visokofrekvenčni oscilator ustvari izmenično magnetno polje pred čelom zaznavala. Kovinski predmet v polju povzroči vrtinčne tokove in izgube, oscilator se zaduši, elektronika preklopi izhod. Zaznavajo le prevodne predmete, brez dotika, so robustna in hitra (štetje izdelkov, končna stikala, zaznavanje zobnikov).</p>\n</div>\n<div class=\"note-card\"><h3>LVDT (diferencialni transformator)</h3>\n<p>Primarno tuljavo napajamo z izmenično napetostjo, dve sekundarni tuljavi sta vezani protitaktno, premično feromagnetno jedro pa spreminja sklop med njimi. V sredinskem položaju sta sekundarni napetosti enaki in izhod je nič; s pomikom amplituda izhoda narašča linearno, faza pa pove smer. Elektronika vključuje <b>fazno občutljivi demodulator</b> in nizkoprepustni filter, ki dasta enosmerni signal s predznakom.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>LVDT</th><th>zaznavalo z režo</th></tr></thead><tbody><tr><td>merilno območje</td><td>do okoli 1000 mm</td><td>nekaj deset mm</td></tr><tr><td>linearnost</td><td>zelo dobra (pod 0,5 % MR)</td><td>slabša (1–10 % MR)</td></tr></tbody></table></div>\n</div>\n<div class=\"note-card\"><h3>Indukcijska (elektrodinamična) zaznavala</h3>\n<p>Vodnik dolžine $l$, ki se v magnetnem polju gostote $B$ giblje s hitrostjo $v$, inducira napetost $u = B l v$. Zaznavalo je aktivno in meri <b>hitrost</b> (npr. seizmični merilnik hitrosti nihanja). Za merjenje hitrosti vrtenja se uporablja tahogenerator ali zobato kolo pred tuljavo z magnetom: frekvenca impulzov je sorazmerna vrtilni hitrosti.</p>\n</div>\n<div class=\"note-card\"><h3>Kapacitivna zaznavala</h3>\n<p>Kapacitivnost ploščnega kondenzatorja: $$C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}, \\qquad \\varepsilon_0 = 8{,}854\\cdot10^{-12}\\ \\text{F/m}$$ Merjena veličina lahko spreminja:</p>\n<ul><li>\n<b>razdaljo</b> $d$ (nelinearno, $C \\propto 1/d$; zelo občutljivo pri majhnih razdaljah, npr. merjenje tlaka z membrano),\n</li><li>\n<b>prekrivno površino</b> $A$ (linearno; merjenje zasuka ali pomika),\n</li><li>\n<b>dielektrik</b> $\\varepsilon_r$ (zrak 1,0006, voda okoli 80; merjenje nivoja ali vlažnosti).\n</li></ul>\n<div class=\"tip\">Primer: ploščici 20 mm × 20 mm na razdalji 0,10 mm v zraku: $C = 8{,}854\\cdot10^{-12}\\cdot1{,}0006\\cdot4\\cdot10^{-4}/10^{-4} = 35{,}4$ pF. Če se razdalja zmanjša na 0,08 mm, je $C = 44{,}3$ pF.</div>\n<p>Kapacitivnosti so majhne (pF), zato so moteče kapacitivnosti kablov in okolice pomembne; pomagajo oklopljeni kabli, zaščitna (guard) elektroda in elektronika blizu zaznavala. Kapacitivna zaznavala bližine zaznavajo tudi nekovinske predmete.</p>\n</div>","decks":[{"id":"fs-meritve-pojmi","name":"Temeljni meroslovni pojmi","questions":[{"id":"ic454bcb7e3","q":"Kako je definiran merilni pogrešek?","options":["Razlika med izmerkom in referenčno vrednostjo","Polovica ločljivosti prikazovalnika","Interval, v katerem z določeno verjetnostjo leži prava vrednost","Razlika med referenčno vrednostjo in izmerkom"],"correct":0,"explanation":"$e = q_{mer} - q_{ref}$: od izmerka odštejemo referenčno vrednost. Pozitiven pogrešek pomeni, da merilo kaže preveč.","wrong":{"Razlika med referenčno vrednostjo in izmerkom":"To je merilna korekcija, ki ima nasprotni predznak kot pogrešek.","Interval, v katerem z določeno verjetnostjo leži prava vrednost":"To opisuje merilna negotovost, ne pogrešek."}},{"id":"i82f8270f05","q":"V kakšni zvezi sta merilna korekcija in ocenjeni sistematični pogrešek?","options":["Imata enako velikost in nasproten predznak","Korekcija je polovica pogreška","Korekcija je vedno pozitivna, pogrešek pa negativen","Korekcija je enaka kvadratu pogreška"],"correct":0,"explanation":"$k = q_{ref} - q_{mer} = -e_s$. Ko korekcijo prištejemo izmerku, se sistematični pogrešek izniči."},{"id":"i8370607658","q":"Katerega dela merilnega pogreška ne moremo odpraviti s korekcijo?","options":["Pogreška zaradi znanega premika ničle","Pogreška, ugotovljenega pri umerjanju","Naključnega","Sistematičnega"],"correct":2,"explanation":"Naključni pogrešek se pri vsaki ponovitvi spremeni nepredvidljivo, zato zanj ne obstaja stalna vrednost, ki bi jo prišteli. Njegov vpliv zmanjšamo s povprečenjem več ponovitev."},{"id":"i3a2f4ce576","q":"Kako najbolj neposredno zmanjšamo vpliv naključnega pogreška na rezultat?","options":["S prištevanjem korekcije iz certifikata","Z naravnavanjem merila pred vsako serijo meritev","Z uporabo povprečja več ponovljenih meritev","Z izbiro merila z manjšim merilnim razponom"],"correct":2,"explanation":"Raztros povprečja pada s korenom števila ponovitev ($s/\\sqrt{n}$). Naravnavanje in korekcija odpravljata sistematični del."},{"id":"i2194b8d350","q":"Merilec pri odčitavanju gleda na skalo poševno in zato odčita napačno vrednost. Kam spada takšna napaka?","options":["Med sistematične pogreške, ki jih korigiramo","Med zmote, ki jih odkrijemo in meritev ponovimo","Med prispevke ločljivosti","Med naključne pogreške, ki jih zajamemo v negotovosti tipa A"],"correct":1,"explanation":"Paralaksa zaradi nepravilnega odčitavanja je zmota (groba napaka) zaradi neobvladanega vpliva. Ni del ocene negotovosti; meritev ponovimo pravilno."},{"id":"i0a665bb791","q":"Izmerki so tesno skupaj, njihovo povprečje pa je daleč od referenčne vrednosti. Kaj velja?","options":["Meritev je natančna, ni pa pravilna","Meritev je pravilna, ni pa natančna","Meritev je pravilna in natančna","Meritev ni niti natančna niti ponovljiva"],"correct":0,"explanation":"Majhen raztros pomeni dobro natančnost (majhen naključni pogrešek). Velik odmik povprečja pomeni velik sistematični pogrešek, torej slabo pravilnost."},{"id":"i65bf92b433","q":"Zakaj točnosti merjenja ne izražamo s številom?","options":["Ker je odvisna samo od izkušenosti merilca","Ker velja samo za merila z analognim prikazom","Ker je opisni pojem; številčno podamo negotovost","Ker je vedno enaka ločljivosti prikaza"],"correct":3,"explanation":"Prave vrednosti ne poznamo, zato točnost opisuje le kakovost ujemanja. V dokumentaciji pod besedo »točnost« navadno najdemo mejni pogrešek, v rezultatu pa podamo negotovost."},{"id":"ib38e119752","q":"Isti kos izmerita dva merilca v dveh laboratorijih z različno opremo. Kaj pove raztros njunih rezultatov?","options":["Ponovljivost","Ločljivost","Obnovljivost","Histerezo"],"correct":2,"explanation":"Pri obnovljivosti se pogoji spremenijo (merilec, kraj, oprema). Ponovljivost velja za enake pogoje v kratkem času."},{"id":"i1b1ad8698a","q":"Kaj pomeni meroslovna sledljivost rezultata?","options":["Rezultat je s podatki o merilcu vpisan v laboratorijski dnevnik","Rezultat je prek verige umerjanj z znanimi negotovostmi navezan na referenco","Merilo ima serijsko številko, iz katere je razviden izdelovalec","Rezultat je izmerjen z digitalnim merilom s samodejnim zapisom"],"correct":1,"explanation":"Sledljivost je lastnost rezultata, ne merila: obstaja dokumentirana veriga umerjanj do državnega etalona oziroma definicije enote SI, v kateri je za vsak korak znana tudi negotovost."},{"id":"i039fa63511","q":"Kako se spreminja merilna negotovost po piramidi sledljivosti od državnega etalona proti delovnemu merilu v proizvodnji?","options":["Narašča, ker vsak korak umerjanja doda svojo negotovost","Pada, ker so delovna merila novejša in sodobnejša","Ostane enaka, ker vsi uporabljajo isto enoto SI","Pada na nič, ko merilo umeri akreditiran laboratorij"],"correct":0,"explanation":"Vsako umerjanje v verigi doda negotovost etalona višje ravni in svojega postopka, zato je najmanjša na vrhu piramide."},{"id":"ia326799d5c","q":"Kaj je naravnavanje merila?","options":["Ugotavljanje zveze med kazanjem merila in etalonom","Ocena negotovosti merila po metodi B iz certifikata","Poseg v merilo, s katerim zmanjšamo njegov pogrešek","Izbira časovnega intervala med dvema umerjanjema"],"correct":2,"explanation":"Naravnavanje (justiranje) spremeni merilo. Umerjanje samo ugotovi zvezo med kazanjem in referenco in merila ne spreminja.","wrong":{"Ugotavljanje zveze med kazanjem merila in etalonom":"To je umerjanje (kalibracija), ki merila ne spreminja."}},{"id":"i850698d08b","q":"Laboratorij je manometer umeril in ga na željo naročnika tudi naravnal. Kaj mora vsebovati poročilo?","options":["Samo izjavo, da merilo ustreza razredu točnosti","Samo rezultate umerjanja po opravljenem naravnavanju","Rezultate umerjanja pred naravnavanjem in po njem","Samo datum naravnavanja in podpis izvajalca"],"correct":2,"explanation":"Rezultat pred naravnavanjem pove, kako je merilo merilo v preteklem obdobju (pomembno za oceno lezenja in za že opravljene meritve), rezultat po naravnavanju pa stanje za naprej."},{"id":"i376c4dc20c","q":"Kakšno vlogo ima etalon pri primerjalnem umerjanju merila?","options":["Ustvari merjeno veličino, ki jo nato izmeri umerjano merilo","Prikaže rezultat umerjanega merila v digitalni obliki","Zmanjša raztros umerjanega merila na sprejemljivo raven","Da referenčno vrednost z bistveno manjšo negotovostjo od merila"],"correct":3,"explanation":"Generator ustvari veličino, ki jo hkrati izmerita etalon in umerjano merilo. Kazanje etalona je referenca, s katero primerjamo merilo."},{"id":"i7a32804ce6","q":"S katero konstanto je od leta 2019 določen kilogram?","options":["Z Boltzmannovo konstanto","S Planckovo konstanto","Z Avogadrovo konstanto","Z maso mednarodnega prototipa iz platine in iridija"],"correct":1,"explanation":"Od 20. 5. 2019 je kilogram določen z natančno vrednostjo Planckove konstante $h = 6{,}626\\,070\\,15\\cdot10^{-34}$ J s. Prototip ne določa več enote."},{"id":"ie51c2c6dc9","q":"Katera od naštetih enot NI osnovna enota SI?","options":["newton","kandela","kelvin","mol"],"correct":0,"explanation":"Newton je izpeljana enota: $1\\ \\text{N} = 1\\ \\text{kg m/s}^2$. Osnovne so s, m, kg, A, K, mol in cd."},{"id":"i22690fc420","q":"Kateri merilnik spada med zakonska merila?","options":["Osciloskop v razvojnem laboratoriju","Števec električne energije v stanovanju","Pomično merilo za interno kontrolo v delavnici","Termometer za šolski poskus"],"correct":1,"explanation":"Zakonsko meroslovje ureja merila, kjer gre za javni interes, na primer obračun med dobaviteljem in porabnikom. Števec električne energije je tak primer."},{"id":"idf42b06bcf","q":"Izračunani tlak je 0,483725 MPa, sestavljena standardna negotovost 0,00686 MPa. Kateri zapis rezultata s faktorjem razširitve k = 2 je pravilen?","options":["(0,483725 ± 0,014) MPa","(0,484 ± 0,014) MPa","(0,4837 ± 0,0137) MPa","(0,48 ± 0,01) MPa"],"correct":1,"explanation":"Razširjena negotovost je $U = 2 \\cdot 0{,}00686 = 0{,}01372$ MPa. Zaokrožimo jo na dve značilni mesti (0,014), izmerek pa na isto decimalno mesto (tretja decimalka): 0,484.","wrong":{"(0,4837 ± 0,0137) MPa":"Negotovost ima tri značilna mesta, priporočilo pa je dve.","(0,48 ± 0,01) MPa":"Z eno značilno števko negotovosti izgubimo preveč informacije (0,01372 bi postalo 0,01).","(0,483725 ± 0,014) MPa":"Izmerek ima več decimalnih mest kot negotovost; zadnje števke nimajo pomena."}},{"id":"ide8f71b136","type":"match","q":"Poveži pojem z opisom.","pairs":[{"term":"Merilni pogrešek","def":"Izmerek minus referenčna vrednost"},{"term":"Merilna korekcija","def":"Vrednost, ki jo prištejemo izmerku, da odpravimo sistematični pogrešek"},{"term":"Merilna negotovost","def":"Parameter, ki opiše razpršenost vrednosti, pripisanih merjeni veličini"},{"term":"Umerjanje","def":"Ugotavljanje zveze med kazanji merila in vrednostmi etalona"},{"term":"Naravnavanje","def":"Poseg v merilo, ki zmanjša njegov pogrešek"}],"explanation":"Pogrešek in korekcija se razlikujeta le v predznaku. Umerjanje merila ne spreminja, naravnavanje ga."}]},{"id":"fs-meritve-sistem","name":"Merilni sistem in signali","questions":[{"id":"ic589b97324","q":"Kaj je merilno zaznavalo?","options":["Prvi element verige, na katerega neposredno deluje merjena veličina","Naprava, ki analogni signal vzorči in pretvori v števila","Prikazovalnik, ki pokaže izmerjeno vrednost merilcu","Element, ki signal ojača pred prenosom do pretvornika"],"correct":0,"explanation":"Zaznavalo je prvi člen merilne verige. Na podlagi merilnega učinka (npr. uporovnega, piezoelektričnega) merjeno veličino pretvori v signal."},{"id":"ib7c892dd85","q":"Katero zaznavalo je aktivno (za signal ne potrebuje zunanjega napajanja)?","options":["Platinasti uporovni termometer","Termopar","Kapacitivno zaznavalo pomika","Uporovni merilni listič"],"correct":1,"explanation":"Termopar ustvari termonapetost iz temperaturne razlike. Upornost in kapacitivnost pa lahko izmerimo le, če skozi zaznavalo poženemo tok oziroma ga vzbujamo."},{"id":"i8c01ef7827","q":"Kaj označuje »živa ničla« pri tokovnem signalu 4–20 mA?","options":["Signal ima pri ničli šum, ki ga je treba filtrirati","Pri 0 mA je merilo v stanju pripravljenosti in čaka","Pri 20 mA se merilno območje začne ponovno od začetka","Začetku območja ustreza 4 mA, zato 0 mA razkrije napako v zanki"],"correct":3,"explanation":"Ker je začetek območja pri 4 mA in ne pri 0 mA, lahko ločimo pravo spodnjo vrednost od prekinjenega vodnika ali izpada napajanja."},{"id":"i17bd6e7fa6","q":"Zakaj je tokovni signal primeren za prenos na večje razdalje?","options":["Ker za prenos toka zadošča en sam vodnik brez povratka","Ker je tok vedno večji od napetosti na istem vodu","Ker tokovni signal samodejno odstrani motnjo 50 Hz","Ker tok v zanki ni odvisen od upornosti vodnikov"],"correct":3,"explanation":"Vir toka vzdržuje predpisan tok ne glede na padec napetosti na vodnikih (v mejah napajanja), napetostni signal pa bi se na dolgem vodu zmanjšal."},{"id":"iec3c42040f","q":"Kateri parametri opišejo sinusni merilni signal z odmikom?","options":["Amplituda in frekvenca, druge vrednosti so vedno nič","Ločljivost, histereza, ponovljivost in nelinearnost","Frekvenca vzorčenja, število bitov in merilni razpon","Povprečna vrednost, amplituda, frekvenca in faza"],"correct":3,"explanation":"$q(t) = q_0 + A\\sin(2\\pi f t + \\varphi)$: $q_0$ povprečna vrednost (odmik), $A$ amplituda, $f$ frekvenca in $\\varphi$ začetna faza."},{"id":"i013626604c","q":"Kaj prikazuje amplitudni frekvenčni spekter signala?","options":["Potek trenutne vrednosti signala v odvisnosti od časa","Amplitude frekvenčnih komponent v odvisnosti od frekvence","Odvisnost izhodne veličine merila od vhodne veličine","Porazdelitev ponovljenih izmerkov okoli povprečja"],"correct":1,"explanation":"Spekter razstavi signal na sinusne komponente. Čisti sinus ima v spektru eno samo črto."},{"id":"i786cb15950","q":"Kaj pove razmerje SNR?","options":["Razmerje med izhodnim in vhodnim razponom","Razmerje med frekvenco signala in frekvenco vzorčenja","Razmerje med amplitudo in povprečno vrednostjo","Razmerje med močjo koristnega dela signala in močjo šuma"],"correct":3,"explanation":"$SNR = P_{KS}/P_{NS}$, pogosto v decibelih: $SNR_{dB} = 10\\log_{10} SNR$. Večji SNR pomeni čistejši signal."},{"id":"i5e62682b51","q":"Signal na dolgem nezaščitenem kablu ob elektromotorju vsebuje močno komponento 50 Hz. Kateri vir motnje je najverjetnejši?","options":["Termični šum uporov v ojačevalniku","Podvzorčenje zaradi prenizke frekvence","Kvantizacijski šum A/D pretvornika","Induktivni sklop z omrežjem"],"correct":3,"explanation":"Izmenični tokovi omrežne frekvence ustvarjajo magnetno polje, ki v zanki kabla inducira napetost 50 Hz. Pomagajo oklopljen in sukan kabel ter manjša površina zanke."},{"id":"ic11072c89f","q":"Kaj naredi nizkoprepustni filter?","options":["Prepušča samo ozek pas okoli ene izbrane frekvence","Enakomerno poveča amplitudo vseh komponent signala","Prepušča komponente pod lomno frekvenco, višje duši","Prepušča komponente nad lomno frekvenco, nižje duši"],"correct":2,"explanation":"Nizkoprepustni filter odstrani višjefrekvenčni šum. Visokoprepustni pa odstrani počasne spremembe in enosmerni del."},{"id":"ib8b250b645","q":"Kako je definirana lomna frekvenca filtra?","options":["Kot frekvenca, pri kateri ima filter največje ojačanje","Kot frekvenca, pri kateri izhod filtra pade na nič","Kot polovica frekvence vzorčenja A/D pretvornika","Kot frekvenca, pri kateri razmerje amplitud pade na 0,707"],"correct":3,"explanation":"Pri lomni frekvenci je razmerje amplitud $1/\\sqrt{2}$, moč signala pa pade na polovico, kar je $-3$ dB."},{"id":"i0e0d3f81dd","q":"V čem se realni filter razlikuje od idealnega?","options":["Realni filter sploh nima zapornega frekvenčnega območja","Ima postopen prehod med območjema in spremeni tudi fazo","Realni filter deluje samo pri enosmernem signalu","Realni filter vedno ojača signal v prepustnem območju"],"correct":1,"explanation":"Idealni filter ima pravokotno karakteristiko, realni pa prehodno območje. Tudi v prepustnem delu malo spremeni amplitudo in povzroči fazni zamik."},{"id":"i11f027a9f8","q":"Kaj je kvantizacija pri A/D pretvorbi?","options":["Odčitavanje vrednosti ob enakih časovnih presledkih","Ojačanje signala na razpon pretvornika pred pretvorbo","Zaokrožitev vzorca na enega od končnega števila nivojev","Odstranjevanje šuma iz signala pred zapisom v pomnilnik"],"correct":2,"explanation":"Merilni razpon je razdeljen na $2^B$ nivojev. Vzorec se zaokroži na najbližjega, zato nastane kvantizacijski pogrešek do pol ločljivosti.","wrong":{"Odčitavanje vrednosti ob enakih časovnih presledkih":"To je vzorčenje (časovna diskretizacija)."}},{"id":"i5f68cce5b9","q":"Kaj pravi pogoj Nyquist-Shannon za frekvenco vzorčenja?","options":["Večja mora biti od dvakratnika najvišje frekvence signala","Enaka mora biti najvišji frekvenci v signalu","Manjša mora biti od polovice frekvence signala","Vsaj tisočkrat večja mora biti od frekvence signala"],"correct":0,"explanation":"$f_{vz} > 2 f_{sig}$. V praksi izberemo $f_{vz}$ 5- do 10-krat večjo od $f_{sig}$, da je tudi oblika signala dovolj dobro zajeta."},{"id":"ie1488cb406","q":"Kaj se zgodi s komponento signala nad Nyquistovo frekvenco, če pred A/D pretvornikom ni filtra?","options":["V digitalnem zapisu se pojavi kot navidezna nižja frekvenca","Pojavi se z večjo amplitudo pri isti frekvenci","Pretvornik se samodejno preklopi na višjo frekvenco vzorčenja","Pretvornik jo zavrže"],"correct":0,"explanation":"To je podvzorčenje (aliasing): komponenta se preslika v območje med 0 in $f_{vz}/2$ in je od pravih nizkih frekvenc ne moremo več ločiti. Zato pred pretvornik vgradimo analogni nizkoprepustni filter."},{"id":"i43760849ed","q":"Zakaj filtra proti podvzorčenju ne moremo nadomestiti z digitalnim filtrom za A/D pretvornikom?","options":["Ker digitalni filter ne more delovati na vzorčenih podatkih","Ker je vsak digitalni filter po naravi visokoprepustni","Ker se preslikana komponenta po vzorčenju ne loči od prave","Ker digitalni filter vedno poveča kvantizacijski šum"],"correct":2,"explanation":"Po vzorčenju je preslikana komponenta v podatkih že na nizki frekvenci. Digitalni filter ne ve, ali je ta nizka frekvenca prava ali preslikana, zato je treba višje komponente odstraniti še v analogni obliki."},{"id":"i7776888f48","q":"Kaj se zgodi, če pri istem merilnem razponu povečamo število bitov pretvornika z 12 na 16?","options":["Merilni razpon se poveča 16-krat","Amplitudna ločljivost postane 16-krat finejša","Nyquistova frekvenca se poveča 16-krat","Frekvenca vzorčenja se poveča 16-krat"],"correct":1,"explanation":"Število nivojev se poveča z $2^{12}$ na $2^{16}$, to je $2^4 = 16$-krat. Na časovno ločljivost število bitov ne vpliva."},{"id":"i4f40d7bf19","type":"match","q":"Poveži element merilne verige z nalogo.","pairs":[{"term":"Zaznavalo","def":"Merjeno veličino pretvori v signal na podlagi fizikalnega učinka"},{"term":"Ojačevalnik","def":"Poveča amplitudo signala pred prenosom ali pretvorbo"},{"term":"Filter","def":"Izloči nezaželene frekvenčne komponente"},{"term":"A/D pretvornik","def":"Analogni signal vzorči in kvantizira v števila"},{"term":"Digitalna obdelava","def":"Iz vzorcev izračuna npr. povprečje, RMS ali spekter"}],"explanation":"Tipična električna merilna veriga gre od zaznavala prek pretvornika, ojačevalnika in filtra do A/D pretvorbe in obdelave."}]},{"id":"fs-meritve-staticne","name":"Statične lastnosti merilne opreme","questions":[{"id":"i33e3a56fc5","q":"Kaj opisujejo statične lastnosti merila?","options":["Porazdelitev izmerkov pri vzorčenju signala","Odziv merila na hitre spremembe merjene veličine","Zvezo izhoda z vhodom pri stalni ali počasni veličini","Mehansko trdnost in zunanjo obliko merila"],"correct":2,"explanation":"Statične lastnosti (značilnica, občutljivost, nelinearnost, histereza, ponovljivost, ločljivost) ugotovimo s statičnim umerjanjem v več stalnih točkah."},{"id":"ia9f8747aa6","q":"Kaj je merilna značilnica?","options":["Funkcijska zveza med izhodno in vhodno veličino merila","Največja obremenitev, ki merila še ne poškoduje","Seznam vseh sestavnih delov merila s tolerancami","Napis na ohišju merila z oznako razreda točnosti"],"correct":0,"explanation":"Značilnica je lahko podana z enačbo, tabelo ali grafom."},{"id":"ifbc4b4ec48","q":"Kako je definirana merilna občutljivost?","options":["Kot razlika med zgornjo in spodnjo mejo območja","Kot obratna vrednost negotovosti","Kot razmerje med spremembo izhoda in spremembo vhoda","Kot najmanjša vrednost, ki jo merilo še pokaže"],"correct":2,"explanation":"$OB = dI/dV$; pri linearni značilnici je stalna in enaka naklonu $k$.","wrong":{"Kot najmanjša vrednost, ki jo merilo še pokaže":"To bolj spominja na ločljivost ali prag zaznavanja."}},{"id":"if167ec11fd","q":"Kaj velja za občutljivost zaznavala z nelinearno značilnico?","options":["Je vedno največja na sredini merilnega območja","Je vedno enaka razmerju med izhodnim in vhodnim razponom","Je enaka v vsem območju in jo podamo z eno številko","Spreminja se po območju, zato jo izračunamo z odvodom"],"correct":3,"explanation":"Razmerje razponov da le povprečno občutljivost. Lokalno vrednost določa naklon tangente na značilnico."},{"id":"i63c7d222af","q":"Manometer ima razred točnosti 1,0 in območje 0–16 bar. Kaj to pomeni?","options":["Mejni pogrešek je ±0,16 bar v vsej skali","Ločljivost skale je 1 % merilnega razpona","Pogrešek je največ 1 % trenutno odčitane vrednosti","Pogrešek je največ 1 bar kjer koli na skali"],"correct":0,"explanation":"Razred točnosti se nanaša na merilni razpon, zato je absolutni mejni pogrešek enak povsod na skali, relativni glede na izmerek pa narašča proti začetku skale."},{"id":"i6d58c646fd","q":"Zakaj merilo z razredom točnosti izberemo tako, da merimo v zgornjem delu skale?","options":["Ker je tam ločljivost odčitavanja najboljša","Ker je tam relativni pogrešek glede na izmerek najmanjši","Ker je spodnji del skale namenjen preobremenitvi","Ker histereza na vrhu skale povsem izgine"],"correct":1,"explanation":"Absolutni mejni pogrešek je stalen, zato je njegov delež izmerka najmanjši, ko je izmerek blizu konca območja."},{"id":"ia7ce737aaf","q":"Kaj je histereza merila?","options":["Raztros ponovljenih meritev v kratkem času","Odstopanje izhoda od idealne premice","Sprememba značilnice merila s časom","Odvisnost izhoda od tega, ali vhod narašča ali pada"],"correct":3,"explanation":"Histerezo vidimo, ko pri umerjanju vrednosti dosežemo enkrat od spodaj in enkrat od zgoraj.","wrong":{"Raztros ponovljenih meritev v kratkem času":"To je ponovljivost.","Odstopanje izhoda od idealne premice":"To je nelinearnost.","Sprememba značilnice merila s časom":"To je časovno lezenje."}},{"id":"i3290a949c7","q":"Kateri vzrok vodi do histereze?","options":["Motnja omrežne frekvence 50 Hz","Kvantizacija signala v A/D pretvorniku","Trenje med deli in elastična histereza materiala","Previsoka frekvenca vzorčenja signala"],"correct":2,"explanation":"Histereza nastane, ko se del energije pri obremenjevanju izgubi (viskoelastičnost, notranje trenje) ali ko trenje in zračnost zadržita gibljive dele."},{"id":"icf729fd6a6","q":"Kako podamo nelinearnost merila v specifikaciji?","options":["Kot povprečno odstopanje od premice v enotah vhoda","Kot število točk, v katerih je bilo merilo umerjeno","Kot razmerje med največjo in najmanjšo občutljivostjo","Kot največje odstopanje od idealne premice v % MR"],"correct":3,"explanation":"$N_{maks,\\%} = |N|_{maks}/MR_I \\cdot 100\\ \\%$, kjer je $N = I - I_{id}$."},{"id":"i0a8de7007a","q":"Kaj določa ponovljivost merila?","options":["Spremembo ničle merila s temperaturo okolice","Raztros izhoda pri ponavljanju v enakih pogojih","Ujemanje rezultatov dveh različnih laboratorijev","Razliko med naraščajočim in padajočim umerjanjem"],"correct":1,"explanation":"Pri ponovljivosti so isti postopek, merilec, oprema, kraj in pogoji. Ujemanje laboratorijev je obnovljivost."},{"id":"ia21eddeacb","q":"Digitalni prikaz ima dve decimalki, zadnja števka pa se spreminja v korakih po 5. Kolikšna je ločljivost prikaza?","options":["0,05","0,01","0,005","0,025"],"correct":0,"explanation":"Ločljivost je najmanjši korak prikaza, tu 0,05 enote, čeprav ima prikaz dve decimalki.","wrong":{"0,01":"Ločljivost ni vedno enaka eni enoti zadnjega mesta; tu prikaz skače po 5."}},{"id":"i359fec733a","q":"Kaj pomeni število navideznih razdelkov n pri analognem prikazu?","options":["Število ponovitev, ki jih zahteva postopek","Število vseh črtic na celotni skali merila","Na koliko delov z očesom razdelimo osnovno delitev","Število decimalnih mest, ki jih pokaže prikaz"],"correct":2,"explanation":"Ločljivost analognega prikaza je $\\text{loč} = OD/n$; $n$ je odvisen od širine kazalca, razmika črtic in izkušenj merilca."},{"id":"ia9b3ec0a92","q":"Zakaj mejni pogrešek odčitavanja delimo s √3, ko računamo standardno negotovost?","options":["Ker je skala analognega merila razdeljena na tri dele","Ker postopek zahteva tri ponovitve vsakega odčitka","Ker je odčitek vedno porazdeljen normalno","Ker so vse vrednosti v intervalu ±a enako verjetne"],"correct":3,"explanation":"Standardni odmik pravokotne porazdelitve na intervalu $\\pm a$ je $a/\\sqrt{3}$."},{"id":"i1e8d1abbcb","q":"Kako se kaže lezenje, ki spremeni samo občutljivost merila?","options":["Spremeni se naklon, pogrešek raste z izmerkom","Izhod merila začne nihati okoli prave vrednosti","Poveča se ločljivost prikaza, ničla ostane ista","Značilnica se vzporedno premakne za stalno vrednost"],"correct":0,"explanation":"Premik ničle premakne značilnico vzporedno (enak pogrešek povsod). Sprememba občutljivosti spremeni naklon, zato je pogrešek pri ničli majhen, na koncu območja pa največji."},{"id":"ia81ab6ad17","q":"Kdo izbere interval umerjanja merila?","options":["Uporabnik merila na podlagi zahtev in izkušenj","Državni urad, enotno za vsa merila iste vrste","Proizvajalec merila, enkrat za vso življenjsko dobo","Kalibracijski laboratorij ob vsakem umerjanju"],"correct":0,"explanation":"Uporabnik pozna zahtevano negotovost, posledice napačnih meritev in način uporabe. Upošteva tudi priporočila proizvajalca in trende prejšnjih umerjanj."},{"id":"if38d4f7188","q":"Kaj je slabost predolgega intervala umerjanja?","options":["Večje tveganje neustreznih rezultatov dlje časa","Slabša ločljivost merila zaradi obrabe prikaza","Pogostejše naravnavanje in s tem daljši izpadi","Višji letni stroški umerjanja merilne opreme"],"correct":0,"explanation":"Če lezenje preseže dopustno mejo, so lahko neustrezni vsi rezultati od zadnjega umerjanja. Kratek interval pa pomeni višje stroške."},{"id":"ibdf10e19f4","type":"match","q":"Poveži neidealnost merila z opisom.","pairs":[{"term":"Nelinearnost","def":"Odstopanje izhoda od idealne premice"},{"term":"Histereza","def":"Odvisnost izhoda od smeri, iz katere dosežemo vhodno vrednost"},{"term":"Ponovljivost","def":"Raztros izhoda pri ponavljanju v enakih pogojih"},{"term":"Ločljivost","def":"Najmanjša sprememba vhoda, ki še spremeni izhod"},{"term":"Lezenje","def":"Sprememba značilnice zaradi časa ali vplivnih veličin"}],"explanation":"Te neidealnosti skupaj določajo mejni pogrešek, ki ga proizvajalec pogosto poda kot »točnost« v % MR."}]},{"id":"fs-meritve-k1-rac","name":"Računske naloge: 1. kolokvij","calc":true,"questions":[{"id":"i4b9104390d","q":"Pri preverjanju manometra kaže etalon 6,250 bar, manometer pa 6,32 bar. Kolikšna je merilna korekcija manometra v tej točki?","options":["+0,035 bar","+0,07 bar","−0,07 bar","−0,035 bar"],"correct":2,"explanation":"Korekcija je referenčna vrednost minus izmerek: $k = 6{,}250 - 6{,}32 = -0{,}07$ bar. Pogrešek je $+0{,}07$ bar (manometer kaže preveč).","wrong":{"+0,07 bar":"To je pogrešek ($q_{mer} - q_{ref}$), korekcija ima nasprotni predznak."}},{"id":"i0d2c5d0b09","q":"Merilnik se vsako leto umeri in naravna. Lani je bil pogrešek pred naravnavanjem +0,35 % MR, po naravnavanju +0,04 % MR. Letos je pred naravnavanjem +0,21 % MR. Kolikšno je časovno lezenje v zadnjem letu?","options":["+0,31 % MR","+0,21 % MR","−0,14 % MR","+0,17 % MR"],"correct":3,"explanation":"Primerjamo letošnji pogrešek pred naravnavanjem z lanskim po naravnavanju: $D = 0{,}21 - 0{,}04 = 0{,}17$ % MR. Lanski pogrešek pred naravnavanjem velja za prejšnje leto.","wrong":{"−0,14 % MR":"Lanski pogrešek pred naravnavanjem (+0,35 %) opisuje merilo pred lanskim posegom, ne izhodišča za zadnje leto.","+0,21 % MR":"Od letošnjega pogreška je treba odšteti stanje po lanskem naravnavanju (+0,04 %)."}},{"id":"ideb9f05ee0","q":"A/D pretvornik ima merilni razpon 0–5 V in 12 bitov. Kolikšna je njegova amplitudna ločljivost?","options":["2,44 mV","0,61 mV","0,417 V","1,22 mV"],"correct":3,"explanation":"$\\text{loč} = MR/2^B = 5/4096 = 1{,}22$ mV.","wrong":{"2,44 mV":"To bi veljalo za 11 bitov ($2^{11} = 2048$).","0,417 V":"Razpon je treba deliti z $2^{12}$, ne z 12."}},{"id":"i52a39c1101","q":"Pretvornik z razponom ±5 V mora ločiti spremembo 0,5 mV. Najmanj koliko bitov mora imeti?","options":["15","16","13","14"],"correct":0,"explanation":"Razpon je 10 V. Potrebujemo $2^B \\geq 10/0{,}0005 = 20\\,000$. $2^{14} = 16\\,384$ ne zadošča, $2^{15} = 32\\,768$ zadošča, torej 15 bitov.","wrong":{"14":"Pozor na razpon: ±5 V pomeni 10 V. S 14 biti je ločljivost 0,61 mV."}},{"id":"i56b924d348","q":"Merilnik pretoka z območjem 0–60 m³/h ima izhod 1–5 V. Izhod zajemamo z 10-bitnim pretvornikom z razponom 0–5 V. Kolikšna je ločljivost zajema, izražena v pretoku?","options":["0,0049 m³/h","0,29 m³/h","0,059 m³/h","0,073 m³/h"],"correct":3,"explanation":"Občutljivost merilnika: $OB = 4\\ \\text{V}/60\\ \\text{m}^3\\text{/h} = 0{,}0667$ V/(m³/h). Ločljivost pretvornika: $5/1024 = 4{,}88$ mV. V pretoku: $0{,}00488/0{,}0667 = 0{,}073$ m³/h.","wrong":{"0,059 m³/h":"To bi dobili, če bi ločljivost delili s 5 V/60 m³/h; izhodni razpon merilnika je 1–5 V, torej 4 V.","0,0049 m³/h":"To je ločljivost pretvornika v voltih (4,88 mV), ne preračunana v pretok."}},{"id":"id9259c3ae7","q":"Koristni del signala ima efektivno vrednost 0,8 V, šum pa 12 mV. Koliko znaša SNR v decibelih?","options":["36,5 dB","73,0 dB","66,7 dB","18,2 dB"],"correct":0,"explanation":"Razmerje moči je razmerje kvadratov efektivnih vrednosti: $SNR_{dB} = 20\\log_{10}(0{,}8/0{,}012) = 20\\log_{10} 66{,}7 = 36{,}5$ dB.","wrong":{"18,2 dB":"To je $10log_{10}$ razmerja amplitud; za moči velja kvadrat, zato $20log_{10}$.","66,7 dB":"To je samo razmerje amplitud brez logaritma."}},{"id":"i2469250ece","q":"Signal je $q(t) = 1{,}5 + 2{,}0\\sin(2\\pi f t)$ V. Kolikšna je njegova efektivna (RMS) vrednost?","options":["2,06 V","2,92 V","3,50 V","1,41 V"],"correct":0,"explanation":"Za odmik in sinus se kvadrata seštejeta: $A_{RMS} = \\sqrt{q_0^2 + A^2/2} = \\sqrt{2{,}25 + 2} = 2{,}06$ V.","wrong":{"1,41 V":"To je RMS samo sinusnega dela, brez odmika.","2,92 V":"Efektivni vrednosti se ne seštevata linearno ($1{,}5 + 1{,}41$), temveč kvadratno."}},{"id":"icf5692e2b8","q":"Signal s frekvenco 380 Hz vzorčimo s 500 Hz. Pri kateri frekvenci se pojavi v digitalnem zapisu?","options":["880 Hz","380 Hz","250 Hz","120 Hz"],"correct":3,"explanation":"Nyquistova frekvenca je 250 Hz, signal je nad njo. $\\mathrm{Int}(380/500) = \\mathrm{Int}(0{,}76) = 1$, $f^* = |500 - 380| = 120$ Hz."},{"id":"ief61d2591a","q":"Tresljaj s frekvenco 2,3 kHz zajamemo s frekvenco vzorčenja 1 kHz. Kolikšna je navidezna frekvenca v zapisu?","options":["1300 Hz","2300 Hz","300 Hz","700 Hz"],"correct":2,"explanation":"$\\mathrm{Int}(2{,}3) = 2$, $f^* = |2 \\cdot 1000 - 2300| = 300$ Hz. Navidezna frekvenca je vedno med 0 in $f_{vz}/2 = 500$ Hz.","wrong":{"700 Hz":"To je $|3000 - 2300|$; Int zaokroži na najbližje celo število (2), ne navzgor."}},{"id":"i40162d9cb3","q":"Zaznavalo sile ima značilnico $U = 2{,}0F - 0{,}075F^2$ (U v mV, F v kN). Pri kateri sili je občutljivost polovica tiste pri $F = 0$?","options":["6,67 kN","3,33 kN","26,7 kN","13,3 kN"],"correct":0,"explanation":"$OB = dU/dF = 2{,}0 - 0{,}15F$. Pri ničli je 2,0 mV/kN, polovica je 1,0 mV/kN: $2{,}0 - 0{,}15F = 1{,}0 \\Rightarrow F = 6{,}67$ kN.","wrong":{"13,3 kN":"Odvod $0{,}075F^2$ je $0{,}15F$, ne $0{,}075F$."}},{"id":"i80e36a8971","q":"Merilo sile 0–100 N ima idealni izhod 0–2 mV. Pri 25, 50 in 75 N izmerimo 0,512; 1,018 in 1,507 mV. Kolikšna je nelinearnost v % izhodnega razpona?","options":["0,6 %","2,4 %","0,9 %","1,8 %"],"correct":2,"explanation":"Idealne vrednosti so 0,5; 1,0 in 1,5 mV. Odstopanja: 0,012; 0,018; 0,007 mV. Največje: $0{,}018/2 \\cdot 100 = 0{,}9$ % MR.","wrong":{"1,8 %":"Odstopanje je treba deliti z izhodnim razponom 2 mV, ne z 1 mV."}},{"id":"i39697ba8b8","q":"Merilnik z izhodnim razponom 0–10 mV smo umerili naraščajoče in padajoče. Pri 40 % območja dobimo 3,982 mV (naraščajoče) in 4,026 mV (padajoče), pri 80 % pa 7,991 mV in 8,018 mV. Kolikšna je histereza v % MR?","options":["0,71 %","0,22 %","0,27 %","0,44 %"],"correct":3,"explanation":"$H = I_{\\downarrow} - I_{\\uparrow}$: pri 40 % je $0{,}044$ mV, pri 80 % je $0{,}027$ mV. Največja je $0{,}044/10 \\cdot 100 = 0{,}44$ % MR.","wrong":{"0,71 %":"Histerezi v dveh točkah se ne seštevata; vzamemo največjo."}},{"id":"i982da198d0","q":"Ampermeter razreda točnosti 0,5 z območjem 0–30 A pokaže 6,0 A. Kolikšen je največji relativni pogrešek glede na izmerek?","options":["2,5 %","5,0 %","0,5 %","0,1 %"],"correct":0,"explanation":"Mejni pogrešek je $0{,}005 \\cdot 30 = 0{,}15$ A v vsej skali. Glede na izmerek: $0{,}15/6{,}0 = 2{,}5$ %.","wrong":{"0,5 %":"Razred točnosti velja za merilni razpon, ne za izmerek."}},{"id":"i0fdafdd1cf","q":"Digitalni debelinomer prikazuje v milimetrih s korakom 0,005 mm. Kolikšna je standardna negotovost zaradi ločljivosti?","options":["2,9 µm","1,4 µm","5,0 µm","2,5 µm"],"correct":1,"explanation":"$a = \\text{loč}/2 = 2{,}5$ µm, pravokotna porazdelitev: $u = a/\\sqrt{3} = 1{,}4$ µm.","wrong":{"2,5 µm":"To je mejni pogrešek $a$; standardna negotovost je $a/sqrt{3}$.","2,9 µm":"Deliti je treba $a$ (pol ločljivosti), ne celotno ločljivost."}},{"id":"iffc266102c","q":"Merilnik sile z območjem 0–5 kN ima idealni linearni izhod 0,5–4,5 V. Kolikšna je sila, ko izhod kaže 3,6 V?","options":["3,875 kN","3,1 kN","3,6 kN","4,5 kN"],"correct":0,"explanation":"$k = 4\\ \\text{V}/5\\ \\text{kN} = 0{,}8$ V/kN, $n = 0{,}5$ V. $V = (3{,}6 - 0{,}5)/0{,}8 = 3{,}875$ kN.","wrong":{"3,1 kN":"To je $3{,}6 - 0{,}5$ v voltih; deliti je treba še z občutljivostjo 0,8 V/kN."}}]},{"id":"fs-meritve-dinamicne","name":"Dinamične lastnosti merilne opreme","questions":[{"id":"icbb9f5fcaa","q":"Kaj je dinamični merilni pogrešek?","options":["Pogrešek, ki ga povzroči vibriranje ohišja merila","Razlika med rezultatoma dveh zaporednih umerjanj","Največji dopustni pogrešek iz razreda točnosti","Razlika med izhodom in vhodom zaradi spreminjanja vhoda s časom"],"correct":3,"explanation":"$e_d(t) = q_i(t) - q_v(t)$. Pri stalni veličini izgine, pri hitrem spreminjanju pa merilo ne sledi vhodu."},{"id":"i550d0d61d0","q":"Čemu služi dinamični generator pri dinamičnem umerjanju?","options":["Ohranja stalno temperaturo v laboratoriju","Napaja merilo med postopkom umerjanja","Ustvari znano časovno spremenljivo merjeno veličino","Odstrani šum iz izhodnega signala merila"],"correct":2,"explanation":"Z znanim vhodom (npr. skokom temperature ali sinusnim pospeškom) primerjamo odziv merila in določimo parametre, kot so časovna konstanta ali frekvenčna karakteristika."},{"id":"i594a78068e","q":"Kateri parameter v celoti opiše dinamiko sistema 1. reda (poleg statične občutljivosti)?","options":["Lastna frekvenca","Dušilni razmernik","Časovna konstanta","Ločljivost"],"correct":2,"explanation":"Model $\\tau\\dot q_i + q_i = K q_v$ ima en dinamični parameter, $\\tau$."},{"id":"ic72cc06e9f","q":"Od česa je odvisna časovna konstanta temperaturnega tipala?","options":["Od ločljivosti prikaza, ki je priključen na tipalo","Od števila bitov pretvornika v merilni verigi","Samo od temperature okolice, v kateri tipalo miruje","Od toplotne kapacitete tipala in prenosa toplote nanj"],"correct":3,"explanation":"$\\tau = m c_p/(\\alpha A)$: akumulativnost (masa, specifična toplota) proti prepustnosti (toplotna prestopnost, površina)."},{"id":"i823b6b327c","q":"Kako najlaže zmanjšamo časovno konstanto temperaturnega tipala?","options":["Z večjo maso tipala, ki hrani več toplote","Z daljšim in tanjšim priključnim kablom","Z debelejšo zaščitno cevjo okoli tipala","Z manjšim tipalom in boljšim prestopom toplote"],"correct":3,"explanation":"Manjši $V/A$ zmanjša akumulativnost, večji $\\alpha$ poveča prepustnost; oboje zmanjša $\\tau$. Zaščitna cev doda maso in toplotni upor, zato je tipalo počasnejše."},{"id":"iecfd7d7fe5","q":"Koliko skočne spremembe doseže sistem 1. reda po času, enakem časovni konstanti?","options":["95 %","50 %","63,2 %","86,5 %"],"correct":2,"explanation":"$\\theta = 1 - e^{-1} = 0{,}632$. Po $3\\tau$ je 95 %, po $5\\tau$ 99,3 %."},{"id":"ie7c0b25dfb","q":"Merjena temperatura enakomerno narašča. Kaj kaže tipalo 1. reda v ustaljenem stanju?","options":["Vrednost, ki niha okoli prave s periodo τ","Stalno vrednost, ki je bila na začetku rampe","Pravo vrednost, saj se zaostanek s časom izniči","Vrednost, ki za pravo zaostaja za časom τ"],"correct":3,"explanation":"Pri rampi s hitrostjo $r$ je izhod po prehodnem pojavu vzporeden vhodu, a zamaknjen za $\\tau$; dinamični pogrešek je $-r\\tau$."},{"id":"icba0bcdc0d","q":"Koliko je razmerje amplitud pri lomni frekvenci sistema 1. reda?","options":["1,0","0,707","0,5","0,632"],"correct":1,"explanation":"Pri $\\omega = 1/\\tau$ je $1/\\sqrt{1 + 1} = 0{,}707$ ($-3$ dB), fazni zaostanek pa $45^\\circ$.","wrong":{"0,632":"63,2 % velja za skočni odziv ob času τ, ne za frekvenčni odziv."}},{"id":"ie927cadd55","q":"Kakšen filter je po obnašanju sistem 1. reda?","options":["Pasovna zapora","Nizkoprepustni","Pasovno prepustni","Visokoprepustni"],"correct":1,"explanation":"Počasne spremembe prepusti skoraj nespremenjene, hitre pa duši; nad lomno frekvenco amplituda pada."},{"id":"idc26db4d02","q":"Katera parametra (poleg statične občutljivosti) opišeta sistem 2. reda?","options":["Lastna frekvenca in dušilni razmernik","Razred točnosti in histereza","Frekvenca vzorčenja in število bitov","Časovna konstanta in ločljivost"],"correct":0,"explanation":"$\\omega_0 = \\sqrt{k/m}$ in $\\zeta = c/(2\\sqrt{km})$ pri modelu masa-vzmet-dušilka."},{"id":"i7ea94d6af4","q":"Kako se na skok odzove kritično dušen sistem 2. reda?","options":["Najhitreje doseže končno vrednost brez prenihaja","Najprej preseže končno vrednost za približno 50 %","Končne vrednosti ne doseže, ker ga dušenje ustavi","Niha okoli končne vrednosti s stalno amplitudo"],"correct":0,"explanation":"Pri $\\zeta = 1$ ni nihanja. Podkritično dušen ($\\zeta < 1$) niha s prenihajem, nadkritično dušen se počasi približuje."},{"id":"i5656e8a38e","q":"Kaj se zgodi z razmerjem amplitud malo dušenega sistema 2. reda blizu lastne frekvence?","options":["Pade na 0,707 kot pri lomni frekvenci","Pade na nič, ker sistem ne prepušča","Izrazito naraste zaradi resonance","Ostane enako 1 kot pri nizkih frekvencah"],"correct":2,"explanation":"Pri $\\omega = \\omega_0$ je razmerje $1/(2\\zeta)$; pri majhnem $\\zeta$ je zelo veliko. Zato malo dušeno merilo uporabljamo daleč pod resonanco."},{"id":"i3315e4dfef","q":"Pri katerem dušilnem razmerniku ostane amplitudna karakteristika sistema 2. reda najdlje ravna?","options":["Pri približno 0,6 do 0,7","Pri točno 1,0","Pri več kot 2","Pri približno 0,05"],"correct":0,"explanation":"Z $\\zeta \\approx 0{,}6$–$0{,}7$ karakteristika nima izrazitega vrha in ostane blizu 1 do večjega dela $\\omega_0$."},{"id":"iba10c7d728","q":"Kolikšen je fazni zaostanek sistema 2. reda pri lastni frekvenci?","options":["180°","0°","45°","90°"],"correct":3,"explanation":"Pri lastni frekvenci zaostaja izhod za 90° ne glede na dušenje; pri zelo visokih frekvencah gre zaostanek proti 180°."},{"id":"i328d0c01ba","type":"match","q":"Poveži merilni element z modelom dinamike.","pairs":[{"term":"Potenciometrično zaznavalo pomika","def":"Sistem reda 0"},{"term":"Neoplaščeno temperaturno tipalo","def":"Sistem 1. reda"},{"term":"Piezoelektrični pospeškomer","def":"Sistem 2. reda (malo dušen)"},{"term":"Membrana tlačnega zaznavala","def":"Sistem 2. reda (elastični element z maso)"}],"explanation":"Red modela določa število elementov, ki shranjujejo energijo: toplotna kapaciteta pri tipalu, masa in vzmet pri pospeškomeru."}]},{"id":"fs-meritve-negotovost","name":"Merilna negotovost","questions":[{"id":"i0e685dad86","q":"Kaj je prvi korak pri vrednotenju merilne negotovosti?","options":["Izračun razširjene negotovosti iz standardne","Izbira faktorja razširitve glede na zahtevano verjetnost","Zapis modela, ki povezuje rezultat z vhodnimi veličinami","Zaokroževanje rezultata na dve značilni mesti"],"correct":2,"explanation":"Brez modela $y = f(x_1, \\dots, x_N)$ ne vemo, katere vhodne veličine prispevajo in s kakšnimi koeficienti občutljivosti."},{"id":"i2a01bedca7","q":"Kako ocenimo negotovost po metodi A?","options":["S statistično obdelavo ponovljenih meritev","S podatkom iz certifikata o umerjanju","Z razredom točnosti, ki ga navaja proizvajalec","Z oceno izkušenega merilca brez meritev"],"correct":0,"explanation":"Metoda A uporabi raztros ponovitev. Vse druge informacije (certifikat, razred točnosti, ločljivost, literatura) so metoda B."},{"id":"i0c24dd7095","q":"Kateri podatek je primer vrednotenja po metodi B?","options":["Raztros rezultatov, izmerjenih v istem dnevu","Standardni odmik desetih ponovitev meritve","Standardni odmik povprečja dvajsetih meritev","Negotovost etalona iz certifikata o umerjanju"],"correct":3,"explanation":"Certifikat, specifikacija proizvajalca, ločljivost in temperaturni vpliv so informacije zunaj trenutne serije meritev."},{"id":"i766948c03a","q":"Kaj je standardna negotovost tipa A, ko kot rezultat podamo povprečje n meritev?","options":["$s/n$","Standardni odmik posameznih meritev s","$s/\\sqrt{n}$","$s \\cdot n$"],"correct":2,"explanation":"Povprečje je manj razpršeno od posameznih meritev; njegov standardni odmik je $s/\\sqrt{n}$.","wrong":{"Standardni odmik posameznih meritev s":"$s$ opiše raztros posamezne meritve; za povprečje delimo z $\\sqrt{n}$."}},{"id":"i0fa4e68fbb","q":"V certifikatu piše U = 0,12 °C (k = 2). Kolikšna je standardna negotovost etalona?","options":["0,12 °C","0,24 °C","0,06 °C","0,069 °C"],"correct":2,"explanation":"$u = U/k = 0{,}12/2 = 0{,}06$ °C (normalna porazdelitev).","wrong":{"0,069 °C":"Deljenje s $\\sqrt{3}$ velja za pravokotno porazdelitev z mejami $\\pm a$, ne za razširjeno negotovost s podanim $k$."}},{"id":"i03d98885c8","q":"Kateri porazdelitvi pripišemo prispevek, za katerega poznamo samo meje ±a in nimamo razloga, da bi bila katera vrednost bolj verjetna?","options":["Trikotni","Studentovi","Normalni","Pravokotni"],"correct":3,"explanation":"Pravokotna porazdelitev, $u = a/\\sqrt{3}$. Tako obravnavamo ločljivost, razred točnosti, temperaturni vpliv ali lezenje."},{"id":"id79bbd8746","q":"Kaj pove koeficient občutljivosti pri posredno merjeni veličini?","options":["Koliko ponovitev potrebujemo za to vhodno veličino","Kolikšen faktor razširitve izberemo za rezultat","Kako se rezultat spremeni ob spremembi vhodne veličine","Kolikšna je ločljivost merila za to vhodno veličino"],"correct":2,"explanation":"$c_i = \\partial f/\\partial x_i$ je naklon modela glede na vhod; z njim negotovost vhoda pretvorimo v enote rezultata: $u_i(y) = |c_i|\\,u(x_i)$."},{"id":"id551f2a6df","q":"Kako združimo med seboj neodvisne prispevke k sestavljeni standardni negotovosti?","options":["Upoštevamo samo največji prispevek","Seštejemo kvadrate in korenimo","Prispevke med seboj pomnožimo","Prispevke preprosto seštejemo"],"correct":1,"explanation":"$u_c = \\sqrt{\\sum u_i^2}$. Navadna vsota bi precenila negotovost, ker se neodvisni vplivi ne seštejejo vedno v isto smer."},{"id":"i624e65dc6c","q":"Rezultat je $y = x_1^2 \\cdot x_2$. Kako relativna negotovost $x_1$ vpliva na relativno negotovost $y$?","options":["Z enako težo kot pri $x_2$","Z dvojno težo (potenca 2)","S polovično težo","Sploh ne vpliva"],"correct":1,"explanation":"Pri produktu potenc je $u(y)/y = \\sqrt{(2\\,u(x_1)/x_1)^2 + (u(x_2)/x_2)^2}$; potenca pomnoži relativni prispevek."},{"id":"ie6f670bd41","q":"Kolikšna je verjetnost pokritja pri k = 2 in normalni porazdelitvi?","options":["95,45 %","99,73 %","68,27 %","90,00 %"],"correct":0,"explanation":"k = 1 da 68,27 %, k = 2 da 95,45 % in k = 3 da 99,73 %."},{"id":"ic8b6bac0f5","q":"Kdaj namesto k = 2 uporabimo večji faktor iz Studentove porazdelitve?","options":["Kadar je prikaz merila digitalen","Kadar prevladuje tip A iz malo ponovitev","Kadar je negotovost zelo majhna","Vedno, kadar merimo temperaturo"],"correct":1,"explanation":"Iz malo ponovitev je ocena standardnega odmika negotova, zato je interval za isto verjetnost širši. Pri velikem številu prostostnih stopenj gre t proti 2."},{"id":"i9eae81be74","q":"Izraz $t \\cdot s/\\sqrt{n}$ (npr. pri 95 %) je:","options":["sistematični pogrešek","standardna negotovost","razširjena negotovost","ločljivost"],"correct":2,"explanation":"Faktor $t$ ima vlogo faktorja razširitve, zato je rezultat razširjena negotovost. Standardna negotovost povprečja je $s/\\sqrt{n}$ (k = 1)."},{"id":"ida519959fc","q":"Kateri prispevek ni povezan z merilno opremo, temveč z merjencem?","options":["Ločljivost prikaza merila pri odčitavanju","Negotovost umerjanja merila iz certifikata","Lezenje merila od zadnjega umerjanja","Nehomogenost merjenca, npr. različen premer gredi"],"correct":3,"explanation":"Nepopolna definicija merjene veličine je pogost vir negotovosti: »premer gredi« je odvisen od mesta merjenja, če gred ni idealno valjasta."},{"id":"i29a15a2836","q":"Kaj vsebuje proračun negotovosti?","options":["Tabelo virov s porazdelitvami, $u(x_i)$, $c_i$ in prispevki","Seznam merilcev, ki so sodelovali pri meritvi","Ceno umerjanja in rok za naslednje umerjanje","Samo končni rezultat z razširjeno negotovostjo"],"correct":0,"explanation":"Tabela pokaže, kateri vir prevladuje, in omogoči, da izboljšamo prav tistega."},{"id":"i3aeb68e194","type":"match","q":"Poveži podatek s standardno negotovostjo, ki iz njega sledi.","pairs":[{"term":"Certifikat: U s faktorjem k","def":"U/k"},{"term":"Meje ±a, vse vrednosti enako verjetne","def":"a/√3"},{"term":"Meje ±a, sredina bolj verjetna","def":"a/√6"},{"term":"n ponovitev s standardnim odmikom s","def":"s/√n"}],"explanation":"Prvi trije so metoda B (iz informacij), zadnji je metoda A (iz ponovitev)."}]},{"id":"fs-meritve-piezo","name":"Piezoelektrična merilna zaznavala","questions":[{"id":"i72ef1bfc32","q":"Kaj je neposredni piezoelektrični učinek?","options":["Magnetno polje v kristalu inducira napetost","Električna napetost povzroči deformacijo kristala","Mehanska obremenitev povzroči ločitev naboja","Sprememba temperature spremeni upornost kristala"],"correct":2,"explanation":"Neposredni učinek izkoriščajo zaznavala sile, tlaka in pospeška. Obratni učinek (napetost → deformacija) izkoriščajo aktuatorji in izvori ultrazvoka."},{"id":"i8a5c267a8b","q":"Kje se uporablja obratni piezoelektrični učinek?","options":["V uporovnem lističu na nosilcu","V nabojnem ojačevalniku za pospeškomere","V aktuatorju za fino pozicioniranje","V termoparu za merjenje temperature"],"correct":2,"explanation":"Napetost na piezoelementu povzroči majhen, a zelo natančen pomik, ki ga uporabljajo pozicionirniki in vzbujevalniki ultrazvoka."},{"id":"iebe2ace65c","q":"Kako je naboj piezoelementa odvisen od sile?","options":["Naboj je neodvisen od sile","Sorazmerno, q = d·F","Kvadratno","Obratno sorazmerno"],"correct":1,"explanation":"Učinek je linearen: $q = d \\cdot F$, kjer je $d$ piezoelektrični koeficient (za kremen okoli 2,3 pC/N)."},{"id":"i3640d07446","q":"Kaj je prednost kremena pred piezokeramiko?","options":["Večja piezoelektrična občutljivost","Nižja cena in lažja izdelava","Boljša časovna in temperaturna stabilnost","Za delovanje ne potrebuje elektrod"],"correct":2,"explanation":"Kremen je manj občutljiv, a zelo stabilen, zato ga izberemo za merilnike sile in tlaka visoke točnosti. Keramika ima veliko večjo občutljivost."},{"id":"i4f842bc5d5","q":"Zakaj pri zaznavalu sile z vzdolžnim učinkom zložimo več ploščic?","options":["Da vpliv temperature na naboj povsem izgine","Da zaznavalo lahko meri tudi stalno silo","Da zmanjšamo togost in povečamo pomik zaznavala","Da se naboji vzporedno vezanih ploščic seštejejo"],"correct":3,"explanation":"$K_f = n\\, d_{xx}$: vsaka ploščica prispeva enak naboj, elektrode pa so vezane vzporedno."},{"id":"if6f1b04e82","q":"S čim povečamo občutljivost elementa s prečnim piezoelektričnim učinkom?","options":["Z višjo napajalno napetostjo","Z višjo delovno temperaturo","Z razmerjem dimenzij ploščice b/a","S številom elektrod na ploščici"],"correct":2,"explanation":"$K_f = (b/a)\\,d_{xy}$: daljša in tanjša ploščica da več naboja pri isti sili."},{"id":"id208a47423","q":"Kaj se zgodi, če pospeškomeru povečamo seizmično maso?","options":["Občutljivost pade, lastna frekvenca se poveča","Občutljivost in lastna frekvenca ostaneta enaki","Občutljivost in lastna frekvenca se povečata","Občutljivost se poveča, lastna frekvenca pade"],"correct":3,"explanation":"$K_{zaz} = m K_f$ raste z maso, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$ pa pada. Izbira pospeškomera je kompromis med občutljivostjo in frekvenčnim obsegom."},{"id":"i3cf24ffe93","q":"Do katere frekvence je piezoelektrični pospeškomer uporaben, če dovolimo 5 % amplitudni pogrešek?","options":["Do približno 0,22 lastne frekvence","Do približno 0,54 lastne frekvence","Do 2-kratnika lastne frekvence","Do lastne frekvence"],"correct":0,"explanation":"Pospeškomer je malo dušen sistem 2. reda; razmerje amplitud se pri 0,22 f0 poveča za približno 5 %. Za 1 % je meja 0,10 f0, za 3 dB pa 0,54 f0."},{"id":"ic3debcdc61","q":"Zakaj piezoelektrično zaznavalo ni primerno za merjenje stalne sile?","options":["Ker ga je treba napajati z izmenično napetostjo","Ker naboj zaradi končne upornosti počasi odteka","Ker je zaznavalo za stalno silo preveč togo","Ker ima zaznavalo prenizko lastno frekvenco"],"correct":1,"explanation":"Ločeni naboj se prazni skozi upornost zaznavala, kabla in ojačevalnika. Spodnjo mejno frekvenco določa časovna konstanta $RC$."},{"id":"i2911d2e372","q":"Kaj naredi nabojni ojačevalnik?","options":["Ojača tok, ki teče iz zaznavala","Napaja pospeškomer s stalno napetostjo","Iz signala odstrani visoke frekvence","Naboj pretvori v napetost, $u = q/C$"],"correct":3,"explanation":"$u = q/C$, $K_{no} = 1/C$. Izhod ni odvisen od kapacitivnosti kabla, kar je glavna prednost pred navadnim napetostnim ojačevalnikom."},{"id":"ibfdb50f239","q":"Kako izračunamo občutljivost verige pospeškomer + nabojni ojačevalnik?","options":["Kot vsoto obeh občutljivosti","Kot produkt obeh občutljivosti","Kot razmerje obeh občutljivosti","Upoštevamo le občutljivost ojačevalnika"],"correct":1,"explanation":"$K = K_{zaz} \\cdot K_{no}$, npr. pC/(m/s²) · mV/pC = mV/(m/s²)."},{"id":"i7f151e6c0e","q":"Kateri način pritrditve pospeškomera ohrani najvišjo uporabno frekvenco?","options":["Privijačenje na gladko ravno površino","Pritrditev s tanko plastjo voska","Ročna sonda, pritisnjena na površino","Magnetni podstavek na jekleni površini"],"correct":0,"explanation":"Toga povezava ne zniža resonance sklopa pospeškomer-podlaga. Magnet, vosek in posebej ročna sonda vnesejo mehkejšo vez in nižjo resonanco."},{"id":"ib5be1b55a6","q":"Kaj je triboelektrični šum pri piezoelektričnih meritvah?","options":["Šum zaradi magnetnega polja motorjev","Šum zaradi trenja v kablu, ki se premika","Šum zaradi kvantizacije v pretvorniku","Šum zaradi bližine omrežne napeljave"],"correct":1,"explanation":"Ker so naboji majhni, že trenje med izolacijo in oklopom premikajočega kabla ustvari motilni naboj. Kabel zato pritrdimo in uporabimo nizkošumne kable."},{"id":"ief3735a004","q":"Kaj pomeni oznaka IEPE pri pospeškomeru?","options":["Primernost za merjenje stalnega pospeška","Nabojni izhod, ki potrebuje zunanji ojačevalnik","Vgrajena elektronika, napetostni izhod, napajanje s tokom","Kremenov element brez elektronike v ohišju"],"correct":2,"explanation":"Vgrajeni ojačevalnik pretvori naboj v napetost že v ohišju, zato zadošča navaden kabel; merilna kartica zagotovi stalni napajalni tok."},{"id":"icaf3e51fa0","type":"match","q":"Poveži izraz z opisom.","pairs":[{"term":"Neposredni učinek","def":"Sila povzroči naboj"},{"term":"Obratni učinek","def":"Napetost povzroči deformacijo"},{"term":"Nabojni ojačevalnik","def":"Naboj pretvori v napetost, u = q/C"},{"term":"Seizmična masa","def":"Pospešek pretvori v silo na piezoelement"},{"term":"Časovna konstanta RC","def":"Določa spodnjo mejno frekvenco"}],"explanation":"Pospeškomer z nabojnim ojačevalnikom zajema celotno verigo: a → F = ma → q = K_f F → u = q/C."}]},{"id":"fs-meritve-uporovna","name":"Uporovna merilna zaznavala","questions":[{"id":"if2d27a6c73","q":"Na čem temelji uporovni merilni listič?","options":["Deformacija spremeni magnetno upornost pod lističem","Relativna sprememba upornosti je sorazmerna deformaciji","Deformacija ustvari naboj na površini lističa","Deformacija spremeni kapacitivnost med vodniki lističa"],"correct":1,"explanation":"$\\Delta R/R = K\\varepsilon$, kjer je $K$ faktor lističa."},{"id":"ib8572d1b70","q":"Zakaj je faktor kovinskega lističa približno 2?","options":["Ker prevladuje sprememba geometrije vodnika","Ker je kovina pri deformaciji piezoelektrična","Ker so vsi kovinski lističi izdelani iz zlata","Ker se specifična upornost kovine močno spremeni"],"correct":0,"explanation":"$K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$; pri $\\mu \\approx 0{,}3$ je geometrijski del približno 1,6, sprememba $\\rho$ doda še malo."},{"id":"ife62b62267","q":"Kaj je značilno za polprevodniške (piezouporovne) lističe v primerjavi s kovinskimi?","options":["Mnogo večji K, a večja temperaturna odvisnost","Ne potrebujejo mostiča, ker je izhod velik","Delujejo samo pri visokih temperaturah","Manjši faktor K in manjša temperaturna odvisnost"],"correct":0,"explanation":"Pri polprevodniku se zaradi deformacije močno spremeni specifična upornost, zato je K lahko 50 do 150."},{"id":"i1d3f9aa196","q":"Zakaj lističe vežemo v Wheatstonov mostič?","options":["Ker mostič odpravi potrebo po napajalni napetosti","Ker so spremembe upornosti majhne, mostič pa zazna razliko","Ker listič brez mostiča ne prevaja električnega toka","Ker mostič poveča lastno frekvenco nosilca z lističem"],"correct":1,"explanation":"Pri deformaciji 1000 µm/m se upornost 120 Ω spremeni le za približno 0,24 Ω. Mostič v ravnovesju da ničelni izhod, pri deformaciji pa napetost, sorazmerno spremembi."},{"id":"iab1a6851fd","q":"Kako vplivajo deformacije lističev v sosednjih vejah mostiča na izhod?","options":["Odštevajo se","Množijo se","Ne vplivajo","Seštevajo se"],"correct":0,"explanation":"$U_{izh} \\propto \\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4$: sosednji se odštevajo, nasprotni seštevajo."},{"id":"if21bf28617","q":"Kako s polmostičem kompenziramo vpliv temperature?","options":["Uporabimo daljši kabel do merilne kartice","Enako temperiran listič damo v sosednjo vejo","Drugi listič damo v nasprotno vejo mostiča","Povečamo napajalno napetost celotnega mostiča"],"correct":1,"explanation":"Temperatura spremeni oba lističa enako. V sosednjih vejah se taki spremembi izničita, deformacija pa ostane, če je drugi listič neobremenjen ali obremenjen nasprotno."},{"id":"i595b22e5c0","q":"Na upogibni nosilec namestimo listič zgoraj (nateg) in listič spodaj (tlak) v sosednji veji mostiča. Kaj dosežemo?","options":["Merimo samo osno silo, upogib se izniči","Izhod je nič, ker se deformaciji odštejeta","Dvojni izhod in kompenzacijo temperature","Polovični izhod, vpliv temperature pa ostane"],"correct":2,"explanation":"$\\varepsilon_1 - \\varepsilon_2 = \\varepsilon - (-\\varepsilon) = 2\\varepsilon$; enaka temperaturna sprememba obeh se odšteje."},{"id":"i78868686d9","q":"Na palico pri osni obremenitvi namestimo vzdolžni in prečni listič v sosednji veji. Kolikokrat je izhod večji kot pri enem vzdolžnem lističu?","options":["$(1 + \\mu)$-krat","$(1 - \\mu)$-krat","$\\mu$-krat","$2$-krat"],"correct":0,"explanation":"Prečna deformacija je $-\\mu\\varepsilon$, zato $\\varepsilon_1 - \\varepsilon_2 = \\varepsilon(1 + \\mu)$."},{"id":"iff14f10729","q":"Kaj povzroči previsoka napajalna napetost mostiča?","options":["Negativen faktor lističa K","Podvzorčenje izhodnega signala","Manjšo občutljivost mostiča","Samosegrevanje in lezenje ničle"],"correct":3,"explanation":"Večja napetost sicer poveča izhod, a moč na lističu ga segreje; slabo odvajanje toplote (plastična podlaga) povzroči lezenje."},{"id":"i2711467d12","q":"Zakaj ima piezouporovno zaznavalo tlaka štiri upore v polnem mostiču?","options":["Vsak upor meri tlak v drugi točki membrane","Dva sta v natezu, dva v tlaku: večji izhod in kompenzacija","En sam upor v siliciju ne prevaja električnega toka","Vsak upor potrebuje svoje ločeno napajanje"],"correct":1,"explanation":"Polni mostič da največji izhod in samodejno temperaturno kompenzacijo."},{"id":"i55667e0c0d","q":"Kako se upornost NTC termistorja spreminja s temperaturo?","options":["Pada, in to močno nelinearno","Ostane stalna","Narašča skokovito pri Curiejevi temperaturi","Narašča linearno"],"correct":0,"explanation":"NTC ima negativen temperaturni koeficient in veliko občutljivost. PTC upornost s temperaturo povečuje."},{"id":"i7ff9b52f03","q":"Zakaj pri natančnem merjenju s Pt100 uporabimo štirižilno vezavo?","options":["Da zmanjšamo samosegrevanje zaznavala","Da upornost vodnikov ne vpliva na meritev","Da povečamo občutljivost zaznavala","Ker Pt100 z dvema žilama ne deluje"],"correct":1,"explanation":"Dve žili vodita tok, drugi dve merita napetost neposredno na zaznavalu, skozi kateri teče zanemarljiv tok."},{"id":"i2cfcc1c660","q":"Kaj določa enačba Callendar-van Dusen za Pt100?","options":["Odvisnost upornosti od temperature","Odvisnost naboja od delujoče sile","Odvisnost induktivnosti od reže","Odvisnost faktorja lističa od deformacije"],"correct":0,"explanation":"$R(T) = R_0(1 + AT + BT^2)$ nad 0 °C, z $A = 3{,}9083\\cdot10^{-3}$ °C⁻¹ in $B = -5{,}775\\cdot10^{-7}$ °C⁻²."},{"id":"id5db68920b","q":"Kaj povzroči končna notranja upornost merilnika pri potenciometričnem zaznavalu pomika?","options":["Histerezo zaradi trenja drsnika","Podvzorčenje pri hitrih pomikih","Nelinearnost, ker obremeni delilnik napetosti","Večjo ločljivost zaradi manjšega toka"],"correct":2,"explanation":"Merilnik je vzporeden delu potenciometra in zmanjša napetost; vpliv je odvisen od položaja drsnika. Upornost merilnika naj bo mnogo večja od upornosti potenciometra."},{"id":"i2162b37c8e","type":"match","q":"Poveži vezavo lističev z izhodom mostiča (upogib, enaka velikost deformacije).","pairs":[{"term":"En aktivni listič","def":"$U_{nap}K\\varepsilon/4$"},{"term":"Dva lističa ± v sosednjih vejah","def":"$U_{nap}K\\varepsilon/2$"},{"term":"Štirje lističi ± v polnem mostiču","def":"$U_{nap}K\\varepsilon$"},{"term":"Dva enaka lističa v sosednjih vejah","def":"Izhod nič"}],"explanation":"Vsak dodaten aktivni listič s pravim predznakom prispeva četrtino. Enaki deformaciji v sosednjih vejah se odštejeta."}]},{"id":"fs-meritve-k2-rac","name":"Računske naloge: 2. kolokvij","calc":true,"questions":[{"id":"ia2441cf22e","q":"Valjasto bakreno tipalo premera 3 mm (konci so zanemarljivi) je v vodi s toplotno prestopnostjo 450 W/(m² K). Gostota bakra je 8900 kg/m³, specifična toplota 385 J/(kg K). Kolikšna je časovna konstanta?","options":["5,71 s","3,81 s","11,4 s","2,86 s"],"correct":0,"explanation":"Za dolg valj je $V/A = (\\pi d^2 L/4)/(\\pi d L) = d/4$. $\\tau = \\rho c_p d/(4\\alpha) = 8900 \\cdot 385 \\cdot 0{,}003/(4 \\cdot 450) = 5{,}71$ s.","wrong":{"3,81 s":"To bi veljalo za kroglo ($V/A = d/6$), ne za valj.","2,86 s":"Za valj je $V/A = d/4$, ne $d/8$."}},{"id":"ia7dfaacd0b","q":"Peč se segreva enakomerno s hitrostjo 6 °C/min. Termoelement v njej ima časovno konstanto 20 s. Za koliko kazanje v ustaljenem stanju zaostaja za pravo temperaturo?","options":["0,33 °C","2,0 °C","120 °C","6,0 °C"],"correct":1,"explanation":"Pri rampi je zaostanek $r\\tau = (6/60)\\ \\text{°C/s} \\cdot 20\\ \\text{s} = 2{,}0$ °C.","wrong":{"120 °C":"Hitrost je treba pretvoriti v °C/s (0,1 °C/s)."}},{"id":"i203165e57d","q":"Tipalo 1. reda prestavimo iz okolice z 20 °C v kopel s 60 °C. Po 2 s kaže 50 °C. Koliko bo kazalo po 4 s?","options":["57,5 °C","54,6 °C","42,5 °C","55,0 °C"],"correct":0,"explanation":"Po 2 s je preostanek $e^{-2/\\tau} = (60 - 50)/40 = 0{,}25$. Po 4 s je $e^{-4/\\tau} = 0{,}25^2 = 0{,}0625$, zato kazanje $60 - 40 \\cdot 0{,}0625 = 57{,}5$ °C. ($\\tau = 2/\\ln 4 = 1{,}44$ s.)","wrong":{"54,6 °C":"To bi veljalo za $\\tau = 2$ s; iz podatkov pa sledi $\\tau = 1{,}44$ s.","42,5 °C":"Kvadrirati je treba preostanek (0,25), ne doseženi delež (0,75).","55,0 °C":"Preostanek se v vsakih 2 s zmanjša na četrtino, ne na polovico."}},{"id":"idd458e242a","q":"Tipalo s časovno konstanto 0,8 s meri temperaturo, ki sinusno niha s periodo 20 s. Kolikšen je relativni amplitudni pogrešek?","options":["−4,0 %","−0,08 %","−24 %","−3,0 %"],"correct":3,"explanation":"$\\omega = 2\\pi/20 = 0{,}314$ s⁻¹, $\\omega\\tau = 0{,}251$. $A_i/(KA_v) = 1/\\sqrt{1 + 0{,}0632} = 0{,}970$, pogrešek $-3{,}0$ %.","wrong":{"−0,08 %":"Uporabiti je treba krožno frekvenco $\\omega = 2\\pi/T$, ne $f = 1/T$."}},{"id":"i75f330e2ba","q":"Sistem 1. reda ima lomno frekvenco 5 Hz. Kolikšen je fazni zaostanek izhoda pri 12 Hz?","options":["45°","22,6°","67,4°","90°"],"correct":2,"explanation":"$\\Delta\\varphi = -\\arctan(\\omega\\tau) = -\\arctan(f/f_l) = -\\arctan(2{,}4) = -67{,}4^\\circ$.","wrong":{"22,6°":"To je $\\arctan(5/12)$; razmerje je $f/f_l$."}},{"id":"ie285f89e4b","q":"Model zaznavala: masa 0,05 kg, togost 2·10⁵ N/m, dušenje 12 N s/m. Kolikšen je dušilni razmernik?","options":["0,06","0,0012","0,6","0,12"],"correct":0,"explanation":"$\\zeta = c/(2\\sqrt{km}) = 12/(2\\sqrt{2\\cdot10^5 \\cdot 0{,}05}) = 12/200 = 0{,}06$. Lastna frekvenca je $f_0 = \\frac{1}{2\\pi}\\sqrt{4\\cdot10^6} = 318$ Hz."},{"id":"i6fffcb487b","q":"Sistem 2. reda ima dušilni razmernik 0,1. Kolikšen je amplitudni pogrešek pri frekvenci 0,4 lastne frekvence?","options":["+40 %","−16 %","+4,0 %","+18,5 %"],"correct":3,"explanation":"$A_i/(KA_v) = 1/\\sqrt{(1 - 0{,}16)^2 + (2 \\cdot 0{,}1 \\cdot 0{,}4)^2} = 1/\\sqrt{0{,}7056 + 0{,}0064} = 1{,}185$, torej $+18{,}5$ %."},{"id":"i3e4e434db3","q":"Pretok vode izmerimo šestkrat: 12,46; 12,51; 12,43; 12,49; 12,47; 12,52 L/min. Kolikšna je standardna negotovost tipa A povprečja?","options":["0,0056 L/min","0,030 L/min","0,033 L/min","0,014 L/min"],"correct":3,"explanation":"$\\bar q = 12{,}48$ L/min, $s = 0{,}0335$ L/min, $u_A = s/\\sqrt{6} = 0{,}014$ L/min.","wrong":{"0,033 L/min":"To je standardni odmik posamezne meritve; za povprečje delimo z $\\sqrt{6}$.","0,030 L/min":"Pri vzorčnem standardnem odmiku delimo z $n - 1 = 5$, ne s 6."}},{"id":"iedbb926029","q":"Tlačni pretvornik razreda točnosti 0,2 ima območje 0–400 bar. Kolikšna je standardna negotovost, ki jo pripišemo razredu točnosti?","options":["0,40 bar","0,23 bar","0,80 bar","0,46 bar"],"correct":3,"explanation":"Mejni pogrešek $a = 0{,}002 \\cdot 400 = 0{,}8$ bar, pravokotna porazdelitev: $u = 0{,}8/\\sqrt{3} = 0{,}46$ bar.","wrong":{"0,80 bar":"To je mejni pogrešek, ne standardna negotovost.","0,23 bar":"Meje so $\\pm 0{,}8$ bar, deliti je treba $a$ s $\\sqrt{3}$, ne $a/2$."}},{"id":"i5d8d64d456","q":"Pri merjenju temperature imamo tri neodvisne prispevke: negotovost umerjanja termometra U = 0,10 °C (k = 2), ločljivost prikaza 0,1 °C in standardno negotovost ponovitev 0,04 °C. Kolikšna je razširjena negotovost (k = 2)?","options":["0,14 °C","0,07 °C","0,24 °C","0,19 °C"],"correct":0,"explanation":"$u_1 = 0{,}10/2 = 0{,}05$; $u_2 = 0{,}05/\\sqrt{3} = 0{,}029$; $u_3 = 0{,}04$. $u_c = \\sqrt{0{,}0025 + 0{,}00083 + 0{,}0016} = 0{,}070$ °C, $U = 0{,}14$ °C.","wrong":{"0,07 °C":"To je sestavljena standardna negotovost; razširjena je $2u_c$.","0,24 °C":"Prispevkov ne seštevamo linearno, temveč kvadratno."}},{"id":"i4b7f973968","q":"Kinetična energija vozička je E = ½mv², z m = 2,40 kg (u = 0,01 kg) in v = 3,50 m/s (u = 0,02 m/s). Kolikšna je sestavljena standardna negotovost E?","options":["0,18 J","0,10 J","0,08 J","0,23 J"],"correct":0,"explanation":"$E = 14{,}7$ J. Relativno: $\\sqrt{(0{,}01/2{,}40)^2 + (2 \\cdot 0{,}02/3{,}50)^2} = 0{,}0122$, $u_c(E) = 0{,}18$ J.","wrong":{"0,10 J":"Hitrost nastopa s potenco 2, zato njen relativni prispevek pomnožimo z 2."}},{"id":"i419ec63db6","q":"Silo izmerimo 5-krat; standardni odmik izmerkov je 0,8 N. Za 95,45 % pokritje uporabimo Studentov faktor 2,87 (4 prostostne stopnje). Kolikšna je razširjena negotovost povprečja?","options":["1,0 N","0,72 N","0,46 N","2,3 N"],"correct":0,"explanation":"$u_A = 0{,}8/\\sqrt{5} = 0{,}358$ N, $U = 2{,}87 \\cdot 0{,}358 = 1{,}0$ N.","wrong":{"0,72 N":"Uporabljen je k = 2 namesto Studentovega faktorja 2,87.","2,3 N":"Faktor je treba pomnožiti s standardnim odmikom povprečja, ne posamezne meritve."}},{"id":"i5ef97c2362","q":"Povprečje 9 meritev ima standardno negotovost tipa A 0,020 mm. Kolikšna bi bila pri istem merilu in postopku, če bi izvedli samo 4 meritve?","options":["0,013 mm","0,060 mm","0,030 mm","0,045 mm"],"correct":2,"explanation":"Standardni odmik posamezne meritve je $s = u_A\\sqrt{n} = 0{,}020 \\cdot 3 = 0{,}060$ mm. Pri 4 meritvah: $u_A = 0{,}060/\\sqrt{4} = 0{,}030$ mm.","wrong":{"0,045 mm":"Negotovost povprečja se spreminja z $1/\\sqrt{n}$, ne z $1/n$.","0,013 mm":"Z manj meritvami negotovost povprečja naraste, ne pade.","0,060 mm":"To je standardni odmik posamezne meritve, ne negotovost povprečja."}},{"id":"ie6dc39650b","q":"Najmanj koliko kremenovih ploščic (2,3 pC/N, vzdolžni učinek, električno vzporedno) potrebujemo, da sila 200 N ustvari vsaj 2500 pC?","options":["11","3","5","6"],"correct":3,"explanation":"Ena ploščica da $2{,}3 \\cdot 200 = 460$ pC. $2500/460 = 5{,}4$, torej 6 ploščic.","wrong":{"5":"Pet ploščic da 2300 pC, kar je premalo; zaokrožiti je treba navzgor."}},{"id":"if082fe6e59","q":"Ploščica s prečnim piezoelektričnim učinkom ima razmerje dimenzij b = 12 mm, a = 1,5 mm, koeficient 2,3 pC/N. Kolikšna je občutljivost?","options":["27,6 pC/N","18,4 pC/N","2,3 pC/N","0,29 pC/N"],"correct":1,"explanation":"$K_f = (b/a)\\,d_{xy} = (12/1{,}5) \\cdot 2{,}3 = 18{,}4$ pC/N.","wrong":{"0,29 pC/N":"Razmerje je $b/a$, ne $a/b$."}},{"id":"i30baa3a794","q":"Pospeškomer ima seizmično maso 0,01 kg in togost elementa 4·10⁸ N/m. Do katere frekvence ga lahko uporabljamo, če dovolimo 5 % amplitudni pogrešek?","options":["31,8 kHz","7,0 kHz","3,2 kHz","17,2 kHz"],"correct":1,"explanation":"$f_0 = \\frac{1}{2\\pi}\\sqrt{4\\cdot10^8/0{,}01} = 31{,}8$ kHz. Meja za 5 %: $0{,}22 f_0 = 7{,}0$ kHz.","wrong":{"3,2 kHz":"To je meja za 1 % pogrešek ($0{,}10 f_0$).","17,2 kHz":"To je meja za 3 dB ($0{,}54 f_0$)."}},{"id":"i0690eb0e41","q":"Pospeškomer ima občutljivost 2,5 pC/(m/s²). Kolikšna mora biti kapacitivnost v povratni vezavi nabojnega ojačevalnika, da bo občutljivost verige 10 mV/(m/s²)?","options":["4 pF","25 pF","250 pF","2,5 nF"],"correct":2,"explanation":"Potrebujemo $K_{no} = 10/2{,}5 = 4$ mV/pC $= 4\\cdot10^9$ V/C. $C = 1/K_{no} = 2{,}5\\cdot10^{-10}$ F $= 250$ pF.","wrong":{"25 pF":"Pozor na enote: 4 mV/pC je $4\\cdot10^{9}$ V/C."}},{"id":"i80c979349e","q":"Nabojni ojačevalnik ima v povratni vezavi kondenzator 1 nF in vzporedni upor 10 GΩ. Kolikšna je spodnja mejna frekvenca?","options":["10 Hz","1,6 Hz","0,016 Hz","0,1 Hz"],"correct":2,"explanation":"$\\tau = RC = 10^{10} \\cdot 10^{-9} = 10$ s, $f_s = 1/(2\\pi\\tau) = 0{,}016$ Hz.","wrong":{"0,1 Hz":"To je $1/\\tau$ v s⁻¹; frekvenca je $1/(2\\pi\\tau)$."}},{"id":"i7dabce960d","q":"Listič 120 Ω s faktorjem 2,08 se pri obremenitvi spremeni za 0,150 Ω. Kolikšna je deformacija?","options":["0,6 µm/m","601 µm/m","1250 µm/m","312 µm/m"],"correct":1,"explanation":"$\\varepsilon = \\Delta R/(RK) = 0{,}150/(120 \\cdot 2{,}08) = 6{,}01\\cdot10^{-4} = 601$ µm/m."},{"id":"i1de6270af7","q":"En aktivni listič (K = 2,1) v četrtinskem mostiču, napajanje 5 V, zazna tlačno deformacijo −350 µm/m. Kolikšna je izhodna napetost?","options":["−0,92 mV","−1,84 mV","−3,68 mV","+0,92 mV"],"correct":0,"explanation":"$U_{izh} = \\frac{U_{nap}K}{4}\\varepsilon = \\frac{5 \\cdot 2{,}1}{4}(-3{,}5\\cdot10^{-4}) = -0{,}92$ mV.","wrong":{"−1,84 mV":"Z enim aktivnim lističem je faktor 1/4, ne 1/2."}},{"id":"ie7078cbadc","q":"Cev z zunanjim premerom 40 mm in notranjim 32 mm je tlačno obremenjena s 60 kN (E = 210 GPa, Poissonovo število 0,3). Polni mostič ima dva vzdolžna in dva prečna lističa (K = 2,0), napajanje 10 V. Kolikšna je velikost izhodne napetosti?","options":["4,11 mV","12,6 mV","6,32 mV","8,21 mV"],"correct":3,"explanation":"$A = \\frac{\\pi}{4}(40^2 - 32^2) = 452{,}4$ mm², $\\varepsilon = F/(AE) = 6{,}32\\cdot10^{-4}$. $|U_{izh}| = \\frac{U_{nap}K}{2}(1 + \\mu)\\varepsilon = 10 \\cdot 1{,}3 \\cdot 6{,}32\\cdot10^{-4} = 8{,}21$ mV.","wrong":{"6,32 mV":"To je izhod samo dveh vzdolžnih lističev ($U_{nap}K\\varepsilon/2$); prečna lističa dodata še faktor $(1 + \\mu)$.","4,11 mV":"Pri štirih aktivnih lističih je faktor $U K/2 \\cdot (1+\\mu)$, ne $U K/4 \\cdot (1+\\mu)$."}},{"id":"ie716f025c3","q":"V aluminijasti palici (E = 70 GPa, Poissonovo število 0,33) je osna natezna napetost 150 MPa. Vzdolžni in prečni listič (K = 2,0) sta v sosednjih vejah polmostiča, napajanje 8 V. Kolikšen je izhod?","options":["22,8 mV","8,57 mV","11,4 mV","5,74 mV"],"correct":2,"explanation":"$\\varepsilon = 150/70\\,000 = 2{,}14\\cdot10^{-3}$. $U_{izh} = \\frac{8 \\cdot 2{,}0}{4}(1 + 0{,}33)\\cdot 2{,}14\\cdot10^{-3} = 11{,}4$ mV.","wrong":{"5,74 mV":"Prečni listič ima deformacijo nasprotnega predznaka, zato se v sosednji veji prispevka seštejeta (1 + μ), ne odštejeta (1 − μ).","8,57 mV":"To je izhod samo vzdolžnega lističa brez prečnega."}},{"id":"i2145fadd83","q":"Pt100 ($R_0 = 100$ Ω, $A = 3{,}9083\\cdot10^{-3}$ °C⁻¹, $B = -5{,}775\\cdot10^{-7}$ °C⁻²) ima upornost 127,08 Ω. Kolikšna je temperatura?","options":["69,3 °C","70,0 °C","67,7 °C","72,1 °C"],"correct":1,"explanation":"Rešimo $1 + AT + BT^2 = 1{,}2708$: $T = \\frac{-A + \\sqrt{A^2 - 4B(-0{,}2708)}}{2B} = 70{,}0$ °C.","wrong":{"69,3 °C":"To je linearni približek $0{,}2708/A$, ki zanemari člen $BT^2$."}},{"id":"i29e0c6b8f4","q":"Pt100 pri približno 100 °C priključimo dvožilno; skupna upornost obeh vodnikov je 1,2 Ω. Za koliko je zaradi tega izmerjena temperatura previsoka?","options":["3,2 °C","0,32 °C","12 °C","1,2 °C"],"correct":0,"explanation":"Občutljivost pri 100 °C: $dR/dT = R_0(A + 2BT) = 0{,}379$ Ω/°C. Pogrešek: $1{,}2/0{,}379 = 3{,}2$ °C."}]},{"id":"fs-meritve-induktivna","name":"Induktivna in kapacitivna zaznavala","questions":[{"id":"i5bbb7552a6","q":"Kako je induktivnost tuljave odvisna od magnetne upornosti magnetnega kroga?","options":["Od nje ni odvisna","Je sorazmerna z njo","Je obratno sorazmerna z njo","Narašča s kvadratom"],"correct":2,"explanation":"$L = n^2/R_m$: večja magnetna upornost (npr. širša zračna reža) pomeni manjšo induktivnost."},{"id":"i1a76b3c9d7","q":"Zakaj ima zračna reža velik vpliv na induktivnost?","options":["Ker zrak v reži prevaja električni tok","Ker reža poveča število ovojev tuljave","Ker zrak magnetnega polja sploh ne prepušča","Ker je $\\mu_r$ zraka okoli 1, železa pa več tisoč"],"correct":3,"explanation":"Že ozka reža ima zato magnetno upornost, primerljivo ali večjo od celotnega železnega dela kroga."},{"id":"i568daa80a1","q":"Kakšna je značilnica induktivnega zaznavala z zračno režo?","options":["Kvadratno naraščajoča z režo","Linearna v vsem merilnem območju","Nelinearna, občutljivost pada z režo","Stalna, induktivnost se ne spreminja"],"correct":2,"explanation":"Največja občutljivost je pri majhni reži, zato je primerno za majhne pomike. Diferencialna izvedba izboljša linearnost."},{"id":"i8575839512","q":"Kaj izboljša diferencialna izvedba induktivnega zaznavala z dvema tuljavama?","options":["Linearnost in občutljivost ter kompenzacijo motenj","Zmanjša porabo energije zaznavala skoraj na nič","Omogoči zaznavanje nekovinskih predmetov","Poveča merilno območje na nekaj metrov"],"correct":0,"explanation":"Pomik eno režo poveča, drugo zmanjša; razlika induktivnosti je bolj linearna, skupni vplivi (temperatura) pa se odštejejo."},{"id":"iaef8fd3f1e","q":"Kako deluje induktivno stikalo (zaznavalo bližine)?","options":["Predmet odbije svetlobo nazaj v sprejemnik","Predmet spremeni kapacitivnost med elektrodama","Predmet ob dotiku ustvari termonapetost","Vrtinčni tokovi v kovini zadušijo oscilator"],"correct":3,"explanation":"Zato zaznava le električno prevodne predmete, brez dotika in brez obrabe."},{"id":"i12296aa6d0","q":"Kaj sestavlja LVDT?","options":["Piezoelektrični kristal in seizmična masa","Primar, dva protitaktna sekundarja in premično jedro","Ena tuljava z nastavljivo zračno režo in magnet","Dve kondenzatorski plošči in vzmet"],"correct":1,"explanation":"Jedro spreminja sklop med primarjem in sekundarjema; v sredinskem položaju je izhod nič."},{"id":"iccd80224fb","q":"Zakaj potrebuje LVDT fazno občutljivi demodulator?","options":["Ker demodulator napaja primarno tuljavo","Amplituda pove velikost pomika, faza pa smer","Ker LVDT z izmenično napetostjo ne deluje","Ker brez njega izhod raste s kvadratom pomika"],"correct":1,"explanation":"Na obeh straneh sredine je amplituda enaka za enak odmik, faza pa se obrne za 180°. Demodulator da enosmerni signal s predznakom."},{"id":"ie121e1aff6","q":"Kaj je prednost LVDT pred zaznavalom z režo?","options":["Manjša cena in enostavnejša elektronika","Zaznavanje nekovinskih predmetov","Delovanje brez kakršnega koli napajanja","Večje merilno območje in boljša linearnost"],"correct":3,"explanation":"LVDT dosega območja do okoli 1000 mm z linearnostjo pod 0,5 % MR, zaznavalo z režo pa le nekaj deset mm z nelinearnostjo 1–10 % MR."},{"id":"i2ab3f29479","q":"Katero veličino neposredno meri indukcijsko (elektrodinamično) zaznavalo?","options":["Silo","Pomik","Hitrost","Pospešek"],"correct":2,"explanation":"Inducirana napetost $u = Blv$ je sorazmerna hitrosti gibanja vodnika v magnetnem polju."},{"id":"i755fd82036","q":"Kateri parameter kondenzatorja mora spreminjati merjena veličina, da je značilnica kapacitivnega zaznavala linearna?","options":["Frekvenco napajalne napetosti","Debelino kovinskih plošč","Razdaljo med ploščama","Prekrivno površino plošč"],"correct":3,"explanation":"$C = \\varepsilon_0\\varepsilon_r A/d$: linearno v $A$ in $\\varepsilon_r$, obratno sorazmerno z $d$."},{"id":"if76044c997","q":"Kako deluje kapacitivni merilnik nivoja vode?","options":["Voda z veliko $\\varepsilon_r$ poveča kapacitivnost","Voda zmanjša površino potopljenih elektrod","Voda na elektrodah ustvari električni naboj","Voda spremeni magnetno upornost med elektrodama"],"correct":0,"explanation":"Relativna dielektričnost vode je okoli 80, zraka približno 1; delež elektrode v vodi določa skupno kapacitivnost."},{"id":"i391403a5df","q":"Zakaj so pri kapacitivnih zaznavalih kabli in okolica posebej moteči?","options":["Ker so kapacitivnosti majhne, podobne kot pri kablih","Ker kapacitivna zaznavala potrebujejo velik tok","Ker so zelo občutljiva na magnetno polje okolice","Ker delujejo pravilno samo v vakuumu"],"correct":0,"explanation":"Pomagajo oklopljeni kabli, zaščitna elektroda in elektronika neposredno ob zaznavalu."},{"id":"ibb5df74c16","q":"Kaj zazna kapacitivno stikalo, česar induktivno ne zazna?","options":["Nekovinske predmete (plastiko, tekočino)","Samo jeklene predmete z veliko maso","Samo trajne magnete v bližini","Nič, obe stikali zaznata isto"],"correct":0,"explanation":"Kapacitivno stikalo reagira na spremembo dielektričnosti v okolici elektrode, induktivno pa le na prevodne materiale."},{"id":"i12f803e868","type":"match","q":"Poveži zaznavalo s fizikalnim principom.","pairs":[{"term":"Zaznavalo z zračno režo","def":"Pomik spremeni magnetno upornost in induktivnost"},{"term":"LVDT","def":"Jedro spremeni sklop med primarno in sekundarnima tuljavama"},{"term":"Indukcijsko zaznavalo","def":"Gibanje vodnika v magnetnem polju inducira napetost"},{"term":"Induktivno stikalo","def":"Vrtinčni tokovi v kovini zadušijo oscilator"},{"term":"Kapacitivno zaznavalo","def":"Pomik ali dielektrik spremeni kapacitivnost"}],"explanation":"Le indukcijsko zaznavalo je aktivno; ostala potrebujejo izmenično napajanje ali oscilator."}]},{"id":"fs-meritve-izpit-rac","name":"Računske naloge: izpit","calc":true,"questions":[{"id":"ice12a8ba7c","q":"Za induktivno zaznavalo z režo velja $L = L_0/(1 + \\alpha x)$, kjer je $L_0 = 80$ mH in $\\alpha = 1{,}5$ mm⁻¹. Pri kateri reži pade induktivnost na 50 mH?","options":["0,25 mm","0,40 mm","0,60 mm","1,07 mm"],"correct":1,"explanation":"Iz $L_0/L = 1 + \\alpha x$ sledi $x = (L_0/L - 1)/\\alpha = (80/50 - 1)/1{,}5 = 0{,}6/1{,}5 = 0{,}40$ mm.","wrong":{"0,60 mm":"To je samo $L_0/L - 1$; deliti je treba še z $\\alpha$.","1,07 mm":"Pozabljena je enica: $x = (L_0/L - 1)/\\alpha$, ne $(L_0/L)/\\alpha$.","0,25 mm":"Napačno obrnjeno razmerje: $(1 - L/L_0)/\\alpha$ ni rešitev enačbe."}},{"id":"ia1ecbf536a","q":"Kapacitivno zaznavalo ima plošči 30 mm × 40 mm na razdalji 0,25 mm v zraku. Kolikšna je kapacitivnost?","options":["425 pF","10,6 pF","4,25 pF","42,5 pF"],"correct":3,"explanation":"$C = \\varepsilon_0\\varepsilon_r A/d = 8{,}854\\cdot10^{-12} \\cdot 1{,}0006 \\cdot 1{,}2\\cdot10^{-3}/2{,}5\\cdot10^{-4} = 42{,}5$ pF."},{"id":"i7a57c1e888","q":"Vodnik efektivne dolžine 0,15 m se giblje s hitrostjo 0,25 m/s pravokotno na magnetno polje z gostoto 0,6 T. Kolikšna napetost se inducira?","options":["22,5 mV","2,25 mV","225 mV","0,9 V"],"correct":0,"explanation":"$u = Blv = 0{,}6 \\cdot 0{,}15 \\cdot 0{,}25 = 0{,}0225$ V $= 22{,}5$ mV."},{"id":"i52247d0dfb","q":"Induktivnost zaznavala je del nihajnega kroga z L = 4 mH in C = 10 nF. Kolikšna je lastna frekvenca kroga?","options":["158 kHz","25,2 kHz","4,0 kHz","2,5 kHz"],"correct":1,"explanation":"$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{4\\cdot10^{-11}}} = 25{,}2$ kHz.","wrong":{"158 kHz":"To je krožna frekvenca $\\omega_0$ v rad/s (deljena s 1000); frekvenca je $\\omega_0/2\\pi$."}},{"id":"i08f6aa5f4b","q":"Pred zobnikom s 60 zobmi je induktivno zaznavalo. Gred se vrti s 1500 vrtljaji na minuto. Kolikšna je frekvenca impulzov?","options":["60 Hz","25 Hz","1500 Hz","90 kHz"],"correct":2,"explanation":"$f = (1500/60)\\ \\text{s}^{-1} \\cdot 60 = 1500$ Hz.","wrong":{"90 kHz":"Vrtljaje na minuto je treba pretvoriti v vrtljaje na sekundo."}},{"id":"ic2fa9158d7","q":"Polni mostič s štirimi aktivnimi lističi na upogibnem nosilcu (K = 2,0, napajanje 5 V) da izhod, ki ga ojačamo 250-krat in zajamemo z 12-bitnim pretvornikom z razponom 0–5 V. Kolikšna je ločljivost zajema, izražena v deformaciji?","options":["0,12 µm/m","0,49 µm/m","0,98 µm/m","1,95 µm/m"],"correct":1,"explanation":"Občutljivost mostiča: $U_{nap}K = 10$ V na enoto deformacije, z ojačanjem $2500$ V. Ločljivost pretvornika $5/4096 = 1{,}22$ mV. $\\varepsilon_{\\text{loč}} = 1{,}22\\cdot10^{-3}/2500 = 4{,}9\\cdot10^{-7} = 0{,}49$ µm/m.","wrong":{"1,95 µm/m":"Pri polnem mostiču s štirimi aktivnimi lističi je izhod $U_{nap}K\\varepsilon$, ne $U_{nap}K\\varepsilon/4$."}},{"id":"id9b5917ede","q":"Pospešek izračunamo iz napetosti in občutljivosti verige. Relativna standardna negotovost občutljivosti je 1,0 %, odčitka napetosti pa 0,5 %. Kolikšna je relativna standardna negotovost pospeška?","options":["2,0 %","1,5 %","1,1 %","0,5 %"],"correct":2,"explanation":"$a = u/K$ je produkt potenc z eksponentoma $\\pm 1$: $\\sqrt{1{,}0^2 + 0{,}5^2} = 1{,}1$ %.","wrong":{"1,5 %":"Neodvisna prispevka seštejemo kvadratno, ne linearno."}},{"id":"i7ded0ad2ab","q":"Vibracije bi radi merili do 3,5 kHz z amplitudnim pogreškom največ 1 % (dušenje zanemarljivo). Najmanj kolikšna mora biti lastna frekvenca pospeškomera?","options":["6,5 kHz","350 kHz","35,2 kHz","16,0 kHz"],"correct":2,"explanation":"Brez dušenja je $A_i/(KA_v) = 1/(1 - r^2) \\leq 1{,}01$, torej $r \\leq \\sqrt{1 - 1/1{,}01} = 0{,}0995$. Sledi $f_0 \\geq 3{,}5/0{,}0995 = 35{,}2$ kHz.","wrong":{"16,0 kHz":"To zadošča za 5 % ($r = 0{,}22$), ne za 1 %.","6,5 kHz":"To je meja 3 dB ($r = 0{,}54$), ki je za 1 % mnogo preohlapna.","350 kHz":"Deliti je treba z $r = 0{,}0995$, ne z 0,01."}},{"id":"i4646fd5974","q":"Kapacitivni senzor nivoja ima v praznem rezervoarju kapacitivnost 35 pF (zrak). Kolikšna bi bila, če bi prostor med elektrodama v celoti zapolnilo olje z relativno dielektričnostjo 2,0?","options":["37 pF","17,5 pF","35 pF","70 pF"],"correct":3,"explanation":"$C \\propto \\varepsilon_r$, zato $35 \\cdot 2{,}0/1{,}0006 \\approx 70$ pF."},{"id":"ib376c00fff","q":"Delovni tlak sistema je 8 bar. Izbiramo med manometrom razreda 0,5 z območjem 0–10 bar in manometrom razreda 0,25 z območjem 0–25 bar. Kolikšen je mejni pogrešek boljšega izmed njiju pri 8 bar, v % izmerka?","options":["0,25 %","0,50 %","0,63 %","0,78 %"],"correct":2,"explanation":"Razred 0,5 na 0–10 bar: $a = 0{,}05$ bar, to je $0{,}05/8 = 0{,}63$ %. Razred 0,25 na 0–25 bar: $a = 0{,}0625$ bar, to je $0{,}78$ %. Boljši je prvi, čeprav ima slabši razred.","wrong":{"0,25 %":"Razred se nanaša na razpon, ne na izmerek; manjši razred na večjem območju je tu slabši."}}]}],"flashcards":[{"id":"fs-meritve-k1-kartice","name":"Kartice: 1. kolokvij","cards":[{"front":"Merilni pogrešek","back":"$e = q_{mer} - q_{ref}$; deli se na sistematični in naključni del."},{"front":"Merilna korekcija","back":"$k = q_{ref} - q_{mer}$: enaka velikost kot sistematični pogrešek, nasproten predznak."},{"front":"Zmota (groba napaka)","back":"Neobvladan vpliv, ki ni zajet v negotovosti (paralaksa, zamenjava enot). Meritev ponovimo."},{"front":"Natančnost proti pravilnosti","back":"Natančnost = majhen raztros (naključni pogrešek). Pravilnost = povprečje blizu reference (sistematični pogrešek)."},{"front":"Ponovljivost proti obnovljivosti","back":"Ponovljivost: enaki pogoji, kratek čas. Obnovljivost: drug merilec, kraj ali oprema."},{"front":"Meroslovna sledljivost","back":"Neprekinjena dokumentirana veriga umerjanj do reference; vsak korak ima znano negotovost."},{"front":"Umerjanje proti naravnavanju","back":"Umerjanje ugotovi zvezo med kazanjem in etalonom. Naravnavanje poseže v merilo in zmanjša pogrešek."},{"front":"Zaokroževanje rezultata","back":"Negotovost na dve značilni mesti, izmerek na isto decimalno mesto."},{"front":"Definicijske konstante SI (2019)","back":"$\\Delta\\nu_{Cs}$, $c$, $h$, $e$, $k$, $N_A$, $K_{cd}$"},{"front":"Področja meroslovja","back":"Znanstveno (enote, etaloni), industrijsko (umerjanje, kakovost), zakonsko (merila v javnem interesu)."},{"front":"Aktivno proti pasivnemu zaznavalu","back":"Aktivno dobi energijo iz merjenca (termopar, piezo). Pasivno potrebuje napajanje (listič, Pt100, kapacitivno)."},{"front":"Tokovni signal 4–20 mA","back":"Neodvisen od upornosti vodnikov; 4 mA = začetek območja, 0 mA = prekinjena zanka."},{"front":"RMS sinusa","back":"$A_{RMS} = A/\\sqrt{2}$; z odmikom $\\sqrt{q_0^2 + A^2/2}$."},{"front":"SNR v decibelih","back":"$SNR_{dB} = 10\\log_{10}(P_{KS}/P_{NS}) = 20\\log_{10}(A_{RMS,KS}/A_{RMS,NS})$"},{"front":"Lomna frekvenca","back":"Razmerje amplitud pade na $1/\\sqrt{2} = 0{,}707$, to je $-3$ dB."},{"front":"Ločljivost A/D pretvornika","back":"$\\text{loč} = MR/2^B$"},{"front":"Pogoj vzorčenja","back":"$f_{vz} > 2f_{sig}$; v praksi 5- do 10-krat."},{"front":"Navidezna frekvenca","back":"$f^* = |f_{vz}\\,\\mathrm{Int}(f_{sig}/f_{vz}) - f_{sig}|$, Int = najbližje celo število."},{"front":"Idealna linearna značilnica","back":"$I = kV + n$, $k = MR_I/MR_V$, $n = I_{min} - kV_{min}$"},{"front":"Občutljivost","back":"$OB = dI/dV$; pri linearni značilnici $= k$."},{"front":"Razred točnosti","back":"$a = RT/100 \\cdot MR$; velja v vsej skali, zato meri v zgornjem delu."},{"front":"Nelinearnost in histereza","back":"$N = I - I_{id}$, $H = I_{\\downarrow} - I_{\\uparrow}$; oboje v % $MR_I$."},{"front":"Mejni pogrešek odčitavanja","back":"$a = \\text{loč}/2$, $u = a/\\sqrt{3}$ (pravokotna porazdelitev)."},{"front":"Časovno lezenje","back":"$D = e_{novo,\\,pred} - e_{staro,\\,po}$; premik ničle ali sprememba občutljivosti."},{"front":"Interval umerjanja","back":"Določi ga uporabnik. Kratek = dražje, dolg = tveganje neustreznih rezultatov."}]},{"id":"fs-meritve-k2-kartice","name":"Kartice: 2. kolokvij","cards":[{"front":"Dinamični merilni pogrešek","back":"$e_d(t) = q_i(t) - q_v(t)$ zaradi spreminjanja merjene veličine."},{"front":"Sistem 1. reda","back":"$\\tau\\dot q_i + q_i = Kq_v$"},{"front":"Časovna konstanta tipala","back":"$\\tau = mc_p/(\\alpha A) = \\rho c_p V/(\\alpha A)$; krogla $V/A = d/6$, valj $d/4$."},{"front":"Skočni odziv 1. reda","back":"$\\theta = 1 - e^{-t/\\tau}$: $\\tau$ → 63,2 %, $3\\tau$ → 95 %, $5\\tau$ → 99,3 %."},{"front":"Rampa pri sistemu 1. reda","back":"Zaostanek $\\tau$, pogrešek $-r\\tau$."},{"front":"Frekvenčni odziv 1. reda","back":"$A_i/(KA_v) = 1/\\sqrt{1 + (\\omega\\tau)^2}$, $\\Delta\\varphi = -\\arctan(\\omega\\tau)$, $\\omega_l = 1/\\tau$."},{"front":"Sistem 2. reda","back":"$\\omega_0 = \\sqrt{k/m}$, $\\zeta = c/(2\\sqrt{km})$; najbolj ravna karakteristika pri $\\zeta \\approx 0{,}6$–$0{,}7$."},{"front":"Postopek GUM","back":"Model → viri → u(x_i) → koeficienti c_i → u_c → U = k·u_c → zapis."},{"front":"Tip A","back":"$u_A = s/\\sqrt{n}$ (standardni odmik povprečja)."},{"front":"Tip B","back":"Certifikat $U/k$; pravokotna $a/\\sqrt{3}$; trikotna $a/\\sqrt{6}$."},{"front":"Sestavljena negotovost","back":"$u_c = \\sqrt{\\sum (c_i\\,u(x_i))^2}$, $c_i = \\partial f/\\partial x_i$."},{"front":"Relativna oblika za produkt","back":"$u_c/|y| = \\sqrt{\\sum (p_i\\,u(x_i)/x_i)^2}$ za $y = C\\prod x_i^{p_i}$."},{"front":"Faktor razširitve","back":"k = 1 → 68,27 %, k = 2 → 95,45 %, k = 3 → 99,73 %; pri malo ponovitvah Studentov t."},{"front":"Piezoelektrični učinek","back":"Neposredni: sila → naboj. Obratni: napetost → deformacija."},{"front":"Naboj in občutljivost","back":"$q = dF$; vzdolžno $K_f = n\\,d_{xx}$, prečno $K_f = (b/a)\\,d_{xy}$."},{"front":"Pospeškomer","back":"$K_{zaz} = mK_f$, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$."},{"front":"Uporabno območje pospeškomera","back":"1 % → $0{,}10f_0$, 5 % → $0{,}22f_0$, 3 dB → $0{,}54f_0$."},{"front":"Nabojni ojačevalnik","back":"$u = q/C$, $K_{no} = 1/C$; veriga $K = K_{zaz}K_{no}$; spodnja meja $1/(2\\pi RC)$."},{"front":"Faktor lističa","back":"$\\Delta R/R = K\\varepsilon$, $K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$; kovina ≈ 2."},{"front":"Wheatstonov mostič","back":"$U_{izh} = \\frac{U_{nap}K}{4}(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4)$"},{"front":"Sosednje in nasprotne veje","back":"Sosednje se odštevajo (kompenzacija temperature), nasprotne seštevajo."},{"front":"Poissonov listič","back":"Prečni listič zazna $-\\mu\\varepsilon$; v sosednji veji da faktor $(1 + \\mu)$."},{"front":"Pt100","back":"$R = R_0(1 + AT + BT^2)$, $R_0 = 100$ Ω, $A = 3{,}9083\\cdot10^{-3}$, $B = -5{,}775\\cdot10^{-7}$."},{"front":"Termistor","back":"NTC: upornost pada s temperaturo, PTC: narašča; zelo občutljiv in nelinearen."},{"front":"Štirižilna vezava","back":"Ločeni tokovni in napetostni žili: upornost vodnikov ne vpliva na meritev."}]},{"id":"fs-meritve-izpit-kartice","name":"Kartice: induktivna in kapacitivna zaznavala","cards":[{"front":"Induktivnost in magnetna upornost","back":"$L = n^2/R_m$, $R_m = l/(\\mu_0\\mu_r A)$"},{"front":"Zaznavalo z režo","back":"$L = L_0/(1 + \\alpha x)$, $OB = -L_0\\alpha/(1 + \\alpha x)^2$"},{"front":"Diferencialno induktivno zaznavalo","back":"Dve tuljavi, pomik eno režo poveča, drugo zmanjša: boljša linearnost in kompenzacija."},{"front":"Oscilatorsko merjenje induktivnosti","back":"$\\omega_0 = 1/\\sqrt{LC}$; pri reži $\\omega_0 \\propto \\sqrt{1 + \\alpha x}$."},{"front":"Induktivno stikalo","back":"Vrtinčni tokovi v kovini zadušijo oscilator; zaznava le prevodne predmete."},{"front":"LVDT","back":"Primar + dve protitaktni sekundarni tuljavi + jedro; fazni demodulator da predznak."},{"front":"LVDT proti zaznavalu z režo","back":"LVDT: do ~1000 mm, < 0,5 % MR. Reža: nekaj deset mm, 1–10 % MR."},{"front":"Indukcijsko zaznavalo","back":"$u = Blv$: aktivno, meri hitrost."},{"front":"Kapacitivnost plošč","back":"$C = \\varepsilon_0\\varepsilon_r A/d$, $\\varepsilon_0 = 8{,}854\\cdot10^{-12}$ F/m"},{"front":"Kapacitivno: kaj se spreminja","back":"Razdalja d (nelinearno), površina A (linearno), dielektrik εr (nivo, vlaga)."},{"front":"Motnje pri kapacitivnih zaznavalih","back":"Majhne kapacitivnosti (pF): oklop, zaščitna elektroda, elektronika ob zaznavalu."},{"front":"Kapacitivno stikalo","back":"Zazna tudi nekovinske predmete (plastika, tekočina)."}]}]}]}]}];
/* Fakulteta svežnja (faculty/<id>.js, polje app): besedila uvodne strani in noge, smeri/programi, predpona nastavitev, KaTeX.
   EF (/) in FS (/fs/) sta ločena svežnja iz te predloge; računi, statistika in Supabase so skupni. */
const FACULTY = {"id":"fs","name":"Fakulteta za strojništvo UL","storePrefix":"indeks.fs.","assetBase":"../","heroSub":"za študente FS UL.","chip":"FS · RRP","termsNote":"indeks. ni povezan s Fakulteto za strojništvo UL","notAffiliated":"indeks. je neuraden študentski pripomoček in ni povezan s Fakulteto za strojništvo UL. Ne nadomešča predavanj, vaj in uradnega gradiva.","footerNote":"Neuraden pripomoček, ni povezan s FS UL.","author":"študent UPEŠ na EF UL (smer Bančni in finančni management)","yearInfo":{"1":{"title":"1. letnik","sub":"RRP · 2026/27 · v pripravi","sources":"snov predmetov 1. letnika RRP (2026/27): avtorjevi lastni zapiski in naloge, sestavljene v slogu kolokvijev in izpitov"}},"smeri":["RRP","PAP"],"smerMatch":[["rrp","rrp"],["pap","pap"]],"smerYears":[1,2,3],"smerHard":true,"smerDefault":"rrp","smerLabels":{"rrp":"RRP (UNI)","pap":"PAP (VS)"},"smerSuggest":["RRP","PAP"],"rankedFormulas":[],"katex":true,"communityGlobal":false,"links":[{"label":"Ekonomija (EF UL)","href":"../"}]};
const FORMULAS = {"fs-zgled":[{"g":"Ravnotežje","items":[{"n":"Ravnotežje sil","f":"$\\sum F_x = 0, \\quad \\sum F_y = 0$"},{"n":"Momentna enačba","f":"$\\sum M_A = 0$","d":"točko A izberi v podpori z največ neznankami"},{"n":"Moment sile","f":"$M = F \\cdot d$","d":"d = pravokotna razdalja do nosilke sile"},{"n":"Rezultanta zvezne obremenitve","f":"$R = q \\cdot a$","d":"prijemlje v težišču lika obremenitve"}]}],"fs-meritve":[{"g":"Pogrešek in zapis rezultata","items":[{"n":"Merilni pogrešek","f":"$e = q_{mer} - q_{ref} = e_s + e_n$"},{"n":"Korekcija","f":"$k = q_{ref} - q_{mer} = -e_s$"},{"n":"Zapis rezultata","f":"$q = q_{mer} \\pm U$, $U = k\\,u_c$","d":"U na dve značilni mesti, izmerek na isto decimalko"}]},{"g":"Signali in A/D pretvorba","items":[{"n":"Efektivna vrednost","f":"$A_{RMS} = \\sqrt{\\frac{1}{T}\\int_t^{t+T} q^2\\,dt}$","d":"sinus: $A/\\sqrt{2}$"},{"n":"Razmerje signal/šum","f":"$SNR_{dB} = 10\\log_{10}\\frac{P_{KS}}{P_{NS}} = 20\\log_{10}\\frac{A_{RMS,KS}}{A_{RMS,NS}}$"},{"n":"Ločljivost A/D","f":"$\\text{loč} = MR/2^B$"},{"n":"Pogoj vzorčenja","f":"$f_{vz} > 2 f_{sig}$","d":"v praksi 5- do 10-krat"},{"n":"Navidezna frekvenca","f":"$f^* = |f_{vz}\\,\\mathrm{Int}(f_{sig}/f_{vz}) - f_{sig}|$","d":"Int = najbližje celo število"}]},{"g":"Statične lastnosti","items":[{"n":"Linearna značilnica","f":"$I = kV + n$, $k = MR_I/MR_V$"},{"n":"Občutljivost","f":"$OB = dI/dV$"},{"n":"Razred točnosti","f":"$a = \\frac{RT}{100}\\,MR$"},{"n":"Nelinearnost","f":"$N = I - I_{id}$, $N_{maks,\\%} = |N|_{maks}/MR_I \\cdot 100$"},{"n":"Histereza","f":"$H = I_{V\\downarrow} - I_{V\\uparrow}$, $H_{maks,\\%} = |H|_{maks}/MR_I \\cdot 100$"},{"n":"Odčitavanje","f":"$\\text{loč} = OD/n$, $a = \\text{loč}/2$, $u = a/\\sqrt{3}$"},{"n":"Časovno lezenje","f":"$D = e_{novo,\\,pred} - e_{staro,\\,po}$"}]},{"g":"Dinamične lastnosti","items":[{"n":"Sistem 1. reda","f":"$\\tau\\dot q_i + q_i = K q_v$"},{"n":"Časovna konstanta tipala","f":"$\\tau = \\frac{m c_p}{\\alpha A} = \\frac{\\rho c_p V}{\\alpha A}$","d":"krogla $V/A = d/6$, valj $d/4$"},{"n":"Skočni odziv","f":"$\\theta = 1 - e^{-t/\\tau}$","d":"$\\tau$: 63,2 %, $3\\tau$: 95 %, $5\\tau$: 99,3 %"},{"n":"Frekvenčni odziv 1. reda","f":"$\\frac{A_i}{KA_v} = \\frac{1}{\\sqrt{1 + (\\omega\\tau)^2}}$, $\\Delta\\varphi = -\\arctan(\\omega\\tau)$","d":"lomna $\\omega_l = 1/\\tau$"},{"n":"Sistem 2. reda","f":"$\\omega_0 = \\sqrt{k/m}$, $\\zeta = \\frac{c}{2\\sqrt{km}}$"},{"n":"Frekvenčni odziv 2. reda","f":"$\\frac{A_i}{KA_v} = \\frac{1}{\\sqrt{(1 - \\omega^2/\\omega_0^2)^2 + (2\\zeta\\omega/\\omega_0)^2}}$"}]},{"g":"Merilna negotovost","items":[{"n":"Tip A","f":"$u_A = s/\\sqrt{n}$"},{"n":"Tip B","f":"$U/k$; pravokotna $a/\\sqrt{3}$; trikotna $a/\\sqrt{6}$"},{"n":"Prispevek vhoda","f":"$u_i(y) = \\left|\\frac{\\partial f}{\\partial x_i}\\right| u(x_i)$"},{"n":"Sestavljena negotovost","f":"$u_c = \\sqrt{\\sum u_i^2(y)}$"},{"n":"Relativno za produkt","f":"$\\frac{u_c}{|y|} = \\sqrt{\\sum \\left(p_i\\frac{u(x_i)}{x_i}\\right)^2}$","d":"za $y = C\\prod x_i^{p_i}$"},{"n":"Razširjena negotovost","f":"$U = k\\,u_c$","d":"k = 2: 95,45 %; malo ponovitev: Studentov t"}]},{"g":"Piezoelektrična zaznavala","items":[{"n":"Vzdolžni učinek","f":"$q = n\\,d_{xx}F$, $K_f = n\\,d_{xx}$","d":"kremen $d \\approx 2{,}3$ pC/N"},{"n":"Prečni učinek","f":"$K_f = \\frac{b}{a}\\,d_{xy}$"},{"n":"Pospeškomer","f":"$K_{zaz} = m K_f$, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$","d":"1 %: $0{,}10f_0$; 5 %: $0{,}22f_0$; 3 dB: $0{,}54f_0$"},{"n":"Nabojni ojačevalnik","f":"$u = q/C$, $K = K_{zaz}K_{no}$","d":"spodnja meja $f_s = 1/(2\\pi RC)$"}]},{"g":"Uporovna zaznavala","items":[{"n":"Faktor lističa","f":"$\\frac{\\Delta R}{R} = K\\varepsilon$, $K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$"},{"n":"Wheatstonov mostič","f":"$U_{izh} = \\frac{U_{nap}K}{4}(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4)$"},{"n":"Hookov zakon","f":"$\\sigma = E\\varepsilon$, $\\varepsilon_{\\text{prečna}} = -\\mu\\varepsilon$"},{"n":"Pt100","f":"$R = R_0(1 + AT + BT^2)$","d":"$A = 3{,}9083\\cdot10^{-3}$, $B = -5{,}775\\cdot10^{-7}$"}]},{"g":"Induktivna in kapacitivna zaznavala","items":[{"n":"Zaznavalo z režo","f":"$L = \\frac{n^2}{R_m} = \\frac{L_0}{1 + \\alpha x}$"},{"n":"Nihajni krog","f":"$\\omega_0 = 1/\\sqrt{LC}$"},{"n":"Indukcija","f":"$u = B l v$"},{"n":"Kapacitivnost","f":"$C = \\varepsilon_0\\varepsilon_r A/d$","d":"$\\varepsilon_0 = 8{,}854\\cdot10^{-12}$ F/m"}]}]};
const FIGS = {"fs-zgled-nosilec":"<svg viewBox=\"9.6 -78.5 340 150.5\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Prostoležeči nosilec s točkovno in zvezno obremenitvijo\"><polygon class=\"a2\" points=\"180,-6.5 180,-44.5 320,-44.5 320,-6.5\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"180\" y1=\"-44.5\" x2=\"180\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"180,-6.5 176.9,-13.9 183.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"203.3\" y1=\"-44.5\" x2=\"203.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"203.3,-6.5 200.2,-13.9 206.4,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"226.7\" y1=\"-44.5\" x2=\"226.7\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"226.7,-6.5 223.6,-13.9 229.8,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"250\" y1=\"-44.5\" x2=\"250\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"250,-6.5 246.9,-13.9 253.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"273.3\" y1=\"-44.5\" x2=\"273.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"273.3,-6.5 270.2,-13.9 276.4,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"296.7\" y1=\"-44.5\" x2=\"296.7\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"296.7,-6.5 293.6,-13.9 299.8,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"320\" y1=\"-44.5\" x2=\"320\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"320,-6.5 316.9,-13.9 323.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.5\" x1=\"180\" y1=\"-44.5\" x2=\"320\" y2=\"-44.5\"/><text class=\"tS\" x=\"250\" y=\"-50.5\" text-anchor=\"middle\">4 kN/m</text><rect class=\"a0\" x=\"40\" y=\"-4.5\" width=\"280\" height=\"9\" rx=\"1.5\"/><rect class=\"pl\" style=\"fill:none\" x=\"40\" y=\"-4.5\" width=\"280\" height=\"9\" rx=\"1.5\"/><line class=\"cS\" x1=\"133.3\" y1=\"-52.5\" x2=\"133.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"133.3,-6.5 130.2,-13.9 136.4,-13.9\"/><text class=\"tS\" x=\"133.3\" y=\"-58.5\" text-anchor=\"middle\">12 kN</text><polygon class=\"a0\" points=\"40,4.5 29,19.5 51,19.5\"/><circle class=\"dt\" cx=\"40\" cy=\"4.5\" r=\"2.4\"/><line class=\"pl\" x1=\"24\" y1=\"19.5\" x2=\"56\" y2=\"19.5\"/><line class=\"gd\" x1=\"26\" y1=\"19.5\" x2=\"21\" y2=\"25.5\"/><line class=\"gd\" x1=\"32\" y1=\"19.5\" x2=\"27\" y2=\"25.5\"/><line class=\"gd\" x1=\"38\" y1=\"19.5\" x2=\"33\" y2=\"25.5\"/><line class=\"gd\" x1=\"44\" y1=\"19.5\" x2=\"39\" y2=\"25.5\"/><line class=\"gd\" x1=\"50\" y1=\"19.5\" x2=\"45\" y2=\"25.5\"/><text class=\"tl\" x=\"25\" y=\"-10.5\" text-anchor=\"middle\">A</text><polygon class=\"a0\" points=\"320,4.5 309,19.5 331,19.5\"/><circle class=\"dt\" cx=\"320\" cy=\"4.5\" r=\"2.4\"/><circle class=\"a0\" cx=\"315\" cy=\"23\" r=\"3\"/><circle class=\"a0\" cx=\"325\" cy=\"23\" r=\"3\"/><line class=\"pl\" x1=\"304\" y1=\"26.5\" x2=\"336\" y2=\"26.5\"/><line class=\"gd\" x1=\"306\" y1=\"26.5\" x2=\"301\" y2=\"32.5\"/><line class=\"gd\" x1=\"312\" y1=\"26.5\" x2=\"307\" y2=\"32.5\"/><line class=\"gd\" x1=\"318\" y1=\"26.5\" x2=\"313\" y2=\"32.5\"/><line class=\"gd\" x1=\"324\" y1=\"26.5\" x2=\"319\" y2=\"32.5\"/><line class=\"gd\" x1=\"330\" y1=\"26.5\" x2=\"325\" y2=\"32.5\"/><text class=\"tl\" x=\"335\" y=\"-10.5\" text-anchor=\"middle\">B</text><line class=\"ax\" x1=\"40\" y1=\"58\" x2=\"320\" y2=\"58\"/><line class=\"ax\" x1=\"40\" y1=\"53\" x2=\"40\" y2=\"63\"/><line class=\"ax\" x1=\"133.3\" y1=\"53\" x2=\"133.3\" y2=\"63\"/><line class=\"ax\" x1=\"180\" y1=\"53\" x2=\"180\" y2=\"63\"/><line class=\"ax\" x1=\"320\" y1=\"53\" x2=\"320\" y2=\"63\"/><text class=\"t\" x=\"86.7\" y=\"54\" text-anchor=\"middle\">2 m</text><text class=\"t\" x=\"156.7\" y=\"54\" text-anchor=\"middle\">1 m</text><text class=\"t\" x=\"250\" y=\"54\" text-anchor=\"middle\">3 m</text></svg>","fs-zgled-nosilec-r":"<svg viewBox=\"9.6 -78.5 340 179\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Prostoležeči nosilec: reakciji\"><polygon class=\"a2\" points=\"180,-6.5 180,-44.5 320,-44.5 320,-6.5\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"180\" y1=\"-44.5\" x2=\"180\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"180,-6.5 176.9,-13.9 183.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"203.3\" y1=\"-44.5\" x2=\"203.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"203.3,-6.5 200.2,-13.9 206.4,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"226.7\" y1=\"-44.5\" x2=\"226.7\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"226.7,-6.5 223.6,-13.9 229.8,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"250\" y1=\"-44.5\" x2=\"250\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"250,-6.5 246.9,-13.9 253.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"273.3\" y1=\"-44.5\" x2=\"273.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"273.3,-6.5 270.2,-13.9 276.4,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"296.7\" y1=\"-44.5\" x2=\"296.7\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"296.7,-6.5 293.6,-13.9 299.8,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.3\" x1=\"320\" y1=\"-44.5\" x2=\"320\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"320,-6.5 316.9,-13.9 323.1,-13.9\"/><line class=\"cS\" style=\"stroke-width:1.5\" x1=\"180\" y1=\"-44.5\" x2=\"320\" y2=\"-44.5\"/><text class=\"tS\" x=\"250\" y=\"-50.5\" text-anchor=\"middle\">4 kN/m</text><rect class=\"a0\" x=\"40\" y=\"-4.5\" width=\"280\" height=\"9\" rx=\"1.5\"/><rect class=\"pl\" style=\"fill:none\" x=\"40\" y=\"-4.5\" width=\"280\" height=\"9\" rx=\"1.5\"/><line class=\"cS\" x1=\"133.3\" y1=\"-52.5\" x2=\"133.3\" y2=\"-13.5\"/><polygon class=\"tS\" points=\"133.3,-6.5 130.2,-13.9 136.4,-13.9\"/><text class=\"tS\" x=\"133.3\" y=\"-58.5\" text-anchor=\"middle\">12 kN</text><polygon class=\"a0\" points=\"40,4.5 29,19.5 51,19.5\"/><circle class=\"dt\" cx=\"40\" cy=\"4.5\" r=\"2.4\"/><line class=\"pl\" x1=\"24\" y1=\"19.5\" x2=\"56\" y2=\"19.5\"/><line class=\"gd\" x1=\"26\" y1=\"19.5\" x2=\"21\" y2=\"25.5\"/><line class=\"gd\" x1=\"32\" y1=\"19.5\" x2=\"27\" y2=\"25.5\"/><line class=\"gd\" x1=\"38\" y1=\"19.5\" x2=\"33\" y2=\"25.5\"/><line class=\"gd\" x1=\"44\" y1=\"19.5\" x2=\"39\" y2=\"25.5\"/><line class=\"gd\" x1=\"50\" y1=\"19.5\" x2=\"45\" y2=\"25.5\"/><text class=\"tl\" x=\"25\" y=\"-10.5\" text-anchor=\"middle\">A</text><polygon class=\"a0\" points=\"320,4.5 309,19.5 331,19.5\"/><circle class=\"dt\" cx=\"320\" cy=\"4.5\" r=\"2.4\"/><circle class=\"a0\" cx=\"315\" cy=\"23\" r=\"3\"/><circle class=\"a0\" cx=\"325\" cy=\"23\" r=\"3\"/><line class=\"pl\" x1=\"304\" y1=\"26.5\" x2=\"336\" y2=\"26.5\"/><line class=\"gd\" x1=\"306\" y1=\"26.5\" x2=\"301\" y2=\"32.5\"/><line class=\"gd\" x1=\"312\" y1=\"26.5\" x2=\"307\" y2=\"32.5\"/><line class=\"gd\" x1=\"318\" y1=\"26.5\" x2=\"313\" y2=\"32.5\"/><line class=\"gd\" x1=\"324\" y1=\"26.5\" x2=\"319\" y2=\"32.5\"/><line class=\"gd\" x1=\"330\" y1=\"26.5\" x2=\"325\" y2=\"32.5\"/><text class=\"tl\" x=\"335\" y=\"-10.5\" text-anchor=\"middle\">B</text><line class=\"cD\" x1=\"54\" y1=\"60.5\" x2=\"54\" y2=\"33.5\"/><polygon class=\"tD\" points=\"54,26.5 57.1,33.9 50.9,33.9\"/><text class=\"tD\" x=\"60\" y=\"60.5\" text-anchor=\"start\">A<tspan dy=\"3\" font-size=\"74%\">y</tspan><tspan dy=\"-3\"> = 11 kN</tspan></text><line class=\"cD\" x1=\"306\" y1=\"68.5\" x2=\"306\" y2=\"41.5\"/><polygon class=\"tD\" points=\"306,34.5 309.1,41.9 302.9,41.9\"/><text class=\"tD\" x=\"300\" y=\"68.5\" text-anchor=\"end\">B<tspan dy=\"3\" font-size=\"74%\">y</tspan><tspan dy=\"-3\"> = 13 kN</tspan></text><line class=\"ax\" x1=\"40\" y1=\"86.5\" x2=\"320\" y2=\"86.5\"/><line class=\"ax\" x1=\"40\" y1=\"81.5\" x2=\"40\" y2=\"91.5\"/><line class=\"ax\" x1=\"133.3\" y1=\"81.5\" x2=\"133.3\" y2=\"91.5\"/><line class=\"ax\" x1=\"180\" y1=\"81.5\" x2=\"180\" y2=\"91.5\"/><line class=\"ax\" x1=\"320\" y1=\"81.5\" x2=\"320\" y2=\"91.5\"/><text class=\"t\" x=\"86.7\" y=\"82.5\" text-anchor=\"middle\">2 m</text><text class=\"t\" x=\"156.7\" y=\"82.5\" text-anchor=\"middle\">1 m</text><text class=\"t\" x=\"250\" y=\"82.5\" text-anchor=\"middle\">3 m</text></svg>","fs-zgled-dpt":"<svg viewBox=\"-174 -56 340 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagram prostega telesa\"><rect class=\"a0\" x=\"-23\" y=\"-23\" width=\"46\" height=\"46\" rx=\"3\"/><rect class=\"pl\" style=\"fill:none\" x=\"-23\" y=\"-23\" width=\"46\" height=\"46\" rx=\"3\"/><line class=\"cS\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"55\"/><polygon class=\"tS\" points=\"0,62 -3.1,54.6 3.1,54.6\"/><text class=\"tS\" x=\"0\" y=\"78\" text-anchor=\"middle\">G = 200 N</text><line class=\"cS\" x1=\"0\" y1=\"0\" x2=\"47.6\" y2=\"-27.5\"/><polygon class=\"tS\" points=\"53.7,-31 48.9,-24.6 45.8,-30\"/><text class=\"tS\" x=\"58.9\" y=\"-36\" text-anchor=\"start\">F<tspan dy=\"3\" font-size=\"74%\">1</tspan></text><line class=\"gd\" x1=\"12.1\" y1=\"-7\" x2=\"50.1\" y2=\"-7\"/><path class=\"gd\" style=\"fill:none;opacity:1\" d=\"M38.1,-7 A26 26 0 0 0 34.6,-20\"/><text class=\"t\" x=\"48.8\" y=\"-12.8\" text-anchor=\"middle\">30°</text><line class=\"cS\" x1=\"0\" y1=\"0\" x2=\"-47.6\" y2=\"-27.5\"/><polygon class=\"tS\" points=\"-53.7,-31 -45.8,-30 -48.9,-24.6\"/><text class=\"tS\" x=\"-58.9\" y=\"-36\" text-anchor=\"end\">F<tspan dy=\"3\" font-size=\"74%\">2</tspan></text><line class=\"gd\" x1=\"-12.1\" y1=\"-7\" x2=\"-50.1\" y2=\"-7\"/><path class=\"gd\" style=\"fill:none;opacity:1\" d=\"M-38.1,-7 A26 26 0 0 1 -34.6,-20\"/><text class=\"t\" x=\"-48.8\" y=\"-12.8\" text-anchor=\"middle\">30°</text><line class=\"c3\" style=\"stroke-width:1.2\" x1=\"-79.7\" y1=\"84\" x2=\"-56.7\" y2=\"84\"/><polygon class=\"dt\" points=\"-49.7,84 -57.1,87.1 -57.1,80.9\"/><line class=\"c3\" style=\"stroke-width:1.2\" x1=\"-79.7\" y1=\"84\" x2=\"-79.7\" y2=\"61\"/><polygon class=\"dt\" points=\"-79.7,54 -76.6,61.4 -82.8,61.4\"/><text class=\"t\" x=\"-45.7\" y=\"88\" text-anchor=\"start\">x</text><text class=\"t\" x=\"-79.7\" y=\"50\" text-anchor=\"middle\">y</text></svg>","fs-zgled-palicje":"<svg viewBox=\"8.7 -74 340 246\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trikotno paličje\"><line class=\"pl\" style=\"stroke-width:2.6;stroke-linecap:round\" x1=\"45\" y1=\"135\" x2=\"315\" y2=\"135\"/><text class=\"tv\" x=\"180\" y=\"129\" text-anchor=\"middle\">1</text><line class=\"pl\" style=\"stroke-width:2.6;stroke-linecap:round\" x1=\"45\" y1=\"135\" x2=\"180\" y2=\"0\"/><text class=\"tv\" x=\"105.4\" y=\"64.4\" text-anchor=\"middle\">2</text><line class=\"pl\" style=\"stroke-width:2.6;stroke-linecap:round\" x1=\"315\" y1=\"135\" x2=\"180\" y2=\"0\"/><text class=\"tv\" x=\"240.4\" y=\"78.6\" text-anchor=\"middle\">3</text><polygon class=\"a0\" points=\"45,135 34,150 56,150\"/><circle class=\"dt\" cx=\"45\" cy=\"135\" r=\"2.4\"/><line class=\"pl\" x1=\"29\" y1=\"150\" x2=\"61\" y2=\"150\"/><line class=\"gd\" x1=\"31\" y1=\"150\" x2=\"26\" y2=\"156\"/><line class=\"gd\" x1=\"37\" y1=\"150\" x2=\"32\" y2=\"156\"/><line class=\"gd\" x1=\"43\" y1=\"150\" x2=\"38\" y2=\"156\"/><line class=\"gd\" x1=\"49\" y1=\"150\" x2=\"44\" y2=\"156\"/><line class=\"gd\" x1=\"55\" y1=\"150\" x2=\"50\" y2=\"156\"/><polygon class=\"a0\" points=\"315,135 304,150 326,150\"/><circle class=\"dt\" cx=\"315\" cy=\"135\" r=\"2.4\"/><circle class=\"a0\" cx=\"310\" cy=\"153.5\" r=\"3\"/><circle class=\"a0\" cx=\"320\" cy=\"153.5\" r=\"3\"/><line class=\"pl\" x1=\"299\" y1=\"157\" x2=\"331\" y2=\"157\"/><line class=\"gd\" x1=\"301\" y1=\"157\" x2=\"296\" y2=\"163\"/><line class=\"gd\" x1=\"307\" y1=\"157\" x2=\"302\" y2=\"163\"/><line class=\"gd\" x1=\"313\" y1=\"157\" x2=\"308\" y2=\"163\"/><line class=\"gd\" x1=\"319\" y1=\"157\" x2=\"314\" y2=\"163\"/><line class=\"gd\" x1=\"325\" y1=\"157\" x2=\"320\" y2=\"163\"/><circle class=\"dt\" cx=\"45\" cy=\"135\" r=\"3.3\"/><text class=\"tl\" x=\"37\" y=\"128\" text-anchor=\"end\">A</text><circle class=\"dt\" cx=\"315\" cy=\"135\" r=\"3.3\"/><text class=\"tl\" x=\"323\" y=\"128\" text-anchor=\"start\">B</text><circle class=\"dt\" cx=\"180\" cy=\"0\" r=\"3.3\"/><text class=\"tl\" x=\"188\" y=\"-7\" text-anchor=\"start\">C</text><line class=\"cS\" x1=\"180\" y1=\"-48\" x2=\"180\" y2=\"-11\"/><polygon class=\"tS\" points=\"180,-4 176.9,-11.4 183.1,-11.4\"/><text class=\"tS\" x=\"180\" y=\"-54\" text-anchor=\"middle\">10 kN</text></svg>"};   // grafi v razlagah: id -> SVG (figures/*.js); vprašanje ima fig (v razlagi) ali givenFig (nad odgovori)
function FigView({ id, bare }) {
  const svg = FIGS[id];
  if (!svg) return null;
  return <div className={"ix-fig ix-fade" + (bare ? " bare" : "")} dangerouslySetInnerHTML={{ __html: svg }} />;
}
const CHARS = {"CHARACTERS":[{"id":"smith","unlock":1,"name":"Adam Smith","title":"Nevidna roka","desc":"Uravnotežen začetnik: solidno življenje, zanesljiv udarec, brez muh.","stats":{"hp":110,"atk":10,"crit":12,"streak":0.1},"ability":{"id":"underdog","name":"Nevidna roka","desc":"Pasivno: +15 % škode, ko imaš manj HP od povprečja nasprotnikov."}},{"id":"keynes","unlock":2,"name":"J. M. Keynes","title":"Stimulus","desc":"Zapravlja brez zadržkov: močan udarec, a manj življenja.","stats":{"hp":95,"atk":13,"crit":12,"streak":0.1},"ability":{"id":"stimulus","name":"Stimulus","desc":"Aktivno (1×): takoj +25 HP."}},{"id":"marx","unlock":4,"name":"Karl Marx","title":"Kapital","desc":"Trmast in vzdržljiv: največ življenja, šibkejši udarec.","stats":{"hp":135,"atk":9,"crit":8,"streak":0.1},"ability":{"id":"rage","name":"Revolucija","desc":"Pasivno: +40 % škode, ko imaš manj kot 30 % HP."}},{"id":"thatcher","unlock":6,"name":"Margaret Thatcher","title":"Privatizacija","desc":"Ne popušča: veliko življenja, dosleden udarec, malo kritikov.","stats":{"hp":125,"atk":10,"crit":8,"streak":0.12},"ability":{"id":"iron","name":"Železna lady","desc":"Pasivno: prejeta škoda −15 %."}},{"id":"buffett","unlock":8,"name":"Warren Buffett","title":"Dolgoročni vlagatelj","desc":"Počasi, a zanesljivo: ogromno življenja, obresti na serijo.","stats":{"hp":130,"atk":8,"crit":8,"streak":0.18},"ability":{"id":"compound","name":"Obrestne obresti","desc":"Pasivno: vsak pravilen odgovor +3 HP."}},{"id":"gates","unlock":10,"name":"Bill Gates","title":"Antivirus","desc":"Programer: uravnotežen, malo boljši kritiki, požarni zid.","stats":{"hp":105,"atk":10,"crit":18,"streak":0.1},"ability":{"id":"nocrit","name":"Požarni zid","desc":"Pasivno: kritiki nasprotnikov proti tebi štejejo kot navaden udarec."}},{"id":"huang","unlock":12,"name":"Jensen Huang","title":"Računska moč","desc":"Vsak zaporedni pravilni odgovor je občutno močnejši; in zna goljufati.","stats":{"hp":100,"atk":9,"crit":10,"streak":0.25},"ability":{"id":"cheat","name":"Goljufija","desc":"Aktivno (1×): pokaže pravilni odgovor pri trenutnem vprašanju."}},{"id":"musk","unlock":14,"name":"Elon Musk","title":"Inovator","desc":"Nepredvidljiv: veliko kritikov, hitro zgori, odštekane ideje.","stats":{"hp":90,"atk":10,"crit":30,"streak":0.08},"ability":{"id":"allin","name":"Vse ali nič","desc":"Aktivno (1×): naslednji odgovor dela 3× škodo, če je pravilen; če je napačen, izgubiš 20 HP."}},{"id":"trump","unlock":16,"name":"Donald Trump","title":"Špekulant","desc":"Vse ali nič: najmočnejši udarec, najmanj življenja.","stats":{"hp":85,"atk":14,"crit":15,"streak":0.08},"ability":{"id":"tariff","name":"Tarife","desc":"Aktivno (1×): vsi nasprotniki takoj izgubijo 15 HP, ščit ne pomaga."}}],"ITEMS":[{"id":"svincnik","unlock":1,"name":"Svinčnik","desc":"Klasika: +1 napad, +5 HP","mod":{"atk":1,"hp":5}},{"id":"zvezek","unlock":1,"name":"Zvezek","desc":"Urejeni zapiski: kazen šele pri 3 zaporednih napačnih (namesto 2)","mod":{"penaltyAt":3}},{"id":"macbook","unlock":3,"name":"MacBook","desc":"Za napredne: +12 % kritik","mod":{"crit":12}},{"id":"airpods","unlock":5,"name":"AirPods Max","desc":"Fokus: +8 % serije na zaporedni pravilni odgovor","mod":{"streak":0.08}},{"id":"redbull","unlock":7,"name":"Red Bull","desc":"Poživilo: +25 % škode pri odgovoru v 15 s","mod":{"quick":0.25}},{"id":"vrecka","unlock":9,"name":"Nikotinska vrečka","desc":"Zadet: +3 napad, −15 HP","mod":{"atk":3,"hp":-15}},{"id":"kavica","unlock":11,"name":"Kavica","desc":"Blažje poživilo: +12 % škode pri hitrem odgovoru, +10 HP","mod":{"quick":0.12,"hp":10}},{"id":"toast","unlock":13,"name":"Kapital toast","desc":"Sit in miren: +35 HP","mod":{"hp":35}},{"id":"burger","unlock":15,"name":"Kapital burger","desc":"Vsak 2. zaporedni pravilni odgovor vrne 10 HP","mod":{"heal":10,"healEvery":2}},{"id":"ucbenik","unlock":17,"name":"Učbenik","desc":"Ščit: prejeta škoda −15 %","mod":{"shield":0.15}},{"id":"plonkec","unlock":18,"name":"Plonkec","desc":"3× na match skrije en napačen odgovor","mod":{"hints":3}}],"BASIC":{"id":"basic","name":"Študent","title":"Osnovna bitka","desc":"Vsi enaki: 100 HP, napad 10, kritik 10 %, serija +10 %, vsak 3. zaporedni pravilni +5 HP.","stats":{"hp":100,"atk":10,"crit":10,"streak":0.1},"heal":5,"healEvery":3},"XP_RULES":{"attempt":10,"match":40,"win":60},"LEVELS":[0,100,250,450,700,1000,1350,1750,2200,2700,3250,3850,4500,5200,5950,6750,7600,8500]};        // liki in loadouti za bitko (characters.js)

/* ---- Matematični zapis (KaTeX): samo svežnji s FACULTY.katex (FS). KaTeX naloži vstopna datoteka svežnja (dist/fs/preview-entry.jsx)
   v window.katex; EF ga nima in ne razčlenjuje $ (EF vsebina ima navaden znak $). $...$ v vrstici, $$...$$ samostojno, \$ = znak $.
   Isto pravilo preverja build.js (tex-lint.js), zato se vsak izraz prevede. ---- */
const TEX_ON = !!FACULTY.katex;
const TEX_RE = /\\\$|\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
const texCache = new Map();
const texDec = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
function texSplit(s) {
  const out = []; let last = 0, m;
  const re = new RegExp(TEX_RE.source, "g");
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    if (m[0] === "\\$") out.push({ text: "$" });
    else out.push({ math: m[1] != null ? m[1] : m[2], display: m[1] != null });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}
const texHas = (s) => TEX_ON && typeof s === "string" && s.indexOf("$") >= 0 && typeof window !== "undefined" && !!window.katex;
function texRender(src, display) {
  const k = (display ? "D:" : "i:") + src;
  let h = texCache.get(k);
  if (h == null) {
    try { h = window.katex.renderToString(src, { displayMode: display, throwOnError: false, output: "html" }); }
    catch (e) { h = src.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    texCache.set(k, h);
  }
  return h;
}
/* navadno besedilo -> besedilo + izrazi (EF in besedilo brez $: nespremenjen niz) */
function tx(s) {
  if (!texHas(s)) return s;
  return texSplit(s).map((seg, i) => (seg.math == null ? seg.text : <span key={i} className={seg.display ? "ix-tex ix-texd" : "ix-tex"} dangerouslySetInnerHTML={{ __html: texRender(seg.math, seg.display) }} />));
}
/* HTML (zapiski, given, namig, htmlExpl): izrazi samo v besedilu med oznakami */
function texHtml(html) {
  if (!texHas(html)) return html;
  return html.split(/(<[^>]*>)/).map((run, i) => (i % 2 ? run : texSplit(run).map((seg) => (seg.math == null ? seg.text : texRender(texDec(seg.math), seg.display))).join(""))).join("");
}

const YEARS = [...new Set(DATA.map((s) => s.year))].sort();

const TIER = {
  S: { label: "S", bg: "var(--terra)", fg: "#fff" },
  A: { label: "A", bg: "var(--ink)", fg: "var(--paper)" },
  B: { label: "B", bg: "var(--teal)", fg: "#fff" },
  C: { label: "C", bg: "#b9b2a3", fg: "var(--ink)" },
};

/* ---- obstojno shranjevanje napredka (localStorage + fallback) ---- */
/* Nastavitve, ki so vezane na sveženj fakultete (/ in /fs/ si delita localStorage): pri FS dobijo predpono FACULTY.storePrefix
   (indeks.year -> indeks.fs.year). Statistika (stats, qstat, mixuse, rankedseen, resume, readpos ...) je ključena po poteh z
   ID-ji s predpono »fs-«, zato ostane skupna; prav tako tema, zvok, naprava in seja Supabase. */
const STORE_LOCAL = ["indeks.year", "indeks.smer", "indeks.fold.v1", "indeks.news.v1"];
const skey = (k) => (FACULTY.storePrefix && STORE_LOCAL.indexOf(k) >= 0 ? FACULTY.storePrefix + k.slice(7) : k);
const store = (() => {
  let mem = {};
  let ok = false;
  try { localStorage.setItem("__ix_t", "1"); localStorage.removeItem("__ix_t"); ok = true; } catch (e) { ok = false; }
  return {
    get(k, d) { k = skey(k); try { if (ok) { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } } catch (e) {} return k in mem ? mem[k] : d; },
    set(k, v) { k = skey(k); try { if (ok) { localStorage.setItem(k, JSON.stringify(v)); return; } } catch (e) {} mem[k] = v; },
  };
})();
const STATS_KEY = "indeks.stats.v1";
const MIX_KEY = "indeks.mixuse.v1";
const READ_KEY = "indeks.readpos.v1";
const CHECK_KEY = "indeks.checklist.v1";
const AUDIO_KEY = "indeks.audio.v1";      // položaj poslušanja zvočnih razlag po epizodi (lokalno + user_metadata.audiopos)  // osebni seznam opravil na profilu (prijave na kolokvije ipd.)    // zaznamek v zapiskih (zadnje prebrano mesto) po delu
const RESUME_KEY = "indeks.resume.v1";   // nedokončani kvizi (vrstni red vprašanj, odgovori) po kompletu
const RANKED_N = 10;                     // ranked: število vprašanj
const RANKED_SECONDS = 600;              // ranked: časovna omejitev (10 min)
const RANKED_MIN_RUNS = 5;               // ranked: najmanj rešenih za uvrstitev na lestvico
const RANKED_FORMULAS = FACULTY.rankedFormulas;  // ranked: brez slovarčka in formul, razen formul pri statistiki (statistični priročnik je dovoljen na izpitu)
/* Fraunces nariše makron (ȳ, x̄) zamaknjen v desno čez oklepaj; v serifnih naslovih ga zamenjamo s kombinirano nadčrto U+0305, ki jo pisava postavi pravilno. */
/* Vprašanja s trditvami v besedilu ("Kaj je pravilno? a) ... b) ... c) ...") - trditve prikažemo po vrsti, vsako v svoji vrstici. */
function splitStem(stem) {
  const re = /(?:^|\s)(?:\(?([a-e])\)|(\d)\))\s+/g; let m; const marks = [];
  while ((m = re.exec(stem || ""))) marks.push({ k: m[1] || m[2], i: m.index, len: m[0].length });
  if (marks.length < 3) return null;
  const keys = marks.map((x) => x.k).join(""), seq = /^[a-e]$/.test(marks[0].k) ? "abcde" : "123456789";
  if (keys !== seq.slice(0, marks.length)) return null;
  const items = marks.map((x, j) => ({ k: x.k, text: stem.slice(x.i + x.len, j + 1 < marks.length ? marks[j + 1].i : undefined).trim().replace(/[;,]$/, "") }));
  return { lead: stem.slice(0, marks[0].i).trim(), items };
}
function StemText({ text }) {
  const sp = splitStem(text);
  if (!sp) return tx(serifBars(text));
  return (
    <>
      {sp.lead && <div style={{ marginBottom: 10 }}>{tx(serifBars(sp.lead))}</div>}
      <div style={{ display: "grid", gap: 6, fontSize: 17, fontWeight: 500, lineHeight: 1.4 }}>
        {sp.items.map((it) => <div key={it.k} style={{ display: "flex", gap: 10 }}><span style={{ color: "var(--terra)", fontWeight: 800, minWidth: 22 }}>{it.k})</span><span>{tx(serifBars(it.text))}</span></div>)}
      </div>
    </>
  );
}
const serifBars = (s) => (typeof s === "string" ? s.replace(/ȳ/g, "y\u0305").replace(/Ȳ/g, "Y\u0305").replace(/\u0304/g, "\u0305").replace(/ŷ/g, "y\u0302").replace(/Ŷ/g, "Y\u0302") : s);
/* Ranked točke in rank (ista formula je v bazi: supabase/ranked-tocke.sql, funkciji ranked_points in ranked_delta).
   Točke na vprašanje: pravilen odgovor 100 + do 50 za hitrost (linearno v okviru RANKED_Q_SECONDS), napačen 0.
   Sprememba ranka na test: 20 · (pravilni − polovica) + bonus/10; rank dela = vsota (ne pod 0), nazivi po pragih. */
const RANKED_Q_SECONDS = 60;
/* Nazivi: vsak zahteva rank dela IN formo v zadnjih 10 testih (povprečje pravilnih, pri najvišjih tudi povprečen čas).
   Rank je seštevek (odličen test 10/10 v 5 min = +125, največ +150), forma je trenutna: če pade, pade tudi naziv, rank ostane.
   [ime, najmanjši rank, najmanjši % zadnjih 10, največ sekund zadnjih 10 (null = brez pogoja)] */
const RANKED_RANKS = [["Bruc", 0, 0, null], ["Študent", 150, 0, null], ["Absolvent", 300, 60, null], ["Diplomant", 450, 70, null], ["Magister", 600, 75, null], ["Doktor", 1000, 85, null], ["Profesor", 1600, 90, 360], ["Dekan", 2500, 95, 300]];
const rankedQPoints = (ok, sec) => (ok ? 100 + Math.round(50 * Math.max(0, 1 - sec / RANKED_Q_SECONDS)) : 0);
const rankedEstPoints = (r) => (r.points != null ? r.points : r.correct * 100 + Math.round(r.correct * 50 * Math.max(0, 1 - r.seconds / (RANKED_Q_SECONDS * r.total))));
const rankedDelta = (correct, total, points) => Math.round(20 * (correct - total / 2)) + Math.floor((points - 100 * correct) / 10);
const rankOk = (t, rating, pct, sec) => rating >= t[1] && (pct == null ? t[2] === 0 : pct >= t[2]) && (t[3] == null || (sec != null && sec <= t[3]));
const rankName = (rating, pct, sec) => { let n = RANKED_RANKS[0][0]; for (const t of RANKED_RANKS) if (rankOk(t, rating, pct, sec)) n = t[0]; return n; };
/* Naslednji naziv in kaj zanj manjka (besedilo). */
const rankNext = (rating, pct, sec) => {
  const cur = RANKED_RANKS.findIndex((t) => t[0] === rankName(rating, pct, sec));
  const t = RANKED_RANKS[cur + 1]; if (!t) return null;
  const need = [];
  if (rating < t[1]) need.push(`še ${t[1] - rating} ELO`);
  if (t[2] > 0 && (pct == null || pct < t[2])) need.push(`≥ ${t[2]} % v zadnjih 10`);
  if (t[3] != null && (sec == null || sec > t[3])) need.push(`povprečen čas ≤ ${fmtTime(t[3])}`);
  return [t[0], need.join(", ") || "izpolnjeno"];
};
/* Ranked: izbira je enakomerno naključna in NE upošteva znanja (kot na izpitu). Edina utež: že videna vprašanja tega dela
   (shranjeno v brskalniku) skoraj ne pridejo ponovno, dokler je dovolj nevidenih. Zgodovina obsega vsa vprašanja razen
   rezerve za RANKED_RESERVE iger, da izbira ostane naključna (ne vrtijo se isti kompleti), vsaj pa zadnjih RANKED_RECENT iger. */
const RANKED_RECENT = 3;
const RANKED_RESERVE = 4;
const RANKED_SEEN_KEY = "indeks.rankedseen.v1";
function rankedSample(pool, n, partKey) {
  const seen = new Set((store.get(RANKED_SEEN_KEY, {})[partKey]) || []);
  const pick = (from, k) => {
    const items = from.map((q) => ({ q, w: seen.has(qid(q)) ? 0.05 : 1 }));
    const res = [];
    k = Math.min(k, items.length);
    for (let j = 0; j < k; j++) {
      let tot = 0;
      for (const it of items) tot += it.w;
      let r = Math.random() * tot, idx = items.length - 1;
      for (let i = 0; i < items.length; i++) { r -= items[i].w; if (r <= 0) { idx = i; break; } }
      res.push(items[idx].q);
      items.splice(idx, 1);
    }
    return res;
  };
  const out = withOneMatch(pool, Math.min(n, pool.length), pick);
  const all = store.get(RANKED_SEEN_KEY, {});
  all[partKey] = out.map(qid).concat(all[partKey] || []).slice(0, Math.max(n * RANKED_RECENT, pool.length - n * RANKED_RESERVE));
  store.set(RANKED_SEEN_KEY, all);
  return out;
}
const isMatchQ = (q) => q.type === "match" && Array.isArray(q.pairs) && q.pairs.length >= 3;
const MATCH_MULT = 1.5;   // naloga povezovanja: 1,5× točk (ranked) in 1,5× škoda/točke (1v1)
const rankedPool = (part) => part.decks.flatMap((d) => d.questions).filter((q) => (q.options && q.options.length >= 2) || isMatchQ(q));
/* V vsak ranked/1v1 niz vzamemo največ eno nalogo povezovanja (če obstaja) na naključno mesto; pick(items, k) izbere k elementov. */
function withOneMatch(pool, n, pick) {
  const m = pool.filter(isMatchQ), rest = pool.filter((q) => !isMatchQ(q));
  if (!m.length || n < 2 || !rest.length) return pick(pool.filter((q) => !isMatchQ(q)).length >= n ? rest : pool, n);
  const out = pick(rest, Math.min(n - 1, rest.length));
  out.splice(Math.floor(Math.random() * (out.length + 1)), 0, pick(m, 1)[0]);
  return out;
}
/* Nedokončan kviz: shranimo celoten potek (največ 12 kompletov, največ 14 dni). */
function loadResume() { return store.get(RESUME_KEY, {}); }
function saveResume(key, state) {
  const all = loadResume(); const now = Date.now();
  Object.keys(all).forEach((k) => { if (now - (all[k].u || 0) > 14 * 86400000) delete all[k]; });
  if (state) all[key] = { ...state, u: now }; else delete all[key];
  const keys = Object.keys(all).sort((a, b) => (all[b].u || 0) - (all[a].u || 0)).slice(0, 12);
  const out = {}; keys.forEach((k) => { out[k] = all[k]; });
  store.set(RESUME_KEY, out);
}
const fmtTime = (sec) => { sec = Math.max(0, sec | 0); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

/* ---- Supabase: računi + oblačna statistika ---- */
const SUPABASE_URL = "https://fdcnkqjbuatsisznqcos.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkY25rcWpidWF0c2lzem5xY29zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU1OTY2NDQsImV4cCI6MjEwMTE3MjY0NH0.WVm1CEcJAq_V4yYJPHYo6nYUJA6xlwokjLoWDhZF5NE";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
/* Ponastavitev gesla: povezava iz e-pošte vodi na koren strani z žetoni v #hash (type=recovery). supabase-js ustvari sejo,
   počisti hash in sproži PASSWORD_RECOVERY -> odpremo obrazec za novo geslo (#/novo-geslo). Poslušalec je tu (ne v komponenti),
   da dogodka ne zamudimo, preden se App naloži. redirectTo ne sme imeti svojega #, ker Supabase žetone doda za drugi #. */
const RESET_REDIRECT = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "https://indeksapp.com/";
supabase.auth.onAuthStateChange((event) => {
  if (event === "PASSWORD_RECOVERY") setTimeout(() => { window.location.hash = "#/novo-geslo"; }, 0);
  if (event === "SIGNED_OUT") setTimeout(() => playerClose(), 0);   // ob odjavi (ročni ali z druge naprave) ustavi podcast
});

function useAuth() {
  const [session, setSession] = useState(undefined); // undefined = nalagam, null = odjavljen
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s || null));
    return () => sub.subscription.unsubscribe();
  }, []);
  const signOut = useCallback(() => supabase.auth.signOut(), []);
  return { session: session === undefined ? null : session, loading: session === undefined, signOut };
}

/* JSON z urejenimi ključi: Supabase (jsonb) vrne ključe v drugem vrstnem redu kot lokalni zapis,
   zato navaden JSON.stringify istega poskusa ne prepozna kot dvojnika. */
function canon(v) {
  if (Array.isArray(v)) return "[" + v.map(canon).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canon(v[k])).join(",") + "}";
  return JSON.stringify(v);
}

/* Združi dve statistiki: za vsak deck poveže poskuse in odstrani dvojnike. */
function mergeStats(a, b) {
  const out = {};
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  keys.forEach((k) => {
    const aa = (a && a[k] && a[k].attempts) || [];
    const bb = (b && b[k] && b[k].attempts) || [];
    const seen = new Set();
    const attempts = [];
    const byT = new Map(); // sprotno zapisani poskusi: isti t = isti poskus, obvelja bolj napredovan
    [...aa, ...bb].forEach((at) => {
      if (at && at.t != null && at.answered != null) {
        const ex = byT.get(at.t);
        if (!ex) { byT.set(at.t, at); attempts.push(at); return; }
        const newer = (at.answered || 0) > (ex.answered || 0) || ((at.answered || 0) === (ex.answered || 0) && (at.u || 0) > (ex.u || 0));
        if (newer) { attempts[attempts.indexOf(ex)] = at; byT.set(at.t, at); }
        return;
      }
      const id = canon(at);
      if (seen.has(id)) return;
      seen.add(id);
      attempts.push(at);
    });
    attempts.sort((x, y) => (x.t || 0) - (y.t || 0));
    out[k] = { attempts };
  });
  return out;
}

/* Statistika: lokalni cache (po uporabniku) + sinhronizacija v oblak.
   Zapisi in nalaganja se ZDRUŽUJEJO (ne prepisujejo), da nič ne izgine med napravami. */
function useCloudStats(userId) {
  const [stats, setStats] = useState({});
  const ref = useRef({});
  const timer = useRef(null);
  const localKey = userId ? "indeks.stats." + userId : STATS_KEY;
  const apply = useCallback((next) => { ref.current = next; setStats(next); store.set(localKey, next); }, [localKey]);
  const fetchCloud = useCallback(async () => {
    const { data, error } = await supabase.from("user_stats").select("stats").eq("user_id", userId).maybeSingle();
    if (error) { console.warn("indeks stats: napaka pri branju:", error.message); return null; }
    return (data && data.stats) || {};
  }, [userId]);

  // Prvo nalaganje + osvežitev, ko se zavihek spet aktivira (računalnik dobi telefonove poskuse in obratno).
  useEffect(() => {
    const cached = store.get(localKey, {});
    ref.current = cached; setStats(cached);
    if (!userId) return;
    let cancelled = false;
    const sync = async () => {
      const cloud = await fetchCloud();
      if (cancelled || cloud == null) return;
      const merged = mergeStats(ref.current, cloud);
      apply(merged);
      if (canon(merged) !== canon(cloud)) {
        const { error } = await supabase.from("user_stats").upsert({ user_id: userId, stats: merged, updated_at: new Date().toISOString() });
        if (error) console.warn("indeks stats: napaka pri zapisu (uskladitev):", error.message);
      }
    };
    sync();
    const onVis = () => { if (document.visibilityState === "visible") sync(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelled = true; document.removeEventListener("visibilitychange", onVis); };
  }, [userId, localKey, fetchCloud, apply]);

  const record = useCallback((key, res) => {
    const prev = ref.current;
    const cur = prev[key] || { attempts: [] };
    const at = { t: Date.now(), ...res };
    const idx = res.t != null ? cur.attempts.findIndex((x) => x.t === res.t) : -1;
    const list = idx >= 0 ? cur.attempts.map((x, k) => (k === idx ? at : x)) : [...cur.attempts, at];
    const next = { ...prev, [key]: { attempts: list } };
    apply(next);
    if (!userId) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      // preberi-združi-zapiši, da ne povozimo poskusov z druge naprave
      const cloud = await fetchCloud();
      const merged = mergeStats(cloud || {}, ref.current);
      const { error } = await supabase.from("user_stats").upsert({ user_id: userId, stats: merged, updated_at: new Date().toISOString() });
      if (error) console.warn("indeks stats: napaka pri shranjevanju:", error.message);
      else apply(merged);
    }, 1000);
  }, [userId, apply, fetchCloud]);

  return { stats, record };
}

/* ---- Čas učenja po predmetu ----
   Meri AKTIVNI čas: kviz, zapiski ali kartice predmeta na vidnem zavihku z interakcijo v zadnjih 60 s, ali predvajanje
   zvočne razlage predmeta. Korak je omejen (TIME_MAX_STEP), da spanje računalnika ali zamrznjen zavihek ne doda ur.
   Dva zavihka hkrati ne štejeta dvakrat (TIME_LOCK: šteje samo zavihek, ki je zadnji tiktaknil).
   Shranjeno samo lokalno v brskalniku po uporabniku: { "sem/predmet": { "LLLL-MM-DD": sekunde } }.
   TIME_CLOUD = false: sinhronizacija v oblak čaka na dopolnitev politike zasebnosti (čas učenja ni naveden med učnimi podatki). */
const TIME_ON = true, TIME_CLOUD = false;
const TIME_IDLE = 60e3, TIME_TICK = 5e3, TIME_MAX_STEP = 10e3, TIME_MAX_STEP_AUDIO = 65e3, TIME_LOCK = "indeks.time.tab";
const TIME_TAB = Math.random().toString(36).slice(2);
const timeStoreKey = (uid) => "indeks.time." + (uid || "anon");
const dayKey = (t) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
function timeAdd(uid, subjKey, sec, now) {
  const all = store.get(timeStoreKey(uid), {});
  const s = all[subjKey] || (all[subjKey] = {});
  const k = dayKey(now);
  s[k] = Math.round(((s[k] || 0) + sec) * 10) / 10;
  store.set(timeStoreKey(uid), all);
}
/* skupaj, zadnjih 7 dni (danes in 6 dni nazaj) in prvi izmerjeni dan za predmet */
function timeOf(uid, subjKey, now = Date.now()) {
  const days = store.get(timeStoreKey(uid), {})[subjKey] || {};
  const from = dayKey(now - 6 * 864e5);
  let total = 0, week = 0, first = null;
  Object.keys(days).forEach((d) => { total += days[d]; if (d >= from) week += days[d]; if (!first || d < first) first = d; });
  return { total, week, first };
}
/* Ocena časa kvizov iz poskusov (od začetka do zadnjega odgovora, največ 20 min na poskus) PRED začetkom merjenja */
function quizTimeEstimate(stats, prefix, beforeDay) {
  let sec = 0;
  Object.keys(stats || {}).forEach((k) => {
    if (k.indexOf(prefix) !== 0) return;
    ((stats[k] && stats[k].attempts) || []).forEach((a) => {
      if (!a || !a.t || !a.u || a.u <= a.t) return;
      if (beforeDay && dayKey(a.t) >= beforeDay) return;
      sec += Math.min(a.u - a.t, 20 * 60e3) / 1000;
    });
  });
  return sec;
}
const fmtDur = (sec) => { sec = Math.round(sec || 0); const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h ? h + " h" + (m ? " " + m + " min" : "") : (m || (sec ? "<1" : "0")) + " min"; };
function useStudyTime(routeRef, userId) {
  useEffect(() => {
    if (!TIME_ON) return;
    let last = Date.now(), lastAct = Date.now();
    const act = () => { lastAct = Date.now(); };
    const evs = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"];
    evs.forEach((e) => window.addEventListener(e, act, { passive: true, capture: true }));
    const id = setInterval(() => {
      const now = Date.now(), dt = now - last; last = now;
      const r = routeRef.current || {};
      const playing = !!(PLAYER.ep && PLAYER.a && !PLAYER.a.paused && PLAYER.ctx && PLAYER.ctx.sem);
      let key = null, max = TIME_MAX_STEP;
      if (["quiz", "notes", "cards"].indexOf(r.view) >= 0 && r.sem && r.subj && document.visibilityState === "visible" && now - lastAct < TIME_IDLE) key = r.sem + "/" + r.subj;
      else if (playing) { key = PLAYER.ctx.sem + "/" + PLAYER.ctx.subj; max = TIME_MAX_STEP_AUDIO; }
      if (!key) return;
      const lock = store.get(TIME_LOCK, null);
      if (lock && lock.id !== TIME_TAB && now - lock.t < 2 * TIME_TICK) return;   // drug zavihek že šteje
      store.set(TIME_LOCK, { id: TIME_TAB, t: now });
      timeAdd(userId, key, Math.min(dt, max) / 1000, now);
    }, TIME_TICK);
    return () => { clearInterval(id); evs.forEach((e) => window.removeEventListener(e, act, { capture: true })); };
  }, [routeRef, userId]);
}

/* Nova različica: GitHub Pages drži index.html do 10 min v predpomnilniku, zato uporabnik lahko ure dolgo
   uporablja star bundle. Ob fokusu in vsakih 15 min preverimo v=hash v svežem index.html in ponudimo osvežitev. */
function useUpdateCheck() {
  const [newer, setNewer] = useState(false);
  useEffect(() => {
    const sc = document.querySelector('script[src*="preview.js"]');
    const m0 = sc && /v=([a-z0-9]+)/.exec(sc.getAttribute("src") || "");
    const cur = m0 ? m0[1] : null;
    if (!cur) return;
    let stop = false;
    const check = async () => {
      try {
        const r = await fetch(window.location.pathname + "?_=" + Date.now(), { cache: "no-store" });
        const t = await r.text();
        const m = /preview\.js\?v=([a-z0-9]+)/.exec(t);
        if (!stop && m && m[1] !== cur) setNewer(true);
      } catch (e) {}
    };
    const onVis = () => { if (document.visibilityState === "visible") check(); };
    const t0 = setTimeout(check, 4000);
    const id = setInterval(check, 15 * 60 * 1000);
    document.addEventListener("visibilitychange", onVis);
    return () => { stop = true; clearTimeout(t0); clearInterval(id); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return newer;
}

/* Slovarček: globalno vklopljen/izklopljen (shranjeno v brskalniku). */
const GlossCtx = React.createContext(true);

/* Povprečja vseh uporabnikov (anonimno, agregat iz Supabase funkcije community_stats).
   Če funkcija še ne obstaja, ostane null in primerjava se ne prikaže. */
function useCommunity(userId) {
  const [comm, setComm] = useState(null);
  useEffect(() => {
    if (!userId) { setComm(null); return; }
    let cancelled = false;
    const load = async () => {
      const { data, error } = await supabase.rpc("community_stats");
      if (error) { console.warn("indeks skupnost: " + error.message); return; }
      if (!cancelled && data) setComm(data);
    };
    load();
    const onVis = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelled = true; document.removeEventListener("visibilitychange", onVis); };
  }, [userId]);
  return comm;
}
const commDeck = (comm, key) => (comm && comm.decks && comm.decks[key]) || null;
/* Povprečje skupnosti za podan letnik (ponderirano s številom uporabnikov pri posameznem kompletu). */
function commYearAvg(comm, year) {
  if (!comm || !comm.decks) return null;
  const sems = new Set(DATA.filter((s) => !year || s.year === year).map((s) => s.id));
  let w = 0, sum = 0;
  Object.keys(comm.decks).forEach((k) => { if (sems.has(k.split("/")[0])) { const d = comm.decks[k]; w += d.users; sum += d.users * d.avg; } });
  return w ? Math.round(sum / w) : null;
}

/* Uporabniško ime: 3-20 znakov (črke, številke . _ -), brez neprimernih besed (po normalizaciji: šumniki -> ascii,
   0->o 1->i 3->e 4->a 5->s 7->t). Enako pravilo preverja tudi funkcija set_username v bazi. */
const BANNED_NAMES = ["kurac", "kurc", "kurb", "kurv", "pizd", "pick", "jeb", "fuk", "fuck", "drka", "peder", "pedr", "cigan", "cefur",
  "prasic", "prasec", "sranje", "hitler", "nacist", "nazi", "penis", "vagin", "klitor", "seks", "sex", "porn",
  "nigg", "negr", "shit", "bitch", "cunt", "dick", "cock", "pussy", "whore", "slut", "rape"];
function normName(x) {
  return (x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
    .replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/7/g, "t").replace(/8/g, "b").replace(/[^a-z]/g, "");
}
function checkUsername(u) {
  const v = (u || "").trim();
  if (v.length < 3 || v.length > 20) return "Uporabniško ime naj ima 3–20 znakov.";
  if (!/^[A-Za-z0-9_.-]+$/.test(v)) return "Dovoljene so le črke, številke, pika, podčrtaj in pomišljaj.";
  if (!/[A-Za-z]/.test(v)) return "Uporabniško ime naj vsebuje vsaj eno črko.";
  const n = normName(v);
  if (BANNED_NAMES.some((b) => n.includes(normName(b)))) return "To uporabniško ime ni dovoljeno.";
  return null;
}
const displayName = (user) => (user && user.user_metadata && user.user_metadata.username) || (user && user.email) || "";
/* Shrani uporabniško ime: v profil (RPC set_username preveri obliko, filter in unikatnost) in v metapodatke računa (za prikaz). */
async function saveUsername(name) {
  const local = checkUsername(name);
  if (local) return { error: local };
  const { data, error } = await supabase.rpc("set_username", { p_username: name.trim() });
  if (error) return { error: /function.*set_username|schema cache/i.test(error.message) ? "Uporabniška imena še niso vklopljena (supabase/username.sql)." : error.message.replace(/^.*?: /, "") };
  await supabase.auth.updateUser({ data: { username: data } }).catch(() => {});
  return { username: data };
}

function mapAuthErr(error) {
  const m = (error.message || "").toLowerCase();
  if (m.includes("rate limit") || /after \d+ seconds/.test(m) || m.includes("too many"))
    return "Preveč poskusov v kratkem času. Počakaj nekaj minut in poskusi znova.";
  if (m.includes("not authorized") || m.includes("smtp") || m.includes("sending") || m.includes("error sending"))
    return "Pošiljanje e-pošte trenutno ne deluje. Poskusi kasneje ali piši na " + TERMS_CONTACT + ".";
  if (m.includes("different from the old") || m.includes("same password"))
    return "Novo geslo mora biti drugačno od starega.";
  if (m.includes("already registered") || m.includes("already exists") || m.includes("user already"))
    return "Ta e-naslov je že registriran. Prijavi se.";
  if (m.includes("invalid") || m.includes("credentials"))
    return "Napačen e-naslov ali geslo.";
  if (m.includes("not confirmed") || m.includes("confirm"))
    return "Račun še ni potrjen. Klikni povezavo v e-pošti.";
  if (m.includes("weak") || m.includes("at least") || m.includes("password"))
    return "Geslo je prešibko (vsaj 6 znakov).";
  if (m.includes("signups") || m.includes("not allowed") || m.includes("disabled"))
    return "Registracija je trenutno zaprta.";
  return error.message || "Napaka. Poskusi znova.";
}

/* Preverjanje e-naslova ob registraciji: oblika, tipkarske napake v pogostih domenah (gmail.vom -> gmail.com)
   in nenavadne končnice. Vrne { err, fix } ali { warn } ali null. */
const MAIL_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "live.com", "icloud.com", "me.com",
  "gmx.com", "gmx.net", "mail.com", "googlemail.com", "siol.net", "t-2.net", "amis.net", "telemach.net", "student.uni-lj.si", "ef.uni-lj.si", "uni-lj.si"];
const MAIL_TLDS = ["com", "si", "net", "org", "eu", "edu", "gov", "info", "io", "co", "biz", "app", "dev",
  "de", "at", "it", "hr", "rs", "ba", "mk", "me", "ch", "fr", "nl", "be", "hu", "cz", "sk", "pl", "es", "pt", "uk",
  "ie", "se", "no", "dk", "fi", "us", "ca", "au", "ru", "ua", "ro", "bg", "gr", "lu", "li", "mt", "cy", "lt", "lv", "ee"];
function editDist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function checkEmail(addr) {
  const a = addr.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/.test(a))
    return { err: "E-naslov ni v pravi obliki (npr. ime@gmail.com)." };
  const [user, dom] = a.split("@");
  const tld = dom.split(".").pop();
  const name = dom.slice(0, -(tld.length + 1));
  if (!MAIL_DOMAINS.includes(dom)) {
    const near = MAIL_DOMAINS.find((kd) => {
      const kt = kd.split(".").pop(), kn = kd.slice(0, -(kt.length + 1));
      if (name === kn) return ["gmail", "icloud"].includes(kn) || !MAIL_TLDS.includes(tld); // gmail.vom, gmail.co
      return tld === kt && editDist(name, kn) <= (kn.length >= 5 ? 2 : 1); // gmial.com, hotmial.com
    });
    if (near) return { err: `Domena "${dom}" ne obstaja - verjetno ${user}@${near}?`, fix: `${user}@${near}` };
  }
  if (!MAIL_TLDS.includes(tld))
    return { warn: `Končnica ".${tld}" je nenavadna - preveri e-naslov. Če je pravilen, klikni "Ustvari račun" še enkrat.` };
  return null;
}

/* Pogoji uporabe in politika zasebnosti: besedilo je v legal/*.md (vstavi ga build.js prek legal.js), strani #/pogoji in #/zasebnost.
   Ob vsebinski spremembi dvigni TERMS_VERSION: prijavljeni uporabniki z drugo različico v user_metadata.terms_version
   dobijo zaslon za ponovno potrditev (TermsGate). Ob registraciji se zapiše v user_metadata (Login). */
const TERMS_VERSION = "2026-11-21";
const TERMS_CONTACT = "leon.spiler@gmail.com";
const LEGAL = {"pogoji":{"title":"Pogoji uporabe","html":"<p>Različica z dne 21. 11. 2026, velja od 21. 11. 2026.</p>\n<h2>1. Kaj je indeks.</h2>\n<p>indeks. (indeksapp.com, v nadaljevanju »aplikacija«) je brezplačen študijski pripomoček s kvizi, zapiski, karticami, zvočnimi razlagami in igrami za študente Ekonomske fakultete Univerze v Ljubljani.</p>\n<p>Aplikacijo kot zasebnik upravlja <b>Leon Špiler</b>, Slovenija (v nadaljevanju »mi«). Kontakt: <b>{{KONTAKT}}</b>.</p>\n<p><b>indeks. je neuraden pripomoček in ni povezan z Ekonomsko fakulteto ali Univerzo v Ljubljani.</b> Fakulteta ga ni pregledala ali odobrila. Imena predmetov in programov uporabljamo samo za opis vsebine.</p>\n<h2>2. Sprejem pogojev</h2>\n<p>Ko ustvariš račun, potrdiš, da si te pogoje prebral in se z njimi strinjaš ter da si seznanjen s <a href=\"#/zasebnost\">Politiko zasebnosti</a>. Brez računa lahko vidiš samo uvodno stran in ta dva dokumenta.</p>\n<h2>3. Račun</h2>\n<ul><li>Račun lahko ustvari oseba, stara vsaj 15 let.</li><li>Podatki ob registraciji morajo biti resnični. Na osebo je dovoljen en račun.</li><li>Za geslo in dostop do računa skrbiš sam. Računa ne deli z drugimi. Če sumiš zlorabo, nam piši.</li><li>Račun lahko kadarkoli izbrišeš sam v profilu (gumb »Izbriši račun«).</li></ul>\n<h2>4. Vsebina aplikacije</h2>\n<ul><li>Vsebina (vprašanja, razlage, zapiski, kartice, grafi, zvočne razlage) je naša lastna študijska pomoč. Pripravljamo jo iz lastnih zapiskov s predavanj in vaj ter javno dostopnih virov.</li><li>Pripravljamo jo skrbno, <b>vendar brez jamstva, da je popolna, pravilna ali posodobljena</b>. Za kolokvije in izpite veljajo uradna gradiva in navodila nosilcev predmetov.</li><li>Vprašanja v aplikaciji niso uradna izpitna vprašanja fakultete in ne napovedujejo, kaj bo na izpitu.</li><li>Če najdeš napako ali meniš, da vsebina krši tvoje pravice (na primer avtorske), nam piši na {{KONTAKT}}. Prijavo pregledamo in sporno vsebino v razumnem roku popravimo ali umaknemo.</li></ul>\n<h2>5. Kaj smeš in česa ne smeš</h2>\n<p>Aplikacijo smeš uporabljati za lastno učenje.</p>\n<p><b>Ni dovoljeno:</b></p>\n<ul><li>kopirati, prodajati, objavljati ali drugače razširjati vsebine aplikacije v celoti ali v večjem delu, na primer v drugih aplikacijah, skupinah ali na spletnih straneh;</li><li>samodejno pobirati vsebine (scraping, boti) ali čezmerno obremenjevati strežnikov;</li><li>goljufati v rangiranih testih, na lestvicah in v areni (skripte, spreminjanje aplikacije, več računov, dogovarjanje izidov);</li><li>dostopati do tujih računov ali podatkov ter izkoriščati varnostne ranljivosti (ranljivost nam raje sporoči, hvala);</li><li>uporabljati aplikacijo v nasprotju z zakonom ali pravili fakultete, na primer med kolokvijem ali izpitom, kjer to ni dovoljeno.</li></ul>\n<h2>6. Uporabniško ime, profil in arena</h2>\n<p>Uporabniško ime ter rezultati na lestvicah in v areni so <b>vidni vsem prijavljenim uporabnikom</b>. Letnik, smer, opis in statistika so vidni tvojim prijateljem. Podrobnosti so v Politiki zasebnosti.</p>\n<p>Za vse, kar objaviš v profilu, odgovarjaš sam. <b>Ni dovoljeno:</b></p>\n<ul><li>žaljivo, nespodobno, sovražno ali diskriminatorno ime ali opis;</li><li>predstavljanje za drugo osebo;</li><li>oglaševanje in neželena sporočila.</li></ul>\n<p>Neprimerno vsebino lahko prijaviš na {{KONTAKT}}.</p>\n<h2>7. Lestvice, točke in nivoji</h2>\n<p>Točke, XP in nivoji so del igre. <b>Nimajo denarne vrednosti</b> in jih ni mogoče zamenjati, prodati ali prenesti. Pravila točkovanja lahko spremenimo. Rezultate, ki so nastali z goljufijo ali zaradi napake sistema, lahko popravimo ali izbrišemo.</p>\n<h2>8. Ukrepi ob kršitvah</h2>\n<p>Ob kršitvi teh pogojev lahko vsebino umaknemo, spremenimo uporabniško ime, izbrišemo rezultate ter račun začasno ali trajno onemogočimo. Praviloma te prej opozorimo, razen pri hujših kršitvah.</p>\n<h2>9. Pravice na aplikaciji</h2>\n<p>Aplikacija, njena koda, oblika, ime »indeks.« in vsebina so naša last ali jih uporabljamo z dovoljenjem. Z uporabo dobiš osebno, neprenosljivo in brezplačno pravico do uporabe za učenje. Druge pravice ti ne pripadajo.</p>\n<h2>10. Razpoložljivost in spremembe storitve</h2>\n<p>Aplikacija je brezplačna in na voljo takšna, kot je. Ne jamčimo, da bo vedno dosegljiva in brez napak ali da se napredek ne bo nikoli izgubil. Funkcije lahko spremenimo, dodamo ali ukinemo. Če bi storitev ukinili, te o tem obvestimo vnaprej, kadar je to mogoče.</p>\n<p>Če bodo kdaj del aplikacije plačljive funkcije, bodo zanje veljali ločeni pogoji (cena, plačilo, odstop od pogodbe). O njih te obvestimo, preden kar koli plačaš.</p>\n<h2>11. Odgovornost</h2>\n<p>V obsegu, ki ga dovoljuje zakon, ne odgovarjamo za škodo zaradi uporabe ali nezmožnosti uporabe aplikacije, zaradi napak v vsebini (tudi za slabši rezultat na kolokviju ali izpitu) ali zaradi izgube podatkov. To ne velja za škodo, povzročeno namenoma ali iz hude malomarnosti, in ne posega v pravice potrošnikov po zakonu.</p>\n<h2>12. Spremembe pogojev</h2>\n<p>Pogoje lahko posodobimo. Ob bistveni spremembi te ob naslednji prijavi prosimo za ponovno potrditev. Dokler je ne potrdiš, aplikacije ne moreš uporabljati, račun pa lahko kadarkoli izbrišeš.</p>\n<h2>13. Pravo in spori</h2>\n<p>Za te pogoje velja pravo Republike Slovenije. Spore poskušamo rešiti sporazumno, zato nam najprej piši. Sicer je pristojno stvarno pristojno sodišče v Ljubljani, razen če zakon potrošniku zagotavlja sodišče po njegovem prebivališču.</p>\n<h2>Kontakt</h2>\n<p>{{KONTAKT}}</p>"},"zasebnost":{"title":"Politika zasebnosti","html":"<p>Različica z dne 23. 11. 2026.</p>\n<h2>1. Upravljavec</h2>\n<p>Upravljavec osebnih podatkov je <b>Leon Špiler</b>, zasebnik, Slovenija. E-pošta: <b>{{KONTAKT}}</b>.</p>\n<p>Pooblaščene osebe za varstvo podatkov nimamo, ker je zakon ne zahteva. Za vsa vprašanja nam piši na zgornji naslov.</p>\n<p>indeks. ni povezan z Ekonomsko fakulteto ali Univerzo v Ljubljani. Fakulteta tvojih podatkov iz aplikacije ne dobi.</p>\n<h2>2. Katere podatke obdelujemo, zakaj in na kateri podlagi</h2>\n<div class=\"ix-legal-tbl\"><table><thead><tr><th>Podatki</th><th>Namen</th><th>Pravna podlaga (GDPR, 6. člen)</th></tr></thead><tbody><tr><td data-h=\"Podatki\">E-naslov, uporabniško ime in geslo (hranimo samo zgoščeno vrednost gesla, gesla ne vidimo)</td><td data-h=\"Namen\">račun in prijava</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">izvajanje pogodbe (točka b)</td></tr><tr><td data-h=\"Podatki\">Profil: letnik, smer, kratek opis</td><td data-h=\"Namen\">prilagojena domača stran, profil v areni</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">izvajanje pogodbe (b)</td></tr><tr><td data-h=\"Podatki\">Učni podatki: rezultati kvizov in kartic, rangirani testi, matchi v areni, XP in nivo, seznam prijateljev in prošenj</td><td data-h=\"Namen\">statistika, priporočila, sinhronizacija med napravami, lestvice in arena</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">izvajanje pogodbe (b)</td></tr><tr><td data-h=\"Podatki\">Podatki na računu: zaznamek branja zapiskov, položaj poslušanja zvočnih razlag, osebni seznam opravil</td><td data-h=\"Namen\">nadaljevanje tam, kjer si ostal, na vseh napravah</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">izvajanje pogodbe (b)</td></tr><tr><td data-h=\"Podatki\">Prisotnost: čas zadnje aktivnosti v aplikaciji (prijatelji vidijo le, ali si trenutno na spletu, ne časa) in naključna oznaka naprave, na kateri si prijavljen</td><td data-h=\"Namen\">prikaz prijateljev na spletu, da se lahko izzovete na match; ena hkratna prijava na račun</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">zakoniti interes (f); prikaz »na spletu« lahko kadar koli izklopiš v profilu</td></tr><tr><td data-h=\"Podatki\">Zapis o sprejemu pogojev (različica in čas)</td><td data-h=\"Namen\">dokaz, da si pogoje sprejel</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">zakoniti interes (f)</td></tr><tr><td data-h=\"Podatki\">Soglasje za obvestila</td><td data-h=\"Namen\">pošiljanje novosti in ponudb indeks. na tvoj e-naslov</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">privolitev (a), samo če jo ob registraciji označiš</td></tr><tr><td data-h=\"Podatki\">Tehnični podatki: IP-naslov, vrsta brskalnika, čas dostopa (dnevniki strežnikov)</td><td data-h=\"Namen\">varnost, preprečevanje zlorab, odpravljanje napak</td><td data-h=\"Pravna podlaga (GDPR, 6. člen)\">zakoniti interes (f)</td></tr></tbody></table></div>\n<p>Občutljivih podatkov (zdravje, prepričanja ipd.) ne zbiramo. Ne izvajamo avtomatiziranega odločanja ali profiliranja s pravnimi učinki. Priporočila v aplikaciji (na primer »najšibkejši sklop«) so samo učni namigi.</p>\n<p>Podatki o računu so potrebni za sklenitev in izvajanje pogodbe (pogojev uporabe). Brez njih računa ne moreš ustvariti.</p>\n<h2>3. Kaj vidijo drugi uporabniki</h2>\n<p><b>Vsem prijavljenim</b> uporabnikom so vidni:</p>\n<ul><li><b>uporabniško ime</b> (na lestvicah, v areni, v zgodovini matchev in prenosu matchev v živo);</li><li><b>rezultati rangiranih testov</b> na lestvicah (rang, povprečje, čas), ko v delu rešiš vsaj 5 testov;</li><li><b>matchi v areni</b> in njihovi podatki: kdo je igral, del snovi, točke, število pravilnih odgovorov in zmagovalec.</li></ul>\n<p><b>Samo tvojim prijateljem</b> so vidni še letnik, smer, opis in statistika (zmage in porazi po načinih, število rešenih kvizov, povprečna uspešnost).</p>\n<p><b>E-naslova ne prikazujemo drugim uporabnikom.</b> Iz statistike vseh uporabnikov prikazujemo le skupna, anonimna povprečja, na primer povprečno uspešnost pri sklopu, ko so ga rešili vsaj 3 uporabniki.</p>\n<h2>4. Brskalnik (localStorage)</h2>\n<p>Aplikacija v tvojem brskalniku shrani prijavno sejo, napredek, nedokončane kvize in nastavitve (tema, izbrani letnik, odprti razdelki, zvoki). To je nujno za delovanje, zato zanj ne potrebujemo soglasja. <b>Ne uporabljamo piškotkov za oglaševanje ali sledenje in ne uporabljamo analitike.</b></p>\n<h2>5. Komu podatke posredujemo</h2>\n<p>Podatkov ne prodajamo in jih ne posredujemo tretjim osebam za njihove namene. Uporabljamo te obdelovalce, ki podatke obdelujejo samo po naših navodilih:</p>\n<div class=\"ix-legal-tbl\"><table><thead><tr><th>Obdelovalec</th><th>Kaj dela</th><th>Kje</th></tr></thead><tbody><tr><td data-h=\"Obdelovalec\">Supabase Inc.</td><td data-h=\"Kaj dela\">baza, prijava, potrditvena e-sporočila</td><td data-h=\"Kje\">strežniki v EU (Irska); podjetje iz ZDA (standardne pogodbene klavzule)</td></tr><tr><td data-h=\"Obdelovalec\">GitHub Inc. (GitHub Pages)</td><td data-h=\"Kaj dela\">gostovanje spletne strani (dnevniki dostopa z IP-naslovom)</td><td data-h=\"Kje\">ZDA (okvir EU–ZDA za zasebnost podatkov)</td></tr><tr><td data-h=\"Obdelovalec\">Google (Google Fonts)</td><td data-h=\"Kaj dela\">nalaganje pisav (vidi IP-naslov)</td><td data-h=\"Kje\">ZDA (okvir EU–ZDA za zasebnost podatkov)</td></tr></tbody></table></div>\n<p>Podatke lahko razkrijemo državnim organom, kadar to zahteva zakon.</p>\n<h2>6. Koliko časa hranimo podatke</h2>\n<ul><li>Podatke računa, profila in učne podatke hranimo, <b>dokler imaš račun</b>.</li><li>Ko račun izbrišeš, se takoj izbrišejo račun, profil (z morebitno starejšo sliko profila), statistika, rangirani rezultati, prijateljstva in matchi, ki si jih ustvaril. V matchih drugih igralcev ostane le anonimen zapis poteza brez imena.</li><li>Soglasje za obvestila velja do preklica.</li><li>Tehnične dnevnike hranijo obdelovalci po svojih pravilih, praviloma nekaj tednov.</li></ul>\n<h2>7. Tvoje pravice</h2>\n<p>Pravico imaš do:</p>\n<ul><li><b>dostopa</b> do svojih podatkov in kopije;</li><li><b>popravka</b> netočnih podatkov (večino lahko popraviš sam v profilu);</li><li><b>izbrisa</b> računa in podatkov (gumb »Izbriši račun« v profilu);</li><li><b>omejitve obdelave</b> in <b>ugovora</b> obdelavi na podlagi zakonitega interesa;</li><li><b>prenosljivosti</b> podatkov v strojno berljivi obliki;</li><li><b>preklica soglasja</b> za obvestila kadarkoli, s sporočilom na {{KONTAKT}}. Preklic ne vpliva na zakonitost prej poslanih obvestil.</li></ul>\n<p>Zahtevo pošlji na {{KONTAKT}}. Odgovorimo najpozneje v enem mesecu. Zaradi varnosti lahko preverimo, da zahteva prihaja z e-naslova računa.</p>\n<p>Če meniš, da podatke obdelujemo nezakonito, se lahko pritožiš pri <b>Informacijskem pooblaščencu RS</b> (Dunajska cesta 22, 1000 Ljubljana, gp.ip@ip-rs.si, www.ip-rs.si).</p>\n<h2>8. Starost</h2>\n<p>Račun lahko ustvari oseba, stara vsaj 15 let. Če ugotovimo, da je račun ustvaril mlajši brez soglasja staršev, ga izbrišemo.</p>\n<h2>9. Varnost</h2>\n<p>Do celotne baze dostopa samo upravljavec. Pravila na bazi uporabniku dovolijo spreminjati samo lastne podatke, brati pa lastne podatke in tisto, kar je po razdelku 3 vidno drugim. Povezava je šifrirana (HTTPS), gesla so shranjena zgoščeno. Če pride do kršitve varnosti, ki ogroža tvoje podatke, te obvestimo v skladu z zakonom.</p>\n<h2>10. Spremembe</h2>\n<p>Ob bistveni spremembi te politike te ob naslednji prijavi prosimo za ponovno potrditev. Prejšnje različice so na voljo na zahtevo.</p>"}};
const NEWS = [];   // novice »Kaj je novega« iz novice.json (urejene od najnovejše; glej NewsView)
const termsDate = (v) => v.split("-").reverse().map((x) => String(+x)).join(". ");
const legalHtml = (page) => LEGAL[page].html.split("{{KONTAKT}}").join(`<a href="mailto:${TERMS_CONTACT}">${TERMS_CONTACT}</a>`);
const linkBtn = { background: "none", border: "none", padding: 0, cursor: "pointer", color: "var(--terra)", fontWeight: 700, textDecoration: "underline", font: "inherit" };

function LegalView({ page, go, user }) {
  const other = page === "pogoji" ? "zasebnost" : "pogoji";
  const docRef = useRef(null);
  const [toc, setToc] = useState([]);
  useEffect(() => { document.title = LEGAL[page].title + " · indeks."; return () => { document.title = "indeks."; }; }, [page]);
  // kazalo (samo na računalniku): klik drsi na naslov razdelka (hash ostane, ker je hash naš usmerjevalnik)
  useEffect(() => {
    const hs = docRef.current ? Array.from(docRef.current.querySelectorAll("h2")) : [];
    setToc(hs.map((h) => h.textContent));
  }, [page]);
  return (
    <div className="ix-legalwrap">
      <button onClick={() => (window.history.length > 1 ? window.history.back() : go({ view: user ? "home" : "welcome" }))} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
        <ChevronLeft size={15} /> Nazaj
      </button>
      <div className="ix-fade ix-legalcols">
        <nav className="ix-legaltoc" aria-label="Kazalo">
          <div className="ix-chip" style={{ marginBottom: 8 }}>Kazalo</div>
          {toc.map((t, i) => (
            <button key={i} type="button" onClick={() => { const el = docRef.current && docRef.current.querySelectorAll("h2")[i]; if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{t}</button>
          ))}
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)", fontSize: 13.5 }}>
            <a href={"#/" + other} style={linkBtn}>{LEGAL[other].title} →</a>
          </div>
        </nav>
        <div className="ix-card ix-legalcard">
          <h1 className="ix-serif" style={{ fontSize: 28, fontWeight: 900, margin: "0 0 6px", letterSpacing: "-.02em" }}>{LEGAL[page].title}</h1>
          <div ref={docRef} className="ix-notes ix-legal" dangerouslySetInnerHTML={{ __html: legalHtml(page) }} />
          <div className="ix-legalmore" style={{ marginTop: 22, paddingTop: 14, borderTop: "1px solid var(--line)", fontSize: 14 }}>
            Preberi še: <a href={"#/" + other} style={linkBtn}>{LEGAL[other].title}</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Izbris računa (GDPR 17. člen): slika profila iz shrambe, nato RPC delete_my_account (supabase/varnost.sql; profil, statistika,
   ranked, prijateljstva in matchi gredo prek on delete cascade), nato lokalni podatki in odjava. */
async function deleteMyAccount(user) {
  if (!user) return false;
  const ok = await ixConfirm({ title: "Izbriši račun", text: "Trajno izbrišem tvoj račun z uporabniškim imenom, profilom, sliko, statistiko, rezultati na lestvicah, prijatelji in matchi? Tega ni mogoče razveljaviti.", ok: "Izbriši račun", danger: true });
  if (!ok) return false;
  try { await supabase.storage.from("avatars").remove([user.id + ".jpg"]); } catch (e) {}
  const { error } = await supabase.rpc("delete_my_account");
  if (error) { await ixAlert({ title: "Izbris ni uspel", text: (rpcErr(error) || "Napaka.") + " Poskusi znova ali piši na " + TERMS_CONTACT + "." }); return false; }
  try { Object.keys(localStorage).filter((k) => k.indexOf("indeks.") === 0 && k !== "indeks.theme").forEach((k) => localStorage.removeItem(k)); } catch (e) {}
  try { await supabase.auth.signOut({ scope: "local" }); } catch (e) {}
  await ixAlert({ title: "Račun je izbrisan", text: "Tvoj račun in podatki so izbrisani. Hvala, da si uporabljal indeks." });
  window.location.hash = "#/";
  return true;
}

/* Ponovna potrditev pogojev: prijavljen uporabnik z drugo (ali nobeno) različico pogojev vidi samo ta zaslon. */
function TermsGate({ user, onAccepted, onSignOut }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const had = !!(user && user.user_metadata && user.user_metadata.terms_version);
  async function accept() {
    setBusy(true); setErr("");
    const { error } = await supabase.auth.updateUser({ data: { terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() } });
    setBusy(false);
    if (error) { setErr("Shranjevanje ni uspelo: " + error.message); return; }
    onAccepted();
  }
  return (
    <div className="ix-fade" style={{ maxWidth: 460, margin: "6vh auto 0" }}>
      <div className="ix-card" style={{ padding: 24 }}>
        <div className="ix-serif" style={{ fontWeight: 800, fontSize: 22, marginBottom: 8 }}>{had ? "Posodobili smo pogoje" : "Pogoji uporabe in zasebnost"}</div>
        <div style={{ color: "var(--ink2)", fontSize: 14.5, lineHeight: 1.55 }}>
          {had ? "Pogoje uporabe in politiko zasebnosti smo dopolnili" : "Pred nadaljevanjem potrdi pogoje uporabe in politiko zasebnosti"} (različica {termsDate(TERMS_VERSION)}). Podrobnosti so v povezavah spodaj. {FACULTY.termsNote}, vsebina pa je študijska pomoč brez jamstva za pravilnost.
        </div>
        <div style={{ display: "grid", gap: 6, margin: "14px 0 4px", fontSize: 14.5 }}>
          <a href="#/pogoji" target="_blank" rel="noopener" style={linkBtn}>Preberi pogoje uporabe</a>
          <a href="#/zasebnost" target="_blank" rel="noopener" style={linkBtn}>Preberi politiko zasebnosti</a>
        </div>
        {err && <div style={{ color: "var(--terra)", fontSize: 13, marginTop: 10 }}>{err}</div>}
        <button onClick={accept} disabled={busy}
          style={{ width: "100%", marginTop: 16, padding: "11px 13px", borderRadius: 10, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 15, fontWeight: 700, cursor: busy ? "default" : "pointer", opacity: busy ? 0.6 : 1 }}>
          {busy ? "Trenutek…" : "Sprejmem"}
        </button>
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", fontSize: 13, color: "var(--ink2)" }}>
          <button onClick={onSignOut} style={{ ...linkBtn, color: "var(--ink2)", fontWeight: 600 }}>Odjava</button>
          <button onClick={() => deleteMyAccount(user)} style={{ ...linkBtn, color: "var(--ink2)", fontWeight: 600 }}>Ne strinjam se, izbriši račun</button>
        </div>
      </div>
    </div>
  );
}

function Login({ year, onBack, initialMode, notice }) {
  const [mode, setMode] = useState(initialMode || "in"); // "in" = prijava, "up" = registracija, "reset" = pozabljeno geslo
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [fix, setFix] = useState("");
  const [warned, setWarned] = useState("");
  const [terms, setTerms] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [hint, setHint] = useState(false); // namig ob napačni prijavi: e-naslov namesto imena + pozabljeno geslo
  const switchMode = (m) => { setMode(m); setErr(""); setInfo(""); setFix(""); setHint(false); };
  const inputStyle = { width: "100%", boxSizing: "border-box", padding: "11px 13px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", fontSize: 15, outline: "none" };
  const submit = async (e) => {
    e.preventDefault();
    let addr = email.trim();
    if (mode === "reset") {
      if (!addr) return;
      setErr(""); setInfo(""); setFix(""); setHint(false);
      if (!addr.includes("@")) { setErr("Vpiši e-naslov svojega računa (ne uporabniškega imena)."); return; }
      const chk = checkEmail(addr);
      if (chk && chk.err) { setErr(chk.err); setFix(chk.fix || ""); return; }
      setBusy(true);
      const { error } = await supabase.auth.resetPasswordForEmail(addr, { redirectTo: RESET_REDIRECT });
      setBusy(false);
      // Supabase za neobstoječ e-naslov ne javi napake (ne razkrijemo, ali račun obstaja)
      if (error) { setErr(mapAuthErr(error)); return; }
      setInfo("Če račun s tem e-naslovom obstaja, smo ti poslali povezavo za novo geslo. Preveri tudi mapo Vsiljena pošta. Povezava velja eno uro.");
      return;
    }
    if (!addr || !password) return;
    setErr(""); setInfo(""); setFix(""); setHint(false);
    if (mode === "up") {
      const uerr = checkUsername(username);
      if (uerr) { setErr(uerr); return; }
      const chk = checkEmail(addr);
      if (chk && chk.err) { setErr(chk.err); setFix(chk.fix || ""); return; }
      if (chk && chk.warn && warned !== addr.toLowerCase()) { setErr(chk.warn); setWarned(addr.toLowerCase()); return; }
    }
    if (mode === "up" && password.length < 6) { setErr("Geslo naj ima vsaj 6 znakov."); return; }
    if (mode === "up" && !terms) { setErr("Za registracijo se strinjaj s pogoji uporabe."); return; }
    setBusy(true);
    if (mode === "up") {
      const uname = username.trim();
      // zasedenost imena preverimo pred ustvarjanjem računa
      const taken = await supabase.rpc("username_taken", { p_username: uname }); // vrne samo da/ne (nikoli e-naslova)
      if (!taken.error && taken.data) { setBusy(false); setErr("Uporabniško ime je že zasedeno."); return; }
      const consent = { terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString(), marketing_consent: marketing, username: uname };
      const { data, error } = await supabase.auth.signUp({ email: addr, password, options: { emailRedirectTo: window.location.origin + window.location.pathname, data: consent } });
      setBusy(false);
      if (error) { setErr(mapAuthErr(error)); return; }
      if (data.session) await saveUsername(uname); // sicer ga App nastavi ob prvi prijavi iz metapodatkov
      if (!data.session) {
        // če je potrditev e-pošte vklopljena: ni takojšnje seje
        setInfo("Račun je ustvarjen. Potrdi e-naslov (povezava v e-pošti), nato se prijavi.");
        setMode("in"); setPassword("");
        return;
      }
      // seja obstaja -> onAuthStateChange v useAuth poskrbi za vstop
      return;
    }
    if (!addr.includes("@")) {
      // prijava z uporabniškim imenom je izklopljena: login_email je razkrival e-naslove (launch-varnost.sql)
      setBusy(false); setErr("Za prijavo vpiši e-naslov svojega računa (ne uporabniškega imena)."); setHint("link");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email: addr, password });
    setBusy(false);
    if (error) { setErr(mapAuthErr(error)); setHint("full"); return; }
    // navadna prijava s strani za novo geslo: ne ostani na obrazcu za novo geslo
    if (window.location.hash === "#/novo-geslo") window.location.hash = "#/";
    // uspeh: onAuthStateChange v useAuth poskrbi za vstop
  };
  const up = mode === "up", reset = mode === "reset";
  const linkBtn = { background: "none", border: "none", padding: 0, cursor: "pointer", color: "var(--terra)", fontWeight: 700, textDecoration: "underline", fontSize: 13 };
  return (
    <div style={{ maxWidth: 380, margin: "6vh auto 0" }}>
      {onBack && (
        <button onClick={onBack} className="ix-chip"
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
          <ChevronLeft size={15} /> Uvodna stran
        </button>
      )}
      <div className="ix-card" style={{ padding: 24 }}>
        {year && <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 8 }}>{year}. letnik</div>}
        <form onSubmit={submit}>
          <div className="ix-serif" style={{ fontWeight: 800, fontSize: 22, marginBottom: 4 }}>{up ? "Registracija" : reset ? "Pozabljeno geslo" : "Prijava"}</div>
          {notice && reset && <div style={{ color: "var(--terra)", fontSize: 13.5, marginBottom: 10, lineHeight: 1.5 }}>{notice}</div>}
          <div style={{ color: "var(--ink2)", fontSize: 14, marginBottom: 16, lineHeight: 1.5 }}>
            {up
              ? "Ustvari brezplačen račun: uporabniško ime, e-naslov in geslo."
              : reset ? "Vpiši e-naslov svojega računa. Poslali ti bomo povezavo, s katero nastaviš novo geslo."
              : "Prijava je z e-naslovom (ne z uporabniškim imenom) in geslom."}
          </div>
          {up && (
            // vzdevek, ne prijavni podatek: "username" bi Applova Gesla zapolnila z e-naslovom (prijava je z e-naslovom)
            <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} maxLength={20}
              name="nickname" id="ix-nickname"
              placeholder="uporabniško ime (3–20 znakov)" autoCapitalize="none" autoCorrect="off" autoComplete="nickname"
              data-1p-ignore="true" data-lpignore="true"
              style={{ ...inputStyle, marginBottom: 10 }} />
          )}
          {/* e-naslov je prijavni podatek računa -> "username", da ga upravitelj gesel shrani skupaj z geslom */}
          <input type={up ? "email" : "text"} required autoFocus value={email} onChange={(e) => setEmail(e.target.value)}
            name="email" id="ix-email"
            placeholder={up ? "ime@email.com" : "e-naslov (ime@email.com)"} autoCapitalize="none" autoCorrect="off" autoComplete="username"
            style={{ ...inputStyle, marginBottom: reset ? 0 : 10 }} />
          {!reset && <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Geslo" autoComplete={up ? "new-password" : "current-password"} style={inputStyle} />}
          {mode === "in" && (
            <div style={{ textAlign: "right", marginTop: 7 }}>
              <button type="button" onClick={() => switchMode("reset")} style={{ ...linkBtn, fontWeight: 600, fontSize: 12.5 }}>Pozabljeno geslo?</button>
            </div>
          )}
          {up && (
            <div style={{ marginTop: 12, fontSize: 13, color: "var(--ink2)", lineHeight: 1.45 }}>
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start", cursor: "pointer" }}>
                <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} style={{ marginTop: 2 }} />
                <span>Strinjam se s{" "}
                  <a href="#/pogoji" target="_blank" rel="noopener" style={linkBtn}>pogoji uporabe</a> in sem prebral{" "}
                  <a href="#/zasebnost" target="_blank" rel="noopener" style={linkBtn}>politiko zasebnosti</a>.</span>
              </label>
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start", cursor: "pointer", marginTop: 8 }}>
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} style={{ marginTop: 2 }} />
                <span>Želim prejemati novosti in ponudbe indeks. na e-naslov (neobvezno, prekličem lahko kadarkoli).</span>
              </label>
            </div>
          )}
          {err && <div style={{ color: "var(--terra)", fontSize: 13, marginTop: 10 }}>{err}</div>}
          {hint && mode === "in" && (
            <div style={{ fontSize: 13, marginTop: 6, color: "var(--ink2)", lineHeight: 1.5 }}>
              {hint === "full" && "Prijavi se z e-naslovom, ne z uporabniškim imenom. "}
              <button type="button" onClick={() => switchMode("reset")} style={linkBtn}>Pozabljeno geslo?</button>
            </div>
          )}
          {fix && (
            <button type="button" onClick={() => { setEmail(fix); setFix(""); setErr(""); }}
              style={{ background: "none", border: "none", padding: 0, marginTop: 6, cursor: "pointer", color: "var(--terra)", fontSize: 13, fontWeight: 700, textDecoration: "underline" }}>
              Popravi v {fix}
            </button>
          )}
          {info && <div style={{ color: "var(--teal)", fontSize: 13, marginTop: 10 }}>{info}</div>}
          <button type="submit" disabled={busy}
            style={{ width: "100%", marginTop: 14, padding: "11px 13px", borderRadius: 10, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 15, fontWeight: 700, cursor: busy ? "default" : "pointer", opacity: busy ? 0.6 : 1 }}>
            {busy ? "Trenutek…" : up ? "Ustvari račun" : reset ? "Pošlji povezavo" : "Prijava"}
          </button>
        </form>
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 13, color: "var(--ink2)" }}>
          {reset ? "Se spomniš gesla? " : up ? "Že imaš račun? " : "Nimaš računa? "}
          <button onClick={() => switchMode(up || reset ? "in" : "up")} style={linkBtn}>
            {up || reset ? "Prijava" : "Registriraj se"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* Novo geslo: po povezavi iz e-pošte je uporabnik prijavljen z začasno sejo (PASSWORD_RECOVERY) in tu nastavi novo geslo. */
function NewPassword({ go }) {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const inputStyle = { width: "100%", boxSizing: "border-box", padding: "11px 13px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", fontSize: 15, outline: "none" };
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (p1.length < 8) { setErr("Geslo naj ima vsaj 8 znakov."); return; }
    if (p1 !== p2) { setErr("Gesli se ne ujemata. Vpiši isto geslo dvakrat."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: p1 });
    setBusy(false);
    if (error) {
      const m = (error.message || "").toLowerCase();
      const text = m.includes("session") || m.includes("jwt") || m.includes("expired")
        ? "Povezava je potekla. Zahtevaj novo povezavo za ponastavitev gesla."
        : m.includes("weak") || m.includes("at least") ? "Geslo je prešibko. Uporabi vsaj 8 znakov, najbolje mešanico črk in številk."
        : mapAuthErr(error);
      await ixAlert({ title: "Gesla ni bilo mogoče spremeniti", text });
      return;
    }
    await ixAlert({ title: "Geslo je spremenjeno", text: "Prijavljen si z novim geslom. Odslej se prijavljaš z e-naslovom in tem geslom." });
    go({ view: "home" });
  };
  return (
    <div style={{ maxWidth: 380, margin: "6vh auto 0" }}>
      <div className="ix-card" style={{ padding: 24 }}>
        <form onSubmit={submit}>
          <div className="ix-serif" style={{ fontWeight: 800, fontSize: 22, marginBottom: 4 }}>Novo geslo</div>
          <div style={{ color: "var(--ink2)", fontSize: 14, marginBottom: 16, lineHeight: 1.5 }}>Vpiši novo geslo (vsaj 8 znakov) in ga ponovi.</div>
          <input type="password" required autoFocus value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Novo geslo" autoComplete="new-password" style={{ ...inputStyle, marginBottom: 10 }} />
          <input type="password" required value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Ponovi novo geslo" autoComplete="new-password" style={inputStyle} />
          {err && <div style={{ color: "var(--terra)", fontSize: 13, marginTop: 10 }}>{err}</div>}
          <button type="submit" disabled={busy}
            style={{ width: "100%", marginTop: 14, padding: "11px 13px", borderRadius: 10, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 15, fontWeight: 700, cursor: busy ? "default" : "pointer", opacity: busy ? 0.6 : 1 }}>
            {busy ? "Trenutek…" : "Shrani novo geslo"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* Stalni id vprašanja (ključ statistike qstat, mixuse, rankedseen in vprašanj v matchu).
   Vprašanja v data.json nosijo q.id (ids-lib.js, assign-ids.js; nikoli se ne spremeni). Kopije brez id (npr. iz starejše
   gradnje) gredo prek aliasa starih hashev besedila (qid-alias.json) na nov ključ, sicer je ključ hash besedila. */
const QID_ALIAS = {"alias":{"quzw0rc":"q1akuenw","qdqxm3g":"q1051igi","qk4mixm":"qnifaju","q6m89dc":"q1lekyxi","q1d4zts2":"q35i39n","qgg16no":"qprtav2","q63mguc":"qjmyeh2","q1yf7r75":"qpfmpz7","q2p0q0m":"q2k9syq","q1ilu8cc":"q13yr77v","qqnvcum":"q11b6v0e","q1r65gbj":"q1iwq6gb","qvkqqoc":"q1et22vg","q12yreob":"q1o7hxcb","q1mler6h":"q1l1bqir","q1qwmm30":"q1pjom3q","q3v4eam":"q1hszmd0","q13a4y5q":"qlt8394","qam2qfc":"qpu12cq","q157e7rd":"qz2zf0z","qw66e2v":"q105bnm9","q1kie9tu":"q4vpdww","q46w10u":"qb6h9tu","qdunt9d":"qqirt14","q10guugi":"q1p6y6pt","qxvigqt":"qx4610n","q1pkil0g":"qjxtyda","q1uto4ic":"q16rmxpb","q55uije":"q2kmjsw","qff465m":"qv0ayyz","q7doo2y":"q1n2ua93","q3uuurx":"ql94v82","q1kqhwwc":"q1p7te2o","qc459z5":"q12qerl8","q1z0g3n0":"q1snyszd","q11ubt3i":"q177ihbt","q1bzw1ui":"q1y746n1","qnxjfvz":"qgikwjj","qreqjyt":"q1h971i8","qavc77r":"q1ri8edq","qc7vr8a":"q18xdhdp","q1q93bko":"q1kmfx1t","q2prb9c":"q1krzuy3","q5hmu7y":"q1l6kric","q1pjmdwz":"q1ygwajp","q1i3luye":"qovs4re","q1yxoqtu":"qsa65b0","q1jryav4":"q1gq5w9p","q689hqs":"q185zuw7","qys6fkq":"qqqd1bu","qreqtio":"qsyjbsw","q1luuex4":"q3cyxjj","q1p0n2jk":"q1vmswxa","qg5c9hl":"q1mda7ji","q14ovc55":"qedljt7","qsz9ys7":"qhzpt9c","q1kamein":"q44up1o","q2cbufa":"qhf0pkd","qsjq2fw":"q1qygbq1","q1pl1hev":"q1duimmn","q1urwc4b":"q1vizcq1","q15h29xc":"qv8o0b0","q4g6k2y":"qc8fnln","q1r4qxfn":"qdpsm11","q1hme62d":"q1jldy9h","qwmwxdv":"q1p8ut2o","q1jaaa03":"q4j2ae9","qxa7lpy":"q13ib1vk","qem7y0k":"qv6nqbe","qe8je8g":"q1j2lljk","qr9uu8":"q1x01dt2","q1uoe6mb":"qw1j4ij","q1r9ns98":"q1372i1b","qjqn1rf":"qh3lceh","q1a1ys7f":"q6rvq81","q3n63g4":"qgxz6yc","q1aim2et":"q11x4cgt","q17ldfas":"q2wz487","qm9e4tz":"q121qyv","qurjcbo":"q8c6p0z","qgnha1g":"q1ut2oxj","qsdvolv":"qzdfxcv","qfhll9g":"qt37fe6","q11nxnaz":"qmaarm3","q1dimbah":"q1bpxrfx","q1y70yxq":"q1kj5j3s","q1w9w1v4":"q114lyou","qj9ocrg":"q1hndcf0","q19392d1":"q1ifxfef","quye06h":"qy273u","q1wpzv4s":"q1n54zxb","qvj36es":"qav1ovi","q7g2ajb":"q1kmggfw","q1h3qcf1":"qvr3p74","qfhgwfv":"q1ng5q1y","q3hiw7k":"q14gawky","q1wu9jgv":"qdh5ddu","q1lyxk9t":"q5e9eua","q1l7awf3":"q1wnp9jw","q26dx8v":"q1rzznd1","q1ay9kta":"q1ewe8rz","q1y4cuyd":"q16qdzkm","q1u2ulxz":"q16tth5y","qk9gn56":"qmzwsk8","qhrfg8i":"qrepkvk","q1h2vm49":"qi61sd0","qqln8sd":"qakd7cv","qg4b6lu":"ql063ir","q2dqimy":"qjtap5q","q1lrrjy1":"q1orqenc","q1fb7iv1":"q1srwnzp","q1e60h0v":"q1id1ays","qygsyys":"qyuwe1b","qc46mng":"q17qgypa","qrn4lgn":"qpw99qz","qhgiv6p":"q141mzne","q14i2z9u":"q39nv1","qjsnq9j":"q1ddsjdm","q3ukn6b":"q113prwz","q1u81rb8":"q1dz1j8y","qhg4mh5":"q1x7yx5","qo5l4xg":"qoonrn3","qy6ygy0":"q171yh46","q1c84ocn":"q1sldfzp","q127uron":"qyw4zhk","q19yc9os":"q1osmb7b","qfu7cnp":"q47cpoe","qq0o4xo":"q168c9ro","q1qf4nj7":"qa2ydi6","qp53o4o":"q13gwo4p","q1otkjiz":"q1py54mo","qpvxspp":"q94l80x","q1e24j24":"qj3aprt","qxpu05o":"q1u8na2r","q1uw136j":"q1x97n97","q15bnbqb":"qfikm35","q646fky":"q12ickw9","qlc60jz":"q15noppj","qmjrmwy":"q1bbwxrv","q1y22lhy":"q1n6qhmz","qgd3qi1":"q1whmhgl","qmm21a1":"qr8x26o","q1b6809h":"q17d9434","q17m6mq6":"q111ihrh","q1mskzgy":"q3fva9q","qxi47xm":"qbkwht4","q4wg0w1":"q16lmba","qnyb3od":"q1ssyoj3","qlv1eom":"q1fboow1","q1b7mlur":"q125x2ce","qijd755":"qjgrgrc","qkm45f7":"q1r7qyll","qmjge9k":"qovo9lc","q1mdaeyf":"q1au0o24","q1jtlkqv":"qh65l6d","q1w82t0p":"q13gy0nv","qwxbfeb":"q102np28","q1as21og":"quczjud","q1wr19om":"q16869ft","qlcxjv8":"q1mzuiwt","q1d9xxkr":"q23pynj","q1j2clxo":"q1airner","qczubyk":"q1awm2hx","q6lxbki":"q1dj5xbf","q1nzb96f":"q1wb65g6","q1jaf36r":"q13qd3ua","qcapopb":"qmj7z7z","q1qjuw47":"q2l7k9a","q17kp16h":"q7j3ptu","qzqw290":"qfmbtw2","q1outgnt":"q5f2o13","q7hy1eh":"q18cuolc","q1l1j5jo":"qg7d0nq","q1wwosfb":"q1lwz786","qyrgu4j":"qijp1lu","q17o0arr":"q4o5t4b","q1mgiiqd":"q4yw2pu","qsb1s7e":"qobmvzi","q1gt3uo2":"q1drfucd","q1b3qk7b":"qsqivte","q43f8eh":"q18lunyj","q1kg0mbu":"q1dj8ut2","qix72hg":"q1t4aflm","q18n600e":"qxxbirk","q1cjl39t":"qt4q17w","q8lwsb1":"qo8g4gz","q1fno46g":"qid843r","q154ej9p":"q121595v","q4yo4z":"qs7bfxs","q1pe2ilz":"q4ajhs6","q1ibx26g":"q36714e","q128y1he":"qip2kth","q15ugik":"q1md9gky","q12h28yc":"q1ackygq","qltknzy":"q1wfjhzj","q18reuz4":"q2v314k","q11nxjp2":"q1q97c46","qrnt38p":"qk9x1af","q15wxqd0":"q1kwu5v1","qccgbtb":"qmtduug","qojep8r":"q1vwop6v","q1mf95ma":"q19vebk1","q1ysk78z":"qodrg6v","q10altb3":"q6vq0xw","q1iibeey":"qr6ni74","qh60juu":"q1p1vkac","q19zt8yz":"q1bmdvj6","q16h3wi":"q1ebfao7","qg6yeki":"q1lacc4i","qcr5lja":"qowhhjr","q1gc2z3k":"q1s6fr6v","q7ndf84":"q1l2lwpu","qh4a4sv":"q1xw5nuc","q13p6hmc":"q1trf8t7","qv263yc":"qcy0fiq","q615j7k":"q71zw3i","q11xcltu":"q1d3so9e","qk6yed2":"qff9ln0","q421y7w":"ql9v5hz","q1kt2hbf":"qq0aqpj","qnddhn5":"q1t4o6qa","q1wxns1f":"q1toz1yv","qrt2eks":"q19gcdey","q57s3fl":"q1xtjlgs","q8hq8il":"qoeyrty","q18wiw1m":"q1cbpug5","qpnq7j7":"qi5oi22","q1kg793z":"q138693i","qrxzcki":"q1kf0hac","q1f4uavj":"q70na0l","qsqonyj":"q1nwwg09","q1bij9rq":"q6nfmmo","q1vezgs4":"q1k9wzhg","q1i06y6r":"qsbuelc","qsuv7qv":"qh1nsv1","qjzufn9":"q1wif7wp","q1svl59g":"q1gxfvad","qkgrawf":"q1w0endo","q1iczj50":"q1al6euh","q1x18hko":"qfflace","qgi4dep":"q1e6y3x","q7oqp49":"qzxz0hp","qegu6hv":"qfzpdo8","q91ziq1":"qvxlok2","q1vs7rpq":"qrsbxny","q1c7j3i":"qobwm0l","qnvxbda":"qaj7j3m","qle9vza":"qncwxzf","q1wlcrjg":"qodinc7","qm63id5":"q7hkv6m","q1te734p":"q98mhzo","qfmumze":"q37mtpq","qgj22qy":"qh1p4vc","q1th48ha":"q1p9nixz","qcqtlth":"qlqeo53","qdngakw":"q867tgp","q56fln0":"q1bhmyai","qoip1wt":"q1jik4cb","q1k0ajgj":"q7p24k3","qbbhc5d":"q1ayg2z0","q1j3j0nx":"q1sfwshh","qldp4i7":"q181u5fl","qxa86wx":"q4hunoj","qgevp0b":"q1kta4xg","q1k0tue5":"q9ghbue","q1vq077t":"qkv0nyc","q5ol2wp":"q67n711","q1kz1wew":"q1w61m9j","q1ja2dt1":"q1e4r339","q1l3dprq":"q1kuwt8u","q1jn8h0l":"qbzuspm","q1y51n2h":"q1a1b50p","q2mm2xq":"qvpou04","q7byjb8":"q4v9mhl","qaisyj2":"q5kduy1","q1hchhth":"q1jh3lst","qqohes3":"q15tmpeg","q19m9jm4":"qgtwrq6","qp5fkyh":"q1ipg591","qti9y2k":"qb3zk1q","qxbp95d":"q14qg62o","q1nqtb49":"qrh16pd","q1yh36yk":"q12p36xn","qssdhna":"q1daxar4","q14ul38l":"q1bxem5v","qpswt1i":"qyboazm","q1xhgxzh":"q1cqr5gx","q2jm246":"qywat5d","qc2w0bv":"q1x2rsdd","q1ap3u0c":"q162d6kq","q1hdlc1i":"qy39ve1","q4bnfac":"quxjmi6","q1tieu5w":"qs8zd5o","qcy66sf":"q85hh1x","qhkd130":"qg97hvy","qhkwt1v":"qfzs68i","qt370lm":"qi0uox7","qlpr4cc":"q1gtqdz5","q1tdbdth":"qtnyykx","q15fvqxv":"q1yq6zjy","q17atc2l":"qjjddag","q1l0jfnk":"q1l8wuel","q1gxlcov":"q1oemkqz","q1d5z4d0":"qi5cg6x","q9vs0w9":"q1tc2x7s","q18vq4ef":"q1875ewh","q6c0rk1":"qiweagr","q10xk89c":"q868oup","qj76p6w":"q1kooxrt","q1ofruav":"qny8c29","qowvs6y":"qwy4579","q1kz1zpx":"qn63gur","q1rxxcds":"q54yyxs","qx9vr1t":"q13ors6x","q82stk4":"qnsm3ku","q12n3xuc":"qlw6t7y","qrfh6wp":"q10plqh0","q1wocb1a":"q9kwt46","q586e9a":"q1l6u1lh","qviuxbh":"q2zmim0","q1odgmhb":"qxasrc6","qpuj9yf":"q6xn99r","q173wibs":"q16ruuiz","q1rxum3z":"q7m4g3o","qqi4sp1":"q1ovxlff","qxsy0hd":"q29hn49","q35v5ug":"q1eivf1y","qozn406":"qyctwbz","q8zckzx":"qib9jd6","qnrutvk":"qg8z6fx","qzvenrp":"queca5k","qgqeqtp":"qy3fo1t","q1cbzkt":"q1f5tf8c","q1nmjg67":"q1bnn3uc","q14v3r89":"qqnzdr6","qmsxwn0":"ql98nfw","qyft8lz":"q6ck0tb","q1vcm9pu":"qg3syob","qpzgy62":"q1648ubu","q1jncd5q":"qssmmhv","qlh6w9h":"q1myc75b","q8iqkrs":"qlcx4g2","qoa7gsc":"q6o37bp","qe6mcv7":"qk259nk","qrsv0ev":"q1ozuln9","q4e5y3s":"qj6t1pb","qclpldr":"qro633x","q1d3pu44":"q19d4swo","q1hmsk4w":"q175x0su","q1g46kbi":"qjvninh","qnpeyoq":"q1mz1p48","qgzq8rd":"q241zpt","q1lnd4pw":"q1mebrj6","q13qewfi":"q1ad8nlc","qlghvnb":"q1l2hc79","q1x4u8i9":"q2penw6","qldk6at":"q1hq2gde","qs97ml3":"qu103ca","q8tsudv":"q1wyz7sh","qob69bj":"q4k5fuo","q8c98dk":"q1q56wgf","qdyeuxt":"q10jhz8y","qffp7bc":"q11a0i7m","q1ji16k":"qgrlsux","q1y43fnc":"q1en6mcm","qr0jpew":"q1v1wjtz","qkyov07":"q1mczx7h","qr6va8c":"qzvf1d","q4i8v":"q1qhat9e","qvyn8qr":"q160hx6x","qhb9vu1":"q1lum1aw","qq1d6nc":"q1dayezy","q1uv1j3y":"q1k3t142","q55ptx":"q19dt3qb","q126uu7h":"q1iklnl7","q153xwoo":"qe1glqq","q9hj5il":"q4but2k","q12p00r6":"q8c0xr3","q12owcb1":"q125h9t3","qouo9q7":"q1rnxl7m","q1gkhlgi":"qjdki2x","q6b3f6e":"qn1qipm","qdwv3a5":"qke1df6","qisjxxp":"qa4u1wo","qesam0q":"q1o805ja","q1pmkzgv":"q1dwo15h","q1j6tswy":"q1obfs5m","q7wh0ai":"q1aeiy6a","q14sq5lm":"qae7ew7","q1hs19tu":"q2pbuk5","qwvf9x5":"q8kyjcg","qin4kzk":"q1redwpp","qvb7ibj":"q1x8cmmh","qjtcfp2":"qnxume6","q1fjmlen":"q16axzyu","q3jusgj":"q1wywe2d","qis2x67":"q6ggisw","q1h2su47":"qbjkq03","qb4g47a":"qdw4293","qs1ptup":"qrnxsym","q32igjq":"q17viz9j","q1umv2n5":"q1lukyrd","qy4e7hx":"q1lu848z","qwyuv8p":"q1bfqlus","q10of63g":"q1muev6v","qlcio6t":"q11n5amh","q1a9f6oa":"q1aj37ch","q11nyglm":"qfl3kcu","qi2tzhi":"qm0swx0","q1pfj35s":"q17zt5z3","q946h3j":"q1l0aj5g","qmglvu1":"q402mqz","q1vug70o":"q1sjoj7l","q1rqlfpl":"q1oifa3m","qkp2c0t":"qtzxl39","q16b76ab":"q7k6a5q","qftoqvm":"q1vhabnp","q1k6xduf":"q9uaxco","qe7n357":"q1mpo7yj","q18ctjju":"qkfo3ud","q1vmqza0":"q1sd4ay7","q8vutsm":"qu47nel","qhe22b8":"q1x9fm36","q10zqo7r":"q1xw21m6","q7jd0xg":"q15iywy3","q778tl2":"q14rg343","qlv81f9":"qq3593z","q2f0hcu":"q2e59a4","qmvaqx4":"qgty7k7","q1b9ufp2":"q8x6cu0","q1nirdu6":"qxtjh5m","q4dwipn":"q1pu4efz","q1h8668v":"q1quu989","q17859mq":"qtr0gkv","qrpddf9":"q1ksio0","q4144fq":"qy5fyet","q14lam9j":"q1atdb77","qsxmcwg":"qk91cab","q1gildyd":"q1nnb71g","q1979fyi":"q1u0rj5o","q1bv8r2o":"q1y6km48","q1u0hnav":"qzom199","qbkkvkg":"qpok8ou","q16nyqrt":"qeg6tc6","qsuj3ld":"qz3f4lz","q1q82acf":"q10iin9w","q1yxeqob":"q1ufrzai","qmwxazb":"q8us9no","qpdszzs":"qqzlenv","q1sv8uik":"qkxwhaj","qnpdbv":"q1c3dm7g","q5p0qy2":"q1vkqvjx","q17ap47e":"q1lw93e","q7k4w5o":"q1pdfuda","qrzqxrv":"qp2xv9e","q1kj1335":"q17l73m5","q4clk4x":"qet4c26","qepnlyi":"qryp2l7","q1jqmxjf":"qha0ckb","qoo1l4c":"qzj7fiq","q15075sh":"q18g1rr2","qggu5ft":"q9e5bm","q1tdho3c":"q1qw9id7","q5qj47c":"q1ycp3km","qviy5ya":"qt6p8z8","qckw12y":"q1jbq58g","qqtm3oq":"qdv8bb1","q1tyvtgo":"q1eoftz7","q1i3njbc":"qq3m7ie","qtu16pv":"q1genxzf","q1kve0g8":"qkqql9n","q7dfjfz":"q1ubt3y2","q1tbk7ny":"q1uu6lxt","qgh4bap":"q4hrsij","quj1kvc":"qb1jrnm","q96m50a":"q1vn1yge","qjr231o":"qqknu11","q1r5op1m":"qza9oc8","qmsxw7z":"q1xbr4f2","qgqq213":"q15lejd5","q16s7fuv":"q52whfr","qfzzf9o":"qohq6g9","q1i9ybvn":"q1qu043s","q1hamyz4":"q1cnmp9o","qyvjwps":"q135ocm","qyrb7um":"q125klau","qstzqq8":"q1fvqlbx","qfpjq0y":"q1nsnqkh","q14zm29s":"q1cekvo1","qprwyzq":"qqfsap8","qhwrqo9":"q1br9mm0","q168gz4k":"q1ajyuac","q107kuft":"q1m4tp11","q40g33z":"qfgr3oy","qj52vq5":"qbzfsa0","qdwa63x":"q41ha0k","qm6jy50":"q18uqxwm","qpkw4yo":"qujin6v","q1qddau6":"qpcw36z","q1lfhxrv":"qzeapak","qqv7ugp":"q1gt9zda","q6e7t4h":"q16bcqf0","qchybrr":"qkpmsjh","q1dww588":"q1v7buvp","qavrg7c":"q1umof65","qrp044p":"qa0dmlt","qemze3w":"q1i405ob","qmbssml":"q1wybaar","q1wnk211":"q197bb3x","q1h86fan":"qp797dg","qjgq06o":"q1awktwc","q1fnqoel":"q1ytwa5x","qlyf8yx":"qbzr1g","q1kn4uie":"qhka90g","q7kdp61":"q6wdz2w","q1a235xi":"q1sfjycq","qsm0m42":"q1njjli3","qgimuwt":"q1i5455d","q1dj9k6j":"q1iz4pob","q19xwk1s":"q1fz2gig","qj2saix":"q1ueuo1c","qzsxzgi":"q4d9xka","qd2akre":"q1kkuox2","q1tjtzl1":"q7wmzsd","q1i6p929":"qr0hoat","q1hlo6qy":"qd04r0n","q1xjkoba":"qmwlcdv","q1naoc6":"q1jvi7ax","qxxyewz":"qxkkxzq","qk5qoy3":"qr0ehhy","q1a8ynn7":"qkf2nwr","qkj97aw":"qn0ddfx","q1mabzrp":"qdolyyo","qr4bnl4":"q1msbkg8","q7y1d1o":"qtcih7l","q1dle08p":"q1tv9109","qkw63x7":"q15u2n4s","q13jw3d2":"q1kesj8h","q19pd6tr":"q1ijwc93","q108ee3s":"qnnbjq9","qd7ucsk":"q1gj679h","qp490nn":"q1e4b8w4","q11m8twc":"q1w40yn5","qyrref8":"q9cxhys","qprsrci":"q1osmjo","qtlpa1f":"q13h1ze8","q5rsl1h":"qsi4p7t","q1ok7qbc":"q174dct4","q196du0w":"q1sspx97","qpqi5eg":"q1gonoq7","q1iycwhm":"qula4ge","qanwjtt":"q18fnbx3","q1ceus0x":"qd053hd","q1b72161":"qgbd3cq","q1pnmpa1":"q1ouj4kh","qszuxr2":"quwd8en","q1e285nx":"qd1xzva","q1ijynom":"q167sbiy","q1ppekyg":"q1ahea4","qa32xf":"q1n12pc9","q1hzqj8m":"qbljh2e","q17i6vnb":"q1i572z3","qb43jmo":"qtuh4u7","qj1tyf4":"q2m6lc9","qeu2k2w":"q1rcnmvq","q1mrahwu":"qmm50rc","q15rs5bb":"qihsn2u","q2mslcl":"qojog3b","qcpy2g":"q19k2gml","q1m0lj7g":"q1jz930a","qmhf1wt":"q1nlf1b0","q1jlmwqe":"q1en40ys","q173zkg9":"qfsybwe","qhwbv0z":"q1ik7ptw","qpifnu9":"qnd9f5a","qd6pmdx":"qb3zg7x","q4emste":"q1i0pcsp","q1551ief":"qjxld9l","qgq3uej":"q1hi21wt","q7sj61l":"qs21zwo","q12hobxr":"qx9k9k9","q1q6f9c0":"q1cgehom","q31xboc":"q1vkjcsl","q9qft2k":"q1ik7ptw","q15sfvx8":"q1vds29h","qgkb4s5":"q14u7wgk","qo3btuk":"q6b5ou3","q1sb0iy3":"qfqa65o","q1e7txc1":"q89giqj","q113e793":"q1b5jgbf","q19hhsln":"qk7c7pv","q10aqt8s":"q1bxoqpy","q1ql2efq":"qldgh7b","qq17qwg":"qx4mtct","q13gsg0h":"q1dvwz6a","q18w3spb":"q68uqtd","qdhq2a9":"q1r4x28h","q1f9b9au":"q18dc7yw","q1vp5s1w":"qrqed2k","qxpv93b":"q113s4t7","quqh922":"q1c8ehs2","q33481m":"q17r2azy","qaga6m6":"q1jcyhr1","q16bliqu":"q27bzea","qldtv5c":"q1n0rjrf","q1dceeex":"q1q317mt","q17hoxhm":"q1w4h655","q9zdngq":"q15gel7m","qolh7kv":"q9k0pwf","qargrsb":"qf3tjh6","q1engm3s":"q1p7btv9","qavxcj4":"qjbtr7p","qflwn5h":"q115sa76","q1b0bk4i":"qykaxa","qhfygbk":"qhtq0f8","q1micr1x":"qezodwu","q1ydhdio":"qzhtjs5","qvtrmkg":"q1lilaxv","q128tmm7":"q1tv2nzr","q2tyv8j":"q1ncsr99","q1vu369i":"q1jf36ma","q1y88j9t":"q1b72zga","q1rqwwg8":"q12lu7py","q1sbs43i":"qhkbw63","q14eva6q":"qm1vie1","q19mdhqv":"q3cvr4u","qs5tcgv":"q1kc22vi","q1tzy1rc":"qhtmkxh","q1rofgs1":"qvhxskp","q13davab":"qdnoe16","q1kcetad":"q1epikdc","q19rp4t0":"q18evh5k","q14yxvq9":"qagd8qd","q1f11wgr":"qs4i9en","q1lz8jbh":"qqmbl8q","q19vppyi":"quftf0l","q5rniwp":"q1s7zxfx","q15vtp":"qaawx0h","qr8upm0":"qw0otfz","q1uzawha":"q1iz3afr","q19kouq":"q1u2q9e7","qt5dpot":"q1s5s9li","q10t6u9s":"qji6g0x","q113lgm2":"q1p2g18e","qu2494i":"q1qjdllx","q1ein5kt":"q1dzycj8","qtv882m":"q1v4j9zh","q1rwxu0b":"q1coz0tw","q1q7xk6":"qzdblc7","qbaj7ff":"q25jk05","q774elv":"q6ebqan","q1tadwvi":"q7xp3z6","q11el94":"qrimcmj","qymd8bh":"q1ik7r4b","q2d1zpz":"qfiwebt","q150dxq1":"q1943pqq","q3lod9i":"qbbqtyu","q136v7cs":"q1oy0xkr","q8ycp2j":"q14kycrv","q8wkjlw":"q5dc0sp","q16803eq":"q1m60qxp","q1u62dop":"q1opl180","q13kb92x":"qgo3np2","q1tz7acr":"q1r27v54","qe6aros":"q1fc2c4s","q1rfvkr8":"q1xp3syd","q11h9784":"qtpvsgl","q1qbaai5":"q10im68i","q1uh2dtn":"q1dw3sj0","q5ojrco":"q1xz9hpk","q1rfeai5":"q1mp3uz6","q1dmh2gz":"q126es0i","q1ayoh2i":"q1nttzje","q1vxskco":"qwblfny","qgiqc8h":"q1i6o8uz","qp5j7sb":"q5aags9","q1k9rfk8":"q9didm1","qlmvsqi":"q19dr5ex","q1of0fm1":"q1ob3bmn","q1lzt43s":"qyhzw0b","q137jt3h":"q1tdzylb","q3if7w7":"qerfx07","qe94jkg":"q11cedp0","q1ujwytb":"qwjpqfr","q193tuvp":"q470tio","q18ym9v":"q1v07b4k","q1wyc3x":"q1f6tu07","q2yjkee":"q1lgov43","qrp6s76":"qwiy6xb","q1m2oygb":"qjqxrfo","q1vdl88h":"qgsmhdk","qvv6l6m":"q9jbr4f","q1i1uifa":"q1honuw1","q1tz9ubw":"qkl100r","qjlxoee":"q13bz7dd","q10yxmfw":"q1qi3yc2","q532car":"q19ha3o3","qebicnk":"qzze6ce","qij2h9w":"qywdwsv","q1mmq5ll":"q1d0g52i","q7i9v2n":"q34cp2x","qkxyksu":"q15azxmy","q124fbse":"q1cz07vv","q944ztf":"qzp3l03","q194qh44":"q1gwus6m","qqpzwks":"q1tttiiy","qxwhhv7":"q1uo85xd","qgox545":"q1t3f1qm","q1epei6c":"q49tp1p","qo31rnh":"q1dhbmu4","qw4l2cx":"q9lz9b","q15xxhh1":"q1ha11f7","q1xk2neu":"qe4a6u8","q17h9u1q":"qeb49cl","q1pngtn1":"qvxivuz","qhvpz9k":"q1wgkvsc","q1ujljji":"q15w7aw8","q1dwrsyb":"qkr58bv","quzi0":"qo06kxd","q1aw9i39":"q34gpla","q19d2943":"qdeolng","qppldty":"qhhcd3j","ql66kit":"q52rrfm","q18nxaz3":"q1xkxle6","qsj4l24":"q555tvi","qdw7xba":"qaxpp30","q1hcitk9":"q1e6pr9k","qli9gyz":"qnrxrrp","q1gu0k1h":"q1mo7pod","q1ewpgz5":"qm9suqr","qeupp3t":"q1ejf8um","q1b6m9jl":"q1n1m7f1","qmkmy4h":"q1xkxle6","qi6he3x":"q8l2xmo","q1u2glmv":"qh0tumh","q1kgdajy":"q19e9ps8","qo612r6":"q1v35jkr","q12zieqq":"q19dr42v","q13357xe":"q1qoqrgn","q11pn2yw":"qkh19tf","qne3o54":"qz6pnea","q1ekbbcj":"q6vs7iu","q13zsiqx":"q1kgwt2a","qu627md":"qe8rowi","q15iu19j":"q14cdk29","q18xsd69":"qiwkw1u","q1pi4428":"q19u4s2y","q9p1t5r":"qkly3m9","q5ypoqs":"qjyz5l8","q1xaeph6":"q1zo3tz","q1azjyj4":"q1nsd21z","q11fs4qv":"qc5mdry","qgll2im":"q1abyuri","q15qalt7":"q13eo24h","q1gyqvy2":"qa817za","q5ixarj":"qgr4i0e","qw4ot7u":"q1kgvwbu","q120nahv":"qtnegs6","q1ruid8g":"qa33y4","qli0bwk":"q1c6y4i4","q1wida5k":"qxukokk","q19hskd":"qw6kpud","qe7p30n":"qokxff","q1bc6xiq":"qlikw0r","q66dkqp":"qagxdqv","q1gu2xw7":"q18llype","q1f98lh9":"q1qwsd20","q199pmes":"qyhfch3","qn8u6jd":"qty9rtz","q7v6n77":"qhpsfaa","qar7vns":"q1gzuluq","qwe4729":"q1o37g1n","q1s0v5hn":"q1duwepe","qwqj9vk":"qxukokk","q13j79fr":"qkh3vio","q1bwud0l":"qnvtewt","q1wf7gqm":"q3qorzd","qpze0tz":"q1nnmxvn","q19zd0jo":"q1jd0nvy","q1o17vyk":"qzfhd7x","q2pfgg9":"q35zpkj","q1723f9f":"q15iisu1","q1d6locz":"q8cizys","q5yglj7":"q1btj6ae","q1snpxov":"qffb6zj","q1348huw":"qbo6r61","q14a0t81":"q1ogb7dj","qd029ry":"qqbbt1f","q1vi32cq":"q8t462q","q1v6mlob":"qotrneo","qq4u1im":"qw97b1q","q1fj3wj8":"q1mftqvj","q6axdgt":"qed9tuo","qdohyhc":"q4f2ne3","qu4hph8":"qu1omc5","q1982i47":"qtqcr7x","q1ciuy7b":"q1hlod77","q367yvs":"q1ucpdze","qarwr08":"q9sapyo","qjd1zlq":"q1o4s1gb","q1o3piwf":"qp224u","q1i8hguq":"q1miyojh","qzqcwe8":"q1oam7qt","q1ayv1yg":"q1rbntnj","q1knvn71":"qxmpdvv","q13u70i5":"q7w2l6b","q9lpry1":"q1aon9vm","q83u2kt":"qfs7x5c","q6l4o52":"q1q7qqel","q1qdfk8g":"qmgcr5b","q1s0fmb1":"q1yfbb3b","q1bzotg7":"q1xiqrjn","qp5fohm":"q138qowm","q1tph768":"q15jlksf","q3kn0g1":"qdik6m1","qeur78v":"q16zs3w9","qqxoyhd":"qs97jm6","qliwhjp":"q124c6j4","qn9lzlz":"qpqijkf","q1uxr2co":"qv1oqcx","qp0cej2":"q2klm7w","q1jrtkoi":"qxs63sg","q19fp0ph":"qpfgrbu","qxj81gr":"q1bs7pj9","qhh65ph":"qofr54b","qy8lmfw":"qkjg1q1","qhu4jsh":"q1vgw45m","qr2kxhv":"q1mofnbm","q1eirsga":"q1u6s6ky","q14lgql6":"qmxhh90","q1dl8fgq":"q1tbmvrw","q1wkpa0c":"qatyfhc","qxfrla3":"q1dvu271","q1vex6q1":"qwpov4y","qfcor1":"q1emldzj","qjmt6q6":"qc334o","qi1sdsf":"q196c41r","q40zyph":"qwhfmll","q1h9d6a":"qq2n8x1","q1xjkle1":"qcvsemr","qh4vqzo":"qq9gwwz","qsoptrj":"qzt2m3j","qourfe":"q1lrg92o","qh32ts8":"qnow7y","qfjrciz":"q1ht9zd","q7kijj3":"q8c2h53","q1ccl2pa":"qlgk73k","qzq4hlp":"qx8ygoe","qkbbc0p":"q1uaan28","qc1b61t":"q1e0mn7c","q1nf00gz":"qo7p4rz","qukq96":"q6tw5pi","q1f2jj0a":"qiezl0g","q160vrhx":"q1f3hy7h","q2g0z6l":"q1qb54g8","q1dnt361":"qfmhjs2","q1jw295d":"qepb3o2","q151s213":"q12b97md","q1nhcbxy":"qt92x1r","q15h13a7":"q61gxa3","q10avu5w":"q1xu26aq","qr8yvyz":"q1kw14nn","q1d1qp25":"q1reolkm","qyb2jol":"qmt7u84","q19z6vtk":"q1flw4eo","q1jce2nx":"qc3vfwr","quezq3j":"qtpepgm","q1mtga5l":"q14akaec"},"copy":{"q1ik7ptw":["i0514f4ebea"],"q1xg5yw7":["i53fbe5734b"],"q1xkxle6":["i48b31a4c3e"],"qxukokk":["iefbbe73b55"]}};
/* QID-MIGRACIJA:START (blok uporablja test-qid-migracija.js; ne spreminjaj oznak) */
function qhash(text) {
  const s = text || "";
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return "q" + (h >>> 0).toString(36);
}
function qidWith(q, A) {
  if (q && q.id) return q.id;
  const h = qhash((q && q.q) || "");
  return (A && A.alias && A.alias[h]) || h;
}
/* Migracija starih ključev ob VSAKEM zagonu (brez zastavice: stara gradnja v odprtem zavihku lahko še piše pod stare ključe).
   qstat: star zapis se združi v novega, kot da bi stari odgovori prišli pred novimi (f = 0,9^n = 1 - nov.a/10), nato se izbriše.
   mixuse: števci se seštejejo. rankedseen: ključi v seznamih se preslikajo. copy (isto besedilo, različna vsebina): nov id
   dobi kopijo statistike starega ključa, samo če zapisa še nima (star ključ ostane, ker je še živ id).
   resume: zavrže nedokončan kviz, ki vsebuje vprašanje s starim besedilom (hash je ključ aliasa). Vrne seznam spremenjenih ključev. */
function migrateQids(st, A) {
  const alias = (A && A.alias) || {}, copy = (A && A.copy) || {};
  const olds = Object.keys(alias), changed = [];
  const num = (x) => (typeof x === "number" && isFinite(x) ? x : 0);
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const qs = st.get("indeks.qstat.v1", null);
  if (obj(qs)) {
    let ch = false;
    for (const o of olds) {
      if (!(o in qs)) continue;
      const s = qs[o], t = alias[o], n = qs[t];
      if (obj(s)) {
        if (!obj(n)) qs[t] = { a: num(s.a), c: num(s.c) };
        else { const f = Math.min(1, Math.max(0, 1 - num(n.a) / 10)); qs[t] = { a: num(n.a) + num(s.a) * f, c: num(n.c) + num(s.c) * f }; }
      }
      delete qs[o]; ch = true;
    }
    for (const h of Object.keys(copy)) if (obj(qs[h])) for (const t of copy[h]) if (!(t in qs)) { qs[t] = { a: num(qs[h].a), c: num(qs[h].c) }; ch = true; }
    if (ch) { st.set("indeks.qstat.v1", qs); changed.push("qstat"); }
  }
  const mu = st.get("indeks.mixuse.v1", null);
  if (obj(mu)) {
    let ch = false;
    for (const o of olds) { if (!(o in mu)) continue; const t = alias[o]; mu[t] = num(mu[t]) + num(mu[o]); delete mu[o]; ch = true; }
    for (const h of Object.keys(copy)) if (h in mu) for (const t of copy[h]) if (!(t in mu)) { mu[t] = num(mu[h]); ch = true; }
    if (ch) { st.set("indeks.mixuse.v1", mu); changed.push("mixuse"); }
  }
  const rs = st.get("indeks.rankedseen.v1", null);
  if (obj(rs)) {
    let ch = false;
    for (const k of Object.keys(rs)) if (Array.isArray(rs[k]) && rs[k].some((id) => alias[id])) { rs[k] = rs[k].map((id) => alias[id] || id); ch = true; }
    if (ch) { st.set("indeks.rankedseen.v1", rs); changed.push("rankedseen"); }
  }
  const re = st.get("indeks.resume.v1", null);
  if (obj(re)) {
    const stale = (e) => obj(e) && Object.values(e).some((v) => Array.isArray(v) && v.some((q) => obj(q) && typeof q.q === "string" && alias[qhash(q.q)]));
    const bad = Object.keys(re).filter((k) => stale(re[k]));
    if (bad.length) { bad.forEach((k) => delete re[k]); st.set("indeks.resume.v1", re); changed.push("resume"); }
  }
  return changed;
}
/* QID-MIGRACIJA:END */
function qid(q) { return qidWith(q, QID_ALIAS); }
function loadMixUse() { return store.get(MIX_KEY, {}); }
// uteženo vzorčenje brez ponavljanja: že uporabljena vprašanja dobijo utež 0.8^uporab
function weightedSample(pool, n) {
  const use = loadMixUse();
  const items = pool.map((q) => ({ q, w: Math.pow(0.8, use[qid(q)] || 0) }));
  const out = [];
  n = Math.min(n, items.length);
  for (let k = 0; k < n; k++) {
    let tot = 0;
    for (const it of items) tot += it.w;
    let r = Math.random() * tot, idx = items.length - 1;
    for (let i = 0; i < items.length; i++) { r -= items[i].w; if (r <= 0) { idx = i; break; } }
    out.push(items[idx].q);
    items.splice(idx, 1);
  }
  return out;
}
function bumpMixUse(qs) {
  const use = loadMixUse();
  qs.forEach((q) => { const id = qid(q); use[id] = (use[id] || 0) + 1; });
  store.set(MIX_KEY, use);
}

/* --- uspešnost po vprašanju (recency-uteženo) za pametno vzorčenje --- */
const QSTAT_KEY = "indeks.qstat.v1";
function loadQStat() { return store.get(QSTAT_KEY, {}); }
function recordQ(q, ok) {
  const m = loadQStat(), id = qid(q), s = m[id] || { a: 0, c: 0 };
  // eksponentno padanje (faktor 0.9): zadnji odgovori štejejo bolj
  m[id] = { a: s.a * 0.9 + 1, c: s.c * 0.9 + (ok ? 1 : 0) };
  store.set(QSTAT_KEY, m);
}
try { migrateQids(store, QID_ALIAS); } catch (e) { /* migracija ne sme ustaviti aplikacije */ }
const themeKeyOf = (d) => { const m = /tema\s*(\d+)/i.exec(d.name || ""); return m ? "t" + m[1] : "d:" + (d.id || d.name); };

/* Pametno uteženo vzorčenje:
   utež = 0.8^prikazov × temaFaktor × vprašanjeFaktor.
   temaFaktor = 1 + 1.5·(1 − glajena_uspešnost_teme)   (empirični Bayes, prior 0.7, K=8)
   vprašanjeFaktor = 1 + miss_rate   (le pri ≥~2 poskusih)
   Izbrani nabor je urejen šibko-najprej (padajoča utež). */
function weightedSampleSmart(decks, n) {
  const use = loadMixUse(), qs = loadQStat();
  const grp = {};
  decks.forEach((d) => { const tk = themeKeyOf(d); const g = grp[tk] || (grp[tk] = { a: 0, c: 0 }); d.questions.forEach((q) => { const s = qs[qid(q)]; if (s) { g.a += s.a; g.c += s.c; } }); });
  const themeFactor = (tk) => { const g = grp[tk] || { a: 0, c: 0 }; const p = (g.c + 8 * 0.7) / (g.a + 8); return 1 + 1.5 * (1 - p); };
  const items = [];
  decks.forEach((d) => { const tk = themeKeyOf(d); d.questions.forEach((q) => {
    const id = qid(q), s = qs[id] || { a: 0, c: 0 };
    const qMiss = s.a >= 1.5 ? Math.max(0, 1 - s.c / s.a) : 0;
    items.push({ q, w: Math.pow(0.8, use[id] || 0) * themeFactor(tk) * (1 + qMiss) });
  }); });
  const out = [];
  n = Math.min(n, items.length);
  for (let k = 0; k < n; k++) {
    let tot = 0; for (const it of items) tot += it.w;
    let r = Math.random() * tot, idx = items.length - 1;
    for (let i = 0; i < items.length; i++) { r -= items[i].w; if (r <= 0) { idx = i; break; } }
    out.push(items[idx]); items.splice(idx, 1);
  }
  out.sort((x, y) => y.w - x.w); // šibko / največkrat zgrešeno najprej
  return out.map((o) => o.q);
}

/* Mastery nad celotnim bazenom mešanega kviza (recency-utežena uspešnost po vprašanju).
   osvojeno = vsaj 1 poskus in uspešnost c/a ≥ 0.67; everCorrect = vsaj enkrat pravilno (c>0). */
function poolMastery(pool) {
  const qs = loadQStat();
  const seen = new Set();
  let total = 0, everCorrect = 0, mastered = 0;
  pool.forEach((q) => {
    const id = qid(q); if (seen.has(id)) return; seen.add(id); total++;
    const s = qs[id]; if (!s || !s.a) return;
    if (s.c > 0) everCorrect++;
    if (s.c / s.a >= 0.67) mastered++;
  });
  return { total, everCorrect, mastered, weak: total - mastered };
}
/* Najšibkejša (še neosvojena) vprašanja, urejena od najnižje uspešnosti; nevidena = uspešnost 0. */
function weakestSample(pool, n) {
  const qs = loadQStat();
  const seen = new Set(); const arr = [];
  pool.forEach((q) => {
    const id = qid(q); if (seen.has(id)) return; seen.add(id);
    const s = qs[id] || { a: 0, c: 0 };
    const rate = s.a >= 1 ? s.c / s.a : 0;
    if (rate < 0.67) arr.push({ q, rate });
  });
  arr.sort((a, b) => a.rate - b.rate);
  return arr.slice(0, n).map((x) => x.q);
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,900&family=Spline+Sans:wght@400;500;600;700&display=swap');
:root{
  --paper:#efe7d8; --paper2:#f6f0e4; --ink:#191712; --ink2:#5d574a;
  --terra:#b3471f; --teal:#1f6f5c; --red:#a4291f; --line:#d8cfbd;
  --okbg:#e7f1ec; --badbg:#f6e6e3; --back2:#fbf7ee;
}
.ix-dark{
  --paper:#1a1714; --paper2:#231f1b; --ink:#f0e9da; --ink2:#b3a892;
  --terra:#e0794f; --teal:#5bbfa3; --red:#e0857a; --line:#3a342c;
  --okbg:#1e3a30; --badbg:#3a2422; --back2:#2a2520;
}
.ix-root, .ix-root *{transition:background-color .5s ease, color .5s ease, border-color .5s ease;}
.ix-root button{color:inherit;}
html,body{overflow-x:hidden;overflow-x:clip;}
.ix-root{font-family:'Spline Sans',system-ui,sans-serif;color:var(--ink);position:relative;overflow-x:hidden;overflow-x:clip;background:
  radial-gradient(70% 55% at 100% 0%, rgba(179,71,31,.17) 0%, transparent 62%),
  radial-gradient(65% 55% at 0% 100%, rgba(31,111,92,.16) 0%, transparent 62%),
  radial-gradient(50% 40% at 85% 95%, rgba(214,170,80,.14) 0%, transparent 65%),
  radial-gradient(120% 80% at 100% 0%, #f7f1e6 0%, transparent 55%),
  radial-gradient(120% 90% at 0% 100%, #ece2cf 0%, transparent 50%), var(--paper);
  background-attachment:fixed;
  transition:background .5s ease, color .5s ease;}
.ix-dark.ix-root{background:
  radial-gradient(70% 55% at 100% 0%, rgba(224,121,79,.16) 0%, transparent 62%),
  radial-gradient(65% 55% at 0% 100%, rgba(91,191,163,.13) 0%, transparent 62%),
  radial-gradient(50% 40% at 85% 95%, rgba(214,170,80,.09) 0%, transparent 65%),
  radial-gradient(120% 80% at 100% 0%, #2a241d 0%, transparent 55%),
  radial-gradient(120% 90% at 0% 100%, #15120f 0%, transparent 50%), var(--paper);
  background-attachment:fixed;}
/* nežen vzorec simbolov (Σ % € § π ∫ …), bolj viden ob robovih kot za vsebino */
.ix-root::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.055;
  background-image:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22260%22%20height%3D%22260%22%3E%3Ctext%20x%3D%2234%22%20y%3D%2246%22%20transform%3D%22rotate%28-12%2034%2046%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23191712%22%3E%CE%A3%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%2230%22%20transform%3D%22rotate%2810%20150%2030%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23191712%22%3E%25%3C%2Ftext%3E%3Ctext%20x%3D%22214%22%20y%3D%2292%22%20transform%3D%22rotate%28-8%20214%2092%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23191712%22%3E%E2%82%AC%3C%2Ftext%3E%3Ctext%20x%3D%2278%22%20y%3D%22118%22%20transform%3D%22rotate%2814%2078%20118%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2232%22%20fill%3D%22%23191712%22%3E%C2%A7%3C%2Ftext%3E%3Ctext%20x%3D%22176%22%20y%3D%22168%22%20transform%3D%22rotate%28-14%20176%20168%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23191712%22%3E%CF%80%3C%2Ftext%3E%3Ctext%20x%3D%2230%22%20y%3D%22196%22%20transform%3D%22rotate%288%2030%20196%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2234%22%20fill%3D%22%23191712%22%3E%E2%88%AB%3C%2Ftext%3E%3Ctext%20x%3D%22118%22%20y%3D%22222%22%20transform%3D%22rotate%28-6%20118%20222%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23191712%22%3E%C2%B6%3C%2Ftext%3E%3Ctext%20x%3D%22232%22%20y%3D%22226%22%20transform%3D%22rotate%2812%20232%20226%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23191712%22%3E%CE%94%3C%2Ftext%3E%3Ctext%20x%3D%2296%22%20y%3D%2270%22%20transform%3D%22rotate%280%2096%2070%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2222%22%20fill%3D%22%23191712%22%3E%E2%89%88%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%22120%22%20transform%3D%22rotate%28-10%2012%20120%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%20fill%3D%22%23191712%22%3E%E2%88%9A%3C%2Ftext%3E%3C%2Fsvg%3E');background-size:260px 260px;
  -webkit-mask-image:radial-gradient(ellipse 55% 70% at 50% 35%, rgba(0,0,0,.25) 0%, #000 85%);
  mask-image:radial-gradient(ellipse 55% 70% at 50% 35%, rgba(0,0,0,.25) 0%, #000 85%);}
.ix-dark.ix-root::before{opacity:.06;background-image:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22260%22%20height%3D%22260%22%3E%3Ctext%20x%3D%2234%22%20y%3D%2246%22%20transform%3D%22rotate%28-12%2034%2046%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23f0e9da%22%3E%CE%A3%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%2230%22%20transform%3D%22rotate%2810%20150%2030%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23f0e9da%22%3E%25%3C%2Ftext%3E%3Ctext%20x%3D%22214%22%20y%3D%2292%22%20transform%3D%22rotate%28-8%20214%2092%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23f0e9da%22%3E%E2%82%AC%3C%2Ftext%3E%3Ctext%20x%3D%2278%22%20y%3D%22118%22%20transform%3D%22rotate%2814%2078%20118%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2232%22%20fill%3D%22%23f0e9da%22%3E%C2%A7%3C%2Ftext%3E%3Ctext%20x%3D%22176%22%20y%3D%22168%22%20transform%3D%22rotate%28-14%20176%20168%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2230%22%20fill%3D%22%23f0e9da%22%3E%CF%80%3C%2Ftext%3E%3Ctext%20x%3D%2230%22%20y%3D%22196%22%20transform%3D%22rotate%288%2030%20196%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2234%22%20fill%3D%22%23f0e9da%22%3E%E2%88%AB%3C%2Ftext%3E%3Ctext%20x%3D%22118%22%20y%3D%22222%22%20transform%3D%22rotate%28-6%20118%20222%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23f0e9da%22%3E%C2%B6%3C%2Ftext%3E%3Ctext%20x%3D%22232%22%20y%3D%22226%22%20transform%3D%22rotate%2812%20232%20226%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2226%22%20fill%3D%22%23f0e9da%22%3E%CE%94%3C%2Ftext%3E%3Ctext%20x%3D%2296%22%20y%3D%2270%22%20transform%3D%22rotate%280%2096%2070%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2222%22%20fill%3D%22%23f0e9da%22%3E%E2%89%88%3C%2Ftext%3E%3Ctext%20x%3D%2212%22%20y%3D%22120%22%20transform%3D%22rotate%28-10%2012%20120%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%20fill%3D%22%23f0e9da%22%3E%E2%88%9A%3C%2Ftext%3E%3C%2Fsvg%3E');}
.ix-root > div{position:relative;z-index:1;}
@media (prefers-reduced-motion:no-preference){.ix-root::before{animation:ixDrift 90s linear infinite;}}
@keyframes ixDrift{to{background-position:260px 260px;}}
/* plošča Formule */
.ix-root .ix-formbtn{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:7px;padding:10px 15px;border-radius:999px;border:1px solid var(--line);background:var(--ink);color:var(--paper);font-weight:700;font-size:13.5px;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.22);}
.ix-root .ix-formpanel{position:fixed;right:14px;top:14px;bottom:14px;width:min(380px,calc(100vw - 28px));z-index:60;display:flex;flex-direction:column;background:var(--paper2);border:1px solid var(--line);border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.28);overflow:hidden;}
.ix-formhead{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line);font-size:14px;}
.ix-root .ix-formx{background:none;border:none;cursor:pointer;color:var(--ink2);display:grid;place-items:center;padding:4px;border-radius:8px;}
.ix-root .ix-formx:hover{background:var(--paper);}
.ix-formsearch{display:flex;align-items:center;gap:7px;margin:10px 12px 4px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--paper);}
.ix-formsearch input{flex:1;border:none;outline:none;background:transparent;color:var(--ink);font-size:13.5px;min-width:0;}
.ix-formbody{flex:1;overflow-y:auto;padding:6px 14px 18px;-webkit-overflow-scrolling:touch;}
.ix-formgroup{margin:14px 0 6px;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--terra);}
.ix-formitem{padding:8px 0;border-bottom:1px dashed var(--line);}
.ix-formname{font-size:12.5px;color:var(--ink2);font-weight:600;}
.ix-formf{margin-top:2px;font-family:'Spline Sans',system-ui,sans-serif;font-size:14.5px;font-weight:500;color:var(--ink);line-height:1.45;word-break:break-word;}
.ix-formd{margin-top:2px;font-size:12px;color:var(--ink2);line-height:1.4;}
@media (max-width:760px){.ix-root .ix-formpanel{left:8px;right:8px;top:auto;bottom:8px;width:auto;height:58vh;}.ix-root .ix-formbtn{right:12px;bottom:12px;}}
.ix-serif{font-family:'Fraunces',Georgia,serif;}
.ix-fade{opacity:0;transform:translateY(10px);animation:ixIn .5s cubic-bezier(.2,.7,.2,1) forwards;}
.ix-fig{--fgold:#a8780f;--fblue:#2f62a0;margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid var(--line);}
.ix-dark .ix-fig{--fgold:#e3b54a;--fblue:#7fb0e6;}
.ix-fig.bare{margin:0;padding:0;border:0;}
.ix-fig svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto;overflow:visible;font-family:'Spline Sans',system-ui,sans-serif;}
.ix-fig *{transition:none;}
.ix-fig text{fill:var(--ink2);font-size:11px;}
.ix-fig .t{fill:var(--ink2);}
.ix-fig .tl{fill:var(--ink);font-weight:700;font-size:12.5px;}
.ix-fig .tv{fill:var(--ink);font-weight:700;font-size:12px;}
.ix-fig .tc{fill:var(--ink);font-weight:600;}
.ix-fig .tD{fill:var(--teal);font-weight:700;}
.ix-fig .tS{fill:var(--terra);font-weight:700;}
.ix-fig .lg{fill:var(--ink2);font-size:11.5px;}
.ix-fig .ax{stroke:var(--ink2);stroke-width:1.2;fill:none;}
.ix-fig .arh{fill:var(--ink2);}
.ix-fig .gd{stroke:var(--ink2);stroke-width:.9;stroke-dasharray:3 3;opacity:.65;}
.ix-fig .ar{stroke:var(--ink);stroke-width:1.4;}
.ix-fig .cD{stroke:var(--teal);stroke-width:2.2;fill:none;stroke-linecap:round;}
.ix-fig .cS{stroke:var(--terra);stroke-width:2.2;fill:none;stroke-linecap:round;}
.ix-fig .c3{stroke:var(--ink);stroke-width:2;fill:none;stroke-linecap:round;}
.ix-fig .c4{stroke:var(--fblue);stroke-width:2;fill:none;stroke-linecap:round;}
.ix-fig .c5{stroke:var(--fgold);stroke-width:2;fill:none;stroke-linecap:round;}
.ix-fig .cD2,.ix-fig .cS2,.ix-fig .c32{stroke-dasharray:5 4;}
.ix-fig .cD2{stroke:var(--teal);stroke-width:2;fill:none;} .ix-fig .cS2{stroke:var(--terra);stroke-width:2;fill:none;} .ix-fig .c32{stroke:var(--ink2);stroke-width:1.8;fill:none;}
.ix-fig .pl{stroke:var(--ink);stroke-width:1.3;fill:none;}
.ix-fig .dsh{stroke-dasharray:6 4;}
.ix-fig .dt{fill:var(--ink);}
.ix-fig .a0{fill:var(--ink);fill-opacity:.07;stroke:var(--ink2);stroke-width:.6;stroke-opacity:.5;}
.ix-fig .a1{fill:var(--teal);fill-opacity:.34;}
.ix-fig .a2{fill:var(--terra);fill-opacity:.24;}
.ix-fig .a3{fill:var(--fgold);fill-opacity:.32;}
.ix-fig .a4{fill:var(--fblue);fill-opacity:.3;}
.ix-fig .a5{fill:var(--red);fill-opacity:.38;}
.ix-fig .hz{stroke:var(--terra);stroke-width:.8;stroke-opacity:.7;}
.ix-fig .sw12{fill:var(--teal);fill-opacity:.3;stroke:var(--terra);stroke-width:2;}
.ix-fig .thick{stroke-width:4.5;stroke-opacity:.5;}
.ix-dark .ix-fig .a1{fill-opacity:.42;} .ix-dark .ix-fig .a2{fill-opacity:.36;} .ix-dark .ix-fig .a3{fill-opacity:.38;} .ix-dark .ix-fig .a4{fill-opacity:.4;} .ix-dark .ix-fig .a5{fill-opacity:.45;} .ix-dark .ix-fig .a0{fill-opacity:.1;}
@keyframes ixIn{to{opacity:1;transform:none;}}
.ix-card{background:var(--paper2);border:1px solid var(--line);border-radius:16px;
  transition:transform .18s ease, box-shadow .18s ease, border-color .5s ease, background-color .5s ease, color .5s ease;}
.ix-card:hover{transform:translateY(-3px);box-shadow:0 14px 30px -18px rgba(25,23,18,.45);border-color:var(--terra);}
.ix-tier{font-family:'Fraunces',serif;font-weight:900;font-size:13px;line-height:1;
  width:30px;height:30px;display:grid;place-items:center;border-radius:9px;}
.ix-chip{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:var(--ink2);}
.ix-opt{text-align:left;width:100%;background:var(--paper2);border:1.5px solid transparent;
  border-radius:13px;padding:14px 16px;cursor:pointer;transition:all .14s;font-size:15px;}
.ix-opt:hover:not(:disabled),.ix-opt.kbsel{border-color:var(--ink);transform:translateX(3px);}
.ix-opt.kbsel{box-shadow:0 0 0 3px color-mix(in srgb, var(--ink) 14%, transparent);}
.ix-opts.kbnav .ix-opt:hover:not(.kbsel){border-color:transparent;transform:none;}
.ix-root .ix-tshape{width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;background:var(--paper);box-sizing:border-box;}
.ix-root .ix-tshape.dec{border:2px solid var(--terra);border-radius:7px;color:var(--terra);}
.ix-root .ix-tshape.chance{border:2px solid var(--teal);border-radius:50%;color:var(--teal);}
.ix-root .ix-tslot{font:inherit;font-size:12.5px;font-weight:700;color:var(--ink);background:var(--paper);border:1.5px solid transparent;border-radius:8px;padding:2px 8px;min-width:46px;white-space:nowrap;line-height:1.3;cursor:default;}
.ix-root .ix-tslot.blank{border-style:dashed;border-color:var(--ink2);cursor:pointer;transition:box-shadow .15s,border-color .15s,background .15s;}
.ix-root .ix-tslot.blank:disabled{cursor:default;}
.ix-root .ix-poolchip{transition:transform .12s,background .15s,color .15s;}
.ix-root .ix-poolchip:active{transform:scale(.94);}
.ix-opt:disabled{cursor:default;}
.ix-kbd{display:inline-block;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink2);background:var(--paper2);border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:3px 6px;min-width:12px;text-align:center;}
.ix-kbdhint{display:none;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:12px;color:var(--ink2);margin-top:14px;}
.ix-kbdhint span{display:inline-flex;align-items:center;gap:5px;}
.ix-optkey-num{display:none;}
@media (hover:hover) and (pointer:fine){.ix-kbdhint{display:flex;}.ix-optkey-num{display:inline-block;}.ix-optkey-letter{display:none;}}
.ix-bar{height:6px;background:var(--line);border-radius:99px;overflow:hidden;}
.ix-bar>span{display:block;height:100%;background:var(--terra);transition:width .4s ease;}
.ix-btn{font-weight:600;border-radius:12px;cursor:pointer;}
.ix-seg{display:inline-flex;gap:4px;padding:4px;background:var(--paper2);border:1px solid var(--line);border-radius:13px;}
.ix-seg button{font-family:'Fraunces',serif;font-weight:600;font-size:15px;border:none;background:none;color:var(--ink2);
  padding:7px 16px;border-radius:9px;cursor:pointer;transition:background .15s, color .15s;}
.ix-seg button:hover{color:var(--ink);}
.ix-seg button[aria-pressed="true"]{background:var(--ink);color:var(--paper);}
.ix-sec{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;display:flex;align-items:center;gap:7px;margin-bottom:11px;}
.ix-notes{font-size:15px;line-height:1.62;color:var(--ink);min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:break-word;}
.ix-notes img,.ix-notes svg,.ix-notes figure{max-width:100%;height:auto;box-sizing:border-box;}
.ix-notes h2{font-family:'Fraunces',serif;font-size:21px;font-weight:900;margin:28px 0 12px;color:var(--terra);letter-spacing:-.01em;}
.ix-notes h2:first-child{margin-top:0;}
.ix-sec-head{width:100%;text-align:left;background:none;border:none;padding:14px 16px;cursor:pointer;display:flex;align-items:flex-start;gap:12px;color:var(--ink);font:inherit;}
.ix-sec-head:hover{background:var(--paper2);}
.ix-sec-title{font-family:'Fraunces',serif;font-size:18px;font-weight:900;color:var(--terra);letter-spacing:-.01em;line-height:1.25;flex:1;min-width:0;overflow-wrap:anywhere;}
.ix-sec-title i{font-weight:400;font-size:13px;color:var(--ink2);font-style:normal;}
.ix-toc-item{width:100%;text-align:left;background:none;border:none;border-top:1px solid var(--line);padding:9px 6px;cursor:pointer;display:flex;align-items:center;gap:10px;color:var(--ink);font:inherit;font-size:14px;}
.ix-toc-item:first-child{border-top:none;}
.ix-toc-item:hover{background:var(--paper2);}
.ix-toc-item .ix-toc-n{min-width:24px;height:24px;border-radius:7px;background:var(--paper2);border:1px solid var(--line);display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--ink2);flex-shrink:0;}
.ix-toc-item.on .ix-toc-n{background:var(--terra);color:#fff;border-color:var(--terra);}
.ix-sub-chip{font-size:12.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink2);cursor:pointer;text-align:left;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ix-sub-chip:hover{border-color:var(--ink);color:var(--ink);}
.ix-sub-chip.bm{border-color:var(--teal);color:var(--teal);}
.ix-root .ix-tocbtn{position:fixed;left:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:7px;padding:10px 15px;border-radius:999px;border:1px solid var(--line);background:var(--ink);color:var(--paper);font-weight:700;font-size:13.5px;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.22);}
.ix-root .ix-tocpanel{left:14px;right:auto;}
.ix-root .ix-playbtn{width:42px;height:42px;border-radius:50%;border:0;color:var(--paper);display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:background .2s,transform .12s;}
.ix-root .ix-playbtn:active{transform:scale(.92);}
.ix-root .ix-player{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:65;width:min(640px,calc(100vw - 20px));box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:16px;border:1px solid var(--line);background:var(--paper2);box-shadow:0 12px 32px rgba(25,23,18,.2);overflow:hidden;animation:ixPlayerIn .32s cubic-bezier(.2,.8,.2,1);}
@keyframes ixPlayerIn{from{opacity:0;transform:translate(-50%,18px);}to{opacity:1;transform:translate(-50%,0);}}
.ix-root .ix-pbar{position:absolute;left:0;top:0;height:3px;background:var(--terra);transition:width .3s linear;}
.ix-root .ix-ptitle{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px;background:none;border:0;padding:0 2px;cursor:pointer;color:var(--ink);font:inherit;text-align:left;}
.ix-root .ix-ptitle .t{font-weight:600;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.ix-root .ix-ptitle .s{font-size:11.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.ix-root .ix-pclose{background:none;border:0;color:var(--ink2);cursor:pointer;padding:6px;display:grid;place-items:center;flex-shrink:0;}
.ix-root.has-player{padding-bottom:84px;}
.ix-root.has-player .ix-formbtn,.ix-root.has-player .ix-tocbtn,.ix-root.has-player .ix-totop{bottom:calc(84px + env(safe-area-inset-bottom));}
@media (max-width:560px){.ix-root .ix-pskip{display:none;}}
.ix-root .ix-phint{display:none;font-size:11px;color:var(--ink2);white-space:nowrap;}
@media (min-width:900px) and (hover:hover){.ix-root .ix-phint{display:inline;}}
/* Glava na telefonu: brez napisa "indeks.", krajši vzdevek, manjše ikone, da so vsi gumbi vidni */
@media (max-width:560px){.ix-root .ix-header{gap:7px!important;}.ix-root .ix-header>*{flex-shrink:0;}.ix-root .ix-header>.ix-userpill{flex-shrink:1;min-width:0;}.ix-root .ix-brandtext{display:none;}.ix-root .ix-userpill{max-width:118px!important;padding:6px 9px!important;}.ix-root .ix-hbtn{width:34px!important;height:34px!important;flex-shrink:0;}}
@media (max-width:400px){.ix-root .ix-hbtn{width:32px!important;height:32px!important;}}
@media (max-width:360px){.ix-root .ix-userpill{max-width:92px!important;}}
.ix-root .ix-actl{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap;min-width:0;}
.ix-root .ix-actl-bar{flex:1 1 220px;display:flex;align-items:center;gap:8px;min-width:0;}
.ix-root .ix-actl-btns{display:flex;gap:8px;flex-shrink:0;}
.ix-root .ix-aep .ix-chip{overflow-wrap:anywhere;}
@media (max-width:560px){.ix-root .ix-actl-btns{width:100%;justify-content:flex-end;}}
.ix-root .ix-foldhead{width:100%;display:flex;align-items:center;gap:10px;background:none;border:0;border-bottom:1px solid var(--line);padding:11px 2px 10px;cursor:pointer;color:inherit;font:inherit;text-align:left;}
.ix-root .ix-foldhead .ix-sec{flex:1;min-width:0;}
.ix-root .ix-foldmeta{flex-shrink:0;}
.ix-root .ix-foldchev{color:var(--ink2);flex-shrink:0;transition:transform .3s cubic-bezier(.2,.8,.2,1);}
.ix-root .ix-foldchev.on{transform:rotate(180deg);}
.ix-root .ix-fold{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .34s cubic-bezier(.2,.8,.2,1),opacity .24s ease;}
.ix-root .ix-fold.on{grid-template-rows:1fr;opacity:1;}
.ix-root .ix-foldin{overflow:hidden;min-height:0;visibility:hidden;transition:visibility 0s .34s;}
.ix-root .ix-fold.on .ix-foldin{visibility:visible;transition:none;}
.ix-root .ix-totop{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:50;width:42px;height:42px;border-radius:999px;border:1px solid var(--line);background:var(--paper2);color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.18);opacity:.92;}
.ix-root .ix-totop:hover{opacity:1;border-color:var(--ink);}
@media (max-width:760px){.ix-root .ix-totop{bottom:14px;width:40px;height:40px;}}
.ix-tocrow{width:100%;text-align:left;background:none;border:none;border-bottom:1px dashed var(--line);padding:8px 4px;cursor:pointer;display:flex;align-items:center;gap:9px;color:var(--ink);font:inherit;font-size:13.5px;line-height:1.3;}
.ix-tocrow:hover{background:var(--paper);}
.ix-tocrow.sub{padding-left:38px;font-size:12.5px;color:var(--ink2);border-bottom:none;padding-top:4px;padding-bottom:4px;}
.ix-tocrow.sub:hover{color:var(--ink);}
.ix-tocrow .ix-toc-n{min-width:22px;height:22px;border-radius:7px;background:var(--paper);border:1px solid var(--line);display:grid;place-items:center;font-size:11px;font-weight:700;color:var(--ink2);flex-shrink:0;}
.ix-tocrow.on .ix-toc-n{background:var(--terra);color:#fff;border-color:var(--terra);}
.ix-tocrow .ix-toc-cnt{margin-left:auto;flex-shrink:0;font-size:11px;font-weight:700;color:var(--ink2);}
.ix-tocrow .ix-toc-cnt.hit{color:var(--terra);}
.ix-mark{background:rgba(255,196,60,.55);color:inherit;border-radius:3px;padding:0 1px;}
.ix-dark .ix-mark{background:rgba(255,196,60,.32);}
@media (max-width:760px){.ix-root .ix-tocpanel{left:8px;right:8px;}.ix-root .ix-tocbtn{left:12px;bottom:12px;}}
.ix-notes h3{font-family:'Fraunces',serif;font-size:17px;font-weight:600;margin:0 0 8px;}
.ix-figfill .ix-ffslot{min-width:30px;padding:2px 6px;font-size:12.5px;line-height:1.25;background:var(--paper);z-index:2;white-space:nowrap;}
@media (max-width:560px){.ix-figfill .ix-ffslot{min-width:24px;padding:1px 4px;font-size:11px;}}
.ix-nsearch{position:relative;margin:0 0 14px;}
.ix-nsearch input{flex:1;min-width:0;border:0;outline:none;background:transparent;color:var(--ink);font-size:15px;padding:3px 0;}
.ix-nsearch .ix-kbd{font-size:11.5px;color:var(--ink2);border:1px solid var(--line);border-radius:5px;padding:0 6px;line-height:18px;}
.ix-nsearch-res{margin-top:8px;border:1px solid var(--line);border-radius:12px;background:var(--paper2);overflow:hidden;}
.ix-nsearch-tab{background:none;border:1px solid var(--line);border-radius:999px;padding:4px 10px;font-size:12.5px;color:var(--ink2);cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ix-nsearch-tab.on{background:var(--ink);color:var(--paper);border-color:var(--ink);}
.ix-nsearch-group{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--terra);padding:10px 8px 4px;}
.ix-nsearch-item{display:flex;flex-direction:column;gap:3px;width:100%;text-align:left;background:none;border:0;border-radius:9px;padding:8px 9px;cursor:pointer;color:var(--ink);font-size:14px;line-height:1.4;}
.ix-nsearch-item:hover{background:var(--paper);}
.ix-nsearch-snip{font-size:13px;color:var(--ink2);overflow-wrap:anywhere;}
.ix-notes a.ix-goto{color:var(--terra);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px;cursor:pointer;}
.ix-notes a.ix-goto:hover{text-decoration-thickness:2px;}
.ix-flash{animation:ixflash 1.8s ease-out;border-radius:8px;}
@keyframes ixflash{0%,35%{box-shadow:0 0 0 3px var(--terra);}100%{box-shadow:0 0 0 3px transparent;}}
.ix-notes .note-card{background:var(--paper2);border:1px solid var(--line);border-left:3px solid var(--terra);border-radius:12px;padding:14px 16px;margin:12px 0;}
.ix-notes ul{margin:6px 0;padding-left:20px;}
.ix-notes li{margin:5px 0;}
.ix-legalwrap{max-width:720px;margin:0 auto;}
.ix-legalcard{padding:22px 22px 26px;}
.ix-legaltoc{display:none;}
@media (min-width:1000px){
  .ix-legalwrap{max-width:none;width:min(1180px,calc(100vw - 64px));position:relative;left:50%;transform:translateX(-50%);}
  .ix-legalcols{display:grid;grid-template-columns:250px minmax(0,1fr);gap:32px;align-items:start;}
  .ix-legaltoc{display:block;position:sticky;top:20px;max-height:calc(100vh - 40px);overflow-y:auto;}
  .ix-legaltoc button{display:block;width:100%;text-align:left;background:none;border:none;padding:6px 10px;margin:1px 0;border-radius:8px;cursor:pointer;font:inherit;font-size:13.5px;line-height:1.35;color:var(--ink2);}
  .ix-legaltoc button:hover{background:var(--paper2);color:var(--ink);}
  .ix-legalcard{padding:36px 48px 40px;}
  .ix-legalcard h1{font-size:34px !important;}
  .ix-legalcard .ix-legal{font-size:16px;line-height:1.7;}
  .ix-legalcard .ix-legal h2{font-size:21px;margin:30px 0 10px;scroll-margin-top:20px;}
  .ix-legalmore{display:none;}
}
.ix-legal h2{font-size:19px;margin:24px 0 8px;}
.ix-legal a{color:var(--terra);text-decoration:underline;text-underline-offset:2px;}
.ix-legal-tbl{overflow-x:auto;margin:10px 0 14px;}
.ix-legal table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;}
.ix-notes.ix-legal th,.ix-notes.ix-legal td{text-align:left;vertical-align:top;padding:8px 10px;border:none;border-bottom:1px solid var(--line);background:none;}
.ix-legal th{font-weight:700;color:var(--ink2);font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;}
@media (max-width:600px){.ix-legal thead{display:none;}.ix-legal tr{display:block;padding:8px 0;border-bottom:1px solid var(--line);}.ix-notes.ix-legal td{display:block;border:none;padding:2px 0;}.ix-legal td::before{content:attr(data-h);display:block;font-size:11.5px;font-weight:700;color:var(--ink2);text-transform:uppercase;letter-spacing:.04em;}}
.ix-notes p{margin:8px 0;color:var(--ink2);}
.ix-notes .tip,.ix-notes .warn{margin-top:10px;padding:9px 12px;border-radius:9px;font-size:14px;background:var(--paper);border-left:3px solid var(--teal);}
.ix-notes .warn{border-left-color:var(--red);}
.ix-notes .tbl{overflow-x:auto;margin:10px 0;}
.ix-notes table{border-collapse:collapse;font-size:14px;min-width:100%;}
.ix-notes th,.ix-notes td{border:1px solid var(--line);padding:6px 9px;text-align:left;vertical-align:top;}
.ix-notes th{background:var(--paper);font-weight:700;}
.ix-notes pre{background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:10px 12px;font-size:12.5px;overflow-x:auto;line-height:1.45;}
.ix-notes ol{margin:6px 0;padding-left:22px;}
.ix-notes em{font-style:italic;}
.ix-notes b{color:var(--ink);}
.ix-notes i{color:var(--teal);font-style:normal;font-weight:600;}
.ix-notes figure.nimg{margin:12px 0;text-align:center;}
.ix-notes figure.nimg img{max-width:100%;max-height:520px;height:auto;border-radius:10px;border:1px solid var(--line);background:#fff;display:inline-block;cursor:zoom-in;}
.ix-notes figure.nimg figcaption{font-size:12.5px;color:var(--ink2);margin-top:5px;line-height:1.4;}
.ix-notes li figure.nimg{text-align:left;}
@media (max-width:560px){.ix-notes figure.nimg{margin:10px -8px;}.ix-notes figure.nimg img{border-radius:6px;max-height:none;}}
.ix-notes .tl-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:12.5px;color:var(--ink2);margin:4px 0 10px;}
.ix-notes .tl-ust{--tlc:var(--terra);}
.ix-notes .tl-spr{--tlc:var(--teal);}
.ix-notes .tl-nev{--tlc:var(--ink2);}
.ix-notes .tl-dot{width:11px;height:11px;border-radius:3px;display:inline-block;margin-left:4px;background:var(--tlc);}
.ix-notes details.tl{background:var(--paper2);border:1px solid var(--line);border-left:4px solid var(--tlc);border-radius:12px;margin:8px 0;overflow:hidden;}
.ix-notes details.tl-nev{border-style:dashed;border-left-style:solid;}
.ix-notes details.tl>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:14px;padding:11px 14px;user-select:none;}
.ix-notes details.tl>summary::-webkit-details-marker{display:none;}
.ix-notes details.tl>summary::after{content:"›";margin-left:auto;font-size:22px;line-height:1;color:var(--ink2);transition:transform .2s;}
.ix-notes details.tl[open]>summary::after{transform:rotate(90deg);}
.ix-notes details.tl>summary:hover{background:var(--paper);}
.ix-notes .tl-y{font-family:'Fraunces',serif;font-weight:900;font-size:18px;color:var(--tlc);width:92px;flex-shrink:0;display:flex;flex-direction:column;line-height:1.15;}
.ix-notes .tl-y small,.ix-notes .tl-t small{font-family:inherit;font-weight:500;font-size:11.5px;color:var(--ink2);}
.ix-notes .tl-t{display:flex;flex-direction:column;gap:2px;min-width:0;}
.ix-notes .tl-t b{font-size:15px;}
.ix-notes .tl-body{padding:2px 16px 14px;border-top:1px dashed var(--line);font-size:14.5px;}
@media (max-width:560px){.ix-notes .tl-y{width:58px;font-size:16px;}.ix-notes details.tl>summary{gap:10px;padding:10px 11px;}.ix-notes .tl-body{padding:2px 12px 12px;}.ix-notes .tl-t b{font-size:14.5px;}}
.ix-flip{perspective:1400px;height:280px;width:100%;}
.ix-flip-inner{position:relative;width:100%;height:100%;transition:transform .55s cubic-bezier(.2,.7,.2,1);transform-style:preserve-3d;cursor:pointer;}
.ix-flip-inner.flipped{transform:rotateY(180deg);}
.ix-face{position:absolute;inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden;
  border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;
  text-align:center;padding:28px;border:1px solid var(--line);background:var(--paper2);
  box-shadow:0 12px 28px -22px rgba(25,23,18,.5);}
.ix-face.back{transform:rotateY(180deg);background:var(--back2);border-left:3px solid var(--teal);}
.ix-spark{display:flex;align-items:flex-end;gap:3px;height:30px;}
.ix-spark>i{flex:1;background:var(--terra);border-radius:2px 2px 0 0;min-height:3px;opacity:.85;}
/* 1v1: modalno okno, vnosi, gumbi-pilule, značka */
.ix-root .ix-modalbg{position:fixed;inset:0;background:rgba(25,23,18,.45);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px;}
.ix-modal{background:var(--paper2);border:1px solid var(--line);border-radius:16px;width:min(560px,100%);max-height:85vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35);}
.ix-modalhead{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--line);}
.ix-modalbody{overflow-y:auto;padding:12px 16px 16px;-webkit-overflow-scrolling:touch;}
.ix-dialog{width:min(430px,100%);animation:ixPop .18s cubic-bezier(.2,.7,.2,1);}
@keyframes ixPop{from{opacity:0;transform:translateY(8px) scale(.98);}to{opacity:1;transform:none;}}
.ix-dialog-ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex-shrink:0;}
.ix-root .ix-input{padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font-size:14px;font-family:inherit;box-sizing:border-box;}
.ix-root .ix-tlink{background:none;border:none;padding:0;margin:0;font:inherit;color:inherit;text-align:left;cursor:pointer;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px;text-decoration-thickness:2px;}
.ix-root .ix-tlink:hover{color:var(--terra);text-decoration-color:var(--terra);}
.ix-root .ix-pill{background:none;border:1px solid var(--line);border-radius:999px;padding:5px 11px;cursor:pointer;color:var(--ink);font-size:12.5px;font-weight:600;white-space:nowrap;}
.ix-root .ix-pill.on{background:var(--teal);color:#fff;border-color:var(--teal);}
.ix-root .ix-pill.bad{color:var(--red);}
.ix-root .ix-pill:disabled{opacity:.5;cursor:default;}
.ix-badge{position:absolute;top:-6px;right:-8px;min-width:18px;height:18px;border-radius:999px;background:var(--terra);color:#fff;font-size:10.5px;font-weight:700;display:grid;place-items:center;padding:0 5px;box-sizing:border-box;}
.ix-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);flex-wrap:wrap;}
`;

const partQ = (p) => p.decks.reduce((n, d) => n + d.questions.length, 0);
const partCards = (p) => (p.flashcards || []).reduce((n, d) => n + d.cards.length, 0);
const subjQ = (s) => {
  const seen = new Set();
  s.parts.forEach((p) => p.decks.forEach((d) => d.questions.forEach((q) => seen.add(q.q))));
  return seen.size;
};
const subjCards = (s) => s.parts.reduce((n, p) => n + partCards(p), 0);
const subjHasNotes = (s) => s.parts.some((p) => p.notes);
const partEmpty = (p) => p.decks.length === 0 && (p.flashcards || []).length === 0 && !p.notes;

function deckStats(stats, key) {
  const a = (stats[key] && stats[key].attempts) || [];
  if (!a.length) return null;
  const p = a.map((x) => x.pct);
  return {
    n: a.length, best: Math.max.apply(null, p), last: p[p.length - 1],
    avg: Math.round(p.reduce((s, x) => s + x, 0) / p.length), recent: p.slice(-8),
  };
}

/* Slovarček pojmov — samodejno zaznan v besedilu vprašanja/možnosti/razlage.
   t = prikaz, s = mala iskalna osnova (zajame tudi sklone), d = razlaga. */
const GLOSSARY_ALL = [
  { t: "Absentizem", s: "absentiz", d: "Odsotnost z dela." },
  { t: "Fluktuacija", s: "fluktuacij", d: "Odhajanje oz. menjava zaposlenih v organizaciji." },
  { t: "Kohezivnost", s: "kohezivn", d: "Stopnja medsebojne naklonjenosti članov in motiviranosti, da ostanejo v skupini." },
  { t: "Konformizem", s: "konformiz", d: "Prilagajanje vedenja posameznika normam skupine." },
  { t: "Asertivnost", s: "asertivn", d: "Samozavestno, a spoštljivo izražanje lastnih stališč." },
  { t: "Ekspatriiranci", s: "ekspatri", d: "Zaposleni, napoteni na začasno delo v tujino." },
  { t: "Distres", s: "distres", d: "Negativni, neugodni stres." },
  { t: "Eustres", s: "eustres", d: "Pozitivni stres, ki spremlja prijetne dogodke." },
  { t: "Depersonalizacija", s: "depersonal", d: "Ciničen, oddaljen odnos do ljudi (sestavina izgorelosti)." },
  { t: "Izgorelost", s: "izgorel", d: "Občutek izčrpanosti zaradi dolgotrajnih pritiskov in premalo virov." },
  { t: "Kognitivna disonanca", s: "disonan", d: "Neprijetno neskladje med stališči ali med stališčem in vedenjem." },
  { t: "Intrinzično", s: "intrinzičn", d: "Motivacija, ki izhaja iz dela samega (uživanje, razvoj)." },
  { t: "Ekstrinzično", s: "ekstrinzičn", d: "Motivacija iz zunanjih nagrad (plačilo, status, ugodnosti)." },
  { t: "Zanos (flow)", s: "zanos", d: "Stanje popolne vpetosti v dejavnost, v kateri posameznik uživa." },
  { t: "Samoučinkovitost", s: "samoučinkovit", d: "Prepričanje o lastni zmožnosti opraviti določeno nalogo." },
  { t: "Makiavelizem", s: "makiaveliz", d: "Pragmatičnost in prepričanje, da cilj opravičuje sredstva." },
  { t: "Narcisizem", s: "narcisiz", d: "Pretiran občutek lastne pomembnosti in potreba po občudovanju." },
  { t: "Karizma", s: "kariz", d: "Nalezljiv navdih in osebna privlačnost vodje." },
  { t: "Soodvisnost", s: "soodvisn", d: "Stopnja, do katere se člani pri delu zanašajo drug na drugega." },
  { t: "Recipročnost", s: "recipročn", d: "Vračanje usluge; dajanje z namenom prejemanja." },
  { t: "Organizacijsko državljanstvo (OCB)", s: "organizacijsko državljan", d: "Prostovoljno vedenje izven opisa dela, ki koristi organizaciji." },
  { t: "Lokus kontrole", s: "lokus kontrol", d: "Prepričanje, koliko sam vplivaš na dogodke (notranji) ali ne (zunanji)." },
  { t: "Transakcijsko vodenje", s: "transakcijsk", d: "Vodenje z nagradami za dosežene cilje in nadzorom odklonov." },
  { t: "Transformacijsko vodenje", s: "transformacijsk", d: "Vodenje z vizijo in navdihom prek lastnih interesov zaposlenih." },
  { t: "Meta-analiza", s: "meta-analiz", d: "Statistično združevanje rezultatov več raziskav." },
  { t: "Pripisovanje (atribucija)", s: "pripisovanj", d: "Presoja vzrokov vedenja kot notranjih ali zunanjih." },
  { t: "Konsenz", s: "konsenz", d: "Sledenje vedenju in mnenju večine." },
  { t: "Empatija", s: "empatij", d: "Zmožnost vživeti se v čustva in perspektivo drugega." },
  { t: "Avtonomija", s: "avtonomij", d: "Stopnja samostojnosti pri določanju poteka dela." },
  { t: "Diskrecijsko", s: "diskrecijsk", d: "Prostovoljno, po lastni presoji — ni formalno zahtevano." },
  { t: "Stereotipiziranje", s: "stereotip", d: "Pripisovanje posplošenih značilnosti skupine posamezniku." },

  // --- Statistika: kratice in pojmi ---
  { t: "ZRSZ", s: "zrsz", b: 1, d: "Zavod Republike Slovenije za zaposlovanje — vir podatkov o registrirani brezposelnosti." },
  { t: "ILO", s: "ilo", b: 1, d: "Mednarodna organizacija dela (International Labour Organization); po njeni metodologiji se meri anketna brezposelnost." },
  { t: "Registrirana brezposelnost", s: "registriran", d: "Brezposelni, prijavljeni na ZRSZ (administrativni vir)." },
  { t: "Anketna brezposelnost", s: "anketn", d: "Brezposelnost, merjena z anketo po metodologiji ILO (ne le prijavljeni)." },
  { t: "SURS", s: "surs", b: 1, d: "Statistični urad Republike Slovenije — glavni izvajalec uradne statistike v SLO." },
  { t: "ESS", s: "ess", b: 1, d: "Evropski statistični sistem; na vrhu je Eurostat." },
  { t: "Eurostat", s: "eurostat", d: "Statistični urad Evropske unije; koordinira ESS." },
  { t: "NACE", s: "nace", b: 1, d: "Evropska klasifikacija ekonomskih dejavnosti (v SLO kot SKD)." },
  { t: "SKD", s: "skd", b: 1, d: "Standardna klasifikacija dejavnosti — slovenska izvedba NACE." },
  { t: "ISIC", s: "isic", b: 1, d: "Mednarodna standardna klasifikacija dejavnosti (ZN); osnova za NACE." },
  { t: "HS (Harmonized System)", s: "harmonized system", d: "Mednarodna klasifikacija blaga v zunanji trgovini in carini." },
  { t: "PRODCOM", s: "prodcom", b: 1, d: "Klasifikacija industrijskih proizvodov v EU." },
  { t: "CPA", s: "cpa", b: 1, d: "Klasifikacija proizvodov po dejavnosti (EU)." },
  { t: "EED", s: "eed", b: 1, d: "Enota enovrstne dejavnosti — opravlja eno dejavnost na eni lokaciji." },
  { t: "BDP", s: "bdp", b: 1, d: "Bruto domači proizvod — vrednost vseh proizvedenih dobrin in storitev." },
  { t: "PKM", s: "pkm", b: 1, d: "Pariteta kupne moči — pretvornik za primerjavo cen/standarda med državami (npr. Big Mac index)." },
  { t: "TAS", s: "tas", b: 1, d: "Tehtana aritmetična sredina; kot agregatni indeks ustreza Laspeyresovemu." },
  { t: "THS", s: "ths", b: 1, d: "Tehtana harmonična sredina; kot agregatni indeks ustreza Paaschejevemu." },
  { t: "SSN", s: "ssn", b: 1, d: "Splošna stopnja natalitete = živorojeni / srednje št. vseh prebivalcev × 1000." },
  { t: "SSR", s: "ssr", b: 1, d: "Splošna stopnja rodnosti = živorojeni / ženske 15–49 let × 1000." },
  { t: "Deflacioniranje", s: "deflacion", d: "Pretvorba nominalne vrednosti v realno z deljenjem z indeksom cen (×100)." },
  { t: "Deflator", s: "deflator", d: "Indeks cen, s katerim deflacioniramo (nominalno → realno)." },
  { t: "Naravni prirastek", s: "naravni prirastek", d: "Živorojeni − umrli." },
  { t: "Selitveni saldo", s: "selitveni saldo", d: "Priseljeni − odseljeni." },
  { t: "Metapodatki", s: "metapodatk", d: "Podatki o podatkih — metodologija, definicije, kakovost." },
  { t: "Koeficient variacije", s: "koeficient variac", d: "Relativna razpršenost = (standardni odklon / aritmetična sredina) × 100." },
  { t: "CRP", s: "crp", b: 1, d: "Centralni register prebivalstva — osrednja zbirka podatkov o prebivalcih Slovenije (temelji na EMŠO)." },
  { t: "APRS", s: "aprs", b: 1, d: "Administrativni poslovni register — register poslovnih subjektov za upravne namene (npr. PRS pri AJPES); vir za statistični register." },
  { t: "SPRS", s: "sprs", b: 1, d: "Statistični poslovni register — register poslovnih subjektov, ki ga za statistične namene iz administrativnih virov oblikuje in vzdržuje SURS." },
  { t: "Dvorazsežna tabela", s: "dvorazsežn", d: "Tabela, ki enote hkrati razvršča po dveh spremenljivkah (vrstice × stolpci); pri dveh opisnih spremenljivkah je to kontingenčna tabela." },
  { t: "Izvedeni kazalec", s: "izveden", d: "Kazalec, izračunan iz osnovnih (absolutnih) podatkov — deleži, razmerja, koeficienti, stopnje in indeksi (relativna števila)." },
  { t: "Nomenklatura", s: "nomenklatur", d: "Spisek eksplicitno imenovanih enot; enote, ki niso navedene, ne morejo biti uvrščene — zato (za razliko od klasifikacije) ne zagotavlja popolnega razvrščanja." },
  { t: "ISCED", s: "isced", b: 1, d: "Mednarodna standardna klasifikacija izobraževanja (klasifikacija po izobrazbi)." },
  { t: "ISCO", s: "isco", b: 1, d: "Mednarodna standardna klasifikacija poklicev (International Standard Classification of Occupations); razvršča po poklicu. V SLO ji ustreza SKP." },
  { t: "ICSE", s: "icse", b: 1, d: "Mednarodna klasifikacija statusa zaposlitve (International Classification of Status in Employment); razvršča po položaju: zaposleni, samozaposleni, delodajalci, pomagajoči družinski člani." },
  { t: "Administrativni register", s: "administrativni register", d: "Zbirka podatkov, ki nastane pri upravnih postopkih (npr. davčni register, poslovni register); statistika jih uporablja kot sekundarni (administrativni) vir, ne kot lastno anketo." },
  { t: "SSM", s: "ssm", b: 1, d: "Splošna stopnja mortalitete (umrljivosti) = umrli / srednje št. vseh prebivalcev × 1000." },
  { t: "Starostni kontingent", s: "starostni kontingent", d: "Skupina prebivalstva, opredeljena po starosti za določen namen — npr. delovni kontingent (15–64 let), ženske v rodni dobi (15–49), šoloobvezni otroci." },
  { t: "Standardizirane enote", s: "standardizirane enote", d: "Pogojno naturalna mera obsega proizvodnje: različne, a sorodne proizvode pretvorimo na skupno enoto s pretvorbenimi količniki (npr. različna goriva v ekvivalent nafte). Uporabna, ko naturalne enote (tone, kosi) niso neposredno primerljive." },

  // --- Računovodstvo (subj: "rac") ---
  { t: "ZGD", s: "zgd", b: 1, subj: "rac", d: "Zakon o gospodarskih družbah — zakonski okvir poslovanja družb in računovodskega poročanja (določa tudi uporabo SRS/MSRP)." },
  { t: "SRS", s: "srs", b: 1, subj: "rac", d: "Slovenski računovodski standardi (sprejema Slovenski inštitut za revizijo); uporabljajo jih zlasti majhna in srednja podjetja, ki ne kotirajo na borzi." },
  { t: "MSRP", s: "msrp", b: 1, subj: "rac", d: "Mednarodni standardi računovodskega poročanja (IFRS) — obvezni za podjetja, ki kotirajo na borzi (velika)." },
  { t: "DDV", s: "ddv", b: 1, subj: "rac", d: "Davek na dodano vrednost: vstopni (pri nakupu) in izstopni (pri prodaji); razlika je obveznost do države, ob presežku vstopnega pa terjatev." },
  { t: "FIFO", s: "fifo", b: 1, subj: "rac", d: "First In, First Out — oddaja iz zaloge se obračuna po prvih (najstarejših) cenah, končna zaloga ostane po zadnjih (najnovejših)." },
  { t: "LIFO", s: "lifo", b: 1, subj: "rac", d: "Last In, First Out — oddaja po zadnjih cenah; v Sloveniji od leta 2006 ni več dovoljena." },
  { t: "EBIT", s: "ebit", b: 1, subj: "rac", d: "Poslovni izid iz poslovanja (pred obrestmi in davki) — meri uspešnost osnovne dejavnosti." },
  { t: "EBITDA", s: "ebitda", b: 1, subj: "rac", d: "EBIT + amortizacija opredmetenih in neopredmetenih dolgoročnih sredstev (poslovni izid pred obrestmi, davki in amortizacijo)." },
  { t: "ROE", s: "roe", b: 1, subj: "rac", d: "Return on Equity — donosnost lastniškega kapitala (čisti dobiček / kapital)." },
  { t: "EPS", s: "eps", b: 1, subj: "rac", d: "Earnings Per Share — čisti dobiček na delnico." },
  { t: "AJPES", s: "ajpes", b: 1, subj: "rac", d: "Agencija RS za javnopravne evidence in storitve — sprejema in javno objavlja letna poročila podjetij." },
  { t: "GAAP", s: "gaap", b: 1, subj: "rac", d: "Generally Accepted Accounting Principles — ameriški računovodski standardi (US GAAP)." },
  { t: "Bilanca stanja", s: "bilanca stanja", subj: "rac", d: "Računovodski izkaz premoženjskega stanja na določen dan: sredstva = obveznosti do virov sredstev." },
  { t: "Izkaz poslovnega izida", s: "izkaz poslovnega izida", subj: "rac", d: "Izkaz prihodkov in odhodkov v obdobju; razlika je poslovni izid (dobiček ali izguba)." },
  { t: "Izkaz denarnih tokov", s: "izkaz denarnih tokov", subj: "rac", d: "Prikazuje prejemke in izdatke ločeno za tri dejavnosti: poslovanje, naložbenje (investiranje) in financiranje." },
  { t: "Amortizacija", s: "amortizacij", subj: "rac", d: "Postopno prenašanje nabavne vrednosti osnovnega sredstva na stroške/poslovne učinke v dobi koristnosti; zmanjšuje neodpisano vrednost." },
  { t: "Konto", s: "konto", subj: "rac", d: "Dvostranski računovodski račun: debetna (leva) in kreditna (desna) stran." },
  { t: "Temeljnica", s: "temeljnic", subj: "rac", d: "Knjigovodski nalog za knjiženje poslovnega dogodka v poslovne knjige." },
  { t: "Knjigovodska listina", s: "knjigovodska listina", subj: "rac", d: "Pisni dokaz o nastanku poslovnega dogodka; podlaga za knjiženje." },
  { t: "Glavna knjiga", s: "glavna knjiga", subj: "rac", d: "Poslovna knjiga z vsemi (sintetičnimi) konti; pomožne knjige so analitične evidence, ki jo dopolnjujejo." },
  { t: "Časovne razmejitve", s: "časovne razmejitve", subj: "rac", d: "Razmejevanje prihodkov in stroškov med obdobja, na katera se dejansko nanašajo (aktivne in pasivne ČR)." },
  { t: "Poslovni dogodek", s: "poslovni dogodek", subj: "rac", d: "Dogodek, ki spremeni sredstva, obveznosti do virov ali poslovni izid podjetja." },
  { t: "Revidiranje", s: "revidiranj", subj: "rac", d: "Neodvisen pregled računovodskih izkazov; cilj je povečati zaupanje uporabnikov, rezultat je revizorjevo mnenje." },
  { t: "Neodpisana vrednost", s: "neodpisana", subj: "rac", d: "Knjigovodska vrednost osnovnega sredstva = nabavna vrednost − popravek vrednosti (akumulirana amortizacija)." },
  { t: "Pravilnik o računovodstvu", s: "pravilnik o računovodstvu", subj: "rac", d: "Temeljni notranji akt, ki ureja delovanje računovodstva v posameznem podjetju." },
  { t: "Vodoravna analiza", s: "vodoravna analiza", subj: "rac", d: "Analiza sprememb postavk računovodskih izkazov med obdobji (vrednostne razlike, indeksi)." },
  { t: "Navpična analiza", s: "navpična analiza", subj: "rac", d: "Analiza strukturnih deležev postavk glede na izbrano celoto (npr. bilančno vsoto); omogoča primerjavo različno velikih podjetij." },
  { t: "Stopnja udeležbe", s: "stopnja udeležbe", subj: "rac", d: "Relativno število: razmerje med dvema istovrstnima kategorijama, kjer se prva nanaša na del, druga na celoto." },
  // — Pravo —
  { t: "Kogentna norma", s: "kogentn", subj: "pravo", d: "Prisilna pravna norma - velja samo tako, kot določa zakon; drugačen dogovor strank ni mogoč." },
  { t: "Dispozitivna norma", s: "dispozitivn", subj: "pravo", d: "Norma, od katere se stranke lahko z dogovorom oddaljijo; če se ne, velja zakonska ureditev." },
  { t: "Derogacija", s: "derogacij", subj: "pravo", d: "Razveljavitev pravnega akta; derogacijska klavzula je določba, ki razveljavi prejšnji akt." },
  { t: "Retroaktivnost", s: "retroaktivn", subj: "pravo", d: "Veljavnost pravnega akta za nazaj; načeloma nedopustna, izjemoma pod strogimi pogoji." },
  { t: "Pravnomočnost", s: "pravnomočn", subj: "pravo", d: "Sodne odločbe ni več mogoče izpodbijati z rednimi pravnimi sredstvi." },
  { t: "Coreper", s: "coreper", subj: "pravo", d: "Odbor stalnih predstavnikov držav članic v Bruslju; pripravlja in usklajuje delo Sveta EU." },
  { t: "Subsidiarnost", s: "subsidiarn", subj: "pravo", d: "Podrednost: EU deluje le v mejah prenesenih pristojnosti; pri odgovornosti: terjaš šele, ko primarni zavezanec ne izpolni." },
  { t: "Superficies solo cedit", s: "superficies", subj: "pravo", d: "Načelo povezanosti zemljišča in objekta: kar je trajno spojeno z nepremičnino, je njena sestavina." },
  { t: "Pignus", s: "pignus", subj: "pravo", d: "Ročna zastava - zastavna pravica na premičnini, ki nastane z zastavno pogodbo in izročitvijo stvari upniku." },
  { t: "Intabulacijska klavzula", s: "intabulacij", subj: "pravo", d: "Zemljiškoknjižno dovolilo - nepogojna izjava o dovolitvi vpisa v zemljiško knjigo z overjenim podpisom." },
  { t: "Akcesornost", s: "akcesorn", subj: "pravo", d: "Odvisnost stranske pravice (npr. pridržne, zastavne) od obstoja glavne terjatve." },
  { t: "Pacta sunt servanda", s: "pacta sunt", subj: "pravo", d: "Sporazumi zavezujejo - pogodbe je treba spoštovati in izpolniti." },
  { t: "Rebus sic stantibus", s: "rebus sic", subj: "pravo", d: "Institut spremenjenih okoliščin - izjema od pacta sunt servanda; razveza ali sprememba pogodbe zaradi otežene izpolnitve." },
  { t: "Kavza", s: "poslovna podlaga", subj: "pravo", d: "Poslovna podlaga pogodbe - gospodarski namen, ki mora biti možen in dopusten." },
  { t: "Trasant", s: "trasant", subj: "pravo", d: "Izdajatelj trasirane menice, ki pozove trasata, naj plača meničnemu upniku (remitentu)." },
  { t: "Remitent", s: "remitent", subj: "pravo", d: "Menični upnik - oseba, ki ji mora biti plačan menični znesek." },
  { t: "Kaducitetni postopek", s: "kaducitet", subj: "pravo", d: "Postopek izključitve družbenika iz d.o.o. zaradi neplačila osnovnega vložka." },
  { t: "Prokura", s: "prokur", subj: "pravo", d: "Zakonsko določeno pooblastilo za zastopanje: vsi posli razen odsvojitve in obremenitve nepremičnin; vpisana v register." },
  { t: "Komplementar", s: "komplementar", subj: "pravo", d: "Družbenik komanditne družbe, ki odgovarja z vsem premoženjem, vodi posle in zastopa družbo." },
  { t: "Komanditist", s: "komanditist", subj: "pravo", d: "Družbenik k.d., ki ne odgovarja (oz. le do nevplačanega vložka), ne vodi in ni v firmi." },
  { t: "Vinkulacija", s: "vinkul", subj: "pravo", d: "Omejitev prenosa deleža ali imenske delnice - za odsvojitev je potrebno soglasje družbe." },
  { t: "Emisijska vrednost", s: "emisijsk", subj: "pravo", d: "Vrednost delnice ob izdaji; ne sme biti nižja od nominalne oz. pripadajočega zneska." },
  { t: "KDD", s: "kdd", b: 1, subj: "pravo", d: "Centralna klirinško depotna družba - vodi centralni register nematerializiranih vrednostnih papirjev." },
  { t: "Razrešnica", s: "razrešnic", subj: "pravo", d: "Sklep skupščine, s katerim potrdi in odobri delo organov vodenja ali nadzora v poslovnem letu." },
  { t: "COVL", s: "covl", b: 1, subj: "pravo", d: "Centralni oddelek za verodostojno listino pri Okrajnem sodišču v Ljubljani - vodi izvršbe na podlagi verodostojne listine." },
  { t: "In dubio pro auctore", s: "in dubio", subj: "pravo", d: "V dvomu je treba pravne norme razlagati v prid avtorju (avtorsko pravo)." },
  { t: "ZGD-1", s: "zgd", b: 1, subj: "pravo", d: "Zakon o gospodarskih družbah - temeljni predpis korporacijskega prava." },
  { t: "ZASP", s: "zasp", b: 1, subj: "pravo", d: "Zakon o avtorski in sorodnih pravicah." },
  { t: "ZIL-1", s: "zil", b: 1, subj: "pravo", d: "Zakon o industrijski lastnini - patent, model, znamka, geografska označba." },
  { t: "AJPES", s: "ajpes", b: 1, subj: "pravo", d: "Agencija za javnopravne evidence in storitve - vodi PRS, objavlja podatke sodnega registra in letna poročila." },
  { t: "Arbitraža", s: "arbitraž", subj: "pravo", d: "Reševanje spora pred zasebnim razsodiščem (arbitri), o katerem se stranke dogovorijo z arbitražno klavzulo - namesto rednega sodišča. Arbitražna odločba je za stranke zavezujoča in izvršljiva; postopek je hitrejši in zaupen, a praviloma brez pritožbe." },
  { t: "Alikvotni del", s: "alikvotn", subj: "pravo", d: "Sorazmerni del celote. Delnica je alikvotni (sorazmerni) del osnovnega kapitala d.d. - vsaka delnica predstavlja enak delež OK glede na skupno število delnic." },
  { t: "Imenske delnice", s: "imensk", subj: "pravo", d: "Delnice, ki se glasijo na ime določenega imetnika (za razliko od prinosniških). Prenašajo se z vpisom v centralni register (KDD). Samo imenske delnice so lahko vinkulirane - njihov prenos se lahko omeji s soglasjem družbe." },
  // --- pf1 ---
  { t: "EBIT", s: "ebit", b: 1, subj: "pf1", d: "Dobiček iz poslovanja pred obrestmi in davki (angl. earnings before interest and taxes) = prihodki − poslovni odhodki. Izhodišče za izračun NOPAT in FCF." },
  { t: "EBITDA", s: "ebitda", b: 1, subj: "pf1", d: "EBIT + amortizacija. Približek denarnemu toku iz poslovanja pred davki in naložbami." },
  { t: "EBT", s: "ebt", b: 1, subj: "pf1", d: "Dobiček pred davki (earnings before tax) = EBIT − obresti." },
  { t: "NOPAT", s: "nopat", b: 1, subj: "pf1", d: "Čisti poslovni dobiček po davkih, kot da podjetje nima dolga: EBIT · (1 − t). Osnova za FCF." },
  { t: "FCF", s: "fcf", b: 1, subj: "pf1", d: "Prosti denarni tok (free cash flow): denar, ki ga sredstva ustvarijo za vse investitorje (lastnike in upnike). FCF = NOPAT + amortizacija − naložbe v osnovna sredstva − povečanje obratnega kapitala." },
  { t: "WACC", s: "wacc", b: 1, subj: "pf1", d: "Tehtano povprečje stroškov kapitala: delež dolga · stroški dolga · (1 − t) + delež lastniškega kapitala · stroški lastniškega kapitala. Diskontna stopnja za FCF." },
  { t: "ROE", s: "roe", b: 1, subj: "pf1", d: "Donosnost lastniškega kapitala = čisti dobiček / lastniški kapital. DuPont: marža · obračanje sredstev · A/E." },
  { t: "ROA", s: "roa", b: 1, subj: "pf1", d: "Donosnost sredstev = dobiček / sredstva (pogosto pred davki ali po njih, glej nalogo)." },
  { t: "EPS", s: "eps", b: 1, subj: "pf1", d: "Čisti dobiček na delnico = čisti dobiček / število delnic v obtoku." },
  { t: "P/E", s: "p/e", subj: "pf1", d: "Razmerje cena/dobiček = tečaj delnice / EPS. Koliko evrov vlagatelji plačajo za evro dobička." },
  { t: "P/B", s: "p/b", subj: "pf1", d: "Razmerje cena/knjigovodska vrednost = tržna cena delnice / knjigovodska vrednost na delnico (BVPS). P/B > 1: trg vrednoti več, kot kaže bilanca." },
  { t: "BVPS", s: "bvps", b: 1, subj: "pf1", d: "Knjigovodska vrednost na delnico = lastniški kapital / število delnic." },
  { t: "IPI", s: "ipi", b: 1, subj: "pf1", d: "Izkaz poslovnega izida: prihodki, odhodki in dobiček v obdobju (»film«)." },
  { t: "IDT", s: "idt", b: 1, subj: "pf1", d: "Izkaz denarnih tokov: denarni tokovi iz poslovanja, naložbenja in financiranja v obdobju." },
  { t: "Bilanca stanja", s: "bilanc", subj: "pf1", d: "Stanje sredstev in virov (lastniški kapital + obveznosti) na določen dan (»fotografija«)." },
  { t: "LK", s: "lk", b: 1, subj: "pf1", d: "Lastniški kapital (kapital) = sredstva − obveznosti. V formulah D/E, A/E, ROE." },
  { t: "D/E", s: "d/e", subj: "pf1", d: "Razmerje dolg/lastniški kapital (finančni vzvod). A/E = 1 + D/E, če je D vse obveznosti." },
  { t: "A/E", s: "a/e", subj: "pf1", d: "Multiplikator kapitala = sredstva / lastniški kapital. Tretji faktor v DuPontu." },
  { t: "DuPont", s: "dupont", subj: "pf1", d: "Razgradnja ROE na tri dele: neto marža × obračanje sredstev × multiplikator kapitala (A/E)." },
  { t: "TIE", s: "tie", b: 1, subj: "pf1", d: "Kritje obresti (times interest earned) = EBIT / obresti." },
  { t: "Obratni kapital", s: "obratni kapital", subj: "pf1", d: "Kratkoročna sredstva − kratkoročne obveznosti. Neto operativni obratni kapital izloči denar in finančni dolg." },
  { t: "Davčni ščit", s: "davčni ščit", subj: "pf1", d: "Prihranek pri davku, ker so obresti odbitna postavka: obresti · t. Zato dolg stane (1 − t) · r." },
  { t: "Mejna davčna stopnja", s: "mejna davčna", subj: "pf1", d: "Stopnja davka na dodaten evro dobička. Uporabljamo jo pri finančnih odločitvah (ne efektivne)." },
  { t: "Amortizacija", s: "amortizac", subj: "pf1", d: "Razporeditev nabavne vrednosti osnovnega sredstva na obdobja uporabe. Odhodek v IPI, ni denarni izdatek." },
  { t: "PV", s: "pv", b: 1, subj: "pf1", d: "Sedanja vrednost (present value) = FV / (1 + r)ⁿ." },
  { t: "FV", s: "fv", b: 1, subj: "pf1", d: "Prihodnja vrednost (future value) = PV · (1 + r)ⁿ." },
  { t: "NPV", s: "npv", b: 1, subj: "pf1", d: "Neto sedanja vrednost: sedanja vrednost denarnih tokov minus začetna naložba. Sprejmemo projekt, če je NPV > 0." },
  { t: "IRR", s: "irr", b: 1, subj: "pf1", d: "Notranja stopnja donosa: diskontna stopnja, pri kateri je NPV enak nič." },
  { t: "PVIF / FVIF", s: "pvif", b: 1, subj: "pf1", d: "Faktorja sedanje in prihodnje vrednosti: PVIF = 1/(1 + r)ⁿ, FVIF = (1 + r)ⁿ." },
  { t: "PVIFA / FVIFA", s: "pvifa", b: 1, subj: "pf1", d: "Faktorja anuitete: PVIFA = [1 − (1 + r)⁻ⁿ]/r, FVIFA = [(1 + r)ⁿ − 1]/r." },
  { t: "FVIFA", s: "fvifa", b: 1, subj: "pf1", d: "Faktor prihodnje vrednosti anuitete: [(1 + r)ⁿ − 1]/r." },
  { t: "Anuiteta", s: "anuitet", subj: "pf1", d: "Niz enakih denarnih tokov v enakih presledkih (npr. obroki posojila)." },
  { t: "Večna renta (perpetuiteta)", s: "perpetuit", subj: "pf1", d: "Enaki zneski v neskončnost: PV = A/r. Rastoča večna renta: PV = A₁/(r − g)." },
  { t: "Večna renta", s: "večna renta", subj: "pf1", d: "Enaki zneski v neskončnost: PV = A/r. Rastoča večna renta: PV = A₁/(r − g)." },
  { t: "EAR", s: "ear", b: 1, subj: "pf1", d: "Efektivna letna obrestna mera = (1 + r/m)^m − 1; upošteva pogostost pripisa obresti." },
  { t: "EOM", s: "eom", b: 1, subj: "pf1", d: "Efektivna obrestna mera: pri potrošniških posojilih zajame tudi stroške (odobritev, zavarovanje)." },
  { t: "Proporcionalna mera", s: "proporcional", subj: "pf1", d: "Mesečna mera = letna / 12. Konformna: (1 + r)^(1/12) − 1." },
  { t: "Konformna mera", s: "konform", subj: "pf1", d: "Mesečna mera, ki po 12 mesecih da enako efektivno letno mero: (1 + r)^(1/12) − 1." },
  { t: "Fisherjeva enačba", s: "fisher", subj: "pf1", d: "(1 + nominalna) = (1 + realna)(1 + inflacija). Realna ≈ nominalna − inflacija." },
  { t: "Nominalna obrestna mera", s: "nominaln", subj: "pf1", d: "Navedena mera brez upoštevanja pogostosti pripisa ali inflacije. Realna je očiščena inflacije." },
  { t: "Kupon", s: "kupon", subj: "pf1", d: "Redno obrestno plačilo obveznice = kuponska mera · nominalna vrednost." },
  { t: "Nominalna vrednost", s: "nominalna vrednost", subj: "pf1", d: "Znesek glavnice, ki ga izdajatelj obveznice vrne ob zapadlosti (npr. 1.000 €)." },
  { t: "YTM", s: "ytm", b: 1, subj: "pf1", d: "Donosnost do dospetja: diskontna stopnja, pri kateri je sedanja vrednost plačil obveznice enaka ceni." },
  { t: "Tekoča donosnost", s: "tekoča donosnost", subj: "pf1", d: "Letni kupon / tržna cena obveznice. Ne upošteva dobička ali izgube do zapadlosti." },
  { t: "Premija / diskont", s: "diskont", subj: "pf1", d: "Obveznica se prodaja s premijo (cena > nominalna), če je kupon višji od zahtevane donosnosti; z diskontom, če je nižji." },
  { t: "Obrestno tveganje", s: "obrestno tveganje", subj: "pf1", d: "Padec cene obveznice ob rasti obrestnih mer. Večje pri daljši zapadlosti in nižjem kuponu." },
  { t: "Kreditno tveganje", s: "kreditno tveganje", subj: "pf1", d: "Tveganje, da izdajatelj ne plača. Meri ga bonitetna ocena (AAA … D); višje tveganje = višja zahtevana donosnost." },
  { t: "Bonitetna ocena", s: "bonitetn", subj: "pf1", d: "Ocena kreditne sposobnosti izdajatelja (S&P, Moody's, Fitch). Pod BBB− je špekulativni razred." },
  { t: "Čista cena", s: "čista cena", subj: "pf1", d: "Cena obveznice brez natečenih obresti (kot na tečajnici). Kupec plača še natečene obresti." },
  { t: "Natečene obresti", s: "natečen", subj: "pf1", d: "Del kupona, ki pripada prodajalcu za čas, ko je imel obveznico." },
  { t: "Krivulja donosnosti", s: "krivulj", subj: "pf1", d: "Donosnost glede na leta do zapadlosti; obrnjena, če so kratkoročne višje od dolgoročnih." },
  { t: "Gordonov model", s: "gordon", subj: "pf1", d: "Vrednost delnice pri stalni rasti dividend: P₀ = D₁/(rE − g), pogoj rE > g." },
  { t: "DDM", s: "ddm", b: 1, subj: "pf1", d: "Model diskontiranih dividend: vrednost delnice je sedanja vrednost pričakovanih dividend." },
  { t: "Dividendna donosnost", s: "dividendn", subj: "pf1", d: "Dividenda / tečaj delnice. Skupaj s kapitalsko donosnostjo da skupno donosnost delnice." },
  { t: "Kapitalski dobiček", s: "kapitalski dobiček", subj: "pf1", d: "Sprememba tečaja delnice (P₁ − P₀)/P₀." },
  { t: "Zahtevana donosnost", s: "zahtevana donosnost", subj: "pf1", d: "Donosnost, ki jo vlagatelji zahtevajo glede na tveganje (diskontna stopnja). Za delnice rE, za dolg rD." },
  { t: "Odkup lastnih delnic", s: "odkup lastn", subj: "pf1", d: "Način izplačila delničarjem poleg dividend; zmanjša število delnic v obtoku. Lastne delnice nimajo pravice do dividend." },
  { t: "Dan brez dividende", s: "brez dividende", subj: "pf1", d: "Prvi dan, ko delnica kotira brez pravice do dividende; tečaj pade približno za znesek dividende." },
  { t: "KDD", s: "kdd", b: 1, subj: "pf1", d: "Centralna klirinško depotna družba - vodi register nematerializiranih vrednostnih papirjev (delniška knjiga)." },
  { t: "Vesting", s: "vesting", subj: "pf1", d: "Doba, po kateri manager pridobi pravico do opcij ali delnic (npr. 3-5 let); proti kratkoročnosti." },
  { t: "Clawback", s: "clawback", subj: "pf1", d: "Pravica podjetja, da od managerja zahteva vračilo že izplačanih bonusov ob napakah ali prevarah." },
  { t: "Delniška opcija", s: "opcij", subj: "pf1", d: "Pravica (ne obveznost) kupiti delnico po vnaprej določeni ceni. Asimetrično izplačilo spodbuja tveganje." },
  { t: "Problem agenta", s: "agent", subj: "pf1", d: "Spor interesov med lastniki (principali) in managerji (agenti) zaradi ločitve lastništva in upravljanja." },
  { t: "Moralni hazard", s: "moralni hazard", subj: "pf1", d: "Agent ravna v svojo korist, ker posledic ne nosi v celoti (npr. manager z 5 % deleža nosi 5 % stroška jahte)." },
  { t: "Nasprotna izbira", s: "nasprotna izbira", subj: "pf1", d: "Napačna izbira zaradi neznanja ali skritih informacij (adverse selection) - ni isto kot moralni hazard." },
  { t: "Zastonjkar", s: "zastonjkar", subj: "pf1", d: "Mali delničar ne nadzira uprave, ker korist dobijo vsi, strošek nosi sam." },
  { t: "ESG", s: "esg", b: 1, subj: "pf1", d: "Okoljski, družbeni in upravljavski dejavniki (environmental, social, governance)." },
  { t: "ESRS", s: "esrs", b: 1, subj: "pf1", d: "Evropski standardi poročanja o trajnostnosti; temelji na dvojni pomembnosti." },
  { t: "Dvojna pomembnost", s: "dvojna pomembnost", subj: "pf1", d: "Tema je bistvena finančno ALI z vidika učinkov podjetja na ljudi in okolje." },
  { t: "Obseg 1, 2, 3", s: "obseg 2", subj: "pf1", d: "Izpusti toplogrednih plinov: 1 - neposredni, 2 - iz kupljene energije, 3 - ostala vrednostna veriga." },
  // --- stana ---
  { t: "Populacija", s: "populacij", subj: "stana", d: "Množica vseh enot, ki nas zanimajo. Njena značilnost je parameter (μ, σ), iz vzorca dobimo oceno (ȳ, s)." },
  { t: "Parameter", s: "parameter", subj: "stana", d: "Fiksna značilnost populacije kot celote (μ, σ, Me, delež). Iz vzorca ga ocenimo z vzorčno oceno (vrednostjo cenilke)." },
  { t: "Cenilka", s: "cenilk", subj: "stana", d: "Funkcija vzorčnih podatkov, ki je slučajna spremenljivka. Vrednost cenilke na posameznem vzorcu je vzorčna ocena." },
  { t: "Nepristranskost", s: "nepristransk", subj: "stana", d: "Cenilka g je nepristranska, če je E(g) = Γ (povprečje ocen čez vse možne vzorce je enako parametru)." },
  { t: "Standardna napaka", s: "standardna napak", subj: "stana", d: "Standardni odklon vzorčnih ocen SE = √Var(ȳ); meri variiranje ocen od vzorca do vzorca, ne med enotami." },
  { t: "Vzorčni okvir", s: "vzorčni okvir", subj: "stana", d: "Oštevilčen seznam vseh enot populacije, iz katerega izbiramo enote v vzorec." },
  { t: "ESV", s: "esv", b: 1, subj: "stana", d: "Enostavno slučajno vzorčenje: vsaka enota in vsak vzorec iste velikosti sta izbrana z enako verjetnostjo." },
  { t: "Binomski koeficient", s: "binomsk", subj: "stana", d: "C(N, n) = N!/(n!(N − n)!) - število vzorcev velikosti n iz N enot brez ponavljanja." },
  { t: "Merske lestvice", s: "lestvic", subj: "stana", d: "Imenska, urejenostna, razmična, razmernostna. Višja lestvica dovoljuje več parametrov." },
  { t: "Koeficient variacije", s: "koeficient variacij", subj: "stana", d: "KV = σ/μ (ocena kv = s/ȳ): relativna mera variabilnosti; zahteva razmernostno lestvico." },
  { t: "Kvantil", s: "kvantil", subj: "stana", d: "Vrednost, ki loči delež populacije: kvartili (25 %), decili (10 %), centili (1 %). Kvantilni rang je delež do vrednosti." },
  { t: "Gostota verjetnosti", s: "gostot", subj: "stana", d: "f(y) pri zvezni spremenljivki; verjetnost je ploščina pod krivuljo. F(y) = P(Y ≤ y) je porazdelitvena funkcija." },
  { t: "Standardizacija (z)", s: "standardizacij", subj: "stana", d: "z = (y − μ)/σ - pretvorba v standardno normalno porazdelitev N(0, 1)." },
  { t: "Osamelec", s: "osamel", subj: "stana", d: "Vrednost, ki je na boxplotu zunaj ročajev; ročaj kaže največjo vrednost brez osamelcev." },
  { t: "CLI", s: "cli", b: 1, subj: "stana", d: "Centralni limitni izrek: pri velikih vzorcih (n ≥ 100) so ocene μ, deleža ali vsote približno normalne." },
  // --- trz ---
  { t: "NPS", s: "nps", b: 1, subj: "trz", d: "Neto ocena promotorja: delež promotorjev − delež kritikov (−100 do +100)." },
  { t: "CLV", s: "clv", b: 1, subj: "trz", d: "Vrednost življenjske dobe porabnika: sedanja vrednost vseh pričakovanih dobičkov od porabnika." },
  { t: "CRM", s: "crm", b: 1, subj: "trz", d: "Management odnosov s porabniki: filozofija dolgoročnega odnosa in dvosmernega dialoga, ne le programska oprema." },
  { t: "ROPO", s: "ropo", b: 1, subj: "trz", d: "Research online, purchase offline: informacije na spletu, nakup v trgovini. Reverse ROPO: obratno." },
  { t: "D2C", s: "d2c", b: 1, subj: "trz", d: "Direct to consumer: blagovne znamke, ki prodajajo neposredno končnemu kupcu brez trgovca." },
  { t: "FOMO", s: "fomo", b: 1, subj: "trz", d: "Strah, da bomo kaj zamudili (fear of missing out); spodbuja impulzivne nakupe." },
  { t: "SEO / SEM", s: "seo", b: 1, subj: "trz", d: "SEO - neplačana optimizacija za boljšo uvrstitev v iskalniku; SEM - plačano trženje v iskalnikih." },
  { t: "B2B / B2C", s: "b2b", b: 1, subj: "trz", d: "Business to business (podjetje podjetju) in business to consumer (podjetje porabniku)." },
  { t: "Trženjski splet (4P)", s: "trženjski splet", subj: "trz", d: "Izdelek, cena, tržne poti, trženjsko komuniciranje. Pri storitvah še ljudje, procesi in fizični dokazi." },
  { t: "Glokalno", s: "glokaln", subj: "trz", d: "Think global, act local - med standardiziranim in prilagojenim trženjskim spletom." },
  { t: "Born global", s: "born global", subj: "trz", d: "Podjetja, ki se internacionalizirajo že ob ustanovitvi." },
  { t: "Trženjska kratkovidnost", s: "kratkovidn", subj: "trz", d: "Podjetje se zaljubi v izdelek in spregleda potrebe porabnikov (nevarnost izdelčne usmeritve)." },
  { t: "Delfi metoda", s: "delfi", subj: "trz", d: "Več krogov anonimnih ocen strokovnjakov s povratno informacijo do soglasja." },
  { t: "Omnibus raziskava", s: "omnibus", subj: "trz", d: "Ad hoc raziskava z več naročniki v istem vprašalniku; ni zaupna." },
  { t: "Tržni potencial", s: "tržni potencial", subj: "trz", d: "Zgornja meja povpraševanja pri neskončnih trženjskih izdatkih in danem okolju. Tržni minimum: brez izdatkov." },
  { t: "Relativni tržni delež", s: "relativni tržni", subj: "trz", d: "Delež podjetja / delež največjega konkurenta. Nad 100 %: tržni vodja." },
  // --- eeu ---
  { t: "ESPJ", s: "espj", b: 1, subj: "eeu", d: "Evropska skupnost za premog in jeklo (Pariška pogodba 1951/52) - prvi nadnacionalni projekt." },
  { t: "EGS", s: "egs", b: 1, subj: "eeu", d: "Evropska gospodarska skupnost (Rimska pogodba 1957/58): carinska unija šestih držav." },
  { t: "EFTA", s: "efta", b: 1, subj: "eeu", d: "Evropsko združenje za prosto trgovino (1960): prostotrgovinsko območje, medvladno, brez skupne zunanje carine." },
  { t: "OEEC", s: "oeec", b: 1, subj: "eeu", d: "Organizacija za evropsko gospodarsko sodelovanje (1948) za delitev Marshallove pomoči; 1961 postane OECD." },
  { t: "EPU", s: "epu", b: 1, subj: "eeu", d: "Evropska plačilna unija (1950-58): multilateralni kliring neto saldov zaradi nekonvertibilnih valut." },
  { t: "SEV (Comecon)", s: "sev", b: 1, subj: "eeu", d: "Svet za vzajemno gospodarsko pomoč (1949) - vzhodni odgovor na Marshallov načrt." },
  { t: "SKP", s: "skp", b: 1, subj: "eeu", d: "Skupna kmetijska politika (1962): intervencijske cene, subvencije, zaščita pred uvozom." },
  { t: "EMS", s: "ems", b: 1, subj: "eeu", d: "Evropski monetarni sistem (1979): stabilnejši tečaji, predhodnik EMU." },
  { t: "QMV", s: "qmv", b: 1, subj: "eeu", d: "Kvalificirana večina pri odločanju v Svetu: 55 % držav, ki predstavljajo 65 % prebivalstva." },
  { t: "Acquis", s: "acquis", subj: "eeu", d: "Celoten pravni red EU, ki ga mora kandidatka prevzeti (kopenhagenski kriterij)." },
  { t: "Kopenhagenski kriteriji", s: "kopenhagensk", subj: "eeu", d: "Politični (demokracija, pravna država), ekonomski (tržno gospodarstvo) in prevzem pravnega reda (1993)." },
  { t: "Učinek domin", s: "domin", subj: "eeu", d: "Baldwin: preferencialna liberalizacija diskriminira nečlanice, njihovi izvozniki lobirajo za vstop, blok se širi." },
  { t: "Carinska unija", s: "carinska unija", subj: "eeu", d: "Prosta trgovina znotraj bloka + skupna zunanja carina do tretjih držav. Prostotrgovinsko območje ima vsaka država svoje carine." },
  { t: "Vzajemno priznavanje", s: "vzajemno priznavanj", subj: "eeu", d: "Kar je zakonito proizvedeno in prodano v eni članici, se sme prodajati v drugih (Cassis de Dijon, 1979)." },
  { t: "Evropesimizem", s: "evropesimiz", subj: "eeu", d: "Obdobje 1975-86: naftna šoka, stagflacija, blokade odločanja (luksemburški kompromis)." },
  { t: "Preusmeritev trgovine", s: "preusmeritev trgovine", subj: "eeu", d: "Uvoz se preusmeri od cenejšega zunanjega dobavitelja k dražjemu iz bloka, ker ta ne plača carine." },
  { t: "Mrtva izguba", s: "mrtva izguba", subj: "eeu", d: "Izguba blaginje zaradi carine: nekoristna pretirana proizvodnja doma in zmanjšana potrošnja." },
  { t: "MFN", s: "mfn", b: 1, subj: "eeu", d: "Načelo države največjih ugodnosti (WTO): ista carina za vse članice; RTA so dovoljeni izjema po členu 24 GATT." },
  { t: "FTA", s: "fta", b: 1, subj: "eeu", d: "Sporazum o prosti trgovini: odprava carin med članicami; pravila o poreklu preprečujejo preusmeritev uvoza." },
  // --- mpsp ---
  { t: "TPČ", s: "tp", b: 1, subj: "mpsp", d: "Tehnološki pretočni čas: čas najdaljše poti (kritične poti) v procesnem diagramu." },
  { t: "Ozko grlo", s: "ozko grlo", subj: "mpsp", d: "Resurs z najmanjšo zmogljivostjo; določa zmogljivost celotnega procesa." },
  { t: "Littlov zakon", s: "littl", subj: "mpsp", d: "Zaloga = pretok × pretočni čas (Z = P · PČ); PČ = Z/P." },
  { t: "Kritična pot", s: "kritična pot", subj: "mpsp", d: "Najdaljša pot v procesnem diagramu; določa TPČ. Kritične aktivnosti nimajo rezerve." },
  { t: "Izkoriščenost", s: "izkoriščenost", subj: "mpsp", d: "Pretok / zmogljivost resursa; ko proces dela s polno zmogljivostjo, ima ozko grlo 100 %." },
  { t: "Dejavniki zmagovanja", s: "zmagovanj", subj: "mpsp", d: "Lastnosti, po katerih podjetje pridobi stranke pred konkurenti. Kvalificiranja: morajo biti le dovolj dobri." },
  { t: "KNN", s: "knn", b: 1, subj: "mpsp", d: "Kumulativna napaka v napovedi (vsota napak, lahko + ali −); kaže smer odklanjanja." },
  { t: "Prispevek za kritje", s: "prispevek za kritje", subj: "mpsp", d: "Prihodki − variabilni stroški; pokriva stalne stroške in dobiček. V nalogi o prihranku pri stroških se tako imenuje tudi končni dobiček po davku." },
  { t: "Beta (β)", s: "beta", b: 1, subj: "pf1", d: "Občutljivost donosa naložbe na donos tržnega portfelja: β = Cov(r_i, r_m)/Var(r_m) = ρ · σ_i/σ_m. Tržni portfelj β = 1, netvegana naložba β = 0; beta portfelja je tehtano povprečje bet." },
  { t: "CAPM", s: "capm", b: 1, subj: "pf1", d: "Model vrednotenja kapitalskih naložb: zahtevana donosnost = r_f + β · (E(r_m) − r_f). Plača samo sistematično tveganje." },
  { t: "SML", s: "sml", b: 1, subj: "pf1", d: "Premica trga vrednostnih papirjev: zahtevana donosnost v odvisnosti od bete. Naložbe nad SML so podcenjene, pod njo precenjene." },
  { t: "Tržna premija za tveganje", s: "tržna premija", subj: "pf1", d: "E(r_m) − r_f: dodatna donosnost, ki jo trg zahteva za tveganje tržnega portfelja." },
  { t: "Sistematično tveganje", s: "sistematičn", subj: "pf1", d: "Tržno tveganje, ki zadeva vse naložbe in ga z razpršitvijo ni mogoče odpraviti; meri ga beta." },
  { t: "Nesistematično tveganje", s: "nesistematičn", subj: "pf1", d: "Specifično tveganje posameznega podjetja; z diverzifikacijo ga odpravimo, zato ga trg ne nagradi." },
  { t: "Diverzifikacija", s: "diverzifikacij", subj: "pf1", d: "Razpršitev naložb po več vrednostnih papirjih; zmanjša nesistematično tveganje. Večja pri nižji ali negativni korelaciji." },
  { t: "Razpršitev (diverzifikacija)", s: "razpršitev", subj: "pf1", d: "Razpršitev naložb po več vrednostnih papirjih; zmanjša nesistematično tveganje." },
  { t: "Korelacija (ρ)", s: "korelacij", subj: "pf1", d: "Mera sočasnega gibanja dveh donosnosti (−1 do +1). Cov = ρ · σ₁ · σ₂. Nižja korelacija → večja diverzifikacija." },
  { t: "Kovarianca", s: "kovarianc", subj: "pf1", d: "Mera skupnega gibanja dveh donosnosti: Cov(A, B) = Σ p (r_A − E_A)(r_B − E_B)." },
  { t: "Koeficient variacije", s: "koeficient variacij", subj: "pf1", d: "σ/E: tveganje na enoto pričakovane donosnosti. Pri E = 0 ni definiran." },
  { t: "Flotacijski stroški", s: "flotacij", subj: "pf1", d: "Stroški izdaje novih delnic (F). Strošek novih delnic: D₁/(P₀(1 − F)) + g - dražji od zadržanega dobička." },
  { t: "Mejni strošek kapitala (MCC)", s: "mejni strošek kapitala", subj: "pf1", d: "Strošek zadnjega evra novega kapitala; narašča po stopnjah: zadržan dobiček, nove delnice, dražji dolg." },
  { t: "Alfa", s: "alfa", b: 1, subj: "pf1", d: "Razlika med pričakovano in zahtevano (CAPM) donosnostjo. Alfa > 0: podcenjena delnica; alfa < 0: precenjena." },
  { t: "Boxplot (škatla z brki)", s: "boxplot", subj: ["stana", "stat"], d: "Grafični prikaz porazdelitve: debela črta = mediana, rob škatle = Q₁ in Q₃, ročaja (brka) = najmanjša in največja vrednost BREZ osamelcev, krogci = osamelci." },
  { t: "Ročaj (brk, whisker)", s: "ročaj", subj: ["stana", "stat"], d: "Črta na boxplotu do najmanjše/največje vrednosti, ki ni osamelec (največ 1,5 · IQR od roba škatle)." },
  { t: "Kvartilni razmik (IQR)", s: "iqr", b: 1, subj: ["stana", "stat"], d: "IQR = Q₃ − Q₁: razpon srednje polovice podatkov. Osamelci so več kot 1,5 · IQR izven škatle." },
  { t: "Kvartil", s: "kvartil", subj: ["stana", "stat"], d: "Vrednosti, ki razdelijo urejen niz na štiri dele: Q₁ (25 %), Q₂ = mediana (50 %), Q₃ (75 %)." },
  { t: "Decil / centil (percentil)", s: "decil", subj: ["stana", "stat"], d: "Vrednosti, ki razdelijo niz na 10 (decili) oziroma 100 delov (centili). D₉ = 90. centil: do vključno te vrednosti je 90 % enot." },
  { t: "Percentil (centil)", s: "percentil", subj: ["stana", "stat"], d: "Vrednost, do katere (vključno) leži podani odstotek enot (npr. 90. percentil = D₉)." },
  { t: "Mediana", s: "median", subj: ["stana", "stat"], d: "Srednja vrednost urejenega niza: polovica enot ima manjšo, polovica večjo vrednost. Odporna na osamelce." },
  { t: "Modus", s: "modus", subj: ["stana", "stat"], d: "Najpogostejša vrednost spremenljivke. Edina srednja vrednost, ki jo lahko izračunamo za imensko lestvico." },
  { t: "Aritmetična sredina", s: "aritmetičn", subj: ["stana", "stat"], d: "Povprečje: vsota vrednosti / število enot. Občutljiva na osamelce; zahteva vsaj razmično lestvico." },
  { t: "Standardni odklon", s: "standardni odklon", subj: ["stana", "stat"], d: "Koren variance: povprečni odmik od aritmetične sredine, v enotah spremenljivke." },
  { t: "Varianca", s: "varianc", subj: ["stana", "stat"], d: "Povprečen kvadrat odklonov od sredine: s² = Σ(y − ȳ)²/(n − 1). Enota je kvadrat enote spremenljivke." },
  { t: "Histogram", s: "histogram", subj: ["stana", "stat"], d: "Stolpčni prikaz frekvenčne porazdelitve zvezne spremenljivke; stolpci se stikajo." },
  { t: "Frekvenca", s: "frekvenc", subj: ["stana", "stat"], d: "Število enot v razredu (f), relativna frekvenca f° = f/n, kumulativa F = vsota frekvenc do vključno razreda." },
  { t: "Kumulativa", s: "kumulativ", subj: ["stana", "stat"], d: "Seštevek frekvenc od prvega razreda do vključno obravnavanega: koliko enot ima vrednost do zgornje meje razreda." },
  { t: "Razred in sredina razreda", s: "sredina razreda", subj: ["stana", "stat"], d: "Razred = interval vrednosti (npr. nad 20 do 40); sredina = (spodnja + zgornja meja)/2, uporabimo jo kot reprezentanta razreda." },
  { t: "Asimetrična porazdelitev", s: "asimetri", subj: ["stana", "stat"], d: "Porazdelitev z dolgim repom na eni strani. Desno asimetrična: Mo < Me < ȳ (osamelci zgoraj). Simetrična: ȳ = Me = Mo." },
  { t: "Normalna porazdelitev", s: "normaln", subj: ["stana", "stat"], d: "Zvonasta, simetrična, unimodalna porazdelitev, določena z μ in σ: Y ~ N(μ, σ). Standardizirana: Z ~ N(0, 1)." },
  { t: "Standardizirana normalna (Z)", s: "standardizirana", subj: ["stana", "stat"], d: "N(0, 1): z = (y − μ)/σ pove, za koliko standardnih odklonov je vrednost nad ali pod povprečjem." },
  { t: "Diskretna / zvezna spremenljivka", s: "diskret", subj: ["stana", "stat"], d: "Diskretna: samo cele vrednosti (število otrok). Zvezna: poljubna vrednost na intervalu (višina)." },
  { t: "Zvezna spremenljivka", s: "zvezn", subj: ["stana", "stat"], d: "Lahko zavzame poljubno vrednost na intervalu; verjetnost točke je 0, verjetnost intervala je ploščina pod gostoto." },
  { t: "Imenska lestvica (nominalna)", s: "imensk", subj: ["stana", "stat"], d: "Kategorije brez vrstnega reda (spol, kraj). Dovoljeno: frekvence, deleži, modus." },
  { t: "Urejenostna lestvica (ordinalna)", s: "urejenostn", subj: ["stana", "stat"], d: "Kategorije z vrstnim redom, a nepoznanimi razlikami (izobrazba). Dovoljeno: mediana, kvantili." },
  { t: "Razmična lestvica (intervalna)", s: "razmičn", subj: ["stana", "stat"], d: "Enake razlike, a ničla je dogovorjena (°C, leto). Razlike imajo pomen, razmerja ne." },
  { t: "Razmernostna lestvica", s: "razmernostn", subj: ["stana", "stat"], d: "Ima pravo ničlo (cena, starost, K): razmerja imajo pomen, dovoljeni so vsi parametri (KV, geometrijska sredina)." },
  { t: "Dihotomna spremenljivka", s: "dihotom", subj: ["stana", "stat"], d: "Spremenljivka z dvema vrednostma (da/ne, pokvarjen/brezhiben)." },
  { t: "Spremenljivka", s: "spremenljivk", subj: ["stana", "stat"], d: "Lastnost enote, ki se od enote do enote spreminja (starost, spol). Parameter opisuje populacijo, spremenljivka enoto." },
  { t: "Statistična enota", s: "enota", subj: ["stana", "stat"], d: "Posamezen element populacije, ki ga opazujemo (oseba, podjetje, škatla)." },
  { t: "Vzorec", s: "vzorec", subj: ["stana", "stat"], d: "Del populacije, ki ga dejansko opazujemo; iz njega sklepamo na populacijo." },
  { t: "Frekvenčna tabela v R (frq)", s: "frq", subj: ["stana", "stat"], d: "Ukaz iz paketa sjmisc: izpiše frekvence (N), relativne (Valid %) in kumulativne (Cum. %). Pri razvrščenih podatkih so vrednosti sredine razredov." },
  { t: "Porazdelitvena funkcija F(y)", s: "porazdelitvena funkcij", subj: "stana", d: "F(y) = P(Y ≤ y): verjetnost, da je vrednost največ y. Pri normalni ima prevoj pri μ (F = 0,5)." },
  { t: "pnorm / qnorm", s: "pnorm", subj: "stana", d: "pnorm(y, μ, σ) = P(Y ≤ y) (vrednost → verjetnost); qnorm(p, μ, σ) = kvantil (verjetnost → vrednost); lower.tail = FALSE da P(Y > y)." },
  { t: "Binomska porazdelitev", s: "binomsk", subj: "stana", d: "Število uspehov v n neodvisnih poskusih z vračanjem. Hipergeometrična: brez vračanja. Poissonova: dogodki na enoto časa." },
  { t: "Hipergeometrična porazdelitev", s: "hipergeometri", subj: "stana", d: "Število uspehov v n poskusih BREZ vračanja iz končne populacije." },
  { t: "Poissonova porazdelitev", s: "poisson", subj: "stana", d: "Število redkih dogodkov na enoto časa ali prostora (pacienti na urgenci, napake na stran)." },
  { t: "Slučajna spremenljivka", s: "slučajna spremenljivka", subj: "stana", d: "Spremenljivka, katere vrednost je odvisna od slučaja (npr. cenilka, ki je odvisna od izbranega vzorca)." },
  { t: "Doslednost cenilke", s: "doslednost", subj: "stana", d: "Z večanjem vzorca se ocene vedno bolj približujejo pravi vrednosti parametra." },
  { t: "Učinkovitost cenilke", s: "učinkovit", subj: "stana", d: "Med nepristranskimi cenilkami je učinkovitejša tista z manjšo varianco (manjšo standardno napako)." },
  { t: "Vzorčenje z/brez ponavljanja", s: "ponavljanj", subj: "stana", d: "S ponavljanjem: enota je lahko izbrana večkrat. Brez ponavljanja: največ enkrat (običajno v družboslovju)." },
  { t: "Kvotni vzorec", s: "kvotni", subj: "stana", d: "Neslučajni (neverjetnostni) vzorec: anketar izpolni kvote po lastnostih (spol, starost); verjetnost izbire ni znana." },
  { t: "Vzorčenje v več stopnjah", s: "več stopnjah", subj: "stana", d: "Vzorčenje v stopnjah (kraji → hoteli → gostje); primarne in elementarne enote niso iste; ne potrebujemo seznama vseh enot." },
  { t: "Stratificirano vzorčenje", s: "stratific", subj: "stana", d: "Populacijo razdelimo na sloje (stratume) in vzorčimo v vsakem." },
  { t: "Interval zaupanja", s: "interval zaupanja", subj: "stana", d: "Interval okoli ocene; po istem postopku pri deležu 1 − α vseh možnih vzorcev zajame pravo vrednost parametra. Za konkreten interval ne vemo, ali jo zajame." },
  { t: "Stopnja tveganja α", s: "stopnja tveganja", subj: "stana", d: "Delež vzorcev, pri katerih interval ne zajame pravega parametra. Višji α → ožji interval (manjši odklon zaupanja)." },
  { t: "Napaka (odklon zaupanja)", s: "odklon zaupanja", subj: "stana", d: "Polovica širine intervala zaupanja: e = z · SE." },
  { t: "Korenček in palica", s: "palic", subj: "pf1", d: "Angl. »carrot and stick«. Korenček = nagrada (bonus, delniške opcije, napredovanje). Palica = kazen ali pritisk (grožnja prevzema, odpoved, aktivisti, izguba bonusa). Z njima uskladimo interese managerjev z lastniki." },
  { t: "Korenček", s: "korenč", subj: "pf1", d: "Nagrada za managerja: bonus, delniške opcije, delnice. Skupaj s »palico« (kazen) uskladi interese managerjev z interesi lastnikov." },
  { t: "Director / Board of directors", s: "director", subj: "pf1", d: "V angleški literaturi je »director« član odbora (board of directors), ki zastopa delničarje. Pri nas: član nadzornega sveta ali upravnega odbora; ni nujno izvršilni vodja (to je CEO / predsednik uprave)." },
  { t: "Board of directors", s: "board", subj: "pf1", d: "Odbor direktorjev: v anglosaškem enotirnem sistemu organ, ki zastopa delničarje in nadzira managerje (pri nas upravni odbor, v dvotirnem nadzorni svet)." },
  { t: "CEO / CFO", s: "ceo", b: 1, subj: "pf1", d: "CEO = predsednik uprave (glavni izvršni direktor); CFO = finančni direktor." },
  { t: "Manager", s: "manager", subj: "pf1", d: "Oseba, ki vodi podjetje v imenu lastnikov (agent). Problem agenta nastane, ker ima manj kot 100 % lastništva in ne nosi vseh posledic odločitev." },
  { t: "Principal in agent", s: "principal", subj: "pf1", d: "Principal = lastnik (delničar), ki pooblasti agenta (managerja) za vodenje podjetja." },
  { t: "Agencijski stroški", s: "agencijski", subj: "pf1", d: "Stroški problema agenta: nadzor (monitoring), jamstva managerja (bonding) in preostala izguba zaradi sprejemanja odločitev v škodo lastnikov." },
  { t: "Prevzem (takeover)", s: "prevzem", subj: "pf1", d: "Nakup večinskega deleža v podjetju; grožnja prevzema disciplinira managerje, saj novi lastniki zamenjajo slabo vodstvo." },
  { t: "Aktivistični vlagatelj", s: "aktivist", subj: "pf1", d: "Vlagatelj, ki odkupi delež in pritiska na upravo (zamenjava vodstva, spremembe strategije, izplačila)." },
  { t: "Shareholder / stakeholder", s: "stakeholder", subj: "pf1", d: "Shareholder = delničar (lastnik); stakeholder = deležnik (zaposleni, kupci, dobavitelji, družba)." },
  { t: "Nadzorni svet", s: "nadzorni svet", subj: "pf1", d: "Organ, ki nadzira upravo in zastopa delničarje (v dvotirnem sistemu); imenuje in odpokliče upravo." },
  { t: "Uprava", s: "uprava", subj: "pf1", d: "Izvršilni organ, ki vodi posle družbe na lastno odgovornost." },
  { t: "Dvotirni sistem", s: "dvotirni", subj: "pf1", d: "Upravljanje z upravo in nadzornim svetom (Nemčija; v Sloveniji prevladuje, mogoč je tudi enotirni). Enotirni: upravni odbor (ZDA, VB)." },
  { t: "Pasivna/aktivna odpoved lastnikov", s: "pasivn", subj: "pf1", d: "Mali delničarji običajno ne nadzirajo uprave (zastonjkar), zato nadzor prevzamejo veliki lastniki, nadzorni svet in trg prevzemov." },
  { t: "Koncentrirano lastništvo", s: "koncentrirano", subj: "pf1", d: "Pri nekaj velikih lastnikih je nadzor močnejši, a nastane spor veliki proti malim lastnikom." },
  { t: "Delničarska demokracija / vstaja delničarjev", s: "vstaja", subj: "pf1", d: "Delničarji lahko zamenjajo upravo na skupščini; vstaja (proxy fight) je zbiranje glasov proti obstoječemu vodstvu." },
  { t: "Deležnik", s: "deležnik", subj: "pf1", d: "Skupina, na katero poslovanje vpliva ali ki vpliva nanj: zaposleni, kupci, dobavitelji, upniki, lokalna skupnost." },
  { t: "Operativni NOK", s: "nok", b: 1, subj: "pf1", d: "Neto operativni obratni kapital = operativna kratkoročna sredstva − operativne kratkoročne obveznosti (brez denarja in finančnega dolga)." },
  { t: "CapEx", s: "capex", subj: "pf1", d: "Capital expenditure: naložbe v osnovna sredstva." },
  { t: "Zahtevana donosnost vs pričakovana", s: "pričakovana donosnost", subj: "pf1", d: "Pričakovana E(r) izhaja iz napovedi; zahtevana (CAPM) iz tveganja. E > zahtevana: podcenjena (kupi)." },
  { t: "Nominalna in realna", s: "realna", subj: "pf1", d: "Nominalne tokove diskontiramo z nominalno, realne z realno obrestno mero (dosledno)." },
  { t: "Portfelj", s: "portfelj", subj: "pf1", d: "Skupina naložb z utežmi (deleži v vrednosti). E(P) je tehtano povprečje; σ(P) je odvisen od korelacij." },
  { t: "Tržni portfelj", s: "tržni portfelj", subj: "pf1", d: "Portfelj vseh tveganih naložb; ima beto 1; približek je delniški indeks." },
  { t: "Netvegana naložba", s: "netveg", subj: "pf1", d: "Naložba z znano donosnostjo (σ = 0, β = 0), npr. kratkoročni državni vrednostni papir. Označimo r_f." },
  { t: "Podcenjena / precenjena delnica", s: "podcenjen", subj: "pf1", d: "Podcenjena: pričakovana donosnost > zahtevana (CAPM), kupi. Precenjena: pričakovana < zahtevana, prodaj." },
  { t: "Cena kapitala (strošek kapitala)", s: "strošek kapitala", subj: "pf1", d: "Donosnost, ki jo vlagatelji zahtevajo za naložbo v podjetje; diskontna stopnja projektov." },
  { t: "Segmentacija", s: "segmentacij", subj: "trz", d: "Delitev trga na skupine porabnikov z enakimi lastnostmi (geografske, demografske, psihografske, vedenjske)." },
  { t: "Ciljanje", s: "ciljanje", subj: "trz", d: "Izbira segmenta, ki je za podjetje največja poslovna priložnost (ciljni trg). Strategije: množično, diferencirano, koncentrirano, mikro." },
  { t: "Pozicioniranje", s: "pozicioniranje", subj: "trz", d: "Jasno, razločevalno in zaželeno mesto izdelka v mislih ciljnih porabnikov glede na konkurenco." },
  { t: "Mikrookolje", s: "mikrookolj", subj: "trz", d: "Podjetje, porabniki, konkurenca, dobavitelji, posredniki, javnosti - nanje podjetje lahko vpliva." },
  { t: "Makrookolje", s: "makrookolj", subj: "trz", d: "Ekonomski, demografski, sociokulturni, politični/pravni, tehnološki in naravni dejavniki - nanje se mora podjetje prilagoditi." },
  { t: "SWOT", s: "swot", b: 1, subj: "trz", d: "Strengths, weaknesses, opportunities, threats: prednosti, slabosti, priložnosti in nevarnosti podjetja." },
  { t: "PEST", s: "pest", b: 1, subj: "trz", d: "Analiza zunanjega okolja: politični, ekonomski, socialni, tehnološki dejavniki." },
  { t: "Trend", s: "trend", subj: "trz", d: "Smer ali zaporedje dogodkov z določeno vztrajnostjo in trajnostjo (staranje prebivalstva). Za razliko od muhe (fad), ki hitro mine." },
  { t: "Trženje od ust do ust", s: "od ust do ust", subj: "trz", d: "Ustna, pisna in elektronska komunikacija med porabniki o izkušnjah z blagovno znamko; neformalna pot." },
  { t: "Formalne komunikacijske poti", s: "formaln", subj: "trz", d: "Poti, ki jih ustvari podjetje (oglaševanje, PR, pospeševanje prodaje, osebna prodaja)." },
  { t: "Pobudnik, vplivnež, odločevalec", s: "odločevalec", subj: "trz", d: "Nakupne vloge: pobudnik predlaga nakup, vplivnež vpliva, odločevalec odloči, kupec kupi, porabnik uporablja." },
  { t: "Referenčna skupina", s: "referenčn", subj: "trz", d: "Skupina (mnenjski voditelji, prijatelji), na katero se porabnik zgleduje pri nakupu (družbeni dejavnik)." },
  { t: "Mnenjski voditelj", s: "mnenjski", subj: "trz", d: "Oseba, ki z mnenjem vpliva na nakupne odločitve drugih." },
  { t: "Vedenjska in stališčna zvestoba", s: "stališčn", subj: "trz", d: "Vedenjska = ponavljanje nakupov. Stališčna = pozitiven odnos do znamke in priporočanje. Vsakdanji izdelki: vedenjska; posebni: stališčna." },
  { t: "Fokusna skupina", s: "fokusn", subj: "trz", d: "Kvalitativna raziskava: moderirana skupinska razprava 6-10 udeležencev." },
  { t: "Globinski intervju", s: "globinski", subj: "trz", d: "Kvalitativna metoda: poglobljen pogovor z enim anketirancem (zaupne teme)." },
  { t: "Primarni in sekundarni podatki", s: "sekundarn", subj: "trz", d: "Primarne zbere raziskovalec sam za določen problem (anketa, intervju); sekundarni že obstajajo (statistika, notranji viri); cenejši." },
  { t: "Kvalitativna / kvantitativna raziskava", s: "kvalitativn", subj: "trz", d: "Kvalitativna: razumevanje razlogov (intervju, fokusna skupina). Kvantitativna: številke na velikem vzorcu (anketa)." },
  { t: "Projektivne tehnike", s: "projektivn", subj: "trz", d: "Psihološka orodja, s katerimi anketiranec posredno razkrije mnenje (»če bi bila znamka oseba, kakšna bi bila?«)." },
  { t: "Priložnostni vzorec", s: "priložnostn", subj: "trz", d: "Neverjetnostni vzorec, izbran po dostopnosti (npr. sledilci na družbenem omrežju); ni reprezentativen." },
  { t: "Blagovna znamka", s: "blagovn", subj: "trz", d: "Ime, znak ali simbol, ki prepoznava izdelek in ga loči od konkurence; premoženje blagovne znamke = zavedanje, podoba, kakovost, zvestoba." },
  { t: "Franšizing in licenciranje", s: "franšiz", subj: "trz", d: "Pogodbena načina vstopa na tuji trg: licenca za uporabo znamke/tehnologije, franšiza = celoten poslovni model." },
  { t: "Internacionalizacija", s: "internacionaliz", subj: "trz", d: "Vstop podjetja na tuje trge; odločitve: kaj, kam, kako (izvozno, pogodbeno, investicijsko), kdaj." },
  { t: "Izvozni / pogodbeni / investicijski vstop", s: "investicijski", subj: "trz", d: "Izvoz (posredni ali neposredni), pogodbeni načini (licenca, franšiza) in investicijski (lastna družba, prevzem v tujini)." },
  { t: "Prodajna usmeritev", s: "prodajna", subj: "trz", d: "Agresivna prodaja in komuniciranje; poudarek je na prodaji obstoječih izdelkov. Trženjska usmeritev začne pri potrebah porabnika." },
  { t: "Proizvodna usmeritev", s: "proizvodna", subj: "trz", d: "Porabniki dajejo prednost dostopnim in cenovno ugodnim izdelkom - poudarek na proizvodnji in distribuciji." },
  { t: "Izdelčna usmeritev", s: "izdelčna", subj: "trz", d: "Porabniki dajejo prednost kakovosti in inovativnosti; nevarnost: trženjska kratkovidnost." },
  { t: "Družbeno odgovorno trženje", s: "družbeno odgovorn", subj: "trz", d: "Upošteva še dolgoročno blaginjo posameznika in družbe (npr. The Body Shop)." },
  { t: "Vrednost za porabnika", s: "zaznana vrednost", subj: "trz", d: "Razlika med celotno vrednostjo (koristi) in celotnimi stroški v očeh porabnika." },
  { t: "Apostol, podkupljivec, talec, terorist", s: "apostol", subj: "trz", d: "Skupine porabnikov glede na zadovoljstvo in zvestobo: apostol (zadovoljen, zvest), podkupljivec (zadovoljen, nezvest), talec (nezadovoljen, zvest), terorist (nezadovoljen, nezvest)." },
  { t: "Podkupljivec", s: "podkupljiv", subj: "trz", d: "Zadovoljen, a nezvest porabnik: preide h konkurentu ob boljši ponudbi." },
  { t: "Talec", s: "talec", subj: "trz", d: "Nezadovoljen, a zvest porabnik (zaradi cene, pomanjkanja alternativ)." },
  { t: "Terorist", s: "terorist", subj: "trz", d: "Nezadovoljen in nezvest porabnik, ki širi slab glas." },
  { t: "Carina", s: "carin", subj: "eeu", d: "Davek na uvoz blaga. Ad valorem: odstotek vrednosti; specifična: fiksen znesek na enoto." },
  { t: "Uvozna kvota", s: "kvot", subj: "eeu", d: "Količinska omejitev uvoza (lahko brez carine)." },
  { t: "Absolutna in relativna prednost", s: "absolutn", subj: "eeu", d: "Absolutna: država proizvede več z enako delovno silo (Smith). Relativna: nižji oportunitetni strošek (Ricardo)." },
  { t: "Oportunitetni strošek", s: "oportunitet", subj: "eeu", d: "Koliko druge dobrine opustimo za enoto dane dobrine; osnova relativnih prednosti." },
  { t: "Specializacija", s: "specializacij", subj: "eeu", d: "Država proizvaja in izvaža dobrino, pri kateri ima relativno prednost, drugo uvaža." },
  { t: "Menjalno razmerje", s: "menjalno razmerje", subj: "eeu", d: "Koliko enot ene dobrine zamenjamo za enoto druge. Leži med oportunitetnima stroškoma držav." },
  { t: "Protekcionizem", s: "protekcioniz", subj: "eeu", d: "Zaščita domače proizvodnje pred tujo konkurenco: carine, kvote, tehnične ovire." },
  { t: "Avtarkija", s: "avtarkij", subj: "eeu", d: "Samozadostno gospodarstvo brez mednarodne menjave." },
  { t: "Potrošnikov presežek", s: "potrošnikov presežek", subj: "eeu", d: "Razlika med ceno, ki jo je potrošnik pripravljen plačati, in dejansko ceno (lik pod D, nad ceno)." },
  { t: "Proizvajalčev presežek", s: "proizvajalčev presežek", subj: "eeu", d: "Razlika med ceno in minimalno ceno, po kateri je ponudnik pripravljen prodajati (lik nad S, pod ceno)." },
  { t: "Prosta mednarodna trgovina", s: "prosta trgovin", subj: "eeu", d: "Menjava brez carin, kvot in transportnih stroškov. Obe državi pridobita (uvoznica: potrošniki, izvoznica: proizvajalci)." },
  { t: "Nadnacionalno in medvladno", s: "nadnaciona", subj: "eeu", d: "Nadnacionalno: države prenesejo del suverenosti na skupne institucije (EGS). Medvladno: odločanje s soglasjem, brez prenosa (EFTA)." },
  { t: "Federalni pristop", s: "federalni", subj: "eeu", d: "Države prenesejo del suverenosti na nadnacionalne institucije (ESPJ, EGS); podprla ga je šesterica." },
  { t: "Evropski svet", s: "evropski svet", subj: "eeu", d: "Voditelji držav ali vlad + predsednik Evropskega sveta in Komisije; daje politične usmeritve, ne sprejema zakonov. Ni isto kot Svet Evrope ali Svet EU." },
  { t: "Svet Evrope", s: "svet evrope", subj: "eeu", d: "Mednarodna organizacija za človekove pravice (Strasbourg, 46 držav); NI institucija EU." },
  { t: "Svet EU", s: "svet eu", subj: "eeu", d: "Ministri držav članic; zakonodajalec skupaj z Evropskim parlamentom." },
  { t: "Evropska komisija", s: "komisij", subj: "eeu", d: "Izvršilni organ EU; ima izključno zakonodajno pobudo." },
  { t: "ECB", s: "ecb", b: 1, subj: "eeu", d: "Evropska centralna banka: izvaja monetarno politiko evroobmočja (Frankfurt)." },
  { t: "EMU", s: "emu", b: 1, subj: "eeu", d: "Ekonomska in monetarna unija: skupna valuta (evro) in centralna banka; zadnja stopnja integracije." },
  { t: "EC92", s: "ec92", subj: "eeu", d: "Program enotnega evropskega trga (Bela knjiga 1985, Enotni evropski akt): odprava fizičnih, tehničnih in davčnih ovir do 31. 12. 1992." },
  { t: "Maastrichtska pogodba", s: "maastricht", subj: "eeu", d: "Pogodba o EU (podpis 7. 2. 1992, velja od 1. 11. 1993): tri stebri, EMU s konvergenčnimi kriteriji, državljanstvo EU." },
  { t: "Lizbonska pogodba", s: "lizbon", subj: "eeu", d: "Velja od 1. 12. 2009: ukine stebre, EU dobi pravno osebnost, stalni predsednik Evropskega sveta, čl. 50 (izstop)." },
  { t: "Schengen", s: "schengen", subj: "eeu", d: "Odprava mejnega nadzora na notranjih mejah (sporazum 1985, izvedbena konvencija 1990, deluje od 1995), skupna pravila za zunanje meje." },
  { t: "Marshallov načrt", s: "marshall", subj: "eeu", d: "Ameriška pomoč za obnovo Evrope po 2. svetovni vojni (1948); dala je OEEC." },
  { t: "Beneluks", s: "beneluks", subj: "eeu", d: "Carinska unija Belgije, Nizozemske in Luksemburga (1948); zgled za carinsko unijo." },
  { t: "Trade creation / diversion", s: "trade creation", subj: "eeu", d: "Ustvarjanje trgovine: partner nadomesti dražjo domačo proizvodnjo (+). Preusmerjanje: dražji partner namesto cenejše tretje države (−)." },
  { t: "Vinerjeva nejasnost", s: "viner", subj: "eeu", d: "Neto učinek preferencialne liberalizacije na blaginjo ni jasen: ustvarjanje trgovine (+) proti preusmerjanju (−)." },
  { t: "Pravila o poreklu", s: "poreklu", subj: "eeu", d: "Pravila v FTA, da blago iz tretjih držav ne vstopi prek članice z najnižjo carino (trade deflection)." },
  { t: "Majhna in velika država", s: "majhna država", subj: "eeu", d: "Majhna ne vpliva na svetovno ceno (carino nosijo domači potrošniki). Velika lahko zniža svetovno ceno (del bremena na tuje izvoznike)." },
  { t: "Kmetijska politika", s: "kmetijsk", subj: "eeu", d: "Skupna kmetijska politika (SKP, 1962): intervencijske cene, subvencije, zaščita pred uvozom." },
  { t: "Resurs", s: "resurs", subj: "mpsp", d: "Sredstvo, ki sodeluje pri večkratni izvedbi procesa (stroj, delavec, prostor). Vložek: sodeluje enkrat (material)." },
  { t: "Vložek in izložek", s: "izložek", subj: "mpsp", d: "Vložki (materiali, podatki) se v procesu preoblikujejo v izložke (izdelke ali storitve z uporabno vrednostjo)." },
  { t: "Konkurenčne prednostne naloge", s: "prednostne naloge", subj: "mpsp", d: "Strateški cilji izdelave: stroški, kakovost, fleksibilnost, dobava (hitrost, zanesljivost)." },
  { t: "Vzvodi", s: "vzvod", subj: "mpsp", d: "Štiri skupine odločitev izdelavne strategije: procesi, zmogljivosti, tehnologija in organizacija. Z njimi dosegamo konkurenčne prednostne naloge." },
  { t: "Spider diagram", s: "spider", subj: "mpsp", d: "Radarski diagram za primerjavo konkurentov po dimenzijah konkuriranja (cena, kakovost, hitrost, prilagodljivost ...)." },
  { t: "Dejavniki kvalificiranja", s: "kvalificiranj", subj: "mpsp", d: "Lastnosti, ki morajo biti »dovolj dobre«, da stranka podjetje sploh upošteva; za razliko od dejavnikov zmagovanja." },
  { t: "Pretok in pretočni čas", s: "pretočni", subj: "mpsp", d: "Pretok = število enot na časovno enoto (P). Pretočni čas = čas, ki ga enota preživi v procesu (PČ). Z = P · PČ." },
  { t: "Procesni diagram", s: "procesni diagram", subj: "mpsp", d: "Grafični prikaz aktivnosti procesa in njihovega zaporedja (vzporedne ali zaporedne); iz njega določimo kritično pot." },
  { t: "Drseča sredina", s: "drseča", subj: "mpsp", d: "Metoda napovedi: povprečje zadnjih N obdobij; majhen N = hitrejši odziv, večji N = gladkejša napoved." },
  { t: "EOQ (ekonomična količina naročila)", s: "eoq", b: 1, subj: "mpsp", d: "Q* = √(2DS/H): količina, ki zmanjša vsoto stroškov naročanja in skladiščenja." },
  { t: "MRP", s: "mrp", b: 1, subj: "mpsp", d: "Planiranje potreb po materialu pri odvisnem povpraševanju (npr. komponente glede na končne izdelke)." },
  { t: "Odvisno in neodvisno povpraševanje", s: "odvisn", subj: "mpsp", d: "Neodvisno: po končnih izdelkih (napoved). Odvisno: po komponentah, izvedeno iz načrta končnih izdelkov (MRP)." },
  { t: "Management kakovosti", s: "kakovost", subj: "mpsp", d: "Obvladovanje kakovosti procesa in izdelka (skladnost s specifikacijami, lastnosti)." },
  { t: "Aktiva in pasiva", s: "aktiva", subj: "rac", d: "Aktiva = sredstva (v kaj je podjetje vložilo); pasiva = obveznosti do virov sredstev (kako je financirano)." },
  { t: "Terjatev in obveznost", s: "terjatev", subj: "rac", d: "Terjatev: pravica do plačila (do kupcev). Obveznost: dolg do dobaviteljev, banke, države." },
  { t: "Strošek, odhodek, izdatek", s: "izdatek", subj: "rac", d: "Strošek = poraba prvin (proizvedeno); odhodek = strošek prodanih učinkov; izdatek = odliv denarja." },
  { t: "Kosmati poslovni izid", s: "kosmati", subj: "rac", d: "Prihodki od prodaje − proizvajalni stroški prodanih proizvodov (ali nabavna vrednost prodanega blaga)." },
  { t: "Letno poročilo", s: "letno poročilo", subj: "rac", d: "Poslovno poročilo + računovodsko poročilo (izkazi, priloge s pojasnili, poročilo revizorja)." },
  { t: "Popravek vrednosti", s: "popravek", subj: "rac", d: "Kumulativna amortizacija osnovnega sredstva; nabavna − popravek = neodpisana vrednost." },
  { t: "Rezervacije", s: "rezervacij", subj: "rac", d: "Obveznosti negotove višine ali roka (garancije, tožbe) - oblikujemo jih v breme odhodkov." },
  { t: "Kontni načrt", s: "kontni", subj: "rac", d: "Seznam kontov podjetja po razredih (0-9); 1. številka = razred, 2. = skupina, 3. = sintetični konto." },
  { t: "Prvine in stroški", s: "naravne vrste", subj: "rac", d: "Naravne vrste stroškov: material, delo, amortizacija, storitve." },
  { t: "Poslovne prvine", s: "prvin", subj: "uvod", d: "Delovna sredstva, predmeti dela, delo in storitve." },
  { t: "Delovna sredstva", s: "delovna sredstva", subj: "uvod", d: "Prvine, ki ne spremenijo oblike, sodelujejo v več procesih in se postopno obrabijo (stroji, zgradbe)." },
  { t: "Predmeti dela", s: "predmet", subj: "uvod", d: "Prvine, ki se spremenijo v učinek in se porabijo v enem procesu (material, surovine)." },
  { t: "Angažiranje in trošenje", s: "angažiranj", subj: "uvod", d: "Angažiranje = pridobitev prvin (premoženje); trošenje = uporaba prvin (stroški)." },
  { t: "Minimaks načelo", s: "minimaks", subj: "uvod", d: "Dani rezultat z minimalno porabo vložkov ali z danimi vložki maksimalni rezultat." },
  { t: "Osnovna in obratna sredstva", s: "obratna sredstva", subj: "uvod", d: "Osnovna (OS): dolgoročna, obrabljajo se postopno. Obratna (ObS): obrnejo se večkrat v letu (zaloge, terjatve, denar)." },
  { t: "Koeficient obračanja", s: "obračanj", subj: "uvod", d: "KO = stroškovna vrednost proizvodnje / povprečno stanje ObS; dnevi vezave = 360/KO." },
  { t: "Lastna cena", s: "lastna cena", subj: "uvod", d: "Stroški ene enote učinka: neposredni material + delo + amortizacija + proizvodna režija + uprava, prodaja, nabava." },
  { t: "Ključ razporejanja", s: "ključ", subj: "uvod", d: "Odstotek za razporeditev splošnih stroškov: splošni stroški / osnova · 100." },
  { t: "Ekonomičnost, produktivnost, rentabilnost", s: "rentabilnost", subj: "uvod", d: "E = Q/C (prihodki/odhodki), PL = Q/L, rentabilnost = dobiček/kapital (ROE) ali sredstva (ROA)." },
  { t: "Likvidnost / solventnost", s: "solventnost", subj: "uvod", d: "Likvidnost = poravnava zapadlih obveznosti zdaj; solventnost = likvidnost na dolgi rok." },
  { t: "Marža in rabat", s: "rabat", subj: "uvod", d: "Marža = % od nabavne cene (trgovina); rabat = % popust od prodajne cene." },
  { t: "Agregatno povpraševanje (AD)", s: "agregatno povpraševanje", subj: "makro", d: "AD = C + I + G + NX; padajoča krivulja (nižje cene → večji obseg)." },
  { t: "Agregatna ponudba (AS)", s: "agregatna ponudba", subj: "makro", d: "Kratkoročno naraščajoča, dolgoročno navpična pri potencialnem BDP." },
  { t: "Inflacija", s: "inflacij", subj: "makro", d: "Splošno naraščanje cen; merimo z indeksom cen življenjskih potrebščin (CPI) ali deflatorjem BDP." },
  { t: "Stagflacija", s: "stagflacij", subj: "makro", d: "Upočasnjena rast ob visoki inflaciji (premik AS)." },
  { t: "Recesija", s: "recesij", subj: "makro", d: "Padec realnega BDP vsaj dve zaporedni četrtletji; sledi ekspanzija." },
  { t: "Multiplikator", s: "multiplikator", subj: "makro", d: "1/MNV = 1/(1 − MNP): koliko se poveča BDP ob povečanju avtonomnih izdatkov." },
  { t: "MNP / MNV", s: "mnp", b: 1, subj: "makro", d: "Mejna nagnjenost k potrošnji (MNP) in varčevanju (MNV); MNP + MNV = 1." },
  { t: "Fiskalna in monetarna politika", s: "monetarna politika", subj: "makro", d: "Fiskalna: davki in državni izdatki. Monetarna: količina denarja in obrestne mere (centralna banka)." },
  { t: "Centralna banka", s: "centralna banka", subj: "makro", d: "Izvaja monetarno politiko: diskontna stopnja, odprti trg, obvezne rezerve." },
  { t: "Obvezne rezerve", s: "rezerv", subj: "makro", d: "Delež vlog, ki jih mora banka zadržati pri centralni banki; denarni multiplikator = 1/rr." },
  { t: "Plačilna bilanca", s: "plačilna bilanca", subj: "makro", d: "Tekoči račun + kapitalsko-finančni račun + statistična napaka = 0." },
  { t: "Gini koeficient", s: "gini", subj: "makro", d: "Mera neenakosti (0 = popolna enakost, 1 = popolna neenakost); Lorenzova krivulja." },
  { t: "Elastičnost", s: "elastičn", subj: "mikro", d: "E = %ΔQ/%ΔP: občutljivost količine na spremembo cene (ali dohodka)." },
  { t: "Indiferenčna krivulja", s: "indiferen", subj: "mikro", d: "Kombinacije dobrin z enako koristnostjo; višja krivulja = večje zadovoljstvo." },
  { t: "MRS", s: "mrs", b: 1, subj: "mikro", d: "Mejna stopnja substitucije: koliko ene dobrine odstopiš za enoto druge ob enaki koristnosti = naklon indiferenčne krivulje." },
  { t: "Mejna koristnost", s: "mejna koristnost", subj: "mikro", d: "Dodatna koristnost zadnje enote; pada z porabo. Ravnotežje: MU_A/P_A = MU_B/P_B." },
  { t: "Substituta in komplementa", s: "substitut", subj: "mikro", d: "Substituta: nadomestka (premica); komplementa: dopolnjujoči se dobrini (L-oblika)." },
  { t: "Davčna incidenca", s: "incidenc", subj: "mikro", d: "Kdo dejansko nosi davek (potrošniki ali proizvajalci) - odvisno od elastičnosti." },
  { t: "SDLC", s: "sdlc", b: 1, subj: "inf", d: "Življenjski cikel razvoja informacijskega sistema (5 faz: načrtovanje, analiza, izdelava/nakup, uvajanje, vzdrževanje)." },
  { t: "Podatkovno skladišče", s: "skladišč", subj: "inf", d: "Zbirka očiščenih, strukturiranih podatkov iz več virov za analitiko in poročanje." },
  { t: "Opisna / diagnostična / napovedna / predpisna analitika", s: "analitik", subj: "inf", d: "Kaj se je zgodilo → zakaj → kaj se bo zgodilo → kaj naj naredimo." },
  { t: "Šifriranje", s: "šifrira", subj: "inf", d: "Pretvorba podatkov v nečitljivo obliko. Simetrično: isti ključ. Asimetrično: javni in zasebni ključ." },
  { t: "Hash", s: "hash", subj: "inf", d: "Enosmerna funkcija, ki iz besedila naredi »prstni odtis«; osnova e-podpisa." },
  { t: "MFA / 2FA", s: "mfa", b: 1, subj: "inf", d: "Večfaktorska avtentikacija: geslo (kar veš) + kartica/telefon (kar imaš) + biometrija (kar si)." },
  { t: "Phishing", s: "phishing", subj: "inf", d: "Goljufiva sporočila za izvabljanje gesel in podatkov (socialni inženiring)." },
  { t: "Ransomware", s: "ransomware", subj: "inf", d: "Zlonamerna programska oprema, ki šifrira podatke in zahteva odkupnino." },
  { t: "GDPR", s: "gdpr", b: 1, subj: "inf", d: "Splošna uredba o varstvu podatkov EU." },
  { t: "Blockchain", s: "blockchain", subj: "inf", d: "Porazdeljena (decentralizirana) glavna knjiga; zapise potrdi večina udeležencev, brez centralnega posrednika." },
  { t: "Pametna pogodba", s: "pametn", subj: "inf", d: "Program v blockchainu, ki se samodejno izvrši ob izpolnitvi pogojev (Ethereum)." },
  { t: "LLM", s: "llm", b: 1, subj: "inf", d: "Veliki jezikovni model: napove naslednji token; zato lahko haluciniral." },
  { t: "Halucinacija", s: "halucinacij", subj: "inf", d: "Jezikovni model poda statistično verjeten, a netočen odgovor; lastnost, ne hrošč." },
  { t: "Token / embedding", s: "embedding", subj: "inf", d: "Token = kos besedila; embedding = številska predstavitev pomena (king − man + woman ≈ queen)." },
];
/* Slovarček svežnja: vnosi brez fac so EF; vnos za FS nosi fac: "fs" (in subj: "fs-..."). */
const GLOSSARY = GLOSSARY_ALL.filter((g) => (g.fac || "ef") === FACULTY.id);

function mixDecksOf(p) {
  const out = [];
  if (p.decks.filter((d) => !d.calc).length >= 2) out.push({ id: "__mix", name: "Mešani kviz" });
  if (p.decks.filter((d) => d.calc).length >= 2) out.push({ id: "__mixcalc", name: "Mešane računske naloge" });
  if (rankedPool(p).length >= RANKED_N) out.push({ id: "__ranked", name: "Ranked" });
  return out;
}

function aggregate(stats, year) {
  const items = [];
  DATA.filter((sem) => !year || sem.year === year).forEach((sem) => sem.subjects.forEach((su) => su.parts.forEach((p) => {
    p.decks.forEach((d) => { const ds = deckStats(stats, `${sem.id}/${su.id}/${p.id}/${d.id}`); if (ds) items.push({ semId: sem.id, subjId: su.id, partId: p.id, deckId: d.id, view: "quiz", cat: p.type, kind: "Kviz", subj: su.name, part: p.name, name: d.name, ds }); });
    mixDecksOf(p).forEach((d) => { const ds = deckStats(stats, `${sem.id}/${su.id}/${p.id}/${d.id}`); if (ds) items.push({ semId: sem.id, subjId: su.id, partId: p.id, deckId: d.id, view: "quiz", cat: p.type, kind: d.id === "__ranked" ? "Ranked" : "Mešani", subj: su.name, part: p.name, name: d.name, ds }); });
    (p.flashcards || []).forEach((d) => { const ds = deckStats(stats, `${sem.id}/${su.id}/${p.id}/${d.id}`); if (ds) items.push({ semId: sem.id, subjId: su.id, partId: p.id, deckId: d.id, view: "cards", cat: "kartice", kind: "Kartice", subj: su.name, part: p.name, name: d.name, ds }); });
  })));
  const avgOf = (arr) => arr.length ? Math.round(arr.reduce((s, x) => s + x, 0) / arr.length) : 0;
  const catAvg = (c) => { const a = items.filter((i) => i.cat === c).map((i) => i.ds.avg); return { avg: avgOf(a), n: a.length }; };
  return {
    items,
    totalAttempts: items.reduce((n, i) => n + i.ds.n, 0),
    practiced: items.length,
    overallAvg: avgOf(items.map((i) => i.ds.avg)),
    byCat: { kolokvij: catAvg("kolokvij"), izpit: catAvg("izpit"), kartice: catAvg("kartice") },
  };
}

/* ---- Usmerjanje prek #hash: gumb Nazaj/Naprej v brskalniku deluje med stranmi ---- */
const storedYear = () => { const y = store.get("indeks.year", YEARS[YEARS.length - 1]); return YEARS.includes(y) ? y : YEARS[YEARS.length - 1]; };
function routeToHash(r, fallbackYear) {
  if (r.view === "welcome") return "#/";
  const yr = (r.year || fallbackYear || storedYear());
  if (r.view === "home") return "#/letnik-" + yr;
  if (r.view === "allstats") return "#/letnik-" + yr + "/statistika";
  if (r.view === "profile") return "#/profil";
  if (r.view === "news") return "#/novice";
  if (r.view === "newpass") return "#/novo-geslo";
  if (r.view === "legal") return "#/" + r.page;
  if (r.view === "duel") return "#/izziv/" + r.id;
  const base = "#/" + r.sem + "/" + r.subj;
  if (r.view === "subject") return base;
  if (r.view === "stats") return base + "/statistika";
  const pb = base + "/" + r.part;
  if (r.view === "part") return pb;
  if (r.view === "notes") return pb + "/zapiski";
  if (r.view === "quiz") return pb + "/kviz/" + r.deck;
  if (r.view === "cards") return pb + "/kartice/" + r.deck;
  return "#/letnik-" + yr;
}
function hashToRoute(hash) {
  const home = { view: "home", year: storedYear() };
  const seg = (hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if (!seg.length) return { view: "welcome" };
  const ym = /^letnik-(\d+)$/.exec(seg[0]);
  if (ym) { const y = +ym[1]; if (!YEARS.includes(y)) return home; return seg[1] === "statistika" ? { view: "allstats", year: y } : { view: "home", year: y }; }
  if (seg[0] === "profil") return { view: "profile" };
  if (seg[0] === "novice") return { view: "news" };
  if (seg[0] === "novo-geslo") return { view: "newpass" };
  // povezava iz e-pošte, ki ni veljavna ali je potekla (#error=access_denied&error_code=otp_expired...)
  if (/^error(_code)?=/.test(seg[0])) return { view: "newpass", linkErr: true };
  if (seg[0] === "pogoji" || seg[0] === "zasebnost") return { view: "legal", page: seg[0] };
  if (seg[0] === "izziv" && seg[1]) return { view: "duel", id: seg[1] };
  const sem = DATA.find((x) => x.id === seg[0]);
  const subj = sem && sem.subjects.find((x) => x.id === seg[1]);
  if (!subj) return home;
  const r = { sem: sem.id, subj: subj.id, year: sem.year };
  if (!seg[2]) return { ...r, view: "subject" };
  if (seg[2] === "statistika") return { ...r, view: "stats" };
  const part = subj.parts.find((x) => x.id === seg[2]);
  if (!part) return { ...r, view: "subject" };
  r.part = part.id;
  if (!seg[3]) return { ...r, view: "part" };
  if (seg[3] === "zapiski") return { ...r, view: "notes" };
  if ((seg[3] === "kviz" || seg[3] === "kartice") && seg[4]) return { ...r, view: seg[3] === "kviz" ? "quiz" : "cards", deck: seg[4] };
  return { ...r, view: "part" };
}

export default function App() {
  const [route, setRouteState] = useState(() => hashToRoute(window.location.hash));
  const routeRef = useRef(route);
  routeRef.current = route;
  // varovalo: med matchem odhod s strani (Nazaj, gumbi v glavi) zahteva potrditev, ker pomeni predajo
  const navGuard = useRef(null);            // { hash, ask: () => boolean }
  const ignoreHash = useRef(false);
  const setNavGuard = useCallback((g) => { navGuard.current = g; }, []);
  useEffect(() => {
    const onHash = () => {
      if (ignoreHash.current) { ignoreHash.current = false; return; }
      const g = navGuard.current;
      if (g && window.location.hash !== g.hash) {
        // najprej nazaj na stran matcha, nato vprašamo; ob potrditvi nadaljujemo na cilj
        const target = window.location.hash;
        ignoreHash.current = true; window.location.hash = g.hash;
        Promise.resolve(g.ask()).then((ok) => { if (!ok) return; navGuard.current = null; window.location.hash = target; });
        return;
      }
      setRouteState(hashToRoute(window.location.hash)); window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  // neveljavna povezava iz e-pošte: v naslovni vrstici pokažemo #/novo-geslo namesto dolge napake
  useEffect(() => { if (/^#error(_code)?=/.test(window.location.hash)) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + "#/novo-geslo"); }, []);
  // go(...): nova stran → nov vnos v zgodovini brskalnika (Nazaj te vrne na prejšnjo stran)
  const setRoute = useCallback((r) => {
    const cur = routeRef.current;
    const yr = r.year || cur.year;
    const h = routeToHash(r, yr);
    const g = navGuard.current;
    const apply = () => { if (h === window.location.hash) { setRouteState(hashToRoute(h)); window.scrollTo(0, 0); } else window.location.hash = h; };
    if (g && h !== g.hash) { Promise.resolve(g.ask()).then((ok) => { if (!ok) return; navGuard.current = null; apply(); }); return; }
    apply();
  }, []);
  const [dark, setDark] = useState(() => store.get("indeks.theme", "light") === "dark");
  const year = route.year || storedYear();
  useEffect(() => { if (route.year) store.set("indeks.year", route.year); }, [route.year]);
  const setYear = (y) => setRoute({ view: "home", year: y });
  const [gloss, setGloss] = useState(() => store.get("indeks.gloss", true) !== false);
  const [formulas, setFormulas] = useState(() => store.get("indeks.formule", true) !== false);
  const toggleFormulas = () => setFormulas((g) => { store.set("indeks.formule", !g); return !g; });
  const toggleGloss = () => setGloss((g) => { store.set("indeks.gloss", !g); return !g; });
  const toggleTheme = () => setDark((d) => { const nd = !d; store.set("indeks.theme", nd ? "dark" : "light"); return nd; });
  // zunanje ozadje (rob/overscroll) naj sledi temi, da ni belega roba okrog
  useEffect(() => {
    const bg = dark ? "#1a1714" : "#efe7d8";
    document.documentElement.style.background = bg;
    document.body.style.background = bg;
  }, [dark]);

  const { session, loading: authLoading, signOut } = useAuth();
  const userId = session && session.user && session.user.id;
  const newer = useUpdateCheck();
  useEffect(() => {
    if (!userId) return;
    const meta = (session.user && session.user.user_metadata) || {};
    if (!meta.username) return;
    // ime iz metapodatkov registracije prepišemo v profil, če ga tam še ni (tudi kadar vrstice profila sploh še ni -
    // npr. registracija s potrditvijo e-pošte, kjer ob registraciji ni seje); lestvica bere ime iz profila
    supabase.from("profiles").select("username").eq("id", userId).maybeSingle().then(({ data, error }) => {
      if (!error && (!data || !data.username)) supabase.rpc("set_username", { p_username: meta.username }).then(() => {});
    });
  }, [userId]); // eslint-disable-line
  // različica sprejetih pogojev: najprej iz seje, sicer sveže z računa (druga naprava je morda že potrdila); ob napaki omrežja ne zaklenemo
  const [termsOk, setTermsOk] = useState(null);
  useEffect(() => {
    if (!userId) { setTermsOk(null); return; }
    const meta = (session.user && session.user.user_metadata) || {};
    if (meta.terms_version === TERMS_VERSION) { setTermsOk(true); return; }
    let off = false; setTermsOk(null);
    supabase.auth.getUser().then(({ data, error }) => {
      if (off) return;
      const v = data && data.user && data.user.user_metadata && data.user.user_metadata.terms_version;
      setTermsOk(error ? true : v === TERMS_VERSION);
    });
    return () => { off = true; };
  }, [userId]); // eslint-disable-line
  const { stats, record } = useCloudStats(userId || null);
  const comm = useCommunity(userId || null);
  useStudyTime(routeRef, userId || null);   // aktivni čas učenja po predmetu (lokalno)
  const { soc, socErr, reload: reloadSocial } = useSocial(userId || null);
  const news = useNews(userId || null, year);
  // ko nasprotnik sprejme moj izziv (pending -> accepted v tej seji), skoči v match
  const seenCh = useRef(null);
  useEffect(() => {
    if (!soc) { seenCh.current = null; return; }
    const cur = {}; (soc.challenges || []).forEach((c) => { cur[c.id] = c.status; });
    if (seenCh.current) {
      const hit = (soc.challenges || []).find((c) => c.status === "accepted" && (c.my_status === "host" || c.my_status === "accepted") && seenCh.current[c.id] === "pending" && !foreignCh(c));
      const r = routeRef.current;
      if (hit && !(r.view === "duel" && r.id === hit.id)) setRoute({ view: "duel", id: hit.id });
    }
    seenCh.current = cur;
  }, [soc, setRoute]);

  // letnik iz profila je privzeti letnik za reševanje (ob prijavi / spremembi profila), smer se shrani za filtriranje vsebine
  const appliedProfile = useRef("");
  useEffect(() => {
    const p = soc && soc.profile; if (!p || !userId) return;
    const sig = userId + "|" + (p.letnik || "") + "|" + (p.smer || "");
    if (appliedProfile.current === sig) return;
    appliedProfile.current = sig;
    if (!FACULTY.smerHard || smerKey(p.smer)) store.set("indeks.smer", p.smer || "");
    const y = +p.letnik;
    if (YEARS.includes(y) && y !== storedYear()) { store.set("indeks.year", y); if (route.view === "home" || route.view === "welcome") setRoute({ view: "home", year: y }); }
  }, [soc && soc.profile && soc.profile.letnik, soc && soc.profile && soc.profile.smer, userId]); // eslint-disable-line

  // ob odjavi ali menjavi računa nazaj na domačo stran
  const prevUser = useRef(userId);
  useEffect(() => {
    if (prevUser.current && prevUser.current !== userId) setRoute({ view: "home" });
    prevUser.current = userId;
  }, [userId, setRoute]);

  return (
    <div className={"ix-root" + (dark ? " ix-dark" : "")} style={{ minHeight: "100vh" }}>
      <style>{CSS}</style>
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "28px 18px 60px" }}>
        <Header onHome={() => setRoute({ view: "welcome" })} home={route.view === "home" || route.view === "welcome"} dark={dark} onToggleTheme={toggleTheme} gloss={gloss} onToggleGloss={toggleGloss} formulas={formulas} onToggleFormulas={toggleFormulas}
          user={session && session.user} onSignOut={signOut} onProfile={() => setRoute({ view: "profile" })} badge={socialBadge(soc)} profileName={soc && soc.profile && soc.profile.username} charId={soc && soc.profile && unlocked(soc.record && soc.record.level, charById(soc.profile.character)) ? soc.profile.character : null} photo={soc && soc.profile && soc.profile.photo}
          newsCount={news.unread.length} onNews={() => setRoute({ view: "news" })} newsOn={route.view === "news"} />
        {newer && (
          <div className="ix-card" style={{ padding: "11px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", borderLeft: "3px solid var(--teal)" }}>
            <div style={{ flex: 1, fontSize: 14 }}><b>Na voljo je nova različica indeks.</b> <span style={{ color: "var(--ink2)" }}>Osveži, da dobiš najnovejše kvize in popravke.</span></div>
            <button onClick={() => window.location.reload()} className="ix-btn" style={{ background: "var(--teal)", color: "#fff", border: "1px solid var(--teal)", padding: "8px 14px" }}>Osveži</button>
          </div>
        )}
        {session && termsOk && route.view !== "welcome" && route.view !== "legal" && <SocialBanner soc={soc} route={route} go={setRoute} reload={reloadSocial} />}
        {authLoading ? (
          <div style={{ textAlign: "center", color: "var(--ink2)", padding: "18vh 0", fontSize: 15 }}>Nalagam…</div>
        ) : route.view === "legal" ? (
          <LegalView page={route.page} go={setRoute} user={session && session.user} />
        ) : route.view === "news" ? (
          <NewsView go={setRoute} news={news} />
        ) : route.view === "welcome" ? (
          <Welcome user={session && session.user} go={setRoute} />
        ) : route.view === "newpass" ? (
          session ? <NewPassword go={setRoute} />
            : <Login key="reset" initialMode="reset" onBack={() => setRoute({ view: "welcome" })}
                notice="Povezava za novo geslo ni veljavna ali je potekla. Velja eno uro in deluje samo enkrat. Zahtevaj novo spodaj." />
        ) : !session ? (
          <Login year={route.view === "home" ? route.year : null} onBack={() => setRoute({ view: "welcome" })} />
        ) : termsOk === null ? (
          <div style={{ textAlign: "center", color: "var(--ink2)", padding: "18vh 0", fontSize: 15 }}>Nalagam…</div>
        ) : !termsOk ? (
          <TermsGate user={session.user} onAccepted={() => setTermsOk(true)} onSignOut={signOut} />
        ) : (
          <>
            {route.view === "home" && <Home go={setRoute} stats={stats} year={year} setYear={setYear} comm={comm} userId={userId || null} news={news} />}
            {route.view === "allstats" && <OverallStatsView stats={stats} go={setRoute} year={year} comm={comm} userId={userId || null} />}
            {route.view === "subject" && <SubjectView route={route} stats={stats} go={setRoute} comm={comm} userId={userId || null} />}
            {route.view === "part" && <PartView route={route} stats={stats} go={setRoute} soc={soc} user={session && session.user} />}
            {route.view === "profile" && <ProfileView user={session.user} soc={soc} socErr={socErr} reload={reloadSocial} go={setRoute} />}
            {route.view === "duel" && <GlossCtx.Provider value={false}><DuelView route={route} go={setRoute} userId={userId} formulas={formulas} soc={soc} setNavGuard={setNavGuard} /></GlossCtx.Provider>}
            {route.view === "notes" && <NotesView key={route.sem + "/" + route.subj + "/" + route.part} route={route} go={setRoute} user={session && session.user} />}
            {route.view === "quiz" && <GlossCtx.Provider value={gloss}><QuizView key={[route.sem, route.subj, route.part, route.deck].join("/")} route={route} go={setRoute} record={record} userId={userId || null} /></GlossCtx.Provider>}
            {route.view === "cards" && <FlashcardsView route={route} go={setRoute} record={record} />}
            {route.view === "stats" && <StatsView route={route} stats={stats} go={setRoute} comm={comm} userId={userId || null} />}
            {formulas && route.subj && ["quiz", "cards", "notes", "part", "subject"].indexOf(route.view) >= 0 && !(route.view === "quiz" && route.deck === "__ranked" && RANKED_FORMULAS.indexOf(route.subj) < 0) && <FormulaDock key={route.subj} subjId={route.subj} />}
          </>
        )}
        <Footer />
      </div>
      <ScrollTop />
      <MiniPlayer go={setRoute} view={route.view} block={(route.view === "quiz" && route.deck === "__ranked") || route.view === "duel"} />
      <DialogHost />
    </div>
  );
}

/* Plavajoč gumb »Na vrh«: pokaže se, ko si zdrsel več kot 600 px (sredina spodaj, da ne prekriva Kazala levo in Formul desno). */
function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = null;
    const onScroll = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = null; setShow(window.scrollY > 600); }); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  if (!show) return null;
  return <button className="ix-totop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Na vrh strani" title="Na vrh"><ChevronUp size={20} /></button>;
}

/* Plavajoč gumb »Formule« + plošča z (iskalnimi) formulami predmeta. Brez ozadja, da lahko še naprej odgovarjaš. */
function FormulaDock({ subjId }) {
  const groups = FORMULAS[subjId];
  const [open, setOpen] = useState(() => { try { return sessionStorage.getItem("indeks.formOpen") === "1"; } catch (e) { return false; } });
  const [q, setQ] = useState("");
  const setO = (v) => { setOpen(v); try { sessionStorage.setItem("indeks.formOpen", v ? "1" : "0"); } catch (e) {} };
  if (!groups || !groups.length) return null;
  const ql = q.trim().toLowerCase();
  const shown = groups.map((g) => ({ g: g.g, items: g.items.filter((it) => !ql || (it.n + " " + it.f + " " + (it.d || "")).toLowerCase().indexOf(ql) >= 0) })).filter((g) => g.items.length);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      {!open && (
        <button onClick={() => setO(true)} className="ix-formbtn" aria-label="Odpri formule">
          <Sigma size={16} /> Formule
        </button>
      )}
      {open && (
        <aside className="ix-formpanel" role="complementary" aria-label="Formule">
          <div className="ix-formhead">
            <Sigma size={16} color="var(--teal)" />
            <b style={{ flex: 1 }}>Formule · {total}</b>
            <button onClick={() => setO(false)} aria-label="Zapri formule" className="ix-formx"><X size={16} /></button>
          </div>
          <div className="ix-formsearch">
            <Search size={14} color="var(--ink2)" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Išči (npr. ROE, kv, beta, carina)…" />
            {q && <button onClick={() => setQ("")} aria-label="Počisti iskanje" className="ix-formx"><X size={13} /></button>}
          </div>
          <div className="ix-formbody">
            {shown.length === 0 && <div className="ix-chip" style={{ padding: 8 }}>Ni zadetkov.</div>}
            {shown.map((g) => (
              <section key={g.g}>
                <div className="ix-formgroup">{g.g}</div>
                {g.items.map((it) => (
                  <div key={it.n} className="ix-formitem">
                    <div className="ix-formname">{tx(it.n)}</div>
                    <div className="ix-formf">{tx(it.f)}</div>
                    {it.d && <div className="ix-formd">{tx(it.d)}</div>}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </aside>
      )}
    </>
  );
}

/* ---- UVODNA STRAN: pozdrav, izbira letnika, viri, avtorske pravice (vidna tudi brez prijave) ---- */
const YEAR_INFO = FACULTY.yearInfo;
const yearTotals = (y) => {
  const subs = DATA.filter((s) => s.year === y).flatMap((s) => s.subjects);
  return { subjects: subs.length, q: subs.reduce((n, s) => n + subjQ(s), 0), cards: subs.reduce((n, s) => n + subjCards(s), 0) };
};

function Welcome({ user, go }) {
  const last = store.get("indeks.year", null);
  const name = user && user.email ? user.email.split("@")[0].split(/[._-]/)[0] : "";
  const hello = name ? "Živjo, " + name.charAt(0).toUpperCase() + name.slice(1) + "!" : "Pozdravljen!";
  return (
    <div>
      <div className="ix-fade" style={{ marginBottom: 28 }}>
        <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 10 }}>{hello}</div>
        <h1 className="ix-serif" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.04, letterSpacing: "-.025em", margin: 0 }}>
          Študijski pripomoček<br /><span style={{ color: "var(--terra)" }}>{FACULTY.heroSub}</span>
        </h1>
        <p style={{ color: "var(--ink2)", marginTop: 12, fontSize: 15, maxWidth: 560, lineHeight: 1.55 }}>
          Zapiski, kvizi z razlagami, računske naloge in kartice, razdeljeni po predmetih in kolokvijih.
          Izberi letnik, za katerega se učiš.
        </p>
      </div>

      <div className="ix-fade" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12, marginBottom: 34, animationDelay: "80ms" }}>
        {YEARS.map((y) => {
          const t = yearTotals(y), info = YEAR_INFO[y] || { title: y + ". letnik", sub: "" };
          return (
            <button key={y} className="ix-card" onClick={() => go({ view: "home", year: y })}
              style={{ textAlign: "left", padding: 20, cursor: "pointer", display: "flex", flexDirection: "column", gap: 12, borderLeft: y === last ? "3px solid var(--terra)" : undefined }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span className="ix-serif" style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-.02em" }}>{info.title}</span>
                {y === last ? <span className="ix-chip" style={{ color: "var(--terra)" }}>zadnjič</span> : <ChevronRight size={18} color="var(--ink2)" />}
              </div>
              <span className="ix-chip">{info.sub}</span>
              <div style={{ fontSize: 14, color: "var(--ink2)", lineHeight: 1.5 }}>
                {t.subjects} predmetov · <b style={{ color: "var(--terra)" }}>{t.q} vprašanj</b>{t.cards > 0 && <> · {t.cards} kartic</>}
              </div>
            </button>
          );
        })}
      </div>

      {FACULTY.links.length > 0 && (
        <div className="ix-fade" style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", margin: "-18px 0 28px", fontSize: 13.5, color: "var(--ink2)" }}>
          <span>{FACULTY.name} · drugi deli indeks.:</span>
          {FACULTY.links.map((l) => <a key={l.href} href={l.href} className="ix-pill" style={{ textDecoration: "none" }}>{l.label} →</a>)}
        </div>
      )}

      <section className="ix-fade ix-card" style={{ padding: "18px 20px", marginBottom: 14, animationDelay: "160ms" }}>
        <div className="ix-sec" style={{ color: "var(--teal)" }}><FileText size={14} /> Od kod je snov</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.6, color: "var(--ink2)" }}>
          {YEARS.map((y) => YEAR_INFO[y] && <li key={y}><b style={{ color: "var(--ink)" }}>{y}. letnik:</b> {YEAR_INFO[y].sources}.</li>)}
          <li>Vprašanja, razlage in povzetke je pripravil avtor s pomočjo umetne inteligence. Lahko se zmotijo - pri dvomu preveri v uradnem gradivu predmeta.</li>
          <li>{FACULTY.notAffiliated}</li>
        </ul>
      </section>

      <section className="ix-fade ix-card" style={{ padding: "18px 20px", animationDelay: "220ms" }}>
        <div className="ix-sec" style={{ color: "var(--terra)" }}><GraduationCap size={14} /> Kdo stoji za tem</div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--ink2)" }}>
          indeks. je naredil <b style={{ color: "var(--ink)" }}>Leon Špiler</b>, {FACULTY.author},
          najprej za lastno učenje. Napako ali predlog sporoči na{" "}
          <ContactLink style={{ color: "var(--terra)", fontWeight: 700 }}>{TERMS_CONTACT}</ContactLink> ali na Instagramu{" "}
          <a href="https://instagram.com/spilerjev" target="_blank" rel="noopener noreferrer" style={{ color: "var(--terra)", fontWeight: 700 }}>@spilerjev</a>.
        </p>
      </section>
    </div>
  );
}

/* Kontakt: namesto mailto: povezave (brskalnik vpraša »Open Mail?«) lep dialog z naslovom, kopiranjem in neobveznim odpiranjem pošte. */
function ContactLink({ style, children }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(TERMS_CONTACT); }
    catch (e) { try { const t = document.createElement("textarea"); t.value = TERMS_CONTACT; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); } catch (e2) {} }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };
  const host = document.querySelector(".ix-root") || document.body;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", letterSpacing: "inherit", textTransform: "inherit", color: "inherit", ...style }}>{children}</button>
      {open && createPortal(
        <div className="ix-modalbg" style={{ zIndex: 90 }} onClick={() => setOpen(false)}>
          <div className="ix-modal ix-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Kontakt" style={{ textTransform: "none", letterSpacing: "normal", fontWeight: 400 }}>
            <div style={{ padding: "18px 18px 6px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span className="ix-dialog-ic" style={{ background: "var(--okbg)" }}><Mail size={20} color="var(--teal)" /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ix-serif" style={{ fontWeight: 900, fontSize: 18, marginBottom: 4, lineHeight: 1.2 }}>Kontakt</div>
                <div style={{ fontSize: 14.5, color: "var(--ink2)", lineHeight: 1.5 }}>Vprašanja, napake v vsebini, predlogi, izbris podatkov ali prijava neprimerne vsebine:</div>
                <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", fontWeight: 700, fontSize: 15, overflowWrap: "anywhere", userSelect: "all" }}>{TERMS_CONTACT}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", alignItems: "center", padding: "12px 18px 16px", flexWrap: "wrap" }}>
              <a href={"mailto:" + TERMS_CONTACT} style={{ marginRight: "auto", fontSize: 13, color: "var(--ink2)", textDecoration: "underline", textUnderlineOffset: 3 }}>Odpri e-pošto</a>
              <button onClick={() => setOpen(false)} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--line)", padding: "9px 16px" }}>Zapri</button>
              <button autoFocus onClick={copy} className="ix-btn" style={{ background: copied ? "var(--teal)" : "var(--ink)", color: copied ? "#fff" : "var(--paper)", border: "none", padding: "9px 16px", display: "inline-flex", alignItems: "center", gap: 6 }}>
                {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Kopirano" : "Kopiraj naslov"}
              </button>
            </div>
          </div>
        </div>, host)}
    </>
  );
}

function Footer() {
  const link = { color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 };
  return (
    <footer className="ix-chip" style={{ marginTop: 48, paddingTop: 16, borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: "6px 14px", justifyContent: "space-between", textTransform: "none", letterSpacing: ".02em", fontWeight: 500 }}>
      <span>© {new Date().getFullYear()} indeks. · Leon Špiler. Vse pravice pridržane.</span>
      <span style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px" }}>
        <a href="#/pogoji" style={link}>Pogoji uporabe</a>
        <a href="#/zasebnost" style={link}>Zasebnost</a>
        <ContactLink style={link}>Kontakt</ContactLink>
        <span>{FACULTY.footerNote}</span>
      </span>
    </footer>
  );
}

function Header({ onHome, home, dark, onToggleTheme, gloss, onToggleGloss, formulas, onToggleFormulas, user, onSignOut, onProfile, badge, profileName, charId, photo, newsCount, onNews, newsOn }) {
  return (
    <header className="ix-header" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: home ? 26 : 18 }}>
      <button onClick={onHome} className="ix-serif"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 9, padding: 0 }}>
        <span style={{ width: 38, height: 38, borderRadius: 11, background: "var(--ink)", color: "var(--paper)", display: "grid", placeItems: "center" }}>
          <GraduationCap size={21} />
        </span>
        <span className="ix-brandtext" style={{ fontWeight: 900, fontSize: 23, letterSpacing: "-.02em" }}>
          indeks<span style={{ color: "var(--terra)" }}>.</span>
        </span>
      </button>
      {user
        ? <button onClick={onProfile} className="ix-chip ix-userpill" title="Profil, prijatelji in izzivi 1v1"
            style={{ marginLeft: "auto", position: "relative", maxWidth: 200, overflow: "visible", background: "none", border: "1px solid var(--line)", borderRadius: 999, padding: "7px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            {PHOTOS_ON && photo ? <Pic photo={photo} name={profileName} size={20} /> : BATTLE_ON && charId ? <CharArt id={charId} size={20} /> : <UserRound size={14} />}<span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{profileName || displayName(user)}</span>
            {badge > 0 && <span className="ix-badge">{badge}</span>}
          </button>
        : <span className="ix-chip" style={{ marginLeft: "auto" }}>{FACULTY.chip}</span>}
      <button onClick={onNews} className="ix-hbtn" aria-label={newsCount > 0 ? "Kaj je novega, neprebranih: " + newsCount : "Kaj je novega"} title="Kaj je novega"
        style={{ position: "relative", background: newsOn ? "var(--ink)" : "var(--paper2)", border: "1px solid var(--line)", borderRadius: 10, width: 36, height: 36, cursor: "pointer", display: "grid", placeItems: "center", color: newsOn ? "var(--paper)" : "var(--ink)" }}>
        <Bell size={17} />
        {newsCount > 0 && <span className="ix-badge">{newsCount > 9 ? "9+" : newsCount}</span>}
      </button>
      {user && (
        <button onClick={onToggleGloss} className="ix-hbtn" aria-label="Slovarček" aria-pressed={gloss} title={gloss ? "Slovarček je vklopljen (klik za izklop)" : "Slovarček je izklopljen (klik za vklop)"}
          style={{ background: gloss ? "var(--ink)" : "var(--paper2)", border: "1px solid var(--line)", borderRadius: 10, width: 36, height: 36, cursor: "pointer", display: "grid", placeItems: "center", color: gloss ? "var(--paper)" : "var(--ink2)" }}>
          <BookOpen size={17} />
        </button>
      )}
      {user && (
        <button onClick={onToggleFormulas} className="ix-hbtn" aria-label="Formule" aria-pressed={formulas} title={formulas ? "Formule so vklopljene (klik za izklop)" : "Formule so izklopljene (klik za vklop)"}
          style={{ background: formulas ? "var(--ink)" : "var(--paper2)", border: "1px solid var(--line)", borderRadius: 10, width: 36, height: 36, cursor: "pointer", display: "grid", placeItems: "center", color: formulas ? "var(--paper)" : "var(--ink2)" }}>
          <Sigma size={17} />
        </button>
      )}
      <button onClick={onToggleTheme} className="ix-hbtn" aria-label="Preklopi temo"
        style={{ background: "var(--paper2)", border: "1px solid var(--line)", borderRadius: 10, width: 36, height: 36, cursor: "pointer", display: "grid", placeItems: "center", color: "var(--ink)" }}>
        {dark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      {user && (
        <button onClick={onSignOut} className="ix-hbtn" aria-label="Odjava" title="Odjava"
          style={{ background: "var(--paper2)", border: "1px solid var(--line)", borderRadius: 10, width: 36, height: 36, cursor: "pointer", display: "grid", placeItems: "center", color: "var(--ink)" }}>
          <LogOut size={17} />
        </button>
      )}
    </header>
  );
}

/* ---- NOVICE »Kaj je novega«: obvestila o novi vsebini (podcasti, novi kvizi ...) iz novice.json; objava: README.md, razdelek Novice.
   Prebrano po uporabniku: lokalno (NEWS_KEY, tudi za goste) in na računu (user_metadata.news_read, samo id-ji novic, ki še obstajajo).
   Ob prijavi se oboje združi (unija, nikoli ne zmanjšamo). Odprtje strani novic označi vse kot prebrane.
   Značka šteje neprebrane novice zadnjih NEWS_FRESH_DAYS dni za izbrani letnik (novica brez year velja za vse), zato nov račun ne dobi kupa starih. ---- */
const NEWS_KEY = "indeks.news.v1";
const NEWS_FRESH_DAYS = 30;
const NEWS_IDS = new Set(NEWS.map((n) => n.id));
const newsReadLocal = () => new Set(((store.get(NEWS_KEY, {}) || {}).read || []).filter((id) => NEWS_IDS.has(id)));
const newsTime = (n) => new Date(n.date + "T12:00:00").getTime();
const newsRelevant = (n, year) => (!n.year || n.year === year) && Date.now() - newsTime(n) < NEWS_FRESH_DAYS * 864e5;
const fmtNewsDate = (d) => { const x = new Date(d + "T12:00:00"); return x.getDate() + ". " + (x.getMonth() + 1) + ". " + x.getFullYear(); };
const newsOwn = (id) => (FACULTY.id === "ef" ? !/^fs-/.test(id) : String(id).indexOf(FACULTY.id + "-") === 0);
let NEWS_CLOUD_OTHER = [];   // prebrane novice drugih fakultet na računu: ob zapisu ostanejo
function pushNewsRead(ids) { supabase.auth.updateUser({ data: { news_read: [...ids, ...NEWS_CLOUD_OTHER] } }).then(({ error }) => { if (error) console.warn("indeks novice: " + error.message); }); }
function useNews(userId, year) {
  const [read, setRead] = useState(newsReadLocal);
  useEffect(() => {
    if (!userId) return;
    let off = false;
    supabase.auth.getUser().then(({ data }) => {
      if (off || !data || !data.user) return;
      const raw = (data.user.user_metadata || {}).news_read || [];
      NEWS_CLOUD_OTHER = raw.filter((id) => !newsOwn(id));
      const cloud = raw.filter((id) => NEWS_IDS.has(id));
      const local = newsReadLocal();
      const all = new Set([...local, ...cloud]);
      store.set(NEWS_KEY, { read: [...all] }); setRead(all);
      if ([...local].some((id) => cloud.indexOf(id) < 0)) pushNewsRead(all);
    }).catch(() => {});
    return () => { off = true; };
  }, [userId]);
  const markAll = useCallback(() => {
    if (NEWS.every((n) => newsReadLocal().has(n.id))) return;
    const all = new Set(NEWS.map((n) => n.id));
    store.set(NEWS_KEY, { read: [...all] }); setRead(all);
    if (userId) pushNewsRead(all);
  }, [userId]);
  const unread = NEWS.filter((n) => !read.has(n.id) && newsRelevant(n, year));
  return { read, unread, markAll };
}
function openNewsLink(l, go) {
  if (l.open) { const all = store.get(FOLD_KEY, {}); all[l.open] = true; store.set(FOLD_KEY, all); FOLD_FOCUS = l.open; }
  go(hashToRoute(l.to));
}
function NewsView({ go, news }) {
  const [fresh] = useState(() => new Set(NEWS.filter((n) => !news.read.has(n.id)).map((n) => n.id)));   // »novo« ostane vidno, dokler si na strani
  useEffect(() => { news.markAll(); }, [news.markAll]); // eslint-disable-line
  useEffect(() => { document.title = "Kaj je novega · indeks."; return () => { document.title = "indeks."; }; }, []);
  return (
    <div className="ix-fade">
      <div style={{ marginBottom: 20 }}>
        <span className="ix-chip">Novice</span>
        <h1 className="ix-serif" style={{ fontSize: 30, fontWeight: 900, margin: "3px 0 0", letterSpacing: "-.02em" }}>Kaj je novega</h1>
        <p style={{ color: "var(--ink2)", margin: "8px 0 0", fontSize: 14.5 }}>Nova vsebina v indeks.: podcasti, kvizi in zapiski.</p>
      </div>
      {NEWS.length === 0 ? <Empty text="Ni novic" /> : (
        <div style={{ display: "grid", gap: 12 }}>
          {NEWS.map((n) => {
            const isNew = fresh.has(n.id);
            return (
              <article key={n.id} className="ix-card" style={{ padding: "15px 17px", borderLeft: "3px solid " + (isNew ? "var(--terra)" : "var(--line)") }}>
                <div className="ix-chip" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span>{fmtNewsDate(n.date)}</span>
                  {n.year && <span>· {n.year}. letnik</span>}
                  {isNew && <span style={{ background: "var(--terra)", color: "#fff", borderRadius: 999, padding: "1px 8px", fontWeight: 700 }}>Novo</span>}
                </div>
                <h2 className="ix-serif" style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.2, margin: "6px 0 6px" }}>{n.title}</h2>
                <div style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--ink)" }}>{n.text}</div>
                {n.links.length > 0 && (
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 11 }}>
                    {n.links.map((l) => (
                      <button key={l.to + (l.open || "")} className="ix-pill" onClick={() => openNewsLink(l, go)} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        {l.open === "audio" && <Headphones size={13} />}{l.label}<ChevronRight size={13} />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
/* Kartica na domači strani, ko so za ta letnik neprebrane novice (poleg značke na zvončku v glavi). */
function NewsBanner({ news, go }) {
  const top = news && news.unread[0];
  if (!top) return null;
  const more = news.unread.length - 1;
  return (
    <button className="ix-card ix-fade" onClick={() => go({ view: "news" })}
      style={{ width: "100%", textAlign: "left", padding: "13px 16px", marginBottom: 18, cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--terra)" }}>
      <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--terra)", display: "grid", placeItems: "center", flexShrink: 0 }}><Bell size={16} color="#fff" /></span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span className="ix-chip" style={{ color: "var(--terra)", display: "block" }}>Kaj je novega · {fmtNewsDate(top.date)}{more > 0 ? " · še " + slPl(more, ["novica", "novici", "novice", "novic"]) : ""}</span>
        <span style={{ display: "block", fontWeight: 600, fontSize: 15, marginTop: 2 }}>{top.title}</span>
      </span>
      <ChevronRight size={18} color="var(--ink2)" />
    </button>
  );
}

function YearSwitch({ year, setYear }) {
  return (
    <div className="ix-seg" role="group" aria-label="Letnik">
      {YEARS.map((y) => (
        <button key={y} aria-pressed={y === year} onClick={() => setYear(y)}>{y}. letnik</button>
      ))}
    </div>
  );
}

function Home({ go, stats, year, setYear, comm, userId, news }) {
  const [, bumpSmer] = useState(0);
  const agg = aggregate(stats, year);
  const sems = yearSems(year);
  return (
    <div>
      <div className="ix-fade" style={{ marginBottom: 30 }}>
        <h1 className="ix-serif" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.04, letterSpacing: "-.025em", margin: 0 }}>
          Izberi predmet,<br /><span style={{ color: "var(--terra)" }}>razdeljeno na kolokvije.</span>
        </h1>
        <p style={{ color: "var(--ink2)", marginTop: 12, fontSize: 15, maxWidth: 540 }}>
          Predmet → kolokvij → znotraj njega zapiski, kvizi in kartice, lepo ločeno.
        </p>
      </div>

      {YEARS.length > 1 && <div className="ix-fade" style={{ marginBottom: 22 }}><YearSwitch year={year} setYear={setYear} /></div>}
      {(SMER_WITH_DATA.length > 1 || (FACULTY.smerHard && SMER_WITH_DATA.length > 0 && SMER_WITH_DATA.indexOf(mySmer()) < 0)) && (
        <div className="ix-fade" style={{ marginBottom: 22, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {SMER_WITH_DATA.indexOf(mySmer()) < 0 && <span style={{ fontSize: 14, color: "var(--ink2)", flexBasis: "100%" }}>Za program <b style={{ color: "var(--ink)" }}>{FACULTY.smerLabels[mySmer()] || mySmer()}</b> še ni vsebine. Izberi program z vsebino:</span>}
          <span className="ix-chip">Program:</span>
          {SMER_WITH_DATA.map((k) => <button key={k} className={"ix-pill" + (mySmer() === k ? " on" : "")} aria-pressed={mySmer() === k} onClick={() => { store.set("indeks.smer", k.toUpperCase()); bumpSmer((x) => x + 1); }}>{FACULTY.smerLabels[k] || k}</button>)}
        </div>
      )}

      {!mySmer() && DATA.some((s) => s.year === year && s.subjects.some((su) => su.smer)) && (
        <section className="ix-card ix-fade" style={{ padding: "14px 18px", marginBottom: 18, borderLeft: "3px solid var(--terra)", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 260px", fontSize: 14, color: "var(--ink2)" }}>
            <b style={{ color: "var(--ink)" }}>Izberi smer.</b> Nekateri predmeti so samo za poslovno ali samo za ekonomsko smer. Ko v profilu nastaviš smer, vidiš le svoje predmete.
          </div>
          <button className="ix-pill" onClick={() => go({ view: "profile" })}>Nastavi smer v profilu</button>
        </section>
      )}

      <NewsBanner news={news} year={year} go={go} />
      <NextUp sems={sems} stats={stats} comm={comm} go={go} userId={userId} />
      <OverallBanner agg={agg} comm={comm} year={year} onOpen={() => go({ view: "allstats" })} />

      {sems.map((sem, si) => (
        <section key={sem.id} className="ix-fade" style={{ marginBottom: 34, animationDelay: `${si * 80}ms` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
            <h2 className="ix-serif" style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>{sem.name}</h2>
            <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
            <span className="ix-chip">{sem.subjects.length} predmetov</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 12 }}>
            {sem.subjects.map((subj) => {
              const total = subjQ(subj);
              const cards = subjCards(subj);
              const t = TIER[subj.tier];
              return (
                <button key={subj.id} className="ix-card" onClick={() => go({ view: "subject", sem: sem.id, subj: subj.id })}
                  style={{ textAlign: "left", padding: 16, cursor: "pointer", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 8 }}>
                    <span className="ix-tier" style={{ background: t.bg, color: t.fg }}>{t.label}</span>
                    <BookOpen size={17} color="var(--ink2)" />
                  </div>
                  <div className="ix-serif" style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.2, minHeight: 41 }}>{subj.name}</div>
                  <div className="ix-chip" style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <Layers size={13} /> {subj.parts.length} delov
                    {total > 0 && <span style={{ color: "var(--terra)" }}>· {total} vprašanj</span>}
                    {cards > 0 && <span style={{ color: "var(--ink)" }}>· {cards} kartic</span>}
                    {subjHasNotes(subj) && <span style={{ color: "var(--teal)" }}>· zapiski</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ---- PREDMET: seznam kolokvijev/izpita ---- */
function SubjectView({ route, stats, go, comm, userId }) {
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  const groups = [
    { type: "kolokvij", label: "Kolokviji", parts: subj.parts.filter((p) => p.type === "kolokvij") },
    { type: "izpit", label: "Izpit", parts: subj.parts.filter((p) => p.type === "izpit") },
  ];

  return (
    <div className="ix-fade">
      <button onClick={() => go({ view: "home" })} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 16 }}>
        <ChevronLeft size={15} /> Vsi predmeti
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <span className="ix-tier" style={{ width: 40, height: 40, fontSize: 16, background: TIER[subj.tier].bg, color: TIER[subj.tier].fg }}>{subj.tier}</span>
        <div style={{ flex: 1 }}>
          <h1 className="ix-serif" style={{ fontSize: 26, fontWeight: 900, margin: 0, lineHeight: 1.08, letterSpacing: "-.02em" }}>{subj.name}</h1>
          <span className="ix-chip">{sem.year}. letnik · {sem.name}</span>
        </div>
      </div>

      <SubjectStats sem={sem} subj={subj} stats={stats} comm={comm} userId={userId} compact />

      {groups.map((g) => g.parts.length > 0 && (
        <div key={g.type} style={{ marginBottom: 22 }}>
          <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 12 }}>{g.label}</div>
          <div style={{ display: "grid", gap: 10 }}>
            {g.parts.map((p) => {
              const nq = partQ(p), nc = partCards(p), empty = partEmpty(p);
              return (
                <button key={p.id} className="ix-card" disabled={empty}
                  onClick={() => !empty && go({ view: "part", sem: sem.id, subj: subj.id, part: p.id })}
                  style={{ textAlign: "left", padding: "16px 17px", cursor: empty ? "default" : "pointer", opacity: empty ? 0.55 : 1, display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 38, height: 38, borderRadius: 11, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    {empty ? <Lock size={17} color="var(--ink2)" /> : <Layers size={17} color="var(--terra)" />}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="ix-serif" style={{ fontWeight: 600, fontSize: 17 }}>{p.name}</div>
                    <div className="ix-chip" style={{ marginTop: 3, display: "flex", gap: 9, flexWrap: "wrap" }}>
                      {empty ? <span>Še ni vsebine</span> : (<>
                        {p.notes && <span style={{ color: "var(--teal)" }}>Zapiski</span>}
                        {p.decks.length > 0 && <span style={{ color: "var(--terra)" }}>{p.decks.length} kvizov · {nq} vpr.</span>}
                        {(p.flashcards || []).length > 0 && <span>{nc} kartic</span>}
                      </>)}
                    </div>
                  </div>
                  {!empty && <ChevronRight size={18} color="var(--ink2)" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- POSLUŠAJ: globalni predvajalnik (en element Audio za celo app) ----
   Predvajanje teče naprej ob menjavi strani in ob ugasnjenem zaslonu; kontrole so tudi na zaklenjenem zaslonu (Media Session).
   Položaj po epizodi: lokalno (AUDIO_KEY) in na računu (user_metadata.audiopos), zato vsak uporabnik nadaljuje, kjer je končal. */
const fmtClock = (s) => { s = Math.max(0, Math.floor(s || 0)); const m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; };
const slPl = (n, f) => { const m = n % 100; return n + " " + (m === 1 ? f[0] : m === 2 ? f[1] : (m === 3 || m === 4) ? f[2] : f[3]); };
let audioPushTimer = null;
function pushAudioPos(user) {
  if (!user) return;
  if (audioPushTimer) clearTimeout(audioPushTimer);
  audioPushTimer = setTimeout(() => {
    const all = store.get(AUDIO_KEY, {});
    supabase.auth.updateUser({ data: { audiopos: all } }).then(({ error }) => { if (error) console.warn("indeks poslušanje: " + error.message); });
  }, 2000);
}
function saveAudioPos(id, patch, user) { const all = store.get(AUDIO_KEY, {}); all[id] = { ...(all[id] || {}), ...patch, t: Date.now() }; store.set(AUDIO_KEY, all); pushAudioPos(user); }
const SPEEDS = [1, 1.25, 1.5, 2];
const PLAYER = { a: null, ep: null, list: [], ctx: null, user: null, seekTo: 0, lastSave: 0, subs: new Set(), blocked: false };
const playerNotify = () => PLAYER.subs.forEach((f) => f());
function usePlayer() { const [, set] = useState(0); useEffect(() => { const f = () => set((x) => x + 1); PLAYER.subs.add(f); return () => { PLAYER.subs.delete(f); }; }, []); return PLAYER; }
const playerSpeed = () => store.get("indeks.audio.speed", 1);
const playerDur = () => { const a = PLAYER.a; return a && a.duration && isFinite(a.duration) ? a.duration : (PLAYER.ep && PLAYER.ep.sec) || 0; };
const playerCur = () => { const a = PLAYER.a; return a ? (a.currentTime || PLAYER.seekTo || 0) : 0; };
const playerPlaying = () => !!(PLAYER.a && PLAYER.ep && !PLAYER.a.paused);
function playerSave(done) { const ep = PLAYER.ep; if (!PLAYER.a || !ep) return; saveAudioPos(ep.id, done ? { pos: 0, dur: playerDur(), done: true } : { pos: playerCur(), dur: playerDur(), done: false }, PLAYER.user); }
function mediaPos() {
  const ms = typeof navigator !== "undefined" && navigator.mediaSession; const a = PLAYER.a;
  if (!ms || !ms.setPositionState || !a || !a.duration || !isFinite(a.duration)) return;
  try { ms.setPositionState({ duration: a.duration, playbackRate: a.playbackRate || 1, position: Math.min(a.currentTime, a.duration) }); } catch (e) {}
}
function mediaMeta() {
  const ms = typeof navigator !== "undefined" && navigator.mediaSession; const ep = PLAYER.ep; if (!ms || !ep) return;
  try { ms.metadata = new MediaMetadata({ title: ep.n + ". " + ep.title, artist: "indeks." + (PLAYER.ctx && PLAYER.ctx.subjName ? " · " + PLAYER.ctx.subjName : ""), album: (PLAYER.ctx && PLAYER.ctx.partName) || "Poslušaj", artwork: [256, 512, 1024].map((n) => ({ src: new URL("icon/player-" + n + ".png", location.href).href, sizes: n + "x" + n, type: "image/png" })) }); } catch (e) {}
  const h = (k, fn) => { try { ms.setActionHandler(k, fn); } catch (e) {} };
  const i = PLAYER.list.findIndex((e) => e.id === ep.id);
  h("play", () => { if (PLAYER.a) PLAYER.a.play().catch(() => {}); });
  h("pause", () => { if (PLAYER.a) PLAYER.a.pause(); });
  h("seekbackward", (d) => playerSkip(-((d && d.seekOffset) || 15)));
  h("seekforward", (d) => playerSkip((d && d.seekOffset) || 30));
  h("seekto", (d) => { if (d && d.seekTime != null) playerSeek(d.seekTime); });
  h("previoustrack", i > 0 ? () => playerPlay(PLAYER.list[i - 1], PLAYER.list, PLAYER.ctx, true) : null);
  h("nexttrack", i >= 0 && i < PLAYER.list.length - 1 ? () => playerPlay(PLAYER.list[i + 1], PLAYER.list, PLAYER.ctx, true) : null);
}
function playerEl() {
  if (PLAYER.a) return PLAYER.a;
  const a = new Audio(); a.preload = "metadata";
  a.addEventListener("timeupdate", () => { if (Date.now() - PLAYER.lastSave > 5000) { PLAYER.lastSave = Date.now(); playerSave(false); mediaPos(); } playerNotify(); });
  a.addEventListener("loadedmetadata", () => { if (PLAYER.seekTo) { try { a.currentTime = PLAYER.seekTo; } catch (e) {} } PLAYER.seekTo = 0; mediaPos(); playerNotify(); });
  a.addEventListener("play", () => { if (navigator.mediaSession) navigator.mediaSession.playbackState = "playing"; playerNotify(); });
  a.addEventListener("pause", () => { if (navigator.mediaSession) navigator.mediaSession.playbackState = "paused"; if (!a.ended) playerSave(false); playerNotify(); });
  a.addEventListener("ended", () => {
    playerSave(true);
    const i = PLAYER.list.findIndex((e) => PLAYER.ep && e.id === PLAYER.ep.id); const nx = i >= 0 ? PLAYER.list[i + 1] : null;
    if (nx) playerPlay(nx, PLAYER.list, PLAYER.ctx, true); else playerNotify();     // samodejno naprej na naslednjo epizodo
  });
  window.addEventListener("pagehide", () => playerSave(false));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && PLAYER.ep) playerSave(false); });
  PLAYER.a = a; return a;
}
function playerPlay(ep, list, ctx, fromStart) {
  if (PLAYER.blocked) return;   // med rankedom in dvobojem podcasti niso dovoljeni
  const a = playerEl();
  if (!PLAYER.ep || PLAYER.ep.id !== ep.id) {
    if (PLAYER.ep && !a.paused) playerSave(false);
    const sv = store.get(AUDIO_KEY, {})[ep.id];
    PLAYER.seekTo = !fromStart && sv && !sv.done && sv.pos > 3 ? sv.pos : 0;
    PLAYER.ep = ep; PLAYER.list = list || [ep]; if (ctx) PLAYER.ctx = ctx;
    a.src = ep.file; a.load(); mediaMeta();
  }
  a.defaultPlaybackRate = playerSpeed(); a.playbackRate = playerSpeed();
  const p = a.play(); playerNotify();
  return p && p.catch ? p.catch(() => playerNotify()) : p;
}
function playerToggle() { const a = PLAYER.a; if (!a || !PLAYER.ep || PLAYER.blocked) return; if (a.paused) a.play().catch(() => {}); else a.pause(); }
function playerSeek(t) { const a = PLAYER.a; if (!a || !PLAYER.ep) return; const d = playerDur(); const v = Math.max(0, d ? Math.min(d - 1, t) : t); if (a.readyState >= 1) a.currentTime = v; else PLAYER.seekTo = v; playerSave(false); mediaPos(); playerNotify(); }
function playerSkip(d) { playerSeek(playerCur() + d); }
function playerCycleSpeed() { const sp = playerSpeed(); const n = SPEEDS[(SPEEDS.indexOf(sp) + 1) % SPEEDS.length]; store.set("indeks.audio.speed", n); if (PLAYER.a) { PLAYER.a.defaultPlaybackRate = n; PLAYER.a.playbackRate = n; } mediaPos(); playerNotify(); }
function playerClose() { const a = PLAYER.a; if (a) { if (!a.paused) a.pause(); playerSave(false); a.removeAttribute("src"); a.load(); } PLAYER.ep = null; if (navigator.mediaSession) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = "none"; } playerNotify(); }

function AudioList({ eps, user, ctx }) {
  usePlayer();
  const [, bump] = useState(0);
  useEffect(() => { PLAYER.user = user || null; }, [user && user.id]); // eslint-disable-line
  useEffect(() => {
    if (!user) return;
    let c = false;
    supabase.auth.getUser().then(({ data }) => {
      if (c) return;
      const cloud = data && data.user && data.user.user_metadata && data.user.user_metadata.audiopos; if (!cloud) return;
      store.set(AUDIO_KEY, mergeReadPos(store.get(AUDIO_KEY, {}), cloud)); bump((x) => x + 1);
    }).catch(() => {});
    return () => { c = true; };
  }, [user && user.id]); // eslint-disable-line
  const saved = store.get(AUDIO_KEY, {});
  const here = PLAYER.ep && eps.some((e) => e.id === PLAYER.ep.id);
  const resume = eps.map((e) => ({ e, s: saved[e.id] })).filter((x) => x.s && !x.s.done && x.s.pos > 3).sort((a, b) => (b.s.t || 0) - (a.s.t || 0))[0];
  return (
    <div style={{ display: "grid", gap: 9, gridTemplateColumns: "minmax(0, 1fr)" }}>
      {resume && !here && (
        <button className="ix-card ix-fade" onClick={() => playerPlay(resume.e, eps, ctx)} style={{ textAlign: "left", padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)" }}>
          <Play size={18} />
          <span style={{ flex: 1, minWidth: 0 }}><b>Nadaljuj, kjer si ostal</b><span style={{ display: "block", fontSize: 12.5, opacity: .9 }}>{resume.e.n}. {resume.e.title} · od {fmtClock(resume.s.pos)}</span></span>
        </button>
      )}
      {eps.map((ep) => <AudioEp key={ep.id} ep={ep} saved={saved[ep.id]} eps={eps} ctx={ctx} />)}
    </div>
  );
}
function AudioEp({ ep, saved, eps, ctx }) {
  const isCur = !!(PLAYER.ep && PLAYER.ep.id === ep.id);
  const playing = isCur && playerPlaying();
  const dur = isCur ? playerDur() : (saved && saved.dur) || ep.sec || 0;
  const cur = isCur ? playerCur() : (saved && !saved.done ? saved.pos || 0 : 0);
  const done = !isCur && saved && saved.done;
  const pct = dur ? Math.min(100, (cur / dur) * 100) : 0;
  const speed = playerSpeed();
  return (
    <div className="ix-card ix-aep" style={{ padding: "13px 16px", minWidth: 0, borderLeft: "3px solid " + (done ? "var(--teal)" : "var(--terra)") }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <button onClick={() => (isCur ? playerToggle() : playerPlay(ep, eps, ctx))} aria-label={playing ? "Premor" : "Predvajaj"} className="ix-playbtn" style={{ background: playing ? "var(--ink)" : "var(--terra)" }}>
          {playing ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14.5, lineHeight: 1.3 }}>{ep.n}. {ep.title}</div>
          <div className="ix-chip" style={{ marginTop: 2, whiteSpace: "normal" }}>{ep.sub} · {fmtClock(dur)}{done ? " · poslušano" : !isCur && cur > 0 ? " · nadaljuj od " + fmtClock(cur) : ""}</div>
        </div>
        {isCur && <button onClick={playerCycleSpeed} className="ix-pill" title="Hitrost predvajanja" style={{ flexShrink: 0, minWidth: 48, justifyContent: "center" }}>{String(speed).replace(".", ",")}×</button>}
      </div>
      {isCur ? (
        <div className="ix-fade ix-actl">
          <div className="ix-actl-bar">
            <span style={{ fontSize: 12, color: "var(--ink2)", minWidth: 36, textAlign: "right", flexShrink: 0 }}>{fmtClock(cur)}</span>
            <input type="range" min={0} max={Math.max(1, Math.floor(dur))} value={Math.floor(cur)} onChange={(e) => playerSeek(+e.target.value)} aria-label="Položaj" style={{ flex: "1 1 80px", minWidth: 0, width: "100%", accentColor: "var(--terra)" }} />
            <span style={{ fontSize: 12, color: "var(--ink2)", minWidth: 36, flexShrink: 0 }}>{fmtClock(dur)}</span>
          </div>
          <div className="ix-actl-btns">
            <button onClick={() => playerSkip(-15)} className="ix-pill">−15 s</button>
            <button onClick={() => playerSkip(30)} className="ix-pill">+30 s</button>
          </div>
        </div>
      ) : cur > 0 && !done && <div style={{ height: 3, background: "var(--line)", borderRadius: 2, marginTop: 10, overflow: "hidden" }}><div style={{ width: pct + "%", height: "100%", background: "var(--terra)" }} /></div>}
    </div>
  );
}
/* Bližnjice predvajalnika (ko je odprt): ← nazaj 15 s, → naprej 30 s (kot gumba), presledek predvaja/ustavi.
   Ne sproži se med tipkanjem (vnosna polja, contenteditable), z modifikatorji, ob odprtem dialogu, na strani kartic
   (tam presledek obrne kartico, ← → oceni) in ko je tipko že obdelal kdo drug (defaultPrevented).
   Presledek na fokusiranem gumbu ali povezavi ostane gumbu (brez dvojnega dejanja). Vrne "back" | "fwd" | "toggle" | null. */
function playerKeyAction(e, view, hasDialog) {
  if (!e || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return null;
  if (hasDialog || view === "cards") return null;
  const t = e.target, tag = t && t.tagName ? String(t.tagName).toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return null;
  if (e.key === "ArrowLeft") return "back";
  if (e.key === "ArrowRight") return "fwd";
  if (e.key === " " || e.key === "Spacebar") {
    if (e.repeat) return null;
    const role = t && t.getAttribute ? t.getAttribute("role") : null;
    if (tag === "BUTTON" || tag === "A" || tag === "SUMMARY" || role === "button" || role === "link" || role === "checkbox" || role === "tab") return null;
    return "toggle";
  }
  return null;
}
/* Mini predvajalnik na dnu zaslona: viden na vseh straneh, dokler poslušaš.
   block = ranked ali dvoboj: predvajanje se ustavi (položaj ostane shranjen), predvajalnik se skrije,
   gumbi na slušalkah in zaklenjenem zaslonu pa ga ne morejo znova zagnati. */
function MiniPlayer({ go, block, view }) {
  usePlayer();
  const ep = PLAYER.ep;
  const viewRef = useRef(view); viewRef.current = view;
  useEffect(() => {
    if (!ep || block) return;
    const onKey = (e) => {
      const a = playerKeyAction(e, viewRef.current, !!document.querySelector('[role="dialog"]'));
      if (!a) return;
      e.preventDefault();
      if (a === "toggle") playerToggle(); else playerSkip(a === "back" ? -15 : 30);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [!!ep, block]); // eslint-disable-line
  useEffect(() => {
    PLAYER.blocked = !!block;
    if (!block) return;
    if (PLAYER.ep) playerClose();
    const ms = typeof navigator !== "undefined" && navigator.mediaSession;
    if (ms) ["play", "pause", "seekbackward", "seekforward", "seekto", "previoustrack", "nexttrack"].forEach((k) => { try { ms.setActionHandler(k, null); } catch (e) {} });
  }, [block]);
  useEffect(() => { const r = document.querySelector(".ix-root"); if (r) r.classList.toggle("has-player", !!ep); }, [ep && ep.id]); // eslint-disable-line
  if (!ep || block) return null;
  const playing = playerPlaying(), dur = playerDur(), cur = playerCur(), c = PLAYER.ctx;
  return (
    <div className="ix-player" role="region" aria-label="Predvajalnik">
      <div className="ix-pbar" style={{ width: (dur ? Math.min(100, (cur / dur) * 100) : 0) + "%" }} />
      <button onClick={playerToggle} aria-label={playing ? "Premor" : "Predvajaj"} aria-keyshortcuts="Space" title={(playing ? "Premor" : "Predvajaj") + " (presledek)"} className="ix-playbtn" style={{ width: 38, height: 38, background: playing ? "var(--ink)" : "var(--terra)" }}>
        {playing ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
      </button>
      <button className="ix-ptitle" onClick={() => c && go({ view: "part", sem: c.sem, subj: c.subj, part: c.part })} title="Odpri epizode">
        <span className="t">{ep.n}. {ep.title}</span>
        <span className="s">{fmtClock(cur)} / {fmtClock(dur)}{c && c.subjName ? " · " + c.subjName : ""}</span>
      </button>
      <button onClick={() => playerSkip(-15)} className="ix-pill ix-pskip" aria-label="Nazaj 15 sekund" aria-keyshortcuts="ArrowLeft" title="Nazaj 15 s (←)">−15</button>
      <button onClick={() => playerSkip(30)} className="ix-pill ix-pskip" aria-label="Naprej 30 sekund" aria-keyshortcuts="ArrowRight" title="Naprej 30 s (→)">+30</button>
      {view !== "cards" && <span className="ix-phint" aria-hidden="true">← → premik · presledek pavza</span>}
      <button onClick={playerCycleSpeed} className="ix-pill" title="Hitrost predvajanja" style={{ minWidth: 44, justifyContent: "center" }}>{String(playerSpeed()).replace(".", ",")}×</button>
      <button onClick={playerClose} aria-label="Zapri predvajalnik" className="ix-pclose"><X size={16} /></button>
    </div>
  );
}

/* Zložljiv razdelek na strani kolokvija (Poslušaj, Kvizi, Računske, Flashcardi); stanje se zapomni po vrsti razdelka. */
const FOLD_KEY = "indeks.fold.v1";
let FOLD_FOCUS = null;   // razdelek, na katerega skoči povezava iz novice (npr. Poslušaj); prebere ga Fold ob odprtju strani
function Fold({ id, icon, title, color, meta, last, children }) {
  const [open, setOpen] = useState(() => !!store.get(FOLD_KEY, {})[id]);
  const boxRef = useRef(null);
  useEffect(() => {
    if (FOLD_FOCUS !== id) return;
    FOLD_FOCUS = null;
    const t = setTimeout(() => { if (boxRef.current) boxRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); }, 120);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line
  const toggle = () => setOpen((o) => { const n = !o; const all = store.get(FOLD_KEY, {}); all[id] = n; store.set(FOLD_KEY, all); return n; });
  return (
    <div ref={boxRef} style={{ marginBottom: last ? 8 : 12, scrollMarginTop: 16 }}>
      <button className="ix-foldhead" onClick={toggle} aria-expanded={open}>
        <span className="ix-sec" style={{ color, marginBottom: 0 }}>{icon} {title}</span>
        {meta && <span className="ix-chip ix-foldmeta">{meta}</span>}
        <ChevronDown size={17} className={"ix-foldchev" + (open ? " on" : "")} />
      </button>
      <div className={"ix-fold" + (open ? " on" : "")}><div className="ix-foldin"><div style={{ padding: "12px 0 6px" }}>{children}</div></div></div>
    </div>
  );
}

/* ---- KOLOKVIJ: ločene sekcije Zapiski / Kvizi / Flashcardi ---- */
function PartView({ route, stats, go, soc, user }) {
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  const part = subj.parts.find((p) => p.id === route.part);
  const [duelPick, setDuelPick] = useState(false);
  const cards = part.flashcards || [];
  const theoryDecks = part.decks.filter((d) => !d.calc);
  const calcDecks = part.decks.filter((d) => d.calc);
  const backToSubject = () => go({ view: "subject", sem: sem.id, subj: subj.id });

  return (
    <div className="ix-fade">
      <button onClick={backToSubject} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
        <ChevronLeft size={15} /> {subj.name}
      </button>

      <div style={{ marginBottom: 22 }}>
        <span className="ix-chip">{subj.name}</span>
        <h1 className="ix-serif" style={{ fontSize: 27, fontWeight: 900, margin: "3px 0 0", letterSpacing: "-.02em" }}>{part.name}</h1>
      </div>

      {/* RANKED */}
      {rankedPool(part).length >= RANKED_N && (() => {
        const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/__ranked`);
        return (
          <div style={{ marginBottom: 22 }}>
            <div className="ix-sec" style={{ color: "var(--teal)" }}><Trophy size={14} /> Ranked</div>
            <button className="ix-card" onClick={() => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: "__ranked" })}
              style={{ width: "100%", textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--teal)" }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--teal)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                <Trophy size={16} color="#fff" />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Ranked · {part.name}</div>
                <div className="ix-chip" style={{ marginTop: 2 }}>{RANKED_N} naključnih iz vseh kvizov · {fmtTime(RANKED_SECONDS)} · lestvica{ds && <span style={{ color: "var(--teal)" }}> · rešenih {ds.n}, povprečje {ds.avg}%</span>}</div>
              </div>
              <ChevronRight size={18} color="var(--ink2)" />
            </button>
            <button onClick={() => setDuelPick(true)} className="ix-card" style={{ width: "100%", textAlign: "left", padding: "11px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--terra)", marginTop: 9 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--terra)", display: "grid", placeItems: "center", flexShrink: 0 }}><Swords size={16} color="#fff" /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Izzovi prijatelje · duel, trio, četverka</div>
                <div className="ix-chip" style={{ marginTop: 2 }}>ista vprašanja za vse · hkrati · {BATTLE_ON ? "klasika ali bitka z liki" : BASIC_ON ? "klasika ali bitka" : "točke za pravilne in hitre odgovore"}</div>
              </div>
              <ChevronRight size={18} color="var(--ink2)" />
            </button>
            {duelPick && <NewMatch soc={soc} presetLoc={{ sem, subj, part }} go={go} onClose={() => setDuelPick(false)} onPick={(id) => { setDuelPick(false); go({ view: "duel", id }); }} />}
          </div>
        );
      })()}

      {/* ZAPISKI */}
      <div style={{ marginBottom: 22 }}>
        <div className="ix-sec" style={{ color: "var(--terra)" }}><BookOpen size={14} /> Zapiski</div>
        {part.notes ? (
          <button className="ix-card" onClick={() => go({ view: "notes", sem: sem.id, subj: subj.id, part: part.id })}
            style={{ width: "100%", textAlign: "left", padding: "15px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--terra)" }}>
            <FileText size={17} color="var(--terra)" />
            <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 15 }}>Preberi zapiske</div><div className="ix-chip" style={{ marginTop: 2 }}>Teorija za ta kolokvij</div></div>
            <ChevronRight size={18} color="var(--ink2)" />
          </button>
        ) : <Empty text="Ni zapiskov za ta del" />}
      </div>

      {/* POSLUŠAJ: zvočne razlage snovi */}
      {part.audio && part.audio.length > 0 && (
        <Fold id="audio" icon={<Headphones size={14} />} title="Poslušaj" color="var(--terra)" meta={slPl(part.audio.length, ["epizoda", "epizodi", "epizode", "epizod"])}>
          <div style={{ fontSize: 13.5, color: "var(--ink2)", lineHeight: 1.55, marginBottom: 10 }}>Pogovorna razlaga snovi, narejena iz zapiskov. Za avtobus, hojo ali ponavljanje z zaprtimi očmi. Kje si ostal, si app zapomni.</div>
          <AudioList eps={part.audio} user={user} ctx={{ sem: sem.id, subj: subj.id, part: part.id, subjName: subj.name, partName: part.name }} />
        </Fold>
      )}

      {/* KVIZI (teorija) */}
      <Fold id="quiz" icon={<FileText size={14} />} title="Kvizi (teorija)" color="var(--ink)" meta={slPl(theoryDecks.length, ["sklop", "sklopa", "sklopi", "sklopov"])}>
        {theoryDecks.length > 0 ? (
          <div style={{ display: "grid", gap: 9 }}>
            {theoryDecks.length >= 2 && (() => {
              const pool = theoryDecks.reduce((n, d) => n + d.questions.length, 0);
              const mixN = Math.min(20, pool);
              const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/__mix`);
              return (
                <button className="ix-card" onClick={() => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: "__mix" })}
                  style={{ textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--terra)" }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--terra)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Shuffle size={16} color="#fff" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>Mešani kviz</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{mixN} naključnih iz {theoryDecks.length} kvizov · vsakič drugačen{ds && <span style={{ color: "var(--teal)" }}> · najboljši {ds.best}%</span>}</div>
                  </div>
                  <ChevronRight size={18} color="var(--ink2)" />
                </button>
              );
            })()}
            {theoryDecks.map((d) => {
              const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/${d.id}`);
              return (
                <button key={d.id} className="ix-card" onClick={() => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: d.id })}
                  style={{ textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <FileText size={16} color="var(--ink)" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{d.name}</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{d.questions.length} vprašanj{ds && <span style={{ color: "var(--teal)" }}> · najboljši {ds.best}%</span>}</div>
                  </div>
                  <ChevronRight size={18} color="var(--ink2)" />
                </button>
              );
            })}
          </div>
        ) : <Empty text="Ni kvizov za ta del" />}
      </Fold>

      {/* RAČUNSKE NALOGE */}
      {calcDecks.length > 0 && (
        <Fold id="calc" icon={<Calculator size={14} />} title="Računske naloge" color="var(--terra)" meta={slPl(calcDecks.length, ["sklop", "sklopa", "sklopi", "sklopov"])}>
          <div style={{ display: "grid", gap: 9 }}>
            {calcDecks.length >= 2 && (() => {
              const pool = calcDecks.reduce((n, d) => n + d.questions.length, 0);
              const mixN = Math.min(20, pool);
              const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/__mixcalc`);
              return (
                <button className="ix-card" onClick={() => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: "__mixcalc" })}
                  style={{ textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--terra)" }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--terra)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Shuffle size={16} color="#fff" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>Mešane računske naloge</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{mixN} naključnih iz {calcDecks.length} sklopov · vsakič drugačen{ds && <span style={{ color: "var(--teal)" }}> · najboljši {ds.best}%</span>}</div>
                  </div>
                  <ChevronRight size={18} color="var(--ink2)" />
                </button>
              );
            })()}
            {calcDecks.map((d) => {
              const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/${d.id}`);
              return (
                <button key={d.id} className="ix-card" onClick={() => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: d.id })}
                  style={{ textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Calculator size={16} color="var(--terra)" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{d.name}</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{d.questions.length} nalog{ds && <span style={{ color: "var(--teal)" }}> · najboljši {ds.best}%</span>}</div>
                  </div>
                  <ChevronRight size={18} color="var(--ink2)" />
                </button>
              );
            })}
          </div>
        </Fold>
      )}

      {/* FLASHCARDI */}
      <Fold id="cards" icon={<Brain size={14} />} title="Flashcardi" color="var(--teal)" meta={slPl(cards.length, ["komplet", "kompleta", "kompleti", "kompletov"])} last>
        {cards.length > 0 ? (
          <div style={{ display: "grid", gap: 9 }}>
            {cards.map((d) => {
              const ds = deckStats(stats, `${sem.id}/${subj.id}/${part.id}/${d.id}`);
              return (
                <button key={d.id} className="ix-card" onClick={() => go({ view: "cards", sem: sem.id, subj: subj.id, part: part.id, deck: d.id })}
                  style={{ textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Brain size={16} color="var(--teal)" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{d.name}</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{d.cards.length} kartic{ds && <span style={{ color: "var(--teal)" }}> · nazadnje {ds.last}%</span>}</div>
                  </div>
                  <ChevronRight size={18} color="var(--ink2)" />
                </button>
              );
            })}
          </div>
        ) : <Empty text="Ni kartic za ta del" />}
      </Fold>
    </div>
  );
}

function Empty({ text }) {
  return (
    <div className="ix-card" style={{ padding: "12px 15px", opacity: 0.5, display: "flex", alignItems: "center", gap: 10 }}>
      <Lock size={14} color="var(--ink2)" /><span className="ix-chip">{text}</span>
    </div>
  );
}

/* Ranked lestvica: Supabase tabela ranked_results + funkcija ranked_leaderboard (glej supabase/ranked.sql).
   Če SQL še ni zagnan, se prikaže obvestilo; lokalna statistika deluje ne glede na to. */
function Leaderboard({ partKey, userId, partName, bump }) {
  const [rows, setRows] = useState(null);
  const [mine, setMine] = useState(null);
  const [err, setErr] = useState(null);
  const [nick, setNick] = useState("");
  const [nickDraft, setNickDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    (async () => {
      const lb = await supabase.rpc("ranked_leaderboard", { p_part_key: partKey });
      if (cancelled) return;
      if (lb.error) { setErr(lb.error.message); setRows(null); }
      else { setErr(null); setRows(lb.data || []); }
      let me = await supabase.from("ranked_results").select("correct,total,seconds,points,created_at").eq("part_key", partKey).eq("user_id", userId).order("created_at", { ascending: true });
      if (me.error) me = await supabase.from("ranked_results").select("correct,total,seconds,created_at").eq("part_key", partKey).eq("user_id", userId).order("created_at", { ascending: true }); // baza še brez stolpca points
      if (cancelled) return;
      if (!me.error && me.data) {
        const n = me.data.length;
        const rating = Math.max(0, me.data.reduce((s, r) => s + rankedDelta(r.correct, r.total, rankedEstPoints(r)), 0));
        const avg = n ? Math.round(me.data.reduce((s, r) => s + 100 * r.correct / r.total, 0) / n) : 0;
        const best = n ? Math.max(...me.data.map((r) => Math.round(100 * r.correct / r.total))) : 0;
        const avgSec = n ? Math.round(me.data.reduce((s, r) => s + r.seconds, 0) / n) : 0;
        const last = me.data.slice(-10);
        const recentPct = last.length ? Math.round(10 * last.reduce((s, r) => s + 100 * r.correct / r.total, 0) / last.length) / 10 : null;
        const recentSec = last.length ? Math.round(last.reduce((s, r) => s + r.seconds, 0) / last.length) : null;
        setMine({ n, avg, best, avgSec, rating, recentPct, recentSec });
      }
      const pr = await supabase.from("profiles").select("username").eq("id", userId).maybeSingle();
      if (!cancelled && !pr.error && pr.data) { setNick(pr.data.username || ""); setNickDraft(pr.data.username || ""); }
    })();
    return () => { cancelled = true; };
  }, [partKey, userId, bump]);
  const [nickErr, setNickErr] = useState("");
  async function saveNick() {
    setNickErr("");
    setSaving(true);
    const r = await saveUsername(nickDraft);
    setSaving(false);
    if (r.error) { setNickErr(r.error); return; }
    setNick(r.username); setEditing(false);
  }
  const myRank = rows ? rows.findIndex((r) => r.is_me) : -1;
  if (!userId) return null;
  return (
    <div className="ix-card" style={{ padding: 18, marginTop: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
        <div className="ix-serif" style={{ fontWeight: 900, fontSize: 17, display: "flex", alignItems: "center", gap: 8 }}><Trophy size={16} color="var(--teal)" /> Lestvica · {partName}</div>
        <div className="ix-chip">{mine ? (mine.n >= RANKED_MIN_RUNS ? `${myRank >= 0 ? `ti: ${myRank + 1}. mesto · ` : "ti: "}${rankName(mine.rating, mine.recentPct, mine.recentSec)} · ${mine.rating} ELO · zadnjih 10: ${mine.recentPct} %${rankNext(mine.rating, mine.recentPct, mine.recentSec) ? ` (za ${rankNext(mine.rating, mine.recentPct, mine.recentSec)[0]}: ${rankNext(mine.rating, mine.recentPct, mine.recentSec)[1]})` : ""}` : `ti: ${mine.n}/${RANKED_MIN_RUNS} rešenih za uvrstitev${mine.n ? ` · ${mine.rating} ELO` : ""}`) : ""}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap", fontSize: 13, color: "var(--ink2)" }}>
        <span>Na lestvici si prikazan kot <b style={{ color: "var(--ink)" }}>{nick || "skrajšan e-naslov"}</b>{nick ? " (z njim se lahko tudi prijaviš)" : ""}.</span>
        {!editing ? (
          <button onClick={() => setEditing(true)} style={{ background: "none", border: "1px solid var(--line)", borderRadius: 999, padding: "3px 10px", cursor: "pointer", color: "var(--ink)", fontSize: 12.5 }}>{nick ? "Spremeni uporabniško ime" : "Nastavi uporabniško ime"}</button>
        ) : (
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
            <input value={nickDraft} onChange={(e) => setNickDraft(e.target.value)} maxLength={20} placeholder="uporabniško ime (3–20 znakov)"
              onKeyDown={(e) => { if (e.key === "Enter") saveNick(); if (e.key === "Escape") setEditing(false); }}
              style={{ padding: "5px 9px", borderRadius: 8, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", fontSize: 13 }} />
            <button onClick={saveNick} disabled={saving || nickDraft.trim().length < 3} style={{ background: "var(--teal)", color: "#fff", border: "none", borderRadius: 999, padding: "5px 11px", cursor: "pointer", fontSize: 12.5 }}>Shrani</button>
            <button onClick={() => { setEditing(false); setNickErr(""); }} style={{ background: "none", border: "1px solid var(--line)", borderRadius: 999, padding: "5px 11px", cursor: "pointer", color: "var(--ink)", fontSize: 12.5 }}>Prekliči</button>
          </span>
        )}
        {nickErr && <span style={{ color: "var(--terra)", width: "100%" }}>{nickErr}</span>}
      </div>
      {err ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Lestvica še ni vklopljena (v Supabase je treba zagnati <code>supabase/ranked.sql</code> in <code>supabase/ranked-tocke.sql</code>). Tvoji rezultati se vseeno beležijo v statistiko.</div>
      ) : rows == null ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Nalagam lestvico…</div>
      ) : rows.length === 0 ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Še nihče ni rešil {RANKED_MIN_RUNS} ranked testov tega dela. Bodi prvi.</div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13.5 }}>
            <thead><tr style={{ color: "var(--ink2)", fontSize: 12, textAlign: "left" }}>
              <th style={{ padding: "4px 6px" }}>#</th><th style={{ padding: "4px 6px" }}>Ime</th><th style={{ padding: "4px 6px" }}>Naziv</th><th style={{ padding: "4px 6px", textAlign: "right" }}>ELO</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Zadnji</th><th style={{ padding: "4px 6px", textAlign: "right" }} title="Povprečje zadnjih 10 testov">Zadnjih 10</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Povprečje</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Rešenih</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Povpr. čas</th>
            </tr></thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={r.user_id || k} style={{ borderTop: "1px solid var(--line)", background: r.is_me ? "var(--okbg)" : "transparent", fontWeight: r.is_me ? 700 : 400 }}>
                  <td style={{ padding: "6px 6px" }}>{k + 1}</td>
                  <td style={{ padding: "6px 6px" }}>{r.name}{r.is_me ? " (ti)" : ""}</td>
                  <td style={{ padding: "6px 6px" }}>{r.rating != null ? rankName(r.rating, r.recent_pct != null ? +r.recent_pct : null, r.recent_seconds != null ? +r.recent_seconds : null) : "–"}</td>
                  <td style={{ padding: "6px 6px", textAlign: "right" }}>{r.rating != null ? r.rating : "–"}</td>
                  <td style={{ padding: "6px 6px", textAlign: "right", color: r.last_delta < 0 ? "var(--terra)" : "var(--teal)" }}>{r.last_delta != null ? (r.last_delta >= 0 ? "+" : "") + r.last_delta : "–"}</td>
                  <td style={{ padding: "6px 6px", textAlign: "right" }}>{r.recent_pct != null ? Math.round(r.recent_pct) + " %" : "–"}</td>
                  <td style={{ padding: "6px 6px", textAlign: "right" }}>{Math.round(r.avg_pct)} %</td>
                  <td style={{ padding: "6px 6px", textAlign: "right" }}>{r.runs}</td>
                  <td style={{ padding: "6px 6px", textAlign: "right" }}>{fmtTime(r.avg_seconds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function WrongReview({ wrong }) {
  if (!wrong || !wrong.length) return null;
  return (
    <div>
      <div className="ix-chip" style={{ color: "var(--red)", marginBottom: 10 }}>Pregled napak ({wrong.length})</div>
      <div style={{ display: "grid", gap: 10 }}>
        {wrong.map((w, k) => (
          <div key={k} className="ix-card" style={{ padding: 15 }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 15 }}>{tx(w.q)}</div>
            {w.given && <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 8, lineHeight: 1.5, overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: texHtml(w.given) }} />}
            {w.givenFig && !w.fig && <FigView id={w.givenFig} />}
            {w.type === "match" ? (
              <div style={{ display: "grid", gap: 4 }}>
                {w.pairs.map((p, t) => (
                  <div key={t} style={{ fontSize: 13, color: w.mMap[t] === t ? "var(--teal)" : "var(--red)" }}>
                    {p.term} → {w.mMap[t] != null && w.pairs[w.mMap[t]] ? w.pairs[w.mMap[t]].def : "—"}{w.mMap[t] === t ? " ✓" : ` (pravilno: ${p.def})`}
                  </div>
                ))}
              </div>
            ) : w.type === "grid" || w.type === "tree" || w.type === "figfill" ? (
              <div style={{ display: "grid", gap: 4 }}>
                {w._blanks.map((b) => {
                  const pid = w.gMap[b.key]; const placed = pid != null ? ((w._pool.find((x) => x.id === pid) || {}).val) : "—";
                  const ok = placed === b.val; const rc = w.type === "grid" ? b.key.split("-").map(Number) : null;
                  const name = w.type === "grid" ? w.rows[rc[0]].label + " · " + w.cols[rc[1]] : b.name;
                  return (
                    <div key={b.key} style={{ fontSize: 13, color: ok ? "var(--teal)" : "var(--red)" }}>
                      {name}: {placed}{ok ? " ✓" : " (pravilno: " + b.val + ")"}
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <Row icon={<XCircle size={15} color="var(--red)" />} text={tx(w.options[w.picked])} c="var(--red)" />
                <Row icon={<CheckCircle2 size={15} color="var(--teal)" />} text={tx(w.options[w.correct])} c="var(--teal)" />
              </>
            )}
            {w.type !== "match" && w.wrong && w.wrong[w.options[w.picked]] && <div style={{ fontSize: 13, color: "var(--ink2)", marginTop: 6 }}><b style={{ color: "var(--ink)" }}>Zakaj ne ta:</b> {tx(w.wrong[w.options[w.picked]])}</div>}
            {w.fig && <div style={{ marginTop: 8 }}><FigView id={w.fig} /></div>}
            {w.explanation && <div style={{ fontSize: 13.5, color: "var(--ink2)", marginTop: 6, lineHeight: 1.5 }}>{w.htmlExpl ? <span dangerouslySetInnerHTML={{ __html: texHtml(w.explanation) }} /> : tx(w.explanation)}</div>}
            {w.more && <div style={{ fontSize: 13, color: "var(--ink2)", marginTop: 6, paddingTop: 6, borderTop: "1px solid var(--line)", lineHeight: 1.5 }}>{w.htmlExpl ? <span dangerouslySetInnerHTML={{ __html: texHtml(w.more) }} /> : tx(w.more)}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* duel (1v1): ista vprašanja kot nasprotnik (duel.questions), čas po strežniku (duel.left), napredek sporoča DuelView;
   sicer kot ranked (brez razlag/slovarčka). Zaključni zaslon riše DuelView. */
/* Skupna ranked lestvica letnika: vsota rankov vseh delov tega letnika z vsaj RANKED_MIN_RUNS testi (rpc ranked_year_leaderboard, supabase/ranked-tocke.sql). */
function OverallLeaderboard({ userId, year }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState(null);
  const sems = DATA.filter((sm) => sm.year === year).map((sm) => sm.id);
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    supabase.rpc("ranked_year_leaderboard", { p_sems: sems }).then(({ data, error }) => { if (cancelled) return; if (error) { setErr(error.message); setRows(null); } else { setErr(null); setRows(data || []); } });
    return () => { cancelled = true; };
  }, [userId, year]); // eslint-disable-line
  if (!userId) return null;
  const myRank = rows ? rows.findIndex((r) => r.is_me) : -1;
  const me = myRank >= 0 ? rows[myRank] : null;
  const cell = { padding: "6px 6px" }, right = { padding: "6px 6px", textAlign: "right" };
  return (
    <div className="ix-card" style={{ padding: 18, marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
        <div className="ix-serif" style={{ fontWeight: 900, fontSize: 17, display: "flex", alignItems: "center", gap: 8 }}><Trophy size={16} color="var(--teal)" /> Skupna ranked lestvica · {year}. letnik</div>
        <div className="ix-chip">{me ? `ti: ${myRank + 1}. mesto · ${me.rating} ELO · ${me.parts} ${me.parts === 1 ? "del" : me.parts === 2 ? "dela" : "delov"}` : rows ? `ti: še brez dela s ${RANKED_MIN_RUNS} rešenimi testi` : ""}</div>
      </div>
      <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 10 }}>Vsota ELO vseh delov {year}. letnika, v katerih imaš vsaj {RANKED_MIN_RUNS} ranked testov. Več delov in več reševanja pomeni višji ELO.</div>
      {err ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Skupna lestvica še ni vklopljena (v Supabase je treba zagnati <code>supabase/ranked-tocke.sql</code>).</div>
      ) : rows == null ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Nalagam lestvico…</div>
      ) : rows.length === 0 ? (
        <div style={{ fontSize: 13, color: "var(--ink2)" }}>Še nihče nima dela s {RANKED_MIN_RUNS} rešenimi ranked testi. Bodi prvi.</div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13.5 }}>
            <thead><tr style={{ color: "var(--ink2)", fontSize: 12, textAlign: "left" }}>
              <th style={cell}>#</th><th style={cell}>Ime</th><th style={right}>ELO</th><th style={right}>Delov</th><th style={right}>Testov</th>
            </tr></thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={r.user_id || k} style={{ borderTop: "1px solid var(--line)", background: r.is_me ? "var(--okbg)" : "transparent", fontWeight: r.is_me ? 700 : 400 }}>
                  <td style={cell}>{k + 1}</td>
                  <td style={cell}>{r.name}{r.is_me ? " (ti)" : ""}</td>
                  <td style={right}>{r.rating}</td>
                  <td style={right}>{r.parts}</td>
                  <td style={right}>{r.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function QuizView({ route, go, record, userId, duel }) {
  const glossOn = React.useContext(GlossCtx);
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  const part = subj.parts.find((p) => p.id === route.part);
  const ranked = route.deck === "__ranked";
  const exam = ranked || !!duel;
  const duelRef = useRef(duel); duelRef.current = duel;
  const calcMix = route.deck === "__mixcalc";
  const mixed = route.deck === "__mix" || calcMix;
  const mixDecks = calcMix ? part.decks.filter((d) => d.calc) : part.decks.filter((d) => !d.calc);
  const deck = duel ? { id: "__1v1", name: "1v1 · " + part.name } : ranked ? { id: "__ranked", name: "Ranked · " + part.name } : mixed ? { id: route.deck, name: calcMix ? "Mešane računske naloge" : "Mešani kviz" } : part.decks.find((d) => d.id === route.deck);
  const pool = exam ? rankedPool(part) : mixed ? mixDecks.flatMap((d) => d.questions) : deck.questions;
  const mixN = duel ? duel.questions.length : ranked ? Math.min(RANKED_N, pool.length) : mixed ? Math.min(20, pool.length) : pool.length;
  const key = `${sem.id}/${subj.id}/${part.id}/${deck.id}`;
  const backToPart = () => go({ view: "part", sem: sem.id, subj: subj.id, part: part.id });
  const nextDeck = (!duel && !ranked && !mixed && deck) ? (part.decks[part.decks.indexOf(deck) + 1] || null) : null;   // naslednji sklop v istem delu (tipka N)
  const goNext = () => { if (nextDeck) go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck: nextDeck.id }); };

  function buildRun(doShuffle) {
    let base;
    if (duel) base = duel.questions;
    else if (ranked) base = rankedSample(pool, mixN, key);
    else if (mixed) { base = weightedSampleSmart(mixDecks, mixN); bumpMixUse(base); }
    else base = doShuffle ? shuffle(pool) : pool.slice();
    return base.map(processQuestion);
  }

  const [started, setStarted] = useState(!!duel);
  const [shuffleQ, setShuffleQ] = useState(false);
  const [run, setRun] = useState(() => (duel ? buildRun(true) : []));
  const [i, setI] = useState(duel ? Math.min(duel.resumeAnswered || 0, Math.max(0, duel.questions.length - 1)) : 0);
  const [picked, setPicked] = useState(null);
  const [cur, setCur] = useState(null);          // s puščicami označen odgovor (potrdi Enter)
  const [gTarget, setGTarget] = useState(null);   // najprej kliknjeno prazno polje (nato klik odgovora ga zapolni)
  useEffect(() => { setCur(null); }, [i, run, started]);
  const [correctCount, setCorrect] = useState(duel ? (duel.resumeCorrect || 0) : 0);
  const [wrong, setWrong] = useState([]);
  const [done, setDone] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [openGloss, setOpenGloss] = useState({});
  const [figHintQ, setFigHintQ] = useState(null);   // indeks vprašanja, pri katerem je odprt graf kot namig
  const [mSel, setMSel] = useState(null);
  const [mMap, setMMap] = useState({});
  const [gSel, setGSel] = useState(null);
  const [gMap, setGMap] = useState({});
  const [hideOpt, setHideOpt] = useState(null);   // 1v1 plonkec: skrit napačen odgovor
  const [reveal, setReveal] = useState(false);    // 1v1 goljufija: pokazan pravilni odgovor
  const [abBusy, setAbBusy] = useState(false);
  const saved = useRef(false);
  const attemptT = useRef(duel ? Date.now() : null);          // t sprotno zapisanega poskusa (isti t = isti poskus)
  const [left, setLeft] = useState(duel ? duel.left() : RANKED_SECONDS);
  const [lbBump, setLbBump] = useState(0);
  const [lastRun, setLastRun] = useState(null);   // ranked: točke in sprememba ranka pravkar končanega testa
  const qStartT = useRef(Date.now());             // ranked: začetek trenutnega vprašanja (hitrostni bonus)
  const pointsRef = useRef(0);                    // ranked: seštevek točk v tem testu
  const resumeState = !exam ? loadResume()[key] : null;
  const canResume = !!(resumeState && resumeState.run && resumeState.run.length && (resumeState.i > 0 || resumeState.picked != null));

  // Ranked: odštevanje; ob izteku se kviz konča (neodgovorjena vprašanja štejejo kot napačna)
  useEffect(() => {
    if (!exam || !started || done) return;
    const id = duel
      ? setInterval(() => setLeft(duelRef.current.left()), 500)      // 1v1: preostali čas po strežniški uri
      : setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [exam, started, done]); // eslint-disable-line
  useEffect(() => { if (exam && started && !done && left <= 0) finishRun(true); }, [left]); // eslint-disable-line

  // Tipkovnica: 1-6 / A-F izbere odgovor, ↑ ↓ označi, Enter potrdi in naprej, Enter začne, R ponovi.
  // Presledek in ← → kviz ne uporablja (so za predvajalnik podcasta, glej playerKeyAction).
  const kb = useRef({});
  useEffect(() => {
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const t = e.target, tag = t && t.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
      const st = kb.current, k = e.key;
      const isNext = k === "Enter";
      if (!st.started) {
        if (k === "Enter") { e.preventDefault(); st.begin(!!st.mixed); }
        else if (!st.mixed && (k === "m" || k === "M")) { e.preventDefault(); st.begin(true); }
        return;
      }
      if (st.done) { if (k === "r" || k === "R") { e.preventDefault(); st.restart(); } else if ((k === "n" || k === "N") && st.goNext) { e.preventDefault(); st.goNext(); } return; }
      const q = st.q; if (!q) return;
      if (!st.answered) {
        if (q.type === "match" || q.type === "grid" || q.type === "tree" || q.type === "figfill") { if (k === "Enter" && st.canSubmit) { e.preventDefault(); st.submit(); } return; }
        if (k === "ArrowDown" || k === "ArrowUp") { e.preventDefault(); st.move(k === "ArrowDown" ? 1 : -1); return; }
        if (k === "Enter" && st.cur != null) { e.preventDefault(); st.choose(st.cur); return; }
        const n = parseInt(k, 10);
        if (n >= 1 && n <= q.options.length) { e.preventDefault(); st.choose(n - 1); return; }
        const li = k.length === 1 ? "abcdef".indexOf(k.toLowerCase()) : -1;
        if (li >= 0 && li < q.options.length) { e.preventDefault(); st.choose(li); }
        return;
      }
      if (isNext) { e.preventDefault(); st.next(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  kb.current = { started, done, mixed, begin, restart, goNext: nextDeck ? goNext : null };

  function reset() { setI(0); setPicked(null); setCorrect(0); setWrong([]); setDone(false); setMoreOpen(false); setOpenGloss({}); setMSel(null); setMMap({}); setGSel(null); setGMap({}); saved.current = false; attemptT.current = Date.now(); setLeft(RANKED_SECONDS); qStartT.current = Date.now(); pointsRef.current = 0; setLastRun(null); }
  function begin(doShuffle) { if (duel) return; setShuffleQ(doShuffle); const r = buildRun(doShuffle); setRun(r); reset(); setStarted(true); if (!exam) saveResume(key, null); }
  function restart() { if (duel) return; setRun(buildRun(shuffleQ)); reset(); if (!exam) saveResume(key, null); }
  function beginFocus() { setRun(weakestSample(pool, Math.min(20, pool.length)).map(processQuestion)); reset(); if (!exam) saveResume(key, null); }
  // Nadaljevanje nedokončanega kviza (shranjeno v tem brskalniku)
  function continueRun() {
    const r = resumeState; if (!r) return;
    let ii = r.i, pk = r.picked;
    const cq = r.run[ii];
    if (pk != null && cq && (cq.type === "match" || cq.type === "grid" || cq.type === "tree" || cq.type === "figfill")) { ii = ii + 1; pk = null; } // ovire z mapami ne obnavljamo - naprej
    setShuffleQ(!!r.shuffleQ); setRun(r.run); setDone(false); setMoreOpen(false); setOpenGloss({}); setMSel(null); setMMap({}); setGSel(null); setGMap({});
    setCorrect(r.correctCount || 0); setWrong(r.wrong || []); saved.current = false; attemptT.current = r.attemptT || Date.now(); setLeft(RANKED_SECONDS);
    if (ii >= r.run.length) { // vse je bilo že odgovorjeno - samo še zaključi in zapiši
      saved.current = true;
      record(key, { t: attemptT.current, u: Date.now(), pct: Math.round(((r.correctCount || 0) / r.run.length) * 100), correct: r.correctCount || 0, answered: r.run.length, total: r.run.length, done: true });
      saveResume(key, null); setI(r.run.length - 1); setPicked(0); setStarted(true); setDone(true); return;
    }
    setI(ii); setPicked(pk); setStarted(true);
  }
  // Sprotni zapis poskusa v statistiko: isti t se ob vsakem odgovoru posodobi (šteje tudi nedokončan kviz)
  function liveRecord(nCorrect, nAnswered, isDone, extra) {
    const total = run.length || 1;
    record(key, { t: attemptT.current, u: Date.now(), pct: Math.round((nCorrect / Math.max(1, nAnswered)) * 100), correct: nCorrect, answered: nAnswered, total, done: !!isDone, ...(extra || {}) });
  }
  function persist(nCorrect, nWrong, ii, pk) {
    if (exam) return;
    saveResume(key, { run, i: ii, picked: pk, correctCount: nCorrect, wrong: nWrong, shuffleQ, attemptT: attemptT.current });
  }

  // UVODNI ZASLON — izbira vrstnega reda
  if (!started) {
    return (
      <div className="ix-fade">
        <button onClick={backToPart} className="ix-chip"
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
          <ChevronLeft size={15} /> {part.name}
        </button>
        {canResume && (
          <button className="ix-card" onClick={continueRun}
            style={{ width: "100%", textAlign: "left", padding: "15px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 13, borderLeft: "3px solid var(--teal)", marginBottom: 12 }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: "var(--teal)", display: "grid", placeItems: "center", flexShrink: 0 }}><RotateCcw size={16} color="#fff" /></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Nadaljuj nedokončan kviz</div>
              <div className="ix-chip" style={{ marginTop: 2 }}>pri vprašanju {Math.min(resumeState.run.length, resumeState.i + 1)} / {resumeState.run.length} · pravilnih {resumeState.correctCount || 0} · odgovori že štejejo v statistiko</div>
            </div>
            <ChevronRight size={18} color="var(--ink2)" />
          </button>
        )}
        <div className="ix-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 6 }}>
            {ranked ? <Trophy size={20} color="var(--teal)" /> : mixed ? <Shuffle size={20} color="var(--terra)" /> : <FileText size={20} color="var(--ink)" />}
            <h2 className="ix-serif" style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>{deck.name}</h2>
          </div>
          {ranked ? (
            <>
              <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 6px" }}>
                <b style={{ color: "var(--ink)" }}>{mixN} naključnih vprašanj</b> iz vseh kvizov tega dela ({pool.length} v naboru), <b style={{ color: "var(--ink)" }}>{fmtTime(RANKED_SECONDS)} časa</b>. {RANKED_FORMULAS.indexOf(subj.id) >= 0 ? "Med reševanjem ni razlag in slovarčka; formule so dovoljene (kot statistični priročnik na izpitu)." : "Med reševanjem ni razlag, slovarčka in formul (kot na izpitu brez pripomočkov)."} Razlage so v pregledu na koncu.
              </p>
              <p style={{ color: "var(--ink2)", fontSize: 13, margin: "0 0 18px" }}>
                Točke: pravilen odgovor <b style={{ color: "var(--ink)" }}>100</b> + do <b style={{ color: "var(--ink)" }}>50</b> za hitrost (v {RANKED_Q_SECONDS} s). ELO: vsak test prinese <b style={{ color: "var(--ink)" }}>20 · (pravilni − {RANKED_N / 2}) + bonus/10</b>, torej pri manj kot polovici pravilnih ELO pade, sicer zraste; ELO dela je vsota vseh tvojih testov in nikoli ne pade pod 0. Nazivi od Bruca do Dekana zahtevajo ELO <b style={{ color: "var(--ink)" }}>in</b> formo v zadnjih 10 testih (Magister ≥ 75 %, Doktor ≥ 85 %, Profesor ≥ 90 % in ≤ 6 min, Dekan ≥ 95 % in ≤ 5 min); če forma pade, pade naziv, ELO ostane. Na lestvico se uvrstiš po <b style={{ color: "var(--ink)" }}>{RANKED_MIN_RUNS} rešenih</b>. Ob izteku časa neodgovorjena vprašanja štejejo kot napačna. Prekinjen test se ne šteje.
              </p>
              <button onClick={() => begin(true)} className="ix-btn" style={{ background: "var(--teal)", color: "#fff", border: "1px solid var(--teal)", padding: "13px 22px", display: "flex", alignItems: "center", gap: 8 }}>
                <Trophy size={17} /> Začni ranked
              </button>
              <div className="ix-kbdhint"><span><kbd className="ix-kbd">Enter</kbd> začni</span></div>
            </>
          ) : mixed ? (
            <>
              <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 18px" }}>
                {mixN} naključnih {calcMix ? "računskih nalog" : "vprašanj"} iz {mixDecks.length} {calcMix ? "sklopov" : "kvizov"} tega dela. Vsakič dobiš drugačen nabor, odgovori so premešani.
              </p>
              <button onClick={() => begin(true)} className="ix-btn" style={{ background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", padding: "13px 22px", display: "flex", alignItems: "center", gap: 8 }}>
                <Shuffle size={17} /> Začni mešani kviz
              </button>
              <div className="ix-kbdhint"><span><kbd className="ix-kbd">Enter</kbd> začni</span></div>
            </>
          ) : (
            <>
              <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 6px" }}>{pool.length} vprašanj. Odgovori (A–D) so vsakič premešani.</p>
              <p style={{ color: "var(--ink2)", fontSize: 13, margin: "0 0 18px" }}>
                <b style={{ color: "var(--ink)" }}>Po vrsti</b> = po zaporedju zapiskov (priporočeno ob prvem ponavljanju z odprtimi zapiski). <b style={{ color: "var(--ink)" }}>Premešano</b> = naključni vrstni red (za kasneje, brez zapiskov).
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button onClick={() => begin(false)} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "13px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={16} /> Začni po vrsti
                </button>
                <button onClick={() => begin(true)} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--ink)", padding: "13px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                  <Shuffle size={16} /> Premešaj vprašanja
                </button>
              </div>
              <div className="ix-kbdhint"><span><kbd className="ix-kbd">Enter</kbd> začni po vrsti</span><span><kbd className="ix-kbd">M</kbd> premešano</span></div>
            </>
          )}
        </div>
        {ranked && <Leaderboard partKey={key} userId={userId} partName={part.name} bump={lbBump} />}
      </div>
    );
  }

  const questions = run;
  const q = questions[i];
  const answered = picked !== null;
  kb.current = { ...kb.current, q, answered, choose, next, cur,
    move: (d) => { if (!q.options) return; const n = q.options.length; let c = cur == null ? (d > 0 ? 0 : n - 1) : (cur + d + n) % n; if (c === hideOpt) c = (c + d + n) % n; setCur(c); },
    canSubmit: q.type === "match" ? Object.keys(mMap).length >= q.pairs.length : (q.type === "grid" || q.type === "tree" || q.type === "figfill") ? Object.keys(gMap).length >= q._blanks.length : false,
    submit: q.type === "match" ? submitMatch : submitGrid };
  const stemLow = (q.q || "").toLowerCase();
  const restLow = ((q.options ? q.options.join(" ") : (q.pairs ? q.pairs.map((p) => p.term + " " + p.def).join(" ") : "")) + " " + (q.explanation || "") + " " + (q.more || "")).toLowerCase();
  const inTxt = (g, t) => (g.b ? new RegExp("\\b" + g.s + "\\b").test(t) : t.includes(g.s));
  const defQ = /\bkaj (pomeni|je|prikazuje|opisuje|označuje|razumemo)\b|\bkako (opredelimo|definiramo)\b|\bopredeli\b|definicij|\bkatere vrste\b|\bkateri tip\b|\bza kaj se uporablja\b/.test(stemLow);
  const gloss = (!glossOn || exam || q.type === "match" || q.type === "grid" || q.type === "tree" || q.type === "figfill") ? [] : GLOSSARY.filter((g) => {
    if (g.subj && (Array.isArray(g.subj) ? g.subj.indexOf(subj.id) < 0 : g.subj !== subj.id)) return false;
    const inRest = inTxt(g, restLow), inStem = inTxt(g, stemLow);
    if (!inRest && !inStem) return false;
    if (defQ && inStem) return false; // skrij termin, po katerem je študent vprašan
    return true;
  }).sort((x, y) => (inTxt(y, stemLow) ? 1 : 0) - (inTxt(x, stemLow) ? 1 : 0)).slice(0, 6);
  const wrongExpl = (!answered || picked === q.correct || !q.wrong) ? null : q.wrong[q.options[picked]];

  async function useAbility() {
    if (!duel || !duel.ability || duel.ability.used || abBusy) return;
    setAbBusy(true);
    const r = await duel.useAbility();
    setAbBusy(false);
    if (r === "cheat" && !answered) setReveal(true);
  }
  function usePlonkec() {
    if (!duel || answered || hideOpt != null || !q.options || q.options.length < 3 || !duel.useHint()) return;
    const wrongIdx = q.options.map((_, k) => k).filter((k) => k !== q.correct);
    setHideOpt(wrongIdx[Math.floor(Math.random() * wrongIdx.length)]);
  }
  function choose(idx) {
    if (answered || idx === hideOpt) return;
    setPicked(idx);
    const ok = idx === q.correct;
    recordQ(q, ok);
    if (ranked) pointsRef.current += rankedQPoints(ok, (Date.now() - qStartT.current) / 1000);
    const nc = correctCount + (ok ? 1 : 0), nw = ok ? wrong : [...wrong, { ...q, picked: idx }];
    setCorrect(nc); setWrong(nw);
    sfx(ok ? "correct" : "wrong");
    if (duel) duel.onAnswer(ok, ok ? null : { ...q, picked: idx });
    if (!exam) { liveRecord(nc, i + 1, false); persist(nc, nw, i, idx); }
  }
  function submitMatch() {
    if (answered) return;
    const allCorrect = q.pairs.every((_, t) => mMap[t] === t);
    setPicked(allCorrect ? 1 : 0);
    recordQ(q, allCorrect);
    if (ranked) pointsRef.current += Math.round(MATCH_MULT * rankedQPoints(allCorrect, (Date.now() - qStartT.current) / 1000));
    const nc = correctCount + (allCorrect ? 1 : 0), nw = allCorrect ? wrong : [...wrong, { ...q, mMap: { ...mMap } }];
    setCorrect(nc); setWrong(nw);
    sfx(allCorrect ? "correct" : "wrong");
    if (duel) duel.onAnswer(allCorrect, allCorrect ? null : { ...q, mMap: { ...mMap } }, MATCH_MULT);
    if (!exam) { liveRecord(nc, i + 1, false); persist(nc, nw, i, allCorrect ? 1 : 0); }
  }
  const poolVal = (pid) => { const p = (q._pool || []).find((x) => x.id === pid); return p ? p.val : null; };
  function commitPlace(key, pid) {
    setGMap((prev) => { const m = { ...prev }; for (const k in m) if (m[k] === pid) delete m[k]; m[key] = pid; return m; });
    setGSel(null); setGTarget(null);
  }
  function placeGrid(key) {
    if (answered) return;
    if (gSel != null) { const pid = gSel; flyTo(document.querySelector('[data-pool="' + pid + '"]'), document.querySelector('[data-slot="' + key + '"]'), () => commitPlace(key, pid)); return; }
    if (gMap[key] != null) { setGMap((prev) => { const m = { ...prev }; delete m[key]; return m; }); setGTarget(null); return; }
    setGTarget((t) => (t === key ? null : key));
  }
  function pickPool(pid) {
    if (answered) return;
    if (gTarget != null) { const key = gTarget; flyTo(document.querySelector('[data-pool="' + pid + '"]'), document.querySelector('[data-slot="' + key + '"]'), () => commitPlace(key, pid)); return; }
    setGSel((v) => (v === pid ? null : pid));
  }
  const poolChips = () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
      {q._pool.filter((p) => !Object.values(gMap).includes(p.id)).map((p) => (
        <button key={p.id} data-pool={p.id} onClick={() => pickPool(p.id)} className="ix-poolchip"
          style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid " + (gSel === p.id ? "var(--terra)" : "var(--line)"), background: gSel === p.id ? "var(--terra)" : "var(--paper)", color: gSel === p.id ? "#fff" : "var(--ink)", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
          {p.val}
        </button>
      ))}
    </div>
  );
  const submitBtn = () => (
    <button onClick={submitGrid} disabled={Object.keys(gMap).length < q._blanks.length} className="ix-btn"
      style={{ background: Object.keys(gMap).length < q._blanks.length ? "var(--line)" : "var(--terra)", color: "#fff", border: "none", padding: "12px 22px", cursor: Object.keys(gMap).length < q._blanks.length ? "default" : "pointer" }}>
      Preveri ({Object.keys(gMap).length}/{q._blanks.length})
    </button>
  );
  function submitGrid() {
    if (answered) return;
    const ok = q._blanks.every((b) => gMap[b.key] != null && poolVal(gMap[b.key]) === b.val);
    setPicked(ok ? 1 : 0);
    recordQ(q, ok);
    const nc = correctCount + (ok ? 1 : 0), nw = ok ? wrong : [...wrong, { ...q, gMap: { ...gMap } }];
    setCorrect(nc); setWrong(nw);
    sfx(ok ? "correct" : "wrong");
    if (duel) duel.onAnswer(ok, ok ? null : { ...q, gMap: { ...gMap } });
    if (!exam) { liveRecord(nc, i + 1, false); persist(nc, nw, i, ok ? 1 : 0); }
  }
  function finishRun(timeout) {
    if (saved.current) return;
    saved.current = true;
    const total = run.length;
    const answeredN = timeout ? i + (picked !== null ? 1 : 0) : total;
    if (duel) { setDone(true); duel.onFinish(); return; }
    if (ranked) {
      const seconds = Math.min(RANKED_SECONDS, RANKED_SECONDS - left);
      const points = pointsRef.current, delta = rankedDelta(correctCount, total, points);
      setLastRun({ points, delta });
      record(key, { t: attemptT.current, u: Date.now(), pct: Math.round((correctCount / total) * 100), correct: correctCount, answered: total, total, done: true, seconds, points, timeout: !!timeout });
      if (userId) {
        supabase.from("ranked_results").insert({ user_id: userId, part_key: key, correct: correctCount, total, seconds, points })
          .then(({ error }) => { if (error) console.warn("indeks ranked: " + error.message); setLbBump((b) => b + 1); });
      }
    } else {
      liveRecord(correctCount, answeredN, true);
      saveResume(key, null);
    }
    setDone(true);
  }
  function next() {
    if (i + 1 >= questions.length) finishRun(false);
    else { setI(i + 1); setPicked(null); setMoreOpen(false); setOpenGloss({}); setMSel(null); setMMap({}); setGSel(null); setGMap({}); setHideOpt(null); setReveal(false); qStartT.current = Date.now(); if (!exam) persist(correctCount, wrong, i + 1, null); }
  }

  if (done && duel) return <div className="ix-card" style={{ padding: 24, textAlign: "center", color: "var(--ink2)", fontSize: 14.5 }}>Shranjujem rezultat…</div>;
  if (done) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const good = pct >= 60;
    const mastery = mixed ? poolMastery(pool) : null;
    const mastered = mastery ? (mastery.everCorrect >= mastery.total) : false;
    return (
      <div className="ix-fade">
        <div className="ix-card" style={{ padding: 26, textAlign: "center", marginBottom: 18 }}>
          <Trophy size={34} color={good ? "var(--teal)" : "var(--terra)"} />
          <div className="ix-serif" style={{ fontSize: 46, fontWeight: 900, margin: "8px 0 2px" }}>{pct}%</div>
          <div className="ix-chip">{correctCount} / {questions.length} pravilnih · {deck.name}{ranked && <span> · čas {fmtTime(Math.min(RANKED_SECONDS, RANKED_SECONDS - left))}{left <= 0 ? " · čas je potekel" : ""}</span>}</div>
          {ranked && lastRun && <div style={{ marginTop: 10, fontSize: 15 }}><b>{lastRun.points} točk</b> · ELO <b style={{ color: lastRun.delta >= 0 ? "var(--teal)" : "var(--terra)" }}>{lastRun.delta >= 0 ? "+" : ""}{lastRun.delta}</b></div>}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
            <button onClick={restart} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "11px 18px", display: "flex", alignItems: "center", gap: 7 }}>
              <RotateCcw size={16} /> Ponovi
            </button>
            {nextDeck && <button onClick={goNext} className="ix-btn" style={{ background: "var(--terra)", color: "var(--paper)", border: "1px solid var(--terra)", padding: "11px 18px", display: "flex", alignItems: "center", gap: 7, maxWidth: "100%" }}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Naprej: {nextDeck.name}</span> <ChevronRight size={16} style={{ flexShrink: 0 }} />
            </button>}
            <button onClick={backToPart} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--ink)", padding: "11px 18px" }}>
              Nazaj na kolokvij
            </button>
          </div>
          <div className="ix-kbdhint" style={{ justifyContent: "center" }}><span><kbd className="ix-kbd">R</kbd> ponovi</span>{nextDeck && <span><kbd className="ix-kbd">N</kbd> naslednji sklop</span>}</div>
        </div>
        {ranked && <Leaderboard partKey={key} userId={userId} partName={part.name} bump={lbBump} />}

        {mastery && mastery.total > 0 && (
          <div className="ix-card" style={{ padding: 18, marginBottom: 18, borderLeft: `3px solid ${mastered ? "var(--teal)" : "var(--terra)"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8, gap: 10 }}>
              <div className="ix-serif" style={{ fontWeight: 900, fontSize: 17 }}>{mastered ? "Bravo, obvladaš! 🎉" : "Napredek pri obvladovanju"}</div>
              <div className="ix-chip">osvojenih {mastery.mastered}/{mastery.total}</div>
            </div>
            <div style={{ height: 8, borderRadius: 6, background: "var(--paper2)", overflow: "hidden", marginBottom: 10 }}>
              <div style={{ height: "100%", width: `${Math.round(100 * mastery.mastered / mastery.total)}%`, background: "var(--teal)", transition: "width .4s" }} />
            </div>
            <div style={{ color: "var(--ink2)", fontSize: 13.5, lineHeight: 1.55, marginBottom: mastery.weak > 0 ? 12 : 0 }}>
              {mastered
                ? (mastery.weak > 0
                    ? `Vsako vprašanje tega dela si vsaj enkrat rešil pravilno — odlično. Še ${mastery.weak} jih ni povsem trdnih; če želiš, jih dorečeš spodaj.`
                    : "Vsa vprašanja tega dela so zanesljivo osvojena. Snov obvladaš. 💪")
                : `Cilj: vsako vprašanje vsaj enkrat pravilno. Najprej ponovi najšibkejša — ko jih osvojiš, izpadejo iz ponavljanja (${mastery.weak} še za vajo).`}
            </div>
            {mastery.weak > 0 && (
              <button onClick={beginFocus} className="ix-btn" style={{ background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", padding: "11px 18px", display: "flex", alignItems: "center", gap: 7 }}>
                <Brain size={16} /> Ponovi vprašanja, ki jih še ne znam ({Math.min(20, mastery.weak)})
              </button>
            )}
          </div>
        )}
        <WrongReview wrong={wrong} />
      </div>
    );
  }

  return (
    <div className="ix-fade">
      <button onClick={duel ? duel.onLeave : backToPart} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14, color: duel ? "var(--red)" : undefined }}>
        {duel ? <><X size={15} /> Predaj match</> : <><ChevronLeft size={15} /> {part.name}</>}
      </button>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span className="ix-chip">{deck.name}</span>
        <span className="ix-chip">{i + 1} / {questions.length}{exam && <span style={{ marginLeft: 8, color: left <= 60 ? "var(--red)" : "var(--teal)", fontVariantNumeric: "tabular-nums" }}>⏱ {fmtTime(left)}</span>}</span>
      </div>
      <div className="ix-bar" style={{ marginBottom: duel ? 12 : 22 }}><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      {duel && <DuelLive live={duel.live} />}

      <h2 className="ix-serif" style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.3, margin: "0 0 20px" }}><StemText text={q.q} /></h2>

      {gloss.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, alignItems: "center" }}>
            <span className="ix-chip" style={{ marginRight: 2 }}>Slovarček:</span>
            {gloss.map((g, k) => (
              <button key={k} onClick={() => setOpenGloss((o) => ({ ...o, [g.t]: !o[g.t] }))}
                style={{ fontSize: 12.5, fontWeight: 600, padding: "4px 10px", borderRadius: 999, cursor: "pointer",
                  border: "1px solid var(--line)", background: openGloss[g.t] ? "var(--terra)" : "var(--paper2)",
                  color: openGloss[g.t] ? "#fff" : "var(--ink2)" }}>
                {g.t}
              </button>
            ))}
          </div>
          {gloss.filter((g) => openGloss[g.t]).map((g, k) => (
            <div key={k} className="ix-card" style={{ padding: "9px 12px", marginTop: 8, fontSize: 13, color: "var(--ink2)" }}>
              <b style={{ color: "var(--ink)" }}>{g.t}:</b> {g.d}
            </div>
          ))}
        </div>
      )}

      {q.hint && (
        <div className="ix-card" style={{ padding: "10px 13px", marginBottom: 16, fontSize: 13, lineHeight: 1.5, color: "var(--ink2)", borderLeft: "3px solid var(--teal)", background: "var(--paper2)" }}>
          <b style={{ color: "var(--ink)" }}>Namig:</b> <span dangerouslySetInnerHTML={{ __html: texHtml(q.hint) }} />
        </div>
      )}
      {q.given && (
        <div className="ix-card" style={{ padding: "13px 15px", marginBottom: 18, fontSize: 14, lineHeight: 1.5, overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: texHtml(q.given) }} />
      )}
      {q.givenFig && FIGS[q.givenFig] && (
        <div className="ix-card" style={{ padding: "12px 12px 6px", marginBottom: 18 }}><FigView id={q.givenFig} bare /></div>
      )}
      {/* Graf iz razlage je pogosto narisan z rešitvijo, zato je pred odgovorom le na zahtevo (namig), v rankedu in dvoboju pa ga ni. */}
      {!exam && !q.givenFig && q.fig && FIGS[q.fig] && picked === null && (
        figHintQ === i
          ? <div className="ix-card" style={{ padding: "12px 12px 6px", marginBottom: 18 }}><FigView id={q.fig} bare /></div>
          : <button onClick={() => setFigHintQ(i)} className="ix-pill" style={{ marginBottom: 16 }} title="Graf iz razlage; lahko že kaže del rešitve">Pokaži graf (namig)</button>
      )}

      {q.type === "match" ? (
        <div>
          {exam && <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 6 }}>Povezovanje · {MATCH_MULT.toString().replace(".", ",")}× {ranked ? "točk" : "škode in točk"}</div>}
          <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 12 }}>Klikni pojem, nato ustrezno definicijo. Ko povežeš vse, klikni „Preveri".</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ display: "grid", gap: 8 }}>
              {q.pairs.map((p, t) => {
                let st = { borderColor: mSel === t ? "var(--terra)" : "var(--line)" };
                if (answered) st = { borderColor: mMap[t] === t ? "var(--teal)" : "var(--red)", background: mMap[t] === t ? "var(--okbg)" : "var(--badbg)" };
                return (
                  <button key={t} className="ix-opt" disabled={answered} onClick={() => setMSel((s) => (s === t ? null : t))} style={{ ...st, textAlign: "left" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{tx(p.term)}</span>
                      {mMap[t] != null && <span style={{ fontSize: 12, fontWeight: 800, color: answered ? (mMap[t] === t ? "var(--teal)" : "var(--red)") : "var(--terra)" }}>→ {q.defOrder.indexOf(mMap[t]) + 1}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {q.defOrder.map((origIdx, slot) => (
                <button key={slot} className="ix-opt" disabled={answered}
                  onClick={() => { if (mSel == null) return; setMMap((prev) => { const m = { ...prev }; for (const k in m) if (m[k] === origIdx) delete m[k]; m[mSel] = origIdx; return m; }); setMSel(null); }}
                  style={{ textAlign: "left" }}>
                  <span style={{ display: "flex", gap: 8 }}>
                    <span style={{ fontWeight: 800, color: "var(--ink2)", fontSize: 12 }}>{slot + 1}</span>
                    <span style={{ flex: 1, fontSize: 13 }}>{tx(q.pairs[origIdx].def)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          {!answered && (
            <button onClick={submitMatch} disabled={Object.keys(mMap).length < q.pairs.length} className="ix-btn"
              style={{ marginTop: 16, background: Object.keys(mMap).length < q.pairs.length ? "var(--line)" : "var(--terra)", color: "#fff", border: "none", padding: "12px 22px", cursor: Object.keys(mMap).length < q.pairs.length ? "default" : "pointer" }}>
              Preveri povezave ({Object.keys(mMap).length}/{q.pairs.length})
            </button>
          )}
          {answered && (
            <div className="ix-card" style={{ marginTop: 14, padding: "10px 13px", fontSize: 12.5, color: "var(--ink2)" }}>
              <b style={{ color: "var(--ink)" }}>Pravilno:</b> {q.pairs.map((p, t) => `${p.term} → ${q.defOrder.indexOf(t) + 1}`).join(" · ")}
            </div>
          )}
        </div>
      ) : q.type === "grid" ? (
        <div>
          <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 12 }}>Klikni klasifikacijo spodaj, nato prazno celico, kamor sodi. (Klik na zapolnjeno celico jo izprazni.)</div>
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th style={GTH}></th>
                  {q.cols.map((c, ci) => <th key={ci} style={{ ...GTH, fontWeight: 700 }}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {q.rows.map((row, r) => (
                  <tr key={r}>
                    <td style={{ ...GTH, textAlign: "left", whiteSpace: "nowrap" }}>{row.label}</td>
                    {row.cells.map((val, c) => {
                      const key = r + "-" + c;
                      if ((q.fixed || []).includes(key)) return <td key={c} style={{ ...GTD, color: "var(--ink2)" }}>{val}</td>;
                      const pid = gMap[key];
                      const placed = pid != null ? poolVal(pid) : null;
                      let cs = { ...GTD, cursor: answered ? "default" : "pointer" };
                      if (answered) { const ok = placed === val; cs = { ...cs, color: ok ? "var(--teal)" : "var(--red)", background: ok ? "var(--okbg)" : "var(--badbg)", fontWeight: 700 }; }
                      else if (placed != null) cs = { ...cs, fontWeight: 700, background: "var(--paper2)" };
                      return (
                        <td key={c} data-slot={key} onClick={() => placeGrid(key)} style={gTarget === key && !answered ? { ...cs, outline: "2px solid var(--terra)", outlineOffset: -2 } : cs}>
                          {placed != null ? placed : <span style={{ color: "var(--ink2)", opacity: 0.5, fontSize: 16 }}>＋</span>}
                          {answered && placed !== val && <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 600, marginTop: 2 }}>{val}</div>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!answered && <>{poolChips()}{submitBtn()}</>}
        </div>
      ) : q.type === "tree" ? (
        <div>
          {exam && <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 6 }}>Drevo odločanja</div>}
          <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 12 }}>Klikni odgovor spodaj, nato prazno polje v drevesu (ali obratno). Kvadrat = odločitev, krog = naključni dogodek. Klik na zapolnjeno polje ga izprazni.</div>
          <TreeQ q={q} gMap={gMap} gTarget={gTarget} answered={answered} poolVal={poolVal} onSlot={placeGrid} />
          {!answered && <>{poolChips()}{submitBtn()}</>}
        </div>
      ) : q.type === "figfill" ? (
        <div>
          <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 12 }}>Klikni vrednost spodaj, nato prazno mesto v grafu (ali obratno). Klik na zapolnjeno mesto ga izprazni.</div>
          <FigFillQ q={q} gMap={gMap} gTarget={gTarget} answered={answered} poolVal={poolVal} onSlot={placeGrid} />
          {!answered && <>{poolChips()}{submitBtn()}</>}
        </div>
      ) : (
      <div className={"ix-opts" + (!answered && cur != null ? " kbnav" : "")} onMouseMove={() => { if (!answered && cur != null) setCur(null); }} style={{ display: "grid", gap: 10 }}>
        {q.options.map((opt, idx) => {
          let st = {};
          if (answered) {
            if (idx === q.correct) st = { borderColor: "var(--teal)", background: "var(--okbg)" };
            else if (idx === picked) st = { borderColor: "var(--red)", background: "var(--badbg)" };
            else st = { opacity: 0.6 };
          } else if (idx === hideOpt) st = { opacity: 0.3, textDecoration: "line-through" };
          else if (reveal && idx === q.correct) st = { borderColor: "var(--teal)", background: "var(--okbg)" };
          return (
            <button key={idx} className={"ix-opt" + (!answered && idx === cur ? " kbsel" : "")} disabled={answered || idx === hideOpt} onClick={() => choose(idx)} style={st}>
              <span style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <span style={{ fontWeight: 700, color: "var(--ink2)", fontSize: 13 }}><span className="ix-optkey-letter">{"ABCDEF"[idx]}</span><kbd className="ix-kbd ix-optkey-num">{idx + 1}</kbd></span>
                <span style={{ flex: 1 }}>{tx(opt)}</span>
                {answered && idx === q.correct && <CheckCircle2 size={18} color="var(--teal)" />}
                {answered && idx === picked && idx !== q.correct && <XCircle size={18} color="var(--red)" />}
              </span>
            </button>
          );
        })}
      </div>
      )}
      {duel && !answered && (duel.hints > 0 && hideOpt == null && q.options && q.options.length >= 3 || (duel.ability && duel.ability.active && !duel.ability.used)) && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
          {duel.hints > 0 && hideOpt == null && q.options && q.options.length >= 3 && <button onClick={usePlonkec} className="ix-pill">📝 Plonkec ({duel.hints}) · skrij en napačen odgovor</button>}
          {duel.ability && duel.ability.active && !duel.ability.used && <button onClick={useAbility} disabled={abBusy} className="ix-pill on" title={duel.ability.desc}>✨ {duel.ability.name} · {duel.ability.desc.replace(/^Aktivno \(1×\): /, "")}</button>}
        </div>
      )}
      {duel && duel.ability && duel.ability.armed && !answered && <div style={{ fontSize: 12.5, color: "var(--terra)", marginTop: 8, fontWeight: 600 }}>Vse ali nič je aktivno: pravilen odgovor = 3× škoda, napačen = −20 HP.</div>}
      {!answered && (
        <div className="ix-kbdhint">
          {q.type === "match" || q.type === "grid" || q.type === "tree" || q.type === "figfill"
            ? <span><kbd className="ix-kbd">Enter</kbd> preveri</span>
            : <><span><kbd className="ix-kbd">1</kbd>–<kbd className="ix-kbd">{q.options.length}</kbd> izberi odgovor</span><span><kbd className="ix-kbd">↑</kbd> <kbd className="ix-kbd">↓</kbd> označi</span><span><kbd className="ix-kbd">Enter</kbd> potrdi</span></>}
        </div>
      )}

      {answered && (
        <div className="ix-fade" style={{ marginTop: 18 }}>
          {!exam && wrongExpl && (
            <div className="ix-card" style={{ padding: 14, fontSize: 13.5, color: "var(--ink2)", marginBottom: 14, borderLeft: "3px solid var(--red)" }}>
              <b style={{ color: "var(--ink)" }}>Zakaj ne ta odgovor:</b> {tx(wrongExpl)}
            </div>
          )}
          {!exam && (q.explanation || (q.fig && FIGS[q.fig])) && (
            <div className="ix-card" style={{ padding: 14, fontSize: 14, color: "var(--ink2)", marginBottom: 14, lineHeight: 1.55 }}>
              {q.fig && <FigView id={q.fig} />}
              {q.htmlExpl ? <span dangerouslySetInnerHTML={{ __html: texHtml(q.explanation) }} /> : tx(q.explanation)}
              {q.more && (
                <>
                  <button onClick={() => setMoreOpen((o) => !o)}
                    style={{ background: "none", border: "none", padding: 0, marginTop: 8, cursor: "pointer", color: "var(--terra)", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 5 }}>
                    {moreOpen ? "Skrij" : "Preberi več"} <ChevronDown size={14} style={{ transform: moreOpen ? "rotate(180deg)" : "none", transition: "transform .18s" }} />
                  </button>
                  {moreOpen && <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--line)", lineHeight: 1.55 }}>{q.htmlExpl ? <span dangerouslySetInnerHTML={{ __html: texHtml(q.more) }} /> : tx(q.more)}</div>}
                </>
              )}
            </div>
          )}
          <button onClick={next} className="ix-btn" style={{ background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", padding: "12px 22px", display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
            {i + 1 >= questions.length ? "Zaključi" : "Naprej"} <ChevronRight size={17} />
          </button>
          <div className="ix-kbdhint" style={{ justifyContent: "flex-end" }}><span><kbd className="ix-kbd">Enter</kbd> {i + 1 >= questions.length ? "zaključi" : "naprej"}</span></div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   ARENA: profil, prijatelji, matchi za 2–4 igralce (Supabase: supabase/1v1.sql), liki (characters.js)
   Povabila, sprejem, napredek in udarci v živo prek Realtime (postgres_changes), kot rezerva periodično branje.
   ========================================================================= */
/* Zvoki (WebAudio, brez datotek): pravilno/napačno, klik, povabilo, udarec, kritik, zmaga, poraz. Izklop: profil -> Zvoki. */
const SOUND_KEY = "indeks.sound";
const soundOn = () => store.get(SOUND_KEY, true) !== false;
let _actx = null;
function sfx(kind) {
  if (!soundOn()) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    _actx = _actx || new AC(); const ctx = _actx; if (ctx.state === "suspended") ctx.resume();
    const t0 = ctx.currentTime;
    const tone = (f, start, dur, type, vol) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, t0 + start); g.gain.setValueAtTime(0.0001, t0 + start); g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + start + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur); o.connect(g); g.connect(ctx.destination); o.start(t0 + start); o.stop(t0 + start + dur + 0.02); };
    const S = { click: () => tone(900, 0, 0.04, "square", 0.04), correct: () => { tone(660, 0, 0.09); tone(990, 0.09, 0.14); }, wrong: () => tone(160, 0, 0.22, "sawtooth", 0.08),
      invite: () => { tone(784, 0, 0.12); tone(1046, 0.14, 0.2); }, hit: () => tone(220, 0, 0.1, "triangle", 0.1), crit: () => { tone(1200, 0, 0.06, "square", 0.08); tone(300, 0.05, 0.16, "sawtooth", 0.1); },
      hurt: () => tone(120, 0, 0.18, "sawtooth", 0.1), win: () => { tone(523, 0, 0.12); tone(659, 0.12, 0.12); tone(784, 0.24, 0.12); tone(1046, 0.36, 0.3); }, lose: () => { tone(392, 0, 0.18); tone(311, 0.18, 0.18); tone(262, 0.36, 0.3, "sine", 0.1); } };
    if (S[kind]) S[kind]();
  } catch (e) {}
}
/* XP in nivoji (battle pass): številke v characters.js in supabase/1v1.sql. */
const levelOf = (xp) => CHARS.LEVELS.filter((t) => t <= (xp || 0)).length;
const levelXp = (lvl) => CHARS.LEVELS[Math.min(CHARS.LEVELS.length, Math.max(1, lvl)) - 1];
const nextLevelXp = (lvl) => (lvl < CHARS.LEVELS.length ? CHARS.LEVELS[lvl] : null);
const unlocked = (level, obj) => (obj && obj.unlock ? obj.unlock : 1) <= (level || 1);
const DUEL_GRACE = 16;                   // s po izteku: nedokončane strežnik označi kot odšle
const DUEL_BATTLE_N = 30;                // bitka: nabor vprašanj (match traja, dokler nekomu ne zmanjka HP, največ toliko vprašanj)
const DUEL_BATTLE_SECONDS = 900;         // bitka: časovna omejitev
const SIZE_LABEL = { 2: "Duel", 3: "Trio", 4: "Četverka" };
const MODE_LABEL = { classic: "Klasika", basic: "Bitka", battle: "Bitka z liki" };
/* Bitka z liki (liki, oprema, battle pass, meta) je začasno skrita – vrne se kasneje kot "drop".
   Koda in strežnik ostaneta; za vklop nastavi na true. Stari matchi z liki se še vedno prikažejo pravilno. */
const BATTLE_ON = false;
/* Navadna Bitka (vsi 100 HP) je tudi začasno skrita – v areni je samo Klasika. Za vklop nastavi na true. */
const BASIC_ON = false;
const PHOTOS_ON = false;  // profilne slike (naložene fotografije): izklopljene, ker ne sodijo v temo strani; namesto njih začetnica imena
const ONLY_CLASSIC = !BATTLE_ON && !BASIC_ON;   // izbira načina se ne prikaže
const isBattle = (mode) => mode === "basic" || mode === "battle";   // oba bojna načina (HP)
const LETNIK_LABELS = { 1: "1. letnik", 2: "2. letnik", 3: "3. letnik", 4: "1. letnik mag.", 5: "2. letnik mag." };
const SMERI = FACULTY.smeri;                 // EF: smeri od 2. letnika naprej (1. letnik je skupen); FS: programa RRP/PAP od 1. letnika
const SMER_YEARS = FACULTY.smerYears.map(String);
const smerKey = (s) => { const l = (s || "").toLowerCase(); const m = FACULTY.smerMatch.find(([pre]) => l.startsWith(pre)); return m ? m[1] : null; };
/* Izbrana smer/program. FACULTY.smerHard (FS): program je trd filter; brez izbire (ali s smerjo druge fakultete v profilu) velja smerDefault. */
const mySmer = () => smerKey(store.get("indeks.smer", "")) || (FACULTY.smerHard ? FACULTY.smerDefault : null);
const subjVisible = (su) => !su.smer || !mySmer() || su.smer === mySmer();
/* Semestri letnika s predmeti, ki ustrezajo izbrani smeri (neoznačena vsebina se vidi vsem). */
const yearSems = (year) => DATA.filter((s) => s.year === year && (!s.smer || !mySmer() || s.smer === mySmer())).map((s) => ({ ...s, subjects: s.subjects.filter(subjVisible) })).filter((s) => s.subjects.length);
const SMER_SUGGEST = FACULTY.smerSuggest;
/* FS: programi z vsebino (za izbiro na domači strani; z enim samim programom izbire ni). */
const SMER_WITH_DATA = FACULTY.smerHard ? [...new Set(DATA.flatMap((s) => [s.smer, ...s.subjects.map((su) => su.smer)]).filter(Boolean))] : [];
const charById = (id) => (id === "basic" ? CHARS.BASIC : CHARS.CHARACTERS.find((c) => c.id === id)) || CHARS.CHARACTERS[0];
const itemById = (id) => CHARS.ITEMS.find((p) => p.id === id) || null;
const ACTIVE_ABILITIES = ["stimulus", "allin", "tariff", "cheat"];
const splitItems = (perk) => (perk || "").split(",").map((x) => x.trim()).filter((x) => itemById(x)).slice(0, 2);
/* Lik + oprema (do 2) -> številke za strežnik (duel_ready jih še omeji na varne meje). */
function charBuild(charId, items) {
  const c = charById(charId);
  const its = (Array.isArray(items) ? items : splitItems(items)).map(itemById).filter(Boolean).slice(0, 2);
  const st = { hp: c.stats.hp, atk: c.stats.atk, crit: c.stats.crit, streak: c.stats.streak, quick: 0, shield: 0, heal: 0, healEvery: 3, penaltyAt: 2, hints: 0 };
  its.forEach((it) => Object.keys(it.mod).forEach((k) => { st[k] = (k === "healEvery" || k === "penaltyAt") ? it.mod[k] : Math.round((st[k] + it.mod[k]) * 100) / 100; }));
  if (c.ability && c.ability.id === "iron") st.shield = Math.round((st.shield + 0.15) * 100) / 100;   // Železna lady: pasivni ščit
  return { id: c.id, name: c.name, items: its.map((x) => x.id).join(","), ability: c.ability ? c.ability.id : "", ...st };
}
/* Profilna slika uporabnika (Storage bucket avatars); brez nje začetnica imena. */
function Pic({ photo, name, size, style }) {
  const [ok, setOk] = useState(true);
  useEffect(() => { setOk(true); }, [photo]);
  const box = { width: size, height: size, borderRadius: "50%", flexShrink: 0, ...(style || {}) };
  if (!PHOTOS_ON || !photo || !ok) return <span title={name} style={{ ...box, background: "var(--terra)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "'Fraunces',serif", fontWeight: 900, fontSize: Math.round(size * 0.46), lineHeight: 1 }}>{(name || "?").charAt(0).toUpperCase()}</span>;
  return <img src={photo} alt={name} title={name} onError={() => setOk(false)} style={{ ...box, objectFit: "cover", display: "block", border: "1px solid var(--line)" }} />;
}
/* Nalaganje profilne slike: pomanjšaj na 256 px (canvas), JPEG, v bucket avatars/<uid>.jpg, URL shrani v profil. */
async function uploadPhoto(file, userId) {   // vrne URL; zapis v profil opravi klicatelj (update_profile)
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Slike ni mogoče prebrati.")); i.src = URL.createObjectURL(file); });
  const S = 256, c = document.createElement("canvas"); c.width = S; c.height = S;
  const side = Math.min(img.width, img.height), sx = (img.width - side) / 2, sy = (img.height - side) / 2;
  c.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, S, S);
  const blob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.86));
  if (!blob) throw new Error("Slike ni mogoče pretvoriti.");
  const path = userId + ".jpg";
  const up = await supabase.storage.from("avatars").upload(path, blob, { upsert: true, contentType: "image/jpeg", cacheControl: "3600" });
  if (up.error) throw new Error(/bucket/i.test(up.error.message) ? "Shramba za slike še ni vklopljena (supabase/1v1.sql)." : up.error.message);
  const url = SUPABASE_URL + "/storage/v1/object/public/avatars/" + path + "?v=" + Date.now();
  return url;
}
/* Slika lika (docs/liki/<id>.png); dokler je ni, začetnice na temnem ozadju. */
function CharArt({ id, size, style }) {
  const c = charById(id);
  const [ok, setOk] = useState(true);
  useEffect(() => { setOk(true); }, [id]);
  const box = { width: size, height: size, borderRadius: Math.round(size * 0.28), flexShrink: 0, ...(style || {}) };
  if (!ok) return <span title={c.name} style={{ ...box, background: "var(--ink)", color: "var(--paper)", display: "grid", placeItems: "center", fontFamily: "'Fraunces',serif", fontWeight: 900, fontSize: Math.round(size * 0.42), lineHeight: 1 }}>{c.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2)}</span>;
  return <img src={FACULTY.assetBase + "liki/" + c.id + ".png"} alt={c.name} title={c.name} onError={() => setOk(false)} style={{ ...box, objectFit: "cover", background: "var(--paper2)", border: "1px solid var(--line)", display: "block" }} />;
}
/* Napaka RPC v slovenščini; če tabel/funkcij še ni, povej, katero SQL datoteko je treba zagnati. */
function rpcErr(error, fallback) {
  if (!error) return null;
  const m = error.message || "";
  if (/does not exist|schema cache|could not find/i.test(m)) return "Arena še ni vklopljena (v Supabase zaženi supabase/1v1.sql).";
  return m.replace(/^[A-Z0-9]+: /, "") || fallback || "Napaka.";
}
/* ID vprašanja za match: stalni id (isti id = ista vsebina, zato popravek besedila ali možnosti ne pokvari odprtih matchov). */
const duelQid = (q) => qid(q);
/* Prejšnji ID vprašanja za match (do 21. 11. 2026): hash besedila in možnosti. resolveDuel ga še razreši (matchi, ustvarjeni prej). */
function duelQidLegacy(q) {
  const s = (q.q || "") + "|" + (q.options || []).join("|") + (q.pairs ? "|" + q.pairs.map((p) => p.term).join("|") : "");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return "d" + (h >>> 0).toString(36);
}
/* Fakulteta dela po ključu sem/predmet/del: FS semestri se začnejo s »fs-«, vse ostalo je EF. Match iz druge fakultete
   se v tem svežnju ne da igrati (partByKey vrne null), zato ga pokažemo s povezavo na sveženj te fakultete. */
const FAC_PATH = { ef: "/", fs: "/fs/" };
const FAC_NAME = { ef: "Ekonomija", fs: "Strojništvo" };
const keyFac = (key) => (/^fs-/.test(key || "") ? "fs" : "ef");
const foreignCh = (c) => !!c && keyFac(c.part_key) !== FACULTY.id;
const duelHref = (c) => FAC_PATH[keyFac(c.part_key)] + "#/izziv/" + c.id;
const partByKey = (key) => {
  const [semId, subjId, partId] = (key || "").split("/");
  const sem = DATA.find((s) => s.id === semId); const subj = sem && sem.subjects.find((s) => s.id === subjId); const part = subj && subj.parts.find((p) => p.id === partId);
  return part ? { sem, subj, part } : null;
};
/* Vsi deli, v katerih je mogoč match (dovolj vprašanj z možnostmi). */
function duelParts() {
  const out = [];
  DATA.forEach((sem) => sem.subjects.forEach((subj) => subj.parts.forEach((part) => { if (rankedPool(part).length >= RANKED_N) out.push({ sem, subj, part, key: `${sem.id}/${subj.id}/${part.id}` }); })));
  return out;
}
/* Pogoji zmage v klasiki (kot v Call of Duty): število vprašanj, čas ali cilj točk. */
const WIN_RULES = [
  { id: "q10", rule: "questions", value: 10, label: "10 vprašanj", desc: "Vsak reši 10 vprašanj; zmaga največ točk." },
  { id: "q20", rule: "questions", value: 20, label: "20 vprašanj", desc: "Vsak reši 20 vprašanj; zmaga največ točk." },
  { id: "t5", rule: "time", value: 300, label: "5 minut", desc: "Kolikor vprašanj utegneš v 5 minutah; zmaga največ točk." },
  { id: "t10", rule: "time", value: 600, label: "10 minut", desc: "Kolikor vprašanj utegneš v 10 minutah; zmaga največ točk." },
  { id: "p1000", rule: "points", value: 1000, label: "do 1000 točk", desc: "Prvi, ki zbere 1000 točk, konča match." },
];
const winRuleText = (st) => st.mode !== "classic" ? "" : st.win_rule === "time" ? `${fmtTime(st.seconds_limit)} časa` : st.win_rule === "points" ? `do ${st.win_value} točk` : `${(st.question_ids || []).length} vprašanj`;
async function createChallenge(opponentIds, sem, subj, part, mode, winId) {
  const pool = rankedPool(part);
  const battle = isBattle(mode);
  const wr = (!battle && WIN_RULES.find((w) => w.id === winId)) || WIN_RULES[0];
  const want = battle ? DUEL_BATTLE_N : wr.rule === "questions" ? wr.value : 60;
  const seen = new Set(); const ids = [];
  const uniq = (from, k) => { const res = []; const s2 = new Set(); shuffle(from).forEach((q) => { const id = duelQid(q); if (res.length < k && !s2.has(id)) { s2.add(id); res.push(q); } }); return res; };
  withOneMatch(pool, want, uniq).forEach((q) => { const id = duelQid(q); if (!seen.has(id)) { seen.add(id); ids.push(id); } });
  const { data, error } = await supabase.rpc("create_challenge", { p_opponents: opponentIds, p_part_key: `${sem.id}/${subj.id}/${part.id}`, p_part_name: `${subj.name} · ${part.name}`, p_question_ids: ids, p_mode: mode || "classic",
    p_seconds_limit: battle ? DUEL_BATTLE_SECONDS : wr.rule === "time" ? wr.value : wr.rule === "points" ? 900 : RANKED_SECONDS, p_win_rule: wr.rule, p_win_value: wr.rule === "points" ? wr.value : null });
  return { id: data, error: rpcErr(error) };
}
/* Vprašanja matcha iz shranjenih ID-jev (vsi igralci dobijo ista, v istem vrstnem redu). */
function resolveDuel(st) {
  if (keyFac(st.part_key) !== FACULTY.id) return { error: "Ta match je iz drugega dela indeks. (" + FAC_NAME[keyFac(st.part_key)] + "), zato ga tukaj ni mogoče igrati.", foreign: duelHref({ part_key: st.part_key, id: st.id }) };
  const loc = partByKey(st.part_key);
  if (!loc) return { error: "Tega dela ni več v aplikaciji." };
  const byId = {};
  rankedPool(loc.part).forEach((q) => { [duelQid(q), duelQidLegacy(q)].forEach((id) => { if (!byId[id]) byId[id] = q; }); });
  const qs = (st.question_ids || []).map((id) => byId[id]).filter(Boolean);
  if (qs.length !== (st.question_ids || []).length) return { ...loc, questions: qs, error: "Vprašanja se ne ujemajo s to različico aplikacije. Osveži stran (nova različica) in poskusi znova." };
  return { ...loc, questions: qs };
}

/* Družabno stanje (profil, prijatelji, prošnje, matchi) v enem klicu + Realtime osvežitev. */
function useSocial(userId) {
  const [soc, setSoc] = useState(null);
  const [err, setErr] = useState(null);
  const loadRef = useRef(null);
  useEffect(() => {
    if (!userId) { setSoc(null); setErr(null); loadRef.current = null; return; }
    let cancelled = false;
    const load = async () => {
      const { data, error } = await supabase.rpc("social_state");
      if (cancelled) return;
      if (error) { setErr(rpcErr(error)); return; }
      setErr(null); setSoc(data || null);
    };
    loadRef.current = load;
    load();
    const onVis = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", onVis);
    const iv = setInterval(() => { if (document.visibilityState === "visible") load(); }, 45000);
    const ch = supabase.channel("social:" + userId)
      .on("postgres_changes", { event: "*", schema: "public", table: "friendships", filter: "addressee=eq." + userId }, () => load())
      .on("postgres_changes", { event: "*", schema: "public", table: "friendships", filter: "requester=eq." + userId }, () => load())
      .on("postgres_changes", { event: "*", schema: "public", table: "challenge_players", filter: "user_id=eq." + userId }, () => load())   // sprememba statusa matcha prek sprožilca osveži tudi te vrstice
      .subscribe();
    return () => { cancelled = true; clearInterval(iv); document.removeEventListener("visibilitychange", onVis); supabase.removeChannel(ch); };
  }, [userId]);
  const reload = useCallback(() => { if (loadRef.current) loadRef.current(); }, []);
  // Prijatelji na spletu (supabase/online.sql): ping vsakih 45 s, samo ko je zavihek viden. Strežnik vrne le id-je
  // prijateljev, aktivnih v zadnjih 2 minutah. Dokler SQL ni nameščen (PGRST202), funkcija molči do ponovnega nalaganja.
  const [online, setOnline] = useState(null);
  useEffect(() => {
    if (!userId) { setOnline(null); return; }
    let dead = false;
    const ping = async () => {
      if (ONLINE.off || document.visibilityState !== "visible") return;
      const { data: sd } = await supabase.auth.getSession();
      const sid = sessionIdOf(sd && sd.session);
      let claimedSid = null; try { claimedSid = localStorage.getItem(CLAIM_KEY); } catch (e) {}
      const claim = !!sid && claimedSid !== sid;     // nova seja na tej napravi prevzame račun
      const { data, error } = await supabase.rpc("online_ping", { p_device: deviceId(), p_claim: claim });
      if (dead) return;
      if (error) { if (error.code === "PGRST202") ONLINE.off = true; return; }
      if (claim) { try { localStorage.setItem(CLAIM_KEY, sid); } catch (e) {} supabase.auth.signOut({ scope: "others" }).catch(() => {}); }
      if (data && data.kicked) {
        playerClose();
        try { await supabase.auth.signOut({ scope: "local" }); } catch (e) {}
        ixAlert({ title: "Odjavljen si", text: "Tvoj račun je bil prijavljen na drugi napravi. Hkrati si lahko prijavljen samo na eni napravi, zato si bil tukaj odjavljen. Če se prijaviš znova, se odjavi druga naprava." });
        return;
      }
      setOnline({ ids: new Set((data && data.online) || []), hidden: !!(data && data.hidden) });
    };
    ONLINE.ping = ping;
    ping();
    const iv = setInterval(ping, 45000);
    const onVis = () => { if (document.visibilityState === "visible") ping(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { dead = true; clearInterval(iv); document.removeEventListener("visibilitychange", onVis); if (ONLINE.ping === ping) ONLINE.ping = null; };
  }, [userId]);
  const socOut = useMemo(() => (soc && online ? { ...soc, online: online.ids, onlineHidden: online.hidden } : soc), [soc, online]);
  return { soc: socOut, socErr: err, reload };
}
const ONLINE = { off: false, ping: null, mem: null };
/* Ena prijava na račun: vsaka nova seja (session_id iz žetona) ob prvem pingu prevzame račun - odjavi druge seje
   (signOut scope »others« prekliče njihove žetone za podaljšanje) in na strežniku zapiše naključno oznako te naprave.
   Druga naprava ob naslednjem pingu dobi kicked in se odjavi. IP-naslova ne uporabljamo (na telefonu se menja). */
const DEVICE_KEY = "indeks.device.v1", CLAIM_KEY = "indeks.claimed.v1";
function deviceId() {
  try { let d = localStorage.getItem(DEVICE_KEY); if (!d) { d = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)); localStorage.setItem(DEVICE_KEY, d); } return d; }
  catch (e) { return ONLINE.mem || (ONLINE.mem = Math.random().toString(36).slice(2) + Date.now().toString(36)); }
}
function sessionIdOf(session) {
  try { const s = session.access_token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"); return JSON.parse(atob(s + "===".slice((s.length + 3) % 4))).session_id || null; }
  catch (e) { return null; }
}
const isOnline = (soc, uid) => !!(soc && soc.online && soc.online.has(uid));
const byOnline = (soc, list) => (soc && soc.online ? list.slice().sort((a, b) => (isOnline(soc, b.user_id) ? 1 : 0) - (isOnline(soc, a.user_id) ? 1 : 0)) : list);
async function setOnlineHidden(v) { const { error } = await supabase.rpc("set_online_hidden", { p_hidden: !!v }); if (!error && ONLINE.ping) await ONLINE.ping(); return error; }
function OnlineDot({ on, title = "Na spletu" }) {
  if (!on) return null;
  return <span title={title} aria-label={title} style={{ width: 9, height: 9, borderRadius: 9, background: "#2e9e5b", boxShadow: "0 0 0 2px var(--paper)", display: "inline-block", flexShrink: 0 }} />;
}
const socialBadge = (soc) => soc ? (soc.requests_in || []).length + (soc.challenges || []).filter((c) => c.status === "pending" && c.my_status === "invited").length : 0;
const statPair = (s, k) => `${(s && s[k + "_w"]) || 0}–${(s && s[k + "_l"]) || 0}`;
/* Vrstica javne statistike igralca: zmage–porazi po velikosti, bitke, vadba. */
function StatsLine({ s, full }) {
  if (!s) return null;
  return (
    <span className="ix-chip" style={{ display: "inline-flex", gap: "4px 10px", flexWrap: "wrap", textTransform: "none", letterSpacing: ".04em" }}>
      {BATTLE_ON && s.level != null && <span title={`${s.xp || 0} XP`}>nivo <b style={{ color: "var(--terra)" }}>{s.level}</b></span>}
      <span title="Duel: zmage–porazi">duel <b style={{ color: "var(--ink)" }}>{statPair(s, "duel")}</b></span>
      <span title="Trio: zmage–porazi">trio <b style={{ color: "var(--ink)" }}>{statPair(s, "trio")}</b></span>
      <span title="Četverka: zmage–porazi">četverka <b style={{ color: "var(--ink)" }}>{statPair(s, "squad")}</b></span>
      {!ONLY_CLASSIC && <span title="Zmage v bitkah">bitke <b style={{ color: "var(--terra)" }}>{s.battle_w || 0}</b></span>}
      {(full || s.attempts > 0) && <span title="Rešeni kvizi · povprečje">vadba <b style={{ color: "var(--teal)" }}>{s.attempts || 0}×{s.avg_pct != null ? ` · ${s.avg_pct} %` : ""}</b></span>}
    </span>
  );
}

/* Modalno okno se izriše v .ix-root (portal): znotraj .ix-fade (animacija transform) bi position:fixed veljal glede na vsebino, ne na okno. */
/* Lepa potrditvena/obvestilna okna namesto sistemskih confirm()/alert(). ixConfirm({ title, text, ok, cancel, danger }) -> Promise<boolean>,
   ixAlert({ title, text }) -> Promise<void>. Gostitelj DialogHost je v App; če ga ni (test), pade nazaj na sistemsko okno. */
let dialogApi = null;
function ixConfirm(o) { const opts = typeof o === "string" ? { text: o } : o; return dialogApi ? dialogApi.open({ ...opts, kind: "confirm" }) : Promise.resolve(window.confirm(opts.text)); }
function ixAlert(o) { const opts = typeof o === "string" ? { text: o } : o; return dialogApi ? dialogApi.open({ ...opts, kind: "alert" }) : Promise.resolve(window.alert(opts.text)); }
function DialogHost() {
  const [d, setD] = useState(null);
  useEffect(() => {
    dialogApi = { open: (opts) => new Promise((resolve) => setD({ ...opts, resolve })) };
    window.__ixDialog = { confirm: ixConfirm, alert: ixAlert };
    return () => { dialogApi = null; };
  }, []);
  const close = (v) => { if (!d) return; const r = d.resolve, kind = d.kind; setD(null); r(kind === "alert" ? undefined : v); };
  useEffect(() => {
    if (!d) return;
    const k = (e) => { if (e.key === "Escape") { e.preventDefault(); close(false); } else if (e.key === "Enter") { e.preventDefault(); close(true); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  }, [d]); // eslint-disable-line
  if (!d) return null;
  const host = document.querySelector(".ix-root") || document.body;
  const isAlert = d.kind === "alert";
  const icBg = d.danger || isAlert ? "var(--badbg)" : "var(--okbg)";
  const ic = d.danger || isAlert ? <XCircle size={20} color="var(--red)" /> : <CheckCircle2 size={20} color="var(--teal)" />;
  return createPortal(
    <div className="ix-modalbg" style={{ zIndex: 90 }} onClick={() => close(false)}>
      <div className="ix-modal ix-dialog" onClick={(e) => e.stopPropagation()} role="alertdialog" aria-label={d.title || (isAlert ? "Obvestilo" : "Potrditev")}>
        <div style={{ padding: "18px 18px 6px", display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span className="ix-dialog-ic" style={{ background: icBg }}>{ic}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="ix-serif" style={{ fontWeight: 900, fontSize: 18, marginBottom: 4, lineHeight: 1.2 }}>{d.title || (isAlert ? "Obvestilo" : "Potrdi")}</div>
            <div style={{ fontSize: 14.5, color: "var(--ink2)", lineHeight: 1.5, overflowWrap: "anywhere" }}>{d.text}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", padding: "12px 18px 16px", flexWrap: "wrap" }}>
          {!isAlert && <button onClick={() => close(false)} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--line)", padding: "9px 16px" }}>{d.cancel || "Prekliči"}</button>}
          <button autoFocus onClick={() => close(true)} className="ix-btn" style={{ background: d.danger ? "var(--red)" : "var(--ink)", color: d.danger ? "#fff" : "var(--paper)", border: "none", padding: "9px 16px" }}>{d.ok || (isAlert ? "V redu" : "Potrdi")}</button>
        </div>
      </div>
    </div>, host);
}

function Modal({ title, icon, onClose, children }) {
  useEffect(() => { const k = (e) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = prev; }; }, []);
  const host = document.querySelector(".ix-root") || document.body;
  return createPortal(
    <div className="ix-modalbg" onClick={onClose}>
      <div className="ix-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="ix-modalhead">
          {icon}<b style={{ fontSize: 15 }}>{title}</b>
          <button onClick={onClose} aria-label="Zapri" className="ix-formx" style={{ marginLeft: "auto" }}><X size={17} /></button>
        </div>
        <div className="ix-modalbody">{children}</div>
      </div>
    </div>,
    host
  );
}

/* Izbira lika in loadouta (profil, lobby bitke). */
function CharPicker({ character, items, onChange, compact, level }) {
  const lvl = level || 1;
  const its = splitItems(Array.isArray(items) ? items.join(",") : items).filter((x) => unlocked(lvl, itemById(x)));
  const b = charBuild(unlocked(lvl, charById(character)) ? character : CHARS.CHARACTERS[0].id, its);
  const toggleItem = (id) => onChange(b.id, its.includes(id) ? its.filter((x) => x !== id) : its.length >= 2 ? [its[1], id] : [...its, id]);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: compact ? "repeat(auto-fill,minmax(120px,1fr))" : "repeat(auto-fill,minmax(150px,1fr))", gap: 8 }}>
        {CHARS.CHARACTERS.map((c) => {
          const on = c.id === b.id, lock = !unlocked(lvl, c);
          return (
            <button key={c.id} onClick={() => { if (!lock) onChange(c.id, its); }} disabled={lock} title={lock ? `Odkleneš na nivoju ${c.unlock}` : c.name} className="ix-card" style={{ padding: "10px 11px", textAlign: "left", cursor: lock ? "default" : "pointer", opacity: lock ? .5 : 1, borderColor: on ? "var(--terra)" : undefined, background: on ? "var(--okbg)" : undefined, display: "grid", gap: 3 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><CharArt id={c.id} size={compact ? 36 : 48} /><div><b style={{ fontSize: 14 }}>{c.name}</b><div className="ix-chip" style={{ fontSize: 10 }}>{lock ? <><Lock size={10} style={{ verticalAlign: -1 }} /> nivo {c.unlock}</> : c.title}</div></div></div>
              {!compact && <div style={{ fontSize: 12, color: "var(--ink2)", lineHeight: 1.4 }}>{c.desc}</div>}
              <div className="ix-chip" style={{ fontSize: 10.5, letterSpacing: ".05em", textTransform: "none" }}>HP {c.stats.hp} · napad {c.stats.atk} · kritik {c.stats.crit} % · serija +{Math.round(c.stats.streak * 100)} %</div>
              {c.ability && <div style={{ fontSize: 12, lineHeight: 1.4, marginTop: 2 }}><b style={{ color: "var(--terra)" }}>{c.ability.name}:</b> <span style={{ color: "var(--ink2)" }}>{c.ability.desc}</span></div>}
            </button>
          );
        })}
      </div>
      <div className="ix-chip" style={{ margin: "12px 0 6px" }}>Oprema (do 2 stvari · {its.length}/2)</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {CHARS.ITEMS.map((it) => { const lock = !unlocked(lvl, it); return (
          <button key={it.id} onClick={() => { if (!lock) toggleItem(it.id); }} disabled={lock} className={"ix-pill" + (its.includes(it.id) ? " on" : "")} style={lock ? { opacity: .45 } : undefined} title={lock ? `Odkleneš na nivoju ${it.unlock}` : it.desc}>{lock && <Lock size={10} style={{ verticalAlign: -1, marginRight: 3 }} />}{it.name}{!compact && <span style={{ opacity: .8, fontWeight: 400 }}> · {lock ? `nivo ${it.unlock}` : it.desc}</span>}</button>
        ); })}
      </div>
      <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: 10, lineHeight: 1.5 }}>Izbrano: <b style={{ color: "var(--ink)" }}>{b.name}{its.length ? " + " + its.map((x) => itemById(x).name).join(" + ") : ""}</b> · HP {b.hp} · napad {b.atk} · kritik {b.crit} % (2×) · serija +{Math.round(b.streak * 100)} %/odg.{b.quick ? ` · hitri odgovor +${Math.round(b.quick * 100)} %` : ""}{b.shield ? ` · ščit ${Math.round(b.shield * 100)} %` : ""}{b.heal ? ` · vsak ${b.healEvery}. zaporedni pravilni +${b.heal} HP` : ""}{b.hints ? ` · plonkec ×${b.hints}` : ""} · kazen −10 HP pri {b.penaltyAt} zaporednih napačnih.</div>
    </div>
  );
}

/* Nov match: izbira prijateljev (1–3), načina in kviza. presetFriend / presetLoc predizbereta. */
function NewMatch({ soc, presetFriend, presetLoc, onClose, onPick, go }) {
  const friends = (soc && soc.friends) || [];
  const [sel, setSel] = useState(() => (presetFriend ? [presetFriend.user_id] : []));
  const [mode, setMode] = useState(() => { const m = store.get("indeks.arena.mode", "classic"); return (m === "battle" && !BATTLE_ON) || (m === "basic" && !BASIC_ON) ? "classic" : m; });
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const all = useMemo(duelParts, []);
  const needle = q.trim().toLowerCase();
  const list = needle ? all.filter((x) => (x.subj.name + " " + x.part.name).toLowerCase().includes(needle)) : all;
  const years = [...new Set(list.map((x) => x.sem.year))].sort();
  const [winId, setWinId] = useState(() => store.get("indeks.arena.win", "q10"));
  const maxOpp = isBattle(mode) ? 1 : 3;          // bitka je samo duel; klasika do četverke
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= maxOpp ? (maxOpp === 1 ? [id] : s) : [...s, id]));
  const pickMode = (m) => { setMode(m); store.set("indeks.arena.mode", m); if (isBattle(m)) setSel((s) => s.slice(0, 1)); };
  const pickWin = (w) => { setWinId(w); store.set("indeks.arena.win", w); };
  async function pick(x) {
    if (busy || !sel.length) return; setBusy(true); setErr(null);
    const r = await createChallenge(sel, x.sem, x.subj, x.part, mode, winId);
    setBusy(false);
    if (r.error) { setErr(r.error); return; }
    onPick(r.id);
  }
  const size = sel.length + 1;
  return (
    <Modal title="Nov match" icon={<Swords size={17} color="var(--terra)" />} onClose={onClose}>
      {!friends.length ? (
        <div style={{ fontSize: 13.5, color: "var(--ink2)" }}>Še nimaš prijateljev. <button onClick={() => { onClose(); go({ view: "profile" }); }} className="ix-pill" style={{ marginLeft: 4 }}>Dodaj jih v profilu</button></div>
      ) : (
        <>
          {!ONLY_CLASSIC && (<>
          <div className="ix-chip" style={{ marginBottom: 6 }}>1. Način</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 8, marginBottom: 14 }}>
            <button onClick={() => pickMode("classic")} className="ix-card" style={{ padding: "10px 12px", textAlign: "left", cursor: "pointer", borderColor: mode === "classic" ? "var(--teal)" : undefined, background: mode === "classic" ? "var(--okbg)" : undefined }}>
              <b style={{ fontSize: 14 }}><Trophy size={13} style={{ verticalAlign: -2 }} /> Klasika</b><div style={{ fontSize: 12, color: "var(--ink2)", marginTop: 3 }}>Točke: 100 za pravilen odgovor + do 50 za hitrost. Zmaga največ točk.</div>
            </button>
            {BASIC_ON && (<button onClick={() => pickMode("basic")} className="ix-card" style={{ padding: "10px 12px", textAlign: "left", cursor: "pointer", borderColor: mode === "basic" ? "var(--terra)" : undefined, background: mode === "basic" ? "var(--badbg)" : undefined }}>
              <b style={{ fontSize: 14 }}><Zap size={13} style={{ verticalAlign: -2 }} /> Bitka</b><div style={{ fontSize: 12, color: "var(--ink2)", marginTop: 3 }}>Vsi enaki (100 HP): vprašanja tečejo, dokler nekomu ne zmanjka HP. Brez izbire lika in opreme.</div>
            </button>)}
            {BATTLE_ON && (<button onClick={() => pickMode("battle")} className="ix-card" style={{ padding: "10px 12px", textAlign: "left", cursor: "pointer", borderColor: mode === "battle" ? "var(--terra)" : undefined, background: mode === "battle" ? "var(--badbg)" : undefined }}>
              <b style={{ fontSize: 14 }}><Swords size={13} style={{ verticalAlign: -2 }} /> Bitka z liki</b><div style={{ fontSize: 12, color: "var(--ink2)", marginTop: 3 }}>Do 0 HP, z liki, sposobnostmi in opremo (do 2). Kdo je meta, vidiš na profilu.</div>
            </button>)}
          </div>
          </>)}
          {mode === "classic" && (
            <>
              <div className="ix-chip" style={{ marginBottom: 6 }}>{ONLY_CLASSIC ? 1 : 2}. Pogoj zmage</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
                {WIN_RULES.map((w) => <button key={w.id} onClick={() => pickWin(w.id)} className={"ix-pill" + (winId === w.id ? " on" : "")} title={w.desc}>{w.label}</button>)}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--ink2)", marginBottom: 14 }}>{(WIN_RULES.find((w) => w.id === winId) || WIN_RULES[0]).desc}</div>
            </>
          )}
          <div className="ix-chip" style={{ marginBottom: 6 }}>{(mode === "classic" ? 3 : 2) - (ONLY_CLASSIC ? 1 : 0)}. Nasprotniki ({isBattle(mode) ? "duel: 1" : "1–3"}) · {SIZE_LABEL[size] || "Duel"}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {byOnline(soc, friends).map((f) => { const on = sel.includes(f.user_id); return (
              <button key={f.id} onClick={() => toggle(f.user_id)} className={"ix-pill" + (on ? " on" : "")} disabled={!on && maxOpp > 1 && sel.length >= maxOpp} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><OnlineDot on={isOnline(soc, f.user_id)} />{f.username}</button>
            ); })}
          </div>
          <div className="ix-chip" style={{ marginBottom: 6 }}>{(mode === "classic" ? 4 : 3) - (ONLY_CLASSIC ? 1 : 0)}. Kviz</div>
          {err && <div style={{ color: "var(--terra)", fontSize: 13, marginBottom: 8 }}>{err}</div>}
          {presetLoc ? (
            <button onClick={() => pick(presetLoc)} disabled={busy || !sel.length} className="ix-btn" style={{ background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", padding: "12px 18px", display: "flex", alignItems: "center", gap: 8, width: "100%", justifyContent: "center" }}>
              <Swords size={16} /> Pošlji izziv · {presetLoc.subj.name} · {presetLoc.part.name}
            </button>
          ) : (
            <>
              <input className="ix-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Išči predmet ali del…" style={{ width: "100%", marginBottom: 10 }} />
              {!sel.length && <div style={{ fontSize: 12.5, color: "var(--ink2)", marginBottom: 8 }}>Najprej izberi vsaj enega nasprotnika.</div>}
              {years.map((y) => (
                <div key={y} style={{ marginBottom: 10 }}>
                  <div className="ix-chip" style={{ color: "var(--terra)", margin: "6px 0" }}>{y}. letnik</div>
                  {list.filter((x) => x.sem.year === y).map((x) => (
                    <button key={x.key} onClick={() => pick(x)} disabled={busy || !sel.length} className="ix-opt" style={{ padding: "10px 12px", marginBottom: 6, display: "flex", alignItems: "center", gap: 10, opacity: sel.length ? 1 : .6 }}>
                      <span style={{ flex: 1 }}><b style={{ fontSize: 14 }}>{x.subj.name}</b><span style={{ color: "var(--ink2)", fontSize: 13 }}> · {x.part.name}</span></span>
                      <span className="ix-chip">{rankedPool(x.part).length} vpr.</span>
                      <ChevronRight size={16} color="var(--ink2)" />
                    </button>
                  ))}
                </div>
              ))}
              {!list.length && <div style={{ fontSize: 13, color: "var(--ink2)" }}>Ni zadetkov.</div>}
            </>
          )}
        </>
      )}
    </Modal>
  );
}

/* Obvestila: povabilo v match (Sprejmi/Zavrni), match v pripravi. Prikazano na vseh straneh razen na samem matchu. */
function SocialBanner({ soc, route, go, reload }) {
  const [busy, setBusy] = useState(null);
  const seenInv = useRef(null);
  useEffect(() => {
    if (!soc) return;
    const ids = (soc.challenges || []).filter((c) => c.status === "pending" && c.my_status === "invited").map((c) => c.id);
    if (seenInv.current && ids.some((x) => !seenInv.current.includes(x))) sfx("invite");
    seenInv.current = ids;
  }, [soc]);
  if (!soc) return null;
  const items = (soc.challenges || []).filter((c) => (c.status === "pending" && c.my_status === "invited") || (c.status === "accepted" && (c.my_status === "host" || c.my_status === "accepted")))
    .filter((c) => !(route.view === "duel" && route.id === c.id)).slice(0, 3);
  if (!items.length) return null;
  async function respond(c, accept) {
    setBusy(c.id);
    const { error } = await supabase.rpc("respond_challenge", { p_id: c.id, p_accept: accept });
    setBusy(null);
    if (error) { ixAlert({ title: "Ni uspelo", text: rpcErr(error) }); return; }
    reload();
    if (accept) go({ view: "duel", id: c.id });
  }
  return (
    <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
      {items.map((c) => (
        <div key={c.id} className="ix-card" style={{ padding: "11px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", borderLeft: "3px solid var(--terra)" }}>
          <Swords size={17} color="var(--terra)" />
          <div style={{ flex: 1, fontSize: 14, minWidth: 180 }}>
            {c.status === "pending"
              ? <><b>{c.host}</b> te vabi: {SIZE_LABEL[c.size]} · {MODE_LABEL[c.mode]} <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></>
              : <>{SIZE_LABEL[c.size]} ({MODE_LABEL[c.mode]}) čaka <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></>}
          </div>
          {c.status === "pending" ? (
            <span style={{ display: "flex", gap: 6 }}>
              {foreignCh(c) ? <a href={duelHref(c)} className="ix-pill on" style={{ textDecoration: "none" }}>Odpri ({FAC_NAME[keyFac(c.part_key)]})</a> : <button onClick={() => respond(c, true)} disabled={busy === c.id} className="ix-pill on"><Check size={13} style={{ verticalAlign: -2 }} /> Sprejmi</button>}
              <button onClick={() => respond(c, false)} disabled={busy === c.id} className="ix-pill bad">Zavrni</button>
            </span>
          ) : <span style={{ display: "flex", gap: 6 }}>{foreignCh(c) ? <a href={duelHref(c)} className="ix-pill on" style={{ textDecoration: "none" }}>Odpri ({FAC_NAME[keyFac(c.part_key)]})</a> : <button onClick={() => go({ view: "duel", id: c.id })} className="ix-pill on">Odpri</button>}<button onClick={async () => { if (!(await ixConfirm({ title: "Zapusti match", text: "Zapustim ta match? Zate se ne šteje.", ok: "Zapusti", danger: true }))) return; setBusy(c.id); await supabase.rpc("abandon_challenge", { p_id: c.id }); setBusy(null); reload(); }} disabled={busy === c.id} className="ix-pill" title="Zapusti match">Zapusti</button></span>}
        </div>
      ))}
    </div>
  );
}

/* ---- PROFIL: urejanje, lik, prijatelji s statistiko, matchi, bilanca ---- */
function ProfileView({ user, soc, socErr, reload, go }) {
  const p = (soc && soc.profile) || {};
  const [edit, setEdit] = useState(false);
  const [d, setD] = useState({ letnik: "", smer: "", bio: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  useEffect(() => { if (!edit) setD({ letnik: p.letnik || "", smer: p.smer || "", bio: p.bio || "" }); }, [soc]); // eslint-disable-line
  const [uEdit, setUEdit] = useState(false);
  const [uDraft, setUDraft] = useState("");
  const [uErr, setUErr] = useState("");
  const [fName, setFName] = useState("");
  const [fMsg, setFMsg] = useState(null);
  const [busy, setBusy] = useState(null);
  const [picker, setPicker] = useState(null);     // { friend? }
  const [open, setOpen] = useState({});
  const [charOpen, setCharOpen] = useState(false);
  const [snd, setSnd] = useState(soundOn());
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoMsg, setPhotoMsg] = useState(null);
  const fileRef = useRef(null);
  const username = p.username || displayName(user);
  async function onPhoto(e) {
    const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return;
    if (!/^image\//.test(f.type)) { setPhotoMsg({ err: "Izberi sliko (JPG, PNG)." }); return; }
    setPhotoBusy(true); setPhotoMsg(null);
    try {
      const url = await uploadPhoto(f, user.id);
      const { error } = await supabase.rpc("update_profile", { p_letnik: p.letnik || null, p_smer: p.smer || "", p_bio: p.bio || "", p_photo: url });
      if (error) throw new Error(rpcErr(error));
      setPhotoMsg({ ok: "Slika je shranjena." }); reload();
    } catch (err) { setPhotoMsg({ err: err.message }); }
    setPhotoBusy(false);
  }
  const [charDraft, setCharDraft] = useState(null);     // lokalna izbira lika/opreme (ostane tudi, če shranjevanje ne uspe)
  const [charMsg, setCharMsg] = useState(null);
  useEffect(() => { if (soc && soc.profile) setCharDraft({ character: soc.profile.character || CHARS.CHARACTERS[0].id, items: splitItems(soc.profile.perk) }); }, [soc && soc.profile && soc.profile.character, soc && soc.profile && soc.profile.perk]); // eslint-disable-line
  const myLevel = (soc && soc.record && soc.record.level) || 1;
  const curChar0 = charDraft ? charDraft.character : p.character;
  const curChar = unlocked(myLevel, charById(curChar0)) ? curChar0 : CHARS.CHARACTERS[0].id;   // zaklenjen (še neodklenjen) lik -> osnovni
  const curItems = (charDraft ? charDraft.items : splitItems(p.perk)).filter((x) => unlocked(myLevel, itemById(x)));
  const myChar = charBuild(curChar, curItems);
  const myItems = splitItems(curItems.join(","));

  async function saveProfile() {
    setSaving(true); setMsg(null);
    const lv = String(d.letnik || "");
    // smer druge fakultete (profil je skupen), ki je uporabnik ni spremenil, ostane nedotaknjena
    const keepOther = !!d.smer && d.smer === (p.smer || "") && !SMERI.includes(d.smer);
    const smer = keepOther ? d.smer : SMER_YEARS.includes(lv) ? (SMERI.includes(d.smer) ? d.smer : "") : lv === "1" ? "" : d.smer;
    const { error } = await supabase.rpc("update_profile", { p_letnik: d.letnik ? +d.letnik : null, p_smer: smer, p_bio: d.bio });
    setSaving(false);
    if (error) { setMsg({ err: rpcErr(error) }); return; }
    setEdit(false); reload();
  }
  async function saveChar(c, items) {
    setCharDraft({ character: c, items: items || [] }); setCharMsg(null);
    const { error } = await supabase.rpc("update_profile", { p_letnik: p.letnik || null, p_smer: p.smer || "", p_bio: p.bio || "", p_character: c, p_perk: (items || []).join(",") });
    if (error) { setCharMsg({ err: "Izbira ni shranjena: " + rpcErr(error) }); return; }
    setCharMsg({ ok: "Shranjeno." }); reload();
  }
  async function saveU() {
    setUErr("");
    const r = await saveUsername(uDraft);
    if (r.error) { setUErr(r.error); return; }
    setUEdit(false); reload();
  }
  async function addFriend() {
    const name = fName.trim(); if (!name) return;
    setBusy("add"); setFMsg(null);
    const { data, error } = await supabase.rpc("send_friend_request", { p_username: name });
    setBusy(null);
    if (error) { setFMsg({ err: rpcErr(error) }); return; }
    setFName(""); setFMsg({ ok: data && data.status === "accepted" ? `${data.username} je zdaj tvoj prijatelj.` : `Prošnja je poslana (${data && data.username}).` }); reload();
  }
  async function rpc(fn, args, after) {
    setBusy(fn + JSON.stringify(args));
    const { error } = await supabase.rpc(fn, args);
    setBusy(null);
    if (error) { ixAlert({ title: "Ni uspelo", text: rpcErr(error) }); return; }
    reload(); if (after) after();
  }
  const chs = (soc && soc.challenges) || [];
  const invited = chs.filter((c) => c.status === "pending" && c.my_status === "invited");
  const pendingMine = chs.filter((c) => c.status === "pending" && c.my_status !== "invited" && c.my_status !== "declined");
  const active = chs.filter((c) => c.status === "accepted" && (c.my_status === "host" || c.my_status === "accepted"));
  const history = chs.filter((c) => c.status === "done" || c.status === "abandoned").slice(0, 12);
  const rec = (soc && soc.record) || {};
  const uid = user && user.id;
  const resultOf = (c) => c.status === "abandoned" ? { t: "prekinjen", col: "var(--ink2)" } : c.my_status === "left" ? { t: "predal (poraz)", col: "var(--red)" } : !c.winner ? { t: "neodločeno", col: "var(--ink2)" } : c.winner === uid ? { t: "zmaga", col: "var(--teal)" } : { t: "poraz", col: "var(--red)" };
  const when = (iso) => { const dt = new Date(iso); return dt.toLocaleDateString("sl-SI", { day: "numeric", month: "numeric" }) + " " + dt.toLocaleTimeString("sl-SI", { hour: "2-digit", minute: "2-digit" }); };
  const others = (c) => (c.players || []).filter((x) => x.user_id !== uid).map((x) => x.username).join(", ");

  return (
    <div className="ix-fade">
      {picker && <NewMatch soc={soc} presetFriend={picker.friend} go={go} onClose={() => setPicker(null)} onPick={(id) => { setPicker(null); reload(); go({ view: "duel", id }); }} />}
      <button onClick={() => go({ view: "home" })} className="ix-chip" style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
        <ChevronLeft size={15} /> Domov
      </button>
      {socErr && <div className="ix-card" style={{ padding: "11px 14px", marginBottom: 14, fontSize: 13.5, color: "var(--ink2)", borderLeft: "3px solid var(--terra)" }}>{socErr}</div>}

      {/* PROFIL */}
      <div className="ix-card" style={{ padding: 22, marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          {PHOTOS_ON ? (
            <button onClick={() => fileRef.current && fileRef.current.click()} title="Profilna slika (klik za nalaganje)" disabled={photoBusy} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, position: "relative" }}>
              <Pic photo={p.photo} name={username} size={64} />
              <span style={{ position: "absolute", right: -4, bottom: -4, width: 22, height: 22, borderRadius: 999, background: "var(--ink)", color: "var(--paper)", display: "grid", placeItems: "center", border: "2px solid var(--paper2)" }}><Pencil size={11} /></span>
            </button>
          ) : <Pic name={username} size={64} />}
          {PHOTOS_ON && <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} style={{ display: "none" }} />}
          {BATTLE_ON && <button onClick={() => setCharOpen((o) => !o)} title="Moj lik in oprema (klik za spremembo)" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}><CharArt id={myChar.id} size={44} /></button>}
          <div style={{ flex: 1, minWidth: 160 }}>
            {!uEdit ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <h1 className="ix-serif" style={{ fontSize: 26, fontWeight: 900, margin: 0, letterSpacing: "-.02em" }}>{username}</h1>
                <button onClick={() => { setUDraft(p.username || ""); setUEdit(true); }} className="ix-pill" title="Spremeni uporabniško ime"><Pencil size={12} style={{ verticalAlign: -1 }} /> ime</button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                <input className="ix-input" value={uDraft} onChange={(e) => setUDraft(e.target.value)} maxLength={20} placeholder="uporabniško ime (3–20 znakov)" onKeyDown={(e) => { if (e.key === "Enter") saveU(); if (e.key === "Escape") setUEdit(false); }} autoFocus />
                <button onClick={saveU} disabled={uDraft.trim().length < 3} className="ix-pill on">Shrani</button>
                <button onClick={() => setUEdit(false)} className="ix-pill">Prekliči</button>
                {uErr && <span style={{ color: "var(--terra)", fontSize: 13, width: "100%" }}>{uErr}</span>}
              </div>
            )}
            <div className="ix-chip" style={{ marginTop: 4 }}>{[LETNIK_LABELS[p.letnik], p.smer].filter(Boolean).join(" · ") || "letnik in smer še nista nastavljena"}{BATTLE_ON && <> · {myChar.name}{myItems.length ? " + " + myItems.map((x) => itemById(x).name).join(" + ") : ""}</>}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="ix-serif" style={{ fontSize: 22, fontWeight: 900 }}>{rec.wins || 0}<span style={{ fontSize: 14, color: "var(--ink2)" }}> / {rec.matches || 0}</span></div>
            <div className="ix-chip">zmag / matchev</div>
          </div>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}><StatsLine s={rec} full />{BATTLE_ON ? <button onClick={() => setCharOpen((o) => !o)} className={"ix-pill" + (charOpen ? " on" : "")} style={{ marginLeft: "auto" }}><Zap size={12} style={{ verticalAlign: -1 }} /> Lik in oprema</button> : <span style={{ marginLeft: "auto" }} />}<button onClick={() => { const v = !soundOn(); store.set(SOUND_KEY, v); setSnd(v); if (v) sfx("click"); }} className={"ix-pill" + (snd ? " on" : "")} title={ONLY_CLASSIC ? "Zvoki ob odgovorih in povabilih" : "Zvoki ob odgovorih, povabilih in udarcih"}>{snd ? <Volume2 size={12} style={{ verticalAlign: -1 }} /> : <VolumeX size={12} style={{ verticalAlign: -1 }} />} Zvoki</button></div>
        {BATTLE_ON && <XpBar s={rec} />}
        {PHOTOS_ON && photoMsg && <div style={{ fontSize: 13, marginTop: 6, color: photoMsg.err ? "var(--terra)" : "var(--teal)" }}>{photoMsg.err || photoMsg.ok}</div>}
        {BATTLE_ON && charOpen && (
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
            <div className="ix-sec" style={{ color: "var(--terra)" }}><Zap size={14} /> Moj lik za bitke</div>
            <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 10 }}>Liki se razlikujejo po življenju, moči udarca, kritikih in bonusu za serijo; vsak ima svojo sposobnost, oprema (do 2 stvari) doda posebnosti. Slike: docs/liki/&lt;id&gt;.png.</div>
            <CharPicker character={curChar} items={curItems} onChange={saveChar} level={rec.level || 1} />
            <BattlePass level={rec.level || 1} />
            {charMsg && <div style={{ fontSize: 13, marginTop: 8, color: charMsg.err ? "var(--terra)" : "var(--teal)" }}>{charMsg.err || charMsg.ok}</div>}
          </div>
        )}
        {!edit ? (
          <div style={{ marginTop: 14, display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
            <p style={{ margin: 0, flex: 1, minWidth: 200, fontSize: 14.5, lineHeight: 1.55, color: p.bio ? "var(--ink)" : "var(--ink2)" }}>{p.bio || "Dodaj kratek opis - prijatelji ga vidijo v svojem seznamu."}</p>
            <button onClick={() => setEdit(true)} className="ix-pill"><Pencil size={12} style={{ verticalAlign: -1 }} /> Uredi profil</button>
          </div>
        ) : (
          <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
            <label style={{ fontSize: 13, color: "var(--ink2)", display: "grid", gap: 4 }}>Letnik
              <select className="ix-input" value={d.letnik} onChange={(e) => setD({ ...d, letnik: e.target.value })}>
                <option value="">—</option>
                {Object.keys(LETNIK_LABELS).map((k) => <option key={k} value={k}>{LETNIK_LABELS[k]}</option>)}
              </select>
            </label>
            <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: -4 }}>Letnik iz profila je tvoj privzeti letnik: app se ob prijavi odpre na njem.</div>
            {SMER_YEARS.includes(String(d.letnik)) ? (
              <label style={{ fontSize: 13, color: "var(--ink2)", display: "grid", gap: 4 }}>Smer
                <select className="ix-input" value={SMERI.includes(d.smer) ? d.smer : ""} onChange={(e) => setD({ ...d, smer: e.target.value })}>
                  <option value="">—</option>
                  {SMERI.map((sm) => <option key={sm} value={sm}>{FACULTY.smerLabels[smerKey(sm)] || sm}</option>)}
                </select>
                <span style={{ fontSize: 12 }}>{FACULTY.smerHard ? "Vidiš samo predmete izbranega programa. Smer v profilu je skupna vsem fakultetam v indeks." : "Vsebina, ki velja samo za eno smer, se pokaže le izbrani smeri."}</span>
              </label>
            ) : String(d.letnik) === "1" ? (
              <div style={{ fontSize: 12.5, color: "var(--ink2)" }}>1. letnik je skupen za obe smeri; smer izbereš, ko nastaviš 2. ali 3. letnik.</div>
            ) : (
              <label style={{ fontSize: 13, color: "var(--ink2)", display: "grid", gap: 4 }}>Smer / program
                <input className="ix-input" list="ix-smer" value={d.smer} onChange={(e) => setD({ ...d, smer: e.target.value })} maxLength={60} placeholder="npr. Bančni in finančni management" />
                <datalist id="ix-smer">{SMER_SUGGEST.map((s) => <option key={s} value={s} />)}</datalist>
              </label>
            )}
            <label style={{ fontSize: 13, color: "var(--ink2)", display: "grid", gap: 4 }}>Kratek opis <span style={{ fontSize: 11 }}>({d.bio.length}/200)</span>
              <textarea className="ix-input" value={d.bio} onChange={(e) => setD({ ...d, bio: e.target.value.slice(0, 200) })} rows={3} placeholder="Kdo si, kaj študiraš, za kaj se učiš…" style={{ resize: "vertical" }} />
            </label>
            {msg && msg.err && <div style={{ color: "var(--terra)", fontSize: 13 }}>{msg.err}</div>}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={saveProfile} disabled={saving} className="ix-btn" style={{ background: "var(--teal)", color: "#fff", border: "1px solid var(--teal)", padding: "9px 16px" }}>Shrani</button>
              <button onClick={() => { setEdit(false); setD({ letnik: p.letnik || "", smer: p.smer || "", bio: p.bio || "" }); }} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--line)", padding: "9px 16px" }}>Prekliči</button>
            </div>
          </div>
        )}
      </div>

      <Checklist user={user} year={p.letnik ? +p.letnik : storedYear()} />

      {/* PRIJATELJI */}
      <div className="ix-card" style={{ padding: 22, marginBottom: 18 }}>
        <div className="ix-sec" style={{ color: "var(--teal)" }}><Users size={14} /> Prijatelji {soc && soc.friends && soc.friends.length ? `(${soc.friends.length})` : ""}{soc && soc.online && soc.online.size ? <span style={{ color: "#2e9e5b", textTransform: "none", letterSpacing: 0 }}> · {soc.online.size} na spletu</span> : null}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <input className="ix-input" value={fName} onChange={(e) => setFName(e.target.value)} placeholder="uporabniško ime prijatelja" maxLength={20} onKeyDown={(e) => { if (e.key === "Enter") addFriend(); }} style={{ flex: 1, minWidth: 180 }} />
          <button onClick={addFriend} disabled={busy === "add" || !fName.trim()} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "9px 14px", display: "flex", alignItems: "center", gap: 6 }}><UserPlus size={15} /> Pošlji prošnjo</button>
        </div>
        {fMsg && <div style={{ fontSize: 13, marginTop: 8, color: fMsg.err ? "var(--terra)" : "var(--teal)" }}>{fMsg.err || fMsg.ok}</div>}
        {soc && soc.requests_in && soc.requests_in.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 4 }}>Prošnje zate</div>
            {soc.requests_in.map((r) => (
              <div key={r.id} className="ix-row">
                <Pic photo={r.photo} name={r.username} size={24} />
                <span style={{ flex: 1, fontSize: 14 }}><b>{r.username}</b>{(r.letnik || r.smer) && <span style={{ color: "var(--ink2)" }}> · {[LETNIK_LABELS[r.letnik], r.smer].filter(Boolean).join(", ")}</span>}</span>
                <button onClick={() => rpc("respond_friend_request", { p_id: r.id, p_accept: true })} className="ix-pill on"><Check size={13} style={{ verticalAlign: -2 }} /> Sprejmi</button>
                <button onClick={() => rpc("respond_friend_request", { p_id: r.id, p_accept: false })} className="ix-pill bad">Zavrni</button>
              </div>
            ))}
          </div>
        )}
        {soc && soc.requests_out && soc.requests_out.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div className="ix-chip" style={{ marginBottom: 4 }}>Poslane prošnje</div>
            {soc.requests_out.map((r) => (
              <div key={r.id} className="ix-row">
                <UserRound size={16} color="var(--ink2)" />
                <span style={{ flex: 1, fontSize: 14 }}><b>{r.username}</b> <span style={{ color: "var(--ink2)" }}>· čaka na odgovor</span></span>
                <button onClick={() => rpc("remove_friend", { p_id: r.id })} className="ix-pill">Prekliči</button>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: 14 }}>
          {soc && soc.friends && soc.friends.length ? byOnline(soc, soc.friends).map((f) => (
            <div key={f.id} className="ix-row" style={{ alignItems: "flex-start" }}>
              <button onClick={() => setOpen((o) => ({ ...o, [f.id]: !o[f.id] }))} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", flex: 1, textAlign: "left", minWidth: 200 }}>
                <div style={{ fontSize: 14.5, display: "flex", alignItems: "center", gap: 8 }}><Pic photo={f.photo} name={f.username} size={30} />{BATTLE_ON && f.character && <CharArt id={f.character} size={22} />}<b>{f.username}</b>{isOnline(soc, f.user_id) && <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "#2e9e5b", fontWeight: 600 }}><OnlineDot on /> na spletu</span>}<ChevronDown size={14} color="var(--ink2)" style={{ transform: open[f.id] ? "rotate(180deg)" : "none", transition: "transform .18s" }} /></div>
                <div className="ix-chip" style={{ marginTop: 2 }}>{[LETNIK_LABELS[f.letnik], f.smer].filter(Boolean).join(" · ") || "brez podatkov o letniku"}</div>
                <div style={{ marginTop: 4 }}><StatsLine s={f.stats} /></div>
                {open[f.id] && <div style={{ fontSize: 13.5, color: "var(--ink2)", marginTop: 6, lineHeight: 1.5 }}>{f.bio || "Brez opisa."}{BATTLE_ON && f.character ? ` · Lik: ${charById(f.character).name}${splitItems(f.perk).length ? " + " + splitItems(f.perk).map((x) => itemById(x).name).join(" + ") : ""}` : ""}</div>}
              </button>
              <button onClick={() => setPicker({ friend: f })} className="ix-pill on"><Swords size={13} style={{ verticalAlign: -2 }} /> Izzovi</button>
              <button onClick={async () => { if (await ixConfirm({ title: "Odstrani prijatelja", text: `Odstranim ${f.username} s seznama prijateljev? Prošnjo lahko kadarkoli pošlješ znova.`, ok: "Odstrani", danger: true })) rpc("remove_friend", { p_id: f.id }); }} className="ix-pill" title="Odstrani prijatelja"><X size={13} /></button>
            </div>
          )) : <div style={{ fontSize: 13.5, color: "var(--ink2)", marginTop: 4 }}>Še nimaš prijateljev. Vpiši uporabniško ime sošolca in mu pošlji prošnjo; ko jo sprejme, ga lahko izzoveš.</div>}
        </div>
        {soc && soc.online && (
          <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 13, color: "var(--ink2)", cursor: "pointer" }}>
            <input type="checkbox" checked={!soc.onlineHidden} onChange={(e) => setOnlineHidden(!e.target.checked)} />
            Prijateljem pokaži, ko sem na spletu
          </label>
        )}
      </div>

      {/* MATCHI */}
      <div className="ix-card" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
          <div className="ix-sec" style={{ color: "var(--terra)", marginBottom: 0 }}><Swords size={14} /> Arena · matchi</div>
          <button onClick={() => setPicker({})} disabled={!(soc && soc.friends && soc.friends.length)} className="ix-pill on" style={{ marginLeft: "auto" }}><Swords size={13} style={{ verticalAlign: -2 }} /> Nov match</button>
        </div>
        <div style={{ fontSize: 13.5, color: "var(--ink2)", lineHeight: 1.55 }}>Duel, trio ali četverka: vsi rešujejo ista vprašanja hkrati, napredek vidite v živo. <b style={{ color: "var(--ink)" }}>Klasika</b>: {RANKED_N} vprašanj, 100 točk za pravilen odgovor + do 50 za hitrost.{BASIC_ON && <> <b style={{ color: "var(--ink)" }}>Bitka</b>: vsi enaki s 100 HP, pravilen odgovor udari vse nasprotnike, serija ojača, kritiki podvojijo, 2 zaporedna napačna = −10 HP; vprašanja tečejo, dokler nekomu ne zmanjka HP (največ {DUEL_BATTLE_N}, {fmtTime(DUEL_BATTLE_SECONDS)}).</>}{BATTLE_ON && <> <b style={{ color: "var(--ink)" }}>Bitka z liki</b>: isto, a z liki, sposobnostmi in opremo.</>} Prekinjen match se ne šteje.</div>
        {invited.map((c) => (
          <div key={c.id} className="ix-row">
            <Swords size={16} color="var(--terra)" />
            <span style={{ flex: 1, fontSize: 14 }}><b>{c.host}</b> te vabi: {SIZE_LABEL[c.size]} · {MODE_LABEL[c.mode]} <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></span>
            {foreignCh(c) ? <a href={duelHref(c)} className="ix-pill on" style={{ textDecoration: "none" }}>Odpri ({FAC_NAME[keyFac(c.part_key)]})</a> : <button onClick={() => rpc("respond_challenge", { p_id: c.id, p_accept: true }, () => go({ view: "duel", id: c.id }))} className="ix-pill on"><Check size={13} style={{ verticalAlign: -2 }} /> Sprejmi</button>}
            <button onClick={() => rpc("respond_challenge", { p_id: c.id, p_accept: false })} className="ix-pill bad">Zavrni</button>
          </div>
        ))}
        {active.map((c) => (
          <div key={c.id} className="ix-row">
            <Zap size={16} color="var(--teal)" />
            <span style={{ flex: 1, fontSize: 14 }}>{SIZE_LABEL[c.size]} · {MODE_LABEL[c.mode]} z <b>{others(c)}</b> <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></span>
            <button onClick={() => go({ view: "duel", id: c.id })} className="ix-pill on">Odpri</button>
          </div>
        ))}
        {pendingMine.map((c) => (
          <div key={c.id} className="ix-row">
            <Clock size={16} color="var(--ink2)" />
            <span style={{ flex: 1, fontSize: 14 }}>{c.my_status === "host" ? "Čakam na odgovore" : "Sprejel si, čakamo ostale"}: <b>{others(c)}</b> <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></span>
            <button onClick={() => go({ view: "duel", id: c.id })} className="ix-pill">Odpri</button>
            {c.my_status === "host" && <button onClick={() => rpc("cancel_challenge", { p_id: c.id })} className="ix-pill">Prekliči</button>}
          </div>
        ))}
        {history.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div className="ix-chip" style={{ marginBottom: 4 }}>Zadnji matchi</div>
            {history.map((c) => { const r = resultOf(c); const me = (c.players || []).find((x) => x.user_id === uid); return (
              <div key={c.id} className="ix-row" style={{ padding: "7px 0" }}>
                <span style={{ fontSize: 13.5, flex: 1 }}><b style={{ color: r.col }}>{r.t}</b> · {SIZE_LABEL[c.size]} ({MODE_LABEL[c.mode]}) z <b>{others(c)}</b> <span style={{ color: "var(--ink2)" }}>· {c.part_name}</span></span>
                <span className="ix-chip" style={{ fontVariantNumeric: "tabular-nums" }}>{c.status === "done" && me ? (isBattle(c.mode) ? `${me.hp ?? 0} HP · ${me.correct} pravilnih` : `${me.points} t. · ${me.correct} pravilnih`) : ""} · {when(c.created_at)}</span>
                <button onClick={() => go({ view: "duel", id: c.id })} className="ix-pill" title="Podrobnosti"><ChevronRight size={13} /></button>
              </div>
            ); })}
          </div>
        )}
      </div>
      {!socErr && <LiveMatches userId={uid} go={go} />}
      {!socErr && <ArenaMeta userId={uid} go={go} />}
      <div className="ix-card" style={{ padding: "16px 18px", marginTop: 18 }}>
        <div className="ix-chip" style={{ marginBottom: 6 }}>Račun</div>
        <div style={{ fontSize: 13.5, color: "var(--ink2)", lineHeight: 1.55 }}>
          Prijavljen kot <b style={{ color: "var(--ink)" }}>{user.email}</b>. E-naslova drugi uporabniki ne vidijo. Kaj hranimo in kdo kaj vidi: <a href="#/zasebnost" style={linkBtn}>politika zasebnosti</a> · <a href="#/pogoji" style={linkBtn}>pogoji uporabe</a>.
        </div>
        <button onClick={() => deleteMyAccount(user)} className="ix-btn"
          style={{ marginTop: 12, background: "transparent", color: "var(--terra)", border: "1px solid var(--terra)", padding: "8px 14px", fontSize: 13.5 }}>
          Izbriši račun
        </button>
      </div>
    </div>
  );
}

/* XP in nivo: vrstica napredka do naslednjega nivoja. */
function XpBar({ s }) {
  const xp = (s && s.xp) || 0, lvl = (s && s.level) || levelOf(xp);
  const lo = levelXp(lvl), hi = nextLevelXp(lvl);
  const pct = hi ? Math.round(100 * (xp - lo) / (hi - lo)) : 100;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--ink2)", marginBottom: 3 }}>
        <span><b style={{ color: "var(--ink)" }}>Nivo {lvl}</b> · {xp} XP</span>
        <span>{hi ? `še ${hi - xp} XP do nivoja ${lvl + 1}` : "najvišji nivo"}</span>
      </div>
      <div className="ix-bar" style={{ height: 8 }}><span style={{ width: `${Math.max(2, Math.min(100, pct))}%`, background: "var(--teal)" }} /></div>
      <div style={{ fontSize: 11.5, color: "var(--ink2)", marginTop: 3 }}>XP: {CHARS.XP_RULES.attempt} na rešen kviz · {CHARS.XP_RULES.match} na match · {CHARS.XP_RULES.win} na zmago</div>
    </div>
  );
}
/* Battle pass: kaj se odklene na katerem nivoju (liki in oprema po vrsti). */
function BattlePass({ level }) {
  const steps = [...CHARS.CHARACTERS.map((c) => ({ lvl: c.unlock || 1, kind: "character", obj: c })), ...CHARS.ITEMS.map((it) => ({ lvl: it.unlock || 1, kind: "item", obj: it }))].sort((a, b) => a.lvl - b.lvl);
  const byLvl = {}; steps.forEach((x) => { (byLvl[x.lvl] = byLvl[x.lvl] || []).push(x); });
  const lvls = Object.keys(byLvl).map(Number).sort((a, b) => a - b);
  return (
    <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
      <div className="ix-sec" style={{ color: "var(--teal)" }}><Trophy size={14} /> Battle pass · odklepanje po nivojih</div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6 }}>
        {lvls.map((l) => {
          const open = l <= level;
          return (
            <div key={l} className="ix-card" style={{ minWidth: 118, padding: "8px 10px", opacity: open ? 1 : .55, borderColor: l === level ? "var(--terra)" : undefined, flexShrink: 0 }}>
              <div className="ix-chip" style={{ color: open ? "var(--teal)" : "var(--ink2)", marginBottom: 6 }}>{open ? "✓" : <Lock size={10} style={{ verticalAlign: -1 }} />} nivo {l}</div>
              {byLvl[l].map((x) => (
                <div key={x.obj.id} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, marginBottom: 4 }}>
                  {x.kind === "character" ? <CharArt id={x.obj.id} size={22} /> : <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", fontSize: 11 }}>🎒</span>}
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.obj.name}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
/* Matchi, ki tečejo zdaj (vsi uporabniki): klik = gledanje v živo. */
function LiveMatches({ userId, go }) {
  const [live, setLive] = useState(null);
  useEffect(() => {
    let dead = false;
    const load = () => supabase.rpc("arena_live").then(({ data, error }) => { if (!dead && !error) setLive(data || []); });
    load();
    const iv = setInterval(() => { if (document.visibilityState === "visible") load(); }, 10000);
    return () => { dead = true; clearInterval(iv); };
  }, []);
  if (!live || !live.length) return null;
  return (
    <div className="ix-card" style={{ padding: 18, marginTop: 18, borderLeft: "3px solid var(--red)" }}>
      <div className="ix-sec" style={{ color: "var(--red)" }}><Zap size={14} /> V živo zdaj ({live.length})</div>
      <div style={{ display: "grid", gap: 6 }}>
        {live.map((m) => (
          <div key={m.id} className="ix-row" style={{ padding: "6px 0", borderTop: "none" }}>
            <span style={{ flex: 1, fontSize: 13.5 }}>
              <b>{SIZE_LABEL[m.size]} · {MODE_LABEL[m.mode]}</b> <span style={{ color: "var(--ink2)" }}>· {m.part_name}</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 12px", marginTop: 2, fontSize: 12.5, color: "var(--ink2)" }}>
                {(m.players || []).map((p) => <span key={p.user_id} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{m.mode === "battle" && p.character ? <CharArt id={p.character} size={16} /> : <Pic photo={p.photo} name={p.username} size={16} />}{p.username}{p.is_me ? " (ti)" : ""}: {isBattle(m.mode) ? `${Math.max(0, p.hp || 0)} HP` : `${p.points || 0} t.`}</span>)}
              </div>
            </span>
            <button onClick={() => go({ view: "duel", id: m.id })} className="ix-pill on">{(m.players || []).some((p) => p.is_me) ? "Odpri" : "Glej"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Meta (kateri liki in oprema zmagujejo) in zgodovina vseh matchev; vidno vsem prijavljenim. */
function ArenaMeta({ userId, go }) {
  const [meta, setMeta] = useState(null);
  const [hist, setHist] = useState(null);
  const [tab, setTab] = useState(BATTLE_ON ? "meta" : "hist");
  useEffect(() => {
    let dead = false;
    supabase.rpc("arena_meta").then(({ data, error }) => { if (!dead && !error) setMeta(data); });
    supabase.rpc("arena_history", { p_limit: 30 }).then(({ data, error }) => { if (!dead && !error) setHist(data); });
    return () => { dead = true; };
  }, []);
  if (!meta && !hist) return null;
  const pct = (w, n) => (n ? Math.round(100 * w / n) : 0);
  const when = (iso) => { const dt = new Date(iso); return dt.toLocaleDateString("sl-SI", { day: "numeric", month: "numeric" }) + " " + dt.toLocaleTimeString("sl-SI", { hour: "2-digit", minute: "2-digit" }); };
  const nameOfItems = (its) => splitItems(its).map((x) => itemById(x).name).join(" + ");
  const Tbl = ({ rows, label, nameOf }) => (
    <div style={{ overflowX: "auto", marginBottom: 12 }}>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13.5 }}>
        <thead><tr style={{ color: "var(--ink2)", fontSize: 12, textAlign: "left" }}><th style={{ padding: "4px 6px" }}>{label}</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Matchi</th><th style={{ padding: "4px 6px", textAlign: "right" }}>Zmage</th><th style={{ padding: "4px 6px", textAlign: "right" }}>%</th></tr></thead>
        <tbody>{[...rows].sort((a, b) => pct(b.wins, b.matches) - pct(a.wins, a.matches) || b.matches - a.matches).map((r, k) => (
          <tr key={k} style={{ borderTop: "1px solid var(--line)" }}><td style={{ padding: "6px" }}>{nameOf(r)}</td><td style={{ padding: "6px", textAlign: "right" }}>{r.matches}</td><td style={{ padding: "6px", textAlign: "right" }}>{r.wins}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{pct(r.wins, r.matches)} %</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
  return (
    <div className="ix-card" style={{ padding: 22, marginTop: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
        <div className="ix-sec" style={{ color: "var(--ink)", marginBottom: 0 }}><BarChart3 size={14} /> {BATTLE_ON ? "Arena · meta in zgodovina vseh" : "Arena · zgodovina vseh matchev"}</div>
        {BATTLE_ON && <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <button onClick={() => setTab("meta")} className={"ix-pill" + (tab === "meta" ? " on" : "")}>Meta</button>
          <button onClick={() => setTab("hist")} className={"ix-pill" + (tab === "hist" ? " on" : "")}>Vsi matchi</button>
        </span>}
      </div>
      {tab === "meta" ? (
        !meta || !meta.matches ? <div style={{ fontSize: 13.5, color: "var(--ink2)" }}>Še ni končanih bitk. Ko jih bo nekaj, se tu pokaže, kateri liki in oprema zmagujejo.</div> : (
          <>
            <div style={{ fontSize: 13, color: "var(--ink2)", marginBottom: 10 }}>Končanih bitk: <b style={{ color: "var(--ink)" }}>{meta.matches}</b>. Delež zmag po likih, opremi in kombinacijah (vsi igralci).</div>
            <Tbl rows={meta.characters || []} label="Lik" nameOf={(r) => <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CharArt id={r.id} size={22} />{charById(r.id).name}</span>} />
            {(meta.items || []).length > 0 && <Tbl rows={meta.items} label="Oprema" nameOf={(r) => (itemById(r.id) || { name: r.id }).name} />}
            {(meta.setups || []).length > 0 && <Tbl rows={meta.setups} label="Kombinacija (≥ 2 matcha)" nameOf={(r) => `${charById(r.character).name}${r.items ? " + " + nameOfItems(r.items) : ""}`} />}
          </>
        )
      ) : (
        !hist || !hist.length ? <div style={{ fontSize: 13.5, color: "var(--ink2)" }}>Še ni končanih matchev.</div> : (
          <div>
            {hist.map((h) => (
              <div key={h.id} className="ix-row" style={{ padding: "8px 0", alignItems: "flex-start" }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ fontSize: 13.5 }}><b>{SIZE_LABEL[h.size]} · {MODE_LABEL[h.mode]}</b> <span style={{ color: "var(--ink2)" }}>· {h.part_name}</span></div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", marginTop: 4, fontSize: 13 }}>
                    {(h.players || []).map((p) => (
                      <span key={p.user_id} style={{ display: "inline-flex", alignItems: "center", gap: 5, color: p.user_id === h.winner ? "var(--teal)" : "var(--ink2)", fontWeight: p.user_id === h.winner ? 700 : 400 }}>
                        {p.user_id === h.winner && <Crown size={12} />}{h.mode === "battle" && p.character && <CharArt id={p.character} size={18} />}{p.username}{p.is_me ? " (ti)" : ""}
                        <span style={{ fontWeight: 400, color: "var(--ink2)" }}>{isBattle(h.mode) ? ` ${Math.max(0, p.hp || 0)} HP` : ` ${p.points || 0} t.`}{p.status === "left" ? " · odšel" : ""}{h.mode === "battle" && p.items ? ` · ${nameOfItems(p.items)}` : ""}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <span className="ix-chip">{h.winner_name ? `zmaga ${h.winner_name}` : "neodločeno"} · {when(h.created_at)}</span>
                {(h.players || []).some((p) => p.is_me) && <button onClick={() => go({ view: "duel", id: h.id })} className="ix-pill" title="Podrobnosti"><ChevronRight size={13} /></button>}
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

/* Napredek vseh igralcev med matchem (v živo) + zadnji dogodki. */
function DuelLive({ live }) {
  const { players, me, mode, n, events, hitFlash } = live; const fixedN = live.fixedN !== false;
  const lastEv = useRef(null);
  useEffect(() => {
    const last = events.length ? events[events.length - 1] : null;
    if (last && lastEv.current != null && last.id > lastEv.current && isBattle(mode)) {
      if (last.actor === me) { if (last.kind === "crit") sfx("crit"); else if (last.kind === "hit") sfx("hit"); else if (last.kind === "penalty") sfx("hurt"); }
      else if (last.kind === "hit" || last.kind === "crit" || last.kind === "ko") sfx("hurt");
    }
    if (last) lastEv.current = last.id;
  }, [events.length ? events[events.length - 1].id : 0]); // eslint-disable-line
  const name = (uid) => { const p = players.find((x) => x.user_id === uid); return p ? p.username : "?"; };
  const evText = (e) => {
    if (e.kind === "crit") return `💥 KRITIK! ${name(e.actor)} je zadel ${e.dmg}${e.streak > 1 ? ` (serija ${e.streak})` : ""}`;
    if (e.kind === "hit") return `⚔️ ${name(e.actor)} je zadel ${e.dmg}${e.streak > 1 ? ` (serija ${e.streak})` : ""}`;
    if (e.kind === "miss") return `✗ ${name(e.actor)} je zgrešil`;
    if (e.kind === "ko") return `☠️ ${name(e.actor)} je izločil ${e.targets && e.targets[0] ? name(e.targets[0].user_id) : ""}`;
    if (e.kind === "heal") return `🍔 ${name(e.actor)} si je povrnil ${e.dmg} HP (serija ${e.streak})`;
    if (e.kind === "penalty") return `⚠️ ${name(e.actor)}: ${e.dmg > 10 ? "vse ali nič ni uspelo" : "napačni zapored"}, −${e.dmg} HP`;
    if (e.kind === "ability") { const p = players.find((x) => x.user_id === e.actor); const ab = p && p.character && charById(p.character.id).ability; return `✨ ${name(e.actor)}: ${ab ? ab.name : "sposobnost"}${e.dmg ? ` (${e.dmg} HP)` : ""}`; }
    if (e.kind === "finish") return `🏁 ${name(e.actor)} je končal`;
    if (e.kind === "left") return `🚪 ${name(e.actor)} je odšel`;
    return "";
  };
  const feed = isBattle(mode) ? events.slice(-3).reverse() : events.filter((e) => e.kind !== "hit" && e.kind !== "miss" && e.kind !== "crit" && e.kind !== "heal" && e.kind !== "penalty").slice(-2).reverse();
  return (
    <div className="ix-card" style={{ padding: "10px 13px", marginBottom: 18, display: "grid", gap: 6 }}>
      {players.map((p) => {
        const isMe = p.user_id === me;
        const out = p.status === "left" || p.eliminated;
        const val = isBattle(mode) ? Math.max(0, p.hp || 0) / Math.max(1, p.max_hp || 100) : fixedN ? (p.answered || 0) / n : Math.min(1, (p.points || 0) / 1000);
        return (
          <div key={p.user_id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, opacity: out ? .55 : 1, transition: "box-shadow .3s", boxShadow: isMe && hitFlash ? "0 0 0 2px var(--red)" : "none", borderRadius: 6 }}>
            <span style={{ flex: "0 1 130px", minWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: isMe ? 700 : 500, display: "flex", alignItems: "center", gap: 6 }}>{p.character && p.character.id !== "basic" && <CharArt id={p.character.id} size={22} />}<span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{p.username}{isMe ? " (ti)" : ""}</span></span>
            <span className="ix-bar" style={{ flex: "1 1 60px", minWidth: 40, height: isBattle(mode) ? 9 : 6 }}><span style={{ width: `${Math.round(val * 100)}%`, background: isBattle(mode) ? (val > .5 ? "var(--teal)" : val > .25 ? "var(--terra)" : "var(--red)") : isMe ? "var(--terra)" : "var(--teal)" }} /></span>
            <span style={{ flex: "0 0 auto", minWidth: 90, textAlign: "right", color: "var(--ink2)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", fontSize: 12.5 }}>
              {isBattle(mode) ? <><b style={{ color: "var(--ink)" }}>{Math.max(0, p.hp || 0)} HP</b> · {p.correct || 0}/{p.answered || 0} ✓</> : <>{fixedN ? `${p.answered || 0}/${n}` : `${p.correct || 0}/${p.answered || 0} ✓`} · <b style={{ color: "var(--ink)" }}>{p.points || 0} t.</b></>}
              {p.status === "left" ? " · predal" : p.eliminated ? " · izločen" : p.finished ? " · končal" : ""}
            </span>
          </div>
        );
      })}
      {feed.length > 0 && <div style={{ borderTop: "1px solid var(--line)", paddingTop: 6, display: "grid", gap: 2 }}>{feed.map((e) => <div key={e.id} className="ix-fade" style={{ fontSize: 12.5, color: e.actor === me ? "var(--ink)" : "var(--ink2)" }}>{evText(e)}</div>)}</div>}
    </div>
  );
}

/* ---- MATCH: povabilo -> lobby (lik) -> odštevanje -> QuizView v načinu duel -> rezultat ---- */
function DuelView({ route, go, userId, formulas, soc, setNavGuard }) {
  const id = route.id;
  const [st, setSt] = useState(null);
  const [err, setErr] = useState(null);
  const [wrong, setWrong] = useState([]);
  const [localDone, setLocalDone] = useState(false);
  const [tick, setTick] = useState(0);
  const [busy, setBusy] = useState(false);
  const [hitFlash, setHitFlash] = useState(false);
  const [pick, setPick] = useState(null);   // lik za to bitko {character, items}
  const [hintsLeft, setHintsLeft] = useState(null);   // plonkci (iz opreme), štejemo lokalno
  const offset = useRef(0);
  const stRef = useRef(null);
  const hpRef = useRef(null);
  const now = useCallback(() => Date.now() - offset.current, []);
  const applySt = useCallback((data) => {
    if (!data) return;
    offset.current = Date.now() - Date.parse(data.server_now);
    const me = (data.players || []).find((p) => p.user_id === userId);
    if (me && hpRef.current != null && me.hp != null && me.hp < hpRef.current) { setHitFlash(true); setTimeout(() => setHitFlash(false), 500); }
    hpRef.current = me ? me.hp : null;
    stRef.current = data; setSt(data);
  }, [userId]);
  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("duel_state", { p_id: id });
    if (error) { setErr(rpcErr(error)); return null; }
    if (!data) { setErr("Tega matcha ni (ali nisi igralec)."); return null; }
    setErr(null); applySt(data); return data;
  }, [id, applySt]);
  useEffect(() => {
    let alive = true;
    setSt(null); setWrong([]); setLocalDone(false); stRef.current = null; hpRef.current = null;
    load().then((d) => { if (alive && d && d.status === "accepted") supabase.rpc("settle_challenge", { p_id: id }).then(() => { if (alive) load(); }); });
    const ch = supabase.channel("duel:" + id)
      .on("postgres_changes", { event: "*", schema: "public", table: "challenges", filter: "id=eq." + id }, () => load())
      .on("postgres_changes", { event: "*", schema: "public", table: "challenge_players", filter: "challenge_id=eq." + id }, () => load())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "challenge_events", filter: "challenge_id=eq." + id }, () => load())
      .subscribe();
    const iv = setInterval(() => { const s = stRef.current; if (alive && document.visibilityState === "visible" && s && (s.status === "pending" || s.status === "accepted")) load(); }, 5000);
    return () => { alive = false; clearInterval(iv); supabase.removeChannel(ch); };
  }, [id, load]);
  // odhod s strani po "Pripravljen" in pred koncem = predaja (poraz zate, zmaga nasprotniku)
  useEffect(() => () => {
    const s = stRef.current; if (!s || s.status !== "accepted") return;
    const me = (s.players || []).find((p) => p.user_id === userId); if (!me || !me.ready_at || me.finished) return;
    supabase.rpc("abandon_challenge", { p_id: id }).then(() => {});
  }, [id, userId]);
  // zvok ob koncu
  const doneSfx = useRef(false);
  useEffect(() => {
    if (!st || st.status !== "done" || doneSfx.current) return;
    const mine = (st.players || []).some((p) => p.user_id === userId);
    if (mine) { doneSfx.current = true; sfx(st.winner === userId ? "win" : "lose"); }
  }, [st && st.status]); // eslint-disable-line

  const players = (st && st.players) || [];
  const activeP = players.filter((p) => p.status === "host" || p.status === "accepted");
  const me = players.find((p) => p.user_id === userId) || null;
  const others = players.filter((p) => p.user_id !== userId);
  const nameOf = (uid) => { const p = players.find((x) => x.user_id === uid); return p ? p.username : "?"; };
  const startAt = st && st.start_at ? Date.parse(st.start_at) : null;
  const endAt = startAt ? startAt + st.seconds_limit * 1000 : null;
  const res = useMemo(() => (st ? resolveDuel(st) : null), [st && st.part_key, st && JSON.stringify(st.question_ids)]); // eslint-disable-line
  const n = st ? (st.question_ids || []).length : 0;
  const battle = st && isBattle(st.mode);        // HP, dogodki
  const pro = st && st.mode === "battle";          // izbira lika, oprema, sposobnosti
  const running = st && st.status === "accepted" && startAt && now() >= startAt;
  const countdown = st && st.status === "accepted" && startAt && now() < startAt;
  const spectator = st && st.is_player === false;
  // med matchem odhod s strani zahteva potrditev (predaja)
  const guardOn = !!(st && st.status === "accepted" && me && me.ready_at && !me.finished && !localDone && !spectator);
  useEffect(() => {
    if (!setNavGuard) return;
    if (guardOn) setNavGuard({ hash: "#/izziv/" + id, ask: () => ixConfirm({ title: "Zapusti match", text: startAt ? "Zapustiš match? To je predaja: ti poraz, nasprotnik zmaga." : "Zapustiš pripravo? Match se zate konča.", ok: "Zapusti", danger: true }) });
    else setNavGuard(null);
    return () => setNavGuard(null);
  }, [guardOn, id, startAt]); // eslint-disable-line
  useEffect(() => {
    if (!guardOn || !startAt) return;
    const h = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [guardOn, startAt]);
  const prof = (soc && soc.profile) || {};
  const myLevel = (soc && soc.record && soc.record.level) || 1;
  const myPick = pick || { character: unlocked(myLevel, charById(prof.character)) ? (prof.character || CHARS.CHARACTERS[0].id) : CHARS.CHARACTERS[0].id, items: splitItems(prof.perk).filter((x) => unlocked(myLevel, itemById(x))) };
  useEffect(() => { if (hintsLeft == null && me && me.character) setHintsLeft(me.character.hints || 0); }, [me && me.character]); // eslint-disable-line
  useEffect(() => { if (!countdown) return; const t = setInterval(() => setTick((x) => x + 1), 200); return () => clearInterval(t); }, [countdown]);
  // ko sem končal, drugi pa ne: po izteku časa (+grace) zaključi strežnik
  useEffect(() => {
    if (!st || st.status !== "accepted" || !me || !me.finished || !endAt) return;
    if (activeP.every((p) => p.finished)) return;
    const t = setTimeout(() => supabase.rpc("settle_challenge", { p_id: id }).then(() => load()), Math.max(500, endAt + DUEL_GRACE * 1000 - now()));
    return () => clearTimeout(t);
  }, [st && st.status, me && me.finished, activeP.filter((p) => p.finished).length, endAt]); // eslint-disable-line

  async function act(fn, args, after) {
    setBusy(true);
    const { data, error } = await supabase.rpc(fn, args || { p_id: id });
    setBusy(false);
    if (error) { setErr(rpcErr(error)); return; }
    if (data && data.server_now) applySt(data); else await load();
    if (after) after();
  }
  function onAnswer(ok, entry, mult) {
    if (!ok && entry) setWrong((w) => [...w, entry]);
    const base = { p_id: id, p_ok: !!ok };
    const call = (args) => supabase.rpc("duel_answer", args);
    (mult && mult !== 1 ? call({ ...base, p_mult: mult }) : call(base)).then(({ data, error }) => {
      if (error && mult && mult !== 1 && /p_mult|duel_answer\(/.test(error.message || "")) return call(base);   // strežnik še brez množitelja
      return { data, error };
    }).then(({ data, error }) => { if (error) setErr(rpcErr(error)); applySt(data); });
  }
  function onFinish() {
    setLocalDone(true);
    supabase.rpc("duel_finish", { p_id: id }).then(({ data, error }) => { if (error) setErr(rpcErr(error)); applySt(data); });
  }
  function leave() {
    const msg = !startAt ? "Zapustiš pripravo? Match se zate konča." : activeP.length > 2 ? "Zapustiš match? To je predaja: zate poraz, ostali nadaljujejo." : "Zapustiš match? To je predaja: ti poraz, nasprotnik zmaga.";
    ixConfirm({ title: "Zapusti match", text: msg, ok: "Zapusti", danger: true }).then((ok) => { if (ok) act("abandon_challenge"); });
  }
  async function rematch() {
    if (!res || res.error) return;
    setBusy(true);
    const r = await createChallenge(activeP.filter((p) => p.user_id !== userId).map((p) => p.user_id), res.sem, res.subj, res.part, st.mode, st.win_rule === "time" ? (st.seconds_limit <= 300 ? "t5" : "t10") : st.win_rule === "points" ? "p1000" : (st.question_ids || []).length >= 20 ? "q20" : "q10");
    setBusy(false);
    if (r.error) { setErr(r.error); return; }
    go({ view: "duel", id: r.id });
  }
  const back = () => go({ view: "profile" });
  const Back = () => (
    <button onClick={back} className="ix-chip" style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
      <ChevronLeft size={15} /> Profil in arena
    </button>
  );
  const btn = (bg) => ({ background: bg, color: bg === "transparent" ? "var(--ink)" : "#fff", border: `1px solid ${bg === "transparent" ? "var(--ink)" : bg}`, padding: "11px 18px", display: "inline-flex", alignItems: "center", gap: 7 });

  if (err && !st) return <div className="ix-fade"><Back /><div className="ix-card" style={{ padding: 22, fontSize: 14, color: "var(--ink2)" }}>{err}</div></div>;
  if (!st) return <div className="ix-fade"><Back /><div style={{ textAlign: "center", color: "var(--ink2)", padding: "10vh 0", fontSize: 15 }}>Nalagam match…</div></div>;

  const title = `${SIZE_LABEL[st.size] || "Match"} · ${MODE_LABEL[st.mode]}${st.mode === "classic" ? " · " + winRuleText(st) : ""}`;
  const liveObj = { players: activeP.length ? activeP : players, me: userId, mode: st.mode, n, fixedN: st.mode === "classic" && st.win_rule === "questions", events: st.events || [], hitFlash };

  // GLEDALEC: nisem igralec; vidim napredek, dogodke in vprašanja, pri katerih so igralci
  if (spectator && (running || countdown || st.status === "done")) {
    const left = endAt ? Math.max(0, Math.ceil((endAt - now()) / 1000)) : 0;
    return (
      <div className="ix-fade">
        <Back />
        <div className="ix-card" style={{ padding: 22, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 10, flexWrap: "wrap" }}>
            <Swords size={20} color="var(--terra)" />
            <div style={{ flex: 1 }}><h2 className="ix-serif" style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>{title}</h2><div className="ix-chip" style={{ marginTop: 2 }}>{st.part_name} · {st.status === "done" ? "končano" : "v živo"}</div></div>
            {st.status !== "done" && running && <span className="ix-chip" style={{ color: left <= 60 ? "var(--red)" : "var(--teal)", fontVariantNumeric: "tabular-nums" }}>⏱ {fmtTime(left)}</span>}
          </div>
          {st.status === "done" && <div className="ix-serif" style={{ fontSize: 24, fontWeight: 900, margin: "0 0 10px" }}>{st.winner ? `Zmagal je ${nameOf(st.winner)}.` : "Neodločeno."}</div>}
          <DuelLive live={liveObj} />
          {st.status !== "done" && res && !res.error && activeP.map((p) => {
            const q = res.questions[Math.min(p.answered || 0, res.questions.length - 1)];
            return q && !p.finished ? (
              <div key={p.user_id} className="ix-card" style={{ padding: "10px 13px", marginBottom: 8 }}>
                <div className="ix-chip" style={{ marginBottom: 4 }}>{p.username} · vprašanje {(p.answered || 0) + 1}</div>
                <div style={{ fontSize: 14, lineHeight: 1.4 }}>{serifBars(q.q)}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: 4 }}>{(q.options || []).map((o, k) => `${"ABCDEF"[k]}) ${o}`).join("  ·  ")}</div>
              </div>
            ) : null;
          })}
        </div>
      </div>
    );
  }

  // MATCH TEČE (jaz še nisem končal)
  if (running && me && me.ready_at && !me.finished && !localDone && res && !res.error) {
    const duel = {
      questions: res.questions, resumeAnswered: me.answered || 0, resumeCorrect: me.correct || 0,
      left: () => Math.max(0, Math.ceil((endAt - now()) / 1000)),
      onAnswer, onFinish, onLeave: leave, live: liveObj,
      hints: hintsLeft || 0, useHint: () => { if (!hintsLeft) return false; setHintsLeft((h) => h - 1); return true; },
      ability: pro && me.character && me.character.ability ? { id: me.character.ability, ...(charById(me.character.id).ability || {}), active: ACTIVE_ABILITIES.includes(me.character.ability), used: !!me.ability_used, armed: !!me.boost } : null,
      useAbility: async () => { const { data, error } = await supabase.rpc("duel_ability", { p_id: id }); if (error) { setErr(rpcErr(error)); return null; } applySt(data); return me.character.ability; },
    };
    return (
      <>
        <QuizView key={id} route={{ view: "quiz", sem: res.sem.id, subj: res.subj.id, part: res.part.id, deck: "__1v1" }} go={go} record={() => {}} userId={userId} duel={duel} />
        {formulas && RANKED_FORMULAS.indexOf(res.subj.id) >= 0 && <FormulaDock key={res.subj.id} subjId={res.subj.id} />}
      </>
    );
  }

  const myFin = !!(me && me.finished) || localDone;
  const leftP = players.filter((p) => p.status === "left");
  const sorted = [...activeP].sort((a, b) => battle
    ? ((b.eliminated ? 0 : 1) - (a.eliminated ? 0 : 1)) || ((b.hp || 0) - (a.hp || 0)) || (b.correct - a.correct) || ((a.seconds ?? 9e9) - (b.seconds ?? 9e9))
    : ((b.points || 0) - (a.points || 0)) || (b.correct - a.correct) || ((a.seconds ?? 9e9) - (b.seconds ?? 9e9))).concat(leftP);
  const fixedN = st.mode === "classic" && st.win_rule === "questions";   // sicer (čas, točke, bitka) štejemo odgovorjena
  const stLabel = { pending: "povabilo", accepted: running ? "match" : countdown ? "začenja se" : "priprava", done: "rezultat", declined: "zavrnjeno", cancelled: "preklicano", abandoned: "prekinjeno" }[st.status];

  return (
    <div className="ix-fade">
      <Back />
      <div className="ix-card" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 6 }}>
          <Swords size={20} color="var(--terra)" />
          <div><h2 className="ix-serif" style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>{title}</h2><div className="ix-chip" style={{ marginTop: 2 }}>{st.part_name} · {stLabel}</div></div>
        </div>
        {err && <div style={{ color: "var(--terra)", fontSize: 13, margin: "8px 0" }}>{err}</div>}
        {res && res.error && st.status !== "done" && <div style={{ color: "var(--terra)", fontSize: 13.5, margin: "8px 0" }}>{res.error}{res.foreign && <> <a href={res.foreign} style={{ color: "var(--terra)", fontWeight: 700 }}>Odpri ga tam</a></>}</div>}

        {/* igralci in njihov status (povabilo / lobby) */}
        {(st.status === "pending" || (st.status === "accepted" && !startAt)) && (
          <div style={{ margin: "12px 0", display: "grid", gap: 4 }}>
            {players.filter((p) => p.status !== "declined" || st.status === "pending").map((p) => (
              <div key={p.user_id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                <span style={{ width: 26, display: "grid", placeItems: "center" }}>{p.character && pro ? <CharArt id={p.character.id} size={26} /> : p.user_id === userId && pro ? <CharArt id={myPick.character} size={26} /> : <Pic photo={p.photo} name={p.username} size={24} />}</span>
                <b>{p.username}{p.user_id === userId ? " (ti)" : ""}</b>
                <span className="ix-chip" style={{ color: p.status === "declined" ? "var(--red)" : p.ready_at ? "var(--teal)" : "var(--ink2)" }}>
                  {p.status === "host" ? (st.status === "pending" ? "gostitelj" : p.ready_at ? "pripravljen" : "gostitelj · še ni pripravljen") : p.status === "invited" ? "čaka na odgovor" : p.status === "declined" ? "zavrnil" : p.status === "left" ? "odšel" : p.ready_at ? "pripravljen" : (st.status === "pending" ? "sprejel" : "še ni pripravljen")}
                </span>
              </div>
            ))}
          </div>
        )}

        {st.status === "pending" && me && me.status === "host" && (
          <div style={{ marginTop: 8, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <p style={{ color: "var(--ink2)", fontSize: 14, margin: 0, flexBasis: "100%" }}>Ko odgovorijo vsi povabljeni, se match sam premakne v pripravo. Lahko pa začneš že s tistimi, ki so sprejeli.</p>
            {players.some((p) => p.status === "accepted") && <button onClick={() => act("start_lobby")} disabled={busy} className="ix-btn" style={btn("var(--teal)")}><Zap size={16} /> Začni s tistimi, ki so sprejeli</button>}
            <button onClick={() => act("cancel_challenge", null, back)} disabled={busy} className="ix-btn" style={btn("transparent")}>Prekliči izziv</button>
          </div>
        )}
        {st.status === "pending" && me && me.status === "invited" && (
          <div style={{ marginTop: 8 }}>
            <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 14px" }}><b style={{ color: "var(--ink)" }}>{nameOf(st.host)}</b> te vabi v {SIZE_LABEL[st.size]}: {battle ? `do ${n} istih vprašanj` : `${n} istih vprašanj`}, {fmtTime(st.seconds_limit)} časa, brez razlag in slovarčka. {pro ? "Bitka z liki: vprašanja tečejo, dokler nekomu ne zmanjka HP; pravilen odgovor udari vse nasprotnike; izbereš lik in opremo. 2 zaporedna napačna = −10 HP." : battle ? "Bitka do 0 HP: vsi imate 100 HP, pravilen odgovor udari vse nasprotnike, vsak 3. zaporedni pravilni vrne 5 HP. 2 zaporedna napačna = −10 HP." : "Klasika: 100 točk za pravilen odgovor + do 50 za hitrost."}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={() => act("respond_challenge", { p_id: id, p_accept: true })} disabled={busy || !!(res && res.error)} className="ix-btn" style={btn("var(--teal)")}><Check size={16} /> Sprejmi</button>
              <button onClick={() => act("respond_challenge", { p_id: id, p_accept: false }, back)} disabled={busy} className="ix-btn" style={btn("transparent")}>Zavrni</button>
            </div>
          </div>
        )}
        {st.status === "pending" && me && me.status === "accepted" && <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "8px 0 0" }}>Sprejel si. Čakamo še na ostale; ko odgovorijo (ali gostitelj začne), te aplikacija sama pripelje v pripravo.</p>}
        {st.status === "pending" && me && me.status === "declined" && <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "8px 0 0" }}>Povabilo si zavrnil.</p>}
        {(st.status === "declined" || st.status === "cancelled") && (
          <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "14px 0 0" }}>{st.status === "declined" ? "Nihče ni sprejel povabila; match odpade." : (st.host === userId ? "Izziv si preklical." : `${nameOf(st.host)} je izziv preklical.`)}</p>
        )}
        {st.status === "abandoned" && (
          <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "14px 0 0" }}>Match je bil prekinjen{st.abandoned_by ? (st.abandoned_by === userId ? " (ti)" : ` (${nameOf(st.abandoned_by)})`) : ""} in se ne šteje.</p>
        )}

        {st.status === "accepted" && !startAt && me && (me.status === "host" || me.status === "accepted") && (
          <div style={{ marginTop: 8 }}>
            {!me.ready_at ? (
              <>
                <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 6px" }}>{battle ? `Do ${n} vprašanj (konec, ko nekomu zmanjka HP)` : `${n} vprašanj`}, {fmtTime(st.seconds_limit)}. Match začne 3 sekunde po tem, ko so pripravljeni vsi.</p>
                <p style={{ color: "var(--ink2)", fontSize: 13, margin: "0 0 14px" }}>Ko klikneš »Pripravljen«, se odhod s strani šteje kot odhod iz matcha (zate ne šteje{activeP.length > 2 ? ", ostali nadaljujejo" : ""}).</p>
                {pro && (
                  <div style={{ marginBottom: 16 }}>
                    <div className="ix-chip" style={{ color: "var(--terra)", marginBottom: 8 }}>Tvoj lik in oprema za to bitko</div>
                    <CharPicker compact character={myPick.character} items={myPick.items} onChange={(c, its) => setPick({ character: c, items: its })} level={(soc && soc.record && soc.record.level) || 1} />
                  </div>
                )}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button onClick={() => act("duel_ready", { p_id: id, p_character: pro ? charBuild(myPick.character, myPick.items) : null })} disabled={busy || !!(res && res.error)} className="ix-btn" style={btn("var(--teal)")}><Zap size={16} /> Pripravljen sem</button>
                  <button onClick={leave} disabled={busy} className="ix-btn" style={btn("transparent")}>{activeP.length > 2 ? "Zapusti" : "Prekini"}</button>
                </div>
              </>
            ) : (
              <>
                <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}><Clock size={16} /> Pripravljen si. Čakam na: <b style={{ color: "var(--ink)" }}>{activeP.filter((p) => !p.ready_at).map((p) => p.username).join(", ") || "…"}</b></p>
                <button onClick={leave} disabled={busy} className="ix-btn" style={btn("transparent")}>{activeP.length > 2 ? "Zapusti" : "Prekini"}</button>
              </>
            )}
          </div>
        )}
        {countdown && (
          <div style={{ textAlign: "center", padding: "18px 0 6px" }}>
            <div className="ix-chip">začne čez</div>
            <div className="ix-serif" style={{ fontSize: 64, fontWeight: 900, lineHeight: 1 }}>{Math.max(1, Math.ceil((startAt - now()) / 1000))}</div>
          </div>
        )}
        {running && me && !me.ready_at && <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "14px 0 0" }}>Match že teče brez tebe (nisi kliknil »Pripravljen«).</p>}
        {st.status === "accepted" && me && me.status === "left" && <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "14px 0 0" }}>Match si predal (poraz). Ostali nadaljujejo.</p>}
        {spectator && !running && !countdown && st.status !== "done" && <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "14px 0 0" }}>Nisi igralec tega matcha. Ko se začne, ga lahko gledaš v živo.</p>}

        {(myFin || st.status === "done") && (
          <div style={{ marginTop: 16 }}>
            {st.status === "done" ? (
              <div className="ix-serif" style={{ fontSize: 30, fontWeight: 900, margin: "4px 0 12px", color: st.winner === userId ? "var(--teal)" : st.winner ? "var(--red)" : "var(--ink)" }}>
                {st.winner === userId ? "Zmagal si! 🏆" : st.winner ? `Zmagal je ${nameOf(st.winner)}.${me && me.status === "left" ? " Predal si." : ""}` : "Neodločeno."}
              </div>
            ) : (
              <p style={{ color: "var(--ink2)", fontSize: 14.5, margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}><Clock size={16} /> {me && me.eliminated ? "Izločen si. " : "Končal si. "}Čakam, da končajo: {activeP.filter((p) => !p.finished).map((p) => `${p.username} (${p.answered || 0}${battle ? "" : "/" + n})`).join(", ") || "…"}</p>
            )}
            <div style={{ display: "grid", gap: 8 }}>
              {sorted.map((p, k) => {
                const isMe = p.user_id === userId, win = st.status === "done" && st.winner === p.user_id;
                return (
                  <div key={p.user_id} className="ix-card" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 12, borderLeft: `3px solid ${isMe ? "var(--terra)" : "var(--teal)"}`, background: win ? "var(--okbg)" : undefined, opacity: p.status === "left" ? .6 : 1 }}>
                    <span className="ix-serif" style={{ fontSize: 20, fontWeight: 900, width: 26, color: "var(--ink2)" }}>{k + 1}.</span>
                    {p.character && pro ? <CharArt id={p.character.id} size={34} /> : <Pic photo={p.photo} name={p.username} size={34} />}
                    <div style={{ flex: 1, minWidth: 120 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 6 }}>{win && <Crown size={14} color="var(--teal)" />}{p.username}{isMe ? " (ti)" : ""}</div>
                      <div className="ix-chip">{p.status === "left" ? "predal" : p.eliminated ? "izločen" : p.finished && p.seconds != null ? `čas ${fmtTime(p.seconds)}` : p.finished ? "končal" : `odgovoril ${p.answered || 0}/${n}`}{battle && p.max_streak > 1 ? ` · najdaljša serija ${p.max_streak}` : ""}{battle && p.dmg_dealt ? ` · škoda ${p.dmg_dealt}` : ""}{pro && p.character && p.character.items ? ` · ${splitItems(p.character.items).map((x) => itemById(x).name).join(", ")}` : ""}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="ix-serif" style={{ fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{battle ? <>{Math.max(0, p.hp || 0)}<span style={{ fontSize: 12, color: "var(--ink2)" }}> HP</span></> : <>{p.points || 0}<span style={{ fontSize: 12, color: "var(--ink2)" }}> t.</span></>}</div>
                      <div className="ix-chip">{p.correct || 0} / {fixedN ? n : (p.answered || 0)} pravilnih{p.status === "left" ? " · predal" : ""}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            {st.status === "done" && (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
                <button onClick={rematch} disabled={busy || !res || !!res.error} className="ix-btn" style={btn("var(--terra)")}><Swords size={16} /> Revanša</button>
                <button onClick={back} className="ix-btn" style={btn("transparent")}>Nazaj na profil</button>
              </div>
            )}
          </div>
        )}
      </div>
      {myFin && battle && st.status !== "done" && <DuelLive live={liveObj} />}
      {wrong.length > 0 && <WrongReview wrong={wrong} />}
    </div>
  );
}

function FlashcardsView({ route, go, record }) {
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  const part = subj.parts.find((p) => p.id === route.part);
  const deck = (part.flashcards || []).find((d) => d.id === route.deck);
  const key = `${sem.id}/${subj.id}/${part.id}/${deck.id}`;
  const backToPart = () => go({ view: "part", sem: sem.id, subj: subj.id, part: part.id });

  const [seed, setSeed] = useState(0);
  const order = useMemo(() => shuffle(deck.cards), [deck, seed]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [done, setDone] = useState(false);
  const saved = useRef(false);

  const card = order[i];

  // Tipkovnica: presledek / Enter obrne, ← ali 1 = še ne znam, → ali 2 = znam, R ponovi
  const kb = useRef({});
  useEffect(() => {
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const t = e.target, tag = t && t.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
      const st = kb.current, k = e.key;
      if (st.done) { if (k === "r" || k === "R") { e.preventDefault(); st.restart(); } return; }
      if (k === " " || k === "Enter") { e.preventDefault(); st.flip(); return; }
      if (!st.flipped) return;
      if (k === "ArrowLeft" || k === "1") { e.preventDefault(); st.advance(false); }
      else if (k === "ArrowRight" || k === "2") { e.preventDefault(); st.advance(true); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  kb.current = { done, flipped, restart, advance, flip: () => setFlipped((f) => !f) };

  function advance(wasKnown) {
    const nk = known + (wasKnown ? 1 : 0);
    if (wasKnown) setKnown(nk);
    if (i + 1 >= order.length) {
      if (!saved.current) { saved.current = true; record(key, { pct: Math.round((nk / order.length) * 100), correct: nk, total: order.length }); }
      setDone(true);
    } else { setI(i + 1); setFlipped(false); }
  }
  function restart() { saved.current = false; setSeed((s) => s + 1); setI(0); setFlipped(false); setKnown(0); setDone(false); }

  if (done) {
    const pct = Math.round((known / order.length) * 100);
    return (
      <div className="ix-fade">
        <div className="ix-card" style={{ padding: 26, textAlign: "center" }}>
          <Brain size={34} color="var(--teal)" />
          <div className="ix-serif" style={{ fontSize: 46, fontWeight: 900, margin: "8px 0 2px" }}>{pct}%</div>
          <div className="ix-chip">{known} / {order.length} znanih · {deck.name}</div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
            <button onClick={restart} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "11px 18px", display: "flex", alignItems: "center", gap: 7 }}>
              <Shuffle size={16} /> Premešaj znova
            </button>
            <button onClick={backToPart} className="ix-btn" style={{ background: "transparent", color: "var(--ink)", border: "1px solid var(--ink)", padding: "11px 18px" }}>
              Nazaj na kolokvij
            </button>
          </div>
          <div className="ix-kbdhint" style={{ justifyContent: "center" }}><span><kbd className="ix-kbd">R</kbd> premešaj znova</span></div>
        </div>
      </div>
    );
  }

  return (
    <div className="ix-fade">
      <button onClick={backToPart} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 14 }}>
        <ChevronLeft size={15} /> {part.name}
      </button>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span className="ix-chip">{deck.name}</span>
        <span className="ix-chip">{i + 1} / {order.length} · znanih {known}</span>
      </div>
      <div className="ix-bar" style={{ marginBottom: 18 }}><span style={{ width: `${(i / order.length) * 100}%` }} /></div>

      <div className="ix-flip" style={{ height: card.svg ? 380 : 280 }} onClick={() => setFlipped((f) => !f)}>
        <div className={"ix-flip-inner" + (flipped ? " flipped" : "")}>
          <div className="ix-face">
            <span className="ix-chip" style={{ marginBottom: 12 }}>Pojem</span>
            <div className="ix-serif" style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.25 }}>{tx(serifBars(card.front))}</div>
            <span className="ix-chip" style={{ marginTop: 18, opacity: .7 }}>klikni za odgovor</span>
          </div>
          <div className="ix-face back">
            <span className="ix-chip" style={{ marginBottom: 12, color: "var(--teal)" }}>Odgovor</span>
            <div style={{ fontSize: card.svg ? 14.5 : 16.5, lineHeight: 1.5 }}>{tx(card.back)}</div>
            {card.svg && <div style={{ marginTop: 12, width: "100%", maxHeight: 150, display: "flex", justifyContent: "center" }} dangerouslySetInnerHTML={{ __html: card.svg }} />}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18, justifyContent: "center", flexWrap: "wrap" }}>
        {!flipped ? (
          <button onClick={() => setFlipped(true)} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "12px 22px", display: "flex", alignItems: "center", gap: 8 }}>
            <RotateCcw size={16} /> Obrni
          </button>
        ) : (
          <>
            <button onClick={() => advance(false)} className="ix-btn" style={{ background: "transparent", color: "var(--red)", border: "1px solid var(--red)", padding: "12px 20px", display: "flex", alignItems: "center", gap: 7 }}>
              <X size={16} /> Še ne znam
            </button>
            <button onClick={() => advance(true)} className="ix-btn" style={{ background: "var(--teal)", color: "#fff", border: "1px solid var(--teal)", padding: "12px 20px", display: "flex", alignItems: "center", gap: 7 }}>
              <Check size={16} /> Znam
            </button>
          </>
        )}
      </div>
      <div className="ix-kbdhint" style={{ justifyContent: "center" }}>
        {!flipped
          ? <span><kbd className="ix-kbd">presledek</kbd> obrni</span>
          : <><span><kbd className="ix-kbd">←</kbd> še ne znam</span><span><kbd className="ix-kbd">→</kbd> znam</span></>}
      </div>
    </div>
  );
}

function StatsView({ route, stats, go, comm, userId }) {
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  return (
    <div className="ix-fade">
      <button onClick={() => go({ view: "subject", sem: sem.id, subj: subj.id })} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 16 }}>
        <ChevronLeft size={15} /> {subj.name}
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <BarChart3 size={22} color="var(--teal)" />
        <h1 className="ix-serif" style={{ fontSize: 26, fontWeight: 900, margin: 0, letterSpacing: "-.02em" }}>Statistika · {subj.name}</h1>
      </div>
      <SubjectStats sem={sem} subj={subj} stats={stats} comm={comm} userId={userId} />
    </div>
  );
}

/* Statistika predmeta (ista komponenta na strani predmeta, strnjeno, in na strani »Statistika«, v celoti):
   poskusi, povprečje, kompleti, čas učenja (skupaj in zadnjih 7 dni) ter seznam kvizov in kompletov s trendom. */
function subjStatRows(sem, subj, stats, comm) {
  const rows = [];
  subj.parts.forEach((p) => {
    p.decks.forEach((d) => { const ds = deckStats(stats, `${sem.id}/${subj.id}/${p.id}/${d.id}`); if (ds) rows.push({ part: p.name, name: d.name, kind: "Kviz", ds, c: commDeck(comm, `${sem.id}/${subj.id}/${p.id}/${d.id}`) }); });
    mixDecksOf(p).forEach((d) => { const ds = deckStats(stats, `${sem.id}/${subj.id}/${p.id}/${d.id}`); if (ds) rows.push({ part: p.name, name: d.name, kind: d.id === "__ranked" ? "Ranked" : "Mešani", ds, c: commDeck(comm, `${sem.id}/${subj.id}/${p.id}/${d.id}`) }); });
    (p.flashcards || []).forEach((d) => { const ds = deckStats(stats, `${sem.id}/${subj.id}/${p.id}/${d.id}`); if (ds) rows.push({ part: p.name, name: d.name, kind: "Kartice", ds, c: commDeck(comm, `${sem.id}/${subj.id}/${p.id}/${d.id}`) }); });
  });
  return rows;
}
function SubjectStats({ sem, subj, stats, comm, userId, compact }) {
  const [open, setOpen] = useState(!compact);
  const rows = subjStatRows(sem, subj, stats, comm);
  const totalAttempts = rows.reduce((n, r) => n + r.ds.n, 0);
  const overallAvg = rows.length ? Math.round(rows.reduce((s, r) => s + r.ds.avg, 0) / rows.length) : 0;
  const tm = TIME_ON ? timeOf(userId, `${sem.id}/${subj.id}`) : null;
  const est = TIME_ON ? quizTimeEstimate(stats, `${sem.id}/${subj.id}/`, tm && tm.first) : 0;
  const T = compact ? MiniStat : Stat;
  const tiles = (
    <div style={compact ? { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 8, marginBottom: 12 } : { display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
      <T big={totalAttempts} label="poskusov" />
      <T big={rows.length ? overallAvg + "%" : "–"} label="povprečje" />
      <T big={rows.length} label="kvizov/kompletov" />
      {tm && <T big={fmtDur(tm.total)} label={"čas učenja · 7 dni: " + fmtDur(tm.week)} />}
    </div>
  );
  const timeNote = tm && (est >= 60 || tm.first) ? (
    <div className="ix-chip" style={{ marginBottom: 12, lineHeight: 1.5 }}>
      <Clock size={12} style={{ verticalAlign: -2 }} /> Čas učenja se meri na tej napravi{tm.first ? ` od ${tm.first.split("-").reverse().join(". ").replace(/^0/, "")}` : ""} (kvizi, zapiski, kartice, poslušanje; samo aktivno).
      {est >= 60 ? ` Ocena časa kvizov pred tem: ${fmtDur(est)}.` : ""}
    </div>
  ) : null;
  const list = rows.length === 0 ? (
    <div className="ix-card" style={{ padding: 16 }}><span className="ix-chip">Še ni poskusov.</span></div>
  ) : (
    <div style={{ display: "grid", gap: 10 }}>
      {rows.map((r, k) => (
        <div key={k} className="ix-card" style={{ padding: "14px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{r.name}</div>
              <div className="ix-chip" style={{ marginTop: 2 }}>{r.kind} · {r.part} · {r.ds.n}×</div>
            </div>
            <div className="ix-serif" style={{ fontSize: 26, fontWeight: 900, color: "var(--teal)" }}>{r.ds.best}%</div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
            <div className="ix-spark" style={{ flex: 1 }}>
              {r.ds.recent.map((v, j) => (<i key={j} style={{ height: `${Math.max(8, v)}%`, opacity: 0.4 + 0.6 * (j + 1) / r.ds.recent.length }} title={v + "%"} />))}
            </div>
            <div className="ix-chip">povp. {r.ds.avg}% · zadnji {r.ds.last}%{r.c ? ` · vsi ${r.c.avg}% (${r.c.users})` : ""}</div>
          </div>
        </div>
      ))}
    </div>
  );
  if (!compact) return (<>{tiles}{timeNote}{list}</>);
  return (
    <div className="ix-card" style={{ padding: "14px 15px 12px", marginBottom: 22, borderLeft: "3px solid var(--teal)" }}>
      <div className="ix-sec" style={{ color: "var(--teal)", marginBottom: 10 }}><BarChart3 size={14} /> Statistika predmeta</div>
      {tiles}
      {open && timeNote}
      {open && list}
      {rows.length > 0 && (
        <button onClick={() => setOpen((o) => !o)} className="ix-pill" style={{ marginTop: open ? 12 : 0 }} aria-expanded={open}>
          <ChevronDown size={13} style={{ verticalAlign: -2, transform: open ? "rotate(180deg)" : "none" }} /> {open ? "Skrij podrobnosti" : `Podrobno po kvizih (${rows.length})`}
        </button>
      )}
    </div>
  );
}

function MiniStat({ big, label }) {
  return (
    <div style={{ padding: "8px 10px", textAlign: "center", background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12 }}>
      <div className="ix-serif" style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.15 }}>{big}</div>
      <div className="ix-chip" style={{ marginTop: 2, fontSize: 10.5 }}>{label}</div>
    </div>
  );
}
function Stat({ big, label }) {
  return (
    <div className="ix-card" style={{ padding: "14px 18px", flex: "1 1 120px", textAlign: "center" }}>
      <div className="ix-serif" style={{ fontSize: 30, fontWeight: 900 }}>{big}</div>
      <div className="ix-chip" style={{ marginTop: 2 }}>{label}</div>
    </div>
  );
}

/* Kartica "Naslednji kolokvij": najbližji del z datumom (part.date, ISO, lahko s T uro), odštevanje, tvoj napredek pri tem delu,
   eno glavno priporočilo (nedokončan kviz > najšibkejši kviz < 60 % > še neodprt kviz > ranked < 5 testov > mešani kviz),
   skupnost (povprečje, lestvica rankeda) in naslednji roki. Dele brez datuma preskoči; dan po roku izgine. */
const DAYS_SL = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
/* Del ima lahko en datum (date) ali več rokov (dates); vrnemo najbližji prihodnji rok, sicer zadnjega. */
function partDate(p) {
  const ds = (p.dates || (p.date ? [p.date] : [])).map(String).sort();
  const now = Date.now();
  return ds.find((d) => dateEnd(p, d) > now) || ds[ds.length - 1] || null;
}
/* part.week: skupine pišejo različne dni v tednu datuma -> velja ves teden (pon-pet), odštevamo do ponedeljka. */
function weekRange(iso) { const d = new Date(iso); d.setHours(0, 0, 0, 0); const mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const fri = new Date(mon); fri.setDate(mon.getDate() + 4); return { mon, fri }; }
function dateEnd(p, iso) { return p.week ? weekRange(iso).fri.getTime() + 864e5 : new Date(iso).getTime() + 8 * 36e5; }
function partStart(p) { const iso = partDate(p); return !iso ? null : p.week ? weekRange(iso).mon.getTime() : new Date(iso).getTime(); }
function partOpen(p) { const iso = partDate(p); return !!iso && dateEnd(p, iso) > Date.now(); }
function fmtExamDate(iso) { const d = new Date(iso); const t = /T(\d{2}:\d{2})/.exec(iso); return `${DAYS_SL[d.getDay()]} ${d.getDate()}. ${d.getMonth() + 1}.` + (t ? ` ob ${t[1]}` : ""); }
function fmtPartDate(p, long) {
  const iso = partDate(p); if (!iso) return "";
  if (!p.week) return long ? fmtExamDate(iso) : fmtExamDate(iso).replace(/ ob .*$/, "");
  const { mon, fri } = weekRange(iso);
  return `teden ${mon.getDate()}.${mon.getMonth() !== fri.getMonth() ? " " + (mon.getMonth() + 1) + "." : ""}–${fri.getDate()}. ${fri.getMonth() + 1}.` + (long ? " (dan je odvisen od skupine)" : "");
}
/* Osebni seznam opravil na profilu: samodejne postavke za prihajajoče kolokvije z datumom (prijava v Canvasu), ki jih vsak označi zase,
   plus lastne postavke. Shrani se v brskalnik (CHECK_KEY) in na račun (user_metadata.checklist); novejši vnos (t) zmaga. */
function mergeChecks(a, b) { const out = { ...(a || {}) }; Object.keys(b || {}).forEach((k) => { if (!out[k] || (b[k].t || 0) > (out[k].t || 0)) out[k] = b[k]; }); return out; }
let checksTimer = null;
function pushChecks(user) {
  if (!user) return;
  if (checksTimer) clearTimeout(checksTimer);
  checksTimer = setTimeout(() => {
    const all = store.get(CHECK_KEY, {});
    const keys = Object.keys(all).sort((x, y) => (all[y].t || 0) - (all[x].t || 0)).slice(0, 60);
    const trimmed = {}; keys.forEach((k) => { trimmed[k] = all[k]; });
    supabase.auth.updateUser({ data: { checklist: trimmed } }).then(({ error }) => { if (error) console.warn("indeks seznam: " + error.message); });
  }, 1200);
}
function autoChecks(year) {
  const now = Date.now();
  return DATA.filter((sem) => !year || sem.year === year).flatMap((sem) => sem.subjects.filter(subjVisible).flatMap((subj) => subj.parts.filter((p) => partDate(p)).map((p) => ({
    id: `auto:${sem.id}/${subj.id}/${p.id}`, t0: partStart(p),
    text: `Prijava na ${subj.name} · ${p.name}`,
    sub: p.signup ? `rok ${fmtExamDate(p.signup)}` : `${p.type === "izpit" ? "izpit" : "kolokvij"} ${fmtPartDate(p, true)}`,
    late: p.signup ? new Date(p.signup).getTime() < now : false,
  })))).filter((x) => x.t0 > now - 36e5).sort((a, b) => a.t0 - b.t0);
}
function Checklist({ user, year }) {
  const [all, setAll] = useState(() => store.get(CHECK_KEY, {}));
  const [draft, setDraft] = useState("");
  useEffect(() => {
    if (!user) return;
    let c = false;
    supabase.auth.getUser().then(({ data }) => {
      if (c) return;
      const cloud = data && data.user && data.user.user_metadata && data.user.user_metadata.checklist;
      if (!cloud) return;
      const merged = mergeChecks(store.get(CHECK_KEY, {}), cloud); store.set(CHECK_KEY, merged); setAll(merged);
    }).catch(() => {});
    return () => { c = true; };
  }, [user && user.id]); // eslint-disable-line
  function put(id, patch) { const next = { ...store.get(CHECK_KEY, {}) }; next[id] = { ...(next[id] || {}), ...patch, t: Date.now() }; store.set(CHECK_KEY, next); setAll(next); pushChecks(user); }
  function add() { const text = draft.trim(); if (!text) return; put("c:" + Date.now().toString(36), { text, done: false }); setDraft(""); }
  const auto = autoChecks(year).filter((x) => !(all[x.id] && all[x.id].del));
  const custom = Object.keys(all).filter((k) => k.startsWith("c:") && !all[k].del).map((k) => ({ id: k, text: all[k].text, custom: true })).sort((a, b) => (all[a.id].t0 || 0) - (all[b.id].t0 || 0));
  const items = [...auto, ...custom];
  const left = items.filter((x) => !(all[x.id] && all[x.id].done)).length;
  return (
    <div className="ix-card" style={{ padding: 22, marginBottom: 18 }}>
      <div className="ix-sec" style={{ color: "var(--terra)" }}><ListChecks size={14} /> Moj seznam {items.length ? `(${left} odprtih)` : ""}</div>
      <div style={{ fontSize: 13.5, color: "var(--ink2)", lineHeight: 1.55, marginBottom: 6 }}>Tvoj osebni seznam: prijave na kolokvije in kar si še želiš zapomniti. Vidiš ga samo ti, shrani se na račun.</div>
      {items.length === 0 && <div style={{ fontSize: 13.5, color: "var(--ink2)", marginTop: 4 }}>Trenutno ni napovedanih kolokvijev. Dodaj si lastno opravilo spodaj.</div>}
      {items.map((x) => { const st = all[x.id] || {}; const done = !!st.done; return (
        <div key={x.id} className="ix-row" style={{ flexWrap: "nowrap" }}>
          <button onClick={() => put(x.id, { done: !done })} aria-label={done ? "Označi kot neopravljeno" : "Označi kot opravljeno"} style={{ width: 22, height: 22, borderRadius: 6, border: "1.5px solid " + (done ? "var(--teal)" : "var(--line)"), background: done ? "var(--teal)" : "transparent", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, padding: 0 }}>{done && <Check size={14} strokeWidth={3} />}</button>
          <span style={{ flex: 1, fontSize: 14, minWidth: 0, textDecoration: done ? "line-through" : "none", color: done ? "var(--ink2)" : "var(--ink)" }}>
            {x.text}{x.sub && <span style={{ color: !done && x.late ? "var(--red)" : "var(--ink2)", fontSize: 12.5 }}> · {x.sub}{!done && x.late ? " (potekel)" : ""}</span>}
          </span>
          <button onClick={() => put(x.id, { del: true })} aria-label="Odstrani" title="Odstrani s seznama" style={{ background: "none", border: 0, color: "var(--ink2)", cursor: "pointer", padding: 4, flexShrink: 0 }}><X size={15} /></button>
        </div>
      ); })}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") add(); }} placeholder="Novo opravilo (npr. ponovi formule)" maxLength={80} className="ix-input" style={{ flex: 1, minWidth: 0 }} />
        <button onClick={add} disabled={!draft.trim()} className="ix-pill on" style={{ flexShrink: 0 }}><Plus size={13} style={{ verticalAlign: -2 }} /> Dodaj</button>
      </div>
    </div>
  );
}

function NextUp({ sems, stats, comm, go, userId }) {
  const now = Date.now();
  const items = sems.flatMap((sem) => sem.subjects.flatMap((subj) => subj.parts.filter((p) => partOpen(p)).map((p) => ({ sem, subj, part: p, t: partStart(p) }))))
    .filter((x) => x.t != null).sort((a, b) => a.t - b.t);
  const first = items[0];
  const key = first ? `${first.sem.id}/${first.subj.id}/${first.part.id}` : null;
  const [lb, setLb] = useState(null);
  useEffect(() => {
    if (!userId || !key) return;
    let c = false;
    supabase.rpc("ranked_leaderboard", { p_part_key: key + "/__ranked" }).then(({ data, error }) => { if (!c && !error) setLb(data || []); }).catch(() => {});
    return () => { c = true; };
  }, [userId, key]);
  if (!first) return null;
  const { sem, subj, part } = first;
  const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round((new Date(first.t).setHours(0, 0, 0, 0) - dayStart.getTime()) / 864e5));
  const pool = part.decks.flatMap((d) => d.questions);
  const m = poolMastery(pool);
  const pct = m.total ? Math.round((m.everCorrect / m.total) * 100) : 0;
  const rows = part.decks.map((d) => ({ d, ds: deckStats(stats, `${key}/${d.id}`) }));
  const weakest = rows.filter((r) => r.ds && r.ds.avg < 60).sort((a, b) => a.ds.avg - b.ds.avg)[0];
  const unseen = rows.find((r) => !r.ds);
  const resumeKey = Object.keys(loadResume()).find((k) => k.startsWith(key + "/") && !(loadResume()[k] || {}).cleared);
  const resumeDeck = resumeKey ? resumeKey.slice(key.length + 1) : null;
  const rp = loadReadPos(key); const bm = rp && !rp.cleared ? rp : null;
  const ranked = deckStats(stats, `${key}/__ranked`);
  const hasRanked = rankedPool(part).length >= RANKED_N;
  let cw = 0, cs = 0; part.decks.forEach((d) => { const c = commDeck(comm, `${key}/${d.id}`); if (c) { cw += c.users; cs += c.users * c.avg; } });
  const cAvg = cw ? Math.round(cs / cw) : null;
  const myLb = lb ? lb.findIndex((r) => r.is_me) : -1;
  const goQuiz = (deck) => go({ view: "quiz", sem: sem.id, subj: subj.id, part: part.id, deck });
  const goPart = () => go({ view: "part", sem: sem.id, subj: subj.id, part: part.id });
  const deckName = (id) => (part.decks.find((d) => d.id === id) || {}).name || (id === "__mix" ? "Mešani kviz" : id === "__mixcalc" ? "Mešane računske naloge" : id === "__ranked" ? "Ranked" : id);
  let rec;
  if (resumeDeck) rec = { label: "Nadaljuj nedokončan kviz", sub: deckName(resumeDeck), act: () => goQuiz(resumeDeck) };
  else if (weakest) rec = { label: `Ponovi najšibkejši kviz (${weakest.ds.avg} %)`, sub: weakest.d.name, act: () => goQuiz(weakest.d.id) };
  else if (unseen) rec = { label: "Reši kviz, ki ga še nisi odprl", sub: unseen.d.name, act: () => goQuiz(unseen.d.id) };
  else if (hasRanked && (!ranked || ranked.n < RANKED_MIN_RUNS)) rec = { label: "Preizkusi se v rankedu", sub: `${ranked ? ranked.n : 0}/${RANKED_MIN_RUNS} testov za uvrstitev na lestvico`, act: () => goQuiz("__ranked") };
  else if (part.decks.filter((d) => !d.calc).length >= 2) rec = { label: days <= 3 ? "Zadnja ponovitev: mešani kviz" : "Mešani kviz čez vso snov", sub: "20 naključnih vprašanj, vsakič drugačnih", act: () => goQuiz("__mix") };
  else rec = { label: "Odpri kolokvij", sub: part.name, act: goPart };
  const left = m.total - m.everCorrect;
  const perDay = days > 0 ? Math.ceil(left / days) : left;
  const urgent = days <= 3;
  return (
    <section className="ix-card ix-fade" style={{ padding: "16px 18px", marginBottom: 18, borderLeft: `3px solid ${urgent ? "var(--red)" : "var(--terra)"}` }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
          <div className="ix-chip" style={{ color: urgent ? "var(--red)" : "var(--terra)" }}>{part.type === "izpit" ? "Naslednji izpit" : "Naslednji kolokvij"} · {fmtPartDate(part, true)}{part.dates && part.dates.length > 1 ? " · " + part.dates.length + " roka" : ""}</div>
          <div className="ix-serif" style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.15, margin: "4px 0 6px", letterSpacing: "-.01em" }}><button className="ix-tlink" onClick={() => go({ view: "subject", sem: sem.id, subj: subj.id })} title="Odpri predmet">{subj.name}</button> · <button className="ix-tlink" onClick={goPart} title="Odpri kolokvij">{part.name}</button></div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 160px", height: 8, borderRadius: 6, background: "var(--paper)", border: "1px solid var(--line)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: "var(--teal)", transition: "width .4s" }} />
            </div>
            <span className="ix-chip" style={{ textTransform: "none", letterSpacing: 0 }}>osvojenih {m.everCorrect}/{m.total} ({pct} %){left > 0 && days > 0 ? ` · še ${left}, to je ~${perDay} na dan` : ""}</span>
          </div>
        </div>
        <div style={{ textAlign: "center", minWidth: 86, padding: "6px 12px", borderRadius: 12, background: "var(--paper)", border: "1px solid var(--line)" }}>
          <div className="ix-serif" style={{ fontSize: 30, fontWeight: 900, lineHeight: 1, color: urgent ? "var(--red)" : "var(--ink)" }}>{days === 0 ? (part.week ? "zdaj" : "danes") : days}</div>
          <div className="ix-chip" style={{ marginTop: 3 }}>{days === 0 ? (part.week ? "ta teden" : "kolokvij") : days === 1 ? "dan" : days === 2 ? "dneva" : days < 5 ? "dnevi" : "dni"}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 14 }}>
        <button onClick={rec.act} className="ix-btn" style={{ background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, textAlign: "left" }}>
          <ChevronRight size={16} /><span><b>{rec.label}</b><span style={{ opacity: .85, fontSize: 12.5 }}> · {rec.sub}</span></span>
        </button>
        {hasRanked && <button onClick={() => goQuiz("__ranked")} className="ix-pill"><Trophy size={13} style={{ verticalAlign: -2 }} /> Ranked{ranked ? ` · ${ranked.n}× · ${ranked.avg} %` : ""}</button>}
        {part.notes && <button onClick={() => go({ view: "notes", sem: sem.id, subj: subj.id, part: part.id })} className="ix-pill" style={{ whiteSpace: "normal", textAlign: "left" }}><BookOpen size={13} style={{ verticalAlign: -2 }} /> {bm ? `Nadaljuj branje: ${(bm.subTitle || bm.label || "").slice(0, 28)}` : "Zapiski"}</button>}
        <button onClick={goPart} className="ix-pill">Vsi kvizi</button>
      </div>

      {(cAvg != null || (lb && lb.length > 0)) && (
        <div className="ix-chip" style={{ marginTop: 12, textTransform: "none", letterSpacing: 0, lineHeight: 1.6 }}>
          <Users size={12} style={{ verticalAlign: -2 }} /> Skupnost: {cAvg != null ? `povprečje kvizov ${cAvg} %` : ""}{cAvg != null && lb && lb.length ? " · " : ""}
          {lb && lb.length > 0 && <>ranked: {lb.slice(0, 3).map((r, i) => `${i + 1}. ${r.name} ${Math.round(r.avg_pct)} %`).join(", ")}{myLb >= 0 ? ` · ti si ${myLb + 1}.` : ""}</>}
        </div>
      )}
      {items.length > 1 && (
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginTop: 10 }}>
          <span className="ix-chip">Nato:</span>
          {items.slice(1, 4).map((x) => (
            <button key={x.sem.id + x.subj.id + x.part.id} onClick={() => go({ view: "part", sem: x.sem.id, subj: x.subj.id, part: x.part.id })} className="ix-pill" style={{ fontWeight: 500, whiteSpace: "normal", textAlign: "left", lineHeight: 1.35 }}>
              {x.subj.name} · {x.part.name} · {fmtPartDate(x.part)}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function OverallBanner({ agg, comm, year, onOpen }) {
  const has = agg.practiced > 0;
  const cAvg = commYearAvg(comm, year);
  return (
    <button className="ix-card ix-fade" onClick={onOpen}
      style={{ width: "100%", textAlign: "left", padding: "16px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 16, marginBottom: 30, borderLeft: "3px solid var(--teal)", flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 13, flex: "1 1 220px" }}>
        <span style={{ width: 42, height: 42, borderRadius: 12, background: "var(--paper)", border: "1px solid var(--line)", display: "grid", placeItems: "center", flexShrink: 0 }}>
          <BarChart3 size={20} color="var(--teal)" />
        </span>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15 }}>Skupna statistika</div>
          <div className="ix-chip" style={{ marginTop: 2 }}>{has ? `${agg.totalAttempts} poskusov · ${agg.practiced} kompletov` : "Še ni poskusov — reši kviz ali kartice"}</div>
        </div>
      </div>
      {has ? (
        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <CatPill label="Kolokviji" v={agg.byCat.kolokvij} />
          <CatPill label="Izpiti" v={agg.byCat.izpit} />
          <CatPill label="Kartice" v={agg.byCat.kartice} />
          <div style={{ textAlign: "center" }}>
            <div className="ix-serif" style={{ fontSize: 32, fontWeight: 900, color: "var(--teal)" }}>{agg.overallAvg}%</div>
            <div className="ix-chip">povprečje</div>
          </div>
          {cAvg != null && (
            <div style={{ textAlign: "center" }}>
              <div className="ix-serif" style={{ fontSize: 32, fontWeight: 900, color: "var(--ink2)" }}>{cAvg}%</div>
              <div className="ix-chip">vsi</div>
            </div>
          )}
        </div>
      ) : <ChevronRight size={18} color="var(--ink2)" />}
    </button>
  );
}

function CatPill({ label, v }) {
  if (!v || v.n === 0) return null;
  return (
    <div style={{ textAlign: "center" }}>
      <div className="ix-serif" style={{ fontSize: 21, fontWeight: 900 }}>{v.avg}%</div>
      <div className="ix-chip">{label}</div>
    </div>
  );
}

function CommunityCard({ comm, year, mine, mineAll, practiced, myAttempts }) {
  if (!comm) return null;
  const cAvg = commYearAvg(comm, year);
  const avgs = Array.isArray(comm.user_avgs) ? comm.user_avgs : [];
  const below = practiced > 0 && avgs.length >= 3 ? Math.round(100 * avgs.filter((x) => x < mineAll).length / avgs.length) : null;
  const perUser = comm.active ? Math.round(comm.attempts / comm.active) : 0;
  const diff = cAvg != null && mine ? mine - cAvg : null;
  return (
    <div className="ix-card" style={{ padding: "16px 18px", marginBottom: 24, borderLeft: "3px solid var(--terra)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
        <Users size={18} color="var(--terra)" />
        <div style={{ fontWeight: 600, fontSize: 15 }}>Ti proti ostalim</div>
        {FACULTY.communityGlobal && <span className="ix-chip" style={{ marginLeft: "auto" }}>{comm.active} aktivnih od {comm.registered} registriranih</span>}
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Stat big={mine ? mine + "%" : "–"} label={`ti · ${year}. letnik`} />
        <Stat big={cAvg != null ? cAvg + "%" : "–"} label="povprečje vseh" />
        <Stat big={diff == null ? "–" : (diff > 0 ? "+" : "") + diff} label="razlika (o. t.)" />
      </div>
      <div className="ix-chip" style={{ marginTop: 12, lineHeight: 1.6 }}>
        {FACULTY.communityGlobal && below != null && <>Skupno si boljši od {below} % uporabnikov. </>}
        {FACULTY.communityGlobal && <>Povprečen uporabnik: {perUser} poskusov{myAttempts ? `, ti: ${myAttempts}` : ""}. </>}Povprečja so izračunana iz uspešnosti po kompletih, da množični reševalci ne prevladajo.
      </div>
    </div>
  );
}

/* Čas učenja po predmetih letnika (razvrščeno), skupaj in zadnjih 7 dni; samo predmeti z izmerjenim časom */
function TimeBySubject({ year, userId, go }) {
  const list = yearSems(year).flatMap((sem) => sem.subjects.map((subj) => ({ sem, subj, ...timeOf(userId, `${sem.id}/${subj.id}`) })))
    .filter((x) => x.total >= 30).sort((a, b) => b.total - a.total);
  if (!list.length) return null;
  const max = list[0].total || 1;
  const sum = list.reduce((n, x) => n + x.total, 0), week = list.reduce((n, x) => n + x.week, 0);
  return (
    <div className="ix-card" style={{ padding: "16px 16px 12px", marginBottom: 18 }}>
      <div className="ix-sec" style={{ color: "var(--teal)" }}><Clock size={14} /> Čas učenja po predmetih</div>
      <div className="ix-chip" style={{ marginBottom: 10 }}>Skupaj {fmtDur(sum)} · zadnjih 7 dni {fmtDur(week)} · merjeno na tej napravi, samo aktivno učenje</div>
      <div style={{ display: "grid", gap: 8 }}>
        {list.map((x) => (
          <button key={x.sem.id + x.subj.id} onClick={() => go({ view: "subject", sem: x.sem.id, subj: x.subj.id })}
            style={{ textAlign: "left", background: "none", border: 0, padding: 0, cursor: "pointer", color: "inherit" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13.5 }}>
              <span style={{ fontWeight: 600, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.subj.name}</span>
              <span className="ix-chip" style={{ flexShrink: 0 }}>{fmtDur(x.total)} · 7 dni {fmtDur(x.week)}</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: "var(--line)", marginTop: 4, overflow: "hidden" }}>
              <div style={{ width: `${Math.max(3, Math.round(100 * x.total / max))}%`, height: "100%", background: "var(--teal)" }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function OverallStatsView({ stats, go, year, comm, userId }) {
  const agg = aggregate(stats, year);
  const aggAll = aggregate(stats, 0);
  const [open, setOpen] = useState({});
  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  const bySubj = {};
  agg.items.forEach((it) => {
    const s = bySubj[it.subjId] || (bySubj[it.subjId] = { name: it.subj, parts: {} });
    const pl = it.cat === "izpit" ? "Izpit" : (it.cat === "kartice" ? "Flashcardi" : "Kolokviji");
    (s.parts[pl] || (s.parts[pl] = [])).push(it);
  });
  const avgOf = (arr) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;

  return (
    <div className="ix-fade">
      <button onClick={() => go({ view: "home" })} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 16 }}>
        <ChevronLeft size={15} /> Domov
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <BarChart3 size={22} color="var(--teal)" />
        <h1 className="ix-serif" style={{ fontSize: 26, fontWeight: 900, margin: 0, letterSpacing: "-.02em" }}>Skupna statistika · {year}. letnik</h1>
      </div>

      <OverallLeaderboard userId={userId} year={year} />

      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <Stat big={agg.overallAvg + "%"} label="povprečje vsega" />
        <Stat big={agg.totalAttempts} label="poskusov" />
        <Stat big={agg.practiced} label="kvizov/kompletov" />
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        <Stat big={agg.byCat.kolokvij.n ? agg.byCat.kolokvij.avg + "%" : "–"} label={`kolokviji (${agg.byCat.kolokvij.n})`} />
        <Stat big={agg.byCat.izpit.n ? agg.byCat.izpit.avg + "%" : "–"} label={`izpiti (${agg.byCat.izpit.n})`} />
        <Stat big={agg.byCat.kartice.n ? agg.byCat.kartice.avg + "%" : "–"} label={`kartice (${agg.byCat.kartice.n})`} />
      </div>

      <CommunityCard comm={comm} year={year} mine={agg.overallAvg} mineAll={aggAll.overallAvg} practiced={aggAll.practiced} myAttempts={aggAll.totalAttempts} />
      {TIME_ON && <TimeBySubject year={year} userId={userId} go={go} />}

      {agg.items.length === 0 ? (
        <div className="ix-card" style={{ padding: 16 }}><span className="ix-chip">Še ni poskusov. Reši kak kviz ali komplet kartic, pa se bo tukaj prikazal napredek.</span></div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {Object.keys(bySubj).map((sid) => {
            const s = bySubj[sid];
            const all = Object.values(s.parts).flat();
            const subjAvg = avgOf(all.map((i) => i.ds.avg));
            const isOpen = !!open[sid];
            return (
              <div key={sid} className="ix-card" style={{ padding: 0, overflow: "hidden" }}>
                <button onClick={() => toggle(sid)}
                  style={{ width: "100%", textAlign: "left", padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, background: "transparent", border: "none", color: "var(--ink)" }}>
                  <ChevronDown size={18} color="var(--ink2)" style={{ transform: isOpen ? "none" : "rotate(-90deg)", transition: "transform .18s" }} />
                  <div style={{ flex: 1 }}>
                    <div className="ix-serif" style={{ fontWeight: 600, fontSize: 17 }}>{s.name}</div>
                    <div className="ix-chip" style={{ marginTop: 2 }}>{all.length} kompletov · {all.reduce((n, i) => n + i.ds.n, 0)} poskusov</div>
                  </div>
                  <div className="ix-serif" style={{ fontSize: 24, fontWeight: 900, color: "var(--teal)" }}>{subjAvg}%</div>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 14px 14px", display: "grid", gap: 12 }}>
                    {Object.keys(s.parts).map((pl) => (
                      <div key={pl}>
                        <div className="ix-chip" style={{ color: "var(--terra)", margin: "4px 0 8px" }}>{pl}</div>
                        <div style={{ display: "grid", gap: 8 }}>
                          {s.parts[pl].map((r, k) => (
                            <button key={k} onClick={() => go({ view: r.view, sem: r.semId, subj: r.subjId, part: r.partId, deck: r.deckId })}
                              style={{ textAlign: "left", padding: "11px 13px", cursor: "pointer", background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, display: "flex", alignItems: "center", gap: 11, color: "var(--ink)" }}>
                              {r.view === "cards" ? <Brain size={15} color="var(--teal)" /> : (r.deckId && r.deckId.indexOf("__mix") === 0 ? <Shuffle size={15} color="var(--terra)" /> : <FileText size={15} color="var(--ink)" />)}
                              <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</div>
                                <div className="ix-chip" style={{ marginTop: 2 }}>{r.part} · najboljši {r.ds.best}% · povp. {r.ds.avg}% · {r.ds.n}×{commDeck(comm, `${r.semId}/${r.subjId}/${r.partId}/${r.deckId}`) ? ` · vsi ${commDeck(comm, `${r.semId}/${r.subjId}/${r.partId}/${r.deckId}`).avg}%` : ""}</div>
                              </div>
                              <ChevronRight size={16} color="var(--ink2)" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* Zapiski: tabelo brez ovoja .tbl zavije, da drsi vodoravno tabela in ne cela stran (telefon). */
function wrapTables(html) {
  if (!html) return "";
  return html.replace(/<table[\s\S]*?<\/table>/g, (m, off) => (/<div class="tbl">\s*$/.test(html.slice(Math.max(0, off - 40), off)) ? m : '<div class="tbl">' + m + "</div>"));
}

/* Zapiski: razdeljeni po predavanjih (vsak <h2> je razdelek). Kazalo je plavajoča plošča (gumb spodaj levo, dostopna
   med drsenjem) z iskanjem po vsem besedilu; zadetki se v odprtih razdelkih označijo. Zaznamek (zadnje prebrano mesto)
   se shrani v brskalnik (READ_KEY) in na račun (user_metadata.readpos), zato velja na vseh napravah. */
const notesLabel = (t) => t.replace(/<[^>]+>/g, "").replace(/\s*\([^()]*\.(pdf|docx|md|html|xlsx|key|pptx)[^()]*\)/gi, "").replace(/\s+/g, " ").trim();
const stripTags = (h) => (h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const countHits = (text, q) => (q ? (text.match(new RegExp(escRe(q), "gi")) || []).length : 0);
function highlightHtml(html, q) {
  if (!q) return html;
  const re = new RegExp(escRe(q), "gi");
  const out = html.split(/(<[^>]+>)/).map((p) => (p.startsWith("<") ? p : p.replace(re, (m) => '<mark class="ix-mark">' + m + "</mark>"))).join("");
  /* zaprte razširljive kartice (časovnica) z zadetkom iskanja se odprejo, da je oznaka vidna */
  return out.replace(/<details([^>]*)>([\s\S]*?)<\/details>/g, (m, a, inner) => (inner.includes("ix-mark") && !/\sopen/.test(a) ? "<details" + a + " open>" + inner + "</details>" : m));
}
function splitNotes(html) {
  const secs = [];
  const chunks = (html || "").split(/(?=<h2[\s>])/);
  chunks.forEach((chunk) => {
    const m = /^<h2[^>]*>([\s\S]*?)<\/h2>/.exec(chunk);
    let body = m ? chunk.slice(m[0].length) : chunk;
    if (!m && !body.replace(/<[^>]+>/g, "").trim()) return;
    const idx = secs.length, subs = [];
    let k = 0;
    body = body.replace(/<h3([^>]*)>([\s\S]*?)<\/h3>/g, (mm, attrs, t) => { const id = "nsec" + idx + "-h" + (k++); subs.push({ id, title: notesLabel(t) }); return "<h3" + attrs + ' id="' + id + '">' + t + "</h3>"; });
    const title = m ? m[1] : "Uvod";
    const label = notesLabel(title);
    secs.push({ id: "nsec" + idx, title, label, body: wrapTables(body), subs, text: (label + " " + stripTags(body)).toLowerCase() });
  });
  return secs;
}
/* ---- Iskanje po zapiskih (in karticah, slovarčku) ----
   Indeks se zgradi leno ob prvem iskanju iz DATA (isti razdelki kot kazalo: h2 = razdelek, h3 = podrazdelek). Ujemanje brez
   velikih črk in šumnikov; vse besede morajo biti v istem podrazdelku; beseda se ujema po začetku (daljše besede brez zadnjih
   2 znakov, vsaj 4 znaki), zato »berlinski zid« najde tudi »Berlinskega zidu«. Vprašanj kvizov ne išče (izdalo bi odgovore). */
const foldTxt = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
const decodeEnt = (s) => s.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const plainTxt = (h) => decodeEnt((h || "").replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<figure[\s\S]*?<\/figure>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").replace(/\s+([,.;:!?)])/g, "$1").replace(/([(])\s+/g, "$1").trim();
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const NOTES_INDEX = {};
function notesIndex(year) {
  if (NOTES_INDEX[year]) return NOTES_INDEX[year];
  const units = [];
  DATA.filter((s) => s.year === year).forEach((sem) => sem.subjects.forEach((subj) => subj.parts.forEach((part) => {
    const base = { sem: sem.id, subj: subj.id, part: part.id, subjName: subj.name, partName: part.name, year };
    if (part.notes) splitNotes(part.notes).forEach((sec) => {
      sec.body.split(/(?=<h3[\s>])/).forEach((pc) => {
        const m = /^<h3[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h3>/.exec(pc);
        const text = plainTxt(pc);
        if (text) units.push({ ...base, kind: "notes", secLabel: sec.label, subTitle: m ? notesLabel(m[2]) : null, text, f: foldTxt(text) });
      });
    });
    (part.flashcards || []).forEach((fc) => (fc.cards || []).forEach((c) => {
      const text = plainTxt(String(c.front || "")) + " → " + plainTxt(String(c.back || ""));
      units.push({ ...base, kind: "card", secLabel: fc.name, subTitle: null, text, f: foldTxt(text) });
    }));
  })));
  GLOSSARY.forEach((g) => { const text = g.t + " → " + g.d; units.push({ year, kind: "gloss", subjName: "Slovarček", partName: "", secLabel: g.t, subTitle: null, text, f: foldTxt(text) }); });
  return (NOTES_INDEX[year] = units);
}
const searchStems = (q) => foldTxt(q).split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length >= 6 ? w.slice(0, Math.max(4, w.length - 2)) : w.length === 5 ? w.slice(0, 4) : w));
const stemRe = (st) => new RegExp("(^|[^a-z0-9])" + escRe(st), "g");
/* označi zadetke v navadnem besedilu (brez oznak); ujemanje po zloženem besedilu, označi do konca besede */
function markFolded(s, stems) {
  const f = foldTxt(s);
  if (f.length !== s.length || !stems.length) return s;
  const rs = [];
  stems.forEach((st) => { const re = stemRe(st); let m; while ((m = re.exec(f))) { const a = m.index + m[1].length; let b = a + st.length; while (b < f.length && /[a-z0-9]/.test(f[b])) b++; rs.push([a, b]); } });
  if (!rs.length) return s;
  rs.sort((x, y) => x[0] - y[0]);
  let out = "", p = 0;
  for (const [a, b] of rs) { if (a < p) continue; out += s.slice(p, a) + '<mark class="ix-mark">' + s.slice(a, b) + "</mark>"; p = b; }
  return out + s.slice(p);
}
function highlightStems(html, stems) {
  if (!stems || !stems.length) return html;
  const out = html.split(/(<[^>]+>)/).map((p) => (p.startsWith("<") ? p : markFolded(p, stems))).join("");
  return out.replace(/<details([^>]*)>([\s\S]*?)<\/details>/g, (m, a, inner) => (inner.includes("ix-mark") && !/\sopen/.test(a) ? "<details" + a + " open>" + inner + "</details>" : m));
}
function searchNotes(q, year, subjId) {
  const stems = searchStems(q);
  if (!stems.length || q.trim().length < 2) return null;
  const res = stems.map(stemRe), out = [];
  for (const u of notesIndex(year)) {
    if (subjId && u.kind !== "gloss" && u.subj !== subjId) continue;
    let n = 0, first = -1, okAll = true;
    for (const re of res) { re.lastIndex = 0; let c = 0, m; while ((m = re.exec(u.f))) { c++; if (first < 0 || m.index < first) first = m.index + m[1].length; } if (!c) { okAll = false; break; } n += c; }
    if (!okAll) continue;
    const a = Math.max(0, first - 70), b = Math.min(u.text.length, first + 150);
    const snip = (a > 0 ? "… " : "") + markFolded(escHtml(u.text.slice(a, b)), stems) + (b < u.text.length ? " …" : "");
    out.push({ ...u, n, snip });
  }
  return { stems, items: out };
}
/* Čakajoči skok po iskanju v drug del (NotesView ga prebere ob prikazu). */
let NOTES_PENDING = null;
const NOTES_Q_KEY = "indeks.notesq.v1";

function NotesSearch({ year, subj, partKey, onLocal, go }) {
  const saved = (() => { try { return JSON.parse(sessionStorage.getItem(NOTES_Q_KEY) || "null"); } catch (e) { return null; } })();
  const [q, setQ] = useState(saved && saved.q ? saved.q : "");
  const [dq, setDq] = useState(q);
  const [all, setAll] = useState(!!(saved && saved.all));
  const [show, setShow] = useState(!!(saved && saved.q && saved.from === partKey && saved.show));
  const inp = useRef(null);
  useEffect(() => { const t = setTimeout(() => setDq(q), 160); return () => clearTimeout(t); }, [q]);
  useEffect(() => { try { sessionStorage.setItem(NOTES_Q_KEY, JSON.stringify({ q, all, show, from: partKey })); } catch (e) {} }, [q, all, show, partKey]);
  useEffect(() => {
    const k = (e) => {
      const t = e.target, tag = t && t.tagName, typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
      if ((e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K"))) { e.preventDefault(); if (inp.current) { inp.current.focus(); inp.current.select(); } setShow(true); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  // gumb nazaj po skoku na zadetek vrne na prejšnji položaj in znova pokaže rezultate
  useEffect(() => { const p = (e) => { if (e.state && typeof e.state.ixNotesY === "number" && inp.current && inp.current.value.trim().length >= 2) setShow(true); }; window.addEventListener("popstate", p); return () => window.removeEventListener("popstate", p); }, []);
  const res = useMemo(() => (dq.trim().length >= 2 ? searchNotes(dq, year, all ? null : subj.id) : null), [dq, year, all, subj.id]);
  const notes = res ? res.items.filter((x) => x.kind === "notes") : [];
  const cards = res ? res.items.filter((x) => x.kind !== "notes") : [];
  const groups = [];
  notes.forEach((x) => { const g = x.sem + "/" + x.subj + "/" + x.part; let gr = groups.find((y) => y.key === g); if (!gr) groups.push((gr = { key: g, title: (all ? x.subjName + " · " : "") + x.partName, items: [] })); gr.items.push(x); });
  const open = (x) => {
    setShow(false);
    const key = x.sem + "/" + x.subj + "/" + x.part;
    const tg = { key, secLabel: x.secLabel, subTitle: x.subTitle, stems: res.stems };
    if (key === partKey) onLocal(tg);
    else { NOTES_PENDING = tg; try { sessionStorage.setItem(NOTES_Q_KEY, JSON.stringify({ q, all, show: true, from: partKey })); } catch (e) {} go({ view: "notes", year: x.year, sem: x.sem, subj: x.subj, part: x.part }); }
  };
  const total = notes.length + cards.length;
  return (
    <div className="ix-nsearch">
      <div className="ix-formsearch" style={{ margin: 0 }}>
        <Search size={15} color="var(--ink2)" />
        <input ref={inp} value={q} onChange={(e) => { setQ(e.target.value); setShow(true); }} onFocus={() => setShow(true)}
          onKeyDown={(e) => { if (e.key === "Escape") { setShow(false); e.currentTarget.blur(); } if (e.key === "Enter" && notes[0]) open(notes[0]); }}
          placeholder={all ? "Išči po zapiskih vseh predmetov letnika…" : "Išči po zapiskih predmeta (npr. berlinski zid)…"} aria-label="Išči po zapiskih" />
        {q ? <button onClick={() => { setQ(""); setDq(""); }} aria-label="Počisti iskanje" className="ix-formx"><X size={13} /></button> : <span className="ix-kbd">/</span>}
      </div>
      {show && q.trim().length >= 2 && (
        <div className="ix-nsearch-res" role="region" aria-label="Rezultati iskanja">
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", padding: "8px 10px 6px", borderBottom: "1px solid var(--line)" }}>
            <span className="ix-chip" style={{ flex: 1, minWidth: 140 }}>{res ? (total ? slPl(notes.length, ["razdelek", "razdelka", "razdelki", "razdelkov"]) + (cards.length ? ` · ${cards.length} v karticah/slovarčku` : "") : "Ni zadetkov.") : "…"}</span>
            <button className={"ix-nsearch-tab" + (!all ? " on" : "")} onClick={() => setAll(false)}>{subj.name}</button>
            <button className={"ix-nsearch-tab" + (all ? " on" : "")} onClick={() => setAll(true)}>Vsi predmeti letnika</button>
            <button onClick={() => setShow(false)} aria-label="Zapri rezultate" className="ix-formx"><X size={14} /></button>
          </div>
          <div style={{ maxHeight: "min(60vh, 520px)", overflowY: "auto", padding: "4px 6px 10px" }}>
            {groups.map((gr) => (
              <div key={gr.key}>
                <div className="ix-nsearch-group">{gr.title}</div>
                {gr.items.slice(0, 40).map((x, i) => (
                  <button key={i} className="ix-nsearch-item" onClick={() => open(x)}>
                    <span style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                      <b style={{ flex: 1, minWidth: 0 }}>{x.secLabel}{x.subTitle ? " › " + x.subTitle : ""}</b>
                      <span className="ix-chip" style={{ color: "var(--terra)", flexShrink: 0 }}>{x.n}×</span>
                    </span>
                    <span className="ix-nsearch-snip" dangerouslySetInnerHTML={{ __html: x.snip }} />
                  </button>
                ))}
                {gr.items.length > 40 && <div className="ix-chip" style={{ padding: "4px 10px" }}>… še {gr.items.length - 40} zadetkov - natančneje določi iskanje</div>}
              </div>
            ))}
            {cards.length > 0 && (
              <div>
                <div className="ix-nsearch-group">Kartice in slovarček</div>
                {cards.slice(0, 20).map((x, i) => (
                  <div key={i} className="ix-nsearch-item" style={{ cursor: "default" }}>
                    <span className="ix-chip" style={{ textTransform: "none", letterSpacing: 0 }}>{x.kind === "gloss" ? "Slovarček" : (all ? x.subjName + " · " : "") + x.partName + " · " + x.secLabel}</span>
                    <span className="ix-nsearch-snip" dangerouslySetInnerHTML={{ __html: x.snip }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
function loadReadPos(key) { const all = store.get(READ_KEY, {}); return all[key] || null; }
function mergeReadPos(a, b) { const out = { ...(a || {}) }; Object.keys(b || {}).forEach((k) => { if (!out[k] || (b[k].t || 0) > (out[k].t || 0)) out[k] = b[k]; }); return out; }
let readPosTimer = null;
function pushReadPos(user) {
  if (!user) return;
  if (readPosTimer) clearTimeout(readPosTimer);
  readPosTimer = setTimeout(() => {
    const all = store.get(READ_KEY, {});
    const keys = Object.keys(all).sort((x, y) => (all[y].t || 0) - (all[x].t || 0)).slice(0, 40);
    const trimmed = {}; keys.forEach((k) => { trimmed[k] = all[k]; });
    supabase.auth.updateUser({ data: { readpos: trimmed } }).then(({ error }) => { if (error) console.warn("indeks zaznamek: " + error.message); });
  }, 1500);
}
function saveReadPos(key, pos, user) { const all = store.get(READ_KEY, {}); if (pos) all[key] = { ...pos, t: Date.now() }; else all[key] = { cleared: true, t: Date.now() }; store.set(READ_KEY, all); pushReadPos(user); }
function scrollToEl(idOrEl) { const el = typeof idOrEl === "string" ? document.getElementById(idOrEl) : idOrEl; if (!el) return; const y = el.getBoundingClientRect().top + window.scrollY - 14; window.scrollTo({ top: y, behavior: "smooth" }); }
const isNarrow = () => window.innerWidth <= 760;

/* HTML zapiskov izrišemo memoizirano: React 19 vsebino z dangerouslySetInnerHTML ob vsakem izrisu zapiše na novo
   (nov objekt { __html }), zato bi se odprti <details> (npr. časovnica pogodb) ob vsakem izrisu NotesView zaprli –
   ob premiku zaznamka »Nadaljuj branje« ali merjenju časa učenja. Z memo se DOM posodobi le, ko se besedilo spremeni. */
const HtmlBlock = React.memo(function HtmlBlock({ as = "div", className, html }) {
  return React.createElement(as, { className, dangerouslySetInnerHTML: { __html: texHtml(html) } });
});
function NotesView({ route, go, user }) {
  const sem = DATA.find((s) => s.id === route.sem);
  const subj = sem.subjects.find((s) => s.id === route.subj);
  const part = subj.parts.find((p) => p.id === route.part);
  const key = `${sem.id}/${subj.id}/${part.id}`;
  const secs = useMemo(() => splitNotes(part.notes), [part]);
  const validBm = (b) => (b && !b.cleared ? b : null);
  const [bm, setBm] = useState(() => validBm(loadReadPos(key)));
  const findSec = (b) => (b ? (secs.find((x) => x.id === b.sec && x.label === b.label) || secs.find((x) => x.label === b.label) || null) : null);
  const bmSec = findSec(bm);
  const [open, setOpen] = useState(() => new Set(bmSec ? [bmSec.id] : secs.length ? [secs[Math.min(1, secs.length - 1)].id] : []));
  const [panel, setPanel] = useState(false);
  const [q, setQ] = useState("");
  const manual = useRef(false);
  const ql = q.trim().length >= 2 ? q.trim() : "";
  const [hl, setHl] = useState(null);   // označeni zadetki iskanja (NotesSearch)
  const hits = useMemo(() => (ql ? secs.map((sec) => countHits(sec.text, ql.toLowerCase())) : null), [secs, ql]);

  // zaznamek z računa (druga naprava): novejši zapis zmaga
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    supabase.auth.getUser().then(({ data }) => {
      if (cancelled) return;
      const cloud = data && data.user && data.user.user_metadata && data.user.user_metadata.readpos;
      if (!cloud) return;
      const merged = mergeReadPos(store.get(READ_KEY, {}), cloud);
      store.set(READ_KEY, merged);
      const mine = validBm(merged[key]);
      if (mine && (!bm || (mine.t || 0) > (bm.t || 0))) { setBm(mine); const sec = findSec(mine); if (sec) setOpen((o) => new Set([...o, sec.id])); }
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [user && user.id, key]); // eslint-disable-line

  const toggle = (id) => setOpen((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const openAll = () => setOpen(new Set(secs.map((x) => x.id)));
  const closeAll = () => setOpen(new Set());
  const jumpTo = (secId, subId, toHit) => {
    setOpen((o) => new Set([...o, secId]));
    if (isNarrow()) setPanel(false);
    setTimeout(() => {
      if (toHit) { const mk = document.querySelector("#hd-" + secId + " .ix-mark"); if (mk) { scrollToEl(mk); return; } }
      scrollToEl(subId || "hd-" + secId);
    }, 60);
  };
  /* Notranje povezave v zapiskih (<a class="ix-goto" data-goto="naslov razdelka">, letnik2-src/notes-sources.js):
     odpre razdelek, ga pomakne v pogled in na kratko poudari. Skok je vnos v zgodovini brskalnika (isti URL), zato gumb
     nazaj vrne na prejšnji položaj; hash poti se ne spremeni. */
  const normT = (t) => (t || "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const findTarget = (t) => {
    const n = normT(t);
    for (const sec of secs) {
      if (normT(sec.label) === n) return { sec, sub: null };
      const sub = sec.subs.find((x) => normT(x.title) === n);
      if (sub) return { sec, sub };
    }
    return null;
  };
  const gotoTarget = (tg, mark) => {
    try { window.history.replaceState({ ...(window.history.state || {}), ixNotesY: window.scrollY }, ""); window.history.pushState({ ixNotesJump: true }, ""); } catch (e) {}
    jumpTo(tg.sec.id, tg.sub ? tg.sub.id : null, mark);
    setTimeout(() => { const el = document.getElementById(tg.sub ? tg.sub.id : "hd-" + tg.sec.id); if (el) { el.classList.remove("ix-flash"); void el.offsetWidth; el.classList.add("ix-flash"); setTimeout(() => el.classList.remove("ix-flash"), 1900); } }, 140);
  };
  const onNotesClick = (e) => {
    const a = e.target && e.target.closest ? e.target.closest("a[data-goto]") : null;
    if (!a) return;
    e.preventDefault();
    const tg = findTarget(a.getAttribute("data-goto"));
    if (tg) gotoTarget(tg);
  };
  // skok na zadetek iskanja: v istem delu takoj, iz drugega dela prek NOTES_PENDING ob prikazu
  const gotoSearch = (tg) => {
    setHl(tg.stems);
    const sec = secs.find((x) => normT(x.label) === normT(tg.secLabel));
    if (!sec) return;
    const sub = tg.subTitle ? sec.subs.find((x) => normT(x.title) === normT(tg.subTitle)) || null : null;
    gotoTarget({ sec, sub }, !sub);
  };
  useEffect(() => {
    const pd = NOTES_PENDING;
    if (pd && pd.key === key) { NOTES_PENDING = null; setTimeout(() => gotoSearch(pd), 60); }
  }, []); // eslint-disable-line
  useEffect(() => {
    const onPop = (e) => { const y = e.state && e.state.ixNotesY; if (typeof y === "number") setTimeout(() => window.scrollTo({ top: y, behavior: "smooth" }), 40); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const pin = (sec, sub) => { const pos = { sec: sec.id, label: sec.label, sub: sub ? sub.id : null, subTitle: sub ? sub.title : null, manual: true }; saveReadPos(key, pos, user); setBm({ ...pos, t: Date.now() }); manual.current = true; };
  const clearBm = () => { saveReadPos(key, null, user); setBm(null); manual.current = false; };

  // samodejni zaznamek: zadnji naslov (h2/h3), mimo katerega si drsel; ročno pripetega ne prepišemo
  useEffect(() => {
    let tm = null;
    const onScroll = () => {
      if (tm) return;
      tm = setTimeout(() => {
        tm = null;
        if (manual.current || window.scrollY < 120) return;
        let best = null;
        for (const sec of secs) {
          if (!open.has(sec.id)) continue;
          const hd = document.getElementById("hd-" + sec.id);
          if (hd && hd.getBoundingClientRect().top <= 140) best = { sec: sec.id, label: sec.label, sub: null, subTitle: null };
          else if (hd) break;
          for (const sub of sec.subs) { const el = document.getElementById(sub.id); if (el && el.getBoundingClientRect().top <= 140) best = { sec: sec.id, label: sec.label, sub: sub.id, subTitle: sub.title }; }
        }
        if (!best) return;
        const cur = validBm(loadReadPos(key));
        if (cur && cur.manual) return;
        if (!cur || cur.sec !== best.sec || cur.sub !== best.sub) { saveReadPos(key, best, user); setBm({ ...best, t: Date.now() }); }
      }, 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (tm) clearTimeout(tm); };
  }, [secs, open, key, user && user.id]); // eslint-disable-line

  useEffect(() => { if (!panel) return; const k = (e) => { if (e.key === "Escape") setPanel(false); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [panel]);

  const bmTitle = bm ? (bm.subTitle ? bm.label + " › " + bm.subTitle : bm.label) : "";
  const continueReading = () => { if (!bmSec) return; jumpTo(bmSec.id, bm.sub && bmSec.subs.some((x) => x.id === bm.sub) ? bm.sub : null); };
  const allOpen = open.size >= secs.length;
  const totalHits = hits ? hits.reduce((a, b) => a + b, 0) : 0;
  const host = document.querySelector(".ix-root") || document.body;
  const nSecs = secs.length + " " + (secs.length === 1 ? "razdelek" : secs.length === 2 ? "razdelka" : secs.length < 5 ? "razdelki" : "razdelkov");

  const tocPanel = (
    <>
      {!panel && (
        <button onClick={() => setPanel(true)} className="ix-tocbtn" aria-label="Odpri kazalo"><List size={15} /> Kazalo</button>
      )}
      {panel && (
        <aside className="ix-formpanel ix-tocpanel" role="complementary" aria-label="Kazalo zapiskov">
          <div className="ix-formhead">
            <List size={16} color="var(--terra)" />
            <b style={{ flex: 1 }}>Kazalo · {nSecs}</b>
            <button onClick={allOpen ? closeAll : openAll} title={allOpen ? "Strni vse razdelke" : "Razširi vse razdelke"} className="ix-formx">{allOpen ? <ChevronsDownUp size={15} /> : <ChevronsUpDown size={15} />}</button>
            <button onClick={() => setPanel(false)} aria-label="Zapri kazalo" className="ix-formx"><X size={16} /></button>
          </div>
          <div className="ix-formsearch">
            <Search size={14} color="var(--ink2)" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Išči v zapiskih (npr. carina, Viner, MFN)…" />
            {q && <button onClick={() => setQ("")} aria-label="Počisti iskanje" className="ix-formx"><X size={13} /></button>}
          </div>
          <div className="ix-formbody" style={{ padding: "4px 10px 16px" }}>
            {ql && <div className="ix-chip" style={{ padding: "6px 4px" }}>{totalHits ? `${totalHits} zadetkov · klikni razdelek, zadetki so označeni` : "Ni zadetkov."}</div>}
            {bm && bmSec && !ql && (
              <button className="ix-tocrow" onClick={continueReading} style={{ color: "var(--teal)", fontWeight: 600 }}>
                <BookmarkCheck size={15} /> <span style={{ flex: 1, minWidth: 0 }}>Nadaljuj: {bmTitle}</span>
              </button>
            )}
            {secs.map((sec, i) => {
              const n = hits ? hits[i] : 0;
              if (ql && !n) return null;
              const isOpen = open.has(sec.id);
              const showSubs = sec.subs.length > 0 && (isOpen || !!ql);
              const subs = ql ? sec.subs.filter((sub) => sub.title.toLowerCase().includes(ql.toLowerCase())) : sec.subs;
              return (
                <div key={sec.id}>
                  <button className={"ix-tocrow" + (isOpen ? " on" : "")} onClick={() => jumpTo(sec.id, null, !!ql)}>
                    <span className="ix-toc-n">{i + 1}</span>
                    <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{sec.label}</span>
                    {bm && bm.sec === sec.id && <Bookmark size={13} color="var(--teal)" />}
                    <span className={"ix-toc-cnt" + (ql ? " hit" : "")}>{ql ? n + "×" : sec.subs.length ? sec.subs.length + " tem" : ""}</span>
                  </button>
                  {showSubs && subs.map((sub) => (
                    <button key={sub.id} className="ix-tocrow sub" onClick={() => jumpTo(sec.id, sub.id, false)}>
                      <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{sub.title}</span>
                      {bm && bm.sub === sub.id && <Bookmark size={12} color="var(--teal)" />}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </aside>
      )}
    </>
  );

  return (
    <div className="ix-fade">
      <button onClick={() => go({ view: "part", sem: sem.id, subj: subj.id, part: part.id })} className="ix-chip"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, padding: 0, marginBottom: 16 }}>
        <ChevronLeft size={15} /> {part.name}
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <BookOpen size={22} color="var(--terra)" />
        <h1 className="ix-serif" style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: "-.02em", flex: 1, minWidth: 200 }}>Zapiski · {part.name}</h1>
        <button onClick={() => setPanel(true)} style={{ background: "none", border: "1px solid var(--line)", borderRadius: 999, padding: "6px 12px", cursor: "pointer", color: "var(--ink)", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <List size={14} /> Kazalo · {nSecs}
        </button>
      </div>

      <NotesSearch year={sem.year} subj={subj} partKey={key} onLocal={gotoSearch} go={go} />
      {hl && (
        <div className="ix-chip" style={{ display: "flex", alignItems: "center", gap: 8, margin: "-4px 0 12px", textTransform: "none", letterSpacing: 0 }}>
          <Search size={13} /> Označeni zadetki iskanja
          <button onClick={() => setHl(null)} className="ix-formx" aria-label="Odstrani oznake"><X size={13} /></button>
        </div>
      )}
      {bm && bmSec && (
        <div className="ix-card" style={{ padding: "12px 14px", marginBottom: 14, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", borderLeft: "3px solid var(--teal)" }}>
          <BookmarkCheck size={18} color="var(--teal)" />
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Nadaljuj branje{bm.manual ? " (pripeto)" : ""}</div>
            <div className="ix-chip" style={{ marginTop: 2, textTransform: "none", letterSpacing: 0 }}>{bmTitle}</div>
          </div>
          <button onClick={continueReading} className="ix-btn" style={{ background: "var(--teal)", color: "#fff", border: "1px solid var(--teal)", padding: "8px 14px" }}>Pojdi tja</button>
          <button onClick={clearBm} title="Odstrani zaznamek" style={{ background: "none", border: "1px solid var(--line)", borderRadius: 999, padding: "6px 10px", cursor: "pointer", color: "var(--ink2)", fontSize: 12.5 }}>Počisti</button>
        </div>
      )}

      <div style={{ display: "grid", gap: 12 }} onClick={onNotesClick} onKeyDown={(e) => { if (e.key === "Enter") onNotesClick(e); }}>
        {secs.map((sec, i) => {
          const isOpen = open.has(sec.id);
          const isBm = bm && bm.sec === sec.id;
          return (
            <div key={sec.id} id={"hd-" + sec.id} className="ix-card" style={{ padding: 0, overflow: "hidden", borderLeft: isBm ? "3px solid var(--teal)" : undefined }}>
              <button className="ix-sec-head" onClick={() => toggle(sec.id)} aria-expanded={isOpen}>
                <span className="ix-toc-n" style={{ marginTop: 2 }}>{i + 1}</span>
                <HtmlBlock as="span" className="ix-sec-title" html={sec.title} />
                <span style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginTop: 2 }}>
                  {hits && hits[i] > 0 && <span className="ix-chip" style={{ color: "var(--terra)" }}>{hits[i]}×</span>}
                  {!hits && sec.subs.length > 0 && <span className="ix-chip">{sec.subs.length} tem</span>}
                  {isOpen ? <ChevronUp size={18} color="var(--ink2)" /> : <ChevronDown size={18} color="var(--ink2)" />}
                </span>
              </button>
              {isOpen && (
                <div style={{ padding: "0 16px 16px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: sec.subs.length ? 12 : 4 }}>
                    {sec.subs.map((sub) => (
                      <button key={sub.id} className={"ix-sub-chip" + (bm && bm.sub === sub.id ? " bm" : "")} onClick={() => scrollToEl(sub.id)} title={sub.title}>{sub.title}</button>
                    ))}
                    {(() => {
                      const pinned = isBm && bm.manual && !bm.sub;
                      return (
                        <button onClick={() => (pinned ? clearBm() : pin(sec))} aria-pressed={pinned}
                          title={pinned ? "Zaznamek je pripet tukaj - klikni za odstranitev" : "Pripni zaznamek na začetek tega razdelka"}
                          style={{ marginLeft: "auto", background: "none", border: "1px solid " + (pinned ? "var(--teal)" : "var(--line)"), borderRadius: 999, padding: "4px 10px", cursor: "pointer", color: pinned ? "var(--teal)" : "var(--ink2)", fontSize: 12.5, display: "flex", alignItems: "center", gap: 5 }}>
                          <Bookmark size={13} fill={pinned ? "currentColor" : "none"} /> {pinned ? "Pripeto" : "Pripni"}
                        </button>
                      );
                    })()}
                  </div>
                  <HtmlBlock className="ix-notes" html={ql ? highlightHtml(sec.body, ql) : hl ? highlightStems(sec.body, hl) : sec.body} />
                  {i + 1 < secs.length && (
                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                      <button onClick={() => jumpTo(secs[i + 1].id)} className="ix-btn" style={{ background: "var(--ink)", color: "var(--paper)", border: "1px solid var(--ink)", padding: "9px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                        Naprej: {secs[i + 1].label.slice(0, 40)}{secs[i + 1].label.length > 40 ? "…" : ""} <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {createPortal(tocPanel, host)}
    </div>
  );
}

function Row({ icon, text, c }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: c, padding: "3px 0" }}>
      {icon}<span>{text}</span>
    </div>
  );
}
function shuffle(arr) {
  const a = [...arr];
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
}
/* Animacija: izbrani odgovor (čip) prileti v polje; po koncu se stanje posodobi (onDone). */
function flyTo(fromEl, toEl, onDone) {
  if (!fromEl || !toEl) { onDone(); return; }
  const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
  const ghost = fromEl.cloneNode(true);
  ghost.className = "ix-fly"; ghost.removeAttribute("data-pool");
  Object.assign(ghost.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", margin: 0, zIndex: 9999, pointerEvents: "none",
    display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "999px", background: "var(--terra)", color: "#fff", border: "1px solid var(--terra)", fontWeight: 700, fontSize: "13px", boxSizing: "border-box", transition: "transform .34s cubic-bezier(.2,.8,.2,1), opacity .34s" });
  const root = document.querySelector(".ix-root") || document.body; root.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const sc = Math.min(1, (b.width - 6) / Math.max(1, a.width));
  let done = false; const finish = () => { if (done) return; done = true; ghost.remove(); onDone(); };
  ghost.addEventListener("transitionend", finish);
  setTimeout(finish, 420);
  requestAnimationFrame(() => { ghost.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + sc.toFixed(3) + ")"; ghost.style.opacity = "0.92"; });
}
/* Drevo odločanja: vozlišča { id, kind: decision|chance|end, label, edge (napis na povezavi od starša), value (fiksen prikaz),
   slot (pravilna vrednost praznega polja), children }. Postavitev: stolpci po globini, listi po vrsticah, starš na sredini otrok. */
function layoutTree(root) {
  const items = []; let row = 0, depth = 0;
  (function walk(n, d, parent) {
    const it = { n, d, parent, kids: [] }; items.push(it); if (d > depth) depth = d;
    if (n.children && n.children.length) { n.children.forEach((c) => it.kids.push(walk(c, d + 1, it))); it.row = it.kids.reduce((s, k) => s + k.row, 0) / it.kids.length; }
    else it.row = row++;
    return it;
  })(root, 0, null);
  return { items, rows: row, depth };
}
/* Vstavi v graf (type: "figfill"): SVG iz figures/figfill.js, čez njega gumbi za prazna mesta (koordinate v pikslih viewBoxa,
   postavljene v odstotkih, zato se z grafom pomanjšajo na telefonu). Vnos, čipi in preverjanje so isti kot pri drevesu. */
function FigFillQ({ q, gMap, gTarget, answered, poolVal, onSlot }) {
  const svg = (q.fill && q.fill.svg) || "";
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg); const W = vb ? +vb[1] : 360, H = vb ? +vb[2] : 236;
  const pos = {}; ((q.fill && q.fill.slots) || []).forEach((sl) => { pos[sl.id] = sl; });
  return (
    <div className="ix-figfill" style={{ position: "relative", maxWidth: 620, margin: "0 auto 14px" }}>
      <div className="ix-fig bare" style={{ margin: 0, padding: 0, border: 0 }} dangerouslySetInnerHTML={{ __html: svg }} />
      {q._blanks.map((b) => {
        const p = pos[b.key]; if (!p) return null;
        const pid = gMap[b.key], placed = pid != null ? poolVal(pid) : null, ok = answered && placed === b.val;
        let st = {};
        if (answered) st = { color: ok ? "var(--teal)" : "var(--red)", background: ok ? "var(--okbg)" : "var(--badbg)", borderColor: ok ? "var(--teal)" : "var(--red)" };
        else if (gTarget === b.key) st = { borderColor: "var(--terra)", boxShadow: "0 0 0 3px color-mix(in srgb, var(--terra) 18%, transparent)" };
        else if (placed != null) st = { background: "var(--paper2)", borderStyle: "solid" };
        return (
          <button key={b.key} type="button" data-slot={b.key} onClick={() => onSlot(b.key)} disabled={answered} title={b.name} aria-label={b.name}
            className="ix-tslot blank ix-ffslot" style={{ position: "absolute", left: (p.x / W * 100) + "%", top: (p.y / H * 100) + "%", transform: "translate(-50%,-50%)", ...st }}>
            {placed != null ? placed : "?"}
            {answered && !ok && <span style={{ display: "block", fontSize: 10.5, color: "var(--teal)", fontWeight: 700 }}>{b.val}</span>}
          </button>
        );
      })}
    </div>
  );
}
function TreeQ({ q, gMap, gTarget, answered, poolVal, onSlot }) {
  const { items, rows, depth } = useMemo(() => layoutTree(q.root), [q]);
  const wrap = useRef(null);
  const [cw, setCw] = useState(0);   // širina kartice: stolpce stisnemo, da drevo po možnosti ne potrebuje drsenja
  useEffect(() => { const m = () => setCw(wrap.current ? wrap.current.clientWidth : 0); m(); window.addEventListener("resize", m); return () => window.removeEventListener("resize", m); }, []);
  const narrow = cw ? cw <= 560 : (typeof window !== "undefined" && window.innerWidth <= 760);
  const rowH = narrow ? 56 : 62, padL = 10, padT = 26;
  const endW = Math.max(60, ...items.filter((it) => it.n.kind === "end").map((it) => String(it.n.label || "").length * (narrow ? 7 : 8) + 16));   // prostor za napise na koncih vej
  const colW = cw ? Math.max(narrow ? 108 : 140, Math.min(185, (cw - endW - padL * 2) / Math.max(1, depth))) : 185;
  const W = padL * 2 + depth * colW + endW, H = padT + rows * rowH + 10;
  const cx = (it) => padL + it.d * colW + 22, cy = (it) => padT + it.row * rowH + rowH / 2;
  return (
    <div ref={wrap} className="ix-tree" style={{ overflowX: "auto", marginBottom: 14 }}>
      <div style={{ position: "relative", width: W, height: H }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          {items.filter((it) => it.parent).map((it) => <line key={it.n.id} x1={cx(it.parent) + 20} y1={cy(it.parent)} x2={cx(it) - (it.n.kind === "end" ? 4 : 20)} y2={cy(it)} stroke="var(--line)" strokeWidth={1.6} />)}
        </svg>
        {items.filter((it) => it.parent && it.n.edge).map((it) => {
          const x = (cx(it.parent) + 20 + cx(it) - 20) / 2, y = (cy(it.parent) + cy(it)) / 2;
          return <div key={"e" + it.n.id} style={{ position: "absolute", left: x, top: y - 9, transform: "translateX(-50%)", fontSize: 11.5, color: "var(--ink2)", background: "var(--paper)", padding: "0 4px", borderRadius: 4, whiteSpace: "nowrap" }}>{it.n.edge}</div>;
        })}
        {items.map((it) => {
          const n = it.n, x = cx(it), y = cy(it);
          const blank = n.slot != null, pid = blank ? gMap[n.id] : null, placed = pid != null ? poolVal(pid) : null;
          let slotStyle = {};
          if (blank && answered) { const ok = placed === String(n.slot); slotStyle = { color: ok ? "var(--teal)" : "var(--red)", background: ok ? "var(--okbg)" : "var(--badbg)", borderColor: ok ? "var(--teal)" : "var(--red)" }; }
          else if (blank && gTarget === n.id) slotStyle = { borderColor: "var(--terra)", boxShadow: "0 0 0 3px color-mix(in srgb, var(--terra) 18%, transparent)" };
          else if (blank && placed != null) slotStyle = { background: "var(--paper2)", borderStyle: "solid" };
          return (
            <div key={n.id} style={n.kind === "end" ? { position: "absolute", left: x, top: y, transform: "translate(0,-50%)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 3 }
              : { position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
              {(blank || n.value) && (
                <button type="button" data-slot={blank ? n.id : undefined} onClick={blank ? () => onSlot(n.id) : undefined} disabled={!blank || answered} className={"ix-tslot" + (blank ? " blank" : "")} style={slotStyle}>
                  {blank ? (placed != null ? placed : "?") : n.value}
                  {blank && answered && placed !== String(n.slot) && <span style={{ display: "block", fontSize: 10.5, color: "var(--teal)", fontWeight: 700 }}>{String(n.slot)}</span>}
                </button>
              )}
              {n.kind === "end" ? <div style={{ fontSize: narrow ? 12 : 13, fontWeight: 700, whiteSpace: "nowrap", background: "var(--paper)", padding: "2px 4px" }}>{n.label}</div>
                : <div className={"ix-tshape " + (n.kind === "decision" ? "dec" : "chance")}>{n.label}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
const GTH = { border: "1px solid var(--line)", padding: "7px 10px", background: "var(--paper2)", textAlign: "center", fontWeight: 600, fontSize: 12.5 };
const GTD = { border: "1px solid var(--line)", padding: "7px 10px", textAlign: "center", minWidth: 70 };

function processQuestion(q) {
  if (q.type === "match") {
    let ord = shuffle(q.pairs.map((_, i) => i));
    if (q.pairs.length > 1 && ord.every((o, s) => o === s)) ord = ord.reverse();
    return { ...q, defOrder: ord };
  }
  if (q.type === "grid") {
    const fixed = new Set(q.fixed || []);
    const blanks = [];
    q.rows.forEach((row, r) => row.cells.forEach((val, c) => { const key = r + "-" + c; if (!fixed.has(key)) blanks.push({ key, val }); }));
    const _pool = shuffle(blanks.map((b, idx) => ({ id: idx, val: b.val })));
    return { ...q, _blanks: blanks, _pool };
  }
  if (q.type === "figfill") {
    // vstavi v graf: prazna mesta iz q.slots (koordinate v q.fill), zaloga = pravilne vrednosti + odvečni čipi
    const blanks = (q.slots || []).map((sl) => ({ key: sl.id, val: String(sl.val), name: sl.name || sl.id }));
    const _pool = shuffle(blanks.map((b) => b.val).concat((q.distractors || []).map(String)).map((val, idx) => ({ id: idx, val })));
    return { ...q, _blanks: blanks, _pool };
  }
  if (q.type === "tree") {
    // prazna polja = vozlišča s "slot" (pravilna vrednost); zaloga = vrednosti polj + odvečni odgovori (distractors)
    const blanks = [];
    (function walk(n) { if (n.slot != null) blanks.push({ key: n.id, val: String(n.slot), name: n.edge || n.label || n.id }); (n.children || []).forEach(walk); })(q.root);
    const _pool = shuffle(blanks.map((b) => b.val).concat((q.distractors || []).map(String)).map((val, idx) => ({ id: idx, val })));
    return { ...q, _blanks: blanks, _pool };
  }
  // možnosti, ki se sklicujejo na druge možnosti z oznako (A in B, odgovor C), obdržijo ves vrstni red
  const refsOptions = q.fixedOrder || q.options.some((o) => /(\b[A-D]\s+in\s+[A-D]\b|\b[A-D]\s*,\s*[A-D]\b|odgovor\w*\s+[A-D]\b)/.test(o));
  if (refsOptions) return { ...q };
  // »nič/noben/vsi od naštetega/navedenih«, »pravilna rešitev ni navedena«: ostanejo na svojem mestu (običajno zadnje), ostale se premešajo
  const META = /(\bvse\s+(od\s+)?(zgoraj|naštet\w*|navede\w*)|\bnič\s+od\s+(naštet|navede)\w*|\b(nobeden|noben|nobena|nobeno)\s+od\s+(naštet|navede)\w*|\bvsi\s+(našteti|navedeni)|pravilna\s+rešitev\s+ni\s+navedena)/i;
  const fixed = q.options.map((o) => META.test(o));
  const free = q.options.map((_, i) => i).filter((i) => !fixed[i]);
  const mixed = shuffle(free.slice());
  const order = q.options.map((_, i) => (fixed[i] ? i : mixed[free.indexOf(i)]));
  return { ...q, options: order.map((idx) => q.options[idx]), correct: order.indexOf(q.correct) };
}
