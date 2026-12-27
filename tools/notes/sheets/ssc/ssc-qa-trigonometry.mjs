import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-speed SSC CGL revision for trigonometric ratios, identities, complementary angles, ASTC signs, and maxima-minima.',
  refs: ['NCERT Class 10 & 11 Trigonometry', 'SSC CGL Tier 1 & Tier 2 PYQs (2017–2026)'],
  scope: 'Ratios and identities, values and complementary angles, trigonometric equations, degree–radian conversion, maxima and minima',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '876 MCQs (2017–2026); 873 in ratios & identities'],
  ['Focus', 'sec±tan = k, triplet ratios, A+B = 90°, θ-substitution'],
  ['Traps', 'Quadrant signs (ASTC), sin²+cos² vs sin+cos, degree vs radian'],
])}

${MAP(
  'Trigonometry Concept Map',
  `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <defs>
      <marker id="trig-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="8" y="34" width="118" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="67" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Right Triangle</text>
    <text x="67" y="75" text-anchor="middle" font-size="9.5" fill="#334155">SOH-CAH-TOA</text>
    <text x="67" y="86" text-anchor="middle" font-size="9" fill="#64748b">Triplets &amp; Radians</text>

    <line x1="126" y1="63" x2="152" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#trig-map-arr)"/>

    <rect x="155" y="14" width="132" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="221" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Standard Values</text>
    <text x="221" y="48" text-anchor="middle" font-size="9.5" fill="#334155">0°, 30°, 45°, 60°, 90°</text>

    <rect x="155" y="69" width="132" height="44" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="221" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Complementary</text>
    <text x="221" y="103" text-anchor="middle" font-size="9.5" fill="#334155">A + B = 90° &amp; ASTC</text>

    <line x1="287" y1="36" x2="316" y2="54" stroke="#475569" stroke-width="1.4" marker-end="url(#trig-map-arr)"/>
    <line x1="287" y1="91" x2="316" y2="72" stroke="#475569" stroke-width="1.4" marker-end="url(#trig-map-arr)"/>

    <rect x="319" y="34" width="144" height="58" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="391" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Core Identities</text>
    <text x="391" y="73" text-anchor="middle" font-size="9.5" fill="#334155">sec±tan = k, cosec±cot</text>
    <text x="391" y="86" text-anchor="middle" font-size="9" fill="#64748b">Algebraic Bridges</text>

    <line x1="463" y1="63" x2="489" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#trig-map-arr)"/>

    <rect x="492" y="14" width="178" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
    <text x="581" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Compound &amp; Multiple</text>
    <text x="581" y="48" text-anchor="middle" font-size="9.5" fill="#334155">2θ, 3θ, A±B, C±D</text>

    <rect x="492" y="69" width="178" height="44" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="581" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Max/Min &amp; Equations</text>
    <text x="581" y="103" text-anchor="middle" font-size="9.5" fill="#334155">a sinθ + b cosθ, θ-plugging</text>
  </svg>`,
  'Nearly 99% of SSC CGL trigonometry questions collapse into triplets, complementary pairs, and sec±tan = k.'
)}

<h3 data-sec="Ratios & Pythagorean Triplets">1. Ratios &amp; Pythagorean Triplets</h3>
${C('Always label the side <b>opposite</b> the active angle $\\theta$ as Perpendicular ($P$) and the side adjacent to $\\theta$ as Base ($B$). Memorizing triplets eliminates $\\sqrt{a^2+b^2}$ arithmetic and saves 15 seconds per MCQ.')}

${bento(
  span(6, `<svg viewBox="0 0 280 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <polygon points="40,128 228,128 228,26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
    <rect x="212" y="112" width="16" height="16" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
    <path d="M 76,128 A 36,36 0 0 0 70,111" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <text x="82" y="118" font-size="12" font-weight="700" fill="#dc2626">θ</text>
    <text x="26" y="138" font-size="11" font-weight="700" fill="#0f172a">A</text>
    <text x="234" y="138" font-size="11" font-weight="700" fill="#0f172a">C (90°)</text>
    <text x="232" y="24" font-size="11" font-weight="700" fill="#0f172a">B</text>
    <text x="134" y="145" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">Base (B) — Adjacent</text>
    <text x="242" y="80" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a" transform="rotate(-90 242 80)">Perp (P) — Opposite</text>
    <text x="122" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" transform="rotate(-28 122 68)">Hypotenuse (H)</text>
  </svg>`),
  span(6, F('Primary &amp; Reciprocal Ratios', `$$\\sin\\theta = \\frac{P}{H},\\quad \\cos\\theta = \\frac{B}{H},\\quad \\tan\\theta = \\frac{P}{B}$$
$$\\csc\\theta = \\frac{H}{P},\\quad \\sec\\theta = \\frac{H}{B},\\quad \\cot\\theta = \\frac{B}{P}$$`, 'Also tan θ = sin θ / cos θ and cot θ = cos θ / sin θ.'))
)}

${T(
  ['Base–Perp–Hypotenuse Triplet Family', 'Key Multiplier / Algebraic Form', 'Instant Exam Use'],
  [
    ['(3, 4, 5)', '×2 → (6,8,10), ×3 → (9,12,15), ×4 → (12,16,20)', 'Most frequent SSC triplet'],
    ['(5, 12, 13)', '×2 → (10,24,26)', 'Appears in sin A = 5/13 Qs'],
    ['(7, 24, 25)', '×2 → (14,48,50)', 'Classic Tier 1 ratio trap'],
    ['(8, 15, 17)', '×2 → (16,30,34)', 'Common in sec/tan Qs'],
    ['(9, 40, 41) &amp; (11, 60, 61)', 'Odd n: (n, (n²−1)/2, (n²+1)/2)', 'Fast generation for any odd n'],
    ['(2x, 1−x², 1+x²)', 'Parametric identity triplet', 'sin A = 2x/(1+x²) ⇒ tan A = 2x/(1−x²)'],
  ]
)}

${key('If $\\sin\\theta = \\frac{a}{b}$, immediately write the triplet $(a, \\sqrt{b^2-a^2}, b)$. For ratios like $\\frac{\\sin\\theta}{x} = \\frac{\\cos\\theta}{y}$, treat $\\sin\\theta = xk$ and $\\cos\\theta = yk$; since $\\sin^2\\theta+\\cos^2\\theta=1$, $k = \\frac{1}{\\sqrt{x^2+y^2}}$.')}

<h3 data-sec="Standard Values, Radians & ASTC Signs">2. Standard Values, Radians &amp; ASTC Signs</h3>
${C('To recall $\\sin$ for $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$, take $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Reverse the order for $\\cos$.')}

${T(
  ['Ratio', '0° (0)', '30° (π/6)', '45° (π/4)', '60° (π/3)', '90° (π/2)'],
  [
    ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'],
    ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'],
    ['tan θ', '0', '1/√3', '1', '√3', '∞ (ND)'],
    ['cot θ', '∞ (ND)', '√3', '1', '1/√3', '0'],
    ['sec θ', '1', '2/√3', '√2', '2', '∞ (ND)'],
    ['cosec θ', '∞ (ND)', '2', '√2', '2/√3', '1'],
  ]
)}

${bento(
  span(6, `<svg viewBox="0 0 250 175" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <line x1="25" y1="88" x2="225" y2="88" stroke="#334155" stroke-width="1.5"/>
    <line x1="125" y1="12" x2="125" y2="164" stroke="#334155" stroke-width="1.5"/>
    <circle cx="125" cy="88" r="56" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
    <text x="228" y="92" font-size="10" font-weight="700" fill="#0f172a">0°/360°</text>
    <text x="125" y="10" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">90°</text>
    <text x="12" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">180°</text>
    <text x="125" y="173" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">270°</text>

    <text x="172" y="54" text-anchor="middle" font-size="14" font-weight="800" fill="#16a34a">A (I)</text>
    <text x="172" y="68" text-anchor="middle" font-size="9" fill="#15803d">All +ve</text>

    <text x="78" y="54" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">S (II)</text>
    <text x="78" y="68" text-anchor="middle" font-size="9" fill="#1d4ed8">sin, cosec +</text>

    <text x="78" y="116" text-anchor="middle" font-size="14" font-weight="800" fill="#ca8a04">T (III)</text>
    <text x="78" y="130" text-anchor="middle" font-size="9" fill="#a16207">tan, cot +</text>

    <text x="172" y="116" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">C (IV)</text>
    <text x="172" y="130" text-anchor="middle" font-size="9" fill="#b91c1c">cos, sec +</text>
  </svg>`),
  span(6, F('Degree ↔ Radian &amp; Allied Rules', `$$1^\\circ = \\frac{\\pi}{180}\\text{ rad},\\quad 1\\text{ rad} \\approx 57^\\circ 16' 22''$$
$$\\text{Even } (180^\\circ, 360^\\circ): \\text{no function change}$$
$$\\text{Odd } (90^\\circ, 270^\\circ): \\sin\\leftrightarrow\\cos,\\; \\tan\\leftrightarrow\\cot,\\; \\sec\\leftrightarrow\\csc$$`, 'Always pick the sign from the ORIGINAL ratio in the given quadrant.'))
)}

${trap('Never confuse $3^\\circ$ with $3$ radians. To convert $3^\\circ$ to radians, multiply by $\\frac{\\pi}{180}$ to get $\\frac{\\pi}{60}$. Also remember: $\\sin(-\\theta)=-\\sin\\theta$ and $\\tan(-\\theta)=-\\tan\\theta$, but $\\cos(-\\theta)=+\\cos\\theta$.')}

<h3 data-sec="Core Identities & Reciprocal Shortcuts">3. Core Identities &amp; Reciprocal Shortcuts</h3>
${C('Three Pythagorean identities power almost every algebraic simplification in SSC CGL. Memorize their derived difference-of-squares forms directly.')}

${bento(
  span(4, F('Identity 1', `$$\\sin^2\\theta + \\cos^2\\theta = 1$$`, 'sin²θ = 1−cos²θ; sin⁴θ+cos⁴θ = 1−2sin²θcos²θ')),
  span(4, F('Identity 2', `$$\\sec^2\\theta - \\tan^2\\theta = 1$$`, '(sec θ + tan θ)(sec θ − tan θ) = 1')),
  span(4, F('Identity 3', `$$\\csc^2\\theta - \\cot^2\\theta = 1$$`, '(cosec θ + cot θ)(cosec θ − cot θ) = 1'))
)}

${STEPS('The sec θ ± tan θ = k Shortcut (10-second solver)', [
  'Given $\\sec\\theta + \\tan\\theta = k$, immediately write $\\sec\\theta - \\tan\\theta = \\frac{1}{k}$.',
  '<b>Add:</b> $\\sec\\theta = \\frac{k^2 + 1}{2k}$ &nbsp;|&nbsp; <b>Subtract:</b> $\\tan\\theta = \\frac{k^2 - 1}{2k}$ &nbsp;|&nbsp; <b>Divide:</b> $\\sin\\theta = \\frac{k^2 - 1}{k^2 + 1}$.',
  'Identical template for $\\csc\\theta + \\cot\\theta = k$: $\\csc\\theta = \\frac{k^2+1}{2k}$, $\\cot\\theta = \\frac{k^2-1}{2k}$, $\\cos\\theta = \\frac{k^2-1}{k^2+1}$.',
])}

${T(
  ['High-Yield Algebraic Identity', 'Simplified Result'],
  [
    ['sin⁶θ + cos⁶θ', '1 − 3 sin²θ cos²θ'],
    ['sec²θ + cosec²θ', 'sec²θ · cosec²θ'],
    ['tan²θ − sin²θ', 'tan²θ · sin²θ'],
    ['cot²θ − cos²θ', 'cot²θ · cos²θ'],
    ['(1 + tan²θ) / (1 + cot²θ)', 'tan²θ'],
    ['tan θ + cot θ', 'sec θ · cosec θ = 2 cosec 2θ'],
    ['If a sin θ + b cos θ = c and a cos θ − b sin θ = d', 'a² + b² = c² + d²'],
  ]
)}

${key('<b>Linear-to-Ratio Rule:</b> If $a\\sin\\theta + b\\cos\\theta = c$ where $a^2+b^2=c^2$ (a triplet!), then immediately read off $\\sin\\theta = \\frac{a}{c}$, $\\cos\\theta = \\frac{b}{c}$, $\\tan\\theta = \\frac{a}{b}$.')}

<h3 data-sec="Complementary Angles & θ-Substitution">4. Complementary Angles &amp; θ-Substitution</h3>
${C('Whenever two angles sum to $90^\\circ$ ($A + B = 90^\\circ$), co-ratios become equal. In expression-simplification MCQs with no angle restriction, plugging $\\theta = 45^\\circ$ (or $30^\\circ/60^\\circ$) cracks the answer in seconds.')}

${VS(
  ['Complementary Pairs (A + B = 90°)', 'Rule / Value'],
  [
    ['$\\sin A = \\cos B$, $\\tan A = \\cot B$, $\\sec A = \\csc B$', 'Equal values'],
    ['$\\tan A \\cdot \\tan B$ and $\\cot A \\cdot \\cot B$', 'Always $= 1$'],
    ['$\\sin A \\cdot \\sec B$ and $\\cos A \\cdot \\csc B$', 'Always $= 1$'],
    ['$\\sin^2 A + \\sin^2 B$ and $\\cos^2 A + \\cos^2 B$', 'Always $= 1$'],
    ['$\\tan 1^\\circ \\tan 2^\\circ \\cdots \\tan 89^\\circ$', 'Pairs cancel → $= 1$'],
  ]
)}

${key('<b>θ-Substitution Guardrails:</b> For expressions with $\\sin, \\cos$ only, try $\\theta = 0^\\circ$ or $90^\\circ$ first. If $\\tan, \\cot, \\sec, \\csc$ appear, plug $\\theta = 45^\\circ$ so nothing becomes $0/0$ or $\\infty$. If two options tie at $45^\\circ$, test $\\theta = 30^\\circ$.')}

<h3 data-sec="Compound, Multiple & Half-Angle Formulas">5. Compound, Multiple &amp; Half-Angle Formulas</h3>
${bento(
  span(6, F('Sum &amp; Difference Formulas', `$$\\sin(A\\pm B)=\\sin A\\cos B \\pm \\cos A\\sin B$$
$$\\cos(A\\pm B)=\\cos A\\cos B \\mp \\sin A\\sin B$$
$$\\tan(A\\pm B)=\\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$$`, 'Note sign flip in cos(A±B).')),
  span(6, F('Double &amp; Triple Angle', `$$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\frac{2\\tan\\theta}{1+\\tan^2\\theta}$$
$$\\cos 2\\theta = 2\\cos^2\\theta-1 = 1-2\\sin^2\\theta = \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$$
$$\\sin 3\\theta = 3\\sin\\theta-4\\sin^3\\theta,\\; \\cos 3\\theta = 4\\cos^3\\theta-3\\cos\\theta$$`, 'Shortcut: tan θ + tan(60−θ) + tan(60+θ) = 3 tan 3θ.'))
)}

${T(
  ['Special Product Identity (Tier 2 Favourite)', 'Direct Result'],
  [
    ['sin θ · sin(60° − θ) · sin(60° + θ)', '(1/4) sin 3θ'],
    ['cos θ · cos(60° − θ) · cos(60° + θ)', '(1/4) cos 3θ'],
    ['tan θ · tan(60° − θ) · tan(60° + θ)', 'tan 3θ'],
    ['cos θ · cos 2θ · cos 4θ ··· cos 2ⁿ⁻¹θ', 'sin(2ⁿθ) / (2ⁿ sin θ)'],
    ['1 + cos 2θ  |  1 − cos 2θ', '2 cos²θ  |  2 sin²θ'],
  ]
)}

<h3 data-sec="Maxima, Minima & Equations">6. Maxima, Minima &amp; Equations</h3>
${C('Boundedness of $\\sin\\theta, \\cos\\theta \\in [-1, 1]$ fixes the range of almost every SSC expression without calculus.')}

${bento(
  span(7, T(
    ['Expression', 'Minimum', 'Maximum'],
    [
      ['a sin θ + b cos θ', '−√(a² + b²)', '+√(a² + b²)'],
      ['a sin²θ + b cos²θ', 'min(a, b)', 'max(a, b)'],
      ['a sec²θ + b cosec²θ', '(√a + √b)²', '+∞'],
      ['a tan²θ + b cot²θ', '2√(ab)', '+∞'],
      ['sin²ⁿθ + cos²ⁿθ', '1 / 2ⁿ⁻¹ (at 45°)', '1'],
      ['sinⁿθ · cosⁿθ (even n)', '0', '1 / 2ⁿ'],
    ]
  )),
  span(5, `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <line x1="20" y1="68" x2="205" y2="68" stroke="#475569" stroke-width="1.2"/>
    <line x1="26" y1="14" x2="26" y2="122" stroke="#475569" stroke-width="1.2"/>
    <line x1="20" y1="28" x2="205" y2="28" stroke="#cbd5e1" stroke-dasharray="3 3"/>
    <line x1="20" y1="108" x2="205" y2="108" stroke="#cbd5e1" stroke-dasharray="3 3"/>
    <path d="M 26 68 Q 48 -8 70 68 T 114 68 T 158 68 T 202 68" fill="none" stroke="#2563eb" stroke-width="2.2"/>
    <text x="12" y="32" font-size="9.5" fill="#334155">+1</text>
    <text x="12" y="111" font-size="9.5" fill="#334155">−1</text>
    <text x="18" y="72" font-size="9" fill="#334155">0</text>
    <text x="48" y="18" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">sin θ peak (90°)</text>
    <text x="114" y="126" text-anchor="middle" font-size="8.5" fill="#475569">Range [−1, +1]</text>
  </svg>`)
)}

${trap('For $a\\sin^2\\theta + b\\cos^2\\theta$, the min/max are simply $\\min(a,b)$ and $\\max(a,b)$ — do <b>not</b> use $\\sqrt{a^2+b^2}$. Also, for $a\\sec^2\\theta + b\\csc^2\\theta$ (note squares!), the minimum is $(\\sqrt{a}+\\sqrt{b})^2$, <b>not</b> $2\\sqrt{ab}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Ratio Proportion (SSC CGL Tier 2, 2026)',
  'If $\\frac{\\sin\\theta}{x} = \\frac{\\cos\\theta}{y}$, then $\\sin\\theta - \\cos\\theta$ is:',
  'Let $\\frac{\\sin\\theta}{x} = \\frac{\\cos\\theta}{y} = k \\implies \\sin\\theta = xk,\\; \\cos\\theta = yk$. Using $\\sin^2\\theta + \\cos^2\\theta = 1$: $k^2(x^2+y^2)=1 \\implies k = \\frac{1}{\\sqrt{x^2+y^2}}$. Therefore $\\sin\\theta - \\cos\\theta = \\frac{x-y}{\\sqrt{x^2+y^2}}$.'
)}
${ex(
  '2. Identity Simplification (SSC CGL Tier 2, 2026)',
  'Simplify: $\\frac{\\tan^2\\theta - \\sin^2\\theta}{2 + \\tan^2\\theta + \\cot^2\\theta}$.',
  'Numerator: $\\tan^2\\theta - \\sin^2\\theta = \\tan^2\\theta\\sin^2\\theta$. Denominator: $2+\\tan^2\\theta+\\cot^2\\theta = (\\tan\\theta+\\cot\\theta)^2 = \\sec^2\\theta\\csc^2\\theta$. Ratio $= \\frac{\\sin^2\\theta}{\\cos^2\\theta}\\sin^2\\theta \\cdot \\cos^2\\theta\\sin^2\\theta = \\mathbf{\\sin^6\\theta}$.'
)}
${ex(
  '3. Complementary Angles (SSC CGL Tier 2, 2026)',
  'What is the value of $\\frac{3}{2}\\left(\\frac{\\cos 39^\\circ}{\\sin 51^\\circ}\\right) - \\sqrt{\\sin^2 39^\\circ + \\sin^2 51^\\circ}$?',
  'Since $39^\\circ + 51^\\circ = 90^\\circ$, $\\cos 39^\\circ = \\sin 51^\\circ$ and $\\sin^2 39^\\circ + \\sin^2 51^\\circ = 1$. Thus $\\frac{3}{2}(1) - \\sqrt{1} = \\frac{3}{2} - 1 = \\mathbf{\\frac{1}{2}}$.'
)}
${ex(
  '4. sec θ + tan θ = k Shortcut (SSC CGL Tier 1, 2025)',
  'If $\\tan A + \\sec A = 3$, find $\\tan A$.',
  'Directly apply $\\tan A = \\frac{k^2 - 1}{2k}$ with $k = 3$: $\\tan A = \\frac{9 - 1}{6} = \\frac{8}{6} = \\mathbf{\\frac{4}{3}}$.'
)}
${ex(
  '5. Parametric Triplet (SSC CGL Tier 1, 2025)',
  'If $\\sin A = \\frac{2x}{1+x^2}$, find $\\tan A$ in terms of $x$.',
  'Recall the parametric triplet $(2x,\\; 1-x^2,\\; 1+x^2)$. Here $P = 2x$ and $H = 1+x^2$, so $B = 1-x^2$. Hence $\\tan A = \\frac{P}{B} = \\mathbf{\\frac{2x}{1-x^2}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-Exam Verification', [
  'Check ASTC sign first before simplifying any angle above $90^\\circ$.',
  'For $\\sec\\theta + \\tan\\theta = k$: $\\sec\\theta = \\frac{k^2+1}{2k}$, $\\tan\\theta = \\frac{k^2-1}{2k}$, $\\sin\\theta = \\frac{k^2-1}{k^2+1}$.',
  'Memorize the 5 triplet families: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$, $(9,40,41)$.',
  'In $\\text{tan}^2\\theta - \\text{sin}^2\\theta = \\text{tan}^2\\theta\\sin^2\\theta$ and $\\text{cot}^2\\theta - \\text{cos}^2\\theta = \\text{cot}^2\\theta\\cos^2\\theta$.',
  'When plugging values to eliminate options, prefer $\\theta = 45^\\circ$ for $\\tan/\\cot/\\sec/\\csc$ expressions.',
])}
{{CTA}}`
