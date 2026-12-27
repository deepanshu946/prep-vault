#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EC: Networks (ec/networks)."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import numpy as np
import schemdraw.elements as elm

from flowfig import FlowSpec
from circuitfig import make_drawing, drawing_to_svg
from plotfig import PlotCanvas

THEME = 'teal'
ACC = '#0F7480'
DARK = '#0A4F58'
SOFT = '#DEF0F2'
TRAP = '#A4452C'
SLATE = '#46535F'
AMBER = '#B4570F'


def uniquify_svg_ids(svg_text: str, prefix: str) -> str:
    """Prefix all id='...' and url(#...) / href='#...' references so multiple SVGs never collide."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg_text))
    for oid in ids:
        nid = f'{prefix}_{oid}'
        svg_text = svg_text.replace(f'id="{oid}"', f'id="{nid}"')
        svg_text = svg_text.replace(f'url(#{oid})', f'url(#{nid})')
        svg_text = svg_text.replace(f'href="#{oid}"', f'href="#{nid}"')
    return svg_text


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('B', 'KCL / KVL & Graph\nNodes · Meshes · Tellegen\n(83 PYQs total)', highlight=True)
    f.node('T', 'Network Theorems\nThevenin · Norton · MPT\nSuperposition · Reciprocity')
    f.node('A', 'AC Phasors & Resonance\nComplex Power · Q · BW\nCoupled Circuits')
    f.node('R', 'Transient Response\n1st Order (RC/RL) · 2nd (RLC)\nLaplace s-Domain (16 PYQs)')
    f.node('P', 'Two-Port Networks\nZ · Y · h · g · ABCD · S\nCascade (26 PYQs)')
    f.edge('B', 'T', 'linear')
    f.edge('B', 'A', 'jω')
    f.edge('T', 'A', 'Zth, Zₗ*')
    f.edge('B', 'R', 'd/dt, s')
    f.edge('A', 'P', 'ports')
    f.edge('R', 'P', 'H(s)')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE EC Networks concept map connecting KCL/KVL, network theorems, AC resonance, transients, and two-port networks'),
        'net_map'
    )


def make_thevenin_norton() -> str:
    with make_drawing(theme=THEME, unit=2.4, fontsize=9.5) as d:
        # Thevenin equivalent (left)
        Vth = d.add(elm.SourceV().up().label('Vth', loc='left'))
        d.add(elm.Resistor().right().label('Rth', loc='top'))
        d.add(elm.Dot(open=True).label('a', loc='right'))
        d.push()
        d.move(dx=0, dy=-2.4)
        d.add(elm.Dot(open=True).label('b', loc='right'))
        d.add(elm.Line().left().tox(Vth.start))
        d.pop()

        # Divider arrow
        d.add(elm.Gap().right().length(1.2).label('⇔', loc='bottom', fontsize=14, color=DARK))

        # Norton equivalent (right)
        d.move(dx=0.8, dy=-2.4)
        p_bot = d.here
        In = d.add(elm.SourceI().up().label('IN = Vth/Rth', loc='left'))
        p_top = d.here
        d.add(elm.Line().right().length(1.6))
        d.add(elm.Resistor().down().label('RN = Rth', loc='right'))
        d.add(elm.Line().left().tox(p_bot))
        d.move_from(p_top, dx=1.6, dy=0)
        d.add(elm.Line().right().length(1.2))
        d.add(elm.Dot(open=True).label('a', loc='right'))
        d.move_from(p_bot, dx=2.8, dy=0)
        d.add(elm.Dot(open=True).label('b', loc='right'))

        svg = drawing_to_svg(d, aria_label='Thevenin and Norton equivalent circuits')
    return uniquify_svg_ids(svg, 'net_thn')


def make_rlc_resonance() -> str:
    w = np.linspace(0.25, 2.5, 400)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='ω / ω₀', ylabel='|I| / I₀', zero_axes=False)
    for Q, col, ls in [(5.0, ACC, '-'), (2.0, AMBER, '--'), (1.0, SLATE, '-.')]:
        mag = 1.0 / np.sqrt(1.0 + (Q * (w - 1.0 / w)) ** 2)
        pc.plot(w, mag, color=col, lw=1.7, ls=ls, label=f'Q = {int(Q)}')
    pc.ax.axhline(1.0 / np.sqrt(2.0), color=TRAP, linestyle=':', linewidth=1.1, label='1/√2 (-3 dB)')
    pc.ax.axvline(1.0, color='#888888', linestyle=':', linewidth=0.9)
    pc.point(1.0, 1.0, label='ω₀', dx=6, dy=-2, color=TRAP)
    pc.ax.set_xlim(0.25, 2.5)
    pc.ax.set_ylim(0, 1.12)
    svg = pc.to_svg(aria_label='Series RLC resonance current magnitude vs normalized frequency for Q=1, 2, 5', legend=True)
    return uniquify_svg_ids(svg, 'net_res')


def make_rc_transient() -> str:
    t = np.linspace(0, 5.5, 300)
    v_charge = 1.0 - np.exp(-t)
    v_discharge = np.exp(-t)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='t / τ', ylabel='v(t) / V₀', zero_axes=False)
    pc.plot(t, v_charge, color=ACC, lw=1.8, label='Charging: 1 - e⁻ᵗ/τ')
    pc.plot(t, v_discharge, color=TRAP, lw=1.7, ls='--', label='Discharging: e⁻ᵗ/τ')
    pc.ax.axhline(1.0, color='#888888', linestyle=':', linewidth=0.9)
    pc.point(1.0, 0.632, label='0.632', dx=4, dy=-10, color=ACC)
    pc.point(1.0, 0.368, label='0.368', dx=4, dy=4, color=TRAP)
    pc.point(5.0, 1.0 - np.exp(-5.0), label='5τ (99.3%)', dx=-38, dy=-12, color=DARK)
    pc.ax.set_xlim(0, 5.5)
    pc.ax.set_ylim(0, 1.12)
    svg = pc.to_svg(aria_label='First-order RC charging and discharging transient response', legend=True)
    return uniquify_svg_ids(svg, 'net_rc')


def make_rlc_damping() -> str:
    t = np.linspace(0, 12.0, 400)
    # Unit step response of standard 2nd order system
    # Underdamped: zeta = 0.25
    z1 = 0.25
    wd1 = np.sqrt(1 - z1**2)
    y_under = 1 - np.exp(-z1 * t) * (np.cos(wd1 * t) + (z1 / wd1) * np.sin(wd1 * t))
    # Critically damped: zeta = 1.0
    y_crit = 1 - (1 + t) * np.exp(-t)
    # Overdamped: zeta = 2.0
    z3 = 2.0
    s1 = -z3 + np.sqrt(z3**2 - 1)
    s2 = -z3 - np.sqrt(z3**2 - 1)
    y_over = 1 + (s2 * np.exp(s1 * t) - s1 * np.exp(s2 * t)) / (s1 - s2)

    pc = PlotCanvas(theme=THEME, width_in=3.9, height_in=2.25, xlabel='ω₀ t', ylabel='y(t)', zero_axes=False)
    pc.plot(t, y_under, color=TRAP, lw=1.7, label='ζ = 0.25 (Underdamped)')
    pc.plot(t, y_crit, color=ACC, lw=1.8, label='ζ = 1.0 (Critical)')
    pc.plot(t, y_over, color=SLATE, lw=1.6, ls='--', label='ζ = 2.0 (Overdamped)')
    pc.ax.axhline(1.0, color='#888888', linestyle=':', linewidth=0.9)
    pc.ax.set_xlim(0, 12.0)
    pc.ax.set_ylim(0, 1.55)
    svg = pc.to_svg(aria_label='Second-order RLC unit step response comparing underdamped, critically damped, and overdamped cases', legend=True)
    return uniquify_svg_ids(svg, 'net_rlc')


def make_two_port() -> str:
    with make_drawing(theme=THEME, unit=2.2, fontsize=9.5) as d:
        # Left port terminals
        d.add(elm.Dot(open=True).label('+', loc='top'))
        p1_top = d.here
        d.add(elm.Line().right().length(1.4).label('I₁', loc='top'))
        box_tl = d.here
        d.add(elm.Line().right().length(2.4))
        box_tr = d.here
        d.add(elm.Line().right().length(1.4).label('I₂', loc='top'))
        p2_top = d.here
        d.add(elm.Dot(open=True).label('+', loc='top'))

        # Box body
        d.move_from(box_tl, dx=0, dy=-2.2)
        box_bl = d.here
        d.add(elm.Rect(corner1=box_bl, corner2=box_tr, fill=SOFT, lw=1.4, color=ACC))
        d.add(elm.Label().at(((box_tl[0] + box_tr[0]) / 2, (box_tl[1] + box_bl[1]) / 2)).label('Two-Port (Z, Y, h, ABCD)', color=DARK, fontsize=8.4))

        # Bottom wires
        d.move(dx=-5.2, dy=-2.2)
        d.add(elm.Dot(open=True).label('−', loc='bottom'))
        d.add(elm.Line().right().length(1.4))
        d.move(dx=2.4, dy=0)
        d.add(elm.Line().right().length(1.4))
        d.add(elm.Dot(open=True).label('−', loc='bottom'))

        # Port voltage labels
        d.add(elm.Label().at((p1_top[0] - 0.15, p1_top[1] - 1.1)).label('V₁', color=DARK, fontsize=10))
        d.add(elm.Label().at((p2_top[0] + 0.15, p2_top[1] - 1.1)).label('V₂', color=DARK, fontsize=10))

        svg = drawing_to_svg(d, aria_label='Two-port network with standard port voltages V1, V2 and inward currents I1, I2')
    return uniquify_svg_ids(svg, 'net_tp')


def make_series_rlc_circuit() -> str:
    with make_drawing(theme=THEME, unit=2.2, fontsize=9.5) as d:
        V = d.add(elm.SourceSin().up().label('v(t)', loc='left'))
        d.add(elm.Resistor().right().label('R', loc='top'))
        d.add(elm.Inductor().right().label('L', loc='top'))
        d.add(elm.Capacitor().down().label('C', loc='right'))
        d.add(elm.Line().left().tox(V.start))
        d.add(elm.CurrentLabelInline(direction='in').at((V.start[0] + 0.9, V.end[1])).label('i(t)'))
        svg = drawing_to_svg(d, aria_label='Series RLC AC circuit')
    return uniquify_svg_ids(svg, 'net_srlc')


def main():
    figs = {
        'conceptMap': make_concept_map(),
        'theveninNorton': make_thevenin_norton(),
        'rlcResonance': make_rlc_resonance(),
        'rcTransient': make_rc_transient(),
        'rlcDamping': make_rlc_damping(),
        'twoPort': make_two_port(),
        'seriesRlc': make_series_rlc_circuit(),
    }
    out_dir = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_ec', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'ec-networks.mjs')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated by tools/notes/gen_gate_ec_net_figs.py\n')
        for k, v in figs.items():
            f.write(f'export const {k} = {json.dumps(v)};\n')
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
