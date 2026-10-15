#!/usr/bin/env python3
"""Add the seven civil-services / defence exams to content/taxonomy.json (idempotent):
UPSC CSE (Prelims), UPPSC PCS (Prelims), UPSC ESE (Stage-I objective), UPSC CDS, UPSC NDA & NA, CAPF (AC) Paper I, AFCAT (+ EKT).

Syllabus sources (official, downloaded into sources/syllabus/defence/): UPSC notices for NDA-II 2026 (Appendix I: Mathematics 8 units, GAT English + sections A-F with weightages),
CDS-II 2026 (English / General Knowledge / Elementary Mathematics, OTA has no Mathematics), CSE 2026 (Prelims Paper I + CSAT), ESE 2027 (Stage-I Paper I with its 10 topics, Paper II per discipline:
the objective Paper II covers the Main Paper I + II syllabus of Civil / Mechanical / Electrical / Electronics & Telecommunication), CAPF AC 2026 notice (content/exams/capf_ac.json).
UPSC states most GK syllabi as broad headings; subtopics below split them the way preparation sources split them. AFCAT publishes no topic-level syllabus: its EKT streams follow the IAF
brochure headings (Mechanical / Computer Science / Electrical & Electronics) and the standard engineering-degree topics. UPPSC PCS: Paper I = the UPSC list "with special reference to Uttar Pradesh".

Levels are kept apart as sections of one exam: CDS English + GK are common to IMA/INA/AFA/OTA but Elementary Mathematics is IMA/INA/AFA only; ESE Paper II is one section per discipline;
AFCAT has the four-part main paper plus an EKT section per stream. A chapter's `exams` list is DERIVED from the sections below (a question is tagged for every exam whose syllabus holds its chapter).
    python3 tools/add_defence.py
"""
import json, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
EXAMS = {"upsc_cse": ("UPSC Civil Services (CSE)", "UPSC CSE"), "uppsc_pcs": ("UPPSC PCS", "UPPSC PCS"), "upsc_ese": ("UPSC Engineering Services (ESE)", "UPSC ESE"),
         "cds": ("UPSC CDS", "CDS"), "nda": ("UPSC NDA & NA", "NDA"), "capf_ac": ("CAPF (AC)", "CAPF AC"), "afcat": ("AFCAT", "AFCAT")}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


def ch(name, subs, cid=None):
    return {"id": cid or slug(name), "name": name, "subtopics": {slug(s): s for s in subs}}


# ---------------------------------------------------------------- General Studies (UPSC level; shared by CSE, UPPSC, CAPF, CDS, NDA, AFCAT General Awareness)
HIS = [
    ch("Ancient India", ["Prehistory and Indus Valley", "Vedic age", "Mahajanapadas, Magadha and the Mauryas", "Post-Mauryan kingdoms and the Guptas", "Buddhism and Jainism", "Sangam age and South India"], "ancient-history"),
    ch("Medieval India", ["Early medieval kingdoms", "Delhi Sultanate", "Mughal Empire", "Vijayanagara, Bahmani and regional kingdoms", "Marathas", "Bhakti and Sufi movements", "Medieval society, economy and administration"], "medieval-history"),
    ch("Modern India and the Freedom Struggle", ["Advent of Europeans and British expansion", "British economic policies and administration", "Revolt of 1857", "Socio-religious reform movements", "Foundation of INC and the Moderates",
                                                  "Extremists, Swadeshi and Home Rule", "Gandhian era", "Revolutionary movements, INA and other streams", "Constitutional developments and Acts", "Independence, partition and integration of states",
                                                  "Personalities of the freedom struggle"], "modern-history"),
    ch("Art and Culture", ["Architecture", "Sculpture and pottery", "Painting", "Music", "Dance", "Theatre, puppetry and cinema", "Literature and languages", "Religion and philosophy", "Festivals, fairs and handicrafts", "UNESCO heritage sites and institutions"], "art-culture"),
    ch("World History", ["Renaissance and exploration", "American and French revolutions", "Industrial revolution and colonialism", "Russian revolution", "World wars and the inter-war period", "Cold War and decolonisation", "United Nations and world order"], "world-history"),
]
GEO = [
    ch("Physical Geography", ["Earth: shape, size, motions, latitudes and longitudes, time", "Rocks, weathering, earthquakes and volcanoes", "Landforms and geomorphology", "Atmosphere: composition, temperature, pressure and winds", "Cyclones, humidity and precipitation", "Climatic and natural regions", "Oceanography: currents, tides and relief"], "physical-geography"),
    ch("Indian Geography", ["Physiography", "Rivers and drainage", "Climate and monsoon", "Soils and natural vegetation", "Agriculture and irrigation", "Minerals and power resources", "Industries", "Transport, ports and trade routes", "Population, urbanisation and census"], "indian-geography"),
    ch("World Geography", ["Continents, countries and capitals", "Mountains, rivers, lakes and deserts", "Regional geography", "Economic geography and resources", "Straits, canals and ports", "Maps and places in the news"], "world-geography"),
]
POL = [
    ch("Constitution and its Features", ["Historical background and Constituent Assembly", "Preamble and basic structure", "Salient features, schedules and parts", "Citizenship"], "constitution"),
    ch("Fundamental Rights, DPSP and Duties", ["Fundamental rights", "Directive principles", "Fundamental duties", "Writs"], "rights-dpsp"),
    ch("Union Government", ["President and Vice-President", "Prime Minister and Council of Ministers", "Parliament and its committees", "Legislative procedure and budget"], "union-government"),
    ch("State Government and Local Bodies", ["Governor, Chief Minister and Legislature", "Panchayati Raj", "Municipalities", "Union territories and special areas", "Co-operatives and community development"], "state-local-government"),
    ch("Judiciary", ["Supreme Court", "High Courts and subordinate courts", "Judicial review, PIL and tribunals", "Judicial reforms"], "judiciary"),
    ch("Constitutional, Statutory and Quasi-judicial Bodies", ["Election Commission", "UPSC and State PSCs", "CAG and Finance Commission", "NITI Aayog and NHRC", "Other statutory bodies"], "constitutional-bodies"),
    ch("Federalism, Emergency and Amendments", ["Centre-state relations", "Emergency provisions", "Amendment procedure", "Important amendments"], "federalism-amendments"),
    ch("Political System, Governance and Rights Issues", ["Political parties and elections", "Pressure groups", "E-governance, RTI and citizen charters", "Public policy and welfare schemes", "Human rights and rights issues"], "governance-rights"),
]
ECO = [
    ch("Basic Concepts, Planning and Reforms", ["Basic economic concepts and sectors", "Five Year Plans and NITI Aayog", "Economic reforms since 1991", "Mixed economy and planning models"], "economy-basics-planning"),
    ch("National Income and Growth", ["GDP, GNP and measurement", "Growth and development indicators", "Business cycles"], "national-income-growth"),
    ch("Money, Banking and Inflation", ["RBI and monetary policy", "Commercial banks, NBFCs and payments", "Capital market and insurance", "Inflation and price indices"], "money-banking-inflation"),
    ch("Public Finance, Budget and Taxation", ["Budget and deficits", "Direct and indirect taxes, GST", "FRBM, subsidies and public debt", "Centre-state finances"], "public-finance"),
    ch("External Sector and Trade", ["Balance of payments and forex", "FDI and FPI", "WTO, IMF, World Bank and other bodies", "Foreign trade policy"], "external-sector"),
    ch("Agriculture, Industry and Infrastructure", ["Agriculture, MSP and food security", "Land reforms", "Industrial policy and MSMEs", "Infrastructure and energy", "Co-operatives"], "agri-industry-infra"),
    ch("Poverty, Unemployment and Inclusion", ["Poverty and its measurement", "Unemployment and employment schemes", "Financial and social inclusion"], "poverty-inclusion"),
    ch("Social Sector, Demographics and Sustainable Development", ["Population and demographics", "Health", "Education", "Women, children and welfare schemes", "SDGs and human development"], "social-sector"),
]
ENV = [
    ch("Ecology and Ecosystems", ["Ecosystem structure and functions", "Food chains, energy flow and cycles", "Biomes and succession", "Ecological concepts"], "ecology"),
    ch("Biodiversity and Conservation", ["Biodiversity hotspots and endemism", "Protected areas and conservation programmes", "Threatened species and IUCN lists", "Invasive species and wildlife issues"], "biodiversity"),
    ch("Pollution and Waste Management", ["Air pollution", "Water pollution", "Soil, noise and radioactive pollution", "Solid and e-waste management"], "pollution"),
    ch("Climate Change and International Conventions", ["Greenhouse gases and global warming", "UNFCCC, Kyoto and Paris Agreement", "Ozone depletion and Montreal Protocol", "Other conventions and bodies", "Renewable energy"], "climate-change"),
    ch("Environmental Laws and Institutions", ["Environment Protection Act and EIA", "Wildlife and Forest laws", "NGT and regulatory bodies", "Schemes and missions"], "env-laws"),
]
SCI = [
    ch("Physics", ["Properties of matter, density and pressure", "Motion, force and Newton's laws", "Work, power, energy and gravitation", "Heat and temperature", "Sound and waves", "Light: reflection, refraction, mirrors, lenses and eye", "Magnetism", "Static and current electricity", "Modern physics and X-rays", "Working of everyday devices", "Units and measurements"], "physics"),
    ch("Chemistry", ["Physical and chemical changes", "Elements, mixtures and compounds", "Atomic structure and valency", "Acids, bases and salts", "Metals and non-metals", "Carbon and its compounds", "Air, water and common gases", "Oxidation and reduction", "Fertilisers, soap, glass, cement and other materials", "Periodic table"], "chemistry"),
    ch("Biology and Human Health", ["Living and non-living, cell and tissues", "Plant and animal kingdoms", "Growth and reproduction", "Human body and organ systems", "Food, nutrition and balanced diet", "Diseases, epidemics and immunity", "Genetics and evolution", "Biotechnology"], "biology"),
    ch("Astronomy and Space", ["Solar system, comets, meteors and eclipses", "Stars and the universe", "Indian and world space programmes"], "astronomy-space"),
    ch("Science and Technology Developments", ["Defence technology and missiles", "Nuclear science and energy", "Information and communication technology", "Biotechnology, nanotechnology and emerging tech", "Achievements of eminent scientists", "Indian research institutions and missions"], "science-technology"),
]
CUR = [
    ch("National Current Affairs", ["Government schemes and missions", "Policies, bills and acts", "Reports and indices", "Appointments and institutions", "Summits and events in India"], "national-affairs"),
    ch("International Affairs and Relations", ["International organisations and groupings", "Summits and agreements", "India's neighbours and bilateral relations", "Conflicts and global issues"], "international-affairs"),
    ch("Awards, Sports and Personalities", ["Awards and honours", "Sports events and trophies", "Prominent personalities", "Books and authors", "Culture, music and arts in the news"], "awards-sports"),
    ch("Defence and Internal Security", ["Armed forces, ranks and commands", "Military exercises and operations", "Weapons, missiles and platforms", "Defence acquisition and organisations", "Internal security, border management and terrorism", "Regional and international security issues"], "defence-security"),
    ch("Static General Knowledge", ["Firsts in India and the world", "Important days and dates", "Capitals, currencies and countries", "Organisations and headquarters", "Abbreviations", "National symbols and miscellany"], "static-gk"),
]
UP = [
    ch("Uttar Pradesh: History and Culture", ["Ancient and medieval Uttar Pradesh", "UP in the freedom struggle", "Art, architecture, music and folk culture", "Fairs, festivals, languages and literature", "Personalities of Uttar Pradesh"], "up-history-culture"),
    ch("Uttar Pradesh: Geography", ["Physiography and regions", "Rivers and drainage", "Climate, soils and vegetation", "Agriculture and irrigation", "Minerals, industry and transport", "Districts, population and census"], "up-geography"),
    ch("Uttar Pradesh: Polity and Administration", ["Government and legislature", "Local self-government", "Commissions, boards and institutions", "Welfare schemes and public policy"], "up-polity-administration"),
    ch("Uttar Pradesh: Economy and Development", ["State budget and finance", "Agriculture and allied sectors", "Industry, ODOP and MSMEs", "Infrastructure, energy and expressways", "Social sector and human development"], "up-economy"),
    ch("Uttar Pradesh: Current Affairs", ["State schemes and policies", "State events and appointments", "Awards, sports and personalities"], "up-current-affairs"),
]
# ---------------------------------------------------------------- CSAT (UPSC / UPPSC Paper II); CAPF Paper I "General Mental Ability" reuses the reasoning / numeracy chapters
CSAT = [
    ch("Reading Comprehension", ["Main idea and theme", "Inference and implication", "Assumptions and arguments in passages", "Tone, vocabulary and author's view", "Passage-based questions (long passages)"], "comprehension"),
    ch("Logical Reasoning and Analytical Ability", ["Syllogism", "Statements and conclusions", "Statements and assumptions / arguments", "Venn diagrams and sets", "Cause and effect, strengthening and weakening", "Logical deduction and consistency"], "logical-reasoning"),
    ch("Analytical Reasoning: Arrangements and Puzzles", ["Seating and linear arrangement", "Circular and floor arrangements", "Scheduling and selection puzzles", "Truth-teller / liar puzzles", "Grouping and distribution"], "arrangements-puzzles"),
    ch("General Mental Ability", ["Number and letter series", "Analogy and classification", "Coding-decoding", "Blood relations", "Direction sense", "Ranking and order", "Clocks, calendars and dates", "Dice, cubes and counting figures"], "mental-ability"),
    ch("Decision Making and Problem Solving", ["Administrative case studies", "Ethical dilemmas and judgment", "Choosing the best course of action"], "decision-making"),
    ch("Interpersonal Skills and Communication", ["Workplace and team situations", "Communication skills", "Conflict handling and empathy"], "interpersonal"),
    ch("Basic Numeracy", ["Number system and divisibility", "Percentage, ratio and proportion", "Average, mixture and alligation", "Time, work and wages", "Time, speed and distance", "Profit, loss and interest", "Algebra and equations", "Geometry and mensuration", "Permutation, combination and probability"], "numeracy"),
    ch("Data Interpretation and Sufficiency", ["Tables", "Bar and line graphs", "Pie charts and mixed data", "Data sufficiency", "Orders of magnitude"], "data-interpretation"),
]
# ---------------------------------------------------------------- Reasoning for AFCAT (Reasoning and Military Aptitude) and CAPF Paper I (General Mental Ability)
REA = [
    ch("Verbal Reasoning", ["Analogy", "Classification (odd one out)", "Number, letter and alphabet series", "Coding-decoding", "Blood relations", "Direction and distance", "Ranking and order", "Seating arrangement and puzzles", "Syllogism and Venn diagrams", "Statement and conclusion", "Mathematical operations", "Clock and calendar"], "verbal-reasoning"),
    ch("Non-verbal Reasoning", ["Figure series and patterns", "Odd figure out", "Analogy and classification of figures", "Mirror and water images", "Paper folding and cutting", "Embedded and hidden figures", "Counting figures", "Dice and cubes"], "non-verbal-reasoning"),
    ch("Spatial Ability and Military Aptitude", ["Spatial orientation and 3-D visualisation", "Pattern completion", "Rotation and reflection", "Picture perception", "Officer-intelligence-rating style questions"], "spatial-military"),
]
# ---------------------------------------------------------------- English (NDA Part A, CDS English, AFCAT Verbal Ability)
ENG = [
    ch("Reading Comprehension and Cloze", ["Factual passage", "Narrative passage", "Inference and vocabulary in context", "Cloze test", "Cohesion in extended text"], "reading-comprehension"),
    ch("Error Spotting and Sentence Correction", ["Subject-verb agreement", "Tenses", "Articles and determiners", "Prepositions", "Pronouns", "Sentence improvement", "No error"], "error-spotting"),
    ch("Grammar and Usage", ["Tenses and verbs", "Modals", "Adjectives, adverbs and comparison", "Nouns and pronouns", "Conjunctions", "Question tags and sentence types", "Conditionals and subjunctive"], "grammar"),
    ch("Fill in the Blanks", ["Single blank", "Double blank", "Prepositions and articles", "Word usage"], "fill-blanks"),
    ch("Active and Passive Voice", ["Simple tenses", "Perfect and continuous tenses", "Modals and imperatives", "Interrogative sentences"], "active-passive"),
    ch("Direct and Indirect Speech", ["Statements", "Questions and commands", "Exclamations"], "direct-indirect"),
    ch("Synonyms and Antonyms", ["Synonyms", "Antonyms", "Words in context"], "synonyms-antonyms"),
    ch("One Word Substitution", ["One word substitution"], "one-word-substitution"),
    ch("Idioms and Phrases", ["Idioms", "Phrasal verbs", "Proverbs"], "idioms-phrases"),
    ch("Spelling and Vocabulary", ["Correct spelling", "Homonyms and homophones", "Paronyms and confusables", "Foreign words and phrases"], "spelling-vocabulary"),
    ch("Para Jumbles and Sentence Arrangement", ["Para jumbles", "Sentence ordering", "Rearrangement of sentences"], "para-jumbles"),
]
# ---------------------------------------------------------------- Mathematics
CDSM = [  # official CDS Elementary Mathematics (Code 13): Arithmetic, Algebra, Trigonometry, Geometry, Mensuration, Statistics
    ch("Number System", ["Natural numbers, integers, rationals and reals", "Fundamental operations, square roots and decimals", "Surds and indices", "Simplification"], "number-system"),
    ch("Elementary Number Theory", ["Division algorithm, primes and composites", "Tests of divisibility", "HCF and LCM, Euclidean algorithm", "Logarithms to base 10"], "number-theory"),
    ch("Arithmetic Applications", ["Unitary method, time and distance", "Time and work", "Percentages", "Simple and compound interest", "Profit and loss", "Ratio, proportion and variation", "Average, mixture and ages"], "arithmetic"),
    ch("Algebra", ["Basic operations, factors and remainder theorem", "Polynomials", "Quadratic equations and roots", "Simultaneous linear equations", "Linear inequations", "Set language and notation", "Rational expressions and identities", "Laws of indices"], "algebra"),
    ch("Trigonometry", ["Ratios and values at standard angles", "Simple identities", "Use of trigonometric tables", "Heights and distances"], "trigonometry"),
    ch("Geometry", ["Lines and angles", "Triangles: congruence and similarity", "Medians, altitudes and concurrence", "Parallelograms, rectangles and squares", "Circles, tangents and normals", "Loci"], "geometry"),
    ch("Mensuration", ["Areas of plane figures", "Composite figures (field book)", "Cuboid, cube, cylinder and cone", "Sphere and hemisphere"], "mensuration"),
    ch("Statistics", ["Collection and tabulation of data", "Histograms, polygons, bar and pie charts", "Mean, median and mode"], "statistics"),
]
NDAM = [  # official NDA Mathematics (Paper I) units 1-8
    ch("Algebra", ["Sets, relations and Venn diagrams", "Complex numbers", "Binary system", "Arithmetic, geometric and harmonic progressions", "Quadratic equations", "Linear inequations", "Permutation and combination", "Binomial theorem", "Logarithms"], "algebra"),
    ch("Matrices and Determinants", ["Types of matrices and operations", "Determinants and properties", "Adjoint and inverse", "Cramer's rule and matrix method"], "matrices-determinants"),
    ch("Trigonometry", ["Angles, degrees and radians", "Trigonometric ratios and identities", "Sum, difference, multiple and sub-multiple angles", "Inverse trigonometric functions", "Heights and distances", "Properties of triangles"], "trigonometry"),
    ch("Analytical Geometry of 2D and 3D", ["Straight lines", "Circle", "Parabola, ellipse and hyperbola", "Points and distances in 3-D", "Direction cosines and ratios", "Plane, line and sphere in 3-D"], "analytical-geometry"),
    ch("Differential Calculus", ["Functions: domain, range, composite and inverse", "Limits and continuity", "Derivatives and rules", "Increasing / decreasing functions", "Maxima and minima", "Geometric and physical applications"], "differential-calculus"),
    ch("Integral Calculus and Differential Equations", ["Methods of integration", "Definite integrals", "Area under curves", "Order, degree and formation of ODE", "First-order solutions and growth / decay"], "integral-calculus"),
    ch("Vector Algebra", ["Vectors, magnitude and direction", "Addition and scalar multiplication", "Dot product", "Cross product", "Applications: work and moment"], "vector-algebra"),
    ch("Statistics and Probability", ["Frequency distributions and graphs", "Mean, median, mode", "Variance, standard deviation", "Correlation and regression", "Probability: classical and conditional", "Bayes' theorem", "Random variables and binomial distribution"], "statistics-probability"),
]
# ---------------------------------------------------------------- UPSC ESE Stage-I (official ESE 2027 notice)
ESE_GS = [  # Paper I: the ten official topics
    ch("Current Issues of National and International Importance", ["Social development", "Economic development", "Industrial development"], "current-issues"),
    ch("Engineering Aptitude: Logical Reasoning and Analytical Ability", ["Logical reasoning", "Analytical ability", "Data interpretation"], "engineering-aptitude"),
    ch("Engineering Mathematics and Numerical Analysis", ["Linear algebra and calculus", "Differential equations", "Probability and statistics", "Numerical methods"], "engineering-mathematics"),
    ch("General Principles of Design, Drawing and Safety", ["Engineering drawing", "Design principles", "Safety in engineering"], "design-drawing-safety"),
    ch("Standards and Quality Practices", ["Standards", "Quality control and assurance", "Production, construction and maintenance practices"], "standards-quality"),
    ch("Basics of Energy and Environment", ["Energy sources and conservation", "Environmental pollution and degradation", "Climate change", "Environmental impact assessment"], "energy-environment"),
    ch("Basics of Project Management", ["Planning and scheduling", "CPM and PERT", "Cost and resources"], "project-management"),
    ch("Basics of Material Science and Engineering", ["Structure of materials", "Mechanical properties", "Metals, polymers and ceramics", "Composites and nano-materials"], "material-science"),
    ch("ICT-based Tools and Applications", ["Networking", "E-governance", "Technology-based education", "Computing basics"], "ict-tools"),
    ch("Ethics and Values in Engineering Profession", ["Professional ethics", "Values and responsibility", "Case studies"], "engineering-ethics"),
]
ESE_CE = [  # Civil: Paper I 1-6 and Paper II 1-6 of the notice
    ch("Building Materials", ["Stone, lime, glass, plastics and timber", "Bricks and aggregates", "Cement and its tests", "Mortars and concrete", "Concrete mix design"], "building-materials"),
    ch("Solid Mechanics", ["Elastic constants", "Stress and strain, Mohr's circle", "Theories of failure", "Bending, shear and torsion"], "solid-mechanics"),
    ch("Structural Analysis", ["Bending moment and shear force", "Determinate and indeterminate structures", "Trusses, beams and frames", "Influence lines and rolling loads", "Vibration", "Cables"], "structural-analysis"),
    ch("Design of Steel Structures", ["Working stress method", "Tension and compression members", "Beams, connections and girders", "Industrial roofs", "Ultimate load design"], "steel-structures"),
    ch("Design of Concrete and Masonry Structures", ["Limit state design", "Beams, slabs and columns", "Foundations, retaining walls and tanks", "Pre-stressed concrete", "Earthquake-resistant design", "Masonry"], "concrete-masonry"),
    ch("Construction Practice, Planning and Management", ["Construction equipment and planning", "Estimation and rate analysis", "Network analysis (CPM / PERT)", "Tendering and contracts", "Quality control, safety and land acquisition"], "construction-management"),
    ch("Fluid Mechanics, Hydraulic Machines and Hydro Power", ["Fluid properties and statics", "Fluid dynamics and boundary layer", "Open channel flow", "Pipe flow and networks", "Pumps and turbines", "Dimensional analysis"], "fluid-hydraulics"),
    ch("Hydrology and Water Resources Engineering", ["Hydrological cycle and rainfall-runoff", "Ground water and wells", "Floods and reservoirs", "Irrigation systems and water demand", "Dams, canals and structures"], "hydrology-water-resources"),
    ch("Environmental Engineering", ["Water supply and treatment", "Waste water treatment", "Solid waste", "Air and noise pollution", "Environmental standards"], "environmental-engineering"),
    ch("Geo-technical and Foundation Engineering", ["Soil properties and classification", "Permeability and seepage", "Compressibility and consolidation", "Shear strength and earth pressure", "Foundations and bearing capacity", "Geosynthetics"], "geotechnical"),
    ch("Surveying and Geology", ["Chain, compass and plane table", "Levelling and contouring", "Theodolite, tacheometry and GPS", "Curves and setting out", "Remote sensing and photogrammetry", "Engineering geology"], "surveying-geology"),
    ch("Transportation Engineering", ["Highway geometric design", "Pavements", "Traffic engineering", "Railways", "Tunnelling", "Harbours and airports"], "transportation"),
]
ESE_ME = [
    ch("Fluid Mechanics", ["Fluid properties and statics", "Bernoulli equation and applications", "Viscous and turbulent flow", "Flow through pipes"], "fluid-mechanics"),
    ch("Thermodynamics and Heat Transfer", ["Laws of thermodynamics", "Entropy and availability", "Cycles: Rankine, Otto, Diesel", "Ideal and real gases", "Conduction", "Convection and radiation", "Heat exchangers"], "thermodynamics-heat-transfer"),
    ch("IC Engines, Refrigeration and Air Conditioning", ["SI and CI engines", "Engine performance, fuels and emissions", "Vapour compression refrigeration", "Other refrigeration systems", "Psychrometry and air conditioning"], "ic-engines-refrigeration"),
    ch("Turbo Machinery", ["Pumps", "Pelton, Francis and Kaplan turbines", "Steam and gas turbines", "Compressors", "Jet propulsion"], "turbo-machinery"),
    ch("Power Plant Engineering", ["Rankine and Brayton cycles", "Boilers and fuels", "Power plant components", "Types of power plants"], "power-plant"),
    ch("Renewable Sources of Energy", ["Solar thermal", "Solar photovoltaic", "Wind, biomass and tidal", "Fuel cells"], "renewable-energy"),
    ch("Engineering Mechanics and Strength of Materials", ["Systems of forces and friction", "Centroid and moment of inertia", "Dynamics", "Compound stresses and strains", "Bending moment and shear force", "Slope, deflection and torsion", "Thin and thick cylinders"], "engineering-mechanics"),
    ch("Engineering Materials", ["Crystallography", "Alloys and phase diagrams", "Heat treatment", "Ferrous and non-ferrous metals", "Mechanical testing", "Corrosion"], "engineering-materials"),
    ch("Mechanisms and Machines", ["Kinematic pairs and mechanisms", "Velocity and acceleration analysis", "Cams", "Gears and gear trains", "Vibrations", "Balancing, governors and flywheels"], "mechanisms-machines"),
    ch("Design of Machine Elements", ["Static and dynamic loading, failure theories", "Fatigue", "Joints: riveted, welded, bolted", "Shafts, gears and bearings", "Brakes and clutches"], "machine-design"),
    ch("Manufacturing, Industrial and Maintenance Engineering", ["Casting", "Metal forming", "Welding and joining", "Machining and machine tools", "Limits, fits and metrology", "Production planning and inventory", "Operations research (CPM / PERT)", "Reliability and maintenance"], "manufacturing-industrial"),
    ch("Mechatronics and Robotics", ["Microprocessors and PLC", "Sensors and actuators", "Control systems", "Robotics"], "mechatronics-robotics"),
]
ESE_EE = [
    ch("Engineering Mathematics", ["Matrix theory and eigenvalues", "Calculus and vector integrals", "Differential equations", "Complex variables", "Probability and statistics", "Numerical methods"], "engineering-mathematics"),
    ch("Electrical Materials", ["Conducting, insulating and magnetic materials", "Crystal structures and defects", "Semiconductors and solid state physics", "Nano materials and superconductors"], "electrical-materials"),
    ch("Electric Circuits and Fields", ["Network theorems and analysis", "Transient and sinusoidal steady state", "Two-port networks and three-phase circuits", "Electrostatics and magnetostatics", "Maxwell's equations and waves"], "circuits-fields"),
    ch("Electrical and Electronic Measurements", ["Principles and standards of measurement", "Bridges and potentiometers", "Indicating instruments and meters", "Instrument transformers", "Oscilloscopes and digital instruments", "Transducers"], "measurements"),
    ch("Computer Fundamentals", ["Number systems and Boolean algebra", "Computer architecture and memory", "Operating systems and networking", "Programming basics"], "computer-fundamentals"),
    ch("Basic Electronics Engineering", ["Diodes and transistors", "BJT, FET and MOSFET", "Amplifiers and frequency response", "Oscillators and feedback"], "basic-electronics"),
    ch("Analog and Digital Electronics", ["Operational amplifiers", "Combinational and sequential logic", "A/D and D/A converters", "Filters", "Microprocessor basics", "Analog communication basics"], "analog-digital-electronics"),
    ch("Systems and Signal Processing", ["Continuous and discrete signals and systems", "Fourier and Laplace transforms", "Z-transform and DFT / FFT", "Sampling", "Digital filters"], "signals-systems"),
    ch("Control Systems", ["Transfer function and block diagrams", "Time and frequency response", "Stability: Routh, Nyquist, Bode, root locus", "Compensation", "State space"], "control-systems"),
    ch("Electrical Machines", ["Transformers", "DC machines", "Induction motors", "Synchronous machines", "Special machines"], "electrical-machines"),
    ch("Power Systems", ["Generation", "Transmission lines and cables", "Fault analysis and symmetrical components", "Protection and circuit breakers", "Load flow and stability", "Distribution"], "power-systems"),
    ch("Power Electronics and Drives", ["Power semiconductor devices", "Rectifiers and converters", "Choppers and inverters", "DC and AC drives", "SMPS"], "power-electronics-drives"),
]
ESE_ET = [
    ch("Basic Electronics Engineering", ["Semiconductors, diodes and transistors", "BJT, JFET and MOSFET", "Amplifiers and oscillators", "Integrated circuits and op-amps", "Optoelectronic devices"], "basic-electronics"),
    ch("Basic Electrical Engineering", ["DC circuits and theorems", "Electromagnetism", "Single-phase AC", "Transformers and machines", "Batteries and power sources"], "basic-electrical"),
    ch("Materials Science", ["Electrical engineering materials", "Crystal structure and defects", "Ceramic and insulating materials", "Magnetic materials", "Nano materials"], "materials-science"),
    ch("Electronic Measurements and Instrumentation", ["Measurement principles and errors", "Instruments", "Transducers", "Telemetry and displays"], "measurements-instrumentation"),
    ch("Network Theory", ["Network graphs and theorems", "Time and frequency domain analysis", "Two-port parameters", "State equations"], "network-theory"),
    ch("Analog and Digital Circuits", ["Small signal models and biasing", "Amplifiers and feedback", "Active filters and timers", "Boolean algebra and logic gates", "Combinational and sequential circuits", "A/D and D/A converters"], "analog-digital-circuits"),
    ch("Analog and Digital Communication Systems", ["Random signals and noise", "AM and FM", "Sampling, PCM and DPCM", "Digital modulation", "Multiple access", "Information theory and optical communication"], "communication-systems"),
    ch("Control Systems", ["Signals and systems", "Transforms", "Stability analysis", "Response analysis", "Compensators"], "control-systems"),
    ch("Computer Organization and Architecture", ["CPU, I/O and memory", "Operating systems", "Databases", "Programming and data representation"], "computer-organization"),
    ch("Electro Magnetics", ["Vector calculus and Maxwell's equations", "Wave propagation", "Transmission lines and Smith chart", "Waveguides", "Antennas"], "electromagnetics"),
    ch("Advanced Electronics Topics", ["VLSI technology and design", "DSP and digital filters", "Microprocessors and microcontrollers", "Embedded systems", "Sensors and MEMS"], "advanced-electronics"),
    ch("Advanced Communication Topics", ["Communication networks and OSI", "Cellular and mobile networks", "Microwave and satellite communication", "Optical fibre communication", "Radar"], "advanced-communication"),
]
# ---------------------------------------------------------------- AFCAT EKT (Engineering Knowledge Test), three streams
AF_ME = [
    ch("Engineering Mechanics and Strength of Materials", ["Forces, friction and equilibrium", "Stress and strain", "Bending and torsion", "Columns and springs"], "mechanics-som"),
    ch("Thermodynamics and Heat Transfer", ["Laws of thermodynamics", "Cycles", "Conduction, convection and radiation"], "thermodynamics"),
    ch("Fluid Mechanics and Hydraulic Machines", ["Fluid properties and statics", "Flow and Bernoulli", "Pumps and turbines"], "fluid-machines"),
    ch("Theory of Machines and Machine Design", ["Mechanisms, cams and gears", "Vibrations and balancing", "Design of machine elements"], "tom-design"),
    ch("Materials and Manufacturing", ["Engineering materials and heat treatment", "Casting, welding and forming", "Machining and metrology"], "materials-manufacturing"),
    ch("IC Engines, Power Plants and Refrigeration", ["IC engines", "Steam and gas power plants", "Refrigeration and air conditioning"], "ic-engines-power"),
    ch("Aerodynamics and Aircraft Systems", ["Basic aerodynamics", "Flight mechanics", "Aircraft structures", "Propulsion and power plant"], "aerodynamics"),
    ch("Engineering Mathematics, Physics and Drawing", ["Engineering mathematics", "Engineering physics", "Engineering drawing"], "maths-physics-drawing"),
]
AF_CS = [
    ch("Data Structures and Algorithms", ["Arrays, stacks and queues", "Linked lists, trees and graphs", "Sorting and searching", "Complexity"], "data-structures-algorithms"),
    ch("Operating Systems", ["Processes and scheduling", "Memory management", "File systems", "Deadlocks and synchronisation"], "operating-systems"),
    ch("Database Management Systems", ["ER model and relational algebra", "SQL", "Normalisation", "Transactions"], "dbms"),
    ch("Computer Networks", ["OSI and TCP/IP", "Routing and switching", "Application protocols", "Network security"], "computer-networks"),
    ch("Programming Languages", ["C and C++", "Object-oriented concepts", "Java and scripting"], "programming-languages"),
    ch("Software Engineering and Theory of Computation", ["SDLC and testing", "Automata and formal languages", "Compilers"], "software-engineering-toc"),
    ch("Digital Logic and Computer Organisation", ["Boolean algebra and gates", "Combinational and sequential circuits", "CPU, memory and I/O"], "digital-logic-architecture"),
]
AF_EE = [
    ch("Electric Circuits and Networks", ["DC and AC circuits", "Network theorems", "Transients and resonance"], "circuits-networks"),
    ch("Electrical Machines and Power Systems", ["Transformers", "DC, induction and synchronous machines", "Power generation, transmission and protection"], "machines-power"),
    ch("Measurements and Instrumentation", ["Instruments and bridges", "Transducers"], "measurements"),
    ch("Control Systems", ["Transfer function", "Stability", "Time and frequency response"], "control-systems"),
    ch("Analog Electronics and Devices", ["Diodes and transistors", "Amplifiers and op-amps", "Oscillators and power electronics"], "analog-electronics"),
    ch("Digital Electronics and Microprocessors", ["Logic gates and circuits", "Flip-flops, counters and memories", "Microprocessor basics"], "digital-microprocessors"),
    ch("Communication, Electromagnetics and Antennas", ["Analog and digital communication", "Microwave engineering", "Antennas and wave propagation", "Telecommunication systems"], "communication-em"),
]

# subject id -> (name, chapters)
SUBJECTS = {
    "gs-his": ("History, Art and Culture", HIS), "gs-geo": ("Geography", GEO), "gs-pol": ("Polity and Governance", POL), "gs-eco": ("Economy and Social Development", ECO),
    "gs-env": ("Environment, Ecology and Biodiversity", ENV), "gs-sci": ("General Science", SCI), "gs-cur": ("Current Affairs, Defence and Static GK", CUR), "gs-up": ("Uttar Pradesh Special", UP),
    "csat": ("CSAT: Comprehension, Reasoning and Numeracy", CSAT), "def-rea": ("Reasoning and Military Aptitude", REA), "def-eng": ("English Language", ENG),
    "cds-math": ("Elementary Mathematics (CDS)", CDSM), "nda-math": ("Mathematics (NDA Paper I)", NDAM),
    "ese-gs": ("ESE Paper I: General Studies and Engineering Aptitude", ESE_GS), "ese-ce": ("ESE Civil Engineering", ESE_CE), "ese-me": ("ESE Mechanical Engineering", ESE_ME),
    "ese-ee": ("ESE Electrical Engineering", ESE_EE), "ese-et": ("ESE Electronics and Telecommunication", ESE_ET),
    "afcat-me": ("AFCAT EKT Mechanical", AF_ME), "afcat-cs": ("AFCAT EKT Computer Science", AF_CS), "afcat-ee": ("AFCAT EKT Electrical and Electronics", AF_EE),
}


def P(subject, *skip_or_only, only=None, skip=()):
    """Chapter paths of a subject (all, or `only` those ids, or all but `skip`)."""
    ids = [c["id"] for c in SUBJECTS[subject][1]]
    ids = [i for i in ids if (only is None or i in only) and i not in skip]
    return [f"{subject}/{i}" for i in ids]


GS_UPSC = P("gs-his", skip=("world-history",)) + P("gs-geo") + P("gs-pol") + P("gs-eco") + P("gs-env") + P("gs-sci", skip=("astronomy-space",)) + P("gs-cur", only=("national-affairs", "international-affairs", "awards-sports"))
SECTIONS = {  # exam -> [(section id, name, chapter paths)]
    "upsc_cse": [("gs", "Prelims Paper I: General Studies", GS_UPSC + P("gs-sci", only=("astronomy-space",))), ("csat", "Prelims Paper II: CSAT (qualifying)", P("csat"))],
    "uppsc_pcs": [("gs", "Prelims Paper I: General Studies (with special reference to Uttar Pradesh)", GS_UPSC + P("gs-sci", only=("astronomy-space",)) + P("gs-up")), ("csat", "Prelims Paper II: CSAT (qualifying)", P("csat"))],
    "upsc_ese": [("gs", "Stage-I Paper I: General Studies and Engineering Aptitude", P("ese-gs")), ("civil", "Stage-I Paper II: Civil Engineering", P("ese-ce")),
                 ("mechanical", "Stage-I Paper II: Mechanical Engineering", P("ese-me")), ("electrical", "Stage-I Paper II: Electrical Engineering", P("ese-ee")),
                 ("electronics", "Stage-I Paper II: Electronics and Telecommunication Engineering", P("ese-et"))],
    "cds": [("english", "English (IMA, INA, AFA and OTA)", P("def-eng")),
            ("gk", "General Knowledge (IMA, INA, AFA and OTA)", P("gs-his", skip=("world-history", "art-culture")) + P("gs-his", only=("art-culture",)) + P("gs-geo") + P("gs-pol", only=("constitution", "rights-dpsp", "union-government", "state-local-government", "judiciary", "governance-rights")) +
                    P("gs-eco", only=("economy-basics-planning", "national-income-growth", "money-banking-inflation", "public-finance", "external-sector", "agri-industry-infra", "social-sector")) + P("gs-env", only=("ecology", "biodiversity", "pollution", "climate-change")) + P("gs-sci") + P("gs-cur", only=("national-affairs", "international-affairs", "awards-sports", "defence-security", "static-gk"))),
            ("maths", "Elementary Mathematics (IMA, INA and AFA only)", P("cds-math"))],
    "nda": [("maths", "Paper I: Mathematics", P("nda-math")), ("english", "Paper II Part A: English", P("def-eng")),
            ("physics", "Paper II Part B Section A: Physics", P("gs-sci", only=("physics",))), ("chemistry", "Paper II Part B Section B: Chemistry", P("gs-sci", only=("chemistry",))),
            ("science", "Paper II Part B Section C: General Science", P("gs-sci", only=("biology", "astronomy-space", "science-technology"))),
            ("history", "Paper II Part B Section D: History, Freedom Movement etc.", P("gs-his") + P("gs-pol", only=("constitution", "state-local-government")) + P("gs-eco", only=("economy-basics-planning", "agri-industry-infra"))),
            ("geography", "Paper II Part B Section E: Geography", P("gs-geo")), ("current", "Paper II Part B Section F: Current Events", P("gs-cur", only=("national-affairs", "international-affairs", "awards-sports", "defence-security")))],
    "capf_ac": [("mental", "Paper I: General Mental Ability", P("def-rea", only=("verbal-reasoning",)) + P("csat", only=("logical-reasoning", "arrangements-puzzles", "mental-ability", "numeracy", "data-interpretation"))),
                ("science", "Paper I: General Science", P("gs-sci")),
                ("current", "Paper I: Current Events of National and International Importance", P("gs-cur", only=("national-affairs", "international-affairs", "awards-sports", "defence-security"))),
                ("polity-economy", "Paper I: Indian Polity and Economy", P("gs-pol") + P("gs-eco")),
                ("history", "Paper I: History of India", P("gs-his", skip=("world-history",))), ("geography", "Paper I: Indian and World Geography", P("gs-geo"))],
    "afcat": [("verbal", "AFCAT: Verbal Ability in English", P("def-eng")),
              ("numerical", "AFCAT: Numerical Ability", P("cds-math", only=("number-system", "number-theory", "arithmetic", "mensuration", "statistics"))),
              ("reasoning", "AFCAT: Reasoning and Military Aptitude", P("def-rea")),
              ("awareness", "AFCAT: General Awareness", P("gs-his", skip=("world-history",)) + P("gs-geo") + P("gs-pol", only=("constitution", "rights-dpsp", "union-government", "judiciary")) + P("gs-eco", only=("economy-basics-planning", "national-income-growth", "money-banking-inflation", "public-finance")) +
                                          P("gs-env", only=("ecology", "biodiversity", "pollution", "climate-change")) + P("gs-sci") + P("gs-cur")),
              ("ekt-mechanical", "EKT: Mechanical (technical branch)", P("afcat-me")), ("ekt-computer", "EKT: Computer Science (technical branch)", P("afcat-cs")),
              ("ekt-electrical", "EKT: Electrical and Electronics (technical branch)", P("afcat-ee"))],
}
SOURCE = {
    "upsc_cse": "Official UPSC Civil Services Examination notice 2026 (Part A, Preliminary: Paper I and Paper II/CSAT syllabus); subtopics split by tools/add_defence.py",
    "uppsc_pcs": "UPPSC PCS Prelims: Paper I (General Studies, with special reference to Uttar Pradesh) and Paper II (CSAT, qualifying), as summarised in content/exams/uppsc_pcs.json; UP chapters by tools/add_defence.py",
    "upsc_ese": "Official UPSC Engineering Services Examination notice 2027: Stage-I Paper I (10 topics) and Paper II per discipline (Main Paper I + II syllabus)",
    "cds": "Official UPSC CDS-II 2026 notice, Appendix I: English, General Knowledge, Elementary Mathematics (IMA/INA/AFA only; OTA has no Mathematics)",
    "nda": "Official UPSC NDA & NA-II 2026 notice, Appendix I: Paper I Mathematics (8 units), Paper II GAT Part A English and Part B sections A-F (weightage 25/15/10/20/20/10%)",
    "capf_ac": "Official UPSC CAPF (AC) notice 08/2026, Appendix I(B): Paper I General Ability and Intelligence (objective); Paper II (essay / comprehension) is descriptive and not in the bank",
    "afcat": "IAF AFCAT brochure: Verbal Ability, Numerical Ability, Reasoning and Military Aptitude, General Awareness; EKT for the technical branch (Mechanical / Computer Science / Electrical & Electronics). The brochure lists headings only, topics follow the standard degree syllabi",
}


def build():
    T = json.loads(TAXO.read_text())
    tracked = set()
    for e in SECTIONS:  # derive each chapter's exam list from the sections
        for _, _, paths in SECTIONS[e]:
            for p in paths:
                tracked.add(p)
    owners = {}
    for e, secs in SECTIONS.items():
        for _, _, paths in secs:
            for p in paths:
                owners.setdefault(p, [])
                if e not in owners[p]:
                    owners[p].append(e)
    have = {s["id"]: s for s in T["subjects"]}
    for sid, (name, chapters) in SUBJECTS.items():
        chs = [dict(c, exams=owners.get(f"{sid}/{c['id']}", [])) for c in chapters]
        dead = [c["id"] for c in chs if not c["exams"]]
        assert not dead, (sid, dead)
        sub = {"id": sid, "name": name, "chapters": chs}
        if sid in have:
            have[sid].update(sub)
        else:
            T["subjects"].append(sub)
    for e, (full, short) in EXAMS.items():
        T["exams"][e] = full
        T["exam_syllabus"][e] = {"short": short, "source": SOURCE[e], "sections": [{"id": i, "name": n, "chapters": ps} for i, n, ps in SECTIONS[e]]}
        print(e, [(i, len(ps)) for i, _, ps in SECTIONS[e]])
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")


CDS_PAPERS = [  # official CDS notice (Appendix I): English / General Knowledge / Elementary Mathematics, 100 marks and 2 hours each, one-third negative marking; OTA sits English + GK only.
    # Question counts are the recent papers' (120 / 120 / 100): the notice states marks and time only.
    {"name": "English (IMA, INA, AFA and OTA)", "duration_min": 120, "total_questions": 120, "total_marks": 100, "question_types": ["MCQ (4 options, single correct)"],
     "marking": {"correct": 0.83, "wrong": "-1/3 of the question's marks", "unattempted": 0, "notes": "100 marks over 120 questions"}, "sections": []},
    {"name": "General Knowledge (IMA, INA, AFA and OTA)", "duration_min": 120, "total_questions": 120, "total_marks": 100, "question_types": ["MCQ (4 options, single correct)"],
     "marking": {"correct": 0.83, "wrong": "-1/3 of the question's marks", "unattempted": 0, "notes": "Set in Hindi as well as English"}, "sections": []},
    {"name": "Elementary Mathematics (IMA, INA and AFA only)", "duration_min": 120, "total_questions": 100, "total_marks": 100, "question_types": ["MCQ (4 options, single correct)"],
     "marking": {"correct": 1, "wrong": "-1/3 of the question's marks", "unattempted": 0, "notes": "Matriculation standard; no Mathematics paper for OTA; set in Hindi as well as English"}, "sections": []},
]


def update_exam_files():
    """Exam pages: the syllabus (sections -> units = chapters -> topics = subtopics) comes from the same sections as the taxonomy, so the page and the practice sections cannot disagree."""
    for e in EXAMS:
        f = REPO / f"content/exams/{e}.json"
        d = json.loads(f.read_text())
        syl = []
        for _, sec_name, paths in SECTIONS[e]:
            units = []
            for p in paths:
                sid, cid = p.split("/")
                chap = next(c for c in SUBJECTS[sid][1] if c["id"] == cid)
                units.append({"name": chap["name"], "topics": list(chap["subtopics"].values())})
            syl.append({"section": sec_name, "units": units})
        d["syllabus"] = syl
        d["syllabus_source"] = SOURCE[e]
        if e == "cds":
            d["pattern"]["papers"] = CDS_PAPERS
            d["languages"] = ["English", "Hindi"]
        f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
        print("exam page", e, sum(len(u["topics"]) for s in syl for u in s["units"]), "topics")


if __name__ == "__main__":
    build()
    update_exam_files()
