---
chapter: coordinate-geometry
name: Coordinate Geometry
nta_topics: ["Unit 11 Co-ordinate geometry: Cartesian system of rectangular coordinates in a plane, distance formula, section formula, locus and its equation (eSaral); the slope of a line, parallel and perpendicular lines, intercepts of a line on the coordinate axis; straight line: various forms of equations of a line, intersection of lines, angles between two lines, conditions for concurrence of three lines, the distance of a point from a line, coordinates of centroid, orthocentre and circumcentre of a triangle; circle, conic sections: standard form of equation of a circle, general form of the equation of a circle, its radius and centre, equation of a circle when the endpoints of a diameter are given, points of intersection of a line and a circle with the centre at the origin; sections of conics, equations of conic sections (parabola, ellipse and hyperbola) in standard forms (eSaral) (middle part recalled, verify)"]
ncert: ["XI: Straight Lines", "XI: Conic Sections"]
reference_books: ["S.L. Loney: The Elements of Coordinate Geometry (chapters on the straight line, the circle, the parabola, the ellipse, the hyperbola)", "Cengage (G. Tewani) Coordinate Geometry: Straight Lines; Circle; Parabola; Ellipse; Hyperbola"]
tier: high
confidence: high
---
## Subtopics (revision order)
- straight-lines: distance/section/area, triangle centres, forms of a line, angle, distance, foot and image, families, bisectors, locus.
- circles: centre-radius, general form, diameter form, chords, tangent condition, position of line/point, two circles.
- parabola: standard forms, focus/directrix/latus rectum, parametric point, focal chord, tangent condition.
- ellipse-hyperbola: $a,b,e$ relations, foci, directrices, latus rectum, focal distances, tangent condition, asymptotes, rectangular hyperbola.

## Must-know formulas
### Points and triangles
**Section formula**: $P=\left(\frac{mx_2+nx_1}{m+n},\frac{my_2+ny_1}{m+n}\right)$ internal $m:n$ (external: $n\to-n$).
**Area**: $\Delta=\frac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|$; zero $\Leftrightarrow$ collinear.
**Centroid** $G=\left(\frac{\sum x_i}{3},\frac{\sum y_i}{3}\right)$; **incentre** $I=\frac{a\,A+b\,B+c\,C}{a+b+c}$ ($a=BC$ opposite $A$).
**Euler line**: orthocentre $H$, centroid $G$, circumcentre $O$ collinear, $G=\frac{H+2O}{3}$ ($HG:GO=2:1$). Check right triangle $(0,0),(2,0),(0,2)$: $H=(0,0)$, $O=(1,1)$, $G=(\frac23,\frac23)=\frac{H+2O}3$.

### Straight lines
**Slope / angle**: $m=\tan\theta=\frac{y_2-y_1}{x_2-x_1}$; $\tan\phi=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$; parallel $m_1=m_2$, perpendicular $m_1m_2=-1$.
**Forms**: $y=mx+c$; $y-y_1=m(x-x_1)$; $\frac xa+\frac yb=1$; normal form $x\cos\alpha+y\sin\alpha=p$; parametric $x=x_1+r\cos\theta,\ y=y_1+r\sin\theta$ ($r$ = signed distance).
**Point-line distance**: $d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}$; **parallel lines** $ax+by+c_i=0$: $d=\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}$.
**Foot $(h,k)$ and image $(h',k')$ of $(x_1,y_1)$ in $ax+by+c=0$**: $\frac{h-x_1}{a}=\frac{k-y_1}{b}=-\frac{ax_1+by_1+c}{a^2+b^2}$; image: same with $-2\frac{ax_1+by_1+c}{a^2+b^2}$. Check image of $(1,0)$ in $x=0$: $\frac{h'-1}{1}=-2\cdot1$, $h'=-1$. Correct.
**Family through intersection**: $L_1+\lambda L_2=0$.
**Concurrency** of $a_ix+b_iy+c_i=0$: $\det[a_i\ b_i\ c_i]=0$.
**Angle bisectors**: $\frac{a_1x+b_1y+c_1}{\sqrt{a_1^2+b_1^2}}=\pm\frac{a_2x+b_2y+c_2}{\sqrt{a_2^2+b_2^2}}$. With $c_1,c_2>0$, the "$+$" sign gives the bisector of the angle containing the origin.
**Same side test**: $(x_1,y_1)$, $(x_2,y_2)$ on the same side of $L$ iff $L(x_1,y_1)L(x_2,y_2)>0$.

### Circle
**General**: $x^2+y^2+2gx+2fy+c=0$, centre $(-g,-f)$, $r=\sqrt{g^2+f^2-c}$.
**Diameter form**: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$.
**Chord at distance $d$ from centre**: length $2\sqrt{r^2-d^2}$. **Intercept on $x$-axis**: $2\sqrt{g^2-c}$; on $y$-axis: $2\sqrt{f^2-c}$.
**Line $y=mx+c$ tangent to $x^2+y^2=a^2$**: $c^2=a^2(1+m^2)$; generally: distance from centre $=r$.
**Notation**: $S_1=S(x_1,y_1)$, $T=xx_1+yy_1+g(x+x_1)+f(y+y_1)+c$. Tangent at a point on the circle: $T=0$; chord with midpoint $(x_1,y_1)$: $T=S_1$; chord of contact from external point: $T=0$; tangent length $\sqrt{S_1}$.
**Two circles** ($d$ = distance of centres): $d>r_1+r_2$: 4 common tangents; $d=r_1+r_2$: 3; $|r_1-r_2|<d<r_1+r_2$: 2; $d=|r_1-r_2|$: 1; $d<|r_1-r_2|$: 0.
**Orthogonal**: $2g_1g_2+2f_1f_2=c_1+c_2$. **Radical axis / common chord**: $S_1-S_2=0$. **Family**: $S+\lambda L=0$, $S_1+\lambda S_2=0$.
**Max/min distance of a point $P$ from a circle**: $|CP|\pm r$.

### Parabola $y^2=4ax$ ($a>0$)
Focus $(a,0)$; directrix $x=-a$; latus rectum $4a$; focal distance of $(x,y)$: $x+a$; parametric $(at^2,2at)$.
**Focal chord**: $t_1t_2=-1$; length $a\left(t+\frac1t\right)^2$; harmonic mean of focal segments $=2a$ (semi-latus rectum). Check $t=1$: length $4a$ = latus rectum.
**Tangent**: $y=mx+\frac am$ (touches at $\left(\frac a{m^2},\frac{2a}m\right)$); at $t$: $ty=x+at^2$; at $(x_1,y_1)$: $yy_1=2a(x+x_1)$.
**Normal at $t$**: $y=-tx+2at+at^3$.
**Other orientations**: $x^2=4ay$ focus $(0,a)$; $(y-k)^2=4a(x-h)$ vertex $(h,k)$, focus $(h+a,k)$.
**$y=ax^2+bx+c$**: vertex $\left(-\frac b{2a},-\frac{D}{4a}\right)$, latus rectum $\frac1{|a|}$.

### Ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$, $a>b$
$b^2=a^2(1-e^2)$; foci $(\pm ae,0)$; directrices $x=\pm\frac ae$; latus rectum $\frac{2b^2}{a}$; focal distances $a\pm ex_1$, sum $2a$; parametric $(a\cos\theta,b\sin\theta)$.
**Tangent**: $y=mx\pm\sqrt{a^2m^2+b^2}$; at $(x_1,y_1)$: $\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1$. **Director circle**: $x^2+y^2=a^2+b^2$.
**If $b>a$** (major axis on $y$): $a^2=b^2(1-e^2)$, foci $(0,\pm be)$, latus rectum $\frac{2a^2}{b}$.
Check PYQ jee_main-20260128s2-q08: centre $(1,-2)$, focus $(3,-2)$, vertex $(5,-2)$: $ae=2$, $a=4$, $b^2=16-4=12$, latus rectum $\frac{24}{4}=6$.

### Hyperbola $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$
$b^2=a^2(e^2-1)$; foci $(\pm ae,0)$; directrices $x=\pm\frac ae$; latus rectum $\frac{2b^2}a$; $|SP-S'P|=2a$; asymptotes $y=\pm\frac bax$; parametric $(a\sec\theta,b\tan\theta)$.
**Tangent**: $y=mx\pm\sqrt{a^2m^2-b^2}$; at $(x_1,y_1)$: $\frac{xx_1}{a^2}-\frac{yy_1}{b^2}=1$. Director circle $x^2+y^2=a^2-b^2$.
**Conjugate hyperbola** $\frac{x^2}{a^2}-\frac{y^2}{b^2}=-1$: $\frac1{e_1^2}+\frac1{e_2^2}=1$. **Rectangular** ($a=b$): $e=\sqrt2$; $xy=c^2$ has parametric $\left(ct,\frac ct\right)$.
Check PYQ jee_main-20260405s2-q13: $6e^2-11e+3=0\Rightarrow e=\frac32$ (reject $\frac13$); foci $(3,5),(3,-4)$: $2ae=9$, $a=3$, $b^2=9\left(\frac94-1\right)=\frac{45}4$, latus rectum $\frac{2b^2}{a}=\frac{15}{2}$.

## Standard results and shortcuts
- Distance between $L$ and the origin, intercept form: $\frac{1}{p^2}=\frac1{a^2}+\frac1{b^2}$.
- Area of parallelogram from lines $a_1x+b_1y+c_1=0,\ a_1x+b_1y+d_1=0,\ a_2x+b_2y+c_2=0,\ a_2x+b_2y+d_2=0$: $\left|\frac{(c_1-d_1)(c_2-d_2)}{a_1b_2-a_2b_1}\right|$. Check unit square $x=0,1$, $y=0,1$: $\frac{1\cdot1}{1}=1$.
- Equilateral triangle with side $s$: height $\frac{\sqrt3}2s$, area $\frac{\sqrt3}4s^2$; given one vertex and the other two on fixed lines, rotate one line by $60^\circ$ about the vertex.
- Circle touching $x$-axis at $(h,0)$: centre $(h,r)$; touching both axes: $(x-r)^2+(y-r)^2=r^2$.
- Locus of mid-points of chords of $x^2+y^2=a^2$ through $(p,q)$: circle on the segment from centre to $(p,q)$ as diameter.
- Tangents at the ends of a focal chord of a parabola meet at right angles on the directrix.
- Equilateral triangle inscribed in $y^2=4ax$ with a vertex at the origin: side $8\sqrt3a$.
- Image of a curve in a line: replace $(x,y)$ by the image formula of a point.

## Method templates
1. **Triangle with given lines/midpoints**: find vertices first (midpoints $D,E,F$ give $A=E+F-D$ etc.), then apply centroid/incentre/area formulas.
2. **Foot / image / reflection of a curve**: use the single ratio formula; for a curve, express the old point through the image point and substitute.
3. **Locus**: let the point be $(h,k)$, write the given condition, eliminate parameters, replace $h\to x$, $k\to y$.
4. **Circle from conditions**: count unknowns $g,f,c$ (or centre $+$ $r$); each "passes through", "centre on line", "touches line" gives one equation. Chord length then uses $2\sqrt{r^2-d^2}$.
5. **Tangency**: line touches conic iff the standard $c$-condition ($c^2=a^2(1+m^2)$, $c=\frac am$, $c^2=a^2m^2\pm b^2$); for common tangents to two conics, equate the two $c$-conditions in $m$.
6. **Conic from focus/vertex/eccentricity data**: find centre, which axis is major, $a$ from vertex, $ae$ from focus, then $b^2$ from $e$ and read latus rectum or area. Decide ellipse vs hyperbola from $e<1$ or $e>1$.
7. **Parabola chord problems**: use parametric points $(at^2,2at)$; focal chord $\Rightarrow t_1t_2=-1$; slopes $\frac{2}{t_1+t_2}$.
8. **Max/min distance or area**: geometric (centre $\pm r$, distance to line) beats calculus.

## Common traps and misconceptions
- $x^2+y^2+2gx+2fy+c=0$ is a real circle only if $g^2+f^2-c>0$; coefficient of $x^2$ and $y^2$ must be equal and 1 before reading $g,f$.
- Ellipse with $a<b$ in the stem: the major axis is along $y$ and the formulas swap (PYQ jee_main-20260402s1-q10 states $a<b$).
- Hyperbola: $b^2=a^2(e^2-1)$, not $a^2(1-e^2)$; focal difference, not sum.
- The angle formula gives the acute angle; for "bisector of angle $ABC$" check which bisector separates the right vertices (same-side test).
- Point-line distance needs $ax+by+c=0$ form (all terms on one side).
- Tangent from slope form misses vertical tangents.
- Latus rectum of $y=ax^2+bx+c$ is $\frac1{|a|}$, not $4a$.
- Stored chapter tags mix in some 3D lines (jee_main-20260122s1-q04 is a 3D image-in-line question tagged straight-lines).

## How JEE Main asks it
Biggest chapter by count. Ellipse/hyperbola: latus rectum, eccentricity, foci, area of triangle formed with foci, common tangents. Lines: distance, image, incentre/orthocentre from given data, locus of a midpoint. Circles: chord length with given midpoint, maximum distance, circle through points with centre on a line. Parabola: focal chord, parametric triangles, vertex conditions. Several items mix conics with calculus (area between hyperbola and line) or quadratics.

## PYQ evidence
225 tagged: ellipse-hyperbola 75, straight-lines 64, circles 51, parabola 35. The word "normal" appears in conic stems only in 2019 (4), consistent with normals leaving the syllabus.
- jee_main-20260128s2-q08: "An ellipse has its center at $(1, −2)$, one focus at $(3, −2)$ and one vertex at $(5, −2)$. Then the length of its latus rectum is:"
- jee_main-20260405s2-q13: "Let the eccentricity $e$ of a hyperbola satisfy the equation $6e^2 - 11e + 3 = 0$. If the foci of the hyperbola are $(3, 5)$ and $(3, -4)$, then the length of its latus rectum is :"
- jee_main-20250129s2-q15: "Let a circle C pass through the points $(4, 2)$ and $(0, 2)$, and its centre lie on $3x + 2y + 2 = 0$. Then the length of the chord, of the circle C, whose mid-point is $(1, 2)$, is:"
- jee_main-20260402s1-q09: "Let the mid points of the sides of a triangle $ABC$ be $\left(\frac{5}{2}, 7\right)$, $\left(\frac{5}{2}, 3\right)$ and $(4, 5)$. If its incentre is $(h, k)$, then $3h + k$ is equal to:"
- jee_main-20260123s2-q04: "An equilateral triangle $OAB$ is inscribed in the parabola $y^2 = 4x$ with the vertex $O$ at the vertex of the parabola. Then the minimum distance of the circle having $AB$ as a diameter from the origin is"

## Figures worth drawing
- Parabola $y^2=4ax$ with focus, directrix, latus rectum, a focal chord $t_1t_2=-1$.
- Ellipse and hyperbola side by side: $a$, $b$, $ae$, $a/e$, latus rectum, asymptotes on the hyperbola.
- Comparison table: circle / parabola / ellipse / hyperbola with $e$, foci, LR, tangent condition, parametric point.
- Two-circle positions vs number of common tangents (5 small sketches).
- Triangle with $H$, $G$, $O$ on the Euler line.

## Needs verification
- Whether tangents to conics (and to circles beyond "intersection of a line and a circle with centre at origin") are still in the NTA syllabus; 2024-26 PYQs still touch tangency (a line meeting a circle "at only one point", jee_main-20240129s1-q84), and common tangents appear in 2019 (jee_main-20190412s1-q71), so the sheet should keep the tangent conditions.
- Exact NTA wording of the circle line (recalled).
