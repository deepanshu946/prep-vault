"""Keyword tagger: question text -> 'subject/chapter/subtopic' of content/taxonomy.json (best effort, marked auto_tag).
tag(text, allowed_chapters, prior_chapter=None) -> tag or None. Rules are (tag, regex); the tag with most regex hits wins."""
import re

R = r"""
bio/biomolecules/water-ph-buffers|buffer|pka|henderson|ionic product|hydrogen bond in water|water molecule
bio/biomolecules/carbohydrates|sugar|glucose|fructose|starch|glycogen|polysaccharide|cellulose|anomer|glycosidic|disaccharide|monosaccharide|carbohydrate|chitin|epimer|mutarotation|reducing
bio/biomolecules/lipids|lipid|fatty acid|phospholipid|cholesterol|triglyceride|steroid|micelle|prostaglandin|sphingo|glycolipid|lipoprotein
bio/biomolecules/amino-acids-proteins|amino acid|peptide|alpha.helix|beta.sheet|ramachandran|isoelectric|\\bpi\\b|residue|collagen|hemoglobin|haemoglobin|myoglobin|primary structure|secondary structure|tertiary|quaternary|zwitter|proline|glycine|cysteine|disulfide|edman|protein sequenc
bio/biomolecules/protein-folding|chaperone|folding|misfold|prion|denatur|amyloid|molten globule|anfinsen
bio/biomolecules/nucleic-acids|nucleotide|nucleoside|chargaff|base pair|melting temperature|\\btm\\b|z.dna|b.dna|purine|pyrimidine|double helix|groove|hyperchromic|dna structure|rna structure|hoogsteen|g.quadruplex|supercoil
bio/biomolecules/vitamins-coenzymes|vitamin|coenzyme|cofactor|\\bnad\\b|nadh|\\bfad\\b|biotin|thiamine|folate|b12|cobalamin|\\btpp\\b|pyridoxal|riboflavin|niacin|pantothen|lipoic|scurvy|beriberi
bio/enzymes-bioenergetics/enzyme-kinetics|michaelis|\\bkm\\b|vmax|lineweaver|turnover|hill (equation|coefficient)|kcat|enzyme kinetic|initial velocity
bio/enzymes-bioenergetics/enzyme-inhibition|inhibitor|inhibition|competitive|uncompetitive|suicide substrate
bio/enzymes-bioenergetics/enzyme-regulation|allosteric|feedback|zymogen|covalent modification|regulatory enzyme|cooperativ|phosphofructokinase|aspartate transcarbamoylase
bio/enzymes-bioenergetics/enzyme-catalysis|active site|transition state|catalytic triad|serine protease|chymotrypsin|lysozyme|ribozyme|isozyme|enzyme (class|commission)|induced fit|lock and key|ec number|lyase|ligase|hydrolase|isomerase|oxidoreductase|transferase
bio/enzymes-bioenergetics/bioenergetics|free energy|gibbs|standard reduction|redox potential|entropy|equilibrium constant|exergonic|endergonic|spontaneous|delta g|Δg
bio/enzymes-bioenergetics/atp|\\batp\\b|phosphoryl transfer|high.energy|creatine phosphate|phosphagen|energy currency
bio/metabolism/glycolysis-gluconeogenesis|glycoly|gluconeogen|pyruvate|lactate|hexokinase|fermentation of glucose|cori|glycogenolysis|glycogen synth|fructose.2,6
bio/metabolism/tca|tca|citric acid|krebs|acetyl.coa|succinate dehydrogenase|oxaloacetate|glyoxylate|isocitrate|anaplerotic
bio/metabolism/oxphos|oxidative phosph|electron transport|respiratory chain|complex i|cytochrome|uncoupl|atp synthase|chemiosmotic|proton gradient|p/o ratio|rotenone|antimycin
bio/metabolism/ppp|pentose phosphate|hexose monophosphate|nadph production|transketolase|g6pd|glucose.6.phosphate dehydrogenase
bio/metabolism/lipid-metabolism|beta.oxidation|fatty acid (synthesis|oxidation)|ketone|lipolysis|carnitine|acetyl.coa carboxylase|cholesterol synthesis|hmg|lipogenesis|triacylglycerol
bio/metabolism/nitrogen-metabolism|urea cycle|transamination|deamination|nucleotide (synthesis|biosynthesis)|purine synthesis|amino acid (catabolism|synthesis|biosynthesis)|nitrogen (metabolism|fixation)|glutamine|ammonia|porphyrin|heme synthesis|salvage
bio/metabolism/photosynthesis|photosynth|chlorophyll|calvin|rubisco|c4 |cam plant|photosystem|light reaction|dark reaction|photorespiration|thylakoid|z.scheme|carbon fixation
bio/metabolism/metabolic-regulation|insulin|glucagon|adrenaline|epinephrine|fasting|fed state|amp.activated|ampk|metabolic control|hormonal regulation
bio/metabolism/metabolic-disorders|phenylketonuria|pku|alkaptonuria|albinism|galactosemia|gaucher|tay.sachs|glycogen storage|inborn error|diabet|lesch
bio/cell-biology/cell-structure|prokaryotic cell|eukaryotic cell|cell theory|cell wall|nucleus|nucleolus|cell size|plasmodesmata|cell structure
bio/cell-biology/organelles|mitochondri|golgi|endoplasmic|lysosome|peroxisome|chloroplast|vacuole|organelle|ribosome biogenesis|endosymbio|smooth er|rough er
bio/cell-biology/membranes-transport|membrane|fluid mosaic|lipid raft|diffusion|osmosis|aquaporin|na\\+/k\\+|atpase|symport|antiport|uniport|facilitated|active transport|channel|carrier|ionophore
bio/cell-biology/cytoskeleton|actin|microtubule|intermediate filament|kinesin|dynein|myosin|tubulin|cytoskeleton|colchicine|taxol|cilia|flagell|centriole|centrosome
bio/cell-biology/protein-targeting|signal (sequence|peptide)|signal recognition|srp|nuclear localization|import|glycosylation|vesicle|copi|clathrin|cop ii|exocytosis|endocytosis|secretory|kdel|snare|protein sorting|translocon|mannose.6
bio/cell-biology/cell-cycle|cell cycle|mitosis|meiosis|cyclin|\\bcdk\\b|checkpoint|prophase|metaphase|anaphase|telophase|cytokinesis|spindle|synaptonemal|crossing over|g1|g2 phase|s phase|chiasma|kinetochore
bio/cell-biology/apoptosis-ecm|apoptosis|caspase|necrosis|extracellular matrix|integrin|cadherin|tight junction|gap junction|desmosome|cell adhesion|collagen fibre|fibronectin|bcl|programmed cell death|cancer|oncogene|tumou?r
bio/cell-biology/chromatin|chromatin|histone|nucleosome|heterochromatin|euchromatin|chromosome structure|telomere|centromere|solenoid|karyotype|barr body
bio/cell-signalling/receptors|receptor|gpcr|g.protein|ligand binding|receptor tyrosine|nuclear receptor|steroid hormone receptor
bio/cell-signalling/signal-transduction|camp|second messenger|kinase|phosphatase|ip3|dag|calcium signal|pathway|map kinase|ras|jak|stat|wnt|notch|hedgehog|tgf|signal transduction|cgmp|nitric oxide|calmodulin|pka\\b|pkc
bio/cell-signalling/hormones-neurotransmitters|neurotransmitter|acetylcholine|dopamine|serotonin|gaba|glutamate receptor|synaptic|hormone action
bio/cell-signalling/ion-channels|ion channel|action potential|resting potential|membrane potential|voltage.gated|depolari|hyperpolari|nernst|goldman|patch clamp|potassium channel|sodium channel
bio/cell-signalling/bacterial-signalling|quorum|two.component|chemotaxis|autoinducer|histidine kinase
bio/molecular-biology/genetic-material|griffith|hershey|avery|transformation experiment|genetic material|central dogma|meselson|semi.conservative|frederick
bio/molecular-biology/replication|replication|dna polymerase|okazaki|primase|helicase|topoisomerase|gyrase|origin of replication|oric|telomerase|leading strand|lagging strand|ligase|sliding clamp|proofreading|rolling circle
bio/molecular-biology/dna-repair|dna repair|excision repair|mismatch repair|photolyase|uvr|nhej|thymine dimer|sos response
bio/molecular-biology/recombination|recombination|transpos|holliday|reca|recbcd|site.specific|cre|integrase|insertion sequence|retrotranspos|line|sine|alu|mobile element|crossover
bio/molecular-biology/transcription|transcription|rna polymerase|promoter|sigma factor|tata|enhancer|terminator|rho|tfii|transcription factor|initiation complex|amanitin|rifampicin
bio/molecular-biology/rna-processing|splic|intron|exon|poly.?a|5.? cap|capping|spliceosome|snrna|snrnp|rna editing|mrna processing|alternative splicing|rrna processing|trna processing|self.splicing|group i
bio/molecular-biology/translation|translation|ribosome|trna|aminoacyl|codon|anticodon|wobble|start codon|stop codon|shine.dalgarno|initiation factor|elongation factor|release factor|genetic code|degenerac|puromycin|streptomycin|chloramphenicol|peptidyl
bio/molecular-biology/prokaryotic-regulation|operon|lac |trp |repressor|attenuation|arabinose|ara operon|catabolite|riboswitch|inducer|corepressor
bio/molecular-biology/eukaryotic-regulation|eukaryotic gene regulation|mediator|coactivator|zinc finger|leucine zipper|helix.turn.helix|hlh|homeodomain|response element|gene expression regulation
bio/molecular-biology/epigenetics-rnai|epigenetic|methylation|imprint|x.inactivation|rnai|sirna|mirna|dicer|risc|histone (modif|acetyl|methyl)|dna methyl|lncrna|silencing|piRNA
bio/genetics/mendelian|mendel|monohybrid|dihybrid|test cross|testcross|f2|segregation|independent assortment|dominant|recessive|probability of|punnett|genotype|phenotype ratio|incomplete dominance|codominan|multiple allele|blood group
bio/genetics/gene-interaction|epistasis|complementary gene|duplicate gene|modifier|penetrance|expressivity|pleiotrop|polygenic|quantitative trait|9:3:4|9:7|12:3:1|15:1|13:3|inhibitory gene
bio/genetics/linkage-mapping|linkage|map unit|centimorgan|recombination frequency|three.point|coefficient of coincidence|interference|gene mapping|lod|tetrad analysis|mapping function
bio/genetics/sex-linked|sex.linked|x.linked|y.linked|colour blind|color blind|haemophilia|hemophilia|sex determination|hemizygous|sex.limited|dosage compensation|holandric
bio/genetics/extrachromosomal|maternal (effect|inheritance)|cytoplasmic inheritance|mitochondrial (dna|inheritance|disease)|chloroplast (dna|inheritance)|extranuclear|organellar|kappa|petite|heteroplasmy
bio/genetics/chromosomal-aberrations|aneuploid|trisomy|monosomy|down syndrome|turner|klinefelter|polyploid|inversion|translocation|deletion|duplication|nondisjunction|chromosomal aberration|euploid|robertsonian
bio/genetics/mutations|mutation|mutagen|transition|transversion|frameshift|point mutation|ames|suppressor|reversion|missense|nonsense|silent mutation|insertion mutation
bio/genetics/population-genetics|hardy.weinberg|allele frequency|gene frequency|genetic drift|inbreeding|founder effect|bottleneck|gene flow|heterozygosity|selection coefficient|panmictic
bio/genetics/human-genetics|pedigree|human genetic|karyotype|genetic counsel|autosomal|twin|heritability|consanguin|genetic disorder|cystic fibrosis|sickle|thalassemia|huntington
bio/genetics/model-organisms|drosophila|c\\. elegans|caenorhabditis|arabidopsis|zebrafish|neurospora|yeast genetic|model organism|saccharomyces|mus musculus|xenopus
bio/microbiology/history|pasteur|koch|leeuwenhoek|lister|spontaneous generation|winogradsky|beijerinck|postulates|jenner|history of microbiology
bio/microbiology/methods-sterilization|steriliz|autoclave|disinfect|pasteuriz|aseptic|filtration|antiseptic|d.value|decimal reduction|streak|pure culture|dilution|plate count|staining|gram stain|acid.fast|selective medium|differential medium|culture medium|agar|dry heat|moist heat|uv radiation|radiation steril
bio/microbiology/taxonomy-diversity|taxonomy|classification of bacteria|archaea|cyanobacteria|actinomycete|mycoplasma|rickettsia|chlamydia|protozoa|algae|fungi|fungus|yeast|mold|mould|bergey|domain|woese|slime mold|lichen|phylogenetic tree of life|eubacteria
bio/microbiology/prokaryotic-structure|capsule|pili|fimbria|flagella|peptidoglycan|teichoic|lipopolysaccharide|outer membrane|endospore|spore|mesosome|inclusion|periplasm|cell envelope|s.layer|gas vesicle|nucleoid
bio/microbiology/growth-nutrition|growth curve|lag phase|log phase|exponential|generation time|doubling time|batch culture|chemostat|nutrient|autotroph|heterotroph|auxotroph|prototroph|temperature (class|optim)|thermophile|psychrophile|mesophile|halophile|aerobe|anaerobe|microaerophil|ph tolerance|acidophile|osmotolerant
bio/microbiology/microbial-metabolism|fermentation|anaerobic respiration|nitrification|denitrification|sulfate reduc|methanogen|chemolithotroph|photoautotroph|purple sulfur|green sulfur|nitrogen fixing|nitrogenase|acetogen|homolactic|heterolactic|entner|embden
bio/microbiology/microbial-genetics|conjugation|transformation|transduction|f plasmid|hfr|f.factor|plasmid|competence|phase variation|bacterial genetics|episome|lysogen|generalized transduction|specialized transduction|r plasmid
bio/microbiology/virology|virus|viral|phage|bacteriophage|virion|capsid|retrovirus|hiv|lytic|lysogenic|prion|viroid|reverse transcriptase|influenza|herpes|hepatitis|oncogenic virus|cytopathic|lambda
bio/microbiology/pathogenesis|pathogen|virulence|toxin|endotoxin|exotoxin|infection|disease caused|tuberculosis|cholera|typhoid|tetanus|diphtheria|anthrax|plague|malaria|leprosy|salmonella|epidemic|nosocomial|opportunistic|zoonotic
bio/microbiology/antimicrobials|antibiotic|penicillin|beta.lactam|tetracycline|erythromycin|antimicrobial|drug resistance|mic\\b|minimum inhibitory|antifungal|sulfonamide|quinolone|vancomycin|resistance
bio/microbiology/microbial-ecology|biofilm|symbiosis|rhizosphere|nitrogen cycle|microbial ecology|biogeochemical|bioluminescence|soil microb|extremophile|microbiome|gut flora|rhizobium|mycorrhiza|biofertilizer
bio/immunology/innate|innate|phagocyt|neutrophil|macrophage|toll|tlr|nk cell|natural killer|inflammation|interferon|acute phase|pattern recognition|defensin|lysozyme in|barrier
bio/immunology/adaptive|b cell|t cell|b lymphocyte|t lymphocyte|plasma cell|adaptive immun|clonal selection|primary response|secondary response|memory cell|humoral|cell.mediated|t.helper|th1|th2|cytotoxic t|treg|hapten|immunogen|antigenic|epitope|b cell activation|t cell activation|tcr|co.?stimulat
bio/immunology/antibodies|antibod|immunoglobulin|igg|igm|iga|ige|igd|fab|fc region|v.?\\(d\\)j|somatic hypermutation|class switch|monoclonal|hybridoma|idiotype|allotype|isotype|precipitin|agglutin|papain|pepsin
bio/immunology/mhc-antigen-presentation|mhc|hla|antigen present|apc|dendritic|cd4|cd8|class i mhc|class ii mhc|peptide loading|cross.presentation|tap transporter
bio/immunology/complement|complement|c3|membrane attack|classical pathway|alternative pathway|lectin pathway|opsoniz
bio/immunology/lymphoid-organs-cells|thymus|bone marrow|spleen|lymph node|mALT|malt|lymphocyte|primary lymphoid|secondary lymphoid|hematopoie|haematopoie|stem cell in blood|peyer|bursa
bio/immunology/tolerance-disorders|hypersensitiv|autoimmun|tolerance|immunodeficien|scid|allergy|transplant|graft|rejection|rheumatoid|lupus|myasthenia|anaphyla|immune complex|arthus
bio/immunology/vaccines|vaccine|immunization|adjuvant|attenuated|toxoid|booster|herd immunity|conjugate vaccine|dpt|bcg
bio/immunology/parasitology|parasit|plasmodium|leishmania|trypanosom|entamoeba|helminth|schistosom|filaria|tapeworm|giardia|amoeb
bio/rdna/restriction-enzymes|restriction (enzyme|endonuclease|site|map|digest|fragment)|ecori|hindiii|palindrom|sticky end|blunt end|methylase|isoschizomer|star activity|dna ligase|klenow|taq|alkaline phosphatase
bio/rdna/vectors|vector|plasmid|puc|pbr322|cosmid|bac|yac|phagemid|lambda phage|ti plasmid|shuttle|expression vector|selection marker|blue.white|x.gal|cloning site|origin of replication in vector|pet\\b
bio/rdna/libraries|library|cdna|genomic library|screening|colony hybridization|probe|expression library|subtractive|gene bank
bio/rdna/pcr|pcr|primer|polymerase chain|annealing|denaturation temperature|real.time|qpcr|rt.pcr|amplif|thermocycler|ct value|multiplex|nested pcr|inverse pcr
bio/rdna/sequencing|sequencing|sanger|dideoxy|next.generation|illumina|maxam|pyrosequenc|nanopore|shotgun|contig|genome project|read length
bio/rdna/blotting-hybridization|southern|northern|western blot|blotting|in situ hybridization|fish\\b|hybridization|dot blot|microarray
bio/rdna/markers-fingerprinting|rflp|aflp|rapd|microsatellite|ssr|snp|dna fingerprint|vntr|str\\b|genetic marker|forensic|paternity|marker assisted
bio/rdna/mutagenesis-editing|site.directed|mutagenesis|crispr|cas9|talen|zinc finger nuclease|gene editing|knock.?out|knock.?in|gene knockdown|guide rna|homology.directed
bio/rdna/gene-transfer-therapy|gene therapy|gene transfer|electroporation|gene gun|biolistic|liposome|transfection|viral vector|microinjection|calcium phosphate|agrobacterium|adenovirus
bio/techniques/microscopy|microscop|resolution|phase.contrast|fluorescence microscop|confocal|electron microscop|tem\\b|sem\\b|dic\\b|numerical aperture|magnification|stain|afm|super.resolution|gfp|cryo.?em
bio/techniques/centrifugation|centrifug|sedimentation|svedberg|density gradient|rcf|rpm|ultracentrifug|isopycnic|differential centrifug|rotor|cesium chloride|sucrose gradient
bio/techniques/chromatography|chromatograph|hplc|gel filtration|size exclusion|ion.exchange|affinity|hydrophobic interaction|paper chromatography|tlc|gas chromatograph|retention|rf value|mobile phase|stationary phase|column
bio/techniques/electrophoresis|electrophoresis|sds.page|page\\b|agarose|isoelectric focusing|2d.gel|native gel|capillary|pulse.field|mobility|ethidium|zone electro|western
bio/techniques/spectroscopy|spectro|absorbance|beer.lambert|extinction coefficient|uv|nmr|ir spectr|mass spec|fluorescence|circular dichroism|cd spectr|colorimet|wavelength|epr|raman|maldi|lambda max|x.ray
bio/techniques/immunotechniques|elisa|immunoprecipitation|immunofluorescence|radioimmuno|ria\\b|immunoblot|immunohisto|agglutination test|coombs|immunodiffusion|ouchterlony|rocket
bio/techniques/flow-cytometry|flow cytometr|facs|cell sorting|forward scatter|side scatter
bio/techniques/structural|x.ray crystallograph|crystallograph|nmr structure|cryo|saxs|structure determination|pdb
bio/techniques/interaction-assays|yeast two.hybrid|pull.?down|co.?ip|fret|surface plasmon|spr\\b|gel shift|emsa|footprint|chip\\b|chip.seq|protein.protein interaction|itc\\b|reporter|luciferase|two.hybrid
bio/bioinformatics/databases|database|genbank|embl|ddbj|uniprot|swiss.?prot|pdb|pubmed|ncbi|kegg|pfam|prosite|ensembl|refseq|omim|scop
bio/bioinformatics/alignment|blast|alignment|fasta|needleman|smith.waterman|clustal|dot plot|substitution matrix|pam|blosum|e.value|scoring matrix|msa|homolog
bio/bioinformatics/phylogenetics|phylogen|upgma|neighbor.joining|bootstrap|cladogram|maximum parsimony|maximum likelihood|molecular clock|tree|orthologue|paralog|ortholog
bio/bioinformatics/structure-prediction|structure prediction|homology model|ab initio|threading|secondary structure prediction|chou.fasman|docking|molecular dynamics|alphafold|ramachandran plot|drug design
bio/bioinformatics/omics|genomics|proteomics|transcriptomics|metabolomics|microarray|rna.seq|systems biology|annotation|orf\\b|gene prediction|genome|functional genomics|mass spectrometry proteom
bio/plant-biology/systematics|angiosperm|gymnosperm|bryophyte|pteridophyte|monocot|dicot|family|taxonomy of plants|binomial|herbarium|bentham|apg|flower structure|inflorescence|cladistic|algae|fungi|lichen|thallophyta
bio/plant-biology/anatomy|xylem|phloem|meristem|cambium|tissue|epidermis|cortex|endodermis|casparian|stele|secondary growth|annual ring|vascular bundle|collenchyma|sclerenchyma|parenchyma|stomata|guard cell|trichome|root hair|monocot stem|dicot root
bio/plant-biology/development|male gamete|female gamete|gametophyte|sporophyte|life cycle of|germination|seed|embryo sac|pollination|fertili[sz]ation in plants|double fertili|pollen|endosperm|fruit|apomixis|embryogenesis in plants|megasporogenesis|microsporogenesis|flowering|vernalization|senescence|abscission|dormancy|self.incompatib|parthenocarp
bio/plant-biology/water-nutrient-transport|transpiration|water potential|osmotic potential|turgor|cohesion|tension|translocation|pressure flow|mass flow|apoplast|symplast|root pressure|ascent of sap|guttation|wilting|plasmolysis|imbibition|mineral (uptake|transport)
bio/plant-biology/plant-nutrition|mineral nutrition|macronutrient|micronutrient|deficiency|chlorosis|nitrogen fixation|nitrate reduction|hydroponic|essential element|leghaemoglobin|nodule|rhizobium|molybdenum|magnesium deficiency|iron deficiency|nutrient uptake
bio/plant-biology/hormones|auxin|gibberellin|cytokinin|abscisic|ethylene|brassinosteroid|jasmonic|salicylic|strigolactone|phytohormone|plant hormone|iaa\\b|florigen|apical dominance|bolting|triple response
bio/plant-biology/photobiology|phytochrome|cryptochrome|phototropin|photoperiod|short.day|long.day|circadian|blue light|red.far red|photomorphogenesis|phototropism|photoreceptor|day.neutral|far.red
bio/plant-biology/stress|stress|drought|salinity|heat shock|cold|flooding|hypoxia|abiotic|biotic stress|hypersensitive response|systemic acquired|proline accumul|osmoprotect|halophyte|xerophyte|hydrophyte|adaptation of plants
bio/plant-biology/secondary-metabolites|secondary metabolite|alkaloid|terpene|phenolic|flavonoid|tannin|lignin|anthocyanin|glucosinolate|morphine|nicotine|quinine|essential oil|latex|cardiac glycoside
bio/plant-biology/pathology|plant disease|blight|rust|smut|powdery mildew|wilt|canker|mosaic|late blight|phytophthora|damping off|plant pathogen|fungal disease of plants|rice blast|club root|crown gall
bio/plant-biology/economic-botany|economic botany|cereal|pulse|spice|fibre|cotton|jute|rubber|tea|coffee|sugarcane|medicinal plant|crop|wheat|rice|maize|potato|origin of cultivated|domestication|oil seed
bio/plant-biotech/tissue-culture|tissue culture|callus|explant|micropropagation|murashige|ms medium|totipoten|somatic embryo|organogenesis|meristem culture|synthetic seed|cell suspension|shoot tip|auxin.cytokinin ratio|plantlet|hardening|subculture
bio/plant-biotech/haploids-protoplasts|haploid|anther culture|protoplast|somatic hybrid|cybrid|somaclonal|embryo rescue|dihaploid|protoplast fusion|pollen culture|ovule culture|peg\\b|colchicine
bio/plant-biotech/transgenic-plants|transgenic plant|agrobacterium|ti plasmid|t.dna|vir gene|golden rice|bt cotton|bt toxin|glyphosate|herbicide resistan|pest resistan|flavr savr|gene gun|plant transformation|chloroplast transformation|virus resistan
bio/plant-biotech/breeding|plant breeding|hybrid vigour|heterosis|selection|mutation breeding|polyploid breeding|backcross|green revolution|pure line|clonal selection|pedigree method|bulk method|germplasm|male sterility|hybrid seed
bio/plant-biotech/gm-crops|gm crop|genetically modified|biosafety|cartagena|gmo|transgene flow|regulatory|biopharming|edible vaccine|molecular farming|insect resistan|bt brinjal|dmh
bio/animal-physiology/digestive|digest|stomach|intestine|bile|pancreas|liver|enzyme secretion|pepsin|trypsin|amylase|lipase|gastric|peristalsis|absorption|villi|gastrin|secretin|cck|saliva|colon|duoden
bio/animal-physiology/circulatory|heart|blood|cardiac|artery|vein|capillary|ecg|blood pressure|cardiac cycle|haemoglobin|hemoglobin|plasma|platelet|clotting|coagulation|erythrocyte|rbc|wbc|lymph|circulat|pulse|systole|diastole|blood group|rh factor|sa node
bio/animal-physiology/respiratory|respirat|lung|alveol|breath|spirometer|tidal volume|vital capacity|oxygen dissociation|bohr effect|co2 transport|haldane|surfactant|diaphragm|trachea|bronch|ventilation|hypoxia|emphysema|asthma|dead space
bio/animal-physiology/excretory|kidney|nephron|urine|excretion|glomerul|loop of henle|tubular|ureotelic|uricotelic|ammonotelic|adh\\b|aldosterone|renin|osmoregulation|filtration rate|gfr|bladder|dialysis|urea|malpighian
bio/animal-physiology/nervous|neuron|nerve|synapse|brain|spinal|cerebr|reflex|neurotransmitter|myelin|axon|dendrite|sensory|motor|autonomic|sympathetic|parasympathetic|eye|retina|ear|cochlea|olfact|taste|vision|hypothalamus|thalamus|cerebell|medulla|cns|pns
bio/animal-physiology/muscular-skeletal|muscle|sarcomere|myosin|actin filament|contraction|skeletal|bone|joint|cartilage|osteo|troponin|tropomyosin|sliding filament|fatigue|cardiac muscle|smooth muscle|tendon|ligament|rigor|calcium in muscle
bio/animal-physiology/endocrine|hormone|pituitary|thyroid|adrenal|pancrea|insulin|glucagon|parathyroid|gonad|thyroxine|cortisol|oxytocin|vasopressin|melatonin|pineal|endocrine|growth hormone|prolactin|estrogen|testosterone|feedback|goitre|cretinism|diabetes|acth|tsh|fsh|lh\\b
bio/animal-physiology/reproductive|reproduct|ovary|testis|sperm|ovulation|menstrua|uterus|placenta|pregnan|fertili[sz]ation|corpus luteum|spermatogen|oogenesis|lactation|contracepti|implantation|puberty|gonadotropin|zygote|cleavage
bio/animal-diversity-behaviour/classification|phylum|annelida|arthropoda|mollusca|chordata|echinoderm|cnidaria|porifera|platyhelminth|nematoda|vertebrate|invertebrate|coelom|symmetry|metamerism|amphibia|reptilia|aves|mammalia|pisces|protochordate|taxonomic
bio/animal-diversity-behaviour/behaviour|behavio|instinct|imprint|altruism|kin selection|learning|habituation|conditioning|territor|courtship|migration|pheromone|social|fixed action|ethology|lorenz|tinbergen|proximate|ultimate cause|circadian rhythm in animals|foraging|mating system|parental care
bio/developmental-biology/gametogenesis-fertilization|gametogen|fertili[sz]ation|acrosome|cortical reaction|polyspermy|sperm|egg activation|oocyte|zona pellucida|capacitation|fast block|slow block|vitelline|blastomere
bio/developmental-biology/early-development|cleavage|blastula|gastrula|neurula|germ layer|ectoderm|mesoderm|endoderm|organogenesis|neural tube|notochord|somite|morula|blastocyst|epiboly|extraembryonic|fate map|metamorphosis|regeneration|amnion|allantois
bio/developmental-biology/pattern-formation|morphogen|hox|bicoid|nanos|gap gene|pair.rule|segment polarity|homeotic|axis|organizer|spemann|induction|positional information|wolpert|dorso.ventral|anterior.posterior|pattern formation|selector gene|imaginal disc|maternal effect gene
bio/developmental-biology/stem-cells|stem cell|pluripoten|totipoten|ips|yamanaka|embryonic stem|adult stem|differentiation|dedifferentiation|transdifferentiation|niche|potency|reprogramming|cell fate|lineage|progenitor
bio/animal-biotech/cell-culture|cell culture|cell line|primary culture|hela|serum|trypsin|passage|contact inhibition|suspension culture|cryopreserv|hayflick|transformed cell|organ culture|explant culture|monolayer|cell viability|mtt|trypan|sterility|dmem
bio/animal-biotech/hybridoma|hybridoma|monoclonal|hat medium|myeloma|polyclonal|mab|humanized antibody|phage display|fusion of|kohler|milstein|peg fusion|antibody engineering
bio/animal-biotech/cloning-transgenics|transgenic animal|cloning|dolly|nuclear transfer|scnt|embryo transfer|in vitro fertili|ivf|knockout mouse|microinjection|superovulation|embryonic stem cell|animal biotechnology|gene targeting|chimera|xenotransplant|gene pharming
bio/evolution/origin-of-life|life (would have )?originat|origin of life|miller|urey|oparin|haldane|rna world|primitive earth|abiogenesis|panspermia|protocell|coacervate|fossil|geological|mass extinction|cambrian|ediacaran|endosymbio|hominid|human evolution|australopith
bio/evolution/natural-selection|natural selection|darwin|lamarck|fitness|adaptation|adaptive|sexual selection|kin selection|altruis|directional selection|stabilizing|disruptive|genetic drift|neutral theory|red queen|coevolution|convergent|divergent|homolog|analogous|vestigial|balancing selection|artificial selection|industrial melanism
bio/evolution/speciation|speciation|allopatric|sympatric|parapatric|reproductive isolation|species concept|hybrid zone|isolating mechanism|adaptive radiation|prezygotic|postzygotic|ring species|polyploid speciation|cline|reinforcement|biological species
bio/evolution/phylogeny|phylogen|cladistics|cladogram|molecular clock|out.?group|monophyly|paraphyly|synapomorphy|homoplasy|tree of life|common ancestor|parsimony|molecular phylogen|taxa
bio/ecology/ecosystems|ecosystem|food chain|food web|trophic|energy flow|primary production|productivity|pyramid|decomposer|detritus|10% law|lindeman|gpp|npp|biomass|producer|consumer|herbivore|carnivore
bio/ecology/biogeochemical|carbon cycle|nitrogen cycle|phosphorus cycle|sulfur cycle|biogeochemical|water cycle|nutrient cycling|sedimentary cycle|gaseous cycle|reservoir|nitrogen fixation in ecosystem
bio/ecology/population-ecology|population|birth rate|death rate|carrying capacity|logistic|exponential growth|r.selected|k.selected|life table|survivorship|density.dependent|density.independent|age structure|metapopulation|allee|demograph|fecundity|population growth|dispersion|sex ratio
bio/ecology/community-ecology|community|niche|competition|predation|mutualism|commensalism|parasitism|succession|keystone|species richness|interspecific|intraspecific|guild|resource partitioning|competitive exclusion|gause|ecotone|edge effect|climax|pioneer|symbiosis|herbivory|amensalism|allelopathy
bio/ecology/biomes-biogeography|biome|tundra|taiga|savanna|desert|tropical rain|grassland|biogeograph|island biogeography|wallace|endemic|zonation|latitudinal gradient|marine ecosystem|freshwater|estuary|coral reef|wetland|mangrove|vegetation type|forest type
bio/ecology/biodiversity-conservation|biodiversity|conservation|hotspot|endangered|extinct|iucn|red data|in.?situ|ex.?situ|national park|sanctuary|biosphere reserve|invasive|alien species|species diversity|shannon|simpson|genetic diversity|wildlife|cites|convention on biological|protected area|threatened
bio/ecology/pollution-climate|pollution|global warming|greenhouse|ozone|climate change|acid rain|eutrophication|biomagnification|bod\\b|cod\\b|pollutant|smog|carbon footprint|sewage|effluent|heavy metal|ddt|noise|thermal pollution|waste|el nino|deforestation|carbon credit
bio/bioprocess/fermentation|fermentation|industrial (microorganism|production)|penicillin production|ethanol production|citric acid production|vitamin b12|amino acid production|antibiotic production|enzyme production|submerged|solid state|strain improvement|primary metabolite|secondary metabolite production|lactic acid|yeast fermentation|single cell protein|scp\\b|biofuel|biogas|biodiesel|bioethanol|bio.fertili|biopesticide|bt insecticide|biopolymer|pha\\b
bio/bioprocess/growth-kinetics|monod|specific growth rate|yield coefficient|dilution rate|growth kinetics|ks\\b|mu max|maintenance|luedeking|productivity|substrate limitation|microbial growth kinetic|kinetic model|washout|substrate utilization|yield
bio/bioprocess/bioreactors|bioreactor|fermenter|stirred tank|airlift|packed bed|fluidized|cstr|impeller|sparger|baffle|oxygen transfer|kla|mass transfer|scale.?up|aeration|agitation|immobilized|photobioreactor|hollow fibre|batch reactor|fed.batch|continuous culture|chemostat|turbidostat
bio/bioprocess/sterilization|media sterilization|del factor|thermal death|sterilization of|air steriliz|hepa|depth filter|batch steriliz|continuous steriliz|medium design|media formulation
bio/bioprocess/downstream|downstream|cell disruption|homogeni[sz]|centrifug|filtration|extraction|precipitation|ammonium sulfate|crystalli[sz]|lyophili|freeze dry|drying|product recovery|purification|membrane separation|ultrafiltration|diafiltration|chromatography in downstream|spray dry|solvent extraction
bio/bioprocess/industrial-products|industrial product|enzyme (industrial|application)|detergent|amylase|protease|lipase|glucose isomerase|high fructose|pectinase|cellulase|penicillin|streptomycin|insulin production|recombinant|vaccine production|biopharmaceutical|probiotic|xanthan|dextran|cheese|beer|wine|vinegar
bio/bioprocess/bioremediation|bioremediation|biodegradation|xenobiotic|oil spill|pseudomonas|phytoremediation|bioaugmentation|biostimulation|bioleaching|biosorption|biosurfactant|waste water|activated sludge|trickling filter|anaerobic digestion|composting|heavy metal removal|mercury|petroleum
bio/food-technology/food-chemistry|food chemistry|maillard|browning|rancidity|gelatiniz|starch in food|emulsi|food additive|antioxidant|flavour|colou?r in food|water activity|denaturation of protein in food|hydrolysis|food protein
bio/food-technology/food-microbiology|food spoilage|food poisoning|food borne|listeria|salmonella|staphylococcus aureus|clostridium botulinum|haccp|shelf life|mycotoxin|aflatoxin|probiotic|fermented food|lactic acid bacteria|food safety
bio/food-technology/food-products|milk|cheese|yogurt|curd|bread|dough|wine|beer|meat|egg|fruit and vegetable|cereal product|pickle|jam|jelly|sauerkraut|tempeh|soy sauce|butter|ghee|ice cream|confectionery|chocolate
bio/food-technology/food-engineering|pasteuriz|sterili[sz]ation of food|canning|freezing|drying of food|thermal processing|extrusion|evaporation|irradiation|high pressure|packaging|refrigerat|d.value|z.value|blanching|dehydration|preservation|spray drying
chem/atomic-structure/quantum|quantum number|orbital|schrodinger|heisenberg|uncertainty|de broglie|bohr|wave function|spin|hydrogen atom|rydberg|photoelectric|angular momentum|radial node|nodes|black body|planck|spectrum of hydrogen
chem/atomic-structure/configuration|electron configuration|aufbau|hund|pauli|periodic|ionization (energy|potential)|electron affinity|electronegativity|atomic radius|effective nuclear charge|shielding|slater|periodicity|diagonal relationship|lanthanide contraction|inert pair
chem/bonding/ionic-covalent|ionic|covalent|lattice energy|born.haber|fajan|polarizing|bond order|bond length|bond energy|bond angle|dipole moment|coordinate bond|metallic bond|resonance|formal charge
chem/bonding/vsepr-hybridization|vsepr|hybridi[sz]ation|sp3|sp2|geometry of|shape of|lone pair|trigonal|octahedral|tetrahedral|bent|linear|square planar|pyramidal|see.saw|t.shaped
chem/bonding/mo-vb|molecular orbital|bonding orbital|antibonding|paramagnetic|diamagnetic|valence bond|sigma|pi bond|homonuclear|heteronuclear|bond order in
chem/bonding/intermolecular|hydrogen bond|van der waals|london|dispersion|dipole.dipole|intermolecular|boiling point|melting point|solubility|ion.dipole|vapour pressure of
chem/inorganic/s-p-block|alkali|alkaline earth|halogen|noble gas|group 13|group 14|group 15|group 16|group 17|boron|carbon family|nitrogen family|oxygen family|silicon|silicate|borax|diborane|interhalogen|oxoacid|allotrop|sodium|potassium|calcium|magnesium|hydride|fluorine|chlorine|sulphur|sulfur|phosphorus|ozone|xenon|peroxide
chem/inorganic/d-block|d.block|transition metal|lanthanoid|actinoid|kmno4|k2cr2o7|potassium permanganate|dichromate|catalytic activity|variable oxidation|colou?red ion|magnetic moment|iron|copper|zinc|chromium|manganese|nickel|cobalt|silver
chem/inorganic/coordination|coordination|complex|ligand|crystal field|cfse|chelate|werner|iupac name of complex|isomerism in complex|geometric isomer|optical isomer|spectrochemical|high spin|low spin|octahedral complex|tetrahedral complex|metal carbonyl|effective atomic number|ean
chem/inorganic/bioinorganic|bioinorganic|metalloprotein|haem|heme|myoglobin|cytochrome|iron.sulfur|zinc enzyme|carbonic anhydrase|chlorophyll|cobalamin|essential element|trace element|metal ion in biology|copper protein|plastocyanin|carboxypeptidase|superoxide dismutase
chem/equilibrium/concentration|molarity|molality|normality|mole fraction|ppm|percent (w/v|w/w)|stoichiometr|limiting reagent|empirical formula|molecular formula|equivalent weight|avogadro|gram equivalent
chem/equilibrium/chemical-equilibrium|equilibrium|le chatelier|kc\\b|kp\\b|reaction quotient|degree of dissociation|equilibrium constant|dynamic equilibrium|shift in equilibrium
chem/equilibrium/acids-bases|acid|base|ph\\b|poh|buffer|hydrolysis of salt|degree of ionization|ka\\b|kb\\b|conjugate|lewis|bronsted|titration|indicator|henderson|neutraliz|strong acid|weak acid|amphoteric|leveling
chem/equilibrium/solubility|solubility|ksp|solubility product|common ion|precipitat|sparingly soluble|ionic product
chem/equilibrium/colligative|colligative|osmotic pressure|raoult|boiling point elevation|freezing point depression|elevation|depression|van.t hoff factor|ideal solution|azeotrope|molal|ebullioscopic|cryoscopic|vapour pressure lowering|semipermeable
chem/thermodynamics/first-law|first law|enthalpy|internal energy|heat capacity|hess|calorimet|adiabatic|isothermal|isobaric|work done|bond enthalpy|heat of formation|combustion|state function|joule|kirchhoff|specific heat|reversible expansion|pv work
chem/thermodynamics/second-law|second law|entropy|gibbs|free energy|spontaneous|carnot|efficiency|clausius|third law|helmholtz|delta s|delta g|chemical potential|fugacity|clapeyron|trouton|maxwell relation
chem/kinetics/rate-laws|rate (constant|law)|order of (a )?reaction|first.order|second.order|half.life|zero.order|molecularity|pseudo.first|integrated rate|rate of (formation|consumption)|rate determining|initial rate|consecutive reaction|parallel reaction|opposing reaction
chem/kinetics/arrhenius|arrhenius|activation energy|frequency factor|collision theory|transition state theory|temperature coefficient|eyring|steric factor|pre.exponential
chem/kinetics/catalysis|catalyst|catalysis|autocatalysis|enzyme catalysis|heterogeneous catalysis|inhibitor|promoter|zeolite|adsorption|langmuir|freundlich|surface reaction
chem/electrochemistry/conductance|conductance|conductivity|molar conductivity|kohlrausch|equivalent conductance|ionic mobility|transport number|debye|specific conductance|cell constant|ionic strength|activity coefficient|onsager|wheatstone
chem/electrochemistry/cells-nernst|nernst|emf|cell potential|electrode potential|galvanic|standard hydrogen|reduction potential|concentration cell|salt bridge|fuel cell|daniel|electrochemical cell|half.cell|standard potential|cell reaction|calomel|lead storage|dry cell
chem/electrochemistry/redox|redox|oxidation number|oxidation state|oxidising agent|reducing agent|balancing redox|electrolysis|faraday|electrolytic|corrosion|electroplating|disproportionat|comproportion|oxidation.reduction
chem/organic-basics/electronic-effects|inductive|resonance effect|mesomeric|hyperconjugation|electromeric|carbocation stab|acidity of|basicity of|pka of|electron withdrawing|electron donating|stability of carbocation|carbanion|free radical|nucleophile|electrophile|tautomer
chem/organic-basics/stereochemistry|stereo|chiral|enantiomer|diastereomer|optical|meso|racemic|r,s|cis.trans|e,z|conformation|newman|chair|axial|equatorial|fischer|cahn|geometrical isomer|optical activity|specific rotation|epimer|anomer|configuration|atropisomer|isomer|dextro|levo
chem/organic-basics/aromaticity|aromatic|huckel|benzene|antiaromatic|annulene|nonbenzenoid|tropylium|cyclopentadienyl|aromaticity|4n\\+2|naphthalene|azulene|furan|pyrrole|thiophene|pyridine
chem/organic-basics/substitution-elimination|sn1|sn2|e1\\b|e2\\b|nucleophilic substitution|elimination|leaving group|saytzeff|zaitsev|hofmann|walden|solvent effect|substitution|dehydrohalogenation|e1cb
chem/organic-basics/addition|addition|markovnikov|anti.markovnikov|hydroboration|ozonolysis|epoxid|halogenation of alkene|hydration|electrophilic addition|diels.alder|cycloaddition|hydrohalogenation|peroxide effect|carbene|bromonium|kharasch|dihydroxylation|oxymercuration
chem/organic-basics/aromatic-substitution|electrophilic aromatic|friedel|nitration|sulfonation|halogenation of benzene|directing|ortho|para|meta|activating|deactivating|orientation|nucleophilic aromatic|benzyne|diazonium|sandmeyer|gattermann|birch
chem/organic-compounds/hydrocarbons|alkane|alkene|alkyne|cycloalkane|hydrocarbon|petroleum|cracking|wurtz|kolbe|dehydrogenation|combustion of|paraffin|olefin|acetylene|polymeri|isomerism in alkane|conformations of alkane|halogenation of alkane
chem/organic-compounds/halides-alcohols|alcohol|phenol|ether|alkyl halide|haloalkane|grignard|williamson|epoxide|lucas|oxidation of alcohol|pinacol|dehydration|thiol|glycol|glycerol|reimer|kolbe schmitt|halogen derivative|halogenoalkane|haloarene|freon|ddt|chloroform|iodoform
chem/organic-compounds/carbonyls-acids|aldehyde|ketone|carboxylic|ester|acid chloride|anhydride|amide|aldol|cannizzaro|clemmensen|wolff|tollens|fehling|benzoin|perkin|claisen|hvz|hell.volhard|decarboxyl|esterification|carbonyl|nucleophilic addition to|acyl|benzaldehyde|acetone|formic|acetic|ketal|acetal|grignard addition
chem/organic-compounds/amines|amine|amide|nitro|diazonium|hinsberg|hofmann bromamide|gabriel|carbylamine|aniline|basicity of amine|ammonolysis|quaternary ammonium|nitrile|isocyanide|cyanide|azo
chem/organic-compounds/biomolecule-chemistry|polymer|nylon|soap|detergent|analgesic|antacid|chemistry in everyday|sucrose
chem/photochemistry/photochemistry|photochem|quantum yield|jablonski|fluorescence|phosphorescence|photon|beer.lambert|lambert|actinometry|photosensitiz|excited state|singlet|triplet|stark.einstein|photolysis|quenching|intersystem
chem/photochemistry/spectroscopy-basics|nmr|ir spectr|uv.vis|mass spectr|chemical shift|coupling constant|splitting|multiplet|doublet|triplet|quartet|singlet|shielding|spectroscopy|lambda max|wavenumber|stretching|tms\\b|integration|proton nmr|1h nmr|13c|m/z|molecular ion|fragmentation|absorption band
phy/mechanics/units|unit|dimension|dimensional|significant figure|error|measurement|vernier|screw gauge|si unit|least count|physical quantity|vector|scalar|dot product|cross product
phy/mechanics/kinematics|velocity|acceleration|projectile|displacement|motion in|free fall|uniform motion|relative velocity|speed|kinematic|uniform acceleration|circular motion|angular velocity|centripetal
phy/mechanics/laws-of-motion|newton|force|friction|inertia|momentum|impulse|tension|banking|pulley|normal reaction|equilibrium of forces|free body|collision|conservation of momentum|recoil|inclined plane|apparent weight
phy/mechanics/work-energy|work|energy|power|kinetic energy|potential energy|conservative|work.energy theorem|spring|elastic collision|efficiency|conservation of energy|watt|horsepower
phy/mechanics/rotation|rotation|torque|moment of inertia|angular momentum|rolling|radius of gyration|rigid body|centre of mass|center of mass|parallel axis|perpendicular axis|couple|precession|angular acceleration
phy/mechanics/gravitation|gravitation|gravity|orbital|escape velocity|kepler|satellite|planet|gravitational potential|acceleration due to gravity|geostationary|weightless|universal gravit
phy/mechanics/solids-fluids|stress|strain|young|bulk modulus|shear modulus|elastic|poisson|hooke|surface tension|viscosity|bernoulli|pascal|buoyancy|archimedes|capillary|stokes|reynolds|pressure in fluid|streamline|terminal velocity|fluid|density of liquid|manometer|rigidity
phy/mechanics/oscillations-waves|oscillation|shm|simple harmonic|pendulum|spring.mass|wave|frequency|amplitude|resonance|standing wave|doppler|sound|beat|harmonic|organ pipe|stretched string|superposition|wavelength|node|antinode|damped|forced oscillation|ultrasound|intensity level|decibel
phy/thermal/thermal-properties|thermal expansion|heat transfer|conduction|convection|radiation|specific heat|calorimetry|latent heat|newton.s law of cooling|stefan|wien|black body|thermal conductivity|temperature scale|thermometer|celsius|kelvin|coefficient of expansion
phy/thermal/thermodynamics|thermodynamic|first law|second law|carnot|entropy|heat engine|refrigerator|isothermal|adiabatic|isochoric|isobaric|pv diagram|efficiency of engine|cyclic process|cp and cv|reversible|zeroth
phy/thermal/kinetic-theory|kinetic theory|rms speed|ideal gas|degrees of freedom|equipartition|mean free path|maxwell|avogadro|boyle|charles|gas law|van der waals gas|real gas|pressure of gas|average kinetic energy|gas constant|mean speed|most probable speed
phy/electromagnetism/electrostatics|coulomb|electric field|electric potential|capacitor|capacitance|dielectric|gauss|dipole|charge|electrostatic|equipotential|potential difference|flux|electric flux|field lines|conductor|induced charge|van de graaff
phy/electromagnetism/current|current|resistance|ohm|resistivity|kirchhoff|wheatstone|potentiometer|meter bridge|drift velocity|in series|in parallel|emf|internal resistance|electric power|joule heating|circuit|ammeter|voltmeter|galvanometer|conductivity|colour code|thermistor
phy/electromagnetism/magnetism|magnetic|magnet|biot|ampere|lorentz|solenoid|toroid|magnetic moment|hysteresis|permeability|susceptibility|diamagnet|paramagnet|ferromagnet|cyclotron|hall effect|torque on a loop|earth.s magnetic|magnetic field|current loop
phy/electromagnetism/emi-ac|induction|faraday|lenz|inductor|inductance|self.induction|mutual induction|ac circuit|alternating|lcr|rms|reactance|impedance|resonance in|transformer|eddy|power factor|generator|motional emf|rl circuit|lc oscillation|choke
phy/electromagnetism/em-waves|electromagnetic wave|displacement current|maxwell|poynting|radio wave|microwave|infrared|ultraviolet|x.ray|gamma ray|em spectrum|speed of light|electromagnetic spectrum|polari[sz]ation of light|wave nature
phy/optics/geometrical|lens|mirror|refraction|reflection|focal length|refractive index|total internal|prism|magnif|telescope|microscope|optical instrument|dispersion|aberration|power of lens|critical angle|image formation|concave|convex|snell|fibre optic|human eye|myopia|hypermetropia|angle of deviation
phy/optics/wave|interference|diffraction|young.s double slit|polari[sz]ation|brewster|huygens|fringe|coherent|grating|single slit|thin film|newton.s ring|resolving power|malus|wave optics|fresnel|fraunhofer|coherence|path difference|wavefront
phy/modern-physics/dual-nature|photoelectric|work function|de broglie|matter wave|compton|photon|stopping potential|threshold frequency|davisson|wave.particle|dual nature|planck|quantum of|einstein|photocell|electron diffraction
phy/modern-physics/atoms-nuclei|bohr|nucleus|nuclear|radioactiv|half.life|decay|fission|fusion|binding energy|mass defect|alpha|beta|gamma|isotope|rutherford|spectral series|hydrogen spectrum|neutron|carbon dating|activity|q value|nuclear reaction|isobar|radioisotope
phy/modern-physics/semiconductors|semiconductor|diode|transistor|p.n junction|rectifier|logic gate|and gate|or gate|nand|nor|amplifier|doping|zener|led\\b|solar cell|photodiode|forward bias|reverse bias|intrinsic|extrinsic|band gap|energy band|conduction band|boolean|oscillator
math/algebra/sets-functions|set|subset|union|intersection|relation|function|domain|range|one.one|onto|bijective|injective|inverse function|composition|reflexive|symmetric|transitive|equivalence|power set|cartesian|venn|cardinality|modulus function|greatest integer
math/algebra/logarithms|logarithm|log\\b|antilog|exponent|surd|indices|power of|natural log|ln\\b|exponential
math/algebra/complex|complex number|argand|imaginary|modulus of|conjugate|de moivre|roots of unity|iota|polar form|z\\b.*complex|\\|z\\|
math/algebra/equations|quadratic|roots|equation|polynomial|discriminant|inequality|sum of roots|product of roots|vieta|remainder theorem|factor theorem|cubic|absolute value|linear equation|simultaneous
math/algebra/sequences|arithmetic progression|geometric progression|series|sequence|harmonic progression|ap\\b|gp\\b|nth term|sum of n|infinite series|telescoping|arithmetic mean|geometric mean|convergen|fibonacci
math/algebra/pnc-binomial|permutation|combination|binomial|factorial|arrangement|selection|ncr|npr|pascal|coefficient of|expansion|circular permutation|derangement|pigeonhole|number of ways|committee|handshake
math/matrices/matrices|matrix|matrices|determinant|inverse of|transpose|adjoint|rank|symmetric matrix|skew|orthogonal matrix|cramer|singular|trace|row operation|cofactor|minor|system of linear|unitary|hermitian|idempotent|nilpotent
math/matrices/eigen|eigen|characteristic (equation|polynomial)|cayley|diagonali|eigenvalue|eigenvector|spectral
math/trig-geometry/trigonometry|sin|cos|tan|cot|sec|cosec|trigonometric|inverse trigonometric|identity|angle of elevation|height and distance|sine rule|cosine rule|radian|degree|amplitude|period of|multiple angle|principal value
math/trig-geometry/coordinate|straight line|circle|parabola|ellipse|hyperbola|slope|distance between|section formula|locus|tangent to|normal to|focus|directrix|eccentricity|coordinate|centroid|incentre|circumcentre|orthocentre|collinear|area of triangle|intercept|conic|asymptote|vertex|latus rectum
math/trig-geometry/3d-vectors|vector|dot product|cross product|scalar product|direction cosine|direction ratio|plane|line in space|3d|three dimensional|skew lines|coplanar|unit vector|projection|triple product|position vector
math/trig-geometry/mensuration|area of|volume|surface area|perimeter|cylinder|cone|sphere|cube|cuboid|hemisphere|frustum|circumference|sector|segment|triangle|rectangle|square|trapezium|rhombus|polygon|pyramid|prism
math/calculus/limits|limit|continuity|continuous|lim|l.hopital|indeterminate|squeeze|discontinu|differentiability at|removable|left hand|right hand|epsilon
math/calculus/differentiation|derivative|differentiat|maxima|minima|tangent line|rolle|mean value|increasing|decreasing|critical point|rate of change|chain rule|implicit|second derivative|point of inflection|concav|lagrange|taylor|maclaurin|monotonic|optimi[sz]
math/calculus/integration|integral|integrat|definite integral|area under|antiderivative|by parts|substitution|beta function|gamma function|improper integral|volume of revolution|area between curves|bounded by|fundamental theorem|riemann|leibniz|trapezoidal|simpson
math/calculus/diff-equations|differential equation|order of|degree of|homogeneous|linear differential|separable|integrating factor|exact|bernoulli equation|solution of|orthogonal trajectories|ode\\b|initial value|dy/dx|clairaut|particular integral|complementary function
math/probability-statistics/probability|probability|dice|coin|cards|conditional|bayes|independent event|mutually exclusive|random variable|expectation|outcome|sample space|at least|drawn|balls|urn|binomial distribution|poisson|bernoulli|geometric distribution|addition theorem|multiplication theorem|odds
math/probability-statistics/distributions|distribution|normal|gaussian|standard deviation|z.score|poisson|exponential distribution|uniform|chi.square|t.test|t.distribution|f.distribution|pdf|cdf|density function|moment|mgf|central limit|skewness|kurtosis|sampling distribution
math/probability-statistics/descriptive|mean|median|mode|variance|standard deviation|range|quartile|percentile|frequency|histogram|dispersion|coefficient of variation|weighted mean|data set|grouped data|ogive|box plot|measures of central|average
math/probability-statistics/regression|regression|correlation|least square|scatter|coefficient of correlation|hypothesis|p.value|confidence interval|anova|type i|type ii|null hypothesis|significance|t.test|chi.square test|sample|estimator|line of best fit|rank correlation|spearman|pearson
apt/quantitative/arithmetic|percent|ratio|proportion|profit|loss|interest|average|speed|time and distance|work and time|mixture|age|number system|discount|simple interest|compound|partnership|train|boat|pipes|cistern
apt/quantitative/estimation|estimate|approximate|round|magnitude|order of magnitude|approximately|roughly
apt/quantitative/series|series|next number|missing number|pattern|sequence
apt/reasoning/logic|logic|syllogism|statement|conclusion|assumption|inference|argument|deduc|inductive|premise|venn|true or false|valid|contrapositive
apt/reasoning/puzzles|puzzle|seating|arrangement|blood relation|coding|decoding|direction sense|ranking|calendar|clock|sitting
apt/reasoning/data-interpretation|table|graph|bar chart|pie chart|data interpretation|line graph|chart shows|per cent of|data given
apt/verbal/grammar|grammar|tense|preposition|article|subject.verb|sentence correction|error spotting|voice|narration|conjunction|pronoun
apt/verbal/vocab|synonym|antonym|meaning of|idiom|phrase|one word|word|vocabulary|analogy|odd one|spelling
apt/verbal/comprehension|passage|comprehension|author|tone|paragraph|according to the passage
phy/jamph-calculus-vectors/calculus-partial-derivatives|partial derivative|jacobian|taylor expansion|taylor series|multivariable|multi.variable|chain rule.*partial
phy/jamph-calculus-vectors/differentials|exact differential|inexact differential|perfect differential|imperfect differential
phy/jamph-calculus-vectors/vector-algebra-calculus|gradient|divergence|curl|vector calculus|dot product|cross product|del operator|nabla
phy/jamph-calculus-vectors/multiple-integrals|double integral|triple integral|multiple integral|line integral|surface integral|volume integral
phy/jamph-calculus-vectors/integral-theorems|stokes.? theorem|green.?s theorem|divergence theorem|gauss.?s theorem.*vector
phy/jamph-odes-fourier/fourier-series|fourier series|fourier coefficient|fourier expansion
phy/jamph-odes-fourier/first-order-odes|first.order (differential|ordinary)|separable equation|integrating factor
phy/jamph-odes-fourier/second-order-odes|second.order (differential|ordinary|linear)|constant coefficient|homogeneous (differential|linear) equation|complementary function|particular integral
phy/jamph-matrices-complex/matrices-determinants|matrix|matrices|determinant|eigenvalue|eigenvector|rank of|transpose|inverse of a matrix
phy/jamph-matrices-complex/complex-numbers|complex number|argand|de moivre|modulus of z|conjugate|imaginary|iota
phy/jamph-error-analysis/significant-digits|significant figure|significant digit|rounding|round off
phy/jamph-error-analysis/types-of-errors|systematic error|random error|propagation of error|error analysis|least count|instrumental error
phy/jamph-error-analysis/mean-median-sd|mean\b|median|standard deviation|variance of data|average deviation
phy/jamph-newtonian-mechanics/newtons-laws|newton|friction|inertia|tension|pulley|normal reaction|free body|inclined plane|apparent weight|banking of road
phy/jamph-newtonian-mechanics/coordinate-systems|polar coordinate|cylindrical coordinate|circular motion|angular velocity|centripetal|radial and transverse
phy/jamph-newtonian-mechanics/rotating-frames|rotating frame|centrifugal force|coriolis force|pseudo force|non.inertial frame
phy/jamph-central-force-gravitation/central-force|central force|motion under a central force|effective potential
phy/jamph-central-force-gravitation/kepler|kepler|orbital motion|elliptical orbit|areal velocity
phy/jamph-central-force-gravitation/gravitation|gravitation|gravitational field|escape velocity|gravitational potential energy
phy/jamph-central-force-gravitation/conservative-forces|conservative force|non.conservative force|curl of force|path independent
phy/jamph-particle-systems/centre-of-mass|centre of mass|center of mass|com\b
phy/jamph-particle-systems/conservation-laws|conservation of (momentum|energy|angular momentum)|elastic collision|inelastic collision|work.energy theorem|kinetic energy|potential energy
phy/jamph-particle-systems/variable-mass|variable mass|rocket (motion|equation)|mass ejection
phy/jamph-particle-systems/collisions|collision|coefficient of restitution|recoil
phy/jamph-rigid-body/fixed-axis-rotation|rigid body|fixed axis|torque|angular momentum|rolling without slipping|rotation and translation
phy/jamph-rigid-body/moment-of-inertia|moment of inertia|radius of gyration|parallel axis theorem|perpendicular axis theorem|product of inertia
phy/jamph-rigid-body/principal-axes|principal axis|principal moment of inertia|inertia tensor
phy/jamph-fluids/continuity|equation of continuity|fluid flow|streamline|velocity field of fluid
phy/jamph-fluids/euler-bernoulli|bernoulli|euler.?s equation.*fluid|viscosity|buoyancy|surface tension
phy/jamph-oscillations/shm|simple harmonic|shm\b|harmonic oscillator|restoring force|pendulum
phy/jamph-oscillations/superposition-lissajous|lissajous|superposition of oscillat|beats?\b
phy/jamph-oscillations/damped-forced|damped oscillation|forced oscillation|resonance|quality factor|q.factor
phy/jamph-waves/wave-equation|wave equation|travelling wave|standing wave|transverse wave|longitudinal wave
phy/jamph-waves/energy-transmission|energy density.*wave|power transmitted|intensity of wave
phy/jamph-waves/group-phase-velocity|group velocity|phase velocity|dispersion relation
phy/jamph-waves/sound-doppler|doppler effect|sound wave|speed of sound|echo
phy/jamph-geometrical-optics/fermat|fermat.?s principle|path of light
phy/jamph-geometrical-optics/image-formation|image formation|lens maker|mirror formula|refraction at.*surface|thick lens
phy/jamph-wave-optics/interference|interference|young.?s double slit|fringe|coherent source|path difference|thin film
phy/jamph-wave-optics/diffraction|diffraction|fraunhofer|fresnel|rayleigh criterion|resolving power|single slit
phy/jamph-wave-optics/gratings|diffraction grating|grating element
phy/jamph-wave-optics/polarization|polari[sz]ation|polaroid|brewster|malus|birefringence|optical rotation|double refraction
phy/jamph-electrostatics/coulomb-gauss|coulomb|gauss.?s law|electric flux|electric field due to
phy/jamph-electrostatics/potential-laplace|laplace.?s equation|poisson.?s equation|electric potential|boundary condition.*potential
phy/jamph-electrostatics/conductors-capacitors|capacitor|capacitance|conductor.*charge
phy/jamph-electrostatics/dielectrics|dielectric|polari[sz]ation of dielectric|bound charge|electric susceptibility
phy/jamph-electrostatics/electrostatic-energy|electrostatic energy|energy stored in.*field|energy density.*electric
phy/jamph-magnetism-induction/biot-savart-ampere|biot.savart|ampere.?s law|magnetic field due to current|magnetostatic
phy/jamph-magnetism-induction/faraday-induction|faraday|lenz|electromagnetic induction|induced emf
phy/jamph-magnetism-induction/inductance|self inductance|mutual inductance|inductor\b
phy/jamph-magnetism-induction/lorentz-force|lorentz force|charged particle in.*field|cyclotron|magnetic force on charge
phy/jamph-circuits/dc-circuits|dc circuit|kirchhoff|resistor network|rc circuit\b|rl circuit\b
phy/jamph-circuits/ac-circuits|alternating current|ac circuit|impedance|reactance|lcr circuit|rms value
phy/jamph-maxwell-em-waves/displacement-maxwell|displacement current|maxwell.?s equation
phy/jamph-maxwell-em-waves/plane-em-waves|plane (electromagnetic|em) wave|poynting vector|poynting theorem|field energy density
phy/jamph-maxwell-em-waves/reflection-refraction|reflection.*dielectric|refraction.*interface|fresnel equation|normal incidence
phy/jamph-kinetic-theory/velocity-distribution|maxwell.boltzmann|velocity distribution|equipartition of energy
phy/jamph-kinetic-theory/specific-heats|specific heat.*gas|degrees of freedom|monatomic|diatomic|triatomic
phy/jamph-kinetic-theory/real-gases|van der waals|real gas|equation of state|compressibility factor
phy/jamph-kinetic-theory/mean-free-path|mean free path|collision frequency
phy/jamph-thermodynamics/laws-thermo|zeroth law|first law of thermodynamic|isothermal|adiabatic|isochoric|isobaric
phy/jamph-thermodynamics/reversibility|reversible process|irreversible process|quasi.static
phy/jamph-thermodynamics/second-law-entropy|second law of thermodynamic|entropy|carnot cycle|heat engine|efficiency of engine
phy/jamph-thermodynamics/relations-potentials|maxwell relation|thermodynamic potential|gibbs free energy|helmholtz free energy|enthalpy
phy/jamph-thermodynamics/phase-transitions|phase transition|clausius.clapeyron|latent heat|triple point
phy/jamph-statistical-physics/ensembles|microcanonical|canonical ensemble|grand canonical|partition function
phy/jamph-statistical-physics/distributions|fermi.dirac|bose.einstein|maxwell.boltzmann distribution|quantum statistics
phy/jamph-relativity/postulates-lorentz|lorentz transformation|postulates of.*relativity|inertial frame|special relativity
phy/jamph-relativity/contraction-dilation|length contraction|time dilation|proper time|proper length
phy/jamph-relativity/velocity-mass-energy|velocity addition|mass.energy equivalence|relativistic momentum|rest mass
phy/jamph-quantum-origins/blackbody-photoelectric|black.?body radiation|photoelectric effect|work function|stopping potential|planck.?s (law|radiation)
phy/jamph-quantum-origins/compton-xrays|compton effect|compton scattering|x.ray\b
phy/jamph-quantum-origins/bohr-model|bohr.?s (model|atom)|bohr radius|hydrogen spectrum
phy/jamph-quantum-origins/wave-particle-duality|wave.particle duality|de broglie|matter wave
phy/jamph-quantum-mechanics/uncertainty-superposition|uncertainty principle|superposition principle|heisenberg
phy/jamph-quantum-mechanics/expectation-values|expectation value|operator.*quantum|eigenstate
phy/jamph-quantum-mechanics/schrodinger-boxes|schrodinger equation|particle in a box|infinite well|finite well|quantum well
phy/jamph-quantum-mechanics/harmonic-oscillator|quantum harmonic oscillator|ladder operator|zero point energy
phy/jamph-quantum-mechanics/step-potential|step potential|potential barrier|tunneling|transmission coefficient|reflection coefficient
phy/jamph-quantum-mechanics/pauli-exclusion|pauli exclusion|fermion|identical particles
phy/jamph-nuclear-physics/nucleus-binding-energy|binding energy|mass defect|nuclear structure|nuclear force
phy/jamph-nuclear-physics/radioactivity|radioactiv|half.life|decay constant|alpha decay|beta decay|gamma decay
phy/jamph-solid-state/crystal-structure|crystal structure|bravais lattice|miller indices|unit cell|lattice constant
phy/jamph-solid-state/xray-bragg|bragg.?s law|x.ray diffraction of crystal
phy/jamph-solid-state/semiconductors-fermi|fermi level|intrinsic semiconductor|extrinsic semiconductor|resistivity of semiconductor|fermi energy
phy/jamph-semiconductor-devices/pn-diode|p.n junction|diode.*characteristic|rectifier|forward bias|reverse bias
phy/jamph-semiconductor-devices/zener|zener diode|voltage regulator
phy/jamph-semiconductor-devices/bjt|bipolar junction transistor|\bbjt\b|common base|common emitter|common collector
phy/jamph-analog-electronics/amplifiers|rc coupled amplifier|two.stage amplifier|voltage gain|single stage amplifier
phy/jamph-analog-electronics/oscillators|barkhausen|sinusoidal oscillator|colpitts|hartley|wien bridge oscillator
phy/jamph-analog-electronics/opamp|op.amp|operational amplifier|inverting amplifier|non.inverting amplifier|virtual ground
phy/jamph-digital-electronics/number-systems|binary number|number system|hexadecimal|octal|1.?s complement|2.?s complement
phy/jamph-digital-electronics/boolean-de-morgan|boolean algebra|de morgan|k.map|karnaugh
phy/jamph-digital-electronics/logic-gates|logic gate|nand|nor|xor|xnor|truth table|and gate|or gate|not gate
math/jama-sequences-series/sequences-convergence|sequence|bounded sequence|monotone sequence|cauchy sequence|bolzano.weierstrass|convergent sequence|divergent sequence|limit of a sequence|subsequence
math/jama-sequences-series/series-tests|comparison test|ratio test|root test|absolute convergence|conditionally convergent|alternating series|leibniz|d.alembert|cauchy.s test for series
math/jama-sequences-series/power-series|power series|radius of convergence|interval of convergence|term.wise differentiation|term.wise integration|taylor series expansion
math/jama-real-functions/limit-continuity|continuity of a function|intermediate value|limit of a function|removable discontinuity|uniformly continuous|epsilon.delta
math/jama-real-functions/differentiation-mvt|rolle.?s theorem|mean value theorem|l.?hospital|l.?h.pital|differentiability|derivative of a function
math/jama-real-functions/taylor-extrema|taylor.?s theorem|maclaurin series|local maxima|local minima|global maxima|point of inflection|critical point
math/jama-real-functions/riemann-integration|riemann integra|fundamental theorem of calculus|riemann sum|integrability|upper sum|lower sum
math/jama-multivariable-functions/limit-continuity-mv|limit of a function of two variables|continuity of.*variables|multivariable limit
math/jama-multivariable-functions/partial-total-derivatives|partial derivative|total derivative|mixed partial|chain rule.*variables|jacobian
math/jama-multivariable-functions/extrema-mv|saddle point|maxima and minima of.*variables|lagrange multiplier|hessian
math/jama-integral-calculus/double-triple-integrals|double integral|triple integral|change of order of integration|iterated integral
math/jama-integral-calculus/areas-volumes|surface area.*integral|volume.*double integral|volume.*triple integral
math/jama-differential-equations/first-order-odes|bernoulli equation|exact differential equation|integrating factor|homogeneous differential equation|separation of variables|orthogonal trajector|first.order (ordinary )?differential
math/jama-differential-equations/second-order-odes|second.order (linear )?differential|constant coefficient|variation of parameters|cauchy.euler equation|auxiliary equation|complementary function
math/jama-basic-algebra/permutations-combinations|permutation|combination|factorial|arrangement|selection of|npr|ncr|circular permutation
math/jama-basic-algebra/binomial-theorem|binomial theorem|binomial expansion|binomial coefficient|pascal.?s triangle|general term.*expansion
math/jama-matrices/linear-systems|system of linear equations|consistent system|homogeneous system|gaussian elimination|row echelon
math/jama-matrices/rank-nullity-inverse|rank of a matrix|nullity|rank.nullity theorem|inverse of a matrix|determinant of|adjoint|cofactor|singular matrix|invertible matrix
math/jama-matrices/eigenvalues-vectors|eigenvalue|eigenvector|characteristic polynomial|characteristic equation|diagonalizable|spectral
math/jama-vector-spaces/basis-dimension|linear independence|linearly independent|basis of a vector space|dimension of a vector space|spanning set|subspace
math/jama-vector-spaces/linear-transformations|linear transformation|matrix representation of|range space|null space|kernel of a linear|rank.nullity theorem for linear
math/jama-groups/cyclic-abelian-groups|cyclic group|abelian group|non.abelian group|order of a group|order of an element|generator of a group
math/jama-groups/permutation-groups|permutation group|symmetric group|cycle notation|transposition|alternating group|s_n\b
math/jama-groups/subgroups-lagrange|subgroup|normal subgroup|quotient group|lagrange.?s theorem|coset|index of a subgroup
math/jama-groups/homomorphisms|homomorphism|isomorphism|kernel of a homomorphism|automorphism|first isomorphism theorem
cs/engineering-mathematics/discrete-math|set theory|relation|equivalence relation|partial order|lattice|graph theory|combinatorics|propositional logic|predicate logic|first order logic|boolean function|counting principle|pigeonhole
cs/engineering-mathematics/linear-algebra|matrix|matrices|determinant|eigenvalue|eigenvector|rank of a matrix|linear system|vector space|linear independence
cs/engineering-mathematics/calculus|limit|continuity|differentiation|integration|maxima|minima|taylor series|partial derivative
cs/engineering-mathematics/probability-statistics|probability|random variable|expectation|variance|distribution|conditional probability|bayes theorem|mean\b|median|standard deviation
cs/digital-logic/boolean-algebra|boolean algebra|k.map|karnaugh|de morgan|minimization of|sop\b|pos\b|boolean expression|boolean function
cs/digital-logic/combinational-circuits|multiplexer|demultiplexer|decoder|encoder|adder circuit|combinational circuit|half adder|full adder|comparator circuit
cs/digital-logic/sequential-circuits|flip.flop|latch|counter|shift register|sequential circuit|state table|state diagram|mealy machine|moore machine
cs/digital-logic/number-representation|number system|binary representation|1.?s complement|2.?s complement|floating point|ieee 754|fixed point|signed magnitude|number representation|computer arithmetic
cs/computer-organization/machine-instructions|addressing mode|instruction format|machine instruction|opcode|instruction set|assembly instruction
cs/computer-organization/alu-datapath-control|alu\b|arithmetic logic unit|data.?path|control unit|micro.?instruction|microprogram|hardwired control
cs/computer-organization/pipelining|pipelin|instruction pipeline|pipeline hazard|branch prediction|forwarding|stall\b
cs/computer-organization/memory-hierarchy|cache memory|cache hit|cache miss|memory hierarchy|main memory|virtual memory|replacement policy|associative mapping|direct mapped cache|set associative
cs/computer-organization/io|interrupt|dma\b|direct memory access|i/o interface|polling|io interface
cs/programming-data-structures/programming-in-c|pointer|recursion|function call|c program|compile time error|runtime error|scanf|printf|struct\b|array declaration
cs/programming-data-structures/arrays-stacks-queues|stack\b|queue\b|push\b|pop\b|enqueue|dequeue|circular queue|array\b|infix|postfix|prefix expression
cs/programming-data-structures/linked-lists|linked list|singly linked|doubly linked|circular linked|node pointer|traversal of.*list
cs/programming-data-structures/trees|binary tree|binary search tree|avl tree|b.?tree|heap\b|tree traversal|inorder|preorder|postorder|red.black tree|tree height|threaded binary tree
cs/programming-data-structures/graphs-ds|adjacency matrix|adjacency list|graph representation|degree of a vertex|directed graph|undirected graph
cs/programming-data-structures/hashing|hash function|hash table|collision resolution|open addressing|chaining|load factor|hashing
cs/algorithms/asymptotic-complexity|time complexity|space complexity|big.o|asymptotic|worst case|best case|average case|recurrence relation|master theorem
cs/algorithms/searching-sorting|sorting algorithm|quicksort|mergesort|heapsort|bubble sort|insertion sort|selection sort|binary search|linear search|radix sort
cs/algorithms/divide-and-conquer|divide and conquer|strassen|closest pair|merge step
cs/algorithms/greedy|greedy algorithm|greedy approach|huffman coding|kruskal|prim.?s algorithm|activity selection|fractional knapsack
cs/algorithms/dynamic-programming|dynamic programming|memoization|optimal substructure|overlapping subproblem|knapsack problem|longest common subsequence|matrix chain multiplication
cs/algorithms/graph-algorithms|dijkstra|bellman.ford|floyd.warshall|breadth first search|depth first search|bfs\b|dfs\b|topological sort|minimum spanning tree|shortest path
cs/theory-of-computation/regular-languages-automata|regular expression|regular language|finite automaton|dfa\b|nfa\b|deterministic finite|non.deterministic finite|myhill.nerode
cs/theory-of-computation/context-free-languages|context.free grammar|context.free language|pushdown automaton|cfg\b|pda\b|chomsky normal form|parse tree
cs/theory-of-computation/turing-machines|turing machine|church.turing|recursively enumerable|halting problem instance
cs/theory-of-computation/undecidability|undecidable|decidability|halting problem|reduction.*undecidab|rice.?s theorem
cs/compiler-design/lexical-analysis|lexical analysis|lexeme|token\b|lexical analyzer|finite automaton for lexical
cs/compiler-design/parsing|parsing|parser|ll\(1\)|lr\(0\)|lr\(1\)|shift.reduce|ambiguous grammar|left recursion|first and follow
cs/compiler-design/syntax-directed-translation|syntax directed translation|type checking|attribute grammar|semantic analysis|symbol table
cs/compiler-design/runtime-environments|activation record|runtime environment|stack frame|scope resolution|static scoping|dynamic scoping
cs/compiler-design/code-optimization|code generation|code optimization|intermediate code|three address code|basic block|register allocation
cs/operating-systems/processes-threads|process\b|thread\b|process control block|context switch|process state|multithreading
cs/operating-systems/concurrency-synchronization|semaphore|mutex|critical section|synchronization|race condition|producer consumer|monitor\b|peterson.?s
cs/operating-systems/deadlock|deadlock|banker.?s algorithm|resource allocation graph|circular wait|mutual exclusion.*deadlock
cs/operating-systems/scheduling|cpu scheduling|round robin|fcfs|sjf\b|priority scheduling|scheduling algorithm|turnaround time|waiting time|context switching
cs/operating-systems/memory-management|paging|segmentation|virtual memory|page fault|page replacement|demand paging|memory management|belady.?s anomaly|thrashing
cs/operating-systems/file-systems|file system|inode|file allocation table|directory structure|disk scheduling|file organization
cs/databases/er-relational-model|er diagram|entity relationship|relational model|primary key|foreign key|relational schema|entity set
cs/databases/relational-algebra|relational algebra|relational calculus|tuple calculus|domain calculus|selection operation|projection operation|join operation
cs/databases/sql|select statement|sql query|group by|having clause|inner join|outer join|sql\b
cs/databases/normalization|normalization|normal form|1nf\b|2nf\b|3nf\b|bcnf\b|functional dependency|lossless decomposition
cs/databases/transactions-concurrency|transaction\b|acid propert|concurrency control|two.phase locking|serializability|deadlock in database|commit\b|rollback\b
cs/databases/indexing|indexing|b.?tree index|b\+.?tree|file organization|hashing.*index|sparse index|dense index
cs/computer-networks/layering|osi model|tcp/ip model|protocol stack|layering|network layer model
cs/computer-networks/addressing-routing|ip address|subnet|routing protocol|routing table|ip addressing|classful|classless|cidr\b|distance vector|link state
cs/computer-networks/transport-protocols|tcp\b|udp\b|transport layer|congestion control|flow control|three.way handshake|sliding window
cs/computer-networks/application-protocols|http\b|ftp\b|smtp\b|dns\b|application layer protocol|email protocol
cs/computer-networks/network-security|encryption|cryptography|digital signature|firewall|network security|public key|private key|ssl\b|tls\b
ec/engineering-mathematics/linear-algebra|matrix|matrices|determinant|eigenvalue|eigenvector|rank of a matrix|linear system|vector space
ec/engineering-mathematics/calculus|limit|continuity|differentiation|integration|maxima|minima|partial derivative|taylor series
ec/engineering-mathematics/differential-equations|differential equation|integrating factor|homogeneous equation|initial value problem|laplace transform.*differential
ec/engineering-mathematics/complex-analysis|complex number|cauchy.riemann|contour integral|residue theorem|analytic function|laurent series|pole and zero|conformal map
ec/engineering-mathematics/probability-statistics|probability|random variable|expectation|variance|distribution|conditional probability|bayes theorem|standard deviation
ec/networks/circuit-analysis|kirchhoff|node analysis|mesh analysis|thevenin|norton|superposition theorem|circuit element|resistor|inductor|capacitor|star delta
ec/networks/transient-response|transient response|time constant|rc circuit|rl circuit|rlc circuit|step response|initial condition.*circuit
ec/networks/two-port-networks|two.port network|z.parameter|y.parameter|h.parameter|abcd parameter|hybrid parameter|image impedance
ec/signals-systems/continuous-time|continuous.time signal|continuous time system|impulse response|convolution integral|lti system
ec/signals-systems/discrete-time|discrete.time signal|discrete time system|difference equation|z.transform|sampling of.*signal
ec/signals-systems/fourier-laplace-z|fourier transform|fourier series|laplace transform|z.transform|region of convergence
ec/signals-systems/sampling|sampling theorem|nyquist rate|aliasing|sampling frequency|quantization
ec/electronic-devices/semiconductor-physics|semiconductor|fermi level|carrier concentration|drift current|diffusion current|mobility of.*carrier|intrinsic semiconductor|extrinsic semiconductor
ec/electronic-devices/diodes|p.n junction diode|diode characteristic|zener diode|forward bias|reverse bias|rectifier diode|depletion region
ec/electronic-devices/bjt|bipolar junction transistor|\bbjt\b|common emitter|common base|common collector|early effect|transistor characteristic
ec/electronic-devices/mosfet|mosfet|threshold voltage|nmos|pmos|cmos|channel length modulation|saturation region.*mosfet
ec/analog-circuits/diode-circuits|clipper|clamper|diode circuit|rectifier circuit|voltage regulator using diode
ec/analog-circuits/amplifiers|amplifier|voltage gain|common source amplifier|single stage amplifier|multi.stage amplifier|biasing.*transistor
ec/analog-circuits/opamp|op.amp|operational amplifier|inverting amplifier|non.inverting amplifier|virtual ground|slew rate|differential amplifier
ec/analog-circuits/oscillators-feedback|oscillator|feedback amplifier|barkhausen criterion|colpitts|hartley|wien bridge|negative feedback|positive feedback
ec/digital-circuits/boolean-algebra-ec|boolean algebra|logic gate|k.map|karnaugh|de morgan|truth table|nand gate|nor gate
ec/digital-circuits/combinational-circuits-ec|multiplexer|demultiplexer|encoder|decoder|adder circuit|combinational circuit
ec/digital-circuits/sequential-circuits-ec|flip.flop|latch|counter|shift register|sequential circuit|state diagram
ec/digital-circuits/adc-dac|analog to digital|digital to analog|adc\b|dac\b|successive approximation|sample and hold
ec/control-systems/transfer-function|transfer function|block diagram|signal flow graph|mason.?s gain formula
ec/control-systems/time-response|time domain response|step response|impulse response.*control|settling time|rise time|peak overshoot
ec/control-systems/stability|routh.hurwitz|stability criterion|characteristic equation|bibo stability|marginally stable
ec/control-systems/root-locus-bode|root locus|bode plot|gain margin|phase margin|nyquist plot|nyquist criterion
ec/control-systems/state-space|state space|state variable|state transition matrix|controllability|observability
ec/communications/analog-modulation|amplitude modulation|frequency modulation|phase modulation|am\b|fm\b|modulation index|demodulation
ec/communications/digital-modulation|digital modulation|ask\b|psk\b|fsk\b|qam\b|constellation diagram|bit error rate
ec/communications/information-theory|information theory|entropy|channel capacity|shannon.?s theorem|source coding|huffman coding.*information
ec/communications/noise|noise figure|signal to noise ratio|thermal noise|white noise|noise power spectral density
ec/electromagnetics/electrostatics|electric field|electric potential|gauss.?s law|electric flux|coulomb.?s law
ec/electromagnetics/magnetostatics|magnetic field|biot.savart|ampere.?s law|magnetic flux density
ec/electromagnetics/maxwells-equations|maxwell.?s equation|electromagnetic wave|wave propagation|poynting vector|displacement current
ec/electromagnetics/transmission-lines|transmission line|characteristic impedance|standing wave ratio|vswr\b|smith chart|reflection coefficient
ec/electromagnetics/waveguides|waveguide|antenna|radiation pattern|gain of an antenna|cutoff frequency.*waveguide
"""
def _rx(pats):
    """Word-start boundary for every keyword; whole-word for short ones (<=4 chars) so 'cre', 'ras', 'line' don't hit inside words."""
    return re.compile("|".join((r"\b" + p + r"\b") if re.fullmatch(r"[a-z0-9+. ]{1,4}", p) else r"\b" + p for p in pats), re.I)


RULES = []
for line in R.strip().splitlines():
    tag_, *pats = line.split("|")
    RULES.append((tag_, _rx(pats)))
FIRST = {}
for t_, _ in RULES:  # first listed subtopic of a chapter = its fallback
    FIRST.setdefault(t_.rsplit("/", 1)[0], t_)


def _regex_tag(stem, options, allowed, prior=None):
    best, score = None, 0
    for t, rx in RULES:
        ch = t.rsplit("/", 1)[0]
        if ch not in allowed:
            continue
        n = 2 * len(rx.findall(stem)) + len(rx.findall(options))
        n = n + 2 if n and ch == prior else n
        if n > score:
            best, score = t, n
    return best if score >= 2 else None


def tag(stem, options, allowed, prior=None):
    """Best keyword-rule tag within the exam's syllabus (needs a stem hit or two option hits), else the source test's chapter."""
    return _regex_tag(stem, options, allowed, prior) or (FIRST[prior] if prior in allowed else None)
