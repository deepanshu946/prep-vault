import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp, useOwnedExams } from '../state'
import { loadExamsCatalog, type ExamCatalogEntry } from '../lib/exams'
import { useExamLive } from '../lib/useExamLive'
import { weightage } from '../lib/examFacts'
import { chapterOf } from '../lib/content'
import { Bar, shortName } from './ui'
import { FALLBACK, FIELD, examFactSummary, groupCatalogExams, savePrepFocus, type PrepFocus } from '../lib/examPickerData'
import { StudyGuideMascot, type OwlMood } from './StudyGuideMascot'

interface OnboardingFlowProps {
  signedIn: boolean
  userName?: string
  onExit: () => void
}

const STEP_LABELS = ['Exam', 'Prep Stage', 'Daily Goal', 'Launch'] as const

const PREP_STAGES: { id: PrepFocus; title: string; sub: string; badge: string; owlLine: string }[] = [
  {
    id: 'fresh',
    title: 'Starting from scratch',
    sub: 'Begin with high-weightage chapters and build fundamentals first.',
    badge: 'Foundations',
    owlLine: 'Smart move! We’ll kick off with the highest-weightage chapters so every hour counts.',
  },
  {
    id: 'chapters',
    title: 'Building chapter mastery',
    sub: 'Work through the syllabus unit-by-unit and fix weak subtopics.',
    badge: 'Steady mastery',
    owlLine: 'Love the consistency. Your home feed will track unfinished chapters and weak spots.',
  },
  {
    id: 'mocks',
    title: 'Mocks & speed practice',
    sub: 'Focus on timed past papers, accuracy under pressure, and review.',
    badge: 'Speed & accuracy',
    owlLine: 'Game mode! I’ll keep your next full-length mock and revision queue front and centre.',
  },
  {
    id: 'sprint',
    title: 'Final-month sprint',
    sub: 'Prioritize full-length mocks, rapid revision, and high-yield PYQs.',
    badge: 'Sprint mode',
    owlLine: 'Crunch time! Full mocks and weak-topic drills will sit right at the top of Today’s Focus.',
  },
]

const DAILY_PACES: { q: number; label: string; time: string; tag?: string; mood: OwlMood; owlLine: string }[] = [
  { q: 10, label: 'Casual', time: '~10 min / day', mood: 'happy', owlLine: '10 questions a day builds a rock-solid habit without burnout.' },
  { q: 20, label: 'Steady', time: '~20 min / day', tag: 'Recommended', mood: 'happy', owlLine: '20 a day is the sweet spot — steady progress every single week!' },
  { q: 35, label: 'Serious', time: '~35 min / day', mood: 'hyped', owlLine: '35 questions daily! You’ll tear through past papers in no time.' },
  { q: 50, label: 'Intense', time: '~50 min / day', mood: 'hyped', owlLine: '50 a day — full topper pace! Let’s lock in that streak.' },
]

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

export function OnboardingFlow({ signedIn, userName, onExit }: OnboardingFlowProps) {
  const { index, data, saveProfilePatch, setActive, notify } = useApp()
  const owned = useOwnedExams()
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [cat, setCat] = useState<ExamCatalogEntry[] | null>(null)
  const [sel, setSel] = useState<string[]>([])
  const [field, setField] = useState<string | null>(null)
  const [hoveredExam, setHoveredExam] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [prepFocus, setPrepFocus] = useState<PrepFocus>('chapters')
  const [pickedSession, setPickedSession] = useState<string | null>(null)
  const [goalChoice, setGoalChoice] = useState<number>(20)
  const [customGoal, setCustomGoal] = useState('')
  const [lookTarget, setLookTarget] = useState<{ x: number; y: number } | null>(null)
  const fieldsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    loadExamsCatalog().then((c) => setCat(c.exams), () => {})
  }, [])

  const groups = useMemo(() => (cat && index ? groupCatalogExams(cat, index).filter((g) => g.live.length > 0) : []), [cat, index])
  useEffect(() => {
    if (!field && groups.length) setField(groups[0]!.name)
  }, [field, groups])

  const allSelected = useMemo(() => [...new Set([...owned, ...sel])], [owned, sel])
  const primaryExam = allSelected[0] ?? null
  const liveDoc = useExamLive(primaryExam ?? undefined)

  if (!index) return null
  const tax = index.taxonomy
  const examName = (id: string) => cat?.find((e) => e.id === id)?.name ?? tax.exams[id] ?? id
  const firstName = userName && userName !== 'Student' ? userName.split(' ')[0] : null

  const toggleExam = (id: string, idx: number, totalShown: number) => {
    setHoveredExam(id)
    setSel((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    const col = idx % 2 === 0 ? -0.45 : 0.45
    const row = totalShown > 2 ? Math.min(0.7, (idx / totalShown) * 0.8) : 0.3
    setLookTarget({ x: col, y: row })
  }

  const needle = q.trim().toLowerCase()
  const hit = (e: ExamCatalogEntry) =>
    !needle || e.name.toLowerCase().includes(needle) || e.id.replace(/_/g, ' ').includes(needle) || e.category.toLowerCase().includes(needle)
  const shown = needle
    ? groups.map((g) => ({ ...g, live: g.live.filter(hit) })).filter((g) => g.live.length > 0)
    : groups.filter((g) => g.name === field)

  // Live spotlight exam on Step 1: hovered exam -> last selected -> first visible exam in current field
  const spotlightId = hoveredExam ?? sel[sel.length - 1] ?? allSelected[0] ?? shown[0]?.live[0]?.id ?? null
  const spotlightMeta = spotlightId ? cat?.find((e) => e.id === spotlightId) : null
  const spotlightFacts = spotlightId ? examFactSummary(index, spotlightId) : null
  const spotlightChapters = spotlightId
    ? Object.keys(index.counts[spotlightId] ?? {}).length
    : 0
  const spotlightTopWt = spotlightId ? weightage(index, spotlightId).slice(0, 3) : []
  const maxWtPct = spotlightTopWt[0]?.pct || 1

  // Owl mood & dialogue
  let owlMood: OwlMood = 'wave'
  let owlMsg = firstName
    ? `Hey ${firstName}! I’m your Prep Vault guide. Which exam are you aiming for?`
    : 'Hey there! I’m your Prep Vault guide. Which exam are you aiming for?'
  let owlSub: string | undefined = 'Hover or tap any exam to preview its papers, chapters, and top topics.'

  if (step === 1) {
    if (allSelected.length === 1) {
      const id = allSelected[0]!
      const facts = examFactSummary(index, id)
      owlMood = 'happy'
      owlMsg = `${examName(id)} — great choice! ${facts.label} are ready for you.`
      owlSub = 'Add more exams if you’re preparing for multiple, or hit Continue.'
    } else if (allSelected.length > 1) {
      owlMood = 'hyped'
      owlMsg = `${allSelected.length} exams locked in! We’ll start with ${shortName(tax, allSelected[0]!)}.`
      owlSub = 'You can switch between your exams anytime from Home.'
    }
  } else if (step === 2) {
    const st = PREP_STAGES.find((s) => s.id === prepFocus)!
    owlMood = 'curious'
    owlMsg = st.owlLine
    owlSub = liveDoc?.sessions && liveDoc.sessions.length > 1
      ? `Also pick which ${shortName(tax, primaryExam!)} session you’re sitting.`
      : `Tailoring ${shortName(tax, primaryExam!)} to your stage.`
  } else if (step === 3) {
    const preset = DAILY_PACES.find((d) => d.q === goalChoice)
    if (goalChoice === 0) {
      owlMood = 'curious'
      owlMsg = 'No pressure! You can always set a daily question target later from Home.'
      owlSub = 'Even 5–10 minutes a day keeps concepts fresh.'
    } else if (preset) {
      owlMood = preset.mood
      owlMsg = preset.owlLine
      owlSub = `${goalChoice} questions a day keeps your streak alive.`
    } else {
      owlMood = 'hyped'
      owlMsg = `Custom target: ${goalChoice} questions every day. Let’s do this!`
      owlSub = 'Consistency beats cramming every time.'
    }
  } else if (step === 4) {
    owlMood = 'celebrate'
    owlMsg = `All set${firstName ? `, ${firstName}` : ''}! Your ${primaryExam ? shortName(tax, primaryExam) : ''} study hub is ready.`
    owlSub = 'Tap Start my prep — I’ve lined up your Day-1 actions.'
  }

  // Starter preview for Step 4
  const topCh = primaryExam ? weightage(index, primaryExam)[0] : undefined
  const topChInfo = topCh ? (() => {
    const [s, c] = topCh.key.split('/')
    return { sub: s!, ch: c!, name: chapterOf(tax, s!, c!).chapter?.name ?? c!, pct: topCh.pct }
  })() : null
  const firstPaper = primaryExam ? index.papers.find((pp) => pp.exam === primaryExam) : undefined

  const finish = () => {
    if (!allSelected.length) return
    const kept = (data?.profile.targets ?? []).filter((e) => !(e in tax.exams))
    const primary = allSelected[0]!
    const nextTargets = [...kept, ...sel]

    // Save everything atomically in one state update + single backend write
    saveProfilePatch({
      targets: nextTargets,
      ...(pickedSession ? { sessions: { [primary]: pickedSession } } : {}),
      ...(goalChoice > 0 ? { goal: goalChoice } : {}),
    })
    setActive(primary)
    allSelected.forEach((id) => savePrepFocus(id, prepFocus))
    notify(`${shortName(tax, primary)} is ready — let’s begin!`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const nextStep = () => {
    if (step === 1 && !allSelected.length) return
    if (step < 4) setStep((s) => (s + 1) as 1 | 2 | 3 | 4)
    else finish()
  }

  const prevStep = () => {
    if (step > 1) setStep((s) => (s - 1) as 1 | 2 | 3 | 4)
  }

  return (
    <div className="onb-shell">
      {/* Wide, smooth animated progress header */}
      <header className="onb-top">
        <div className="onb-top-l">
          {step > 1 ? (
            <button type="button" className="btn ghost sm" onClick={prevStep} aria-label="Previous step">
              ← Back
            </button>
          ) : (
            <span className="onb-brand">Prep Vault Setup</span>
          )}
        </div>

        <div className="onb-prog-wrap">
          <div className="onb-prog" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4} aria-label={`Onboarding step ${step} of 4`}>
            <div className="onb-prog-fill" style={{ width: `${(step / 4) * 100}%` }} />
          </div>
          <div className="onb-milestones" aria-hidden="true">
            {STEP_LABELS.map((lbl, idx) => {
              const n = idx + 1
              return (
                <span key={lbl} className={`onb-ms${n === step ? ' cur' : n < step ? ' done' : ''}`}>
                  <i>{n < step ? '✓' : n}</i>
                  <span>{lbl}</span>
                </span>
              )
            })}
          </div>
        </div>

        <div className="onb-top-r">
          <span className="mono muted onb-step-num">{step} / 4</span>
          <button type="button" className="linkbtn onb-skip" onClick={onExit}>
            {signedIn ? 'Skip for now' : 'Browse first'}
          </button>
        </div>
      </header>

      {/* Full-width 2-column workspace */}
      <div className="onb-grid">
        {/* Left column: 3D Owl + Live Exam Spotlight / Plan Summary */}
        <aside className="onb-rail">
          <div className="onb-owl-card card pad">
            <StudyGuideMascot
              mood={owlMood}
              message={owlMsg}
              subtext={owlSub}
              size="md"
              layout="auto"
              lookTarget={lookTarget}
            />
          </div>

          {step === 1 && spotlightId && spotlightFacts && (
            <div className="onb-spot card pad" key={spotlightId}>
              <div className="row between" style={{ gap: 8 }}>
                <span className="eyebrow">{spotlightMeta?.category ?? 'Exam preview'}</span>
                <span className="pill ok">Free preview</span>
              </div>
              <h3>{examName(spotlightId)}</h3>
              <div className="onb-spot-nums">
                <div><b>{spotlightFacts.questions.toLocaleString('en-IN')}</b><span>questions</span></div>
                <div><b>{spotlightFacts.papers}</b><span>papers</span></div>
                <div><b>{spotlightChapters}</b><span>chapters</span></div>
              </div>
              {spotlightTopWt.length > 0 && (
                <div className="onb-spot-wt">
                  <span className="sub" style={{ marginTop: 0 }}>Most-asked chapters</span>
                  {spotlightTopWt.map((r) => {
                    const [s, c] = r.key.split('/')
                    const chName = chapterOf(tax, s!, c!).chapter?.name ?? c!
                    return (
                      <div key={r.key} className="onb-wt-row">
                        <div className="row between" style={{ fontSize: 12.5 }}>
                          <span className="clamp1">{chName}</span>
                          <span className="mono muted">{r.pct.toFixed(1)}%</span>
                        </div>
                        <Bar v={(100 * r.pct) / maxWtPct} />
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {step > 1 && (
            <div className="onb-spot card pad">
              <span className="eyebrow">Your setup so far</span>
              <div className="onb-rail-plan">
                <div>
                  <span className="fine">Target exam{allSelected.length > 1 ? 's' : ''}</span>
                  <b>{allSelected.map((id) => shortName(tax, id)).join(' · ')}</b>
                </div>
                {step >= 2 && (
                  <div>
                    <span className="fine">Prep stage</span>
                    <b>{PREP_STAGES.find((s) => s.id === prepFocus)?.title}</b>
                  </div>
                )}
                {step >= 3 && (
                  <div>
                    <span className="fine">Daily goal</span>
                    <b>{goalChoice > 0 ? `${goalChoice} questions / day` : 'Flexible pace'}</b>
                  </div>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* Right column: Main interactive step panel */}
        <main className="onb-main">
          <div className="onb-panel" key={step}>
            {step === 1 && (
              <div className="onb-step">
                <div className="onb-step-head">
                  <h1>Which exam are you preparing for?</h1>
                  <p className="muted">Pick one or more. Home, Practice, Mocks, and your Readiness tracker adapt instantly.</p>
                </div>

                <label className="xp-search onb-search">
                  <svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                  <input
                    className="input"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={`Search ${cat?.length ?? '60+'} exams (e.g. JEE, NEET, SSC, GATE, CLAT)`}
                    aria-label="Search exams"
                    autoComplete="off"
                  />
                </label>

                {!needle && groups.length > 0 && (
                  <nav className="onb-fields" ref={fieldsRef} aria-label="Fields of study">
                    {groups.map((g) => {
                      const f = FIELD[g.name] ?? FALLBACK
                      const pickedCount = g.live.filter((e) => allSelected.includes(e.id)).length
                      return (
                        <button
                          key={g.name}
                          type="button"
                          className={`onb-field t-${f.tone}${g.name === field ? ' on' : ''}`}
                          aria-pressed={g.name === field}
                          onClick={(e) => {
                            setField(g.name)
                            setHoveredExam(g.live[0]?.id ?? null)
                            e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
                          }}
                        >
                          <span className="xp-ic">{f.icon}</span>
                          <span>{g.name}</span>
                          {pickedCount > 0 && <span className="xp-n sel">{pickedCount}</span>}
                        </button>
                      )
                    })}
                  </nav>
                )}

                <div className="onb-exams">
                  {!cat && <p className="muted">Loading exams…</p>}
                  {shown.map((g) => {
                    const f = FIELD[g.name] ?? FALLBACK
                    return (
                      <div key={g.name} className="onb-group">
                        {needle && <h3 className="onb-group-h">{g.name}</h3>}
                        <div className="xp-grid">
                          {g.live.map((e, idx) => {
                            const isOwned = owned.includes(e.id)
                            const on = isOwned || sel.includes(e.id)
                            return (
                              <button
                                key={e.id}
                                type="button"
                                className={`xp-exam onb-exam-card t-${f.tone}`}
                                style={{ animationDelay: `${Math.min(idx, 10) * 18}ms` }}
                                aria-pressed={on}
                                disabled={isOwned}
                                onMouseEnter={() => setHoveredExam(e.id)}
                                onFocus={() => setHoveredExam(e.id)}
                                onClick={() => toggleExam(e.id, idx, g.live.length)}
                              >
                                <span className="xp-ic">{f.icon}</span>
                                <span className="xp-t">
                                  <b>{e.name}</b>
                                  <small>{isOwned ? 'Unlocked · always yours' : examFactSummary(index, e.id).label}</small>
                                </span>
                                <span className="xp-box" aria-hidden="true">{on ? <Check /> : null}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                  {cat && !shown.length && <p className="muted">No exam matches “{q.trim()}”. Try JEE, NEET, GATE, CLAT, or SSC.</p>}
                </div>

                {allSelected.length > 0 && (
                  <div className="onb-tray" aria-live="polite">
                    <span className="fine">Selected:</span>
                    {allSelected.map((id) => (
                      <span key={id} className="xp-chip">
                        {examName(id)}
                        {!owned.includes(id) && (
                          <button type="button" onClick={() => setSel((s) => s.filter((x) => x !== id))} aria-label={`Remove ${examName(id)}`}>
                            <svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="onb-step">
                <div className="onb-step-head">
                  <h1>Where are you in your {primaryExam ? shortName(tax, primaryExam) : ''} prep?</h1>
                  <p className="muted">This shapes what appears first in your daily plan.</p>
                </div>

                {liveDoc?.sessions && liveDoc.sessions.length > 1 && (
                  <div className="onb-subblock">
                    <span className="sub">Which session are you targeting?</span>
                    <div className="onb-sess-row">
                      {liveDoc.sessions.map((s, idx) => (
                        <button
                          key={s.key}
                          type="button"
                          className={`onb-choice sm${pickedSession === s.key ? ' on' : ''}`}
                          aria-pressed={pickedSession === s.key}
                          onClick={() => {
                            setPickedSession(s.key)
                            setLookTarget({ x: idx === 0 ? -0.4 : 0.4, y: 0.1 })
                          }}
                        >
                          <b>{s.label}</b>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="onb-cards-2">
                  {PREP_STAGES.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      className={`onb-choice${prepFocus === st.id ? ' on' : ''}`}
                      style={{ animationDelay: `${idx * 24}ms` }}
                      aria-pressed={prepFocus === st.id}
                      onClick={() => {
                        setPrepFocus(st.id)
                        setLookTarget({ x: idx % 2 === 0 ? -0.45 : 0.45, y: idx < 2 ? 0.2 : 0.6 })
                      }}
                    >
                      <span className="pill">{st.badge}</span>
                      <b>{st.title}</b>
                      <span className="muted">{st.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="onb-step">
                <div className="onb-step-head">
                  <h1>Pick your daily question target</h1>
                  <p className="muted">Small daily wins beat weekend cramming. You can change this anytime.</p>
                </div>

                <div className="onb-cards-2">
                  {DAILY_PACES.map((d, idx) => (
                    <button
                      key={d.q}
                      type="button"
                      className={`onb-choice${goalChoice === d.q ? ' on' : ''}`}
                      style={{ animationDelay: `${idx * 24}ms` }}
                      aria-pressed={goalChoice === d.q}
                      onClick={() => {
                        setGoalChoice(d.q)
                        setCustomGoal('')
                        setLookTarget({ x: idx % 2 === 0 ? -0.45 : 0.45, y: idx < 2 ? 0.2 : 0.6 })
                      }}
                    >
                      <div className="row between" style={{ width: '100%' }}>
                        <span className="mono onb-big-n">{d.q} Q / day</span>
                        {d.tag && <span className="pill ok">{d.tag}</span>}
                      </div>
                      <b>{d.label}</b>
                      <span className="muted">{d.time}</span>
                    </button>
                  ))}
                </div>

                <div className="onb-custom-goal">
                  <label className="row" style={{ gap: 10 }}>
                    <span className="muted" style={{ fontSize: 13.5 }}>Or set a custom number:</span>
                    <input
                      className="input"
                      style={{ width: 92 }}
                      inputMode="numeric"
                      placeholder="e.g. 25"
                      aria-label="Custom daily question goal"
                      value={customGoal}
                      onChange={(e) => {
                        const clean = e.target.value.replace(/\D/g, '').slice(0, 3)
                        setCustomGoal(clean)
                        const n = Number(clean)
                        if (n > 0) setGoalChoice(n)
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className={`chip${goalChoice === 0 ? ' on' : ''}`}
                    onClick={() => { setGoalChoice(0); setCustomGoal('') }}
                  >
                    Skip goal for now
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="onb-step">
                <div className="onb-step-head">
                  <h1>Your {primaryExam ? shortName(tax, primaryExam) : ''} study plan is ready</h1>
                  <p className="muted">Everything on Home, Practice, and Mocks is now tailored to your choices.</p>
                </div>

                <div className="onb-summary card pad">
                  <div className="onb-sum-grid">
                    <div>
                      <span className="eyebrow">Target exam{allSelected.length > 1 ? 's' : ''}</span>
                      <b>{allSelected.map((id) => shortName(tax, id)).join(' · ')}</b>
                    </div>
                    <div>
                      <span className="eyebrow">Prep focus</span>
                      <b>{PREP_STAGES.find((s) => s.id === prepFocus)?.title}</b>
                    </div>
                    <div>
                      <span className="eyebrow">Daily goal</span>
                      <b>{goalChoice > 0 ? `${goalChoice} questions / day` : 'Flexible (no daily target)'}</b>
                    </div>
                  </div>

                  {(topChInfo || firstPaper) && (
                    <div className="onb-preview">
                      <span className="sub" style={{ marginTop: 0 }}>Lined up for Today’s Focus</span>
                      {topChInfo && (
                        <div className="onb-prev-row">
                          <span className="pill ok">High yield</span>
                          <span>Start with <b>{topChInfo.name}</b> ({topChInfo.pct.toFixed(1)}% of past papers)</span>
                        </div>
                      )}
                      {firstPaper && (
                        <div className="onb-prev-row">
                          <span className="pill">Free mock</span>
                          <span>Diagnostic paper: <b>{firstPaper.year}</b> ({firstPaper.count} Q, real CBT timer)</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <footer className="onb-foot">
            <div className="onb-foot-in">
              <span className="muted onb-foot-hint">
                {step === 1 && (allSelected.length ? `${allSelected.length} exam${allSelected.length === 1 ? '' : 's'} selected` : 'Select at least one exam to continue')}
                {step === 2 && `Stage: ${PREP_STAGES.find((s) => s.id === prepFocus)?.badge}`}
                {step === 3 && (goalChoice > 0 ? `Daily target: ${goalChoice} Q` : 'No daily target')}
                {step === 4 && 'Ready to launch your personalized dashboard'}
              </span>
              <button
                type="button"
                className="btn primary lg onb-next"
                disabled={step === 1 && allSelected.length === 0}
                onClick={nextStep}
              >
                {step < 4 ? 'Continue →' : 'Start my prep →'}
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
