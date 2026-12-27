import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Dual nature, Bohr atom, X-rays, nuclear decay, and semiconductors with logic gates — high-yield NAT-heavy Physics scoring chapter.',
  refs: ['NCERT Class 12 Physics Ch. 11–14', 'IIT JAM Biotechnology PYQs (2016–2026)'],
  scope: 'Photoelectric effect, de Broglie waves, uncertainty principle, Bohr atom & H-spectra, X-rays & Compton effect, nuclear binding energy, radioactivity & half-life, fission/fusion, p-n junction diode, transistors, and Boolean logic gates',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '21 (2016–2026): 9 dual-nature, 8 atoms-nuclei, 4 semiconductors'],
  ['Format', '13 NAT · 5 MCQ · 3 MSQ (heavy numerical bias)'],
  ['Core skills', 'Unit conversion (eV ↔ J, nm ↔ Å ↔ m), Rydberg & half-life math, gate truth tables'],
  ['Top traps', 'Mixing Å vs nm, using speed in cm/s with SI h, forgetting 1/2^n remaining vs decayed'],
])}

${MAP('Modern Physics — Big-Picture Map', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="mp-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">MODERN PHYSICS (21 PYQs)</text>
  <line x1="270" y1="40" x2="110" y2="66" stroke="#64748b" stroke-width="1.5" marker-end="url(#mp-arr)"/>
  <line x1="340" y1="40" x2="340" y2="66" stroke="#64748b" stroke-width="1.5" marker-end="url(#mp-arr)"/>
  <line x1="410" y1="40" x2="570" y2="66" stroke="#64748b" stroke-width="1.5" marker-end="url(#mp-arr)"/>
  <rect x="16" y="70" width="192" height="68" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="112" y="90" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">DUAL NATURE (9 PYQs)</text>
  <text x="112" y="108" text-anchor="middle" fill="#334155" font-size="10.5">E = hν = hc/λ · Photoelectric</text>
  <text x="112" y="124" text-anchor="middle" fill="#334155" font-size="10.5">λ = h/p · Uncertainty Δx·Δp</text>
  <rect x="244" y="70" width="192" height="68" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="90" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">ATOMS &amp; NUCLEI (8 PYQs)</text>
  <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="10.5">Bohr · H-spectra · X-rays</text>
  <text x="340" y="124" text-anchor="middle" fill="#334155" font-size="10.5">BE/A · Decay N = N₀(1/2)ⁿ</text>
  <rect x="472" y="70" width="192" height="68" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="568" y="90" text-anchor="middle" fill="#a16207" font-size="11.5" font-weight="700">SEMICONDUCTORS (4 PYQs)</text>
  <text x="568" y="108" text-anchor="middle" fill="#334155" font-size="10.5">p-n junction · Zener · Rectifier</text>
  <text x="568" y="124" text-anchor="middle" fill="#334155" font-size="10.5">BJT · Logic gates (NAND/NOR)</text>
</svg>`, 'Three pillars account for 100% of JAM BT Modern Physics questions; NAT unit discipline earns quick marks.')}

<h3 data-sec="Photoelectric Effect & Photons">1. Photoelectric Effect &amp; Photon Energy</h3>
${C('Light consists of energy quanta (photons) carrying energy $E = h\\nu = hc/\\lambda$ and momentum $p = h/\\lambda = E/c$. When incident radiation has frequency $\\nu \\ge \\nu_0$ (threshold frequency), electrons are ejected instantaneously from a metal surface — even at very low intensity.')}
${bento(
  span(6, F('Photon Energy (SI & eV)', '$E = h\\nu = \\dfrac{hc}{\\lambda} \\approx \\dfrac{12400\\text{ eV}\\cdot\\text{\\AA}}{\\lambda(\\text{\\AA})}$', '1240 eV·nm shortcut')),
  span(6, F('Einstein Photoelectric Eq.', '$K_{\\max} = h\\nu - \\phi_0 = eV_0$', '$\\phi_0 = h\\nu_0 = hc/\\lambda_0$')),
  span(6, F('Photon Momentum & Flux', '$p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c},\\quad n = \\dfrac{P\\lambda}{hc}$', '$P$ = beam power (W)')),
  span(6, F('Stopping Potential', '$V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}$', 'Slope = $h/e$, independent of $I$'))
)}
${MAP('Photoelectric Effect — Stopping Potential & Photocurrent', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Left plot: Kmax vs nu -->
  <line x1="55" y1="150" x2="300" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="55" y1="150" x2="55" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="178" y="172" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Frequency ν →</text>
  <text x="20" y="88" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 20 88)">Kmax (eV)</text>
  <line x1="115" y1="150" x2="265" y2="35" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="165" y1="150" x2="295" y2="50" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>
  <line x1="115" y1="150" x2="55" y2="196" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="2,3" opacity="0"/>
  <circle cx="115" cy="150" r="3.5" fill="#2563eb"/>
  <circle cx="165" cy="150" r="3.5" fill="#16a34a"/>
  <text x="115" y="164" text-anchor="middle" fill="#2563eb" font-size="10">ν₀(A)</text>
  <text x="165" y="164" text-anchor="middle" fill="#16a34a" font-size="10">ν₀(B)</text>
  <text x="220" y="54" fill="#2563eb" font-size="10" font-weight="600">Metal A (slope = h)</text>
  <text x="222" y="84" fill="#16a34a" font-size="10" font-weight="600">Metal B (parallel!)</text>
  <text x="175" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Kmax = hν − φ₀ (parallel lines)</text>
  <!-- Right plot: I vs V -->
  <line x1="380" y1="150" x2="650" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="485" y1="150" x2="485" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="530" y="172" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Anode Potential V →</text>
  <text x="366" y="88" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 366 88)">Current I</text>
  <path d="M405,150 Q450,148 485,112 Q525,75 640,72" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M405,150 Q455,148 485,130 Q525,108 640,106" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
  <circle cx="405" cy="150" r="3.5" fill="#0f172a"/>
  <text x="405" y="164" text-anchor="middle" fill="#0f172a" font-size="10">−V₀</text>
  <text x="580" y="65" fill="#dc2626" font-size="10" font-weight="600">I₂ = 2I₁ (same ν)</text>
  <text x="580" y="99" fill="#7c3aed" font-size="10" font-weight="600">I₁ (lower intensity)</text>
  <text x="515" y="18" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Photocurrent vs Potential</text>
</svg>`, 'Left: slope is universal (h) for all metals. Right: intensity scales saturation current, NOT stopping potential V₀.')}
${key('Doubling intensity doubles <b>saturation photocurrent</b> (more photons/s → more photoelectrons/s) while keeping $K_{\\max}$ and $V_0$ unchanged. Increasing frequency (at fixed intensity) raises $V_0$.')}
${trap('<b>Zero-lag trap:</b> Wave theory predicts a time lag for weak light; experiment shows emission in $&lt;10^{-9}$ s whenever $\\lambda \\le \\lambda_0$. Also note $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$ and $1\\text{ nm} = 10\\text{ \\AA} = 10^{-9}\\text{ m}$.')}

<h3 data-sec="de Broglie & Uncertainty">2. de Broglie Matter Waves &amp; Uncertainty Principle</h3>
${C('Every moving particle of momentum $p = mv$ exhibits wave-like diffraction with wavelength $\\lambda = h/p$. For a charge $q$ accelerated from rest through potential difference $V$, kinetic energy $K = qV$ gives $\\lambda = h/\\sqrt{2mqV}$.')}
${bento(
  span(6, F('de Broglie Wavelength', '$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mK}}$', '$h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$')),
  span(6, F('Accelerated Electron', '$\\lambda_e = \\dfrac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm}$', 'Fastest JAM BT shortcut')),
  span(6, F('Thermal Neutron / Gas', '$\\lambda = \\dfrac{h}{\\sqrt{3mk_B T}}$', '$K_{\\text{avg}} = \\frac{3}{2}k_B T$')),
  span(6, F('Heisenberg Uncertainty', '$\\Delta x \\cdot \\Delta p_x \\ge \\dfrac{\\hbar}{2} = \\dfrac{h}{4\\pi}$', '$\\Delta E \\cdot \\Delta t \\ge \\dfrac{\\hbar}{2}$'))
)}
${T(['Particle (same $K$ or $V$)', 'Mass ratio', 'de Broglie $\\lambda$ scaling', 'Key note'], [
  ['Electron ($e^-$)', '$m_e$', '$\\lambda_e = 1.227/\\sqrt{V}$ nm', 'Largest $\\lambda$ for given $V$ or $K$'],
  ['Proton ($p^+$)', '$1836\\,m_e$', '$\\lambda_p = \\lambda_e / \\sqrt{1836}$', 'Same charge $q = e$'],
  ['Alpha ($\\alpha$, He$^{2+}$)', '$\\approx 4\\,m_p$', '$\\lambda_\\alpha = \\lambda_p / \\sqrt{8}$', 'Charge $q = 2e$, mass $4m_p$'],
])}
${key('Scaling shortcut: if accelerating voltage $V$ is multiplied by $k$, then $\\lambda \\to \\lambda / \\sqrt{k}$. Quadrupling $V$ ($k=4$) halves $\\lambda$ (factor $= 0.5$, asked directly in JAM BT 2022).')}

<h3 data-sec="Bohr Atom & Spectra">3. Bohr Atom &amp; Hydrogen Spectral Series</h3>
${C('Bohr quantized electron angular momentum as $L = mvr = n\\hbar$ ($n = 1, 2, 3, \\dots$) for hydrogen-like ions (atomic number $Z$, single electron: H, He$^+$, Li$^{2+}$).')}
${bento(
  span(4, F('Orbit Radius', '$r_n = 0.529\\,\\dfrac{n^2}{Z}\\text{ \\AA}$', '$a_0 = 0.529\\text{ \\AA}$')),
  span(4, F('Orbital Speed', '$v_n = 2.18 \\times 10^6\\,\\dfrac{Z}{n}\\text{ m/s}$', '$v_1/c \\approx 1/137$')),
  span(4, F('Energy Level', '$E_n = -13.6\\,\\dfrac{Z^2}{n^2}\\text{ eV}$', '$K_n = -E_n,\\; U_n = 2E_n$')),
  span(12, F('Rydberg Formula for Emitted Photon', '$\\dfrac{1}{\\lambda} = R_H Z^2 \\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right),\\qquad R_H = 1.097 \\times 10^7\\text{ m}^{-1},\\quad R_H hc = 13.6\\text{ eV} = 2.18 \\times 10^{-18}\\text{ J}$', '$n_2 > n_1$'))
)}
${MAP('Hydrogen Energy Levels & Spectral Series', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Energy levels -->
  <line x1="80" y1="22" x2="430" y2="22" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="72" y="26" text-anchor="end" fill="#475569" font-size="10.5">n = ∞</text>
  <text x="440" y="26" fill="#475569" font-size="10.5">0 eV (Ionized)</text>
  <line x1="80" y1="42" x2="430" y2="42" stroke="#334155" stroke-width="1.5"/>
  <text x="72" y="46" text-anchor="end" fill="#334155" font-size="10.5">n = 4</text>
  <text x="440" y="46" fill="#334155" font-size="10.5">−0.85 eV</text>
  <line x1="80" y1="62" x2="430" y2="62" stroke="#334155" stroke-width="1.5"/>
  <text x="72" y="66" text-anchor="end" fill="#334155" font-size="10.5">n = 3</text>
  <text x="440" y="66" fill="#334155" font-size="10.5">−1.51 eV</text>
  <line x1="80" y1="98" x2="430" y2="98" stroke="#334155" stroke-width="1.5"/>
  <text x="72" y="102" text-anchor="end" fill="#334155" font-size="10.5">n = 2</text>
  <text x="440" y="102" fill="#334155" font-size="10.5">−3.40 eV (1st excited)</text>
  <line x1="80" y1="162" x2="430" y2="162" stroke="#0f172a" stroke-width="2.2"/>
  <text x="72" y="166" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700">n = 1</text>
  <text x="440" y="166" fill="#0f172a" font-size="10.5" font-weight="700">−13.6 eV (Ground)</text>
  <!-- Transitions -->
  <line x1="140" y1="98" x2="140" y2="160" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="140,162 136,154 144,154" fill="#7c3aed"/>
  <line x1="168" y1="62" x2="168" y2="160" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="168,162 164,154 172,154" fill="#7c3aed"/>
  <text x="154" y="178" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700">Lyman (UV)</text>
  <line x1="255" y1="62" x2="255" y2="96" stroke="#dc2626" stroke-width="2"/>
  <polygon points="255,98 251,90 259,90" fill="#dc2626"/>
  <line x1="283" y1="42" x2="283" y2="96" stroke="#2563eb" stroke-width="2"/>
  <polygon points="283,98 279,90 287,90" fill="#2563eb"/>
  <text x="270" y="116" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">Balmer (Visible)</text>
  <text x="270" y="129" text-anchor="middle" fill="#475569" font-size="9.5">Hα: 3→2 = 656 nm</text>
  <line x1="375" y1="42" x2="375" y2="60" stroke="#ea580c" stroke-width="2"/>
  <polygon points="375,62 371,54 379,54" fill="#ea580c"/>
  <text x="375" y="79" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700">Paschen (IR)</text>
</svg>`, 'Ground → 1st excited (n=1→2) needs 10.2 eV. Balmer Hα (n=3→2) emits 1.89 eV = 656 nm red light.')}
${NCERT('Number of distinct emission lines when an electron jumps down from level $n$ to ground state: $\\dfrac{n(n-1)}{2}$.')}

<h3 data-sec="X-Rays & Compton Scattering">4. X-Rays &amp; Compton Effect</h3>
${C('When fast electrons accelerated through potential $V$ strike a high-$Z$ metal target, two X-ray components appear: (1) <b>Continuous (Bremsstrahlung)</b> spectrum from deceleration, with a sharp cutoff $\\lambda_{\\min}$; (2) <b>Characteristic</b> spikes ($K_\\alpha, K_\\beta$) from inner-shell transitions obeying Moseley’s law.')}
${bento(
  span(6, F('Cutoff Wavelength', '$\\lambda_{\\min} = \\dfrac{hc}{eV} \\approx \\dfrac{12400}{V}\\text{ \\AA}$', 'Depends only on $V$, not target')),
  span(6, F('Moseley’s Law', '$\\sqrt{\\nu} = a(Z - b)$', 'For $K_\\alpha$: $b \\approx 1$')),
  span(12, F('Compton Wavelength Shift', '$\\Delta\\lambda = \\lambda\' - \\lambda = \\dfrac{h}{m_e c}(1 - \\cos\\theta) = 0.0243(1 - \\cos\\theta)\\text{ \\AA}$', 'Max shift at $\\theta = 180^\\circ$'))
)}
${MAP('Typical X-Ray Intensity Spectrum', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="125" x2="60" y2="18" stroke="#334155" stroke-width="1.5"/>
  <text x="340" y="144" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Wavelength λ →</text>
  <text x="26" y="72" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 26 72)">Intensity</text>
  <path d="M120,125 Q145,55 190,62 L235,66 L243,28 L251,68 L305,76 L313,18 L322,78 Q420,98 595,120" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="120" y1="125" x2="120" y2="102" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="120" y="138" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">λmin</text>
  <text x="243" y="23" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Kβ</text>
  <text x="313" y="14" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Kα</text>
  <text x="480" y="75" fill="#475569" font-size="10.5">Continuous (Bremsstrahlung)</text>
  <text x="480" y="91" fill="#475569" font-size="10.5">depends on tube voltage V</text>
</svg>`, 'Sharp Kα (n=2→1) and Kβ (n=3→1) peaks depend on the target element Z; λmin depends only on accelerating voltage V.')}

<h3 data-sec="Nuclear Physics & Radioactivity">5. Nuclear Physics, Binding Energy &amp; Radioactivity</h3>
${C('Nuclear radius scales as $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$), so nuclear <b>density is constant</b> for all nuclei ($\\sim 2.3 \\times 10^{17}\\text{ kg/m}^3$). The mass defect $\\Delta m = [Zm_p + (A-Z)m_n] - M$ converts to binding energy ($1\\text{ u} \\approx 931.5\\text{ MeV}$).')}
${bento(
  span(6, F('Binding Energy', '$BE = \\Delta m \\times 931.5\\text{ MeV}$', 'Stability peaks at $^{56}$Fe (~8.8 MeV/nucleon)')),
  span(6, F('Decay Law', '$N(t) = N_0 e^{-\\lambda t} = N_0\\left(\\dfrac{1}{2}\\right)^{t/T_{1/2}}$', 'Activity $A = \\lambda N = A_0 e^{-\\lambda t}$')),
  span(6, F('Half-life & Mean Life', '$T_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda},\\quad \\tau = \\dfrac{1}{\\lambda} = \\dfrac{T_{1/2}}{0.693}$', '$\\tau \\approx 1.44\\,T_{1/2}$')),
  span(6, F('Effective Decay Constant', '$\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2,\\quad \\dfrac{1}{T_{\\text{eff}}} = \\dfrac{1}{T_1} + \\dfrac{1}{T_2}$', 'Parallel decay modes'))
)}
${MAP('Binding Energy per Nucleon vs Mass Number A', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="130" x2="620" y2="130" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="130" x2="60" y2="18" stroke="#334155" stroke-width="1.5"/>
  <text x="340" y="148" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Mass Number A →</text>
  <text x="24" y="74" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" transform="rotate(-90 24 74)">BE/A (MeV)</text>
  <path d="M72,115 Q95,48 125,42 Q155,36 215,28 Q350,32 590,46" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <circle cx="215" cy="28" r="4" fill="#dc2626"/>
  <text x="215" y="19" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">⁵⁶Fe (~8.8 MeV)</text>
  <text x="115" y="96" fill="#2563eb" font-size="10.5" font-weight="700">← FUSION</text>
  <text x="115" y="109" fill="#475569" font-size="9.5">(light nuclei combine)</text>
  <text x="485" y="88" fill="#ea580c" font-size="10.5" font-weight="700">FISSION →</text>
  <text x="485" y="101" fill="#475569" font-size="9.5">(²³⁵U splits ~200 MeV)</text>
  <text x="580" y="40" text-anchor="end" fill="#475569" font-size="9.5">²³⁸U (~7.6 MeV)</text>
</svg>`, 'Both fusion (A < 56) and fission (A > 56) move toward the peak near ⁵⁶Fe, releasing energy.')}
${T(['Decay Type', 'Emitted Particle', 'Change in $A$', 'Change in $Z$', 'Note'], [
  ['$\\alpha$-decay', '$^4_2$He nucleus', '$A - 4$', '$Z - 2$', 'Heavy nuclei ($A > 200$)'],
  ['$\\beta^-$-decay', '$e^- + \\bar{\\nu}_e$', '$A$ (unchanged)', '$Z + 1$', '$n \\to p + e^- + \\bar{\\nu}_e$'],
  ['$\\beta^+$-decay', '$e^+ + \\nu_e$', '$A$ (unchanged)', '$Z - 1$', '$p \\to n + e^+ + \\nu_e$'],
  ['$\\gamma$-decay', 'High-energy photon', '$A$ (unchanged)', '$Z$ (unchanged)', 'De-excitation only'],
])}

<h3 data-sec="Semiconductors & Logic Gates">6. Semiconductors, Diodes &amp; Logic Gates</h3>
${C('Intrinsic semiconductors (Si: $E_g \\approx 1.1\\text{ eV}$, Ge: $E_g \\approx 0.7\\text{ eV}$) have $n_e = n_h = n_i$. Doping with pentavalent impurities (P, As, Sb) creates <b>n-type</b>; trivalent impurities (B, Al, Ga) creates <b>p-type</b>. Mass action law: $n_e n_h = n_i^2$.')}
${VS(['p-n Junction Diode', 'Zener Diode', 'BJT Transistor'], [
  ['Forward bias: low resistance ($V_B \\approx 0.7\\text{ V}$ Si)', 'Heavily doped, operated in <b>reverse breakdown</b>', 'Current-controlled switch/amplifier'],
  ['Reverse bias: tiny leakage current', 'Used as <b>voltage regulator</b>', '$I_E = I_B + I_C$, $\\beta = I_C/I_B$'],
  ['Half-wave &amp; full-wave <b>rectifier</b>', 'Constant output voltage $V_Z$', '$\\alpha = I_C/I_E = \\beta/(1+\\beta)$'],
])}
${MAP('Standard Logic Gate Symbols & Boolean Expressions', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- AND -->
  <g transform="translate(18,22)">
    <line x1="0" y1="12" x2="20" y2="12" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="32" x2="20" y2="32" stroke="#334155" stroke-width="1.5"/>
    <path d="M20,4 L40,4 A18,18 0 0,1 40,40 L20,40 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="58" y1="22" x2="76" y2="22" stroke="#334155" stroke-width="1.5"/>
    <text x="38" y="60" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">AND</text>
    <text x="38" y="74" text-anchor="middle" fill="#475569" font-size="10">Y = A·B</text>
  </g>
  <!-- OR -->
  <g transform="translate(148,22)">
    <line x1="0" y1="12" x2="24" y2="12" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="32" x2="24" y2="32" stroke="#334155" stroke-width="1.5"/>
    <path d="M18,4 Q30,22 18,40 Q42,40 58,22 Q42,4 18,4 Z" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
    <line x1="58" y1="22" x2="76" y2="22" stroke="#334155" stroke-width="1.5"/>
    <text x="38" y="60" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">OR</text>
    <text x="38" y="74" text-anchor="middle" fill="#475569" font-size="10">Y = A+B</text>
  </g>
  <!-- NOT -->
  <g transform="translate(278,22)">
    <line x1="0" y1="22" x2="20" y2="22" stroke="#334155" stroke-width="1.5"/>
    <polygon points="20,6 20,38 50,22" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
    <circle cx="54" cy="22" r="4" fill="#fff" stroke="#ca8a04" stroke-width="1.8"/>
    <line x1="58" y1="22" x2="76" y2="22" stroke="#334155" stroke-width="1.5"/>
    <text x="38" y="60" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">NOT</text>
    <text x="38" y="74" text-anchor="middle" fill="#475569" font-size="10">Y = Ā</text>
  </g>
  <!-- NAND -->
  <g transform="translate(408,22)">
    <line x1="0" y1="12" x2="20" y2="12" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="32" x2="20" y2="32" stroke="#334155" stroke-width="1.5"/>
    <path d="M20,4 L40,4 A18,18 0 0,1 40,40 L20,40 Z" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
    <circle cx="62" cy="22" r="4" fill="#fff" stroke="#dc2626" stroke-width="1.8"/>
    <line x1="66" y1="22" x2="80" y2="22" stroke="#334155" stroke-width="1.5"/>
    <text x="40" y="60" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">NAND (Universal)</text>
    <text x="40" y="74" text-anchor="middle" fill="#475569" font-size="10">0 only if A=B=1</text>
  </g>
  <!-- NOR -->
  <g transform="translate(544,22)">
    <line x1="0" y1="12" x2="24" y2="12" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="32" x2="24" y2="32" stroke="#334155" stroke-width="1.5"/>
    <path d="M18,4 Q30,22 18,40 Q42,40 58,22 Q42,4 18,4 Z" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
    <circle cx="62" cy="22" r="4" fill="#fff" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="66" y1="22" x2="80" y2="22" stroke="#334155" stroke-width="1.5"/>
    <text x="40" y="60" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">NOR (Universal)</text>
    <text x="40" y="74" text-anchor="middle" fill="#475569" font-size="10">1 only if A=B=0</text>
  </g>
</svg>`, 'De Morgan’s Laws: $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ and $\\overline{A+B} = \\bar{A}\\cdot\\bar{B}$. NAND and NOR are universal gates.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Photon Wavelength [JAM BT 2026 NAT]',
  'A photon has energy $3.1 \\times 10^{-19}$ J. Find its wavelength in Å ($h = 6.6 \\times 10^{-34}$ J·s, $c = 3 \\times 10^{10}$ cm/s).',
  'Convert $c = 3 \\times 10^8$ m/s.<br>$\\lambda = \\dfrac{hc}{E} = \\dfrac{6.6 \\times 10^{-34} \\times 3 \\times 10^8}{3.1 \\times 10^{-19}} = 6.387 \\times 10^{-7}\\text{ m} = \\mathbf{6387\\text{ \\AA}}$.')}
${ex('2. Hydrogen Transition n=3→2 [JAM BT 2025 NAT]',
  'Find the wavelength (in nm) of a photon emitted during $n=3 \\to n=2$ in H atom ($R_H = 2.18 \\times 10^{-18}$ J, $h = 6.626 \\times 10^{-34}$ J·s, $c = 3 \\times 10^8$ m/s).',
  '$\\Delta E = R_H\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = 2.18 \\times 10^{-18} \\times \\frac{5}{36} = 3.028 \\times 10^{-19}$ J.<br>$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{1.988 \\times 10^{-25}}{3.028 \\times 10^{-19}} = 6.56 \\times 10^{-7}\\text{ m} = \\mathbf{656\\text{ nm}}$.')}
${ex('3. Radiocarbon Dating [JAM BT 2024 NAT]',
  'Living plant has $10$ mg/kg of $^{14}$C; fossil has $2.5$ mg/kg. If $T_{1/2} = 5730$ yr, find the fossil’s age.',
  '$\\dfrac{N}{N_0} = \\dfrac{2.5}{10} = \\dfrac{1}{4} = \\left(\\dfrac{1}{2}\\right)^2 \\implies n = 2$ half-lives.<br>Age $= 2 \\times 5730 = \\mathbf{11460\\text{ years}}$.')}
${ex('4. Electron de Broglie Wavelength [JAM BT 2023 NAT]',
  'An electron is accelerated from rest through $200$ V. Find its de Broglie wavelength in nm.',
  'Use shortcut: $\\lambda_e = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm} = \\dfrac{1.227}{\\sqrt{200}} = \\dfrac{1.227}{14.14} \\approx \\mathbf{0.087\\text{ nm}}$ (accepted: 0.08–0.09 nm).')}
${ex('5. Logic Gate Truth Table [JAM BT 2020 NAT]',
  'Given inputs $(A,B) \\to Y$: $(0,0)\\to 1$, $(0,1)\\to 1$, $(1,1)\\to 0$. Find $Y$ for $(1,0)$.',
  'The output is $0$ only when both inputs are $1$ — that is a <b>NAND</b> gate ($Y = \\overline{A\\cdot B}$).<br>For $(1,0)$: $A\\cdot B = 0 \\implies Y = \\overline{0} = \\mathbf{1}$.')}
${ex('6. Beta Decay Half-Life [JAM BT 2018 MCQ]',
  'A nucleus undergoes $\\beta$-decay with $T_{1/2} = 4$ min. Starting with $4096$ nuclei at $t=0$, how many remain after $20$ min?',
  'Number of half-lives $n = 20/4 = 5$.<br>$N = 4096 \\times (1/2)^5 = 4096 / 32 = \\mathbf{128\\text{ nuclei}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Convert every unit to SI first — especially $c = 3\\times 10^8$ m/s (NOT cm/s) and $1$ eV $= 1.6\\times 10^{-19}$ J.',
  'Memorize the three power shortcuts: $E(\\text{eV}) = 1240/\\lambda(\\text{nm})$, $\\lambda_e(\\text{nm}) = 1.227/\\sqrt{V}$, $\\lambda_{\\min}(\\text{\\AA}) = 12400/V$.',
  'In decay problems, check whether the question asks for nuclei <b>remaining</b> ($N$) or <b>decayed</b> ($N_0 - N$).',
  'In photoelectric graphs, slope of $K_{\\max}$–$\\nu$ is $h$ (universal); slope of $V_0$–$\\nu$ is $h/e$.',
  'NAND outputs 0 only at $(1,1)$; NOR outputs 1 only at $(0,0)$.',
])}
{{CTA}}`
