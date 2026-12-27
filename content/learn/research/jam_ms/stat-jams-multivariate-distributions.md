---
exam: jam_ms
section: 6. Multivariate Distributions
subject: stat
chapter: jams-multivariate-distributions
name: Jams Multivariate Distributions
pyq_count: 51
---
## Official Syllabus Subtopics
- : covariance-mgf (8 PYQs)
- : joint-marginal-conditional (22 PYQs)
- : multinomial-bivariate-normal (10 PYQs)
- : transformations-expectation (11 PYQs)

## PYQ Breakdown (2016–2026)
- Total tagged PYQs: 51
- Question types: {'mcq': 25, 'nat': 18, 'msq': 8}
- Subtopic distribution: {'joint-marginal-conditional': 22, 'multinomial-bivariate-normal': 10, 'transformations-expectation': 11, 'covariance-mgf': 8}

## Representative Full Text PYQ Stems (up to 14)
- **[jam_ms-2026-q55 | joint-marginal-conditional | nat | Ans: {'min': 0.74, 'max': 0.76}]** If $(X,Y)$ is a random vector with the joint probability mass function   $$ f(x,y)=\begin{cases}2e^{-3}\dfrac{3^{2x-y-1}}{x!},&x=0,1,2,\ldots;y=x,x+1,x+2,\ldots,\\0,&otherwise,\end{cases} $$   then $Var(Y|X=2)$ equals _____ (rounded off to two decimal places)
- **[jam_ms-2026-q46 | multinomial-bivariate-normal | nat | Ans: {'min': 0.59, 'max': 0.61}]** Let $(X, Y)$ be a random vector having the bivariate normal distribution with $E(X) = 2, E(Y) = 10, Var(X) = 9, Var(Y) = 25$, and the correlation coefficient between X and Y equals $\rho > 0$. If $P(4 < Y < 16 \mid X = 2) = 0.8664$, then $\rho$ equals _____ (rounded off to two decimal places)  [You may use $\Phi(1.5) = 0.9332, \Phi(2) = 0.9772$]
- **[jam_ms-2026-q36 | joint-marginal-conditional | msq | Ans: [0, 1, 3]]** Let $(X, Y)$ be a random vector with the joint probability density function $f(x, y) = \begin{cases} x e^{-x(y+1)}, & x > 0, y > 0, \\ 0, & \text{otherwise.} \\ \end{cases}$  Which of the following statements is/are true?
- **[jam_ms-2026-q22 | joint-marginal-conditional | mcq | Ans: 0]** Let the random variables X and Y denote the time to failure of component A and component B, respectively, of an instrument. The joint probability density function of $(X,Y)$ is given by $f(x,y)=\left\{\begin{array}{ll}\frac{1}{10}e^{-\frac{1}{2}(y+3-x)}, & 5<x<10, \\ 0, & \text{otherwise}.\end{array}\right.$ The probability, that component B fails before com
- **[jam_ms-2026-q06 | covariance-mgf | mcq | Ans: 0]** Let $(X, Y)$ be a random vector with $Var(X) = Var(Y) = 1$ and $Cov(X, Y) = -0.5$. For which one of the following values of b, the random variables $U = bX + Y$ and $V = X + bY$ are uncorrelated?
- **[jam_ms-2025-q60 | multinomial-bivariate-normal | nat | Ans: 24.0]** Suppose $(X, Y)$ has the $N_2(3, 0, 4, 1, 0.5)$ distribution. Then 4 $\operatorname{Cov}(X + Y, Y^3)$ is equal to _____ (answer in integer)  NAT2
- **[jam_ms-2025-q49 | transformations-expectation | nat | Ans: 18.0]** Suppose $U_1$ and $U_2$ are i.i.d. $U(0,1)$ random variables. Further, let $X$ be a Bin(2, 0.5) random variable that is independent of $(U_1, U_2)$. Then 36 $\mathbb{P}(U_1 + U_2 > X)$ is equal to _____ (answer in integer)  NATI
- **[jam_ms-2025-q48 | joint-marginal-conditional | nat | Ans: 0.2]** The joint probability density function of the random vector $(X, Y, Z)$ is given by  $f(x, y, z) = \begin{cases} \dfrac{1}{xy} & \text{if } 0 < z < y < x < 1, \\ 0 & \text{otherwise.} \end{cases}$  Then the value of $\mathbb{P}(X > 5Y)$ is equal to _____. (round off to 2 decimal places)
- **[jam_ms-2025-q35 | joint-marginal-conditional | msq | Ans: [0, 3]]** The joint probability density function of X and Y is given by $f(x,y)=\begin{cases}c(x+y)&\text{if }0\leq x,y\leq1,\\0&\text{otherwise},\end{cases}$ for some constant c. Which of the following statements is/are correct?  MSQ2
- **[jam_ms-2025-q34 | covariance-mgf | msq | Ans: [0, 2, 3]]** The joint moment generating function of $(X, Y)$ is given by  $M_{X,Y}(s, t) = \left(\dfrac{1}{4} + \dfrac{1}{2}e^{s} + \dfrac{1}{4}e^{t}\right)^{2}, \quad (s, t) \in \mathbb{R}^2.$  Then which of the following statements is/are correct?
- **[jam_ms-2025-q27 | multinomial-bivariate-normal | mcq | Ans: 2]** Let $(Y_1, Y_2, Y_3) \in \{0,1, \ldots, n\}^3$ be a discrete random vector having joint probability mass function  $\mathbb{P}(Y_1 = y_1, Y_2 = y_2, Y_3 = y_3) = \begin{cases} \frac{n!}{y_1! y_2! y_3!} p^n (2p)^{y_2} (1-3p)^{y_3} & \text{if } y_1 + y_2 + y_3 = n, \\ 0 & \text{otherwise}, \end{cases}$  where $0 \leq p \leq \frac{1}{3}$ is an unknown parameter
- **[jam_ms-2025-q25 | multinomial-bivariate-normal | mcq | Ans: 0]** If $(X,Y)\sim N_2(0,0,1,1,0.5)$, then the value of $\mathbb{E}(e^{-XY})$ is  MCQ2
- **[jam_ms-2025-q23 | multinomial-bivariate-normal | mcq | Ans: 0]** Let $(X,Y)$ have the $N_2(0,0,1,1,0.25)$ distribution. Then the correlation coefficient between $e^X$ and $e^{2/Y}$ is  MCQ2
- **[jam_ms-2025-q19 | joint-marginal-conditional | mcq | Ans: 0]** Suppose $Y \sim \mathrm{U}(0,1)$ and the conditional distribution of X given Y = y is Bin(6, y), for 0 < y < 1. Then the probability that $(X + 1)$ is an even number is MCQ2
