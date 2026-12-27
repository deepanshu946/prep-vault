import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Mechanical revision sheet covering crystal structures (SC/BCC/FCC/HCP), the Fe–C phase diagram, heat treatment and TTT curves, steels, cast irons, non-ferrous alloys, and mechanical testing.',
  refs: ['Callister — Materials Science & Engineering', 'R.K. Jain / O.P. Khanna — Material Science', 'SSC JE ME PYQs 2017–2024'],
  scope: 'Crystal structure & APF · Fe–C diagram & invariant reactions · Heat treatment & TTT curves · Carbon steels, cast irons & alloys · Mechanical properties & testing',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '134 tagged (2017–2024) · Crystal structure & materials classification lead (113 PYQs)'],
  ['Focus', 'BCC/FCC/HCP constants · Carbon % ranges · Cast iron types · Copper/aluminium alloys · Ductile vs brittle'],
  ['Traps', 'Red hardness vs hot shortness · White CI is hardest (not grey) · Phosphor bronze for Bourdon tubes · Gold is ductile'],
])}

${MAP(
  'Engineering Materials — Concept Map',
  `<svg id="mat-map-svg" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="mat-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="240" y="8" width="200" height="32" rx="6" fill="#0f172a"/>
    <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Engineering Materials</text>

    <line x1="270" y1="40" x2="72" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#mat-map-arr)"/>
    <line x1="305" y1="40" x2="206" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#mat-map-arr)"/>
    <line x1="340" y1="40" x2="340" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#mat-map-arr)"/>
    <line x1="375" y1="40" x2="474" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#mat-map-arr)"/>
    <line x1="410" y1="40" x2="608" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#mat-map-arr)"/>

    <rect x="10" y="72" width="124" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <text x="72" y="92" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Crystal Structure</text>
    <text x="72" y="107" text-anchor="middle" fill="#334155" font-size="9.5">SC · BCC · FCC · HCP</text>
    <text x="72" y="121" text-anchor="middle" fill="#334155" font-size="9.5">APF · CN · Lattice a–R</text>

    <rect x="144" y="72" width="124" height="58" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
    <text x="206" y="92" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Fe–C Diagram</text>
    <text x="206" y="107" text-anchor="middle" fill="#334155" font-size="9.5">Eutectoid · Eutectic</text>
    <text x="206" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Ferrite · Austenite · Fe3C</text>

    <rect x="278" y="72" width="124" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
    <text x="340" y="92" text-anchor="middle" fill="#854d0e" font-size="11" font-weight="700">Heat Treatment</text>
    <text x="340" y="107" text-anchor="middle" fill="#334155" font-size="9.5">Anneal · Normalise</text>
    <text x="340" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Quench · Temper · TTT</text>

    <rect x="412" y="72" width="124" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.3"/>
    <text x="474" y="92" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">Alloys &amp; Irons</text>
    <text x="474" y="107" text-anchor="middle" fill="#334155" font-size="9.5">Steels · Cast Irons</text>
    <text x="474" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Cu · Al · Tool Steels</text>

    <rect x="546" y="72" width="124" height="58" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.3"/>
    <text x="608" y="92" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700">Testing &amp; Props</text>
    <text x="608" y="107" text-anchor="middle" fill="#334155" font-size="9.5">Stress–Strain · Necking</text>
    <text x="608" y="121" text-anchor="middle" fill="#334155" font-size="9.5">HB · HRC · Charpy · Creep</text>
  </svg>`,
  'SSC JE ME questions repeatedly link crystal packing, carbon percentage, heat treatment cooling rate, and mechanical behaviour.'
)}

<h3 data-sec="Crystal structures & APF">1. Crystal Structures &amp; Atomic Packing</h3>
${C('Metals solidify into crystalline lattices. Memorise the effective atoms per unit cell $Z$, coordination number (CN), lattice parameter–atomic radius relation ($a$ vs $R$), and atomic packing factor (APF). Higher APF generally gives higher density and greater ductility (especially FCC with 12 close-packed slip systems).')}

${bento(
  span(6, F('Atomic Packing Factor (APF)', '$\\text{APF} = \\frac{Z \\cdot \\frac{4}{3}\\pi R^3}{V_{\\text{cell}}}$', 'Max possible for identical spheres = 0.74')),
  span(6, F('Theoretical Density', '$\\rho = \\frac{Z \\cdot A}{V_{\\text{cell}} \\cdot N_A}$', '$A$ = molar mass, $N_A = 6.023\\times 10^{23}$'))
)}

${T(
  ['Structure', 'Atoms/cell ($Z$)', 'CN', '$a$ vs $R$', 'APF', 'Typical Metals'],
  [
    ['Simple Cubic (SC)', '1', '6', '$a = 2R$', '0.52 (52%)', 'Polonium (rare)'],
    ['BCC', '2', '8', '$a = \\frac{4R}{\\sqrt{3}}$', '0.68 (68%)', '$\\alpha$-Fe, $\\delta$-Fe, Cr, W, Mo, V, Na, K'],
    ['FCC', '4', '12', '$a = 2\\sqrt{2}\\,R$', '0.74 (74%)', '$\\gamma$-Fe, Al, Cu, Au, Ag, Ni, Pb, Pt'],
    ['HCP', '6', '12', '$a = 2R,\\ c/a \\approx 1.633$', '0.74 (74%)', 'Mg, Zn, Ti, Be, Cd, Co, Zr'],
  ]
)}

${MAP(
  'Schematic Unit Cells — SC, BCC, FCC and HCP',
  `<svg id="mat-cell-svg" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- SC -->
    <g transform="translate(30,18)">
      <rect x="20" y="20" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <rect x="38" y="6" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="20" y1="20" x2="38" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="20" x2="98" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="20" y1="80" x2="38" y2="66" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="80" x2="98" y2="66" stroke="#64748b" stroke-width="1"/>
      <circle cx="20" cy="20" r="5" fill="#2563eb"/><circle cx="80" cy="20" r="5" fill="#2563eb"/>
      <circle cx="20" cy="80" r="5" fill="#2563eb"/><circle cx="80" cy="80" r="5" fill="#2563eb"/>
      <circle cx="38" cy="6" r="4.5" fill="#60a5fa"/><circle cx="98" cy="6" r="4.5" fill="#60a5fa"/>
      <circle cx="38" cy="66" r="4.5" fill="#60a5fa"/><circle cx="98" cy="66" r="4.5" fill="#60a5fa"/>
      <text x="58" y="104" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">SC (Z=1)</text>
      <text x="58" y="119" text-anchor="middle" fill="#475569" font-size="9.5">CN=6 · APF 52%</text>
    </g>

    <!-- BCC -->
    <g transform="translate(195,18)">
      <rect x="20" y="20" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <rect x="38" y="6" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="20" y1="20" x2="38" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="20" x2="98" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="20" y1="80" x2="38" y2="66" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="80" x2="98" y2="66" stroke="#64748b" stroke-width="1"/>
      <line x1="20" y1="80" x2="98" y2="6" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/>
      <circle cx="20" cy="20" r="4.5" fill="#2563eb"/><circle cx="80" cy="20" r="4.5" fill="#2563eb"/>
      <circle cx="20" cy="80" r="4.5" fill="#2563eb"/><circle cx="80" cy="80" r="4.5" fill="#2563eb"/>
      <circle cx="38" cy="6" r="4" fill="#60a5fa"/><circle cx="98" cy="6" r="4" fill="#60a5fa"/>
      <circle cx="38" cy="66" r="4" fill="#60a5fa"/><circle cx="98" cy="66" r="4" fill="#60a5fa"/>
      <circle cx="59" cy="43" r="6.5" fill="#dc2626"/>
      <text x="58" y="104" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">BCC (Z=2)</text>
      <text x="58" y="119" text-anchor="middle" fill="#475569" font-size="9.5">CN=8 · APF 68%</text>
    </g>

    <!-- FCC -->
    <g transform="translate(360,18)">
      <rect x="20" y="20" width="60" height="60" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <rect x="38" y="6" width="60" height="60" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="20" y1="20" x2="38" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="20" x2="98" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="20" y1="80" x2="38" y2="66" stroke="#64748b" stroke-width="1"/>
      <line x1="80" y1="80" x2="98" y2="66" stroke="#64748b" stroke-width="1"/>
      <circle cx="20" cy="20" r="4" fill="#2563eb"/><circle cx="80" cy="20" r="4" fill="#2563eb"/>
      <circle cx="20" cy="80" r="4" fill="#2563eb"/><circle cx="80" cy="80" r="4" fill="#2563eb"/>
      <circle cx="38" cy="6" r="3.5" fill="#60a5fa"/><circle cx="98" cy="6" r="3.5" fill="#60a5fa"/>
      <circle cx="38" cy="66" r="3.5" fill="#60a5fa"/><circle cx="98" cy="66" r="3.5" fill="#60a5fa"/>
      <!-- 6 face centers -->
      <circle cx="50" cy="50" r="4.5" fill="#16a34a"/>
      <circle cx="68" cy="36" r="4" fill="#4ade80"/>
      <circle cx="59" cy="13" r="4" fill="#16a34a"/>
      <circle cx="59" cy="73" r="4" fill="#16a34a"/>
      <circle cx="29" cy="43" r="4" fill="#16a34a"/>
      <circle cx="89" cy="43" r="4" fill="#16a34a"/>
      <text x="58" y="104" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">FCC (Z=4)</text>
      <text x="58" y="119" text-anchor="middle" fill="#475569" font-size="9.5">CN=12 · APF 74%</text>
    </g>

    <!-- HCP -->
    <g transform="translate(525,18)">
      <polygon points="36,12 78,12 96,26 78,40 36,40 18,26" fill="none" stroke="#64748b" stroke-width="1.2"/>
      <polygon points="36,56 78,56 96,70 78,84 36,84 18,70" fill="none" stroke="#64748b" stroke-width="1.2"/>
      <line x1="36" y1="12" x2="36" y2="56" stroke="#64748b" stroke-width="1"/>
      <line x1="78" y1="12" x2="78" y2="56" stroke="#64748b" stroke-width="1"/>
      <line x1="96" y1="26" x2="96" y2="70" stroke="#64748b" stroke-width="1"/>
      <line x1="18" y1="26" x2="18" y2="70" stroke="#64748b" stroke-width="1"/>
      <circle cx="36" cy="12" r="3.5" fill="#7c3aed"/><circle cx="78" cy="12" r="3.5" fill="#7c3aed"/>
      <circle cx="96" cy="26" r="3.5" fill="#7c3aed"/><circle cx="78" cy="40" r="3.5" fill="#7c3aed"/>
      <circle cx="36" cy="40" r="3.5" fill="#7c3aed"/><circle cx="18" cy="26" r="3.5" fill="#7c3aed"/>
      <circle cx="57" cy="26" r="3.5" fill="#7c3aed"/>
      <circle cx="36" cy="56" r="3.5" fill="#7c3aed"/><circle cx="78" cy="56" r="3.5" fill="#7c3aed"/>
      <circle cx="96" cy="70" r="3.5" fill="#7c3aed"/><circle cx="78" cy="84" r="3.5" fill="#7c3aed"/>
      <circle cx="36" cy="84" r="3.5" fill="#7c3aed"/><circle cx="18" cy="70" r="3.5" fill="#7c3aed"/>
      <circle cx="57" cy="70" r="3.5" fill="#7c3aed"/>
      <!-- Mid layer 3 atoms -->
      <circle cx="44" cy="48" r="4.5" fill="#f59e0b"/>
      <circle cx="70" cy="48" r="4.5" fill="#f59e0b"/>
      <circle cx="57" cy="39" r="4.5" fill="#f59e0b"/>
      <text x="58" y="104" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">HCP (Z=6)</text>
      <text x="58" y="119" text-anchor="middle" fill="#475569" font-size="9.5">CN=12 · APF 74%</text>
    </g>
  </svg>`,
  'Red atom = body center (BCC); green = face centers (FCC); amber = mid-plane triad (HCP). Note FCC and HCP share APF = 74%.'
)}

${bento(
  span(6, F("Bragg's Law (X-ray diffraction)", '$n\\lambda = 2d\\sin\\theta$', 'Used to determine interplanar spacing $d$')),
  span(6, F('Allotropy of Pure Iron', '$\\alpha\\text{(BCC)} \\xrightarrow{912^\\circ\\text{C}} \\gamma\\text{(FCC)} \\xrightarrow{1394^\\circ\\text{C}} \\delta\\text{(BCC)}$', 'Melts at $1538^\\circ\\text{C}$; Curie temp $770^\\circ\\text{C}$'))
)}

${key('<strong>Crystal defects:</strong> Point defects (vacancies, interstitials, substitutional) · Line defects (<strong>edge &amp; screw dislocations</strong> govern plastic deformation) · Surface defects (grain boundaries, twins) · Volume defects (voids, inclusions). Fine-grained metals are stronger (Hall–Petch: $\\sigma_y = \\sigma_0 + k\\,d^{-1/2}$).')}

<h3 data-sec="Fe–C phase diagram">2. Iron–Carbon (Fe–Fe₃C) Phase Diagram</h3>
${C('The Fe–Fe₃C equilibrium diagram runs from <strong>0% to 6.67% C</strong> (pure cementite Fe₃C). Alloys with <strong>&lt; 2.11% C</strong> are <strong>steels</strong>; alloys with <strong>2.11%–6.67% C</strong> (typically 2.5%–4.5%) are <strong>cast irons</strong>.')}

${MAP(
  'Fe–Fe3C Phase Diagram (Simplified Schematic)',
  `<svg id="mat-fec-svg" viewBox="0 0 680 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <!-- Axes -->
    <line x1="65" y1="20" x2="65" y2="195" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="65" y1="195" x2="640" y2="195" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Y ticks -->
    <text x="58" y="34" text-anchor="end" fill="#334155" font-size="9.5">1538°C</text>
    <text x="58" y="84" text-anchor="end" fill="#334155" font-size="9.5">1147°C</text>
    <text x="58" y="136" text-anchor="end" fill="#334155" font-size="9.5">727°C</text>
    <text x="58" y="195" text-anchor="end" fill="#334155" font-size="9.5">0°C</text>
    <!-- X ticks -->
    <text x="65" y="211" text-anchor="middle" fill="#334155" font-size="9.5">0%</text>
    <text x="155" y="211" text-anchor="middle" fill="#334155" font-size="9.5">0.76%</text>
    <text x="275" y="211" text-anchor="middle" fill="#334155" font-size="9.5">2.11%</text>
    <text x="435" y="211" text-anchor="middle" fill="#334155" font-size="9.5">4.30%</text>
    <text x="625" y="211" text-anchor="middle" fill="#334155" font-size="9.5">6.67%</text>
    <text x="352" y="226" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Weight % Carbon (Steel &lt; 2.11% | Cast Iron &gt; 2.11%)</text>

    <!-- Liquidus -->
    <path d="M 65 32 L 435 80 L 625 28" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <!-- Eutectic line 1147C -->
    <line x1="275" y1="80" x2="625" y2="80" stroke="#2563eb" stroke-width="1.5"/>
    <!-- Eutectoid line 727C -->
    <line x1="65" y1="132" x2="625" y2="132" stroke="#16a34a" stroke-width="1.5"/>
    <!-- Solidus steel & Acm -->
    <path d="M 65 32 L 275 80 L 155 132" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <!-- A3 line -->
    <line x1="65" y1="98" x2="155" y2="132" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Ferrite boundary -->
    <line x1="72" y1="132" x2="68" y2="195" stroke="#0f172a" stroke-width="1.1"/>
    <!-- Vertical Steel/CI divider -->
    <line x1="275" y1="80" x2="275" y2="195" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>

    <!-- Invariant dots -->
    <circle cx="155" cy="132" r="4" fill="#16a34a"/>
    <circle cx="435" cy="80" r="4" fill="#2563eb"/>

    <!-- Phase labels -->
    <text x="350" y="42" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">Liquid (L)</text>
    <text x="155" y="92" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Austenite (γ, FCC)</text>
    <text x="360" y="110" text-anchor="middle" fill="#334155" font-size="9.5">γ + Fe3C + Ledeburite</text>
    <text x="530" y="65" text-anchor="middle" fill="#334155" font-size="9.5">L + Fe3C</text>
    <text x="530" y="110" text-anchor="middle" fill="#334155" font-size="9.5">Ledeburite + Fe3C</text>
    <text x="115" y="166" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="600">α + Pearlite</text>
    <text x="218" y="166" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="600">Pearlite + Fe3C</text>
    <text x="450" y="166" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Transformed Ledeburite + Fe3C</text>
    <text x="155" y="146" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="700">Eutectoid</text>
    <text x="435" y="72" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-weight="700">Eutectic</text>
    <text x="615" y="166" text-anchor="end" fill="#475569" font-size="9" font-weight="700">Fe3C</text>
  </svg>`,
  'Key temperatures: Peritectic 1493°C (0.16% C), Eutectic 1147°C (4.30% C), Eutectoid 727°C (0.76% C). Pure iron melts at 1538°C.'
)}

${T(
  ['Invariant Reaction', 'Temp (°C)', '% C', 'Phase Transformation (on cooling)'],
  [
    ['Peritectic', '1493°C', '0.16%', '$L + \\delta \\rightleftharpoons \\gamma$ (austenite)'],
    ['Eutectic', '1147°C', '4.30%', '$L \\rightleftharpoons \\gamma + \\text{Fe}_3\\text{C}$ (ledeburite)'],
    ['Eutectoid', '727°C', '0.76%–0.8%', '$\\gamma \\rightleftharpoons \\alpha + \\text{Fe}_3\\text{C}$ (pearlite)'],
  ]
)}

${T(
  ['Phase / Microconstituent', 'Crystal / Structure', 'Key Properties'],
  [
    ['Ferrite ($\\alpha$-Fe)', 'BCC, max 0.02% C', 'Soft, ductile, ferromagnetic below $770^\\circ\\text{C}$'],
    ['Austenite ($\\gamma$-Fe)', 'FCC, max 2.11% C', 'Non-magnetic, ductile, exists above $727^\\circ\\text{C}$'],
    ['Cementite ($\\text{Fe}_3\\text{C}$)', 'Orthorhombic, 6.67% C', 'Very hard (~65 HRC) and brittle'],
    ['Pearlite', 'Lamellar $\\alpha + \\text{Fe}_3\\text{C}$', 'Eutectoid mixture; tough &amp; strong'],
    ['Martensite', 'BCT (supersaturated)', 'Formed by rapid quench; extremely hard &amp; brittle'],
  ]
)}

<h3 data-sec="Heat treatment & TTT curve">3. Heat Treatment &amp; TTT Curve</h3>
${C('Heat treatment controls microstructure — and therefore hardness, toughness, and machinability — purely through <strong>heating temperature, soaking time, and cooling rate</strong>.')}

${T(
  ['Process', 'Heating &amp; Cooling', 'Primary Objective / Result'],
  [
    ['Full Annealing', 'Above $A_{c3}$ (hypo) / $A_{c1}$ (hyper) → <strong>very slow furnace cool</strong>', 'Softest, relieves internal stress, improves machinability, coarse pearlite'],
    ['Normalising', '$30$–$50^\\circ\\text{C}$ above $A_{c3}$/$A_{cm}$ → <strong>still air cool</strong>', 'Refines grain size, higher strength than annealing, fine pearlite'],
    ['Hardening (Quenching)', 'Austenitise → <strong>rapid cool</strong> (water/oil/brine)', 'Forms <strong>martensite</strong>; max hardness, high brittleness &amp; residual stress'],
    ['Tempering', 'Reheat martensite below $A_{c1}$ ($150$–$650^\\circ\\text{C}$) → air cool', 'Reduces brittleness, restores <strong>toughness</strong>; forms tempered martensite'],
    ['Austempering', 'Quench to bainite bay above $M_s$, hold isothermally', 'Forms <strong>bainite</strong> (tough + hard, minimal distortion)'],
    ['Case Hardening', 'Carburising (C), Nitriding (N), Cyaniding (C+N), Induction/Flame', 'Hard wear-resistant surface with tough ductile core'],
  ]
)}

${MAP(
  'TTT (Isothermal Transformation) Diagram for Eutectoid Steel',
  `<svg id="mat-ttt-svg" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="mat-ttt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9 z" fill="#dc2626"/>
      </marker>
    </defs>
    <!-- Axes -->
    <line x1="65" y1="15" x2="65" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="65" y1="155" x2="635" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="58" y="30" text-anchor="end" fill="#334155" font-size="9.5">727°C (A1)</text>
    <text x="58" y="75" text-anchor="end" fill="#334155" font-size="9.5">550°C</text>
    <text x="58" y="122" text-anchor="end" fill="#334155" font-size="9.5">Ms</text>
    <text x="58" y="146" text-anchor="end" fill="#334155" font-size="9.5">Mf</text>
    <text x="350" y="176" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Time (log scale: seconds → minutes → hours)</text>

    <!-- A1, Ms, Mf lines -->
    <line x1="65" y1="26" x2="620" y2="26" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
    <line x1="65" y1="118" x2="620" y2="118" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="65" y1="142" x2="620" y2="142" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4,3"/>

    <!-- C-curves (Start & Finish) -->
    <path d="M 480 34 Q 200 50 185 75 Q 200 100 500 112" fill="none" stroke="#2563eb" stroke-width="2"/>
    <path d="M 560 36 Q 280 50 265 75 Q 280 100 580 112" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Critical Cooling Rate curve -->
    <path d="M 65 26 Q 115 45 170 148" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,2" marker-end="url(#mat-ttt-arr)"/>

    <!-- Labels -->
    <text x="152" y="75" text-anchor="end" fill="#2563eb" font-size="9.5" font-weight="700">Nose</text>
    <text x="148" y="88" text-anchor="end" fill="#dc2626" font-size="9">CCR</text>
    <text x="380" y="56" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Pearlite</text>
    <text x="380" y="96" text-anchor="middle" fill="#166534" font-size="10" font-weight="700">Bainite</text>
    <text x="380" y="134" text-anchor="middle" fill="#5b21b6" font-size="10" font-weight="700">Martensite (athermal)</text>
    <text x="125" y="42" fill="#dc2626" font-size="8.5" font-weight="600">Quench</text>
  </svg>`,
  'The nose (~550°C) is the fastest transformation region. Any cooling curve missing the nose to the left produces 100% martensite (CCR = Critical Cooling Rate).'
)}

<h3 data-sec="Steels, cast irons & alloys">4. Steels, Cast Irons &amp; Non-Ferrous Alloys</h3>
${T(
  ['Carbon Steel Type', 'Carbon %', 'Key Properties &amp; Uses'],
  [
    ['Low Carbon (Mild)', '0.05% – 0.30%', 'Ductile, weldable; structural beams, sheets, rivets, wires'],
    ['Medium Carbon', '0.30% – 0.60%', 'Heat-treatable, strong; shafts, axles, gears, crankshafts, rails'],
    ['High Carbon', '0.60% – 1.50% (typ. 0.6–1.4%)', 'Hard, wear-resistant; springs, cutting tools, dies, files, razors'],
  ]
)}

${T(
  ['Cast Iron Type', 'Carbon Form / Structure', 'Key Property &amp; Uses'],
  [
    ['White Cast Iron', 'Combined as $\\text{Fe}_3\\text{C}$ (cementite)', '<strong>Hardest &amp; most brittle</strong>; wear plates, mill liners'],
    ['Grey Cast Iron', 'Free graphite flakes', 'High damping, compressive strength, machinable; machine beds'],
    ['Malleable Cast Iron', 'Rosette/temper carbon (annealed white CI)', 'Ductile, shock-resistant; pipe fittings, brake pedals'],
    ['Ductile / SG Iron', 'Spheroidal graphite nodules (Mg/Ce added)', 'High strength &amp; ductility; crankshafts, gears, pipes'],
  ]
)}

${T(
  ['Alloy', 'Composition', 'Signature SSC JE Application / Property'],
  [
    ['Brass', 'Cu + Zn', 'Cartridge brass (70/30), radiator cores, musical instruments'],
    ['Bronze', 'Cu + Sn', 'Bearings, gears, statues, corrosion resistance'],
    ['Phosphor Bronze', 'Cu + Sn + P', '<strong>Bourdon tubes</strong>, springs, diaphragms (high elasticity)'],
    ['Gun Metal', '88% Cu + 10% Sn + 2% Zn', 'Hydraulic valves, boiler fittings, bushings'],
    ['Monel Metal', '~67% Ni + ~30% Cu', 'Marine shafts, chemical plants, corrosion resistance'],
    ['Duralumin', 'Al + 4% Cu (+ Mg, Mn)', 'Aircraft structures (age-hardening, high strength-to-weight)'],
    ['Babbitt Metal', 'Sn- or Pb-based (+ Sb, Cu)', 'Soft sliding bearings (low friction, embeds grit)'],
    ['HSS (18-4-1)', '18% W, 4% Cr, 1% V', 'High <strong>red hardness</strong> (retains hardness at elevated temp)'],
  ]
)}

${trap('<strong>Red hardness</strong> = retaining hardness at high cutting temperatures (HSS, tungsten carbide, cBN). <strong>Hot shortness</strong> = brittleness at elevated temperature caused by excess sulphur (forming low-melting FeS).')}

<h3 data-sec="Material properties & testing">5. Mechanical Properties &amp; Testing</h3>
${MAP(
  'Engineering Stress–Strain Curve: Ductile vs Brittle',
  `<svg id="mat-ss-svg" viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <line x1="65" y1="15" x2="65" y2="145" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="65" y1="145" x2="630" y2="145" stroke="#0f172a" stroke-width="1.5"/>
    <text x="55" y="25" text-anchor="end" fill="#0f172a" font-size="10" font-weight="600">σ</text>
    <text x="635" y="149" fill="#0f172a" font-size="10" font-weight="600">ε</text>

    <!-- Brittle curve -->
    <path d="M 65 145 L 145 36" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="145" cy="36" r="4" fill="#dc2626"/>
    <text x="155" y="34" fill="#dc2626" font-size="9.5" font-weight="700">Brittle fracture (no necking)</text>

    <!-- Ductile curve -->
    <path d="M 65 145 L 120 75 Q 155 68 185 78 Q 270 50 340 46 Q 430 48 515 78" fill="none" stroke="#2563eb" stroke-width="2.3"/>
    <circle cx="120" cy="75" r="3.5" fill="#16a34a"/>
    <circle cx="340" cy="46" r="3.5" fill="#2563eb"/>
    <circle cx="515" cy="78" r="4" fill="#0f172a"/>

    <!-- Shaded resilience -->
    <polygon points="65,145 120,75 120,145" fill="#22c55e" fill-opacity="0.18"/>
    <text x="103" y="135" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="700">Res.</text>

    <!-- Labels -->
    <text x="122" y="64" fill="#166534" font-size="9" font-weight="700">Yield</text>
    <text x="340" y="36" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">UTS (necking starts)</text>
    <text x="515" y="68" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Fracture (cup-cone)</text>
    <text x="415" y="105" text-anchor="middle" fill="#1e3a8a" font-size="9.5">Ductile material (e.g. mild steel, gold)</text>
    <text x="350" y="164" text-anchor="middle" fill="#475569" font-size="9.5">Area under entire curve = Toughness · Area up to elastic limit = Modulus of Resilience</text>
  </svg>`,
  'Ductile materials exhibit yielding, large plastic strain, and necking before cup-and-cone fracture. Brittle materials fracture cleanly near the elastic limit.'
)}

${T(
  ['Property / Test', 'Definition / Indenter', 'Quick Recall'],
  [
    ['Elasticity', 'Recovers original shape on unloading', 'Slope in linear region = Young’s modulus $E$'],
    ['Ductility / Malleability', 'Drawn into wires (tension) / rolled into sheets (comp.)', 'Gold is the most ductile &amp; malleable metal'],
    ['Resilience vs Toughness', 'Elastic energy vs total energy to fracture', 'Toughness measured by <strong>Charpy / Izod</strong> impact tests'],
    ['Brinell (HB)', 'Hardened steel / WC ball', 'Best for soft metals, cast irons, coarse grains'],
    ['Rockwell (HRC / HRB)', 'Diamond cone (C) / steel ball (B)', 'Fast direct depth reading; HRC for hardened steels'],
    ['Vickers (HV)', '136° diamond pyramid', 'Wide range from very soft to ultra-hard'],
    ['Creep / Fatigue', 'Slow strain under constant load at high $T$ / cyclic load', 'Endurance limit: stress for infinite life (steels)'],
  ]
)}

<h3 data-sec="Worked examples">Worked Examples (SSC JE PYQ Archetypes)</h3>

${ex(
  '1. Carbon Percentage Classification [SSC JE 2024]',
  'A carbon steel contains about 0.21% carbon. What type of carbon steel is it?',
  '<strong>Low carbon (mild) steel.</strong> Carbon range: low carbon = 0.05–0.30%, medium carbon = 0.30–0.60%, high carbon = 0.60–1.50%. At 0.21% C it is ductile and readily weldable.'
)}

${ex(
  '2. Hardest Cast Iron [SSC JE 2024]',
  'Which type of cast iron is the hardest among all?',
  '<strong>White cast iron.</strong> All its carbon exists as combined <strong>cementite ($\text{Fe}_3\text{C}$)</strong>, making it extremely hard, wear-resistant, brittle, and nearly unmachinable.'
)}

${ex(
  '3. Assertion–Reason: Ductility of Gold [SSC JE 2024]',
  '<strong>A:</strong> During tensile testing of gold, necking occurred. <strong>R:</strong> Gold is a brittle material.',
  '<strong>A is true, R is false.</strong> Necking is the hallmark of a <strong>ductile</strong> material undergoing large plastic deformation. Gold has an FCC structure and is the most ductile metal.'
)}

${ex(
  '4. Red Hardness of Tool Materials [SSC JE 2023]',
  'The property of a tool material to retain its hardness at elevated temperature is known as:',
  '<strong>Red hardness</strong> (also called hot hardness). Crucial for HSS, cemented carbides, ceramics, and cBN during high-speed machining.'
)}

${ex(
  '5. Bourdon Tube &amp; Cavitation-Resistant Alloys [SSC JE 2022–2023]',
  'Which copper alloy is used for Bourdon tubes in pressure gauges? Which steel resists cavitation best?',
  '<strong>Phosphor bronze</strong> (Cu–Sn–P) for Bourdon tubes due to high elasticity and fatigue resistance. <strong>Stainless steel</strong> (and austenitic Cr–Ni steels / stellite) resists cavitation erosion in hydraulic turbines and pumps.'
)}

<h3 data-sec="Last-minute checklist">Last-Minute Checklist</h3>
${PTS('Must-Memorise Before Exam', [
  '<strong>APF &amp; CN:</strong> SC (0.52, 6) · BCC (0.68, 8) · FCC (0.74, 12) · HCP (0.74, 12).',
  '<strong>Allotropy of Fe:</strong> α-Fe (BCC, &lt;912°C) → γ-Fe (FCC, 912–1394°C) → δ-Fe (BCC, 1394–1538°C).',
  '<strong>Fe–C invariants:</strong> Peritectic 1493°C (0.16% C) · Eutectic 1147°C (4.3% C) · Eutectoid 727°C (0.76% C).',
  '<strong>Steel vs CI:</strong> Steel &lt; 2.11% C · Cast iron &gt; 2.11% C · Cementite Fe₃C = 6.67% C.',
  '<strong>Heat treatment:</strong> Annealing (furnace cool, soft) · Normalising (air cool, fine grain) · Quenching (martensite) · Tempering (reduces brittleness).',
  '<strong>Alloy stars:</strong> Phosphor bronze = Bourdon tube · Grey CI = machine beds (damping) · White CI = hardest · HSS = red hardness · Duralumin = aircraft.',
  '<strong>Elasticity &amp; testing:</strong> Elasticity = recovers shape on unloading · Resilience = elastic area · Toughness = total area (Charpy/Izod).',
])}

{{CTA}}`
