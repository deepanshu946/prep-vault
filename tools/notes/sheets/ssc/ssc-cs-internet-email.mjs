import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Tier-II Computer Knowledge revision for Internet & Email: email architecture, SMTP/POP3/IMAP/MIME protocols, encryption (PGP/S-MIME), browser vs search engine, URL anatomy, ISP, and WebRTC.',
  refs: ['Forouzan Data Communications & Networking', 'SSC CGL Tier-II PYQs 2017–2026'],
  scope: 'browsers-and-web (23 PYQs), internet-services (2 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '25 MCQs in SSC CGL Tier-II (2017–2026); 23 on browsers-and-web, 2 on internet-services.'],
  ['Focus', 'Email UAs/MTAs, Outbox vs Sent, Forward vs Reply, MIME boundary, PGP/S-MIME, WebRTC, ISP, browser vs search engine.'],
  ['Traps', 'Confusing SMTP (send) with POP3/IMAP (receive), Cc vs Bcc, browser vs search engine, and Outbox vs Drafts.'],
])}
${MAP('Internet & Email Concept Map', '<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ie-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/></marker></defs><rect x="10" y="16" width="142" height="96" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="81" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Email Architecture</text><text x="81" y="59" text-anchor="middle" font-size="9.5" fill="#334155">UA (GUI / CLI)</text><text x="81" y="75" text-anchor="middle" font-size="9.5" fill="#334155">MTA (SMTP) &amp; MAA</text><text x="81" y="91" text-anchor="middle" font-size="9.5" fill="#334155">Folders &amp; Actions</text><line x1="152" y1="64" x2="176" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#ie-arr)"/><rect x="180" y="16" width="148" height="96" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><text x="254" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Protocols &amp; Security</text><text x="254" y="59" text-anchor="middle" font-size="9.5" fill="#334155">SMTP / POP3 / IMAP</text><text x="254" y="75" text-anchor="middle" font-size="9.5" fill="#334155">MIME &amp; Boundary</text><text x="254" y="91" text-anchor="middle" font-size="9.5" fill="#334155">PGP / S-MIME / TLS</text><line x1="328" y1="64" x2="352" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#ie-arr)"/><rect x="356" y="16" width="146" height="96" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><text x="429" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Web &amp; Browsers</text><text x="429" y="59" text-anchor="middle" font-size="9.5" fill="#334155">Browser vs Engine</text><text x="429" y="75" text-anchor="middle" font-size="9.5" fill="#334155">URL / HTTP / HTTPS</text><text x="429" y="91" text-anchor="middle" font-size="9.5" fill="#334155">Cookies &amp; Cache</text><line x1="502" y1="64" x2="526" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#ie-arr)"/><rect x="530" y="16" width="140" height="96" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/><text x="600" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Internet Services</text><text x="600" y="59" text-anchor="middle" font-size="9.5" fill="#334155">ISP &amp; Modem</text><text x="600" y="75" text-anchor="middle" font-size="9.5" fill="#334155">WebRTC / VoIP</text><text x="600" y="91" text-anchor="middle" font-size="9.5" fill="#334155">FTP / DNS / SSH</text></svg>', 'Four high-yield SSC CGL Computer Knowledge pillars covering all 25 tagged PYQs.')}

<h3 data-sec="1. Email Architecture &amp; User Agents">1. Email Architecture &amp; User Agents</h3>
${C('<strong>Electronic Mail (E-mail)</strong> is an asynchronous store-and-forward internet service used to exchange digital messages and attachments between electronic addresses. Every email system is built from three components: <strong>User Agent (UA)</strong>, <strong>Message Transfer Agent (MTA)</strong>, and <strong>Message Access Agent (MAA)</strong>.')}
${MAP('Email Delivery Flow (Same System vs Remote System)', '<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ie-flow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker></defs><rect x="14" y="20" width="94" height="54" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="61" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Sender UA</text><text x="61" y="60" text-anchor="middle" font-size="9" fill="#334155">Outlook / Gmail</text><line x1="108" y1="47" x2="146" y2="47" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ie-flow)"/><text x="127" y="40" text-anchor="middle" font-size="8.5" fill="#1e40af">SMTP</text><rect x="150" y="20" width="102" height="54" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><text x="201" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Sender MTA</text><text x="201" y="60" text-anchor="middle" font-size="9" fill="#334155">Mail Server</text><line x1="252" y1="47" x2="310" y2="47" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ie-flow)"/><text x="281" y="40" text-anchor="middle" font-size="8.5" fill="#1e40af">SMTP (Internet)</text><rect x="314" y="20" width="104" height="54" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><text x="366" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Receiver MTA</text><text x="366" y="60" text-anchor="middle" font-size="9" fill="#334155">Mail Server</text><line x1="418" y1="47" x2="458" y2="47" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ie-flow)"/><text x="438" y="40" text-anchor="middle" font-size="8.5" fill="#1e40af">MAA</text><rect x="462" y="20" width="94" height="54" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><text x="509" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">POP3 / IMAP</text><text x="509" y="60" text-anchor="middle" font-size="9" fill="#334155">Pull Mail</text><line x1="556" y1="47" x2="584" y2="47" stroke="#2563eb" stroke-width="1.5" marker-end="url(#ie-flow)"/><rect x="588" y="20" width="78" height="54" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="627" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Receiver UA</text><text x="627" y="60" text-anchor="middle" font-size="9" fill="#334155">Reads Mail</text><rect x="14" y="92" width="652" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="340" y="113" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Same-System Shortcut: Sender &amp; Receiver on the SAME computer/server = ONLY 2 User Agents (no MTA, no MAA needed)</text></svg>', 'Remote delivery uses SMTP (push) + POP3/IMAP (pull). Same-system delivery needs only 2 UAs.')}
${T(
  ['UA Type', 'Interface', 'Classic Examples', 'SSC Exam Notes'],
  [
    ['<strong>Command-Driven</strong>', 'Text-only CLI', 'mail, pine, elm, mutt', 'Older Unix/Linux mail clients'],
    ['<strong>GUI-Based</strong>', 'Icons, windows, mouse', 'MS Outlook, Thunderbird, Eudora, Apple Mail, Netscape', 'Most frequently asked in SSC CGL'],
    ['<strong>Web-Based (Webmail)</strong>', 'Inside web browser', 'Gmail, Yahoo Mail, Outlook.com, ProtonMail', 'No separate desktop client needed'],
  ]
)}
${key('In Microsoft Outlook &amp; webmail clients, <strong>Outbox</strong> temporarily holds emails that are <strong>queued / waiting to be sent</strong> (for example, while offline or during send delay). You can edit, cancel, or force-send them before transmission completes.')}
${trap('Do not confuse <strong>Outbox</strong> (clicked Send, waiting for network/server) with <strong>Drafts</strong> (saved manually, not yet sent) or <strong>Sent Items</strong> (successfully transmitted to the mail server).')}

<h3 data-sec="2. Email Protocols, MIME &amp; Security">2. Email Protocols, MIME &amp; Security</h3>
${C('Standard internet email uses <strong>push</strong> protocols to send messages and <strong>pull</strong> protocols to retrieve them. Because SMTP originally handled only 7-bit ASCII text, <strong>MIME (Multipurpose Internet Mail Extensions)</strong> extends email to carry images, audio, video, PDFs, and non-ASCII text.')}
${T(
  ['Protocol', 'Full Form', 'Role / Direction', 'Default Port (Plain / Secure)'],
  [
    ['<strong>SMTP</strong>', 'Simple Mail Transfer Protocol', 'Push: send mail (UA to MTA, MTA to MTA)', '25 (relay), 587 (submission) / 465 (SMTPS)'],
    ['<strong>POP3</strong>', 'Post Office Protocol v3', 'Pull: downloads mail to device (often deletes on server)', '110 / 995 (POP3S)'],
    ['<strong>IMAP</strong>', 'Internet Message Access Protocol', 'Pull: syncs folders across multiple devices on server', '143 / 993 (IMAPS)'],
    ['<strong>MIME</strong>', 'Multipurpose Internet Mail Extensions', 'Encodes binary attachments &amp; multipart bodies', 'Extension inside email header'],
    ['<strong>TLS / SSL</strong>', 'Transport Layer Security', 'Encrypts email <em>in transit</em> between servers', 'Wraps SMTP, POP3, IMAP'],
  ]
)}
${bento(
  span(6, F('MIME Multipart Boundary', 'Content-Type: multipart/mixed; boundary="sep123"', 'Marks the exact separator string dividing text, HTML, and attachment parts inside a single email body.')),
  span(6, F('End-to-End Email Encryption', 'PGP / S-MIME', 'Encrypts the email content itself so only the intended recipient with the private key can read it.'))
)}
${VS(
  ['POP3', 'Simple download-and-store', 'Best for single device; older default deletes server copy after download.'],
  ['IMAP', 'Server-synced multi-device', 'Folders, read/unread flags, and drafts stay identical on phone, laptop, and web.']
)}
${key('In a <strong>multipart email message</strong>, the <code>boundary</code> parameter in the <code>Content-Type</code> header explicitly defines the unique delimiter string separating different sections (e.g., plain text body, HTML body, and binary attachments).')}

<h3 data-sec="3. Email Addressing, Headers &amp; Actions">3. Email Addressing, Headers &amp; Actions</h3>
${C('Every valid email address follows the syntax <code>local-part@domain-name</code> (e.g., <code>student@prepvault.online</code>). The <strong>@</strong> symbol separates the unique user mailbox from the mail server domain. Email addresses are practically case-insensitive in the domain part and cannot contain unquoted spaces.')}
${bento(
  span(4, DEF('To', 'Primary recipient(s) expected to read or act on the message. Visible to everyone.')),
  span(4, DEF('Cc (Carbon Copy)', 'Secondary recipients kept informed. Visible to all other recipients.')),
  span(4, DEF('Bcc (Blind Carbon Copy)', 'Hidden recipients. Neither To, Cc, nor other Bcc recipients can see Bcc addresses.'))
)}
${T(
  ['Email Action', 'Who Receives It?', 'Original Message', 'Attachments'],
  [
    ['<strong>Reply</strong>', 'Only the original sender', 'Kept in thread / Inbox', 'Usually NOT included'],
    ['<strong>Reply All</strong>', 'Sender + all To &amp; Cc recipients (not Bcc)', 'Kept in thread / Inbox', 'Usually NOT included'],
    ['<strong>Forward</strong>', 'New recipient(s) you choose', '<strong>Original stays in your records</strong>', 'Usually included by default'],
    ['<strong>Archive</strong>', 'Nobody (local folder move)', 'Hidden from Inbox, still searchable', 'Preserved'],
  ]
)}
${trap('<strong>Bcc Trap:</strong> Pressing <em>Reply All</em> does NOT send your reply to Bcc recipients because your email client cannot see them.')}

<h3 data-sec="4. Web Browsers, Search Engines &amp; URLs">4. Web Browsers, Search Engines &amp; URLs</h3>
${C('A <strong>web browser</strong> is client software installed on your device that fetches and renders HTML/CSS/JS pages from web servers. A <strong>search engine</strong> is a website/service accessed <em>inside</em> a browser that indexes the web and returns matching links.')}
${VS(
  ['Web Browser (Client Software)', 'Renders web pages locally', 'Google Chrome, Mozilla Firefox, Safari, Microsoft Edge, Opera, Brave, Netscape Navigator.'],
  ['Search Engine (Web Service)', 'Finds web pages via keywords', 'Google Search, Bing, Yahoo Search, DuckDuckGo, Baidu, Yandex.']
)}
${MAP('Anatomy of a URL (Uniform Resource Locator)', '<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="18" width="96" height="36" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="60" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">https://</text><text x="60" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Protocol / Scheme</text><rect x="116" y="18" width="166" height="36" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><text x="199" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">www.example.com</text><text x="199" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Domain / Hostname</text><rect x="290" y="18" width="76" height="36" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><text x="328" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">:443</text><text x="328" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Port</text><rect x="374" y="18" width="150" height="36" rx="6" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/><text x="449" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">/notes/email.html</text><text x="449" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Resource Path</text><rect x="532" y="18" width="136" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/><text x="600" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">?page=2&amp;id=9</text><text x="600" y="72" text-anchor="middle" font-size="9.5" fill="#475569">Query String</text></svg>', 'Standard URL components tested frequently in SSC Computer Knowledge MCQs.')}
${bento(
  span(4, DEF('Cookie', 'Small text file stored by a website in your browser to remember login sessions, preferences, or cart items.')),
  span(4, DEF('Cache', 'Temporary local copy of images/scripts/HTML to make repeat page loads faster.')),
  span(4, DEF('Incognito / Private Mode', 'Does NOT save history, cookies, or form data locally after closing — still visible to your ISP and employer.'))
)}

<h3 data-sec="5. Internet Services &amp; Real-Time Communication">5. Internet Services &amp; Real-Time Communication</h3>
${C('Beyond email and web browsing, SSC CGL frequently tests foundational internet access and real-time communication services.')}
${T(
  ['Service / Term', 'Full Form / Definition', 'Primary Use &amp; SSC Cue'],
  [
    ['<strong>ISP</strong>', 'Internet Service Provider', 'Organisation connecting subscribers (via modem, fiber, cable) to the Internet (e.g., Jio, Airtel, BSNL).'],
    ['<strong>WebRTC</strong>', 'Web Real-Time Communication', 'Real-time voice, video, and P2P data <em>directly inside a web browser</em> with no extra plugin or hardware.'],
    ['<strong>VoIP</strong>', 'Voice over Internet Protocol', 'Transmits voice calls over IP networks instead of traditional circuit-switched phone lines.'],
    ['<strong>DNS</strong>', 'Domain Name System', 'Phonebook of the Internet — converts human-readable domain names into IP addresses (Port 53).'],
    ['<strong>FTP / SFTP</strong>', 'File Transfer Protocol', 'Transfers files between client and server (FTP: Ports 20/21; SFTP: Port 22 over SSH).'],
    ['<strong>Telnet / SSH</strong>', 'Remote Terminal Access', 'Telnet (Port 23, plaintext, insecure) vs SSH (Port 22, encrypted, secure).'],
  ]
)}
${trap('<strong>Browser-only real-time calls:</strong> If a question says "real-time voice and video calls <em>without requiring additional software or hardware beyond a web browser</em>", the answer is <strong>WebRTC</strong> — not FTP, SMTP, or Telnet.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Email Architecture (SSC CGL Tier-II 2023)', 'When the sender and receiver of an email are on the same system, we need only _______ user agents.', '<strong>Answer: Two (2).</strong> When both users share the same mail server/system, the sender’s UA writes directly to the receiver’s mailbox; no MTA or MAA transfer across the network is required.')}
${ex('2. GUI User Agent (SSC CGL Tier-II 2023)', 'Which of the following is an example of a GUI-based user agent in email?', '<strong>Answer: Netscape / Microsoft Outlook / Eudora / Thunderbird.</strong> Command-driven UAs include <em>mail</em>, <em>pine</em>, and <em>elm</em>; GUI-based UAs provide graphical windows, menus, and buttons.')}
${ex('3. Outbox Action (SSC CGL Tier-II 2025)', 'Which of the following actions can typically be performed in the Outbox?', '<strong>Answer: Editing, cancelling, or sending queued emails</strong> before they leave the device. Emails sit in Outbox only while waiting for transmission.')}
${ex('4. MIME Multipart Boundary (SSC CGL Tier-II 2025)', 'In a multipart email message, what does the <code>boundary</code> parameter in the <code>Content-Type</code> header signify?', '<strong>Answer: The delimiter string that separates the different parts</strong> (such as plain text, HTML body, and binary attachments) inside the single email message.')}
${ex('5. Browser Real-Time Communication (SSC CGL Tier-II 2025)', 'Which technology allows real-time voice and video calls over the Internet without requiring additional software beyond a web browser?', '<strong>Answer: WebRTC (Web Real-Time Communication).</strong> Also remember: to send a received email to someone else while keeping the original for your records in Outlook, use <strong>Forward</strong>; to encrypt email content securely against unauthorized access, use <strong>PGP / S-MIME</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid pre-exam verification', [
  'Same-system email needs <strong>only 2 User Agents</strong> (no MTA/MAA).',
  '<strong>SMTP (25/587/465)</strong> = push/send; <strong>POP3 (110/995)</strong> = download; <strong>IMAP (143/993)</strong> = sync folders across devices.',
  '<strong>MIME</strong> enables non-ASCII &amp; attachments; <code>boundary</code> separates multipart sections.',
  '<strong>PGP / S-MIME</strong> = encrypt email content end-to-end; <strong>TLS/SSL</strong> = encrypt in transit.',
  '<strong>Outbox</strong> = queued to send; <strong>Drafts</strong> = saved unsent; <strong>Sent</strong> = delivered to server.',
  '<strong>Forward</strong> = share received email with a new person while keeping the original.',
  '<strong>Bcc</strong> hides recipients from everyone else; <em>Reply All</em> ignores Bcc.',
  '<strong>Browser</strong> (Chrome, Edge, Firefox, Safari) vs <strong>Search Engine</strong> (Google, Bing, DuckDuckGo).',
  '<strong>ISP</strong> connects subscribers via modem to the Internet; <strong>WebRTC</strong> enables browser-only voice/video calls.',
])}
{{CTA}}`
