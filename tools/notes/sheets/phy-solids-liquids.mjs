// JEE Main Physics, Properties of Solids & Liquids: cover + 4 content pages. Build and check: node tools/notes/build_sheet.mjs phy/solids-liquids
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Elasticity, fluids at rest and in motion, surface tension and heat. Each idea is explained in plain words, then the formulas, then how it is used and asked.',
  refs: ['NCERT XI · Mechanical Properties of Solids; Mechanical Properties of Fluids; Thermal Properties of Matter'],
  scope: 'elasticity · fluid pressure, buoyancy · flow, Bernoulli, viscosity · surface tension, capillarity · thermal expansion, calorimetry · conduction, convection, radiation.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figSS = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Stress-strain curve of a ductile metal">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M30 125L75 62C95 38 120 28 140 28C165 28 180 40 200 58" class="ln" fill="none"/>
    <circle cx="75" cy="62" r="3" fill="currentColor"/><circle cx="140" cy="28" r="3" fill="currentColor"/><circle cx="200" cy="58" r="3" fill="currentColor"/>
    <text x="8" y="58" class="tx">elastic limit</text><text x="96" y="22" class="tx">ultimate strength</text><text x="170" y="76" class="tx">fracture</text>
    <text x="198" y="140" class="tx">strain</text><text x="36" y="14" class="tx">stress</text>
  </svg>
  <div class="cap">Straight line: Hooke's law, slope $=Y$. Beyond the elastic limit the deformation is permanent.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Elasticity')}
  ${C('<p>A deformed solid pushes back. <b>Stress</b> is the restoring force per unit area, <b>strain</b> the fractional deformation. For small strains stress is proportional to strain (Hooke\'s law), and the ratio is a <b>modulus</b> of the material.</p>')}
  ${grid(3,
    F('Stress and strain', '$\\sigma=\\dfrac{F}{A}$, $\\ \\varepsilon=\\dfrac{\\Delta L}{L}$', 'stress in Pa; strain has no unit'),
    F('Young\'s modulus', '$Y=\\dfrac{FL}{A\\,\\Delta L}$', 'for a wire the spring constant is $k=\\dfrac{YA}{L}$'),
    F('Bulk and shear modulus', '$B=-\\dfrac{\\Delta P}{\\Delta V/V}$<br>$\\eta=\\dfrac{F/A}{\\theta}$', 'compressibility $=1/B$; $\\theta$ is the shear angle'))}
  <div class="two">
    ${figSS}
    <div class="col">
      ${F('Energy stored', '$u=\\tfrac12\\sigma\\varepsilon=\\dfrac{\\sigma^2}{2Y}$<br>$U=\\tfrac12F\\,\\Delta L$', 'per unit volume; the area under the stress–strain line')}
      ${F('Wire under its own weight', '$\\Delta L=\\dfrac{MgL}{2AY}$', 'half of the value for a load $Mg$ at the end')}
    </div>
  </div>
  ${grid(3,
    F('Poisson\'s ratio', '$\\sigma_p=-\\dfrac{\\Delta d/d}{\\Delta L/L}$', 'ranges between $-1$ and $0.5$'),
    F('Thermal stress', '$\\sigma=Y\\alpha\\,\\Delta T$', 'a rod clamped at both ends and heated or cooled'),
    F('Moduli together', '$Y=3B(1-2\\sigma_p)=2\\eta(1+\\sigma_p)$', 'links the three moduli'))}
  ${box('pyq', 'How it is used and asked', '<p>Extension of wires of different length, radius or material under the same load (use $\\Delta L\\propto L/(Ar^2)$ ratios), energy stored in a stretched wire, and the force on a clamped rod when it is heated.</p>')}

  ${h3(2, 'Fluids at rest')}
  ${C('<p>A fluid at rest pushes equally in all directions at a point, and the pressure grows with depth because of the weight above. A body in a fluid feels an upward <b>buoyant force</b> equal to the weight of the fluid it displaces (Archimedes).</p>')}
  ${grid(3,
    F('Pressure at a depth', '$P=P_0+\\rho gh$', 'gauge pressure is $\\rho gh$; $1\\ \\mathrm{atm}=1.013\\times10^5\\ \\mathrm{Pa}$'),
    F('Pascal\'s law', '$\\dfrac{F_1}{A_1}=\\dfrac{F_2}{A_2}$', 'pressure applied to a confined fluid is transmitted undiminished; hydraulic lift'),
    F('Buoyancy', '$F_B=\\rho_{liq}V_{sub}\\,g$', 'floating: weight $=F_B$'))}
`,

  // ---------- page 3 ----------
  `${grid(3,
    F('Floating fraction', '$\\dfrac{V_{sub}}{V}=\\dfrac{\\rho_{body}}{\\rho_{liq}}$', 'a body floats if $\\rho_{body}<\\rho_{liq}$'),
    F('Apparent weight in a liquid', '$W\'=W\\left(1-\\dfrac{\\rho_{liq}}{\\rho_{body}}\\right)$', 'fully submerged'),
    F('Two liquids in a U-tube', '$h_1\\rho_1=h_2\\rho_2$', 'heights measured from the common level of the interface'))}
  ${grid(2,
    F('Accelerated container', 'free surface tilts: $\\tan\\theta=\\dfrac{a}{g}$<br>in a lift: $P=P_0+\\rho(g\\pm a)h$', 'effective gravity $g\\pm a$ inside the lift'),
    F('Force on a dam wall', '$F=\\tfrac12\\rho g\\,h^2\\,w$', 'water depth $h$, width $w$; pressure averages $\\rho gh/2$'))}
  ${box('trap', 'Trap', '<p>Floating ice melts without changing the water level. Pressure depends on depth only, not on the vessel\'s shape.</p>')}

  ${h3(3, 'Fluids in motion')}
  ${C('<p>In steady flow of an ideal fluid, what enters a pipe leaves it, so the fluid speeds up where the pipe narrows. <b>Bernoulli\'s principle</b> is energy conservation along a streamline: high speed, low pressure.</p>')}
  ${grid(3,
    F('Equation of continuity', '$A_1v_1=A_2v_2$', 'volume flow rate $Q=Av$ is constant'),
    F('Bernoulli\'s equation', '$P+\\tfrac12\\rho v^2+\\rho gh=\\text{constant}$', 'steady, incompressible, non-viscous flow along a streamline'),
    F('Torricelli\'s law', '$v=\\sqrt{2gh}$', 'speed of efflux at depth $h$ below the free surface'))}
  ${grid(3,
    F('Range of a jet', '$R=2\\sqrt{h(H-h)}$', 'hole at depth $h$ in a tank of water depth $H$; maximum $R=H$ at $h=H/2$'),
    F('Venturi meter', '$v_1=A_2\\sqrt{\\dfrac{2\\,\\Delta P}{\\rho(A_1^2-A_2^2)}}$', '$\\Delta P$ between the wide and the narrow section'),
    F('Poiseuille\'s formula', '$Q=\\dfrac{\\pi Pr^4}{8\\eta\\ell}$', 'flow through a narrow tube; strongly dependent on $r^4$'))}
  ${grid(3,
    F('Viscous force', '$F=\\eta A\\,\\dfrac{dv}{dx}$', '$\\eta$ in Pa s; it falls as a liquid is heated'),
    F('Stokes\' law', '$F=6\\pi\\eta rv$', 'drag on a small sphere moving slowly'),
    F('Terminal velocity', '$v_t=\\dfrac{2r^2(\\rho-\\sigma)g}{9\\eta}$', '$\\rho$ sphere, $\\sigma$ fluid; $v_t\\propto r^2$'))}
  ${box('key', 'How it is used and asked', '<p>Reynolds number $R_e=\\rho vD/\\eta$: below about 1000 the flow is laminar, above about 2000 turbulent. Asked as Bernoulli with a change of height or area (venturi, a jet from a tank) and terminal-speed ratios for spheres of different radii. Not valid for viscous or turbulent flow.</p>')}

  ${h3(4, 'Surface tension')}
  ${C('<p>A liquid surface acts like a stretched skin. <b>Surface tension</b> is force per unit length, or energy per unit area; it makes drops round and lifts liquid in narrow tubes.</p>')}
  ${grid(3,
    F('Surface tension and energy', '$T=\\dfrac{F}{\\ell}=\\dfrac{W}{\\Delta A}$', 'surface energy $=T\\,\\Delta A$; a soap film has <b>two</b> surfaces'),
    F('Excess pressure', 'drop: $\\Delta P=2T/R$<br>soap bubble: $4T/R$', 'an air bubble in a liquid also gives $2T/R$; pressure is higher inside'),
    F('Capillary rise', '$h=\\dfrac{2T\\cos\\theta}{\\rho gr}$', '$\\theta<90^\\circ$ rises (water), $>90^\\circ$ falls (mercury)'))}`,

  // ---------- page 4 ----------
  `${grid(3,
    F('Merging drops', 'new radius $R=n^{1/3}r$<br>energy released $=4\\pi r^2T\\,(n-n^{2/3})$', 'the surface area decreases, so energy is released'),
    F('Blowing a soap bubble', '$W=8\\pi R^2T$', 'two surfaces of area $4\\pi R^2$ each'),
    F('Pull on a wire frame', '$F=2T\\ell$', 'soap film on a frame of length $\\ell$, two surfaces'))}
  ${box('trap', 'Trap', '<p>A soap bubble has two surfaces ($4T/R$), a drop or an air bubble inside a liquid has one ($2T/R$). If a capillary is too short the liquid does not overflow: the meniscus radius adjusts so $h\\,r$ stays constant.</p>')}

  ${h3(5, 'Thermal expansion and calorimetry')}
  ${C('<p>Heating makes most materials expand. <b>Temperature</b> tells which way heat flows; the heat needed to change a body\'s temperature depends on its mass and specific heat, and a change of state absorbs or releases <b>latent heat</b> at constant temperature.</p>')}
  ${grid(3,
    F('Thermal expansion', '$\\Delta L=L\\alpha\\Delta T$<br>$\\beta=2\\alpha,\\ \\gamma=3\\alpha$', 'area and volume coefficients for isotropic solids'),
    F('Liquids in a container', '$\\gamma_{apparent}=\\gamma_{real}-\\gamma_{vessel}$', 'water is densest at $4^\\circ\\mathrm{C}$; $\\rho\'=\\rho(1-\\gamma\\Delta T)$'),
    F('Pendulum clock', 'fractional change in period $=\\tfrac12\\alpha\\Delta T$', 'heating makes the clock lose time'))}
  ${grid(3,
    F('Heat and latent heat', '$Q=mc\\,\\Delta T,\\quad Q=mL$', 'water $4186\\ \\mathrm{J\\,kg^{-1}K^{-1}}$; ice melts at $3.34\\times10^5$, steam $2.26\\times10^6\\ \\mathrm{J\\,kg^{-1}}$'),
    F('Mixing', 'heat lost $=$ heat gained<br>$T=\\dfrac{\\sum m_ic_iT_i}{\\sum m_ic_i}$', 'check whether the ice melts completely before applying'),
    F('Specific heat of ice and steam', '$c_{ice}\\approx2100$, $c_{steam}\\approx2000$', 'in $\\mathrm{J\\,kg^{-1}K^{-1}}$'))}

  ${h3(6, 'Heat transfer')}
  ${C('<p>Heat moves by <b>conduction</b> (through the material, with no bulk motion), <b>convection</b> (with the moving fluid) and <b>radiation</b> (electromagnetic waves, no medium needed).</p>')}
  ${grid(3,
    F('Conduction', '$\\dfrac{dQ}{dt}=\\dfrac{kA\\,\\Delta T}{\\ell}$', 'thermal resistance $R=\\dfrac{\\ell}{kA}$; slabs in series add resistances'),
    F('Slabs in series', '$k_{eq}=\\dfrac{\\ell_1+\\ell_2}{\\ell_1/k_1+\\ell_2/k_2}$', 'same area; in parallel $k_{eq}=\\dfrac{k_1A_1+k_2A_2}{A_1+A_2}$'),
    F('Stefan–Boltzmann law', '$P=e\\sigma AT^4$<br>net $=e\\sigma A(T^4-T_0^4)$', '$\\sigma=5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}K^{-4}}$; $T$ in kelvin'))}
  ${grid(2,
    F('Wien\'s displacement law', '$\\lambda_mT=b\\approx2.9\\times10^{-3}\\ \\mathrm{m\\,K}$', 'a hotter body radiates most strongly at a shorter wavelength'),
    F('Newton\'s law of cooling', '$\\dfrac{T_1-T_2}{t}=K\\left(\\dfrac{T_1+T_2}{2}-T_0\\right)$<br>$T-T_0=(T_i-T_0)e^{-Kt}$', 'for small temperature differences from the surroundings $T_0$'))}
  ${box('pyq', 'How it is asked', '<p>Final temperature of a mixture (with ice or steam), time to melt or heat, heat flow through composite slabs or rods, the change in radiated power when the temperature doubles ($\\times16$), and the cooling time between two temperatures.</p>')}`,

  // ---------- page 5 ----------
  `${h3(7, 'Worked examples')}
  ${grid(2,
    ex('Stretched wire', '<p>A steel wire, $L=2\\ \\mathrm{m}$, $A=1\\ \\mathrm{mm^2}$, $Y=2\\times10^{11}\\ \\mathrm{Pa}$, carries $100\\ \\mathrm{N}$. Extension?</p>', '$\\Delta L=\\dfrac{FL}{AY}=\\dfrac{100\\times2}{10^{-6}\\times2\\times10^{11}}=1\\ \\mathrm{mm}$'),
    ex('Jet from a tank', '<p>Water leaves a hole $5\\ \\mathrm{m}$ below the free surface of a wide tank ($g=10$). Speed?</p>', '$v=\\sqrt{2gh}=\\sqrt{2\\times10\\times5}=10\\ \\mathrm{m\\,s^{-1}}$'),
    ex('Capillary rise', '<p>Water ($T=0.07\\ \\mathrm{N\\,m^{-1}}$, $\\theta=0$) in a tube of radius $0.5\\ \\mathrm{mm}$ ($\\rho=1000$, $g=10$). Rise?</p>', '$h=\\dfrac{2\\times0.07}{1000\\times10\\times0.5\\times10^{-3}}=2.8\\ \\mathrm{cm}$'),
    ex('Merging drops', '<p>Eight drops of radius $1\\ \\mathrm{mm}$ merge ($T=0.07\\ \\mathrm{N\\,m^{-1}}$). New radius and energy released?</p>', '$R=2\\ \\mathrm{mm}$; $4\\pi r^2T(8-4)\\approx3.5\\times10^{-6}\\ \\mathrm{J}$'),
    ex('Terminal velocity', '<p>Steel ball, $r=1\\ \\mathrm{mm}$, $\\rho=7800$, in glycerin ($\\sigma=1260$, $\\eta=0.8\\ \\mathrm{Pa\\,s}$). Terminal speed?</p>', '$v_t=\\dfrac{2\\times10^{-6}\\times6540\\times10}{9\\times0.8}\\approx1.8\\ \\mathrm{cm\\,s^{-1}}$'),
    ex('Ice and water', '<p>$100\\ \\mathrm{g}$ of ice at $0^\\circ\\mathrm{C}$ is added to $400\\ \\mathrm{g}$ of water at $50^\\circ\\mathrm{C}$. Final temperature?</p>', 'cooling to $0^\\circ$ gives $20\\,000\\ \\mathrm{cal}$; melting uses $8\\,000$; $\\dfrac{12\\,000}{500}=24^\\circ\\mathrm{C}$'),
    ex('Conduction', '<p>A copper rod, $A=1\\ \\mathrm{cm^2}$, length $0.5\\ \\mathrm{m}$, $k=400$, ends $100^\\circ\\mathrm{C}$ apart. Heat flow?</p>', '$\\dfrac{kA\\Delta T}{\\ell}=\\dfrac{400\\times10^{-4}\\times100}{0.5}=8\\ \\mathrm{W}$'),
    ex('Radiation', '<p>The absolute temperature of a hot body is doubled. By what factor does its radiated power change?</p>', '$P\\propto T^4$, so $2^4=16$ times'))}

  ${box('key', 'Which formula?', '<p>Wire and load: $Y$. Pressure at a depth or a floating body: $\\rho gh$ and $F_B$. A narrowing pipe or a jet: continuity and Bernoulli. A curved liquid surface or a tube: $T$. Heating a body: $mc\\Delta T$, $mL$. A temperature difference across a material: $kA\\Delta T/\\ell$.</p>')}

  ${h3(8, 'Last-minute checklist')}
  <ul class="check">
    <li>Elasticity: $\\Delta L\\propto \\dfrac{FL}{AY}$; compare wires through the ratios of $L$, $A$ (or $r^2$) and $Y$.</li>
    <li>Pressure depends on depth, not on the shape of the vessel; a floating body has weight equal to buoyancy.</li>
    <li>Bernoulli only for steady, ideal flow along a streamline; terminal velocity uses $(\\rho-\\sigma)$.</li>
    <li>Soap bubble: two surfaces, $4T/R$; drop: one surface, $2T/R$.</li>
    <li>Radiation needs kelvin; conduction through layers adds thermal resistances in series.</li>
  </ul>
  {{CTA}}`,
]
