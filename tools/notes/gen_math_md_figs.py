#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 03:
Matrices & Determinants.
Outputs: tools/notes/sheets/figs/math-matrices-determinants.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('M', 'Matrices\nTypes · Algebra\nTrace · Powers', highlight=True)
    f.node('SP', 'Special Types\nSym · Skew · Orth\nIdemp · Nilp')
    f.node('D', 'Determinants\n|kA| · |AB| · Area\nCofactors', highlight=True)
    f.node('A', 'Adjoint & Inverse\nadj(A) · A⁻¹\nNested Chains')
    f.node('L', 'Linear Systems\nCramer · AX = B\nConsistency', highlight=True)
    f.edge('M', 'SP', 'Aᵀ, A²')
    f.edge('SP', 'D', 'det(A)')
    f.edge('D', 'A', '|A| ≠ 0')
    f.edge('A', 'L', 'X = A⁻¹B')
    return f.to_svg(aria_label='Chapter concept map: Matrices to Linear Systems')


def make_cofactor_sign() -> str:
    signs_3 = [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']]
    signs_4 = [
        ['+', '−', '+', '−'],
        ['−', '+', '−', '+'],
        ['+', '−', '+', '−'],
        ['−', '+', '−', '+'],
    ]
    elems = [
        '<rect x="4" y="4" width="212" height="118" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>',
        '<text x="58" y="20" class="lbb" text-anchor="middle">3 × 3 Signs</text>',
        '<text x="158" y="20" class="lbb" text-anchor="middle">4 × 4 Signs</text>',
    ]
    # 3x3 grid
    ox, oy, cs = 22, 29, 24
    for i in range(3):
        for j in range(3):
            s = signs_3[i][j]
            fill = '#F1E5EE' if s == '+' else '#FCEAE5'
            col = '#55284C' if s == '+' else '#A4452C'
            elems.append(
                f'<rect x="{ox + j*cs}" y="{oy + i*cs}" width="{cs-2}" height="{cs-2}" rx="3" '
                f'fill="{fill}" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="0.9"/>'
            )
            elems.append(
                f'<text x="{ox + j*cs + (cs-2)/2}" y="{oy + i*cs + 15.5}" font-family="sans-serif" '
                f'font-size="13" font-weight="700" fill="{col}" text-anchor="middle">{s}</text>'
            )
    elems.append('<text x="58" y="114" class="lbs" text-anchor="middle">Aᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ</text>')

    # 4x4 grid
    ox, oy, cs = 114, 29, 21
    for i in range(4):
        for j in range(4):
            s = signs_4[i][j]
            fill = '#F1E5EE' if s == '+' else '#FCEAE5'
            col = '#55284C' if s == '+' else '#A4452C'
            elems.append(
                f'<rect x="{ox + j*cs}" y="{oy + i*cs}" width="{cs-2}" height="{cs-2}" rx="2.5" '
                f'fill="{fill}" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="0.8"/>'
            )
            elems.append(
                f'<text x="{ox + j*cs + (cs-2)/2}" y="{oy + i*cs + 13.5}" font-family="sans-serif" '
                f'font-size="11.5" font-weight="700" fill="{col}" text-anchor="middle">{s}</text>'
            )
    elems.append('<text x="158" y="120" class="lbs" text-anchor="middle">Top-left always +</text>')
    return '<svg viewBox="0 0 220 126" role="img" aria-label="Sign chessboard for cofactors">' + ''.join(elems) + '</svg>'


def make_sarrus_rule() -> str:
    elems = [
        '<rect x="4" y="4" width="232" height="122" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>',
        '<text x="120" y="18" class="lbb" text-anchor="middle">3 × 3 Expansion (Sarrus Pattern)</text>',
        # brackets for 3x3 matrix
        '<line x1="28" y1="28" x2="28" y2="96" stroke="#55284C" stroke-width="1.6"/>',
        '<line x1="128" y1="28" x2="128" y2="96" stroke="#55284C" stroke-width="1.6"/>',
        # dashed separator for repeated cols
        '<line x1="132" y1="28" x2="132" y2="96" stroke="#7A3B6E" stroke-width="0.9" stroke-dasharray="3,2"/>',
        # positive diagonals (plum)
        '<line x1="44" y1="36" x2="108" y2="86" stroke="#7A3B6E" stroke-width="1.7" stroke-opacity="0.72"/>',
        '<line x1="78" y1="36" x2="148" y2="86" stroke="#7A3B6E" stroke-width="1.7" stroke-opacity="0.72"/>',
        '<line x1="112" y1="36" x2="182" y2="86" stroke="#7A3B6E" stroke-width="1.7" stroke-opacity="0.72"/>',
        # negative diagonals (terracotta dashed)
        '<line x1="108" y1="36" x2="44" y2="86" stroke="#A4452C" stroke-width="1.4" stroke-dasharray="3,2" stroke-opacity="0.8"/>',
        '<line x1="148" y1="36" x2="78" y2="86" stroke="#A4452C" stroke-width="1.4" stroke-dasharray="3,2" stroke-opacity="0.8"/>',
        '<line x1="182" y1="36" x2="112" y2="86" stroke="#A4452C" stroke-width="1.4" stroke-dasharray="3,2" stroke-opacity="0.8"/>',
    ]
    rows = [
        ('a₁', 'b₁', 'c₁', 'a₁', 'b₁'),
        ('a₂', 'b₂', 'c₂', 'a₂', 'b₂'),
        ('a₃', 'b₃', 'c₃', 'a₃', 'b₃'),
    ]
    xs = [44, 78, 112, 150, 184]
    ys = [40, 64, 88]
    for r, y in enumerate(ys):
        for c, x in enumerate(xs):
            col = '#55284C' if c < 3 else '#7A3B6E'
            op = '1.0' if c < 3 else '0.78'
            elems.append(
                f'<text x="{x}" y="{y}" font-family="serif" font-size="11.5" font-weight="700" '
                f'fill="{col}" fill-opacity="{op}" text-anchor="middle">{rows[r][c]}</text>'
            )
    elems.append('<text x="205" y="47" class="lbb" fill="#7A3B6E" text-anchor="middle">+</text>')
    elems.append('<text x="205" y="61" class="lbs" text-anchor="middle">down</text>')
    elems.append('<text x="205" y="81" class="lbb" fill="#A4452C" text-anchor="middle">−</text>')
    elems.append('<text x="205" y="95" class="lbs" text-anchor="middle">up</text>')
    elems.append('<text x="120" y="114" class="lbs" text-anchor="middle">det = (sum of ↘ products) − (sum of ↙ products)</text>')
    return '<svg viewBox="0 0 240 124" role="img" aria-label="Sarrus rule for 3x3 determinant expansion">' + ''.join(elems) + '</svg>'


def make_cramer_tree() -> str:
    return '''<svg viewBox="0 0 680 172" role="img" aria-label="Decision tree for consistency of linear system AX = B">
  <defs>
    <marker id="arr-md" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
    <marker id="arr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#A4452C"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="676" height="168" rx="7" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>

  <!-- Root: Non-homogeneous AX = B -->
  <rect x="18" y="60" width="118" height="44" rx="6" fill="#7A3B6E" stroke="#55284C" stroke-width="1.2"/>
  <text x="77" y="79" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">AX = B (3 × 3)</text>
  <text x="77" y="94" font-family="sans-serif" font-size="9" fill="#F1E5EE" text-anchor="middle">Compute D = |A|</text>

  <!-- Branch 1: D != 0 -->
  <line x1="136" y1="70" x2="210" y2="36" stroke="#7A3B6E" stroke-width="1.35" marker-end="url(#arr-md)"/>
  <text x="166" y="45" class="lbb" text-anchor="middle">D ≠ 0</text>
  <rect x="214" y="14" width="176" height="42" rx="5" fill="#E8F4ED" stroke="#2D7A4F" stroke-width="1.2"/>
  <text x="302" y="32" font-family="sans-serif" font-size="10" font-weight="700" fill="#1F5C3A" text-anchor="middle">Unique Solution (Consistent)</text>
  <text x="302" y="46" font-family="sans-serif" font-size="8.6" fill="#2D7A4F" text-anchor="middle">x = D₁/D, y = D₂/D, z = D₃/D · X = A⁻¹B</text>

  <!-- Branch 2: D == 0 -->
  <line x1="136" y1="94" x2="210" y2="108" stroke="#7A3B6E" stroke-width="1.35" marker-end="url(#arr-md)"/>
  <text x="172" y="113" class="lbb" text-anchor="middle">D = 0</text>
  <rect x="214" y="84" width="126" height="44" rx="5" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="277" y="102" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#55284C" text-anchor="middle">Check D₁, D₂, D₃</text>
  <text x="277" y="117" font-family="sans-serif" font-size="8.2" fill="#7A3B6E" text-anchor="middle">or (adj A)B</text>

  <!-- Sub-branch 2a: some Di != 0 -->
  <line x1="340" y1="94" x2="394" y2="78" stroke="#A4452C" stroke-width="1.3" marker-end="url(#arr-r)"/>
  <text x="366" y="77" font-family="sans-serif" font-size="7.8" font-weight="700" fill="#A4452C" text-anchor="middle">some ≠ 0</text>
  <rect x="398" y="60" width="144" height="36" rx="5" fill="#FCEAE5" stroke="#A4452C" stroke-width="1.2"/>
  <text x="470" y="76" font-family="sans-serif" font-size="9.4" font-weight="700" fill="#A4452C" text-anchor="middle">No Solution</text>
  <text x="470" y="88" font-family="sans-serif" font-size="7.9" fill="#8C331D" text-anchor="middle">Inconsistent · (adj A)B ≠ 0</text>

  <!-- Sub-branch 2b: all Di == 0 -->
  <line x1="340" y1="116" x2="394" y2="128" stroke="#7A3B6E" stroke-width="1.3" marker-end="url(#arr-md)"/>
  <text x="366" y="135" font-family="sans-serif" font-size="7.8" font-weight="700" fill="#55284C" text-anchor="middle">all = 0</text>
  <rect x="398" y="108" width="144" height="44" rx="5" fill="#FFF8E6" stroke="#B7791F" stroke-width="1.2"/>
  <text x="470" y="124" font-family="sans-serif" font-size="9.2" font-weight="700" fill="#8C590F" text-anchor="middle">Check by Elimination!</text>
  <text x="470" y="136" font-family="sans-serif" font-size="7.8" fill="#8C590F" text-anchor="middle">∞ many OR no solution</text>
  <text x="470" y="146" font-family="sans-serif" font-size="7.5" fill="#8C590F" text-anchor="middle">(parallel planes trap)</text>

  <!-- Homogeneous side panel -->
  <line x1="556" y1="12" x2="556" y2="158" stroke="#7A3B6E" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="3,3"/>
  <rect x="568" y="14" width="98" height="34" rx="5" fill="#55284C"/>
  <text x="617" y="29" font-family="sans-serif" font-size="9.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">Homogeneous</text>
  <text x="617" y="41" font-family="sans-serif" font-size="8.2" fill="#F1E5EE" text-anchor="middle">AX = 0 (always cons.)</text>

  <rect x="568" y="60" width="98" height="42" rx="5" fill="#E8F4ED" stroke="#2D7A4F" stroke-width="1"/>
  <text x="617" y="76" font-family="sans-serif" font-size="8.8" font-weight="700" fill="#1F5C3A" text-anchor="middle">D ≠ 0</text>
  <text x="617" y="89" font-family="sans-serif" font-size="7.9" fill="#2D7A4F" text-anchor="middle">Trivial only</text>
  <text x="617" y="98" font-family="sans-serif" font-size="7.5" fill="#2D7A4F" text-anchor="middle">(0, 0, 0)</text>

  <rect x="568" y="112" width="98" height="42" rx="5" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1"/>
  <text x="617" y="128" font-family="sans-serif" font-size="8.8" font-weight="700" fill="#55284C" text-anchor="middle">D = 0</text>
  <text x="617" y="141" font-family="sans-serif" font-size="7.9" fill="#7A3B6E" text-anchor="middle">Non-trivial</text>
  <text x="617" y="150" font-family="sans-serif" font-size="7.5" fill="#7A3B6E" text-anchor="middle">(∞ many solns)</text>
  <text x="275" y="162" class="lbs" text-anchor="middle">When D = D₁ = D₂ = D₃ = 0, substitute parameter values into the original equations.</text>
</svg>'''


def make_plane_svg(kind: str) -> str:
    if kind == 'unique':
        return '''<svg viewBox="0 0 180 120" role="img" aria-label="Three planes intersecting at a unique point">
  <rect x="4" y="4" width="172" height="112" rx="5" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.3" stroke-width="0.9"/>
  <!-- plane 1 (horizontal tilted) -->
  <polygon points="24,78 96,54 156,74 84,98" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.2"/>
  <!-- plane 2 (vertical left-right) -->
  <polygon points="34,28 144,20 144,86 34,94" fill="#4B47B0" fill-opacity="0.13" stroke="#4B47B0" stroke-width="1.1"/>
  <!-- plane 3 (vertical front-back) -->
  <polygon points="62,16 118,32 118,104 62,88" fill="#B03A5B" fill-opacity="0.13" stroke="#B03A5B" stroke-width="1.1"/>
  <!-- intersection lines -->
  <line x1="90" y1="24" x2="90" y2="96" stroke="#55284C" stroke-width="1" stroke-dasharray="2.5,2"/>
  <line x1="58" y1="68" x2="122" y2="54" stroke="#55284C" stroke-width="1" stroke-dasharray="2.5,2"/>
  <!-- unique point -->
  <circle cx="90" cy="61" r="4" fill="#A4452C" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="90" y="111" class="lbs" text-anchor="middle">D ≠ 0 · 1 point</text>
</svg>'''
    if kind == 'line':
        return '''<svg viewBox="0 0 180 120" role="img" aria-label="Three planes meeting along a common line">
  <rect x="4" y="4" width="172" height="112" rx="5" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.3" stroke-width="0.9"/>
  <!-- book spine line -->
  <!-- plane 1 -->
  <polygon points="62,18 118,34 42,84 18,68" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.15"/>
  <!-- plane 2 -->
  <polygon points="62,18 118,34 156,78 100,62" fill="#4B47B0" fill-opacity="0.14" stroke="#4B47B0" stroke-width="1.15"/>
  <!-- plane 3 -->
  <polygon points="62,18 118,34 118,96 62,80" fill="#B03A5B" fill-opacity="0.13" stroke="#B03A5B" stroke-width="1.15"/>
  <!-- common line of intersection -->
  <line x1="62" y1="18" x2="118" y2="34" stroke="#A4452C" stroke-width="2.4"/>
  <text x="90" y="111" class="lbs" text-anchor="middle">D = Dᵢ = 0 · ∞ on line</text>
</svg>'''
    # inconsistent (triangular prism / no common point)
    return '''<svg viewBox="0 0 180 120" role="img" aria-label="Three planes with no common point of intersection">
  <rect x="4" y="4" width="172" height="112" rx="5" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.3" stroke-width="0.9"/>
  <!-- two parallel planes -->
  <polygon points="28,36 108,22 150,42 70,56" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.15"/>
  <polygon points="28,76 108,62 150,82 70,96" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.15"/>
  <!-- cutting plane -->
  <polygon points="62,14 118,14 106,99 50,99" fill="#A4452C" fill-opacity="0.12" stroke="#A4452C" stroke-width="1.15"/>
  <!-- two parallel intersection lines -->
  <line x1="59" y1="36" x2="112" y2="27" stroke="#A4452C" stroke-width="1.5"/>
  <line x1="54" y1="76" x2="107" y2="67" stroke="#A4452C" stroke-width="1.5"/>
  <text x="90" y="111" class="lbs" text-anchor="middle">D = 0 · no common pt</text>
</svg>'''


def make_matrix_transform_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.7, height_in=2.05, xlabel='x', ylabel='y')
    ax = pc.ax
    A = np.array([[2.0, 1.0], [0.5, 1.5]])
    # Unit square
    sq = np.array([[0, 1, 1, 0, 0], [0, 0, 1, 1, 0]])
    ax.fill(sq[0], sq[1], color='#4B47B0', alpha=0.14, edgecolor='#4B47B0', lw=1.2, ls='--')
    # Transformed parallelogram
    tr = A @ sq
    ax.fill(tr[0], tr[1], color='#7A3B6E', alpha=0.22, edgecolor='#7A3B6E', lw=1.6)
    # Basis vectors and images
    ax.annotate('', xy=(1, 0), xytext=(0, 0), arrowprops=dict(arrowstyle='->', color='#4B47B0', lw=1.3))
    ax.annotate('', xy=(0, 1), xytext=(0, 0), arrowprops=dict(arrowstyle='->', color='#4B47B0', lw=1.3))
    ax.annotate('', xy=(2.0, 0.5), xytext=(0, 0), arrowprops=dict(arrowstyle='->', color='#A4452C', lw=1.6))
    ax.annotate('', xy=(1.0, 1.5), xytext=(0, 0), arrowprops=dict(arrowstyle='->', color='#A4452C', lw=1.6))
    ax.text(0.5, 0.5, '1', fontsize=7.5, color='#4B47B0', ha='center', va='center', fontweight='bold')
    ax.text(1.55, 1.02, '|det A| = 2.5', fontsize=6.5, color='#55284C', ha='center', va='center', fontweight='bold')
    ax.text(2.1, 0.35, 'Ae₁', fontsize=6.5, color='#A4452C', fontweight='bold')
    ax.text(0.95, 1.72, 'Ae₂', fontsize=6.5, color='#A4452C', fontweight='bold')
    ax.set_xlim(-0.35, 3.35)
    ax.set_ylim(-0.35, 2.35)
    ax.set_xticks([1, 2, 3])
    ax.set_yticks([1, 2])
    return pc.to_svg(aria_label='Determinant as area scaling factor of unit square')


def make_triangle_area_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.7, height_in=2.05, xlabel='x', ylabel='y')
    ax = pc.ax
    pts = np.array([[1, 1], [4, 2], [2, 4], [1, 1]])
    ax.fill(pts[:, 0], pts[:, 1], color='#7A3B6E', alpha=0.18, edgecolor='#7A3B6E', lw=1.6)
    pc.point(1, 1, 'A(1,1)', dx=-2, dy=-12)
    pc.point(4, 2, 'B(4,2)', dx=-18, dy=-12)
    pc.point(2, 4, 'C(2,4)', dx=4, dy=-2)
    ax.text(2.35, 2.32, 'Δ = 4', fontsize=7.6, color='#55284C', ha='center', fontweight='bold')
    ax.set_xlim(0.2, 4.7)
    ax.set_ylim(0.2, 4.7)
    ax.set_xticks([1, 2, 3, 4])
    ax.set_yticks([1, 2, 3, 4])
    return pc.to_svg(aria_label='Triangle area computed by 3x3 determinant')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    cofactor_sign = make_cofactor_sign()
    sarrus_rule = make_sarrus_rule()
    cramer_tree = make_cramer_tree()
    planes_unique = make_plane_svg('unique')
    planes_line = make_plane_svg('line')
    planes_inconsistent = make_plane_svg('inconsistent')
    matrix_transform = make_matrix_transform_plot()
    triangle_area = make_triangle_area_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-matrices-determinants.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_md_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const cofactorSign = fig({js_str(cofactor_sign)}, String.raw`Cofactor sign chessboard: $A_{{ij}}=(-1)^{{i+j}}M_{{ij}}$, $+$ at $(1,1)$`)\n")
        f.write(f"export const sarrusRule = fig({js_str(sarrus_rule)}, String.raw`Sarrus rule for $3\\times 3$: repeat cols 1–2, add $\\searrow$, subtract $\\swarrow$`)\n")
        f.write(f"export const cramerTree = fig({js_str(cramer_tree)}, String.raw`Decision tree for $AX=B$ and $AX=0$ ($D_1,D_2,D_3$ denote $D_x,D_y,D_z$)`)\n")
        f.write(f"export const planesUnique = fig({js_str(planes_unique)}, String.raw`Three planes meet at one point: unique solution ($D\\neq 0$)`)\n")
        f.write(f"export const planesLine = fig({js_str(planes_line)}, String.raw`Three planes share a line: $\\infty$ many solutions ($D=D_i=0$)`)\n")
        f.write(f"export const planesInconsistent = fig({js_str(planes_inconsistent)}, String.raw`No common point: inconsistent system (even if $D=0$)`)\n")
        f.write(f"export const matrixTransform = fig({js_str(matrix_transform)}, String.raw`Geometric meaning: $|\\det A|$ scales unit-square area ($\\det\\bigl(\\begin{{smallmatrix}}2&1\\\\0.5&1.5\\end{{smallmatrix}}\\bigr)=2.5$)`)\n")
        f.write(f"export const triangleArea = fig({js_str(triangle_area)}, String.raw`$\\Delta=\\tfrac{{1}}{{2}}\\left|\\begin{{vmatrix}}1&1&1\\\\4&2&1\\\\2&4&1\\end{{vmatrix}}\\right|=4$; $\\Delta=0\\iff$ collinear`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
