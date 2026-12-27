---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: programming-data-structures
name: Programming Data Structures
pyq_count: 257
---
## Official Syllabus Subtopics
- : arrays-stacks-queues (42 PYQs)
- : graphs-ds (23 PYQs)
- : hashing (24 PYQs)
- : linked-lists (15 PYQs)
- : programming-in-c (103 PYQs)
- : trees (50 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 257
- Question types: {'mcq': 147, 'nat': 97, 'msq': 13}
- Subtopic distribution: {'graphs-ds': 23, 'programming-in-c': 103, 'hashing': 24, 'trees': 50, 'linked-lists': 15, 'arrays-stacks-queues': 42}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q50 | programming-in-c | nat | Ans: 1]** Consider the following ANSI-C function.  ``` int func(int start, int end){      int length = end + 1 - start;      if((lengthThe maximum possible value that can be returned from this function is $\_\_\_\_$ . (answer in integer)  Note: Ignore syntax errors (if any) in the function.
- **[gate_cs-2026s2-q49 | programming-in-c | nat | Ans: 9]** Consider the following ANSI-C program.  ``` #include   int main( ) {      int *ptr, a, b, c;      a=5; b=11; c=20;      ptr=&a; *ptr=c; ptr=&c;      a=*(&b); c=*ptr-a;      printf("%d",c);      return(0);  } ```  The output of this program is $\_\_\_\_$ . (answer in integer)  Note: Assume that the program compiles and 
- **[gate_cs-2026s2-q48 | programming-in-c | mcq | Ans: 0]** $$\text { Consider the following three ANSI-C programs, P1, P2 and P3 }$$  ![](img/gate_cs/2026s2/q48-s1.png)  Which one of the following statements is true?
- **[gate_cs-2026s2-q44 | linked-lists | nat | Ans: 16417]** To keep track of free blocks in a file system, one of the two approaches is generally used - using bitmaps (bit vectors) or using linked lists. Consider that the linked list approach is used to keep track of free blocks in a file system. Assume that the disk size is 16 GB , block size is 2 KB , and block numbers used a
- **[gate_cs-2026s2-q25 | arrays-stacks-queues | mcq | Ans: 2]** $$ \text { In the context of DBMS, consider the two sets } \mathbf{T} \text { and } \mathbf{S} \text { given below. } $$  $$ \begin{array}{ll}\,\,\,\,\, \text { T } &\,\,\,\,\, \text { S } \\ \text { I: } \text { Logical schema } & \text { L: Views } \\ \text { II: } \text { Physical schema } & \text { M: File organiza
- **[gate_cs-2026s2-q24 | arrays-stacks-queues | msq | Ans: [0, 1]]** Consider a stack $S$ and a queue $Q$. Both of them are initially empty and have the capacity to store ten elements each. The elements $1,2,3,4$, and 5 arrive one by one, in that order. When an element arrives, it is assigned either to $S$ (pushed on $S$ ) or to $Q$ (enqueued to $Q)$. Once all the five elements are stor
- **[gate_cs-2026s2-q23 | trees | msq | Ans: [0, 2]]** Consider a binary search tree (BST) with $n$ leaf nodes ( $n>0$ ). Given any node $V$, the key present in the node is denoted as $\operatorname{Val}(V)$. All the keys present in the given BST are distinct. The keys belong to the set of real numbers.  For a node $V$, let $\operatorname{Suc}(V)$ denote the node that is i
- **[gate_cs-2026s2-q21 | hashing | nat | Ans: 3]** The keys $5,28,19,15,26,33,12,17,10$ are inserted into a hash table using the hash function $h(k)=k \bmod 9$. The collisions are resolved by chaining. After all the keys are inserted, the length of the longest chain is $\_\_\_\_$ . (answer in integer)
- **[gate_cs-2026s2-q20 | trees | mcq | Ans: 0]** The set T represents various traversals over binary tree. The set S represents the order of visiting nodes during a traversal.  $$ \begin{array}{ll}\,\,\,\,\, \text {  T } &\,\,\,\,\,\, \text { S } \\ \text { I: } \text { Inorder } & \text { L: left subtree, node, right subtree } \\ \text { II: } \text { Preorder } & \
- **[gate_cs-2026s2-q03 | arrays-stacks-queues | nat | Ans: 3]** Consider an array $A=[10,7,8,19,41,35,25,31]$. Suppose the merge sort algorithm is executed on array $A$ to sort it in increasing order. The merge sort algorithm will carry out a total of 7 merge operations.  A merge operation on sorted left array $L$ and sorted right array $R$ is said to be void if the output of the m
- **[gate_cs-2026s1-q51 | programming-in-c | nat | Ans: 65536]** ``` Consider the recursive functions represented by the following code segment:  int bar(int n){      if (n == 1) return 0;      else return 1 + bar(n/2);  }  int foo(int n){      if (n == 1) return 1;      else return 1 + foo(bar(n));  } ```  The smallest positive integer n for which foo(n) returns 5 is $\_\_\_\_$ . (
- **[gate_cs-2026s1-q50 | programming-in-c | nat | Ans: 9]** ``` Consider the following program in C:  #include   void func(int i, int j) {      if(i The output of the program is $\_\_\_\_$ . (answer in integer)  Note: Assume that the program compiles and runs successfully.
