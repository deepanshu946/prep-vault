#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL General Aptitude Ch 01:
Quantitative Aptitude.
Outputs: tools/notes/sheets/gate_xl/figs/apt-quantitative.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('N', 'Number System', highlight=True)
    f.node('P', 'Commercial Math')
    f.node('R', 'Rates & Motion')
    f.node('M', 'Mensuration & Geo', highlight=True)
    f.node('S', 'Series & Logs')
    f.edge('N', 'P', 'fractions')
    f.edge('P', 'R', 'rates')
    f.edge('R', 'M', 'length')
    f.edge('M', 'S', 'scaling')
    return f.to_svg(aria_label='GATE XL Quantitative Aptitude concept map')


def make_mensuration_shapes() -> str:
    # All coordinates are absolute (no <g transform>) for clean DOM/SVG linting.
    return '''<svg viewBox="0 0 640 162" role="img" aria-label="2D and 3D mensuration shapes: circle sector, cylinder, cone, frustum, and sphere">
  <rect x="4" y="4" width="632" height="154" rx="8" fill="#F8FAFC" stroke="#C7D2FE" stroke-width="1.2"/>

  <!-- 1. Circle Sector (x0 = 16) -->
  <text x="68" y="26" font-size="9.5" font-weight="700" fill="#312E81" text-anchor="middle">Circle Sector</text>
  <path d="M 68 92 L 36 52 A 51 51 0 0 1 100 52 Z" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.4"/>
  <circle cx="68" cy="92" r="2.2" fill="#312E81"/>
  <path d="M 58 79 A 16 16 0 0 1 78 79" fill="none" stroke="#B45309" stroke-width="1.2"/>
  <text x="68" y="73" font-size="8" font-weight="700" fill="#B45309" text-anchor="middle">θ</text>
  <text x="41" y="77" font-size="8" fill="#312E81">r</text>
  <text x="95" y="77" font-size="8" fill="#312E81">r</text>
  <text x="68" y="43" font-size="7.5" fill="#4338CA" text-anchor="middle">arc l = rθ</text>
  <text x="68" y="120" font-size="7.8" fill="#1E293B" text-anchor="middle">A = (θ/360)πr²</text>
  <text x="68" y="133" font-size="7.5" fill="#475569" text-anchor="middle">l = (θ/360)2πr</text>
  <text x="68" y="146" font-size="7.5" fill="#475569" text-anchor="middle">A = ½ l r</text>
  <line x1="132" y1="20" x2="132" y2="148" stroke="#E2E8F0" stroke-width="1"/>

  <!-- 2. Cylinder (x0 = 142) -->
  <text x="194" y="26" font-size="9.5" font-weight="700" fill="#312E81" text-anchor="middle">Cylinder</text>
  <ellipse cx="194" cy="44" rx="26" ry="7" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.3"/>
  <path d="M 168 44 L 168 92 A 26 7 0 0 0 220 92 L 220 44" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.3"/>
  <ellipse cx="194" cy="92" rx="26" ry="7" fill="none" stroke="#4338CA" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="194" y1="44" x2="220" y2="44" stroke="#B45309" stroke-width="1.2"/>
  <text x="207" y="40" font-size="7.8" font-weight="700" fill="#B45309" text-anchor="middle">r</text>
  <line x1="228" y1="44" x2="228" y2="92" stroke="#312E81" stroke-width="1.0"/>
  <text x="234" y="71" font-size="8" font-weight="700" fill="#312E81">h</text>
  <text x="194" y="120" font-size="7.8" fill="#1E293B" text-anchor="middle">V = πr²h</text>
  <text x="194" y="133" font-size="7.5" fill="#475569" text-anchor="middle">CSA = 2πrh</text>
  <text x="194" y="146" font-size="7.5" fill="#475569" text-anchor="middle">TSA = 2πr(r+h)</text>
  <line x1="258" y1="20" x2="258" y2="148" stroke="#E2E8F0" stroke-width="1"/>

  <!-- 3. Cone (x0 = 268) -->
  <text x="320" y="26" font-size="9.5" font-weight="700" fill="#312E81" text-anchor="middle">Cone</text>
  <polygon points="320,38 290,94 350,94" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.3"/>
  <ellipse cx="320" cy="94" rx="30" ry="7" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.2"/>
  <line x1="320" y1="38" x2="320" y2="94" stroke="#312E81" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="320" y1="94" x2="350" y2="94" stroke="#B45309" stroke-width="1.2"/>
  <text x="313" y="70" font-size="7.8" font-weight="700" fill="#312E81">h</text>
  <text x="335" y="90" font-size="7.8" font-weight="700" fill="#B45309" text-anchor="middle">r</text>
  <text x="342" y="63" font-size="7.8" font-weight="700" fill="#4338CA">l</text>
  <text x="320" y="120" font-size="7.8" fill="#1E293B" text-anchor="middle">V = ⅓πr²h</text>
  <text x="320" y="133" font-size="7.5" fill="#475569" text-anchor="middle">CSA = πrl</text>
  <text x="320" y="146" font-size="7.5" fill="#475569" text-anchor="middle">l = √(r²+h²)</text>
  <line x1="384" y1="20" x2="384" y2="148" stroke="#E2E8F0" stroke-width="1"/>

  <!-- 4. Frustum (x0 = 394) -->
  <text x="448" y="26" font-size="9.5" font-weight="700" fill="#312E81" text-anchor="middle">Frustum</text>
  <polygon points="430,44 466,44 482,94 414,94" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.3"/>
  <ellipse cx="448" cy="44" rx="18" ry="5" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.2"/>
  <ellipse cx="448" cy="94" rx="34" ry="7" fill="none" stroke="#4338CA" stroke-width="1.2"/>
  <line x1="448" y1="44" x2="466" y2="44" stroke="#B45309" stroke-width="1.1"/>
  <line x1="448" y1="94" x2="482" y2="94" stroke="#B45309" stroke-width="1.1"/>
  <text x="457" y="40" font-size="7.5" font-weight="700" fill="#B45309" text-anchor="middle">r</text>
  <text x="466" y="90" font-size="7.5" font-weight="700" fill="#B45309" text-anchor="middle">R</text>
  <text x="441" y="71" font-size="7.8" font-weight="700" fill="#312E81">h</text>
  <text x="481" y="68" font-size="7.8" font-weight="700" fill="#4338CA">l</text>
  <text x="448" y="120" font-size="7.6" fill="#1E293B" text-anchor="middle">V = ⅓πh(R²+r²+Rr)</text>
  <text x="448" y="133" font-size="7.5" fill="#475569" text-anchor="middle">CSA = π(R+r)l</text>
  <text x="448" y="146" font-size="7.5" fill="#475569" text-anchor="middle">l = √((R−r)²+h²)</text>
  <line x1="512" y1="20" x2="512" y2="148" stroke="#E2E8F0" stroke-width="1"/>

  <!-- 5. Sphere (x0 = 522) -->
  <text x="572" y="26" font-size="9.5" font-weight="700" fill="#312E81" text-anchor="middle">Sphere</text>
  <circle cx="572" cy="70" r="28" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.4"/>
  <ellipse cx="572" cy="70" rx="28" ry="8" fill="none" stroke="#4338CA" stroke-width="1.0" stroke-dasharray="3,2"/>
  <line x1="572" y1="70" x2="600" y2="70" stroke="#B45309" stroke-width="1.3"/>
  <circle cx="572" cy="70" r="2" fill="#312E81"/>
  <text x="586" y="66" font-size="8" font-weight="700" fill="#B45309" text-anchor="middle">r</text>
  <text x="572" y="120" font-size="7.8" fill="#1E293B" text-anchor="middle">V = ⁴⁄₃πr³</text>
  <text x="572" y="133" font-size="7.5" fill="#475569" text-anchor="middle">SA = 4πr²</text>
  <text x="572" y="146" font-size="7.5" fill="#475569" text-anchor="middle">Hemi TSA = 3πr²</text>
</svg>'''


def make_venn_ratio_visual() -> str:
    # All coordinates are absolute (no <g transform>) for clean DOM/SVG linting.
    return '''<svg viewBox="0 0 600 178" role="img" aria-label="3-set Venn diagram and Alligation cross-rule diagram">
  <rect x="4" y="4" width="592" height="170" rx="8" fill="#F8FAFC" stroke="#C7D2FE" stroke-width="1.2"/>

  <!-- Left: 3-Set Venn (x0 = 12, y0 = 10) -->
  <text x="140" y="24" font-size="10" font-weight="700" fill="#312E81" text-anchor="middle">3-Set Venn (Inclusion–Exclusion)</text>
  <rect x="22" y="32" width="236" height="128" rx="6" fill="#FFFFFF" stroke="#6366F1" stroke-width="1.1"/>
  <text x="32" y="46" font-size="8.5" font-weight="700" fill="#312E81">U</text>
  <circle cx="114" cy="84" r="36" fill="#4F46E5" fill-opacity="0.14" stroke="#4F46E5" stroke-width="1.4"/>
  <circle cx="166" cy="84" r="36" fill="#0EA5E9" fill-opacity="0.14" stroke="#0284C7" stroke-width="1.4"/>
  <circle cx="140" cy="118" r="36" fill="#F59E0B" fill-opacity="0.16" stroke="#B45309" stroke-width="1.4"/>
  <text x="76" y="55" font-size="9" font-weight="700" fill="#3730A3">A</text>
  <text x="196" y="55" font-size="9" font-weight="700" fill="#0369A1">B</text>
  <text x="178" y="152" font-size="9" font-weight="700" fill="#92400E">C</text>
  <text x="100" y="80" font-size="7.5" fill="#1E293B" text-anchor="middle">only A</text>
  <text x="180" y="80" font-size="7.5" fill="#1E293B" text-anchor="middle">only B</text>
  <text x="140" y="142" font-size="7.5" fill="#1E293B" text-anchor="middle">only C</text>
  <text x="140" y="71" font-size="7.5" font-weight="600" fill="#312E81" text-anchor="middle">A∩B</text>
  <text x="116" y="109" font-size="7.5" font-weight="600" fill="#312E81" text-anchor="middle">A∩C</text>
  <text x="164" y="109" font-size="7.5" font-weight="600" fill="#312E81" text-anchor="middle">B∩C</text>
  <text x="140" y="96" font-size="7.8" font-weight="700" fill="#1E1B4B" text-anchor="middle">all 3</text>

  <line x1="274" y1="18" x2="274" y2="160" stroke="#CBD5E1" stroke-width="1"/>

  <!-- Right: Alligation Cross-Rule (x0 = 290, y0 = 10) -->
  <text x="438" y="24" font-size="10" font-weight="700" fill="#312E81" text-anchor="middle">Alligation Cross-Rule (Mixtures)</text>

  <rect x="310" y="40" width="90" height="32" rx="6" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.3"/>
  <text x="355" y="54" font-size="8" font-weight="700" fill="#312E81" text-anchor="middle">Cheaper (C)</text>
  <text x="355" y="66" font-size="7.5" fill="#4338CA" text-anchor="middle">e.g. ₹160/kg</text>

  <rect x="476" y="40" width="90" height="32" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <text x="521" y="54" font-size="8" font-weight="700" fill="#92400E" text-anchor="middle">Dearer (D)</text>
  <text x="521" y="66" font-size="7.5" fill="#B45309" text-anchor="middle">e.g. ₹200/kg</text>

  <rect x="393" y="85" width="90" height="28" rx="6" fill="#312E81" stroke="#1E1B4B" stroke-width="1.2"/>
  <text x="438" y="102" font-size="8.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">Mean Price (M)</text>

  <line x1="380" y1="72" x2="412" y2="85" stroke="#4338CA" stroke-width="1.3"/>
  <line x1="496" y1="72" x2="464" y2="85" stroke="#B45309" stroke-width="1.3"/>
  <line x1="412" y1="113" x2="380" y2="127" stroke="#B45309" stroke-width="1.3"/>
  <line x1="464" y1="113" x2="496" y2="127" stroke="#4338CA" stroke-width="1.3"/>

  <rect x="310" y="127" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#B45309" stroke-width="1.2"/>
  <text x="355" y="144" font-size="8.2" font-weight="700" fill="#92400E" text-anchor="middle">D − M  (Qty C)</text>

  <rect x="476" y="127" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#4338CA" stroke-width="1.2"/>
  <text x="521" y="144" font-size="8.2" font-weight="700" fill="#312E81" text-anchor="middle">M − C  (Qty D)</text>

  <text x="438" y="168" font-size="8.2" font-weight="700" fill="#3730A3" text-anchor="middle">Ratio  Qty(C) : Qty(D) = (D − M) : (M − C)</text>
</svg>'''


def make_tsd_graph() -> str:
    pc = PlotCanvas(theme='indigo', width_in=4.8, height_in=2.35, xlabel='Time t (h)', ylabel='Distance d (km)')
    ax = pc.ax
    t = np.linspace(0, 4, 100)
    d_a = 60 * t
    d_b = 240 - 40 * t
    ax.plot(t, d_a, color='#4338CA', lw=2.0, label='A: 60 km/h (forward)')
    ax.plot(t, d_b, color='#B45309', lw=2.0, ls='--', label='B: 40 km/h (return)')
    t_meet, d_meet = 2.4, 144
    ax.scatter([t_meet], [d_meet], color='#1E1B4B', s=32, zorder=6)
    ax.axvline(t_meet, color='#94A3B8', ls=':', lw=1.0)
    ax.axhline(d_meet, color='#94A3B8', ls=':', lw=1.0)
    ax.text(2.52, 178, 'Meet (2.4 h, 144 km)', fontsize=6.4, color='#1E1B4B', fontweight='bold')
    ax.plot(t, 18 * t, color='#0284C7', lw=1.4, ls='-.', label='Downstream u+v=18')
    ax.plot(t, 12 * t, color='#64748B', lw=1.4, ls=':', label='Upstream u−v=12')
    ax.set_xlim(0, 4.1)
    ax.set_ylim(0, 260)
    ax.set_xticks([0, 1, 2, 2.4, 3, 4])
    ax.set_yticks([0, 60, 120, 144, 180, 240])
    ax.legend(loc='upper left', fontsize=5.8, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    return pc.to_svg(aria_label='Distance-time graph for opposite-direction relative motion and boat-stream speeds')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    mensuration_shapes = make_mensuration_shapes()
    venn_ratio_visual = make_venn_ratio_visual()
    tsd_graph = make_tsd_graph()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'apt-quantitative.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_gaq_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const mensurationShapes = fig({js_str(mensuration_shapes)}, String.raw`Core 2D/3D mensuration formulas: circle sector, cylinder, cone, frustum, and sphere`)\n")
        f.write(f"export const vennRatioVisual = fig({js_str(venn_ratio_visual)}, String.raw`Left: 3-set Venn regions for inclusion–exclusion. Right: Alligation cross-rule for mixture ratios`)\n")
        f.write(f"export const tsdGraph = fig({js_str(tsd_graph)}, String.raw`Distance–time plot: opposite-direction relative speed ($v_{{\\text{{rel}}}}=v_A+v_B$) meets at $t=2.4\\,\\text{{h}}$; boat–stream slopes show $u\\pm v$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
