import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { Captions } from './components/Captions'
import { LogoMark } from './components/Logo'
import { Stage } from './components/Stage'
import { FONT } from './fonts'
import { E, prog, zoomIn } from './motion'
import { NUMBERS } from './numbers'
import { C } from './theme'
import type { PlacedScene } from './timeline'
import { Video } from './Video'

// 9:16 framed layout: the approved 16:9 cut at full width in the middle, a header that changes with each scene
// (facts about the site beyond what the scene shows; every one is true of prepvault.online), big captions below.
const HEAD: { kicker: string; title: string; facts: string[] }[] = [
  { kicker: 'The problem', title: 'Prep shouldn’t feel this scattered', facts: ['Old PDFs', 'Telegram groups', 'Answer keys, no solutions'] },
  { kicker: 'Introducing', title: 'Prep Vault', facts: ['Every exam, one place', 'prepvault.online'] },
  { kicker: 'Every field', title: `${NUMBERS.exams} exams in one place`, facts: ['JEE · NEET · CAT · GATE', 'SSC · UPSC · Banking · Law', 'New exams added every day'] },
  { kicker: 'Question bank', title: `${NUMBERS.questions} questions`, facts: ['Previous-year papers + bank', `JEE Main ${NUMBERS.jeeMain.questions}`, `NEET UG ${NUMBERS.neetUg.questions}`] },
  { kicker: 'Practice', title: 'Chapter by chapter', facts: ['Step-by-step solutions', 'Answers checked against the official key', 'Every question credits its source'] },
  { kicker: 'Mock tests', title: 'Real exam-style CBT mocks', facts: [`${NUMBERS.pyqMocks} past papers`, 'JEE Main 2026 papers included', 'Timer · palette · mark for review'] },
  { kicker: 'Analysis', title: 'Know where every mark went', facts: ['Section-wise scores', 'Topic-wise accuracy', 'Time on every question'] },
  { kicker: 'Test series', title: 'Ready-made or build your own', facts: [`${NUMBERS.fullTests} full-syllabus tests`, `${NUMBERS.topicTests} chapter & topic tests`, 'Your topics, sections, timer'] },
  { kicker: 'Dashboard', title: 'Track every step', facts: ['Accuracy trend', 'Daily streak heatmap', 'Weak topics to revise'] },
  { kicker: 'Exam info', title: 'Never miss a deadline', facts: ['Dates & notices update live', 'Checked against official notices', 'Syllabus, pattern & cutoffs'] },
  { kicker: 'Built for you', title: 'Study anywhere', facts: ['Bookmarks & notes', 'Report a question', 'Dark mode · works on mobile'] },
  { kicker: 'Start now', title: 'Sign up and start preparing', facts: ['prepvault.online'] },
]

const VID_TOP = 660 // the 16:9 video, scaled to 1080 wide (608 tall)
const S = 1080 / 1920

export function Vertical({ scenes }: { scenes: PlacedScene[] }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const cur = Math.max(0, scenes.findIndex((s, i) => t >= s.start && (i === scenes.length - 1 || t < scenes[i + 1].start)))
  const sc = scenes[cur], h = HEAD[cur] ?? HEAD[0]
  const lt = t - sc.start // time into this scene
  return (
    <AbsoluteFill>
      <Stage glow={[70, 4, 20, 100]} />
      {/* brand bar (clear of the Reels top UI) */}
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
        <LogoMark size={54} />
        <span style={{ fontFamily: FONT.display, fontSize: 46, color: C.moon }}>Prep Vault</span>
      </div>
      {/* the scene header: swaps with a zoom-through on each cut, facts arrive one by one */}
      <div key={cur} style={{ position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', ...zoomIn(lt, 0.02, 10) }}>
        <div style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 24, letterSpacing: '.18em', textTransform: 'uppercase', color: C.ribbon }}>{h.kicker}</div>
        <div style={{ fontFamily: FONT.display, fontSize: h.title.length > 24 ? 60 : 72, lineHeight: 1.05, color: C.moon, marginTop: 10, textWrap: 'balance' }}>{h.title}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 20 }}>
          {h.facts.map((f, i) => {
            const k = prog(lt, 0.35 + i * 0.18, 0.45, E.p3out)
            return <span key={f} style={{ opacity: k, transform: `translateY(${(1 - k) * 12}px)`, fontFamily: FONT.text, fontWeight: 500, fontSize: 25, color: C.moon, padding: '9px 18px', borderRadius: 999, background: 'rgba(157,187,230,.10)', border: '1px solid rgba(157,187,230,.25)' }}>{f}</span>
          })}
        </div>
      </div>
      {/* the approved 16:9 cut (its own captions off; it carries the voice, music and SFX) */}
      <div style={{ position: 'absolute', left: 0, top: VID_TOP, width: 1920, height: 1080, transform: `scale(${S})`, transformOrigin: '0 0', overflow: 'hidden', borderRadius: 28 / S, boxShadow: '0 0 0 2px rgba(243,241,236,.10)' }}>
        <Video scenes={scenes} captions={false} />
      </div>
      <Captions scenes={scenes} />
      {/* constant footer */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontFamily: FONT.mono, fontWeight: 500, fontSize: 34, color: C.dim }}>
        prepvault.online
      </div>
    </AbsoluteFill>
  )
}
