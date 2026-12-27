"""Generate zoom-proof SVG figures for GATE ME Theory of Machines.
Outputs tools/notes/sheets/gate_me/figs/me-me-theory-of-machines.mjs
All SVG element IDs are prefixed with `me_tom_`.
"""
import math
from pathlib import Path

OUT = Path(__file__).parent / "sheets" / "gate_me" / "figs" / "me-me-theory-of-machines.mjs"

# Copper theme palette
C_INK = "#1e293b"
C_SUB = "#475569"
C_MUTED = "#64748b"
C_GRID = "#e2e8f0"
C_ACC = "#b45309"       # copper primary
C_ACC2 = "#9a3412"      # deep copper
C_ACC_SOFT = "#fef3c7"  # warm cream fill
C_ACC_MID = "#fde68a"
C_BLUE = "#0369a1"
C_BLUE_SOFT = "#e0f2fe"
C_GREEN = "#15803d"
C_GREEN_SOFT = "#dcfce7"
C_BG = "#f8fafc"
C_WHITE = "#ffffff"


def _esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _arrow_marker(mid: str, color: str) -> str:
    return (
        f'<marker id="{mid}" viewBox="0 0 10 10" refX="8" refY="5" '
        f'markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
        f'<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="{color}"/></marker>'
    )


def fig_concept_map() -> str:
    w, h = 680, 220
    nodes = [
        (340, 44, 175, 42, "THEORY OF MACHINES", "GATE ME • 38 PYQs", C_ACC, C_WHITE, C_ACC2),
        (92, 138, 152, 54, "Plane Mechanisms", "DOF, Grashof, Inversions", C_ACC_SOFT, C_INK, C_ACC),
        (258, 138, 152, 54, "Kinematics", "I-Centers, V & A Analysis", C_BLUE_SOFT, C_INK, C_BLUE),
        (424, 138, 152, 54, "Gears & Trains", "Involute, Epicyclic, VR", C_GREEN_SOFT, C_INK, C_GREEN),
        (590, 138, 150, 54, "Flywheel & Vib.", "ΔE, Cs, ωn, ζ, TR", C_ACC_SOFT, C_INK, C_ACC),
    ]
    edges = [
        (300, 65, 92, 111),
        (325, 65, 258, 111),
        (355, 65, 424, 111),
        (380, 65, 590, 111),
    ]
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<defs>{_arrow_marker("me_tom_cm_arr", C_MUTED)}</defs>',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
    ]
    for x1, y1, x2, y2 in edges:
        parts.append(
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{C_MUTED}" stroke-width="1.6" marker-end="url(#me_tom_cm_arr)"/>'
        )
    # horizontal link lines at bottom showing exam weightage flow
    tags = [
        (92, 188, "22 PYQs (58%)"),
        (258, 188, "Included in Mech."),
        (424, 188, "10 PYQs (26%)"),
        (590, 188, "6 PYQs (16%)"),
    ]
    for cx, cy, bw, bh, title, sub, fill, tc, stroke in nodes:
        x, y = cx - bw / 2, cy - bh / 2
        parts.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{bw}" height="{bh}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>'
        )
        t_y = cy - 4 if sub else cy + 4
        parts.append(
            f'<text x="{cx}" y="{t_y:.1f}" text-anchor="middle" font-size="11.5" font-weight="700" fill="{tc}">{_esc(title)}</text>'
        )
        if sub:
            sc = C_ACC_SOFT if tc == C_WHITE else C_SUB
            parts.append(
                f'<text x="{cx}" y="{cy + 12:.1f}" text-anchor="middle" font-size="9.5" fill="{sc}">{_esc(sub)}</text>'
            )
    for tx, ty, txt in tags:
        parts.append(
            f'<text x="{tx}" y="{ty}" text-anchor="middle" font-size="9.2" font-weight="600" fill="{C_ACC2}">{_esc(txt)}</text>'
        )
    parts.append("</svg>")
    return "".join(parts)


def fig_four_bar_grashof() -> str:
    w, h = 640, 210
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<defs>{_arrow_marker("me_tom_fb_arr", C_ACC)}</defs>',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Ground hatching under O2 and O4
        '<line x1="70" y1="158" x2="290" y2="158" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,3"/>',
        # Pivot points
        # O2 = (100, 158), A = (135, 86), B = (255, 62), O4 = (260, 158)
        '<line x1="100" y1="158" x2="135" y2="86" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>',
        '<line x1="135" y1="86" x2="255" y2="62" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>',
        '<line x1="255" y1="62" x2="260" y2="158" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>',
        # Ground triangles
        '<polygon points="100,158 88,176 112,176" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>',
        '<polygon points="260,158 248,176 272,176" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>',
        # Joints
        '<circle cx="100" cy="158" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        '<circle cx="135" cy="86" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        '<circle cx="255" cy="62" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        '<circle cx="260" cy="158" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        # Rotation arrow on crank
        f'<path d="M 76 132 A 34 34 0 0 1 114 114" fill="none" stroke="{C_ACC}" stroke-width="1.6" marker-end="url(#me_tom_fb_arr)"/>',
        '<text x="72" y="122" font-size="10" font-weight="700" fill="#b45309">ω₂</text>',
        # Labels
        '<text x="90" y="191" font-size="10" font-weight="700" fill="#1e293b">O₂ (1)</text>',
        '<text x="248" y="191" font-size="10" font-weight="700" fill="#1e293b">O₄ (1)</text>',
        '<text x="122" y="76" font-size="10" font-weight="700" fill="#1e293b">A</text>',
        '<text x="262" y="58" font-size="10" font-weight="700" fill="#1e293b">B</text>',
        '<text x="102" y="114" font-size="9.5" font-weight="600" fill="#9a3412">Crank (2)</text>',
        '<text x="180" y="58" font-size="9.5" font-weight="600" fill="#0369a1">Coupler (3)</text>',
        '<text x="268" y="114" font-size="9.5" font-weight="600" fill="#15803d">Rocker (4)</text>',
        '<text x="155" y="175" font-size="9.5" font-weight="600" fill="#475569">Fixed frame (1)</text>',
        # Right summary box for Grashof inversions
        f'<rect x="336" y="22" width="284" height="166" rx="8" fill="{C_WHITE}" stroke="{C_ACC}" stroke-width="1.4"/>',
        f'<rect x="336" y="22" width="284" height="28" rx="8" fill="{C_ACC_SOFT}"/>',
        '<text x="478" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Grashof Law: s + l ≤ p + q</text>',
        '<text x="350" y="70" font-size="10" font-weight="700" fill="#1e293b">Fixed Link</text>',
        '<text x="472" y="70" font-size="10" font-weight="700" fill="#1e293b">Mechanism Type</text>',
        '<line x1="348" y1="76" x2="608" y2="76" stroke="#cbd5e1" stroke-width="1"/>',
        '<text x="350" y="96" font-size="9.8" fill="#475569">Shortest (s)</text>',
        '<text x="472" y="96" font-size="9.8" font-weight="600" fill="#b45309">Double-Crank (Drag)</text>',
        '<text x="350" y="120" font-size="9.8" fill="#475569">Adjacent to s</text>',
        '<text x="472" y="120" font-size="9.8" font-weight="600" fill="#0369a1">Crank-Rocker</text>',
        '<text x="350" y="144" font-size="9.8" fill="#475569">Opposite to s</text>',
        '<text x="472" y="144" font-size="9.8" font-weight="600" fill="#15803d">Double-Rocker</text>',
        '<text x="350" y="170" font-size="9.4" font-weight="600" fill="#64748b">If s + l &gt; p + q → Always Double-Rocker</text>',
        "</svg>",
    ]
    return "".join(parts)


def fig_slider_crank() -> str:
    w, h = 620, 190
    ox, oy = 110, 128
    r = 56
    theta = math.radians(40)
    ax = ox + r * math.cos(theta)
    ay = oy - r * math.sin(theta)
    l = 180
    sin_b = (r * math.sin(theta)) / l
    bx = ax + l * math.sqrt(1 - sin_b * sin_b)
    by = oy
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<defs>{_arrow_marker("me_tom_sc_arr", C_BLUE)}</defs>',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Line of stroke
        f'<line x1="40" y1="{oy}" x2="430" y2="{oy}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>',
        # Slider guide rails
        f'<line x1="{bx-36:.1f}" y1="{oy-24}" x2="{bx+46:.1f}" y2="{oy-24}" stroke="#475569" stroke-width="2"/>',
        f'<line x1="{bx-36:.1f}" y1="{oy+24}" x2="{bx+46:.1f}" y2="{oy+24}" stroke="#475569" stroke-width="2"/>',
        # Piston / Slider block
        f'<rect x="{bx-26:.1f}" y="{oy-18}" width="52" height="36" rx="4" fill="{C_BLUE_SOFT}" stroke="{C_BLUE}" stroke-width="2"/>',
        # Crank circle dashed
        f'<circle cx="{ox}" cy="{oy}" r="{r}" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>',
        # Crank OA & Connecting rod AB
        f'<line x1="{ox}" y1="{oy}" x2="{ax:.1f}" y2="{ay:.1f}" stroke="{C_ACC}" stroke-width="5" stroke-linecap="round"/>',
        f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>',
        # Angle arcs
        f'<path d="M {ox+26} {oy} A 26 26 0 0 0 {ox+26*math.cos(theta):.1f} {oy-26*math.sin(theta):.1f}" fill="none" stroke="{C_ACC}" stroke-width="1.5"/>',
        f'<text x="{ox+31}" y="{oy-8}" font-size="10.5" font-weight="700" fill="{C_ACC}">θ</text>',
        f'<text x="{bx-68:.1f}" y="{oy-7}" font-size="10.5" font-weight="700" fill="#334155">β</text>',
        # Joints
        f'<circle cx="{ox}" cy="{oy}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        # Velocity arrow on piston
        f'<line x1="{bx+28:.1f}" y1="{oy}" x2="{bx+68:.1f}" y2="{oy}" stroke="{C_BLUE}" stroke-width="2" marker-end="url(#me_tom_sc_arr)"/>',
        f'<text x="{bx+48:.1f}" y="{oy-8}" text-anchor="middle" font-size="10" font-weight="700" fill="{C_BLUE}">vp, ap</text>',
        # Labels
        f'<text x="{ox-8}" y="{oy+20}" font-size="10" font-weight="700" fill="#1e293b">O</text>',
        f'<text x="{ax-4:.1f}" y="{ay-10:.1f}" font-size="10" font-weight="700" fill="#1e293b">A</text>',
        f'<text x="{bx-3:.1f}" y="{oy+32}" font-size="10" font-weight="700" fill="#1e293b">B</text>',
        f'<text x="{(ox+ax)/2-14:.1f}" y="{(oy+ay)/2-2:.1f}" font-size="10.5" font-weight="700" fill="{C_ACC}">r</text>',
        f'<text x="{(ax+bx)/2:.1f}" y="{(ay+by)/2-10:.1f}" font-size="10.5" font-weight="700" fill="#334155">l</text>',
        # Right formula summary box
        f'<rect x="444" y="24" width="158" height="142" rx="8" fill="{C_WHITE}" stroke="{C_GRID}" stroke-width="1.4"/>',
        '<text x="523" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Obliquity Ratio</text>',
        '<text x="523" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">n = l / r</text>',
        '<line x1="458" y1="78" x2="588" y2="78" stroke="#e2e8f0" stroke-width="1"/>',
        '<text x="456" y="98" font-size="9.6" fill="#475569">vp ≈ rω(sinθ + sin2θ/2n)</text>',
        '<text x="456" y="120" font-size="9.6" fill="#475569">ap ≈ rω²(cosθ + cos2θ/n)</text>',
        '<text x="456" y="146" font-size="9.3" font-weight="600" fill="#0369a1">IDC (θ=0°): amax = rω²(1+1/n)</text>',
        "</svg>",
    ]
    return "".join(parts)


def fig_instant_centers() -> str:
    w, h = 620, 210
    # 4-bar linkage: I12=(140,148), A=(172,72), B=(285,84), I14=(265,148)
    # Intersection of O2A and O4B gives I24 / I13:
    # Line 1: (140,148) -> (172,72), slope = -76/32 = -2.375
    # Line 2: (265,148) -> (285,84), slope = -64/20 = -3.2
    # Wait let's make them converge nicely inside canvas above
    # O2=(105,152), A=(145,86), B=(248,92), O4=(275,152)
    # Slope O2A = -66/40 = -1.65, Slope O4B = -60/-27 = +2.22
    # Actually to converge at y=28:
    # From O2=(95,156) to I13=(175,28): dx=80, dy=-128 -> A at t=0.52: (136.6, 89.4)
    # From O4=(275,156) to I13=(175,28): dx=-100, dy=-128 -> B at t=0.48: (227.0, 94.6)
    o2x, o2y = 95, 156
    o4x, o4y = 275, 156
    i13x, i13y = 175, 28
    ax, ay = 136.6, 89.4
    bx, by = 227.0, 94.6
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Dashed extensions to I13
        f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{i13x}" y2="{i13y}" stroke="{C_ACC}" stroke-width="1.5" stroke-dasharray="5,4"/>',
        f'<line x1="{bx:.1f}" y1="{by:.1f}" x2="{i13x}" y2="{i13y}" stroke="{C_ACC}" stroke-width="1.5" stroke-dasharray="5,4"/>',
        # Ground line
        f'<line x1="{o2x-20}" y1="{o2y}" x2="{o4x+20}" y2="{o4y}" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,3"/>',
        # Solid links
        f'<line x1="{o2x}" y1="{o2y}" x2="{ax:.1f}" y2="{ay:.1f}" stroke="{C_BLUE}" stroke-width="4.5" stroke-linecap="round"/>',
        f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>',
        f'<line x1="{bx:.1f}" y1="{by:.1f}" x2="{o4x}" y2="{o4y}" stroke="{C_GREEN}" stroke-width="4.5" stroke-linecap="round"/>',
        # Joints
        f'<circle cx="{o2x}" cy="{o2y}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{o4x}" cy="{o4y}" r="5" fill="#fff" stroke="#1e293b" stroke-width="2"/>',
        f'<circle cx="{i13x}" cy="{i13y}" r="6" fill="{C_ACC}" stroke="#fff" stroke-width="1.8"/>',
        # Labels
        f'<text x="{o2x}" y="{o2y+18}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">I₁₂</text>',
        f'<text x="{o4x}" y="{o4y+18}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">I₁₄</text>',
        f'<text x="{ax-16:.1f}" y="{ay-4:.1f}" font-size="10" font-weight="700" fill="#1e293b">I₂₃</text>',
        f'<text x="{bx+8:.1f}" y="{by-4:.1f}" font-size="10" font-weight="700" fill="#1e293b">I₃₄</text>',
        f'<text x="{i13x+10}" y="{i13y+4}" font-size="10.5" font-weight="700" fill="{C_ACC2}">I₁₃ (virtual)</text>',
        # Kennedy theorem box
        f'<rect x="342" y="24" width="256" height="162" rx="8" fill="{C_WHITE}" stroke="{C_ACC}" stroke-width="1.4"/>',
        f'<rect x="342" y="24" width="256" height="28" rx="8" fill="{C_ACC_SOFT}"/>',
        '<text x="470" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Kennedy’s Three-Center Theorem</text>',
        '<text x="358" y="72" font-size="9.8" fill="#1e293b">For any 3 bodies (i, j, k) in plane motion,</text>',
        '<text x="358" y="88" font-size="9.8" font-weight="700" fill="#b45309">Iᵢⱼ , Iⱼₖ , and Iᵢₖ are collinear.</text>',
        '<line x1="356" y1="100" x2="584" y2="100" stroke="#e2e8f0" stroke-width="1"/>',
        '<text x="358" y="120" font-size="9.8" fill="#475569">Total I-centers: N = n(n − 1) / 2</text>',
        '<text x="358" y="140" font-size="9.6" fill="#475569">• 4-bar (n=4) → N = 6 centers</text>',
        '<text x="358" y="160" font-size="9.6" fill="#475569">• 6-link (n=6) → N = 15 centers</text>',
        '<text x="358" y="177" font-size="9.2" font-weight="600" fill="#0369a1">vA = ω₂(I₁₂A) = ω₃(I₁₃A)</text>',
        "</svg>",
    ]
    return "".join(parts)


def fig_flywheel_diagram() -> str:
    w, h = 620, 200
    x0, x1 = 58, 575
    y_mean = 104
    y_axis = 166
    # Build smooth turning moment wave
    pts = []
    pos_area = []
    neg_area = []
    steps = 120
    for i in range(steps + 1):
        t = i / steps
        x = x0 + t * (x1 - x0)
        # multi-harmonic curve crossing mean line nicely
        val = 38 * math.sin(2 * math.pi * t) - 18 * math.sin(4 * math.pi * t)
        y = y_mean - val
        pts.append(f"{x:.1f},{y:.1f}")
        if t <= 0.38:
            pos_area.append((x, y))
        elif 0.38 <= t <= 0.62:
            neg_area.append((x, y))
    path_d = "M " + " L ".join(pts)
    pos_poly = (
        f"M {pos_area[0][0]:.1f},{y_mean} "
        + " ".join(f"L {px:.1f},{py:.1f}" for px, py in pos_area)
        + f" L {pos_area[-1][0]:.1f},{y_mean} Z"
    )
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<defs>{_arrow_marker("me_tom_fw_arr", C_INK)}</defs>',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Axes
        f'<line x1="{x0}" y1="{y_axis}" x2="{x1+14}" y2="{y_axis}" stroke="{C_INK}" stroke-width="1.6" marker-end="url(#me_tom_fw_arr)"/>',
        f'<line x1="{x0}" y1="{y_axis}" x2="{x0}" y2="26" stroke="{C_INK}" stroke-width="1.6" marker-end="url(#me_tom_fw_arr)"/>',
        # Shaded positive energy loop
        f'<path d="{pos_poly}" fill="{C_ACC_MID}" fill-opacity="0.72"/>',
        # Mean torque line
        f'<line x1="{x0}" y1="{y_mean}" x2="{x1}" y2="{y_mean}" stroke="{C_BLUE}" stroke-width="1.8" stroke-dasharray="6,4"/>',
        # Curve
        f'<path d="{path_d}" fill="none" stroke="{C_ACC2}" stroke-width="2.4"/>',
        # Labels
        '<text x="588" y="182" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">Crank Angle (θ)</text>',
        '<text x="20" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" transform="rotate(-90 20 96)">Torque (T)</text>',
        f'<text x="{x1-6}" y="{y_mean-7}" text-anchor="end" font-size="10" font-weight="700" fill="{C_BLUE}">Tmean</text>',
        f'<text x="{x0+92}" y="{y_mean-22}" text-anchor="middle" font-size="10" font-weight="700" fill="{C_ACC2}">+ΔEmax</text>',
        f'<text x="{x0+102}" y="{y_mean-9}" text-anchor="middle" font-size="8.8" fill="#475569">(KE rises to max)</text>',
        f'<text x="{x0+350}" y="{y_mean+36}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">−ΔE (speed drops to ωmin)</text>',
        f'<text x="{x0+20}" y="22" font-size="10" font-weight="700" fill="{C_ACC2}">ΔEmax = I ω² Cs = mk²ω²Cs</text>',
        "</svg>",
    ]
    return "".join(parts)


def fig_epicyclic_gear() -> str:
    w, h = 620, 210
    cx, cy = 148, 108
    r_ring = 82
    r_sun = 30
    r_planet = (r_ring - r_sun) / 2  # 26
    d_arm = r_sun + r_planet  # 56
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Ring gear (internal)
        f'<circle cx="{cx}" cy="{cy}" r="{r_ring}" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>',
        f'<circle cx="{cx}" cy="{cy}" r="{r_ring-9}" fill="{C_WHITE}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>',
        # Sun gear
        f'<circle cx="{cx}" cy="{cy}" r="{r_sun}" fill="{C_ACC_SOFT}" stroke="{C_ACC}" stroke-width="2.4"/>',
        # Planets (top & bottom)
        f'<circle cx="{cx+d_arm}" cy="{cy}" r="{r_planet}" fill="{C_BLUE_SOFT}" stroke="{C_BLUE}" stroke-width="2.2"/>',
        f'<circle cx="{cx-d_arm}" cy="{cy}" r="{r_planet}" fill="{C_BLUE_SOFT}" stroke="{C_BLUE}" stroke-width="2.2"/>',
        # Arm
        f'<line x1="{cx-d_arm}" y1="{cy}" x2="{cx+d_arm}" y2="{cy}" stroke="{C_GREEN}" stroke-width="3.2" stroke-linecap="round"/>',
        f'<circle cx="{cx}" cy="{cy}" r="4.5" fill="#1e293b"/>',
        f'<circle cx="{cx+d_arm}" cy="{cy}" r="3.5" fill="{C_GREEN}"/>',
        f'<circle cx="{cx-d_arm}" cy="{cy}" r="3.5" fill="{C_GREEN}"/>',
        # Labels inside schematic
        f'<text x="{cx}" y="{cy-8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{C_ACC2}">S</text>',
        f'<text x="{cx+d_arm}" y="{cy-9}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{C_BLUE}">P</text>',
        f'<text x="{cx-d_arm}" y="{cy-9}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{C_BLUE}">P</text>',
        f'<text x="{cx}" y="{cy+64}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Ring (R)</text>',
        f'<text x="{cx+26}" y="{cy+14}" font-size="8.8" font-weight="700" fill="{C_GREEN}">Arm</text>',
        # Right tabular method box
        f'<rect x="268" y="24" width="332" height="162" rx="8" fill="{C_WHITE}" stroke="{C_ACC}" stroke-width="1.4"/>',
        f'<rect x="268" y="24" width="332" height="28" rx="8" fill="{C_ACC_SOFT}"/>',
        '<text x="434" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Tabular Method (Fix Arm First)</text>',
        # Columns: Step | Arm | Sun (Ts) | Planet (Tp) | Ring (Tr)
        '<text x="280" y="70" font-size="9.2" font-weight="700" fill="#1e293b">Step</text>',
        '<text x="368" y="70" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e293b">Arm</text>',
        '<text x="424" y="70" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">Sun (S)</text>',
        '<text x="488" y="70" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Planet (P)</text>',
        '<text x="556" y="70" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">Ring (R)</text>',
        '<line x1="278" y1="76" x2="590" y2="76" stroke="#cbd5e1" stroke-width="1"/>',
        '<text x="280" y="98" font-size="9.2" fill="#475569">1. Fix Arm, +x</text>',
        '<text x="368" y="98" text-anchor="middle" font-size="9.2" fill="#475569">0</text>',
        '<text x="424" y="98" text-anchor="middle" font-size="9.2" fill="#475569">+x</text>',
        '<text x="488" y="98" text-anchor="middle" font-size="9.0" fill="#475569">−x(TS/TP)</text>',
        '<text x="556" y="98" text-anchor="middle" font-size="9.0" fill="#475569">−x(TS/TR)</text>',
        '<text x="280" y="122" font-size="9.2" fill="#475569">2. Add +y to all</text>',
        '<text x="368" y="122" text-anchor="middle" font-size="9.2" fill="#475569">y</text>',
        '<text x="424" y="122" text-anchor="middle" font-size="9.2" fill="#475569">y + x</text>',
        '<text x="488" y="122" text-anchor="middle" font-size="8.8" fill="#475569">y−x(TS/TP)</text>',
        '<text x="556" y="122" text-anchor="middle" font-size="8.8" fill="#475569">y−x(TS/TR)</text>',
        '<line x1="278" y1="138" x2="590" y2="138" stroke="#e2e8f0" stroke-width="1"/>',
        '<text x="434" y="160" text-anchor="middle" font-size="9.8" font-weight="700" fill="#15803d">Constraint: TR = TS + 2 TP</text>',
        '<text x="434" y="176" text-anchor="middle" font-size="9.0" fill="#64748b">(for standard coaxial sun-planet-ring train)</text>',
        "</svg>",
    ]
    return "".join(parts)


def fig_vibration_response() -> str:
    w, h = 620, 220
    x0, x1 = 84, 575
    y0, y1 = 180, 28  # y0=TR=0, y1=TR=3.5
    r_max = 3.0
    tr_max = 3.5

    def px(r: float) -> float:
        return x0 + (r / r_max) * (x1 - x0)

    def py(tr: float) -> float:
        return y0 - (min(tr, tr_max) / tr_max) * (y0 - y1)

    def curve(zeta: float) -> str:
        pts = []
        for i in range(1, 151):
            r = (i / 150.0) * r_max
            num = math.sqrt(1 + (2 * zeta * r) ** 2)
            den = math.sqrt((1 - r * r) ** 2 + (2 * zeta * r) ** 2)
            tr = num / max(den, 1e-4)
            pts.append(f"{px(r):.1f},{py(tr):.1f}")
        return "M " + " L ".join(pts)

    x_sqrt2 = px(math.sqrt(2))
    y_one = py(1.0)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" style="max-width:{w}px;display:block;margin:0 auto;font-family:system-ui,-apple-system,sans-serif">',
        f'<defs>{_arrow_marker("me_tom_vb_arr", C_INK)}</defs>',
        f'<rect width="{w}" height="{h}" rx="10" fill="{C_BG}" stroke="{C_GRID}"/>',
        # Isolation zone shade (r > sqrt(2))
        f'<rect x="{x_sqrt2:.1f}" y="{y1}" width="{x1-x_sqrt2:.1f}" height="{y0-y1}" fill="{C_GREEN_SOFT}" fill-opacity="0.5"/>',
        # Reference lines
        f'<line x1="{x0}" y1="{y_one:.1f}" x2="{x1}" y2="{y_one:.1f}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/>',
        f'<line x1="{x_sqrt2:.1f}" y1="{y0}" x2="{x_sqrt2:.1f}" y2="{y1}" stroke="{C_GREEN}" stroke-width="1.3" stroke-dasharray="4,3"/>',
        # Axes
        f'<line x1="{x0}" y1="{y0}" x2="{x1+14}" y2="{y0}" stroke="{C_INK}" stroke-width="1.6" marker-end="url(#me_tom_vb_arr)"/>',
        f'<line x1="{x0}" y1="{y0}" x2="{x0}" y2="{y1-10}" stroke="{C_INK}" stroke-width="1.6" marker-end="url(#me_tom_vb_arr)"/>',
        # Curves
        f'<path d="{curve(0.18)}" fill="none" stroke="{C_ACC2}" stroke-width="2.1"/>',
        f'<path d="{curve(0.35)}" fill="none" stroke="{C_ACC}" stroke-width="2"/>',
        f'<path d="{curve(0.70)}" fill="none" stroke="{C_BLUE}" stroke-width="2"/>',
        f'<path d="{curve(1.20)}" fill="none" stroke="{C_GREEN}" stroke-width="2"/>',
        # Crossover dot
        f'<circle cx="{x_sqrt2:.1f}" cy="{y_one:.1f}" r="4.5" fill="#1e293b"/>',
        # Axis ticks
        f'<text x="{px(0):.1f}" y="{y0+15}" text-anchor="middle" font-size="9.5" fill="#475569">0</text>',
        f'<text x="{px(1.0):.1f}" y="{y0+15}" text-anchor="middle" font-size="9.5" fill="#475569">1.0</text>',
        f'<text x="{x_sqrt2:.1f}" y="{y0+15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="{C_GREEN}">√2</text>',
        f'<text x="{px(2.0):.1f}" y="{y0+15}" text-anchor="middle" font-size="9.5" fill="#475569">2.0</text>',
        f'<text x="{px(3.0):.1f}" y="{y0+15}" text-anchor="middle" font-size="9.5" fill="#475569">3.0</text>',
        f'<text x="{x0-10}" y="{y_one+3:.1f}" text-anchor="end" font-size="9.5" fill="#475569">1.0</text>',
        f'<text x="{x0-10}" y="{py(2.0)+3:.1f}" text-anchor="end" font-size="9.5" fill="#475569">2.0</text>',
        f'<text x="{x0-10}" y="{py(3.0)+3:.1f}" text-anchor="end" font-size="9.5" fill="#475569">3.0</text>',
        # Titles & legend
        f'<text x="{(x0+x1)/2:.1f}" y="{y0+32}" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b">Frequency Ratio r = ω / ωₙ</text>',
        '<text x="20" y="106" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b" transform="rotate(-90 20 106)">TR</text>',
        f'<text x="{(x_sqrt2+x1)/2:.1f}" y="46" text-anchor="middle" font-size="9.8" font-weight="700" fill="{C_GREEN}">Isolation Zone (TR &lt; 1)</text>',
        # Mini legend
        f'<rect x="444" y="56" width="120" height="72" rx="6" fill="{C_WHITE}" stroke="{C_GRID}"/>',
        f'<line x1="454" y1="72" x2="478" y2="72" stroke="{C_ACC2}" stroke-width="2.1"/><text x="484" y="75" font-size="9.2" fill="#1e293b">ζ = 0.18</text>',
        f'<line x1="454" y1="88" x2="478" y2="88" stroke="{C_ACC}" stroke-width="2"/><text x="484" y="91" font-size="9.2" fill="#1e293b">ζ = 0.35</text>',
        f'<line x1="454" y1="104" x2="478" y2="104" stroke="{C_BLUE}" stroke-width="2"/><text x="484" y="107" font-size="9.2" fill="#1e293b">ζ = 0.70</text>',
        f'<line x1="454" y1="120" x2="478" y2="120" stroke="{C_GREEN}" stroke-width="2"/><text x="484" y="123" font-size="9.2" fill="#1e293b">ζ = 1.20</text>',
        "</svg>",
    ]
    return "".join(parts)


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    figs = {
        "conceptMap": fig_concept_map(),
        "fourBarGrashof": fig_four_bar_grashof(),
        "sliderCrank": fig_slider_crank(),
        "instantCenters": fig_instant_centers(),
        "flywheelDiagram": fig_flywheel_diagram(),
        "epicyclicGear": fig_epicyclic_gear(),
        "vibrationResponse": fig_vibration_response(),
    }
    lines = ["// Auto-generated by tools/notes/gen_gate_me_tom_figs.py\n"]
    for name, svg in figs.items():
        lines.append(f"export const {name} = {svg!r}\n")
    OUT.write_text("".join(lines), encoding="utf-8")
    print(f"Wrote {len(figs)} figs to {OUT}")


if __name__ == "__main__":
    main()
