#!/usr/bin/env python3
"""Generate clean, zoom-proof SVG diagrams for GATE ME Production Engineering."""
import json
from pathlib import Path

OUT = Path(__file__).parent / "sheets" / "gate_me" / "figs" / "me-me-production-engineering.mjs"
OUT.parent.mkdir(parents=True, exist_ok=True)

# Copper accent palette matching theme='copper'
ACC = "#b45309"      # copper 700
ACC_L = "#f59e0b"    # amber 500
ACC_BG = "#fef3c7"   # amber 100
SLATE = "#1e293b"
MUTED = "#475569"
GRID = "#e2e8f0"
BLUE = "#0369a1"
BLUE_BG = "#e0f2fe"
GREEN = "#15803d"
GREEN_BG = "#dcfce7"
RED = "#b91c1c"


def svg_wrap(w, h, body, label="diagram"):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'width="100%" role="img" aria-label="{label}" '
        f'style="font-family:Inter,system-ui,sans-serif;display:block;max-width:100%;height:auto;">'
        f'{body}</svg>'
    )


def concept_map():
    w, h = 760, 215
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="10" fill="#fffaf5" stroke="{GRID}" stroke-width="1"/>
    <!-- Center hub -->
    <rect x="295" y="16" width="170" height="36" rx="8" fill="{ACC}" />
    <text x="380" y="39" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Production Engineering</text>
    <!-- Connectors -->
    <g stroke="{ACC}" stroke-width="1.5" fill="none">
      <path d="M380 52 V68 H70 V84"/>
      <path d="M380 68 H225 V84"/>
      <path d="M380 68 H380 V84"/>
      <path d="M380 68 H535 V84"/>
      <path d="M380 68 H690 V84"/>
    </g>
    <!-- 5 Pillars -->
    <g font-size="10.5">
      <rect x="12" y="84" width="116" height="58" rx="6" fill="#fff" stroke="{ACC}" stroke-width="1.3"/>
      <text x="70" y="102" text-anchor="middle" font-weight="700" fill="{SLATE}">Materials</text>
      <text x="70" y="117" text-anchor="middle" fill="{MUTED}">Fe–C, TTT</text>
      <text x="70" y="131" text-anchor="middle" fill="{MUTED}">Heat Treat</text>

      <rect x="167" y="84" width="116" height="58" rx="6" fill="#fff" stroke="{ACC}" stroke-width="1.3"/>
      <text x="225" y="102" text-anchor="middle" font-weight="700" fill="{SLATE}">Casting</text>
      <text x="225" y="117" text-anchor="middle" fill="{MUTED}">Gating, Riser</text>
      <text x="225" y="131" text-anchor="middle" fill="{MUTED}">Chvorinov</text>

      <rect x="322" y="84" width="116" height="58" rx="6" fill="#fff" stroke="{ACC}" stroke-width="1.3"/>
      <text x="380" y="102" text-anchor="middle" font-weight="700" fill="{SLATE}">Forming</text>
      <text x="380" y="117" text-anchor="middle" fill="{MUTED}">Roll, Forging</text>
      <text x="380" y="131" text-anchor="middle" fill="{MUTED}">Sheet Metal</text>

      <rect x="477" y="84" width="116" height="58" rx="6" fill="#fff" stroke="{ACC}" stroke-width="1.3"/>
      <text x="535" y="102" text-anchor="middle" font-weight="700" fill="{SLATE}">Welding (38%)</text>
      <text x="535" y="117" text-anchor="middle" fill="{MUTED}">Arc, V–I, MIG</text>
      <text x="535" y="131" text-anchor="middle" fill="{MUTED}">Spot, Solid-st.</text>

      <rect x="632" y="84" width="116" height="58" rx="6" fill="#fff" stroke="{ACC}" stroke-width="1.3"/>
      <text x="690" y="102" text-anchor="middle" font-weight="700" fill="{SLATE}">Machining</text>
      <text x="690" y="117" text-anchor="middle" fill="{MUTED}">Merchant, Tool</text>
      <text x="690" y="131" text-anchor="middle" fill="{MUTED}">NTM, CNC</text>
    </g>
    <!-- Bottom key equations bar -->
    <rect x="12" y="158" width="736" height="44" rx="6" fill="{ACC_BG}" stroke="#fcd34d" stroke-width="1"/>
    <text x="380" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="{ACC}">Core NAT Engines</text>
    <text x="380" y="192" text-anchor="middle" font-size="10" fill="{SLATE}">Chvorinov: t = C(V/A)²  ·  Roll Draft: Δhₘₐₓ = μ²R  ·  Merchant: 2φ + β − α = 90°  ·  Taylor: VTⁿ = C  ·  Heat: H = ηVI/v</text>
    '''
    return svg_wrap(w, h, body, "Production Engineering Concept Map")


def iron_carbon_diagram():
    w, h = 420, 230
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <!-- Axes -->
    <line x1="55" y1="25" x2="55" y2="195" stroke="{SLATE}" stroke-width="1.5"/>
    <line x1="55" y1="195" x2="395" y2="195" stroke="{SLATE}" stroke-width="1.5"/>
    <text x="20" y="115" transform="rotate(-90 20 115)" text-anchor="middle" font-size="10" fill="{SLATE}" font-weight="600">Temp (°C)</text>
    <text x="225" y="218" text-anchor="middle" font-size="10" fill="{SLATE}" font-weight="600">Weight % Carbon (Fe – Fe₃C)</text>
    <!-- Grid & ticks -->
    <g font-size="9" fill="{MUTED}">
      <text x="48" y="198" text-anchor="end">400</text>
      <text x="48" y="142" text-anchor="end">727</text>
      <text x="48" y="92" text-anchor="end">1147</text>
      <text x="48" y="42" text-anchor="end">1538</text>
      <text x="55" y="207" text-anchor="middle">0</text>
      <text x="108" y="207" text-anchor="middle">0.8</text>
      <text x="180" y="207" text-anchor="middle">2.1</text>
      <text x="292" y="207" text-anchor="middle">4.3</text>
      <text x="380" y="207" text-anchor="middle">6.67</text>
    </g>
    <!-- Phase boundaries -->
    <path d="M55 40 Q150 65 292 88 L380 45" fill="none" stroke="{RED}" stroke-width="1.8"/>
    <path d="M55 40 L108 139 L180 88 L380 88" fill="none" stroke="{ACC}" stroke-width="1.6"/>
    <line x1="55" y1="139" x2="380" y2="139" stroke="{BLUE}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="180" y1="88" x2="180" y2="195" stroke="{MUTED}" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Key points -->
    <circle cx="108" cy="139" r="3.5" fill="{BLUE}"/>
    <circle cx="292" cy="88" r="3.5" fill="{RED}"/>
    <!-- Labels -->
    <text x="108" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="{BLUE}">Eutectoid</text>
    <text x="292" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="{RED}">Eutectic (L → γ+Fe₃C)</text>
    <text x="200" y="45" text-anchor="middle" font-size="9.5" font-weight="600" fill="{SLATE}">Liquid (L)</text>
    <text x="108" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="{ACC}">γ (Austenite)</text>
    <text x="115" y="170" text-anchor="middle" font-size="9" fill="{SLATE}">α + Pearlite</text>
    <text x="285" y="118" text-anchor="middle" font-size="8.5" fill="{SLATE}">γ + Fe₃C + Ledeburite</text>
    <text x="285" y="170" text-anchor="middle" font-size="9" fill="{SLATE}">Pearlite + Fe₃C</text>
    '''
    return svg_wrap(w, h, body, "Iron-Carbon Phase Diagram")


def gating_system():
    w, h = 440, 210
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <!-- Sand mold block -->
    <rect x="20" y="50" width="400" height="145" rx="4" fill="#f5efe6" stroke="#a8a29e" stroke-width="1.2"/>
    <!-- Parting line -->
    <line x1="20" y1="120" x2="420" y2="120" stroke="#78716c" stroke-width="1" stroke-dasharray="5 3"/>
    <text x="412" y="116" text-anchor="end" font-size="8" fill="{MUTED}">Parting Line</text>
    <!-- Pouring basin & Sprue & Runner & Gate & Cavity & Riser -->
    <path d="M55 32 L105 32 L98 52 L84 52 L78 148 L215 148 L215 100 L310 100 L310 148 L215 148" fill="{ACC_BG}" stroke="{ACC}" stroke-width="1.8"/>
    <rect x="215" y="100" width="95" height="58" fill="#fed7aa" stroke="{ACC}" stroke-width="1.8"/>
    <!-- Riser -->
    <rect x="335" y="38" width="40" height="82" fill="#fed7aa" stroke="{ACC}" stroke-width="1.8"/>
    <rect x="310" y="132" width="25" height="14" fill="#fed7aa" stroke="{ACC}" stroke-width="1.4"/>
    <!-- Core -->
    <rect x="242" y="118" width="40" height="22" fill="#cbd5e1" stroke="{SLATE}" stroke-width="1.2"/>
    <text x="262" y="132" text-anchor="middle" font-size="8.5" font-weight="700" fill="{SLATE}">Core</text>
    <!-- Chill -->
    <rect x="215" y="158" width="95" height="8" fill="#475569"/>
    <!-- Labels -->
    <g font-size="8.5" font-weight="600" fill="{SLATE}">
      <text x="80" y="24" text-anchor="middle">Pouring Basin</text>
      <text x="115" y="96">Sprue</text>
      <text x="148" y="165" text-anchor="middle">Runner</text>
      <text x="200" y="140" text-anchor="end">Gate</text>
      <text x="262" y="93" text-anchor="middle">Mold Cavity</text>
      <text x="355" y="30" text-anchor="middle">Riser</text>
      <text x="262" y="180" text-anchor="middle" fill="{MUTED}">Metal Chill</text>
      <text x="36" y="72" fill="{MUTED}">Cope</text>
      <text x="36" y="145" fill="{MUTED}">Drag</text>
    </g>
    '''
    return svg_wrap(w, h, body, "Sand Casting Mold and Gating System")


def rolling_geom():
    w, h = 420, 200
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <!-- Upper & lower rolls -->
    <circle cx="210" cy="40" r="46" fill="{BLUE_BG}" stroke="{BLUE}" stroke-width="1.8"/>
    <circle cx="210" cy="160" r="46" fill="{BLUE_BG}" stroke="{BLUE}" stroke-width="1.8"/>
    <!-- Workpiece entering (left) & exiting (right) -->
    <path d="M40 70 L178 70 Q196 86 210 86 L375 86 L375 114 L210 114 Q196 114 178 130 L40 130 Z" fill="{ACC_BG}" stroke="{ACC}" stroke-width="1.8"/>
    <!-- Roll centers -->
    <circle cx="210" cy="40" r="2.5" fill="{BLUE}"/>
    <circle cx="210" cy="160" r="2.5" fill="{BLUE}"/>
    <!-- Bite angle & projected length lines -->
    <line x1="210" y1="40" x2="178" y2="70" stroke="{RED}" stroke-width="1.4"/>
    <line x1="210" y1="40" x2="210" y2="86" stroke="{MUTED}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="178" y1="150" x2="210" y2="150" stroke="{GREEN}" stroke-width="1.5"/>
    <line x1="178" y1="130" x2="178" y2="156" stroke="{GREEN}" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="210" y1="114" x2="210" y2="156" stroke="{GREEN}" stroke-width="1" stroke-dasharray="2 2"/>
    <!-- Dimension labels -->
    <g font-size="9.5" font-weight="600" fill="{SLATE}">
      <text x="68" y="103" text-anchor="middle">h₀</text>
      <text x="345" y="103" text-anchor="middle">h<tspan dy="2" font-size="7">f</tspan></text>
      <text x="218" y="54" fill="{BLUE}">R</text>
      <text x="195" y="66" fill="{RED}" font-size="9">α</text>
      <text x="194" y="168" text-anchor="middle" fill="{GREEN}" font-size="9">Lₚ = √(RΔh)</text>
      <text x="108" y="103" text-anchor="middle" fill="{ACC}">→ V₀</text>
      <text x="305" y="103" text-anchor="middle" fill="{ACC}">→ V<tspan dy="2" font-size="7">f</tspan></text>
      <text x="210" y="190" text-anchor="middle" font-size="9" fill="{MUTED}">Draft Δh = h₀ − h<tspan dy="2" font-size="6.5">f</tspan><tspan dy="-2"> ≤ μ²R</tspan></text>
    </g>
    '''
    return svg_wrap(w, h, body, "Rolling Mill Bite Geometry")


def merchant_circle():
    w, h = 420, 225
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <defs>
      <marker id="me_pe_arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 z" fill="{SLATE}"/>
      </marker>
    </defs>
    <!-- Merchant circle centered at (210, 110), r = 72 -->
    <circle cx="210" cy="110" r="72" fill="none" stroke="{ACC_L}" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- Diameter R from (138,110) to (282,110) slightly tilted -->
    <line x1="138" y1="110" x2="279" y2="91" stroke="{RED}" stroke-width="2" marker-end="url(#me_pe_arr)"/>
    <text x="208" y="92" font-size="10" font-weight="700" fill="{RED}">R (Resultant)</text>
    <!-- Fc (horizontal) & Ft (vertical) -->
    <line x1="138" y1="110" x2="281" y2="110" stroke="{SLATE}" stroke-width="1.6" marker-end="url(#me_pe_arr)"/>
    <line x1="281" y1="110" x2="281" y2="93" stroke="{SLATE}" stroke-width="1.6" marker-end="url(#me_pe_arr)"/>
    <text x="215" y="126" font-size="9.5" font-weight="700" fill="{SLATE}">F<tspan dy="2" font-size="7">c</tspan><tspan dy="-2"> (Cutting)</tspan></text>
    <text x="288" y="104" font-size="9.5" font-weight="700" fill="{SLATE}">F<tspan dy="2" font-size="7">t</tspan></text>
    <!-- Fs & Fn (shear plane angle φ) -->
    <line x1="138" y1="110" x2="232" y2="42" stroke="{BLUE}" stroke-width="1.6" marker-end="url(#me_pe_arr)"/>
    <line x1="232" y1="42" x2="278" y2="89" stroke="{BLUE}" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="172" y="64" font-size="9.5" font-weight="700" fill="{BLUE}">F<tspan dy="2" font-size="7">s</tspan></text>
    <text x="262" y="64" font-size="9.5" font-weight="700" fill="{BLUE}">F<tspan dy="2" font-size="7">n</tspan></text>
    <!-- F & N (rake angle α) -->
    <line x1="138" y1="110" x2="225" y2="178" stroke="{GREEN}" stroke-width="1.6" marker-end="url(#me_pe_arr)"/>
    <line x1="225" y1="178" x2="280" y2="92" stroke="{GREEN}" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="170" y="158" font-size="9.5" font-weight="700" fill="{GREEN}">N</text>
    <text x="260" y="152" font-size="9.5" font-weight="700" fill="{GREEN}">F (Friction)</text>
    <!-- Footer caption -->
    <text x="210" y="210" text-anchor="middle" font-size="9.5" font-weight="600" fill="{MUTED}">F = F<tspan dy="2" font-size="6.5">c</tspan><tspan dy="-2"> sinα + F</tspan><tspan dy="2" font-size="6.5">t</tspan><tspan dy="-2"> cosα  ·  F</tspan><tspan dy="2" font-size="6.5">s</tspan><tspan dy="-2"> = F</tspan><tspan dy="2" font-size="6.5">c</tspan><tspan dy="-2"> cosφ − F</tspan><tspan dy="2" font-size="6.5">t</tspan><tspan dy="-2"> sinφ  ·  tanβ = F/N = μ</tspan></text>
    '''
    return svg_wrap(w, h, body, "Merchant Circle Force Diagram")


def arc_welding_vi():
    w, h = 420, 200
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <!-- Axes -->
    <line x1="55" y1="22" x2="55" y2="168" stroke="{SLATE}" stroke-width="1.5"/>
    <line x1="55" y1="168" x2="390" y2="168" stroke="{SLATE}" stroke-width="1.5"/>
    <text x="22" y="95" transform="rotate(-90 22 95)" text-anchor="middle" font-size="10" font-weight="600" fill="{SLATE}">Voltage (V)</text>
    <text x="222" y="189" text-anchor="middle" font-size="10" font-weight="600" fill="{SLATE}">Current (I)</text>
    <!-- Constant Current (Drooping) -->
    <path d="M55 38 Q225 45 268 168" fill="none" stroke="{ACC}" stroke-width="2"/>
    <text x="120" y="55" font-size="9" font-weight="700" fill="{ACC}">CC (Drooping) — SMAW/TIG</text>
    <!-- Constant Voltage (Flat) -->
    <line x1="55" y1="108" x2="375" y2="118" stroke="{BLUE}" stroke-width="2"/>
    <text x="380" y="148" text-anchor="end" font-size="9" font-weight="700" fill="{BLUE}">CV (Flat) — MIG/SAW</text>
    <!-- Arc curves V = a + bL -->
    <path d="M90 142 Q195 108 320 96" fill="none" stroke="{GREEN}" stroke-width="1.6"/>
    <path d="M90 120 Q195 86 320 74" fill="none" stroke="{GREEN}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="325" y="76" font-size="8.5" fill="{GREEN}" font-weight="600">Arc (L+ΔL)</text>
    <text x="325" y="98" font-size="8.5" fill="{GREEN}" font-weight="600">Arc (L)</text>
    <!-- Operating points -->
    <circle cx="242" cy="113" r="4" fill="{RED}"/>
    <text x="250" y="130" font-size="8.5" font-weight="700" fill="{RED}">Operating Pt</text>
    <text x="50" y="42" text-anchor="end" font-size="8.5" fill="{MUTED}">V₀</text>
    <text x="268" y="180" text-anchor="middle" font-size="8.5" fill="{MUTED}">I<tspan dy="2" font-size="6.5">sc</tspan></text>
    '''
    return svg_wrap(w, h, body, "Arc Welding V-I Characteristic")


def blanking_clearance():
    w, h = 420, 185
    body = f'''
    <rect x="0" y="0" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{GRID}" stroke-width="1"/>
    <!-- Punch -->
    <rect x="145" y="25" width="130" height="65" fill="{BLUE_BG}" stroke="{BLUE}" stroke-width="1.8"/>
    <text x="210" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="{BLUE}">Punch</text>
    <!-- Sheet metal -->
    <rect x="40" y="92" width="340" height="22" fill="{ACC_BG}" stroke="{ACC}" stroke-width="1.6"/>
    <text x="90" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="{SLATE}">Sheet (t)</text>
    <!-- Die blocks -->
    <rect x="40" y="114" width="95" height="45" fill="#cbd5e1" stroke="{SLATE}" stroke-width="1.5"/>
    <rect x="285" y="114" width="95" height="45" fill="#cbd5e1" stroke="{SLATE}" stroke-width="1.5"/>
    <text x="87" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="{SLATE}">Die</text>
    <text x="332" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="{SLATE}">Die</text>
    <!-- Clearance arrows -->
    <line x1="135" y1="88" x2="145" y2="88" stroke="{RED}" stroke-width="1.8"/>
    <text x="140" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="{RED}">c</text>
    <line x1="275" y1="88" x2="285" y2="88" stroke="{RED}" stroke-width="1.8"/>
    <text x="280" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="{RED}">c</text>
    <!-- Bottom note -->
    <text x="210" y="175" text-anchor="middle" font-size="9" font-weight="600" fill="{MUTED}">Blanking: Die = D, Punch = D − 2c  ·  Punching: Punch = D, Die = D + 2c</text>
    '''
    return svg_wrap(w, h, body, "Blanking and Punching Die Clearance")


def main():
    figs = {
        "conceptMap": concept_map(),
        "ironCarbonDiagram": iron_carbon_diagram(),
        "gatingSystem": gating_system(),
        "rollingGeom": rolling_geom(),
        "merchantCircle": merchant_circle(),
        "arcWeldingVI": arc_welding_vi(),
        "blankingClearance": blanking_clearance(),
    }
    lines = ["// Auto-generated by tools/notes/gen_gate_me_pe_figs.py\n"]
    for k, v in figs.items():
        lines.append(f"export const {k} = {json.dumps(v)};\n")
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {len(figs)} SVGs to {OUT}")


if __name__ == "__main__":
    main()
