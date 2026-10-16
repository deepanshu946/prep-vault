# JEE Main Mathematics, group math-b (calculus, geometry, vectors, statistics)

Checked: 2026-10-16. Chapters: limits-continuity-differentiability, integral-calculus, differential-equations, coordinate-geometry, three-d-geometry, vector-algebra, statistics-probability.

## Sources
- Official NTA site not fetched (403 per BRIEF_SPEC). pw.live maths syllabus URL returned 404.
- eSaral, https://www.esaral.com/jee/jee-main-maths-syllabus/ (fetcher gave short excerpts only, quoted below). Unit numbering on that page is inconsistent (DE shown under "Unit 10: Differential Calculus").
- Everything else is the NTA 2024-onward reduced syllabus as recalled: **all topic wording below is `verify`** unless marked "(eSaral)".

## 1. NTA topics mapped to our chapters
| NTA unit (as recalled) | Our chapter | Topic wording |
|---|---|---|
| 8 Limit, continuity and differentiability | limits-continuity-differentiability | Real-valued functions, algebra of functions, polynomial/rational/trig/log/exponential functions, inverse function, graphs of simple functions; "Limits, continuity, and differentiability" (eSaral); differentiation of sum, difference, product, quotient; trig, inverse trig, log, exponential, composite, implicit functions; derivatives up to order two; "Applications of derivatives: rate of change of quantities, monotonic increasing and decreasing functions" (eSaral), maxima and minima of functions of one variable. `verify` |
| 9 Integral calculus | integral-calculus | "Integral as an antiderivative" (eSaral); fundamental integrals (algebraic, trig, exp, log); substitution, parts, partial fractions; integration using trig identities; standard forms $\int\frac{dx}{x^2\pm a^2}$, $\int\frac{dx}{\sqrt{x^2\pm a^2}}$, $\int\frac{dx}{a^2-x^2}$, $\int\frac{dx}{\sqrt{a^2-x^2}}$, $\int\frac{dx}{ax^2+bx+c}$, $\int\frac{(px+q)dx}{ax^2+bx+c}$, $\int\sqrt{a^2\pm x^2}dx$, $\int\sqrt{x^2-a^2}dx$; "Fundamental theorem of calculus" (eSaral); "Properties of definite integrals, evaluation of definite integrals, and determining areas" of regions bounded by simple curves in standard form (eSaral, partial). `verify` |
| 10 Differential equations | differential-equations | "Ordinary differential equations, their order and degree"; "Formation of differential equations"; "The solution of differential equations by the method of separation of variables" (all eSaral); solution of homogeneous and linear DE $\frac{dy}{dx}+p(x)y=q(x)$. `verify` (eSaral's last bullet was garbled) |
| 11 Co-ordinate geometry | coordinate-geometry | "Cartesian system of rectangular coordinates in a plane, distance formula, section formula, locus and its equation" (eSaral); slope, parallel/perpendicular lines, intercepts; straight line forms, intersection, angle between lines, concurrence, distance of point from line, coordinates of centroid, orthocentre, circumcentre; circle: standard and general form, radius and centre, diameter-endpoint form, intersection of a line and a circle with centre at origin; "Sections of conics, equations of conic sections (parabola, ellipse, and hyperbola) in standard forms" (eSaral). `verify` whether tangents/normals to conics are still listed (recalled: removed in 2024; tangent-condition questions still appear in 2024-26 PYQs) |
| 12 Three dimensional geometry | three-d-geometry | "Coordinates of a point in space, the distance between two points" (eSaral); section formula, direction ratios and direction cosines, angle between two intersecting lines; "Skew lines, the shortest distance between them, and their equation" (eSaral); equations of a line. Planes: recalled as **removed** from the 2024 syllabus. `verify` |
| 13 Vector algebra | vector-algebra | "Vectors and scalars, the addition of vectors, and components of a vector in two and three-dimensional space" (eSaral); scalar and vector products. eSaral also lists "vector triple product"; my recall of the 2024 PDF is "scalar and vector products" only. `verify` (PYQs 2024-26 still use $\vec a\times(\vec b\times\vec c)$ and box products, see below) |
| 14 Statistics and probability | statistics-probability | "Measures of dispersion: calculation of mean, median, mode of grouped and ungrouped data" (eSaral); standard deviation, variance and mean deviation for grouped and ungrouped data; "Probability: probability of an event, addition and multiplication theorem of probability, Bayes' theorem" (eSaral); probability distribution of a random variate. `verify` |

## 2. Tagged-PYQ counts (maths, all tagged papers)
Script over `content/pyq/jee_main/*.json`, subject `math`, chapter != `jee-unsorted`. Tagged papers in the folder are 2019, 2024, 2025 **and 2026** (the 2026 sessions are tagged too), so counts include 2026. Image-only stems are counted (tags exist) but not quoted.

Whole subject, descending: coordinate-geometry 225, integral-calculus 162, limits-continuity-differentiability 157, sets-relations-functions 120, complex-quadratic 110, statistics-probability 105, sequences-series 102, matrices-determinants 98, three-d-geometry 97, vector-algebra 84, differential-equations 75, permutations-combinations 62, binomial-theorem 55, trigonometry 53.

**Tier cut**: 14 chapters ranked by count; top 5 = high (>=110), middle 4 = medium (97-105), bottom 5 = low (<=84). (14 does not split in exact thirds; I put the extra chapter in each outer band.)

| Our chapter | Count | Tier | Subtopics |
|---|---|---|---|
| coordinate-geometry | 225 | high | ellipse-hyperbola 75, straight-lines 64, circles 51, parabola 35 |
| integral-calculus | 162 | high | definite 78, area 57, indefinite 27 |
| limits-continuity-differentiability | 157 | high | continuity-differentiability 44, applications-of-derivatives 42, limits 37, derivatives 34 |
| statistics-probability | 105 | medium | probability 54, statistics 43, distributions 8 |
| three-d-geometry | 97 | medium | lines-planes 97 |
| vector-algebra | 84 | low | vectors 84 |
| differential-equations | 75 | low | solving 72, order-degree-formation 3 |

Syllabus-drift evidence from stems (keyword counts by year): "plane" in 3D stems 2019: 8, 2024: 1, 2025: 2, 2026: 2 (consistent with planes leaving the syllabus); "Rolle"/"mean value"/"Lagrange": 0 tagged hits; triple-product-shaped stems ($\times$ twice, or $\cdot$ with $\times$) in vectors: 2024: 15, 2025: 2, 2026: 10; "normal" in conic stems: 2019 only (4).

## 3. Gaps
- Every NTA unit above has a home chapter. Applications of derivatives live inside limits-continuity-differentiability (our taxonomy), not a separate chapter.
- Functions/inverse functions, graphs of simple functions (first line of NTA unit 8) are taught in sets-relations-functions (group math-a); the calculus brief only uses them.
- Probability distribution of a random variable lives in subtopic `distributions` (8 tagged). Binomial distribution: recalled as dropped in 2024; 1 hit (2019). `verify`.
- three-d-geometry subtopic slug is `lines-planes` though planes appear to be out of the current syllabus: keep plane formulas short and flagged.
