---
chapter: rotational-motion
name: Rotational Motion
nta_topics: ["Rotational Motion: centre of mass of a two-particle system, centre of mass of a rigid body; basic concepts of rotational motion; moment of a force, torque, angular momentum, conservation of angular momentum and its applications; moment of inertia, radius of gyration, values of moments of inertia for simple geometrical objects, parallel and perpendicular axes theorems and their applications; equilibrium of rigid bodies, rigid body rotation and equations of rotational motion, comparison of linear and rotational motions (recalled, verify)"]
ncert: ["XI: System of Particles and Rotational Motion"]
reference_books: ["Vol 1: Centre of Mass, Linear Momentum, Collision; Rotational Mechanics"]
tier: medium
confidence: high
---
## Subtopics
- Centre of mass.
- Moment of inertia: standard bodies, parallel/perpendicular axis.
- Torque, angular momentum, conservation.
- Rolling without slipping, incline.
- Rigid-body equilibrium.

## Must-know formulas
**CM** — $\vec r_{cm}=\frac{\sum m_i\vec r_i}{\sum m_i}$
**MI table (about symmetry axis through centre)** — ring $MR^2$; disc $\tfrac12MR^2$; solid sphere $\tfrac25MR^2$; hollow sphere $\tfrac23MR^2$; rod (centre, ⊥) $\tfrac1{12}ML^2$; rod (end) $\tfrac13ML^2$; solid cylinder $\tfrac12MR^2$.
**Parallel axis** — $I=I_{cm}+Md^2$
**Perpendicular axis** — $I_z=I_x+I_y$ — planar (lamina) bodies only.
**Radius of gyration** — $I=MK^2$
**Torque** — $\vec\tau=\vec r\times\vec F=I\alpha$ (fixed axis)
**Angular momentum** — $\vec L=\vec r\times\vec p$; $L=I\omega$; $\vec\tau=d\vec L/dt$
**Rotational KE** — $K=\tfrac12I\omega^2=\frac{L^2}{2I}$
**Work/power** — $W=\int\tau\,d\theta$, $P=\tau\omega$
**Rolling KE** — $K=\tfrac12Mv^2\left(1+\frac{K^2}{R^2}\right)$, $v=\omega R$
**Rolling down incline** — $a=\frac{g\sin\theta}{1+K^2/R^2}$; min $\mu=\frac{\tan\theta}{1+R^2/K^2}$

## Standard results and shortcuts
- Order of arrival down incline: solid sphere, disc/cylinder, hollow sphere, ring (smaller $K^2/R^2$ first). Independent of mass and radius.
- Height reached rolling up: $h=\frac{v^2}{2g}(1+K^2/R^2)$.
- No external torque: $I_1\omega_1=I_2\omega_2$ (beads sliding on rod, person on turntable); KE not conserved generally.
- Disc ring/cut-out: subtract MI with parallel axis.

## Common traps
- Perpendicular-axis theorem fails for 3D bodies.
- Parallel-axis must start from the CM axis.
- Rolling friction direction depends on the force; on incline static friction acts up the slope.

## How JEE Main asks it
MCQ/integer: MI of composite/cut bodies, angular momentum conservation with beads, rolling incline ratios, K(θ) given find torque.

## PYQ evidence
82 tagged: moment-of-inertia 32, torque-angular-momentum 25, rolling 16, centre-of-mass 6, rigid-body-equilibrium 3.
- jee_main-20190409s1-q07: "The following bodies are made to roll up (without slipping) the same inclined plane from a horizontal plane: (i) a ring of radius R, (ii) a solid cylinder of radius $\frac{R}{2}$ and (iii) a sol..."
- jee_main-20190409s2-q06: "A thin smooth rod of length L and mass M is rotating freely with angular speed $\omega_{0}$ about an axis perpendicular to the rod and passing through center. Two beads of mass m..."
- jee_main-20190409s2-q07: "Moment of inertia of a body about a given axis is $1.5 \, kg \, m^2$. Initially the body is at rest. In order to produce a rotational kinetic energy of 1200 J, the angular acceleration..."

## Figures worth drawing
- MI table with axis sketches; rolling body on incline with friction; parallel/perpendicular axis sketch.

## Needs verification
- NTA wording (recalled).
