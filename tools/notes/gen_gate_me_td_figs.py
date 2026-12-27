#!/opt/anaconda3/bin/python3
"""
Generate zoom-proof SVG figures for GATE ME: Thermodynamics (me/me-thermodynamics).
Uses flowfig.py (Graphviz) and plotfig.py (Matplotlib) with unique SVG IDs.
Outputs: tools/notes/sheets/gate_me/figs/me-me-thermodynamics.mjs
"""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'copper'
ACC = '#8F4A25'
DARK = '#5E2F14'
SOFT = '#F6E8DF'
TRAP = '#A4452C'
SLATE = '#46535F'
TEAL = '#0F7480'


def uniquify_svg_ids(svg: str, prefix: str) -> str:
    """Prefix all id="..." and matching url(#...) / href="#..." references."""
    ids = re.findall(r'\bid="([^"]+)"', svg)
    if not ids:
        return svg
    id_map = {old: f"{prefix}_{i}_{old}" for i, old in enumerate(sorted(set(ids)))}

    def repl_id(m):
        old = m.group(1)
        return f'id="{id_map.get(old, old)}"'

    def repl_url(m):
        old = m.group(1)
        return f'url(#{id_map.get(old, old)})'

    def repl_href(m):
        attr, old = m.group(1), m.group(2)
        return f'{attr}="#{id_map.get(old, old)}"'

    svg = re.sub(r'\bid="([^"]+)"', repl_id, svg)
    svg = re.sub(r'url\(#([^)]+)\)', repl_url, svg)
    svg = re.sub(r'((?:xlink:)?href)="#([^"]+)"', repl_href, svg)
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('B', 'Basic Concepts &\nZeroth Law\nSystem, T, Properties', highlight=True)
    f.node('W', 'Work & Heat\nPolytropic pvⁿ = C\nPDV, Paddle Wheel')
    f.node('F', 'First Law\nClosed: δQ = dU + δW\nOpen: SFEE')
    f.node('P', 'Pure Substances\nSaturation Dome\nDryness x, Tables')
    f.node('S', 'Second Law\nKP & Clausius\nCarnot, COP')
    f.node('E', 'Entropy & Exergy\nClausius Ineq.\nSgen ≥ 0, Irrev.')
    f.node('R', 'Power & Refrig.\nCycles (29 PYQs)\nRankine, Otto, VCRS', highlight=True)
    f.edge('B', 'W', 'quasi-static')
    f.edge('W', 'F', 'energy bal.')
    f.edge('B', 'P', 'h, u, s, v')
    f.edge('F', 'S', 'direction')
    f.edge('S', 'E', 'dS ≥ δQ/T')
    f.edge('P', 'R', 'steam/R-134a')
    f.edge('E', 'R', 'η & COP')
    return uniquify_svg_ids(f.to_svg(aria_label='Thermodynamics chapter concept map'), 'td_map')


def make_rankine_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('BL', 'Boiler\n(Qin at P = const)\n2 → 3', highlight=True)
    f.node('TB', 'Turbine\n(Wt out, s = const)\n3 → 4')
    f.node('CD', 'Condenser\n(Qout at P = const)\n4 → 1')
    f.node('PM', 'Pump\n(Wp in, s = const)\n1 → 2')
    f.edge('BL', 'TB', 'superheated\nsteam')
    f.edge('TB', 'CD', 'wet/sat.\nvapour')
    f.edge('CD', 'PM', 'sat. liquid\n(x = 0)')
    f.edge('PM', 'BL', 'compressed\nliquid')
    return uniquify_svg_ids(f.to_svg(aria_label='Rankine cycle component flow schematic'), 'td_rflow')


def make_pv_processes_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='v', ylabel='P', zero_axes=False)
    v = np.linspace(0.6, 2.8, 220)
    v0, p0 = 1.0, 2.2
    pc.plot(v, np.full_like(v, p0), color=TEAL, lw=1.6, ls='-', label='n = 0 (isobaric)')
    pc.plot(v, p0 * (v0 / v) ** 1.0, color=ACC, lw=1.9, ls='-', label='n = 1 (isothermal)')
    pc.plot(v, p0 * (v0 / v) ** 1.4, color=TRAP, lw=1.9, ls='--', label='n = γ (adiabatic)')
    pc.ax.axvline(v0, color=SLATE, lw=1.5, ls=':', label='n = ∞ (isochoric)')
    pc.point(v0, p0, label='State 1', dx=5, dy=6, color=DARK)
    pc.ax.set_xlim(0.45, 3.0)
    pc.ax.set_ylim(0.0, 4.6)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='P-v diagram comparing polytropic processes', legend=True), 'td_pv')


def make_ts_carnot_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.4, height_in=2.1, xlabel='s', ylabel='T', zero_axes=False)
    s1, s2 = 1.0, 2.6
    t_l, t_h = 300, 620
    pc.ax.plot([s1, s2, s2, s1, s1], [t_l, t_l, t_h, t_h, t_l], color=ACC, lw=2.0)
    pc.fill_between([s1, s2], [t_h, t_h], [t_l, t_l], color=SOFT, alpha=0.8)
    pc.fill_between([s1, s2], [t_l, t_l], [0, 0], color='#E6EAED', alpha=0.55)
    pc.point(s1, t_h, label='1', dx=-10, dy=4, color=DARK)
    pc.point(s2, t_h, label='2', dx=4, dy=4, color=DARK)
    pc.point(s2, t_l, label='3', dx=4, dy=-10, color=DARK)
    pc.point(s1, t_l, label='4', dx=-10, dy=-10, color=DARK)
    pc.ax.text(1.8, 460, 'Wnet', ha='center', va='center', fontsize=8.0, fontweight='bold', color=DARK)
    pc.ax.text(1.8, 150, 'QL', ha='center', va='center', fontsize=7.6, color=SLATE)
    pc.ax.text(1.8, 650, 'QH = TH·Δs', ha='center', va='bottom', fontsize=7.3, fontweight='bold', color=TRAP)
    pc.ax.set_xlim(0.5, 3.1)
    pc.ax.set_ylim(0, 740)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([t_l, t_h])
    pc.ax.set_yticklabels(['TL', 'TH'])
    return uniquify_svg_ids(pc.to_svg(aria_label='T-s diagram of a Carnot cycle'), 'td_carnot')


def make_pv_dome_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='v', ylabel='P', zero_axes=False)
    # Schematic saturation dome
    v_f = np.linspace(0.2, 1.0, 80)
    p_f = 1.0 - (1.0 - (v_f - 0.2) / 0.8) ** 2.2
    v_g = np.linspace(1.0, 3.4, 120)
    p_g = 1.0 - ((v_g - 1.0) / 2.4) ** 1.35
    v_dome = np.concatenate([v_f, v_g])
    p_dome = np.concatenate([p_f, p_g])
    pc.plot(v_dome, p_dome, color=ACC, lw=2.0)
    pc.fill_between(v_dome, p_dome, 0, color=SOFT, alpha=0.45)
    # Sample isotherm (T < Tc)
    pc.ax.plot([0.28, 0.45, 2.15, 2.95], [0.92, 0.58, 0.58, 0.34], color=TEAL, lw=1.4, ls='--', label='T < Tc isotherm')
    pc.point(1.0, 1.0, label='Critical Pt (x undef.)', dx=-18, dy=7, color=TRAP)
    pc.ax.text(0.45, 0.25, 'Liquid', fontsize=6.5, color=DARK, ha='center', va='center')
    pc.ax.text(1.45, 0.30, 'Wet (0 < x < 1)', fontsize=6.6, color=DARK, ha='center', va='center', fontweight='bold')
    pc.ax.text(2.85, 0.72, 'Superheated', fontsize=6.6, color=SLATE, ha='center', va='center')
    pc.ax.set_xlim(0.0, 3.6)
    pc.ax.set_ylim(0.0, 1.25)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='P-v saturation dome for a pure substance', legend=True), 'td_dome')


def make_rankine_ts_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='s', ylabel='T', zero_axes=False)
    # Saturation dome in T-s
    s_f = np.linspace(0.4, 2.0, 80)
    t_f = 1.0 - ((2.0 - s_f) / 1.6) ** 1.7
    s_g = np.linspace(2.0, 3.4, 80)
    t_g = 1.0 - ((s_g - 2.0) / 1.4) ** 1.6
    pc.plot(np.concatenate([s_f, s_g]), np.concatenate([t_f, t_g]), color=SLATE, lw=1.3, ls=':')
    # Rankine cycle 1-2-3-4
    s1, t1 = 0.72, 0.25
    s2, t2 = 0.72, 0.30
    s2b, t2b = 1.25, 0.72
    s3a, t3a = 2.75, 0.72
    s3, t3 = 3.05, 0.96
    s4, t4 = 3.05, 0.25
    pc.plot([s1, s2, s2b, s3a, s3, s4, s1], [t1, t2, t2b, t3a, t3, t4, t1], color=ACC, lw=2.0, label='Ideal Rankine')
    pc.point(s1, t1, label='1', dx=-9, dy=-8, color=DARK)
    pc.point(s2, t2, label='2', dx=-9, dy=4, color=DARK)
    pc.point(s3, t3, label='3', dx=5, dy=3, color=DARK)
    pc.point(s4, t4, label='4', dx=5, dy=-8, color=DARK)
    pc.ax.text(2.0, 0.76, 'Qin (Boiler)', fontsize=6.5, color=TRAP, ha='center', fontweight='bold')
    pc.ax.text(1.9, 0.17, 'Qout (Condenser)', fontsize=6.5, color=SLATE, ha='center')
    pc.ax.set_xlim(0.25, 3.65)
    pc.ax.set_ylim(0.05, 1.15)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='Ideal Rankine cycle on T-s diagram', legend=True), 'td_rankine')


def make_otto_diesel_pv_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='v', ylabel='P', zero_axes=False)
    g = 1.4
    v1, p1 = 2.8, 0.5
    v2 = 0.7
    p2 = p1 * (v1 / v2) ** g
    # Otto: 1-2-3-4
    v_comp = np.linspace(v2, v1, 100)
    p_comp = p1 * (v1 / v_comp) ** g
    p3_o = 5.4
    p_exp_o = p3_o * (v2 / v_comp) ** g
    pc.plot(v_comp, p_comp, color=ACC, lw=1.9)
    pc.plot([v2, v2], [p2, p3_o], color=ACC, lw=1.9, label='Otto (v = const)')
    pc.plot(v_comp, p_exp_o, color=ACC, lw=1.9)
    pc.plot([v1, v1], [p1, p_exp_o[-1]], color=ACC, lw=1.9)
    # Diesel: 2-3'-4' (from same state 2 pressure)
    v3_d = 1.25
    p_exp_d = p2 * (v3_d / np.linspace(v3_d, v1, 80)) ** g
    pc.plot([v2, v3_d], [p2, p2], color=TEAL, lw=1.7, ls='--', label='Diesel (P = const)')
    pc.plot(np.linspace(v3_d, v1, 80), p_exp_d, color=TEAL, lw=1.7, ls='--')
    pc.point(v1, p1, label='1', dx=4, dy=-6, color=DARK)
    pc.point(v2, p2, label='2', dx=-9, dy=0, color=DARK)
    pc.point(v2, p3_o, label='3', dx=4, dy=2, color=ACC)
    pc.point(v3_d, p2, label="3'", dx=4, dy=3, color=TEAL)
    pc.ax.set_xlim(0.35, 3.15)
    pc.ax.set_ylim(0.0, 6.2)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='P-v comparison of Otto and Diesel cycles', legend=True), 'td_otto')


def make_vcrs_ph_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='h', ylabel='P', zero_axes=False)
    # Saturation dome in P-h
    h_f = np.linspace(0.5, 2.0, 80)
    p_f = 1.0 - ((2.0 - h_f) / 1.5) ** 2.0
    h_g = np.linspace(2.0, 3.5, 80)
    p_g = 1.0 - ((h_g - 2.0) / 1.5) ** 2.0
    pc.plot(np.concatenate([h_f, h_g]), np.concatenate([p_f, p_g]), color=SLATE, lw=1.3, ls=':')
    # VCRS 1-2-3-4
    h1, p1 = 3.15, 0.28
    h2, p2 = 3.55, 0.72
    h3, p3 = 1.25, 0.72
    h4, p4 = 1.25, 0.28
    pc.plot([h1, h2, h3, h4, h1], [p1, p2, p3, p4, p1], color=ACC, lw=2.0, label='Ideal VCRS')
    pc.point(h1, p1, label='1', dx=5, dy=-8, color=DARK)
    pc.point(h2, p2, label='2', dx=4, dy=4, color=DARK)
    pc.point(h3, p3, label='3', dx=-10, dy=4, color=DARK)
    pc.point(h4, p4, label='4', dx=-10, dy=-8, color=DARK)
    pc.ax.text(2.4, 0.77, 'Condenser (QH)', fontsize=6.4, color=TRAP, ha='center', fontweight='bold')
    pc.ax.text(2.2, 0.19, 'Evaporator (QL)', fontsize=6.4, color=TEAL, ha='center', fontweight='bold')
    pc.ax.text(1.40, 0.50, 'h3 = h4', fontsize=6.2, color=SLATE, ha='left', va='center')
    pc.ax.set_xlim(0.35, 3.85)
    pc.ax.set_ylim(0.08, 1.12)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='Ideal VCRS cycle on P-h diagram', legend=True), 'td_vcrs')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_me', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'me-me-thermodynamics.mjs')

    figs = {
        'conceptMap': make_concept_map(),
        'rankineFlow': make_rankine_flow(),
        'pvProcessesPlot': make_pv_processes_plot(),
        'tsCarnotPlot': make_ts_carnot_plot(),
        'pvDomePlot': make_pv_dome_plot(),
        'rankineTsPlot': make_rankine_ts_plot(),
        'ottoDieselPvPlot': make_otto_diesel_pv_plot(),
        'vcrsPhPlot': make_vcrs_ph_plot(),
    }

    lines = [
        '// Auto-generated by tools/notes/gen_gate_me_td_figs.py — DO NOT EDIT BY HAND',
    ]
    for name, svg in figs.items():
        escaped = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {name} = `{escaped}`\n')

    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines))
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
