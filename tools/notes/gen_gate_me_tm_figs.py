#!/usr/bin/env python3
"""Generate zoom-proof SVG figures for GATE ME Turbomachinery (me/me-turbo-machinery)."""
from pathlib import Path
import json

OUT = Path(__file__).parent / "sheets" / "gate_me" / "figs" / "me-me-turbo-machinery.mjs"
OUT.parent.mkdir(parents=True, exist_ok=True)

P = {
    "accent": "#b45309",
    "accent2": "#d97706",
    "dark": "#78350f",
    "soft": "#fef3c7",
    "soft2": "#fde68a",
    "teal": "#0f766e",
    "teal_soft": "#ccfbf1",
    "blue": "#1d4ed8",
    "blue_soft": "#dbeafe",
    "ink": "#1f2937",
    "muted": "#6b7280",
    "line": "#d1d5db",
    "bg": "#ffffff",
}

FONT = 'font-family="Inter,system-ui,-apple-system,sans-serif"'

def wrap(uid, vb, body):
    return (
        f'<svg id="{uid}" viewBox="{vb}" width="100%" '
        f'xmlns="http://www.w3.org/2000/svg" {FONT} '
        f'style="display:block;max-width:100%;height:auto;background:{P["bg"]};">'
        f'{body}</svg>'
    )

def arrow_def(mid, color):
    return (
        f'<marker id="{mid}" viewBox="0 0 10 10" refX="8" refY="5" '
        f'markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
        f'<path d="M0,1 L10,5 L0,9 z" fill="{color}"/></marker>'
    )

def box(x, y, w, h, title, sub="", fill=None, stroke=None):
    fill = fill or P["soft"]
    stroke = stroke or P["accent"]
    t_y = y + (h / 2 - 5 if sub else h / 2 + 4)
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="7" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
    s += f'<text x="{x+w/2}" y="{t_y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="{P["ink"]}">{title}</text>'
    if sub:
        s += f'<text x="{x+w/2}" y="{y+h/2+11}" text-anchor="middle" font-size="9.5" fill="{P["muted"]}">{sub}</text>'
    return s

# 1. Concept Map
conceptMap = wrap("me_tm_cmap", "0 0 700 205", f"""
  <defs>{arrow_def("me_tm_cm_arr", P["accent"])}</defs>
  {box(255, 10, 190, 42, "Turbomachinery", "Energy transfer via rotor", P["dark"], P["dark"]).replace(P["ink"], "#fff").replace(P["muted"], P["soft2"])}
  <line x1="350" y1="52" x2="350" y2="74" stroke="{P['accent']}" stroke-width="1.6" marker-end="url(#me_tm_cm_arr)"/>
  {box(20, 78, 120, 46, "Impact of Jets", "Momentum eq.", P["soft"], P["accent"])}
  {box(155, 78, 125, 46, "Euler Equation", "Velocity triangles", P["soft"], P["accent"])}
  {box(295, 78, 115, 46, "Impulse", "Pelton wheel", P["teal_soft"], P["teal"])}
  {box(425, 78, 125, 46, "Reaction", "Francis &amp; Kaplan", P["teal_soft"], P["teal"])}
  {box(565, 78, 115, 46, "Pumps", "Centrifugal / Recip.", P["blue_soft"], P["blue"])}
  <line x1="80" y1="74" x2="622" y2="74" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="80" y1="74" x2="80" y2="78" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="217" y1="74" x2="217" y2="78" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="352" y1="74" x2="352" y2="78" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="487" y1="74" x2="487" y2="78" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="622" y1="74" x2="622" y2="78" stroke="{P['accent']}" stroke-width="1.3"/>
  <line x1="352" y1="124" x2="352" y2="146" stroke="{P['accent']}" stroke-width="1.4" marker-end="url(#me_tm_cm_arr)"/>
  <line x1="487" y1="124" x2="487" y2="146" stroke="{P['accent']}" stroke-width="1.4" marker-end="url(#me_tm_cm_arr)"/>
  <line x1="622" y1="124" x2="622" y2="146" stroke="{P['accent']}" stroke-width="1.4" marker-end="url(#me_tm_cm_arr)"/>
  {box(70, 148, 220, 44, "Degree of Reaction (R)", "R = 0 impulse · R = 0.5 symm.", "#f9fafb", P["line"])}
  {box(310, 148, 180, 44, "Cavitation &amp; NPSH", "Draft tube · σ &lt; σc", "#f9fafb", P["line"])}
  {box(510, 148, 170, 44, "Specific Speed (Ns)", "Similarity &amp; unit qty", "#f9fafb", P["line"])}
""")

# 2. Impact of Jet on Curved Vane
jetImpactFig = wrap("me_tm_jet", "0 0 360 190", f"""
  <defs>
    {arrow_def("me_tm_j_arr", P["blue"])}
    {arrow_def("me_tm_j_acc", P["accent"])}
  </defs>
  <rect x="8" y="8" width="344" height="174" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Nozzle & Jet -->
  <polygon points="22,82 54,88 54,102 22,108" fill="#e5e7eb" stroke="{P['ink']}" stroke-width="1.3"/>
  <line x1="54" y1="95" x2="155" y2="95" stroke="{P['blue']}" stroke-width="5" marker-end="url(#me_tm_j_arr)"/>
  <text x="102" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="{P['blue']}">Jet: V, a, ρ</text>
  <!-- Moving Curved Vane -->
  <path d="M168,95 Q215,40 285,55" fill="none" stroke="{P['dark']}" stroke-width="5" stroke-linecap="round"/>
  <path d="M168,95 Q215,150 285,135" fill="none" stroke="{P['dark']}" stroke-width="5" stroke-linecap="round"/>
  <line x1="168" y1="95" x2="215" y2="95" stroke="{P['accent']}" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#me_tm_j_acc)"/>
  <text x="195" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="{P['accent']}">u</text>
  <!-- Deflected jets -->
  <line x1="285" y1="55" x2="328" y2="38" stroke="{P['teal']}" stroke-width="2.5" marker-end="url(#me_tm_j_arr)"/>
  <line x1="285" y1="135" x2="328" y2="152" stroke="{P['teal']}" stroke-width="2.5" marker-end="url(#me_tm_j_arr)"/>
  <text x="305" y="28" text-anchor="middle" font-size="9.5" fill="{P['teal']}">θ deflection</text>
  <text x="180" y="170" text-anchor="middle" font-size="10" font-weight="600" fill="{P['ink']}">Fx = ρa(V−u)²(1 + cosφ)  [symm. vane, φ = exit angle]</text>
""")

# 3. General Velocity Triangle
velTriangleFig = wrap("me_tm_vtri", "0 0 360 190", f"""
  <defs>
    {arrow_def("me_tm_vt_b", P["blue"])}
    {arrow_def("me_tm_vt_a", P["accent"])}
    {arrow_def("me_tm_vt_t", P["teal"])}
  </defs>
  <rect x="8" y="8" width="344" height="174" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Base horizontal -->
  <line x1="40" y1="145" x2="320" y2="145" stroke="{P['line']}" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- V (absolute) -->
  <line x1="40" y1="145" x2="215" y2="45" stroke="{P['blue']}" stroke-width="2.6" marker-end="url(#me_tm_vt_b)"/>
  <text x="112" y="86" font-size="11.5" font-weight="700" fill="{P['blue']}">V (abs.)</text>
  <!-- u (blade) -->
  <line x1="40" y1="145" x2="135" y2="145" stroke="{P['accent']}" stroke-width="2.6" marker-end="url(#me_tm_vt_a)"/>
  <text x="87" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="{P['accent']}">u</text>
  <!-- Vr (relative) -->
  <line x1="135" y1="145" x2="215" y2="45" stroke="{P['teal']}" stroke-width="2.4" marker-end="url(#me_tm_vt_t)"/>
  <text x="188" y="102" font-size="11" font-weight="700" fill="{P['teal']}">Vr</text>
  <!-- Vf (flow) -->
  <line x1="215" y1="45" x2="215" y2="145" stroke="{P['ink']}" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="225" y="98" font-size="11" font-weight="700" fill="{P['ink']}">Vf</text>
  <!-- Vw (whirl) -->
  <line x1="40" y1="168" x2="215" y2="168" stroke="{P['dark']}" stroke-width="1.5"/>
  <text x="128" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="{P['dark']}">Vw = V cos α</text>
  <!-- Angles -->
  <path d="M72,145 A32,32 0 0,0 64,130" fill="none" stroke="{P['blue']}" stroke-width="1.4"/>
  <text x="77" y="138" font-size="10.5" fill="{P['blue']}">α</text>
  <path d="M162,145 A27,27 0 0,0 153,124" fill="none" stroke="{P['teal']}" stroke-width="1.4"/>
  <text x="166" y="135" font-size="10.5" fill="{P['teal']}">β</text>
  <!-- Legend -->
  <text x="285" y="65" text-anchor="middle" font-size="10" fill="{P['ink']}" font-weight="600">Vf = V sin α</text>
  <text x="285" y="81" text-anchor="middle" font-size="10" fill="{P['ink']}" font-weight="600">= Vr sin β</text>
  <text x="285" y="102" text-anchor="middle" font-size="9.5" fill="{P['muted']}">Vw = u + Vr cos β</text>
""")

# 4. Pelton Wheel Bucket
peltonFig = wrap("me_tm_pelton", "0 0 360 175", f"""
  <defs>{arrow_def("me_tm_p_arr", P["accent"])}</defs>
  <rect x="8" y="8" width="344" height="159" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Double hemispherical cup -->
  <path d="M180,88 C180,45 235,30 265,45" fill="none" stroke="{P['dark']}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M180,88 C180,131 235,146 265,131" fill="none" stroke="{P['dark']}" stroke-width="4.5" stroke-linecap="round"/>
  <!-- Splitter -->
  <polygon points="168,88 184,82 184,94" fill="{P['dark']}"/>
  <!-- Jet -->
  <line x1="25" y1="88" x2="164" y2="88" stroke="{P['blue']}" stroke-width="5"/>
  <text x="90" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="{P['blue']}">V1 = Cv√(2gH)</text>
  <!-- Bucket speed -->
  <line x1="180" y1="88" x2="225" y2="88" stroke="{P['accent']}" stroke-width="2" stroke-dasharray="3,3" marker-end="url(#me_tm_p_arr)"/>
  <text x="205" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="{P['accent']}">u</text>
  <!-- Exit deflection -->
  <line x1="265" y1="45" x2="225" y2="28" stroke="{P['teal']}" stroke-width="2.2" marker-end="url(#me_tm_p_arr)"/>
  <line x1="265" y1="131" x2="225" y2="148" stroke="{P['teal']}" stroke-width="2.2" marker-end="url(#me_tm_p_arr)"/>
  <text x="288" y="42" font-size="9.5" fill="{P['teal']}">160°–165°</text>
  <text x="288" y="54" font-size="9" fill="{P['muted']}">φ ≈ 15°–20°</text>
  <text x="180" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="{P['ink']}">η_max = (1 + k cosφ)/2  at  u = V1/2</text>
""")

# 5. Francis Reaction Turbine + Draft Tube
francisFig = wrap("me_tm_francis", "0 0 360 190", f"""
  <defs>{arrow_def("me_tm_fr_arr", P["blue"])}</defs>
  <rect x="8" y="8" width="344" height="174" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Spiral casing -->
  <ellipse cx="170" cy="66" rx="108" ry="40" fill="none" stroke="{P['dark']}" stroke-width="2.2"/>
  <ellipse cx="170" cy="66" rx="68" ry="26" fill="{P['soft']}" stroke="{P['accent']}" stroke-width="1.6"/>
  <!-- Runner -->
  <rect x="130" y="52" width="80" height="28" rx="4" fill="{P['teal_soft']}" stroke="{P['teal']}" stroke-width="1.6"/>
  <text x="170" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="{P['teal']}">Runner</text>
  <!-- Inlet arrow -->
  <line x1="30" y1="66" x2="62" y2="66" stroke="{P['blue']}" stroke-width="2.8" marker-end="url(#me_tm_fr_arr)"/>
  <text x="45" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="{P['blue']}">Inlet</text>
  <!-- Draft tube (diverging) -->
  <polygon points="145,80 195,80 220,152 120,152" fill="{P['blue_soft']}" stroke="{P['blue']}" stroke-width="1.6"/>
  <text x="170" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="{P['blue']}">Draft Tube</text>
  <text x="170" y="132" text-anchor="middle" font-size="9" fill="{P['ink']}">KE → Pressure</text>
  <!-- Tailrace -->
  <line x1="85" y1="152" x2="255" y2="152" stroke="{P['teal']}" stroke-width="2"/>
  <text x="170" y="168" text-anchor="middle" font-size="9.5" fill="{P['muted']}">Tailrace · Hs = vertical height above tailrace</text>
  <!-- Labels -->
  <text x="295" y="58" text-anchor="middle" font-size="9.5" fill="{P['ink']}" font-weight="600">Guide vanes</text>
  <text x="295" y="72" text-anchor="middle" font-size="9" fill="{P['muted']}">(Spiral casing)</text>
""")

# 6. Centrifugal Pump Impeller Vane Angles
centrifugalPumpFig = wrap("me_tm_cpump", "0 0 360 175", f"""
  <rect x="8" y="8" width="344" height="159" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Outer/inner circles -->
  <circle cx="110" cy="88" r="56" fill="{P['soft']}" stroke="{P['dark']}" stroke-width="1.8"/>
  <circle cx="110" cy="88" r="20" fill="#fff" stroke="{P['dark']}" stroke-width="1.5"/>
  <!-- Backward curved vane -->
  <path d="M126,76 Q140,62 152,50" fill="none" stroke="{P['teal']}" stroke-width="2.5"/>
  <!-- Radial vane -->
  <line x1="130" y1="88" x2="166" y2="88" stroke="{P['blue']}" stroke-width="2.5"/>
  <!-- Forward curved vane -->
  <path d="M126,100 Q145,108 156,122" fill="none" stroke="{P['accent']}" stroke-width="2.5"/>
  <text x="110" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="{P['ink']}">Impeller Vane Types (β2)</text>
  <!-- Mini H-Q chart on right -->
  <line x1="210" y1="132" x2="332" y2="132" stroke="{P['ink']}" stroke-width="1.4"/>
  <line x1="210" y1="132" x2="210" y2="30" stroke="{P['ink']}" stroke-width="1.4"/>
  <text x="272" y="146" text-anchor="middle" font-size="9.5" fill="{P['ink']}">Discharge Q</text>
  <text x="199" y="82" text-anchor="middle" font-size="9.5" fill="{P['ink']}" transform="rotate(-90 199 82)">Head H</text>
  <!-- Curves -->
  <path d="M210,82 Q270,80 326,118" fill="none" stroke="{P['teal']}" stroke-width="2.2"/>
  <line x1="210" y1="82" x2="326" y2="82" stroke="{P['blue']}" stroke-width="2" stroke-dasharray="4,3"/>
  <path d="M210,82 Q270,68 326,42" fill="none" stroke="{P['accent']}" stroke-width="2.2"/>
  <text x="288" y="42" font-size="9" font-weight="700" fill="{P['accent']}">Forward (β2&gt;90°)</text>
  <text x="288" y="76" font-size="9" font-weight="700" fill="{P['blue']}">Radial (β2=90°)</text>
  <text x="288" y="124" font-size="9" font-weight="700" fill="{P['teal']}">Backward (β2&lt;90°)</text>
""")

# 7. Pump Operating Point (Pump vs System Curve)
pumpCurveFig = wrap("me_tm_pcurve", "0 0 360 175", f"""
  <rect x="8" y="8" width="344" height="159" rx="8" fill="#fafaf9" stroke="{P['line']}" stroke-width="1"/>
  <!-- Axes -->
  <line x1="48" y1="140" x2="332" y2="140" stroke="{P['ink']}" stroke-width="1.6"/>
  <line x1="48" y1="140" x2="48" y2="24" stroke="{P['ink']}" stroke-width="1.6"/>
  <text x="190" y="158" text-anchor="middle" font-size="10.5" font-weight="600" fill="{P['ink']}">Discharge Q</text>
  <text x="24" y="82" text-anchor="middle" font-size="10.5" font-weight="600" fill="{P['ink']}" transform="rotate(-90 24 82)">Head H</text>
  <!-- Single pump curve -->
  <path d="M48,58 Q145,62 248,132" fill="none" stroke="{P['accent']}" stroke-width="2.4"/>
  <!-- Parallel (2Q, same H) -->
  <path d="M48,58 Q185,60 320,118" fill="none" stroke="{P['teal']}" stroke-width="1.9" stroke-dasharray="5,3"/>
  <!-- Series (same Q, 2H) -->
  <path d="M48,28 Q130,36 220,126" fill="none" stroke="{P['blue']}" stroke-width="1.9" stroke-dasharray="5,3"/>
  <!-- System curve -->
  <path d="M48,118 Q155,112 290,32" fill="none" stroke="{P['ink']}" stroke-width="2.2"/>
  <!-- Operating point -->
  <circle cx="176" cy="88" r="4.5" fill="{P['dark']}"/>
  <text x="176" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="{P['dark']}">Op. Pt</text>
  <!-- Labels -->
  <text x="295" y="34" font-size="9" font-weight="700" fill="{P['ink']}">System</text>
  <text x="295" y="110" font-size="9" font-weight="700" fill="{P['teal']}">Parallel</text>
  <text x="115" y="34" font-size="9" font-weight="700" fill="{P['blue']}">Series</text>
  <text x="86" y="74" font-size="9" font-weight="700" fill="{P['accent']}">1 Pump</text>
""")

figs = {
    "conceptMap": conceptMap,
    "jetImpactFig": jetImpactFig,
    "velTriangleFig": velTriangleFig,
    "peltonFig": peltonFig,
    "francisFig": francisFig,
    "centrifugalPumpFig": centrifugalPumpFig,
    "pumpCurveFig": pumpCurveFig,
}

lines = [f"export const {k} = {json.dumps(v)};" for k, v in figs.items()]
OUT.write_text("\n\n".join(lines) + "\n", encoding="utf-8")
print(f"Wrote {len(figs)} SVG figures to {OUT}")
