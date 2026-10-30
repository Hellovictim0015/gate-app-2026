// XL · Zoology topics and the XL-specific Food Technology additions: lessons and practice MCQs (original content). Keyed
// by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_ZOOLOGY: Record<string, Record<string, TopicContent>> = {
  "Animal Diversity": {
    "Classification of non-chordates": {
      lesson: [
        { id: "tab", type: "table", caption: "Major non-chordate phyla", headers: ["Phylum", "Key features and examples"], rows: [["Porifera", "Cellular level, choanocytes, canal system, spicules (sponges)"], ["Cnidaria", "Diploblastic, radial symmetry, cnidocytes, polyp and medusa (Hydra, Obelia, corals)"], ["Platyhelminthes", "Triploblastic acoelomate, flame cells (Fasciola, Taenia, planaria)"], ["Nematoda", "Pseudocoelomate, complete gut, cuticle (Ascaris, Wuchereria)"], ["Annelida", "Metameric coelomates, setae, closed circulation (earthworm, leech, Nereis)"], ["Arthropoda", "Jointed appendages, chitinous exoskeleton, haemocoel, largest phylum (insects, crustaceans, arachnids)"], ["Mollusca", "Mantle, muscular foot, radula, shell (Pila, octopus)"], ["Echinodermata", "Deuterostome, pentaradial adults, water vascular system, tube feet (starfish)"], ["Hemichordata", "Stomochord, gill slits (Balanoglossus)"]] },
        { id: "nt", type: "callout", variant: "note", body: "Bases of classification: levels of organisation, symmetry, germ layers, coelom (acoelomate, pseudocoelomate, coelomate), segmentation, protostome vs deuterostome development. Molecular phylogeny groups protostomes into Ecdysozoa (moulting: arthropods, nematodes) and Lophotrochozoa (annelids, molluscs, flatworms)." },
      ],
      mcqs: [
        ["EASY", "Cnidocytes (stinging cells) are characteristic of", ["Cnidaria", "Porifera", "Annelida", "Mollusca"], "A", "Phylum.", "Phyla"],
        ["EASY", "The largest animal phylum is", ["Arthropoda", "Mollusca", "Chordata", "Annelida"], "A", "Insects.", "Phyla"],
        ["MEDIUM", "Flame cells for excretion occur in", ["Platyhelminthes", "Nematoda", "Annelida", "Arthropoda"], "A", "Protonephridia.", "Phyla"],
        ["MEDIUM", "The water vascular system is found in", ["Echinodermata", "Mollusca", "Cnidaria", "Porifera"], "A", "Tube feet.", "Phyla"],
        ["HARD", "Molecular phylogeny places arthropods and nematodes together in", ["Ecdysozoa", "Lophotrochozoa", "Deuterostomia", "Radiata"], "A", "Moulting.", "Phylogeny"],
        ["HARD", "Ascaris is", ["pseudocoelomate", "acoelomate", "eucoelomate", "diploblastic"], "A", "Nematode.", "Phyla"],
      ],
    },
    "Classification of chordates": {
      lesson: [
        { id: "txt", type: "text", heading: "Chordate features", body: "Chordates share, at some stage, a notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail and endostyle/thyroid. Subphyla: Urochordata (tunicates; notochord only in larval tail; retrogressive metamorphosis — Herdmania), Cephalochordata (Branchiostoma/amphioxus; notochord throughout life), Vertebrata (vertebral column replaces notochord; cranium)." },
        { id: "tab", type: "table", caption: "Vertebrate classes", headers: ["Group", "Features"], rows: [["Agnatha (Cyclostomata)", "Jawless: lampreys, hagfish"], ["Chondrichthyes", "Cartilaginous skeleton, placoid scales, no swim bladder (sharks, rays)"], ["Osteichthyes", "Bony fishes, operculum, swim bladder"], ["Amphibia", "Moist skin, metamorphosis, three-chambered heart"], ["Reptilia", "Scales, amniotic egg, mostly three-chambered heart (crocodiles four)"], ["Aves", "Feathers, endothermy, air sacs, four-chambered heart"], ["Mammalia", "Hair, mammary glands, diaphragm, three middle ear ossicles; monotremes, marsupials, eutherians"]] },
      ],
      mcqs: [
        ["EASY", "A notochord persisting throughout life is found in", ["Branchiostoma (amphioxus)", "humans", "frogs", "birds"], "A", "Cephalochordata.", "Chordates"],
        ["EASY", "Mammals are characterised by", ["hair and mammary glands", "feathers", "scales only", "gills in adults"], "A", "Diagnostic.", "Classes"],
        ["MEDIUM", "Placoid scales are found in", ["cartilaginous fishes", "bony fishes", "amphibians", "reptiles"], "A", "Sharks.", "Classes"],
        ["MEDIUM", "Tunicates show retrogressive metamorphosis because the adult", ["loses the notochord and nerve cord", "gains a backbone", "becomes a fish", "develops limbs"], "A", "Herdmania.", "Chordates"],
        ["HARD", "The reptile with a four-chambered heart is the", ["crocodile", "lizard", "snake", "turtle"], "A", "Exception.", "Classes"],
        ["HARD", "Egg-laying mammals are", ["monotremes", "marsupials", "eutherians", "cetaceans"], "A", "Platypus.", "Classes"],
      ],
    },
  },

  Genetics: {
    "Molecular basis of heredity": {
      lesson: [
        { id: "txt", type: "text", heading: "DNA as genetic material", body: "Griffith (1928) transformation; Avery, MacLeod and McCarty (1944) identified DNA as the transforming principle; Hershey and Chase (1952) used ³²P-DNA and ³⁵S-protein labelled T2 phage to show DNA enters bacteria. Chargaff's rules (A = T, G = C); Franklin's X-ray diffraction; Watson and Crick's double helix (1953): antiparallel strands, complementary base pairing, 10.5 bp per turn (B-DNA), major and minor grooves. Meselson and Stahl (1958) proved semi-conservative replication using ¹⁵N/¹⁴N and CsCl gradients. Some viruses use RNA (TMV: Fraenkel-Conrat). The central dogma (DNA → RNA → protein), genetic code (triplet, degenerate, nearly universal; Nirenberg, Khorana), one gene–one enzyme (Beadle and Tatum, Neurospora)." },
      ],
      mcqs: [
        ["EASY", "The double helix model was proposed by", ["Watson and Crick", "Hershey and Chase", "Meselson and Stahl", "Beadle and Tatum"], "A", "1953.", "Structure"],
        ["EASY", "According to Chargaff's rules", ["A = T and G = C", "A = G and T = C", "A = C", "all bases equal"], "A", "Base pairing.", "Structure"],
        ["MEDIUM", "Hershey and Chase showed that the genetic material of T2 phage is DNA by using", ["³²P and ³⁵S labels", "¹⁵N and ¹⁴N", "X-ray diffraction", "transformation"], "A", "1952.", "Experiments"],
        ["MEDIUM", "Semi-conservative replication was demonstrated by", ["Meselson and Stahl", "Avery", "Griffith", "Nirenberg"], "A", "1958.", "Experiments"],
        ["HARD", "The one gene–one enzyme hypothesis came from work on", ["Neurospora", "Drosophila", "E. coli", "pea"], "A", "Beadle and Tatum.", "Experiments"],
        ["HARD", "In B-DNA, the number of base pairs per helical turn is about", ["10.5", "3.6", "20", "4"], "A", "Structure.", "Structure"],
      ],
    },
    "Model organisms in genetics": {
      lesson: [
        { id: "tab", type: "table", caption: "Models and contributions", headers: ["Organism", "Contributions"], rows: [["Pisum sativum", "Mendel's laws"], ["Drosophila melanogaster", "Chromosome theory (Morgan), sex linkage, mapping (Sturtevant), polytene chromosomes, development (Hox genes); short generation, few chromosomes (2n = 8)"], ["Neurospora crassa", "One gene–one enzyme; tetrad analysis"], ["E. coli and phages", "Molecular genetics, operons, recombination"], ["Saccharomyces cerevisiae", "Eukaryotic cell cycle, gene function, two-hybrid"], ["Caenorhabditis elegans", "Cell lineage (959 somatic cells in hermaphrodite), apoptosis, RNAi"], ["Mus musculus", "Mammalian genetics, knockouts"], ["Danio rerio (zebrafish)", "Transparent embryos, vertebrate development"], ["Arabidopsis", "Plant genetics"]] },
      ],
      mcqs: [
        ["EASY", "Morgan's work on sex-linked inheritance used", ["Drosophila", "pea", "maize", "mice"], "A", "White eye.", "Models"],
        ["EASY", "The first genetic map was constructed by", ["Alfred Sturtevant", "Mendel", "Watson", "Bateson"], "A", "1913.", "Models"],
        ["MEDIUM", "The diploid chromosome number of Drosophila is", ["8", "46", "14", "4"], "A", "Few chromosomes.", "Models"],
        ["MEDIUM", "RNA interference was discovered in", ["C. elegans", "yeast", "E. coli", "zebrafish"], "A", "Fire and Mello.", "Models"],
        ["HARD", "The adult hermaphrodite C. elegans has how many somatic nuclei?", ["959", "302", "1031", "100"], "A", "Invariant lineage.", "Models"],
        ["HARD", "Zebrafish are valuable for developmental genetics because their embryos are", ["transparent and develop externally", "large and opaque", "viviparous", "haploid always"], "A", "Imaging.", "Models"],
      ],
    },
  },

  "Biochemistry and Molecular Biology": {
    "Hormone action, vitamins and minerals in animals": {
      lesson: [
        { id: "horm", type: "text", heading: "Hormone action", body: "Peptide and amine hormones bind membrane receptors and act via second messengers (cAMP: glucagon, adrenaline via β-receptors; IP₃/DAG and Ca²⁺: α₁; receptor tyrosine kinases: insulin). Steroid and thyroid hormones cross membranes and bind nuclear receptors (hormone response elements), changing gene transcription — slower, longer-lasting effects. Amplification, feedback regulation and target specificity are key features." },
        { id: "vm", type: "table", caption: "Vitamins and minerals", headers: ["Nutrient", "Role / deficiency"], rows: [["Vitamin A", "Rhodopsin in vision; night blindness, xerophthalmia"], ["Vitamin D", "Ca²⁺ absorption; rickets, osteomalacia"], ["Vitamin B₁₂ and folate", "DNA synthesis; megaloblastic anaemia"], ["Calcium", "Bones, muscle contraction, signalling"], ["Iron", "Haemoglobin, cytochromes; anaemia"], ["Iodine", "Thyroid hormones; goitre, cretinism"], ["Zinc", "Enzyme cofactor; growth, immunity"], ["Sodium and potassium", "Membrane potentials, osmotic balance"]] },
      ],
      mcqs: [
        ["EASY", "Iodine deficiency causes", ["goitre", "scurvy", "rickets", "anaemia only"], "A", "Thyroid.", "Minerals"],
        ["EASY", "Night blindness results from deficiency of", ["vitamin A", "vitamin C", "vitamin K", "vitamin E"], "A", "Rhodopsin.", "Vitamins"],
        ["MEDIUM", "Steroid hormones act mainly by", ["binding intracellular receptors that regulate transcription", "activating adenylyl cyclase only", "opening ion channels", "binding DNA directly without receptors"], "A", "Nuclear receptors.", "Hormones"],
        ["MEDIUM", "Glucagon raises cAMP in liver cells through", ["G protein-coupled receptors", "nuclear receptors", "tyrosine kinase receptors", "ion channels"], "A", "Gs.", "Hormones"],
        ["HARD", "Rickets in children results from deficiency of", ["vitamin D", "vitamin B₁", "iron", "iodine"], "A", "Bone mineralisation.", "Vitamins"],
        ["HARD", "Signal amplification in hormone action occurs because", ["each receptor activates many second-messenger molecules", "hormones are abundant", "receptors are degraded", "hormones are enzymes"], "A", "Cascade.", "Hormones"],
      ],
    },
  },

  "Cell Biology": {
    Cytoskeleton: {
      lesson: [
        { id: "tab", type: "table", caption: "Filament systems", headers: ["Filament", "Features and functions"], rows: [["Microfilaments (actin, ~7 nm)", "Polar, dynamic; cell shape, microvilli, cell crawling (lamellipodia), cytokinesis (contractile ring), muscle contraction with myosin; drugs: cytochalasin, phalloidin"], ["Microtubules (tubulin, ~25 nm)", "α/β-tubulin dimers, 13 protofilaments; dynamic instability (GTP cap); organised by centrosome (γ-tubulin); spindle, intracellular transport (kinesin → plus end, dynein → minus end), cilia/flagella (9 + 2 axoneme); drugs: colchicine, taxol, vinblastine"], ["Intermediate filaments (~10 nm)", "Non-polar, stable, mechanical strength: keratins, vimentin, neurofilaments, nuclear lamins"]] },
      ],
      mcqs: [
        ["EASY", "Microtubules are made of", ["tubulin", "actin", "keratin", "myosin"], "A", "Protein.", "Filaments"],
        ["EASY", "Nuclear lamins are", ["intermediate filaments", "microtubules", "microfilaments", "motor proteins"], "A", "Nuclear lamina.", "Filaments"],
        ["MEDIUM", "Kinesin generally moves cargo towards the microtubule", ["plus end", "minus end", "centrosome", "nucleus always"], "A", "Anterograde.", "Motors"],
        ["MEDIUM", "The axoneme of cilia has the arrangement", ["9 + 2", "9 + 0", "13 + 2", "3 + 9"], "A", "Motile cilia.", "Microtubules"],
        ["HARD", "Dynamic instability of microtubules depends on", ["GTP hydrolysis by β-tubulin", "ATP hydrolysis by actin", "keratin phosphorylation", "myosin"], "A", "GTP cap.", "Microtubules"],
        ["HARD", "Cytochalasin disrupts", ["actin filaments", "microtubules", "intermediate filaments", "DNA"], "A", "Drug.", "Microfilaments"],
      ],
    },
    "Mitosis and meiosis": {
      lesson: [
        { id: "mit", type: "text", heading: "Mitosis", body: "Prophase (chromosome condensation, spindle formation), prometaphase (nuclear envelope breakdown, kinetochore attachment), metaphase (alignment at the plate; spindle assembly checkpoint), anaphase (separase cleaves cohesin after APC/C degrades securin; sister chromatids separate), telophase (nuclear envelopes reform), cytokinesis. Produces two genetically identical diploid cells." },
        { id: "mei", type: "text", heading: "Meiosis", body: "Reduction division producing four haploid cells. Meiosis I: prophase I with leptotene, zygotene (synapsis; synaptonemal complex), pachytene (crossing over), diplotene (chiasmata visible; oocytes arrest here), diakinesis; metaphase I (bivalents align), anaphase I (homologues separate; cohesion at centromeres protected by shugoshin). Meiosis II resembles mitosis (sister chromatids separate). Sources of variation: independent assortment (2ⁿ combinations) and crossing over. Errors (non-disjunction) cause aneuploidy." },
      ],
      mcqs: [
        ["EASY", "Mitosis produces", ["two genetically identical cells", "four haploid cells", "gametes only", "polyploid cells"], "A", "Equational.", "Mitosis"],
        ["EASY", "Crossing over occurs during", ["pachytene of prophase I", "metaphase II", "anaphase of mitosis", "interphase"], "A", "Recombination.", "Meiosis"],
        ["MEDIUM", "Synapsis of homologous chromosomes begins in", ["zygotene", "leptotene", "diplotene", "diakinesis"], "A", "Synaptonemal complex.", "Meiosis"],
        ["MEDIUM", "Homologous chromosomes separate during", ["anaphase I", "anaphase II", "metaphase I", "telophase II"], "A", "Reduction.", "Meiosis"],
        ["HARD", "Sister chromatid separation at anaphase is triggered by", ["separase cleaving cohesin after securin degradation", "cyclin synthesis", "nuclear envelope breakdown", "DNA replication"], "A", "APC/C.", "Mitosis"],
        ["HARD", "An organism with 2n = 6 can produce how many chromosome combinations by independent assortment?", ["8", "6", "3", "64"], "A", "2³.", "Meiosis"],
      ],
    },
    "Chromosome and chromatin structure": {
      lesson: [
        { id: "txt", type: "text", heading: "Packaging DNA", body: "DNA wraps ~147 bp around histone octamers (H2A, H2B, H3, H4 × 2) forming nucleosomes ('beads on a string', 11 nm); H1 linker histone compacts into the 30 nm fibre; further looping on scaffolds and condensation (cohesin, condensin) produces metaphase chromosomes (~10,000-fold compaction). Euchromatin is less condensed and active; heterochromatin condensed and silent — constitutive (centromeres, telomeres; H3K9me3, HP1) and facultative (X inactivation, Barr body; H3K27me3). Histone modifications (acetylation activates; methylation context-dependent), chromatin remodelling (SWI/SNF), DNA methylation (CpG). Chromosome features: centromere (kinetochore), telomeres (TTAGGG repeats; telomerase), arms; types: metacentric, submetacentric, acrocentric, telocentric. Special chromosomes: polytene (Drosophila salivary glands; puffs), lampbrush (amphibian oocytes)." },
      ],
      mcqs: [
        ["EASY", "The basic unit of chromatin is the", ["nucleosome", "chromatid", "centromere", "telomere"], "A", "Histones.", "Chromatin"],
        ["EASY", "Transcriptionally active, less condensed chromatin is", ["euchromatin", "heterochromatin", "centromeric chromatin", "Barr body"], "A", "Active.", "Chromatin"],
        ["MEDIUM", "A nucleosome core contains about how much DNA?", ["147 bp", "50 bp", "1000 bp", "10 bp"], "A", "1.65 turns.", "Chromatin"],
        ["MEDIUM", "Polytene chromosomes are found in", ["Drosophila salivary glands", "amphibian oocytes", "human lymphocytes", "yeast"], "A", "Endoreplication.", "Special chromosomes"],
        ["HARD", "Histone acetylation generally", ["activates transcription by loosening chromatin", "silences genes", "condenses chromatin", "removes histones"], "A", "Charge neutralisation.", "Modifications"],
        ["HARD", "Human telomeres consist of repeats of", ["TTAGGG", "CCGG", "TATA", "AATT"], "A", "Telomerase.", "Chromosomes"],
      ],
    },
  },

  "Animal Anatomy and Physiology": {
    "Comparative anatomy of vertebrates": {
      lesson: [
        { id: "txt", type: "text", heading: "Comparative patterns", body: "Homologous structures share developmental origin but may differ in function (forelimbs of humans, bats, whales — pentadactyl limb); analogous structures share function but not origin (wings of insects and birds). Vestigial organs (human appendix, coccyx) support evolution. Heart evolution: fishes two-chambered (single circulation), amphibians and most reptiles three-chambered, crocodiles, birds and mammals four-chambered (complete double circulation). Aortic arches reduce from six. Kidneys: pronephros → mesonephros → metanephros (amniotes). Brain enlargement of cerebrum; integument derivatives (scales, feathers, hair). Jaw evolution from gill arches; middle ear ossicles from jaw bones in mammals." },
      ],
      mcqs: [
        ["EASY", "Forelimbs of humans and whales are", ["homologous", "analogous", "vestigial", "convergent"], "A", "Common origin.", "Homology"],
        ["EASY", "Fishes have a heart with", ["two chambers", "three chambers", "four chambers", "one chamber"], "A", "Single circulation.", "Heart"],
        ["MEDIUM", "Wings of birds and insects are", ["analogous", "homologous", "vestigial", "serially homologous"], "A", "Function only.", "Homology"],
        ["MEDIUM", "The adult kidney of reptiles, birds and mammals is the", ["metanephros", "pronephros", "mesonephros", "opisthonephros only"], "A", "Amniotes.", "Kidneys"],
        ["HARD", "The mammalian malleus and incus evolved from", ["jaw joint bones of ancestors", "gill rakers", "vertebrae", "skull plates"], "A", "Reichert.", "Evolution"],
        ["HARD", "Complete double circulation is found in", ["birds and mammals", "amphibians", "fishes", "lizards"], "A", "Four chambers.", "Heart"],
      ],
    },
    "Respiratory system": {
      lesson: [
        { id: "txt", type: "text", heading: "Gas exchange", body: "Respiratory surfaces: skin, gills (counter-current exchange in fish), tracheae (insects), lungs (alveoli in mammals; air sacs and unidirectional flow through parabronchi in birds). Mammalian ventilation is negative-pressure breathing driven by the diaphragm and intercostals. Volumes: tidal volume ~500 mL, vital capacity ~4.5 L, residual volume ~1.2 L. Gas exchange by diffusion (Fick's law); O₂ carried by haemoglobin (~97%) with a sigmoidal dissociation curve shifted right by CO₂, H⁺, temperature and 2,3-BPG (Bohr effect); CO₂ carried mainly as bicarbonate (~70%) via carbonic anhydrase and chloride shift, also carbamino and dissolved. Control: medullary rhythmicity centre and pons; central chemoreceptors sense CO₂/H⁺; peripheral (carotid, aortic bodies) sense low O₂." },
        { id: "ex", type: "example", title: "Minute ventilation", question: "Tidal volume 500 mL, 12 breaths per minute.", steps: ["500 × 12"], answer: "6 L min⁻¹" },
      ],
      mcqs: [
        ["EASY", "Gas exchange in mammalian lungs occurs in the", ["alveoli", "bronchi", "trachea", "larynx"], "A", "Diffusion.", "Lungs"],
        ["EASY", "Most CO₂ in blood is transported as", ["bicarbonate", "dissolved CO₂", "carbaminohaemoglobin", "carbon monoxide"], "A", "~70%.", "Transport"],
        ["MEDIUM", "A tidal volume of 500 mL at 12 breaths/min gives minute ventilation of", ["6 L min⁻¹", "0.6 L min⁻¹", "60 L min⁻¹", "12 L min⁻¹"], "A", "Calculation.", "Ventilation"],
        ["MEDIUM", "The Bohr effect shifts the O₂ dissociation curve to the right with", ["increased CO₂ and H⁺", "decreased temperature", "decreased 2,3-BPG", "high pH"], "A", "Unloading.", "Transport"],
        ["HARD", "Fish gills achieve efficient O₂ extraction by", ["counter-current exchange", "tidal ventilation", "air sacs", "tracheae"], "A", "Opposite flows.", "Comparative"],
        ["HARD", "Breathing rate responds most strongly in humans to changes in", ["arterial CO₂ (via H⁺)", "arterial O₂ only", "blood glucose", "temperature"], "A", "Central chemoreceptors.", "Control"],
      ],
    },
    "Muscular system": {
      lesson: [
        { id: "txt", type: "text", heading: "Muscle types and contraction", body: "Skeletal (striated, voluntary, multinucleate), cardiac (striated, involuntary, intercalated discs, autorhythmic) and smooth (non-striated, involuntary) muscle. The sarcomere (Z-line to Z-line) has thick myosin (A band) and thin actin filaments (I band); H zone and M line. Sliding filament theory (Huxley and Hanson; A. F. Huxley and Niedergerke): during contraction I band and H zone shorten, A band constant. Excitation–contraction coupling: acetylcholine at the neuromuscular junction → action potential along T-tubules → DHP receptors trigger ryanodine receptors → Ca²⁺ released from sarcoplasmic reticulum → binds troponin C → tropomyosin moves → cross-bridge cycling (ATP hydrolysis by myosin; ATP binding releases myosin — rigor mortis without ATP). Energy from creatine phosphate, glycolysis and oxidative metabolism; fibre types (slow oxidative, fast glycolytic). Smooth muscle uses calmodulin and myosin light-chain kinase." },
      ],
      mcqs: [
        ["EASY", "The functional unit of skeletal muscle is the", ["sarcomere", "neuron", "nephron", "alveolus"], "A", "Z to Z.", "Structure"],
        ["EASY", "Intercalated discs are found in", ["cardiac muscle", "skeletal muscle", "smooth muscle", "tendons"], "A", "Coupling.", "Types"],
        ["MEDIUM", "During contraction, which band remains constant in length?", ["A band", "I band", "H zone", "sarcomere"], "A", "Sliding filament.", "Contraction"],
        ["MEDIUM", "Calcium initiates skeletal muscle contraction by binding to", ["troponin C", "myosin", "actin directly", "tropomyosin"], "A", "Regulation.", "Contraction"],
        ["HARD", "Rigor mortis occurs because", ["without ATP myosin cannot detach from actin", "calcium is removed", "actin depolymerises", "nerves stop firing"], "A", "Cross-bridges.", "Contraction"],
        ["HARD", "Smooth muscle contraction is regulated by", ["calmodulin and myosin light-chain kinase", "troponin", "T-tubules", "acetylcholinesterase"], "A", "Different mechanism.", "Types"],
      ],
    },
    "Circulatory system": {
      lesson: [
        { id: "txt", type: "text", heading: "Heart and circulation", body: "Open circulation (arthropods, most molluscs; haemolymph) vs closed (annelids, cephalopods, vertebrates). Human heart: four chambers, valves (tricuspid, bicuspid/mitral, semilunar), double circulation. Conduction: SA node (pacemaker) → AV node (delay) → bundle of His → Purkinje fibres; ECG waves P (atrial depolarisation), QRS (ventricular depolarisation), T (ventricular repolarisation). Cardiac cycle (~0.8 s at 75 bpm); heart sounds lub (AV valves close) and dub (semilunar close). Cardiac output = heart rate × stroke volume. Blood pressure ~120/80 mm Hg; regulated by baroreceptors and hormones (RAAS, ADH, ANP). Blood: plasma, RBCs, WBCs, platelets; clotting cascade (prothrombin → thrombin, fibrinogen → fibrin); ABO and Rh groups; lymphatic system." },
        { id: "ex", type: "example", title: "Cardiac output", question: "HR 72 min⁻¹, stroke volume 70 mL.", steps: ["72 × 70 = 5040 mL"], answer: "≈ 5 L min⁻¹" },
      ],
      mcqs: [
        ["EASY", "The pacemaker of the heart is the", ["SA node", "AV node", "bundle of His", "Purkinje fibres"], "A", "Sinoatrial.", "Conduction"],
        ["EASY", "Insects have an", ["open circulatory system", "closed circulatory system", "no circulation", "double circulation"], "A", "Haemolymph.", "Comparative"],
        ["MEDIUM", "With heart rate 72/min and stroke volume 70 mL, cardiac output is about", ["5 L/min", "0.5 L/min", "50 L/min", "7.2 L/min"], "A", "HR × SV.", "Cardiac output"],
        ["MEDIUM", "The QRS complex of an ECG represents", ["ventricular depolarisation", "atrial depolarisation", "ventricular repolarisation", "atrial repolarisation"], "A", "ECG.", "Conduction"],
        ["HARD", "The first heart sound 'lub' is caused by closure of the", ["atrioventricular valves", "semilunar valves", "foramen ovale", "ductus arteriosus"], "A", "Systole.", "Cardiac cycle"],
        ["HARD", "Fibrinogen is converted to fibrin by", ["thrombin", "plasmin", "prothrombin", "heparin"], "A", "Clotting.", "Blood"],
      ],
    },
    "Digestive system": {
      lesson: [
        { id: "txt", type: "text", heading: "Digestion and absorption", body: "Alimentary canal: mouth (salivary amylase), oesophagus (peristalsis), stomach (HCl from parietal cells, pepsinogen from chief cells → pepsin; gastrin), small intestine (duodenum receives bile from the liver — emulsifies fats — and pancreatic juice: trypsinogen activated by enteropeptidase, chymotrypsin, pancreatic amylase, lipase, nucleases, bicarbonate; brush-border enzymes: maltase, sucrase, lactase, peptidases), large intestine (water absorption, microbiota). Absorption: villi and microvilli increase surface; glucose and galactose by Na⁺-glucose cotransport (SGLT1), fructose by GLUT5; amino acids by Na⁺ symport; fats as micelles → re-esterified into chylomicrons → lacteals. Hormones: gastrin, secretin (bicarbonate), cholecystokinin (bile, enzymes), GIP. Ruminants have four-chambered stomachs (rumen, reticulum, omasum, abomasum) with microbial cellulose fermentation." },
      ],
      mcqs: [
        ["EASY", "HCl in the stomach is secreted by", ["parietal cells", "chief cells", "goblet cells", "Kupffer cells"], "A", "Oxyntic.", "Stomach"],
        ["EASY", "Bile is produced by the", ["liver", "gall bladder", "pancreas", "stomach"], "A", "Stored in gall bladder.", "Accessory organs"],
        ["MEDIUM", "Trypsinogen is activated in the duodenum by", ["enteropeptidase", "pepsin", "HCl", "bile"], "A", "Enterokinase.", "Enzymes"],
        ["MEDIUM", "Absorbed fats enter the lymphatic system as", ["chylomicrons", "micelles", "free fatty acids only", "glycerol"], "A", "Lacteals.", "Absorption"],
        ["HARD", "Glucose is absorbed from the intestinal lumen by", ["Na⁺-glucose symport (SGLT1)", "GLUT5", "simple diffusion only", "endocytosis"], "A", "Secondary active.", "Absorption"],
        ["HARD", "The hormone stimulating pancreatic bicarbonate secretion is", ["secretin", "gastrin", "cholecystokinin", "insulin"], "A", "First hormone.", "Hormones"],
      ],
    },
    "Nervous system": {
      lesson: [
        { id: "txt", type: "text", heading: "Neural organisation and signalling", body: "Evolution: nerve net (Hydra), ladder-like (flatworms), ganglionated ventral nerve cord (annelids, arthropods), dorsal hollow tube (chordates). Vertebrate CNS (brain, spinal cord) and PNS (somatic, autonomic: sympathetic and parasympathetic). Neurons: dendrites, cell body, axon (myelinated by Schwann cells/oligodendrocytes; nodes of Ranvier). Resting potential ~−70 mV (Na⁺/K⁺-ATPase, K⁺ leak); action potential: Na⁺ influx (depolarisation), K⁺ efflux (repolarisation), refractory period, all-or-none, saltatory conduction (Hodgkin and Huxley, squid giant axon). Synapses: chemical (neurotransmitters, EPSP/IPSP, summation) and electrical (gap junctions). Reflex arc: receptor → sensory neuron → interneuron → motor neuron → effector (knee-jerk is monosynaptic). Brain regions: cerebrum, cerebellum, hypothalamus, medulla." },
      ],
      mcqs: [
        ["EASY", "A nerve net is found in", ["Hydra", "earthworm", "insects", "humans"], "A", "Cnidaria.", "Evolution"],
        ["EASY", "Myelin in the peripheral nervous system is formed by", ["Schwann cells", "oligodendrocytes", "astrocytes", "microglia"], "A", "PNS.", "Neurons"],
        ["MEDIUM", "Depolarisation during an action potential is due to", ["Na⁺ influx", "K⁺ efflux", "Cl⁻ influx", "Ca²⁺ efflux"], "A", "Voltage-gated Na⁺.", "Action potential"],
        ["MEDIUM", "The knee-jerk reflex is", ["monosynaptic", "polysynaptic", "voluntary", "autonomic"], "A", "Stretch reflex.", "Reflex"],
        ["HARD", "The ionic basis of the action potential was worked out by", ["Hodgkin and Huxley", "Sherrington", "Loewi", "Katz and Miledi"], "A", "Squid axon.", "Action potential"],
        ["HARD", "Saltatory conduction occurs because action potentials", ["jump between nodes of Ranvier", "travel backwards", "spread through the myelin", "use gap junctions"], "A", "Myelinated.", "Neurons"],
      ],
    },
    "Excretory system": {
      lesson: [
        { id: "txt", type: "text", heading: "Excretion and osmoregulation", body: "Nitrogenous wastes: ammonia (ammonotelic: aquatic animals, bony fish), urea (ureotelic: mammals, amphibians; urea cycle in liver), uric acid (uricotelic: birds, reptiles, insects; water-saving). Excretory organs: contractile vacuoles, flame cells, nephridia, Malpighian tubules (insects), green glands, kidneys. The nephron: glomerular filtration in Bowman's capsule (GFR ~125 mL/min; ~180 L/day), reabsorption in proximal tubule (~65%; glucose, amino acids), loop of Henle (counter-current multiplier creates medullary osmotic gradient; descending limb permeable to water, ascending impermeable and pumps NaCl), distal tubule and collecting duct (aldosterone increases Na⁺ reabsorption; ADH inserts aquaporin-2 to concentrate urine). Juxtaglomerular apparatus releases renin (RAAS). Osmoregulators vs osmoconformers; marine fish drink seawater and excrete salt via gills." },
      ],
      mcqs: [
        ["EASY", "Birds excrete nitrogen mainly as", ["uric acid", "ammonia", "urea", "creatinine"], "A", "Uricotelic.", "Wastes"],
        ["EASY", "Excretory organs of insects are", ["Malpighian tubules", "nephridia", "flame cells", "kidneys"], "A", "Insects.", "Comparative"],
        ["MEDIUM", "The normal human GFR is about", ["125 mL/min", "12.5 mL/min", "1.25 L/min", "500 mL/min"], "A", "~180 L/day.", "Nephron"],
        ["MEDIUM", "ADH increases water reabsorption by", ["inserting aquaporins in collecting ducts", "increasing filtration", "secreting K⁺", "blocking Na⁺ channels"], "A", "Concentrated urine.", "Hormones"],
        ["HARD", "The loop of Henle creates a medullary osmotic gradient through", ["counter-current multiplication", "glomerular filtration", "secretion of urea only", "aquaporin-2"], "A", "Mechanism.", "Nephron"],
        ["HARD", "Renin is secreted by the", ["juxtaglomerular cells", "adrenal cortex", "posterior pituitary", "proximal tubule"], "A", "RAAS.", "Hormones"],
      ],
    },
    "Endocrine system": {
      lesson: [
        { id: "tab", type: "table", caption: "Glands and hormones", headers: ["Gland", "Hormones and actions"], rows: [["Hypothalamus", "Releasing and inhibiting hormones (TRH, CRH, GnRH, GHRH, somatostatin, dopamine)"], ["Anterior pituitary", "GH, TSH, ACTH, FSH, LH, prolactin"], ["Posterior pituitary", "Oxytocin, ADH (made in hypothalamus)"], ["Thyroid", "T₃/T₄ (metabolism, development; amphibian metamorphosis), calcitonin"], ["Parathyroid", "PTH raises blood Ca²⁺"], ["Adrenal", "Cortex: cortisol, aldosterone, androgens; medulla: adrenaline, noradrenaline"], ["Pancreas (islets)", "Insulin (β), glucagon (α), somatostatin (δ)"], ["Gonads", "Testosterone, oestrogen, progesterone"], ["Pineal, thymus", "Melatonin; thymosin"], ["Insect hormones", "Ecdysone (moulting), juvenile hormone"]] },
      ],
      mcqs: [
        ["EASY", "Insulin is secreted by", ["β-cells of the pancreatic islets", "α-cells", "the liver", "the adrenal cortex"], "A", "Islets.", "Pancreas"],
        ["EASY", "Moulting in insects is triggered by", ["ecdysone", "juvenile hormone only", "thyroxine", "insulin"], "A", "Ecdysteroid.", "Insects"],
        ["MEDIUM", "Oxytocin and ADH are released from the", ["posterior pituitary", "anterior pituitary", "thyroid", "adrenal medulla"], "A", "Neurohypophysis.", "Pituitary"],
        ["MEDIUM", "Parathyroid hormone", ["raises blood calcium", "lowers blood calcium", "raises blood glucose", "controls sleep"], "A", "Bone resorption.", "Parathyroid"],
        ["HARD", "Amphibian metamorphosis is driven mainly by", ["thyroid hormones", "insulin", "cortisol only", "melatonin"], "A", "T₃/T₄.", "Thyroid"],
        ["HARD", "Aldosterone is secreted by the", ["adrenal cortex (zona glomerulosa)", "adrenal medulla", "kidney", "posterior pituitary"], "A", "Mineralocorticoid.", "Adrenal"],
      ],
    },
    "Reproductive system": {
      lesson: [
        { id: "txt", type: "text", heading: "Reproduction", body: "Asexual (fission, budding, fragmentation, parthenogenesis) and sexual reproduction. Human male: testes (seminiferous tubules; Sertoli cells support spermatogenesis, Leydig cells secrete testosterone under LH), epididymis, vas deferens, accessory glands. Female: ovaries (follicles), oviducts (fertilisation in ampulla), uterus. Menstrual cycle (~28 days): follicular phase (FSH, rising oestrogen), LH surge triggers ovulation (~day 14), luteal phase (corpus luteum, progesterone); menstruation follows if no implantation; hCG from trophoblast maintains the corpus luteum in pregnancy. Placenta: exchange and hormones. Contraception and assisted reproduction (IVF). Comparative: oviparity, ovoviviparity, viviparity; external vs internal fertilisation." },
      ],
      mcqs: [
        ["EASY", "Testosterone is produced by", ["Leydig cells", "Sertoli cells", "spermatogonia", "epididymis"], "A", "LH.", "Male"],
        ["EASY", "Ovulation is triggered by a surge of", ["LH", "FSH", "progesterone", "prolactin"], "A", "Mid-cycle.", "Female"],
        ["MEDIUM", "Fertilisation in humans usually occurs in the", ["ampulla of the oviduct", "uterus", "ovary", "cervix"], "A", "Site.", "Female"],
        ["MEDIUM", "The corpus luteum secretes mainly", ["progesterone", "FSH", "LH", "testosterone"], "A", "Luteal phase.", "Female"],
        ["HARD", "The hormone that maintains the corpus luteum in early pregnancy is", ["hCG", "oxytocin", "prolactin", "FSH"], "A", "Trophoblast.", "Pregnancy"],
        ["HARD", "Sertoli cells", ["support and nourish developing sperm", "produce testosterone", "form the vas deferens", "produce semen fructose"], "A", "Nurse cells.", "Male"],
      ],
    },
    "Skeletal system": {
      lesson: [
        { id: "txt", type: "text", heading: "Support and movement", body: "Skeleton types: hydrostatic (earthworm, cnidarians), exoskeleton (arthropod chitin, mollusc shells; moulting), endoskeleton (echinoderm ossicles, vertebrate bone and cartilage). Human skeleton: axial (skull, vertebral column — 33 vertebrae in development, 26 adult bones; ribs, sternum) and appendicular (girdles, limbs); 206 bones in adults. Bone tissue: compact (Haversian systems/osteons) and spongy; cells — osteoblasts (formation), osteocytes, osteoclasts (resorption); calcium hydroxyapatite and collagen; ossification (endochondral and intramembranous). Joints: fibrous, cartilaginous, synovial (ball-and-socket, hinge, pivot, gliding, saddle). Disorders: osteoporosis, arthritis, gout." },
      ],
      mcqs: [
        ["EASY", "An adult human skeleton has about", ["206 bones", "300 bones", "106 bones", "250 bones"], "A", "Count.", "Human skeleton"],
        ["EASY", "Earthworms have a", ["hydrostatic skeleton", "chitinous exoskeleton", "bony endoskeleton", "calcareous shell"], "A", "Fluid pressure.", "Types"],
        ["MEDIUM", "Bone resorption is carried out by", ["osteoclasts", "osteoblasts", "osteocytes", "chondrocytes"], "A", "Cells.", "Bone"],
        ["MEDIUM", "The shoulder joint is a", ["ball-and-socket joint", "hinge joint", "pivot joint", "fibrous joint"], "A", "Synovial.", "Joints"],
        ["HARD", "The structural unit of compact bone is the", ["osteon (Haversian system)", "trabecula", "sarcomere", "lacuna only"], "A", "Histology.", "Bone"],
        ["HARD", "Long bones form mainly by", ["endochondral ossification", "intramembranous ossification", "calcification of tendons", "fusion of osteoclasts"], "A", "Cartilage model.", "Bone"],
      ],
    },
  },

  "Parasitology and Immunology": {
    "Host–parasite relationships": {
      lesson: [
        { id: "txt", type: "text", heading: "Parasitism", body: "A parasite lives on (ectoparasite: lice, ticks) or in (endoparasite) a host, deriving benefit and causing harm. Types: obligate vs facultative, permanent vs temporary, accidental. Hosts: definitive (sexual reproduction occurs), intermediate (larval stages), reservoir (maintains infection), paratenic (transport without development). Vectors: biological (Anopheles for Plasmodium) vs mechanical (houseflies). Adaptations: attachment organs (hooks, suckers), loss of digestive or sensory organs, high fecundity, complex life cycles, immune evasion (antigenic variation in trypanosomes; molecular mimicry; tegument). Host defences and coevolution (Red Queen); parasite manipulation of host behaviour (Toxoplasma in rodents, Dicrocoelium in ants)." },
      ],
      mcqs: [
        ["EASY", "The host in which a parasite reproduces sexually is the", ["definitive host", "intermediate host", "paratenic host", "reservoir host"], "A", "Definition.", "Hosts"],
        ["EASY", "Lice living on the skin are", ["ectoparasites", "endoparasites", "mutualists", "commensals"], "A", "External.", "Types"],
        ["MEDIUM", "Anopheles is a biological vector of Plasmodium because", ["the parasite develops inside the mosquito", "it carries parasites on its legs", "it is the intermediate host only for bacteria", "it eats the parasite"], "A", "Development.", "Vectors"],
        ["MEDIUM", "Trypanosomes evade immunity by", ["antigenic variation of surface glycoproteins", "forming spores", "living outside the host", "photosynthesis"], "A", "VSG.", "Adaptations"],
        ["HARD", "A host that carries a parasite without development is a", ["paratenic host", "definitive host", "intermediate host", "vector"], "A", "Transport host.", "Hosts"],
        ["HARD", "Toxoplasma making rodents less fearful of cats is an example of", ["parasite manipulation of host behaviour", "mutualism", "commensalism", "immune evasion only"], "A", "Transmission.", "Coevolution"],
      ],
    },
    "Protozoan parasites": {
      lesson: [
        { id: "tab", type: "table", caption: "Important protozoan parasites", headers: ["Parasite", "Disease and transmission"], rows: [["Plasmodium (falciparum, vivax)", "Malaria; Anopheles female; schizogony in liver and RBCs (fever cycles), gametocytes in blood, sporogony in mosquito; humans intermediate, mosquito definitive host"], ["Entamoeba histolytica", "Amoebic dysentery; faecal–oral cysts"], ["Giardia lamblia", "Giardiasis; diarrhoea"], ["Trypanosoma brucei / cruzi", "Sleeping sickness (tsetse fly) / Chagas disease (kissing bug)"], ["Leishmania donovani", "Kala-azar (visceral leishmaniasis); sandfly (Phlebotomus); Bihar"], ["Toxoplasma gondii", "Toxoplasmosis; cats definitive host"], ["Trichomonas vaginalis", "Trichomoniasis; sexual transmission"]] },
      ],
      mcqs: [
        ["EASY", "Malaria is transmitted by female", ["Anopheles mosquitoes", "Aedes mosquitoes", "Culex mosquitoes", "sandflies"], "A", "Vector.", "Plasmodium"],
        ["EASY", "Kala-azar is caused by", ["Leishmania donovani", "Trypanosoma brucei", "Giardia", "Entamoeba"], "A", "Visceral.", "Leishmania"],
        ["MEDIUM", "In the malaria life cycle, sexual reproduction occurs in the", ["mosquito", "human liver", "human RBCs", "human spleen"], "A", "Definitive host.", "Plasmodium"],
        ["MEDIUM", "Kala-azar is transmitted by", ["sandflies", "tsetse flies", "kissing bugs", "houseflies"], "A", "Phlebotomus.", "Leishmania"],
        ["HARD", "The most dangerous human malaria parasite is", ["Plasmodium falciparum", "P. vivax", "P. malariae", "P. ovale"], "A", "Cerebral malaria.", "Plasmodium"],
        ["HARD", "Chagas disease is caused by", ["Trypanosoma cruzi", "Trypanosoma brucei", "Leishmania major", "Toxoplasma"], "A", "Triatomine bug.", "Trypanosoma"],
      ],
    },
    "Helminth parasites": {
      lesson: [
        { id: "tab", type: "table", caption: "Helminths", headers: ["Parasite", "Group, disease and transmission"], rows: [["Taenia solium", "Tapeworm (cestode); pork; pig intermediate host; cysticercosis/neurocysticercosis from eggs"], ["Taenia saginata", "Beef tapeworm; cattle intermediate host"], ["Fasciola hepatica", "Liver fluke (trematode); snail intermediate host"], ["Schistosoma", "Blood fluke; cercariae penetrate skin from water; snails"], ["Ascaris lumbricoides", "Roundworm (nematode); faecal–oral eggs; larvae migrate through lungs"], ["Ancylostoma duodenale", "Hookworm; larvae penetrate skin; anaemia"], ["Wuchereria bancrofti", "Filariasis (elephantiasis); Culex mosquito"], ["Enterobius vermicularis", "Pinworm; perianal itching; children"]] },
      ],
      mcqs: [
        ["EASY", "Elephantiasis is caused by", ["Wuchereria bancrofti", "Ascaris", "Taenia", "Fasciola"], "A", "Filariasis.", "Nematodes"],
        ["EASY", "Taenia solium is a", ["tapeworm", "roundworm", "fluke", "protozoan"], "A", "Cestode.", "Cestodes"],
        ["MEDIUM", "The intermediate host of Fasciola hepatica is a", ["snail", "pig", "mosquito", "cow only"], "A", "Mollusc.", "Trematodes"],
        ["MEDIUM", "Hookworm infection occurs by", ["larvae penetrating the skin", "eating undercooked pork", "mosquito bites", "inhaling eggs"], "A", "Barefoot.", "Nematodes"],
        ["HARD", "Neurocysticercosis results from ingestion of", ["Taenia solium eggs", "undercooked beef", "Ascaris larvae", "Schistosoma cercariae"], "A", "Humans as intermediate host.", "Cestodes"],
        ["HARD", "Filarial worms are transmitted by", ["Culex mosquitoes", "sandflies", "snails", "ticks"], "A", "Vector.", "Nematodes"],
      ],
    },
  },

  "Development Biology": {
    "Gametogenesis and fertilisation": {
      lesson: [
        { id: "gam", type: "text", heading: "Gametogenesis", body: "Primordial germ cells migrate to gonads. Spermatogenesis: spermatogonia → primary spermatocytes (meiosis I) → secondary spermatocytes → spermatids → spermiogenesis into sperm (acrosome from Golgi, flagellum, mitochondrial midpiece); four sperm per spermatocyte; continuous from puberty (~64–74 days in humans). Oogenesis: oogonia multiply prenatally; primary oocytes arrest in prophase I (diplotene) until puberty; meiosis I completes before ovulation (first polar body); secondary oocyte arrests at metaphase II until fertilisation; one ovum + polar bodies. Yolk types and egg classification: microlecithal, mesolecithal (frog), macrolecithal/telolecithal (birds), centrolecithal (insects)." },
        { id: "fer", type: "text", heading: "Fertilisation", body: "Steps: sperm capacitation, chemotaxis, acrosome reaction (binding to ZP3 of the zona pellucida in mammals; bindin in sea urchins), membrane fusion (Izumo1–Juno), blocks to polyspermy (fast: membrane depolarisation in sea urchins; slow: cortical granule reaction forming the fertilisation envelope), egg activation by Ca²⁺ wave (PLCζ), completion of meiosis II, pronuclear fusion." },
      ],
      mcqs: [
        ["EASY", "One primary spermatocyte produces how many sperm?", ["4", "1", "2", "8"], "A", "Meiosis.", "Gametogenesis"],
        ["EASY", "Human primary oocytes remain arrested in", ["prophase I", "metaphase II", "anaphase I", "telophase II"], "A", "Diplotene.", "Gametogenesis"],
        ["MEDIUM", "The acrosome of sperm is derived from the", ["Golgi apparatus", "mitochondria", "nucleus", "centriole"], "A", "Spermiogenesis.", "Gametogenesis"],
        ["MEDIUM", "The slow block to polyspermy is due to the", ["cortical granule reaction", "membrane depolarisation", "acrosome reaction", "capacitation"], "A", "Fertilisation envelope.", "Fertilisation"],
        ["HARD", "Sperm bind the mammalian zona pellucida via the glycoprotein", ["ZP3 (and ZP2)", "bindin", "Izumo1 only", "hCG"], "A", "Receptor.", "Fertilisation"],
        ["HARD", "Egg activation at fertilisation is triggered by", ["a wave of intracellular Ca²⁺", "a fall in pH", "loss of the nucleus", "glucose uptake"], "A", "PLCζ.", "Fertilisation"],
      ],
    },
    "Cleavage, gastrulation and early development": {
      lesson: [
        { id: "txt", type: "text", heading: "Early embryogenesis", body: "Cleavage: rapid mitotic divisions without growth forming blastomeres; patterns depend on yolk — holoblastic (complete: equal in sea urchin and mammals, unequal in frog) vs meroblastic (incomplete: discoidal in birds and fish, superficial in insects); radial (deuterostomes) vs spiral (molluscs, annelids; determinate). Results in morula and blastula (blastocoel); mammalian blastocyst with inner cell mass and trophoblast. Gastrulation reorganises cells into three germ layers by invagination, involution, ingression, epiboly and delamination: ectoderm (epidermis, nervous system), mesoderm (muscle, skeleton, blood, kidneys), endoderm (gut lining, liver, lungs). Blastopore becomes mouth (protostomes) or anus (deuterostomes). Organiser concepts: Spemann–Mangold organiser (dorsal lip of blastopore) induces a secondary axis; neurulation forms the neural tube." },
      ],
      mcqs: [
        ["EASY", "Cleavage divisions produce", ["blastomeres", "gametes", "germ layers", "organs"], "A", "Definition.", "Cleavage"],
        ["EASY", "The nervous system develops from the", ["ectoderm", "mesoderm", "endoderm", "trophoblast"], "A", "Germ layers.", "Gastrulation"],
        ["MEDIUM", "Bird eggs undergo", ["discoidal meroblastic cleavage", "holoblastic equal cleavage", "superficial cleavage", "spiral cleavage"], "A", "Large yolk.", "Cleavage"],
        ["MEDIUM", "In deuterostomes the blastopore becomes the", ["anus", "mouth", "neural tube", "notochord"], "A", "Classification.", "Gastrulation"],
        ["HARD", "The Spemann–Mangold organiser is located in the", ["dorsal lip of the blastopore", "animal pole", "vegetal pole only", "trophoblast"], "A", "Induction.", "Organiser"],
        ["HARD", "Spiral, determinate cleavage is characteristic of", ["molluscs and annelids", "sea urchins", "mammals", "frogs"], "A", "Protostomes.", "Cleavage"],
      ],
    },
    "Cell differentiation and organogenesis": {
      lesson: [
        { id: "txt", type: "text", heading: "Becoming specialised", body: "Differentiation is the process by which cells acquire specialised structure and function through differential gene expression (the genome is generally retained — cloning experiments of Gurdon in Xenopus, Dolly the sheep). Commitment: specification (reversible) then determination (irreversible). Mechanisms: cytoplasmic determinants (autonomous specification; germ plasm), induction by neighbouring cells (conditional specification; lens induction by optic vesicle), morphogen gradients (Wolpert's French flag), lateral inhibition (Notch–Delta), transcription factor networks (MyoD for muscle). Organogenesis: neural tube and neural crest (migratory cells forming pigment cells, peripheral neurons, facial cartilage), somites (dermomyotome, sclerotome), limb development (apical ectodermal ridge for proximodistal growth; zone of polarising activity with Sonic hedgehog for anteroposterior pattern), heart, kidney and eye formation by reciprocal induction." },
      ],
      mcqs: [
        ["EASY", "Cell differentiation results mainly from", ["differential gene expression", "loss of genes", "mutation of DNA", "cell death"], "A", "Genome equivalence.", "Differentiation"],
        ["EASY", "The lens of the vertebrate eye is induced by the", ["optic vesicle", "notochord", "heart", "neural crest"], "A", "Induction.", "Induction"],
        ["MEDIUM", "Gurdon's nuclear transfer experiments in Xenopus showed that differentiated nuclei", ["retain all genes", "lose genes", "cannot be reprogrammed", "become haploid"], "A", "Cloning.", "Differentiation"],
        ["MEDIUM", "Neural crest cells give rise to", ["pigment cells and peripheral neurons", "the gut lining", "skeletal muscle only", "kidneys"], "A", "Migratory.", "Organogenesis"],
        ["HARD", "Anteroposterior patterning of the vertebrate limb is controlled by Sonic hedgehog from the", ["zone of polarising activity", "apical ectodermal ridge", "progress zone only", "neural tube"], "A", "ZPA.", "Organogenesis"],
        ["HARD", "MyoD is a master transcription factor for", ["muscle differentiation", "neural development", "blood formation", "lens formation"], "A", "Myogenesis.", "Differentiation"],
      ],
    },
    Metamorphosis: {
      lesson: [
        { id: "txt", type: "text", heading: "Larva to adult", body: "Metamorphosis is the post-embryonic transition from larval to adult form. Amphibians: tadpoles lose tails and gills (apoptosis), develop limbs and lungs, shift from ammonia to urea excretion and remodel gut and haemoglobin; triggered by thyroid hormones (T₃/T₄) under hypothalamic–pituitary control; prolactin is antimetamorphic in some species. Axolotls show neoteny (paedomorphosis), induced to metamorphose by thyroxine. Insects: hemimetabolous (incomplete: egg → nymph → adult; grasshopper) and holometabolous (complete: egg → larva → pupa → adult; butterfly, Drosophila; imaginal discs form adult structures). Moulting is triggered by 20-hydroxyecdysone (from prothoracic glands, stimulated by PTTH), and juvenile hormone (corpora allata) determines the nature of the moult — high JH larval, low JH pupal, absent adult." },
      ],
      mcqs: [
        ["EASY", "Amphibian metamorphosis is triggered by", ["thyroid hormones", "insulin", "ecdysone", "prolactin only"], "A", "T₃/T₄.", "Amphibians"],
        ["EASY", "Complete metamorphosis includes a", ["pupal stage", "nymph stage only", "tadpole stage", "no larval stage"], "A", "Holometabolous.", "Insects"],
        ["MEDIUM", "Adult structures of Drosophila develop from", ["imaginal discs", "nymph cuticle", "fat body", "salivary glands"], "A", "Larval epithelia.", "Insects"],
        ["MEDIUM", "Juvenile hormone is secreted by the", ["corpora allata", "prothoracic glands", "corpora cardiaca", "ovaries"], "A", "Insect gland.", "Insects"],
        ["HARD", "In insects, a moult in the absence of juvenile hormone produces", ["an adult", "a larger larva", "a pupa", "an egg"], "A", "JH titre.", "Insects"],
        ["HARD", "The axolotl retains larval features as a sexually mature adult, a condition called", ["neoteny (paedomorphosis)", "metamorphosis", "regeneration", "polyploidy"], "A", "Ambystoma.", "Amphibians"],
      ],
    },
    "Model organisms in developmental biology": {
      lesson: [
        { id: "tab", type: "table", caption: "Developmental models", headers: ["Organism", "Advantages"], rows: [["Sea urchin", "External fertilisation, transparent embryos; fertilisation and gene regulatory networks"], ["Drosophila", "Genetic screens (Nüsslein-Volhard and Wieschaus), segmentation and Hox genes"], ["C. elegans", "Invariant cell lineage, apoptosis genes (ced), vulva induction"], ["Xenopus laevis", "Large eggs, microinjection, induction and organiser studies"], ["Chick", "Accessible embryo in egg; limb development, grafting"], ["Zebrafish", "Transparent embryos, genetic screens, regeneration"], ["Mouse", "Mammalian genetics, knockouts, transgenics, stem cells"], ["Arabidopsis", "Plant development"]] },
      ],
      mcqs: [
        ["EASY", "Large eggs suitable for microinjection are a feature of", ["Xenopus laevis", "C. elegans", "Drosophila", "yeast"], "A", "Frog.", "Models"],
        ["EASY", "Chick embryos are especially used to study", ["limb development by grafting", "photosynthesis", "bacterial genetics", "yeast mating"], "A", "Accessible.", "Models"],
        ["MEDIUM", "Large-scale genetic screens for Drosophila segmentation genes were performed by", ["Nüsslein-Volhard and Wieschaus", "Spemann and Mangold", "Brenner and Sulston", "Gurdon and Yamanaka"], "A", "Nobel 1995.", "Models"],
        ["MEDIUM", "Programmed cell death genes (ced) were identified in", ["C. elegans", "mouse", "zebrafish", "sea urchin"], "A", "Horvitz.", "Models"],
        ["HARD", "Knockout mice are created mainly using", ["gene targeting in embryonic stem cells or CRISPR", "imaginal discs", "RNA viruses", "polyploidy"], "A", "Capecchi.", "Models"],
        ["HARD", "Sea urchin embryos are classic models for", ["fertilisation and gene regulatory networks", "limb regeneration", "flowering", "metamorphosis of insects"], "A", "Davidson.", "Models"],
      ],
    },
    "Genetic and molecular basis of development": {
      lesson: [
        { id: "txt", type: "text", heading: "Drosophila axis formation", body: "Maternal effect genes establish axes: bicoid mRNA at the anterior (gradient of Bicoid transcription factor), nanos at the posterior, Toll/Dorsal for dorsoventral. Zygotic segmentation genes act hierarchically: gap genes (hunchback, Krüppel), pair-rule genes (even-skipped, fushi tarazu; seven stripes), segment polarity genes (engrailed, wingless, hedgehog). Homeotic (Hox) genes specify segment identity (Antennapedia and bithorax complexes; Ultrabithorax mutants with four wings; Antennapedia legs on head); they contain the homeobox (60-amino-acid homeodomain) and show colinearity with body position, conserved in vertebrates (four Hox clusters). Conserved signalling pathways: Wnt, Hedgehog, TGF-β/BMP, Notch, FGF, retinoic acid. Apoptosis, cell migration and epigenetic regulation shape development." },
      ],
      mcqs: [
        ["EASY", "Homeotic genes specify", ["segment identity", "cell division rate", "eye colour", "sex"], "A", "Hox.", "Hox genes"],
        ["EASY", "Bicoid determines the", ["anterior structures of the Drosophila embryo", "posterior structures", "dorsal side", "sex"], "A", "Maternal gradient.", "Maternal genes"],
        ["MEDIUM", "Gap genes are activated", ["before pair-rule genes", "after segment polarity genes", "only in adults", "by Hox genes"], "A", "Hierarchy.", "Segmentation"],
        ["MEDIUM", "The homeodomain is a", ["DNA-binding motif of 60 amino acids", "membrane receptor", "kinase domain", "RNA enzyme"], "A", "Homeobox.", "Hox genes"],
        ["HARD", "Ultrabithorax mutations can produce flies with", ["four wings", "no wings", "legs on the head", "two heads"], "A", "T3 to T2.", "Hox genes"],
        ["HARD", "Colinearity of Hox genes means their order on the chromosome matches", ["their expression along the anterior–posterior axis", "their size", "their mutation rate", "their age"], "A", "Organisation.", "Hox genes"],
      ],
    },
  },

  Ecology: {
    "Animal distribution and zoogeography": {
      lesson: [
        { id: "txt", type: "text", heading: "Patterns of distribution", body: "Animal distribution is shaped by history (continental drift, vicariance, dispersal, glaciations), ecology (climate, habitat, resources), barriers and species interactions. Wallace defined zoogeographical realms: Palaearctic, Nearctic, Neotropical, Ethiopian (Afrotropical), Oriental (Indomalayan) and Australian; Wallace's line separates Oriental and Australian faunas (Bali–Lombok, Borneo–Sulawesi). Distinctive faunas: marsupials and monotremes in Australia, lemurs in Madagascar. India lies mainly in the Oriental realm with Palaearctic elements in the Himalaya and Ethiopian elements in arid zones. Patterns: endemism on islands, latitudinal diversity gradient, Bergmann's rule (larger body size in colder climates) and Allen's rule (shorter appendages in colder climates)." },
      ],
      mcqs: [
        ["EASY", "Zoogeographical realms were defined by", ["Alfred Russel Wallace", "Charles Darwin", "Linnaeus", "Haeckel"], "A", "1876.", "Realms"],
        ["EASY", "Marsupials are characteristic of the", ["Australian realm", "Palaearctic realm", "Nearctic realm", "Oriental realm"], "A", "Kangaroos.", "Realms"],
        ["MEDIUM", "Wallace's line separates the Oriental and", ["Australian realms", "Ethiopian realms", "Palaearctic realms", "Neotropical realms"], "A", "Indonesia.", "Realms"],
        ["MEDIUM", "Most of India lies in the", ["Oriental realm", "Palaearctic realm", "Ethiopian realm", "Australian realm"], "A", "Indomalayan.", "Realms"],
        ["HARD", "Bergmann's rule states that in colder climates endotherms tend to have", ["larger body size", "smaller body size", "longer ears", "darker colour"], "A", "Surface/volume.", "Patterns"],
        ["HARD", "Distribution resulting from a barrier splitting a once-continuous population is", ["vicariance", "dispersal", "convergence", "migration"], "A", "Biogeography.", "Processes"],
      ],
    },
    Ecotoxicology: {
      lesson: [
        { id: "txt", type: "text", heading: "Toxicants in ecosystems", body: "Ecotoxicology studies effects of toxic chemicals on organisms, populations and ecosystems. Key terms: LC₅₀/LD₅₀ (lethal concentration/dose for 50%), EC₅₀, NOEC, bioassays with indicator species (Daphnia, fish, algae). Bioaccumulation is uptake faster than elimination within an organism; biomagnification is increasing concentration up food chains of persistent, lipophilic, non-degradable pollutants (DDT, PCBs, methylmercury). Examples: DDT causing eggshell thinning in raptors (Rachel Carson's Silent Spring, 1962), Minamata disease (methylmercury, Japan), Itai-itai (cadmium), diclofenac causing vulture declines in India (banned for veterinary use 2006), endocrine disruptors (feminisation of fish), pesticides and pollinator declines (neonicotinoids). Stockholm Convention (2001) on persistent organic pollutants; biomarkers (acetylcholinesterase inhibition, metallothionein induction)." },
      ],
      mcqs: [
        ["EASY", "Increase of pollutant concentration along a food chain is", ["biomagnification", "bioremediation", "biodegradation", "eutrophication"], "A", "Trophic levels.", "Concepts"],
        ["EASY", "Silent Spring, about pesticide effects, was written by", ["Rachel Carson", "Aldo Leopold", "E. O. Wilson", "Paul Ehrlich"], "A", "1962.", "History"],
        ["MEDIUM", "LC₅₀ is the concentration that kills", ["50% of test organisms", "all test organisms", "10% of organisms", "no organisms"], "A", "Bioassay.", "Concepts"],
        ["MEDIUM", "Vulture populations in India collapsed due to", ["diclofenac in livestock carcasses", "DDT only", "mercury", "plastic"], "A", "Kidney failure.", "Examples"],
        ["HARD", "Minamata disease was caused by", ["methylmercury", "cadmium", "lead", "arsenic"], "A", "Japan.", "Examples"],
        ["HARD", "Persistent organic pollutants are regulated internationally by the", ["Stockholm Convention", "Ramsar Convention", "Montreal Protocol", "CITES"], "A", "2001.", "Regulation"],
      ],
    },
  },

  "Animal Behaviour": {
    Pheromones: {
      lesson: [
        { id: "txt", type: "text", heading: "Chemical communication", body: "Pheromones are chemical signals released by an individual that elicit responses in conspecifics (Karlson and Lüscher 1959). Releaser pheromones cause immediate behavioural responses: sex attractants (bombykol of the silkmoth Bombyx mori, the first identified by Butenandt; detected at extremely low concentrations by male antennae), alarm pheromones (aphids, bees: isopentyl acetate), trail pheromones (ants), aggregation pheromones (bark beetles). Primer pheromones cause slower physiological changes: honeybee queen mandibular pheromone suppresses worker ovary development; Bruce effect (pregnancy block in mice by strange male odour), Whitten and Lee–Boot effects on oestrous cycles. Detection by olfactory receptors and the vomeronasal organ in many mammals. Applications: pheromone traps, mating disruption in integrated pest management (pink bollworm with gossyplure), monitoring." },
      ],
      mcqs: [
        ["EASY", "Pheromones are chemical signals acting on", ["members of the same species", "other species only", "the producer only", "plants only"], "A", "Definition.", "Concept"],
        ["EASY", "The first pheromone identified was", ["bombykol", "ecdysone", "juvenile hormone", "adrenaline"], "A", "Silkmoth.", "History"],
        ["MEDIUM", "Pheromones causing slow physiological changes are", ["primer pheromones", "releaser pheromones", "alarm pheromones", "trail pheromones"], "A", "Types.", "Types"],
        ["MEDIUM", "Pheromone traps are used in agriculture for", ["pest monitoring and mating disruption", "fertilising soil", "pollination", "weed control"], "A", "IPM.", "Applications"],
        ["HARD", "The Bruce effect is", ["pregnancy block in mice exposed to an unfamiliar male's odour", "synchrony of oestrous cycles", "queen control in bees", "ant trail following"], "A", "Primer effect.", "Types"],
        ["HARD", "In many mammals, pheromones are detected mainly by the", ["vomeronasal organ", "cochlea", "retina", "lateral line"], "A", "Jacobson's organ.", "Detection"],
      ],
    },
  },

  "Food Products Technology": {
    "Microplastics in food": {
      lesson: [
        { id: "txt", type: "text", heading: "Sources and concerns", body: "Microplastics are plastic particles < 5 mm (nanoplastics < 1 μm), primary (microbeads, pellets) or secondary (fragmentation of larger items). Food entry routes: seafood (bivalves eaten whole), sea salt, drinking water (bottled water has more particles than tap), tea bags releasing particles on steeping, packaging and processing equipment, honey, sugar and airborne fallout. Common polymers: PE, PP, PET, PS, PVC. Concerns: physical effects, leaching of additives (bisphenol A, phthalates), sorption of pollutants (POPs, heavy metals), microbial biofilms; health effects in humans under study (particles found in blood and placenta). Detection: density separation, digestion of organic matter, filtration, microscopy, FTIR and Raman spectroscopy, pyrolysis GC–MS. Mitigation: reduced single-use plastics, filtration, alternative packaging; regulatory standards still developing (FSSAI and EFSA assessments)." },
      ],
      mcqs: [
        ["EASY", "Microplastics are plastic particles smaller than", ["5 mm", "5 cm", "5 μm", "50 mm"], "A", "Definition.", "Concepts"],
        ["EASY", "Seafood most likely to deliver microplastics to consumers is", ["bivalves eaten whole", "fish fillets only", "seaweed only", "prawns peeled"], "A", "Gut contents.", "Sources"],
        ["MEDIUM", "Microplastic polymers are commonly identified by", ["FTIR or Raman spectroscopy", "Gram staining", "ELISA", "PCR"], "A", "Spectroscopy.", "Detection"],
        ["MEDIUM", "Microplastics from breakdown of larger plastic items are", ["secondary microplastics", "primary microplastics", "nanocellulose", "biopolymers"], "A", "Fragmentation.", "Concepts"],
        ["HARD", "A chemical concern of microplastics is leaching of additives such as", ["bisphenol A and phthalates", "vitamin C", "sodium chloride", "cellulose"], "A", "Endocrine disruptors.", "Concerns"],
        ["HARD", "Before spectroscopy, organic matter in food samples is removed by", ["chemical or enzymatic digestion", "boiling with sugar", "freezing only", "adding more plastic"], "A", "Sample prep.", "Detection"],
      ],
    },
    "Meat analogues and plant-based milk alternatives": {
      lesson: [
        { id: "ma", type: "text", heading: "Meat analogues", body: "Plant-based meat analogues mimic the texture, flavour and appearance of meat using proteins from soy, pea, wheat gluten (seitan), mycoprotein (Fusarium venenatum, Quorn) and others. Texturisation: low-moisture extrusion gives textured vegetable protein (TVP); high-moisture extrusion with a cooling die gives fibrous, meat-like structures; shear-cell technology. Ingredients: fats (coconut oil) for juiciness, binders (methylcellulose), flavours (Maillard precursors, yeast extract), haem (soy leghaemoglobin from engineered yeast) for colour and taste. Issues: protein quality (PDCAAS), sodium, ultra-processing perceptions, cost. Cultivated (cell-based) meat grows animal cells in bioreactors." },
        { id: "pm", type: "text", heading: "Plant-based milk alternatives", body: "Produced by soaking, wet milling, filtration, formulation (oil, sugar, stabilisers like gellan gum, emulsifiers), fortification (calcium, vitamins B₁₂ and D), homogenisation and UHT or pasteurisation. Sources: soy (closest protein content to cow milk ~3%), oat (β-glucan; enzymatic hydrolysis of starch), almond (low protein), rice, coconut, pea. Challenges: beany flavour (lipoxygenase; blanching), stability (sedimentation, creaming), anti-nutrients, lower protein; labelling regulations on the term 'milk'." },
      ],
      mcqs: [
        ["EASY", "Textured vegetable protein is produced mainly by", ["extrusion", "fermentation", "freezing", "distillation"], "A", "Texturisation.", "Meat analogues"],
        ["EASY", "Mycoprotein used in Quorn comes from", ["Fusarium venenatum", "Saccharomyces", "Spirulina", "Aspergillus niger"], "A", "Fungus.", "Meat analogues"],
        ["MEDIUM", "The plant milk with protein content closest to cow's milk is", ["soy milk", "almond milk", "rice milk", "coconut milk"], "A", "~3%.", "Plant milks"],
        ["MEDIUM", "Fibrous meat-like texture is best achieved by", ["high-moisture extrusion with a cooling die", "spray drying", "freeze drying", "frying only"], "A", "HME.", "Meat analogues"],
        ["HARD", "The beany flavour of soy milk arises from", ["lipoxygenase oxidation of lipids", "Maillard reaction", "starch gelatinisation", "protein denaturation only"], "A", "Blanching prevents.", "Plant milks"],
        ["HARD", "Soy leghaemoglobin in plant-based burgers is produced by", ["engineered yeast fermentation", "extraction from soybean roots at scale", "animal blood", "chemical synthesis only"], "A", "Precision fermentation.", "Meat analogues"],
      ],
    },
  },

  "Food Engineering": {
    "Flow of Newtonian fluids in pipes": {
      lesson: [
        { id: "f", type: "formula", label: "Pipe flow", expression: "Re = ρvD/μ (laminar < 2100, turbulent > 4000);  Hagen–Poiseuille (laminar): ΔP = 32μLv/D²;  Darcy–Weisbach: ΔP = f(L/D)(ρv²/2), laminar f = 64/Re;  continuity Q = Av" },
        { id: "txt", type: "text", heading: "Concepts", body: "Newtonian fluids (water, milk, juices, oils) have constant viscosity independent of shear rate (τ = μγ̇). Laminar flow has a parabolic velocity profile (maximum velocity = 2 × mean); turbulent flow is flatter. Friction factors for turbulent flow come from the Moody chart (roughness). Mechanical energy balance (Bernoulli with friction losses and pump work) sizes pumps; minor losses from fittings use K factors. Residence time distribution matters in continuous heat treatment (fastest particle in laminar flow travels at twice mean velocity)." },
        { id: "ex", type: "example", title: "Reynolds number", question: "Milk (ρ = 1030 kg m⁻³, μ = 2 mPa s) at 1 m s⁻¹ in a 5 cm pipe.", steps: ["Re = 1030 × 1 × 0.05/0.002"], answer: "Re ≈ 25,750 (turbulent)" },
      ],
      mcqs: [
        ["EASY", "Flow is laminar in a pipe when the Reynolds number is below about", ["2100", "10,000", "100", "50,000"], "A", "Criterion.", "Reynolds"],
        ["EASY", "A Newtonian fluid has viscosity that", ["is independent of shear rate", "increases with shear rate", "decreases with shear rate", "is zero"], "A", "Definition.", "Rheology"],
        ["MEDIUM", "Milk (ρ 1030 kg/m³, μ 2 mPa s) at 1 m/s in a 5 cm pipe has Re of about", ["25,750", "2,575", "257", "257,500"], "A", "ρvD/μ.", "Reynolds"],
        ["MEDIUM", "In laminar pipe flow the maximum velocity equals", ["twice the mean velocity", "the mean velocity", "half the mean", "four times the mean"], "A", "Parabolic profile.", "Laminar"],
        ["HARD", "For laminar flow the Darcy friction factor is", ["64/Re", "16/Re", "0.316/Re^0.25", "constant 0.02"], "A", "Hagen–Poiseuille.", "Pressure drop"],
        ["HARD", "Doubling pipe diameter at the same mean velocity in laminar flow changes ΔP per length by a factor of", ["1/4", "1/2", "2", "4"], "A", "ΔP ∝ 1/D².", "Pressure drop"],
      ],
    },
  },
};
