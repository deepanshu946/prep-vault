import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete rigid body dynamics revision: inertia tensor, principal axes, parallel/perpendicular axis theorems, non-uniform mass integration, pure rolling, Euler equations, gyroscopic precession, and compound pendulum.',
  refs: ['Goldstein, Classical Mechanics (Ch. 4–5)', 'Kleppner & Kolenkow, An Introduction to Mechanics', 'IIT JAM PH Official PYQs (2018–2025)'],
  scope: 'Moment of inertia, non-uniform density integration, parallel & perpendicular axis theorems, inertia tensor, principal axes & moments, fixed-axis rotation, rolling without slipping, Euler equations, gyroscope & precession, compound pendulum',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '10 tagged (2018–2025): 6 MCQ, 3 NAT, 1 MSQ'],
  ['Weightage', 'High yield — 9 of 10 PYQs directly test moment of inertia'],
  ['Focus', 'Non-uniform λ(x)/σ(r), axis theorems, principal moments, L conservation'],
  ['Traps', 'Steiner shift must go through CM; exact vs binomial % change; factor of 2 in discs'],
])}

${MAP('Big-Picture Concept Map — Rigid Body Dynamics', `<svg viewBox="0 0 680 148" width="100%" style="max-width:680px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
  <defs>
    <marker id="rb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="128" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="72" y="39" text-anchor="middle" font-weight="700" fill="#1e1b4b">Mass Distribution</text>
  <text x="72" y="54" text-anchor="middle" font-size="9.5" fill="#4338ca">λ(x), σ(r), ρ(r)</text>

  <line x1="136" y1="42" x2="170" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#rb-arr)"/>

  <rect x="172" y="20" width="132" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="238" y="39" text-anchor="middle" font-weight="700" fill="#14532d">Axis Theorems</text>
  <text x="238" y="54" text-anchor="middle" font-size="9.5" fill="#15803d">Parallel &amp; Perp.</text>

  <line x1="304" y1="42" x2="338" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#rb-arr)"/>

  <rect x="340" y="20" width="144" height="44" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="412" y="39" text-anchor="middle" font-weight="700" fill="#713f12">Inertia Tensor I</text>
  <text x="412" y="54" text-anchor="middle" font-size="9.5" fill="#a16207">Principal Axes I₁, I₂, I₃</text>

  <line x1="484" y1="42" x2="518" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#rb-arr)"/>

  <rect x="520" y="20" width="150" height="44" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="595" y="39" text-anchor="middle" font-weight="700" fill="#831843">Euler Equations</text>
  <text x="595" y="54" text-anchor="middle" font-size="9.5" fill="#be185d">Tops &amp; Precession</text>

  <line x1="238" y1="64" x2="238" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#rb-arr)"/>
  <line x1="412" y1="64" x2="412" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#rb-arr)"/>

  <rect x="86" y="94" width="196" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
  <text x="184" y="112" text-anchor="middle" font-weight="700" fill="#0f172a">Fixed-Axis &amp; L Conservation</text>
  <text x="184" y="126" text-anchor="middle" font-size="9.5" fill="#475569">τ = Iα, I₁ω₁ = I₂ω₂</text>

  <rect x="304" y="94" width="180" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
  <text x="394" y="112" text-anchor="middle" font-weight="700" fill="#0f172a">Pure Rolling (Incline)</text>
  <text x="394" y="126" text-anchor="middle" font-size="9.5" fill="#475569">a = g sinθ / (1 + k²/R²)</text>

  <rect x="506" y="94" width="164" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
  <text x="588" y="112" text-anchor="middle" font-weight="700" fill="#0f172a">Compound Pendulum</text>
  <text x="588" y="126" text-anchor="middle" font-size="9.5" fill="#475569">T = 2π√(I / Mgd)</text>
</svg>`, 'Every JAM PH rigid body problem builds from mass distribution → axis theorems → dynamics (conservation, rolling, or precession).')}

<h3 data-sec="Moment of Inertia & Continuous Distributions">1. Moment of Inertia &amp; Continuous Distributions</h3>
${C('The <strong>moment of inertia</strong> $I$ quantifies a rigid body’s rotational inertia about a specified axis. For a discrete system of point masses $m_i$ at perpendicular distance $r_{\\perp,i}$ from the axis, $I = \\sum m_i r_{\\perp,i}^2$. For a continuous body, replace the sum with an integral over the mass element $dm$, and express $I = Mk^2$ to define the <strong>radius of gyration</strong> $k$.')}

${bento(
  span(6, F('Continuous Moment of Inertia', '$I = \\int r_{\\perp}^2\\, dm$', 'where $r_{\\perp}$ is perpendicular distance to axis')),
  span(6, F('Radius of Gyration', '$k = \\sqrt{\\frac{I}{M}}$', 'depends on both mass distribution and axis choice'))
)}

${T(['Rigid Body (Mass $M$)', 'Axis of Rotation', 'Moment of Inertia $I$', '$k^2/R^2$'], [
  ['Thin uniform rod (length $L$)', 'Perpendicular, through CM / one end', '$\\frac{1}{12}ML^2$ / $\\frac{1}{3}ML^2$', '—'],
  ['Thin ring / hoop (radius $R$)', 'Symmetry axis / diameter', '$MR^2$ / $\\frac{1}{2}MR^2$', '$1$ / $\\frac{1}{2}$'],
  ['Uniform disc / solid cylinder ($R$)', 'Symmetry axis / diameter (disc)', '$\\frac{1}{2}MR^2$ / $\\frac{1}{4}MR^2$', '$\\frac{1}{2}$ / $\\frac{1}{4}$'],
  ['Annular disc (radii $R_1 > R_2$)', 'Symmetry axis ($z$) / diameter ($x,y$)', '$\\frac{1}{2}M(R_1^2+R_2^2)$ / $\\frac{1}{4}M(R_1^2+R_2^2)$', '—'],
  ['Solid cylinder ($R$, length $L$)', 'Perpendicular through CM', '$\\frac{1}{4}MR^2 + \\frac{1}{12}ML^2$', '—'],
  ['Solid sphere (radius $R$)', 'Any diameter / tangent', '$\\frac{2}{5}MR^2$ / $\\frac{7}{5}MR^2$', '$\\frac{2}{5}$'],
  ['Hollow spherical shell ($R$)', 'Any diameter / tangent', '$\\frac{2}{3}MR^2$ / $\\frac{5}{3}MR^2$', '$\\frac{2}{3}$'],
  ['Solid hemisphere ($R$)', 'Through center $\\parallel$ flat face (or $\\perp$)', '$\\frac{2}{5}MR^2$ ($y_{\\text{CM}} = \\frac{3}{8}R$)', '$\\frac{2}{5}$'],
  ['Solid cone (base $R$, height $H$)', 'Symmetry axis', '$\\frac{3}{10}MR^2$', '$\\frac{3}{10}$'],
  ['Rectangular lamina ($a \\times b$)', 'Through CM $\\perp$ plane', '$\\frac{1}{12}M(a^2+b^2)$', '—'],
  ['Square lamina (side $a$)', 'Through CM $\\parallel$ side / $\\perp$ plane', '$\\frac{1}{12}Ma^2$ / $\\frac{1}{6}Ma^2$', '—'],
  ['Solid cube (side $a$)', 'Through CM $\\perp$ face', '$\\frac{1}{6}Ma^2$', '—'],
])}

${STEPS('Non-Uniform Density Integration Strategy (JAM PH Favorite)', [
  '<strong>Write the mass element $dm$:</strong> $dm = \\lambda(x)\\,dx$ for a rod, $dm = \\sigma(r)(2\\pi r\\,dr)$ for a circular disc, $dm = \\sigma(x)(a\\,dx)$ for a square/rectangular sheet, or $dm = \\rho(r)(4\\pi r^2\\,dr)$ for a sphere.',
  '<strong>Compute total mass $M$ first:</strong> $M = \\int dm$ to eliminate the unknown proportionality constant ($\\sigma_0, \\lambda_0, \\rho_0$) in terms of $M$.',
  '<strong>Integrate $I = \\int r_{\\perp}^2\\,dm$</strong> over the exact limits of the body.',
  '<strong>Substitute $\\sigma_0$ (or $\\lambda_0, \\rho_0$)</strong> back in terms of $M$ and simplify to a dimensionless fraction times $MR^2$ or $ML^2$.',
])}

<div class="svg-wrap" style="margin:10px 0;text-align:center">
  <svg viewBox="0 0 640 165" width="100%" style="max-width:640px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="rb-harr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>
    <!-- Flat base of hemisphere -->
    <ellipse cx="220" cy="118" rx="100" ry="22" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <!-- Dome -->
    <path d="M 120 118 A 100 100 0 0 1 320 118" fill="#cbd5e1" fill-opacity="0.55" stroke="#334155" stroke-width="1.8"/>
    <!-- Symmetry axis (vertical) -->
    <line x1="220" y1="8" x2="220" y2="148" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
    <text x="228" y="18" font-size="10" fill="#475569">y-axis (symmetry)</text>
    <!-- Center of flat face O -->
    <circle cx="220" cy="118" r="3.5" fill="#0f172a"/>
    <text x="206" y="133" font-size="10.5" font-weight="700" fill="#0f172a">O</text>
    <!-- Flat diameter axis -->
    <line x1="85" y1="118" x2="355" y2="118" stroke="#2563eb" stroke-width="1.6"/>
    <text x="362" y="122" font-size="10" fill="#1d4ed8">I₀ = (2/5)MR²</text>
    <!-- CM at 3R/8 -->
    <circle cx="220" cy="80" r="4" fill="#dc2626"/>
    <line x1="95" y1="80" x2="345" y2="80" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
    <text x="352" y="84" font-size="10" font-weight="700" fill="#dc2626">CM axis: y = 3R/8</text>
    <!-- Parallel axis at distance d above CM -->
    <line x1="110" y1="44" x2="335" y2="44" stroke="#16a34a" stroke-width="1.6"/>
    <text x="342" y="48" font-size="10" font-weight="700" fill="#15803d">Axis P: I = I_CM + Md²</text>
    <!-- Dimension arrow for 3R/8 -->
    <line x1="100" y1="116" x2="100" y2="82" stroke="#dc2626" stroke-width="1.2" marker-start="url(#rb-harr)" marker-end="url(#rb-harr)"/>
    <text x="72" y="102" font-size="10" font-weight="600" fill="#dc2626">3R/8</text>
    <!-- Note box -->
    <rect x="470" y="28" width="160" height="96" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
    <text x="550" y="48" text-anchor="middle" font-weight="700" font-size="10.5" fill="#991b1b">Key Hemisphere Fact</text>
    <text x="550" y="68" text-anchor="middle" font-size="10" fill="#7f1d1d">I_CM = I₀ − M(3R/8)²</text>
    <text x="550" y="84" text-anchor="middle" font-size="10" fill="#7f1d1d">= (83/320)MR²</text>
    <text x="550" y="106" text-anchor="middle" font-size="9.5" fill="#991b1b">If I_P = I₀, then d = 3R/8</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:3px">Figure 1: Solid hemisphere geometry showing the flat-face axis ($I_0 = \\frac{2}{5}MR^2$), CM axis at $y = 3R/8$, and a symmetric parallel axis $P$ at $y = 3R/4$.</div>
</div>

${key('For a uniform solid hemisphere, the moment of inertia about an axis through the center of the flat face $O$ and parallel to the flat face is $\\frac{2}{5}MR^2$ — the exact same formula as a full solid sphere, because cutting a sphere in half divides both $I$ and $M$ by 2!')}

<h3 data-sec="Parallel & Perpendicular Axis Theorems">2. Parallel &amp; Perpendicular Axis Theorems</h3>
${C('Two theorems let you compute $I$ about almost any shifted or orthogonal axis without re-integrating:')}

${bento(
  span(6, F('Parallel Axis (Steiner) Theorem', '$I = I_{\\text{CM}} + Md^2$', 'Valid for ANY 3D rigid body; $d$ = $\\perp$ distance between parallel axes')),
  span(6, F('Perpendicular Axis Theorem', '$I_z = I_x + I_y$', 'Valid ONLY for flat 2D planar laminae lying in the $xy$-plane'))
)}

<div class="svg-wrap" style="margin:10px 0;text-align:center">
  <svg viewBox="0 0 660 156" width="100%" style="max-width:660px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <!-- Left: Parallel Axis Theorem -->
    <rect x="8" y="6" width="314" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="165" y="25" text-anchor="middle" font-weight="700" font-size="11.5" fill="#1e293b">Parallel Axis Theorem (3D Body)</text>
    <path d="M 95 92 C 85 52, 175 38, 225 58 C 265 74, 245 118, 195 124 C 145 130, 105 120, 95 92 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <!-- CM axis -->
    <line x1="158" y1="34" x2="158" y2="138" stroke="#dc2626" stroke-width="1.8"/>
    <circle cx="158" cy="86" r="3.5" fill="#dc2626"/>
    <text x="130" y="90" font-size="10" font-weight="700" fill="#dc2626">CM</text>
    <!-- Parallel axis -->
    <line x1="222" y1="34" x2="222" y2="138" stroke="#16a34a" stroke-width="1.8"/>
    <text x="230" y="48" font-size="10" font-weight="700" fill="#15803d">Axis P</text>
    <!-- Distance d -->
    <line x1="158" y1="112" x2="222" y2="112" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
    <text x="190" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">d</text>
    <text x="165" y="142" text-anchor="middle" font-size="9.5" fill="#475569">I_P = I_CM + Md² (one axis MUST pass through CM)</text>

    <!-- Right: Perpendicular Axis Theorem -->
    <rect x="338" y="6" width="314" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="495" y="25" text-anchor="middle" font-weight="700" font-size="11.5" fill="#1e293b">Perpendicular Axis Theorem (2D Lamina)</text>
    <!-- Planar lamina in perspective -->
    <polygon points="415,108 555,108 595,72 455,72" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <!-- x, y, z axes -->
    <line x1="505" y1="90" x2="585" y2="90" stroke="#dc2626" stroke-width="1.6"/>
    <text x="592" y="94" font-size="10" font-weight="700" fill="#dc2626">x (I_x)</text>
    <line x1="505" y1="90" x2="532" y2="62" stroke="#2563eb" stroke-width="1.6"/>
    <text x="536" y="60" font-size="10" font-weight="700" fill="#2563eb">y (I_y)</text>
    <line x1="505" y1="90" x2="505" y2="34" stroke="#7c3aed" stroke-width="1.8"/>
    <text x="513" y="42" font-size="10" font-weight="700" fill="#6d28d9">z (I_z)</text>
    <circle cx="505" cy="90" r="3" fill="#0f172a"/>
    <text x="495" y="142" text-anchor="middle" font-size="9.5" fill="#475569">I_z = I_x + I_y (z ⊥ lamina; x, y lie in lamina)</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:3px">Figure 2: Parallel axis theorem applies to any 3D body; perpendicular axis theorem applies strictly to flat 2D laminae.</div>
</div>

${trap('<strong>Never apply Steiner’s theorem between two non-CM axes!</strong> Always step down to the CM first ($I_{\\text{CM}} = I_1 - Md_1^2$), then step up to the new axis ($I_2 = I_{\\text{CM}} + Md_2^2$). Also, never apply $I_z = I_x + I_y$ to a 3D sphere or cylinder (for a sphere $I_x = I_y = I_z = \\frac{2}{5}MR^2 \\neq I_x + I_y$).')}

${VS('Cavity (Subtraction) Method', 'Treat a body with a hole as a <strong>complete solid of mass $+M_1$</strong> superposed with a <strong>negative-mass patch $-M_2$</strong> at the cavity. Compute $I_{\\text{net}} = I_1 - I_2$ about the <em>same</em> axis (using Steiner’s theorem if the cavity is off-center). Remember: final mass is $M = M_1 - M_2$!', 'Stretch Rule', 'Stretching a rigid body <em>parallel</em> to the rotation axis does <strong>not</strong> change $I$ (if mass $M$ stays constant). Thus a solid cylinder of radius $R$ and length $L$ has the same $I_z = \\frac{1}{2}MR^2$ as a thin disc of the same $M$ and $R$.')}

<h3 data-sec="Inertia Tensor & Principal Axes">3. Inertia Tensor &amp; Principal Axes</h3>
${C('For general 3D rotation about a fixed point $O$, the angular momentum $\\mathbf{L}$ is <strong>not</strong> necessarily parallel to the angular velocity $\\boldsymbol{\\omega}$. Instead, they are linked by the symmetric $3\\times 3$ <strong>inertia tensor</strong> $\\mathbf{I}$:')}

${bento(
  span(12, F('Inertia Tensor Relation', '$\\mathbf{L} = \\mathbf{I}\\boldsymbol{\\omega}, \\qquad T_{\\text{rot}} = \\frac{1}{2}\\boldsymbol{\\omega}^T \\mathbf{I}\\boldsymbol{\\omega} = \\frac{1}{2}\\boldsymbol{\\omega}\\cdot\\mathbf{L}$', 'Symmetric matrix: $I_{ij} = I_{ji}$')),
  span(6, F('Diagonal Elements (Moments)', '$I_{xx} = \\int (y^2+z^2)\\,dm$', 'Similarly for $I_{yy}, I_{zz}$ (always $\\ge 0$)')),
  span(6, F('Off-Diagonal (Products)', '$I_{xy} = -\\int xy\\,dm$', 'Negative sign! Vanish along principal axes'))
)}

${DEF('Principal Axes &amp; Principal Moments', 'Because $\\mathbf{I}$ is real and symmetric, there exists an orthogonal coordinate frame (the <strong>principal axes</strong>) in which all products of inertia vanish: $\\mathbf{I} = \\operatorname{diag}(I_1, I_2, I_3)$. Finding them solves the eigenvalue equation $\\mathbf{I}\\mathbf{n} = I\\mathbf{n}$, i.e., $\\det(\\mathbf{I} - I\\mathbf{1}) = 0$.')}

<div class="svg-wrap" style="margin:10px 0;text-align:center">
  <svg viewBox="0 0 640 156" width="100%" style="max-width:640px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="rb-vec" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="rb-vecb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Inertia ellipsoid -->
    <ellipse cx="210" cy="84" rx="115" ry="52" transform="rotate(-14 210 84)" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <!-- Principal axes 1, 2, 3 -->
    <line x1="88" y1="114" x2="332" y2="54" stroke="#4338ca" stroke-width="1.4" stroke-dasharray="4,3"/>
    <text x="338" y="54" font-size="10.5" font-weight="700" fill="#4338ca">e₁ (I₁)</text>
    <line x1="194" y1="22" x2="226" y2="146" stroke="#4338ca" stroke-width="1.4" stroke-dasharray="4,3"/>
    <text x="200" y="18" font-size="10.5" font-weight="700" fill="#4338ca">e₃ (I₃)</text>
    <!-- General omega and L vectors (not parallel) -->
    <line x1="210" y1="84" x2="288" y2="34" stroke="#2563eb" stroke-width="2" marker-end="url(#rb-vecb)"/>
    <text x="292" y="34" font-size="11" font-weight="700" fill="#2563eb">ω</text>
    <line x1="210" y1="84" x2="262" y2="26" stroke="#dc2626" stroke-width="2" marker-end="url(#rb-vec)"/>
    <text x="256" y="20" font-size="11" font-weight="700" fill="#dc2626">L = Iω</text>
    <!-- Origin -->
    <circle cx="210" cy="84" r="3" fill="#0f172a"/>
    <!-- Right side summary -->
    <rect x="395" y="22" width="232" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="511" y="43" text-anchor="middle" font-weight="700" font-size="11" fill="#0f172a">Properties of I₁, I₂, I₃</text>
    <text x="410" y="64" font-size="10" fill="#334155">• Triangle inequality: I₁ + I₂ ≥ I₃</text>
    <text x="410" y="82" font-size="10" fill="#334155">• Planar lamina: I₃ = I₁ + I₂</text>
    <text x="410" y="100" font-size="10" fill="#334155">• Spherical top: I₁ = I₂ = I₃</text>
    <text x="410" y="118" font-size="10" fill="#334155">• Symmetric top: I₁ = I₂ ≠ I₃</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:3px">Figure 3: Principal axes diagonalize $\\mathbf{I}$. Along any principal axis, $\\mathbf{L} = I_k \\boldsymbol{\\omega}$ is strictly parallel to $\\boldsymbol{\\omega}$.</div>
</div>

${key('For any symmetric rigid body, any axis of rotational symmetry (and any plane of reflection symmetry) automatically defines a principal axis. For a lamina lying in the $xy$-plane, $I_{xz} = I_{yz} = 0$ automatically, so the $z$-axis is always a principal axis with $I_3 = I_1 + I_2$.')}

<h3 data-sec="Fixed-Axis Rotation & Angular Momentum Conservation">4. Fixed-Axis Rotation &amp; Angular Momentum Conservation</h3>
${C('When a rigid body rotates about a single fixed axis with constant angular acceleration $\\alpha$, the rotational kinematic equations mirror 1D linear kinematics exactly. If the net external torque along the axis vanishes ($\\tau_{\\text{ext}} = 0$), total angular momentum $L = I\\omega$ is conserved.')}

${bento(
  span(4, F('Angular Velocity', '$\\omega = \\omega_0 + \\alpha t$', 'where $\\omega_0 = 2\\pi f_0$')),
  span(4, F('Angular Displacement', '$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$', 'turns $= \\theta / (2\\pi)$')),
  span(4, F('Velocity–Angle', '$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$', 'average $\\bar{\\omega} = \\frac{\\omega_0 + \\omega}{2}$')),
  span(6, F('Torque &amp; Rotational Power', '$\\tau = I\\alpha = \\frac{dL}{dt}, \\qquad P = \\tau\\omega$', 'Work $W = \\int \\tau\\,d\\theta = \\Delta K_{\\text{rot}}$')),
  span(6, F('Angular Momentum Conservation', '$I_1\\omega_1 = I_2\\omega_2 \\implies \\frac{T_2}{T_1} = \\frac{I_2}{I_1}$', 'For uniform sphere: $T \\propto R^2$'))
)}

${trap('In percentage-change problems like “Earth’s diameter increases by 4%,” do <strong>not</strong> blindly use the linear approximation $\\Delta T/T \\approx 2\\Delta R/R = 8\\%$ when the exam asks for 2 decimal places! Use the exact ratio: $T_2 = T_1(1.04)^2 = 24 \\times 1.0816 = 25.9584 \\approx 25.96$ hours (linear gives $25.92$ hours, which falls outside the NAT tolerance).')}

<h3 data-sec="Rolling Without Slipping (Inclined Plane)">5. Rolling Without Slipping (Inclined Plane)</h3>
${C('A circular body of mass $M$, radius $R$, and radius of gyration $k$ rolling <strong>without slipping</strong> down an incline of angle $\\theta$ satisfies the kinematic constraint $v_{\\text{CM}} = \\omega R$ and $a_{\\text{CM}} = \\alpha R$. Static friction $f_s$ does <em>zero</em> work because the instantaneous point of contact is at rest.')}

<div class="svg-wrap" style="margin:10px 0;text-align:center">
  <svg viewBox="0 0 640 165" width="100%" style="max-width:640px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="rb-fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="rb-fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Inclined plane -->
    <polygon points="80,145 500,145 80,25" fill="#f1f5f9" stroke="#334155" stroke-width="1.6"/>
    <!-- Angle theta -->
    <path d="M 445 145 A 55 55 0 0 0 451 131" fill="none" stroke="#334155" stroke-width="1.4"/>
    <text x="430" y="138" font-size="11" font-weight="700" fill="#0f172a">θ</text>
    <!-- Rolling wheel on slope (approx angle 16 deg) -->
    <circle cx="265" cy="48" r="34" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
    <circle cx="265" cy="48" r="3" fill="#0f172a"/>
    <!-- Normal force N -->
    <line x1="256" y1="81" x2="241" y2="30" stroke="#16a34a" stroke-width="1.8" marker-end="url(#rb-fb)"/>
    <text x="234" y="24" font-size="10.5" font-weight="700" fill="#15803d">N</text>
    <!-- Weight Mg straight down -->
    <line x1="265" y1="48" x2="265" y2="115" stroke="#dc2626" stroke-width="2" marker-end="url(#rb-fa)"/>
    <text x="272" y="114" font-size="10.5" font-weight="700" fill="#dc2626">Mg</text>
    <!-- Static friction f_s up slope -->
    <line x1="256" y1="81" x2="206" y2="67" stroke="#7c3aed" stroke-width="2" marker-end="url(#rb-fa)"/>
    <text x="184" y="64" font-size="10.5" font-weight="700" fill="#6d28d9">f_s</text>
    <!-- Velocity v_CM down slope -->
    <line x1="265" y1="48" x2="328" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#rb-fb)"/>
    <text x="334" y="70" font-size="10.5" font-weight="700" fill="#2563eb">v_CM, a</text>
    <!-- Rotation arc omega -->
    <path d="M 284 26 A 28 28 0 0 1 293 48" fill="none" stroke="#0f172a" stroke-width="1.4" marker-end="url(#rb-fb)"/>
    <text x="297" y="34" font-size="10.5" font-weight="700" fill="#0f172a">ω</text>
    <!-- Equations box -->
    <rect x="440" y="16" width="188" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="534" y="35" text-anchor="middle" font-weight="700" font-size="10.5" fill="#0f172a">Equations of Motion</text>
    <text x="452" y="54" font-size="10" fill="#334155">Mg sinθ − f_s = Ma</text>
    <text x="452" y="72" font-size="10" fill="#334155">f_s R = Iα = (Mk²)(a/R)</text>
    <text x="452" y="90" font-size="10" font-weight="700" fill="#1d4ed8">a = g sinθ / (1 + k²/R²)</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:3px">Figure 4: Free-body diagram for pure rolling down an inclined plane. Only static friction $f_s$ provides torque about the CM.</div>
</div>

${T(['Body', '$\\beta = k^2/R^2$', 'Acceleration $a$', 'Speed at bottom ($h$)', 'Friction $f_s$', 'Min. $\\mu_s$'], [
  ['Ring / Hollow cylinder', '$1$', '$\\frac{1}{2}g\\sin\\theta$', '$\\sqrt{gh}$', '$\\frac{1}{2}Mg\\sin\\theta$', '$\\frac{1}{2}\\tan\\theta$'],
  ['Hollow sphere', '$\\frac{2}{3}$', '$\\frac{3}{5}g\\sin\\theta$', '$\\sqrt{\\frac{6}{5}gh}$', '$\\frac{2}{5}Mg\\sin\\theta$', '$\\frac{2}{5}\\tan\\theta$'],
  ['Disc / Solid cylinder', '$\\frac{1}{2}$', '$\\frac{2}{3}g\\sin\\theta$', '$\\sqrt{\\frac{4}{3}gh}$', '$\\frac{1}{3}Mg\\sin\\theta$', '$\\frac{1}{3}\\tan\\theta$'],
  ['Solid sphere', '$\\frac{2}{5}$', '$\\frac{5}{7}g\\sin\\theta$', '$\\sqrt{\\frac{10}{7}gh}$', '$\\frac{2}{7}Mg\\sin\\theta$', '$\\frac{2}{7}\\tan\\theta$'],
])}

${key('<strong>Race down an incline:</strong> Smaller $k^2/R^2$ wins! Order from fastest to slowest: <strong>Solid sphere</strong> ($2/5$) &gt; <strong>Disc / Solid cylinder</strong> ($1/2$) &gt; <strong>Hollow sphere</strong> ($2/3$) &gt; <strong>Ring / Hollow cylinder</strong> ($1$). Note that total KE splits as $K_{\\text{rot}}/K_{\\text{total}} = \\frac{\\beta}{1+\\beta}$.')}

<h3 data-sec="Euler Equations, Gyroscope & Precession">6. Euler Equations, Gyroscope &amp; Precession</h3>
${C('In the body-fixed <strong>principal-axis frame</strong> rotating with angular velocity $\\boldsymbol{\\omega} = (\\omega_1, \\omega_2, \\omega_3)$, the torque equation $\\boldsymbol{\\tau} = (d\\mathbf{L}/dt)_{\\text{body}} + \\boldsymbol{\\omega}\\times\\mathbf{L}$ yields <strong>Euler’s equations</strong>:')}

${bento(
  span(12, F('Euler’s Equations (Principal Axes)', '$I_1\\dot{\\omega}_1 - (I_2 - I_3)\\omega_2\\omega_3 = \\tau_1, \\quad I_2\\dot{\\omega}_2 - (I_3 - I_1)\\omega_3\\omega_1 = \\tau_2, \\quad I_3\\dot{\\omega}_3 - (I_1 - I_2)\\omega_1\\omega_2 = \\tau_3$', 'Exact nonlinear ODEs for any 3D rigid body')),
  span(6, F('Torque-Free Symmetric Top ($I_1 = I_2$)', '$\\Omega_b = \\frac{I_3 - I_1}{I_1}\\omega_3$', 'Body precession frequency around symmetry axis')),
  span(6, F('Steady Gyroscopic Precession', '$\\Omega_p = \\frac{\\tau}{L_s} = \\frac{Mgl}{I_3\\omega_s}$', 'Valid in the fast-spin limit $I_3\\omega_s \\gg I_1\\Omega_p$'))
)}

<div class="svg-wrap" style="margin:10px 0;text-align:center">
  <svg viewBox="0 0 640 162" width="100%" style="max-width:640px;display:block;margin:0 auto" font-family="system-ui,-apple-system,sans-serif" font-size="11">
    <defs>
      <marker id="rb-ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="rb-gb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Vertical z-axis -->
    <line x1="180" y1="14" x2="180" y2="148" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
    <!-- Precession arc around z-axis -->
    <ellipse cx="180" cy="36" rx="48" ry="12" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="234" y="34" font-size="10.5" font-weight="700" fill="#15803d">Ω_p (precession)</text>
    <!-- Pivot O -->
    <circle cx="180" cy="138" r="4" fill="#0f172a"/>
    <text x="164" y="149" font-size="10.5" font-weight="700" fill="#0f172a">O</text>
    <!-- Tilted symmetry axis / rod -->
    <line x1="180" y1="138" x2="278" y2="56" stroke="#334155" stroke-width="2.2"/>
    <!-- Spinning disc at CM -->
    <ellipse cx="242" cy="86" rx="14" ry="38" transform="rotate(-40 242 86)" fill="#dbeafe" stroke="#1e40af" stroke-width="1.8"/>
    <!-- Weight Mg -->
    <line x1="242" y1="86" x2="242" y2="136" stroke="#dc2626" stroke-width="1.8" marker-end="url(#rb-ga)"/>
    <text x="248" y="132" font-size="10.5" font-weight="700" fill="#dc2626">Mg</text>
    <!-- Spin L vector -->
    <line x1="242" y1="86" x2="296" y2="41" stroke="#2563eb" stroke-width="2" marker-end="url(#rb-gb)"/>
    <text x="302" y="42" font-size="10.5" font-weight="700" fill="#2563eb">L ≈ I₃ω_s</text>
    <!-- Distance l label -->
    <text x="214" y="118" font-size="10" font-weight="700" fill="#334155">l</text>
    <!-- Info box -->
    <rect x="385" y="22" width="242" height="114" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
    <text x="506" y="43" text-anchor="middle" font-weight="700" font-size="11" fill="#713f12">Gyroscope &amp; Stability Rules</text>
    <text x="400" y="64" font-size="10" fill="#713f12">• Torque τ = r × Mg is horizontal,</text>
    <text x="408" y="78" font-size="10" fill="#713f12">perpendicular to L → rotates L</text>
    <text x="400" y="96" font-size="10" fill="#713f12">• Ω_p = Mgl / (I₃ω_s) (independent of θ)</text>
    <text x="400" y="114" font-size="10" fill="#713f12">• Asymmetric top (I₁ &lt; I₂ &lt; I₃): stable</text>
    <text x="408" y="128" font-size="10" fill="#713f12">about I₁ &amp; I₃; unstable about I₂</text>
  </svg>
  <div style="font-size:10px;color:#475569;margin-top:3px">Figure 5: Steady precession of a spinning gyroscope. Gravity creates a horizontal torque $\\boldsymbol{\\tau} = \\boldsymbol{\\Omega}_p \\times \\mathbf{L}$.</div>
</div>

<h3 data-sec="Compound (Physical) Pendulum">7. Compound (Physical) Pendulum</h3>
${C('Any rigid body pivoted at a point $P$ at distance $d$ from its center of mass executes small oscillations under gravity with restoring torque $\\tau = -Mgd\\sin\\theta \\approx -Mgd\\theta$.')}

${bento(
  span(6, F('Time Period &amp; Equivalent Length', '$T = 2\\pi\\sqrt{\\frac{I_P}{Mgd}} = 2\\pi\\sqrt{\\frac{d + k_{\\text{CM}}^2/d}{g}}$', '$L_{\\text{eq}} = d + k_{\\text{CM}}^2/d$')),
  span(6, F('Minimum Time Period', '$T_{\\min} = 2\\pi\\sqrt{\\frac{2k_{\\text{CM}}}{g}} \\quad \\text{at } d = k_{\\text{CM}}$', 'Two conjugate points satisfy $d_1 d_2 = k_{\\text{CM}}^2$'))
)}

${key('For a uniform rod of length $L$ pivoted at one end: $I_P = \\frac{1}{3}ML^2$ and $d = \\frac{L}{2}$, so $L_{\\text{eq}} = \\frac{2}{3}L$ and $T = 2\\pi\\sqrt{\\frac{2L}{3g}}$. Its minimum time period occurs at $d = k_{\\text{CM}} = \\frac{L}{\\sqrt{12}}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. IIT JAM PH 2025 Q41 (NAT) — Equal Moment of Inertia Cylinders',
  'Two solid cylinders of the same density $\\rho$ have the same moment of inertia about their respective principal (symmetry) axes. The length of the second cylinder is $L_2 = 16 L_1$. If $R_1 = 4\\text{ cm}$, find $R_2$ (in cm).',
  'Mass of a solid cylinder is $M = \\rho \\pi R^2 L$. Its moment of inertia about its symmetry axis is:<br/>$I = \\frac{1}{2}MR^2 = \\frac{1}{2}\\pi\\rho R^4 L$.<br/>Setting $I_1 = I_2$ with equal density $\\rho$:<br/>$R_1^4 L_1 = R_2^4 L_2 \\implies R_2^4 = R_1^4 \\frac{L_1}{L_2} = \\frac{R_1^4}{16}$.<br/>Taking the fourth root: $R_2 = \\frac{R_1}{2} = \\frac{4}{2} = \\mathbf{2\\text{ cm}}$.')}

${ex('2. IIT JAM PH 2024 Q45 (NAT) — Solid Hemisphere Axis Distance',
  'The moment of inertia of a solid hemisphere (mass $M$, radius $R$) about an axis passing through the hemisphere and parallel to its flat surface is $\\frac{2}{5}MR^2$. Find the distance of this axis from the CM (in units of $R$).',
  'The flat-face diameter axis (at $y = 0$) has $I_0 = \\frac{2}{5}MR^2$, and the CM lies at $y_{\\text{CM}} = \\frac{3}{8}R = 0.375R$.<br/>By the parallel axis theorem, $I_{\\text{CM}} = I_0 - Md_{\\text{CM}}^2$.<br/>Any parallel axis at distance $d$ from the CM has $I = I_{\\text{CM}} + Md^2 = I_0$ whenever $d = d_{\\text{CM}} = \\frac{3}{8}R = \\mathbf{0.375R}$ (rounds to $0.38R$).<br/><em>(The axis is either the flat-face axis itself or the parallel axis through the hemisphere at $y = \\frac{3}{4}R$.)</em>')}

${ex('3. IIT JAM PH 2022 Q26 (MCQ) — Non-Uniform Square Lamina',
  'A square laminar sheet of side $a$ and mass $M$ lies in the first quadrant ($0\\le x\\le a, 0\\le y\\le a$) with surface density $\\sigma(x) = \\sigma_0\\left(1 - \\frac{x}{a}\\right)$. Find its moment of inertia about the $y$-axis.',
  'Mass element: $dm = \\sigma_0\\left(1 - \\frac{x}{a}\\right)a\\,dx$.<br/>Total mass: $M = \\sigma_0 a \\int_0^a \\left(1 - \\frac{x}{a}\\right)dx = \\frac{1}{2}\\sigma_0 a^2 \\implies \\sigma_0 = \\frac{2M}{a^2}$.<br/>Moment of inertia about $y$-axis:<br/>$I_y = \\int_0^a x^2\\,dm = \\sigma_0 a \\int_0^a \\left(x^2 - \\frac{x^3}{a}\\right)dx = \\sigma_0 a \\left(\\frac{a^3}{3} - \\frac{a^3}{4}\\right) = \\frac{\\sigma_0 a^4}{12} = \\mathbf{\\frac{1}{6}Ma^2}$.')}

${ex('4. IIT JAM PH 2021 Q29 (MCQ) — Non-Uniform Circular Disc',
  'A thin circular disc lying in the $xy$-plane has surface mass density $\\sigma(r) = \\sigma_0\\left(1 - \\frac{r^2}{R^2}\\right)$ for $r \\le R$. Find its moment of inertia about the $z$-axis through its center.',
  'Ring element: $dm = \\sigma(r)(2\\pi r\\,dr)$.<br/>Total mass: $M = 2\\pi\\sigma_0 \\int_0^R \\left(r - \\frac{r^3}{R^2}\\right)dr = 2\\pi\\sigma_0\\left(\\frac{R^2}{2} - \\frac{R^2}{4}\\right) = \\frac{\\pi\\sigma_0 R^2}{2} \\implies \\sigma_0 = \\frac{2M}{\\pi R^2}$.<br/>Moment of inertia about $z$-axis:<br/>$I_z = 2\\pi\\sigma_0 \\int_0^R \\left(r^3 - \\frac{r^5}{R^2}\\right)dr = 2\\pi\\sigma_0\\left(\\frac{R^4}{4} - \\frac{R^4}{6}\\right) = \\frac{\\pi\\sigma_0 R^4}{6} = \\mathbf{\\frac{1}{3}MR^2}$.')}

${ex('5. IIT JAM PH 2019 Q57 (NAT) — Expanding Earth (L Conservation)',
  'If the diameter of the Earth is increased by $4\\%$ without changing its mass, what is the new length of the day (in hours)? Take original day $= 24\\text{ h}$.',
  'Since no external torque acts on the Earth, $L = I\\omega = \\text{const}$. For a uniform sphere, $I = \\frac{2}{5}MR^2 \\propto R^2$, so the rotation period scales as $T = \\frac{2\\pi}{\\omega} \\propto R^2$.<br/>A $4\\%$ increase in diameter means $R_2 = 1.04 R_1$:<br/>$T_2 = T_1(1.04)^2 = 24 \\times 1.0816 = 25.9584 \\approx \\mathbf{25.96\\text{ hours}}$.')}

${ex('6. IIT JAM PH 2018 Q22 (MCQ) — Principal Moments of Annular Disc',
  'A uniform circular disc of radius $R_1$ has a concentric hole of radius $R_2 &lt; R_1$. If its total mass is $M$, find its three principal moments of inertia.',
  'Let $\\sigma = \\frac{M}{\\pi(R_1^2 - R_2^2)}$. Using subtraction about the symmetry ($z$) axis:<br/>$I_z = \\frac{\\pi\\sigma}{2}(R_1^4 - R_2^4) = \\frac{M}{2(R_1^2 - R_2^2)}(R_1^2 - R_2^2)(R_1^2 + R_2^2) = \\frac{1}{2}M(R_1^2 + R_2^2)$.<br/>By symmetry and the perpendicular axis theorem ($I_x = I_y$, $I_x + I_y = I_z$):<br/>$I_1 = I_2 = \\mathbf{\\frac{1}{4}M(R_1^2 + R_2^2)}, \\qquad I_3 = \\mathbf{\\frac{1}{2}M(R_1^2 + R_2^2)}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM PH hall', [
  '<strong>Non-uniform mass density:</strong> Always compute $M = \\int dm$ first to eliminate $\\lambda_0, \\sigma_0, \\rho_0$ before quoting $I$ in terms of $M$.',
  '<strong>Solid hemisphere:</strong> Memorize $y_{\\text{CM}} = \\frac{3}{8}R$ and $I_0 = \\frac{2}{5}MR^2$ about the flat-face axis.',
  '<strong>Axis theorems:</strong> Steiner’s shift $I = I_{\\text{CM}} + Md^2$ <em>must</em> involve the CM; $I_z = I_x + I_y$ is strictly for 2D laminae.',
  '<strong>Principal axes:</strong> Products of inertia $I_{xy} = -\\int xy\\,dm$ vanish; for a lamina, $I_3 = I_1 + I_2$.',
  '<strong>Exact % change in NAT:</strong> Use $(1 + \\epsilon)^2$ directly for $T \\propto R^2$ instead of the rough linear approximation.',
  '<strong>Rolling race:</strong> Solid sphere ($2/5$) &gt; Disc ($1/2$) &gt; Hollow sphere ($2/3$) &gt; Ring ($1$).',
  '<strong>Gyroscope &amp; Pendulum:</strong> Precession $\\Omega_p = Mgl/(I_3\\omega_s)$; compound pendulum $T_{\\min}$ occurs at $d = k_{\\text{CM}}$.',
])}
{{CTA}}`
