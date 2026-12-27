import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Computer Knowledge cheatsheet covering database abbreviations, SQL sublanguages, keys, ACID properties, normalization, and OS file-locating features.',
  refs: ['NCERT Class 12 Computer Science (Database Concepts)', 'Korth & Silberschatz DBMS Basics', 'SSC CGL Tier-II PYQs 2017–2026'],
  scope: 'Database Concepts, DBMS/RDBMS, SQL (DDL/DML/DCL/TCL/DQL), Keys, ACID, ER Model, Normalization, File Management',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1 tagged PYQ in database-concepts (SSC CGL 2025 Tier-II)'],
  ['Focus', 'Full forms of DBMS/SQL/ACID/ER acronyms, SQL command categories & OS file search'],
  ['Traps', 'Confusing DDL vs DML vs DCL vs TCL, Primary vs Candidate vs Foreign key, and DELETE vs TRUNCATE vs DROP'],
])}

${MAP('Database Ecosystem Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="dbm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">DBMS / RDBMS Core</text>

  <line x1="270" y1="46" x2="95" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#dbm-arr)"/>
  <line x1="315" y1="46" x2="255" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#dbm-arr)"/>
  <line x1="365" y1="46" x2="425" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#dbm-arr)"/>
  <line x1="410" y1="46" x2="585" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#dbm-arr)"/>

  <rect x="16" y="82" width="158" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="95" y="103" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">SQL Languages</text>
  <text x="95" y="121" text-anchor="middle" fill="#334155" font-size="10">DDL · DML · DCL</text>
  <text x="95" y="133" text-anchor="middle" fill="#334155" font-size="10">TCL · DQL</text>

  <rect x="184" y="82" width="142" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="255" y="103" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Keys &amp; Integrity</text>
  <text x="255" y="121" text-anchor="middle" fill="#334155" font-size="10">PK · FK · CK · SK</text>
  <text x="255" y="133" text-anchor="middle" fill="#334155" font-size="10">AK · Composite</text>

  <rect x="336" y="82" width="178" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="425" y="103" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Design &amp; Transactions</text>
  <text x="425" y="121" text-anchor="middle" fill="#334155" font-size="10">ER · 1NF/2NF/3NF/BCNF</text>
  <text x="425" y="133" text-anchor="middle" fill="#334155" font-size="10">ACID · OLTP · OLAP</text>

  <rect x="524" y="82" width="140" height="58" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="594" y="103" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Storage &amp; Files</text>
  <text x="594" y="121" text-anchor="middle" fill="#334155" font-size="10">FAT · NTFS · B-Tree</text>
  <text x="594" y="133" text-anchor="middle" fill="#334155" font-size="10">NoSQL · CSV · JSON</text>
</svg>`, 'Core SSC database syllabus grouped into four high-yield acronym clusters.')}

<h3 data-sec="Core Database & DBMS Abbreviations">1. Core Database &amp; DBMS Abbreviations</h3>
${C('SSC Computer Knowledge questions frequently test exact full forms and one-line roles of database systems. Memorize these core acronyms verbatim.')}
${T(
  ['Abbreviation', 'Full Form', 'One-line SSC Meaning'],
  [
    ['<b>DBMS</b>', 'Database Management System', 'Software to create, store, modify &amp; retrieve data (e.g., MySQL, Oracle)'],
    ['<b>RDBMS</b>', 'Relational Database Management System', 'Stores data in tables (relations) linked by keys (E.F. Codd model)'],
    ['<b>OODBMS</b>', 'Object-Oriented DBMS', 'Stores data as objects (supports inheritance, encapsulation)'],
    ['<b>ORDBMS</b>', 'Object-Relational DBMS', 'Hybrid of RDBMS + object features (e.g., PostgreSQL)'],
    ['<b>NoSQL</b>', 'Not Only SQL', 'Non-relational DB for unstructured/big data (e.g., MongoDB, Redis)'],
    ['<b>DB</b>', 'Database', 'Organized collection of logically related data'],
    ['<b>DBA</b>', 'Database Administrator', 'Person managing security, backup, recovery &amp; tuning'],
    ['<b>ER / ERD</b>', 'Entity-Relationship (Diagram)', 'Visual blueprint of entities, attributes &amp; relationships'],
    ['<b>ODBC</b>', 'Open Database Connectivity', 'Standard API for connecting apps to any DBMS'],
    ['<b>JDBC</b>', 'Java Database Connectivity', 'Java API for executing SQL statements against a DB'],
    ['<b>API</b>', 'Application Programming Interface', 'Interface allowing software components to talk to a DB'],
    ['<b>OLTP</b>', 'Online Transaction Processing', 'Fast, daily read/write transactions (banking, e-commerce)'],
    ['<b>OLAP</b>', 'Online Analytical Processing', 'Complex read-heavy analytics &amp; reporting on historical data'],
    ['<b>ETL</b>', 'Extract, Transform, Load', 'Pipeline moving data from sources into a Data Warehouse (DW)'],
  ]
)}
${key('In an <b>RDBMS</b>, remember the 3 synonyms: <b>Table = Relation</b>, <b>Row = Tuple = Record</b>, <b>Column = Attribute = Field</b>. Degree = number of columns; Cardinality = number of rows.')}

<h3 data-sec="SQL Sublanguages (DDL, DML, DCL, TCL, DQL)">2. SQL Sublanguages (DDL, DML, DCL, TCL, DQL)</h3>
${C('<b>SQL</b> stands for <b>Structured Query Language</b> (earlier SEQUEL). SSC repeatedly asks which command belongs to which sublanguage and which one can be rolled back.')}
${T(
  ['Sublanguage', 'Full Form', 'Key Commands', 'Operates On'],
  [
    ['<b>DDL</b>', 'Data Definition Language', 'CREATE, ALTER, DROP, TRUNCATE, RENAME', 'Schema / table structure (auto-commit)'],
    ['<b>DML</b>', 'Data Manipulation Language', 'INSERT, UPDATE, DELETE', 'Rows / records inside tables'],
    ['<b>DQL</b>', 'Data Query Language', 'SELECT', 'Fetches data (sometimes grouped under DML)'],
    ['<b>DCL</b>', 'Data Control Language', 'GRANT, REVOKE', 'User permissions &amp; access rights'],
    ['<b>TCL</b>', 'Transaction Control Language', 'COMMIT, ROLLBACK, SAVEPOINT', 'Saves or undoes DML transactions'],
  ]
)}
${VS(
  'DELETE vs TRUNCATE vs DROP',
  '<b>DELETE (DML):</b> Removes selected rows using WHERE; slower; can be rolled back.<br><b>TRUNCATE (DDL):</b> Removes <i>all</i> rows; keeps structure; resets identity; cannot use WHERE.',
  '<b>DROP (DDL):</b> Deletes the entire table <i>and</i> its structure/schema permanently from the database.'
)}
${trap('<b>TRUNCATE</b> is a <b>DDL</b> command (not DML!), even though it removes rows. <b>ALTER</b> modifies table structure, whereas <b>UPDATE</b> modifies row data.')}

<h3 data-sec="Keys, Integrity & Normalization">3. Keys, Integrity &amp; Normalization</h3>
${C('Keys uniquely identify records and link tables across a relational database. Normalization eliminates redundancy and update anomalies.')}
${bento(
  span(6, DEF('Key Types in RDBMS', '<b>PK (Primary Key):</b> Unique + NOT NULL; only 1 per table.<br><b>CK (Candidate Key):</b> Minimal set of columns uniquely identifying a row.<br><b>AK (Alternate Key):</b> Candidate keys not chosen as PK.<br><b>FK (Foreign Key):</b> References PK of another table; allows NULL &amp; duplicates.<br><b>SK (Super Key):</b> Any superset of a candidate key.')),
  span(6, DEF('Normal Forms (NF)', '<b>1NF:</b> Atomic (indivisible) values; no repeating groups.<br><b>2NF:</b> In 1NF + no partial dependency (non-key depends on full PK).<br><b>3NF:</b> In 2NF + no transitive dependency (A→B→C).<br><b>BCNF (Boyce-Codd NF):</b> Stricter 3NF; every determinant is a candidate key.'))
)}

${MAP('3-Schema DBMS Architecture (ANSI-SPARC)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="dbm-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="20" y="24" width="180" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="110" y="50" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">External Level</text>
  <text x="110" y="68" text-anchor="middle" fill="#334155" font-size="10">User Views (Sub-schemas)</text>
  <text x="110" y="82" text-anchor="middle" fill="#475569" font-size="9">Logical Data Independence</text>

  <line x1="202" y1="58" x2="246" y2="58" stroke="#64748b" stroke-width="1.6" marker-end="url(#dbm-a2)" marker-start="url(#dbm-a2)"/>

  <rect x="250" y="24" width="180" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="340" y="50" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="700">Conceptual Level</text>
  <text x="340" y="68" text-anchor="middle" fill="#334155" font-size="10">Logical Schema &amp; Relations</text>
  <text x="340" y="82" text-anchor="middle" fill="#475569" font-size="9">Tables, Keys, Constraints</text>

  <line x1="432" y1="58" x2="476" y2="58" stroke="#64748b" stroke-width="1.6" marker-end="url(#dbm-a2)" marker-start="url(#dbm-a2)"/>

  <rect x="480" y="24" width="180" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="570" y="50" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">Internal Level</text>
  <text x="570" y="68" text-anchor="middle" fill="#334155" font-size="10">Physical Storage &amp; Indexing</text>
  <text x="570" y="82" text-anchor="middle" fill="#475569" font-size="9">Physical Data Independence</text>
</svg>`, 'Three-level abstraction separates what users see from how bytes are stored on disk.')}

<h3 data-sec="ACID Properties & Transaction Terms">4. ACID Properties &amp; Transaction Terms</h3>
${C('Every reliable RDBMS guarantees <b>ACID</b> properties for transactions (a single logical unit of work, e.g., bank transfer).')}
${MAP('ACID Transaction Cycle', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="16" y="14" width="150" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="91" y="38" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="700">A — Atomicity</text>
  <text x="91" y="56" text-anchor="middle" fill="#334155" font-size="10">All or nothing</text>
  <text x="91" y="70" text-anchor="middle" fill="#475569" font-size="9">No partial updates</text>

  <rect x="182" y="14" width="150" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="257" y="38" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">C — Consistency</text>
  <text x="257" y="56" text-anchor="middle" fill="#334155" font-size="10">Valid state to valid</text>
  <text x="257" y="70" text-anchor="middle" fill="#475569" font-size="9">Rules preserved</text>

  <rect x="348" y="14" width="150" height="68" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="423" y="38" text-anchor="middle" fill="#854d0e" font-size="13" font-weight="700">I — Isolation</text>
  <text x="423" y="56" text-anchor="middle" fill="#334155" font-size="10">Independent execution</text>
  <text x="423" y="70" text-anchor="middle" fill="#475569" font-size="9">No dirty reads</text>

  <rect x="514" y="14" width="150" height="68" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="589" y="38" text-anchor="middle" fill="#9d174d" font-size="13" font-weight="700">D — Durability</text>
  <text x="589" y="56" text-anchor="middle" fill="#334155" font-size="10">Committed = permanent</text>
  <text x="589" y="70" text-anchor="middle" fill="#475569" font-size="9">Survives crash</text>
</svg>`, 'ACID acronym summary for rapid recall.')}
${bento(
  span(6, F('BASE (NoSQL Alternative)', '\\text{Basically Available, Soft state, Eventual consistency}', 'Opposite tradeoff to strict ACID in distributed systems')),
  span(6, F('CRUD Operations', '\\text{Create, Read, Update, Delete}', 'Maps to SQL: INSERT, SELECT, UPDATE, DELETE'))
)}

<h3 data-sec="File Systems, Formats & OS File Locating">5. File Systems, Formats &amp; OS File Locating</h3>
${C('SSC CGL Tier-II also tags <b>Windows File Explorer / file-locating features</b> under database concepts because organizing files is the precursor to DBMS.')}
${T(
  ['Feature / Term', 'Full Form / Purpose', 'Quick Identifier'],
  [
    ['<b>Search Bar</b>', 'Finds files/folders by name, content, or metadata', 'Keyword lookup (top-right box in File Explorer)'],
    ['<b>Quick Access</b>', 'Displays frequently used folders &amp; recently accessed files', 'Pinned shortcuts &amp; recent history'],
    ['<b>Group By / Sort By</b>', 'Organizes files by date modified, type, size, or name', 'View tab arrangement options'],
    ['<b>FAT / NTFS</b>', 'File Allocation Table / New Technology File System', 'Windows disk file systems (NTFS supports security/large files)'],
    ['<b>CSV / TSV</b>', 'Comma / Tab Separated Values', 'Plain-text tabular data exchange formats'],
    ['<b>JSON / XML</b>', 'JavaScript Object Notation / Extensible Markup Language', 'Hierarchical data-interchange formats for web/APIs'],
    ['<b>GUID / UUID</b>', 'Globally / Universally Unique Identifier', '128-bit unique ID used as distributed primary keys'],
    ['<b>CRUD / ORM</b>', 'Create-Read-Update-Delete / Object-Relational Mapping', 'Core data ops &amp; code-to-table bridge'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. File Locating Features (SSC CGL Tier-II 2025 Pattern)', 'Match Column A with Column B:<br>1. Search Bar &nbsp;&nbsp; 2. Quick Access &nbsp;&nbsp; 3. Group By<br>a) Displays files and folders recently accessed &nbsp; b) Organizes files by attribute like Type/Date &nbsp; c) Locates files by typing keywords/names', '<b>1→c, 2→a, 3→b.</b> Search Bar does keyword/filter lookup; Quick Access lists recent/pinned items; Group By arranges items into attribute buckets.')}
${ex('2. SQL Sublanguage Classification', 'Which of the following is NOT a DDL command?<br>(A) CREATE &nbsp; (B) ALTER &nbsp; (C) UPDATE &nbsp; (D) TRUNCATE', '<b>(C) UPDATE.</b> UPDATE modifies row data and belongs to <b>DML</b>. CREATE, ALTER, DROP, and TRUNCATE are DDL commands.')}
${ex('3. ACID Property Identification', 'A power failure occurs right after a bank transfer is committed, yet the updated balance remains intact. Which ACID property is shown?', '<b>Durability.</b> Once committed, changes survive system crashes or power loss because they are written to non-volatile storage/logs.')}
${ex('4. Key Counting / Identification', 'In a student table with columns (RollNo, Email, Name, Dept), both RollNo and Email uniquely identify each row. If RollNo is chosen as Primary Key, what is Email?', '<b>Alternate Key (AK).</b> Both RollNo and Email are Candidate Keys; the unchosen candidate key becomes an Alternate Key.')}
${ex('5. Abbreviation Full Form', 'In DBMS terminology, what does <b>OLAP</b> stand for?', '<b>Online Analytical Processing.</b> Contrast with <b>OLTP</b> (Online Transaction Processing) for day-to-day transactional workloads.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid-fire revision check', [
  'DBMS, RDBMS, NoSQL, DBA, ER/ERD, ODBC, JDBC, OLTP, OLAP, ETL full forms locked.',
  'SQL: DDL (CREATE/ALTER/DROP/TRUNCATE/RENAME), DML (INSERT/UPDATE/DELETE), DQL (SELECT), DCL (GRANT/REVOKE), TCL (COMMIT/ROLLBACK/SAVEPOINT).',
  'TRUNCATE is DDL (all rows, no WHERE); DELETE is DML (supports WHERE, rollbackable); DROP deletes schema.',
  'Primary Key = Unique + NOT NULL; Foreign Key links to PK of another table; Alternate Key = unchosen Candidate Key.',
  'ACID = Atomicity, Consistency, Isolation, Durability; NoSQL = BASE.',
  'Normalization: 1NF (atomic) → 2NF (no partial dep.) → 3NF (no transitive dep.) → BCNF (every determinant is CK).',
  'File Explorer: Quick Access = recent/frequent files; Search Bar = keyword search; FAT/NTFS = Windows file systems.',
])}
{{CTA}}`
