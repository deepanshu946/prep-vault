// GATE CS: Algorithms (cs/algorithms) — 84 PYQs (2010–2026)
// Build & lint: node tools/notes/build_sheet.mjs cs/algorithms --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-algorithms.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS revision sheet for Algorithms (84 PYQs, 2010–2026): asymptotic complexity and growth-rate ranking, recurrences and the Master Theorem, searching/sorting and Ω(n log n) lower bounds, divide-and-conquer, graph traversals (BFS/DFS, timestamps, topological sort, SCC), MST (Kruskal, Prim, DSU), shortest paths (DAG, Dijkstra, Bellman-Ford, Floyd-Warshall, Johnson), greedy algorithms, and dynamic programming.',
  refs: ['GATE CS Official Syllabus', 'Cormen, Leiserson, Rivest & Stein (CLRS) · 4th Ed.', 'Kleinberg & Tardos · Algorithm Design'],
  scope: 'asymptotic complexity (27 PYQs) · graph algorithms (40 PYQs) · searching & sorting (10 PYQs) · dynamic programming (3) · divide & conquer (3) · greedy (1).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (84 PYQs · 2010–2026)'],
  ['PYQ Split', 'Graphs 48% · Asymptotics 32% · Sort 12% · DP/D&C/Greedy 8%'],
  ['Format', '54 MCQ · 20 NAT · 10 MSQ'],
  ['Key Focus', 'DFS/BFS timestamps · MST · Shortest paths · Recurrences'],
])}
${MAP('Big-Picture Concept Map — GATE CS Algorithms', G.conceptMap, 'How asymptotic bounds and recurrence solving underpin sorting, divide-and-conquer, graph algorithms, greedy, and dynamic programming.')}

${h3(1, 'Asymptotic Complexity & Growth Rates (27 PYQs)')}
${C(r`<p>Asymptotic notations describe how a function $f(n)$ grows as $n\to\infty$, ignoring constant factors and lower-order terms. Use <b>limit tests</b> for rapid GATE ranking questions.</p>`)}
${bento(
  span(4, F('Big-O (Upper Bound)', r`$0 \le f(n) \le c\,g(n),\ \forall n \ge n_0$`, r`worst-case / at most`)),
  span(4, F('Big-Ω (Lower Bound)', r`$0 \le c\,g(n) \le f(n),\ \forall n \ge n_0$`, r`best-case / at least`)),
  span(4, F('Big-Θ (Tight Bound)', r`$c_1 g(n) \le f(n) \le c_2 g(n)$`, r`iff $f=O(g)$ and $f=\Omega(g)$`)),
  span(6, F('Little-o & Little-ω (Strict)', r`$\lim_{n\to\infty}\dfrac{f(n)}{g(n)}=0 \implies f=o(g)$`, r`limit $=\infty \implies f=\omega(g)$`)),
  span(6, F('Stirling & Log-Factorial', r`$\log(n!)=\Theta(n\log n)$`, r`$n!\approx \sqrt{2\pi n}\,(n/e)^n$`)),
)}
${MAP('Asymptotic Growth Rate Comparison Plot', G.asymptoticGrowthPlot, 'Visual hierarchy showing logarithmic, linear, linearithmic, quadratic, and exponential growth rates as n increases.')}
${T('Canonical Growth-Rate Hierarchy (Slowest → Fastest)',
  ['Class', 'Representative Functions', 'Note / GATE Trick'],
  [
    ['Constant / Log-log', r`$1,\ \log(\log n)$`, r`$\log^* n \ll \log\log n \ll \log n$`],
    ['Polylogarithmic', r`$\log n,\ (\log n)^k,\ 2^{\sqrt{\log n}}$`, r`$(\log n)^k = o(n^\varepsilon)$ for every $\varepsilon \gt 0$`],
    ['Sublinear / Linear', r`$\sqrt{n},\ n^{1/3},\ n,\ 2^{\log_2 n}$`, r`$2^{\log_2 n} = n$ (common GATE MCQ trap!)`],
    ['Linearithmic', r`$n\log n,\ \log(n!)$`, r`$\log(n!) = \Theta(n\log n)$ by Stirling`],
    ['Polynomial', r`$n^2,\ n^3,\ n^{\log n}$`, r`$n^k = o(n^{\log n})$ for every constant $k$`],
    ['Exponential / Factorial', r`$2^n,\ 3^n,\ n!,\ n^n$`, r`$2^n = o(n!)$ and $n! = o(n^n)$; $2^{n+1}=\Theta(2^n)$`],
  ],
)}
${grid(2,
  DEF('Useful Log & Sum Identities', r`$\sum_{i=1}^n i = \Theta(n^2)$ · $\sum_{i=1}^n \frac{1}{i} = \Theta(\log n)$ (Harmonic) · $\sum_{i=0}^{k} r^i = \Theta(r^k)$ for $r\gt 1$ · $a^{\log_b n} = n^{\log_b a}$.`),
  box('trap', 'Trap — Comparing Powers & Exponentials', r`<p>To compare $f(n)$ vs $g(n)$ with towers/exponents, take $\log$ of both sides (valid since $\log$ is strictly increasing). <b>Never</b> assume $f=O(g) \implies 2^f=O(2^g)$: e.g., $2n=O(n)$ but $2^{2n}=4^n \neq O(2^n)$.</p>`),
)}

<!--pb-->
${h3(2, 'Recurrence Relations & Master Theorem')}
${C(r`<p>Divide-and-conquer algorithms produce recurrences of the form $T(n)=aT(n/b)+f(n)$. Compare the driving function $f(n)$ against the leaf-work baseline $n^{\log_b a}$.</p>`)}
${bento(
  span(12, F('Master Theorem — Standard Form', r`$T(n)=a\,T(n/b)+f(n),\qquad a\ge 1,\ b\gt 1,\quad c_{\text{crit}}=\log_b a$`, r`compare $f(n)$ polynomially with $n^{c_{\text{crit}}}$`)),
  span(6, F('Case 1 (Leaves Dominate)', r`$f(n)=O(n^{c_{\text{crit}}-\varepsilon}) \implies T(n)=\Theta(n^{c_{\text{crit}}})$`, r`for some $\varepsilon\gt 0$`)),
  span(6, F('Case 3 (Root Dominates)', r`$f(n)=\Omega(n^{c_{\text{crit}}+\varepsilon}) \implies T(n)=\Theta(f(n))$`, r`if $af(n/b)\le cf(n),\ c\lt 1$`)),
  span(12, F('Case 2 (Balanced — Extended)', r`$f(n)=\Theta(n^{c_{\text{crit}}}\log^k n) \implies T(n)=\Theta(n^{c_{\text{crit}}}\log^{k+1} n)$`, r`for any $k\ge 0$`)),
)}
${MAP('Recursion Tree for T(n) = 2T(n/2) + cn', G.recursionTreeFlow, 'Each level performs cn total work across log₂ n levels, yielding Θ(n log n) total runtime.')}
${T('High-Yield GATE Recurrence Cheatsheet',
  ['Recurrence', 'Solution', 'Typical Algorithm / Method'],
  [
    [r`$T(n)=T(n/2)+O(1)$`, r`$\Theta(\log n)$`, 'Binary search (Master Case 2, $k=0$)'],
    [r`$T(n)=T(n/2)+O(n)$`, r`$\Theta(n)$`, 'Randomized / BFPRT pivot step (Case 3)'],
    [r`$T(n)=2T(n/2)+O(1)$`, r`$\Theta(n)$`, 'Binary tree traversal (Case 1)'],
    [r`$T(n)=2T(n/2)+O(n)$`, r`$\Theta(n\log n)$`, 'Merge sort, Closest pair (Case 2)'],
    [r`$T(n)=2T(n/2)+O(n\log n)$`, r`$\Theta(n\log^2 n)$`, 'Extended Case 2 ($k=1$)'],
    [r`$T(n)=T(n-1)+O(1)$`, r`$\Theta(n)$`, 'Linear recursion (substitution)'],
    [r`$T(n)=T(n-1)+O(n)$`, r`$\Theta(n^2)$`, 'Insertion / Selection sort worst case'],
    [r`$T(n)=2T(n-1)+O(1)$`, r`$\Theta(2^n)$`, 'Tower of Hanoi'],
    [r`$T(n)=T(\sqrt{n})+O(1)$`, r`$\Theta(\log\log n)$`, 'Substitute $m=\log_2 n$'],
    [r`$T(n)=T(n/3)+T(2n/3)+O(n)$`, r`$\Theta(n\log n)$`, 'Unequal split recursion tree (Akra–Bazzi)'],
  ],
)}
${grid(2,
  STEPS('When Master Theorem Does NOT Apply', [
    r`Check if $a$ is non-constant or $a\lt 1$, or if $b$ depends on $n$.`,
    r`Check if $f(n)$ is not polynomially smaller/larger than $n^{\log_b a}$, e.g. $T(n)=2T(n/2)+n/\log n$.`,
    r`Use <b>recursion tree</b> or <b>variable substitution</b> ($n=2^m$).`,
  ]),
  DERIVE('Quick Substitution: T(n) = 2T(√n) + log n', [
    [r`Let $m=\log_2 n \implies n=2^m$`, 'change variable'],
    [r`$S(m)=2S(m/2)+m$`, 'Master Case 2'],
    [r`$S(m)=\Theta(m\log m)$`, 'balanced levels'],
    [r`$T(n)=\Theta(\log n \cdot \log\log n)$`, 'substitute back'],
  ]),
)}

<!--pb-->
${h3(3, 'Searching, Sorting & Lower Bounds (10 PYQs)')}
${C(r`<p>Any <b>comparison-based</b> sorting algorithm maps $n!$ permutations to leaves of a binary decision tree of height $h \ge \log_2(n!) = \Omega(n\log n)$. Non-comparison sorts beat this bound by exploiting key structure.</p>`)}
${MAP('Sorting Algorithm Selection Decision Flow', G.sortingDecisionFlow, 'Choose between linear non-comparison sorts and comparison-based sorts based on stability, extra space, and worst-case guarantees.')}
${T('Complete Sorting Algorithms Comparison',
  ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable?', 'In-Place?'],
  [
    ['<b>Insertion Sort</b>', r`$\Theta(n)$`, r`$\Theta(n^2)$`, r`$\Theta(n^2)$`, r`$O(1)$`, 'Yes', 'Yes'],
    ['<b>Selection Sort</b>', r`$\Theta(n^2)$`, r`$\Theta(n^2)$`, r`$\Theta(n^2)$`, r`$O(1)$`, 'No', 'Yes'],
    ['<b>Bubble Sort</b> (flag)', r`$\Theta(n)$`, r`$\Theta(n^2)$`, r`$\Theta(n^2)$`, r`$O(1)$`, 'Yes', 'Yes'],
    ['<b>Merge Sort</b>', r`$\Theta(n\log n)$`, r`$\Theta(n\log n)$`, r`$\Theta(n\log n)$`, r`$O(n)$`, 'Yes', 'No'],
    ['<b>Quick Sort</b>', r`$\Theta(n\log n)$`, r`$\Theta(n\log n)$`, r`$\Theta(n^2)$`, r`$O(\log n)$`, 'No', 'Yes'],
    ['<b>Heap Sort</b>', r`$\Theta(n\log n)$`, r`$\Theta(n\log n)$`, r`$\Theta(n\log n)$`, r`$O(1)$`, 'No', 'Yes'],
    ['<b>Counting Sort</b>', r`$\Theta(n+k)$`, r`$\Theta(n+k)$`, r`$\Theta(n+k)$`, r`$O(n+k)$`, 'Yes', 'No'],
    ['<b>Radix Sort</b> ($d$ digits)', r`$\Theta(d(n+k))$`, r`$\Theta(d(n+k))$`, r`$\Theta(d(n+k))$`, r`$O(n+k)$`, 'Yes', 'No'],
  ],
)}
${MAP('Sorting Time-Complexity Scaling Curves', G.sortingCurvePlot, 'As input size n grows, O(n²) diverges rapidly compared to O(n log n) and linear O(n) algorithms.')}
${grid(2,
  DEF('Searching & Exact Comparisons', r`<b>Linear search:</b> $O(n)$. <b>Binary search</b> (sorted array): $O(\log n)$ worst case, at most $\lfloor\log_2 n\rfloor+1$ comparisons. <b>Min &amp; Max simultaneously:</b> $\lceil 3n/2\rceil - 2$ comparisons (pairwise method).`),
  box('key', 'Key Idea — Building a Heap', r`<p><b>Bottom-up Build-Heap</b> (Floyd’s algorithm) takes <b>$\Theta(n)$</b> time, NOT $O(n\log n)$! Extracting all $n$ elements takes $O(n\log n)$. Finding the $k$-th smallest element via min-heap takes $O(n + k\log n)$.</p>`),
)}

<!--pb-->
${h3(4, 'Divide & Conquer Algorithms (3 PYQs)')}
${C(r`<p>Divide &amp; Conquer splits a problem into <b>independent</b> subproblems of smaller size, solves them recursively, and combines the results. Unlike DP, subproblems do <b>not</b> overlap.</p>`)}
${bento(
  span(6, F('Karatsuba Multiplication', r`$T(n)=3T(n/2)+O(n)=\Theta(n^{\log_2 3})$`, r`$\approx O(n^{1.585})$ vs $O(n^2)$`)),
  span(6, F('Strassen Matrix Multiply', r`$T(n)=7T(n/2)+O(n^2)=\Theta(n^{\log_2 7})$`, r`$\approx O(n^{2.807})$ vs $O(n^3)$`)),
  span(12, F('Closest Pair of Points (2D)', r`$T(n)=2T(n/2)+O(n)=\Theta(n\log n)$`, r`strip check: $\le 7$ neighbors`)),
)}
${T('Key Divide & Conquer Algorithms',
  ['Problem', 'Recurrence', 'Time', 'Key Idea / Caveat'],
  [
    ['<b>Binary Search</b>', r`$T(n)=T(n/2)+O(1)$`, r`$O(\log n)$`, 'Requires sorted array; $O(1)$ iterative space'],
    ['<b>Merge Sort</b>', r`$T(n)=2T(n/2)+O(n)$`, r`$O(n\log n)$`, 'Best for linked lists ($O(1)$ extra space)'],
    ['<b>Quick Sort</b>', r`$T(n)=T(q)+T(n-q-1)+O(n)$`, r`$O(n\log n)$ avg`, 'Worst $O(n^2)$ when pivot is always min/max'],
    ['<b>Quickselect</b> (k-th)', r`$T(n)=T(n/2)+O(n)$ avg`, r`$O(n)$ avg`, 'Worst $O(n^2)$; Median-of-Medians is $O(n)$ worst'],
    ['<b>Fast Exponentiation</b>', r`$T(n)=T(n/2)+O(1)$`, r`$O(\log n)$`, 'Compute $a^n$ via repeated squaring'],
    ['<b>Max Subarray Sum</b>', r`$T(n)=2T(n/2)+O(n)$`, r`$O(n\log n)$`, 'Kadane’s DP solves it faster in $O(n)$'],
  ],
)}
${grid(2,
  STEPS('Quick Sort Partition Invariant (Lomuto)', [
    r`Choose pivot $x = A[r]$ and set $i = p - 1$.`,
    r`For $j = p$ to $r - 1$: if $A[j] \le x$, increment $i$ and swap $A[i] \leftrightarrow A[j]$.`,
    r`Swap $A[i+1] \leftrightarrow A[r]$ and return $i+1$.`,
    r`Invariant: $A[p..i] \le x$ and $A[i+1..j-1] \gt x$.`,
  ]),
  box('trap', 'Trap — Quick Sort Balanced Split', r`<p>Even a <b>99:1</b> constant-ratio split ($T(n)=T(0.99n)+T(0.01n)+\Theta(n)$) still runs in <b>$\Theta(n\log n)$</b>! Quadratic $O(n^2)$ occurs only when the split leaves a constant number of elements on one side (e.g., sorted input with first/last pivot).</p>`),
)}

<!--pb-->
${h3(5, 'Graph Traversals: BFS, DFS & Structure (40 PYQs — Core!)')}
${C(r`<p>Graph algorithms account for <b>nearly half (40/84)</b> of all GATE CS Algorithms PYQs. For adjacency lists, both BFS and DFS run in <b>$\Theta(V+E)$</b>; for adjacency matrices, both take <b>$\Theta(V^2)$</b>.</p>`)}
${MAP('DFS Edge Classification (Directed Graphs)', G.dfsEdgesFlow, 'Vertex colors during DFS (WHITE = unvisited, GRAY = on recursion stack, BLACK = finished) uniquely classify every edge.')}
${VS(
  { title: 'Breadth-First Search (BFS)', items: [
    'Data structure: <b>Queue (FIFO)</b>',
    'Shortest path in <b>unweighted</b> graphs',
    'Undirected non-tree edges: <b>cross edges only</b>',
    'Finds connected components & bipartiteness (2-coloring)',
    r`Tree diameter: <b>2 BFS passes</b> (far node $u$, then max dist from $u$)`,
  ]},
  { title: 'Depth-First Search (DFS)', items: [
    'Data structure: <b>Stack (LIFO / recursion)</b>',
    r`Timestamps: discovery $d[v]$ & finish $f[v]$ in $[1, 2V]$`,
    'Undirected non-tree edges: <b>back edges only</b>',
    'Cycle detection: iff DFS finds a <b>back edge</b>',
    'Topological sort (DAG) & SCC (Kosaraju / Tarjan)',
  ]},
)}
${bento(
  span(6, F('Parenthesis Theorem (DFS Timestamps)', r`$[d[u], f[u]] \text{ and } [d[v], f[v]] \text{ are disjoint or nested}$`, r`$v$ is descendant of $u \iff d[u]\lt d[v]\lt f[v]\lt f[u]$`)),
  span(6, F('Topological Sort (DAG Only)', r`$\text{Order vertices by decreasing } f[v]$`, r`Kahn’s BFS in-degree method: $O(V+E)$`)),
)}
${grid(2,
  DEF('Strongly Connected Components (Kosaraju)', r`1) Run DFS on $G$ to get finish times $f[v]$. 2) Compute transpose $G^T$ (reverse all edges). 3) Run DFS on $G^T$ in <b>decreasing order of $f[v]$</b>. Each DFS tree in step 3 is one SCC. Total time: <b>$\Theta(V+E)$</b>.`),
  box('key', 'Key Idea — Articulation Points & Bridges', r`<p>In an undirected graph, DFS identifies cut vertices (articulation points) and bridges in <b>$\Theta(V+E)$</b> using <code>disc[u]</code> and <code>low[u]</code> (earliest reachable discovery time via subtree + at most one back edge).</p>`),
)}

<!--pb-->
${h3(6, 'Minimum Spanning Trees (MST) & Union-Find')}
${C(r`<p>An MST of a connected, undirected, weighted graph $G=(V,E)$ is a spanning tree of minimum total edge weight. It has exactly <b>$V-1$ edges</b> and is <b>unique</b> whenever all edge weights are distinct.</p>`)}
${MAP('MST Algorithm Choice: Kruskal vs Prim', G.mstFlow, 'Kruskal excels on sparse graphs (edge sorting + DSU), while Prim excels on dense graphs (array O(V²) or heap).')}
${bento(
  span(6, F('Cut Property (Light Edge)', r`$\text{Min-weight edge crossing any cut } (S, V\setminus S)$`, r`belongs to some MST (unique if weights distinct)`)),
  span(6, F('Cycle Property (Heavy Edge)', r`$\text{Max-weight edge in any cycle } C$`, r`is NOT in the MST (if weights distinct)`)),
)}
${T('MST & Disjoint Set Union (DSU) Complexities',
  ['Algorithm / Structure', 'Time Complexity', 'Notes / GATE Details'],
  [
    ['<b>Kruskal’s</b>', r`$O(E\log E)=O(E\log V)$`, 'Sort edges ascending; add if no cycle (DSU)'],
    ['<b>Prim’s (Adjacency Matrix)</b>', r`$O(V^2)$`, r`Best for dense graphs ($E=\Theta(V^2)$)`],
    ['<b>Prim’s (Binary Heap)</b>', r`$O((V+E)\log V)$`, 'Best for sparse graphs with adjacency list'],
    ['<b>Prim’s (Fibonacci Heap)</b>', r`$O(E+V\log V)$`, 'Theoretically fastest for dense/mixed graphs'],
    ['<b>DSU (Rank + Path Comp.)</b>', r`$O(\alpha(V))$ amortized`, r`$\alpha(V)$ inverse Ackermann ($\le 4$ in practice)`],
  ],
)}
${grid(2,
  DEF('Edge Weight Shifts on MST', r`Adding a constant $+k$ to every edge weight <b>does NOT change</b> the MST (since every spanning tree has $V-1$ edges, total weight shifts by $(V-1)k$). Multiplying all weights by $+k\gt 0$ also preserves the MST.`),
  box('trap', 'Trap — Shortest Path Tree vs MST', r`<p>An MST minimizes the <b>sum of all tree edges</b>, NOT the distance from a source $s$. A Shortest Path Tree (Dijkstra) can have a strictly larger total edge weight than the MST, and vice versa.</p>`),
)}

<!--pb-->
${h3(7, 'Shortest Path Algorithms')}
${C(r`<p>All shortest-path algorithms repeatedly apply <b>edge relaxation</b>: if $d[u]+w(u,v) \lt d[v]$, update $d[v]\leftarrow d[u]+w(u,v)$. Choose the algorithm based on graph structure and edge signs.</p>`)}
${MAP('Shortest Path Algorithm Selection Flowchart', G.shortestPathFlow, 'Pick the fastest exact algorithm: BFS for unweighted, Topo-Sort for DAGs, Dijkstra for non-negative weights, Bellman-Ford for negative weights.')}
${T('Single-Source & All-Pairs Shortest Path Comparison',
  ['Algorithm', 'Weights', 'Time Complexity', 'Detects Neg. Cycle?'],
  [
    ['<b>BFS</b>', 'Unweighted ($w=1$)', r`$O(V+E)$`, 'N/A'],
    ['<b>DAG Shortest Path</b>', 'Any (incl. negative)', r`$O(V+E)$`, 'No cycles exist'],
    ['<b>Dijkstra (Array)</b>', r`Non-neg. ($w\ge 0$)`, r`$O(V^2)$`, 'No (may fail)'],
    ['<b>Dijkstra (Binary Heap)</b>', r`Non-neg. ($w\ge 0$)`, r`$O((V+E)\log V)$`, 'No (may fail)'],
    ['<b>Bellman–Ford</b>', 'Any (incl. negative)', r`$O(V\cdot E)$`, 'Yes ($V$-th pass)'],
    ['<b>Floyd–Warshall (APSP)</b>', 'Any (no neg. cycle)', r`$O(V^3)$`, 'Yes ($d[i][i]\lt 0$)'],
    ['<b>Johnson’s (APSP)</b>', 'Any (sparse)', r`$O(V^2\log V + VE)$`, 'Yes (Bellman step)'],
  ],
)}
${grid(2,
  DEF('Optimal Substructure of Shortest Paths', r`Any subpath of a shortest path is itself a shortest path. For <b>DAGs</b>, relaxing edges once in topological order solves SSSP in <b>$O(V+E)$</b> even with negative edges (GATE 2026 S2 Q22).`),
  box('trap', 'Trap — Constant Shift on Shortest Paths', r`<p>Unlike MST, adding $+k$ to every edge weight <b>CAN change</b> the shortest path because paths with fewer edges gain less weight than paths with more edges.</p>`),
)}

<!--pb-->
${h3(8, 'Greedy Algorithms & Dynamic Programming (4 PYQs)')}
${C(r`<p>Both Greedy and Dynamic Programming exploit <b>optimal substructure</b>. Greedy commits to one locally optimal choice and never revisits it; DP solves all <b>overlapping subproblems</b> bottom-up (tabulation) or top-down (memoization).</p>`)}
${MAP('Choosing Between Greedy, DP & Divide-and-Conquer', G.dpGreedyFlow, 'Check for greedy choice property first; if it fails, test whether subproblems overlap (DP) or stay independent (D&C).')}
${T('Classic Greedy Algorithms',
  ['Problem', 'Greedy Rule', 'Time Complexity'],
  [
    ['<b>Activity Selection</b>', 'Pick earliest finish time first', r`$O(n\log n)$ (sort)`],
    ['<b>Fractional Knapsack</b>', 'Highest value/weight ratio $v_i/w_i$', r`$O(n\log n)$`],
    ['<b>Huffman Coding</b>', 'Merge 2 lowest-frequency nodes (min-heap)', r`$O(n\log n)$`],
    ['<b>Job Sequencing</b>', 'Highest profit first, latest free slot', r`$O(n\log n)$ (with DSU)`],
  ],
)}
${T('Classic Dynamic Programming Formulations',
  ['Problem', 'Recurrence / State', 'Time', 'Space'],
  [
    ['<b>0/1 Knapsack</b>', r`$dp[i][w]=\max(dp[i-1][w],\, v_i+dp[i-1][w-w_i])$`, r`$O(nW)$`, r`$O(W)$`],
    ['<b>LCS</b> (lengths $m,n$)', r`$match:\ 1+dp[i-1][j-1];\ else\ \max(\text{up},\text{left})$`, r`$O(mn)$`, r`$O(\min(m,n))$`],
    ['<b>Matrix Chain (MCM)</b>', r`$m[i,j]=\min_{i\le k\lt j}(m[i,k]+m[k+1,j]+p_{i-1}p_k p_j)$`, r`$O(n^3)$`, r`$O(n^2)$`],
    ['<b>Edit Distance</b>', r`$1+\min(\text{insert},\text{delete},\text{replace})$`, r`$O(mn)$`, r`$O(mn)$`],
    ['<b>Bellman–Ford / Floyd</b>', r`$d^{(k)}[i,j]=\min(d^{(k-1)}[i,j],\, d^{(k-1)}[i,k]+d^{(k-1)}[k,j])$`, r`$O(VE)$ / $O(V^3)$`, r`$O(V)$ / $O(V^2)$`],
  ],
)}
${box('trap', 'Trap — Pseudo-Polynomial Time & Greedy Counterexamples', r`<p>0/1 Knapsack runs in $O(nW)$, which is <b>pseudo-polynomial</b> (exponential in the bit-length of $W$). Greedy fails on 0/1 Knapsack and general Coin Change (e.g., coins $\{1,3,4\}$, target $6$: greedy gives $4+1+1$, optimal is $3+3$).</p>`)}

<!--pb-->
${h3(9, 'Worked examples & Last-Minute Checklist')}
${grid(2,
  ex('EX 1 · Asymptotic Ranking (MCQ)', r`<p>Order $n^{1/3},\ \log n,\ \log(n!),\ 2^{\log_2 n}$ in increasing asymptotic growth rate.</p><p><b>Thought:</b> Simplify $2^{\log_2 n} = n$ and use Stirling $\log(n!) = \Theta(n\log n)$.</p>`, r`$\log n \lt n^{1/3} \lt 2^{\log_2 n} \lt \log(n!)$`),
  ex('EX 2 · Master Theorem (MSQ)', r`<p>Which recurrence(s) give $T(n)=\Theta(n)$? (a) $2T(n/2)+1$ (b) $T(n/2)+n$ (c) $2T(n/2)+n$.</p><p><b>Thought:</b> (a) Case 1: $n^{\log_2 2}=n$; (b) Case 3: $f(n)=n$ dominates $n^0=1$; (c) Case 2: $n\log n$.</p>`, r`(a) and (b) give $\Theta(n)$; (c) gives $\Theta(n\log n)$`),
  ex('EX 3 · DFS Back Edge & Cycle (MCQ)', r`<p>In DFS of a directed graph, edge $(u,v)$ has $d[v]\lt d[u]\lt f[u]\lt f[v]$.</p><p><b>Thought:</b> Interval $[d[u],f[u]]$ is strictly nested inside $[d[v],f[v]]$, so $v$ is an ancestor of $u$ (GRAY when explored).</p>`, r`Back edge $\implies$ graph contains a cycle`),
  ex('EX 4 · 2-BFS Tree Diameter (NAT)', r`<p>Run BFS from any vertex $v$ in a tree to find farthest vertex $u$. Run BFS again from $u$ to find max distance $z$.</p><p><b>Thought:</b> $u$ is guaranteed to be one endpoint of a longest path in any tree (not general graphs with cycles!).</p>`, r`Returns the exact diameter of the tree`),
  ex('EX 5 · DAG Shortest Path (MCQ)', r`<p>Given a weighted DAG with $n$ vertices and $m$ edges (may have negative weights), find fastest SSSP complexity.</p><p><b>Thought:</b> No cycles exist; topological sort takes $O(n+m)$, then relax every edge once in topo order.</p>`, r`$\Theta(n + m)$ (faster than Dijkstra &amp; Bellman–Ford)`),
  ex('EX 6 · Unique MST Property (MSQ)', r`<p>Simple undirected graph $G$ has distinct edge weights. Must the MST be unique?</p><p><b>Thought:</b> By the Cut Property, every cut has a unique light edge; Kruskal/Prim always pick the same edges.</p>`, r`YES — unique MST; max edge in any cycle is never in MST`),
)}
${PTS('Last-Minute Revision Checklist', [
  r`<b>Asymptotics:</b> Check $2^{\log_2 n}=n$, $\log(n!)=\Theta(n\log n)$, and never exponentiate Big-O blindly.`,
  r`<b>Master Theorem:</b> Always verify regularity condition $af(n/b)\le cf(n)$ in Case 3.`,
  r`<b>Sorting:</b> Build-Heap is $\Theta(n)$; Merge Sort is stable $O(n\log n)$ with $O(n)$ space; Quick Sort worst case is $O(n^2)$.`,
  r`<b>DFS/BFS:</b> Back edge $\iff$ cycle; undirected DFS has no forward/cross edges; Kosaraju uses $G^T$ in decreasing $f[v]$.`,
  r`<b>MST:</b> Distinct weights $\implies$ unique MST; constant weight shift $+k$ preserves MST (not shortest paths).`,
  r`<b>Shortest Paths:</b> DAG = $O(V+E)$; Dijkstra requires $w\ge 0$; Bellman–Ford runs $V-1$ passes (+1 for negative cycle).`,
])}
{{CTA}}`
