import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision for Laws of Thermodynamics, Carnot/Otto/Diesel cycles, Entropy, Thermodynamic Potentials (U, H, F, G), Maxwell Relations, Joule–Thomson effect, Clausius–Clapeyron, and Phase Transitions.',
  refs: ['Sears & Salinger, Thermodynamics, Kinetic Theory & Statistical Thermodynamics', 'Garg, Bansal & Ghosh, Thermal Physics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: '0th/1st/2nd/3rd laws, quasistatic & cyclic processes, Carnot/Otto/Diesel engines, entropy & universe entropy change, thermodynamic potentials (U, H, F, G), Maxwell relations, TdS equations, Joule–Thomson effect, Clausius–Clapeyron equation, 1st & 2nd order phase transitions',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '46 total (17 MCQ, 14 MSQ, 15 NAT)'],
  ['Top Subtopics', 'Laws (17) · 2nd Law & Entropy (15)'],
  ['Potentials & Phase', 'Potentials (7) · Phase Trans. (7)'],
  ['Core Traps', 'Sign of W & Q · Reversible vs Irreversible ΔS · MSQ order of transition'],
])}

${MAP('Big-Picture Concept Map — Thermodynamics', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jtd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="142" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="79" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">0th &amp; 1st Laws</text>
  <text x="79" y="54" text-anchor="middle" font-size="9.5" fill="#334155">T, U, dQ = dU + PdV</text>

  <rect x="182" y="18" width="142" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="253" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2nd &amp; 3rd Laws</text>
  <text x="253" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Carnot, Otto, Diesel, S</text>

  <rect x="356" y="18" width="142" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="427" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Potentials &amp; Maxwell</text>
  <text x="427" y="54" text-anchor="middle" font-size="9.5" fill="#334155">U, H, F, G · TdS · J-T</text>

  <rect x="530" y="18" width="142" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="601" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Phase Transitions</text>
  <text x="601" y="54" text-anchor="middle" font-size="9.5" fill="#334155">Clausius-Clapeyron, 1st/2nd</text>

  <line x1="150" y1="44" x2="180" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jtd-arr)"/>
  <line x1="324" y1="44" x2="354" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jtd-arr)"/>
  <line x1="498" y1="44" x2="528" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jtd-arr)"/>

  <rect x="44" y="96" width="180" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="134" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Processes &amp; Work</text>
  <text x="134" y="129" text-anchor="middle" font-size="9" fill="#475569">Isobaric, Isothermal, Adiabatic</text>

  <rect x="250" y="96" width="180" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Exact Differentials</text>
  <text x="340" y="129" text-anchor="middle" font-size="9" fill="#475569">Cyclic rule, β, κ, Cp − Cv</text>

  <rect x="456" y="96" width="180" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="546" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Stability &amp; Equilibrium</text>
  <text x="546" y="129" text-anchor="middle" font-size="9" fill="#475569">ΔS_univ ≥ 0, ΔG_T,P ≤ 0</text>

  <line x1="79" y1="70" x2="115" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="253" y1="70" x2="315" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="427" y1="70" x2="365" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="427" y1="70" x2="515" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="601" y1="70" x2="565" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
</svg>`, 'High-weightage JAM PH roadmap: 70% of questions come from Laws/Processes and 2nd Law/Entropy.')}

<h3 data-sec="Zeroth & First Laws of Thermodynamics">1. Zeroth &amp; First Laws of Thermodynamics</h3>
${C('The <b>Zeroth Law</b> establishes temperature $T$ as a state function via transitivity of thermal equilibrium: if $A$ is in thermal equilibrium with $B$, and $B$ with $C$, then $A$ is in thermal equilibrium with $C$. The <b>First Law</b> is conservation of energy applied to thermodynamic systems: heat supplied increases internal energy and does work on the surroundings.')}

${bento(
  span(6, F('First Law (differential)', '$dQ = dU + dW = dU + P\\,dV$', 'Quasistatic work done BY gas is $P\\,dV$')),
  span(6, F('Internal Energy (ideal gas)', '$dU = nC_V\\,dT$', 'Depends only on $T$; independent of $V, P$')),
  span(6, F('Mayer’s Relation', '$C_P - C_V = R$', 'Per mole of ideal gas; $\\gamma = C_P / C_V$')),
  span(6, F('General $C_P - C_V$', '$C_P - C_V = T\\left(\\frac{\\partial P}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_P = \\frac{TV\\beta^2}{\\kappa_T}$', 'Valid for any substance (real or ideal)')),
)}

${T(
  ['Process', 'Condition', 'Work $W$ (1 mol ideal gas)', 'Heat $Q$ &amp; $\\Delta U$', 'Slope $dP/dV$'],
  [
    ['<b>Isobaric</b>', '$P = \\text{const}$', '$P(V_f - V_i) = R(T_f - T_i)$', '$Q = C_P\\Delta T,\\; \\Delta U = C_V\\Delta T$', '$0$'],
    ['<b>Isochoric</b>', '$V = \\text{const}$', '$0$', '$Q = \\Delta U = C_V\\Delta T$', '$\\infty$'],
    ['<b>Isothermal</b>', '$T = \\text{const}$', '$RT\\ln(V_f/V_i) = RT\\ln(P_i/P_f)$', '$\\Delta U = 0,\\; Q = W$', '$-P/V$'],
    ['<b>Adiabatic (rev.)</b>', '$PV^\\gamma = \\text{const}$', '$\\frac{P_iV_i - P_fV_f}{\\gamma - 1} = \\frac{R(T_i - T_f)}{\\gamma - 1}$', '$Q = 0,\\; \\Delta U = -W$', '$-\\gamma P/V$'],
    ['<b>Polytropic</b>', '$PV^n = \\text{const}$', '$\\frac{P_iV_i - P_fV_f}{n - 1}$', '$C = C_V + \\frac{R}{1 - n}$', '$-n P/V$'],
  ]
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 540 190" width="100%" style="max-width:520px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jtd-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="160" x2="490" y2="160" stroke="#1e293b" stroke-width="1.6" marker-end="url(#jtd-ax)"/>
  <line x1="60" y1="160" x2="60" y2="20" stroke="#1e293b" stroke-width="1.6" marker-end="url(#jtd-ax)"/>
  <text x="498" y="164" font-size="11" font-weight="700" fill="#1e293b">V</text>
  <text x="46" y="22" font-size="11" font-weight="700" fill="#1e293b">P</text>
  <!-- Starting point A -->
  <circle cx="150" cy="60" r="4" fill="#0f172a"/>
  <text x="136" y="54" font-size="10" font-weight="700" fill="#0f172a">A (P₀, V₀)</text>
  <!-- Isobaric -->
  <line x1="150" y1="60" x2="360" y2="60" stroke="#2563eb" stroke-width="2"/>
  <text x="368" y="64" font-size="10" font-weight="600" fill="#2563eb">Isobaric (P = const)</text>
  <!-- Isochoric -->
  <line x1="150" y1="60" x2="150" y2="145" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="156" y="142" font-size="10" font-weight="600" fill="#475569">Isochoric (V = const)</text>
  <!-- Isothermal -->
  <path d="M 150 60 Q 230 98 360 112" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="368" y="114" font-size="10" font-weight="600" fill="#16a34a">Isothermal (PV = const)</text>
  <!-- Adiabatic -->
  <path d="M 150 60 Q 212 115 340 144" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="348" y="146" font-size="10" font-weight="600" fill="#dc2626">Adiabatic (PVᵞ = const)</text>
  <!-- Note -->
  <text x="275" y="180" text-anchor="middle" font-size="9.5" fill="#475569">Slope magnitude at A: |dP/dV| adiabatic = γ × |dP/dV| isothermal (since γ &gt; 1)</text>
</svg>
</div>

${NCERT('Work $W$ and heat $Q$ are path functions (inexact differentials $\\delta W, \\delta Q$); internal energy $U$, temperature $T$, and entropy $S$ are state functions (exact differentials $dU, dT, dS$).')}
${key('For a composite system of two ideal gases separated by a diathermic wall with fixed total volume and total energy $U = U_1 + U_2$, equilibrium sets $T_1 = T_2 = T$, giving $T = \\dfrac{U}{n_1 C_{V1} + n_2 C_{V2}}$.')}
${trap('In an adiabatic <b>free expansion</b> into vacuum, $Q = 0$ and $W = 0 \\implies \\Delta U = 0$ (constant $T$ for ideal gas), so $PV^\\gamma = \\text{const}$ does <b>not</b> hold because the process is irreversible and $P_{\\text{ext}} = 0$.')}

<h3 data-sec="Second Law, Heat Engines & Cycles">2. Second Law, Heat Engines &amp; Cycles</h3>
${C('The <b>Kelvin–Planck statement</b> forbids any cyclic device that converts heat from a single reservoir entirely into work ($\\eta < 1$). The <b>Clausius statement</b> forbids spontaneous heat flow from a colder body to a hotter body without external work. Both statements are logically equivalent.')}

${bento(
  span(4, F('Engine Efficiency', '$\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}$', 'For any heat engine')),
  span(4, F('Carnot Efficiency', '$\\eta_C = 1 - \\frac{T_C}{T_H}$', 'Max possible between $T_H, T_C$')),
  span(4, F('Refrigerator COP', '$\\beta_R = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C}$', 'Heat pump: $\\beta_P = \\beta_R + 1$')),
  span(6, F('Otto Cycle Efficiency', '$\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma - 1}}$', 'Compression ratio $r = V_1/V_2$')),
  span(6, F('Diesel Cycle Efficiency', '$\\eta_{\\text{Diesel}} = 1 - \\frac{1}{r^{\\gamma - 1}}\\left[\\frac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}\\right]$', 'Cut-off ratio $\\rho = V_3/V_2 > 1$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 185" width="100%" style="max-width:620px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jtd-c2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left: Carnot P-V -->
  <text x="155" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Carnot Cycle (P–V Plane)</text>
  <line x1="40" y1="155" x2="275" y2="155" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c2)"/>
  <line x1="40" y1="155" x2="40" y2="30" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c2)"/>
  <text x="280" y="159" font-size="10" font-weight="700" fill="#1e293b">V</text>
  <text x="28" y="34" font-size="10" font-weight="700" fill="#1e293b">P</text>
  <path d="M 80 48 Q 130 68 180 76 Q 210 110 235 128 Q 160 120 115 104 Q 95 80 80 48 Z" fill="#dbeafe" fill-opacity="0.55" stroke="none"/>
  <path d="M 80 48 Q 130 68 180 76" fill="none" stroke="#dc2626" stroke-width="2"/>
  <path d="M 180 76 Q 210 110 235 128" fill="none" stroke="#475569" stroke-width="1.8"/>
  <path d="M 235 128 Q 160 120 115 104" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 115 104 Q 95 80 80 48" fill="none" stroke="#475569" stroke-width="1.8"/>
  <circle cx="80" cy="48" r="3" fill="#0f172a"/><text x="68" y="46" font-size="9.5" font-weight="700">A</text>
  <circle cx="180" cy="76" r="3" fill="#0f172a"/><text x="186" y="74" font-size="9.5" font-weight="700">B</text>
  <circle cx="235" cy="128" r="3" fill="#0f172a"/><text x="241" y="132" font-size="9.5" font-weight="700">C</text>
  <circle cx="115" cy="104" r="3" fill="#0f172a"/><text x="102" y="112" font-size="9.5" font-weight="700">D</text>
  <text x="132" y="54" font-size="9" fill="#dc2626" font-weight="600">T₁ (Q_H in)</text>
  <text x="172" y="135" font-size="9" fill="#2563eb" font-weight="600">T₂ (Q_C out)</text>
  <text x="155" y="172" text-anchor="middle" font-size="9" fill="#475569">Area enclosed = Net work W</text>

  <!-- Right: Carnot T-S -->
  <text x="475" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Carnot Cycle (T–S Plane)</text>
  <line x1="360" y1="155" x2="595" y2="155" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c2)"/>
  <line x1="360" y1="155" x2="360" y2="30" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c2)"/>
  <text x="600" y="159" font-size="10" font-weight="700" fill="#1e293b">S</text>
  <text x="348" y="34" font-size="10" font-weight="700" fill="#1e293b">T</text>
  <rect x="415" y="50" width="130" height="72" fill="#dcfce7" fill-opacity="0.65" stroke="#16a34a" stroke-width="1.8"/>
  <text x="405" y="48" font-size="9.5" font-weight="700">A</text>
  <text x="550" y="48" font-size="9.5" font-weight="700">B</text>
  <text x="550" y="130" font-size="9.5" font-weight="700">C</text>
  <text x="405" y="130" font-size="9.5" font-weight="700">D</text>
  <text x="380" y="54" font-size="9" fill="#dc2626" font-weight="600">T₁</text>
  <text x="380" y="125" font-size="9" fill="#2563eb" font-weight="600">T₂</text>
  <text x="415" y="168" font-size="9" fill="#475569">S₁</text>
  <text x="542" y="168" font-size="9" fill="#475569">S₂</text>
  <text x="480" y="90" text-anchor="middle" font-size="9.5" font-weight="600" fill="#14532d">W = (T₁−T₂)(S₂−S₁)</text>
</svg>
</div>

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 175" width="100%" style="max-width:620px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jtd-c3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left: Otto -->
  <text x="155" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Otto Cycle (2 Isochoric + 2 Adiabatic)</text>
  <line x1="40" y1="145" x2="275" y2="145" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c3)"/>
  <line x1="40" y1="145" x2="40" y2="28" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c3)"/>
  <text x="280" y="149" font-size="10" font-weight="700">V</text>
  <text x="28" y="32" font-size="10" font-weight="700">P</text>
  <path d="M 90 95 L 90 42 Q 160 72 225 96 L 225 126 Q 150 118 90 95 Z" fill="#fef3c7" fill-opacity="0.6" stroke="none"/>
  <line x1="90" y1="95" x2="90" y2="42" stroke="#dc2626" stroke-width="2"/>
  <path d="M 90 42 Q 160 72 225 96" fill="none" stroke="#475569" stroke-width="1.8"/>
  <line x1="225" y1="96" x2="225" y2="126" stroke="#2563eb" stroke-width="2"/>
  <path d="M 225 126 Q 150 118 90 95" fill="none" stroke="#475569" stroke-width="1.8"/>
  <text x="74" y="42" font-size="9" font-weight="700">2</text>
  <text x="230" y="96" font-size="9" font-weight="700">3</text>
  <text x="230" y="130" font-size="9" font-weight="700">4</text>
  <text x="74" y="98" font-size="9" font-weight="700">1</text>
  <text x="155" y="164" text-anchor="middle" font-size="9" fill="#475569">Q_in at V = V₁ (1→2) · Q_out at V = V₂ (3→4)</text>

  <!-- Right: Diesel -->
  <text x="475" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Diesel Cycle (1 Isobaric + 1 Isochoric + 2 Adiab.)</text>
  <line x1="360" y1="145" x2="595" y2="145" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c3)"/>
  <line x1="360" y1="145" x2="360" y2="28" stroke="#1e293b" stroke-width="1.4" marker-end="url(#jtd-c3)"/>
  <text x="600" y="149" font-size="10" font-weight="700">V</text>
  <text x="348" y="32" font-size="10" font-weight="700">P</text>
  <path d="M 410 52 L 470 52 Q 520 82 545 100 L 545 128 Q 470 116 410 92 Z" fill="#fce7f3" fill-opacity="0.55" stroke="none"/>
  <line x1="410" y1="52" x2="470" y2="52" stroke="#dc2626" stroke-width="2"/>
  <path d="M 470 52 Q 520 82 545 100" fill="none" stroke="#475569" stroke-width="1.8"/>
  <line x1="545" y1="100" x2="545" y2="128" stroke="#2563eb" stroke-width="2"/>
  <path d="M 545 128 Q 470 116 410 92" fill="none" stroke="#475569" stroke-width="1.8"/>
  <path d="M 410 92 L 410 52" fill="none" stroke="#475569" stroke-width="1.8"/>
  <text x="398" y="54" font-size="9" font-weight="700">2</text>
  <text x="472" y="46" font-size="9" font-weight="700">3</text>
  <text x="550" y="102" font-size="9" font-weight="700">4</text>
  <text x="550" y="132" font-size="9" font-weight="700">1</text>
  <text x="475" y="164" text-anchor="middle" font-size="9" fill="#475569">For same compression ratio r: η_Otto &gt; η_Diesel</text>
</svg>
</div>

<h3 data-sec="Entropy & Third Law of Thermodynamics">3. Entropy &amp; Third Law of Thermodynamics</h3>
${C('Clausius’ inequality states $\\oint \\frac{\\delta Q}{T} \\le 0$, with equality if and only if the cycle is reversible. This defines entropy $S$ as a state function via $dS = \\frac{\\delta Q_{\\text{rev}}}{T}$.')}

${bento(
  span(6, F('Ideal Gas $\\Delta S$ ($T, V$)', '$\\Delta S = nC_V\\ln\\frac{T_f}{T_i} + nR\\ln\\frac{V_f}{V_i}$', 'Exact for any process (rev. or irrev.)')),
  span(6, F('Ideal Gas $\\Delta S$ ($T, P$)', '$\\Delta S = nC_P\\ln\\frac{T_f}{T_i} - nR\\ln\\frac{P_f}{P_i}$', 'Use when $T, P$ endpoints are given')),
  span(6, F('Finite Body + Reservoir', '$\\Delta S_{\\text{univ}} = C\\ln\\frac{T_R}{T_i} + C\\frac{T_i - T_R}{T_R} > 0$', 'Always positive for $T_i \\ne T_R$')),
  span(6, F('Third Law (Nernst)', '$\\lim_{T \\to 0} S(T) = 0$ (perfect crystal)', 'Implies $C_P, C_V, \\beta \\to 0$ as $T \\to 0$')),
)}

${key('Entropy is a <b>state function</b>: to compute $\\Delta S$ for an irreversible process (like free expansion or heating by contact with a reservoir), always connect the same initial and final equilibrium states with a convenient <b>reversible</b> path.')}

<h3 data-sec="Thermodynamic Potentials & Maxwell Relations">4. Thermodynamic Potentials &amp; Maxwell Relations</h3>
${C('Thermodynamic potentials are Legendre transforms of $U(S, V)$ that make equilibrium conditions simple under natural experimental constraints (constant $T, V$ or constant $T, P$).')}

${bento(
  span(6, F('Internal Energy $U(S, V)$', '$dU = T\\,dS - P\\,dV$', '$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$')),
  span(6, F('Enthalpy $H(S, P) = U + PV$', '$dH = T\\,dS + V\\,dP$', '$\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$')),
  span(6, F('Helmholtz $F(T, V) = U - TS$', '$dF = -S\\,dT - P\\,dV$', '$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$')),
  span(6, F('Gibbs $G(T, P) = H - TS$', '$dG = -S\\,dT + V\\,dP$', '$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 420 190" width="100%" style="max-width:400px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Born/Maxwell Square -->
  <rect x="120" y="38" width="180" height="114" rx="4" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
  <!-- Corner variables -->
  <circle cx="120" cy="38" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="120" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">V</text>
  <circle cx="300" cy="38" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="300" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">T</text>
  <circle cx="120" cy="152" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="120" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">S</text>
  <circle cx="300" cy="152" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="300" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">P</text>
  <!-- Edge potentials -->
  <text x="210" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">F (T, V)</text>
  <text x="210" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">H (S, P)</text>
  <text x="84" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">U (S, V)</text>
  <text x="336" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">G (T, P)</text>
  <!-- Diagonal arrows (V->P, S->T) -->
  <line x1="134" y1="48" x2="286" y2="142" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="134" y1="142" x2="286" y2="48" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="210" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">V → P (−)</text>
  <text x="210" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#16a34a">S → T (+)</text>
</svg>
</div>

${bento(
  span(6, F('Volume dep. of $C_V$', '$\\left(\\frac{\\partial C_V}{\\partial V}\\right)_T = T\\left(\\frac{\\partial^2 P}{\\partial T^2}\\right)_V$', 'Zero for ideal &amp; van der Waals gas!')),
  span(6, F('Pressure dep. of $C_P$', '$\\left(\\frac{\\partial C_P}{\\partial P}\\right)_T = -T\\left(\\frac{\\partial^2 V}{\\partial T^2}\\right)_P$', 'Directly from 4th Maxwell relation')),
  span(6, F('First $TdS$ equation', '$T\\,dS = C_V\\,dT + T\\left(\\frac{\\partial P}{\\partial T}\\right)_V dV$', 'Variables $(T, V)$')),
  span(6, F('Second $TdS$ equation', '$T\\,dS = C_P\\,dT - T\\left(\\frac{\\partial V}{\\partial T}\\right)_P dP$', 'Variables $(T, P)$')),
)}

<h3 data-sec="Joule–Thomson Effect & Real Gases">5. Joule–Thomson Effect &amp; Real Gases</h3>
${C('In a steady adiabatic throttling (porous plug) expansion, <b>enthalpy $H$ is conserved</b> ($dH = 0$). The temperature change with pressure is measured by the Joule–Thomson coefficient $\\mu_{JT}$.')}

${bento(
  span(6, F('Joule–Thomson Coefficient', '$\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H = \\frac{1}{C_P}\\left[T\\left(\\frac{\\partial V}{\\partial T}\\right)_P - V\\right]$', '$\\mu_{JT} > 0$: cooling · $\\mu_{JT} < 0$: heating')),
  span(6, F('Inversion Temp. (vdW gas)', '$T_i = \\frac{2a}{Rb}$', 'Ideal gas: $\\mu_{JT} = 0$ identically')),
)}

${trap('In Joule–Thomson throttling, $P$ <b>decreases</b> ($dP < 0$). Therefore, <b>cooling</b> ($dT < 0$) corresponds to <b>positive</b> $\\mu_{JT} > 0$!')}

<h3 data-sec="Phase Transitions & Clausius–Clapeyron">6. Phase Transitions &amp; Clausius–Clapeyron</h3>
${C('By Ehrenfest’s classification, the order of a phase transition is the order of the <b>lowest derivative of the Gibbs free energy $G(T, P)$</b> that shows a discontinuity at $T_c$.')}

${T(
  ['Property', '1st-Order Transition (e.g., melting, boiling)', '2nd-Order Transition (e.g., superfluid He, superconductor)'],
  [
    ['$G(T, P)$ / $g(T, P)$', 'Continuous across $T_c$', 'Continuous across $T_c$'],
    ['$S = -(\\partial G/\\partial T)_P$', '<b>Discontinuous</b> ($L = T_c\\Delta S \\ne 0$)', 'Continuous ($L = 0$)'],
    ['$V = (\\partial G/\\partial P)_T$', '<b>Discontinuous</b> ($\\Delta V \\ne 0$)', 'Continuous ($\\Delta V = 0$)'],
    ['$C_P = T(\\partial S/\\partial T)_P$', 'Diverges ($\\delta$-function spike at $T_c$)', '<b>Finite jump</b> or $\\lambda$-divergence'],
    ['Coexistence slope $dP/dT$', '<b>Clausius–Clapeyron:</b> $\\frac{L}{T(V_2 - V_1)}$', '<b>Ehrenfest:</b> $\\frac{\\Delta C_P}{TV\\Delta\\beta} = \\frac{\\Delta\\beta}{\\Delta\\kappa_T}$'],
  ]
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 165" width="100%" style="max-width:620px" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Panel 1: g vs T -->
  <text x="80" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">g(T) — 1st Order</text>
  <line x1="20" y1="130" x2="145" y2="130" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="20" y1="130" x2="20" y2="28" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M 28 45 L 82 78 L 138 122" fill="none" stroke="#2563eb" stroke-width="2"/>
  <line x1="82" y1="32" x2="82" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="82" y="144" text-anchor="middle" font-size="9" fill="#475569">T_c (kink)</text>

  <!-- Panel 2: s vs T -->
  <text x="240" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">s(T) — 1st Order</text>
  <line x1="180" y1="130" x2="305" y2="130" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="180" y1="130" x2="180" y2="28" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M 188 108 Q 215 102 242 96" fill="none" stroke="#dc2626" stroke-width="2"/>
  <line x1="242" y1="96" x2="242" y2="56" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
  <path d="M 242 56 Q 270 46 298 40" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="242" y="144" text-anchor="middle" font-size="9" fill="#475569">T_c (jump Δs)</text>

  <!-- Panel 3: C_p vs T (2nd order) -->
  <text x="400" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Cₚ(T) — 2nd Order</text>
  <line x1="340" y1="130" x2="465" y2="130" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="340" y1="130" x2="340" y2="28" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M 348 112 Q 380 95 402 52 L 402 88 Q 430 84 458 76" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="402" y="144" text-anchor="middle" font-size="9" fill="#475569">T_c (finite jump)</text>

  <!-- Panel 4: P-T Diagram -->
  <text x="560" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">P–T Phase Diagram</text>
  <line x1="500" y1="130" x2="625" y2="130" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="500" y1="130" x2="500" y2="28" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M 508 124 Q 530 105 548 86" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <path d="M 548 86 Q 554 58 558 36" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <path d="M 548 86 Q 585 74 612 48" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="548" cy="86" r="3" fill="#0f172a"/>
  <circle cx="612" cy="48" r="3" fill="#dc2626"/>
  <text x="524" y="64" font-size="8.5" font-weight="700" fill="#1e3a8a">Solid</text>
  <text x="572" y="62" font-size="8.5" font-weight="700" fill="#475569">Liquid</text>
  <text x="582" y="114" font-size="8.5" font-weight="700" fill="#991b1b">Gas</text>
  <text x="560" y="144" text-anchor="middle" font-size="9" fill="#475569">Triple pt · Critical pt</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Diathermic Wall Equilibrium (JAM PH 2026 Q47 archetype)',
  'Two systems separated by a diathermic wall have $U_1 = \\frac{3}{2}N_1 RT_1$ and $U_2 = \\frac{5}{2}N_2 RT_2$. Total equilibrium energy is $U = 1.5 \\times 10^4$ J with $N_1 = 1$, $N_2 = 1$ mol. Find the equilibrium temperature $T$ (take $R = 8.314$ J mol⁻¹ K⁻¹).',
  'At thermal equilibrium, $T_1 = T_2 = T$. Thus $U = \\left(\\frac{3}{2}N_1 + \\frac{5}{2}N_2\\right)RT = 4RT$.<br>$T = \\frac{15000}{4 \\times 8.314} \\approx 451.0\\text{ K}$. (For $N_1, N_2$ given in any problem, simply use $T = U / (n_1 C_{V1} + n_2 C_{V2})$.)'
)}

${ex('2. Reversible Isothermal Expansion (JAM PH 2026 Q45 archetype)',
  '1 mol of an ideal gas expands reversibly and isothermally from $V_i = 1.5 \\times 10^{-5}\\,\\text{m}^3$ to $V_f = 1.6 \\times 10^{-5}\\,\\text{m}^3$ at $T = 273$ K. If $Q = \\alpha R$, find $\\alpha$.',
  'For isothermal expansion of an ideal gas, $\\Delta U = 0$, so $Q = W = RT\\ln(V_f/V_i)$.<br>$\\alpha = T\\ln\\left(\\frac{1.6}{1.5}\\right) = 273 \\times \\ln(1.0667) = 273 \\times 0.06454 \\approx 17.6$.'
)}

${ex('3. Entropy Change of Water + Reservoirs (JAM PH 2025 Q53 archetype)',
  '1 kg of water ($c = 1000\\,\\text{cal kg}^{-1}\\text{K}^{-1}$) at $27^\\circ\\text{C}$ (300 K) contacts a reservoir at $37^\\circ\\text{C}$ (310 K), then a reservoir at $47^\\circ\\text{C}$ (320 K). Find $\\Delta S_{\\text{univ}}$ in cal/K.',
  '<b>Water:</b> $\\Delta S_w = c\\ln\\frac{320}{300} = 1000\\ln(1.0667) = 64.54\\text{ cal/K}$.<br><b>Reservoirs:</b> $\\Delta S_{R1} = -\\frac{1000(310-300)}{310} = -32.26\\text{ cal/K}$, $\\Delta S_{R2} = -\\frac{1000(320-310)}{320} = -31.25\\text{ cal/K}$.<br><b>Total:</b> $\\Delta S_{\\text{univ}} = 64.54 - 32.26 - 31.25 = \\mathbf{1.03\\text{ cal/K}}$.'
)}

${ex('4. Otto Cycle Temperature Relation (JAM PH 2024 Q38 archetype)',
  'An engine undergoes adiabatic $1\\to 2$, isochoric $2\\to 3$, adiabatic $3\\to 4$, and isochoric $4\\to 1$. Relate $T_1, T_2, T_3, T_4$ and write $\\eta$.',
  'Since $V_1 = V_4$ and $V_2 = V_3$, adiabatic curves give $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1}$ and $T_4 V_1^{\\gamma-1} = T_3 V_2^{\\gamma-1}$.<br>Dividing yields $\\mathbf{T_1/T_2 = T_4/T_3}$, and $\\eta = 1 - \\frac{T_4 - T_1}{T_3 - T_2} = 1 - \\frac{T_1}{T_2} = 1 - r^{1-\\gamma}$.'
)}

${ex('5. Volume Dependence of $C_V$ via Maxwell Relation (JAM PH 2025 Q25 archetype)',
  'A system has equation of state $P = \\frac{AT}{V^2} + \\frac{BT^3}{V}$. Find how $\\left(\\frac{\\partial C_V}{\\partial V}\\right)_T$ varies with $T$.',
  'Use $\\left(\\frac{\\partial C_V}{\\partial V}\\right)_T = T\\left(\\frac{\\partial^2 P}{\\partial T^2}\\right)_V$.<br>$\\left(\\frac{\\partial P}{\\partial T}\\right)_V = \\frac{A}{V^2} + \\frac{3BT^2}{V} \\implies \\left(\\frac{\\partial^2 P}{\\partial T^2}\\right)_V = \\frac{6BT}{V}$.<br>Thus $\\left(\\frac{\\partial C_V}{\\partial V}\\right)_T = \\frac{6BT^2}{V} \\propto \\mathbf{T^2}$.'
)}

${ex('6. Exact Differential Relation for $\\beta$ and $\\kappa$ (JAM PH 2023 Q17 archetype)',
  'Given $\\beta = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ and $\\kappa = -\\frac{1}{V}\\left(\\frac{\\partial V}{\\partial P}\\right)_T$, use exactness of $dV/V = d(\\ln V)$ to relate them.',
  'Since $\\frac{dV}{V} = \\beta\\,dT - \\kappa\\,dP$ is an exact differential, equality of mixed second partial derivatives gives:<br>$\\mathbf{\\left(\\frac{\\partial \\beta}{\\partial P}\\right)_T = -\\left(\\frac{\\partial \\kappa}{\\partial T}\\right)_P}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  '<b>First Law sign convention:</b> $dQ = dU + P\\,dV$ (work done <i>by</i> the gas is positive).',
  '<b>Always convert $T$ to Kelvin</b> before plugging into $\\eta_C$, $PV=nRT$, or $\\Delta S = C\\ln(T_f/T_i)$.',
  '<b>Adiabatic slope</b> is $\\gamma$ times steeper than isothermal slope at the same $(P, V)$ point.',
  '<b>Entropy change of universe</b> is $\\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}}$: zero for reversible, strictly positive for irreversible.',
  '<b>Maxwell square:</b> read $\\left(\\frac{\\partial C_V}{\\partial V}\\right)_T = T\\left(\\frac{\\partial^2 P}{\\partial T^2}\\right)_V$ and $\\left(\\frac{\\partial C_P}{\\partial P}\\right)_T = -T\\left(\\frac{\\partial^2 V}{\\partial T^2}\\right)_P$ instantly.',
  '<b>Phase transitions:</b> 1st-order has discontinuous $s, v$ (latent heat $L \\ne 0$) and Clausius–Clapeyron slope; 2nd-order has continuous $s, v$ and jump/divergence in $C_P$.',
])}
{{CTA}}`
