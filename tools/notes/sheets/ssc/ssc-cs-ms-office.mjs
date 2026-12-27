import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Tier-2 revision for MS Office: Word formatting, Styles & Section Breaks, Excel formulas & filtering, PowerPoint Slide Master & views, plus universal keyboard shortcuts.',
  refs: ['Microsoft Office 365 / 2010–2021 Official Help', 'SSC CGL Tier-2 Computer Knowledge PYQs 2017–2026'],
  scope: 'MS Word, MS Excel, MS PowerPoint, Keyboard Shortcuts, File Extensions',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '41 MCQs (40 tagged ms-word, 1 keyboard-shortcuts) — covers Word, Excel, PowerPoint'],
  ['High-Yield Focus', 'Styles & Section Breaks, Excel COUNT/COUNTIF & Filter, Alt+Enter, PowerPoint Layouts'],
  ['Common Traps', 'COUNT vs COUNTA, Transition vs Animation, Page Break vs Section Break, Save vs Save As'],
])}
${MAP('MS Office Suite Concept Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="mso-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="10" width="160" height="34" rx="6" fill="#1e293b"/>
  <text x="340" y="32" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">MS Office Suite</text>

  <line x1="290" y1="44" x2="105" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mso-arr)"/>
  <line x1="340" y1="44" x2="340" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mso-arr)"/>
  <line x1="390" y1="44" x2="575" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mso-arr)"/>

  <rect x="18" y="78" width="174" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="105" y="98" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">MS Word (.docx)</text>
  <text x="105" y="114" text-anchor="middle" fill="#334155" font-size="10">Styles, Breaks, Alignment</text>
  <text x="105" y="128" text-anchor="middle" fill="#334155" font-size="10">Mail Merge, Track Changes</text>

  <rect x="253" y="78" width="174" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="340" y="98" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">MS Excel (.xlsx)</text>
  <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="10">Functions, References</text>
  <text x="340" y="128" text-anchor="middle" fill="#334155" font-size="10">Filter, Sort, Charts, Macros</text>

  <rect x="488" y="78" width="174" height="58" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="575" y="98" text-anchor="middle" fill="#c2410c" font-size="12" font-weight="700">MS PowerPoint (.pptx)</text>
  <text x="575" y="114" text-anchor="middle" fill="#334155" font-size="10">Slide Master, Views</text>
  <text x="575" y="128" text-anchor="middle" fill="#334155" font-size="10">Transitions vs Animations</text>
</svg>`, 'Three core applications tested under SSC CGL Computer Knowledge, sharing common Ribbon UI and Ctrl shortcuts.')}

<h3 data-sec="MS Word: Interface & Formatting">1. MS Word: Interface & Formatting</h3>
${C('MS Word is a word-processing application built around the <strong>Ribbon</strong> (tabs → groups → commands). Most SSC Tier-2 scenario questions ask <em>which tab/group</em> holds a command, how <strong>alignment</strong> works, or why a change propagates across headings.')}
${T(
  ['Ribbon Tab', 'High-Yield Groups & Commands', 'Exam Trigger'],
  [
    ['<strong>Home</strong>', 'Clipboard (Format Painter), Font (B/I/U, Sub/Superscript), Paragraph (Alignment, Bullets, Line Spacing), Styles', 'Default tab; alignment &amp; Styles'],
    ['<strong>Insert</strong>', 'Pages (Cover, Blank, Page Break), Tables, Illustrations (Shapes, SmartArt), Header &amp; Footer, Page Number, Links, Text Box', 'Adding breaks, tables, page numbers'],
    ['<strong>Layout / Page Layout</strong>', 'Margins, Orientation (Portrait/Landscape), Size (A4/Letter), Columns, <strong>Breaks (Page &amp; Section)</strong>, Hyphenation', 'Section Break, orientation change'],
    ['<strong>References</strong>', 'Table of Contents, Footnotes &amp; Endnotes, Citations, Captions', 'Auto-TOC uses Heading Styles'],
    ['<strong>Mailings</strong>', 'Start Mail Merge, Select Recipients, Insert Merge Field, Finish &amp; Merge', 'Bulk letters/labels from one template'],
    ['<strong>Review</strong>', 'Spelling &amp; Grammar (F7), Thesaurus (Shift+F7), Word Count, Track Changes, Comments', 'Proofing &amp; collaborative editing'],
    ['<strong>View</strong>', 'Print Layout, Web Layout, Outline, Draft, Read Mode, Ruler, Gridlines, Split, Macro', 'Switching document display modes'],
  ]
)}
${bento(
  span(6, F('Text Alignment Shortcuts', 'Ctrl+L (Left) | Ctrl+E (Center) | Ctrl+R (Right) | Ctrl+J (Justify)', 'Note: Ctrl+C is Copy, NOT Center — Center uses Ctrl+E.')),
  span(6, F('Case &amp; Spacing', 'Shift+F3 (Toggle Case) | Ctrl+1 (Single) | Ctrl+2 (Double) | Ctrl+5 (1.5)', 'Change Case cycles: UPPER → lower → Title/Capitalize Each Word.'))
)}
${DEF('Styles & "Automatically Update" Trap', 'A <strong>Style</strong> (e.g., Heading 1) bundles font, size, color, and spacing. If <em>"Automatically update"</em> is enabled in Modify Style, editing one heading updates <strong>every</strong> paragraph sharing that style. To change only one heading, either apply direct formatting after turning off "Automatically update" or create/apply a separate custom style.')}
${key('<strong>Format Painter</strong> (Home → Clipboard): Single-click copies formatting once; <strong>double-click</strong> locks it to apply formatting repeatedly until you press <code>Esc</code>. Shortcut: <code>Ctrl+Shift+C</code> (copy format) and <code>Ctrl+Shift+V</code> (paste format).')}

<h3 data-sec="MS Word: Breaks, Mail Merge & Review">2. MS Word: Breaks, Mail Merge & Review</h3>
${C('Long-document formatting in SSC CGL focuses heavily on the difference between a <strong>Page Break</strong> and a <strong>Section Break</strong>, plus <strong>Header/Footer</strong> independence.')}
${VS(
  'Page Break (Ctrl+Enter)',
  [
    'Only pushes the cursor to the <strong>top of the next page</strong>.',
    'Document remains a <strong>single section</strong>.',
    'Cannot independently change Margins, Orientation, Columns, or Headers/Footers.',
  ],
  'Section Break (Next Page)',
  [
    'Divides the document into <strong>independent sections</strong>.',
    'Allows unique <strong>Margins, Orientation, Columns, Paper Size</strong> per section.',
    'Allows unique <strong>Headers/Footers &amp; Page Numbering</strong> (once <em>Link to Previous</em> is turned off).',
  ]
)}
${MAP('Section Break Architecture', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="20" y="18" width="275" height="84" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="157" y="38" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">Section 1 (Portrait)</text>
  <text x="157" y="58" text-anchor="middle" fill="#334155" font-size="10">Header: Roman numerals (i, ii, iii)</text>
  <text x="157" y="75" text-anchor="middle" fill="#334155" font-size="10">Margins: 1 in | Columns: 1</text>
  <text x="157" y="92" text-anchor="middle" fill="#64748b" font-size="9">No effect from Section 2 edits</text>

  <line x1="340" y1="8" x2="340" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <rect x="303" y="48" width="74" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="340" y="63" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="700">SECTION BREAK</text>

  <rect x="385" y="18" width="275" height="84" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="522" y="38" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">Section 2 (Landscape)</text>
  <text x="522" y="58" text-anchor="middle" fill="#334155" font-size="10">Header: Arabic (1, 2, 3) - Unlinked</text>
  <text x="522" y="75" text-anchor="middle" fill="#334155" font-size="10">Margins: 0.5 in | Columns: 2</text>
  <text x="522" y="92" text-anchor="middle" fill="#64748b" font-size="9">Independent page setup &amp; numbering</text>
</svg>`, 'Turning off "Link to Previous" after a Section Break (Next Page) decouples headers, footers, and page numbering.')}
${trap('<strong>Footnote vs Endnote:</strong> A <strong>Footnote</strong> appears at the <em>bottom of the same page</em>. An <strong>Endnote</strong> appears at the <em>end of the document</em> (or section). Default numbering: Footnotes = 1, 2, 3; Endnotes = i, ii, iii.')}
${STEPS('Mail Merge Workflow (4 Steps)', [
  'Create/open the <strong>Main Document</strong> (letter, envelope, label, or email template).',
  'Select or create the <strong>Data Source / Recipients List</strong> (Excel sheet, CSV, or Word table).',
  'Insert <strong>Merge Fields</strong> (e.g., Name, Address) into the main document.',
  '<strong>Preview Results</strong> and click <strong>Finish &amp; Merge</strong> to generate individual outputs.',
])}

<h3 data-sec="MS Excel: Grid, References & Editing">3. MS Excel: Grid, References & Editing</h3>
${C('An Excel <strong>Workbook</strong> contains one or more <strong>Worksheets</strong>. Each cell is identified by <code>ColumnLetter + RowNumber</code> (e.g., <code>C5</code>). Every formula or function MUST begin with an equals sign (<code>=</code>).')}
${bento(
  span(4, F('Workbook Grid (2007+)', '1,048,576 rows × 16,384 cols', 'Columns: A to XFD. Default sheet count: 1 (2013+) or 3 (2007/2010).')),
  span(4, F('Multi-line Cell Break', 'Alt + Enter', 'Inserts a manual line break inside a single cell while in Edit Mode (F2).')),
  span(4, F('Insert New Row Behavior', 'Existing rows shift DOWN', 'Row numbers adjust automatically; formulas referencing shifted cells update relative refs.'))
)}
${T(
  ['Reference Type', 'Syntax', 'When Copied Down / Right', 'Use Case'],
  [
    ['<strong>Relative</strong>', '<code>A1</code>', 'Both column &amp; row change', 'Row-by-row totals (default)'],
    ['<strong>Absolute</strong>', '<code>&#36;A&#36;1</code>', 'Neither column nor row changes', 'Fixed tax rate / discount cell'],
    ['<strong>Mixed (Col locked)</strong>', '<code>&#36;A1</code>', 'Row changes; column stays A', 'Multiply table column header'],
    ['<strong>Mixed (Row locked)</strong>', '<code>A&#36;1</code>', 'Column changes; row stays 1', 'Multiply table row header'],
  ]
)}
${key('Press <strong><code>F4</code></strong> while editing a cell reference to cycle through: <code>A1</code> → <code>&#36;A&#36;1</code> → <code>A&#36;1</code> → <code>&#36;A1</code>.')}
${MAP('Excel Reference & Cell Behavior', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="20" y="16" width="145" height="88" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <rect x="20" y="16" width="145" height="24" rx="6" fill="#334155"/>
  <text x="92" y="32" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Relative (A1)</text>
  <text x="92" y="58" text-anchor="middle" fill="#0f172a" font-size="11">Copy down -> A2</text>
  <text x="92" y="78" text-anchor="middle" fill="#0f172a" font-size="11">Copy right -> B1</text>
  <text x="92" y="96" text-anchor="middle" fill="#64748b" font-size="9">Both axes shift</text>

  <rect x="185" y="16" width="145" height="88" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="185" y="16" width="145" height="24" rx="6" fill="#2563eb"/>
  <text x="257" y="32" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Absolute (&#36;A&#36;1)</text>
  <text x="257" y="58" text-anchor="middle" fill="#0f172a" font-size="11">Copy down -> &#36;A&#36;1</text>
  <text x="257" y="78" text-anchor="middle" fill="#0f172a" font-size="11">Copy right -> &#36;A&#36;1</text>
  <text x="257" y="96" text-anchor="middle" fill="#1e40af" font-size="9">Locked with &#36;</text>

  <rect x="350" y="16" width="145" height="88" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="350" y="16" width="145" height="24" rx="6" fill="#16a34a"/>
  <text x="422" y="32" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Mixed (&#36;A1)</text>
  <text x="422" y="58" text-anchor="middle" fill="#0f172a" font-size="11">Copy down -> &#36;A2</text>
  <text x="422" y="78" text-anchor="middle" fill="#0f172a" font-size="11">Copy right -> &#36;A1</text>
  <text x="422" y="96" text-anchor="middle" fill="#166534" font-size="9">Column A locked</text>

  <rect x="515" y="16" width="145" height="88" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <rect x="515" y="16" width="145" height="24" rx="6" fill="#ea580c"/>
  <text x="587" y="32" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Mixed (A&#36;1)</text>
  <text x="587" y="58" text-anchor="middle" fill="#0f172a" font-size="11">Copy down -> A&#36;1</text>
  <text x="587" y="78" text-anchor="middle" fill="#0f172a" font-size="11">Copy right -> B&#36;1</text>
  <text x="587" y="96" text-anchor="middle" fill="#9a3412" font-size="9">Row 1 locked</text>
</svg>`, 'Pressing F4 cycles through all four reference locking modes in MS Excel.')}

<h3 data-sec="MS Excel: Essential Functions & Data Tools">4. MS Excel: Essential Functions & Data Tools</h3>
${C('SSC CGL asks direct function-purpose questions—especially distinguishing <strong>COUNT</strong>, <strong>COUNTA</strong>, <strong>COUNTBLANK</strong>, and <strong>COUNTIF</strong>—plus <strong>Filter vs Sort</strong>.')}
${T(
  ['Function / Tool', 'Syntax', 'What It Does / SSC Trap'],
  [
    ['<code>COUNT()</code>', '<code>=COUNT(A1:A10)</code>', 'Counts ONLY cells containing <strong>numeric values</strong> (ignores text &amp; blanks).'],
    ['<code>COUNTA()</code>', '<code>=COUNTA(A1:A10)</code>', 'Counts ALL <strong>non-empty</strong> cells (numbers, text, errors, logical values).'],
    ['<code>COUNTBLANK()</code>', '<code>=COUNTBLANK(A1:A10)</code>', 'Counts ONLY <strong>empty</strong> cells in the range.'],
    ['<code>COUNTIF()</code>', '<code>=COUNTIF(range, criteria)</code>', 'Counts cells that meet a <strong>specific condition</strong> (e.g., <code>"&gt;75"</code>).'],
    ['<code>SUM()</code> / <code>AVERAGE()</code>', '<code>=SUM(A1:A5)</code>', 'Adds / averages numeric values; <code>AVERAGE</code> ignores text and blank cells.'],
    ['<code>IF()</code>', '<code>=IF(cond, true_val, false_val)</code>', 'Logical test returning one value if TRUE and another if FALSE.'],
    ['<code>VLOOKUP()</code>', '<code>=VLOOKUP(val, tbl, col, FALSE)</code>', 'Vertical lookup in leftmost column; <code>FALSE</code> = exact match.'],
    ['<code>CONCAT()</code> / <code>&amp;</code>', '<code>=A1&amp;" "&amp;B1</code>', 'Joins text strings from multiple cells into one.'],
    ['<strong>Filter</strong> (Data tab)', '<code>Ctrl+Shift+L</code>', 'Temporarily <strong>hides rows</strong> that do not match criteria without deleting data.'],
    ['<strong>Freeze Panes</strong>', 'View → Freeze Panes', 'Locks header rows/columns visible while scrolling.'],
  ]
)}
${trap('<strong>Excel Error Codes:</strong> <code>#DIV/0!</code> (division by zero), <code>#NAME?</code> (misspelled function name), <code>#VALUE!</code> (wrong data type, e.g., adding text), <code>#REF!</code> (deleted cell reference), <code>#N/A</code> (lookup value not found), <code>####</code> (column too narrow to display number/date).')}

<h3 data-sec="MS PowerPoint: Slides, Views & Animation">5. MS PowerPoint: Slides, Views & Animation</h3>
${C('PowerPoint questions test creating a blank presentation, maintaining consistent layouts with <strong>Slide Master</strong>, placing text safely inside <strong>placeholders</strong>, and distinguishing <strong>Transitions</strong> from <strong>Animations</strong>.')}
${STEPS('Creating a Blank Presentation', [
  'Open MS PowerPoint (or click <strong>File → New</strong>).',
  'Select <strong>Blank Presentation</strong> (or press <code>Ctrl+N</code>).',
  'Use <strong>Home → New Slide</strong> (<code>Ctrl+M</code>) to add slides with structured layouts (Title, Title &amp; Content, Two Content).',
])}
${VS(
  'Transitions',
  [
    'Applied to an <strong>entire slide</strong>.',
    'Controls how one slide moves to the next (e.g., Fade, Push, Wipe).',
    'Found under the <strong>Transitions</strong> tab.',
  ],
  'Animations',
  [
    'Applied to <strong>individual objects</strong> on a slide (text, image, shape).',
    'Four types: Entrance, Emphasis, Exit, Motion Paths.',
    'Found under the <strong>Animations</strong> tab.',
  ]
)}
${MAP('PowerPoint Slide Layout & Views', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="20" y="14" width="195" height="92" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="117" y="34" text-anchor="middle" fill="#c2410c" font-size="12" font-weight="700">Slide Master (View tab)</text>
  <rect x="36" y="44" width="163" height="18" rx="3" fill="#ffedd5" stroke="#fb923c"/>
  <text x="117" y="57" text-anchor="middle" fill="#9a3412" font-size="9">Global Title Font &amp; Logo</text>
  <rect x="36" y="68" width="163" height="28" rx="3" fill="#ffffff" stroke="#fb923c"/>
  <text x="117" y="85" text-anchor="middle" fill="#9a3412" font-size="9">Updates ALL linked slides</text>

  <rect x="242" y="14" width="195" height="92" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="339" y="34" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">Presentation Views</text>
  <text x="339" y="55" text-anchor="middle" fill="#334155" font-size="10">Normal: Default editing view</text>
  <text x="339" y="72" text-anchor="middle" fill="#334155" font-size="10">Slide Sorter: Reorder thumbnails</text>
  <text x="339" y="89" text-anchor="middle" fill="#334155" font-size="10">Notes Page: Speaker notes</text>

  <rect x="464" y="14" width="196" height="92" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="562" y="34" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">Slide Show Controls</text>
  <text x="562" y="55" text-anchor="middle" fill="#334155" font-size="10">F5: Start from Slide 1</text>
  <text x="562" y="72" text-anchor="middle" fill="#334155" font-size="10">Shift+F5: Start from current</text>
  <text x="562" y="89" text-anchor="middle" fill="#334155" font-size="10">Esc: Exit Slide Show</text>
</svg>`, 'Using fixed slide layout placeholders prevents text boxes from shifting unpredictably when content is edited.')}
${trap('<strong>Design Mistake (PYQ):</strong> Manually drawing floating text boxes instead of using built-in <strong>Slide Layout placeholders</strong> (or locking/grouping objects) causes text boxes to move out of place when content is edited.')}

<h3 data-sec="Universal Shortcuts & File Extensions">6. Universal Shortcuts & File Extensions</h3>
${T(
  ['Shortcut', 'MS Word', 'MS Excel', 'MS PowerPoint'],
  [
    ['<code>Ctrl + N</code>', 'New blank document', 'New workbook', 'New presentation'],
    ['<code>Ctrl + M</code>', 'Increase indent', '—', '<strong>New slide</strong>'],
    ['<code>Ctrl + K</code>', 'Insert Hyperlink', 'Insert Hyperlink', 'Insert Hyperlink'],
    ['<code>Ctrl + H</code>', 'Find &amp; Replace', 'Find &amp; Replace', 'Find &amp; Replace'],
    ['<code>Ctrl + Z</code> / <code>Y</code>', 'Undo / Redo', 'Undo / Redo', 'Undo / Redo'],
    ['<code>F2</code>', 'Move text/graphic', '<strong>Edit active cell</strong>', 'Edit selected text'],
    ['<code>F5</code>', 'Go To dialog', 'Go To dialog', '<strong>Start Slide Show (Slide 1)</strong>'],
    ['<code>F7</code>', 'Spell Check', 'Spell Check', 'Spell Check'],
    ['<code>F12</code>', 'Save As dialog', 'Save As dialog', 'Save As dialog'],
    ['<code>Alt + Enter</code>', 'Repeat last action', '<strong>Line break in cell</strong>', 'Properties'],
  ]
)}
${T(
  ['Application', '2003 &amp; Earlier (Binary)', '2007+ Default (XML)', 'Macro-Enabled', 'Template'],
  [
    ['<strong>MS Word</strong>', '<code>.doc</code>', '<code>.docx</code>', '<code>.docm</code>', '<code>.dotx</code>'],
    ['<strong>MS Excel</strong>', '<code>.xls</code>', '<code>.xlsx</code>', '<code>.xlsm</code>', '<code>.xltx</code>'],
    ['<strong>MS PowerPoint</strong>', '<code>.ppt</code>', '<code>.pptx</code>', '<code>.pptm</code>', '<code>.potx</code>'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Word Styles — Changing Only One Heading (SSC CGL T2 2026)',
  'You are editing a 50-page thesis. Whenever you modify one heading, all similar headings change automatically. What should you do to change only the selected heading?',
  'Turn off <strong>"Automatically update"</strong> in the Modify Style settings, or apply <strong>direct formatting / a separate custom style</strong> to just that selected heading.'
)}
${ex(
  '2. Section Break (Next Page) Attributes (SSC CGL T2 2026)',
  'When a user creates a Section Break (Next Page) in a long Word document, which attributes can be uniquely modified for the new section without affecting the previous one?',
  '<strong>Page Orientation, Margins, Paper Size, Columns, Headers/Footers, and Page Numbering</strong> (unlink "Link to Previous" for headers/footers).'
)}
${ex(
  '3. Excel Multi-Line Cell Shortcut (SSC CGL T2 2026)',
  'In Excel Edit Mode, which keyboard shortcut inserts a manual line break within a single cell?',
  '<strong><code>Alt + Enter</code></strong> (whereas <code>Enter</code> alone moves to the next cell down).'
)}
${ex(
  '4. Excel Conditional Counting & Filtering (SSC CGL T2 2026)',
  'A teacher wants to (a) view only students scoring above 75 without deleting records, and (b) count cells in a range meeting a specific condition. Which tools should be used?',
  '(a) <strong>Filter</strong> (Data → Filter, or <code>Ctrl+Shift+L</code>) hides non-matching rows safely. (b) <strong><code>COUNTIF(range, "&gt;75")</code></strong> counts cells satisfying the condition.'
)}
${ex(
  '5. Excel COUNT() vs COUNTA() (SSC CGL T2 2025)',
  'In MS Excel, if A1:A5 contains <code>10, "Pass", 20, "", 30</code>, what do <code>=COUNT(A1:A5)</code> and <code>=COUNTA(A1:A5)</code> return?',
  '<code>COUNT()</code> counts only numeric entries → <strong>3</strong> (10, 20, 30). <code>COUNTA()</code> counts all non-empty entries (including text) → <strong>4</strong> (if "" is treated as empty; text string "Pass" is counted).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Recall Facts Before Entering the Exam Hall', [
  '<strong>Alignment shortcuts:</strong> Left <code>Ctrl+L</code>, Center <code>Ctrl+E</code>, Right <code>Ctrl+R</code>, Justify <code>Ctrl+J</code>.',
  '<strong>Page Break</strong> (<code>Ctrl+Enter</code>) vs <strong>Section Break</strong> (independent orientation, margins, columns, headers/footers).',
  '<strong>Excel references:</strong> <code>F4</code> toggles <code>A1</code> → <code>&#36;A&#36;1</code> → <code>A&#36;1</code> → <code>&#36;A1</code>.',
  '<strong>Excel counting:</strong> <code>COUNT</code> (numbers only), <code>COUNTA</code> (non-empty), <code>COUNTBLANK</code> (empty), <code>COUNTIF</code> (condition).',
  '<strong>Excel line break:</strong> <code>Alt + Enter</code> inside Edit Mode (<code>F2</code>); Filter hides rows without deleting.',
  '<strong>PowerPoint:</strong> <code>Ctrl+M</code> new slide; <code>F5</code> start from Slide 1; <code>Shift+F5</code> from current slide; <strong>Transition</strong> = slide, <strong>Animation</strong> = object.',
  '<strong>File extensions:</strong> 2007+ adds <strong>x</strong> (<code>.docx</code>, <code>.xlsx</code>, <code>.pptx</code>); macro-enabled ends in <strong>m</strong>.',
])}
{{CTA}}`
