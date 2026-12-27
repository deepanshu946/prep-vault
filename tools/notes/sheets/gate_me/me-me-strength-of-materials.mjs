import { bento, span, F, C, T, box, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, GALLERY, DIMCHK, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
import { conceptMap, stressStrainFig, mohrCircleFig, sfdBmdFig, bendingShearFig, columnModesFig } from './figs/me-me-strength-of-materials.mjs'

const ex = (title, stem, ans) => `<div class="ex"><div class="eh">${title}</div><p>${stem}</p><p class="ans"><b>Solution:</b> ${ans}</p></div>`
const key = (label, body) => box('key', label, `<p>${body}</p>`)
const trap = (body) => box('trap', 'Common Trap', `<p>${body}</p>`)

export const meta = {
  lede: 'Complete GATE ME Strength of Materials cheatsheet covering stress–strain, Mohr’s circle, SFD/BMD, bending & shear stresses, deflection, strain energy, springs, thin cylinders, and columns.',
  refs: ['Timoshenko & Gere — Mechanics of Materials', 'Beer & Johnston — Mechanics of Materials', 'R.K. Bansal — Strength of Materials'],
  scope: 'Simple stress & strain, complex stresses, moment of inertia, SFD & BMD, pure bending, stresses in beams, deflection of beams, strain energy method, springs, thin cylinders, columns & struts.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['Weightage', '219 PYQs (2010–2026) — one of the highest-yield GATE ME subjects'],
  ['Top Subtopics', 'Simple stress & strain (66), SFD/BMD (43), Springs (27), Moment of inertia (15), Strain energy & Thin cylinders (14 each)'],
  ['Question Mix', 'MCQ: 143 · NAT: 70 · MSQ: 6'],
])}
${MAP('Strength of Materials Concept Map', conceptMap, 'Dependency flow from axial elasticity and stress transformation to beams, energy methods, springs, pressure vessels, and buckling.')}

${h3(1, 'Simple Stress &amp; Strain')}
${C('Axial members obey Hooke’s law in the linear elastic region; isotropic materials need only two independent elastic constants among E, G, K, and ν.')}
${MAP('Mild Steel Stress–Strain Curve', stressStrainFig, 'Key landmarks: proportional limit (A), upper/lower yield (B, C), ultimate tensile strength (D), and fracture (E).')}
${bento(
  span(6, F('Axial Deformation', '$\\delta = \\dfrac{PL}{AE}$', 'Prismatic bar; for taper bar $\\delta = \\frac{4PL}{\\pi E d_1 d_2}$')),
  span(6, F('Thermal Stress (Restrained)', '$\\sigma_{\\text{th}} = E\\alpha \\Delta T$', 'Compressive if heating is prevented')),
  span(6, F('Elastic Constants (E–G–ν)', '$E = 2G(1 + \\nu)$', 'Valid for isotropic, homogeneous solids')),
  span(6, F('Elastic Constants (E–K–ν)', '$E = 3K(1 - 2\\nu)$', 'And $E = \\dfrac{9KG}{3K + G}$')),
  span(6, F('3D Generalized Hooke’s Law', '$\\varepsilon_{zz} = \\dfrac{1}{E}\\left[\\sigma_z - \\nu(\\sigma_x + \\sigma_y)\\right]$', 'Plane stress: set $\\sigma_z = 0$')),
  span(6, F('Volumetric Strain', '$\\varepsilon_v = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\dfrac{\\sigma_x+\\sigma_y+\\sigma_z}{E}(1-2\\nu)$', 'For incompressible material $\\nu = 0.5$')),
)}
${trap('For a composite bar in parallel, compatibility requires equal strain ($\\varepsilon_1 = \\varepsilon_2$), whereas equilibrium gives $P = P_1 + P_2$. In series, force is equal and $\\delta = \\delta_1 + \\delta_2$.')}

${h3(2, 'Complex Stresses, Mohr’s Circle &amp; Yield Criteria')}
${C('Principal planes carry zero shear stress. Mohr’s circle maps normal stress (σ) on the x-axis and shear stress (τ) on the y-axis with angles doubled ($2\\theta$).')}
${MAP('Mohr’s Circle for 2D Plane Stress', mohrCircleFig, 'Center $C(\\sigma_{\\text{avg}}, 0)$ and radius $R = \\tau_{\\max}$. Principal stresses sit on the horizontal intercepts.')}
${bento(
  span(6, F('Principal Stresses', '$\\sigma_{1,2} = \\dfrac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\dfrac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$', 'In-plane $\\tau_{\\max} = \\dfrac{\\sigma_1 - \\sigma_2}{2} = R$')),
  span(6, F('Principal Plane Angle', '$\\tan 2\\theta_p = \\dfrac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}$', 'Two orthogonal planes separated by $90^\\circ$')),
  span(6, F('von Mises Criterion (Distortion)', '$\\sigma_1^2 - \\sigma_1\\sigma_2 + \\sigma_2^2 = S_{yt}^2$', 'Pure shear yield: $S_{sy} = \\dfrac{S_{yt}}{\\sqrt{3}} \\approx 0.577 S_{yt}$')),
  span(6, F('Tresca Criterion (Max Shear)', '$|\\sigma_1 - \\sigma_2|_{\\max} = S_{yt}$', 'Pure shear yield: $S_{sy} = 0.5 S_{yt}$')),
)}
${key('Hydrostatic Stress State', 'When $\\sigma_x = \\sigma_y = -P$ and $\\tau_{xy} = 0$, Mohr’s circle collapses to a single point at $(-P, 0)$ with zero radius ($\\tau_{\\max} = 0$).')}

${h3(3, 'Area Moment of Inertia')}
${C('Second moment of area $I = \\int y^2\\,dA$ governs bending stiffness ($EI$), while polar moment $J = I_x + I_y$ governs torsional stiffness ($GJ$).')}
${bento(
  span(6, F('Parallel Axis Theorem', '$I_{AA} = I_{GG} + Ad^2$', '$d$ is distance from centroidal axis')),
  span(6, F('Rectangle ($b \\times d$)', '$I_{xx} = \\dfrac{bd^3}{12},\\quad Z = \\dfrac{bd^2}{6}$', 'Base axis: $I_{\\text{base}} = \\dfrac{bd^3}{3}$')),
  span(6, F('Circle (dia $d$)', '$I = \\dfrac{\\pi d^4}{64},\\quad J = \\dfrac{\\pi d^4}{32}$', 'Section modulus $Z = \\dfrac{\\pi d^3}{32}$')),
  span(6, F('Triangle ($b \\times h$)', '$I_{GG} = \\dfrac{bh^3}{36}$', 'Base axis: $I_{\\text{base}} = \\dfrac{bh^3}{12}$')),
)}

${h3(4, 'Shear Force &amp; Bending Moment (SFD / BMD)')}
${C('Moving left to right, the differential relations link distributed load $w$, shear force $V$, and bending moment $M$. Maximum bending moment occurs where $V = 0$ (or changes sign).')}
${MAP('Simply Supported Beam — Point Load at Mid-Span', sfdBmdFig, 'Constant shear jumps by $P$ at mid-span; bending moment is linear and peaks at $M_{\\max} = PL/4$.')}
${bento(
  span(6, F('Differential Relations', '$\\dfrac{dV}{dx} = -w,\\quad \\dfrac{dM}{dx} = V$', 'Point load $\\Rightarrow$ jump in SFD; couple $\\Rightarrow$ jump in BMD')),
  span(6, F('SS Beam + UDL $w$', '$V_{\\max} = \\dfrac{wL}{2},\\quad M_{\\max} = \\dfrac{wL^2}{8}$', 'Mid-span zero shear, parabolic BMD')),
  span(6, F('Cantilever + End Load $P$', '$V = P,\\quad M_{\\max} = PL$', 'Maximum at the fixed support')),
  span(6, F('Cantilever + UDL $w$', '$V_{\\max} = wL,\\quad M_{\\max} = \\dfrac{wL^2}{2}$', 'Parabolic BMD, zero at free end')),
)}

${h3(5, 'Pure Bending &amp; Shear Stresses in Beams')}
${C('In pure bending ($V=0$, constant $M$), plane sections remain plane, producing a linear bending stress profile across the depth and a parabolic shear stress profile when $V \\neq 0$.')}
${MAP('Bending & Shear Stress Profiles (Rectangular Section)', bendingShearFig, 'Bending stress is zero at the neutral axis (NA) and max at outer fibers; shear stress peaks at the NA.')}
${bento(
  span(6, F('Flexure Formula', '$\\dfrac{M}{I} = \\dfrac{\\sigma}{y} = \\dfrac{E}{R}$', 'Max bending stress: $\\sigma_{\\max} = \\dfrac{M}{Z}$')),
  span(6, F('Transverse Shear Stress', '$\\tau = \\dfrac{VQ}{Ib}$', '$Q = A\\bar{y}$ is first moment of area beyond $y$')),
  span(6, F('Max Shear (Rectangle)', '$\\tau_{\\max} = \\dfrac{3}{2}\\tau_{\\text{avg}} = \\dfrac{3V}{2bd}$', 'Occurs at the neutral axis')),
  span(6, F('Max Shear (Solid Circle)', '$\\tau_{\\max} = \\dfrac{4}{3}\\tau_{\\text{avg}} = \\dfrac{4V}{3A}$', 'Occurs along the horizontal diameter')),
)}

${h3(6, 'Deflection of Beams &amp; Strain Energy Method')}
${C('The elastic curve equation $EI y\'\' = M(x)$ yields exact slopes and deflections. Castigliano’s theorem gives deflection at any point as $\\delta = \\partial U / \\partial P$.')}
${bento(
  span(6, F('Cantilever — End Load $P$', '$\\theta = \\dfrac{PL^2}{2EI},\\quad \\delta = \\dfrac{PL^3}{3EI}$', 'Stiffness $k = \\dfrac{3EI}{L^3}$')),
  span(6, F('SS Beam — Center Load $P$', '$\\theta = \\dfrac{PL^2}{16EI},\\quad \\delta = \\dfrac{PL^3}{48EI}$', 'Stiffness $k = \\dfrac{48EI}{L^3}$')),
  span(6, F('SS Beam — UDL $w$', '$\\theta = \\dfrac{wL^3}{24EI},\\quad \\delta = \\dfrac{5wL^4}{384EI}$', 'Cantilever UDL: $\\delta = \\dfrac{wL^4}{8EI}$')),
  span(6, F('Strain Energy Density', '$u = \\dfrac{\\sigma^2}{2E} = \\dfrac{1}{2}\\sigma\\varepsilon$', 'Area under elastic stress–strain curve')),
  span(6, F('Bending &amp; Torsional Energy', '$U_b = \\int \\dfrac{M^2\\,dx}{2EI},\\quad U_t = \\int \\dfrac{T^2\\,dx}{2GJ}$', 'Axial: $U_a = \\dfrac{P^2L}{2AE}$')),
  span(6, F('Impact Factor', '$\\sigma_{\\text{imp}} = \\sigma_{\\text{st}}\\left(1 + \\sqrt{1 + \\dfrac{2h}{\\delta_{\\text{st}}}}\\right)$', 'Sudden load ($h=0$): $\\sigma_{\\text{imp}} = 2\\sigma_{\\text{st}}$')),
)}

${h3(7, 'Springs, Thin Cylinders &amp; Columns')}
${C('Closely coiled helical springs carry primarily torsion in the wire. Thin cylinders satisfy $d/t > 20$ so hoop stress is uniform through the thickness.')}
${bento(
  span(6, F('Helical Spring Deflection', '$\\delta = \\dfrac{8WD^3n}{Gd^4}$', 'Stiffness $k = \\dfrac{Gd^4}{8D^3n}$')),
  span(6, F('Spring Shear Stress (Wahl)', '$\\tau_{\\max} = K_w \\dfrac{8WD}{\\pi d^3}$', '$K_w = \\dfrac{4C-1}{4C-4} + \\dfrac{0.615}{C}$, $C = D/d$')),
  span(6, F('Thin Cylinder Stresses', '$\\sigma_h = \\dfrac{pd}{2t},\\quad \\sigma_l = \\dfrac{pd}{4t}$', 'Abs. max shear: $\\tau_{\\max} = \\dfrac{\\sigma_h}{2} = \\dfrac{pd}{4t}$')),
  span(6, F('Thin Sphere Stress', '$\\sigma_h = \\sigma_l = \\dfrac{pd}{4t}$', 'In-plane $\\tau_{\\max} = 0$, out-of-plane $pd/8t$')),
  span(12, F('Euler Critical Buckling Load', '$P_{cr} = \\dfrac{\\pi^2 EI}{L_e^2},\\quad \\sigma_{cr} = \\dfrac{\\pi^2 E}{\\lambda^2}$', 'Slenderness ratio $\\lambda = L_e / k_{\\min}$ where $k_{\\min} = \\sqrt{I_{\\min}/A}$')),
)}
${MAP('Euler Buckling Modes & Effective Length (L_e)', columnModesFig, 'Fixed–fixed carries 4× the buckling load of pinned–pinned and 16× that of fixed–free.')}
${VS(
  { title: 'Springs in Series', items: ['Equal force: $W_1 = W_2$', '$\\delta = \\delta_1 + \\delta_2$', '$\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$'] },
  { title: 'Springs in Parallel', items: ['Equal deflection: $\\delta_1 = \\delta_2$', '$W = W_1 + W_2$', '$k_{\\text{eq}} = k_1 + k_2$'] },
)}

${h3(8, 'Worked examples')}
${ex('1. Plane Stress Thick-Direction Strain', 'A plate under plane stress has $\\sigma_x = 120\\text{ MPa}$, $\\sigma_y = 80\\text{ MPa}$, $\\sigma_z = 0$, $E = 200\\text{ GPa}$, $\\nu = 0.27$. Find $\\varepsilon_{zz}$.', '$\\varepsilon_{zz} = -\\frac{\\nu}{E}(\\sigma_x + \\sigma_y) = -\\frac{0.27}{200\\times 10^3}(200) = -2.7\\times 10^{-4} = -0.27\\times 10^{-3}$.')}
${ex('2. von Mises Yield in Pure Shear', 'A metal yields in uniaxial tension at $S_{yt} = 200\\text{ MPa}$. Find yield stress in pure shear $S_{sy}$ by von Mises criterion.', '$S_{sy} = \\frac{S_{yt}}{\\sqrt{3}} = \\frac{200}{1.732} \\approx 115.5\\text{ MPa}$. (Tresca would give $100\\text{ MPa}$.)')}
${ex('3. Cantilever + Spring Natural Frequency', 'A cantilever beam of stiffness $k_b = 3EI/L^3$ is connected in parallel with a spring of stiffness $K$ supporting mass $m$. Find $\\omega_n$.', 'Stiffnesses add in parallel: $k_{\\text{eq}} = K + \\frac{3EI}{L^3}$, so $\\omega_n = \\sqrt{\\frac{K + 3EI/L^3}{m}}$.')}
${ex('4. Thin Cylinder Max Shear Stress', 'A thin cylindrical vessel ($d = 1\\text{ m}$, $t = 10\\text{ mm}$) holds pressure $p = 2\\text{ MPa}$. Find absolute max shear stress.', '$\\sigma_h = \\frac{pd}{2t} = 100\\text{ MPa}$, $\\sigma_l = 50\\text{ MPa}$, $\\sigma_r \\approx 0$. Absolute max shear $\\tau_{\\max} = \\frac{\\sigma_h - 0}{2} = 50\\text{ MPa}$.')}
${ex('5. Euler Buckling Comparison', 'Two identical columns have the same $E, I, L$. One is pinned–pinned and the other is fixed–fixed. What is the ratio $P_{cr,\\text{FF}} / P_{cr,\\text{PP}}$?', '$P_{cr} \\propto 1/L_e^2$. Since $L_{e,\\text{FF}} = L/2$ and $L_{e,\\text{PP}} = L$, ratio $= (1/(1/2))^2 = 4$.')}

${h3(9, 'Last-minute checklist')}
${PTS('GATE ME Exam-Day Check', [
  'Always check units: GPa to MPa ($\times 10^3$), mm vs m, N·mm vs N·m.',
  'Plane stress means $\\sigma_z = 0$ (NOT $\\varepsilon_z = 0$); plane strain means $\\varepsilon_z = 0$ (NOT $\\sigma_z = 0$).',
  'Mohr’s circle: remember angles double ($2\\theta$) and absolute max shear in 3D uses $\\sigma_{\\max} - \\sigma_{\\min}$ including $\\sigma_3 = 0$.',
  'For thin cylinders, in-plane $\\tau_{\\max} = pd/8t$, whereas absolute (3D) $\\tau_{\\max} = pd/4t$.',
  'Check end conditions for Euler buckling ($L_e = L, 2L, L/\\sqrt{2}, L/2$) before computing $\\lambda$.',
  'Verify springs are in series vs parallel by checking whether they share the same force or the same deflection.',
])}
{{CTA}}`
