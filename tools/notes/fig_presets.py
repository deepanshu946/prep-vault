"""
Shared diagram boilerplate helper for PrepVault cheat sheet generators.
Eliminates repeated SVG escaping, ID namespacing, and ES module export code in every gen_*_figs.py.

Usage:
    from fig_presets import make_plot, make_flow, safe_svg, write_figs_module
    figs = {
        'conceptMap': make_flow(...),
        'curvePlot': make_plot(...),
    }
    write_figs_module('tools/notes/sheets/<exam>/figs/<subj>-<ch>.mjs', figs)
"""
import hashlib
import os
import re
from pathlib import Path


def safe_svg(svg_text: str, prefix: str = '') -> str:
    """Namespace every SVG id/url(#id)/href=\"#id\" so multiple SVGs never collide in one HTML/PDF."""
    if not prefix:
        prefix = 'svg_' + hashlib.sha1(svg_text[:500].encode('utf-8')).hexdigest()[:8]
    ids = re.findall(r'\bid="([^"]+)"', svg_text)
    if not ids:
        return svg_text
    for old_id in sorted(set(ids), key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg_text = re.sub(rf'\bid="{re.escape(old_id)}"', f'id="{new_id}"', svg_text)
        svg_text = re.sub(rf'url\(#{re.escape(old_id)}\)', f'url(#{new_id})', svg_text)
        svg_text = re.sub(rf'((?:xlink:)?href="#){re.escape(old_id)}"', rf'\1{new_id}"', svg_text)
    return svg_text


def _js_template_escape(s: str) -> str:
    return s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')


def write_figs_module(out_path: str, figs: dict, namespace_ids: bool = True) -> str:
    """Write a clean ES module exporting each figure as a named template-literal constant."""
    p = Path(out_path)
    p.parent.mkdir(parents=True, exist_ok=True)
    lines = ['// Auto-generated via tools/notes/fig_presets.py — do not hand-edit SVGs.']
    for name, svg in figs.items():
        body = safe_svg(svg.strip(), f'fg_{name}') if namespace_ids else svg.strip()
        lines.append(f'export const {name} = `{_js_template_escape(body)}`')
    p.write_text('\n\n'.join(lines) + '\n', encoding='utf-8')
    return str(p)


def make_plot(theme='indigo', xlabel='x', ylabel='y', width_in=3.4, height_in=2.15, zero_axes=True):
    """Return a configured plotfig.PlotCanvas ready for .plot()/.point()/.to_svg()."""
    from plotfig import PlotCanvas
    return PlotCanvas(theme=theme, width_in=width_in, height_in=height_in, xlabel=xlabel, ylabel=ylabel, zero_axes=zero_axes)


def make_flow(nodes, edges, theme='indigo', rankdir='LR', aria_label='Diagram'):
    """Thin convenience wrapper around flowfig.render_flow when available."""
    import flowfig
    if hasattr(flowfig, 'render_flow'):
        return flowfig.render_flow(nodes, edges, theme=theme, rankdir=rankdir, aria_label=aria_label)
    raise NotImplementedError('Use flowfig directly for custom Graphviz layouts')
