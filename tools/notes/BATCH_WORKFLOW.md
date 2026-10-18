# Batch workflow for the long JEE Main sheets (owner's rules, 2026-10-17)

- **Batches of 5 chapters. Never more than 5 subagents at once. Commit after each batch.** Take a break between batches (the owner compacts the chat).
- Page count follows the chapter, 7 to 11 pages in total (cover included): by JEE weight (`tier` in the brief) and how much there is to explain. Do not pad, do not cut a concept to hit a number.
- Haiku does the mechanical parts, **only these**: (1) **figures** (one agent per chapter, effort medium), (2) **number check** of a finished sheet (one agent, effort low). Research notes (`<chapter>-concepts.md`) are already written for all 11 remaining Physics chapters. **Sheet text and every physics decision is written and verified by the main session.**
- Per chapter, in order: read the Opus brief + the Haiku notes (tick off every brief item) -> figure agent (can run while the text is written) -> write `tools/notes/sheets/<id>.mjs` with `import * as G from './figs/<id>.mjs'` -> `node tools/notes/build_sheet.mjs <id> --dpi 55` -> fix WARNs -> read the pages once -> number-check agent -> `node tools/notes/publish_web.mjs --only <id>` -> commit.
- Box budget: at most one row of two boxes per section. Examples go in rows of two (`grid(2, ex, ex)`, one row per block) so pagination can place them.

## Figure-agent prompt (fill in the chapter id and the figure list; the list comes from the brief's "Figures worth drawing")
> You draw diagrams for a JEE Main Physics cheat sheet (printed A4). Write ONE file /Users/HP/Desktop/Question_bank/.claude/worktrees/formula-sheets/tools/notes/sheets/figs/<id>.mjs exporting ready-to-embed figures: `export const <name> = fig(svg(W, H, ...), caption)`. Read first: tools/notes/figlib.mjs, the figure code at the top of tools/notes/sheets/phy-oscillations-waves.mjs (style), and the CSS classes at the end of tools/notes/blocks.mjs. Rules: viewBox width 250 for names without _s (drawn 90 mm) and 120 for names ending _s (drawn 58 mm), height 80-160; labels are plain SVG <text> (no $ maths), Unicode symbols fine, inside the viewBox, not overlapping; captions String.raw, one short line; physics must be correct (arrow directions, real functions for graphs); only the CSS classes for colour. Check with `node tools/notes/preview/fig_preview.mjs <id>` and READ the PNGs in tools/notes/out/figs-<id>-N.png; fix overlaps and wrong shapes. Do NOT write sheet text, edit other files, run publish scripts or launch subagents. Reply 'done' + names. Figures to export: ...

## Number-check prompt (effort low)
> Independent check of a physics cheat sheet. Read tools/notes/sheets/<id>.mjs. With Python recompute every worked example and every stated number, and sanity-check the listed formulas by differentiation, integration or limiting cases. Report ONLY discrepancies (what the sheet says, what you computed, one-line working); else 'all match' with a count. Do not edit any file.

## Pitfalls met so far
- Never write `<` followed by a letter in maths text (`$a<b$` reads as a tag to the paginator): use `\lt`. `autopage.mjs` now ignores `<x$`, but keep it raw: `r\`...$a\lt b$\``.
- Strings with a backslash must be `String.raw` (`r\`...\``), including card titles and table cells; a plain quote drops the backslash (`$\omega$` prints "omega").
- Never `import` `publish_web.mjs` from a script (it runs on import and exports every sheet).
- A figure with an unclosed tag used to swallow the rest of the sheet; the splitter now warns ("unbalanced tags") when that happens.

## State
- Done and published: 9 short sheets (Units, Kinematics, Laws of Motion, Work-Energy-Power, Rotational, Gravitation, Solids & Liquids, Thermodynamics, Kinetic Theory), long sheets Oscillations & Waves (11 pages), Electrostatics (10), Current Electricity (10).
- Written, built and checked (batch 2026-10-18; publish with the command below): Magnetic Effects (9 pages), EMI & AC (9), EM Waves (6), Ray & Wave Optics (9). Figure modules for all four are in `sheets/figs/` (Optics' was drawn in the main session, no agent).
  `node tools/notes/publish_web.mjs --only phy/magnetic-effects,phy/emi-ac,phy/em-waves,phy/ray-wave-optics`
- Next batch: Dual Nature, Atoms & Nuclei, Electronic Devices, Experimental Skills (figures needed first; briefs and concept notes exist), then Chemistry (21) and Maths (14).
- Working without a GUI session: a background Claude job cannot launch Chrome (bootstrap error 141), so the build/preview/publish commands must be run in a normal terminal; the main session writes the sheet, the owner runs `build_sheet.mjs` (and `fig_preview.mjs`), the main session reads the PNGs. Restarting the Claude daemon from a Terminal window removes this limit.
- Pitfalls added this batch: a plain `'...'` string with `\vec` or `\theta` loses its backslash (`\v` is a vertical tab and KaTeX throws); use `r\`...\`` everywhere. `r'...'` is not valid JS. `grid(1, ...)` has no CSS: pass the card on its own. The paginator evens page fill, so a big block that does not fit leaves a gap: shrink or drop a decorative figure, or add a derivation to the gap.
