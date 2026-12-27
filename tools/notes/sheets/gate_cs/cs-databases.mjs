// GATE CS · Databases (cs/databases) — Comprehensive Revision Sheet
// Build & verify: node tools/notes/build_sheet.mjs cs/databases --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-databases.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS last-minute revision guide for Databases (108 PYQs, 2010–2026): ER & Relational Model, Relational Algebra & Calculus, SQL & 3-valued NULL logic, Functional Dependencies & Normalization (1NF–4NF), File Organization, B/B⁺-Tree Indexing & Hashing, and Transactions, Serializability, Recoverability, Locking & Recovery.',
  refs: ['GATE CS Official Syllabus', 'Silberschatz, Korth & Sudarshan · Database System Concepts', 'Elmasri & Navathe · Fundamentals of Database Systems'],
  scope: 'ER & relational model · relational algebra & TRC/DRC · SQL & NULLs · Armstrong axioms, closures & normalization · B/B⁺-trees & hashing · ACID, serializability, 2PL, timestamping & WAL recovery.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High · 108 PYQs (2010–2026)'],
  ['PYQ Split', 'TX 28% · SQL 20% · RA 19% · ER/Norm 24% · Idx 9%'],
  ['Format', '68 MCQ · 27 NAT · 13 MSQ'],
  ['Core Tools', 'Closures · Precedence Graph · B⁺-Tree Order'],
])}
${MAP('Big-Picture Concept Map — Databases', G.conceptMap, 'Transactions & concurrency control account for nearly 30% of GATE CS DBMS questions, followed closely by SQL and Relational Algebra/Calculus.')}

${h3(1, 'ER & Relational Model')}
${C(r`<p>The <b>Entity-Relationship (ER)</b> model captures database structure conceptually via entity sets, attributes, and relationship sets, which map deterministically to relational schemas (tables) enforced by integrity constraints.</p>`)}
${MAP('ER-to-Relational Mapping Rules', G.erToRelMap, 'Minimum tables required equals the number of strong entities plus weak entities, M:N relationships, and multivalued attributes (1:1 and 1:N merge into an entity table).')}
${box('key', 'Key Idea — Reading GATE CS ER Diagrams', r`<p><b>Double rectangle</b> = weak entity; <b>double diamond</b> = identifying relationship; <b>double line</b> = total participation (every entity participates); <b>dashed underline</b> = partial key (discriminator); <b>double oval</b> = multivalued attribute.</p>`)}
${grid(2,
  DEF('Keys in the Relational Model', r`<b>Superkey (SK):</b> uniquely identifies a tuple. <b>Candidate Key (CK):</b> minimal superkey (no proper subset is an SK). <b>Primary Key (PK):</b> chosen CK (NOT NULL, unique). <b>Alternate Key:</b> CK not chosen as PK. <b>Foreign Key (FK):</b> attribute referencing a PK/UNIQUE key of another (or same) table.`),
  DEF('Integrity Constraints', r`<b>Domain:</b> attribute value within domain. <b>Entity Integrity:</b> no PK attribute may be <code>NULL</code>. <b>Referential Integrity:</b> FK value must either match an existing parent PK value or be <code>NULL</code>. <b>Cascade/Restrict/Set Null:</b> actions on parent DELETE/UPDATE.`),
)}
${T('Cardinality, Participation & Minimum Tables',
  ['Relationship / Feature', 'Key / Foreign Key Placement', 'Min. Tables', 'GATE Trap'],
  [
    ['<b>Strong Entity</b>', 'PK = entity key attribute(s)', '1 per entity', 'Composite attr. flattened into simple columns'],
    ['<b>Weak Entity</b>', 'PK = owner PK + discriminator (partial key)', '1 per weak entity', 'Identifying relation merges into weak entity table'],
    ['<b>1:1</b> (both partial)', 'FK in either table (or merge both)', '2 (or 1 if merged)', 'Place FK on <b>total participation</b> side to avoid NULLs'],
    ['<b>1:N</b> (N-side total)', 'FK of 1-side placed inside N-side table', '2', 'Never put multi-valued FK on the 1-side'],
    ['<b>M:N</b> relationship', 'New junction table: PK = (PK₁, PK₂)', '3', 'Always requires a separate relation'],
    ['<b>Multivalued attr.</b>', 'New table: PK = (owner PK, attr value)', '+1 per attr.', 'Cannot stay as a list inside 1NF table'],
  ],
)}
${h3(2, 'Relational Algebra & Relational Calculus')}
${C(r`<p><b>Relational Algebra (RA)</b> is a <i>procedural</i> query language (tells <i>how</i> to compute), while <b>Tuple Relational Calculus (TRC)</b> and <b>Domain Relational Calculus (DRC)</b> are <i>declarative</i> (tell <i>what</i> to retrieve). A query in RA is equivalent in expressive power to a <b>safe</b> TRC/DRC expression (Codd’s theorem).</p>`)}
${bento(
  span(6, F('Selection & Projection', r`$\sigma_p(R)\text{ (rows)},\qquad \pi_L(R)\text{ (cols, deduped)}$`, r`RA uses set semantics: $\pi$ eliminates duplicate tuples`)),
  span(6, F('Set Operations (Union-Compatible)', r`$R\cup S,\quad R\cap S,\quad R-S\quad(\text{same arity, domains})$`, r`$R\cap S = R - (R - S)$`)),
  span(6, F('Cartesian Product & Natural Join', r`$R\bowtie S = \pi_{R\cup S}\bigl(\sigma_{R.A=S.A}(R\times S)\bigr)$`, r`matches all common-named attributes equality`)),
  span(6, F('Division Operator (For All)', r`$R(X,Y)\div S(Y) = \pi_X(R) - \pi_X\bigl((\pi_X(R)\times S) - R\bigr)$`, r`returns $x$ paired with <b>every</b> $y\in S$`)),
)}
${T('Join Result Size Bounds (|R| = m, |S| = n)',
  ['Join / Operation', 'Minimum Tuples', 'Maximum Tuples', 'When Max Occurs'],
  [
    ['$R \\times S$ (Cross Product)', '$m \\cdot n$', '$m \\cdot n$', 'Always exact'],
    ['$R \\bowtie S$ (Natural, FK→PK)', '$0$ (if FK nullable) / $m$', '$m$', 'Every $R$ tuple matches at most 1 $S$ tuple'],
    ['$R \\bowtie S$ (General equijoin)', '$0$', '$m \\cdot n$', 'All join keys identical in $R$ and $S$'],
    ['$R \\mathbin{\\text{LOJ}} S$ (Left Outer Join)', '$m$', '$m \\cdot n$', 'Preserves all unmatched tuples of $R$ with NULLs'],
    ['$R \\mathbin{\\text{FOJ}} S$ (Full Outer Join)', '$\\max(m, n)$', '$m \\cdot n$', 'Preserves all unmatched tuples of both $R, S$'],
  ],
)}
${VS(
  { title: 'Tuple Relational Calculus (TRC)', items: [
    r`Form: $\{t \mid P(t)\}$ where $t$ is a <b>tuple variable</b>.`,
    r`Uses $\exists s\in S$ and $\forall s\in S$ quantifiers.`,
    r`<b>Safety:</b> every tuple variable in the result must be bounded by a finite domain $\mathrm{dom}(P)$.`,
    r`Example: $\{t \mid \exists r\in R\,(t[A]=r[A]\land r[B]>5)\}$.`,
  ]},
  { title: 'Domain Relational Calculus (DRC)', items: [
    r`Form: $\{\langle x_1,\dots,x_n\rangle \mid P(x_1,\dots,x_n)\}$ over <b>domain variables</b>.`,
    r`Directly inspired QBE (Query By Example).`,
    r`Universal quantifier rewrite: $\forall x\,P(x) \equiv \neg\exists x\,\neg P(x)$.`,
    r`Safe DRC $\equiv$ Safe TRC $\equiv$ Basic Relational Algebra.`,
  ]},
)}

<!--pb-->
${h3(3, 'SQL — Queries, Aggregates & NULL Semantics')}
${C(r`<p>Unlike relational algebra, SQL uses <b>bag (multiset) semantics</b> by default: duplicates are kept unless <code>DISTINCT</code>, <code>UNION</code>, <code>INTERSECT</code>, or <code>EXCEPT</code> is specified. Always trace SQL using its <b>logical evaluation order</b>, not the written order.</p>`)}
${MAP('SQL Logical Query Evaluation Order', G.sqlEvalFlow, 'Column aliases defined in SELECT cannot be referenced in WHERE, GROUP BY, or HAVING — only in ORDER BY.')}
${grid(2,
  DEF('Three-Valued Logic (NULL)', r`Comparisons with <code>NULL</code> evaluate to <b>UNKNOWN</b> (not TRUE/FALSE). <code>WHERE</code> keeps only rows evaluating to <b>TRUE</b>. Use <code>IS NULL</code> / <code>IS NOT NULL</code> (never <code>= NULL</code>). <code>TRUE OR UNKNOWN = TRUE</code>; <code>FALSE AND UNKNOWN = FALSE</code>.`),
  DEF('Aggregates & NULL Handling', r`<code>COUNT(*)</code> counts <b>all rows including NULLs</b>. <code>COUNT(col)</code>, <code>SUM(col)</code>, <code>AVG(col)</code>, <code>MIN(col)</code>, <code>MAX(col)</code> <b>ignore NULLs</b>. On an empty set: <code>COUNT = 0</code>, while <code>SUM/AVG/MIN/MAX = NULL</code>.`),
)}
${T('Critical SQL Subquery & Set-Op Traps',
  ['Construct', 'Behavior / Equivalence', 'GATE Trap'],
  [
    ['<code>x IN (subquery)</code>', 'Equivalent to <code>x = ANY (subquery)</code>', 'Works cleanly even if subquery contains NULL'],
    ['<code>x NOT IN (subquery)</code>', 'Equivalent to <code>x &lt;&gt; ALL (subquery)</code>', '<b>If subquery has ANY NULL, returns 0 rows!</b>'],
    ['<code>EXISTS (subquery)</code>', 'TRUE iff subquery returns $\\ge 1$ row', 'Ignores SELECT list &amp; NULL values inside rows'],
    ['<code>WHERE</code> vs <code>HAVING</code>', '<code>WHERE</code> filters rows before grouping', '<code>HAVING</code> filters groups; cannot use agg. in <code>WHERE</code>'],
    ['<code>UNION</code> vs <code>UNION ALL</code>', '<code>UNION</code> removes duplicates (sorts)', '<code>UNION ALL</code> keeps duplicates (faster)'],
    ['<code>ORDER BY</code> / <code>GROUP BY</code>', 'Every non-agg. SELECT col must be in <code>GROUP BY</code>', '<code>GROUP BY</code> treats all <code>NULL</code>s as one group'],
  ],
)}
${box('trap', 'Trap — Correlated Subquery & Division Pattern', r`<p>To express “find students enrolled in <b>all</b> courses” in SQL without a built-in division operator, use double negation: <code>SELECT s.id FROM S s WHERE NOT EXISTS (SELECT c.id FROM C c WHERE NOT EXISTS (SELECT * FROM E e WHERE e.sid=s.id AND e.cid=c.id))</code>.</p>`)}
${h3(4, 'Functional Dependencies & Normalization')}
${C(r`<p>Normalization eliminates update, insertion, and deletion anomalies by decomposing relations using <b>functional dependencies (FDs)</b>. An FD $X \to Y$ holds if any two tuples agreeing on $X$ must also agree on $Y$.</p>`)}
${MAP('Normal Form Hierarchy (1NF → 4NF)', G.normHierarchy, '3NF guarantees a lossless AND dependency-preserving decomposition; BCNF guarantees lossless decomposition and zero FD redundancy, but may lose dependency preservation.')}
${bento(
  span(7, F('Armstrong’s Axioms (Sound & Complete)', r`$\text{Refl: }Y\subseteq X\Rightarrow X\to Y;\quad \text{Aug: }X\to Y\Rightarrow XZ\to YZ$`, r`Transitivity: $X\to Y,\ Y\to Z \Rightarrow X\to Z$`)),
  span(5, F('Lossless Join (Binary)', r`$(R_1\cap R_2)\to R_1 \text{ or } R_2$`, r`intersection must be SK of $R_1$ or $R_2$`)),
)}
${grid(2,
  STEPS('Finding All Candidate Keys (L/M/R Rule)', [
    r`<b>L (only LHS):</b> must be in every CK.`,
    r`<b>R (only RHS):</b> never in any CK (unless trivial/all attrs).`,
    r`<b>N (neither):</b> isolated attribute — must be in every CK.`,
    r`Compute $(L\cup N)^+$. If all attrs, unique CK! Else test subsets with <b>M (both sides)</b>.`,
  ]),
  STEPS('Canonical (Minimal) Cover $F_c$', [
    r`Split RHS into singleton attributes: $X \to A$.`,
    r`Remove <b>extraneous attributes</b> from LHS (if $A\in (X-B)^+$).`,
    r`Remove <b>redundant FDs</b> (if $A\in X^+$ using $F-\{X\to A\}$).`,
    r`Repeat until no further reduction is possible.`,
  ]),
)}
${T('3NF vs BCNF — Comparison Matrix',
  ['Property', '3NF (Third Normal Form)', 'BCNF (Boyce-Codd Normal Form)'],
  [
    ['<b>FD Rule</b> (non-trivial $X\\to A$)', '$X$ is a superkey <b>OR</b> $A$ is a prime attribute', '$X$ <b>must</b> be a superkey (strict)'],
    ['<b>Lossless Decomposition</b>', 'Always guaranteed', 'Always guaranteed'],
    ['<b>Dependency Preservation</b>', 'Always guaranteed (via synthesis)', '<b>NOT always</b> guaranteed'],
    ['<b>2-Attribute Relation</b>', 'Always in 3NF', 'Always in BCNF'],
    ['<b>Redundancy</b>', 'Minor redundancy possible (prime RHS)', 'Zero FD-driven redundancy'],
  ],
)}

<!--pb-->
${h3(5, 'Indexing, B/B⁺-Trees & Hashing')}
${C(r`<p>Disk I/O dominates query cost. A database stores fixed/variable-length records inside disk blocks of size $B$. Indexes map search keys to block addresses (sparse) or record pointers (dense) to cut disk accesses from $O(N)$ to $O(\log_p N)$ or $O(1)$.</p>`)}
${bento(
  span(6, F('Blocking Factor & Data File Blocks', r`$bfr = \left\lfloor \dfrac{B}{R} \right\rfloor,\qquad b = \left\lceil \dfrac{n}{bfr} \right\rceil$`, r`$B$ = block size, $R$ = record size, $n$ = #records`)),
  span(6, F('B⁺-Tree Internal & Leaf Node Order', r`$pP_b + (p-1)K \le B,\qquad p_L(K+P_r)+P_b \le B$`, r`$P_b$ = block ptr, $P_r$ = record ptr, $K$ = key size`)),
  span(6, F('B-Tree Internal Node Order (with Data Ptr)', r`$pP_b + (p-1)(K+P_r) \le B$`, r`stores record ptrs in internal nodes $\Rightarrow$ smaller order $p$`)),
  span(6, F('Min Keys / Ptrs (Non-Root Node of Order p)', r`$\text{Ptrs} \ge \lceil p/2 \rceil,\qquad \text{Keys} \ge \lceil p/2 \rceil - 1$`, r`root needs $\ge 2$ ptrs ($\ge 1$ key) unless it is a leaf`)),
)}
${MAP('B⁺-Tree Structure & Linked Leaf Chain', G.btreeFlow, 'Internal nodes store only keys and block pointers (higher fanout → shorter tree). All data pointers live in leaves linked sequentially for fast range scans.')}
${T('Index Types — Dense vs Sparse & Disk Access',
  ['Index Type', 'File Ordering & Key', 'Dense / Sparse', '#Index Entries'],
  [
    ['<b>Primary Index</b>', 'Sorted on ordering <b>key</b>', '<b>Sparse</b> (1 per block)', '$b$ (number of data blocks)'],
    ['<b>Clustering Index</b>', 'Sorted on ordering <b>non-key</b>', '<b>Sparse</b> (1 per distinct val)', '$\\#$distinct key values'],
    ['<b>Secondary Index</b>', 'Unsorted file (any field)', '<b>Dense</b> (1 per record)', '$n$ (number of records)'],
    ['<b>B⁺-Tree Index</b>', 'Balanced multi-level', 'Leaf dense or sparse', 'Range queries scan leaf chain'],
    ['<b>Hash Index</b>', 'Hash buckets (equality)', '<b>Dense</b> (in general)', 'Poor for range queries; $O(1)$ point lookup'],
  ],
)}
${grid(2,
  DEF('Static vs Extendible Hashing', r`<b>Static:</b> fixed buckets $h(k)=k\bmod M$; overflow chains degrade performance. <b>Extendible (Dynamic):</b> directory of $2^d$ pointers (global depth $d$), each bucket has local depth $l\le d$. On overflow: if $l\lt d$, split bucket &amp; increment $l$; if $l=d$, double directory ($d\leftarrow d+1$).`),
  DEF('Linear Hashing', r`Avoids directory doubling. Splits buckets in round-robin order using $h_i(k)=k\bmod(2^i M)$ and $h_{i+1}(k)=k\bmod(2^{i+1} M)$ with a <code>next</code> split pointer whenever load factor exceeds threshold.`),
)}

<!--pb-->
${h3(6, 'Transactions & Concurrency Control (30 PYQs)')}
${C(r`<p>A <b>transaction</b> is a logical unit of work satisfying <b>ACID</b>: <b>Atomicity</b> (all-or-nothing, recovery mgr), <b>Consistency</b> (preserves invariants, app/DBMS), <b>Isolation</b> (concurrent = serial, concurrency mgr), and <b>Durability</b> (survives crashes, recovery mgr).</p>`)}
${MAP('Transaction State Transition Diagram', G.txStateFlow, 'A transaction is only guaranteed durable after entering the Committed state (commit record flushed to stable WAL storage).')}
${grid(2,
  DEF('Conflict Operations & Precedence Graph', r`Two operations conflict iff they belong to <b>different transactions</b>, access the <b>same data item</b>, and <b>at least one is a WRITE</b> ($R\text{-}W$, $W\text{-}R$, $W\text{-}W$). Draw edge $T_i\to T_j$ if $T_i$ performs a conflicting op before $T_j$. Schedule is <b>Conflict Serializable $\iff$ graph is acyclic (DAG)</b>.`),
  DEF('View Serializability (VSR)', r`Two schedules $S, S'$ are view equivalent iff they have the same: (1) <b>initial reads</b>, (2) <b>reads-from</b> pairs, and (3) <b>final writes</b>. Testing VSR is <b>NP-complete</b> (when blind writes exist). Every CSR schedule is VSR; without blind writes, CSR $\equiv$ VSR.`),
)}
${MAP('Schedule Hierarchy: Recoverability & Serializability', G.scheduleClasses, 'Strict 2PL guarantees both Conflict Serializability AND Strictness (hence cascadeless and recoverable).')}
${T('Concurrency Anomalies & 2PL Variants',
  ['Anomaly / Protocol', 'Definition / Rule', 'Prevented / Guarantees'],
  [
    ['<b>Dirty Read (W-R)</b>', '$T_2$ reads uncommitted write of $T_1$, which later aborts', 'Prevented by <b>Read Committed</b> / ACA'],
    ['<b>Unrepeatable Read (R-W)</b>', '$T_1$ reads $X$ twice; $T_2$ updates &amp; commits in between', 'Prevented by <b>Repeatable Read</b>'],
    ['<b>Phantom Read</b>', '$T_1$ re-runs range query; $T_2$ inserts new matching row', 'Prevented by <b>Serializable</b> (index locks)'],
    ['<b>Lost Update (W-W)</b>', '$T_1, T_2$ both read $X$, update independently; one overwrites', 'Prevented by locking / atomic ops'],
    ['<b>Basic 2PL</b>', 'Growing (acquire) then Shrinking (release) phase', 'CSR only; <b>NOT</b> deadlock-free or ACA'],
    ['<b>Conservative 2PL</b>', 'Acquire <b>all</b> locks before starting execution', 'CSR + <b>Deadlock-free</b>'],
    ['<b>Strict 2PL</b>', 'Hold all <b>X-locks</b> until commit/abort', 'CSR + <b>Strict</b> (no cascading rollback)'],
    ['<b>Rigorous 2PL</b>', 'Hold all <b>S- &amp; X-locks</b> until commit/abort', 'CSR + Strict + commit order = serial order'],
  ],
)}
${grid(2,
  DEF('Timestamp Ordering & Thomas Write Rule', r`Each $T_i$ gets unique timestamp $TS(T_i)$. For $W_i(X)$: if $TS(T_i)\lt R\text{-}TS(X)$, abort $T_i$. If $TS(T_i)\lt W\text{-}TS(X)$: Basic TO aborts $T_i$; <b>Thomas Write Rule</b> simply ignores the obsolete write (may allow non-CSR but VSR schedules).`),
  DEF('Deadlock Prevention & WAL Recovery', r`<b>Wait-Die (non-preemptive):</b> older waits, younger dies. <b>Wound-Wait (preemptive):</b> older wounds younger, younger waits. <b>WAL (Write-Ahead Logging):</b> write log record to disk <i>before</i> modifying data page. Recovery: <b>Undo</b> uncommitted, <b>Redo</b> committed tx.`),
)}

<!--pb-->
${h3(7, 'Worked Examples (GATE CS PYQ Archetypes)')}
${ex('Ex 1 · TRC to Relational Algebra Equivalence (GATE CS 2026 Set 1)',
  r`<p>Given $R(P,Q)$ and $S(X,Y)$, simplify $E=\{\langle u\rangle \mid \exists v\,\exists w\,(\langle u,v\rangle\in R \land \langle v,w\rangle\in S)\}$.</p>
  <p><b>Thought Process:</b> The shared variable $v$ equates $R.Q$ with $S.X$ (an equijoin). The free variable is $u$, which corresponds to $R.P$. Variables $v, w$ are existentially quantified and projected out.</p>`,
  r`<b>Answer:</b> $\pi_{P}\bigl(R \bowtie_{Q=X} S\bigr)$ — Trap: do not include $Q$ or $Y$ in the projection.`)}

${ex('Ex 2 · Candidate Keys, 3NF & BCNF Check (Normalization)',
  r`<p>Consider $R(A,B,C,D)$ with $F=\{A\to B,\ B\to C,\ C\to D,\ D\to B\}$. Find all candidate keys and the highest normal form.</p>
  <p><b>Thought Process:</b> $A$ never appears on any RHS $\Rightarrow$ $A$ must be in every CK. Compute $A^+=\{A,B,C,D\}$, so <b>$A$ is the unique CK</b>. Prime attr: $\{A\}$. Non-prime: $\{B,C,D\}$. Now check each FD:</p>
  <p>$A\to B$ (SK $\checkmark$), $B\to C$ (neither SK nor prime RHS $\times$), $C\to D$ ($\times$), $D\to B$ ($\times$). Therefore $R$ violates 3NF.</p>`,
  r`<b>Answer:</b> Unique CK = $\{A\}$; highest NF = <b>2NF</b> (no partial dependency since CK has size 1, but transitive deps exist).`)}

${ex('Ex 3 · B⁺-Tree Internal Node Order (NAT)',
  r`<p>A B⁺-tree has block size $B=512\text{ B}$, search key $K=9\text{ B}$, block pointer $P_b=6\text{ B}$, and record pointer $P_r=7\text{ B}$. Find the maximum order $p$ of an <b>internal</b> node.</p>
  <p><b>Thought Process:</b> Internal nodes hold $p$ block pointers and $p-1$ keys (no record pointers): $6p + 9(p-1) \le 512 \implies 15p \le 521 \implies p \le 34.73$.</p>`,
  r`<b>Answer:</b> $p = 34$ (always take <b>floor</b>; max keys per internal node $= 33$).`)}

${ex('Ex 4 · SQL NOT IN with NULL Trap (NAT / MCQ)',
  r`<p>Table $T_1(x)$ has rows $\{1, 2, 3\}$. Table $T_2(y)$ has rows $\{2, \text{NULL}\}$. How many rows does <code>SELECT x FROM T1 WHERE x NOT IN (SELECT y FROM T2)</code> return?</p>
  <p><b>Thought Process:</b> For $x=1$: $1\ne 2 \land 1\ne \text{NULL} \equiv \text{TRUE}\land \text{UNKNOWN} = \text{UNKNOWN}$. Same for $x=3$. For $x=2$: FALSE. <code>WHERE</code> only emits TRUE rows.</p>`,
  r`<b>Answer:</b> <b>0 rows</b>. Fix: use <code>NOT EXISTS</code> or filter <code>WHERE y IS NOT NULL</code>.`)}

${ex('Ex 5 · Conflict Serializability & Precedence Graph (MSQ)',
  r`<p>Schedule $S$: $R_1(X),\, R_2(X),\, W_1(X),\, W_2(Y),\, W_1(Y)$. Is $S$ conflict serializable?</p>
  <p><b>Thought Process:</b> Find conflicting pairs: $R_2(X)\to W_1(X)$ gives edge $T_2\to T_1$. $W_2(Y)\to W_1(Y)$ gives edge $T_2\to T_1$. No $T_1\to T_2$ edge exists, so the graph is acyclic.</p>`,
  r`<b>Answer:</b> <b>YES</b>, conflict serializable; equivalent serial order is $T_2 \to T_1$.`)}

${h3(8, 'Last-Minute Checklist')}
${PTS('GATE CS Databases — Rapid Exam Checks', [
  r`<b>ER Mapping:</b> Min tables = strong + weak + M:N + multivalued attrs. Put 1:1 FK on the total participation side.`,
  r`<b>RA &amp; Calculus:</b> $\pi$ deduplicates; division = “for all”; safe TRC $\equiv$ safe DRC $\equiv$ RA.`,
  r`<b>SQL:</b> Evaluation order is FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. Watch <code>NOT IN</code> + NULL.`,
  r`<b>Normalization:</b> 3NF = lossless + dep.-preserving. BCNF = lossless only. Check $(R_1\cap R_2)^+$ for binary lossless join.`,
  r`<b>Indexing:</b> Primary/clustering = sparse; secondary/hash = dense. Internal B⁺-tree uses block ptrs only; floor the order $p$.`,
  r`<b>Transactions:</b> Acyclic precedence graph $\iff$ CSR. Strict 2PL = CSR + Strict (no cascading abort). WAL = log before page write.`,
])}

{{CTA}}`
