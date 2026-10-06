#!/usr/bin/env python3
"""Map each source's OWN topic labels onto the SSC taxonomy (tools/add_ssc.py): sources/web/<site>/ssc_cgl.labels.json and ssc_je.labels.json
= {test/page id: "subject/chapter" | "subject" | "-"}.
  "subject/chapter" - the source files the test under a topic that is exactly that chapter (beats any classifier; also training gold)
  "subject"         - the source's topic is broader than our chapters (EduRev "General Science", "Indian History"): subject fixed, the embedding
                      classifier trained on the exact labels picks the chapter
  "-"               - outside the SSC syllabus (Cisco routing, Tally, control systems...): excluded
Rules are ordered regexes on the source's topic slug; the first match wins. No LLM involved.
    python3 tools/ssc_labels.py            (needs sources/syllabus/ssc_cgl/topics.json from tools/edurev_labels.py, and the scraped Examveda files)
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
W = REPO / "sources/web"

# ---- EduRev: topic slug (course = subject) -> chapter id
EDU = {
    "ssc-rea": [
        (r"^analogy", "analogy"), (r"^(classification|odd-man)", "classification"), (r"^blood", "blood-relations"), (r"^clock", "clock-and-calendar"),
        (r"^(coded-inequality|coding|input-output)", "coding-decoding"), (r"^(counting|embedded)", "counting-embedded"), (r"^cubes", "dice-cubes"),
        (r"^data-suff", "data-sufficiency"), (r"^(direction|distance-and)", "direction-distance"), (r"^(figure-|matrix|pattern-comp)", "figure-patterns"),
        (r"^(inserting|number-alpha)", "series"), (r"^(logical-sequence|logical-arrangement)", "ranking-order"), (r"^mathematical|^arithmetic-reasoning", "mathematical-operations"),
        (r"^mirror", "mirror-water-images"), (r"^paper-fold", "paper-folding"), (r"^(puzzles|seating)", "seating-puzzles"), (r"^statement-and-concl|^arguments|^assumptions|^assertion|^cause-and|^evaluating", "statement-conclusion"),
        (r"^syllogism", "syllogism"), (r"^venn", "venn-diagrams"), (r"^word-formation", "word-formation"),
        (r"^(critical|decision|problem-solving)", "logical-reasoning"),
        (r"^(general-reasoning|non-verbal|general-intelligence|topic-wise|flashcards|mind-maps|ppts|quick-rev|tips|how-to|reasoning-videos)", None),
    ],
    "ssc-qa": [
        (r"^(algebra|linear-eq|quadratic|graph-of-linear|.*progressions)", "algebra"), (r"^averages", "average"), (r"^(banker|compound-simple)", "interest"),
        (r"^(bar-charts|line-charts|pie-charts|table-charts|radar|data-interpretation)", "data-interpretation"), (r"^(boats|speed-distance|problems-based-on-trains|races)", "time-speed-distance"),
        (r"^(circles|triangles|geometry|coordinate|quadrilaterals)", "geometry"), (r"^clock-and-cal", "@ssc-rea/clock-and-calendar"), (r"^data-suff", "@ssc-rea/data-sufficiency"),
        (r"^(discount|profit-loss)", "profit-loss-discount"), (r"^(fractions|simplification|square-roots)", "simplification-and-approximation"), (r"^hcf", "hcf-lcm"),
        (r"^height", "heights-and-distances"), (r"^(indices|logarithms)", "surds-indices-and-logarithms"), (r"^mensuration", "mensuration-3d"), (r"^mixtures", "mixture-alligation"),
        (r"^number-series", "@ssc-rea/series"), (r"^(number-system|digit-sum)", "number-system"), (r"^partnership", "partnership"), (r"^percentage", "percentage"),
        (r"^(permutations|probability|statistics)", "statistics-probability"), (r"^(pipes|time-and-work)", "time-and-work"), (r"^(unitary|ratio)", "ratio-and-proportion"),
        (r"^problem-on-ages", "ages"), (r"^trigonometry", "trigonometry"),
        (r"^(flashcards|mind-maps|ppts|quick-rev|tips|how-to|vedic|topic-wise|quantitative-aptitude-r-s)", None),
    ],
    "ssc-eng": [
        (r"^(active-passive|voice)", "active-passive"), (r"^speeches", ""), (r"^direct-and-indirect", "direct-indirect"), (r"^antonyms", "antonyms"), (r"^synonyms", "synonyms"),
        (r"^(error-spotting|spotting-errors)", "error-spotting"), (r"^(fill-in|sentence-completion)", "fill-in-the-blanks"), (r"^(idioms|phrases)", "idioms-phrases"),
        (r"^one-word", "one-word-substitution"), (r"^(para-?jumbles|rearrangement)", "para-jumbles"), (r"^reading", "reading-comprehension"),
        (r"^(selecting-the-correct|sentence-corr|sentence-impr|sentence-transf|sentences)", "sentence-improvement"), (r"^spellings", "spelling"),
        (r"^(paronyms|vocabulary)", "vocabulary"),
        (r"^(adjectives|adverbs|articles|modals|noun|prepositions|pronoun|verbs|tenses|.*tense)", "grammar"),
        (r"^(flashcards|mind-map|ppts|quick-rev|tips|how-to|video|miscellaneous|english-language)", None),
    ],
    "ssc-cs": [
        (r"^(computer-abbrev|database)", "database-abbreviations"), (r"^(computer-arch|computer-hardware|computer-memory|data-representation|introduction)", "basics-hardware"),
        (r"^(computer-security|data-communication)", "networking-security"), (r"^(computer-software|microsoft-windows|operating|programming)", "software-os"),
        (r"^internet", "internet-email"), (r"^microsoft-office", "ms-office"), (r"^(overview-of-future|miscellaneous)", "database-abbreviations"),
        (r"^(flashcards|mind-maps|how-to|keyboard)", None),
    ],
    "ssc-stat": [
        (r"^collection", "data-presentation"), (r"^correlation", "correlation-regression"), (r"^index|^time-series", "index-time-series"), (r"^measures-of-central", "central-tendency"),
        (r"^measures-of-disp", "dispersion"), (r"^moments", "moments-skewness"), (r"^probability", "probability-theory"), (r"^sampling", "sampling-inference"), (r"^how-to", None),
    ],
    "ssc-gs": [
        (r"^(flashcards|mind-maps|ppt|quick-rev|how-to|cheat-sheets-for|main-topics|ncert|mnemonics|general-awareness-lucent|general-knowledge-at|general-studies-videos|ca$|ministry-wise|old-but|recent-gov|flagship|government-schemes|static-general)", None),
        (r"(ancient-history|vedic|mauryan|gupta|sangam|indus-valley|mahajanapada|buddhism|post-maurya|ancient|sources-of-indian|cheat-sheet-ancient)", "history-ancient"),
        (r"(medieval|sultanate|mughal|vijayanagar|maratha|chola|northern-india-800|provincial-dynasties|religious-movements|decline-of-mughal)", "history-medieval"),
        (r"(modern-history|freedom|revolt|east-india|advent|british|reform-movements|nationalism|awakening|expansion-of)", "history-modern"),
        (r"(constitution|fundamental|directive|preamble|parliament|president|prime-minister|governor|chief-minister|high-court|supreme-court|elections|citizenship|attorney|comptroller|union-and|union-exec|union-public|state-exec|local-self|amendments|constitutional-bodies|non-constitutional|niti-aayog|legislatures|articles-|central-council|indian-polity|intelligence|political-parties)", "polity"),
        (r"(indian-economy|economics|budget|capital-market|money|national-income|planning|poverty|price-and|tax-structure|demand|supply|market-and|land-reforms|food-security|industries|rural-development|human-development|different-types-of-index|introduction-to-economics)", "economy"),
        (r"(indian-geography|himalayas|indo-gangetic|peninsular|indian-coastal|drainage|monsoon|^soils|^climate$|^resources|transport-in-india|population|physiographic|deserts|indian-thematic)", "geography-india"),
        (r"(world-geography|geomorphology|climatology|oceanography|introduction-to-earth|economic-geography|geographical)", "geography-world"),
        (r"(environment|biodiversity|ecology|wildlife|greenhouse)", "environment"),
        (r"(science-and-technology|space|defence|nuclear|atomic|computer-and-information|telecommunication)", "science-technology"),
        (r"(unesco|monuments|tourist|great-works|books-and|crematorium)", "art-culture"),
        (r"(awards|abbreviations|countries-with|first-in|important-dates|foundation-day|national-|famous-|fathers|sobriquets|superlatives|union-territories|renamed|news-agencies|newspapers|official-books|sports|united-nations|international-org|seven-wonders|symbols)", "static-gk"),
        (r"^(physics|chemistry|biology)$", "@self"), (r"^biotech", "biology"),
        (r"(general-science|^science$|general-knowledge|^history$|indian-history|^geography$|^india-$|^world-$|^polity$|^economics$|^agriculture)", ""),
    ],
}

# ---- Examveda: "<category>/<topic>" -> "subject/chapter" ; "subject" ; "-"
EV = [
    # reasoning (verbal + non-verbal)
    (r"competitive-reasoning/(analogy)$", "ssc-rea/analogy"), (r"competitive-reasoning/(classification|odd-man-out|verbal-classification)$", "ssc-rea/classification"),
    (r"competitive-reasoning/(number-series-completion|series-completion|continuous-pattern-series|letter-and-symbol-series|missing-number-finding|missing-character-finding)$", "ssc-rea/series"),
    (r"competitive-reasoning/logical-sequence-of-words", "ssc-rea/ranking-order"), (r"competitive-reasoning/(coding-and-decoding|artificial-language)$", "ssc-rea/coding-decoding"),
    (r"competitive-reasoning/direction-sense", "ssc-rea/direction-distance"), (r"competitive-reasoning/puzzle", "ssc-rea/seating-puzzles"),
    (r"competitive-reasoning/(statement-and-assumption|statement-and-arguments|course-of-action|statement-and-conclusion|cause-and-effect-test|statement-conclusions-and-inferences|analyzing-arguments)$", "ssc-rea/statement-conclusion"),
    (r"competitive-reasoning/data-sufficiency", "ssc-rea/data-sufficiency"), (r"competitive-reasoning/syllogisms", "ssc-rea/syllogism"),
    (r"competitive-reasoning/arithmetic-reasoning", "ssc-rea/mathematical-operations"), (r"competitive-reasoning/blood-relation", "ssc-rea/blood-relations"),
    (r"competitive-reasoning/", "ssc-rea/logical-reasoning"),
    (r"non-verbal-reasoning/analogy", "ssc-rea/analogy"), (r"non-verbal-reasoning/classification", "ssc-rea/classification"), (r"non-verbal-reasoning/cubes", "ssc-rea/dice-cubes"),
    (r"non-verbal-reasoning/(mirror|water)", "ssc-rea/mirror-water-images"), (r"non-verbal-reasoning/paper", "ssc-rea/paper-folding"), (r"non-verbal-reasoning/spotting", "ssc-rea/counting-embedded"),
    (r"non-verbal-reasoning/", "ssc-rea/figure-patterns"),
    # quant
    (r"arithmetic-ability/(calendar|clock)$", "ssc-rea/clock-and-calendar"), (r"arithmetic-ability/average", "ssc-qa/average"),
    (r"arithmetic-ability/(interest|compound-interest|true-discount|bankers-discount)$", "ssc-qa/interest"), (r"arithmetic-ability/(number-system|problems-on-numbers)$", "ssc-qa/number-system"),
    (r"arithmetic-ability/percentage", "ssc-qa/percentage"), (r"arithmetic-ability/progressions", "ssc-qa/algebra"), (r"arithmetic-ability/ratio", "ssc-qa/ratio-and-proportion"),
    (r"arithmetic-ability/profit-and-loss", "ssc-qa/profit-loss-discount"), (r"arithmetic-ability/(speed-time-and-distance|problems-on-trains|boats-and-streams|races-and-games)$", "ssc-qa/time-speed-distance"),
    (r"arithmetic-ability/(time-and-work|pipes-and-cistern|chain-rule)$", "ssc-qa/time-and-work"), (r"arithmetic-ability/(permutation-and-combination|probability)$", "ssc-qa/statistics-probability"),
    (r"arithmetic-ability/alligation", "ssc-qa/mixture-alligation"), (r"arithmetic-ability/(triangles|geometry|coordinate-geometry|circular-measurement-of-angle)$", "ssc-qa/geometry"),
    (r"arithmetic-ability/partnership", "ssc-qa/partnership"), (r"arithmetic-ability/height-and-distance", "ssc-qa/heights-and-distances"), (r"arithmetic-ability/problems-on-ages", "ssc-qa/ages"),
    (r"arithmetic-ability/area$", "ssc-qa/mensuration-2d"), (r"arithmetic-ability/(volume-and-surface-area|mensuration-3d)$", "ssc-qa/mensuration-3d"), (r"arithmetic-ability/mensuration-2d", "ssc-qa/mensuration-2d"),
    (r"arithmetic-ability/problems-on-h\.c\.f", "ssc-qa/hcf-lcm"), (r"arithmetic-ability/(decimal-fraction|simplification|square-root-and-cube-root)$", "ssc-qa/simplification-and-approximation"),
    (r"arithmetic-ability/(surds-and-indices|logarithm)$", "ssc-qa/surds-indices-and-logarithms"), (r"arithmetic-ability/trigonometry", "ssc-qa/trigonometry"), (r"arithmetic-ability/algebra", "ssc-qa/algebra"),
    (r"arithmetic-ability/stocks", "-"),
    (r"data-interpretation/", "ssc-qa/data-interpretation"),
    # english
    (r"competitive-english/antonyms", "ssc-eng/antonyms"), (r"competitive-english/synonyms", "ssc-eng/synonyms"), (r"competitive-english/(articles|grammar|preposition|tenses)$", "ssc-eng/grammar"),
    (r"competitive-english/common-error", "ssc-eng/error-spotting"), (r"competitive-english/(completing-statements|sentence-completion|selecting-words)$", "ssc-eng/fill-in-the-blanks"),
    (r"competitive-english/direct-and-indirect", "ssc-eng/direct-indirect"), (r"competitive-english/idioms", "ssc-eng/idioms-phrases"), (r"competitive-english/one-word", "ssc-eng/one-word-substitution"),
    (r"competitive-english/(ordering-of-sentences|ordering-of-words)$", "ssc-eng/para-jumbles"), (r"competitive-english/(sentence-correction|sentence-improvement|sentence-formation)$", "ssc-eng/sentence-improvement"),
    (r"competitive-english/spelling", "ssc-eng/spelling"), (r"competitive-english/verbal-analogies", "ssc-rea/analogy"), (r"competitive-english/voice", "ssc-eng/active-passive"),
    # general awareness
    (r"general-knowledge/(awards-and-honours|basic-general-knowledge|days-and-years|famous-personalities|indian-railway|sports|teaching-and-research|world-organisations)$", "ssc-gs/static-gk"),
    (r"general-knowledge/(biology)$", "ssc-gs/biology"), (r"general-knowledge/chemistry$", "ssc-gs/chemistry"), (r"general-knowledge/physics$", "ssc-gs/physics"),
    (r"general-knowledge/(books-and-authors|indian-culture|famous-places-in-india)$", "ssc-gs/art-culture"), (r"general-knowledge/environmental-science", "ssc-gs/environment"),
    (r"general-knowledge/general-science", "ssc-gs"), (r"general-knowledge/indian-economy", "ssc-gs/economy"), (r"general-knowledge/indian-politics", "ssc-gs/polity"),
    (r"general-knowledge/(inventions|technology)$", "ssc-gs/science-technology"), (r"general-knowledge/world-geography", "ssc-gs/geography-world"),
    # CGL Paper-III finance & economics, Paper-II statistics
    (r"commerce/accounting$", "ssc-fin/accounting-fundamentals"), (r"commerce/(auditing|gst|income-tax-and-corporate-tax)$", "ssc-fin/auditing-taxation"), (r"commerce/costing$", "ssc-fin/cost-management-accounting"),
    (r"commerce/(economics)$", "ssc-fin/economics-public-finance"), (r"commerce/(financial-management|banking-and-financial-institutions|insurance)$", "ssc-fin/financial-management"),
    (r"commerce/business-statistics", "ssc-stat"), (r"banking-awareness/", "ssc-fin/financial-management"), (r"management/management-accounting", "ssc-fin/cost-management-accounting"),
    (r"management/(managerial-economics)$", "ssc-fin/economics-public-finance"), (r"management/business-statistics", "ssc-stat"), (r"management/financial-management", "ssc-fin/financial-management"),
    (r"engineering-maths/probability-and-statistics", "ssc-stat/probability-theory"),
    (r"computer-science/(computer-hardware|computer-architecture)$", "ssc-cs/basics-hardware"), (r"computer-science/database-systems", "ssc-cs/database-abbreviations"),
    (r"computer-science/disk-operating-system", "ssc-cs/software-os"),
    # computer
    (r"computer-fundamentals/(computer-fundamental-miscellaneous)$", "ssc-cs/basics-hardware"), (r"computer-fundamentals/internet", "ssc-cs/internet-email"),
    (r"computer-fundamentals/(microsoft-windows|operating-system)$", "ssc-cs/software-os"), (r"computer-fundamentals/ms-access", "ssc-cs/database-abbreviations"),
    (r"computer-fundamentals/(ms-excel|ms-word|power-point)$", "ssc-cs/ms-office"), (r"computer-fundamentals/tally", "-"),
    (r"networking/(networking-basics|security)$", "ssc-cs/networking-security"), (r"networking/", "-"),
    # JE civil
    (r"civil-engineering/(airport|docks|highway|railway|tunnel)", "ssc-ce/transportation"), (r"civil-engineering/(applied-mechanics|strength-of-materials)", "ssc-ce/mechanics-som"),
    (r"civil-engineering/(building-construction|building-maintenance|building-materials|construction-planning|design-of-masonry)", "ssc-ce/building-materials"),
    (r"civil-engineering/(concrete-technology|rcc-structures)", "ssc-ce/concrete-rcc"), (r"civil-engineering/design-of-steel", "ssc-ce/steel-structures"),
    (r"civil-engineering/elements-of-remote", "ssc-ce/surveying"), (r"civil-engineering/engineering-economics", "-"), (r"civil-engineering/estimating", "ssc-ce/estimating-costing"),
    (r"civil-engineering/(environmental|waste-water|water-supply)", "ssc-ce/environmental"), (r"civil-engineering/hydraulics", "ssc-ce/fluid-hydraulics"),
    (r"civil-engineering/irrigation", "ssc-ce/hydrology-irrigation"), (r"civil-engineering/soil", "ssc-ce/soil-mechanics"),
    (r"civil-engineering/(structural-analysis|theory-of-structures)", "ssc-ce/structural-analysis"), (r"civil-engineering/surveying", "ssc-ce/surveying"),
    # JE electrical
    (r"electrical-engineering/(ohms-law|voltage|series|parallel|current-electricity|capacitors|electrical-inductors|electrostatics|magnetism|electromagnetic|magnetic-circuit|circuit-theorems-and|branch|rc-circuits|rl-circuits|rlc|time-response|energy-and-power|passive-filters|electrical-engineering-materials)", "ssc-ee/basic-electrical"),
    (r"electrical-engineering/(alternating|a\.c|circuit-theorems-in-ac|three-phase)", "ssc-ee/ac-fundamentals"), (r"electrical-engineering/electronics-and-instrumentation", "ssc-ee/measurements"),
    (r"electrical-engineering/(d\.c\.|transformers|polyphase|single-phase|synchronous|electrical-machine|industrial-drivers)", "ssc-ee/machines"),
    (r"electrical-engineering/(transmission|switchgear|power-plant|economics-of-power|earthing|electrical-cables)", "ssc-ee/power-systems"),
    (r"electrical-engineering/(electric-traction|heating|electrolysis)", "ssc-ee/utilization-estimation"),
    (r"electrical-engineering/(semiconductor|transistors|fet|amplifiers|single-stage|multistage|transistor-audio|op-amp|oscillators|integrated|rectifiers|silicon|regulated|solid-state|hybrid)", "ssc-ee/electronics"),
    (r"electrical-engineering/", "-"),
    # JE mechanical
    (r"mechanical-engineering/(automobile|compressors|engineering-thermodynamics|heat-and-mass|internal-combustion|power-plant|refrigeration|steam)", "ssc-me/thermal"),
    (r"mechanical-engineering/engineering-drawing", "-"), (r"mechanical-engineering/engineering-materials", "ssc-me/materials"), (r"mechanical-engineering/engineering-mechanics", "ssc-me/mechanics-som"),
    (r"mechanical-engineering/hydraulics", "ssc-me/fluid-machinery"), (r"mechanical-engineering/industrial", "ssc-me/industrial-metrology"),
    (r"mechanical-engineering/(machine-design|theory-of-machine)", "ssc-me/tom-design"), (r"mechanical-engineering/(manufacturing|workshop)", "ssc-me/manufacturing"),
    (r"mechanical-engineering/strength", "ssc-me/mechanics-som"),
]


# ---- IndiaBIX: "<category>/<topic>"
IB = [
    (r"aptitude/alligation", "ssc-qa/mixture-alligation"), (r"aptitude/area$", "ssc-qa/mensuration-2d"), (r"aptitude/average", "ssc-qa/average"),
    (r"aptitude/(bankers-discount|true-discount|compound-interest|simple-interest)$", "ssc-qa/interest"), (r"aptitude/(boats-and-streams|time-and-distance|problems-on-trains|races-and-games)$", "ssc-qa/time-speed-distance"),
    (r"aptitude/(calendar|clock)$", "ssc-rea/clock-and-calendar"), (r"aptitude/(chain-rule|pipes-and-cistern|time-and-work)$", "ssc-qa/time-and-work"),
    (r"aptitude/(decimal-fraction|simplification|square-root-and-cube-root)$", "ssc-qa/simplification-and-approximation"), (r"aptitude/height-and-distance", "ssc-qa/heights-and-distances"),
    (r"aptitude/(logarithm|surds-and-indices)$", "ssc-qa/surds-indices-and-logarithms"), (r"aptitude/(numbers|problems-on-numbers)$", "ssc-qa/number-system"),
    (r"aptitude/odd-man-out", "ssc-rea"), (r"aptitude/partnership", "ssc-qa/partnership"), (r"aptitude/percentage", "ssc-qa/percentage"),
    (r"aptitude/(permutation-and-combination|probability)$", "ssc-qa/statistics-probability"), (r"aptitude/problems-on-ages", "ssc-qa/ages"), (r"aptitude/problems-on-hcf", "ssc-qa/hcf-lcm"),
    (r"aptitude/profit-and-loss", "ssc-qa/profit-loss-discount"), (r"aptitude/ratio", "ssc-qa/ratio-and-proportion"), (r"aptitude/stocks", "-"), (r"aptitude/volume", "ssc-qa/mensuration-3d"),
    (r"logical-reasoning/analogies", "ssc-rea/analogy"), (r"logical-reasoning/(analyzing-arguments|cause-and-effect|course-of-action|statement-)", "ssc-rea/statement-conclusion"),
    (r"logical-reasoning/artificial-language", "ssc-rea/coding-decoding"), (r"logical-reasoning/(letter-and-symbol-series|number-series)$", "ssc-rea/series"),
    (r"logical-reasoning/verbal-classification", "ssc-rea/classification"), (r"logical-reasoning/", "ssc-rea/logical-reasoning"),
    (r"verbal-reasoning/analogy", "ssc-rea/analogy"), (r"verbal-reasoning/arithmetic-reasoning", "ssc-rea/mathematical-operations"), (r"verbal-reasoning/blood-relation", "ssc-rea/blood-relations"),
    (r"verbal-reasoning/cause-and-effect", "ssc-rea/statement-conclusion"), (r"verbal-reasoning/classification", "ssc-rea/classification"), (r"verbal-reasoning/(cube-and-cuboid|dice)$", "ssc-rea/dice-cubes"),
    (r"verbal-reasoning/data-sufficiency", "ssc-rea/data-sufficiency"), (r"verbal-reasoning/direction", "ssc-rea/direction-distance"), (r"verbal-reasoning/logical-sequence", "ssc-rea/ranking-order"),
    (r"verbal-reasoning/seating", "ssc-rea/seating-puzzles"), (r"verbal-reasoning/series-completion", "ssc-rea/series"), (r"verbal-reasoning/syllogism", "ssc-rea/syllogism"),
    (r"verbal-reasoning/venn", "ssc-rea/venn-diagrams"), (r"verbal-reasoning/", "ssc-rea/logical-reasoning"),
    (r"non-verbal-reasoning/analogy", "ssc-rea/analogy"), (r"non-verbal-reasoning/classification", "ssc-rea/classification"), (r"non-verbal-reasoning/cubes", "ssc-rea/dice-cubes"),
    (r"non-verbal-reasoning/embedded", "ssc-rea/counting-embedded"), (r"non-verbal-reasoning/(mirror|water)", "ssc-rea/mirror-water-images"), (r"non-verbal-reasoning/paper", "ssc-rea/paper-folding"),
    (r"non-verbal-reasoning/", "ssc-rea/figure-patterns"),
    (r"verbal-ability/antonyms", "ssc-eng/antonyms"), (r"verbal-ability/synonyms", "ssc-eng/synonyms"), (r"verbal-ability/change-of-speech", "ssc-eng/direct-indirect"),
    (r"verbal-ability/change-of-voice", "ssc-eng/active-passive"), (r"verbal-ability/closet-test", "ssc-eng/reading-comprehension"), (r"verbal-ability/(completing-statements|selecting-words)$", "ssc-eng/fill-in-the-blanks"),
    (r"verbal-ability/comprehension", "ssc-eng/reading-comprehension"), (r"verbal-ability/idioms", "ssc-eng/idioms-phrases"), (r"verbal-ability/one-word", "ssc-eng/one-word-substitution"),
    (r"verbal-ability/(ordering-of-sentences|ordering-of-words|paragraph-formation)$", "ssc-eng/para-jumbles"), (r"verbal-ability/(sentence-correction|sentence-formation|sentence-improvement)$", "ssc-eng/sentence-improvement"),
    (r"verbal-ability/spellings", "ssc-eng/spelling"), (r"verbal-ability/spotting-errors", "ssc-eng/error-spotting"), (r"verbal-ability/verbal-analogies", "ssc-rea/analogy"),
    (r"general-knowledge/(basic-general-knowledge|days-and-years|famous-personalities|honours-and-awards|sports|world-organisations)$", "ssc-gs/static-gk"), (r"general-knowledge/biology", "ssc-gs/biology"),
    (r"general-knowledge/(books-and-authors|famous-places-in-india|indian-culture)$", "ssc-gs/art-culture"), (r"general-knowledge/chemistry", "ssc-gs/chemistry"), (r"general-knowledge/physics", "ssc-gs/physics"),
    (r"general-knowledge/(general-science|indian-history)$", "ssc-gs"), (r"general-knowledge/indian-economy", "ssc-gs/economy"), (r"general-knowledge/indian-geography", "ssc-gs/geography-india"),
    (r"general-knowledge/indian-politics", "ssc-gs/polity"), (r"general-knowledge/(inventions|technology)$", "ssc-gs/science-technology"), (r"general-knowledge/world-geography", "ssc-gs/geography-world"),
    (r"data-interpretation/", "ssc-qa/data-interpretation"), (r"computer-science/(computer-fundamentals|computer-hardware)", "ssc-cs/basics-hardware"), (r"computer-science/database-systems", "ssc-cs/database-abbreviations"), (r"computer-science/operating-systems", "ssc-cs/software-os"), (r"current-affairs/", "ssc-gs/current-affairs"),
    (r"civil-engineering/(advanced-surveying|surveying|elements-of-remote)", "ssc-ce/surveying"), (r"civil-engineering/(airport|docks|highway|railways|tunnelling)", "ssc-ce/transportation"),
    (r"civil-engineering/(applied-mechanics|strength-of-materials|si-units)", "ssc-ce/mechanics-som"), (r"civil-engineering/(building-construction|building-materials|construction-management)", "ssc-ce/building-materials"),
    (r"civil-engineering/(structural-design|theory-of-structures)", "ssc-ce/structural-analysis"), (r"civil-engineering/(concrete|rcc)", "ssc-ce/concrete-rcc"),
    (r"civil-engineering/engineering-economy", "-"), (r"civil-engineering/estimating", "ssc-ce/estimating-costing"), (r"civil-engineering/hydraulics", "ssc-ce/fluid-hydraulics"),
    (r"civil-engineering/(irrigation|water-resources)", "ssc-ce/hydrology-irrigation"), (r"civil-engineering/soil", "ssc-ce/soil-mechanics"), (r"civil-engineering/steel", "ssc-ce/steel-structures"),
    (r"civil-engineering/(waste-water|water-supply)", "ssc-ce/environmental"),
    (r"mechanical-engineering/(automobile|compressors|heat-transfer|ic-engines|steam|thermodynamics)", "ssc-me/thermal"), (r"mechanical-engineering/engineering-materials", "ssc-me/materials"),
    (r"mechanical-engineering/(engineering-mechanics|strength-of-materials)", "ssc-me/mechanics-som"), (r"mechanical-engineering/(hydraulic)", "ssc-me/fluid-machinery"),
    (r"mechanical-engineering/industrial", "ssc-me/industrial-metrology"), (r"mechanical-engineering/(machine-design|theory-of-machines)", "ssc-me/tom-design"), (r"mechanical-engineering/(production|workshop)", "ssc-me/manufacturing"),
    (r"electrical-engineering/(alternating|circuit-theorems-in-ac|three-phase)", "ssc-ee/ac-fundamentals"), (r"electrical-engineering/transformers", "ssc-ee/machines"), (r"electrical-engineering/", "ssc-ee/basic-electrical"),
]


MQ = [  # MCQMate: "topic/<slug>" (only the SSC-relevant topics are scraped, tools/scrape_mcqmate.py)
    (r"topic/(computer-networks|computer-networking|information-cyber-security|internet-security|network-security|computer-security)", "ssc-cs/networking-security"),
    (r"topic/(microsoft-excel|microsoft-word|microsoft-office|office-automation-tools)", "ssc-cs/ms-office"), (r"topic/(operating-system|basics-of-operating-system)", "ssc-cs/software-os"),
    (r"topic/(basics-of-database|database-management-system)", "ssc-cs/database-abbreviations"), (r"topic/(statistics|statistics-for-research|research-methods-and-statistics)$", "ssc-stat"),
    (r"topic/quantitative-techniques", "-"), (r"topic/(fundamentals-of-computers|introduction-to-computers|important-computer-mcqs|computer-architecture|basics-of-computer-architecture)", "ssc-cs/basics-hardware"),
    (r"topic/analogy", "ssc-rea/analogy"), (r"topic/(applications-of-logical|aptitude-and-logical)", "ssc-rea/logical-reasoning"), (r"topic/basic-numerical", "ssc-qa"), (r"topic/percentage", "ssc-qa/percentage"),
    (r"topic/computer-", "ssc-cs/basics-hardware"), (r"topic/english-grammar", "ssc-eng/grammar"), (r"topic/english-language", "ssc-eng"), (r"topic/synonyms", "ssc-eng/synonyms"),
    (r"topic/(general-science|biology-physics)", "ssc-gs"), (r"topic/general-knowledge", "ssc-gs/static-gk"), (r"topic/biology-gk", "ssc-gs/biology"), (r"topic/(economics-gk|banking-awareness)", "ssc-gs/economy"),
    (r"topic/(geography-gk|indian-geography|geography-of-india)", "ssc-gs/geography-india"), (r"topic/(world-geography|physical-geography)", "ssc-gs/geography-world"),
    (r"topic/ancient-indian-history", "ssc-gs/history-ancient"), (r"topic/medieval-indian-history", "ssc-gs/history-medieval"), (r"topic/modern-indian-history", "ssc-gs/history-modern"),
    (r"topic/indian-history", "ssc-gs"), (r"topic/indian-polity", "ssc-gs/polity"), (r"topic/important-science", "ssc-gs/science-technology"),
    (r"topic/(financial-accounting|fundamentals-of-accounting)", "ssc-fin/accounting-fundamentals"), (r"topic/corporate-accounting", "ssc-fin/company-accounts"),
    (r"topic/(auditing)", "ssc-fin/auditing-taxation"), (r"topic/(cost-and-management|costing)", "ssc-fin/cost-management-accounting"), (r"topic/financial-management", "ssc-fin/financial-management"),
    (r"topic/(economics|basics-of-economics|general-economics)", "ssc-fin/economics-public-finance"), (r"topic/correlation-and-regression", "ssc-stat/correlation-regression"),
    (r"topic/(analysis-of-variance)", "ssc-stat/sampling-inference"), (r"topic/(business-statistics|fundamentals-of-business-statistics)", "ssc-stat"),
]


def site_labels(site, exam, rules):
    out, miss = {}, []
    d = W / site / exam
    for f in sorted(d.glob("*.json")) if d.exists() else []:
        key = f.stem.replace("__", "/")
        lab = next((ch for rx, ch in rules if re.search(rx, key)), None)
        if lab is None:
            miss.append(key)
        else:
            out[f.stem] = lab
    return out, miss


# EduRev SSC JE courses (tools/ssc_edurev_courses.py JE_COURSES): topic slug -> chapter within the course's subject. A topic that only says "subject-wise / technical tests"
# gives the subject; full mocks / sectional tests mix reasoning, GA and technical questions -> no label (subject inferred per question).
JE_EDU = {
    "ssc-ce": [(r"concrete|rcc", "concrete-rcc"), (r"construction-materials|building", "building-materials"), (r"steel", "steel-structures"), (r"environmental", "environmental"),
               (r"estimation", "estimating-costing"), (r"fluid", "fluid-hydraulics"), (r"geomatics|surveying", "surveying"), (r"irrigation|hydrology", "hydrology-irrigation"),
               (r"soil", "soil-mechanics"), (r"solid-mechanics|strength", "mechanics-som"), (r"structural-analysis", "structural-analysis"), (r"transportation", "transportation"),
               (r"full-mock|sectional|section-wise", None), (r"", "")],
    "ssc-ee": [(r"basic-electronics", "electronics"), (r"circuits|network-theory|electromagnetic", "basic-electrical"), (r"measurements", "measurements"), (r"machines", "machines"),
               (r"estimation|utilization", "utilization-estimation"), (r"power-systems", "power-systems"), (r"full-mock|section-wise|sectional", None), (r"", "")],
    "ssc-me": [(r"design-of-machine|theory-of-machines", "tom-design"), (r"engineering-mechanics|strength-of-materials", "mechanics-som"), (r"fluid", "fluid-machinery"),
               (r"ic-engine|power|refrigeration|thermodynamics", "thermal"), (r"manufacturing", "manufacturing"), (r"full-mock|sectional|section-wise", None), (r"", "")],
}


def je_edu_labels():
    out = {}
    f = REPO / "sources/syllabus/ssc_cgl/topics_extra_je.json"
    if not f.exists():
        return out
    from ssc_edurev_courses import JE_COURSES
    for course, tree in json.loads(f.read_text()).items():
        subj = JE_COURSES.get(course)
        for tslug, t in tree.items():
            slug = re.sub(r"-\d+$", "", tslug)
            ch = next(c for rx, c in JE_EDU[subj] if re.search(rx, slug))
            lab = None if ch is None else (f"{subj}/{ch}" if ch else subj)
            if lab:
                for tid in t["tests"]:
                    out.setdefault(tid, lab)
    return out


def edu_rule(subj, slug):
    """EduRev topic slug within a subject course -> label ("subject/chapter", "subject" when the topic is broader than a chapter, or None = no rule)."""
    for rx, ch in EDU[subj]:
        if re.search(rx, slug):
            if ch is None or ch == "":
                return subj
            if ch == "@self":
                return f"{subj}/{slug}"
            return ch[1:] if ch.startswith("@") else f"{subj}/{ch}"
    return None


def edu_labels():
    out, miss = {}, []
    topics = json.loads((REPO / "sources/syllabus/ssc_cgl/topics.json").read_text())
    for short, tree in topics.items():
        subj = "ssc-" + short
        for slug, t in tree.items():
            lab = edu_rule(subj, slug)
            if lab is None:
                miss.append(f"{subj}/{slug}")
            for tid in t["tests"]:
                out.setdefault(tid, lab or subj)  # no rule: the course (= subject) is all we know
    extra = REPO / "sources/syllabus/ssc_cgl/topics_extra.json"  # tools/ssc_edurev_courses.py
    if extra.exists():
        from ssc_edurev_courses import COURSES
        for course, tree in json.loads(extra.read_text()).items():
            mode = COURSES.get(course)
            for tslug, t in tree.items():
                slug = re.sub(r"-\d+$", "", tslug)
                if mode == "ca":
                    lab = "ssc-gs/current-affairs"
                elif mode == "gs":
                    lab = edu_rule("ssc-gs", slug) or "ssc-gs"
                elif mode == "any":
                    lab = next((l for sub in ("ssc-rea", "ssc-qa", "ssc-eng", "ssc-cs", "ssc-gs") if (l := edu_rule(sub, slug)) and "/" in l), None)  # no rule matched: unlabelled, subject inferred
                else:
                    lab = edu_rule(mode, slug) or mode
                if lab:
                    for tid in t["tests"]:
                        out.setdefault(tid, lab)
    return out, miss


def main():
    edu, miss = edu_labels()
    (W / "edurev/ssc_cgl.labels.json").write_text(json.dumps(edu))
    print("edurev labels", len(edu), "unmatched topics:", miss[:30])
    je = je_edu_labels()
    (W / "edurev/ssc_je.labels.json").write_text(json.dumps(je))
    print("edurev ssc_je labels", len(je))
    for exam in ("ssc_cgl", "ssc_je"):
        for site, rules in (("examveda", EV), ("indiabix", IB), ("mcqmate", MQ)):
            lab, miss = site_labels(site, exam, rules)
            if lab:
                (W / f"{site}/{exam}.labels.json").write_text(json.dumps(lab))
            print(site, exam, len(lab), "unmatched:", miss[:30])


if __name__ == "__main__":
    main()
