// JEE Main Physics, Units & Measurements: cover + 3 content pages. Build and check: node tools/notes/build_sheet.mjs phy/units-measurements
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'The language of every physics problem: units, dimensions, significant figures and errors. What each idea means, the tables to remember, how it is used and how questions are framed around it.',
  refs: ['NCERT XI · Units and Measurements'],
  scope: 'SI units · dimensions and dimensional analysis · significant figures · errors in measurement · least count.',
}

const d = (s) => `$[${s}]$` // dimension in square brackets: d('ML^2T^{-2}')
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'SI units and conversion')}
  ${C('<p>A measurement is a number times a unit. The SI system has <b>seven base quantities</b>; every other unit (newton, joule, volt …) is a combination of them. The radian and steradian are supplementary units. Conversion questions give a value in CGS or atomic units and ask for SI: the dimension powers are the exponents.</p>')}
  ${grid(2,
    T('Base quantities', ['Quantity', 'SI unit', 'Symbol'], [['Length', 'metre', 'm'], ['Mass', 'kilogram', 'kg'], ['Time', 'second', 's'], ['Electric current', 'ampere', 'A'], ['Temperature', 'kelvin', 'K'], ['Amount of substance', 'mole', 'mol'], ['Luminous intensity', 'candela', 'cd']]),
    T('Handy conversions', ['Unit', 'In SI'], [['1 Å', '$10^{-10}$ m'], ['1 light year', '$9.46\\times10^{15}$ m'], ['1 astronomical unit', '$1.5\\times10^{11}$ m'], ['1 atomic mass unit', '$1.66\\times10^{-27}$ kg'], ['1 eV', '$1.6\\times10^{-19}$ J'], ['1 dyne · 1 erg', '$10^{-5}$ N · $10^{-7}$ J'], ['1 atm', '$1.013\\times10^{5}$ Pa']]))}
  ${grid(2,
    F('Prefixes', '<span class="sm">tera T $10^{12}$ · giga G $10^{9}$ · mega M $10^{6}$ · kilo k $10^{3}$<br>centi c $10^{-2}$ · milli m $10^{-3}$ · micro μ $10^{-6}$<br>nano n $10^{-9}$ · pico p $10^{-12}$ · femto f $10^{-15}$</span>'),
    F('Unit conversion', '$n_2=n_1\\left[\\dfrac{M_1}{M_2}\\right]^{a}\\left[\\dfrac{L_1}{L_2}\\right]^{b}\\left[\\dfrac{T_1}{T_2}\\right]^{c}$', 'for a quantity of dimensions $[M^aL^bT^c]$; $n$ is its numerical value in each system'))}

  ${h3(2, 'Dimensions of common quantities')}
  ${C('<p>The <b>dimension</b> of a quantity shows how it is built from mass $[M]$, length $[L]$, time $[T]$, current $[A]$, temperature $[K]$ and amount $[\\mathrm{mol}]$. Powers add when quantities multiply and subtract when they divide.</p>')}
  ${grid(2,
    T('Mechanics', ['Quantity', 'Dimensions'], [['Velocity, acceleration', d('LT^{-1}') + ', ' + d('LT^{-2}')], ['Momentum, impulse', d('MLT^{-1}')], ['Force, weight', d('MLT^{-2}')], ['Work, energy, torque', d('ML^2T^{-2}')], ['Power', d('ML^2T^{-3}')], ['Pressure, stress, modulus', d('ML^{-1}T^{-2}')], ['Angular momentum, $h$', d('ML^2T^{-1}')], ['Surface tension, spring const.', d('MT^{-2}')], ['Viscosity $\\eta$', d('ML^{-1}T^{-1}')], ['Gravitational constant $G$', d('M^{-1}L^3T^{-2}')]]),
    T('Electricity, magnetism, heat', ['Quantity', 'Dimensions'], [['Potential difference', d('ML^2T^{-3}A^{-1}')], ['Resistance', d('ML^2T^{-3}A^{-2}')], ['Capacitance', d('M^{-1}L^{-2}T^4A^2')], ['Inductance', d('ML^2T^{-2}A^{-2}')], ['Magnetic field $B$', d('MT^{-2}A^{-1}')], ['Permittivity $\\varepsilon_0$', d('M^{-1}L^{-3}T^4A^2')], ['Permeability $\\mu_0$', d('MLT^{-2}A^{-2}')], ['Specific heat', d('L^2T^{-2}K^{-1}')], ['Latent heat', d('L^2T^{-2}')]]))}
  ${box('key', 'Key idea', '<p>Do not memorise the table: rebuild each entry from its defining formula. Force $=ma$ gives $[MLT^{-2}]$; work $=F\\,d$, pressure $=F/A$ and power $=W/t$ follow in one step each.</p>')}`,

  // ---------- page 3 ----------
  `${h3(3, 'Dimensional analysis')}
  ${C('<p>Only quantities of the <b>same dimensions</b> can be added, subtracted or equated: the <b>principle of homogeneity</b>. Every correct physical equation obeys it, which makes dimensions a quick check and, in simple cases, a way to find the form of a relation.</p>')}
  ${grid(3,
    F('Uses', 'check an equation<br>derive a relation<br>convert units', 'checking is the most common use'),
    F('Limitations', 'no numerical constants<br>no sin, exp, log forms<br>cannot add terms', 'also cannot tell a vector from a scalar'),
    F('Dimensionless', 'angle, strain, relative density, refractive index, friction coefficient, Poisson ratio', 'the argument of sin, exp and log must be dimensionless'))}
  ${grid(2,
    F('Deriving a relation', '$T=k\\,\\ell^{a}m^{b}g^{c}$<br>$[T]=[L]^{a}[M]^{b}[LT^{-2}]^{c}$', 'match the powers of $M$, $L$, $T$: $b=0$, $c=-\\tfrac12$, $a=\\tfrac12$, so $T=k\\sqrt{\\ell/g}$. The constant $k$ (here $2\\pi$) needs experiment'),
    T('Different quantities, same dimensions', ['Dimensions', 'Quantities'], [[d('ML^2T^{-2}'), 'work, energy, torque, heat'], [d('ML^{-1}T^{-2}'), 'pressure, stress, modulus, energy density'], [d('T^{-1}'), 'frequency, angular velocity, $1/RC$'], [d('T'), '$RC$, $L/R$, $\\sqrt{LC}$, $\\sqrt{\\ell/g}$'], [d('LT^{-1}'), 'speed, $E/B$, $1/\\sqrt{\\mu_0\\varepsilon_0}$']]))}
  ${box('key', 'How it is used', '<p>Questions give an equation with unknown constants (for example $X=5YZ^2$ with $X$ and $Z$ named) and ask the dimensions of one constant: write each dimension, then solve for the unknown. Or a different set of base units is chosen (say $h$, $c$, $G$) and a quantity is re-expressed in them.</p>')}

  ${h3(4, 'Significant figures')}
  ${C('<p>Significant figures are the digits that carry information: the certain digits plus the first uncertain one. A result can never be more precise than the measurements it came from.</p>')}
  ${grid(2,
    T('Counting rules', ['Case', 'Example', 'Sig. figs'], [['Non-zero digits', '4.27', '3'], ['Zeros between digits', '1.005', '4'], ['Leading zeros', '0.0025', '2'], ['Trailing zeros after the decimal', '2.500', '4'], ['Trailing zeros, no decimal', '$1.20\\times10^{3}$', '3 (use standard form)'], ['Exact counts, defined factors', '7 tiles, 100 cm in 1 m', 'unlimited']]),
    `<div class="col">
      ${F('Operations', '$\\times$ and $\\div$: keep the fewest sig. figs<br>$+$ and $-$: keep the fewest decimal places', 'round only at the end')}
      ${F('Rounding', 'drop digit $<5$: leave<br>drop digit $>5$ (or $5$ then non-zero): round up<br>exactly $5$: make the kept digit even', 'for example $2.35\\to2.4$, $2.45\\to2.4$')}
    </div>`)}
  ${box('trap', 'Trap', '<p>Exact numbers do not limit the answer: the area of 7 identical tiles is $7\\times$ the area of one, kept to the sig. figs of the area. A trailing zero counts only if it follows a decimal point.</p>')}`,

  // ---------- page 4 ----------
  `${h3(5, 'Errors in measurement')}
  ${C('<p>Every measurement is uncertain. The error is the amount by which a reading can differ from the true value. JEE Main combines errors as the <b>maximum possible error</b>, which means the individual errors add (never subtract, never in quadrature).</p>')}
  ${grid(3,
    F('Mean absolute error', '$\\overline{\\Delta a}=\\dfrac{1}{n}\\sum|a_i-\\bar a|$', '$\\bar a$ is the mean of the $n$ readings'),
    F('Relative and percentage error', '$\\delta=\\dfrac{\\overline{\\Delta a}}{\\bar a},\\quad \\%=\\delta\\times100$', 'a result is written $\\bar a\\pm\\overline{\\Delta a}$'),
    F('Sum and difference', '$Z=A\\pm B$<br>$\\Delta Z=\\Delta A+\\Delta B$', 'absolute errors add even for a difference'))}
  ${grid(2,
    F('Product, quotient and powers', '$Z=\\dfrac{A^{p}B^{q}}{C^{r}}\\ \\Rightarrow\\ \\dfrac{\\Delta Z}{Z}=p\\dfrac{\\Delta A}{A}+q\\dfrac{\\Delta B}{B}+r\\dfrac{\\Delta C}{C}$', 'powers multiply the fractional error: a cube of side $a$ gives $\\dfrac{\\Delta V}{V}=3\\dfrac{\\Delta a}{a}$'),
    F('Least count', 'vernier: $\\dfrac{1\\ \\mathrm{MSD}}{N}$ (1 MSD $-$ 1 VSD)<br>screw gauge: $\\dfrac{\\text{pitch}}{\\text{circular divisions}}$', 'the smallest reading an instrument gives, and the error of a single reading'))}
  ${box('pyq', 'How it is used and asked', '<p>Typical question: a derived quantity such as $g=4\\pi^2\\ell/T^2$ or density $m/a^3$ is built from measured values with their errors, and the percentage error is asked. List the powers, then add the weighted fractional errors. Other questions ask the least count or round a result to the right number of significant figures.</p>')}

  ${h3(6, 'Worked examples')}
  ${grid(2,
    ex('Dimensions of a constant', '<p>$P=\\dfrac{a-t^{2}}{b\\,x}$, with $P$ pressure, $x$ distance, $t$ time. Find the dimensions of $a/b$.</p>', '$[a]=[T^2]$; $[b]=\\dfrac{[T^2]}{[P][L]}=[M^{-1}T^{4}]$; so $\\left[\\dfrac ab\\right]=[MT^{-2}]$'),
    ex('Units to CGS', '<p>$G=6.67\\times10^{-11}\\ \\mathrm{m^3\\,kg^{-1}\\,s^{-2}}$. Express it in cm, g, s.</p>', '$G=6.67\\times10^{-11}\\times10^{6}\\times10^{-3}=6.67\\times10^{-8}$ (cm³ g⁻¹ s⁻²)'),
    ex('Error in density', '<p>A cube: side $10.0\\pm0.1$ cm, mass $100\\pm1$ g. Percentage error in density?</p>', '$\\dfrac{\\Delta\\rho}{\\rho}=\\dfrac{1}{100}+3\\cdot\\dfrac{0.1}{10}=1\\%+3\\%=4\\%$'),
    ex('Error in free-fall acceleration', '<p>$g=4\\pi^2\\ell/T^2$ with $\\ell$ known to $1\\%$ and $T$ to $2\\%$. Percentage error in $g$?</p>', '$\\dfrac{\\Delta g}{g}=1\\%+2\\times2\\%=5\\%$'))}

  ${h3(7, 'Last-minute checklist')}
  <ul class="check">
    <li>Write every dimension out before you compare; an equation is checked term by term.</li>
    <li>$\\sin$, $\\cos$, $\\log$ and powers of $e$ need a dimensionless argument.</li>
    <li>Errors add for $A+B$ and for $A-B$; for $A^pB^q$ the fractional errors are weighted by the powers.</li>
    <li>Multiplication keeps the fewest sig. figs; addition keeps the fewest decimal places.</li>
    <li>For a cube, volume error is three times the edge error, in per cent.</li>
  </ul>
  {{CTA}}`,
]
