import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM PH revision on kinetic theory of gases: ideal gas pressure, Maxwell-Boltzmann speed distributions, equipartition & specific heats, mean free path, transport phenomena, and van der Waals real gases.',
  refs: ['Halliday, Resnick & Krane / Blundell & Blundell', 'Garg, Bansal & Ghosh — Thermal Physics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Ideal gas law · Pressure & KE · Maxwell-Boltzmann distribution · v_mp, v_avg, v_rms · Equipartition theorem · Cp, Cv, γ & mixtures · Mean free path & collision time · Viscosity, conductivity & diffusion · van der Waals real gas & critical constants',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '17 tagged (2016–2026)'],
  ['Types', '9 MCQ · 7 NAT · 1 MSQ'],
  ['Top Subtopics', 'Mean free path (8) · Velocity dist. (7) · Specific heats (2)'],
  ['Key Traps', 'Mixing d vs r in λ · Isothermal vs isobaric t_avg · Mixture v_rms vs avg speed'],
])}

${MAP('Big-Picture Concept Map — Kinetic Theory of Gases', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="kt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="118" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Microscopic Gas</text>
  <text x="67" y="88" text-anchor="middle" font-size="9.5" fill="#334155">P = (1/3) n m v²</text>
  <text x="67" y="100" text-anchor="middle" font-size="9.5" fill="#334155">PV = N kB T</text>

  <line x1="126" y1="62" x2="156" y2="34" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>
  <line x1="126" y1="77" x2="156" y2="77" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>
  <line x1="126" y1="92" x2="156" y2="120" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>

  <rect x="160" y="8" width="150" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="235" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Maxwell-Boltzmann</text>
  <text x="235" y="42" text-anchor="middle" font-size="9.2" fill="#334155">vmp &lt; vavg &lt; vrms</text>

  <rect x="160" y="56" width="150" height="44" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="235" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Equipartition &amp; γ</text>
  <text x="235" y="90" text-anchor="middle" font-size="9.2" fill="#334155">CV = fR/2 · γ = 1 + 2/f</text>

  <rect x="160" y="104" width="150" height="44" rx="7" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="235" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Mean Free Path λ</text>
  <text x="235" y="138" text-anchor="middle" font-size="9.2" fill="#334155">λ = 1 / (√2 π d² n)</text>

  <line x1="310" y1="30" x2="352" y2="54" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>
  <line x1="310" y1="78" x2="352" y2="78" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>
  <line x1="310" y1="126" x2="352" y2="100" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>

  <rect x="356" y="42" width="146" height="72" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="429" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">Transport Laws</text>
  <text x="429" y="80" text-anchor="middle" font-size="9.2" fill="#334155">η ∝ √T (indep. of P)</text>
  <text x="429" y="93" text-anchor="middle" font-size="9.2" fill="#334155">κ = η cv · D = (1/3) v λ</text>
  <text x="429" y="106" text-anchor="middle" font-size="9.2" fill="#334155">Momentum · Heat · Mass</text>

  <line x1="502" y1="78" x2="534" y2="78" stroke="#475569" stroke-width="1.4" marker-end="url(#kt-arr)"/>

  <rect x="538" y="42" width="134" height="72" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="605" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Real Gases (vdW)</text>
  <text x="605" y="80" text-anchor="middle" font-size="9.2" fill="#334155">(P + a/v²)(v − b) = RT</text>
  <text x="605" y="93" text-anchor="middle" font-size="9.2" fill="#334155">Zc = 3/8 · TB = a/(Rb)</text>
  <text x="605" y="106" text-anchor="middle" font-size="9.2" fill="#334155">Ti = 2a/(Rb) = 2TB</text>
</svg>`, 'Core chain from ideal-gas molecular chaos to transport coefficients and van der Waals corrections.')}

<h3 data-sec="Ideal Gas Law &amp; Pressure">1. Ideal Gas Law &amp; Microscopic Pressure</h3>
${C('Kinetic theory models a dilute ideal gas as a collection of $N$ identical point-like molecules of mass $m$ in a container of volume $V$, moving randomly and undergoing perfectly elastic collisions with each other and the walls. Intermolecular forces are neglected except during instantaneous collisions, and the total molecular volume is negligible compared to $V$.')}

${bento(
  span(6, F('Equation of State', '$PV = nRT = Nk_B T$', '$R = N_A k_B = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$')),
  span(6, F('Number Density', '$n = \\frac{N}{V} = \\frac{P}{k_B T}$', '$k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$')),
  span(6, F('Kinetic Pressure', '$P = \\frac{1}{3} n m \\langle v^2 \\rangle = \\frac{1}{3} \\rho v_{\\text{rms}}^2$', '$\\rho = nm$ is mass density')),
  span(6, F('Translational KE', '$\\langle K_{\\text{trans}} \\rangle = \\frac{3}{2} k_B T$', 'Total $U = \\frac{3}{2} Nk_B T = \\frac{3}{2} PV$')),
)}

${DERIVE('Pressure from Elastic Wall Collisions', [
  'A molecule with $x$-velocity $v_x$ hits a wall at $x = L$, rebounds with $-v_x$, transferring momentum $\\Delta p_x = 2m|v_x|$.',
  'Time between successive collisions with the same wall is $\\Delta t = 2L / |v_x|$.',
  'Average force on the wall: $F_x = \\sum \\frac{2mv_x}{2L/v_x} = \\frac{m}{L} \\sum_{i=1}^N v_{ix}^2 = \\frac{Nm}{L} \\langle v_x^2 \\rangle$.',
  'By isotropy, $\\langle v_x^2 \\rangle = \\langle v_y^2 \\rangle = \\langle v_z^2 \\rangle = \\frac{1}{3} \\langle v^2 \\rangle$, giving $P = \\frac{F_x}{A} = \\frac{1}{3} \\frac{N}{V} m \\langle v^2 \\rangle$.',
])}

${key('Temperature is purely a measure of average random translational kinetic energy per molecule: $T = \\frac{m\\langle v^2\\rangle}{3k_B}$. At thermal equilibrium, all gases in a mixture share the same $\\langle K_{\\text{trans}}\\rangle$, regardless of mass.')}

<h3 data-sec="Maxwell-Boltzmann Distribution">2. Maxwell-Boltzmann Velocity &amp; Speed Distribution</h3>
${C('For a classical ideal gas in thermal equilibrium at temperature $T$, each velocity component $v_i$ ($i=x,y,z$) follows an independent Gaussian distribution with zero mean and variance $k_B T / m$. Integrating over the spherical shell of radius $v$ and thickness $dv$ (volume $4\\pi v^2 dv$) yields the speed distribution $f(v)$.')}

${bento(
  span(12, F('1D Velocity Component Distribution', '$g(v_x) = \\left(\\frac{m}{2\\pi k_B T}\\right)^{1/2} \\exp\\left(-\\frac{mv_x^2}{2k_B T}\\right)$', '$\\langle v_x \\rangle = 0,\\quad \\langle v_x^2 \\rangle = \\frac{k_B T}{m}$')),
  span(12, F('3D Maxwell-Boltzmann Speed Distribution', '$f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\exp\\left(-\\frac{mv^2}{2k_B T}\\right)$', 'Normalized: $\\int_0^\\infty f(v)\\,dv = 1$')),
  span(4, F('Most Probable Speed', '$v_{\\text{mp}} = \\sqrt{\\frac{2k_B T}{m}} = \\sqrt{\\frac{2RT}{M}}$', 'Peak: $df/dv = 0$')),
  span(4, F('Average (Mean) Speed', '$v_{\\text{avg}} = \\sqrt{\\frac{8k_B T}{\\pi m}} = \\sqrt{\\frac{8RT}{\\pi M}}$', '$\\langle v \\rangle = \\int_0^\\infty v f(v)\\,dv$')),
  span(4, F('RMS Speed', '$v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$', '$\\sqrt{\\langle v^2 \\rangle}$')),
)}

${MAP('Maxwell-Boltzmann Speed Distribution &amp; Temperature Shift', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <line x1="65" y1="152" x2="620" y2="152" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="65" y1="152" x2="65" y2="18" stroke="#1e293b" stroke-width="1.6"/>
  <text x="628" y="156" font-size="11" font-weight="600" fill="#1e293b">v</text>
  <text x="36" y="26" font-size="11" font-weight="600" fill="#1e293b">f(v)</text>

  <!-- Low T curve (taller, narrower) -->
  <path d="M 65 152 Q 95 148 135 90 Q 175 28 212 30 Q 252 34 300 96 Q 350 144 430 151 L 610 152" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <text x="218" y="24" font-size="10.5" font-weight="700" fill="#2563eb">T1 (lower T)</text>

  <!-- High T curve (shorter, broader, shifted right) -->
  <path d="M 65 152 Q 120 150 190 112 Q 268 72 328 73 Q 395 75 470 120 Q 535 146 615 151" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="415" y="68" font-size="10.5" font-weight="700" fill="#dc2626">T2 &gt; T1 (broader, same area = 1)</text>

  <!-- Markers on T1 curve: vmp, vavg, vrms -->
  <line x1="205" y1="30" x2="205" y2="152" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="205" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">vmp</text>
  <text x="205" y="178" text-anchor="middle" font-size="8.5" fill="#475569">√2</text>

  <line x1="238" y1="45" x2="238" y2="152" stroke="#ca8a04" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="238" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">vavg</text>
  <text x="238" y="178" text-anchor="middle" font-size="8.5" fill="#475569">1.596</text>

  <line x1="268" y1="68" x2="268" y2="152" stroke="#9333ea" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="268" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7e22ce">vrms</text>
  <text x="268" y="178" text-anchor="middle" font-size="8.5" fill="#475569">√3</text>

  <rect x="465" y="18" width="150" height="36" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="540" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">vmp : vavg : vrms</text>
  <text x="540" y="47" text-anchor="middle" font-size="9.2" fill="#334155">1 : 1.128 : 1.225</text>
</svg>`, 'Increasing temperature shifts the peak right and flattens it so the total area ∫f(v)dv stays equal to 1.')}

${T(['Speed Quantity', 'Formula in terms of $k_B T/m$', 'Ratio to $v_{\\text{mp}}$', 'Typical JAM PH Use'], [
  ['$v_{\\text{mp}}$ ($v_{\\text{max}}$)', '$\\sqrt{2 k_B T / m} \\approx 1.414\\sqrt{k_B T/m}$', '$1$', 'Peak of $f(v)$'],
  ['$v_{\\text{avg}}$ ($\\langle v \\rangle$)', '$\\sqrt{8 k_B T / (\\pi m)} \\approx 1.596\\sqrt{k_B T/m}$', '$\\frac{2}{\\sqrt{\\pi}} \\approx 1.128$', 'Mean free path &amp; collision rate'],
  ['$v_{\\text{rms}}$ ($\\sqrt{\\langle v^2\\rangle}$)', '$\\sqrt{3 k_B T / m} \\approx 1.732\\sqrt{k_B T/m}$', '$\\sqrt{3/2} \\approx 1.225$', 'Pressure, KE, temperature scaling'],
  ['Gas Mixture $v_{\\text{rms}}$', '$\\sqrt{\\frac{N_1 \\langle v_1^2\\rangle + N_2 \\langle v_2^2\\rangle}{N_1 + N_2}}$', '—', 'Average the <em>squares</em>, then take root'],
])}

${bento(
  span(6, F('Standard Gaussian Integrals', '$\\int_0^\\infty x^{2n} e^{-ax^2} dx = \\frac{(2n-1)!!}{2^{n+1} a^n}\\sqrt{\\frac{\\pi}{a}}$', 'Even powers')),
  span(6, F('Odd Power Gaussian', '$\\int_0^\\infty x^{2n+1} e^{-ax^2} dx = \\frac{n!}{2 a^{n+1}}$', 'Used for $\\langle v \\rangle, \\langle v^3 \\rangle$')),
)}

${trap('For a mixture of two gases at temperature $T$ with masses $m_1, m_2$ in proportions $x_1, x_2$, do <strong>NOT</strong> average $v_{\\text{rms},1}$ and $v_{\\text{rms},2}$. Always average $\\langle v^2 \\rangle$: $v_{\\text{rms,mix}} = \\sqrt{3k_B T \\left(\\frac{x_1}{m_1} + \\frac{x_2}{m_2}\\right)}$.')}

<h3 data-sec="Equipartition &amp; Specific Heats">3. Equipartition Theorem &amp; Specific Heats ($C_V, C_P, \\gamma$)</h3>
${DEF('Equipartition Theorem', 'In classical thermal equilibrium at temperature $T$, every independent quadratic degree of freedom ($\\frac{1}{2}mv_i^2$, $\\frac{1}{2}I\\omega_i^2$, or $\\frac{1}{2}kx_i^2$) contributes $\\frac{1}{2} k_B T$ to the average energy per molecule, or $\\frac{1}{2} RT$ per mole.')}

${bento(
  span(4, F('Internal Energy', '$U = \\frac{f}{2} nRT$', '$f$ = total active degrees of freedom')),
  span(4, F('Molar $C_V$ &amp; $C_P$', '$C_V = \\frac{f}{2} R,\\; C_P = \\left(\\frac{f}{2}+1\\right)R$', 'Mayer: $C_P - C_V = R$')),
  span(4, F('Adiabatic Index', '$\\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f}$', 'Always $1 < \\gamma \\le \\frac{5}{3}$')),
  span(6, F('Gas Mixture $C_V$', '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$', 'Same formula for $C_{P,\\text{mix}}$')),
  span(6, F('Gas Mixture $\\gamma$', '$\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}$', 'Never average $\\gamma$ directly!')),
)}

${MATRIX(['Gas Type', 'Trans. ($f_t$)', 'Rot. ($f_r$)', 'Vib. ($f_v$, high $T$)', 'Total $f$', '$C_V$', '$C_P$', '$\\gamma = C_P/C_V$'], [
  ['Monatomic (He, Ne, Ar)', '3', '0', '0', '3', '$\\frac{3}{2}R$', '$\\frac{5}{2}R$', '$\\frac{5}{3} \\approx 1.67$'],
  ['Diatomic rigid (H₂, O₂, N₂)', '3', '2', '0', '5', '$\\frac{5}{2}R$', '$\\frac{7}{2}R$', '$\\frac{7}{5} = 1.40$'],
  ['Diatomic non-rigid (high $T$)', '3', '2', '2 (KE+PE)', '7', '$\\frac{7}{2}R$', '$\\frac{9}{2}R$', '$\\frac{9}{7} \\approx 1.29$'],
  ['Linear polyatomic (CO₂, rigid)', '3', '2', '0', '5', '$\\frac{5}{2}R$', '$\\frac{7}{2}R$', '$1.40$'],
  ['Non-linear polyatomic (rigid)', '3', '3', '0', '6', '$3R$', '$4R$', '$\\frac{4}{3} \\approx 1.33$'],
  ['Classical solid (Dulong-Petit)', '0', '0', '6 (3 KE+3 PE)', '6', '$3R$', '$\\approx 3R$', '$\\approx 1$'],
])}

${MAP('Active Degrees of Freedom vs Temperature (Diatomic Gas like H₂)', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <line x1="65" y1="120" x2="620" y2="120" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="65" y1="120" x2="65" y2="16" stroke="#1e293b" stroke-width="1.6"/>
  <text x="626" y="124" font-size="10.5" font-weight="600" fill="#1e293b">T (log)</text>
  <text x="16" y="24" font-size="10.5" font-weight="600" fill="#1e293b">CV / R</text>

  <!-- Step guide lines -->
  <line x1="65" y1="88" x2="610" y2="88" stroke="#cbd5e1" stroke-dasharray="3,3"/>
  <line x1="65" y1="58" x2="610" y2="58" stroke="#cbd5e1" stroke-dasharray="3,3"/>
  <line x1="65" y1="28" x2="610" y2="28" stroke="#cbd5e1" stroke-dasharray="3,3"/>
  <text x="58" y="92" text-anchor="end" font-size="10" fill="#334155">3/2</text>
  <text x="58" y="62" text-anchor="end" font-size="10" fill="#334155">5/2</text>
  <text x="58" y="32" text-anchor="end" font-size="10" fill="#334155">7/2</text>

  <!-- Step curve -->
  <path d="M 70 88 L 195 88 Q 225 88 242 73 Q 260 58 290 58 L 415 58 Q 445 58 462 43 Q 480 28 510 28 L 605 28" fill="none" stroke="#2563eb" stroke-width="2.6"/>

  <text x="132" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Translation only</text>
  <text x="132" y="103" text-anchor="middle" font-size="8.8" fill="#475569">(f = 3)</text>

  <text x="352" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">+ Rotation</text>
  <text x="352" y="73" text-anchor="middle" font-size="8.8" fill="#475569">(f = 5, room T)</text>

  <text x="556" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">+ Vibration</text>
  <text x="556" y="43" text-anchor="middle" font-size="8.8" fill="#475569">(f = 7, high T)</text>

  <text x="242" y="136" text-anchor="middle" font-size="9" fill="#64748b">~Θrot (≈ 85 K for H2)</text>
  <text x="462" y="136" text-anchor="middle" font-size="9" fill="#64748b">~Θvib (≈ 6000 K for H2)</text>
</svg>`, 'Quantum freeze-out suppresses rotational modes below Θrot and vibrational modes below Θvib.')}

${key('For a gas mixture, always use $C_V = \\frac{R}{\\gamma - 1}$ for each component, compute $C_{V,\\text{mix}}$ as a mole-weighted average, and then $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R$.')}

<h3 data-sec="Mean Free Path &amp; Collisions">4. Mean Free Path, Collision Frequency &amp; Survival Probability</h3>
${C('This is the single highest-yield subtopic in IIT JAM PH kinetic theory (8 of 17 PYQs). A molecule of diameter $d = 2r$ sweeps out a collision cylinder of cross-sectional area $\\sigma = \\pi d^2 = 4\\pi r^2$. Taking into account the relative speed $\\langle v_{\\text{rel}}\\rangle = \\sqrt{2}\\, v_{\\text{avg}}$ between identical moving molecules gives the exact Clausius-Maxwell mean free path $\\lambda$.')}

${MAP('Collision Cylinder &amp; Mean Free Path Geometry', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Collision cylinder -->
  <rect x="90" y="34" width="380" height="52" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="5,3"/>
  <ellipse cx="90" cy="60" rx="11" ry="26" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <ellipse cx="470" cy="60" rx="11" ry="26" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>

  <!-- Target molecule at left -->
  <circle cx="90" cy="60" r="13" fill="#2563eb" opacity="0.9"/>
  <text x="90" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">d</text>

  <!-- Grazing molecule -->
  <circle cx="330" cy="34" r="13" fill="#ea580c" opacity="0.85"/>
  <text x="330" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">d</text>
  <line x1="330" y1="34" x2="330" y2="60" stroke="#7c2d12" stroke-width="1.2"/>
  <text x="342" y="51" font-size="9" font-weight="700" fill="#7c2d12">r1+r2 = d</text>

  <!-- Length label -->
  <line x1="90" y1="100" x2="470" y2="100" stroke="#1e293b" stroke-width="1.3"/>
  <line x1="90" y1="95" x2="90" y2="105" stroke="#1e293b" stroke-width="1.3"/>
  <line x1="470" y1="95" x2="470" y2="105" stroke="#1e293b" stroke-width="1.3"/>
  <text x="280" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Distance = ⟨vrel⟩ Δt = √2 vavg Δt</text>

  <!-- Cross section label -->
  <text x="565" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Cross-section σ</text>
  <text x="565" y="64" text-anchor="middle" font-size="10" fill="#334155">σ = π d² = 4π r²</text>
  <text x="565" y="80" text-anchor="middle" font-size="9.5" fill="#475569">λ = 1 / (√2 σ n)</text>
</svg>`, 'Any molecule whose center lies inside the cylinder of radius d = 2r collides with the moving molecule.')}

${bento(
  span(6, F('Mean Free Path (in terms of $n, V$)', '$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n} = \\frac{V}{\\sqrt{2}\\pi d^2 N}$', '$d = 2r$ (diameter)')),
  span(6, F('Mean Free Path (in terms of $P, T$)', '$\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$', 'Use $n = P/(k_B T)$')),
  span(6, F('Collision Frequency &amp; Time', '$\\nu = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2}\\pi d^2 n v_{\\text{avg}},\\quad t_{\\text{avg}} = \\frac{1}{\\nu}$', 'Isobaric: $t_{\\text{avg}} \\propto \\sqrt{T}$')),
  span(6, F('Free-Path Survival Probability', '$N(x) = N_0 e^{-x/\\lambda}$', 'Fraction in $[x_1, x_2]$: $e^{-x_1/\\lambda} - e^{-x_2/\\lambda}$')),
)}

${VS('Mean Free Path &amp; Collision Time Scaling', 'Constant Volume ($V, N$ fixed)', 'Constant Pressure ($P$ fixed)', [
  ['Number density $n$', 'Constant ($N/V$)', '$n = P/(k_B T) \\propto T^{-1}$'],
  ['Mean free path $\\lambda$', 'Independent of $T$', '$\\lambda \\propto T$'],
  ['Average speed $v_{\\text{avg}}$', '$\\propto T^{1/2}$', '$\\propto T^{1/2}$'],
  ['Collision frequency $\\nu = v_{\\text{avg}}/\\lambda$', '$\\propto T^{1/2}$', '$\\propto T^{-1/2}$'],
  ['Collision time $t_{\\text{avg}} = 1/\\nu$', '$\\propto T^{-1/2}$', '$\\propto T^{+1/2}$'],
])}

${trap('In $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$, $d$ is the molecular <strong>diameter</strong> ($d = 2r$). When comparing two gases by radius ratio $r_1/r_2$, the ratio $d_1^2/d_2^2 = (r_1/r_2)^2$ is identical, but for absolute numerical calculations (NAT) always convert radius to diameter or use $4\\pi r^2$.')}

<h3 data-sec="Transport Phenomena">5. Transport Phenomena: Viscosity, Conductivity &amp; Diffusion</h3>
${C('When a gas has a spatial gradient in bulk velocity (shear), temperature, or concentration, random molecular collisions across a plane separated by $\\sim \\lambda$ transport momentum, thermal energy, or particle number. Elementary kinetic theory yields all three transport coefficients.')}

${bento(
  span(4, F('Dynamic Viscosity $\\eta$', '$\\eta = \\frac{1}{3} \\rho v_{\\text{avg}} \\lambda = \\frac{1}{3\\sqrt{2}\\pi d^2} m v_{\\text{avg}}$', 'Momentum transport')),
  span(4, F('Thermal Conductivity $\\kappa$', '$\\kappa = \\frac{1}{3} n c_v v_{\\text{avg}} \\lambda = \\eta \\frac{C_V}{M}$', 'Energy transport')),
  span(4, F('Self-Diffusion $D$', '$D = \\frac{1}{3} v_{\\text{avg}} \\lambda \\propto \\frac{T^{3/2}}{P}$', 'Mass transport')),
)}

${MAP('Transport Across a Layer of Thickness ~λ', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <line x1="80" y1="22" x2="600" y2="22" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="80" y1="56" x2="600" y2="56" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="80" y1="90" x2="600" y2="90" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>

  <text x="72" y="26" text-anchor="end" font-size="9.5" fill="#475569">z + λ</text>
  <text x="72" y="60" text-anchor="end" font-size="9.5" font-weight="700" fill="#0f172a">z (plane)</text>
  <text x="72" y="94" text-anchor="end" font-size="9.5" fill="#475569">z − λ</text>

  <text x="210" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">Higher ux / T / n</text>
  <text x="210" y="105" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Lower ux / T / n</text>

  <!-- Crossing arrows -->
  <line x1="180" y1="25" x2="180" y2="53" stroke="#2563eb" stroke-width="2"/>
  <polygon points="180,55 176,47 184,47" fill="#2563eb"/>
  <line x1="240" y1="87" x2="240" y2="59" stroke="#dc2626" stroke-width="2"/>
  <polygon points="240,57 236,65 244,65" fill="#dc2626"/>

  <!-- Summary boxes -->
  <rect x="330" y="14" width="262" height="84" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="461" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Pressure &amp; Temperature Scaling (Dilute Gas)</text>
  <text x="344" y="53" font-size="9.5" fill="#334155">• η : indep. of P,  ∝ √T / d²</text>
  <text x="344" y="70" font-size="9.5" fill="#334155">• κ : indep. of P,  ∝ √T / d²</text>
  <text x="344" y="87" font-size="9.5" fill="#334155">• D : ∝ 1/P,  ∝ T^(3/2) / d²</text>
</svg>`, 'Because n cancels between ρ = nm and λ ∝ 1/n, both η and κ are independent of pressure for a dilute ideal gas.')}

${key('<strong>Maxwell’s surprising result:</strong> For a dilute ideal gas, viscosity $\\eta$ and thermal conductivity $\\kappa$ are <em>independent of pressure/density</em> and increase with temperature as $\\sqrt{T}$ (opposite to liquids, whose viscosity decreases with $T$). They break down only at ultra-low pressures where $\\lambda \\gtrsim$ container size (Knudsen regime).')}

<h3 data-sec="Real Gases &amp; van der Waals">6. Real Gases &amp; van der Waals Equation</h3>
${C('Real gases deviate from $PV = nRT$ at high pressure (finite molecular volume) and low temperature (attractive intermolecular forces). The van der Waals equation introduces two empirical constants $a$ (attraction) and $b$ (excluded volume, $b = 4 \\times \\text{molecular volume per mole}$).')}

${bento(
  span(12, F('van der Waals Equation (1 mole / $n$ moles)', '$\\left(P + \\frac{a}{v^2}\\right)(v - b) = RT \\qquad \\left(P + \\frac{n^2 a}{V^2}\\right)(V - nb) = nRT$', '$v = V/n$ is molar volume')),
  span(4, F('Critical Volume', '$V_c = 3b$', 'Inflection: $(\\partial P/\\partial v)_T = 0$')),
  span(4, F('Critical Pressure', '$P_c = \\frac{a}{27b^2}$', '$(\\partial^2 P/\\partial v^2)_T = 0$')),
  span(4, F('Critical Temperature', '$T_c = \\frac{8a}{27Rb}$', 'Above $T_c$: no liquefaction')),
  span(4, F('Critical Factor', '$Z_c = \\frac{P_c V_c}{RT_c} = \\frac{3}{8} = 0.375$', 'Universal for all vdW gases')),
  span(4, F('Boyle Temperature', '$T_B = \\frac{a}{Rb} = \\frac{27}{8} T_c$', 'Second virial coeff. $B(T_B) = 0$')),
  span(4, F('Inversion Temp.', '$T_i = \\frac{2a}{Rb} = 2T_B$', 'Joule-Thomson cooling for $T < T_i$')),
)}

${MAP('van der Waals P–V Isotherms &amp; Critical Point', `<svg viewBox="0 0 680 154" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <line x1="65" y1="128" x2="610" y2="128" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="65" y1="128" x2="65" y2="16" stroke="#1e293b" stroke-width="1.6"/>
  <text x="618" y="132" font-size="11" font-weight="600" fill="#1e293b">V</text>
  <text x="46" y="24" font-size="11" font-weight="600" fill="#1e293b">P</text>

  <!-- T > Tc -->
  <path d="M 105 22 Q 160 44 260 56 T 590 76" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="530" y="68" font-size="9.5" font-weight="700" fill="#15803d">T &gt; Tc (gas only)</text>

  <!-- T = Tc -->
  <path d="M 92 32 Q 130 62 215 72 Q 245 73 270 76 Q 340 84 590 94" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="242" cy="73" r="4.5" fill="#2563eb"/>
  <text x="242" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Critical Pt (Pc, Vc, Tc)</text>
  <text x="530" y="90" font-size="9.5" font-weight="700" fill="#1d4ed8">T = Tc</text>

  <!-- T < Tc with van der Waals loop -->
  <path d="M 82 52 Q 108 106 145 110 Q 178 112 205 92 Q 238 76 285 98 Q 345 112 590 116" fill="none" stroke="#dc2626" stroke-width="2"/>
  <line x1="114" y1="98" x2="318" y2="98" stroke="#7c2d12" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="530" y="112" font-size="9.5" font-weight="700" fill="#dc2626">T &lt; Tc (Maxwell tie line)</text>
</svg>`, 'Below Tc, the unphysical vdW loop is replaced by the horizontal liquid–vapor coexistence line (Maxwell equal-area construction).')}

${T(['Quantity', 'Expression / Meaning', 'Behavior'], [
  ['Compressibility $Z$', '$Z = \\frac{Pv}{RT} \\approx 1 + \\left(b - \\frac{a}{RT}\\right)\\frac{1}{v}$', '$Z<1$: attraction dominates · $Z>1$: repulsion'],
  ['Excluded volume $b$', '$b = 4 N_A \\left(\\frac{4}{3}\\pi r^3\\right)$', '4 times the actual volume of 1 mole of spheres'],
  ['SI units of $a$ and $b$', '$a$: $\\text{Pa m}^6\\text{mol}^{-2}$ · $b$: $\\text{m}^3\\text{mol}^{-1}$', 'Check $a/v^2$ has units of pressure'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. RMS Speed Scaling (JAM PH 2026 Q50 — NAT)',
  'Consider an ensemble of hydrogen gas. Find the temperature (in K) at which the rms speed of the hydrogen molecule is twice its rms speed at $300\\text{ K}$.',
  '$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\propto \\sqrt{T}$. Therefore, $\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}} = 2 \\implies \\frac{T_2}{T_1} = 4 \\implies T_2 = 4 \\times 300\\text{ K} = \\mathbf{1200\\text{ K}}$.')}

${ex('2. Equal Average Speeds (JAM PH 2025 Q44 — NAT)',
  'Ideal gases $G_1$ and $G_2$ are at temperatures $T_1$ and $T_2$. Molecular weight of $G_1$ is half that of $G_2$ ($M_2 = 2M_1$). If $v_{\\text{avg},1} = v_{\\text{avg},2}$, find $T_2/T_1$.',
  '$v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$. Equating gives $\\frac{T_1}{M_1} = \\frac{T_2}{M_2} \\implies \\frac{T_2}{T_1} = \\frac{M_2}{M_1} = \\mathbf{2}$.')}

${ex('3. Specific Heat Ratio $\\gamma$ (JAM PH 2024 Q28 — MCQ)',
  'A gas consists of particles each having 3 translational and 3 rotational degrees of freedom. Find $C_P/C_V$.',
  'Total degrees of freedom $f = 3 + 3 = 6$. By equipartition, $\\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f} = 1 + \\frac{2}{6} = \\mathbf{\\frac{4}{3}}$.')}

${ex('4. Mean Free Path Pressure (JAM PH 2025 Q60 — NAT)',
  'A chamber at $27^\\circ\\text{C}$ ($300\\text{ K}$) contains a gas of molecular diameter $d = 0.35\\text{ nm}$. Find the pressure $P$ (in Pa) so that $\\lambda = 1\\text{ km} = 10^3\\text{ m}$. ($k_B = 1.38 \\times 10^{-23}\\text{ J/K}$)',
  '$P = \\frac{k_B T}{\\sqrt{2}\\pi d^2 \\lambda} = \\frac{1.38 \\times 10^{-23} \\times 300}{1.414 \\times 3.1416 \\times (3.5 \\times 10^{-10})^2 \\times 10^3} = \\frac{4.14 \\times 10^{-21}}{5.44 \\times 10^{-16}} \\approx \\mathbf{0.76 \\times 10^{-5}\\text{ Pa}}$.')}

${ex('5. Free Path Survival Fraction (JAM PH 2022 Q15 — MCQ)',
  'In a dilute gas, $N(x) = N_0 e^{-x/\\lambda}$ molecules have free path $\\ge x$. What fraction of molecules have free path lengths between $\\lambda$ and $2\\lambda$?',
  '$\\frac{N(\\lambda) - N(2\\lambda)}{N_0} = e^{-\\lambda/\\lambda} - e^{-2\\lambda/\\lambda} = \\mathbf{e^{-1} - e^{-2}}$.')}

${ex('6. RMS Speed of a Gas Mixture (JAM PH 2022 Q52 — NAT)',
  'A box contains equal proportions of two ideal monatomic gases at temperature $T$ with atomic masses $m$ and $2m$. If $v_{\\text{rms}} = x\\sqrt{k_B T / m}$, find $x$.',
  'For each gas, $\\langle v_1^2\\rangle = \\frac{3k_B T}{m}$ and $\\langle v_2^2\\rangle = \\frac{3k_B T}{2m}$. Average the squares: $\\langle v^2\\rangle_{\\text{mix}} = \\frac{1}{2}\\left(\\frac{3k_B T}{m} + \\frac{3k_B T}{2m}\\right) = \\frac{9}{4}\\frac{k_B T}{m}$. Taking the square root gives $x = \\sqrt{\\frac{9}{4}} = \\mathbf{1.5}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Speed order: $v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} = 1 : 1.128 : 1.225$.',
  'Mixtures: average $\\langle v^2 \\rangle$ for $v_{\\text{rms}}$; average $C_V$ (not $\\gamma$) for $\\gamma_{\\text{mix}}$.',
  'Equipartition: monatomic $f=3$ ($\\gamma=5/3$), rigid diatomic $f=5$ ($\\gamma=7/5$), non-linear polyatomic $f=6$ ($\\gamma=4/3$).',
  'Mean free path: $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$. Always distinguish diameter $d$ from radius $r$.',
  'Collision time $t_{\\text{avg}} = \\lambda / v_{\\text{avg}}$: scales as $T^{-1/2}$ at constant $V$, and $T^{+1/2}$ at constant $P$.',
  'Transport coefficients: $\\eta$ and $\\kappa$ are independent of $P$ and $\\propto \\sqrt{T}$; diffusion $D \\propto T^{3/2}/P$.',
  'van der Waals: $V_c = 3b$, $P_c = a/(27b^2)$, $T_c = 8a/(27Rb)$, $Z_c = 3/8$, $T_B = a/(Rb)$, $T_i = 2T_B$.',
])}

{{CTA}}
`
