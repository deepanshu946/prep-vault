#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE EE Power Electronics (ee/ee-power-electronics)."""
import json
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas
from circuitfig import make_drawing, drawing_to_svg
import schemdraw.elements as elm

THEME = 'saffron'
ACC = '#B4570F'
DARK = '#7C3A07'
SOFT = '#FBEBDB'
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
    f.node('D', 'Power Devices\nSCR · MOSFET · IGBT\nBJT · GTO · Diode')
    f.node('R', 'Rectifiers (AC→DC)\n1φ & 3φ Controlled\nFWD · α, β, γ', highlight=True)
    f.node('C', 'DC-DC Choppers\nBuck · Boost · Buck-Boost\nCCM / DCM · Commutation')
    f.node('I', 'Inverters (DC→AC)\n1φ & 3φ VSI · 180°/120°\nSPWM · Harmonics')
    f.node('A', 'AC Voltage Ctrl.\nAnti-parallel SCR / TRIAC\nR & RL Loads · α ≥ φ')
    f.edge('D', 'R', 'line commutation')
    f.edge('D', 'C', 'forced commutation')
    f.edge('R', 'C', 'DC link')
    f.edge('C', 'I', 'regulated DC')
    f.edge('D', 'A', 'phase control')
    return uniquify_svg_ids(f.to_svg(aria_label='Power Electronics concept map'), 'pe_map')


def make_scr_iv():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='VAK (V)', ylabel='IA (A)', zero_axes=True)
    # Forward blocking
    v_fb = np.linspace(0, 1.0, 50)
    i_fb = 0.08 * v_fb + 0.02 * (v_fb ** 6)
    # Snapback to conduction
    v_sb = np.array([1.0, 0.25])
    i_sb = np.array([0.1, 0.22])
    # Forward conduction
    v_fc = np.linspace(0.25, 0.42, 40)
    i_fc = 0.22 + 12.0 * (v_fc - 0.25)
    # Reverse blocking + breakdown
    v_rb = np.linspace(-1.05, 0, 50)
    i_rb = -0.05 * np.abs(v_rb) - np.where(v_rb < -0.95, 22.0 * np.abs(v_rb + 0.95), 0.0)

    pc.plot(v_fb, i_fb, color=ACC, lw=1.9, label='IG = 0')
    pc.plot(v_sb, i_sb, color=ACC, lw=1.2, ls=':')
    pc.plot(v_fc, i_fc, color=ACC, lw=2.0)
    pc.plot(v_rb, i_rb, color=DARK, lw=1.9, label='Reverse')

    pc.point(1.0, 0.1, 'VBO', dx=-18, dy=8, color=TRAP)
    pc.point(0.25, 0.22, 'IH', dx=-16, dy=8, color=DARK)
    pc.point(0.29, 0.65, 'IL', dx=6, dy=-2, color=DARK)
    pc.point(-0.95, -0.05, '−VBR', dx=4, dy=-12, color=TRAP)
    pc.ax.set_xlim(-1.25, 1.25)
    pc.ax.set_ylim(-1.6, 2.2)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    return uniquify_svg_ids(pc.to_svg(aria_label='SCR static V-I characteristic', legend=True), 'pe_scr_iv')


def make_1p_rect():
    with make_drawing(theme=THEME, unit=1.9, fontsize=9) as d:
        V = d.add(elm.SourceSin().up().label('vs(t)'))
        d.add(elm.Line().right().length(0.9))
        d.push()
        d.add(elm.Line().up().length(0.9))
        t1 = d.add(elm.Diode().right().label('T1'))
        d.add(elm.Line().right().length(0.7))
        d.push()
        d.add(elm.Line().down().length(0.9))
        t2 = d.add(elm.Diode().down().label('T2', loc='bot'))
        d.pop()
        d.add(elm.Line().right().length(0.9))
        d.add(elm.Resistor().down().length(1.8).label('R + L'))
        d.add(elm.Line().left().length(0.9))
        d.add(elm.Line().left().length(1.6))
        d.add(elm.Line().left().tox(V.start))
        d.pop()
        d.add(elm.Dot())
        svg = drawing_to_svg(d, aria_label='Single-phase controlled rectifier topology')
    return uniquify_svg_ids(svg, 'pe_1p_rect')


def make_rect_wf():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.0, xlabel='ωt (deg)', ylabel='vo(ωt) / Vm', zero_axes=True)
    deg = np.linspace(0, 360, 400)
    rad = np.deg2rad(deg)
    alpha = 60.0
    vs = np.sin(rad)
    vo = np.where((deg >= alpha) & (deg < 180 + alpha), np.sin(rad), -np.sin(rad))
    pc.plot(deg, vs, color='#999999', lw=1.0, ls='--', label='vs(ωt)')
    pc.plot(deg, vo, color=ACC, lw=2.0, label='vo (α = 60°)')
    pc.point(alpha, np.sin(np.deg2rad(alpha)), 'α = 60°', dx=-32, dy=8, color=TRAP)
    pc.ax.set_xlim(0, 370)
    pc.ax.set_ylim(-1.25, 1.35)
    pc.ax.set_xticks([0, 60, 180, 240, 360])
    return uniquify_svg_ids(pc.to_svg(aria_label='Full-converter output voltage waveform at alpha 60 degrees', legend=True), 'pe_rect_wf')


def make_buck():
    with make_drawing(theme=THEME, unit=2.0, fontsize=9) as d:
        V = d.add(elm.SourceV().up().label('Vs'))
        d.add(elm.Line().right().length(0.5))
        d.add(elm.Switch().right().label('S'))
        d.add(elm.Dot())
        d.push()
        d.add(elm.Diode().down().reverse().label('D'))
        d.add(elm.Line().left().tox(V.start))
        d.pop()
        d.add(elm.Inductor2().right().label('L'))
        d.add(elm.Dot())
        d.push()
        d.add(elm.Capacitor().down().label('C'))
        d.add(elm.Line().left().length(1.2))
        d.pop()
        d.add(elm.Line().right().length(1.0))
        d.add(elm.Resistor().down().label('R'))
        d.add(elm.Line().left().length(1.0))
        svg = drawing_to_svg(d, aria_label='Buck DC-DC converter circuit')
    return uniquify_svg_ids(svg, 'pe_buck')


def make_boost():
    with make_drawing(theme=THEME, unit=2.0, fontsize=9) as d:
        V = d.add(elm.SourceV().up().label('Vs'))
        d.add(elm.Inductor2().right().label('L'))
        d.add(elm.Dot())
        d.push()
        d.add(elm.Switch().down().label('S'))
        d.add(elm.Line().left().tox(V.start))
        d.pop()
        d.add(elm.Diode().right().label('D'))
        d.add(elm.Dot())
        d.push()
        d.add(elm.Capacitor().down().label('C'))
        d.add(elm.Line().left().length(1.2))
        d.pop()
        d.add(elm.Line().right().length(1.0))
        d.add(elm.Resistor().down().label('R'))
        d.add(elm.Line().left().length(1.0))
        svg = drawing_to_svg(d, aria_label='Boost DC-DC converter circuit')
    return uniquify_svg_ids(svg, 'pe_boost')


def make_buck_il():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=1.95, xlabel='t / Ts', ylabel='iL(t) (A)', zero_axes=True)
    t_ccm = np.array([0.0, 0.4, 1.0, 1.4, 2.0])
    i_ccm = np.array([2.0, 6.0, 2.0, 6.0, 2.0])
    t_bcm = np.array([0.0, 0.4, 1.0, 1.4, 2.0])
    i_bcm = np.array([0.0, 4.0, 0.0, 4.0, 0.0])
    pc.plot(t_ccm, i_ccm, color=ACC, lw=2.0, label='CCM')
    pc.plot(t_bcm, i_bcm, color=DARK, lw=1.4, ls='--', label='BCM (critical L)')
    pc.point(0.4, 6.0, 'Imax', dx=-14, dy=7, color=TRAP)
    pc.point(1.0, 2.0, 'Imin', dx=-14, dy=-12, color=ACC)
    pc.ax.set_xlim(0, 2.08)
    pc.ax.set_ylim(-0.3, 7.2)
    pc.ax.set_xticks([0, 0.4, 1.0, 1.4, 2.0])
    return uniquify_svg_ids(pc.to_svg(aria_label='Inductor current waveform in CCM and BCM', legend=True), 'pe_buck_il')


def make_vsi_wf():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.0, xlabel='ωt (deg)', ylabel='vo(ωt) / Vs', zero_axes=True)
    deg = np.linspace(0, 360, 500)
    rad = np.deg2rad(deg)
    sq = np.where(deg < 180, 1.0, -1.0)
    fund = (4.0 / np.pi) * np.sin(rad)
    pc.plot(deg, sq, color=ACC, lw=2.0, label='Square wave (±Vs)')
    pc.plot(deg, fund, color=DARK, lw=1.5, ls='--', label='Fundamental (4Vs/π)')
    pc.point(90, 4.0 / np.pi, '1.27 Vs', dx=-16, dy=6, color=TRAP)
    pc.ax.set_xlim(0, 368)
    pc.ax.set_ylim(-1.55, 1.65)
    pc.ax.set_xticks([0, 90, 180, 270, 360])
    return uniquify_svg_ids(pc.to_svg(aria_label='Single-phase full-bridge VSI output waveform', legend=True), 'pe_vsi_wf')


def make_acvc_wf():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=1.95, xlabel='ωt (deg)', ylabel='vo(ωt) / Vm', zero_axes=True)
    deg = np.linspace(0, 360, 500)
    rad = np.deg2rad(deg)
    alpha = 60.0
    vs = np.sin(rad)
    vo = np.where(((deg >= alpha) & (deg <= 180)) | ((deg >= 180 + alpha) & (deg <= 360)), np.sin(rad), 0.0)
    pc.plot(deg, vs, color='#999999', lw=1.0, ls='--', label='vs(ωt)')
    pc.plot(deg, vo, color=ACC, lw=2.0, label='vo (R load, α = 60°)')
    pc.point(alpha, np.sin(np.deg2rad(alpha)), 'α', dx=-10, dy=6, color=TRAP)
    pc.ax.set_xlim(0, 368)
    pc.ax.set_ylim(-1.25, 1.35)
    pc.ax.set_xticks([0, 60, 180, 240, 360])
    return uniquify_svg_ids(pc.to_svg(aria_label='AC voltage controller output waveform for R load', legend=True), 'pe_acvc_wf')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ee')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'map': make_concept_map(),
        'scr_iv': make_scr_iv(),
        'rect_1p': make_1p_rect(),
        'rect_wf': make_rect_wf(),
        'buck': make_buck(),
        'boost': make_boost(),
        'buck_il': make_buck_il(),
        'vsi_wf': make_vsi_wf(),
        'acvc_wf': make_acvc_wf(),
    }
    out_path = os.path.join(out_dir, 'pe_figs.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(figs, f, indent=0)
    print(f'Wrote {len(figs)} figures to {out_path}')


if __name__ == '__main__':
    main()
