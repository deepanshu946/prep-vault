import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'

const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG Structural Geology sheet: stress-strain & Mohr circle, strike/dip/rake/plunge, true vs apparent dip, Rule of V’s, folds & Ramsay classes, faults & slip geometry, joints/unconformities/fabrics, and stereographic projections.',
  refs: ['Davis, Reynolds & Kluth — Structural Geology of Rocks and Regions', 'Fossen — Structural Geology', 'IIT JAM Geology (GG) PYQs 2016–2026'],
  scope: 'dip-strike-maps · folds-faults-joints · quantitative-structures · stereographic-projection',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs (2016–2026)', '55 tagged questions (19 MCQ · 8 MSQ · 28 NAT)'],
  ['Top Subtopics', 'Folds, Faults & Joints (21) · Dip-Strike & Maps (15) · Quantitative (11) · Stereonets (8)'],
  ['Exam Style', 'Over 50% NAT: true/apparent dip, thickness in boreholes, throw/heave, interlimb angle, bulk modulus'],
  ['High-Frequency Traps', 'Rake vs plunge · same-side vs opposite-side dip in interlimb angle · upstream vs downstream Rule of V’s'],
])}

${MAP('Big-Picture Concept Map — Structural Geology', `
<svg id="sg-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="sg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="139" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Box 1: Mechanics -->
  <rect x="24" y="34" width="136" height="86" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="92" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Stress &amp; Strain</text>
  <text x="92" y="75" text-anchor="middle" font-size="9.5" fill="#1e40af">σn, τ · Mohr Circle</text>
  <text x="92" y="90" text-anchor="middle" font-size="9.5" fill="#1e40af">E, K, ν · Failure</text>
  <text x="92" y="105" text-anchor="middle" font-size="9.5" fill="#1e40af">Anderson Regimes</text>

  <!-- Arrow 1->2 -->
  <line x1="160" y1="77" x2="188" y2="77" stroke="#475569" stroke-width="1.6" marker-end="url(#sg-arr)"/>

  <!-- Box 2: Attitude & Maps -->
  <rect x="192" y="34" width="136" height="86" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="260" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. Attitude &amp; Maps</text>
  <text x="260" y="75" text-anchor="middle" font-size="9.5" fill="#78350f">Strike, Dip, Plunge</text>
  <text x="260" y="90" text-anchor="middle" font-size="9.5" fill="#78350f">Rake vs Apparent Dip</text>
  <text x="260" y="105" text-anchor="middle" font-size="9.5" fill="#78350f">Rule of V’s · Boreholes</text>

  <!-- Arrow 2->3 -->
  <line x1="328" y1="77" x2="356" y2="77" stroke="#475569" stroke-width="1.6" marker-end="url(#sg-arr)"/>

  <!-- Box 3: Structures -->
  <rect x="360" y="34" width="136" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="428" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">3. Macro-Structures</text>
  <text x="428" y="75" text-anchor="middle" font-size="9.5" fill="#166534">Folds · Dip Isogons</text>
  <text x="428" y="90" text-anchor="middle" font-size="9.5" fill="#166534">Faults · Throw &amp; Heave</text>
  <text x="428" y="105" text-anchor="middle" font-size="9.5" fill="#166534">Joints · Unconformities</text>

  <!-- Arrow 3->4 -->
  <line x1="496" y1="77" x2="524" y2="77" stroke="#475569" stroke-width="1.6" marker-end="url(#sg-arr)"/>

  <!-- Box 4: Fabrics & Stereonets -->
  <rect x="528" y="34" width="128" height="86" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="592" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">4. Fabrics &amp; Nets</text>
  <text x="592" y="75" text-anchor="middle" font-size="9.5" fill="#5b21b6">Foliation · Cleavage</text>
  <text x="592" y="90" text-anchor="middle" font-size="9.5" fill="#5b21b6">Lineation · Slickenlines</text>
  <text x="592" y="105" text-anchor="middle" font-size="9.5" fill="#5b21b6">Stereonet · β &amp; π plots</text>

  <text x="340" y="138" text-anchor="middle" font-size="9.5" fill="#64748b">Forces drive deformation → produce measurable attitudes &amp; map traces → classify folds/faults → plot in 3D on lower-hemisphere stereonets.</text>
</svg>
`, 'End-to-end roadmap linking rock mechanics, field geometry, structural mapping, and stereographic analysis.')}

<h3 data-sec="Stress, Strain & Mohr Circle">1. Stress, Strain, Elastic Moduli &amp; Mohr Circle</h3>

${C('In geology, <b>compression is taken as positive</b> ($\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$, where $\\sigma_1$ is the maximum principal stress and $\\sigma_3$ is the minimum principal stress). A state of stress at a point acts on any plane whose normal makes an angle $\\theta$ with the $\\sigma_1$ axis.')}

${bento(
  span(6, F('Normal Stress on Plane', '$\\sigma_n = \\dfrac{\\sigma_1 + \\sigma_3}{2} + \\dfrac{\\sigma_1 - \\sigma_3}{2}\\cos 2\\theta$', 'compression positive')),
  span(6, F('Shear Stress on Plane', '$\\tau = \\dfrac{\\sigma_1 - \\sigma_3}{2}\\sin 2\\theta$', 'max at $2\\theta = 90^\\circ$ ($\\theta = 45^\\circ$)')),
  span(6, F('Mohr-Coulomb Criterion', '$\\tau = c + \\sigma_n \\tan\\phi$', '$c$ = cohesion, $\\phi$ = internal friction angle')),
  span(6, F('Fracture Angle', '$2\\theta = 90^\\circ + \\phi \\implies \\theta = 45^\\circ + \\dfrac{\\phi}{2}$', 'angle between $\\sigma_1$ and plane normal')),
  span(6, F('Engineering &amp; Stretch Strain', '$e = \\dfrac{L - L_0}{L_0},\\quad S = 1 + e = \\dfrac{L}{L_0}$', 'quadratic elongation $\\lambda = S^2$')),
  span(6, F('Bulk Modulus ($K$)', '$K = -\\dfrac{\\Delta P}{\\Delta V / V_0}$', 'direct JAM GG NAT favorite')),
)}

<div style="margin:10px 0;">
<svg id="sg-mohr" viewBox="0 0 680 215" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="672" height="207" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Axes -->
  <line x1="40" y1="168" x2="400" y2="168" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="56" y1="186" x2="56" y2="22" stroke="#1e293b" stroke-width="1.5"/>
  <text x="405" y="172" font-size="11" font-weight="700" fill="#1e293b">σn</text>
  <text x="52" y="17" font-size="11" font-weight="700" fill="#1e293b">τ</text>

  <!-- Mohr circle: center (210, 168), radius 88 -->
  <path d="M 122 168 A 88 88 0 0 1 298 168" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="122" cy="168" r="3" fill="#1d4ed8"/>
  <circle cx="298" cy="168" r="3" fill="#1d4ed8"/>
  <circle cx="210" cy="168" r="3" fill="#1d4ed8"/>
  <text x="122" y="185" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">σ3</text>
  <text x="298" y="185" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">σ1</text>
  <text x="210" y="185" text-anchor="middle" font-size="9.5" fill="#475569">σm = (σ1+σ3)/2</text>

  <!-- Failure envelope tangent at (166, 92) -->
  <line x1="56" y1="138" x2="310" y2="30" stroke="#dc2626" stroke-width="2"/>
  <text x="50" y="142" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">c</text>
  <text x="315" y="34" font-size="9.5" font-weight="700" fill="#dc2626">τ = c + σn tan φ</text>

  <!-- Radius to tangent point -->
  <line x1="210" y1="168" x2="174" y2="88" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="174" cy="88" r="3.5" fill="#dc2626"/>
  <text x="155" y="81" font-size="9.5" font-weight="600" fill="#0f766e">failure</text>

  <!-- 2theta arc -->
  <path d="M 244 168 A 34 34 0 0 0 197 137" fill="none" stroke="#d97706" stroke-width="1.5"/>
  <text x="228" y="138" font-size="10" font-weight="700" fill="#b45309">2θ</text>

  <!-- phi label -->
  <path d="M 96 138 L 56 138" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="98" y="132" font-size="9.5" font-weight="700" fill="#dc2626">φ</text>

  <!-- Differential stress arrow -->
  <text x="210" y="199" text-anchor="middle" font-size="9" fill="#64748b">Diameter = σ1 − σ3 (differential stress) · Radius = τmax = (σ1−σ3)/2</text>

  <!-- Right side: Anderson's Faulting summary -->
  <rect x="434" y="20" width="228" height="175" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="548" y="41" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Anderson’s Theory of Faulting</text>

  <rect x="448" y="54" width="200" height="38" rx="5" fill="#dbeafe" stroke="#60a5fa" stroke-width="1"/>
  <text x="458" y="70" font-size="10" font-weight="700" fill="#1e3a8a">Normal Fault</text>
  <text x="458" y="84" font-size="9" fill="#1e40af">σ1 vertical · σ3 horiz. · dip ≈ 60°</text>

  <rect x="448" y="100" width="200" height="38" rx="5" fill="#dcfce7" stroke="#4ade80" stroke-width="1"/>
  <text x="458" y="116" font-size="10" font-weight="700" fill="#14532d">Thrust / Reverse Fault</text>
  <text x="458" y="130" font-size="9" fill="#166534">σ3 vertical · σ1 horiz. · dip ≈ 30°</text>

  <rect x="448" y="146" width="200" height="38" rx="5" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
  <text x="458" y="162" font-size="10" font-weight="700" fill="#92400e">Strike-Slip (Wrench) Fault</text>
  <text x="458" y="176" font-size="9" fill="#78350f">σ2 vertical · σ1, σ3 horiz. · dip ≈ 90°</text>
</svg>
</div>

${T(
  ['Elastic Modulus / Parameter', 'Relation', 'Physical Meaning / Typical Behavior'],
  [
    ['<b>Young’s Modulus ($E$)</b>', '$E = \\dfrac{\\sigma}{\\varepsilon}$', 'Resistance to uniaxial stretching/shortening'],
    ['<b>Shear Modulus ($G$ or $\\mu$)</b>', '$G = \\dfrac{\\tau}{\\gamma}$', 'Resistance to shape change ($G=0$ for ideal fluids)'],
    ['<b>Poisson’s Ratio ($\\nu$)</b>', '$\\nu = -\\dfrac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{ax}}}$', 'Typically $0.25$ for rocks; $0.5$ = incompressible'],
    ['<b>Bulk Modulus ($K$)</b>', '$K = -\\dfrac{\\Delta P}{\\Delta V / V_0} = \\dfrac{E}{3(1-2\\nu)}$', 'Resistance to volume change (hydrostatic compression)'],
    ['<b>Pure vs Simple Shear</b>', 'Coaxial vs Non-coaxial', 'Pure shear: principal axes do not rotate. Simple shear: principal axes rotate progressively'],
  ]
)}

${key('Increasing <b>pore-fluid pressure ($P_f$)</b> shifts the Mohr circle to the <b>left</b> by $P_f$ ($\\sigma_n\' = \\sigma_n - P_f$) without changing its diameter, pushing it toward the failure envelope and triggering hydraulic/brittle failure.')}

<h3 data-sec="Attitude: Strike, Dip, Rake & Plunge">2. Attitude of Planes &amp; Lines: Strike, Dip, Plunge, Trend &amp; Rake</h3>

${DEF('Plane Attitude (Strike &amp; Dip)', '<b>Strike</b> is the azimuth of a horizontal line on an inclined plane. <b>True dip ($\\delta$)</b> is the maximum angle of inclination measured in a vertical plane <i>perpendicular</i> ($90^\\circ$) to strike. <b>Apparent dip ($\\alpha$)</b> is the dip measured in any other vertical plane making an angle $\\beta$ with the strike.')}

${bento(
  span(6, F('True vs Apparent Dip', '$\\tan \\alpha = \\tan \\delta \\cdot \\sin \\beta$', '$\\beta$ = angle between strike and section line')),
  span(6, F('Maximum Apparent Dip', '$\\beta = 90^\\circ \\implies \\alpha = \\delta$', 'along strike ($\\beta = 0^\\circ$), $\\alpha = 0^\\circ$')),
  span(6, F('Rake (Pitch) vs Plunge', '$\\sin p = \\sin r \\cdot \\sin \\delta$', '$p$ = plunge, $r$ = rake, $\\delta$ = plane dip')),
  span(6, F('Right-Hand Rule (RHR)', 'Strike / Dip (e.g. $045^\\circ / 72^\\circ$ SE)', 'dip direction = strike $+ 90^\\circ$ clockwise')),
)}

<div style="margin:10px 0;">
<svg id="sg-att" viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="672" height="197" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Horizontal reference plane -->
  <polygon points="80,68 410,68 495,126 165,126" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="108" y="83" font-size="9.5" fill="#64748b">Horizontal plane</text>

  <!-- Inclined bedding / fault plane -->
  <polygon points="150,68 380,68 455,176 225,176" fill="#dbeafe" fill-opacity="0.82" stroke="#2563eb" stroke-width="1.8"/>

  <!-- Strike line -->
  <line x1="150" y1="68" x2="380" y2="68" stroke="#0f172a" stroke-width="2.6"/>
  <text x="265" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Strike Line (horizontal)</text>

  <!-- True dip line (perpendicular to strike) -->
  <line x1="255" y1="68" x2="330" y2="176" stroke="#dc2626" stroke-width="2.2"/>
  <text x="333" y="138" font-size="10" font-weight="700" fill="#dc2626">True Dip (δ)</text>

  <!-- Apparent dip line -->
  <line x1="190" y1="68" x2="310" y2="176" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="200" y="152" font-size="9.5" font-weight="700" fill="#b45309">Lineation /</text>
  <text x="200" y="164" font-size="9.5" font-weight="700" fill="#b45309">Rake (r)</text>

  <!-- Rake arc -->
  <path d="M 225 68 A 35 35 0 0 1 216 92" fill="none" stroke="#d97706" stroke-width="1.6"/>
  <text x="234" y="88" font-size="9.5" font-weight="700" fill="#b45309">r</text>

  <!-- Right-angle symbol between strike and true dip direction -->
  <polyline points="255,68 255,78 265,78" fill="none" stroke="#dc2626" stroke-width="1.2"/>

  <!-- Plunge indicator (vertical drop) -->
  <line x1="330" y1="176" x2="330" y2="126" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="338" y="155" font-size="9.5" font-weight="600" fill="#7c3aed">vertical</text>

  <!-- Right legend panel -->
  <rect x="498" y="20" width="164" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="580" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Line Measurements</text>
  <text x="510" y="62" font-size="9.5" font-weight="700" fill="#b45309">• Rake (Pitch, r):</text>
  <text x="518" y="76" font-size="9" fill="#334155">Measured IN the plane</text>
  <text x="518" y="89" font-size="9" fill="#334155">from the strike line (0–90°).</text>
  <text x="510" y="112" font-size="9.5" font-weight="700" fill="#7c3aed">• Plunge (p):</text>
  <text x="518" y="126" font-size="9" fill="#334155">Measured IN a vertical</text>
  <text x="518" y="139" font-size="9" fill="#334155">plane from horizontal.</text>
  <text x="510" y="162" font-size="9.5" font-weight="700" fill="#0f766e">• Trend (bearing):</text>
  <text x="518" y="175" font-size="9" fill="#334155">Azimuth of plunge (0–360°).</text>
</svg>
</div>

${trap('In <b>JAM GG 2026 Q05</b>, the exam directly asks the definition of <b>rake (pitch)</b> of slickenlines on a fault plane: it is the angle measured <b>within the fault plane</b> between the <b>strike line</b> of the fault plane and the slickenline—NOT the angle with the horizontal projection (that is plunge).')}

<h3 data-sec="Rule of V’s & Borehole Thickness">3. Outcrop Patterns, Rule of V’s &amp; Bed Thickness</h3>

${C('When a planar bed crosses a valley, its map trace forms a <b>“V” shape</b> controlled by the relative dips of the bed ($\\delta$) and the valley gradient ($\\gamma$). Contour lines themselves always V <b>upstream</b> (pointing toward higher elevation).')}

<div style="margin:10px 0;">
<svg id="sg-vrule" viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="672" height="177" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Panel 1: Horizontal -->
  <rect x="16" y="16" width="152" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="92" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Horizontal Bed (δ = 0°)</text>
  <path d="M 30 92 L 92 48 L 154 92" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 30 116 L 92 72 L 154 116" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 30 104 L 92 60 L 154 104" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="92" y="140" text-anchor="middle" font-size="9" fill="#1e40af">Parallel to contours</text>
  <text x="92" y="153" text-anchor="middle" font-size="9" fill="#475569">V points UPSTREAM</text>

  <!-- Panel 2: Upstream Dip -->
  <rect x="180" y="16" width="152" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="256" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Dips Upstream</text>
  <path d="M 194 92 L 256 48 L 318 92" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 194 116 L 256 72 L 318 116" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 194 100 L 256 76 L 318 100" fill="none" stroke="#16a34a" stroke-width="2.6"/>
  <text x="256" y="140" text-anchor="middle" font-size="9" fill="#166534">Broader V than contour</text>
  <text x="256" y="153" text-anchor="middle" font-size="9" fill="#475569">V points UPSTREAM</text>

  <!-- Panel 3: Vertical -->
  <rect x="344" y="16" width="152" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="420" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Vertical Bed (δ = 90°)</text>
  <path d="M 358 92 L 420 48 L 482 92" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 358 116 L 420 72 L 482 116" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="358" y1="88" x2="482" y2="88" stroke="#7c3aed" stroke-width="2.6"/>
  <text x="420" y="140" text-anchor="middle" font-size="9" fill="#5b21b6">Straight line across</text>
  <text x="420" y="153" text-anchor="middle" font-size="9" fill="#475569">NO V (ignores topo)</text>

  <!-- Panel 4: Downstream Dip steeper than valley -->
  <rect x="508" y="16" width="156" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="586" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Downstream (δ &gt; γ)</text>
  <path d="M 522 92 L 586 48 L 650 92" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 522 116 L 586 72 L 650 116" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
  <path d="M 522 72 L 586 114 L 650 72" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="586" y="140" text-anchor="middle" font-size="9" fill="#991b1b">V points DOWNSTREAM</text>
  <text x="586" y="153" text-anchor="middle" font-size="9" fill="#475569">(most common case)</text>
</svg>
</div>

${C('Note the special downstream case: if the bed dips <b>downstream MORE GENTLY than the valley gradient ($\\delta < \\gamma$)</b>, the outcrop V points <b>upstream</b> (sharper than the contour V).')}

${bento(
  span(6, F('True Thickness (flat ground)', '$t = w \\sin \\delta$', '$w$ = horizontal outcrop width $\\perp$ strike')),
  span(6, F('Vertical Borehole Thickness', '$t = L_v \\cos \\delta$', '$L_v$ = thickness along vertical drill hole')),
  span(12, F('Inclined Borehole Thickness (in dip-normal plane)', '$t = L \\sin(\\delta + \\theta_{\\text{bh}})$ or $L \\cos(\\delta - \\text{plunge}_{\\text{bh}})$', 'where $L$ is intercept length along borehole')),
)}

<h3 data-sec="Folds: Geometry & Classification">4. Folds: Anatomy, Interlimb Angle &amp; Ramsay’s Dip Isogons</h3>

${C('A <b>fold</b> is a curved surface formed by ductile deformation of layered rocks. Key geometric elements include the <b>hinge line</b> (maximum curvature), <b>limbs</b>, <b>axial plane/surface</b> (locus of hinge lines), <b>crest</b> (highest point), and <b>trough</b> (lowest point).')}

<div style="margin:10px 0;">
<svg id="sg-fold" viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="672" height="197" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Left: Fold Anatomy -->
  <text x="165" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Fold Anatomy (Asymmetric Anticline–Syncline)</text>
  <path d="M 28 135 Q 85 32 145 110 T 278 135" fill="none" stroke="#2563eb" stroke-width="3"/>
  <path d="M 28 158 Q 85 55 145 133 T 278 158" fill="none" stroke="#60a5fa" stroke-width="2"/>
  <!-- Axial Plane -->
  <line x1="108" y1="30" x2="72" y2="178" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="115" y="42" font-size="9.5" font-weight="700" fill="#dc2626">Axial Plane</text>
  <!-- Hinge -->
  <circle cx="96" cy="76" r="4" fill="#d97706"/>
  <text x="105" y="75" font-size="9.5" font-weight="700" fill="#b45309">Hinge</text>
  <!-- Crest -->
  <circle cx="88" cy="72" r="2.5" fill="#0f172a"/>
  <text x="45" y="65" font-size="9" fill="#334155">Crest</text>
  <!-- Trough -->
  <circle cx="212" cy="144" r="3.5" fill="#0f766e"/>
  <text x="212" y="162" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">Trough</text>
  <!-- Limb -->
  <text x="40" y="114" font-size="9" fill="#1e40af">Limb</text>
  <text x="148" y="102" font-size="9" fill="#1e40af">Limb</text>
  <text x="155" y="186" text-anchor="middle" font-size="9" fill="#64748b">Interlimb angle (α) = angle between extended limbs</text>

  <!-- Divider -->
  <line x1="312" y1="18" x2="312" y2="188" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Right: Ramsay Dip Isogon Classes -->
  <text x="492" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Ramsay’s Dip Isogon Classes</text>

  <!-- Class 1B Parallel -->
  <rect x="328" y="38" width="104" height="122" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <path d="M 338 118 Q 380 50 422 118" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <path d="M 352 128 Q 380 78 408 128" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <line x1="352" y1="88" x2="364" y2="108" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="408" y1="88" x2="396" y2="108" stroke="#dc2626" stroke-width="1.4"/>
  <text x="380" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Class 1B</text>
  <text x="380" y="153" text-anchor="middle" font-size="8.5" fill="#1e40af">Convergent (Parallel)</text>

  <!-- Class 2 Similar -->
  <rect x="442" y="38" width="104" height="122" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
  <path d="M 452 118 Q 494 52 536 118" fill="none" stroke="#15803d" stroke-width="2.2"/>
  <path d="M 452 138 Q 494 72 536 138" fill="none" stroke="#15803d" stroke-width="2.2"/>
  <line x1="468" y1="92" x2="468" y2="112" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="520" y1="92" x2="520" y2="112" stroke="#dc2626" stroke-width="1.4"/>
  <text x="494" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Class 2</text>
  <text x="494" y="153" text-anchor="middle" font-size="8.5" fill="#166534">Parallel (Similar)</text>

  <!-- Class 3 Divergent -->
  <rect x="556" y="38" width="106" height="122" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
  <path d="M 566 110 Q 609 58 652 110" fill="none" stroke="#b91c1c" stroke-width="2.2"/>
  <path d="M 566 142 Q 609 70 652 142" fill="none" stroke="#b91c1c" stroke-width="2.2"/>
  <line x1="588" y1="84" x2="576" y2="114" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="630" y1="84" x2="642" y2="114" stroke="#dc2626" stroke-width="1.4"/>
  <text x="609" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Class 3</text>
  <text x="609" y="153" text-anchor="middle" font-size="8.5" fill="#991b1b">Divergent (Weak)</text>

  <text x="492" y="186" text-anchor="middle" font-size="9" fill="#64748b">Class 1: inner arc curvature &gt; outer arc curvature (1A strongly, 1B parallel, 1C weakly convergent)</text>
</svg>
</div>

${T(
  ['Interlimb Angle ($\\alpha$)', 'Fold Tightness (Fleuty)', 'Axial Plane Dip', 'Attitude Name'],
  [
    ['$180^\\circ - 120^\\circ$', 'Gentle', '$90^\\circ - 80^\\circ$', 'Upright'],
    ['$120^\\circ - 70^\\circ$', 'Open', '$80^\\circ - 60^\\circ$', 'Steeply inclined'],
    ['$70^\\circ - 30^\\circ$', 'Close', '$60^\\circ - 30^\\circ$', 'Moderately inclined'],
    ['$30^\\circ - 0^\\circ$', 'Tight', '$30^\\circ - 10^\\circ$', 'Gently inclined'],
    ['$0^\\circ$', 'Isoclinal', '$10^\\circ - 0^\\circ$', 'Recumbent'],
  ]
)}

${key('For two planar limbs dipping in the <b>same direction</b> (overturned fold), the interlimb angle is $\\alpha = |\\delta_1 - \\delta_2|$. If they dip in <b>opposite directions</b>, $\\alpha = 180^\\circ - (\\delta_1 + \\delta_2)$.')}

<h3 data-sec="Faults: Geometry & Slip Components">5. Faults: Classification, Throw, Heave &amp; Separation</h3>

${C('A <b>fault</b> is a brittle fracture with measurable displacement parallel to the fault plane. On any non-vertical fault, the block <b>above</b> the fault plane is the <b>hanging wall</b>, and the block <b>below</b> is the <b>footwall</b>.')}

<div style="margin:10px 0;">
<svg id="sg-fault" viewBox="0 0 680 195" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="4" y="4" width="672" height="187" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Footwall block -->
  <polygon points="70,60 220,60 320,165 70,165" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="145" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Footwall</text>
  <!-- Marker bed in footwall -->
  <line x1="70" y1="92" x2="250" y2="92" stroke="#0f766e" stroke-width="4.5"/>

  <!-- Hanging wall block (dropped down = normal fault) -->
  <polygon points="220,60 400,60 400,165 320,165" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5"/>
  <text x="342" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Hanging Wall</text>
  <!-- Marker bed in hanging wall -->
  <line x1="292" y1="136" x2="400" y2="136" stroke="#0f766e" stroke-width="4.5"/>

  <!-- Fault plane -->
  <line x1="220" y1="60" x2="320" y2="165" stroke="#dc2626" stroke-width="2.6"/>
  <text x="200" y="51" font-size="10" font-weight="700" fill="#dc2626">Normal Fault Plane</text>

  <!-- Right triangle for Throw (T), Heave (H), Dip Slip (DS) -->
  <line x1="250" y1="92" x2="250" y2="136" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4,2"/>
  <line x1="250" y1="136" x2="292" y2="136" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4,2"/>
  <text x="239" y="118" text-anchor="end" font-size="9.5" font-weight="700" fill="#b45309">Throw (T)</text>
  <text x="271" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Heave (H)</text>

  <!-- Right side formulas box -->
  <rect x="434" y="24" width="228" height="145" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="548" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Dip-Slip Relations (Dip = δ)</text>
  <text x="450" y="72" font-size="10" fill="#1e293b">• Dip Slip (DS) = √(T² + H²)</text>
  <text x="450" y="94" font-size="10" fill="#b45309">• Throw (T) = DS · sin δ  (vertical)</text>
  <text x="450" y="116" font-size="10" fill="#5b21b6">• Heave (H) = DS · cos δ  (horizontal)</text>
  <text x="450" y="138" font-size="10" fill="#0f766e">• Net Slip = √(DS² + SS²)</text>
  <text x="450" y="157" font-size="9" fill="#64748b">tan δ = Throw / Heave</text>
</svg>
</div>

${T(
  ['Fault Type', 'Relative Hanging-Wall Motion', 'Typical Dip', 'Stress / Tectonic Regime'],
  [
    ['<b>Normal</b>', 'Hanging wall moves <b>DOWN</b>', '$\\sim 60^\\circ$', 'Extension (divergent, rifts)'],
    ['<b>Reverse</b>', 'Hanging wall moves <b>UP</b>', '$> 45^\\circ$', 'Compression (convergent)'],
    ['<b>Thrust</b>', 'Hanging wall moves <b>UP</b>', '$< 45^\\circ$ (often $<30^\\circ$)', 'Strong compression (orogens)'],
    ['<b>Dextral Strike-Slip</b>', 'Opposite block moves <b>RIGHT</b>', '$\\sim 90^\\circ$', 'Transcurrent / transform'],
    ['<b>Sinistral Strike-Slip</b>', 'Opposite block moves <b>LEFT</b>', '$\\sim 90^\\circ$', 'Transcurrent / transform'],
  ]
)}

<h3 data-sec="Joints, Unconformities & Fabrics">6. Joints, Unconformities, Foliation, Lineation &amp; Stereonets</h3>

${VS(
  ['Joints vs Faults', '<b>Joints</b> are fractures with <b>no appreciable shear displacement</b> parallel to the fracture (opening/Mode I). Common types: columnar (cooling), exfoliation (unloading), and tectonic joints. <b>Faults</b> show clear shear displacement, slickenlines, fault breccia/gouge, or mylonite.'],
  ['Foliation vs Lineation', '<b>Foliation</b> is a planar fabric (slaty cleavage, schistosity, gneissic banding, axial-planar cleavage). <b>Lineation</b> is a linear fabric (mineral elongation, intersection lineation $L_i$, crenulation, slickenlines).'],
)}

${T(
  ['Unconformity Type', 'Rocks Below vs Above', 'Geological Significance'],
  [
    ['<b>Angular Unconformity</b>', 'Tilted/folded strata below; flat/less-tilted above', 'Deformation + uplift + erosion + renewed deposition'],
    ['<b>Disconformity</b>', 'Parallel sedimentary beds separated by erosion surface', 'Epeirogenic uplift/sea-level drop; no tilting'],
    ['<b>Nonconformity</b>', 'Crystalline igneous/metamorphic below; sedimentary above', 'Deep erosion exposing basement rocks'],
    ['<b>Paraconformity</b>', 'Parallel beds, no visible erosion, only fossil time gap', 'Period of non-deposition'],
  ]
)}

${key('<b>Stereographic Projection Quick Rules (Lower Hemisphere, Wulff/Schmidt):</b><br>• A <b>plane</b> plots as a <b>great circle</b> (arc connecting opposite ends of the strike line).<br>• A <b>line</b> (pole, fold axis, slickenline) plots as a single <b>point</b> (vertical line = center; horizontal line = primitive circle).<br>• On a <b>$\\pi$-diagram</b>, poles to folded limbs lie on a great circle (<b>$\\pi$-girdle</b>) whose own pole is the <b>fold axis ($\\beta$)</b>.<br>• For an <b>upright plunging fold</b>, the axial plane is a <b>straight diameter</b> (vertical plane, dip $90^\\circ$) and the fold axis plots <b>inside</b> the primitive circle (plunge $> 0^\\circ$).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. JAM GG 2025 Q50 (NAT) — Apparent Dip to True Dip',
  'The apparent dip amount of a limestone bed in the direction $010^\\circ$ is $30^\\circ$. If the bed strikes $320^\\circ$, find the true dip amount in degrees (nearest integer).',
  '$\\beta = |010^\\circ - 320^\\circ| = 50^\\circ$. Using $\\tan \\alpha = \\tan \\delta \\sin \\beta$:<br>$\\tan \\delta = \\dfrac{\\tan 30^\\circ}{\\sin 50^\\circ} = \\dfrac{0.5774}{0.7660} = 0.7537 \\implies \\delta = \\arctan(0.7537) \\approx \\mathbf{37^\\circ}$.'
)}

${ex(
  '2. JAM GG 2025 Q48 (NAT) — Throw, Heave &amp; Dip Separation',
  'The Throw of a fault is $4\\text{ m}$ and the Heave is $3\\text{ m}$. Find the Dip separation of the fault in meters.',
  '$\\text{Dip separation} = \\sqrt{T^2 + H^2} = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = \\mathbf{5\\text{ m}}$.'
)}

${ex(
  '3. JAM GG 2025 Q59 (NAT) — Interlimb Angle of Overturned Antiform',
  'The orientations of two planar limbs of an overturned antiform are $045^\\circ / 72^\\circ\\text{ SE}$ and $225^\\circ / 37^\\circ\\text{ SE}$. Find the interlimb angle in degrees.',
  'Both limbs dip in the <b>same direction (SE)</b>! Therefore:<br>$\\text{Interlimb angle} = |\\delta_1 - \\delta_2| = |72^\\circ - 37^\\circ| = \\mathbf{35^\\circ}$.'
)}

${ex(
  '4. JAM GG 2024 Q54 (NAT) — Orthogonal Thickness from Vertical Borehole',
  'The thickness of a dipping coal bed measured along a vertical drill hole is $15\\text{ m}$. If the dip of the coal bed is $30^\\circ$, find the orthogonal (true) thickness.',
  '$t = L_v \\cos \\delta = 15 \\times \\cos 30^\\circ = 15 \\times 0.8660 = 12.99\\text{ m} \\approx \\mathbf{13\\text{ m}}$.'
)}

${ex(
  '5. JAM GG 2024 Q57 (NAT) — Bulk Modulus of a Rock Element',
  'During deformation, a rock experiences a pressure change of $5\\times 10^4\\text{ N/m}^2$ and its volume changes from $4\\text{ cm}^3$ to $3.9\\text{ cm}^3$. Find the bulk modulus in $\\times 10^6\\text{ N/m}^2$.',
  '$\\dfrac{\\Delta V}{V_0} = \\dfrac{3.9 - 4.0}{4.0} = -0.025$.<br>$K = -\\dfrac{\\Delta P}{\\Delta V / V_0} = \\dfrac{5\\times 10^4}{0.025} = 2\\times 10^6\\text{ N/m}^2 \\implies \\mathbf{2}$.'
)}

${ex(
  '6. JAM GG 2026 Q47 (NAT) — Axial Planar Cleavage Dip',
  'The true dip of a normal limb associated with asymmetric folding is $20^\\circ$ and the angle that this limb makes with the axial planar cleavage is $35^\\circ$. Find the true dip of the axial planar cleavage.',
  'Since the normal limb and the steeper axial planar cleavage dip in the same sense in an asymmetric fold: $\\delta_{\\text{cleavage}} = 20^\\circ + 35^\\circ = \\mathbf{55^\\circ}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>

${PTS('Before entering the JAM GG exam hall', [
  '<b>Mohr circle:</b> Compression positive; $\\sigma_n = \\frac{\\sigma_1+\\sigma_3}{2} + \\frac{\\sigma_1-\\sigma_3}{2}\\cos 2\\theta$; failure at $2\\theta = 90^\\circ + \\phi$.',
  '<b>Anderson regimes:</b> Normal ($\\sigma_1$ vert.), Thrust ($\\sigma_3$ vert.), Strike-slip ($\\sigma_2$ vert.).',
  '<b>True vs apparent dip:</b> $\\tan\\alpha = \\tan\\delta\\sin\\beta$ (never confuse $\\beta$ with angle from dip direction!).',
  '<b>Rake vs plunge:</b> Rake is measured <i>in the plane</i> from strike; plunge is measured <i>in a vertical plane</i> from horizontal.',
  '<b>Rule of V’s:</b> Horizontal = parallel contours; Vertical = straight; Upstream dip = upstream V; Downstream ($\\delta>\\gamma$) = downstream V.',
  '<b>Faults:</b> Hanging wall DOWN = Normal; UP = Reverse/Thrust; $DS = \\sqrt{T^2+H^2}$, $T = DS\\sin\\delta$, $H = DS\\cos\\delta$.',
  '<b>Interlimb angle:</b> Same dip direction $\\rightarrow |\\delta_1 - \\delta_2|$; opposite dip direction $\\rightarrow 180^\\circ - (\\delta_1 + \\delta_2)$.',
  '<b>Stereonets:</b> Plane = great circle, line/pole = point, $\\pi$-girdle pole = fold axis $\\beta$, vertical axial plane = straight diameter.',
])}

{{CTA}}
`
