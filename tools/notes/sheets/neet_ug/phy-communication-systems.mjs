import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete Class 12 NCERT Chapter 15 revision: communication block diagram, signal & media bandwidths, ground/sky/space wave propagation, LOS range, AM/FM/PM spectra, modulation index, power, and envelope detection.',
  refs: ['NCERT Class 12 Physics, Ch. 15 (Communication Systems)', 'NEET / AIIMS / JEE Main Legacy PYQs'],
  scope: 'Elements of communication, transducers & repeaters, bandwidth, propagation of EM waves, LOS range, need for modulation, AM/FM/PM, spectra, power, production & detection of AM',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '0 (2017–25)'], ['Status', 'Legacy / Ch. 15'], ['High-Yield', 'AM, LOS, Prop.'], ['Traps', 'BW=2fₘ, μ, √(2Rh)']])}

${MAP('Big-Picture Concept Map — Communication Systems', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#475569" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="122" height="60" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.4"/>
  <text x="69" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. Signals &amp; System</text>
  <text x="69" y="83" text-anchor="middle" font-size="9.5" fill="#4338ca">Transducer · Repeater</text>
  <text x="69" y="96" text-anchor="middle" font-size="9.5" fill="#4338ca">Bandwidth · Noise</text>

  <line x1="130" y1="72" x2="162" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#cs-arr)"/>

  <rect x="164" y="42" width="142" height="60" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="235" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#164e63">2. Modulation</text>
  <text x="235" y="83" text-anchor="middle" font-size="9.5" fill="#0e7490">AM · FM · PM</text>
  <text x="235" y="96" text-anchor="middle" font-size="9.5" fill="#0e7490">Antenna l ≈ λ/4</text>

  <line x1="306" y1="72" x2="338" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#cs-arr)"/>

  <rect x="340" y="14" width="166" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="423" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">3. Wave Propagation</text>
  <text x="423" y="53" text-anchor="middle" font-size="9.5" fill="#15803d">Ground · Sky · Space (LOS)</text>

  <rect x="340" y="80" width="166" height="54" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="423" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#713f12">4. Spectra &amp; Power</text>
  <text x="423" y="119" text-anchor="middle" font-size="9.5" fill="#a16207">USB · LSB · BW = 2fₘ · Pₜ</text>

  <line x1="506" y1="41" x2="538" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#cs-arr)"/>
  <line x1="506" y1="107" x2="538" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#cs-arr)"/>

  <rect x="540" y="42" width="132" height="60" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="606" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">5. Detection</text>
  <text x="606" y="83" text-anchor="middle" font-size="9.5" fill="#be185d">Rectifier + Envelope</text>
  <text x="606" y="96" text-anchor="middle" font-size="9.5" fill="#be185d">Detector → Output</text>
</svg>`, 'Note: Communication Systems was removed from the rationalised NEET UG 2024 syllabus, but remains essential for foundational EM-wave revision and legacy/CET exams.')}

<h3 data-sec="Elements of a Communication System">1. Elements of a Communication System</h3>
${C('Every communication system transfers information from a source to a user across a medium using three essential blocks: <b>Transmitter</b>, <b>Channel</b>, and <b>Receiver</b>. In <b>point-to-point</b> communication (e.g. telephony), a single link connects one transmitter to one receiver. In <b>broadcast</b> mode (e.g. radio, TV), one transmitter serves many receivers simultaneously.')}

<div class="fig">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cs-b-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#334155" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="104" height="50" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.3"/>
  <text x="60" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Information</text>
  <text x="60" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Source</text>

  <line x1="112" y1="49" x2="146" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#cs-b-arr)"/>
  <text x="129" y="41" text-anchor="middle" font-size="8.5" fill="#475569">msg</text>

  <rect x="148" y="24" width="108" height="50" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="202" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Transmitter</text>
  <text x="202" y="60" text-anchor="middle" font-size="8.8" fill="#4338ca">(Mod. + Amp.)</text>

  <line x1="256" y1="49" x2="294" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#cs-b-arr)"/>

  <rect x="296" y="24" width="104" height="50" rx="6" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="348" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#164e63">Channel</text>
  <text x="348" y="60" text-anchor="middle" font-size="8.8" fill="#0e7490">(Wire / Air / Fibre)</text>

  <rect x="313" y="106" width="70" height="32" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="348" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Noise</text>
  <line x1="348" y1="106" x2="348" y2="76" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2" marker-end="url(#cs-b-arr)"/>

  <line x1="400" y1="49" x2="438" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#cs-b-arr)"/>

  <rect x="440" y="24" width="108" height="50" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="494" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Receiver</text>
  <text x="494" y="60" text-anchor="middle" font-size="8.8" fill="#15803d">(Demod. + Amp.)</text>

  <line x1="548" y1="49" x2="582" y2="49" stroke="#334155" stroke-width="1.5" marker-end="url(#cs-b-arr)"/>

  <rect x="584" y="24" width="88" height="50" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.3"/>
  <text x="628" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">User of</text>
  <text x="628" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Information</text>

  <rect x="148" y="102" width="128" height="36" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
  <text x="212" y="117" text-anchor="middle" font-size="8.8" font-weight="600" fill="#334155">Transmitted Signal</text>
  <text x="212" y="130" text-anchor="middle" font-size="8.4" fill="#64748b">High power, modulated</text>

  <rect x="440" y="102" width="128" height="36" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
  <text x="504" y="117" text-anchor="middle" font-size="8.8" font-weight="600" fill="#334155">Received Signal</text>
  <text x="504" y="130" text-anchor="middle" font-size="8.4" fill="#64748b">Attenuated + noise</text>
</svg>
<div class="fig-cap">Figure 1. General block diagram of a communication system showing signal flow and noise injection in the channel.</div>
</div>

${T(['Term', 'Concise Definition &amp; Role'], [
  ['<b>Transducer</b>', 'Converts one form of energy into another (e.g., microphone: sound → electrical; loudspeaker: electrical → sound).'],
  ['<b>Signal</b>', 'Information converted into electrical form suitable for transmission. Either <i>analog</i> (continuous) or <i>digital</i> (discrete pulses).'],
  ['<b>Noise</b>', 'Unwanted electrical signals that disturb transmission/processing; may originate inside or outside the system.'],
  ['<b>Attenuation</b>', 'Loss of strength of a signal while propagating through a medium.'],
  ['<b>Amplification</b>', 'Increasing the amplitude (and hence strength) of a signal using an electronic amplifier to compensate for attenuation.'],
  ['<b>Range</b>', 'Largest distance between a source and a destination up to which the signal is received with sufficient strength.'],
  ['<b>Bandwidth</b>', 'Frequency range over which an equipment operates, or the portion of the spectrum occupied by the signal.'],
  ['<b>Modulation</b>', 'Superimposing a low-frequency message signal onto a high-frequency carrier wave to enable practical long-distance transmission.'],
  ['<b>Demodulation</b>', 'Retrieval of the original information from the modulated carrier wave at the receiver (reverse of modulation).'],
  ['<b>Repeater</b>', 'Combination of a <b>receiver + amplifier + transmitter</b> placed along the path to pick up, boost, and retransmit signals (e.g., communication satellites), extending range.'],
])}

${NCERT('A repeater picks up the signal from the transmitter, amplifies and retransmits it to the receiver, sometimes with a change in carrier frequency.')}

<h3 data-sec="Bandwidth of Signals &amp; Transmission Media">2. Bandwidth of Signals &amp; Transmission Media</h3>
${C('To transmit a signal without distortion, the transmission medium must have a bandwidth at least equal to the bandwidth of the message signal.')}

${MATRIX(['Signal Type', 'Frequency Range / Bandwidth', 'Transmission Medium', 'Typical Bandwidth'], [
  ['<b>Speech</b>', '300 Hz – 3100 Hz (BW = 2800 Hz)', '<b>Twisted-pair wire</b>', '≈ 750 MHz (for short distance)'],
  ['<b>Music</b>', '20 Hz – 20 kHz (BW ≈ 20 kHz)', '<b>Coaxial cable</b>', '≈ 750 MHz (up to ~18 GHz)'],
  ['<b>Video</b>', '4.2 MHz', '<b>Optical fibre</b>', '100 GHz – 1000 GHz (in THz carrier)'],
  ['<b>TV (Video + Audio)</b>', '6 MHz', '<b>Free space (Radio)</b>', 'Few 100 kHz – few GHz'],
])}

${key('For digital signals (rectangular pulses), the fundamental frequency is $\\nu_0 = 1/T$. Higher harmonics ($2\\nu_0, 3\\nu_0, \\dots$) are needed to preserve sharp edges; higher bandwidth gives a faithful pulse shape.')}

<h3 data-sec="Propagation of Electromagnetic Waves">3. Propagation of Electromagnetic Waves</h3>
${C('Radio waves travel from transmitting antenna to receiving antenna via three main modes depending on frequency: <b>Ground wave</b>, <b>Sky wave</b>, and <b>Space wave</b>.')}

<div class="fig">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Earth surface -->
  <path d="M 30 165 Q 340 120 650 165" fill="none" stroke="#334155" stroke-width="2"/>
  <path d="M 30 165 Q 340 120 650 165 L 650 182 L 30 182 Z" fill="#e2e8f0" opacity="0.5"/>
  <!-- Ionosphere -->
  <path d="M 30 58 Q 340 18 650 58" fill="none" stroke="#0891b2" stroke-width="1.6" stroke-dasharray="6,4"/>
  <path d="M 30 42 Q 340 2 650 42 L 650 58 Q 340 18 30 58 Z" fill="#cffafe" opacity="0.5"/>
  <text x="340" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#155e75">Ionosphere (65–400 km) — D, E, F₁, F₂ Layers</text>

  <!-- Tx Tower -->
  <line x1="115" y1="154" x2="115" y2="108" stroke="#0f172a" stroke-width="2.5"/>
  <circle cx="115" cy="106" r="3.5" fill="#4f46e5"/>
  <text x="115" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Tx</text>

  <!-- Rx1 (Ground/LOS) -->
  <line x1="360" y1="143" x2="360" y2="112" stroke="#0f172a" stroke-width="2"/>
  <circle cx="360" cy="110" r="3" fill="#16a34a"/>
  <text x="360" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Rx₁</text>

  <!-- Rx2 (Sky) -->
  <line x1="560" y1="153" x2="560" y2="116" stroke="#0f172a" stroke-width="2"/>
  <circle cx="560" cy="114" r="3" fill="#0891b2"/>
  <text x="560" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Rx₂</text>

  <!-- Ground wave -->
  <path d="M 118 148 Q 240 128 358 140" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4,2"/>
  <text x="235" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Ground wave (&lt; 2 MHz)</text>

  <!-- Space wave (LOS) -->
  <line x1="118" y1="106" x2="357" y2="110" stroke="#16a34a" stroke-width="2"/>
  <text x="238" y="101" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Space / LOS wave (&gt; 40 MHz)</text>

  <!-- Sky wave -->
  <path d="M 118 104 Q 250 48 340 42 Q 430 48 557 112" fill="none" stroke="#0284c7" stroke-width="2"/>
  <text x="452" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Sky wave (3–30 MHz)</text>
</svg>
<div class="fig-cap">Figure 2. Three modes of EM wave propagation: ground wave follows Earth's curvature, sky wave reflects from the ionosphere, and space wave travels line-of-sight.</div>
</div>

${T(['Mode', 'Frequency Range', 'Mechanism &amp; Key Limits', 'Typical Use'], [
  ['<b>Ground wave</b> (Surface)', 'Up to ~2 MHz (medium wave)', 'Glides along Earth’s surface; induces currents in ground → strong attenuation with increasing frequency and distance.', 'AM radio broadcast (daytime), maritime'],
  ['<b>Sky wave</b> (Ionospheric)', '3 MHz – 30 MHz (short wave)', 'Total internal reflection from ionised layers (D, E, F₁, F₂; 65–400 km). Waves above ~30–40 MHz penetrate the ionosphere.', 'Long-distance SW radio broadcast'],
  ['<b>Space wave</b> (LOS)', '&gt; 40 MHz (VHF, UHF, µ-wave)', 'Travels straight from Tx to Rx antenna (line-of-sight). Limited by Earth’s curvature; requires tall towers or satellites.', 'TV broadcast, FM radio, mobile, radar'],
])}

${bento(
  span(6, F('Critical frequency (f_c)', '$f_c = 9\\sqrt{N_{\\max}}$', 'N_max in m⁻³; max f reflected at vertical incidence')),
  span(6, F('LOS range (single antenna)', '$d_T = \\sqrt{2Rh_T}$', 'R = 6.4×10⁶ m = Earth radius')),
  span(6, F('Total LOS distance', '$d_M = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$', 'Between Tx (h_T) and Rx (h_R)')),
  span(6, F('Broadcast coverage area', '$A = \\pi d_T^2 = 2\\pi R h_T$', 'Population covered = σ · A')),
)}

<div class="fig">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Earth arc -->
  <path d="M 100 135 Q 340 70 580 135" fill="none" stroke="#334155" stroke-width="2"/>
  <path d="M 100 135 Q 340 70 580 135 L 580 146 L 100 146 Z" fill="#e2e8f0" opacity="0.45"/>
  <!-- Tx tower -->
  <line x1="210" y1="112" x2="210" y2="52" stroke="#4f46e5" stroke-width="2.5"/>
  <circle cx="210" cy="50" r="3.5" fill="#4f46e5"/>
  <text x="195" y="84" text-anchor="end" font-size="10" font-weight="700" fill="#4f46e5">hᵀ</text>
  <!-- Horizon point B -->
  <circle cx="352" cy="102" r="3" fill="#0f172a"/>
  <text x="352" y="122" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Horizon</text>
  <!-- Rx tower -->
  <line x1="478" y1="114" x2="478" y2="66" stroke="#16a34a" stroke-width="2.5"/>
  <circle cx="478" cy="64" r="3.5" fill="#16a34a"/>
  <text x="492" y="92" font-size="10" font-weight="700" fill="#16a34a">hᴿ</text>
  <!-- Tangent LOS line -->
  <line x1="210" y1="50" x2="352" y2="102" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="352" y1="102" x2="478" y2="64" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="282" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">dᵀ = √(2Rhᵀ)</text>
  <text x="415" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">dᴿ = √(2Rhᴿ)</text>
  <text x="340" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Maximum LOS Distance: dᴹ = dᵀ + dᴿ</text>
</svg>
<div class="fig-cap">Figure 3. Line-of-sight (LOS) propagation geometry over spherical Earth of radius R = 6400 km.</div>
</div>

${trap('Always convert $h_T$ and $h_R$ to metres and use $R = 6.4 \\times 10^6\\text{ m}$ in $d = \\sqrt{2Rh}$. For <i>two</i> towers, add the square roots separately: $\\sqrt{2Rh_T} + \\sqrt{2Rh_R} \\neq \\sqrt{2R(h_T+h_R)}$.')}

<h3 data-sec="Need for Modulation">4. Need for Modulation</h3>
${STEPS('Three reasons baseband signals cannot be radiated directly', [
  '<b>Size of antenna:</b> For efficient radiation, antenna length must be at least $l = \\lambda/4$. For a 15 kHz audio signal, $\\lambda = c/f = 3\\times10^8 / 15\\times10^3 = 20\\text{ km}$, needing a <b>5 km</b> antenna — impossible! Raising frequency to 1 MHz gives $\\lambda = 300\\text{ m} \\implies l = 75\\text{ m}$ (practical).',
  '<b>Effective power radiated:</b> For a linear antenna of length $l$, radiated power scales as $P \\propto (l/\\lambda)^2$. High frequency (small $\\lambda$) dramatically increases radiated power for the same antenna size.',
  '<b>Mixing up of signals:</b> All audio stations occupy the same 20 Hz – 20 kHz band and would interfere. Assigning each station a distinct carrier frequency allows frequency-division multiplexing.',
])}

<h3 data-sec="Amplitude Modulation (AM)">5. Amplitude Modulation (AM)</h3>
${C('In AM, the <b>amplitude</b> of the high-frequency carrier $c(t) = A_c \\sin(\\omega_c t)$ is varied linearly in accordance with the instantaneous value of the modulating signal $m(t) = A_m \\sin(\\omega_m t)$.')}

${bento(
  span(12, F('AM Wave Equation', '$c_m(t) = (A_c + A_m \\sin \\omega_m t)\\sin \\omega_c t = A_c\\sin\\omega_c t + \\frac{\\mu A_c}{2}\\cos(\\omega_c - \\omega_m)t - \\frac{\\mu A_c}{2}\\cos(\\omega_c + \\omega_m)t$', 'Expanded into carrier + LSB + USB')),
  span(6, F('Modulation index (μ)', '$\\mu = \\frac{A_m}{A_c} = \\frac{A_{\\max} - A_{\\min}}{A_{\\max} + A_{\\min}}$', 'Keep μ ≤ 1 to avoid distortion')),
  span(6, F('AM Bandwidth', '$BW = f_{USB} - f_{LSB} = 2f_m$', 'Independent of carrier f_c')),
  span(6, F('Total AM Power', '$P_t = P_c\\left(1 + \\frac{\\mu^2}{2}\\right)$', 'At μ = 1: P_t = 1.5 P_c')),
  span(6, F('Sideband Power &amp; Efficiency', '$P_{SB} = P_{USB} + P_{LSB} = \\frac{\\mu^2}{2} P_c$', 'Max η (at μ=1) = 33.3%')),
)}

<div class="fig">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axis -->
  <line x1="40" y1="74" x2="640" y2="74" stroke="#94a3b8" stroke-width="1"/>
  <!-- Upper & Lower Envelope -->
  <path d="M 40 34 Q 115 10 190 34 T 340 34 T 490 34 T 640 34" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <path d="M 40 114 Q 115 138 190 114 T 340 114 T 490 114 T 640 114" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <!-- High frequency AM wave inside envelope (stylised zig-sine) -->
  <path d="M40 74 L48 30 L56 118 L64 26 L72 122 L80 24 L88 124 L96 22 L104 126 L112 22 L120 126 L128 24 L136 124 L144 26 L152 122 L160 30 L168 118 L176 34 L184 114 L192 38 L200 110 L208 42 L216 106 L224 46 L232 102 L240 48 L248 100 L256 48 L264 100 L272 46 L280 102 L288 42 L296 106 L304 38 L312 110 L320 34 L328 114 L336 30 L344 118 L352 26 L360 122 L368 24 L376 124 L384 22 L392 126 L400 22 L408 126 L416 24 L424 124 L432 26 L440 122 L448 30 L456 118 L464 34 L472 114 L480 38 L488 110 L496 42 L504 106 L512 46 L520 102 L528 48 L536 100 L544 48 L552 100 L560 46 L568 102 L576 42 L584 106 L592 38 L600 110 L608 34 L616 114 L624 30 L632 118 L640 74" fill="none" stroke="#4f46e5" stroke-width="1.3"/>
  <!-- Amax bracket -->
  <line x1="112" y1="22" x2="112" y2="126" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="2,2"/>
  <text x="112" y="15" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Aₘₐₓ = A꜀ + Aₘ</text>
  <!-- Amin bracket -->
  <line x1="252" y1="48" x2="252" y2="100" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="2,2"/>
  <text x="252" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Aₘᵢₙ = A꜀ − Aₘ</text>
  <!-- Legend -->
  <text x="530" y="15" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Dashed: Modulating envelope</text>
</svg>
<div class="fig-cap">Figure 4. Amplitude-modulated (AM) wave with μ &lt; 1 showing peak-to-peak envelope variation between Aₘₐₓ and Aₘᵢₙ.</div>
</div>

<div class="fig">
<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axes -->
  <line x1="80" y1="102" x2="600" y2="102" stroke="#334155" stroke-width="1.5"/>
  <line x1="80" y1="102" x2="80" y2="16" stroke="#334155" stroke-width="1.5"/>
  <text x="64" y="24" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">Amp.</text>
  <text x="615" y="106" font-size="9.5" font-weight="700" fill="#334155">f</text>

  <!-- LSB -->
  <line x1="230" y1="102" x2="230" y2="62" stroke="#0891b2" stroke-width="3.5"/>
  <text x="230" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">μA꜀ / 2</text>
  <text x="230" y="118" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">f꜀ − fₘ (LSB)</text>

  <!-- Carrier -->
  <line x1="340" y1="102" x2="340" y2="28" stroke="#4f46e5" stroke-width="4"/>
  <text x="340" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">A꜀ (Carrier)</text>
  <text x="340" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">f꜀</text>

  <!-- USB -->
  <line x1="450" y1="102" x2="450" y2="62" stroke="#0891b2" stroke-width="3.5"/>
  <text x="450" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">μA꜀ / 2</text>
  <text x="450" y="118" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">f꜀ + fₘ (USB)</text>

  <!-- BW arrow -->
  <line x1="230" y1="84" x2="450" y2="84" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="340" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">Bandwidth = 2fₘ</text>
</svg>
<div class="fig-cap">Figure 5. Frequency spectrum of an AM wave: carrier at f꜀ flanked by lower sideband (LSB) and upper sideband (USB).</div>
</div>

${key('The carrier wave carries <b>no information</b>; information resides solely in the sidebands ($f_c \\pm f_m$). At $\\mu = 1$ (100% modulation), total power is $1.5\\,P_c$ and only <b>1/3 (33.3%)</b> is useful sideband power.')}

<h3 data-sec="FM &amp; PM Modulation Comparison">6. Frequency Modulation (FM) &amp; Phase Modulation (PM)</h3>
${C('In angle modulation (FM and PM), carrier <b>amplitude stays constant</b> while the frequency or phase varies with the message signal. Constant amplitude makes FM far more immune to amplitude-based atmospheric noise than AM.')}

${bento(
  span(6, F('FM Modulation Index (β)', '$\\beta = \\frac{\\Delta f}{f_m}$', 'Δf = max frequency deviation')),
  span(6, F('Carson’s Rule (FM BW)', '$BW \\approx 2(\\Delta f + f_m) = 2f_m(\\beta + 1)$', 'Wider BW than AM for high fidelity')),
)}

${MATRIX(['Feature', 'AM (Amplitude Mod.)', 'FM (Frequency Mod.)', 'PM (Phase Mod.)'], [
  ['<b>Varied parameter</b>', 'Carrier amplitude', 'Carrier frequency', 'Carrier phase'],
  ['<b>Modulation index</b>', '$\\mu = A_m / A_c \\le 1$', '$\\beta = \\Delta f / f_m$ (can exceed 1)', '$k_p A_m$ (radians)'],
  ['<b>Bandwidth</b>', '$2f_m$ (narrow)', '$\\approx 2(\\Delta f + f_m)$ (wide)', '$\\approx 2(\\beta + 1)f_m$'],
  ['<b>Noise immunity</b>', 'Poor (noise alters amp.)', 'Excellent (constant amp.)', 'Good (constant amp.)'],
  ['<b>Power efficiency</b>', 'Low (max 33.3%)', 'High (all power useful)', 'High'],
  ['<b>Typical use</b>', 'MW/SW radio, TV video', 'FM radio (88–108 MHz), TV audio', 'Digital comm., telemetry'],
])}

<h3 data-sec="Production &amp; Detection of AM Waves">7. Production &amp; Detection of AM Waves</h3>
${VS(
  '<b>Production of AM Wave</b><br>1. Add $m(t)$ and $c(t)$ → $x(t) = A_m\\sin\\omega_m t + A_c\\sin\\omega_c t$.<br>2. Pass through a <b>square-law device</b>: $y = Bx + Cx^2$ (produces $f_c, f_c\\pm f_m, 2f_c, 2f_m$, DC).<br>3. Pass through a <b>bandpass filter</b> centred at $f_c$ → outputs pure AM wave.',
  '<b>Detection (Demodulation) of AM Wave</b><br>1. Pass received AM wave through a <b>rectifier</b> (diode) → removes negative half-cycles.<br>2. Pass through an <b>envelope detector</b> (RC circuit with $1/f_c \\ll RC \\ll 1/f_m$) → recovers smooth message envelope $m(t)$.'
)}

${NCERT('For an envelope detector to faithfully recover the modulating signal of frequency f_m from a carrier of frequency f_c, the RC time constant must satisfy: 1/f_c ≪ RC ≪ 1/f_m.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Maximum LOS Distance',
  'A TV transmitting tower is <b>80 m</b> tall and a receiving antenna is <b>45 m</b> tall. What is the maximum LOS distance? ($R = 6.4 \\times 10^6\\text{ m}$)',
  '$d_T = \\sqrt{2Rh_T} = \\sqrt{2 \\times 6.4\\times10^6 \\times 80} = \\sqrt{1024\\times10^6} = 32\\text{ km}$.<br>$d_R = \\sqrt{2Rh_R} = \\sqrt{2 \\times 6.4\\times10^6 \\times 45} = \\sqrt{576\\times10^6} = 24\\text{ km}$.<br>Total LOS distance: $d_M = d_T + d_R = 32 + 24 = \\mathbf{56\\text{ km}}$.'
)}

${ex('2. AM Modulation Index from Waveform',
  'An AM wave has maximum amplitude $A_{\\max} = 10\\text{ V}$ and minimum amplitude $A_{\\min} = 2\\text{ V}$. Find $\\mu$ and the carrier amplitude $A_c$.',
  '$\\mu = \\dfrac{A_{\\max} - A_{\\min}}{A_{\\max} + A_{\\min}} = \\dfrac{10 - 2}{10 + 2} = \\dfrac{8}{12} = \\mathbf{0.67}$ (66.7%).<br>$A_c = \\dfrac{A_{\\max} + A_{\\min}}{2} = \\dfrac{12}{2} = \\mathbf{6\\text{ V}}$ (and $A_m = 4\\text{ V}$).'
)}

${ex('3. Sideband Frequencies &amp; Bandwidth',
  'A message signal of frequency $12\\text{ kHz}$ modulates a carrier of $1\\text{ MHz}$ ($1000\\text{ kHz}$). Find USB, LSB, and bandwidth.',
  '$f_{\\text{USB}} = f_c + f_m = 1000 + 12 = \\mathbf{1012\\text{ kHz}}$.<br>$f_{\\text{LSB}} = f_c - f_m = 1000 - 12 = \\mathbf{988\\text{ kHz}}$.<br>$BW = 2f_m = 2(12) = \\mathbf{24\\text{ kHz}}$.'
)}

${ex('4. Total &amp; Sideband Power in AM',
  'An AM transmitter radiates a carrier power of $P_c = 10\\text{ kW}$ at modulation index $\\mu = 0.6$. Find total radiated power and power in each sideband.',
  '$P_t = P_c\\left(1 + \\dfrac{\\mu^2}{2}\\right) = 10\\left(1 + \\dfrac{0.36}{2}\\right) = 10(1.18) = \\mathbf{11.8\\text{ kW}}$.<br>Total sideband power $P_{SB} = 1.8\\text{ kW} \\implies P_{\\text{USB}} = P_{\\text{LSB}} = \\mathbf{0.9\\text{ kW}}$ each.'
)}

${ex('5. Ionospheric Critical Frequency',
  'If the maximum electron density in the ionosphere is $N_{\\max} = 10^{12}\\text{ m}^{-3}$, find the critical frequency $f_c$.',
  '$f_c = 9\\sqrt{N_{\\max}} = 9\\sqrt{10^{12}} = 9 \\times 10^6\\text{ Hz} = \\mathbf{9\\text{ MHz}}$.'
)}

${ex('6. FM Bandwidth (Carson’s Rule)',
  'An FM broadcast signal has maximum frequency deviation $\\Delta f = 75\\text{ kHz}$ and maximum modulating frequency $f_m = 15\\text{ kHz}$. Find modulation index $\\beta$ and approximate bandwidth.',
  '$\\beta = \\dfrac{\\Delta f}{f_m} = \\dfrac{75}{15} = \\mathbf{5}$.<br>$BW \\approx 2(\\Delta f + f_m) = 2(75 + 15) = \\mathbf{180\\text{ kHz}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Block diagram order:</b> Source → Transmitter → Channel (+ Noise) → Receiver → User.',
  '<b>Propagation bands:</b> Ground (&lt;2 MHz), Sky (3–30 MHz), Space/LOS (&gt;40 MHz).',
  '<b>LOS range:</b> $d_M = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$ (with $R = 6.4\\times10^6\\text{ m}$); coverage area $A = 2\\pi Rh_T$.',
  '<b>Antenna length:</b> $l \\approx \\lambda/4$; radiated power $P \\propto (l/\\lambda)^2$.',
  '<b>AM key trio:</b> $\\mu = (A_{\\max}-A_{\\min})/(A_{\\max}+A_{\\min})$, $BW = 2f_m$, $P_t = P_c(1 + \\mu^2/2)$.',
  '<b>Envelope detector condition:</b> $1/f_c \\ll RC \\ll 1/f_m$.',
])}
{{CTA}}`
