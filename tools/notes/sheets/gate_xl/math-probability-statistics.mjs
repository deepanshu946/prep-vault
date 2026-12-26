// GATE XL General Aptitude Ch 04: Probability & Statistics
// Build and lint: node tools/notes/build_sheet.mjs math/probability-statistics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/math-probability-statistics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL General Aptitude revision for Probability & Statistics: axioms, conditional probability and Bayes theorem, discrete and continuous distributions (Binomial, Poisson, Normal, Exponential, Uniform), descriptive statistics (central tendency, dispersion, skewness, kurtosis), correlation and OLS linear regression, and hypothesis testing basics (z, t, χ²).',
  refs: ['GATE XL General Aptitude Syllabus', 'Montgomery & Runger · Applied Statistics', 'Ross · A First Course in Probability'],
  scope: 'probability & Bayes · Binomial, Poisson, Normal, Exponential & Uniform · mean, median, mode, SD, CV, skewness, kurtosis · correlation & regression · z, t, χ² tests.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'GA Core (1–2 Qs)'],
  ['PYQ Split', 'Probability 50% · Descriptive 50%'],
  ['Format', '50% MCQ · 50% NAT'],
  ['Syllabus', 'GATE XL General Aptitude'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'From sample-space axioms to random variables, standard distributions, descriptive summaries, regression, and hypothesis tests.')}

${h3(1, 'Probability Axioms & Counting Foundations')}
${C(r`<p>For a random experiment with sample space $\Omega$ and event $A\subseteq\Omega$, the probability measure $P$ satisfies Kolmogorov’s three axioms: <b>non-negativity</b>, <b>normalization</b>, and <b>countable additivity</b>.</p>`)}
${bento(
  span(6, F('Classical & Complement Rule', r`$P(A)=\dfrac{|A|}{|\Omega|},\qquad P(A')=1-P(A)$`, r`equally likely outcomes; use complement for “at least one”`)),
  span(6, F('Addition Law (2 & 3 Events)', r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$`, r`if mutually exclusive ($A\cap B=\emptyset$): $P(A)+P(B)$`)),
  span(6, F('Independent Events', r`$P(A\cap B)=P(A)P(B)\iff P(A\mid B)=P(A)$`, r`pairwise independence does NOT imply mutual independence`)),
  span(6, F('Permutations & Combinations', r`$\text{}^nP_r=\dfrac{n!}{(n-r)!},\qquad \binom{n}{r}=\dfrac{n!}{r!(n-r)!}$`, r`use $P$ when order matters, $C$ when order does not`)),
)}
${grid(2,
  DEF('Random Variable & Expectation', r`A random variable $X$ maps $\Omega\to\mathbb{R}$. Its expectation is $E[X]=\sum x_i p_i$ (discrete) or $\int x f(x)\,dx$ (continuous), with linearity $E[aX+b]=aE[X]+b$.`),
  box('trap', 'Trap — Mutually Exclusive vs Independent', r`<p>If $P(A)\gt 0$ and $P(B)\gt 0$, mutually exclusive events ($P(A\cap B)=0$) can <b>never</b> be independent ($P(A)P(B)\gt 0$).</p>`),
)}

<!--pb-->
${h3(2, 'Conditional Probability & Bayes Theorem')}
${C(r`<p>Conditioning restricts the sample space to the observed event $B$. The <b>Law of Total Probability</b> partitions $\Omega$ into disjoint exhaustive hypotheses $\{H_i\}$, and <b>Bayes theorem</b> reverses the conditioning from $P(E\mid H_i)$ to $P(H_i\mid E)$.</p>`)}
${bento(
  span(5, F('Conditional & Multiplication Rule', r`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\quad (P(B)\gt 0)$`, r`$P(A\cap B)=P(B)P(A\mid B)$`)),
  span(7, F('Law of Total Probability & Bayes Theorem', r`$P(H_k\mid E)=\dfrac{P(H_k)\,P(E\mid H_k)}{\sum_{i=1}^{m} P(H_i)\,P(E\mid H_i)}$`, r`denominator is $P(E)$ (sum of all branches leading to $E$)`)),
)}
${MAP('Diagnostic Test Bayes Tree (Low-Prevalence Base-Rate Fallacy)', G.bayesTree, 'When disease prevalence is 1%, most positive results are false positives despite 95% test sensitivity and specificity.')}
${grid(2,
  STEPS('4-Step Bayes Workflow', [
    r`Define mutually exclusive, exhaustive hypotheses $H_1, H_2,\dots, H_m$.`,
    r`List priors $P(H_i)$ and likelihoods $P(E\mid H_i)$ from the stem.`,
    r`Compute joint branch probabilities $P(H_i\cap E)=P(H_i)P(E\mid H_i)$.`,
    r`Divide the target branch by the sum of all branches producing $E$.`,
  ]),
  box('key', 'Key Idea — Biological & Assay Screening', r`<p><b>Sensitivity</b> $= P(+\mid D^+)$ (true positive rate). <b>Specificity</b> $= P(-\mid D^-)$ (true negative rate). <b>PPV</b> $= P(D^+\mid +)$ depends strongly on prevalence $P(D^+)$.</p>`),
)}

<!--pb-->
${h3(3, 'Discrete Probability Distributions')}
${C(r`<p>Discrete distributions model countable outcomes (number of successes, mutations, or arrivals). The <b>probability mass function (PMF)</b> satisfies $p(k)\ge 0$ and $\sum_k p(k)=1$.</p>`)}
${T('Standard Discrete Distributions',
  ['Distribution', 'PMF $P(X=k)$', 'Mean $E[X]$', 'Variance $\\operatorname{Var}(X)$', 'Typical Use'],
  [
    ['<b>Bernoulli</b>$(p)$', r`$p^k(1-p)^{1-k},\ k\in\{0,1\}$`, r`$p$`, r`$p(1-p)$`, 'Single yes/no trial'],
    ['<b>Binomial</b>$(n,p)$', r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$np$`, r`$np(1-p)$`, 'Count of successes in $n$ independent trials'],
    ['<b>Poisson</b>$(\lambda)$', r`$\dfrac{e^{-\lambda}\lambda^k}{k!},\ k=0,1,2,\dots$`, r`$\lambda$`, r`$\lambda$`, 'Rare events / fixed interval rate'],
    ['<b>Geometric</b>$(p)$', r`$(1-p)^{k-1}p,\ k=1,2,\dots$`, r`$1/p$`, r`$(1-p)/p^2$`, 'Trials until first success'],
  ],
)}
${MAP('Binomial PMF vs Poisson Approximation', G.binomialPoissonPlot, 'For large n (≥20) and small p (≤0.1), Poisson(λ = np) approximates Binomial(n, p) very closely.')}
${grid(2,
  DEF('Variance & Scaling Properties', r`$\operatorname{Var}(X)=E[X^2]-(E[X])^2$. For constants $a,b$: $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$ and $\operatorname{SD}(aX+b)=|a|\operatorname{SD}(X)$.`),
  box('key', 'Key Idea — Mean = Variance Fingerprint', r`<p>In a <b>Poisson</b> distribution, $\mu=\sigma^2=\lambda$. In a <b>Binomial</b> distribution, $\sigma^2 \lt \mu$ strictly (since $1-p\lt 1$).</p>`),
)}

<!--pb-->
${h3(4, 'Continuous Distributions & Normal Empirical Rule')}
${C(r`<p>For continuous random variables, point probabilities are zero ($P(X=a)=0$). Probabilities are areas under the <b>PDF</b> $f(x)$: $P(a\le X\le b)=\int_a^b f(x)\,dx$, with total area $1$.</p>`)}
${T('Standard Continuous Distributions',
  ['Distribution', 'PDF $f(x)$', 'Mean $E[X]$', 'Variance $\\operatorname{Var}(X)$', 'Key Property'],
  [
    ['<b>Uniform</b>$(a,b)$', r`$\dfrac{1}{b-a},\ x\in[a,b]$`, r`$\dfrac{a+b}{2}$`, r`$\dfrac{(b-a)^2}{12}$`, 'Constant density across interval'],
    ['<b>Exponential</b>$(\lambda)$', r`$\lambda e^{-\lambda x},\ x\ge 0$`, r`$1/\lambda$`, r`$1/\lambda^2$`, 'Memoryless waiting time between Poisson arrivals'],
    ['<b>Normal</b>$(\mu,\sigma^2)$', r`$\dfrac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`, r`$\mu$`, r`$\sigma^2$`, 'Symmetric bell curve; mean = median = mode'],
  ],
)}
${MAP('Standard Normal Bell Curve — 68–95–99.7% Empirical Rule', G.normalRulePlot, 'Standardizing Z = (X − μ)/σ converts any normal distribution to N(0, 1) so probabilities can be read from the z-table.')}
${bento(
  span(6, F('Z-Score Standardization', r`$Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$`, r`$P(Z\le 0)=0.5,\quad P(Z\gt z)=1-\Phi(z)$`)),
  span(6, F('Exponential CDF & Memoryless Property', r`$P(X\le x)=1-e^{-\lambda x}$<br>$P(X\gt s+t\mid X\gt s)=P(X\gt t)$`, r`constant hazard rate $\lambda$`)),
)}

<!--pb-->
${h3(5, 'Descriptive Statistics — Central Tendency & Dispersion')}
${C(r`<p>Descriptive statistics summarize an observed dataset $\{x_1,\dots,x_n\}$ via its <b>center</b> (location) and <b>spread</b> (dispersion). Always check whether data is symmetric or skewed before choosing between mean and median.</p>`)}
${bento(
  span(4, F('Arithmetic Mean', r`$\bar{x}=\dfrac{1}{n}\sum_{i=1}^n x_i$`, r`sensitive to outliers`)),
  span(4, F('Median (50th Percentile)', r`middle value after sorting`, r`robust to extreme outliers`)),
  span(4, F('Mode', r`most frequent value`, r`can be bimodal / multimodal`)),
  span(6, F('Sample Variance & SD', r`$s^2=\dfrac{1}{n-1}\sum_{i=1}^n(x_i-\bar{x})^2,\quad s=\sqrt{s^2}$`, r`population uses $1/N$; sample uses Bessel’s $n-1$`)),
  span(6, F('Coefficient of Variation (CV)', r`$\text{CV}=\dfrac{s}{\bar{x}}\times 100\%$`, r`unitless; compares spread across different scales`)),
)}
${MATRIX('Distribution Shape: Skewness & Kurtosis',
  ['Measure', 'Formula / Value', 'Interpretation'],
  [
    ['<b>Symmetric</b>', r`$\text{Skew}=0$`, r`$\text{Mean} = \text{Median} = \text{Mode}$`],
    ['<b>Right-skewed (+)</b>', r`$\text{Skew}\gt 0$`, r`Tail stretches right: $\text{Mean} \gt \text{Median} \gt \text{Mode}$`],
    ['<b>Left-skewed (−)</b>', r`$\text{Skew}\lt 0$`, r`Tail stretches left: $\text{Mean} \lt \text{Median} \lt \text{Mode}$`],
    ['<b>Kurtosis (excess)</b>', r`$\gamma_2=\frac{\mu_4}{\sigma^4}-3$`, r`Mesokurtic $=0$ (Normal); Leptokurtic $\gt 0$ (heavy tails); Platykurtic $\lt 0$`],
  ],
)}
${box('trap', 'Trap — Shifting vs Scaling Data', r`<p>Adding a constant $c$ shifts mean, median, and mode by $+c$, but leaves <b>variance, SD, and IQR unchanged</b>. Multiplying by $k$ scales mean/median/mode/SD by $k$ and variance by $k^2$.</p>`)}

<!--pb-->
${h3(6, 'Correlation & Simple Linear Regression')}
${C(r`<p><b>Correlation</b> quantifies the strength and direction of a <i>linear</i> relationship between two variables $X$ and $Y$. <b>OLS linear regression</b> fits $\hat{y}=a+bx$ by minimizing the sum of squared residuals $\sum(y_i-\hat{y}_i)^2$.</p>`)}
${MAP('Linear Correlation Patterns & OLS Regression Lines', G.regressionScatter, 'Correlation r = 0 means no linear trend, NOT necessarily independence (a parabola can have r = 0).')}
${bento(
  span(6, F('Covariance & Pearson r', r`$r=\dfrac{\operatorname{Cov}(X,Y)}{s_X s_Y}=\dfrac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum(x_i-\bar{x})^2\sum(y_i-\bar{y})^2}}$`, r`$-1\le r\le 1$; unitless`)),
  span(6, F('OLS Slope, Intercept & R²', r`$b=r\,\dfrac{s_Y}{s_X},\quad a=\bar{y}-b\bar{x},\quad R^2=r^2$`, r`line always passes through $(\bar{x},\bar{y})$`)),
)}
${grid(2,
  DEF('Coefficient of Determination $R^2$', r`$R^2=1-\dfrac{SS_{\text{res}}}{SS_{\text{tot}}}$ is the fraction of variance in $Y$ explained by the linear model in $X$.`),
  box('trap', 'Trap — Correlation ≠ Causation', r`<p>A high $|r|$ does not prove $X$ causes $Y$; a confounding variable $Z$ may drive both. Also avoid extrapolating $\hat{y}$ far outside the observed $x$-range.</p>`),
)}

${h3(7, 'Hypothesis Testing Basics (z, t, χ²)')}
${C(r`<p>Hypothesis testing evaluates a <b>null hypothesis</b> $H_0$ against an <b>alternative</b> $H_1$ using a test statistic and significance level $\alpha$ (commonly $0.05$).</p>`)}
${T('Common Hypothesis Tests',
  ['Test', 'Test Statistic', 'When to Use', 'Key Assumption'],
  [
    ['<b>One-sample z-test</b>', r`$z=\dfrac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$`, 'Compare mean to $\\mu_0$ with known $\\sigma$', 'Normal or $n\\ge 30$ (CLT)'],
    ['<b>One-sample t-test</b>', r`$t=\dfrac{\bar{x}-\mu_0}{s/\sqrt{n}},\ \text{df}=n-1$`, 'Compare mean to $\\mu_0$ with unknown $\\sigma$', 'Data approx. normal'],
    ['<b>Chi-square ($\\chi^2$)</b>', r`$\chi^2=\sum\dfrac{(O_i-E_i)^2}{E_i}$`, 'Goodness-of-fit / independence table', 'Expected counts $E_i\\ge 5$'],
  ],
)}
${grid(2,
  MATRIX('Decision Error Table',
    ['Decision', '$H_0$ is True', '$H_0$ is False'],
    [
      ['<b>Reject $H_0$</b>', 'Type I error ($\\alpha$)', 'Correct (Power $1-\\beta$)'],
      ['<b>Fail to reject $H_0$</b>', 'Correct ($1-\\alpha$)', 'Type II error ($\\beta$)'],
    ],
  ),
  box('key', 'Key Idea — p-Value Rule', r`<p><b>If $p \le \alpha$, reject $H_0$.</b> The $p$-value is the probability of seeing data as extreme as (or more extreme than) observed, <i>assuming $H_0$ is true</i>—it is NOT $P(H_0\text{ is true})$.</p>`),
)}

<!--pb-->
${h3(8, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Pentose Phosphate Probability (GATE XL 2026)', r`<p>In the oxidative branch of the pentose phosphate pathway, each glucose-6-phosphate produces <b>2 NADPH, 1 CO₂, and 1 ribulose-5-phosphate</b>. If 30 glucose-6-phosphate molecules enter, one product molecule is drawn at random. Find $P(\text{NADPH})$.</p><p><b>Solution:</b> Total products per glucose $=2+1+1=4$. Over 30 molecules: $60$ NADPH out of $120$ total. Thus $P(\text{NADPH})=60/120$.</p>`, r`Answer: $\mathbf{0.5}$`),
  ex('Example 2 · Mean vs Median (GATE XL 2023)', r`<p>What must be TRUE about the mean and median of the scores of all candidates appearing for GATE 2023?</p><p><b>Solution:</b> For any arbitrary distribution, the mean is NOT guaranteed to exceed the median (it depends on skewness). However, <i>the median is always less than or equal to the maximum score</i>, and for a right-skewed exam score distribution, $\text{Mean} \gt \text{Median}$.</p>`, r`Answer: Depends on skewness; $\text{Mean}=\text{Median}$ iff symmetric`),
)}
${grid(2,
  ex('Example 3 · Bayes Theorem (Diagnostic Test)', r`<p>A disease has prevalence $P(D^+)=0.01$. A test has sensitivity $P(+\mid D^+)=0.95$ and false positive rate $P(+\mid D^-)=0.05$. Find $P(D^+\mid +)$.</p><p><b>Solution:</b> Numerator $=0.01\times 0.95=0.0095$. Denominator $=0.0095+0.99\times 0.05=0.0095+0.0495=0.0590$. Ratio $=0.0095/0.0590$.</p>`, r`Answer: $\mathbf{0.161}$ (16.1%)`),
  ex('Example 4 · Poisson Rare Events', r`<p>A bacterial culture averages $\lambda=2$ mutations per plate. Find the probability of observing <b>at least 1</b> mutation on a plate.</p><p><b>Solution:</b> Use the complement: $P(X\ge 1)=1-P(X=0)=1-\frac{e^{-2}\cdot 2^0}{0!}=1-e^{-2}\approx 1-0.1353$.</p>`, r`Answer: $\mathbf{0.865}$`),
)}
${grid(2,
  ex('Example 5 · Normal Empirical Rule', r`<p>Serum enzyme levels follow $N(\mu=100,\ \sigma=15)$. Find the percentage of samples with levels between $70$ and $130$.</p><p><b>Solution:</b> Convert to $z$-scores: $z_1=(70-100)/15=-2$ and $z_2=(130-100)/15=+2$. By the empirical rule, $\mu\pm 2\sigma$ contains $95.4\%$ of the distribution.</p>`, r`Answer: $\mathbf{95.4\%}$`),
  ex('Example 6 · OLS Regression Line', r`<p>Given $\bar{x}=10,\ \bar{y}=20,\ s_x=2,\ s_y=5,\ r=0.8$, find $\hat{y}$ at $x=12$.</p><p><b>Solution:</b> Slope $b=r(s_y/s_x)=0.8\times(5/2)=2.0$. Intercept $a=\bar{y}-b\bar{x}=20-2(10)=0$. Thus $\hat{y}=2x$, so at $x=12$, $\hat{y}=2(12)$.</p>`, r`Answer: $\mathbf{24}$`),
)}

${h3(9, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>Bayes theorem:</b> always normalize by the sum of <i>all</i> branches yielding the observed event; check base-rate fallacy.`,
  r`<b>Discrete fingerprints:</b> Binomial has $\sigma^2=np(1-p)\lt \mu$; Poisson has $\mu=\sigma^2=\lambda$.`,
  r`<b>Normal & Exponential:</b> $68.3\%\ (\pm 1\sigma),\ 95.4\%\ (\pm 2\sigma),\ 99.7\%\ (\pm 3\sigma)$; Exponential is memoryless with $E[X]=1/\lambda$.`,
  r`<b>Skewness order:</b> Right-skewed $\implies \text{Mean}\gt \text{Median}\gt \text{Mode}$; CV $= (s/\bar{x})\times 100\%$ compares spread across units.`,
  r`<b>Regression & tests:</b> $b=r(s_y/s_x)$ passes through $(\bar{x},\bar{y})$; reject $H_0$ when $p\le\alpha$; Type I error $=\alpha$.`,
])}
${DIMCHK('Quick Sanity Checks for NAT Questions', [
  r`Every probability must lie in $[0,1]$; every variance and SD must be $\ge 0$.`,
  r`Pearson $r\in[-1,1]$ and $R^2\in[0,1]$.`,
  r`For sample variance, divide by $n-1$ (unless the stem specifies population variance $N$).`,
])}
{{CTA}}`
