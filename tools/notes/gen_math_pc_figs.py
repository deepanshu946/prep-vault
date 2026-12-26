#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 04:
Permutations & Combinations.
Outputs: tools/notes/sheets/figs/math-permutations-combinations.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('FPC', 'FPC\nAdd (+) · Multiply (×)', highlight=True)
    f.node('SEL', 'Selection\nC(n, r) · Divisors')
    f.node('ARR', 'Arrangement\nP(n, r) · Gaps · Circular', highlight=True)
    f.node('DIST', 'Distribution\nStars & Bars · Derange')
    f.node('GEO', 'Geometry & Paths\nLines · Grid · Board')
    f.edge('FPC', 'SEL', 'order off')
    f.edge('FPC', 'ARR', 'order on')
    f.edge('SEL', 'DIST', 'boxes/groups')
    f.edge('ARR', 'DIST', 'bijections')
    f.edge('SEL', 'GEO', 'choose pts/steps')
    return f.to_svg(aria_label='Chapter concept map: FPC to Selections, Arrangements, Distributions, and Geometry')


def make_pascal_svg() -> str:
    rows = [
        [1],
        [1, 1],
        [1, 2, 1],
        [1, 3, 3, 1],
        [1, 4, 6, 4, 1],
        [1, 5, 10, 10, 5, 1],
    ]
    elems = [
        '<rect x="4" y="4" width="232" height="164" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        '<text x="120" y="20" class="lbb" text-anchor="middle">Pascal’s Rule: C(n,r) + C(n,r−1) = C(n+1,r)</text>',
    ]
    cx = 120
    dx = 30
    dy = 22
    y0 = 42
    # Highlight 4 + 6 = 10
    p_left = (cx - 0.5 * dx, y0 + 4 * dy)
    p_right = (cx + 0.5 * dx, y0 + 4 * dy)
    p_sum = (cx, y0 + 5 * dy)
    elems.append(
        f'<line x1="{p_left[0]}" y1="{p_left[1]}" x2="{p_sum[0]}" y2="{p_sum[1]}" stroke="#A4452C" stroke-width="1.6"/>'
    )
    elems.append(
        f'<line x1="{p_right[0]}" y1="{p_right[1]}" x2="{p_sum[0]}" y2="{p_sum[1]}" stroke="#A4452C" stroke-width="1.6"/>'
    )
    for n, row in enumerate(rows):
        y = y0 + n * dy
        for r_idx, val in enumerate(row):
            x = cx + (r_idx - n / 2.0) * dx
            hi = (n == 4 and r_idx in (1, 2))
            hi_sum = (n == 5 and r_idx == 2)
            fill = '#A4452C' if hi_sum else ('#7A3B6E' if hi else '#F1E5EE')
            stroke = '#A4452C' if hi_sum else '#7A3B6E'
            tfill = '#FFFFFF' if (hi or hi_sum) else '#3D1E37'
            elems.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9.5" fill="{fill}" stroke="{stroke}" stroke-width="1.1"/>')
            elems.append(f'<text x="{x:.1f}" y="{y + 3.4:.1f}" font-size="8.5" font-weight="700" fill="{tfill}" text-anchor="middle">{val}</text>')
            if r_idx == 0:
                elems.append(f'<text x="16" y="{y + 3.2:.1f}" class="lbs" text-anchor="start">n={n}</text>')
    return '<svg viewBox="0 0 240 172" role="img" aria-label="Pascal triangle highlighting 4 plus 6 equals 10">' + ''.join(elems) + '</svg>'


def make_lattice_paths() -> str:
    # 4 x 3 grid from (0,0) bottom-left to (4,3) top-right
    ox, oy = 38, 134
    dx, dy = 42, 34
    nx, ny = 4, 3
    elems = [
        '<rect x="4" y="4" width="232" height="164" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        '<text x="120" y="20" class="lbb" text-anchor="middle">Lattice Paths: C(4+3, 4) = 35</text>',
    ]
    # Grid lines
    for i in range(nx + 1):
        x = ox + i * dx
        elems.append(f'<line x1="{x}" y1="{oy}" x2="{x}" y2="{oy - ny * dy}" stroke="#D5C2D1" stroke-width="1.0"/>')
    for j in range(ny + 1):
        y = oy - j * dy
        elems.append(f'<line x1="{ox}" y1="{y}" x2="{ox + nx * dx}" y2="{y}" stroke="#D5C2D1" stroke-width="1.0"/>')
    # Sample path: R, U, R, R, U, U, R
    pts = [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2), (3, 3), (4, 3)]
    steps = ['R', 'U', 'R', 'R', 'U', 'U', 'R']
    d = ' '.join(f'{"M" if k == 0 else "L"} {ox + p[0] * dx} {oy - p[1] * dy}' for k, p in enumerate(pts))
    elems.append(f'<path d="{d}" fill="none" stroke="#A4452C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>')
    # Step labels
    for k, st in enumerate(steps):
        mx = ox + (pts[k][0] + pts[k + 1][0]) * dx / 2
        my = oy - (pts[k][1] + pts[k + 1][1]) * dy / 2
        tx = mx if st == 'R' else mx - 8
        ty = my + 10 if st == 'R' else my + 3
        elems.append(f'<text x="{tx:.1f}" y="{ty:.1f}" font-size="8" font-weight="700" fill="#A4452C" text-anchor="middle">{st}</text>')
    # Start & end dots
    sx, sy = ox, oy
    ex, ey = ox + nx * dx, oy - ny * dy
    elems.append(f'<circle cx="{sx}" cy="{sy}" r="4.5" fill="#7A3B6E"/>')
    elems.append(f'<text x="{sx}" y="{sy + 14}" class="lbb" text-anchor="middle">(0,0)</text>')
    elems.append(f'<circle cx="{ex}" cy="{ey}" r="4.5" fill="#55284C"/>')
    elems.append(f'<text x="{ex - 4}" y="{ey - 8}" class="lbb" text-anchor="middle">(4,3)</text>')
    elems.append('<text x="120" y="159" class="lbs" text-anchor="middle">Any path = 4 R’s + 3 U’s in 7!/(4!3!) ways</text>')
    return '<svg viewBox="0 0 240 172" role="img" aria-label="4 by 3 lattice path grid with one path highlighted">' + ''.join(elems) + '</svg>'


def make_circular_perm() -> str:
    import math
    elems = [
        '<rect x="4" y="4" width="252" height="148" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        # Left: Round Table
        '<text x="68" y="20" class="lbb" text-anchor="middle">Round Table: (n−1)!</text>',
        '<circle cx="68" cy="74" r="34" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.5"/>',
        # Right: Necklace / Garland
        '<text x="192" y="20" class="lbb" text-anchor="middle">Necklace: (n−1)!/2</text>',
        '<circle cx="192" cy="74" r="34" fill="none" stroke="#55284C" stroke-width="1.8" stroke-dasharray="3,2"/>',
        # Divider
        '<line x1="130" y1="14" x2="130" y2="142" stroke="#D5C2D1" stroke-width="1.0" stroke-dasharray="3,3"/>',
        # Flip arrow in necklace
        '<line x1="158" y1="74" x2="226" y2="74" stroke="#A4452C" stroke-width="1.1" stroke-dasharray="2,2"/>',
        '<text x="192" y="124" class="lbs" text-anchor="middle">CW = ACW (flip ok, n ≥ 3)</text>',
        '<text x="68" y="124" class="lbs" text-anchor="middle">CW ≠ ACW (fixed 1 seat)</text>',
        '<text x="130" y="141" class="lb" text-anchor="middle">Numbered seats → linear n!</text>',
    ]
    labels = ['A', 'B', 'C', 'D']
    for i, lbl in enumerate(labels):
        ang = -math.pi / 2 + i * (math.pi / 2)
        for cx, fill in [(68, '#7A3B6E'), (192, '#55284C')]:
            px = cx + 34 * math.cos(ang)
            py = 74 + 34 * math.sin(ang)
            cfill = '#A4452C' if i == 0 else fill
            elems.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="9" fill="{cfill}" stroke="#FFFFFF" stroke-width="1.2"/>')
            elems.append(f'<text x="{px:.1f}" y="{py + 3.2:.1f}" font-size="8.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">{lbl}</text>')
    # Small CW arrow inside left table
    elems.append('<path d="M 56 66 A 14 14 0 1 1 68 88" fill="none" stroke="#7A3B6E" stroke-width="1.3"/>')
    elems.append('<polygon points="56,66 60,72 52,71" fill="#7A3B6E"/>')
    elems.append('<text x="68" y="77" font-size="7.2" fill="#55284C" text-anchor="middle">fix A</text>')
    return '<svg viewBox="0 0 260 156" role="img" aria-label="Circular permutation comparison: round table vs flippable necklace">' + ''.join(elems) + '</svg>'


def make_gap_string_method() -> str:
    elems = [
        '<rect x="4" y="4" width="252" height="148" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        # Top: String / Block Method
        '<text x="14" y="21" class="lbb">1. Always Together (String / Block)</text>',
        '<rect x="18" y="30" width="76" height="28" rx="5" fill="#F1E5EE" stroke="#A4452C" stroke-width="1.6"/>',
        '<rect x="24" y="35" width="28" height="18" rx="3" fill="#A4452C"/>',
        '<text x="38" y="47" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">G₁</text>',
        '<rect x="60" y="35" width="28" height="18" rx="3" fill="#A4452C"/>',
        '<text x="74" y="47" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">G₂</text>',
        '<rect x="108" y="35" width="32" height="18" rx="3" fill="#7A3B6E"/>',
        '<text x="124" y="47" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">B₁</text>',
        '<rect x="150" y="35" width="32" height="18" rx="3" fill="#7A3B6E"/>',
        '<text x="166" y="47" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">B₂</text>',
        '<rect x="192" y="35" width="32" height="18" rx="3" fill="#7A3B6E"/>',
        '<text x="208" y="47" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">B₃</text>',
        '<text x="130" y="70" class="lbs" text-anchor="middle">Glue G₁G₂ as 1 unit → 4! × 2! = 48 ways</text>',
        # Divider
        '<line x1="14" y1="80" x2="246" y2="80" stroke="#D5C2D1" stroke-width="1.0" stroke-dasharray="3,3"/>',
        # Bottom: Gap Method
        '<text x="14" y="96" class="lbb">2. Never Together (Gap Method)</text>',
    ]
    # 4 gaps around 3 boys
    xs_b = [60, 118, 176]
    xs_gap = [31, 89, 147, 205]
    for gx in xs_gap:
        elems.append(f'<rect x="{gx - 10}" y="106" width="20" height="20" rx="3" fill="#FFFFFF" stroke="#A4452C" stroke-width="1.2" stroke-dasharray="2.5,2"/>')
        elems.append(f'<text x="{gx}" y="119" font-size="8.5" font-weight="700" fill="#A4452C" text-anchor="middle">_</text>')
    for i, bx in enumerate(xs_b):
        elems.append(f'<rect x="{bx - 13}" y="106" width="26" height="20" rx="3" fill="#7A3B6E"/>')
        elems.append(f'<text x="{bx}" y="119" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">B{chr(0x2081 + i)}</text>')
    elems.append('<text x="130" y="142" class="lbs" text-anchor="middle">Place 3 B’s (3!), pick 2 of 4 gaps (⁴P₂) → 72 ways</text>')
    return '<svg viewBox="0 0 260 156" role="img" aria-label="String block method vs Gap method diagrams">' + ''.join(elems) + '</svg>'


def make_stars_and_bars() -> str:
    elems = [
        '<rect x="4" y="4" width="252" height="140" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        '<text x="130" y="21" class="lbb" text-anchor="middle">Stars &amp; Bars: x₁ + x₂ + x₃ = 5  (xᵢ ≥ 0)</text>',
        # Stars and bars row
        '<text x="130" y="60" font-size="18" font-weight="700" fill="#7A3B6E" text-anchor="middle">★  ★</text>',
        '<line x1="90" y1="36" x2="90" y2="74" stroke="#A4452C" stroke-width="3" stroke-linecap="round"/>',
        '<text x="130" y="60" font-size="18" font-weight="700" fill="#7A3B6E" text-anchor="middle" opacity="0">.</text>',
    ]
    # Redo with exact positions so spacing is symmetric and crisp
    elems = [
        '<rect x="4" y="4" width="252" height="140" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        '<text x="130" y="21" class="lbb" text-anchor="middle">Stars &amp; Bars: x₁ + x₂ + x₃ = 5  (xᵢ ≥ 0)</text>',
        # Box backgrounds
        '<rect x="20" y="36" width="66" height="44" rx="5" fill="#F1E5EE" stroke="#D5C2D1" stroke-width="1.0"/>',
        '<rect x="97" y="36" width="66" height="44" rx="5" fill="#F1E5EE" stroke="#D5C2D1" stroke-width="1.0"/>',
        '<rect x="174" y="36" width="66" height="44" rx="5" fill="#F1E5EE" stroke="#D5C2D1" stroke-width="1.0"/>',
        # Stars (n = 5)
        '<text x="41" y="64" font-size="17" fill="#7A3B6E" text-anchor="middle">★</text>',
        '<text x="65" y="64" font-size="17" fill="#7A3B6E" text-anchor="middle">★</text>',
        '<text x="118" y="64" font-size="17" fill="#7A3B6E" text-anchor="middle">★</text>',
        '<text x="142" y="64" font-size="17" fill="#7A3B6E" text-anchor="middle">★</text>',
        '<text x="207" y="64" font-size="17" fill="#7A3B6E" text-anchor="middle">★</text>',
        # Bars (r - 1 = 2)
        '<line x1="91.5" y1="34" x2="91.5" y2="82" stroke="#A4452C" stroke-width="3.2" stroke-linecap="round"/>',
        '<line x1="168.5" y1="34" x2="168.5" y2="82" stroke="#A4452C" stroke-width="3.2" stroke-linecap="round"/>',
        # Box labels
        '<text x="53" y="96" class="lbb" text-anchor="middle">x₁ = 2</text>',
        '<text x="130" y="96" class="lbb" text-anchor="middle">x₂ = 2</text>',
        '<text x="207" y="96" class="lbb" text-anchor="middle">x₃ = 1</text>',
        # Summary text
        '<text x="130" y="116" class="lb" text-anchor="middle">5 identical ★ + 2 bars = 7 slots → C(7, 2) = 21</text>',
        '<text x="130" y="131" class="lbs" text-anchor="middle">General: C(n+r−1, r−1)  |  If xᵢ ≥ 1: C(n−1, r−1)</text>',
    ]
    return '<svg viewBox="0 0 260 148" role="img" aria-label="Stars and bars visual showing 5 stars divided by 2 bars into 3 boxes">' + ''.join(elems) + '</svg>'


def make_derangement_fig() -> str:
    elems = [
        '<rect x="4" y="4" width="252" height="140" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>',
        '<text x="130" y="21" class="lbb" text-anchor="middle">Derangements D₃ = 2 (No Letter in Own Slot)</text>',
    ]
    # Two valid derangements side-by-side
    cases = [
        (68, 'Valid 1: (2, 3, 1)', [(1, 2), (2, 3), (3, 1)]),
        (192, 'Valid 2: (3, 1, 2)', [(1, 3), (2, 1), (3, 2)]),
    ]
    elems.append('<line x1="130" y1="30" x2="130" y2="108" stroke="#D5C2D1" stroke-width="1.0" stroke-dasharray="3,3"/>')
    for cx, title, mapping in cases:
        elems.append(f'<text x="{cx}" y="38" class="lbs" text-anchor="middle">{title}</text>')
        xs = [cx - 32, cx, cx + 32]
        for idx, x in enumerate(xs):
            # Slot box (envelope)
            elems.append(f'<rect x="{x - 11}" y="46" width="22" height="20" rx="3" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.1"/>')
            elems.append(f'<text x="{x}" y="59" font-size="8" font-weight="700" fill="#55284C" text-anchor="middle">E{idx + 1}</text>')
            # Letter placed
            ltr = mapping[idx][1]
            elems.append(f'<circle cx="{x}" cy="92" r="10" fill="#A4452C"/>')
            elems.append(f'<text x="{x}" y="95.2" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">L{ltr}</text>')
            # Connector line showing mismatch (✓)
            elems.append(f'<line x1="{x}" y1="67" x2="{x}" y2="81" stroke="#A4452C" stroke-width="1.2" stroke-dasharray="2,2"/>')
    # Sequence bar
    elems.append('<rect x="18" y="113" width="224" height="22" rx="4" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="0.9"/>')
    elems.append('<text x="130" y="127" class="lbb" text-anchor="middle">D₁=0 · D₂=1 · D₃=2 · D₄=9 · D₅=44</text>')
    return '<svg viewBox="0 0 260 148" role="img" aria-label="Derangement visual for n equals 3 showing the 2 valid placements">' + ''.join(elems) + '</svg>'


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    pascal_fig = make_pascal_svg()
    lattice_paths = make_lattice_paths()
    circular_perm = make_circular_perm()
    gap_string = make_gap_string_method()
    stars_and_bars = make_stars_and_bars()
    derangement_fig = make_derangement_fig()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-permutations-combinations.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_pc_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const pascalFig = fig({js_str(pascal_fig)}, String.raw`Pascal’s rule: adding two adjacent entries produces the entry below`)\n")
        f.write(f"export const latticePaths = fig({js_str(lattice_paths)}, String.raw`Shortest grid paths from $(0,0)$ to $(m,n)$: arrange $m$ R’s and $n$ U’s`)\n")
        f.write(f"export const circularPerm = fig({js_str(circular_perm)}, String.raw`Round table fixes 1 seat $(n-1)!$; flippable necklace also divides by 2`)\n")
        f.write(f"export const gapStringMethod = fig({js_str(gap_string)}, String.raw`Glue block for “always together”; seat others first &amp; pick gaps for “never together”`)\n")
        f.write(f"export const starsAndBars = fig({js_str(stars_and_bars)}, String.raw`Place $r-1$ bars among $n$ identical stars to split into $r$ distinct boxes`)\n")
        f.write(f"export const derangementFig = fig({js_str(derangement_fig)}, String.raw`Only 2 of $3!=6$ arrangements leave no letter in its matching envelope`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
