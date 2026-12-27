#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EC: Digital Circuits (ec/digital-circuits)."""
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch

import schemdraw.logic as logic

from flowfig import FlowSpec
from circuitfig import make_drawing, drawing_to_svg

THEME = 'teal'
ACC = '#0F766E'
DARK = '#115E59'
SOFT = '#CCFBF1'
ACC2 = '#1D4ED8'
SOFT2 = '#DBEAFE'
TRAP = '#B03A5B'
TRAP_SOFT = '#F9E4EA'
MUTED = '#5A6572'
INK = '#1E242B'
AMBER = '#B4570F'
AMBER_SOFT = '#FBEBDB'


def uniquify_svg_ids(svg_text: str, prefix: str) -> str:
    """Prefix all id='...' and url(#...) / href='#...' references so multiple SVGs never collide."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg_text))
    for oid in ids:
        nid = f'{prefix}_{oid}'
        svg_text = svg_text.replace(f'id="{oid}"', f'id="{nid}"')
        svg_text = svg_text.replace(f'url(#{oid})', f'url(#{nid})')
        svg_text = svg_text.replace(f'href="#{oid}"', f'href="#{nid}"')
    return svg_text


def mpl_to_svg(fig, aria_label: str, prefix: str) -> str:
    buf = io.StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', pad_inches=0.08, transparent=True)
    plt.close(fig)
    raw = buf.getvalue()
    raw = re.sub(r'<\?xml[^>]*\?>\s*', '', raw)
    raw = re.sub(r'<!DOCTYPE[^>]*>\s*', '', raw)
    raw = re.sub(r'\s+width="[^"]*"', '', raw, count=1)
    raw = re.sub(r'\s+height="[^"]*"', '', raw, count=1)
    raw = raw.replace('<svg ', f'<svg role="img" aria-label="{aria_label}" data-kind="schematic" ', 1)
    return uniquify_svg_ids(raw, prefix)


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('B', 'Boolean & Number Sys\nLaws · K-Map · Radix\n(122 PYQs)', highlight=True)
    f.node('C', 'Combinational Circuits\nAdders · MUX · Decoders\n(13 PYQs)')
    f.node('S', 'Sequential Circuits\nFFs · Counters · FSMs\n(26 PYQs)')
    f.node('A', 'ADC & DAC\nQuantization · SNR · R-2R\n(10 PYQs)')
    f.node('L', 'Logic Families\nCMOS · TTL · Noise Margin\n& 555 Timing')
    f.edge('B', 'C', 'SOP/POS gates')
    f.edge('C', 'S', 'next-state logic')
    f.edge('B', 'S', 'excitation eqns')
    f.edge('S', 'A', 'SAR / counter ADC')
    f.edge('B', 'L', 'gate realization')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE EC Digital Circuits concept map connecting Boolean algebra, combinational, sequential, ADC/DAC, and logic families'),
        'ec_dc_cmap',
    )


def make_kmap_4var() -> str:
    fig, ax = plt.subplots(figsize=(4.4, 3.6))
    ax.set_xlim(-0.9, 4.3)
    ax.set_ylim(-0.4, 4.8)
    ax.axis('off')

    cols = ['00', '01', '11', '10']
    rows = ['00', '01', '11', '10']
    minterms = [
        [0, 1, 3, 2],
        [4, 5, 7, 6],
        [12, 13, 15, 14],
        [8, 9, 11, 10],
    ]
    ones = {0, 1, 2, 3, 8, 9, 10, 11}

    for r in range(4):
        for c in range(4):
            y = 3 - r
            m = minterms[r][c]
            fc = SOFT if m in ones else '#FFFFFF'
            rect = patches.Rectangle((c, y), 1, 1, facecolor=fc, edgecolor='#CBD5E1', linewidth=1.0)
            ax.add_patch(rect)
            val = '1' if m in ones else '0'
            ax.text(c + 0.5, y + 0.55, val, ha='center', va='center', fontsize=12,
                    fontweight='bold' if m in ones else 'normal',
                    color=DARK if m in ones else '#94A3B8')
            ax.text(c + 0.87, y + 0.14, f'm{m}', ha='right', va='bottom', fontsize=6.5, color=MUTED)

    ax.add_patch(FancyBboxPatch((0.06, 3.06), 3.88, 0.88, boxstyle='round,pad=0.02,rounding_size=0.14',
                                facecolor='none', edgecolor=TRAP, linewidth=1.9, linestyle='-'))
    ax.add_patch(FancyBboxPatch((0.06, 0.06), 3.88, 0.88, boxstyle='round,pad=0.02,rounding_size=0.14',
                                facecolor='none', edgecolor=TRAP, linewidth=1.9, linestyle='-'))
    ax.annotate('', xy=(-0.05, 0.5), xytext=(-0.05, 3.5),
                arrowprops=dict(arrowstyle='<->', color=TRAP, lw=1.2, ls='--', connectionstyle='arc3,rad=0.25'))

    for c, lbl in enumerate(cols):
        ax.text(c + 0.5, 4.18, lbl, ha='center', va='center', fontsize=9, fontweight='bold', color=INK)
    for r, lbl in enumerate(rows):
        ax.text(-0.22, 3 - r + 0.5, lbl, ha='right', va='center', fontsize=9, fontweight='bold', color=INK)

    ax.text(-0.45, 4.22, 'wx \\ yz', ha='center', va='center', fontsize=8.2, fontweight='bold', color=ACC)
    ax.text(2.0, 4.58, 'F(w,x,y,z) = Σm(0,1,2,3,8,9,10,11) = x′', ha='center', va='center',
            fontsize=9.2, fontweight='bold', color=DARK)
    ax.text(2.0, -0.22, 'Octet wraps top↔bottom (rows 00 & 10) → w, y, z cancel', ha='center', va='center',
            fontsize=7.6, color=TRAP, fontweight='bold')

    return mpl_to_svg(fig, '4-variable Karnaugh Map with wrap-around octet yielding x complement', 'ec_dc_kmap')


def make_logic_gates() -> str:
    with make_drawing(theme=THEME, unit=1.8, fontsize=8.5) as d:
        g1 = d.add(logic.Nand().at((0, 2.2)).label('NAND\n(AB)′', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g1.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g1.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g1.out))

        g2 = d.add(logic.Nor().at((3.6, 2.2)).label('NOR\n(A+B)′', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g2.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g2.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g2.out))

        g3 = d.add(logic.Xor().at((7.2, 2.2)).label('XOR\nA⊕B', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g3.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g3.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g3.out))

        g4 = d.add(logic.Xnor().at((10.8, 2.2)).label('XNOR\nA⊙B', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g4.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g4.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g4.out))

        return uniquify_svg_ids(
            drawing_to_svg(d, aria_label='Standard IEEE symbols for NAND, NOR, XOR, and XNOR logic gates'),
            'ec_dc_gates',
        )


def make_half_adder() -> str:
    with make_drawing(theme=THEME, unit=2.0, fontsize=9) as d:
        xg = d.add(logic.Xor().at((2.5, 2.0)))
        ag = d.add(logic.And().at((2.5, 0.2)))
        d.add(logic.Line().left(1.4).at(xg.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(1.0).at(xg.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Dot().at((1.4, xg.in1[1])))
        d.add(logic.Line().down().at((1.4, xg.in1[1])).toy(ag.in1[1]))
        d.add(logic.Line().right().at((1.4, ag.in1[1])).tox(ag.in1[0]))
        d.add(logic.Dot().at((1.8, xg.in2[1])))
        d.add(logic.Line().down().at((1.8, xg.in2[1])).toy(ag.in2[1]))
        d.add(logic.Line().right().at((1.8, ag.in2[1])).tox(ag.in2[0]))
        d.add(logic.Line().right(0.9).at(xg.out).label('Sum = A⊕B', loc='right', ofst=0.1))
        d.add(logic.Line().right(0.9).at(ag.out).label('Carry = AB', loc='right', ofst=0.1))
        return uniquify_svg_ids(
            drawing_to_svg(d, aria_label='Half adder circuit using one XOR gate and one AND gate'),
            'ec_dc_ha',
        )


def make_decoder_mux() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IN', 'Inputs\nA (MSB), B (LSB)')
    f.node('DEC', '2:4 Decoder\nActive-High\nD0, D1, D2, D3', highlight=True)
    f.node('MUX', '4:1 MUX\nI0..I3 selected\nby S1, S0')
    f.node('OUT', 'Output Y\nY = Dₖ when\n(S1,S0) = k')
    f.edge('IN', 'DEC', 'A, B')
    f.edge('DEC', 'MUX', 'D0–D3')
    f.edge('MUX', 'OUT', 'Y')
    return uniquify_svg_ids(
        f.to_svg(aria_label='Active-high 2-to-4 decoder cascaded into a 4-to-1 multiplexer'),
        'ec_dc_dmux',
    )


def make_timing_waveform() -> str:
    fig, ax = plt.subplots(figsize=(6.8, 2.55))
    ax.set_xlim(0, 10)
    ax.set_ylim(-0.35, 3.05)
    ax.axis('off')

    t_clk = [0, 2, 2, 4, 4, 6, 6, 8, 8, 10]
    y_clk = [1.9, 1.9, 2.55, 2.55, 1.9, 1.9, 2.55, 2.55, 1.9, 1.9]
    ax.plot(t_clk, y_clk, color=ACC, lw=1.9)
    ax.text(-0.1, 2.22, 'CLK', ha='right', va='center', fontsize=8.5, fontweight='bold', color=DARK)

    ax.plot([2, 2], [-0.05, 2.75], color=TRAP, lw=1.1, ls='--')
    ax.text(2.0, 2.82, 'Active edge', ha='center', va='bottom', fontsize=7.5, fontweight='bold', color=TRAP)

    t_d = [0, 1.2, 1.4, 2.5, 2.7, 6.2, 6.4, 10]
    y_d = [1.0, 1.0, 1.55, 1.55, 1.0, 1.0, 1.55, 1.55]
    ax.plot(t_d, y_d, color=ACC2, lw=1.9)
    ax.text(-0.1, 1.27, 'D', ha='right', va='center', fontsize=8.5, fontweight='bold', color=ACC2)

    ax.add_patch(patches.Rectangle((1.4, 0.9), 0.6, 0.72, facecolor=TRAP_SOFT, edgecolor='none', alpha=0.85))
    ax.add_patch(patches.Rectangle((2.0, 0.9), 0.5, 0.72, facecolor=AMBER_SOFT, edgecolor='none', alpha=0.85))

    ax.annotate('', xy=(2.0, 1.72), xytext=(1.4, 1.72),
                arrowprops=dict(arrowstyle='<->', color=TRAP, lw=1.2))
    ax.text(1.7, 1.77, 't_su', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=TRAP)

    ax.annotate('', xy=(2.5, 1.72), xytext=(2.0, 1.72),
                arrowprops=dict(arrowstyle='<->', color=AMBER, lw=1.2))
    ax.text(2.25, 1.77, 't_h', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=AMBER)

    t_q = [0, 2.7, 2.9, 6.7, 6.9, 10]
    y_q = [0.1, 0.1, 0.65, 0.65, 0.1, 0.1]
    ax.plot(t_q, y_q, color=DARK, lw=1.9)
    ax.text(-0.1, 0.37, 'Q', ha='right', va='center', fontsize=8.5, fontweight='bold', color=DARK)

    ax.annotate('', xy=(2.8, 0.76), xytext=(2.0, 0.76),
                arrowprops=dict(arrowstyle='<->', color=ACC, lw=1.2))
    ax.text(2.4, 0.80, 't_cq', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=ACC)

    ax.text(6.6, 0.35, 'Constraint: T_clk ≥ t_cq + t_comb,max + t_su − t_skew', ha='center', va='center',
            fontsize=8.0, fontweight='bold', color=DARK,
            bbox=dict(boxstyle='round,pad=0.25', facecolor=SOFT, edgecolor=ACC, lw=0.9))

    return mpl_to_svg(fig, 'Flip-flop timing diagram showing setup time, hold time, and clock-to-Q delay', 'ec_dc_timing')


def make_jk_ff_states() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('S0', 'Q = 0', highlight=True)
    f.node('S1', 'Q = 1')
    f.edge('S0', 'S0', 'J=0, K=X')
    f.edge('S0', 'S1', 'J=1, K=X')
    f.edge('S1', 'S0', 'J=X, K=1')
    f.edge('S1', 'S1', 'J=X, K=0')
    return uniquify_svg_ids(
        f.to_svg(aria_label='JK flip-flop state transition diagram'),
        'ec_dc_jk',
    )


def make_adc_dac_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('X', 'Analog Input\nx(t) ∈ [0, Vfs]')
    f.node('SH', 'Sample & Hold\nfs ≥ 2 fmax', highlight=True)
    f.node('Q', 'Quantizer\nΔ = Vfs / 2ⁿ\n(n-bit ADC)')
    f.node('ENC', 'Binary Code\nRb = n · fs')
    f.node('DAC', 'DAC (R-2R)\nVout = Vfs·D/2ⁿ')
    f.edge('X', 'SH', 'cont.')
    f.edge('SH', 'Q', 'x[k]')
    f.edge('Q', 'ENC', 'levels')
    f.edge('ENC', 'DAC', 'n bits')
    return uniquify_svg_ids(
        f.to_svg(aria_label='Analog-to-digital and digital-to-analog conversion pipeline'),
        'ec_dc_adcdac',
    )


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ec', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'kmap4Var': make_kmap_4var(),
        'logicGates': make_logic_gates(),
        'halfAdder': make_half_adder(),
        'decoderMux': make_decoder_mux(),
        'timingWaveform': make_timing_waveform(),
        'jkStates': make_jk_ff_states(),
        'adcDacFlow': make_adc_dac_flow(),
    }
    out_path = os.path.join(out_dir, 'ec-digital-circuits.mjs')
    lines = ['// Auto-generated by tools/notes/gen_gate_ec_dc_figs.py — do not hand-edit SVGs.']
    for k, svg in figs.items():
        lines.append(f'export const {k} = {json.dumps(svg)};')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines) + '\n')
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
