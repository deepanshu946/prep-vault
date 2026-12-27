#!/opt/anaconda3/bin/python3
"""
Generate zoom-proof SVG figures for GATE CS: Algorithms (cs/algorithms).
Uses flowfig.py (Graphviz) and plotfig.py (Matplotlib) with unique SVG IDs.
Outputs: tools/notes/sheets/gate_cs/figs/cs-algorithms.mjs
"""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas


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


def make_concept_map(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('A', 'Asymptotic\nAnalysis\nO, Ω, Θ, o, ω', highlight=True)
    f.node('R', 'Recurrences &\nMaster Theorem\nT(n)=aT(n/b)+f(n)')
    f.node('S', 'Searching &\nSorting\nΩ(n log n)')
    f.node('D', 'Divide &\nConquer\nMerge, Quick, Karatsuba')
    f.node('G', 'Graph Algorithms\nBFS, DFS, MST,\nShortest Paths')
    f.node('P', 'Greedy &\nDynamic Prog.\nOptimal Substructure')
    f.edge('A', 'R', 'bound T(n)')
    f.edge('R', 'D', 'solve')
    f.edge('D', 'S', 'merge/quick')
    f.edge('A', 'G', 'V, E cost')
    f.edge('G', 'P', 'Dijkstra/Prim/\nFloyd/Bellman')
    f.edge('D', 'P', 'overlapping\nsubproblems')
    return uniquify_svg_ids(f.to_svg(aria_label='Algorithms chapter concept map'), 'algo_map')


def make_asymptotic_growth_plot(theme='ocean') -> str:
    pc = PlotCanvas(theme=theme, width_in=5.2, height_in=1.85, xlabel='n', ylabel='f(n)', zero_axes=False)
    n = np.linspace(1, 20, 300)
    pc.plot(n, np.log2(n), color='#1F7A5A', lw=1.7, label='O(log n)')
    pc.plot(n, n, color='#23508A', lw=1.7, label='O(n)')
    pc.plot(n, n * np.log2(n), color='#B4570F', lw=1.8, label='O(n log n)')
    pc.plot(n, n ** 2, color='#A4452C', lw=1.8, ls='--', label='O(n²)')
    pc.plot(n[n <= 9], 2 ** (n[n <= 9] * 0.9), color='#7A3B6E', lw=1.6, ls=':', label='O(2ⁿ)')
    pc.ax.set_xlim(1, 20)
    pc.ax.set_ylim(0, 120)
    return uniquify_svg_ids(pc.to_svg(aria_label='Asymptotic growth rate comparison plot', legend=True), 'algo_growth')


def make_recursion_tree_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='TB')
    f.node('L0', 'Level 0: n\nwork = c·n', highlight=True)
    f.node('L1a', 'n/2\nwork = c·n/2')
    f.node('L1b', 'n/2\nwork = c·n/2')
    f.node('L2a', 'n/4')
    f.node('L2b', 'n/4')
    f.node('L2c', 'n/4')
    f.node('L2d', 'n/4')
    f.node('LF', 'Leaves: n items\nheight = log₂ n | total = Θ(n log n)', fillcolor='#1F7A5A', fontcolor='#FFFFFF', color='#14543E')
    f.edge('L0', 'L1a')
    f.edge('L0', 'L1b')
    f.edge('L1a', 'L2a')
    f.edge('L1a', 'L2b')
    f.edge('L1b', 'L2c')
    f.edge('L1b', 'L2d')
    f.edge('L2a', 'LF', style='dashed')
    f.edge('L2b', 'LF', style='dashed')
    f.edge('L2c', 'LF', style='dashed')
    f.edge('L2d', 'LF', style='dashed')
    return uniquify_svg_ids(f.to_svg(aria_label='Merge sort recursion tree T(n) = 2T(n/2) + cn'), 'algo_rtree')


def make_sorting_decision_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('IN', 'Unsorted Array\n(n elements)', highlight=True)
    f.node('CMP', 'Comparison-Based?\nLower bound Ω(n log n)')
    f.node('NON', 'Non-Comparison\nCounting / Radix / Bucket\nO(n + k) linear')
    f.node('ST', 'Need Stability +\nWorst O(n log n)?\nMerge Sort (O(n) space)')
    f.node('IP', 'Need In-Place +\nO(n log n) worst?\nHeap Sort (unstable)')
    f.node('AVG', 'Fastest Average\nO(n log n) In-Place?\nQuick Sort (O(n²) worst)')
    f.edge('IN', 'CMP')
    f.edge('CMP', 'NON', 'bounded int/keys')
    f.edge('CMP', 'ST', 'yes, stable')
    f.edge('CMP', 'IP', 'yes, O(1) aux')
    f.edge('CMP', 'AVG', 'cache-friendly')
    return uniquify_svg_ids(f.to_svg(aria_label='Sorting algorithm selection decision flowchart'), 'algo_sort')


def make_sorting_curve_plot(theme='ocean') -> str:
    pc = PlotCanvas(theme=theme, width_in=4.8, height_in=1.75, xlabel='n (log scale)', ylabel='Operations', zero_axes=False)
    n = np.linspace(10, 1000, 200)
    pc.plot(n, n, color='#1F7A5A', lw=1.7, label='Counting/Radix O(n)')
    pc.plot(n, n * np.log2(n), color='#23508A', lw=1.8, label='Merge/Heap O(n log n)')
    pc.plot(n, 0.05 * n ** 2, color='#A4452C', lw=1.8, ls='--', label='Insertion/Quick-worst O(n²)')
    pc.ax.set_xlim(10, 1000)
    pc.ax.set_ylim(0, 18000)
    return uniquify_svg_ids(pc.to_svg(aria_label='Sorting complexity scaling plot', legend=True), 'algo_sortplot')


def make_dfs_edges_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('T', 'Tree Edge (u,v)\nv is WHITE\n(undiscovered)', highlight=True)
    f.node('B', 'Back Edge (u,v)\nv is GRAY\n(ancestor -> CYCLE!)', fillcolor='#A4452C', fontcolor='#FFFFFF', color='#7A2E1B')
    f.node('F', 'Forward Edge (u,v)\nv is BLACK & d[u]<d[v]\n(non-tree descendant)')
    f.node('C', 'Cross Edge (u,v)\nv is BLACK & d[u]>d[v]\n(different subtrees)')
    f.edge('T', 'B', 'cycle check')
    f.edge('T', 'F', 'directed only')
    f.edge('T', 'C', 'directed only')
    return uniquify_svg_ids(f.to_svg(aria_label='DFS edge classification using vertex colors and timestamps'), 'algo_dfs')


def make_mst_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('G', 'Connected Weighted\nUndirected Graph G', highlight=True)
    f.node('K', 'Kruskal’s Algorithm\nSort edges + DSU\nO(E log E) = O(E log V)')
    f.node('P', 'Prim’s Algorithm\nGrow from 1 vertex\nBinary Heap: O((V+E) log V)')
    f.node('SP', 'Sparse Graph\n(E ≈ V)')
    f.node('DN', 'Dense Graph\n(E ≈ V²)')
    f.edge('G', 'SP', 'choose')
    f.edge('G', 'DN', 'choose')
    f.edge('SP', 'K', 'edge-centric')
    f.edge('DN', 'P', 'array: O(V²)')
    return uniquify_svg_ids(f.to_svg(aria_label='MST algorithm choice Kruskal vs Prim'), 'algo_mst')


def make_shortest_path_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('S', 'Shortest Path\nProblem', highlight=True)
    f.node('UW', 'Unweighted?\nBFS: O(V + E)')
    f.node('DAG', 'DAG (any weights)?\nTopo Sort + Relax\nO(V + E)')
    f.node('POS', 'Non-negative weights?\nDijkstra (Min-Heap)\nO((V+E) log V)')
    f.node('NEG', 'Negative weights?\nBellman-Ford\nO(V·E) + cycle check')
    f.node('ALL', 'All-Pairs?\nFloyd-Warshall O(V³)\nJohnson O(V² log V + VE)')
    f.edge('S', 'UW', 'w = 1')
    f.edge('S', 'DAG', 'acyclic')
    f.edge('S', 'POS', 'w ≥ 0')
    f.edge('S', 'NEG', 'w < 0')
    f.edge('S', 'ALL', 'APSP')
    return uniquify_svg_ids(f.to_svg(aria_label='Shortest path algorithm selection flowchart'), 'algo_sp')


def make_dp_greedy_flow(theme='ocean') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('P', 'Optimization\nProblem', highlight=True)
    f.node('GR', 'Greedy Choice\nProperty holds?\nPick locally best,\nnever revisit')
    f.node('DP', 'Overlapping Subproblems\n+ Optimal Substructure?\nMemoize / Tabulate')
    f.node('DC', 'Independent\nSubproblems?\nDivide & Conquer')
    f.edge('P', 'GR', 'e.g. Huffman,\nFractional Knapsack')
    f.edge('P', 'DP', 'e.g. 0/1 Knapsack,\nLCS, MCM')
    f.edge('P', 'DC', 'e.g. Merge Sort,\nBinary Search')
    return uniquify_svg_ids(f.to_svg(aria_label='Greedy vs Dynamic Programming vs Divide and Conquer'), 'algo_paradigm')


def main():
    out_dir = 'tools/notes/sheets/gate_cs/figs'
    os.makedirs(out_dir, exist_ok=True)
    theme = 'ocean'
    figs = {
        'conceptMap': make_concept_map(theme),
        'asymptoticGrowthPlot': make_asymptotic_growth_plot(theme),
        'recursionTreeFlow': make_recursion_tree_flow(theme),
        'sortingDecisionFlow': make_sorting_decision_flow(theme),
        'sortingCurvePlot': make_sorting_curve_plot(theme),
        'dfsEdgesFlow': make_dfs_edges_flow(theme),
        'mstFlow': make_mst_flow(theme),
        'shortestPathFlow': make_shortest_path_flow(theme),
        'dpGreedyFlow': make_dp_greedy_flow(theme),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_cs_algo_figs.py — do not edit by hand.']
    for name, svg in figs.items():
        # Escape backticks/backslashes for JS template literal
        safe = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {name} = `{safe}`;\n')
    out_path = os.path.join(out_dir, 'cs-algorithms.mjs')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines))
    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
