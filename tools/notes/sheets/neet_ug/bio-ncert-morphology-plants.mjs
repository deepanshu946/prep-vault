import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of root, stem, leaf, inflorescence, flower symmetry, aestivation, placentation, fruit/seed, and Fabaceae/Solanaceae/Liliaceae.',
  refs: ['NCERT Class 11 Biology — Ch. 5 (Morphology of Flowering Plants)', 'NEET UG Botany PYQs (2017–2025)'],
  scope: 'Root, stem, leaf modifications, inflorescence (racemose/cymose), flower parts & symmetry, ovary position, aestivation, androecium, placentation, fruit & seed, floral formulas (Fabaceae, Solanaceae, Liliaceae)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '36 MCQs (~4 Qs/yr)'],
  ['Top subtopic', 'Inflorescence & Flower (14 PYQs)'],
  ['Core skills', 'Example matching & floral formulas'],
  ['Common traps', 'Symmetry, ovary line, aleurone layer'],
])}

${MAP('Big-Picture Concept Map — Morphology of Flowering Plants', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="mp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="14" width="190" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="115" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. VEGETATIVE PARTS</text>
  <text x="115" y="49" text-anchor="middle" font-size="10" fill="#334155">Root · Stem · Leaf (13 PYQs)</text>

  <line x1="210" y1="37" x2="242" y2="37" stroke="#475569" stroke-width="1.5" marker-end="url(#mp-arr)"/>

  <rect x="245" y="14" width="195" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="342" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. REPRODUCTIVE SHOOT</text>
  <text x="342" y="49" text-anchor="middle" font-size="10" fill="#334155">Inflorescence &amp; Flower (14 PYQs)</text>

  <line x1="440" y1="37" x2="472" y2="37" stroke="#475569" stroke-width="1.5" marker-end="url(#mp-arr)"/>

  <rect x="475" y="14" width="185" height="46" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="567" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">3. POST-FERTILIZATION</text>
  <text x="567" y="49" text-anchor="middle" font-size="10" fill="#334155">Fruit &amp; Seed (6 PYQs)</text>

  <line x1="342" y1="60" x2="342" y2="86" stroke="#475569" stroke-width="1.5" marker-end="url(#mp-arr)"/>
  <line x1="115" y1="60" x2="115" y2="86" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="567" y1="60" x2="567" y2="86" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="115" y1="86" x2="567" y2="86" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>

  <rect x="130" y="96" width="420" height="40" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="340" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. FLORAL DESCRIPTION &amp; FAMILIES (3 PYQs)</text>
  <text x="340" y="128" text-anchor="middle" font-size="10" fill="#334155">Floral Formula Symbols · Fabaceae · Solanaceae · Liliaceae</text>
</svg>`, 'NEET UG asks direct NCERT examples from every box — Inflorescence/Flower alone drives ~39% of all PYQs.')}

<h3 data-sec="The Root">1. The Root (6 PYQs)</h3>
${C('Angiosperms show three root systems: <b>tap root</b> (direct elongation of radicle; primary root + lateral branches; e.g., mustard), <b>fibrous root</b> (primary root is short-lived, replaced by many roots from base of stem; e.g., wheat/monocots), and <b>adventitious root</b> (arise from parts other than radicle; e.g., grass, <i>Monstera</i>, banyan tree).')}

<figure style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="0" y="0" width="640" height="165" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Root body -->
  <path d="M 210 14 L 210 108 Q 210 132 195 142 Q 180 132 180 108 L 180 14 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <!-- Root cap -->
  <path d="M 176 122 Q 195 154 214 122 Q 195 135 176 122 Z" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
  <!-- Root hairs -->
  <path d="M 180 26 L 154 22 M 180 38 L 150 38 M 180 50 L 156 54 M 210 28 L 236 24 M 210 42 L 240 42 M 210 54 L 234 58" stroke="#64748b" stroke-width="1.2"/>
  <!-- Bracket lines -->
  <line x1="255" y1="18" x2="275" y2="18" stroke="#059669" stroke-width="1.5"/>
  <line x1="275" y1="18" x2="275" y2="62" stroke="#059669" stroke-width="1.5"/>
  <line x1="255" y1="62" x2="275" y2="62" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="36" font-size="11" font-weight="700" fill="#065f46">Region of Maturation</text>
  <text x="285" y="51" font-size="10" fill="#334155">Differentiated cells; root hairs absorb water &amp; minerals</text>

  <line x1="255" y1="68" x2="275" y2="68" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="275" y1="68" x2="275" y2="98" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="255" y1="98" x2="275" y2="98" stroke="#2563eb" stroke-width="1.5"/>
  <text x="285" y="81" font-size="11" font-weight="700" fill="#1e40af">Region of Elongation</text>
  <text x="285" y="95" font-size="10" fill="#334155">Rapid cell elongation &amp; enlargement; growth in length</text>

  <line x1="255" y1="103" x2="275" y2="103" stroke="#d97706" stroke-width="1.5"/>
  <line x1="275" y1="103" x2="275" y2="124" stroke="#d97706" stroke-width="1.5"/>
  <line x1="255" y1="124" x2="275" y2="124" stroke="#d97706" stroke-width="1.5"/>
  <text x="285" y="112" font-size="11" font-weight="700" fill="#92400e">Region of Meristematic Activity</text>
  <text x="285" y="125" font-size="10" fill="#334155">Small, thin-walled, dense protoplasm; divide repeatedly</text>

  <line x1="220" y1="138" x2="275" y2="144" stroke="#92400e" stroke-width="1.5"/>
  <text x="285" y="147" font-size="11" font-weight="700" fill="#78350f">Root Cap</text>
  <text x="342" y="147" font-size="10" fill="#334155">— Thimble-like; protects tender apex</text>

  <text x="85" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Root hairs</text>
  <text x="85" y="55" text-anchor="middle" font-size="9" fill="#64748b">(epidermal cells)</text>
  <line x1="122" y1="40" x2="148" y2="40" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
</svg>
<figcaption style="font-size:10px;color:#475569;">Figure 1: Regions of the root tip — root hairs arise strictly from the <b>region of maturation</b> (proximal to elongation).</figcaption>
</figure>

${T(['Modification Type', 'Function', 'Classic NCERT Examples'], [
  ['<b>Storage (Tap root)</b>', 'Swollen for food storage', 'Carrot, turnip'],
  ['<b>Storage (Adventitious)</b>', 'Swollen for food storage', 'Sweet potato'],
  ['<b>Prop roots</b>', 'Hanging mechanical support from branches', 'Banyan tree'],
  ['<b>Stilt roots</b>', 'Oblique support from lower stem nodes', 'Maize, sugarcane'],
  ['<b>Pneumatophores</b>', 'Negatively geotropic; O<sub>2</sub> respiration in swamps', '<i>Rhizophora</i>'],
])}

${key('Root hairs are <b>unicellular</b> extensions of epidermal cells in the region of maturation. Sweet potato = adventitious root; Potato = underground stem!')}

<h3 data-sec="The Stem">2. The Stem (1 PYQ)</h3>
${C('Develops from the <b>plumule</b> of the embryo. Bears <b>nodes</b> (where leaves are born) and <b>internodes</b> (portion between two nodes). Buds may be terminal or axillary.')}
${T(['Modification', 'Structure &amp; Function', 'NCERT Examples'], [
  ['<b>Underground stems</b>', 'Food storage &amp; perennation during stress', 'Potato (tuber), ginger, turmeric (rhizome), zaminkand, <i>Colocasia</i> (corm)'],
  ['<b>Stem tendrils</b>', 'Slender, spirally coiled from axillary buds; climbing', 'Gourds (cucumber, pumpkins, watermelon), grapevines'],
  ['<b>Thorns</b>', 'Woody, straight, pointed from axillary buds; protection', '<i>Citrus</i>, <i>Bougainvillea</i>'],
  ['<b>Phylloclade</b>', 'Flattened or fleshy cylindrical green stem for photosynthesis', '<i>Opuntia</i> (flattened), <i>Euphorbia</i> (cylindrical)'],
  ['<b>Runner</b>', 'Sub-aerial spread to new niches', 'Grass, strawberry'],
  ['<b>Stolon</b>', 'Slender lateral branch arches down to touch ground', 'Mint, jasmine'],
  ['<b>Offset</b>', 'Short internode with rosette of leaves &amp; tuft of roots', '<i>Pistia</i>, <i>Eichhornia</i>'],
  ['<b>Sucker</b>', 'Lateral branch from basal underground stem grows up', 'Banana, pineapple, <i>Chrysanthemum</i>'],
])}

<h3 data-sec="The Leaf">3. The Leaf (6 PYQs)</h3>
${C('A lateral, generally flattened structure borne on the stem at a node. Develops a bud in its axil (<b>axillary bud</b>). Consists of <b>leaf base</b>, <b>petiole</b>, and <b>lamina</b>.')}
${bento(
  span(6, VS('Reticulate vs Parallel Venation',
    ['<b>Reticulate</b>', 'Veinlets form a network', 'Typical of <b>dicots</b>'],
    ['<b>Parallel</b>', 'Veins run parallel within lamina', 'Typical of <b>monocots</b>']
  )),
  span(6, DEF('Leaf Base Modifications', '<b>Sheathing leaf base</b> expands into a sheath covering the stem (monocots). <b>Pulvinus</b> is a swollen leaf base (some leguminous plants).'))
)}

${T(['Feature', 'Type', 'NCERT Examples'], [
  ['<b>Leaf type</b>', 'Simple vs Pinnately compound vs Palmately compound', 'Neem (pinnately); Silk cotton (palmately)'],
  ['<b>Phyllotaxy</b>', '<b>Alternate</b> (1 leaf/node)', 'China rose, mustard, sunflower'],
  ['<b>Phyllotaxy</b>', '<b>Opposite</b> (pair of leaves/node)', '<i>Calotropis</i>, guava'],
  ['<b>Phyllotaxy</b>', '<b>Whorled</b> (&gt;2 leaves/node)', '<i>Alstonia</i>'],
  ['<b>Modifications</b>', 'Tendrils / Spines / Storage / Phyllode / Insectivorous', 'Pea (tendril); Cacti (spines); Onion &amp; garlic (fleshy storage); Australian <i>Acacia</i> (phyllode); Pitcher plant &amp; Venus fly-trap'],
])}
${trap('<b>Stem vs Leaf tendrils:</b> Pea has <i>leaf</i> tendrils; gourds &amp; grapevines have <i>stem</i> tendrils. <b>Thorns vs Spines:</b> <i>Citrus</i>/<i>Bougainvillea</i> = stem thorns; Cacti = leaf spines.')}

<h3 data-sec="Inflorescence & Flower">4. Inflorescence &amp; Flower (14 PYQs)</h3>
${C('A <b>flower is a modified shoot</b> wherein the shoot apical meristem changes to floral meristem. Internodes do not elongate and the axis gets condensed to produce floral appendages laterally at successive nodes instead of leaves. The arrangement of flowers on the floral axis is <b>inflorescence</b>.')}
${VS('Racemose vs Cymose Inflorescence',
  ['<b>Racemose</b>', 'Main axis continues to grow (indeterminate)', 'Flowers borne laterally in <b>acropetal</b> order (older at base, younger at apex)'],
  ['<b>Cymose</b>', 'Main axis terminates in a flower (determinate)', 'Flowers borne in <b>basipetal</b> order (older at apex, younger at base)']
)}

${T(['Symmetry', 'Definition &amp; Symbol', 'NCERT Examples'], [
  ['<b>Actinomorphic</b> (radial)', 'Divided into 2 equal radial halves in any radial plane; symbol: $\\oplus$', 'Mustard, <i>Datura</i>, chilli'],
  ['<b>Zygomorphic</b> (bilateral)', 'Divided into 2 similar halves in only one vertical plane; symbol: $\\%$', 'Pea, gulmohur, bean, <i>Cassia</i>'],
  ['<b>Asymmetric</b> (irregular)', 'Cannot be divided into 2 similar halves by any vertical plane', 'Canna'],
])}

<figure style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="0" y="0" width="660" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Hypogynous -->
  <g transform="translate(110,82)">
    <ellipse cx="0" cy="-16" rx="16" ry="22" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
    <path d="M 0 -38 L 0 -54" stroke="#15803d" stroke-width="2"/>
    <circle cx="0" cy="-56" r="4" fill="#15803d"/>
    <path d="M -26 12 Q 0 18 26 12" fill="none" stroke="#92400e" stroke-width="3"/>
    <path d="M -18 12 Q -36 -10 -32 -32 M 18 12 Q 36 -10 32 -32" fill="none" stroke="#ec4899" stroke-width="2"/>
    <path d="M -14 10 L -22 -24 M 14 10 L 22 -24" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="-22" cy="-26" r="3" fill="#d97706"/>
    <circle cx="22" cy="-26" r="3" fill="#d97706"/>
    <text x="0" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Hypogynous</text>
    <text x="0" y="48" text-anchor="middle" font-size="9.5" fill="#475569">Ovary: Superior (G underline)</text>
    <text x="0" y="60" text-anchor="middle" font-size="9" fill="#64748b">Mustard, China rose, brinjal</text>
  </g>
  <!-- Perigynous -->
  <g transform="translate(330,82)">
    <path d="M -32 -12 Q -30 22 0 22 Q 30 22 32 -12" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="0" cy="-4" rx="14" ry="18" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
    <path d="M 0 -22 L 0 -46" stroke="#15803d" stroke-width="2"/>
    <circle cx="0" cy="-48" r="4" fill="#15803d"/>
    <path d="M -32 -12 Q -46 -28 -40 -42 M 32 -12 Q 46 -28 40 -42" fill="none" stroke="#ec4899" stroke-width="2"/>
    <path d="M -28 -12 L -32 -36 M 28 -12 L 32 -36" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="-32" cy="-38" r="3" fill="#d97706"/>
    <circle cx="32" cy="-38" r="3" fill="#d97706"/>
    <text x="0" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Perigynous</text>
    <text x="0" y="48" text-anchor="middle" font-size="9.5" fill="#475569">Ovary: Half-inferior (G dash)</text>
    <text x="0" y="60" text-anchor="middle" font-size="9" fill="#64748b">Plum, rose, peach</text>
  </g>
  <!-- Epigynous -->
  <g transform="translate(550,82)">
    <path d="M -24 -18 Q -28 20 0 20 Q 28 20 24 -18 Z" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="0" cy="1" rx="14" ry="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
    <path d="M 0 -13 L 0 -46" stroke="#15803d" stroke-width="2"/>
    <circle cx="0" cy="-48" r="4" fill="#15803d"/>
    <path d="M -22 -18 Q -38 -36 -32 -48 M 22 -18 Q 38 -36 32 -48" fill="none" stroke="#ec4899" stroke-width="2"/>
    <path d="M -18 -18 L -22 -42 M 18 -18 L 22 -42" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="-22" cy="-44" r="3" fill="#d97706"/>
    <circle cx="22" cy="-44" r="3" fill="#d97706"/>
    <text x="0" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Epigynous</text>
    <text x="0" y="48" text-anchor="middle" font-size="9.5" fill="#475569">Ovary: Inferior (G overbar)</text>
    <text x="0" y="60" text-anchor="middle" font-size="9" fill="#64748b">Guava, cucumber, ray florets</text>
  </g>
</svg>
<figcaption style="font-size:10px;color:#475569;">Figure 2: Flower types based on position of calyx, corolla, and androecium relative to the ovary.</figcaption>
</figure>

${NCERT('<b>Floral Formula Symbols:</b> $\\text{Br}$ = bracteate, $\\text{K}$ = calyx, $\\text{C}$ = corolla, $\\text{P}$ = perianth, $\\text{A}$ = androecium, $\\text{G}$ = gynoecium, $\\underline{G}$ = superior ovary, $\\overline{G}$ = inferior ovary, $\\oplus$ = actinomorphic, $\\%$ = zygomorphic. Fusion is indicated by enclosing the figure in brackets, e.g., $K_{(5)}$; adhesion by a line drawn above the symbols.')}

<h3 data-sec="Aestivation & Androecium">5. Aestivation, Androecium &amp; Placentation</h3>
${C('<b>Aestivation</b> is the mode of arrangement of sepals or petals in a floral bud with respect to other members of the same whorl.')}

<figure style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="0" y="0" width="660" height="128" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Valvate -->
  <g transform="translate(82,52)">
    <path d="M -26 -10 Q -12 -32 10 -26" fill="none" stroke="#2563eb" stroke-width="3.5"/>
    <path d="M 16 -22 Q 34 -4 24 18" fill="none" stroke="#2563eb" stroke-width="3.5"/>
    <path d="M 18 24 Q -4 36 -24 20" fill="none" stroke="#2563eb" stroke-width="3.5"/>
    <path d="M -28 12 Q -34 -2 -26 -10" fill="none" stroke="#2563eb" stroke-width="3.5"/>
    <text x="0" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Valvate</text>
    <text x="0" y="61" text-anchor="middle" font-size="9" fill="#475569">No overlap · Calotropis</text>
  </g>
  <!-- Twisted -->
  <g transform="translate(248,52)">
    <path d="M -24 -12 Q -8 -30 14 -24" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
    <path d="M 10 -26 Q 32 -12 26 12" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
    <path d="M 28 8 Q 10 32 -14 26" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
    <path d="M -10 28 Q -34 12 -26 -14" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
    <text x="0" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Twisted</text>
    <text x="0" y="61" text-anchor="middle" font-size="9" fill="#475569">Regular overlap · China rose,</text>
    <text x="0" y="71" text-anchor="middle" font-size="9" fill="#475569">lady's finger, cotton</text>
  </g>
  <!-- Imbricate -->
  <g transform="translate(414,52)">
    <path d="M -28 -10 Q -8 -32 16 -22" fill="none" stroke="#059669" stroke-width="3.5"/>
    <path d="M 20 -18 Q 34 2 22 20" fill="none" stroke="#059669" stroke-width="3.5"/>
    <path d="M 14 26 Q -8 34 -24 18" fill="none" stroke="#059669" stroke-width="3.5"/>
    <path d="M -22 10 Q -32 -4 -22 -14" fill="none" stroke="#059669" stroke-width="3.5"/>
    <text x="0" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Imbricate</text>
    <text x="0" y="61" text-anchor="middle" font-size="9" fill="#475569">Irregular · Cassia, gulmohur</text>
  </g>
  <!-- Vexillary -->
  <g transform="translate(578,52)">
    <path d="M -28 -6 Q 0 -36 28 -6" fill="none" stroke="#d97706" stroke-width="4"/>
    <path d="M -22 2 Q -28 18 -14 22" fill="none" stroke="#d97706" stroke-width="3"/>
    <path d="M 22 2 Q 28 18 14 22" fill="none" stroke="#d97706" stroke-width="3"/>
    <path d="M -10 24 Q 0 32 10 24" fill="none" stroke="#d97706" stroke-width="3.5"/>
    <text x="0" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Vexillary (Papilionaceous)</text>
    <text x="0" y="61" text-anchor="middle" font-size="9" fill="#475569">1 Standard · 2 Wings · 2 Keel</text>
    <text x="0" y="71" text-anchor="middle" font-size="9" fill="#475569">Pea, bean</text>
  </g>
</svg>
<figcaption style="font-size:10px;color:#475569;">Figure 3: Four types of aestivation in floral buds (memorize exact NCERT examples for matching Qs).</figcaption>
</figure>

${T(['Androecium Term', 'Condition / Fusion', 'NCERT Examples'], [
  ['<b>Epipetalous</b>', 'Stamens attached to petals', 'Brinjal'],
  ['<b>Epiphyllous</b>', 'Stamens attached to perianth', 'Lily'],
  ['<b>Monoadelphous</b>', 'Stamens united into 1 bundle', 'China rose'],
  ['<b>Diadelphous</b>', 'Stamens united into 2 bundles (9+1)', 'Pea'],
  ['<b>Polyadelphous</b>', 'Stamens united into &gt;2 bundles', '<i>Citrus</i>'],
  ['<b>Varying filament length</b>', 'Different lengths within a flower', '<i>Salvia</i>, mustard'],
])}

<figure style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="0" y="0" width="660" height="120" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Marginal -->
  <g transform="translate(68,48)">
    <ellipse cx="0" cy="0" rx="18" ry="26" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <line x1="-15" y1="-16" x2="-15" y2="16" stroke="#047857" stroke-width="2"/>
    <circle cx="-10" cy="-10" r="3.5" fill="#dc2626"/>
    <circle cx="-10" cy="0" r="3.5" fill="#dc2626"/>
    <circle cx="-10" cy="10" r="3.5" fill="#dc2626"/>
    <text x="0" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Marginal</text>
    <text x="0" y="54" text-anchor="middle" font-size="8.5" fill="#475569">Pea</text>
  </g>
  <!-- Axile -->
  <g transform="translate(198,48)">
    <circle cx="0" cy="0" r="24" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <line x1="0" y1="-24" x2="0" y2="24" stroke="#059669" stroke-width="1.5"/>
    <line x1="-21" y1="12" x2="21" y2="-12" stroke="#059669" stroke-width="1.5"/>
    <line x1="21" y1="12" x2="-21" y2="-12" stroke="#059669" stroke-width="1.5"/>
    <circle cx="-5" cy="-4" r="3.5" fill="#dc2626"/>
    <circle cx="5" cy="-4" r="3.5" fill="#dc2626"/>
    <circle cx="0" cy="7" r="3.5" fill="#dc2626"/>
    <text x="0" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Axile</text>
    <text x="0" y="54" text-anchor="middle" font-size="8.5" fill="#475569">China rose, tomato, lemon</text>
  </g>
  <!-- Parietal -->
  <g transform="translate(330,48)">
    <circle cx="0" cy="0" r="24" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <circle cx="0" cy="-19" r="3.5" fill="#dc2626"/>
    <circle cx="-16" cy="10" r="3.5" fill="#dc2626"/>
    <circle cx="16" cy="10" r="3.5" fill="#dc2626"/>
    <text x="0" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Parietal</text>
    <text x="0" y="54" text-anchor="middle" font-size="8.5" fill="#475569">Mustard, Argemone</text>
  </g>
  <!-- Free Central -->
  <g transform="translate(462,48)">
    <circle cx="0" cy="0" r="24" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <circle cx="0" cy="0" r="5" fill="#047857"/>
    <circle cx="0" cy="-9" r="3.2" fill="#dc2626"/>
    <circle cx="8" cy="4" r="3.2" fill="#dc2626"/>
    <circle cx="-8" cy="4" r="3.2" fill="#dc2626"/>
    <text x="0" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Free central</text>
    <text x="0" y="54" text-anchor="middle" font-size="8.5" fill="#475569">Dianthus, Primrose</text>
  </g>
  <!-- Basal -->
  <g transform="translate(592,48)">
    <ellipse cx="0" cy="0" rx="20" ry="24" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <circle cx="0" cy="14" r="5" fill="#dc2626"/>
    <text x="0" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Basal</text>
    <text x="0" y="54" text-anchor="middle" font-size="8.5" fill="#475569">Sunflower, marigold</text>
  </g>
</svg>
<figcaption style="font-size:10px;color:#475569;">Figure 4: Types of placentation — arrangement of ovules within the ovary.</figcaption>
</figure>

<h3 data-sec="The Fruit & Seed">6. The Fruit &amp; The Seed (6 PYQs)</h3>
${C('A <b>true fruit</b> develops solely from the ovary after fertilisation; a <b>false fruit</b> involves floral parts like the thalamus (e.g., apple, strawberry, cashew). A <b>parthenocarpic fruit</b> forms without fertilisation (e.g., banana). <b>Drupe</b> (mango, coconut) develops from a monocarpellary superior ovary and is one-seeded: in mango mesocarp is fleshy &amp; edible; in coconut mesocarp is <b>fibrous</b>.')}

<figure style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 640 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="0" y="0" width="640" height="140" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Outer grain -->
  <ellipse cx="195" cy="70" rx="115" ry="52" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
  <!-- Aleurone layer -->
  <path d="M 105 38 Q 195 16 290 42 Q 305 70 285 100 Q 195 120 105 102 Z" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6,3"/>
  <!-- Scutellum -->
  <path d="M 178 44 Q 145 70 178 96 L 190 96 Q 195 70 190 44 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <!-- Plumule / Radicle -->
  <rect x="135" y="52" width="18" height="16" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <rect x="135" y="72" width="18" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <!-- Labels -->
  <text x="235" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Endosperm</text>
  <text x="235" y="81" text-anchor="middle" font-size="9" fill="#475569">(starchy, bulky)</text>

  <line x1="255" y1="26" x2="365" y2="26" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="372" y="30" font-size="10.5" font-weight="700" fill="#5b21b6">Aleurone layer</text>
  <text x="454" y="30" font-size="9.5" fill="#334155">— protein-rich outer layer</text>

  <line x1="184" y1="54" x2="365" y2="54" stroke="#15803d" stroke-width="1.3"/>
  <text x="372" y="58" font-size="10.5" font-weight="700" fill="#166534">Scutellum</text>
  <text x="428" y="58" font-size="9.5" fill="#334155">— single large shield-shaped cotyledon</text>

  <line x1="144" y1="56" x2="365" y2="82" stroke="#2563eb" stroke-width="1.2"/>
  <text x="372" y="86" font-size="10.5" font-weight="700" fill="#1e40af">Plumule (in Coleoptile)</text>
  <text x="498" y="86" font-size="9.5" fill="#334155">— forms shoot</text>

  <line x1="144" y1="84" x2="365" y2="110" stroke="#dc2626" stroke-width="1.2"/>
  <text x="372" y="114" font-size="10.5" font-weight="700" fill="#991b1b">Radicle (in Coleorhiza)</text>
  <text x="498" y="114" font-size="9.5" fill="#334155">— forms root</text>

  <text x="45" y="74" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Seed coat</text>
  <text x="45" y="86" text-anchor="middle" font-size="9" fill="#64748b">+ pericarp</text>
  <line x1="76" y1="74" x2="88" y2="74" stroke="#78350f" stroke-width="1.2"/>
</svg>
<figcaption style="font-size:10px;color:#475569;">Figure 5: Structure of a monocotyledonous (maize) seed — endosperm is separated from embryo by the <b>aleurone layer</b>.</figcaption>
</figure>

${key('<b>Endospermic (albuminous)</b> seeds retain endosperm (e.g., castor in dicots; most monocots like wheat/maize). <b>Non-endospermic</b> seeds consume it fully (e.g., bean, gram, pea; <i>orchids</i> in monocots).')}

<h3 data-sec="Important Angiosperm Families">7. Fabaceae, Solanaceae &amp; Liliaceae (3 PYQs)</h3>
${MATRIX(['Feature', 'Fabaceae (Papilionoideae)', 'Solanaceae (Potato family)', 'Liliaceae (Lily family)'], [
  ['<b>Symmetry</b>', 'Zygomorphic ($\\%$)', 'Actinomorphic ($\\oplus$)', 'Actinomorphic ($\\oplus$)'],
  ['<b>Perianth / Calyx / Corolla</b>', 'K<sub>(5)</sub> imbricate/valvate; C<sub>1+2+(2)</sub> vexillary', 'K<sub>(5)</sub> persistent; C<sub>(5)</sub> valvate', 'P<sub>(3+3)</sub> perianth (often united)'],
  ['<b>Androecium</b>', 'A<sub>(9)+1</sub> <b>diadelphous</b>, dithecous', 'A<sub>5</sub> <b>epipetalous</b>', 'A<sub>3+3</sub> <b>epiphyllous</b>'],
  ['<b>Gynoecium</b>', '$\\underline{G}_1$ monocarpellary, marginal', '$\\underline{G}_{(2)}$ bicarpellary, axile, swollen placenta', '$\\underline{G}_{(3)}$ tricarpellary, axile'],
  ['<b>Fruit &amp; Seed</b>', 'Legume; non-endospermic', 'Berry or capsule; endospermic', 'Capsule (rarely berry); endospermic'],
  ['<b>Floral Formula</b>', '$\\% \\, \\text{⚥} \\, K_{(5)} \\, C_{1+2+(2)} \\, A_{(9)+1} \\, \\underline{G}_1$', '$\\oplus \\, \\text{⚥} \\, K_{(5)} \\, \\widehat{C_{(5)} \\, A_5} \\, \\underline{G}_{(2)}$', '$\\text{Br} \\, \\oplus \\, \\text{⚥} \\, \\widehat{P_{(3+3)} \\, A_{3+3}} \\, \\underline{G}_{(3)}$'],
  ['<b>Key Examples</b>', 'Pea, bean, <i>Indigofera</i>, <i>Sesbania</i>, <i>Trifolium</i>, <i>Mulaithi</i>', 'Tomato, brinjal, potato, chilli, belladonna, <i>Ashwagandha</i>, <i>Petunia</i>', 'Tulip, <i>Gloriosa</i>, <i>Aloe</i>, <i>Asparagus</i>, <i>Colchicum</i>'],
])}

<h3 data-sec="Worked examples">Worked examples (NEET UG PYQs)</h3>
${ex('1. Floral formula symbols (NEET 2025)',
  'Statement I: In a floral formula, $\\oplus$ stands for zygomorphic and $\\overline{G}$ for inferior ovary. Statement II: $\\oplus$ stands for actinomorphic and $\\underline{G}$ for superior ovary.',
  '<b>Statement I is incorrect, Statement II is correct.</b> $\\oplus$ = actinomorphic (radial symmetry); $\\%$ = zygomorphic. Line below $G$ ($\\underline{G}$) = superior ovary; line above $G$ ($\\overline{G}$) = inferior ovary.')}

${ex('2. Monocot seed layer (NEET 2025)',
  'In the seeds of cereals, the outer covering of endosperm separates the embryo by a protein-rich layer called:',
  '<b>Aleurone layer.</b> Found in monocot grains like maize and wheat; lies directly outside the starchy endosperm and is proteinaceous (triploid, 3n).')}

${ex('3. Zygomorphic flower example (NEET 2025)',
  'Which of the following is an example of a zygomorphic flower? (Pea / Mustard / <i>Datura</i> / Chilli)',
  '<b>Pea.</b> Mustard, <i>Datura</i>, and chilli are actinomorphic ($\\oplus$). Zygomorphic ($\\%$) examples: pea, gulmohur, bean, <i>Cassia</i>.')}

${ex('4. Stamen types matching (NEET 2024)',
  'Match: A. Monoadelphous, B. Diadelphous, C. Polyadelphous, D. Epiphyllous with I. <i>Citrus</i>, II. Pea, III. Lily, IV. China-rose.',
  '<b>A–IV, B–II, C–I, D–III.</b> China-rose = monoadelphous; Pea = diadelphous (9+1); <i>Citrus</i> = polyadelphous; Lily = epiphyllous (attached to perianth).')}

${ex('5. Family Fabaceae specific stamens (NEET 2023)',
  'With respect to stamens, pick the characteristic specific to Fabaceae but not found in Solanaceae or Liliaceae.',
  '<b>Diadelphous and dithecous anthers.</b> Fabaceae has $A_{(9)+1}$; Solanaceae has epipetalous $A_5$; Liliaceae has epiphyllous $A_{3+3}$.')}

${ex('6. Axile placentation (NEET 2023)',
  'Axile placentation is observed in which group of plants?',
  '<b>China rose, tomato, and lemon</b> (ovules attached to central axis in a multilocular ovary). Contrast with marginal (pea), parietal (mustard, <i>Argemone</i>), free central (<i>Dianthus</i>, primrose), basal (sunflower, marigold).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Symmetry:</b> $\\oplus$ actinomorphic (mustard, <i>Datura</i>, chilli) vs $\\%$ zygomorphic (pea, gulmohur, bean, <i>Cassia</i>) vs asymmetric (canna).',
  '<b>Ovary position:</b> Hypogynous/superior (mustard, china rose, brinjal); Perigynous/half-inferior (plum, rose, peach); Epigynous/inferior (guava, cucumber, ray florets of sunflower).',
  '<b>Aestivation:</b> Valvate (<i>Calotropis</i>), Twisted (china rose, lady’s finger, cotton), Imbricate (<i>Cassia</i>, gulmohur), Vexillary (pea, bean).',
  '<b>Placentation:</b> Marginal (pea), Axile (china rose, tomato, lemon), Parietal (mustard, <i>Argemone</i>), Free central (<i>Dianthus</i>, primrose), Basal (sunflower, marigold).',
  '<b>Fruit traps:</b> Apple/strawberry/cashew = false fruits; mango mesocarp = fleshy, coconut mesocarp = fibrous; banana = parthenocarpic.',
  '<b>Families:</b> Fabaceae (diadelphous, vexillary, marginal), Solanaceae (epipetalous, persistent calyx, swollen placenta), Liliaceae (perianth, epiphyllous, tricarpellary).',
])}
{{CTA}}`
