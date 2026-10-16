---
chapter: permutations-combinations
name: Permutations & Combinations
nta_topics: ["Unit 4 Permutations and Combinations: the fundamental principle of counting, permutation as an arrangement and combination as selection, meaning of P(n,r) and C(n,r), simple applications (Careers360 and Vedantu mirrors; both print 'section' for 'selection', verify)"]
ncert: ["XI: Permutations and Combinations"]
reference_books: ["Cengage (G. Tewani), Algebra: Permutations and Combinations", "Hall and Knight, Higher Algebra: Permutations; Combinations"]
tier: low
confidence: high
---
## Subtopics (revision order)
- counting (single taxonomy subtopic). Inside it: multiplication/addition principle; arrangements with restrictions (together, never together, gaps); identical objects; circular arrangements; selections; digit problems; distribution (identical and distinct); divisors; derangements; geometry counting; rank of a word.

## Must-know formulas
### Basics
**Permutations**: ${}^nP_r=\frac{n!}{(n-r)!}$. **Combinations**: ${}^nC_r=\binom nr=\frac{n!}{r!(n-r)!}$; ${}^nP_r=r!\,{}^nC_r$.
**Symmetry**: $\binom nr=\binom n{n-r}$; $\binom nx=\binom ny\Rightarrow x=y$ or $x+y=n$.
**Pascal**: $\binom nr+\binom n{r-1}=\binom{n+1}r$.
**Absorption**: $\binom nr=\frac nr\binom{n-1}{r-1}$.
**Repetition allowed**: r places from n kinds: $n^r$.
**Identical objects**: arrangements of n objects with p, q, r alike: $\frac{n!}{p!\,q!\,r!}$ (MISSISSIPPI: 34650).
**Circular**: n distinct around a table $(n-1)!$; necklace / garland (flip allowed) $\frac{(n-1)!}2$ ($n\ge3$).
### Selection
**At least one from n distinct**: $2^n-1$.
**From identical groups** (p of one kind, q of another, r of another): $(p+1)(q+1)(r+1)-1$ non-empty selections.
**Divisors** of $N=p_1^{a_1}p_2^{a_2}\cdots$: count $\prod(a_i+1)$; sum $\prod\frac{p_i^{a_i+1}-1}{p_i-1}$ (360: 24 divisors; 12: sum 28).
**Power of prime p in n!** (Legendre): $\sum_{k\ge1}\left\lfloor\frac n{p^k}\right\rfloor$ (100!: power of 2 is 97).
### Distribution
**n identical into r distinct boxes**: $\binom{n+r-1}{r-1}$ (non-negative solutions of $x_1+\dots+x_r=n$); each box $\ge1$: $\binom{n-1}{r-1}$; each $\ge k$: subtract kr first.
**n distinct into r distinct boxes (empty allowed)**: $r^n$; none empty: $\sum_{k=0}^r(-1)^k\binom rk(r-k)^n$.
**Division into groups**: sizes $p,q,s$ (all different): $\frac{n!}{p!\,q!\,s!}$; k equal groups of size m: $\frac{(km)!}{(m!)^k\,k!}$ (6 into three pairs: 15); multiply by $k!$ if the groups are then handed to distinct people.
**Derangements**: $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$; $D_1..D_5=0,1,2,9,44$; $D_n=(n-1)(D_{n-1}+D_{n-2})$.
### Geometry counting
**Lines through n points, m collinear**: $\binom n2-\binom m2+1$. **Triangles**: $\binom n3-\binom m3$.
**Diagonals of n-gon**: $\binom n2-n$. **Rectangles on an $n\times n$ chessboard**: $\binom{n+1}2^2$ (8 x 8: 1296).
**Lattice paths** (m right, n up): $\binom{m+n}m$.
**Max intersections**: n lines $\binom n2$; n circles $2\binom n2$.

## Standard results and shortcuts
- Number of terms in $(x_1+\dots+x_r)^n$ = $\binom{n+r-1}{r-1}$.
- "Never together" for k items among n: arrange the others, choose gaps: $(n-k)!\cdot{}^{n-k+1}P_k$.
- "Always together": glue into one block, multiply by internal arrangements.
- Rank of a word (dictionary order): for each position, count letters smaller than the current one still unused, times (remaining)! (divided by repeats if letters repeat), add 1. SACHIN: 601.
- Tournament / series "first to win k": A wins in game $k+j$: $\binom{k-1+j}{j}$ ways, sum over j (PYQ 20260405s1-q22: first to 5, $\sum_{j=0}^4\binom{4+j}j=126$).
- Digit sum problems: convert to distribution with upper bounds and subtract violators (inclusion-exclusion). PYQ 20240409s2-q81: 70.
- Number of onto maps from m to n elements equals the "none empty" distribution count.

## Method templates
1. **Restricted arrangements**: place the restricted objects first (fixed positions, ends, even places), then fill the rest; for "together" use blocks, for "not together" use gaps.
2. **Words from a word with repeated letters, r at a time** (e.g. DISTRIBUTION, 4 at a time): split by repetition pattern (all different; one pair + two different; two pairs; three alike + one; ...), for each pattern choose letters then arrange with $\frac{r!}{\text{repeats}!}$, add. PYQ 20240131s1-q82: 3734 (checked by brute force).
3. **Digit-sum / equation in integers with bounds**: substitute to remove lower bounds, stars and bars, then subtract cases exceeding upper bounds. For digits restricted to a small set (1, 2, 3) count by number of each digit and use multinomials (PYQ 20250129s1-q06: 161).
4. **Divisibility counting**: use inclusion-exclusion with LCMs; read "not divisible by 4 and 9" as the exam does (PYQ 20250124s1-q25 key 125 = multiples of 6 minus multiples of 36, i.e. "not divisible by both").
5. **Distribution**: decide identical vs distinct objects and boxes, empty allowed or not, then pick the formula; distinct objects into identical boxes: count partitions into groups.
6. **Group / committee selection with "at least" constraints**: split into exclusive cases or use total minus complement; never "choose one first then any" (it double counts).
7. **Lift / floor problems**: choose which people go together, choose distinct floors in order: 9 persons, 4 at one floor and 5 at another of 10: $\binom94\cdot10\cdot9=11340$.
8. **Each letter appears at least twice in a 6-letter word from 5 letters**: split by multiplicity pattern (6; 4+2; 3+3; 2+2+2), choose letters, arrange: PYQ 20250129s1-q23: 1405 (checked by brute force).

## Common traps and misconceptions
- Leading zero: an n-digit number cannot start with 0; subtract or fix the first digit first.
- Identical vs distinct objects and boxes changes the formula completely; read the stem twice.
- Circular arrangement: $(n-1)!$ only when seats are identical; numbered seats are linear.
- Equal-size groups: divide by $k!$ when the groups are unlabelled.
- "At least one" by "choose one, then choose any from the rest" overcounts.
- Necklace division by 2 applies only when it can be flipped and $n\ge3$.
- "Between 100 and 1000" usually means 3-digit numbers; check endpoints.
- Language traps: "not divisible by 4 and 9" in PYQ 20250124s1-q25 meant not divisible by both (by 36); a literal "by neither" reading gives 50, not the key.

## How JEE Main asks it
- About 1 question per paper; MCQ 26 and numerical 14 of the 40 tagged (2019/24/25), so it is a frequent numerical-answer source.
- Typical: words from a given word, digit-sum counts, distribution of identical objects with bounds, divisibility counts, committee selection, lift/floor and tournament stories, sometimes merged with sets (number of maps) or probability.

## PYQ evidence
40 tagged (2019/24/25), all under the single subtopic counting; plus 22 in 2026 papers. Small sample.
- jee_main-20240131s2-q63: "The number of ways in which 21 identical apples can be distributed among three children such that each child gets at least 2 apples, is" (answer 136)
- jee_main-20240131s1-q82: "The total number of words (with or without meaning) that can be formed out of the letters of the word "DISTRIBUTION" taken four at a time, is equal to _____." (answer 3734)
- jee_main-20250129s1-q23: "The number of 6-letter words, with or without meaning, that can be formed using the letters of the word MATHS such that any letter that appears in the word must appear at least twice, is _____." (answer 1405)
- jee_main-20240409s2-q81: "The number of integers, between 100 and 1000 having the sum of their digits equals to 14, is _____" (answer 70)
- jee_main-20250124s1-q25: "The number of 3-digit numbers, that are divisible by 2 and 3, but not divisible by 4 and 9, is____." (answer 125)
All five answers re-derived by brute-force enumeration.

## Figures worth drawing
- Decision chart: arrangement or selection; repetition allowed; identical objects; circular; then the formula.
- Distribution 2 x 2 table: objects identical/distinct vs boxes identical/distinct, empty allowed / not, with the formula in each cell (identical-into-identical cell: "partitions, enumerate").
- Gap method sketch: _ B _ B _ B _ with girls placed in gaps.
- Lattice-path grid for $\binom{m+n}m$.

## Needs verification
- Mirror wording "combination as section" is a typo for "selection" in the NTA text (both mirrors print "section"; verify on the NTA PDF).
- The 4/9 reading in jee_main-20250124s1-q25 is inferred from the official answer 125; it depends on the key being right.
