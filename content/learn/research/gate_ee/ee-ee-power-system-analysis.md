---
exam: gate_ee
section: Electrical Engineering
subject: ee
chapter: ee-power-system-analysis
name: Ee Power System Analysis
pyq_count: 131
---
## Official Syllabus Subtopics
- : circuit-breaker (3 PYQs)
- : generating-power-station (1 PYQs)
- : high-voltage-dc-transmission (10 PYQs)
- : load-flow-studies (54 PYQs)
- : parameters-and-performance-of-transmission-lines (18 PYQs)
- : per-unit-system (20 PYQs)
- : power-generation-cost (6 PYQs)
- : power-system-stability (7 PYQs)
- : switch-gear-and-protection (7 PYQs)
- : symmetrical-components-and-symmetrical-and-unsymmetrical-faults (5 PYQs)

## PYQ Breakdown (2010–2026)
- Total tagged PYQs: 131
- Question types: {'mcq': 83, 'nat': 46, 'msq': 2}
- Subtopic distribution: {'power-system-stability': 7, 'circuit-breaker': 3, 'high-voltage-dc-transmission': 10, 'load-flow-studies': 54, 'symmetrical-components-and-symmetrical-and-unsymmetrical-faults': 5, 'per-unit-system': 20, 'parameters-and-performance-of-transmission-lines': 18, 'switch-gear-and-protection': 7, 'power-generation-cost': 6, 'generating-power-station': 1}

## Representative Text PYQ Stems (up to 12)
- **[gate_ee-2026-q45 | load-flow-studies | mcq | Ans: 1]** Consider a power system with $N$ buses, of which $P$ are generator buses and the remaining $Q$ are load buses (where there is no generation).  Assume that there are no reactive power-limit violations at the generator buses. What is the size of the Jacobian matrix in the Newton-Raphson load flow method?
- **[gate_ee-2026-q42 | switch-gear-and-protection | mcq | Ans: 1]** Consider the single-phase voltage source inverter circuit feeding an inductive load (L). Assume that the power MOSFET switches are ideal. $\mathrm{S}_1$ and $\mathrm{S}_2$ are switched on during the first $10 \mu \mathrm{~s}$, and $\mathrm{S}_3$ and $\mathrm{S}_4$ are switched on during the next $10 \mu \mathrm{~s}$ in
- **[gate_ee-2026-q21 | load-flow-studies | mcq | Ans: 2]** The figure shows the single-line diagram of a synchronous generator delivering $\mathrm{P}=50 \mathrm{MW}$ of power at unity power factor to an infinite bus.  ![](img/gate_ee/2026/q21-s1.png)  $I_s$ denotes the stator current phasor. If the field excitation is increased, which one of the following options correctly des
- **[gate_ee-2026-q20 | load-flow-studies | mcq | Ans: 0]** Which one of the following options is correct regarding the typical double-squirrel-cage structure used in induction motors?
- **[gate_ee-2026-q12 | load-flow-studies | mcq | Ans: 1]** A single-phase voltage source $v_s=325 \sin (2 \pi 50 t)$ V delivers a current, $i=12 \sin (2 \pi 50 t) +9 \sin (2 \pi 150 t)$ A to a load.  The load power factor, correct up to two decimal places, is
- **[gate_ee-2025-q55 | per-unit-system | mcq | Ans: 1]** The continuous-time unit impulse signal is applied as an input to a continuous-time linear time-invariant system $S$. The output is observed to be the continuous-time unit step signal $u(t)$. Which one of the following statements is true?
- **[gate_ee-2025-q52 | per-unit-system | mcq | Ans: 0]** Consider a continuous-time signal  $$ x(t)=-t^2\{u(t+4)-u(t-4)\} $$  where $u(t)$ is the continuous-time unit step function. Let $\delta(t)$ be the continuous-time unit impulse function. The value of  $$ \int_{-\infty}^{\infty} x(t) \delta(t+3) d t $$  is
- **[gate_ee-2025-q51 | per-unit-system | mcq | Ans: 0]** Consider a discrete-time linear time-invariant (LTI) system, $S$, where  $$ y[n]=S\{x[n]\} $$  Let $$S\{\delta[n]\}=\left\{\begin{array}{lc} 1, & n \in\{0,1,2\} \\ 0, & \text { otherwise } \end{array}\right. $$  where $\delta[n]$ is the discrete-time unit impulse function. For an input signal $x[n]$, the output $y[n]$ 
- **[gate_ee-2025-q50 | per-unit-system | nat | Ans: 216]** Two units, rated at 100 MW and 150 MW , are enabled for economic load dispatch. When the overall incremental cost is $10,000 \mathrm{Rs}$./MWh, the units are dispatched to 50 MW and 80 MW respectively. At an overall incremental cost of $10,600 \mathrm{Rs} . / \mathrm{MWh}$, the power output of the units are 80 MW and 9
- **[gate_ee-2025-q49 | circuit-breaker | mcq | Ans: 1]** In the system shown below, the generator was initially supplying power to the grid. A temporary LLLG bolted fault occurs at F very close to circuit breaker-1. The circuit breakers open to isolate the line. The fault self-clears. The circuit breakers reclose and restore the line. Which one of the following diagrams best
- **[gate_ee-2025-q48 | symmetrical-components-and-symmetrical-and-unsymmetrical-faults | nat | Ans: {'min': 0.38, 'max': 0.4}]** The bus impedance matrix of a 3-bus system (in pu) is  $$ Z_{\text {bus }}=\left[\begin{array}{lll} j 0.059 & j 0.061 & j 0.038 \\ j 0.061 & j 0.093 & j 0.066 \\ j 0.038 & j 0.066 & j 0.110 \end{array}\right] $$  A symmetrical fault (through a fault impedance of $j 0.007$ p.u.) occurs at bus 2 . Neglecting pre-fault lo
- **[gate_ee-2025-q47 | load-flow-studies | nat | Ans: {'min': 0.975, 'max': 0.985}]** Consider a distribution feeder, with $R / X$ ratio of 5 . At the receiving end, a 350 kVA load is connected. The maximum voltage drop will occur from the sending end to the receiving end, when the power factor of the load is __________ (round off to three decimal places).
