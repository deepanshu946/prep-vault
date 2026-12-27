import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision on SHM, superposition & Lissajous figures, damped and forced oscillators, resonance, Q-factor, and coupled normal modes.',
  refs: ['H.J. Pain — The Physics of Vibrations and Waves', 'D. Kleppner & R. Kolenkow — An Introduction to Mechanics', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'SHM, energy & pendulums, anharmonic scaling, collinear superposition & AM sidebands, Lissajous figures, under/critical/overdamped oscillators, forced resonance & bandwidth, coupled oscillators & normal modes',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '18 (2016–2026)'],
  ['Mix', '7 MCQ · 8 MSQ · 3 NAT'],
  ['Top Subtopics', 'Damped-Forced (8) · SHM (7) · Lissajous (3)'],
  ['High-Yield Traps', 'Critical damping mass · ωA vs ωv · 2:1 Lissajous parabola'],
])}

${MAP('Big-Picture Concept Map — Oscillations', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of oscillations for IIT JAM Physics">
  <defs>
    <marker id="osc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="112" height="68" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="64" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">SHM</text>
  <text x="64" y="64" text-anchor="middle" font-size="9.5" fill="#3730a3">x'' + ω₀²x = 0</text>
  <text x="64" y="79" text-anchor="middle" font-size="8.5" fill="#475569">Pendulums · Energy</text>

  <line x1="120" y1="58" x2="144" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#osc-arr)"/>

  <rect x="148" y="24" width="116" height="68" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="206" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Superposition</text>
  <text x="206" y="64" text-anchor="middle" font-size="9.5" fill="#0e7490">Phasors · Beats</text>
  <text x="206" y="79" text-anchor="middle" font-size="8.5" fill="#475569">Lissajous · AM</text>

  <line x1="264" y1="58" x2="288" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#osc-arr)"/>

  <rect x="292" y="24" width="116" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="350" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Damped</text>
  <text x="350" y="64" text-anchor="middle" font-size="9.5" fill="#b45309">x'' + 2βx' + ω₀²x = 0</text>
  <text x="350" y="79" text-anchor="middle" font-size="8.5" fill="#475569">Under · Crit · Over</text>

  <line x1="408" y1="58" x2="432" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#osc-arr)"/>

  <rect x="436" y="24" width="112" height="68" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="492" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Forced</text>
  <text x="492" y="64" text-anchor="middle" font-size="9.5" fill="#be185d">Resonance · Q</text>
  <text x="492" y="79" text-anchor="middle" font-size="8.5" fill="#475569">ωA vs ωv · Phase δ</text>

  <line x1="548" y1="58" x2="572" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#osc-arr)"/>

  <rect x="576" y="24" width="96" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="624" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Coupled</text>
  <text x="624" y="64" text-anchor="middle" font-size="9.5" fill="#15803d">Normal Modes</text>
  <text x="624" y="79" text-anchor="middle" font-size="8.5" fill="#475569">ω₁, ω₂ · Beats</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">JAM trend: ~44% Damped/Forced, ~39% SHM &amp; Anharmonic, ~17% Superposition &amp; Lissajous</text>
</svg>`, 'Five-stage progression covering the entire IIT JAM PH oscillations syllabus.')}

<h3 data-sec="Simple Harmonic Motion (SHM)">1. Simple Harmonic Motion (SHM)</h3>
${C('A particle executes SHM when its restoring force is strictly linear and directed toward a stable equilibrium point: $F(x) = -kx = m\\ddot{x}$. The differential equation $\\ddot{x} + \\omega_0^2 x = 0$ with $\\omega_0 = \\sqrt{k/m}$ yields sinusoidal motion of constant angular frequency independent of amplitude (isochronism).')}

${bento(
  span(6, F('General Solution', '$x(t) = A\\cos(\\omega_0 t + \\phi)$', 'A = amplitude, φ = initial phase')),
  span(6, F('Velocity &amp; Acceleration', '$v = \\pm\\omega_0\\sqrt{A^2 - x^2},\\quad a = -\\omega_0^2 x$', 'v leads x by π/2; a leads x by π')),
  span(6, F('Total Mechanical Energy', '$E = \\frac{1}{2}m\\omega_0^2 A^2 = \\frac{1}{2}kA^2$', '⟨KE⟩ = ⟨PE⟩ = E/2 over one cycle')),
  span(6, F('Speed-Position Identity', '$\\omega_0^2 = \\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}$', 'Direct shortcut for two (x, v) pairs')),
)}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SHM phase portrait and x, v, a quadrature">
  <defs>
    <marker id="osc-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <!-- Left: Phase Portrait -->
  <rect x="8" y="8" width="272" height="169" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="144" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Phase Portrait (v vs x)</text>
  <line x1="36" y1="98" x2="256" y2="98" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-ax)"/>
  <line x1="144" y1="164" x2="144" y2="36" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-ax)"/>
  <ellipse cx="144" cy="98" rx="82" ry="44" fill="#e0e7ff" fill-opacity="0.5" stroke="#4f46e5" stroke-width="2"/>
  <text x="260" y="102" font-size="10" fill="#334155">x</text>
  <text x="150" y="42" font-size="10" fill="#334155">v</text>
  <text x="228" y="112" text-anchor="middle" font-size="9" fill="#4f46e5">+A</text>
  <text x="60" y="112" text-anchor="middle" font-size="9" fill="#4f46e5">−A</text>
  <text x="167" y="52" font-size="9" fill="#4f46e5">+ω₀A</text>
  <text x="167" y="152" font-size="9" fill="#4f46e5">−ω₀A</text>
  <text x="144" y="171" text-anchor="middle" font-size="9" fill="#64748b">x²/A² + v²/(ω₀A)² = 1 (clockwise)</text>

  <!-- Right: Time Domain x, v, a -->
  <rect x="296" y="8" width="376" height="169" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="484" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Time-Domain Quadrature: x(t), v(t), a(t)</text>
  <line x1="322" y1="98" x2="652" y2="98" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-ax)"/>
  <line x1="328" y1="158" x2="328" y2="38" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-ax)"/>
  <!-- x(t) = cos -->
  <path d="M 328 56 C 360 56, 376 98, 408 98 C 440 98, 456 140, 488 140 C 520 140, 536 98, 568 98 C 600 98, 616 56, 648 56" fill="none" stroke="#4f46e5" stroke-width="2"/>
  <!-- v(t) = -sin -->
  <path d="M 328 98 C 360 98, 376 140, 408 140 C 440 140, 456 98, 488 98 C 520 98, 536 56, 568 56 C 600 56, 616 98, 648 98" fill="none" stroke="#0891b2" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- a(t) = -cos -->
  <path d="M 328 140 C 360 140, 376 98, 408 98 C 440 98, 456 56, 488 56 C 520 56, 536 98, 568 98 C 600 98, 616 140, 648 140" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="2,3"/>
  <text x="408" y="154" text-anchor="middle" font-size="8.5" fill="#64748b">T/4</text>
  <text x="488" y="154" text-anchor="middle" font-size="8.5" fill="#64748b">T/2</text>
  <text x="568" y="154" text-anchor="middle" font-size="8.5" fill="#64748b">3T/4</text>
  <text x="644" y="154" text-anchor="middle" font-size="8.5" fill="#64748b">T</text>
  <line x1="358" y1="168" x2="378" y2="168" stroke="#4f46e5" stroke-width="2"/>
  <text x="383" y="171" font-size="9" fill="#334155">x(t)</text>
  <line x1="432" y1="168" x2="452" y2="168" stroke="#0891b2" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="457" y="171" font-size="9" fill="#334155">v(t) (+π/2)</text>
  <line x1="536" y1="168" x2="556" y2="168" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="2,3"/>
  <text x="561" y="171" font-size="9" fill="#334155">a(t) (+π)</text>
</svg>

${T(
  ['Oscillating System', 'Angular Frequency $\\omega_0$', 'Time Period $T$', 'Key Exam Note'],
  [
    ['Horizontal / vertical spring-mass', '$\\sqrt{k/m}$', '$2\\pi\\sqrt{m/k}$', 'Vertical static stretch $\\Delta x = mg/k \\implies T = 2\\pi\\sqrt{\\Delta x/g}$'],
    ['Simple pendulum (length $l$)', '$\\sqrt{g_{\\text{eff}}/l}$', '$2\\pi\\sqrt{l/g_{\\text{eff}}}$', 'Elevator moving up at $a$: $g_{\\text{eff}} = g + a$'],
    ['Physical / compound pendulum', '$\\sqrt{mgd/I}$', '$2\\pi\\sqrt{I/mgd}$', 'Uniform rod pivoted at end: $I = \\frac{1}{3}ml^2,\\; d = l/2 \\implies \\omega_r = \\sqrt{3g/2l}$'],
    ['Torsional pendulum', '$\\sqrt{\\kappa/I}$', '$2\\pi\\sqrt{I/\\kappa}$', 'Exact SHM even at large angles (Hookean torque $\\tau = -\\kappa\\theta$)'],
    ['Anharmonic potential $V = c|x|^{2p}$', 'Amplitude-dependent', '$T \\propto E^{\\frac{1}{2p}-\\frac{1}{2}}$', 'For $V = \\frac{1}{4}kx^4$ ($p=2$): $T \\propto E^{-1/4}$'],
  ]
)}

${key('For any symmetric anharmonic potential $V(x) = cx^n$ ($n$ even), dimensional/integral scaling gives $T = 4\\sqrt{\\frac{m}{2}}\\int_0^{(E/c)^{1/n}} \\frac{dx}{\\sqrt{E-cx^n}} \\propto E^{\\frac{1}{n}-\\frac{1}{2}}$. For $n=2$ (SHM), the exponent is $0$; for $n=4$, the exponent is $-1/4$.')}
${trap('For a particle in SHM, kinetic energy and potential energy oscillate at frequency $2\\omega_0$ (period $T/2$), NOT $\\omega_0$. Displacement, velocity, and acceleration all oscillate at $\\omega_0$.')}

<h3 data-sec="Superposition & Lissajous Figures">2. Superposition &amp; Lissajous Figures</h3>
${C('When multiple collinear SHMs of the same frequency superpose, add them as rotating phasors (vectors in the complex plane): $A_R e^{i\\phi_R} = \\sum_j A_j e^{i\\phi_j}$. When two orthogonal SHMs $x(t)$ and $y(t)$ act simultaneously, eliminating $t$ yields a closed **Lissajous figure** whenever $\\omega_x/\\omega_y$ is rational.')}

${bento(
  span(6, F('Collinear Phasor Sum', '$A_R^2 = \\left(\\sum A_j\\cos\\phi_j\\right)^2 + \\left(\\sum A_j\\sin\\phi_j\\right)^2$', 'Phase: tan φR = (Σ Aj sin φj) / (Σ Aj cos φj)')),
  span(6, F('AM Wave Sidebands', '$a(1+\\cos\\omega_1 t)\\cos\\omega_2 t = a\\cos\\omega_2 t + \\frac{a}{2}\\cos(\\omega_2\\pm\\omega_1)t$', 'Three frequencies: ω₂, ω₂ + ω₁, ω₂ − ω₁')),
  span(6, F('1:1 Orthogonal SHM', '$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{2xy}{ab}\\cos\\phi = \\sin^2\\phi$', 'φ = 0, π → line; φ = π/2, a=b → circle')),
  span(6, F('Beats Frequency', '$f_{\\text{beat}} = |f_1 - f_2|$', 'Envelope frequency is |ω₁ − ω₂|/2')),
)}

<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lissajous figures for 1:1 and 2:1 frequency ratios">
  <!-- Panel 1: 1:1 phi=0 -->
  <rect x="8" y="8" width="124" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="70" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">1:1, φ = 0</text>
  <line x1="26" y1="78" x2="114" y2="78" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="70" y1="36" x2="70" y2="120" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="36" y1="112" x2="104" y2="44" stroke="#4f46e5" stroke-width="2.2"/>
  <text x="70" y="138" text-anchor="middle" font-size="9" fill="#475569">Line (y = +bx/a)</text>

  <!-- Panel 2: 1:1 phi=pi/2 -->
  <rect x="142" y="8" width="124" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="204" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">1:1, φ = π/2</text>
  <line x1="160" y1="78" x2="248" y2="78" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="204" y1="36" x2="204" y2="120" stroke="#cbd5e1" stroke-width="1"/>
  <ellipse cx="204" cy="78" rx="34" ry="34" fill="none" stroke="#0891b2" stroke-width="2.2"/>
  <text x="204" y="138" text-anchor="middle" font-size="9" fill="#475569">Circle (if a = b)</text>

  <!-- Panel 3: 1:1 phi=pi/4 -->
  <rect x="276" y="8" width="124" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="338" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">1:1, φ = π/4</text>
  <line x1="294" y1="78" x2="382" y2="78" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="338" y1="36" x2="338" y2="120" stroke="#cbd5e1" stroke-width="1"/>
  <ellipse cx="338" cy="78" rx="38" ry="18" transform="rotate(-38 338 78)" fill="none" stroke="#d97706" stroke-width="2.2"/>
  <text x="338" y="138" text-anchor="middle" font-size="9" fill="#475569">Oblique Ellipse</text>

  <!-- Panel 4: 2:1 phi=0 (figure-8) -->
  <rect x="410" y="8" width="124" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="472" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">2:1, φ = 0</text>
  <line x1="428" y1="78" x2="516" y2="78" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="472" y1="36" x2="472" y2="120" stroke="#cbd5e1" stroke-width="1"/>
  <path d="M 472 78 C 504 54, 510 38, 472 38 C 434 38, 440 54, 472 78 C 504 102, 510 118, 472 118 C 434 118, 440 102, 472 78 Z" fill="none" stroke="#db2777" stroke-width="2.1"/>
  <text x="472" y="138" text-anchor="middle" font-size="9" fill="#475569">Figure-8 Loop</text>

  <!-- Panel 5: 2:1 parabola -->
  <rect x="544" y="8" width="128" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="608" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">2:1, φ = π/2 (or π)</text>
  <line x1="562" y1="78" x2="654" y2="78" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="608" y1="36" x2="608" y2="120" stroke="#cbd5e1" stroke-width="1"/>
  <path d="M 574 112 Q 608 18 642 112" fill="none" stroke="#16a34a" stroke-width="2.3"/>
  <text x="608" y="138" text-anchor="middle" font-size="9" fill="#475569">Parabola (cos 2θ)</text>
</svg>

${trap('In 2:1 Lissajous problems, always check whether the two waves use $\\sin$ or $\\cos$! For $y_1 = a\\cos 2\\omega t$ and $y_2 = b\\cos(\\omega t + \\pi) = -b\\cos\\omega t$, use $\\cos 2\\omega t = 2\\cos^2\\omega t - 1 \\implies y_1 = a(2y_2^2/b^2 - 1)$, a **parabola** opening along $+y_1$.')}

<h3 data-sec="Damped Harmonic Oscillator">3. Damped Harmonic Oscillator</h3>
${C('Adding a linear viscous drag force $F_d = -b\\dot{x}$ to a spring-mass system yields the standard damped equation $\\ddot{x} + 2\\beta\\dot{x} + \\omega_0^2 x = 0$, where $\\beta = b/(2m)$ is the damping parameter and $\\omega_0 = \\sqrt{k/m}$ is the undamped natural frequency. Trying $x = e^{rt}$ gives the characteristic equation $r^2 + 2\\beta r + \\omega_0^2 = 0$, with roots $r = -\\beta \\pm \\sqrt{\\beta^2 - \\omega_0^2}$.')}

${T(
  ['Regime', 'Condition', 'General Solution $x(t)$', 'Physical Behavior'],
  [
    ['Underdamped', '$\\beta < \\omega_0\\; (b < 2\\sqrt{km})$', '$A e^{-\\beta t}\\cos(\\omega_d t + \\phi)$', 'Oscillates with decaying amplitude; $\\omega_d = \\sqrt{\\omega_0^2 - \\beta^2} < \\omega_0$'],
    ['Critically damped', '$\\beta = \\omega_0\\; (b = 2\\sqrt{km})$', '$(C_1 + C_2 t)e^{-\\omega_0 t}$', 'Fastest return to equilibrium without overshoot'],
    ['Overdamped', '$\\beta > \\omega_0\\; (b > 2\\sqrt{km})$', '$C_1 e^{-\\gamma_1 t} + C_2 e^{-\\gamma_2 t}$', 'Slow, non-oscillatory exponential crawl to zero'],
  ]
)}

<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Damped harmonic oscillator regimes">
  <defs>
    <marker id="osc-da" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="149" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="56" y1="98" x2="640" y2="98" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-da)"/>
  <line x1="60" y1="146" x2="60" y2="24" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-da)"/>
  <text x="646" y="102" font-size="10" fill="#334155">t</text>
  <text x="42" y="34" font-size="10" fill="#334155">x(t)</text>
  <text x="42" y="46" font-size="9" fill="#475569">x₀</text>
  <!-- Exponential envelope -->
  <path d="M 60 36 Q 220 72, 620 94" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Underdamped -->
  <path d="M 60 36 C 95 36, 118 134, 152 134 C 186 134, 210 66, 244 66 C 278 66, 302 120, 336 120 C 370 120, 394 82, 428 82 C 462 82, 486 108, 520 108 C 554 108, 580 94, 620 97" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Critically damped -->
  <path d="M 60 36 C 110 38, 156 92, 260 97 L 620 98" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <!-- Overdamped -->
  <path d="M 60 36 C 140 44, 260 76, 460 91 L 620 95" fill="none" stroke="#dc2626" stroke-width="2.1" stroke-dasharray="6,3"/>
  <!-- Legend -->
  <line x1="408" y1="34" x2="432" y2="34" stroke="#4f46e5" stroke-width="2.2"/>
  <text x="438" y="37" font-size="9.5" fill="#1e293b">Underdamped (β &lt; ω₀)</text>
  <line x1="408" y1="50" x2="432" y2="50" stroke="#16a34a" stroke-width="2.2"/>
  <text x="438" y="53" font-size="9.5" fill="#1e293b">Critically damped (β = ω₀)</text>
  <line x1="408" y1="66" x2="432" y2="66" stroke="#dc2626" stroke-width="2.1" stroke-dasharray="6,3"/>
  <text x="438" y="69" font-size="9.5" fill="#1e293b">Overdamped (β &gt; ω₀)</text>
</svg>

${bento(
  span(6, F('Damped Frequency', '$\\omega_d = \\sqrt{\\omega_0^2 - \\beta^2},\\quad \\beta = \\frac{b}{2m}$', 'Always less than undamped ω₀')),
  span(6, F('Energy Decay &amp; Lifetime', '$E(t) = E_0 e^{-2\\beta t} = E_0 e^{-t/\\tau}$', 'Energy lifetime τ = 1/(2β) = m/b')),
  span(6, F('Quality Factor (Q)', '$Q = \\omega_0\\tau = \\frac{\\omega_0}{2\\beta} = \\frac{\\sqrt{km}}{b}$', 'High Q = light damping, sharp resonance')),
  span(6, F('Logarithmic Decrement', '$\\Lambda = \\ln\\left(\\frac{x_n}{x_{n+1}}\\right) = \\beta T_d \\approx \\frac{\\pi}{Q}$', 'Measures amplitude drop per cycle')),
)}

${key('In the equation $\\alpha\\ddot{y} + \\beta\\dot{y} + \\gamma y = 0$, increasing $\\gamma$ while holding $\\alpha, \\beta$ fixed increases $\\omega_0 = \\sqrt{\\gamma/\\alpha}$, which **increases** $\\omega_d$ and **increases** $Q = \\sqrt{\\alpha\\gamma}/\\beta$, while the damping decay constant $\\beta/(2\\alpha)$ stays unchanged.')}

<h3 data-sec="Forced (Driven) Oscillator & Resonance">4. Forced (Driven) Oscillator &amp; Resonance</h3>
${C('Under a harmonic driving force $F(t) = F_0\\cos(\\omega t)$, the steady-state response is $x(t) = A(\\omega)\\cos(\\omega t - \\delta)$, where the displacement **lags** the driving force by phase angle $\\delta$. Transient damped terms die out as $e^{-\\beta t}$, leaving only the forced steady state.')}

${bento(
  span(12, F('Steady-State Amplitude &amp; Phase Lag', '$A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\beta\\omega)^2}},\\qquad \\tan\\delta = \\frac{2\\beta\\omega}{\\omega_0^2 - \\omega^2}$', '0 < δ < π; δ = π/2 exactly at ω = ω₀')),
  span(6, F('Amplitude Resonance Freq', '$\\omega_A = \\sqrt{\\omega_0^2 - 2\\beta^2} < \\omega_d < \\omega_0$', 'Exists only if ω₀² > 2β² (Q > 1/√2)')),
  span(6, F('Velocity &amp; Power Resonance', '$\\omega_v = \\omega_0,\\qquad \\Delta\\omega_{\\text{FWHM}} = 2\\beta = \\frac{\\omega_0}{Q}$', 'Peak average power at ω = ω₀')),
)}

<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Forced oscillator amplitude resonance and phase lag curves">
  <defs>
    <marker id="osc-fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <!-- Left: Amplitude A(w) -->
  <rect x="8" y="8" width="328" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="172" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Amplitude Resonance A(ω)</text>
  <line x1="40" y1="138" x2="316" y2="138" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-fa)"/>
  <line x1="44" y1="142" x2="44" y2="32" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-fa)"/>
  <line x1="176" y1="138" x2="176" y2="34" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- High Q -->
  <path d="M 44 120 Q 130 116, 152 78 Q 166 36, 174 44 Q 186 80, 212 118 Q 256 132, 310 135" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Low Q -->
  <path d="M 44 120 Q 112 108, 154 96 Q 190 96, 228 118 Q 270 130, 310 134" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="176" y="152" text-anchor="middle" font-size="9" fill="#475569">ω₀</text>
  <text x="150" y="152" text-anchor="middle" font-size="8.5" fill="#4f46e5">ωA</text>
  <text x="238" y="48" font-size="9" fill="#4f46e5">Light damping (high Q)</text>
  <text x="220" y="88" font-size="9" fill="#d97706">Heavy damping</text>

  <!-- Right: Phase Lag delta(w) -->
  <rect x="348" y="8" width="324" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Phase Lag δ(ω)</text>
  <line x1="380" y1="138" x2="656" y2="138" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-fa)"/>
  <line x1="384" y1="142" x2="384" y2="32" stroke="#64748b" stroke-width="1.2" marker-end="url(#osc-fa)"/>
  <line x1="384" y1="88" x2="650" y2="88" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="384" y1="38" x2="650" y2="38" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="516" y1="138" x2="516" y2="38" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- High Q phase -->
  <path d="M 384 137 L 486 134 Q 510 130, 516 88 Q 522 46, 546 41 L 648 39" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Low Q phase -->
  <path d="M 384 136 Q 460 124, 516 88 Q 572 52, 648 41" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="372" y="91" text-anchor="end" font-size="9" fill="#334155">π/2</text>
  <text x="372" y="42" text-anchor="end" font-size="9" fill="#334155">π</text>
  <text x="372" y="140" text-anchor="end" font-size="9" fill="#334155">0</text>
  <text x="516" y="152" text-anchor="middle" font-size="9" fill="#475569">ω₀</text>
</svg>

<h3 data-sec="Coupled Oscillators & Normal Modes">5. Coupled Oscillators &amp; Normal Modes</h3>
${C('Two identical masses $m$ connected to fixed walls by springs $k$ and coupled to each other by a central spring $k_c$ obey $m\\ddot{x}_1 = -kx_1 - k_c(x_1 - x_2)$ and $m\\ddot{x}_2 = -kx_2 + k_c(x_1 - x_2)$. Introducing normal coordinates $q_1 = x_1 + x_2$ and $q_2 = x_1 - x_2$ decouples the system into two independent SHMs.')}

<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coupled two-mass spring system normal modes">
  <!-- Mode 1 -->
  <rect x="8" y="8" width="328" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="172" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Symmetric Mode: ω₁ = √(k/m)</text>
  <rect x="24" y="44" width="8" height="44" fill="#475569"/>
  <rect x="312" y="44" width="8" height="44" fill="#475569"/>
  <line x1="32" y1="66" x2="96" y2="66" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>
  <rect x="96" y="50" width="36" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="114" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">m</text>
  <line x1="132" y1="66" x2="212" y2="66" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="172" y="59" text-anchor="middle" font-size="8.5" fill="#475569">k_c (unstretched)</text>
  <rect x="212" y="50" width="36" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="230" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">m</text>
  <line x1="248" y1="66" x2="312" y2="66" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="114" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">→</text>
  <text x="230" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">→</text>

  <!-- Mode 2 -->
  <rect x="348" y="8" width="324" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Antisymmetric Mode: ω₂ = √((k + 2k_c)/m)</text>
  <rect x="364" y="44" width="8" height="44" fill="#475569"/>
  <rect x="648" y="44" width="8" height="44" fill="#475569"/>
  <line x1="372" y1="66" x2="436" y2="66" stroke="#db2777" stroke-width="2" stroke-dasharray="4,3"/>
  <rect x="436" y="50" width="36" height="32" rx="4" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
  <text x="454" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">m</text>
  <line x1="472" y1="66" x2="548" y2="66" stroke="#db2777" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="510" y="59" text-anchor="middle" font-size="8.5" fill="#831843">k_c (max stretch)</text>
  <rect x="548" y="50" width="36" height="32" rx="4" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
  <text x="566" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">m</text>
  <line x1="584" y1="66" x2="648" y2="66" stroke="#db2777" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="454" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#db2777">→</text>
  <text x="566" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#db2777">←</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Anharmonic Scaling [JAM PH 2026 NAT]',
  'A particle of mass $m$ moves in 1D with total energy $E = \\frac{1}{2}m\\dot{x}^2 + \\frac{1}{4}kx^4$. If $T \\propto E^{-1/n}$, find the integer $n$.',
  'For $V(x) = cx^p$ with $p = 4$, the turning point is $x_m = (E/c)^{1/4}$. Substitute $u = x/x_m$ into $T = 4\\sqrt{\\frac{m}{2}}\\int_0^{x_m}\\frac{dx}{\\sqrt{E-cx^4}}$:<br>$T \\propto \\frac{x_m}{\\sqrt{E}} \\propto E^{1/4 - 1/2} = E^{-1/4} \\implies \\mathbf{n = 4}$.'
)}

${ex('2. Vertical Spring Stretch [JAM PH 2026 MCQ]',
  'A mass attached to a vertical massless spring stretches it by $\\Delta x$ and oscillates with $T = 0.2\\,\\text{s}$. Find $\\Delta x$ in cm ($g = 9.8\\,\\text{m/s}^2$).',
  'At equilibrium, $mg = k\\Delta x \\implies m/k = \\Delta x/g$. Hence $T = 2\\pi\\sqrt{\\Delta x/g}$.<br>$\\Delta x = \\frac{gT^2}{4\\pi^2} = \\frac{9.8 \\times 0.04}{39.48} \\approx 0.00993\\,\\text{m} \\approx 1\\,\\text{cm}$ (check exact option rounding in exam).'
)}

${ex('3. Critical Damping Mass [JAM PH 2023 NAT]',
  'A spring-mass system has $m = 0.5\\,\\text{kg}$, $k = 2\\,\\text{N/m}$, and drag coefficient $b = 3\\,\\text{kg/s}$. Find the additional mass $\\Delta m$ needed for critical damping.',
  'Critical damping condition: $b = 2\\sqrt{k M} \\implies M = \\frac{b^2}{4k} = \\frac{9}{8} = 1.125\\,\\text{kg}$.<br>Additional mass required: $\\Delta m = M - m = 1.125 - 0.5 = \\mathbf{0.625\\,\\text{kg}}$.'
)}

${ex('4. Pendulum in Accelerating Elevator [JAM PH 2023 NAT]',
  'A simple pendulum has period $T_0$ in a stationary elevator and $T_1$ when accelerating upward at $a = 0.2g$. Find $T_0/T_1$.',
  'Upward acceleration increases effective gravity to $g_{\\text{eff}} = g + 0.2g = 1.2g$.<br>$\\frac{T_0}{T_1} = \\sqrt{\\frac{g_{\\text{eff}}}{g}} = \\sqrt{1.2} \\approx \\mathbf{1.10}$.'
)}

${ex('5. 2:1 Lissajous Curve [JAM PH 2025 MCQ]',
  'Two orthogonal SHMs are $y_1 = a\\cos 2\\omega t$ and $y_2 = b\\cos(\\omega t + \\pi)$. Identify the resultant trajectory.',
  '$y_2 = -b\\cos\\omega t \\implies \\cos\\omega t = -y_2/b$. Using $\\cos 2\\omega t = 2\\cos^2\\omega t - 1$:<br>$y_1 = a\\left(\\frac{2y_2^2}{b^2} - 1\\right)$, which is a **parabola** with vertex at $(y_1, y_2) = (-a, 0)$.'
)}

${ex('6. AM Radiation Frequencies [JAM PH 2022 MSQ]',
  'The electric field of an EM wave is $E = a(1 + \\cos\\omega_1 t)\\cos\\omega_2 t$. Which angular frequencies are present?',
  'Using $\\cos\\omega_1 t\\cos\\omega_2 t = \\frac{1}{2}[\\cos(\\omega_2 + \\omega_1)t + \\cos(\\omega_2 - \\omega_1)t]$:<br>$E = a\\cos\\omega_2 t + \\frac{a}{2}\\cos(\\omega_2 + \\omega_1)t + \\frac{a}{2}\\cos(\\omega_2 - \\omega_1)t$. Present frequencies: $\\mathbf{\\omega_2,\\; \\omega_2 + \\omega_1,\\; \\omega_2 - \\omega_1}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM PH exam', [
  'Check whether the problem defines damping as $2\\beta\\dot{x}$ or $\\gamma\\dot{x}$ — always write $b/2m$ explicitly.',
  'Critical damping shortcut: $b_c = 2\\sqrt{km}$. Underdamped if $b < b_c$, overdamped if $b > b_c$.',
  'Frequency ordering in forced oscillations: $\\omega_A = \\sqrt{\\omega_0^2 - 2\\beta^2} < \\omega_d = \\sqrt{\\omega_0^2 - \\beta^2} < \\omega_v = \\omega_0$.',
  'Energy and power decay as $e^{-2\\beta t}$ (twice as fast as amplitude $e^{-\\beta t}$).',
  'For Lissajous curves, check $\\sin$ vs $\\cos$ and any $\\pi$ phase shift before eliminating $t$.',
])}
{{CTA}}`
