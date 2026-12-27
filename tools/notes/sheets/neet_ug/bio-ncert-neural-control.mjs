import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NEET UG revision of Neural Control and Coordination — neuron structure, resting & action potentials, synapses, CNS & limbic system, reflex arc, and human eye & ear.',
  refs: ['NCERT Class 11 Biology Ch. 21', 'NEET UG 2017–2025 PYQs'],
  scope: 'Neuron structure & types, nerve impulse conduction, electrical vs chemical synapse, CNS (forebrain, midbrain, hindbrain, limbic system), reflex arc, human eye & ear',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs (2017–25)', '11'], ['Weightage', '1–2 Qs / yr'], ['Focus', 'Eye/Ear · Brain · Impulse'], ['Traps', 'Brain stem · Ossicles']])}

${MAP('Big-Picture Concept Map: Neural Control & Coordination', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="nc-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="34" rx="8" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Human Neural System</text>

  <line x1="290" y1="44" x2="115" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#nc-arr1)"/>
  <line x1="340" y1="44" x2="340" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#nc-arr1)"/>
  <line x1="390" y1="44" x2="565" y2="72" stroke="#475569" stroke-width="1.5" marker-end="url(#nc-arr1)"/>

  <rect x="20" y="75" width="190" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="95" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1. Neuron &amp; Impulse (4 PYQs)</text>
  <text x="115" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Nissl bodies · Resting −70 mV</text>
  <text x="115" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Action potential · Synapse</text>

  <rect x="245" y="75" width="190" height="68" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="340" y="95" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">2. CNS &amp; Reflex (3 PYQs)</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Forebrain · Limbic system</text>
  <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Brain stem · Reflex arc</text>

  <rect x="470" y="75" width="190" height="68" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="565" y="95" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">3. Sense Organs (4 PYQs)</text>
  <text x="565" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Eye: Fovea · Iris · Lens</text>
  <text x="565" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Ear: Ossicles · Organ of Corti</text>
</svg>`, 'High-yield roadmap across the 3 NEET UG subtopics.')}

<h3 data-sec="Neural System & Neuron Structure">1. Neural System &amp; Neuron Structure</h3>
${C('The human neural system is divided into the <b>Central Neural System (CNS)</b> — brain and spinal cord (site of information processing and control) — and the <b>Peripheral Neural System (PNS)</b> — all nerves associated with the CNS. PNS comprises <b>afferent (sensory)</b> fibres (tissue → CNS) and <b>efferent (motor)</b> fibres (CNS → tissue), further split into the <b>somatic neural system</b> (CNS → skeletal muscles) and <b>autonomic neural system</b> (CNS → involuntary organs &amp; smooth muscles; sympathetic and parasympathetic).')}

${DEF('Neuron', 'The structural and functional unit of the neural system, composed of three major parts: <b>cell body (cyton/soma)</b> containing cytoplasm with typical organelles and granular <b>Nissl’s granules</b>, short branched <b>dendrites</b> (also containing Nissl’s granules, conduct impulses toward cell body), and a single long <b>axon</b> ending in branched <b>synaptic knobs</b> with neurotransmitter-filled vesicles.')}

${T(['Neuron Type', 'Processes', 'Location (NCERT High-Yield)'],
[['<b>Multipolar</b>', '1 axon + ≥2 dendrites', 'Cerebral cortex'],
 ['<b>Bipolar</b>', '1 axon + 1 dendrite', 'Retina of eye'],
 ['<b>Unipolar</b>', 'Cell body with 1 axon only', 'Embryonic stage']])}

${VS('Myelinated Nerve Fibres', 'Wrapped by <b>Schwann cells</b> forming a myelin sheath; gaps between adjacent sheaths are <b>Nodes of Ranvier</b>. Found in <b>spinal and cranial nerves</b>. Fast saltatory conduction.',
'Non-Myelinated Nerve Fibres', 'Enclosed by Schwann cells that <b>do NOT form a myelin sheath</b> around the axon. Found in <b>autonomous and somatic neural systems</b>. Slower continuous conduction.')}

${NCERT('Nissl’s granules are mainly composed of free ribosomes and rough endoplasmic reticulum (RER), involved in protein synthesis; they are present in the cell body and dendrites, but absent in the axon.')}
${trap('<b>Nissl’s bodies trap (NEET 2018):</b> They are NOT composed of DNA, lipids, or proteins alone — the exact NCERT/PYQ answer is <b>free ribosomes and RER</b>.')}

<h3 data-sec="Nerve Impulse & Action Potential">2. Generation &amp; Conduction of Nerve Impulse</h3>
${C('Neurons are excitable cells because their membranes are in a <b>polarised state</b>. Different types of ion channels on the axonal membrane are selectively permeable to different ions. At rest, the axonal membrane is comparatively <b>more permeable to $\\mathrm{K^+}$ ions</b> and nearly impermeable to $\\mathrm{Na^+}$ ions, and impermeable to negatively charged proteins in the axoplasm.')}

${bento(
  span(6, F('Resting Potential', 'V_{\\mathrm{rest}} \\approx -70\\,\\mathrm{mV}', 'Outside +ve, inside −ve (polarised)')),
  span(6, F('Na+/K+ ATPase Pump', '3\\,\\mathrm{Na^+} \\text{ out} : 2\\,\\mathrm{K^+} \\text{ in}', 'Active transport maintaining ionic gradient'))
)}

<div class="svg-wrap" style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:100%;height:auto;">
  <rect x="0" y="0" width="660" height="215" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="330" y="20" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Action Potential Curve (Membrane Potential vs Time)</text>
  <!-- Axes -->
  <line x1="75" y1="35" x2="75" y2="180" stroke="#334155" stroke-width="1.5"/>
  <line x1="75" y1="180" x2="620" y2="180" stroke="#334155" stroke-width="1.5"/>
  <!-- Y ticks -->
  <line x1="70" y1="50" x2="600" y2="50" stroke="#cbd5e1" stroke-dasharray="4,3"/>
  <text x="64" y="54" text-anchor="end" fill="#475569" font-size="10">+30 mV</text>
  <line x1="70" y1="90" x2="600" y2="90" stroke="#cbd5e1" stroke-dasharray="4,3"/>
  <text x="64" y="94" text-anchor="end" fill="#475569" font-size="10">0 mV</text>
  <line x1="70" y1="130" x2="600" y2="130" stroke="#f59e0b" stroke-dasharray="5,3"/>
  <text x="64" y="134" text-anchor="end" fill="#b45309" font-size="10" font-weight="600">−55 mV</text>
  <line x1="70" y1="150" x2="600" y2="150" stroke="#cbd5e1" stroke-dasharray="4,3"/>
  <text x="64" y="154" text-anchor="end" fill="#475569" font-size="10">−70 mV</text>
  <text x="64" y="171" text-anchor="end" fill="#475569" font-size="10">−85 mV</text>
  <!-- Curve -->
  <path d="M 85 150 L 175 150 C 195 150, 205 142, 220 130 C 240 105, 255 52, 275 50 C 295 52, 325 130, 355 162 C 375 174, 415 160, 460 150 L 600 150" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
  <!-- Labels -->
  <text x="130" y="142" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="600">Resting state</text>
  <text x="130" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">(polarised)</text>
  <text x="200" y="122" text-anchor="end" fill="#b45309" font-size="9" font-weight="600">Threshold</text>
  <text x="216" y="88" text-anchor="end" fill="#dc2626" font-size="10" font-weight="700">Depolarization</text>
  <text x="216" y="100" text-anchor="end" fill="#dc2626" font-size="8.5">(Na+ influx)</text>
  <text x="275" y="42" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Peak (Action potential)</text>
  <text x="348" y="88" text-anchor="start" fill="#059669" font-size="10" font-weight="700">Repolarization</text>
  <text x="348" y="100" text-anchor="start" fill="#059669" font-size="8.5">(K+ efflux)</text>
  <text x="380" y="177" text-anchor="middle" fill="#7c3aed" font-size="9" font-weight="600">Hyperpolarization</text>
  <text x="530" y="142" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="600">Refractory recovery</text>
  <text x="530" y="164" text-anchor="middle" fill="#64748b" font-size="8.5">(Na+/K+ pump restores)</text>
  <text x="340" y="200" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Time (ms) →</text>
  <text x="18" y="110" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" transform="rotate(-90 18 110)">Potential (mV)</text>
</svg>
</div>

${STEPS('Mechanism of Action Potential & Conduction', [
  '<b>Resting state (−70 mV):</b> High $\\mathrm{K^+}$ permeability + $\\mathrm{Na^+/K^+}$ pump (3 $\\mathrm{Na^+}$ out, 2 $\\mathrm{K^+}$ in) keep the outer surface positively charged and inner surface negatively charged.',
  '<b>Depolarization:</b> Stimulus applied at site A makes membrane freely permeable to $\\mathrm{Na^+}$, causing rapid $\\mathrm{Na^+}$ influx; polarity reverses (outer −ve, inner +ve). This reversed potential is the <b>action potential (nerve impulse)</b>.',
  '<b>Propagation:</b> Current flows from A to B on the inner surface and B to A on the outer surface, depolarizing site B and moving the impulse forward.',
  '<b>Repolarization &amp; Hyperpolarization:</b> Rapid $\\mathrm{Na^+}$ influx is short-lived; $\\mathrm{K^+}$ permeability rises, causing $\\mathrm{K^+}$ efflux that restores resting potential (with brief undershoot).',
])}

<h3 data-sec="Synapses: Electrical vs Chemical">3. Transmission of Impulses Across Synapses</h3>
${C('A nerve impulse is transmitted from one neuron to another through junctions called <b>synapses</b>, formed by the membranes of a <b>pre-synaptic neuron</b> and a <b>post-synaptic neuron</b>, which may or may not be separated by a fluid-filled gap called the <b>synaptic cleft</b>.')}

<div class="svg-wrap" style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:100%;height:auto;">
  <rect x="0" y="0" width="660" height="175" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="330" y="19" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Chemical Synapse Transmission</text>
  <!-- Presynaptic knob -->
  <path d="M 45 55 L 180 55 C 235 55, 275 38, 295 88 C 275 138, 235 121, 180 121 L 45 121" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="125" y="77" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">Pre-synaptic knob</text>
  <text x="125" y="92" text-anchor="middle" fill="#334155" font-size="8.5">Action potential arrives</text>
  <text x="125" y="106" text-anchor="middle" fill="#334155" font-size="8.5">Ca2+ enters → exocytosis</text>
  <!-- Vesicles -->
  <circle cx="235" cy="70" r="10" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <circle cx="255" cy="96" r="10" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <circle cx="230" cy="108" r="8" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <text x="235" y="45" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="600">Synaptic vesicles</text>
  <!-- Synaptic cleft -->
  <rect x="298" y="40" width="58" height="96" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="3,2"/>
  <text x="327" y="152" text-anchor="middle" fill="#475569" font-size="9" font-weight="600">Synaptic cleft</text>
  <!-- Neurotransmitter dots -->
  <circle cx="312" cy="72" r="3" fill="#dc2626"/>
  <circle cx="328" cy="84" r="3" fill="#dc2626"/>
  <circle cx="340" cy="98" r="3" fill="#dc2626"/>
  <circle cx="318" cy="102" r="3" fill="#dc2626"/>
  <circle cx="338" cy="70" r="3" fill="#dc2626"/>
  <text x="327" y="34" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="600">Neurotransmitters</text>
  <!-- Postsynaptic membrane -->
  <path d="M 615 55 L 440 55 C 390 55, 368 62, 360 88 C 368 114, 390 121, 440 121 L 615 121" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
  <!-- Receptors -->
  <rect x="357" y="68" width="12" height="10" rx="2" fill="#059669"/>
  <rect x="357" y="88" width="12" height="10" rx="2" fill="#059669"/>
  <rect x="357" y="106" width="12" height="8" rx="2" fill="#059669"/>
  <text x="495" y="77" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">Post-synaptic neuron</text>
  <text x="495" y="92" text-anchor="middle" fill="#334155" font-size="8.5">Receptors bind neurotransmitter</text>
  <text x="495" y="106" text-anchor="middle" fill="#334155" font-size="8.5">Ion channels open → new potential</text>
  <text x="445" y="152" text-anchor="middle" fill="#065f46" font-size="8.5">(Excitatory or Inhibitory)</text>
</svg>
</div>

${T(['Feature', 'Electrical Synapse', 'Chemical Synapse'],
[['Pre- &amp; post-synaptic gap', 'Very close proximity (no wide cleft)', 'Separated by fluid-filled synaptic cleft'],
 ['Impulse transfer', 'Direct electric current via gap junctions', 'Chemicals called <b>neurotransmitters</b>'],
 ['Speed', 'Very fast (like single axon)', 'Slower than electrical'],
 ['Occurrence in humans', 'Rare in our system', 'Most common type']])}

${key('In a chemical synapse, the new potential generated in the post-synaptic neuron may be either <b>excitatory or inhibitory</b>. Impulse conduction across a chemical synapse is always <b>unidirectional</b> (pre → post).')}

<h3 data-sec="Central Neural System (Brain)">4. Central Neural System (Human Brain)</h3>
${C('The brain is protected by the skull and three <b>cranial meninges</b>: outer <b>dura mater</b>, thin middle <b>arachnoid</b>, and inner <b>pia mater</b> (in direct contact with brain tissue). It is divided into three major parts: <b>Forebrain</b>, <b>Midbrain</b>, and <b>Hindbrain</b>.')}

<div class="svg-wrap" style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 205" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:100%;height:auto;">
  <rect x="0" y="0" width="660" height="205" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="330" y="19" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Major Parts of Human Brain (Sagittal Schematic)</text>
  <!-- Cerebrum -->
  <path d="M 155 110 C 130 55, 210 30, 325 32 C 425 34, 465 70, 445 118 C 430 132, 390 128, 355 118 C 300 102, 230 112, 155 110 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="300" y="64" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Cerebrum (Forebrain)</text>
  <!-- Corpus callosum -->
  <path d="M 245 92 C 280 78, 340 78, 370 92" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>
  <text x="308" y="83" text-anchor="middle" fill="#1e40af" font-size="8.5" font-weight="600">Corpus callosum</text>
  <!-- Thalamus & Hypothalamus -->
  <ellipse cx="305" cy="112" rx="28" ry="12" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <text x="305" y="115" text-anchor="middle" fill="#92400e" font-size="8" font-weight="700">Thalamus</text>
  <rect x="275" y="126" width="58" height="14" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
  <text x="304" y="136" text-anchor="middle" fill="#9a3412" font-size="7.5" font-weight="700">Hypothalamus</text>
  <!-- Midbrain -->
  <rect x="335" y="122" width="38" height="18" rx="4" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="354" y="134" text-anchor="middle" fill="#5b21b6" font-size="7.5" font-weight="700">Midbrain</text>
  <!-- Pons -->
  <rect x="328" y="142" width="44" height="16" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="350" y="153" text-anchor="middle" fill="#166534" font-size="8" font-weight="700">Pons</text>
  <!-- Medulla -->
  <rect x="332" y="160" width="38" height="22" rx="4" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="351" y="174" text-anchor="middle" fill="#991b1b" font-size="7.5" font-weight="700">Medulla</text>
  <!-- Spinal cord -->
  <rect x="341" y="182" width="20" height="18" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
  <!-- Cerebellum -->
  <path d="M 380 125 C 435 120, 465 148, 435 174 C 410 182, 378 168, 374 148 Z" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
  <text x="415" y="153" text-anchor="middle" fill="#065f46" font-size="9" font-weight="700">Cerebellum</text>
  <!-- Brain stem bracket on right -->
  <line x1="490" y1="122" x2="502" y2="122" stroke="#b91c1c" stroke-width="1.5"/>
  <line x1="502" y1="122" x2="502" y2="182" stroke="#b91c1c" stroke-width="1.5"/>
  <line x1="490" y1="182" x2="502" y2="182" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="510" y="148" text-anchor="start" fill="#b91c1c" font-size="9.5" font-weight="700">Brain Stem</text>
  <text x="510" y="161" text-anchor="start" fill="#64748b" font-size="8">Midbrain + Pons</text>
  <text x="510" y="172" text-anchor="start" fill="#64748b" font-size="8">+ Medulla oblongata</text>
</svg>
</div>

${T(['Brain Part', 'Sub-structure', 'Primary NCERT Function (PYQ Tested)'],
[['<b>Forebrain</b>', 'Cerebrum &amp; <b>corpus callosum</b>', 'Left &amp; right hemispheres connected by corpus callosum; sensory, motor &amp; association areas (memory, communication)'],
 ['<b>Forebrain</b>', 'Thalamus', 'Major coordinating centre for sensory and motor signaling'],
 ['<b>Forebrain</b>', '<b>Hypothalamus</b>', '<b>Thermoregulation</b> (body temp), urge for eating/drinking, neurosecretory cells (hormones)'],
 ['<b>Limbic System</b>', 'Inner cerebral hemispheres + <b>amygdala</b> + <b>hippocampus</b>', 'Along with hypothalamus: regulation of <b>sexual behaviour</b>, expression of emotional reactions (excitement, pleasure, rage, fear) &amp; motivation'],
 ['<b>Midbrain</b>', 'Corpora quadrigemina (4 lobes)', 'Between thalamus/hypothalamus &amp; pons; dorsal swellings for visual/auditory reflexes'],
 ['<b>Hindbrain</b>', '<b>Pons</b>', 'Fibre tracts that <b>interconnect different regions of the brain</b>; pneumotaxic centre'],
 ['<b>Hindbrain</b>', '<b>Cerebellum</b>', 'Convoluted surface for additional neurons; maintains <b>posture &amp; balance</b>'],
 ['<b>Hindbrain</b>', '<b>Medulla oblongata</b>', 'Controls <b>respiration, cardiovascular reflexes, and gastric secretions</b>']])}

${trap('<b>Brain stem trap (NEET 2024):</b> Brain stem consists of <b>Midbrain + Pons + Medulla oblongata</b> — it does <b>NOT</b> include the cerebrum or cerebellum.')}

<h3 data-sec="Reflex Action & Reflex Arc">5. Reflex Action &amp; Reflex Arc</h3>
${DEF('Reflex Action', 'An involuntary, immediate response to a peripheral nervous stimulation, occurring without conscious effort and involving at least one <b>afferent (receptor) neuron</b> and one <b>efferent (effector) neuron</b> arranged in series in the spinal cord.')}
${STEPS('Pathway of the Knee-Jerk Reflex Arc', [
  '<b>Receptor (muscle spindle):</b> Detects stretch stimulus.',
  '<b>Afferent (sensory) neuron:</b> Enters spinal cord via <b>dorsal root ganglion</b>.',
  '<b>CNS (spinal cord grey matter):</b> Synapses directly onto motor neuron (monosynaptic) or via interneuron.',
  '<b>Efferent (motor) neuron:</b> Exits via ventral root to effector muscle.',
  '<b>Effector (quadriceps muscle):</b> Contracts to produce the immediate kick.',
])}

<h3 data-sec="Human Eye (Photoreception)">6. Human Eye &amp; Mechanism of Vision</h3>
${C('The wall of the eyeball has three layers: external <b>sclera</b> (dense connective tissue; anterior transparent portion is the <b>cornea</b>), middle <b>choroid</b> (vascular, bluish; forms anterior <b>ciliary body</b> → pigmented opaque <b>iris</b> surrounding the <b>pupil</b>), and inner <b>retina</b> (three cellular layers from inside to outside: <b>ganglion cells → bipolar cells → photoreceptor cells</b>).')}

<div class="svg-wrap" style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 200" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:100%;height:auto;">
  <rect x="0" y="0" width="660" height="200" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="330" y="19" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Human Eye (Horizontal Section Schematic)</text>
  <!-- Eyeball layers -->
  <circle cx="310" cy="105" r="72" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>
  <circle cx="310" cy="105" r="65" fill="#fef9c3" stroke="#92400e" stroke-width="2"/>
  <circle cx="310" cy="105" r="59" fill="#f0f9ff" stroke="#dc2626" stroke-width="2"/>
  <!-- Cornea bulge -->
  <path d="M 243 78 C 222 92, 222 118, 243 132" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
  <!-- Iris -->
  <line x1="255" y1="68" x2="255" y2="91" stroke="#475569" stroke-width="5"/>
  <line x1="255" y1="119" x2="255" y2="142" stroke="#475569" stroke-width="5"/>
  <!-- Lens -->
  <ellipse cx="272" cy="105" rx="10" ry="22" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
  <!-- Suspensory ligaments -->
  <line x1="272" y1="83" x2="270" y2="62" stroke="#475569" stroke-width="1.2"/>
  <line x1="272" y1="127" x2="270" y2="148" stroke="#475569" stroke-width="1.2"/>
  <!-- Optic nerve -->
  <rect x="378" y="96" width="55" height="18" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <!-- Labels left -->
  <text x="155" y="72" text-anchor="end" fill="#0369a1" font-size="9.5" font-weight="600">Cornea</text>
  <line x1="160" y1="69" x2="232" y2="90" stroke="#64748b" stroke-width="1"/>
  <text x="155" y="96" text-anchor="end" fill="#334155" font-size="9.5" font-weight="600">Iris &amp; Pupil</text>
  <line x1="160" y1="93" x2="252" y2="85" stroke="#64748b" stroke-width="1"/>
  <text x="155" y="122" text-anchor="end" fill="#0284c7" font-size="9.5" font-weight="600">Lens</text>
  <line x1="160" y1="119" x2="262" y2="108" stroke="#64748b" stroke-width="1"/>
  <text x="155" y="146" text-anchor="end" fill="#475569" font-size="9.5" font-weight="600">Suspensory ligaments</text>
  <line x1="160" y1="143" x2="271" y2="136" stroke="#64748b" stroke-width="1"/>
  <!-- Labels right -->
  <text x="455" y="58" text-anchor="start" fill="#334155" font-size="9.5" font-weight="600">Sclera (outer fibrous)</text>
  <line x1="365" y1="62" x2="450" y2="55" stroke="#64748b" stroke-width="1"/>
  <text x="455" y="76" text-anchor="start" fill="#92400e" font-size="9.5" font-weight="600">Choroid (vascular)</text>
  <line x1="370" y1="78" x2="450" y2="73" stroke="#64748b" stroke-width="1"/>
  <text x="455" y="94" text-anchor="start" fill="#dc2626" font-size="9.5" font-weight="600">Retina (photoreceptors)</text>
  <line x1="366" y1="92" x2="450" y2="91" stroke="#64748b" stroke-width="1"/>
  <text x="455" y="114" text-anchor="start" fill="#ca8a04" font-size="9.5" font-weight="600">Optic nerve (Blind spot)</text>
  <line x1="433" y1="105" x2="450" y2="111" stroke="#64748b" stroke-width="1"/>
  <text x="455" y="138" text-anchor="start" fill="#1d4ed8" font-size="9.5" font-weight="600">Fovea (cones only, sharp)</text>
  <circle cx="367" cy="118" r="3" fill="#1d4ed8"/>
  <line x1="370" y1="118" x2="450" y2="135" stroke="#64748b" stroke-width="1"/>
  <text x="315" y="110" text-anchor="middle" fill="#0369a1" font-size="8.5" font-weight="600">Vitreous chamber</text>
</svg>
</div>

${T(['Structure / Cell', 'Key Feature / Pigment', 'Function'],
[['<b>Rods</b>', '<b>Rhodopsin</b> (visual purple, Vit A derivative)', 'Twilight (scotopic) vision; dim light'],
 ['<b>Cones</b>', '<b>Iodopsin</b> (red, green, blue)', 'Daylight (photopic) &amp; colour vision; equal stimulation = white light'],
 ['<b>Fovea</b>', 'Central pit of macula lutea; <b>only cones</b>', 'Point of <b>greatest visual acuity / resolution</b>'],
 ['<b>Blind spot</b>', 'Optic nerve exits; <b>no rods or cones</b>', 'No image formed here'],
 ['<b>Aqueous / Vitreous humor</b>', 'Thin watery fluid / transparent gel', 'Between cornea–lens / lens–retina']])}

${NCERT('The transparent crystalline lens in the human eye is held in its place by <b>ligaments attached to the ciliary body</b> (NEET 2018). Accommodation adjusts lens curvature via ciliary muscles.')}

<h3 data-sec="Human Ear (Hearing & Balance)">7. Human Ear (Hearing &amp; Equilibrium)</h3>
${C('The ear has two sensory functions: <b>hearing</b> (cochlea) and <b>maintenance of body balance</b> (vestibular apparatus). Anatomically it is divided into the <b>outer ear</b>, <b>middle ear</b>, and <b>inner ear</b>.')}

<div class="svg-wrap" style="margin:8px 0;text-align:center;">
<svg viewBox="0 0 660 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:100%;height:auto;">
  <rect x="0" y="0" width="660" height="175" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="330" y="19" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Human Ear (Outer, Middle &amp; Inner Ear Schematic)</text>
  <!-- Outer ear -->
  <path d="M 55 55 C 35 75, 35 115, 60 130 L 85 115 L 185 112 L 185 88 L 85 85 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
  <text x="115" y="142" text-anchor="middle" fill="#9a3412" font-size="9" font-weight="700">External auditory meatus</text>
  <!-- Tympanic membrane -->
  <ellipse cx="190" cy="100" rx="5" ry="20" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
  <text x="190" y="52" text-anchor="middle" fill="#854d0e" font-size="8.5" font-weight="700">Tympanum</text>
  <line x1="190" y1="56" x2="190" y2="79" stroke="#854d0e" stroke-width="1"/>
  <!-- Middle ear cavity -->
  <rect x="198" y="65" width="135" height="72" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <!-- Ossicles -->
  <line x1="196" y1="96" x2="232" y2="88" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="232" y1="88" x2="275" y2="98" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="275" y1="98" x2="328" y2="98" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
  <text x="220" y="80" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="700">Malleus</text>
  <text x="262" y="82" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="700">Incus</text>
  <text x="304" y="88" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="700">Stapes</text>
  <!-- Eustachian tube -->
  <line x1="265" y1="137" x2="265" y2="162" stroke="#d97706" stroke-width="8"/>
  <text x="265" y="168" text-anchor="middle" fill="#92400e" font-size="8.5" font-weight="600">Eustachian tube (→ pharynx)</text>
  <!-- Inner ear -->
  <circle cx="385" cy="70" r="24" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
  <circle cx="385" cy="70" r="14" fill="#f8fafc" stroke="#059669" stroke-width="1.5"/>
  <text x="385" y="38" text-anchor="middle" fill="#065f46" font-size="8.5" font-weight="700">Semicircular canals</text>
  <!-- Cochlea spiral -->
  <path d="M 355 100 C 375 95, 425 95, 435 122 C 440 140, 415 152, 398 142 C 385 135, 390 118, 405 118 C 414 118, 418 126, 410 132" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
  <text x="415" y="164" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">Cochlea (Organ of Corti)</text>
  <!-- Auditory nerve -->
  <line x1="436" y1="90" x2="545" y2="90" stroke="#7c3aed" stroke-width="6"/>
  <text x="552" y="93" text-anchor="start" fill="#5b21b6" font-size="9.5" font-weight="700">Auditory nerve</text>
  <text x="552" y="106" text-anchor="start" fill="#64748b" font-size="8.5">→ Brain (auditory cortex)</text>
  <text x="330" y="102" text-anchor="middle" fill="#b91c1c" font-size="7.5" font-weight="700">Oval</text>
</svg>
</div>

${T(['Ear Region', 'Components', 'Key Function / Connection'],
[['<b>Outer ear</b>', 'Pinna, external auditory meatus, tympanic membrane', 'Collects sound waves; <b>malleus is attached to tympanic membrane</b>'],
 ['<b>Middle ear</b>', 'Ossicles: <b>Malleus → Incus → Stapes</b>; <b>Eustachian tube</b>', 'Increases efficiency of sound transmission; <b>stapes attached to oval window</b>; Eustachian tube connects middle ear to pharynx (equalises pressure)'],
 ['<b>Inner ear (Hearing)</b>', '<b>Cochlea</b> (scala vestibuli, media, tympani) &amp; <b>Organ of Corti</b>', 'Organ of Corti sits on the <b>basilar membrane</b> with hair cells (auditory receptors) + tectorial membrane'],
 ['<b>Inner ear (Balance)</b>', 'Vestibular apparatus: 3 semicircular canals (<b>crista ampullaris</b>) + utricle &amp; saccule (<b>macula</b>)', 'Dynamic balance (angular acceleration) &amp; static balance (gravity/linear acceleration)']])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET UG 2024 — Brain Statements',
'Statement I: The cerebral hemispheres are connected by a nerve tract known as corpus callosum.<br/>Statement II: The brain stem consists of the medulla oblongata, pons and cerebrum.',
'<b>Statement I is correct, Statement II is incorrect.</b> The brain stem consists of <b>midbrain, pons, and medulla oblongata</b> — NOT the cerebrum.')}

${ex('2. NEET UG 2024 — Brain Regions Match',
'Match: (A) Pons, (B) Hypothalamus, (C) Medulla, (D) Cerebellum with: (I) Additional space for neurons, posture &amp; balance, (II) Respiration &amp; gastric secretions, (III) Connects different brain regions, (IV) Neurosecretory cells.',
'<b>A–III, B–IV, C–II, D–I.</b> Pons connects different regions; hypothalamus has neurosecretory cells; medulla controls respiration &amp; gastric secretions; cerebellum maintains posture &amp; balance.')}

${ex('3. NEET UG 2023 — Limbic System',
'Which parts of the human brain regulate sexual behaviour, expression of excitement, pleasure, rage, fear etc.?',
'<b>Limbic system and hypothalamus</b> (inner parts of cerebral hemispheres + associated deep structures like amygdala and hippocampus).')}

${ex('4. NEET UG 2023 — Human Eye Match',
'Match: (A) Fovea, (B) Iris, (C) Blind spot, (D) Sclera.',
'<b>Fovea:</b> point of greatest visual acuity/resolution. <b>Iris:</b> visible coloured portion regulating pupil diameter. <b>Blind spot:</b> where optic nerve leaves eye. <b>Sclera:</b> external layer of dense connective tissue.')}

${ex('5. NEET UG 2020 — Human Ear Match',
'Match: (a) Organ of Corti, (b) Cochlea, (c) Eustachian tube, (d) Stapes.',
'<b>(a)</b> Located on the basilar membrane; <b>(b)</b> Coiled part of the labyrinth; <b>(c)</b> Connects middle ear and pharynx; <b>(d)</b> Attached to the oval window.')}

${ex('6. NEET UG 2018 &amp; 2017 — Quick Recall',
'(i) Nissl bodies are mainly composed of? (ii) The transparent lens is held in place by? (iii) Which ossicle adheres to tympanic membrane?',
'<b>(i)</b> Free ribosomes and RER. <b>(ii)</b> Ligaments attached to the ciliary body. <b>(iii)</b> Malleus.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Neuron types: multipolar (cerebral cortex), bipolar (retina), unipolar (embryonic).',
  'Nissl’s granules = free ribosomes + RER (absent in axon).',
  'Resting potential ≈ −70 mV; Na+/K+ pump = 3 Na+ out, 2 K+ in.',
  'Brain stem = midbrain + pons + medulla oblongata (NO cerebrum, NO cerebellum).',
  'Hypothalamus = thermoregulation + hunger/thirst + neurosecretory cells; + limbic system = emotions &amp; sexual behaviour.',
  'Eye: fovea (cones only, max acuity), blind spot (no photoreceptors), lens held by ligaments attached to ciliary body.',
  'Ear: malleus (tympanum) → incus → stapes (oval window); Organ of Corti on basilar membrane; Eustachian tube → pharynx.',
])}
{{CTA}}`
