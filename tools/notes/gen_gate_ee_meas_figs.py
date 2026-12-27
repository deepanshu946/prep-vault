#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EE: Electrical & Electronics Measurement."""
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

THEME = 'saffron'
ACC = '#B4570F'
DARK = '#7C3A07'
SOFT = '#FBEBDB'
SLATE = '#46535F'
TEAL = '#0F7480'
TRAP = '#A4452C'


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
    f.node('E', 'Error Analysis\nLimiting · RSS · Stats\n(2 PYQs)', highlight=True)
    f.node('M', 'Analog & Digital Meters\nPMMC · MI · Shunt\nDVM · Dual-Slope (5 PYQs)')
    f.node('B', 'R/L/C & AC Bridges\nWheatstone · Kelvin\nMaxwell · Schering (10 PYQs)', highlight=True)
    f.node('P', 'Power & Energy\nWattmeter · 2-Wattmeter\nEnergy Meter (6 PYQs)')
    f.node('I', 'Potentiometers\n& CT / PT\nRatio & Phase Err (2 PYQs)')
    f.node('C', 'CRO & Lissajous\nDeflection · f ratio\nPhase φ (1 PYQ)')
    f.edge('E', 'M', 'accuracy')
    f.edge('E', 'B', 'ΔR/R')
    f.edge('M', 'P', 'V, I, φ')
    f.edge('M', 'I', 'extend range')
    f.edge('B', 'I', 'null balance')
    f.edge('M', 'C', 'waveform')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE EE Measurement concept map connecting error analysis, meters, bridges, power, CT/PT, and CRO'),
        'meas_map'
    )


def make_wheatstone_bridge() -> str:
    with make_drawing(theme=THEME, unit=2.4, fontsize=9.5) as d:
        # Diamond corners: A(left), B(top), C(right), D(bottom)
        d.push()
        A = d.here
        d.add(elm.Dot().label('A', loc='left'))
        r1 = d.add(elm.Resistor().at(A).to((2.2, 1.8)).label('P', loc='top'))
        B = d.here
        d.add(elm.Dot().label('B', loc='top'))
        r2 = d.add(elm.Resistor().at(B).to((4.4, 0)).label('Q', loc='top'))
        C = d.here
        d.add(elm.Dot().label('C', loc='right'))
        r3 = d.add(elm.Resistor().at(A).to((2.2, -1.8)).label('R', loc='bottom'))
        D = d.here
        d.add(elm.Dot().label('D', loc='bottom'))
        r4 = d.add(elm.Resistor().at(D).to(C).label('S (Rx)', loc='bottom'))
        # Galvanometer B to D
        d.add(elm.MeterA().at(B).to(D).label('G', loc='right'))
        # Battery A to C below
        d.add(elm.Line().at(A).down().length(2.4))
        d.add(elm.Line().right().length(1.6))
        d.add(elm.SourceV().right().length(1.2).label('E, r', loc='bottom'))
        d.add(elm.Line().right().length(1.6))
        d.add(elm.Line().up().to(C))
        svg = drawing_to_svg(d, aria_label='Wheatstone bridge with arms P, Q, R, S, galvanometer G, and supply E')
    return uniquify_svg_ids(svg, 'meas_wb')


def make_maxwell_bridge() -> str:
    with make_drawing(theme=THEME, unit=2.3, fontsize=9.0) as d:
        A = (0, 0)
        B = (2.3, 1.9)
        C = (4.6, 0)
        D = (2.3, -1.9)
        # Arm 1 (A-B): R1 in parallel with C1
        d.add(elm.Line().at(A).to((0.5, 0.42)))
        d.add(elm.Resistor().at((0.5, 0.42)).to((1.8, 1.48)).label('R₁', loc='bottom'))
        d.add(elm.Line().at((0.5, 0.42)).up().length(0.8))
        d.add(elm.Capacitor().to((1.8, 2.28)).label('C₁', loc='top'))
        d.add(elm.Line().to((1.8, 1.48)))
        d.add(elm.Line().at((1.8, 1.48)).to(B))
        # Arm 2 (B-C): R2
        d.add(elm.Resistor().at(B).to(C).label('R₂', loc='top'))
        # Arm 3 (A-D): R3
        d.add(elm.Resistor().at(A).to(D).label('R₃', loc='bottom'))
        # Arm 4 (D-C): L4 + R4 (unknown)
        d.add(elm.Resistor().at(D).to((3.45, -0.95)).label('Rₓ', loc='bottom'))
        d.add(elm.Inductor2().at((3.45, -0.95)).to(C).label('Lₓ', loc='bottom'))
        # Detector B to D
        d.add(elm.MeterA().at(B).to(D).label('D', loc='right'))
        # AC Source
        d.add(elm.Line().at(A).down().length(2.4))
        d.add(elm.SourceSin().right().to((4.6, -2.4)).label('AC Source (ω)', loc='bottom'))
        d.add(elm.Line().up().to(C))
        svg = drawing_to_svg(d, aria_label='Maxwell inductance-capacitance AC bridge circuit')
    return uniquify_svg_ids(svg, 'meas_mx')


def make_ammeter_shunt() -> str:
    with make_drawing(theme=THEME, unit=2.4, fontsize=9.5) as d:
        d.add(elm.Dot(open=True).at((0, 1.2)).label('I', loc='left'))
        d.add(elm.Line().right().length(1.2))
        n1 = d.here
        d.add(elm.Dot())
        d.add(elm.Line().right().length(1.0))
        d.add(elm.MeterA().right().length(1.6).label('Im, Rm, Lm', loc='top'))
        d.add(elm.Line().right().length(1.0))
        n2 = d.here
        d.add(elm.Dot())
        d.add(elm.Line().right().length(1.2))
        d.add(elm.Dot(open=True).label('I', loc='right'))
        # Shunt branch below
        d.add(elm.Line().at(n1).down().length(1.5))
        d.add(elm.Resistor().right().length(1.8).label('Rsh', loc='bottom'))
        d.add(elm.Inductor2().right().length(1.8).label('Lsh', loc='bottom'))
        d.add(elm.Line().up().to(n2))
        svg = drawing_to_svg(d, aria_label='Ammeter range extension with shunt resistance Rsh and inductance Lsh')
    return uniquify_svg_ids(svg, 'meas_sh')


def make_ct_pt_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('L', 'Power Line (HV)', highlight=True)
    f.node('CT', 'CT: Series Primary')
    f.node('PT', 'PT: Parallel Primary')
    f.node('M', 'Meter / Relay')
    f.edge('L', 'CT', 'I₁')
    f.edge('L', 'PT', 'V₁')
    f.edge('CT', 'M', '5A/1A')
    f.edge('PT', 'M', '110V')
    return uniquify_svg_ids(
        f.to_svg(aria_label='Comparison of CT series connection and PT parallel connection for instrument metering'),
        'meas_ctpt'
    )


def make_two_wattmeter_plot() -> str:
    phi_deg = np.linspace(0, 90, 300)
    phi = np.deg2rad(phi_deg)
    # W2/W1 = cos(60+phi)/cos(60-phi)
    w1 = np.cos(np.deg2rad(60) - phi)
    w2 = np.cos(np.deg2rad(60) + phi)
    ratio = w2 / w1

    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Load phase angle φ (deg)', ylabel='Reading ratio W₂ / W₁', zero_axes=False)
    pc.plot(phi_deg, ratio, color=ACC, lw=1.9, label='W₂/W₁')
    pc.ax.axhline(0, color='#888888', lw=0.9, ls='--')
    pc.point(0, 1.0, label='UPF (W₁=W₂)', dx=6, dy=-8, color=DARK)
    pc.point(60, 0.0, label='pf=0.5 (W₂=0)', dx=-46, dy=8, color=TRAP)
    pc.point(90, -1.0, label='pf=0 (W₂=−W₁)', dx=-66, dy=8, color=TEAL)
    pc.ax.set_xlim(0, 92)
    pc.ax.set_ylim(-1.18, 1.2)
    svg = pc.to_svg(aria_label='Two-wattmeter reading ratio W2/W1 versus load power factor angle phi', legend=False)
    return uniquify_svg_ids(svg, 'meas_2w')


def make_lissajous_plot() -> str:
    t = np.linspace(0, 2 * np.pi, 400)
    phi = np.deg2rad(30)
    x = np.sin(t)
    y = np.sin(t + phi)
    y0 = np.sin(phi)

    pc = PlotCanvas(theme=THEME, width_in=3.4, height_in=2.2, xlabel='X input (Vx)', ylabel='Y input (Vy)', zero_axes=True)
    pc.plot(x, y, color=ACC, lw=1.9, label='Lissajous (φ=30°)')
    pc.point(0, y0, label='y₀ = Ym sinφ', dx=8, dy=-2, color=TRAP)
    pc.point(0, 1.0, label='Ym', dx=8, dy=-10, color=DARK)
    pc.ax.set_xlim(-1.25, 1.25)
    pc.ax.set_ylim(-1.25, 1.25)
    svg = pc.to_svg(aria_label='Lissajous ellipse showing y-intercept y0 and peak amplitude Ym for phase measurement', legend=False)
    return uniquify_svg_ids(svg, 'meas_lis')


def main():
    os.makedirs('tools/notes/sheets/gate_ee/figs', exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'wheatstoneBridge': make_wheatstone_bridge(),
        'maxwellBridge': make_maxwell_bridge(),
        'ammeterShunt': make_ammeter_shunt(),
        'ctPtFlow': make_ct_pt_flow(),
        'twoWattmeterPlot': make_two_wattmeter_plot(),
        'lissajousPlot': make_lissajous_plot(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_ee_meas_figs.py — do not hand-edit.']
    for k, v in figs.items():
        lines.append(f'export const {k} = {json.dumps(v)};')
    out_path = 'tools/notes/sheets/gate_ee/figs/ee-ee-electrical-and-electronics-measurement.mjs'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
