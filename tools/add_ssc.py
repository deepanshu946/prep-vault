#!/usr/bin/env python3
"""Add the six SSC exams (CGL, CHSL, CPO, GD, JE, MTS) to content/taxonomy.json (idempotent).

Syllabus source: the official SSC notices (CGL/CHSL/CPO/GD/MTS/JE 2025-26 "Scheme of Examination and Syllabus": reasoning topics, quantitative
topics, English, General Awareness) already summarised in content/exams/ssc_*.json (syllabus + pattern); JE engineering units are copied from
content/exams/ssc_je.json (SSC JE notice, Paper-II Parts A/B/C). SSC publishes only broad headings, so chapters = those headings split the way the
SSC preparation sources the bank comes from (Examveda / EduRev / IndiaBIX topic pages) split them.
Subjects: ssc-rea, ssc-qa, ssc-eng, ssc-gs, ssc-cs (Computer Knowledge), ssc-stat (CGL Paper-II), ssc-fin (CGL Paper-III), ssc-ce / ssc-ee / ssc-me (JE Paper-II).
A chapter's `exams` list = the SSC exams whose syllabus contains it; a bank question is tagged for exactly those exams (tools/webbank.py).
    python3 tools/add_ssc.py
"""
import json, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
ALL = ["ssc_cgl", "ssc_chsl", "ssc_cpo", "ssc_gd", "ssc_je", "ssc_mts"]
NO_JE = [e for e in ALL if e != "ssc_je"]
NO_TRIG = ["ssc_cgl", "ssc_chsl", "ssc_cpo"]  # GD / MTS matriculation-level maths has no trigonometry
SHORT = {"ssc_cgl": "SSC CGL", "ssc_chsl": "SSC CHSL", "ssc_cpo": "SSC CPO", "ssc_gd": "SSC GD", "ssc_je": "SSC JE", "ssc_mts": "SSC MTS"}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


def ch(name, subs, exams=None, cid=None):
    return {"id": cid or slug(name), "name": name, "exams": exams, "subtopics": {slug(s): s for s in subs}}


REASONING = [
    ch("Analogy", ["Word analogy", "Number analogy", "Letter analogy", "Figure analogy"]),
    ch("Classification (Odd One Out)", ["Word classification", "Number classification", "Letter classification", "Figure classification"], cid="classification"),
    ch("Series", ["Number series", "Alphabet series", "Letter-number series", "Missing number", "Missing character"]),
    ch("Coding-Decoding", ["Letter coding", "Number coding", "Symbol coding", "Substitution", "Input-output", "Coded inequalities"]),
    ch("Blood Relations", ["Blood relation statements", "Family tree", "Coded relations"]),
    ch("Direction and Distance", ["Direction sense", "Shortest distance", "Shadow problems"], cid="direction-distance"),
    ch("Ranking and Order", ["Ranking", "Position from both ends", "Logical order of words", "Alphabetical order"], cid="ranking-order"),
    ch("Seating Arrangement and Puzzles", ["Linear arrangement", "Circular arrangement", "Floor and box puzzles", "Scheduling puzzles", "Comparison puzzles"], cid="seating-puzzles"),
    ch("Venn Diagrams", ["Relationship diagrams", "Counting with Venn diagrams"]),
    ch("Syllogism", ["Statements and conclusions (Venn method)", "Either-or conclusions", "Possibility"]),
    ch("Statement and Conclusion", ["Statement and conclusion", "Statement and assumption", "Statement and argument", "Course of action", "Cause and effect", "Inferences", "Assertion and reason"], cid="statement-conclusion"),
    ch("Mathematical Operations", ["Symbol interchange", "Arithmetic reasoning", "Equation based", "Number puzzles"]),
    ch("Clock and Calendar", ["Clock angles", "Clock time problems", "Calendar day problems"]),
    ch("Dice and Cubes", ["Dice", "Cube painting and cutting", "Cube counting"], cid="dice-cubes"),
    ch("Counting Figures and Embedded Figures", ["Counting triangles / squares", "Embedded figure", "Hidden figure"], cid="counting-embedded"),
    ch("Mirror and Water Images", ["Mirror image", "Water image", "Image of a clock"], cid="mirror-water-images"),
    ch("Paper Folding and Cutting", ["Paper folding", "Paper cutting", "Punched hole"], cid="paper-folding"),
    ch("Figure Series and Patterns", ["Figure series", "Pattern completion", "Figure formation and analysis", "Figure matrix", "Grouping of identical figures", "Rule detection", "Dot situation"], cid="figure-patterns"),
    ch("Word Formation and Dictionary Order", ["Word formation", "Dictionary order", "Letter arrangement"], cid="word-formation"),
    ch("Data Sufficiency (Reasoning)", ["Data sufficiency"], cid="data-sufficiency"),
    ch("Logical Reasoning (Mixed)", ["Critical reasoning", "Decision making", "Logical deduction", "Verbal reasoning", "Mixed reasoning"], cid="logical-reasoning"),
]

QUANT = [
    ch("Number System", ["Divisibility", "Remainders", "Unit digit", "Factors and primes", "Digit problems", "Problems on numbers"]),
    ch("Simplification and Approximation", ["BODMAS", "Fractions and decimals", "Approximation", "Square and cube roots", "Recurring decimals"]),
    ch("Surds, Indices and Logarithms", ["Indices", "Surds", "Logarithms"], NO_TRIG),
    ch("HCF and LCM", ["HCF and LCM", "Word problems on HCF/LCM"], cid="hcf-lcm"),
    ch("Percentage", ["Basic percentage", "Population and depreciation", "Successive change", "Election and result problems"]),
    ch("Ratio and Proportion", ["Ratio", "Proportion", "Variation", "Unitary method"]),
    ch("Average", ["Simple average", "Weighted average", "Change in average"]),
    ch("Profit, Loss and Discount", ["Profit and loss", "Discount", "Successive discount", "Marked price", "Dishonest dealings"], cid="profit-loss-discount"),
    ch("Simple and Compound Interest", ["Simple interest", "Compound interest", "Difference between CI and SI", "Instalments"], cid="interest"),
    ch("Time and Work", ["Work and efficiency", "Pipes and cisterns", "Wages", "Chain rule"]),
    ch("Time, Speed and Distance", ["Speed and distance", "Trains", "Boats and streams", "Races and circular tracks", "Relative speed"], cid="time-speed-distance"),
    ch("Mixture and Alligation", ["Alligation", "Mixtures", "Replacement"], cid="mixture-alligation"),
    ch("Partnership", ["Partnership", "Sharing of profit"]),
    ch("Ages", ["Present age", "Ratio of ages"]),
    ch("Algebra", ["Identities", "Linear equations", "Quadratic equations", "Inequalities", "Polynomials", "Progressions"]),
    ch("Geometry", ["Lines and angles", "Triangles", "Circles", "Quadrilaterals and polygons", "Coordinate geometry", "Centres of a triangle"]),
    ch("Mensuration 2D", ["Triangle and quadrilateral areas", "Circle and sector", "Perimeter", "Paths and costing"], cid="mensuration-2d"),
    ch("Mensuration 3D", ["Cube and cuboid", "Cylinder", "Cone", "Sphere and hemisphere", "Prism and pyramid"], cid="mensuration-3d"),
    ch("Trigonometry", ["Ratios and identities", "Values and complementary angles", "Equations"], NO_TRIG),
    ch("Heights and Distances", ["Angle of elevation", "Angle of depression"], NO_TRIG),
    ch("Data Interpretation", ["Table", "Bar chart", "Line chart", "Pie chart", "Mixed charts", "Histogram and frequency polygon"], cid="data-interpretation"),
    ch("Statistics and Probability", ["Mean, median, mode", "Probability", "Permutation and combination"], cid="statistics-probability"),
]
for c in QUANT:
    c["exams"] = c["exams"] or NO_JE

ENGLISH = [
    ch("Reading Comprehension and Cloze", ["Factual passage", "Narrative passage", "Inference", "Vocabulary in context", "Cloze test"], cid="reading-comprehension"),
    ch("Error Spotting", ["Subject-verb agreement", "Tenses", "Articles", "Prepositions", "Pronouns", "No error"]),
    ch("Sentence Improvement", ["Phrase replacement", "Sentence correction", "Sentence transformation", "Selecting the correct sentence"]),
    ch("Fill in the Blanks", ["Single blank", "Double blank", "Prepositions", "Words and usage"]),
    ch("Grammar", ["Tenses", "Articles", "Prepositions", "Pronouns", "Adjectives and adverbs", "Verbs and modals", "Nouns", "Conjunctions", "Subject-verb agreement"]),
    ch("Active and Passive Voice", ["Simple tenses", "Perfect and continuous tenses", "Modals and imperatives", "Interrogative sentences"], cid="active-passive"),
    ch("Direct and Indirect Speech", ["Statements", "Questions and commands", "Exclamations"], cid="direct-indirect"),
    ch("Synonyms", ["Synonyms"]),
    ch("Antonyms", ["Antonyms"]),
    ch("One Word Substitution", ["One word substitution"], cid="one-word-substitution"),
    ch("Idioms and Phrases", ["Idioms", "Phrasal verbs", "Proverbs"], cid="idioms-phrases"),
    ch("Spelling", ["Correct spelling", "Misspelt word"]),
    ch("Para Jumbles and Sentence Arrangement", ["Para jumbles", "Rearrangement of sentences", "Sentence ordering"], cid="para-jumbles"),
    ch("Vocabulary", ["Homonyms and homophones", "Paronyms", "Word usage", "Foreign phrases"]),
]
for c in ENGLISH:
    c["exams"] = NO_JE

GENERAL_AWARENESS = [
    ch("Ancient and Early Medieval History", ["Indus Valley", "Vedic period", "Mahajanapadas and Mauryas", "Post-Mauryan and Gupta period", "Buddhism and Jainism", "Sangam and South India"], cid="history-ancient"),
    ch("Medieval History", ["Delhi Sultanate", "Mughal Empire", "Vijayanagara and Bahmani", "Bhakti and Sufi movements", "Marathas"], cid="history-medieval"),
    ch("Modern History and Freedom Struggle", ["European arrival", "Revolt of 1857", "Reform movements", "Indian National Congress", "Gandhian era", "Constitutional developments"], cid="history-modern"),
    ch("Art, Culture and Literature", ["Dance and music", "Painting and architecture", "Festivals and fairs", "Books and authors", "UNESCO world heritage", "Languages and literature"], cid="art-culture"),
    ch("Indian Geography", ["Physiography", "Rivers and drainage", "Climate and monsoon", "Soils and vegetation", "Agriculture and resources", "Transport and industries"], cid="geography-india"),
    ch("World Geography", ["Earth and universe", "Geomorphology", "Climatology", "Oceanography", "Continents and countries", "Maps and time"], cid="geography-world"),
    ch("Polity and Constitution", ["Making of the Constitution", "Preamble", "Fundamental rights and duties", "Directive principles", "Parliament", "President and Governor", "Judiciary", "Local government", "Constitutional bodies", "Amendments"], cid="polity"),
    ch("Indian Economy", ["Basic concepts", "National income", "Banking and money", "Budget and taxation", "Planning and NITI Aayog", "Poverty and unemployment", "Agriculture and industry", "Inflation"], cid="economy"),
    ch("Physics", ["Mechanics", "Heat", "Light", "Sound", "Electricity and magnetism", "Modern physics", "Units and measurements"]),
    ch("Chemistry", ["Atomic structure", "Acids, bases and salts", "Metals and non-metals", "Carbon compounds", "Chemical reactions", "Everyday chemistry"]),
    ch("Biology", ["Human body and diseases", "Nutrition and vitamins", "Plant biology", "Cell and genetics", "Animal kingdom", "Biotechnology"]),
    ch("Environment and Ecology", ["Ecosystem", "Biodiversity", "Pollution", "Climate change", "Environmental acts and conventions", "Wildlife and conservation"], cid="environment"),
    ch("Science and Technology", ["Space programme", "Defence", "Nuclear programme", "Information technology", "Inventions and discoveries"], cid="science-technology"),
    ch("Static GK", ["First in India / world", "Awards and honours", "Sports", "Important days and dates", "Countries, capitals and currencies", "Organisations and headquarters", "Sobriquets and epithets", "Abbreviations", "National symbols", "Books and authors"], cid="static-gk"),
    ch("Current Affairs and Schemes", ["Government schemes", "Appointments", "Summits and agreements", "Reports and indices", "Recent events"], cid="current-affairs"),
]
for c in GENERAL_AWARENESS:
    c["exams"] = ALL

COMPUTER = [
    ch("Computer Basics and Hardware", ["Introduction and generations", "Input and output devices", "CPU and architecture", "Memory and storage", "Number systems and data representation"], cid="basics-hardware"),
    ch("Software and Operating Systems", ["System and application software", "Operating system", "Windows", "Programming concepts and languages"], cid="software-os"),
    ch("MS Office and Shortcuts", ["MS Word", "MS Excel", "MS PowerPoint", "Keyboard shortcuts"], cid="ms-office"),
    ch("Internet and E-mail", ["Browsers and web", "E-mail", "Internet services", "Search engines"], cid="internet-email"),
    ch("Networking and Cyber Security", ["Networks and topologies", "Protocols", "Viruses and malware", "Cyber security and crimes", "Cryptography"], cid="networking-security"),
    ch("Database and Abbreviations", ["Database concepts", "Computer abbreviations", "Emerging technology"], cid="database-abbreviations"),
]
for c in COMPUTER:
    c["exams"] = ["ssc_cgl", "ssc_chsl"]

STATS = [  # SSC CGL Tier-II Paper-II (Statistics), graduation level - official syllabus headings
    ch("Collection, Classification and Presentation of Data", ["Frequency distributions", "Graphs and diagrams", "Sampling vs census"], cid="data-presentation"),
    ch("Measures of Central Tendency", ["Mean", "Median", "Mode", "Combined and weighted means"], cid="central-tendency"),
    ch("Measures of Dispersion", ["Range and quartile deviation", "Standard deviation and variance", "Coefficient of variation"], cid="dispersion"),
    ch("Moments, Skewness and Kurtosis", ["Moments", "Skewness", "Kurtosis"], cid="moments-skewness"),
    ch("Correlation and Regression", ["Correlation", "Rank correlation", "Regression lines"], cid="correlation-regression"),
    ch("Probability Theory", ["Probability", "Conditional probability and Bayes", "Random variables and expectation", "Distributions"], cid="probability-theory"),
    ch("Sampling Theory and Inference", ["Sampling methods", "Sampling distributions", "Estimation", "Hypothesis tests", "Analysis of variance"], cid="sampling-inference"),
    ch("Index Numbers and Time Series", ["Index numbers", "Time series analysis"], cid="index-time-series"),
]
for c in STATS:
    c["exams"] = ["ssc_cgl"]

FIN = [  # SSC CGL Tier-II Paper-III (AAO / AAO Accounts): Part A Finance and Accounts, Part B Economics and Governance - official syllabus headings
    ch("Fundamentals of Accounting", ["Accounting concepts and principles", "Journal, ledger and trial balance", "Final accounts and adjustments", "Depreciation and bills of exchange", "Bank reconciliation and rectification"], cid="accounting-fundamentals"),
    ch("Company and Partnership Accounts", ["Partnership accounts", "Shares and debentures", "Company final accounts", "Cash flow and ratio analysis"], cid="company-accounts"),
    ch("Cost and Management Accounting", ["Cost sheet and elements of cost", "Marginal costing and break-even", "Budgetary control", "Standard costing and variances"], cid="cost-management-accounting"),
    ch("Auditing, GST and Income Tax", ["Auditing", "GST", "Income tax", "Corporate tax"], cid="auditing-taxation"),
    ch("Financial Management, Banking and Insurance", ["Financial management", "Banking and financial institutions", "Insurance", "Capital markets"], cid="financial-management"),
    ch("Economics: Micro, Macro and Public Finance", ["Demand and supply", "Market structures", "National income and macro concepts", "Money and banking", "Public finance and budget", "International trade", "Development and governance"], cid="economics-public-finance"),
]
for c in FIN:
    c["exams"] = ["ssc_cgl"]

# JE Paper-II units: content/exams/ssc_je.json syllabus (SSC JE notice), grouped into the way the preparation sources file them
CIVIL = [
    ch("Building Materials and Construction", ["Bricks and stones", "Cement and mortar", "Timber, paints and misc.", "Construction management"], cid="building-materials"),
    ch("Concrete Technology and RCC", ["Concrete properties", "Mix design", "RCC design", "Prestressed concrete"], cid="concrete-rcc"),
    ch("Steel Structures", ["Connections", "Tension and compression members", "Beams and plate girders"]),
    ch("Engineering Mechanics and Strength of Materials", ["Statics", "Stress and strain", "Bending and shear", "Torsion and columns", "Deflection"], cid="mechanics-som"),
    ch("Structural Analysis", ["Determinate structures", "Indeterminate structures", "Influence lines", "Arches and cables"], cid="structural-analysis"),
    ch("Estimating, Costing and Valuation", ["Quantity estimation", "Rate analysis", "Valuation", "Specifications"], cid="estimating-costing"),
    ch("Surveying", ["Chain and compass", "Levelling", "Theodolite and traversing", "Curves", "Tacheometry and GPS"]),
    ch("Soil Mechanics and Foundation", ["Soil properties", "Compaction and consolidation", "Shear strength", "Bearing capacity", "Earth pressure"], cid="soil-mechanics"),
    ch("Fluid Mechanics and Hydraulics", ["Fluid properties", "Fluid statics", "Flow through pipes", "Open channel flow", "Hydraulic machines"], cid="fluid-hydraulics"),
    ch("Hydrology and Irrigation", ["Rainfall and runoff", "Irrigation methods", "Canals and dams", "Water requirement of crops"], cid="hydrology-irrigation"),
    ch("Environmental Engineering", ["Water quality and treatment", "Wastewater treatment", "Air pollution", "Solid waste"], cid="environmental"),
    ch("Transportation Engineering", ["Highway geometrics", "Pavements", "Traffic engineering", "Railways", "Airports and docks"], cid="transportation"),
]
for c in CIVIL:
    c["exams"] = ["ssc_je"]
ELECTRICAL = [
    ch("Basic Electrical Engineering", ["Ohm's law and networks", "Network theorems", "Capacitors and inductors", "Magnetic circuits"], cid="basic-electrical"),
    ch("AC Fundamentals", ["Single-phase AC", "Three-phase circuits", "Resonance", "Power and power factor"], cid="ac-fundamentals"),
    ch("Measurement and Instruments", ["Ammeters and voltmeters", "Wattmeters and energy meters", "Bridges", "Instrument transformers"], cid="measurements"),
    ch("Electrical Machines", ["DC machines", "Transformers", "Induction motors", "Synchronous machines", "Special machines"], cid="machines"),
    ch("Power Systems", ["Generation", "Transmission", "Distribution", "Protection and switchgear"], cid="power-systems"),
    ch("Utilization, Estimation and Costing", ["Illumination", "Electric heating and welding", "Electric traction", "Estimation and costing"], cid="utilization-estimation"),
    ch("Basic Electronics and Power Electronics", ["Diodes and transistors", "Amplifiers and op-amps", "Digital basics", "Thyristors and converters"], cid="electronics"),
]
for c in ELECTRICAL:
    c["exams"] = ["ssc_je"]
MECHANICAL = [
    ch("Engineering Mechanics and Strength of Materials", ["Statics and friction", "Stress and strain", "Bending and torsion", "Columns and springs"], cid="mechanics-som"),
    ch("Theory of Machines and Machine Design", ["Mechanisms", "Gears and cams", "Balancing and vibration", "Design of shafts, bolts and bearings"], cid="tom-design"),
    ch("Materials Science", ["Crystal structure", "Heat treatment", "Alloys", "Testing of materials"], cid="materials"),
    ch("Thermodynamics and Thermal Engineering", ["Laws of thermodynamics", "Air standard cycles", "IC engines", "Steam and boilers", "Refrigeration and air conditioning", "Compressors and turbines"], cid="thermal"),
    ch("Fluid Mechanics and Hydraulic Machinery", ["Fluid properties", "Flow measurement", "Pumps", "Turbines"], cid="fluid-machinery"),
    ch("Manufacturing and Production", ["Casting", "Welding", "Machining", "Metal forming", "Advanced manufacturing processes"], cid="manufacturing"),
    ch("Industrial Engineering and Metrology", ["Production planning", "Inventory control", "Work study", "Metrology and measurement"], cid="industrial-metrology"),
]
for c in MECHANICAL:
    c["exams"] = ["ssc_je"]

SUBJECTS = [  # id, name, chapters, per-exam section label
    ("ssc-rea", "SSC General Intelligence and Reasoning", REASONING, "Reasoning", ALL),
    ("ssc-qa", "SSC Quantitative Aptitude", QUANT, "Quantitative Aptitude", NO_JE),
    ("ssc-eng", "SSC English Language", ENGLISH, "English", NO_JE),
    ("ssc-gs", "SSC General Awareness", GENERAL_AWARENESS, "General Awareness", ALL),
    ("ssc-cs", "SSC Computer Knowledge", COMPUTER, "Computer Knowledge", ["ssc_cgl", "ssc_chsl"]),
    ("ssc-stat", "SSC Statistics (CGL Paper-II)", STATS, "Statistics (Paper-II)", ["ssc_cgl"]),
    ("ssc-fin", "SSC Finance and Economics (CGL Paper-III)", FIN, "Finance and Economics (Paper-III)", ["ssc_cgl"]),
    ("ssc-ce", "SSC JE Civil Engineering", CIVIL, "General Engineering: Civil", ["ssc_je"]),
    ("ssc-ee", "SSC JE Electrical Engineering", ELECTRICAL, "General Engineering: Electrical", ["ssc_je"]),
    ("ssc-me", "SSC JE Mechanical Engineering", MECHANICAL, "General Engineering: Mechanical", ["ssc_je"]),
]
for c in REASONING:
    c["exams"] = c["exams"] or ALL


def build():
    T = json.loads(TAXO.read_text())
    have = {s["id"]: s for s in T["subjects"]}
    for sid, name, chapters, _, _ in SUBJECTS:
        sub = {"id": sid, "name": name, "chapters": chapters}
        if sid in have:
            have[sid].update(sub)
        else:
            T["subjects"].append(sub)
    for e in ALL:
        secs = []
        for sid, _, chapters, label, exams in SUBJECTS:
            mine = [f"{sid}/{c['id']}" for c in chapters if e in c["exams"]]
            if mine:
                secs.append({"id": sid.removeprefix("ssc-"), "name": label, "chapters": mine})
        T["exams"][e] = {"ssc_cgl": "SSC CGL", "ssc_chsl": "SSC CHSL", "ssc_cpo": "SSC CPO", "ssc_gd": "SSC GD", "ssc_je": "SSC JE", "ssc_mts": "SSC MTS"}[e]
        T["exam_syllabus"][e] = {"short": SHORT[e], "source": "Official SSC notice (Scheme of Examination and Syllabus) for " + SHORT[e] + "; SSC lists only broad headings, so chapters split them the way SSC question sources do. See tools/add_ssc.py",
                                 "sections": secs}
        print(e, [(s["id"], len(s["chapters"])) for s in secs])
    import add_ib_acio, add_rrb  # IB ACIO and RRB exams share these chapters; the rebuild above reset their `exams`
    add_ib_acio.apply(T)
    add_rrb.apply(T)
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    build()
