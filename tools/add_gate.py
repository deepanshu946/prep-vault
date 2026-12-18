#!/usr/bin/env python3
"""Add GATE Instrumentation Engineering (gate_in) and GATE Production and Industrial Engineering (gate_pi)
to content/taxonomy.json (idempotent).

Reuses shared General Aptitude (apt) chapters and adds branch-specific subjects/chapters
(`in` with `gi-*` chapters, `pi` with `gp-*` chapters) derived from ExamSIDE and the official GATE syllabus.
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"

EXAMS = {
    "gate_in": "GATE Instrumentation Engineering (IN)",
    "gate_pi": "GATE Production and Industrial Engineering (PI)",
}

SHARED_APT_CHAPTERS = ("quantitative", "reasoning", "verbal")

IN_CHAPTERS = [
    {
        "id": "gi-engineering-mathematics",
        "name": "Engineering Mathematics",
        "exams": ["gate_in"],
        "subtopics": {
            "linear-algebra": "Linear Algebra",
            "calculus": "Calculus & Vector Calculus",
            "differential-equations": "Differential Equations",
            "complex-analysis": "Complex Analysis",
            "probability-statistics": "Probability & Statistics",
            "numerical-methods": "Numerical Methods",
            "transform-theory": "Transform Theory & Miscellaneous",
        },
    },
    {
        "id": "gi-electricity-magnetism",
        "name": "Electricity and Magnetism",
        "exams": ["gate_in"],
        "subtopics": {
            "electrostatics": "Electrostatics & Electric Fields",
            "magnetostatics": "Magnetostatics & Magnetic Circuits",
            "time-varying-fields": "Faraday's Law, Maxwell's Equations & EM Waves",
        },
    },
    {
        "id": "gi-electrical-circuits-machines",
        "name": "Electrical Circuits and Machines",
        "exams": ["gate_in"],
        "subtopics": {
            "circuit-analysis": "Network Elements, KCL/KVL & Theorems",
            "transient-steady-state": "Transient & Sinusoidal Steady-State Analysis",
            "three-phase-two-port": "Three-Phase Circuits & Two-Port Networks",
            "transformers": "Transformers",
            "dc-induction-machines": "DC, Induction & Synchronous Machines",
        },
    },
    {
        "id": "gi-signals-systems",
        "name": "Signals and Systems",
        "exams": ["gate_in"],
        "subtopics": {
            "signals-lti": "Continuous & Discrete-Time Signals and LTI Systems",
            "laplace-fourier-z": "Laplace, Fourier & Z-Transforms",
            "sampling-dft-fft": "Sampling Theorem, DFT & FFT",
            "digital-filters": "Digital Filters (FIR & IIR)",
        },
    },
    {
        "id": "gi-control-systems",
        "name": "Control Systems",
        "exams": ["gate_in"],
        "subtopics": {
            "modeling-time-response": "Block Diagrams, SFG & Time Response Analysis",
            "stability-frequency": "Routh-Hurwitz, Root Locus, Bode & Nyquist Plots",
            "controllers-state-space": "Compensators & State Variable Analysis",
            "process-control": "Process Control (P, PI, PID & Advanced Control)",
        },
    },
    {
        "id": "gi-analog-electronics",
        "name": "Analog Electronics",
        "exams": ["gate_in"],
        "subtopics": {
            "diodes-bjt-mosfet": "Diode Circuits, BJT & MOSFET Amplifiers",
            "feedback-oscillators": "Frequency Response, Feedback & Oscillators",
            "opamp-instrumentation": "Op-Amps, Instrumentation & Chopper Amplifiers",
            "active-filters-pll": "Active Filters, Converters & PLL",
        },
    },
    {
        "id": "gi-digital-electronics",
        "name": "Digital Electronics",
        "exams": ["gate_in"],
        "subtopics": {
            "boolean-combinational": "Number Systems, Boolean Algebra & Combinational Circuits",
            "sequential-circuits": "Sequential Circuits, Counters & Shift Registers",
            "logic-families-timers": "Logic Families, Memories & 555 Timer",
            "adc-dac-microprocessor": "ADC, DAC & Microprocessors",
        },
    },
    {
        "id": "gi-measurements",
        "name": "Measurements",
        "exams": ["gate_in"],
        "subtopics": {
            "errors-standards-shielding": "Error Analysis, Standards & Shielding/Grounding",
            "indicating-instruments-bridges": "Indicating Instruments, Bridges & Potentiometers",
            "power-energy-transformers": "Power, Energy & Instrument Transformers",
            "oscilloscopes-digital": "CRO/DSO, Digital Instruments & Time/Frequency Measurement",
        },
    },
    {
        "id": "gi-sensors-industrial-instrumentation",
        "name": "Sensors and Industrial Instrumentation",
        "exams": ["gate_in"],
        "subtopics": {
            "electrical-sensors": "Resistive, Capacitive, Inductive, Piezo & Hall Sensors",
            "mechanical-process-sensors": "Motion, Force, Torque, Pressure, Flow, Level & Temperature",
            "analytical-signal-conditioning": "Humidity, pH, Viscosity, Gas Sensors & Signal Conditioning",
        },
    },
    {
        "id": "gi-communication-optical-instrumentation",
        "name": "Communication and Optical Instrumentation",
        "exams": ["gate_in"],
        "subtopics": {
            "analog-digital-communication": "Analog, Pulse & Digital Modulation",
            "optical-instrumentation": "Optical Sources, Detectors, Polarization & Fiber Optics",
            "analytical-instrumentation": "Analytical Instrumentation (Spectroscopy, Chromatography)",
        },
    },
    {
        "id": "gi-biomedical-instrumentation",
        "name": "Biomedical Instrumentation",
        "exams": ["gate_in"],
        "subtopics": {
            "bioelectric-signals": "Bioelectric Signals & Electrodes (ECG, EEG, EMG)",
            "medical-imaging": "Medical Measurement & Imaging",
        },
    },
    {
        "id": "gate_in-unsorted",
        "name": "GATE IN (chapters to be tagged)",
        "exams": ["gate_in"],
        "subtopics": {"all": "All questions"},
    },
]

PI_CHAPTERS = [
    {
        "id": "gp-engineering-mathematics",
        "name": "Engineering Mathematics",
        "exams": ["gate_pi"],
        "subtopics": {
            "linear-algebra": "Linear Algebra",
            "calculus": "Calculus & Vector Calculus",
            "differential-equations": "Differential Equations",
            "complex-analysis": "Complex Variable",
            "probability-statistics": "Probability & Statistics",
            "numerical-methods": "Numerical Methods & Transform Theory",
        },
    },
    {
        "id": "gp-engineering-materials",
        "name": "Engineering Materials",
        "exams": ["gate_pi"],
        "subtopics": {
            "structure-phase-diagrams": "Crystal Structure & Phase Diagrams",
            "heat-treatment-alloys": "Heat Treatment & Ferrous/Non-Ferrous Alloys",
            "polymers-ceramics-composites": "Polymers, Ceramics & Composites",
        },
    },
    {
        "id": "gp-engineering-mechanics",
        "name": "Engineering Mechanics",
        "exams": ["gate_pi"],
        "subtopics": {
            "statics-equilibrium-trusses": "Statics, Equilibrium & Trusses",
            "friction-kinematics-dynamics": "Friction, Kinematics & Dynamics",
        },
    },
    {
        "id": "gp-strength-of-materials",
        "name": "Strength of Materials",
        "exams": ["gate_pi"],
        "subtopics": {
            "stress-strain-complex": "Simple & Complex Stresses, Thin Cylinders",
            "sfd-bmd-bending": "Shear Force, Bending Moment & Pure Bending",
            "deflection-torsion-cylinders": "Deflection of Beams & Torsion",
        },
    },
    {
        "id": "gp-theory-of-machines-design",
        "name": "Theory of Machines & Machine Design",
        "exams": ["gate_pi"],
        "subtopics": {
            "mechanisms-flywheel-vibrations": "Plane Mechanisms, Flywheels & Vibrations",
            "static-fatigue-design": "Design for Static & Fatigue Loading",
            "gears-bearings-joints": "Gears, Bearings & Joints",
        },
    },
    {
        "id": "gp-thermodynamics",
        "name": "Thermodynamics",
        "exams": ["gate_pi"],
        "subtopics": {
            "laws-of-thermodynamics": "Laws of Thermodynamics & Pure Substances",
            "entropy-irreversibility-cycles": "Entropy, Irreversibility & Power Cycles",
        },
    },
    {
        "id": "gp-fluid-mechanics",
        "name": "Fluid Mechanics",
        "exams": ["gate_pi"],
        "subtopics": {
            "fluid-statics-kinematics": "Fluid Statics & Kinematics",
            "fluid-dynamics": "Fluid Dynamics & Bernoulli's Equation",
            "laminar-turbulent-flow": "Laminar & Turbulent Flow in Pipes",
        },
    },
    {
        "id": "gp-heat-transfer",
        "name": "Heat Transfer",
        "exams": ["gate_pi"],
        "subtopics": {
            "conduction-fins": "Conduction, Fins & Transient Heat Conduction",
            "convection-heat-exchangers": "Convection & Heat Exchangers",
            "radiation": "Thermal Radiation",
        },
    },
    {
        "id": "gp-casting",
        "name": "Casting",
        "exams": ["gate_pi"],
        "subtopics": {
            "patterns-moulding-gating": "Patterns, Moulding & Gating/Riser Design",
            "solidification-special-casting": "Solidification, Defects & Special Casting",
        },
    },
    {
        "id": "gp-metal-forming",
        "name": "Metal Forming",
        "exams": ["gate_pi"],
        "subtopics": {
            "bulk-metal-forming": "Rolling, Forging, Extrusion & Drawing",
            "sheet-metal-forming": "Sheet Metal Forming Processes",
            "powder-metallurgy-polymers": "Powder Metallurgy & Polymer Processing",
        },
    },
    {
        "id": "gp-joining-of-materials",
        "name": "Joining of Materials",
        "exams": ["gate_pi"],
        "subtopics": {
            "fusion-solid-state-welding": "Arc, Gas, Resistance & Solid-State Welding",
            "brazing-soldering-defects": "Brazing, Soldering & Weld Inspection",
        },
    },
    {
        "id": "gp-machine-tools-machining",
        "name": "Machine Tools and Machining",
        "exams": ["gate_pi"],
        "subtopics": {
            "metal-cutting-mechanics": "Metal Cutting Mechanics & Tool Life",
            "machining-machine-tools": "Machining Operations & Machine Tools",
            "non-traditional-cnc-cim": "Non-Traditional Machining, CNC & CIM",
        },
    },
    {
        "id": "gp-metrology-inspection",
        "name": "Metrology and Inspection",
        "exams": ["gate_pi"],
        "subtopics": {
            "limits-fits-tolerances": "Limits, Fits & Tolerances",
            "precision-measurement-gdt": "Comparators, Interferometry, Surface Finish & GD&T",
        },
    },
    {
        "id": "gp-quality-reliability",
        "name": "Quality and Reliability",
        "exams": ["gate_pi"],
        "subtopics": {
            "sqc-control-charts": "Statistical Quality Control & Control Charts",
            "acceptance-sampling-reliability": "Acceptance Sampling, Six Sigma & Reliability",
        },
    },
    {
        "id": "gp-industrial-engineering",
        "name": "Industrial Engineering & Operations Research",
        "exams": ["gate_pi"],
        "subtopics": {
            "forecasting-inventory-control": "Forecasting, Inventory Control & MRP",
            "work-study-facility-layout": "Work Study, Line Balancing & Facility Design",
            "linear-programming-queuing": "Linear Programming, Transportation & Queuing",
            "pert-cpm-scheduling": "PERT/CPM & Production Scheduling",
            "engineering-economy-costing": "Engineering Economy & Costing",
        },
    },
    {
        "id": "gate_pi-unsorted",
        "name": "GATE PI (chapters to be tagged)",
        "exams": ["gate_pi"],
        "subtopics": {"all": "All questions"},
    },
]

SYLLABUS_META = {
    "gate_in": {
        "short": "GATE IN",
        "source": "GATE 2026/2027 IN syllabus & ExamSIDE gate-in",
        "core_subject": "in",
        "core_name": "Instrumentation Engineering",
        "core_chapters": [c["id"] for c in IN_CHAPTERS],
    },
    "gate_pi": {
        "short": "GATE PI",
        "source": "GATE 2026/2027 PI syllabus & ExamSIDE gate-pi",
        "core_subject": "pi",
        "core_name": "Production & Industrial Engineering",
        "core_chapters": [c["id"] for c in PI_CHAPTERS],
    },
}


def upsert_subject(subjects, subj_id, subj_name, chapters):
    subj = next((s for s in subjects if s["id"] == subj_id), None)
    if subj is None:
        subj = {"id": subj_id, "name": subj_name, "chapters": []}
        subjects.append(subj)
    else:
        subj["name"] = subj_name
    ch_map = {c["id"]: c for c in subj["chapters"]}
    for ch in chapters:
        if ch["id"] not in ch_map:
            subj["chapters"].append(ch)
            ch_map[ch["id"]] = ch
        else:
            existing = ch_map[ch["id"]]
            for ex in ch["exams"]:
                if ex not in existing["exams"]:
                    existing["exams"].append(ex)
            for sk, sv in ch["subtopics"].items():
                existing["subtopics"].setdefault(sk, sv)


def apply(T):
    subj_map = {s["id"]: s for s in T["subjects"]}

    # 1. Reuse shared General Aptitude chapters & add unsorted apt chapters
    apt_ch = {c["id"]: c for c in subj_map["apt"]["chapters"]}
    for exam in EXAMS:
        for cid in SHARED_APT_CHAPTERS:
            if exam not in apt_ch[cid]["exams"]:
                apt_ch[cid]["exams"].append(exam)
        unsorted_id = f"{exam}-unsorted"
        if unsorted_id not in apt_ch:
            short = SYLLABUS_META[exam]["short"]
            new_ch = {
                "id": unsorted_id,
                "name": f"{short} (chapters to be tagged)",
                "exams": [exam],
                "subtopics": {"all": "All questions"},
            }
            subj_map["apt"]["chapters"].append(new_ch)
            apt_ch[unsorted_id] = new_ch

    # 2. Upsert branch-specific subjects & chapters
    upsert_subject(T["subjects"], "in", "Instrumentation Engineering", IN_CHAPTERS)
    upsert_subject(T["subjects"], "pi", "Production & Industrial Engineering", PI_CHAPTERS)

    # 3. Register exams & exam_syllabus
    for exam, label in EXAMS.items():
        T["exams"][exam] = label
        meta = SYLLABUS_META[exam]
        T["exam_syllabus"][exam] = {
            "short": meta["short"],
            "source": meta["source"],
            "sections": [
                {
                    "id": "ga",
                    "name": "General Aptitude",
                    "chapters": [
                        *(f"apt/{c}" for c in SHARED_APT_CHAPTERS),
                        f"apt/{exam}-unsorted",
                    ],
                },
                {
                    "id": "core",
                    "name": meta["core_name"],
                    "chapters": [
                        f"{meta['core_subject']}/{cid}" for cid in meta["core_chapters"]
                    ],
                },
            ],
        }


if __name__ == "__main__":
    T = json.loads(TAXO.read_text())
    apply(T)
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
    for exam in EXAMS:
        secs = T["exam_syllabus"][exam]["sections"]
        total = sum(len(s["chapters"]) for s in secs)
        print(f"Added {exam}: {len(secs)} sections, {total} total chapters ({len(secs[0]['chapters'])} GA + {len(secs[1]['chapters'])} core)")
