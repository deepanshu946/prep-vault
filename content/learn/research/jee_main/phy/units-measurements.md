---
chapter: units-measurements
name: Units & Measurements
nta_topics: ["Units and Measurements: units of measurement, system of units, SI units, fundamental and derived units, least count, significant figures, errors in measurements, dimensions of physical quantities, dimensional analysis and its applications (recalled wording, verify against NTA PDF)"]
ncert: ["XI: Units and Measurement"]
reference_books: ["Vol 1: Physics and Mathematics (dimensions part); Introduction to Physics"]
tier: low
confidence: medium
---
## Subtopics
- SI units and dimensions: 7 base units, dimensional formulas of common quantities.
- Dimensional analysis: checking, deriving relations, converting units, new base sets.
- Significant figures and rounding.
- Errors: absolute, relative, percentage, propagation.

## Must-know formulas
**Unit conversion** — $n_2=n_1\left[\frac{M_1}{M_2}\right]^a\left[\frac{L_1}{L_2}\right]^b\left[\frac{T_1}{T_2}\right]^c$ — for quantity of dimension $[M^aL^bT^c]$.
**Mean absolute error** — $\overline{\Delta a}=\frac1n\sum|a_i-\bar a|$
**Relative error** — $\delta=\overline{\Delta a}/\bar a$; percentage $=\delta\times100\%$
**Sum/difference** — $\Delta Z=\Delta A+\Delta B$ — absolute errors add for both $A+B$ and $A-B$.
**Product/power** — $Z=\frac{A^pB^q}{C^r}\Rightarrow \frac{\Delta Z}{Z}=p\frac{\Delta A}{A}+q\frac{\Delta B}{B}+r\frac{\Delta C}{C}$ — maximum error.
Key dimensions: $G[M^{-1}L^3T^{-2}]$, $h[ML^2T^{-1}]$, $\varepsilon_0[M^{-1}L^{-3}T^4A^2]$, $\mu_0[MLT^{-2}A^{-2}]$, $R(\Omega)[ML^2T^{-3}A^{-2}]$, $C[M^{-1}L^{-2}T^4A^2]$, $L(H)[ML^2T^{-2}A^{-2}]$, $B[MT^{-2}A^{-1}]$, surface tension $[MT^{-2}]$, viscosity $\eta[ML^{-1}T^{-1}]$, $Y$, pressure $[ML^{-1}T^{-2}]$.

## Standard results and shortcuts
- Dimensionless combos: $RC$, $L/R$, $\sqrt{LC}$ have dimension $[T]$; $1/\sqrt{\mu_0\varepsilon_0}$ = speed; $\frac{e^2}{4\pi\varepsilon_0\hbar c}$ dimensionless.
- Angle, strain, refractive index, relative density: dimensionless (angle has a unit, rad).
- Arguments of sin, exp, log must be dimensionless.

## Common traps
- Sig figs: result of $\times/\div$ keeps least sig figs of inputs; $+/-$ keeps least decimal places. Exact counting numbers (e.g. "7 squares") do not limit sig figs (PYQ jee_main-20190409s2-q01).
- Trailing zeros after decimal are significant; $0.00340$ has 3.
- Errors never subtract.
- Density of cube $\rho=m/a^3$: $\Delta\rho/\rho=\Delta m/m+3\Delta a/a$.

## How JEE Main asks it
MCQ, usually Q1 of section A: find dimensions of $Y$ in $X=5YZ^2$, new base units (S, I, h), % error in a derived quantity, sig-fig rounding; assertion-reason on dimensional homogeneity.

## PYQ evidence
54 tagged: units-dimensions 40, errors 14.
- jee_main-20190408s2-q03: "If Surface tension (S), Moment of Inertia (I) and Planck's constant (h), were to be taken as the fundamental units, the dimensional formula for linear momentum would be:"
- jee_main-20190409s1-q01: "In the density measurement of a cube, the mass and edge length are measured as $(10.00 \pm 0.10)$ kg and $(0.10 \pm 0.01)$ m, respectively. The error in the measurement of density is:"
- jee_main-20190409s2-q01: "The area of a square is 5.29 cm². The area of 7 such squares taking into account the significant figures is:"
- jee_main-20190410s2-q01: "In the formula $X = 5YZ^2$, X and Z have dimensions of capacitance and magnetic field, respectively. What are the dimensions of Y in SI units?"

## Figures worth drawing
- Table: base quantities and SI units. Table of electrical dimensions.

## Needs verification
- NTA wording of the unit (not fetched verbatim).
- Some coaching notes use $\sqrt{\sum}$ (quadrature) error combining; JEE Main answers use linear addition (maximum error). Confirmed by past keys in our data? Not checked here.
