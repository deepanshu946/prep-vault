// GATE ME: Heat Transfer (me/me-heat-transfer) — 80 PYQs (2010–2026)
// Build & lint: node tools/notes/build_sheet.mjs me/me-heat-transfer --exam gate_me --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/me-me-heat-transfer.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE ME revision sheet for Heat Transfer (80 PYQs, 2010–2026): 1D steady conduction, composite resistances, internal heat generation, critical radius of insulation, fin design and lumped-capacitance transient conduction, forced and free convection, LMTD and ε–NTU heat exchangers (66% of chapter), and blackbody/enclosure radiation.',
  refs: ['GATE ME Official Syllabus', 'Incropera & DeWitt · Heat and Mass Transfer', 'Cengel · Heat Transfer'],
  scope: 'heat-exchangers (53 PYQs) · conduction (11 PYQs) · radiation (10 PYQs) · convection (3 PYQs) · fin-design-and-transient-heat-conduction (3 PYQs).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (80 PYQs · 2010–2026)'],
  ['PYQ Split', 'HX 66% · Cond 14% · Rad 13% · Conv 4% · Fins/Trans 4%'],
  ['Format', '39 MCQ · 39 NAT · 2 MSQ'],
  ['Key Focus', 'LMTD & ε–NTU · Heat gen. · View factors · Fins'],
])}
${MAP('Big-Picture Concept Map — GATE ME Heat Transfer', G.conceptMap, 'How conduction, fins/transient response, and convection combine inside heat exchangers, alongside thermal radiation.')}

${h3(1, 'Conduction & Critical Radius of Insulation (11 PYQs)')}
${C(r`<p><b>Conduction</b> is energy transfer through a stationary medium due to a temperature gradient $\nabla T$, governed by <b>Fourier’s law</b>. In 1D steady state with constant $k$ and no internal generation, heat rate $Q$ is constant across layers in series, enabling the <b>thermal resistance network</b> analogy.</p>`)}
${bento(
  span(6, F('Fourier’s Law of Conduction (1D)', r`$Q = -k A \dfrac{dT}{dx}$`, r`$k$: thermal conductivity ($\text{W/m}\cdot\text{K}$)`)),
  span(6, F('Thermal Diffusivity', r`$\alpha = \dfrac{k}{\rho c_p}$`, r`rate of heat diffusion vs storage ($\text{m}^2/\text{s}$)`)),
  span(12, F('1D Steady Heat Conduction Equation (General)', r`$\dfrac{1}{r^n}\dfrac{d}{dr}\!\left(k r^n \dfrac{dT}{dr}\right) + \dot{q} = 0$`, r`$n=0$: slab · $n=1$: cylinder · $n=2$: sphere; $\dot{q}$ in $\text{W/m}^3$`)),
  span(4, F('Plane Wall Resistance', r`$R_{\text{slab}} = \dfrac{L}{k A}$`, r`linear $T(x)$ for constant $k$`)),
  span(4, F('Hollow Cylinder Resistance', r`$R_{\text{cyl}} = \dfrac{\ln(r_o/r_i)}{2\pi k L}$`, r`logarithmic $T(r)$ profile`)),
  span(4, F('Hollow Sphere Resistance', r`$R_{\text{sph}} = \dfrac{r_o - r_i}{4\pi k r_i r_o}$`, r`hyperbolic $T(r)$ profile`)),
  span(6, F('Critical Radius — Cylinder', r`$r_{\text{cr,cyl}} = \dfrac{k_{\text{ins}}}{h_o}$`, r`adding insulation increases $Q$ if $r_o \lt r_{\text{cr}}$`)),
  span(6, F('Critical Radius — Sphere', r`$r_{\text{cr,sph}} = \dfrac{2 k_{\text{ins}}}{h_o}$`, r`minimum total resistance occurs at $r_o = r_{\text{cr}}$`)),
)}
${MAP('1D Steady Conduction Temperature Profiles', G.conductionProfiles, 'Constant k gives a straight line; k(x)=A+Bx (B>0) is convex down; decreasing k(x) is concave up; uniform heat generation q̇ > 0 bows upward as a parabola.')}
${MAP('Critical Radius of Insulation (Cylinder)', G.criticalRadiusPlot, 'As outer radius r0 increases from ri, Rcond rises logarithmically while Rconv falls as 1/r0. Their sum hits a minimum (maximum heat loss) at rcr = k/h.')}
${T('Internal Heat Generation Results (Uniform q̇, Symmetric Faces)',
  ['Geometry', 'Temperature Distribution $T(r) - T_s$', 'Maximum Centerline Rise $\\Delta T_{\\max}$', 'Wall Heat Flux $q^{\\prime\\prime}_s$'],
  [
    ['Plane Slab (half-thickness $L$)', r`$\dfrac{\dot{q}L^2}{2k}\!\left(1 - \dfrac{x^2}{L^2}\right)$`, r`$\dfrac{\dot{q}L^2}{2k}$`, r`$\dot{q}L$`],
    ['Solid Cylinder (radius $R$)', r`$\dfrac{\dot{q}R^2}{4k}\!\left(1 - \dfrac{r^2}{R^2}\right)$`, r`$\dfrac{\dot{q}R^2}{4k}$`, r`$\dfrac{\dot{q}R}{2}$`],
    ['Solid Sphere (radius $R$)', r`$\dfrac{\dot{q}R^2}{6k}\!\left(1 - \dfrac{r^2}{R^2}\right)$`, r`$\dfrac{\dot{q}R^2}{6k}$`, r`$\dfrac{\dot{q}R}{3}$`],
  ],
)}
${grid(2,
  DEF('Variable Conductivity $k(x) = A + Bx$', r`With $\dot{q}=0$, flux $q'' = -k(x)\frac{dT}{dx}$ is constant. Therefore $\frac{d^2T}{dx^2} = -\frac{B}{k(x)}\frac{dT}{dx}$. For $B \gt 0$ and $T(L) \gt T(0)$, $dT/dx \gt 0$ so $d^2T/dx^2 \lt 0$ (concave down).`),
  box('trap', 'Trap — Asymmetric Wall Temps w/ Heat Gen.', r`<p>If $T_1 \ne T_2$ on a slab with uniform $\dot{q}$, the peak temperature <b>shifts away from the center</b> toward the hotter face. Set $dT/dx = 0$ to find $x_{\max}$: $x_{\max} = \dfrac{k(T_2 - T_1)}{\dot{q}L} + \dfrac{L}{2}$.</p>`),
)}

${h3(2, 'Fin Design & Transient Heat Conduction (3 PYQs)')}
${C(r`<p><b>Fins (extended surfaces)</b> increase heat transfer rate $Q$ by expanding surface area $A_s$ when convection coefficient $h$ is low (e.g., air side). <b>Lumped capacitance</b> applies in transient conduction whenever internal conduction resistance is negligible compared to surface convection resistance ($Bi \lt 0.1$).</p>`)}
${bento(
  span(6, F('Fin Parameter $m$', r`$m = \sqrt{\dfrac{h P}{k A_c}}$`, r`$P$: perimeter; $A_c$: cross-section area`)),
  span(6, F('Infinite (Very Long) Fin Heat Transfer', r`$Q_{\text{fin}} = \sqrt{h P k A_c}\,\theta_b$`, r`$\theta_b = T_b - T_\infty$; valid when $mL \gtrsim 2.65$`)),
  span(6, F('Insulated-Tip Fin Heat Transfer', r`$Q_{\text{fin}} = \sqrt{h P k A_c}\,\theta_b\,\tanh(mL)$`, r`adiabatic tip: $\left.\frac{d\theta}{dx}\right|_{x=L} = 0$`)),
  span(6, F('Fin Efficiency & Effectiveness', r`$\eta_{\text{fin}} = \dfrac{Q_{\text{fin}}}{h A_s \theta_b},\qquad \varepsilon_{\text{fin}} = \dfrac{Q_{\text{fin}}}{h A_c \theta_b}$`, r`use fins only when $\varepsilon_{\text{fin}} \gt 2$`)),
  span(4, F('Biot Number', r`$Bi = \dfrac{h L_c}{k}$`, r`$L_c = V / A_s$; lumped if $Bi \lt 0.1$`)),
  span(4, F('Fourier Number', r`$Fo = \dfrac{\alpha t}{L_c^2}$`, r`dimensionless time; $Bi\cdot Fo = t/\tau$`)),
  span(4, F('Lumped Thermal Time Constant', r`$\tau = \dfrac{\rho V c_p}{h A_s} = R_{\text{conv}} C_{\text{th}}$`, r`time for $\theta$ to drop to $e^{-1} \approx 36.8\%$`)),
  span(12, F('Lumped Capacitance Transient Temperature', r`$\dfrac{T(t) - T_\infty}{T_i - T_\infty} = \exp\!\left(-\dfrac{h A_s}{\rho V c_p}\,t\right) = \exp(-Bi \cdot Fo)$`, r`uniform spatial temperature inside solid assumed`)),
)}
${MAP('Lumped Capacitance Decay vs. Fourier Number', G.lumpedTransientPlot, 'Higher Bi accelerates dimensionless decay θ(Fo). At Bi·Fo = 1 (t = τ), θ drops to 1/e ≈ 0.368 of its initial excess temperature.')}
${T('Characteristic Length $L_c = V / A_s$ for Common Shapes',
  ['Geometry', 'Volume $V$', 'Surface Area $A_s$', '$L_c = V / A_s$'],
  [
    ['Plane Plate (thickness $2L$, both sides)', r`$A \cdot 2L$`, r`$2A$`, r`$L$`],
    ['Long Cylinder (radius $R$)', r`$\pi R^2 H$`, r`$2\pi R H$`, r`$R / 2$`],
    ['Sphere (radius $R$)', r`$\frac{4}{3}\pi R^3$`, r`$4\pi R^2$`, r`$R / 3$`],
    ['Cube (side $a$)', r`$a^3$`, r`$6a^2$`, r`$a / 6$`],
  ],
)}
${grid(2,
  DEF('Fin Justification Rule', r`Fins help most when $h$ is <b>small</b> (gases) and $k$ is <b>large</b> (copper/aluminum). Note that $Q_{\text{long fin}} \propto \sqrt{P A_c}$, which scales as $d^{3/2}$ for both circular and square cross-sections.`),
  box('trap', 'Trap — Biot vs. Nusselt Number', r`<p>Both have the exact same formula $hL/k$, but $k$ is <b>solid conductivity</b> $k_s$ in Biot number ($Bi$), and <b>fluid conductivity</b> $k_f$ in Nusselt number ($Nu$). Never mix them up!</p>`),
)}

${h3(3, 'Convection, Boundary Layers & Phase Change (3 PYQs)')}
${C(r`<p><b>Convection</b> couples fluid motion with heat conduction at the wall via Newton’s law of cooling $q'' = h(T_s - T_\infty)$. The <b>Prandtl number</b> $Pr = \nu/\alpha$ controls the relative thickness of the hydrodynamic ($\delta$) and thermal ($\delta_t$) boundary layers.</p>`)}
${bento(
  span(6, F('Newton’s Law of Cooling', r`$Q = h A_s (T_s - T_\infty)$`, r`$h$: convective coefficient ($\text{W/m}^2\cdot\text{K}$)`)),
  span(6, F('Boundary Layer Thickness Ratio', r`$\dfrac{\delta}{\delta_t} \approx Pr^{1/3}$`, r`$Pr \lt 1 \Rightarrow \delta_t \gt \delta$; $Pr \gt 1 \Rightarrow \delta_t \lt \delta$`)),
  span(4, F('Reynolds Number', r`$Re = \dfrac{\rho V L}{\mu} = \dfrac{V L}{\nu}$`, r`inertia / viscous forces`)),
  span(4, F('Prandtl Number', r`$Pr = \dfrac{\mu c_p}{k} = \dfrac{\nu}{\alpha}$`, r`momentum / thermal diffusivity`)),
  span(4, F('Nusselt Number', r`$Nu = \dfrac{h L}{k_f}$`, r`convective / conductive transfer`)),
  span(6, F('Rayleigh Number (Free Convection)', r`$Ra = Gr \cdot Pr = \dfrac{g\beta \Delta T L^3}{\nu \alpha}$`, r`buoyancy / viscous × thermal diffusion`)),
  span(6, F('Dittus–Boelter (Turbulent Pipe)', r`$Nu_D = 0.023\,Re_D^{0.8}\,Pr^n$`, r`$n=0.4$ (heating), $n=0.3$ (cooling)`)),
)}
${MAP('Hydrodynamic vs. Thermal Boundary Layer Growth', G.boundaryLayerPlot, 'For liquid metals (Pr < 1), heat diffuses faster than momentum so δt > δ. For oils/water (Pr > 1), δt lies inside δ.')}
${T('Key Convection Correlations (Quick Reference)',
  ['Flow Configuration', 'Regime / Condition', 'Correlation', 'Notes'],
  [
    ['Flat plate (local $Nu_x$)', r`Laminar ($Re_x \lt 5\times 10^5$)`, r`$Nu_x = 0.332\,Re_x^{1/2} Pr^{1/3}$`, r`$\overline{Nu}_L = 2\,Nu_L$`],
    ['Flat plate (avg $\\overline{Nu}_L$)', r`Turbulent ($Re_L \gt 5\times 10^5$)`, r`$\overline{Nu}_L = 0.037\,Re_L^{0.8} Pr^{1/3}$`, r`mixed: $(0.037 Re_L^{0.8}-871)Pr^{1/3}$`],
    ['Circular pipe (fully dev.)', r`Laminar ($Re_D \lt 2300$)`, r`$Nu_D = 3.66$ ($T_s$), $4.36$ ($q''_s$)`, r`constant, independent of $Re, Pr$`],
    ['Circular pipe (fully dev.)', r`Turbulent ($Re_D \gt 10^4$)`, r`$Nu_D = 0.023\,Re_D^{0.8} Pr^n$`, r`$0.6 \le Pr \le 160$`],
  ],
)}
${grid(2,
  DEF('Reynolds Analogy ($Pr = 1$)', r`For turbulent or laminar flat-plate flow with $Pr = 1$, friction factor and Stanton number relate by $St = \dfrac{Nu}{Re\,Pr} = \dfrac{C_f}{2}$. With $Pr \ne 1$, use Chilton–Colburn: $j_H = St\,Pr^{2/3} = C_f/2$.`),
  DEF('Condensation & Boiling', r`<b>Film condensation</b> (vertical plate, Nusselt): $\bar{h} \propto \left[\frac{\rho_l(\rho_l-\rho_v)g h_{fg} k_l^3}{\mu_l L (T_{\text{sat}}-T_s)}\right]^{1/4}$. <b>Dropwise</b> condensation gives $5\text{–}10\times$ higher $h$ than filmwise.`),
)}

${h3(4, 'Heat Exchangers — LMTD & ε–NTU (53 PYQs · 66% of Chapter!)')}
${C(r`<p>Heat exchangers dominate GATE ME Heat Transfer. Two equivalent analysis methods exist: <b>LMTD</b> (best when inlet & outlet temperatures are known) and <b>ε–NTU</b> (best when only inlet temperatures and $UA$ are known, or for outlet prediction).</p>`)}
${bento(
  span(12, F('Overall Heat Transfer Coefficient $U$', r`$\dfrac{1}{UA} = \dfrac{1}{h_i A_i} + \dfrac{R''_{fi}}{A_i} + \dfrac{\ln(r_o/r_i)}{2\pi k L} + \dfrac{R''_{fo}}{A_o} + \dfrac{1}{h_o A_o}$`, r`for thin tube wall: $\frac{1}{U} = \frac{1}{h_i} + \frac{1}{h_o} + R_f$`)),
  span(12, F('Heat Duty (Energy Balance)', r`$Q = C_h(T_{h,i} - T_{h,o}) = C_c(T_{c,o} - T_{c,i}) = U A F\,\Delta T_{\text{lm}}$`, r`$C = \dot{m} c_p$ ($\text{W/K}$); $F=1$ for pure CF/PF`)),
  span(6, F('Log Mean Temp. Difference (LMTD)', r`$\Delta T_{\text{lm}} = \dfrac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}$`, r`if $\Delta T_1 = \Delta T_2$, then $\Delta T_{\text{lm}} = \Delta T_1$`)),
  span(6, F('Effectiveness & NTU Definitions', r`$\varepsilon = \dfrac{Q}{Q_{\max}} = \dfrac{Q}{C_{\min}(T_{h,i}-T_{c,i})},\qquad NTU = \dfrac{UA}{C_{\min}}$`, r`capacity ratio $C_r = C_{\min} / C_{\max} \le 1$`)),
  span(6, F('Parallel-Flow Effectiveness', r`$\varepsilon_{\text{PF}} = \dfrac{1 - e^{-NTU(1+C_r)}}{1 + C_r}$`, r`max $\varepsilon = \frac{1}{1+C_r}$ as $NTU \to \infty$`)),
  span(6, F('Counter-Flow Effectiveness ($C_r \lt 1$)', r`$\varepsilon_{\text{CF}} = \dfrac{1 - e^{-NTU(1-C_r)}}{1 - C_r e^{-NTU(1-C_r)}}$`, r`always $\varepsilon_{\text{CF}} \ge \varepsilon_{\text{PF}}$ for same $NTU$`)),
  span(6, F('Balanced Counter-Flow ($C_r = 1$)', r`$\varepsilon = \dfrac{NTU}{1 + NTU}$`, r`straight parallel $T_h, T_c$ lines; $\Delta T = \text{const}$`)),
  span(6, F('Condenser / Evaporator ($C_r = 0$)', r`$\varepsilon = 1 - e^{-NTU}$`, r`same for PF, CF & shell-tube (1 fluid at $T_{\text{sat}}$)`)),
)}
${MAP('Parallel-Flow vs. Counter-Flow Temperature Profiles', G.hxTempPlot, 'Counter-flow keeps a more uniform ΔT along the length and uniquely allows the cold outlet Tcout to exceed the hot outlet Thout (temperature cross).')}
${VS(
  { title: 'Parallel-Flow (PF)', items: [r`$\Delta T_1 = T_{h,i}-T_{c,i}$, $\Delta T_2 = T_{h,o}-T_{c,o}$`, r`Cold outlet can <b>never</b> exceed hot outlet`, r`Lower $\Delta T_{\text{lm}}$ and $\varepsilon$ for same $UA$`] },
  { title: 'Counter-Flow (CF)', items: [r`$\Delta T_1 = T_{h,i}-T_{c,o}$, $\Delta T_2 = T_{h,o}-T_{c,i}$`, r`Cold outlet <b>can</b> exceed hot outlet`, r`Highest $\Delta T_{\text{lm}}$ and $\varepsilon$; requires least area $A$`] },
)}

${h3(5, 'Thermal Radiation & Gray Enclosures (10 PYQs)')}
${C(r`<p><b>Thermal radiation</b> requires no medium and scales sharply with absolute temperature ($T^4$ — <b>always use Kelvin!</b>). For gray-diffuse enclosures, radiation exchange is solved via view factors $F_{ij}$ and the surface/space resistance network.</p>`)}
${bento(
  span(6, F('Stefan–Boltzmann Law', r`$E_b = \sigma T^4,\qquad E = \varepsilon \sigma T^4$`, r`$\sigma = 5.67 \times 10^{-8}\ \text{W/m}^2\text{K}^4$`)),
  span(6, F('Wien’s Displacement Law', r`$\lambda_{\max}\,T = 2898\ \mu\text{m}\cdot\text{K}$`, r`peak wavelength shifts left as $T$ rises`)),
  span(4, F('Reciprocity Relation', r`$A_i F_{ij} = A_j F_{ji}$`, r`key for view factor algebra`)),
  span(4, F('Summation Rule', r`$\sum_{j=1}^{N} F_{ij} = 1$`, r`closed enclosure around surface $i$`)),
  span(4, F('Kirchhoff’s Law', r`$\varepsilon = \alpha$`, r`gray surface or thermal equilibrium`)),
  span(12, F('Two-Surface Gray Enclosure Exchange', r`$Q_{12} = \dfrac{\sigma(T_1^4 - T_2^4)}{\dfrac{1-\varepsilon_1}{\varepsilon_1 A_1} + \dfrac{1}{A_1 F_{12}} + \dfrac{1-\varepsilon_2}{\varepsilon_2 A_2}}$`, r`for $A_1 \ll A_2$ (small body in room): $Q_{12} = \varepsilon_1 A_1 \sigma(T_1^4 - T_2^4)$`)),
  span(6, F('Infinite Parallel Plates (w/ $N$ Shields)', r`$Q_{12} = \dfrac{A\sigma(T_1^4 - T_2^4)}{(N+1)\left(\frac{1}{\varepsilon_1}+\frac{1}{\varepsilon_2}-1\right)}$`, r`for equal $\varepsilon$: reduces $Q$ by factor $1/(N+1)$`)),
  span(6, F('Radiosity & Net Exchange', r`$J_i = \varepsilon_i E_{bi} + (1-\varepsilon_i)G_i,\quad Q_i = \dfrac{E_{bi}-J_i}{(1-\varepsilon_i)/(\varepsilon_i A_i)}$`, r`insulated/reradiating surface: $Q_i=0 \Rightarrow J_i = E_{bi}$`)),
)}
${MAP('Planck’s Spectral Emissive Power & Wien’s Shift', G.planckPlot, 'Total area under each curve equals σT⁴. As temperature rises from 1000 K to 2000 K, total emission increases 16× and λmax halves from 2.90 μm to 1.45 μm.')}
${grid(2,
  DEF('View Factor Shortcuts', r`<b>Convex / flat surface:</b> $F_{11} = 0$. <b>Hemisphere (dome 1, flat base 2):</b> $F_{21} = 1$, $F_{12} = A_2/A_1 = \frac{1}{2}$, $F_{11} = \frac{1}{2}$. <b>Concentric cylinders/spheres:</b> $F_{12} = 1$, $F_{21} = A_1/A_2$.`),
  box('trap', 'Trap — Always Convert °C to Kelvin!', r`<p>In radiation formulas, $(T_1^4 - T_2^4) \ne (T_1 - T_2)^4$ and °C gives completely wrong answers. Always add $273.15$ (or $273$ if stated) before raising to the 4th power.</p>`),
)}

${h3(6, 'Worked Examples (GATE ME PYQ Archetypes)')}
${ex('Ex 1 · Variable Conductivity Slab [GATE ME 2024 Q17]',
  r`<p>A plane slab of thickness $L$ has $k(x) = A + Bx$ ($A, B \gt 0$), no heat generation, $T(0) = 0$, $T(L) = T_0 \gt 0$. Determine the curvature of $T(x)$.</p>
  <p>Since $q'' = -(A+Bx)\frac{dT}{dx} = \text{const}$ and $T$ increases with $x$, $q'' \lt 0$. Integrating: $T(x) = T_0\dfrac{\ln(1 + Bx/A)}{\ln(1 + BL/A)}$. Differentiating twice gives $\dfrac{d^2T}{dx^2} \lt 0$.</p>`,
  'Temperature profile is logarithmic and concave downward (d²T/dx² < 0).',
)}
${ex('Ex 2 · Slab with Uniform Heat Generation [GATE ME 2024 Q20]',
  r`<p>A 20 mm slab ($k = 200\ \text{W/m}\cdot\text{K}$) has $\dot{q} = 100\ \text{MW/m}^3$, left face $T_1 = 150^\circ\text{C}$, right face $T_2 = 110^\circ\text{C}$. Find the location of $T_{\max}$ from the left face.</p>
  <p>General solution: $T(x) = -\dfrac{\dot{q}}{2k}x^2 + C_1 x + T_1$. Using $T(L)=T_2$: $C_1 = \dfrac{T_2-T_1}{L} + \dfrac{\dot{q}L}{2k} = \dfrac{-40}{0.02} + \dfrac{10^8(0.02)}{400} = -2000 + 5000 = 3000\ \text{K/m}$. Setting $dT/dx = 0$: $x_{\max} = \dfrac{k C_1}{\dot{q}} = \dfrac{200(3000)}{10^8} = 0.006\ \text{m}$.</p>`,
  'x_max = 6 mm from the left face.',
)}
${ex('Ex 3 · Infinite Circular vs Square Fin [GATE ME 2026 Q21]',
  r`<p>A very long square fin (side $a$) is replaced by a very long circular fin (diameter $d = a$) of the same material and $h$. Find $Q_{\text{circ}} / Q_{\text{sq}}$.</p>
  <p>For an infinite fin, $Q = \sqrt{h P k A_c}\,\theta_b \propto \sqrt{P A_c}$.<br>
  Square: $P_{\text{sq}} = 4a$, $A_{\text{sq}} = a^2 \implies \sqrt{P A_c} = 2a^{3/2}$.<br>
  Circular: $P_{\text{circ}} = \pi a$, $A_{\text{circ}} = \pi a^2/4 \implies \sqrt{P A_c} = \frac{\pi}{2}a^{3/2}$. Ratio $= \pi / 4$.</p>`,
  'Q_circ / Q_sq = π / 4 ≈ 0.785.',
)}
${ex('Ex 4 · Counter-Flow HX via Effectiveness [GATE ME 2023 Q20]',
  r`<p>In a counter-flow HX, $T_{1,\text{in}} = 300\ \text{K}$ ($C_1 = 1000\ \text{W/K}$), $T_{2,\text{in}} = 350\ \text{K}$ ($C_2 = 400\ \text{W/K}$), and $\varepsilon = 0.5$. Find actual heat transfer rate $Q$.</p>
  <p>$C_{\min} = \min(1000, 400) = 400\ \text{W/K}$. Maximum possible transfer: $Q_{\max} = C_{\min}(T_{2,\text{in}} - T_{1,\text{in}}) = 400 \times (350 - 300) = 20\,000\ \text{W} = 20\ \text{kW}$. Actual rate: $Q = \varepsilon\,Q_{\max} = 0.5 \times 20\ \text{kW}$.</p>`,
  'Q = 10 kW.',
)}
${ex('Ex 5 · Hemispherical Furnace Radiation [GATE ME 2024 Q22]',
  r`<p>A hemispherical dome ($D = 6\ \text{m}$, $\varepsilon_1 = 0.7$, $T_1 = 1200\ \text{K}$) sits on a black flat base ($\varepsilon_2 = 1$, $T_2 = 300\ \text{K}$). Find net radiation exchange $Q_{12}$.</p>
  <p>Base area $A_2 = \pi D^2/4 = 9\pi \approx 28.274\ \text{m}^2$, dome area $A_1 = 2A_2 = 18\pi$. Since base is flat, $F_{21} = 1 \implies A_1 F_{12} = A_2$. Using two-surface gray formula with $(1-\varepsilon_2)/(\varepsilon_2 A_2) = 0$:<br>
  $Q_{12} = \dfrac{5.67\times 10^{-8}(1200^4 - 300^4)}{\frac{0.3}{0.7(18\pi)} + \frac{1}{9\pi}} = \dfrac{117.11\times 10^3}{(0.02381 + 1)/9\pi} \times \frac{1}{9\pi}$... simplify denominator $= \frac{1}{A_2}\left(\frac{0.3}{1.4} + 1\right) = \frac{1.2143}{28.274}$. Thus $Q_{12} = \dfrac{28.274 \times 117\,114}{1.2143} \approx 2.727\ \text{MW}$.</p>`,
  'Q_12 ≈ 2727 kW (matches GATE range 2720–2740 kW).',
)}

${h3(7, 'Last-Minute Exam Checklist')}
${PTS('High-Yield Pre-Exam Verification Checklist', [
  r`<b>Always check units & temperature scale:</b> Use <b>Kelvin (K)</b> in every radiation equation; keep $\text{W}, \text{m}, \text{K}, \text{s}$ consistent in conduction/convection/HX.`,
  r`<b>Heat exchanger shortcut:</b> Compute $C_{\min} = \min(\dot{m}_h c_{ph}, \dot{m}_c c_{pc})$ first; for condensers/boilers set $C_r = 0 \Rightarrow \varepsilon = 1 - e^{-NTU}$.`,
  r`<b>Conduction quick check:</b> Cylindrical resistance has $\ln(r_o/r_i)/(2\pi k L)$; critical radius is $k/h$ (cylinder) and $2k/h$ (sphere).`,
  r`<b>Lumped capacitance:</b> Verify $Bi = hL_c/k \lt 0.1$ with $L_c = V/A_s$ and $k$ of the <b>solid</b> (not the fluid!).`,
  r`<b>View factor algebra:</b> Flat/convex surfaces cannot see themselves ($F_{ii} = 0$); apply reciprocity $A_i F_{ij} = A_j F_{ji}$ and summation $\sum_j F_{ij} = 1$.`,
])}
{{CTA}}
`
