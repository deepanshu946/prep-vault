// Zero-token Layer-2 Deterministic Checker for PrepVault cheat sheets.
// Runs automatically inside build_sheet.mjs (unless --no-layer2 is passed).
// Checks:
//   1. Dossier-to-sheet subtopic coverage (content/learn/research/<exam>/...)
//   2. Revision depth & structure (diagram count, worked examples, PATTERN, MAP, checklist)
//   3. SVG structural hygiene (duplicate IDs, empty SVGs)
//   4. HTML / text sanity (NaN, undefined, Infinity, TODO/TBD/FIXME, unreplaced {{tokens}})
//   5. Companion Python math/chem/unit assertion script (tools/notes/checks/<name>.py if present)
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..')
const PY = fs.existsSync('/opt/anaconda3/bin/python3') ? '/opt/anaconda3/bin/python3' : 'python3'

const SKIP_HEADING_RE = /\b(syllabus|weightage|diagram blueprint|blueprint|pyq|trend|trap|reference|textbook|checklist|worked example|dossier|overview|summary|notes?|sources?|how to use|pattern|strategy|high-yield)\b/i
const LIGHT_SUBJECT_RE = /^(apt|ga|eng|varc|lr|di|dilr|gs|gk|verbal|reasoning|ssc-rea|ssc-qa|ssc-eng|ssc-gs|ssc-cs|ssc-stat|ssc-fin)$/i
const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'into', 'over', 'under', 'that', 'this', 'your', 'their',
  'about', 'using', 'based', 'type', 'types', 'part', 'unit', 'chapter', 'topic', 'topics',
  'concept', 'concepts', 'basic', 'basics', 'advanced', 'key', 'core', 'main', 'common',
  'other', 'various', 'important', 'quick', 'revision', 'sheet', 'formulas', 'formula', 'law', 'laws',
  'rules', 'rule', 'vs', 'and/or', 'non', 'all', 'its', 'are', 'was', 'were', 'can', 'will'
])

function findDossier(exam, id) {
  const [subject, chapter] = id.split('/')
  const candidates = [
    path.join(ROOT, 'content/learn/research', exam, subject, `${chapter}.md`),
    path.join(ROOT, 'content/learn/research', exam, `${subject}-${chapter}.md`),
    path.join(ROOT, 'content/learn/research', exam, `${chapter}.md`),
  ]
  return candidates.find((p) => fs.existsSync(p)) || null
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
}

function extractKeywords(heading) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w))
}

function countNonLogoSvgs(html) {
  const svgs = html.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi) || []
  let diagrams = 0
  const dupIds = []
  const emptySvgs = []
  const seenIds = new Map()

  svgs.forEach((svg, idx) => {
    const open = svg.match(/<svg\b[^>]*>/i)?.[0] || ''
    const isLogo = /prepvault|brand-logo|pv-logo/i.test(svg) && svg.length < 3000
    const vb = open.match(/viewBox\s*=\s*["']([^"']+)["']/i)?.[1]
    let w = 0, h = 0
    if (vb) {
      const nums = vb.trim().split(/[\s,]+/).map(Number)
      if (nums.length === 4) { w = nums[2]; h = nums[3] }
    } else {
      w = Number(open.match(/\bwidth\s*=\s*["'](\d+(?:\.\d+)?)/i)?.[1] || 0)
      h = Number(open.match(/\bheight\s*=\s*["'](\d+(?:\.\d+)?)/i)?.[1] || 0)
    }
    if (!isLogo && (w >= 90 || h >= 70 || !vb)) diagrams++

    const inner = svg.replace(/<svg\b[^>]*>/i, '').replace(/<\/svg>/i, '').trim()
    if (!inner || !/<(path|circle|ellipse|rect|line|polyline|polygon|text|g|image)\b/i.test(inner)) {
      emptySvgs.push(idx + 1)
    }

    for (const m of svg.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)) {
      const id = m[1]
      seenIds.set(id, (seenIds.get(id) || 0) + 1)
    }
  })

  for (const [id, count] of seenIds.entries()) {
    if (count > 1) dupIds.push(`${id} (x${count})`)
  }
  return { total: svgs.length, diagrams, dupIds, emptySvgs }
}

export function runLayer2Checks({ exam, id, name, htmlPath, pdfPages, sections }) {
  const issues = []
  const info = []
  const html = fs.readFileSync(htmlPath, 'utf8')
  const text = stripHtml(html)
  const textLower = text.toLowerCase()
  const [subject] = id.split('/')
  const isLight = LIGHT_SUBJECT_RE.test(subject)

  // 1. Dossier-to-sheet coverage check (supports both subtopic headings and bullet lists under "Official Syllabus Subtopics")
  const dossierPath = findDossier(exam, id)
  if (dossierPath) {
    const md = fs.readFileSync(dossierPath, 'utf8')
    const subtopicItems = []
    const syllabusBlock = md.match(/##\s+Official Syllabus Subtopics\s*\n([\s\S]*?)(?:\n##\s+|$)/i)
    if (syllabusBlock) {
      for (const line of syllabusBlock[1].split('\n')) {
        const m = line.match(/^\s*[-*]\s*(?::\s*)?([a-z0-9][a-z0-9\s/_&-]{2,}?)(?:\s*\(\d+\s*PYQs?\))?\s*$/i)
        if (m) subtopicItems.push(m[1].trim())
      }
    }
    const headingItems = [...md.matchAll(/^#{2,3}\s+(.+)$/gm)]
      .map((m) => m[1].replace(/[*_`#]/g, '').replace(/^\d+[\.\)]\s*/, '').trim())
      .filter((h) => h.length >= 4 && !SKIP_HEADING_RE.test(h))

    const targets = [...new Set([...subtopicItems, ...headingItems])]
    const missed = []
    for (const h of targets) {
      const kws = extractKeywords(h)
      if (!kws.length) continue
      const hit = kws.filter((w) => textLower.includes(w))
      if (hit.length === 0) missed.push(h)
    }
    if (missed.length) {
      for (const m of missed.slice(0, 8)) {
        issues.push({ type: 'l2-coverage', msg: `Dossier subtopic not matched in sheet text: "${m}"` })
      }
      if (missed.length > 8) {
        issues.push({ type: 'l2-coverage', msg: `...and ${missed.length - 8} more uncovered dossier subtopic(s)` })
      }
    }
    info.push(`dossier=${path.relative(ROOT, dossierPath)} (${targets.length - missed.length}/${targets.length} subtopics matched)`)
  } else {
    info.push('dossier=none (skipped coverage check)')
  }

  // 2. Structural & revision depth checks
  const svgStats = countNonLogoSvgs(html)
  const exCount = (html.match(/class="[^"]*\bex\b[^"]*"/g) || []).length
  const hasPattern = /class="[^"]*\bpat\b[^"]*"/.test(html)
  const hasMap = /class="[^"]*\bcmap\b[^"]*"/.test(html)
  const hasChecklist = sections.some(([s]) => s.toLowerCase().includes('checklist'))

  info.push(`diagrams=${svgStats.diagrams}  examples=${exCount}  pattern=${hasPattern ? 'yes' : 'no'}  map=${hasMap ? 'yes' : 'no'}`)

  if (!isLight && svgStats.diagrams < 4) {
    issues.push({ type: 'l2-diagrams', msg: `Only ${svgStats.diagrams} diagram SVG(s) found (target 6-9 for STEM/Bio sheets)` })
  }
  if (exCount < 2) {
    issues.push({ type: 'l2-examples', msg: `Only ${exCount} worked example block(s) (.ex) found (target 2-3 low, 4-6 high weightage)` })
  }
  if (!hasPattern) {
    issues.push({ type: 'l2-structure', msg: 'Missing PATTERN strip (expected exam pattern / weightage bar)' })
  }
  if (!hasMap) {
    issues.push({ type: 'l2-structure', msg: 'Missing MAP concept map block' })
  }
  if (!hasChecklist) {
    issues.push({ type: 'l2-structure', msg: 'Missing Last-minute checklist section' })
  }
  if (sections.length < 4) {
    issues.push({ type: 'l2-toc', msg: `Cover Table of Contents has only ${sections.length} entry/entries (use <h3 data-sec="..."> or h3(n, title) instead of plain <h3>)` })
  }
  if (!isLight && pdfPages < 6) {
    issues.push({ type: 'l2-depth', msg: `Only ${pdfPages} pages (target 8-14 for STEM/Bio, 6-9 for lighter GA/aptitude units)` })
  }
  if (svgStats.emptySvgs.length) {
    issues.push({ type: 'l2-svg-empty', msg: `Empty SVG(s) detected (#${svgStats.emptySvgs.join(', #')})` })
  }
  if (svgStats.dupIds.length) {
    issues.push({ type: 'l2-svg-dupid', msg: `Duplicate SVG element id(s) may collide in print PDF: ${svgStats.dupIds.slice(0, 6).join(', ')}` })
  }

  // 3. HTML / text sanity scan (accidental JS/template artifacts)
  const badPatterns = [
    [/\bundefined\b/g, 'literal "undefined"'],
    [/\bNaN\b/g, 'literal "NaN"'],
    [/\{\{[A-Z_]+\}\}/g, 'unreplaced {{TOKEN}}'],
    [/\b(TODO|TBD|FIXME|LOREM IPSUM)\b/gi, 'placeholder marker'],
  ]
  for (const [re, label] of badPatterns) {
    const m = text.match(re)
    if (m) {
      issues.push({ type: 'l2-sanity', msg: `Found ${label} (${m.length}x): "${m[0]}"` })
    }
  }

  // 4. Companion Python math / chemistry / unit assertion check (0 LLM tokens)
  const checkCandidates = [
    path.join(ROOT, 'tools/notes/checks', `${name}.py`),
    path.join(ROOT, 'tools/notes/checks', `${exam}-${id.replace('/', '-')}.py`),
  ]
  const checkScript = checkCandidates.find((p) => fs.existsSync(p))
  if (checkScript) {
    try {
      execFileSync(PY, [checkScript], { stdio: 'pipe', encoding: 'utf8', timeout: 20000 })
      info.push(`py-check=PASS (${path.basename(checkScript)})`)
    } catch (e) {
      const msg = (e.stderr || e.stdout || e.message || '').trim().split('\n').slice(-4).join(' | ')
      issues.push({ type: 'l2-py-check', msg: `Companion Python check failed (${path.basename(checkScript)}): ${msg}` })
      info.push(`py-check=FAIL (${path.basename(checkScript)})`)
    }
  } else {
    info.push('py-check=none (add tools/notes/checks/' + name + '.py for automated math/unit asserts)')
  }

  return { issues, info, dossierPath, svgStats, exCount }
}
