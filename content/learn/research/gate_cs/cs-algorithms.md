---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: algorithms
name: Algorithms
pyq_count: 84
---
## Official Syllabus Subtopics
- : asymptotic-complexity (27 PYQs)
- : divide-and-conquer (3 PYQs)
- : dynamic-programming (3 PYQs)
- : graph-algorithms (40 PYQs)
- : greedy (1 PYQs)
- : searching-sorting (10 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 84
- Question types: {'mcq': 54, 'nat': 20, 'msq': 10}
- Subtopic distribution: {'asymptotic-complexity': 27, 'graph-algorithms': 40, 'searching-sorting': 10, 'dynamic-programming': 3, 'divide-and-conquer': 3, 'greedy': 1}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q22 | asymptotic-complexity | mcq | Ans: 0]** Let $G$ be a weighted directed acyclic graph with $m$ edges and $n$ vertices. Given $G$ and a source vertex $s$ in $G$, which one of the following options gives the worst case time complexity of the fastest algorithm to find the lengths of shortest paths from $s$ to all vertices that are reachable from $s$ in $G$ ?
- **[gate_cs-2026s2-q05 | dynamic-programming | mcq | Ans: 0]** Consider a table $T$, where the elements $T[i][j], 0 \leq i, j \leq n$, represent the cost of the optimal solutions of different subproblems of a problem that is being solved using a dynamic programming algorithm. The recursive formulation to compute the table entries is as follows:  $$ \begin{array}{ll} T[0][k]=T[k][0
- **[gate_cs-2026s2-q04 | asymptotic-complexity | mcq | Ans: 0]** Consider an array $A$ of integers of size $n$. The indices of $A$ run from 1 to $n$. An algorithm is to be designed to check whether $A$ satisfies the condition given below.  $\forall i, j \in\{1, \ldots, n-1\}$ such that $i>j,(A[i+1]-A[i])>(A[j+1]-A[j])$  Which one of the following gives the worst case time complexity
- **[gate_cs-2026s2-q02 | asymptotic-complexity | msq | Ans: [0, 1]]** Which of the following can be recurrence relation(s) corresponding to an algorithm with time complexity $\Theta(n)$ ?
- **[gate_cs-2026s2-q01 | asymptotic-complexity | mcq | Ans: 0]** Consider the following functions, where $n$ is a positive integer.  $$ n^{1 / 3}, \log (n), \log (n!), 2^{\log (n)} $$  Which one of the following options lists the functions in increasing order of asymptotic growth rate?  Note: Assume the base of log to be 2 .
- **[gate_cs-2026s1-q41 | graph-algorithms | mcq | Ans: 0]** Let $G(V, E)$ be a simple, undirected graph. A vertex cover of $G$ is a subset $V^{\prime} \subseteq V$ such that for every $(u, v) \in E, u \in V^{\prime \prime}$ or $v \in V^{\prime}$. Let the size of the smallest vertex cover in $G$ be $k$. Let $S$ be any vertex cover of size $k$.  For a vertex $v \in V$, which of t
- **[gate_cs-2026s1-q24 | graph-algorithms | msq | Ans: [1, 3]]** Consider the following pseudocode for depth-first search (DFS) algorithm which takes a directed graph $G(V, E)$ as input, where $d[v]$ and $f[v]$ are the discovery time and finishing time, respectively, of the vertex $v \in V$.          |         DFS(G):        unmark all v ∈ V        t ← 0        for each v ∈ V       
- **[gate_cs-2026s1-q03 | graph-algorithms | msq | Ans: [0, 3]]** Let $G(V, E)$ be a simple, undirected, edge-weighted graph with unique edge weights. Which of the following statements about the minimum spanning trees (MST) of $G$ is/are true?
- **[gate_cs-2026s1-q02 | graph-algorithms | mcq | Ans: 0]** Let $G(V, E)$ be an undirected, edge-weighted graph with integer weights. The weight of a path is the sum of the weights of the edges in that path. The length of a path is the number of edges in that path.  Let $s \in V$ be a vertex in $G$. For every $u \in V$ and for every $k \geq 0$, let $d_k(u)$ denote the weight of
- **[gate_cs-2025s2-q23 | graph-algorithms | nat | Ans: 6]** Consider the following algorithm someAlgo that takes an undirected graph $G$ as input. someAlgo ( $G$ )  1. Let $v$ be any vertex in $G$. Run BFS on $G$ starting at $v$. Let $u$ be a vertex in $G$ at maximum distance from $v$ as given by the BFS.  2. Run BFS on $G$ again with $u$ as the starting vertex. Let $z$ be the 
- **[gate_cs-2025s2-q19 | graph-algorithms | msq | Ans: [1, 2, 3]]** Which of the following statements regarding Breadth First Search (BFS) and Depth First Search (DFS) on an undirected simple graph G is/are TRUE?
- **[gate_cs-2025s2-q10 | graph-algorithms | mcq | Ans: 3]** A machine receives an IPv4 datagram. The protocol field of the IPv4 header has the protocol number of a protocol X .  Which ONE of the following is NOT a possible candidate for X ?
