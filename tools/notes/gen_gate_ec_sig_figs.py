#!/opt/anaconda3/bin/python3
"""
Generate 8 zoom-proof vector SVG diagrams for GATE EC: Signals & Systems.
Outputs ES module: tools/notes/sheets/gate_ec/figs/ec-signals-systems.mjs
Ensures unique SVG element IDs across all embedded SVGs.
"""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'teal'
ACC = '#0F7480'
DARK = '#0A4F58'
SOFT = '#DEF0F2'
TRAP = '#A4452C'
SLATE = '#64748B'

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ec', 'figs')
OUT_PATH = os.path.join(OUT_DIR, 'ec-signals-systems.mjs')


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Prefix every id="..." and matching url(#...) / href="#..." to avoid duplicate IDs."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr('node', margin='0.14,0.10', fontsize='9')
    f.node('SS', 'GATE EC Signals & Systems\n130 PYQs (2010–2026)', highlight=True)
    f.node('CT', 'Continuous-Time\n42 PYQs (32%)\nProperties · LTI · Conv')
    f.node('FLZ', 'Fourier · Laplace · Z\n39 PYQs (30%)\nFS · CTFT · ROC · Poles')
    f.node('DT', 'Discrete-Time\n26 PYQs (20%)\nPeriodicity · LCCDE · DTFT')
    f.node('SMP', 'Sampling & Recovery\n23 PYQs (18%)\nNyquist · Aliasing · ZOH')
    f.edge('SS', 'CT')
    f.edge('SS', 'FLZ')
    f.edge('SS', 'DT')
    f.edge('SS', 'SMP')
    return prefix_svg_ids(f.to_svg('GATE EC Signals and Systems Concept Map'), 'ec_sig_cm')


def make_lti_transforms() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr('node', margin='0.13,0.09', fontsize='8.5')
    f.node('T', 'Time Domain\ny(t) = x(t) * h(t)', highlight=True)
    f.node('L', 'Laplace (s-domain)\nY(s) = X(s)H(s)\nCausal & Stability')
    f.node('F', 'Fourier (jω-domain)\nY(jω) = X(jω)H(jω)\nFreq Response')
    f.node('Z', 'Z-domain (DT)\nY(z) = X(z)H(z)\nPoles vs |z| = 1')
    f.edge('T', 'L', 's = σ + jω')
    f.edge('L', 'F', 'σ = 0 if jω ∈ ROC')
    f.edge('T', 'Z', 'DT: z = r·exp(jΩ)')
    return prefix_svg_ids(f.to_svg('LTI system transform domain equivalence'), 'ec_sig_lti')


def make_elem_signals() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='t', ylabel='x(t)', zero_axes=True)
    t = np.linspace(-2.5, 3.0, 400)
    u = np.where(t >= 0, 1.0, 0.0)
    exp_d = np.where(t >= 0, np.exp(-1.5 * t), 0.0)
    sinc = np.sinc(t)
    pc.plot(t, u, color=SLATE, lw=1.4, ls='--', label='u(t)')
    pc.plot(t, exp_d, color=TRAP, lw=1.8, label='e⁻¹·⁵ᵗ u(t)')
    pc.plot(t, sinc, color=ACC, lw=1.8, label='sinc(t)')
    pc.ax.set_ylim(-0.35, 1.25)
    pc.ax.set_xlim(-2.5, 3.0)
    return prefix_svg_ids(pc.to_svg('Elementary continuous-time signals', legend=True), 'ec_sig_elem')


def make_conv_demo() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='t', ylabel='y(t)', zero_axes=True)
    t = np.linspace(-2.2, 2.2, 400)
    rect = np.where(np.abs(t) <= 0.5, 1.0, 0.0)
    tri = np.maximum(1.0 - np.abs(t), 0.0)
    pc.plot(t, rect, color=SLATE, lw=1.4, ls='--', label='rect(t)')
    pc.plot(t, tri, color=ACC, lw=2.0, label='rect * rect = tri(t)')
    pc.fill_between(t, tri, 0, color=SOFT, alpha=0.65)
    pc.point(0, 1, 'peak=1', dx=5, dy=2, color=DARK)
    pc.ax.set_ylim(-0.15, 1.28)
    pc.ax.set_xlim(-2.2, 2.2)
    return prefix_svg_ids(pc.to_svg('Convolution of two unit rectangular pulses', legend=True), 'ec_sig_conv')


def make_ctft_sinc() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='ω', ylabel='|X(jω)|', zero_axes=True)
    w = np.linspace(-18, 18, 500)
    # Pulse width T=1 => X(jw) = sinc(w/(2*pi))
    mag = np.abs(np.sinc(w / (2 * np.pi)))
    pc.plot(w, mag, color=ACC, lw=1.9, label='|sinc(ω/2π)|')
    pc.fill_between(w[(np.abs(w) <= 2 * np.pi)], mag[(np.abs(w) <= 2 * np.pi)], 0, color=SOFT, alpha=0.65)
    pc.point(2 * np.pi, 0, '2π/T', dx=-4, dy=9, color=TRAP)
    pc.point(-2 * np.pi, 0, '−2π/T', dx=-16, dy=9, color=TRAP)
    pc.ax.set_ylim(-0.1, 1.22)
    pc.ax.set_xlim(-18, 18)
    return prefix_svg_ids(pc.to_svg('Magnitude spectrum of a rectangular pulse', legend=True), 'ec_sig_ctft')


def make_laplace_roc() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.2, xlabel='σ', ylabel='jω', zero_axes=True)
    ax = pc.ax
    # Causal ROC: Re(s) > -1 (shaded right of pole at -1)
    ax.axvspan(-1.0, 2.5, color=SOFT, alpha=0.75, label='ROC: Re(s) > −1')
    ax.axvline(-1.0, color=TRAP, lw=1.3, ls='--')
    # Pole at s = -1, zero at s = 1
    ax.scatter([-1.0], [0.0], marker='x', s=65, color=TRAP, linewidths=2.0, zorder=5, label='Pole (s=−1)')
    ax.scatter([1.0], [0.0], marker='o', s=50, facecolors='none', edgecolors=DARK, linewidths=1.8, zorder=5, label='Zero (s=1)')
    ax.text(0.25, 1.35, 'Causal & Stable', fontsize=7.2, color=DARK, fontweight='bold')
    ax.set_xlim(-2.5, 2.5)
    ax.set_ylim(-2.0, 2.0)
    return prefix_svg_ids(pc.to_svg('Laplace s-plane ROC for a causal stable system', legend=True), 'ec_sig_lroc')


def make_z_roc() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.2, xlabel='Re(z)', ylabel='Im(z)', zero_axes=True)
    ax = pc.ax
    theta = np.linspace(0, 2 * np.pi, 300)
    # Outer causal ROC: |z| > 0.5
    r_out = 1.65
    r_p = 0.5
    ax.fill(np.append(r_out * np.cos(theta), r_p * np.cos(theta[::-1])),
            np.append(r_out * np.sin(theta), r_p * np.sin(theta[::-1])),
            color=SOFT, alpha=0.7, label='ROC: |z| > 0.5')
    # Unit circle
    ax.plot(np.cos(theta), np.sin(theta), color=DARK, lw=1.6, ls='--', label='Unit circle |z|=1')
    # Pole circle
    ax.plot(r_p * np.cos(theta), r_p * np.sin(theta), color=TRAP, lw=1.0, ls=':')
    ax.scatter([0.5], [0.0], marker='x', s=65, color=TRAP, linewidths=2.0, zorder=5, label='Pole (z=0.5)')
    ax.scatter([0.0], [0.0], marker='o', s=45, facecolors='none', edgecolors=DARK, linewidths=1.6, zorder=5, label='Zero (z=0)')
    ax.set_xlim(-1.6, 1.6)
    ax.set_ylim(-1.45, 1.45)
    ax.set_aspect('equal', adjustable='box')
    return prefix_svg_ids(pc.to_svg('Z-plane unit circle and causal ROC', legend=True), 'ec_sig_zroc')


def make_sampling_spectrum() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='ω', ylabel='|Xs(jω)|', zero_axes=True)
    w = np.linspace(-10, 10, 600)
    wm = 1.8
    ws = 5.2
    spec = np.zeros_like(w)
    for k in (-1, 0, 1):
        spec += np.maximum(1.0 - np.abs(w - k * ws) / wm, 0.0)
    pc.plot(w, spec, color=ACC, lw=1.8, label='No aliasing (ωs > 2ωm)')
    pc.fill_between(w[(np.abs(w) <= wm)], spec[(np.abs(w) <= wm)], 0, color=SOFT, alpha=0.75)
    pc.ax.axvline(-ws / 2, color=TRAP, lw=1.1, ls='--')
    pc.ax.axvline(ws / 2, color=TRAP, lw=1.1, ls='--')
    pc.point(0, 1.0, 'baseband', dx=-18, dy=4, color=DARK)
    pc.point(ws, 1.0, 'ωs', dx=-5, dy=4, color=DARK)
    pc.point(-ws, 1.0, '−ωs', dx=-9, dy=4, color=DARK)
    pc.ax.set_ylim(-0.1, 1.32)
    pc.ax.set_xlim(-8.5, 8.5)
    return prefix_svg_ids(pc.to_svg('Sampled signal spectrum without aliasing', legend=True), 'ec_sig_samp')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'ltiTransforms': make_lti_transforms(),
        'elemSignals': make_elem_signals(),
        'convDemo': make_conv_demo(),
        'ctftSinc': make_ctft_sinc(),
        'laplaceRoc': make_laplace_roc(),
        'zRoc': make_z_roc(),
        'samplingSpectrum': make_sampling_spectrum(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_ec_sig_figs.py — DO NOT EDIT MANUALLY\n']
    for k, v in figs.items():
        escaped = v.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {k} = `{escaped}`\n')
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f'Wrote {OUT_PATH} with {len(figs)} SVGs.')


if __name__ == '__main__':
    main()
