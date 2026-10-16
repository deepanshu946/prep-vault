---
chapter: binomial-theorem
name: Binomial Theorem
nta_topics: ["Unit 5 Binomial Theorem and its Simple Applications: binomial theorem for a positive integral index, general term and middle term, and simple applications (Careers360 and Vedantu mirrors agree)"]
ncert: ["XI: Binomial Theorem"]
reference_books: ["Cengage (G. Tewani), Algebra: Binomial Theorem", "Hall and Knight, Higher Algebra: Binomial Theorem, Positive Integral Index"]
tier: low
confidence: high
---
## Subtopics (revision order)
- binomial (single taxonomy subtopic). Inside it: expansion and general term; specific coefficient / constant term; middle term; greatest coefficient and greatest term; sums of binomial coefficients; products of expansions; remainders and divisibility; integral and fractional parts; rational (integral) terms; multinomial term count.

## Must-know formulas
### Expansion
**Binomial theorem** ($n\in\mathbb N$): $(x+y)^n=\sum_{r=0}^n\binom nr x^{n-r}y^r$; $n+1$ terms.
**General term**: $T_{r+1}=\binom nr x^{n-r}y^r$ (the $(r+1)$-th term).
**Middle term**: n even: $T_{\frac n2+1}$; n odd: $T_{\frac{n+1}2}$ and $T_{\frac{n+3}2}$.
**r-th term from the end**: $(n-r+2)$-th term from the start.
**Greatest coefficient**: $\binom n{n/2}$ (n even), $\binom n{(n-1)/2}=\binom n{(n+1)/2}$ (n odd).
**Greatest term** of $(1+x)^n$, $x>0$: $\frac{T_{r+1}}{T_r}=\frac{n-r+1}r\,x$; greatest at $r=\left\lfloor\frac{(n+1)x}{1+x}\right\rfloor$ (if $\frac{(n+1)x}{1+x}$ is an integer k, $T_k$ and $T_{k+1}$ tie).
**Number of terms of** $(x_1+\dots+x_k)^n$: $\binom{n+k-1}{k-1}$.
### Sums of coefficients ($C_r=\binom nr$)
**All**: $\sum C_r=2^n$; **even-indexed** = **odd-indexed** $=2^{n-1}$; **alternating** $\sum(-1)^rC_r=0$.
**Weighted**: $\sum rC_r=n2^{n-1}$; $\sum r^2C_r=n(n+1)2^{n-2}$.
**Integrated**: $\sum\frac{C_r}{r+1}=\frac{2^{n+1}-1}{n+1}$.
**Squares**: $\sum C_r^2=\binom{2n}n$; $\sum C_rC_{r+k}=\binom{2n}{n+k}$; $\sum rC_r^2=n\binom{2n-1}{n-1}$.
**Alternating squares**: $\sum(-1)^rC_r^2=0$ (n odd), $(-1)^{n/2}\binom n{n/2}$ (n even).
**Hockey stick**: $\sum_{r=k}^{m}\binom rk=\binom{m+1}{k+1}$.
**Sum of coefficients of a polynomial** $f(x)$: $f(1)$; even-power part $\frac{f(1)+f(-1)}2$.

## Standard results and shortcuts
- $(\sqrt a+\sqrt b)^n+(\sqrt a-\sqrt b)^n$ keeps only even powers of $\sqrt b$: an integer for integer a, b in the $(x+\sqrt y)$ form. If $0<x-\sqrt y<1$, then $[(x+\sqrt y)^n]=I-1$ where $I$ is that integer sum; $(7+4\sqrt3)^{25}$ has odd integral part (checked).
- Remainder of $a^n$ mod m: write $a=km\pm1$ or find a small power $\equiv\pm1$ ($7^2=49\equiv1\pmod{48}$, so $7^{100}\equiv1$).
- $\sum_{r}(\alpha r^2+\beta r+\gamma)C_r$: split into the three standard sums. PYQ 20240408s1-q83: $\sum(4r^2+2r+1)C_r=2^n(n+1)^2$.
- Rational/integral terms in $(a^{1/p}+b^{1/q})^n$: need $p\mid(n-r)$ and $q\mid r$; count r in $0..n$.
- Coefficient of $x^k$ in $(1+x)^m+(1+x)^{m+1}+\dots+(1+x)^N$: use hockey stick or sum the GP in $(1+x)$ first.
- $\sum_{k=0}^{n}x^k(1+x)^{n-k}=(1+x)^{n+1}-x^{n+1}$ (a GP with ratio $\frac{x}{1+x}$).
- $\sum k\,t^k$ (AGP in $t=1+x$): $S=\frac{t(1-t^n)}{(1-t)^2}-\frac{n t^{n+1}}{1-t}$ (PYQ 20240406s2-q82, answer 3660 checked).

## Method templates
1. **Specific coefficient / constant term**: write $T_{r+1}$ with the power of x as a function of r, set it equal to the target, solve for integer r in $0..n$. For a product $(\text{polynomial})\times(\dots)^n$, collect contributions from each term of the polynomial. PYQ 20240405s1-q83: $108p=54$ (checked exactly).
2. **Sums with $C_r$**: identify the generating function: differentiate $(1+x)^n$ for $rC_r$, integrate for $\frac{C_r}{r+1}$, multiply two expansions and compare coefficients for $\sum C_rC_{r+k}$; then put $x=1$ or $-1$.
3. **Remainder / divisibility**: express the base as (multiple of m) $\pm1$, expand, and read the remainder from the last one or two terms. For mod 7: $2^3\equiv1$, $4^3\equiv1$, $8\equiv1$.
4. **Integral part of $(a+\sqrt b)^n$**: pair with the conjugate $f'=(a-\sqrt b)^n\in(0,1)$; $I+f+f'=$ even integer, so $f+f'=1$ and $I$ is odd (when the integer sum is even).
5. **Coefficients in AP / ratio given**: write $\binom n{r-1},\binom nr,\binom n{r+1}$ ratios as $\frac{r}{n-r+1}$ and solve; AP gives $n^2-(4r+1)n+4r^2-2=0$.
6. **Counting rational terms**: translate to congruences on r (e.g. $r\equiv0\pmod{12}$ and $3\mid n-r$), count with floor division.
7. **Greatest term**: compute the ratio $\frac{T_{r+1}}{T_r}$, find where it crosses 1.

## Common traps and misconceptions
- $T_{r+1}$, not $T_r$, carries $\binom nr$: off-by-one is the most common error.
- In $(x-y)^n$ the sign is $(-1)^r$; in $(a-\frac1x)^n$ include $(-1)^r$ in the coefficient.
- Greatest coefficient (just binomial) differs from greatest term (includes powers of x and constants).
- Coefficient vs term: "the term" includes the x part.
- Sums like $\sum rC_r$ start contributing at r = 1; when the sum starts at r = 1 or ends before n, adjust the totals.
- Number of terms of $(a+b+c)^n$ is $\binom{n+2}2$, not $n+1$.
- Positive integral index only is in the syllabus; do not use the general (negative/fractional) binomial series unless the question explicitly does.

## How JEE Main asks it
- About one question per paper, roughly even split MCQ / numerical (22 / 17 of 39 tagged in 2019/24/25).
- Typical: constant term or coefficient in a product expansion; sums of the form $\sum f(r)C_r$; remainder statements; integral part of a surd power; number of integral terms; series of $(1+x)^k$ in AP/AGP.

## PYQ evidence
39 tagged (2019/24/25), single subtopic binomial; plus 16 in 2026 papers. Small sample.
- jee_main-20240405s1-q83: "If the constant term in the expansion of $(1 + 2x - 3x^3)\left(\frac{3}{2}x^2 - \frac{1}{3x}\right)^9$ is p, then 108p is equal to" (answer 54, checked)
- jee_main-20240408s1-q83: "Let $\alpha = \sum_{r=0}^{n} (4r^{2} + 2r + 1)^{n} C_{r}$ and $\beta = \left( \sum_{r=0}^{n} \frac{nC_{r}}{r+1} \right) + \frac{1}{n+1}$. If $140 < \frac{2\alpha}{\beta} < 281$, then the value of n is" (answer 5: $\frac{2\alpha}\beta=(n+1)^3$)
- jee_main-20240406s2-q82: "If $\mathrm{S}(x) = (1 + x) + 2(1 + x)^2 + 3(1 + x)^3 + \cdots + 60(1 + x)^{60}, x \neq 0$, and $(60)^2 \mathrm{~S}(60) = \mathrm{a}(\mathrm{b})^{\mathrm{b}} + \mathrm{b}$, where $a, b \in \mathbb{N}$, then $(a + b)$ equal to ___" (answer 3660: a = 3599, b = 61, checked)
- jee_main-20260128s2-q03: "Given below are two statements: **Statement I:** $25^{13} + 2^{11} + 8^{13} + 31^3$ is divisible by $7$. **Statement II:** The integral part of $(7 + 4\sqrt{3})^{25}$ is an odd number." (2026 paper; I false (remainder 1), II true, both checked)

## Figures worth drawing
- Pascal's triangle rows 0 to 6 with the hockey-stick and symmetry highlighted.
- Table: sum identity, generating trick (put x = 1, x = -1, differentiate, integrate, multiply), value.
- Bar chart of $\binom{10}r$ showing the middle maximum.

## Needs verification
- jee_main-20250129s1-q17 is stored as $(\sqrt[3]{7}+\sqrt[2]{11})^n$ with key n = 2184 for 183 integral terms; that key fits $11^{1/12}$, not $\sqrt{11}$ (with $\sqrt{11}$, n = 2184 gives 365 terms). The stored stem is likely an extraction error; not quoted above. Flag to PYQ reviewers.
- jee_main-20190410s2-q67 stem lost its brackets in storage; not used.
