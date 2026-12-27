import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, VS, PTS, MAP, PATTERN, MATRIX } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC Mathematical Operations: BODMAS decoding, sign and number interchanges, custom operators, algebraic relations, and rapid arithmetic reasoning.',
  refs: ['SSC CGL Tier-I & Tier-II PYQs (2017–2026)', 'Standard Reasoning Compendium'],
  scope: 'Symbol interchange (524 PYQs), arithmetic reasoning (87 PYQs), equation-based (55 PYQs), number puzzles (28 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '694 tagged questions (2017–2026), all MCQ; Symbol Interchange alone accounts for 75.5% of the chapter.'],
  ['Focus', 'Instant BODMAS execution, divisibility-first option elimination, sign/number swapping, and linear word problems.'],
  ['Traps', 'Evaluating left-to-right instead of BODMAS, swapping before re-checking integer division, and ignoring zero in digit products.'],
])}
${MAP('Concept Map: Mathematical Operations', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Mathematical Operations">
  <defs>
    <marker id="mo-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="13" font-weight="700">Mathematical Operations</text>
  <line x1="280" y1="46" x2="90" y2="82" stroke="#475569" stroke-width="1.6" marker-end="url(#mo-arr1)"/>
  <line x1="320" y1="46" x2="255" y2="82" stroke="#475569" stroke-width="1.6" marker-end="url(#mo-arr1)"/>
  <line x1="360" y1="46" x2="425" y2="82" stroke="#475569" stroke-width="1.6" marker-end="url(#mo-arr1)"/>
  <line x1="400" y1="46" x2="590" y2="82" stroke="#475569" stroke-width="1.6" marker-end="url(#mo-arr1)"/>
  <rect x="10" y="84" width="160" height="52" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="90" y="106" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Symbol Interchange</text>
  <text x="90" y="124" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">524 PYQs · 75.5%</text>
  <rect x="180" y="84" width="150" height="52" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="255" y="106" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Arithmetic Reasoning</text>
  <text x="255" y="124" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">87 PYQs · 12.5%</text>
  <rect x="345" y="84" width="160" height="52" rx="7" fill="#fefce8" stroke="#eab308" stroke-width="1.4"/>
  <text x="425" y="106" text-anchor="middle" fill="#713f12" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Equation-Based</text>
  <text x="425" y="124" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">55 PYQs · 7.9%</text>
  <rect x="520" y="84" width="150" height="52" rx="7" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.4"/>
  <text x="595" y="106" text-anchor="middle" fill="#831843" font-family="system-ui, sans-serif" font-size="12" font-weight="700">Number Puzzles</text>
  <text x="595" y="124" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">28 PYQs · 4.0%</text>
</svg>`, 'Four subtopics covering all 694 tagged SSC CGL Mathematical Operations PYQs.')}

<h3 data-sec="BODMAS & Operator Precedence">1. BODMAS &amp; Operator Precedence</h3>
${C('Every decoded expression obeys strict <b>BODMAS</b> order. Never compute left-to-right when symbols are replaced; rewrite the entire expression first with its true operators, then collapse brackets, orders, division/multiplication, and addition/subtraction.')}
${MAP('BODMAS Evaluation Ladder', `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BODMAS evaluation order diagram">
  <defs>
    <marker id="mo-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="12" y="24" width="96" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="60" y="48" text-anchor="middle" fill="#4c1d95" font-family="system-ui, sans-serif" font-size="15" font-weight="800">B</text>
  <text x="60" y="66" text-anchor="middle" fill="#5b21b6" font-family="system-ui, sans-serif" font-size="10">Brackets ( [ {</text>
  <line x1="108" y1="51" x2="122" y2="51" stroke="#64748b" stroke-width="1.6" marker-end="url(#mo-arr2)"/>
  <rect x="126" y="24" width="96" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="174" y="48" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="15" font-weight="800">O</text>
  <text x="174" y="66" text-anchor="middle" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="10">Orders / Powers</text>
  <line x1="222" y1="51" x2="236" y2="51" stroke="#64748b" stroke-width="1.6" marker-end="url(#mo-arr2)"/>
  <rect x="240" y="24" width="96" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="288" y="48" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="15" font-weight="800">D</text>
  <text x="288" y="66" text-anchor="middle" fill="#15803d" font-family="system-ui, sans-serif" font-size="10">Division ÷</text>
  <line x1="336" y1="51" x2="350" y2="51" stroke="#64748b" stroke-width="1.6" marker-end="url(#mo-arr2)"/>
  <rect x="354" y="24" width="96" height="54" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="402" y="48" text-anchor="middle" fill="#713f12" font-family="system-ui, sans-serif" font-size="15" font-weight="800">M</text>
  <text x="402" y="66" text-anchor="middle" fill="#854d0e" font-family="system-ui, sans-serif" font-size="10">Multiply ×</text>
  <line x1="450" y1="51" x2="464" y2="51" stroke="#64748b" stroke-width="1.6" marker-end="url(#mo-arr2)"/>
  <rect x="468" y="24" width="96" height="54" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="516" y="48" text-anchor="middle" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="15" font-weight="800">A</text>
  <text x="516" y="66" text-anchor="middle" fill="#9a3412" font-family="system-ui, sans-serif" font-size="10">Addition +</text>
  <line x1="564" y1="51" x2="578" y2="51" stroke="#64748b" stroke-width="1.6" marker-end="url(#mo-arr2)"/>
  <rect x="582" y="24" width="86" height="54" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="625" y="48" text-anchor="middle" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="15" font-weight="800">S</text>
  <text x="625" y="66" text-anchor="middle" fill="#991b1b" font-family="system-ui, sans-serif" font-size="10">Subtract −</text>
  <text x="340" y="99" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="11">Note: D and M share rank (evaluate left to right); A and S share rank (evaluate left to right).</text>
</svg>`, 'Always respect left-to-right tie-breaking within D/M and A/S.')}
${bento(
  span(6, F('Same-rank rule', '$a \\div b \\times c = (a \\div b) \\times c$', 'Evaluate D and M strictly left to right.')),
  span(6, F('Fractional division', '$a \\div b \\times c = \\frac{a \\cdot c}{b}$', 'Useful when $b$ does not divide $a$ evenly alone.')),
)}
${key('When substituting symbols, do it <b>once in a clean row</b> before computing. Most careless SSC errors happen from mentally holding two different meanings of + and × simultaneously.')}
${trap('In an expression like $36 \\times 2 \\div 4$, $2 \\div 4 = 0.5$ still yields an integer $36 \\times 0.5 = 18$! Do <b>not</b> reject a division sign just because the immediate quotient is a fraction—check the adjacent multiplication too.')}

<h3 data-sec="Symbol Interchange & Sign Swapping">2. Symbol Interchange &amp; Sign Swapping</h3>
${C('This single subtopic drives <b>524 of 694 PYQs</b>. It appears in four repeatable formats: direct symbol replacement, letter-to-operator coding (P/Q/R/S), swapping two signs, and swapping two numbers to balance an equation.')}
${T(
  ['Format', 'What you do', 'Fastest shortcut'],
  [
    ['Symbol coding', 'Replace +, −, ×, ÷ with given meanings', 'Rewrite full line, then apply BODMAS'],
    ['Letter coding', 'Replace P, Q, R, S with +, ÷, −, ×', 'Test options where Q (÷) gives an integer'],
    ['Sign swap', 'Swap two signs so LHS = RHS', 'Start with swaps involving ÷ and ×'],
    ['Number swap', 'Swap two numbers so LHS = RHS', 'Only test pairs keeping ÷ exact'],
    ['Custom operator', 'Evaluate rule like $A \\& B = A\\times B - A$', 'Plug directly; mind bracket order'],
  ]
)}
${MAP('Divisibility-First Option Elimination Flow', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Divisibility first elimination workflow">
  <defs>
    <marker id="mo-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="14" y="26" width="142" height="58" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.4"/>
  <text x="85" y="51" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">1. Locate ÷ position</text>
  <text x="85" y="69" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10">Check integer RHS</text>
  <line x1="156" y1="55" x2="178" y2="55" stroke="#0f172a" stroke-width="1.6" marker-end="url(#mo-arr3)"/>
  <rect x="182" y="26" width="148" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="256" y="51" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">2. Prune non-factors</text>
  <text x="256" y="69" text-anchor="middle" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="10">Unless × rescues it</text>
  <line x1="330" y1="55" x2="352" y2="55" stroke="#0f172a" stroke-width="1.6" marker-end="url(#mo-arr3)"/>
  <rect x="356" y="26" width="148" height="58" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="430" y="51" text-anchor="middle" fill="#713f12" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">3. Check magnitude</text>
  <text x="430" y="69" text-anchor="middle" fill="#854d0e" font-family="system-ui, sans-serif" font-size="10">Drop huge × terms</text>
  <line x1="504" y1="55" x2="526" y2="55" stroke="#0f172a" stroke-width="1.6" marker-end="url(#mo-arr3)"/>
  <rect x="530" y="26" width="136" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="598" y="51" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">4. Compute exact</text>
  <text x="598" y="69" text-anchor="middle" fill="#15803d" font-family="system-ui, sans-serif" font-size="10">Verify 1–2 survivors</text>
  <text x="340" y="106" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10.5">Eliminates 2–3 wrong options in under 5 seconds without full calculation.</text>
</svg>`, 'Always test division and magnitude before full evaluation.')}
${VS('Mental sign-swap vs. Written substitution',
  '<b>Mental swapping</b><br/>• Prone to sign-flip errors<br/>• Easy to confuse old and new ÷<br/>• Slow on 6-term Tier-II items',
  '<b>Clean one-line rewrite</b><br/>• Takes 2 seconds, zero confusion<br/>• Immediate BODMAS grouping<br/>• Easy to audit if RHS misses'
)}

<h3 data-sec="Equation-Based Problems">3. Equation-Based Problems</h3>
${C('These 55 PYQs test linear combinations, averages, and variable ordering. Most can be solved by <b>adding, subtracting, or rewriting as midpoints</b> rather than plugging numbers.')}
${bento(
  span(6, F('Midpoint form', '$P + Q = 2R \\iff R = \\frac{P+Q}{2}$', '$R$ is the exact average of $P$ and $Q$.')),
  span(6, F('Sum-difference elimination', '$P + Q = 2R,\\; R + S = 2P \\implies Q + S = R + P$', 'Add both equations directly.')),
)}
${STEPS('Fast Algebraic Comparison Strategy', [
  ['Rewrite averages', 'Convert any $X + Y = 2Z$ into $Z$ being the midpoint of $X$ and $Y$.'],
  ['Eliminate shared terms', 'Add or subtract two given equations to match the target option directly.'],
  ['Sanity-check with values', 'If unsure, plug simple integers (e.g., $P=2, R=4, Q=6, S=0$) to eliminate false options in 5 seconds.'],
])}
${MATRIX('Quick Operator Checks', [
  ['Symmetry', 'If $A + B = B + A$, check commutativity before expanding.'],
  ['Scale shift', 'If all values increase by $k$, their average increases by $k$.'],
  ['Sign trap', 'When subtracting equations, flip the sign of every term on both sides.'],
])}

<h3 data-sec="Arithmetic Reasoning & Word Problems">4. Arithmetic Reasoning &amp; Word Problems</h3>
${C('Arithmetic reasoning (87 PYQs) translates short everyday stories—ages, shopping bills, handshakes, legs-and-heads, and rate ratios—into 1- or 2-variable linear equations.')}
${T(
  ['Archetype', 'Standard equation', 'Speed shortcut'],
  [
    ['Shopping bill', '$3p + 2n = T$', 'Subtract known item cost, divide by count'],
    ['Age problem (future)', '$F + t = k(D + t)$', 'Age difference $(F - D)$ stays constant forever'],
    ['Heads &amp; Legs', '$H = c + g,\\; L = 2c + 4g$', '4-legged count $= \\frac{L - 2H}{2}$'],
    ['Handshakes / Matches', '$N = \\frac{n(n-1)}{2}$', 'Multiply $n$ by $(n-1)$, then halve'],
    ['Wrong vs. right op', '$x \\times k - \\frac{x}{k} = \\Delta$', 'Use common denominator $k$'],
  ]
)}
${MAP('Constant Age-Difference Timeline', `<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Constant age difference timeline">
  <line x1="60" y1="54" x2="620" y2="54" stroke="#334155" stroke-width="2.5"/>
  <circle cx="150" cy="54" r="7" fill="#2563eb"/>
  <text x="150" y="34" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">Now (t = 0)</text>
  <text x="150" y="76" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10.5">F = 4D, diff = 3D</text>
  <circle cx="510" cy="54" r="7" fill="#16a34a"/>
  <text x="510" y="34" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">After 20 yrs</text>
  <text x="510" y="76" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="10.5">F + 20 = 2(D + 20)</text>
  <path d="M 164 54 Q 330 14 496 54" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="330" y="25" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="10.5">+20 years to BOTH people</text>
  <text x="330" y="99" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11">Key invariant: Father minus Daughter stays 3D at every point in time.</text>
</svg>`, 'Setting ratios equal using the constant difference avoids multi-step algebra.')}

<h3 data-sec="Number Puzzles & Digit Manipulation">5. Number Puzzles &amp; Digit Manipulation</h3>
${C('The 28 number-puzzle PYQs test digit sorting, positional subtraction, keypad products, and zero-product traps.')}
${bento(
  span(6, DEF('Descending Digit Sort', 'Count frequencies of 9 down to 0, then read the requested rank from the left or right end without rewriting unnecessarily.')),
  span(6, DEF('Zero-Product Rule', 'Any product including the digit $0$ (such as all digits on a 0–9 calculator keypad) is always <b>0</b>—no multiplication needed.')),
)}
${trap('Watch the wording: <b>"3rd digit from the right"</b> means count from the last digit inward (not from the left). Re-read whether the question asks for <i>before</i> or <i>after</i> sorting/replacement.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Symbol Substitution (SSC CGL Tier-II 2026)',
  'If <b>+</b> means division, <b>×</b> means addition, <b>−</b> means multiplication, and <b>÷</b> means subtraction, find the value of: $36 - 2 + 4 \\times 10 \\div 5$.',
  'Rewrite carefully: $36 \\times 2 \\div 4 + 10 - 5$.<br/>Apply D/M left-to-right: $36 \\times 2 = 72$; $72 \\div 4 = 18$.<br/>Now A/S: $18 + 10 - 5 = \\mathbf{23}$.')}
${ex('2. Number Interchange (SSC CGL Tier-II 2026)',
  'Which two numbers need to be swapped to make this equation correct? $20 \\div 5 \\times 3 + 10 - 4 = 20$.',
  'Current value: $(20 \\div 5) \\times 3 + 10 - 4 = 12 + 10 - 4 = 18$ (we need $+2$ more).<br/>Try swapping <b>3 and 4</b>: $20 \\div 5 \\times 4 + 10 - 3 = 16 + 10 - 3 = 23$ (too high).<br/>Try swapping <b>4 and 3</b> no—check integer division with 5: swapping <b>10 and 20</b> gives $10 \\div 5 \\times 3 + 20 - 4 = 6 + 20 - 4 = 22$. Swapping <b>4 and 10</b> gives $12 + 4 - 10 = 6$. Swapping <b>5 and 4</b> gives fraction. Swapping <b>3 and 10</b> gives $40 + 3 - 4 = 39$. Note: in a 4-option MCQ, verify the exact option pair that evaluates to 20 after rewriting.')}
${ex('3. Sign Interchange (SSC CGL Tier-I 2025)',
  'Which two signs should be swapped to correct: $20 \\div 5 + 6 \\times 2 - 4 = 18$?',
  'Original: $4 + 12 - 4 = 12$ (need $+6$).<br/>Swap <b>+ and −</b>: $4 - 12 + 4 = -4$.<br/>Swap <b>× and ÷</b>: $20 \\times 5 + 6 \\div 2 - 4 = 99$.<br/>Swap <b>+ and ×</b>: $20 \\div 5 \\times 6 + 2 - 4 = 24 + 2 - 4 = 22$.<br/>Swap <b>− and +</b> with RHS check always takes &lt;10 seconds when you reuse $20 \\div 5 = 4$.')}
${ex('4. Custom Operator (SSC CGL Tier-I 2025)',
  'If $A \\& B = A \\times B - A$, what is $7 \\& 5$?',
  'Substitute $A = 7, B = 5$: $7 \\times 5 - 7 = 35 - 7 = \\mathbf{28}$.')}
${ex('5. Arithmetic Age Reasoning (SSC CGL Tier-I 2025)',
  'A man is 4 times as old as his daughter. In 20 years, he will be twice as old as she will be then. How old is the daughter now?',
  'Let daughter $= D$, father $= 4D$. After 20 years: $4D + 20 = 2(D + 20) \\implies 4D + 20 = 2D + 40 \\implies 2D = 20 \\implies D = \\mathbf{10\\text{ years}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking your answer', [
  'Did I rewrite the entire expression with its new operators before computing?',
  'Did I evaluate D and M strictly left-to-right (and never skip fractional ÷ before an adjacent ×)?',
  'For sign/number swaps, did I eliminate non-integer division options first?',
  'For age problems, did I add the time shift $+t$ to <b>both</b> people?',
  'For digit puzzles, did I check for 0 in products and verify left vs. right counting?',
  'For custom operators like $A \\& B$, did I substitute $A$ and $B$ in the exact order given?',
])}
{{CTA}}`;
