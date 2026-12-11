/* Formule po predmetih FS UL za zavihek »Formule« (kot formulas.js za EF). Matematični zapis: $...$ (KaTeX).
   Oblika: FORMULAS[predmet] = [{ g: skupina, items: [{ n: ime, f: formula, d?: pojasnilo }] }]. Dodaj/uredi tukaj, nato: node build.js fs */
const F = (n, f, d) => (d ? { n, f, d } : { n, f });

module.exports = {
  /* ZGLED (testni predmet, zamenja ga prava vsebina) */
  'fs-zgled': [
    { g: 'Ravnotežje', items: [
      F('Ravnotežje sil', '$\\sum F_x = 0, \\quad \\sum F_y = 0$'),
      F('Momentna enačba', '$\\sum M_A = 0$', 'točko A izberi v podpori z največ neznankami'),
      F('Moment sile', '$M = F \\cdot d$', 'd = pravokotna razdalja do nosilke sile'),
      F('Rezultanta zvezne obremenitve', '$R = q \\cdot a$', 'prijemlje v težišču lika obremenitve'),
    ]},
  ],
  /* Meritve v strojništvu (fs-meritve) */
  'fs-meritve': [
    { g: 'Pogrešek in zapis rezultata', items: [
      F('Merilni pogrešek', '$e = q_{mer} - q_{ref} = e_s + e_n$'),
      F('Korekcija', '$k = q_{ref} - q_{mer} = -e_s$'),
      F('Zapis rezultata', '$q = q_{mer} \\pm U$, $U = k\\,u_c$', 'U na dve značilni mesti, izmerek na isto decimalko'),
    ]},
    { g: 'Signali in A/D pretvorba', items: [
      F('Efektivna vrednost', '$A_{RMS} = \\sqrt{\\frac{1}{T}\\int_t^{t+T} q^2\\,dt}$', 'sinus: $A/\\sqrt{2}$'),
      F('Razmerje signal/šum', '$SNR_{dB} = 10\\log_{10}\\frac{P_{KS}}{P_{NS}} = 20\\log_{10}\\frac{A_{RMS,KS}}{A_{RMS,NS}}$'),
      F('Ločljivost A/D', '$\\text{loč} = MR/2^B$'),
      F('Pogoj vzorčenja', '$f_{vz} > 2 f_{sig}$', 'v praksi 5- do 10-krat'),
      F('Navidezna frekvenca', '$f^* = |f_{vz}\\,\\mathrm{Int}(f_{sig}/f_{vz}) - f_{sig}|$', 'Int = najbližje celo število'),
    ]},
    { g: 'Statične lastnosti', items: [
      F('Linearna značilnica', '$I = kV + n$, $k = MR_I/MR_V$'),
      F('Občutljivost', '$OB = dI/dV$'),
      F('Razred točnosti', '$a = \\frac{RT}{100}\\,MR$'),
      F('Nelinearnost', '$N = I - I_{id}$, $N_{maks,\\%} = |N|_{maks}/MR_I \\cdot 100$'),
      F('Histereza', '$H = I_{V\\downarrow} - I_{V\\uparrow}$, $H_{maks,\\%} = |H|_{maks}/MR_I \\cdot 100$'),
      F('Odčitavanje', '$\\text{loč} = OD/n$, $a = \\text{loč}/2$, $u = a/\\sqrt{3}$'),
      F('Časovno lezenje', '$D = e_{novo,\\,pred} - e_{staro,\\,po}$'),
    ]},
    { g: 'Dinamične lastnosti', items: [
      F('Sistem 1. reda', '$\\tau\\dot q_i + q_i = K q_v$'),
      F('Časovna konstanta tipala', '$\\tau = \\frac{m c_p}{\\alpha A} = \\frac{\\rho c_p V}{\\alpha A}$', 'krogla $V/A = d/6$, valj $d/4$'),
      F('Skočni odziv', '$\\theta = 1 - e^{-t/\\tau}$', '$\\tau$: 63,2 %, $3\\tau$: 95 %, $5\\tau$: 99,3 %'),
      F('Frekvenčni odziv 1. reda', '$\\frac{A_i}{KA_v} = \\frac{1}{\\sqrt{1 + (\\omega\\tau)^2}}$, $\\Delta\\varphi = -\\arctan(\\omega\\tau)$', 'lomna $\\omega_l = 1/\\tau$'),
      F('Sistem 2. reda', '$\\omega_0 = \\sqrt{k/m}$, $\\zeta = \\frac{c}{2\\sqrt{km}}$'),
      F('Frekvenčni odziv 2. reda', '$\\frac{A_i}{KA_v} = \\frac{1}{\\sqrt{(1 - \\omega^2/\\omega_0^2)^2 + (2\\zeta\\omega/\\omega_0)^2}}$'),
    ]},
    { g: 'Merilna negotovost', items: [
      F('Tip A', '$u_A = s/\\sqrt{n}$'),
      F('Tip B', '$U/k$; pravokotna $a/\\sqrt{3}$; trikotna $a/\\sqrt{6}$'),
      F('Prispevek vhoda', '$u_i(y) = \\left|\\frac{\\partial f}{\\partial x_i}\\right| u(x_i)$'),
      F('Sestavljena negotovost', '$u_c = \\sqrt{\\sum u_i^2(y)}$'),
      F('Relativno za produkt', '$\\frac{u_c}{|y|} = \\sqrt{\\sum \\left(p_i\\frac{u(x_i)}{x_i}\\right)^2}$', 'za $y = C\\prod x_i^{p_i}$'),
      F('Razširjena negotovost', '$U = k\\,u_c$', 'k = 2: 95,45 %; malo ponovitev: Studentov t'),
    ]},
    { g: 'Piezoelektrična zaznavala', items: [
      F('Vzdolžni učinek', '$q = n\\,d_{xx}F$, $K_f = n\\,d_{xx}$', 'kremen $d \\approx 2{,}3$ pC/N'),
      F('Prečni učinek', '$K_f = \\frac{b}{a}\\,d_{xy}$'),
      F('Pospeškomer', '$K_{zaz} = m K_f$, $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$', '1 %: $0{,}10f_0$; 5 %: $0{,}22f_0$; 3 dB: $0{,}54f_0$'),
      F('Nabojni ojačevalnik', '$u = q/C$, $K = K_{zaz}K_{no}$', 'spodnja meja $f_s = 1/(2\\pi RC)$'),
    ]},
    { g: 'Uporovna zaznavala', items: [
      F('Faktor lističa', '$\\frac{\\Delta R}{R} = K\\varepsilon$, $K = (1 + 2\\mu) + \\frac{1}{\\varepsilon}\\frac{\\Delta\\rho}{\\rho}$'),
      F('Wheatstonov mostič', '$U_{izh} = \\frac{U_{nap}K}{4}(\\varepsilon_1 - \\varepsilon_2 + \\varepsilon_3 - \\varepsilon_4)$'),
      F('Hookov zakon', '$\\sigma = E\\varepsilon$, $\\varepsilon_{\\text{prečna}} = -\\mu\\varepsilon$'),
      F('Pt100', '$R = R_0(1 + AT + BT^2)$', '$A = 3{,}9083\\cdot10^{-3}$, $B = -5{,}775\\cdot10^{-7}$'),
    ]},
    { g: 'Induktivna in kapacitivna zaznavala', items: [
      F('Zaznavalo z režo', '$L = \\frac{n^2}{R_m} = \\frac{L_0}{1 + \\alpha x}$'),
      F('Nihajni krog', '$\\omega_0 = 1/\\sqrt{LC}$'),
      F('Indukcija', '$u = B l v$'),
      F('Kapacitivnost', '$C = \\varepsilon_0\\varepsilon_r A/d$', '$\\varepsilon_0 = 8{,}854\\cdot10^{-12}$ F/m'),
    ]},
  ],
};
