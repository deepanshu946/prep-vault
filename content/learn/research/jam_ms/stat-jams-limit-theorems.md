---
exam: jam_ms
section: 7. Limit Theorems
subject: stat
chapter: jams-limit-theorems
name: Jams Limit Theorems
pyq_count: 28
---
## Official Syllabus Subtopics
- : laws-clt (26 PYQs)
- : modes-of-convergence (2 PYQs)

## PYQ Breakdown (2016–2026)
- Total tagged PYQs: 28
- Question types: {'mcq': 17, 'nat': 9, 'msq': 2}
- Subtopic distribution: {'laws-clt': 26, 'modes-of-convergence': 2}

## Representative Full Text PYQ Stems (up to 14)
- **[jam_ms-2026-q56 | laws-clt | nat | Ans: {'min': 0.81, 'max': 0.83}]** Let $X_1, X_2, \ldots$ be a sequence of independent and identically distributed random variables with mean 4 and variance 9. If $T_n = \frac{1}{n} \sum_{i=1}^{n} X_i$, then $\lim_{n \to \infty} P(4\sqrt{n} - 3 < \sqrt{n} T_n < 6 + 4\sqrt{n})$ equals _____ (rounded off to two decimal places) [You may use $\Phi(2) = 0.9772, \Phi(1.5) = 0.9332, \Phi(1) = 0.8413
- **[jam_ms-2026-q47 | laws-clt | nat | Ans: 3.0]** Let $\{X_n\}_{n\geq1}$ be a sequence of independent and identically distributed random variables having $U(0,3)$ distribution. If $Y_n=\frac{1}{n}\sum_{i=1}^n X_i^2, n\geq1$, then $\{Y_n\}_{n\geq1}$ converges in probability to _____ (in integer)
- **[jam_ms-2026-q23 | modes-of-convergence | mcq | Ans: 1]** Let $X_1, X_2, \ldots$ be a sequence of independent random variables with $P(X_n = n) = \frac{1}{n^2} = 1 - P(X_n = 0)$, for $n = 1, 2, \ldots$.  Consider the following statements.  P: $\{X_n\}$ converges in mean-square to 0.  Q: $\{X_n\}$ converges in probability to 0.  Then
- **[jam_ms-2025-q44 | laws-clt | nat | Ans: 0.5]** Let $\{X_k\}_{k\geq1}$ be a sequence of i.i.d. random variables with $\mathbb{E}(X_1) = \mu$ and $\operatorname{Var}(X_1) = \sigma^2 < \infty$. Suppose c is a constant that does not depend on n such that  $\frac{c}{n} \sum_{i=1}^{n} (X_{2i} - X_{2i-1})^2$  is a consistent estimator of $\sigma^2$. Then c is equal to \_\_\_\_\_\_ (round off to 2 decimal places
- **[jam_ms-2025-q30 | laws-clt | mcq | Ans: 2]** Let $\{X_n\}_{n\geq1}$ be a sequence of random variables, where $X_n \sim \text{Bin}(n, p_n)$ with $p_n \in (0,1)$. Which of the following conditions implies that $X_n \xrightarrow{d} 0$ as $n \to \infty$?  MCQ2
- **[jam_ms-2025-q24 | laws-clt | mcq | Ans: 2]** Let $\{X_k\}_{k\geq1}$ be a sequence of i.i.d. U(-1,1) random variables. Suppose  $Y_n = \sqrt{3n} \frac{\sum_{i=1}^{n} X_i}{\sum_{i=1}^{n} X_i^4}$.  Then $\{Y_n\}_{n\geq1}$ converges in distribution as $n \to \infty$ to a  MCQ2
- **[jam_ms-2025-q07 | laws-clt | mcq | Ans: 2]** Let $\{Y_k\}_{k\geq1}$ be a sequence of i.i.d. $\text{Bin}(1, p)$ random variables, where $0 < p < 1$ is an unknown parameter. Let $\hat{p}_n$ be the maximum likelihood estimator of p based on $Y_1, Y_2, \ldots, Y_n$. It is claimed that:  (I) $\frac{\hat{p}_n - p}{\sqrt{\frac{p(1-p)}{n}}}\xrightarrow{d} N(0,1)$ as $n \to \infty$  (II) $\frac{\hat{p}_n - p}{\
- **[jam_ms-2025-q04 | laws-clt | mcq | Ans: 2]** Suppose $Z_1, Z_2, \ldots, Z_{128}$ are i.i.d. $\mathrm{Bin}(1, 0.5)$ random variables. Define  $\mathbf{X} = (Z_1, Z_2, \ldots, Z_{64})^T$ and $\mathbf{Y} = (Z_{65}, Z_{66}, \ldots, Z_{128})^T$.  Then the value of $\mathrm{Var}(\mathbf{X}^T \mathbf{Y})$ is  MCQ1
- **[jam_ms-2024-q46 | laws-clt | nat | Ans: 0.0]** For $n \in \mathbb{N}$, let $X_1, X_2, \ldots, X_n$ be a random sample from the Cauchy distribution having probability density function   $$ f(x) = \frac{1}{\pi(1 + x^2)}, -\infty < x < \infty. $$   Let $g: \mathbb{R} \to \mathbb{R}$ be defined by   $$ g(x) = \begin{cases} x, & \text{if } -1000 \leq x \leq 1000 \\ 0, & \text{otherwise} \end{cases}. $$   Let 
- **[jam_ms-2024-q38 | laws-clt | msq | Ans: [0, 1]]** For $n \geq 2$, let $X_1, X_2, \ldots, X_n$ be a random sample from a distribution with $E(X_1) = 0$, $Var(X_1) = 1$ and $E(X_1^4) < \infty$. Let   $$ \bar{X}_n = \frac{1}{n} \sum_{i=1}^{n} X_i \quad \text{and} \quad S_n^2 = \frac{1}{n-1} \sum_{i=1}^{n} (X_i - \bar{X}_n)^2. $$   Then which of the following statements is/are always correct?
- **[jam_ms-2024-q27 | laws-clt | mcq | Ans: 3]** For $n \geq 2$, let $\epsilon_1, \epsilon_2, \ldots, \epsilon_n$ be i.i.d. random variables having the $N(0,1)$ distribution. Consider $n$ independent random variables $Y_1, Y_2, \ldots, Y_n$ defined by   $$ Y_i = \beta i + \epsilon_i, \quad i = 1, 2, \ldots, n, $$   where $\beta \in \mathbb{R}$. Define $\bar{Y} = \frac{1}{n} \sum_{i=1}^{n} Y_i$, $T_1 = \fra
- **[jam_ms-2024-q25 | laws-clt | mcq | Ans: 1]** For $n \in \mathbb{N}$, let $X_n$ be a random variable having the $\mathrm{Bin}(n, \frac{1}{4})$ distribution. Then  $\displaystyle\lim_{n \to \infty} \left[ P\left(X_n \leq \frac{2n - \sqrt{3n}}{8}\right) + P\left(\frac{n}{6} \leq X_n \leq \frac{n}{3}\right) \right]$  is equal to  (You may use $\Phi(0.5) = 0.6915$, $\Phi(1) = 0.8413$, $\Phi(1.5) = 0.9332$, 
- **[jam_ms-2023-q42 | laws-clt | nat | Ans: 17.0]** Let $X_1, X_2, \ldots$ be a sequence of $i$. $i$. $d$. random variables, each having the probability density function  $f(x) = \begin{cases} \dfrac{x^2 e^{-x}}{2}, & \text{if } x \geq 0, \\ 0, & \text{otherwise}.\end{cases}$  For some real constants $\beta$, $\gamma$ and $k$, suppose that  $\lim_{n \to \infty} P\left(\dfrac{1}{n}\sum_{i=1}^{n} X_i \leq x\rig
- **[jam_ms-2023-q15 | laws-clt | mcq | Ans: 0]** Let $X_1, X_2, \ldots$ be a sequence of $i$. $i$. $d$. random variables such that   $$ P(X_1 = 0) = P(X_1 = 1) = P(X_1 = 2) = \frac{1}{3}. $$   Let $S_n = \frac{1}{n} \sum_{i=1}^{n} X_i$ and $T_n = \frac{1}{n} \sum_{i=1}^{n} X_i^2$, $n = 1, 2, \ldots$. Suppose that   $$ \alpha_1 = \lim_{n \to \infty} P \left( \left| S_n - \frac{1}{2} \right| < \frac{3}{4} \r
