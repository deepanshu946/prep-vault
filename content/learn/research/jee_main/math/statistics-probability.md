---
chapter: statistics-probability
name: Statistics & Probability
nta_topics: ["Unit 14 Statistics and probability: measures of dispersion: calculation of mean, median, mode of grouped and ungrouped data (eSaral); calculation of standard deviation, variance and mean deviation for grouped and ungrouped data; probability: probability of an event, addition and multiplication theorems of probability, Bayes' theorem (eSaral); probability distribution of a random variate (recalled, verify)"]
ncert: ["XI: Statistics", "XI: Probability", "XII: Probability"]
reference_books: ["R.D. Sharma (Class XI/XII): Statistics; Probability; Mean and Variance of a Random Variable", "Cengage (G. Tewani) Algebra: Probability; Statistics"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- statistics: mean, median, mode (grouped/ungrouped), mean deviation, variance and SD, effect of shifting/scaling, combined and corrected data.
- probability: classical probability with counting, addition rule, conditional probability, independence, total probability, Bayes.
- distributions: random variable, probability distribution, mean and variance of a discrete random variable (binomial only if still listed, see Needs verification).

## Must-know formulas
### Statistics
**Mean**: $\bar x=\frac{\sum f_ix_i}{N}$, $N=\sum f_i$. Assumed mean: $\bar x=a+\frac{\sum f_id_i}{N}$, $d_i=x_i-a$.
**Median (grouped)**: $l+\frac{\frac N2-C}{f}h$ ($l$ lower limit of median class, $C$ cumulative frequency before it, $f$ its frequency, $h$ width).
**Mode (grouped)**: $l+\frac{f_1-f_0}{2f_1-f_0-f_2}h$. Empirical: mode $\approx3\,$median$-2\,$mean.
**Mean deviation** about $a$: $\frac{\sum f_i|x_i-a|}{N}$ ($a$ = mean or median); minimum when $a$ = median.
**Variance**: $\sigma^2=\frac{\sum f_i(x_i-\bar x)^2}{N}=\frac{\sum f_ix_i^2}{N}-\bar x^2$; SD $\sigma=\sqrt{\sigma^2}$. (JEE uses the population form, divide by $N$.)
**Shift and scale**: $y=ax+b\Rightarrow\bar y=a\bar x+b$, $\sigma_y^2=a^2\sigma_x^2$, $\sigma_y=|a|\sigma_x$, MD scales by $|a|$.
**Combined two groups**: $\bar x=\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$, $\sigma^2=\frac{n_1(\sigma_1^2+d_1^2)+n_2(\sigma_2^2+d_2^2)}{n_1+n_2}$, $d_i=\bar x_i-\bar x$. Check PYQ jee_main-20260408s2-q07 ($4$ obs mean 1 var 13; $6$ obs mean 2 var 1): $\bar x=1.6$, $\sigma^2=\frac{4(13+0.36)+6(1+0.16)}{10}=6.04$.
**First $n$ natural numbers**: mean $\frac{n+1}{2}$, variance $\frac{n^2-1}{12}$. Check $n=3$: $\{1,2,3\}$, variance $\frac23=\frac{8}{12}$.
**Coefficient of variation**: $\frac{\sigma}{\bar x}\times100$.

### Probability
**Classical**: $P(A)=\frac{n(A)}{n(S)}$ (equally likely outcomes). $P(A')=1-P(A)$.
**Addition**: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$; three events: $\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)$.
**Conditional**: $P(A|B)=\frac{P(A\cap B)}{P(B)}$; multiplication $P(A\cap B)=P(A)P(B|A)$.
**Independent**: $P(A\cap B)=P(A)P(B)$; then $A',B'$ etc. are independent too.
**At least one of independent events**: $1-\prod(1-p_i)$. Check PYQ jee_main-20190409s1-q90 ($\frac12,\frac13,\frac14,\frac18$): $1-\frac12\cdot\frac23\cdot\frac34\cdot\frac78=1-\frac{7}{32}=\frac{25}{32}$.
**Total probability**: $P(A)=\sum P(E_i)P(A|E_i)$ ($E_i$ partition $S$).
**Bayes**: $P(E_k|A)=\frac{P(E_k)P(A|E_k)}{\sum_iP(E_i)P(A|E_i)}$.

### Random variables
**Distribution**: $p_i\ge0$, $\sum p_i=1$. **Mean** $\mu=E(X)=\sum x_ip_i$. **Variance** $\sigma^2=E(X^2)-\mu^2=\sum x_i^2p_i-\mu^2$.
**Linear change**: $E(aX+b)=aE(X)+b$, $\text{Var}(aX+b)=a^2\text{Var}(X)$.
**Binomial** $B(n,p)$: $P(X=r)=\binom nr p^rq^{n-r}$, mean $np$, variance $npq$, $q=1-p$. Check PYQ jee_main-20190412s1-q90: $np=8$, $npq=4\Rightarrow p=\frac12,n=16$; $P(X\le2)=\frac{1+16+120}{2^{16}}$, $k=137$.

## Standard results and shortcuts
- $\sum(x_i-\bar x)=0$; $\sum(x_i-a)^2$ is least at $a=\bar x$.
- Given $\sum(x_i+c)^2$ and $\sum(x_i-c)^2$: subtracting gives $4c\sum x_i$, adding gives $2\sum x_i^2+2nc^2$ (PYQ jee_main-20260406s1-q09 with $c=5$, $n=20$).
- Corrected data: replace wrong value in both $\sum x$ and $\sum x^2$, then recompute; $n$ unchanged.
- Two unknown observations from mean and variance: get $a+b$ from the mean, $a^2+b^2$ from the variance, solve.
- Probability that rolls are strictly increasing over $k$ dice rolls: $\binom6k/6^k$ (PYQ jee_main-20240409s2-q80: $\frac{20}{216}=\frac5{54}$).
- Coin chosen from $N$ fair and 1 double-headed: $P(H)=\frac{N}{N+1}\cdot\frac12+\frac1{N+1}=\frac{N+2}{2(N+1)}$; $=\frac{9}{16}\Rightarrow N=7$ (PYQ jee_main-20260406s1-q10).
- Mutually exclusive $\ne$ independent: exclusive events with non-zero probabilities are always dependent.
- $P(A\cap B)\ge P(A)+P(B)-1$.

## Method templates
1. **Missing observations from mean/variance**: write $\sum x$ and $\sum x^2$ equations, reduce to $a+b$ and $ab$ (or $a^2+b^2$), solve; use the stated order ($a>b$).
2. **Corrected or merged data**: always go through $\sum x$, $\sum x^2$, $n$; never "correct" the variance directly.
3. **Mean deviation from a table**: find mean (or median), tabulate $|x_i-a|$, multiply by $f_i$, divide by $N$.
4. **Classical counting probability**: fix the sample space size first (ordered or unordered, with or without replacement), count favourable cases with $^nC_r$, check symmetry tricks.
5. **Two-stage experiment (choose bag/coin, then draw)**: tree diagram, total probability for "probability of result", Bayes for "given the result, probability of the stage".
6. **Random variable from a story**: list values of $X$ and their probabilities (check $\sum p=1$), then $\mu=\sum xp$, $\sigma^2=\sum x^2p-\mu^2$. For unknown constants, first use $\sum p=1$ and non-negativity.
7. **Independent repeated trials**: binomial count $\binom nr p^rq^{n-r}$; for overlapping blocks of tosses (PYQ jee_main-20260404s1-q21), condition on the shared tosses.

## Common traps and misconceptions
- Variance uses $\frac1N$ in JEE, not $\frac1{N-1}$.
- Adding a constant changes the mean but not the variance; multiplying by $a$ multiplies variance by $a^2$.
- Median of grouped data needs class boundaries if classes are discontinuous (e.g. 10-19, 20-29 -> 9.5-19.5).
- "Letter came from KANPUR or ANANTPUR, AN visible" type: count consecutive pairs carefully (ANANTPUR has 7 pairs, AN appears twice; KANPUR has 5 pairs, AN once). (PYQ jee_main-20260405s1-q07.)
- Independence must be checked with $P(A\cap B)=P(A)P(B)$, not assumed from the story.
- In "without replacement" draws, probabilities change at each step.
- A distribution table with a parameter: also enforce $0\le p_i\le1$, which can reject a root.

## How JEE Main asks it
Statistics: mean/variance with unknown observations, corrected observation, combined groups, mean deviation from a frequency table, ratio of mean to SD. Probability: Bayes and total probability stories, counting-based probability, independent events, mean/variance of a random variable from a story or table (answer often scaled like $64(\mu+\sigma^2)$).

## PYQ evidence
105 tagged: probability 54, statistics 43, distributions 8 (small sample for distributions; several distribution-style items are tagged probability). "Variance" appears in statistics stems 2019: 1, 2024: 12, 2025: 6, 2026: 9; "mean deviation" 2024: 3, 2026: 4; "binomial" only once (2019).
- jee_main-20260408s2-q07: "A set of four observations has mean 1 and variance 13. Another set of six observations has mean 2 and variance 1. Then, the variance of all these 10 observations is equal to :"
- jee_main-20260406s1-q09: "A data consists of 20 observations $x_1, x_2, \ldots, x_{20}$. If $\sum_{i=1}^{20} (x_i + 5)^2 = 2500$ and $\sum_{i=1}^{20} (x_i - 5)^2 = 100$, then the ratio of mean to standard deviation of this data is:"
- jee_main-20260406s1-q10: "A bag contains $(N + 1)$ coins – $N$ fair coins, and one coin with 'Head' on both sides. A coin is selected at random and tossed. If the probability of getting 'Head' is $\dfrac{9}{16}$, then $N$ is equal to:"
- jee_main-20250122s1-q16: "A coin is tossed three times. Let X denote the number of times a tail follows a head. If $\mu$ and $\sigma^{2}$ denote the mean and variance of X, then the value of $64(\mu + \sigma^{2})$ is:"
- jee_main-20260405s1-q07: "A letter is known to have arrived by post either from KANPUR or from ANANTPUR. On the envelope just two consecutive letters AN are visible. The probability that the letter came from ANANTPUR, is:"

## Figures worth drawing
- Tree diagram for a two-stage Bayes problem (bag -> ball).
- Venn diagram for $A\cup B$, $A\cap B$, $A\cap B'$.
- Worked frequency table with columns $x_i, f_i, f_ix_i, |x_i-\bar x|, f_ix_i^2$.

## Needs verification
- Whether the binomial distribution is still in the NTA syllabus (recalled as removed in 2024; only one tagged hit, from 2019). Keep it in a small box.
- Exact NTA wording "measures of dispersion: calculation of mean, median, mode" (eSaral quote; the grouping under "dispersion" looks odd but is how it is quoted).
