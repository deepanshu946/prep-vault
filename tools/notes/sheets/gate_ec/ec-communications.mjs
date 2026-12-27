// GATE EC: Communications (Analog Modulation, Digital Modulation, Information Theory, Noise)
// Build and lint: node tools/notes/build_sheet.mjs ec/communications --exam gate_ec --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-communications.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE EC revision guide for Communications (56 PYQs, 2010–2026): AM, DSB-SC, SSB, VSB, narrowband signals, FM & PM (Carson’s rule, Bessel spectrum, pre-emphasis/de-emphasis), sampling & PCM, WSS random processes & AWGN noise figure, matched filter & ML reception, BPSK/QPSK/BFSK/DPSK/16-QAM BER & bandwidth, entropy, Shannon-Hartley capacity, Huffman coding, and Hamming (7,4) linear block codes.',
  refs: ['GATE EC Official Syllabus', 'Haykin · Communication Systems', 'Lathi & Ding · Modern Digital and Analog Communication Systems', 'Proakis & Salehi · Fundamentals of Communication Systems'],
  scope: 'analog modulation · digital modulation · information theory · noise & random processes.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (56 PYQs · 2010–2026)'],
  ['PYQ Split', 'Analog 41% · Noise 23% · Digital 18% · Info 18%'],
  ['Format', '30 MCQ · 23 NAT · 3 MSQ'],
  ['Focus', 'FM BW · QPSK/16-QAM · Shannon C · SNR'],
])}
${MAP('Big-Picture Concept Map: Communications Pipeline', G.conceptMap, 'Every communication link balances three scarce resources: transmit power (P / Eb/N0), bandwidth (B), and receiver complexity.')}

${h3(1, 'Amplitude Modulation: DSB-LC, DSB-SC, SSB & VSB')}
${C(r`<p><b>Amplitude modulation (AM)</b> shifts a baseband message $m(t)$ (bandlimited to $[-W, W]$) to a carrier frequency $f_c \gg W$. Standard <b>DSB-LC</b> adds a large carrier so inexpensive envelope detectors can recover $m(t)$, whereas <b>DSB-SC</b> and <b>SSB</b> suppress the carrier to save power and (for SSB) cut bandwidth in half.</p>`)}
${bento(
  span(6, F('Standard AM (DSB-LC) Signal', r`$s(t) = A_c\,[1 + k_a m(t)]\cos(2\pi f_c t)$`, r`for single tone: $\mu = k_a A_m$; no overmod. if $\mu \le 1$`)),
  span(6, F('AM Power & Efficiency (Single Tone)', r`$P_t = P_c\left(1 + \frac{\mu^2}{2}\right),\quad \eta = \frac{\mu^2}{2+\mu^2}$`, r`max $\eta = 33.3\%$ at $\mu = 1$; carrier holds $\ge 66.7\%$`)),
  span(6, F('AM Current Relation', r`$I_t = I_c\sqrt{1 + \frac{\mu^2}{2}}$`, r`multi-tone: $\mu_{\text{eff}} = \sqrt{\mu_1^2 + \mu_2^2 + \cdots}$`)),
  span(6, F('DSB-SC Signal & Power', r`$s(t) = A_c m(t)\cos(2\pi f_c t),\quad P_t = \frac{A_c^2}{2}P_m$`, r`100% power efficiency; BW $= 2W$`)),
  span(6, F('SSB-SC Signal (Hilbert Transform)', r`$s_{\text{SSB}}(t) = \frac{A_c}{2}\big[m(t)\cos\omega_c t \mp \hat{m}(t)\sin\omega_c t\big]$`, r`$-$ gives USB, $+$ gives LSB; BW $= W$`)),
  span(12, F('Narrowband Signal Envelope', r`$x(t) = A(t)\cos[2\pi f_c t + \theta(t)] = x_I(t)\cos\omega_c t - x_Q(t)\sin\omega_c t$`, r`real bandpass iff $f_c \gg \text{BW}$ of $A(t), \theta(t)$`)),
)}
${box('key', 'Key Idea — DSB-SC vs AM Power', r`<p>In DSB-SC, 100% of transmitted power is useful sideband power. In standard AM, the carrier carries zero message information; even at $\mu = 1$ (100% modulation), only $\frac{1}{3}$ of total power is in the two sidebands combined.</p>`)}
${MAP('Two-Sided AM (DSB-LC) Amplitude Spectrum', G.amSpectrum, 'Total transmission bandwidth is 2fm. Suppressing the carrier at ±fc yields DSB-SC with the exact same bandwidth.')}
${MATRIX('Analog Modulation Schemes at a Glance', ['Scheme', 'Bandwidth', 'Power Eff.', 'Demodulation', 'Key Use'], [
  ['DSB-LC (AM)', '2W', '≤ 33.3%', 'Envelope detector', 'AM broadcast radio'],
  ['DSB-SC', '2W', '100%', 'Coherent (Costas/PLL)', 'Stereo pilot, QAM'],
  ['SSB-SC', 'W', '100%', 'Coherent (strict sync)', 'Voice / HF radio'],
  ['VSB', 'W + fv', 'High', 'Envelope (with carrier)', 'Analog TV video'],
])}
${box('trap', 'Trap — AM Envelope Detector Diagonal Clipping', r`<p>To follow the AM envelope without <b>diagonal clipping</b>, the RC time constant must satisfy $\frac{1}{f_c} \ll RC \le \frac{1}{\omega_m}\frac{\sqrt{1-\mu^2}}{\mu}$. Also note: a <b>superheterodyne receiver</b> uses $f_{\text{IF}} = |f_{\text{LO}} - f_c|$, creating an <b>image frequency</b> at $f_{\text{img}} = f_c + 2f_{\text{IF}}$ (high-side LO).</p>`)}

${h3(2, 'Angle Modulation: FM, PM & Carson’s Rule')}
${C(r`<p>In <b>angle modulation</b>, the carrier amplitude $A_c$ stays constant (so transmit power $P_t = A_c^2/2$ is independent of the message!), while the instantaneous phase or frequency varies linearly with $m(t)$. This provides strong resistance to additive noise at the cost of wider bandwidth.</p>`)}
${bento(
  span(6, F('Phase & Frequency Modulation', r`$\theta_{\text{PM}}(t) = k_p m(t),\quad \theta_{\text{FM}}(t) = k_f \int_{-\infty}^t m(\tau)\,d\tau$`, r`instantaneous freq: $f_i(t) = f_c + \frac{1}{2\pi}\frac{d\theta}{dt}$`)),
  span(6, F('FM Deviation & Modulation Index', r`$\Delta f = \frac{k_f A_m}{2\pi},\quad \beta = \frac{\Delta f}{f_m}$`, r`for PM: $\beta = k_p A_m$ (independent of $f_m$)`)),
  span(6, F('Carson’s Bandwidth Rule', r`$B_T \approx 2(\Delta f + f_m) = 2(\beta + 1)f_m$`, r`narrowband FM ($\beta \ll 1$): $B_T \approx 2f_m$`)),
  span(6, F('Multi-Tone FM Carson Rule', r`$B_T \approx 2\left(\Delta f_{\max} + f_{m,\max}\right)$`, r`for $\sum_i \beta_i\sin(2\pi f_i t)$: $\Delta f_{\max} = \sum_i \beta_i f_i$`)),
  span(6, F('Pre-Emphasis & De-Emphasis', r`$H_{\text{pe}}(\omega) = 1 + j\frac{\omega}{\omega_0},\quad H_{\text{de}}(\omega) = \frac{1}{1 + j\omega/\omega_0}$`, r`RC LPF gives $\omega_0 = \frac{1}{RC}$ to boost high-freq SNR`)),
  span(6, F('FM After Nonlinearity / Multiplier', r`$f_c' = n f_c,\quad \Delta f' = n \Delta f,\quad \beta' = n \beta$`, r`a frequency multiplier ($\times n$) preserves $f_m$`)),
)}
${MAP('FM Sideband Amplitude Spectrum |Jn(β)| for β = 2', G.fmBessel, 'The shaded Carson window captures ≥ 98% of total FM signal power. By Parseval’s identity, Σ Jn²(β) = 1.')}
${grid(2,
  DEF('Narrowband FM vs AM', r`NBFM ($\beta \ll 1$) has the same bandwidth ($2f_m$) as AM, but its upper and lower sidebands are shifted by <b>90°</b> relative to the carrier (orthogonal), keeping the envelope approximately constant.`),
  box('key', 'Key Idea — Armstrong Indirect FM', r`<p>To generate wideband FM from stable crystal oscillators, generate NBFM first, then pass through <b>frequency multipliers</b> ($\times n_1$) and a <b>mixer</b> (which shifts $f_c$ without changing $\Delta f$!) followed by $\times n_2$.</p>`),
)}
${MATRIX('Angle Modulation Comparison: NBFM vs WBFM vs PM', ['Property', 'NBFM (β ≪ 1)', 'WBFM (β > 1)', 'PM'], [
  ['Modulation Index β', 'k_f A_m / (2π f_m) ≪ 1', 'k_f A_m / (2π f_m) > 1', 'k_p A_m (independent of f_m)'],
  ['Approx. Bandwidth', '2 f_m', '2(β + 1) f_m', '2(k_p A_m + 1) f_m'],
  ['SNR Improvement', 'Low (≈ AM)', 'High (∝ β²)', 'Moderate (∝ k_p²)'],
  ['Transmit Power', 'A_c² / 2 (constant)', 'A_c² / 2 (constant)', 'A_c² / 2 (constant)'],
])}

${h3(3, 'Sampling, Quantization & Pulse Code Modulation (PCM)')}
${C(r`<p><b>PCM</b> converts an analog signal $m(t)$ into a binary bitstream via three steps: <b>sampling</b> (time discretization), <b>quantization</b> (amplitude discretization), and <b>encoding</b> (binary mapping).</p>`)}
${bento(
  span(6, F('Nyquist Sampling Rate', r`$f_s \ge 2 f_m \quad (T_s \le \frac{1}{2f_m})$`, r`aliasing occurs if $f_s < 2f_m$; use anti-aliasing LPF`)),
  span(6, F('Uniform Quantizer Step Size', r`$\Delta = \frac{x_{\max} - x_{\min}}{L} = \frac{2 m_p}{2^n}$`, r`$L = 2^n$ levels; quantization error $|e| \le \Delta/2$`)),
  span(6, F('Quantization Noise & SQNR', r`$N_q = \frac{\Delta^2}{12},\quad \text{SQNR}_{\text{dB}} = 1.76 + 6.02\,n$`, r`for full-scale sinusoid; $+6\text{ dB}$ per extra bit`)),
  span(6, F('PCM Bit Rate & Min Bandwidth', r`$R_b = n f_s,\quad B_{\min} = \frac{R_b}{2} = \frac{n f_s}{2}$`, r`for $M$-ary signaling: $B_{\min} = \frac{R_b}{2\log_2 M}$ (baseband)`)),
)}
${grid(2,
  VS(
    { title: 'PCM / DPCM', items: ['PCM encodes each sample with $n$ bits independently.', 'DPCM encodes prediction error $m[k]-\hat{m}[k]$, lowering bit rate.'] },
    { title: 'Delta Modulation (DM)', items: ['1-bit differential encoder with step $\\Delta$.', 'Slope overload avoided if $\\Delta f_s \\ge \\max|m\'(t)|$.'] },
  ),
  box('key', 'Key Idea — Companding (μ-law / A-law)', r`<p>Non-uniform quantization compresses large amplitudes and expands small amplitudes before uniform quantization, keeping <b>SQNR nearly constant</b> across a wide dynamic range of speech signals.</p>`),
)}

${h3(4, 'Random Processes, AWGN & Noise Performance')}
${C(r`<p>A random process $X(t)$ is <b>wide-sense stationary (WSS)</b> if its mean $\mu_X = E[X(t)]$ is constant and its autocorrelation $R_X(\tau) = E[X(t)X(t+\tau)]$ depends only on the time lag $\tau$. By the <b>Wiener-Khinchin theorem</b>, the power spectral density $S_X(f)$ is the Fourier transform of $R_X(\tau)$.</p>`)}
${bento(
  span(12, F('Wiener-Khinchin & Average Power', r`$S_X(f) = \mathcal{F}\{R_X(\tau)\},\quad P_X = R_X(0) = \int_{-\infty}^{\infty} S_X(f)\,df$`, r`LTI output: $S_Y(f) = |H(f)|^2 S_X(f)$`)),
  span(6, F('Thermal Noise & Noise Figure', r`$N = k T B,\quad F = \frac{\text{SNR}_{\text{in}}}{\text{SNR}_{\text{out}}} = 1 + \frac{T_e}{T_0}$`, r`$kT_0 = -174\text{ dBm/Hz}$ at $T_0 = 290\text{ K}$`)),
  span(6, F('Friis Formula (Cascaded Stages)', r`$F_{\text{tot}} = F_1 + \frac{F_2 - 1}{G_1} + \frac{F_3 - 1}{G_1 G_2} + \cdots$`, r`keep Stage 1 gain $G_1$ high and noise figure $F_1$ low`)),
  span(6, F('AWGN Receiver SNR Comparison', r`$\gamma_{\text{DSB-SC}} = \gamma_{\text{SSB}} = \frac{S_i}{N_0 W},\quad \gamma_{\text{FM}} = \frac{3}{2}\beta^2\gamma_{\text{DSB}}$`, r`FM figure of merit scales as $\beta^2$ (above threshold)`)),
)}
${MATRIX('SNR Figure of Merit (Γ = SNR_o / SNR_c)', ['System', 'SNR_o', 'Figure of Merit Γ', 'Comment'], [
  ['DSB-SC', 'S_i / (N_0 W)', '1', 'Baseline coherent reference'],
  ['SSB-SC', 'S_i / (N_0 W)', '1', 'Same SNR as DSB-SC, half BW'],
  ['DSB-LC (AM)', 'μ²/(2+μ²) · S_i/(N_0 W)', 'μ² / (2+μ²) ≤ 1/3', 'Envelope suffers threshold effect'],
  ['FM (single tone)', '(3/2)β²(β+1) · S_i/(N_0 B_T)', '(3/2)β² (vs DSB)', 'Trade BW for huge SNR gain'],
])}
${box('trap', 'Trap — SSB vs DSB-SC Noise Performance', r`<p>Many students wrongly assume SSB has 2× better SNR than DSB-SC because its bandwidth is half. In reality, for the <i>same received signal power</i> $S_i$, coherent DSB-SC doubles the coherent message component relative to noise, so both achieve the exact same $\text{SNR}_o = S_i / (N_0 W)$!</p>`)}

${h3(5, 'Digital Modulation, Matched Filter & BER')}
${C(r`<p>Modern digital communication maps groups of $k = \log_2 M$ bits onto $M$ carrier waveforms $s_i(t)$. Over an AWGN channel, the <b>matched filter</b> ($h(t) = s(T-t)$) maximizes the output peak SNR to $2E_s/N_0$ at the sampling instant $t = T$.</p>`)}
${MAP('Digital Communication Link Architecture', G.digitalLink, 'Source coding removes redundancy; channel coding adds controlled redundancy; the matched filter + ML detector minimizes symbol error probability.')}
${bento(
  span(6, F('Matched Filter Peak SNR', r`$\left(\frac{S}{N}\right)_{\max} = \frac{2 E_s}{N_0},\quad h_{\text{opt}}(t) = s(T - t)$`, r`independent of pulse shape; depends only on energy $E_s$`)),
  span(6, F('QPSK & 16-QAM Symbol Rate / BW', r`$R_s = \frac{R_b}{\log_2 M},\quad B_{\text{passband,min}} = R_s$`, r`with raised-cosine roll-off $\alpha$: $B = R_s(1+\alpha)$`)),
  span(6, F('Coherent BPSK & QPSK BER', r`$P_b = Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right) = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{N_0}}\right)$`, r`Gray-coded QPSK has same BER as BPSK`)),
  span(6, F('Coherent BFSK & DPSK BER', r`$P_{b,\text{BFSK}} = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{2N_0}}\right),\quad P_{b,\text{DPSK}} = \frac{1}{2}e^{-E_b/N_0}$`, r`coherent BFSK needs $3\text{ dB}$ more $E_b/N_0$ than BPSK`)),
)}
${grid(2,
  MAP('BER vs Eb/N0 (AWGN Channel)', G.berCurves, 'BPSK and Gray-coded QPSK achieve the best power efficiency among binary/quadrature schemes; coherent BFSK is shifted 3 dB right.'),
  MAP('QPSK & 16-QAM Constellations', G.constellations, 'QPSK carries 2 bits/symbol (4 points); 16-QAM carries 4 bits/symbol (16 points) — doubling spectral efficiency at higher SNR cost.'),
)}
${box('key', 'Key Idea — QPSK Minimum Bandwidth Trap', r`<p>For bandpass modulation (PSK, QAM), Nyquist's minimum passband bandwidth is $B_{\min} = R_s = R_b / \log_2 M$ (<b>not</b> $R_s/2$!). Thus 16-QAM at $R_b = 4\text{ Mbps}$ has $R_s = 4/4 = 1\text{ Msps} \Rightarrow B_{\min} = 1\text{ MHz}$.</p>`)}

${h3(6, 'Information Theory & Source Coding')}
${C(r`<p><b>Information theory</b> quantifies uncertainty (entropy) and sets the ultimate limit on error-free transmission rate (Shannon capacity). A discrete memoryless source with alphabet size $M$ maximizes entropy when all symbols are equally likely.</p>`)}
${bento(
  span(6, F('Self-Information & Entropy', r`$I(x_i) = -\log_2 p_i,\quad H(X) = -\sum_{i=1}^M p_i \log_2 p_i$`, r`$0 \le H(X) \le \log_2 M$ bits/symbol`)),
  span(12, F('Mutual Information & Channel Cap.', r`$I(X;Y) = H(X) - H(X|Y),\quad C = \max_{p(x)} I(X;Y)$`, r`for BSC($p$): $C = 1 - H(p)$ bits/channel use`)),
  span(6, F('Shannon-Hartley Capacity Theorem', r`$C = W \log_2\!\left(1 + \frac{P}{N_0 W}\right) \text{ bits/s}$`, r`reliable comm. exists iff $R_b < C$`)),
  span(6, F('Infinite-Bandwidth Limit & Coding Eff.', r`$C_\infty = \frac{P}{N_0 \ln 2} \approx 1.44\,\frac{P}{N_0},\quad \eta = \frac{H(X)}{\bar{L}}$`, r`Shannon limit: $(E_b/N_0)_{\min} = -1.59\text{ dB}$`)),
)}
${grid(2,
  MAP('Shannon AWGN Capacity vs Bandwidth', G.shannonCap, 'As bandwidth W → ∞ with fixed power P and noise density N₀, capacity saturates at 1.44 P/N₀ rather than growing unboundedly.'),
  MAP('Binary Entropy Function H(p)', G.binaryEntropy, 'Symmetric around p = 0.5 where H(0.5) = 1 bit. Deterministic sources (p = 0 or 1) carry zero uncertainty.'),
)}
${STEPS('Huffman Optimal Prefix Coding', [
  r`List all source symbols in descending order of probability.`,
  r`Repeatedly merge the two <b>lowest-probability</b> symbols into one parent node.`,
  r`Assign <code>0</code> and <code>1</code> to the two branches at each merge; read codewords from root to leaf.`,
  r`Check average length $\bar{L} = \sum p_i l_i \ge H(X)$ and Kraft inequality $\sum 2^{-l_i} \le 1$.`,
])}

${h3(7, 'Linear Block Codes & Hamming (7,4)')}
${C(r`<p>An $(n, k)$ <b>linear block code</b> maps $k$ message bits to an $n$-bit codeword with code rate $R_c = k/n$. Its minimum Hamming distance $d_{\min}$ determines both error detection and error correction capability.</p>`)}
${bento(
  span(6, F('Generator & Parity-Check Matrices', r`$G = [I_k \mid P],\quad H = [P^T \mid I_{n-k}],\quad G H^T = 0$`, r`syndrome $s = r H^T = e H^T$ ($\bmod 2$)`)),
  span(6, F('Error Detection & Correction', r`$t_{\text{detect}} = d_{\min} - 1,\quad t_{\text{correct}} = \left\lfloor\frac{d_{\min} - 1}{2}\right\rfloor$`, r`Hamming $(7,4)$: $d_{\min}=3 \implies$ corrects 1 bit`)),
)}
${box('key', 'Key Idea — Systematic Hamming (7,4) Decoding', r`<p>Each column of $H$ corresponds to a distinct non-zero 3-bit vector. For a received word $r$, compute syndrome $s = rH^T \pmod 2$. If $s = 0$, accept $r$; if $s$ matches column $j$ of $H$, flip bit $j$ of $r$ to recover the transmitted codeword.</p>`)}

${h3(8, 'Worked Examples (GATE EC PYQ Archetypes)')}
${ex('EX 1 · AM Power & Modulation Index', r`<p>An AM transmitter radiates $10\text{ kW}$ with carrier alone and $11.8\text{ kW}$ when modulated by a single tone. Find the modulation index $\mu$ and efficiency $\eta$.</p>`, r`$P_t/P_c = 1 + \mu^2/2 = 1.18 \Rightarrow \mu^2 = 0.36 \Rightarrow \mu = 0.6$. Efficiency $\eta = \mu^2/(2+\mu^2) = 0.36/2.36 = 15.25\%$.`)}
${ex('EX 2 · Multi-Tone FM Carson Bandwidth (GATE EC 2025 style)', r`<p>An FM signal is $f(t) = A_c\cos\!\big(2\pi f_c t + 3\sin(2\pi f_1 t) + 4\sin(6\pi f_1 t)\big)$ with $f_c \gg f_1$. Find the Carson bandwidth.</p>`, r`Peak deviation $\Delta f = \beta_1 f_1 + \beta_2(3f_1) = 3f_1 + 12f_1 = 15f_1$. Max message freq $f_{m,\max} = 3f_1$. Thus $B_T = 2(\Delta f + f_{m,\max}) = 2(15 + 3)f_1 = 36f_1$.`)}
${ex('EX 3 · 16-QAM Minimum Bandwidth (GATE EC 2026 style)', r`<p>A 16-QAM wireless link transmits at $R_b = 4\text{ Mbps}$. Find the minimum transmission bandwidth.</p>`, r`Bits/symbol $k = \log_2 16 = 4$. Symbol rate $R_s = R_b/k = 4/4 = 1\text{ Msps}$. Minimum passband bandwidth $B_{\min} = R_s = 1.0\text{ MHz}$.`)}
${ex('EX 4 · Shannon Capacity in dBm/MHz (GATE EC 2026 style)', r`<p>Given $B = 1\text{ MHz}$, $kT = -174\text{ dBm/Hz}$, and received power $S = -80\text{ dBm}$, compute the AWGN channel capacity $C$.</p>`, r`Noise power $N = -174 + 10\log_{10}(10^6) = -114\text{ dBm}$. $\text{SNR}_{\text{dB}} = -80 - (-114) = 34\text{ dB} \Rightarrow \text{SNR} = 10^{3.4} \approx 2512$. $C = 1\text{ MHz}\cdot\log_2(2513) \approx 11.3\text{ Mbps}$.`)}
${ex('EX 5 · Alternating QPSK / 16-QAM Data Rate (GATE EC 2022 style)', r`<p>A stream alternates QPSK and 16-QAM symbols at $1\text{ Msps}$. Find the raw bit rate.</p>`, r`Average bits per symbol $= (2 + 4)/2 = 3\text{ bits/symbol}$. Raw data rate $R_b = 3 \times 1 = 3.0\text{ Mbps}$.`)}
${ex('EX 6 · Maximum Source Entropy (GATE EC 2024 style)', r`<p>A source transmits symbols from an alphabet of size $16$. Find the maximum achievable entropy (in bits).</p>`, r`Entropy is maximized for a uniform distribution: $H_{\max} = \log_2 16 = 4\text{ bits/symbol}$.`)}

${h3(9, 'Last-Minute Exam Checklist')}
${PTS('Last-Minute Checklist', [
  r`<b>AM/DSB-SC/SSB</b>: DSB-LC max $\eta=33.3\%$; DSB-SC & SSB have 100% eff. and identical $\text{SNR}_o = S_i/(N_0 W)$.`,
  r`<b>FM/PM</b>: Carson $B_T = 2(\Delta f + f_{m,\max})$; multiplier $\times n$ scales $f_c, \Delta f, \beta$ but NOT $f_m$.`,
  r`<b>Sampling & PCM</b>: Nyquist $f_s \ge 2f_m$; uniform quantizer $\text{SQNR} = 1.76 + 6.02n\text{ dB}$.`,
  r`<b>Digital Mod</b>: BPSK & Gray QPSK share $P_b = Q(\sqrt{2E_b/N_0})$; passband $B_{\min} = R_s = R_b/\log_2 M$.`,
  r`<b>Info Theory</b>: Max $H = \log_2 M$; Shannon $C = W\log_2(1 + P/(N_0 W)) \to 1.44 P/N_0$ as $W\to\infty$.`,
  r`<b>Error Control</b>: $d_{\min} = 3$ detects 2 bits, corrects 1 bit; syndrome $s = rH^T \pmod 2$.`,
])}
{{CTA}}`
