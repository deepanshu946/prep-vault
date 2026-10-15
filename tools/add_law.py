#!/usr/bin/env python3
"""Add the law exams (CLAT UG `clat`, CLAT PG `clat_pg`, AILET `ailet`) to content/taxonomy.json (idempotent).

UG-style papers (CLAT UG, AILET) share five areas as subjects `lw-*`; CLAT PG has one subject `lp-*` per mandatory LL.B. subject.
Section lists follow the official syllabi:
  CLAT UG  : English, Current Affairs incl. GK, Legal Reasoning, Logical Reasoning, Quantitative Techniques (consortiumofnlus.ac.in/clat-2027/ug-syllabus.html)
  AILET UG : English (50), Current Affairs & GK (30), Logical Reasoning (70; "legal principles may be used ... no legal knowledge required") (nationallawuniversitydelhi.in/ballb/exam-details.html)
  CLAT PG  : the 13 mandatory LL.B. subjects named by the Consortium (consortiumofnlus.ac.in/clat-2027/pg-syllabus.html)
The Consortium and NLU Delhi name areas/subjects only. Chapters and subtopics below are OUR breakdown: built from the chapter/topic tree EduRev's law
courses use (sources/syllabus/clat_pg|clat_ug/topics.json, tools/edurev_labels.py) and the standard LL.B. curriculum. The tagger and the exam page use them.
AILET's LL.M. paper (100 MCQs from "different branches of law") is practised through the CLAT PG subjects; AILET exam tags stay UG-only.
    python3 tools/add_law.py
"""
import json, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


# DSL: subject -> (name, [exam ids], [(chapter name, [exams override] or None, "sub; sub; sub")])
UG = ["clat", "ailet"]
SUBJECTS = {
    "lw-eng": ("English Language", [
        ("Reading Comprehension", UG, "Main idea and title; Inference and conclusions; Tone, attitude and author's purpose; Words and phrases in context; Summary and paraphrase; Compare and contrast viewpoints; Factual and detail questions; Passage on law, policy and society"),
        ("Tenses and Verb Forms", UG, "Simple tenses; Continuous tenses; Perfect tenses; Perfect continuous tenses; Verb forms and modals; Sequence of tenses; Conditionals"),
        ("Subject-Verb Agreement", UG, "Number agreement; Collective nouns and either-or; Indefinite pronouns; Proximity and intervening phrases"),
        ("Parts of Speech", UG, "Nouns and countability; Pronouns and antecedents; Adjectives and adverbs; Articles; Prepositions; Conjunctions and connectives; Determiners and quantifiers"),
        ("Voice and Narration", UG, "Active and passive voice; Direct and indirect speech; Reported questions and commands"),
        ("Error Spotting and Sentence Correction", UG, "Spotting errors; Sentence improvement; Misplaced and dangling modifiers; Parallelism; Redundancy and wordiness; Punctuation"),
        ("Vocabulary", UG, "Synonyms; Antonyms; Homonyms and homophones; Commonly confused words; Word meaning in context; Root words, prefixes and suffixes; Foreign and Latin words and phrases"),
        ("Idioms, Phrases and One-word Substitution", UG, "Idioms and their meanings; Phrasal verbs; Proverbs; One-word substitution; Collocations"),
        ("Para Jumbles and Sentence Arrangement", UG, "Rearranging sentences; Sentence ordering in paragraphs; Odd sentence out"),
        ("Fill in the Blanks and Cloze", UG, "Single and double blanks; Cloze passage; Word usage and collocation; Connectors and transitions"),
        ("Figures of Speech", UG, "Simile and metaphor; Personification and hyperbole; Irony, oxymoron and paradox; Alliteration and onomatopoeia; Euphemism and others")]),
    "lw-gk": ("Current Affairs and General Knowledge", [
        ("National Affairs", UG, "Government schemes and policies; Appointments and posts; Bills, Acts and amendments; Elections and political events; Reports, indices and rankings; Summits, missions and initiatives"),
        ("International Affairs", UG, "Bilateral and multilateral relations; International organisations and summits; Conflicts, treaties and agreements; Heads of state and global appointments; World events"),
        ("Economy and Business (Current)", UG, "Budget and fiscal policy; RBI and banking; Trade, GDP and inflation data; Companies, mergers and markets; Schemes for finance and industry"),
        ("Sports, Awards and Honours", UG, "Sports events and champions; National awards; International awards and prizes; Books and authors; Persons in news"),
        ("Science, Technology and Environment (Current)", UG, "Space and defence technology; AI, digital and cyber developments; Health and medicine; Environment, climate and conservation; Energy and infrastructure"),
        ("Legal and Judicial Current Affairs", UG, "Supreme Court and High Court judgments; New laws and amendments; Constitutional issues in news; Legal personalities and appointments; Commissions and tribunals"),
        ("Indian Polity and Constitution (Static)", UG, "Constitutional framework and features; Fundamental rights and duties; Parliament, executive and judiciary; Constitutional and statutory bodies; Federalism and local government"),
        ("History, Art and Culture", UG, "Ancient and medieval India; Modern India and freedom movement; Art, architecture and heritage; Festivals, dance, music and literature; World history"),
        ("Geography", UG, "Indian geography; World geography; Physical features, rivers and climate; Resources and agriculture; Maps, places and national parks"),
        ("Indian Economy (Static)", UG, "Basic concepts; Planning and development; Money and banking; Taxation and budget; Agriculture, industry and external sector"),
        ("General Science", UG, "Physics basics; Chemistry basics; Biology and health; Everyday science and technology"),
        ("World Knowledge and Important Lists", UG, "International organisations and headquarters; Capitals, currencies and borders; Important days and themes; Abbreviations and full forms; Books, authors and monuments")]),
    "lw-leg": ("Legal Reasoning", [
        ("Legal Principle and Fact Application", UG, "Apply the given principle to facts; Exceptions and defences in the passage; Choosing between competing principles; Effect of changing a fact or principle; Inferring the rule from a passage"),
        ("Constitutional Law and Rights", ["clat"], "Fundamental rights; Directive principles and duties; Preamble and basic structure; Union, state and federalism; Parliament and legislature; Judiciary and writs; Emergency and amendments; Citizenship"),
        ("Law of Contract", ["clat"], "Offer and acceptance; Consideration; Capacity to contract; Free consent; Void, voidable and illegal agreements; Performance, discharge and breach; Contingent and quasi contracts; Indemnity, guarantee, bailment and agency"),
        ("Law of Torts", ["clat"], "Negligence; Nuisance; Defamation; Trespass and other intentional torts; Strict and absolute liability; Vicarious liability; Defences and remedies; Consumer protection and product liability"),
        ("Criminal Law", ["clat"], "Mens rea and actus reus; General exceptions and defences; Culpable homicide, murder and hurt; Theft, robbery, cheating and breach of trust; Offences against women and children; Abetment, conspiracy and attempt; Criminal procedure and evidence basics; BNS, BNSS and BSA"),
        ("Family Law", ["clat"], "Hindu marriage and divorce; Maintenance and alimony; Succession and inheritance; Adoption and guardianship; Muslim law; Special Marriage Act and personal laws"),
        ("Property Law", ["clat"], "Transfer of property; Sale, lease and mortgage; Gift and exchange; Easements and possession; Trusts"),
        ("Intellectual Property, IT and Data Law", ["clat"], "Copyright; Trademark; Patent; Designs and geographical indications; IT Act and cyber crime; Data protection and privacy"),
        ("International Law and Treaties", ["clat"], "Sources and subjects of international law; Treaties and conventions; International organisations and courts; Human rights; Law of the sea and state jurisdiction"),
        ("Business, Company and Other Laws", ["clat"], "Company and partnership law; Negotiable instruments and sale of goods; Consumer protection; Environmental and administrative law; Labour and tax basics"),
        ("Legal Maxims and Terms", ["clat"], "Latin maxims; Legal terms and definitions; Latin and foreign legal phrases"),
        ("Doctrines and Landmark Judgments", ["clat"], "Constitutional doctrines; Landmark Supreme Court cases; Doctrines of tort, contract and criminal law; Public interest litigation and judicial activism")]),
    "lw-log": ("Logical Reasoning", [
        ("Critical Reasoning", UG, "Assumptions; Strengthen and weaken an argument; Inferences and conclusions; Paradox and flaw in reasoning; Cause and effect; Course of action; Strong and weak arguments; Statement and conclusion"),
        ("Syllogism and Venn Diagrams", UG, "Categorical syllogism; Either-or and possibility cases; Venn diagram representation; Logical deduction from statements"),
        ("Analytical Reasoning and Puzzles", UG, "Seating arrangement; Puzzles and scheduling; Ranking and ordering; Grouping and selection; Data sufficiency"),
        ("Coding, Series and Alphabet", UG, "Coding-decoding; Number series; Alphabet series; Letter and word patterns; Mathematical operations"),
        ("Blood Relations and Direction Sense", UG, "Blood relations; Coded relationships; Distance and direction"),
        ("Analogy, Classification and Odd One Out", UG, "Verbal analogy; Classification; Odd one out; Word relationships"),
        ("Calendar, Clock and Time Sequence", UG, "Calendar problems; Clock problems; Time sequence and event order")]),
    "lw-qt": ("Quantitative Techniques", [
        ("Arithmetic", ["clat"], "Ratio and proportion; Percentage; Profit and loss; Simple and compound interest; Averages; Mixture and alligation; Ages; Partnership"),
        ("Time, Work and Distance", ["clat"], "Time and work; Pipes and cisterns; Time, speed and distance; Boats and streams; Trains and relative speed"),
        ("Number System and Simplification", ["clat"], "Number system and divisibility; HCF and LCM; Squares, cubes and roots; Surds and indices; Decimals and fractions; Simplification and approximation"),
        ("Algebra", ["clat"], "Linear equations; Quadratic equations; Inequalities; Sequences and progressions; Functions and identities"),
        ("Geometry and Mensuration", ["clat"], "Lines, angles and triangles; Circles and polygons; Area and perimeter; Volume and surface area; Coordinate geometry"),
        ("Data Interpretation and Statistics", ["clat"], "Tables; Bar, line and pie charts; Mean, median and mode; Passage-based numerical data; Probability and permutations basics")]),
}

PG = ["clat_pg", "ailet"]  # AILET's LL.M. paper (100 MCQs from different branches of law) is practised through the same LL.B. subjects
PG_SUBJECTS = {
    "lp-const": ("Constitutional Law", [
        ("Constitutional History, Making and Features", "Historical background and Acts before 1950; Constituent Assembly and drafting; Salient features and philosophy; Sources of the Constitution; Schedules and parts"),
        ("Preamble and Citizenship", "Preamble as part of the Constitution; Berubari and Kesavananda on the Preamble; Citizenship Act and acquisition; Termination of citizenship; NRC and CAA issues"),
        ("Fundamental Rights", "Article 12 State and other authorities; Laws inconsistent with fundamental rights (Art 13); Equality Articles 14 to 18; Freedoms Article 19 and restrictions; Life and personal liberty Article 21; Religion and cultural educational rights Articles 25 to 30; Right to constitutional remedies Article 32; Reservation and affirmative action"),
        ("Directive Principles and Fundamental Duties", "Nature and enforceability of DPSP; DPSP versus fundamental rights; Article 51A duties; Gandhian, socialist and liberal principles"),
        ("Union and State Executive", "President election, powers and ordinances; Vice President; Council of Ministers and Prime Minister; Governor powers and discretion; Chief Minister and state cabinet; Attorney General and Advocate General"),
        ("Legislature and Parliamentary Privileges", "Parliament composition and procedure; Legislative process and money bills; Parliamentary privileges and immunities; Anti-defection law; State legislature; Speaker and Chairman; Committees"),
        ("Judiciary, Writs and Judicial Review", "Supreme Court jurisdiction; High Court jurisdiction; Writs habeas corpus, mandamus, certiorari, prohibition, quo warranto; Judicial review and basic structure; PIL and judicial activism; Independence of judiciary and appointments; Tribunals"),
        ("Federalism and Centre-State Relations", "Legislative relations and Seventh Schedule; Administrative relations; Financial relations and Finance Commission; Inter-state relations and water disputes; GST Council and cooperative federalism; Doctrine of pith and substance, colourable legislation, repugnancy"),
        ("Emergency Provisions", "National emergency Article 352; President's rule Article 356; Financial emergency Article 360; Effect on fundamental rights; Judicial review of emergency"),
        ("Amendment and Basic Structure", "Article 368 procedure; Amendment versus law; Basic structure doctrine; Key constitutional amendments"),
        ("Constitutional and Non-constitutional Bodies", "Election Commission; UPSC and State PSC; CAG; Finance Commission; NITI Aayog, NHRC and other statutory bodies; Special provisions for SC, ST and minorities"),
        ("Local Self-Government", "73rd Amendment Panchayats; 74th Amendment Municipalities; Eleventh and Twelfth Schedules; State Election and Finance Commissions"),
        ("Landmark Constitutional Judgments", "Golaknath to Kesavananda; Maneka Gandhi and Article 21; Minerva Mills; Puttaswamy and privacy; Recent Supreme Court decisions"),
        ("Miscellaneous Provisions", "Official language; Special status and Fifth and Sixth Schedules; Services under the Union and States; Property rights Article 300A; Suits and proceedings by and against the State")]),
    "lp-juris": ("Jurisprudence", [
        ("Nature and Scope of Jurisprudence", "Meaning, definitions and scope; Analytical, historical and sociological approaches; Law and morality; Functions and purposes of law"),
        ("Concept of Law", "Austin's command theory; Kelsen's pure theory; Hart's concept of law; Law as rules; Realist definitions"),
        ("Schools of Jurisprudence", "Natural law school; Analytical positivism; Historical school; Sociological school; American and Scandinavian realism; Marxist and critical legal studies; Feminist jurisprudence"),
        ("Sources of Law", "Custom; Precedent and stare decisis; Legislation; Ratio decidendi and obiter dicta; Juristic writings and equity"),
        ("Rights and Duties", "Hohfeld's analysis; Kinds of rights; Correlation of rights and duties; Positive and negative rights; Human rights"),
        ("Ownership, Possession and Property", "Concept of ownership; Kinds of ownership; Possession and its kinds; Title and acquisition of property"),
        ("Legal Personality", "Natural and artificial persons; Corporate personality theories; Idols, animals, rivers and the unborn; Rights of legal persons"),
        ("Liability and Obligations", "Civil and criminal liability; Strict and vicarious liability; Mens rea and negligence; Legal and moral obligations; Remedial liability"),
        ("Theories of Justice", "Plato, Aristotle and natural justice; Rawls' theory of justice; Utilitarian and Marxist views; Distributive justice and Sen"),
        ("Theories of Punishment", "Deterrent; Retributive; Preventive; Reformative; Compensatory and restorative"),
        ("Contemporary Jurisprudence and Thinkers", "Dworkin and rights thesis; Fuller and morality of law; Pound's social engineering; Jurisprudence of Indian courts; Emerging trends")]),
    "lp-admin": ("Administrative Law", [
        ("Introduction to Administrative Law", "Nature, scope and sources; Rule of law and Dicey; Separation of powers; Droit administratif; Classification of administrative action"),
        ("Delegated Legislation", "Reasons for growth; Constitutionality and excessive delegation; Control by Parliament and courts; Sub-delegation; Conditional legislation"),
        ("Administrative Discretion", "Meaning and limits; Abuse of discretion; Judicial review of discretion; Wednesbury unreasonableness and proportionality; Legitimate expectation"),
        ("Principles of Natural Justice", "Rule against bias; Audi alteram partem; Reasoned decisions; Exceptions to natural justice; Post-decisional hearing"),
        ("Judicial Remedies and Liability of the State", "Writs against administrative action; Tortious liability of the State; Contractual liability of the State; Promissory estoppel; Sovereign immunity"),
        ("Public Undertakings, Tribunals and Accountability", "Public corporations; Administrative tribunals; Lokpal and Lokayukta; Right to Information; Central Vigilance Commission")]),
    "lp-contract": ("Law of Contract", [
        ("General Principles and Formation", "Agreement and contract; Proposal and acceptance; Communication and revocation; Invitation to treat and tenders; Standard form contracts"),
        ("Consideration", "Meaning and essentials; Past consideration; Privity of contract; Exceptions to no consideration no contract; Adequacy of consideration; Promissory estoppel"),
        ("Capacity and Free Consent", "Minor's agreements; Persons of unsound mind; Coercion and undue influence; Fraud and misrepresentation; Mistake"),
        ("Legality of Object and Void Agreements", "Unlawful consideration and object; Agreements in restraint of trade; Agreements in restraint of marriage and legal proceedings; Wagering agreements; Void and voidable contracts"),
        ("Contingent Contracts and Quasi Contract", "Contingent contracts; Quasi contracts under Sections 68 to 72; Doctrine of unjust enrichment; Restitution"),
        ("Performance, Discharge and Frustration", "Performance and tender; Appropriation of payments; Discharge by agreement, performance and breach; Doctrine of frustration; Impossibility"),
        ("Breach and Remedies", "Damages and remoteness; Liquidated damages and penalty; Anticipatory breach; Quantum meruit; Mitigation of loss"),
        ("Indemnity, Guarantee, Bailment and Pledge", "Contract of indemnity; Contract of guarantee and surety; Bailment and duties of bailee; Pledge; Lien"),
        ("Agency and Sale of Goods", "Creation of agency; Authority of agent; Principal and agent liability; Sale of Goods Act conditions and warranties; Transfer of property and unpaid seller"),
        ("Specific Relief and Special Contracts", "Specific performance; Injunctions; Rectification, rescission and cancellation; Partnership and LLP basics; Negotiable instruments basics"),
        ("Landmark Contract Cases", "Carlill v Carbolic Smoke Ball; Mohori Bibee; Hadley v Baxendale; Satyabrata Ghose; Indian Supreme Court contract cases")]),
    "lp-tort": ("Law of Torts", [
        ("Introduction and Essentials of Tortious Liability", "Meaning, nature and scope; Tort versus crime and contract; Damnum sine injuria and injuria sine damno; Wrongful act and legal damage; Remoteness"),
        ("Mental Elements: Intention, Motive and Malice", "Intention and motive; Malice in law and fact; Negligence and recklessness; Mistake as a defence"),
        ("Defences in Tort Law", "Volenti non fit injuria; Plaintiff the wrongdoer; Inevitable accident; Act of God; Private defence and necessity; Statutory authority"),
        ("Negligence", "Duty of care; Breach and standard of care; Causation and damage; Res ipsa loquitur; Contributory negligence; Professional negligence and medical negligence"),
        ("Strict and Absolute Liability", "Rylands v Fletcher; Exceptions to strict liability; M C Mehta and absolute liability; Hazardous industries; Bhopal and compensation"),
        ("Nuisance", "Public nuisance; Private nuisance; Defences to nuisance; Remedies for nuisance; Environmental nuisance"),
        ("Trespass and Intentional Torts", "Trespass to person: assault, battery, false imprisonment; Trespass to land; Trespass to goods and conversion; Malicious prosecution"),
        ("Defamation", "Libel and slander; Defences: truth, fair comment and privilege; Innocent dissemination; Criminal defamation overlap"),
        ("Vicarious Liability", "Master and servant; Course of employment; Liability of the principal; Independent contractors; Liability of the State"),
        ("Remedies and Emerging Trends", "Damages and injunctions; Consumer Protection Act; Product liability; Privacy and data torts; Motor Vehicles Act compensation; Environmental torts"),
        ("Landmark Cases and Thinkers", "Donoghue v Stevenson; Bolton v Stone; Rylands v Fletcher; Indian torts judgments; Winfield and Salmond on torts")]),
    "lp-family": ("Family Law", [
        ("Hindu Marriage and Divorce", "Conditions of valid marriage; Void and voidable marriages; Restitution of conjugal rights and judicial separation; Divorce grounds and mutual consent; Maintenance, alimony and custody"),
        ("Hindu Succession, Adoption and Guardianship", "Hindu Succession Act intestate succession; Coparcenary and Mitakshara; Adoption under HAMA; Guardianship and wards; Maintenance of wife, children and parents"),
        ("Muslim Law", "Marriage nikah, mahr and dower; Talaq and other divorce modes; Dissolution of Muslim Marriages Act and Shariat; Maintenance and Shah Bano; Inheritance; Gift hiba, wills and waqf; Triple talaq legislation"),
        ("Christian, Parsi and Special Marriage Laws", "Indian Christian Marriage Act; Indian Divorce Act; Parsi Marriage and Divorce; Special Marriage Act; Foreign marriage"),
        ("Indian Succession Act", "Intestate succession; Testamentary succession and wills; Probate and letters of administration; Executors"),
        ("Family Courts, Domestic Violence and Women's Laws", "Family Courts Act; Protection of Women from Domestic Violence Act; Dowry prohibition; Maintenance under CrPC and BNSS; Uniform Civil Code")]),
    "lp-crim": ("Criminal Law", [
        ("General Principles of Criminal Liability", "Actus reus and mens rea; Stages of crime and attempt; Strict liability; Punishments under IPC and BNS; Territorial jurisdiction"),
        ("General Exceptions and Joint Liability", "Mistake of fact and judicial acts; Accident, necessity and infancy; Insanity and intoxication; Private defence; Common intention and common object; Constructive liability"),
        ("Abetment and Criminal Conspiracy", "Abetment and its kinds; Abetment of suicide; Criminal conspiracy; Attempt"),
        ("Offences against the Human Body", "Culpable homicide and murder; Hurt and grievous hurt; Kidnapping and abduction; Rash and negligent acts; Dowry death and cruelty"),
        ("Sexual Offences and Offences against Women", "Rape and consent; Outraging modesty and voyeurism; Sexual harassment at workplace; Acid attack and stalking; POCSO"),
        ("Offences against Property", "Theft and extortion; Robbery and dacoity; Criminal misappropriation and breach of trust; Cheating; Mischief; Criminal trespass and house-breaking"),
        ("Offences against the State, Public Tranquillity and Others", "Sedition and offences against the State; Unlawful assembly, rioting and affray; Offences relating to documents and forgery; Defamation; Religion-related offences; Bigamy and marriage offences"),
        ("Criminal Procedure: FIR, Investigation, Arrest and Bail", "FIR and cognizance; Investigation and police powers; Arrest and remand; Bail and anticipatory bail; Search and seizure; BNSS provisions"),
        ("Criminal Procedure: Trial, Appeals and Sentencing", "Types of trial; Charge and framing; Judgment and sentencing; Appeals, revision and review; Plea bargaining; Victim compensation"),
        ("Law of Evidence", "Relevancy and admissibility; Confessions and admissions; Dying declaration; Burden of proof and presumptions; Witnesses and examination; Electronic records and Section 65B; BSA 2023"),
        ("New Criminal Laws: BNS, BNSS and BSA", "Comparison of BNS with IPC; BNSS changes from CrPC; BSA changes from the Evidence Act; New offences such as organised crime and terrorism"),
        ("Landmark Criminal Judgments", "Bachan Singh and rarest of rare; Nanavati; Vishaka; Mohd Ajmal Kasab; Recent Supreme Court criminal judgments")]),
    "lp-prop": ("Property Law", [
        ("Transfer of Property: General Principles", "Transferable and non-transferable property; Who may transfer; Conditions restraining alienation; Vested and contingent interest; Rule against perpetuity; Fraudulent transfer and Section 53A"),
        ("Doctrines under the TPA", "Doctrine of election; Lis pendens; Part performance; Feeding the grant by estoppel; Apportionment; Ostensible owner"),
        ("Sale and Exchange", "Sale of immovable property; Rights and liabilities of seller and buyer; Exchange; Marshalling"),
        ("Mortgage and Charges", "Kinds of mortgage; Rights of mortgagor and mortgagee; Redemption and foreclosure; Priority and marshalling; Charges"),
        ("Lease and Licence", "Lease and its creation; Rights and duties of lessor and lessee; Determination of lease; Lease versus licence"),
        ("Gift, Actionable Claims and Trusts", "Gift of property; Onerous gift; Actionable claims; Indian Trusts Act: trustees and beneficiaries; Breach of trust"),
        ("Easements, Registration and Possession", "Indian Easements Act; Acquisition and extinction of easements; Registration Act documents; Ownership and possession; Adverse possession and limitation"),
        ("Landmark Property Law Judgments", "Tulk v Moxhay; Supreme Court on Section 53A and lis pendens; Recent decisions")]),
    "lp-comp": ("Company Law", [
        ("Incorporation and Formation", "Kinds of companies; Promoters and pre-incorporation contracts; Memorandum and articles of association; Lifting the corporate veil; Doctrine of ultra vires and constructive notice; Doctrine of indoor management"),
        ("Share Capital and Financing", "Types of shares; Allotment and transfer; Prospectus and public issue; Debentures; Dividends; Buy-back"),
        ("Management and Administration", "Directors: appointment and duties; Board meetings; General meetings and resolutions; Managerial remuneration; Key managerial personnel"),
        ("Corporate Governance and Compliance", "Corporate governance norms; CSR; Audit and auditors; SEBI regulations; Related party transactions"),
        ("Mergers, Acquisitions and Amalgamation", "Compromise and arrangement; Merger and demerger; Takeover code; Competition law basics"),
        ("Winding Up, Insolvency and Remedies", "Winding up by Tribunal; Voluntary winding up; IBC corporate insolvency; Oppression and mismanagement; NCLT and NCLAT"),
        ("Case Laws and Recent Developments", "Salomon v Salomon; Foss v Harbottle; Recent Companies Act amendments; LLP Act")]),
    "lp-pil": ("Public International Law", [
        ("Nature and Sources of International Law", "Nature and basis of obligation; Treaties, custom and general principles; Article 38 of the ICJ Statute; Jus cogens and erga omnes; Relationship with municipal law"),
        ("States and Recognition", "Statehood and recognition; State succession; Sovereignty and intervention; Territory and acquisition"),
        ("Treaties", "Vienna Convention on the Law of Treaties; Reservations; Interpretation, invalidity and termination; Treaty-making in India"),
        ("State Jurisdiction and Immunities", "Territorial and extraterritorial jurisdiction; Nationality and extradition; Sovereign and diplomatic immunity; Asylum"),
        ("State Responsibility", "Attribution and breach; Reparation and countermeasures; Diplomatic protection; Exhaustion of local remedies"),
        ("Diplomatic and Consular Relations", "Vienna Convention on Diplomatic Relations; Privileges and immunities; Consular functions; Persona non grata"),
        ("Peaceful Settlement of Disputes", "Negotiation, mediation and arbitration; International Court of Justice jurisdiction; Other international courts and tribunals; Advisory opinions"),
        ("Use of Force and Humanitarian Law", "UN Charter Article 2(4) and self-defence; Security Council; Geneva Conventions; Armed conflict and war crimes"),
        ("Law of the Sea", "Territorial sea and contiguous zone; EEZ and continental shelf; High seas; UNCLOS; Maritime boundary"),
        ("Human Rights and International Environmental Law", "UDHR and covenants; Regional human rights systems; International environmental principles; Climate treaties"),
        ("International Organisations", "United Nations organs; WTO and trade law; International Criminal Court; Regional bodies"),
        ("Contemporary Issues and Landmark Cases", "Nicaragua, Corfu Channel and others; Recent ICJ decisions; Cyber and space law")]),
    "lp-tax": ("Tax Law", [
        ("Introduction and Constitutional Basis of Taxation", "Concept and classification of taxes; Article 265 and 246; Tax versus fee; Evolution of taxation in India; Tax planning, avoidance and evasion"),
        ("Income Tax: Basic Concepts", "Previous year and assessment year; Residential status; Income, agricultural income and exempt income; Person and assessee; Heads of income"),
        ("Income Tax: Computation, Assessment and Appeals", "Salary, house property and business income; Capital gains; Deductions; Assessment procedure; Appeals and penalties"),
        ("GST: Levy and Supply", "Constitution 101st Amendment; Supply and scope; CGST, SGST and IGST; Place and time of supply; Composite and mixed supply"),
        ("GST: Registration, Credit and Compliance", "Registration; Input tax credit; Returns and invoices; GST Council; Works contract; Appeals and refunds"),
        ("Customs and Indirect Taxes", "Customs Act; Valuation and classification; Excise to GST transition; Anti-dumping duties"),
        ("Anti-Avoidance and International Taxation", "GAAR; Double taxation avoidance agreements; Transfer pricing; Source and residence rules"),
        ("Landmark Tax Judgments", "Azadi Bachao Andolan; Vodafone; Constitutional challenges to GST; Recent decisions")]),
    "lp-env": ("Environmental Law", [
        ("Introduction and Principles", "Evolution of environmental law; Polluter pays principle; Precautionary principle; Sustainable development; Public trust doctrine; Inter-generational equity"),
        ("Constitutional and Judicial Framework", "Articles 21, 48A and 51A(g); PIL and environmental jurisprudence; Absolute liability; National Green Tribunal Act"),
        ("Environment Protection Act and Pollution Control", "Environment (Protection) Act 1986; Water Act; Air Act; Noise and hazardous waste rules; Pollution control boards"),
        ("Forests, Wildlife and Biodiversity", "Forest Conservation Act; Wildlife Protection Act; Biological Diversity Act; Coastal Regulation Zone"),
        ("Environmental Impact Assessment", "EIA framework and notification; Public hearing; Environmental clearances; Strategic assessment"),
        ("Environmental Crimes and Liability", "Civil and criminal liability; Public Liability Insurance Act; Penalties and enforcement; Compensation"),
        ("International Environmental Law and Climate Change", "Stockholm and Rio declarations; Climate treaties: Kyoto and Paris; Ozone and biodiversity conventions; India's climate commitments"),
        ("Landmark Environmental Judgments", "M C Mehta cases; Vellore Citizens Forum; Olga Tellis; Recent NGT and Supreme Court decisions")]),
    "lp-labour": ("Labour and Industrial Law", [
        ("Constitutional Framework of Labour Law", "Fundamental rights and labour; Directive principles; Concurrent list labour entries; Right to strike"),
        ("Industrial Disputes", "Industrial Disputes Act: industry, workman, dispute; Strike, lock-out, lay-off and retrenchment; Conciliation, arbitration and adjudication; Industrial Relations Code"),
        ("Trade Unions and Industrial Relations", "Trade Unions Act; Registration and immunities; Collective bargaining; Standing orders; Worker participation"),
        ("Wages", "Payment of Wages Act; Minimum Wages Act; Equal remuneration; Bonus; Code on Wages"),
        ("Social Security and Welfare", "ESI Act; EPF Act; Gratuity; Maternity benefit; Workmen's compensation; Code on Social Security"),
        ("Factories, Contract and Child Labour", "Factories Act: health, safety and welfare; Contract Labour Act; Child labour prohibition; Occupational safety code"),
        ("Contemporary Issues and Landmark Judgments", "Labour codes consolidation; Gig and platform workers; Bandhua Mukti Morcha; Sexual harassment at workplace")]),
}

UG_SECTIONS = {  # exam syllabus sections (id, name, subject) in official order
    "clat": [("english", "English Language", "lw-eng"), ("gk", "Current Affairs including General Knowledge", "lw-gk"), ("legal", "Legal Reasoning", "lw-leg"),
             ("logical", "Logical Reasoning", "lw-log"), ("quant", "Quantitative Techniques", "lw-qt")],
    "ailet": [("english", "English Language", "lw-eng"), ("gk", "Current Affairs and General Knowledge", "lw-gk"), ("logical", "Logical Reasoning", "lw-log")],
}
SYL = {"clat": {"short": "CLAT UG", "source": "Consortium of NLUs, CLAT 2027 UG syllabus (consortiumofnlus.ac.in/clat-2027/ug-syllabus.html): five areas; chapters and subtopics are our breakdown"},
       "ailet": {"short": "AILET", "source": "NLU Delhi, AILET 2027 B.A.LL.B. exam details (nationallawuniversitydelhi.in/ballb/exam-details.html): English 50, Current Affairs and GK 30, Logical Reasoning 70 (legal principles may be used, no legal knowledge needed); chapters are our breakdown"},
       "clat_pg": {"short": "CLAT PG", "source": "Consortium of NLUs, CLAT 2027 PG syllabus (consortiumofnlus.ac.in/clat-2027/pg-syllabus.html): the mandatory LL.B. subjects; chapters and subtopics are our breakdown"}}


def subj(sid, name, chapters):
    out = []
    for ch in chapters:
        title, exams, subs = ch
        st = {}
        for s in (x.strip() for x in subs.split(";")):
            st.setdefault(slug(s), s)
        out.append({"id": slug(title), "name": title, "exams": exams, "subtopics": st})
    return {"id": sid, "name": name, "chapters": out}


def build():
    T = json.loads(TAXO.read_text())
    have = {s["id"]: i for i, s in enumerate(T["subjects"])}
    new = []
    for sid, (name, chs) in SUBJECTS.items():
        new.append(subj(sid, name, chs))
    for sid, (name, chs) in PG_SUBJECTS.items():
        new.append(subj(sid, name, [(t, PG, subs) for t, subs in chs]))
    for s in new:
        if s["id"] in have:
            T["subjects"][have[s["id"]]] = s
        else:
            T["subjects"].append(s)
    byid = {s["id"]: s for s in new}
    for e, secs in UG_SECTIONS.items():
        sections = []
        for sec_id, sec_name, sid in secs:
            chs = [f"{sid}/{c['id']}" for c in byid[sid]["chapters"] if e in c["exams"]]
            sections.append({"id": sec_id, "name": sec_name, "chapters": chs})
        T["exam_syllabus"][e] = {**SYL[e], "sections": sections}
        T["exams"][e] = SYL[e]["short"]
    # the principle-and-fact chapter is how AILET's Logical Reasoning uses legal principles
    T["exam_syllabus"]["ailet"]["sections"][2]["chapters"].append("lw-leg/legal-principle-and-fact-application")
    pg_sections = [{"id": sid.removeprefix("lp-"), "name": byid[sid]["name"], "chapters": [f"{sid}/{c['id']}" for c in byid[sid]["chapters"]]} for sid in PG_SUBJECTS]
    T["exam_syllabus"]["clat_pg"] = {**SYL["clat_pg"], "sections": pg_sections}
    T["exam_syllabus"]["ailet"]["sections"].append({"id": "llm", "name": "LL.M. paper: branches of law", "chapters": [c for sec in pg_sections for c in sec["chapters"]]})
    T["exams"]["clat_pg"] = "CLAT PG"
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
    for s in new:
        print(s["id"], len(s["chapters"]), "chapters", sum(len(c["subtopics"]) for c in s["chapters"]), "subtopics")


if __name__ == "__main__":
    build()
