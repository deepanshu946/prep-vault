import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Limits, fits, tolerances, gauges, sine bar, surface roughness, pressure/flow instruments, EOQ, break-even, and PERT-CPM for SSC JE Mechanical.',
  refs: ['R.K. Jain, Engineering Metrology', 'SSC JE Mechanical PYQs 2017–2026'],
  scope: 'Limits, fits & tolerances, Taylor principle & gauges, comparators, sine bar & interferometry, surface roughness, instrumentation, EOQ, break-even, PERT-CPM & line balancing',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '7 tagged (2017–2024) — all MCQs; heavy on matching instruments to measured variables'],
  ['Focus', 'Limits/fits, Taylor principle, sine bar, Pirani & dead-weight tester, EOQ & PERT-CPM'],
  ['Traps', 'Hole vs shaft basis zero line, GO/NO-GO wear allowance, EOQ holding cost units, CPM float'],
])}

${MAP('Industrial Metrology & Production Control Concept Map', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map for Industrial Metrology">
  <defs>
    <marker id="im-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="118" height="46" rx="8" fill="#0f172a"/>
  <text x="67" y="61" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Metrology &amp;</text>
  <text x="67" y="76" text-anchor="middle" fill="#cbd5e1" font-size="10">IE Control</text>

  <line x1="126" y1="53" x2="156" y2="26" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="126" y1="65" x2="156" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="126" y1="77" x2="156" y2="104" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>

  <rect x="160" y="8" width="150" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="235" y="29" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="600">Limits, Fits &amp; Gauges</text>

  <rect x="160" y="48" width="150" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="235" y="69" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="600">Angles, Finish &amp; Optics</text>

  <rect x="160" y="88" width="150" height="34" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="235" y="109" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="600">Instruments &amp; IE</text>

  <line x1="310" y1="25" x2="342" y2="25" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="310" y1="65" x2="342" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>
  <line x1="310" y1="105" x2="342" y2="105" stroke="#475569" stroke-width="1.4" marker-end="url(#im-arr)"/>

  <rect x="346" y="8" width="326" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="509" y="29" text-anchor="middle" fill="#1e293b" font-size="10">Hole/Shaft Basis (H, h) • Clearance / Interference • Taylor Principle</text>

  <rect x="346" y="48" width="326" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="509" y="69" text-anchor="middle" fill="#1e293b" font-size="10">Comparators • Sine Bar • Interferometry • Surface Roughness Ra</text>

  <rect x="346" y="88" width="326" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="509" y="109" text-anchor="middle" fill="#1e293b" font-size="10">Pirani / DWT / Pitot • EOQ • Break-Even • PERT-CPM • Line Balance</text>
</svg>`, 'Core syllabus map linking precision metrology, process instrumentation, and industrial engineering shortcuts.')}

<h3 data-sec="Limits, Fits & Tolerances">1. Limits, Fits &amp; Tolerances</h3>
${C('<strong>Tolerance</strong> is the permissible variation in size ($T = \\text{UL} - \\text{LL}$). <strong>Allowance</strong> is the intentional difference between the maximum material limits of mating parts ($\\text{Allowance} = \\text{Min Hole} - \\text{Max Shaft}$). Positive allowance gives clearance; negative gives interference.')}

${bento(
  span(4, F('Tolerance Grade', '$T = \\text{UL} - \\text{LL}$', 'Unilateral or bilateral')),
  span(4, F('Fundamental Unit (i)', '$i = 0.45\\sqrt[3]{D} + 0.001D$', 'i in μm, D in mm')),
  span(4, F('Allowance', '$\\text{Min Hole} - \\text{Max Shaft}$', '+ve clearance, -ve interference')),
)}

<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hole basis fits tolerance chart">
  <rect x="0" y="0" width="680" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Hole-Basis System (H-Hole Zero Line Reference)</text>
  <!-- Zero line -->
  <line x1="40" y1="92" x2="650" y2="92" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="36" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">0</text>
  <text x="646" y="106" text-anchor="end" fill="#475569" font-size="9">Basic Size (Zero Line)</text>

  <!-- Clearance Fit -->
  <text x="145" y="38" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="700">Clearance Fit</text>
  <rect x="95" y="54" width="44" height="38" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
  <text x="117" y="77" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="600">Hole</text>
  <rect x="150" y="104" width="44" height="30" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
  <text x="172" y="123" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Shaft</text>
  <text x="145" y="146" text-anchor="middle" fill="#475569" font-size="8.5">Shaft always below Hole</text>

  <!-- Transition Fit -->
  <text x="340" y="38" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">Transition Fit</text>
  <rect x="290" y="54" width="44" height="38" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
  <text x="312" y="77" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="600">Hole</text>
  <rect x="345" y="68" width="44" height="42" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
  <text x="367" y="93" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Shaft</text>
  <text x="340" y="146" text-anchor="middle" fill="#475569" font-size="8.5">Tolerance zones overlap</text>

  <!-- Interference Fit -->
  <text x="535" y="38" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">Interference Fit</text>
  <rect x="485" y="60" width="44" height="32" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
  <text x="507" y="80" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="600">Hole</text>
  <rect x="540" y="36" width="44" height="22" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <text x="562" y="51" text-anchor="middle" fill="#7f1d1d" font-size="9.5" font-weight="600">Shaft</text>
  <text x="535" y="146" text-anchor="middle" fill="#475569" font-size="8.5">Shaft always above Hole</text>
</svg>

${T(
  ['System / Feature', 'Zero Line Basis', 'Lower / Upper Dev.', 'Typical Use'],
  [
    ['Hole Basis (H)', 'Hole size kept constant', 'Hole LD = 0 (EI = 0)', 'Preferred in industry (standard reamers/drills)'],
    ['Shaft Basis (h)', 'Shaft size kept constant', 'Shaft UD = 0 (es = 0)', 'Cold-rolled/drawn shafts, bearings on one shaft'],
    ['Clearance Fit', 'Always positive gap', 'Min Hole ≥ Max Shaft', 'Sliding, running, loose fits (e.g., H7/g6)'],
    ['Transition Fit', 'Gap or overlap possible', 'Zones overlap', 'Locating, dowel, push fits (e.g., H7/j6, H7/k6)'],
    ['Interference Fit', 'Always negative gap', 'Max Hole ≤ Min Shaft', 'Press, force, shrink fits (e.g., H7/p6, H7/s6)'],
  ],
)}

${key('In the ISO system there are <strong>18 tolerance grades</strong> (IT01, IT0, IT1–IT16). IT6 = 10i, IT7 = 16i, IT8 = 25i, IT9 = 40i, IT10 = 64i (standard preferred series R5).')}

<h3 data-sec="Gauges & Taylor's Principle">2. Limit Gauges &amp; Taylor's Principle</h3>
${C('<strong>Taylor’s Principle</strong> governs the design of limit gauges for checking mating parts without reading a scale.')}
${PTS('Taylor’s Principle Rules', [
  '<strong>GO gauge</strong> checks the <strong>Maximum Material Limit (MML)</strong> — smallest hole or largest shaft — and must check <em>all dimensions simultaneously</em> (full-form gauge).',
  '<strong>NO-GO gauge</strong> checks the <strong>Minimum Material Limit (LML)</strong> — largest hole or smallest shaft — and must check <em>only one dimension at a time</em> (point/line contact).',
  '<strong>Wear allowance</strong> is provided only on the <strong>GO gauge</strong> (10% of gauge tolerance), inside the work tolerance zone so worn gauges still reject out-of-spec parts.',
  '<strong>Plug gauge</strong> checks internal features (holes); <strong>Snap / Ring gauge</strong> checks external features (shafts).',
])}
${trap('Never assign wear allowance to a NO-GO gauge in MCQs—NO-GO gauges rarely enter the workpiece, so they experience negligible wear.')}

<h3 data-sec="Comparators, Sine Bar & Interferometry">3. Comparators, Sine Bar &amp; Interferometry</h3>
${bento(
  span(4, F('Sine Bar Angle', '$\\sin\\theta = \\dfrac{h_2 - h_1}{L}$', 'Best for θ ≤ 15° (max 45°)')),
  span(4, F('Optical Flat Fringe', '$\\Delta h = \\dfrac{n\\lambda}{2}$', 'n = fringe count, λ = wavelength')),
  span(4, F('Surface Roughness', '$R_a = \\dfrac{1}{L}\\int_0^L |y|\\,dx$', 'CLA in μm; RMS ≈ 1.11 Ra')),
)}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sine bar right triangle geometry">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Surface plate -->
  <line x1="60" y1="120" x2="620" y2="120" stroke="#0f172a" stroke-width="2"/>
  <text x="340" y="136" text-anchor="middle" fill="#475569" font-size="9.5">Precision Surface Plate</text>
  <!-- Slip gauge stack -->
  <rect x="440" y="54" width="44" height="66" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
  <text x="462" y="90" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Slip</text>
  <text x="462" y="102" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="600">Gauges</text>
  <!-- Triangle hypotenuse (sine bar) -->
  <line x1="150" y1="120" x2="440" y2="54" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
  <circle cx="150" cy="112" r="8" fill="#334155"/>
  <circle cx="440" cy="46" r="8" fill="#334155"/>
  <!-- Right angle mark -->
  <polyline points="428,120 428,108 440,108" fill="none" stroke="#475569" stroke-width="1.2"/>
  <!-- Angle arc -->
  <path d="M 205 120 A 55 55 0 0 0 202 108" fill="none" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="218" y="114" fill="#b91c1c" font-size="11" font-weight="700">θ</text>
  <!-- Labels -->
  <text x="280" y="76" text-anchor="middle" fill="#0c4a6e" font-size="11" font-weight="700">L (Roller C-to-C)</text>
  <text x="502" y="88" fill="#78350f" font-size="11" font-weight="700">h = h2 - h1</text>
  <text x="530" y="34" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">sin(θ) = h / L</text>
  <text x="530" y="49" text-anchor="middle" fill="#475569" font-size="9">Max useful angle ≈ 45°</text>
</svg>

${T(
  ['Instrument', 'Principle / Type', 'Key Fact / Magnification'],
  [
    ['Dial Indicator', 'Mechanical (rack & pinion)', 'Low magnification; least count 0.01 mm'],
    ['Reed Comparator', 'Mechanical lever + reed', 'Frictionless; very high sensitivity'],
    ['Solex Air Gauge', 'Pneumatic (back-pressure)', 'No contact; ideal for deep holes & ovality'],
    ['Optical Flat', 'Light-wave interference', 'Checks flatness in μm using monochromatic light'],
    ['Toolmaker Microscope', 'Optical projection', 'Measures screw thread pitch, angle & form'],
  ],
)}

${C('<strong>Surface Roughness (Ra):</strong> Also called CLA (Centre Line Average). Standard cutoff length is <strong>0.8 mm</strong>. <em>Roughness</em> = high-frequency micro-irregularities (tool marks); <em>Waviness</em> = low-frequency secondary texture (machine vibration/chatter).')}

<h3 data-sec="Pressure, Flow & Noise Instruments">4. Pressure, Flow &amp; Noise Instruments (SSC JE PYQs)</h3>
${C('SSC JE repeatedly tests matching instruments to their measured physical variable. Memorize this high-yield lookup table.')}
${T(
  ['Instrument', 'Measures / Purpose', 'Working Principle'],
  [
    ['Dead Weight Tester', 'Calibration of pressure gauges', 'Known weights on known piston area ($P = F/A$)'],
    ['Pirani Gauge', 'Low / vacuum pressure', 'Heat loss from a heated filament wire'],
    ['Barometer', 'Atmospheric pressure', 'Mercury column balance (760 mmHg = 1 atm)'],
    ['Bourdon Tube Gauge', 'Gauge pressure (high)', 'Elastic flattening of curved C-tube'],
    ['Force Balance Transmitter', 'Differential pressure', 'Null-balance diaphragm + feedback force'],
    ['Hot-Wire Anemometer', 'Air/gas velocity & turbulence', 'Convective cooling of heated thin wire'],
    ['Pitot Tube', 'Local fluid velocity', 'Stagnation minus static pressure ($v = \\sqrt{2\\Delta P/\\rho}$)'],
    ['Venturi / Orifice Meter', 'Flow rate (discharge Q)', 'Pressure drop across area constriction'],
  ],
)}
${key('<strong>Noise Level (dB) Reference:</strong> Soft whisper ≈ <strong>20–30 dB</strong> • Quiet library ≈ 40 dB • Normal conversation ≈ 60 dB • Heavy traffic ≈ 80–85 dB • Pain threshold ≈ 120–130 dB.')}

<h3 data-sec="EOQ, Break-Even & PERT-CPM">5. EOQ, Break-Even, PERT-CPM &amp; Line Balancing</h3>
${bento(
  span(4, F('EOQ', '$Q^* = \\sqrt{\\dfrac{2DS}{H}}$', 'D=annual demand, S=order, H=hold')),
  span(4, F('Break-Even (Units)', '$Q_{\\text{BE}} = \\dfrac{FC}{P - VC}$', 'Contribution = P - VC')),
  span(4, F('PERT Expected Time', '$t_e = \\dfrac{t_o + 4t_m + t_p}{6}$', 'Variance σ² = ((t_p - t_o)/6)²')),
)}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EOQ cost curve diagram">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Axes -->
  <line x1="80" y1="120" x2="620" y2="120" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="80" y1="120" x2="80" y2="18" stroke="#0f172a" stroke-width="1.5"/>
  <text x="350" y="138" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Order Quantity (Q)</text>
  <text x="28" y="70" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" transform="rotate(-90 28 70)">Annual Cost</text>
  <!-- Holding cost line -->
  <line x1="80" y1="120" x2="540" y2="32" stroke="#16a34a" stroke-width="2"/>
  <text x="546" y="36" fill="#15803d" font-size="9.5" font-weight="600">Holding (QH/2)</text>
  <!-- Ordering cost curve -->
  <path d="M 110 26 Q 170 92 540 112" fill="none" stroke="#0284c7" stroke-width="2"/>
  <text x="546" y="114" fill="#0369a1" font-size="9.5" font-weight="600">Ordering (DS/Q)</text>
  <!-- Total cost curve -->
  <path d="M 130 22 Q 250 100 520 26" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="498" y="21" fill="#b91c1c" font-size="9.5" font-weight="700">Total Cost (TC)</text>
  <!-- EOQ dashed line -->
  <line x1="278" y1="120" x2="278" y2="62" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,3"/>
  <circle cx="278" cy="82" r="4" fill="#0f172a"/>
  <text x="278" y="131" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Q* (EOQ)</text>
  <text x="355" y="79" fill="#475569" font-size="8.5">Holding = Ordering</text>
</svg>

${T(
  ['IE Tool', 'Key Formula / Rule', 'Exam Shortcut'],
  [
    ['EOQ Total Cost', '$TC^* = \\sqrt{2DSH}$', 'At $Q^*$, Holding cost = Ordering cost'],
    ['Line Balancing', '$\\eta = \\dfrac{\\sum t_i}{n \\times C}$', 'Balance delay $= 1 - \\eta$; $C$ = cycle time'],
    ['CPM Total Float', '$TF = L_j - E_i - t_{ij}$', 'Zero on critical path (longest path)'],
    ['PERT vs CPM', 'PERT = probabilistic (R&D)', 'CPM = deterministic (construction/plant)'],
  ],
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. SSC JE Archetype — Instrument Calibration',
  'A dead weight tester is widely used for which purpose?',
  '<strong>Calibration of pressure gauges.</strong> It applies known standard weights on a precision piston of known area ($P = F/A$) to generate an exact reference pressure.',
)}
${ex(
  '2. SSC JE Archetype — Vacuum Pressure',
  'Which gauge measures low pressure by sensing heat loss from a heated wire?',
  '<strong>Pirani gauge.</strong> As gas pressure drops, thermal conductivity decreases, reducing heat loss from the filament and changing its resistance.',
)}
${ex(
  '3. Sine Bar Numerical',
  'A 200 mm sine bar is set using slip gauges of height 100 mm. Find the angle $\\theta$.',
  '$\\sin\\theta = \\dfrac{h}{L} = \\dfrac{100}{200} = 0.5 \\implies \\theta = \\mathbf{30^\\circ}$.',
)}
${ex(
  '4. EOQ Quick Calculation',
  'Annual demand $D = 1000$ units, ordering cost $S = ₹50$, holding cost $H = ₹4$/unit/year. Find EOQ.',
  '$Q^* = \\sqrt{\\dfrac{2 \\times 1000 \\times 50}{4}} = \\sqrt{25000} \\approx \\mathbf{158\\text{ units}}$.',
)}
${ex(
  '5. PERT Expected Time',
  'An activity has $t_o = 4$, $t_m = 7$, $t_p = 16$ days. Find $t_e$ and variance $\\sigma^2$.',
  '$t_e = \\dfrac{4 + 4(7) + 16}{6} = \\dfrac{48}{6} = \\mathbf{8\\text{ days}}$; $\\sigma^2 = \\left(\\dfrac{16-4}{6}\\right)^2 = 2^2 = \\mathbf{4\\text{ days}^2}$.',
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Hole-basis uses <strong>H</strong> (lower dev. = 0); Shaft-basis uses <strong>h</strong> (upper dev. = 0).',
  'GO gauge = MML (full form, gets wear allowance); NO-GO gauge = LML (single dimension, no wear allowance).',
  'Sine bar: $\\sin\\theta = h/L$ (not $\\tan\\theta$); accurate up to 15°, max 45°.',
  'Optical flat fringe step $= n\\lambda/2$; Surface roughness $R_a$ is CLA, cutoff 0.8 mm.',
  'Dead weight tester = calibration; Pirani = heat-loss pressure; Hot-wire anemometer = air velocity; Pitot = local velocity.',
  'Soft whisper ≈ <strong>20–30 dB</strong>.',
  'EOQ: $Q^* = \\sqrt{2DS/H}$; Break-even: $FC/(P-VC)$; PERT: $(t_o + 4t_m + t_p)/6$.',
])}
{{CTA}}`
