import { useEffect, useRef, useState } from 'react'

export type OwlMood = 'wave' | 'curious' | 'happy' | 'hyped' | 'celebrate'

interface StudyGuideMascotProps {
  mood: OwlMood
  message: string
  subtext?: string
  size?: 'sm' | 'md' | 'lg'
  layout?: 'auto' | 'row' | 'stack'
  /** Optional normalized gaze target (-1..1 on x and y) for touch/keyboard interactions. */
  lookTarget?: { x: number; y: number } | null
}

/**
 * 3D-rigged Scholar Owl mascot wearing Prep Vault's signature bookmark ribbon.
 * Uses separated animation layers (.owl-float, .owl-bounce, .owl-tilt) so click
 * reactions never collide with idle floating or 3D compositing.
 */
export function StudyGuideMascot({
  mood,
  message,
  subtext,
  size = 'md',
  layout = 'auto',
  lookTarget = null,
}: StudyGuideMascotProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const chirpTimer = useRef<number | null>(null)
  const [chirp, setChirp] = useState(false)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (lookTarget) {
      targetRef.current = {
        x: Math.max(-1, Math.min(1, lookTarget.x)),
        y: Math.max(-1, Math.min(1, lookTarget.y)),
      }
    }
  }, [lookTarget])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onPointer = (e: PointerEvent) => {
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / Math.max(240, window.innerWidth * 0.36)
      const dy = (e.clientY - cy) / Math.max(200, window.innerHeight * 0.36)
      targetRef.current = {
        x: Math.max(-1, Math.min(1, dx)),
        y: Math.max(-1, Math.min(1, dy)),
      }
    }

    window.addEventListener('pointermove', onPointer, { passive: true })

    let raf = 0
    const tick = () => {
      const cur = currentRef.current
      const tgt = targetRef.current
      cur.x += (tgt.x - cur.x) * 0.12
      cur.y += (tgt.y - cur.y) * 0.12

      const el = stageRef.current
      if (el) {
        el.style.setProperty('--rx', `${(-cur.y * 9).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${(cur.x * 14).toFixed(2)}deg`)
        el.style.setProperty('--tx', `${(cur.x * 3).toFixed(2)}px`)
        el.style.setProperty('--ty', `${(cur.y * 2).toFixed(2)}px`)
        el.style.setProperty('--ox', `${(cur.x * 4.8).toFixed(2)}px`)
        el.style.setProperty('--oy', `${(cur.y * 3.6).toFixed(2)}px`)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onPointer)
      cancelAnimationFrame(raf)
      if (chirpTimer.current) window.clearTimeout(chirpTimer.current)
    }
  }, [])

  const triggerChirp = () => {
    if (chirpTimer.current) window.clearTimeout(chirpTimer.current)
    setChirp(true)
    chirpTimer.current = window.setTimeout(() => setChirp(false), 620)
  }

  const effectiveMood = chirp ? 'celebrate' : mood

  return (
    <div className={`owl-wrap size-${size} layout-${layout}`}>
      <div
        className={`owl-stage mood-${effectiveMood}${chirp ? ' is-chirping' : ''}`}
        ref={stageRef}
        role="button"
        tabIndex={0}
        onClick={triggerChirp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            triggerChirp()
          }
        }}
        aria-label="Prep Vault study guide owl — tap for a cheer"
        title="Tap me!"
      >
        <div className="owl-shadow" aria-hidden="true" />
        <div className="owl-float" aria-hidden="true">
          <div className="owl-bounce">
            <div className="owl-sparkles">
              <span className="sp sp-1" />
              <span className="sp sp-2" />
              <span className="sp sp-3" />
            </div>

            <div className="owl-tilt">
              {/* Body + Belly + Wings in one self-contained SVG so gradients always resolve */}
              <svg className="owl-layer owl-body-svg" viewBox="0 0 140 140" fill="none">
                <defs>
                  <radialGradient id="owlBodyGrad" cx="38%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="var(--owl-light, #5E7398)" />
                    <stop offset="55%" stopColor="var(--owl-mid, #3D4F70)" />
                    <stop offset="100%" stopColor="var(--owl-dark, #253147)" />
                  </radialGradient>
                  <radialGradient id="owlWingGrad" cx="35%" cy="25%" r="75%">
                    <stop offset="0%" stopColor="var(--owl-light, #5E7398)" />
                    <stop offset="65%" stopColor="var(--owl-mid, #3D4F70)" />
                    <stop offset="100%" stopColor="var(--owl-dark, #232E42)" />
                  </radialGradient>
                  <radialGradient id="owlBellyGrad" cx="45%" cy="35%" r="68%">
                    <stop offset="0%" stopColor="var(--owl-belly-top)" />
                    <stop offset="70%" stopColor="var(--owl-belly-mid)" />
                    <stop offset="100%" stopColor="var(--owl-belly-bot)" />
                  </radialGradient>
                  <linearGradient id="owlRibbonL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--owl-ribbon-l)" />
                    <stop offset="100%" stopColor="var(--owl-ribbon-r)" />
                  </linearGradient>
                  <linearGradient id="owlRibbonR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--owl-ribbon-r)" />
                    <stop offset="100%" stopColor="var(--owl-dark)" />
                  </linearGradient>
                </defs>

                {/* Feet */}
                <path d="M50 120c-4 6-8 9-11 9M53 121c0 6-2 9-2 10M56 120c3 5 5 8 5 9" stroke="#E59A3A" strokeWidth="4.2" strokeLinecap="round" />
                <path d="M84 120c-3 5-5 8-5 9M87 121c0 6 2 9 2 10M90 120c4 6 8 9 11 9" stroke="#E59A3A" strokeWidth="4.2" strokeLinecap="round" />

                {/* Left Wing */}
                <g className="owl-wing-g owl-wing-l-g">
                  <path
                    d="M33 65c-15 8-20 26-12 40 5 8 15 8 19-2 4-10 3-26-7-38z"
                    fill="url(#owlWingGrad)"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Right Wing */}
                <g className="owl-wing-g owl-wing-r-g">
                  <path
                    d="M107 65c15 8 20 26 12 40-5 8-15 8-19-2-4-10-3-26 7-38z"
                    fill="url(#owlWingGrad)"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Rounded 3D torso */}
                <ellipse cx="70" cy="82" rx="40" ry="42" fill="url(#owlBodyGrad)" />
                <path d="M36 74c2-22 18-34 34-34" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" strokeLinecap="round" />

                {/* Belly */}
                <ellipse cx="70" cy="90" rx="26" ry="28" fill="url(#owlBellyGrad)" />
                <path d="M55 86q5 4 10 0q5 4 10 0q5 4 10 0" stroke="var(--owl-feather-mark)" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M58 97q6 4 12 0q6 4 12 0" stroke="var(--owl-feather-mark)" strokeWidth="2" strokeLinecap="round" fill="none" />

                {/* Foreground: Prep Vault Logo Book held in front of torso so book & ribbon are 100% visible */}
                <g className="owl-book-front">
                  <g transform="rotate(-9 29 91)">
                    {/* Hardcover back & 3D page thickness */}
                    <rect x="16" y="75" width="27" height="33" rx="3.5" fill="var(--owl-dark)" />
                    <rect x="15.5" y="74.5" width="26.5" height="32" rx="3" fill="var(--surface-2)" stroke="var(--line-2)" strokeWidth="1.2" />
                    {/* Front cover (Prep Vault marked paper) */}
                    <rect x="14" y="73" width="26" height="32" rx="3" fill="var(--surface)" stroke="var(--owl-dark)" strokeWidth="1.8" />
                    {/* Prep Vault cover lines */}
                    <path d="M19 84h10M19 89.5h7.5" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
                    {/* Signature two-tone Prep Vault bookmark ribbon */}
                    <path d="M28.5 69.5h9v19l-4.5-3.6-4.5 3.6z" fill="#C6502F" />
                    <path d="M28.5 69.5h4.5v19l-4.5-3.6z" fill="#E2703F" />
                    <path d="M28.5 69.5h9" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
                  </g>
                  {/* Wing-tip feather clasp holding the outer left edge of the book */}
                  <path
                    d="M15 84c-4.5 3.5-5 10.5-1.5 14 2.8 2.8 6.5 1 7.2-2.6"
                    fill="url(#owlWingGrad)"
                    stroke="rgba(255,255,255,0.26)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </g>
              </svg>

              {/* Head + Facial Discs + Cheeks */}
              <svg className="owl-layer owl-head-svg" viewBox="0 0 140 140" fill="none">
                <defs>
                  <radialGradient id="owlHeadGrad" cx="38%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="var(--owl-light, #667DA5)" />
                    <stop offset="58%" stopColor="var(--owl-mid, #3D4F70)" />
                    <stop offset="100%" stopColor="var(--owl-dark, #232E42)" />
                  </radialGradient>
                </defs>

                {/* Ear tufts */}
                <g className="owl-tufts-g">
                  <path d="M35 30c-5-11 2-18 11-11l8 8z" fill="url(#owlHeadGrad)" />
                  <path d="M105 30c5-11-2-18-11-11l-8 8z" fill="url(#owlHeadGrad)" />
                </g>

                {/* Head sphere */}
                <ellipse cx="70" cy="45" rx="37" ry="30" fill="url(#owlHeadGrad)" />
                <path d="M40 31c6-10 18-14 30-14" stroke="rgba(255,255,255,0.24)" strokeWidth="2.5" strokeLinecap="round" />

                {/* Facial discs */}
                <circle cx="53" cy="46" r="15.5" fill="var(--owl-face)" stroke="var(--owl-face-rim)" strokeWidth="1.5" />
                <circle cx="87" cy="46" r="15.5" fill="var(--owl-face)" stroke="var(--owl-face-rim)" strokeWidth="1.5" />

                {/* Rosy cheeks on happy / celebrate */}
                <ellipse className="owl-cheek" cx="39" cy="56" rx="4.5" ry="2.6" fill="var(--owl-cheek)" opacity=".35" />
                <ellipse className="owl-cheek" cx="101" cy="56" rx="4.5" ry="2.6" fill="var(--owl-cheek)" opacity=".35" />
              </svg>

              {/* Tracking Eyes */}
              <div className="owl-eyes-layer">
                <div className="owl-eye owl-eye-l">
                  <div className="owl-pupil">
                    <span className="owl-catchlight" />
                    <span className="owl-catchlight-sm" />
                  </div>
                  <div className="owl-lid" />
                </div>
                <div className="owl-eye owl-eye-r">
                  <div className="owl-pupil">
                    <span className="owl-catchlight" />
                    <span className="owl-catchlight-sm" />
                  </div>
                  <div className="owl-lid" />
                </div>
              </div>

              {/* 3D Beak */}
              <svg className="owl-layer owl-beak-svg" viewBox="0 0 140 140" fill="none">
                <defs>
                  <radialGradient id="owlBeakGrad" cx="35%" cy="25%" r="75%">
                    <stop offset="0%" stopColor="#FFD26A" />
                    <stop offset="65%" stopColor="#EB9E2C" />
                    <stop offset="100%" stopColor="#C47412" />
                  </radialGradient>
                </defs>
                <path d="M63 50h14l-7 13z" fill="url(#owlBeakGrad)" stroke="#B86B0C" strokeWidth="1" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Duolingo-style Dialogue Bubble */}
      <div className="owl-bubble" key={message} role="status" aria-live="polite">
        <p className="owl-msg">{message}</p>
        {subtext && <p className="owl-sub">{subtext}</p>}
      </div>
    </div>
  )
}
