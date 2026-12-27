import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for calculus, multiple integrals, vector algebra & calculus, curvilinear coordinates, integral theorems, and the Dirac delta function.',
  refs: ['Mathematical Methods for Physicists — Arfken & Weber', 'Introduction to Electrodynamics — D.J. Griffiths (Ch. 1)', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Partial derivatives, exact differentials, Taylor series, Jacobians, multiple integrals, vector algebra, grad/div/curl, Laplacian (Cartesian/cylindrical/spherical), Gauss/Stokes/Green theorems, Dirac delta.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '46 total · 27 MCQ · 15 NAT · 4 MSQ'],
  ['Top Subtopics', 'Vector Calculus (17) · Integral Thms (11) · Partial Deriv (9)'],
  ['Core Skills', 'Taylor coeffs, Jacobians, curl/div, Stokes & Gauss shortcuts'],
  ['Classic Traps', 'Singular r=0 fields (δ³), sign of curl & normal, chain rule'],
])}

${MAP('Big-Picture Map: Calculus & Vector Methods in JAM PH', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="142" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="79" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Partial Derivatives</text>
  <text x="79" y="55" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Taylor · Chain Rule · df</text>

  <rect x="178" y="18" width="142" height="50" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="249" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Jacobians &amp; Integrals</text>
  <text x="249" y="55" text-anchor="middle" font-size="9.5" fill="#15803d">2D/3D · Polar · Spherical</text>

  <rect x="348" y="18" width="150" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="423" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Vector Calculus (∇)</text>
  <text x="423" y="55" text-anchor="middle" font-size="9.5" fill="#b45309">Grad · Div · Curl · ∇²</text>

  <rect x="526" y="18" width="146" height="50" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="599" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Integral Theorems</text>
  <text x="599" y="55" text-anchor="middle" font-size="9.5" fill="#be185d">Gauss · Stokes · Green</text>

  <line x1="150" y1="43" x2="176" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#cv-arr)"/>
  <line x1="320" y1="43" x2="346" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#cv-arr)"/>
  <line x1="498" y1="43" x2="524" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#cv-arr)"/>

  <rect x="115" y="92" width="205" height="42" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="217" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Curvilinear Coordinates</text>
  <text x="217" y="125" text-anchor="middle" font-size="9.5" fill="#6d28d9">Cartesian · Cylindrical · Spherical</text>

  <rect x="360" y="92" width="205" height="42" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="462" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Dirac Delta &amp; Singularities</text>
  <text x="462" y="125" text-anchor="middle" font-size="9.5" fill="#b91c1c">∇·(r̂/r²) = 4πδ³(r) · Point sources</text>

  <line x1="423" y1="68" x2="290" y2="91" stroke="#475569" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cv-arr)"/>
  <line x1="423" y1="68" x2="455" y2="91" stroke="#475569" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cv-arr)"/>
  <line x1="599" y1="68" x2="515" y2="91" stroke="#475569" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#cv-arr)"/>
</svg>`, 'High-frequency dependency map across all 46 IIT JAM PH calculus & vector PYQs (2016–2026).')}

<h3 data-sec="Partial Derivatives, Differentials & Taylor Series">1. Partial Derivatives, Differentials &amp; Taylor Series</h3>
${C('For a smooth multivariable function $f(x,y,z)$, mixed partial derivatives commute (Clairaut/Schwarz theorem): $f_{xy} = f_{yx}$. The total differential $df$ combines variations along all independent coordinates and is the backbone of thermodynamics and chain-rule problems in JAM PH.')}

${bento(
  span(6, F('Total Differential', '$df = \\frac{\\partial f}{\\partial x}dx + \\frac{\\partial f}{\\partial y}dy + \\frac{\\partial f}{\\partial z}dz$', 'Exact if $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$')),
  span(6, F('Chain Rule (Parametric)', '$\\frac{df}{dt} = \\frac{\\partial f}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial f}{\\partial y}\\frac{dy}{dt}$', 'Used in $x(t), y(t)$ rate PYQs')),
  span(6, F('1D Taylor Series (about $x_0$)', '$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(x_0)}{n!}(x - x_0)^n$', 'Expand $f(x)$ directly in powers of $(x-x_0)$')),
  span(6, F('Euler Homogeneous Thm', '$x f_x + y f_y = n f$', 'For $f(\\lambda x, \\lambda y) = \\lambda^n f(x,y)$')),
  span(12, F('Standard Maclaurin Series (High-Yield)', '$e^x = 1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots, \\quad \\sin x = x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots, \\quad \\cos x = 1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots, \\quad \\ln(1+x) = x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$', 'Valid for all $x$ except $\\ln(1+x)$: $|x|<1$')),
)}

${T(['Condition', 'Test Quantity ($D = f_{xx}f_{yy} - f_{xy}^2$)', 'Classification at Stationary Point ($f_x=f_y=0$)'], [
  ['$D > 0,\\; f_{xx} > 0$', 'Positive definite Hessian', 'Local minimum'],
  ['$D > 0,\\; f_{xx} < 0$', 'Negative definite Hessian', 'Local maximum'],
  ['$D < 0$', 'Indefinite Hessian', 'Saddle point'],
  ['$D = 0$', 'Degenerate', 'Inconclusive (check higher order)'],
])}

${key('<strong>Taylor expansion of products:</strong> For $e^x\\sin x$ or $\\frac{\\sin x}{x}$, multiply/divide the individual Maclaurin series up to the required power instead of computing 5th derivatives!')}
${trap('In "expand around $x_0 = 1$ up to second order in $x$, find the coefficient of $x$", first write $f(x) = a + b(x-1) + c(x-1)^2$, then <strong>re-expand</strong> in powers of $x$ so you collect ALL terms contributing to $x$ ($b - 2c$).')}

<h3 data-sec="Jacobians & Multiple Integrals">2. Jacobians &amp; Multiple Integrals</h3>
${C('The Jacobian determinant measures the local area/volume scaling factor under a coordinate transformation $(x,y,z) \\to (u,v,w)$. It is mandatory whenever changing variables in double or triple integrals.')}

${bento(
  span(6, F('Jacobian Determinant (3D)', '$J = \\frac{\\partial(x,y,z)}{\\partial(u,v,w)} = \\det\\begin{pmatrix} x_u & x_v & x_w \\\\ y_u & y_v & y_w \\\\ z_u & z_v & z_w \\end{pmatrix}$', 'Volume element: $dx\\,dy\\,dz = |J|\\,du\\,dv\\,dw$')),
  span(6, F('Inverse Jacobian Property', '$\\frac{\\partial(u,v,w)}{\\partial(x,y,z)} = \\left[\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}\\right]^{-1}$', 'Chain rule: $\\frac{\\partial(x,y)}{\\partial(u,v)}\\frac{\\partial(u,v)}{\\partial(s,t)} = \\frac{\\partial(x,y)}{\\partial(s,t)}$')),
  span(4, F('Polar (2D)', '$dx\\,dy = r\\,dr\\,d\\theta$', '$r\\ge 0,\\; 0\\le\\theta<2\\pi$')),
  span(4, F('Cylindrical (3D)', '$dV = s\\,ds\\,d\\phi\\,dz$', '$s=\\sqrt{x^2+y^2}$')),
  span(4, F('Spherical (3D)', '$dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$', '$0\\le\\theta\\le\\pi,\\; 0\\le\\phi<2\\pi$')),
)}

${MAP('2D Region & Order-of-Integration Reversal (dx dy ↔ dy dx)', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cv-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Left panel: vertical strip -->
  <line x1="60" y1="128" x2="270" y2="128" stroke="#334155" stroke-width="1.4" marker-end="url(#cv-ax)"/>
  <line x1="60" y1="128" x2="60" y2="18" stroke="#334155" stroke-width="1.4" marker-end="url(#cv-ax)"/>
  <path d="M 60 128 Q 140 120 220 35 L 220 128 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="132" y="97" width="12" height="31" fill="#3b82f6" opacity="0.65"/>
  <line x1="60" y1="35" x2="220" y2="35" stroke="#64748b" stroke-dasharray="3 3"/>
  <text x="275" y="132" font-size="11" fill="#334155">x</text>
  <text x="54" y="16" font-size="11" fill="#334155">y</text>
  <text x="220" y="143" text-anchor="middle" font-size="10" fill="#1e293b">a</text>
  <text x="48" y="38" text-anchor="end" font-size="10" fill="#1e293b">a²</text>
  <text x="165" y="65" font-size="10" font-weight="600" fill="#1d4ed8">y = x²</text>
  <text x="160" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">dy first: 0≤y≤x², 0≤x≤a</text>

  <!-- Center arrow -->
  <text x="340" y="75" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">↔</text>
  <text x="340" y="92" text-anchor="middle" font-size="9.5" fill="#64748b">swap order</text>

  <!-- Right panel: horizontal strip -->
  <line x1="420" y1="128" x2="630" y2="128" stroke="#334155" stroke-width="1.4" marker-end="url(#cv-ax)"/>
  <line x1="420" y1="128" x2="420" y2="18" stroke="#334155" stroke-width="1.4" marker-end="url(#cv-ax)"/>
  <path d="M 420 128 Q 500 120 580 35 L 580 128 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <rect x="526" y="74" width="54" height="11" fill="#22c55e" opacity="0.65"/>
  <line x1="420" y1="35" x2="580" y2="35" stroke="#64748b" stroke-dasharray="3 3"/>
  <text x="635" y="132" font-size="11" fill="#334155">x</text>
  <text x="414" y="16" font-size="11" fill="#334155">y</text>
  <text x="580" y="143" text-anchor="middle" font-size="10" fill="#1e293b">a</text>
  <text x="408" y="38" text-anchor="end" font-size="10" fill="#1e293b">a²</text>
  <text x="478" y="65" font-size="10" font-weight="600" fill="#15803d">x = √y</text>
  <text x="525" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">dx first: √y≤x≤a, 0≤y≤a²</text>
</svg>`, 'Always sketch the integration domain before changing limits or switching to polar/spherical coordinates.')}

<h3 data-sec="Vector Algebra & Geometry">3. Vector Algebra &amp; Geometry</h3>
${bento(
  span(6, F('Dot & Cross Product', '$\\mathbf{A}\\cdot\\mathbf{B} = AB\\cos\\theta, \\quad |\\mathbf{A}\\times\\mathbf{B}| = AB\\sin\\theta$', 'Area of triangle $OAB$: $\\frac{1}{2}|\\overrightarrow{OA}\\times\\overrightarrow{OB}|$')),
  span(6, F('Scalar Triple Product', '$[\\mathbf{A},\\mathbf{B},\\mathbf{C}] = \\mathbf{A}\\cdot(\\mathbf{B}\\times\\mathbf{C})$', 'Volume of parallelepiped; $0 \\implies$ coplanar')),
  span(12, F('Vector Triple Product (BAC–CAB Rule)', '$\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})$', 'Also: $(\\mathbf{A}\\times\\mathbf{B})\\cdot(\\mathbf{C}\\times\\mathbf{D}) = (\\mathbf{A}\\cdot\\mathbf{C})(\\mathbf{B}\\cdot\\mathbf{D}) - (\\mathbf{A}\\cdot\\mathbf{D})(\\mathbf{B}\\cdot\\mathbf{C})$')),
)}

<h3 data-sec="Vector Calculus: Gradient, Divergence & Curl">4. Vector Calculus: Gradient, Divergence &amp; Curl</h3>
${C('The del operator $\\nabla = \\hat{i}\\partial_x + \\hat{j}\\partial_y + \\hat{k}\\partial_z$ converts scalar fields into vector fields (gradient) and measures local flux density (divergence) and rotation density (curl) of vector fields.')}

${MAP('Geometric Meaning of Gradient, Divergence, and Curl', `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cv-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="cv-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="cv-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <!-- Panel 1: Gradient -->
  <rect x="10" y="10" width="206" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="113" cy="68" r="14" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
  <circle cx="113" cy="68" r="28" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
  <circle cx="113" cy="68" r="42" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="113" y1="68" x2="152" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#cv-v)"/>
  <text x="155" y="40" font-size="10" font-weight="700" fill="#1d4ed8">∇f</text>
  <text x="113" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Gradient: ⊥ to level surface</text>

  <!-- Panel 2: Divergence -->
  <rect x="237" y="10" width="206" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="340" cy="64" r="5" fill="#dc2626"/>
  <line x1="340" y1="64" x2="378" y2="64" stroke="#dc2626" stroke-width="1.7" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="302" y2="64" stroke="#dc2626" stroke-width="1.7" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="340" y2="28" stroke="#dc2626" stroke-width="1.7" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="340" y2="100" stroke="#dc2626" stroke-width="1.7" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="366" y2="38" stroke="#dc2626" stroke-width="1.5" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="314" y2="90" stroke="#dc2626" stroke-width="1.5" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="314" y2="38" stroke="#dc2626" stroke-width="1.5" marker-end="url(#cv-r)"/>
  <line x1="340" y1="64" x2="366" y2="90" stroke="#dc2626" stroke-width="1.5" marker-end="url(#cv-r)"/>
  <text x="340" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Divergence: net outward flux/V</text>

  <!-- Panel 3: Curl -->
  <rect x="464" y="10" width="206" height="120" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="567" cy="64" r="34" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="10 6"/>
  <path d="M 601 64 A 34 34 0 0 0 567 30" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#cv-g)"/>
  <path d="M 533 64 A 34 34 0 0 0 567 98" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#cv-g)"/>
  <circle cx="567" cy="64" r="4" fill="#15803d"/>
  <text x="567" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">⊙</text>
  <text x="567" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Curl: local circulation/area</text>
</svg>`, 'Visual intuition: ∇f points in steepest ascent; ∇·F measures source strength; ∇×F measures local swirl (right-hand rule).')}

${bento(
  span(6, F('Directional Derivative', '$D_{\\hat{u}} f = (\\nabla f)\\cdot\\hat{u}$', 'Unit normal to $f=c$: $\\hat{n} = \\frac{\\nabla f}{|\\nabla f|}$')),
  span(6, F('Second-Order Vector Identities', '$\\nabla\\times(\\nabla f) = 0, \\quad \\nabla\\cdot(\\nabla\\times\\mathbf{A}) = 0$', 'Curl of curl: $\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\nabla^2\\mathbf{A}$')),
  span(6, F('Radial Vector $r^n\\hat{r}$', '$\\nabla\\cdot(r^n\\hat{r}) = (n+2)r^{n-1}$', 'Vanishes for $n=-2$ except at $r=0$!')),
  span(6, F('Product Rules', '$\\nabla\\cdot(f\\mathbf{A}) = f\\nabla\\cdot\\mathbf{A} + \\mathbf{A}\\cdot\\nabla f$', '$\\nabla\\times(f\\mathbf{A}) = f\\nabla\\times\\mathbf{A} + (\\nabla f)\\times\\mathbf{A}$')),
)}

${key('<strong>Electrostatic field test (JAM PH favourite):</strong> $\\mathbf{E}$ is electrostatic $\\iff \\nabla\\times\\mathbf{E} = 0$ (conservative). $\\mathbf{B}$ is magnetostatic $\\iff \\nabla\\cdot\\mathbf{B} = 0$ (solenoidal).')}

<h3 data-sec="Curvilinear Coordinates & Laplacian">5. Curvilinear Coordinates &amp; Laplacian</h3>
${MAP('Cylindrical (s, φ, z) & Spherical (r, θ, φ) Coordinate Systems', `<svg viewBox="0 0 680 165" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cv-cax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Cylindrical -->
  <line x1="150" y1="110" x2="150" y2="20" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <line x1="150" y1="110" x2="255" y2="110" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <line x1="150" y1="110" x2="80" y2="145" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <ellipse cx="150" cy="110" rx="68" ry="20" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="150" y1="110" x2="205" y2="122" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="205" y1="122" x2="205" y2="52" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 2"/>
  <circle cx="205" cy="52" r="3.5" fill="#2563eb"/>
  <text x="150" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">z</text>
  <text x="262" y="114" font-size="10.5" fill="#1e293b">y</text>
  <text x="70" y="150" font-size="10.5" fill="#1e293b">x</text>
  <text x="176" y="128" font-size="10" font-weight="700" fill="#1d4ed8">s</text>
  <text x="212" y="90" font-size="10" font-weight="700" fill="#1d4ed8">z</text>
  <text x="134" y="128" font-size="10" fill="#b45309">φ</text>
  <text x="215" y="50" font-size="10" font-weight="700" fill="#1e3a8a">P(s,φ,z)</text>
  <text x="155" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">hₛ=1, h_φ=s, h_z=1</text>

  <!-- Spherical -->
  <line x1="490" y1="112" x2="490" y2="20" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <line x1="490" y1="112" x2="600" y2="112" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <line x1="490" y1="112" x2="420" y2="147" stroke="#334155" stroke-width="1.3" marker-end="url(#cv-cax)"/>
  <line x1="490" y1="112" x2="545" y2="48" stroke="#16a34a" stroke-width="2"/>
  <line x1="545" y1="48" x2="545" y2="124" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="490" y1="112" x2="545" y2="124" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 490 80 A 32 32 0 0 1 510 88" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="545" cy="48" r="3.5" fill="#16a34a"/>
  <text x="490" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">z</text>
  <text x="607" y="116" font-size="10.5" fill="#1e293b">y</text>
  <text x="410" y="152" font-size="10.5" fill="#1e293b">x</text>
  <text x="512" y="75" font-size="10" font-weight="700" fill="#15803d">r</text>
  <text x="502" y="83" font-size="10" font-weight="700" fill="#b91c1c">θ</text>
  <text x="478" y="128" font-size="10" fill="#b45309">φ</text>
  <text x="554" y="46" font-size="10" font-weight="700" fill="#14532d">P(r,θ,φ)</text>
  <text x="500" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">hᵣ=1, h_θ=r, h_φ=r sinθ</text>
</svg>`, 'Scale factors (h₁, h₂, h₃) determine dl, dV, gradient, divergence, curl, and Laplacian in any orthogonal system.')}

${T(['System', 'Gradient $\\nabla f$', 'Divergence $\\nabla\\cdot\\mathbf{A}$', 'Laplacian $\\nabla^2 f$'], [
  ['Cartesian $(x,y,z)$', '$f_x\\hat{x}+f_y\\hat{y}+f_z\\hat{z}$', '$\\partial_x A_x + \\partial_y A_y + \\partial_z A_z$', '$f_{xx} + f_{yy} + f_{zz}$'],
  ['Cylindrical $(s,\\phi,z)$', '$f_s\\hat{s}+\\frac{1}{s}f_\\phi\\hat{\\phi}+f_z\\hat{z}$', '$\\frac{1}{s}\\partial_s(sA_s)+\\frac{1}{s}\\partial_\\phi A_\\phi+\\partial_z A_z$', '$\\frac{1}{s}\\partial_s(s f_s)+\\frac{1}{s^2}f_{\\phi\\phi}+f_{zz}$'],
  ['Spherical $(r,\\theta,\\phi)$', '$f_r\\hat{r}+\\frac{1}{r}f_\\theta\\hat{\\theta}+\\frac{1}{r\\sin\\theta}f_\\phi\\hat{\\phi}$', '$\\frac{1}{r^2}\\partial_r(r^2A_r)+\\frac{1}{r\\sin\\theta}\\partial_\\theta(\\sin\\theta A_\\theta)+\\frac{1}{r\\sin\\theta}\\partial_\\phi A_\\phi$', '$\\frac{1}{r^2}\\partial_r(r^2f_r)+\\frac{1}{r^2\\sin\\theta}\\partial_\\theta(\\sin\\theta f_\\theta)+\\frac{1}{r^2\\sin^2\\theta}f_{\\phi\\phi}$'],
])}

<h3 data-sec="Integral Theorems: Gauss, Stokes & Green">6. Integral Theorems: Gauss, Stokes &amp; Green</h3>
${bento(
  span(6, F('Gauss Divergence Theorem', '$\\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV = \\oiint_S \\mathbf{F}\\cdot\\hat{n}\\,dS$', 'Closed surface $S = \\partial V$, outward normal $\\hat{n}$')),
  span(6, F('Stokes’ Curl Theorem', '$\\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{n}\\,dS = \\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$', 'Open surface $S$, boundary $C = \\partial S$ (RHR)')),
  span(12, F('Green’s Theorem in the Plane (2D Stokes)', '$\\oint_C (P\\,dx + Q\\,dy) = \\iint_R \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy$', 'Anti-clockwise $C$; Area of $R = \\frac{1}{2}\\oint_C (x\\,dy - y\\,dx)$')),
)}

${MAP('Stokes’ Theorem vs Gauss Divergence Theorem', `<svg viewBox="0 0 680 135" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cv-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#db2777"/>
    </marker>
    <marker id="cv-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Gauss -->
  <rect x="18" y="10" width="302" height="115" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <circle cx="120" cy="68" r="36" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="156" y1="68" x2="184" y2="68" stroke="#2563eb" stroke-width="1.8" marker-end="url(#cv-b)"/>
  <line x1="120" y1="32" x2="120" y2="14" stroke="#2563eb" stroke-width="1.8" marker-end="url(#cv-b)"/>
  <line x1="84" y1="68" x2="58" y2="68" stroke="#2563eb" stroke-width="1.8" marker-end="url(#cv-b)"/>
  <text x="120" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">V</text>
  <text x="242" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Gauss Theorem</text>
  <text x="242" y="72" text-anchor="middle" font-size="10" fill="#1d4ed8">3D Vol ↔ Closed S</text>
  <text x="242" y="90" text-anchor="middle" font-size="10" fill="#1e293b">∭ ∇·F dV = ∯ F·n̂ dS</text>

  <!-- Stokes -->
  <rect x="360" y="10" width="302" height="115" rx="8" fill="#fdf2f8" stroke="#db2777"/>
  <ellipse cx="458" cy="76" rx="46" ry="18" fill="#fbcfe8" stroke="#db2777" stroke-width="1.8"/>
  <path d="M 412 76 C 412 30 504 30 504 76" fill="#fce7f3" fill-opacity="0.7" stroke="#db2777" stroke-width="1.4"/>
  <line x1="458" y1="42" x2="458" y2="18" stroke="#db2777" stroke-width="1.8" marker-end="url(#cv-t)"/>
  <path d="M 480 91 A 46 18 0 0 1 436 91" fill="none" stroke="#be185d" stroke-width="2" marker-end="url(#cv-t)"/>
  <text x="582" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Stokes’ Theorem</text>
  <text x="582" y="72" text-anchor="middle" font-size="10" fill="#be185d">Open S ↔ Loop C</text>
  <text x="582" y="90" text-anchor="middle" font-size="10" fill="#1e293b">∬ (∇×F)·n̂ dS = ∮ F·dr</text>
</svg>`, 'Rule of thumb: ∯ r·n̂ dS = 3V immediately by Gauss’s theorem because ∇·r = 3.')}

<h3 data-sec="Dirac Delta Function & Singular Fields">7. Dirac Delta Function &amp; Singular Fields</h3>
${bento(
  span(6, F('Sifting Property', '$\\int_{-\\infty}^{\\infty} f(x)\\delta(x-a)\\,dx = f(a)$', 'Scaling: $\\delta(ax) = \\frac{1}{|a|}\\delta(x)$')),
  span(6, F('3D Divergence of Coulomb Field', '$\\nabla\\cdot\\left(\\frac{\\hat{r}}{r^2}\\right) = 4\\pi\\,\\delta^3(\\mathbf{r})$', 'Hence $\\nabla^2\\left(\\frac{1}{r}\\right) = -4\\pi\\,\\delta^3(\\mathbf{r})$')),
  span(12, F('Composition Rule', '$\\delta(g(x)) = \\sum_i \\frac{\\delta(x - x_i)}{|g\'(x_i)|}$', 'Sum over all simple roots $x_i$ where $g(x_i)=0$')),
)}

${MAP('Dirac Delta Function as Narrowing Unit-Area Limit', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="80" y1="96" x2="600" y2="96" stroke="#334155" stroke-width="1.3"/>
  <line x1="340" y1="96" x2="340" y2="12" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M 160 96 Q 260 94 340 62 Q 420 94 520 96" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
  <path d="M 240 96 Q 305 94 340 38 Q 375 94 440 96" fill="none" stroke="#3b82f6" stroke-width="1.8"/>
  <path d="M 300 96 Q 328 94 340 16 Q 352 94 380 96" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="340" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">x = a (area = 1 for all curves)</text>
  <text x="455" y="42" font-size="10" fill="#1d4ed8">ε smaller</text>
  <text x="380" y="24" font-size="10" font-weight="700" fill="#b91c1c">ε → 0⁺: δ(x − a)</text>
</svg>`, 'Every member of the sequence has unit integral ∫δ_ε(x−a)dx = 1; as ε → 0, the peak diverges at x = a.')}

${trap('For $\\mathbf{F} = \\frac{-y\\hat{x}+x\\hat{y}}{x^2+y^2}$ in the $xy$-plane, $\\nabla\\times\\mathbf{F} = 0$ for $r\\ne 0$, <strong>but</strong> $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = 2\\pi$ for ANY loop enclosing the origin because $\\nabla\\times\\mathbf{F} = 2\\pi\\,\\delta^2(\\mathbf{r})\\hat{z}$!')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM PH 2026 Q27] Curl of Curl of a Vector',
  'For $\\mathbf{V} = xyz\\hat{k}$, find $\\nabla\\times(\\nabla\\times\\mathbf{V})$.',
  'Use $\\nabla\\times(\\nabla\\times\\mathbf{V}) = \\nabla(\\nabla\\cdot\\mathbf{V}) - \\nabla^2\\mathbf{V}$. Here $\\nabla^2(xyz) = 0$ since it is linear in each coordinate. Meanwhile $\\nabla\\cdot\\mathbf{V} = \\partial_z(xyz) = xy$. Thus $\\nabla(\\nabla\\cdot\\mathbf{V}) = \\nabla(xy) = y\\hat{i} + x\\hat{j}$.'
)}

${ex('2. [JAM PH 2025 Q54] Green’s Theorem Shortcut',
  'Evaluate $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$ anti-clockwise on $x^2+y^2=1$ for $\\mathbf{F} = \\frac{1}{\\pi}[-\\sin y\\,\\hat{i} + x(1-\\cos y)\\hat{j}]$.',
  'By Green’s theorem: $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = \\frac{1}{\\pi}[(1-\\cos y) - (-\\cos y)] = \\frac{1}{\\pi}$. Integrating over the unit disk (area $\\pi$): $\\iint_R \\frac{1}{\\pi}\\,dx\\,dy = \\frac{1}{\\pi}\\cdot\\pi = \\mathbf{1}$.'
)}

${ex('3. [JAM PH 2025 Q12] Chain Rule Total Derivative',
  'Given $f(x,y) = \\frac{x}{a}e^y + \\frac{y}{b}e^x$ with $x=at,\\; y=bt$, find $\\frac{df}{dt}$ at $t=0$.',
  'Substitute directly: $f(t) = t e^{bt} + t e^{at}$. Differentiate: $f\'(t) = e^{bt}(1+bt) + e^{at}(1+at)$. At $t=0$: $f\'(0) = 1 + 1 = \\mathbf{2}$.'
)}

${ex('4. [JAM PH 2025 Q01] Gauss Divergence Theorem',
  'For $\\mathbf{r} = x\\hat{i}+y\\hat{j}+z\\hat{k}$, find $\\frac{1}{9}\\oiint_S \\mathbf{r}\\cdot\\hat{n}\\,dS$ over a closed surface enclosing volume $V$.',
  'By Gauss’s theorem, $\\oiint_S \\mathbf{r}\\cdot\\hat{n}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{r})\\,dV = \\iiint_V 3\\,dV = 3V$. Dividing by $9$ gives $\\mathbf{\\frac{V}{3}}$.'
)}

${ex('5. [JAM PH 2024 Q43] Area of Triangle via Cross Product',
  'Two sides of $\\triangle OAB$ are $\\overrightarrow{OA} = \\hat{x}+2\\hat{y}+\\hat{z}$ and $\\overrightarrow{OB} = 2\\hat{x}-\\hat{y}+3\\hat{z}$. Find the area.',
  '$\\overrightarrow{OA}\\times\\overrightarrow{OB} = (6+1)\\hat{x} - (3-2)\\hat{y} + (-1-4)\\hat{z} = 7\\hat{x}-\\hat{y}-5\\hat{z}$. Magnitude $= \\sqrt{49+1+25} = \\sqrt{75} = 5\\sqrt{3}$. Area $= \\frac{1}{2}(5\\sqrt{3}) \\approx \\mathbf{4.3}$.'
)}

${ex('6. [JAM PH 2023 Q48] Unit Normal to Equipotential Surface',
  'For $V(x,y,z) = 4x^2 + y^2 + z$, find $|b|$ in the unit normal $(a\\hat{i}+b\\hat{j}+c\\hat{k})$ at $(1,2,1)$.',
  '$\\nabla V = 8x\\hat{i} + 2y\\hat{j} + \\hat{k}$. At $(1,2,1)$: $\\nabla V = 8\\hat{i} + 4\\hat{j} + \\hat{k}$. Magnitude $= \\sqrt{64+16+1} = \\sqrt{81} = 9$. So $|b| = \\frac{4}{9} \\approx \\mathbf{0.44}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into JAM PH', [
  '<strong>Taylor around $x_0$:</strong> Always re-expand $(x-x_0)^n$ if asked for the coefficient of $x^k$.',
  '<strong>Jacobian:</strong> Remember polar ($r$), cylindrical ($s$), spherical ($r^2\\sin\\theta$) volume factors.',
  '<strong>Stokes / Green:</strong> Check orientation (anti-clockwise = $+\\hat{k}$ normal) and whether the origin is a singularity.',
  '<strong>Gauss:</strong> If $\\mathbf{F}$ contains $\\hat{r}/r^2$, check if the origin is inside $V$ ($4\\pi$) or outside ($0$).',
  '<strong>Identities:</strong> $\\nabla\\cdot\\mathbf{r}=3$, $\\nabla\\times\\mathbf{r}=0$, $\\nabla(r^n)=nr^{n-2}\\mathbf{r}$, $\\nabla\\cdot(r^n\\hat{r})=(n+2)r^{n-1}$.',
])}
{{CTA}}`
