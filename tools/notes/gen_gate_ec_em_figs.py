#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE EC Electromagnetics (ec/electromagnetics)."""
import os
import re
import sys
import json
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas
from circuitfig import make_drawing, drawing_to_svg
import schemdraw.elements as elm

THEME = 'teal'
ACC = '#0F7480'
DARK = '#0A4F58'
SOFT = '#DEF0F2'
TRAP = '#A4452C'


def uniquify_svg_ids(svg: str, prefix: str) -> str:
    """Prefix all id='...' and corresponding url(#...) / href='#...' references."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def make_concept_map():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('E', 'Electrostatics\nGauss · Coulomb\nPotential · Cap.')
    f.node('M', 'Magnetostatics\nBiot-Savart · Ampère\nForce · Inductance')
    f.node('W', 'Maxwell & Waves\nDisplacement I\nUPW · Polarization', highlight=True)
    f.node('T', 'Transmission Lines\nΓ · VSWR · Zin\nSmith Chart')
    f.node('G', 'Waveguides &\nAntennas\nTE/TM · Friis')
    f.edge('E', 'W', '∇×E = −∂B/∂t')
    f.edge('M', 'W', '∇×H = J + ∂D/∂t')
    f.edge('W', 'T', 'TEM mode')
    f.edge('W', 'G', 'guided & radiated')
    return uniquify_svg_ids(f.to_svg(aria_label='Electromagnetics concept map'), 'em_map')


def make_polarization_plot():
    pc = PlotCanvas(theme=THEME, width_in=3.4, height_in=2.3, xlabel='Ex / E0', ylabel='Ey / E0', zero_axes=True)
    t = np.linspace(0, 2 * np.pi, 300)
    # Circular polarization (equal amplitude, 90 deg phase)
    pc.plot(np.cos(t), np.sin(t), color=ACC, lw=2.0, label='Circular (CP)')
    # Elliptical polarization
    pc.plot(1.0 * np.cos(t), 0.55 * np.sin(t + np.pi / 6), color=DARK, lw=1.4, ls='--', label='Elliptical (EP)')
    # Linear polarization (45 deg)
    s = np.linspace(-0.85, 0.85, 50)
    pc.plot(s, s, color=TRAP, lw=1.5, ls=':', label='Linear (LP)')
    pc.ax.set_xlim(-1.25, 1.25)
    pc.ax.set_ylim(-1.25, 1.25)
    pc.ax.set_aspect('equal', adjustable='box')
    pc.ax.legend(loc='upper left', bbox_to_anchor=(1.02, 1.0), fontsize=6.5, frameon=False)
    return uniquify_svg_ids(pc.to_svg(aria_label='Plane wave polarization loci in xy plane', legend=False), 'em_pol')


def make_skin_depth_plot():
    pc = PlotCanvas(theme=THEME, width_in=3.4, height_in=2.1, xlabel='Depth z / δ', ylabel='|E(z)| / E0')
    x = np.linspace(0, 5.0, 250)
    y = np.exp(-x)
    pc.plot(x, y, color=ACC, lw=2.1, label='exp(−αz)')
    pc.ax.axvline(1.0, color=TRAP, lw=1.1, ls='--')
    pc.ax.axhline(np.exp(-1.0), color=TRAP, lw=1.0, ls=':')
    pc.point(1.0, np.exp(-1.0), '36.8% at z = δ', dx=6, dy=8, color=TRAP)
    pc.point(3.0, np.exp(-3.0), '5% at 3δ', dx=4, dy=8, color=DARK)
    pc.ax.set_xlim(0, 5.0)
    pc.ax.set_ylim(0, 1.08)
    return uniquify_svg_ids(pc.to_svg(aria_label='Skin depth exponential attenuation curve', legend=True), 'em_skin')


def make_tx_line_circuit():
    with make_drawing(theme=THEME, unit=2.0, fontsize=9) as d:
        d.add(elm.Dot(open=True).label('+', loc='left'))
        d.add(elm.Resistor().right().label('R Δz'))
        d.add(elm.Inductor2(loops=3).right().label('L Δz'))
        d.push()
        d.add(elm.Line().right().length(0.6))
        d.add(elm.Dot(open=True))
        d.pop()
        d.push()
        d.add(elm.Resistor().down().label('G Δz', loc='bottom'))
        d.add(elm.Dot())
        d.pop()
        d.add(elm.Line().right().length(1.1))
        d.push()
        d.add(elm.Capacitor().down().label('C Δz', loc='bottom'))
        d.add(elm.Line().left().length(1.1))
        d.add(elm.Line().left().length(4.0))
        d.add(elm.Dot(open=True).label('−', loc='left'))
        d.pop()
        d.add(elm.Line().right().length(0.7))
        d.add(elm.Dot(open=True))
        svg = drawing_to_svg(d, aria_label='Distributed RLCG transmission line elemental section')
    return uniquify_svg_ids(svg, 'em_txc')


def make_standing_wave_plot():
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.15, xlabel='Distance from load d / λ', ylabel='|V(d)| / V⁺')
    d_lam = np.linspace(0, 1.0, 400)
    beta_d = 2 * np.pi * d_lam
    for g, col, ls, lbl in [
        (0.5, ACC, '-', '|Γ| = 0.5 (VSWR = 3)'),
        (0.333, DARK, '--', '|Γ| = 1/3 (VSWR = 2)'),
        (0.0, TRAP, ':', '|Γ| = 0 (Matched)'),
    ]:
        v = np.sqrt(1 + g**2 + 2 * g * np.cos(2 * beta_d))
        pc.plot(d_lam, v, color=col, lw=1.8 if g == 0.5 else 1.3, ls=ls, label=lbl)
    pc.point(0.0, 1.5, 'Vmax', dx=5, dy=-2, color=ACC)
    pc.point(0.25, 0.5, 'Vmin', dx=4, dy=-10, color=ACC)
    pc.ax.set_xlim(0, 1.0)
    pc.ax.set_ylim(0.25, 1.75)
    return uniquify_svg_ids(pc.to_svg(aria_label='Voltage standing wave pattern along lossless line', legend=True), 'em_vswr')


def make_waveguide_dispersion():
    pc = PlotCanvas(theme=THEME, width_in=3.5, height_in=2.15, xlabel='Phase constant β (norm.)', ylabel='ω / ωc (TE10)')
    b = np.linspace(0, 3.0, 250)
    # Light line (TEM)
    pc.plot(b, b, color='#888888', lw=1.1, ls=':', label='TEM (ω = βc)')
    # TE10 cutoff = 1
    pc.plot(b, np.sqrt(1.0 + b**2), color=ACC, lw=2.0, label='TE10 (fc = 1)')
    # TE20 / TE01 cutoff = 2 (assuming a = 2b)
    pc.plot(b, np.sqrt(4.0 + b**2), color=DARK, lw=1.6, ls='--', label='TE20 / TE01 (fc = 2)')
    pc.point(0.0, 1.0, 'fc10', dx=6, dy=-2, color=TRAP)
    pc.ax.set_xlim(0, 3.0)
    pc.ax.set_ylim(0, 3.6)
    return uniquify_svg_ids(pc.to_svg(aria_label='Rectangular waveguide dispersion diagram', legend=True), 'em_wg')


def make_smith_workflow():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('L', 'Normalize Load\nzL = ZL / Z0')
    f.node('G', 'Reflection Coeff.\nΓL = (zL−1)/(zL+1)')
    f.node('R', 'Rotate CW\nby 2βd (towards gen.)', highlight=True)
    f.node('I', 'Read Zin & VSWR\nS = (1+|Γ|)/(1−|Γ|)')
    f.edge('L', 'G', 'plot')
    f.edge('G', 'R', 'same |Γ| circle')
    f.edge('R', 'I', 'λ/2 = full turn')
    return uniquify_svg_ids(f.to_svg(aria_label='Smith chart impedance transformation workflow'), 'em_smith')


def main():
    figs = {
        'conceptMap': make_concept_map(),
        'polarizationPlot': make_polarization_plot(),
        'skinDepthPlot': make_skin_depth_plot(),
        'txLineCircuit': make_tx_line_circuit(),
        'standingWavePlot': make_standing_wave_plot(),
        'waveguideDispersion': make_waveguide_dispersion(),
        'smithWorkflow': make_smith_workflow(),
    }
    out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ec', 'figs', 'gate_ec-ec-electromagnetics.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    lines = ['// Auto-generated by tools/notes/gen_gate_ec_em_figs.py — do not edit by hand.\n']
    for name, svg in figs.items():
        lines.append(f'export const {name} = {json.dumps(svg)};\n')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(''.join(lines))
    print(f'Wrote {len(figs)} SVGs to {out_path}')


if __name__ == '__main__':
    main()
