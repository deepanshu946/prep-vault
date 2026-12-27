// GATE CS: Programming & Data Structures (cs/programming-data-structures)
// Build and lint: node tools/notes/build_sheet.mjs cs/programming-data-structures --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-programming-data-structures.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS revision guide for Programming & Data Structures (257 PYQs, 2010–2026): C pointers, arrays, recursion, storage classes and memory layout; stacks, queues, linked lists, and infix/postfix evaluation; binary trees, BSTs, AVL rotations, and binary heaps; hashing with chaining and open addressing; graph representations, BFS, and DFS.',
  refs: ['GATE CS Official Syllabus', 'Kernighan & Ritchie · The C Programming Language', 'CLRS · Introduction to Algorithms'],
  scope: 'programming-in-c (103) · trees (50) · arrays-stacks-queues (42) · hashing (24) · graphs-ds (23) · linked-lists (15).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '257 PYQs (2010–2026)'],
  ['Subtopic Split', 'C 40% · Trees 19% · Linear 22% · Hash/Graph 18%'],
  ['Format', '147 MCQ · 97 NAT · 13 MSQ'],
  ['Syllabus', 'GATE CS Core'],
])}
${MAP('Big-Picture Concept Map — Programming & Data Structures', G.conceptMap, 'C programming foundations (pointers, recursion, dynamic memory) directly power linear DS, trees/heaps, hash tables, and graph traversals.')}

${h3(1, 'Programming in C — Types, Operators & Precedence')}
${C(r`<p><b>Programming in C</b> is the single largest subtopic in GATE CS PDS (103/257 PYQs). Most NAT/MCQ questions test exact <b>operator precedence</b>, <b>short-circuit evaluation</b>, <b>integer promotion</b>, <b>pointer arithmetic</b>, and <b>recursion tracing</b>.</p>`)}
${T('C Operator Precedence & Associativity (High → Low)',
  ['Level', 'Operators', 'Associativity', 'GATE Exam Trap'],
  [
    ['1 (Postfix)', r`<code>() [] -> . ++ --</code>`, 'L → R', 'Postfix <code>p++</code> returns old value, then increments'],
    ['2 (Unary)', r`<code>++ -- * & ! ~ sizeof (type)</code>`, 'R → L', '<code>*p++</code> parses as <code>*(p++)</code>, NOT <code>(*p)++</code>'],
    ['3 (Mul/Shift)', r`<code>* / %</code> then <code>+ -</code> then <code>&lt;&lt; &gt;&gt;</code>`, 'L → R', 'Negative integer division truncates toward zero in C99+'],
    ['4 (Rel/Eq)', r`<code>&lt; &lt;= &gt; &gt;=</code> then <code>== !=</code>`, 'L → R', '<code>a == b == c</code> evaluates left-to-right: <code>(a==b)==c</code>'],
    ['5 (Bitwise)', r`<code>&amp;</code> then <code>^</code> then <code>|</code>`, 'L → R', '<code>==</code> binds tighter than <code>&amp;</code>: write <code>(x&amp;1)==0</code>'],
    ['6 (Logical)', r`<code>&amp;&amp;</code> then <code>||</code> then <code>?:</code>`, 'L → R (<code>?:</code> R → L)', 'Short-circuit: RHS skipped if LHS determines result'],
    ['7 (Assign)', r`<code>= += -= *= /= %=</code> then <code>,</code>`, 'R → L (<code>,</code> L → R)', 'Comma operator evaluates left-to-right, yields rightmost value'],
  ],
)}
${bento(
  span(6, F('Pointer Arithmetic Scaling', r`$\mathrm{addr}(p+k)=\mathrm{addr}(p)+k\cdot\mathrm{sizeof}(*p)$`, r`adding 1 jumps by element size, never 1 byte`)),
  span(6, F('2D Array Row-Major Address', r`$\mathrm{addr}(A[i][j])=B+(i\cdot C + j)\cdot w$`, r`where $C$ = columns, $w$ = element size in bytes`)),
)}
${grid(2,
  DEF('Dangling vs Wild vs NULL Pointer', r`<b>NULL</b> points to address 0 (safe sentinel). <b>Wild</b> pointer is uninitialized (indeterminate address). <b>Dangling</b> pointer still holds the address of freed/out-of-scope memory (e.g., returning address of a local non-static variable).`),
  box('trap', 'Trap — Array Name Decay & sizeof', r`<p>Inside <code>main</code>, <code>sizeof(arr)</code> is total bytes (<code>n·sizeof(elem)</code>). Once passed to a function <code>f(int arr[])</code>, <code>arr</code> decays to <code>int*</code>, so <code>sizeof(arr)</code> returns pointer size (4 or 8 bytes).</p>`),
)}

<!--pb-->
${h3(2, 'C Memory Layout, Storage Classes & Recursion')}
${C(r`<p>Understanding where variables live determines their <b>lifetime</b>, <b>default initial value</b>, and <b>scope</b>. Static variables persist across recursive calls, making them a favorite GATE CS NAT trap.</p>`)}
${MAP('C Process Memory Layout', G.cMemoryLayout, 'Stack grows downward toward the Heap; static and global variables occupy fixed Data/BSS segments for the entire program lifetime.')}
${T('C Storage Classes Summary',
  ['Class', 'Storage Segment', 'Default Value', 'Scope', 'Lifetime'],
  [
    ['<code>auto</code>', 'Stack', 'Garbage (indeterminate)', 'Block', 'Block exit'],
    ['<code>register</code>', 'CPU register (hint)', 'Garbage', 'Block', 'Block exit (cannot use <code>&amp;</code>)'],
    ['<code>static</code> (local)', 'Data / BSS', '<code>0</code>', 'Block', 'Entire program'],
    ['<code>static</code> (global)', 'Data / BSS', '<code>0</code>', 'File (internal linkage)', 'Entire program'],
    ['<code>extern</code>', 'Data / BSS', '<code>0</code>', 'Program-wide', 'Entire program'],
  ],
)}
${grid(2,
  STEPS('Recursion & Static Variable Tracing Rule', [
    r`Draw an activation tree/stack frame for each call with its own <b>local parameters</b>.`,
    r`Keep a <b>single shared box</b> for every <code>static</code> or global variable.`,
    r`Distinguish <b>pre-call work</b> (before recursive call) from <b>post-call work</b> (unwinding).`,
    r`For tail recursion, only the final return value matters; non-tail adds/prints on return.`,
  ]),
  box('key', 'Key Idea — Function Pointer & Array of Pointers', r`<p><code>int (*p)[4]</code> is a <b>pointer to an array of 4 ints</b> (<code>p+1</code> skips <code>4·sizeof(int)</code>).<br><code>int *p[4]</code> is an <b>array of 4 int pointers</b>.<br><code>int (*fp)(int,int)</code> is a <b>pointer to function</b>.</p>`),
)}

${grid(2,
  DEF('Call-by-Value vs Simulated Call-by-Reference', r`C is strictly <b>call-by-value</b>. Passing a pointer <code>&amp;x</code> copies the address by value, allowing the callee to mutate <code>x</code> via dereferencing (<code>*p</code>).`),
  box('trap', 'Trap — String Literals vs Char Arrays', r`<p><code>char *s = "hi";</code> points to read-only memory — modifying <code>s[0]</code> is UB (segfault).<br><code>char s[] = "hi";</code> copies characters onto the stack — safe to mutate.</p>`),
)}

<!--pb-->
${h3(3, 'Arrays, Stacks & Queues (42 PYQs)')}
${C(r`<p><b>Arrays</b> provide $O(1)$ random access with contiguous memory. <b>Stacks</b> (LIFO) and <b>Queues</b> (FIFO) restrict access to endpoints, enabling expression parsing, backtracking, BFS, and buffering.</p>`)}
${MAP('Infix → Postfix Conversion & Evaluation Pipeline', G.stackQueueFlow, 'Shunting-yard uses an operator stack (LIFO) to emit Reverse Polish Notation (RPN), evaluated in one left-to-right pass.')}
${bento(
  span(6, F('Circular Queue (Size $N$) Full & Empty', r`$\text{Empty: }f=-1,\quad \text{Full: }(r+1)\bmod N=f$`, r`with 1 wasted slot, max elements $= N-1$`)),
  span(6, F('Catalan Number — Valid Stack Permutations', r`$C_n=\dfrac{1}{n+1}\binom{2n}{n}$`, r`for $n$ elements pushed $1,2,\dots,n$ in order`)),
  span(6, F('Lower-Triangular Matrix Index (0-based)', r`$\mathrm{idx}(i,j)=\dfrac{i(i+1)}{2}+j\quad (i\ge j)$`, r`total non-zero elements $= n(n+1)/2$`)),
  span(6, F('Queue Size Using Two Stacks', r`$\text{Amortized }O(1)\text{ per enqueue/dequeue}$`, r`transfer $S_1\to S_2$ only when $S_2$ is empty`)),
)}
${T('Stack & Queue Core Operations Complexity',
  ['Data Structure', 'Access', 'Push / Enqueue', 'Pop / Dequeue', 'Classic GATE Application'],
  [
    ['Array (unsorted)', r`$O(1)$`, r`$O(1)$ end / $O(n)$ mid`, r`$O(n)$ mid`, 'Direct indexing, cache locality'],
    ['Stack (LIFO)', r`$O(n)$`, r`$O(1)$`, r`$O(1)$`, 'DFS, balanced parens, infix→postfix, recursion'],
    ['Queue (FIFO)', r`$O(n)$`, r`$O(1)$`, r`$O(1)$`, 'BFS, CPU scheduling, level-order traversal'],
    ['Deque', r`$O(n)$`, r`$O(1)$ both ends`, r`$O(1)$ both ends`, 'Sliding window maximum'],
  ],
)}

${grid(2,
  box('key', 'Key Idea — Postfix & Prefix Evaluation', r`<p><b>Postfix (RPN):</b> scan L→R, push operands; on binary op <code>op</code>, pop <code>b</code> then <code>a</code>, push <code>a op b</code>.<br><b>Prefix:</b> scan R→L, pop <code>a</code> then <code>b</code>, push <code>a op b</code>.</p>`),
  box('trap', 'Trap — Stack-Sortable Permutations', r`<p>For input $1,2,\dots,n$ through one stack, a permutation is <b>impossible</b> iff it contains a <b>312 pattern</b> (some $i\lt j\lt k$ with $p_i\gt p_k\gt p_j$). Total valid $=C_n$.</p>`),
)}

<!--pb-->
${h3(4, 'Linked Lists (15 PYQs)')}
${C(r`<p>Linked lists store elements in non-contiguous heap nodes connected by pointers. Insert/delete at a <b>known pointer</b> is $O(1)$, whereas random access by index is $O(n)$ due to sequential traversal.</p>`)}
${MAP('Singly Linked List Node & Pointer Structure', G.linkedListOps, 'Each node carries data and a next pointer; deleting or inserting after a given node pointer takes O(1) time without shifting elements.')}
${T('Linked List Variants Comparison',
  ['Variant', 'Ptrs/Node', 'Delete Given Node', 'Traverse Backward?', 'Tail → Head Link'],
  [
    ['<b>Singly (SLL)</b>', '1 (<code>next</code>)', r`$O(n)$ (need prev)*`, 'No', '<code>NULL</code>'],
    ['<b>Doubly (DLL)</b>', '2 (<code>prev, next</code>)', r`$O(1)$`, 'Yes', '<code>NULL</code>'],
    ['<b>Circular SLL (CSLL)</b>', '1 (<code>next</code>)', r`$O(n)$`, 'No', 'Points to <code>head</code>'],
    ['<b>Circular DLL (CDLL)</b>', '2 (<code>prev, next</code>)', r`$O(1)$`, 'Yes', '<code>head↔tail</code>'],
  ],
)}
${grid(2,
  DEF('O(1) Delete Trick (Non-Tail Node)', r`In an SLL with only pointer <code>p</code> to a non-tail node: copy <code>p-&gt;next-&gt;data</code> into <code>p-&gt;data</code>, bypass <code>p-&gt;next</code>, and <code>free</code> the bypassed node. Fails only if <code>p</code> is the last node.`),
  box('key', 'Key Idea — Fast & Slow Pointers (Floyd)', r`<p><b>Middle node:</b> advance <code>slow</code> by 1, <code>fast</code> by 2. When <code>fast</code> reaches end, <code>slow</code> is at middle.<br><b>Cycle detection:</b> if <code>slow == fast</code>, a loop exists in $O(n)$ time and $O(1)$ space.</p>`),
)}

${grid(2,
  box('key', 'Key Idea — Dynamic Memory & Pointer Safety', r`<p>Always check <code>malloc() != NULL</code>. Use <code>free(p); p = NULL;</code> to prevent dangling pointers. Freeing twice causes <b>double-free UB</b>; losing the only pointer to heap memory causes a <b>memory leak</b>.</p>`),
  box('trap', 'Trap — Empty Circular Linked List', r`<p>In a CSLL, maintaining a pointer to <b>tail</b> (instead of <code>head</code>) lets you insert at both head (<code>tail-&gt;next</code>) and tail in $O(1)$ time without traversing the list.</p>`),
)}

<!--pb-->
${h3(5, 'Binary Trees & Traversals (50 PYQs)')}
${C(r`<p><b>Trees</b> are the second highest-weight subtopic (50/257 PYQs). A binary tree is an acyclic connected graph where every node has at most two children (left and right). Counting formulas and traversal reconstruction appear almost every year.</p>`)}
${MAP('Example Binary Tree for Traversal Orders', G.traversalTree, 'Preorder: A B D E C F G · Inorder: D B E A F C G · Postorder: D E B F G C A · Level-order: A B C D E F G.')}
${bento(
  span(6, F('Strict / Full Binary Tree Leaf Count', r`$L = I + 1,\qquad n = 2I + 1$`, r`where $I$ = internal nodes (degree 2), $L$ = leaves`)),
  span(6, F('Max Nodes at Height $h$ (root $h=0$)', r`$n_{\max}=2^{h+1}-1,\qquad h_{\min}=\lfloor \log_2 n\rfloor$`, r`skewed tree gives $h_{\max}=n-1$`)),
  span(6, F('Null Pointers in $n$-Node Binary Tree', r`$\text{NULL links} = n + 1$`, r`used by threaded binary trees`)),
  span(6, F('Distinct Unlabelled Binary Trees', r`$T(n)=C_n=\dfrac{1}{n+1}\binom{2n}{n}$`, r`labelled trees $= n!\,C_n$`)),
)}
${VS(
  { title: 'Unique Tree Reconstruction', items: ['<b>Inorder + Preorder</b> → UNIQUE', '<b>Inorder + Postorder</b> → UNIQUE', '<b>Inorder + Level-order</b> → UNIQUE'] },
  { title: 'Ambiguous Pairs (Not Unique)', items: ['<b>Preorder + Postorder</b> → NOT unique in general', 'Exception: <b>Full binary tree</b> (every node has 0 or 2 children) IS unique from Pre + Post'] },
)}

${grid(2,
  DEF('Threaded Binary Tree', r`Replaces the $n+1$ wasted <code>NULL</code> links with <b>inorder predecessor</b> (left thread) and <b>inorder successor</b> (right thread) pointers, enabling $O(n)$ inorder traversal in $O(1)$ auxiliary stack space.`),
  box('key', 'Key Idea — Recursive Tree Metrics', r`<p><b>Height:</b> $1+\max(h_L,h_R)$ (empty $= -1$, leaf $= 0$).<br><b>Diameter:</b> longest path between any two nodes $= \max(d_L, d_R, h_L+h_R+2)$.<br><b>Leaves:</b> if empty → 0; if leaf → 1; else $L_L+L_R$.</p>`),
)}

<!--pb-->
${h3(6, 'Binary Search Trees (BST), AVL Trees & Heaps')}
${C(r`<p>A <b>BST</b> maintains the invariant <code>left &lt; root &lt; right</code>, so its <b>inorder traversal is always sorted</b>. An <b>AVL tree</b> enforces height balance $|BF|\le 1$ at every node to guarantee $O(\log n)$ height.</p>`)}
${MAP('AVL Balance-Factor Rotation Decision Map', G.avlRotations, 'BF = height(left) − height(right). Single rotations fix straight imbalances (LL, RR); double rotations fix zig-zag imbalances (LR, RL).')}
${bento(
  span(6, F('BST Average vs Worst-Case Height', r`$h_{\text{avg}}=O(\log n),\qquad h_{\text{worst}}=O(n)$`, r`sorted insertion degenerates BST into a linked list`)),
  span(6, F('AVL Min Nodes of Height $h$', r`$N(h)=N(h-1)+N(h-2)+1$`, r`base: $N(0)=1,\ N(1)=2 \implies h\lt 1.44\log_2(n+2)$`)),
  span(6, F('Binary Heap Array Indices (0-based)', r`$\text{left}=2i+1,\ \text{right}=2i+2,\ \text{parent}=\lfloor(i-1)/2\rfloor$`, r`Build-Heap (bottom-up heapify) runs in $O(n)$`)),
  span(6, F('Complete Tree Internal Nodes & Leaves', r`$\text{Internal}=\lfloor n/2\rfloor,\qquad \text{Leaves}=\lceil n/2\rceil$`, r`in min-heap, max element is always in a leaf`)),
)}
${grid(2,
  DEF('BST Deletion (3 Cases)', r`1) <b>Leaf</b>: remove directly.<br>2) <b>One child</b>: replace node with its child.<br>3) <b>Two children</b>: replace key with <b>inorder successor</b> (min of right subtree) or <b>inorder predecessor</b> (max of left subtree), then delete that node.`),
  box('trap', 'Trap — Min-Heap Search & Max Element', r`<p>Finding the <b>minimum</b> in a min-heap is $O(1)$ (root). Finding the <b>maximum</b> requires checking all $\lceil n/2\rceil$ leaves → $O(n)$. Searching an arbitrary key is also $O(n)$.</p>`),
)}

${grid(2,
  DEF('BST Order Statistics & Predecessor/Successor', r`The <b>inorder successor</b> of node $x$ is: (a) the minimum node in $x$'s right subtree if it exists, or (b) the lowest ancestor for which $x$ lies in the left subtree. Both take $O(h)$ time.`),
  box('key', 'Key Idea — Heapify & Priority Queue Costs', r`<p><b>Insert:</b> append + sift-up → $O(\log n)$.<br><b>Extract-Min/Max:</b> swap root with last, pop, sift-down → $O(\log n)$.<br><b>Build-Heap:</b> sift-down from $\lfloor n/2\rfloor-1$ down to $0$ → $O(n)$.</p>`),
)}

<!--pb-->
${h3(7, 'Hashing & Collision Resolution (24 PYQs)')}
${C(r`<p>Hashing maps keys from a large universe $U$ into table slots $\{0,\dots,m-1\}$ via a hash function $h(k)$. Load factor is $\alpha = n/m$ (average keys per slot). Under <b>simple uniform hashing</b>, operations run in $O(1+\alpha)$ expected time.</p>`)}
${MAP('Collision Resolution Taxonomy', G.hashingMap, 'Separate chaining stores collisions in linked lists outside the table (α can exceed 1); open addressing probes inside the table (α ≤ 1).')}
${bento(
  span(6, F('Chaining Expected Probes ($\alpha=n/m$)', r`$\text{Unsucc: }1+\alpha,\qquad \text{Succ: }1+\dfrac{\alpha}{2}$`, r`worst case (all keys collide): $\Theta(n)$`)),
  span(6, F('Open Addressing Probe Bound', r`$\text{Unsucc: }\dfrac{1}{1-\alpha},\qquad \text{Succ: }\dfrac{1}{\alpha}\ln\dfrac{1}{1-\alpha}$`, r`uniform hashing assumption ($\alpha \lt 1$)`)),
)}
${T('Open Addressing Probing Schemes',
  ['Method', 'Probe Sequence $h(k,i)$', 'Clustering Type', 'Full-Cycle Condition'],
  [
    ['<b>Linear Probing</b>', r`$(h(k)+i)\bmod m$`, 'Primary clustering (runs merge)', 'Always visits all $m$ slots'],
    ['<b>Quadratic Probing</b>', r`$(h(k)+c_1 i+c_2 i^2)\bmod m$`, 'Secondary clustering', r`Prime $m$ and $\alpha \le 0.5$`],
    ['<b>Double Hashing</b>', r`$(h_1(k)+i\cdot h_2(k))\bmod m$`, 'Minimal clustering', r`$\gcd(h_2(k),m)=1,\ h_2(k)\neq 0$`],
  ],
)}

${grid(2,
  box('key', 'Key Idea — Good Hash Function Properties', r`<p><b>Division method:</b> $h(k)=k\bmod m$. Choose $m$ to be a <b>prime</b> not close to a power of 2 or 10 to avoid clustering on patterned keys. <b>Multiplication method:</b> $h(k)=\lfloor m\cdot(kA\bmod 1)\rfloor$ with $A\approx 0.618$.</p>`),
  box('trap', 'Trap — Deletion in Open Addressing', r`<p>Never reset a deleted slot to <code>EMPTY</code> — doing so breaks future probe chains for keys inserted after it. Mark it with a special <b>tombstone (<code>DELETED</code>)</b> sentinel that search skips over and insert can reuse.</p>`),
)}

<!--pb-->
${h3(8, 'Graphs DS, BFS, DFS & Complexity Curves (23 PYQs)')}
${C(r`<p>A graph $G=(V,E)$ models pairwise relationships. Choosing between an <b>adjacency matrix</b> ($O(V^2)$ space) and an <b>adjacency list</b> ($O(V+E)$ space) depends on graph density. Both BFS and DFS run in $O(V+E)$ on adjacency lists.</p>`)}
${MAP('Asymptotic Time Complexity Growth Curves', G.complexityPlot, 'Compare growth rates across DS operations: O(1) hashing, O(log n) AVL/BST search, O(n) linear scan, O(n log n) merge/heap sort, O(n²) nested loops.')}
${T('BFS vs DFS Comparison',
  ['Property', 'BFS (Breadth-First Search)', 'DFS (Depth-First Search)'],
  [
    ['Auxiliary DS', 'Queue (FIFO)', 'Stack (LIFO) / Recursion'],
    ['Time (Adj List / Matrix)', r`$O(V+E)$ / $O(V^2)$`, r`$O(V+E)$ / $O(V^2)$`],
    ['Shortest Path (Unweighted)', '<b>Yes</b> (guarantees min edges)', 'No'],
    ['Edge Classification (Directed)', 'Tree & Cross edges (no back)', 'Tree, Back, Forward, Cross'],
    ['Cycle Detection', 'Undirected: non-parent visited', 'Directed: presence of <b>Back Edge</b>'],
    ['Key Applications', 'Shortest path, bipartiteness', 'Topological sort, SCC, articulation pts'],
  ],
)}
${DIMCHK('Handshaking Lemma & Connected Graph Bounds', [
  r`For any undirected graph: $\sum_{v\in V}\deg(v)=2|E|$ (the number of odd-degree vertices is always even).`,
  r`Connected graph: $|E|\ge |V|-1$. Tree: $|E|=|V|-1$ (acyclic and connected).`,
])}

${grid(2,
  box('key', 'Key Idea — Topological Sort & DAGs', r`<p>A directed graph has a valid <b>topological ordering</b> iff it is a <b>DAG</b> (Directed Acyclic Graph). Compute via DFS reverse finish times or Kahn's BFS in-degree algorithm in $O(V+E)$.</p>`),
  box('trap', 'Trap — Undirected Graph DFS Edge Types', r`<p>An undirected graph has <b>NO forward or cross edges</b> in DFS — every non-tree edge is strictly a <b>back edge</b>, which signals a cycle.</p>`),
)}

<!--pb-->
${h3(9, 'Worked Examples (PYQ-Style)')}
${ex('Example 1 — C Pointers & Dereferencing (GATE CS 2026 S2 Pattern)',
  r`<p>Trace: <code>int *ptr, a=5, b=11, c=20; ptr=&amp;a; *ptr=c; ptr=&amp;c; a=*(&amp;b); c=*ptr-a; printf("%d", c);</code></p>
     <p><b>Step-by-step:</b> <code>*ptr=c</code> sets <code>a=20</code>. Then <code>ptr=&amp;c</code> points <code>ptr</code> to <code>c</code> (20). Next <code>a=*(&amp;b)</code> sets <code>a=11</code>. Finally <code>c = *ptr - a = 20 - 11 = 9</code>.</p>`,
  'Output: 9')}
${ex('Example 2 — Recursive Functions (GATE CS 2026 S1 Pattern)',
  r`<p>Given <code>bar(n): if(n==1) return 0; else return 1+bar(n/2);</code> and <code>foo(n): if(n==1) return 1; else return 1+foo(bar(n));</code>. Find smallest positive integer <code>n</code> such that <code>foo(n) == 5</code>.</p>
     <p><b>Thought process:</b> <code>bar(n) = ⌊log₂ n⌋</code>. Work backwards from <code>foo = 1</code> at <code>1</code>:<br>
     <code>foo(1)=1</code> → <code>bar(n)=1 ⇒ n_min=2</code> (<code>foo=2</code>) → <code>bar(n)=2 ⇒ n_min=4</code> (<code>foo=3</code>) → <code>bar(n)=4 ⇒ n_min=16</code> (<code>foo=4</code>) → <code>bar(n)=16 ⇒ n_min=2¹⁶=65536</code> (<code>foo=5</code>).</p>`,
  'Smallest n = 65536')}
${ex('Example 3 — Hashing with Separate Chaining (GATE CS 2026 S2 Pattern)',
  r`<p>Insert keys <code>5, 28, 19, 15, 26, 33, 12, 17, 10</code> into a hash table with <code>h(k) = k mod 9</code> and chaining. Find the longest chain length.</p>
     <p><b>Buckets:</b> <code>5→5, 28→1, 19→1, 15→6, 26→8, 33→6, 12→3, 17→8, 10→1</code>.<br>
     Counts: bucket 1 has <code>{28,19,10}</code> (length 3); bucket 6 has <code>{15,33}</code> (2); bucket 8 has <code>{26,17}</code> (2); buckets 3,5 have 1 each.</p>`,
  'Longest chain length = 3')}
${ex('Example 4 — Stack & Queue Valid Output Sequences',
  r`<p>Elements <code>1,2,3</code> arrive in order and are pushed onto a stack <code>S</code>. How many output permutations are possible? Which permutation is impossible?</p>
     <p><b>Formula:</b> Catalan number $C_3=\frac{1}{4}\binom{6}{3}=\frac{20}{4}=5$. Only <code>3, 1, 2</code> is impossible (push 1,2,3 → pop 3 leaves 2 on top of 1, so 1 cannot exit before 2).</p>`,
  '5 valid permutations; 3,1,2 impossible')}
${ex('Example 5 — Binary Tree Leaves & Null Links',
  r`<p>A strict binary tree (every node has 0 or 2 children) has 19 leaf nodes. How many total nodes and how many NULL child pointers does it contain?</p>
     <p><b>Formulas:</b> $I = L - 1 = 18$. Total nodes $n = L + I = 37$. NULL pointers $= n + 1 = 38$.</p>`,
  'Total nodes = 37 · NULL pointers = 38')}
${ex('Example 6 — AVL Tree Minimum Nodes',
  r`<p>What is the minimum number of nodes in an AVL tree of height $h=4$ (single node has height $0$)?</p>
     <p><b>Recurrence:</b> $N(0)=1,\ N(1)=2,\ N(2)=4,\ N(3)=7,\ N(4)=7+4+1=12$.</p>`,
  'Minimum nodes = 12')}
${box('key', 'Key Idea — Fast Check for Recursion & Pointer NATs', r`<p>Always trace the <b>base case</b> first, then $n=2,3,4$ to spot the closed form ($\lfloor\log_2 n\rfloor$, $n!$, Fibonacci, or Catalan). Verify pointer aliasing before writing any arithmetic result.</p>`)}

<!--pb-->
${h3(10, 'Quick Complexity Reference & Last-Minute Checklist')}
${T('Master Time & Space Complexity Cheat Table',
  ['Data Structure / Algorithm', 'Search (Avg / Worst)', 'Insert (Avg / Worst)', 'Delete (Avg / Worst)', 'Space'],
  [
    ['Sorted Array (Binary Search)', r`$O(\log n)$ / $O(\log n)$`, r`$O(n)$ / $O(n)$`, r`$O(n)$ / $O(n)$`, r`$O(n)$`],
    ['Singly Linked List', r`$O(n)$ / $O(n)$`, r`$O(1)$ head / $O(n)$`, r`$O(1)$ head / $O(n)$`, r`$O(n)$`],
    ['Binary Search Tree (BST)', r`$O(\log n)$ / $O(n)$`, r`$O(\log n)$ / $O(n)$`, r`$O(\log n)$ / $O(n)$`, r`$O(n)$`],
    ['AVL Tree', r`$O(\log n)$ / $O(\log n)$`, r`$O(\log n)$ / $O(\log n)$`, r`$O(\log n)$ / $O(\log n)$`, r`$O(n)$`],
    ['Binary Heap', r`$O(n)$ / $O(n)$`, r`$O(\log n)$ / $O(\log n)$`, r`$O(\log n)$ / $O(\log n)$`, r`$O(n)$`],
    ['Hash Table (Chaining)', r`$O(1+\alpha)$ / $O(n)$`, r`$O(1)$ / $O(1)$`, r`$O(1+\alpha)$ / $O(n)$`, r`$O(n+m)$`],
  ],
)}
${PTS('Last-Minute Exam Checklist', [
  '<b>C Pointers:</b> Trace <code>*p++</code> as <code>*(p++)</code>; remember array decay in function parameters.',
  '<b>Static/Global Vars:</b> Shared single memory slot across all recursive calls — initialized to 0.',
  '<b>Trees:</b> Inorder of BST is sorted; Pre + Post only uniquely identifies a <b>full</b> binary tree.',
  r`<b>AVL:</b> $|BF|\le 1$; minimum nodes follow $N(h)=N(h-1)+N(h-2)+1$.`,
  '<b>Heaps:</b> Build-Heap is $O(n)$ (bottom-up); max in min-heap is always at a leaf.',
  r`<b>Hashing:</b> Chaining allows $\alpha\gt 1$; open addressing requires $\alpha\le 1$ and double hashing needs $\gcd(h_2,m)=1$.`,
  '<b>Graphs:</b> BFS gives unweighted shortest paths; DFS back edge iff directed graph has a cycle.',
])}
{{CTA}}`
