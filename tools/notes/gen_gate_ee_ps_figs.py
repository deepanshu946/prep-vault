#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EE: Power System Analysis (ee/ee-power-system-analysis)."""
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
DARK = '#7C3A08'
SOFT = '#FBE8D6'
TEAL = '#0F7480'
TRAP = '#A4452C'
SLATE = '#46535F'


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
    f.node('PU', 'Per-Unit & Models\nZpu, Base Change\n(20 PYQs)', highlight=True)
    f.node('TL', 'Transmission Lines\nR, L, C · ABCD · Ferranti\n(18 PYQs)')
    f.node('LF', 'Load Flow Studies\nYbus · GS · NR · FDLF\n(54 PYQs)', highlight=True)
    f.node('ED', 'Economic Dispatch\nIC · Penalty Factor · Bmn\n(6 PYQs)')
    f.node('FT', 'Fault Analysis\nZbus · Symm. Comp.\n(5 PYQs)')
    f.node('ST', 'Stability & EAC\nSwing Eq. · δc · Pmax\n(7 PYQs)')
    f.node('HV', 'HVDC & Protection\nHVDC (10) · CB/Relays (10)')
    f.edge('PU', 'TL', 'Ω → pu')
    f.edge('TL', 'LF', 'Ybus')
    f.edge('PU', 'LF', 'Zpu')
    f.edge('LF', 'ED', 'Ploss')
    f.edge('PU', 'FT', 'Z1,Z2,Z0')
    f.edge('LF', 'ST', 'δ0, Pe')
    f.edge('FT', 'HV', 'Ifault')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE EE Power System Analysis concept map'),
        'ps_map'
    )


def make_pi_model() -> str:
    with make_drawing(theme=THEME, unit=2.6, fontsize=9.5) as d:
        d.add(elm.Dot(open=True).label('Vs, Is', loc='left'))
        p_in = d.here
        d.add(elm.Line().right().length(0.9))
        p1 = d.here
        d.push()
        d.add(elm.Capacitor().down().label('Y/2', loc='left'))
        p1b = d.here
        d.pop()
        d.add(elm.Resistor().right().label('Z = R + jωL', loc='top'))
        p2 = d.here
        d.push()
        d.add(elm.Capacitor().down().label('Y/2', loc='right'))
        p2b = d.here
        d.pop()
        d.add(elm.Line().right().length(0.9))
        d.add(elm.Dot(open=True).label('Vr, Ir', loc='right'))
        d.move_from(p_in, dx=0, dy=-2.6)
        d.add(elm.Dot(open=True))
        d.add(elm.Line().right().tox(p1b))
        d.add(elm.Line().right().tox(p2b))
        d.add(elm.Line().right().length(0.9))
        d.add(elm.Dot(open=True))
        svg = drawing_to_svg(d, aria_label='Nominal-pi equivalent circuit of a medium transmission line')
    return uniquify_svg_ids(svg, 'ps_pi')


def make_swing_curve() -> str:
    delta = np.linspace(0, np.pi, 300)
    deg = np.degrees(delta)
    Pm = 0.8
    Pmax_pre = 1.8
    Pmax_fault = 0.45
    Pmax_post = 1.35

    d0 = np.arcsin(Pm / Pmax_pre)
    dmax = np.pi - np.arcsin(Pm / Pmax_post)
    dc = 1.15  # illustrative clearing angle

    pc = PlotCanvas(theme=THEME, width_in=4.0, height_in=2.4, xlabel='Power Angle δ (deg)', ylabel='Power P (pu)', zero_axes=False)
    pc.plot(deg, Pmax_pre * np.sin(delta), color=ACC, lw=1.8, label='Pre-fault')
    pc.plot(deg, Pmax_post * np.sin(delta), color=TEAL, lw=1.6, ls='--', label='Post-fault')
    pc.plot(deg, Pmax_fault * np.sin(delta), color=TRAP, lw=1.5, ls=':', label='During fault')
    pc.ax.axhline(Pm, color=SLATE, lw=1.3, label='Pm')

    # Shade A1 (accelerating)
    m1 = (delta >= d0) & (delta <= dc)
    pc.ax.fill_between(deg[m1], Pmax_fault * np.sin(delta[m1]), Pm, color='#FDE68A', alpha=0.7)
    # Shade A2 (decelerating)
    m2 = (delta >= dc) & (delta <= dmax)
    pc.ax.fill_between(deg[m2], Pm, Pmax_post * np.sin(delta[m2]), color='#BFDBFE', alpha=0.65)

    pc.ax.text(np.degrees((d0 + dc) / 2), 0.52, 'A1', fontsize=8.5, fontweight='bold', color=DARK, ha='center')
    pc.ax.text(np.degrees((dc + dmax) / 2) - 4, 1.02, 'A2', fontsize=8.5, fontweight='bold', color='#1D4ED8', ha='center')

    pc.point(np.degrees(d0), Pm, label='δ0', dx=-12, dy=6, color=ACC)
    pc.point(np.degrees(dc), Pmax_fault * np.sin(dc), label='δc', dx=4, dy=-12, color=TRAP)
    pc.point(np.degrees(dmax), Pm, label='δmax', dx=-6, dy=7, color=TEAL)

    pc.ax.set_xlim(0, 180)
    pc.ax.set_ylim(0, 2.05)
    pc.ax.set_xticks([0, 30, 60, 90, 120, 150, 180])
    svg = pc.to_svg(aria_label='Equal area criterion power-angle curve showing A1 and A2', legend=True)
    return uniquify_svg_ids(svg, 'ps_eac')


def make_ferranti_curve() -> str:
    length = np.linspace(0, 1000, 300)
    # At 50 Hz, v ≈ 3e5 km/s => beta ≈ 2*pi*50/3e5 = 0.001047 rad/km
    beta = 2 * np.pi * 50 / 3e5
    ratio = 1.0 / np.cos(beta * length)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.2, xlabel='Line Length l (km)', ylabel='|Vr / Vs| (no load)', zero_axes=False)
    pc.plot(length, ratio, color=ACC, lw=1.9, label='1 / cos(βl)')
    pc.ax.axhline(1.0, color=SLATE, lw=1.0, ls='--')
    pc.point(300, 1.0 / np.cos(beta * 300), label='300 km (1.05)', dx=-42, dy=8, color=TEAL)
    pc.point(600, 1.0 / np.cos(beta * 600), label='600 km (1.24)', dx=-42, dy=8, color=TRAP)
    pc.ax.set_xlim(0, 1000)
    pc.ax.set_ylim(0.95, 2.1)
    svg = pc.to_svg(aria_label='Ferranti effect no-load voltage rise vs transmission line length at 50 Hz', legend=True)
    return uniquify_svg_ids(svg, 'ps_ferr')


def make_pv_curve() -> str:
    # Normalized receiving-end P-V nose curve for V_s=1, X=0.5, R=0
    V = np.linspace(0.01, 1.25, 400)
    X = 0.5
    Vs = 1.0
    # P = (V/X)*sqrt(Vs^2 - (V*cos?)) -> exact lossless: (P*X)^2 + (Q*X + V^2)^2 = (Vs*V)^2
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.2, xlabel='Real Power P (pu)', ylabel='Receiving Voltage Vr (pu)', zero_axes=False)
    for pf_tan, col, lbl in [(0.484, TRAP, '0.9 Lag'), (0.0, ACC, 'Unity PF'), (-0.484, TEAL, '0.9 Lead')]:
        # Solve quadratic in P for each V: (1 + tan^2)*X^2*P^2 + 2*V^2*X*tan*P + V^4 - Vs^2*V^2 = 0
        a = (1 + pf_tan ** 2) * X ** 2
        b = 2 * V ** 2 * X * pf_tan
        c = V ** 4 - (Vs * V) ** 2
        disc = b ** 2 - 4 * a * c
        valid = disc >= 0
        P = (-b[valid] + np.sqrt(disc[valid])) / (2 * a)
        pc.plot(P, V[valid], color=col, lw=1.7, label=lbl)
    pc.ax.set_xlim(0, 1.75)
    pc.ax.set_ylim(0, 1.25)
    svg = pc.to_svg(aria_label='P-V nose curve showing effect of power factor on voltage stability', legend=True)
    return uniquify_svg_ids(svg, 'ps_pv')


def make_trv_curve() -> str:
    # Normalized TRV: v_r(t) / V_m = 1 - cos(omega_n t)
    wt = np.linspace(0, 3 * np.pi, 300)
    deg = wt / np.pi
    vr = 1.0 - np.cos(wt)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.2, xlabel='ωn t / π', ylabel='vr(t) / Vm', zero_axes=False)
    pc.plot(deg, vr, color=ACC, lw=1.9, label='1 − cos(ωnt)')
    pc.ax.axhline(1.0, color=SLATE, lw=1.0, ls='--', label='Vm')
    pc.point(1.0, 2.0, label='Peak 2Vm', dx=-24, dy=-12, color=TRAP)
    pc.point(0.5, 1.0, label='Max RRRV', dx=6, dy=-10, color=TEAL)
    pc.ax.set_xlim(0, 3.0)
    pc.ax.set_ylim(0, 2.25)
    svg = pc.to_svg(aria_label='Transient recovery voltage across circuit breaker contacts', legend=True)
    return uniquify_svg_ids(svg, 'ps_trv')


def make_seq_slg() -> str:
    with make_drawing(theme=THEME, unit=2.0, fontsize=9.0) as d:
        d.add(elm.Resistor().right().label('Z1', loc='top'))
        d.add(elm.SourceV().down().label('Ea', loc='right'))
        d.add(elm.Resistor().left().label('Z2', loc='bottom'))
        d.add(elm.Resistor().up().label('Z0 + 3Zn', loc='left'))
        svg = drawing_to_svg(d, aria_label='Single line-to-ground (SLG) fault series sequence network interconnection')
    return uniquify_svg_ids(svg, 'ps_slg')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ee', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'piModel': make_pi_model(),
        'swingCurve': make_swing_curve(),
        'ferrantiCurve': make_ferranti_curve(),
        'pvCurve': make_pv_curve(),
        'trvCurve': make_trv_curve(),
        'seqSlg': make_seq_slg(),
    }
    out_path = os.path.join(out_dir, 'ee-ee-power-system-analysis.mjs')
    lines = ['// Auto-generated by tools/notes/gen_gate_ee_ps_figs.py\n']
    for k, v in figs.items():
        lines.append(f'export const {k} = {json.dumps(v)};\n')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
