import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { h3, F, bento, span, box, C, T } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, WHY, MEM, CHK, PTS, MAP, PATTERN, SOURCE, DIMCHK } from '../../blocks.mjs'

const f = (t, eq, n = '') => F(t, `$${eq}$`, n)
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ask = (html) => box('pyq', 'How it is asked', html)
const ex = (n, title, q, steps, note = '') =>
  `<div class="ex"><div class="eh"><span class="en">Ex ${n}</span>${title}</div><div class="eq">${q}</div><ol class="es">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>${note ? `<div class="eo">${note}</div>` : ''}</div>`

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const figDir = path.join(__dirname, '..', 'figs', 'gate_me_fm')
const loadSvg = (name) => fs.readFileSync(path.join(figDir, name), 'utf-8')
const figWrap = (name, cap) => `<figure class="fig">${loadSvg(name)}<figcaption>${cap}</figcaption></figure>`

export const meta = {
  exam: 'gate_me',
  theme: 'copper',
  num: 'ME-FM',
  subject: 'Mechanical Engineering',
  chapter: 'Fluid Mechanics',
  title: 'Fluid Mechanics',
  slug: 'me-me-fluid-mechanics',
  tags: ['83 PYQs (2010–2026)', 'High Weightage', 'Laminar & Boundary Layer', 'MCQ · NAT · MSQ'],
  refs: ['83 PYQs (2010–2026)', 'High Weightage', 'Laminar & Boundary Layer'],
  scope: 'Fluid properties & rheology, fluid statics & buoyancy, kinematics, laminar & pipe flow, boundary layer theory, turbulent flow & Moody chart.',
  lede: 'Complete GATE ME last-minute revision guide for Fluid Mechanics: fluid properties & rheology, hydrostatics & buoyancy, kinematics (stream/potential functions), Bernoulli & Euler equations, Hagen–Poiseuille & Couette flows, boundary-layer theory (Blasius, separation, drag), and turbulent pipe flow.',
  use: 'Read the Concept Map and Exam Pattern first. Prioritize Laminar/Pipe Flow (45 PYQs) and Boundary Layer (20 PYQs), then lock down Fluid Statics (10 PYQs). Re-check sign conventions in Bernoulli and hydrostatic centre-of-pressure before NAT calculations.',
}

const R = String.raw

export const html = [
  `{{HEADER}}`,
  PATTERN([
    ['Total PYQs', '83 (2010–2026)'],
    ['Question Mix', '55 MCQ · 26 NAT · 2 MSQ'],
    ['Top Subtopics', 'Laminar Flow (45) · Boundary Layer (20) · Statics (10)'],
    ['Secondary', 'Kinematics (4) · Properties (2) · Turbulent (2)'],
    ['Exam Style', 'Conceptual traps + 2-step NATs'],
  ]),
  MAP(
    'Big-Picture Concept Map — GATE ME Fluid Mechanics',
    loadSvg('fm_concept_map.svg'),
    'How the six official syllabus subtopics connect from continuum properties to internal laminar/turbulent pipe flow and external boundary layers.'
  ),

  // ── 1. FLUID PROPERTIES ──
  h3('1', 'Fluid Properties & Rheology', '2 PYQs'),
  C('A fluid is a substance that deforms continuously under the action of a shear stress, no matter how small. For Newtonian fluids, shear stress is directly proportional to the rate of shear strain (velocity gradient).'),
  DEF('Dynamic vs Kinematic Viscosity', R`Dynamic viscosity $\mu$ measures internal resistance to shear ($\text{Pa}\cdot\text{s}$ or $\text{N}\cdot\text{s}/\text{m}^2$, $1\,\text{poise}=0.1\,\text{Pa}\cdot\text{s}$). Kinematic viscosity $\nu=\mu/\rho$ measures momentum diffusivity ($\text{m}^2/\text{s}$, $1\,\text{stokes}=10^{-4}\,\text{m}^2/\text{s}$).`),
  SPLIT(
    figWrap('fm_rheology.svg', 'Shear stress vs velocity gradient for Newtonian and non-Newtonian fluids.'),
    bento(
      span(12, f("Newton's Law of Viscosity", R`\tau = \mu \frac{du}{dy}`, 'Linear slope = μ')),
      span(12, f('Power-Law (Ostwald)', R`\tau = K\left(\frac{du}{dy}\right)^n`, 'n<1 shear-thinning, n>1 shear-thickening')),
      span(12, f('Bingham Plastic', R`\tau = \tau_0 + \mu_p \frac{du}{dy}`, 'Needs yield stress τ₀ (toothpaste)')),
      span(12, f('Bulk Modulus', R`K = -V\frac{dp}{dV} = \rho\frac{dp}{d\rho}`, 'Incompressible ⇒ K → ∞')),
    ),
    82
  ),
  bento(
    span(4, f('Specific Weight', R`\gamma = \rho g`, 'N/m³')),
    span(4, f('Specific Gravity', R`SG = \frac{\rho}{\rho_{\text{water}}}`, 'ρ_w = 1000 kg/m³')),
    span(4, f('Capillary Rise', R`h = \frac{4\sigma \cos\theta}{\rho g d}`, 'θ < 90° wetting; θ > 90° Hg')),
    span(6, f('Excess Pressure (Droplet)', R`\Delta p = \frac{4\sigma}{d} = \frac{2\sigma}{R}`, '1 liquid-air interface')),
    span(6, f('Excess Pressure (Soap Bubble)', R`\Delta p = \frac{8\sigma}{d} = \frac{4\sigma}{R}`, '2 liquid-air interfaces')),
  ),
  VS(
    { title: 'Liquids (Temperature ↑)', items: ['Cohesive intermolecular forces weaken.', '<b>μ decreases</b> roughly exponentially.', 'Compressibility is very small.'] },
    { title: 'Gases (Temperature ↑)', items: ['Molecular momentum exchange increases.', '<b>μ increases</b> (Sutherland law, ∝ T<sup>1/2</sup>).', 'Highly compressible (Ma > 0.3).'] }
  ),
  trap('Droplet vs soap bubble: a soap bubble has <b>two</b> air-liquid surfaces, so $\\Delta p = 4\\sigma/R$, double that of a liquid droplet ($2\\sigma/R$).'),

  // ── 2. FLUID STATICS ──
  h3('2', 'Fluid Statics, Pressure & Buoyancy', '10 PYQs'),
  C('In a fluid at rest, shear stresses vanish and pressure is isotropic (Pascal’s law). Hydrostatic pressure varies linearly with vertical depth beneath a free surface.'),
  DEF('Centre of Pressure (CP)', R`The point on a submerged surface where the resultant hydrostatic force $F_R$ acts. Because pressure increases with depth, CP always lies <b>below</b> the centroid C ($h^* > \bar{h}$).`),
  SPLIT(
    figWrap('fm_hydrostatic_prism.svg', 'Pressure prism on a submerged vertical wall: centroid C vs centre of pressure CP.'),
    bento(
      span(12, f('Hydrostatic Law', R`p = p_0 + \rho g h`, 'h = vertical depth')),
      span(12, f('Resultant Force on Plane', R`F_R = \rho g \bar{h} A`, 'h̄ = centroid depth')),
      span(12, f('Centre of Pressure', R`h^* = \bar{h} + \frac{I_G \sin^2\theta}{A \bar{h}}`, 'θ = angle to free surface')),
      span(12, f('Buoyant Force', R`F_B = \rho_{\text{fluid}} g V_{\text{sub}}`, 'Acts at centre of buoyancy B')),
    ),
    82
  ),
  bento(
    span(6, f('Metacentric Height', R`GM = BM - BG = \frac{I_{\min}}{V_{\text{sub}}} - BG`, 'I_min about longitudinal axis')),
    span(6, f('Rigid-Body Acceleration', R`\tan\theta = \frac{a_x}{g + a_z}`, 'Free surface slope (a_z ↑ positive)')),
    span(6, f('Forced Vortex (Rotation ω)', R`z = \frac{\omega^2 r^2}{2g}`, 'Paraboloid free surface')),
    span(6, f('Manometer Reading', R`p_A - p_B = (\rho_m - \rho_f) g \Delta h`, 'Differential U-tube')),
  ),
  VS(
    { title: 'Submerged Body Stability', items: ['Controlled by <b>G vs B</b>.', '<b>Stable:</b> B above G.', '<b>Neutral:</b> B coincides with G.', '<b>Unstable:</b> G above B.'] },
    { title: 'Floating Body Stability', items: ['Controlled by <b>M vs G</b>.', '<b>Stable:</b> M above G ($GM > 0$).', '<b>Neutral:</b> M coincides with G ($GM = 0$).', '<b>Unstable:</b> G above M ($GM < 0$).'] }
  ),
  MEM(R`For a vertical rectangular plate of height $h$ with top edge at the free surface: $I_G = bh^3/12$, $A = bh$, $\bar{h} = h/2 \implies h^* = \frac{2}{3}h$. For a vertical circular plate of diameter $d$ touching the free surface: $h^* = \frac{5}{8}d$.`),

  // ── 3. FLUID KINEMATICS ──
  h3('3', 'Fluid Kinematics', '4 PYQs'),
  C('Kinematics describes fluid motion without considering the forces causing it. The Eulerian description fixes a control volume and tracks velocity field $\\vec{V}(x,y,z,t)$.'),
  bento(
    span(6, f('Material Acceleration', R`\vec{a} = \frac{\partial \vec{V}}{\partial t} + (\vec{V}\cdot\nabla)\vec{V}`, 'Local + Convective')),
    span(6, f('Continuity (Incompressible)', R`\nabla \cdot \vec{V} = \frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0`, 'Conservation of mass')),
    span(6, f('Vorticity & Rotation', R`\vec{\zeta} = \nabla \times \vec{V} = 2\vec{\omega}`, 'Irrotational ⇒ ζ = 0')),
    span(6, f('2D Stream Function ψ', R`u = \frac{\partial \psi}{\partial y},\quad v = -\frac{\partial \psi}{\partial x}`, 'Satisfies continuity identically')),
    span(6, f('Velocity Potential φ', R`u = \frac{\partial \phi}{\partial x},\quad v = \frac{\partial \phi}{\partial y}`, 'Exists iff irrotational')),
    span(6, f('Laplace Equation (Ideal)', R`\nabla^2 \phi = 0,\quad \nabla^2 \psi = 0`, 'φ ⊥ ψ at every point')),
  ),
  DEF('Streamline, Pathline & Streakline', R`A <b>streamline</b> is everywhere tangent to the instantaneous velocity ($\frac{dx}{u}=\frac{dy}{v}=\frac{dz}{w}$). A <b>pathline</b> traces one particle over time. A <b>streakline</b> connects all particles that passed a fixed point. In <b>steady flow</b>, all three coincide.`),
  CHK(R`Check orthogonality of equipotential lines and streamlines: $\left(\frac{dy}{dx}\right)_\phi \cdot \left(\frac{dy}{dx}\right)_\psi = \left(-\frac{u}{v}\right)\left(\frac{v}{u}\right) = -1$.`),

  // ── 4. LAMINAR FLOW & PIPE FLOW ──
  h3('4', 'Laminar Flow, Bernoulli & Pipe Flow', '45 PYQs — Highest Weightage'),
  C('This is the single most tested chapter slice in GATE ME (45 of 83 PYQs). Master Euler/Bernoulli validity, pressure gradients in curved flows, fully developed Hagen–Poiseuille pipe flow, and Couette flow between parallel plates.'),
  DEF('Bernoulli Equation & Validity', R`Derived by integrating Euler’s equation along a streamline: $\frac{p}{\rho g} + \frac{V^2}{2g} + z = \text{const}$. Valid strictly for <b>steady, incompressible, inviscid (frictionless)</b> flow along a single streamline (or anywhere in an irrotational flow).`),
  DERIVE('From Euler to Bernoulli (Steady, Inviscid)', [
    [R`$-\frac{1}{\rho}\nabla p - g\nabla z = (\vec{V}\cdot\nabla)\vec{V}$`, 'Steady Euler equation (μ = 0)'],
    [R`$-\frac{1}{\rho}dp - g\,dz = V\,dV$`, 'Dot product along streamline ds'],
    [R`$\frac{p}{\rho} + \frac{V^2}{2} + gz = \text{const}$`, 'Integrate (ρ = const) — energy per unit mass'],
  ]),
  bento(
    span(6, f('Radial Pressure (Curved Flow)', R`\frac{\partial p}{\partial r} = \frac{\rho V^2}{r} > 0`, 'P_outer > P_inner in a bend')),
    span(6, f('Torricelli Exit Velocity', R`V = \sqrt{2gh}`, 'Independent of fluid density ρ')),
    span(6, f('Venturi / Orifice Discharge', R`Q = C_d A_2 \sqrt{\frac{2\Delta p}{\rho(1-\beta^4)}}`, 'β = d/D')),
    span(6, f('Hagen–Poiseuille (Pipe)', R`Q = \frac{\pi D^4 \Delta p}{128 \mu L}`, 'Laminar, Re < 2000')),
    span(6, f('Pipe Velocity Profile', R`u(r) = u_{\max}\!\left(1 - \frac{r^2}{R^2}\right)`, 'u_max = 2 u_avg')),
    span(6, f('Wall Shear Stress (Pipe)', R`\tau_w = \frac{D}{4}\left(-\frac{dp}{dx}\right) = \frac{8\mu V}{D}`, 'Linear τ(r) = τ_w (r/R)')),
    span(6, f('Darcy Friction Factor (Lam.)', R`f = \frac{64}{Re_D}`, 'Re_D = ρVD/μ')),
    span(6, f('Darcy–Weisbach Head Loss', R`h_f = \frac{f L V^2}{2 g D}`, 'Fanning c_f = f / 4')),
    span(6, f('Parallel Plates (Poiseuille)', R`Q/b = \frac{h^3}{12\mu}\left(-\frac{dp}{dx}\right)`, 'u_max = (3/2) u_avg')),
    span(6, f('Couette–Poiseuille Flow', R`u(y) = U\frac{y}{h} + \frac{h^2}{2\mu}\!\left(-\frac{dp}{dx}\right)\frac{y}{h}\!\left(1-\frac{y}{h}\right)`, 'Top plate at speed U')),
  ),
  FIGROW(
    figWrap('fm_pipe_profiles.svg', 'Laminar (parabolic, u_max = 2u_avg) vs Turbulent (1/7th power law, flatter) pipe velocity profiles.')
  ),
  STEPS('How to Solve Fully Developed Pipe Flow Problems', [
    R`Compute Reynolds number $Re_D = \rho V D / \mu$. Confirm laminar ($Re_D < 2000$ or $2300$).`,
    R`Use $Q = \frac{\pi}{4}D^2 V$ and $\Delta p / L = \frac{128\mu Q}{\pi D^4} = \frac{32\mu V}{D^2}$.`,
    R`Remember linear shear stress: $\tau(r) = \tau_w (r/R)$ with $\tau = 0$ at centerline ($r=0$).`,
    R`For hydraulic diameter of non-circular ducts: $D_h = \frac{4A}{P_w}$ (where $P_w$ is wetted perimeter).`,
  ]),
  ask(R`GATE ME 2025/2026 favourites: (1) In a horizontal 90° bend, centrifugal effect makes $P_o > P_i$. (2) Bernoulli <b>cannot</b> be applied across a pump/turbine, hydraulic jump, or boundary layer with viscous loss. (3) Torricelli exit velocity $V=\sqrt{2gh}$ is <b>identical</b> for water and engine oil at the same head $h$ (neglecting losses).`),

  // ── 5. BOUNDARY LAYER THEORY ──
  h3('5', 'Boundary Layer Theory', '20 PYQs'),
  C('At high Reynolds numbers, viscous effects are confined to a thin layer of thickness $\\delta(x)$ near the solid wall. Outside $\\delta$, the flow behaves as inviscid potential flow.'),
  FIGROW(
    figWrap('fm_bl_growth.svg', 'Boundary layer thickness growth over a flat plate: laminar (δ ∝ x¹/²) vs turbulent (δ ∝ x⁴/⁵).'),
    figWrap('fm_bl_velocity.svg', 'Blasius laminar velocity profile showing δ₉₉ at η ≈ 5.0.')
  ),
  bento(
    span(6, f('Displacement Thickness δ*', R`\delta^* = \int_0^\infty \!\left(1 - \frac{u}{U_\infty}\right)dy`, 'Mass-flow deficit')),
    span(6, f('Momentum Thickness θ', R`\theta = \int_0^\infty \frac{u}{U_\infty}\!\left(1 - \frac{u}{U_\infty}\right)dy`, 'Momentum-flux deficit')),
    span(6, f('Shape Factor H', R`H = \frac{\delta^*}{\theta}`, 'Blasius lam: 2.59 · Turb: 1.3–1.4')),
    span(6, f('von Kármán Integral Eq.', R`\frac{\tau_w}{\rho U_\infty^2} = \frac{C_{f,x}}{2} = \frac{d\theta}{dx}`, 'Zero pressure gradient')),
    span(6, f('Blasius δ (Laminar)', R`\frac{\delta}{x} = \frac{5.0}{\sqrt{Re_x}}`, 'δ* = 1.72x/√Re_x')),
    span(6, f('Blasius C_f,x & C_D (Lam.)', R`C_{f,x} = \frac{0.664}{\sqrt{Re_x}},\quad \bar{C}_D = \frac{1.328}{\sqrt{Re_L}}`, 'Average C_D = 2 C_f,L')),
    span(6, f('Turbulent Flat Plate (1/7th)', R`\frac{\delta}{x} = \frac{0.37}{Re_x^{1/5}},\quad \bar{C}_D = \frac{0.074}{Re_L^{1/5}}`, 'Valid 5×10⁵ < Re_L < 10⁷')),
    span(6, f('Thermal BL (Prandtl No.)', R`\frac{\delta}{\delta_t} \approx Pr^{1/3},\quad Nu_x \propto Re_x^{1/2} Pr^{1/3}`, 'If U∞ doubles, Nu₂/Nu₁ = √2')),
  ),
  DEF('Boundary Layer Separation Criterion', R`Separation occurs in an <b>adverse pressure gradient</b> ($dp/dx > 0$, decelerating flow) where the wall velocity gradient vanishes: $\left.\frac{\partial u}{\partial y}\right|_{y=0} = 0$. Downstream of separation, $\left.\frac{\partial u}{\partial y}\right|_{y=0} < 0$ (reverse flow).`),
  VS(
    { title: 'Favourable Gradient (dp/dx < 0)', items: ['Flow accelerates; pressure drops.', 'No inflection point in $u(y)$.', 'Boundary layer stays <b>attached</b>.'] },
    { title: 'Adverse Gradient (dp/dx > 0)', items: ['Flow decelerates; pressure rises.', 'Inflection point appears ($\partial^2 u/\partial y^2 = 0$).', 'Leads to <b>separation</b> and high form drag.'] }
  ),
  T('Exact & Approximate Laminar Flat-Plate Profiles', ['Velocity Profile u/U∞', 'δ/x', 'δ*/δ', 'θ/δ', 'C_D (avg)'], [
    ['Blasius (exact)', '5.0 / √Re_x', '0.344', '0.133', '1.328 / √Re_L'],
    ['Linear (y/δ)', '3.46 / √Re_x', '1/2', '1/6', '1.155 / √Re_L'],
    ['Parabolic 2(y/δ)-(y/δ)²', '5.48 / √Re_x', '1/3', '2/15', '1.462 / √Re_L'],
    ['Cubic (3/2)(y/δ)-(1/2)(y/δ)³', '4.64 / √Re_x', '3/8', '39/280', '1.292 / √Re_L'],
  ]),

  // ── 6. TURBULENT FLOW ──
  h3('6', 'Turbulent Flow & Moody Chart', '2 PYQs'),
  C('Turbulent flow features chaotic, 3D random fluctuations ($u = \\bar{u} + u\'$), enhanced mixing, higher wall shear stress, and a much flatter time-averaged velocity profile than laminar flow.'),
  SPLIT(
    figWrap('fm_moody_sketch.svg', 'Moody chart: Darcy friction factor f vs Re for laminar (64/Re) and turbulent rough/smooth pipes.'),
    bento(
      span(12, f('Reynolds Shear Stress', R`\tau_{\text{turb}} = -\rho \overline{u'v'} = \mu_t \frac{d\bar{u}}{dy}`, 'Added to viscous μ dū/dy')),
      span(12, f('Prandtl Mixing Length', R`\tau_{\text{turb}} = \rho \ell_m^2 \left|\frac{d\bar{u}}{dy}\right| \frac{d\bar{u}}{dy}`, 'ℓ_m = κy near wall (κ ≈ 0.41)')),
      span(12, f('Blasius Smooth Pipe', R`f = \frac{0.316}{Re_D^{1/4}}`, '4000 < Re_D < 10⁵')),
      span(12, f('Rough Pipe (Fully Turb.)', R`\frac{1}{\sqrt{f}} = 2\log_{10}\!\left(\frac{D}{\varepsilon}\right) + 1.14`, 'Independent of Re')),
    ),
    82
  ),
  DIMCHK('Dimensional & Limiting-Case Checks', [
    R`<b>Dimensions:</b> $[\mu] = ML^{-1}T^{-1}$, $[\nu] = L^2T^{-1}$, $[Re] = 1$, $[C_D] = 1$, $[f] = 1$.`,
    R`<b>Limit $Re \to \infty$ (rough pipe):</b> friction factor $f$ becomes constant (horizontal curves on Moody chart), so $h_f \propto V^2$.`,
    R`<b>Limit $L \to 0$ (pipe):</b> $h_f \to 0$ linearly with length $L$.`,
    R`<b>Limit $\theta \to 0$ (horizontal submerged plate):</b> $h^* = \bar{h}$ (CP coincides with centroid C).`,
  ]),
  SOURCE('Standard Reference Note (Fox & McDonald / White)', R`In GATE ME, the <b>Darcy friction factor</b> $f = 4 c_f$ is standard ($f = 64/Re$ laminar). Always verify whether a question gives Darcy $f$ or Fanning $c_f$ before plugging into $h_f = fLV^2/(2gD)$.`),

  // ── 7. WORKED EXAMPLES ──
  h3('7', 'Worked examples', '6 Key GATE ME Archetypes'),
  key('Always check flow regime ($Re$), units (mm → m, kPa → Pa), and sign conventions (accelerating flow ⇒ pressure drops) before substituting into any formula.'),
  ex(1, 'Euler Pressure Gradient in a Steady Velocity Field (NAT)',
    R`A steady 2D inviscid flow ($\rho = 1000\,\text{kg/m}^3$) has $\vec{V} = k(x\hat{i} - y\hat{j})$ with $k = 2\,\text{s}^{-1}$. Neglecting gravity, if $p(0,0) = 100\,\text{kPa}$, find $p(2\,\text{m}, 0)$.`,
    [
      R`Check irrotationality: $\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0 - 0 = 0 \implies$ Bernoulli holds everywhere!`,
      R`Speed squared: $V^2 = k^2(x^2 + y^2)$. At $(0,0)$: $V_1^2 = 0$. At $(2,0)$: $V_2^2 = 4(4) = 16\,\text{m}^2/\text{s}^2$.`,
      R`Apply Bernoulli: $p_2 = p_1 - \frac{1}{2}\rho V_2^2 = 100 - \frac{1}{2}(1000)(16)\times 10^{-3} = 100 - 8 = 92\,\text{kPa}$.`,
    ],
    R`Notice the sign: accelerating flow ($V_2 > V_1$) causes pressure to <b>drop</b>.`
  ),
  ex(2, 'Submerged Vertical Rectangular Gate (NAT)',
    R`A vertical rectangular gate $2\,\text{m}$ wide and $3\,\text{m}$ high has its top edge at the water free surface ($\rho = 1000\,\text{kg/m}^3$, $g = 9.81\,\text{m/s}^2$). Find the resultant force $F_R$ and depth of CP $h^*$.`,
    [
      R`Area $A = 2\times 3 = 6\,\text{m}^2$. Centroid depth $\bar{h} = 3/2 = 1.5\,\text{m}$.`,
      R`$F_R = \rho g \bar{h} A = 1000 \times 9.81 \times 1.5 \times 6 = 88.29\,\text{kN}$.`,
      R`$h^* = \bar{h} + \frac{I_G}{A\bar{h}} = 1.5 + \frac{2\times 3^3/12}{6\times 1.5} = 1.5 + 0.5 = 2.0\,\text{m}$ (equals $\frac{2}{3}h$).`,
    ],
    R`For any vertical rectangle starting at the free surface, shortcut $h^* = \frac{2}{3}h$.`
  ),
  ex(3, 'Hagen–Poiseuille Pipe Flow (NAT)',
    R`Oil ($\mu = 0.1\,\text{Pa}\cdot\text{s}$, $\rho = 900\,\text{kg/m}^3$) flows steadily through a $50\,\text{mm}$ diameter horizontal pipe at $V_{\text{avg}} = 1.0\,\text{m/s}$. Find the pressure drop per unit length $\Delta p / L$ and wall shear stress $\tau_w$.`,
    [
      R`Check laminar: $Re_D = \frac{900\times 1.0\times 0.05}{0.1} = 450 < 2000 \implies$ laminar.`,
      R`$\frac{\Delta p}{L} = \frac{32\mu V}{D^2} = \frac{32(0.1)(1.0)}{(0.05)^2} = \frac{3.2}{0.0025} = 1280\,\text{Pa/m}$.`,
      R`$\tau_w = \frac{D}{4}\frac{\Delta p}{L} = \frac{0.05}{4}(1280) = 16\,\text{Pa}$ (check: $8\mu V/D = 16\,\text{Pa}$).`,
    ],
    R`Always verify $Re_D < 2000$ before using Hagen–Poiseuille.`
  ),
  ex(4, 'Laminar Flat Plate Boundary Layer & Nusselt Scaling (MCQ)',
    R`Air flows over a flat plate at freestream velocity $U_\infty$ with laminar Nusselt number $Nu_1$. If $U_\infty$ is doubled, find $Nu_2/Nu_1$ and the ratio of drag forces $F_{D2}/F_{D1}$.`,
    [
      R`For laminar flat-plate flow, $Nu_L \propto Re_L^{1/2} Pr^{1/3} \propto U_\infty^{1/2}$.`,
      R`Doubling $U_\infty$ gives $Nu_2/Nu_1 = \sqrt{2} \approx 1.414$.`,
      R`Drag force $F_D = \bar{C}_D \frac{1}{2}\rho U_\infty^2 A \propto (U_\infty^{-1/2}) U_\infty^2 = U_\infty^{3/2}$, so $F_{D2}/F_{D1} = 2^{3/2} = 2\sqrt{2}$.`,
    ],
    R`Classic trap: forgetting that $\bar{C}_D$ itself scales as $Re_L^{-1/2}$ when finding $F_D$.`
  ),
  ex(5, 'Curved Tube Bend Pressure Difference (MCQ)',
    R`Steady incompressible laminar flow passes through a $90^\circ$ horizontal tube bend. Pressure taps $P_i$ and $P_o$ are placed at the inner and outer walls in the horizontal diametric plane. Compare $P_o$ and $P_i$.`,
    [
      R`From Euler’s equation normal to streamlines: $\frac{\partial p}{\partial r} = \frac{\rho V^2}{r} > 0$.`,
      R`Moving radially outward from inner wall ($r_i$) to outer wall ($r_o$), pressure must increase to provide centripetal force.`,
      R`Therefore, $P_o > P_i$.`,
    ],
    R`Same physics drives secondary Dean vortices in curved pipes.`
  ),
  ex(6, 'Turbulent Head Loss in a Smooth Pipe (NAT)',
    R`Water flows through a smooth pipe ($D = 0.1\,\text{m}$, $L = 100\,\text{m}$) at $Re_D = 10^4$ and $V = 0.1\,\text{m/s}$. Using Blasius smooth-pipe formula, estimate $h_f$ ($g = 9.81\,\text{m/s}^2$).`,
    [
      R`Blasius Darcy friction factor: $f = \frac{0.316}{Re_D^{1/4}} = \frac{0.316}{(10^4)^{0.25}} = \frac{0.316}{10} = 0.0316$.`,
      R`Head loss: $h_f = \frac{fLV^2}{2gD} = \frac{0.0316\times 100\times 0.01}{2\times 9.81\times 0.1} = \frac{0.0316}{1.962} \approx 0.0161\,\text{m}$.`,
    ],
    R`Double-check exponent: $(10^4)^{1/4} = 10$ makes Blasius mental math instant.`
  ),

  // ── 8. CHECKLIST ──
  h3('8', 'Last-Minute Exam Checklist', 'Quick Scan'),
  PTS('Before Walking Into the Exam Hall', [
    R`<b>Viscosity:</b> Liquids $\mu \downarrow$ with $T$; gases $\mu \uparrow$ with $T$. Soap bubble $\Delta p = 4\sigma/R$, droplet $2\sigma/R$.`,
    R`<b>Statics:</b> $h^* = \bar{h} + I_G\sin^2\theta/(A\bar{h})$ always below C. Floating stability needs $M$ above $G$ ($GM > 0$).`,
    R`<b>Kinematics:</b> $\psi$ exists for any 2D incompressible flow; $\phi$ exists only for irrotational flow. Steady ⇒ streamlines = pathlines = streaklines.`,
    R`<b>Laminar Pipe:</b> $u_{\max} = 2u_{\text{avg}}$, $f = 64/Re_D$, $\tau_w = 8\mu V/D$, $\Delta p/L = 32\mu V/D^2$.`,
    R`<b>Bernoulli:</b> Steady + incompressible + inviscid + along a streamline. Never apply across pumps, turbines, or hydraulic jumps.`,
    R`<b>Boundary Layer:</b> Blasius $\delta/x = 5/\sqrt{Re_x}$, $C_{f,x} = 0.664/\sqrt{Re_x}$, $\bar{C}_D = 1.328/\sqrt{Re_L}$. Separation needs $dp/dx > 0$ and $(\partial u/\partial y)_0 = 0$.`,
    R`<b>Turbulent Pipe:</b> Darcy $f = 4c_f$. Smooth pipe: $f = 0.316/Re_D^{1/4}$. Fully rough: $f$ independent of $Re_D$.`,
  ]),
  `{{CTA}}`,
].join('\n')
