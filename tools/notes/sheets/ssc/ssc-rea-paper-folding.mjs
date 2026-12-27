import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Paper Folding & Cutting in under 15 seconds per question using mirror-line symmetry, reverse-unfold order, and instant option elimination.',
  refs: ['R.S. Aggarwal — Modern Approach to Non-Verbal Reasoning', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026 (187 questions)'],
  scope: 'Paper Folding (134 PYQs), Paper Cutting & Punching (53 PYQs), Transparent Sheet Folding, Diagonal & Multi-fold Unfolding',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '187 total · 134 Paper Folding, 53 Paper Cutting (100% MCQ)'],
  ['Core Skill', 'Treat every fold line as a plane mirror and unfold strictly in reverse order (LIFO)'],
  ['Top Traps', 'Diagonal fold inversion, asymmetric shapes not flipped, missing cuts on crease/edge'],
])}

${MAP('Paper Folding & Cutting — Visual Strategy Map', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="22" width="128" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="72" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Read Folds</text>
  <text x="72" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Count layers (2ⁿ)</text>
  <text x="72" y="81" text-anchor="middle" font-size="9.5" fill="#334155">Note fold direction</text>

  <line x1="136" y1="60" x2="170" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pf-arr)"/>

  <rect x="174" y="22" width="136" height="76" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="242" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Fix Last Step</text>
  <text x="242" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Keep final quadrant</text>
  <text x="242" y="81" text-anchor="middle" font-size="9.5" fill="#334155">Eliminate mismatches</text>

  <line x1="310" y1="60" x2="344" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pf-arr)"/>

  <rect x="348" y="22" width="144" height="76" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="420" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. Reverse Unfold</text>
  <text x="420" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Reflect across last</text>
  <text x="420" y="81" text-anchor="middle" font-size="9.5" fill="#334155">crease first (LIFO)</text>

  <line x1="492" y1="60" x2="526" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pf-arr)"/>

  <rect x="530" y="22" width="142" height="76" rx="8" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="601" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">4. Verify Details</text>
  <text x="601" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Count cuts, check</text>
  <text x="601" y="81" text-anchor="middle" font-size="9.5" fill="#334155">orientation &amp; edges</text>
</svg>`, 'Always solve the final quadrant first — in SSC MCQs, that single check eliminates 2 of 4 options immediately.')}

<h3 data-sec="1. The Golden Mirror-Line Rule (LIFO)">1. The Golden Mirror-Line Rule (LIFO)</h3>
${C('Every paper-folding or paper-cutting problem obeys one exact geometric law: <b>each crease acts as a plane mirror</b>. When you unfold a sheet, you open the folds in <b>Last-In, First-Out (LIFO)</b> order — the last fold made is always the first fold opened.')}
${bento(
  span(6, F('Vertical Fold (Left ↔ Right)', 'Mirror at x = c', 'Points flip horizontally: (x, y) → (2c − x, y). Arrows reverse L ↔ R; top & bottom stay fixed.')),
  span(6, F('Horizontal Fold (Top ↔ Bottom)', 'Mirror at y = c', 'Points flip vertically: (x, y) → (x, 2c − y). Arrows reverse Up ↔ Down; left & right stay fixed.'))
)}
${bento(
  span(6, F('Main Diagonal Fold (y = x)', 'Swap (x, y) → (y, x)', 'Horizontal lines become vertical, and vertical lines become horizontal. Distance to diagonal is preserved.')),
  span(6, F('Anti-Diagonal Fold (x + y = s)', '(x, y) → (s − y, s − x)', 'Top-left corner maps to bottom-right; a cut near the corner opens into a symmetric diamond or kite.'))
)}
${key('If a sheet is folded cleanly in half <b>n times</b> and a punch is made <i>strictly inside</i> (not touching any crease or open edge), the unfolded sheet contains <b>exactly 2<sup>n</sup> identical (mirrored) holes</b>.')}

<h3 data-sec="2. Transparent Sheet Folding">2. Transparent Sheet Folding</h3>
${C('A recurring SSC CGL Tier-1 and Tier-2 archetype gives a <b>square transparent sheet</b> with a dotted crease line and a pattern on both halves. When folded, one half overlaps the other — both patterns remain visible.')}
${VS(
  'Left Half Folded → Right',
  'Keep the right half unchanged. Reflect the left half horizontally across the dotted line and superimpose it onto the right half.',
  'Right Half Folded → Left',
  'Keep the left half unchanged. Reflect the right half horizontally across the dotted line and superimpose it onto the left half.'
)}
${MAP('Transparent Sheet Reflection Example', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Original Sheet -->
  <rect x="40" y="18" width="160" height="104" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <line x1="120" y1="12" x2="120" y2="128" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4"/>
  <!-- Left shape: L -->
  <path d="M 65 40 L 65 92 L 100 92" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Right shape: circle -->
  <circle cx="160" cy="66" r="18" fill="none" stroke="#16a34a" stroke-width="3.5"/>
  <text x="120" y="137" text-anchor="middle" font-size="10" fill="#475569">Original Sheet (dotted crease)</text>

  <!-- Arrow -->
  <text x="260" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Fold L → R</text>
  <line x1="222" y1="74" x2="298" y2="74" stroke="#334155" stroke-width="2"/>
  <polygon points="298,69 308,74 298,79" fill="#334155"/>

  <!-- Folded Result -->
  <rect x="340" y="18" width="80" height="104" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
  <!-- Right shape stays same -->
  <circle cx="380" cy="66" r="18" fill="none" stroke="#16a34a" stroke-width="3.5"/>
  <!-- Left shape reflected across x=120 onto right half -->
  <path d="M 395 40 L 395 92 L 360 92" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="380" y="137" text-anchor="middle" font-size="10" fill="#475569">Correct Result</text>

  <!-- Wrong Trap Result -->
  <rect x="520" y="18" width="80" height="104" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="560" cy="66" r="18" fill="none" stroke="#16a34a" stroke-width="3.5"/>
  <!-- Unreflected L -->
  <path d="M 545 40 L 545 92 L 580 92" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="560" y="137" text-anchor="middle" font-size="10" fill="#b91c1c">Trap: Shifted, not mirrored</text>
</svg>`, 'Notice the blue L reverses direction when reflected across the red crease line. Most wrong options simply slide the shape over without mirroring it.')}
${trap('Never confuse <b>translation</b> (sliding the left half onto the right) with <b>reflection</b> (flipping it like a page). Always check which half is folded — options sometimes show the correct overlap on the <i>wrong</i> side of the crease.')}

<h3 data-sec="3. Paper Cutting & Hole-Count Rules">3. Paper Cutting &amp; Hole-Count Rules</h3>
${C('When a folded sheet is cut or punched, the <b>shape and count of holes</b> depend on whether the cut lies strictly inside the region, touches a <b>closed crease</b>, or touches an <b>open outer edge</b>.')}
${T(
  ['Cut Location (after 2 folds → 4 layers)', 'Holes Formed', 'Resulting Unfolded Shape', 'SSC Speed Check'],
  [
    ['Strictly inside (no edge/crease)', '4 separate holes', '4 mirrored copies of the cut', 'Look for 4-way symmetry'],
    ['On a single folded crease', '2 merged holes', 'Double-sized symmetric cut on the fold', 'Half-circle → full circle'],
    ['On the central folded corner', '1 large central hole', '4× symmetric shape (square/diamond)', 'Quarter-circle → full circle at center'],
    ['On an open outer edge', 'Edge notches only', 'Indents along outer border (not inside)', 'Center stays uncut'],
    ['Punch near diagonal crease', '2 adjacent holes', 'Pair mirrored perpendicular to diagonal', 'Check diagonal distance'],
  ]
)}
${MAP('Two-Fold (Quarter) Paper Cut Progression', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Step 1: Folded quarter with punch + corner notch -->
  <rect x="28" y="18" width="96" height="96" fill="#fefce8" stroke="#1e293b" stroke-width="2"/>
  <circle cx="88" cy="48" r="9" fill="#0f172a"/>
  <path d="M 28 114 L 46 114 L 28 96 Z" fill="#0f172a"/>
  <line x1="28" y1="18" x2="28" y2="114" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
  <line x1="28" y1="114" x2="124" y2="114" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="76" y="132" text-anchor="middle" font-size="10" fill="#475569">1. Quarter folded</text>
  <text x="76" y="144" text-anchor="middle" font-size="8.5" fill="#dc2626">(red = closed creases)</text>

  <!-- Arrow 1 -->
  <line x1="142" y1="66" x2="184" y2="66" stroke="#334155" stroke-width="2"/>
  <polygon points="184,61 194,66 184,71" fill="#334155"/>
  <text x="166" y="57" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">Unfold ↑</text>

  <!-- Step 2: Half unfolded (vertical strip) -->
  <rect x="210" y="18" width="96" height="96" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <line x1="210" y1="66" x2="306" y2="66" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="210" y1="18" x2="210" y2="114" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
  <!-- Top & bottom mirrored circles -->
  <circle cx="270" cy="36" r="8" fill="#0f172a"/>
  <circle cx="270" cy="96" r="8" fill="#0f172a"/>
  <!-- Merged diamond half on left crease -->
  <polygon points="210,50 226,66 210,82" fill="#0f172a"/>
  <text x="258" y="132" text-anchor="middle" font-size="10" fill="#475569">2. Half unfolded</text>
  <text x="258" y="144" text-anchor="middle" font-size="8.5" fill="#64748b">corner becomes triangle</text>

  <!-- Arrow 2 -->
  <line x1="324" y1="66" x2="366" y2="66" stroke="#334155" stroke-width="2"/>
  <polygon points="366,61 376,66 366,71" fill="#334155"/>
  <text x="348" y="57" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">Unfold ←</text>

  <!-- Step 3: Full sheet -->
  <rect x="404" y="18" width="120" height="96" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/>
  <line x1="464" y1="18" x2="464" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="404" y1="66" x2="524" y2="66" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- 4 circles -->
  <circle cx="424" cy="36" r="7" fill="#0f172a"/>
  <circle cx="504" cy="36" r="7" fill="#0f172a"/>
  <circle cx="424" cy="96" r="7" fill="#0f172a"/>
  <circle cx="504" cy="96" r="7" fill="#0f172a"/>
  <!-- Center diamond -->
  <polygon points="464,48 482,66 464,84 446,66" fill="#0f172a"/>
  <text x="464" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">3. Full Unfolded Sheet</text>
  <text x="464" y="144" text-anchor="middle" font-size="8.5" fill="#166534">4 circles + 1 central diamond</text>

  <!-- Note box -->
  <rect x="546" y="28" width="122" height="76" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="607" y="50" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Fast Rule</text>
  <text x="607" y="67" text-anchor="middle" font-size="9" fill="#334155">Corner notch on</text>
  <text x="607" y="80" text-anchor="middle" font-size="9" fill="#334155">closed corner =</text>
  <text x="607" y="93" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">1 diamond at center</text>
</svg>`, 'Always distinguish closed creases (red dashed) from open edges: cuts on closed creases merge; cuts inside duplicate.')}

<h3 data-sec="4. Diagonal &amp; Multi-Fold Shortcuts">4. Diagonal &amp; Multi-Fold Shortcuts</h3>
${C('Diagonal folds trip up the most students because human vision naturally checks horizontal/vertical symmetry first. Use the <b>90° Swap Rule</b> instead of mentally rotating the entire sheet.')}
${MAP('Diagonal Fold Reflection — 90° Swap Rule', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Square with diagonal crease -->
  <rect x="44" y="16" width="96" height="96" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <line x1="44" y1="112" x2="140" y2="16" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4"/>
  <!-- Upper triangle punch: near top edge -->
  <rect x="70" y="26" width="16" height="10" fill="#2563eb"/>
  <text x="92" y="124" text-anchor="middle" font-size="9.5" fill="#475569">Horizontal bar near top</text>

  <!-- Arrow -->
  <line x1="168" y1="64" x2="218" y2="64" stroke="#334155" stroke-width="2"/>
  <polygon points="218,59 228,64 218,69" fill="#334155"/>
  <text x="195" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Unfold</text>

  <!-- Result -->
  <rect x="250" y="16" width="96" height="96" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/>
  <line x1="250" y1="112" x2="346" y2="16" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <rect x="276" y="26" width="16" height="10" fill="#2563eb"/>
  <rect x="326" y="76" width="10" height="16" fill="#2563eb"/>
  <text x="298" y="124" text-anchor="middle" font-size="9.5" fill="#14532d">Vertical bar near right</text>

  <!-- Explanation panel -->
  <rect x="386" y="20" width="268" height="88" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.4"/>
  <text x="520" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Coordinate Swap Check</text>
  <text x="404" y="62" font-size="10" fill="#334155">• Top edge maps to Right edge</text>
  <text x="404" y="78" font-size="10" fill="#334155">• Left edge maps to Bottom edge</text>
  <text x="404" y="94" font-size="10" fill="#334155">• Horizontal cut ↔ Vertical cut</text>
</svg>`, 'For an anti-diagonal crease (bottom-left to top-right), top maps to right and horizontal bars become vertical bars.')}
${STEPS('4-Step 15-Second Elimination Protocol', [
  '<b>Anchor the final quadrant:</b> Compare the last folded panel (figure Z) directly with the corresponding corner of all 4 options. Eliminate any option that differs even slightly.',
  '<b>Count the holes:</b> Use the 2<sup>n</sup> rule for interior punches, and adjust for cuts touching closed creases (which merge).',
  '<b>Check asymmetry &amp; orientation:</b> Triangles, arrows, L-shapes, and semi-circles must mirror across every crease they cross.',
  '<b>Verify crease vs. edge:</b> If a cut is on a folded crease, it must sit centered on that line in the final sheet — never floating off to one side.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Transparent Sheet Folding (SSC CGL Tier-2 Archetype)', 'A square transparent sheet has a dotted vertical crease at the center. The left half contains a right-pointing arrow (→) near the top; the right half contains a hollow circle near the bottom. The left half is folded onto the right half. How does the folded sheet look?', '<b>Solution:</b> Keep the right half fixed: hollow circle stays near the bottom. Reflect the left half horizontally across the center vertical crease: the right-pointing arrow (→) reverses to a <b>left-pointing arrow (←)</b> near the top. Any option showing (→) is a translation trap and is eliminated.')}
${ex('2. Quarter-Fold Corner &amp; Edge Punch (SSC CGL Tier-1 Archetype)', 'A square sheet is folded in half vertically (left to right), then in half horizontally (bottom to top). Two punches are made: one circular hole strictly inside the top-right quadrant, and one tiny right-triangle notch cut from the bottom-left corner of the folded quadrant (the closed center corner). What appears on unfolding?', '<b>Solution:</b> Unfold in reverse (LIFO):<br>1. Open downward: the interior circle gives <b>2 circles</b> (top &amp; bottom on right). The triangle corner notch mirrors to a triangle pointing right along the left crease.<br>2. Open leftward: the 2 circles mirror to <b>4 circles</b> (one near each corner, symmetric). The central triangle mirrors into a <b>single central diamond</b>.')}
${ex('3. Single Diagonal Fold with Rectangular Slit', 'A square sheet is folded along the anti-diagonal joining bottom-left to top-right so the top-left triangle covers the bottom-right triangle. A horizontal rectangular slit is cut close to the top edge. What appears when unfolded?', '<b>Solution:</b> Under an anti-diagonal crease, the <b>top edge reflects onto the right edge</b>, and a horizontal slit becomes a <b>vertical slit</b>. The unfolded sheet therefore shows <b>two perpendicular slits</b>: one horizontal near the top edge, and one vertical near the right edge.')}
${ex('4. Triple-Fold Interior Punch (Layer Count Check)', 'A square sheet is folded 3 times consecutively in half, and 1 circular punch is made strictly inside (not touching any crease or edge). How many holes appear when completely unfolded?', '<b>Solution:</b> Each fold doubles the paper layers: 2<sup>3</sup> = <b>8 layers</b>. Since the punch does not touch any crease or open edge, no holes merge and none open to the border. Result: <b>exactly 8 circular holes</b>.')}
${ex('5. Asymmetric Triangle Cut on Closed Crease', 'A square sheet is folded bottom-to-top, then right-to-left. On the resulting quadrant, a small isosceles triangle pointing UP is punched near the bottom edge (which is a closed horizontal crease), and does not touch the edge. What appears when unfolded?', '<b>Solution:</b> Unfold right-to-left first: the upward-pointing triangle mirrors into a second <b>upward-pointing triangle</b> (left &amp; right stay symmetric). Then unfold top-to-bottom: both upward-pointing triangles reflect vertically into <b>downward-pointing triangles</b> in the bottom half. Total: 4 triangles — top pair pointing UP, bottom pair pointing DOWN.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall sanity checks (5 seconds)', [
  '<b>LIFO order:</b> Always open the last fold first, then the second-last, working backward to the full sheet.',
  '<b>Final quadrant match:</b> Match the uncut/cut pattern of Figure Z directly against each option’s corresponding corner to eliminate 2–3 options instantly.',
  '<b>Mirror, never slide:</b> Every shape crossing a fold flips orientation (L ↔ R for vertical folds, Up ↔ Down for horizontal folds, Horizontal ↔ Vertical for diagonal folds).',
  '<b>Closed crease vs. open edge:</b> A cut touching a closed crease merges into a double-size symmetric hole; a cut touching an open edge becomes an outer border notch.',
  '<b>2<sup>n</sup> count check:</b> Verify total hole count before committing — 1 interior punch on n folds always gives 2<sup>n</sup> holes.',
])}
{{CTA}}`
