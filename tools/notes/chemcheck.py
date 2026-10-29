#!/usr/bin/env python3
"""Mass and charge balance of every \\ce{...} equation in a sheet (or any text file).

    python3 tools/notes/chemcheck.py tools/notes/sheets/chem-goc.mjs [-v]

Splits each \\ce{} on its reaction arrow, counts atoms and charge on both sides and prints UNBALANCED ones. An equation with a species it
cannot read (R, Ar-, X, n, polymer brackets ...) or with several arrows is reported as SKIP: check those by hand. Exit code 1 if any UNBALANCED.
Electrons (e-) count as charge. Hydrates (CuSO4.5H2O, CuSO4*5H2O) are expanded. State symbols and precipitate/gas marks are ignored.
"""
import re, sys
from collections import Counter
from fractions import Fraction

ELEMENTS = set("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu D T".split())
ARROW = re.compile(r"(<=>>|<<=>|<-->|<->|<=>|-->|->>|->|<-)(\[[^\]]*\]){0,2}")


class Skip(Exception):
    pass


def find_ce(src):
    """All \\ce{...} bodies (brace-matched), tolerating a doubled backslash."""
    for m in re.finditer(r"\\{1,2}ce\{", src):
        i, d = m.end(), 1
        while i < len(src) and d:
            d += {"{": 1, "}": -1}.get(src[i], 0)
            i += 1
        yield src[m.end(): i - 1]


def parse_group(s, i=0, close=None):
    """Atom counts of s[i:] up to the closing bracket; returns (Counter, next index)."""
    c = Counter()
    while i < len(s):
        ch = s[i]
        if close and ch == close:
            return c, i
        if ch in "([":
            sub, j = parse_group(s, i + 1, ")" if ch == "(" else "]")
            j += 1
            m = re.match(r"\d+", s[j:])
            n = int(m.group()) if m else 1
            j += len(m.group()) if m else 0
            for k, v in sub.items():
                c[k] += v * n
            i = j
        elif ch.isupper():
            m = re.match(r"[A-Z][a-z]?", s[i:])
            el = m.group()
            if el not in ELEMENTS:
                if el[0] in ELEMENTS and len(el) == 2 and not el[1].isupper():
                    el = el[0]  # e.g. 'Hx' cannot occur; keep single letter
                else:
                    raise Skip(el)
            if len(m.group()) == 2 and m.group() not in ELEMENTS:
                el = m.group()[0]
            i += len(el)
            m = re.match(r"\d+", s[i:])
            n = int(m.group()) if m else 1
            i += len(m.group()) if m else 0
            c[el] += n
        elif ch in " {}":
            i += 1
        elif ch == "." or ch == "*":
            m = re.match(r"[.*](\d*)(.*)", s[i:])
            n = int(m.group(1)) if m.group(1) else 1
            sub, _ = parse_group(m.group(2))
            for k, v in sub.items():
                c[k] += v * n
            return c, len(s)
        else:
            raise Skip(ch)
    return c, i


def species(tok):
    """(coefficient, Counter of atoms, charge) of one species token."""
    t = tok.strip()
    t = re.sub(r"\s+[v^]$", "", t)
    t = re.sub(r"\((s|l|g|aq)\)", "", t)
    m = re.match(r"(\d+/\d+|\d*\.\d+|\d+)\s*", t)
    coef = Fraction(1)
    if m and m.group(1):
        coef = Fraction(m.group(1))
        t = t[m.end():]
    if t in ("e-", "e^-", "e^{-}"):
        return coef, Counter(), -1
    t = re.sub(r"^\^\{?\d+\}?", "", t)  # isotope prefix ^{14}C
    chg = 0
    m = re.search(r"(?:\^\{?(\d*)([+-])\}?|([+-]))$", t)
    if m:
        sign = m.group(2) or m.group(3)
        n = int(m.group(1)) if m.group(1) else 1
        chg = n if sign == "+" else -n
        t = t[: m.start()]
    t = t.replace("\\cdot", ".").replace("\\bullet", "")
    t = re.sub(r"[=#~]|-(?=[A-Z(\[])", "", t)  # drawn bonds: CH2=CH2, CH3-CH2-OH
    if re.search(r"[^A-Za-z0-9()\[\].*{}\s]", t) or not t:
        raise Skip(t)
    atoms, _ = parse_group(t)
    return coef, atoms, chg


def side(s):
    tot, chg = Counter(), Fraction(0)
    for tok in re.split(r"\s\+\s", s.strip()):
        if not tok.strip():
            raise Skip("empty")
        c, a, q = species(tok)
        for k, v in a.items():
            tot[k] += c * v
        chg += c * q
    return tot, chg


def check(body):
    b = body.replace("\\,", " ").strip()
    parts = ARROW.split(b)
    # ARROW.split returns text, arrow, cond, text ...: keep texts and arrows only
    texts, arrows = [parts[0]], []
    for i in range(1, len(parts), 3):
        arrows.append(parts[i])
        texts.append(parts[i + 2])
    if not arrows:
        side(b)  # syntax check only
        return "plain", None
    if len(arrows) > 1:
        raise Skip("several arrows")
    (la, lc), (ra, rc) = side(texts[0]), side(texts[1])
    diff = {k: ra.get(k, 0) - la.get(k, 0) for k in set(la) | set(ra) if la.get(k, 0) != ra.get(k, 0)}
    return ("ok" if not diff and lc == rc else "bad"), (diff, rc - lc)


def main():
    verbose = "-v" in sys.argv
    files = [a for a in sys.argv[1:] if not a.startswith("-")]
    bad = ok = skip = plain = 0
    for f in files:
        for body in find_ce(open(f, encoding="utf8").read()):
            try:
                st, info = check(body)
            except Skip as e:
                skip += 1
                if verbose:
                    print(f"SKIP ({e}): {body}")
                continue
            except Exception as e:  # unparseable: report, never hide
                skip += 1
                print(f"SKIP (error {e!r}): {body}")
                continue
            if st == "bad":
                bad += 1
                print(f"UNBALANCED  atoms{dict((k, str(v)) for k, v in info[0].items())} charge{info[1]}: {body}")
            elif st == "ok":
                ok += 1
            else:
                plain += 1
    print(f"chemcheck: {ok} balanced, {bad} UNBALANCED, {skip} skipped, {plain} plain formulas")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
