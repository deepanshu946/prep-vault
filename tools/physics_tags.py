"""Tags for the MSc-physics exams (gate_ph, csir_net, jest, tifr_ph): chapters come from the SOURCE (the snbose page / EduRev test title), never from a guess,
and only the subtopic is picked inside that chapter by keyword rules (first match wins, restricted to the page's candidate subtopics).
A question therefore cannot change chapter (= the exam's syllabus section) because of the classifier. Chapter and subtopic ids: tools/add_msc_physics.py."""
import re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from add_msc_physics import CHAPTERS, slug  # noqa: E402

PRE = "phy/"
M, CM, TS, EM, OP, QM, AM, CMP, NP, EL, ME = ("msc-math-physics", "msc-classical-mechanics", "msc-thermo-stat", "msc-em-theory", "msc-optics", "msc-quantum-mechanics",
                                             "msc-atomic-molecular", "msc-condensed-matter", "msc-nuclear-particle", "msc-electronics", "msc-measurements-error")
SUBS = {c[0]: {n: slug(n) for n in c[3]} for c in CHAPTERS}  # chapter -> subtopic name -> id


def S(ch, *starts):
    """Subtopic names of `ch` that start with any of `starts` (page candidate sets are written as prefixes)."""
    return [n for n in SUBS[ch] if any(n.startswith(s) for s in starts)]


# (slug regex, chapter, candidate subtopic name prefixes or None = all, default prefix). First match wins.
PAGES = [
    (r"^3d-and-angular-momentum", QM, ("Angular momentum", "Central potentials"), "Angular momentum"),
    (r"linear-algebra-and-formalism", QM, ("Hilbert",), "Hilbert"),
    (r"^basics-tise", QM, ("Basic ideas", "One-dimensional", "Harmonic"), "One-dimensional"),
    (r"^dirac-well", QM, ("One-dimensional",), "One-dimensional"),
    (r"^perturbation-theory", QM, ("Time-independent",), "Time-independent"),
    (r"^variational-wkb", QM, ("Variational", "Scattering", "Time-dependent"), "Variational"),
    (r"^identical-particles", QM, ("Identical",), "Identical"),
    (r"^other-quantum", QM, None, "Basic ideas"),
    (r"^classical-statistics", TS, ("Ensembles",), "Ensembles"),
    (r"^quantum-statistics", TS, ("Quantum statistics", "Black body"), "Quantum statistics"),
    (r"^thermodynamics-", TS, ("Laws of thermo", "Kinetic", "Phase", "Paramagnetism"), "Laws of thermo"),
    (r"^probability-distribution", TS, ("Probability",), "Probability"),
    (r"^electrostatics", EM, ("Electrostatics", "Dielectrics"), "Electrostatics"),
    (r"^magnetostatics", EM, ("Magnetostatics",), "Magnetostatics"),
    (r"^electrodynamics-and-rel", EM, ("Maxwell", "Electromagnetic waves", "Reflection", "Poynting", "Relativistic", "Transmission"), "Maxwell"),
    (r"^optics-", OP, None, "Wave equation"),
    (r"^relativi", CM, ("Special relativity",), "Special relativity"),
    (r"^lagrangian", CM, ("Lagrangian",), "Lagrangian"),
    (r"^hamiltonian", CM, ("Hamiltonian",), "Hamiltonian"),
    (r"^central-force", CM, ("Central force",), "Central force"),
    (r"^small-oscillations", CM, ("Small oscillations",), "Small oscillations"),
    (r"^other-(questions|mcqs)-rotational|rigid-body", CM, ("Newtonian", "Rigid body", "Special relativity"), "Newtonian"),
    (r"^mathematical-physics-csir-gate", M, None, "Linear algebra"),
    (r"^de1-2", M, ("Ordinary", "Partial", "Special functions"), "Ordinary"),
    (r"^fourier-series", M, ("Fourier series",), "Fourier series"),
    (r"^laplace", M, ("Laplace",), "Laplace"),
    (r"^complex-analysis", M, ("Complex analysis",), "Complex analysis"),
    (r"^numerical-analysis", M, ("Numerical",), "Numerical"),
    (r"^others(-jest-and-tifr)?$", M, None, "Linear algebra"),
    (r"^vector-calculus", M, ("Vector calculus", "Tensors"), "Vector calculus"),
    (r"^error-analysis", ME, ("Error analysis", "Statistics of measurements", "Units and dimensions", "Least count"), "Error analysis"),
    (r"^fine-str", AM, ("Atomic spectra", "Coupling schemes", "Zeeman", "Hyperfine", "Selection rules"), "Zeeman"),
    (r"^molecular-physics", AM, ("Rotational", "Electronic spectra", "Raman", "NMR"), "Rotational"),
    (r"^laser-related", AM, ("Lasers",), "Lasers"),
    (r"^shell-and-liquid-drop", NP, ("Nuclear models",), "Nuclear models"),
    (r"^nuclear-decay", NP, ("Nuclear properties", "Radioactive", "Nuclear reactions", "Accelerators"), "Radioactive"),
    (r"^particle-physics", NP, ("Elementary particles", "Symmetries"), "Elementary particles"),
    (r"^band-theory", CMP, ("Free electron", "Band theory", "Semiconductors"), "Band theory"),
    (r"^crystallography", CMP, ("Crystal structure", "Bonding"), "Crystal structure"),
    (r"^magnetism-and-superconductivity", CMP, ("Magnetism", "Superconductivity"), "Magnetism"),
    (r"^thermal-properties", CMP, ("Lattice vibrations",), "Lattice vibrations"),
    (r"^diodes", EL, ("Diodes",), "Diodes"),
    (r"^transistor", EL, ("Bipolar", "Field effect"), "Bipolar"),
    (r"^op-amp", EL, ("Operational", "Feedback", "Active filters"), "Operational"),
    (r"^digital", EL, ("Digital logic", "Combinational", "ADC"), "Digital logic"),
    (r"^other-(ckts|circuits)", EL, ("Feedback", "Active filters", "ADC", "Diodes", "Bipolar", "Field effect"), "Feedback"),
]
# pages that mix chapters (misc / solution write-ups): the chapter is found per question by the embedding classifier, never assumed
UNLABELLED = r"^(miscellaneous-questions|solutions-of-csir-net-sept-22|gate-2023-solutions|gre-physics)"


# catch-all electronics pages ("other circuits") also hold measurement / error-analysis questions: those belong to the Measurements chapter, found by content
MEASUREMENT = re.compile(r"uncertaint|least count|standard deviation|readings|systematic error|random error|data set|chi.?square|least.?squares|error propagation|calibrat|signal.to.noise|lock.?in|thermocouple|resolution of|number of significant", re.I)


def page_for(slug_, text):
    """page() plus the content override for catch-all electronics pages."""
    pg = page(slug_)
    if pg and re.match(r"^other-(ckts|circuits)", slug_) and MEASUREMENT.search(text):
        names = list(SUBS[ME])
        return ME, names, next(n for n in names if n.startswith("Error analysis"))
    return pg


def page(slug_):
    """-> (chapter, candidate names, default name) for an snbose page slug, or None."""
    for rx, ch, cands, default in PAGES:
        if re.search(rx, slug_):
            names = S(ch, *cands) if cands else list(SUBS[ch])
            return ch, names, next(n for n in names if n.startswith(default))
    return None


# keyword rules per (chapter, subtopic prefix): searched in lower-case stem + options; first rule of the candidate set that matches wins
R = {
    QM: [("Scattering", r"scatter|born approx|partial wave|phase shift|cross.?section"), ("Identical", r"identical|fermions?\b|bosons?\b|slater|exchange"),
         ("Time-dependent", r"time.?dependent perturb|golden rule|transition (rate|probability)|sudden|adiabatic|harmonic perturb"),
         ("Variational", r"variational|trial (wave ?)?function|wkb|bohr.?sommerfeld|semi.?classical|quantization condition"),
         ("Time-independent", r"perturb|first.?order correction|second.?order correction"),
         ("Harmonic", r"oscillator|ladder operator|creation|annihilation|coherent state|\\hat\{a\}|a\^\\dagger|a\^\{\\dagger\}"),
         ("Angular momentum", r"angular momentum|\bspin\b|spin-|pauli matri|clebsch|\bl_z|l\^2|j\^2|\\vec\{l\}|stern|spherical harmonic|y_l\^m|\\sigma|singlet|triplet|\|j,|\|l,"),
         ("Central potentials", r"hydrogen|central potential|radial|bohr radius|hydrogen-like|positronium|muonic|\bn\s?=\s?[23]|\b[123][spd]\b|energy levels of an atom"),
         ("One-dimensional", r"box|well\b|barrier|tunnel|delta.?function|\\delta\(|step potential|infinite|finite|potential v\(x\)|reflection|transmission|bound state|parity"),
         ("Hilbert", r"hermitian|operator|commut|eigenvalue|eigenstate|expectation|observable|\\langle|\\rangle|bra|ket|unitary|matrix|density|measure|projection|uncertain"),
         ("Basic ideas", r"uncertainty|wave ?function|de.?broglie|probability density|normaliz|photoelectric|compton|schr")],
    TS: [("Phase", r"phase transition|critical|landau|first.?order transition|second.?order transition|clausius|coexistence|latent heat|van der waals|order parameter|ising"),
         ("Paramagnetism", r"paramagnet|spin system|two.?level|magnetization|curie|spin.?1/2 particles|zeeman"),
         ("Quantum statistics", r"fermi|bose|bec\b|condensat|degenerate|fermion|boson|photon gas|phonon gas|debye|einstein solid"),
         ("Black body", r"black.?body|planck|stefan|wien|radiation (density|pressure)|cavity"),
         ("Ensembles", r"partition function|ensemble|canonical|microstate|macrostate|boltzmann|maxwell.?boltzmann|equipartition|free energy|helmholtz|\bz\s?=|entropy of mixing|gibbs paradox|ideal gas|oscillators?"),
         ("Probability", r"random walk|probability distribution|binomial|poisson|gaussian|mean and variance|brownian|central limit|diffusion"),
         ("Kinetic", r"kinetic theory|mean free path|collision|effusion|viscosity|transport|maxwell.?boltzmann distribution of speed|rms speed|mean speed"),
         ("Laws of thermo", r".*")],
    EM: [("Transmission", r"waveguide|transmission line|cavity|cut.?off|\bte\b|\btm\b|characteristic impedance"), ("Relativistic", r"lorentz (transform|covari|invariant)|four.?vector|field tensor|f_\{\\mu|boost|moving frame"),
         ("Poynting", r"poynting|radiat|larmor|dipole radiation|retarded|li.nard|antenna|bremsstrahlung|energy (flux|density)|radiation pressure"),
         ("Reflection", r"reflect|refract|brewster|snell|fresnel|oblique|incidence|polari[sz]|total internal"),
         ("Electromagnetic waves", r"plane wave|electromagnetic wave|wave equation|skin depth|conducting medium|plasma|dispersion|refractive index|wave vector|attenuat"),
         ("Maxwell", r"maxwell|displacement current|gauge|vector potential|scalar potential|faraday|induct|emf|continuity"),
         ("Dielectrics", r"dielectric|polari[sz]ation|bound charge|permittivity|displacement\b|\\epsilon_r|conductor|capacit"),
         ("Magnetostatics", r"magnetic|biot|ampere|solenoid|toroid|current loop|magnetization|permeab|\\mu_r"),
         ("Electrostatics", r".*")],
    OP: [("Lasers", r"laser|population inversion|einstein coefficient|stimulated"), ("Polarization", r"polari[sz]|birefring|jones|quarter.?wave|half.?wave|waveplate|nicol|brewster"),
         ("Diffraction", r"diffract|slit|grating|aperture|rayleigh|resolving|fraunhofer|fresnel zone"), ("Interference", r"interfer|fringe|michelson|fabry|etalon|newton'?s ring|coheren|thin film|young"),
         ("Geometrical", r"lens|mirror|ray|focal|matrix|aberration|prism|refracting"), ("Wave equation", r".*")],
    CM: [("Special relativity", r"relativ|lorentz|proper time|time dilation|length contraction|four.?vector|rest mass|c\s?=|velocity of light"), ("Small oscillations", r"oscillat|normal mode|coupled|spring|pendulum|eigenfrequenc|damped|resonan"),
         ("Central force", r"central force|kepler|orbit|gravitat|planet|escape velocity|effective potential|scattering|satellite|inverse.?square|perihelion|eccentric"),
         ("Hamiltonian", r"hamilton|canonical|poisson bracket|phase space|generating function|conjugate momentum|action.?angle|liouville|hamilton.?jacobi"),
         ("Lagrangian", r"lagrang|euler|generalized coordinate|constraint|cyclic|conserved|noether|variational|least action|calculus of variations|geodesic|brachistochrone"),
         ("Rigid body", r"rigid|moment of inertia|inertia tensor|rolling without|\btop\b|angular velocity|torque|euler angles|gyroscop|rotating body|principal axes"),
         ("Newtonian", r".*")],
    M: [("Group", r"group theory|\bgroup\b|su\(2\)|so\(3\)|representation|abelian|cyclic group|character"), ("Probability", r"probability|random variable|binomial|poisson|gaussian distribution|variance|expectation value of"),
        ("Numerical", r"numerical|simpson|trapezoid|newton.?raphson|euler method|runge|interpolation|bisection|iteration|monte carlo|truncation|round.?off"),
        ("Laplace", r"laplace transform|\\mathcal\{l\}"), ("Fourier", r"fourier|dirac delta|\\delta\(|periodic function|convolution|parseval"),
        ("Complex analysis", r"analytic|residue|contour|cauchy|laurent|singularit|branch|pole|complex (number|plane|variable)|\bz\s?=|\\oint|holomorphic"),
        ("Special functions", r"legendre|bessel|hermite|laguerre|gamma function|beta function|sturm|orthogonal polynomial|green'?s function|spherical harmonic|generating function"),
        ("Partial", r"partial differential|laplace'?s equation|wave equation|heat equation|diffusion equation|separation of variables|boundary condition|\\nabla\^2"), ("Ordinary", r"differential equation|ode|y''|\\ddot|\\dot|solution of|d\^2|\\frac\{d"),
        ("Calculus", r"derivative|integral|\\int|limit|series|maxima|minima|taylor|maclaurin|converge|jacobian|lagrange multiplier|stationary point"),
        ("Tensors", r"tensor|covariant|contravariant|metric|kronecker|levi.?civita|christoffel"), ("Vector calculus", r"curl|divergence|gradient|stokes|gauss|line integral|surface integral|curvilinear|spherical polar|cylindrical|del\b|\\nabla"),
        ("Linear algebra", r".*")],
    AM: [("Lasers", r"laser|population inversion|einstein coefficient|stimulated|cavity|resonator"), ("NMR", r"nmr|esr|epr|mossbauer|resonance spectroscop|chemical shift|hyperfine splitting of|spin resonance|larmor precession"),
         ("Raman", r"raman|stokes|anti.?stokes|polari[sz]ab"), ("Electronic", r"franck|condon|electronic transition|electronic spectra|electronic state|diatomic.*electronic|vibronic"),
         ("Rotational", r"rotational|vibrational|diatomic|molecule|bond length|moment of inertia|\\nu_0|wave ?number|ir spectr|infrared|microwave|isotop|rigid rotor|anharmonic|overtone"),
         ("Hyperfine", r"hyperfine|nuclear spin|\bf\s?=|isotope shift|21 cm"), ("Zeeman", r"zeeman|paschen|stark|magnetic field.*(split|level)|electric field.*split|lande|g.?factor|\bg_j"),
         ("Selection rules", r"selection rule|dipole transition|allowed transition|forbidden|electric dipole|quadrupole transition"), ("Coupling schemes", r"l-?s coupling|j-?j coupling|spin.?orbit|fine structure|term symbol|\^[0-9]\s?[spdf]_|hund|multiplet|\^\{?[123]\}?\s?[spdf]"),
         ("Atomic spectra", r".*")],
    CMP: [("Superconductivity", r"superconduct|meissner|london|bcs|cooper|flux quant|critical field|type.?i+|josephson|penetration depth|critical temperature"),
          ("Magnetism", r"magnet|ferro|paramagn|diamagn|curie|weiss|neel|domain|hysteresis|susceptib|langevin|spin wave|magnon|exchange"),
          ("Dielectric", r"dielectric|ferroelectric|polari[sz]ab|piezo|clausius.?mossotti|permittivity"), ("Lattice vibrations", r"phonon|lattice vibration|debye|einstein|specific heat|thermal conduct|dispersion relation|acoustic|optical branch|monoatomic|diatomic chain|thermal expansion"),
          ("Crystal structure", r"bravais|crystal|lattice|miller|reciprocal|brillouin|bragg|x.?ray|diffraction|fcc|bcc|hcp|packing|unit cell|structure factor|primitive|nearest neighbo"),
          ("Bonding", r"bonding|ionic|covalent|cohesive|madelung|van der waals|binding energy of"),
          ("Semiconductors", r"semiconductor|doped|donor|acceptor|hole|intrinsic|extrinsic|mobility|hall|effective mass|fermi level|carrier|p-?n junction|schottky|ohmic|band gap|energy gap|bandgap|resistivity|conductivity"),
          ("Free electron", r"free electron|drude|sommerfeld|fermi (energy|gas|velocity|temperature|surface)|electron gas|plasma frequency|wiedemann"), ("Band theory", r".*")],
    NP: [("Symmetries", r"isospin|parity|charge conjugation|time reversal|cpt|conserv|strangeness|baryon number|lepton number|selection rule for|g.?parity"),
         ("Elementary particles", r"quark|meson|baryon|lepton|neutrino|hadron|pion|kaon|muon|gluon|boson|standard model|feynman|decay of|\\pi|annihilat|weak interaction|strong interaction|mass of the|\\lambda|\\sigma\^|\\delta\^|\\omega"),
         ("Accelerators", r"accelerator|cyclotron|synchrotron|detector|geiger|scintillat|counter|betatron|linac|ionization chamber|cherenkov|calorimeter|photomultiplier"),
         ("Nuclear reactions", r"reaction|fission|fusion|cross.?section|q.?value|threshold|chain|reactor|moderator|compound nucleus|breit|neutron capture|reaction rate"),
         ("Radioactive", r"decay|half.?life|activity|alpha|beta|gamma|radioactiv|mean life|positron|electron capture|neutrino|curie|becquerel|internal conversion|transient|secular"),
         ("Nuclear models", r"shell model|liquid drop|magic|semi.?empirical|binding energy per|spin and parity|ground state spin|collective|rotational band|mass formula|nuclear (force|potential)|deuteron|nucleon"),
         ("Nuclear properties", r".*")],
    EL: [("ADC", r"adc|dac|a/d|d/a|converter|555|timer|sample|quantization|resolution|successive approximation|flash"),
         ("Combinational", r"flip.?flop|latch|counter|register|clock|sequential|shift|state machine|jk|multiplexer|demultiplexer|decoder|encoder|adder|subtractor|comparator|half adder|full adder|karnaugh|k-?map|truth table|sum of product|combinational|parity generator"),
         ("Digital logic", r"nand|nor\b|xor|boolean|logic gate|and gate|or gate|inverter|de morgan|binary|hexadecimal|octal|gray code|bcd|number system|2's complement|logic function|\\overline"),
         ("Active filters", r"filter|low.?pass|high.?pass|band.?pass|cut.?off frequency|butterworth|integrator|differentiator|schmitt|square wave|triangular|waveform|multivibrator|astable|monostable|comparator|rc circuit|lcr|resonan"),
         ("Feedback", r"feedback|oscillator|barkhausen|wien bridge|phase shift oscillator|colpitts|hartley|crystal oscillator|stability|gain margin"),
         ("Operational", r"op.?amp|operational|inverting|non.?inverting|virtual ground|summing|differential amplifier|cmrr|slew|gain bandwidth|instrumentation"),
         ("Field effect", r"\bfet\b|mosfet|jfet|pinch.?off|drain|transconductance|enhancement|depletion|n-channel|p-channel"), ("Bipolar", r"transistor|bjt|common.?emitter|common.?base|common.?collector|base current|collector|emitter|\\beta|amplifier|biasing|q.?point|load line|h.?parameter|hybrid"),
         ("Diodes", r".*")],
    ME: [("Error analysis", r"error|uncertain|least squares|fit|standard deviation|propagat|systematic|random|chi|statistic|significant figures|least count|precision|accuracy|resolution|measurement"), ("Units and dimensions", r"dimension|units?\b"),
         ("Statistics", r".*")],
}


def subtopic(chapter, text, cands=None, default=None):
    """Subtopic name inside `chapter`: the first keyword rule (restricted to cands) that matches `text`, else `default`, else the chapter's first subtopic."""
    t = text.lower()
    names = cands or list(SUBS[chapter])
    for prefix, rx in R.get(chapter, []):
        hit = [n for n in names if n.startswith(prefix)]
        if hit and re.search(rx, t):
            return hit[0]
    return default or names[0]


def tag(chapter, text, cands=None, default=None):
    """-> 'phy/<chapter>/<subtopic id>' for the taxonomy."""
    return f"{PRE}{chapter}/{SUBS[chapter][subtopic(chapter, text, cands, default)]}"


if __name__ == "__main__":  # sanity: every page default / rule prefix names a real subtopic of its chapter
    for rx, ch, cands, default in PAGES:
        names = S(ch, *cands) if cands else list(SUBS[ch])
        assert names and any(n.startswith(default) for n in names), (rx, ch)
    for ch, rules in R.items():
        for prefix, _ in rules:
            assert any(n.startswith(prefix) for n in SUBS[ch]), (ch, prefix)
    print("ok", len(PAGES), "pages")
