import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision on waves: 1D wave equation, phase vs group velocity, dispersion relations, standing waves on strings and organ pipes, beats, Doppler effect, wave energy, impedance, and reflection/transmission coefficients.',
  refs: ['H. J. Pain — The Physics of Waves & Vibrations', 'N. K. Bajaj — The Physics of Waves and Oscillations', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Wave equation, travelling-wave criteria, phase & group velocity, dispersion (normal vs anomalous, Cauchy, 1D lattice, relativistic/waveguide), superposition & beats, standing waves on strings & organ pipes (open/closed), Doppler effect for sound, wave energy/power/intensity, characteristic impedance, reflection & transmission coefficients',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '17 tagged (9 MCQ · 5 MSQ · 3 NAT)'],
  ['Top Subtopic', 'Phase & group velocity (9 / 17 = 53%)'],
  ['Next Focus', 'Wave equation & standing waves (5 PYQs)'],
  ['Traps', 'dω/dk vs ω/k · open vs closed nodes · pulse width'],
])}

${MAP('Big-Picture Concept Map — Waves in IIT JAM PH', `<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jw-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="114" height="62" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="65" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Wave Equation</text>
  <text x="65" y="75" text-anchor="middle" font-size="9.5" fill="#4338ca">f(x ± vt) · PDE</text>
  <text x="65" y="88" text-anchor="middle" font-size="9" fill="#6366f1">5 PYQs</text>

  <line x1="122" y1="65" x2="144" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#jw-arr)"/>

  <rect x="148" y="34" width="122" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="209" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">v_p, v_g &amp; Dispersion</text>
  <text x="209" y="75" text-anchor="middle" font-size="9.5" fill="#047857">ω/k vs dω/dk · n(λ)</text>
  <text x="209" y="88" text-anchor="middle" font-size="9" fill="#10b981">9 PYQs (HIGHEST)</text>

  <line x1="270" y1="65" x2="292" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#jw-arr)"/>

  <rect x="296" y="34" width="118" height="62" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="355" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">Standing Waves</text>
  <text x="355" y="75" text-anchor="middle" font-size="9.5" fill="#c2410c">Strings · Pipes · Beats</text>
  <text x="355" y="88" text-anchor="middle" font-size="9" fill="#ea580c">Nodes &amp; Antinodes</text>

  <line x1="414" y1="65" x2="436" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#jw-arr)"/>

  <rect x="440" y="34" width="106" height="62" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="493" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">Doppler Effect</text>
  <text x="493" y="75" text-anchor="middle" font-size="9.5" fill="#be185d">Sound · v_PS(t)</text>
  <text x="493" y="88" text-anchor="middle" font-size="9" fill="#ec4899">2 PYQs</text>

  <line x1="546" y1="65" x2="568" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#jw-arr)"/>

  <rect x="572" y="34" width="100" height="62" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="622" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">Energy &amp; R, T</text>
  <text x="622" y="75" text-anchor="middle" font-size="9.5" fill="#0369a1">Z = √(Tμ) · I ∝ A²</text>
  <text x="622" y="88" text-anchor="middle" font-size="9" fill="#0284c7">1 PYQ</text>

  <text x="340" y="118" text-anchor="middle" font-size="9.5" fill="#64748b">Exam strategy: Master dispersion derivations (ω(k) and n(λ)) first — they account for over half of all wave PYQs in IIT JAM PH.</text>
</svg>`, 'Exam-weighted roadmap of all five core wave subtopics in IIT JAM Physics.')}

<h3 data-sec="Wave Equation & Travelling Waves">1. Wave Equation &amp; Travelling Waves</h3>
${C('A one-dimensional non-dispersive wave propagates without changing shape at speed $v$ along the $x$-axis if and only if its displacement $y(x,t)$ satisfies the <b>classical 1D wave equation</b>.')}
${bento(
  span(6, F('1D classical wave equation', '$\\frac{\\partial^2 y}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 y}{\\partial t^2}$', 'General d\'Alembert solution: $y = f(x - vt) + g(x + vt)$')),
  span(6, F('Harmonic travelling wave', '$y(x,t) = A \\sin(kx \\mp \\omega t + \\phi_0)$', '$-$ sign: $+x$ direction · $+$ sign: $-x$ direction'))
)}
${bento(
  span(4, F('Wave speed (string)', '$v = \\sqrt{\\frac{T}{\\mu}}$', '$T$: tension, $\\mu$: mass/length')),
  span(4, F('Sound in gas (Laplace)', '$v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$', '$\\gamma = C_p/C_v$ (adiabatic)')),
  span(4, F('Longitudinal in solid', '$v = \\sqrt{\\frac{Y}{\\rho}}$', '$Y$: Young\'s modulus'))
)}
${DEF('Travelling-wave criterion (MSQ favourite — JAM 2023, 2025)', 'Any twice-differentiable function $y(x,t) = f(kx \\mp \\omega t)$ with finite, real values for all $(x,t) \\in \\mathbb{R}^2$ represents a travelling wave moving at $v = \\omega/k$. Examples: $A e^{-b(x-vt)^2}$, $A/(1+(x+vt)^2)$, $A\\cos(kx-\\omega t)$. Functions like $(x-vt)^2$ diverge as $|x|\\to\\infty$ and are <b>not</b> physically bounded waves.')}
${key('For a harmonic wave, $k = 2\\pi/\\lambda$, $\\omega = 2\\pi f = 2\\pi/T$, and $v = f\\lambda = \\omega/k$. Particle velocity is $v_y = \\partial y/\\partial t$, while slope is $\\partial y/\\partial x$. They are linked by $v_y = -v(\\partial y/\\partial x)$ for a $+x$ wave.')}
${trap('Not every function of $x$ and $t$ with a minus sign is a travelling wave: $f(x^2 - v^2 t^2) = f((x-vt)(x+vt))$ is a product of opposite-moving arguments and does <b>not</b> preserve shape, so it fails the 1D wave equation.')}

<h3 data-sec="Phase Velocity, Group Velocity & Dispersion">2. Phase Velocity, Group Velocity &amp; Dispersion</h3>
${C('When a medium has a frequency-dependent wave speed, different harmonic components travel at different speeds (<b>dispersion</b>). A localized wave packet moves its <b>envelope</b> (energy and information) at the <b>group velocity</b> $v_g$, while individual crests move at the <b>phase velocity</b> $v_p$.')}
${bento(
  span(6, F('Phase velocity', '$v_p = \\frac{\\omega}{k} = \\frac{c}{n(\\lambda)}$', 'Speed of constant-phase planes (crests)')),
  span(6, F('Group velocity', '$v_g = \\frac{d\\omega}{dk} = v_p + k\\frac{dv_p}{dk}$', 'Speed of wave-packet envelope &amp; energy'))
)}
${bento(
  span(6, F('In terms of wavelength λ', '$v_g = v_p - \\lambda\\frac{dv_p}{d\\lambda}$', 'Since $k = 2\\pi/\\lambda \\implies k\\frac{d}{dk} = -\\lambda\\frac{d}{d\\lambda}$')),
  span(6, F('In terms of refractive index n(λ)', '$v_g = \\frac{c}{n - \\lambda\\frac{dn}{d\\lambda}} = \\frac{c}{n_g}$', 'Group index $n_g = n - \\lambda\\,dn/d\\lambda$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 182" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Panel (a): omega vs k -->
  <rect x="8" y="8" width="322" height="166" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="169" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(a) Dispersion Relation ω(k) = √(k²c² + a²)</text>
  <!-- Axes -->
  <line x1="48" y1="146" x2="306" y2="146" stroke="#334155" stroke-width="1.4"/>
  <line x1="48" y1="146" x2="48" y2="38" stroke="#334155" stroke-width="1.4"/>
  <text x="310" y="150" font-size="10" fill="#334155">k</text>
  <text x="42" y="36" font-size="10" fill="#334155" text-anchor="end">ω</text>
  <!-- Light line omega = ck -->
  <line x1="48" y1="146" x2="290" y2="46" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="275" y="45" font-size="8.5" fill="#64748b">ω = ck</text>
  <!-- Curve sqrt(k^2 + a^2) -->
  <path d="M48,112 Q120,108 180,82 T295,44" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="42" y="115" font-size="9" fill="#2563eb" text-anchor="end">a</text>
  <!-- Point P on curve -->
  <circle cx="176" cy="84" r="3.8" fill="#dc2626"/>
  <!-- Chord from origin (v_p) -->
  <line x1="48" y1="146" x2="176" y2="84" stroke="#059669" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="115" y="128" font-size="9" font-weight="600" fill="#059669">slope = v_p = ω/k</text>
  <!-- Tangent at P (v_g) -->
  <line x1="120" y1="104" x2="245" y2="60" stroke="#dc2626" stroke-width="1.6"/>
  <text x="200" y="96" font-size="9" font-weight="600" fill="#dc2626">tangent = v_g = dω/dk</text>
  <text x="169" y="164" text-anchor="middle" font-size="9" fill="#64748b">Here v_p &gt; c and v_g &lt; c, with v_p · v_g = c²</text>

  <!-- Panel (b): v_p and v_g vs k -->
  <rect x="350" y="8" width="322" height="166" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="511" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(b) v_p(k) and v_g(k) for ω = √(k² + a²)</text>
  <!-- Axes -->
  <line x1="392" y1="146" x2="650" y2="146" stroke="#334155" stroke-width="1.4"/>
  <line x1="392" y1="146" x2="392" y2="38" stroke="#334155" stroke-width="1.4"/>
  <text x="654" y="150" font-size="10" fill="#334155">k</text>
  <text x="386" y="42" font-size="10" fill="#334155" text-anchor="end">v</text>
  <!-- Horizontal asymptote v = 1 (or c) -->
  <line x1="392" y1="92" x2="646" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="386" y="95" font-size="9.5" fill="#475569" text-anchor="end">1</text>
  <!-- v_g = k / sqrt(k^2 + a^2): starts at 0, increases to 1 -->
  <path d="M392,146 Q430,104 510,97 T642,94" fill="none" stroke="#dc2626" stroke-width="2.1"/>
  <text x="592" y="112" font-size="9.5" font-weight="700" fill="#dc2626">v_g = k/√(k²+a²)</text>
  <!-- v_p = sqrt(k^2 + a^2) / k: starts high, decreases to 1 -->
  <path d="M408,42 Q435,76 510,86 T642,90" fill="none" stroke="#059669" stroke-width="2.1"/>
  <text x="545" y="69" font-size="9.5" font-weight="700" fill="#059669">v_p = √(k²+a²)/k</text>
  <text x="511" y="164" text-anchor="middle" font-size="9" fill="#64748b">As k → ∞, both v_p and v_g → 1 (or c); at k = 0, v_g = 0.</text>
</svg>
</div>

${T(['System / Medium', 'Dispersion Relation ω(k)', 'Phase Velocity v_p', 'Group Velocity v_g', 'Relation'], [
  ['Non-dispersive (string, sound)', '$\\omega = vk$', '$v$', '$v$', '$v_g = v_p$'],
  ['Non-relativistic free particle', '$\\omega = \\frac{\\hbar k^2}{2m}$', '$\\frac{\\hbar k}{2m} = \\frac{v}{2}$', '$\\frac{\\hbar k}{m} = v$', '$v_p / v_g = \\mathbf{1/2}$'],
  ['Relativistic / waveguide / plasma', '$\\omega = \\sqrt{k^2 c^2 + \\omega_0^2}$', '$\\frac{\\omega}{k} > c$', '$\\frac{kc^2}{\\omega} < c$', '$v_p v_g = c^2$'],
  ['Deep-water gravity waves', '$\\omega = \\sqrt{gk}$', '$\\sqrt{g/k}$', '$\\frac{1}{2}\\sqrt{g/k}$', '$v_g = \\frac{1}{2}v_p$'],
  ['Capillary waves (surface tension)', '$\\omega = \\sqrt{\\frac{\\sigma}{\\rho}k^3}$', '$\\sqrt{\\sigma k/\\rho}$', '$\\frac{3}{2}\\sqrt{\\sigma k/\\rho}$', '$v_g = \\frac{3}{2}v_p$'],
  ['1D monatomic crystal (spacing $d$)', '$\\omega = \\omega_m |\\sin(kd/2)|$', '$\\frac{\\omega_m}{k}\\sin(kd/2)$', '$\\frac{\\omega_m d}{2}\\cos(kd/2)$', 'Normal ($v_g < v_p$)'],
])}
${VS('Normal vs Anomalous Dispersion',
  '<b>Normal dispersion:</b> $\\frac{dn}{d\\lambda} &lt; 0$ (i.e. $n$ decreases with $\\lambda$, e.g. Cauchy glass $n = A + B/\\lambda^2$). Then $v_p$ increases with $\\lambda$, so $\\frac{dv_p}{d\\lambda} &gt; 0 \\implies \\mathbf{v_g &lt; v_p}$.',
  '<b>Anomalous dispersion:</b> $\\frac{dn}{d\\lambda} &gt; 0$ (near absorption resonances). Then $\\frac{dv_p}{d\\lambda} &lt; 0 \\implies \\mathbf{v_g &gt; v_p}$ (can even exceed $c$ in narrow bands, though signal speed $\\le c$).'
)}

<h3 data-sec="Superposition, Wave Packets & Beats">3. Superposition, Wave Packets &amp; Beats</h3>
${C('Superposing two harmonic waves of equal amplitude $A$ and slightly different $(\\omega, k)$ produces a <b>carrier wave</b> modulated by a slowly varying <b>envelope</b> (beats in time, wave packet in space).')}
${bento(
  span(12, F('Superposition of two equal-amplitude waves', '$y_1 + y_2 = 2A\\cos\\!\\left(\\frac{\\Delta k}{2}x - \\frac{\\Delta\\omega}{2}t\\right)\\sin(\\bar{k}x - \\bar{\\omega}t)$', 'Envelope speed $v_g = \\Delta\\omega/\\Delta k$ · Carrier speed $v_p = \\bar{\\omega}/\\bar{k}$'))
)}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="28" y1="64" x2="652" y2="64" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Upper & lower beat envelope -->
  <path d="M28,64 Q106,10 184,64 T340,64 T496,64 T652,64" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <path d="M28,64 Q106,118 184,64 T340,64 T496,64 T652,64" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <!-- Fast carrier wave inside envelope -->
  <path d="M28,64 L36,52 L44,76 L52,44 L60,84 L68,36 L76,92 L84,28 L92,98 L100,24 L106,102 L114,26 L122,98 L130,32 L138,92 L146,40 L154,84 L162,48 L170,76 L178,56 L184,64 L192,52 L200,76 L208,44 L216,84 L224,36 L232,92 L240,28 L248,98 L256,24 L262,102 L270,26 L278,98 L286,32 L294,92 L302,40 L310,84 L318,48 L326,76 L334,56 L340,64 L348,52 L356,76 L364,44 L372,84 L380,36 L388,92 L396,28 L404,98 L412,24 L418,102 L426,26 L434,98 L442,32 L450,92 L458,40 L466,84 L474,48 L482,76 L490,56 L496,64 L504,52 L512,76 L520,44 L528,84 L536,36 L544,92 L552,28 L560,98 L568,24 L574,102 L582,26 L590,98 L598,32 L606,92 L614,40 L622,84 L630,48 L638,76 L646,56 L652,64" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <!-- Annotations -->
  <text x="106" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Envelope: v_g = Δω/Δk</text>
  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#475569">Beat frequency: f_beat = |f₁ − f₂|  (two maxima per cycle of cos(Δωt/2))</text>
  <text x="580" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">Carrier: v_p = ω̄/k̄</text>
</svg>
</div>
${bento(
  span(6, F('Beat frequency', '$f_{\\text{beat}} = |f_1 - f_2|$', 'Intensity modulates at $\\Delta\\omega = 2\\pi f_{\\text{beat}}$')),
  span(6, F('Resultant intensity (coherent)', '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta$', '$I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$, $I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$'))
)}
${key('For $y_1 = A_0\\sin(kx - \\omega t)$ and $y_2 = A_0\\sin(\\alpha kx - \\beta\\omega t)$ (JAM 2024 Q29), the superposition produces beats if $\\alpha = \\beta$? No — if $\\alpha \\neq \\beta$ it is dispersive/non-uniform, while for $\\alpha = 1, \\beta \\neq 1$ it gives pure temporal beats with $f_{\\text{beat}} = |1-\\beta|f$.')}

<h3 data-sec="Standing Waves on Strings & Organ Pipes">4. Standing Waves on Strings &amp; Organ Pipes</h3>
${C('Superposing two identical waves travelling in <b>opposite directions</b> creates a standing wave: $y = 2A\\sin(kx)\\cos(\\omega t)$ (fixed ends at $x=0$) or $y = 2A\\cos(kx)\\sin(\\omega t)$ (antinode at $x=0$). All particles between two adjacent nodes oscillate <b>in phase</b>; particles across a node oscillate $\\pi$ out of phase.')}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 154" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Panel 1: String n=1,2,3 -->
  <rect x="8" y="6" width="322" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="169" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Clamped String (L = nλ_n/2)</text>
  <!-- n=1 -->
  <line x1="36" y1="54" x2="246" y2="54" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <path d="M36,54 Q141,28 246,54" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <path d="M36,54 Q141,80 246,54" fill="none" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
  <circle cx="36" cy="54" r="3" fill="#0f172a"/><circle cx="246" cy="54" r="3" fill="#0f172a"/>
  <text x="260" y="57" font-size="9.5" font-weight="600" fill="#1e293b">n=1 (f₁)</text>
  <!-- n=2 -->
  <line x1="36" y1="92" x2="246" y2="92" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <path d="M36,92 Q88.5,68 141,92 T246,92" fill="none" stroke="#059669" stroke-width="1.8"/>
  <path d="M36,92 Q88.5,116 141,92 T246,92" fill="none" stroke="#059669" stroke-width="1.1" stroke-dasharray="3,2"/>
  <circle cx="36" cy="92" r="3" fill="#0f172a"/><circle cx="141" cy="92" r="3" fill="#0f172a"/><circle cx="246" cy="92" r="3" fill="#0f172a"/>
  <text x="260" y="95" font-size="9.5" font-weight="600" fill="#065f46">n=2 (2f₁)</text>
  <!-- n=3 -->
  <line x1="36" y1="128" x2="246" y2="128" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <path d="M36,128 Q71,108 106,128 T176,128 T246,128" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="36" cy="128" r="3" fill="#0f172a"/><circle cx="106" cy="128" r="3" fill="#0f172a"/><circle cx="176" cy="128" r="3" fill="#0f172a"/><circle cx="246" cy="128" r="3" fill="#0f172a"/>
  <text x="260" y="131" font-size="9.5" font-weight="600" fill="#991b1b">n=3 (3f₁)</text>

  <!-- Panel 2: Organ Pipes -->
  <rect x="350" y="6" width="322" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="511" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Organ Pipes (Displacement Profile)</text>
  <!-- Closed pipe n=1 -->
  <rect x="372" y="38" width="120" height="32" fill="#fff7ed" stroke="#9a3412" stroke-width="1.5"/>
  <line x1="492" y1="38" x2="492" y2="70" stroke="#f8fafc" stroke-width="2.5"/>
  <path d="M372,54 Q432,40 492,38" fill="none" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M372,54 Q432,68 492,70" fill="none" stroke="#ea580c" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="380" y="57" font-size="8.5" font-weight="700" fill="#9a3412">N</text>
  <text x="480" y="57" font-size="8.5" font-weight="700" fill="#9a3412">A</text>
  <text x="506" y="57" font-size="9.2" font-weight="600" fill="#7c2d12">Closed: L=λ/4 (f₁, 3f₁, 5f₁)</text>
  <!-- Open pipe n=1 -->
  <rect x="372" y="88" width="120" height="32" fill="#eff6ff" stroke="#1e40af" stroke-width="1.5"/>
  <line x1="372" y1="88" x2="372" y2="120" stroke="#f8fafc" stroke-width="2.5"/>
  <line x1="492" y1="88" x2="492" y2="120" stroke="#f8fafc" stroke-width="2.5"/>
  <path d="M372,88 Q432,104 492,88" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <path d="M372,120 Q432,104 492,120" fill="none" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="378" y="107" font-size="8.5" font-weight="700" fill="#1e40af">A</text>
  <text x="428" y="107" font-size="8.5" font-weight="700" fill="#1e40af">N</text>
  <text x="480" y="107" font-size="8.5" font-weight="700" fill="#1e40af">A</text>
  <text x="506" y="107" font-size="9.2" font-weight="600" fill="#1e3a8a">Open: L=λ/2 (f₁, 2f₁, 3f₁)</text>
  <text x="511" y="138" text-anchor="middle" font-size="8.8" fill="#64748b">Pressure nodes = displacement antinodes (and vice versa)</text>
</svg>
</div>

${T(['System', 'Boundary Conditions', 'Allowed Harmonics', 'Frequency $f_n$', 'Adjacent Spacing'], [
  ['Clamped string ($L$)', 'N at both ends', 'All ($n = 1,2,3,\\dots$)', '$\\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$', '$\\Delta f = f_1$'],
  ['Open organ pipe ($L$)', 'A at both ends', 'All ($n = 1,2,3,\\dots$)', '$\\frac{nv}{2(L + 2e)}$', '$\\Delta f = f_1$'],
  ['Closed organ pipe ($L$)', 'N at closed, A at open', '<b>Odd only</b> ($n = 1,3,5,\\dots$)', '$\\frac{nv}{4(L + e)}$', '$\\Delta f = 2f_1$'],
])}
${trap('End correction $e \\approx 0.6 r$ (where $r$ is pipe radius) shifts the effective length to $L + e$ (closed) and $L + 2e$ (open). Also remember: in a standing wave $y(x,t) = 2A\\cos(kx)\\sin(\\omega t)$, the distance between consecutive nodes is $\\lambda/2$, and between a node and adjacent antinode is $\\lambda/4$.')}

<h3 data-sec="Doppler Effect (Sound)">5. Doppler Effect (Sound)</h3>
${C('When a sound source $S$ or observer $O$ moves relative to the medium (sound speed $v$), the observed frequency $f\'$ shifts because of wavelength compression (source moving) or change in relative encounter rate (observer moving).')}
${bento(
  span(8, F('General Doppler formula (sound)', '$f\' = f_0 \\left(\\frac{v \\pm v_O}{v \\mp v_S}\\right)$', 'Top sign: observer toward source · Bottom sign: source toward observer')),
  span(4, F('Radial component', '$v_S = \\vec{v}(t)\\cdot\\hat{r}_{SO}$', 'Only line-of-sight velocity shifts $f$'))
)}
${key('For an oscillating source $x(t) = a\\sin(\\omega t)$ observed from a point $P$ on the $y$-axis at distance $L$ (JAM 2024 Q39), the radial velocity component is $v_{PS}(t) = -v(t)\\sin\\theta = -v_0\\cos(\\omega t)\\frac{x(t)}{\\sqrt{x(t)^2+L^2}}$. The observed frequency is maximum when the source moves fastest <b>toward</b> $P$.')}

<h3 data-sec="Energy, Intensity, Impedance & Reflection">6. Wave Energy, Impedance, Reflection &amp; Transmission</h3>
${C('A harmonic wave carries both kinetic and potential energy. For a taut string, the <b>characteristic impedance</b> is $Z = \\sqrt{T\\mu} = \\mu v$. When a wave crosses a junction from impedance $Z_1$ to $Z_2$, both displacement $y$ and transverse force $T(\\partial y/\\partial x)$ are continuous.')}
${bento(
  span(4, F('Average power (string)', '$\\langle P \\rangle = \\frac{1}{2}\\mu \\omega^2 A^2 v$', '$= \\frac{1}{2}Z\\omega^2 A^2$')),
  span(4, F('Sound intensity', '$I = \\frac{1}{2}\\rho v \\omega^2 s_0^2 = \\frac{\\Delta P_0^2}{2\\rho v}$', 'Acoustic impedance $Z = \\rho v$')),
  span(4, F('Pulse width ratio', '$\\frac{w_2}{w_1} = \\frac{v_2}{v_1} = \\sqrt{\\frac{\\mu_1}{\\mu_2}}$', 'Same duration $\\Delta t = w/v$'))
)}

<div style="margin:8px 0;">
<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Junction line -->
  <line x1="340" y1="18" x2="340" y2="112" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="340" y="121" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Junction (Z₁ → Z₂)</text>
  <!-- Left string (light, thin) -->
  <line x1="28" y1="68" x2="340" y2="68" stroke="#334155" stroke-width="1.8"/>
  <text x="170" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">String 1: μ₁, Z₁ = √(Tμ₁)</text>
  <!-- Right string (heavy, thick) -->
  <line x1="340" y1="68" x2="652" y2="68" stroke="#0f172a" stroke-width="3.6"/>
  <text x="500" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">String 2: μ₂ &gt; μ₁, Z₂ &gt; Z₁</text>
  <!-- Incident pulse -->
  <path d="M56,68 L56,38 L108,38 L108,68" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <text x="82" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">A_i, w₁</text>
  <!-- Reflected pulse (inverted because Z2 > Z1) -->
  <path d="M220,68 L220,88 L272,88 L272,68" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2"/>
  <text x="246" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">r &lt; 0 (inverted)</text>
  <!-- Transmitted pulse (upright, narrower) -->
  <path d="M405,68 L405,46 L442,46 L442,68" fill="#dcfce7" fill-opacity="0.7" stroke="#059669" stroke-width="2"/>
  <text x="424" y="40" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">t &gt; 0, w₂ &lt; w₁</text>
  <text x="560" y="96" text-anchor="middle" font-size="8.8" fill="#475569">Conservation: R + T = 1</text>
</svg>
</div>

${bento(
  span(6, F('Amplitude coefficients', '$r = \\frac{Z_1 - Z_2}{Z_1 + Z_2},\\quad t = \\frac{2Z_1}{Z_1 + Z_2}$', 'Note: $1 + r = t$ (continuity of $y$)')),
  span(6, F('Energy / power coefficients', '$R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2,\\quad T = \\frac{4Z_1 Z_2}{(Z_1 + Z_2)^2}$', 'Always $R + T = 1$'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Group = phase velocity in a dispersive medium (JAM 2024 Q30)',
  'A medium has refractive index $n(\\lambda) = n_0 + \\frac{a}{\\lambda^2} - \\frac{b}{\\lambda^4}$. Find the wavelength $\\lambda$ where $v_g = v_p$.',
  'We have $v_p = c/n$ and $v_g = \\frac{c}{n - \\lambda\\,dn/d\\lambda}$. For $v_g = v_p$, we need $\\frac{dn}{d\\lambda} = 0$. Differentiating: $\\frac{dn}{d\\lambda} = -\\frac{2a}{\\lambda^3} + \\frac{4b}{\\lambda^5} = 0 \\implies 2a\\lambda^2 = 4b \\implies \\mathbf{\\lambda = \\sqrt{2b/a}}$.'
)}
${ex('2. Group velocity on a 1D crystal (JAM 2023 Q19)',
  'The phase velocity of transverse waves on a 1D crystal of atomic separation $d$ is $v_p = C\\frac{\\sin(kd/2)}{kd/2}$. Find $v_g$.',
  'First find $\\omega = k v_p = \\frac{2C}{d}\\sin\\!\\left(\\frac{kd}{2}\\right)$. Differentiate with respect to $k$: $v_g = \\frac{d\\omega}{dk} = \\frac{2C}{d}\\cdot\\frac{d}{2}\\cos\\!\\left(\\frac{kd}{2}\\right) = \\mathbf{C\\cos(kd/2)}$.'
)}
${ex('3. Non-relativistic free particle v_p / v_g (JAM 2025 Q09)',
  'For a non-relativistic free particle of mass $m$, what is the ratio of phase velocity to group velocity $v_p/v_g$?',
  'Using $E = \\hbar\\omega = \\frac{\\hbar^2 k^2}{2m}$, we get $\\omega = \\frac{\\hbar k^2}{2m}$. Thus $v_p = \\frac{\\omega}{k} = \\frac{\\hbar k}{2m}$ and $v_g = \\frac{d\\omega}{dk} = \\frac{\\hbar k}{m}$. Therefore $\\mathbf{v_p/v_g = 1/2}$.'
)}
${ex('4. Minimum frequency of a standing wave (JAM 2020 Q54)',
  'Two waves $y_1 = 5\\cos(kx - \\omega t)$ cm and $y_2 = 5\\cos(kx + \\omega t)$ cm superpose. At $x = 0$, particle speed is zero at $t = 0, 0.25, 0.5$ s. Find the minimum frequency.',
  '$y = 10\\cos(kx)\\cos(\\omega t)$. At $x = 0$, $v_y(0,t) = -10\\omega\\sin(\\omega t) = 0$ when $\\omega t = n\\pi$. Consecutive zeros are separated by $\\Delta t = \\frac{\\pi}{\\omega} = \\frac{T}{2} = 0.25$ s $\\implies T = 0.5$ s $\\implies \\mathbf{f_{\\min} = 2\\text{ Hz}}$.'
)}
${ex('5. Pulse width across a string junction (JAM 2023 Q49)',
  'A rectangular pulse of width $w_1 = 0.5$ cm travels from string 1 ($\\mu_1$) to string 2 ($\\mu_2$) under equal tension $T$. If the transmitted pulse has width $w_2 = 0.7$ cm, find $\\mu_1/\\mu_2$.',
  'The junction duration is identical for both pulses: $\\frac{w_1}{v_1} = \\frac{w_2}{v_2}$. Since $v = \\sqrt{T/\\mu}$, $\\frac{\\mu_1}{\\mu_2} = \\left(\\frac{v_2}{v_1}\\right)^2 = \\left(\\frac{w_2}{w_1}\\right)^2 = \\left(\\frac{0.7}{0.5}\\right)^2 = \\mathbf{1.96}$.'
)}
${ex('6. Closed organ pipe nodes (JAM 2022 Q57)',
  'A pipe of length $L = 1$ m is closed at one end and resonates at $f = 400$ Hz (sound speed $v = 320$ m/s). Find the number of nodes in the standing wave.',
  'Wavelength $\\lambda = v/f = 320/400 = 0.8$ m. For a closed pipe, $L = (2n-1)\\frac{\\lambda}{4} \\implies 1 = (2n-1)(0.2) \\implies 2n-1 = 5$ (5th harmonic = 2nd overtone). Number of displacement nodes = $n = \\mathbf{3}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check travelling-wave questions for boundedness and pure $(kx \\mp \\omega t)$ dependence.',
  'Always compute $v_g = d\\omega/dk$ directly; convert $n(\\lambda)$ to $v_g = c/(n - \\lambda\\,dn/d\\lambda)$ without dropping the minus sign.',
  'Remember: non-relativistic particle $v_p/v_g = 1/2$; relativistic/waveguide $\\omega = \\sqrt{k^2c^2+a^2}$ has $v_p v_g = c^2$.',
  'Closed organ pipe supports <b>odd harmonics only</b> ($f_1, 3f_1, 5f_1$); open pipe &amp; string support all harmonics.',
  'For string junctions under equal tension: $r = (\\sqrt{\\mu_1}-\\sqrt{\\mu_2})/(\\sqrt{\\mu_1}+\\sqrt{\\mu_2})$, $w_2/w_1 = \\sqrt{\\mu_1/\\mu_2}$, and $R + T = 1$.',
])}
{{CTA}}`
