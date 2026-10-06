# Motion rules for the Prep Vault launch video

Adapted from HeyGen HyperFrames' `product-launch-video` skill (motion-language, visual-design and cut-catalog references, Apache-2.0) and built in Remotion. Every scene follows these rules.

## The four rules
1. **Smooth over bouncy.** Default to long-tail deceleration: `out(power3)`, `expo.out` for arrivals. No back/bounce/elastic, except one deliberate moment (the logo ribbon drop).
2. **Reveal as the voice names it, weighted to the back ~50% of the scene.** At t=0 show only what the voice is saying then. Each further piece arrives on its cue word. Never put everything on screen at once and then freeze ("slideshow").
3. **No cheap motion.** No looping breathing, no slow lazy pans in the back half, no screensaver floating. A resolved frame holds still. The only allowed life during a hold is a tiny jitter or drift on one hero element.
4. **Cuts are velocity-matched.** Cut at peak speed, with the same direction and speed on both sides.

## Cuts (exact numbers)
- **Cut the curve** (default between scenes): exit `power4.in` over 0.3s, travelling 230px, with opacity fading out over the first ~0.2s. Entry `power4.out` over at least 0.3s, from 230px, opacity 0.35 → 1. Same axis and direction on both sides.
- **Zoom-through** (text swaps, forward): exit scale 1 → 1.2, blur 0 → 10px over 0.2s (`power3.in`), opacity → 0.15 (linear). Hard cut. Entry scale 0.75 → 1, blur 10 → 0, opacity 0.15 → 1 over 0.5s (`expo.out`). For full-frame subjects (screens) use 18–20px blur.
- **Inverse zoom-through** (arrival/payoff): exit 1 → 0.8, entry 1.25 → 1, same timings.
- **Waterfall** (strongest text seam): the words leave one by one (0.022s stagger) and enter on an accelerating cascade.
- Never overlap two texts in a zoom-through. One is always invisible at the cut.

## Layout
- The caption band is the bottom ~17%. All content lives in the top ~83%.
- The primary visual is at least 40% of the frame, with at least 3 depth layers (background mesh, midground hero, foreground caption/cursor/glow).
- Hierarchy: combine at least 2 of size (3:1), weight, contrast, position and motion so one thing clearly dominates.
- Product screens never show real browser chrome or scrollbars. They sit in a designed frame with soft shadow and depth.

## Named moves we use
- **Logo slam**: the wordmark lands from scale 1.15 → 1 (`expo.out`, 0.55s), one ring expands (scale 0.34 → 2.4, fading), and a single white flash frame fires at impact. Then the lockup holds dead still.
- **Count-up**: the number rolls with tabular digits and settles with `expo.out`.
- **Zoom-to-target**: the camera moves into an off-centre UI element with a counter-translate (punch-ins on timer, palette, KPI).
- **Cursor click + ripple**: an oversized cursor glides (`power3.inOut`), presses (scale 0.9), and a ripple expands from the click point.
- **Keyword glow**: a UI element tied to the spoken word lifts, brightens and gets an orange outline glow on its cue.
- **SVG self-draw**: the logo sheet stroke and chart lines draw themselves.
- **Iris reveal**: a circular wipe from light to dark mode.

## Captions
Karaoke pill in the bottom band: groups of up to 4 words, breaking at punctuation or a pause of 0.1s or more. Each word goes from inactive to active 0.05s before it is spoken. The group stays up for 0.3s after its last word, or until the next group starts.

## Finish
A film-grain overlay at low opacity and a soft vignette on the motion-graphics scenes give an expensive, analogue feel. Product screens stay clean.

## Before rendering
Make a contact sheet: snapshot every scene midpoint, plus each cut at −0.1s and +0.2s. Inspect for pops, overlaps and elements that jump across a cut.
Music check: if the track opens quietly, start it from a stronger section. Short fade-in, longer fade-out, and no silence at the tail.
