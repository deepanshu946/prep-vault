#!/usr/bin/env python3
"""Questions whose image PaddleOCR could not read (no options found): transcribed from the image by Claude, in the reader's own format ("Q.n stem / Ans 1. .. 2. .."), math as $..$.
Written to tools/cat_layer/<paper>.manual.json; `ingestion/review.py prep` shows them in the review (flagged "check it against the image"). Run: python3 tools/cat_manual_build.py"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "cat_layer"


def q(stem, *opts):
    return stem + "\nAns " + "\n".join(f"{i}. {o}" for i, o in enumerate(opts, 1))


MANUAL = {
    "20211128s1": {
        "q57": q(r"Q.13 $f(x) = \frac{x^{2}+2x-15}{x^{2}-7x-18}$ is negative if and only if",
                 r"$x < -5$ or $-2 < x < 3$", r"$-5 < x < -2$ or $3 < x < 9$", r"$x < -5$ or $3 < x < 9$", r"$-2 < x < 3$ or $x > 9$"),
    },
    "20221127s1": {
        "q47": q(r"Q.3 The average of three integers is 13. When a natural number $n$ is included, the average of these four integers remains an odd integer. The minimum possible value of $n$ is",
                 "5", "1", "3", "4"),
        "q57": q(r"Q.13 Let $a, b, c$ be non-zero real numbers such that $b^{2} < 4ac$, and $f(x) = ax^{2} + bx + c$. If the set $S$ consists of all integers $m$ such that $f(m) < 0$, then the set $S$ must necessarily be",
                 "either the empty set or the set of all integers", "the set of all integers", "the set of all positive integers", "the empty set"),
        "q58": q(r"Q.14 Let $a$ and $b$ be natural numbers. If $a^{2} + ab + a = 14$ and $b^{2} + ab + b = 28$, then $(2a + b)$ equals", "8", "9", "7", "10"),
    },
    "20241124s1": {
        "q60": q(r"Q.14 If $(a + b\sqrt{n})$ is the positive square root of $(29 - 12\sqrt{5})$, where $a$ and $b$ are integers, and $n$ is a natural number, then the maximum possible value of $(a + b + n)$ is",
                 "18", "4", "6", "22"),
    },
    "20241124s2": {
        "q59": q(r"Q.13 When $3^{333}$ is divided by 11, the remainder is", "5", "6", "1", "10"),
        "q61": q(r"Q.15 All the values of $x$ satisfying the inequality $\frac{1}{x+5} \leq \frac{1}{2x-3}$ are",
                 r"$-5 < x < \frac{3}{2}$ or $\frac{3}{2} < x \leq 8$", r"$x < -5$ or $x > \frac{3}{2}$", r"$x < -5$ or $\frac{3}{2} < x \leq 8$", r"$-5 < x < \frac{3}{2}$ or $x > \frac{3}{2}$"),
        "q68": q(r"Q.22 If $x$ and $y$ satisfy the equations $|x| + x + y = 15$ and $x + |y| - y = 20$, then $(x - y)$ equals", "15", "10", "20", "5"),
    },
    "20241124s3": {
        "q49": q(r"Q.3 Consider the sequence $t_1 = 1$, $t_2 = -1$ and $t_n = \left(\frac{n-3}{n-1}\right) t_{n-2}$ for $n \geq 3$. Then, the value of the sum $\frac{1}{t_2} + \frac{1}{t_4} + \frac{1}{t_6} + \cdots + \frac{1}{t_{2022}} + \frac{1}{t_{2024}}$, is",
                 "$-1024144$", "$-1026169$", "$-1022121$", "$-1023132$"),
        "q54": q(r"Q.8 The sum of all distinct real values of $x$ that satisfy the equation $10^{x} + \frac{4}{10^{x}} = \frac{81}{2}$, is",
                 r"$4\log_{10} 2$", r"$2\log_{10} 2$", r"$3\log_{10} 2$", r"$\log_{10} 2$"),
        "q57": q(r"Q.11 For any non-zero real number $x$, let $f(x) + 2f\left(\frac{1}{x}\right) = 3x$. Then, the sum of all possible values of $x$ for which $f(x) = 3$, is", "$-3$", "$3$", "$-2$", "$2$"),
        "q58": q("Q.12 Sam can complete a job in 20 days when working alone. Mohit is twice as fast as Sam and thrice as fast as Ayna in the same job. They undertake a job with an arrangement where Sam and Mohit work together on the first day, "
                 "Sam and Ayna on the second day, Mohit and Ayna on the third day, and this three-day pattern is repeated till the work gets completed. Then, the fraction of total work done by Sam is",
                 r"$\frac{1}{5}$", r"$\frac{3}{10}$", r"$\frac{3}{20}$", r"$\frac{1}{20}$"),
        "q60": q(r"Q.14 A regular octagon ABCDEFGH has sides of length 6 cm each. Then the area, in sq. cm, of the square ACEG is",
                 r"$36(1 + \sqrt{2})$", r"$72(2 + \sqrt{2})$", r"$72(1 + \sqrt{2})$", r"$36(2 + \sqrt{2})$"),
    },
}

if __name__ == "__main__":
    for slug, d in MANUAL.items():
        (OUT / f"{slug}.manual.json").write_text(json.dumps(d, indent=1, ensure_ascii=False))
        print(slug, sorted(d))
