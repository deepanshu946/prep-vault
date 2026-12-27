---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: compiler-design
name: Compiler Design
pyq_count: 91
---
## Official Syllabus Subtopics
- : code-optimization (19 PYQs)
- : lexical-analysis (10 PYQs)
- : parsing (41 PYQs)
- : runtime-environments (7 PYQs)
- : syntax-directed-translation (14 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 91
- Question types: {'mcq': 65, 'nat': 19, 'msq': 7}
- Subtopic distribution: {'syntax-directed-translation': 14, 'parsing': 41, 'runtime-environments': 7, 'lexical-analysis': 10, 'code-optimization': 19}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q52 | parsing | msq | Ans: [1, 2]]** Which of the following grammars is/are ambiguous?
- **[gate_cs-2026s2-q47 | runtime-environments | mcq | Ans: 2]** In C runtime environment, which one of the following is stored in heap?
- **[gate_cs-2026s2-q08 | code-optimization | mcq | Ans: 0]** Consider the control flow graph given below.  ![](img/gate_cs/2026s2/q08-s1.png)  Which one of the following options is the set of live variables at the exit point of each basic block?
- **[gate_cs-2026s2-q07 | parsing | mcq | Ans: 3]** Consider the canonical $L R(0)$ parsing of the grammar below using terminals $\{a, b, c\}$ and non-terminals $\{A, B, C, S\}$ with $S$ as the start symbol.  $$ \begin{aligned} & S \rightarrow A C B \\ & A \rightarrow a A \mid \epsilon \\ & C \rightarrow c C \mid \epsilon \\ & B \rightarrow b B \mid b \end{aligned} $$  
- **[gate_cs-2026s2-q06 | lexical-analysis | nat | Ans: 13]** A lexical analyzer uses the following token definitions  - letter → [A - Za - z]  - digit → [0-9]  - id → letter (letter $\mid$ digit)*  - number → digit $^{+}$  - ws → (blank | tab | newline) ${ }^{+}$  For the string given below,  $x1 \quad 23mm \quad 78\quad$ y $\quad7 z \quad z z 5 \quad 14 A \quad 8 H \quad A a Y 
- **[gate_cs-2026s1-q07 | syntax-directed-translation | msq | Ans: [0, 1, 3]]** $$ \text { Consider the following two syntax-directed definitions SDD1 and SDD2 for type declarations. } $$   |          | SDD1             | Grammar(G1)      | $$ \text { Semantic Rules } $$             | $$ \mathrm{D} \rightarrow \mathrm{TV} $$      | $$ \begin{aligned} & \text { D.type = T.type } \\ & \text { V.type
- **[gate_cs-2026s1-q06 | code-optimization | mcq | Ans: 3]** $$ \text { Consider the control flow graph shown in the figure. } $$  ![](img/gate_cs/2026s1/q06-s1.png)  Which one of the following options correctly lists the set of redundant expressions (common sub-expressions) in the basic blocks B4 and B5?  Note: All the variables are integers.
- **[gate_cs-2026s1-q05 | parsing | msq | Ans: [2]]** Which of the following statements is/are true?
- **[gate_cs-2025s2-q07 | syntax-directed-translation | msq | Ans: [2, 3]]** Consider two grammars $G_1$ and $G_2$ with the production rules given below:  $G_1: S \rightarrow$ if $E$ then $S \mid$ if $E$ then $S$ else $S \mid a$  $$\mathrm{E} \rightarrow \mathrm{~b}$$  $G_2: S \rightarrow$ if $E$ then $S \mid M$  $M \rightarrow$ if $E$ then $M$ else $S \mid c$  $$\mathrm{E} \rightarrow \mathrm{
- **[gate_cs-2025s2-q05 | syntax-directed-translation | mcq | Ans: 2]** Given the following syntax directed translation rules :  Rule 1 : $R \rightarrow A B\{B . i=R . i-1 ; A . i=B . i R . i=A . i+1 ;\}$  Rule 2 : $P \rightarrow C D\{P . i=C . i+D . i ; D . i=C . i+2\}$  Rule 3 : $Q \rightarrow E F\{Q . i=E . i+F . i ;\}$  Which ONE is the CORRECT option among the following?
- **[gate_cs-2025s1-q08 | code-optimization | nat | Ans: 6]** Refer to the given 3-address code sequence. This code sequence is split into basic blocks. The number of basic blocks is ________ . (Answer in integer)  $$\begin{aligned} & \text { 1001: } \mathrm{i}=1 \\ & \text { 1002: } \mathrm{j}=1 \\ & \text { 1003: } \mathrm{t} 1=10 \text { * } \mathrm{i} \\ & \text { 1004: } \ma
- **[gate_cs-2025s1-q07 | parsing | msq | Ans: [0, 3]]** Which of the following statement(s) is/are TRUE while computing First and Follow during top down parsing by a compiler?
