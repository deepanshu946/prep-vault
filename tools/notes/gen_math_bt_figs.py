#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 05:
Binomial Theorem.
Outputs: tools/notes/sheets/figs/math-binomial-theorem.mjs
"""
import json
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('E', 'Expansion\n(x+y)ⁿ · Middle', highlight=True)
    f.node('G', 'Greatest Term\nRatio T(r+1)/T(r)')
    f.node('S', 'Coeff Sums\n2ⁿ · Generating', highlight=True)
    f.node('M', 'Mod & Surds\nRemainders · Pair')
    f.node('C', 'Counting\nRational · Multi')
    f.edge('E', 'G', 'max term')
    f.edge('E', 'S', 'put x = ±1')
    f.edge('S', 'M', 'km ± 1')
    f.edge('E', 'C', 'divisibility')
    return f.to_svg(aria_label='Chapter concept map: Binomial Theorem')


def make_pascal_triangle() -> str:
    """Pascal's triangle rows 0..6 with symmetry axis and hockey-stick highlight."""
    cx = 152
    y0 = 26
    dy = 22
    dx = 34
    elems = [
        '<rect x="4" y="4" width="296" height="186" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>',
        '<text x="14" y="19" class="lbs" fill="#55284C">Pascal’s Triangle (rows 0–6)</text>',
        # Symmetry dashed vertical line
        f'<line x1="{cx}" y1="18" x2="{cx}" y2="{y0 + 6 * dy + 13}" stroke="#7A3B6E" stroke-width="1.0" stroke-dasharray="3,3" opacity="0.55"/>',
    ]

    # Hockey-stick: C(2,2), C(3,2), C(4,2), C(5,2) -> C(6,3)
    def pos(n, r):
        return (cx + (r - n / 2.0) * dx, y0 + n * dy)

    hs_chain = [(2, 2), (3, 2), (4, 2), (5, 2)]
    hs_sum = (6, 3)

    # Draw hockey-stick background ribbon
    pts = [pos(n, r) for n, r in hs_chain + [hs_sum]]
    path_d = f'M {pts[0][0]:.1f} {pts[0][1]:.1f} ' + ' '.join(f'L {x:.1f} {y:.1f}' for x, y in pts[1:])
    elems.append(f'<path d="{path_d}" fill="none" stroke="#A4452C" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.16"/>')
    elems.append(f'<path d="{path_d}" fill="none" stroke="#A4452C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>')

    for n in range(7):
        x_row, y_row = 14, y0 + n * dy
        elems.append(f'<text x="{x_row}" y="{y_row + 3.5}" class="lbs" fill="#7A3B6E">n={n}</text>')
        for r in range(n + 1):
            x, y = pos(n, r)
            val = math.comb(n, r)
            if (n, r) == hs_sum:
                elems.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="10.2" fill="#A4452C" stroke="#7A2E1A" stroke-width="1.1"/>')
                elems.append(f'<text x="{x:.1f}" y="{y + 3.5:.1f}" font-size="8.8" font-weight="bold" fill="#FFFFFF" text-anchor="middle">{val}</text>')
            elif (n, r) in hs_chain:
                elems.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9.6" fill="#FDECE6" stroke="#A4452C" stroke-width="1.2"/>')
                elems.append(f'<text x="{x:.1f}" y="{y + 3.5:.1f}" font-size="8.6" font-weight="bold" fill="#8C331D" text-anchor="middle">{val}</text>')
            else:
                elems.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8.8" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="0.9"/>')
                elems.append(f'<text x="{x:.1f}" y="{y + 3.3:.1f}" font-size="8.2" font-weight="600" fill="#3B1D35" text-anchor="middle">{val}</text>')

    # Legend note at bottom
    elems.append('<text x="152" y="182" class="lbs" text-anchor="middle" fill="#8C331D">Hockey stick: 1 + 3 + 6 + 10 = 20  ·  Symmetric: C(n,r) = C(n,n−r)</text>')
    return '<svg viewBox="0 0 304 194" role="img" aria-label="Pascal triangle rows 0 to 6 with hockey stick and symmetry highlighted">' + ''.join(elems) + '</svg>'


def make_coeff_symmetry_plot() -> str:
    """Bar chart of C(10, r) showing symmetry and middle peak."""
    pc = PlotCanvas(theme='plum', width_in=3.55, height_in=2.1, xlabel='r', ylabel='C(10, r)')
    ax = pc.ax
    rs = np.arange(0, 11)
    vals = np.array([math.comb(10, int(r)) for r in rs])
    colors = ['#A4452C' if r == 5 else '#7A3B6E' for r in rs]
    bars = ax.bar(rs, vals, width=0.68, color=colors, edgecolor='#55284C', linewidth=0.6, alpha=0.88, zorder=3)
    ax.set_xticks(rs)
    ax.set_ylim(0, 315)
    ax.set_xlim(-0.7, 10.7)
    ax.set_yticks([0, 120, 252])
    ax.grid(axis='y', color='#DFD2DC', lw=0.6, ls='--', zorder=0)
    # Peak label
    ax.text(5, 263, 'Max = 252', ha='center', va='bottom', fontsize=7.2, fontweight='bold', color='#A4452C')
    # Symmetric pair callout with crisp white pill behind text
    ax.annotate('C(10,3) = C(10,7) = 120', xy=(3, 122), xytext=(5, 168),
                ha='center', fontsize=6.0, color='#55284C', fontweight='bold',
                bbox=dict(boxstyle='round,pad=0.25', facecolor='#FFFFFF', edgecolor='#7A3B6E', lw=0.7, alpha=0.96),
                arrowprops=dict(arrowstyle='->', color='#55284C', lw=0.8), zorder=6)
    ax.annotate('', xy=(7, 122), xytext=(6.2, 163),
                arrowprops=dict(arrowstyle='->', color='#55284C', lw=0.8), zorder=5)
    # Pair labels for outer small bars
    for r in [0, 10]:
        ax.text(r, vals[r] + 7, '1', ha='center', va='bottom', fontsize=6.0, color='#55284C')
    for r in [1, 9]:
        ax.text(r, vals[r] + 7, '10', ha='center', va='bottom', fontsize=6.0, color='#55284C')
    return pc.to_svg(aria_label='Bar chart of binomial coefficients C(10, r) showing symmetry and peak at r = 5')


def make_greatest_term_plot() -> str:
    """Bar chart of terms T_{r+1} of (1 + 2/3)^8 showing rise, peak at r=3, and fall."""
    pc = PlotCanvas(theme='plum', width_in=3.4, height_in=1.95, xlabel='r  (term Tᵣ₊₁)', ylabel='Term value Tᵣ₊₁')
    ax = pc.ax
    n = 8
    x = 2.0 / 3.0
    rs = np.arange(0, n + 1)
    vals = np.array([math.comb(n, int(r)) * (x ** int(r)) for r in rs])
    r_max = int(math.floor((n + 1) * x / (1 + x)))  # floor(3.6) = 3
    colors = ['#A4452C' if r == r_max else '#7A3B6E' for r in rs]
    ax.bar(rs, vals, width=0.66, color=colors, edgecolor='#55284C', linewidth=0.6, alpha=0.88, zorder=3)
    ax.plot(rs, vals, color='#55284C', lw=1.1, ls='--', marker='o', markersize=3.2, zorder=4)
    ax.set_xticks(rs)
    ax.set_xlim(-0.7, n + 0.7)
    ax.set_ylim(0, 22.8)
    ax.set_yticks([0, 5, 10, 15])
    ax.grid(axis='y', color='#DFD2DC', lw=0.6, ls='--', zorder=0)
    ax.text(r_max, vals[r_max] + 0.65, f'T₄ ≈ {vals[r_max]:.1f}', ha='center', va='bottom', fontsize=6.8, fontweight='bold', color='#A4452C')
    ax.text(0.15, 14.5, 'Tᵣ₊₁/Tᵣ > 1', fontsize=6.2, color='#55284C', fontweight='bold')
    ax.text(5.1, 14.5, 'Tᵣ₊₁/Tᵣ < 1', fontsize=6.2, color='#55284C', fontweight='bold')
    ax.axvline(r_max + 0.5, color='#A4452C', ls=':', lw=1.1, zorder=2)
    return pc.to_svg(aria_label='Greatest term profile for (1 + 2/3)^8 peaking at r = 3 (term T4)')


def make_mod_flow() -> str:
    """Clean SVG flow diagram for remainder / mod-arithmetic workflow."""
    return '''<svg viewBox="0 0 340 88" role="img" aria-label="Remainder calculation flow using modular arithmetic">
  <rect x="3" y="3" width="334" height="82" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <text x="170" y="16" class="lbs" text-anchor="middle" fill="#55284C">Modular Reduction Workflow for aⁿ mod m</text>
  <rect x="12" y="25" width="64" height="34" rx="5" fill="#7A3B6E" stroke="#55284C" stroke-width="1.0"/>
  <text x="44" y="40" font-size="8.2" font-weight="bold" fill="#FFFFFF" text-anchor="middle">aⁿ mod m</text>
  <text x="44" y="51" font-size="6.8" fill="#F1E5EE" text-anchor="middle">target</text>

  <line x1="76" y1="42" x2="91" y2="42" stroke="#55284C" stroke-width="1.3"/>
  <polygon points="93,42 88,39 88,45" fill="#55284C"/>

  <rect x="93" y="25" width="72" height="34" rx="5" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.1"/>
  <text x="129" y="39" font-size="7.8" font-weight="bold" fill="#3B1D35" text-anchor="middle">Find small k</text>
  <text x="129" y="51" font-size="7.0" fill="#55284C" text-anchor="middle">aᵏ ≡ ±1 (mod m)</text>

  <line x1="165" y1="42" x2="180" y2="42" stroke="#55284C" stroke-width="1.3"/>
  <polygon points="182,42 177,39 177,45" fill="#55284C"/>

  <rect x="182" y="25" width="68" height="34" rx="5" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.1"/>
  <text x="216" y="39" font-size="7.8" font-weight="bold" fill="#3B1D35" text-anchor="middle">n = qk + s</text>
  <text x="216" y="51" font-size="7.0" fill="#55284C" text-anchor="middle">(±1)ᵍ · aˢ</text>

  <line x1="250" y1="42" x2="265" y2="42" stroke="#55284C" stroke-width="1.3"/>
  <polygon points="267,42 262,39 262,45" fill="#55284C"/>

  <rect x="267" y="25" width="60" height="34" rx="5" fill="#A4452C" stroke="#7A2E1A" stroke-width="1.0"/>
  <text x="297" y="39" font-size="8.0" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Rem r</text>
  <text x="297" y="51" font-size="6.9" fill="#FDECE6" text-anchor="middle">0 ≤ r &lt; m</text>

  <text x="170" y="75" class="lbs" text-anchor="middle" fill="#8C331D">If &lt; 0, add m (−2 mod 7 → 5)  ·  7² ≡ 1 (mod 48) ⇒ 7¹⁰⁰ ≡ 1</text>
</svg>'''


def make_surd_conjugate() -> str:
    """Visual pairing of (a + √b)^n with its conjugate (a − √b)^n."""
    return '''<svg viewBox="0 0 340 88" role="img" aria-label="Pairing (a + √b)^n and its conjugate (a - √b)^n to cancel odd surd powers">
  <rect x="3" y="3" width="334" height="82" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <rect x="14" y="11" width="136" height="30" rx="5" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.1"/>
  <text x="82" y="24" class="lbb" text-anchor="middle" font-size="8.2">(a + √b)ⁿ = I + f</text>
  <text x="82" y="35" class="lbs" text-anchor="middle" fill="#55284C">I ∈ ℤ,  0 ≤ f &lt; 1</text>

  <rect x="190" y="11" width="136" height="30" rx="5" fill="#FDECE6" stroke="#A4452C" stroke-width="1.1"/>
  <text x="258" y="24" class="lbb" text-anchor="middle" font-size="8.2" fill="#8C331D">(a − √b)ⁿ = f′</text>
  <text x="258" y="35" class="lbs" text-anchor="middle" fill="#8C331D">when 0 &lt; a − √b &lt; 1</text>

  <text x="170" y="30" font-size="12" font-weight="bold" fill="#55284C" text-anchor="middle">+</text>

  <rect x="32" y="47" width="276" height="20" rx="4" fill="#7A3B6E" stroke="#55284C" stroke-width="1.0"/>
  <text x="170" y="60.5" font-size="8.2" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Sum = 2[C₀aⁿ + C₂aⁿ⁻²b + …] = Even Integer</text>

  <text x="170" y="78" class="lbs" text-anchor="middle" fill="#3B1D35">0 &lt; f + f′ &lt; 2  and  f + f′ ∈ ℤ  ⇒  f + f′ = 1  ⇒  I is odd</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    pascal_tri = make_pascal_triangle()
    coeff_sym = make_coeff_symmetry_plot()
    greatest_term = make_greatest_term_plot()
    mod_flow = make_mod_flow()
    surd_conj = make_surd_conjugate()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-binomial-theorem.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_bt_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const pascalTriangle = fig({js_str(pascal_tri)}, String.raw`Pascal’s triangle: symmetry $C(n,r)=C(n,n-r)$ and hockey stick $\\sum_{{r=2}}^{{5}}\\binom{{r}}{{2}}=\\binom{{6}}{{3}}$`)\n")
        f.write(f"export const coeffSymmetryPlot = fig({js_str(coeff_sym)}, String.raw`$\\binom{{10}}{{r}}$ profile: symmetric bell peaking at middle index $r=5$ ($252$)`)\n")
        f.write(f"export const greatestTermPlot = fig({js_str(greatest_term)}, String.raw`$(1+\\tfrac{{2}}{{3}})^8$: peak at $r=\\lfloor\\tfrac{{9\\cdot 2/3}}{{1+2/3}}\\rfloor=3$, giving $T_4\\approx 16.6$`)\n")
        f.write(f"export const modFlow = fig({js_str(mod_flow)}, String.raw`Modular shortcut: reduce $a^k\\equiv\\pm 1\\pmod m$ before raising to $n$`)\n")
        f.write(f"export const surdConjugate = fig({js_str(surd_conj)}, String.raw`Odd surd powers cancel when adding the conjugate $(a-\\sqrt b)^n$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
