---
chapter: msc-quantum-mechanics
name: Quantum Mechanics
exams: [csir_net, gate_ph, jest, tifr_ph]
references: [Griffiths · Introduction to Quantum Mechanics, Sakurai · Modern Quantum Mechanics, Zettili · Quantum Mechanics, Shankar · Principles of Quantum Mechanics]
---
# Quantum Mechanics (CSIR NET PS · GATE PH · JEST · TIFR PH)

## Syllabus mapping across all four exams
- **CSIR NET PS (Parts B & C):** Old quantum theory, Schrödinger equation, unitary evolution, 1D/2D/3D bound states, scattering/tunnelling, coordinate & momentum representations, Schrödinger/Heisenberg/Interaction pictures, commutators & uncertainty, Dirac notation, angular momentum & spin, Stern-Gerlach, addition of angular momenta & Clebsch-Gordan, Wigner-Eckart theorem, central potential & H-atom, identical particles, TI perturbation theory, variational & WKB, TD perturbation theory & Fermi golden rule, sudden & adiabatic approximations, Born & partial-wave scattering, density matrix & mixed states, Klein-Gordon & Dirac equations.
- **GATE PH (Section 7):** Basic ideas, uncertainty principle, Hilbert space & operators, TISE, step/finite well/barrier/1D-2D-3D box/single & double delta potentials, 1D-2D-3D harmonic oscillator & degeneracy, central potentials & H-like atoms, orbital/spin angular momentum & addition, variational method, TIPT, elementary scattering & Born approximation.
- **JEST (Physics):** Uncertainty principle, Schrödinger equation, central potentials & H-atom, orbital/spin & addition of angular momenta, matrix formulation, unitary transformations & Hermitian operators, variational principle, TIPT, TDPT.
- **TIFR PH (Physics):** Broad conceptual & problem-solving quantum mechanics across wave mechanics, 1D potentials, harmonic oscillator, operator algebra, angular momentum/spin, H-atom, perturbation/variational/WKB, identical particles, scattering.

## Core subtopics (revision order)
1. **Wavefunctions, probability current, representations & uncertainty**
2. **Hilbert space, operators, commutators, pictures & density matrix**
3. **1D potentials: infinite/finite wells, steps, barriers & delta wells**
4. **Harmonic oscillator (1D, 2D, 3D), coherent states & Landau levels**
5. **Orbital angular momentum, spin-1/2, Stern-Gerlach & addition of $J$ + Wigner-Eckart**
6. **Central potentials, radial equation & hydrogen-like atoms**
7. **Time-independent perturbation theory (non-degenerate, degenerate, Stark, fine structure, Zeeman, hyperfine)**
8. **Variational principle & WKB approximation (turning points, Maslov index, power-law scaling, tunnelling)**
9. **Time-dependent perturbation theory (Fermi golden rule, Rabi, selection rules, sudden & adiabatic + Berry phase)**
10. **Scattering theory (Born approximation, Yukawa/Rutherford, partial waves, optical theorem, low-E s-wave)**
11. **Identical particles (bosons, fermions, box/SHO filling, exchange scattering) & Relativistic QM (Klein-Gordon & Dirac)**

## Key formulas & derivations checked
- Double-delta bound states $V(x)=-\alpha[\delta(x-a)+\delta(x+a)]$, $\lambda=m\alpha/\hbar^2$:
  - Even: $e^{-2\kappa a}=\kappa/\lambda-1$ (always 1 root with $\lambda<\kappa<2\lambda$)
  - Odd: $e^{-2\kappa a}=1-\kappa/\lambda$ (exists iff $2\lambda a > 1$)
- Rectangular barrier ($E<V_0$, width $2a$ or $L$): $T^{-1}=1+\frac{V_0^2\sinh^2(\kappa L)}{4E(V_0-E)}$; for $E>V_0$: $T^{-1}=1+\frac{V_0^2\sin^2(k'L)}{4E(E-V_0)}$ (resonance $T=1$ when $k'L=n\pi$).
- Hydrogen expectation values: $\langle r\rangle=\frac{a_0}{2Z}[3n^2-l(l+1)]$, $\langle 1/r\rangle=\frac{Z}{n^2 a_0}$, $\langle 1/r^2\rangle=\frac{Z^2}{n^3(l+1/2)a_0^2}$, $\langle 1/r^3\rangle=\frac{Z^3}{n^3 l(l+1/2)(l+1)a_0^3}$.
- WKB scaling for $V(x)=c|x|^\nu$: $E_n\propto n^{2\nu/(\nu+2)}$.
- Density matrix qubit: $\rho=\frac{1}{2}(I+\mathbf{r}\cdot\boldsymbol{\sigma})$, $\text{Tr}(\rho^2)=\frac{1}{2}(1+|\mathbf{r}|^2)$.
- Fermi Golden Rule (harmonic $V_0\cos\omega t$): $W_{i\to f}=\frac{\pi}{2\hbar}|\langle f|V_0|i\rangle|^2\delta(E_f-E_i\mp\hbar\omega)$.
- Born approximation (central): $f_B(q)=-\frac{2\mu}{\hbar^2 q}\int_0^\infty rV(r)\sin(qr)\,dr$, $q=2k\sin(\theta/2)$.

## Diagrams worth drawing
1. Wavefunction node & curvature vs $V(x)$ + probability density / finite well even vs odd graphical solutions.
2. Barrier tunnelling ($E<V_0$) & double-delta even/odd bound-state wavefunctions.
3. Harmonic oscillator ladder & first 3 wavefunctions + 2D/3D degeneracy levels.
4. Spin-1/2 Bloch sphere / Stern-Gerlach sequential analyzer & vector addition cone ($J_1, J_2, J$).
5. Hydrogen radial probability densities $P_{nl}(r)=r^2|R_{nl}|^2$ ($1s, 2s, 2p$).
6. WKB turning points + connection regimes + sudden vs adiabatic energy levels.
7. Scattering geometry ($\mathbf{k}_i, \mathbf{k}_f, \mathbf{q}, \theta$) + partial-wave phase shift $\delta_0$ (hard sphere vs attractive well).
