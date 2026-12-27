#!/opt/anaconda3/bin/python3
"""Generate zoom-proof Graphviz SVG diagrams for GATE CS: Theory of Computation."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec

THEME = 'indigo'
OUT_JS = 'tools/notes/sheets/gate_cs/figs/cs-theory-of-computation.mjs'


def build_concept_map():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('REG', 'Regular Languages\nDFA / NFA / ε-NFA\nRE · Right-Linear G', highlight=True)
    f.node('CFL', 'Context-Free (CFL)\nCFG · CNF / GNF\nPDA / DPDA')
    f.node('CSL', 'Context-Sensitive\nLBA · Type-1 G')
    f.node('REC', 'Recursive (Decidable)\nHalting TM\nAlways Halts')
    f.node('RE', 'Rec. Enumerable (RE)\nStandard TM\nAccepts / May Loop')
    f.node('UND', 'Undecidability\nHalt · PCP · Rice\nReductions (≤m)')
    f.edge('REG', 'CFL', 'add LIFO stack')
    f.edge('CFL', 'CSL', 'linear tape')
    f.edge('CSL', 'REC', 'always halts')
    f.edge('REC', 'RE', 'allow looping')
    f.edge('RE', 'UND', 'complement / diag.')
    return f.to_svg('Theory of Computation big-picture concept map')


def build_chomsky_hierarchy():
    f = FlowSpec(theme=THEME, rankdir='BT')
    f.node('T3', 'Type 3: Regular  [DFA / NFA / RE]\nExample: (a+b)*abb,  aⁿbᵐ', highlight=True)
    f.node('DCFL', 'DCFL  [DPDA]\nExample: aⁿbⁿ,  wcwᴿ')
    f.node('T2', 'Type 2: CFL  [NPDA / CFG]\nExample: wwᴿ,  aⁱbʲcᵏ (i=j or j=k)')
    f.node('T1', 'Type 1: CSL  [LBA]\nExample: aⁿbⁿcⁿ,  ww')
    f.node('REC', 'Recursive  [Decider TM]\nClosed under complement')
    f.node('T0', 'Type 0: RE  [Standard TM]\nExample: A(TM),  HALT(TM)')
    f.node('NONRE', 'Non-RE Languages\nExample: ¬A(TM),  L(diag),  ¬HALT')
    f.edge('T3', 'DCFL', 'strictly ⊂')
    f.edge('DCFL', 'T2', 'strictly ⊂')
    f.edge('T2', 'T1', 'strictly ⊂')
    f.edge('T1', 'REC', 'strictly ⊂')
    f.edge('REC', 'T0', 'strictly ⊂')
    f.edge('T0', 'NONRE', 'complement exits RE')
    return f.to_svg('Chomsky hierarchy strict inclusion chain')


def build_dfa_even_ones():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.node('start', '', shape='point', width='0.08', height='0.08')
    f.node('q0', 'q₀ (even 1s)', shape='doublecircle', fontsize='8.5', highlight=True)
    f.node('q1', 'q₁ (odd 1s)', shape='circle', fontsize='8.5')
    f.edge('start', 'q0')
    f.edge('q0', 'q0', '0')
    f.edge('q0', 'q1', '1')
    f.edge('q1', 'q1', '0')
    f.edge('q1', 'q0', '1')
    return f.to_svg('DFA accepting binary strings with even number of ones')


def build_nfa_to_dfa_pipeline():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('RE', 'Regex / ε-NFA', highlight=True)
    f.node('EC', 'Compute\nε-closure(S)')
    f.node('SUB', 'Subset\nConstruction\n(≤ 2ⁿ states)')
    f.node('TRIM', 'Remove\nUnreachable\nStates')
    f.node('MIN', 'Table-Filling /\nPartition Ref.\n(Unique Min DFA)', highlight=True)
    f.edge('RE', 'EC', 'Thompson')
    f.edge('EC', 'SUB', 'powerset')
    f.edge('SUB', 'TRIM', 'reachable only')
    f.edge('TRIM', 'MIN', 'Myhill-Nerode')
    return f.to_svg('Regex to minimal DFA conversion pipeline')


def build_pda_architecture():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('IN', 'Input Tape\n(read-only, L→R)\na₁ a₂ … aₙ ⊣')
    f.node('FC', 'Finite Control\nδ(q, a, X) =\n{(p, γ)}', highlight=True)
    f.node('ST', 'LIFO Stack\n(unbounded)\ntop X, Z₀')
    f.node('ACC', 'Accept by\nFinal State q ∈ F\nor Empty Stack')
    f.edge('IN', 'FC', 'read a (or ε)')
    f.edge('FC', 'ST', 'pop X / push γ')
    f.edge('ST', 'FC', 'top symbol X')
    f.edge('FC', 'ACC', 'end of input')
    return f.to_svg('Pushdown automaton architecture')


def build_tm_architecture():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('TAPE', '2-Way Infinite Tape\n… ␣ a₁ a₂ … aₙ ␣ …\n(read & write)')
    f.node('FC', 'Finite Control\nδ(q, X) =\n(p, Y, L/R)', highlight=True)
    f.node('ACC', 'Accept\n(q ∈ F)')
    f.node('REJ', 'Reject\n(q ∉ F / stuck)')
    f.node('LOOP', 'Loop Forever\n(non-halting)')
    f.edge('TAPE', 'FC', 'read X')
    f.edge('FC', 'TAPE', 'write Y, move L/R')
    f.edge('FC', 'ACC', 'halt & accept')
    f.edge('FC', 'REJ', 'halt & reject')
    f.edge('FC', 'LOOP', 'only in RE')
    return f.to_svg('Turing machine architecture and halting outcomes')


def build_reduction_flow():
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.node('Q', 'Question on L\n(about TM M / L(M))', highlight=True)
    f.node('R1', 'Semantic property\nof L(M) only?')
    f.node('RICE', 'Rice’s Theorem:\nNon-trivial ⇒\nUNDECIDABLE')
    f.node('SYNT', 'Syntactic property\nof M (e.g., #states)?\nOften DECIDABLE')
    f.node('RED', 'Construct reduction\nHALT ≤m L\n(w ∈ HALT ⇔ f(w) ∈ L)')
    f.node('DEC', 'If L were decidable,\nHALT would be decidable\n⇒ Contradiction!')
    f.edge('Q', 'R1')
    f.edge('R1', 'RICE', 'Yes')
    f.edge('R1', 'SYNT', 'No')
    f.edge('RICE', 'RED', 'verify via')
    f.edge('RED', 'DEC')
    return f.to_svg('Decision tree for Rice theorem and many-one reductions')


def main():
    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    figs = {
        'conceptMap': build_concept_map(),
        'chomskyHierarchy': build_chomsky_hierarchy(),
        'dfaEvenOnes': build_dfa_even_ones(),
        'nfaToDfaPipeline': build_nfa_to_dfa_pipeline(),
        'pdaArchitecture': build_pda_architecture(),
        'tmArchitecture': build_tm_architecture(),
        'reductionFlow': build_reduction_flow(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_cs_toc_figs.py — do not edit by hand.']
    for name, svg in figs.items():
        lines.append(f'export const {name} = {json.dumps(svg)}')
    with open(OUT_JS, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines) + '\n')
    print(f'Wrote {OUT_JS} with {len(figs)} SVGs')


if __name__ == '__main__':
    main()
