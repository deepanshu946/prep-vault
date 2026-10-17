# Ray and Wave Optics: JEE Main concept research

Chapter id: `ray-wave-optics`. Built from the existing chapter notes plus the web sources listed at the end. Items marked **(verify)** could not be confirmed against a source I read, or conflict between sources.

Sign convention used throughout: New Cartesian. Distances are measured from the pole (mirror) or optical centre (lens), positive in the direction of incident light. Heights are positive above the axis.

## 1. Concept map (teaching order)

1. **Ray model and reflection.** Light travels in straight rays; angle of incidence equals angle of reflection, and the incident ray, reflected ray and normal lie in one plane. Works because light takes the path it can traverse, and a plane surface mirrors the geometry.
2. **Plane mirror.** The image is virtual, upright, the same size, and as far behind the mirror as the object is in front. Rotating the mirror by an angle turns the reflected ray by twice that angle. Two inclined mirrors give several images (see section 3).
3. **Spherical mirrors.** Pole, centre of curvature, principal focus; $f=R/2$. Concave and convex mirrors form different image types depending on object position. The mirror formula and magnification follow from similar triangles.
4. **Refraction and Snell's law.** Light bends at an interface because its speed changes; $n=c/v$. Apparent depth and lateral shift come from viewing a real depth through a refracting layer at near-normal angles.
5. **Total internal reflection (TIR).** Only from a denser to a rarer medium, and only beyond the critical angle. Applications: optical fibre, mirage, diamond sparkle, prism-based binoculars (the source notes list optical fibre, mirage and diamond among the statement-type topics).
6. **Refraction at a single spherical surface.** Generalises the above; the lens and lens-maker formulas come from applying it to two surfaces.
7. **Thin lenses.** Lens formula, magnification, power, lens maker's equation, lens in a liquid, lenses in contact, and separated lenses. A lens's focal length changes with the surrounding medium; a mirror's does not.
8. **Prisms.** Deviation $\delta=i+e-A$; deviation is minimum when the ray passes symmetrically ($i=e$, $r_1=r_2=A/2$). Thin-prism approximation $\delta=(n-1)A$. Dispersion splits white light by colour; combinations of prisms can give deviation without dispersion or the reverse.
9. **Optical instruments.** Simple microscope (magnifier), compound microscope, astronomical telescope, and resolving power. Magnifying power depends on image position: at the near point $D$, or at infinity (relaxed eye).
10. **Wave model: wavefronts and Huygens' principle.** Each point on a wavefront acts as a source of secondary wavelets; the new wavefront is their envelope. Reproduces the laws of reflection and refraction; refraction follows from the wave speed changing to $c/n$.
11. **Coherence and interference.** Two sources must be coherent (constant phase difference) to give a stable pattern. Intensity from superposition: $I=I_1+I_2+2\sqrt{I_1I_2}\cos\phi$.
12. **Young's double slit experiment (YDSE).** Path difference $\Delta x = yd/D$ gives bright and dark fringes at equal spacing $\beta=\lambda D/d$. Also: intensity pattern, white-light fringes, effect of a thin film on one slit, and fringe shifts in a medium.
13. **Single-slit diffraction.** Minima at $a\sin\theta=n\lambda$; the central maximum is twice as wide as the others. Intensity ratio between maxima and minima follows from slit widths.
14. **Polarisation.** Unpolarised light becomes plane-polarised by a polaroid (half the intensity), by reflection at Brewster's angle, or by scattering. Malus's law gives the intensity after a second polaroid. Uses: glare reduction, sunglasses, LCD displays (general knowledge; not confirmed in a source).

## 2. Formulas and key results

Symbols: $f$ focal length, $R$ radius of curvature, $u$ object distance, $v$ image distance, $m$ magnification, $n$ refractive index, $i$ incidence angle, $r$ refraction angle, $e$ emergence angle, $A$ prism angle, $\delta$ deviation, $\lambda$ wavelength, $D$ screen or eye distance (context-dependent), $d$ slit separation, $a$ slit width, $P$ power.

**Mirrors**
- Mirror formula: $\dfrac1v+\dfrac1u=\dfrac1f$, with $f=\dfrac R2$. Concave mirror $f<0$, convex $f>0$ in the sign scheme above (the source notes and cracku sheet agree on the formula).
- Magnification: $m=-\dfrac vu$. $m>0$ means upright; $m<0$ inverted. Limit check: object at infinity gives $v=f$.
- Plane mirror rotated by $\theta$: reflected ray turns by $2\theta$.
- Minimum mirror height for a full-length view of a person of height $h$: $h/2$ (cracku sheet).

**Refraction and TIR**
- Snell's law: $n_1\sin i=n_2\sin r$.
- Refractive index: $n=\dfrac cv$.
- Critical angle: $\sin C=\dfrac{n_2}{n_1}$, valid only for $n_1>n_2$. Medium against air: $\sin C=\dfrac1n$.
- TIR condition: denser to rarer and $i>C$.
- Apparent depth viewed near-normally: $d_{app}=\dfrac{d}{n}$ (for a viewer in air). Lateral shift of a slab of thickness $t$: $t\left(1-\dfrac1n\right)$ (general knowledge; verify the sign convention in your book).

**Refraction at a single spherical surface**
- $\dfrac{n_2}{v}-\dfrac{n_1}{u}=\dfrac{n_2-n_1}{R}$. $R$ is positive when the centre of curvature lies on the side the light refracts into (cracku sheet).

**Thin lenses**
- Lens formula: $\dfrac1v-\dfrac1u=\dfrac1f$. Convex $f>0$, concave $f<0$.
- Magnification: $m=\dfrac vu=\dfrac{h_i}{h_o}$; $m<0$ real, inverted.
- Power: $P=\dfrac1f$ with $f$ in metres; unit dioptre. Diverging lens has negative power.
- Lens maker's formula: $\dfrac1f=(n-1)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$, $n$ relative to the surrounding medium. Sign rule: $R$ is positive when the centre is on the far side (outgoing side) of the surface. Biconvex lens: $R_1>0$, $R_2<0$ (verify against your book's convention in the first problem).
- Lens in a medium of index $n_l$: $\dfrac{f_{liq}}{f_{air}}=\dfrac{n_g-1}{\dfrac{n_g}{n_l}-1}$, where $n_g$ is the glass index. A convex lens in a denser liquid becomes diverging.
- Lenses in contact: $\dfrac1F=\dfrac1{f_1}+\dfrac1{f_2}$, equivalently $P=P_1+P_2$.
- Lenses separated by $d$: $\dfrac1F=\dfrac1{f_1}+\dfrac1{f_2}-\dfrac{d}{f_1f_2}$.
- Silvered lens (lens + mirror): treat as one equivalent mirror; the sign handling is error-prone. **(verify)**

**Prisms and dispersion**
- Geometry: $r_1+r_2=A$; $\delta=i+e-A$.
- Minimum deviation: $n=\dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$, with $i=e$ and $r_1=r_2=\dfrac A2$.
- Thin prism: $\delta=(n-1)A$.
- Angular dispersion: $\theta=\delta_V-\delta_R=(n_V-n_R)A$.
- Dispersive power: $\omega=\dfrac{n_V-n_R}{n_Y-1}$ (Y = mean/yellow; the sheets use this definition).
- Deviation without dispersion (two thin prisms): $(n-1)A+(n'-1)A'=0$ with opposite signs of deviation.

**Optical instruments** (least distance $D=25$ cm)
- Simple microscope: $M=1+\dfrac Df$ (image at $D$); $M=\dfrac Df$ (image at infinity).
- Compound microscope: $M=m_o\,m_e$. Image at infinity: $M=\dfrac{L}{f_o}\cdot\dfrac{D}{f_e}$, with $L$ the tube length.
- Astronomical telescope: normal adjustment (image at infinity): $M=\dfrac{f_o}{f_e}$, tube length $L=f_o+f_e$. Image at $D$: $M=\dfrac{f_o}{f_e}\left(1+\dfrac{f_e}{D}\right)$.
- Resolving power, telescope: $\Delta\theta=\dfrac{1.22\lambda}{D_{aperture}}$ (radians).
- Resolving power, microscope: $d_{min}=\dfrac{1.22\lambda}{2n\sin\beta}$ **(verify: many books drop the 1.22 and write $\lambda/(2n\sin\beta)$; check the paper key before choosing a form)**.

**Wave optics**
- Path to phase: $\Delta\phi=\dfrac{2\pi}{\lambda}\Delta x$.
- Intensity: $I=I_1+I_2+2\sqrt{I_1I_2}\cos\phi$; equal sources: $I=4I_0\cos^2\dfrac\phi2$.
- Max/min ratio: $\dfrac{I_{max}}{I_{min}}=\left(\dfrac{\sqrt{I_1}+\sqrt{I_2}}{\sqrt{I_1}-\sqrt{I_2}}\right)^2$.
- YDSE: $\Delta x=\dfrac{yd}{D}$; bright: $y_n=\dfrac{n\lambda D}{d}$ (path difference $n\lambda$); dark: path difference $(n+\tfrac12)\lambda$.
- Fringe width: $\beta=\dfrac{\lambda D}{d}$. In a medium of index $\mu$: $\beta'=\dfrac\beta\mu$; the fringe width is independent of the order number.
- Thin film of index $\mu$ and thickness $t$ on one slit: fringe pattern shifts toward the covered slit by $\dfrac{(\mu-1)tD}{d}$. One fringe shift when $t=\dfrac{\lambda}{\mu-1}$.
- Single slit minima: $a\sin\theta=n\lambda$, $n=\pm1,\pm2,\dots$; central maximum linear width $\dfrac{2\lambda D}{a}$; secondary maximum width $\dfrac{\lambda D}{a}$.
- Fresnel distance: $z_F=\dfrac{a^2}{\lambda}$ **(verify usage; the source notes list it but I did not confirm it in a fetched page)**.

**Polarisation**
- Malus's law: $I=I_0\cos^2\theta$.
- Unpolarised light through one polaroid: $I_0/2$.
- Brewster's law: $\tan\theta_B=n$; reflected and refracted rays are perpendicular, $\theta_B+r=90^\circ$.

## 3. Shortcuts and tricks used in JEE Main

- **Magnification-driven lens problems.** If $m$ is given, use $u=f\left(\dfrac1m-1\right)$ (from $m=v/u$ with the lens formula) and skip solving for $v$. Same magnification at two positions: $m=+2$ and $m=-2$ give $u=-0.5f$ and $u=-1.5f$, ratio 3.
- **Lens in a liquid.** Compute the ratio $\dfrac{f_{liq}}{f_{air}}$ directly; check the sign: a convex lens in a liquid denser than the glass turns diverging.
- **Biconvex lens with equal radii.** For $n=1.5$, $R_1=-R_2=R$ gives $f=R$. Plano-convex: $f=2R$.
- **Minimum deviation shortcut.** At minimum deviation set $r=A/2$; for thin prisms replace everything by $(n-1)A$.
- **Prism with $n=\cot\frac A2$.** Gives $\delta_m=\pi-2A$ (from the minimum-deviation formula, since $\sin\frac{A+\delta_m}2=\cos\frac A2$).
- **Deviation without dispersion.** Equate $(n_V-n_R)A$ for prism 1 to the negative of prism 2's value.
- **Intensity from slit widths.** Intensity scales with slit width, so amplitude with its square root: widths 4:1 give $I_{max}/I_{min}=9$.
- **Intensity at a point.** Path difference, then phase, then $4I_0\cos^2(\phi/2)$.
- **Coincidence of fringes.** Set $n\lambda_1=m\lambda_2$; take the smallest integers. For 480 nm and 600 nm: $5\times480=4\times600$, so the first coincidence is at order 5 of the 480 nm pattern.
- **Single slit between two minima.** Distance between minima $m$ and $n$ is $|n-m|\dfrac{\lambda D}{a}$.
- **Fringe width scaling.** $\beta\propto\lambda D/d$; doubling $d$ halves $\beta$; putting the set-up in water divides $\beta$ by $\mu$.
- **Polaroid chains.** Halve for unpolarised input, then apply $\cos^2$ of each relative angle. A polariser at $45^\circ$ between crossed polaroids gives $I=\dfrac{I_0}{8}\sin^22\theta$ with maximum at $45^\circ$ (verify the exact prefactor for your chain).
- **Two-inclined-mirrors image count.** $N=\dfrac{360^\circ}{\theta}-1$ when that is an integer (general knowledge, not from a fetched source; verify).
- **Telescope length.** Normal adjustment: tube length is $f_o+f_e$; use this to check a magnification answer quickly.

## 4. Common mistakes

- Mixing up the sign rules: mirror formula has a plus, lens formula a minus.
- Using $f$ in cm inside the power formula; $P$ must use metres.
- Forgetting that a diverging lens has negative $f$ and $P$ in the sum of powers.
- Applying TIR to light going from rarer to denser medium, or using $\sin C$ when $n_1<n_2$.
- Using $a\sin\theta=n\lambda$ for YDSE. In YDSE maxima occur at path difference $n\lambda$; in single-slit diffraction the $n\lambda$ condition gives minima.
- Taking the single-slit central maximum as $\lambda D/a$ instead of $2\lambda D/a$.
- Calling the fringe width dependent on the order $n$; it is not.
- Treating a mirror's focal length as changing in a liquid. It does not; a lens's does.
- Using $\dfrac{\lambda}{d}$ (angular) when a linear width is asked, or the reverse.
- Applying $\cos^2$ to already polarised light without checking whether it is unpolarised.
- Choosing the wrong magnification form for an instrument. Check whether the image is at infinity or at $D$.
- Forgetting the aperture diameter (not radius) in the telescope resolution formula.
- Using the small-angle approximation $\sin\theta\approx\tan\theta\approx\theta$ carelessly in diffraction problems with large angles.

## 5. How JEE Main frames questions

The chapter carries the most physics marks in optics. Past-paper counts listed by one source: 34 (2019), 24 (2020), 22 (2021), 16 (2022), 12 (2023), 12 (2024) **(verify: the same page calls the 2025 expectation 2 questions but also 12 marks)**. Mostly single-correct MCQs and numerical-value (integer) questions.

Example problems (my own constructions, answers worked by hand; the PYQ IDs in the notes are for cross-checking):

1. **Concave mirror.** $f=-15$ cm, object 10 cm in front. Find nature, position and magnification of the image.
   Answer: virtual, 30 cm behind the mirror, $m=+3$ (upright). Method: $\dfrac1v=\dfrac1f-\dfrac1u$.
2. **Convex lens.** $f=20$ cm, object 30 cm from the lens. Find image position and magnification.
   Answer: $v=60$ cm on the far side, $m=-2$ (real, inverted). Method: $\dfrac1v=\dfrac1f+\dfrac1u$ with $u=-30$ cm.
3. **Same magnification twice.** Convex lens $f=20$ cm gives magnification 2 for two object distances $x_1>x_2$. Find $x_1/x_2$.
   Answer: 3. Method: $u=f\left(\frac1m-1\right)$ for $m=\pm2$ gives $x=30$ cm and $10$ cm (cross-check with PYQ jee_main-20190409s2-q24).
4. **Lens in liquid.** Biconvex glass lens $n=1.5$, $f_{air}=20$ cm, immersed in liquid $n=1.6$. Find new focal length.
   Answer: $-160$ cm (diverging). Method: $\dfrac{f_l}{f_a}=\dfrac{0.5}{0.9375-1}=-8$ (cross-check with PYQ jee_main-20240129s1-q17).
5. **Lens maker.** Biconvex lens, $n=1.5$, both radii 20 cm. Find $f$.
   Answer: 20 cm. Method: $\dfrac1f=0.5\left(\dfrac1{20}+\dfrac1{20}\right)=\dfrac1{20}$.
6. **Minimum deviation.** Prism $A=60^\circ$, $n=\sqrt2$. Find $\delta_m$.
   Answer: $30^\circ$. Method: $\sin\frac{60+\delta}{2}=\sqrt2\sin30^\circ$ gives $\frac{60+\delta}{2}=45^\circ$.
7. **Prism with $n=\cot(A/2)$.** Find the minimum deviation for general $A$.
   Answer: $\delta_m=180^\circ-2A$ (cross-check with PYQ jee_main-20240131s1-q17). For $A=60^\circ$: $60^\circ$.
8. **Thin prism dispersion.** $A=5^\circ$, $n_V-n_R=0.02$. Find angular dispersion.
   Answer: $0.1^\circ$. Method: $\theta=(n_V-n_R)A$, with $A$ in the same unit as the answer.
9. **Telescope.** $f_o=100$ cm, $f_e=5$ cm, normal adjustment. Find magnifying power and tube length.
   Answer: $M=20$; $L=105$ cm. Method: $M=f_o/f_e$, $L=f_o+f_e$.
10. **Compound microscope.** $f_o=1$ cm, $f_e=5$ cm, tube length 20 cm, final image at infinity. Find magnification.
    Answer: 100 (magnitude). Method: $M=\dfrac{L}{f_o}\cdot\dfrac{D}{f_e}=\dfrac{20}{1}\cdot\dfrac{25}{5}$.
11. **YDSE fringe width.** $\lambda=600$ nm, $D=1$ m, $d=1$ mm. Find $\beta$, then fringe width in water ($\mu=4/3$).
    Answer: 0.6 mm in air; 0.45 mm in water. Method: $\beta=\lambda D/d$, then divide by $\mu$.
12. **Thin film.** In the set-up of problem 11 air, a film of $\mu=1.5$ and thickness $10\ \mu$m covers one slit. Find the shift of the pattern.
    Answer: 5 mm toward the covered slit, about 8.3 fringe widths (since $\beta=0.6$ mm). Method: $(\mu-1)tD/d$.
13. **Two-slit intensity.** Equal sources, $I_0$ each; path difference $\lambda/3$. Find resultant intensity.
    Answer: $I_0$. Method: $\phi=\frac{2\pi}{3}$, so $4I_0\cos^2\frac{\pi}{3}=4I_0\cdot\frac14=I_0$.
14. **Intensity ratio.** Slits of width 4:1 (intensity 4:1). Find $I_{max}/I_{min}$.
    Answer: 9. Method: $\left(\frac{2+1}{2-1}\right)^2$ (cross-check with PYQ jee_main-20190410s2-q25).
15. **Single slit.** $\lambda=500$ nm, $a=0.2$ mm, screen 1 m away. Find the linear width of the central maximum.
    Answer: 5 mm. Method: $2\lambda D/a$.
16. **Polaroid.** Unpolarised light of intensity $I_0$ through two polaroids at $30^\circ$. Find transmitted intensity.
    Answer: $\dfrac{3I_0}{8}$. Method: $\dfrac{I_0}{2}\cos^2 30^\circ$.
17. **Brewster.** Light falls on glass ($n=1.5$) from air. Find the polarising angle.
    Answer: $\tan^{-1}1.5\approx56.3^\circ$. Method: $\tan\theta_B=n$.
18. **TIR.** A ray inside glass meets the surface at $45^\circ$. Does it escape?
    Answer: No, it undergoes TIR since $\sin C=1/1.5$ gives $C\approx41.8^\circ<45^\circ$.
19. **Apparent depth.** A coin lies 12 cm below the surface of water; viewed from above, near normal. Find the apparent depth.
    Answer: 9 cm. Method: $12/(4/3)$.
20. **Lenses in contact.** A convex lens $f=20$ cm and a concave lens $f=-10$ cm in contact. Find the equivalent focal length.
    Answer: $-20$ cm. Method: $P=5-10=-5$ D.

## 6. Constants and values often needed

- Speed of light $c=3\times10^8$ m/s; $1\ \text{\AA}=10^{-10}$ m; $1\ \text{nm}=10^{-9}$ m.
- Visible range about 400 to 700 nm; sodium light about 589 nm.
- Least distance of distinct vision $D=25$ cm.
- Refractive indices (typical): air 1.0, water 4/3, glass 1.5, diamond about 2.42.
- Critical angles (approx.): water to air $48.6^\circ$ ($\sin C=3/4$); glass to air $41.8^\circ$; diamond to air $24.4^\circ$.
- Brewster angles (approx.): air to water $53.1^\circ$; air to glass $56.3^\circ$.
- Power unit: 1 D = 1 m$^{-1}$.
- Rayleigh factor 1.22 in circular-aperture resolution; 0.61 for half-angle form.

## Sources

- https://cracku.in/optics-formulas-for-jee-2026 (formula sheet read; formulas and sign notes)
- https://allen.in/jee/physics/class-12-chapter-9-ray-optics-and-optical-instruments (topic list, read)
- https://vedantu.com/iit-jee/jee-main-optics-revision-notes (topic list and formulas, read; magnification sign inconsistency noted)
- https://www.pw.live/iit-jee/exams/optics-weightage-in-jee-main-2025 (weightage and topic list, read; figures labelled as expected)
- https://engineering.careers360.com/articles/ray-optics-jee-mains-questions (example questions, read; one option label on the page was wrong)
- https://www.pw.live/iit-jee/exams/ray-optics-and-optical-instruments-jee-formula (page read: PDF-only, no formulas in text)
- https://www.vedantu.com/jee-main/physics-optics-important-questions (search snippet only)
- https://www.pw.live/exams/jee/jee-main-2025-chapter-wise-weightage (search snippet only)
- https://www.iquanta.in/blog/high-weightage-topic-for-jee (search snippet only)
- Chapter notes and PYQ IDs: /Users/HP/Desktop/Question_bank/.claude/worktrees/formula-sheets/content/learn/research/jee_main/phy/ray-wave-optics.md

Not read in full: NCERT chapter text, Embibe, Toppr, and the PYQ solution pages. The formulas above are cross-checked against the notes and the sheets read, plus standard results.
