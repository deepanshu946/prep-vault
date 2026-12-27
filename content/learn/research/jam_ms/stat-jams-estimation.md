---
exam: jam_ms
section: 9. Estimation
subject: stat
chapter: jams-estimation
name: Jams Estimation
pyq_count: 67
---
## Official Syllabus Subtopics
- : confidence-intervals (8 PYQs)
- : estimation-methods (25 PYQs)
- : least-squares-regression (5 PYQs)
- : umvue-cramer-rao (9 PYQs)
- : unbiased-sufficiency (20 PYQs)

## PYQ Breakdown (2016–2026)
- Total tagged PYQs: 67
- Question types: {'mcq': 28, 'msq': 21, 'nat': 18}
- Subtopic distribution: {'least-squares-regression': 5, 'estimation-methods': 25, 'unbiased-sufficiency': 20, 'confidence-intervals': 8, 'umvue-cramer-rao': 9}

## Representative Full Text PYQ Stems (up to 14)
- **[jam_ms-2026-q57 | confidence-intervals | nat | Ans: 27.0]** Let $X_1, X_2, \ldots, X_n$ be a random sample of size $n$ ($n > 1$) from a $N(\mu, 1)$ distribution, where $\mu \in \mathbb{R}$ is an unknown parameter. If $\bar{X} = \frac{1}{n} \sum_{i=1}^{n} X_i$, then the minimum value of $n$ such that $P(2\bar{X} - 1 < 2\mu < 2\bar{X} + 1) \geq 0.99$ equals ___ (in integer)  [You may use $\Phi(2.58) = 0.9951, \Phi(2.48
- **[jam_ms-2026-q48 | estimation-methods | nat | Ans: {'min': 0.66, 'max': 0.68}]** Let $X_{1}, X_{2}, X_{3}, X_{4}$ be a random sample of size 4 from a distribution with the probability density function $f(x) = \begin{cases} \alpha(\alpha + 1)x^{\alpha-1}(1 - x), & 0 < x < 1, \\ 0, & \text{otherwise}, \end{cases}$ where $\alpha > 0$ is an unknown parameter. Based on the observed data 0.2, 0.1, 0.3, 0.4, the method of moments estimate of $\
- **[jam_ms-2026-q40 | umvue-cramer-rao | msq | Ans: [1, 2, 3]]** Let $X_1, X_2, \ldots, X_n$ be a random sample of size $n$ ($n > 1$) from an $\text{Exp}(\beta)$ distribution, where $\beta > 0$. If $T = \sum_{i=1}^{n} X_i$, then which of the following statements is/are true?
- **[jam_ms-2026-q39 | estimation-methods | msq | Ans: [0, 3]]** Let $Y_1, Y_2$ be a random sample of size 2 from a distribution with the probability mass function $f(y) = \left\{ \begin{array}{ll} \theta(1 - \theta)^y, & y = 0, 1, 2, \ldots \\ 0, & \text{otherwise}, \end{array} \right.$ where $\theta \in (0, 1)$ is an unknown parameter. Let $\psi$ be the most powerful randomized test for testing $H_0 : \theta = 0.20$ aga
- **[jam_ms-2026-q38 | least-squares-regression | msq | Ans: [0, 2, 3]]** Consider a simple linear regression model  $Y_i = \beta_0 + \beta_1 x_i + \epsilon_i,\quad i = 1,2,3,4,5,$  where the random errors $\epsilon_i$ have mean $0$ and variance $36$, and are uncorrelated. Let $\hat{\beta}_0$ and $\hat{\beta}_1$ be the least squares estimators of $\beta_0$ and $\beta_1$, respectively. The above model is fitted to the following dat
- **[jam_ms-2026-q26 | estimation-methods | mcq | Ans: 0]** Let $X_1, X_2, X_3, X_4$ be a random sample of size 4 from a $\chi_m^2$ distribution, where $m \in \mathbb{N}$ is an unknown parameter. To test $H_0: m = 1$ against $H_1: m = 2$, the critical region $\sum_{i=1}^{4} X_i > 6$ is being used. If $\alpha$ and $\beta$ denote the probabilities of Type-I error and Type-II error, respectively, then which one of the f
- **[jam_ms-2026-q25 | confidence-intervals | mcq | Ans: 3]** Let $X_1, X_2, \ldots, X_{10}$ be a random sample of size 10 from an $\text{Exp}(\beta)$ distribution, where $\beta > 0$ is an unknown parameter. Let $T = \frac{1}{10} \sum_{i=1}^{10} X_i$. Consider the following statements.  P: $(\log_e 2)T$ is a maximum likelihood estimator of median of $X_{(1)}$.  Q: $e^{-\frac{2}{T}}$ is a maximum likelihood estimator of
- **[jam_ms-2026-q24 | estimation-methods | mcq | Ans: 2]** Let $X_1, X_2, \ldots, X_n$ be a random sample of size $n$ ($n \geq 1$) from a distribution with the probability density function $$f(x) = \frac{1}{2\beta^3} e^{3x - \frac{e^x}{\beta}}, \quad x \in \mathbb{R}$$, where $\beta > 0$ is an unknown parameter. Which one of the following is a maximum likelihood estimator of $\beta$?
- **[jam_ms-2026-q08 | umvue-cramer-rao | mcq | Ans: 2]** Let $X_1, X_2, \ldots, X_n$ be a random sample of size $n (n \geq 2)$ from a $N(\mu, 1)$ distribution, where $\mu \in \mathbb{R}$ is an unknown parameter. Consider the problem of testing $H_0: \mu = 5$ against $H_1: \mu \neq 5$. Which one of the following statements is true?
- **[jam_ms-2025-q46 | estimation-methods | nat | Ans: {'min': 3.38, 'max': 3.39}]** Let $(X_1, Y_1), (X_2, Y_2), \ldots, (X_{100}, Y_{100})$ be i.i.d. discrete random vectors each having joint probability mass function  $\mathbb{P}(X = x, Y = y) = \frac{e^{-(1+x)\lambda} ((1+x)\lambda)^y}{y!} p^x (1-p)^{1-x}, \quad x \in \{0,1\}, \quad y \in \mathbb{N} \cup \{0\}$,  where $\lambda > 0$ and $0 < p < 1$ are unknown parameters. If the observed
- **[jam_ms-2025-q45 | unbiased-sufficiency | nat | Ans: {'min': 0.1, 'max': 0.11}]** Let $X_1, X_2, \ldots, X_{10}$ be i.i.d. U $(0, \theta)$ random variables, where $\theta > 0$ is unknown. For testing the null hypothesis $H_0: \theta = 1$ against the alternative hypothesis $H_1: \theta = 0.9$, consider a test that rejects $H_0$ if  $X_{(10)} = \max\{X_1, X_2, \ldots, X_{10}\} < 0.8$.  Then the probability of type I error of the test is equ
- **[jam_ms-2025-q40 | estimation-methods | msq | Ans: [0, 2, 3]]** Let $Y_1, Y_2, \ldots, Y_n$ be i.i.d. discrete random variables from a population with probability mass function  $\mathbb{P}(Y = y; \theta) = \begin{cases} \theta (1 - \theta)^y & \text{if } y \in \mathbb{N} \cup \{0\}, \\ 0 & \text{otherwise}, \end{cases}$  where $0 < \theta \leq 1$ is an unknown parameter. Assume the convention $0^0 = 1$. If $\hat{\theta}
- **[jam_ms-2025-q39 | least-squares-regression | msq | Ans: [0, 1, 2]]** A simple linear regression model $Y_i = \beta_0 + \beta_1 x_i + \epsilon_i$, with $x_i = (-1)^i$ for $i = 1, 2, \ldots, 20$, is fitted. The random error variables $\epsilon_i$ are uncorrelated with mean 0 and finite variance $\sigma^2 > 0$. Let $\hat{\beta}_0$ and $\hat{\beta}_1$ be the least squares estimators of $\beta_0$ and $\beta_1$ respectively. Let $\
- **[jam_ms-2025-q38 | unbiased-sufficiency | msq | Ans: [0, 1, 3]]** Let $X_1, X_2, \ldots, X_n$, where $n > 1$, be a random sample from a continuous distribution with probability density function  $f(x; \theta) = \begin{cases} \theta x^{\theta-1} & \text{if } 0 < x < 1, \\ 0 & \text{otherwise}, \end{cases}$  where $\theta > 0$ is an unknown parameter. Then which of the following statistics is/are sufficient for $\theta$?  MS
