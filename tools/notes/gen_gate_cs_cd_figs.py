#!/opt/anaconda3/bin/python3
"""Generate zoom-proof Graphviz SVG diagrams for GATE CS Compiler Design."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec


def make_concept_map():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.34')
    f.node('SRC', 'Source\nCode', shape='note')
    f.node('LEX', '1. Lexical\nAnalyzer\n(Tokens)', highlight=True)
    f.node('SYN', '2. Syntax\nAnalyzer\n(Parse Tree)', highlight=True)
    f.node('SEM', '3. Semantic\n& SDT\n(Annotated AST)')
    f.node('ICG', '4. Intermediate\nCode Gen\n(3AC / DAG)')
    f.node('OPT', '5. Code\nOptimizer\n(CFG / Data-Flow)', highlight=True)
    f.node('TGT', '6. Target\nCode Gen\n(Assembly)')
    f.node('SYM', 'Symbol Table\n& Error Handler', fillcolor='#F3F1FC', color='#4B47B0', style='rounded,filled,dashed')

    f.edge('SRC', 'LEX')
    f.edge('LEX', 'SYN', 'tokens')
    f.edge('SYN', 'SEM', 'AST')
    f.edge('SEM', 'ICG')
    f.edge('ICG', 'OPT', 'IR')
    f.edge('OPT', 'TGT', 'opt IR')
    f.edge('SYM', 'LEX', style='dotted', arrowhead='none')
    f.edge('SYM', 'SYN', style='dotted', arrowhead='none')
    f.edge('SYM', 'SEM', style='dotted', arrowhead='none')
    f.edge('SYM', 'OPT', style='dotted', arrowhead='none')
    return f.to_svg('Compiler phases pipeline from source code to target assembly')


def make_lexer_pipeline():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.g.attr(nodesep='0.26', ranksep='0.38')
    f.node('RE', 'Token\nRegexes')
    f.node('NFA', 'ε-NFA\n(Thompson)')
    f.node('DFA', 'DFA\n(Subset Constr.)')
    f.node('MIN', 'Min-DFA\n(Hopcroft)', highlight=True)
    f.node('SCAN', 'Scanner\nMaximal Munch\n+ Rule Priority', highlight=True)
    f.edge('RE', 'NFA', 'combine')
    f.edge('NFA', 'DFA', 'O(2ⁿ) worst')
    f.edge('DFA', 'MIN', 'merge states')
    f.edge('MIN', 'SCAN', 'token stream')
    return f.to_svg('Lexical analysis pipeline from regex to minimized DFA scanner')


def make_parser_hierarchy():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.g.attr(nodesep='0.32', ranksep='0.34')
    f.node('CFG', 'All Context-Free Grammars (CFGs)', fillcolor='#F3F1FC')
    f.node('UNAMB', 'Unambiguous CFGs')
    f.node('CLR', 'CLR(1) / LR(1)', highlight=True)
    f.node('LALR', 'LALR(1)')
    f.node('SLR', 'SLR(1)')
    f.node('LR0', 'LR(0)')
    f.node('LL1', 'LL(1)\n(Top-Down)', fillcolor='#E2F1EA', color='#1F7A5A', fontcolor='#14543E')

    f.edge('CFG', 'UNAMB', 'no multiple\nparse trees')
    f.edge('UNAMB', 'CLR', 'strict subset')
    f.edge('CLR', 'LALR', 'merge cores\n(same states as SLR)')
    f.edge('LALR', 'SLR', 'FOLLOW(A)\nvs lookahead')
    f.edge('SLR', 'LR0', 'reduce only\non complete item')
    f.edge('LALR', 'LL1', 'LL(1) ⊂ LR(1)\nLL(1) ⊄ SLR(1)', style='dashed', dir='both')
    return f.to_svg('Inclusion hierarchy of CFG parsers from LR(0) to CLR(1) and LL(1)')


def make_lr0_automaton():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.g.attr(nodesep='0.26', ranksep='0.36')
    f.node('I0', "I0:\nS' → •S\nS → •CC\nC → •cC | •d", shape='box', highlight=True)
    f.node('I1', "I1:\nS' → S•", shape='box')
    f.node('I2', "I2:\nS → C•C\nC → •cC | •d", shape='box')
    f.node('I3', "I3:\nC → c•C\nC → •cC | •d", shape='box')
    f.node('I4', "I4:\nC → d•\n(reduce)", shape='box', fillcolor='#FBEBDB', color='#B4570F', fontcolor='#7C3A07')
    f.node('I5', "I5:\nS → CC•\n(reduce)", shape='box', fillcolor='#FBEBDB', color='#B4570F', fontcolor='#7C3A07')
    f.node('I6', "I6:\nC → cC•\n(reduce)", shape='box', fillcolor='#FBEBDB', color='#B4570F', fontcolor='#7C3A07')

    f.edge('I0', 'I1', 'S')
    f.edge('I0', 'I2', 'C')
    f.edge('I0', 'I3', 'c')
    f.edge('I0', 'I4', 'd')
    f.edge('I2', 'I5', 'C')
    f.edge('I2', 'I3', 'c')
    f.edge('I2', 'I4', 'd')
    f.edge('I3', 'I6', 'C')
    f.edge('I3', 'I3', 'c')
    f.edge('I3', 'I4', 'd')
    return f.to_svg('Canonical LR(0) item set automaton for S -> CC, C -> cC | d')


def make_sdt_eval_tree():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.g.attr(nodesep='0.34', ranksep='0.36')
    f.node('D', 'D\n(Decl)', highlight=True)
    f.node('T', 'T\nT.type = int')
    f.node('L1', 'L₁\nL₁.in = int')
    f.node('ID1', 'id₁\n(addType)')
    f.node('COMMA', ',')
    f.node('L2', 'L₂\nL₂.in = int')
    f.node('ID2', 'id₂\n(addType)')

    f.edge('D', 'T')
    f.edge('D', 'L1')
    f.edge('T', 'L1', 'inherited\nL₁.in = T.type', style='dashed', color='#B4570F', fontcolor='#7C3A07')
    f.edge('L1', 'ID1')
    f.edge('L1', 'COMMA')
    f.edge('L1', 'L2')
    f.edge('L2', 'ID2')
    return f.to_svg('Annotated parse tree showing inherited attribute propagation for type declarations')


def make_cfg_dataflow():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.g.attr(nodesep='0.32', ranksep='0.36')
    f.node('B1', 'B1 (Entry / Leader)\ni = 1; j = 1', shape='box', highlight=True)
    f.node('B2', 'B2 (Leader: target)\nt1 = 10 * i', shape='box')
    f.node('B3', 'B3 (Leader: target)\na[t1 + j] = 0\nj = j + 1\nif j ≤ 10 goto B3', shape='box')
    f.node('B4', 'B4 (Leader: fall-through)\ni = i + 1\nif i ≤ 10 goto B2', shape='box')
    f.node('EXIT', 'EXIT\n(Live OUT = ∅)', shape='oval', fillcolor='#F3F1FC')

    f.edge('B1', 'B2')
    f.edge('B2', 'B3')
    f.edge('B3', 'B3', 'j ≤ 10\n(inner loop)', color='#B4570F', fontcolor='#7C3A07')
    f.edge('B3', 'B4', 'j > 10')
    f.edge('B4', 'B2', 'i ≤ 10\n(outer loop)', color='#1F7A5A', fontcolor='#14543E')
    f.edge('B4', 'EXIT', 'i > 10')
    return f.to_svg('Control flow graph with basic block leaders and nested loop edges')


def make_runtime_memory():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.g.attr(nodesep='0.2', ranksep='0.18')
    f.node('STACK', 'Stack (High Address)\nActivation Records, locals, return addr\n↓ grows downward', shape='box', highlight=True, width='3.2')
    f.node('FREE', 'Free / Unallocated Space', shape='box', style='dashed,filled', fillcolor='#FAFAFC', width='3.2')
    f.node('HEAP', 'Heap\nmalloc / calloc / new\n↑ grows upward', shape='box', fillcolor='#E2F1EA', color='#1F7A5A', fontcolor='#14543E', width='3.2')
    f.node('BSS', 'BSS Segment\nUninitialized global & static vars', shape='box', width='3.2')
    f.node('DATA', 'Data Segment\nInitialized global & static vars', shape='box', width='3.2')
    f.node('TEXT', 'Text / Code Segment (Low Address)\nRead-only machine instructions', shape='box', fillcolor='#F3F1FC', width='3.2')

    f.edge('STACK', 'FREE', style='invis')
    f.edge('FREE', 'HEAP', style='invis')
    f.edge('HEAP', 'BSS', style='invis')
    f.edge('BSS', 'DATA', style='invis')
    f.edge('DATA', 'TEXT', style='invis')
    return f.to_svg('C runtime memory layout from stack at high address to text segment at low address')


def main():
    figs = {
        'conceptMap': make_concept_map(),
        'lexerPipeline': make_lexer_pipeline(),
        'parserHierarchy': make_parser_hierarchy(),
        'lr0Automaton': make_lr0_automaton(),
        'sdtEvalTree': make_sdt_eval_tree(),
        'cfgDataFlow': make_cfg_dataflow(),
        'runtimeMemory': make_runtime_memory(),
    }
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'cs-compiler-design.mjs')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('// Auto-generated by tools/notes/gen_gate_cs_cd_figs.py — do not edit manually.\n')
        for name, svg in figs.items():
            escaped = svg.replace('`', '\\`')
            fp.write(f'export const {name} = `{escaped}`\n\n')
    print(f'Wrote {out_path} with {len(figs)} SVGs')


if __name__ == '__main__':
    main()
