#!/opt/anaconda3/bin/python3
"""Generate zoom-proof Graphviz/SVG diagrams for GATE CS Databases (cs/databases)."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec


def prefix_ids(svg: str, pfx: str) -> str:
    """Prefix SVG element IDs and references to guarantee uniqueness when inlined."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for i in sorted(ids, key=len, reverse=True):
        svg = svg.replace(f'id="{i}"', f'id="{pfx}_{i}"')
        svg = svg.replace(f'url(#{i})', f'url(#{pfx}_{i})')
        svg = svg.replace(f'href="#{i}"', f'href="#{pfx}_{i}"')
    return svg


def make_concept_map():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('ER', 'ER & Relational Model\n(13 PYQs)', highlight=True)
    f.node('RA', 'Relational Algebra\n& Calculus (20 PYQs)')
    f.node('SQL', 'SQL Queries\n& NULLs (22 PYQs)')
    f.node('NORM', 'Normalization & FDs\n(13 PYQs)')
    f.node('IDX', 'Indexing, B+ Trees\n& Hashing (10 PYQs)')
    f.node('TX', 'Transactions & CC\n(30 PYQs)', highlight=True)
    f.edge('ER', 'RA', 'schema')
    f.edge('ER', 'NORM', 'refine FDs')
    f.edge('RA', 'SQL', 'declarative')
    f.edge('NORM', 'SQL', 'clean tables')
    f.edge('SQL', 'IDX', 'speedup')
    f.edge('SQL', 'TX', 'concurrent')
    f.edge('IDX', 'TX', 'locking')
    return prefix_ids(f.to_svg('GATE CS Databases concept map'), 'dbms_map')


def make_er_to_rel():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('S', 'Strong Entity\n(PK = key attr)', highlight=True)
    f.node('W', 'Weak Entity\n(PK = owner PK + disc.)')
    f.node('ONE1', '1:1 Relation\n(FK in total-part. side)')
    f.node('ONEN', '1:N Relation\n(FK on N-side)')
    f.node('MN', 'M:N Relation\n(New table: PK₁ + PK₂)')
    f.node('MV', 'Multivalued Attr.\n(New table: PK + attr)')
    f.node('OUT', 'Relational\nSchema', highlight=True)
    for k, lbl in [('S', '1 table'), ('W', 'cascade'), ('ONE1', 'merge/FK'),
                   ('ONEN', 'no extra tbl'), ('MN', 'extra tbl'), ('MV', 'extra tbl')]:
        f.edge(k, 'OUT', lbl)
    return prefix_ids(f.to_svg('ER to Relational mapping rules'), 'dbms_er')


def make_sql_eval():
    f = FlowSpec(theme='indigo', rankdir='LR')
    steps = [
        ('F', '1. FROM /\nJOIN', True),
        ('W', '2. WHERE\n(rows)', False),
        ('G', '3. GROUP BY\n(buckets)', False),
        ('H', '4. HAVING\n(groups)', False),
        ('S', '5. SELECT\n(cols/agg)', True),
        ('D', '6. DISTINCT\n(dedup)', False),
        ('O', '7. ORDER BY\n(sort)', False),
        ('L', '8. LIMIT /\nOFFSET', False),
    ]
    for nid, lbl, hi in steps:
        f.node(nid, lbl, highlight=hi)
    for i in range(len(steps) - 1):
        f.edge(steps[i][0], steps[i + 1][0])
    return prefix_ids(f.to_svg('SQL logical query evaluation order'), 'dbms_sql')


def make_norm_hierarchy():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.node('U', 'UNF · Nested / Repeating Groups')
    f.node('N1', '1NF · Atomic Values Only (No multivalued attrs)')
    f.node('N2', '2NF · No Partial Dependency (non-prime ← proper subset of CK)')
    f.node('N3', '3NF · No Transitive Dep. (X→A: X is SK or A is prime)\nAlways Lossless + Dep.-Preserving', highlight=True)
    f.node('BC', 'BCNF · For every non-trivial X→A, X is Superkey\nLossless · May NOT preserve deps.', highlight=True)
    f.node('N4', '4NF · No Non-Trivial Multivalued Dep. (X ↠ Y)')
    f.edge('U', 'N1', 'flatten')
    f.edge('N1', 'N2', 'remove partial FD')
    f.edge('N2', 'N3', 'remove transitive FD')
    f.edge('N3', 'BC', 'strict SK rule')
    f.edge('BC', 'N4', 'remove MVD')
    return prefix_ids(f.to_svg('Normalization hierarchy 1NF to 4NF'), 'dbms_norm')


def make_btree_flow():
    f = FlowSpec(theme='indigo', rankdir='TB')
    f.node('R', 'Root Node (Internal)\nmax p block ptrs · p−1 keys', highlight=True)
    f.node('I1', 'Internal Node 1\n[K₁ < K₂] · routing only')
    f.node('I2', 'Internal Node 2\n[K₃ < K₄] · routing only')
    f.node('L1', 'Leaf 1\nData/Record ptrs\nmax pL−1 keys')
    f.node('L2', 'Leaf 2\nData/Record ptrs\nmax pL−1 keys')
    f.node('L3', 'Leaf 3\nData/Record ptrs\nmax pL−1 keys')
    f.edge('R', 'I1', '< Kₘ')
    f.edge('R', 'I2', '≥ Kₘ')
    f.edge('I1', 'L1', '< K₁')
    f.edge('I1', 'L2', '≥ K₁')
    f.edge('I2', 'L3', '≥ K₃')
    f.edge('L1', 'L2', 'next', constraint='false')
    f.edge('L2', 'L3', 'next', constraint='false')
    return prefix_ids(f.to_svg('B+ tree node structure and leaf chain'), 'dbms_btree')


def make_tx_state():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('A', 'Active\n(R/W ops)', highlight=True)
    f.node('PC', 'Partially\nCommitted')
    f.node('CM', 'Committed\n(Durable)', highlight=True)
    f.node('FL', 'Failed\n(Error/Abort)')
    f.node('AB', 'Aborted\n(Rolled back)')
    f.node('TM', 'Terminated')
    f.edge('A', 'PC', 'last op')
    f.edge('PC', 'CM', 'flushed to disk')
    f.edge('A', 'FL', 'failure')
    f.edge('PC', 'FL', 'crash/error')
    f.edge('FL', 'AB', 'undo')
    f.edge('CM', 'TM')
    f.edge('AB', 'TM')
    return prefix_ids(f.to_svg('Transaction state transition diagram'), 'dbms_txstate')


def make_schedule_classes():
    f = FlowSpec(theme='indigo', rankdir='LR')
    f.node('ALL', 'All Schedules')
    f.node('REC', 'Recoverable\n(commit after reader)')
    f.node('ACA', 'Cascadeless (ACA)\n(read only committed)')
    f.node('STR', 'Strict\n(no R/W on uncommitted)', highlight=True)
    f.node('VS', 'View Serializable\n(same RF, final W)')
    f.node('CS', 'Conflict Serializable\n(acyclic precedence graph)', highlight=True)
    f.node('TPL', 'Strict 2PL\n(hold X-locks till commit)')
    f.edge('ALL', 'REC', '⊃')
    f.edge('REC', 'ACA', '⊃')
    f.edge('ACA', 'STR', '⊃')
    f.edge('ALL', 'VS', '⊃')
    f.edge('VS', 'CS', '⊃')
    f.edge('CS', 'TPL', '⊃')
    f.edge('STR', 'TPL', '⊃')
    return prefix_ids(f.to_svg('Schedule recoverability and serializability hierarchy'), 'dbms_sched')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'erToRelMap': make_er_to_rel(),
        'sqlEvalFlow': make_sql_eval(),
        'normHierarchy': make_norm_hierarchy(),
        'btreeFlow': make_btree_flow(),
        'txStateFlow': make_tx_state(),
        'scheduleClasses': make_schedule_classes(),
    }
    out_path = os.path.join(out_dir, 'cs-databases.mjs')
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write('// Auto-generated by tools/notes/gen_gate_cs_dbms_figs.py\n')
        for name, svg in figs.items():
            escaped = svg.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
            fp.write(f'export const {name} = `{escaped}`\n\n')
    print(f'Wrote {out_path} ({len(figs)} diagrams)')


if __name__ == '__main__':
    main()
