// JEE Main Physics, Optics (Ray & Wave): long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/ray-wave-optics --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/ray-wave-optics.md + Haiku notes ray-wave-optics-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose (marked verify in the brief): microscope resolving power (books disagree on the 1.22), silvered-lens equivalence, Fresnel distance.
// Corrected: the brief's labels for "dispersion without deviation" and "deviation without dispersion" were swapped.
// Figures come from ./figs/phy-ray-wave-optics.mjs. Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-ray-wave-optics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Light as rays and as waves: reflection and refraction, mirrors and lenses, prisms, the telescope and microscope, then interference, diffraction and polarisation. The sheet explains each idea first, with the sign conventions that decide most numericals, then gives the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Ray Optics and Optical Instruments; Wave Optics'],
  scope: 'reflection and plane mirrors · spherical mirrors · refraction, total internal reflection · lenses and lens maker\'s formula · prism and dispersion · microscope and telescope · Huygens\' principle · Young\'s double slit · single-slit diffraction · polarisation.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Reflection and plane mirrors')}
${DEF('Laws of reflection', r`The incident ray, the reflected ray and the normal lie in one plane, and the angle of incidence equals the angle of reflection, $i=r$ (both measured from the normal, not the surface).`)}
${grid(3,
  F('Plane mirror image', r`virtual, erect, same size`, r`as far behind the mirror as the object is in front; left and right appear reversed`),
  F('Rotating the mirror', r`turn by $\theta\ \Rightarrow$ reflected ray turns $2\theta$`, r`image of a fixed object moves through $2\theta$ about the mirror's axis`),
  F('Full-length view', r`mirror height $\ge\dfrac h2$`, r`for a person of height $h$; independent of the distance`))}
${grid(2,
  F('Two inclined mirrors', r`$N=\dfrac{360^\circ}{\theta}-1$`, r`when $\dfrac{360^\circ}\theta$ is an even integer (any position), or an odd integer with the object on the bisector; parallel mirrors give endless images`),
  F('Speed of the image', r`$v_{img}=-v_{obj}$ (normal component)`, r`the image approaches a plane mirror as fast as the object does, so the two close at twice the object's speed`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Spherical mirrors')}
${DEF('Sign convention (New Cartesian)', r`Distances are measured from the <b>pole</b> of the mirror (or the optical centre of a lens), positive along the direction of the incident light. Heights are positive above the axis. So for a mirror with the object in front, $u<0$; a <b>concave</b> mirror has $f<0$ and $R<0$, a <b>convex</b> mirror $f>0$. Mirror formula: $\dfrac1v+\dfrac1u=\dfrac1f$ with $f=\dfrac R2$.`)}
${SPLIT(G.mirrorRay, PTS('Three rays locate the image', [
  r`A ray parallel to the axis reflects through the focus $F$.`,
  r`A ray through $F$ reflects parallel to the axis.`,
  r`A ray through the centre of curvature $C$ returns along itself.`,
  r`Where the reflected rays meet is a real image; where they appear to come from is a virtual one.`
]), 96)}
${grid(2,
  F('Mirror magnification', r`$m=\dfrac{h_i}{h_o}=-\dfrac vu=\dfrac{f}{f-u}$`, r`$m<0$ inverted (real image), $m>0$ erect (virtual); $|m|>1$ enlarged`),
  F('Limiting check', r`object at infinity: $v=f$`, r`a convex mirror always gives a virtual, erect, diminished image between $P$ and $F$`))}
${T('Concave mirror: image against object position', ['Object', 'Image', 'Nature and size'], [
  [r`at infinity`, r`at $F$`, 'real, inverted, a point'],
  [r`beyond $C$`, r`between $F$ and $C$`, 'real, inverted, smaller'],
  [r`at $C$`, r`at $C$`, 'real, inverted, same size'],
  [r`between $F$ and $C$`, r`beyond $C$`, 'real, inverted, enlarged'],
  [r`at $F$`, r`at infinity`, 'real, inverted, enlarged'],
  [r`between $F$ and $P$`, r`behind the mirror`, 'virtual, erect, enlarged']])}
${grid(2,
  box('trap', 'Trap', r`<p>The mirror formula has a <b>plus</b> ($\frac1v+\frac1u$), the lens formula a <b>minus</b>. Insert the signs with every number, and a focal length in a liquid does not change for a mirror, only for a lens.</p>`),
  QC(r`A concave mirror has $f=-15$ cm and the object is $10$ cm in front. Where is the image and what is $m$?`, r`$1/v=1/f-1/u=-1/15+1/10=1/30$, so $v=+30$ cm (behind the mirror, virtual) and $m=-v/u=+3$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Refraction and total internal reflection')}
${DEF("Snell's law", r`Light bends at an interface because its speed changes, $n=c/v$. Passing from medium 1 to 2: $n_1\sin i=n_2\sin r$. Entering a denser medium the ray bends <b>towards</b> the normal. The frequency stays the same; the speed and wavelength fall by $n$.`)}
${SPLIT(G.criticalAngle, [PTS('Total internal reflection', [
  r`Only when light goes from a <b>denser to a rarer</b> medium and only if $i>C$, the critical angle, $\sin C=\dfrac{n_2}{n_1}$ ($=\dfrac1n$ for glass to air).`,
  r`Uses: optical fibres, prism binoculars and periscopes, the sparkle of a diamond (small $C$), the mirage.`
])].join(''), 96)}
${grid(3,
  F('Apparent depth', r`$d_{app}=\dfrac{d}{n}$`, r`object in a denser medium seen from above, near-normal viewing`),
  F('Shift through a slab', r`$t\left(1-\dfrac1n\right)$`, r`apparent shift of an object seen through a slab of thickness $t$ and index $n$`),
  F('Single spherical surface', r`$\dfrac{n_2}{v}-\dfrac{n_1}{u}=\dfrac{n_2-n_1}{R}$`, r`$R>0$ when the centre of curvature is on the side the light goes to`))}
${grid(2,
  box('key', 'Key idea', r`<p>Critical angles to remember: water to air $\approx48.6^\circ$ ($\sin C=\tfrac34$), glass $\approx41.8^\circ$, diamond $\approx24.4^\circ$. A ray at $45^\circ$ inside glass is totally reflected, one at $30^\circ$ is not.</p>`),
  box('trap', 'Trap', r`<p>TIR needs $n_1>n_2$. Going from rarer to denser the ray always refracts. Water seems shallower from above because $d_{app}=d/n$, not $nd$.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Thin lenses')}
${SPLIT(G.lensRay, [DEF('Thin lens', r`A lens that bends rays at two curved surfaces. Lens formula (New Cartesian): $\dfrac1v-\dfrac1u=\dfrac1f$; convex $f>0$, concave $f<0$. Magnification $m=\dfrac vu$ ($m<0$ real and inverted).`), PTS('Rays', [
  r`Parallel to the axis: through $F$ on the far side.`,
  r`Through the optical centre: undeviated.`,
  r`Through $F$ on the near side: emerges parallel.`
])].join(''), 96)}
${grid(3,
  F('Lens maker\'s formula', r`$\dfrac1f=\left(\dfrac{n_{lens}}{n_{medium}}-1\right)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$`, r`$R_1>0$ for a surface whose centre is on the outgoing side; biconvex: $R_1>0$, $R_2<0$`),
  F('Lens in a liquid', r`$\dfrac{f_{liq}}{f_{air}}=\dfrac{n-1}{\dfrac{n}{n_{liq}}-1}$`, r`a convex lens in a liquid denser than the glass becomes diverging`),
  F('Power', r`$P=\dfrac1f$ (f in m)`, r`dioptre; negative for a diverging lens; lenses in contact: $P=P_1+P_2$`))}
${grid(3,
  F('Lenses separated by $d$', r`$\dfrac1F=\dfrac1{f_1}+\dfrac1{f_2}-\dfrac{d}{f_1f_2}$`, r`in contact $d=0$: $\dfrac1F=\dfrac1{f_1}+\dfrac1{f_2}$`),
  F('Magnification-driven', r`$u=f\left(\dfrac1m-1\right)$`, r`from $m=\dfrac{f}{f+u}$; skips solving for $v$`),
  F('Displacement method', r`$f=\dfrac{D^2-x^2}{4D}$`, r`object-screen distance $D$, lens positions $x$ apart; smallest $D$ is $4f$`))}
${T('Convex lens: image against object position', ['Object', 'Image', 'Nature and size'], [
  [r`beyond $2F$`, r`between $F$ and $2F$`, 'real, inverted, smaller'],
  [r`at $2F$`, r`at $2F$`, 'real, inverted, same size'],
  [r`between $F$ and $2F$`, r`beyond $2F$`, 'real, inverted, enlarged'],
  [r`at $F$`, r`at infinity`, 'real, inverted, enlarged'],
  [r`between $F$ and the lens`, r`same side as the object`, 'virtual, erect, enlarged']], r`A concave lens always gives a virtual, erect, diminished image.`)}
${grid(2,
  box('key', 'Key idea', r`<p>Biconvex lens, $n=1.5$, equal radii $R$: $f=R$. Plano-convex: $f=2R$. The same $|m|=2$ occurs twice for a convex lens: $m=-2$ (real) at $u=-1.5f$ and $m=+2$ (virtual) at $u=-0.5f$, ratio $3$.</p>`),
  box('trap', 'Trap', r`<p>Use $f$ in <b>metres</b> in $P=1/f$. A lens's focal length changes in a liquid; a mirror's does not. Include the minus sign of a diverging lens when adding powers.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Prism and dispersion')}
${SPLIT(G.prism, [PTS('Prism', [
  r`$r_1+r_2=A$ and the deviation is $\delta=i+e-A$.`,
  r`$\delta$ is least ($\delta_m$) when the ray crosses symmetrically: $i=e$, $r_1=r_2=A/2$. For a thin prism $\delta=(n-1)A$.`,
  r`$n$ is larger for blue than red, so blue bends more: white light <b>disperses</b> into a spectrum.`
])].join(''), 96)}
${grid(3,
  F('Minimum deviation', r`$n=\dfrac{\sin\dfrac{A+\delta_m}{2}}{\sin\dfrac A2}$`, r`$n=\cot\dfrac A2\Rightarrow\delta_m=\pi-2A$`),
  F('Angular dispersion', r`$\delta_v-\delta_r=(n_v-n_r)A$`, r`thin prism`),
  F('Dispersive power', r`$\omega=\dfrac{n_v-n_r}{n_y-1}$`, r`$n_y$ for yellow (mean) light; depends only on the material`))}
${DERIVE('Minimum deviation formula', [
  [r`$i=e$ and $r_1=r_2=r$`, 'the symmetric crossing, where $\\delta$ is least'],
  [r`$r_1+r_2=A\ \Rightarrow\ r=\dfrac A2$`, 'geometry of the prism'],
  [r`$\delta_m=2i-A\ \Rightarrow\ i=\dfrac{A+\delta_m}{2}$`, 'from $\\delta=i+e-A$'],
  [r`$n=\dfrac{\sin i}{\sin r}=\dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$`, "Snell's law at the first face"]])}
${grid(2,
  F('Deviation without dispersion', r`$(n_v-n_r)A=(n'_v-n'_r)A'$`, r`two prisms of different glass placed opposite: the colours recombine, the beam is still bent`),
  F('Dispersion without deviation', r`$(n-1)A=(n'-1)A'$`, r`opposed prisms whose deviations cancel; the colours still spread`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Optical instruments')}
${SPLIT(G.telescope, [PTS('Telescope and microscope', [
  r`Least distance of distinct vision $D=25$ cm. Magnifying power depends on where the final image is: at $D$ (strained eye) or at infinity (relaxed eye, normal adjustment).`,
  r`<b>Astronomical telescope</b>: a long-focus objective makes a real image of a distant object, the eyepiece magnifies it. A reflecting telescope uses a mirror as objective: no chromatic aberration and a larger aperture.`,
  r`<b>Compound microscope</b>: a short-focus objective makes a magnified real image, the eyepiece magnifies that.`
])].join(''), 96)}
${grid(3,
  F('Simple microscope', r`$M=1+\dfrac Df$ (image at $D$)<br>$M=\dfrac Df$ (image at $\infty$)`, r`a convex lens used as a magnifier`),
  F('Compound microscope', r`$M=m_om_e\approx\dfrac{L}{f_o}\cdot\dfrac{D}{f_e}$`, r`image at infinity; $L$ = tube length. Image at $D$: $M=m_o\left(1+\dfrac D{f_e}\right)$`),
  F('Telescope', r`$M=\dfrac{f_o}{f_e},\ \ L=f_o+f_e$`, r`normal adjustment; image at $D$: $M=\dfrac{f_o}{f_e}\left(1+\dfrac{f_e}{D}\right)$`))}
${grid(2,
  F('Telescope resolution', r`$\Delta\theta=\dfrac{1.22\lambda}{D_{ap}}$`, r`smallest resolvable angle (radians); $D_{ap}$ = aperture <b>diameter</b>`),
  box('trap', 'Trap', r`<p>Check where the final image is before choosing a magnification formula. A larger objective aperture gives better resolution and brighter images; a longer $f_o$ gives larger magnification.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, "Wave optics: Huygens' principle and interference")}
${DEF("Huygens' principle", r`Every point on a wavefront is a source of secondary wavelets; the new wavefront is the envelope of the wavelets a moment later. It gives the laws of reflection and refraction, and shows that in a medium the wave speed is $c/n$ while the frequency is unchanged. A point source gives spherical wavefronts, a distant source plane ones.`)}
${grid(3,
  F('Phase and path', r`$\Delta\phi=\dfrac{2\pi}{\lambda}\Delta x$`, r`path difference $\lambda\leftrightarrow2\pi$`),
  F('Two-source intensity', r`$I=I_1+I_2+2\sqrt{I_1I_2}\cos\phi$`, r`equal sources: $I=4I_0\cos^2\dfrac\phi2$; sources must be <b>coherent</b> (constant phase difference)`),
  F('Max to min ratio', r`$\dfrac{I_{max}}{I_{min}}=\left(\dfrac{\sqrt{I_1}+\sqrt{I_2}}{\sqrt{I_1}-\sqrt{I_2}}\right)^2$`, r`$I\propto$ slit width; widths $4:1$ give amplitudes $2:1$ and a ratio of $9$`))}
${SPLIT(G.ydse, [PTS("Young's double slit (YDSE)", [
  r`Two coherent slits $d$ apart, a screen $D$ away. The path difference at height $y$ is $\Delta x\approx\dfrac{yd}{D}$.`,
  r`Bright fringes at $\Delta x=n\lambda$, dark at $(n+\tfrac12)\lambda$; all fringes have equal width $\beta=\dfrac{\lambda D}{d}$, independent of the order.`,
  r`White light: the central fringe is white, coloured fringes on either side.`
])].join(''), 96)}
${DERIVE('Fringe positions in YDSE', [
  [r`$S_2P-S_1P\approx d\sin\theta\approx\dfrac{yd}{D}$`, 'small angles, $D\\gg d$'],
  [r`bright: $\dfrac{yd}{D}=n\lambda\ \Rightarrow\ y_n=\dfrac{n\lambda D}{d}$`, 'waves arrive in phase'],
  [r`$\beta=y_{n+1}-y_n=\dfrac{\lambda D}{d}$`, 'the same for every order']])}
${SPLIT(G.yPattern, F('Fringe width', r`$\beta=\dfrac{\lambda D}{d}$`, r`angular width $\dfrac\lambda d$; in a medium $\beta'=\dfrac{\beta}{\mu}$; doubling $d$ halves $\beta$`), 96)}
${grid(2,
  F('Thin film on one slit', r`shift $=\dfrac{(\mu-1)tD}{d}$`, r`toward the covered slit; the pattern moves by $\dfrac{(\mu-1)t}{\lambda}$ fringes`),
  F('Fringes coincide', r`$n\lambda_1=m\lambda_2$`, r`take the smallest integers: $480$ nm and $600$ nm first coincide at order $5$ of the $480$ nm pattern`))}
${grid(2,
  box('trap', 'Trap', r`<p>Intensity goes as slit <b>width</b>, amplitude as its square root. In YDSE $n\lambda$ gives <b>maxima</b>; in a single slit $a\sin\theta=n\lambda$ gives <b>minima</b>.</p>`),
  QC(r`Equal sources of intensity $I_0$ with a path difference $\lambda/3$. Resultant intensity?`, r`$\phi=\dfrac{2\pi}3$, $I=4I_0\cos^2\dfrac\pi3=I_0$.`))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Diffraction and polarisation')}
${SPLIT(G.singleSlit, [PTS('Single-slit diffraction', [
  r`A slit of width $a$ spreads light into a pattern: a wide bright central maximum with weaker, narrower maxima on both sides.`,
  r`Minima at $a\sin\theta=n\lambda$ ($n=\pm1,\pm2,\dots$); the central maximum is bounded by $n=\pm1$.`,
  r`Linear width of the central maximum $\dfrac{2\lambda D}{a}$, twice that of each secondary maximum, $\dfrac{\lambda D}{a}$. Distance between the $m$th and $n$th minima: $|n-m|\dfrac{\lambda D}{a}$.`
])].join(''), 96)}
${SPLIT(G.brewster, [DEF('Polarisation', r`In unpolarised light the electric vector points in all directions across the beam; a Polaroid passes only one direction, so the light is <b>plane polarised</b> and, from unpolarised light, its intensity falls to half. This shows light is a transverse wave.`), F('Brewster\'s law', r`$\tan\theta_B=n$`, r`reflected light fully polarised, reflected $\perp$ refracted; $\theta_B+r=90^\circ$`)].join(''), 96)}
${grid(3,
  F('Malus\'s law', r`$I=I_0\cos^2\theta$`, r`polarised light of intensity $I_0$ through a Polaroid at angle $\theta$ to its direction`),
  F('Unpolarised light', r`$I=\dfrac{I_0}{2}$`, r`after the first Polaroid; then apply $\cos^2\theta$ for each later one`),
  F('Third Polaroid between crossed ones', r`$I=\dfrac{I_0}{8}\sin^22\theta$`, r`unpolarised $I_0$; maximum $\dfrac{I_0}{8}$ at $\theta=45^\circ$`))}
${grid(2,
  box('trap', 'Trap', r`<p>A Polaroid does not halve light that is already polarised: use $\cos^2\theta$. Halve only for <b>unpolarised</b> input.</p>`),
  CHK(r`<p>Crossed Polaroids ($90^\circ$) give zero; parallel ones ($0^\circ$) give the full intensity. Check any chain against these two limits.</p>`))}`

// ------------------------------------------------------------ 9
const s9 = r`${h3(9, 'Worked examples')}
${grid(2,
  ex('Convex lens', r`<p>$f=20$ cm, object $30$ cm from the lens. Image position and magnification?</p>`, r`$\dfrac1v=\dfrac1f+\dfrac1u=\dfrac1{20}-\dfrac1{30}=\dfrac1{60}$: $v=60$ cm (real); $m=v/u=-2$`),
  ex('Same magnification twice', r`<p>A convex lens $f=20$ cm gives magnification $2$ at two object distances. Ratio of the distances?</p>`, r`$u=f(1/m-1)$: $m=-2\Rightarrow30$ cm, $m=+2\Rightarrow10$ cm; ratio $3$`))}
${grid(2,
  ex('Lens in a liquid', r`<p>A biconvex lens ($n=1.5$, $f=20$ cm in air) is put in a liquid of index $1.6$. New focal length?</p>`, r`$\dfrac{f_l}{f_a}=\dfrac{0.5}{1.5/1.6-1}=-8$, so $f_l=-160$ cm (diverging)`),
  ex('Minimum deviation', r`<p>A prism with $A=60^\circ$ and $n=\sqrt2$. Minimum deviation?</p>`, r`$\sin\dfrac{60^\circ+\delta_m}{2}=\sqrt2\sin30^\circ=\dfrac{1}{\sqrt2}$, so $\dfrac{60^\circ+\delta_m}{2}=45^\circ$, $\delta_m=30^\circ$`))}
${grid(2,
  ex('Telescope and microscope', r`<p>Telescope $f_o=100$ cm, $f_e=5$ cm (normal adjustment); microscope $f_o=1$ cm, $f_e=5$ cm, tube $20$ cm, image at infinity.</p>`, r`telescope: $M=20$, tube $105$ cm; microscope: $M=\dfrac{L}{f_o}\dfrac{D}{f_e}=20\times5=100$`),
  ex('YDSE and a film', r`<p>$\lambda=600$ nm, $D=1$ m, $d=1$ mm. Fringe width in air and in water ($\mu=4/3$); shift when a $10\ \mu$m film of $\mu=1.5$ covers one slit?</p>`, r`$\beta=0.6$ mm; in water $0.45$ mm; shift $\dfrac{(\mu-1)tD}{d}=5$ mm ($\approx8.3$ fringes) toward the covered slit`))}
${grid(2,
  ex('Single slit', r`<p>$\lambda=500$ nm, $a=0.2$ mm, screen $1$ m away. Width of the central maximum?</p>`, r`$\dfrac{2\lambda D}{a}=\dfrac{2\times500\times10^{-9}\times1}{0.2\times10^{-3}}=5$ mm`),
  ex('Polaroids', r`<p>Unpolarised light $I_0$ passes two Polaroids at $30^\circ$. Transmitted intensity?</p>`, r`$\dfrac{I_0}{2}\cos^230^\circ=\dfrac{3I_0}{8}$`))}
${grid(2,
  ex('Apparent depth and TIR', r`<p>A coin lies $12$ cm under water ($n=4/3$). Apparent depth? And does a ray meeting a glass-air surface at $45^\circ$ escape ($n=1.5$)?</p>`, r`$d_{app}=12/(4/3)=9$ cm; $\sin C=1/1.5\Rightarrow C=41.8^\circ<45^\circ$: totally reflected`),
  ex('Lenses in contact', r`<p>A convex lens $f=20$ cm touches a concave one $f=-10$ cm. Equivalent focal length?</p>`, r`$P=5-10=-5$ D, so $F=-20$ cm (diverging)`))}

${h3(10, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Signs first (New Cartesian: distances from the pole, positive along the incident light). Is it a mirror (plus) or a lens (minus)? Is the object in air or a liquid? In wave optics: maxima or minima, width or intensity?</p>`)}
<ul class="check">
  <li>Mirror $\frac1v+\frac1u=\frac1f$, $f=R/2$, $m=-v/u$; lens $\frac1v-\frac1u=\frac1f$, $m=v/u$; $P=1/f$ with $f$ in metres.</li>
  <li>Snell $n_1\sin i=n_2\sin r$; $\sin C=n_2/n_1$; $d_{app}=d/n$; lens maker $\frac1f=(n_{rel}-1)(\frac1{R_1}-\frac1{R_2})$.</li>
  <li>Prism $\delta=i+e-A$, $n=\frac{\sin\frac{A+\delta_m}2}{\sin\frac A2}$, thin $(n-1)A$; $\omega=\frac{n_v-n_r}{n_y-1}$.</li>
  <li>Telescope $M=f_o/f_e$, $L=f_o+f_e$; microscope $M\approx\frac{L}{f_o}\frac{D}{f_e}$; $\Delta\theta=1.22\lambda/D_{ap}$.</li>
  <li>YDSE $\beta=\lambda D/d$ (divide by $\mu$ in a medium); film shift $(\mu-1)tD/d$; $I=4I_0\cos^2(\phi/2)$; widths $4:1$ give $I_{max}/I_{min}=9$.</li>
  <li>Single slit minima $a\sin\theta=n\lambda$, central width $2\lambda D/a$; Malus $I_0\cos^2\theta$; Brewster $\tan\theta_B=n$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}`, { title: 'Optics (Ray & Wave)', meta })
