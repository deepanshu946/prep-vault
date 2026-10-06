import { useCurrentFrame, useVideoConfig } from 'remotion'
import B from '../../public/rec/mock/boxes.json'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise } from '../motion'
import { NUMBERS } from '../numbers'
import { Ring, StillWindow } from '../site/StillWindow'
import { C, SITE } from '../theme'
import { useCue } from '../timeline'

// JEE Main 2026 · 8 Apr Shift 2, captured from the site (public/rec/mock, see CAPTURE_MOCK2026.md)
const row = B['01-list'].paperRow, cbt = B['03-cbt'], sel = B['03b-selected'], marked = B['04-marked']

export function S06Mock() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const t600 = cue('six-hundred-plus'), tMocks = cue('mocks'), tCbt = cue('exam-style') - 0.15
  const tTimer = cue('timer'), tPal = cue('palette'), tMark = cue('mark'), tReview = cue('review'), tDay = cue('exam day')
  // "Mark for review": pick an answer, press Mark for review & next, then show the palette cell turning purple
  const tPick = tMark - 0.4, tPress = tMark + 0.2, tAfter = tPress + 0.1

  return (
    <Stage glow={[12, 8, 90, 96]}>
      <StillWindow
        t={t} enterAt={0.05}
        layers={[
          { src: 'rec/mock/01-list.png', at: 0 },
          { src: 'rec/mock/03-cbt.png', at: tCbt },
          { src: 'rec/mock/03b-selected.png', at: tPick + 0.05 },
          { src: 'rec/mock/04-marked.png', at: tAfter },
        ]}
        shots={[
          { at: 0, x: 620, y: 470, s: 1.15 },
          { at: tCbt - 0.05, x: 800, y: 500, s: 1.0 }, // the whole CBT screen
          { at: tTimer - 0.3, x: 1440, y: 120, s: 2.6 }, // timer
          { at: tPal - 0.3, x: 1450, y: 320, s: 2.4 }, // palette + legend
          { at: tMark - 0.75, x: 528, y: 470, s: 1.55 }, // options + Mark button
          { at: tReview - 0.1, x: 1450, y: 320, s: 2.4 }, // the cell turns purple, legend counts it
          { at: tDay - 0.15, x: 800, y: 500, s: 1.0 }, // pull back: just like exam day
        ]}
        cursor={[
          { at: 0.7, x: 520, y: 640 }, { at: tMocks - 0.1, x: row.x + 150, y: row.y + 120 },
          { at: tPick - 0.05, x: sel.opt2.x + 220, y: sel.opt2.y + sel.opt2.h / 2 },
          { at: tPress - 0.05, x: sel.markBtn.x + 88, y: sel.markBtn.y + sel.markBtn.h / 2 },
        ]}
        clicks={[tMocks + 0.05, tPick, tPress]}
        overlay={<>
          <Ring t={t} at={t600 + 0.3} until={tCbt} box={row} r={12} />
          <Ring t={t} at={tTimer} until={tPal - 0.3} box={cbt.timer} />
          <Ring t={t} at={tPal} until={tMark - 0.75} box={{ x: sel.legend.x, y: sel.legend.y, w: sel.legend.w, h: sel.paletteGrid.y + sel.paletteGrid.h - sel.legend.y }} />
          <Ring t={t} at={tPick + 0.05} until={tPress} box={sel.selected} r={10} pad={4} />
          <Ring t={t} at={tPress} until={tAfter + 0.3} box={sel.markBtn} r={8} pad={4} />
          <Ring t={t} at={tReview + 0.45} box={marked.markedCell} pad={5} r={10} />
          <Ring t={t} at={tReview + 0.6} until={tDay - 0.15} box={marked.markedCount} pad={4} r={8} />
          {/* the local capture says "Local user": show a real-looking candidate name, in the bar's own style */}
          {t >= tCbt && (
            <div style={{ position: 'absolute', left: cbt.candidate.x - 90, top: cbt.candidate.y, width: cbt.candidate.w + 92, height: cbt.candidate.h, background: '#FFFEFB', textAlign: 'right', fontFamily: FONT.siteUi, lineHeight: 1.15 }}>
              <div style={{ fontSize: 11.5, color: SITE.muted, marginTop: 1 }}>Candidate</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: SITE.ink }}>Aarav Sharma</div>
            </div>
          )}
        </>}
      />
      {/* "600+ past papers as full mocks" badge over the list */}
      <div style={{ position: 'absolute', left: 1240, top: 92, ...rise(t, t600 - 0.1, 0.6, 18), opacity: rise(t, t600 - 0.1, 0.6, 18).opacity * (1 - prog(t, tCbt - 0.2, 0.3, E.p3out)) }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, padding: '18px 28px', borderRadius: 22, background: C.mid, border: `1.5px solid ${C.ribbon}`, boxShadow: '0 24px 60px -20px rgba(0,0,0,.7)' }}>
          <span style={{ fontFamily: FONT.display, fontSize: 76, color: C.moon, lineHeight: 1 }}>{NUMBERS.pyqMocks}</span>
          <span style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 26, color: C.dim, lineHeight: 1.2 }}>past papers<br />as full mocks</span>
        </div>
      </div>
      <Sfx cues={[
        ['pop', t600], ['click', tMocks + 0.05], ['whoosh-soft', tCbt],
        ['whoosh-soft', tTimer - 0.3, 0.6], ['tick', tTimer + 0.1], ['whoosh-soft', tPal - 0.3, 0.6], ['tick', tPal + 0.1],
        ['whoosh-soft', tMark - 0.75, 0.6], ['click', tPick], ['click', tPress], ['press', tPress + 0.03],
        ['whoosh-soft', tReview - 0.1, 0.6], ['pop', tReview + 0.45], ['whoosh-soft', tDay - 0.15, 0.7],
      ]} />
    </Stage>
  )
}
