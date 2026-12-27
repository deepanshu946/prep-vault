// GATE CS: Operating Systems — Comprehensive Revision Sheet
// Build & verify: node tools/notes/build_sheet.mjs cs/operating-systems --exam gate_cs --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-operating-systems.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS last-minute revision guide for Operating Systems: processes & threads, fork() & IPC, CPU scheduling, concurrency & synchronization, deadlocks, memory management & virtual memory, and file systems & disk scheduling.',
  refs: ['GATE CS Official Syllabus (Operating Systems)', 'Silberschatz, Galvin & Gagne (Operating System Concepts)', 'GATE CS PYQs 2010–2026 (109 tagged questions)'],
  scope: 'processes-threads (34) · memory-management (23) · scheduling (21) · deadlock (12) · concurrency-synchronization (10) · file-systems (9).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (109 PYQs, 2010–2026)'],
  ['Top Subtopics', 'Processes 34 · Memory 23 · Sched. 21'],
  ['Format', 'MCQ 58 · NAT 32 · MSQ 19'],
  ['Other Units', 'Deadlock 12 · Sync 10 · FS 9'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Operating Systems connects process execution, CPU scheduling, synchronization, deadlock avoidance, virtual memory translation, and persistent storage.')}

${h3(1, 'Processes, Threads & System Calls')}
${C(r`<p>A <b>process</b> is a program in execution with its own virtual address space (text, data, heap, stack) and kernel-maintained <b>PCB</b> (Process Control Block: PID, state, PC, registers, open files, page-table pointer). A <b>thread</b> is the basic unit of CPU execution inside a process.</p>`)}
${SPLIT(G.processStateDiagram, [
  DEF('Schedulers & Queues', r`<b>LTS (Long-Term)</b> moves New→Ready and controls the <b>degree of multiprogramming</b>. <b>STS (Short-Term / CPU)</b> dispatches Ready→Running (runs every few ms). <b>MTS (Medium-Term)</b> swaps processes out/in to disk to relieve memory pressure.`),
  DEF('Context Switch Overhead', r`Saving old PCB + restoring new PCB requires switching to kernel mode, flushing CPU state, and warming caches/TLB. Pure overhead — no useful work runs during a context switch.`),
].join(''), 58)}
${bento(
  span(6, F('Process Tree via <code>fork()</code>', r`$N_{\text{total}} = 2^n,\quad N_{\text{child}} = 2^n - 1$`, r`for $n$ unconditional consecutive <code>fork()</code> calls`)),
  span(6, F('CPU Utilization (I/O Wait $p$, $n$ Procs)', r`$U = 1 - p^n$`, r`$p$ = fraction of time each process waits for I/O`)),
  span(6, F('Short-Circuit <code>fork()</code> Expressions', r`<code>A &amp;&amp; B</code>: B runs iff $A \neq 0$<br><code>A || B</code>: B runs iff $A = 0$`, r`<code>fork()</code> returns <code>0</code> in child, child PID $>0$ in parent`)),
  span(6, F('Degree of Multiprogramming', r`$\text{I/O-bound} \uparrow \implies \text{mix with CPU-bound}$`, r`keeps both CPU and I/O devices busy without thrashing`)),
)}
${VS(
  {
    title: 'User-Level Threads (ULT)',
    items: [
      r`Managed in user space; kernel sees 1 process (many-to-one).`,
      r`Very fast switch & creation — no kernel trap needed.`,
      r`<b>Disadvantage:</b> one blocking syscall blocks the whole process; no true multicore parallelism.`,
    ],
  },
  {
    title: 'Kernel-Level Threads (KLT)',
    items: [
      r`Managed directly by OS kernel (one-to-one / many-to-many).`,
      r`True parallelism across multiple CPU cores; blocking one thread does not block others.`,
      r`<b>Disadvantage:</b> slower creation & context switch (mode switch overhead).`,
    ],
  },
)}
${grid(2,
  MATRIX('Shared vs Private Across Threads',
    ['Component', 'Shared?', 'Notes'],
    [
      ['<b>Code, Data, Heap</b>', 'Yes', 'Same virtual address space'],
      ['<b>Open Files / Signals</b>', 'Yes', 'Per-process descriptor table'],
      ['<b>Stack</b>', 'No (Private)', 'Each thread has local vars/frames'],
      ['<b>Registers & PC</b>', 'No (Private)', 'Saved in TCB on thread switch'],
    ],
  ),
  box('trap', 'Trap — Zombie vs Orphan Processes', r`<p><b>Zombie:</b> child terminated, parent has not called <code>wait()</code> yet (PCB entry stays in table). <b>Orphan:</b> parent terminated before child; adopted by <code>init</code>/<code>systemd</code> (PID 1). Also note <code>printf()</code> buffers stdout across <code>fork()</code> unless flushed with <code>\n</code> or <code>fflush()</code>!</p>`),
)}

${h3(2, 'CPU Scheduling Algorithms')}
${C(r`<p>CPU scheduling chooses which ready process gets the CPU next. Non-preemptive algorithms keep the CPU until the process terminates or blocks for I/O; preemptive algorithms can interrupt a running process on arrival or timer expiry.</p>`)}
${bento(
  span(4, F('Turnaround Time', r`$\mathrm{TAT} = \mathrm{CT} - \mathrm{AT}$`, r`total time spent in system`)),
  span(4, F('Waiting Time', r`$\mathrm{WT} = \mathrm{TAT} - \mathrm{BT}$`, r`time spent in Ready queue`)),
  span(4, F('Response Time', r`$\mathrm{RT} = \mathrm{FT} - \mathrm{AT}$`, r`first CPU dispatch minus arrival`)),
  span(6, F('Exponential Averaging (Burst Prediction)', r`$\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$`, r`$0\le\alpha\le 1$; $\alpha=1$ uses only last burst`)),
  span(6, F('Round Robin Time Quantum', r`$\text{Max Wait} \le (n-1)q$`, r`for $n$ ready processes with quantum $q$`)),
)}
${SPLIT(G.ganttChart, [
  DEF('SRTF Optimality', r`Shortest Remaining Time First (preemptive SJF) minimizes <b>average waiting time</b> and average turnaround time among all scheduling algorithms, assuming all burst times are known.`),
  DEF('Convoy Effect & Starvation', r`<b>FCFS</b> suffers from the convoy effect (short jobs stuck behind one long CPU-bound job). <b>SJF, SRTF, and Priority</b> can starve long/low-priority jobs; fix with <b>aging</b>.`),
].join(''), 58)}
${MATRIX('CPU Scheduling Algorithms at a Glance',
  ['Algorithm', 'Preemptive?', 'Key Property', 'Major Drawback'],
  [
    ['<b>FCFS</b>', 'No', 'FIFO queue; zero starvation', 'Convoy effect; poor avg WT'],
    ['<b>SJF</b>', 'No', 'Optimal non-preemptive avg WT', 'Starvation; needs burst est.'],
    ['<b>SRTF</b>', 'Yes', 'Globally optimal avg WT', 'Starvation; preemption overhead'],
    ['<b>Round Robin</b>', 'Yes', 'Best response time; fair sharing', 'High context switches if $q$ tiny'],
    ['<b>Priority</b>', 'Both', 'Urgent tasks run first', 'Starvation (solved by aging)'],
    ['<b>HRRN</b>', 'No', r`$R = \dfrac{W+S}{S}$ favors short & waiting`, 'Zero starvation; burst needed'],
    ['<b>MLFQ</b>', 'Yes', 'Adapts to CPU vs I/O behavior', 'Complex tuning of queues/boosts'],
  ],
)}
${grid(2,
  NCERT(r`<p><b>Multiprocessor Scheduling:</b> If a single queue is shared across $m$ cores, load is balanced automatically, though cache affinity drops unless soft/hard affinity is used. <b>Asymmetric MP:</b> only one master core runs OS code.</p>`),
  box('key', 'Key Idea — Cannot Be Preemptive', r`<p><b>FCFS</b> (First-Come First-Served) and <b>SJF</b> (non-preemptive version) run to completion; in GATE MCQs asking which algorithm is <i>inherently non-preemptive</i>, the answer is <b>FCFS</b>.</p>`),
)}

${h3(3, 'Concurrency & Process Synchronization')}
${C(r`<p>When concurrent processes or threads access shared data without coordination, a <b>race condition</b> occurs. Any valid Critical Section (CS) solution must satisfy <b>Mutual Exclusion</b> (safety), <b>Progress</b> (liveness), and <b>Bounded Waiting</b> (no starvation).</p>`)}
${bento(
  span(6, F('Counting Semaphore Invariant', r`$S_{\text{final}} = S_{\text{init}} - \#P + \#V$`, r`where $P = \text{wait}()$ and $V = \text{signal}()$`)),
  span(6, F('Processes in CS / Blocked', r`$S \ge 0:\ S\text{ left},\quad S \lt 0:\ |S|\text{ blocked}$`, r`for a standard blocking semaphore`)),
  span(6, F('Peterson’s 2-Process Algorithm', r`<code>flag[i]=true; turn=j;</code><br><code>while(flag[j] &amp;&amp; turn==j);</code>`, r`satisfies ME, Progress, and Bounded Waiting (strict software)`)),
  span(6, F('Strict Alternation (<code>turn</code>)', r`<code>while(turn!=i); /* CS */</code><br><code>turn=j;</code>`, r`satisfies ME &amp; BW, <b>violates Progress</b>`)),
)}
${grid(2,
  STEPS('Classic Synchronization Problems', [
    r`<b>Producer–Consumer (Bounded Buffer):</b> <code>mutex=1</code>, <code>empty=n</code>, <code>full=0</code>. Producer: <code>P(empty)→P(mutex)→add→V(mutex)→V(full)</code>.`,
    r`<b>Readers–Writers:</b> Multiple readers allowed together; writers need exclusive access. Basic solution can starve writers.`,
    r`<b>Dining Philosophers:</b> Deadlock possible if all pick left fork simultaneously. Fix: pick both atomically, limit to $N-1$ seated, or reverse order for one philosopher.`,
  ]),
  MATRIX('Hardware & Language Primitives',
    ['Mechanism', 'Key Feature'],
    [
      ['<b>TestAndSet()</b>', 'Atomic read-modify-write; busy-wait; ME only (unless bounded)'],
      ['<b>Swap() / CAS</b>', 'Atomic compare-and-swap; basis of lock-free structures'],
      ['<b>Binary Semaphore</b>', 'Values {0, 1}; no strict ownership requirement'],
      ['<b>Mutex</b>', 'Lock with owner: only locker can unlock'],
      ['<b>Monitor</b>', 'High-level ADT; implicit ME + condition vars (<code>wait</code>/<code>signal</code>)'],
    ],
  ),
)}
${box('trap', 'Trap — Semaphore Wait Ordering Causes Deadlock', r`<p>In Producer–Consumer, if you swap <code>P(empty)</code> and <code>P(mutex)</code> to <code>P(mutex); P(empty);</code>, the producer can hold <code>mutex</code> while sleeping on a full buffer — deadlocking the consumer forever.</p>`)}

${h3(4, 'Deadlocks')}
${C(r`<p>A deadlock occurs when a set of processes are permanently blocked waiting for resources held by one another. All <b>four Coffman conditions</b> must hold simultaneously for deadlock to exist.</p>`)}
${bento(
  span(6, F('Deadlock-Free Minimum Resources', r`$R \ge \sum_{i=1}^{n} (M_i - 1) + 1$`, r`where process $i$ needs at most $M_i$ instances`)),
  span(6, F('Equal Max Need ($M$ per Process)', r`$R \ge n(M - 1) + 1$`, r`for $n$ processes; pigeonhole bound`)),
  span(6, F('Banker’s Need Matrix', r`$\mathrm{Need}[i,j] = \mathrm{Max}[i,j] - \mathrm{Alloc}[i,j]$`, r`safe iff $\exists$ sequence finishing all processes`)),
  span(6, F('Banker’s Complexity', r`$O(m \cdot n^2)$`, r`$n$ processes, $m$ resource types`)),
)}
${SPLIT(G.deadlockRag, [
  DEF('RAG Cycle Rule', r`<b>Single instance per resource:</b> cycle $\iff$ deadlock (necessary & sufficient).<br><b>Multiple instances per resource:</b> cycle is necessary, <i>NOT</i> sufficient (check Banker’s / reduction).`),
  DEF('4 Coffman Conditions', r`1. <b>Mutual Exclusion</b> · 2. <b>Hold and Wait</b> · 3. <b>No Preemption</b> · 4. <b>Circular Wait</b>. Breaking any <i>one</i> prevents deadlock.`),
].join(''), 58)}
${MATRIX('Four Deadlock Handling Strategies',
  ['Strategy', 'How It Works', 'Key Trade-off / GATE Note'],
  [
    ['<b>Prevention</b>', 'Break at least 1 Coffman condition (e.g., resource ordering breaks circular wait)', 'Low utilization; possible starvation'],
    ['<b>Avoidance</b>', 'Check safety before granting (<b>Banker’s algorithm</b>)', 'Requires knowing <code>Max</code> upfront; $O(mn^2)$'],
    ['<b>Detection & Recovery</b>', 'Wait-for graph (single inst.) or detection algo; abort/preempt victim', 'Every safe state is deadlock-free; unsafe $\neq$ deadlocked'],
    ['<b>Ignorance (Ostrich)</b>', 'Pretend deadlocks never happen (Linux/Windows default)', 'Cheapest when deadlocks are rare'],
  ],
)}

${h3(5, 'Memory Management & Paging')}
${C(r`<p>Modern OSes decouple logical (virtual) addresses from physical RAM frames to eliminate external fragmentation and support multiprogramming. <b>Paging</b> splits memory into fixed-size pages/frames; <b>Segmentation</b> splits it into logical variable-size units.</p>`)}
${bento(
  span(6, F('Logical Address Split', r`$\mathrm{VA} = p + d,\quad d = \log_2(\text{Page})$`, r`entries in PT $= 2^p$`)),
  span(6, F('Physical Address Split', r`$\mathrm{PA} = f + d,\quad f = \log_2(\text{Frames})$`, r`frames $= \mathrm{RAM}/\text{Page}$`)),
  span(4, F('Page Table Size', r`$\mathrm{PT} = 2^p \times \mathrm{PTE}$`, r`round PTE to bytes if needed`)),
  span(8, F('Effective Memory Access Time (TLB)', r`$\mathrm{EMAT} = h(c+m) + (1-h)(c+2m)$`, r`$h$ = TLB hit ratio, $c$ = TLB time, $m$ = RAM time`)),
  span(12, F('Multi-Level Paging (k levels)', r`$\mathrm{EMAT}_k = h(c+m) + (1-h)(c+(k+1)m)$`, r`outer page table must fit inside 1 physical frame`)),
)}
${SPLIT(G.pagingDiagram, [
  DEF('Internal vs External Fragmentation', r`<b>Paging</b> has <i>zero</i> external fragmentation, but average internal fragmentation is $\frac{1}{2}\text{Page Size}$ per process (last page). <b>Segmentation</b> has external fragmentation but zero internal fragmentation.`),
  DEF('Inverted Page Table', r`One entry per <b>physical frame</b> instead of per virtual page — dramatically reduces memory overhead for 64-bit address spaces.`),
].join(''), 60)}
${grid(2,
  MATRIX('Contiguous Allocation Strategies',
    ['Fit', 'Rule', 'Speed / Frag.'],
    [
      ['<b>First Fit</b>', 'First hole $\ge$ size', 'Fastest; low search'],
      ['<b>Best Fit</b>', 'Smallest hole $\ge$ size', 'Slow; tiny leftover holes'],
      ['<b>Worst Fit</b>', 'Largest hole $\ge$ size', 'Slow; leaves big holes'],
      ['<b>Next Fit</b>', 'First Fit from last ptr', 'Spreads allocations'],
    ],
  ),
  DIMCHK('Optimal Page Size Trade-off', [
    r`Small page $\implies$ less internal fragmentation, but <b>larger page table</b>.`,
    r`Large page $\implies$ smaller page table, better disk I/O burst, more internal frag.`,
    r`Classic optimal page size: $P^* = \sqrt{2 \cdot s \cdot e}$ ($s$=process size, $e$=PTE bytes).`,
  ]),
)}

${h3(6, 'Virtual Memory, Page Replacement & Thrashing')}
${C(r`<p>Demand paging loads pages into RAM only when referenced. If a page is missing (<code>valid=0</code>), a <b>page fault</b> trap invokes the OS to fetch the page from disk and update the page table.</p>`)}
${bento(
  span(6, F('EMAT with Page Fault Rate $p$', r`$\mathrm{EMAT} = (1-p)\cdot m + p\cdot T_{\text{PF}}$`, r`$T_{\text{PF}}$ = page fault service time (dominant)`)),
  span(6, F('Modified/Dirty Page Fault Time', r`$T_{\text{PF}} = d\cdot T_{\text{wb}} + (1-d)\cdot T_{\text{read}}$`, r`where $d$ = probability victim page is dirty`)),
)}
${SPLIT(G.thrashingPlot, [
  DEF('Thrashing & Working Set', r`When the sum of active working sets exceeds available frames, processes spend more time paging than executing — <b>CPU utilization collapses</b>. Cure: suspend processes (MTS) or use <b>Working-Set / PFF</b> (Page-Fault Frequency) control.`),
  DEF('Belady’s Anomaly', r`Increasing frames can <i>increase</i> page faults in non-stack algorithms like <b>FIFO</b>. Stack algorithms (<b>LRU</b>, <b>Optimal</b>) never suffer Belady’s anomaly.`),
].join(''), 58)}
${MATRIX('Page Replacement Algorithms Comparison',
  ['Algorithm', 'Rule', 'Belady’s Anomaly?', 'Exam Note'],
  [
    ['<b>FIFO</b>', 'Evict oldest loaded page', '<b>Yes</b>', 'Simple queue; ignores locality'],
    ['<b>Optimal (OPT)</b>', 'Evict page used farthest in future', 'No', 'Theoretical min faults (offline)'],
    ['<b>LRU</b>', 'Evict least recently used page', 'No', 'Strong locality; costly hardware'],
    ['<b>MRU</b>', 'Evict most recently used page', 'No', 'Good for cyclic scans'],
    ['<b>Clock / 2nd Chance</b>', 'FIFO + reference bit', 'Yes', 'Practical LRU approximation'],
  ],
)}

${h3(7, 'File Systems & Disk Scheduling')}
${C(r`<p>File systems map human-readable names to disk blocks via allocation tables and metadata structures (UNIX <b>i-node</b>). Disk access time is dominated by mechanical <b>seek time</b>, which disk scheduling algorithms minimize.</p>`)}
${bento(
  span(6, F('Disk Transfer & Access Time', r`$T_{\text{access}} = T_{\text{seek}} + T_{\text{rot}} + T_{\text{transfer}}$`, r`avg rotational latency $= \dfrac{1}{2}\times\dfrac{60}{\mathrm{RPM}}\text{ s}$`)),
  span(6, F('UNIX i-node Max File Size', r`$S_{\max} = \left(D + k + k^2 + k^3\right)\times B$`, r`$k = B / P$ (pointers per block), $B$ = block size`)),
  span(6, F('Disk Capacity (CHS)', r`$C = \text{Cyl}\times\text{Heads}\times\text{Sectors}\times B_{\text{sec}}$`, r`total bytes on magnetic platter`)),
  span(6, F('Free-Space Bit Vector', r`$\text{Bits} = \text{Disk Size} / \text{Block Size}$`, r`1 bit per block; easy contiguous scan`)),
)}
${SPLIT(G.diskSeekPlot, [
  DEF('Disk Scheduling Policies', r`<b>FCFS:</b> arrival order, fair, high seek. <b>SSTF:</b> nearest request next, low avg seek, can starve. <b>SCAN (Elevator):</b> sweeps to disk end (0/max) and reverses. <b>C-SCAN:</b> sweeps one way, jumps back to 0 (uniform wait). <b>LOOK/C-LOOK:</b> reverses at last request instead of disk boundary.`),
].join(''), 58)}
${MATRIX('File Allocation Methods',
  ['Method', 'Random Access', 'External Frag.', 'Max File Size / Notes'],
  [
    ['<b>Contiguous</b>', 'Fast $O(1)$', 'Yes', 'Hard to grow files; best sequential read'],
    ['<b>Linked / FAT</b>', 'Slow $O(n)$ (FAT caches in RAM)', 'No', 'Pointer overhead per block'],
    ['<b>Indexed (i-node)</b>', 'Fast $O(1)$ / $O(\text{depth})$', 'No', 'Scales via single/double/triple indirect blocks'],
  ],
)}
${grid(2,
  NCERT(r`<p><b>RAID Quick Guide:</b> <b>RAID 0</b> = striping (no redundancy, max speed). <b>RAID 1</b> = mirroring (50% overhead, fast read). <b>RAID 5</b> = distributed parity (survives 1 disk failure, $n-1$ usable). <b>RAID 6</b> = dual parity (survives 2 failures).</p>`),
  box('trap', 'Trap — SCAN vs LOOK Cylinder Count', r`<p>In GATE NATs, read carefully whether the question says <b>SCAN</b> (must go all the way to cylinder <code>0</code> or <code>N−1</code>) or <b>LOOK</b> (turns around at the furthest pending request). Mixing them up costs 2 marks!</p>`),
)}

${h3(8, 'Worked Examples (GATE CS PYQ Archetypes)')}
${ex(
  r`Ex 1 · <code>fork()</code> Process Count (Processes &amp; Threads)`,
  r`<p>How many <b>child processes</b> are created by <code>if (fork() &amp;&amp; fork()) { fork(); }</code>?</p>
  <p><b>Thought Process:</b> First <code>fork()</code> creates P1 (child returns 0, short-circuits <code>&amp;&amp;</code>, skips inner <code>fork()</code>). Parent (P0) runs second <code>fork()</code> creating P2: P2 gets 0 (skips body), P0 gets &gt;0 (runs body, creates P3).</p>`,
  r`Total processes = 4 (P0, P1, P2, P3) ⇒ <b>3 child processes</b>.`
)}
${ex(
  r`Ex 2 · Deadlock-Free Minimum Resources (Deadlock, NAT)`,
  r`<p>5 processes share identical instances of resource $R$. Each process needs at most 3 instances. What is the minimum $k$ guaranteeing no deadlock?</p>
  <p><b>Thought Process:</b> Worst case gives every process $M-1 = 2$ instances ($5\times 2 = 10$), so they all wait for their 3rd. Adding just 1 more breaks the deadlock.</p>`,
  r`$k_{\min} = n(M-1)+1 = 5(3-1)+1 = \mathbf{11}$.`
)}
${ex(
  r`Ex 3 · SRTF Average Waiting Time (Scheduling, NAT)`,
  r`<p>Processes: P1(AT=0, BT=7), P2(AT=2, BT=4), P3(AT=4, BT=1), P4(AT=5, BT=4). Find avg WT under SRTF.</p>
  <p><b>Thought Process:</b> From the Gantt chart in §2: CT = {P1:16, P2:7, P3:5, P4:11}. TAT = CT−AT = {16, 5, 1, 6}. WT = TAT−BT = {9, 1, 0, 2}.</p>`,
  r`Avg WT $= (9+1+0+2)/4 = 12/4 = \mathbf{3.0\text{ ms}}$.`
)}
${ex(
  r`Ex 4 · Page Table Entries &amp; Size (Memory Management, MCQ)`,
  r`<p>32-bit logical address, 20-bit physical address, page size 2048 B ($2^{11}$ B), byte-addressable. Max entries in page table?</p>
  <p><b>Thought Process:</b> Offset $d = 11$ bits. Virtual page number bits $p = 32 - 11 = 21$. Page table has one entry per virtual page (independent of physical address size!).</p>`,
  r`Max entries $= 2^{21}$ (physical address bits only set the frame number width $f=9$).`
)}
${ex(
  r`Ex 5 · TLB Effective Memory Access Time (Memory Management, NAT)`,
  r`<p>TLB access time = 10 ns, RAM access time = 100 ns, TLB hit ratio = 90%. Compute EMAT.</p>
  <p><b>Thought Process:</b> Hit: $10+100=110$ ns. Miss: $10+100+100=210$ ns.</p>`,
  r`$\mathrm{EMAT} = 0.9(110) + 0.1(210) = 99 + 21 = \mathbf{120\text{ ns}}$.`
)}
${ex(
  r`Ex 6 · UNIX i-node Maximum File Size (File Systems, NAT)`,
  r`<p>Block size $B = 4\text{ KB}$, block pointer $P = 4\text{ B}$. i-node has 12 direct, 1 single-indirect, and 1 double-indirect pointer. Find max file size.</p>
  <p><b>Thought Process:</b> $k = B/P = 4096/4 = 1024 = 2^{10}$ pointers/block. Blocks $= 12 + 2^{10} + 2^{20}$.</p>`,
  r`$S_{\max} = (12 + 2^{10} + 2^{20})\times 4\text{ KB} \approx \mathbf{4.004\text{ GB}}$.`
)}

${h3(9, 'Last-minute checklist')}
${PTS('Quick Pre-Exam Verification', [
  r`Trace <code>fork()</code> with short-circuit <code>&amp;&amp;</code> / <code>||</code> carefully: child gets <code>0</code>, parent gets PID $>0$.`,
  r`Always double-check CT, TAT = CT−AT, and WT = TAT−BT using a clean Gantt chart.`,
  r`Verify all 4 Coffman conditions; remember <b>unsafe state $\neq$ deadlocked</b>.`,
  r`For single-instance RAG: cycle $\iff$ deadlock. For multi-instance: run Banker’s / reduction.`,
  r`In paging, page table entries depend on <b>logical address</b> ($2^{VA-d}$), not physical RAM.`,
  r`Confirm whether disk questions specify <b>SCAN</b> (touches 0/max) or <b>LOOK</b> (stops at last request).`,
  r`Keep <code>P(empty)</code> before <code>P(mutex)</code> in Producer–Consumer to avoid deadlock.`,
])}
{{CTA}}`
