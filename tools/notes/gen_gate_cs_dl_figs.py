#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE CS: Digital Logic (cs/digital-logic)."""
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
import numpy as np

import schemdraw.elements as elm
import schemdraw.logic as logic

from flowfig import FlowSpec
from circuitfig import make_drawing, drawing_to_svg

THEME = 'ocean'
ACC = '#23508A'
DARK = '#183C6B'
SOFT = '#E4ECF6'
ACC2 = '#0F7480'
SOFT2 = '#DEF0F2'
TRAP = '#B03A5B'
TRAP_SOFT = '#F9E4EA'
MUTED = '#5A6572'
INK = '#1E242B'
AMBER = '#B4570F'
AMBER_SOFT = '#FBEBDB'

SVG_COUNTER = 0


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
    f.node('N', 'Number Representation\nRadix · 2\'s Comp · IEEE 754\n(33 PYQs)', highlight=True)
    f.node('B', 'Boolean Algebra\nLaws · K-Map · Minimization\n(38 PYQs)')
    f.node('C', 'Combinational Circuits\nAdders · MUX · Decoders\n(17 PYQs)')
    f.node('S', 'Sequential Circuits\nFFs · FSMs · Counters\n(24 PYQs)')
    f.node('T', 'Timing & Hazards\ntₛᵤ, tₕ, fₘₐₓ · Glitches')
    f.edge('N', 'C', 'adders/ALU')
    f.edge('B', 'C', 'SOP/POS gates')
    f.edge('C', 'S', 'next-state logic')
    f.edge('S', 'T', 'clock skew')
    f.edge('B', 'S', 'excitation eqns')
    return f.to_svg(aria_label='Digital Logic concept map connecting number representation, Boolean algebra, combinational circuits, and sequential circuits')


def make_ieee754_layout() -> str:
    fig, ax = plt.subplots(figsize=(7.2, 2.0))
    ax.set_xlim(0, 32.5)
    ax.set_ylim(-0.7, 2.4)
    ax.axis('off')

    # Sign bit: 1 bit
    ax.add_patch(FancyBboxPatch((0.2, 0.75), 1.8, 0.9, boxstyle='round,pad=0.05,rounding_size=0.1',
                                facecolor=TRAP_SOFT, edgecolor=TRAP, linewidth=1.3))
    ax.text(1.1, 1.2, 'S\n1b', ha='center', va='center', fontsize=7.5, fontweight='bold', color=TRAP)
    ax.text(1.1, 1.85, '31', ha='center', va='center', fontsize=7.2, color=MUTED)

    # Exponent: 8 bits
    ax.add_patch(FancyBboxPatch((2.2, 0.75), 8.2, 0.9, boxstyle='round,pad=0.05,rounding_size=0.1',
                                facecolor=SOFT, edgecolor=ACC, linewidth=1.3))
    ax.text(6.3, 1.2, 'Exponent E (bias +127)\n8 bits', ha='center', va='center', fontsize=7.8, fontweight='bold', color=DARK)
    ax.text(2.5, 1.85, '30', ha='center', va='center', fontsize=7.2, color=MUTED)
    ax.text(10.1, 1.85, '23', ha='center', va='center', fontsize=7.2, color=MUTED)

    # Mantissa / Fraction: 23 bits
    ax.add_patch(FancyBboxPatch((10.6, 0.75), 21.6, 0.9, boxstyle='round,pad=0.05,rounding_size=0.1',
                                facecolor=SOFT2, edgecolor=ACC2, linewidth=1.3))
    ax.text(21.4, 1.2, 'Fraction / Mantissa F (implicit leading 1)\n23 bits', ha='center', va='center', fontsize=7.8, fontweight='bold', color='#0A4F58')
    ax.text(10.9, 1.85, '22', ha='center', va='center', fontsize=7.2, color=MUTED)
    ax.text(31.9, 1.85, '0', ha='center', va='center', fontsize=7.2, color=MUTED)

    # Bottom annotations
    ax.text(0.9, 0.3, '0: +\n1: −', ha='center', va='top', fontsize=7.2, color=INK)
    ax.text(5.9, 0.3, '0 < E < 255: normal\nE=0: 0/subnormal · E=255: ∞/NaN', ha='center', va='top', fontsize=7.2, color=INK)
    ax.text(21.2, 0.3, 'Normal value: (−1)^S × (1.F) × 2^(E−127)    |    Double (64-bit): S=1, E=11 (bias 1023), F=52', ha='center', va='top', fontsize=7.3, color=INK)

    return mpl_to_svg(fig, 'IEEE 754 32-bit single precision floating-point layout', 'dl_ieee')


def make_kmap_4var() -> str:
    fig, ax = plt.subplots(figsize=(4.4, 3.6))
    ax.set_xlim(-0.9, 4.3)
    ax.set_ylim(-0.4, 4.8)
    ax.axis('off')

    # Draw 4x4 grid
    cols = ['00', '01', '11', '10']
    rows = ['00', '01', '11', '10']
    # Minterm map for AB (rows) and CD (cols)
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

    # Wrap-around group highlight (row 0 and row 3 -> B')
    ax.add_patch(FancyBboxPatch((0.06, 3.06), 3.88, 0.88, boxstyle='round,pad=0.02,rounding_size=0.14',
                                facecolor='none', edgecolor=TRAP, linewidth=1.9, linestyle='-'))
    ax.add_patch(FancyBboxPatch((0.06, 0.06), 3.88, 0.88, boxstyle='round,pad=0.02,rounding_size=0.14',
                                facecolor='none', edgecolor=TRAP, linewidth=1.9, linestyle='-'))
    # Connectors on left/right showing wrap
    ax.annotate('', xy=(-0.05, 0.5), xytext=(-0.05, 3.5),
                arrowprops=dict(arrowstyle='<->', color=TRAP, lw=1.2, ls='--', connectionstyle='arc3,rad=0.25'))

    # Labels
    for c, lbl in enumerate(cols):
        ax.text(c + 0.5, 4.18, lbl, ha='center', va='center', fontsize=9, fontweight='bold', color=INK)
    for r, lbl in enumerate(rows):
        ax.text(-0.22, 3 - r + 0.5, lbl, ha='right', va='center', fontsize=9, fontweight='bold', color=INK)

    ax.text(-0.45, 4.22, 'AB \\ CD', ha='center', va='center', fontsize=8.5, fontweight='bold', color=ACC)
    ax.text(2.0, 4.58, 'F(A,B,C,D) = Σm(0,1,2,3,8,9,10,11) = B′', ha='center', va='center',
            fontsize=9.2, fontweight='bold', color=DARK)
    ax.text(2.0, -0.22, 'Octet wraps top↔bottom (rows 00 & 10) → A, C, D cancel', ha='center', va='center',
            fontsize=7.6, color=TRAP, fontweight='bold')

    return mpl_to_svg(fig, '4-variable Karnaugh Map with wrap-around octet yielding B complement', 'dl_kmap')


def make_logic_gates() -> str:
    with make_drawing(theme=THEME, unit=1.8, fontsize=8.5) as d:
        # NAND
        g1 = d.add(logic.Nand().at((0, 2.2)).label('NAND\n(AB)′', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g1.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g1.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g1.out))

        # NOR
        g2 = d.add(logic.Nor().at((3.6, 2.2)).label('NOR\n(A+B)′', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g2.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g2.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g2.out))

        # XOR
        g3 = d.add(logic.Xor().at((7.2, 2.2)).label('XOR\nA⊕B', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g3.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g3.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g3.out))

        # XNOR
        g4 = d.add(logic.Xnor().at((10.8, 2.2)).label('XNOR\nA⊙B', loc='bottom', ofst=0.22))
        d.add(logic.Line().left(0.5).at(g4.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(0.5).at(g4.in2).label('B', loc='left', ofst=0.1))
        d.add(logic.Line().right(0.4).at(g4.out))

        return drawing_to_svg(d, aria_label='Standard IEEE symbols for NAND, NOR, XOR, and XNOR logic gates')


def make_half_adder() -> str:
    with make_drawing(theme=THEME, unit=2.0, fontsize=9) as d:
        xg = d.add(logic.Xor().at((2.5, 2.0)))
        ag = d.add(logic.And().at((2.5, 0.2)))
        # Inputs A and B
        d.add(logic.Line().left(1.4).at(xg.in1).label('A', loc='left', ofst=0.1))
        d.add(logic.Line().left(1.0).at(xg.in2).label('B', loc='left', ofst=0.1))
        # Tap A
        d.add(logic.Dot().at((1.4, xg.in1[1])))
        d.add(logic.Line().down().at((1.4, xg.in1[1])).toy(ag.in1[1]))
        d.add(logic.Line().right().at((1.4, ag.in1[1])).tox(ag.in1[0]))
        # Tap B
        d.add(logic.Dot().at((1.8, xg.in2[1])))
        d.add(logic.Line().down().at((1.8, xg.in2[1])).toy(ag.in2[1]))
        d.add(logic.Line().right().at((1.8, ag.in2[1])).tox(ag.in2[0]))
        # Outputs
        d.add(logic.Line().right(0.9).at(xg.out).label('Sum = A⊕B', loc='right', ofst=0.1))
        d.add(logic.Line().right(0.9).at(ag.out).label('Carry = AB', loc='right', ofst=0.1))
        return drawing_to_svg(d, aria_label='Half adder circuit using one XOR gate and one AND gate')


def make_decoder_mux() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IN', 'Inputs\nA (MSB), B (LSB)')
    f.node('DEC', '2:4 Decoder (Q)\nActive-High\nD0, D1, D2, D3', highlight=True)
    f.node('MUX', '4:1 MUX (M)\nI0..I3 selected\nby S1, S0')
    f.node('OUT', 'Output Y\nY = Dₖ when\n(S1,S0) = k')
    f.edge('IN', 'DEC', 'A, B')
    f.edge('DEC', 'MUX', 'D0–D3')
    f.edge('MUX', 'OUT', 'Y')
    return f.to_svg(aria_label='Active-high 2-to-4 decoder cascaded into a 4-to-1 multiplexer')


def make_timing_waveform() -> str:
    fig, ax = plt.subplots(figsize=(6.8, 2.55))
    ax.set_xlim(0, 10)
    ax.set_ylim(-0.35, 3.05)
    ax.axis('off')

    # Clock waveform
    t_clk = [0, 2, 2, 4, 4, 6, 6, 8, 8, 10]
    y_clk = [1.9, 1.9, 2.55, 2.55, 1.9, 1.9, 2.55, 2.55, 1.9, 1.9]
    ax.plot(t_clk, y_clk, color=ACC, lw=1.9)
    ax.text(-0.1, 2.22, 'CLK', ha='right', va='center', fontsize=8.5, fontweight='bold', color=DARK)

    # Vertical rising edge line at t = 2
    ax.plot([2, 2], [-0.05, 2.75], color=TRAP, lw=1.1, ls='--')
    ax.text(2.0, 2.82, 'Active edge', ha='center', va='bottom', fontsize=7.5, fontweight='bold', color=TRAP)

    # Data D waveform (stable during [1.3, 2.55])
    t_d = [0, 1.2, 1.4, 2.5, 2.7, 6.2, 6.4, 10]
    y_d = [1.0, 1.0, 1.55, 1.55, 1.0, 1.0, 1.55, 1.55]
    ax.plot(t_d, y_d, color=ACC2, lw=1.9)
    ax.text(-0.1, 1.27, 'D', ha='right', va='center', fontsize=8.5, fontweight='bold', color='#0A4F58')

    # Shaded setup & hold window
    ax.add_patch(patches.Rectangle((1.4, 0.9), 0.6, 0.72, facecolor=TRAP_SOFT, edgecolor='none', alpha=0.85))
    ax.add_patch(patches.Rectangle((2.0, 0.9), 0.5, 0.72, facecolor=AMBER_SOFT, edgecolor='none', alpha=0.85))

    # Arrows for t_su and t_h
    ax.annotate('', xy=(2.0, 1.72), xytext=(1.4, 1.72),
                arrowprops=dict(arrowstyle='<->', color=TRAP, lw=1.2))
    ax.text(1.7, 1.77, 't_su', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=TRAP)

    ax.annotate('', xy=(2.5, 1.72), xytext=(2.0, 1.72),
                arrowprops=dict(arrowstyle='<->', color=AMBER, lw=1.2))
    ax.text(2.25, 1.77, 't_h', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=AMBER)

    # Q output waveform (changes after t_cq)
    t_q = [0, 2.7, 2.9, 6.7, 6.9, 10]
    y_q = [0.1, 0.1, 0.65, 0.65, 0.1, 0.1]
    ax.plot(t_q, y_q, color=DARK, lw=1.9)
    ax.text(-0.1, 0.37, 'Q', ha='right', va='center', fontsize=8.5, fontweight='bold', color=DARK)

    # t_cq arrow
    ax.annotate('', xy=(2.8, 0.76), xytext=(2.0, 0.76),
                arrowprops=dict(arrowstyle='<->', color=ACC, lw=1.2))
    ax.text(2.4, 0.80, 't_cq', ha='center', va='bottom', fontsize=7.8, fontweight='bold', color=ACC)

    # Max clock period rule
    ax.text(6.6, 0.35, 'Constraint: T_clk ≥ t_cq + t_comb,max + t_su − t_skew', ha='center', va='center',
            fontsize=8.0, fontweight='bold', color=DARK,
            bbox=dict(boxstyle='round,pad=0.25', facecolor=SOFT, edgecolor=ACC, lw=0.9))

    return mpl_to_svg(fig, 'Flip-flop timing diagram showing setup time, hold time, and clock-to-Q delay', 'dl_timing')


def make_jk_ff_states() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('S0', 'Q = 0', highlight=True)
    f.node('S1', 'Q = 1')
    f.edge('S0', 'S0', 'J=0, K=X')
    f.edge('S0', 'S1', 'J=1, K=X')
    f.edge('S1', 'S0', 'J=X, K=1')
    f.edge('S1', 'S1', 'J=X, K=0')
    return f.to_svg(aria_label='JK flip-flop state transition diagram')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'ieee754Layout': make_ieee754_layout(),
        'kmap4Var': make_kmap_4var(),
        'logicGates': uniquify_svg_ids(make_logic_gates(), 'dl_gates'),
        'halfAdder': uniquify_svg_ids(make_half_adder(), 'dl_ha'),
        'decoderMux': make_decoder_mux(),
        'timingWaveform': make_timing_waveform(),
        'jkStates': make_jk_ff_states(),
    }
    out_path = os.path.join(out_dir, 'cs-digital-logic.mjs')
    lines = ['// Auto-generated by tools/notes/gen_gate_cs_dl_figs.py — do not hand-edit SVGs.']
    for k, svg in figs.items():
        lines.append(f'export const {k} = {json.dumps(svg)};')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines) + '\n')
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
