#!/usr/bin/env python3
"""Source topic -> chapter labels for the civil-services / defence bank (no LLM): keyword rules over the source's own topic name / test title.

A label is "subject/chapter" (chapter known), "subject" (subject known, the classifier picks the chapter), absent (mixed mock: the classifier infers subject and chapter
within the pool's syllabus) or "-" (excluded: not in these exams' syllabi). Rules are checked in order, first hit wins; DOMAIN decides which rule list a course uses so that
"Algebra" means nda-math/algebra in the NDA course, cds-math/algebra in the CDS course and csat/numeracy in a CSAT course.
    python3 tools/defence_labels.py            # writes sources/web/edurev/<pool>.labels.json from sources/syllabus/defence/edurev_tests.json and lists topics left unlabelled
"""
import json, re, sys
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def R(*pairs):
    return [(re.compile(p, re.I), lab) for p, lab in pairs]


GK = R(  # UPSC-level General Studies and the GK of NDA / CDS / AFCAT / CAPF
    (r"abbreviation|first in (india|world)|important (dates|days)|days of the year|capitals?\b|currenc|headquarter|epithet|sobriquet|foundation day|national (symbol|insignia|animal|bird|flower|emblem)|insignia|renamed|superlatives|fathers? of|famous (institutions|tourist|sobriquets)|monuments? of|crematorium|newspapers|who is who|static gk|miscellan|intelligence/detective|news agencies|seven wonders|legislatures of", "gs-cur/static-gk"),
    (r"award|honou?rs|prize|nobel|bharat ratna|padma|\bsports?\b|olympic|trophies|cricket|football|books? and (their )?authors?|persons? in news|personalit", "gs-cur/awards-sports"),
    (r"world history|french revolution|russian revolution|american (war|revolution)|world war|cold war|industrial revolution|renaissance|league of nations|fascis|nazi|decoloni[sz]ation", "gs-his/world-history"),
    (r"ancient|\bindus\b|harappa|vedic|maurya|gupta|buddh|jain|sangam|mahajanapada|prehistor|post.?maurya|satavahana|kushan", "gs-his/ancient-history"),
    (r"medieval|sultanate|mughal|vijayanagar|bahmani|bhakti|sufi|maratha|chola|rajput|delhi sultan|shivaji", "gs-his/medieval-history"),
    (r"modern|british|1857|revolt|freedom|national movement|congress|gandhi|swadeshi|partition|governor.general|viceroy|reform movement|socio.?religious|revolutionar|independence|east india|expansion of|constitutional development|regulating act|charter act|subhas|bose|nehru report|cripps|simon|round table|quit india|non.?cooperation|civil disobedience|tilak|gokhale", "gs-his/modern-history"),
    (r"\bart\b|culture|architect|paint|dance|music|festival|folk|heritage|unesco|literature|monument|temple|tourist|handicraft|\bfairs?\b|sculpture|theatre|puppet|cinema|religion|language|classical|sanskrit|stupa|cave|museum", "gs-his/art-culture"),
    (r"^(indian )?history|^medieval|^modern", "gs-his"),
    (r"geomorph|climatolog|atmosphere|ocean|\bearth\b|solar|latitude|longitude|rocks?\b|volcan|earthquake|weather|winds?\b|tides?\b|currents?\b|insolation|cyclone|physical geography|landform|interior of the earth|plate tectonic|biogeograph|time zone|\bmotions?\b|lithosphere|hydrosphere|weathering|geographical (discover|epithet)", "gs-geo/physical-geography"),
    (r"himalaya|drainage|river|monsoon|plateau|plains|coast|island|\bsoils?\b|vegetation|forests? (in|of) india|minerals?|mining|irrigation|census|population|urban|cropping|crops|agriculture in india|transport|\bports\b|india.*geography|geography.*india|indian geography|physiograph|climate (of|in) india|national highway|railway|waterway", "gs-geo/indian-geography"),
    (r"world (geography|map|political|physical|regional)|continent|countries|desert|lakes?\b|straits?|canal|\bmaps?\b|mountains?|europe|\basia\b|africa|america|australia|antarctic|arctic|boundar", "gs-geo/world-geography"),
    (r"^geography|^climate$", "gs-geo"),
    (r"constitution|preamble|citizenship|schedule|basic structure|constituent assembly", "gs-pol/constitution"),
    (r"fundamental|directive|duties|rights|dpsp|writ", "gs-pol/rights-dpsp"),
    (r"president|prime minister|council of ministers|ministers|parliament|lok sabha|rajya sabha|speaker|union (government|executive|legislature)|attorney general|vice.?president|legislative procedure|parliamentary", "gs-pol/union-government"),
    (r"governor|chief minister|state (government|legislature|executive)|panchayat|municipal|local (self|government)|union territor|co.?operative|community development|scheduled areas|tribal areas|73rd|74th", "gs-pol/state-local-government"),
    (r"judiciary|supreme court|high court|\bcourts?\b|judicial|\bpil\b|tribunal|lok adalat", "gs-pol/judiciary"),
    (r"election commission|comptroller|\bcag\b|finance commission|\bupsc\b|public service commission|niti aayog|human rights commission|nhrc|constitutional bod|statutory|commissions?\b|lokpal|lokayukta|cvc|cic\b|rti\b", "gs-pol/constitutional-bodies"),
    (r"amendment|emergency|federal|centre.state|union.state|inter.state", "gs-pol/federalism-amendments"),
    (r"elections?\b|political (part|system)|governance|e.?governance|public policy|human rights|pressure group|anti.?defection|representation of people", "gs-pol/governance-rights"),
    (r"polity|civics|indian polity", "gs-pol"),
    (r"budget|\btax|gst|fiscal|subsid|public (finance|debt)|frbm|revenue|deficit|finance bill", "gs-eco/public-finance"),
    (r"bank|\brbi\b|monetary|inflation|money|capital market|insurance|stock|securities|nbfc|sebi|credit|currency|financial (market|system|institution)|mutual fund|payment", "gs-eco/money-banking-inflation"),
    (r"\btrade\b|balance of payment|\bbop\b|forex|foreign exchange|\bfdi\b|\bwto\b|\bimf\b|world bank|external sector|\bexports?\b|\bimports?\b|international economic|\bgatt\b|\bndb\b|\badb\b", "gs-eco/external-sector"),
    (r"gdp|national income|economic growth|\bgnp\b|growth and development|business cycle|measurement of", "gs-eco/national-income-growth"),
    (r"planning|five.?year|reforms|economic (basics|concepts|system)|demand|supply|elasticity|microeconomics|macroeconomics|market (structure|form)|basic concepts|sectors of|mixed economy|production|cost and", "gs-eco/economy-basics-planning"),
    (r"agricultur|industr|msme|infrastructure|energy|food security|\bpds\b|land reform|green revolution|livestock|fisher|dairy|irrigation|power sector|\bpetroleum|\bcoal\b", "gs-eco/agri-industry-infra"),
    (r"poverty|unemployment|inclusion|employment (scheme|guarantee)|inequality", "gs-eco/poverty-inclusion"),
    (r"demograph|health|education|human development|\bhdi\b|\bsdg|sustainable development|social (sector|issue|justice)|women|welfare|child|tribal|vulnerable|ageing|migration|urbani[sz]ation", "gs-eco/social-sector"),
    (r"^econom|indian economy", "gs-eco"),
    (r"ecolog|ecosystem|food chain|biome|succession|biogeochemical|trophic|habitat|adaptation|population ecology", "gs-env/ecology"),
    (r"biodiversity|wildlife|conservation|national park|sanctuar|species|iucn|ramsar|biosphere|hotspot|endemic|invasive|tiger|elephant|project|reserve|flora|fauna|red data|cites", "gs-env/biodiversity"),
    (r"pollution|waste|plastic|e.?waste|noise|water quality|air quality|sewage|biomedical", "gs-env/pollution"),
    (r"climate change|greenhouse|global warming|ozone|unfccc|paris|kyoto|cop\s?\d|carbon|renewable|montreal|cbd|ipcc|sea level", "gs-env/climate-change"),
    (r"environmental (act|polic|law|legislation|impact)|\beia\b|\bngt\b|forest (act|conservation)|wildlife (protection )?act|\bcrz\b|biodiversity act|environment protection act", "gs-env/env-laws"),
    (r"environment|ecology", "gs-env"),
    (r"astronom|solar system|\bspace\b|isro|planets?\b|satellites?\b|eclipse|comet|meteor|galaxy|universe|launch vehicle|mission", "gs-sci/astronomy-space"),
    (r"physics|force|motion|\blight\b|sound|\bheat\b|electric|magnet|mechanics|optic|gravitation|work.?power|pressure|waves?\b|laws of motion|thermodynamic|nuclear physics|radioactiv|x.?rays?|measurement|units", "gs-sci/physics"),
    (r"chemistry|acids?|metals?|carbon|elements?\b|atom|periodic|chemical|alloy|polymer|fertili[sz]er|organic|inorganic|mole|compounds?|mixture|water and air|hydrogen|oxygen|soap|glass|cement", "gs-sci/chemistry"),
    (r"biology|life science|\bcells?\b|plant|animal|human body|disease|nutrition|vitamin|genetic|biotech|digest|respirat|circulat|reproduc|evolution|photosynthesis|hormone|virus|bacteria|immun|blood|organ|tissue|food|botany|zoology", "gs-sci/biology"),
    (r"science and technology|defence research|nuclear|information technology|\bit\b|robot|nano|scientists?|inventions?|discover|\bai\b|artificial intelligence|emerging technolog|\bdrdo\b|missile technology|biotechnology|computer|internet|software|ict\b", "gs-sci/science-technology"),
    (r"general science|^science|everyday science", "gs-sci"),
    (r"award|honou?rs?|sports?\b|olympic|sobriquet|books?\b|authors?|personalit|trophies|games|cricket|football|fathers of|persons? in news|prize|nobel|bharat ratna|padma", "gs-cur/awards-sports"),
    (r"abbreviation|first in|important (dates|days)|days of the year|capitals?|currenc|institution|headquarter|tourist|epithet|foundation day|symbols?|static|famous|crematorium|national (animal|bird|flower)|firsts|\bg\.?k\b|miscellan|who is who|monuments? of|inventions and", "gs-cur/static-gk"),
    (r"summit|international (organi|relation|affairs)|\bun\b|united nations|nato|brics|g.?20|foreign|treaty|bilateral|neighbo|saarc|asean|quad|geopolit|multilateral|groupings", "gs-cur/international-affairs"),
    (r"defen[cs]e|army|navy|air force|missile|military|security|terror|border|armed forces|exercise|warship|weapon", "gs-cur/defence-security"),
    (r"current affairs|national affairs|schemes?|appointments|index|reports?|yojana|mission|government (scheme|policy)|bills?\b", "gs-cur/national-affairs"),
    (r"dynast|northern india", "gs-his/medieval-history"), (r"religious movement", "gs-his/art-culture"), (r"rural development|introduction to economics|market and", "gs-eco"), (r"natural hazards|disaster|resources", "gs-geo"),
    (r"insignia|newspapers|renamed|superlatives", "gs-cur/static-gk"), (r"union and its territor", "gs-pol/constitution"),
    (r"general awareness|general knowledge", "-?"),
)
NDAM = R(
    (r"sets?|relations?|functions?|venn", "nda-math/algebra"), (r"complex|quadratic|binomial|sequences|series|progressions|permutation|combination|inequalit|logarithm|binary|\balgebra", "nda-math/algebra"),
    (r"matri|determinant", "nda-math/matrices-determinants"), (r"inverse trig|trigonometr|heights|properties of triangles", "nda-math/trigonometry"),
    (r"conic|straight line|circle|parabola|ellipse|hyperbola|three dimensional|3.?d|coordinate|analytical geometry|plane|sphere|direction cosine", "nda-math/analytical-geometry"),
    (r"limit|continuity|differentiab|derivative|differential calculus|maxima|minima|increasing", "nda-math/differential-calculus"),
    (r"integra|differential equation|area|definite", "nda-math/integral-calculus"), (r"vector", "nda-math/vector-algebra"),
    (r"statistic|probability|mean|median|mode|dispersion|correlation|regression|binomial distribution", "nda-math/statistics-probability"),
    (r"surface area|volume|mensuration", "nda-math/analytical-geometry"), (r"^calculus$", "nda-math"), (r"mathematics|maths", "nda-math"),
)
CDSM = R(
    (r"number system|simplification|surds|indices|square root|decimal|fraction|bodmas|approximation", "cds-math/number-system"), (r"hcf|lcm|divisib|prime|number theory|euclid|logarithm|remainder|factors", "cds-math/number-theory"),
    (r"percent|ratio|proportion|average|ages?\b|profit|loss|discount|interest|time and work|work and|pipes|speed|distance|trains?|boats?|mixture|alligation|partnership|variation|unitary|arithmetic", "cds-math/arithmetic"),
    (r"algebra|polynomial|quadratic|linear equation|inequalit|\bsets?\b|identities|factori|equations?", "cds-math/algebra"), (r"trigonometr|heights|distances|ratios", "cds-math/trigonometry"),
    (r"geometry|triangle|circle|quadrilateral|parallel|polygon|lines and angles|coordinate|loci|congruen|similar", "cds-math/geometry"), (r"mensuration|area|volume|perimeter|surface|cylinder|cone|sphere|cuboid", "cds-math/mensuration"),
    (r"statistic|data|mean|median|mode|histogram|average of|graphs?|charts?|probability", "cds-math/statistics"), (r"mathematics|maths", "cds-math"),
)
ENG = R(
    (r"comprehension|passage", "def-eng/reading-comprehension"), (r"cloze", "def-eng/reading-comprehension"), (r"spot|error|sentence improvement|sentence correction|correction", "def-eng/error-spotting"),
    (r"fill|blank|selecting words|paired words|prepositions?\b|articles?\b", "def-eng/fill-blanks"), (r"active|passive|voice", "def-eng/active-passive"), (r"direct|indirect|narration|speech", "def-eng/direct-indirect"),
    (r"synonym|antonym|opposite", "def-eng/synonyms-antonyms"), (r"one.?word|substitution", "def-eng/one-word-substitution"), (r"idiom|phrase|proverb", "def-eng/idioms-phrases"), (r"spell|homophone|vocabulary|word|paronym|confus|foreign", "def-eng/spelling-vocabulary"),
    (r"jumble|rearrang|ordering|sentence arrangement", "def-eng/para-jumbles"),
    (r"grammar|tense|noun|pronoun|adjective|adverb|verb|conjunction|modal|subject.verb|agreement|conditional|question tag|determiner", "def-eng/grammar"), (r"english|language", "def-eng"),
)
CSAT = R(
    (r"comprehension|passage|reading", "csat/comprehension"), (r"syllogism|statement|conclusion|assumption|argument|venn|logical|deduction|strengthen|weaken|inference", "csat/logical-reasoning"),
    (r"arrangement|puzzle|seating|scheduling|selection", "csat/arrangements-puzzles"), (r"series|analogy|classification|coding|blood|direction|ranking|clock|calendar|dice|cube|mental ability|odd one|figure", "csat/mental-ability"),
    (r"decision|problem solving", "csat/decision-making"), (r"interpersonal|communication", "csat/interpersonal"),
    (r"data interpretation|data sufficiency|table|graph|chart|\bdi\b|caselet", "csat/data-interpretation"),
    (r"numeracy|number|percent|ratio|average|time|work|speed|profit|interest|algebra|geometry|mensuration|probability|permutation|arithmetic|quant|mixture|age|simplification|hcf|lcm", "csat/numeracy"), (r"csat", "csat"),
)
REA = R(
    (r"mirror|water image|paper fold|embedded|hidden|figure|non.?verbal|cube|dice|counting|pattern|image", "def-rea/non-verbal-reasoning"), (r"spatial|military|oir|picture|orientation", "def-rea/spatial-military"),
    (r"verbal|analogy|classification|series|coding|blood|direction|ranking|seating|puzzle|syllogism|venn|statement|clock|calendar|mathematical operation|odd", "def-rea/verbal-reasoning"), (r"reasoning|intelligence", "def-rea"),
)
ESE_CE = R(
    (r"applied mechanics|graphic statics", "ese-ce/solid-mechanics"), (r"theory of structures", "ese-ce/structural-analysis"), (r"maintenance|engineering economics|quantity|valuation", "ese-ce/construction-management"), (r"dock|harbo|airport|railway|tunnel|bridge", "ese-ce/transportation"),
    (r"building material|cement|concrete (tech|mix)|aggregate|brick|timber|mortar|lime", "ese-ce/building-materials"), (r"solid mechanics|strength of materials|mohr|stress|strain|torsion|bending|shear|elastic|column", "ese-ce/solid-mechanics"),
    (r"structural analysis|truss|influence line|indeterminate|frame|beam|arch|cable|slope deflection|moment distribution|stiffness|virtual work", "ese-ce/structural-analysis"), (r"steel", "ese-ce/steel-structures"),
    (r"rcc|reinforced|prestress|pre.?stress|limit state|masonry|footing|slab|retaining", "ese-ce/concrete-masonry"), (r"construction|estimat|cpm|pert|contract|tender|planning|project|equipment|quantity", "ese-ce/construction-management"),
    (r"fluid|hydraulic|pipe|open channel|pump|turbine|flow|bernoulli|boundary layer|dimensional", "ese-ce/fluid-hydraulics"), (r"hydrolog|water resource|irrigation|reservoir|flood|dam|canal|ground ?water|rainfall|runoff", "ese-ce/hydrology-water-resources"),
    (r"environment|waste ?water|sewage|water supply|water treatment|pollution|solid waste|bod|air pollution", "ese-ce/environmental-engineering"), (r"soil|geotech|foundation|bearing|consolidation|seepage|compaction|pile|earth pressure", "ese-ce/geotechnical"),
    (r"survey|level|theodolite|chain|compass|traverse|tacheometr|curve|gps|geology|remote sensing|photogramm", "ese-ce/surveying-geology"), (r"transport|highway|pavement|traffic|railway|airport|harbour|tunnel|road", "ese-ce/transportation"),
)
ESE_ME = R(
    (r"heat and mass|heat transfer", "ese-me/thermodynamics-heat-transfer"), (r"automobile|engineering drawing", "ese-me/manufacturing-industrial"),
    (r"fluid|bernoulli|pipe flow|manometer|viscous|laminar|turbulent", "ese-me/fluid-mechanics"), (r"thermodynamic|heat transfer|conduction|convection|radiation|entropy|cycle|steam|gas|psychrometr|heat exchanger", "ese-me/thermodynamics-heat-transfer"),
    (r"i\.?c\.? engine|engine|refrigerat|air.?condition|compressor", "ese-me/ic-engines-refrigeration"), (r"turbo|turbine|pump|jet", "ese-me/turbo-machinery"), (r"power plant|boiler|nuclear|rankine|brayton", "ese-me/power-plant"), (r"renewable|solar|wind|biomass|fuel cell", "ese-me/renewable-energy"),
    (r"engineering mechanics|statics|dynamics|friction|strength of materials|stress|strain|bending|torsion|beam|centroid|moment of inertia|column", "ese-me/engineering-mechanics"), (r"material|crystal|phase diagram|heat treatment|alloy|corrosion|metallurgy", "ese-me/engineering-materials"),
    (r"mechanism|machines|cam|gear|vibration|balancing|governor|flywheel|kinematic|theory of machines", "ese-me/mechanisms-machines"), (r"machine design|design of|fatigue|bearing|bolt|rivet|weld|shaft|clutch|brake|spring", "ese-me/machine-design"),
    (r"manufactur|casting|forming|machining|welding|metrology|production|industrial|inventory|operations research|pert|cpm|reliability|maintenance|tolerance|fits|cnc|cim", "ese-me/manufacturing-industrial"), (r"mechatronic|robot|sensor|plc|microprocessor|actuator|control", "ese-me/mechatronics-robotics"),
)
ESE_EE = R(
    (r"ohm|voltage|current|resistance|capacitor|inductor|alternating|energy and power|branch loop|filters|three phase|quantities and units|magnetism|electromagnetism|passive", "ese-ee/circuits-fields"),
    (r"engineering mathematics|matrix|eigen|calculus|differential equation|numerical|complex variable|probability|fourier series", "ese-ee/engineering-mathematics"), (r"material|insulat|dielectric|magnetic material|superconduct|semiconductor material", "ese-ee/electrical-materials"),
    (r"circuit|network|kcl|kvl|thevenin|norton|two.?port|three.?phase|transient|electric field|electrostatic|magnetostatic|maxwell|resonance|filter", "ese-ee/circuits-fields"), (r"measure|instrument|bridge|meter|transducer|oscilloscope|cro\b|potentiometer", "ese-ee/measurements"),
    (r"computer|boolean|architecture|operating system|programming|memory|networking", "ese-ee/computer-fundamentals"), (r"basic electronics|diode|transistor|bjt|fet|mosfet|amplifier|oscillator|feedback", "ese-ee/basic-electronics"),
    (r"analog|digital|op.?amp|operational|logic|flip.?flop|multiplexer|converter|microprocessor|combinational|sequential", "ese-ee/analog-digital-electronics"), (r"signal|system|laplace|fourier|z.?transform|sampling|convolution|dft|fft|fir|iir", "ese-ee/signals-systems"),
    (r"control|transfer function|routh|nyquist|bode|root locus|compensat|state space|stability", "ese-ee/control-systems"), (r"machine|transformer|induction|synchronous|dc motor|dc machine|generator|motor", "ese-ee/electrical-machines"),
    (r"power system|transmission|distribution|fault|protection|circuit breaker|relay|load flow|generation|switchgear|stability", "ese-ee/power-systems"), (r"power electronic|thyristor|scr|converter|inverter|chopper|rectifier|drive|smps|igbt", "ese-ee/power-electronics-drives"),
)
ESE_ET = R(
    (r"electromagnetic field|radio receiver", "ese-et/electromagnetics"), (r"materials and components", "ese-et/materials-science"),
    (r"basic electronics|diode|transistor|bjt|fet|mosfet|amplifier|oscillator|ic\b|integrated|op.?amp", "ese-et/basic-electronics"), (r"basic electrical|dc circuit|transformer|machine|battery", "ese-et/basic-electrical"), (r"material|crystal|ceramic|magnetic|nano", "ese-et/materials-science"),
    (r"measurement|instrument|transducer|telemetry", "ese-et/measurements-instrumentation"), (r"network|two.?port|laplace|graph|wye|delta|theorem", "ese-et/network-theory"), (r"analog|digital|logic|boolean|flip|filter|converter|timer", "ese-et/analog-digital-circuits"),
    (r"communication|modulation|am\b|fm\b|pcm|noise|information theory|tdma|cdma|ask|fsk|psk|optical", "ese-et/communication-systems"), (r"control|signal|stability|bode|nyquist|routh", "ese-et/control-systems"),
    (r"computer|architecture|operating system|database|cpu|memory|programming", "ese-et/computer-organization"), (r"electromagnet|maxwell|wave|transmission line|smith|waveguide|antenna", "ese-et/electromagnetics"),
    (r"vlsi|dsp|microprocessor|microcontroller|embedded|mems|sensor", "ese-et/advanced-electronics"), (r"network|cellular|microwave|satellite|radar|fibre|fiber|osi|tcp", "ese-et/advanced-communication"),
)
AF_ME = R(
    (r"mechanics|strength of materials|stress|strain|friction", "afcat-me/mechanics-som"), (r"thermodynamic|heat transfer|entropy|cycle", "afcat-me/thermodynamics"), (r"fluid|hydraulic|pump|turbine", "afcat-me/fluid-machines"),
    (r"theory of machines|machine design|gear|cam|vibration|bearing|shaft", "afcat-me/tom-design"), (r"material|manufactur|casting|welding|machining|metrology|heat treatment", "afcat-me/materials-manufacturing"),
    (r"engine|power plant|refrigerat|air.?condition|boiler", "afcat-me/ic-engines-power"), (r"aerodynamic|aircraft|flight|propulsion|aerospace", "afcat-me/aerodynamics"), (r"mathematics|physics|drawing|graphics", "afcat-me/maths-physics-drawing"),
)
AF_CS = R(
    (r"linux|unix|windows|operating", "afcat-cs/operating-systems"), (r"system analysis|management information|software|automation", "afcat-cs/software-engineering-toc"), (r"hardware|fundamentals|electronic principles", "afcat-cs/digital-logic-architecture"),
    (r"artificial intelligence", "afcat-cs/software-engineering-toc"),
    (r"data structure|algorithm|sorting|tree|graph|stack|queue|linked list|complexity", "afcat-cs/data-structures-algorithms"), (r"operating system|process|scheduling|deadlock|memory management|paging", "afcat-cs/operating-systems"),
    (r"database|dbms|sql|normali|transaction|er model", "afcat-cs/dbms"), (r"network|osi|tcp|routing|protocol|security", "afcat-cs/computer-networks"), (r"programming|c\+\+|\bc\b|java|python|object.?oriented|oop", "afcat-cs/programming-languages"),
    (r"software engineering|sdlc|testing|automata|compiler|formal language|theory of computation", "afcat-cs/software-engineering-toc"), (r"digital|logic|boolean|architecture|organi[sz]ation|cpu|microprocessor", "afcat-cs/digital-logic-architecture"),
)
AF_EE = R(
    (r"ohm|voltage|current|resistance|capacitor|inductor|alternating|energy and power|branch loop|filters|three phase|quantities and units|magnetism|electromagnetism|passive", "afcat-ee/circuits-networks"),
    (r"electromagnetic field|radio receiver|materials and components", "afcat-ee/communication-em"),
    (r"circuit|network|theorem|transient|resonance", "afcat-ee/circuits-networks"), (r"machine|transformer|motor|generator|power system|transmission|switchgear|protection", "afcat-ee/machines-power"), (r"measure|instrument|transducer|bridge", "afcat-ee/measurements"),
    (r"control|transfer function|stability|bode|nyquist", "afcat-ee/control-systems"), (r"analog|diode|transistor|amplifier|op.?amp|oscillator|power electronic", "afcat-ee/analog-electronics"), (r"digital|logic|flip|counter|microprocessor|memory", "afcat-ee/digital-microprocessors"),
    (r"communication|microwave|antenna|wave|telecom|modulation", "afcat-ee/communication-em"),
)
RULES = {"gk": GK, "nda-math": NDAM, "cds-math": CDSM, "eng": ENG, "csat": CSAT, "rea": REA, "ese-ce": ESE_CE, "ese-me": ESE_ME, "ese-ee": ESE_EE, "ese-et": ESE_ET, "afcat-me": AF_ME, "afcat-cs": AF_CS, "afcat-ee": AF_EE}
# course slug (number prefix) -> domain: topics of the course are labelled with that domain's rules. None = mixed mocks (left unlabelled for the classifier)
COURSE_DOMAIN = {
    "39354": "nda-math", "39390": "eng", "39408": "gk", "39439": "eng", "39480": "cds-math", "39512": "gk", "39565": "cds-math", "39613": "rea", "39732": "eng", "171433": "gk",
    "68901": "csat", "68991": "csat", "40117": "gk", "20713": "csat", "94273": "csat", "6332": "csat", "26275": "csat",
    "9886": "gk", "9980": "gk", "8552": "gk", "6186": "gk", "10392": "gk", "11322": "gk", "46537": "gk", "20423": "gk", "19939": "gk", "19966": "gk", "20144": "gk", "26475": "gk", "34562": "gk", "34610": "gk",
    "7540": "gk", "7776": "gk", "7777": "gk", "7778": "gk", "22874": "gk", "24116": "gk", "24122": "gk", "24145": "gk", "24155": "gk", "24156": "gk", "24196": "gk", "24227": "gk", "24228": "gk",
    "126249": "gk", "126521": "gk", "127035": "gk", "164596": "gk", "25142": "gk",
    "35901": "gk", "38143": "gk", "38249": "gk", "38329": "gk", "38426": "gk", "38463": "gk",
    "87683": "ese-ce", "88628": "ese-me",
}
# mock-series topics: a topic named like a subject gives the subject only (the classifier picks the chapter); "mock" / "full" topics stay unlabelled
SUBJECT_ONLY = R((r"^english|verbal", "def-eng"), (r"^(elementary )?math|numerical", ""), (r"^physics", "gs-sci/physics"), (r"^chemistry", "gs-sci/chemistry"), (r"^biology", "gs-sci/biology"),
                 (r"^general science", "gs-sci"), (r"^geography", "gs-geo"), (r"^(indian )?history|^medieval|^modern", "gs-his"), (r"^polity", "gs-pol"), (r"^economy|^economics", "gs-eco"), (r"^environment", "gs-env"))
COURSE_DEFAULT = {  # a course whose subject is known: topics that name no chapter ("Class 12", "Laxmikanth: Summary & Tests") still get the subject
    "35901": "gs-his", "38143": "gs-pol", "38249": "gs-geo", "38329": "gs-eco", "38426": "gs-sci", "38463": "gs-env",
    "9886": "gs-pol", "9980": "gs-geo", "8552": "gs-his", "6186": "gs-env", "10392": "gs-sci", "11322": "gs-eco", "46537": "gs-eco/social-sector", "7540": "gs-pol", "7776": "gs-his", "7777": "gs-geo",
    "7778": "gs-his/art-culture", "26475": "gs-pol", "34562": "gs-geo", "34610": "gs-env", "19939": "gs-his/art-culture", "19966": "gs-his/modern-history", "24116": "gs-geo", "24122": "gs-eco",
    "24145": "gs-pol", "24155": "gs-his", "24156": "gs-env", "24228": "gs-sci", "126249": "gs-pol", "126521": "gs-his", "127035": "gs-eco", "164596": "gs-pol",
    "39354": "nda-math", "39390": "def-eng", "39439": "def-eng", "39480": "cds-math", "39565": "cds-math", "39613": "def-rea", "39732": "def-eng", "68901": "csat/numeracy", "68991": "csat", "40117": "gs-sci",
    "87683": "ese-ce", "88628": "ese-me",
}
EXCLUDE = re.compile(r"notification|preparation tips|how to|syllabus|exam pattern|study plan|strategy|interview|ssb|psychology test", re.I)


# chapter -> [(regex over the source's topic name / title, subtopic id)]: arithmetic topics name their subtopic exactly, so the label becomes a full tag (final, no guessing)
SUB_MAP = {
    "cds-math/arithmetic": [(r"train|speed|distance|boat|stream|race|circular track|motion", "unitary-method-time-and-distance"), (r"work|pipe|cistern|chain rule|wages", "time-and-work"), (r"percent", "percentages"),
                            (r"interest|instalment|banker", "simple-and-compound-interest"), (r"profit|loss|discount", "profit-and-loss"), (r"ratio|proportion|variation|partnership", "ratio-proportion-and-variation"),
                            (r"average|mixture|alligation|\bages?\b", "average-mixture-and-ages"), (r"unitary", "unitary-method-time-and-distance")],
    "csat/numeracy": [(r"percent|ratio|proportion|partnership", "percentage-ratio-and-proportion"), (r"average|mixture|alligation|\bages?\b", "average-mixture-and-alligation"), (r"work|pipe|cistern|wages|chain rule", "time-work-and-wages"),
                      (r"train|speed|distance|boat|stream|race|motion", "time-speed-and-distance"), (r"profit|loss|discount|interest|instalment|banker", "profit-loss-and-interest"), (r"algebra|equation|quadratic|linear|surd|indices|logarithm", "algebra-and-equations"),
                      (r"geometry|mensuration|area|volume|triangle|circle|height", "geometry-and-mensuration"), (r"permutation|combination|probability|chance", "permutation-combination-and-probability"), (r"number|hcf|lcm|divisib|simplification|fraction|decimal|square|cube|root", "number-system-and-divisibility")],
}


def with_sub(lab, name):
    for rx, sid in SUB_MAP.get(lab, []):
        if re.search(rx, name, re.I):
            return f"{lab}/{sid}"
    return lab


def label(pool, slug, topic_name, test_title):
    num = slug.split("_")[0]
    dom = COURSE_DOMAIN.get(num)
    txt = f"{topic_name} | {test_title}"
    if EXCLUDE.search(txt):
        return "-"
    if dom:
        for rx, lab in RULES[dom]:
            if rx.search(topic_name) or (rx.search(test_title) and not re.search(r"\btest\s*\d+$|\bmock\b", test_title, re.I)):
                return None if lab == "-?" else with_sub(lab, txt)
        d = COURSE_DEFAULT.get(num)
        return with_sub(d, txt) if d else None
    for rx, lab in SUBJECT_ONLY:  # mock-series courses
        if rx.search(topic_name) and lab:
            return lab
    return None


def main(pools=None):
    d = json.loads((REPO / "sources/syllabus/defence/edurev_tests.json").read_text())
    for pool, courses in d.items():
        if pools and pool not in pools:
            continue
        labels, missing = {}, Counter()
        for slug, tree in courses.items():
            for tslug, t in tree.items():
                for tid, title in t["tests"].items():
                    lab = label(pool, slug, t["name"], title)
                    if lab:
                        labels[tid] = lab
                    elif COURSE_DOMAIN.get(slug.split("_")[0]):
                        missing[(slug.split("_")[0], t["name"][:40])] += 1
        out = REPO / f"sources/web/edurev/{pool}.labels.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(labels))
        n = sum(len(t["tests"]) for c in courses.values() for t in c.values())
        print(f"{pool}: {len(labels)} of {n} tests labelled; unlabelled topics of domain courses: {sum(missing.values())}")
        for (c, name), k in missing.most_common(40):
            print("   ", c, name, k)


# ---- Examveda: sources/web/examveda/<pool>/<category>__<topic>.json; the category picks the rule set, the topic slug names the chapter
EV_DOMAIN = {  # (pool, category) -> rule domain or a fixed label ("=subject/chapter")
    ("afcat", "competitive-english"): "eng", ("afcat", "general-knowledge"): "gk", ("afcat", "general-science"): "gk", ("afcat", "non-verbal-reasoning"): "=def-rea/non-verbal-reasoning",
    ("afcat", "mechanical-engineering"): "afcat-me", ("afcat", "electrical-engineering"): "afcat-ee", ("afcat", "electronics-and-communications-engineering"): "afcat-ee", ("afcat", "computer-science"): "afcat-cs",
    ("capf_ac", "competitive-reasoning"): "rea", ("capf_ac", "arithmetic-ability"): "=csat/numeracy", ("capf_ac", "data-interpretation"): "=csat/data-interpretation",
    ("cds", "arithmetic-ability"): "cds-math",
    ("upsc_ese", "civil-engineering"): "ese-ce", ("upsc_ese", "mechanical-engineering"): "ese-me", ("upsc_ese", "electrical-engineering"): "ese-ee", ("upsc_ese", "electronics-and-communications-engineering"): "ese-et",
    ("upsc_ese", "engineering-maths"): "=ese-gs/engineering-mathematics", ("upsc_ese", "computer-science"): "=ese-ee/computer-fundamentals",
    ("afcat", "computer-fundamentals"): "afcat-cs", ("afcat", "database"): "=afcat-cs/dbms", ("afcat", "sql"): "=afcat-cs/dbms", ("afcat", "networking"): "=afcat-cs/computer-networks",
    ("afcat", "c-program"): "=afcat-cs/programming-languages", ("afcat", "c-plus-plus-programming"): "=afcat-cs/programming-languages", ("afcat", "java-program"): "=afcat-cs/programming-languages",
    ("afcat", "engineering-physics"): "=afcat-me/maths-physics-drawing",
}
IB_DOMAIN = {  # IndiaBIX categories
    ("afcat", "general-knowledge"): "gk", ("afcat", "current-affairs"): "=gs-cur/national-affairs", ("afcat", "verbal-ability"): "eng", ("afcat", "verbal-reasoning"): "rea", ("afcat", "logical-reasoning"): "rea",
    ("afcat", "non-verbal-reasoning"): "=def-rea/non-verbal-reasoning", ("afcat", "mechanical-engineering"): "afcat-me", ("afcat", "electrical-engineering"): "afcat-ee",
    ("afcat", "electronics-and-communication-engineering"): "afcat-ee", ("afcat", "computer-science"): "afcat-cs", ("afcat", "database"): "=afcat-cs/dbms", ("afcat", "networking"): "=afcat-cs/computer-networks",
    ("afcat", "c-programming"): "=afcat-cs/programming-languages", ("afcat", "cpp-programming"): "=afcat-cs/programming-languages", ("afcat", "java-programming"): "=afcat-cs/programming-languages",
    ("capf_ac", "aptitude"): "=csat/numeracy", ("capf_ac", "data-interpretation"): "=csat/data-interpretation", ("capf_ac", "logical-reasoning"): "rea", ("cds", "aptitude"): "cds-math",
    ("upsc_ese", "civil-engineering"): "ese-ce", ("upsc_ese", "mechanical-engineering"): "ese-me", ("upsc_ese", "electrical-engineering"): "ese-ee", ("upsc_ese", "electronics-and-communication-engineering"): "ese-et",
    ("upsc_ese", "computer-science"): "=ese-ee/computer-fundamentals",
}
CAPF_LOGIC = re.compile(r"syllogism|argument|assumption|statement|conclusion|cause|decision|course of action|inference|deduction|venn|reason", re.I)


def examveda_labels(pool, site="examveda"):
    out, miss = {}, Counter()
    table = EV_DOMAIN if site == "examveda" else IB_DOMAIN
    for f in sorted((REPO / f"sources/web/{site}/{pool}").glob("*.json")):
        cat, _, topic = f.stem.partition("__")
        cat = cat.removeprefix("mcq-question-on-")
        dom = table.get((pool, cat))
        if dom is None:
            continue
        name = topic.replace("-", " ")
        if dom.startswith("="):
            out[f.stem] = with_sub(dom[1:], name)
            continue
        lab = None
        if dom == "rea" and CAPF_LOGIC.search(name):
            lab = "csat/logical-reasoning"
        else:
            for rx, l in RULES[dom]:
                if rx.search(name):
                    lab = None if l == "-?" else l
                    break
        if lab:
            out[f.stem] = with_sub(lab, name)
        else:
            sub = {"eng": "def-eng", "gk": "", "rea": "def-rea", "cds-math": "cds-math", "afcat-me": "afcat-me", "afcat-ee": "afcat-ee", "afcat-cs": "afcat-cs", "ese-ce": "ese-ce", "ese-me": "ese-me",
                   "ese-ee": "ese-ee", "ese-et": "ese-et"}.get(dom)  # subject only: the classifier picks the chapter
            if sub:
                out[f.stem] = sub
            miss[(cat, name[:40])] += 1
    (REPO / f"sources/web/{site}/{pool}.labels.json").write_text(json.dumps(out))
    print(f"{site} {pool}: {len(out)} topic files labelled; topics without a chapter rule: {sum(miss.values())}")
    for (c, n), k in miss.most_common(25):
        print("   ", c, n)


IASBABA_SUBJECT = [(r"polity|governance", "gs-pol"), (r"econom", "gs-eco"), (r"art\s*&?\s*culture|culture", "gs-his/art-culture"), (r"histor", "gs-his"), (r"geograph", "gs-geo"), (r"environment|ecology", "gs-env"),
                   (r"sci(ence)?\s*&?\s*tech|science|technology", "gs-sci"), (r"csat", "csat"), (r"international|\bir\b", "gs-cur/international-affairs"), (r"current affairs", "gs-cur/national-affairs")]


def iasbaba_labels(pool):
    """IASbaba posts are titled by subject ("... POLITY [Day 44]", "... ENVIRONMENT and SCI-TECH ..."): subject-only label (the classifier picks the chapter); mixed titles stay unlabelled."""
    out = {}
    for f in sorted((REPO / f"sources/web/iasbaba/{pool}").glob("*.json")):
        if f.name.startswith("_"):
            continue
        title = json.loads(f.read_text())["title"]
        hits = [lab for rx, lab in IASBABA_SUBJECT if re.search(rx, title, re.I)]
        if len(hits) == 1 or (hits and len({h.split("/")[0] for h in hits}) == 1):
            out[f.stem] = hits[0]
    (REPO / f"sources/web/iasbaba/{pool}.labels.json").write_text(json.dumps(out))
    print(f"iasbaba {pool}: {len(out)} posts labelled")


if __name__ == "__main__" and ("--examveda" in sys.argv or "--indiabix" in sys.argv or "--iasbaba" in sys.argv):
    for pool in [a for a in sys.argv[1:] if not a.startswith("--")]:
        if "--iasbaba" in sys.argv:
            iasbaba_labels(pool)
        else:
            examveda_labels(pool, "indiabix" if "--indiabix" in sys.argv else "examveda")
    sys.exit(0)


if __name__ == "__main__":
    main(set(sys.argv[1:]))
