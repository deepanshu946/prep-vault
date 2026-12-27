import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'IS 800:2007 Limit State Design of steel structures: connections (bolts, welds, rivets), tension & compression members, beams, plate girders, and roof trusses.',
  refs: ['IS 800:2007 (LSM)', 'IS 808:1989 (Sections)', 'SSC JE CE PYQs 2017–2024'],
  scope: 'Connections (114 PYQs), Tension & Compression Members (42 PYQs), Beams & Plate Girders (17 PYQs), Roof Trusses',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–24)', '173 MCQs · Connections alone = 114 (66%)'],
  ['High-yield focus', 'Bolt pitch/edge/clearance · Fillet weld throat · Effective length · Buckling curves · Plate girder stiffeners'],
  ['Common traps', 'Mixing d (nominal) vs d0 (hole) · Confusing K for weld throat · Using gross area in net rupture · Wrong λmax limits'],
])}

${MAP('Steel Structures — IS 800:2007 Concept Map', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
  <defs>
    <marker id="ss-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">IS 800:2007 (LSM)</text>
  <line x1="275" y1="42" x2="75" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>
  <line x1="315" y1="42" x2="210" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>
  <line x1="340" y1="42" x2="340" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>
  <line x1="365" y1="42" x2="470" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>
  <line x1="405" y1="42" x2="605" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>

  <rect x="10" y="76" width="130" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="75" y="96" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Connections (66%)</text>
  <text x="75" y="112" text-anchor="middle" fill="#1e40af" font-size="8.8">Bolts · Welds · Rivets</text>
  <text x="75" y="123" text-anchor="middle" fill="#1e40af" font-size="8.2">Pitch · Edge · Throat</text>

  <rect x="150" y="76" width="120" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="210" y="96" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Tension</text>
  <text x="210" y="112" text-anchor="middle" fill="#166534" font-size="8.8">Yield · Rupture</text>
  <text x="210" y="123" text-anchor="middle" fill="#166534" font-size="8.2">Block Shear · Lug Angle</text>

  <rect x="280" y="76" width="120" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Compression</text>
  <text x="340" y="112" text-anchor="middle" fill="#92400e" font-size="8.8">Buckling a, b, c, d</text>
  <text x="340" y="123" text-anchor="middle" fill="#92400e" font-size="8.2">Eff. Length · Lacings</text>

  <rect x="410" y="76" width="120" height="52" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="470" y="96" text-anchor="middle" fill="#831843" font-size="10.5" font-weight="700">Beams</text>
  <text x="470" y="112" text-anchor="middle" fill="#9d174d" font-size="8.8">LTB · Shear · Flexure</text>
  <text x="470" y="123" text-anchor="middle" fill="#9d174d" font-size="8.2">Web Buckling/Crippling</text>

  <rect x="540" y="76" width="130" height="52" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="605" y="96" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="700">Girders &amp; Trusses</text>
  <text x="605" y="112" text-anchor="middle" fill="#5b21b6" font-size="8.8">Stiffeners · End Post</text>
  <text x="605" y="123" text-anchor="middle" fill="#5b21b6" font-size="8.2">Pitch · Purlins · Wind</text>
</svg>`, 'IS 800:2007 divides structural steel design into five core modules; connections account for two-thirds of SSC JE PYQs.')}

<h3 data-sec="IS 800:2007 LSM & Steel Sections">1. IS 800:2007 LSM &amp; Rolled Steel Sections</h3>
${C('Mild steel (Fe 410 / E250) has yield strength $f_y = 250\\text{ MPa}$, ultimate strength $f_u = 410\\text{ MPa}$, Young’s modulus $E = 2\\times 10^5\\text{ MPa}$, Poisson’s ratio $\\mu = 0.3$ (elastic) / $0.5$ (plastic), and density $7850\\text{ kg/m}^3$.')}
${T(['Partial Safety Factor (IS 800:2007)', 'Symbol', 'Value'], [
  ['Yielding resistance', '$\\gamma_{m0}$', '1.10'],
  ['Ultimate / rupture resistance', '$\\gamma_{m1}$', '1.25'],
  ['Bolts & rivets (shop / field)', '$\\gamma_{mb}$', '1.25 (shop & field)'],
  ['Welds (shop / field)', '$\\gamma_{mw}$', '1.25 (shop) / 1.50 (field)'],
  ['Slip resistance (HSFG, service / ultimate)', '$\\gamma_{mf}$', '1.10 / 1.25'],
])}
${key('Section designation rule: e.g. <b>ISNT 150 @ 223.7 N/m</b> means Indian Standard Normal Tee, <b>depth = 150 mm</b>, <b>self-weight = 223.7 N/m</b>. Common prefixes: <b>ISMB</b> (Medium Beam), <b>ISWB</b> (Wide Flange Beam), <b>ISLB</b> (Light Beam), <b>ISMC</b> (Medium Channel), <b>ISA</b> (Angle).')}

<h3 data-sec="Connections: Bolts, Rivets & Welds">2. Connections: Bolts, Rivets &amp; Welds (114 PYQs)</h3>
${C('For a nominal bolt/rivet diameter $d$, the bolt hole diameter is $d_0$ (clearance added). For rivets, gross diameter $d_g = d + 1.5\\text{ mm}$ ($d \\le 25\\text{ mm}$) or $d + 2.0\\text{ mm}$ ($d > 25\\text{ mm}$).')}
${bento(
  span(6, F('Minimum Pitch &amp; Edge Distance', '$p_{\\min} = 2.5d, \\quad e_{\\min} = 1.5d_0$', '1.5d0 for machine/rolled edge; 1.7d0 for hand-flame cut edge')),
  span(6, F('Fillet Weld Throat Thickness', '$t_t = K \\cdot s$', 's = leg/weld size; K = 0.70 for 60°–90° fusion angle')),
  span(6, F('Bolt Shear Capacity (Single Plane)', '$V_{dsb} = \\frac{f_{ub}}{\\sqrt{3}\\,\\gamma_{mb}}(n_n A_{nb} + n_s A_{sb})$', 'Anb ≈ 0.78 Asb (net tensile area in threads)')),
  span(6, F('Fillet Weld Design Strength', '$P_d = \\frac{f_u}{\\sqrt{3}\\,\\gamma_{mw}} \\cdot l_w \\cdot t_t$', 'lw = effective length = total length − 2s')),
)}

<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0">
  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#fff">
    <div style="font-size:10px;font-weight:700;color:#334155;margin-bottom:4px">Bolt Pitch (p), Gauge (g) &amp; Edge Distance (e)</div>
    <svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
      <defs>
        <marker id="bp-a" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 7 4 L 0 7 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect x="25" y="25" width="250" height="105" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
      <!-- Bolts -->
      <circle cx="70" cy="55" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="150" cy="55" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="230" cy="55" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="70" cy="100" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="150" cy="100" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="230" cy="100" r="8" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Load arrow -->
      <line x1="275" y1="77" x2="310" y2="77" stroke="#0284c7" stroke-width="2.2" marker-end="url(#bp-a)"/>
      <text x="292" y="69" text-anchor="middle" fill="#0284c7" font-size="9.5" font-weight="700">Load</text>
      <!-- Pitch p -->
      <line x1="70" y1="38" x2="150" y2="38" stroke="#dc2626" stroke-width="1.1" marker-start="url(#bp-a)" marker-end="url(#bp-a)"/>
      <text x="110" y="34" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">Pitch p</text>
      <!-- End distance e -->
      <line x1="25" y1="38" x2="70" y2="38" stroke="#16a34a" stroke-width="1.1" marker-start="url(#bp-a)" marker-end="url(#bp-a)"/>
      <text x="47" y="20" text-anchor="middle" fill="#16a34a" font-size="8.8" font-weight="700">End e</text>
      <!-- Gauge g -->
      <line x1="252" y1="55" x2="252" y2="100" stroke="#7c3aed" stroke-width="1.1" marker-start="url(#bp-a)" marker-end="url(#bp-a)"/>
      <text x="264" y="80" text-anchor="start" fill="#7c3aed" font-size="9.5" font-weight="700">g</text>
      <!-- Edge distance -->
      <line x1="150" y1="100" x2="150" y2="130" stroke="#d97706" stroke-width="1.1"/>
      <text x="150" y="144" text-anchor="middle" fill="#b45309" font-size="8.8" font-weight="700">Edge distance (min 1.5d0)</text>
    </svg>
  </div>
  <div style="border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#fff">
    <div style="font-size:10px;font-weight:700;color:#334155;margin-bottom:4px">Fillet Weld Leg Size (s) &amp; Throat Thickness (tt)</div>
    <svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
      <!-- Vertical plate -->
      <rect x="65" y="18" width="28" height="105" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
      <!-- Horizontal plate -->
      <rect x="65" y="105" width="185" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
      <!-- Fillet weld triangle -->
      <polygon points="93,105 93,48 150,105" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
      <!-- Throat line -->
      <line x1="93" y1="105" x2="121.5" y2="76.5" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
      <circle cx="121.5" cy="76.5" r="2.8" fill="#dc2626"/>
      <text x="148" y="64" fill="#dc2626" font-size="9.5" font-weight="700">Throat tt = K x s</text>
      <text x="148" y="76" fill="#7f1d1d" font-size="8.2">(K = 0.70 for 90 deg)</text>
      <!-- Leg s labels -->
      <text x="78" y="78" text-anchor="end" fill="#1e3a8a" font-size="9.5" font-weight="700">s</text>
      <text x="122" y="142" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Leg size s (min 3 mm)</text>
      <text x="200" y="142" text-anchor="middle" fill="#475569" font-size="8.2">Angle 60 to 120 deg</text>
    </svg>
  </div>
</div>

${T(['Bolt / Weld Parameter', 'IS 800:2007 Limit / Value'], [
  ['Bolt hole clearance', 'M12–M14: $+1\\text{ mm}$ · M16–M24: $+2\\text{ mm}$ · $>\\text{M24}$: $+3\\text{ mm}$'],
  ['Maximum pitch (tension / compression)', '$\\min(16t,\\,200\\text{ mm})$ tension · $\\min(12t,\\,200\\text{ mm})$ compression'],
  ['Maximum edge distance', '$12t\\varepsilon$, where $\\varepsilon = \\sqrt{250/f_y}$'],
  ['Minimum fillet weld size $s_{\\min}$', 'Plate $t \\le 10$: 3 mm · $10 < t \\le 20$: 5 mm · $20 < t \\le 32$: 6 mm · $32 < t \\le 50$: 8 mm (1st run) / 10 mm'],
  ['Fillet weld $K$ factor', '60°–90°: **0.70** · 91°–100°: **0.65** · 101°–106°: **0.60** · 107°–113°: **0.55** · 114°–120°: **0.50**'],
  ['Fillet vs Groove (Butt) weld', 'Fillet requires **less edge prep** and is **easier to fit**; groove weld is stronger in fatigue & tension.'],
])}
${trap('In lap joints, minimum overlap $= \\max(4t,\\,40\\text{ mm})$. For staggered bolts, add $p_s^2 / (4g)$ per inclined line to the net width.')}

<h3 data-sec="Tension Members">3. Tension Members</h3>
${C('Tension members are checked against three failure modes: <b>(1) Gross section yielding</b>, <b>(2) Net section rupture</b>, and <b>(3) Block shear failure</b>. Use the minimum of the three as design strength $T_d$.')}
${bento(
  span(4, F('Gross Section Yielding', '$T_{dg} = \\frac{A_g f_y}{\\gamma_{m0}}$', 'Controls when holes are small')),
  span(4, F('Plate Net Section Rupture', '$T_{dn} = \\frac{0.9\\,A_n f_u}{\\gamma_{m1}}$', 'An = [b − nd0 + Σ ps²/(4g)]·t')),
  span(4, F('Single Angle Rupture', '$T_{dn} = \\frac{0.9\\,A_{nc} f_u}{\\gamma_{m1}} + \\beta\\frac{A_{go} f_y}{\\gamma_{m0}}$', 'β accounts for shear lag')),
)}
${key('<b>Shear lag</b> occurs when only one leg of an angle (or flange of a channel) is connected, causing non-uniform stress across the section. A <b>lug angle</b> shortens the connection length and reduces shear lag.')}
${T(['Slenderness Limit ($\\lambda_{\\max}$) — Tension Member', 'IS 800:2007'], [
  ['Tension member with reversal of stress due to wind/earthquake', '350'],
  ['Pure tension member (no reversal, except pretensioned)', '400'],
  ['Member carrying dead/imposed load with reversal of stress', '180'],
])}

<h3 data-sec="Compression Members">4. Compression Members &amp; Lacings</h3>
${C('Design compressive strength $P_d = A_e \\cdot f_{cd}$, where $f_{cd}$ depends on the <b>effective slenderness ratio</b> $\\lambda = KL/r$ and the <b>buckling curve (a, b, c, d)</b> from IS 800:2007 Table 10.')}
${T(['End Restraint Condition', 'Theoretical $KL$', 'IS 800 Recommended $KL$'], [
  ['Both ends fixed (held in position &amp; rotation)', '$0.50L$', '$0.65L$'],
  ['One end fixed, one pinned (held both ends)', '$0.70L$', '$0.80L$'],
  ['Both ends pinned (held in position only)', '$1.00L$', '$1.00L$'],
  ['One end fixed, one free (cantilever)', '$2.00L$', '$2.00L$'],
  ['Both ends fixed in rotation, one free in translation', '$1.00L$', '$1.20L$'],
])}
${bento(
  span(6, F('Slenderness Ratio', '$\\lambda = \\frac{KL}{r_{\\min}}, \\quad r = \\sqrt{\\frac{I}{A}}$', 'r_min governs buckling axis')),
  span(6, F('Rolled I-Section Buckling Curve', '$h/b_f > 1.2,\\; t_f \\le 40\\text{ mm}$', 'z-z axis: Curve a · y-y axis: Curve b')),
)}
${T(['Compression Member Type', '$\\lambda_{\\max}$'], [
  ['Carrying dead + imposed loads', '180'],
  ['Carrying wind / seismic loads only', '250'],
  ['Normally acting as a tie in roof truss (with possible reversal)', '350'],
  ['Lacing bar (angle of inclination $40^\\circ$ to $70^\\circ$)', '145'],
])}
${key('<b>Lacings &amp; Battens:</b> Design for transverse shear $V_t = 2.5\\%$ of total axial column load. Spacing of lacing bars is such that local slenderness $(L/r)_{\\text{local}} \\le 0.7\\,\\lambda_{\\text{column}}$ and $\\le 50$.')}

<h3 data-sec="Beams & Plate Girders">5. Beams &amp; Plate Girders (17 PYQs)</h3>
${bento(
  span(6, F('Shear Capacity of Web', '$V_d = \\frac{A_v f_{yw}}{\\sqrt{3}\\,\\gamma_{m0}}$', 'Av = h · tw for rolled I-section')),
  span(6, F('Vertical Deflection Limit', '$\\delta_{\\max} = \\frac{L}{300}\\text{ to }\\frac{L}{360}$', 'L/300 for simply supported steel beams (live load)')),
)}
<div style="margin:10px 0;border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#fff">
  <div style="font-size:10px;font-weight:700;color:#334155;margin-bottom:4px">Rolled I-Section: Bending Axis &amp; Local Failure Modes</div>
  <svg viewBox="0 0 640 135" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <!-- I-section -->
    <rect x="60" y="20" width="90" height="14" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="98" y="34" width="14" height="66" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="60" y="100" width="90" height="14" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Axes -->
    <line x1="40" y1="67" x2="170" y2="67" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="4,2"/>
    <text x="174" y="70" fill="#dc2626" font-size="9" font-weight="700">z-z (major)</text>
    <line x1="105" y1="10" x2="105" y2="126" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="4,2"/>
    <text x="105" y="133" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">y-y (minor)</text>
    <text x="54" y="30" text-anchor="end" fill="#0f172a" font-size="8.5">tf</text>
    <text x="116" y="55" fill="#0f172a" font-size="8.5">tw</text>
    <text x="34" y="67" text-anchor="end" fill="#0f172a" font-size="8.5">h</text>
    <!-- Stress diagrams -->
    <line x1="295" y1="20" x2="295" y2="114" stroke="#334155" stroke-width="1.1"/>
    <polygon points="295,20 350,20 295,67 240,114 295,114" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="295" y="130" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">Elastic Bending (M/I = f/y)</text>

    <!-- Local failure summary -->
    <rect x="420" y="18" width="205" height="98" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="522" y="35" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Beam Failure Modes</text>
    <text x="432" y="53" fill="#334155" font-size="8.7">1. Lateral Torsional Buckling (LTB)</text>
    <text x="432" y="69" fill="#334155" font-size="8.7">2. Local buckling of flange / web</text>
    <text x="432" y="85" fill="#334155" font-size="8.7">3. Web buckling (diagonal comp.)</text>
    <text x="432" y="101" fill="#334155" font-size="8.7">4. Web crippling (crushing at support)</text>
  </svg>
</div>

${T(['Plate Girder Stiffener', 'Primary Purpose'], [
  ['Intermediate vertical (transverse) stiffener', 'Prevent **shear buckling of web** (increases shear capacity)'],
  ['Horizontal (longitudinal) stiffener', 'Prevent **bending buckling of compression zone of web** (at $0.2d$ from comp. flange)'],
  ['Load-bearing stiffener', 'Prevent **web crippling &amp; web buckling** under concentrated loads / supports'],
  ['End post (end bearing stiffener)', 'Transfer end shear + resist horizontal anchor force from tension field action'],
])}
${trap('In plate girders, web depth-to-thickness ratio $d/t_w \\le 67\\varepsilon$ needs **no stiffeners**. Beyond $200\\varepsilon$, horizontal stiffeners are required.')}

<h3 data-sec="Roof Trusses">6. Roof Trusses</h3>
${C('Typical industrial roof trusses use <b>Howe</b>, <b>Pratt</b>, or <b>Fink</b> configurations. <b>Purlins</b> span between trusses and carry roofing sheets; they are designed as laterally unsupported beams subjected to biaxial bending (often channel or angle sections). <b>Sag rods</b> reduce minor-axis bending of purlins. Typical truss pitch is <b>1/4 to 1/6</b> for GI/AC sheets.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Net Area of Tension Member (SSC JE 2024)', 'Calculate the net area of a tension member with a drilled hole of diameter 22 mm for an M20 bolt. Plate thickness = 10 mm, gross area = 1000 mm².', '$A_n = A_g - d_0 \\cdot t = 1000 - (22 \\times 10) = 1000 - 220 = \\mathbf{780\\text{ mm}^2}$. (Hole dia $d_0 = 22\\text{ mm}$ is already given; do NOT add clearance again.)')}
${ex('2. Effective Length of Column (SSC JE 2024)', 'A steel column of length 3 m is effectively held in position at both ends and restrained in rotation at one end. Find its effective length as per IS 800:2007.', 'Fixed-pinned condition $\\Rightarrow$ recommended $KL = 0.80L = 0.80 \\times 3 = \\mathbf{2.4\\text{ m}}$.')}
${ex('3. Section Designation (SSC JE 2024)', 'What do 150 and 223.7 represent in ISNT 150 @ 223.7 N/m?', '<b>150</b> = overall depth of the T-section in mm; <b>223.7</b> = self-weight in N/m.')}
${ex('4. Buckling Curve Selection (SSC JE 2024)', 'For a rolled steel I-section column with $h/b_f > 1.2$ and $t_f \\le 40\\text{ mm}$, which buckling curve applies about the z-z axis?', 'As per IS 800:2007 Table 10: z-z axis $\\rightarrow$ <b>Curve a</b>; y-y axis $\\rightarrow$ <b>Curve b</b>.')}
${ex('5. Fillet Weld Throat Thickness', 'Find the throat thickness of an 8 mm fillet weld joining two plates at 90°.', 'For $90^\\circ$, $K = 0.70$. Throat thickness $t_t = K \\cdot s = 0.70 \\times 8 = \\mathbf{5.6\\text{ mm}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid revision before exam', [
  'Bolt hole clearance: +1 mm (M12–M14), +2 mm (M16–M24), +3 mm (>M24); min pitch = 2.5d; min edge = 1.5d0 (machine) / 1.7d0 (hand).',
  'Fillet weld: $t_t = 0.70s$ for 60°–90°; $l_w = L - 2s$; $\\gamma_{mw} = 1.25$ (shop) / 1.50 (field).',
  'Tension $\\lambda_{\\max}$: 400 (pure tension), 350 (wind/seismic reversal), 180 (dead/live reversal).',
  'Compression $\\lambda_{\\max}$: 180 (DL+LL), 250 (wind/seismic), 145 (lacing bar).',
  'Effective length $KL$: 0.65L (both fixed), 0.80L (fixed-pinned), 1.00L (both pinned), 2.00L (cantilever).',
  'Plate girder stiffeners: vertical = shear buckling; horizontal = bending buckling; bearing = web crippling/buckling.',
])}
{{CTA}}`
