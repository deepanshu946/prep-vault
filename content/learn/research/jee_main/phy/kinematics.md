---
chapter: kinematics
name: Kinematics
nta_topics: ["The frame of reference, motion in a straight line, speed and velocity, uniform and non-uniform motion (confirmed opening, Careers360 mirror), average speed and instantaneous velocity, uniformly accelerated motion, velocity-time and position-time graphs, relations for uniformly accelerated motion; scalars and vectors, vector addition and subtraction, scalar and vector products, unit vector, resolution of a vector; relative velocity, motion in a plane, projectile motion, uniform circular motion (rest recalled, verify)"]
ncert: ["XI: Motion in a Straight Line", "XI: Motion in a Plane"]
reference_books: ["HC Verma Vol 1: Physics and Mathematics; Rest and Motion: Kinematics"]
tier: medium
confidence: high
---
The finished sheet is `tools/notes/sheets/phy-kinematics.mjs`; this brief only records syllabus and PYQ evidence for it.

## Subtopics (revision order)
- motion-1d: graphs, constant-acceleration equations, calculus with $x(t)$, $v(x)$, free fall.
- motion-2d-projectile: vectors (dot and cross products, resolution), motion in a plane, projectile on level ground, trajectory equation, projectile from a height or onto steps.
- relative-motion: river crossing, rain-umbrella, trains on parallel tracks.
- circular-kinematics: angular speed, centripetal and tangential acceleration.

## Must-know formulas
The sheet already holds them (suvat, $x$-$t$ and $v$-$t$ graphs, projectile $T,H,R$, trajectory, relative velocity, $a_c=v^2/r$). Additions worth checking the sheet for:
- **Trajectory read-off**: $y=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}$, so for $y=ax-bx^2$: $\tan\theta=a$, $u^2\cos^2\theta=\frac{g}{2b}$ (jee_main-20190412s1-q02).
- **Same range at two angles**: $t_1t_2=\frac{2R}{g}$ (complementary angles, jee_main-20190412s1-q03).
- **Zero acceleration from $x(t)$**: set $\ddot x=0$ and substitute into $\dot x$ (jee_main-20190409s2-q02, jee_main-20240129s2-q02).
- **Vector magnitude from sums**: $|\vec A+\vec B|^2=A^2+B^2+2\vec A\cdot\vec B$ (jee_main-20190408s2-q01).

## Common traps
- Distance vs displacement for a particle that reverses (find where $v=0$ first).
- River: to cross straight across, head upstream at $\sin\alpha=v_{river}/v_{swimmer}$ (angle with the flow is $90^\circ+\alpha$); for the shortest time head straight across.
- Clock-hand questions: convert to arc length with each hand's own $\omega$.

## How JEE Main asks it
Single-step MCQ and integer: $x(t)$ calculus, graph reading (many image-only), projectile range or height ratios, trajectory equation, relative velocity of trains or rain, river crossing, stairs projectile. Vector-algebra questions also land here.

## PYQ evidence
80 tagged (2019/2024/2025/2026): motion-2d-projectile 38, motion-1d 31, relative-motion 9, circular-kinematics 2. Tags are noisy: pure vector questions and some 1D $x(t)$ questions sit under motion-2d-projectile, and a braking-bus question under relative-motion.
- jee_main-20190412s1-q02: "The trajectory of a projectile near the surface of the earth is given as $y = 2x - 9x^2$. If it were launched at an angle $\theta_0$ with speed $v_0$ then $g = 10 \, m s^{-2}$:"
- jee_main-20240129s1-q21: "A ball rolls off the top of a stairway with horizontal velocity u. The steps are 0.1 m high and 0.1 m wide. The minimum velocity u with which that ball just hits the step 5 of the stairway will be $\sqrt{x}$ m s$^{-1}$..."
- jee_main-20190409s1-q03: "The stream of a river is flowing with a speed of $2 \, km \, h^{-1}$. A swimmer can swim at a speed of $4 \, km \, h^{-1}$. The direction of the swimmer with respect to the flow of the river, to cross the river straight,..."
- jee_main-20240201s2-q02: "Train A is moving along two parallel rail tracks towards north with 72 km h$^{-1}$ and train B is moving towards south with speed 108 km h$^{-1}$. Velocity of train B with respect to A and velocity of ground with respect..."

## Figures worth drawing
Already in the sheet. Possibly add the stairs-projectile sketch if a page has room.

## Needs verification
- NTA wording after the first clause was recalled.
- Gap in the finished sheet (checked by grep): `phy-kinematics.mjs` has no vector-algebra content (dot and cross products, resolution, unit vector), although NTA lists these under this unit and PYQs ask them (jee_main-20190408s2-q01). Suggest a small vectors card: $\vec A\cdot\vec B=AB\cos\theta$, $|\vec A\times\vec B|=AB\sin\theta$, $|\vec A+\vec B|^2=A^2+B^2+2AB\cos\theta$, $\hat A=\vec A/A$, components $A\cos\theta$ and $A\sin\theta$.
