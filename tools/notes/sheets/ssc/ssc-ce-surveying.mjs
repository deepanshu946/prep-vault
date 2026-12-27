import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision for Surveying: chain/tape corrections, compass bearings, levelling, traversing, tacheometry, plane table, curves, contours, and photogrammetry/GIS basics.',
  refs: ['B.C. Punmia — Surveying Vol. I & II', 'S.K. Duggal — Surveying', 'SSC JE Civil PYQs 2017–2024'],
  scope: 'Chain & Tape Surveying · Compass & Declination · Levelling & Contours · Theodolite & Traversing · Tacheometry & Plane Table · Curves · Photogrammetry, EDM & GIS',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '368 tagged MCQs (2017–2024); chain-and-compass (322) dominates, followed by curves (18), levelling (18), theodolite (5), tacheometry & GPS (5).'],
  ['Focus', 'Tape corrections, wrong-chain true length, WCB/QB & local attraction, latitude/departure, Bowditch vs Transit, HI/Rise-Fall & curvature-refraction, simple curve formulas, contour rules.'],
  ['Traps', 'Chain "too long" makes measured length shorter than true length; sag & slope corrections are ALWAYS negative; refraction offsets 1/7th of curvature error.'],
])}

${MAP('Surveying Concept Map', `<svg id="surv-map" viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Surveying concept map">
  <defs>
    <marker id="sm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="110" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="63" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">SURVEYING</text>
  <text x="63" y="76" text-anchor="middle" font-size="9.5" fill="#334155">Plan &amp; Elevation</text>

  <line x1="118" y1="64" x2="146" y2="26" stroke="#475569" stroke-width="1.3" marker-end="url(#sm-arr)"/>
  <line x1="118" y1="64" x2="146" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#sm-arr)"/>
  <line x1="118" y1="64" x2="146" y2="102" stroke="#475569" stroke-width="1.3" marker-end="url(#sm-arr)"/>

  <rect x="148" y="6" width="142" height="36" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="219" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Linear &amp; Angular</text>
  <text x="219" y="34" text-anchor="middle" font-size="9" fill="#334155">Chain · Tape · Compass</text>

  <rect x="148" y="46" width="142" height="36" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="219" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Vertical Control</text>
  <text x="219" y="74" text-anchor="middle" font-size="9" fill="#334155">Levelling · Contours</text>

  <rect x="148" y="86" width="142" height="36" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.3"/>
  <text x="219" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Control &amp; Setting Out</text>
  <text x="219" y="114" text-anchor="middle" font-size="9" fill="#334155">Theodolite · Curves</text>

  <line x1="290" y1="24" x2="322" y2="24" stroke="#475569" stroke-width="1.2" marker-end="url(#sm-arr)"/>
  <line x1="290" y1="64" x2="322" y2="64" stroke="#475569" stroke-width="1.2" marker-end="url(#sm-arr)"/>
  <line x1="290" y1="104" x2="322" y2="104" stroke="#475569" stroke-width="1.2" marker-end="url(#sm-arr)"/>

  <rect x="324" y="6" width="160" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="404" y="21" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Corrections &amp; Bearings</text>
  <text x="404" y="34" text-anchor="middle" font-size="9" fill="#475569">Temp · Pull · Sag · WCB/QB</text>

  <rect x="324" y="46" width="160" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="404" y="61" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">HI / Rise-Fall &amp; C+R</text>
  <text x="404" y="74" text-anchor="middle" font-size="9" fill="#475569">Reciprocal · Contour Rules</text>

  <rect x="324" y="86" width="160" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="404" y="101" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Traverse &amp; Circular</text>
  <text x="404" y="114" text-anchor="middle" font-size="9" fill="#475569">Bowditch · Transit · Tacheo</text>

  <line x1="484" y1="64" x2="516" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#sm-arr)"/>
  <rect x="518" y="34" width="152" height="60" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
  <text x="594" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Modern Surveying</text>
  <text x="594" y="69" text-anchor="middle" font-size="9" fill="#334155">EDM · Total Station</text>
  <text x="594" y="82" text-anchor="middle" font-size="9" fill="#334155">Photogrammetry · GPS/GIS</text>
</svg>`, 'High-level SSC JE Surveying roadmap connecting classical field instruments to modern EDM/GIS.')}

<h3 data-sec="Chain &amp; Tape Surveying">1. Chain &amp; Tape Surveying</h3>
${C('<strong>Fundamental principles:</strong> (1) Work from <em>whole to part</em> (prevents error accumulation). (2) Locate a point by at least <em>two independent measurements</em> from known reference points. <strong>Chain surveying</strong> is suitable for small, open, fairly level ground with simple details where triangulation is possible.')}
${T(
  ['Chain Type', 'Total Length', 'Links', 'Length of 1 Link', 'Use / Remark'],
  [
    ['Metric chain', '20 m / 30 m', '100 / 150', '20 cm', 'Standard Indian practice'],
    ['Gunter’s chain', '66 ft', '100', '0.66 ft', '10 sq chains = 1 acre; 80 chains = 1 mile'],
    ['Engineer’s chain', '100 ft', '100', '1 ft', 'Engineering works'],
    ['Revenue chain', '33 ft', '16', '2.0625 ft', 'Cadastral / revenue surveys'],
  ]
)}
${bento(
  span(6, F('True Length (Wrong Chain)', '$L_{\\text{true}} = \\left(\\frac{L\'}{L}\\right) L_{\\text{meas}}$', 'L\' = actual chain length, L = nominal length')),
  span(6, F('True Area &amp; Volume', '$A_t = \\left(\\frac{L\'}{L}\\right)^2 A_m, \\quad V_t = \\left(\\frac{L\'}{L}\\right)^3 V_m$', 'Always square for area, cube for volume')),
  span(6, F('Temperature Correction', '$C_t = \\alpha (T_m - T_0) L$', '+ if T_m > T_0 (tape expands)')),
  span(6, F('Pull (Tension) Correction', '$C_p = \\frac{(P_m - P_0) L}{A E}$', '+ if P_m > P_0 (tape stretches)')),
  span(6, F('Sag Correction (Always −)', '$C_s = -\\frac{n w^2 l^3}{24 P^2} = -\\frac{W^2 l}{24 P^2}$', 'n spans of length l; w = wt/unit length')),
  span(6, F('Slope Correction (Always −)', '$C_g = -\\frac{h^2}{2L} = -L(1 - \\cos\\theta)$', 'Exact: L - sqrt(L^2 - h^2)')),
)}
${key('For <strong>normal tension</strong> $P_n$ (pull correction cancels sag correction), set $C_p = |C_s|$. Also, mean sea level (MSL) correction is $C_{\\text{MSL}} = -\\frac{L H}{R}$ (always negative).')}
${trap('If a chain is <strong>too long</strong>, the tape reads <em>less</em> than the true distance → $L\' > L \\implies L_{\\text{true}} > L_{\\text{meas}}$. Check sign before picking an option!')}

<h3 data-sec="Compass Surveying &amp; Bearings">2. Compass Surveying &amp; Bearings</h3>
${C('<strong>Meridians:</strong> <em>True meridian</em> passes through geographic poles (fixed). <em>Magnetic meridian</em> is shown by a freely suspended magnetic needle. <em>Magnetic declination</em> is the horizontal angle between true and magnetic meridians: $\\text{TB} = \\text{MB} + \\delta_E$ (East positive) and $\\text{TB} = \\text{MB} - \\delta_W$ (West negative).')}
${MAP('WCB vs QB Quadrant Conversion', `<svg id="surv-wcb" viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Whole circle bearing vs quadrantal bearing diagram">
  <!-- Left: Compass rose -->
  <circle cx="150" cy="90" r="64" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <line x1="150" y1="16" x2="150" y2="164" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="76" y1="90" x2="224" y2="90" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="150" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">N (0° / 360°)</text>
  <text x="150" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">S (180°)</text>
  <text x="234" y="94" text-anchor="start" font-size="11" font-weight="700" fill="#0f172a">E (90°)</text>
  <text x="66" y="94" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">W (270°)</text>

  <!-- Sample ray in Q2 (130°) -->
  <line x1="150" y1="90" x2="196" y2="134" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="196" cy="134" r="3" fill="#2563eb"/>
  <path d="M 150 58 A 32 32 0 0 1 173 112" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="191" y="64" font-size="9.5" font-weight="700" fill="#dc2626">WCB = 135°</text>
  <path d="M 150 120 A 30 30 0 0 0 171 111" fill="none" stroke="#16a34a" stroke-width="1.8"/>
  <text x="160" y="139" font-size="9.5" font-weight="700" fill="#15803d">S45°E</text>

  <!-- Quadrant labels -->
  <text x="182" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Q1 (NE)</text>
  <text x="182" y="110" text-anchor="middle" font-size="9.5" fill="#64748b">Q2</text>
  <text x="118" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Q3 (SW)</text>
  <text x="118" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Q4 (NW)</text>

  <!-- Right: Conversion Table Box -->
  <rect x="305" y="18" width="358" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="305" y="18" width="358" height="28" rx="8" fill="#eff6ff"/>
  <text x="372" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Quadrant</text>
  <text x="488" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">WCB Range</text>
  <text x="602" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">RB / QB Rule</text>

  <line x1="305" y1="46" x2="663" y2="46" stroke="#cbd5e1" stroke-width="1"/>
  <text x="372" y="68" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">I (NE)</text>
  <text x="488" y="68" text-anchor="middle" font-size="10" fill="#334155">0° to 90°</text>
  <text x="602" y="68" text-anchor="middle" font-size="10" fill="#15803d">N (WCB) E</text>

  <line x1="305" y1="76" x2="663" y2="76" stroke="#e2e8f0" stroke-width="1"/>
  <text x="372" y="96" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">II (SE)</text>
  <text x="488" y="96" text-anchor="middle" font-size="10" fill="#334155">90° to 180°</text>
  <text x="602" y="96" text-anchor="middle" font-size="10" fill="#15803d">S (180° − WCB) E</text>

  <line x1="305" y1="104" x2="663" y2="104" stroke="#e2e8f0" stroke-width="1"/>
  <text x="372" y="124" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">III (SW)</text>
  <text x="488" y="124" text-anchor="middle" font-size="10" fill="#334155">180° to 270°</text>
  <text x="602" y="124" text-anchor="middle" font-size="10" fill="#15803d">S (WCB − 180°) W</text>

  <line x1="305" y1="132" x2="663" y2="132" stroke="#e2e8f0" stroke-width="1"/>
  <text x="372" y="150" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">IV (NW)</text>
  <text x="488" y="150" text-anchor="middle" font-size="10" fill="#334155">270° to 360°</text>
  <text x="602" y="150" text-anchor="middle" font-size="10" fill="#15803d">N (360° − WCB) W</text>
</svg>`, 'Prismatic compass reads WCB (0°–360° clockwise from N); Surveyor’s compass reads QB (0°–90° from N or S).')}
${bento(
  span(6, F('Fore &amp; Back Bearing (WCB)', '$\\text{BB} = \\text{FB} \\pm 180^\\circ$', '+ if FB < 180°, − if FB ≥ 180°')),
  span(6, F('Local Attraction Check', '$|\\text{FB} - \\text{BB}| = 180^\\circ$', 'If equal, both stations are free')),
  span(6, F('Closed Traverse Sum (Interior)', '$\\Sigma \\theta_{\\text{int}} = (2n - 4) \\times 90^\\circ$', 'Exterior sum = (2n + 4) × 90°')),
  span(6, F('True Bearing from Declination', '$\\text{TB} = \\text{MB} + \\delta_E = \\text{MB} - \\delta_W$', 'Agonic line: δ = 0°; Isogonic: equal δ')),
)}
${T(
  ['Declination Variation', 'Time Scale', 'Primary Cause'],
  [
    ['Diurnal (Daily)', '24 hours', 'Daily temperature / solar position (max at day, min at night)'],
    ['Annual', '1 year', 'Annual motion of Earth around the Sun'],
    ['Secular', 'Centuries (150–300 yr)', 'Long-term drift of Earth’s magnetic poles'],
    ['Irregular', 'Sudden / random', 'Magnetic storms, earthquakes, solar flares'],
  ]
)}

<h3 data-sec="Levelling &amp; Contours">3. Levelling &amp; Contours</h3>
${C('<strong>Levelling</strong> determines relative elevations of points with respect to a datum (usually MSL). <strong>HI (Height of Instrument)</strong> method is faster for many intermediate sights; <strong>Rise &amp; Fall</strong> method provides an arithmetic check on intermediate sights too.')}
${MAP('Levelling Line of Sight: Curvature vs Refraction', `<svg id="surv-lvl" viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Levelling curvature and refraction diagram">
  <rect x="20" y="96" width="640" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <path d="M 40 96 Q 340 42 640 96" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="340" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Level line (curved, parallel to geoid)</text>

  <!-- Instrument at A -->
  <line x1="88" y1="96" x2="88" y2="54" stroke="#0f172a" stroke-width="2.2"/>
  <rect x="78" y="46" width="20" height="10" rx="2" fill="#2563eb"/>
  <text x="88" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">A (Inst.)</text>

  <!-- Staff at B -->
  <line x1="590" y1="96" x2="590" y2="20" stroke="#0f172a" stroke-width="3"/>
  <text x="590" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">B (Staff)</text>

  <!-- Horizontal line of collimation (tangent) -->
  <line x1="98" y1="51" x2="590" y2="26" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
  <text x="310" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Horizontal line (true tangent)</text>

  <!-- Refracted line of sight -->
  <path d="M 98 51 Q 345 43 590 36" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="345" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Refracted line of sight</text>

  <!-- Error brackets at B -->
  <line x1="600" y1="26" x2="600" y2="36" stroke="#ea580c" stroke-width="1.8"/>
  <text x="606" y="34" font-size="9" font-weight="700" fill="#9a3412">Cr (+)</text>
  <line x1="600" y1="36" x2="600" y2="85" stroke="#dc2626" stroke-width="1.8"/>
  <text x="606" y="64" font-size="9" font-weight="700" fill="#b91c1c">C comb (−)</text>
  <text x="606" y="76" font-size="8.5" fill="#475569">0.0673 d²</text>
</svg>`, 'Combined correction C_comb = Cc + Cr = −0.0785 d² + 0.0112 d² = −0.0673 d² (d in km, C in m).')}
${bento(
  span(6, F('HI &amp; RL Equations', '$\\text{HI} = \\text{RL}_{\\text{BM}} + \\text{BS}, \\quad \\text{RL} = \\text{HI} - \\text{FS (or IS)}$', 'Check: ΣBS − ΣFS = Last RL − First RL')),
  span(6, F('Combined Correction (d in km)', '$C = C_c + C_r = -0.0673 d^2\\text{ m}$', 'Curvature: −0.0785 d²; Refraction: +0.0112 d²')),
  span(6, F('Reciprocal Levelling', '$h = \\frac{(b_1 - a_1) + (b_2 - a_2)}{2}$', 'Eliminates curvature, refraction &amp; collimation')),
  span(6, F('Distance to Visible Horizon', '$d = \\sqrt{\\frac{h}{0.0673}} = 3.853\\sqrt{h}\\text{ km}$', 'h = height of observer/target in m')),
)}
${PTS('Key Contour Properties (SSC Favourite)', [
  'Closely spaced contours → <strong>steep slope</strong>; widely spaced → <strong>gentle/flat slope</strong>.',
  'Closed contour with <strong>higher value inside → hill</strong>; <strong>lower value inside → pond/depression</strong>.',
  'Contours of different elevations <strong>never cross</strong> each other (except in <em>overhanging cliff</em>) and <strong>never merge</strong> (except in <em>vertical cliff</em>).',
  'Contours <strong>never pass through</strong> permanent structures like buildings; they bend sharply at streams (<strong>V-shape pointing upstream</strong>) and ridges (<strong>U-shape pointing downhill</strong>).',
])}

<h3 data-sec="Theodolite &amp; Traversing">4. Theodolite &amp; Traversing</h3>
${C('<strong>Plate rotation rule (repeated PYQ):</strong> In a transit theodolite, if the <strong>lower clamp is clamped</strong> and the <strong>upper clamp is unclamped</strong>, the telescope and upper plate rotate relative to the fixed lower plate (vernier circle) — this is how a <em>horizontal angle is measured</em>. If the <em>upper is clamped</em> and <em>lower is unclamped</em>, both plates rotate together with no change in reading.')}
${bento(
  span(6, F('Latitude &amp; Departure', '$L = l\\cos\\theta, \\quad D = l\\sin\\theta$', 'N/S = Latitude (+/−); E/W = Departure (+/−)')),
  span(6, F('Closing Error of Traverse', '$e = \\sqrt{(\\Sigma L)^2 + (\\Sigma D)^2}$', 'Direction: tan α = ΣD / ΣL')),
)}
${T(
  ['Balancing Method', 'Correction in Latitude (cL)', 'Best Used When'],
  [
    ['Bowditch (Compass) Rule', '$c_L = -\\Sigma L \\cdot \\frac{l}{\\Sigma l}$', 'Linear &amp; angular errors are equally probable (chain + compass traverse)'],
    ['Transit Rule', '$c_L = -\\Sigma L \\cdot \\frac{|L|}{\\Sigma |L|}$', 'Angles are measured much more accurately than lengths (theodolite traverse)'],
    ['Axis Method', 'Angles kept unchanged', 'Lengths are much less accurate than angles'],
  ]
)}

<h3 data-sec="Tacheometry &amp; Plane Table">5. Tacheometry &amp; Plane Table</h3>
${bento(
  span(6, F('Horizontal Distance (Stadia)', '$D = k s + c$', 'Anallatic lens: k = 100, c = 0 (usually)')),
  span(6, F('Inclined Sight (Staff Vertical)', '$D = k s \\cos^2\\theta + c\\cos\\theta$', 'V = (k s / 2) sin 2θ + c sin θ')),
)}
${T(
  ['Plane Table Method', 'Field Operation', 'Best For / Key Note'],
  [
    ['Radiation', 'Rays drawn from one station to points', 'Small, open areas visible from one point'],
    ['Intersection', 'Rays from two known stations intersect', 'Inaccessible points (rivers, poles)'],
    ['Traversing', 'Moving table along closed/open route', 'Roads, boundaries, rivers'],
    ['Resection', 'Locate table position using 2 or 3 known points', '3-point problem solved by Bessel / Lehman / Triangle of error'],
  ]
)}

<h3 data-sec="Curves (Simple &amp; Transition)">6. Curves (Simple &amp; Transition)</h3>
${MAP('Simple Circular Curve Elements', `<svg id="surv-crv" viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simple circular curve geometry">
  <!-- Tangents -->
  <line x1="80" y1="122" x2="340" y2="26" stroke="#475569" stroke-width="1.6"/>
  <line x1="340" y1="26" x2="600" y2="122" stroke="#475569" stroke-width="1.6"/>
  <!-- Long chord -->
  <line x1="150" y1="96" x2="530" y2="96" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="5 3"/>
  <!-- Circular arc -->
  <path d="M 150 96 Q 340 28 530 96" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- Apex distance E & Mid-ordinate M -->
  <line x1="340" y1="26" x2="340" y2="62" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="340" y1="62" x2="340" y2="96" stroke="#16a34a" stroke-width="1.6"/>
  <!-- Key points -->
  <circle cx="340" cy="26" r="3.5" fill="#0f172a"/>
  <circle cx="150" cy="96" r="3.5" fill="#2563eb"/>
  <circle cx="530" cy="96" r="3.5" fill="#2563eb"/>
  <circle cx="340" cy="62" r="3.5" fill="#dc2626"/>
  <!-- Labels -->
  <text x="340" y="17" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">V (PI)</text>
  <text x="142" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">T1 (PC)</text>
  <text x="538" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">T2 (PT)</text>
  <text x="230" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">T = R tan(Δ/2)</text>
  <text x="450" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">T = R tan(Δ/2)</text>
  <text x="352" y="47" font-size="9.5" font-weight="700" fill="#dc2626">E = R(sec Δ/2 − 1)</text>
  <text x="352" y="83" font-size="9.5" font-weight="700" fill="#15803d">M = R(1 − cos Δ/2)</text>
  <text x="340" y="113" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Long Chord C = 2R sin(Δ/2)</text>
  <text x="340" y="138" text-anchor="middle" font-size="9.5" fill="#475569">Deflection angle at V = Δ   |   Arc Length L = R Δ (Δ in radians) = π R Δ° / 180°</text>
</svg>`, 'All simple circular curve elements depend on radius R and deflection angle Δ.')}
${bento(
  span(6, F('Degree of Curve (30 m / 20 m)', '$D_{30} = \\frac{1718.9}{R}, \\quad D_{20} = \\frac{1145.9}{R}$', 'Arc definition (R in metres)')),
  span(6, F('Shift of Transition Curve', '$S = \\frac{L_s^2}{24 R}$', 'Ideal transition curve: Clothoid (spiral)')),
)}

<h3 data-sec="Photogrammetry, EDM &amp; GIS">7. Photogrammetry, EDM &amp; GIS</h3>
${T(
  ['Modern Topic', 'Key Concept / Formula', 'Exam Point'],
  [
    ['Photogrammetry Scale', '$S = \\frac{f}{H - h}$', 'f = focal length, H = flying height, h = terrain elevation'],
    ['Relief Displacement', '$d = \\frac{r h}{H}$', 'Radial outward from principal point for elevated objects'],
    ['EDM Instruments', 'Tellurometer (microwave), Geodimeter (light)', 'Measure distance by phase difference of EM waves'],
    ['GPS / GIS', 'Min 4 satellites for 3D fix (x, y, z, t)', 'GIS stores vector (point/line/poly) &amp; raster (pixel) data'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Wrong Chain Correction (SSC JE 2024)',
  'The length of a survey line measured with a 30 m chain was found to be 350 m. Calculate the true length if the chain was 12 cm too long.',
  '$L = 30\\text{ m},\\; L\' = 30 + 0.12 = 30.12\\text{ m}$.<br>$L_{\\text{true}} = \\left(\\frac{L\'}{L}\\right) L_{\\text{meas}} = \\frac{30.12}{30} \\times 350 = \\mathbf{351.4\\text{ m}}$.'
)}
${ex(
  '2. Latitude of a Traverse Line (SSC JE 2024)',
  'A survey line PQ of length 137 m has a WCB of $35^\\circ 00\'$. Calculate its latitude.',
  '$L = l \\cos\\theta = 137 \\times \\cos 35^\\circ = 137 \\times 0.8192 = \\mathbf{+112.2\\text{ m}}$ (North).'
)}
${ex(
  '3. Length of Simple Circular Curve (SSC JE 2024)',
  'Calculate the length of a simple circular curve if its deflection angle is $45^\\circ$ and radius is 400 m.',
  '$L = \\frac{\\pi R \\Delta}{180^\\circ} = \\frac{\\pi \\times 400 \\times 45}{180} = 100\\pi \\approx \\mathbf{314.16\\text{ m}}$.'
)}
${ex(
  '4. Combined Curvature &amp; Refraction',
  'Find the combined correction for curvature and refraction for a sight distance of 2 km.',
  '$C_{\\text{comb}} = -0.0673 d^2 = -0.0673 \\times (2)^2 = \\mathbf{-0.2692\\text{ m}}$.'
)}
${ex(
  '5. Traverse Balancing Identification (SSC JE 2024)',
  'In which method of balancing a traverse is the error in latitude and departure distributed in proportion to the latitude and departure of each side?',
  '<strong>Transit Rule</strong> (used when angular measurements are much more precise than linear measurements). Bowditch distributes in proportion to side <em>length</em>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Chain too long → $L_{\\text{true}} > L_{\\text{meas}}$; area uses $(L\'/L)^2$, volume uses $(L\'/L)^3$.',
  'Sag ($-W^2 l / 24P^2$), slope ($-h^2 / 2L$), and MSL ($-LH/R$) corrections are <strong>always negative</strong>.',
  'Magnetic declination: $\\text{TB} = \\text{MB} + \\delta_E = \\text{MB} - \\delta_W$. Check $|\\text{FB} - \\text{BB}| = 180^\\circ$ for local attraction.',
  'Combined correction $C = -0.0673 d^2$ (d in km). Reciprocal levelling cancels $C_c$, $C_r$, and collimation error.',
  'Upper unclamped + lower clamped → measure angle. Bowditch ∝ length; Transit ∝ latitude/departure.',
  'Simple curve: $T = R\\tan(\\Delta/2)$, $L = \\pi R\\Delta/180$, $C = 2R\\sin(\\Delta/2)$, $D_{30} = 1718.9/R$.',
])}
{{CTA}}`
