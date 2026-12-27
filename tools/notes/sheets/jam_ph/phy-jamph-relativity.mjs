import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision of Special Relativity: Michelson–Morley, Lorentz transformations, spacetime intervals, time dilation, length contraction, velocity addition, Doppler effect, and relativistic dynamics.',
  refs: ['Griffiths — Introduction to Electrodynamics (Ch. 12)', 'Kleppner & Kolenkow — An Introduction to Mechanics', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Michelson–Morley, postulates of SR, Lorentz transformations, spacetime interval & light cone, time dilation, length contraction, relativity of simultaneity, velocity addition, relativistic Doppler effect, momentum–energy relation, invariant mass & threshold energy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '21 tagged (2016–2026)'],
  ['Format', '10 NAT · 7 MCQ · 4 MSQ'],
  ['Top Subtopics', 'Postulates & Lorentz (9) · Velocity/Mass/Energy (8) · Contraction/Dilation (4)'],
  ['Key Traps', 'Sign of v in S vs S′ · proper vs lab time · tilted rod only contracts along v'],
])}

${MAP('Big-Picture Concept Map — Special Relativity', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="110" height="50" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="65" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Michelson–Morley</text>
  <text x="65" y="87" text-anchor="middle" font-size="9.5" fill="#4338ca">Null result (c const.)</text>

  <line x1="120" y1="75" x2="146" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#rel-arr)"/>

  <rect x="148" y="50" width="110" height="50" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="203" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">SR Postulates</text>
  <text x="203" y="87" text-anchor="middle" font-size="9.5" fill="#0e7490">Lorentz Invariance</text>

  <line x1="258" y1="75" x2="284" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#rel-arr)"/>

  <rect x="286" y="12" width="118" height="40" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="345" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Kinematics</text>
  <text x="345" y="43" text-anchor="middle" font-size="9" fill="#15803d">Dilation · Contraction</text>

  <rect x="286" y="57" width="118" height="40" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="345" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">4-Vector Space</text>
  <text x="345" y="88" text-anchor="middle" font-size="9" fill="#a16207">s² = c²Δt² − Δr²</text>

  <rect x="286" y="102" width="118" height="40" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="345" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Velocity &amp; Waves</text>
  <text x="345" y="133" text-anchor="middle" font-size="9" fill="#be185d">Addition · Doppler</text>

  <line x1="404" y1="32" x2="438" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#rel-arr)"/>
  <line x1="404" y1="77" x2="438" y2="75" stroke="#475569" stroke-width="1.3" marker-end="url(#rel-arr)"/>
  <line x1="404" y1="122" x2="438" y2="88" stroke="#475569" stroke-width="1.3" marker-end="url(#rel-arr)"/>

  <rect x="440" y="45" width="115" height="60" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="497" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">Dynamics</text>
  <text x="497" y="83" text-anchor="middle" font-size="9" fill="#c2410c">p = γmv, E = γmc²</text>
  <text x="497" y="96" text-anchor="middle" font-size="9" fill="#c2410c">E² = p²c² + m²c⁴</text>

  <line x1="555" y1="75" x2="578" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#rel-arr)"/>

  <rect x="580" y="45" width="90" height="60" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="625" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Collisions</text>
  <text x="625" y="83" text-anchor="middle" font-size="9" fill="#6d28d9">Invariant mass</text>
  <text x="625" y="96" text-anchor="middle" font-size="9" fill="#6d28d9">&amp; threshold E</text>
</svg>`, 'Logical chain from the Michelson–Morley null result to relativistic kinematics, 4-vectors, and high-energy collision thresholds.')}

<h3 data-sec="Michelson–Morley Experiment">1. Michelson–Morley Experiment</h3>
${C('Designed to detect Earth’s motion through the hypothetical <b>luminiferous ether</b> at speed $v \\approx 30\\,\\text{km/s}$ ($\beta = v/c \\approx 10^{-4}$). Two perpendicular arms of equal length $L$ split a monochromatic beam of wavelength $\\lambda$ at a $45^\\circ$ beam splitter; rotating the apparatus by $90^\\circ$ swaps the parallel and perpendicular arms and should shift the interference fringes.')}

<div class="fig"><svg viewBox="0 0 640 200" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-mm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
    </marker>
    <marker id="rel-eth-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <!-- Source -->
  <rect x="28" y="106" width="76" height="32" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="66" y="126" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Source (λ)</text>
  <!-- Incoming beam -->
  <line x1="104" y1="122" x2="218" y2="122" stroke="#e11d48" stroke-width="2" marker-end="url(#rel-mm-arr)"/>
  <!-- Beam splitter -->
  <line x1="196" y1="146" x2="244" y2="98" stroke="#0891b2" stroke-width="3.5"/>
  <text x="200" y="160" text-anchor="middle" font-size="9.5" fill="#0e7490">Beam Splitter</text>
  <!-- Arm 1 (parallel) -->
  <line x1="220" y1="122" x2="368" y2="122" stroke="#e11d48" stroke-width="2"/>
  <rect x="368" y="102" width="10" height="40" fill="#334155"/>
  <text x="390" y="126" font-size="11" font-weight="600" fill="#1e293b">Mirror M₁</text>
  <text x="294" y="114" text-anchor="middle" font-size="10" fill="#475569">Arm 1 (L, ∥ v)</text>
  <!-- Arm 2 (perpendicular) -->
  <line x1="220" y1="122" x2="220" y2="28" stroke="#e11d48" stroke-width="2"/>
  <rect x="200" y="18" width="40" height="10" fill="#334155"/>
  <text x="252" y="27" font-size="11" font-weight="600" fill="#1e293b">Mirror M₂</text>
  <text x="172" y="75" text-anchor="middle" font-size="10" fill="#475569">Arm 2</text>
  <text x="172" y="88" text-anchor="middle" font-size="10" fill="#475569">(L, ⊥ v)</text>
  <!-- Detector -->
  <line x1="220" y1="122" x2="220" y2="168" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
  <rect x="184" y="168" width="72" height="24" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="220" y="184" text-anchor="middle" font-size="10.5" font-weight="600" fill="#312e81">Telescope</text>
  <!-- Ether wind -->
  <line x1="470" y1="45" x2="585" y2="45" stroke="#0284c7" stroke-width="2" marker-end="url(#rel-eth-arr)"/>
  <text x="528" y="37" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0369a1">Ether wind v</text>
  <text x="528" y="65" text-anchor="middle" font-size="9.5" fill="#475569">Rotate by 90°:</text>
  <text x="528" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">ΔN = 2Lv² / (λc²)</text>
  <text x="528" y="102" text-anchor="middle" font-size="9.5" fill="#b91c1c" font-weight="600">Observed: ΔN = 0</text>
  <text x="528" y="117" text-anchor="middle" font-size="9" fill="#475569">(No ether; c invariant)</text>
</svg><div class="fig-cap">Michelson–Morley interferometer: round-trip time differs by Lv²/c³ in ether theory; rotating 90° doubles the path difference to 2Lv²/c².</div></div>

${bento(
  span(6, F('Round-trip time (∥ arm)', '$t_{\\parallel} = \\dfrac{2L}{c}\\,\\dfrac{1}{1 - v^2/c^2} \\approx \\dfrac{2L}{c}\\!\\left(1 + \\dfrac{v^2}{c^2}\\right)$', 'parallel to ether wind')),
  span(6, F('Round-trip time (⊥ arm)', '$t_{\\perp} = \\dfrac{2L}{c}\\,\\dfrac{1}{\\sqrt{1 - v^2/c^2}} \\approx \\dfrac{2L}{c}\\!\\left(1 + \\dfrac{v^2}{2c^2}\\right)$', 'perpendicular to ether wind')),
  span(6, F('Time & path difference', '$\\Delta t = t_{\\parallel} - t_{\\perp} \\approx \\dfrac{Lv^2}{c^3}, \\quad \\Delta x = \\dfrac{Lv^2}{c^2}$', 'before 90° rotation')),
  span(6, F('Fringe shift on 90° rotation', '$\\Delta N = \\dfrac{2\\Delta x}{\\lambda} = \\dfrac{2Lv^2}{\\lambda c^2} = \\dfrac{2L\\beta^2}{\\lambda}$', 'expected ≈ 0.4; observed = 0'))
)}
${trap('Do not confuse the path difference before rotation ($Lv^2/c^2$) with the total shift upon $90^\\circ$ rotation ($2Lv^2/c^2$). The factor of $2$ is a classic NAT trap.')}

<h3 data-sec="Postulates of Special Relativity">2. Postulates of Special Relativity</h3>
${DEF('Einstein’s Two Postulates (1905)', '<b>1. Principle of Relativity:</b> The laws of physics have the same form in all inertial frames of reference.<br/><b>2. Constancy of the Speed of Light:</b> The speed of light in vacuum $c$ is the same in all inertial frames, independent of the motion of the source or the observer.')}

${VS('Galilean vs Lorentz Transformation',
  '<b>Galilean ($v \\ll c$)</b><br/>• Absolute time: $t\' = t$<br/>• $x\' = x - vt$<br/>• Velocity addition: $u\' = u - v$<br/>• Leaves Newton’s laws invariant<br/>• <b>Fails</b> for Maxwell’s equations &amp; $c$',
  '<b>Lorentz (exact for all $v &lt; c$)</b><br/>• Relative time: $t\' = \\gamma(t - vx/c^2)$<br/>• $x\' = \\gamma(x - vt)$<br/>• Relativistic velocity addition<br/>• Leaves Maxwell’s equations &amp; $c$ invariant<br/>• Reduces to Galilean as $v/c \\to 0$'
)}
${SOURCE('JAM PH 2026-q13 tests how $\\vec{E}, \\vec{B}$ transform under Galilean transformations using the Lorentz force $\\vec{F} = q\\vec{E} + q\\vec{v}\\times\\vec{B}$: under $\\vec{v}\' = \\vec{v} - \\vec{v}_0$ and $\\vec{F}\' = \\vec{F}$, one gets $\\vec{B}\' = \\vec{B}$ and $\\vec{E}\' = \\vec{E} + \\vec{v}_0 \\times \\vec{B}$ (the non-relativistic magnetic limit).')}

<h3 data-sec="Lorentz Transformations & Spacetime">3. Lorentz Transformations &amp; Spacetime</h3>
${C('For an inertial frame $S\'$ moving at constant velocity $\\vec{v} = v\\hat{i}$ relative to $S$, with origins coinciding at $t = t\' = 0$, define $\\beta = v/c$ and the Lorentz factor $\\gamma = (1 - \\beta^2)^{-1/2} \\ge 1$.')}

${bento(
  span(6, F('Forward (S → S′)', '$x\' = \\gamma(x - vt),\\; y\' = y,\\; z\' = z,\\; t\' = \\gamma\\!\\left(t - \\dfrac{vx}{c^2}\\right)$', 'S′ moves along +x at speed v')),
  span(6, F('Inverse (S′ → S)', '$x = \\gamma(x\' + vt\'),\\; y = y\',\\; z = z\',\\; t = \\gamma\\!\\left(t\' + \\dfrac{vx\'}{c^2}\\right)$', 'replace v → −v')),
  span(6, F('Lorentz factor & identities', '$\\gamma = \\dfrac{1}{\\sqrt{1-\\beta^2}},\\quad \\beta = \\dfrac{\\sqrt{\\gamma^2 - 1}}{\\gamma}$', 'γ(0)=1; γ(0.6c)=1.25; γ(0.8c)=5/3')),
  span(6, F('Invariant spacetime interval', '$(\\Delta s)^2 = c^2(\\Delta t)^2 - (\\Delta x)^2 - (\\Delta y)^2 - (\\Delta z)^2$', 'identical in all inertial frames'))
)}

<div class="fig"><svg viewBox="0 0 640 215" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-st-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="rel-st-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0891b2"/>
    </marker>
  </defs>
  <!-- Future light cone shade -->
  <polygon points="210,130 105,25 315,25" fill="#fef9c3" opacity="0.6"/>
  <!-- Past light cone shade -->
  <polygon points="210,130 150,190 270,190" fill="#e0f2fe" opacity="0.5"/>
  <!-- Axes S -->
  <line x1="70" y1="130" x2="355" y2="130" stroke="#1e293b" stroke-width="1.5" marker-end="url(#rel-st-arr)"/>
  <line x1="210" y1="196" x2="210" y2="16" stroke="#1e293b" stroke-width="1.5" marker-end="url(#rel-st-arr)"/>
  <text x="362" y="134" font-size="11.5" font-weight="700" fill="#0f172a">x</text>
  <text x="206" y="12" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">ct</text>
  <!-- Light cone lines -->
  <line x1="105" y1="25" x2="270" y2="190" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="315" y1="25" x2="150" y2="190" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="318" y="38" font-size="9.5" fill="#b45309" font-weight="600">x = ct</text>
  <!-- Boosted axes S' (beta = 0.5) -->
  <line x1="178" y1="194" x2="262" y2="26" stroke="#0891b2" stroke-width="1.8" marker-end="url(#rel-st-p)"/>
  <line x1="88" y1="191" x2="338" y2="66" stroke="#0891b2" stroke-width="1.8" marker-end="url(#rel-st-p)"/>
  <text x="268" y="24" font-size="11" font-weight="700" fill="#0e7490">ct′</text>
  <text x="344" y="68" font-size="11" font-weight="700" fill="#0e7490">x′</text>
  <!-- Labels inside cone -->
  <text x="210" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">TIMELIKE</text>
  <text x="210" y="67" text-anchor="middle" font-size="9" fill="#854d0e">(Δs² &gt; 0, causal)</text>
  <text x="210" y="176" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0369a1">Past Light Cone</text>
  <text x="128" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">SPACELIKE</text>
  <text x="128" y="127" text-anchor="middle" font-size="8.5" fill="#64748b">(Δs² &lt; 0)</text>
  <!-- Legend panel -->
  <rect x="405" y="26" width="218" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="420" y="48" font-size="11" font-weight="700" fill="#0f172a">Interval Classification</text>
  <text x="420" y="70" font-size="10" font-weight="700" fill="#854d0e">• Timelike (Δs² &gt; 0):</text>
  <text x="428" y="84" font-size="9.5" fill="#334155">Causal; frame exists where Δx′ = 0.</text>
  <text x="428" y="96" font-size="9.5" fill="#334155">Time order is invariant.</text>
  <text x="420" y="116" font-size="10" font-weight="700" fill="#b45309">• Lightlike / Null (Δs² = 0):</text>
  <text x="428" y="130" font-size="9.5" fill="#334155">Connected by a light ray (|Δx| = c|Δt|).</text>
  <text x="420" y="150" font-size="10" font-weight="700" fill="#475569">• Spacelike (Δs² &lt; 0):</text>
  <text x="428" y="164" font-size="9.5" fill="#334155">Acausal; frame exists where Δt′ = 0.</text>
  <text x="428" y="176" font-size="9.5" fill="#334155">Time order can reverse.</text>
</svg><div class="fig-cap">Minkowski spacetime diagram showing the light cone, invariant interval regions, and boosted axes (ct′, x′) tilted by tan α = β.</div></div>

${key('In the Minkowski diagram, the $x\'$-axis is tilted up by angle $\\alpha = \\tan^{-1}\\beta$ and the $ct\'$-axis tilts toward it by the same angle $\\alpha$. Lines parallel to $x\'$ are lines of constant $t\'$ (simultaneity in $S\'$).')}

<h3 data-sec="Time Dilation, Length Contraction & Simultaneity">4. Time Dilation, Length Contraction &amp; Simultaneity</h3>
${bento(
  span(4, F('Time dilation', '$\\Delta t = \\gamma\\,\\Delta t_0$', 'moving clocks run slow')),
  span(4, F('Length contraction', '$L = \\dfrac{L_0}{\\gamma}$', 'only parallel to v')),
  span(4, F('Relativity of simultaneity', '$\\Delta t = \\gamma\\,\\dfrac{v\\,\\Delta x\'}{c^2}$', 'if Δt′ = 0 in S′'))
)}
${T(['Phenomenon', 'Proper Quantity', 'Observer’s Measurement', 'Classic JAM PH Example'],
  [
    ['Time dilation', '$\\Delta t_0$: both events at <b>same place</b> ($\\Delta x\' = 0$)', '$\\Delta t = \\gamma\\,\\Delta t_0 > \\Delta t_0$', 'Muon lifetime in lab; Earth rotation seen from spacecraft'],
    ['Length contraction', '$L_0$: object at rest (endpoints measured in rest frame)', '$L_{\\parallel} = L_0/\\gamma < L_0$; $L_{\\perp} = L_0$', 'Contracted rod moving at angle $\\theta_0$ to velocity'],
    ['Simultaneity', '$\\Delta t\' = 0$ at separation $\\Delta x\'$ in $S\'$', '$\\Delta t = \\gamma v\\Delta x\'/c^2 \\neq 0$ in $S$', 'Frame $S\'$ moving at $-0.6c$ along $x$'],
  ]
)}

<div class="fig"><svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-rod-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Rest frame -->
  <rect x="24" y="14" width="265" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="156" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Rest Frame S′ (Proper)</text>
  <line x1="66" y1="120" x2="255" y2="120" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="80" y1="120" x2="215" y2="52" stroke="#4f46e5" stroke-width="5" stroke-linecap="round"/>
  <line x1="215" y1="52" x2="215" y2="120" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="148" y="135" text-anchor="middle" font-size="10" fill="#334155">L₀ cos θ₀</text>
  <text x="243" y="88" text-anchor="middle" font-size="10" fill="#334155">L₀ sin θ₀</text>
  <text x="135" y="76" font-size="11" font-weight="700" fill="#4338ca">L₀</text>
  <text x="115" y="114" font-size="10" fill="#4338ca">θ₀</text>
  <!-- Lab frame -->
  <rect x="350" y="14" width="265" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="482" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Lab Frame S (Rod moves at v x̂)</text>
  <line x1="392" y1="120" x2="585" y2="120" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="418" y1="120" x2="515" y2="52" stroke="#0891b2" stroke-width="5" stroke-linecap="round"/>
  <line x1="515" y1="52" x2="515" y2="120" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="466" y="135" text-anchor="middle" font-size="10" fill="#0e7490" font-weight="600">(L₀/γ) cos θ₀</text>
  <text x="546" y="88" text-anchor="middle" font-size="10" fill="#334155">L₀ sin θ₀</text>
  <text x="454" y="76" font-size="11" font-weight="700" fill="#0e7490">L</text>
  <text x="442" y="113" font-size="10" fill="#0e7490">θ &gt; θ₀</text>
  <line x1="526" y1="48" x2="574" y2="48" stroke="#dc2626" stroke-width="2" marker-end="url(#rel-rod-arr)"/>
  <text x="550" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">v</text>
</svg><div class="fig-cap">Tilted rod moving along +x: only the x-component contracts by 1/γ; the perpendicular component stays unchanged, so θ &gt; θ₀.</div></div>

${F('Tilted rod length &amp; angle', '$L = L_0\\sqrt{\\dfrac{\\cos^2\\theta_0}{\\gamma^2} + \\sin^2\\theta_0}, \\qquad \\tan\\theta = \\gamma\\tan\\theta_0$', 'only the component parallel to v contracts')}
${trap('In muon decay, the ground observer sees the muon’s clock running <b>slow</b> (distance $d = v\\,\\gamma\\tau_0$), whereas the muon sees the atmosphere <b>contracted</b> ($d\' = d/\\gamma = v\\tau_0$). Both give the exact same ratio $d/(\\tau_0 c) = \\gamma\\beta$.')}

<h3 data-sec="Relativistic Velocity Addition">5. Relativistic Velocity Addition</h3>
${C('If frame $S\'$ moves at $v\\hat{i}$ relative to $S$, and a particle has velocity $\\vec{u}\' = (u_x\', u_y\', u_z\')$ in $S\'$, its velocity $\\vec{u}$ in $S$ is obtained by differentiating the Lorentz transformations:')}
${bento(
  span(6, F('Parallel component (S′ → S)', '$u_x = \\dfrac{u_x\' + v}{1 + u_x\' v/c^2}$', 'for S → S′, replace v → −v')),
  span(6, F('Perpendicular components', '$u_y = \\dfrac{u_y\'}{\\gamma(1 + u_x\' v/c^2)}, \\quad u_z = \\dfrac{u_z\'}{\\gamma(1 + u_x\' v/c^2)}$', 'note the extra γ factor in denominator'))
)}
${key('For light ($u_x\' = c$), $u_x = (c + v)/(1 + v/c) = c$ identically. For <b>three chained frames</b> moving along $+x$ with $v_1, v_2, v_3$, apply the formula iteratively: first combine $v_1, v_2$ to get $v_{12}$, then combine $v_{12}, v_3$.')}

<h3 data-sec="Relativistic Doppler Effect">6. Relativistic Doppler Effect</h3>
${C('Combining classical wave propagation with relativistic time dilation gives the exact frequency shift observed when a source emits light of proper frequency $\\nu_0$ and moves at speed $v = \\beta c$ relative to the observer at angle $\\theta$ (measured in the observer’s frame; $\\theta = 0$ is approaching, $\\theta = \\pi$ is receding).')}

<div class="fig"><svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-dop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Longitudinal -->
  <rect x="20" y="14" width="290" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="165" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Longitudinal (θ = 0 or π)</text>
  <circle cx="155" cy="82" r="7" fill="#dc2626"/>
  <circle cx="165" cy="82" r="22" fill="none" stroke="#3b82f6" stroke-width="1.3"/>
  <circle cx="176" cy="82" r="38" fill="none" stroke="#3b82f6" stroke-width="1.1"/>
  <line x1="155" y1="82" x2="115" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#rel-dop-arr)"/>
  <text x="135" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">v</text>
  <text x="64" y="86" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1d4ed8">Blueshift</text>
  <text x="64" y="99" text-anchor="middle" font-size="9" fill="#475569">ν &gt; ν₀</text>
  <text x="262" y="86" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">Redshift</text>
  <text x="262" y="99" text-anchor="middle" font-size="9" fill="#475569">ν &lt; ν₀</text>
  <text x="165" y="132" text-anchor="middle" font-size="9.5" fill="#334155">Source moving left</text>
  <!-- Transverse -->
  <rect x="330" y="14" width="290" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="475" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Transverse (θ = 90°)</text>
  <circle cx="475" cy="64" r="7" fill="#dc2626"/>
  <line x1="475" y1="64" x2="530" y2="64" stroke="#dc2626" stroke-width="2" marker-end="url(#rel-dop-arr)"/>
  <text x="504" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">v</text>
  <line x1="475" y1="71" x2="475" y2="108" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
  <circle cx="475" cy="116" r="6" fill="#0891b2"/>
  <text x="530" y="119" font-size="9.5" font-weight="600" fill="#0e7490">Observer</text>
  <text x="475" y="134" text-anchor="middle" font-size="9.5" fill="#334155">Pure time dilation: ν = ν₀ / γ (redshift)</text>
</svg><div class="fig-cap">Relativistic Doppler effect: longitudinal shift depends on first-order β, while the transverse shift is purely second-order (1/γ).</div></div>

${bento(
  span(6, F('General angle θ', '$\\nu = \\dfrac{\\nu_0\\,\\sqrt{1 - \\beta^2}}{1 - \\beta\\cos\\theta} = \\dfrac{\\nu_0}{\\gamma(1 - \\beta\\cos\\theta)}$', 'θ = 0 approaching; θ = π receding')),
  span(6, F('Longitudinal (receding)', '$\\nu = \\nu_0\\sqrt{\\dfrac{1 - \\beta}{1 + \\beta}}, \\qquad 1 + z = \\dfrac{\\lambda}{\\lambda_0} = \\sqrt{\\dfrac{1 + \\beta}{1 - \\beta}}$', 'approaching: swap + and −'))
)}

<h3 data-sec="Relativistic Momentum, Energy & Invariant Mass">7. Relativistic Momentum, Energy &amp; Invariant Mass</h3>
${bento(
  span(4, F('Momentum', '$\\vec{p} = \\gamma m\\vec{v}$', 'm = rest mass')),
  span(4, F('Total energy', '$E = \\gamma m c^2 = K + mc^2$', 'rest energy E₀ = mc²')),
  span(4, F('Kinetic energy', '$K = (\\gamma - 1)mc^2$', '≈ ½mv² for β ≪ 1')),
  span(6, F('Energy–momentum relation', '$E^2 = p^2 c^2 + m^2 c^4$', 'massless photon (m=0): E = pc')),
  span(6, F('Velocity from p &amp; E', '$\\vec{v} = \\dfrac{\\vec{p}c^2}{E}, \\qquad \\beta = \\dfrac{pc}{E}$', 'valid for massive &amp; massless'))
)}

<div class="fig"><svg viewBox="0 0 640 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="rel-em-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="70" y1="150" x2="355" y2="150" stroke="#1e293b" stroke-width="1.5" marker-end="url(#rel-em-arr)"/>
  <line x1="210" y1="162" x2="210" y2="18" stroke="#1e293b" stroke-width="1.5" marker-end="url(#rel-em-arr)"/>
  <text x="362" y="154" font-size="11" font-weight="700" fill="#0f172a">pc</text>
  <text x="206" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">E</text>
  <!-- Massless asymptotes -->
  <line x1="210" y1="150" x2="335" y2="25" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
  <line x1="210" y1="150" x2="85" y2="25" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="315" y="64" font-size="9.5" fill="#b45309" font-weight="600">Photon: E = pc</text>
  <!-- Massive hyperbola E = sqrt((pc)^2 + (mc^2)^2) -->
  <path d="M 95 28 Q 210 148 325 28" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
  <circle cx="210" cy="98" r="4" fill="#4f46e5"/>
  <text x="218" y="101" font-size="10" font-weight="700" fill="#312e81">E₀ = mc²</text>
  <text x="135" y="45" font-size="10" font-weight="700" fill="#4338ca">E² − p²c² = m²c⁴</text>
  <!-- Right panel: invariant mass & threshold -->
  <rect x="395" y="22" width="228" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="410" y="44" font-size="11" font-weight="700" fill="#0f172a">System Invariant Mass M</text>
  <text x="410" y="68" font-size="10.5" font-weight="700" fill="#4338ca">M²c⁴ = (ΣEᵢ)² − (Σpᵢ)²c²</text>
  <text x="410" y="92" font-size="9.5" fill="#334155">• Conserved in ALL collisions</text>
  <text x="410" y="108" font-size="9.5" fill="#334155">• Identical in Lab &amp; CM frames</text>
  <text x="410" y="124" font-size="9.5" fill="#334155">• Threshold: products at rest in</text>
  <text x="418" y="138" font-size="9.5" fill="#334155">CM frame ⇒ M_initial = Σm_final</text>
</svg><div class="fig-cap">Energy–momentum hyperbola for a massive particle approaching the massless photon asymptotes E = ±pc at ultra-relativistic speeds.</div></div>

${F('Fixed-target threshold energy', '$E_{\\text{th}} = \\dfrac{(\\sum m_f)^2 - m_1^2 - m_2^2}{2m_2}\\,c^2, \\qquad K_{\\text{th}} = E_{\\text{th}} - m_1 c^2$', 'particle 1 hits stationary target m₂')}
${key('For $p + p \\to p + p + p + \\bar{p}$ (stationary proton target), $\\sum m_f = 4m_p$, $m_1 = m_2 = m_p \\implies E_{\\text{th}} = \\frac{16 - 2}{2}m_p c^2 = 7m_p c^2$, so $K_{\\text{th}} = 6m_p c^2 \\approx 5.63\\,\\text{GeV}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Muon Decay &amp; Time Dilation [JAM PH 2026-q54, NAT]',
  'Muons have a proper lifetime $\\tau_0 = 2.2 \\times 10^{-6}\\,\\text{s}$. As measured by a ground observer, find the minimum speed $v/c$ needed for a muon to travel $d = 6000\\,\\text{m}$ before decaying. ($c = 3\\times 10^8\\,\\text{m/s}$)',
  'In the ground frame, the muon lives for $\\Delta t = \\gamma \\tau_0$, so $d = v\\gamma\\tau_0 = \\frac{\\beta}{\\sqrt{1-\\beta^2}} c\\tau_0$.<br/>Here $c\\tau_0 = 660\\,\\text{m}$, so $\\frac{\\beta}{\\sqrt{1-\\beta^2}} = \\frac{6000}{660} = 9.091$.<br/>Squaring: $\\beta^2(1 + 82.64) = 82.64 \\implies \\beta = \\sqrt{\\frac{82.64}{83.64}} \\approx \\mathbf{0.994}$.')}

${ex('2. Relativity of Simultaneity [JAM PH 2024-q36, MSQ]',
  'Frame $S\'$ moves away from $S$ at $v = 0.6c$ along the <b>negative</b> $x$-direction. In $S\'$, two events occur simultaneously ($\\Delta t\' = 0$) with separation $\\Delta x\' = 5\\,\\text{m}$. Find $\\Delta x$ and $\\Delta t$ in $S$.',
  'Since $S\'$ moves along $-x$, substitute $v \\to -0.6c$ in the inverse Lorentz transformation: $\\gamma = (1 - 0.36)^{-1/2} = 1.25$.<br/>$\\Delta x = \\gamma(\\Delta x\' - 0.6c\\Delta t\') = 1.25 \\times 5 = \\mathbf{6.25\\,\\text{m}}$.<br/>$\\Delta t = \\gamma(\\Delta t\' - 0.6\\Delta x\'/c) = 1.25 \\times (-0.6 \\times 5/c) = \\mathbf{-3.75/c\\,\\text{s}} = -1.25 \\times 10^{-8}\\,\\text{s}$.')}

${ex('3. Tilted Rod Lorentz Contraction [JAM PH 2022-q47, NAT]',
  'A rod of proper length $L_0 = 3\\,\\text{m}$ moves along the $x$-axis at $v = c/2$, making an angle $\\theta_0 = 30^\\circ$ with the $x$-axis in its rest frame. Find the contracted length $L$.',
  'Here $\\beta = 0.5 \\implies 1/\\gamma^2 = 1 - 0.25 = 0.75$.<br/>$L = L_0\\sqrt{\\frac{\\cos^2 30^\\circ}{\\gamma^2} + \\sin^2 30^\\circ} = 3\\sqrt{0.75 \\times 0.75 + 0.25} = 3\\sqrt{0.8125} \\approx 2.704\\,\\text{m}$.<br/>Change in length: $\\Delta L = L - L_0 \\approx \\mathbf{-0.296\\,\\text{m}}$.')}

${ex('4. Chained Velocity Addition [JAM PH 2023-q57, NAT]',
  'Frame $F_1$ moves at $c/2$ w.r.t. $F_0$; $F_2$ moves at $c/2$ w.r.t. $F_1$; a particle moves at $c/2$ w.r.t. $F_2$ (all along $+\\hat{i}$). Find the particle’s speed in $F_0$.',
  'Step 1 ($F_2$ in $F_0$): $v_{20} = \\dfrac{0.5c + 0.5c}{1 + (0.5)(0.5)} = \\dfrac{c}{1.25} = 0.8c$.<br/>Step 2 (particle in $F_0$): $u = \\dfrac{0.8c + 0.5c}{1 + (0.8)(0.5)} = \\dfrac{1.3c}{1.4} = \\dfrac{13}{14}c \\approx \\mathbf{0.929c}$.')}

${ex('5. Relativistic Inelastic Collision [JAM PH 2025-q26, MCQ]',
  'A particle of rest mass $2m$ moving at $+v$ collides head-on with a particle of rest mass $m$ moving at $-v$. They coalesce into a single particle of rest mass $M$. Find $M$ in terms of $m$ and $\\beta = v/c$.',
  'Total energy: $E = 2\\gamma mc^2 + \\gamma mc^2 = 3\\gamma mc^2$.<br/>Total momentum: $p = 2\\gamma mv - \\gamma mv = \\gamma mv = \\gamma\\beta mc$.<br/>Invariant mass: $M^2 c^4 = E^2 - p^2 c^2 = (9\\gamma^2 - \\gamma^2\\beta^2)m^2 c^4 = \\gamma^2(9 - \\beta^2)m^2 c^4 \\implies M = m\\sqrt{\\dfrac{9 - \\beta^2}{1 - \\beta^2}}$.')}

${ex('6. Relativistic Fission &amp; Rest Mass [JAM PH 2023-q58, NAT]',
  'A stationary device of rest mass $fm$ splits into two pieces of rest masses $m$ and $0.5m$ moving at $c/\\sqrt{13}$ and $c/2$, respectively, with no energy loss. Find $f$.',
  'By conservation of total energy (since device is initially at rest):<br/>$fm c^2 = \\gamma_1 m c^2 + \\gamma_2 (0.5m) c^2$.<br/>$\gamma_1 = (1 - 1/13)^{-1/2} = \\sqrt{13/12} \\approx 1.0408$, and $\\gamma_2 = (1 - 1/4)^{-1/2} = 2/\\sqrt{3} \\approx 1.1547$.<br/>Therefore $f = 1.0408 + 0.5(1.1547) = 1.0408 + 0.5774 \\approx \\mathbf{1.62}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the exam hall', [
  '<b>Sign of $v$:</b> Double-check whether $S\'$ moves along $+x$ or $-x$ before writing Lorentz transforms or simultaneity.',
  '<b>Standard $\\gamma$ values:</b> $\\beta = 0.6 \\implies \\gamma = 1.25$; $\\beta = 0.8 \\implies \\gamma = 5/3$; $\\beta = 0.5 \\implies \\gamma = 2/\\sqrt{3} \\approx 1.155$.',
  '<b>Proper quantities:</b> Proper time $\\tau_0$ is where both events share the <i>same spatial position</i>; proper length $L_0$ is in the <i>object’s rest frame</i>.',
  '<b>Invariant mass shortcut:</b> For any collision/decay, compute $M^2c^4 = (\\sum E)^2 - (\\sum p)^2c^2$ directly — never drop $\\gamma$ factors!',
  '<b>Perpendicular velocity:</b> Don’t forget the extra $\\gamma$ in the denominator of $u_y = u_y\' / [\\gamma(1 + u_x\'v/c^2)]$.',
  '<b>Doppler shift:</b> Receding = redshift ($\\nu < \\nu_0$); transverse ($\\theta = 90^\\circ$) is pure redshift $\\nu = \\nu_0/\\gamma$.',
])}
{{CTA}}`
