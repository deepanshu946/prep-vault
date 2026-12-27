import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Tier-II Computer Knowledge notes on System vs Application Software, Operating Systems, Windows 10/11 tools, Task Manager, File Explorer shortcuts, and programming/OLE basics.',
  refs: ['NCERT Class XI Computer Science', 'Microsoft Windows 10/11 Official Docs', 'SSC CGL Tier-II PYQs 2017–2026'],
  scope: 'System & Application Software (13 PYQs) · Windows 10/11 & Shortcuts (3 PYQs) · Programming Concepts & Languages (1 PYQ)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '17 MCQs (CGL Tier-II 2022–2026)'], ['Focus', 'System/App software, Windows UI, Task Manager, shortcuts'], ['Traps', 'Win+T vs Alt+Tab, UAC role, OLE linking vs embedding']])}
${MAP('Software & Operating System Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Software and OS Concept Map">
  <defs>
    <marker id="so-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Computer Software</text>
  <line x1="290" y1="42" x2="115" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#so-arr)"/>
  <line x1="340" y1="42" x2="340" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#so-arr)"/>
  <line x1="390" y1="42" x2="565" y2="70" stroke="#475569" stroke-width="1.5" marker-end="url(#so-arr)"/>
  <rect x="18" y="72" width="194" height="64" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="115" y="92" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">System Software</text>
  <text x="115" y="108" text-anchor="middle" fill="#334155" font-size="10">OS, Device Drivers, BIOS</text>
  <text x="115" y="123" text-anchor="middle" fill="#334155" font-size="10">Utilities, Language Translators</text>
  <rect x="243" y="72" width="194" height="64" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="340" y="92" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Application Software</text>
  <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="10">General: Word, Excel, Browser</text>
  <text x="340" y="123" text-anchor="middle" fill="#334155" font-size="10">Custom: Banking, ERP, Payroll</text>
  <rect x="468" y="72" width="194" height="64" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="565" y="92" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">Windows &amp; Dev Tools</text>
  <text x="565" y="108" text-anchor="middle" fill="#334155" font-size="10">File Explorer, Task Manager</text>
  <text x="565" y="123" text-anchor="middle" fill="#334155" font-size="10">UAC, OLE/COM, Shortcuts</text>
</svg>`, 'Layered view of software categories tested in SSC CGL Tier-II.')}

<h3 data-sec="Software Hierarchy &amp; Interdependence">1. Software Hierarchy &amp; Interdependence</h3>
${C('Software is a set of instructions that tells hardware what to do. <b>System software</b> creates the runtime platform and manages hardware; <b>Application software</b> performs user-facing tasks <em>on top of</em> system software.')}
${MAP('Layered Architecture: User to Hardware', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layered OS Architecture">
  <rect x="20" y="16" width="118" height="84" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="79" y="52" text-anchor="middle" fill="#4c1d95" font-size="11" font-weight="700">End User</text>
  <text x="79" y="68" text-anchor="middle" fill="#5b21b6" font-size="9.5">Clicks / Commands</text>
  <line x1="138" y1="58" x2="158" y2="58" stroke="#475569" stroke-width="1.6"/>
  <rect x="160" y="16" width="140" height="84" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="230" y="48" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Application</text>
  <text x="230" y="63" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Software</text>
  <text x="230" y="80" text-anchor="middle" fill="#166534" font-size="9.5">Chrome, Word, VLC</text>
  <line x1="300" y1="58" x2="320" y2="58" stroke="#475569" stroke-width="1.6"/>
  <rect x="322" y="16" width="150" height="84" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="397" y="48" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">System Software</text>
  <text x="397" y="64" text-anchor="middle" fill="#1e40af" font-size="9.5">OS Kernel, Drivers</text>
  <text x="397" y="79" text-anchor="middle" fill="#1e40af" font-size="9.5">Memory, I/O, Files</text>
  <line x1="472" y1="58" x2="492" y2="58" stroke="#475569" stroke-width="1.6"/>
  <rect x="494" y="16" width="164" height="84" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
  <text x="576" y="48" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Hardware</text>
  <text x="576" y="64" text-anchor="middle" fill="#334155" font-size="9.5">CPU, RAM, SSD, NIC</text>
  <text x="576" y="79" text-anchor="middle" fill="#334155" font-size="9.5">Keyboard, Printer</text>
</svg>`, 'Application software never talks directly to raw hardware — it issues system calls to the OS.')}
${T(
  ['Aspect', 'System Software', 'Application Software'],
  [
    ['Primary Role', 'Manages hardware &amp; provides platform', 'Solves specific user/business tasks'],
    ['Examples', 'Windows, Linux, macOS, Device Drivers, BIOS, Antivirus, Disk Defragmenter', 'MS Word, Excel, Chrome, Photoshop, Tally, WhatsApp'],
    ['Dependency', 'Runs independently after boot', 'Requires System Software (OS) to run'],
    ['Language', 'Mostly low-level / C, Assembly', 'Mostly high-level (C++, Java, Python, JS)'],
    ['Execution', 'Starts at boot; runs in background', 'Launched on demand by user'],
  ]
)}
${bento(
  span(6, DEF('Utility Software', 'Helper system software for maintenance: <b>Disk Cleanup</b>, <b>Defragmenter</b>, <b>Backup</b>, <b>Compression</b> (WinRAR/7-Zip), <b>Antivirus</b>.')),
  span(6, DEF('Firmware', 'Permanent software stored in <b>ROM/Flash</b> (e.g., <b>BIOS/UEFI</b>) that initializes hardware and runs POST during boot.'))
)}
${key('Desktop/laptop OSs need <b>advanced memory management</b> (virtual memory, paging, protection) because they run many concurrent user apps of varying sizes — unlike embedded systems, which run a single fixed task on limited memory.')}

<h3 data-sec="Operating System Functions &amp; Types">2. Operating System Functions &amp; Types</h3>
${C('An <b>Operating System (OS)</b> is the resource manager of a computer. It schedules the CPU, allocates RAM, controls I/O devices, manages files, and enforces security.')}
${T(
  ['OS Type', 'Key Trait', 'Examples / Use Case'],
  [
    ['Batch OS', 'Jobs grouped and run offline without user interaction', 'Early mainframes, payroll batch jobs'],
    ['Time-Sharing / Multitasking', 'Rapid CPU switching gives each user/app a time slice', 'Windows 11, macOS, Linux'],
    ['Real-Time OS (RTOS)', 'Strict deterministic deadlines (Hard vs Soft RTOS)', 'Airbag control, medical devices, robotics'],
    ['Distributed OS', 'Multiple networked machines appear as one system', 'Cloud clusters, Amoeba'],
    ['Mobile / Embedded OS', 'Optimized for touch, low power, tight hardware limits', 'Android, iOS, FreeRTOS'],
  ]
)}
${bento(
  span(6, F('Core OS Kernel Duties', 'Process, Memory, File, I/O, Security', 'Also handles deadlocks &amp; interrupts')),
  span(6, DEF('User Account Control (UAC)', 'Windows security feature that prompts for confirmation/admin credentials before a program modifies system settings or installs software.'))
)}
${trap('<b>UAC</b> does <em>not</em> replace antivirus software and does <em>not</em> speed up apps. Its exact job is preventing unauthorized/silent changes to system settings by limiting apps to standard-user privileges until elevated.')}

<h3 data-sec="Windows 10/11: Task Manager &amp; File Explorer">3. Windows 10/11: Task Manager &amp; File Explorer</h3>
${C('SSC CGL Tier-II repeatedly tests <b>Task Manager tabs</b>, <b>File Explorer ribbon/tabs</b>, and <b>common Windows file extensions</b>.')}
${T(
  ['Task Manager Tab', 'Primary Function (Direct Match in PYQs)'],
  [
    ['Processes', 'Displays active apps &amp; background processes with live CPU/RAM/Disk/Network per process'],
    ['Performance', 'Monitors <b>overall</b> CPU, memory, disk, GPU, and network usage with real-time graphs'],
    ['App history', 'Tracks cumulative resource usage (CPU time, network) for UWP/Store apps over time'],
    ['Startup apps', 'Enables/disables programs that launch automatically when Windows boots'],
    ['Users', 'Shows signed-in users and their combined resource consumption; allows sign-off'],
    ['Details', 'Advanced view showing PID (Process ID), status, priority, and user name'],
    ['Services', 'Lists and starts/stops background Windows system services'],
  ]
)}
${MAP('Windows 11 File Explorer Essentials', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Windows 11 File Explorer View Menu">
  <rect x="20" y="14" width="640" height="92" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="20" y="14" width="640" height="28" rx="8" fill="#1e293b"/>
  <text x="42" y="32" fill="#e2e8f0" font-size="11" font-weight="700">Windows 11 File Explorer  |  Command Bar</text>
  <rect x="38" y="54" width="90" height="36" rx="5" fill="#e2e8f0" stroke="#64748b"/>
  <text x="83" y="76" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">+ New</text>
  <rect x="144" y="54" width="90" height="36" rx="5" fill="#e2e8f0" stroke="#64748b"/>
  <text x="189" y="76" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600">Sort</text>
  <rect x="250" y="54" width="130" height="36" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="315" y="70" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">View -&gt; Show</text>
  <text x="315" y="83" text-anchor="middle" fill="#1e40af" font-size="9.5">Hidden items &amp; ext.</text>
  <rect x="396" y="54" width="244" height="36" rx="5" fill="#fefce8" stroke="#ca8a04"/>
  <text x="518" y="70" text-anchor="middle" fill="#713f12" font-size="10" font-weight="700">Direct File Explorer Ops</text>
  <text x="518" y="83" text-anchor="middle" fill="#854d0e" font-size="9.5">Copy, Move, Rename, Delete, Zip</text>
</svg>`, 'In Windows 11 File Explorer, the "Hidden items" toggle lives under the View tab (View → Show → Hidden items).')}
${T(
  ['File Extension', 'Type / Meaning', 'Example'],
  [
    ['.exe', 'Executable program / installer on Windows', 'setup.exe, chrome.exe'],
    ['.msi', 'Microsoft Windows Installer package', 'node-v20.msi'],
    ['.dll', 'Dynamic Link Library (shared code)', 'kernel32.dll'],
    ['.bat / .cmd', 'Batch script executed by Command Prompt', 'run.bat'],
    ['.sys / .drv', 'System / device driver file', 'pagefile.sys'],
  ]
)}

<h3 data-sec="High-Yield Windows Keyboard Shortcuts">4. High-Yield Windows Keyboard Shortcuts</h3>
${T(
  ['Shortcut', 'Exact Action (Memorize Verbatim)', 'Common Exam Trap'],
  [
    ['Win + T', 'Cycle through apps on the Taskbar in pinned order', 'NOT Alt + Tab (Alt+Tab switches open windows)'],
    ['Win + E', 'Open File Explorer', 'Not Win + F (Feedback Hub)'],
    ['Win + L', 'Lock PC / switch user', 'Not Win + D (Show Desktop)'],
    ['Ctrl + Shift + Esc', 'Open Task Manager directly', 'Ctrl + Alt + Del opens Security Screen'],
    ['Num Lock + *', 'Display ALL subfolders under selected folder (File Explorer)', 'Num Lock + + expands one level'],
    ['Num Lock + -', 'Collapse the selected folder (File Explorer)', 'Works in tree/navigation pane'],
    ['F2', 'Rename selected file or folder', 'F5 refreshes; F1 opens Help'],
    ['Shift + Delete', 'Permanently delete (bypass Recycle Bin)', 'Delete alone moves to Recycle Bin'],
    ['Alt + F4', 'Close active window / Shut down on desktop', 'Ctrl + W closes only current tab'],
  ]
)}

<h3 data-sec="Programming Concepts, Translators &amp; OLE">5. Programming Concepts, Translators &amp; OLE</h3>
${VS(
  'Language Translators',
  '<b>Compiler</b>: Translates entire high-level program to machine code at once (e.g., C, C++). Faster execution, lists all errors after scan.<br/><b>Interpreter</b>: Translates &amp; runs line-by-line (e.g., Python, JS). Easier debugging, slower execution.<br/><b>Assembler</b>: Converts Assembly mnemonics into machine code.',
  'OLE: Linking vs Embedding',
  '<b>Linking</b>: Stores a reference/pointer to the source file via a persistent connection to the server&rsquo;s <b>CLSID</b> (managed by <b>COM / DCOM</b>). Updating source updates destination.<br/><b>Embedding</b>: Copies the full object inside the destination document; edits are independent.'
)}
${trap('In <b>OLE (Object Linking and Embedding)</b>, <b>CLSID</b> (Class Identifier) uniquely identifies a COM class/server in the Windows Registry, and <b>COM (Component Object Model)</b> / <b>DCOM</b> maintains the persistent link for Object Linking.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Windows 10/11 Taskbar Shortcut (CGL 2026)',
  'In Windows 10/11, which shortcut key combination allows a user to cycle through apps on the Taskbar in the order they are pinned?',
  '<b>Win + T</b> cycles focus through pinned/open apps on the Taskbar in order (press Enter to open). <em>Trap:</em> Alt + Tab switches between currently open windows, not pinned Taskbar icons.'
)}
${ex(
  '2. Task Manager Tabs Matching (CGL 2025)',
  'Match: (1) Processes, (2) Performance with: (a) Monitors overall CPU, memory, disk, and network usage; (b) Displays active apps and background processes.',
  '<b>1 → (b), 2 → (a).</b> Remember: <b>P</b>erformance = <b>O</b>verall graphs; <b>P</b>rocesses = per-app list.'
)}
${ex(
  '3. File Explorer Num Lock Shortcut (CGL 2023)',
  'In File Explorer of Windows 10, the keyboard shortcut &ldquo;Num Lock + Asterisk sign (*)&rdquo; is used to _______.',
  '<b>Display all subfolders under the selected folder.</b> (Num Lock + Plus expands one level; Num Lock + Minus collapses the folder.)'
)}
${ex(
  '4. UAC Role in Windows (CGL 2025)',
  'What is the role of User Account Control (UAC) in Windows when modifying system settings?',
  'It <b>prevents unauthorized changes</b> to the operating system by prompting the user for permission or administrator credentials before allowing elevation.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the Tier-II exam, verify:', [
  '<b>System vs App</b>: OS/drivers/utilities run hardware; Word/Chrome/ERP depend on the OS.',
  '<b>UAC</b>: Prompts for admin approval before system-level changes.',
  '<b>Task Manager</b>: Processes = per-app list; Performance = overall graphs; Startup = boot apps.',
  '<b>File Explorer</b>: Windows 11 <em>Hidden items</em> is under <b>View</b> tab; <b>Num Lock + *</b> shows all subfolders.',
  '<b>Extensions</b>: <code>.exe</code> / <code>.msi</code> are Windows installers/executables; <code>.dll</code> is shared library.',
  '<b>Shortcuts</b>: <code>Win + T</code> cycles Taskbar apps; <code>Ctrl + Shift + Esc</code> opens Task Manager directly.',
  '<b>Translators &amp; OLE</b>: Compiler (all at once) vs Interpreter (line-by-line); OLE linking uses COM/DCOM &amp; CLSID.',
])}
{{CTA}}`
