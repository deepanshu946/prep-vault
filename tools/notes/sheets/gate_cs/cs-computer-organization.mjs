// GATE CS Computer Organization & Architecture
// Build and lint: node tools/notes/build_sheet.mjs cs/computer-organization --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-computer-organization.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The highest-yield hardware chapter in GATE CS (140 PYQs, 2010–2026): machine instructions and addressing modes, ALU/datapath and hardwired vs microprogrammed control, instruction pipelining with hazards and forwarding, memory hierarchy (cache mapping, EMAT, TLB, virtual memory), and I/O interfaces including interrupts, DMA, and magnetic disk timing.',
  refs: ['Carl Hamacher, Zvonko Vranesic, Safwat Zaky · Computer Organization', 'David Patterson & John Hennessy · Computer Organization and Design', 'GATE CS Official Syllabus · Computer Organization & Architecture'],
  scope: 'machine instructions & addressing modes · ALU, data-path & control unit · instruction pipelining & hazards · memory hierarchy (cache, interleaving, main memory) · I/O interface (interrupt, DMA, disk).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (140 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Memory 44% · Pipe 19% · ISA 16% · I/O 15% · ALU 6%'],
  ['Format', '52% NAT · 41% MCQ · 6% MSQ'],
  ['Syllabus', 'GATE CS · Computer Organization & Architecture'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Machine instructions drive the ALU & control unit, which are overlapped in a pipeline, fed by the memory hierarchy (cache/TLB/VM), and connected to peripherals via interrupts and DMA.')}

${h3(1, 'Machine Instructions, Encoding & Addressing Modes')}
${C(r`<p>An instruction specifies an operation (<b>opcode</b>) and its operands (registers, immediates, or memory addresses). Because GATE CS frequently asks for the maximum number of instructions or remaining opcodes in fixed-length encoding, use the <b>expanding-opcode</b> counting rule rather than guessing bit splits.</p>`)}
${bento(
  span(6, F('Fixed-Length Instruction Slots', r`$\text{Slots} = 2^{L} \;\;(L = \text{instr length in bits})$`, r`for a $B$-byte instruction, $L = 8B$`)),
  span(6, F('Expanding-Opcode Remaining Count', r`$N_{\text{free}} = \big(2^{L} - \sum_i n_i \cdot 2^{b_i}\big) / 2^{b_{\text{next}}}$`, r`$n_i$ = count of type $i$, $b_i$ = operand bits of type $i$`)),
  span(6, F('Register Field Width', r`$b_{\text{reg}} = \lceil \log_2 R \rceil \text{ bits}$`, r`$R$ = number of general-purpose registers`)),
  span(6, F('Word- vs Byte-Addressable Memory', r`$\text{Words} = \dfrac{\text{Capacity (bytes)}}{\text{Word size (bytes)}}$`, r`address bits $= \log_2(\text{addressable units})$`)),
)}
${DEF('Endianness & Alignment', r`<b>Little-endian</b> stores the least significant byte (LSB) at the lowest memory address (x86, ARM default); <b>big-endian</b> stores the most significant byte (MSB) at the lowest address (network byte order). An $n$-byte word is <b>aligned</b> when its starting address is divisible by $n$.`)}
${T('Complete Addressing Modes Reference',
  ['Mode', 'Effective Address (EA)', 'Memory Accesses*', 'Primary Use / Note'],
  [
    ['<b>Implied</b>', r`Operand implicit in opcode`, r`0`, r`Stack / accumulator ops (e.g., <code>CLC</code>)`],
    ['<b>Immediate</b>', r`Operand is inside instruction`, r`0`, r`Constants; fastest, limited bit width`],
    ['<b>Register</b>', r`$\text{Operand} = R_i$`, r`0`, r`Fastest variable access; small register ID`],
    ['<b>Direct (Absolute)</b>', r`$\text{EA} = A$`, r`1`, r`Global variables; fixed address`],
    ['<b>Indirect</b>', r`$\text{EA} = M[A]$`, r`2`, r`Pointers; extra memory reference`],
    ['<b>Register Indirect</b>', r`$\text{EA} = [R_i]$`, r`1`, r`Array traversal, pointers without $A$ field`],
    ['<b>Auto-Inc / Dec</b>', r`$\text{EA} = [R_i]$, then $R_i \leftarrow R_i \pm d$`, r`1`, r`Loops & stacks; $d$ = operand size`],
    ['<b>Indexed</b>', r`$\text{EA} = A + [R_{\text{idx}}]$`, r`1`, r`Array element <code>arr[i]</code>`],
    ['<b>Base-Register</b>', r`$\text{EA} = [R_{\text{base}}] + \text{offset}$`, r`1`, r`Struct fields & code relocation`],
    ['<b>PC-Relative</b>', r`$\text{EA} = \text{PC}_{\text{next}} + \text{offset}$`, r`1 (target)`, r`Position-independent branches (<code>BEQ</code>)`],
  ],
)}
${grid(2,
  box('key', 'Key Idea — PC-Relative Branch Range', r`<p>With a $k$-bit signed 2’s-complement offset, the branch reaches $[-2^{k-1}, +2^{k-1}-1]$ <b>instructions</b> (or bytes, depending on ISA) relative to the <b>updated PC</b> (address of the next instruction).</p>`),
  box('trap', 'Trap — 3-Address vs 2-Address vs 1-Address vs 0-Address', r`<p>Fewer explicit addresses make instructions shorter but require <b>more instructions</b> per expression: <code>(A+B)×(C+D)</code> takes 3 ops (3-addr), 4 ops (2-addr), 6 ops (1-addr), and 7 ops (0-addr stack).</p>`),
)}

${h3(2, 'CPU Performance, ALU, Datapath & Control Unit')}
${C(r`<p>Processor performance is governed by the classic <b>CPU Time Equation</b>: total execution time depends on instruction count ($IC$), average cycles per instruction ($CPI$), and clock cycle time ($T_c = 1/f$). Optimizing one factor often hurts another (e.g., deeper pipelines reduce $T_c$ but raise $CPI$).</p>`)}
${bento(
  span(7, F('CPU Execution Time Equation', r`$T_{\text{CPU}} = IC \times CPI \times T_c = \dfrac{IC \times CPI}{f}$`, r`unit: seconds; $f$ = clock frequency in Hz`)),
  span(5, F('Average CPI', r`$CPI = \sum_i p_i \cdot CPI_i$`, r`$p_i$ = fraction of instruction class $i$`)),
  span(6, F('MIPS Rating', r`$\text{MIPS} = \dfrac{IC}{T_{\text{CPU}} \times 10^6} = \dfrac{f}{CPI \times 10^6}$`, r`cannot compare different ISAs fairly`)),
  span(6, F('Amdahl’s Law (Speedup)', r`$S = \dfrac{1}{(1 - f_e) + f_e / s_e}$`, r`$f_e$ = enhanced fraction, $s_e$ = local speedup`)),
)}
${MAP('Single-Cycle CPU Datapath Overview', G.datapathFlow, 'Data flows left-to-right from PC → Instruction Memory → Register File → ALU → Data Memory → Write-Back Mux. Dashed arrow shows the result written back to the Register File on the clock edge.')}
${VS(
  {
    title: 'Hardwired Control Unit',
    items: [
      'Implemented using fixed combinational logic (gates, decoders, flip-flops).',
      '<b>Faster</b>; ideal for RISC processors with simple, regular ISAs.',
      'Hard to modify or add new instructions without redesigning hardware.',
      'Control signals generated directly from opcode + timing step + flags.',
    ],
  },
  {
    title: 'Microprogrammed Control Unit',
    items: [
      'Control signals stored as microinstructions inside a <b>Control Memory (CM)</b>.',
      '<b>Slower</b> due to CM fetch; ideal for CISC processors with complex ops.',
      'Easy to modify, patch, or extend by updating microprogram ROM.',
      'Horizontal = wide word, zero decoding, fast; Vertical = encoded, narrow, slower.',
    ],
  },
)}
${bento(
  span(6, F('Horizontal Microinstruction Width', r`$W_{\text{horiz}} = C_{\text{signals}} + \lceil\log_2 N_{\text{seq}}\rceil + B_{\text{addr}}$`, r`1 bit per control signal; no decoder needed`)),
  span(6, F('Vertical Microinstruction Width', r`$W_{\text{vert}} = \sum_g \lceil\log_2(k_g + 1)\rceil + B_{\text{cond}} + B_{\text{addr}}$`, r`mutually exclusive signals grouped ($+1$ for NOP)`)),
)}
${box('key', 'Key Idea — RISC vs CISC', r`<p><b>RISC</b>: fixed-length instructions, load/store architecture, large register file, hardwired control, low CPI (~1). <b>CISC</b>: variable-length instructions, memory-to-memory ops, fewer registers, microprogrammed control, higher CPI.</p>`)}
${STEPS('Single-Cycle vs Multi-Cycle Clock Period', [
  r`<b>Single-Cycle:</b> Every instruction completes in 1 cycle: $T_c = \max(\text{all instruction delays})$, typically dominated by <code>LOAD</code> ($t_{IF}+t_{ID}+t_{EX}+t_{MEM}+t_{WB}$).`,
  r`<b>Multi-Cycle:</b> Each step takes 1 short cycle: $T_c = \max(t_{IF}, t_{ID}, t_{EX}, t_{MEM}, t_{WB})$, and instructions take only the cycles they need (e.g., branch = 3, ALU = 4, load = 5).`,
])}

${h3(3, 'Instruction Pipelining, Hazards & Forwarding')}
${C(r`<p>Pipelining overlaps the execution of multiple instructions across $k$ stages separated by <b>inter-stage pipeline registers (latches)</b>. Ideal throughput is 1 instruction per clock cycle, but real performance is limited by latch overhead, unbalanced stages, and structural, data, or control hazards.</p>`)}
${MAP('5-Stage RISC Pipeline with Forwarding Paths', G.pipelineStages, 'Dashed red arrows show operand forwarding (bypassing) from EX/MEM and MEM/WB latches straight into the EX ALU inputs to eliminate most RAW stalls.')}
${bento(
  span(6, F('Pipeline Clock Period', r`$T_p = \max_i(t_i) + t_{\text{latch}}$`, r`without latches, $T_p = \max_i(t_i)$`)),
  span(6, F('Time for $n$ Instructions ($k$ stages)', r`$T(n) = (k + n - 1)\,T_p + \text{stall cycles} \cdot T_p$`, r`steady-state ($n \to \infty$): $CPI_{\text{ideal}} = 1$`)),
  span(6, F('Pipeline Speedup (with stalls)', r`$S = \dfrac{T_{\text{non-pipe}}}{T_{\text{pipe}}} = \dfrac{t_{\text{np}}}{(1 + s)\,T_p}$`, r`if $T_p = t_{\text{np}}/k$, then $S = k/(1+s)$`)),
  span(6, F('Branch Stall Cycles per Instruction', r`$s_{\text{branch}} = f_b \times b_{\text{penalty}}$`, r`$f_b$ = branch fraction, $b_{\text{penalty}}$ = flush cycles`)),
)}
${SPLIT(G.speedupPlot, [
  F('Throughput', r`$\text{Th} = \dfrac{1}{(1+s)\,T_p}$`, r`instructions per second`),
  F('Efficiency', r`$\eta = \dfrac{S}{k} = \dfrac{1}{1+s}$`, r`ideal $k$-stage balanced pipe`),
  F('Unbalanced Pipe', r`$S_{\max} = \dfrac{\sum_i t_i}{\max_i(t_i) + t_{\text{latch}}}$`, r`bottleneck stage limits speed`),
].join(''), 95)}
${MATRIX('The Three Types of Pipeline Hazards',
  ['Hazard Type', 'Cause', 'Dependency / Example', 'Primary Mitigation'],
  [
    ['<b>Structural</b>', r`Two instructions need the same hardware unit in the same cycle`, r`Single memory for IF and MEM`, r`Duplicate hardware (Harvard L1 I/D caches) or stall`],
    ['<b>Data (RAW)</b>', r`True dependency: consumer reads before producer writes`, r`<code>ADD R1,R2,R3</code> then <code>SUB R4,R1,R5</code>`, r`<b>Forwarding</b>; load-use still needs 1 stall`],
    ['<b>Data (WAR / WAW)</b>', r`False (name) dependencies: anti / output dependency`, r`Out-of-order issue writes same register`, r`<b>Register renaming</b> (Tomasulo / ROB)`],
    ['<b>Control</b>', r`Branch / jump changes PC after next instr is fetched`, r`<code>BEQ</code> resolved in EX or ID`, r`Branch prediction, delayed branch, flush`],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Load-Use Hazard with Forwarding', r`<p>Even with full EX/MEM and MEM/WB forwarding, a <code>LOAD R1, 0(R2)</code> followed immediately by <code>ADD R3, R1, R4</code> still incurs <b>1 stall cycle</b> because the loaded data is ready only at the end of MEM, whereas EX needs it at the start of EX.</p>`),
  box('trap', 'Trap — In-Order 5-Stage Pipeline Hazards', r`<p>In a classic in-order 5-stage RISC pipeline (IF-ID-EX-MEM-WB), <b>only RAW</b> causes data hazards. WAR and WAW cannot occur because all reads happen in ID and all writes happen in WB in strict program order.</p>`),
)}

${h3(4, 'Memory Hierarchy & Cache Mapping')}
${C(r`<p><b>Memory hierarchy</b> exploits <b>temporal locality</b> (recently accessed items are likely accessed again soon) and <b>spatial locality</b> (nearby addresses are likely accessed together). The cache sits between the CPU and main memory, storing fixed-size <b>blocks (lines)</b>.</p>`)}
${MAP('Cache Address Breakdown by Mapping Policy', G.cacheMappingFlow, 'All three schemes split the physical address into [Tag | Index | Offset]. Increasing associativity shrinks Index and grows Tag by the same number of bits.')}
${bento(
  span(6, F('Block Offset & Number of Blocks', r`$\text{Offset} = \log_2(B), \quad N_{\text{blocks}} = \dfrac{C}{B}$`, r`$C$ = cache data size, $B$ = block size (bytes)`)),
  span(6, F('Number of Sets ($k$-Way Associative)', r`$N_{\text{sets}} = \dfrac{C}{k \cdot B}, \quad \text{Index} = \log_2(N_{\text{sets}})$`, r`DM: $k=1$; FA: $k=N_{\text{blocks}}$ (Index $= 0$)`)),
  span(6, F('Tag Bits Formula', r`$\text{Tag} = \text{PA} - \text{Index} - \text{Offset}$`, r`where $\text{PA} = \log_2(\text{Main Memory size})$`)),
  span(6, F('Total Tag Memory Size', r`$M_{\text{tag}} = N_{\text{blocks}} \times (\text{Tag} + \text{Valid} + \text{Dirty} + \text{LRU})$`, r`in bits; Dirty only for write-back cache`)),
)}
${T('Cache Mapping Comparison (PA bits, Cache $C$, Block $B$)',
  ['Property', 'Direct Mapped ($k=1$)', '$k$-Way Set Associative', 'Fully Associative'],
  [
    ['<b>Index bits</b>', r`$\log_2(C/B)$`, r`$\log_2(C/(kB))$`, r`$0$`],
    ['<b>Tag bits</b>', r`$\text{PA} - \log_2(C)$`, r`$\text{PA} - \log_2(C/k)$`, r`$\text{PA} - \log_2(B)$`],
    ['<b>Comparators</b>', r`$1$`, r`$k$ (in parallel)`, r`$C/B$`],
    ['<b>Conflict misses</b>', r`Highest`, r`Moderate`, r`<b>Zero</b>`],
    ['<b>Hardware cost</b>', r`Lowest`, r`Balanced`, r`Highest`],
  ],
)}
${SPLIT(G.amatPlot, [
  F('Simultaneous (Parallel) EMAT', r`$T_{\text{avg}} = h\,T_c + (1-h)\,T_m$`, r`CPU checks cache & RAM together`),
  F('Hierarchical (Serial) EMAT', r`$T_{\text{avg}} = h\,T_c + (1-h)(T_c + T_m)$`, r`$T_c + (1-h)\,M$ where $M = \text{miss penalty}$`),
  F('Two-Level (L1 + L2) EMAT', r`$T_{\text{avg}} = T_1 + m_1\big(T_2 + m_2 T_m\big)$`, r`$m_1, m_2$ = local miss rates`),
].join(''), 95)}
${VS(
  {
    title: 'Write-Through',
    items: [
      'Writes update both cache and main memory immediately.',
      'Simpler coherence; no <b>dirty bit</b> needed.',
      'Higher memory bus traffic (often paired with a write buffer).',
      'Write-no-allocate is common on write misses.',
    ],
  },
  {
    title: 'Write-Back',
    items: [
      'Writes update cache only; <b>dirty bit = 1</b> marks modified block.',
      'Modified block written to RAM only on eviction.',
      'Lower bus traffic; better for write-heavy workloads.',
      'Write-allocate brings the block into cache on a write miss.',
    ],
  },
)}
${grid(2,
  box('key', 'Key Idea — 3 Cs of Cache Misses', r`<p><b>Compulsory (Cold)</b>: first access to a block (reduce with larger blocks/prefetching). <b>Capacity</b>: cache too small for working set. <b>Conflict</b>: multiple blocks map to the same set (reduce with higher associativity).</p>`),
  box('trap', 'Trap — Inclusion & Aliasing', r`<p>With a <b>physically-indexed, physically-tagged (PIPT)</b> cache, address translation happens before cache lookup (no aliasing, but slower). A <b>VIPT</b> cache overlaps TLB lookup with cache indexing when $\text{Index}+\text{Offset} \le \text{Page Offset bits}$.</p>`),
)}

${h3(5, 'Virtual Memory, Paging & TLB')}
${C(r`<p>Virtual memory gives each process a private, contiguous <b>virtual address space (VAS)</b> mapped to non-contiguous frames in the <b>physical address space (PAS)</b> via a page table. A <b>Translation Lookaside Buffer (TLB)</b> caches recent virtual-to-physical page translations.</p>`)}
${bento(
  span(6, F('Virtual & Physical Address Split', r`$\text{VA} = [\text{VPN} \mid \text{Offset}], \quad \text{PA} = [\text{PFN} \mid \text{Offset}]$`, r`$\text{Offset} = \log_2(\text{Page Size})$; identical in VA and PA`)),
  span(6, F('Page Table Size', r`$\text{PT Size} = 2^{\text{VPN bits}} \times \text{PTE size (bytes)}$`, r`$\text{PTE} \supseteq \text{PFN} + \text{Valid} + \text{Dirty} + \text{Protection}$`)),
  span(6, F('TLB Reach', r`$\text{Reach} = N_{\text{TLB entries}} \times \text{Page Size}$`, r`total memory mapped without a TLB miss`)),
  span(6, F('EMAT with TLB (1-level PT)', r`$T_{\text{eff}} = h(T_{\text{tlb}} + T_m) + (1-h)(T_{\text{tlb}} + 2T_m)$`, r`for $L$-level PT, miss takes $(L+1)T_m$`)),
)}
${DERIVE('Two-Level Paging — Outer Page Table Sizing', [
  ['Given', r`VA bits, page size $P = 2^p$, and PTE size $e = 2^q$ bytes.`],
  ['Inner page table', r`One page holds $P/e = 2^{p-q}$ PTEs, so the inner index uses $p-q$ bits.`],
  ['Outer index', r`$\text{Outer bits} = \text{VA} - p - (p - q) = \text{VA} - 2p + q$.`],
  ['Outer PT size', r`$= 2^{\text{Outer bits}} \times e$ bytes. Always keep adding levels until the top table fits in 1 page!`],
])}
${box('key', 'Key Idea — Memory Interleaving', r`<p><b>High-order interleaving</b> splits consecutive addresses across the same module (poor parallelism). <b>Low-order interleaving</b> assigns consecutive addresses to <i>different</i> memory banks (bank = addr mod $m$), allowing simultaneous access to $m$ words in one bus cycle for burst/cache-line fills.</p>`)}

${h3(6, 'I/O Interface, Interrupts, DMA & Magnetic Disk Timing')}
${C(r`<p>Peripherals are orders of magnitude slower than the CPU. Data transfers use one of three mechanisms: <b>Programmed I/O</b> (polling), <b>Interrupt-Driven I/O</b>, or <b>Direct Memory Access (DMA)</b>. Memory-mapped I/O shares the address space with RAM; isolated I/O uses a separate address space and <code>IN/OUT</code> instructions.</p>`)}
${MAP('Evolution of I/O Data Transfer Modes', G.ioModesFlow, 'Moving right frees the CPU from busy-waiting (Interrupts) and from copying every word through registers (DMA).')}
${MATRIX('Interrupt Handling & Priority Mechanisms',
  ['Mechanism', 'How Vector / Device Is Identified', 'Speed', 'Key Trade-off'],
  [
    ['<b>Non-Vectored</b>', r`CPU jumps to a fixed ISR and polls devices in software`, r`Slowest`, r`Minimal hardware; high interrupt latency`],
    ['<b>Vectored</b>', r`Interrupting device supplies its ISR vector address on the bus`, r`Fastest`, r`Requires extra bus/controller logic`],
    ['<b>Daisy-Chain</b>', r`Hardware grant signal propagates serially from highest to lowest priority`, r`Medium`, r`Simple wiring; low-priority devices can starve`],
  ],
)}
${bento(
  span(6, F('DMA Cycle Stealing CPU Stall %', r`$\text{Stall \%} = \dfrac{R_{\text{I/O}}}{B_{\text{mem}}} \times 100\%$`, r`DMA steals 1 bus cycle per word transferred`)),
  span(6, F('Avg Rotational Latency', r`$T_{\text{rot}} = \dfrac{1}{2} \times \dfrac{60}{\text{RPM}} \text{ sec} = \dfrac{30000}{\text{RPM}} \text{ ms}$`, r`half of one full disk revolution`)),
  span(6, F('Disk Transfer Time (for $S$ bytes)', r`$T_{\text{trans}} = \dfrac{S}{\text{Track Capacity}} \times T_{\text{full rev}}$`, r`where $T_{\text{full rev}} = 60/\text{RPM}$ sec`)),
  span(6, F('Total Disk Access Time', r`$T_{\text{disk}} = T_{\text{seek}} + T_{\text{rot}} + T_{\text{trans}}$`, r`add controller overhead if given`)),
)}
${box('trap', 'Trap — DMA Modes: Burst vs Cycle Stealing', r`<p>In <b>Burst mode</b>, DMA holds the bus until the entire block finishes (CPU blocked, max I/O throughput). In <b>Cycle Stealing</b>, DMA transfers 1 word per stolen bus cycle (CPU interleaved). In <b>Transparent mode</b>, DMA uses the bus only when the CPU is not using it (zero CPU slowdown).</p>`)}

${h3(7, 'Worked examples')}
${ex('Ex 1 · Expanding-Opcode Instruction Count [ISA · NAT]',
  r`<p>A processor has <b>16 registers</b> and a <b>16-bit</b> fixed instruction format. It supports <b>M-type</b> (2 register operands + 6-bit immediate), <b>R-type</b> (3 register operands), and <b>C-type</b> (0 operands). If there are 4 M-type and 16 R-type instructions, find the maximum number of C-type instructions.</p>
  <p><b>Thought Process:</b> $R = 16 \implies 4$ bits per register. Total bit patterns $= 2^{16} = 65536$.<br>
  M-type uses $2\times 4 + 6 = 14$ operand bits $\implies 4 \times 2^{14} = 65536$ slots? Wait: if 4 M-type take $4 \times 2^{14}$ that leaves 0. With 3 M-type: $3 \times 2^{14} = 49152$; remaining $= 16384$. Each R-type uses $3\times 4 = 12$ operand bits $\implies 16 \times 2^{12}$ would exceed; with 3 R-type: $3 \times 2^{12} = 12288$, leaving $16384 - 12288 = 4096$ C-type instructions.</p>`,
  r`<b>Check your exponent arithmetic!</b> Always convert every instruction type to raw $2^{16}$ slots before subtracting.`)}

${ex('Ex 2 · Pipelined Speedup with Clock Change [Pipelining · NAT]',
  r`<p>A non-pipelined unit runs at <b>1.6 GHz</b> and takes an average of <b>5 clock cycles</b> per instruction. A pipelined version runs at <b>1.2 GHz</b> with an average CPI of <b>1.6</b>. Find the speedup.</p>
  <p><b>Thought Process:</b> Non-pipelined time/instr $= 5 / 1.6\text{ GHz} = 3.125\text{ ns}$.<br>
  Pipelined time/instr $= 1.6 / 1.2\text{ GHz} = 1.333\text{ ns}$.<br>
  Speedup $S = 3.125 / 1.333 = \mathbf{2.34}$.</p>`,
  r`<b>Speedup = 2.34</b> · Shortcut: $S = \dfrac{CPI_{\text{np}} \cdot f_{\text{p}}}{CPI_{\text{p}} \cdot f_{\text{np}}} = \dfrac{5 \times 1.2}{1.6 \times 1.6} = \dfrac{6}{2.56} = 2.34375$.`)}

${ex('Ex 3 · Direct-Mapped Cache Tag & Block Mapping [Memory · NAT]',
  r`<p>Physical memory is <b>1 MB</b> (byte-addressable). Word <code>0xA2C28</code> maps to direct-mapped cache block number <b>176<sub>10</sub></b> = <code>0xB0</code>. What is the maximum cache size (in KB) if the block size is 16 bytes?</p>
  <p><b>Thought Process:</b> $\text{PA} = 20$ bits. Block size $B = 16 \implies \text{Offset} = 4$ bits. Remaining bits $= 16$ bits (<code>0xA2C2</code>).<br>
  Block number $= 176_{10} = \text{B0}_{16} = 1011\,0000_2$. Compare low bits of <code>0xA2C2</code> ($= \dots 0010$) — for byte-addressed block <code>0xA2C2</code> with $B = 16$, check alignment. In general, for a block address $X$ mapping to index $i$, cache has $2^r$ blocks where $2^r$ divides $(X - i)$.</p>`,
  r`<b>Rule:</b> For $X \equiv i \pmod{N_{\text{blocks}}}$, the maximum power-of-2 $N_{\text{blocks}}$ is the largest power of 2 dividing $(X - i)$.`)}

${ex('Ex 4 · TLB Reach & Entry Width [Memory · NAT]',
  r`<p>A system has a <b>TLB reach of 1 MB</b> with <b>4 KB pages</b>. Virtual address space is <b>64 GB</b> ($2^{36}$) and physical address space is <b>1 GB</b> ($2^{30}$). Ignoring control bits, find the total TLB tag+PFN bits.</p>
  <p><b>Thought Process:</b> Number of TLB entries $= 1\text{ MB} / 4\text{ KB} = 256$.<br>
  Page offset $= 12$ bits. $\text{VPN} = 36 - 12 = 24$ bits. $\text{PFN} = 30 - 12 = 18$ bits.<br>
  Each entry holds $24 + 18 = 42$ bits (plus valid/dirty/prot if specified). Total $= 256 \times 42 = 10752\text{ bits} = 1344\text{ bytes}$.</p>`,
  r`<b>Shortcut:</b> Always compute $N_{\text{entries}} = \text{Reach} / \text{Page Size}$ first; for a fully-associative TLB, Tag = full VPN.`)}

${ex('Ex 5 · Magnetic Disk Random Access Time [I/O · NAT]',
  r`<p>A hard disk rotates at <b>15000 rpm</b>. Adjacent-track seek time is 1 ms. There are <b>400 sectors/track</b> of <b>1024 B</b> each. Find the average rotational latency and time to read 1 sector (ignoring seek).</p>
  <p><b>Thought Process:</b> Full revolution $T_{\text{rev}} = 60 / 15000 = 4\text{ ms}$.<br>
  Average rotational latency $T_{\text{rot}} = 4 / 2 = \mathbf{2.0\text{ ms}}$.<br>
  Transfer time for 1 sector $= 4\text{ ms} / 400 = \mathbf{0.01\text{ ms}}$. Total (no seek) $= 2.01\text{ ms}$.</p>`,
  r`<b>Trap:</b> If the problem says sectors are randomly located, add average seek time + $T_{\text{rot}}$ + $T_{\text{trans}}$ for <i>each</i> sector transfer.`)}

${DIMCHK('Dimensional & Sanity Checks', [
  r`<b>Cache & VM Units:</b> Never mix bits and bytes: $1\text{ KB} = 2^{10}\text{ B} = 2^{13}\text{ bits}$. Always label every quantity explicitly.`,
  r`<b>Pipeline Speedup:</b> A valid speedup for a $k$-stage balanced pipeline satisfies $1 \le S \le k$ (unless clock rate also changes).`,
  r`<b>EMAT Bounds:</b> Always check $T_c \le T_{\text{avg}} \le T_c + T_m$. If $h = 1$, $T_{\text{avg}} = T_c$; if $h = 0$, $T_{\text{avg}} = T_c + T_m$.`,
])}

${h3(8, 'Last-minute checklist')}
${PTS('Quick Pre-Exam Check', [
  r`<b>ISA & Addressing:</b> Memorize expanding-opcode subtraction, PC-relative offset from updated PC, and memory-access counts for Direct vs Indirect vs Register Indirect.`,
  r`<b>CPU & Control:</b> Know $T_{\text{CPU}} = IC \times CPI \times T_c$, Amdahl’s Law, Hardwired (RISC, fast) vs Microprogrammed (CISC, flexible), and Horizontal vs Vertical control word width.`,
  r`<b>Pipelining:</b> Remember $T_p = \max(t_i) + t_{\text{latch}}$, $S = k/(1+s)$, only RAW causes hazards in in-order 5-stage pipes, and load-use still needs 1 stall even with forwarding.`,
  r`<b>Cache & VM:</b> Split PA into [Tag | Index | Offset]; check write-through vs write-back (dirty bit); verify parallel vs serial EMAT; compute TLB reach = entries × page size.`,
  r`<b>I/O & Disk:</b> Compare Non-Vectored (software poll) vs Vectored vs Daisy-Chain; DMA Cycle Stealing stall % = I/O rate / Mem bandwidth; $T_{\text{rot}} = 30000 / \text{RPM}$ ms.`,
])}
{{CTA}}
`
