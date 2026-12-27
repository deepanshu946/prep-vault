import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Tier-2 revision sheet for computer generations, CPU architecture, registers, instruction cycle, memory hierarchy, ROM/RAM types, address bus math, and I/O interfaces.',
  refs: ['NCERT Class XI Computer Science', 'William Stallings (COA)', 'SSC CGL PYQs 2017–2026'],
  scope: 'Computer generations, data representation (ASCII/Unicode), CPU (CU, ALU, registers), instruction cycle, buses & address lines, memory hierarchy, RAM/ROM/CoW snapshots, input/output devices & display ports (HDMI vs DisplayPort).',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '45 MCQs (Tier-2 heavy); 38 tagged under Introduction & Generations'],
  ['Focus', 'Generations, CPU registers, instruction cycle, ROM/RAM, address bus, DisplayPort vs HDMI'],
  ['Traps', 'IR vs PC vs MAR, 7-bit vs 8-bit ASCII, Hardwired vs Microprogrammed CU, EPROM vs EEPROM'],
])}

${MAP('Computer Basics & Hardware Map', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="bh-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="136" height="44" rx="8" fill="#1e293b"/>
  <text x="76" y="61" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Computer Hardware</text>
  <text x="76" y="76" text-anchor="middle" fill="#cbd5e1" font-size="9.5">45 PYQs (Tier-2)</text>

  <line x1="144" y1="64" x2="176" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>
  <line x1="144" y1="64" x2="176" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>
  <line x1="144" y1="64" x2="176" y2="102" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>

  <rect x="180" y="6" width="160" height="36" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="260" y="22" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Generations &amp; Encoding</text>
  <text x="260" y="35" text-anchor="middle" fill="#475569" font-size="9">1st–5th Gen • ASCII / Unicode</text>

  <rect x="180" y="46" width="160" height="36" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="260" y="62" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">CPU &amp; Architecture</text>
  <text x="260" y="75" text-anchor="middle" fill="#475569" font-size="9">ALU • CU • Registers • Buses</text>

  <rect x="180" y="86" width="160" height="36" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="260" y="102" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">Memory &amp; I/O Ports</text>
  <text x="260" y="115" text-anchor="middle" fill="#475569" font-size="9">Cache • RAM/ROM • Display</text>

  <line x1="340" y1="24" x2="380" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>
  <line x1="340" y1="64" x2="380" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>
  <line x1="340" y1="104" x2="380" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#bh-map-arr)"/>

  <rect x="384" y="6" width="288" height="36" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="528" y="22" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Vacuum Tube → Transistor → IC → VLSI → ULSI/AI</text>
  <text x="528" y="35" text-anchor="middle" fill="#64748b" font-size="9">ASCII: 7-bit (128) | Extended: 8-bit (256)</text>

  <rect x="384" y="46" width="288" height="36" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="528" y="62" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Fetch (PC→MAR) → Decode (IR) → Execute (ALU)</text>
  <text x="528" y="75" text-anchor="middle" fill="#64748b" font-size="9">Hardwired (fast) vs Microprogrammed (flexible)</text>

  <rect x="384" y="86" width="288" height="36" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="528" y="102" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Address lines: log₂(locations) • CoW Snapshots</text>
  <text x="528" y="115" text-anchor="middle" fill="#64748b" font-size="9">HDMI vs DisplayPort (MST daisy-chain &amp; packetized)</text>
</svg>`, 'High-level syllabus map linking the four SSC CGL subtopics to their core exam facts.')}

<h3 data-sec="Computer Generations & Data Representation">1. Computer Generations &amp; Data Representation</h3>
${C('Most SSC questions under <b>Introduction &amp; Generations</b> test which switching technology belongs to which generation, key historical computers (ENIAC, UNIVAC, IBM), and character encoding sizes.')}

${T(['Gen', 'Period (approx.)', 'Core Hardware', 'Memory / Language', 'Examples'], [
  ['1st', '1940–1956', 'Vacuum Tubes', 'Magnetic drums • Machine language (0/1)', 'ENIAC, EDVAC, UNIVAC I'],
  ['2nd', '1956–1963', 'Transistors', 'Magnetic core • Assembly, COBOL, FORTRAN', 'IBM 1401, IBM 7094, CDC 1604'],
  ['3rd', '1964–1971', 'Integrated Circuits (IC / SSI, MSI)', 'Semiconductor RAM • High-level (C, BASIC)', 'IBM 360/370, PDP-8'],
  ['4th', '1971–Present', 'Microprocessors (VLSI)', 'DRAM, HDD/SSD • GUI, C++, Python', 'Intel 4004, Apple II, IBM PC'],
  ['5th', 'Present &amp; Beyond', 'ULSI, Parallel Processing, AI', 'Cloud, Quantum, Neural Networks', 'Watson, Quantum systems, AI accelerators'],
])}

${TIMELINE([
  ['1st Gen', 'Vacuum tubes; huge, hot, slow'],
  ['2nd Gen', 'Transistors; smaller, faster, cheaper'],
  ['3rd Gen', 'ICs on silicon chips; OS introduced'],
  ['4th Gen', 'VLSI microprocessor; PC revolution'],
  ['5th Gen', 'ULSI + AI + parallel computing'],
])}

${bento(
  span(6, F('Standard ASCII', '7\\text{ bits} \\Rightarrow 2^7 = 128\\text{ chars}', 'American Standard Code for Information Interchange (0–127)')),
  span(6, F('Extended ASCII &amp; Units', '8\\text{ bits} = 1\\text{ byte} \\Rightarrow 2^8 = 256\\text{ chars}', '4 bits = 1 nibble; 1 KB = 1024 B (binary) or 1000 B (decimal)'))
)}

${T(['Encoding Scheme', 'Bit Width', 'Unique Characters', 'Exam Note'], [
  ['ASCII (Standard)', '7 bits', '$2^7 = 128$', 'Covers English letters, digits, basic symbols'],
  ['Extended ASCII', '8 bits (1 byte)', '$2^8 = 256$', 'Adds graphical &amp; accented symbols'],
  ['EBCDIC', '8 bits', '256', 'IBM mainframes'],
  ['Unicode (UTF-8 / 16)', '8–32 bits (variable)', '$>1{,}40{,}000+$', 'Global standard for all world scripts &amp; emoji'],
])}

${key('Binary storage prefix ladder: <b>1 KB</b> = $2^{10}$ B, <b>1 MB</b> = $2^{20}$ B, <b>1 GB</b> = $2^{30}$ B, <b>1 TB</b> = $2^{40}$ B, <b>1 PB</b> = $2^{50}$ B.')}
${trap('When SSC asks "What is the size of each ASCII character in bits?" the classic answer is <b>7 bits</b> (not 8 bits, unless the question explicitly specifies <i>Extended ASCII</i>).')}

<h3 data-sec="CPU Architecture, Buses & Control Unit">2. CPU Architecture, Buses &amp; Control Unit</h3>
${C('The <b>Central Processing Unit (CPU)</b> is the brain of the computer. Under the <b>Von Neumann architecture</b>, both program instructions and data share the same memory and system buses.')}

${MAP('Von Neumann CPU & System Bus', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="bh-cpu-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Input -->
  <rect x="10" y="54" width="96" height="48" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="58" y="75" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Input Unit</text>
  <text x="58" y="90" text-anchor="middle" fill="#475569" font-size="9">Keyboard, Mouse</text>

  <!-- CPU Box -->
  <rect x="148" y="10" width="266" height="136" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="281" y="28" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Central Processing Unit (CPU)</text>

  <rect x="164" y="38" width="110" height="44" rx="6" fill="#ffffff" stroke="#3b82f6" stroke-width="1.1"/>
  <text x="219" y="57" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Control Unit (CU)</text>
  <text x="219" y="71" text-anchor="middle" fill="#64748b" font-size="8.8">Fetches &amp; decodes</text>

  <rect x="288" y="38" width="110" height="44" rx="6" fill="#ffffff" stroke="#3b82f6" stroke-width="1.1"/>
  <text x="343" y="57" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">ALU</text>
  <text x="343" y="71" text-anchor="middle" fill="#64748b" font-size="8.8">Math &amp; Logic ops</text>

  <rect x="164" y="92" width="234" height="40" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="281" y="110" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Registers + Internal Cache</text>
  <text x="281" y="123" text-anchor="middle" fill="#334155" font-size="8.8">PC • IR • MAR • MDR • ACC</text>

  <!-- Memory -->
  <rect x="456" y="16" width="116" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="514" y="39" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">Main Memory</text>
  <text x="514" y="54" text-anchor="middle" fill="#475569" font-size="9">RAM &amp; ROM</text>

  <!-- Output -->
  <rect x="456" y="88" width="116" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="514" y="111" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Output Unit</text>
  <text x="514" y="126" text-anchor="middle" fill="#475569" font-size="9">Monitor, Printer</text>

  <!-- Secondary Storage -->
  <rect x="596" y="16" width="76" height="124" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="634" y="72" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">Storage</text>
  <text x="634" y="86" text-anchor="middle" fill="#64748b" font-size="8.8">SSD / HDD</text>

  <!-- Arrows -->
  <line x1="106" y1="78" x2="146" y2="78" stroke="#334155" stroke-width="1.5" marker-end="url(#bh-cpu-arr)"/>
  <line x1="414" y1="42" x2="454" y2="42" stroke="#334155" stroke-width="1.5" marker-start="url(#bh-cpu-arr)" marker-end="url(#bh-cpu-arr)"/>
  <line x1="414" y1="114" x2="454" y2="114" stroke="#334155" stroke-width="1.5" marker-end="url(#bh-cpu-arr)"/>
  <line x1="572" y1="42" x2="594" y2="42" stroke="#334155" stroke-width="1.5" marker-start="url(#bh-cpu-arr)" marker-end="url(#bh-cpu-arr)"/>
  <text x="434" y="34" text-anchor="middle" fill="#475569" font-size="8">Buses</text>
</svg>`, 'CPU core components (CU, ALU, Registers/Cache) connected to Memory and I/O via System Buses.')}

${VS('Hardwired Control Unit', [
  'Implemented using fixed combinational logic circuits (gates, flip-flops)',
  '<b>Faster</b> execution speed',
  'Difficult to modify or add new instructions',
  'Common in <b>RISC</b> processors',
], 'Microprogrammed Control Unit', [
  'Control signals stored as micro-instructions in a <b>control memory (ROM)</b>',
  'Slightly <b>slower</b> than hardwired',
  '<b>Primary advantage:</b> flexible and easy to modify/debug instruction set',
  'Common in <b>CISC</b> processors',
])}

${bento(
  span(4, F('Address Bus', 'n = \\log_2(M)', 'Unidirectional • Determines max addressable memory')),
  span(4, F('Data Bus', 'W\\text{ bits (e.g., 8, 32, 64)}', 'Bidirectional • Carries actual data/instructions')),
  span(4, F('Control Bus', 'Read / Write / Clock', 'Bidirectional • Coordinates timing &amp; signals'))
)}

<h3 data-sec="CPU Registers & Instruction Cycle">3. CPU Registers &amp; Instruction Cycle</h3>
${C('Registers are the fastest storage inside the CPU. The <b>Instruction Cycle</b> (Machine Cycle) continuously repeats Fetch → Decode → Execute → Store.')}

${MAP('The 4-Stage Instruction Cycle', `<svg viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="bh-ic-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="16" y="18" width="138" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="85" y="40" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">1. FETCH</text>
  <text x="85" y="55" text-anchor="middle" fill="#334155" font-size="9">PC → MAR → Memory</text>
  <text x="85" y="67" text-anchor="middle" fill="#475569" font-size="8.5">Instruction loaded to IR</text>

  <line x1="154" y1="47" x2="180" y2="47" stroke="#2563eb" stroke-width="1.8" marker-end="url(#bh-ic-arr)"/>

  <rect x="184" y="18" width="138" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="253" y="40" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700">2. DECODE</text>
  <text x="253" y="55" text-anchor="middle" fill="#334155" font-size="9">CU reads opcode in IR</text>
  <text x="253" y="67" text-anchor="middle" fill="#475569" font-size="8.5">Translates to control signals</text>

  <line x1="322" y1="47" x2="348" y2="47" stroke="#2563eb" stroke-width="1.8" marker-end="url(#bh-ic-arr)"/>

  <rect x="352" y="18" width="138" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="421" y="40" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">3. EXECUTE</text>
  <text x="421" y="55" text-anchor="middle" fill="#334155" font-size="9">ALU computes / logic</text>
  <text x="421" y="67" text-anchor="middle" fill="#475569" font-size="8.5">Operands via MDR / ACC</text>

  <line x1="490" y1="47" x2="516" y2="47" stroke="#2563eb" stroke-width="1.8" marker-end="url(#bh-ic-arr)"/>

  <rect x="520" y="18" width="144" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="592" y="40" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">4. STORE</text>
  <text x="592" y="55" text-anchor="middle" fill="#334155" font-size="9">Write result to ACC / RAM</text>
  <text x="592" y="67" text-anchor="middle" fill="#475569" font-size="8.5">Increment PC for next cycle</text>

  <path d="M 592 76 Q 340 98 85 78" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#bh-ic-arr)"/>
</svg>`, 'Continuous Fetch–Decode–Execute–Store loop with the active CPU register at each stage.')}

${T(['Register', 'Full Form', 'Exact Role in Instruction Cycle'], [
  ['PC', 'Program Counter', 'Holds the memory address of the <b>next</b> instruction to be fetched'],
  ['IR', 'Instruction Register', 'Holds the <b>current instruction</b> being decoded and executed'],
  ['MAR', 'Memory Address Register', 'Holds the memory address currently being read from or written to'],
  ['MDR / MBR', 'Memory Data / Buffer Register', 'Temporarily holds the actual data/instruction transferred to/from RAM'],
  ['ACC', 'Accumulator', 'Stores intermediate and final arithmetic/logic results from the ALU'],
])}

${trap('SSC loves swapping <b>PC</b> and <b>IR</b>. Remember: <b>P</b>rogram Counter = <b>P</b>oints to next address; <b>I</b>nstruction Register = holds current <b>I</b>nstruction being decoded.')}

<h3 data-sec="Memory Hierarchy, RAM/ROM & Enterprise Storage">4. Memory Hierarchy, RAM/ROM &amp; Enterprise Storage</h3>
${C('As you move up the memory hierarchy, <b>speed and cost per bit increase</b> while <b>storage capacity decreases</b>.')}

${MAP('Memory Hierarchy Pyramid', `<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Pyramid levels -->
  <polygon points="240,8 440,8 468,36 212,36" fill="#1e3a8a"/>
  <text x="340" y="26" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">CPU Registers (Fastest, Bytes)</text>

  <polygon points="208,40 472,40 502,68 178,68" fill="#2563eb"/>
  <text x="340" y="58" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Cache Memory (L1 / L2 / L3 — SRAM)</text>

  <polygon points="174,72 506,72 536,100 144,100" fill="#38bdf8"/>
  <text x="340" y="90" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Primary Memory (RAM — DRAM &amp; ROM)</text>

  <polygon points="140,104 540,104 574,134 106,134" fill="#cbd5e1"/>
  <text x="340" y="123" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Secondary Storage (SSD / HDD / Optical / Magnetic Tape)</text>

  <!-- Left label -->
  <text x="58" y="34" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">▲ Faster Speed</text>
  <text x="58" y="48" text-anchor="middle" fill="#475569" font-size="8.8">Higher Cost/bit</text>
  <!-- Right label -->
  <text x="622" y="108" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">▼ More Capacity</text>
  <text x="622" y="122" text-anchor="middle" fill="#64748b" font-size="8.8">Non-volatile</text>
</svg>`, 'Registers and Cache are fastest and volatile; Secondary storage is largest, cheapest per bit, and non-volatile.')}

${T(['Memory Type', 'Volatility', 'Key Feature / Use'], [
  ['SRAM (Static RAM)', 'Volatile', 'Uses flip-flops; no refresh needed; faster &amp; pricier; used in <b>Cache</b>'],
  ['DRAM (Dynamic RAM)', 'Volatile', 'Uses capacitors; needs periodic refresh; used as <b>Main RAM</b>'],
  ['PROM', 'Non-volatile', 'Programmable once (OTP) after manufacturing'],
  ['EPROM', 'Non-volatile', 'Erased using <b>UV light</b> and reprogrammed'],
  ['EEPROM', 'Non-volatile', '<b>Electronically erased</b> &amp; reprogrammed multiple times (byte-level)'],
  ['Flash Memory', 'Non-volatile', 'Block-erasable EEPROM used in USB drives, SSDs, BIOS chips'],
])}

${bento(
  span(6, DEF('Copy-on-Write (CoW) Snapshot', 'Stores only <b>metadata pointers</b> initially and copies a block only when modified. Unlike a traditional full backup, it is instant and uses minimal extra space until data changes.')),
  span(6, DEF('File Compression (Cloud Storage)', 'Reduces file size before upload to <b>save storage space</b> and <b>lower bandwidth/upload time</b>. Lossless (ZIP, PNG) preserves exact bits; Lossy (JPEG, MP3) drops imperceptible detail.'))
)}

${key('<b>Primary purpose of ROM:</b> permanently store firmware, <b>BIOS/UEFI</b>, and bootstrap loader needed to start (boot) the computer.')}

<h3 data-sec="Input, Output & Display Interfaces">5. Input, Output &amp; Display Interfaces</h3>
${C('Modern Tier-2 questions compare display connectors and I/O devices. Expect direct feature comparisons like <b>HDMI vs DisplayPort</b>.')}

${VS('HDMI', [
  'Dominant in consumer TVs, consoles, and projectors',
  'Sends audio + video over a single cable',
  'No native daisy-chaining of multiple monitors',
  'Standard consumer connector (Type-A/C/D)',
], 'DisplayPort (DP)', [
  'Dominant in PC monitors, workstations, and GPUs',
  'Uses <b>packetized data transmission</b> (like Ethernet)',
  'Supports <b>Multi-Stream Transport (MST)</b> for daisy-chaining monitors',
  'Generally higher bandwidth &amp; adaptive sync support',
])}

${T(['Category', 'Common Examples'], [
  ['Input Devices', 'Keyboard, Mouse, Scanner, MICR (cheques), OCR, OMR, Barcode Reader, Webcam'],
  ['Output Devices', 'Monitor (LCD/LED/OLED), Printer (Inkjet, Laser, Dot Matrix), Plotter, Speaker, Projector'],
  ['Both (I/O)', 'Touchscreen, Modem, Network Interface Card (NIC), Fax machine, Headset'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Address Bus Calculation (SSC CGL 2026 Tier-2)',
  'A computer system has a memory capacity of $4\\text{K} \\times 8$ bits. How many address lines are required on the address bus to identify every byte uniquely?',
  'Number of addressable byte locations = $4\\text{K} = 4 \\times 1024 = 4096 = 2^{12}$. Address lines $= \\log_2(2^{12}) = \\mathbf{12\\text{ lines}}$. (The $\\times 8$ denotes data bus width, not address lines.)'
)}

${ex('2. Instruction Cycle Register (SSC CGL 2026 Tier-2)',
  'During the Instruction Cycle, which specific register holds the instruction that is currently being decoded and executed by the CPU?',
  '<b>Instruction Register (IR)</b>. Remember: the Program Counter (PC) holds the address of the <i>next</i> instruction, while the IR holds the <i>current</i> instruction.'
)}

${ex('3. ASCII Bit Size (SSC CGL 2025 Tier-2)',
  'What is the size of each standard ASCII character in bits?',
  '<b>7 bits</b> (representing $2^7 = 128$ characters, 0 to 127). Extended ASCII uses 8 bits (256 characters).'
)}

${ex('4. EEPROM vs EPROM (SSC CGL 2025 Tier-2)',
  'Which type of ROM can be electronically erased and reprogrammed multiple times without removing it from the board?',
  '<b>EEPROM</b> (Electrically Erasable Programmable Read-Only Memory). EPROM requires UV light to erase.'
)}

${ex('5. DisplayPort Unique Feature (SSC CGL 2026 Tier-2)',
  'When comparing HDMI and DisplayPort, which feature is unique to the DisplayPort architecture?',
  '<b>Multi-Stream Transport (MST)</b> allowing daisy-chaining of multiple monitors from one port, and <b>packetized data transmission</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall scan', [
  '<b>Generations:</b> 1st Vacuum tube → 2nd Transistor → 3rd IC → 4th VLSI Microprocessor → 5th ULSI/AI.',
  '<b>Address lines:</b> $n = \\log_2(\\text{locations})$. Ignore the data width ($\\times 8$, $\\times 16$) when counting address lines.',
  '<b>ASCII:</b> 7 bits standard (128 chars); 8 bits extended (256 chars).',
  '<b>Registers:</b> PC = next address • IR = current instruction • MAR = address • MDR = data • ACC = ALU result.',
  '<b>ROM types:</b> PROM (write once) • EPROM (UV erase) • EEPROM (electrical erase) • ROM stores BIOS/firmware.',
  '<b>Control Unit:</b> Hardwired = faster (RISC) • Microprogrammed = flexible/modifiable (CISC).',
  '<b>Storage &amp; I/O:</b> CoW snapshot = metadata pointers until modified • DisplayPort = MST daisy-chain &amp; packetized data.',
])}
{{CTA}}`
