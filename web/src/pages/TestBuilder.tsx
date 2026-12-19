import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useAccess, useApp, useTargets } from '../state'
import { useUnlockGate } from '../components/gateContext'
import { ExamTabStrip } from '../components/ExamTabStrip'
import { shortName } from '../components/ui'
import { chapterOf, loadPool } from '../lib/content'
import { BUILD_ATT_LABELS, TYPES, TYPE_LABEL, buildRun, candidates, countOf, examMarking, latestPaper, newSession, pickForBuild, suggestMinutes, type BuildAtt, type BuildSection, type BuildSpec, type PickContext, type Source } from '../lib/customTest'
import { examFacts } from '../lib/examFacts'
import { FREE_QUESTIONS_PER_CHAPTER, hasFullAccess } from '../lib/paywall'
import { attemptInfo } from '../lib/practiceFilters'
import { fmtMarks } from '../lib/scoring'
import { acc, groupBy } from '../lib/stats'
import type { PoolFile, QType } from '../lib/types'
import { dur } from './Tests'
import { useSticky } from '../lib/tabMemory'

const DEFAULT_PER_SECTION = 20
const day = (ts: number) => new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** The builder: choose topics, source, sections, question types, count, time limit and marking; the summary on the right updates as you go. */
export function TestBuilder() {
  const { exam = '' } = useParams()
  return <Builder key={exam} exam={exam} /> // one form per exam: its choices are kept per exam (useSticky) and start fresh for another
}

function Builder({ exam }: { exam: string }) {
  const { index, data, saveMock, setActive } = useApp()
  const access = useAccess(), gate = useUnlockGate()
  const nav = useNavigate()
  const targets = useTargets()
  const [pool, setPool] = useState<PoolFile | undefined>(undefined)
  // The form survives leaving the page (another tab, a refresh): a half-built test is still there on coming back
  const k = (f: string) => `build:${exam}:${f}`
  const [source, setSource] = useSticky<Source>(k('source'), 'bank')
  const [att, setAtt] = useSticky<BuildAtt | ''>(k('att'), '')
  const [selArr, setSelArr] = useSticky<string[]>(k('sel'), [])
  const sel = useMemo(() => new Set(selArr), [selArr])
  const setSel = (f: Set<string> | ((s: Set<string>) => Set<string>)) => setSelArr((a) => [...(typeof f === 'function' ? f(new Set(a)) : f)])
  const [layout, setLayout] = useSticky<'subject' | 'single'>(k('layout'), 'subject')
  const [counts, setCounts] = useSticky<Record<string, number>>(k('counts'), {}), [types, setTypes] = useSticky<Record<string, QType[]>>(k('types'), {})
  const [minutes, setMinutes] = useSticky<number | null>(k('minutes'), null), [negative, setNegative] = useSticky(k('negative'), true)
  const [starting, setStarting] = useState(false), [err, setErr] = useState('')
  const known = !!index && exam in index.taxonomy.exams
  useTitle('Build a test')
  useEffect(() => {
    if (!known) return
    let on = true
    setPool(undefined)
    loadPool(exam).then((p) => on && setPool(p))
    return () => { on = false }
  }, [exam, known])
  const facts = index && known ? examFacts(index, exam) : null
  // exams with no question bank can only use past papers; everything else defaults to the bank
  useEffect(() => { if (facts && !facts.bank) setSource('pyq') }, [facts?.bank])

  const locked = !hasFullAccess(access, exam)
  const mine = useMemo(() => (data?.attempts ?? []).filter((a) => a.exams.includes(exam)), [data?.attempts, exam])
  const { info, avgMs } = useMemo(() => attemptInfo(mine), [mine])
  /** The free preview: the first few questions of each chapter. A viewer without access to the exam can only build from these. */
  const open = useMemo(() => {
    if (!locked || !pool) return undefined
    return new Set(Object.values(pool).flatMap((rows) => rows.slice(0, FREE_QUESTIONS_PER_CHAPTER).map((r) => r[0])))
  }, [locked, pool])
  const ctx: PickContext = { open, info, avgMs }

  if (!index || !data) return null
  if (!known) return <Navigate to="/tests" replace />
  const tax = index.taxonomy, short = shortName(tax, exam)
  if (!facts!.bank && !facts!.pyq)
    return (
      <div className="grid" style={{ gap: 16 }}>
        <Head short={short} />
        <div className="card empty-dash">
          <span className="pill">No questions yet</span><h3>There is nothing to build a test from yet</h3>
          <p>{short} has no past papers or practice questions on Prep Vault. The builder opens as soon as questions are added.</p>
          <div className="row"><Link className="btn" to="/tests">Back to test series</Link><Link className="btn" to={`/exams/${exam}`}>View the exam page</Link></div>
        </div>
      </div>
    )

  // ---- the syllabus as groups of chapters (the exam's own sections), limited to chapters that have questions
  const keys = Object.keys(pool ?? {})
  const syl = tax.exam_syllabus?.[exam]?.sections ?? []
  const groups = syl.map((g) => ({ id: g.id, name: g.name, chapters: g.chapters.filter((c) => keys.includes(c)) })).filter((g) => g.chapters.length)
  const rest = keys.filter((c) => !groups.some((g) => g.chapters.includes(c)))
  if (rest.length) groups.push({ id: 'other', name: 'Other topics', chapters: rest })
  const nameOf = (key: string) => chapterOf(tax, key.split('/')[0], key.split('/')[1]).chapter?.name ?? key.split('/')[1]
  const subjectName = (id: string) => tax.subjects.find((s) => s.id === id)?.name ?? id
  const countIn = (key: string) => (pool?.[key] ?? []).filter((r) => source === 'both' || r[2] === (source === 'pyq' ? 1 : 0)).length

  // ---- sections: one per subject of the chosen chapters (or a single mixed one)
  const chosen = keys.filter((c) => sel.has(c))
  const bySubject = groupBy(chosen, (c) => c.split('/')[0])
  const secDefs: { key: string; name: string; chapters: string[] }[] = layout === 'single'
    ? (chosen.length ? [{ key: 'all', name: 'Mixed topics', chapters: chosen }] : [])
    : [...bySubject].map(([s, chs]) => ({ key: s, name: subjectName(s), chapters: chs }))
  const spec: BuildSpec = {
    source, att,
    sections: secDefs.map((d): BuildSection => ({ name: d.name, chapters: d.chapters, types: types[d.key] ?? [], count: 0 })),
  }
  const avail = spec.sections.map((s) => candidates(pool ?? {}, s, spec, ctx).length)
  const countFor = (i: number) => Math.min(avail[i], counts[secDefs[i].key] ?? DEFAULT_PER_SECTION)
  spec.sections.forEach((s, i) => { s.count = countFor(i) })
  const totalQ = spec.sections.reduce((t, s) => t + s.count, 0)
  const marking = examMarking(index.papers, exam)
  const hasNeg = TYPES.some((t) => marking[t].negative > 0)
  const mins = minutes ?? suggestMinutes(index.papers, exam, totalQ)
  const paper = latestPaper(index.papers, exam)
  // how many of each question type each section can offer; the marks shown are estimated from that mix with the exam's marking per type
  const typeCounts = spec.sections.map((s) => TYPES.map((t) => ({ t, n: candidates(pool ?? {}, { ...s, types: [t] }, spec, ctx).length })))
  const marks = spec.sections.reduce((sum, s, i) => {
    const use = typeCounts[i].filter((x) => !types[secDefs[i].key]?.length || types[secDefs[i].key].includes(x.t)), all = use.reduce((a, x) => a + x.n, 0)
    return sum + (all ? (s.count * use.reduce((a, x) => a + x.n * marking[x.t].marks, 0)) / all : 0)
  }, 0)

  const setCount = (key: string, n: number, max: number) => setCounts((c) => ({ ...c, [key]: Math.max(0, Math.min(max, Math.round(n) || 0)) }))
  const toggleChapter = (c: string) => setSel((s) => { const n = new Set(s); n.has(c) ? n.delete(c) : n.add(c); return n })
  const setGroup = (chs: string[], on: boolean) => setSel((s) => { const n = new Set(s); chs.forEach((c) => (on ? n.add(c) : n.delete(c))); return n })
  const quick = (kind: 'all' | 'weak' | 'clear') => {
    if (kind === 'clear') { setSel(new Set()); setAtt(''); return }
    if (kind === 'all') { setSel(new Set(keys.filter((c) => countIn(c) > 0))); return }
    const weak = [...groupBy(mine, (a) => `${a.subject}/${a.chapter}`)]
      .map(([k, l]) => ({ k, n: l.length, a: acc(l)! })).filter((w) => w.n >= 5 && w.a < 70 && keys.includes(w.k)).sort((x, y) => x.a - y.a).slice(0, 6)
    setSel(new Set(weak.map((w) => w.k)))
  }
  const filterQuick = (a: BuildAtt) => { setAtt(a); if (!sel.size) quick('all') } // "never tried" etc. on a whole syllabus when no topic is chosen yet
  const weakAvailable = [...groupBy(mine, (a) => `${a.subject}/${a.chapter}`)].some(([k, l]) => l.length >= 5 && acc(l)! < 70 && keys.includes(k))

  const start = async () => {
    if (!totalQ || starting) return
    setStarting(true); setErr('')
    try {
      const picks = pickForBuild(spec, pool ?? {}, `${Date.now()}`, ctx)
      const run = buildRun(spec, picks, marking, mins, negative && hasNeg, nameOf)
      if (!countOf(run.sections)) { setStarting(false); return }
      const s = newSession(exam, run, `${short} own test · ${day(Date.now())}`)
      await saveMock(s, true)
      nav(`/test/${s.id}`)
    } catch (e: any) { setErr(String(e?.message ?? e)); setStarting(false) }
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <Head short={short} />
      {targets.length > 1 && (
        <ExamTabStrip activeKey={exam}>
          {targets.map((e) => <button key={e} type="button" role="tab" aria-selected={e === exam} className={e === exam ? 'on' : ''} onClick={() => { setActive(e); nav(`/tests/${e}/new`, { replace: true }) }}>{shortName(tax, e)}</button>)}
        </ExamTabStrip>
      )}
      {pool === undefined ? <div className="skel skel-card" aria-busy="true" /> : (
        <div className="bld">
          <div className="grid" style={{ gap: 14 }}>
            <section className="card step">
              <h3><span className="n">1</span>Where should the questions come from?</h3>
              {!facts!.bank
                ? <div className="note">{short} has no question bank yet, so this test uses past-paper questions.</div>
                : (
                  <>
                    <div className="presets" role="group" aria-label="Source" style={{ alignSelf: 'flex-start' }}>
                      {([['bank', 'Question bank'], ['pyq', 'Past papers'], ['both', 'Both']] as [Source, string][]).map(([k, l]) => <button key={k} className={`chip ${source === k ? 'on' : ''}`} aria-pressed={source === k} onClick={() => setSource(k)}>{l}</button>)}
                    </div>
                    <p className="fine">Ready-made tests always use the question bank. Past-paper questions only appear here, when you choose them.</p>
                    {facts!.bank < 500 && source === 'bank' && facts!.pyq > 0 && <div className="note">{short} has {facts!.bank.toLocaleString()} bank questions in total, so a test built from the bank alone is short. <b>Both</b> adds the {facts!.pyq.toLocaleString()} past-paper questions.</div>}
                  </>
                )}
            </section>

            <section className="card step">
              <h3><span className="n">2</span>Which topics?</h3>
              <div className="chips" role="group" aria-label="Quick picks">
                <span className="fine" style={{ alignSelf: 'center' }}>Quick picks:</span>
                <button className="chip" onClick={() => quick('all')}>Whole syllabus</button>
                <button className="chip" onClick={() => quick('weak')} disabled={!weakAvailable} title={weakAvailable ? 'Chapters where your accuracy is below 70%' : 'Answer at least 5 questions in a chapter to see it here'}>My weak topics</button>
                {(['never', 'wrong', 'slow'] as BuildAtt[]).map((a) => <button key={a} className={`chip ${att === a ? 'on' : ''}`} aria-pressed={att === a} onClick={() => (att === a ? setAtt('') : filterQuick(a))}>{BUILD_ATT_LABELS[a]}</button>)}
                <button className="chip" onClick={() => quick('clear')}>Clear</button>
              </div>
              {att && <p className="fine">Only questions you have {att === 'never' ? 'never tried' : att === 'wrong' ? 'answered wrongly before' : 'been slow on'} are used. Press the same chip again to turn that off.</p>}
              {!weakAvailable && <p className="fine">"My weak topics" fills in once you have answered at least 5 questions in a chapter.</p>}
              {groups.map((g) => {
                const chs = g.chapters.filter((c) => countIn(c) > 0)
                const allOn = chs.length > 0 && chs.every((c) => sel.has(c))
                return (
                  <div className="subj-block" key={g.id}>
                    <div className="hd"><b>{g.name}</b>
                      <span className="row" style={{ gap: 10 }}><span className="fine">{chs.reduce((t, c) => t + countIn(c), 0).toLocaleString()} questions</span>
                        {chs.length > 0 && <button className="linkbtn" style={{ margin: 0 }} onClick={() => setGroup(chs, !allOn)}>{allOn ? 'Clear section' : 'Select all'}</button>}</span>
                    </div>
                    <div className="chips">
                      {g.chapters.map((c) => <button key={c} className={`chip ${sel.has(c) ? 'on' : ''}`} aria-pressed={sel.has(c)} disabled={!countIn(c)} onClick={() => toggleChapter(c)}>{nameOf(c)}<small>{countIn(c)}</small></button>)}
                    </div>
                  </div>
                )
              })}
              {!groups.length && <p className="muted">No topics have questions for this source yet.</p>}
              {locked && <div className="note warn">You are on the free preview, so only the first {FREE_QUESTIONS_PER_CHAPTER} questions of each chapter can go into a test. <button className="linkbtn" style={{ margin: 0 }} onClick={() => gate(exam)}>Unlock {short}</button> to use them all.</div>}
            </section>

            <section className="card step">
              <h3><span className="n">3</span>Sections and question counts</h3>
              <div className="row" style={{ gap: 12 }}>
                <div className="presets" role="group" aria-label="Sections">
                  <button className={`chip ${layout === 'subject' ? 'on' : ''}`} aria-pressed={layout === 'subject'} onClick={() => setLayout('subject')}>One section per subject</button>
                  <button className={`chip ${layout === 'single' ? 'on' : ''}`} aria-pressed={layout === 'single'} onClick={() => setLayout('single')}>One mixed section</button>
                </div>
              </div>
              {secDefs.length ? (
                <div className="tscroll"><table className="pattern breakdown">
                  <thead><tr><th>Section</th><th>Topics</th><th>Question types</th><th>Available</th><th>Questions</th></tr></thead>
                  <tbody>{secDefs.map((d, i) => {
                    const tc = typeCounts[i], multi = tc.filter((x) => x.n > 0).length > 1
                    return (
                      <tr key={d.key}>
                        <td><b>{d.name}</b></td><td className="muted">{d.chapters.length} chapter{d.chapters.length === 1 ? '' : 's'}</td>
                        <td>{multi ? <div className="chips" role="group" aria-label={`${d.name} question types`}>{tc.filter((x) => x.n > 0).map(({ t, n }) => {
                          const on = (types[d.key] ?? []).includes(t)
                          return <button key={t} className={`chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setTypes((s) => ({ ...s, [d.key]: on ? (s[d.key] ?? []).filter((x) => x !== t) : [...(s[d.key] ?? []), t] }))} title={TYPE_LABEL[t]}>{t.toUpperCase()}<small>{n}</small></button>
                        })}</div> : <span className="muted">{tc.find((x) => x.n)?.t.toUpperCase() ?? '—'} only</span>}</td>
                        <td className="mono">{avail[i]}</td>
                        <td><div className="stepper"><button aria-label={`Fewer ${d.name} questions`} onClick={() => setCount(d.key, countFor(i) - 5, avail[i])}>−</button><input aria-label={`${d.name} question count`} className="stepin" inputMode="numeric" value={countFor(i)} onChange={(e) => setCount(d.key, +e.target.value, avail[i])} /><button aria-label={`More ${d.name} questions`} onClick={() => setCount(d.key, countFor(i) + 5, avail[i])}>+</button></div></td>
                      </tr>
                    )
                  })}</tbody>
                </table></div>
              ) : <p className="muted">Pick at least one topic above and a section appears here.</p>}
              {secDefs.length > 0 && <p className="fine">A section cannot have more questions than are available for the topics, source and filters you chose. Types left unselected mean all types.</p>}
            </section>

            <section className="card step">
              <h3><span className="n">4</span>Time and marking</h3>
              <div className="row" style={{ gap: 22 }}>
                <label className="row" style={{ gap: 8 }}>Time limit
                  <input className="input numin" type="number" min={5} max={300} step={5} value={mins} onChange={(e) => setMinutes(Math.max(5, Math.min(300, Math.round(+e.target.value) || 5)))} aria-label="Time limit in minutes" /> <span className="muted">minutes</span>
                </label>
                <div className="row" style={{ gap: 8 }}>
                  <span>Negative marking</span>
                  <div className="presets" role="group" aria-label="Negative marking">
                    <button className={`chip ${negative && hasNeg ? 'on' : ''}`} aria-pressed={negative && hasNeg} disabled={!hasNeg} onClick={() => setNegative(true)}>On</button>
                    <button className={`chip ${!negative || !hasNeg ? 'on' : ''}`} aria-pressed={!negative || !hasNeg} onClick={() => setNegative(false)}>Off</button>
                  </div>
                </div>
              </div>
              <p className="fine">The suggested time follows {short}'s own pace{paper ? `: ${paper.count} questions in ${dur(paper.duration_min ?? 0)}` : ''}. {markingText(marking, negative && hasNeg)}{!hasNeg ? ` ${short} has no negative marking.` : ''}</p>
            </section>
          </div>

          <aside className="card sumcard" aria-label="Summary">
            <span className="eyebrow">Your test</span>
            <div className="big"><div><b>{totalQ}</b><span>questions</span></div><div><b>{+marks.toFixed(2)}</b><span>marks</span></div><div><b>{mins}</b><span>minutes</span></div></div>
            {spec.sections.length ? spec.sections.map((s, i) => <div className="srow-s" key={i}><span>{s.name}</span><b className="mono">{s.count} Q</b></div>) : <p className="muted fine">Nothing chosen yet.</p>}
            <div className="srow-s"><span>Source</span><b>{source === 'bank' ? 'Question bank' : source === 'pyq' ? 'Past papers' : 'Bank + past papers'}</b></div>
            <div className="srow-s"><span>Marking</span><b className="mono">{markingShort(marking, negative && hasNeg)}</b></div>
            {att && <div className="srow-s"><span>Only questions</span><b>{BUILD_ATT_LABELS[att].toLowerCase()}</b></div>}
            {locked && totalQ > 0 && <div className="note warn">Free preview: {totalQ} question{totalQ === 1 ? '' : 's'} can be used. <button className="linkbtn" style={{ margin: 0 }} onClick={() => gate(exam)}>Unlock {short}</button> for the rest.</div>}
            {totalQ > 0 && totalQ < 10 && <div className="note warn">Fewer than 10 questions makes a very short test. Add topics{facts!.bank && facts!.pyq ? ', or set the source to Both' : ''}.</div>}
            {spec.sections.some((s, i) => avail[i] < (counts[secDefs[i].key] ?? DEFAULT_PER_SECTION)) && <div className="note">Some sections have fewer questions available than the {DEFAULT_PER_SECTION} asked for, so they are smaller.</div>}
            {err && <div className="note warn" role="alert">{err}</div>}
            <button className="btn primary lg" onClick={start} disabled={!totalQ || starting}>{starting ? 'Starting…' : 'Start test'}</button>
            <p className="fine">The questions are picked when you press Start and then locked in, so Resume and Retake show the same test.</p>
          </aside>
        </div>
      )}
    </div>
  )
}

function Head({ short }: { short: string }) {
  return (
    <div className="page-head">
      <Link to="/tests" className="back">← Test series</Link>
      <span className="eyebrow">Test series · {short}</span>
      <h1>Build your own test</h1>
      <p>Choose what to practise. The summary on the right updates as you go, and nothing starts until you press Start.</p>
    </div>
  )
}

const markingShort = (m: ReturnType<typeof examMarking>, neg: boolean) => `+${fmtMarks(m.mcq.marks)}${neg && m.mcq.negative ? ` / −${fmtMarks(m.mcq.negative)}` : ''}`
const markingText = (m: ReturnType<typeof examMarking>, neg: boolean) => `A correct answer scores +${fmtMarks(m.mcq.marks)}${neg && m.mcq.negative ? `, a wrong one −${fmtMarks(m.mcq.negative)}` : ' and a wrong answer costs nothing'}.`
