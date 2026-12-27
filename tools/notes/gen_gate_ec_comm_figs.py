#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE EC: Communications (theme=teal)."""
import io
import json
import os
import re
import sys
import numpy as np
from scipy.special import jv, erfc
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from lxml import etree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec, run_svgo
from plotfig import PlotCanvas, THEMES

THEME = 'teal'
PAL = THEMES[THEME]
OUT_JS = 'tools/notes/sheets/gate_ec/figs/ec-communications.mjs'


def uniquify_svg_ids(svg: str, prefix: str) -> str:
    """Prefix every id="..." and corresponding url(#...) / href="#..." to avoid collisions."""
    ids = re.findall(r'\bid="([^"]+)"', svg)
    for old_id in sorted(set(ids), key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def fig_to_svg(fig, aria_label: str) -> str:
    buf = io.StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', pad_inches=0.06, transparent=True)
    plt.close(fig)
    cleaned = run_svgo(buf.getvalue())
    root = etree.fromstring(cleaned.encode('utf-8'))
    root.attrib.pop('width', None)
    root.attrib.pop('height', None)
    root.attrib['role'] = 'img'
    root.attrib['aria-label'] = aria_label
    root.attrib['data-kind'] = 'plot'
    return etree.tostring(root, encoding='unicode')


def build_concept_map():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('NP', 'Random Processes\n& Noise (AWGN)\nPSD · Rx(τ) · SNR', highlight=True)
    f.node('AM', 'Analog Modulation\nAM · DSB-SC · SSB\nFM · PM (Carson)')
    f.node('PCM', 'Sampling & PCM\nNyquist · SQNR\nDM · DPCM')
    f.node('DM', 'Digital Modulation\nASK · PSK · FSK\nQPSK · 16-QAM')
    f.node('IT', 'Information Theory\nEntropy · Mutual Info\nShannon C · Huffman', highlight=True)
    f.node('CC', 'Error Control\nHamming (7,4)\nCyclic · dmin')
    f.edge('NP', 'AM', 'NF / FM threshold')
    f.edge('AM', 'PCM', 'baseband')
    f.edge('PCM', 'DM', 'bit stream')
    f.edge('NP', 'DM', 'Matched filter / BER')
    f.edge('DM', 'IT', 'Eb/N0 vs C')
    f.edge('IT', 'CC', 'coding gain')
    return f.to_svg('GATE EC Communications big-picture concept map')


def build_digital_link():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('SRC', 'Source\nm(t)')
    f.node('SE', 'Source\nEncoder\n(Huffman)')
    f.node('CE', 'Channel\nEncoder\n(Hamming)')
    f.node('MOD', 'Modulator\n(QPSK /\n16-QAM)', highlight=True)
    f.node('CH', 'AWGN\nChannel\nN0/2')
    f.node('DEM', 'Matched\nFilter +\nML Detector', highlight=True)
    f.node('CD', 'Channel\nDecoder')
    f.edge('SRC', 'SE')
    f.edge('SE', 'CE')
    f.edge('CE', 'MOD')
    f.edge('MOD', 'CH')
    f.edge('CH', 'DEM')
    f.edge('DEM', 'CD')
    return f.to_svg('Digital communication system block diagram')


def build_am_spectrum():
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.0, xlabel='f', ylabel='|S(f)|', zero_axes=False)
    ax = pc.ax
    fc, fm = 10.0, 2.0
    # Positive & negative sidebands + carrier
    freqs = [-fc - fm, -fc, -fc + fm, fc - fm, fc, fc + fm]
    amps = [0.4, 1.0, 0.4, 0.4, 1.0, 0.4]
    colors = [PAL['acc'], PAL['trap'], PAL['acc'], PAL['acc'], PAL['trap'], PAL['acc']]
    for fr, am, col in zip(freqs, amps, colors):
        ax.plot([fr, fr], [0, am], color=col, lw=2.2)
        ax.annotate('', xy=(fr, am + 0.05), xytext=(fr, am - 0.01),
                    arrowprops=dict(arrowstyle='->', color=col, lw=1.8))
    ax.set_xlim(-14.5, 14.5)
    ax.set_ylim(0, 1.32)
    ax.set_xticks([-12, -10, -8, 0, 8, 10, 12])
    ax.set_xticklabels(['-fc-fm', '-fc', '-fc+fm', '0', 'fc-fm', 'fc', 'fc+fm'], fontsize=6.5)
    ax.set_yticks([0, 0.4, 1.0])
    ax.set_yticklabels(['0', 'μAc/4', 'Ac/2'], fontsize=6.8)
    ax.axvline(0, color='#1D1C1A', lw=0.8)
    ax.text(fc, 1.13, 'Carrier', ha='center', fontsize=6.8, color=PAL['trap'], fontweight='bold')
    ax.annotate('', xy=(12, 0.56), xytext=(8, 0.56),
                arrowprops=dict(arrowstyle='<->', color=PAL['dark'], lw=1.0))
    ax.text(10, 0.62, 'BW = 2fm', ha='center', fontsize=6.6, color=PAL['dark'], fontweight='bold')
    return pc.to_svg('AM DSB-LC two-sided amplitude spectrum')


def build_fm_bessel():
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.0, xlabel='n (order)', ylabel='|Jn(β)|', zero_axes=False)
    ax = pc.ax
    beta = 2.0
    n = np.arange(-5, 6)
    vals = np.abs(jv(n, beta))
    ax.vlines(n, 0, vals, color=PAL['acc'], lw=2.0)
    ax.scatter(n, vals, color=PAL['acc'], s=18, zorder=5)
    # Highlight Carson window |n| <= beta + 1 = 3
    ax.axvspan(-3.2, 3.2, color=PAL['soft'], alpha=0.55, zorder=0, label="Carson: |n| ≤ β+1 = 3")
    ax.set_xlim(-5.7, 5.7)
    ax.set_ylim(0, 0.72)
    ax.set_xticks(n)
    ax.legend(loc='upper right', fontsize=6.6, frameon=True, facecolor='#FFFFFF', edgecolor='#D5D0C5')
    ax.set_title('FM Spectrum |Jn(β)| for β = 2 (BW ≈ 2(β+1)fm = 6fm)', fontsize=7.4, color=PAL['dark'], fontweight='bold', pad=4)
    return pc.to_svg('FM Bessel function sideband amplitudes for modulation index 2')


def build_ber_curves():
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.15, xlabel='Eb/N0 (dB)', ylabel='BER (Pb)', zero_axes=False)
    ax = pc.ax
    eb_db = np.linspace(0, 12, 200)
    eb = 10.0 ** (eb_db / 10.0)
    pb_bpsk = 0.5 * erfc(np.sqrt(eb))
    pb_bfsk = 0.5 * erfc(np.sqrt(eb / 2.0))
    pb_dpsk = 0.5 * np.exp(-eb)
    ax.semilogy(eb_db, pb_bpsk, color=PAL['acc'], lw=1.9, label='BPSK / QPSK')
    ax.semilogy(eb_db, pb_dpsk, color=PAL['trap'], lw=1.6, ls='--', label='DPSK')
    ax.semilogy(eb_db, pb_bfsk, color='#5B6B73', lw=1.6, ls=':', label='Coherent BFSK')
    ax.set_xlim(0, 12)
    ax.set_ylim(1e-5, 0.2)
    ax.set_yticks([1e-5, 1e-4, 1e-3, 1e-2, 1e-1])
    ax.set_yticklabels(['10⁻⁵', '10⁻⁴', '10⁻³', '10⁻²', '10⁻¹'], fontsize=6.6)
    ax.minorticks_off()
    ax.legend(loc='lower left', fontsize=6.7, frameon=True, facecolor='#FFFFFF', edgecolor='#D5D0C5')
    ax.set_title('3 dB advantage of BPSK/QPSK over coherent BFSK', fontsize=7.3, color=PAL['dark'], fontweight='bold', pad=4)
    return pc.to_svg('BER versus Eb/N0 curves for BPSK, QPSK, DPSK, and coherent BFSK')


def build_constellations():
    plt.rcParams.update({'font.family': 'sans-serif', 'font.size': 7.5, 'svg.fonttype': 'none'})
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(4.2, 2.05), dpi=150)
    fig.patch.set_facecolor('none')
    # QPSK
    q_pts = [(-1, -1), (-1, 1), (1, -1), (1, 1)]
    labels = ['00', '01', '11', '10']
    ax1.axhline(0, color='#1D1C1A', lw=0.8)
    ax1.axvline(0, color='#1D1C1A', lw=0.8)
    for (x, y), lbl in zip(q_pts, labels):
        ax1.scatter([x], [y], color=PAL['acc'], s=34, zorder=5)
        ax1.text(x, y + (0.24 if y > 0 else -0.34), lbl, ha='center', fontsize=6.8, color=PAL['dark'], fontweight='bold')
    ax1.set_xlim(-1.8, 1.8)
    ax1.set_ylim(-1.8, 1.8)
    ax1.set_aspect('equal')
    ax1.set_xticks([])
    ax1.set_yticks([])
    ax1.set_title('QPSK (M=4, 2 b/sym)', fontsize=7.5, color=PAL['dark'], fontweight='bold')
    # 16-QAM
    coords = [-3, -1, 1, 3]
    ax2.axhline(0, color='#1D1C1A', lw=0.8)
    ax2.axvline(0, color='#1D1C1A', lw=0.8)
    for x in coords:
        for y in coords:
            ax2.scatter([x], [y], color=PAL['acc'], s=20, zorder=5)
    ax2.set_xlim(-4.2, 4.2)
    ax2.set_ylim(-4.2, 4.2)
    ax2.set_aspect('equal')
    ax2.set_xticks([])
    ax2.set_yticks([])
    ax2.set_title('16-QAM (M=16, 4 b/sym)', fontsize=7.5, color=PAL['dark'], fontweight='bold')
    fig.tight_layout(pad=0.6)
    return fig_to_svg(fig, 'QPSK and 16-QAM signal space constellations')


def build_shannon_capacity():
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.05, xlabel='Bandwidth W', ylabel='Capacity C', zero_axes=False)
    ax = pc.ax
    # Normalized P_av / N0 = 1 -> C(W) = W log2(1 + 1/W), C_inf = 1/ln(2) = 1.4427
    w = np.linspace(0.05, 8.0, 250)
    c = w * np.log2(1.0 + 1.0 / w)
    c_inf = 1.0 / np.log(2.0)
    ax.plot(w, c, color=PAL['acc'], lw=2.0, label='C = W log₂(1 + P/(N₀W))')
    ax.axhline(c_inf, color=PAL['trap'], lw=1.3, ls='--', label='C∞ = 1.44 P/N₀ (W → ∞)')
    ax.set_xlim(0, 8)
    ax.set_ylim(0, 1.75)
    ax.set_yticks([0, 0.5, 1.0, c_inf])
    ax.set_yticklabels(['0', '0.5', '1.0', '1.44'], fontsize=6.8)
    ax.legend(loc='lower right', fontsize=6.6, frameon=True, facecolor='#FFFFFF', edgecolor='#D5D0C5')
    ax.set_title('AWGN Capacity vs Bandwidth (fixed P and N₀)', fontsize=7.3, color=PAL['dark'], fontweight='bold', pad=4)
    return pc.to_svg('Shannon AWGN channel capacity versus bandwidth approaching asymptotic limit')


def build_binary_entropy():
    pc = PlotCanvas(theme=THEME, width_in=3.5, height_in=1.95, xlabel='p', ylabel='H(p) (bits)', zero_axes=False)
    ax = pc.ax
    p = np.linspace(0.001, 0.999, 250)
    h = -p * np.log2(p) - (1 - p) * np.log2(1 - p)
    ax.plot(p, h, color=PAL['acc'], lw=2.0)
    ax.fill_between(p, h, 0, color=PAL['soft'], alpha=0.55)
    ax.scatter([0.5], [1.0], color=PAL['trap'], s=24, zorder=5)
    ax.annotate('Max = 1 bit (p=0.5)', xy=(0.5, 1.0), xytext=(0.45, 0.42),
                ha='center',
                arrowprops=dict(arrowstyle='->', color=PAL['trap'], lw=0.9),
                fontsize=6.6, color=PAL['trap'], fontweight='bold')
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1.18)
    ax.set_xticks([0, 0.25, 0.5, 0.75, 1.0])
    ax.set_yticks([0, 0.5, 1.0])
    return pc.to_svg('Binary entropy function peaking at 1 bit for p = 0.5')


def main():
    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    figs = {
        'conceptMap': build_concept_map(),
        'digitalLink': build_digital_link(),
        'amSpectrum': build_am_spectrum(),
        'fmBessel': build_fm_bessel(),
        'berCurves': build_ber_curves(),
        'constellations': build_constellations(),
        'shannonCap': build_shannon_capacity(),
        'binaryEntropy': build_binary_entropy(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_ec_comm_figs.py — do not edit by hand.']
    for k, svg in figs.items():
        clean = uniquify_svg_ids(svg, f'ec_comm_{k}')
        lines.append(f'export const {k} = {json.dumps(clean)};')
    with open(OUT_JS, 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(lines) + '\n')
    print(f'Wrote {OUT_JS} with {len(figs)} diagrams.')


if __name__ == '__main__':
    main()
