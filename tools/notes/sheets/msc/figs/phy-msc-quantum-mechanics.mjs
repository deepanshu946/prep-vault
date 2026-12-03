import { arrow, circle, dim, dot, fig, fx, line, param, path, rect, svg, text } from '../../../figlib.mjs'

const r = String.raw
const PI = Math.PI

// 1. Finite square well graphical solution: sqrt(z0^2 - z^2) vs z*tan(z) and -z*cot(z)
export const figFiniteWell = (() => {
  const x0 = 24, x1 = 232, y0 = 122, y1 = 18, zMax = 2.2 * PI, z0 = 2.0 * PI
  const X = (z) => x0 + (z / zMax) * (x1 - x0)
  const Y = (v) => y0 - (v / 7.2) * (y0 - y1)
  const axes = line(x0, y0, x1, y0, 'ax') + line(x0, y0, x0, y1 - 4, 'ax')
  const qcirc = path(fx((x) => { const z = ((x - x0) / (x1 - x0)) * zMax; return z <= z0 ? Y(Math.sqrt(Math.max(0, z0 * z0 - z * z))) : y0 }, x0, X(z0), 120), 'wall')
  const branch = (fn, a, b, cls) => path(fx((x) => { const z = ((x - x0) / (x1 - x0)) * zMax; return Y(Math.min(7.0, fn(z))) }, X(a), X(b), 60), cls)
  const even1 = branch((z) => z * Math.tan(z), 0.01, 1.38, 'ln')
  const even2 = branch((z) => z * Math.tan(z), PI + 0.01, PI + 1.38, 'ln')
  const odd1 = branch((z) => -z / Math.tan(z), 1.62, 2.95, 'ln2')
  const odd2 = branch((z) => -z / Math.tan(z), 1.5 * PI + 0.06, 2 * PI - 0.14, 'ln2')
  const asy = [0.5 * PI, PI, 1.5 * PI, 2 * PI].map((z) => line(X(z), y0, X(z), y1 + 2, 'dash')).join('')
  const ticks = [['π/2', 0.5 * PI], ['π', PI], ['3π/2', 1.5 * PI], ['2π', 2 * PI]].map(([l, z]) => text(X(z), y0 + 11, l, 'lbs', 'middle')).join('')
  const dots = dot(X(1.345), Y(5.88), 2.5, 'pt') + dot(X(2.678), Y(1.36), 2.5, 'pt2') + dot(X(4.11), Y(5.88), 2.5, 'pt')
  const body = axes + asy + qcirc + even1 + even2 + odd1 + odd2 + dots + ticks
    + text(x0 - 4, Y(z0) + 3, 'z₀', 'lbb', 'end') + text(X(z0), y0 + 21, 'z', 'tx', 'middle')
    + text(X(0.75), 13, 'even: z tan z', 'lbb', 'middle') + text(X(3.95), 13, 'odd: −z cot z', 'lbr', 'middle')
  return fig(svg(250, 146, body, 'Finite square well graphical eigenvalue intersections'), r`Even states intersect near $0,\pi,2\pi\dots$; odd states require $z_0>\pi/2$`)
})()

// 2. Barrier tunnelling (E < V0)
export const figTunnel = (() => {
  const x0 = 12, x1 = 238, a = 92, b = 154, yb = 86, top = 28, yE = 60
  const well = path(`M${x0} ${yb}L${a} ${yb}L${a} ${top}L${b} ${top}L${b} ${yb}L${x1} ${yb}`, 'wall')
  const eLine = line(x0, yE, x1, yE, 'dash') + text(x1 - 2, yE + 12, 'E < V₀', 'lbs', 'end')
  const left = path(fx((x) => yE - 17 * Math.sin(0.22 * (x - x0)), x0, a, 70), 'ln')
  const mid = path(fx((x) => yE - 15 * Math.exp(-0.032 * (x - a)), a, b, 40), 'ln2')
  const right = path(fx((x) => yE - 4.2 * Math.sin(0.22 * (x - b) + 0.5), b, x1, 60), 'ln')
  const body = rect(a, top, b - a, yb - top, 'fl') + well + eLine + left + mid + right
    + text((a + b) / 2, top - 6, 'barrier V₀', 'lbb', 'middle')
    + dim(a, yb + 12, b, yb + 12) + text((a + b) / 2, yb + 24, 'width L', 'lbs', 'middle')
    + text(50, 26, 'incident + reflected', 'lbs', 'middle')
    + text((a + b) / 2, top + 14, 'e^(−κx)', 'lbr', 'middle')
    + text(196, 44, 'T·ψ_trans', 'lbb', 'middle')
  return fig(svg(250, 114, body, 'Quantum tunnelling through a rectangular barrier'), r`Decay inside barrier $\kappa=\sqrt{2m(V_0-E)}/\hbar$; $k$ is unchanged outside`)
})()

// 3. Double Dirac delta potential: even vs odd bound states
export const figDoubleDelta = (() => {
  const cx = 125, a = 42, yb = 78, top = 28
  const axes = line(14, yb, 236, yb, 'ax') + line(cx - a, yb, cx - a, top, 'arr') + line(cx + a, yb, cx + a, top, 'arr')
  const even = path(fx((x) => {
    const dx1 = Math.abs(x - (cx - a)), dx2 = Math.abs(x - (cx + a))
    return yb - 36 * (Math.exp(-0.028 * dx1) + Math.exp(-0.028 * dx2)) / 1.32
  }, 16, 234, 140), 'ln')
  const odd = path(fx((x) => {
    const dx1 = Math.abs(x - (cx - a)), dx2 = Math.abs(x - (cx + a))
    return 124 - 22 * (Math.exp(-0.032 * dx1) - Math.exp(-0.032 * dx2))
  }, 16, 234, 140), 'ln2')
  const body = line(14, 124, 236, 124, 'thin') + axes + even + odd
    + text(cx - a, yb + 11, '−a', 'lbs', 'middle') + text(cx + a, yb + 11, '+a', 'lbs', 'middle') + text(cx, yb + 11, '0', 'lbs', 'middle')
    + text(cx, 16, 'even ψ₊ (always bound)', 'lbb', 'middle')
    + text(18, 102, 'odd ψ₋ (bound if 2mαa/ħ² > 1)', 'lbr')
  return fig(svg(250, 154, body, 'Double Dirac delta potential even and odd bound states'), r`Cusps at $x=\pm a$ give $\Delta\psi'=-(2m\alpha/\hbar^2)\psi$; odd state has a node at $x=0$`)
})()

// 4. Harmonic oscillator potential, levels and n=0,1,2 wavefunctions
export const figSho = (() => {
  const cx = 110, y0 = 138, kx = 0.0115
  const par = path(fx((x) => y0 - kx * (x - cx) ** 2, 16, 204, 90), 'wall')
  const levels = [0, 1, 2].map((n) => {
    const yl = y0 - (n + 0.5) * 34
    const xTurn = Math.sqrt(((n + 0.5) * 34) / kx)
    const wf = path(fx((x) => {
      const u = (x - cx) / 20
      const h = n === 0 ? 1 : n === 1 ? 1.4 * u : (2 * u * u - 1) * 0.72
      return yl - 12 * h * Math.exp(-0.5 * u * u)
    }, cx - 80, cx + 80, 100), n % 2 ? 'ln2' : 'ln')
    return line(cx - xTurn, yl, cx + xTurn, yl, 'dash') + wf + text(246, yl + 3, `E${n}=${n * 2 + 1}/2 ħω`, 'lbs', 'end')
  }).join('')
  const body = line(12, y0, 212, y0, 'ax') + line(cx, y0 + 4, cx, 10, 'dash') + par + levels + text(cx - 8, 16, 'V=½mω²x²', 'lbs', 'end')
  return fig(svg(250, 148, body, 'Quantum harmonic oscillator levels and wavefunctions'), r`Even $n$: symmetric, $n$ nodes; odd $n$: antisymmetric; tunnels into $V>E$`)
})()

// 5. Angular momentum vector quantization cone (j=2)
export const figAngCone = (() => {
  const cx = 108, cy = 88, R = 64
  const body = arrow(cx, cy + 54, cx, 10, 'arr2') + text(cx + 6, 16, 'z (J_z = mħ)', 'lbb')
    + [-2, -1, 0, 1, 2].map((m) => {
      const th = Math.acos(m / Math.sqrt(6)), x = cx + R * Math.sin(th), y = cy - R * Math.cos(th)
      return line(cx, cy, x, y, m === 2 ? 'arr' : 'ln') + dot(x, y, 2.3, m === 2 ? 'pt2' : 'pt') + line(x, y, cx, y, 'dash')
        + text(x + 6, y + 3, `m=${m > 0 ? `+${m}` : m}`, 'lbs')
    }).join('')
    + path(`M${cx - 37} ${cy - 52}A37 9 0 1 0 ${cx + 37} ${cy - 52}A37 9 0 1 0 ${cx - 37} ${cy - 52}`, 'thin')
    + text(10, 56, '|J|=ħ√(j(j+1))', 'lbb')
  return fig(svg(250, 162, body, 'Angular momentum quantization cone for j=2'), r`Because $\sqrt{j(j+1)}>j$, $\mathbf{J}$ never aligns strictly along $z$`)
})()

// 6. Hydrogen radial probability densities P_nl(r) = r^2 |R_nl|^2
export const figHydrogenRadial = (() => {
  const x0 = 24, x1 = 236, y0 = 114, y1 = 16, rMax = 12
  const X = (rVal) => x0 + (rVal / rMax) * (x1 - x0)
  const Y = (p) => y0 - (p / 0.56) * (y0 - y1)
  const p1s = (rVal) => 4 * rVal * rVal * Math.exp(-2 * rVal)
  const p2s = (rVal) => (1 / 8) * rVal * rVal * (2 - rVal) ** 2 * Math.exp(-rVal)
  const p2p = (rVal) => (1 / 24) * rVal ** 4 * Math.exp(-rVal)
  const body = line(x0, y0, x1, y0, 'ax') + line(x0, y0, x0, y1 - 4, 'ax')
    + path(fx((x) => Y(p1s(((x - x0) / (x1 - x0)) * rMax)), x0, x1, 120), 'ln')
    + path(fx((x) => Y(p2s(((x - x0) / (x1 - x0)) * rMax)), x0, x1, 120), 'ln2')
    + path(fx((x) => Y(p2p(((x - x0) / (x1 - x0)) * rMax)), x0, x1, 120), 'dash')
    + [1, 2, 4, 6, 8, 10].map((v) => line(X(v), y0, X(v), y0 + 3, 'ax') + text(X(v), y0 + 12, `${v}`, 'lbs', 'middle')).join('')
    + text(x1, y0 + 21, 'r / a₀', 'tx', 'end') + text(X(1.35), 24, '1s (peak a₀)', 'lbb')
    + text(X(6.4), 52, '2s (node 2a₀)', 'lbr') + text(X(4.8), 72, '2p (peak 4a₀)', 'lbs', 'start')
  return fig(svg(250, 140, body, 'Hydrogen radial probability densities 1s, 2s and 2p'), r`Radial nodes $=n-l-1$: $1s$ has $0$, $2s$ has $1$ (at $2a_0$), $2p$ has $0$`)
})()

// 7. WKB potential well with turning points (V(x) < E inside, V(x) > E outside)
export const figWkb = (() => {
  const cx = 125, y0 = 104, yE = 56
  // In SVG screen coords, smaller y = higher energy V(x)
  const V = (x) => 96 - 0.0088 * (x - cx) ** 2 + 3.5 * Math.sin((x - cx) * 0.04)
  const x1 = 58, x2 = 192
  const body = path(fx(V, 26, 224, 90), 'wall') + line(18, yE, 232, yE, 'dash')
    + line(x1, yE, x1, y0, 'thin') + line(x2, yE, x2, y0, 'thin')
    + dot(x1, yE, 2.8, 'pt2') + dot(x2, yE, 2.8, 'pt2')
    + text(x1, y0 + 11, 'x₁', 'lbb', 'middle') + text(x2, y0 + 11, 'x₂', 'lbb', 'middle')
    + text(cx, 66, 'E > V(x): oscillates', 'lbb', 'middle')
    + text(cx, 78, '∫ p dx = (n + γ)πħ', 'lbb', 'middle')
    + text(14, 46, 'e^(−∫|p|dx/ħ)', 'lbs', 'start') + text(234, 46, 'decay', 'lbs', 'end')
    + text(232, yE - 5, 'E', 'lbr', 'end') + text(34, 20, 'V(x)', 'lbs')
  return fig(svg(250, 122, body, 'WKB turning points and classically allowed potential well'), r`Smooth turning points give $\gamma=\frac12$; rigid wall adds $\frac14$ per wall`)
})()

// 8. Elastic scattering wavevector transfer q = kf - ki
export const figScatter = (() => {
  const ox = 106, oy = 88, k = 68, th = 0.72
  const kx = ox + k * Math.cos(th), ky = oy - k * Math.sin(th)
  const body = arrow(20, oy, ox - 4, oy, 'arr2') + text(44, oy - 7, 'kᵢ', 'lbb')
    + arrow(ox, oy, ox + k, oy, 'thin') + arrow(ox, oy, kx, ky, 'arr2') + arrow(ox + k, oy, kx, ky, 'arr')
    + path(`M${ox + 26} ${oy}A26 26 0 0 0 ${(ox + 26 * Math.cos(th)).toFixed(1)} ${(oy - 26 * Math.sin(th)).toFixed(1)}`, 'ln2')
    + dot(ox, oy, 3, 'pt') + text(ox + 30, oy - 8, 'θ', 'tx')
    + text((ox + k + kx) / 2 + 8, (oy + ky) / 2, 'q = k_f − kᵢ', 'lbr')
    + text(ox + k * 0.45, ky - 11, 'k_f (|k_f|=|kᵢ|=k)', 'lbb', 'middle')
    + text(ox, oy + 16, 'target V(r)', 'lbs', 'middle')
  return fig(svg(250, 114, body, 'Elastic scattering momentum transfer triangle'), r`Elastic scattering: $|\mathbf{k}_f|=|\mathbf{k}_i|=k$, so $q=2k\sin(\theta/2)$`)
})()
