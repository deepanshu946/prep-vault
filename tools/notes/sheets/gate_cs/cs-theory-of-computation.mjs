// GATE CS: Theory of Computation (Regular Languages, CFLs, Turing Machines, Undecidability)
// Build and lint: node tools/notes/build_sheet.mjs cs/theory-of-computation --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-theory-of-computation.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS revision guide for Theory of Computation (128 PYQs, 2010–2026): finite automata (DFA, NFA, ε-NFA), regular expressions and Arden’s theorem, Myhill-Nerode theorem and DFA minimization, regular pumping lemma, context-free grammars (ambiguity, simplification, CNF/GNF), pushdown automata (DPDA vs NPDA), Turing machines, the Chomsky hierarchy, closure and decidability matrices, Rice’s theorem, and undecidability reductions.',
  refs: ['GATE CS Official Syllabus', 'Hopcroft, Motwani & Ullman · Automata Theory', 'Sipser · Introduction to the Theory of Computation'],
  scope: 'regular languages & automata · context-free languages · Turing machines · undecidability.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (128 PYQs · 2010–2026)'],
  ['PYQ Split', 'Reg 49% · CFL 36% · TM 11% · Undec 4%'],
  ['Format', '90 MCQ · 20 NAT · 18 MSQ'],
  ['Focus', 'Closure · Decidability · Min DFA'],
])}
${MAP('Big-Picture Concept Map: Automata & Computability', G.conceptMap, 'Each class adds computational power: finite memory (DFA) → LIFO stack (PDA) → bounded tape (LBA) → unbounded tape (TM).')}

${h3(1, 'Regular Languages & Finite Automata')}
${C(r`<p>A <b>regular language</b> is recognized by a finite automaton with a finite set of states and no auxiliary memory. Every DFA, NFA, and ε-NFA has identical expressive power—they all accept the exact same class of regular languages.</p>`)}
${bento(
  span(6, F('Deterministic Finite Automaton (DFA)', r`$M = (Q,\Sigma,\delta,q_0,F),\quad \delta: Q\times\Sigma \to Q$`, r`exactly one transition per $(q,a)$; no $\varepsilon$-moves`)),
  span(6, F('Non-deterministic FA (NFA)', r`$\delta: Q\times\Sigma \to 2^Q,\quad \delta_{\varepsilon}: Q\times(\Sigma\cup\{\varepsilon\}) \to 2^Q$`, r`accepts if at least one path ends in $F$`)),
  span(6, F('Subset Construction Upper Bound', r`$|Q_{\text{DFA}}| \le 2^{|Q_{\text{NFA}}|}$`, r`tight worst case: $n$-th symbol from end is $1$`)),
  span(6, F('Product Automaton Bound', r`$|Q_{L_1 \cup L_2}|,\ |Q_{L_1 \cap L_2}| \le |Q_1|\cdot|Q_2|$`, r`accept $F_1\times Q_2 \cup Q_1\times F_2$ (union) or $F_1\times F_2$ (inter.)`)),
)}
${MAP('Example DFA: Binary Strings with an Even Number of 1s', G.dfaEvenOnes, 'State q₀ is both the start state and accepting state (double circle). Reading 1 flips parity; reading 0 preserves parity.')}
${box('key', 'Key Idea — Reading Parity & Modulo DFAs', r`<p>To track a property mod $n$ (such as number of $1$s mod $2$, or binary value mod $k$), each state represents one reachable remainder $r\in\{0,\dots,n-1\}$. Transitions simply update $r \mapsto \delta(r, a)$.</p>`)}
${grid(2,
  VS(
    { title: 'DFA', items: ['Deterministic, unique next state per $(q,a)$.', 'Easiest for complement (swap $F$ and $Q\\setminus F$) and product constructions.'] },
    { title: 'NFA / ε-NFA', items: ['May have 0, 1, or many transitions; easier from regex (Thompson).', '<b>Cannot</b> complement by swapping $F$ and $Q\\setminus F$!'] }
  ),
  box('key', 'Key Idea — Mealy vs Moore Machines', r`<p>Both are transducers with output. A <b>Moore</b> machine outputs on <i>states</i> ($n$ states $\Rightarrow$ output length $|w|+1$). A <b>Mealy</b> machine outputs on <i>transitions</i> ($|w|$ symbols). Conversion: Moore $\to$ Mealy keeps state count; Mealy $\to$ Moore can multiply states up to $|Q|\cdot|\Delta|$.</p>`),
)}

${h3(2, 'Regular Expressions, Arden’s Theorem & Minimization')}
${C(r`<p>Regular expressions (REs) describe regular languages algebraically using union ($+$), concatenation ($\cdot$), and Kleene star ($*$). The equivalence chain is: <b>RE $\iff$ ε-NFA $\iff$ NFA $\iff$ DFA $\iff$ Right-Linear / Left-Linear Grammar</b>.</p>`)}
${bento(
  span(6, F('Arden’s Theorem (Unique Solution)', r`$R = Q + RP \implies R = QP^* \quad (\varepsilon \notin P)$`, r`for left form $R = Q + PR \implies R = P^*Q$`)),
  span(6, F('Kleene Star Identities', r`$\emptyset^* = \{\varepsilon\},\quad \varepsilon^* = \varepsilon,\quad (R^*)^* = R^*$`, r`$R^+ = RR^* = R^*R$; $R^* = \varepsilon + R^+$`)),
  span(6, F('Sum & Absorption Identities', r`$R + \emptyset = R,\quad R + R = R,\quad \varepsilon + RR^* = R^*$`, r`$(a^*b^*)^* = (a+b)^* = (a^*+b^*)^*$`)),
  span(6, F('Myhill-Nerode Theorem', r`$x \equiv_L y \iff \forall z\in\Sigma^*,\ (xz\in L \Leftrightarrow yz\in L)$`, r`min DFA states = index (number of eq. classes) of $\equiv_L$`)),
)}
${MAP('Regex to Minimal DFA Pipeline', G.nfaToDfaPipeline, 'Always eliminate unreachable states before running table-filling or Hopcroft partition refinement.')}
${grid(2,
  STEPS('DFA Minimization (Partition Refinement)', [
    r`Remove all states unreachable from start state $q_0$.`,
    r`Initial partition $\Pi_0 = \{F,\ Q\setminus F\}$ (non-empty sets).`,
    r`Split any block $B$ if two states $p,q\in B$ transition to different blocks on some $a\in\Sigma$.`,
    r`Repeat until $\Pi_{k+1} = \Pi_k$; each block becomes one state in the unique minimal DFA.`,
  ]),
  box('trap', 'Trap — Non-Minimal & Complement Mistakes', r`<p>1. To find <b>min DFA for $\overline{L}$</b>, swap $F \leftrightarrow Q\setminus F$ in the <i>minimal</i> DFA of $L$: same state count!<br>2. For a finite language of max length $k$, min DFA needs at most $k+2$ states (including dead state) if counting exact length.<br>3. Modulo-$n$ counting languages need at most $n$ states (often fewer if a multiplier/generator skips residues).</p>`),
)}

${h3(3, 'Pumping Lemma & Non-Regular Languages')}
${C(r`<p>The <b>Pumping Lemma for Regular Languages</b> is a <i>necessary</i> condition for regularity—it is used exclusively to <b>prove a language is NOT regular</b>, never to prove a language is regular.</p>`)}
${bento(
  span(12, F('Pumping Lemma (Regular Languages)', r`$\exists p\ge 1:\ \forall w\in L,\ |w|\ge p \implies w = xyz\text{ with } |xy|\le p,\ |y|\ge 1,\ \forall i\ge 0\ xy^iz\in L$`, r`adversary picks $p$; you pick $w$; adversary splits $xyz$; you pick $i$ to break membership`)),
)}
${grid(2,
  DEF('Classic Non-Regular Benchmarks', r`<b>Non-regular</b>: $\{a^nb^n\}$, $\{a^pb^p\}$, $\{ww^R\}$, $\{ww\}$, $\{a^{n^2}\}$, $\{a^p : p\text{ prime}\}$, balanced parentheses.<br><b>Regular despite looking infinite</b>: $\{a^ib^j : i,j\ge 0\}$, $\{a^nb^m : n+m\text{ even}\}$, strings with equal count of substrings $01$ and $10$!`),
  box('key', 'Key Idea — Equal Substrings 01 and 10', r`<p>Over $\{0,1\}^*$, the number of occurrences of <code>01</code> equals <code>10</code> if and only if the string starts and ends with the same symbol (or $|w|\le 1$). Thus it is <b>regular</b> (needs only 4–5 DFA states)!</p>`),
)}

${h3(4, 'Context-Free Languages & Grammars (CFG)')}
${C(r`<p>A <b>Context-Free Grammar</b> $G = (V, T, P, S)$ has productions of the form $A \to \alpha$ where $A \in V$ and $\alpha \in (V\cup T)^*$. CFLs strictly contain regular languages and model nested/recursive syntax (balanced brackets, arithmetic expressions, palindromes).</p>`)}
${bento(
  span(6, F('Chomsky Normal Form (CNF)', r`$A \to BC \quad \text{or} \quad A \to a \quad (S\to\varepsilon \text{ optional})$`, r`deriving string of length $n$ takes exactly $2n-1$ steps`)),
  span(6, F('Greibach Normal Form (GNF)', r`$A \to a\,\alpha \quad (a\in T,\ \alpha\in V^*)$`, r`deriving string of length $n$ takes exactly $n$ steps`)),
  span(12, F('CYK Membership Algorithm', r`$\text{Time} = O(n^3 \cdot |G|),\quad \text{Space} = O(n^2)$`, r`dynamic programming over CNF grammar; decidable`)),
  span(12, F('Pumping Lemma (CFLs)', r`$w = uvxyz,\quad |vxy|\le p,\ |vy|\ge 1,\ \forall i\ge 0\ uv^ixy^iz\in L$`, r`two coupled substrings $v$ and $y$ pumped simultaneously`)),
)}
${grid(2,
  STEPS('CFG Simplification Order (Do Not Reorder!)', [
    r`<b>Eliminate $\varepsilon$-productions</b> ($A \to \varepsilon$) using nullable variables.`,
    r`<b>Eliminate unit productions</b> ($A \to B$).`,
    r`<b>Eliminate useless symbols</b>: first remove <i>non-generating</i>, then remove <i>unreachable</i>.`,
  ]),
  box('trap', 'Trap — Ambiguity & Inherent Ambiguity', r`<p>A grammar $G$ is <b>ambiguous</b> if some $w\in L(G)$ has $\ge 2$ distinct parse trees (equivalently $\ge 2$ leftmost or $\ge 2$ rightmost derivations). A language is <b>inherently ambiguous</b> if <i>every</i> CFG for it is ambiguous (e.g., $\{a^ib^jc^k : i=j \text{ or } j=k\}$). Ambiguity is <b>undecidable</b> in general.</p>`),
)}

${h3(5, 'Pushdown Automata (PDA) & DCFL')}
${C(r`<p>A <b>Pushdown Automaton</b> extends a finite automaton with an unbounded <b>LIFO stack</b>. Unlike finite automata, <b>NPDA is strictly more powerful than DPDA</b>: $\text{REG} \subsetneq \text{DCFL} \subsetneq \text{CFL}$.</p>`)}
${MAP('Pushdown Automaton (PDA) Architecture', G.pdaArchitecture, 'At each step the finite control reads an input symbol (or ε), peeks/pops top stack symbol X, moves to state p, and pushes string γ.')}
${grid(2,
  VS(
    { title: 'NPDA (All CFLs)', items: ['Accepts all CFLs (including $ww^R$ and $\{a^ib^jc^k : i=j \\text{ or } j=k\}$).', 'Final-state and empty-stack acceptance are <b>equivalent</b>.'] },
    { title: 'DPDA (DCFLs only)', items: ['At most one move per $(q,a,X)$; no $\\varepsilon$/consume conflict.', 'Accepts only <b>DCFLs</b> ($wcw^R, a^nb^n$). Final-state $\\supsetneq$ empty-stack.'] }
  ),
  box('key', 'Key Idea — DCFL Closure & Intersection', r`<p><b>DCFL</b> is closed under <b>complementation</b>, union/intersection with <b>regular</b> languages, inverse homomorphism, and quotient with regular—but <b>NOT</b> closed under union, intersection, concatenation, Kleene star, or reversal!<br><b>CFL</b> is closed under union, concatenation, Kleene star, reversal, homomorphism, and intersection with <b>regular</b>—but <b>NOT</b> under intersection or complementation.</p>`),
)}
${bento(
  span(12, F('Multiple-Stack & Counter Equivalence', r`$1\text{-stack NPDA} = \text{CFL} \quad\subsetneq\quad 2\text{-stack PDA} = \text{TM (RE)} \quad\equiv\quad 1\text{-queue FA} = \text{TM}$`, r`even a 2-counter machine can simulate any Turing Machine`)),
)}

${h3(6, 'Turing Machines & The Chomsky Hierarchy')}
${C(r`<p>A <b>Turing Machine (TM)</b> is a finite control attached to a 2-way infinite read/write tape. By the <b>Church-Turing Thesis</b>, every effectively computable algorithm can be simulated by a standard single-tape deterministic TM.</p>`)}
${MAP('Turing Machine Architecture & Halting Outcomes', G.tmArchitecture, 'A decider (total TM) always halts in Accept or Reject. A recognizer (standard TM) may also loop forever on strings not in L.')}
${T('Equivalent TM Variants (Identical Power = RE)',
  ['Variant', 'Power vs Standard TM', 'Key GATE Fact'],
  [
    ['<b>Multi-tape TM</b> ($k$ tapes)', 'Identical (RE)', 'Time overhead: $O(t(n)^2)$ on 1-tape TM'],
    ['<b>Non-deterministic TM (NTM)</b>', 'Identical (RE)', 'BFS simulation avoids infinite loops'],
    ['<b>Multi-head / Multi-track TM</b>', 'Identical (RE)', 'Does NOT increase computability'],
    ['<b>Half-infinite tape TM</b>', 'Identical (RE)', 'Folds 2-way tape into 2 tracks'],
    ['<b>Linear Bounded Automaton (LBA)</b>', '<b>Strictly weaker</b> (CSL)', 'Tape size bounded by $O(|w|)$'],
  ],
)}
${MAP('The Chomsky Hierarchy (Strict Inclusion Chain)', G.chomskyHierarchy, 'Each level strictly contains the one below it. Beyond Type 0 (RE) lie non-RE languages such as the diagonalization language L_d and the complement of A_TM.')}
${box('key', 'Key Idea — LBA & Linear Tape Bound', r`<p>A <b>Linear Bounded Automaton (LBA)</b> is a non-deterministic TM whose tape head never leaves the input boundaries. It accepts exactly the <b>Context-Sensitive Languages (CSL)</b>, which are <i>closed under complement</i> (Immerman–Szelepcsényi theorem).</p>`)}

${h3(7, 'Closure Properties Matrix (GATE High-Yield)')}
${C(r`<p>Closure questions appear almost every year in GATE CS (MCQ and MSQ). Remember the golden theorem: <b>a language $L$ is Recursive iff both $L$ and $\overline{L}$ are RE</b>.</p>`)}
${MATRIX('Closure Properties Across Language Classes',
  ['Operation', 'Regular', 'DCFL', 'CFL', 'CSL', 'Recursive', 'RE'],
  [
    ['Union ($\\cup$)', 'Yes', 'No', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Intersection ($\\cap$)', 'Yes', 'No', 'No', 'Yes', 'Yes', 'Yes'],
    ['Complement ($\\overline{L}$)', 'Yes', 'Yes', 'No', 'Yes', 'Yes', 'No'],
    ['Concatenation ($\\cdot$)', 'Yes', 'No', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Kleene Star ($*$)', 'Yes', 'No', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Intersection with Regular', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Reversal ($L^R$)', 'Yes', 'No', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Homomorphism ($h$)', 'Yes', 'No', 'Yes', 'No', 'No', 'Yes'],
    ['Inverse Hom. ($h^{-1}$)', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
  ],
)}
${grid(2,
  DEF('Countability & Cardinality', r`The set of all TMs (and all finite descriptions/RE languages) is <b>countably infinite</b> ($\aleph_0$). The set of all languages over a non-empty alphabet $\Sigma$ is <b>uncountable</b> ($2^{\aleph_0}$). Therefore, almost all languages are <b>non-RE</b>.`),
  box('key', 'Key Idea — Subset of Regular/CFL', r`<p>If $L_1$ and $L_2$ are regular, $L_1\cap L_2$ is regular. <b>Caution</b>: if $L_1\cap L_2$ and $L_2$ are regular, $L_1$ need <b>NOT</b> be regular (e.g., $L_1 = \{a^nb^n\}$, $L_2 = a^*$, $L_1\cap L_2 = \{\varepsilon\}$). Every <b>finite</b> language is regular.</p>`),
)}

${h3(8, 'Decidability, Rice’s Theorem & Reductions')}
${C(r`<p>A language $L$ is <b>decidable (recursive)</b> if some TM halts on every input and correctly accepts/rejects. It is <b>semi-decidable (RE)</b> if a TM halts and accepts every $w\in L$, and may reject or loop for $w\notin L$.</p>`)}
${MAP('Decision Tree: Rice’s Theorem & Many-One Reductions', G.reductionFlow, 'To prove L undecidable, show a computable reduction A_TM ≤m L so that deciding L would decide the halting problem.')}
${MATRIX('Decidability Matrix (Emptiness, Finiteness, Membership, Equivalence)',
  ['Problem', 'Regular', 'CFL', 'CSL', 'Recursive', 'RE (TM)'],
  [
    ['Membership ($w\\in L$)', 'Decidable', 'Decidable', 'Decidable', 'Decidable', '<b>Undec. (RE)</b>'],
    ['Emptiness ($L=\\emptyset$)', 'Decidable', 'Decidable', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
    ['Finiteness ($|L|\\lt\\infty$)', 'Decidable', 'Decidable', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
    ['Universality ($L=\\Sigma^*$)', 'Decidable', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
    ['Equivalence ($L_1=L_2$)', 'Decidable', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
    ['Disjointness ($L_1\\cap L_2=\\emptyset$)', 'Decidable', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
    ['Regularity (is $L$ reg?)', 'Trivial', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>', '<b>Undec.</b>'],
  ],
)}
${bento(
  span(5, F('Many-One Reduction Properties', r`$A \le_m B,\ B\text{ dec.} \implies A\text{ dec.}$`, r`contrapositive: $A$ undec. $\implies B$ undec.`)),
  span(7, F('Rice’s Theorem Statement', r`$\text{Non-trivial semantic property of } L(M) \implies \text{UNDEC}$`, r`syntactic properties (e.g., $\le 5$ states) can be decidable`)),
)}
${box('trap', 'Trap — Classic Undecidable Problems', r`<p><b>Post Correspondence Problem (PCP)</b> is undecidable for general alphabets ($|\Sigma|\ge 2$), decidable for unary ($|\Sigma|=1$). For CFGs: <b>$L(G)=\emptyset$</b> and <b>$L(G)$ finite</b> are decidable, while <b>$L(G_1)=L(G_2)$</b>, <b>$L(G)=\Sigma^*$</b>, <b>$L(G)$ regular</b>, and <b>$G$ ambiguous</b> are all <b>undecidable</b>. For <i>DCFLs</i>, equivalence ($L_1=L_2$) IS decidable (Sénizergues’ theorem).</p>`)}

${h3(9, 'Worked examples')}
${ex('Example 1 · Modular Product DFA States [NAT · GATE 2025 Pattern]',
  r`<p>Let $\Sigma=\{1,2,3,4\}$ and $L=\{x\in\Sigma^* \mid \operatorname{prod}(x)\equiv 1 \pmod 7\}$, with $\operatorname{prod}(\varepsilon)=1$. Find the number of states in the minimal DFA for $L$.</p>
  <p><b>Thought Process:</b> Possible residues mod $7$ are $\{0,1,2,3,4,5,6\}$. Since $0\notin\Sigma$ and $7$ is prime, the product of any symbols in $\{1,2,3,4\}$ is <b>never</b> divisible by $7$! Thus residue $0$ is unreachable.</p>
  <p>All 6 non-zero residues $\{1,2,3,4,5,6\}$ are reachable (since $\Sigma$ contains $2$, whose powers generate $2,4,1$, and $3$, which generates $3,2,6,4,5,1$). Each residue has a distinct distinguishing suffix to reach residue $1$ (its multiplicative inverse mod $7$).</p>`,
  r`<b>Answer:</b> Minimal DFA has <b>6</b> states (not 7!).`
)}
${ex('Example 2 · NFA-to-Minimal-DFA State Bound [MSQ]',
  r`<p>An NFA $M$ has $6$ states over a finite alphabet. Which of the following <b>cannot</b> be the number of states in the minimal DFA equivalent to $M$?</p>
  <p><b>Thought Process:</b> By subset construction, the equivalent minimal DFA has at most $2^6 = 64$ states (and at least $1$ state). Therefore, any number strictly greater than $64$ (such as $65$ or $128$) is impossible.</p>`,
  r`<b>Answer:</b> Any value $\gt 64$ (or $0$) is impossible; every integer in $[1, 64]$ is achievable.`
)}
${ex('Example 3 · CFL Constraint Checking [MSQ · GATE 2026 Pattern]',
  r`<p>Let $L=\{a^ib^jc^kd^l \mid i,j,k,l\ge 0\}$. Which constraints make $L$ context-free? (i) $i=j=k=l$, (ii) $i=j$ and $k=l$, (iii) $i=l$ and $j=k$, (iv) $i+k = j+l$.</p>
  <p><b>Thought Process:</b> (i) Requires matching 4 counts $\to$ not CFL. (ii) Independent nested pairs $a^ib^i \cdot c^kd^k$ $\to$ CFL! (iii) Concentric nesting $a^i (b^j c^j) d^i$ $\to$ CFL! (iv) Push for $a$ and $c$? No, $a,b,c,d$ appear in order, wait: $i-j = l-k$! Push $a$, pop with $b$ (net $i-j$); if $b$ exceeds $a$, switch state and push $c$? Better: rewrite as $i+k = j+l \implies$ push $a$, pop with $b$, wait—crossing dependency? No! $i-j = l-k$ means a single stack stores $|i-j|$ and matches against $|k-l|$ (using a signed counter) $\to$ CFL!</p>`,
  r`<b>Answer:</b> Constraints <b>(ii), (iii), and (iv)</b> are all context-free; <b>(i)</b> is NOT.`
)}
${ex('Example 4 · Closure Property Trap [MCQ]',
  r`<p>If $L_1\cap L_2$ and $L_2$ are both regular languages, which statement is ALWAYS true?</p>
  <p><b>Thought Process:</b> Test a counterexample: take $L_1 = \{a^nb^n\}$ (non-regular) and $L_2 = a^*$ (regular). Then $L_1\cap L_2 = \{\varepsilon\}$ (regular). So $L_1$ need not be regular, and $L_1\cup L_2$ need not be regular. Only the statement about the known regular sets holds—e.g. $L_2 \setminus L_1 = L_2 \cap \overline{L_1\cap L_2}$ IS always regular!</p>`,
  r`<b>Answer:</b> $L_2 \setminus L_1$ (and $L_1\cap \overline{L_2}$? No, only $L_2 \setminus L_1 = L_2 \setminus (L_1\cap L_2)$) is guaranteed regular.`
)}
${ex('Example 5 · Decidability of CFG vs Regular [MCQ · GATE 2025 Pattern]',
  r`<p>Let $G_1, G_2$ be CFGs and $R$ a regular expression. Which ONE is decidable: (A) $L(G_1)=L(G_2)$, (B) $L(G_1)=L(R)$, (C) $L(G_1)\cap L(G_2)=\emptyset$, (D) $L(G_1)\cap L(R)=\emptyset$?</p>
  <p><b>Thought Process:</b> CFLs are closed under intersection with a <b>regular</b> language, so $L(G_1)\cap L(R)$ is a CFL whose grammar can be effectively constructed. Checking <b>emptiness</b> of a CFL is decidable (mark generating symbols and check if $S$ is marked). The other three (A, B, C) are all undecidable.</p>`,
  r`<b>Answer:</b> <b>(D)</b> $L(G_1)\cap L(R)=\emptyset$ is decidable.`
)}

${h3(10, 'Last-Minute Checklist')}
${PTS('Last-Minute Revision Checklist', [
  r`<b>Subset bound:</b> $n$-state NFA $\implies$ at most $2^n$-state minimal DFA; complement of minimal DFA has the <i>exact same</i> state count.`,
  r`<b>Arden’s rule:</b> $R = Q + RP \implies R = QP^*$ only when $\varepsilon \notin P$.`,
  r`<b>CFL vs DCFL:</b> DCFL is closed under complement, <i>not</i> union/intersection. CFL is closed under union/concat/star/reversal, <i>not</i> intersection/complement.`,
  r`<b>Decidable for CFL:</b> membership (CYK $O(n^3)$), emptiness, finiteness, and emptiness of $L(\text{CFG})\cap L(\text{Reg})$. Everything else (universality, equivalence, regularity, ambiguity) is <b>undecidable</b>.`,
  r`<b>Recursive vs RE:</b> $L$ is Recursive $\iff$ both $L$ and $\overline{L}$ are RE. If $L$ is RE and not Recursive, then $\overline{L}$ is <b>non-RE</b>.`,
  r`<b>Rice’s Theorem:</b> Non-trivial semantic property of $L(M)$ $\implies$ undecidable. Syntactic property of $M$ (e.g., number of states or transitions) $\implies$ often decidable.`,
])}
{{CTA}}
`
