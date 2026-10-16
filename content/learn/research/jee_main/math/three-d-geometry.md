---
chapter: three-d-geometry
name: Three-Dimensional Geometry
nta_topics: ["Unit 12 Three dimensional geometry: coordinates of a point in space, the distance between two points (eSaral); section formula, direction ratios and direction cosines, and the angle between two intersecting lines; skew lines, the shortest distance between them, and its equation (eSaral); equations of a line (recalled, verify). Planes recalled as removed in the 2024 revision (verify)."]
ncert: ["XI: Introduction to Three Dimensional Geometry", "XII: Three Dimensional Geometry"]
reference_books: ["Cengage (G. Tewani) Vectors and 3D Geometry: Three-Dimensional Geometry", "R.D. Sharma (Class XII): Direction Cosines and Direction Ratios; Straight Line in Space; The Plane"]
tier: medium
confidence: high
---
## Subtopics (revision order)
(Our taxonomy has one subtopic, `lines-planes`; the sheet should split it as below.)
- Points: distance, section formula, centroid.
- Direction cosines and ratios, angle between lines.
- Equations of a line (vector and Cartesian), point on a line in parametric form.
- Foot of perpendicular, distance and image of a point in a line.
- Skew/parallel/intersecting lines, shortest distance, point of intersection.
- Planes (short, flagged as possibly out of syllabus).

## Must-know formulas
### Points
**Distance**: $PQ=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$.
**Section** ($m:n$ internal): $\left(\frac{mx_2+nx_1}{m+n},\frac{my_2+ny_1}{m+n},\frac{mz_2+nz_1}{m+n}\right)$. Ratio in which plane $z=0$ ($xy$-plane) divides $PQ$: $-z_1:z_2$.
**Centroid of triangle**: average of the three vertices.

### Direction cosines and ratios
**DCs** $l,m,n$: $l^2+m^2+n^2=1$; from DRs $(a,b,c)$: $l=\frac{a}{\sqrt{a^2+b^2+c^2}}$ etc.
**DRs of line through $P,Q$**: $(x_2-x_1,\ y_2-y_1,\ z_2-z_1)$.
**Angle between lines** with DRs $(a_i,b_i,c_i)$: $\cos\theta=\frac{|a_1a_2+b_1b_2+c_1c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}$; perpendicular iff $a_1a_2+b_1b_2+c_1c_2=0$; parallel iff $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$.
**Angles with axes** $\alpha,\beta,\gamma$: $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$, equivalently $\sin^2\alpha+\sin^2\beta+\sin^2\gamma=2$. Check: line along $x$-axis: $1+0+0=1$; $0+1+1=2$.

### Lines
**Vector form**: $\vec r=\vec a+\lambda\vec b$. **Cartesian**: $\frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}=\lambda$, general point $(x_1+a\lambda,\ y_1+b\lambda,\ z_1+c\lambda)$.
**Through two points**: $\frac{x-x_1}{x_2-x_1}=\frac{y-y_1}{y_2-y_1}=\frac{z-z_1}{z_2-z_1}$.
**Distance of point $P$ from line $\vec r=\vec a+\lambda\vec b$**: $d=\frac{|(\vec p-\vec a)\times\vec b|}{|\vec b|}$. Check PYQ jee_main-20260405s1-q13: $P(5,6,7)$, $A(2,5,2)$, $\vec b=(2,3,4)$: $(3,1,5)\times(2,3,4)=(-11,-2,7)$, $d^2=\frac{174}{29}=6$.
**Foot of perpendicular**: $F=\vec a+\lambda\vec b$ with $(\vec F-\vec p)\cdot\vec b=0\Rightarrow\lambda=\frac{(\vec p-\vec a)\cdot\vec b}{|\vec b|^2}$. **Image**: $P'=2F-P$.
**Shortest distance, skew lines** $\vec r=\vec a_1+\lambda\vec b_1$, $\vec r=\vec a_2+\mu\vec b_2$: $d=\frac{\left|(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)\right|}{|\vec b_1\times\vec b_2|}$.
**Parallel lines** ($\vec b_1\parallel\vec b_2=\vec b$): $d=\frac{|(\vec a_2-\vec a_1)\times\vec b|}{|\vec b|}$.
**Intersect / coplanar**: $(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)=0$, i.e. $\begin{vmatrix}x_2-x_1&y_2-y_1&z_2-z_1\\a_1&b_1&c_1\\a_2&b_2&c_2\end{vmatrix}=0$ (and lines not parallel).
Check SD on PYQ jee_main-20260406s2-q14: $\vec b_1=(1,2,-3)$, $\vec b_2=(2,4,-5)$, $\vec b_1\times\vec b_2=(2,-1,0)$, $\vec a_2-\vec a_1=(-6,3,3)$, dot $=-15$, $d=\frac{15}{\sqrt5}=3\sqrt5$.

### Planes (keep short; syllabus status uncertain)
**General**: $ax+by+cz+d=0$, normal $(a,b,c)$; **normal form** $\vec r\cdot\hat n=p$; **intercept** $\frac xa+\frac yb+\frac zc=1$.
**Distance of point**: $\frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$; between parallel planes $\frac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}}$.
**Angle between planes**: angle between normals; **line and plane**: $\sin\phi=\frac{|\vec b\cdot\vec n|}{|\vec b||\vec n|}$.
**Plane through three points**: $\begin{vmatrix}x-x_1&y-y_1&z-z_1\\x_2-x_1&y_2-y_1&z_2-z_1\\x_3-x_1&y_3-y_1&z_3-z_1\end{vmatrix}=0$.
**Plane containing two intersecting lines**: normal $\vec b_1\times\vec b_2$ through $\vec a_1$.

## Standard results and shortcuts
- A point on the $xy$-plane has $z=0$: set the parametric $z$ to 0 to find where a line meets it.
- Projection of segment $PQ$ on a line with DCs $l,m,n$: $|l(x_2-x_1)+m(y_2-y_1)+n(z_2-z_1)|$.
- Lines with proportional DRs and a common point are the same line.
- If $\vec b_1\times\vec b_2=\vec0$, use the parallel-line formula, not the skew one (division by zero).
- Distance of $(x_1,y_1,z_1)$ from the $x$-axis: $\sqrt{y_1^2+z_1^2}$.
- A direction making equal angles with all three axes: DCs $\pm\frac{1}{\sqrt3}(1,1,1)$.

## Method templates
1. **Point of intersection of two lines**: write both general points with parameters $\lambda,\mu$, equate two coordinates to solve, check the third (if it fails, lines are skew).
2. **Foot / image / distance of a point from a line**: general point $F(\lambda)$, impose $\overrightarrow{PF}\cdot\vec b=0$, solve for $\lambda$; image $=2F-P$; distance $=|PF|$ (or the cross-product formula when only distance is asked).
3. **Shortest distance**: compute $\vec b_1\times\vec b_2$ once, dot with $\vec a_2-\vec a_1$, divide. If a parameter is unknown and lines "intersect", set the triple product to zero.
4. **Lines given in unusual form** (e.g. $\frac{7-z}{2}$ or two-plane form): rewrite to $\frac{z-7}{-2}$ before reading DRs; for two planes, DRs $=\vec n_1\times\vec n_2$.
5. **Unknown parameters with an image condition**: use the midpoint lies on the line and $\overrightarrow{PP'}\perp\vec b$ (two equations).
6. **Angle conditions**: use DC identities ($\sum\cos^2=1$) to get the missing angle.

## Common traps and misconceptions
- $\frac{x-6}{3}=\frac{y-7}{2}=\frac{7-z}{2}$ has DRs $(3,2,-2)$, not $(3,2,2)$ (PYQ jee_main-20260122s1-q04).
- Coplanar-determinant zero with parallel direction vectors does not mean the lines intersect; they may be distinct parallels.
- Use $|\cdot|$ in angle and distance formulas; the dot product can be negative.
- DRs are not unique, DCs are (up to sign); never add DRs of different lines without normalising when the question is about bisectors.
- The SD formula needs one point on each line; a point read with the wrong sign in $(x+2)$ form gives a wrong vector.

## How JEE Main asks it
Almost all items are about lines: shortest distance between skew lines, point of intersection, foot/image of a point in a line, distance of a point from a line, and unknown parameters from "lines intersect" or "image lies on ...". Answers are often asked as $d^2$ or $d^2+6$ to give an integer.

## PYQ evidence
97 tagged, all in `lines-planes`. Stems mentioning "plane": 2019: 8, 2024: 1, 2025: 2, 2026: 2 (the recent ones are mostly "$xy$-plane" intersections), consistent with planes being dropped.
- jee_main-20260406s2-q14: "The shortest distance between the lines $\dfrac{x - 4}{1} = \dfrac{y - 3}{2} = \dfrac{z - 2}{-3}$ and $\dfrac{x + 2}{2} = \dfrac{y - 6}{4} = \dfrac{z - 5}{-5}$ is :"
- jee_main-20260405s1-q13: "The square of the distance of the point $P(5, 6, 7)$ from the line $\dfrac{x - 2}{2} = \dfrac{y - 5}{3} = \dfrac{z - 2}{4}$ is equal to:"
- jee_main-20260402s1-q13: "If the point of intersection of the lines $\frac{x+1}{3} = \frac{y+a}{5} = \frac{z+b+1}{7}$ and $\frac{x-2}{1} = \frac{y-b}{4} = \frac{z-2a}{7}$ lies on $xy$-plane, then the value of $a + b$ is:"
- jee_main-20260405s2-q15: "If the distance of the point $(a, 2, 5)$ from the image of the point $(1, 2, 7)$ in the line $\frac{x}{1} = \frac{y - 1}{1} = \frac{z - 2}{2}$ is 4, then the sum of all possible values of $a$ is equal to :"

## Figures worth drawing
- Two skew lines with the common perpendicular segment and $\vec a_2-\vec a_1$ projected on $\vec b_1\times\vec b_2$.
- Point, its foot $F$ on a line and its image $P'$ (midpoint picture).
- Box showing DCs as cosines of angles with the axes.

## Needs verification
- Whether planes are in the current NTA syllabus (recalled as removed from 2024; 2019 papers had many plane questions). Writer should keep the plane box small and labelled.
- jee_main-20260122s1-q04 (3D image of a point) is tagged coordinate-geometry/straight-lines; count above excludes it.
