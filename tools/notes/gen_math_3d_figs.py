#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 11:
Three-Dimensional Geometry.
Outputs: tools/notes/sheets/figs/math-three-d-geometry.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('P', 'Points & Section\nDistance · Centroid')
    f.node('DC', 'DCs & DRs\nl²+m²+n² = 1\nAngle between lines', highlight=True)
    f.node('L', 'Lines in Space\nr = a + λb\nCartesian & 2-point', highlight=True)
    f.node('FI', 'Foot & Image\nPF · b = 0\nP′ = 2F − P')
    f.node('SD', 'Skew & Coplanar\nSD = |(a₂−a₁)·(b₁×b₂)|', highlight=True)
    f.node('PL', 'Planes (Legacy)\nr · n̂ = p\nSyllabus* flagged')
    f.edge('P', 'DC', 'DRs = Q − P')
    f.edge('DC', 'L', 'direction b')
    f.edge('L', 'FI', 'parametric F(λ)')
    f.edge('L', 'SD', 'two lines')
    f.edge('FI', 'PL', 'normal n')
    return f.to_svg(aria_label='Chapter concept map: Points and DCs to Lines, Foot/Image, Skew Lines and Planes')


def make_dc_axes() -> str:
    return '''<svg viewBox="0 0 280 185" role="img" aria-label="Direction cosines l, m, n as cosines of angles alpha, beta, gamma with 3D coordinate axes">
  <defs>
    <marker id="arr3d" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#55284C"/>
    </marker>
    <marker id="arrVec" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#A4452C"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="272" height="177" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <!-- 3D Axes from origin O(110, 122) -->
  <line x1="110" y1="122" x2="110" y2="20" stroke="#55284C" stroke-width="1.4" marker-end="url(#arr3d)"/>
  <line x1="110" y1="122" x2="232" y2="122" stroke="#55284C" stroke-width="1.4" marker-end="url(#arr3d)"/>
  <line x1="110" y1="122" x2="46" y2="164" stroke="#55284C" stroke-width="1.4" marker-end="url(#arr3d)"/>
  <text x="118" y="25" class="lbb">z</text>
  <text x="236" y="125" class="lbb">y</text>
  <text x="36" y="170" class="lbb">x</text>
  <text x="100" y="120" class="lb" text-anchor="end">O</text>

  <!-- Projection box edges for P(192, 58) -->
  <!-- Base corner B(192,140), X-proj(82,140), Y-proj(192,122), Z-proj(110,58) -->
  <line x1="82" y1="140" x2="164" y2="140" stroke="#7A3B6E" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.7"/>
  <line x1="192" y1="122" x2="164" y2="140" stroke="#7A3B6E" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.7"/>
  <line x1="164" y1="140" x2="164" y2="66" stroke="#7A3B6E" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.7"/>
  <line x1="110" y1="58" x2="164" y2="66" stroke="#7A3B6E" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.7"/>
  <line x1="110" y1="122" x2="164" y2="140" stroke="#7A3B6E" stroke-width="0.8" stroke-dasharray="2,3" opacity="0.5"/>

  <!-- Vector OP -->
  <line x1="110" y1="122" x2="164" y2="66" stroke="#A4452C" stroke-width="2.1" marker-end="url(#arrVec)"/>
  <circle cx="164" cy="66" r="3.2" fill="#A4452C"/>
  <text x="172" y="64" class="lbb" fill="#A4452C">P(x, y, z)</text>
  <text x="148" y="96" class="lb" fill="#A4452C">r</text>

  <!-- Projection feet -->
  <circle cx="82" cy="140" r="2.2" fill="#7A3B6E"/>
  <circle cx="192" cy="122" r="2.2" fill="#7A3B6E"/>
  <circle cx="110" cy="58" r="2.2" fill="#7A3B6E"/>
  <text x="80" y="153" class="lbs" text-anchor="middle">x = lr</text>
  <text x="192" y="114" class="lbs" text-anchor="middle">y = mr</text>
  <text x="103" y="57" class="lbs" text-anchor="end">z = nr</text>

  <!-- Angle arcs for alpha, beta, gamma -->
  <path d="M 110,94 A 28,28 0 0,1 129,102" fill="none" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="121" y="88" class="lbs">γ</text>
  <path d="M 136,122 A 26,26 0 0,0 128,104" fill="none" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="141" y="114" class="lbs">β</text>
  <path d="M 90,135 A 24,24 0 0,1 122,109" fill="none" stroke="#B03A5B" stroke-width="1.1"/>
  <text x="95" y="109" class="lbs">α</text>

  <!-- Formula badge -->
  <rect x="176" y="16" width="90" height="36" rx="4" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="0.9"/>
  <text x="221" y="30" class="lbs" text-anchor="middle">l = cos α, m = cos β</text>
  <text x="221" y="43" class="lbs" text-anchor="middle">n = cos γ, Σl² = 1</text>
</svg>'''


def make_skew_lines() -> str:
    return '''<svg viewBox="0 0 295 178" role="img" aria-label="Two skew lines L1 and L2 with shortest distance segment and projection of a2 minus a1 onto b1 cross b2">
  <defs>
    <marker id="arrL" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#7A3B6E"/>
    </marker>
    <marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#A4452C"/>
    </marker>
    <marker id="arrN" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#4B47B0"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="287" height="170" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <!-- Upper translucent plane containing L1 -->
  <polygon points="34,54 226,34 268,68 76,88" fill="#F1E5EE" fill-opacity="0.55" stroke="#7A3B6E" stroke-width="0.8" stroke-dasharray="3,2"/>
  <!-- Lower translucent plane containing L2 -->
  <polygon points="34,132 226,112 268,146 76,166" fill="#ECEBF7" fill-opacity="0.55" stroke="#4B47B0" stroke-width="0.8" stroke-dasharray="3,2"/>

  <!-- Line L1 in upper plane -->
  <line x1="56" y1="68" x2="246" y2="52" stroke="#7A3B6E" stroke-width="2.0" marker-end="url(#arrL)"/>
  <text x="252" y="54" class="lbb" fill="#7A3B6E">L₁</text>
  <text x="192" y="47" class="lbs" fill="#55284C">b₁</text>

  <!-- Line L2 in lower plane (skew direction) -->
  <line x1="88" y1="154" x2="224" y2="118" stroke="#55284C" stroke-width="2.0" marker-end="url(#arrL)"/>
  <text x="230" y="121" class="lbb" fill="#55284C">L₂</text>
  <text x="178" y="141" class="lbs" fill="#55284C">b₂</text>

  <!-- Points A1 on L1 and A2 on L2 -->
  <circle cx="96" cy="65" r="3" fill="#7A3B6E"/>
  <text x="90" y="57" class="lbs" text-anchor="end">A₁(a₁)</text>
  <circle cx="192" cy="127" r="3" fill="#55284C"/>
  <text x="198" y="138" class="lbs">A₂(a₂)</text>

  <!-- Vector a2 - a1 -->
  <line x1="96" y1="65" x2="190" y2="126" stroke="#A4452C" stroke-width="1.4" stroke-dasharray="4,2" marker-end="url(#arrR)"/>
  <text x="162" y="96" class="lbs" fill="#A4452C">a₂ − a₁</text>

  <!-- Common perpendicular SD segment -->
  <circle cx="132" cy="62" r="2.8" fill="#4B47B0"/>
  <circle cx="132" cy="142" r="2.8" fill="#4B47B0"/>
  <line x1="132" y1="62" x2="132" y2="142" stroke="#4B47B0" stroke-width="2.1"/>
  <!-- Right angle ticks -->
  <polyline points="132,70 140,70 140,61" fill="none" stroke="#4B47B0" stroke-width="1.0"/>
  <polyline points="132,134 140,132 140,140" fill="none" stroke="#4B47B0" stroke-width="1.0"/>
  <text x="125" y="106" class="lbb" fill="#4B47B0" text-anchor="end">SD</text>

  <!-- Normal direction arrow b1 x b2 -->
  <line x1="42" y1="126" x2="42" y2="82" stroke="#4B47B0" stroke-width="1.5" marker-end="url(#arrN)"/>
  <text x="16" y="75" class="lbs" fill="#4B47B0" text-anchor="start">n̂ ∥ b₁×b₂</text>

  <text x="150" y="21" class="lbs" text-anchor="middle" fill="#55284C">SD = |proj of (a₂ − a₁) onto (b₁ × b₂)|</text>
</svg>'''


def make_foot_image_line() -> str:
    return '''<svg viewBox="0 0 265 162" role="img" aria-label="Point P, foot of perpendicular F on line L, and image P prime with midpoint property">
  <defs>
    <marker id="arrLn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#7A3B6E"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="257" height="154" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <!-- Line L -->
  <line x1="20" y1="84" x2="244" y2="84" stroke="#7A3B6E" stroke-width="2.1" marker-end="url(#arrLn)"/>
  <text x="247" y="88" class="lbb" fill="#7A3B6E">L</text>
  <text x="206" y="76" class="lbs" fill="#55284C">dir: b</text>

  <!-- Known point A on line -->
  <circle cx="56" cy="84" r="3" fill="#7A3B6E"/>
  <text x="56" y="99" class="lbs" text-anchor="middle">A(a)</text>

  <!-- Foot F, Point P, Image P' -->
  <line x1="142" y1="30" x2="142" y2="138" stroke="#A4452C" stroke-width="1.6" stroke-dasharray="4,3"/>
  <circle cx="142" cy="30" r="3.4" fill="#A4452C"/>
  <circle cx="142" cy="84" r="3.4" fill="#4B47B0"/>
  <circle cx="142" cy="138" r="3.4" fill="#55284C"/>

  <!-- Right-angle symbol at F -->
  <polyline points="142,74 152,74 152,84" fill="none" stroke="#4B47B0" stroke-width="1.1"/>

  <!-- Equal tick marks for PF = FP' -->
  <line x1="138" y1="56" x2="146" y2="56" stroke="#A4452C" stroke-width="1.2"/>
  <line x1="138" y1="112" x2="146" y2="112" stroke="#A4452C" stroke-width="1.2"/>

  <!-- Vector AP for cross-product distance -->
  <line x1="56" y1="84" x2="139" y2="32" stroke="#55284C" stroke-width="1.1" stroke-dasharray="2,2"/>
  <text x="86" y="54" class="lbs" fill="#55284C">p − a</text>

  <!-- Labels -->
  <text x="150" y="33" class="lbb" fill="#A4452C">P(p)</text>
  <text x="156" y="98" class="lbb" fill="#4B47B0">F = a + λb (foot)</text>
  <text x="150" y="142" class="lbb" fill="#55284C">P′ = 2F − P (image)</text>
  <text x="134" y="61" class="lbs" fill="#A4452C" text-anchor="end">d</text>
  <text x="134" y="117" class="lbs" fill="#55284C" text-anchor="end">d</text>
  <text x="64" y="138" class="lbs" fill="#4B47B0" text-anchor="middle">PF · b = 0</text>
</svg>'''


def make_foot_image_plane() -> str:
    return '''<svg viewBox="0 0 265 162" role="img" aria-label="Point P, foot of perpendicular F on plane pi, normal vector n, and image P prime">
  <defs>
    <marker id="arrPn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L7,4 L0,7 z" fill="#4B47B0"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="257" height="154" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <!-- Plane parallelogram -->
  <polygon points="22,102 204,64 244,96 62,134" fill="#F1E5EE" fill-opacity="0.72" stroke="#7A3B6E" stroke-width="1.4"/>
  <text x="248" y="138" class="lbs" fill="#55284C" text-anchor="end">π: ax + by + cz + d = 0</text>

  <!-- Normal arrow at left -->
  <line x1="68" y1="98" x2="68" y2="54" stroke="#4B47B0" stroke-width="1.6" marker-end="url(#arrPn)"/>
  <text x="68" y="48" class="lbs" fill="#4B47B0" text-anchor="middle">n = (a,b,c)</text>

  <!-- Point P, Foot F, Image P' -->
  <line x1="142" y1="30" x2="142" y2="96" stroke="#A4452C" stroke-width="1.6" stroke-dasharray="4,2"/>
  <line x1="142" y1="96" x2="142" y2="146" stroke="#55284C" stroke-width="1.3" stroke-dasharray="2,3"/>
  <circle cx="142" cy="30" r="3.4" fill="#A4452C"/>
  <circle cx="142" cy="96" r="3.2" fill="#4B47B0"/>
  <circle cx="142" cy="146" r="3.2" fill="#55284C"/>

  <!-- Right-angle tick at F -->
  <polyline points="142,87 151,85 151,94" fill="none" stroke="#4B47B0" stroke-width="1.0"/>

  <!-- Equal tick marks -->
  <line x1="138" y1="62" x2="146" y2="62" stroke="#A4452C" stroke-width="1.2"/>
  <line x1="138" y1="126" x2="146" y2="126" stroke="#55284C" stroke-width="1.2"/>

  <text x="150" y="33" class="lbb" fill="#A4452C">P(x₁, y₁, z₁)</text>
  <text x="150" y="96" class="lbs" fill="#4B47B0">F (foot)</text>
  <text x="150" y="149" class="lbs" fill="#55284C">P′ (image)</text>
  <text x="134" y="66" class="lbs" fill="#A4452C" text-anchor="end">d</text>
  <text x="134" y="130" class="lbs" fill="#55284C" text-anchor="end">d</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    dc_axes = make_dc_axes()
    skew_lines = make_skew_lines()
    foot_image_line = make_foot_image_line()
    foot_image_plane = make_foot_image_plane()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-three-d-geometry.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_3d_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const dcAxes = fig({js_str(dc_axes)}, String.raw`Direction cosines: $l=\\cos\\alpha,\\ m=\\cos\\beta,\\ n=\\cos\\gamma$ with $l^2+m^2+n^2=1$`)\n")
        f.write(f"export const skewLines = fig({js_str(skew_lines)}, String.raw`Skew lines: shortest distance is the projection of $\\vec{{a}}_2-\\vec{{a}}_1$ onto $\\vec{{b}}_1\\times\\vec{{b}}_2$`)\n")
        f.write(f"export const footImageLine = fig({js_str(foot_image_line)}, String.raw`Foot $F$ satisfies $\\overrightarrow{{PF}}\\cdot\\vec{{b}}=0$; image $P'=2F-P$ (midpoint is $F$)`)\n")
        f.write(f"export const footImagePlane = fig({js_str(foot_image_plane)}, String.raw`Foot $F$ &amp; image $P'$ in plane $\\pi$ (legacy syllabus topic)`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
