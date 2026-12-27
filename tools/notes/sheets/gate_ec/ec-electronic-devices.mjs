// GATE EC: Electronic Devices (ec/electronic-devices)
// Build and lint: node tools/notes/build_sheet.mjs ec/electronic-devices --exam gate_ec --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import { FIGS } from '../figs/gate_ec-ec-electronic-devices.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE EC Electronic Devices: semiconductor physics (bands, carriers, drift, diffusion, Einstein relation), PN junction & special diodes (depletion, I–V, Zener, clipping/clamping), BJT (regions, Early effect, small-signal), MOS capacitor & MOSFET (C–V, triode/saturation, channel-length modulation), and optoelectronics.',
  refs: ['GATE EC Official Syllabus (Electronic Devices)', 'Neamen — Semiconductor Physics & Devices', 'Sedra & Smith — Microelectronic Circuits', 'GATE EC PYQs 2010–2026 (173 tagged questions)'],
  scope: 'semiconductor physics · PN junction & diodes · BJT · MOS capacitor & MOSFET · optoelectronics.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (173 PYQs, 2010–2026)'],
  ['Subtopic Split', 'MOSFET 31% · Diodes 28% · Semi. Phys. 25% · BJT 16%'],
  ['Format', '58% MCQ (101) · 39% NAT (67) · 3% MSQ (5)'],
  ['Textbooks', 'Neamen · Streetman · Sedra & Smith'],
])}
${MAP('Big-Picture Concept Map', FIGS.concept_map, 'Semiconductor band physics governs PN junctions and optoelectronics; two back-to-back junctions form a BJT, while an insulated gate over a depletion region forms a MOSFET.')}

${box('key', 'Quick Unit Conversions (GATE EC NAT Staple)', r`<p>$1\text{ m}^2/\text{s} = 10^4\text{ cm}^2/\text{s}$ · $1\text{ m}^{-3} = 10^{-6}\text{ cm}^{-3}$ · $q = 1.6\times 10^{-19}\text{ C}$ · $\varepsilon_0 = 8.854\times 10^{-14}\text{ F/cm}$ · $\varepsilon_{\text{Si}} = 11.7\varepsilon_0$ · $\varepsilon_{\text{ox}} = 3.9\varepsilon_0$.</p>`)}
${h3(1, 'Semiconductor Physics & Energy Bands')}
${C(r`<p>In GATE EC, semiconductor physics (44 PYQs) heavily tests <b>mass-action law</b>, <b>Fermi level position</b>, <b>intrinsic conductivity/resistivity</b>, and the <b>Einstein relation</b> linking diffusion constant $D$ and mobility $\mu$. Always check whether units are in $\text{cm}$ or $\text{m}$!</p>`)}
${MAP('Energy Band Diagrams: Intrinsic vs n-type vs p-type', FIGS.energy_band, 'At thermal equilibrium, the Fermi level EF is constant throughout a uniform semiconductor. Doping shifts EF toward Ec (n-type) or Ev (p-type).')}
${bento(
  span(6, F('Intrinsic Carrier Concentration', r`$n_i^2 = N_c N_v \exp\!\left(-\dfrac{E_g}{k_B T}\right)$`, r`at 300 K: Si $n_i \approx 1.5\times10^{10}\,\text{cm}^{-3}$, Ge $n_i \approx 2.4\times10^{13}\,\text{cm}^{-3}$`)),
  span(6, F('Mass-Action Law (Equilibrium)', r`$n_0 p_0 = n_i^2$`, r`holds for <i>any</i> non-degenerate semiconductor in thermal equilibrium`)),
  span(6, F('Charge Neutrality & Majority Carriers', r`$n_0 + N_A^- = p_0 + N_D^+$`, r`n-type ($N_D \gg n_i$): $n_0 \approx N_D$, $p_0 \approx n_i^2/N_D$`)),
  span(6, F('Fermi Level Shift (Non-Degenerate)', r`$E_F - E_i = k_B T \ln\!\left(\dfrac{n_0}{n_i}\right) = -k_B T \ln\!\left(\dfrac{p_0}{n_i}\right)$`, r`at 300 K: $k_B T = V_T \approx 25.9\text{ mV}$ ($\approx 0.026\text{ eV}$)`)),
  span(6, F('Drift Conductivity & Resistivity', r`$\sigma = q(n\mu_n + p\mu_p) = \dfrac{1}{\rho}$`, r`intrinsic: $\sigma_i = q n_i(\mu_n + \mu_p)$`)),
  span(6, F('Einstein Relation', r`$\dfrac{D_n}{\mu_n} = \dfrac{D_p}{\mu_p} = \dfrac{k_B T}{q} = V_T$`, r`unit trap: $1\,\text{m}^2/\text{s} = 10^4\,\text{cm}^2/\text{s}$`)),
)}
${grid(2,
  DEF('Drift vs Diffusion Current', r`<b>Drift:</b> $J_{\text{drift}} = q(n\mu_n + p\mu_p)E$ (driven by electric field $E$). <b>Diffusion:</b> $J_{n,\text{diff}} = qD_n\frac{dn}{dx}$, $J_{p,\text{diff}} = -qD_p\frac{dp}{dx}$ (driven by concentration gradient).`),
  box('trap', 'Trap — Intrinsic vs Extrinsic Conductivity with T', r`<p>For an <b>intrinsic</b> semiconductor, $\sigma$ increases rapidly with $T$ because $n_i$ grows exponentially. For an <b>extrinsic</b> semiconductor in the saturation/extrinsic region, $n_0 \approx N_D$ is flat while $\mu \propto T^{-3/2}$ drops, so $\sigma$ <i>decreases</i> with $T$.</p>`),
)}
${MATRIX('Direct vs Indirect Bandgap Semiconductors',
  ['Property', 'Direct Bandgap (e.g., GaAs, InP)', 'Indirect Bandgap (e.g., Si, Ge)'],
  [
    ['Band extrema', r`$E_c$ min and $E_v$ max at same $\mathbf{k}$`, r`$E_c$ min and $E_v$ max at different $\mathbf{k}$`],
    ['Recombination', 'Radiative (emits photon $h\nu \approx E_g$)', 'Non-radiative (phonon + heat)'],
    ['Primary use', 'LEDs, laser diodes, high-speed RF', 'ICs, diodes, BJTs, MOSFETs, solar cells'],
  ],
)}

${h3(2, 'PN Junction & Depletion Physics')}
${C(r`<p>When p-type and n-type regions meet, majority carriers diffuse across the junction leaving ionized dopant atoms that create a <b>depletion region (space-charge region)</b> and an internal electric field opposing further diffusion.</p>`)}
${MAP('PN Junction Energy Bands: Equilibrium vs Forward Bias', FIGS.pn_junction_band, 'Forward bias V lowers the barrier from qVbi to q(Vbi − V), narrows the depletion width W, and splits the Fermi level into quasi-Fermi levels separated by Efn − Efp = qV.')}
${bento(
  span(6, F('Built-in Potential $V_{bi}$', r`$V_{bi} = V_T \ln\!\left(\dfrac{N_A N_D}{n_i^2}\right)$`, r`typically $0.6\text{–}0.8\text{ V}$ for Si, $0.2\text{–}0.35\text{ V}$ for Ge`)),
  span(6, F('Depletion Width $W$ (Step Junction)', r`$W = \sqrt{\dfrac{2\varepsilon_s}{q}\left(\dfrac{1}{N_A}+\dfrac{1}{N_D}\right)(V_{bi}-V)}$`, r`charge balance: $N_A x_p = N_D x_n$; $W = x_p + x_n$`)),
  span(6, F('Peak Electric Field $|E_{\max}|$', r`$|E_{\max}| = \dfrac{q N_D x_n}{\varepsilon_s} = \dfrac{q N_A x_p}{\varepsilon_s} = \dfrac{2(V_{bi}-V)}{W}$`, r`occurs right at the metallurgical junction ($x=0$)`)),
  span(6, F('Junction Capacitance (Reverse Bias)', r`$C_j = \dfrac{\varepsilon_s A}{W} \propto (V_{bi} + V_R)^{-1/2}$`, r`step junction: $m=1/2$; linearly graded: $m=1/3$`)),
)}
${grid(2,
  DEF('Quasi-Fermi Level Splitting', r`Under applied bias $V$ (forward bias), the electron quasi-Fermi level $E_{fn}$ on the n-side and hole quasi-Fermi level $E_{fp}$ on the p-side separate by exactly $|E_{fn} - E_{fp}| = qV$ (e.g., $V=2\text{ V} \Rightarrow 2\text{ eV}$).`),
  box('key', 'Key Idea — One-Sided Abrupt Junction ($p^+n$)', r`<p>When $N_A \gg N_D$, the depletion region extends almost entirely into the lightly doped $n$-side: $W \approx x_n = \sqrt{\frac{2\varepsilon_s(V_{bi}-V)}{qN_D}}$. The breakdown voltage is controlled by the <i>lightly doped</i> side.</p>`),
)}

${box('trap', 'Trap — High-Level Injection & Temperature', r`<p>In <b>forward bias</b>, diffusion capacitance $C_D = \tau I_D / (\eta V_T)$ dominates over junction capacitance $C_j$. In <b>reverse bias</b>, $C_j$ dominates and decreases as $V_R$ rises.</p>`)}
${h3(3, 'Diodes, I–V Characteristics & Zener Regulation')}
${C(r`<p>Diodes account for 48 PYQs across Shockley equation numericals, Zener breakdown/regulation circuits, and ideal diode clipping/rectifier timing problems.</p>`)}
${SPLIT(FIGS.diode_iv, [
  DEF('Shockley Diode Equation', r`$I = I_0\left(e^{V/(\eta V_T)} - 1\right)$, where $\eta = 1$ (ideal/Ge) or $1\text{–}2$ (Si). In forward bias ($V \gg \eta V_T$), $V \approx \eta V_T \ln(I/I_0)$.`),
  DEF('Dynamic (Small-Signal) Resistance', r`$r_d = \dfrac{\eta V_T}{I_D}$ in forward bias. Independent of diode material once $I_D$ and $\eta$ are fixed.`),
  DEF('Temperature Dependence', r`$I_0$ roughly <i>doubles</i> every $10^\circ\text{C}$ rise. At constant $I_D$, $V_D$ drops by $\approx 2\text{ mV}/^\circ\text{C}$.`),
].join(''), 54)}
${VS(
  { title: 'Zener Breakdown', items: [
    'Occurs at low reverse voltage ($V_Z < 5\\text{ V}$).',
    'Requires <b>heavily doped</b> p and n regions (very narrow $W$).',
    'Dominant mechanism: <b>quantum mechanical tunneling</b> of electrons from $E_v$ (p) to $E_c$ (n).',
    'Negative temperature coefficient ($dV_Z/dT < 0$).',
  ] },
  { title: 'Avalanche Breakdown', items: [
    'Occurs at higher reverse voltage ($V_{BR} > 6\\text{ V}$).',
    'Occurs in <b>lightly doped</b> junctions (wide $W$).',
    'Dominant mechanism: <b>impact ionization</b> (carrier multiplication).',
    'Positive temperature coefficient ($dV_{BR}/dT > 0$).',
  ] },
)}
${SPLIT(FIGS.zener_circuit, [
  DEF('Zener Regulator Check', r`First remove the Zener and compute open-circuit voltage $V_{\text{th}} = V_{\text{in}}\frac{R_L}{R_s+R_L}$. The Zener is in breakdown <b>iff</b> $V_{\text{th}} \ge V_Z$.`),
  DEF('Currents in Regulation', r`$I_s = \dfrac{V_{\text{in}} - V_Z}{R_s}$, $I_L = \dfrac{V_Z}{R_L}$, and $I_Z = I_s - I_L$. Power dissipation: $P_Z = V_Z I_Z \le P_{Z,\max}$.`),
].join(''), 44)}

${h3(4, 'Bipolar Junction Transistors (BJT)')}
${C(r`<p>A BJT consists of two closely spaced PN junctions sharing a thin, lightly doped base. Master the <b>four operating regions</b>, <b>Early effect ($V_A$)</b>, and <b>small-signal hybrid-$\pi$ parameters</b> ($g_m, r_\pi, r_o$).</p>`)}
${SPLIT(FIGS.bjt_output, [
  DEF('Early Effect (Base-Width Modulation)', r`Increasing $V_{CE}$ widens the CB depletion layer, narrowing the effective base width $W_B$. Thus $I_C = I_S e^{V_{BE}/V_T}\!\left(1 + \frac{V_{CE}}{V_A}\right)$. All active-region curves extrapolate back to $-V_A$.`),
  DEF('Comparing Two Early Voltages', r`A <b>steeper</b> slope in the active region means a <i>smaller</i> $|V_A|$ and a <i>smaller</i> output resistance $r_o = V_A / I_C$.`),
].join(''), 55)}
${bento(
  span(4, F('Current Gain Relations', r`$\alpha = \dfrac{\beta}{\beta + 1},\qquad \beta = \dfrac{\alpha}{1 - \alpha}$`, r`$I_E = I_B + I_C = (\beta+1)I_B$`)),
  span(4, F('Transconductance $g_m$', r`$g_m = \dfrac{I_C}{V_T}$`, r`at 300 K: $I_C = 1\text{ mA} \Rightarrow g_m \approx 38.5\text{ mS}$`)),
  span(4, F('Input & Output Resistance', r`$r_\pi = \dfrac{\beta}{g_m} = \dfrac{\beta V_T}{I_C},\qquad r_o = \dfrac{V_A}{I_C}$`, r`exact: $r_o = (V_A + V_{CE})/I_C$`)),
)}
${MATRIX('BJT Operating Regions (npn)',
  ['Region', 'EB Junction', 'CB Junction', 'Key Condition / Model'],
  [
    ['<b>Active</b>', 'Forward biased', 'Reverse biased', r`$I_C = \beta I_B$, $V_{BE}\approx 0.7\text{ V}$, $V_{CE} > V_{CE,\text{sat}}$`],
    ['<b>Saturation</b>', 'Forward biased', 'Forward biased', r`$V_{CE,\text{sat}}\approx 0.2\text{ V}$, $I_C < \beta I_B$ (forced $\beta$)`],
    ['<b>Cutoff</b>', 'Reverse biased', 'Reverse biased', r`$I_B = I_C = I_E \approx 0$ (open switch)`],
    ['<b>Reverse Active</b>', 'Reverse biased', 'Forward biased', r`Low gain ($\beta_R \ll \beta_F$)`],
  ],
)}

${h3(5, 'MOS Capacitor & MOSFET')}
${C(r`<p>MOSFET is the <b>#1 highest-weightage subtopic</b> in GATE EC Electronic Devices (54 PYQs). Know the MOS C–V curve regimes, the square-law equations in triode vs saturation, channel-length modulation ($\lambda$), and body effect.</p>`)}
${GALLERY([
  [FIGS.mos_cv, '<b>MOS Capacitor C–V (p-substrate):</b> Negative $V_G$ causes <i>accumulation</i> ($C=C_{ox}$). Small positive $V_G$ causes <i>depletion</i> ($C$ drops as $C_{ox}$ in series with $C_{\text{dep}}$). Above $V_{TH}$, <i>inversion</i> forms: LF recovers to $C_{ox}$; HF stays flat at $C_{\min}$.'],
  [FIGS.mosfet_iv, '<b>NMOS Drain Characteristics:</b> For $V_{DS} < V_{GS}-V_{TH}$ the device operates in <i>triode (linear)</i> region. For $V_{DS} \ge V_{GS}-V_{TH}$ it enters <i>saturation</i>, with finite output slope due to channel-length modulation ($\lambda > 0$).'],
])}
${bento(
  span(6, F('Oxide Capacitance per Unit Area', r`$C_{ox} = \dfrac{\varepsilon_{ox}}{t_{ox}},\qquad k_n = \mu_n C_{ox}\dfrac{W}{L}$`, r`process transconductance $k_n' = \mu_n C_{ox}$`)),
  span(6, F('NMOS Cutoff & Triode (Linear)', r`$I_D = k_n\!\left[(V_{GS}-V_{TH})V_{DS} - \dfrac{V_{DS}^2}{2}\right]$`, r`condition: $V_{GS} \ge V_{TH}$ and $V_{DS} < V_{GS}-V_{TH}$`)),
  span(6, F('NMOS Saturation (with $\lambda$)', r`$I_D = \dfrac{k_n}{2}(V_{GS}-V_{TH})^2\,(1 + \lambda V_{DS})$`, r`condition: $V_{GS} \ge V_{TH}$ and $V_{DS} \ge V_{GS}-V_{TH}$`)),
  span(6, F('Small-Signal Parameters (Sat.)', r`$g_m = k_n(V_{GS}-V_{TH}) = \sqrt{2 k_n I_D} = \dfrac{2I_D}{V_{OV}}$`, r`output resistance: $r_o = \dfrac{1}{\lambda I_D} = \dfrac{V_A}{I_D}$`)),
)}
${grid(2,
  DEF('Body Effect (Substrate Bias)', r`When $V_{SB} > 0$ (for NMOS), the depletion width widens and threshold voltage increases: $V_{TH} = V_{TH0} + \gamma\!\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right)$.`),
  DEF('Diode-Connected MOSFET ($V_D = V_G$)', r`Since $V_{DS} = V_{GS} > V_{GS} - V_{TH}$ (for $V_{TH} > 0$), a diode-connected enhancement MOSFET is <b>always in saturation</b> whenever it conducts!`),
)}
${DIMCHK('Limiting-Case & Sign Checks', [
  r`<b>PMOS sign flip:</b> Replace $V_{GS}\to V_{SG}$, $V_{DS}\to V_{SD}$, $V_{TH}\to |V_{THp}|$. Conducts when $V_{SG} > |V_{THp}|$.`,
  r`<b>Triode resistance:</b> For very small $V_{DS} \ll V_{OV}$, $R_{\text{on}} \approx \dfrac{1}{k_n(V_{GS}-V_{TH})}$.`,
])}

${box('key', 'Quick Rule — MOSFET Saturation Check', r`<p>If a MOSFET is used as an amplifier or current source, always verify $V_{GS} \ge V_{TH}$ AND $V_{DS} \ge V_{GS} - V_{TH}$ after solving.</p>`)}
${h3(6, 'Optoelectronics: LED, Photodiode & Solar Cell')}
${bento(
  span(6, F('Cutoff Wavelength of LED / Detector', r`$\lambda = \dfrac{hc}{E_g} \approx \dfrac{1240}{E_g\text{ (eV)}}\ \text{nm}$`, r`LED emits only when $\lambda \approx hc/E_g$ (direct bandgap)`)),
  span(6, F('Solar Cell Open-Circuit Voltage', r`$V_{oc} = V_T \ln\!\left(1 + \dfrac{I_{sc}}{I_0}\right)$`, r`fill factor $\text{FF} = \dfrac{V_m I_m}{V_{oc} I_{sc}}$, $\eta = \dfrac{P_{\max}}{P_{\text{in}}}$`)),
)}

${h3(7, 'Worked examples')}
${ex('Ex 1 · Semiconductor Physics — Einstein Relation (NAT archetype)',
  r`<p>In a non-degenerate Ge sample at $300\text{ K}$, electron mobility is $\mu_n = 0.38\,\text{m}^2/\text{V}\cdot\text{s}$. Find $D_n$ in $\text{cm}^2/\text{s}$ ($V_T = 0.02585\text{ V}$).</p>
  <p><b>Thought Process:</b> Apply $D_n = \mu_n V_T$ in SI units first, then convert $\text{m}^2/\text{s} \to \text{cm}^2/\text{s}$ by multiplying by $10^4$.</p>
  <p>$D_n = 0.38 \times 0.02585 = 9.823\times 10^{-3}\,\text{m}^2/\text{s} = 9.823\times 10^{-3} \times 10^4 \approx 98.2\,\text{cm}^2/\text{s}$.</p>`,
  r`Answer: $98\text{ cm}^2/\text{s}$ (Watch the $\text{m}^2 \to \text{cm}^2$ factor of $10^4$!)`)}

${ex('Ex 2 · Optoelectronics — Direct Bandgap LED Wavelength (MSQ archetype)',
  r`<p>An LED uses a direct bandgap semiconductor with $E_g = 1.3\text{ eV}$. Find its emission wavelength.</p>
  <p>$\lambda = \dfrac{hc}{E_g} = \dfrac{1240\text{ eV}\cdot\text{nm}}{1.3\text{ eV}} \approx 954\text{ nm}$ (near-infrared).</p>
  <p><b>Shortcut:</b> Use $hc \approx 1240\text{ eV}\cdot\text{nm}$ ($1.24\text{ eV}\cdot\mu\text{m}$). The LED will <i>not</i> emit in visible ($\sim 400\text{–}700\text{ nm}$) or far-IR ranges.</p>`,
  r`Answer: $\lambda \approx 954\text{ nm}$ (0.954 $\mu$m, near-IR).`)}

${ex('Ex 3 · PN Junction — Forward Bias Voltage (NAT archetype)',
  r`<p>An ideal Ge diode ($\eta=1$) has $I_0 = 10\,\mu\text{A}$ at $300\text{ K}$. Find $V$ required for $I = 100\text{ mA}$.</p>
  <p>$V = V_T \ln\!\left(\dfrac{I}{I_0}\right) = 0.02585 \times \ln\!\left(\dfrac{10^{-1}}{10^{-5}}\right) = 0.02585 \times \ln(10^4) = 0.02585 \times 9.210 \approx 0.238\text{ V}$.</p>`,
  r`Answer: $0.24\text{ V}$ (Shortcut: every decade of current adds $2.303\,V_T \approx 60\text{ mV}$ at 300 K; 4 decades $\Rightarrow 4\times 60 = 240\text{ mV}$.)`)}

${ex('Ex 4 · Diode Rectifier — Forward-Biased Duration (NAT archetype)',
  r`<p>An ideal diode conducts when $V_1(t) = 10\sin(100\pi t)$ exceeds a DC threshold of $5\text{ V}$. For how many ms per period is it forward biased?</p>
  <p>$\omega = 100\pi \Rightarrow T = \frac{2\pi}{100\pi} = 20\text{ ms}$. Set $10\sin\theta = 5 \Rightarrow \sin\theta = 0.5 \Rightarrow \theta \in [30^\circ, 150^\circ]$ (span $= 120^\circ = T/3$).</p>
  <p>Duration $= 20/3 = 6.67\text{ ms}$ (if threshold is $-5\text{ V}$, span $= 240^\circ = 2T/3 = 13.33\text{ ms}$).</p>`,
  r`Answer: $6.67\text{ ms}$ (or $13.33\text{ ms}$ for $-5\text{ V}$ threshold).`)}

${ex('Ex 5 · MOSFET — Diode-Connected Operating Point (NAT archetype)',
  r`<p>An NMOS with $V_{TH}=1\text{ V}$, $k_n = \mu C_{ox}(W/L) = 2\text{ mA/V}^2$, $\lambda=0$ is diode-connected ($V_G = V_D$) with a $1\text{ k}\Omega$ resistor to $V_{DD} = 5\text{ V}$.</p>
  <p><b>Thought Process:</b> Always in saturation! $I_D = \frac{5 - V_G}{1\text{ k}\Omega} = \frac{k_n}{2}(V_G - 1)^2 = (V_G - 1)^2$.</p>
  <p>$V_G^2 - 2V_G + 1 = 5 - V_G \Rightarrow V_G^2 - V_G - 4 = 0 \Rightarrow V_G = \frac{1 + \sqrt{17}}{2} \approx 2.56\text{ V}$.</p>`,
  r`Answer: $V_G \approx 2.56\text{ V}$ (reject negative root $< V_{TH}$).`)}

${ex('Ex 6 · BJT — Small-Signal Output Resistance & Early Effect (MCQ archetype)',
  r`<p>An npn BJT has $V_{BE}=0.7\text{ V}$, $\beta=99$, $V_A=100\text{ V}$, $V_T=25\text{ mV}$, and $I_C = 1\text{ mA}$. Find $g_m$, $r_\pi$, and $r_o$.</p>
  <p>$g_m = I_C / V_T = 1\text{ mA}/25\text{ mV} = 40\text{ mS}$; $r_\pi = \beta/g_m = 99/0.04 = 2.475\text{ k}\Omega$; $r_o = V_A/I_C = 100/1\text{ mA} = 100\text{ k}\Omega$.</p>`,
  r`Answer: $g_m = 40\text{ mS}$, $r_\pi = 2.475\text{ k}\Omega$, $r_o = 100\text{ k}\Omega$.`)}

${h3(8, 'Last-Minute Exam Checklist')}
${PTS('Quick Verification Checklist Before Submitting', [
  r`<b>Mass-action & Fermi level:</b> Verify $n_0 p_0 = n_i^2$ and check if units are $\text{cm}^{-3}$ vs $\text{m}^{-3}$ ($1\text{ m}^{-3} = 10^{-6}\text{ cm}^{-3}$).`,
  r`<b>Einstein relation:</b> $D/\mu = V_T \approx 25.9\text{ mV}$ at $300\text{ K}$; multiply $\text{m}^2/\text{s}$ by $10^4$ to get $\text{cm}^2/\text{s}$.`,
  r`<b>Quasi-Fermi levels:</b> Under bias $V$, $|E_{fn} - E_{fp}| = qV$ directly (e.g., $V=2\text{ V} \Rightarrow 2\text{ eV}$).`,
  r`<b>Zener vs Avalanche:</b> Zener = tunneling, heavily doped, $<5\text{ V}$, negative TC. Avalanche = impact ionization, lightly doped, $>6\text{ V}$, positive TC.`,
  r`<b>BJT Early Effect:</b> Steeper $I_C$–$V_{CE}$ slope $\Rightarrow$ smaller $|V_A|$ and smaller $r_o = V_A/I_C$.`,
  r`<b>MOSFET:</b> Always check $V_{GS} \ge V_{TH}$ first, then compare $V_{DS}$ with $V_{OV} = V_{GS} - V_{TH}$ (triode vs saturation).`,
])}
${box('key', 'One-Glance Constants & Thermal Voltage', r`<p>$k_B = 1.38\times 10^{-23}\text{ J/K}$ · $V_T(300\text{ K}) = 25.85\text{ mV} \approx 26\text{ mV}$ · $hc \approx 1240\text{ eV}\cdot\text{nm}$ · $E_g(\text{Si}) = 1.12\text{ eV}$ · $E_g(\text{Ge}) = 0.66\text{ eV}$ · $E_g(\text{GaAs}) = 1.42\text{ eV}$.</p>`)}
{{CTA}}
`
