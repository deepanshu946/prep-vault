import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Tier-II Computer Knowledge revision: network types, topologies, OSI model, hardware devices, malware taxonomy, and cryptography essentials.',
  refs: ['Computer Networking — Tanenbaum / Forouzan', 'SSC CGL Tier-II PYQs 2017–2026'],
  scope: 'Networks & topologies, OSI model & devices, serial communication, viruses & malware, cryptography & data integrity',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '31 MCQs (Networks & topologies: 21 · Malware: 9 · Cryptography: 1)'],
  ['Core Focus', 'OSI layers, Switch vs Router vs Hub, Topologies, Trojan vs Worm vs Virus, Hashing & Encryption'],
  ['Top Traps', 'Confusing MAC (Layer 2) with IP (Layer 3); Symmetric key-distribution limit; Trojan self-replication'],
])}

${MAP('Networking & Security Concept Map', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ns-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="34" width="150" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="85" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Networks &amp; Topologies</text>
  <text x="85" y="72" text-anchor="middle" font-size="9.5" fill="#475569">PAN · LAN · MAN · WAN</text>
  <line x1="160" y1="60" x2="188" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#ns-arr)"/>

  <rect x="190" y="34" width="150" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="265" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">OSI Model &amp; Devices</text>
  <text x="265" y="72" text-anchor="middle" font-size="9.5" fill="#475569">7 Layers · Switch · Router</text>
  <line x1="340" y1="60" x2="368" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#ns-arr)"/>

  <rect x="370" y="34" width="145" height="52" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="442" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Malware &amp; Threats</text>
  <text x="442" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Virus · Worm · Trojan</text>
  <line x1="515" y1="60" x2="543" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#ns-arr)"/>

  <rect x="545" y="34" width="125" height="52" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="607" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Cryptography</text>
  <text x="607" y="72" text-anchor="middle" font-size="9.5" fill="#475569">CIA · AES · RSA · Hash</text>
</svg>`, 'Flow from physical network architecture to layer-wise packet delivery, threats, and cryptographic defense.')}

<h3 data-sec="Network Types &amp; Topologies">1. Network Types &amp; Topologies</h3>
${C('Networks are classified by <b>geographic span</b> (PAN &lt; LAN &lt; MAN &lt; WAN) and <b>physical/logical layout</b> (topology). SSC frequently tests which medium suits WANs and which topology has a single point of failure.')}
${T(['Type', 'Full Form', 'Range', 'Typical Media / Example'], [
  ['<b>PAN</b>', 'Personal Area Network', 'Up to 10 m', 'Bluetooth, USB, NFC (earbuds, smartwatch)'],
  ['<b>LAN</b>', 'Local Area Network', 'Room / Building (&lt; 1 km)', 'Ethernet (Cat5/6), Wi-Fi (IEEE 802.11)'],
  ['<b>MAN</b>', 'Metropolitan Area Network', 'City (5–50 km)', 'Cable TV network, municipal fibre ring'],
  ['<b>WAN</b>', 'Wide Area Network', 'Country / Global', 'Fibre optic, satellite, leased lines, Internet'],
])}

${MAP('Four Core Network Topologies', `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Bus -->
  <rect x="8" y="8" width="158" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="25" y1="68" x2="149" y2="68" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="45" y1="68" x2="45" y2="42" stroke="#64748b" stroke-width="1.5"/><circle cx="45" cy="38" r="6" fill="#2563eb"/>
  <line x1="87" y1="68" x2="87" y2="94" stroke="#64748b" stroke-width="1.5"/><circle cx="87" cy="98" r="6" fill="#2563eb"/>
  <line x1="129" y1="68" x2="129" y2="42" stroke="#64748b" stroke-width="1.5"/><circle cx="129" cy="38" r="6" fill="#2563eb"/>
  <text x="87" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bus (Backbone)</text>

  <!-- Star -->
  <rect x="176" y="8" width="158" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="255" y1="62" x2="215" y2="34" stroke="#64748b" stroke-width="1.5"/>
  <line x1="255" y1="62" x2="295" y2="34" stroke="#64748b" stroke-width="1.5"/>
  <line x1="255" y1="62" x2="215" y2="90" stroke="#64748b" stroke-width="1.5"/>
  <line x1="255" y1="62" x2="295" y2="90" stroke="#64748b" stroke-width="1.5"/>
  <rect x="244" y="51" width="22" height="22" rx="4" fill="#16a34a"/>
  <circle cx="215" cy="34" r="6" fill="#2563eb"/><circle cx="295" cy="34" r="6" fill="#2563eb"/>
  <circle cx="215" cy="90" r="6" fill="#2563eb"/><circle cx="295" cy="90" r="6" fill="#2563eb"/>
  <text x="255" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Star (Hub/Switch)</text>

  <!-- Ring -->
  <rect x="344" y="8" width="158" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="423" cy="62" r="29" fill="none" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="423" cy="33" r="6" fill="#2563eb"/><circle cx="452" cy="62" r="6" fill="#2563eb"/>
  <circle cx="423" cy="91" r="6" fill="#2563eb"/><circle cx="394" cy="62" r="6" fill="#2563eb"/>
  <text x="423" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Ring (Unidirectional)</text>

  <!-- Mesh -->
  <rect x="512" y="8" width="160" height="118" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="562" y1="36" x2="622" y2="36" stroke="#64748b" stroke-width="1.4"/>
  <line x1="562" y1="88" x2="622" y2="88" stroke="#64748b" stroke-width="1.4"/>
  <line x1="562" y1="36" x2="562" y2="88" stroke="#64748b" stroke-width="1.4"/>
  <line x1="622" y1="36" x2="622" y2="88" stroke="#64748b" stroke-width="1.4"/>
  <line x1="562" y1="36" x2="622" y2="88" stroke="#64748b" stroke-width="1.4"/>
  <line x1="622" y1="36" x2="562" y2="88" stroke="#64748b" stroke-width="1.4"/>
  <circle cx="562" cy="36" r="6" fill="#2563eb"/><circle cx="622" cy="36" r="6" fill="#2563eb"/>
  <circle cx="562" cy="88" r="6" fill="#2563eb"/><circle cx="622" cy="88" r="6" fill="#2563eb"/>
  <text x="592" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Full Mesh (n(n-1)/2)</text>
</svg>`, 'Bus fails if backbone breaks; Star fails if central hub/switch fails; Full Mesh offers maximum fault tolerance.')}

${bento(
  span(6, F('Full Mesh Links', '$L = \\frac{n(n - 1)}{2}$', 'For n = 5 nodes → 10 dedicated cables')),
  span(6, F('Mesh Ports per Node', '$P = n - 1$', 'Each node connects directly to every other node')),
)}

${key('<b>Transmission Media:</b> Guided (wired) = Twisted Pair (Ethernet), Coaxial, Fibre Optic (fastest, immune to EMI). Unguided (wireless) = Radio waves, Microwaves, Infrared, Satellite (used for long-distance WAN).')}

<h3 data-sec="OSI Model, Devices &amp; Serial Comm">2. OSI Model, Devices &amp; Serial Communication</h3>
${C('The <b>OSI (Open Systems Interconnection)</b> model has 7 layers. Mnemonic from bottom (Layer 1) to top (Layer 7): <b>"Please Do Not Throw Sausage Pizza Away"</b>.')}

${MAP('OSI 7-Layer Model (Data Unit, Key Function &amp; Device)', `<svg viewBox="0 0 680 205" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="6" width="160" height="24" rx="4" fill="#faf5ff" stroke="#7c3aed"/>
  <text x="100" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">7. Application</text>
  <text x="200" y="22" font-size="10" fill="#334155">User interface · HTTP, HTTPS, FTP, SMTP, DNS (Data)</text>

  <rect x="20" y="34" width="160" height="24" rx="4" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="100" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">6. Presentation</text>
  <text x="200" y="50" font-size="10" fill="#334155">Encryption, compression, formatting · SSL/TLS, JPEG (Data)</text>

  <rect x="20" y="62" width="160" height="24" rx="4" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="100" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">5. Session</text>
  <text x="200" y="78" font-size="10" fill="#334155">Establishes, manages &amp; terminates sessions (Data)</text>

  <rect x="20" y="90" width="160" height="24" rx="4" fill="#eff6ff" stroke="#2563eb"/>
  <text x="100" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">4. Transport</text>
  <text x="200" y="106" font-size="10" fill="#334155">End-to-end reliability, flow control · TCP, UDP (Segment)</text>

  <rect x="20" y="118" width="160" height="24" rx="4" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="100" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">3. Network</text>
  <text x="200" y="134" font-size="10" fill="#334155">Logical addressing (IP) &amp; routing · Router (Packet)</text>

  <rect x="20" y="146" width="160" height="24" rx="4" fill="#fefce8" stroke="#ca8a04"/>
  <text x="100" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">2. Data Link</text>
  <text x="200" y="162" font-size="10" fill="#334155">Physical addressing (MAC), framing · Switch, Bridge (Frame)</text>

  <rect x="20" y="174" width="160" height="24" rx="4" fill="#fef2f2" stroke="#dc2626"/>
  <text x="100" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">1. Physical</text>
  <text x="200" y="190" font-size="10" fill="#334155">Raw bits on cable/radio · Hub, Repeater, Modem (Bit)</text>
</svg>`, 'High-yield exam rule: Switch uses MAC address (Layer 2); Router uses IP address (Layer 3).')}

${T(['Device', 'OSI Layer', 'Address Used', 'Primary Function'], [
  ['<b>Repeater / Hub</b>', 'Layer 1 (Physical)', 'None (broadcasts)', 'Boosts signal; Hub sends data to ALL ports'],
  ['<b>Switch / Bridge</b>', 'Layer 2 (Data Link)', 'MAC (48-bit hex)', 'Forwards frames only to the intended LAN port'],
  ['<b>Router</b>', 'Layer 3 (Network)', 'IP (logical)', 'Routes packets across different networks'],
  ['<b>Gateway</b>', 'All / Upper layers', 'Protocol translation', 'Connects networks with different architectures'],
])}

${DEF('Hardware Handshaking (RTS / CTS)', 'In asynchronous serial communication (e.g., RS-232), <b>RTS (Request to Send)</b> and <b>CTS (Clear to Send)</b> lines provide <b>hardware flow control</b>. The sender asserts RTS; the receiver asserts CTS only when its buffer is ready, preventing data overflow/loss.')}

${trap('<b>Hub vs Switch vs Router:</b> A <b>Hub</b> floods every port (collision domain shared). A <b>Switch</b> learns MAC addresses inside a LAN. A <b>Router</b> connects two different networks using IP addresses.')}

<h3 data-sec="Viruses &amp; Malware">3. Viruses &amp; Malware</h3>
${C('Malware (malicious software) accounts for nearly 30% of PYQs in this chapter. Always distinguish <b>how it spreads</b> and <b>whether it needs a host file</b>.')}
${T(['Malware Type', 'Self-Replicates?', 'Needs Host?', 'Key Behavior / Purpose'], [
  ['<b>Virus</b>', 'Yes', 'Yes (file/program)', 'Attaches to host file; executes when user runs host'],
  ['<b>Worm</b>', 'Yes', 'No (standalone)', 'Spreads automatically over networks, consuming bandwidth'],
  ['<b>Trojan Horse</b>', 'No', 'No (disguised app)', 'Appears legitimate; tricks user to install backdoors / steal data'],
  ['<b>Ransomware</b>', 'Sometimes', 'No', 'Encrypts victim files and demands payment for decryption key'],
  ['<b>Spyware / Keylogger</b>', 'No', 'No', 'Secretly monitors user activity or records keystrokes'],
  ['<b>Rootkit</b>', 'No', 'OS kernel/system', 'Hides malware presence and grants persistent admin access'],
  ['<b>Adware</b>', 'No', 'No', 'Displays unwanted pop-up ads and tracks browsing habits'],
])}

${PTS('Common Signs of Virus Infection', [
  'Sudden severe slowdown, frequent crashes, freezes, or unexpected reboots.',
  'Unexplained pop-up windows, altered homepage, or disabled antivirus/firewall.',
  'Files disappearing, corrupted, or renamed; unusual surge in network/disk activity.',
  'Emails or messages sent automatically from your account without your action.',
])}

${trap('A <b>Trojan horse</b> does <b>NOT</b> replicate itself. Its sole defining trait is <b>deception</b> — masquerading as harmless or useful software to gain unauthorized access.')}

<h3 data-sec="Cryptography &amp; Data Security">4. Cryptography &amp; Data Security</h3>
${C('Network security rests on the <b>CIA Triad</b>: <b>Confidentiality</b> (encryption), <b>Integrity</b> (hashing/checksums), and <b>Availability</b> (backups, DDoS protection). Enabling passwords on a PC enforces <b>authentication &amp; unauthorized-access prevention</b>.')}

${MAP('Symmetric vs Asymmetric Encryption', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Symmetric -->
  <rect x="10" y="10" width="320" height="100" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="170" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Symmetric Encryption (AES, DES)</text>
  <rect x="28" y="48" width="76" height="32" rx="5" fill="#fff" stroke="#93c5fd"/>
  <text x="66" y="68" text-anchor="middle" font-size="10" fill="#0f172a">Plaintext</text>
  <line x1="104" y1="64" x2="132" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-arr)"/>
  <rect x="134" y="44" width="72" height="40" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="170" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Same Key</text>
  <text x="170" y="75" text-anchor="middle" font-size="9" fill="#334155">Enc &amp; Dec</text>
  <line x1="206" y1="64" x2="234" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-arr)"/>
  <rect x="236" y="48" width="76" height="32" rx="5" fill="#fff" stroke="#93c5fd"/>
  <text x="274" y="68" text-anchor="middle" font-size="10" fill="#0f172a">Ciphertext</text>
  <text x="170" y="100" text-anchor="middle" font-size="9" fill="#dc2626">Fast · Limitation: Key distribution problem</text>

  <!-- Asymmetric -->
  <rect x="350" y="10" width="320" height="100" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="510" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Asymmetric Encryption (RSA, ECC)</text>
  <rect x="368" y="48" width="76" height="32" rx="5" fill="#fff" stroke="#86efac"/>
  <text x="406" y="68" text-anchor="middle" font-size="10" fill="#0f172a">Plaintext</text>
  <line x1="444" y1="64" x2="466" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-arr)"/>
  <rect x="468" y="44" width="84" height="40" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="510" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Public / Private</text>
  <text x="510" y="75" text-anchor="middle" font-size="9" fill="#334155">2-Key Pair</text>
  <line x1="552" y1="64" x2="574" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-arr)"/>
  <rect x="576" y="48" width="76" height="32" rx="5" fill="#fff" stroke="#86efac"/>
  <text x="614" y="68" text-anchor="middle" font-size="10" fill="#0f172a">Ciphertext</text>
  <text x="510" y="100" text-anchor="middle" font-size="9" fill="#15803d">Slower · Solves key exchange &amp; signatures</text>
</svg>`, 'Symmetric uses one shared secret key; Asymmetric uses a mathematically linked public + private key pair.')}

${VS(
  'Encryption (Confidentiality)',
  'Two-way reversible process. Converts plaintext to ciphertext using a key so unauthorized eavesdroppers cannot read <b>data in transit</b>. Examples: AES, RSA, TLS.',
  'Hashing (Data Integrity)',
  'One-way irreversible fixed-length digest. Detects any tampering with data. Examples: SHA-256, MD5 (legacy). Used to verify <b>data integrity</b>.',
)}

${key('<b>Primary benefit of encrypting data in transit:</b> Prevents interception/eavesdropping (ensures <b>confidentiality</b>). <b>Primary limitation of symmetric encryption:</b> Securely sharing the single secret key between sender and receiver (key distribution problem).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL 2026 — OSI Model Layer',
  'In the OSI model, which layer is responsible for routing packets across different networks using logical addressing?',
  '<b>Network Layer (Layer 3).</b> It uses logical <b>IP addresses</b> and devices like <b>Routers</b> to determine the best path across different networks.')}

${ex('2. SSC CGL 2025 — LAN Forwarding Device',
  'In a Local Area Network (LAN), which device forwards data packets efficiently to the correct device based on its MAC address?',
  '<b>Switch.</b> Operating at <b>Layer 2 (Data Link)</b>, a switch maintains a MAC address table and sends frames only to the target port rather than broadcasting to all ports like a Hub.')}

${ex('3. SSC CGL 2026 — Symmetric Encryption Limitation',
  'What is a major limitation of using symmetric encryption for securing communications?',
  '<b>Key distribution / management problem.</b> Because the exact same secret key is required for both encryption and decryption, sharing it securely between parties over an untrusted channel is difficult.')}

${ex('4. SSC CGL 2026 — Purpose of a Trojan Horse',
  'What is the main purpose of a Trojan horse in network and information security?',
  'To <b>disguise itself as legitimate software</b> and trick users into installing it, granting attackers unauthorized access, backdoors, or data theft. Unlike viruses/worms, it does <b>not</b> self-replicate.')}

${ex('5. SSC CGL 2025 — Data Integrity Verification',
  'Which method is commonly used to verify the integrity of data?',
  '<b>Hashing (or Checksum / Message Digest).</b> A one-way hash function (like SHA-256) produces a unique fixed-size fingerprint; even a 1-bit change in the file produces a completely different hash.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('60-Second Exam Check', [
  '<b>LAN vs WAN:</b> Ethernet/Wi-Fi = LAN; Fibre optic/Satellite/Leased lines = WAN.',
  '<b>MAC vs IP:</b> Switch = MAC = Layer 2 (Frame); Router = IP = Layer 3 (Packet); Hub = Layer 1 (Bit).',
  '<b>Serial Comm:</b> RTS/CTS hardware handshaking controls data flow and prevents buffer overflow.',
  '<b>Malware:</b> Virus needs host + replicates; Worm is standalone + replicates; Trojan disguises + does NOT replicate.',
  '<b>Security:</b> Encryption = Confidentiality (data in transit); Hashing = Integrity; Password = Authentication.',
])}
{{CTA}}`
