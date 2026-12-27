---
exam: gate_cs
section: Computer Science & IT
subject: cs
chapter: computer-organization
name: Computer Organization
pyq_count: 140
---
## Official Syllabus Subtopics
- : alu-datapath-control (8 PYQs)
- : io (21 PYQs)
- : machine-instructions (22 PYQs)
- : memory-hierarchy (62 PYQs)
- : pipelining (27 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 140
- Question types: {'mcq': 58, 'nat': 73, 'msq': 9}
- Subtopic distribution: {'memory-hierarchy': 62, 'pipelining': 27, 'machine-instructions': 22, 'io': 21, 'alu-datapath-control': 8}

## Representative Text PYQ Stems (up to 12)
- **[gate_cs-2026s2-q46 | memory-hierarchy | nat | Ans: 3]** Consider contiguous allocation of physical memory to processes using variable partitioning scheme. Suppose there are 8 holes in the memory of sizes $20 \mathrm{~KB}, 4 \mathrm{~KB}$, $25 \mathrm{~KB}, 18 \mathrm{~KB}, 7 \mathrm{~KB}, 9 \mathrm{~KB}, 15 \mathrm{~KB}$, and 12 KB . Assume that no two holes are adjacent. T
- **[gate_cs-2026s2-q45 | memory-hierarchy | nat | Ans: 1536]** A system has a Translation Lookaside Buffer (TLB) that has a reach of 1 MB . TLB reach is defined as the total amount of physical memory that can be accessed through the TLB entries. The paging system uses pages of size 4 KB . The virtual address space is 64 GB and physical address space is 1 GB . If each TLB entry sto
- **[gate_cs-2026s2-q19 | pipelining | nat | Ans: 2.34]** A non-pipelined instruction execution unit that operates at 1.6 GHz clock takes an average of 5 clock cycles to complete the execution of an instruction. To improve the performance, the system was pipelined with a goal of achieving an average throughput of one instruction per clock cycle. However, it could operate only
- **[gate_cs-2026s2-q18 | memory-hierarchy | nat | Ans: 128]** Consider a system with 1 MB physical memory and a word length of 1 byte. The system uses a direct mapped cache, with block numbers starting from 0 . The word with physical address 0xA2C28 is mapped to the cache block number $176_{10}$. The maximum possible size of the cache (in KB ) for this configuration is $\_\_\_\_$
- **[gate_cs-2026s2-q17 | memory-hierarchy | msq | Ans: [0, 1]]** Consider a system with a processor and a 4 KB direct mapped cache with block size of 16 bytes. The system has a 16 MB physical memory. Four words $\mathrm{P}, \mathrm{Q}, \mathrm{R}$, and S are accessed by the processor in the same order 10 times. That is, there are a total of 40 memory references in the sequence $\mat
- **[gate_cs-2026s2-q16 | machine-instructions | mcq | Ans: 1]** Consider a processor that has 16 general purpose registers and it uses 2-byte instruction format for all its instructions. Variable-sized opcodes are permitted. There are three different types of instructions; M-type, R-type, and C-type. Each M-type instruction has 2 register operands and a 6 -bit immediate operand. Ea
- **[gate_cs-2026s2-q15 | io | mcq | Ans: 2]** Consider the following two statements about interrupt handling mechanisms in a CPU.  S1: In non-vectored interrupt mechanism, it usually takes more time to start the Interrupt Service Routine (ISR) when compared to that in a vectored interrupt mechanism.  S2: In daisy-chain interrupt mechanism, the CPU polls all the in
- **[gate_cs-2026s1-q47 | io | nat | Ans: 77.3]** Consider a hard disk with a rotational speed of 15000 rpm . The time to move the read/ write head from a track to its adjacent track is 1 millisecond. Initially, the head is on track 0 . The number of sectors per track is 400 . The sector size is 1024 bytes. It is necessary to transfer data from 10 randomly located sec
- **[gate_cs-2026s1-q46 | memory-hierarchy | msq | Ans: [1, 2]]** Consider a system that has a cache memory unit and a memory management unit (MMU). The address input to the cache memory is a physical address. The MMU has a translation lookaside buffer (TLB). Assume that when a page is evicted from the main memory, the corresponding blocks in the cache are marked as invalid.  For a g
- **[gate_cs-2026s1-q18 | pipelining | nat | Ans: 95]** The EX stage of a pipelined processor performs the memory read operations for LOAD instructions, and the operations for the arithmetic and logic instructions. Let $t_{E X}$ denote the time taken by the EX stage to perform the operation for an instruction. For each instruction type, the values of $t_{E X}$ and $M$ (the 
- **[gate_cs-2026s1-q17 | memory-hierarchy | mcq | Ans: 0]** The size of the physical address space of a processor is $2^{32}$ bytes. The capacity of a cache memory unit is $2^{23}$ bytes. The cache block size is 128 bytes. The cache memory unit can be built as a direct mapped cache or as a $K$-way set-associative cache, where $K=2^L$ and $L \in\{1,2,3\}$. Let the length of the 
- **[gate_cs-2026s1-q15 | pipelining | mcq | Ans: 1]** Which one of the following dependencies among the register operands of different instructions can cause a data hazard in a pipelined processor?
