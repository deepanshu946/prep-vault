#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE EC: Electronic Devices (ec/electronic-devices)."""
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import matplotlib
matplotlib.use('Agg')
matplotlib.rcParams['svg.fonttype'] = 'none'
import matplotlib.pyplot as plt
import numpy as np

import schemdraw.elements as elm
from flowfig import FlowSpec
from circuitfig import make_drawing, drawing_to_svg

THEME = 'teal'
ACC = '#0F7480'
DARK = '#0A4F58'
SOFT = '#DEF0F2'
ACC2 = '#23508A'
SOFT2 = '#E4ECF6'
TRAP = '#B03A5B'
TRAP_SOFT = '#F9E4EA'
AMBER = '#B4570F'
AMBER_SOFT = '#FBEBDB'
MUTED = '#5A6572'
INK = '#1E242B'


def uniquify_svg_ids(svg_text: str, prefix: str) -> str:
    """Prefix all id='...' and url(#...) / href='#...' references so multiple SVGs never collide."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg_text))
    for oid in ids:
        nid = f'{prefix}_{oid}'
        svg_text = svg_text.replace(f'id="{oid}"', f'id="{nid}"')
        svg_text = svg_text.replace(f'url(#{oid})', f'url(#{nid})')
        svg_text = svg_text.replace(f'href="#{oid}"', f'href="#{nid}"')
    return svg_text


def mpl_to_svg(fig, aria_label: str, prefix: str, kind: str = 'plot') -> str:
    buf = io.StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', pad_inches=0.08, transparent=True)
    plt.close(fig)
    raw = buf.getvalue()
    raw = re.sub(r'<\?xml[^>]*\?>\s*', '', raw)
    raw = re.sub(r'<!DOCTYPE[^>]*>\s*', '', raw)
    raw = re.sub(r'\s+width="[^"]*"', '', raw, count=1)
    raw = re.sub(r'\s+height="[^"]*"', '', raw, count=1)
    raw = raw.replace('<svg ', f'<svg role="img" aria-label="{aria_label}" data-kind="{kind}" ', 1)
    return uniquify_svg_ids(raw, prefix)


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('SP', 'Semiconductor Physics\nBands · Carriers · Drift/Diff\n(44 PYQs)', highlight=True)
    f.node('PN', 'PN Junction & Diodes\nDepletion · I-V · Zener\n(48 PYQs)')
    f.node('BJT', 'BJT\nActive/Sat · Early Effect\n(27 PYQs)')
    f.node('MOS', 'MOSFET & MOS Cap\nC-V · Triode/Sat · λ\n(54 PYQs)')
    f.node('OPTO', 'Optoelectronics\nLED · Photodiode · Solar\nDirect Eg → λ')
    f.edge('SP', 'PN', 'built-in Vbi')
    f.edge('SP', 'OPTO', 'hν ≥ Eg')
    f.edge('PN', 'BJT', '2 back-to-back')
    f.edge('PN', 'MOS', 'depletion W')
    f.edge('BJT', 'MOS', 'vs Gm / ro')
    svg = f.to_svg(aria_label='Electronic Devices concept map connecting semiconductor physics, diodes, BJT, MOSFET, and optoelectronics')
    return uniquify_svg_ids(svg, 'edc_map')


def make_energy_band() -> str:
    fig, axes = plt.subplots(1, 3, figsize=(7.6, 2.3), sharey=True)
    titles = ['Intrinsic', 'n-type (Nd ≫ ni)', 'p-type (Na ≫ ni)']
    ef_levels = [0.0, 0.40, -0.40]
    colors = [MUTED, ACC, TRAP]

    for ax, title, ef, col in zip(axes, titles, ef_levels, colors):
        ax.set_xlim(0, 10)
        ax.set_ylim(-0.95, 0.95)
        ax.axhspan(0.55, 0.90, color=SOFT2, alpha=0.8)
        ax.axhspan(-0.90, -0.55, color=SOFT, alpha=0.8)
        ax.plot([0, 10], [0.55, 0.55], color=ACC2, lw=1.8)
        ax.plot([0, 10], [-0.55, -0.55], color=DARK, lw=1.8)
        ax.plot([0, 10], [0.0, 0.0], color=MUTED, lw=1.0, ls=':')
        ax.plot([0, 10], [ef, ef], color=col, lw=1.8, ls='--')
        ax.text(0.4, 0.72, 'Conduction Band (Ec)', fontsize=6.5, color=ACC2, fontweight='bold', va='center')
        ax.text(0.4, -0.72, 'Valence Band (Ev)', fontsize=6.5, color=DARK, fontweight='bold', va='center')
        if ef == 0.0:
            ax.text(9.6, 0.04, 'Ei = EF', fontsize=7.0, color=col, fontweight='bold', ha='right', va='bottom')
        else:
            ax.text(9.6, 0.03, 'Ei', fontsize=6.8, color=MUTED, ha='right', va='bottom')
            ax.text(9.6, ef + (0.04 if ef >= 0 else -0.04), 'EF', fontsize=7.2, color=col,
                    fontweight='bold', ha='right', va='bottom' if ef >= 0 else 'top')
        ax.set_title(title, fontsize=7.8, fontweight='bold', color=INK, pad=4)
        ax.set_xticks([])
        ax.set_yticks([])
        for s in ['top', 'right', 'bottom', 'left']:
            ax.spines[s].set_color('#CBD5E1')

    # Eg arrow on first plot
    axes[0].annotate('', xy=(2.0, 0.55), xytext=(2.0, -0.55),
                     arrowprops=dict(arrowstyle='<->', color=INK, lw=1.1))
    axes[0].text(2.3, 0.0, 'Eg', fontsize=7.2, fontweight='bold', color=INK, va='center')
    axes[0].set_ylabel('Energy (E)', fontsize=7.5, color=INK)
    fig.subplots_adjust(wspace=0.08)
    return mpl_to_svg(fig, 'Energy band diagrams for intrinsic, n-type, and p-type semiconductors', 'edc_band', 'schematic')


def make_pn_junction_band() -> str:
    fig, axes = plt.subplots(1, 2, figsize=(7.2, 2.35), sharey=True)
    x = np.linspace(-3, 3, 200)
    # Smooth step for band bending
    step = 0.5 * (1 + np.tanh(x * 1.8))

    # Left: Equilibrium
    ax = axes[0]
    ec = 0.85 - 0.55 * step
    ev = ec - 0.65
    ax.plot(x, ec, color=ACC2, lw=1.8, label='Ec')
    ax.plot(x, ev, color=DARK, lw=1.8, label='Ev')
    ax.plot([-3, 3], [0.22, 0.22], color=TRAP, lw=1.4, ls='--', label='EF')
    ax.annotate('', xy=(2.2, 0.85), xytext=(2.2, 0.30),
                arrowprops=dict(arrowstyle='<->', color=INK, lw=1.0))
    ax.text(2.05, 0.58, 'qVbi', fontsize=7, color=INK, ha='right', va='center', fontweight='bold')
    ax.axvspan(-0.85, 0.85, color=SOFT, alpha=0.55)
    ax.text(0, -0.55, 'W₀', fontsize=7, color=DARK, ha='center', fontweight='bold')
    ax.text(-2.7, 0.93, 'p-side', fontsize=7, color=TRAP, fontweight='bold')
    ax.text(2.7, 0.93, 'n-side', fontsize=7, color=ACC, fontweight='bold', ha='right')
    ax.set_title('Equilibrium (V = 0)', fontsize=8, fontweight='bold', color=INK, pad=4)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.set_ylabel('Energy (E)', fontsize=7.5, color=INK)
    for s in ['top', 'right', 'bottom', 'left']:
        ax.spines[s].set_color('#CBD5E1')

    # Right: Forward Bias (quasi-Fermi levels)
    ax = axes[1]
    ec_f = 0.62 - 0.30 * step
    ev_f = ec_f - 0.65
    ax.plot(x, ec_f, color=ACC2, lw=1.8)
    ax.plot(x, ev_f, color=DARK, lw=1.8)
    ax.plot([-3, 0.4], [0.05, 0.05], color=TRAP, lw=1.5, ls='--')
    ax.plot([-0.4, 3], [0.35, 0.35], color=ACC, lw=1.5, ls='--')
    ax.text(-2.7, -0.02, 'Efp', fontsize=7, color=TRAP, va='top', fontweight='bold')
    ax.text(2.7, 0.40, 'Efn', fontsize=7, color=ACC, ha='right', va='bottom', fontweight='bold')
    ax.annotate('', xy=(0.0, 0.35), xytext=(0.0, 0.05),
                arrowprops=dict(arrowstyle='<->', color=AMBER, lw=1.2))
    ax.text(0.15, 0.20, 'qV', fontsize=7.2, color=AMBER, fontweight='bold', va='center')
    ax.axvspan(-0.5, 0.5, color=SOFT, alpha=0.55)
    ax.text(0, -0.55, 'W < W₀', fontsize=6.8, color=DARK, ha='center', fontweight='bold')
    ax.set_title('Forward Bias (V > 0): Efn − Efp = qV', fontsize=8, fontweight='bold', color=INK, pad=4)
    ax.set_xticks([])
    ax.set_yticks([])
    for s in ['top', 'right', 'bottom', 'left']:
        ax.spines[s].set_color('#CBD5E1')

    fig.subplots_adjust(wspace=0.08)
    return mpl_to_svg(fig, 'PN junction energy band diagrams in equilibrium and forward bias showing quasi-Fermi level splitting', 'edc_pn_band', 'schematic')


def make_diode_iv() -> str:
    fig, ax = plt.subplots(figsize=(4.8, 2.7))
    # Forward region
    vf = np.linspace(0, 0.85, 200)
    i_f = 0.002 * (np.exp(vf / 0.085) - 1)
    i_f = np.clip(i_f, 0, 12)
    # Reverse region
    vr = np.linspace(-5.6, 0, 200)
    i_r = -0.35 - 12 * np.exp((vr + 5.0) * -6.0)
    i_r = np.where(vr < -4.95, -0.35 - 18 * (-(vr + 4.95)) ** 1.35 * 10, -0.35 * (1 - np.exp(vr * 3)))
    i_r = np.clip(i_r, -12, 0)

    ax.axhline(0, color='#334155', lw=1.0)
    ax.axvline(0, color='#334155', lw=1.0)
    ax.plot(vf, i_f, color=ACC, lw=2.2)
    ax.plot(vr, i_r, color=ACC, lw=2.2)

    # Annotations (single-line to avoid bbox overlap)
    ax.annotate('Cut-in Vγ (Si ≈ 0.7 V)', xy=(0.68, 1.5), xytext=(-2.8, 8.2),
                fontsize=6.5, color=DARK, fontweight='bold',
                arrowprops=dict(arrowstyle='->', color=DARK, lw=0.9))
    ax.annotate('Zener / Avalanche (−Vz)', xy=(-5.1, -6.5), xytext=(-4.2, -10.5),
                fontsize=6.5, color=TRAP, fontweight='bold',
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=0.9))
    ax.text(-2.6, 0.7, '−I₀ (reverse sat.)', fontsize=6.5, color=MUTED, ha='center')
    ax.text(1.0, 10.5, 'I = I₀(e^(V/ηVT) − 1)', fontsize=6.6, color=DARK,
            bbox=dict(boxstyle='round,pad=0.2', facecolor=SOFT, edgecolor=ACC, lw=0.8))

    ax.set_xlim(-5.8, 1.35)
    ax.set_ylim(-12.5, 12.5)
    ax.set_xlabel('Diode Voltage V (V)', fontsize=7.5, color=INK)
    ax.set_ylabel('Diode Current I (mA)', fontsize=7.5, color=INK, labelpad=8)
    ax.set_title('PN Junction & Zener Diode I–V Characteristic', fontsize=8.2, fontweight='bold', color=INK, pad=6)
    ax.tick_params(labelsize=6.8)
    ax.grid(True, ls=':', alpha=0.35, color='#94A3B8')
    for s in ['top', 'right']:
        ax.spines[s].set_visible(False)
    return mpl_to_svg(fig, 'Diode I-V characteristic curve showing cut-in voltage, exponential forward region, reverse saturation current, and Zener breakdown', 'edc_diode_iv', 'plot')


def make_bjt_output() -> str:
    fig, ax = plt.subplots(figsize=(5.0, 2.75))
    vce = np.linspace(0, 8, 250)
    va = 12.0  # scaled for clear visual extrapolation
    ib_vals = [10, 20, 30, 40]
    for ib in ib_vals:
        ic0 = 0.08 * ib
        ic = ic0 * (1 - np.exp(-vce / 0.25)) * (1 + vce / va)
        ax.plot(vce, ic, color=ACC, lw=1.8)
        # Extrapolate dashed line back to -VA
        v_ext = np.linspace(-3.5, 0.5, 40)
        ax.plot(v_ext, ic0 * (1 + v_ext / va), color=MUTED, lw=0.75, ls='--')
        ax.text(8.15, ic[-1], f'IB={ib}μA', fontsize=6.2, color=DARK, va='center')

    ax.axvspan(0, 0.55, color=AMBER_SOFT, alpha=0.55)
    ax.text(0.28, 4.9, 'Sat.', fontsize=6.2, color=AMBER, ha='center', fontweight='bold')
    ax.text(4.5, 4.9, 'Active Region (slope = IC/VA = 1/ro)', fontsize=6.5, color=DARK, ha='center', fontweight='bold')
    ax.text(4.5, 0.28, 'Cutoff (IB = 0)', fontsize=6.2, color=MUTED, ha='center')
    ax.annotate('Toward −VA', xy=(-3.4, 2.2), xytext=(-3.2, 4.1),
                fontsize=6.3, color=TRAP, fontweight='bold',
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=0.9))

    ax.set_xlim(-3.6, 9.6)
    ax.set_ylim(0, 5.5)
    ax.set_xlabel('Collector–Emitter Voltage VCE (V)', fontsize=7.5, color=INK)
    ax.set_ylabel('Collector Current IC (mA)', fontsize=7.5, color=INK, labelpad=8)
    ax.set_title('BJT Output Characteristics & Early Effect', fontsize=8.2, fontweight='bold', color=INK, pad=6)
    ax.tick_params(labelsize=6.8)
    ax.grid(True, ls=':', alpha=0.35, color='#94A3B8')
    for s in ['top', 'right']:
        ax.spines[s].set_visible(False)
    return mpl_to_svg(fig, 'BJT common-emitter output characteristics showing active, saturation, cutoff regions and Early voltage extrapolation', 'edc_bjt_out', 'plot')


def make_mosfet_iv() -> str:
    fig, ax = plt.subplots(figsize=(5.0, 2.75))
    vds = np.linspace(0, 6.0, 250)
    k = 0.8  # mA/V^2
    vth = 1.0
    lam = 0.08
    vgs_vals = [2.0, 2.8, 3.5, 4.2]

    for vgs in vgs_vals:
        vov = vgs - vth
        id_curr = np.where(
            vds < vov,
            k * (vov * vds - 0.5 * vds**2) * (1 + lam * vds),
            0.5 * k * vov**2 * (1 + lam * vds)
        )
        ax.plot(vds, id_curr, color=ACC, lw=1.8)
        ax.text(6.1, id_curr[-1], f'VGS={vgs}V', fontsize=6.2, color=DARK, va='center')

    # Pinch-off locus
    v_locus = np.linspace(0, 3.3, 100)
    id_locus = 0.5 * k * v_locus**2
    ax.plot(v_locus, id_locus, color=TRAP, lw=1.4, ls='--', label='VDS = VGS − VTH')
    ax.text(1.4, 5.1, 'Triode (Linear)', fontsize=6.5, color=TRAP, fontweight='bold', ha='center')
    ax.text(4.3, 5.1, 'Saturation (λ > 0 slope)', fontsize=6.5, color=DARK, fontweight='bold', ha='center')
    ax.legend(loc='lower right', fontsize=6.2, frameon=True, facecolor='white', edgecolor='#CBD5E1')

    ax.set_xlim(0, 7.3)
    ax.set_ylim(0, 6.2)
    ax.set_xlabel('Drain–Source Voltage VDS (V)', fontsize=7.5, color=INK)
    ax.set_ylabel('Drain Current ID (mA)', fontsize=7.5, color=INK, labelpad=8)
    ax.set_title('NMOS Output Characteristics (VTH = 1 V, λ = 0.08 V⁻¹)', fontsize=8.0, fontweight='bold', color=INK, pad=6)
    ax.tick_params(labelsize=6.8)
    ax.grid(True, ls=':', alpha=0.35, color='#94A3B8')
    for s in ['top', 'right']:
        ax.spines[s].set_visible(False)
    return mpl_to_svg(fig, 'NMOS drain current versus VDS showing triode region, saturation region, pinch-off locus, and channel length modulation', 'edc_mos_iv', 'plot')


def make_mos_cv() -> str:
    fig, ax = plt.subplots(figsize=(4.8, 2.5))
    vg = np.linspace(-3.0, 3.0, 300)
    # High-frequency C-V (drops in depletion, stays flat at Cmin in inversion)
    c_hf = 0.35 + 0.65 * 0.5 * (1 - np.tanh((vg + 0.4) * 2.2))
    # Low-frequency C-V (recovers to Cox in inversion)
    c_lf = np.where(vg < 0.8, c_hf, 0.35 + 0.65 * 0.5 * (1 + np.tanh((vg - 1.3) * 3.0)))

    ax.plot(vg, c_lf, color=ACC2, lw=1.8, ls='--', label='Low-freq (LF)')
    ax.plot(vg, c_hf, color=ACC, lw=2.2, label='High-freq (HF)')
    ax.axvspan(-3.0, -1.0, color=SOFT, alpha=0.45)
    ax.axvspan(-1.0, 1.0, color=AMBER_SOFT, alpha=0.35)
    ax.axvspan(1.0, 3.0, color=SOFT2, alpha=0.45)

    ax.text(-2.0, 1.06, 'Accumulation', fontsize=6.4, color=DARK, ha='center', fontweight='bold')
    ax.text(0.0, 1.06, 'Depletion', fontsize=6.4, color=AMBER, ha='center', fontweight='bold')
    ax.text(2.0, 1.06, 'Inversion', fontsize=6.4, color=ACC2, ha='center', fontweight='bold')
    ax.axvline(1.0, color=TRAP, lw=0.9, ls=':')
    ax.text(1.05, 0.20, 'VTH', fontsize=6.5, color=TRAP, fontweight='bold')

    ax.set_xlim(-3.0, 3.0)
    ax.set_ylim(0.15, 1.18)
    ax.set_xlabel('Gate Voltage VG (V)', fontsize=7.5, color=INK)
    ax.set_ylabel('Normalized C / Cox', fontsize=7.5, color=INK)
    ax.set_title('p-Substrate MOS Capacitor C–V Curve', fontsize=8.0, fontweight='bold', color=INK, pad=6)
    ax.legend(loc='lower left', fontsize=6.2, frameon=True, facecolor='white', edgecolor='#CBD5E1')
    ax.tick_params(labelsize=6.8)
    ax.grid(True, ls=':', alpha=0.35, color='#94A3B8')
    for s in ['top', 'right']:
        ax.spines[s].set_visible(False)
    return mpl_to_svg(fig, 'MOS capacitor capacitance-voltage curve showing accumulation, depletion, and inversion for low and high frequencies', 'edc_mos_cv', 'plot')


def make_zener_circuit() -> str:
    with make_drawing(theme=THEME, unit=2.5, fontsize=9.5) as d:
        V = d.add(elm.SourceV().up().label('Vin'))
        d.add(elm.Resistor().right().label('Rs'))
        d.push()
        d.add(elm.Zener().up().reverse().label('Vz, Iz'))
        d.add(elm.Ground().at(V.start))
        d.pop()
        d.add(elm.Line().right().length(1.8))
        d.add(elm.Resistor().down().label('RL'))
        d.add(elm.Line().left().tox(V.start))
        svg = drawing_to_svg(d, aria_label='Zener diode shunt voltage regulator circuit')
    return uniquify_svg_ids(svg, 'edc_zener_ckt')


def main():
    os.makedirs('tools/notes/sheets/figs', exist_ok=True)
    figs = {
        'concept_map': make_concept_map(),
        'energy_band': make_energy_band(),
        'pn_junction_band': make_pn_junction_band(),
        'diode_iv': make_diode_iv(),
        'bjt_output': make_bjt_output(),
        'mosfet_iv': make_mosfet_iv(),
        'mos_cv': make_mos_cv(),
        'zener_circuit': make_zener_circuit(),
    }
    out_mjs = 'tools/notes/sheets/figs/gate_ec-ec-electronic-devices.mjs'
    with open(out_mjs, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated by tools/notes/gen_gate_ec_edc_figs.py\n')
        f.write('export const FIGS = {\n')
        for k, v in figs.items():
            f.write(f'  {k}: {json.dumps(v)},\n')
        f.write('}\n')
    print(f'Wrote {out_mjs} with {len(figs)} figures.')


if __name__ == '__main__':
    main()
