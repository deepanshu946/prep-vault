// Colour themes for the notes PDFs. Same layout and fonts everywhere; only these tokens change per PDF.
// trap (red) and pyq (amber) stay semantic and do not follow the theme.
export const THEMES = {
  ocean:   { name: 'Ocean',   acc: '#23508A', dark: '#183C6B', soft: '#E4ECF6', tint: '#8DB3E3' },
  teal:    { name: 'Teal',    acc: '#0F7480', dark: '#0A4F58', soft: '#DEF0F2', tint: '#74C9D2' },
  indigo:  { name: 'Indigo',  acc: '#4B47B0', dark: '#322F80', soft: '#E8E7F7', tint: '#A9A6EA' },
  emerald: { name: 'Emerald', acc: '#1F7A5A', dark: '#14543E', soft: '#E2F1EA', tint: '#7FCDAF' },
  saffron: { name: 'Saffron', acc: '#B4570F', dark: '#7C3A07', soft: '#FBEBDB', tint: '#F0B27A' },
  plum:    { name: 'Plum',    acc: '#7A3B6E', dark: '#55284C', soft: '#F1E5EE', tint: '#D39BC6' },
  rose:    { name: 'Rose',    acc: '#B03A5B', dark: '#7B2540', soft: '#F9E4EA', tint: '#EE9DB4' },
  copper:  { name: 'Copper',  acc: '#8F4A25', dark: '#5E2F14', soft: '#F6E8DF', tint: '#D9A383' },
  slate:   { name: 'Slate',   acc: '#46535F', dark: '#2B343C', soft: '#E6EAED', tint: '#A5B3BF' },
  // Dedicated per-exam themes for M.Sc. Physics exams (kept constant across all chapters of each exam)
  cobalt:   { name: 'Cobalt',   acc: '#1B4988', dark: '#11305C', soft: '#E3ECF8', tint: '#85AEE3' },
  pine:     { name: 'Pine',     acc: '#14664B', dark: '#0C4230', soft: '#E0F1EA', tint: '#74C2A3' },
  amethyst: { name: 'Amethyst', acc: '#5A3685', dark: '#3B215C', soft: '#EFEAF7', tint: '#B59AD8' },
  garnet:   { name: 'Garnet',   acc: '#7F234B', dark: '#541430', soft: '#F7E6EE', tint: '#D98FAE' },
}

export const EXAM_THEME = {
  csir_net: 'cobalt',
  gate_ph: 'pine',
  jest: 'amethyst',
  tifr_ph: 'garnet',
}

// Fixed signature color palette per subject within an exam: switching subject switches palette cleanly.
const SUBJECT_PALETTE = {
  phy: 'ocean',
  chem: 'emerald',
  math: 'plum',
  bio: 'rose',
  apt: 'indigo',
  bt: 'emerald',
  xl: 'emerald',
  cs: 'indigo',
  da: 'cobalt',
  ec: 'teal',
  ee: 'saffron',
  me: 'copper',
  ce: 'slate',
  quant: 'ocean',
  reasoning: 'indigo',
  english: 'teal',
  gk: 'saffron',
  gs: 'copper',
  polity: 'cobalt',
  history: 'copper',
  geography: 'pine',
  economy: 'emerald',
  law: 'garnet',
  commerce: 'pine',
  'ssc-rea': 'indigo',
  'ssc-qa': 'ocean',
  'ssc-eng': 'teal',
  'ssc-gs': 'saffron',
  'ssc-cs': 'cobalt',
  'ssc-stat': 'plum',
  'ssc-fin': 'emerald',
  'ssc-ce': 'slate',
  'ssc-ee': 'copper',
  'ssc-me': 'garnet',
  econ: 'emerald',
  geo: 'pine',
  stat: 'plum',
  other: 'slate',
}
const GATE_XL_SECTION_PALETTE = {
  'General Aptitude': 'indigo',
  'XL0 · Chemistry (compulsory)': 'emerald',
  'XL1 · Biochemistry': 'teal',
  'XL2 · Botany': 'pine',
  'XL3 · Microbiology': 'cobalt',
  'XL4 · Zoology': 'rose',
  'XL5 · Food Technology': 'saffron',
}

/** Theme id for a chapter: fixed exam-level theme if set, otherwise per-section or per-subject signature palette. */
export const themeFor = (subject, chapterNo = 0, exam = 'jee_main', section = '') => {
  if (EXAM_THEME[exam]) return EXAM_THEME[exam]
  if (exam === 'gate_xl') {
    if (subject === 'math') return 'plum'
    if (GATE_XL_SECTION_PALETTE[section]) return GATE_XL_SECTION_PALETTE[section]
  }
  return SUBJECT_PALETTE[subject] ?? SUBJECT_PALETTE.other
}
export const themeVars = (id) => {
  const t = THEMES[id]
  return `--acc:${t.acc};--acc-2:${t.dark};--acc-soft:${t.soft};--tint:${t.tint};--key:${t.acc};--key-bg:${t.soft}`
}
