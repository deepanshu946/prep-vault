import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL revision for HCF & LCM: prime factorization, ratio–product identities, counting co-prime pairs, fractional & polynomial HCF/LCM, remainder models, and bell/square-number speed tricks.',
  refs: ['R.S. Aggarwal Quantitative Aptitude', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'HCF & LCM fundamentals, Prime Factorization, Fractions & Polynomials, Product–Ratio Identities, Co-prime Pairs, Remainder Models, Least Perfect Square & Divisibility Applications',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '75 SSC CGL questions (2017–2026), Tier-1 & Tier-2 MCQs'],
  ['Focus', 'HCF×LCM = a×b, counting co-prime pairs, prime-power LCM/HCF, algebraic expressions, least square divisible by a, b, c'],
  ['Traps', 'Forgetting co-prime condition gcd(x,y)=1, confusing HCF of fractions with LCM, ignoring "greatest/least" remainder offset'],
])}

${MAP('Concept Map — HCF & LCM Architecture', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="hl-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="sans-serif">HCF &amp; LCM Core</text>

  <line x1="290" y1="46" x2="88" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hl-arr)"/>
  <line x1="315" y1="46" x2="255" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hl-arr)"/>
  <line x1="365" y1="46" x2="425" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hl-arr)"/>
  <line x1="390" y1="46" x2="592" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#hl-arr)"/>

  <rect x="12" y="80" width="152" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="88" y="101" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700" font-family="sans-serif">Prime Powers</text>
  <text x="88" y="117" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">HCF = min exponent</text>
  <text x="88" y="130" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">LCM = max exponent</text>

  <rect x="179" y="80" width="152" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="255" y="101" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" font-family="sans-serif">2-Number Identities</text>
  <text x="255" y="117" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">HCF × LCM = a × b</text>
  <text x="255" y="130" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">a = Hx, b = Hy, gcd(x,y)=1</text>

  <rect x="349" y="80" width="152" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="425" y="101" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700" font-family="sans-serif">Fractions &amp; Algebra</text>
  <text x="425" y="117" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Cross-ratio for a/b</text>
  <text x="425" y="130" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Factor polynomials first</text>

  <rect x="516" y="80" width="152" height="58" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="592" y="101" text-anchor="middle" fill="#9d174d" font-size="11.5" font-weight="700" font-family="sans-serif">Word Problems</text>
  <text x="592" y="117" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Remainder models</text>
  <text x="592" y="130" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Bells, squares &amp; tiling</text>
</svg>`, 'High-yield map connecting prime factorization to every SSC CGL question archetype.')}

<h3 data-sec="1. Fundamentals &amp; Prime Factorization">1. Fundamentals &amp; Prime Factorization</h3>
${C('Write every number as a product of prime powers $p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$. <b>HCF (GCD)</b> is the largest number that divides all given numbers; <b>LCM</b> is the smallest positive number divisible by all given numbers.')}

${VS(
  'HCF (Highest Common Factor)',
  '<ul><li>Take <b>only common</b> prime bases.</li><li>Pick the <b>lowest (minimum)</b> exponent.</li><li>Always $\\le$ the smallest given number.</li><li>Shortcut: HCF of $(a, b)$ always divides $|a - b|$.</li></ul>',
  'LCM (Least Common Multiple)',
  '<ul><li>Take <b>all</b> prime bases appearing in any number.</li><li>Pick the <b>highest (maximum)</b> exponent.</li><li>Always $\\ge$ the largest given number.</li><li>Shortcut: For co-prime numbers, $\\text{LCM}(a,b) = a \\times b$.</li></ul>'
)}

${MAP('Prime-Power Comparison Diagram', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="14" width="210" height="92" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="125" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="sans-serif">Given Numbers</text>
  <text x="36" y="57" fill="#334155" font-size="11" font-family="monospace">A = 2³ × 3² × 13¹</text>
  <text x="36" y="76" fill="#334155" font-size="11" font-family="monospace">B = 2² × 13² × 19¹</text>
  <text x="36" y="95" fill="#334155" font-size="11" font-family="monospace">C = 3³ × 13² × 19²</text>

  <rect x="255" y="14" width="190" height="92" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="350" y="34" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700" font-family="sans-serif">HCF (Common, MIN)</text>
  <text x="350" y="64" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700" font-family="monospace">13¹ = 13</text>
  <text x="350" y="88" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">Only 13 is in all three</text>

  <rect x="470" y="14" width="190" height="92" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="565" y="34" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" font-family="sans-serif">LCM (All Bases, MAX)</text>
  <text x="565" y="64" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" font-family="monospace">2³ × 3³ × 13² × 19²</text>
  <text x="565" y="88" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">Max power of every base</text>
</svg>`, 'Visual rule for prime-power questions (frequently tested in SSC CGL Tier-2).')}

${bento(
  span(6, F('Difference Rule (Fastest HCF)', '$\\text{HCF}(a, b, c) \\mid \\text{HCF}(|b-a|, |c-b|)$', 'For large numbers like 72, 108, 2010: check divisors of 108−72 = 36.')),
  span(6, F('Division by Factors', 'If $k \\mid a$ and $k \\mid b$, then $\\text{HCF}(a,b) = k \\cdot \\text{HCF}(a/k, b/k)$', 'Pull out obvious factors like 2, 5, 10 immediately.'))
)}

<h3 data-sec="2. Two-Number Identities &amp; Co-Prime Pairs">2. Two-Number Identities &amp; Co-Prime Pairs</h3>
${C('For any two positive integers $a$ and $b$ with $\\text{HCF} = H$ and $\\text{LCM} = L$, always model them as $a = Hx$ and $b = Hy$, where $x$ and $y$ are <b>co-prime</b> ($\\gcd(x, y) = 1$).')}

${bento(
  span(4, F('Fundamental Identity', '$H \\times L = a \\times b$', 'Valid ONLY for 2 numbers!')),
  span(4, F('Ratio → LCM Shortcut', '$\\text{LCM} = H \\times x \\times y$', 'If ratio is $x:y$ (in lowest terms).')),
  span(4, F('Sum / Diff Identity', '$a \\pm b = H(x \\pm y)$', 'Also: $\\sqrt{ab} = \\sqrt{HL}$ (mean proportional).'))
)}

${T(
  ['Given Quantity', 'Equation in $x, y$ (with $\\gcd(x,y)=1$)', 'How to Count Valid Pairs'],
  [
    ['Sum $S$ and HCF $H$', '$x + y = S / H$', 'Count pairs $(x, y)$ with $x \\le y$ and $\\gcd(x, y) = 1$.'],
    ['Product $P$ and HCF $H$', '$x \\cdot y = P / H^2$', 'Factor $P/H^2$; count co-prime factor pairs with $x \\le y$.'],
    ['LCM $L$ and HCF $H$', '$x \\cdot y = L / H$', 'Same as product: $2^{k-1}$ pairs if $L/H$ has $k$ distinct prime factors.'],
    ['Two ratios $a:b$', 'Convert fractions using LCM of denominators', 'Multiply all ratio terms by denominator-LCM to get integer ratio.'],
  ]
)}

${trap('<b>Never apply $H \\times L = a \\times b \\times c$ for three numbers!</b> For three numbers, $\\text{HCF}(a,b,c) \\times \\text{LCM}(a,b,c) = a \\cdot b \\cdot c$ is FALSE in general (e.g., for 2, 4, 6: HCF=2, LCM=12, product=48 $\\ne$ 24). Also, in pair-counting, always reject non-co-prime pairs like $(2, 6)$ or $(3, 5)$? Check: $\\gcd(2,6)=2 \\ne 1$ (reject), $\\gcd(3,5)=1$ (keep).')}

<h3 data-sec="3. Fractions, Decimals &amp; Polynomials">3. Fractions, Decimals &amp; Polynomials</h3>
${C('Always reduce every fraction to its <b>lowest (simplest) form</b> before applying the fraction HCF/LCM formula. For decimals, pad with trailing zeros so all numbers have equal decimal places, drop the decimal point, compute HCF/LCM, and put the decimal back.')}

${bento(
  span(6, F('HCF of Fractions', '$\\text{HCF}\\left(\\dfrac{a}{b}, \\dfrac{c}{d}\\right) = \\dfrac{\\text{HCF}(a, c)}{\\text{LCM}(b, d)}$', 'Numerator gets HCF; denominator gets LCM.')),
  span(6, F('LCM of Fractions', '$\\text{LCM}\\left(\\dfrac{a}{b}, \\dfrac{c}{d}\\right) = \\dfrac{\\text{LCM}(a, c)}{\\text{HCF}(b, d)}$', 'Numerator gets LCM; denominator gets HCF.'))
)}

${key('<b>Polynomial HCF &amp; LCM:</b> Factor every quadratic/cubic into linear factors first (e.g., $x^2 - 8x + 15 = (x-3)(x-5)$). For HCF of $f(x)$ and $g(x)$, take common factors with minimum power. If $\\text{HCF}(x, y) = H$, substitute $x = Ha$ and $y = Hb$ into homogeneous expressions like $36x^2 - 81y^2$ to factor out $H^2$ directly!')}

${T(
  ['Algebraic / Special Form', 'Formula / Shortcut', 'SSC Example'],
  [
    ['$a^m - 1$ and $a^n - 1$', '$\\text{HCF} = a^{\\gcd(m,n)} - 1$', '$\\text{HCF}(2^{18}-1, 2^{12}-1) = 2^6 - 1 = 63$'],
    ['Decimal numbers', 'Equalize decimal places → integers → rescale', '0.6, 1.2, 0.15 → 60, 120, 15 → HCF=15 → 0.15'],
    ['Quadratic expressions', 'Factor into $(x-\\alpha)(x-\\beta)$', '$\\text{LCM}((x-3)(x-5),(x-2)(x-3))=(x-2)(x-3)(x-5)$'],
  ]
)}

<h3 data-sec="4. Remainder Models &amp; Decision Flow">4. Remainder Models &amp; Decision Flow</h3>
${C('SSC word problems fall into two clear buckets: <b>"Greatest number that divides..."</b> means <b>HCF</b>; <b>"Least number that is divisible by..."</b> means <b>LCM</b>. Always adjust the remainder before or after computing HCF/LCM as shown below.')}

${MAP('HCF vs LCM Remainder Decision Tree', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="hr-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="320" height="30" rx="5" fill="#1e40af"/>
  <text x="170" y="30" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" font-family="sans-serif">"Greatest N dividing a, b, c..." → HCF</text>

  <rect x="10" y="48" width="154" height="80" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
  <text x="87" y="67" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700" font-family="sans-serif">Different rem r1, r2, r3</text>
  <text x="87" y="88" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Subtract first:</text>
  <text x="87" y="106" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700" font-family="monospace">HCF(a-r1, b-r2, c-r3)</text>

  <rect x="176" y="48" width="154" height="80" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
  <text x="253" y="67" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700" font-family="sans-serif">Same unknown rem r</text>
  <text x="253" y="88" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Take differences:</text>
  <text x="253" y="106" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700" font-family="monospace">HCF(|b-a|, |c-b|, |c-a|)</text>

  <rect x="350" y="10" width="320" height="30" rx="5" fill="#166534"/>
  <text x="510" y="30" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" font-family="sans-serif">"Least N divisible by x, y, z..." → LCM</text>

  <rect x="350" y="48" width="154" height="80" rx="5" fill="#f0fdf4" stroke="#22c55e" stroke-width="1"/>
  <text x="427" y="67" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="sans-serif">Same remainder r</text>
  <text x="427" y="88" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Add r after LCM:</text>
  <text x="427" y="106" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700" font-family="monospace">LCM(x, y, z) + r</text>

  <rect x="516" y="48" width="154" height="80" rx="5" fill="#f0fdf4" stroke="#22c55e" stroke-width="1"/>
  <text x="593" y="67" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="sans-serif">Fixed diff k = (x−r1)</text>
  <text x="593" y="88" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Subtract k after LCM:</text>
  <text x="593" y="106" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700" font-family="monospace">LCM(x, y, z) − k</text>
</svg>`, 'Four standard remainder models that cover nearly all SSC CGL word problems.')}

<h3 data-sec="5. Least Perfect Square, Bells &amp; Divisibility">5. Least Perfect Square, Bells &amp; Divisibility</h3>
${STEPS('Least Perfect Square Divisible by a, b, c', [
  ['Find LCM', 'Prime-factorize $a, b, c$ and compute $L = \\text{LCM}(a, b, c)$.'],
  ['Pair Exponents', 'Check which prime bases have an <b>odd</b> exponent in $L$.'],
  ['Complete the Square', 'Multiply $L$ by each prime with an odd exponent to make all exponents even.'],
])}

${bento(
  span(6, F('Bells / Traffic Lights', 'Together again $= \\text{LCM}(t_1, t_2, \\dots)$', 'In time $T$, they toll together $\\lfloor T / \\text{LCM} \\rfloor + 1$ times (including $t=0$).')),
  span(6, F('Divisibility by 6', 'Divisible by 2 <b>and</b> 3', 'Check last digit is even AND sum of digits is a multiple of 3.'))
)}

${MAP('Least Perfect Square Pipeline (8, 12, 20)', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="hs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="18" width="142" height="60" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="85" y="42" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Inputs: 8, 12, 20</text>
  <text x="85" y="61" text-anchor="middle" fill="#475569" font-size="10" font-family="monospace">2³, 2²×3, 2²×5</text>

  <line x1="156" y1="48" x2="188" y2="48" stroke="#475569" stroke-width="1.5" marker-end="url(#hs-arr)"/>

  <rect x="190" y="18" width="148" height="60" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="264" y="42" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700" font-family="sans-serif">LCM = 120</text>
  <text x="264" y="61" text-anchor="middle" fill="#334155" font-size="10" font-family="monospace">2³ × 3¹ × 5¹</text>

  <line x1="338" y1="48" x2="370" y2="48" stroke="#475569" stroke-width="1.5" marker-end="url(#hs-arr)"/>

  <rect x="372" y="18" width="148" height="60" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="446" y="42" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="sans-serif">Odd Powers: 2, 3, 5</text>
  <text x="446" y="61" text-anchor="middle" fill="#334155" font-size="10" font-family="monospace">Multiply by 2×3×5=30</text>

  <line x1="520" y1="48" x2="552" y2="48" stroke="#475569" stroke-width="1.5" marker-end="url(#hs-arr)"/>

  <rect x="554" y="18" width="112" height="60" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="610" y="42" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="sans-serif">Answer</text>
  <text x="610" y="62" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="monospace">3600</text>
</svg>`, 'Every odd prime exponent is bumped up by 1 to make a perfect square.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Least Square Number (SSC CGL 2025 Tier-1)',
  'What is the least square number that is divisible by 8, 12, and 20?',
  'Prime-factorize: $8 = 2^3$, $12 = 2^2 \\times 3$, $20 = 2^2 \\times 5$. $\\text{LCM} = 2^3 \\times 3^1 \\times 5^1 = 120$. All three primes have odd exponents, so multiply by $2 \\times 3 \\times 5 = 30$. Least square $= 120 \\times 30 = \\mathbf{3600}$.')}

${ex('2. Counting Co-Prime Pairs (SSC CGL 2023 Tier-2)',
  'The product of two numbers is 1500 and their HCF is 10. How many such pairs are possible?',
  'Let the numbers be $10x$ and $10y$ with $\\gcd(x, y) = 1$. Then $100xy = 1500 \\implies xy = 15$. Factor pairs of 15: $(1, 15)$ and $(3, 5)$. Both are co-prime, so there are <b>2</b> possible pairs.')}

${ex('3. HCF of Algebraic Expressions (SSC CGL 2023 Tier-2)',
  'If $\\text{HCF}(x, y) = 15$, then the HCF of $36x^2 - 81y^2$ and $81x^2 - 9y^2$ is divisible by:',
  'Factor constants: $36x^2 - 81y^2 = 9(4x^2 - 9y^2) = 9(2x-3y)(2x+3y)$ and $81x^2 - 9y^2 = 9(9x^2 - y^2) = 9(3x-y)(3x+y)$. Substitute $x = 15a, y = 15b$: each expression has $9 \\times 15^2$ as a factor. Therefore the HCF is divisible by $9 \\times 15 = \\mathbf{135}$ (and $9 \\times 225 = 2025$).')}

${ex('4. Mean Proportional from HCF &amp; LCM (SSC CGL 2023 Tier-1)',
  'If the LCM and HCF of two numbers are 12 and 2 respectively, find their mean proportional.',
  'Product of the two numbers $= \\text{HCF} \\times \\text{LCM} = 2 \\times 12 = 24$. Mean proportional $= \\sqrt{ab} = \\sqrt{24} = \\mathbf{2\\sqrt{6}}$.')}

${ex('5. Ratio of Fractions (SSC CGL 2023 Tier-1)',
  'Three numbers are in the ratio $\\frac{4}{5} : \\frac{5}{6} : \\frac{9}{10}$. The difference between the smallest and greatest is 12. Find the middle number.',
  '$\\text{LCM}(5, 6, 10) = 30$. Multiply each fraction by 30: $24 : 25 : 27$. Difference between greatest and smallest $= 27 - 24 = 3$ units $= 12 \\implies 1$ unit $= 4$. Middle number $= 25 \\times 4 = \\mathbf{100}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-day check', [
  '<b>HCF vs LCM of prime powers:</b> HCF = common bases with min power; LCM = all bases with max power.',
  '<b>2-number rule only:</b> $\\text{HCF} \\times \\text{LCM} = a \\times b$ never extends directly to 3 numbers.',
  '<b>Co-prime check:</b> After getting $xy = P/H^2$ or $x+y = S/H$, always eliminate pairs with $\\gcd(x,y) > 1$.',
  '<b>Fractions:</b> Always reduce to lowest terms first; HCF of fractions = HCF(num)/LCM(den).',
  '<b>Bells &amp; lights:</b> Remember to add $+1$ for the simultaneous toll at $t = 0$.',
  '<b>Least perfect square:</b> Compute LCM, then multiply by every prime whose exponent is odd.',
])}
{{CTA}}`
