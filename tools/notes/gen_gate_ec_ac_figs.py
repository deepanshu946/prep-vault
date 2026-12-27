#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE EC Analog Circuits (ec/analog-circuits)."""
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
    f.node('D', 'Diode Circuits\nClippers · Clampers\nRectifiers · Zener')
    f.node('A', 'BJT & MOSFET\nAmplifiers\nCE / CS / CB / CC', highlight=True)
    f.node('O', 'Op-Amp Circuits\nVirtual Short\nFilters · Integrator')
    f.node('F', 'Feedback &\nOscillators\nBarkhausen · RC/LC')
    f.edge('D', 'A', 'biasing & protection')
    f.edge('A', 'O', 'differential stages')
    f.edge('O', 'F', 'loop gain Aβ')
    f.edge('A', 'F', 'negative feedback')
    return uniquify_svg_ids(f.to_svg(aria_label='Analog Circuits concept map'), 'ac_map')


def make_diode_iv():
    pc = PlotCanvas(theme=THEME, width_in=3.4, height_in=2.1, xlabel='VD (V)', ylabel='ID (mA)', zero_axes=True)
    # Piecewise linear practical + Zener diode
    v_z = np.array([-4.8, -4.5, 0.0, 0.7, 1.05])
    i_z = np.array([-18.0, 0.0, 0.0, 0.0, 20.0])
    pc.plot(v_z, i_z, color=ACC, lw=2.0, label='Practical + Zener')
    # Ideal diode
    v_id = np.array([-4.5, 0.0, 0.0])
    i_id = np.array([0.0, 0.0, 20.0])
    pc.plot(v_id, i_id, color=DARK, lw=1.2, ls='--', label='Ideal')
    pc.point(0.7, 0, 'Vγ = 0.7 V', dx=4, dy=7, color=TRAP)
    pc.point(-4.5, 0, '−Vz', dx=-24, dy=7, color=TRAP)
    pc.ax.set_xlim(-5.2, 1.6)
    pc.ax.set_ylim(-20, 23)
    return uniquify_svg_ids(pc.to_svg(aria_label='Diode I-V characteristic curve', legend=True), 'ac_div')


def make_rectifier_circuit():
    with make_drawing(theme=THEME, unit=2.2, fontsize=9) as d:
        V = d.add(elm.SourceSin().up().label('vᵢ'))
        d.add(elm.Line().right().length(0.9))
        d.add(elm.Diode().right().label('D'))
        d.add(elm.Line().right().length(0.8))
        d.push()
        d.add(elm.Resistor().down().label('Rʟ'))
        d.add(elm.Line().left().tox(V.start))
        d.pop()
        d.add(elm.Line().right().length(0.7).label('vₒ', loc='right'))
        svg = drawing_to_svg(d, aria_label='Half-wave rectifier circuit')
    return uniquify_svg_ids(svg, 'ac_hwr')


def make_opamp_inverting():
    with make_drawing(theme=THEME, unit=2.1, fontsize=9) as d:
        op = d.add(elm.Opamp(leads=True).flip())
        d.add(elm.Resistor().left().at(op.in1).label('R₁'))
        d.add(elm.Dot(open=True).label('vᵢ', loc='left'))
        d.add(elm.Ground().at(op.in2))
        d.add(elm.Line().up().at(op.in1).length(1.0))
        d.add(elm.Resistor().right().tox(op.out).label('Rf'))
        d.add(elm.Line().down().toy(op.out))
        d.add(elm.Line().right().at(op.out).length(0.8))
        d.add(elm.Dot(open=True).label('vₒ', loc='right'))
        svg = drawing_to_svg(d, aria_label='Inverting op-amp amplifier')
    return uniquify_svg_ids(svg, 'ac_inv')


def make_opamp_noninverting():
    with make_drawing(theme=THEME, unit=2.1, fontsize=9) as d:
        op = d.add(elm.Opamp(leads=True))
        d.add(elm.Dot(open=True).at(op.in2).label('vᵢ', loc='left'))
        d.add(elm.Line().down().at(op.in1).length(0.8))
        d.push()
        d.add(elm.Resistor().left().length(1.5).label('R₁'))
        d.add(elm.Ground())
        d.pop()
        d.add(elm.Resistor().right().tox(op.out).label('Rf'))
        d.add(elm.Line().down().toy(op.out))
        d.add(elm.Line().right().at(op.out).length(0.8))
        d.add(elm.Dot(open=True).label('vₒ', loc='right'))
        svg = drawing_to_svg(d, aria_label='Non-inverting op-amp amplifier')
    return uniquify_svg_ids(svg, 'ac_ninv')


def make_bode_plot():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.1, xlabel='log₁₀ f (Hz)', ylabel='|A| (dB)', zero_axes=False)
    log_f = np.linspace(0, 7, 300)
    f = 10.0 ** log_f
    a0_db = 100.0
    f1 = 10.0  # 10 Hz dominant pole
    mag_db = a0_db - 20.0 * np.log10(np.sqrt(1.0 + (f / f1) ** 2))
    pc.plot(log_f, mag_db, color=ACC, lw=2.0, label='Open-loop A(f)')
    # Closed-loop gain = 40 dB (100 V/V)
    cl_db = np.minimum(mag_db, 40.0)
    pc.plot(log_f, cl_db, color=DARK, lw=1.4, ls='--', label='Closed-loop (40 dB)')
    pc.point(1.0, 97.0, 'f₁ = 10 Hz', dx=6, dy=-2, color=TRAP)
    pc.point(6.0, 0.0, 'fT = GBW', dx=-42, dy=8, color=TRAP)
    pc.ax.set_xlim(0, 7)
    pc.ax.set_ylim(-10, 112)
    pc.ax.set_xticks([0, 1, 2, 3, 4, 5, 6, 7])
    pc.ax.set_xticklabels(['1', '10', '10²', '10³', '10⁴', '10⁵', '10⁶', '10⁷'])
    return uniquify_svg_ids(pc.to_svg(aria_label='Op-amp open-loop and closed-loop Bode magnitude plot', legend=True), 'ac_bode')


def make_feedback_map():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('VS', 'Voltage-Series\n(VCVS)\nRin↑  Rout↓')
    f.node('VSh', 'Voltage-Shunt\n(ICVS)\nRin↓  Rout↓')
    f.node('CS', 'Current-Series\n(VCIS)\nRin↑  Rout↑')
    f.node('CSh', 'Current-Shunt\n(ICIS)\nRin↓  Rout↑')
    f.edge('VS', 'VSh', 'same V sampling')
    f.edge('CS', 'CSh', 'same I sampling')
    return uniquify_svg_ids(f.to_svg(aria_label='Negative feedback topologies comparison'), 'ac_fbmap')


def make_bjt_ce():
    with make_drawing(theme=THEME, unit=2.1, fontsize=9) as d:
        q = d.add(elm.BjtNpn(circle=True))
        d.add(elm.Resistor().up().at(q.collector).label('Rc'))
        d.add(elm.Vdd().label('Vcc'))
        d.add(elm.Resistor().down().at(q.emitter).label('Re'))
        d.add(elm.Ground())
        d.add(elm.Line().left().at(q.base).length(0.8))
        d.add(elm.Capacitor().left().label('Cc₁'))
        d.add(elm.Dot(open=True).label('vᵢ', loc='left'))
        d.add(elm.Line().right().at(q.collector).length(0.9))
        d.add(elm.Capacitor().right().label('Cc₂'))
        d.add(elm.Dot(open=True).label('vₒ', loc='right'))
        svg = drawing_to_svg(d, aria_label='Common-emitter BJT amplifier')
    return uniquify_svg_ids(svg, 'ac_ce')


def main():
    figs = {
        'conceptMap': make_concept_map(),
        'diodeIV': make_diode_iv(),
        'halfWaveRect': make_rectifier_circuit(),
        'opampInverting': make_opamp_inverting(),
        'opampNonInverting': make_opamp_noninverting(),
        'bodePlot': make_bode_plot(),
        'feedbackMap': make_feedback_map(),
        'bjtCE': make_bjt_ce(),
    }
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'gate_ec-ec-analog-circuits.mjs')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('// Auto-generated by tools/notes/gen_gate_ec_ac_figs.py\n')
        for k, v in figs.items():
            fp.write(f'export const {k} = {json.dumps(v)};\n')
    print(f'Wrote {out_path} ({len(figs)} diagrams)')


if __name__ == '__main__':
    main()
