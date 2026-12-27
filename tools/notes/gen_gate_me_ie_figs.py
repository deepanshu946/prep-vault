"""Generate pure zoom-proof SVG diagrams for GATE ME — Industrial Engineering."""
import os

OUT = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "sheets", "gate_me", "figs", "me-me-industrial-engineering.mjs",
)
os.makedirs(os.path.dirname(OUT), exist_ok=True)


def concept_map():
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 205" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<defs>'
        '<marker id="me_ie_cm_arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
        '<path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>'
        '</marker>'
        '</defs>'
        '<rect x="10" y="76" width="106" height="48" rx="8" fill="#fff7ed" stroke="#b45309" stroke-width="1.6"/>'
        '<text x="63" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">Forecasting</text>'
        '<text x="63" y="112" text-anchor="middle" font-size="9.2" fill="#9a3412">MA · ES · MAD · MFE</text>'
        '<rect x="148" y="20" width="118" height="48" rx="8" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.6"/>'
        '<text x="207" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">PPC &amp; MRP</text>'
        '<text x="207" y="56" text-anchor="middle" font-size="9.2" fill="#0369a1">BOM · MPS · Loading</text>'
        '<rect x="148" y="132" width="118" height="48" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.6"/>'
        '<text x="207" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Inventory</text>'
        '<text x="207" y="168" text-anchor="middle" font-size="9.2" fill="#15803d">EOQ · EPQ · ABC</text>'
        '<rect x="298" y="76" width="122" height="48" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.6"/>'
        '<text x="359" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">Linear Prog.</text>'
        '<text x="359" y="112" text-anchor="middle" font-size="9.2" fill="#b91c1c">Simplex · Duality</text>'
        '<rect x="452" y="20" width="110" height="48" rx="8" fill="#faf5ff" stroke="#7e22ce" stroke-width="1.6"/>'
        '<text x="507" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#581c87">Transport.</text>'
        '<text x="507" y="56" text-anchor="middle" font-size="9.2" fill="#7e22ce">NWCM · VAM · MODI</text>'
        '<rect x="452" y="132" width="110" height="48" rx="8" fill="#fffbeb" stroke="#a16207" stroke-width="1.6"/>'
        '<text x="507" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#713f12">Assignment</text>'
        '<text x="507" y="168" text-anchor="middle" font-size="9.2" fill="#a16207">Hungarian Method</text>'
        '<rect x="588" y="76" width="102" height="48" rx="8" fill="#ecfeff" stroke="#0e7490" stroke-width="1.6"/>'
        '<text x="639" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">PERT / CPM</text>'
        '<text x="639" y="112" text-anchor="middle" font-size="9.2" fill="#0e7490">Slack · M/M/1</text>'
        '<line x1="116" y1="90" x2="146" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="116" y1="110" x2="146" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="266" y1="44" x2="296" y2="90" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="266" y1="156" x2="296" y2="110" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="420" y1="90" x2="450" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="420" y1="110" x2="450" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="562" y1="50" x2="586" y2="90" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '<line x1="562" y1="150" x2="586" y2="110" stroke="#64748b" stroke-width="1.5" marker-end="url(#me_ie_cm_arr)"/>'
        '</svg>'
    )


def lp_feasible():
    # x: [0..60] -> [50..490], y: [0..60] -> [210..20]
    def px(x): return 50 + x * (440 / 60)
    def py(y): return 210 - y * (190 / 60)
    pts = [(0, 30), (0, 50), (20, 40), (45, 27.5), (45, 0), (30, 0)]
    poly_str = " ".join(f"{px(x):.1f},{py(y):.1f}" for x, y in pts)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 245" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<g stroke="#e2e8f0" stroke-width="0.9">'
        + "".join(f'<line x1="{px(x):.1f}" y1="20" x2="{px(x):.1f}" y2="210"/>' for x in range(10, 61, 10))
        + "".join(f'<line x1="50" y1="{py(y):.1f}" x2="490" y2="{py(y):.1f}"/>' for y in range(10, 61, 10))
        + '</g>'
        f'<polygon points="{poly_str}" fill="#fed7aa" fill-opacity="0.6" stroke="#b45309" stroke-width="1"/>'
        f'<line x1="{px(0):.1f}" y1="{py(30):.1f}" x2="{px(30):.1f}" y2="{py(0):.1f}" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5,3"/>'
        f'<line x1="{px(0):.1f}" y1="{py(50):.1f}" x2="{px(60):.1f}" y2="{py(20):.1f}" stroke="#0369a1" stroke-width="1.8"/>'
        f'<line x1="{px(45):.1f}" y1="{py(0):.1f}" x2="{px(45):.1f}" y2="{py(55):.1f}" stroke="#15803d" stroke-width="1.8"/>'
        f'<line x1="{px(0):.1f}" y1="{py(57.5):.1f}" x2="{px(58):.1f}" y2="{py(18.8):.1f}" stroke="#b45309" stroke-width="2" stroke-dasharray="6,3"/>'
        f'<circle cx="{px(45):.1f}" cy="{py(27.5):.1f}" r="5" fill="#b45309" stroke="#fff" stroke-width="1.4"/>'
        f'<text x="{px(46.2):.1f}" y="{py(31.5):.1f}" font-size="10" font-weight="700" fill="#9a3412">Opt (45, 27.5)</text>'
        f'<text x="{px(6):.1f}" y="{py(13):.1f}" font-size="9.5" fill="#b91c1c">x₁ + x₂ ≥ 30</text>'
        f'<text x="{px(23):.1f}" y="{py(45):.1f}" font-size="9.5" fill="#0369a1">x₁ + 2x₂ ≤ 100</text>'
        f'<text x="{px(46.2):.1f}" y="{py(9):.1f}" font-size="9.5" fill="#15803d">x₁ ≤ 45</text>'
        f'<text x="{px(16):.1f}" y="{py(26):.1f}" font-size="10.5" font-weight="700" fill="#7c2d12">Feasible</text>'
        f'<text x="{px(16):.1f}" y="{py(21):.1f}" font-size="10.5" font-weight="700" fill="#7c2d12">Region</text>'
        '<line x1="50" y1="210" x2="495" y2="210" stroke="#334155" stroke-width="1.4"/>'
        '<line x1="50" y1="210" x2="50" y2="16" stroke="#334155" stroke-width="1.4"/>'
        + "".join(f'<text x="{px(x):.1f}" y="224" text-anchor="middle" font-size="9" fill="#475569">{x}</text>' for x in range(0, 61, 10))
        + "".join(f'<text x="42" y="{py(y)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">{y}</text>' for y in range(0, 61, 10))
        + '<text x="270" y="239" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">x₁</text>'
        '<text x="16" y="115" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155" transform="rotate(-90 16 115)">x₂</text>'
        '</svg>'
    )


def eoq_sawtooth():
    def px(t): return 52 + t * (430 / 3.15)
    def py(q): return 190 - q * (155 / 120)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 225" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<line x1="52" y1="190" x2="486" y2="190" stroke="#334155" stroke-width="1.4"/>'
        '<line x1="52" y1="190" x2="52" y2="20" stroke="#334155" stroke-width="1.4"/>'
        f'<line x1="52" y1="{py(50):.1f}" x2="482" y2="{py(50):.1f}" stroke="#15803d" stroke-width="1.2" stroke-dasharray="4,3"/>'
        f'<line x1="52" y1="{py(30):.1f}" x2="482" y2="{py(30):.1f}" stroke="#0369a1" stroke-width="1.3" stroke-dasharray="6,3"/>'
        f'<polyline points="{px(0):.1f},{py(100):.1f} {px(1):.1f},{py(0):.1f} {px(1):.1f},{py(100):.1f} '
        f'{px(2):.1f},{py(0):.1f} {px(2):.1f},{py(100):.1f} {px(3):.1f},{py(0):.1f}" '
        'fill="none" stroke="#b45309" stroke-width="2.2"/>'
        f'<circle cx="{px(0.7):.1f}" cy="{py(30):.1f}" r="4" fill="#0369a1"/>'
        f'<line x1="{px(0.7):.1f}" y1="{py(10):.1f}" x2="{px(1.0):.1f}" y2="{py(10):.1f}" stroke="#b91c1c" stroke-width="2"/>'
        f'<text x="{px(0.85):.1f}" y="{py(15):.1f}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">L</text>'
        f'<text x="{px(2.42):.1f}" y="{py(54):.1f}" font-size="9.5" fill="#15803d">Avg = Q/2</text>'
        f'<text x="{px(2.42):.1f}" y="{py(34):.1f}" font-size="9.5" fill="#0369a1">ROP = D·L</text>'
        f'<text x="{px(0.05):.1f}" y="{py(106):.1f}" font-size="10" font-weight="700" fill="#9a3412">Q*</text>'
        f'<text x="{px(1.36):.1f}" y="{py(106):.1f}" font-size="9.5" fill="#475569">T = Q*/D</text>'
        + "".join(f'<text x="{px(t):.1f}" y="204" text-anchor="middle" font-size="9" fill="#475569">{t}T</text>' for t in range(4))
        + f'<text x="45" y="{py(100)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">Q*</text>'
        + f'<text x="45" y="{py(50)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">Q*/2</text>'
        + f'<text x="45" y="{py(30)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">ROP</text>'
        '<text x="270" y="219" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Time</text>'
        '<text x="16" y="105" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" transform="rotate(-90 16 105)">Inventory</text>'
        '</svg>'
    )


def eoq_cost():
    D, Co, Ch = 8000.0, 300.0, 14.4
    Qstar = (2 * D * Co / Ch) ** 0.5  # 577.35
    Cstar = (2 * D * Co * Ch) ** 0.5  # 8313.8
    def px(q): return 58 + (q - 100) * (428 / 1100)
    def py(c): return 190 - c * (162 / 18000)
    qs = [150 + i * 25 for i in range(42)]
    tot_pts = " ".join(f"{px(q):.1f},{py(min(17800, D/q*Co + q/2*Ch)):.1f}" for q in qs)
    ord_pts = " ".join(f"{px(q):.1f},{py(min(17800, D/q*Co)):.1f}" for q in qs)
    hld_pts = " ".join(f"{px(q):.1f},{py(q/2*Ch):.1f}" for q in qs)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 225" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<line x1="58" y1="190" x2="490" y2="190" stroke="#334155" stroke-width="1.4"/>'
        '<line x1="58" y1="190" x2="58" y2="20" stroke="#334155" stroke-width="1.4"/>'
        f'<polyline points="{tot_pts}" fill="none" stroke="#b45309" stroke-width="2.2"/>'
        f'<polyline points="{ord_pts}" fill="none" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="5,3"/>'
        f'<polyline points="{hld_pts}" fill="none" stroke="#0369a1" stroke-width="1.6" stroke-dasharray="5,3"/>'
        f'<line x1="{px(Qstar):.1f}" y1="190" x2="{px(Qstar):.1f}" y2="{py(Cstar):.1f}" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>'
        f'<circle cx="{px(Qstar):.1f}" cy="{py(Cstar):.1f}" r="4.5" fill="#b45309" stroke="#fff" stroke-width="1.2"/>'
        f'<circle cx="{px(Qstar):.1f}" cy="{py(Cstar/2):.1f}" r="3.8" fill="#15803d" stroke="#fff" stroke-width="1"/>'
        f'<text x="{px(Qstar)+8:.1f}" y="{py(Cstar)-8:.1f}" font-size="9.5" font-weight="700" fill="#9a3412">Min TC at Q*</text>'
        f'<text x="{px(Qstar)+8:.1f}" y="{py(Cstar/2)+12:.1f}" font-size="9" fill="#15803d">Ordering = Holding</text>'
        f'<text x="{px(920):.1f}" y="{py(10200):.1f}" font-size="9.5" fill="#b45309" font-weight="600">Total Cost</text>'
        f'<text x="{px(920):.1f}" y="{py(6000):.1f}" font-size="9.5" fill="#0369a1">Holding</text>'
        f'<text x="{px(220):.1f}" y="{py(12200):.1f}" font-size="9.5" fill="#b91c1c">Ordering</text>'
        + "".join(f'<text x="{px(q):.1f}" y="204" text-anchor="middle" font-size="9" fill="#475569">{q}</text>' for q in range(200, 1201, 200))
        + "".join(f'<text x="51" y="{py(c)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">{c//1000}k</text>' for c in range(0, 16001, 5000))
        + '<text x="275" y="219" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Order Quantity Q</text>'
        '<text x="12" y="105" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" transform="rotate(-90 12 105)">Annual Cost</text>'
        '</svg>'
    )


def forecast_fig():
    D = [100, 105, 120, 115, 130, 128, 140, 138]
    f_low, f_high = [100.0], [100.0]
    for i in range(1, len(D)):
        f_low.append(f_low[-1] + 0.2 * (D[i - 1] - f_low[-1]))
        f_high.append(f_high[-1] + 0.6 * (D[i - 1] - f_high[-1]))
    def px(t): return 50 + (t - 0.5) * (435 / 8)
    def py(v): return 188 - (v - 94) * (158 / 52)
    d_pts = " ".join(f"{px(i+1):.1f},{py(v):.1f}" for i, v in enumerate(D))
    h_pts = " ".join(f"{px(i+1):.1f},{py(v):.1f}" for i, v in enumerate(f_high))
    l_pts = " ".join(f"{px(i+1):.1f},{py(v):.1f}" for i, v in enumerate(f_low))
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 220" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<line x1="50" y1="188" x2="490" y2="188" stroke="#334155" stroke-width="1.4"/>'
        '<line x1="50" y1="188" x2="50" y2="20" stroke="#334155" stroke-width="1.4"/>'
        f'<polyline points="{d_pts}" fill="none" stroke="#0f172a" stroke-width="2"/>'
        f'<polyline points="{h_pts}" fill="none" stroke="#b45309" stroke-width="1.8" stroke-dasharray="5,3"/>'
        f'<polyline points="{l_pts}" fill="none" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="2,3"/>'
        + "".join(f'<circle cx="{px(i+1):.1f}" cy="{py(v):.1f}" r="3" fill="#0f172a"/>' for i, v in enumerate(D))
        + f'<text x="{px(5.1):.1f}" y="{py(141):.1f}" font-size="9.5" font-weight="700" fill="#0f172a">Actual Demand</text>'
        f'<text x="{px(5.3):.1f}" y="{py(122):.1f}" font-size="9" fill="#b45309">α = 0.6 (responsive)</text>'
        f'<text x="{px(5.3):.1f}" y="{py(107):.1f}" font-size="9" fill="#0369a1">α = 0.2 (smooth)</text>'
        + "".join(f'<text x="{px(t):.1f}" y="202" text-anchor="middle" font-size="9" fill="#475569">{t}</text>' for t in range(1, 9))
        + "".join(f'<text x="43" y="{py(v)+3:.1f}" text-anchor="end" font-size="9" fill="#475569">{v}</text>' for v in (100, 115, 130, 145))
        + '<text x="270" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Period t</text>'
        '<text x="16" y="104" text-anchor="middle" font-size="10" font-weight="600" fill="#334155" transform="rotate(-90 16 104)">Demand</text>'
        '</svg>'
    )


def pert_cpm():
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 185" width="100%" '
        'font-family="system-ui, -apple-system, sans-serif">'
        '<defs>'
        '<marker id="me_ie_pt_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/></marker>'
        '<marker id="me_ie_pt_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker>'
        '</defs>'
        '<rect x="12" y="70" width="84" height="44" rx="8" fill="#fff7ed" stroke="#b45309" stroke-width="1.6"/>'
        '<text x="54" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Start</text>'
        '<text x="54" y="104" text-anchor="middle" font-size="9" fill="#9a3412">ES=0, LF=0</text>'
        '<rect x="144" y="18" width="112" height="44" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.8"/>'
        '<text x="200" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">A (t = 4) ★</text>'
        '<text x="200" y="52" text-anchor="middle" font-size="9" fill="#b91c1c">0→4 | TF = 0</text>'
        '<rect x="144" y="122" width="112" height="44" rx="8" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.4"/>'
        '<text x="200" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">B (t = 2)</text>'
        '<text x="200" y="156" text-anchor="middle" font-size="9" fill="#0369a1">0→2 | TF = 3</text>'
        '<rect x="312" y="18" width="112" height="44" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.8"/>'
        '<text x="368" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">C (t = 5) ★</text>'
        '<text x="368" y="52" text-anchor="middle" font-size="9" fill="#b91c1c">4→9 | TF = 0</text>'
        '<rect x="312" y="122" width="112" height="44" rx="8" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.4"/>'
        '<text x="368" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">D (t = 4)</text>'
        '<text x="368" y="156" text-anchor="middle" font-size="9" fill="#0369a1">2→6 | TF = 3</text>'
        '<rect x="480" y="70" width="110" height="44" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.8"/>'
        '<text x="535" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">E (t = 3) ★</text>'
        '<text x="535" y="104" text-anchor="middle" font-size="9" fill="#b91c1c">9→12 | TF = 0</text>'
        '<rect x="618" y="70" width="70" height="44" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.6"/>'
        '<text x="653" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">End</text>'
        '<text x="653" y="104" text-anchor="middle" font-size="9" fill="#15803d">T = 12</text>'
        '<line x1="96" y1="84" x2="142" y2="42" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#me_ie_pt_r)"/>'
        '<line x1="96" y1="100" x2="142" y2="142" stroke="#64748b" stroke-width="1.4" marker-end="url(#me_ie_pt_g)"/>'
        '<line x1="256" y1="40" x2="310" y2="40" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#me_ie_pt_r)"/>'
        '<line x1="256" y1="144" x2="310" y2="144" stroke="#64748b" stroke-width="1.4" marker-end="url(#me_ie_pt_g)"/>'
        '<line x1="424" y1="42" x2="478" y2="84" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#me_ie_pt_r)"/>'
        '<line x1="424" y1="142" x2="478" y2="100" stroke="#64748b" stroke-width="1.4" marker-end="url(#me_ie_pt_g)"/>'
        '<line x1="590" y1="92" x2="616" y2="92" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#me_ie_pt_r)"/>'
        '<text x="350" y="178" text-anchor="middle" font-size="9.5" fill="#7f1d1d" font-weight="600">★ Critical Path: A → C → E (duration 12, total float = 0)</text>'
        '</svg>'
    )


def main():
    exports = {
        "conceptMap": concept_map(),
        "lpFeasibleFig": lp_feasible(),
        "eoqSawtoothFig": eoq_sawtooth(),
        "eoqCostFig": eoq_cost(),
        "forecastFig": forecast_fig(),
        "pertCpmFig": pert_cpm(),
    }
    lines = ["// Auto-generated by tools/notes/gen_gate_me_ie_figs.py\n"]
    for name, svg in exports.items():
        lines.append(f"export const {name} = {svg!r}\n")
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.writelines(lines)
    print(f"Wrote {len(exports)} figs to {OUT}")


if __name__ == "__main__":
    main()
