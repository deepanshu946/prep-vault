#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVGs for GATE CS: Programming & Data Structures."""
import json
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'indigo'
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
os.makedirs(OUT_DIR, exist_ok=True)


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Ensure unique SVG element IDs when multiple matplotlib/graphviz SVGs share one HTML page."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old in sorted(ids, key=len, reverse=True):
        new = f'{prefix}_{old}'
        svg = svg.replace(f'id="{old}"', f'id="{new}"')
        svg = svg.replace(f'url(#{old})', f'url(#{new})')
        svg = svg.replace(f'href="#{old}"', f'href="#{new}"')
        svg = svg.replace(f'xlink:href="#{old}"', f'xlink:href="#{new}"')
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('C', 'Programming in C\n(103 PYQs)\nPointers · Recursion', highlight=True)
    f.node('LIN', 'Linear DS\n(57 PYQs)\nArrays · Stacks · Queues · LL')
    f.node('TREE', 'Trees & Heaps\n(50 PYQs)\nBT · BST · AVL · Min/Max Heap')
    f.node('HASH', 'Hashing\n(24 PYQs)\nChaining · Open Addressing')
    f.node('GRAPH', 'Graphs DS\n(23 PYQs)\nBFS · DFS · Rep.')
    f.edge('C', 'LIN', 'arrays & ptrs')
    f.edge('LIN', 'TREE', 'stack/queue\ntraversals')
    f.edge('LIN', 'HASH', 'bucket\nchains')
    f.edge('TREE', 'GRAPH', 'acyclic\nspecial case')
    f.edge('LIN', 'GRAPH', 'adj list &\nBFS/DFS')
    return prefix_svg_ids(f.to_svg(aria_label='GATE CS Programming and Data Structures concept map'), 'pds_cm')


def make_c_memory_layout() -> str:
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.node('STK', 'Stack (High Addr, grows ↓)\nLocal vars · Return addr · Params', highlight=True)
    f.node('HEAP', 'Heap (grows ↑)\nmalloc / calloc / realloc / free')
    f.node('BSS', 'BSS Segment\nUninitialized global & static (0)')
    f.node('DATA', 'Data Segment\nInitialized global & static')
    f.node('TEXT', 'Text / Code Segment (Low Addr)\nCompiled instructions (read-only)')
    f.edge('STK', 'HEAP', 'free gap')
    f.edge('HEAP', 'BSS', '')
    f.edge('BSS', 'DATA', '')
    f.edge('DATA', 'TEXT', '')
    return prefix_svg_ids(f.to_svg(aria_label='C program memory layout segments'), 'pds_mem')


def make_linked_list_ops() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('H', 'head', shape='plaintext', fillcolor='none', fontcolor='#322F80')
    f.node('N1', '10 | next')
    f.node('N2', '20 | next')
    f.node('N3', '30 | NULL')
    f.edge('H', 'N1')
    f.edge('N1', 'N2', 'O(1) insert\nafter ptr')
    f.edge('N2', 'N3', 'O(n) search')
    return prefix_svg_ids(f.to_svg(aria_label='Singly linked list node structure'), 'pds_ll')


def make_stack_queue_flow() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IN', 'Infix Expr\nA + B * C', highlight=True)
    f.node('STK', 'Operator Stack\n(LIFO: pop ≥ prec)')
    f.node('OUT', 'Postfix (RPN)\nA B C * +')
    f.node('EV', 'Eval Stack\n(push operands)')
    f.edge('IN', 'STK', 'operators')
    f.edge('STK', 'OUT', 'pop')
    f.edge('IN', 'OUT', 'operands')
    f.edge('OUT', 'EV', 'left→right')
    return prefix_svg_ids(f.to_svg(aria_label='Infix to postfix conversion and evaluation flow'), 'pds_sq')


def make_traversal_tree() -> str:
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.node('A', 'A (root)', highlight=True)
    f.node('B', 'B')
    f.node('C', 'C')
    f.node('D', 'D')
    f.node('E', 'E')
    f.node('F', 'F')
    f.node('G', 'G')
    f.edge('A', 'B', 'L')
    f.edge('A', 'C', 'R')
    f.edge('B', 'D', 'L')
    f.edge('B', 'E', 'R')
    f.edge('C', 'F', 'L')
    f.edge('C', 'G', 'R')
    return prefix_svg_ids(f.to_svg(aria_label='Binary tree example for traversals'), 'pds_tr')


def make_avl_rotations() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IM', 'Imbalance\n|BF| = 2', highlight=True)
    f.node('LL', 'LL Case\nSingle Right Rot.')
    f.node('RR', 'RR Case\nSingle Left Rot.')
    f.node('LR', 'LR Case\nLeft then Right')
    f.node('RL', 'RL Case\nRight then Left')
    f.edge('IM', 'LL', 'BF=+2, L:+1')
    f.edge('IM', 'RR', 'BF=−2, R:−1')
    f.edge('IM', 'LR', 'BF=+2, L:−1')
    f.edge('IM', 'RL', 'BF=−2, R:+1')
    return prefix_svg_ids(f.to_svg(aria_label='AVL tree rotation decision map'), 'pds_avl')


def make_hashing_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.node('H', 'Collision Resolution\nh(k₁) = h(k₂)', highlight=True)
    f.node('CH', 'Separate Chaining\nLinked list / bucket\nα = n/m can exceed 1')
    f.node('OA', 'Open Addressing\nAll keys in table\nα = n/m ≤ 1')
    f.node('LP', 'Linear Probing\n(h + i) mod m')
    f.node('QP', 'Quadratic Probing\n(h + i²) mod m')
    f.node('DH', 'Double Hashing\n(h₁ + i·h₂) mod m')
    f.edge('H', 'CH')
    f.edge('H', 'OA')
    f.edge('OA', 'LP')
    f.edge('OA', 'QP')
    f.edge('OA', 'DH')
    return prefix_svg_ids(f.to_svg(aria_label='Hashing collision resolution taxonomy'), 'pds_hash')


def make_complexity_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=4.4, height_in=2.35, xlabel='n (input size)', ylabel='ops', zero_axes=False)
    n = np.linspace(1, 32, 200)
    pc.plot(n, np.ones_like(n), color='#1F7A5A', lw=1.8, label='O(1)')
    pc.plot(n, np.log2(n), color='#0F7480', lw=1.8, label='O(log n)')
    pc.plot(n, n, color='#4B47B0', lw=1.8, label='O(n)')
    pc.plot(n, n * np.log2(n) / 5.0, color='#B4570F', lw=1.8, ls='--', label='O(n log n)/5')
    pc.plot(n, (n ** 2) / 32.0, color='#A4452C', lw=1.8, ls=':', label='O(n²)/32')
    pc.ax.set_ylim(0, 35)
    pc.ax.set_xlim(1, 32)
    return prefix_svg_ids(pc.to_svg(aria_label='Asymptotic time complexity growth curves', legend=True), 'pds_cmp')


def main():
    figs = {
        'conceptMap': make_concept_map(),
        'cMemoryLayout': make_c_memory_layout(),
        'linkedListOps': make_linked_list_ops(),
        'stackQueueFlow': make_stack_queue_flow(),
        'traversalTree': make_traversal_tree(),
        'avlRotations': make_avl_rotations(),
        'hashingMap': make_hashing_map(),
        'complexityPlot': make_complexity_plot(),
    }
    out_mjs = os.path.join(OUT_DIR, 'cs-programming-data-structures.mjs')
    with open(out_mjs, 'w', encoding='utf-8') as fp:
        fp.write('// Auto-generated by tools/notes/gen_gate_cs_pds_figs.py\n')
        for k, v in figs.items():
            fp.write(f'export const {k} = {json.dumps(v)}\n')
    print(f'Wrote {out_mjs} with {len(figs)} SVGs')


if __name__ == '__main__':
    main()
