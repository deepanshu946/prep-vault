// GATE CS: Computer Networks — Comprehensive Revision Sheet
// Build & verify: node tools/notes/build_sheet.mjs cs/computer-networks --exam gate_cs --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-computer-networks.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS last-minute revision guide for Computer Networks: OSI & TCP/IP layering, data-link protocols (CRC, CSMA/CD, ALOHA), IPv4 addressing & CIDR subnetting, fragmentation, routing (RIP, OSPF, BGP), sliding window ARQ, TCP/UDP & congestion control, application protocols, and network security.',
  refs: ['GATE CS Official Syllabus (Computer Networks)', 'Kurose & Ross (Computer Networking: A Top-Down Approach)', 'Tanenbaum & Wetherall (Computer Networks)', 'GATE CS PYQs 2010–2026 (95 tagged questions)'],
  scope: 'addressing-routing (32) · transport-protocols (32) · application-protocols (18) · network-security (8) · layering (5).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (95 PYQs, 2010–2026)'],
  ['Top Subtopics', 'Addressing 32 · Transport 32 · App 18'],
  ['Format', 'MCQ 62 · NAT 19 · MSQ 14'],
  ['Other Units', 'Security 8 · Layering 5'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every packet travels down the stack (encapsulation), is routed hop-by-hop via CIDR/IP, controlled end-to-end by TCP/UDP, served by application protocols, and protected by TLS/IPSec.')}

${h3(1, 'Layering & Data Link Layer')}
${C(r`<p>The <b>OSI 7-layer</b> model separates concerns into Physical, Data Link, Network, Transport, Session, Presentation, and Application layers. The practical <b>TCP/IP 4-layer</b> model merges Session/Presentation into Application. At each layer a header (and trailer at L2) is added during encapsulation.</p>`)}
${SPLIT(G.osiStack, [
  DEF('Key Network Devices by Layer', r`<b>L1 (Physical):</b> Hub, Repeater (single collision &amp; broadcast domain). <b>L2 (Data Link):</b> Bridge, Switch (separates collision domains; single broadcast domain). <b>L3 (Network):</b> Router (separates both collision and broadcast domains).`),
  DEF('Switching Delays', r`Total nodal delay = $d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$. Transmission delay $T_t = L/B$ depends on packet size $L$ and bandwidth $B$; propagation delay $T_p = d/v$ depends on distance $d$ and link speed $v$.`),
].join(''), 58)}
${bento(
  span(4, F('Transmission Delay', r`$T_t = \dfrac{L}{B}$`, r`$L$ bits, bandwidth $B$ bps`)),
  span(4, F('Propagation Delay', r`$T_p = \dfrac{d}{v}$`, r`distance $d$, velocity $v$`)),
  span(4, F('Delay–BW Product (BDP)', r`$\mathrm{BDP} = B \times T_p$`, r`bits in flight on link`)),
  span(6, F('CSMA/CD Minimum Frame Size', r`$L_{\min} = 2 B T_p$`, r`ensures $T_t \ge 2T_p$ for collision detection`)),
  span(6, F('Pure vs Slotted ALOHA Efficiency', r`$\eta_{\text{pure}} = G e^{-2G} \le 18.4\%,\quad \eta_{\text{slot}} = G e^{-G} \le 36.8\%$`, r`max at $G=0.5$ (pure), $G=1$ (slotted)`)),
  span(6, F('Hamming Distance (Error Control)', r`Detect $d$: $d_{\min} \ge d+1$ &nbsp;·&nbsp; Correct $t$: $d_{\min} \ge 2t+1$`, r`CRC of degree $r$ detects all bursts $\le r$`)),
  span(6, F('Hamming Parity Bits $r$ for $m$ Data Bits', r`$2^r \ge m + r + 1$`, r`single-bit error correction`)),
)}
${MATRIX('Multiple Access Protocols & Framing',
  ['Protocol', 'Key Rule / Mechanism', 'Collision Handling / Max Eff.'],
  [
    ['<b>Pure ALOHA</b>', 'Transmit anytime; vulnerable time $= 2T_t$', 'Random backoff; $\\max \\eta = 1/(2e) \\approx 18.4\\%$'],
    ['<b>Slotted ALOHA</b>', 'Transmit at slot start; vulnerable time $= T_t$', 'Random backoff; $\\max \\eta = 1/e \\approx 36.8\\%$'],
    ['<b>CSMA/CD (Ethernet)</b>', 'Sense before send + detect while sending', 'Binary exponential backoff; $\\eta = 1/(1+6.44a)$'],
    ['<b>CSMA/CA (Wi-Fi)</b>', 'RTS/CTS + IFS + ACK (wireless hides collisions)', 'Avoidance before transmit; no CD'],
    ['<b>Token Ring / Polling</b>', 'Controlled access; single token holder', 'Collision-free; deterministic delay'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Exponential Backoff (802.3)', r`<p>After the $k$-th collision, a station waits $r \times T_{\text{slot}}$ where $r$ is chosen uniformly from $\{0, 1, \dots, 2^{\min(k,10)} - 1\}$. After 16 collisions, the frame is aborted.</p>`),
  box('trap', 'Trap — Switch vs Router Domains', r`<p>A 24-port L2 <b>switch</b> creates <b>24 collision domains</b> and <b>1 broadcast domain</b> (unless VLANs are configured). A <b>hub</b> creates 1 collision domain and 1 broadcast domain.</p>`),
)}

${h3(2, 'IPv4 Addressing, CIDR Subnetting & Fragmentation')}
${C(r`<p>An IPv4 address is 32 bits long. Under <b>CIDR (Classless Inter-Domain Routing)</b>, an address is written as <code>a.b.c.d/n</code> where the first $n$ bits are the network prefix and the remaining $h = 32 - n$ bits identify hosts. Routers always forward using <b>Longest Prefix Match (LPM)</b>.</p>`)}
${bento(
  span(4, F('Total IPs in /n Block', r`$N_{\text{total}} = 2^{32-n}$`, r`exact block size`)),
  span(4, F('Usable Host IPs', r`$N_{\text{usable}} = 2^{32-n} - 2$`, r`minus network &amp; broadcast`)),
  span(4, F('CIDR Supernet Alignment', r`$\text{Start} \equiv 0 \pmod{2^{32-n}}$`, r`must be power-of-2 aligned`)),
  span(6, F('IPv4 Header Length (No Options)', r`$\mathrm{HLEN} = 5 \implies 5 \times 4 = 20\text{ B}$`, r`max header $= 15 \times 4 = 60\text{ B}$`)),
  span(6, F('Fragment Offset Unit', r`$\text{Offset} = \dfrac{\text{Byte Start}}{8}$`, r`non-last fragment payload must be multiple of 8 B`)),
)}
${SPLIT(G.cidrLpm, [
  DEF('CIDR Aggregation (Supernetting)', r`To combine contiguous blocks of equal size, all blocks must share the same prefix bits, and the total count must be a power of 2. Check the first address is divisible by the combined block size.`),
  DEF('IPv4 Fragmentation Fields', r`<b>Identification (16 b):</b> same for all fragments of one datagram. <b>MF (More Fragments):</b> 1 for all except the last fragment (MF=0). <b>DF (Don’t Fragment):</b> 1 drops packet and sends ICMP error if size &gt; MTU.`),
].join(''), 58)}
${VS(
  {
    title: 'Distance Vector Routing (RIP)',
    items: [
      r`Algorithm: <b>Bellman–Ford</b> ($D_x(y) = \min_v \{c(x,v) + D_v(y)\}$).`,
      r`Shares <b>entire routing table</b> periodically with <b>immediate neighbors</b>.`,
      r`Slow convergence; suffers from <b>Count-to-Infinity</b> (mitigated by split horizon / poison reverse).`,
    ],
  },
  {
    title: 'Link State Routing (OSPF)',
    items: [
      r`Algorithm: <b>Dijkstra’s</b> shortest path tree (non-negative weights).`,
      r`Floods <b>local link-state packets (LSPs)</b> to <b>all routers</b> in the area.`,
      r`Fast convergence; loop-free; higher CPU/memory overhead than DV.`,
    ],
  },
)}
${grid(2,
  MATRIX('Supporting Network-Layer Protocols',
    ['Protocol', 'Purpose & Key Detail'],
    [
      ['<b>ARP</b>', 'Maps known IPv4 → unknown MAC; <b>broadcast request</b>, unicast reply'],
      ['<b>RARP / DHCP</b>', 'Dynamic IP assignment (DHCP uses UDP 67/68 DORA; broadcasts)'],
      ['<b>ICMP</b>', 'Error reporting &amp; diagnostics (<code>ping</code>, <code>traceroute</code>, TTL=0)'],
      ['<b>NAT</b>', 'Translates private RFC 1918 IPs (<code>10/8, 172.16/12, 192.168/16</code>) to public IP'],
      ['<b>BGP</b>', 'Inter-AS <b>Path-Vector</b> routing over <b>TCP port 179</b> (AS-PATH prevents loops)'],
    ],
  ),
  DIMCHK('Fragmentation & Unit Checks', [
    r`Ethernet 1500 B MTU minus 20 B IPv4 header leaves <b>1480 B</b> max payload (already divisible by 8).`,
    r`For double fragmentation, the <b>fragment offset</b> is still measured relative to the <b>original unfragmented datagram</b>.`,
    r`Always add the 8 B UDP (or 20 B TCP) header to the application payload before dividing by max fragment payload.`,
  ]),
)}

${h3(3, 'Transport Layer: Sliding Window ARQ, UDP & TCP')}
${C(r`<p>The Transport layer provides process-to-process communication via <b>port numbers</b>. <b>UDP</b> is connectionless, unreliable, and lightweight (8 B header). <b>TCP</b> is connection-oriented, reliable, full-duplex, byte-stream oriented, and adds flow control (receiver window <code>rwnd</code>) plus congestion control (<code>cwnd</code>).</p>`)}
${SPLIT(G.slidingWindowPlot, [
  DEF('Sequence Number Space ($k$ bits)', r`<b>Stop-and-Wait:</b> $N_s = N_r = 1$, needs $2^k \ge 2$ ($k \ge 1$). <b>Go-Back-N (GBN):</b> $N_s = 2^k - 1,\ N_r = 1$. <b>Selective Repeat (SR):</b> $N_s = N_r = 2^{k-1}$.`),
  DEF('Maximum Throughput', r`$\text{Throughput} = \eta \times B = \min\left(B,\ \dfrac{W \cdot L}{\text{RTT} + T_t}\right)$, where $W$ is the effective window size in frames.`),
].join(''), 58)}
${bento(
  span(6, F('Sliding Window Efficiency', r`$\eta = \min\left(1,\ \dfrac{W}{1 + 2a}\right),\quad a = \dfrac{T_p}{T_t}$`, r`for $W$ frames per RTT; $W=1$ for Stop-and-Wait`)),
  span(6, F('Optimal Window Size (100% Util.)', r`$W_{\text{opt}} = \lceil 1 + 2a \rceil$`, r`minimum window to keep pipe full`)),
  span(6, F('TCP Effective Send Window', r`$W_{\text{eff}} = \min(\text{cwnd},\ \text{rwnd})$`, r`bounded by both network &amp; receiver`)),
  span(6, F('TCP Wrap-Around Time (32-bit seq)', r`$T_{\text{wrap}} = \dfrac{2^{32}\text{ bytes}}{B_{\text{bytes/s}}}$`, r`must exceed MSL (max segment lifetime)`)),
)}
${SPLIT(G.tcpHandshake, [
  DEF('3-Way Handshake & SYN/FIN Cost', r`<code>SYN</code> and <code>FIN</code> flags each consume <b>1 sequence number</b> even with 0 payload bytes. Pure <code>ACK</code> consumes <b>0</b> sequence numbers.`),
  DEF('4-Way Termination & TIME_WAIT', r`Closing uses <code>FIN</code>/<code>ACK</code> in each direction (half-close allowed). Active closer enters <code>TIME_WAIT</code> for <b>2 × MSL</b> so stray packets expire and the final ACK can be retransmitted.`),
].join(''), 58)}
${SPLIT(G.tcpCwndPlot, [
  DEF('Slow Start (Exponential)', r`Starts at $\text{cwnd} = 1\text{ MSS}$. Increases by $+1\text{ MSS}$ per ACK $\implies$ <b>doubles every RTT</b> until $\text{cwnd} \ge \text{ssthresh}$.`),
  DEF('Congestion Avoidance (AIMD)', r`Increases by $+1\text{ MSS}$ <b>per RTT</b> (additive increase). On <b>Timeout:</b> $\text{ssthresh} = \text{cwnd}/2$, $\text{cwnd} = 1\text{ MSS}$. On <b>3 Dup ACKs (Reno):</b> $\text{ssthresh} = \text{cwnd}/2$, $\text{cwnd} = \text{ssthresh}$ (Fast Recovery).`),
].join(''), 58)}
${grid(2,
  MATRIX('TCP vs UDP Comparison',
    ['Feature', 'TCP', 'UDP'],
    [
      ['<b>Connection</b>', 'Oriented (3-way HS)', 'Connectionless'],
      ['<b>Header Size</b>', '20–60 bytes', '8 bytes (fixed)'],
      ['<b>Reliability</b>', 'ACK + Retrans + Order', 'Best-effort'],
      ['<b>Flow / Cong. Ctrl</b>', 'Yes (rwnd &amp; cwnd)', 'None'],
      ['<b>Use Cases</b>', 'HTTP, FTP, SMTP, BGP', 'DNS, DHCP, VoIP, RIP'],
    ],
  ),
  box('trap', 'Trap — Piggybacking & Cumulative ACKs', r`<p>A single TCP segment from S to R <b>CAN</b> carry both data (S→R) and an ACK for data received from R (<b>piggybacking</b>). TCP uses <b>cumulative ACKs</b>: <code>ack = k</code> means all bytes up to $k-1$ are received and byte $k$ is expected next.</p>`),
)}

${h3(4, 'Application Layer Protocols')}
${C(r`<p>Application protocols sit on top of TCP or UDP using well-known ports. GATE frequently tests <b>stateless vs stateful</b> behavior, <b>persistent vs non-persistent HTTP</b>, <b>iterative vs recursive DNS</b>, and which protocols require <b>broadcast</b>.</p>`)}
${MATRIX('Core Application Protocols (GATE High-Yield)',
  ['Protocol', 'Transport & Port', 'State / Mode', 'Key Exam Concept'],
  [
    ['<b>HTTP / 1.1</b>', 'TCP 80 (HTTPS 443)', 'Stateless', 'Persistent by default (keeps TCP open); pipelining possible'],
    ['<b>DNS</b>', 'UDP 53 (TCP zone xfer)', 'Hierarchical', 'Iterative (root→TLD→auth) vs recursive; caches TTL records'],
    ['<b>SMTP</b>', 'TCP 25', 'Push (client→srv)', 'Sends mail only; 7-bit ASCII; server-to-server transfer'],
    ['<b>POP3 / IMAP</b>', 'TCP 110 / 143', 'Pull (srv→client)', 'POP3 downloads &amp; deletes; IMAP keeps folders synced'],
    ['<b>FTP</b>', 'TCP 21 (ctrl), 20 (data)', 'Stateful (out-of-band)', 'Separate control &amp; data TCP connections'],
    ['<b>DHCP</b>', 'UDP 67 (srv), 68 (cli)', 'Broadcast DORA', 'Discover &amp; Request broadcast to assign IP/mask/GW/DNS'],
  ],
)}
${grid(2,
  bento(
    span(12, F('Non-Persistent HTTP Total Time', r`$T_{\text{non-pers}} = 2\text{ RTT} + T_{\text{file}}$`, r`per object (1 RTT handshake + 1 RTT req/resp)`)),
    span(12, F('Persistent HTTP (No Pipeline)', r`$T_{\text{pers}} = 1\text{ RTT}_{\text{conn}} + N \cdot 1\text{ RTT} + \sum T_{\text{file}}$`, r`reuses single TCP connection for $N$ objects`)),
  ),
  box('key', 'Key Idea — Protocols That Broadcast', r`<p><b>ARP</b> (Request) and <b>DHCP</b> (Discover/Request) use L2/L3 broadcast because the sender does not yet know the target MAC or its own IP address. HTTP, DNS, TCP, and SMTP are <b>unicast</b>.</p>`),
)}

${h3(5, 'Network Security Essentials')}
${C(r`<p>Network security enforces the <b>CIA Triad</b> (Confidentiality, Integrity, Availability) plus <b>Authentication</b> and <b>Non-repudiation</b>. Modern protocols like <b>TLS/HTTPS</b> combine fast <b>symmetric encryption</b> (AES) for bulk data with <b>asymmetric cryptography</b> (RSA, Diffie–Hellman) for key exchange and signatures.</p>`)}
${SPLIT(G.securityFlow, [
  DEF('Symmetric vs Asymmetric Crypto', r`<b>Symmetric (AES, DES):</b> single shared secret key $K$; very fast; key distribution is hard ($n(n-1)/2$ keys for $n$ users). <b>Asymmetric (RSA, ECC):</b> public/private key pair; slower; solves key exchange &amp; digital signatures.`),
  DEF('Authentication & Digital Signatures', r`Sender hashes message $h = H(M)$ and encrypts $h$ with <b>sender’s private key</b>. Anyone with sender’s public key can verify <b>integrity, authenticity, and non-repudiation</b>.`),
].join(''), 58)}
${bento(
  span(12, F('RSA Key Generation', r`$n = pq,\quad \phi(n) = (p-1)(q-1),\quad ed \equiv 1 \pmod{\phi(n)}$`, r`public $(e, n)$, private $(d, n)$`)),
  span(6, F('RSA Encrypt / Decrypt', r`$C = M^e \bmod n,\qquad M = C^d \bmod n$`, r`requires $\gcd(e, \phi(n)) = 1$`)),
  span(6, F('Diffie–Hellman Shared Secret', r`$K = g^{ab} \bmod p = B^a \bmod p = A^b \bmod p$`, r`vulnerable to MITM without authentication`)),
  span(6, F('Symmetric Key Count ($n$ Users)', r`$N_{\text{keys}} = \dfrac{n(n-1)}{2}$`, r`vs $2n$ keys for asymmetric`)),
  span(6, F('IPSec Modes', r`<b>AH:</b> Auth+Integrity &nbsp;·&nbsp; <b>ESP:</b> Enc+Auth`, r`Transport vs Tunnel mode`)),
)}

${h3(6, 'Worked examples')}
${ex('Example 1 — CIDR Usable Host Addresses (NAT · GATE 2026 Archetype)',
  r`<p>A network uses subnet mask <code>255.255.240.0</code>. Find the maximum number of IP addresses assignable to host interfaces.</p>
  <p><b>Thought Process:</b> Convert <code>240</code> to binary: <code>11110000</code> (4 network bits, 4 host bits in 3rd octet) plus 8 host bits in 4th octet.</p>
  <p>$h = 4 + 8 = 12$ host bits $\implies 2^{12} = 4096$ total addresses. Subtract network &amp; broadcast: $4096 - 2 = 4094$.</p>`,
  r`Answer: <b>4094</b> usable host IP addresses.`)}

${ex('Example 2 — Longest Prefix Match (MCQ · GATE 2025 Archetype)',
  r`<p>Destination IP <code>145.36.109.70</code> arrives at a router with entries: (1) <code>145.36.0.0/16 → E1</code>, (2) <code>145.36.128.0/17 → E2</code>, (3) <code>0.0.0.0/0 → E3</code>.</p>
  <p><b>Thought Process:</b> Check the 3rd octet <code>109</code> $= (01101101)_2$. Entry (2) requires the leading bit of the 3rd octet to be <code>1</code> ($\ge 128$), so it <b>misses</b>. Entry (1) matches the first 16 bits (<code>145.36</code>), longer than default <code>/0</code>.</p>`,
  r`Answer: Forwarded to interface <b>E1</b>.`)}

${ex('Example 3 — IPv4 Fragmentation Count (MCQ · GATE 2025 Archetype)',
  r`<p>A UDP segment with <b>7488 B</b> payload is sent over IPv4 (20 B header, no options) on Ethernet (MTU = 1500 B). Find the total number of IPv4 fragments.</p>
  <p><b>Thought Process:</b> UDP header = 8 B, so IP payload = $7488 + 8 = 7496$ B. Max IP data per Ethernet frame $= 1500 - 20 = 1480$ B (already a multiple of 8).</p>
  <p>Number of fragments $= \lceil 7496 / 1480 \rceil = \lceil 5.065 \rceil = 6$ fragments (5 full + 1 with 96 B data).</p>`,
  r`Answer: <b>6 fragments</b> (last fragment carries 96 B IP payload).`)}

${ex('Example 4 — Sliding Window Optimal Size (MCQ · GATE 2026 Archetype)',
  r`<p>A lossless link has $B = 100\text{ kbps}$, frame size $L = 1000\text{ bits}$, and one-way $T_p = 100\text{ ms}$. Find the minimum window $W$ for 100% utilization.</p>
  <p><b>Thought Process:</b> $T_t = 1000 / 10^5 = 10\text{ ms}$. Ratio $a = T_p / T_t = 100 / 10 = 10$.</p>
  <p>$W_{\text{opt}} = \lceil 1 + 2a \rceil = 1 + 2(10) = 21$ frames.</p>`,
  r`Answer: <b>$W = 21$ frames</b>.`)}

${ex('Example 5 — TCP Slow Start Rounds (NAT · GATE 2026 Archetype)',
  r`<p>A new TCP connection has <code>rwnd = 48 KB</code>, <code>MSS = 2 KB</code>, and <code>ssthresh = 16 KB</code>. Assume no loss. After how many RTT rounds does <code>cwnd</code> reach <code>ssthresh</code>?</p>
  <p><b>Thought Process:</b> Slow start starts at $\text{cwnd} = 1\text{ MSS} = 2\text{ KB}$ (round 1). After round 1: 4 KB; round 2: 8 KB; round 3: 16 KB.</p>
  <p>Wait — careful with GATE wording! Counting transmissions: R1 sends 2 KB, R2 sends 4 KB, R3 sends 8 KB, R4 sends 16 KB $\implies$ <b>4 rounds</b> to transmit the 16 KB window (3 doublings from 2 KB).</p>`,
  r`Answer: <b>4 rounds</b> to transmit the <code>ssthresh = 16 KB</code> window.`)}

${ex('Example 6 — HTTP Persistent vs Non-Persistent Time (NAT)',
  r`<p>A webpage has 1 base HTML file and 4 embedded images. Assume RTT = 50 ms and negligible file transmission time. Compare non-persistent vs persistent HTTP/1.1 (no pipelining).</p>
  <p><b>Thought Process:</b> Non-persistent opens 5 separate TCP connections: $5 \times 2\text{ RTT} = 10\text{ RTT} = 500\text{ ms}$. Persistent opens 1 connection (1 RTT) + 5 request/response cycles (5 RTT) = $6\text{ RTT} = 300\text{ ms}$.</p>`,
  r`Answer: <b>500 ms</b> (non-persistent) vs <b>300 ms</b> (persistent).`)}

${h3(7, 'Last-minute checklist')}
${PTS('Key Exam Reminders', [
  r`<b>Delays:</b> Always check units (kbps = $10^3$, Mbps = $10^6$; KB = $1024$ B in TCP/RAM unless specified).`,
  r`<b>CSMA/CD:</b> $L_{\min} = 2 B T_p$ — double the propagation delay, never forget the factor of 2.`,
  r`<b>Subnetting:</b> Subtract 2 for usable hosts; verify CIDR supernet starting address is aligned to $2^{32-n}$.`,
  r`<b>Fragmentation:</b> Add UDP/TCP header before dividing; round non-last fragment payload <b>down</b> to a multiple of 8 B.`,
  r`<b>ARQ Windows:</b> GBN needs $N_s = 2^k - 1$; SR needs $N_s = N_r = 2^{k-1}$; efficiency $\eta = \min(1, W/(1+2a))$.`,
  r`<b>TCP Congestion:</b> Timeout $\implies \text{cwnd}=1$; 3 Dup ACKs (Reno) $\implies \text{cwnd} = \text{ssthresh} = \text{old}/2$.`,
  r`<b>Broadcast vs Unicast:</b> ARP Request &amp; DHCP Discover/Request broadcast; DNS, HTTP, SMTP, TCP unicast.`,
  r`<b>Crypto:</b> Digital signature uses <b>sender’s private key</b>; confidentiality uses receiver’s public or shared session key.`,
])}
{{CTA}}`
