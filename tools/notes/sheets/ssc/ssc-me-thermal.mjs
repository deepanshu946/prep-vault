import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Mechanical revision sheet covering thermodynamic laws, steam properties, Otto/Diesel/Dual/Brayton/Rankine cycles, IC engines, VCR refrigeration, and boilers/nozzles.',
  refs: ['P. K. Nag — Engineering Thermodynamics', 'R. K. Rajput — Thermal Engineering', 'SSC JE ME PYQs 2017–2024'],
  scope: 'Laws of thermodynamics, pure substances & steam, air-standard cycles, IC engines, refrigeration & AC, steam boilers & nozzles',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1,325 tagged questions (2017–2024) — highest-weightage SSC JE ME chapter'],
  ['Focus', 'Carnot/Otto/Diesel/Rankine efficiency, SFEE, steam dryness, VCR COP, boiler mountings'],
  ['Traps', 'COP(HP) vs COP(R), reversible vs irreversible work, fire-tube vs water-tube, T in Kelvin'],
])}

${MAP('Thermal Engineering Concept Map', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thermal Engineering Concept Map">
  <defs>
    <marker id="thm-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="116" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="66" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Laws of</text>
  <text x="66" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Thermodynamics</text>
  <text x="66" y="88" text-anchor="middle" font-size="9" fill="#475569">0th, 1st, 2nd, SFEE</text>

  <line x1="124" y1="64" x2="144" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#thm-map-arr)"/>

  <rect x="148" y="34" width="114" height="60" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="205" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Pure Substances</text>
  <text x="205" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">&amp; Steam</text>
  <text x="205" y="88" text-anchor="middle" font-size="9" fill="#475569">x, h, s, triple pt</text>

  <line x1="262" y1="64" x2="282" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#thm-map-arr)"/>

  <rect x="286" y="34" width="118" height="60" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="345" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Air-Standard</text>
  <text x="345" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">&amp; IC Cycles</text>
  <text x="345" y="88" text-anchor="middle" font-size="9" fill="#475569">Otto, Diesel, Dual</text>

  <line x1="404" y1="64" x2="424" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#thm-map-arr)"/>

  <rect x="428" y="34" width="116" height="60" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="486" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Power &amp; Refrig.</text>
  <text x="486" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Cycles</text>
  <text x="486" y="88" text-anchor="middle" font-size="9" fill="#475569">Rankine, VCR, COP</text>

  <line x1="544" y1="64" x2="564" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#thm-map-arr)"/>

  <rect x="568" y="34" width="104" height="60" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="620" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Boilers,</text>
  <text x="620" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Nozzles &amp; Turb.</text>
  <text x="620" y="88" text-anchor="middle" font-size="9" fill="#475569">Mountings, stage</text>
</svg>`, 'High-yield flow of SSC JE ME Thermal Engineering topics.')}

<h3 data-sec="Laws of Thermodynamics">1. Laws of Thermodynamics &amp; Basics</h3>
${C('<strong>System types:</strong> Open (mass + energy cross boundary; turbine, nozzle, compressor), Closed (energy only; piston-cylinder without valves), Isolated (neither mass nor energy). <strong>Properties:</strong> Intensive (independent of mass: $P, T, \\rho, v, h, s$) vs Extensive (depend on mass: $V, U, H, S, m$). Specific properties are always intensive.')}
${bento(
  span(4, F('Zeroth Law', 'A = C, B = C \\Rightarrow A = B', 'Basis of temperature measurement')),
  span(4, F('First Law (Closed)', '\\delta Q = dU + \\delta W', 'PMM-1 impossible; cycle: $\\oint \\delta Q = \\oint \\delta W$')),
  span(4, F('Enthalpy', 'H = U + PV', 'Constant-P: $\\delta Q = dH = m C_p dT$')),
)}
${bento(
  span(6, F('SFEE (Steady Flow)', 'h_1 + \\frac{V_1^2}{2} + g z_1 + q = h_2 + \\frac{V_2^2}{2} + g z_2 + w', 'Use $V$ in m/s, $h$ in J/kg')),
  span(6, F('Carnot Efficiency', '\\eta_{\\text{Carnot}} = 1 - \\frac{T_L}{T_H}', 'Absolute temp in Kelvin only')),
)}
${T(['Device', 'SFEE Simplification', 'Key Assumption'], [
  ['Nozzle / Diffuser', '$V_2 = \\sqrt{V_1^2 + 2(h_1 - h_2)}$', 'Adiabatic ($q=0$), no shaft work ($w=0$)'],
  ['Turbine / Compressor', '$w = h_1 - h_2$ (turb), $h_2 - h_1$ (comp)', 'Adiabatic, $\\Delta KE = \\Delta PE = 0$'],
  ['Throttling Valve', '$h_1 = h_2$ (isenthalpic)', 'Adiabatic, $w=0$, $\\Delta KE = 0$, irreversible'],
  ['Boiler / Condenser', '$q = h_2 - h_1$', 'No shaft work ($w=0$), constant pressure'],
])}
${key('<strong>2nd Law:</strong> Kelvin-Planck (PMM-2 impossible; heat engine needs sink). Clausius (heat cannot flow cold $\\to$ hot without work). <strong>Entropy:</strong> $dS \\ge \\frac{\\delta Q}{T}$ (equality for reversible). For isolated system, $\\Delta S_{\\text{univ}} \\ge 0$.')}
${trap('Carnot cycle has <strong>two reversible isothermal</strong> and <strong>two reversible adiabatic (isentropic)</strong> processes — never constant-pressure or constant-volume. Always convert °C to K ($+273$) before using $1 - T_L/T_H$.')}

<h3 data-sec="Pure Substances & Steam Properties">2. Pure Substances &amp; Steam Properties</h3>
${C('A pure substance has a fixed chemical composition throughout (e.g., water, steam, air). At the <strong>triple point of water</strong> ($T = 0.01^\\circ\\text{C} = 273.16\\,\\text{K}$, $P = 0.6117\\,\\text{kPa}$), solid, liquid, and vapour coexist in equilibrium. At the <strong>critical point</strong> ($T_c = 374.14^\\circ\\text{C}$, $P_c = 22.09\\,\\text{MPa}$), latent heat $h_{fg} = 0$.')}
${bento(
  span(4, F('Dryness Fraction', 'x = \\frac{m_g}{m_f + m_g}', '$0 \\le x \\le 1$ inside wet dome')),
  span(4, F('Wet Steam Enthalpy', 'h = h_f + x h_{fg}', '$h_{fg} = h_g - h_f$')),
  span(4, F('Superheated Enthalpy', 'h_{\\text{sup}} = h_g + C_p(T_{\\text{sup}} - T_{\\text{sat}})', 'Degree of superheat $= T_{\\text{sup}} - T_{\\text{sat}}$')),
)}
${key('Specific volume and entropy in the wet region follow the exact same linear rule: $v = v_f + x v_{fg}$ and $s = s_f + x s_{fg}$. Note: as pressure increases, $T_{\\text{sat}}$ increases while $h_{fg}$ decreases and vanishes at the critical point.')}

<h3 data-sec="Air-Standard Cycles & Otto vs Diesel">3. Air-Standard Cycles (Otto, Diesel, Dual, Brayton)</h3>
${C('<strong>Air-standard assumptions:</strong> working fluid is air (ideal gas) with constant $C_p, C_v$ ($\\gamma = 1.4$), closed cycle, no friction, heat added from an external source (no combustion/exhaust chemical change).')}
${bento(
  span(6, F('Otto Efficiency (CI=0, SI)', '\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma - 1}}', 'Compression ratio $r = V_1/V_2$')),
  span(6, F('Diesel Efficiency (CI)', '\\eta_{\\text{Diesel}} = 1 - \\frac{1}{r^{\\gamma - 1}}\\left[\\frac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}\\right]', 'Cut-off ratio $\\rho = V_3/V_2$')),
)}
${bento(
  span(6, F('Dual Cycle Efficiency', '\\eta_{\\text{Dual}} = 1 - \\frac{1}{r^{\\gamma - 1}}\\left[\\frac{\\alpha\\rho^\\gamma - 1}{(\\alpha - 1) + \\alpha\\gamma(\\rho - 1)}\\right]', 'Pressure ratio $\\alpha = P_3/P_2$')),
  span(6, F('Brayton (Joule) Cycle', '\\eta_{\\text{Brayton}} = 1 - \\frac{1}{r_p^{(\\gamma - 1)/\\gamma}}', 'Pressure ratio $r_p = P_2/P_1$')),
)}

<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
  <div>
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Otto vs Diesel P-V Diagram">
      <defs>
        <marker id="thm-pv-ax" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="320" height="220" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Otto vs Diesel (P-V Diagram)</text>
      <line x1="42" y1="188" x2="296" y2="188" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-pv-ax)"/>
      <line x1="42" y1="188" x2="42" y2="30" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-pv-ax)"/>
      <text x="30" y="38" font-size="11" font-weight="700" fill="#0f172a">P</text>
      <text x="292" y="204" font-size="11" font-weight="700" fill="#0f172a">V</text>
      <!-- Compression 1->2 -->
      <path d="M 245 168 Q 140 162 82 95" fill="none" stroke="#1e293b" stroke-width="2"/>
      <!-- Otto 2->3o->4o -->
      <line x1="82" y1="95" x2="82" y2="45" stroke="#2563eb" stroke-width="2"/>
      <path d="M 82 45 Q 145 128 245 142" fill="none" stroke="#2563eb" stroke-width="2"/>
      <!-- Diesel 2->3d->4d -->
      <line x1="82" y1="95" x2="148" y2="95" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
      <path d="M 148 95 Q 190 128 245 142" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
      <!-- Heat rejection 4->1 -->
      <line x1="245" y1="142" x2="245" y2="168" stroke="#1e293b" stroke-width="2"/>
      <text x="252" y="172" font-size="10" font-weight="700" fill="#0f172a">1</text>
      <text x="69" y="99" font-size="10" font-weight="700" fill="#0f172a">2</text>
      <text x="65" y="45" font-size="10" font-weight="700" fill="#2563eb">3o</text>
      <text x="148" y="88" font-size="10" font-weight="700" fill="#dc2626">3d</text>
      <text x="252" y="144" font-size="10" font-weight="700" fill="#0f172a">4</text>
      <line x1="175" y1="40" x2="200" y2="40" stroke="#2563eb" stroke-width="2"/>
      <text x="206" y="43" font-size="9" fill="#2563eb">Otto (V = const)</text>
      <line x1="175" y1="54" x2="200" y2="54" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="206" y="57" font-size="9" fill="#dc2626">Diesel (P = const)</text>
    </svg>
  </div>
  <div>
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Otto vs Diesel T-S Diagram">
      <defs>
        <marker id="thm-ts-ax" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#1e293b"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="320" height="220" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Otto vs Diesel (T-S Diagram)</text>
      <line x1="42" y1="188" x2="296" y2="188" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-ts-ax)"/>
      <line x1="42" y1="188" x2="42" y2="30" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-ts-ax)"/>
      <text x="30" y="38" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <text x="292" y="204" font-size="11" font-weight="700" fill="#0f172a">S</text>
      <!-- Isentropic 1->2 -->
      <line x1="88" y1="168" x2="88" y2="108" stroke="#1e293b" stroke-width="2"/>
      <!-- Otto 2->3o (steeper V=const) -->
      <path d="M 88 108 Q 140 78 218 46" fill="none" stroke="#2563eb" stroke-width="2"/>
      <!-- Diesel 2->3d (gentler P=const) -->
      <path d="M 88 108 Q 148 92 218 76" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
      <!-- Expansion 3->4 -->
      <line x1="218" y1="46" x2="218" y2="138" stroke="#2563eb" stroke-width="2"/>
      <line x1="218" y1="76" x2="218" y2="138" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- Heat rejection 4->1 -->
      <path d="M 88 168 Q 150 154 218 138" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="74" y="172" font-size="10" font-weight="700" fill="#0f172a">1</text>
      <text x="74" y="110" font-size="10" font-weight="700" fill="#0f172a">2</text>
      <text x="224" y="49" font-size="10" font-weight="700" fill="#2563eb">3o</text>
      <text x="224" y="79" font-size="10" font-weight="700" fill="#dc2626">3d</text>
      <text x="224" y="142" font-size="10" font-weight="700" fill="#0f172a">4</text>
      <text x="155" y="174" text-anchor="middle" font-size="9" fill="#475569">Slope (V=const) &gt; Slope (P=const)</text>
    </svg>
  </div>
</div>

${T(['Condition', 'Efficiency Ranking', 'Exam Note'], [
  ['Same compression ratio $r$ &amp; heat input', '$\\eta_{\\text{Otto}} > \\eta_{\\text{Dual}} > \\eta_{\\text{Diesel}}$', 'Most frequent SSC comparison'],
  ['Same peak $P_{\\max}$ &amp; heat input', '$\\eta_{\\text{Diesel}} > \\eta_{\\text{Dual}} > \\eta_{\\text{Otto}}$', 'Diesel allows higher $r$ in practice'],
  ['Same $T_{\\max}$ &amp; $T_{\\min}$ (all ideal)', 'Carnot is highest possible', 'Independent of working fluid'],
])}

<h3 data-sec="IC Engines">4. Internal Combustion (IC) Engines</h3>
${C('<strong>Spark Ignition (SI / Petrol):</strong> operates on Otto cycle, $r = 6\\text{–}10$, carburettor/MPFI, spark plug ignition. <strong>Compression Ignition (CI / Diesel):</strong> operates on Diesel/Dual cycle, $r = 14\\text{–}22$, fuel injector, self-ignition by hot compressed air. 2-stroke gives 1 power stroke per rev; 4-stroke gives 1 power stroke per 2 revs.')}
${bento(
  span(4, F('Indicated Power', 'IP = \\frac{p_m L A n K}{60}', '$n = N$ (2-S), $N/2$ (4-S)')),
  span(4, F('Mechanical Efficiency', '\\eta_m = \\frac{BP}{IP}', '$FP = IP - BP$')),
  span(4, F('Volumetric Efficiency', '\\eta_v = \\frac{\\dot{m}_a}{\\rho_a V_s (n/60)}', 'Typically 75–90%')),
)}
${trap('A <strong>supercharger</strong> is driven by the engine crankshaft, whereas a <strong>turbocharger</strong> is driven by exhaust gas energy. Detonation (knocking) occurs in SI engines near the end of combustion; in CI engines, diesel knock occurs at the start of combustion due to long ignition delay.')}

<h3 data-sec="Rankine Cycle & Power Plants">5. Rankine Cycle &amp; Steam Turbines</h3>
${C('The ideal <strong>Rankine cycle</strong> consists of: (1$\\to$2) isentropic pumping in pump, (2$\\to$3) constant-pressure heat addition in boiler, (3$\\to$4) isentropic expansion in turbine, and (4$\\to$1) constant-pressure heat rejection in condenser.')}
<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rankine Cycle T-S Diagram" style="width:100%;max-width:640px;display:block;margin:8px auto;">
  <defs>
    <marker id="thm-rk-ax" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="205" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="320" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Simple Rankine Cycle (T-S Diagram)</text>
  <line x1="60" y1="176" x2="585" y2="176" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-rk-ax)"/>
  <line x1="60" y1="176" x2="60" y2="30" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-rk-ax)"/>
  <text x="46" y="38" font-size="11" font-weight="700" fill="#0f172a">T</text>
  <text x="580" y="193" font-size="11" font-weight="700" fill="#0f172a">S</text>
  <!-- Vapor dome -->
  <path d="M 145 162 Q 250 38 335 42 Q 420 42 475 162" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="335" y="36" text-anchor="middle" font-size="9" fill="#64748b">Critical Point</text>
  <!-- Cycle 1-2-3-4 -->
  <line x1="175" y1="146" x2="175" y2="132" stroke="#16a34a" stroke-width="2.2"/>
  <path d="M 175 132 L 222 76 L 412 76" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="412" y1="76" x2="412" y2="146" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="412" y1="146" x2="175" y2="146" stroke="#475569" stroke-width="2.2"/>
  <text x="163" y="152" font-size="10" font-weight="700" fill="#0f172a">1</text>
  <text x="163" y="132" font-size="10" font-weight="700" fill="#0f172a">2</text>
  <text x="420" y="76" font-size="10" font-weight="700" fill="#0f172a">3</text>
  <text x="420" y="152" font-size="10" font-weight="700" fill="#0f172a">4</text>
  <text x="315" y="68" text-anchor="middle" font-size="10" fill="#dc2626">Boiler (Q in, P = const)</text>
  <text x="478" y="114" font-size="10" fill="#2563eb">Turbine (W out)</text>
  <text x="295" y="162" text-anchor="middle" font-size="10" fill="#475569">Condenser (Q out, P = const)</text>
  <text x="118" y="142" font-size="10" fill="#16a34a">Pump (W in)</text>
</svg>
${bento(
  span(4, F('Rankine Efficiency', '\\eta = \\frac{w_T - w_P}{q_{\\text{in}}} = \\frac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}', 'Back work ratio $= w_P / w_T$')),
  span(4, F('Pump Work', 'w_P = v_1 (P_2 - P_1)', 'Incompressible liquid approximation')),
  span(4, F('Stage Efficiency', '\\eta_{\\text{stage}} = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}', 'Actual / Isentropic enthalpy drop')),
)}
${key('<strong>Increasing $\\eta_{\\text{Rankine}}$:</strong> lower condenser pressure, superheat steam at turbine inlet, increase boiler pressure, use <strong>reheating</strong> (raises dryness fraction) and <strong>regeneration</strong> (raises mean temperature of heat addition).')}

<h3 data-sec="Refrigeration & VCR Cycle">6. Refrigeration &amp; Air Conditioning (VCR)</h3>
${C('<strong>1 Ton of Refrigeration (TR)</strong> $= 3.5\\,\\text{kW} = 210\\,\\text{kJ/min}$ (latent heat to melt 1 short ton of ice in 24 h). Desired refrigerant properties: <strong>high latent heat</strong>, <strong>low boiling point</strong> (below evaporator temp), <strong>low freezing point</strong>, non-toxic, non-flammable, and high critical temperature.')}
<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VCR Cycle P-h Diagram" style="width:100%;max-width:640px;display:block;margin:8px auto;">
  <defs>
    <marker id="thm-vcr-ax" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="205" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="320" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Vapour Compression Refrigeration (P-h Diagram)</text>
  <line x1="60" y1="176" x2="585" y2="176" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-vcr-ax)"/>
  <line x1="60" y1="176" x2="60" y2="30" stroke="#1e293b" stroke-width="1.5" marker-end="url(#thm-vcr-ax)"/>
  <text x="46" y="38" font-size="11" font-weight="700" fill="#0f172a">P</text>
  <text x="580" y="193" font-size="11" font-weight="700" fill="#0f172a">h</text>
  <!-- Vapor dome -->
  <path d="M 145 164 Q 235 44 315 44 Q 395 44 455 164" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
  <!-- VCR cycle 1-2-3-4 -->
  <line x1="205" y1="74" x2="205" y2="144" stroke="#7c3aed" stroke-width="2.2"/>
  <line x1="205" y1="144" x2="438" y2="144" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 438 144 Q 468 106 492 74" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="492" y1="74" x2="205" y2="74" stroke="#16a34a" stroke-width="2.2"/>
  <text x="444" y="156" font-size="10" font-weight="700" fill="#0f172a">1</text>
  <text x="499" y="76" font-size="10" font-weight="700" fill="#0f172a">2</text>
  <text x="192" y="72" font-size="10" font-weight="700" fill="#0f172a">3</text>
  <text x="192" y="156" font-size="10" font-weight="700" fill="#0f172a">4</text>
  <text x="348" y="65" text-anchor="middle" font-size="10" fill="#16a34a">Condenser (Q out, P = const)</text>
  <text x="320" y="160" text-anchor="middle" font-size="10" fill="#2563eb">Evaporator (RE = h1 - h4)</text>
  <text x="148" y="112" text-anchor="middle" font-size="9" fill="#7c3aed">Throttling</text>
  <text x="148" y="124" text-anchor="middle" font-size="9" fill="#7c3aed">(h3 = h4)</text>
  <text x="515" y="112" font-size="9" fill="#dc2626">Compressor</text>
  <text x="515" y="124" font-size="9" fill="#dc2626">(s1 = s2)</text>
</svg>
${bento(
  span(4, F('VCR COP', '\\text{COP} = \\frac{h_1 - h_4}{h_2 - h_1}', 'Refrig. effect / Comp. work')),
  span(4, F('Carnot COP (Refrig.)', '\\text{COP}_R = \\frac{T_L}{T_H - T_L}', 'Always $T$ in Kelvin')),
  span(4, F('Heat Pump Relation', '\\text{COP}_{HP} = \\text{COP}_R + 1', 'So $\\text{COP}_{HP} = \\frac{T_H}{T_H - T_L}$')),
)}

<h3 data-sec="Boilers & Nozzles">7. Steam Boilers &amp; Nozzles</h3>
${T(['Feature', 'Fire-Tube Boiler', 'Water-Tube Boiler'], [
  ['Inside the tubes', 'Hot flue gases', 'Water / Steam'],
  ['Operating pressure', 'Low (up to ~25 bar)', 'High (up to 100+ bar)'],
  ['Examples (SSC favorites)', 'Cochran, Lancashire, Cornish, Locomotive', 'Babcock &amp; Wilcox, Stirling, La-Mont, Benson'],
])}
${C('<strong>Boiler Mountings</strong> (mandatory for safety): safety valve, water level indicator, pressure gauge, fusible plug, steam stop valve, feed check valve, blow-off cock. <strong>Boiler Accessories</strong> (improve efficiency): <strong>air preheater</strong> (heat exchanger preheating air using flue gases), <strong>economiser</strong> (preheats feed water), <strong>superheater</strong>.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Carnot Efficiency (SSC JE 2024)', 'A Carnot engine operates between $27^\\circ\\text{C}$ and $327^\\circ\\text{C}$. Find its thermal efficiency.', 'Convert to Kelvin: $T_L = 300\\,\\text{K}$, $T_H = 600\\,\\text{K}$.<br>$\\eta = 1 - \\frac{T_L}{T_H} = 1 - \\frac{300}{600} = 0.50 = \\mathbf{50\\%}$.')}
${ex('2. Otto Cycle Efficiency', 'An air-standard Otto cycle has a compression ratio $r = 8$ and $\\gamma = 1.4$. Find $\\eta_{\\text{Otto}}$ (given $8^{0.4} \\approx 2.3$).', '$\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma - 1}} = 1 - \\frac{1}{8^{0.4}} = 1 - \\frac{1}{2.3} \\approx \\mathbf{56.5\\%}$.')}
${ex('3. COP of Heat Pump vs Refrigerator', 'A Carnot refrigerator has $\\text{COP}_R = 4$. If operated as a heat pump between the same temperatures, find $\\text{COP}_{HP}$.', '$\\text{COP}_{HP} = \\text{COP}_R + 1 = 4 + 1 = \\mathbf{5}$.')}
${ex('4. Steam Enthalpy Calculation', 'Steam at a given pressure has $h_f = 500\\,\\text{kJ/kg}$, $h_{fg} = 2000\\,\\text{kJ/kg}$, and dryness fraction $x = 0.85$. Find its enthalpy.', '$h = h_f + x h_{fg} = 500 + 0.85(2000) = 500 + 1700 = \\mathbf{2200\\,\\text{kJ/kg}}$.')}
${ex('5. Boiler Classification & Refrigerant Check', 'Identify the incorrect statement: (a) An air preheater is a heat exchanger. (b) Throttling is isenthalpic. (c) A refrigerant should have a high boiling point. (d) Cochran is a fire-tube boiler.', '<strong>(c) is incorrect.</strong> A refrigerant must have a <em>low</em> boiling point (lower than evaporator temperature), high latent heat, and low freezing point.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC JE ME Thermal Quick Check', [
  'Convert °C to Kelvin ($+273$) in every Carnot $\\eta$ and $\\text{COP}$ problem.',
  'Carnot cycle = 2 isothermal + 2 reversible adiabatic (isentropic) processes.',
  'Throttling = $h_1 = h_2$ (isenthalpic, irreversible); nozzle = adiabatic, $w = 0$.',
  'Same $r$: $\\eta_{\\text{Otto}} > \\eta_{\\text{Dual}} > \\eta_{\\text{Diesel}}$; same $P_{\\max}$: order reverses.',
  '1 TR $= 3.5\\,\\text{kW} = 210\\,\\text{kJ/min}$; $\\text{COP}_{HP} = \\text{COP}_R + 1$.',
  'Refrigerant: low boiling point, low freezing point, high latent heat.',
  'Air preheater &amp; economiser are accessories; safety valve &amp; fusible plug are mountings.',
])}
{{CTA}}`
