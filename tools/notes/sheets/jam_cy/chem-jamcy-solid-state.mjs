import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision sheet for Solid State: 7 crystal systems, 14 Bravais lattices, Miller indices, Bragg diffraction, systematic absences, close packing, voids, density, Born–Haber cycle, defects, band theory, and Debye frequency.',
  refs: ['Atkins’ Physical Chemistry', 'West — Solid State Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'unit-cells-lattices · xray-structures · packing-bands · defects-lattice-energy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '26 (2016–2026) · 11 MCQ, 3 MSQ, 12 NAT'],
  ['Weightage', '~2–3 questions every year (high NAT yield)'],
  ['Focus', 'Unit cells (9), XRD (7), Defects & Lattice Energy (7), Packing & Bands (3)'],
  ['Traps', '2θ vs θ in Bragg’s law, atomization of Cl₂ (½ bond energy), inverse spinel Fe³⁺ sites'],
])}

${MAP('Solid State — Big-Picture Concept Map', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ss-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="40" width="120" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="68" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Crystal Lattice</text>
  <text x="68" y="80" text-anchor="middle" font-size="9" fill="#0369a1">7 Systems · 14 Bravais</text>

  <line x1="128" y1="69" x2="152" y2="69" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-map-arr)"/>

  <rect x="156" y="16" width="120" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="216" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Miller Indices</text>
  <text x="216" y="51" text-anchor="middle" font-size="9" fill="#92400e">(hkl) &amp; d-spacing</text>

  <rect x="156" y="76" width="120" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="216" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Packing &amp; Voids</text>
  <text x="216" y="111" text-anchor="middle" font-size="9" fill="#166534">SC · BCC · FCC · HCP</text>

  <line x1="276" y1="39" x2="306" y2="39" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-map-arr)"/>
  <line x1="276" y1="99" x2="306" y2="99" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-map-arr)"/>

  <rect x="310" y="16" width="130" height="46" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="375" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Bragg’s Law &amp; XRD</text>
  <text x="375" y="51" text-anchor="middle" font-size="9" fill="#9d174d">nλ = 2d sinθ · Absences</text>

  <rect x="310" y="76" width="130" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="375" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Ionic Structures</text>
  <text x="375" y="111" text-anchor="middle" font-size="9" fill="#5b21b6">Density · Spinels · r+/r−</text>

  <line x1="440" y1="39" x2="472" y2="58" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-map-arr)"/>
  <line x1="440" y1="99" x2="472" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-map-arr)"/>

  <rect x="476" y="16" width="194" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="573" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Defects &amp; Born–Haber</text>
  <text x="573" y="51" text-anchor="middle" font-size="9" fill="#991b1b">Schottky · Frenkel · U₀</text>

  <rect x="476" y="76" width="194" height="46" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="573" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bands &amp; Debye Temp</text>
  <text x="573" y="111" text-anchor="middle" font-size="9" fill="#334155">Metals · Semicond. · θD</text>
</svg>`, 'Flow from lattice geometry to X-ray diffraction, packing, thermodynamics, defects, and electronic structure.')}

<h3 data-sec="Crystal Systems & Bravais Lattices">1. Crystal Systems &amp; 14 Bravais Lattices</h3>
${C('A <b>crystal lattice</b> is a regular 3D periodic array of points. Assigning a <b>basis</b> (atom or group of atoms) to every lattice point produces the crystal structure: <b>Crystal = Lattice + Basis</b>. There are exactly <b>7 crystal systems</b> and <b>14 Bravais lattices</b> classified by axial lengths ($a, b, c$) and interaxial angles ($\\alpha, \\beta, \\gamma$).')}

${bento(
  span(7, T(['Crystal System', 'Axial Lengths', 'Interaxial Angles', 'Bravais Types', 'Count'], [
    ['Cubic', '$a = b = c$', '$\\alpha = \\beta = \\gamma = 90^\\circ$', 'P, I, F', '3'],
    ['Tetragonal', '$a = b \\neq c$', '$\\alpha = \\beta = \\gamma = 90^\\circ$', 'P, I', '2'],
    ['Orthorhombic', '$a \\neq b \\neq c$', '$\\alpha = \\beta = \\gamma = 90^\\circ$', 'P, I, F, C', '4'],
    ['Monoclinic', '$a \\neq b \\neq c$', '$\\alpha = \\gamma = 90^\\circ \\neq \\beta$', 'P, C', '2'],
    ['Triclinic', '$a \\neq b \\neq c$', '$\\alpha \\neq \\beta \\neq \\gamma \\neq 90^\\circ$', 'P', '1'],
    ['Hexagonal', '$a = b \\neq c$', '$\\alpha = \\beta = 90^\\circ,\\; \\gamma = 120^\\circ$', 'P', '1'],
    ['Rhombohedral', '$a = b = c$', '$\\alpha = \\beta = \\gamma \\neq 90^\\circ$', 'P', '1'],
  ])),
  span(5, `<div class="fig-box" style="padding:8px;text-align:center;">
    <svg viewBox="0 0 240 165" width="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Back edges -->
      <line x1="75" y1="25" x2="195" y2="25" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="75" y1="25" x2="75" y2="115" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="75" y1="115" x2="195" y2="115" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="195" y1="25" x2="195" y2="115" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <!-- Front face -->
      <polygon points="35,55 155,55 155,145 35,145" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <!-- Connecting edges -->
      <line x1="35" y1="55" x2="75" y2="25" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="155" y1="55" x2="195" y2="25" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="155" y1="145" x2="195" y2="115" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="35" y1="145" x2="75" y2="115" stroke="#0284c7" stroke-width="2"/>
      <!-- Axes highlights from origin (35,145) -->
      <line x1="35" y1="145" x2="155" y2="145" stroke="#dc2626" stroke-width="2"/>
      <line x1="35" y1="145" x2="35" y2="55" stroke="#16a34a" stroke-width="2"/>
      <circle cx="35" cy="145" r="3.5" fill="#0f172a"/>
      <!-- Labels -->
      <text x="95" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">b</text>
      <text x="20" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">c</text>
      <text x="64" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">a</text>
      <text x="58" y="142" font-size="10" fill="#475569">γ</text>
      <text x="41" y="122" font-size="10" fill="#475569">α</text>
      <text x="52" y="129" font-size="10" fill="#475569">β</text>
    </svg>
    <div style="font-size:9.5px;color:#475569;margin-top:2px;">Unit cell parameters: edges <b>a, b, c</b> &amp; angles <b>α</b> (b,c), <b>β</b> (a,c), <b>γ</b> (a,b)</div>
  </div>`)
)}

${key('<b>Orthorhombic</b> is the <b>only</b> crystal system that exhibits all 4 Bravais lattice types (P, I, F, C) — directly tested in JAM CY 2022! <b>Triclinic</b> is the least symmetric (only P). Total: 3 + 2 + 4 + 2 + 1 + 1 + 1 = <b>14 Bravais lattices</b>.')}
${trap('In a <b>2D square lattice</b> of side $a$ with touching circles of radius $r$ ($a = 2r$), the packing area fraction is $\\frac{\\pi r^2}{(2r)^2} = \\frac{\\pi}{4} \\approx 78.54\\%$ (JAM CY 2024 NAT). For a 2D hexagonal lattice, it is $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.69\\%$.')}

<h3 data-sec="Miller Indices & Interplanar Spacing">2. Miller Indices (hkl) &amp; Interplanar Spacing</h3>
${STEPS('Finding Miller Indices (hkl)', [
  'Determine the intercepts of the plane on the crystallographic axes in multiples of unit cell lengths: $(p, q, r)$.',
  'Take reciprocals of the intercepts: $(1/p,\\; 1/q,\\; 1/r)$. (If a plane is parallel to an axis, intercept is $\\infty$, reciprocal is $0$.)',
  'Clear fractions by multiplying by the LCM to obtain the smallest set of integers $(hkl)$. Negative indices are written with a bar, e.g. $(\\bar{1}00)$.',
])}

${bento(
  span(8, F('Interplanar Spacing — Orthorhombic', '$$\\frac{1}{d_{hkl}^2} = \\frac{h^2}{a^2} + \\frac{k^2}{b^2} + \\frac{l^2}{c^2}$$', 'Most general orthogonal case (JAM CY 2023 Q23)')),
  span(4, F('Cubic', '$$d_{hkl} = \\frac{a}{\\sqrt{h^2+k^2+l^2}}$$', 'Special case $a=b=c$')),
  span(6, F('Tetragonal ($a = b \\neq c$)', '$$\\frac{1}{d_{hkl}^2} = \\frac{h^2+k^2}{a^2} + \\frac{l^2}{c^2}$$', 'Note $a=b$')),
  span(6, F('Hexagonal ($\\gamma = 120^\\circ$)', '$$\\frac{1}{d_{hkl}^2} = \\frac{4}{3}\\left(\\frac{h^2+hk+k^2}{a^2}\\right) + \\frac{l^2}{c^2}$$', 'Cross term $hk$ appears!')),
)}

<div class="fig-box" style="padding:8px;margin:8px 0;text-align:center;">
  <svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg">
    <!-- (100) plane -->
    <g transform="translate(30,10)">
      <polygon points="15,25 75,25 75,85 15,85" fill="none" stroke="#334155" stroke-width="1.2"/>
      <polygon points="35,10 95,10 95,70 35,70" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="15" y1="25" x2="35" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="25" x2="95" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="85" x2="95" y2="70" stroke="#334155" stroke-width="1.2"/>
      <line x1="15" y1="85" x2="35" y2="70" stroke="#334155" stroke-width="1.2"/>
      <polygon points="75,25 95,10 95,70 75,85" fill="#0284c7" fill-opacity="0.35" stroke="#0284c7" stroke-width="1.6"/>
      <text x="55" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">(100) · d = a</text>
    </g>
    <!-- (110) plane -->
    <g transform="translate(240,10)">
      <polygon points="15,25 75,25 75,85 15,85" fill="none" stroke="#334155" stroke-width="1.2"/>
      <polygon points="35,10 95,10 95,70 35,70" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="15" y1="25" x2="35" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="25" x2="95" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="85" x2="95" y2="70" stroke="#334155" stroke-width="1.2"/>
      <line x1="15" y1="85" x2="35" y2="70" stroke="#334155" stroke-width="1.2"/>
      <polygon points="15,25 95,10 95,70 15,85" fill="#16a34a" fill-opacity="0.32" stroke="#16a34a" stroke-width="1.6"/>
      <text x="55" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">(110) · d = a/√2</text>
    </g>
    <!-- (111) plane -->
    <g transform="translate(450,10)">
      <polygon points="15,25 75,25 75,85 15,85" fill="none" stroke="#334155" stroke-width="1.2"/>
      <polygon points="35,10 95,10 95,70 35,70" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="15" y1="25" x2="35" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="25" x2="95" y2="10" stroke="#334155" stroke-width="1.2"/>
      <line x1="75" y1="85" x2="95" y2="70" stroke="#334155" stroke-width="1.2"/>
      <line x1="15" y1="85" x2="35" y2="70" stroke="#334155" stroke-width="1.2"/>
      <polygon points="75,85 15,85 95,10" fill="#d97706" fill-opacity="0.35" stroke="#d97706" stroke-width="1.6"/>
      <text x="55" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">(111) · d = a/√3</text>
    </g>
  </svg>
  <div style="font-size:9.5px;color:#475569;">High-symmetry Miller planes in a cubic unit cell: larger $(hkl)$ gives <b>smaller</b> interplanar spacing $d_{hkl}$.</div>
</div>

<h3 data-sec="Bragg's Law & XRD Systematic Absences">3. Bragg’s Law &amp; XRD Systematic Absences</h3>
${bento(
  span(6, F('Bragg’s Law', '$$n\\lambda = 2d_{hkl}\\sin\\theta$$', '$n$ = diffraction order, $\\theta$ = glancing angle')),
  span(6, F('Smallest Detectable $d_{hkl}$', '$$d_{\\min} = \\frac{\\lambda}{2} \\quad (\\text{when } n=1,\\; \\sin\\theta = 1)$$', 'For $\\lambda=1.54\\,\\text{\\AA}$, $d_{\\min}=0.77\\,\\text{\\AA}$')),
)}

<div class="fig-box" style="padding:8px;margin:8px 0;text-align:center;">
  <svg viewBox="0 0 560 118" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="ss-ray-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>
    <!-- Crystal planes -->
    <line x1="60" y1="45" x2="500" y2="45" stroke="#0f172a" stroke-width="1.5"/>
    <line x1="60" y1="90" x2="500" y2="90" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Atoms -->
    <circle cx="150" cy="45" r="4" fill="#0284c7"/>
    <circle cx="280" cy="45" r="4" fill="#0284c7"/>
    <circle cx="410" cy="45" r="4" fill="#0284c7"/>
    <circle cx="150" cy="90" r="4" fill="#0284c7"/>
    <circle cx="280" cy="90" r="4" fill="#0284c7"/>
    <circle cx="410" cy="90" r="4" fill="#0284c7"/>
    <!-- Incident & reflected rays -->
    <line x1="175" y1="8" x2="280" y2="45" stroke="#dc2626" stroke-width="1.8" marker-end="url(#ss-ray-arr)"/>
    <line x1="280" y1="45" x2="385" y2="8" stroke="#dc2626" stroke-width="1.8" marker-end="url(#ss-ray-arr)"/>
    <line x1="115" y1="32" x2="280" y2="90" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#ss-ray-arr)"/>
    <line x1="280" y1="90" x2="445" y2="32" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#ss-ray-arr)"/>
    <!-- Perpendiculars for path diff -->
    <line x1="280" y1="45" x2="256" y2="82" stroke="#16a34a" stroke-width="1.5"/>
    <line x1="280" y1="45" x2="304" y2="82" stroke="#16a34a" stroke-width="1.5"/>
    <!-- d label -->
    <line x1="470" y1="45" x2="470" y2="90" stroke="#475569" stroke-width="1.2"/>
    <text x="482" y="71" font-size="11" font-weight="700" fill="#0f172a">d</text>
    <!-- Angle θ -->
    <text x="225" y="40" font-size="10.5" font-weight="700" fill="#dc2626">θ</text>
    <text x="330" y="40" font-size="10.5" font-weight="700" fill="#dc2626">θ</text>
    <text x="280" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Total path difference = 2d sinθ = nλ</text>
  </svg>
</div>

${T(['Lattice Type', 'Condition for Allowed Reflections', 'First Allowed $(hkl)$', '$\\sin^2\\theta$ Ratio Pattern ($h^2+k^2+l^2$)'], [
  ['Simple Cubic (SC / P)', 'All $(hkl)$ allowed', '(100), (110), (111), (200)', '1 : 2 : 3 : 4 : 5 : 6 : 8'],
  ['Body-Centered (BCC / I)', '$h + k + l = \\text{even}$', '(110), (200), (211), (220)', '2 : 4 : 6 : 8 : 10 : 12 (1 : 2 : 3 : 4...)'],
  ['Face-Centered (FCC / F)', '$h, k, l$ all odd OR all even', '(111), (200), (220), (311)', '3 : 4 : 8 : 11 : 12 : 16'],
  ['Diamond Cubic', 'FCC + $(h+k+l = 4n)$ if all even', '(111), (220), (311), (400)', '3 : 8 : 11 : 16 : 19 : 24'],
])}

${trap('Always check whether the exam gives <b>$2\\theta$</b> (diffraction angle) or <b>$\\theta$</b> (Bragg angle)! In JAM CY 2022 Q48, $2\\theta = 20.2^\\circ \\Rightarrow \\theta = 10.1^\\circ$ before plugging into $\\sin\\theta$.')}

<h3 data-sec="Packing, Close Packing & Voids">4. Packing Efficiency, Close Packing &amp; Voids</h3>
${T(['Structure', 'Atoms / Cell ($Z$)', 'CN', '$a$ vs $r$', 'Packing Efficiency', 'Void Fraction'], [
  ['Simple Cubic (SC)', '1', '6', '$a = 2r$', '$\\pi/6 = 52.4\\%$', '47.6%'],
  ['Body-Centered (BCC)', '2', '8', '$a = 4r/\\sqrt{3}$', '$\\sqrt{3}\\pi/8 = 68.0\\%$', '32.0%'],
  ['Face-Centered (FCC / CCP)', '4', '12', '$a = 2\\sqrt{2}\\,r$', '$\\sqrt{2}\\pi/6 = 74.05\\%$', '25.95%'],
  ['Hexagonal Close-Packed (HCP)', '6', '12', '$a = 2r,\\; c = a\\sqrt{8/3}$', '$74.05\\%$', '25.95%'],
  ['Diamond Cubic', '8', '4', '$a = 8r/\\sqrt{3}$', '$\\sqrt{3}\\pi/16 = 34.0\\%$', '66.0%'],
])}

<div class="fig-box" style="padding:8px;margin:8px 0;text-align:center;">
  <svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg">
    <!-- SC -->
    <g transform="translate(30,10)">
      <rect x="20" y="10" width="76" height="76" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
      <circle cx="20" cy="10" r="14" fill="#0284c7" fill-opacity="0.7" stroke="#0c4a6e"/>
      <circle cx="96" cy="10" r="14" fill="#0284c7" fill-opacity="0.7" stroke="#0c4a6e"/>
      <circle cx="20" cy="86" r="14" fill="#0284c7" fill-opacity="0.7" stroke="#0c4a6e"/>
      <circle cx="96" cy="86" r="14" fill="#0284c7" fill-opacity="0.7" stroke="#0c4a6e"/>
      <text x="58" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">SC · a = 2r · 52.4%</text>
    </g>
    <!-- BCC -->
    <g transform="translate(230,10)">
      <rect x="20" y="10" width="76" height="76" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
      <line x1="20" y1="86" x2="96" y2="10" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
      <circle cx="20" cy="10" r="12" fill="#16a34a" fill-opacity="0.65" stroke="#14532d"/>
      <circle cx="96" cy="10" r="12" fill="#16a34a" fill-opacity="0.65" stroke="#14532d"/>
      <circle cx="20" cy="86" r="12" fill="#16a34a" fill-opacity="0.65" stroke="#14532d"/>
      <circle cx="96" cy="86" r="12" fill="#16a34a" fill-opacity="0.65" stroke="#14532d"/>
      <circle cx="58" cy="48" r="14" fill="#22c55e" stroke="#14532d" stroke-width="1.4"/>
      <text x="58" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">BCC · √3a = 4r · 68%</text>
    </g>
    <!-- FCC -->
    <g transform="translate(430,10)">
      <rect x="20" y="10" width="76" height="76" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
      <line x1="20" y1="86" x2="96" y2="10" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,2"/>
      <circle cx="20" cy="10" r="12" fill="#d97706" fill-opacity="0.65" stroke="#78350f"/>
      <circle cx="96" cy="10" r="12" fill="#d97706" fill-opacity="0.65" stroke="#78350f"/>
      <circle cx="20" cy="86" r="12" fill="#d97706" fill-opacity="0.65" stroke="#78350f"/>
      <circle cx="96" cy="86" r="12" fill="#d97706" fill-opacity="0.65" stroke="#78350f"/>
      <circle cx="58" cy="48" r="13" fill="#f59e0b" stroke="#78350f" stroke-width="1.4"/>
      <text x="58" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">FCC · √2a = 4r · 74%</text>
    </g>
  </svg>
  <div style="font-size:9.5px;color:#475569;">Contact directions: along edge (SC), body diagonal (BCC), and face diagonal (FCC).</div>
</div>

${bento(
  span(6, F('Density of a Unit Cell', '$$\\rho = \\frac{Z \\cdot M}{N_A \\cdot a^3}$$', '$a$ in cm gives $\\rho$ in $\\text{g cm}^{-3}$; $1\\,\\text{\\AA}=10^{-8}\\,\\text{cm}$')),
  span(6, F('Voids in Close Packing ($N$ spheres)', '$$\\text{Octahedral} = N,\\quad \\text{Tetrahedral} = 2N$$', 'FCC ($N=4$): 4 Oct + 8 Tet voids')),
)}

${T(['Ionic Structure', 'Anion Lattice', 'Cation Void Occupancy', 'CN (Cation : Anion)', 'Z per Cell'], [
  ['NaCl (Rock Salt)', 'FCC ($\text{Cl}^-$)', '100% Octahedral', '6 : 6', '4'],
  ['CsCl', 'SC ($\text{Cl}^-$)', 'Body center', '8 : 8', '1'],
  ['ZnS (Zinc Blende)', 'FCC ($\text{S}^{2-}$)', '50% Tetrahedral (alt.)', '4 : 4', '4'],
  ['CaF₂ (Fluorite)', 'FCC ($\text{Ca}^{2+}$)', '$\text{F}^-$ in 100% Tet', '8 : 4', '4'],
  ['Fe₃O₄ (Inverse Spinel)', 'FCC ($\text{O}^{2-}$)', '$\text{Fe}^{3+}$: 1/8 Tet + 1/4 Oct; $\text{Fe}^{2+}$: 1/4 Oct', '4 &amp; 6', '1 (per f.u.)'],
])}

${key('<b>Inverse Spinel $\\text{Fe}_3\\text{O}_4$ = $\\text{Fe}^{3+}[\\text{Fe}^{2+}\\text{Fe}^{3+}]\\text{O}_4$</b>: per formula unit there is <b>1 $\\text{Fe}^{3+}$</b> in a tetrahedral site (CN = 4), <b>1 $\\text{Fe}^{3+}$</b> in an octahedral site (CN = 6), and <b>1 $\\text{Fe}^{2+}$</b> in an octahedral site (CN = 6). Directly tested in JAM CY 2026 Q52!')}

<h3 data-sec="Born-Haber Cycle & Lattice Energy">5. Born–Haber Cycle &amp; Lattice Energy</h3>
${C('The <b>lattice energy ($U_0$)</b> is the enthalpy change when 1 mole of an ionic solid is formed from its gaseous ions (exothermic by IUPAC sign convention, e.g. $-973\\,\\text{kJ mol}^{-1}$ for CuCl). By Hess’s Law, the enthalpy of formation $\\Delta H_f^\\circ$ equals the sum of all steps in the Born–Haber cycle.')}

${F('Born–Haber Cycle for MX ($\\text{M}^+\\text{X}^-$)', '$$\\Delta H_f^\\circ = \\Delta H_{\\text{sub}}(\\text{M}) + \\text{IE}_1(\\text{M}) + \\tfrac{1}{2}\\Delta H_{\\text{diss}}(\\text{X}_2) + \\Delta H_{\\text{eg}}(\\text{X}) + U_0$$', 'Note: if <b>atomization</b> energy of X₂ is given, it is already per mole of X atoms!')}

<div class="fig-box" style="padding:8px;margin:8px 0;text-align:center;">
  <svg viewBox="0 0 560 130" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="ss-bh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Levels -->
    <line x1="30" y1="88" x2="170" y2="88" stroke="#0f172a" stroke-width="2"/>
    <text x="100" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Cu(s) + ½Cl₂(g)</text>

    <line x1="30" y1="115" x2="170" y2="115" stroke="#16a34a" stroke-width="2"/>
    <text x="100" y="127" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">CuCl(s)  [ΔHf° = −117 kJ]</text>

    <line x1="210" y1="22" x2="360" y2="22" stroke="#dc2626" stroke-width="2"/>
    <text x="285" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Cu⁺(g) + e⁻ + Cl(g)</text>

    <line x1="390" y1="54" x2="530" y2="54" stroke="#0284c7" stroke-width="2"/>
    <text x="460" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Cu⁺(g) + Cl⁻(g)</text>

    <!-- Arrows -->
    <line x1="100" y1="88" x2="100" y2="113" stroke="#16a34a" stroke-width="1.6" marker-end="url(#ss-bh-arr)"/>
    <line x1="150" y1="88" x2="215" y2="24" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ss-bh-arr)"/>
    <text x="155" y="46" font-size="9" fill="#991b1b">+ΔHsub+IE+ΔHatom</text>
    <line x1="355" y1="22" x2="395" y2="52" stroke="#0284c7" stroke-width="1.6" marker-end="url(#ss-bh-arr)"/>
    <text x="392" y="33" font-size="9" fill="#0369a1">EA (−349)</text>
    <line x1="460" y1="54" x2="172" y2="114" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#ss-bh-arr)"/>
    <text x="345" y="96" font-size="9.5" font-weight="700" fill="#5b21b6">U₀ = −973 kJ/mol</text>
  </svg>
</div>

<h3 data-sec="Crystal Defects">6. Crystal Defects (Point, Non-Stoichiometric)</h3>
${VS('Schottky vs Frenkel Defects',
  ['<b>Schottky Defect</b>', 'Equal number of <b>cation and anion vacancies</b>.', '<b>Density decreases</b>.', 'Favoured by high CN and similar ion sizes ($r_+/r_- \\approx 1$).', 'Examples: NaCl, KCl, CsCl, AgBr.'],
  ['<b>Frenkel Defect</b>', 'Ion (usually smaller <b>cation</b>) leaves lattice site to occupy an <b>interstitial site</b>.', '<b>Density remains unchanged</b>.', 'Favoured by low CN and large size difference ($r_+ \\ll r_-$).', 'Examples: ZnS, AgCl, AgBr, AgI.']
)}

<div class="fig-box" style="padding:8px;margin:8px 0;text-align:center;">
  <svg viewBox="0 0 600 105" width="100%" xmlns="http://www.w3.org/2000/svg">
    <!-- Schottky -->
    <g transform="translate(20,5)">
      <rect x="0" y="0" width="250" height="92" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
      <text x="125" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Schottky (Vacancy Pair)</text>
      <circle cx="50" cy="40" r="10" fill="#0284c7"/><text x="50" y="44" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="95" cy="40" r="10" fill="#fff" stroke="#dc2626" stroke-dasharray="3,2" stroke-width="1.5"/>
      <circle cx="140" cy="40" r="10" fill="#0284c7"/><text x="140" y="44" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="185" cy="40" r="10" fill="#dc2626"/><text x="185" y="44" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="50" cy="70" r="10" fill="#dc2626"/><text x="50" y="74" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="95" cy="70" r="10" fill="#0284c7"/><text x="95" y="74" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="140" cy="70" r="10" fill="#fff" stroke="#0284c7" stroke-dasharray="3,2" stroke-width="1.5"/>
      <circle cx="185" cy="70" r="10" fill="#0284c7"/><text x="185" y="74" text-anchor="middle" font-size="10" fill="#fff">+</text>
    </g>
    <!-- Frenkel -->
    <g transform="translate(330,5)">
      <rect x="0" y="0" width="250" height="92" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
      <text x="125" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Frenkel (Interstitial Cation)</text>
      <circle cx="50" cy="40" r="10" fill="#0284c7"/><text x="50" y="44" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="95" cy="40" r="10" fill="#dc2626"/><text x="95" y="44" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="140" cy="40" r="10" fill="#fff" stroke="#0284c7" stroke-dasharray="3,2" stroke-width="1.5"/>
      <circle cx="185" cy="40" r="10" fill="#dc2626"/><text x="185" y="44" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="50" cy="70" r="10" fill="#dc2626"/><text x="50" y="74" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="95" cy="70" r="10" fill="#0284c7"/><text x="95" y="74" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="140" cy="70" r="10" fill="#dc2626"/><text x="140" y="74" text-anchor="middle" font-size="10" fill="#fff">−</text>
      <circle cx="185" cy="70" r="10" fill="#0284c7"/><text x="185" y="74" text-anchor="middle" font-size="10" fill="#fff">+</text>
      <circle cx="163" cy="55" r="8" fill="#0284c7"/><text x="163" y="58.5" text-anchor="middle" font-size="9" fill="#fff">+</text>
    </g>
  </svg>
</div>

${PTS('Non-Stoichiometric Defects', [
  '<b>Metal-excess (Anionic vacancy / F-centre):</b> Electron trapped in an anion vacancy imparts colour (e.g. yellow NaCl, pink LiCl, violet KCl).',
  '<b>Metal-deficiency:</b> Transition metal shows higher oxidation state (e.g. $\\text{Fe}_{0.95}\\text{O}$, $\\text{Ni}_{0.98}\\text{O}$) — p-type semiconductor.',
  '<b>AgBr</b> is the classic crystal that exhibits <b>both</b> Schottky and Frenkel defects.',
])}

<h3 data-sec="Band Theory & Debye Frequency">7. Band Theory, Semiconductors &amp; Debye Temperature</h3>
${bento(
  span(4, F('Metal', '$$E_g = 0$$', 'Overlapping valence &amp; conduction bands')),
  span(4, F('Semiconductor', '$$E_g \\approx 0.1\\text{–}3\\,\\text{eV}$$', 'Conductivity increases with $T$')),
  span(4, F('Insulator', '$$E_g &gt; 3\\text{–}5\\,\\text{eV}$$', 'Filled VB, empty CB')),
  span(12, F('Debye Temperature &amp; Maximum Oscillation Frequency', '$$\\theta_D = \\frac{h\\nu_D}{k_B} \\implies \\frac{\\nu_{D,1}}{\\nu_{D,2}} = \\frac{\\theta_{D,1}}{\\theta_{D,2}}$$', 'JAM CY 2026 Q46: diamond (2230 K) vs copper (343 K) $\\Rightarrow Y = 6.50$')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Orthorhombic Interplanar Spacing (JAM CY 2023 Q23)',
  'Find the separation (in nm) of $\\{134\\}$ planes of an orthorhombic unit cell with $a = 0.5\\,\\text{nm}$, $b = 0.6\\,\\text{nm}$, and $c = 0.8\\,\\text{nm}$.',
  '$\\frac{1}{d^2} = \\frac{1^2}{0.5^2} + \\frac{3^2}{0.6^2} + \\frac{4^2}{0.8^2} = 4 + 25 + 25 = 54\\,\\text{nm}^{-2}$. Therefore $d = \\frac{1}{\\sqrt{54}} \\approx \\mathbf{0.136\\,\\text{nm}}$.')}

${ex('2. Bragg’s Law &amp; Smallest $d$-spacing (JAM CY 2026 Q09)',
  'For first-order diffraction, what is the smallest value of $d_{hkl}$ detectable with X-rays of wavelength $\\lambda = 1.54\\,\\text{\\AA}$?',
  'From $n\\lambda = 2d\\sin\\theta$, $d$ is minimized when $\\sin\\theta = 1$ ($\\theta = 90^\\circ$). For $n=1$: $d_{\\min} = \\frac{\\lambda}{2} = \\frac{1.54}{2} = \\mathbf{0.77\\,\\text{\\AA}}$.')}

${ex('3. Born–Haber Cycle for CuCl (JAM CY 2023 Q49)',
  'Calculate $\\Delta H_f^\\circ(\\text{CuCl})$ given: $\\Delta H_{\\text{atom}}(\\text{Cu}) = +338$, $\\text{IE}(\\text{Cu}) = +746$, $\\Delta H_{\\text{atom}}(\\text{Cl}_2) = +121$, $\\text{EA}(\\text{Cl}) = -349$, and $U_0(\\text{CuCl}) = -973\\,\\text{kJ mol}^{-1}$.',
  '$\\Delta H_f^\\circ = 338 + 746 + 121 + (-349) + (-973) = \\mathbf{-117\\,\\text{kJ mol}^{-1}}$.')}

${ex('4. Bragg Angle at $2\\theta = 20.2^\\circ$ (JAM CY 2022 Q48)',
  'Find the $d$-spacing for first-order XRD ($\\lambda = 1.54\\,\\text{\\AA}$) of fcc Fe at $2\\theta = 20.2^\\circ$.',
  'First divide by 2: $\\theta = 10.1^\\circ$. Then $d = \\frac{1.54}{2\\sin(10.1^\\circ)} = \\frac{1.54}{2(0.17537)} \\approx \\mathbf{4.391\\,\\text{\\AA}}$.')}

${ex('5. Inverse Spinel Fe₃O₄ (JAM CY 2026 Q52)',
  'The number of iron atom(s) in $\\text{Fe}_3\\text{O}_4$ with oxidation state III and coordination number 6 is ___.',
  '$\\text{Fe}_3\\text{O}_4$ is an inverse spinel $\\text{Fe}^{3+}_{\\text{tet}}[\\text{Fe}^{2+}\\text{Fe}^{3+}]_{\\text{oct}}\\text{O}_4$. Exactly <b>1</b> $\\text{Fe}^{3+}$ ion occupies an octahedral site (CN = 6).')}

${ex('6. Debye Frequency Ratio (JAM CY 2026 Q46)',
  'Given $\\theta_D(\\text{diamond}) = 2230\\,\\text{K}$ and $\\theta_D(\\text{Cu}) = 343\\,\\text{K}$, find $\\nu_{D,\\text{diamond}} / \\nu_{D,\\text{Cu}}$.',
  'Since $\\nu_D = k_B \\theta_D / h$, the ratio is simply $Y = \\frac{2230}{343} = \\mathbf{6.50}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM CY Exam', [
  '<b>Orthorhombic</b> is the only system with all 4 Bravais types (P, I, F, C); total = 7 systems, 14 Bravais lattices.',
  '<b>XRD rules:</b> SC (all), BCC ($h+k+l$ even), FCC (all odd or all even). Always check $2\\theta$ vs $\\theta$!',
  '<b>Packing:</b> SC (52.4%) &lt; BCC (68%) &lt; FCC/HCP (74.05%); Diamond cubic is only 34%.',
  '<b>Voids:</b> $N$ spheres $\\Rightarrow$ $N$ octahedral, $2N$ tetrahedral.',
  '<b>Defects:</b> Schottky lowers density; Frenkel keeps density unchanged; AgBr shows both.',
  '<b>Debye frequency:</b> $\\nu_D \\propto \\theta_D$ directly.',
])}
{{CTA}}`
