"""Generate zoom-proof SVG diagrams for GATE ME Strength of Materials cheatsheet."""
from pathlib import Path

OUT = Path(__file__).parent / "sheets" / "gate_me" / "figs" / "me-me-strength-of-materials.mjs"

# Copper-compatible crisp palette
INK = "#1E293B"
MUTED = "#64748B"
GRID = "#E2E8F0"
ACCENT = "#B45309"      # copper / amber-700
ACCENT_SOFT = "#FEF3C7"
TEAL = "#0F766E"
TEAL_SOFT = "#CCFBF1"
BLUE = "#1D4ED8"
BLUE_SOFT = "#DBEAFE"
ROSE = "#BE123C"
ROSE_SOFT = "#FFE4E6"
BG = "#FFFFFF"


def wrap_svg(svg_id: str, w: int, h: int, body: str) -> str:
    return (
        f'<svg id="{svg_id}" xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;height:auto;display:block;margin:0 auto;">'
        f'<rect width="{w}" height="{h}" rx="8" fill="{BG}"/>'
        f"{body}</svg>"
    )


def concept_map() -> str:
    def node(x, y, w, h, title, sub, fill, stroke):
        return (
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
            f'<text x="{x+w/2}" y="{y+18}" text-anchor="middle" font-size="11" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">{title}</text>'
            f'<text x="{x+w/2}" y="{y+32}" text-anchor="middle" font-size="9" fill="{MUTED}" font-family="system-ui,sans-serif">{sub}</text>'
        )

    def arrow(x1, y1, x2, y2):
        return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{MUTED}" stroke-width="1.3" marker-end="url(#me_som_cm_arr)"/>'

    defs = (
        '<defs><marker id="me_som_cm_arr" viewBox="0 0 10 10" refX="8" refY="5" '
        'markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
        f'<path d="M0,1 L9,5 L0,9 z" fill="{MUTED}"/></marker></defs>'
    )
    body = defs
    body += node(16, 18, 152, 42, "Simple Stress & Strain", "σ, ε, E, G, K, ν, Thermal", ACCENT_SOFT, ACCENT)
    body += node(214, 18, 152, 42, "Complex Stress & Mohr", "σ₁, σ₂, τ_max, Yield Criteria", TEAL_SOFT, TEAL)
    body += node(412, 18, 152, 42, "Strain Energy Method", "U, Castigliano, Impact", BLUE_SOFT, BLUE)

    body += node(16, 92, 152, 42, "SFD & BMD", "Load–Shear–Moment eqs.", ACCENT_SOFT, ACCENT)
    body += node(214, 92, 152, 42, "Bending & Shear Stress", "M/I = σ/y, τ = VQ/Ib", TEAL_SOFT, TEAL)
    body += node(412, 92, 152, 42, "Deflection of Beams", "EI y'' = M, Macaulay", BLUE_SOFT, BLUE)

    body += node(16, 166, 152, 42, "Area Moment of Inertia", "Ixx, Iyy, Parallel Axis", ROSE_SOFT, ROSE)
    body += node(214, 166, 152, 42, "Thin Cylinders & Springs", "σh = pd/2t, δ = 8WD³n/Gd⁴", ACCENT_SOFT, ACCENT)
    body += node(412, 166, 152, 42, "Columns & Struts", "Pcr = π²EI / Le², Rankine", ROSE_SOFT, ROSE)

    body += arrow(168, 39, 212, 39)
    body += arrow(366, 39, 410, 39)
    body += arrow(92, 60, 92, 90)
    body += arrow(168, 113, 212, 113)
    body += arrow(366, 113, 410, 113)
    body += arrow(290, 60, 290, 90)
    body += arrow(168, 187, 212, 187)
    body += arrow(366, 187, 410, 187)
    body += arrow(168, 180, 214, 125)
    body += arrow(488, 134, 488, 164)
    return wrap_svg("me_som_concept_map", 580, 224, body)


def stress_strain_fig() -> str:
    body = ""
    # Axes
    body += f'<line x1="56" y1="186" x2="364" y2="186" stroke="{INK}" stroke-width="1.5"/>'
    body += f'<line x1="56" y1="186" x2="56" y2="20" stroke="{INK}" stroke-width="1.5"/>'
    body += f'<text x="210" y="210" text-anchor="middle" font-size="11" font-weight="600" fill="{INK}" font-family="system-ui,sans-serif">Engineering Strain (ε)</text>'
    body += f'<text x="18" y="105" text-anchor="middle" font-size="11" font-weight="600" fill="{INK}" font-family="system-ui,sans-serif" transform="rotate(-90 18 105)">Stress (σ)</text>'

    # Elastic shaded region
    body += f'<polygon points="56,186 92,98 92,186" fill="{ACCENT_SOFT}" opacity="0.8"/>'
    body += f'<text x="74" y="176" text-anchor="middle" font-size="8.5" fill="{ACCENT}" font-family="system-ui,sans-serif">Elastic</text>'

    # Curve (mild steel)
    d = "M56,186 L92,98 Q98,86 104,88 L112,96 C125,98 140,94 152,96 C185,78 220,44 252,44 C282,44 304,64 328,84"
    body += f'<path d="{d}" fill="none" stroke="{ACCENT}" stroke-width="2.4" stroke-linecap="round"/>'

    # Key points
    pts = [
        (92, 98, "A: Prop. Limit", 6, 18, "start"),
        (104, 88, "B: Upper Yield", 6, -8, "start"),
        (112, 96, "C: Lower Yield", 10, 4, "start"),
        (252, 44, "D: UTS (σu)", 0, -10, "middle"),
        (328, 84, "E: Fracture", -4, 16, "middle"),
    ]
    for px, py, label, dx, dy, anchor in pts:
        body += f'<circle cx="{px}" cy="{py}" r="3.2" fill="{ROSE}" stroke="#fff" stroke-width="1"/>'
        body += f'<text x="{px+dx}" y="{py+dy}" text-anchor="{anchor}" font-size="9" font-weight="600" fill="{INK}" font-family="system-ui,sans-serif">{label}</text>'

    # Slope label E
    body += f'<text x="80" y="124" text-anchor="end" font-size="9.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">Slope = E</text>'
    # Necking bracket
    body += f'<line x1="252" y1="158" x2="328" y2="158" stroke="{MUTED}" stroke-width="1" stroke-dasharray="3,2"/>'
    body += f'<text x="290" y="170" text-anchor="middle" font-size="8.5" fill="{MUTED}" font-family="system-ui,sans-serif">Necking</text>'
    body += f'<text x="195" y="148" text-anchor="middle" font-size="8.5" fill="{MUTED}" font-family="system-ui,sans-serif">Strain Hardening</text>'
    return wrap_svg("me_som_stress_strain", 386, 222, body)


def mohr_circle_fig() -> str:
    cx, cy, r = 198, 110, 68
    body = ""
    # Axes
    body += f'<line x1="56" y1="{cy}" x2="338" y2="{cy}" stroke="{INK}" stroke-width="1.3"/>'
    body += f'<line x1="112" y1="186" x2="112" y2="24" stroke="{INK}" stroke-width="1.3"/>'
    body += f'<text x="334" y="{cy-8}" text-anchor="end" font-size="10.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">+σ</text>'
    body += f'<text x="104" y="32" text-anchor="end" font-size="10.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">+τ</text>'

    # Circle
    body += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{TEAL_SOFT}" fill-opacity="0.35" stroke="{TEAL}" stroke-width="2.2"/>'

    # Diameter line representing (sigma_x, tau_xy) and (sigma_y, -tau_xy)
    ax, ay = cx + 48, cy - 48
    bx, by = cx - 48, cy + 48
    body += f'<line x1="{ax}" y1="{ay}" x2="{bx}" y2="{by}" stroke="{ACCENT}" stroke-width="1.8" stroke-dasharray="4,2"/>'
    body += f'<circle cx="{ax}" cy="{ay}" r="3.5" fill="{ACCENT}"/>'
    body += f'<circle cx="{bx}" cy="{by}" r="3.5" fill="{ACCENT}"/>'
    body += f'<circle cx="{cx}" cy="{cy}" r="3.2" fill="{INK}"/>'

    # Radius vertical line to tau_max
    body += f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy-r}" stroke="{ROSE}" stroke-width="1.4" stroke-dasharray="3,2"/>'
    body += f'<circle cx="{cx}" cy="{cy-r}" r="3" fill="{ROSE}"/>'

    # Labels
    body += f'<text x="{ax+6}" y="{ay-4}" font-size="9" font-weight="600" fill="{ACCENT}" font-family="system-ui,sans-serif">(σ_x, τ_xy)</text>'
    body += f'<text x="{bx-6}" y="{by+12}" text-anchor="end" font-size="9" font-weight="600" fill="{ACCENT}" font-family="system-ui,sans-serif">(σ_y, −τ_xy)</text>'
    body += f'<text x="{cx}" y="{cy-r-7}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{ROSE}" font-family="system-ui,sans-serif">τ_max = R</text>'
    body += f'<text x="{cx+r+6}" y="{cy+13}" font-size="9.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">σ₁</text>'
    body += f'<text x="{cx-r-6}" y="{cy+13}" text-anchor="end" font-size="9.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">σ₂</text>'
    body += f'<text x="{cx+5}" y="{cy+14}" font-size="9" font-weight="600" fill="{INK}" font-family="system-ui,sans-serif">C(σ_avg, 0)</text>'
    body += f'<text x="{cx+26}" y="{cy-20}" font-size="9" font-weight="600" fill="{ACCENT}" font-family="system-ui,sans-serif">2θ_p</text>'
    return wrap_svg("me_som_mohr", 376, 206, body)


def sfd_bmd_fig() -> str:
    x0, xm, x1 = 62, 198, 334
    body = ""
    # Beam
    body += f'<text x="12" y="42" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">Beam</text>'
    body += f'<line x1="{x0}" y1="40" x2="{x1}" y2="40" stroke="{INK}" stroke-width="3.5"/>'
    # Supports
    body += f'<polygon points="{x0},42 {x0-8},54 {x0+8},54" fill="{MUTED}"/>'
    body += f'<polygon points="{x1},42 {x1-8},54 {x1+8},54" fill="{MUTED}"/>'
    # Load P
    body += f'<line x1="{xm}" y1="12" x2="{xm}" y2="37" stroke="{ROSE}" stroke-width="2.2"/>'
    body += f'<polygon points="{xm},39 {xm-4},31 {xm+4},31" fill="{ROSE}"/>'
    body += f'<text x="{xm+8}" y="22" font-size="10" font-weight="700" fill="{ROSE}" font-family="system-ui,sans-serif">P</text>'
    body += f'<text x="{(x0+xm)/2}" y="54" text-anchor="middle" font-size="8.5" fill="{MUTED}" font-family="system-ui,sans-serif">L/2</text>'
    body += f'<text x="{(xm+x1)/2}" y="54" text-anchor="middle" font-size="8.5" fill="{MUTED}" font-family="system-ui,sans-serif">L/2</text>'

    # SFD
    sy = 104
    body += f'<text x="12" y="{sy+4}" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">SFD</text>'
    body += f'<line x1="{x0}" y1="{sy}" x2="{x1}" y2="{sy}" stroke="{MUTED}" stroke-width="1" stroke-dasharray="3,2"/>'
    body += f'<rect x="{x0}" y="{sy-24}" width="{xm-x0}" height="24" fill="{TEAL_SOFT}" stroke="{TEAL}" stroke-width="1.6"/>'
    body += f'<rect x="{xm}" y="{sy}" width="{x1-xm}" height="24" fill="{ROSE_SOFT}" stroke="{ROSE}" stroke-width="1.6"/>'
    body += f'<text x="{(x0+xm)/2}" y="{sy-9}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">+P/2</text>'
    body += f'<text x="{(xm+x1)/2}" y="{sy+15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{ROSE}" font-family="system-ui,sans-serif">−P/2</text>'

    # BMD
    by = 192
    body += f'<text x="12" y="{by-10}" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">BMD</text>'
    body += f'<line x1="{x0}" y1="{by}" x2="{x1}" y2="{by}" stroke="{MUTED}" stroke-width="1" stroke-dasharray="3,2"/>'
    body += f'<polygon points="{x0},{by} {xm},{by-44} {x1},{by}" fill="{ACCENT_SOFT}" stroke="{ACCENT}" stroke-width="1.8"/>'
    body += f'<text x="{xm}" y="{by-49}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{ACCENT}" font-family="system-ui,sans-serif">Mmax = PL/4</text>'
    return wrap_svg("me_som_sfd_bmd", 368, 212, body)


def bending_shear_fig() -> str:
    body = ""
    # Cross-section (left)
    body += f'<rect x="34" y="34" width="66" height="116" fill="{GRID}" stroke="{INK}" stroke-width="1.6"/>'
    body += f'<line x1="22" y1="92" x2="112" y2="92" stroke="{MUTED}" stroke-width="1" stroke-dasharray="3,2"/>'
    body += f'<text x="67" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">Section (b × d)</text>'
    body += f'<text x="20" y="95" text-anchor="end" font-size="8.5" fill="{MUTED}" font-family="system-ui,sans-serif">NA</text>'

    # Bending stress (center)
    cx = 198
    body += f'<line x1="{cx}" y1="34" x2="{cx}" y2="150" stroke="{INK}" stroke-width="1.2"/>'
    body += f'<polygon points="{cx},92 {cx+42},34 {cx},34" fill="{ROSE_SOFT}" stroke="{ROSE}" stroke-width="1.5"/>'
    body += f'<polygon points="{cx},92 {cx-42},150 {cx},150" fill="{BLUE_SOFT}" stroke="{BLUE}" stroke-width="1.5"/>'
    body += f'<text x="{cx+46}" y="42" font-size="8.5" font-weight="700" fill="{ROSE}" font-family="system-ui,sans-serif">+σ_max (T)</text>'
    body += f'<text x="{cx-46}" y="148" text-anchor="end" font-size="8.5" font-weight="700" fill="{BLUE}" font-family="system-ui,sans-serif">−σ_max (C)</text>'
    body += f'<text x="{cx}" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">Bending Stress σ</text>'

    # Shear stress (right)
    sx = 312
    body += f'<line x1="{sx}" y1="34" x2="{sx}" y2="150" stroke="{INK}" stroke-width="1.2"/>'
    body += f'<path d="M{sx},34 Q{sx+92},92 {sx},150 Z" fill="{TEAL_SOFT}" stroke="{TEAL}" stroke-width="1.8"/>'
    body += f'<text x="{sx+52}" y="95" font-size="8.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">τ_max = 1.5 τ_avg</text>'
    body += f'<text x="{sx+20}" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">Shear Stress τ</text>'
    return wrap_svg("me_som_bending_shear", 406, 184, body)


def column_modes_fig() -> str:
    cols = [
        (60, "Pinned–Pinned", "Le = L", "M12,118 Q26,74 12,30"),
        (162, "Fixed–Free", "Le = 2L", "M12,118 Q12,68 32,30"),
        (264, "Fixed–Pinned", "Le = L/√2", "M12,118 Q12,92 22,68 Q28,48 12,30"),
        (366, "Fixed–Fixed", "Le = L/2", "M12,118 Q12,98 22,74 Q12,50 12,30"),
    ]
    body = ""
    for cx, title, le, path in cols:
        # Base reference line
        body += f'<line x1="{cx}" y1="30" x2="{cx}" y2="118" stroke="{GRID}" stroke-width="2" stroke-dasharray="3,2"/>'
        # Buckled curve shifted to cx-12
        body += f'<g transform="translate({cx-12},0)">'
        body += f'<path d="{path}" fill="none" stroke="{ACCENT}" stroke-width="2.4" stroke-linecap="round"/>'
        body += '</g>'
        # Top/bottom end markers
        body += f'<line x1="{cx-16}" y1="118" x2="{cx+16}" y2="118" stroke="{INK}" stroke-width="2.5"/>'
        body += f'<text x="{cx}" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="{INK}" font-family="system-ui,sans-serif">{title}</text>'
        body += f'<text x="{cx}" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="{TEAL}" font-family="system-ui,sans-serif">{le}</text>'
    return wrap_svg("me_som_columns", 430, 168, body)


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    exports = {
        "conceptMap": concept_map(),
        "stressStrainFig": stress_strain_fig(),
        "mohrCircleFig": mohr_circle_fig(),
        "sfdBmdFig": sfd_bmd_fig(),
        "bendingShearFig": bending_shear_fig(),
        "columnModesFig": column_modes_fig(),
    }
    lines = ["// Auto-generated by tools/notes/gen_gate_me_som_figs.py"]
    for name, svg in exports.items():
        safe = svg.replace("`", "\\`").replace("${", "\\${")
        lines.append(f"export const {name} = `{safe}`;")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {OUT} ({len(exports)} diagrams)")


if __name__ == "__main__":
    main()
