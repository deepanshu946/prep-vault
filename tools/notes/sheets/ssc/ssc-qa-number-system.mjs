import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL revision sheet for Number System: classification of numbers, divisibility rules (2 to 99), remainders, factors & primes, unit digit, and digit problems.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC CGL Tier-1 & Tier-2 PYQs (2017–2026)'],
  scope: 'Divisibility (255), Remainders (18), Problems on Numbers (13), Factors & Primes (10), Digit Problems (3)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '299 total (divisibility alone = 255, remainders = 18, problems on numbers = 13, factors & primes = 10, digit problems = 3)'],
  ['Focus', 'Composite divisibility (72, 88, 99, 1001), negative remainder & cyclicity, divisor count (especially exact 3 divisors = p²), and number-set classification'],
  ['Traps', '0 is whole/integer/rational/real (not natural), 1 is neither prime nor composite, 0 × irrational = 0 (rational), and treating negative remainder as final answer'],
])}

${MAP('Number System Concept Map', `<svg id="ns-map-svg" viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:0 auto">
  <defs>
    <marker id="ns-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="13" font-weight="700">Number System (299 PYQs)</text>
  <line x1="340" y1="40" x2="70" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#ns-map-arr)"/>
  <line x1="340" y1="40" x2="205" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#ns-map-arr)"/>
  <line x1="340" y1="40" x2="340" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#ns-map-arr)"/>
  <line x1="340" y1="40" x2="475" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#ns-map-arr)"/>
  <line x1="340" y1="40" x2="610" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#ns-map-arr)"/>
  <rect x="10" y="76" width="120" height="50" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="70" y="96" text-anchor="middle" fill="#0369a1" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Number Sets</text>
  <text x="70" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">N ⊂ W ⊂ Z ⊂ Q ⊂ R</text>
  <rect x="145" y="76" width="120" height="50" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="205" y="96" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Divisibility</text>
  <text x="205" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">255 PYQs (85%)</text>
  <rect x="280" y="76" width="120" height="50" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="96" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Remainders</text>
  <text x="340" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Fermat · Euler · CRT</text>
  <rect x="415" y="76" width="120" height="50" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="475" y="96" text-anchor="middle" fill="#7e22ce" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Factors & Primes</text>
  <text x="475" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Count · Sum · Product</text>
  <rect x="550" y="76" width="120" height="50" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="610" y="96" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Digits & Unit</text>
  <text x="610" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Cyclicity · Place Value</text>
</svg>`, 'Divisibility dominates SSC CGL Number System (255 of 299 PYQs). Number-set definitions surged in 2025 Tier-1.')}

<h3 data-sec="Classification of Numbers">1. Classification of Numbers</h3>
${C('Real numbers split into rational ($\\mathbb{Q}$) and irrational ($\\mathbb{R}\\setminus\\mathbb{Q}$). SSC 2025 Tier-1 repeatedly tested exact set inclusion and closure properties.')}

<svg id="ns-sets-svg" viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:8px auto">
  <rect x="10" y="8" width="660" height="138" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
  <text x="26" y="28" fill="#0f172a" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Real Numbers (R)</text>
  <rect x="24" y="38" width="440" height="98" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="38" y="56" fill="#0369a1" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Rational (Q): p/q, q ≠ 0 (e.g. -3/4, 0.25, 0.333...)</text>
  <rect x="40" y="64" width="330" height="64" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="54" y="80" fill="#15803d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Integers (Z): ..., -2, -1, 0, 1, 2, ...</text>
  <rect x="56" y="86" width="235" height="35" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="68" y="102" fill="#b45309" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Whole (W): 0, 1, 2, ...</text>
  <rect x="195" y="90" width="90" height="27" rx="5" fill="#ffffff" stroke="#b45309" stroke-width="1.2"/>
  <text x="240" y="108" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Natural: 1, 2, 3...</text>
  <rect x="478" y="38" width="176" height="98" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="566" y="60" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Irrational (R \ Q)</text>
  <text x="566" y="80" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Non-terminating &amp;</text>
  <text x="566" y="95" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">non-repeating decimals</text>
  <text x="566" y="116" text-anchor="middle" fill="#831843" font-family="system-ui,sans-serif" font-size="11" font-weight="600">√2, √3, π, e</text>
</svg>

${T(['Set', 'Elements', 'Negatives?', 'Contains 0?', 'Key SSC Fact'], [
  ['Natural ($\\mathbb{N}$)', '$1, 2, 3, \\dots$', 'No', 'No', 'Smallest = 1'],
  ['Whole ($\\mathbb{W}$)', '$0, 1, 2, 3, \\dots$', 'No', 'Yes', '$\\mathbb{W} = \\mathbb{N} \\cup \\{0\\}$'],
  ['Integers ($\\mathbb{Z}$)', '$\\dots,-2,-1,0,1,2,\\dots$', 'Yes', 'Yes', 'Every $\\mathbb{W}$ is in $\\mathbb{Z}$'],
  ['Rational ($\\mathbb{Q}$)', '$p/q,\\ p,q\\in\\mathbb{Z},\\ q\\ne 0$', 'Yes', 'Yes', 'Terminating or recurring'],
  ['Irrational', '$\\sqrt{2},\\sqrt{3},\\pi,e$', 'Yes', 'No', 'Non-terminating, non-repeating'],
  ['Real ($\\mathbb{R}$)', '$\\mathbb{Q} \\cup \\text{Irrational}$', 'Yes', 'Yes', 'All points on number line'],
])}
${trap('<strong>Rational × Irrational:</strong> If the rational number is <em>non-zero</em>, the product is ALWAYS irrational. If the rational number is $0$, the product is $0$ (rational)! Check carefully whether the question says "non-zero".')}
${key('<strong>Prime facts:</strong> $2$ is the only even prime. $1$ is neither prime nor composite. Primes below $100$: <strong>25</strong> (below $50$: <strong>15</strong>; from $51$ to $100$: <strong>10</strong>). Every prime $>3$ has form $6k \\pm 1$ (converse is not always true, e.g. $25$).')}

<h3 data-sec="Divisibility Rules">2. Divisibility Rules (85% of PYQs)</h3>
${C('For any composite divisor $D = a \\times b$ with $\\gcd(a,b)=1$, a number is divisible by $D$ iff it is divisible by both $a$ and $b$. Always factor into <strong>coprime</strong> parts first!')}

${T(['Divisor', 'Fast Rule / Test', 'Example / Note'], [
  ['$2, 4, 8, 16$', 'Last $1, 2, 3, 4$ digits divisible by $2, 4, 8, 16$', 'For $8$: if hundreds digit is even, check last 2 digits'],
  ['$5, 25, 125$', 'Last $1, 2, 3$ digits divisible by $5, 25, 125$', 'Ends in $0/5$; $00,25,50,75$; $000,125,\\dots$'],
  ['$3, 9$', 'Sum of digits divisible by $3$ or $9$', 'Remainder mod $9$ = digital sum mod $9$'],
  ['$11$', '$|\\text{Sum(odd pos)} - \\text{Sum(even pos)}| = 0$ or $11k$', 'Alternating sum mod $11$ gives remainder'],
  ['$7, 11, 13$', 'Split in 3-digit blocks from right; alternating sum', '$1001 = 7 \\times 11 \\times 13$ (repeats $abcabc$)'],
  ['$37$', 'Split in 3-digit blocks; sum divisible by $37$', '$111 = 3 \\times 37$; $aaa$ always divisible by $37$'],
  ['$72$', 'Divisible by <strong>8 and 9</strong>', 'Most frequent SSC CGL composite divisor'],
  ['$88$', 'Divisible by <strong>8 and 11</strong>', 'Find last digit from $8$, then solve $x$ from $11$'],
  ['$99$', 'Divisible by <strong>9 and 11</strong>', 'Or sum of 2-digit blocks from right divisible by $99$'],
])}

${bento(
  span(6, F('3-Digit Repeater Rule', '$abcabc = abc \\times 1001$', 'Always divisible by $7, 11, 13$')),
  span(6, F('2-Digit Repeater Rule', '$abab = ab \\times 101$', 'Always divisible by $101$ (prime)'))
)}
${trap('Never split $72$ into $6 \\times 12$ or $88$ into $4 \\times 22$ — those pairs are NOT coprime! Always use coprime pairs: $72 = 8 \\times 9$, $88 = 8 \\times 11$, $90 = 9 \\times 10$, $99 = 9 \\times 11$, $56 = 7 \\times 8$, $132 = 3 \\times 4 \\times 11$.')}

<h3 data-sec="Remainders & Theorems">3. Remainders &amp; Modular Theorems</h3>
${C('Use negative remainders to shrink big numbers immediately: e.g. $17 \\equiv -1 \\pmod{18}$. If the final result is negative, add the divisor once to make it non-negative.')}

${bento(
  span(6, F('Fermat’s Little Theorem', '$a^{p-1} \\equiv 1 \\pmod{p}$', 'For prime $p$ and $\\gcd(a,p)=1$')),
  span(6, F('Euler’s Totient Theorem', '$a^{\\phi(n)} \\equiv 1 \\pmod{n}$', '$\\gcd(a,n)=1$; $\\phi(n)=n\\prod(1-1/p)$'))
)}
${bento(
  span(6, F('Algebraic Divisibility ($a^n + b^n$)', 'Divisible by $(a+b)$ when $n$ is <strong>odd</strong>', 'Never by $(a-b)$ for odd $n$')),
  span(6, F('Algebraic Divisibility ($a^n - b^n$)', 'Divisible by $(a-b)$ for all $n$; by $(a+b)$ for <strong>even</strong> $n$', 'High-yield SSC identity'))
)}
${key('<strong>Division algorithm:</strong> $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$ with $0 \\le R < D$. When $a^n + b^n + c^n$ appears with $a+b+c=0$, remember $a^3+b^3+c^3 = 3abc$.')}

<h3 data-sec="Factors, Divisors & Primes">4. Factors, Divisors &amp; Primes</h3>
${C('Write the prime factorisation of any natural number $N$ as $N = p_1^{a} \\cdot p_2^{b} \\cdot p_3^{c}$. All factor formulas come directly from the exponents.')}

<svg id="ns-fac-svg" viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:8px auto">
  <rect x="10" y="10" width="190" height="76" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="105" y="34" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="12" font-weight="700">N = 2³ × 3² × 5¹ = 360</text>
  <text x="105" y="54" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10">Exponents: a = 3, b = 2, c = 1</text>
  <text x="105" y="71" text-anchor="middle" fill="#0369a1" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Add 1 to each exponent</text>
  <line x1="200" y1="48" x2="232" y2="48" stroke="#475569" stroke-width="1.5"/>
  <polygon points="232,44 240,48 232,52" fill="#475569"/>
  <rect x="244" y="10" width="195" height="76" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="341" y="32" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Total Factors = 4×3×2 = 24</text>
  <text x="341" y="52" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Odd = (2+1)(1+1) = 6</text>
  <text x="341" y="70" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Even = 24 − 6 = 18</text>
  <line x1="439" y1="48" x2="471" y2="48" stroke="#475569" stroke-width="1.5"/>
  <polygon points="471,44 479,48 471,52" fill="#475569"/>
  <rect x="483" y="10" width="187" height="76" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="576" y="32" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Special Counts</text>
  <text x="576" y="52" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="10">Exact 3 divisors ⇒ N = p²</text>
  <text x="576" y="70" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="10">Odd # of divisors ⇒ Square</text>
</svg>

${T(['Property', 'Formula for $N = p_1^a p_2^b p_3^c$'], [
  ['Total number of divisors $d(N)$', '$(a+1)(b+1)(c+1)$'],
  ['Number of odd divisors', 'Drop the $2^a$ term: $(b+1)(c+1)$'],
  ['Number of even divisors', '$a(b+1)(c+1) = \\text{Total} - \\text{Odd}$'],
  ['Sum of all divisors $\\sigma(N)$', '$\\dfrac{p_1^{a+1}-1}{p_1-1}\\cdot\\dfrac{p_2^{b+1}-1}{p_2-1}\\cdot\\dfrac{p_3^{c+1}-1}{p_3-1}$'],
  ['Product of all divisors', '$N^{d(N)/2}$'],
  ['Trailing zeros in $n!$', '$\\lfloor n/5\\rfloor + \\lfloor n/25\\rfloor + \\lfloor n/125\\rfloor + \\dots$'],
])}
${key('<strong>SSC 2026 Tier-2 rule:</strong> A number has <em>exact 3 divisors</em> iff it is the <strong>square of a prime</strong> ($p^2$). Between $1$ and $100$: $2^2=4,\\ 3^2=9,\\ 5^2=25,\\ 7^2=49$ — exactly <strong>4</strong> integers.')}

<h3 data-sec="Unit Digit & Digit Problems">5. Unit Digit &amp; Digit Problems</h3>
${C('To find the unit digit of $a^n$, only the unit digit of $a$ matters, and powers repeat in cycles of $1$, $2$, or $4$.')}

<svg id="ns-cyc-svg" viewBox="0 0 680 90" xmlns="http://www.w3.org/2000/svg" width="100%" style="max-width:680px;display:block;margin:8px auto">
  <rect x="10" y="10" width="205" height="70" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="112" y="34" text-anchor="middle" fill="#15803d" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Cycle 1: {0, 1, 5, 6}</text>
  <text x="112" y="56" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">Unit digit NEVER changes</text>
  <text x="112" y="71" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">e.g. 6ⁿ → 6, 5ⁿ → 5</text>
  <rect x="237" y="10" width="205" height="70" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="339" y="34" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Cycle 2: {4, 9}</text>
  <text x="339" y="56" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">4: odd→4, even→6</text>
  <text x="339" y="71" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="10">9: odd→9, even→1</text>
  <rect x="464" y="10" width="206" height="70" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="567" y="34" text-anchor="middle" fill="#0369a1" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Cycle 4: {2, 3, 7, 8}</text>
  <text x="567" y="56" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">Replace n by (n mod 4)</text>
  <text x="567" y="71" text-anchor="middle" fill="#0c4a6e" font-family="system-ui,sans-serif" font-size="10">If n mod 4 = 0, use power 4</text>
</svg>

${bento(
  span(6, F('2-Digit Reversal Difference', '$(10a+b)-(10b+a) = 9(a-b)$', 'Always divisible by $9$')),
  span(6, F('2-Digit Reversal Sum', '$(10a+b)+(10b+a) = 11(a+b)$', 'Always divisible by $11$'))
)}
${trap('For Cycle 4 digits ($2,3,7,8$), when the exponent is divisible by $4$ (e.g. $2^{40}$), do NOT raise to power $0$ — raise to power <strong>4</strong>! So $2^{40} \\to 2^4 = 16 \\to 6$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Exact 3 Divisors (SSC CGL Tier-2 2026)',
  'How many integers in the set $\\{1, 2, 3, \\dots, 100\\}$ have exact 3 divisors?',
  'An integer has exact 3 divisors iff it is of the form $p^2$ where $p$ is prime. Here $p^2 \\le 100 \\implies p \\le 10$. The primes $\\le 10$ are $2, 3, 5, 7$, giving $4, 9, 25, 49$. Answer: <strong>4</strong>.'
)}
${ex(
  '2. Divisibility by 72 (High-Frequency Archetype)',
  'If the 8-digit number $457x892y$ is divisible by $72$, find the value of $(x + y)$.',
  '$72 = 8 \\times 9$ (coprime). By $8$: $92y$ is divisible by $8$. Since $920 = 8 \\times 115$, $y$ can be $0$ or $8$. If $y = 0$: digit sum $= 4+5+7+x+8+9+2+0 = 35+x \\equiv 0 \\pmod{9} \\implies x = 1$, so $x+y = 1$. If $y = 8$: $35+8+x = 43+x \\equiv 0 \\pmod{9} \\implies x = 2$, so $x+y = 10$. (Pick the value matching the question’s constraint, e.g. largest $y \\implies 10$.)'
)}
${ex(
  '3. Algebraic Remainder (SSC CGL Tier-1 2025)',
  'Evaluate $27^3 + 10^3 - 29^3 + 246$.',
  'Rewrite as $27^3 + 10^3 + (-29)^3$. Wait: $27+10-29 = 8 \\ne 0$. Compute directly via unit digits and mod $9$, or group: $27^3 - 29^3 = (27-29)(27^2 + 27\\cdot29 + 29^2) = -2(729 + 783 + 841) = -2(2353) = -4706$. Adding $10^3 + 246 = 1246$ gives $-4706 + 1246 = \\mathbf{-3460}$. (Fast check: last digit $3 + 0 - 9 + 6 = 0$.)'
)}
${ex(
  '4. Remainder via Negative Residue',
  'Find the remainder when $17^{200}$ is divided by $18$.',
  '$17 \\equiv -1 \\pmod{18}$. Therefore $17^{200} \\equiv (-1)^{200} = 1 \\pmod{18}$. Remainder is <strong>1</strong>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Check whether $0$ is included in the stated number set ($\\mathbb{W}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ yes; $\\mathbb{N}$ no).',
  'For composite divisibility ($72, 88, 99, 56$), ALWAYS split into <strong>coprime</strong> factors.',
  'Use the last-digit condition ($8$ or $5$) FIRST before applying the digit-sum condition ($9$ or $11$).',
  'Exact 3 divisors = $p^2$ ($4, 9, 25, 49, 121, 169,\\dots$). Odd number of divisors = perfect square.',
  'Unit digit of $a^n$: if $n$ is divisible by $4$ and $a \\in \\{2,3,7,8\\}$, use exponent $4$ (not $0$).',
  'If a remainder comes out negative, add the divisor $D$ to bring it into $[0, D-1]$.',
])}
{{CTA}}`
