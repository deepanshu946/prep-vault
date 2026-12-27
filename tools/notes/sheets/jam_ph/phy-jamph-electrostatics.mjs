import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics electrostatics sheet: Coulomb & Gauss laws, Poisson/Laplace & uniqueness, method of images, multipole expansion, conductors, linear dielectrics, boundary conditions, and electrostatic energy.',
  refs: ['D. J. Griffiths, Introduction to Electrodynamics (Ch. 2–4)', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Coulomb & Gauss law, conductors & capacitors, potential/Poisson/Laplace, uniqueness theorem, method of images, multipole expansion, dielectrics (P/D/E, bound charges, boundary conditions), electrostatic energy',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '32 (2016–2026)'],
  ['Mix', '16 MCQ · 6 MSQ · 10 NAT'],
  ['Focus', 'Gauss · Laplace · Dielectrics'],
  ['Traps', 'Bound σb · E‖ vs D⊥ · Path Independence'],
])}
${MAP(
  'Electrostatics Concept Map',
  `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="elstat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="10" y="50" width="110" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="65" y="70" text-anchor="middle" font-weight="700" fill="#1e3a8a">Charge ρ, σ, λ</text>
    <text x="65" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Free + Bound</text>

    <line x1="120" y1="62" x2="165" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>
    <line x1="120" y1="84" x2="165" y2="108" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>

    <rect x="170" y="14" width="135" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="237" y="34" text-anchor="middle" font-weight="700" fill="#14532d">Gauss &amp; Coulomb</text>
    <text x="237" y="50" text-anchor="middle" font-size="9.5" fill="#475569">∇·E = ρ/ε₀, ∇×E = 0</text>

    <rect x="170" y="86" width="135" height="46" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="237" y="106" text-anchor="middle" font-weight="700" fill="#713f12">Dielectrics (P, D)</text>
    <text x="237" y="122" text-anchor="middle" font-size="9.5" fill="#475569">D = ε₀E + P = εE</text>

    <line x1="305" y1="37" x2="352" y2="37" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>
    <line x1="305" y1="109" x2="352" y2="109" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>

    <rect x="357" y="14" width="145" height="46" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
    <text x="429" y="34" text-anchor="middle" font-weight="700" fill="#831843">Potential V &amp; PDEs</text>
    <text x="429" y="50" text-anchor="middle" font-size="9.5" fill="#475569">∇²V = −ρ/ε₀ · Images</text>

    <rect x="357" y="86" width="145" height="46" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="429" y="106" text-anchor="middle" font-weight="700" fill="#4c1d95">Boundary Cond.</text>
    <text x="429" y="122" text-anchor="middle" font-size="9.5" fill="#475569">ΔD⊥ = σf , ΔE‖ = 0</text>

    <line x1="502" y1="37" x2="545" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>
    <line x1="502" y1="109" x2="545" y2="84" stroke="#475569" stroke-width="1.4" marker-end="url(#elstat-arr)"/>

    <rect x="550" y="50" width="120" height="46" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
    <text x="610" y="70" text-anchor="middle" font-weight="700" fill="#164e63">Energy &amp; Force</text>
    <text x="610" y="86" text-anchor="middle" font-size="9.5" fill="#475569">u = ½ E·D , F = −∇U</text>
  </svg>`,
  'Core electrostatic workflow: start from charge symmetry (Gauss) or boundary values (Laplace/Images), handle media via D and P, and extract energy/forces.'
)}

<h3 data-sec="Coulomb & Gauss Law">1. Coulomb's Law, Gauss's Law &amp; Conductors</h3>
${C('Electrostatics rests on two Maxwell equations in static conditions: <b>divergence</b> gives the sources of $\\mathbf{E}$ (Gauss law), and <b>curl = 0</b> guarantees $\\mathbf{E}$ is conservative so $\\mathbf{E} = -\\nabla V$ exists globally.')}
${bento(
  span(6, F('Coulomb Law (Continuous)', '$\\mathbf{E}(\\mathbf{r}) = \\dfrac{1}{4\\pi\\varepsilon_0}\\int \\dfrac{\\rho(\\mathbf{r}\')}{\\mathcal{r}^2}\\,\\hat{\\mathcal{r}}\\,d\\tau\'$', '$\\boldsymbol{\\mathcal{r}} = \\mathbf{r}-\\mathbf{r}\'$')),
  span(6, F('Gauss Law (Diff. &amp; Int.)', '$\\nabla\\cdot\\mathbf{E} = \\dfrac{\\rho}{\\varepsilon_0},\\quad \\oint \\mathbf{E}\\cdot d\\mathbf{a} = \\dfrac{Q_{\\text{enc}}}{\\varepsilon_0}$', 'always true; useful with symmetry')),
  span(6, F('Curl-free Condition', '$\\nabla\\times\\mathbf{E} = 0 \\implies \\oint_C \\mathbf{E}\\cdot d\\mathbf{l} = 0$', 'path-independent line integral')),
  span(6, F('Electrostatic Potential', '$V(\\mathbf{b}) - V(\\mathbf{a}) = -\\int_{\\mathbf{a}}^{\\mathbf{b}} \\mathbf{E}\\cdot d\\mathbf{l}$', 'zero at $\\infty$ for localized $\\rho$')),
)}
${T(
  ['Symmetric Charge Distribution', 'Gaussian Surface', 'Electric Field $E(r)$', 'Key Note'],
  [
    ['Infinite line charge ($\\lambda$)', 'Coaxial cylinder', '$\\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$', 'Decays as $1/r$'],
    ['Infinite plane sheet ($\\sigma$)', 'Pillbox straddling sheet', '$\\dfrac{\\sigma}{2\\varepsilon_0}$', 'Uniform; jump $\\Delta E_\\perp = \\sigma/\\varepsilon_0$'],
    ['Spherical shell ($R$, total $Q$)', 'Concentric sphere', '$0$ ($r<R$), $\\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ ($r>R$)', 'Shell theorem'],
    ['Uniform solid sphere ($R$, $\\rho$)', 'Concentric sphere', '$\\dfrac{\\rho r}{3\\varepsilon_0}$ ($r<R$), $\\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ ($r>R$)', 'Peak at $r = R$'],
  ]
)}
${key('For a charge $q$ placed at a symmetry center of a polyhedron with $N$ identical faces (e.g., cube: $N=6$), flux through each face is $\\frac{q}{N\\varepsilon_0}$. For a charge at the <b>center of the base</b> of a square pyramid, imagine a second inverted pyramid beneath it to enclose $q$ by 8 identical slanted faces: flux through each slanted face is $\\frac{q}{8\\varepsilon_0}$.')}
${MAP(
  'Electric Field E(r) of Concentric Metal Sphere & Shell',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="elstat-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Schematic left -->
    <circle cx="115" cy="78" r="52" fill="none" stroke="#1e40af" stroke-width="4"/>
    <circle cx="115" cy="78" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="115" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">+Q</text>
    <text x="115" y="38" text-anchor="middle" font-size="9.5" fill="#1e40af">Shell: +Q (2a)</text>
    <text x="115" y="144" text-anchor="middle" font-size="10" fill="#475569">Inner a, Outer 2a</text>

    <!-- Plot right -->
    <line x1="250" y1="128" x2="640" y2="128" stroke="#334155" stroke-width="1.5" marker-end="url(#elstat-ax)"/>
    <line x1="250" y1="128" x2="250" y2="16" stroke="#334155" stroke-width="1.5" marker-end="url(#elstat-ax)"/>
    <text x="646" y="132" font-size="11" font-weight="700" fill="#334155">r</text>
    <text x="236" y="20" font-size="11" font-weight="700" fill="#334155">E</text>

    <!-- Ticks -->
    <line x1="340" y1="128" x2="340" y2="24" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <line x1="430" y1="128" x2="430" y2="24" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <text x="340" y="142" text-anchor="middle" font-size="10" fill="#475569">a</text>
    <text x="430" y="142" text-anchor="middle" font-size="10" fill="#475569">2a</text>
    <text x="520" y="142" text-anchor="middle" font-size="10" fill="#475569">3a</text>

    <!-- E = 0 inside conductor -->
    <line x1="250" y1="128" x2="340" y2="128" stroke="#dc2626" stroke-width="2.5"/>
    <!-- Jump at a: Q / (4pi e0 a^2) -> y=56 -->
    <line x1="340" y1="128" x2="340" y2="66" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
    <path d="M 340 66 Q 380 96 430 112" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <!-- Jump at 2a: Q -> 2Q, so E doubles at 2a -->
    <line x1="430" y1="112" x2="430" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
    <path d="M 430 96 Q 510 118 620 123" fill="none" stroke="#dc2626" stroke-width="2.5"/>

    <text x="346" y="60" font-size="9.5" fill="#991b1b">kQ/a²</text>
    <text x="436" y="92" font-size="9.5" fill="#991b1b">2kQ/(2a)² = kQ/2a²</text>
    <text x="295" y="118" text-anchor="middle" font-size="9.5" fill="#991b1b">E = 0</text>
  </svg>`,
  'JAM PH 2025 archetype: inner sphere (a, +Q) inside concentric shell (2a, +Q). Field vanishes for r < a, drops as kQ/r² for a < r < 2a, and jumps upward at r = 2a to 2kQ/r².'
)}
${trap('<b>Conductor properties in electrostatics:</b> (1) $\\mathbf{E}=0$ and $\\rho=0$ inside bulk. (2) Entire conductor is an equipotential. (3) Surface field is strictly normal: $\\mathbf{E} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}$. (4) Electrostatic pressure outward: $P = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$. (5) Earthing sets $V = 0$, <i>not</i> $Q = 0$!')}

<h3 data-sec="Poisson, Laplace & Uniqueness">2. Poisson &amp; Laplace Equations, Uniqueness Theorem</h3>
${C('Combining $\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0$ with $\\mathbf{E} = -\\nabla V$ gives <b>Poisson\'s equation</b>. In charge-free regions ($\\rho = 0$), it reduces to <b>Laplace\'s equation</b>, whose solutions (harmonic functions) have no local maxima or minima—extremes always occur on the boundary.')}
${bento(
  span(6, F('Poisson Equation', '$\\nabla^2 V = -\\dfrac{\\rho}{\\varepsilon_0}$', '1D: $\\frac{d^2 V}{dx^2} = -\\frac{\\rho(x)}{\\varepsilon_0}$')),
  span(6, F('Laplace Equation', '$\\nabla^2 V = 0$', 'mean value property; no local extrema')),
  span(6, F('Spherical Symmetry ($\\nabla^2 V = 0$)', '$V(r) = A + \\dfrac{B}{r}$', '2 constants set by inner/outer BCs')),
  span(6, F('Cylindrical Symmetry ($\\nabla^2 V = 0$)', '$V(s) = A + B\\ln s$', 'infinite coax / cylinder')),
)}
${DEF('Uniqueness Theorems (Griffiths)', '<b>First Uniqueness Theorem:</b> The solution $V$ to Poisson\'s equation inside a volume $\\mathcal{V}$ is uniquely determined if $V$ is specified on the boundary surface $\\mathcal{S}$.<br><b>Second Uniqueness Theorem:</b> In a volume $\\mathcal{V}$ containing conductors surrounded by an outer boundary $\\mathcal{S}$, the electric field $\\mathbf{E}$ is uniquely determined if the <i>total charge</i> on each conductor and the charge density $\\rho$ in the region between them are specified.')}
${VS(
  'Dirichlet vs Neumann BCs',
  '<b>Dirichlet BC</b><br>Specifies $V$ on $\\mathcal{S}$.<br>Unique $V$ everywhere inside $\\mathcal{V}$.',
  '<b>Neumann BC</b><br>Specifies $\\partial V/\\partial n$ on $\\mathcal{S}$.<br>Unique $\\mathbf{E}$ ($V$ unique up to a constant).'
)}

<h3 data-sec="Method of Images">3. Method of Images (Plane &amp; Sphere)</h3>
${C('Supported by the First Uniqueness Theorem, the method of images replaces induced surface charges on a grounded conductor with fictitious <b>image charges</b> placed <i>outside</i> the physical region of interest so that the boundary condition $V = 0$ is satisfied exactly.')}
${MAP(
  'Method of Images: Grounded Plane & Grounded Sphere',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <!-- Left: Grounded Plane -->
    <rect x="170" y="18" width="10" height="118" fill="#64748b"/>
    <text x="175" y="148" text-anchor="middle" font-size="10" fill="#334155">Grounded Plane (V = 0)</text>
    <!-- Real charge -->
    <circle cx="255" cy="76" r="10" fill="#dc2626"/>
    <text x="255" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">+q</text>
    <line x1="180" y1="76" x2="245" y2="76" stroke="#475569" stroke-dasharray="3,2"/>
    <text x="212" y="69" text-anchor="middle" font-size="9.5" fill="#334155">d</text>
    <!-- Image charge -->
    <circle cx="95" cy="76" r="10" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2"/>
    <text x="95" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">−q</text>
    <line x1="105" y1="76" x2="170" y2="76" stroke="#2563eb" stroke-dasharray="3,2"/>
    <text x="137" y="69" text-anchor="middle" font-size="9.5" fill="#1e40af">d (image)</text>
    <text x="175" y="12" text-anchor="middle" font-weight="700" fill="#0f172a">(a) Conducting Plane</text>

    <!-- Divider -->
    <line x1="340" y1="14" x2="340" y2="145" stroke="#e2e8f0" stroke-width="1.5"/>

    <!-- Right: Grounded Sphere -->
    <text x="510" y="12" text-anchor="middle" font-weight="700" fill="#0f172a">(b) Grounded Sphere (R)</text>
    <circle cx="465" cy="78" r="50" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
    <circle cx="465" cy="78" r="2.5" fill="#334155"/>
    <text x="456" y="92" font-size="9.5" fill="#334155">O</text>
    <!-- Image charge inside -->
    <circle cx="493" cy="78" r="8" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2"/>
    <text x="493" y="81" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">q'</text>
    <!-- Real charge outside -->
    <circle cx="600" cy="78" r="10" fill="#dc2626"/>
    <text x="600" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">q</text>
    <line x1="465" y1="78" x2="590" y2="78" stroke="#475569" stroke-dasharray="3,2"/>
    <text x="556" y="69" text-anchor="middle" font-size="9.5" fill="#334155">d &gt; R</text>
    <text x="480" y="66" text-anchor="middle" font-size="9" fill="#1e40af">d'</text>
    <text x="510" y="148" text-anchor="middle" font-size="10" fill="#334155">q' = −q(R/d) at d' = R²/d</text>
  </svg>`,
  'Always place image charges strictly outside the physical region where V is solved: behind the plane (x < 0) or inside the grounded sphere (r < R).'
)}
${bento(
  span(6, F('Plane: Induced Surface Charge', '$\\sigma(r) = -\\dfrac{qd}{2\\pi (r^2 + d^2)^{3/2}}$', 'total $Q_{\\text{ind}} = -q$')),
  span(6, F('Plane: Force &amp; Energy', '$F = -\\dfrac{q^2}{4\\pi\\varepsilon_0 (2d)^2},\\quad U = -\\dfrac{q^2}{16\\pi\\varepsilon_0 d}$', 'factor of $\\frac{1}{2}$ in $U$!')),
  span(6, F('Grounded Sphere: Image Charge', '$q\' = -q\\dfrac{R}{d},\\quad d\' = \\dfrac{R^2}{d}$', 'total $Q_{\\text{ind}} = q\'$')),
  span(6, F('Grounded Sphere: Force on $q$', '$F = -\\dfrac{q^2 R d}{4\\pi\\varepsilon_0 (d^2 - R^2)^2}$', 'always attractive')),
)}
${trap('In the <b>plane</b> problem, the interaction energy is $U = -\\frac{q^2}{16\\pi\\varepsilon_0 d}$, <b>half</b> of what you would get for two real charges $+q, -q$ separated by $2d$, because the field only exists in the half-space $z > 0$.')}

<h3 data-sec="Multipole Expansion">4. Multipole Expansion (Monopole, Dipole, Quadrupole)</h3>
${C('For a localized charge distribution $\\rho(\\mathbf{r}\')$ viewed far away ($r \\gg r\'$), expand $1/|\\mathbf{r}-\\mathbf{r}\'|$ in Legendre polynomials $P_n(\\cos\\theta\')$. Each term falls off one power faster in $1/r$.')}
${bento(
  span(12, F('General Multipole Expansion', '$V(\\mathbf{r}) = \\dfrac{1}{4\\pi\\varepsilon_0}\\left[\\dfrac{Q}{r} + \\dfrac{\\mathbf{p}\\cdot\\hat{\\mathbf{r}}}{r^2} + \\dfrac{1}{r^3}\\sum_{i,j} \\dots + \\cdots\\right]$', 'Monopole $r^{-1}$, Dipole $r^{-2}$, Quadrupole $r^{-3}$')),
  span(6, F('Dipole Moment $\\mathbf{p}$', '$\\mathbf{p} = \\int \\mathbf{r}\'\\rho(\\mathbf{r}\')\\,d\\tau\' = \\sum_i q_i\\mathbf{r}_i$', 'origin-independent only if $Q = 0$')),
  span(6, F('Dipole Electric Field', '$\\mathbf{E}_{\\text{dip}}(\\mathbf{r}) = \\dfrac{1}{4\\pi\\varepsilon_0 r^3}\\left[3(\\mathbf{p}\\cdot\\hat{\\mathbf{r}})\\hat{\\mathbf{r}} - \\mathbf{p}\\right]$', 'on axis: $\\frac{2p}{4\\pi\\varepsilon_0 r^3}$; eq: $-\\frac{p}{4\\pi\\varepsilon_0 r^3}$')),
  span(6, F('Torque &amp; Energy in $\\mathbf{E}$', '$\\boldsymbol{\\tau} = \\mathbf{p}\\times\\mathbf{E},\\quad U = -\\mathbf{p}\\cdot\\mathbf{E}$', 'stable when $\\mathbf{p}\\parallel\\mathbf{E}$')),
  span(6, F('Force in Non-uniform $\\mathbf{E}$', '$\\mathbf{F} = (\\mathbf{p}\\cdot\\nabla)\\mathbf{E}$', 'zero in uniform field')),
)}
${MAP(
  'Multipole Expansion Geometry & Dipole Field',
  `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="elstat-marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Left: r, r', script-r -->
    <ellipse cx="95" cy="95" rx="34" ry="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="95" y="100" text-anchor="middle" font-size="10" fill="#1e3a8a">ρ(r')</text>
    <circle cx="80" cy="105" r="2.5" fill="#0f172a"/>
    <text x="68" y="114" font-size="9.5" fill="#0f172a">O</text>
    <line x1="80" y1="105" x2="112" y2="85" stroke="#16a34a" stroke-width="1.5"/>
    <text x="98" y="84" font-size="9.5" fill="#166534">r'</text>
    <line x1="80" y1="105" x2="250" y2="38" stroke="#0f172a" stroke-width="1.5"/>
    <text x="155" y="64" font-size="10" fill="#0f172a">r</text>
    <line x1="112" y1="85" x2="250" y2="38" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/>
    <text x="192" y="74" font-size="10" fill="#991b1b">|r − r'|</text>
    <circle cx="250" cy="38" r="4" fill="#dc2626"/>
    <text x="260" y="42" font-size="10" font-weight="700" fill="#0f172a">P (r ≫ r')</text>

    <!-- Right: Dipole p -->
    <line x1="380" y1="125" x2="640" y2="125" stroke="#cbd5e1" stroke-dasharray="3,3"/>
    <circle cx="510" cy="95" r="7" fill="#dc2626"/>
    <text x="510" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">+</text>
    <circle cx="510" cy="118" r="7" fill="#2563eb"/>
    <text x="510" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">−</text>
    <path d="M 510 88 C 510 20, 600 20, 517 118" fill="none" stroke="#2563eb" stroke-width="1.3" marker-end="url(#elstat-marr)"/>
    <path d="M 510 88 C 510 20, 420 20, 503 118" fill="none" stroke="#2563eb" stroke-width="1.3" marker-end="url(#elstat-marr)"/>
    <text x="510" y="16" text-anchor="middle" font-weight="700" fill="#1e3a8a">p = qd (points − to +)</text>
    <text x="580" y="70" font-size="9.5" fill="#475569">E ~ 1/r³</text>
    <text x="415" y="70" font-size="9.5" fill="#475569">V ~ cos θ / r²</text>
  </svg>`,
  'The dipole potential is V(r,θ) = (p cos θ)/(4πε₀r²). For a pure quadrupole (Q=0, p=0), V ~ 1/r³ and E ~ 1/r⁴.'
)}

<h3 data-sec="Dielectrics & Boundary Conditions">5. Dielectrics: P, D, E, Bound Charges &amp; Boundary Conditions</h3>
${C('Inside a dielectric, an external field induces polarization $\\mathbf{P}$ (dipole moment per unit volume). This creates <b>bound charges</b> $\\rho_b$ and $\\sigma_b$. Defining the electric displacement $\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P}$ isolates the <b>free charge</b> $\\rho_f$ as its divergence source.')}
${bento(
  span(6, F('Bound Charge Densities', '$\\rho_b = -\\nabla\\cdot\\mathbf{P},\\quad \\sigma_b = \\mathbf{P}\\cdot\\hat{\\mathbf{n}}$', '$\\hat{\\mathbf{n}}$ points outward from dielectric')),
  span(6, F('Gauss Law in Dielectrics', '$\\nabla\\cdot\\mathbf{D} = \\rho_f,\\quad \\oint \\mathbf{D}\\cdot d\\mathbf{a} = Q_{f,\\text{enc}}$', 'ignores bound charges')),
  span(6, F('Linear Isotropic Dielectric', '$\\mathbf{P} = \\varepsilon_0\\chi_e\\mathbf{E},\\quad \\mathbf{D} = \\varepsilon\\mathbf{E} = \\varepsilon_0\\varepsilon_r\\mathbf{E}$', '$\\varepsilon_r = 1 + \\chi_e = \\varepsilon/\\varepsilon_0$')),
  span(6, F('Bound vs Free Volume Charge', '$\\rho_b = -\\dfrac{\\chi_e}{1+\\chi_e}\\rho_f = -\\left(1 - \\dfrac{1}{\\varepsilon_r}\\right)\\rho_f$', 'zero in homogeneous $\\rho_f=0$ media')),
)}
${MAP(
  'Boundary Conditions at Planar Interface (z = 0)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <!-- Media regions -->
    <rect x="40" y="18" width="600" height="58" fill="#eff6ff"/>
    <rect x="40" y="76" width="600" height="58" fill="#fef3c7"/>
    <line x1="40" y1="76" x2="640" y2="76" stroke="#0f172a" stroke-width="2"/>
    <text x="64" y="40" font-weight="700" fill="#1e3a8a">Medium 1 (ε₁, εᵣ₁)</text>
    <text x="64" y="114" font-weight="700" fill="#92400e">Medium 2 (ε₂, εᵣ₂)</text>
    <text x="605" y="70" text-anchor="end" font-size="9.5" fill="#0f172a">σf on z = 0</text>

    <!-- Gaussian pillbox -->
    <rect x="235" y="54" width="64" height="44" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,2"/>
    <text x="267" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Pillbox: D₁⊥ − D₂⊥ = σf</text>

    <!-- Amperian loop -->
    <rect x="415" y="60" width="90" height="32" fill="none" stroke="#db2777" stroke-width="1.8" stroke-dasharray="4,2"/>
    <text x="460" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">Loop: E₁‖ = E₂‖</text>

    <!-- Refracted field line -->
    <line x1="160" y1="126" x2="180" y2="76" stroke="#2563eb" stroke-width="2"/>
    <line x1="180" y1="76" x2="210" y2="26" stroke="#2563eb" stroke-width="2"/>
    <line x1="180" y1="22" x2="180" y2="130" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="175" y="148" text-anchor="middle" font-size="10" fill="#334155">tan θ₁ / tan θ₂ = ε₁ / ε₂</text>
  </svg>`,
  'At any source-free interface (σf = 0): tangential E is continuous (E₁‖ = E₂‖) and normal D is continuous (D₁⊥ = D₂⊥).'
)}
${MAP(
  'Linear Dielectric Spherical Shell with Central Charge −Q',
  `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <circle cx="150" cy="68" r="52" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
    <circle cx="150" cy="68" r="24" fill="#ffffff" stroke="#4338ca" stroke-width="2"/>
    <circle cx="150" cy="68" r="5" fill="#2563eb"/>
    <text x="150" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">−Q</text>
    <text x="150" y="34" text-anchor="middle" font-size="9.5" fill="#3730a3">εᵣ</text>
    <text x="150" y="131" text-anchor="middle" font-size="9.5" fill="#475569">Radii: a (inner), b (outer)</text>

    <text x="275" y="36" font-weight="700" fill="#0f172a">Step 1 (D from Gauss):</text>
    <text x="275" y="54" font-size="10.5" fill="#334155">D(r) = −Q / (4πr²) r̂   (for all r &gt; 0)</text>
    <text x="275" y="76" font-weight="700" fill="#0f172a">Step 2 (P in shell a &lt; r &lt; b):</text>
    <text x="275" y="94" font-size="10.5" fill="#334155">P = (1 − 1/εᵣ) D = −Q(1 − 1/εᵣ) / (4πr²) r̂</text>
    <text x="275" y="116" font-weight="700" fill="#166534">Inner bound charge: Q_b(a) = +Q(1 − 1/εᵣ)</text>
  </svg>`,
  'JAM PH 2024 q47 archetype: for Q = 9 C and εᵣ = 9, inner induced charge Q_b(a) = +9(1 − 1/9) = +8.0 C. Outer surface gets −8.0 C.'
)}
${trap('In a linear dielectric, $\\mathbf{D}_1 - \\mathbf{D}_2$ normal equals $\\sigma_f$ (NOT $\\sigma_b$). Also $\\mathbf{E}$ is continuous tangentially, while $\\mathbf{D}_\\parallel$ is <b>discontinuous</b> whenever $\\varepsilon_1 \\neq \\varepsilon_2$!')}

<h3 data-sec="Electrostatic Energy">6. Electrostatic Energy &amp; Capacitors</h3>
${C('The work required to assemble a charge distribution can be written either in terms of charges and potentials, or equivalently as energy stored in the electric field itself.')}
${bento(
  span(6, F('Discrete &amp; Continuous Energy', '$U = \\dfrac{1}{2}\\sum_i q_i V_i = \\dfrac{1}{2}\\int \\rho_f V\\,d\\tau$', 'self-energy excluded in discrete sum')),
  span(6, F('Field Energy Density (Vacuum)', '$u_e = \\dfrac{1}{2}\\varepsilon_0 E^2,\\quad U = \\dfrac{\\varepsilon_0}{2}\\int E^2\\,d\\tau$', 'positive definite')),
  span(6, F('Energy Density (Linear Dielectric)', '$u_e = \\dfrac{1}{2}\\mathbf{E}\\cdot\\mathbf{D} = \\dfrac{1}{2}\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon}$', 'valid for linear media')),
  span(6, F('Solid Uniform Sphere ($R$, $q$)', '$U_{\\text{in}} = \\dfrac{q^2}{40\\pi\\varepsilon_0\\varepsilon_r R},\\quad U_{\\text{out}} = \\dfrac{q^2}{8\\pi\\varepsilon_0 R}$', 'ratio $U_{\\text{in}}/U_{\\text{out}} = \\dfrac{1}{5\\varepsilon_r}$')),
)}
${T(
  ['Capacitor Geometry', 'Capacitance $C$', 'Energy $U$'],
  [
    ['Parallel plate ($A, d, \\varepsilon_r$)', '$\\dfrac{\\varepsilon_0\\varepsilon_r A}{d}$', '$\\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2$'],
    ['Spherical ($a < b$)', '$4\\pi\\varepsilon_0\\dfrac{ab}{b-a}$', 'Isolated sphere ($b\\to\\infty$): $4\\pi\\varepsilon_0 a$'],
    ['Cylindrical (length $L$, $a < b$)', '$\\dfrac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$', 'Force: $F = +\\left(\\frac{\\partial U}{\\partial x}\\right)_V = -\\left(\\frac{\\partial U}{\\partial x}\\right)_Q$'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. JAM PH 2026 (q09) — Line Integral of Electrostatic Field',
  'Consider the electrostatic potential $V(x,y) = x^8 y^9$. What is the line integral $\\oint \\mathbf{E}\\cdot d\\mathbf{l}$ along the closed square path $(0,0)\\to(1,0)\\to(1,1)\\to(0,1)\\to(0,0)$?',
  'Since $\\mathbf{E} = -\\nabla V$ is a conservative field, $\\nabla\\times\\mathbf{E} = 0$ everywhere. By Stokes\' theorem, the line integral around any closed loop is <b>$0$</b>.'
)}
${ex(
  '2. JAM PH 2026 (q58) — Potential Difference in Uniform Field',
  'A uniform electric field of $70\\text{ V/m}$ makes an angle of $60^\\circ$ with the $+x$-axis. Find the potential difference between $P$ and $Q$ located at $2\\text{ m}$ and $\\sqrt{3}\\text{ m}$ from the origin (on axes as given, $\\Delta r_\\parallel = 0.5\\text{ m}$).',
  'Using $\\Delta V = -\\mathbf{E}\\cdot\\Delta\\mathbf{r}$, project the displacement along $\\mathbf{E}$: $E_x = 70\\cos 60^\\circ = 35\\text{ V/m}$, $E_y = 70\\sin 60^\\circ = 35\\sqrt{3}\\text{ V/m}$. For $P=(2,0)$ and $Q=(0,\\sqrt{3})$, $V_Q - V_P = -\\mathbf{E}\\cdot(\\mathbf{r}_Q-\\mathbf{r}_P) = -(35(-2) + 35\\sqrt{3}(\\sqrt{3})) = 70 - 105 = -35\\text{ V}$, so magnitude $|\\Delta V| = \\mathbf{35.0\\text{ V}}$.'
)}
${ex(
  '3. JAM PH 2024 (q47) — Induced Charge on Dielectric Shell',
  'A charge of $-9\\text{ C}$ is placed at the center of a concentric linear dielectric spherical shell ($\\varepsilon_r = 9$, radii $0.1\\text{ m}$ and $0.2\\text{ m}$). Find the total charge induced on its inner surface.',
  'By Gauss\'s law for $\\mathbf{D}$: $\\mathbf{D} = \\frac{-9}{4\\pi r^2}\\hat{\\mathbf{r}}$. Inside the dielectric, $\\mathbf{P} = \\left(1 - \\frac{1}{\\varepsilon_r}\\right)\\mathbf{D} = \\frac{8}{9}\\mathbf{D}$. At the inner surface $r = a = 0.1\\text{ m}$, the outward normal from the dielectric is $\\hat{\\mathbf{n}} = -\\hat{\\mathbf{r}}$, so $\\sigma_b(a) = \\mathbf{P}\\cdot(-\\hat{\\mathbf{r}}) = +\\frac{8}{4\\pi a^2}$. Total charge: $Q_b(a) = 4\\pi a^2 \\sigma_b(a) = \\mathbf{+8.0\\text{ C}}$.'
)}
${ex(
  '4. JAM PH 2024 (q23) — Boundary Condition for D',
  'The plane $z = 0$ separates two linear dielectrics with $\\varepsilon_{r1} = 4$ and $\\varepsilon_{r2} = 3$ ($\\sigma_f = 0$). If $\\mathbf{E}_1 = 3\\hat{x} + 2\\hat{y} + 4\\hat{z}$, find $\\mathbf{D}_2$.',
  'Tangential $\\mathbf{E}$ is continuous: $\\mathbf{E}_{2\\parallel} = \\mathbf{E}_{1\\parallel} = 3\\hat{x} + 2\\hat{y}$. Thus $\\mathbf{D}_{2\\parallel} = \\varepsilon_0\\varepsilon_{r2}\\mathbf{E}_{2\\parallel} = \\varepsilon_0(9\\hat{x} + 6\\hat{y})$. Normal $\\mathbf{D}$ is continuous: $D_{2z} = D_{1z} = \\varepsilon_0\\varepsilon_{r1}E_{1z} = \\varepsilon_0(4\\times 4) = 16\\varepsilon_0$. Therefore $\\mathbf{D}_2 = \\varepsilon_0(9\\hat{x} + 6\\hat{y} + 16\\hat{z})$.'
)}
${ex(
  '5. JAM PH 2023 (q60) — Concentric Conducting Shells (Laplace)',
  'A metal sphere of radius $R$ is at potential $V$, enclosed by a concentric shell of radius $2R$ at potential $2V$. Find $V(r)$ at $r = \\frac{3}{2}R$ as $fV$.',
  'In the charge-free region $R < r < 2R$, Laplace\'s equation gives $V(r) = A + B/r$. Applying BCs: $A + B/R = V$ and $A + B/(2R) = 2V$. Subtracting: $B/(2R) = -V \\implies B = -2VR$, and $A = 3V$. At $r = \\frac{3}{2}R$: $V = 3V - \\frac{2VR}{3R/2} = \\left(3 - \\frac{4}{3}\\right)V = \\frac{5}{3}V \\implies f = \\mathbf{1.67}$.'
)}
${ex(
  '6. JAM PH 2022 (q60) — Energy Ratio in Dielectric Sphere',
  'A charge $q$ is uniformly distributed over the volume of a dielectric sphere of radius $a$ with $\\varepsilon_r = 2$. Find the ratio of electrostatic energy inside to outside.',
  'For $r < a$: $D = \\frac{qr}{4\\pi a^3}$, so $U_{\\text{in}} = \\int_0^a \\frac{D^2}{2\\varepsilon_0\\varepsilon_r} 4\\pi r^2\\,dr = \\frac{q^2}{40\\pi\\varepsilon_0\\varepsilon_r a}$. For $r > a$: $E = \\frac{q}{4\\pi\\varepsilon_0 r^2}$, so $U_{\\text{out}} = \\frac{q^2}{8\\pi\\varepsilon_0 a}$. Ratio: $\\frac{U_{\\text{in}}}{U_{\\text{out}}} = \\frac{1}{5\\varepsilon_r} = \\frac{1}{10} = \\mathbf{0.1}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Always check whether the question gives $\\mathbf{E}$ or $\\mathbf{D}$ before applying boundary conditions ($\\Delta E_\\parallel = 0$, $\\Delta D_\\perp = \\sigma_f$).',
  'For induced charge on a dielectric inner surface around free charge $q_f$: $Q_{b,\\text{in}} = -q_f(1 - 1/\\varepsilon_r)$.',
  'For method of images with a grounded sphere: $q\' = -qR/d$ at $d\' = R^2/d$; for a plane, $U$ has a factor of $\\frac{1}{2}$.',
  'For spherical Laplace regions ($a < r < b$), write $V(r) = A + B/r$ directly instead of integrating Gauss\'s law.',
  'For a uniform dielectric sphere of charge $q$, remember $U_{\\text{in}} / U_{\\text{out}} = 1/(5\\varepsilon_r)$.',
])}
{{CTA}}`
