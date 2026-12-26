#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 12:
Vector Algebra.
Outputs: tools/notes/sheets/figs/math-vector-algebra.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('B', 'Basics & Algebra\nComponents · Unit\nSection · Collinear', highlight=True)
    f.node('D', 'Dot Product\nAngle · Projection\n|a ± b|² Laws')
    f.node('X', 'Cross Product\nArea · Unit Normal\nLagrange Identity', highlight=True)
    f.node('S', 'Box Product [a b c]\nVolume · Coplanar\n3×3 Determinant')
    f.node('V', 'Vector Triple\nBAC−CAB Rule\nVector Equations')
    f.edge('B', 'D', 'scalar')
    f.edge('B', 'X', 'normal')
    f.edge('D', 'S', 'a·(b×c)')
    f.edge('X', 'S', 'b×c')
    f.edge('X', 'V', 'a×(b×c)')
    return f.to_svg(aria_label='Chapter concept map: Basics to Triple Products')


def make_projection_fig() -> str:
    return '''<svg viewBox="0 0 280 158" role="img" aria-label="Projection of vector a onto vector b forming a right triangle">
  <defs>
    <marker id="va-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
    <marker id="va-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#A4452C"/>
    </marker>
    <marker id="va-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#55284C"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="272" height="150" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Shaded right triangle -->
  <polygon points="32,118 168,118 168,36" fill="#7A3B6E" fill-opacity="0.09"/>
  <!-- Highlighted scalar projection OM -->
  <line x1="32" y1="118" x2="168" y2="118" stroke="#A4452C" stroke-width="3.2" stroke-linecap="round"/>
  <!-- Base vector b -->
  <line x1="32" y1="118" x2="250" y2="118" stroke="#55284C" stroke-width="1.9" marker-end="url(#va-arr-d)"/>
  <!-- Perpendicular drop AM -->
  <line x1="168" y1="36" x2="168" y2="118" stroke="#7A3B6E" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- Right angle marker at M -->
  <polyline points="158,118 158,108 168,108" fill="none" stroke="#55284C" stroke-width="1.2"/>
  <!-- Vector a -->
  <line x1="32" y1="118" x2="166" y2="37" stroke="#7A3B6E" stroke-width="2.2" marker-end="url(#va-arr-p)"/>
  <!-- Angle theta arc -->
  <path d="M 68,118 A 36,36 0 0 0 62.7,99.4" fill="none" stroke="#A4452C" stroke-width="1.4"/>
  <text x="73" y="109" class="lbb" fill="#A4452C">θ</text>
  <!-- Points -->
  <circle cx="32" cy="118" r="3" fill="#55284C"/>
  <circle cx="168" cy="118" r="3" fill="#A4452C"/>
  <circle cx="168" cy="36" r="3" fill="#7A3B6E"/>
  <!-- Labels -->
  <text x="20" y="128" class="lbb">O</text>
  <text x="168" y="25" class="lbb" text-anchor="middle">A</text>
  <text x="168" y="132" class="lbs" text-anchor="middle">M</text>
  <text x="254" y="122" class="lbb" fill="#55284C">b</text>
  <text x="86" y="64" class="lbb" fill="#7A3B6E">a</text>
  <text x="176" y="81" class="lbs" fill="#55284C">|a| sin θ</text>
  <!-- Projection bracket -->
  <path d="M 32,126 L 32,131 L 96,131 L 100,136 L 104,131 L 168,131 L 168,126" fill="none" stroke="#A4452C" stroke-width="1"/>
  <text x="100" y="147" class="lb" text-anchor="middle" fill="#A4452C">OM = |a| cos θ = (a·b) / |b|</text>
</svg>'''


def make_area_fig() -> str:
    return '''<svg viewBox="0 0 280 158" role="img" aria-label="Parallelogram with sides a and b, diagonals d1 and d2, and shaded triangle ABC">
  <defs>
    <marker id="va-ar-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
    <marker id="va-ar-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#A4452C"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="272" height="150" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Full parallelogram subtle fill -->
  <polygon points="36,120 184,120 236,38 88,38" fill="#F1E5EE" fill-opacity="0.55" stroke="#7A3B6E" stroke-width="1.2"/>
  <!-- Shaded half triangle ABC -->
  <polygon points="36,120 184,120 236,38" fill="#7A3B6E" fill-opacity="0.16"/>
  <!-- Altitude from D to AB -->
  <line x1="88" y1="38" x2="88" y2="120" stroke="#55284C" stroke-width="1.2" stroke-dasharray="3,3"/>
  <polyline points="88,111 97,111 97,120" fill="none" stroke="#55284C" stroke-width="1.1"/>
  <text x="94" y="84" class="lbs" fill="#55284C">h = |b| sin θ</text>
  <!-- Diagonals dashed -->
  <line x1="36" y1="120" x2="236" y2="38" stroke="#4B47B0" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="184" y1="120" x2="88" y2="38" stroke="#B03A5B" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- Adjacent side vectors -->
  <line x1="36" y1="120" x2="181" y2="120" stroke="#7A3B6E" stroke-width="2.2" marker-end="url(#va-ar-p)"/>
  <line x1="36" y1="120" x2="86" y2="41" stroke="#A4452C" stroke-width="2.2" marker-end="url(#va-ar-a)"/>
  <!-- Angle theta -->
  <path d="M 60,120 A 24,24 0 0 0 49,99.5" fill="none" stroke="#A4452C" stroke-width="1.2"/>
  <text x="61" y="109" class="lbs" fill="#A4452C">θ</text>
  <!-- Vertex labels -->
  <text x="23" y="124" class="lbb">A</text>
  <text x="190" y="124" class="lbb">B</text>
  <text x="242" y="40" class="lbb">C</text>
  <text x="76" y="34" class="lbb">D</text>
  <!-- Vector labels -->
  <text x="128" y="135" class="lbb" fill="#7A3B6E" text-anchor="middle">a</text>
  <text x="48" y="74" class="lbb" fill="#A4452C">b</text>
  <text x="170" y="64" class="lbs" fill="#4B47B0">d₁ = a + b</text>
  <text x="148" y="100" class="lbs" fill="#B03A5B">d₂ = b − a</text>
  <!-- Bottom summary -->
  <text x="140" y="149" class="lbs" text-anchor="middle" fill="#55284C">Area(ABCD) = |a×b| = ½|d₁×d₂|  ·  ΔABC = ½|AB×AC|</text>
</svg>'''


def make_rhr_fig() -> str:
    return '''<svg viewBox="0 0 180 158" role="img" aria-label="Right-hand rule cyclic diagram for unit vectors i, j, k">
  <defs>
    <marker id="va-cyc" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="172" height="150" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Clockwise arcs -->
  <path d="M 107,38 A 48,48 0 0 1 135,92" fill="none" stroke="#7A3B6E" stroke-width="2" marker-end="url(#va-cyc)"/>
  <path d="M 121,116 A 48,48 0 0 1 59,116" fill="none" stroke="#7A3B6E" stroke-width="2" marker-end="url(#va-cyc)"/>
  <path d="M 45,92 A 48,48 0 0 1 73,38" fill="none" stroke="#7A3B6E" stroke-width="2" marker-end="url(#va-cyc)"/>
  <!-- Nodes -->
  <circle cx="90" cy="34" r="15" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.6"/>
  <circle cx="133" cy="108" r="15" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.6"/>
  <circle cx="47" cy="108" r="15" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.6"/>
  <text x="90" y="39" class="lbb" text-anchor="middle" fill="#55284C">î</text>
  <text x="133" y="113" class="lbb" text-anchor="middle" fill="#55284C">ĵ</text>
  <text x="47" y="113" class="lbb" text-anchor="middle" fill="#55284C">k̂</text>
  <!-- Center note -->
  <text x="90" y="79" class="lbs" text-anchor="middle" fill="#7A3B6E">Clockwise</text>
  <text x="90" y="92" class="lbb" text-anchor="middle" fill="#A4452C">(+)</text>
  <!-- Bottom legend -->
  <text x="90" y="140" class="lbs" text-anchor="middle" fill="#55284C">î×ĵ = k̂ · ĵ×k̂ = î · k̂×î = ĵ</text>
  <text x="90" y="150" class="lbs" text-anchor="middle" fill="#A4452C">Reverse order flips sign (−)</text>
</svg>'''


def make_stp_fig() -> str:
    return '''<svg viewBox="0 0 280 176" role="img" aria-label="Parallelepiped spanned by vectors a, b, c showing scalar triple product as volume">
  <defs>
    <marker id="va-stp-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
    <marker id="va-stp-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#A4452C"/>
    </marker>
    <marker id="va-stp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#4B47B0"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="272" height="168" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Base parallelogram O-B-BC-C shaded -->
  <polygon points="48,132 162,132 204,104 90,104" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="0.9"/>
  <!-- Back dashed edges of parallelepiped -->
  <line x1="90" y1="104" x2="124" y2="26" stroke="#55284C" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="90" y1="104" x2="204" y2="104" stroke="#55284C" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="204" y1="104" x2="238" y2="26" stroke="#55284C" stroke-width="1.1" stroke-dasharray="3,3"/>
  <!-- Top face -->
  <polygon points="82,54 196,54 238,26 124,26" fill="#F1E5EE" fill-opacity="0.45" stroke="#7A3B6E" stroke-width="1.2"/>
  <!-- Front vertical/slanted edges -->
  <line x1="162" y1="132" x2="196" y2="54" stroke="#7A3B6E" stroke-width="1.2"/>
  <line x1="48" y1="132" x2="162" y2="132" stroke="#7A3B6E" stroke-width="1.2"/>
  <!-- Vertical normal n = b x c -->
  <line x1="48" y1="132" x2="48" y2="30" stroke="#4B47B0" stroke-width="1.9" marker-end="url(#va-stp-b)"/>
  <!-- Height projection line from top tip of a to normal -->
  <line x1="82" y1="54" x2="48" y2="54" stroke="#4B47B0" stroke-width="1.2" stroke-dasharray="3,2"/>
  <polyline points="48,62 56,62 56,54" fill="none" stroke="#4B47B0" stroke-width="1"/>
  <!-- Angle phi arc -->
  <path d="M 48,96 A 36,36 0 0 1 62.3,99" fill="none" stroke="#A4452C" stroke-width="1.3"/>
  <text x="53" y="91" class="lbs" fill="#A4452C">φ</text>
  <!-- Edge vectors a, b, c -->
  <line x1="48" y1="132" x2="81" y2="56" stroke="#A4452C" stroke-width="2.2" marker-end="url(#va-stp-a)"/>
  <line x1="48" y1="132" x2="160" y2="132" stroke="#7A3B6E" stroke-width="2.2" marker-end="url(#va-stp-p)"/>
  <line x1="48" y1="132" x2="88" y2="105" stroke="#55284C" stroke-width="2" marker-end="url(#va-stp-p)"/>
  <!-- Origin dot -->
  <circle cx="48" cy="132" r="2.8" fill="#55284C"/>
  <!-- Labels -->
  <text x="38" y="138" class="lbb">O</text>
  <text x="72" y="88" class="lbb" fill="#A4452C">a</text>
  <text x="112" y="145" class="lbb" fill="#7A3B6E">b</text>
  <text x="78" y="118" class="lbb" fill="#55284C">c</text>
  <text x="20" y="34" class="lbs" fill="#4B47B0">b×c</text>
  <text x="15" y="72" class="lbs" fill="#4B47B0">h</text>
  <text x="142" y="121" class="lbs" text-anchor="middle" fill="#55284C">Base = |b×c|</text>
  <text x="140" y="164" class="lbs" text-anchor="middle" fill="#55284C">V = |[a b c]|  ·  Tetrahedron = (1/6)|[a b c]|</text>
</svg>'''


def make_vtp_fig() -> str:
    return '''<svg viewBox="0 0 280 176" role="img" aria-label="Vector triple product a cross (b cross c) lies in the plane of b and c and is perpendicular to a">
  <defs>
    <marker id="va-vtp-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7A3B6E"/>
    </marker>
    <marker id="va-vtp-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#A4452C"/>
    </marker>
    <marker id="va-vtp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#4B47B0"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="272" height="168" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Plane of b and c -->
  <polygon points="22,126 206,126 258,84 74,84" fill="#F1E5EE" fill-opacity="0.78" stroke="#7A3B6E" stroke-width="1.3"/>
  <text x="206" y="98" class="lbs" text-anchor="middle" fill="#55284C">Plane of b, c</text>
  <!-- Origin O -->
  <circle cx="116" cy="106" r="2.8" fill="#55284C"/>
  <text x="106" y="119" class="lbb">O</text>
  <!-- Normal n = b x c -->
  <line x1="116" y1="106" x2="116" y2="26" stroke="#4B47B0" stroke-width="1.9" marker-end="url(#va-vtp-b)"/>
  <polyline points="116,97 125,97 125,106" fill="none" stroke="#4B47B0" stroke-width="1"/>
  <text x="122" y="32" class="lbs" fill="#4B47B0">n = b×c ⊥ plane</text>
  <!-- Vectors b and c inside the plane -->
  <line x1="116" y1="106" x2="210" y2="110" stroke="#7A3B6E" stroke-width="2" marker-end="url(#va-vtp-p)"/>
  <text x="216" y="114" class="lbb" fill="#7A3B6E">b</text>
  <line x1="116" y1="106" x2="162" y2="88" stroke="#7A3B6E" stroke-width="2" marker-end="url(#va-vtp-p)"/>
  <text x="167" y="90" class="lbb" fill="#7A3B6E">c</text>
  <!-- Vector a in 3D space -->
  <line x1="116" y1="106" x2="62" y2="40" stroke="#55284C" stroke-width="2.1" marker-end="url(#va-vtp-p)"/>
  <text x="48" y="40" class="lbb" fill="#55284C">a</text>
  <!-- Resultant v = a x (b x c) lying inside the plane -->
  <line x1="116" y1="106" x2="48" y2="115" stroke="#A4452C" stroke-width="2.4" marker-end="url(#va-vtp-a)"/>
  <text x="40" y="112" class="lbb" fill="#A4452C" text-anchor="end">v</text>
  <!-- Right angle symbol between a and v -->
  <path d="M 103,108 L 98,98 L 109,96" fill="none" stroke="#A4452C" stroke-width="1.2"/>
  <!-- Bottom summary (generous vertical gap) -->
  <text x="140" y="146" class="lbs" text-anchor="middle" fill="#A4452C">v = a×(b×c) = (a·c)b − (a·b)c</text>
  <text x="140" y="164" class="lbs" text-anchor="middle" fill="#55284C">Coplanar with b, c  ·  Perpendicular to a and n</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    projection_fig = make_projection_fig()
    area_fig = make_area_fig()
    rhr_fig = make_rhr_fig()
    stp_fig = make_stp_fig()
    vtp_fig = make_vtp_fig()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-vector-algebra.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_va_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const projectionFig = fig({js_str(projection_fig)}, String.raw`Scalar projection divides by $|\\vec b|$; vector projection points along $\\hat b$`)\n")
        f.write(f"export const areaFig = fig({js_str(area_fig)}, String.raw`Parallelogram area: $|\\vec a\\times\\vec b|$ from sides, $\\tfrac{{1}}{{2}}|\\vec d_1\\times\\vec d_2|$ from diagonals`)\n")
        f.write(f"export const rhrFig = fig({js_str(rhr_fig)}, String.raw`Right-hand rule cycle: clockwise $+$, reverse $-$`)\n")
        f.write(f"export const stpFig = fig({js_str(stp_fig)}, String.raw`Box product $[\\vec a\\,\\vec b\\,\\vec c]=\\vec a\\cdot(\\vec b\\times\\vec c)$ equals signed parallelepiped volume`)\n")
        f.write(f"export const vtpFig = fig({js_str(vtp_fig)}, String.raw`Vector triple product $\\vec a\\times(\\vec b\\times\\vec c)$ stays in the plane of $\\vec b,\\vec c$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
