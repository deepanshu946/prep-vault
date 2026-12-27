#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVGs for GATE CS Computer Organization & Architecture.

Outputs ES module: tools/notes/sheets/gate_cs/figs/cs-computer-organization.mjs
"""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'indigo'
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
OUT_PATH = os.path.join(OUT_DIR, 'cs-computer-organization.mjs')


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Prefix all SVG element IDs and internal references so multiple SVGs never collide."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def build_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('ISA', 'Machine Instructions\n& Addressing (22 PYQs)', highlight=True)
    f.node('ALU', 'ALU, Datapath &\nControl Unit (8 PYQs)')
    f.node('PIPE', 'Instruction\nPipelining (27 PYQs)')
    f.node('MEM', 'Memory Hierarchy:\nCache, TLB, VM (62 PYQs)', highlight=True)
    f.node('IO', 'I/O, Interrupts,\nDMA & Disk (21 PYQs)')
    f.edge('ISA', 'ALU', 'opcode & mode')
    f.edge('ALU', 'PIPE', '5 stages')
    f.edge('PIPE', 'MEM', 'IF / MEM')
    f.edge('MEM', 'IO', 'memory-mapped')
    f.edge('ALU', 'IO', 'control bus')
    return f.to_svg(aria_label='GATE CS Computer Organization concept map')


def build_datapath_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('PC', 'PC\n(Next Addr)')
    f.node('IM', 'Instruction\nMemory', highlight=True)
    f.node('RF', 'Register File\n(Rs, Rt, Rd)')
    f.node('ALU', 'ALU\n(Exec / Addr)', highlight=True)
    f.node('DM', 'Data\nMemory')
    f.node('WB', 'Write-Back\nMux')
    f.edge('PC', 'IM', 'addr')
    f.edge('IM', 'RF', 'reg ids')
    f.edge('RF', 'ALU', 'operands')
    f.edge('ALU', 'DM', 'eff. addr')
    f.edge('DM', 'WB', 'load data')
    f.edge('ALU', 'WB', 'ALU result')
    f.edge('WB', 'RF', 'rd write', style='dashed')
    return f.to_svg(aria_label='Single-cycle CPU datapath flow')


def build_pipeline_stages() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IF', 'IF\nInstr Fetch', highlight=True)
    f.node('ID', 'ID\nDecode / RF')
    f.node('EX', 'EX\nALU / Branch', highlight=True)
    f.node('MEM', 'MEM\nData Access')
    f.node('WB', 'WB\nWrite Back')
    f.edge('IF', 'ID', 'IF/ID')
    f.edge('ID', 'EX', 'ID/EX')
    f.edge('EX', 'MEM', 'EX/MEM')
    f.edge('MEM', 'WB', 'MEM/WB')
    f.edge('MEM', 'EX', 'fwd', style='dashed', color='#A4452C')
    f.edge('WB', 'EX', 'fwd', style='dashed', color='#A4452C')
    return f.to_svg(aria_label='5-stage RISC pipeline with forwarding paths')


def build_cache_mapping_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.node('PA', 'Physical Address (PA bits)', highlight=True)
    f.node('DM', 'Direct Mapped\n[ Tag | Block Index | Offset ]')
    f.node('SA', 'k-Way Set Associative\n[ Tag | Set Index | Offset ]')
    f.node('FA', 'Fully Associative\n[ Tag (no index) | Offset ]')
    f.edge('PA', 'DM', '1 line / block')
    f.edge('PA', 'SA', 'k lines / set')
    f.edge('PA', 'FA', '1 big set')
    return f.to_svg(aria_label='Cache address breakdown for Direct, Set-Associative, and Fully Associative mapping')


def build_io_modes_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('PIO', 'Programmed I/O\n(CPU polls status)')
    f.node('INT', 'Interrupt-Driven\n(Device signals CPU)', highlight=True)
    f.node('DMA', 'DMA Controller\n(Direct Mem <-> Dev)', highlight=True)
    f.edge('PIO', 'INT', 'eliminates\nbusy-wait')
    f.edge('INT', 'DMA', 'eliminates\nper-word CPU copy')
    return f.to_svg(aria_label='Evolution of I/O transfer modes from polling to interrupt-driven to DMA')


def build_amat_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.15,
                    xlabel='Hit ratio h', ylabel='EMAT (ns)', zero_axes=False)
    h = np.linspace(0.5, 1.0, 200)
    t_cache = 2.0
    for mp, ls, lbl, col in [
        (20, '-', 'M = 20 ns', '#4B47B0'),
        (50, '--', 'M = 50 ns', '#0F7480'),
        (100, ':', 'M = 100 ns', '#A4452C'),
    ]:
        emat = t_cache + (1 - h) * mp
        pc.plot(h, emat, color=col, ls=ls, lw=1.8, label=lbl)
    pc.point(0.95, 2 + 0.05 * 50, '(0.95, 4.5)', dx=-42, dy=8, color='#0F7480')
    pc.ax.set_xlim(0.5, 1.0)
    pc.ax.set_ylim(0, 55)
    return prefix_svg_ids(pc.to_svg(aria_label='EMAT versus cache hit ratio for miss penalties 20, 50, 100 ns', legend=True), 'amat')


def build_speedup_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.15,
                    xlabel='Stall cycles / instr (s)', ylabel='Speedup S', zero_axes=False)
    s = np.linspace(0, 4.0, 200)
    for k, ls, lbl, col in [
        (5, '-', 'k = 5 stages', '#4B47B0'),
        (8, '--', 'k = 8 stages', '#0F7480'),
        (12, ':', 'k = 12 stages', '#A4452C'),
    ]:
        speedup = k / (1.0 + s)
        pc.plot(s, speedup, color=col, ls=ls, lw=1.8, label=lbl)
    pc.point(1.0, 5.0 / 2.0, 's=1: 2.5×', dx=6, dy=6, color='#4B47B0')
    pc.ax.set_xlim(0, 4.0)
    pc.ax.set_ylim(0, 12.5)
    return prefix_svg_ids(pc.to_svg(aria_label='Pipeline speedup versus stall cycles per instruction for 5, 8, and 12 stages', legend=True), 'spd')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    figs = {
        'conceptMap': build_concept_map(),
        'datapathFlow': build_datapath_flow(),
        'pipelineStages': build_pipeline_stages(),
        'cacheMappingFlow': build_cache_mapping_flow(),
        'ioModesFlow': build_io_modes_flow(),
        'amatPlot': build_amat_plot(),
        'speedupPlot': build_speedup_plot(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_cs_coa_figs.py — do not edit by hand.\n']
    for name, svg in figs.items():
        escaped = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {name} = `{escaped}`\n')
    with open(OUT_PATH, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines))
    print(f'Wrote {OUT_PATH} ({len(figs)} SVGs)')


if __name__ == '__main__':
    main()
