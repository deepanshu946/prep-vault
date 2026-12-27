---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: operating-systems
name: Operating Systems
pyq_count: 109
---
## Official Syllabus Subtopics
- : concurrency-synchronization (10 PYQs)
- : deadlock (12 PYQs)
- : file-systems (9 PYQs)
- : memory-management (23 PYQs)
- : processes-threads (34 PYQs)
- : scheduling (21 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 109
- Question types: {'mcq': 58, 'nat': 32, 'msq': 19}
- Subtopic distribution: {'processes-threads': 34, 'scheduling': 21, 'concurrency-synchronization': 10, 'memory-management': 23, 'deadlock': 12, 'file-systems': 9}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q42 | scheduling | mcq | Ans: 1]** Which one of the following CPU scheduling algorithms cannot be preemptive?
- **[gate_cs-2026s2-q09 | file-systems | mcq | Ans: 1]** Consider a file of size 4 million bytes being transferred between two hosts connected via a path consisting of three consecutive links of bandwidth $2 \mathrm{Mbps}, 500 \mathrm{kbps}$, and 1 Mbps , respectively. All processing delays and propagation delays are negligible. Assume that there is no other background traff
- **[gate_cs-2026s1-q49 | scheduling | nat | Ans: 9.5]** Consider a CPU that has to execute two types of processes. The first type, Actuators (A), requires a CPU burst of 6 seconds. The second type, Controllers (C), requires a CPU burst of 8 seconds. A new process of type A arrives at time $t=10,20,30,40$, and 50 (in seconds). Similarly, a new process of type C arrives at ti
- **[gate_cs-2026s1-q45 | processes-threads | nat | Ans: 6]** Consider a system consisting of $k$ instances of a resource $R$, being shared by 5 processes. Assume that each process requires a maximum of two instances of resource $R$ and a process can request or release only one instance at a time. Further, a process can request the second instance of the resource only after acqui
- **[gate_cs-2026s1-q44 | deadlock | msq | Ans: [0, 2]]** With respect to deadlocks in an operating system, which of the following statements is/are FALSE?
- **[gate_cs-2025s2-q45 | deadlock | msq | Ans: [2, 3]]** $P=\left\{P_1, P_2, P_3, P_4\right\}$ consists of all active processes in an operating system.  $R=\left\{R_1, R_2, R_3, R_4\right\}$ consists of single instances of distinct types of resources in the system.  The resource allocation graph has the following assignment and claim edges.  Assignment edges: $R_1 \rightarro
- **[gate_cs-2025s2-q44 | memory-management | msq | Ans: [3]]** Consider a demand paging system with three frames, and the following page reference string: 1 2 3 4 5 4 1 6 4 5 1 3 2 . The contents of the frames are as follows initially and after each reference (from left to right):  ![](img/gate_cs/2025s2/q44-s1.png)  The *-marked references cause page replacements.  Which one or m
- **[gate_cs-2025s2-q43 | scheduling | mcq | Ans: 3]** Processes $P 1, P 2, P 3, P 4$ arrive in that order at times $0,1,2$, and 8 milliseconds respectively, and have execution times of $10,13,6$, and 9 milliseconds respectively. Shortest Remaining Time First (SRTF) algorithm is used as the CPU scheduling policy. Ignore context switching times.  Which ONE of the following 
- **[gate_cs-2025s1-q46 | memory-management | nat | Ans: 6]** In optimal page replacement algorithm, information about all future page references is available to the operating system (OS). A modification of the optimal page replacement algorithm is as follows:  The OS correctly predicts only up to next 4 page references (including the current page) at the time of allocating a fra
- **[gate_cs-2025s1-q45 | scheduling | mcq | Ans: 0]** A computer has two processors, $M_1$ and $M_2$. Four processes $P_1, P_2, P_3, P_4$ with CPU bursts of $20,16,25$, and 10 milliseconds, respectively, arrive at the same time and these are the only processes in the system. The scheduler uses non-preemptive priority scheduling, with priorities decided as follows:  $\bull
- **[gate_cs-2025s1-q44 | processes-threads | nat | Ans: 21]** Suppose in a multiprogramming environment, the following C program segment is executed. A process goes into I/O queue whenever an I/O related operation is performed. Assume that there will always be a context switch whenever a process requests for an I/O, and also whenever the process returns from an I/O. The number of
- **[gate_cs-2025s1-q43 | memory-management | mcq | Ans: 0]** Consider a demand paging memory management system with 32-bit logical address, 20 -bit physical address, and page size of 2048 bytes. Assuming that the memory is byte addressable, what is the maximum number of entries in the page table?
