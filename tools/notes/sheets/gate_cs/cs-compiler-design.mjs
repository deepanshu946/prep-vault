// GATE CS: Compiler Design
// Build & verify: node tools/notes/build_sheet.mjs cs/compiler-design --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-compiler-design.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS last-minute revision for Compiler Design: lexical analysis and maximal munch, CFGs and ambiguity, FIRST/FOLLOW, LL(1) top-down parsing, LR(0)/SLR(1)/LALR(1)/CLR(1) bottom-up parsing, syntax-directed translation (S- vs L-attributed), three-address code & DAGs, basic blocks, control-flow graphs, data-flow analysis (liveness, available expressions, reaching definitions), and runtime environments.',
  refs: ['GATE CS Official Syllabus', 'Aho, Lam, Sethi & Ullman · Dragon Book (2nd ed.)', 'GATE CS PYQs (2010–2026, 91 Qs)'],
  scope: 'lexical analysis · parsing (41 PYQs) · syntax-directed translation (14 PYQs) · code optimization (19 PYQs) · runtime environments (7 PYQs).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High · 91 PYQs (2010–26)'],
  ['PYQ Split', 'Parsing 45% · Opt 21% · SDT 15%'],
  ['Lex + RT', 'Lexical 11% · Runtime 8%'],
  ['Question Types', 'MCQ 65 · NAT 19 · MSQ 7'],
])}
${MAP('Big-Picture Compiler Phases Pipeline', G.conceptMap, 'Every phase transforms the representation and interacts with the shared Symbol Table and Error Handler. Front end = Phases 1–4 (machine-independent); Back end = Phases 5–6 (machine-dependent).')}

${h3(1, 'Compiler Phases, Front End vs Back End & Bootstrapping')}
${C(r`<p>A compiler translates a high-level source program into semantically equivalent target code while reporting errors. Phases 1–3 form the <b>analysis (front-end)</b> part; Phases 4–6 form the <b>synthesis (back-end)</b> part.</p>`)}
${T('Summary of Compiler Phases',
  ['Phase', 'Input → Output', 'Primary Data Structure / Formalism', 'Errors Caught'],
  [
    ['<b>1. Lexical Analysis</b>', 'Char stream → Tokens', 'Regular expressions, Finite Automata (DFA)', 'Illegal chars, malformed literals'],
    ['<b>2. Syntax Analysis</b>', 'Tokens → Parse Tree / AST', 'Context-Free Grammar (CFG), PDA', 'Missing <code>;</code>, unbalanced parens'],
    ['<b>3. Semantic Analysis</b>', 'AST → Annotated AST', 'SDD/SDT, Type rules, Symbol Table', 'Type mismatch, undeclared var'],
    ['<b>4. Intermediate Code Gen</b>', 'AST → 3AC / Quadruples / DAG', 'Three-address code, Postfix, CFG', 'Target-independent IR lowering'],
    ['<b>5. Code Optimization</b>', 'IR → Optimized IR', 'Basic blocks, Data-flow equations', 'Dead code, redundant exprs'],
    ['<b>6. Target Code Gen</b>', 'Opt IR → Assembly / Machine', 'Register allocation (graph coloring)', 'Spills, instruction selection'],
  ],
)}
${grid(2,
  DEF('Symbol Table & T-Diagram Bootstrapping', r`The <b>symbol table</b> stores identifier metadata (name, type, scope, size, offset). A <b>T-diagram</b> $(S, T, I)$ represents a compiler written in implementation language $I$ translating source $S$ to target $T$.`),
  box('key', 'Key Idea — Front-End vs Back-End Reuse', r`<p>To support $M$ source languages on $N$ target machines via a shared IR, you need only <b>$M + N$</b> modules instead of <b>$M \times N$</b> compilers.</p>`),
)}

<!--pb-->
${h3(2, 'Lexical Analysis (10 PYQs)')}
${C(r`<p>The lexical analyzer (scanner) groups input characters into <b>lexemes</b> and emits <b>tokens</b> <code>&lt;token-name, attribute-value&gt;</code>, stripping whitespace and comments while inserting identifiers into the symbol table.</p>`)}
${MAP('Regex to Minimized DFA Scanner Pipeline', G.lexerPipeline, 'Modern lexer generators (lex / flex) compile regular expressions into a combined NFA, convert to a DFA, minimize states, and simulate with lookahead buffering.')}
${bento(
  span(12, F('Regex Match Disambiguation', r`$1.\ \text{Maximal Munch (longest match)}\qquad 2.\ \text{Rule Priority}$`, r`first rule listed wins on equal-length ties (e.g., keyword before identifier)`)),
  span(12, F('Thompson ε-NFA Size Bound', r`$|\text{States}(\varepsilon\text{-NFA})| \le 2\,|r|$`, r`subset construction worst case: $O(2^n)$ DFA states; Hopcroft minimization: $O(n\log n)$`)),
)}
${T('Lexical vs Syntax Responsibilities',
  ['Task', 'Handled By', 'Key Detail'],
  [
    ['Whitespace & comment stripping', 'Lexer', 'Reduces parser work & tracks line numbers'],
    ['Tokenizing identifiers, keywords, numbers', 'Lexer (DFA)', 'Uses maximal munch + rule priority'],
    ['Balanced parentheses & matching <code>if/else</code>', 'Parser (CFG)', 'Requires stack; DFAs cannot count arbitrarily'],
    ['Type checking & undeclared variables', 'Semantic Analyzer', 'Uses symbol table attributes'],
  ],
)}
${grid(2,
  STEPS('How to Count Tokens (NAT Classic)', [
    r`Scan strictly left-to-right; ignore whitespace/comments unless defined as tokens.`,
    r`At the current index, take the <b>longest prefix</b> matching any token regex (maximal munch).`,
    r`If two rules match the exact same longest prefix, pick the rule listed <b>first</b> (keywords beat identifiers).`,
    r`Advance past the matched lexeme and repeat until end of input.`,
  ]),
  box('trap', 'Trap — Comments & Unrecognized Strings', r`<p>In C-like languages, <code>a+++++b</code> tokenizes as <code>a ++ ++ + b</code> (maximal munch), which passes lexical analysis but fails <b>syntax analysis</b>. Also watch for <code>23mm</code> matching <code>23</code> (number) + <code>mm</code> (id) when identifiers cannot start with digits.</p>`),
)}

<!--pb-->
${h3(3, 'Parsing Foundations: CFGs, Ambiguity & Transformations')}
${C(r`<p>A <b>Context-Free Grammar</b> $G = (V, T, P, S)$ generates strings via leftmost (LMD) or rightmost (RMD) derivations. A grammar is <b>ambiguous</b> if some string $w \in L(G)$ has <b>two or more distinct parse trees</b> (equivalently, two distinct LMDs or RMDs).</p>`)}
${bento(
  span(12, F('Immediate Left Recursion Removal', r`$A \to A\alpha \mid \beta \implies A \to \beta A',\quad A' \to \alpha A' \mid \varepsilon$`, r`mandatory before LL(1) top-down parsing`)),
  span(12, F('Left Factoring Template', r`$A \to \alpha\beta_1 \mid \alpha\beta_2 \implies A \to \alpha A',\quad A' \to \beta_1 \mid \beta_2$`, r`delays choice until common prefix $\alpha$ is read`)),
  span(12, F('Dangling-Else Unambiguous Grammar (Matched / Unmatched)', r`$S \to M \mid U,\qquad M \to \text{if } E \text{ then } M \text{ else } M \mid \text{other}$`, r`unmatched: $U \to \text{if } E \text{ then } S \mid \text{if } E \text{ then } M \text{ else } U$`)),
)}
${VS(
  {
    title: 'FIRST(α) Computation Rules',
    items: [
      r`<b>FIRST(α)</b>: set of terminals starting strings derived from $\alpha$.`,
      r`If $X$ is terminal, $\text{FIRST}(X) = \{X\}$.`,
      r`If $X \to \varepsilon$, add $\varepsilon$ to $\text{FIRST}(X)$.`,
      r`For $X \to Y_1 Y_2 \cdots Y_k$: add $\text{FIRST}(Y_i)\setminus\{\varepsilon\}$; continue to $Y_{i+1}$ only if $\varepsilon \in \text{FIRST}(Y_i)$.`,
    ],
  },
  {
    title: 'FOLLOW(A) Computation Rules',
    items: [
      r`<b>FOLLOW(A)</b>: set of terminals immediately following $A$ in some sentential form.`,
      r`Always add <code>&#36;</code> to $\text{FOLLOW}(S)$ for the start symbol $S$.`,
      r`For $B \to \alpha A \beta$: add $\text{FIRST}(\beta)\setminus\{\varepsilon\}$ to $\text{FOLLOW}(A)$.`,
      r`If $B \to \alpha A$ or $\varepsilon \in \text{FIRST}(\beta)$, add $\text{FOLLOW}(B)$ to $\text{FOLLOW}(A)$.`,
    ],
  },
)}
${box('trap', 'Trap — ε Never Appears in FOLLOW', r`<p>$\text{FOLLOW}(A)$ can contain <code>&#36;</code> (end-of-input marker), but it can <b>never</b> contain $\varepsilon$. Inherently ambiguous CFLs have no unambiguous CFG at all; deciding CFG ambiguity in general is <b>undecidable</b>.</p>`)}

<!--pb-->
${h3(4, 'Top-Down Parsing & LL(1) Grammars')}
${C(r`<p>Top-down parsers construct the parse tree from the root <code>S</code> down to the leaves using a <b>leftmost derivation (LMD)</b>. <b>LL(1)</b> means: scan <b>L</b>eft-to-right, produce <b>L</b>eftmost derivation, use <b>1</b> lookahead symbol.</p>`)}
${MAP('Parser Class Inclusion Hierarchy', G.parserHierarchy, 'Every LL(1) grammar is unambiguous and in LR(1), but LL(1) is NOT a subset of SLR(1) or LALR(1). Left-recursive grammars are NEVER LL(1), yet can be LR(1).')}
${bento(
  span(12, F('LL(1) Parsing Table Rule', r`$A \to \alpha \implies \text{add to } M[A, t]\ \forall t \in \text{FIRST}(\alpha)$`, r`if $\varepsilon \in \text{FIRST}(\alpha)$, also add to $M[A, b]\ \forall b \in \text{FOLLOW}(A)$`)),
  span(12, F('LL(1) Disjointness Condition', r`$\text{FIRST}(\alpha) \cap \text{FIRST}(\beta) = \emptyset$`, r`if $\varepsilon \in \text{FIRST}(\beta)$, also require $\text{FIRST}(\alpha) \cap \text{FOLLOW}(A) = \emptyset$`)),
)}
${grid(2,
  DEF('Necessary Conditions for LL(1)', r`An LL(1) grammar must be: (1) <b>unambiguous</b>, (2) <b>free of left recursion</b> (direct or indirect), and (3) <b>left-factored</b>. Having all three does not guarantee LL(1).`),
  box('key', 'Key Idea — Recursive Descent vs Table-Driven', r`<p><b>Recursive descent</b> uses one function per non-terminal (call stack holds pending symbols). <b>Predictive LL(1)</b> uses an explicit stack + 2D table <code>M[A, a]</code>, running in <b>$O(n)$</b> time with zero backtracking.</p>`),
)}

<!--pb-->
${h3(5, 'Bottom-Up Parsing: LR(0), SLR(1), LALR(1) & CLR(1) (41 PYQs Total)')}
${C(r`<p>Bottom-up (shift-reduce) parsers build the parse tree from leaves to root by tracing a <b>rightmost derivation in reverse</b>. A <b>handle</b> is a substring matching the RHS of a production whose reduction represents one step in reverse RMD.</p>`)}
${MAP('Canonical LR(0) Item Set Automaton (S → CC, C → cC | d)', G.lr0Automaton, 'Each state is a closure of LR(0) items (A → α•β). Shift/goto edges advance the dot. Complete items (A → α•) trigger reductions.')}
${T('LR Parser Comparison Matrix',
  ['Parser', 'Lookahead Used for Reduce', 'States (vs SLR)', 'Power / Notes'],
  [
    ['<b>LR(0)</b>', 'All terminals + <code>&#36;</code> (blind)', 'Base ($K$)', 'Weakest; conflicts if shift &amp; reduce or 2 reduces share a state'],
    ['<b>SLR(1)</b>', r`$\text{FOLLOW}(A)$`, 'Same ($K$)', r`Resolves LR(0) conflict if shift terminal $\notin \text{FOLLOW}(A)$`],
    ['<b>LALR(1)</b>', 'Merged CLR(1) lookaheads', 'Same ($K$)', 'Used by <code>yacc</code>/<code>bison</code>; <b>never</b> adds SR conflict, <b>may</b> add RR conflict'],
    ['<b>CLR(1)</b>', 'Exact per-item lookahead', r`Largest ($\ge K$)`, 'Most powerful; recognizes all deterministic CFLs (DCFLs)'],
  ],
)}
${bento(
  span(12, F('Shift-Reduce (SR) Conflict', r`$A \to \alpha \bullet a\beta \ \text{and}\ B \to \gamma \bullet \ \text{in same state}$`, r`SLR(1) resolves iff $a \notin \text{FOLLOW}(B)$`)),
  span(12, F('Reduce-Reduce (RR) Conflict', r`$A \to \alpha \bullet \ \text{and}\ B \to \beta \bullet \ \text{in same state}$`, r`SLR(1) resolves iff $\text{FOLLOW}(A) \cap \text{FOLLOW}(B) = \emptyset$`)),
)}
${box('key', 'Key Idea — Merging CLR(1) into LALR(1)', r`<p>LALR(1) merges CLR(1) states that have identical LR(0) cores. It has the <b>exact same number of states</b> as SLR(1). Merging can <b>never</b> create a new shift-reduce conflict, but <b>can</b> create a new reduce-reduce conflict.</p>`)}

<!--pb-->
${h3(6, 'Syntax-Directed Translation (SDT) & Intermediate Code (14 PYQs)')}
${C(r`<p>An <b>SDD</b> (Syntax-Directed Definition) attaches semantic rules to CFG productions. An <b>SDT</b> (Translation Scheme) embeds executable action fragments <code>{...}</code> directly inside the RHS of productions.</p>`)}
${MAP('Annotated Parse Tree (Inherited Attribute Propagation)', G.sdtEvalTree, 'For declarations D → T L, T.type is synthesized bottom-up from the type keyword, then passed sideways/down as an inherited attribute L.in to every identifier in the list.')}
${VS(
  {
    title: 'S-Attributed SDDs',
    items: [
      r`<b>S-attributed</b>: uses <b>only synthesized</b> attributes.`,
      r`Value at parent depends only on its <b>children</b>.`,
      r`Always evaluable in a <b>single bottom-up (LR)</b> pass.`,
      r`Every S-attributed SDD is automatically L-attributed.`,
    ],
  },
  {
    title: 'L-Attributed SDDs',
    items: [
      r`<b>L-attributed</b>: synthesized + restricted <b>inherited</b> attributes.`,
      r`Inherited attr of $X_j$ depends only on <b>parent</b> or <b>left siblings</b> $X_1 \dots X_{j-1}$.`,
      r`Never depends on right siblings $X_{j+1} \dots X_k$.`,
      r`Evaluable in a single <b>left-to-right DFS</b> pass (LL parsers).`,
    ],
  },
)}
${bento(
  span(12, F('3AC Forms: Quadruple vs Triple', r`$\text{Quad: } (op, arg_1, arg_2, res)\qquad \text{Triple: } (op, arg_1, arg_2)$`, r`quadruples support easy code motion; triples save space (indirect triples combine both)`)),
  span(12, F('DAG Common Subexpression Reuse', r`$\text{Duplicate } (op, \text{left}, \text{right}) \implies \text{reuse existing node}$`, r`merges identical expressions inside a single basic block`)),
)}

<!--pb-->
${h3(7, 'Code Optimization & Data-Flow Analysis (19 PYQs)')}
${C(r`<p>A <b>basic block</b> is a maximal straight-line sequence of 3AC instructions with <b>one entry point</b> (the leader) and <b>one exit point</b> (only the last instruction can branch or jump).</p>`)}
${MAP('Control-Flow Graph (CFG) & Basic Block Leaders', G.cfgDataFlow, 'Leaders partition 3AC into basic blocks B1–B4. Here B3 forms an inner loop and B2–B4 form an outer loop. Back edges identify natural loops.')}
${grid(2,
  STEPS('3 Rules to Identify Leaders', [
    r`The <b>first instruction</b> of the 3AC program is a leader.`,
    r`Any instruction that is the <b>target</b> of a conditional or unconditional jump is a leader.`,
    r`Any instruction immediately <b>following</b> a conditional or unconditional jump is a leader.`,
  ]),
  box('key', 'Key Idea — Common Optimizations', r`<p><b>Machine-independent:</b> constant folding/propagation, algebraic simplification, dead-code elimination, CSE (common sub-expression), loop-invariant code motion, strength reduction (<code>i*4 → i&lt;&lt;2</code>).</p>`),
)}
${T('Data-Flow Analysis Summary Matrix',
  ['Analysis', 'Direction', 'Meet Operator (⊔)', 'Data-Flow Equation'],
  [
    ['<b>Live Variables</b>', 'Backward', 'Union ($\cup$)', r`$\text{IN}[B] = \text{use}[B] \cup (\text{OUT}[B] - \text{def}[B])$`],
    ['<b>Reaching Definitions</b>', 'Forward', 'Union ($\cup$)', r`$\text{OUT}[B] = \text{gen}[B] \cup (\text{IN}[B] - \text{kill}[B])$`],
    ['<b>Available Expressions</b>', 'Forward', 'Intersection ($\cap$)', r`$\text{OUT}[B] = e\_\text{gen}[B] \cup (\text{IN}[B] - e\_\text{kill}[B])$`],
    ['<b>Very Busy Expressions</b>', 'Backward', 'Intersection ($\cap$)', r`$\text{IN}[B] = \text{use}[B] \cup (\text{OUT}[B] - \text{def}[B])$`],
  ],
)}
${box('trap', 'Trap — Live Variable Definition & Register Allocation', r`<p>A variable $x$ is <b>live</b> at a program point $p$ if there exists a path from $p$ that <b>reads</b> $x$ before <b>redefining</b> it. Minimum registers needed equals the <b>chromatic number</b> of the live-variable interference graph.</p>`)}

<!--pb-->
${h3(8, 'Runtime Environments (7 PYQs)')}
${C(r`<p>At runtime, memory is divided into fixed code/static segments and two dynamic regions: the <b>Stack</b> (LIFO activation records for active calls) and the <b>Heap</b> (explicit dynamic allocation via <code>malloc</code>/<code>calloc</code>/<code>new</code>).</p>`)}
${MAP('Standard C Runtime Memory Layout', G.runtimeMemory, 'Stack grows downward from high addresses; Heap grows upward. Static local and global variables live in Data (initialized) or BSS (uninitialized) and survive across function calls.')}
${grid(2,
  DEF('Activation Record (Stack Frame)', r`Pushed on each call and popped on return. Holds: <b>actual parameters</b>, <b>return value</b>, <b>control link</b> (caller frame ptr), <b>access link</b> (static parent for lexical scope), <b>saved regs</b>, <b>return addr</b>, and <b>local vars</b>.`),
  box('key', 'Key Idea — Static vs Dynamic Scoping', r`<p><b>Static (lexical) scoping</b> resolves names via the <b>enclosing source block</b> (access links). <b>Dynamic scoping</b> resolves names via the <b>most recent active caller</b> on the runtime stack (control links).</p>`),
)}
${T('Parameter Passing Modes',
  ['Mode', 'Mechanism', 'Modifies Caller Variable?', 'Used In'],
  [
    ['<b>Call by Value</b>', 'Copies r-value of actual arg', 'No (except via pointer)', 'C, Java (primitives)'],
    ['<b>Call by Reference</b>', 'Passes l-value (address)', 'Yes (immediate alias)', 'C++ (<code>&amp;</code>), Fortran'],
    ['<b>Call by Value-Result</b>', 'Copies in at entry, copies out at exit', 'Yes (on return; differs on aliasing)', 'Ada (<code>in out</code>)'],
    ['<b>Call by Name</b>', 'Textual substitution (thunk)', 'Yes (re-evaluated each use)', 'Algol 60, C macros (approx.)'],
  ],
)}

<!--pb-->
${h3(9, 'Worked Examples & Last-Minute Checklist')}
${ex('Example 1 · Lexical Analysis — Maximal Munch (NAT)', r`<p>With <code>id → letter(letter|digit)*</code>, <code>num → digit+</code>, and whitespace ignored, count the tokens in <code>x1 23mm 78 y 7z zz5</code>.</p><p><b>Thought:</b> Split at whitespace, then apply maximal munch to each chunk: <code>x1</code> (id), <code>23mm</code> → <code>23</code> (num) + <code>mm</code> (id), <code>78</code> (num), <code>y</code> (id), <code>7z</code> → <code>7</code> (num) + <code>z</code> (id), <code>zz5</code> (id).</p>`, 'Ans: 8 tokens')}
${ex('Example 2 · FIRST & FOLLOW Computation (MSQ)', r`<p>For $S \to aABe,\ A \to Abc \mid b,\ B \to d$, compute $\text{FIRST}(B)$ and $\text{FOLLOW}(A)$.</p><p><b>Thought:</b> $\text{FIRST}(B) = \{d\}$. In $S \to aABe$, $A$ is followed by $B$, so add $\text{FIRST}(B) = \{d\}$ to $\text{FOLLOW}(A)$. In $A \to Abc$, $A$ is followed by $b$, so add $\{b\}$ to $\text{FOLLOW}(A)$.</p>`, 'Ans: FIRST(B) = {d}, FOLLOW(A) = {b, d}')}
${ex('Example 3 · LR(0) vs SLR(1) Conflict (MCQ)', r`<p>A state contains <code>S → E•</code> and <code>E → E•+T</code>. Is it LR(0)? Is it SLR(1) if <code>FOLLOW(S) = {&#36;}</code>?</p><p><b>Thought:</b> It has both a reduce item and a shift on <code>+</code>, so it has an SR conflict in <b>LR(0)</b>. Since <code>+ ∉ FOLLOW(S) = {&#36;}</code>, <b>SLR(1)</b> resolves the conflict cleanly.</p>`, 'Ans: Not LR(0); yes SLR(1)')}
${ex('Example 4 · L-Attributed vs S-Attributed SDT (MCQ)', r`<p>Evaluate Rule 1: $R \to AB\ \{B.i = R.i - 1;\ A.i = B.i;\ R.i = A.i + 1;\}$.</p><p><b>Thought:</b> $A.i$ depends on its <b>right sibling</b> $B.i$. L-attributed allows dependencies only on the parent or <b>left siblings</b>. Therefore Rule 1 is neither S-attributed nor L-attributed.</p>`, 'Ans: Neither S-attributed nor L-attributed')}
${ex('Example 5 · Basic Blocks & Live Variables (NAT / MCQ)', r`<p>A straight-line 3AC segment has 10 instructions with jumps at lines 3 (goto 7) and 9 (goto 2). How many basic blocks are formed?</p><p><b>Thought:</b> Leaders are: line <b>1</b> (first instruction), line <b>2</b> (target of 9), line <b>4</b> (after jump 3), line <b>7</b> (target of 3), line <b>10</b> (after jump 9). Count = 5 distinct leaders.</p>`, 'Ans: 5 basic blocks')}

${PTS('Last-Minute Exam Checklist', [
  r`<b>Maximal munch:</b> longest match first, rule priority second; whitespace/comments ignored unless specified.`,
  r`<b>FIRST/FOLLOW:</b> $\varepsilon$ may appear in FIRST, <b>never</b> in FOLLOW; <code>&#36;</code> belongs only in FOLLOW.`,
  r`<b>LL(1):</b> no left recursion, left-factored, unambiguous; LL(1) $\subset$ LR(1) but LL(1) $\not\subset$ SLR(1).`,
  r`<b>LALR(1):</b> same state count as SLR(1); merging CLR(1) states can introduce <b>RR</b> conflicts, never <b>SR</b> conflicts.`,
  r`<b>SDT:</b> S-attributed = synthesized only (LR); L-attributed = parent + left siblings only (LL).`,
  r`<b>Data-flow:</b> Liveness is <b>backward ∪</b>; Reaching Defs is <b>forward ∪</b>; Available Exprs is <b>forward ∩</b>.`,
  r`<b>Runtime:</b> Heap stores <code>malloc</code>/<code>new</code>; Stack stores locals/activation records; BSS/Data store globals &amp; statics.`,
])}
{{CTA}}
`
