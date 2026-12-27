#!/usr/bin/env python3
"""Generate clean, zoom-proof pure SVG figures for GATE ME Machine Design."""
import math
from html import escape
from pathlib import Path

OUT = Path(__file__).parent / "sheets" / "gate_me" / "figs" / "me-me-machine-design.mjs"
OUT.parent.mkdir(parents=True, exist_ok=True)

# Copper theme palette
INK = "#1e242b"
MUTED = "#64748b"
GRID = "#e5e7eb"
ACC = "#b85d2b"     # copper
BLUE = "#2563eb"
GREEN = "#15803d"
AMBER = "#d97706"
BG_SOFT = "#fbf7f2"
PLATE = "#f3efe9"
FONT = "Inter, system-ui, -apple-system, sans-serif"


def svg_wrap(w, h, inner, pid):
    return (
        f'<svg id="{pid}" viewBox="0 0 {w} {h}" width="100%" '
        f'xmlns="http://www.w3.org/2000/svg" '
        f'style="display:block;max-width:{w}px;margin:0 auto;font-family:{FONT};">'
        f'<rect x="0" y="0" width="{w}" height="{h}" fill="#ffffff" rx="6"/>'
        f'{inner}</svg>'
    )


def ln(x1, y1, x2, y2, color=INK, sw=1.5, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{sw}" stroke-linecap="round"{d}/>'


def pl(pts, color=ACC, sw=2.2, dash="", fill="none"):
    p = " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<polyline points="{p}" fill="{fill}" stroke="{color}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"{d}/>'


def rc(x, y, w, h, fill="none", stroke=INK, sw=1.5, rx=0, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{d}/>'


def ci(cx, cy, r, fill=ACC, stroke="none", sw=0):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def tx(x, y, s, size=11, color=INK, anchor="start", weight="400"):
    lines = s.split("\n")
    if len(lines) == 1:
        return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{color}" text-anchor="{anchor}" font-weight="{weight}">{escape(s)}</text>'
    parts = [f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{color}" text-anchor="{anchor}" font-weight="{weight}">']
    for i, l in enumerate(lines):
        dy = "0" if i == 0 else f"{size * 1.25:.1f}"
        parts.append(f'<tspan x="{x:.1f}" dy="{dy}">{escape(l)}</tspan>')
    parts.append("</text>")
    return "".join(parts)


def axes(x0, y0, x1, y1, xlabel, ylabel):
    return (
        ln(x0, y0, x1, y0, MUTED, 1.3)
        + ln(x0, y0, x0, y1, MUTED, 1.3)
        + tx((x0 + x1) / 2, y0 + 28, xlabel, 10.5, INK, "middle", "600")
        + f'<text x="{x0 - 42}" y="{(y0 + y1) / 2}" font-size="10.5" fill="{INK}" text-anchor="middle" font-weight="600" transform="rotate(-90 {x0 - 42} {(y0 + y1) / 2})">{escape(ylabel)}</text>'
    )


def fig_concept_map():
    w, h = 680, 260
    cx, cy = 340, 130
    nodes = [
        (115, 52, "Static Loading", "17 PYQs · Failure theories"),
        (115, 130, "Fatigue Strength", "9 PYQs · S-N & Goodman"),
        (115, 208, "Joints", "18 PYQs · Bolt / Rivet / Weld"),
        (565, 52, "Spur Gears", "9 PYQs · Lewis & Wear"),
        (565, 130, "Bearings", "5 PYQs · L10 & Sommerfeld"),
        (565, 208, "Brakes & Clutches", "4 PYQs · Wear & Pressure"),
    ]
    out = []
    for nx, ny, _, _ in nodes:
        sx = cx - 78 if nx < cx else cx + 78
        ex = nx + 92 if nx < cx else nx - 92
        out.append(ln(sx, cy, ex, ny, ACC, 1.4, "4,3"))
    out.append(rc(cx - 78, cy - 32, 156, 64, fill=ACC, stroke=ACC, sw=1.5, rx=8))
    out.append(tx(cx, cy - 6, "Machine Design", 13.5, "#ffffff", "middle", "700"))
    out.append(tx(cx, cy + 13, "62 PYQs · GATE ME", 10, "#fde6d8", "middle", "500"))
    for nx, ny, title, sub in nodes:
        out.append(rc(nx - 92, ny - 24, 184, 48, fill=BG_SOFT, stroke=ACC, sw=1.3, rx=6))
        out.append(tx(nx, ny - 3, title, 11.5, INK, "middle", "700"))
        out.append(tx(nx, ny + 13, sub, 9.5, MUTED, "middle", "500"))
    return svg_wrap(w, h, "".join(out), "me_md_concept_map")


def fig_failure_envelopes():
    w, h = 460, 310
    cx, cy, s = 205, 158, 92
    out = [
        ln(cx - 155, cy, cx + 155, cy, MUTED, 1.2),
        ln(cx, cy - 135, cx, cy + 135, MUTED, 1.2),
        tx(cx + 150, cy - 8, "σ1 / Sy", 10.5, INK, "end", "600"),
        tx(cx + 8, cy - 124, "σ2 / Sy", 10.5, INK, "start", "600"),
        rc(cx - s, cy - s, 2 * s, 2 * s, fill="none", stroke=AMBER, sw=2.0, dash="6,4"),
        pl([
            (cx + s, cy), (cx + s, cy - s), (cx, cy - s),
            (cx - s, cy), (cx - s, cy + s), (cx, cy + s), (cx + s, cy),
        ], color=BLUE, sw=2.2),
    ]
    pts_v = []
    for k in range(121):
        th = 2 * math.pi * k / 120
        u, v = math.cos(th), math.sin(th)
        x = u * math.sqrt(2) * math.cos(math.pi / 4) - v * math.sqrt(2 / 3) * math.sin(math.pi / 4)
        y = u * math.sqrt(2) * math.sin(math.pi / 4) + v * math.sqrt(2 / 3) * math.cos(math.pi / 4)
        pts_v.append((cx + x * s, cy - y * s))
    out.append(pl(pts_v, color=ACC, sw=2.4))
    out.append(tx(cx + s + 12, cy - s + 8, "Rankine (MSS)", 10, AMBER, "start", "600"))
    out.append(tx(cx + s + 12, cy - s + 24, "Tresca (MSST)", 10, BLUE, "start", "600"))
    out.append(tx(cx + s + 12, cy - s + 40, "von Mises (MDET)", 10, ACC, "start", "600"))
    out.append(tx(cx + s + 4, cy + 14, "+1", 9.5, MUTED))
    out.append(tx(cx - s - 16, cy + 14, "-1", 9.5, MUTED))
    out.append(tx(cx - 18, cy - s + 4, "+1", 9.5, MUTED))
    out.append(tx(cx - 18, cy + s + 4, "-1", 9.5, MUTED))
    return svg_wrap(w, h, "".join(out), "me_md_failure_envelopes")


def fig_sn_curve():
    w, h = 440, 250
    x0, y0, x1, y1 = 64, 204, 412, 28
    out = [axes(x0, y0, x1, y1, "log₁₀ N (cycles)", "Stress amplitude S")]
    for i, lbl in enumerate(["10³", "10⁴", "10⁵", "10⁶", "10⁷"]):
        gx = x0 + 32 + i * 74
        out.append(ln(gx, y0, gx, y0 + 5, MUTED, 1.0))
        out.append(ln(gx, y0, gx, y1, GRID, 0.8))
        out.append(tx(gx, y0 + 16, lbl, 9.5, MUTED, "middle"))
    out.append(pl([(x0, y1 + 22), (x0 + 32, y1 + 28), (x0 + 254, y1 + 112), (x1 - 6, y1 + 112)], ACC, 2.5))
    out.append(pl([(x0 + 32, y1 + 48), (x0 + 254, y1 + 132), (x1 - 6, y1 + 158)], BLUE, 2.0, "6,4"))
    out.append(ci(x0 + 32, y1 + 28, 3.6, ACC))
    out.append(ci(x0 + 254, y1 + 112, 3.6, ACC))
    out.append(tx(x0 + 38, y1 + 20, "0.9 Sut", 10, ACC, "start", "600"))
    out.append(tx(x0 + 254, y1 + 102, "Knee (10⁶)", 10, ACC, "middle", "600"))
    out.append(tx(x1 - 8, y1 + 104, "Se (steel)", 10, ACC, "end", "600"))
    out.append(tx(x1 - 8, y1 + 150, "Non-ferrous (no knee)", 9.5, BLUE, "end"))
    return svg_wrap(w, h, "".join(out), "me_md_sn_curve")


def fig_fatigue_lines():
    w, h = 440, 255
    x0, y0, x1, y1 = 64, 210, 412, 28
    out = [axes(x0, y0, x1, y1, "Mean stress σm", "Stress amplitude σa")]
    se_y = y1 + 56
    sy_y = y1 + 18
    sy_x = x0 + 206
    sut_x = x0 + 312
    out.append(ln(x0, se_y, sy_x, y0, GREEN, 2.4))
    out.append(ln(x0, se_y, sut_x, y0, ACC, 2.4))
    pts_g = [(x0 + (k / 50) * (sut_x - x0), y0 - (y0 - se_y) * (1 - (k / 50) ** 2)) for k in range(51)]
    out.append(pl(pts_g, BLUE, 2.2, "6,4"))
    out.append(ln(x0, sy_y, sy_x, y0, AMBER, 1.8, "3,3"))
    out.append(tx(x0 - 8, se_y + 4, "Se", 10, INK, "end", "600"))
    out.append(tx(x0 - 8, sy_y + 4, "Sy", 10, AMBER, "end", "600"))
    out.append(tx(sy_x, y0 + 15, "Sy", 10, GREEN, "middle", "600"))
    out.append(tx(sut_x, y0 + 15, "Sut", 10, ACC, "middle", "600"))
    out.append(tx(x0 + 82, y0 - 52, "Soderberg\n(most safe)", 9.5, GREEN, "start", "600"))
    out.append(tx(x0 + 195, y0 - 72, "Goodman", 10, ACC, "start", "600"))
    out.append(tx(x0 + 228, y0 - 110, "Gerber", 10, BLUE, "start", "600"))
    out.append(tx(x0 + 115, y1 + 36, "Langer yield", 9.5, AMBER, "start"))
    return svg_wrap(w, h, "".join(out), "me_md_fatigue_lines")


def fig_fillet_weld():
    w, h = 420, 220
    out = [
        rc(36, 148, 348, 36, fill=PLATE, stroke=INK, sw=1.5),
        rc(104, 36, 34, 112, fill=PLATE, stroke=INK, sw=1.5),
        pl([(138, 148), (236, 148), (138, 50), (138, 148)], color=ACC, sw=2.4, fill="#f7e5d9"),
        tx(162, 128, "Weld", 10.5, ACC, "start", "600"),
        ln(138, 148, 187, 99, BLUE, 2.2, "5,3"),
        tx(192, 92, "t = 0.707 h", 10.5, BLUE, "start", "600"),
        tx(187, 166, "Leg h", 10, INK, "middle"),
        tx(94, 100, "Leg h", 10, INK, "end"),
        rc(258, 52, 138, 68, fill=BG_SOFT, stroke=ACC, sw=1.2, rx=4),
        tx(268, 72, "Throat area:", 9.5, MUTED),
        tx(268, 90, "A = 0.707 h · l", 11, INK, "start", "700"),
        tx(268, 108, "τ = P / (0.707 h · l)", 10, ACC, "start", "600"),
    ]
    return svg_wrap(w, h, "".join(out), "me_md_fillet_weld")


def fig_clutch_compare():
    w, h = 440, 230
    x0, y0, x1, y1 = 64, 184, 412, 28
    ri_x, ro_x, py_u = x0 + 55, x0 + 245, y1 + 76
    out = [
        axes(x0, y0, x1, y1, "Radius r (ri → ro)", "Contact pressure p(r)"),
        ln(ri_x, py_u, ro_x, py_u, ACC, 2.5),
    ]
    pts_w = [(ri_x + (k / 40) * (ro_x - ri_x), y0 - 130 / (1.0 + 1.8 * (k / 40))) for k in range(41)]
    out.append(pl(pts_w, BLUE, 2.5))
    out.append(ln(ri_x, y0, ri_x, y1 + 24, MUTED, 1.0, "4,3"))
    out.append(ln(ro_x, y0, ro_x, py_u, MUTED, 1.0, "4,3"))
    out.append(tx(ri_x, y0 + 15, "ri", 10, INK, "middle"))
    out.append(tx(ro_x, y0 + 15, "ro", 10, INK, "middle"))
    out.append(tx(ro_x + 10, py_u + 2, "Uniform pressure\n(new clutch)", 9.5, ACC, "start", "600"))
    out.append(tx(ri_x + 42, y1 + 36, "Uniform wear\np·r = const (old)", 9.5, BLUE, "start", "600"))
    return svg_wrap(w, h, "".join(out), "me_md_clutch_compare")


def fig_bearing_life():
    w, h = 440, 225
    x0, y0, x1, y1 = 64, 180, 412, 28
    out = [axes(x0, y0, x1, y1, "Load ratio C / P", "Life L₁₀ (million rev)")]
    pts_b, pts_r = [], []
    for k in range(41):
        cp = 1.0 + 3.0 * (k / 40)
        gx = x0 + 18 + (k / 40) * (x1 - x0 - 36)
        pts_b.append((gx, y0 - 134 * (min(cp ** 3, 64) / 100)))
        pts_r.append((gx, y0 - 134 * (min(cp ** (10 / 3), 100) / 100)))
    out.append(pl(pts_b, ACC, 2.5))
    out.append(pl(pts_r, BLUE, 2.3, "6,4"))
    out.append(tx(x1 - 12, y1 + 22, "Roller (p = 10/3)", 10, BLUE, "end", "600"))
    out.append(tx(x1 - 12, y1 + 74, "Ball (p = 3)", 10, ACC, "end", "600"))
    out.append(tx(x0 + 18, y0 + 15, "1", 9.5, MUTED, "middle"))
    out.append(tx(x1 - 18, y0 + 15, "4", 9.5, MUTED, "middle"))
    return svg_wrap(w, h, "".join(out), "me_md_bearing_life")


def main():
    figs = {
        "conceptMap": fig_concept_map(),
        "failureEnvelopes": fig_failure_envelopes(),
        "snCurve": fig_sn_curve(),
        "fatigueLines": fig_fatigue_lines(),
        "filletWeld": fig_fillet_weld(),
        "clutchCompare": fig_clutch_compare(),
        "bearingLife": fig_bearing_life(),
    }
    lines = ["// Auto-generated by gen_gate_me_md_figs.py — do not edit manually."]
    for name, svg in figs.items():
        esc = svg.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
        lines.append(f"export const {name} = `{esc}`;\n")
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {len(figs)} figures to {OUT}")


if __name__ == "__main__":
    main()
