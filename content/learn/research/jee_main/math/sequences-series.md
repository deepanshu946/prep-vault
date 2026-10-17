---
chapter: sequences-series
name: Sequences & Series
nta_topics: ["Unit 6 Sequence and Series: arithmetic and geometric progressions, insertion of arithmetic, geometric means between two given numbers, relation between A.M. and G.M. (Careers360 and Vedantu mirrors agree)"]
ncert: ["XI: Sequences and Series"]
reference_books: ["Cengage (G. Tewani), Algebra: Progression and Series", "Hall and Knight, Higher Algebra: Arithmetical Progression; Geometrical Progression; Harmonical Progression; Summation of Series"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- ap-gp-hp: AP and GP terms and sums, infinite GP, means (AM, GM, HM) and inequalities, insertion of means, mixed AP/GP word problems, HP via reciprocals.
- special-series: $\sum n,\sum n^2,\sum n^3$, method of differences, telescoping (partial fractions, factorials, surds), AGP, series with factorials and limits.

## Must-know formulas
### AP (first term a, common difference d)
**n-th term**: $a_n=a+(n-1)d$; from the end: $l-(n-1)d$.
**Sum**: $S_n=\frac n2[2a+(n-1)d]=\frac n2(a+l)$.
**Term from sums**: $a_n=S_n-S_{n-1}$; $S_n$ quadratic in n with no constant term iff AP.
**Equal blocks**: $S_{3n}=3(S_{2n}-S_n)$.
**Three / four terms**: $a-d,a,a+d$; $a-3d,a-d,a+d,a+3d$.
**n AMs between a and b**: $d=\frac{b-a}{n+1}$; sum of the AMs $=\frac{n(a+b)}2$.
### GP (first term a, ratio r)
**n-th term**: $ar^{n-1}$. **Sum**: $S_n=\frac{a(r^n-1)}{r-1}$ ($r\ne1$). **Infinite** ($|r|<1$): $S_\infty=\frac a{1-r}$.
**Blocks**: $S_n,\ S_{2n}-S_n,\ S_{3n}-S_{2n}$ are in GP.
**n GMs between a and b**: $r=\left(\frac ba\right)^{\frac1{n+1}}$; product of the GMs $=(ab)^{n/2}$.
**Three terms**: $\frac ar,a,ar$.
### HP and means (a, b > 0)
**HP**: reciprocals in AP; $H=\frac{2ab}{a+b}$.
**Means**: $A=\frac{a+b}2$, $G=\sqrt{ab}$; $A\ge G\ge H$, equality iff $a=b$; $G^2=AH$.
**AM-GM (n numbers)**: $\frac{x_1+\dots+x_n}n\ge\sqrt[n]{x_1\cdots x_n}$, equality iff all equal; weighted form for $x^2y^3$-type maxima.
### Special sums
**Powers**: $\sum_{k=1}^nk=\frac{n(n+1)}2$, $\sum k^2=\frac{n(n+1)(2n+1)}6$, $\sum k^3=\left(\frac{n(n+1)}2\right)^2$.
**Products**: $\sum k(k+1)=\frac{n(n+1)(n+2)}3$; generally $\sum k(k+1)\cdots(k+m-1)=\frac{n(n+1)\cdots(n+m)}{m+1}$.
**Telescoping**: $\sum_{k=1}^n\frac1{k(k+1)}=1-\frac1{n+1}$; $\sum_{k=1}^n\frac1{k(k+1)(k+2)}=\frac14-\frac1{2(n+1)(n+2)}$.
**Surds**: $\sum_{k=1}^{n-1}\frac1{\sqrt k+\sqrt{k+1}}=\sqrt n-1$.
**AGP (infinite)**: $\sum_{k\ge0}(a+kd)r^k=\frac a{1-r}+\frac{dr}{(1-r)^2}$, $|r|<1$.
**Finite** $\sum_{k=1}^nkx^k$: multiply by x and subtract (S - xS), e.g. $\sum_{k=1}^{20}\frac k{2^k}=2-\frac{11}{2^{19}}$.
**Exponential series** (for factorial sums): $\sum_{k\ge0}\frac1{k!}=e$.

## Standard results and shortcuts
- If $a,b,c$ in AP: $2b=a+c$; GP: $b^2=ac$; HP: $b=\frac{2ac}{a+c}$.
- AP with $a_m=n$, $a_n=m$ ($m\ne n$): $a_{m+n}=0$. AP with $S_p=q$, $S_q=p$: $S_{p+q}=-(p+q)$ (checked p = 3, q = 5).
- Terms of an AP that are also in another AP form an AP with difference $\operatorname{lcm}(d_1,d_2)$ (common terms of two APs).
- Common factorial trick: write the numerator in falling/rising factorial pieces so that $\frac{(k+1)(k+2)(k+3)-1}{(k+3)!}=\frac1{k!}-\frac1{(k+3)!}$ (PYQ 20250129s1-q16: limit $\frac53$).
- If an AP is also a GP, it is constant.
- Sum of an infinite GP exists only for $|r|<1$.
- Interior angles of a polygon in AP: sum $=(n-2)180^\circ$ with largest $=a+(n-1)d$ (PYQ 20250128s2-q24: n = 20).

## Method templates
1. **Two sums given, find another**: write each $S_n$ as $\frac n2(2a+(n-1)d)$, solve the 2 x 2 linear system for a, d. PYQ 20240130s1-q62: $a=-8$, $d=5$, $S_{15}-S_5=395$.
2. **AP terms forming a GP**: put terms as $a+kd$, use $b^2=ac$, cancel $d\ne0$. PYQ 20240131s2-q64: $(1+7d)^2=(1+d)(1+43d)\Rightarrow d=5$, $S_{20}=970$.
3. **General term then sum**: find $T_k$ (often via $S_k-S_{k-1}$ or by spotting the pattern), expand into powers of k, use the power sums.
4. **Telescoping**: partial fractions $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$; $\frac{k}{k^4+k^2+1}=\frac12\left(\frac1{k^2-k+1}-\frac1{k^2+k+1}\right)$; for three factors $\frac1{k(k+1)(k+2)}=\frac12\left(\frac1{k(k+1)}-\frac1{(k+1)(k+2)}\right)$.
5. **AGP / $\sum kx^k$**: write S, multiply by the ratio, subtract, sum the resulting GP.
6. **Minimum / maximum with a fixed sum or product**: AM-GM, splitting terms to make the product constant (e.g. minimise $4x+\frac9x$: $\ge2\sqrt{36}=12$).
7. **Counting common terms of two APs**: general terms equal, solve the linear Diophantine equation, count within both ranges (PYQ 20260402s1-q05).
8. **Factorial series with a limit**: rewrite the term as a difference of $\frac1{k!}$-type pieces, sum the tails using $e$.

## Common traps and misconceptions
- $S_n$ formula uses n terms; "between" a and b excludes a and b when inserting means.
- GP ratio can be negative; $b^2=ac$ does not fix the sign of b.
- Infinite GP needs $|r|<1$; check it before using $\frac a{1-r}$.
- AM-GM needs positive terms and the equality case must be attainable.
- $T_n=S_n-S_{n-1}$ holds for $n\ge2$; check $T_1=S_1$ separately.
- In telescoping, keep track of which terms survive at both ends (two may survive at each end).
- "Non-constant AP" means $d\ne0$; use it to cancel d.

## How JEE Main asks it
- About 1 to 2 per paper; MCQ 51, numerical 16 of 67 tagged (2019/24/25).
- AP/GP: sums given, find a term; AP terms in GP; means and AM-GM bounds; word problems (polygons, triangles with sides in AP).
- Special series: telescoping fractions, $\sum$ of a given $T_r$, factorial series with $n\to\infty$, surd telescoping, merged with straight lines or limits.
- NTA text names only AP, GP, means and AM-GM, but special series keep appearing (24 tagged in 2019/24/25, more in 2026).

## PYQ evidence
67 tagged (2019/24/25): ap-gp-hp 43, special-series 24; plus 35 in 2026 papers.
- jee_main-20240130s1-q62: "Let $S_{a}$ denote the sum of first n terms an arithmetic progression. If $S_{20} = 790$ and $S_{10} = 145$, then $S_{15} - S_{5}$ is:" (answer 395, checked)
- jee_main-20240131s2-q64: "Let $2^{nd}$, $8^{th}$ and $44^{th}$, terms of a non-constant A. P. be respectively the $1^{st}$, $2^{nd}$ and $3^{rd}$ terms of G. P. If the first term of A.P. is 1 then the sum of first 20 terms is equal to" (answer 970)
- jee_main-20250129s1-q16: "The value of $\lim_{n \to \infty} \left( \sum_{k=1}^{n} \frac{k^3 + 6k^2 + 11k + 5}{(k+3)!} \right)$ is:" (answer 5/3, checked)
- jee_main-20190408s2-q65: "The sum $\sum_{k=1}^{20} k \frac{1}{2^k}$ is equal to" (answer $2-\frac{11}{2^{19}}$, checked)
- jee_main-20250128s2-q24: "The interior angles of a polygon with n sides, are in an A.P. with common difference $6^{\circ}$. If the largest interior angle of the polygon is $219^{\circ}$, then n is equal to" (answer 20, checked)

## Figures worth drawing
- Number line with a, the n inserted AMs, b (equal steps) and a log-scale line for GMs (equal ratios).
- Inequality ladder $A\ge G\ge H$ with $G^2=AH$; semicircle construction showing AM (radius) and GM (half-chord).
- Telescoping diagram: a row of terms with cancelling pairs crossed out, survivors at the ends.
- Table of standard sums with n = 10 values ($55$, $385$, $3025$) for quick self-checks.

## Needs verification
- Whether HP, AGP and $\sum n^2$/$\sum n^3$ are in the current NTA text: the mirrors' Unit 6 wording lists only AP, GP, insertion of means and AM-GM; the PYQs still use them. Keep on the sheet, marked "asked in PYQs".
- jee_main-20250128s2-q24's polygon has a 219 degree angle (a non-convex polygon); the key 20 is consistent with the AP arithmetic.
