#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE CS: Operating Systems."""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'indigo'
ACC = '#4B47B0'
DARK = '#322F80'
SOFT = '#E8E7F7'
TRAP = '#A4452C'
OK = '#1F7A5A'
SLATE = '#46535F'
AMBER = '#B4570F'


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Ensure every id/url(#)/href="#..." inside an SVG is unique."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'xlink:href="#{old_id}"', f'xlink:href="#{new_id}"')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.42')
    f.node('P', 'Processes & Threads\nPCB, fork(), Context Switch', highlight=True)
    f.node('S', 'CPU Scheduling\nFCFS, SJF, SRTF, RR, MLFQ')
    f.node('C', 'Concurrency & Sync\nMutex, Semaphores, Monitors')
    f.node('D', 'Deadlocks\nRAG, Banker’s, Recovery')
    f.node('M', 'Memory Management\nPaging, TLB, VM, Page Repl.')
    f.node('F', 'File Systems & Disk\ni-node, FAT, SCAN, RAID')
    f.edge('P', 'S', 'ready queue')
    f.edge('P', 'C', 'shared data')
    f.edge('C', 'D', 'circular wait')
    f.edge('S', 'M', 'multi-prog.')
    f.edge('M', 'F', 'swap / page fault')
    return prefix_svg_ids(f.to_svg(aria_label='Operating Systems big-picture concept map'), 'os_cmap')


def make_process_state_diagram() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.34', ranksep='0.45')
    f.node('NEW', 'New\n(create)')
    f.node('RDY', 'Ready\n(in RAM)', highlight=True)
    f.node('RUN', 'Running\n(on CPU)', highlight=True)
    f.node('WAIT', 'Waiting /\nBlocked (I/O)')
    f.node('TERM', 'Terminated\n(exit)')
    f.node('SRDY', 'Suspended\nReady (disk)', style='rounded,dashed,filled', fillcolor='#F4F3FA')
    f.node('SBLK', 'Suspended\nBlocked (disk)', style='rounded,dashed,filled', fillcolor='#F4F3FA')
    f.edge('NEW', 'RDY', 'admit (LTS)')
    f.edge('RDY', 'RUN', 'dispatch (STS)')
    f.edge('RUN', 'RDY', 'preempt / IRQ')
    f.edge('RUN', 'WAIT', 'I/O req.')
    f.edge('WAIT', 'RDY', 'I/O done')
    f.edge('RUN', 'TERM', 'exit()')
    f.edge('RDY', 'SRDY', 'swap out', style='dashed')
    f.edge('SRDY', 'RDY', 'swap in', style='dashed')
    f.edge('WAIT', 'SBLK', 'swap out', style='dashed')
    f.edge('SBLK', 'SRDY', 'I/O done', style='dashed')
    return prefix_svg_ids(f.to_svg(aria_label='Seven-state process lifecycle diagram'), 'os_pstate')


def make_gantt_chart() -> str:
    pc = PlotCanvas(theme=THEME, width_in=4.6, height_in=2.15, xlabel='Time (ms)', ylabel='', zero_axes=False)
    ax = pc.ax
    ax.grid(axis='x', linestyle=':', linewidth=0.5, color='#D5D0C5')
    ax.grid(axis='y', visible=False)

    # Example: P1(AT=0,BT=7), P2(AT=2,BT=4), P3(AT=4,BT=1), P4(AT=5,BT=4)
    # SRTF timeline
    srtf = [(0, 2, 'P1', ACC), (2, 2, 'P2', OK), (4, 1, 'P3', AMBER),
            (5, 2, 'P2', OK), (7, 4, 'P4', SLATE), (11, 5, 'P1', ACC)]
    for start, dur, lbl, col in srtf:
        ax.barh(1.0, dur, left=start, height=0.52, color=col, edgecolor='#FFFFFF', linewidth=0.9)
        ax.text(start + dur / 2, 1.0, lbl, ha='center', va='center', color='#FFFFFF', fontsize=7.2, fontweight='bold')

    # RR (q=2) timeline
    rr = [(0, 2, 'P1', ACC), (2, 2, 'P2', OK), (4, 2, 'P1', ACC), (6, 1, 'P3', AMBER),
          (7, 2, 'P4', SLATE), (9, 2, 'P2', OK), (11, 2, 'P1', ACC), (13, 2, 'P4', SLATE), (15, 1, 'P1', ACC)]
    for start, dur, lbl, col in rr:
        ax.barh(0.0, dur, left=start, height=0.52, color=col, edgecolor='#FFFFFF', linewidth=0.9)
        ax.text(start + dur / 2, 0.0, lbl, ha='center', va='center', color='#FFFFFF', fontsize=6.6, fontweight='bold')

    ax.set_yticks([0.0, 1.0])
    ax.set_yticklabels(['RR (q=2)', 'SRTF'], fontsize=7.2, fontweight='bold', color='#1D1C1A')
    ax.set_xlim(0, 16.5)
    ax.set_xticks([0, 2, 4, 5, 7, 9, 11, 13, 15, 16])
    ax.set_ylim(-0.55, 1.55)
    ax.set_title('P1(0,7), P2(2,4), P3(4,1), P4(5,4)', fontsize=7.5, color=DARK, fontweight='bold', pad=4)
    return prefix_svg_ids(pc.to_svg(aria_label='Gantt chart comparing SRTF and Round Robin q=2 scheduling'), 'os_gantt')


def make_deadlock_rag() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.35', ranksep='0.5')
    f.node('P1', 'P1', shape='circle', fillcolor=SOFT, color=ACC, fontcolor=DARK, width='0.58', fixedsize='true')
    f.node('P2', 'P2', shape='circle', fillcolor=SOFT, color=ACC, fontcolor=DARK, width='0.58', fixedsize='true')
    f.node('P3', 'P3', shape='circle', fillcolor=SOFT, color=ACC, fontcolor=DARK, width='0.58', fixedsize='true')
    f.node('R1', 'R1\n(1 inst)', shape='box', style='filled', fillcolor='#FBEBDB', color=AMBER, fontcolor='#7C3A07')
    f.node('R2', 'R2\n(1 inst)', shape='box', style='filled', fillcolor='#FBEBDB', color=AMBER, fontcolor='#7C3A07')
    f.node('R3', 'R3\n(1 inst)', shape='box', style='filled', fillcolor='#E2F1EA', color=OK, fontcolor='#14543E')
    f.edge('R1', 'P1', 'held', color=OK)
    f.edge('P1', 'R2', 'req', color=TRAP, penwidth='1.5')
    f.edge('R2', 'P2', 'held', color=OK)
    f.edge('P2', 'R1', 'req', color=TRAP, penwidth='1.5')
    f.edge('R3', 'P3', 'held', color=OK)
    return prefix_svg_ids(f.to_svg(aria_label='Resource Allocation Graph showing deadlock cycle between P1 and P2'), 'os_rag')


def make_paging_diagram() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.32', ranksep='0.40')
    f.node('VA', 'VA [p | d]', highlight=True)
    f.node('TLB', 'TLB Cache')
    f.node('PT', 'Page Table')
    f.node('PA', 'PA [f | d]', fillcolor='#E2F1EA', color=OK, fontcolor='#14543E')
    f.node('PF', 'Page Fault (Disk)', fillcolor='#FCEAE6', color=TRAP, fontcolor='#7D2E1A')
    f.edge('VA', 'TLB', 'p')
    f.edge('TLB', 'PA', 'hit: f', color=OK)
    f.edge('TLB', 'PT', 'miss', color=AMBER)
    f.edge('PT', 'PA', 'valid=1', color=OK)
    f.edge('PT', 'PF', 'valid=0', color=TRAP, style='dashed')
    return prefix_svg_ids(f.to_svg(aria_label='Virtual to physical address translation pipeline with TLB and page fault'), 'os_paging')


def make_thrashing_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15,
                    xlabel='Degree of Multiprogramming', ylabel='CPU %')
    x = np.linspace(0, 10, 200)
    # Smooth realistic curve peaking around x=6.0 then collapsing sharply
    tail = np.exp(-0.85 * np.maximum(x - 6.0, 0.0) ** 1.35)
    y = 0.88 * (1 - np.exp(-0.55 * x)) * np.where(x < 6.0, 1.0, tail)
    pc.plot(x, y * 100, color=ACC, lw=2.0, label='CPU Utilization')
    pc.ax.axvline(6.0, color=TRAP, linestyle='--', linewidth=1.0)
    pc.ax.axvspan(6.0, 10.0, color=TRAP, alpha=0.10)
    pc.point(6.0, y[np.argmin(np.abs(x - 6.0))] * 100, label='Optimal N*', dx=-42, dy=4, color=OK)
    pc.ax.text(8.0, 58, 'Thrashing', fontsize=7.2, color=TRAP, fontweight='bold', ha='center')
    pc.ax.set_xlim(0, 10.2)
    pc.ax.set_ylim(0, 105)
    pc.ax.set_yticks([0, 25, 50, 75, 100])
    pc.ax.set_yticklabels(['0%', '25%', '50%', '75%', '100%'], fontsize=6.6)
    return prefix_svg_ids(pc.to_svg(aria_label='Thrashing curve: CPU utilization vs degree of multiprogramming'), 'os_thrash')


def make_disk_seek_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.2,
                    xlabel='Cylinder #', ylabel='Step', zero_axes=False)
    # Head = 53, queue = [98, 183, 37, 122, 14, 124, 65, 67], disk 0..199
    sstf = [53, 65, 67, 37, 14, 98, 122, 124, 183]       # total 236
    scan = [53, 37, 14, 0, 65, 67, 98, 122, 124, 183]     # total 236 (left to 0)
    cscan = [53, 65, 67, 98, 122, 124, 183, 199, 0, 14, 37]  # total 382 (jump included)

    pc.plot(sstf, np.arange(len(sstf)), color=OK, lw=1.7, ls='-', label='SSTF (236)')
    pc.plot(scan, np.arange(len(scan)), color=ACC, lw=1.5, ls='--', label='SCAN (236)')
    pc.plot(cscan, np.arange(len(cscan)), color=AMBER, lw=1.3, ls=':', label='C-SCAN (382)')
    pc.ax.scatter([53], [0], color=TRAP, s=26, zorder=6)
    pc.ax.annotate('head=53', (53, 0), xytext=(6, 4), textcoords='offset points', fontsize=6.6, color=TRAP, fontweight='bold')
    pc.ax.set_xlim(-5, 208)
    pc.ax.set_ylim(-0.6, 10.6)
    pc.ax.invert_yaxis()
    pc.ax.set_xticks([0, 37, 53, 98, 122, 183, 199])
    pc.ax.tick_params(axis='x', labelsize=6.0)
    return prefix_svg_ids(pc.to_svg(aria_label='Disk scheduling comparison: SSTF vs SCAN vs C-SCAN', legend=True), 'os_disk')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'cs-operating-systems.mjs')

    figs = {
        'conceptMap': make_concept_map(),
        'processStateDiagram': make_process_state_diagram(),
        'ganttChart': make_gantt_chart(),
        'deadlockRag': make_deadlock_rag(),
        'pagingDiagram': make_paging_diagram(),
        'thrashingPlot': make_thrashing_plot(),
        'diskSeekPlot': make_disk_seek_plot(),
    }

    lines = ['// Auto-generated by tools/notes/gen_gate_cs_os_figs.py — do not hand-edit.']
    for name, svg in figs.items():
        escaped = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {name} = `{escaped}`')

    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('\n\n'.join(lines) + '\n')
    print(f'Wrote {out_path} with {len(figs)} SVGs')


if __name__ == '__main__':
    main()
