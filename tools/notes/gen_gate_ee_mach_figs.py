#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EE: Electrical Machines (ee/ee-electrical-machines)."""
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
TRAP = '#A4452C'
SLATE = '#46535F'
TEAL = '#0F7480'
OCEAN = '#23508A'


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
    f.node('E', 'Electromagnetic\nEnergy Conversion\n(28 PYQs total)', highlight=True)
    f.node('T', 'Transformers (14 PYQs)\nEMF · Equiv. Ckt · OC/SC\nEff. · VR · Auto · 3-φ')
    f.node('S', 'Synchronous (9 PYQs)\nEMF · Cylindrical · Salient\nV-Curves · Parallel Ops')
    f.node('I', 'Induction (5 PYQs)\nSlip · Power Flow · T-s\nStarting · Speed Control')
    f.node('A', 'Core Analysis Tools\nPhasor Diagrams · pu\nVector Groups (Yy/Dd/Yd)')
    f.edge('E', 'T', 'static')
    f.edge('E', 'S', 'ω = ωs')
    f.edge('E', 'I', 's > 0')
    f.edge('T', 'A', 'ref. prim.')
    f.edge('S', 'A', 'δ, Ef')
    f.edge('I', 'A', 'R2′/s')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE EE Electrical Machines concept map connecting transformers, synchronous machines, induction machines, and core analysis tools'),
        'mach_map'
    )


def make_xfmr_equiv() -> str:
    with make_drawing(theme=THEME, unit=2.2, fontsize=9.0) as d:
        V1 = d.add(elm.SourceV().up().label('V₁', loc='left'))
        d.add(elm.Resistor().right().label('R₁', loc='top'))
        d.add(elm.Inductor().right().label('jX₁', loc='top'))
        p_mid = d.here
        d.push()
        d.add(elm.Line().down().length(0.4))
        p_br = d.here
        d.push()
        d.add(elm.Line().left().length(0.6))
        d.add(elm.Resistor().down().length(1.4).label('Rc', loc='left'))
        d.add(elm.Line().right().length(0.6))
        d.pop()
        d.add(elm.Line().right().length(0.6))
        d.add(elm.Inductor().down().length(1.4).label('jXm', loc='right'))
        d.add(elm.Line().left().length(0.6))
        d.add(elm.Line().down().length(0.4))
        p_bot = d.here
        d.add(elm.Line().left().tox(V1.start))
        d.pop()
        d.add(elm.Resistor().right().label("R₂'", loc='top'))
        d.add(elm.Inductor().right().label("jX₂'", loc='top'))
        p_out_t = d.here
        d.add(elm.Dot(open=True).label("V₂'", loc='right'))
        d.move_from(p_out_t, dx=0, dy=-2.2)
        d.add(elm.Dot(open=True))
        d.add(elm.Line().left().tox(p_bot))
        svg = drawing_to_svg(d, aria_label='Single-phase transformer exact equivalent circuit referred to primary')
    return uniquify_svg_ids(svg, 'mach_xfmr')


def make_oc_sc_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('OC', 'OC Test (LV side)\nRated V₁ · I₀, W₀', highlight=True)
    f.node('SC', 'SC Test (HV side)\nRated I₁ · Vsc, Wsc', highlight=True)
    f.node('SH', 'Shunt Branch\nRc = V₁²/W₀ · Xm = V₁/Im')
    f.node('SE', 'Series Branch\nReq = Wsc/Isc² · Xeq')
    f.node('OUT', 'Performance\nη(x) · VR(PF)')
    f.edge('OC', 'SH', 'core')
    f.edge('SC', 'SE', 'Cu')
    f.edge('SH', 'OUT', 'Pi')
    f.edge('SE', 'OUT', 'Pcu,fl')
    return uniquify_svg_ids(
        f.to_svg(aria_label='Open-circuit and short-circuit transformer test parameter extraction flowchart'),
        'mach_ocsc'
    )


def make_xfmr_eff() -> str:
    x = np.linspace(0.05, 1.4, 300)
    S = 100.0  # kVA
    Pi = 1.0   # kW core loss
    Pcu = 2.0  # kW full-load copper loss
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Load fraction x = S / Srated', ylabel='Efficiency η (%)', zero_axes=False)
    for pf, col, ls, lbl in [(1.0, ACC, '-', 'UPF (1.0)'), (0.8, OCEAN, '--', '0.8 lag/lead'), (0.6, SLATE, '-.', '0.6 lag/lead')]:
        eta = 100.0 * (x * S * pf) / (x * S * pf + Pi + (x ** 2) * Pcu)
        pc.plot(x, eta, color=col, lw=1.7, ls=ls, label=lbl)
    x_max = np.sqrt(Pi / Pcu)
    eta_max = 100.0 * (x_max * S * 1.0) / (x_max * S * 1.0 + 2 * Pi)
    pc.ax.axvline(x_max, color=TRAP, linestyle=':', linewidth=1.0)
    pc.point(x_max, eta_max, label='xmax = √(Pi/Pcu)', dx=6, dy=-12, color=TRAP)
    pc.ax.set_xlim(0.05, 1.4)
    pc.ax.set_ylim(88, 99.5)
    svg = pc.to_svg(aria_label='Transformer efficiency versus load fraction for power factors 1.0, 0.8, and 0.6', legend=True)
    return uniquify_svg_ids(svg, 'mach_eff')


def make_im_equiv() -> str:
    with make_drawing(theme=THEME, unit=2.2, fontsize=9.0) as d:
        V1 = d.add(elm.SourceV().up().label('V₁', loc='left'))
        d.add(elm.Resistor().right().label('R₁', loc='top'))
        d.add(elm.Inductor().right().label('jX₁', loc='top'))
        p_mid = d.here
        d.push()
        d.add(elm.Inductor().down().length(2.2).label('jXm', loc='left'))
        p_bot = d.here
        d.add(elm.Line().left().tox(V1.start))
        d.pop()
        d.add(elm.Inductor().right().label("jX₂'", loc='top'))
        d.add(elm.Resistor().right().label("R₂'", loc='top'))
        d.add(elm.Resistor().down().length(2.2).label("R₂'(1−s)/s", loc='right'))
        d.add(elm.Line().left().tox(p_bot))
        svg = drawing_to_svg(d, aria_label='Per-phase equivalent circuit of a three-phase induction motor showing load resistance R2 prime times (1-s)/s')
    return uniquify_svg_ids(svg, 'mach_im')


def make_im_ts() -> str:
    s = np.linspace(-0.4, 1.5, 400)
    R2 = 0.2
    X2 = 1.0
    # Simplified Thevenin torque curve (normalized so Tmax = 1)
    T = (2.0 * (R2 / s) / ((R2 / s) ** 2 + X2 ** 2)) / (1.0 / X2)
    T = np.where(np.abs(s) < 0.015, np.nan, T)
    pc = PlotCanvas(theme=THEME, width_in=4.0, height_in=2.3, xlabel='Slip s = (Ns − Nr) / Ns', ylabel='Torque T / Tmax', zero_axes=False)
    pc.plot(s, T, color=ACC, lw=1.9, label='T(s) curve')
    pc.ax.axhline(0, color='#44403B', linewidth=0.9)
    pc.ax.axvline(0, color='#44403B', linewidth=0.9)
    pc.ax.axvline(1.0, color='#888888', linestyle=':', linewidth=0.9)
    pc.ax.axvspan(0, 1, color=SOFT, alpha=0.35, label='Motoring (0<s<1)')
    pc.point(R2 / X2, 1.0, label='sm = R2′/X2′', dx=8, dy=-6, color=TRAP)
    T_start = (2.0 * R2 / (R2 ** 2 + X2 ** 2)) * X2
    pc.point(1.0, T_start, label='Tst (s=1)', dx=-38, dy=8, color=OCEAN)
    pc.ax.set_xlim(-0.4, 1.5)
    pc.ax.set_ylim(-1.15, 1.2)
    svg = pc.to_svg(aria_label='Induction motor torque-slip characteristic showing generating, motoring, and braking regions', legend=True)
    return uniquify_svg_ids(svg, 'mach_ts')


def make_sync_power() -> str:
    deg = np.linspace(0, 180, 300)
    rad = np.deg2rad(deg)
    P_cyl = 1.0 * np.sin(rad)
    P_rel = 0.28 * np.sin(2.0 * rad)
    P_sal = P_cyl + P_rel
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Load angle δ (electrical degrees)', ylabel='Power P (pu)', zero_axes=False)
    pc.plot(deg, P_sal, color=ACC, lw=1.9, label='Salient: sinδ + k·sin2δ')
    pc.plot(deg, P_cyl, color=OCEAN, lw=1.4, ls='--', label='Cylindrical: sinδ')
    pc.plot(deg, P_rel, color=TEAL, lw=1.3, ls=':', label='Reluctance: k·sin2δ')
    idx = np.argmax(P_sal)
    pc.point(deg[idx], P_sal[idx], label=f'δmax ≈ {deg[idx]:.0f}°', dx=4, dy=-12, color=TRAP)
    pc.ax.axhline(0, color='#44403B', linewidth=0.8)
    pc.ax.set_xlim(0, 180)
    pc.ax.set_ylim(-0.35, 1.32)
    svg = pc.to_svg(aria_label='Salient-pole and cylindrical-rotor synchronous machine power-angle curves', legend=True)
    return uniquify_svg_ids(svg, 'mach_pwr')


def make_sync_vee() -> str:
    If = np.linspace(0.3, 2.0, 200)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Field current If (pu)', ylabel='Armature current Ia (pu)', zero_axes=False)
    for P, If0, col, ls, lbl in [
        (0.0, 1.0, SLATE, ':', 'No load'),
        (0.5, 1.06, OCEAN, '--', 'Half load'),
        (1.0, 1.15, ACC, '-', 'Full load'),
    ]:
        Ia = np.sqrt(P ** 2 + (1.35 * (If - If0)) ** 2)
        pc.plot(If, Ia, color=col, lw=1.7, ls=ls, label=lbl)
    # UPF locus line
    pc.plot([1.0, 1.06, 1.15], [0.05, 0.5, 1.0], color=TRAP, lw=1.2, ls='-.', label='UPF locus')
    pc.ax.set_xlim(0.3, 2.0)
    pc.ax.set_ylim(0, 1.55)
    svg = pc.to_svg(aria_label='Synchronous motor V-curves showing armature current versus field current at no load, half load, and full load', legend=True)
    return uniquify_svg_ids(svg, 'mach_vee')


def main():
    out_dir = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_ee', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'map': make_concept_map(),
        'xfmr_equiv': make_xfmr_equiv(),
        'oc_sc_flow': make_oc_sc_flow(),
        'xfmr_eff': make_xfmr_eff(),
        'im_equiv': make_im_equiv(),
        'im_ts': make_im_ts(),
        'sync_power': make_sync_power(),
        'sync_vee': make_sync_vee(),
    }
    out_path = os.path.join(out_dir, 'ee-ee-electrical-machines.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(figs, f, ensure_ascii=False, indent=2)
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
