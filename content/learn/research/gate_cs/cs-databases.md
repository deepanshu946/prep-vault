---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: databases
name: Databases
pyq_count: 108
---
## Official Syllabus Subtopics
- : er-relational-model (13 PYQs)
- : indexing (10 PYQs)
- : normalization (13 PYQs)
- : relational-algebra (20 PYQs)
- : sql (22 PYQs)
- : transactions-concurrency (30 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 108
- Question types: {'mcq': 68, 'nat': 27, 'msq': 13}
- Subtopic distribution: {'relational-algebra': 20, 'transactions-concurrency': 30, 'sql': 22, 'indexing': 10, 'normalization': 13, 'er-relational-model': 13}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q28 | indexing | mcq | Ans: 0]** An index in a DBMS is said to be dense if an index entry appears for every searchkey value in the indexed file. Otherwise it is called a sparse index. Consider the following two statements.  S1: A hash index must be a dense index  S2: A $\mathrm{B}^{+}$tree index can be a sparse index  Which one of the following option
- **[gate_cs-2026s2-q27 | relational-algebra | mcq | Ans: 3]** In the context of schema normalization in relational DBMS, consider a set $F$ of functional dependencies. The set of all functional dependencies implied by $F$ is called the closure of $F$. To compute the closure of $F$, Armstrong's Axioms can be applied. Consider $X, Y$, and $Z$ as sets of attributes over a relational
- **[gate_cs-2026s2-q26 | transactions-concurrency | mcq | Ans: 0]** Consider concurrent execution of two transactions $T 1$ and $T 2$ in a DBMS, both of which access a data object $A$. For these two transactions to not conflict on $A$, which one of the following statements must be true?
- **[gate_cs-2026s1-q29 | relational-algebra | mcq | Ans: 1]** Consider a relational database schema with two relations $R(P, Q)$ and $S(X, Y)$.  Let $E=\{\langle u\rangle \mid \exists v \exists w\langle u, v\rangle \in R \wedge\langle v, w\rangle \in S\}$ be a tuple relational calculus expression. Which one of the following relational algebraic expressions is equivalent to $E$ ?
- **[gate_cs-2026s1-q28 | normalization | msq | Ans: [0, 1, 2]]** In the context of relational database normalization, which of the following statements is/ are true?
- **[gate_cs-2025s2-q27 | sql | msq | Ans: [0, 2, 3]]** Consider the following relational schema:  Students ($$\mathrm{\underline {rollno:integer}}$$, name: string, age: integer, cgpa: real)  Courses ($$\mathrm{\underline {courseno:integer}}$$, cname: string, credits: integer)  Enrolled ($$\mathrm{\underline {rollno:integer}}$$, $$\mathrm{\underline {courseno:integer}}$$, g
- **[gate_cs-2025s2-q26 | transactions-concurrency | msq | Ans: [1]]** Consider the database transactions T 1 and T 2, and data items X and Y . Which of the schedule(s) is/are conflict serializable?  ![](img/gate_cs/2025s2/q26-s1.png)
- **[gate_cs-2025s2-q25 | relational-algebra | msq | Ans: [2, 3]]** Consider the following relational schema along with all the functional dependencies that hold on them.  $$\begin{aligned} & R 1(A, B, C, D, E):\{D \rightarrow E, E A \rightarrow B, E B \rightarrow C\} \\ & R 2(A, B, C, D):\{A \rightarrow D, A \rightarrow B, C \rightarrow A\} \end{aligned}$$  Which of the following stat
- **[gate_cs-2025s2-q24 | transactions-concurrency | msq | Ans: [1, 2]]** An audit of a banking transactions system has found that on an earlier occasion, two joint holders of account $A$ attempted simultaneous transfers of Rs. 10000 each from account $A$ to account $B$. Both transactions read the same value, Rs. 11000, as the initial balance in $A$ and were allowed to go through. $B$ was cr
- **[gate_cs-2025s1-q35 | transactions-concurrency | nat | Ans: 195]** Let $S$ be the set of all ternary strings defined over the alphabet $\{a, b, c\}$. Consider all strings in $S$ that contain at least one occurrence of two consecutive symbols, that is, "aa", "bb" or "cc". The number of such strings of length 5 that are possible is __________ (Answer in integer)
- **[gate_cs-2025s1-q28 | sql | nat | Ans: 26]** Consider the following database tables of a sports league.  player(pid, pname, age)  team(tid, tname, city, cid)  coach(cid, cname)  members(pid, tid)  An instance of the table and an SQL query are given.  ![](img/gate_cs/2025s1/q28-s1.png)  The value returned by the given SQL query is ________ . (Answer in integer)
- **[gate_cs-2025s1-q27 | normalization | msq | Ans: [1, 2]]** Consider a relational schema team(name, city, owner), with functional dependencies \{name $\rightarrow$ city, name $\rightarrow$ owner}.  The relation team is decomposed into two relations, $t 1$ (name, city) and $t 2$ (name, owner). Which of the following statement(s) is/are TRUE?
