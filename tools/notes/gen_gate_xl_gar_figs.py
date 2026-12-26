#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL General Aptitude Ch 02:
Logical & Analytical Reasoning (apt/reasoning, theme 'indigo').
Outputs: tools/notes/sheets/gate_xl/figs/apt-reasoning.mjs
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
    f.node('L', 'Deductive Logic\nSyllogisms · Venn\nInequalities', highlight=True)
    f.node('P', 'Analytical Puzzles\nSeating · Blood Rel.\nClocks · Calendars')
    f.node('D', 'Data Interpretation\nTables · Bars · Pies\n% Change · Ratios')
    f.node('S', 'Spatial Aptitude\nCubes · Paper Fold\nMirror & Water', highlight=True)
    f.node('A', 'Algorithms\nFlowcharts · Loops\nCryptarithmetic')
    f.edge('L', 'P', 'constraints')
    f.edge('P', 'D', 'quantify')
    f.edge('D', 'S', 'visualize')
    f.edge('S', 'A', 'stepwise rules')
    return f.to_svg(aria_label='Concept map for Logical and Analytical Reasoning')


def make_syllogism_venns() -> str:
    return '''<svg viewBox="0 0 560 158" role="img" aria-label="Four categorical syllogism Venn diagrams: All A are B, No A is B, Some A are B, Some A are not B">
  <!-- Panel 1: All A are B -->
  <rect x="6" y="6" width="130" height="146" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="71" y="24" class="lbb" text-anchor="middle" fill="#283593">All A are B (A ⊆ B)</text>
  <circle cx="71" cy="78" r="40" fill="#3949AB" fill-opacity="0.10" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="71" cy="84" r="22" fill="#3949AB" fill-opacity="0.22" stroke="#283593" stroke-width="1.5"/>
  <text x="71" y="54" class="lbb" text-anchor="middle" fill="#283593">B</text>
  <text x="71" y="88" class="lbb" text-anchor="middle" fill="#1A237E">A</text>
  <text x="71" y="138" class="lbs" text-anchor="middle">A = ∅ outside B</text>

  <!-- Panel 2: No A is B -->
  <rect x="145" y="6" width="130" height="146" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="210" y="24" class="lbb" text-anchor="middle" fill="#283593">No A is B (A ∩ B = ∅)</text>
  <circle cx="182" cy="78" r="27" fill="#3949AB" fill-opacity="0.16" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="238" cy="78" r="27" fill="#C62828" fill-opacity="0.14" stroke="#C62828" stroke-width="1.5"/>
  <text x="182" y="82" class="lbb" text-anchor="middle" fill="#1A237E">A</text>
  <text x="238" y="82" class="lbb" text-anchor="middle" fill="#B71C1C">B</text>
  <text x="210" y="138" class="lbs" text-anchor="middle">Disjoint sets</text>

  <!-- Panel 3: Some A are B -->
  <rect x="284" y="6" width="130" height="146" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="349" y="24" class="lbb" text-anchor="middle" fill="#283593">Some A are B</text>
  <circle cx="332" cy="78" r="30" fill="#3949AB" fill-opacity="0.12" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="366" cy="78" r="30" fill="#00897B" fill-opacity="0.12" stroke="#00897B" stroke-width="1.5"/>
  <circle cx="349" cy="78" r="3.5" fill="#283593"/>
  <text x="316" y="82" class="lbb" text-anchor="middle" fill="#1A237E">A</text>
  <text x="382" y="82" class="lbb" text-anchor="middle" fill="#00695C">B</text>
  <text x="349" y="121" class="lbs" text-anchor="middle">A ∩ B ≠ ∅</text>
  <text x="349" y="138" class="lbs" text-anchor="middle">Dot = ≥1 element</text>

  <!-- Panel 4: Some A are not B -->
  <rect x="423" y="6" width="131" height="146" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="488" y="24" class="lbb" text-anchor="middle" fill="#283593">Some A are not B</text>
  <circle cx="471" cy="78" r="30" fill="#3949AB" fill-opacity="0.12" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="505" cy="78" r="30" fill="#C62828" fill-opacity="0.10" stroke="#C62828" stroke-width="1.5"/>
  <circle cx="456" cy="78" r="3.5" fill="#C62828"/>
  <text x="462" y="60" class="lbb" text-anchor="middle" fill="#1A237E">A</text>
  <text x="519" y="82" class="lbb" text-anchor="middle" fill="#B71C1C">B</text>
  <text x="488" y="121" class="lbs" text-anchor="middle">A − B ≠ ∅</text>
  <text x="488" y="138" class="lbs" text-anchor="middle">At least 1 outside B</text>
</svg>'''


def make_seating_blood_tree() -> str:
    return '''<svg viewBox="0 0 560 190" role="img" aria-label="Circular seating facing center versus facing outward and blood relation family tree symbols">
  <!-- Left: Circular Seating Facing In -->
  <rect x="6" y="6" width="174" height="178" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="93" y="24" class="lbb" text-anchor="middle" fill="#283593">Facing Center (In)</text>
  <circle cx="93" cy="94" r="46" fill="#FFFFFF" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="93" cy="140" r="6" fill="#3949AB"/>
  <line x1="93" y1="134" x2="93" y2="112" stroke="#3949AB" stroke-width="1.5"/>
  <polygon points="93,108 89,115 97,115" fill="#3949AB"/>
  <path d="M 60 128 A 48 48 0 0 1 46 94" fill="none" stroke="#C62828" stroke-width="1.8"/>
  <polygon points="46,90 42,97 50,97" fill="#C62828"/>
  <text x="36" y="114" class="lb" text-anchor="end" fill="#B71C1C">L (CW)</text>
  <path d="M 126 128 A 48 48 0 0 0 140 94" fill="none" stroke="#00897B" stroke-width="1.8"/>
  <polygon points="140,90 136,97 144,97" fill="#00897B"/>
  <text x="145" y="114" class="lbs" text-anchor="start" fill="#00695C">R (ACW)</text>
  <text x="93" y="160" class="lbs" text-anchor="middle">Bottom seat faces UP</text>
  <text x="93" y="174" class="lbs" text-anchor="middle">Left = Clockwise</text>

  <!-- Middle: Circular Seating Facing Out -->
  <rect x="189" y="6" width="174" height="178" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="276" y="24" class="lbb" text-anchor="middle" fill="#283593">Facing Outward</text>
  <circle cx="276" cy="94" r="46" fill="#FFFFFF" stroke="#3949AB" stroke-width="1.5"/>
  <circle cx="276" cy="140" r="6" fill="#C62828"/>
  <line x1="276" y1="146" x2="276" y2="160" stroke="#C62828" stroke-width="1.5"/>
  <polygon points="276,164 272,157 280,157" fill="#C62828"/>
  <path d="M 243 128 A 48 48 0 0 1 229 94" fill="none" stroke="#00897B" stroke-width="1.8"/>
  <polygon points="229,90 225,97 233,97" fill="#00897B"/>
  <text x="223" y="114" class="lbs" text-anchor="end" fill="#00695C">R (CW)</text>
  <path d="M 309 128 A 48 48 0 0 0 323 94" fill="none" stroke="#C62828" stroke-width="1.8"/>
  <polygon points="323,90 319,97 327,97" fill="#C62828"/>
  <text x="328" y="114" class="lbs" text-anchor="start" fill="#B71C1C">L (ACW)</text>
  <text x="276" y="176" class="lbs" text-anchor="middle">Left = Anticlockwise</text>

  <!-- Right: Blood Relation Family Tree Symbols -->
  <rect x="372" y="6" width="182" height="178" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="463" y="24" class="lbb" text-anchor="middle" fill="#283593">Blood Relation Notation</text>
  <!-- Legend row -->
  <rect x="386" y="38" width="16" height="16" fill="#3949AB" fill-opacity="0.2" stroke="#283593" stroke-width="1.4"/>
  <text x="408" y="50" class="lb">Male (+)</text>
  <circle cx="476" cy="46" r="8" fill="#C62828" fill-opacity="0.16" stroke="#B71C1C" stroke-width="1.4"/>
  <text x="490" y="50" class="lb">Female (−)</text>
  <!-- Mini tree -->
  <rect x="408" y="72" width="18" height="18" fill="#3949AB" fill-opacity="0.2" stroke="#283593" stroke-width="1.4"/>
  <text x="417" y="85" class="lbs" text-anchor="middle">F</text>
  <line x1="426" y1="79" x2="452" y2="79" stroke="#283593" stroke-width="1.2"/>
  <line x1="426" y1="83" x2="452" y2="83" stroke="#283593" stroke-width="1.2"/>
  <text x="439" y="72" class="lbs" text-anchor="middle">=</text>
  <circle cx="461" cy="81" r="9" fill="#C62828" fill-opacity="0.16" stroke="#B71C1C" stroke-width="1.4"/>
  <text x="461" y="85" class="lbs" text-anchor="middle">M</text>
  <!-- Children link -->
  <line x1="439" y1="83" x2="439" y2="108" stroke="#283593" stroke-width="1.3"/>
  <line x1="414" y1="108" x2="494" y2="108" stroke="#283593" stroke-width="1.3"/>
  <line x1="414" y1="108" x2="414" y2="120" stroke="#283593" stroke-width="1.3"/>
  <line x1="494" y1="108" x2="494" y2="120" stroke="#283593" stroke-width="1.3"/>
  <rect x="405" y="120" width="18" height="18" fill="#3949AB" fill-opacity="0.2" stroke="#283593" stroke-width="1.4"/>
  <text x="414" y="133" class="lbs" text-anchor="middle">S</text>
  <circle cx="494" cy="129" r="9" fill="#C62828" fill-opacity="0.16" stroke="#B71C1C" stroke-width="1.4"/>
  <text x="494" y="133" class="lbs" text-anchor="middle">D</text>
  <text x="454" y="124" class="lbs" text-anchor="middle">siblings (−)</text>
  <text x="463" y="158" class="lbs" text-anchor="middle">(=) Married couple · (−) Siblings</text>
  <text x="463" y="172" class="lbs" text-anchor="middle">( | ) Parent → Child generation</text>
</svg>'''


def make_spatial_cube_fold() -> str:
    return '''<svg viewBox="0 0 560 176" role="img" aria-label="Cube net opposite faces rule and paper folding mirror symmetry">
  <!-- Left: Cube Net (Cross) -->
  <rect x="6" y="6" width="268" height="164" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="140" y="24" class="lbb" text-anchor="middle" fill="#283593">Cube Net: Alternate Faces Are Opposite</text>
  <!-- Cross squares: size 30 -->
  <!-- Top (1) -->
  <rect x="92" y="36" width="30" height="30" fill="#E8EAF6" stroke="#283593" stroke-width="1.4"/>
  <text x="107" y="55" class="lbb" text-anchor="middle" fill="#1A237E">1</text>
  <!-- Middle row: 4, 2, 5, 6 -->
  <rect x="62" y="66" width="30" height="30" fill="#FFEBEE" stroke="#C62828" stroke-width="1.4"/>
  <text x="77" y="85" class="lbb" text-anchor="middle" fill="#B71C1C">4</text>
  <rect x="92" y="66" width="30" height="30" fill="#E0F2F1" stroke="#00695C" stroke-width="1.4"/>
  <text x="107" y="85" class="lbb" text-anchor="middle" fill="#00695C">2</text>
  <rect x="122" y="66" width="30" height="30" fill="#FFEBEE" stroke="#C62828" stroke-width="1.4"/>
  <text x="137" y="85" class="lbb" text-anchor="middle" fill="#B71C1C">5</text>
  <rect x="152" y="66" width="30" height="30" fill="#E0F2F1" stroke="#00695C" stroke-width="1.4"/>
  <text x="167" y="85" class="lbb" text-anchor="middle" fill="#00695C">6</text>
  <!-- Bottom (3) -->
  <rect x="92" y="96" width="30" height="30" fill="#E8EAF6" stroke="#283593" stroke-width="1.4"/>
  <text x="107" y="115" class="lbb" text-anchor="middle" fill="#1A237E">3</text>
  <!-- Opposite legend -->
  <text x="200" y="66" class="lb" fill="#1A237E">1 ↔ 3</text>
  <text x="200" y="85" class="lb" fill="#00695C">2 ↔ 6</text>
  <text x="200" y="104" class="lb" fill="#B71C1C">4 ↔ 5</text>
  <text x="140" y="148" class="lbs" text-anchor="middle">Opposite faces never touch in any 3D view</text>
  <text x="140" y="162" class="lbs" text-anchor="middle">Keep dashed fold lines consistent (outer face)</text>

  <!-- Right: Paper Folding & Mirror Symmetry -->
  <rect x="284" y="6" width="270" height="164" rx="6" fill="#F5F7FF" stroke="#3949AB" stroke-width="1.2"/>
  <text x="419" y="24" class="lbb" text-anchor="middle" fill="#283593">Paper Folding &amp; Mirror Unfolding</text>
  <!-- Folded square with punch -->
  <rect x="308" y="42" width="44" height="44" fill="#E8EAF6" stroke="#283593" stroke-width="1.4"/>
  <circle cx="322" cy="56" r="4.5" fill="#C62828"/>
  <text x="330" y="102" class="lbs" text-anchor="middle">1. Fold &amp; Punch</text>
  <!-- Arrow -->
  <line x1="360" y1="64" x2="386" y2="64" stroke="#3949AB" stroke-width="1.6"/>
  <polygon points="390,64 383,60 383,68" fill="#3949AB"/>
  <!-- Unfolded full square (4x symmetric) -->
  <rect x="398" y="42" width="88" height="88" fill="#FFFFFF" stroke="#283593" stroke-width="1.4"/>
  <line x1="442" y1="42" x2="442" y2="130" stroke="#3949AB" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="398" y1="86" x2="486" y2="86" stroke="#3949AB" stroke-width="1.1" stroke-dasharray="4 3"/>
  <circle cx="412" cy="56" r="4.5" fill="#C62828"/>
  <circle cx="472" cy="56" r="4.5" fill="#C62828"/>
  <circle cx="412" cy="116" r="4.5" fill="#C62828"/>
  <circle cx="472" cy="116" r="4.5" fill="#C62828"/>
  <text x="442" y="146" class="lbs" text-anchor="middle">2. Reflect across each fold axis in reverse order</text>
  <text x="502" y="64" class="lb" fill="#283593">Mirror</text>
  <text x="502" y="77" class="lbs">(L↔R)</text>
  <text x="502" y="106" class="lb" fill="#00695C">Water</text>
  <text x="502" y="119" class="lbs">(T↔B)</text>
</svg>'''


def make_di_chart_types() -> str:
    pc = PlotCanvas(theme='indigo', width_in=4.8, height_in=2.35, xlabel='Year', ylabel='Units (₹ Lakh)')
    ax = pc.ax
    years = np.array([2021, 2022, 2023, 2024, 2025])
    rev = np.array([40, 50, 45, 60, 75])
    cost = np.array([30, 35, 36, 42, 48])
    w = 0.34
    ax.bar(np.arange(5) - w / 2, rev, width=w, color='#3949AB', alpha=0.88, label='Revenue')
    ax.bar(np.arange(5) + w / 2, cost, width=w, color='#9FA8DA', edgecolor='#283593', lw=0.7, label='Cost')
    profit = rev - cost
    ax.plot(np.arange(5), profit, color='#C62828', lw=2.0, marker='o', markersize=4.5, label='Profit (Rev−Cost)')
    # Percentage change callout from 2021 to 2025 on revenue
    ax.annotate('+87.5%', xy=(4 - w / 2, 75), xytext=(3.1, 84),
                fontsize=6.8, fontweight='bold', color='#1A237E',
                arrowprops=dict(arrowstyle='->', color='#1A237E', lw=1.0),
                ha='center')
    ax.set_xticks(np.arange(5))
    ax.set_xticklabels(['2021', '2022', '2023', '2024', '2025'])
    ax.set_xlim(-0.6, 4.6)
    ax.set_ylim(0, 108)
    ax.legend(loc='upper center', ncol=3, fontsize=6.4, frameon=True, facecolor='#FFFFFF', edgecolor='#C5CAE9')
    return pc.to_svg(aria_label='Sample bar and line Data Interpretation chart showing Revenue, Cost, Profit and percentage change')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    syllogism_venns = make_syllogism_venns()
    seating_blood_tree = make_seating_blood_tree()
    spatial_cube_fold = make_spatial_cube_fold()
    di_chart_types = make_di_chart_types()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'apt-reasoning.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_gar_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const syllogismVenns = fig({js_str(syllogism_venns)}, String.raw`Four standard syllogism Venn diagrams: draw the minimal overlap first, then test whether a conclusion holds in EVERY valid diagram.`)\n")
        f.write(f"export const seatingBloodTree = fig({js_str(seating_blood_tree)}, String.raw`Left/right reverses between facing center and facing outward. Blood relation trees fix gender and generation at a glance.`)\n")
        f.write(f"export const spatialCubeFold = fig({js_str(spatial_cube_fold)}, String.raw`Cube net opposite-face rule (skip one square) and reverse-order mirror unfolding for paper-punching questions.`)\n")
        f.write(f"export const diChartTypes = fig({js_str(di_chart_types)}, String.raw`Combined bar + line DI chart: Profit = Revenue − Cost; % change = $(\\text{{New}}-\\text{{Old}})/\\text{{Old}}\\times 100\\%$.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
