---
chapter: chemical-kinetics
name: Chemical Kinetics
nta_topics: ["Chemical Kinetics: rate of a chemical reaction, factors affecting the rate of reactions: concentration, temperature, pressure and catalyst; elementary and complex reactions, order and molecularity of reactions, rate law, rate constant and its units, differential and integral forms of zero and first-order reactions, their characteristics and half-lives, effect of temperature on the rate of reactions, Arrhenius theory, activation energy and its calculation, collision theory of bimolecular gaseous reactions (no derivation) (Careers360 summary; only 'Arrhenius theory, activation energy and its calculation, collision theory of bi-molecular gaseous reactions' confirmed verbatim; rest verify)"]
ncert: ["XII: Chemical Kinetics"]
reference_books: ["P. Bahadur, Numerical Chemistry: Chemical Kinetics", "O.P. Tandon, Physical Chemistry: Chemical Kinetics"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- rate-law-order: average/instantaneous rate, rate in terms of each species, rate law, order vs molecularity, units of k, initial-rate method, pseudo-first order.
- integrated-rate: zero and first order integrated forms, half-life, fractional-life ratios, gas-phase pressure method, radioactive decay (first order).
- arrhenius: temperature dependence, Arrhenius equation and plots, activation energy from two temperatures, catalysts, collision theory.
- mechanism: elementary steps, rate-determining step, steady-state approximation (rare).

## Must-know formulas
### Rate and rate law
**Rate in terms of species** for $aA+bB\to cC+dD$: $r=-\dfrac1a\dfrac{d[A]}{dt}=-\dfrac1b\dfrac{d[B]}{dt}=\dfrac1c\dfrac{d[C]}{dt}=\dfrac1d\dfrac{d[D]}{dt}$.
**Rate law**: $r=k[A]^x[B]^y$, order $=x+y$ (experimental, can be 0 or fractional).
**Units of k**: $(\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$: zero mol L$^{-1}$ s$^{-1}$, first s$^{-1}$, second L mol$^{-1}$ s$^{-1}$.
**Initial-rate method**: $\dfrac{r_2}{r_1}=\left(\dfrac{[A]_2}{[A]_1}\right)^x$ with [B] fixed.
### Integrated rate laws
**Zero order**: $[A]=[A]_0-kt$; $t_{1/2}=\dfrac{[A]_0}{2k}$; reaction complete at $t=[A]_0/k$.
**First order**: $k=\dfrac{2.303}{t}\log\dfrac{[A]_0}{[A]}$; $[A]=[A]_0e^{-kt}$; $t_{1/2}=\dfrac{0.693}{k}$ (independent of $[A]_0$).
**Amount after n half-lives (first order)**: $[A]=\dfrac{[A]_0}{2^n}$, $n=t/t_{1/2}$.
**Second order (single reactant or equal concentrations)**: $\dfrac1{[A]}-\dfrac1{[A]_0}=kt$; $t_{1/2}=\dfrac1{k[A]_0}$.
**General half-life**: $t_{1/2}\propto[A]_0^{\,1-n}$.
**Gas phase first order $A(g)\to B(g)+C(g)$** (initial $p_i$, total $p_t$): $k=\dfrac{2.303}{t}\log\dfrac{p_i}{2p_i-p_t}$.
**First order from any measured property** (volume of titrant, optical rotation): $k=\dfrac{2.303}{t}\log\dfrac{X_\infty-X_0}{X_\infty-X_t}$ (sign as appropriate).
**Parallel first-order reactions** $A\to B$ ($k_1$), $A\to C$ ($k_2$): $k_{eff}=k_1+k_2$; $\dfrac{[B]}{[C]}=\dfrac{k_1}{k_2}$.
**Steady state** for $A\xrightarrow{k_1}B\xrightarrow{k_2}C$: $[B]=\dfrac{k_1}{k_2}[A]$.
### Temperature dependence
**Arrhenius**: $k=Ae^{-E_a/RT}$; $\ln k=\ln A-\dfrac{E_a}{RT}$ (plot ln k vs 1/T: slope $-E_a/R$, intercept ln A).
**Two temperatures**: $\log\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303R}\left(\dfrac{1}{T_1}-\dfrac{1}{T_2}\right)=\dfrac{E_a}{2.303R}\cdot\dfrac{T_2-T_1}{T_1T_2}$.
**From a given expression** $k=Ae^{-B/T}$: $E_a=BR$ (B in K).
**Catalyst effect**: $\dfrac{k_{cat}}{k}=e^{(E_a-E_a')/RT}$ (same A).
**Fraction of molecules with energy ≥ Ea**: $e^{-E_a/RT}$.
**Collision theory**: $r=P\,Z_{AB}\,e^{-E_a/RT}$ (P steric factor, $Z_{AB}$ collision frequency).
**Temperature coefficient**: $\dfrac{k_{T+10}}{k_T}\approx2\text{ to }3$ (rule of thumb).
**Energy profile**: $E_a(\text{forward})-E_a(\text{backward})=\Delta H$.

## Facts, trends and reactions
**Order vs molecularity**
| Order | Molecularity |
|---|---|
| Experimental | Theoretical, for an elementary step |
| Can be 0, fractional, negative | Whole number 1, 2 or 3 (never 0) |
| Defined for overall/complex reactions | Meaningless for complex reactions as a whole |

**Fractional-life ratios (first order)**: $t_{75\%}=2t_{1/2}$, $t_{87.5\%}=3t_{1/2}$, $t_{90\%}=\dfrac{2.303}{k}=3.32\,t_{1/2}$, $t_{99\%}=2t_{90\%}=6.64\,t_{1/2}$, $t_{99.9\%}=3t_{90\%}\approx10\,t_{1/2}$.

**Plots**
| Order | Straight line | Slope |
|---|---|---|
| 0 | [A] vs t | -k |
| 1 | ln[A] vs t (log[A] vs t) | -k (-k/2.303) |
| 1 | t1/2 vs [A]0 | 0 (horizontal) |
| 2 | 1/[A] vs t | +k |
| 0 | t1/2 vs [A]0 | 1/2k |

- Examples: zero order: decomposition of NH3 on hot Pt (high pressure), HI on gold; first order: N2O5 decomposition, H2O2 decomposition, radioactive decay, most isomerisations; pseudo-first order: acid hydrolysis of ethyl acetate (water in excess), inversion of cane sugar.
- Catalyst lowers Ea by an alternative path; it changes neither ΔH, ΔG, nor K, and speeds forward and backward equally.
- Rate increases with temperature mostly because the fraction of molecules with E ≥ Ea grows (Maxwell-Boltzmann tail), not just collision frequency.
- Rate-determining step: slowest step; the rate law follows its molecularity (with fast pre-equilibria substituted).

## Standard results and shortcuts
- First order, 50% in 120 min -> 90% in 3.32 × 120 ≈ 399 min.
- t½ = 6.93 min -> k = 0.1 min$^{-1}$ -> 99% in 46 min.
- Concentration falls by 10 each "x" min in first order: equal log steps take equal times (0.65 -> 0.065 -> 0.00065 at x, 2x... gives x = 20/3 ≈ 7 min in jee_main-20260404s2-q74).
- Radioactive dating: $t=\dfrac{2.303}{k}\log\dfrac{N_0}{N}$; ratio 1/8 = 3 half-lives (14C: 3 × 5730 = 17190 y).
- Fraction left after t: $(1/2)^{t/t_{1/2}}$ (Br-82: $2^{-24/36}=0.63$).
- First-order half-life does not depend on volume or initial concentration of the run.

## Method templates
1. **Order from data**: compare runs where one concentration changes; ratio of rates = ratio of concentrations raised to order.
2. **Order from half-life behaviour**: t½ constant = first; t½ ∝ [A]0 = zero; t½ ∝ 1/[A]0 = second.
3. **First-order time problems**: use log ratios or half-life counting; keep 2.303 and log values given in the paper.
4. **Ea from two k values**: log ratio formula; convert °C to K, R = 8.314 J K$^{-1}$mol$^{-1}$, answer in kJ.
5. **Equal rate constants for two Arrhenius expressions**: equate $A_1e^{-B_1/T}=A_2e^{-B_2/T}$ -> $T=\dfrac{B_1-B_2}{\ln(A_1/A_2)}$.
6. **Gas-phase pressure kinetics**: write partial pressures in terms of x, express $p_A$ from $p_t$, then first-order formula.

## Common traps and misconceptions
- Rate of disappearance of a species ≠ rate of reaction unless its coefficient is 1.
- Order is not read from the balanced equation (only for elementary steps).
- Zero-order half-life depends on [A]0; do not use 0.693/k.
- Arrhenius: temperatures in kelvin; Ea in J mol$^{-1}$ when R = 8.314.
- log vs ln: $\ln x=2.303\log x$; papers give log values, so use the 2.303 form.
- Catalyst does not shift equilibrium or change ΔH.
- Molecularity 0 does not exist; order can be negative.

## How JEE Main asks it
Numerical value: time for x% completion, k from data tables, age by C-14, Ea from k expressions or two-temperature data, temperature where two k's are equal. MCQ: rate expression for gas-phase first order, graphs of [A] vs t for different orders, steady-state [B], ratio of fractional lives for two reactions, statements on order/molecularity and catalysts.

## PYQ evidence
63 tagged: integrated-rate 27, rate-law-order 18, arrhenius 15, mechanism 3.
- jee_main-20240131s2-q56: "r = kA for a reaction, 50% of A is decomposed in 120 minutes. The time taken for 90% decomposition of A is ___ minutes." (answer 399)
- jee_main-20260406s2-q75: "Decomposition of a hydrocarbon follows the equation $k = (5.5 \times 10^{11}\,\mathrm{s^{-1}})\, e^{\frac{-28000\,\mathrm{K}}{T}}$. The activation energy of reaction is ______ kJ $\mathrm{mol^{-1}}$." (28000 × 8.314 ≈ 232 kJ)
- jee_main-20240201s1-q58: "The ratio of $\frac{^{14}C}{^{12}C}$ in a piece of wood is $\frac{1}{8}$ part that of atmosphere. If half life of ${}^{14}C$ is 5730 years, the age of wood sample is ..... years." (17190)
- jee_main-20190408s2-q47: "For a reaction scheme $A \xrightarrow{\quad k_1 \quad} B \xrightarrow{\quad k_2 \quad}$ C, if the net rate of formation of B is set to be zero then the concentration of B is given by:"
- jee_main-20260405s1-q75: "If the half life of a first order reaction is $6.93$ minutes then the time required for completion of $99\%$ of the reaction will be ________ minutes." (46)

## Figures worth drawing
- [A] vs t curves for zero, first, second order from the same [A]0.
- ln k vs 1/T Arrhenius line with slope label.
- Energy profile with and without catalyst (Ea, Ea', ΔH).
- Maxwell-Boltzmann distribution at T and T + 10 with the Ea tail shaded.

## Needs verification
- Whether NTA kinetics still says "(no derivation)" after collision theory, and whether "pseudo-first order" is named (recalled).
- Temperature coefficient 2 to 3 is an NCERT rule of thumb, not a law.
