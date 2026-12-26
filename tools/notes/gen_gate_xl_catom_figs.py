#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 01:
Atomic Structure & Periodicity.
Outputs: tools/notes/sheets/gate_xl/figs/chem-atomic-structure.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('Q', 'Wave-Particle\nde Broglie · Heisenberg\nPhotoelectric Effect', highlight=True)
    f.node('B', 'Bohr & H-Spectrum\nEₙ = −13.6/n² eV\nRydberg Series')
    f.node('QN', 'Schrödinger & Orbitals\nn, l, mₗ, mₛ · Nodes\nRadial 4πr²R²(r)', highlight=True)
    f.node('C', 'Configuration\nAufbau · Pauli · Hund\nCr / Cu Exceptions')
    f.node('P', 'Slater Zₑff & Trends\nIE₁ · EA · EN · Radius', highlight=True)
    f.edge('Q', 'B', 'quantisation')
    f.edge('B', 'QN', 'wavefunction ψ')
    f.edge('QN', 'C', 'fill subshells')
    f.edge('C', 'P', 'shielding')
    return f.to_svg(aria_label='Concept map: Atomic Structure and Periodicity')


def make_bohr_spectrum() -> str:
    # Energy levels n=1..6, ∞ mapped visually (non-linear for clarity)
    levels = [
        (1, 212, '−13.60 eV'),
        (2, 134, '−3.40 eV'),
        (3, 98, '−1.51 eV'),
        (4, 76, '−0.85 eV'),
        (5, 60, '−0.54 eV'),
        (6, 48, '−0.38 eV'),
        ('∞', 28, '0.00 eV'),
    ]
    y_of = {n: y for n, y, _ in levels}
    lines = []
    for n, y, e in levels:
        dash = ' stroke-dasharray="4,3"' if n == '∞' else ''
        sw = '1.7' if n in (1, 2) else '1.15'
        col = '#0F766E' if n != '∞' else '#64748B'
        lines.append(f'<line x1="68" y1="{y}" x2="432" y2="{y}" stroke="{col}" stroke-width="{sw}"{dash}/>')
        lines.append(f'<text x="60" y="{y+3.5}" class="lbb" text-anchor="end">n = {n}</text>')
        lines.append(f'<text x="440" y="{y+3.5}" class="lbs" text-anchor="start">{e}</text>')

    def arrow(x, n_hi, n_lo, color):
        y1, y2 = y_of[n_hi], y_of[n_lo]
        return (
            f'<line x1="{x}" y1="{y1+1}" x2="{x}" y2="{y2-5}" stroke="{color}" stroke-width="1.45"/>'
            f'<polygon points="{x},{y2} {x-3.2},{y2-6.2} {x+3.2},{y2-6.2}" fill="{color}"/>'
        )

    # Lyman (UV) -> n=1
    for i, nh in enumerate([2, 3, 4, 5, 6]):
        lines.append(arrow(92 + i * 16, nh, 1, '#6D28D9'))
    # Balmer (Visible) -> n=2
    for i, nh in enumerate([3, 4, 5, 6]):
        lines.append(arrow(194 + i * 16, nh, 2, '#0F766E'))
    # Paschen (IR) -> n=3
    for i, nh in enumerate([4, 5, 6]):
        lines.append(arrow(284 + i * 16, nh, 3, '#B45309'))
    # Brackett (IR) -> n=4
    for i, nh in enumerate([5, 6]):
        lines.append(arrow(364 + i * 16, nh, 4, '#B91C1C'))

    # Series labels at bottom
    labels = [
        (124, 'Lyman (UV)', 'n₁ = 1', '#6D28D9'),
        (218, 'Balmer (Vis)', 'n₁ = 2', '#0F766E'),
        (300, 'Paschen (IR)', 'n₁ = 3', '#B45309'),
        (372, 'Brackett (IR)', 'n₁ = 4', '#B91C1C'),
    ]
    for cx, title, sub, col in labels:
        lines.append(f'<text x="{cx}" y="232" font-size="8.6" font-weight="700" fill="{col}" text-anchor="middle">{title}</text>')
        lines.append(f'<text x="{cx}" y="243" font-size="7.4" fill="#475569" text-anchor="middle">{sub}</text>')

    # Highlight H-alpha / H-beta
    lines.append(f'<text x="218" y="18" font-size="8.2" font-weight="700" fill="#0B4F4A" text-anchor="middle">Hydrogen Emission Series · ν̄ = R(H) (1/n₁² − 1/n₂²)</text>')
    return (
        '<svg viewBox="0 0 510 254" role="img" aria-label="Bohr energy levels and hydrogen spectral series">'
        '<rect x="2" y="2" width="506" height="250" rx="6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>'
        + ''.join(lines)
        + '</svg>'
    )


def make_radial_nodes_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=5.6, height_in=2.35, xlabel='r / a₀', ylabel='4πr² R²(r)')
    r = np.linspace(0, 16, 400)
    # Exact hydrogenic radial wavefunctions (atomic units a₀ = 1)
    R1s = 2.0 * np.exp(-r)
    R2s = (1.0 / (2.0 * np.sqrt(2.0))) * (2.0 - r) * np.exp(-r / 2.0)
    R2p = (1.0 / (2.0 * np.sqrt(6.0))) * r * np.exp(-r / 2.0)
    R3s = (2.0 / (81.0 * np.sqrt(3.0))) * (27.0 - 18.0 * r + 2.0 * r**2) * np.exp(-r / 3.0)

    P1s = (r**2) * (R1s**2)
    P2s = (r**2) * (R2s**2)
    P2p = (r**2) * (R2p**2)
    P3s = (r**2) * (R3s**2)

    ax = pc.ax
    ax.plot(r, P1s, color='#0F766E', lw=1.9, label='1s (0 nodes)')
    ax.plot(r, P2s, color='#B45309', lw=1.75, label='2s (1 node)')
    ax.plot(r, P2p, color='#1D4ED8', lw=1.6, ls='--', label='2p (0 nodes)')
    ax.plot(r, P3s, color='#6D28D9', lw=1.65, label='3s (2 nodes)')

    # Mark exact radial nodes on x-axis
    ax.scatter([2.0], [0.0], color='#B45309', s=28, zorder=6)
    ax.scatter([1.90, 7.10], [0.0, 0.0], color='#6D28D9', s=24, marker='x', lw=1.6, zorder=6)

    ax.annotate('1s peak\n(1 a₀)', xy=(1.0, 0.541), xytext=(2.6, 0.50),
                fontsize=6.8, color='#0F766E', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#0F766E', lw=0.8))
    ax.annotate('2p peak\n(4 a₀)', xy=(4.0, 0.196), xytext=(4.8, 0.30),
                fontsize=6.8, color='#1D4ED8', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#1D4ED8', lw=0.8))
    ax.annotate('2s node (2 a₀)', xy=(2.0, 0.0), xytext=(2.9, 0.12),
                fontsize=6.4, color='#B45309',
                arrowprops=dict(arrowstyle='->', color='#B45309', lw=0.7))
    ax.annotate('3s nodes\n(1.9, 7.1 a₀)', xy=(7.10, 0.0), xytext=(7.8, 0.22),
                fontsize=6.4, color='#6D28D9',
                arrowprops=dict(arrowstyle='->', color='#6D28D9', lw=0.7))
    ax.text(13.0, 0.135, '3s outer\npeak', fontsize=6.6, color='#6D28D9', fontweight='bold', ha='center')

    ax.set_xlim(0, 16)
    ax.set_ylim(-0.025, 0.62)
    ax.set_xticks([0, 2, 4, 6, 8, 10, 12, 14, 16])
    ax.legend(loc='upper right', fontsize=6.8, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    return pc.to_svg(aria_label='Radial probability distribution curves for 1s, 2s, 2p and 3s orbitals')


def make_orbital_shapes() -> str:
    return '''<svg viewBox="0 0 520 164" role="img" aria-label="Shapes of s, p, and d orbitals with lobes and nodal planes">
  <rect x="2" y="2" width="516" height="160" rx="6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
  <!-- s orbital -->
  <g transform="translate(64,76)">
    <line x1="-38" y1="0" x2="38" y2="0" stroke="#94A3B8" stroke-width="0.9"/>
    <line x1="0" y1="-38" x2="0" y2="38" stroke="#94A3B8" stroke-width="0.9"/>
    <circle cx="0" cy="0" r="24" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="1.6"/>
  </g>
  <text x="64" y="80" font-size="11" font-weight="700" fill="#0B4F4A" text-anchor="middle">+</text>
  <text x="64" y="130" font-size="9" font-weight="700" fill="#0F172A" text-anchor="middle">s (l = 0)</text>
  <text x="64" y="142" font-size="7.3" fill="#475569" text-anchor="middle">0 nodal planes</text>
  <!-- p_x orbital -->
  <g transform="translate(158,76)">
    <line x1="-40" y1="0" x2="40" y2="0" stroke="#94A3B8" stroke-width="0.9"/>
    <line x1="0" y1="-38" x2="0" y2="38" stroke="#B45309" stroke-width="1.1" stroke-dasharray="3,2"/>
    <ellipse cx="-19" cy="0" rx="18" ry="11" fill="#0F766E" fill-opacity="0.25" stroke="#0F766E" stroke-width="1.5"/>
    <ellipse cx="19" cy="0" rx="18" ry="11" fill="#B45309" fill-opacity="0.20" stroke="#B45309" stroke-width="1.5"/>
  </g>
  <text x="139" y="79.5" font-size="10" font-weight="700" fill="#0B4F4A" text-anchor="middle">+</text>
  <text x="177" y="79.5" font-size="10" font-weight="700" fill="#92400E" text-anchor="middle">−</text>
  <text x="158" y="130" font-size="9" font-weight="700" fill="#0F172A" text-anchor="middle">pₓ (l = 1)</text>
  <text x="158" y="142" font-size="7.3" fill="#475569" text-anchor="middle">nodal plane: yz</text>
  <!-- p_z orbital -->
  <g transform="translate(250,76)">
    <line x1="-38" y1="0" x2="38" y2="0" stroke="#B45309" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="0" y1="-40" x2="0" y2="40" stroke="#94A3B8" stroke-width="0.9"/>
    <ellipse cx="0" cy="-19" rx="11" ry="18" fill="#0F766E" fill-opacity="0.25" stroke="#0F766E" stroke-width="1.5"/>
    <ellipse cx="0" cy="19" rx="11" ry="18" fill="#B45309" fill-opacity="0.20" stroke="#B45309" stroke-width="1.5"/>
  </g>
  <text x="250" y="60.5" font-size="10" font-weight="700" fill="#0B4F4A" text-anchor="middle">+</text>
  <text x="250" y="99" font-size="10" font-weight="700" fill="#92400E" text-anchor="middle">−</text>
  <text x="250" y="130" font-size="9" font-weight="700" fill="#0F172A" text-anchor="middle">pz (l = 1)</text>
  <text x="250" y="142" font-size="7.3" fill="#475569" text-anchor="middle">nodal plane: xy</text>
  <!-- d_xy orbital -->
  <g transform="translate(348,76)">
    <line x1="-38" y1="0" x2="38" y2="0" stroke="#B45309" stroke-width="1.0" stroke-dasharray="3,2"/>
    <line x1="0" y1="-38" x2="0" y2="38" stroke="#B45309" stroke-width="1.0" stroke-dasharray="3,2"/>
    <g transform="rotate(45)">
      <ellipse cx="18" cy="0" rx="15" ry="8.5" fill="#0F766E" fill-opacity="0.24" stroke="#0F766E" stroke-width="1.4"/>
      <ellipse cx="-18" cy="0" rx="15" ry="8.5" fill="#0F766E" fill-opacity="0.24" stroke="#0F766E" stroke-width="1.4"/>
      <ellipse cx="0" cy="18" rx="8.5" ry="15" fill="#B45309" fill-opacity="0.20" stroke="#B45309" stroke-width="1.4"/>
      <ellipse cx="0" cy="-18" rx="8.5" ry="15" fill="#B45309" fill-opacity="0.20" stroke="#B45309" stroke-width="1.4"/>
    </g>
  </g>
  <text x="348" y="130" font-size="9" font-weight="700" fill="#0F172A" text-anchor="middle">dxy (l = 2)</text>
  <text x="348" y="142" font-size="7.3" fill="#475569" text-anchor="middle">2 nodal planes</text>
  <!-- d_z2 orbital -->
  <g transform="translate(452,76)">
    <line x1="-38" y1="0" x2="38" y2="0" stroke="#94A3B8" stroke-width="0.9"/>
    <line x1="0" y1="-40" x2="0" y2="40" stroke="#94A3B8" stroke-width="0.9"/>
    <ellipse cx="0" cy="0" rx="22" ry="7.5" fill="#B45309" fill-opacity="0.24" stroke="#B45309" stroke-width="1.4"/>
    <ellipse cx="0" cy="-21" rx="9" ry="15" fill="#0F766E" fill-opacity="0.26" stroke="#0F766E" stroke-width="1.5"/>
    <ellipse cx="0" cy="21" rx="9" ry="15" fill="#0F766E" fill-opacity="0.26" stroke="#0F766E" stroke-width="1.5"/>
  </g>
  <text x="452" y="130" font-size="9" font-weight="700" fill="#0F172A" text-anchor="middle">dz² (l = 2)</text>
  <text x="452" y="142" font-size="7.3" fill="#475569" text-anchor="middle">2 nodal cones</text>
</svg>'''


def make_periodic_trends_ie() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.4, height_in=2.3, xlabel='Group', ylabel='IE₁ (kJ/mol)')
    groups = np.arange(1, 9)
    p2_syms = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne']
    p2_ie = [520, 899, 801, 1086, 1402, 1314, 1681, 2081]
    p3_syms = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar']
    p3_ie = [496, 738, 578, 787, 1012, 1000, 1251, 1521]

    ax = pc.ax
    ax.plot(groups, p2_ie, marker='o', color='#0F766E', lw=2.0, markersize=4.8, label='Period 2 (Li–Ne)')
    ax.plot(groups, p3_ie, marker='s', color='#B45309', lw=1.8, markersize=4.4, ls='--', label='Period 3 (Na–Ar)')

    for x, y, s in zip(groups, p2_ie, p2_syms):
        dy = 9 if s in ('Li', 'Be', 'C', 'N', 'Ne') else -13
        ax.annotate(s, (x, y), xytext=(0, dy), textcoords='offset points',
                    ha='center', fontsize=6.8, fontweight='bold', color='#0B4F4A')
    for x, y, s in zip(groups, p3_ie, p3_syms):
        dy = -12 if s in ('Na', 'Al', 'Si', 'S') else 8
        ax.annotate(s, (x, y), xytext=(0, dy), textcoords='offset points',
                    ha='center', fontsize=6.5, color='#92400E')

    ax.annotate('Be > B', xy=(2.5, 850), xytext=(2.1, 1180), fontsize=6.4, color='#DC2626', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#DC2626', lw=0.75))
    ax.annotate('N > O', xy=(5.5, 1358), xytext=(4.6, 1750), fontsize=6.4, color='#DC2626', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#DC2626', lw=0.75))

    ax.set_xlim(0.5, 8.6)
    ax.set_ylim(300, 2320)
    ax.set_xticks(groups)
    ax.set_xticklabels(['1', '2', '13', '14', '15', '16', '17', '18'])
    ax.legend(loc='upper left', fontsize=6.7, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    return pc.to_svg(aria_label='First ionisation energy anomalies across Period 2 and Period 3')


def make_ea_zeff_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=2.8, height_in=2.3, xlabel='Element', ylabel='Zₑff')
    syms = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F']
    z_eff = [1.30, 1.95, 2.60, 3.25, 3.90, 4.55, 5.20]
    x = np.arange(len(syms))
    ax = pc.ax
    bars = ax.bar(x, z_eff, color='#0F766E', alpha=0.82, width=0.58)
    for b, v in zip(bars, z_eff):
        ax.text(b.get_x() + b.get_width() / 2, v + 0.14, f'{v:.2f}', ha='center', fontsize=6.0, fontweight='bold', color='#0B4F4A')
    ax.set_xticks(x)
    ax.set_xticklabels(syms, fontsize=7.0)
    ax.set_ylim(0, 6.2)
    ax.text(3, 5.65, '+0.65 per step across Period 2', fontsize=6.3, ha='center', color='#334155', fontweight='bold')
    return pc.to_svg(aria_label='Slater effective nuclear charge across Period 2 elements')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    bohr_spectrum = make_bohr_spectrum()
    radial_nodes = make_radial_nodes_plot()
    orbital_shapes = make_orbital_shapes()
    periodic_ie = make_periodic_trends_ie()
    ea_zeff = make_ea_zeff_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-atomic-structure.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_catom_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const bohrSpectrum = fig({js_str(bohr_spectrum)}, String.raw`Bohr energy levels $E_n=-13.6/n^2$ eV and Lyman, Balmer, Paschen, Brackett series.`)\n")
        f.write(f"export const radialNodesPlot = fig({js_str(radial_nodes)}, String.raw`Radial probability $4\\pi r^2 R^2(r)$: radial nodes $=n-l-1$ (1s: 0, 2s: 1, 2p: 0, 3s: 2).`)\n")
        f.write(f"export const orbitalShapes = fig({js_str(orbital_shapes)}, String.raw`Angular shapes and nodal planes of $s$, $p_x$, $p_z$, $d_{{xy}}$, and $d_{{z^2}}$ orbitals.`)\n")
        f.write(f"export const periodicTrends = fig({js_str(periodic_ie)}, String.raw`First ionisation energy anomalies: $\\text{{Be}}>\\text{{B}}$, $\\text{{N}}>\\text{{O}}$, $\\text{{Mg}}>\\text{{Al}}$, $\\text{{P}}>\\text{{S}}$.`)\n")
        f.write(f"export const slaterZeffPlot = fig({js_str(ea_zeff)}, String.raw`Slater $Z_{{\\text{{eff}}}}$ increases by $+0.65$ per step across Period 2 (Li $\\to$ F).`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
