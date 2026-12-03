import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. P-N & Zener diode I-V characteristic
export const figDiodeIV = (() => {
  const cx = 125, cy = 62
  const fwd = path(`M${cx} ${cy}Q${cx + 26} ${cy - 2} ${cx + 42} ${20}`, 'ln2')
  const rev = path(`M${cx} ${cy}L${cx - 56} ${cy + 2}Q${cx - 64} ${cy + 6} ${cx - 68} ${108}`, 'arr')
  const body = line(18, cy, 232, cy, 'ax') + line(cx, 12, cx, 114, 'ax')
    + fwd + rev
    + line(cx - 62, cy, cx - 62, 108, 'dash')
    + text(cx - 62, cy - 6, '−V_Z', 'lbr', 'middle')
    + text(cx + 28, cy + 12, 'V_γ ≈ 0.7V', 'lbb', 'middle')
    + text(cx + 48, 28, 'Forward', 'lbb')
    + text(48, 98, 'Zener', 'lbr', 'end')
    + text(230, cy - 5, 'V', 'tx', 'end') + text(cx + 6, 18, 'I', 'tx')
  return fig(svg(250, 122, body, 'PN and Zener diode current-voltage characteristic'), r`Forward conduction starts above knee $V_\gamma$ ($0.7\text{ V}$ Si); reverse breakdown clamps at $-V_Z$`)
})()

// 2. BJT CE output curves & DC load line
export const figBJTLoadLine = (() => {
  const x0 = 28, y0 = 104
  const ib = (h) => path(`M${x0} ${y0}Q${x0 + 18} ${y0 - h} ${x0 + 30} ${y0 - h}L${216} ${y0 - h}`, 'ln')
  const ll = line(x0 + 10, 22, 206, y0, 'ln2')
  const body = line(x0, y0, 228, y0, 'ax') + line(x0, 12, x0, 112, 'ax')
    + ib(22) + ib(44) + ib(66) + ll + dot(112, 60, 3, 'pt2')
    + text(x0 + 8, 22, 'V_CC/R_C', 'lbr')
    + text(196, y0 - 12, 'V_CC', 'lbr', 'end')
    + text(120, 56, 'Q-point (Active)', 'lbb')
    + text(186, 36, 'DC load line', 'lbr')
    + text(228, y0 + 11, 'V_CE', 'tx', 'end') + text(x0 - 4, 16, 'I_C', 'tx', 'end')
  return fig(svg(250, 120, body, 'BJT common-emitter collector curves and DC load line'), r`Mid-loadline biasing ($V_{CEQ}\approx V_{CC}/2$) maximizes undistorted AC swing between cutoff & saturation`)
})()

// 3. Feedback negative gain & active filter Bode rolloff
export const figBodeFilter = (() => {
  const x0 = 28, y0 = 102
  const lpf = `M${x0} ${34}L${116} ${34}L${216} ${98}`
  const hpf = `M${x0 + 10} ${98}L${116} ${34}L${224} ${34}`
  const body = line(x0, y0, 232, y0, 'ax') + line(x0, 14, x0, 110, 'ax')
    + path(lpf, 'ln2') + path(hpf, 'dash')
    + line(116, 34, 116, y0, 'thin')
    + text(116, y0 + 11, 'ω_c = 1/(RC)', 'lbb', 'middle')
    + text(68, 26, 'LPF (0 dB)', 'lbb') + text(168, 26, 'HPF', 'lbs')
    + text(174, 62, '−20 dB/dec', 'lbr')
    + text(x0 + 5, 16, '|H| dB', 'tx') + text(230, y0 + 11, 'log ω', 'tx', 'end')
  return fig(svg(250, 120, body, 'First-order active low-pass and high-pass Bode plots'), r`At $\omega=\omega_c$, gain drops $-3\text{ dB}$ ($|H|=1/\sqrt{2}$); first-order rolloff is $\mp 20\text{ dB/decade}$`)
})()

// 4. Schmitt trigger inverting hysteresis loop
export const figSchmitt = (() => {
  const cx = 125, cy = 62
  const body = line(18, cy, 232, cy, 'ax') + line(cx, 12, cx, 112, 'ax')
    + line(32, 26, cx + 38, 26, 'ln2') + arrow(cx + 38, 26, cx + 38, 98, 'arr2')
    + line(cx + 38, 98, 218, 98, 'ln2')
    + line(cx - 38, 26, cx - 38, 98, 'arr')
    + arrow(cx - 38, 98, cx - 38, 26, 'arr')
    + text(cx - 43, cy + 12, 'V_LTP', 'lbs', 'end') + text(cx + 38, cy - 7, 'V_UTP', 'lbr', 'middle')
    + text(28, 22, '+V_sat', 'lbb') + text(220, 92, '−V_sat', 'lbb', 'end')
    + text(230, cy + 11, 'V_in', 'tx', 'end') + text(cx + 6, 18, 'V_out', 'tx')
  return fig(svg(250, 120, body, 'Inverting Schmitt trigger hysteresis transfer loop'), r`Positive feedback width $\Delta V_H = V_{\text{UTP}}-V_{\text{LTP}}=\frac{2R_1}{R_1+R_2}V_{\text{sat}}$ rejects noise`)
})()

// 5. 555 Timer astable multivibrator waveforms
export const fig555Astable = (() => {
  const x0 = 36, yC = 54, yO = 104
  const vc = `M${x0} ${54}Q${x0 + 26} ${32} ${x0 + 52} ${26}L${x0 + 80} ${54}Q${x0 + 106} ${32} ${x0 + 132} ${26}L${x0 + 160} ${54}`
  const vo = `M${x0} ${104}L${x0} ${74}L${x0 + 52} ${74}L${x0 + 52} ${104}L${x0 + 80} ${104}L${x0 + 80} ${74}L${x0 + 132} ${74}L${x0 + 132} ${104}`
  const body = line(x0, 26, 218, 26, 'dash') + line(x0, 54, 218, 54, 'dash')
    + path(vc, 'ln2') + path(vo, 'ln')
    + dim(x0, 68, x0 + 52, 68, 't_H', -1) + dim(x0 + 52, 110, x0 + 80, 110, 't_L', 1)
    + text(x0 - 3, 28, '2V/3', 'lbr', 'end') + text(x0 - 3, 56, 'V/3', 'lbr', 'end')
    + text(226, 38, 'V_C(t)', 'lbb', 'end') + text(226, 90, 'V_out', 'lbs', 'end')
  return fig(svg(250, 122, body, '555 astable multivibrator capacitor and output square waveforms'), r`$t_H=0.693(R_A+R_B)C$, $t_L=0.693R_B C$, $f=1.44/[(R_A+2R_B)C]$ (duty $>50\%$ without bypass diode)`)
})()

// 6. Master-Slave / Edge-triggered JK & Karnaugh 4-variable map layout
export const figKMap = (() => {
  const x0 = 56, y0 = 24, cw = 36, ch = 20
  let s = ''
  for (let i = 0; i <= 4; i++) { s += line(x0 + i * cw, y0, x0 + i * cw, y0 + 4 * ch, 'thin') + line(x0, y0 + i * ch, x0 + 4 * cw, y0 + i * ch, 'thin') }
  const gray = ['00', '01', '11', '10']
  gray.forEach((g, i) => {
    s += text(x0 + (i + 0.5) * cw, y0 - 5, g, 'lbb', 'middle')
    s += text(x0 - 6, y0 + (i + 0.5) * ch + 3, g, 'lbb', 'end')
  })
  const mins = [[0,1,3,2],[4,5,7,6],[12,13,15,14],[8,9,11,10]]
  for (let r0 = 0; r0 < 4; r0++) for (let c0 = 0; c0 < 4; c0++) s += text(x0 + (c0 + 0.5) * cw, y0 + (r0 + 0.5) * ch + 3, 'm' + mins[r0][c0], 'lbs', 'middle')
  s += rect(x0 + cw, y0 + ch, cw * 2, ch * 2, 'ln2')
    + text(x0 - 18, y0 - 8, 'AB\\CD', 'lbr')
    + text(x0 + 4 * cw + 6, y0 + 40, 'BD quad', 'lbr')
  return fig(svg(250, 114, s, 'Four-variable Gray-coded Karnaugh map minterm numbering'), r`Adjacent cells differ by $1$ bit (Gray code $00,01,11,10$); edges wrap toroidally`)
})()
