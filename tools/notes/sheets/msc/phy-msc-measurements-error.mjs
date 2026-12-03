// M.Sc. Physics (CSIR NET PS, GATE PH, JEST, TIFR PH) — Experimental Methods, Errors & Measurements
import { C, F, T, box, grid, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../../blocks.mjs'
import { figGaussianErrors, figFourProbe, figLockIn, figPowerSupply, figChiSq } from './figs/phy-msc-measurements-error.mjs'

const r = String.raw

export const meta = {
  lede: 'Complete Experimental Methods & Error Analysis for CSIR NET PS, GATE PH, JEST, and TIFR PH: dimensional analysis & Buckingham Pi, Vernier/screw gauge, error propagation, statistics & chi-squared regression, bridges & 4-probe resistivity, grounding/noise, lock-in & box-car detection, and power supplies/vacuum/cryogenics.',
  refs: ['Bevington & Robinson · Data Reduction & Error Analysis', 'Taylor · An Introduction to Error Analysis', 'Horowitz & Hill · The Art of Electronics'],
  scope: 'SI units, dimensions & Buckingham Pi · Vernier, screw gauge & significant figures · quadrature vs worst-case error propagation · weighted mean, Poisson stats & chi-squared fit · Wheatstone, Kelvin & 4-probe / van der Pauw · Johnson, shot & 1/f noise + shielding · lock-in PSD & box-car averaging · regulated DC supplies, vacuum & low-T techniques.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

// ---------------------------------------------------------------- 1. Dimensions, least count & error propagation
const s1 = r`${h3(1, 'Dimensional analysis, least count & error propagation')}
${C(r`<p>Physical equations must balance across fundamental SI bases ($\text{M, L, T, I, }\Theta\text{, N, J}$), enabling Buckingham $\Pi$ scaling. Instrument precision sets least-count truncation ($\pm\text{LC}/2$ or $\pm\text{LC}$), while random uncorrelated uncertainties add in quadrature rather than linearly.</p>`)}
${grid(3,
  F('Buckingham $\\Pi$ & natural-unit checks', r`$n$ physical variables, $k$ independent fundamental dimensions:<br>Yields $p = n - k$ dimensionless groups $\Pi_1,\dots,\Pi_p$<br>Transcendental args ($\sin x, e^x, \ln x$) MUST be dimensionless!<br>Common units: $[\hbar]=[E\cdot t]$, $[e^2/(4\pi\varepsilon_0)]=[E\cdot L]$, $[\mu_0]=[ML/Q^2]$`, r`fine structure $\alpha=e^2/(4\pi\varepsilon_0\hbar c)\approx 1/137$ is dimensionless`),
  F('Least count, screw gauge & sig. figs', r`Vernier: $\text{LC}=1\text{ MSD}-1\text{ VSD}$ (if $n\text{ VSD}=(n-1)\text{ MSD}\Rightarrow \frac{\text{MSD}}{n}$)<br>Micrometer / screw gauge: $\text{LC}=\dfrac{\text{Pitch}}{N_{\text{circ}}}$; True $=$ Read $-$ ZeroErr<br>Add/subtract: keep fewest <b>decimal places</b><br>Multiply/divide: keep fewest <b>significant digits</b>`, r`positive zero error (0 right of ref) is SUBTRACTED; negative is ADDED`),
  F('Quadrature vs worst-case error propagation', r`General $f(x_1,\dots)$: $\sigma_f^2=\sum_i\left(\dfrac{\partial f}{\partial x_i}\right)^2\sigma_i^2 + 2\sum_{i\lt j}\dfrac{\partial f}{\partial x_i}\dfrac{\partial f}{\partial x_j}\sigma_{ij}$<br>Product $f=A x^a y^b z^{-c}$:<br>Random (quadrature): $\dfrac{\sigma_f}{f}=\sqrt{a^2\left(\frac{\sigma_x}{x}\right)^2+b^2\left(\frac{\sigma_y}{y}\right)^2+c^2\left(\frac{\sigma_z}{z}\right)^2}$<br>Max fractional bound: $\dfrac{\Delta f}{f}=|a|\frac{\Delta x}{x}+|b|\frac{\Delta y}{y}+|c|\frac{\Delta z}{z}$`, r`for $y=e^x$: $\sigma_y/y=\sigma_x$; for $y=\ln x$: $\sigma_y=\sigma_x/x$`))}
${grid(2,
  T('High-yield derived SI dimensions & vacuum constants', ['Quantity', 'Dimension', 'Key Identity / Unit Link'], [
    [r`Planck $\hbar$, action`, r`$[\mathrm{M L^2 T^{-1}}]$`, r`$[E\cdot t] = [p\cdot x]$, J$\cdot$s`],
    [r`Vacuum impedance $Z_0$`, r`$[\mathrm{M L^2 T^{-3} I^{-2}}]$`, r`$\sqrt{\mu_0/\varepsilon_0}\approx 376.7\,\Omega$`],
    [r`Permittivity $\varepsilon_0$`, r`$[\mathrm{M^{-1} L^{-3} T^4 I^2}]$`, r`$\text{F/m}$; $[\varepsilon_0 E^2]=[\text{u}]$`],
    [r`Magnetic flux $\Phi_0$`, r`$[\mathrm{M L^2 T^{-2} I^{-1}}]$`, r`$h/(2e)$, Weber ($\text{V}\cdot\text{s}$)`],
    [r`Stefan-Boltzmann $\sigma$`, r`$[\mathrm{M T^{-3} \Theta^{-4}}]$`, r`$\text{W m}^{-2}\text{K}^{-4}$`]
  ]),
  QC(r`In $g=4\pi^2 L/T^2$, $L$ has $1\%$ random error and $T$ has $2\%$ random error. Compare quadrature vs worst-case error in $g$.`, r`Quadrature: $\sqrt{1^2+(2\times 2)^2}=\sqrt{17}\approx 4.12\%$; worst-case systematic: $1+2(2)=5.0\%$.`))}`

// ---------------------------------------------------------------- 2. Measurement statistics, weighted mean & chi-squared
const s2 = r`${h3(2, 'Statistics of measurements, weighted mean & regression')}
${C(r`<p>Repeated measurements follow Binomial (discrete yes/no), Poisson (rare counts $N$ with $\sigma=\sqrt{N}$), or Gaussian laws. Combining independent datasets weights by inverse variance $1/\sigma_i^2$, and linear least squares checks model adequacy via reduced chi-squared $\chi_\nu^2=\chi^2/(N-p)$.</p>`)}
${FIGROW(figGaussianErrors, figChiSq)}
${grid(3,
  F('Sample mean, SEM & weighted fit', r`Sample SD ($N-1$ DOF): $s=\sqrt{\dfrac{1}{N-1}\sum(x_i-\bar{x})^2}$, $\ \sigma_{\bar{x}}=\dfrac{s}{\sqrt{N}}$<br>Weighted mean ($w_i=1/\sigma_i^2$): $\bar{x}_w=\dfrac{\sum w_i x_i}{\sum w_i}$, $\ \sigma_{\bar{x}_w}=\dfrac{1}{\sqrt{\sum w_i}}$<br>Relative counting uncertainty (Poisson): $\dfrac{\sigma_N}{N}=\dfrac{1}{\sqrt{N}}$`, r`halving random SEM $\sigma_{\bar{x}}$ requires $4\times$ as many trials $N$`),
  F('Linear least squares & $\\chi^2$ goodness-of-fit', r`Fit $y=mx+c$ (equal $\sigma$): $m=\dfrac{N\sum x_iy_i-(\sum x_i)(\sum y_i)}{N\sum x_i^2-(\sum x_i)^2}$<br>Pearson correlation: $r=\dfrac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum(x_i-\bar{x})^2\sum(y_i-\bar{y})^2}}$<br>Chi-squared: $\chi^2=\sum_{i=1}^N \dfrac{(y_i-\hat{y}_i)^2}{\sigma_i^2}$, $\ \nu=N-p_{\text{params}}$`, r`$\chi_\nu^2=\chi^2/\nu\approx 1$ ideal; $\chi_\nu^2\gg 1$ bad model; $\chi_\nu^2\ll 1$ overestimated $\sigma$`),
  box('trap', 'Trap: Sample vs Population & Correlation', r`<p><b>Sample variance divides by $N-1$</b> (Bessel correction, losing 1 DOF to $\bar{x}$!), NOT $N$. Also, if two variables are derived from the SAME source ($f=x_1-x_2$ with covariance $\sigma_{12}\neq 0$), NEVER drop the cross term $2(\partial_1 f)(\partial_2 f)\sigma_{12}$!</p>`))}
${grid(2,
  T('Counting & continuous error distributions', ['Distribution', 'Mean $\\mu$ & Variance $\\sigma^2$', 'Key Property / Limit'], [
    [r`<b>Binomial</b> $(N, p)$`, r`$\mu=Np$, $\ \sigma^2=Npq$`, r`Discrete trials; $\sigma_{\max}$ at $p=0.5$`],
    [r`<b>Poisson</b> ($\lambda$)`, r`$\mu=\lambda$, $\ \sigma^2=\lambda$ ($\sigma=\sqrt{N}$)`, r`Rare events ($N\to\infty, p\to 0$)`],
    [r`<b>Gaussian</b> ($\mu,\sigma$)`, r`$\mu$, $\ \sigma^2$ ($68.3\%, 95.4\%, 99.7\%$)`, r`CLT limit; FWHM $=2.355\sigma$`]
  ]),
  F('Slope/intercept error & Chauvenet rejection', r`Unweighted linear fit $y=mx+c$ ($\Delta = N\sum x_i^2-(\sum x_i)^2$):<br>$\sigma_m^2 = \dfrac{N\sigma_y^2}{\Delta}$, $\quad \sigma_c^2 = \dfrac{\sigma_y^2 \sum x_i^2}{\Delta}$ ($\sigma_y^2=\frac{\sum r_i^2}{N-2}$)<br>Chauvenet outlier test: reject point if $N\cdot P(|x-\mu|\ge |x_{\text{out}}-\mu|)\lt 0.5$`, r`confidence interval for small $N\lt 30$ widens from $z$ to Student's $t_{\nu}$`))}
${C(r``)}`

// ---------------------------------------------------------------- 3. Electrical measurements, bridges & 4-probe
const s3 = r`${h3(3, 'Bridges, 4-probe resistivity & oscilloscope Lissajous')}
${C(r`<p>Null methods (Wheatstone, Kelvin double bridge, AC Maxwell/Wien bridges) compare unknown impedances against precision standards independently of supply voltage. Measuring milliohm samples or semiconductor sheets uses four-point probes to strip away lead and contact drops, while CRO XY traces extract phase and frequency ratios.</p>`)}
${SPLIT(figFourProbe, [
  F('Wheatstone, Kelvin & 4-probe / van der Pauw', r`Wheatstone balance: $R_1 R_4 = R_2 R_3$, small $\Delta V_g \approx V_s\dfrac{\Delta R}{4R}$ (equal arms)<br>AC impedance bridge ($\mathbf{Z}_1\mathbf{Z}_4=\mathbf{Z}_2\mathbf{Z}_3$): match BOTH $|Z|$ AND $\sum\theta_1+\theta_4=\theta_2+\theta_3$!<br>Collinear 4-probe (spacing $s$, bulk $t\gg s$): $\rho = 2\pi s\,\dfrac{V}{I}$<br>Thin film / van der Pauw ($t\ll s$): $\rho = \dfrac{\pi t}{\ln 2}\dfrac{V}{I}\approx 4.532\,t\dfrac{V}{I}$`, r`Maxwell-Wien bridge measures $L$ using known standard $C$ ($L_x=R_2R_3C_4$)`),
  F('CRO Lissajous figures & phase shift', r`$x=A\sin\omega_x t$, $y=B\sin(\omega_y t+\phi)$:<br>Frequency ratio: $\dfrac{f_y}{f_x}=\dfrac{\text{tangents to vertical}}{\text{tangents to horizontal}}$<br>Same frequency ($\omega_x=\omega_y$): tilted ellipse gives $\sin\phi=\dfrac{y_{\text{intercept}}}{y_{\max}}$`, r`circle if $A=B, \phi=\pm 90^\circ$; straight line if $\phi=0^\circ, 180^\circ$`)].join(''), 80)}
${grid(2,
  T('Standard AC bridges: unknown impedance & frequency balance', ['Bridge', 'Configuration & Purpose', 'Balance Relations'], [
    [r`<b>Maxwell-Wien</b>`, r`Measures medium-$Q$ $L_x$ via standard $C_4\parallel R_4$`, r`$R_x=\frac{R_2R_3}{R_4}$, $L_x=R_2R_3C_4$`],
    [r`<b>Hay Bridge</b>`, r`Measures high-$Q$ $L_x$ via series $R_4+C_4$`, r`$\omega$-dependent: $Q=\frac{\omega L_x}{R_x}=\frac{1}{\omega R_4 C_4}$`],
    [r`<b>Schering</b>`, r`Measures precision $C_x$ &amp; loss factor $\tan\delta$`, r`$C_x=C_2\frac{R_4}{R_3}$, $\ \tan\delta=\omega C_4 R_4$`],
    [r`<b>Wien Bridge</b>`, r`Frequency measurement / oscillator filter`, r`$f=\dfrac{1}{2\pi\sqrt{R_1R_2C_1C_2}}$`]
  ]),
  F('Kelvin double bridge & van der Pauw method', r`Kelvin double bridge cancels lead/contact $r_y$: uses inner ratio arms $p/q = P/Q$ to reach $10^{-6}\,\Omega$ precision!<br>Arbitrary flat sample (thickness $t$, 4 corner contacts): van der Pauw reads $R_{AB,CD}, R_{BC,DA}$ solving:<br>$\exp(-\pi t R_{AB,CD}/\rho)+\exp(-\pi t R_{BC,DA}/\rho)=1$`, r`symmetric square sample recovers $\rho = \frac{\pi t}{\ln 2} R \approx 4.532\,t R$`))}
${QC(r`In an equal-arm Wheatstone bridge ($R=100\,\Omega, V_s=10\text{ V}$), one resistor drifts to $101\,\Omega$. Estimate open-circuit bridge voltage $V_{\text{out}}$.`, r`$\Delta R/R=0.01\implies V_{\text{out}}\approx V_s\frac{\Delta R}{4R}=10\times\frac{0.01}{4}=25\text{ mV}$.`)}`

// ---------------------------------------------------------------- 4. Noise, Grounding, Lock-in PSD & Box-car
const s4 = r`${h3(4, 'Noise sources, shielding, lock-in amplifier & box-car')}
${C(r`<p>Fundamental thermal agitation (Johnson-Nyquist white noise) and discrete carrier arrival (shot noise) set hard physical floors, while $1/f$ flicker dominates near DC. Lock-in amplifiers overcome $1/f$ and broadband interference by modulating signals to frequency $\omega_0$ and phase-locking through a narrow low-pass filter.</p>`)}
${SPLIT(figLockIn, [
  F('Johnson, shot & $1/f$ noise floors', r`Thermal Johnson ($R, T$): $v_{n,\text{rms}}=\sqrt{4k_B T R\,\Delta f}$ (indep. of $f$!)<br>Current form: $i_{n,\text{rms}}=\sqrt{4k_B T\Delta f/R}$ ($4k_BT\approx 1.66\times 10^{-20}\text{ J}$ at $300\text{ K}$)<br>Shot noise (Poisson DC $I$): $i_{n,\text{rms}}=\sqrt{2 q I_{\text{dc}}\Delta f}$<br>Flicker ($1/f$) power $\propto 1/f^\alpha$ dominates low frequencies`, r`ENBW of $1^{\text{st}}$-order RC LPF ($\tau=RC$): $\Delta f = \frac{1}{4RC}$ (NOT $1/2\pi RC$!)`),
  F('Lock-in PSD, box-car & grounding hygiene', r`PSD mixes $V_s\sin(\omega_0 t+\theta)\sin\omega_0 t = \frac{V_s}{2}[\cos\theta-\cos(2\omega_0 t+\theta)]$<br>Dual-phase lock-in: $X\propto V_s\cos\theta$, $Y\propto V_s\sin\theta$, $R=\sqrt{X^2+Y^2}$<br>SNR boost: $\text{SNR}_{\text{out}}/\text{SNR}_{\text{in}}=\sqrt{\Delta f_{\text{in}}/\Delta f_{\text{out}}}$; Box-car ($N$ pulses): $\sqrt{N}$<br>Star single-point ground prevents magnetic-flux ground loops`, r`Faraday shield ($\mathbf{E}$) + twisted pairs / mu-metal ($\mathbf{B}$) isolate low-level probes`)].join(''), 80)}
${grid(2,
  F('Noise Figure, Friis cascade & thermal-shot crossover', r`Noise Figure: $F = \dfrac{\text{SNR}_{\text{in}}}{\text{SNR}_{\text{out}}}\ge 1$, $\ \text{NF}_{\text{dB}}=10\log_{10} F$<br>Friis formula (stages $1,2,3$, gains $G_i$): $F_{\text{tot}}=F_1+\dfrac{F_2-1}{G_1}+\dfrac{F_3-1}{G_1 G_2}+\dots$<br>Thermal vs shot equality: $4k_BT/R = 2eI\implies I R = 2k_BT/e\approx 52\text{ mV}$ at $300\text{ K}$!`, r`LOW-noise high-gain preamp MUST sit first ($F_1, G_1$) to suppress downstream stage noise`),
  QC(r`At $300\text{ K}$, compute the thermal RMS noise voltage across a $100\text{ k}\Omega$ resistor over bandwidth $\Delta f=10\text{ kHz}$.`, r`$v_n=\sqrt{4(1.38\times 10^{-23})(300)(10^5)(10^4)}=\sqrt{1.656\times 10^{-11}}\approx 4.07\,\mu\text{V}$.`))}`

// ---------------------------------------------------------------- 5. Power supplies, vacuum, cryogenics & instruments
const s5 = r`${h3(5, 'Regulated power supplies, vacuum, cryogenics & detectors')}
${C(r`<p>Bench experiments depend on low-ripple DC regulation (line/load regulation), controlled vacuum regimes (viscous vs molecular flow measured by Pirani or ion gauges), cryogenic thermometry (Pt-100, Si diode, Cernox, $\text{RuO}_2$), and electron/X-ray/ion probes (XRD, SEM, TEM, STM/AFM).</p>`)}
${SPLIT(figPowerSupply, [
  F('Regulated DC power supply metrics', r`Cap-filtered FWR ripple: $V_{\text{r,pp}}\approx \dfrac{I_{\text{dc}}}{2 f C}$, $\ V_{\text{r,rms}}=\dfrac{V_{\text{r,pp}}}{2\sqrt{3}}$<br>Load regulation ($\%$): $\dfrac{V_{\text{NL}}-V_{\text{FL}}}{V_{\text{FL}}}\times 100\%$ ($\approx R_{\text{out}}/R_L$)<br>Line regulation: $\dfrac{\Delta V_{\text{out}}}{\Delta V_{\text{in}}}$ · Linear 78xx vs high-efficiency SMPS`, r`shunt Zener vs series pass transistor + op-amp feedback lowers $R_{\text{out}}\ll 0.1\,\Omega$`),
  T('Vacuum gauges & cryogenic/surface tools', ['Instrument / Technique', 'Operating Range / Physical Principle'], [
    [r`<b>Pirani / Thermocouple</b>`, r`$10^{-3}\text{--}100\text{ Torr}$; gas thermal conductivity drops with $P$`],
    [r`<b>Ionization / Penning</b>`, r`$10^{-10}\text{--}10^{-3}\text{ Torr}$ (HV/UHV); ion current $\propto$ gas density`],
    [r`<b>Turbomolecular / Rotary</b>`, r`Rotary backs HV ($10^{-3}$ Torr); Turbo reaches UHV ($10^{-10}$ Torr)`],
    [r`<b>Cryo sensors</b>`, r`Pt-100 ($\gt 30\text{ K}$), Si diode ($1.4\text{--}400\text{ K}$), Cernox/$\text{RuO}_2$ ($\lt 1\text{ K}$)`],
    [r`<b>STM / AFM</b>`, r`STM: tunneling $I\propto e^{-2\kappa d}$ (conductors); AFM: van der Waals force`]
  ])
].join(''), 80)}
${grid(2,
  F('Shielding: twisted pair, guard cables & loops', r`Electrostatic pickup ($C_c dV/dt$): enclose in grounded Faraday screen (single end)<br>Magnetically induced emf ($\oint\mathbf{E}\cdot d\mathbf{l}=-d\Phi_B/dt$): twist pairs to cancel loop area + use mu-metal<br>Guarded triaxial cables hold inner shield at signal buffer potential to eliminate cable leakage`, r`avoid connecting shield at BOTH ends (creates hum-inducing $50/60\text{ Hz}$ ground loops)`),
  box('key', 'Lab selection rule: Rotary + Diffusion/Turbo + Gauge pairing', r`<p>No UHV pump works at atmospheric pressure — rough down to $\sim 10^{-2}\text{ Torr}$ with a rotary backing pump monitored on a Pirani gauge before firing a hot-cathode ionization gauge (which burns out above $10^{-3}\text{ Torr}$!).</p>`))}
${grid(2,
  F('Microscopy & diffraction: XRD, SEM, TEM & Raman', r`XRD ($\lambda\sim 0.15\text{ nm}$): bulk crystal structure ($d_{hkl}$), Debye-Scherrer $D=\frac{0.9\lambda}{\beta\cos\theta}$<br>SEM: secondary $e^-$ give surface topography ($5\text{--}10\text{ nm}$); backscattered gives $Z$-contrast<br>TEM: transmitted $e^-$ ($100\text{--}300\text{ kV}$) gives atomic lattice planes &amp; SAED patterns`, r`EDAX / XPS probes elemental composition &amp; core-electron chemical shifts ($h\nu-E_k-\phi$)`),
  F('Lock-in derivative ($1f/2f$) & SQUID magnetometry', r`Modulating field/wavelength at $\omega$ picks out $1^{\text{st}}$ derivative ($\frac{dI}{dV}$) at $1f$ and $2^{\text{nd}}$ derivative ($\frac{d^2 I}{dV^2}$) at $2f$!<br>DC SQUID measures $\Delta\Phi\sim 10^{-6}\Phi_0$ ($10^{-15}\text{ T}$ biomagnetic/susceptibility)`, r`Allan variance plot $\sigma(\tau)$ identifies transition from white noise ($\propto\tau^{-1/2}$) to $1/f$ drift`))}`

// ---------------------------------------------------------------- 6. Worked examples (7 pairs = 14 high-yield problems)
const s6 = r`${h3(6, 'Worked examples across all four exams')}
${grid(2,
  ex('1. Buckingham Pi dimensional pendulum/drag scaling (CSIR/GATE)', r`<p>Suppose drag force $F$ on a sphere depends on radius $R$, speed $v$, fluid density $\rho$, and viscosity $\eta$. How many dimensionless $\Pi$ groups govern $F$?</p><p>Variables $n=5$ ($F,R,v,\rho,\eta$), fundamental dims $k=3$ ($M,L,T$). Number of $\Pi$ groups $=n-k=2$ ($\frac{F}{\rho v^2 R^2}$ and Reynolds number $Re=\frac{\rho v R}{\eta}$).</p>`, r`$5-3=2$ dimensionless groups: $C_D = f(\text{Re})$.`),
  ex('2. Micrometer screw gauge with zero error (GATE/JEST)', r`<p>A screw gauge advances $0.5\text{ mm}$ per turn with $50$ circular divisions. With jaws closed, the circular zero lies $3$ divisions below reference ($+3$ positive zero error). Reading gives $2\text{ mm}$ main + $28$ circular. Find diameter.</p><p>$\text{LC}=0.5/50=0.01\text{ mm}$. Observed $=2+28(0.01)=2.28\text{ mm}$. Subtract $+0.03\text{ mm}$.</p>`, r`True diameter $= 2.25\text{ mm}$.`))}
${grid(2,
  ex('3. Quadrature error propagation in pendulum $g$ (CSIR/GATE)', r`<p>A student measures $L=1.000\pm 0.002\text{ m}$ and $T=2.00\pm 0.01\text{ s}$. Find fractional and absolute uncertainty in $g=4\pi^2 L/T^2$.</p><p>$\frac{\sigma_L}{L}=0.2\%$, $\frac{\sigma_T}{T}=0.5\%$. Random $\frac{\sigma_g}{g}=\sqrt{0.2^2+(2\times 0.5)^2}=\sqrt{1.04}\approx 1.02\%$. Since $g\approx 9.87\text{ m/s}^2$, $\sigma_g\approx 0.10\text{ m/s}^2$.</p>`, r`$g = 9.87\pm 0.10\text{ m/s}^2$ ($1.02\%$).`),
  ex('4. Weighted average of two labs measuring $h$ (GATE/CSIR)', r`<p>Lab A measures $x_1=10.0\pm 0.2$ and Lab B measures $x_2=10.6\pm 0.4$. Compute the inverse-variance weighted mean $\bar{x}_w$ and its error.</p><p>Weights $w_1=1/0.04=25$, $w_2=1/0.16=6.25$ ($4:1$ ratio!). $\bar{x}_w=\frac{4(10.0)+1(10.6)}{5}=10.12$; $\sigma_w=(25+6.25)^{-1/2}=0.179$.</p>`, r`$\bar{x}_w = 10.12\pm 0.18$ (closer to more precise Lab A!).`))}
${grid(2,
  ex('5. Poisson radioactive counting precision time (GATE)', r`<p>A sample counts at average rate $100\text{ counts/min}$. How long must one count to achieve $2\%$ relative statistical precision?</p><p>Require $\frac{\sqrt{N}}{N}=\frac{1}{\sqrt{N}}=0.02\implies \sqrt{N}=50\implies N=2500$ counts. At $100/\text{min}$, $t=25\text{ min}$.</p>`, r`Minimum counting time $t=25\text{ minutes}$ ($N=2500$).`),
  ex('6. Unbalanced Wheatstone bridge sensitivity (GATE/CSIR)', r`<p>A bridge has $R_1=R_2=R_3=1\text{ k}\Omega$ and thermistor $R_4=1\text{ k}\Omega+\Delta R$ ($\Delta R=20\,\Omega$), excited by $V_s=12\text{ V}$. Estimate $V_{\text{out}}$.</p><p>Small deviation $\frac{\Delta R}{R}=0.02$: $V_{\text{out}}\approx V_s\frac{\Delta R}{4R} = 12\times\frac{0.02}{4}=0.060\text{ V}=60\text{ mV}$.</p>`, r`$V_{\text{out}}\approx 60\text{ mV}$ (exact $12(\frac{1020}{2020}-\frac{1}{2})=59.4\text{ mV}$).`))}
${grid(2,
  box('key', 'Exam strategy: Watch correlated error terms & RC noise bandwidth', r`<p>(1) When forming ratios like $(x-y)/(x+y)$, compute $\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}$ FIRST rather than propagating $x-y$ and $x+y$ independently! (2) Always use ENBW $\Delta f = 1/(4RC)$ — NOT $f_{3\text{dB}}=1/(2\pi RC)$ — for white thermal noise RMS integrals; double observation time $T$ lowers white-noise standard error by $1/\sqrt{2}$.</p>`),
  F('AC bridge balance, Wagner ground & Q-meter', r`At balance $\mathbf{Z}_1\mathbf{Z}_4=\mathbf{Z}_2\mathbf{Z}_3$: satisfy BOTH magnitude product $|Z_1||Z_4|=|Z_2||Z_3|$ AND phase sum $\theta_1+\theta_4=\theta_2+\theta_3$.<br>Wagner earth eliminates stray lead capacitance at detector nodes; Q-meter resonates $L_x$ with standard $C_s$ ($Q=\frac{1}{\omega C_s R}\approx\frac{V_C}{V_{\text{in}}}$).`, r`pure $R$ opposite pure $C$ cancels phase ($0^\circ+0^\circ=+90^\circ-90^\circ$)`))}
${grid(2,
  ex('7. Four-probe semiconductor resistivity measurement (CSIR/GATE)', r`<p>Collinear four probes spaced at $s=1.0\text{ mm}$ press onto a thick germanium wafer. Passing $I=2.0\text{ mA}$ yields inner probe voltage $V=4.0\text{ mV}$. Find resistivity $\rho$.</p><p>Bulk limit ($t\gg s$): $\rho = 2\pi s \frac{V}{I} = 2\pi(0.1\text{ cm})\frac{4.0\times 10^{-3}}{2.0\times 10^{-3}} = 0.4\pi\approx 1.257\,\Omega\cdot\text{cm}$.</p>`, r`$\rho\approx 1.26\,\Omega\cdot\text{cm}$ ($\approx 0.0126\,\Omega\cdot\text{m}$).`),
  ex('8. Lock-in amplifier time constant & phase shift (CSIR/JEST)', r`<p>A $10\text{ mV}$ rms signal at $1\text{ kHz}$ has phase $\theta=60^\circ$ wrt reference and rides on white noise ($500\text{ nV}/\sqrt{\text{Hz}}$). With LPF time constant $\tau=1\text{ s}$ (single RC), find DC output ratio &amp; RMS noise.</p><p>In-phase output $X\propto\cos 60^\circ=0.5$ ($5\text{ mV}$ scale). Noise bandwidth $\Delta f = \frac{1}{4\tau} = 0.25\text{ Hz}\implies v_n = 500\times\sqrt{0.25}=250\text{ nV}$ rms!</p>`, r`Output drops by $\cos 60^\circ=0.5$; LPF cuts noise to $250\text{ nV}$!`))}
${MEM(r`<p><b>Quick Measurement solver check:</b> Check correlated partial derivatives $\partial f/\partial x_i$ before combining terms, verify whether a bridge is resistive (DC) or frequency-dependent (Hay/Wien), and remember that inverse-variance weights scale as $1/\sigma_i^2$ (not $1/\sigma_i$!).</p>`)}
${grid(2,
  ex('9. Lissajous ellipse phase & frequency ratio on CRO (GATE)', r`<p>A same-frequency Lissajous ellipse has vertical max amplitude $y_{\max}=4.0\text{ cm}$ and vertical intercept $y_0=2.0\text{ cm}$ ($x=0$). Find phase angle $\phi$.</p><p>$\sin\phi = \frac{y_0}{y_{\max}} = \frac{2.0}{4.0} = 0.5\implies \phi = 30^\circ\text{ or }150^\circ$ (quadrant slope decides).</p>`, r`$\phi=30^\circ$ (if major axis in Q1–Q3) or $150^\circ$ (Q2–Q4).`),
  ex('10. Reduced chi-squared goodness-of-fit test (CSIR/JEST)', r`<p>$10$ data points with errors $\sigma_i$ are fitted by a 3-parameter quadratic ($y=a+bx+cx^2$), yielding $\chi^2=14.0$. Find $\chi_\nu^2$.</p><p>Degrees of freedom $\nu = N - p = 10 - 3 = 7$. Reduced $\chi_\nu^2 = 14.0/7 = 2.0$ (acceptable/borderline).</p>`, r`DOF $\nu=7$, $\chi_\nu^2 = 2.0$.`))}
${grid(2,
  ex('11. AC Schering bridge capacitance & dissipation factor (GATE)', r`<p>At $\omega=10^4\text{ rad/s}$, a Schering bridge balances with $C_2=100\text{ nF}$, $R_3=1\text{ k}\Omega$, $R_4=2\text{ k}\Omega$, $C_4=50\text{ nF}$. Find $C_x$ and loss tangent $\tan\delta$.</p><p>$C_x=C_2\frac{R_4}{R_3}=100\times 2=200\text{ nF}$; $\tan\delta=\omega C_4 R_4=(10^4)(5\times 10^{-8})(2\times 10^3)=1.0$.</p>`, r`$C_x=200\text{ nF}$, $\tan\delta=1.0$.`),
  ex('12. Combined thermal + shot RMS noise in resistor-diode (JEST/CSIR)', r`<p>A $10\text{ k}\Omega$ resistor ($T=300\text{ K}$) sits in parallel with a diode carrying DC current $I=1\text{ mA}$. In $\Delta f=10\text{ kHz}$, compare current noise powers.</p><p>$i_{\text{th}}^2 = \frac{4k_BT\Delta f}{R} = \frac{1.656\times 10^{-16}}{10^4} = 1.66\times 10^{-20}\text{ A}^2$; shot $i_{\text{sh}}^2 = 2eI\Delta f = 3.2\times 10^{-18}\text{ A}^2$. Shot dominates ($193\times$ larger!); total $i_n\approx 1.79\text{ nA}$.</p>`, r`Shot dominates ($i_n\approx 1.79\text{ nA}$ rms; $i_{\text{tot}}=\sqrt{i_{\text{th}}^2+i_{\text{sh}}^2}$).`))}
${grid(2,
  ex('13. Vernier reading + cylinder density error propagation (GATE)', r`<p>A cylinder has mass $m=50.0\pm 0.5\text{ g}$, diameter $D=2.00\pm 0.02\text{ cm}$, and length $L=5.00\pm 0.05\text{ cm}$. Find quadrature percentage error in density $\rho=4m/(\pi D^2 L)$.</p><p>$\frac{\sigma_m}{m}=1\%$, $\frac{\sigma_D}{D}=1\%$ (weight $2$!), $\frac{\sigma_L}{L}=1\%$. Total $\frac{\sigma_\rho}{\rho}=\sqrt{1^2+(2\times 1)^2+1^2}=\sqrt{6}\approx 2.45\%$.</p>`, r`Quadrature density uncertainty $= \sqrt{6}\% \approx 2.45\%$.`),
  ex('14. van der Pauw square sheet resistivity check (CSIR/GATE)', r`<p>Four corner contacts on a square $t=1.0\,\mu\text{m}$ Si epilayer give identical symmetric resistance $R=100\,\Omega$. Find resistivity $\rho$.</p><p>Sheet resistance $R_s = \frac{\pi}{\ln 2}R \approx 4.532\times 100 = 453.2\,\Omega/\square$. Thus $\rho = R_s t = 453.2\times 10^{-4}\text{ cm}\approx 4.53\times 10^{-2}\,\Omega\cdot\text{cm}$.</p>`, r`$R_s\approx 453.2\,\Omega/\square$, $\rho\approx 4.53\times 10^{-2}\,\Omega\cdot\text{cm}$.`))}
${grid(2,
  ex('15. Friis two-stage receiver Noise Figure calculation (GATE)', r`<p>Stage 1 is a low-noise preamp ($G_1=20\text{ dB}=100$, $\text{NF}_1=1.5\implies F_1=1.41$) followed by a mixer ($F_2=10$). Find overall Noise Factor $F_{\text{tot}}$.</p><p>Friis formula: $F_{\text{tot}} = F_1 + \frac{F_2-1}{G_1} = 1.41 + \frac{10-1}{100} = 1.41 + 0.09 = 1.50$ ($\text{NF}_{\text{tot}}\approx 1.76\text{ dB}$).</p>`, r`$F_{\text{tot}}=1.50$ ($\approx 1.76\text{ dB}$; Stage 1 gain shields downstream noise!).`),
  ex('16. Least-squares straight-line slope through sample means (CSIR/JEST)', r`<p>Measurements at $x_i=\{1,2,3\}$ yield $y_i=\{2.1, 3.9, 6.2\}$ with equal $\sigma$. Find unweighted least-squares slope $m$.</p><p>Means $\bar{x}=2$, $\sum(x_i-\bar{x})^2=1+0+1=2$, $\sum(x_i-\bar{x})y_i=(-1)(2.1)+0+(+1)(6.2)=4.1$. Slope $m=4.1/2=2.05$.</p>`, r`Best-fit slope $m=2.05$.`))}`

// ---------------------------------------------------------------- 7. Checklist
const s7 = r`${h3(7, 'Last-minute checklist')}
${grid(2,
  F('Essential bench constants & precision rules', r`Gaussian CI: $\pm 1\sigma\ (68.3\%)$, $\pm 2\sigma\ (95.4\%)$, $\pm 3\sigma\ (99.7\%)$; Student-$t$ widens small $N\lt 30$<br>Thermal noise: $4k_BT \approx 1.66\times 10^{-20}\text{ J}$ ($300\text{ K}$), $v_{n,\text{th}}/\sqrt{\Delta f}\approx 4.07\text{ nV}/\sqrt{\text{Hz}}$ at $1\,\text{k}\Omega$; ENBW $\Delta f = 1/(4RC)$<br>Sheet/4-probe: $\pi/\ln 2 \approx 4.532$ (thin $t\ll s$) vs $2\pi s$ (bulk $t\gg s$); Wheatstone $\Delta V \approx V_s\Delta R/(4R)$`, r`Scherrer grain size $D=0.9\lambda/(\beta\cos\theta)$; Skin/probe shield connects at ONE ground node`),
  MEM(r`<p><b>Quick Lab/Error sanity mantra:</b> Compute analytical $\partial f/\partial x_i$ before combining terms so correlations cancel; double $N\implies\sigma/\sqrt{2}$ (quadruple $N$ to halve error); keep stage-1 preamp gain HIGH &amp; noise figure LOW in Friis cascades!</p>`))}
${PTS('Last-minute physics & exam sanity checklist', [
  r`<b>Zero error sign rule:</b> Always SUBTRACT signed zero error ($\text{True} = \text{Observed} - \text{Zero Error}$); negative zero error adds magnitude.`,
  r`<b>Random vs Worst-case error:</b> Independent errors combine in quadrature ($\sqrt{\sum}$); systematic or "maximum possible" adds magnitudes ($\sum |a|\Delta x/x$).`,
  r`<b>Derived variance rule:</b> Compute $\partial f/\partial x_i$ BEFORE substituting dependent sums/differences so correlated errors cancel instead of inflating!`,
  r`<b>Weighted mean precision:</b> Never average measurements with different $\sigma_i$ equally; weight by $w_i=1/\sigma_i^2$ ($\sigma_w=(\sum w_i)^{-1/2}$).`,
  r`<b>Chi-squared DOF check:</b> Divide $\chi^2$ by degrees of freedom $\nu=N-p$ where $p$ is the number of fitted model parameters (expected $\chi_\nu^2\approx 1$).`,
  r`<b>Four-probe eliminates $R_{\text{contact}}$:</b> Outer $I$-leads carry current while inner high-$Z$ voltmeter reads true potential drop inside the sample.`,
  r`<b>Noise scaling with $R$ &amp; $\Delta f$:</b> Thermal voltage noise grows as $\sqrt{R\Delta f}$; INCREASE lock-in $\tau=RC$ to shrink $\Delta f=1/(4\tau)$!`,
  r`<b>Lissajous phase angle:</b> $\sin\phi=y_0/y_{\max}$ checks $0^\circ$ vs $30^\circ$ vs $90^\circ$ at a glance; axis tilt ($+$ or $-$) fixes acute vs obtuse $\phi$.`,
  r`<b>UHV vacuum protocol:</b> Pirani reads rough/medium ($10^{-3}\text{--}100\text{ Torr}$); Penning/ion gauges run ONLY below $10^{-3}\text{ Torr}$ backed by a rotary pump.`,
  r`<b>Characterization depth:</b> SEM sees surface morphology ($5\text{--}10\text{ nm}$); TEM transmits thin foil for diffraction/atomic lattice; XRD resolves bulk crystal spacing.`
])}
{{CTA}}`

export const html = r`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`
