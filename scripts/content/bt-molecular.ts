// BT · Genetics, Cell Biology and Molecular Biology topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BT_MOLECULAR: Record<string, Record<string, TopicContent>> = {
  "Genetics and Evolutionary Biology": {
    Complementation: {
      lesson: [
        { id: "test", type: "text", heading: "Complementation (cis–trans) test", body: "Two recessive mutants with the same phenotype are combined in one cell or organism (in trans). If the hybrid is wild type, the mutations lie in different genes and each genome supplies the product the other lacks — they complement. If the hybrid is mutant, both mutations are in the same gene (the same cistron, in Benzer's term)." },
        { id: "groups", type: "text", heading: "Complementation groups", body: "Testing all pairs of mutants sorts them into complementation groups, each corresponding to one gene. Rare intragenic complementation can occur when a protein is a multimer and two different defective subunits partly restore function." },
        { id: "f", type: "formula", label: "Number of pairwise tests", expression: "n mutants need n(n − 1)/2 pairwise crosses" },
      ],
      mcqs: [
        ["EASY", "Two recessive white-eyed mutants crossed give red-eyed offspring. The mutations are in", ["different genes", "the same gene", "the same codon", "mitochondrial DNA"], "A", "They complement.", "Interpretation"],
        ["EASY", "A complementation group corresponds to", ["one gene", "one chromosome", "one nucleotide", "one operon always"], "A", "Cistron.", "Groups"],
        ["MEDIUM", "If two mutants fail to complement, they are most likely", ["alleles of the same gene", "in different genes", "dominant mutations", "wild type"], "A", "Same cistron.", "Interpretation"],
        ["MEDIUM", "Benzer introduced the term cistron from studies of", ["the rII region of phage T4", "the lac operon", "Drosophila eye colour", "maize kernels"], "A", "Fine-structure mapping.", "History"],
        ["HARD", "Testing every pair among 6 mutants requires", ["15 crosses", "36 crosses", "6 crosses", "30 crosses"], "A", "6 × 5/2.", "Tests"],
        ["HARD", "Complementation between two mutations in the same gene can occur when", ["the protein is a multimer of subunits", "the gene has no introns", "the mutations are dominant", "the cells are haploid"], "A", "Intragenic complementation.", "Exceptions"],
      ],
    },
    "Linkage, recombination and chromosome mapping": {
      lesson: [
        { id: "rf", type: "formula", label: "Recombination frequency", expression: "RF = recombinant progeny/total progeny;  1% RF = 1 map unit (centimorgan);  unlinked genes give RF = 50%" },
        { id: "three", type: "text", heading: "Three-point test cross", body: "In a three-point cross, the parental classes are most frequent and the double-crossover classes least frequent; comparing them identifies the middle gene. Distances add along the chromosome." },
        { id: "coc", type: "formula", label: "Interference and mapping functions", expression: "coefficient of coincidence = observed DCO/expected DCO;  interference I = 1 − CoC;  Haldane d = −½ ln(1 − 2r)" },
      ],
      mcqs: [
        ["EASY", "One centimorgan corresponds to a recombination frequency of", ["1%", "10%", "50%", "0.1%"], "A", "Map unit.", "Units"],
        ["EASY", "Genes on different chromosomes show a recombination frequency of", ["50%", "0%", "100%", "25%"], "A", "Independent assortment.", "Linkage"],
        ["MEDIUM", "In a three-point cross, the least frequent classes are the", ["double crossovers", "parentals", "single crossovers", "non-recombinants"], "A", "Identify the middle gene.", "Three-point"],
        ["MEDIUM", "A test cross gives 410 + 400 parentals and 95 + 95 recombinants. The map distance is", ["19 cM", "9.5 cM", "38 cM", "81 cM"], "A", "190/1000.", "Mapping"],
        ["HARD", "With A–B = 20 cM and B–C = 10 cM, observing 1% double crossovers gives an interference of", ["0.5", "0.2", "1.0", "0.02"], "A", "CoC = 0.01/0.02.", "Interference"],
        ["HARD", "By Haldane's function, an observed RF of 0.20 corresponds to a map distance of about", ["25.5 cM", "20 cM", "40 cM", "11 cM"], "A", "−0.5 ln 0.6.", "Mapping functions"],
      ],
    },
    "Extrachromosomal inheritance": {
      lesson: [
        { id: "mat", type: "text", heading: "Organelle inheritance", body: "Mitochondria and chloroplasts carry their own DNA and are usually inherited from the mother (egg cytoplasm). Correns showed leaf variegation in Mirabilis jalapa follows the seed parent. Reciprocal crosses giving different results are a hallmark. Cells may contain mixtures of normal and mutant organelle genomes (heteroplasmy), and disease appears above a threshold." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Case", "Feature"], rows: [["Yeast petite mutants", "Defective mitochondria; neutral, suppressive or segregational types"], ["Cytoplasmic male sterility (maize T-cytoplasm)", "Mitochondrial gene; used in hybrid seed production"], ["Human mtDNA diseases (LHON, MELAS)", "Maternal transmission"], ["Kappa particles in Paramecium", "Infectious heredity (endosymbionts)"]] },
        { id: "me", type: "callout", variant: "note", body: "Maternal effect differs from cytoplasmic inheritance: in Limnaea snails, shell coiling depends on the mother's nuclear genotype, not the offspring's own." },
      ],
      mcqs: [
        ["EASY", "Mitochondrial DNA in humans is usually inherited", ["from the mother", "from the father", "equally from both parents", "randomly"], "A", "Egg cytoplasm.", "Organelles"],
        ["EASY", "Different results in reciprocal crosses suggest", ["extrachromosomal inheritance", "autosomal dominance", "independent assortment", "codominance"], "A", "Cytoplasmic factors.", "Tests"],
        ["MEDIUM", "Cytoplasmic male sterility is used in plant breeding for", ["hybrid seed production", "polyploid induction", "mutation breeding", "tissue culture"], "A", "Avoids emasculation.", "Applications"],
        ["MEDIUM", "A cell with both normal and mutant mtDNA is", ["heteroplasmic", "homoplasmic", "aneuploid", "polyploid"], "A", "Mixture.", "Heteroplasmy"],
        ["HARD", "In Limnaea, a dd mother (recessive sinistral) mated to a DD father produces offspring that coil", ["sinistrally, because coiling follows the mother's genotype", "dextrally, because D is dominant", "half and half", "randomly"], "A", "Maternal effect.", "Maternal effect"],
        ["HARD", "Correns' work on variegated Mirabilis showed leaf colour follows", ["the seed (female) parent", "the pollen parent", "both parents equally", "the environment only"], "A", "Plastid inheritance.", "History"],
      ],
    },
    "Bacterial gene transfer and mapping": {
      lesson: [
        { id: "modes", type: "table", caption: "Modes of gene transfer", headers: ["Mode", "Mechanism", "Discovery"], rows: [["Transformation", "Uptake of free DNA", "Griffith (1928); Avery, MacLeod and McCarty (1944) showed DNA is the agent"], ["Conjugation", "Transfer through a pilus from F⁺, Hfr or F′ cells", "Lederberg and Tatum"], ["Transduction", "Phage carries host DNA (generalised: P1, P22; specialised: λ)", "Zinder and Lederberg"]] },
        { id: "map", type: "text", heading: "Mapping", body: "In interrupted mating, Hfr genes enter the recipient in a fixed order; the E. coli map is calibrated in minutes (0–100). Genes close together are often cotransduced or cotransformed, so cotransfer frequency measures closeness." },
        { id: "f", type: "formula", label: "Cotransduction (Wu)", expression: "C = (1 − d/L)³  (d = distance between markers, L = length of transducing fragment, both in minutes)" },
      ],
      mcqs: [
        ["EASY", "Uptake of naked DNA from the environment is", ["transformation", "transduction", "conjugation", "transposition"], "A", "Griffith.", "Modes"],
        ["EASY", "Gene transfer mediated by a bacteriophage is", ["transduction", "transformation", "conjugation", "translation"], "A", "Phage vector.", "Modes"],
        ["MEDIUM", "Avery, MacLeod and McCarty showed that the transforming principle is", ["DNA", "protein", "RNA", "polysaccharide"], "A", "1944.", "History"],
        ["MEDIUM", "In interrupted mating, gene A enters at 10 min and gene B at 25 min. They are about", ["15 minutes apart", "35 minutes apart", "2.5 minutes apart", "25 minutes apart"], "A", "Time of entry.", "Mapping"],
        ["HARD", "With a P1 fragment of 2 min, two markers 0.5 min apart cotransduce at about", ["42%", "75%", "25%", "6%"], "A", "(1 − 0.25)³.", "Cotransduction"],
        ["HARD", "Specialised transduction by λ transfers", ["only genes next to the prophage attachment site", "any random host gene", "only plasmids", "whole chromosomes"], "A", "Faulty excision.", "Transduction"],
      ],
    },
    "Transposable elements": {
      lesson: [
        { id: "hist", type: "text", heading: "Discovery and types", body: "Barbara McClintock discovered mobile Ac/Ds elements controlling kernel colour in maize. Bacterial transposons include insertion sequences, composite transposons (Tn5, Tn10) carrying antibiotic-resistance genes between IS elements, and replicative transposons (Tn3). Insertion creates short target-site duplications." },
        { id: "euk", type: "table", caption: "Eukaryotic elements", headers: ["Class", "Mechanism", "Examples"], rows: [["DNA transposons", "Cut and paste by transposase", "P elements (hybrid dysgenesis in Drosophila), Sleeping Beauty"], ["LTR retrotransposons", "RNA intermediate, reverse transcription", "Ty1 in yeast, endogenous retroviruses"], ["Non-LTR retrotransposons", "Target-primed reverse transcription", "LINEs (L1), SINEs (Alu)"]] },
        { id: "use", type: "callout", variant: "note", body: "About 45% of the human genome derives from transposable elements; Alu alone has about a million copies (≈ 10%). Transposons are used for insertional mutagenesis, gene tagging and gene-delivery vectors." },
      ],
      mcqs: [
        ["EASY", "Transposable elements were discovered in maize by", ["Barbara McClintock", "Gregor Mendel", "Thomas Morgan", "Rosalind Franklin"], "A", "Ac/Ds.", "History"],
        ["EASY", "Alu elements in humans are", ["SINEs", "LINEs", "DNA transposons", "LTR retrotransposons"], "A", "Short interspersed.", "Types"],
        ["MEDIUM", "Retrotransposons move through", ["an RNA intermediate", "direct DNA excision only", "conjugation", "transduction"], "A", "Copy and paste via RT.", "Mechanism"],
        ["MEDIUM", "Composite bacterial transposons often carry", ["antibiotic-resistance genes", "ribosomal RNA genes", "telomeres", "centromeres"], "A", "Between IS elements.", "Bacteria"],
        ["HARD", "If 45% of a 3.1 Gb genome derives from transposons, that amounts to about", ["1.4 Gb", "0.45 Gb", "3.1 Gb", "14 Gb"], "A", "3.1 × 0.45.", "Genomes"],
        ["HARD", "Hybrid dysgenesis in Drosophila is caused by", ["P element mobilisation", "Alu insertion", "λ prophage", "Ty1 elements"], "A", "P-M system.", "Examples"],
      ],
    },
    "Chromosomal variation and sex determination": {
      lesson: [
        { id: "struct", type: "table", caption: "Chromosomal changes", headers: ["Type", "Examples"], rows: [["Deletion and duplication", "Cri-du-chat (5p deletion)"], ["Inversion", "Paracentric or pericentric; suppress recombination"], ["Translocation", "Reciprocal; Robertsonian fusion (carriers have 45 chromosomes)"], ["Aneuploidy", "Trisomy 21 (Down), 47,XXY (Klinefelter), 45,X (Turner)"], ["Polyploidy", "Common in plants"]] },
        { id: "sex", type: "table", caption: "Sex-determining systems", headers: ["System", "Example", "Rule"], rows: [["XX/XY", "Mammals", "SRY on Y triggers testes"], ["X:A ratio", "Drosophila", "X:A = 1 female, 0.5 male (XXY flies are female)"], ["ZZ/ZW", "Birds", "ZW females"], ["XX/XO", "Grasshoppers", "XO males"], ["Haplodiploidy", "Bees, ants", "Haploid males"], ["Temperature", "Turtles, crocodiles", "Incubation temperature"]] },
        { id: "dc", type: "callout", variant: "note", body: "Dosage compensation: mammals inactivate all but one X (Barr bodies = number of X − 1); Drosophila males double transcription from their single X." },
      ],
      mcqs: [
        ["EASY", "Down syndrome results from", ["trisomy 21", "monosomy X", "XXY", "deletion of 5p"], "A", "Nondisjunction.", "Aneuploidy"],
        ["EASY", "In birds, females are", ["ZW", "ZZ", "XX", "XO"], "A", "Heterogametic female.", "Sex determination"],
        ["MEDIUM", "In mammals, maleness is triggered by the", ["SRY gene on the Y chromosome", "number of X chromosomes", "X:A ratio", "incubation temperature"], "A", "Testis-determining factor.", "Sex determination"],
        ["MEDIUM", "A Drosophila fly with XXY and two sets of autosomes is", ["female", "male", "intersex", "lethal"], "A", "X:A = 1.", "Sex determination"],
        ["HARD", "A woman with 47,XXX has a number of Barr bodies of", ["2", "1", "3", "0"], "A", "X − 1.", "Dosage compensation"],
        ["HARD", "A carrier of a balanced Robertsonian translocation has a chromosome count of", ["45", "46", "47", "44"], "A", "Two acrocentrics fused.", "Translocation"],
      ],
    },
    "Human genetic disorders": {
      lesson: [
        { id: "tab", type: "table", caption: "Inheritance patterns", headers: ["Pattern", "Examples"], rows: [["Autosomal dominant", "Huntington disease, Marfan syndrome, achondroplasia"], ["Autosomal recessive", "Cystic fibrosis (CFTR ΔF508), sickle-cell disease, thalassaemia, PKU"], ["X-linked recessive", "Haemophilia A, Duchenne muscular dystrophy, G6PD deficiency"], ["Mitochondrial", "LHON"], ["Trinucleotide repeat", "Huntington (CAG), fragile X (CGG); anticipation"]] },
        { id: "risk", type: "formula", label: "Risk rules", expression: "two carriers (Aa × Aa): ¼ affected, ½ carriers;  unaffected sibling of an affected child: 2/3 chance of being a carrier;  carrier mother (X-linked): ½ of sons affected" },
      ],
      mcqs: [
        ["EASY", "Cystic fibrosis is inherited as", ["autosomal recessive", "autosomal dominant", "X-linked recessive", "mitochondrial"], "A", "CFTR.", "Patterns"],
        ["EASY", "Haemophilia A mostly affects", ["males", "females", "both equally", "only children of affected fathers"], "A", "X-linked recessive.", "Patterns"],
        ["MEDIUM", "Earlier onset in successive generations of Huntington disease is called", ["anticipation", "penetrance", "imprinting", "mosaicism"], "A", "Repeat expansion.", "Repeats"],
        ["MEDIUM", "A carrier mother and normal father have a son. His chance of haemophilia is", ["1/2", "1/4", "0", "1"], "A", "Gets one maternal X.", "Risk"],
        ["HARD", "An unaffected sibling of a child with cystic fibrosis has a carrier probability of", ["2/3", "1/2", "1/4", "3/4"], "A", "AA : Aa = 1 : 2 among unaffected.", "Risk"],
        ["HARD", "Two carrier parents having two affected children in two births has probability", ["1/16", "1/4", "1/8", "1/2"], "A", "(1/4)².", "Risk"],
      ],
    },
  },

  "Cell Biology": {
    "Eukaryotic cell structure": {
      lesson: [
        { id: "org", type: "table", caption: "Organelles", headers: ["Organelle", "Function"], rows: [["Nucleus", "DNA; nucleolus makes rRNA; pores control traffic"], ["Rough ER", "Synthesis of secreted and membrane proteins"], ["Smooth ER", "Lipid synthesis, detoxification, Ca²⁺ storage"], ["Golgi apparatus", "Modification and sorting"], ["Lysosomes", "Acid hydrolases (pH ≈ 5)"], ["Peroxisomes", "H₂O₂ metabolism, very-long-chain fatty acid oxidation"], ["Mitochondria", "ATP; own DNA and 70S-like ribosomes"]] },
        { id: "cyto", type: "table", caption: "Cytoskeleton", headers: ["Filament", "Diameter", "Role"], rows: [["Microfilaments (actin)", "≈ 7 nm", "Cell shape, movement, cytokinesis"], ["Intermediate filaments", "≈ 10 nm", "Mechanical strength"], ["Microtubules (tubulin)", "≈ 25 nm", "Spindle, transport, cilia (9 + 2)"]] },
        { id: "endo", type: "callout", variant: "note", body: "The endosymbiotic theory (Margulis) holds that mitochondria and chloroplasts descend from engulfed bacteria: they have double membranes, circular DNA and bacterial-type ribosomes." },
      ],
      mcqs: [
        ["EASY", "Ribosomal RNA is assembled in the", ["nucleolus", "Golgi apparatus", "lysosome", "peroxisome"], "A", "rRNA genes.", "Organelles"],
        ["EASY", "The thickest cytoskeletal filaments are", ["microtubules", "actin filaments", "intermediate filaments", "myosin filaments only"], "A", "≈ 25 nm.", "Cytoskeleton"],
        ["MEDIUM", "Proteins for secretion are synthesised on the", ["rough endoplasmic reticulum", "smooth endoplasmic reticulum", "free cytosolic ribosomes only", "lysosomes"], "A", "Signal sequence.", "Organelles"],
        ["MEDIUM", "Evidence for the endosymbiotic origin of mitochondria includes their", ["circular DNA and bacterial-type ribosomes", "lack of membranes", "nuclear location", "absence of DNA"], "A", "Bacterial features.", "Endosymbiosis"],
        ["HARD", "A cubic cell 10 µm on a side has a volume of", ["1 pL", "1 nL", "10 pL", "0.1 pL"], "A", "1000 µm³ = 10⁻¹² L.", "Size"],
        ["HARD", "Very-long-chain fatty acids are oxidised first in", ["peroxisomes", "lysosomes", "the Golgi", "the nucleus"], "A", "Adrenoleukodystrophy when defective.", "Organelles"],
      ],
    },
    "Cell cycle and its control": {
      lesson: [
        { id: "ph", type: "text", heading: "Phases", body: "Interphase has G1 (growth), S (DNA replication) and G2; M phase has prophase, prometaphase, metaphase, anaphase and telophase, followed by cytokinesis. Non-dividing cells rest in G0." },
        { id: "ctrl", type: "table", caption: "Control", headers: ["Point", "Key players"], rows: [["G1 progression", "Cyclin D–CDK4/6 phosphorylates Rb, releasing E2F"], ["G1/S", "Cyclin E–CDK2"], ["G2/M", "Cyclin B–CDK1 (MPF)"], ["DNA damage checkpoint", "p53 induces p21, which inhibits CDKs"], ["Spindle checkpoint", "APC/C–Cdc20 degrades securin; separase cleaves cohesin"]] },
        { id: "f", type: "formula", label: "Phase durations (asynchronous culture, approx.)", expression: "duration of phase ≈ fraction of cells in that phase × cycle time" },
      ],
      mcqs: [
        ["EASY", "DNA is replicated during", ["S phase", "G1 phase", "M phase", "G0"], "A", "Synthesis.", "Phases"],
        ["EASY", "Maturation-promoting factor is", ["cyclin B–CDK1", "cyclin D–CDK4", "p53", "Rb"], "A", "Drives mitosis.", "Control"],
        ["MEDIUM", "p53 halts the cycle after DNA damage mainly by inducing", ["p21", "cyclin B", "E2F", "securin"], "A", "CDK inhibitor.", "Checkpoints"],
        ["MEDIUM", "Separation of sister chromatids at anaphase requires degradation of", ["securin", "cyclin D", "p21", "Rb"], "A", "Frees separase.", "Checkpoints"],
        ["HARD", "In a culture with a 24 h cycle, 20% of cells are in mitosis. M phase lasts about", ["4.8 h", "2.4 h", "20 h", "1.2 h"], "A", "0.2 × 24.", "Durations"],
        ["HARD", "A cell dividing every 24 h for 10 days gives about", ["1024 cells", "240 cells", "20 cells", "10⁶ cells"], "A", "2¹⁰.", "Growth"],
      ],
    },
    "Cell signalling and signal transduction": {
      lesson: [
        { id: "types", type: "text", heading: "Modes", body: "Signals act at a distance (endocrine), nearby (paracrine), on the sender (autocrine) or by direct contact (juxtacrine, as in Notch–Delta signalling, a non-cell-autonomous mechanism that lets one cell control its neighbour's fate)." },
        { id: "rec", type: "table", caption: "Receptor classes", headers: ["Receptor", "Pathway"], rows: [["GPCR – Gs / Gi", "Adenylyl cyclase ↑/↓ → cAMP → PKA"], ["GPCR – Gq", "PLC → IP₃ (Ca²⁺ release) + DAG (PKC)"], ["Receptor tyrosine kinase", "Dimerisation, autophosphorylation → Ras–MAPK, PI3K–Akt"], ["Cytokine receptors", "JAK–STAT"], ["Nuclear receptors", "Steroid–receptor complexes regulate genes"], ["Ion-channel receptors", "Ligand-gated channels"]] },
        { id: "amp", type: "callout", variant: "note", body: "Cascades amplify signals enormously; termination uses GTP hydrolysis by G proteins, phosphodiesterases and phosphatases. Cholera toxin locks Gs on; pertussis toxin blocks Gi." },
      ],
      mcqs: [
        ["EASY", "cAMP is produced by", ["adenylyl cyclase", "phospholipase C", "phosphodiesterase", "protein kinase C"], "A", "From ATP.", "Second messengers"],
        ["EASY", "Signalling by direct contact between neighbouring cells is", ["juxtacrine", "endocrine", "autocrine", "exocrine"], "A", "Notch–Delta.", "Modes"],
        ["MEDIUM", "Gq-coupled receptors raise cytosolic Ca²⁺ via", ["IP₃", "cAMP", "cGMP", "nitric oxide"], "A", "PLC pathway.", "GPCRs"],
        ["MEDIUM", "Ras is activated downstream of", ["receptor tyrosine kinases", "nuclear receptors", "ligand-gated ion channels", "JAK–STAT only"], "A", "Grb2–SOS.", "RTKs"],
        ["HARD", "If one receptor activates 100 G proteins and each adenylyl cyclase makes 1000 cAMP, one hormone molecule can yield about", ["10⁵ cAMP", "10³ cAMP", "100 cAMP", "10⁸ cAMP"], "A", "100 × 1000.", "Amplification"],
        ["HARD", "Cholera toxin raises cAMP by", ["preventing Gs from hydrolysing GTP", "blocking Gi", "activating phosphodiesterase", "inhibiting adenylyl cyclase"], "A", "ADP-ribosylates Gsα.", "Toxins"],
      ],
    },
    "Post-translational modifications and protein trafficking": {
      lesson: [
        { id: "ptm", type: "table", caption: "Common modifications", headers: ["Modification", "Feature"], rows: [["Phosphorylation", "Ser/Thr/Tyr by kinases; +80 Da"], ["N-glycosylation", "Asn in Asn-X-Ser/Thr, starts in ER"], ["O-glycosylation", "Ser/Thr, in Golgi"], ["Ubiquitination", "K48-linked chains target proteins to the proteasome (ubiquitin ≈ 8.5 kDa)"], ["Acetylation and methylation", "Histone regulation"], ["Lipidation", "Prenylation, palmitoylation, GPI anchors"], ["Disulphide bonds", "Formed in the ER by PDI"]] },
        { id: "traf", type: "text", heading: "Sorting signals", body: "An N-terminal signal sequence binds SRP, which docks the ribosome at the Sec61 translocon in the ER. COPII vesicles carry cargo to the Golgi; COPI returns escaped ER proteins (KDEL). Lysosomal enzymes are tagged with mannose-6-phosphate (absent in I-cell disease, so the enzymes are secreted). Nuclear proteins carry an NLS (importins, Ran-GTP); mitochondrial proteins an amphipathic presequence (TOM/TIM); peroxisomal proteins an SKL tail." },
      ],
      mcqs: [
        ["EASY", "Proteins are targeted for proteasomal degradation by", ["polyubiquitination", "phosphorylation", "glycosylation", "acetylation"], "A", "K48 chains.", "PTMs"],
        ["EASY", "The signal recognition particle directs ribosomes to the", ["endoplasmic reticulum", "nucleus", "mitochondria", "peroxisome"], "A", "Co-translational import.", "Trafficking"],
        ["MEDIUM", "Lysosomal enzymes are sorted by the tag", ["mannose-6-phosphate", "KDEL", "SKL", "NLS"], "A", "M6P receptor.", "Trafficking"],
        ["MEDIUM", "N-linked glycosylation occurs on", ["asparagine in Asn-X-Ser/Thr", "serine only", "lysine", "cysteine"], "A", "Sequon.", "PTMs"],
        ["HARD", "A chain of four ubiquitins adds a mass of about", ["34 kDa", "8.5 kDa", "17 kDa", "80 kDa"], "A", "4 × 8.5.", "PTMs"],
        ["HARD", "In I-cell disease, lysosomal enzymes are", ["secreted because they lack the M6P tag", "retained in the ER", "sent to the nucleus", "over-active in lysosomes"], "A", "Phosphotransferase defect.", "Disorders"],
      ],
    },
    "Cell death and autophagy": {
      lesson: [
        { id: "apo", type: "text", heading: "Apoptosis", body: "Apoptosis is programmed, non-inflammatory cell death executed by caspases. In the intrinsic pathway, stress activates Bax/Bak (opposed by Bcl-2), cytochrome c leaves mitochondria and forms the apoptosome with Apaf-1, activating caspase-9 and then caspase-3. In the extrinsic pathway, Fas or TNF death receptors activate caspase-8. Hallmarks: shrinkage, chromatin condensation, DNA laddering in ≈ 180 bp steps, membrane blebbing and phosphatidylserine exposure (annexin V staining)." },
        { id: "other", type: "table", caption: "Other death and recycling routes", headers: ["Process", "Key features"], rows: [["Necrosis", "Swelling, lysis, inflammation"], ["Necroptosis", "RIPK1/RIPK3, MLKL"], ["Pyroptosis", "Caspase-1, gasdermin pores"], ["Ferroptosis", "Iron-dependent lipid peroxidation"], ["Autophagy", "mTOR inhibition → ULK1; LC3 marks autophagosomes that fuse with lysosomes"]] },
      ],
      mcqs: [
        ["EASY", "The enzymes that execute apoptosis are", ["caspases", "kinases", "polymerases", "lipases"], "A", "Cysteine proteases.", "Apoptosis"],
        ["EASY", "Unlike necrosis, apoptosis usually", ["causes no inflammation", "causes cell swelling", "ruptures the membrane early", "releases contents widely"], "A", "Orderly removal.", "Comparison"],
        ["MEDIUM", "Release of cytochrome c from mitochondria activates", ["caspase-9 via the apoptosome", "caspase-8 directly", "mTOR", "Bcl-2"], "A", "Intrinsic pathway.", "Apoptosis"],
        ["MEDIUM", "Autophagy is induced when", ["mTOR is inhibited, as in starvation", "nutrients are abundant", "caspase-3 is active", "Bcl-2 is lost"], "A", "Nutrient sensing.", "Autophagy"],
        ["HARD", "Apoptotic DNA laddering would show the third band at about", ["540 bp", "180 bp", "360 bp", "900 bp"], "A", "3 × 180.", "Apoptosis"],
        ["HARD", "Annexin V staining detects apoptosis by binding", ["externalised phosphatidylserine", "fragmented DNA", "active caspase-3", "cytochrome c"], "A", "Membrane flip.", "Detection"],
      ],
    },
    "Extracellular matrix and cell adhesion": {
      lesson: [
        { id: "ecm", type: "table", caption: "ECM components", headers: ["Component", "Feature"], rows: [["Collagen", "Triple helix of Gly-X-Y repeats; hydroxyproline needs vitamin C (scurvy)"], ["Elastin", "Stretch and recoil"], ["Proteoglycans and GAGs", "Hyaluronan, chondroitin sulphate; hydrated gels"], ["Fibronectin", "RGD motif binds integrins"], ["Laminin", "Basal lamina"]] },
        { id: "junc", type: "table", caption: "Cell junctions", headers: ["Junction", "Proteins", "Role"], rows: [["Tight junction", "Claudins, occludin", "Seal between cells"], ["Adherens junction", "Cadherins + actin", "Cell–cell adhesion"], ["Desmosome", "Cadherins + intermediate filaments", "Mechanical strength"], ["Hemidesmosome", "Integrins", "Cell to basal lamina"], ["Gap junction", "Connexins", "Passage of ions and molecules < ≈ 1 kDa"]] },
        { id: "adh", type: "callout", variant: "note", body: "Cadherins are Ca²⁺-dependent and homophilic; integrins (αβ heterodimers) bind ECM and signal both ways; matrix metalloproteinases remodel the ECM, a step in metastasis and epithelial–mesenchymal transition." },
      ],
      mcqs: [
        ["EASY", "Scurvy results from defective synthesis of", ["collagen", "elastin", "keratin", "actin"], "A", "Prolyl hydroxylation.", "ECM"],
        ["EASY", "Junctions that let small molecules pass between cells are", ["gap junctions", "tight junctions", "desmosomes", "hemidesmosomes"], "A", "Connexons.", "Junctions"],
        ["MEDIUM", "Cadherins require", ["Ca²⁺", "Mg²⁺ only", "ATP binding", "zinc fingers"], "A", "Calcium-dependent adhesion.", "Adhesion"],
        ["MEDIUM", "Fibronectin binds integrins through the motif", ["RGD", "KDEL", "SKL", "NLS"], "A", "Arg-Gly-Asp.", "ECM"],
        ["HARD", "A 1000-residue collagen α chain contains glycine residues numbering about", ["333", "100", "500", "250"], "A", "Every third residue.", "Collagen"],
        ["HARD", "Hemidesmosomes anchor epithelial cells to the basal lamina through", ["integrins", "cadherins", "connexins", "claudins"], "A", "Cell–matrix junction.", "Junctions"],
      ],
    },
  },

  "Molecular Biology": {
    "Genes and chromosome structure": {
      lesson: [
        { id: "gene", type: "text", heading: "Gene organisation", body: "A eukaryotic gene has a promoter, transcribed exons and introns, and 5′ and 3′ untranslated regions. The human genome has about 3.1 × 10⁹ bp and roughly 20 000 protein-coding genes, with only about 1.5% coding; genome size does not track complexity (C-value paradox)." },
        { id: "chrom", type: "text", heading: "Chromatin", body: "DNA wraps about 1.65 turns (147 bp) around a histone octamer (two each of H2A, H2B, H3 and H4) to form a nucleosome; H1 binds linker DNA. The 10 nm 'beads on a string' fibre folds further into loops and chromosomes. Euchromatin is open and active; heterochromatin is condensed. Centromeres attach to spindles via kinetochores; telomeres (TTAGGG repeats) protect ends." },
        { id: "f", type: "formula", label: "B-DNA geometry", expression: "10.5 bp per helical turn;  0.34 nm rise per bp" },
      ],
      mcqs: [
        ["EASY", "A nucleosome core contains how many histone proteins?", ["8", "4", "2", "10"], "A", "Octamer.", "Chromatin"],
        ["EASY", "Human telomeres consist of repeats of", ["TTAGGG", "GATC", "CCAAT", "TATA"], "A", "Telomerase template.", "Chromosomes"],
        ["MEDIUM", "Condensed, transcriptionally inactive chromatin is", ["heterochromatin", "euchromatin", "nucleolus", "kinetochore"], "A", "Dense.", "Chromatin"],
        ["MEDIUM", "147 bp wrapped on a nucleosome corresponds to about", ["14 helical turns of DNA", "1.65 helical turns of DNA", "147 helical turns", "4 helical turns"], "A", "147/10.5 (wrapping is 1.65 superhelical turns).", "Geometry"],
        ["HARD", "A haploid human genome of 3.1 × 10⁹ bp stretched out is about", ["1.05 m long", "10.5 m long", "0.1 m long", "3.1 m long"], "A", "3.1 × 10⁹ × 0.34 nm.", "Geometry"],
        ["HARD", "With a nucleosome every 200 bp, a haploid human genome has about", ["1.5 × 10⁷ nucleosomes", "1.5 × 10⁵ nucleosomes", "1.5 × 10⁹ nucleosomes", "3 × 10⁶ nucleosomes"], "A", "3.1 × 10⁹/200.", "Chromatin"],
      ],
    },
    "DNA replication": {
      lesson: [
        { id: "semi", type: "text", heading: "Semiconservative replication", body: "Meselson and Stahl (1958) grew E. coli in ¹⁵N then ¹⁴N: after one generation all DNA was hybrid; after two, half hybrid and half light — each daughter duplex keeps one parental strand." },
        { id: "enz", type: "table", caption: "Replication machinery (E. coli)", headers: ["Protein", "Role"], rows: [["DnaA, DnaB helicase", "Open origin, unwind"], ["Primase", "RNA primers"], ["DNA Pol III", "Main synthesis, 3′→5′ proofreading"], ["DNA Pol I", "Removes primers (5′→3′ exonuclease), fills gaps"], ["Ligase", "Seals nicks"], ["Gyrase (topoisomerase II)", "Relieves supercoiling"], ["SSB", "Protects single strands"]] },
        { id: "lag", type: "text", heading: "Leading and lagging strands", body: "Synthesis is always 5′→3′, so the leading strand is continuous and the lagging strand is made as Okazaki fragments (1–2 kb in bacteria, 100–200 nt in eukaryotes). Eukaryotes use many origins, Pol α–primase, Pol ε (leading) and Pol δ (lagging), and telomerase to finish chromosome ends." },
      ],
      mcqs: [
        ["EASY", "The Meselson–Stahl experiment showed DNA replication is", ["semiconservative", "conservative", "dispersive", "random"], "A", "Density gradient.", "Mechanism"],
        ["EASY", "RNA primers are made by", ["primase", "DNA ligase", "helicase", "telomerase"], "A", "Starts synthesis.", "Enzymes"],
        ["MEDIUM", "Okazaki fragments are made on the", ["lagging strand", "leading strand", "template only", "RNA primer"], "A", "Discontinuous.", "Strands"],
        ["MEDIUM", "After three generations in ¹⁴N, the fraction of hybrid DNA is", ["25%", "50%", "12.5%", "0%"], "A", "2 of 8 duplexes.", "Meselson–Stahl"],
        ["HARD", "E. coli (4.6 Mb) replicated by two forks at 1000 nt/s takes about", ["38 minutes", "77 minutes", "19 minutes", "4.6 minutes"], "A", "4.6 × 10⁶/2000 s.", "Kinetics"],
        ["HARD", "A 3 × 10⁹ bp genome with 30 000 origins (two forks each) at 50 nt/s replicates in about", ["17 minutes", "2.8 hours", "1.7 minutes", "28 hours"], "A", "3 × 10⁹/(60 000 × 50) s.", "Kinetics"],
      ],
    },
    "Transcription and RNA processing": {
      lesson: [
        { id: "prok", type: "text", heading: "Prokaryotes", body: "RNA polymerase core (α₂ββ′ω) with σ⁷⁰ recognises −35 (TTGACA) and −10 (TATAAT, Pribnow box) sequences. Termination is rho-independent (GC-rich hairpin followed by U's) or rho-dependent. Rifampicin inhibits bacterial RNA polymerase." },
        { id: "euk", type: "table", caption: "Eukaryotic RNA polymerases", headers: ["Polymerase", "Products"], rows: [["Pol I", "28S, 18S, 5.8S rRNA"], ["Pol II", "mRNA, most snRNAs, miRNAs (highly sensitive to α-amanitin)"], ["Pol III", "tRNA, 5S rRNA, U6 snRNA"]] },
        { id: "proc", type: "text", heading: "Processing", body: "Pre-mRNA receives a 7-methylguanosine cap (5′–5′ triphosphate link), a poly(A) tail after cleavage downstream of AAUAAA, and is spliced by the spliceosome (U1, U2, U4, U5, U6 snRNPs) at GU…AG intron boundaries via a branch-point A lariat. Alternative splicing produces several proteins from one gene." },
      ],
      mcqs: [
        ["EASY", "Eukaryotic mRNA is transcribed by", ["RNA polymerase II", "RNA polymerase I", "RNA polymerase III", "primase"], "A", "Pol II.", "Polymerases"],
        ["EASY", "Most introns begin with", ["GU", "AG", "AUG", "UAA"], "A", "GU…AG rule.", "Splicing"],
        ["MEDIUM", "The bacterial −10 promoter element is the", ["Pribnow box (TATAAT)", "TATA box at −30", "Shine–Dalgarno sequence", "CAAT box"], "A", "σ⁷⁰ recognition.", "Prokaryotes"],
        ["MEDIUM", "Rifampicin kills bacteria by inhibiting", ["RNA polymerase", "DNA gyrase", "ribosomes", "cell-wall synthesis"], "A", "β subunit.", "Prokaryotes"],
        ["HARD", "At 50 nt/s, transcribing a 30 kb gene takes about", ["10 minutes", "1 minute", "100 minutes", "30 seconds"], "A", "30 000/50 s.", "Kinetics"],
        ["HARD", "A gene with three cassette exons each independently included or skipped can make up to", ["8 mRNA isoforms", "3 isoforms", "6 isoforms", "9 isoforms"], "A", "2³.", "Alternative splicing"],
      ],
    },
    Translation: {
      lesson: [
        { id: "ribo", type: "table", caption: "Ribosomes", headers: ["Feature", "Prokaryotes", "Eukaryotes"], rows: [["Ribosome", "70S (50S + 30S)", "80S (60S + 40S)"], ["Start", "Shine–Dalgarno + fMet-tRNA", "5′ cap scanning to Kozak AUG; Met-tRNA"], ["Coupling", "Transcription and translation coupled", "Separated by nucleus"]] },
        { id: "steps", type: "text", heading: "Steps", body: "Aminoacyl-tRNA synthetases charge tRNAs (2 high-energy bonds). EF-Tu (eEF1A) brings aminoacyl-tRNA to the A site; the 23S rRNA peptidyl transferase (a ribozyme) forms the peptide bond; EF-G (eEF2) translocates. Release factors act at UAA, UAG and UGA. Each peptide bond costs about four high-energy bonds. Wobble pairing lets one tRNA read several codons." },
        { id: "abx", type: "table", caption: "Antibiotics acting on translation", headers: ["Drug", "Target"], rows: [["Streptomycin, tetracycline", "30S subunit"], ["Chloramphenicol, erythromycin", "50S subunit"], ["Puromycin", "Mimics tRNA, premature release"], ["Cycloheximide", "Eukaryotic 60S"]] },
      ],
      mcqs: [
        ["EASY", "Peptide bonds are formed by", ["the ribosomal RNA (peptidyl transferase)", "aminoacyl-tRNA synthetase", "EF-G", "release factors"], "A", "Ribozyme.", "Steps"],
        ["EASY", "Translation in bacteria starts with", ["formyl-methionine", "methionine without modification", "alanine", "serine"], "A", "fMet-tRNA.", "Initiation"],
        ["MEDIUM", "The Shine–Dalgarno sequence pairs with", ["16S rRNA", "23S rRNA", "the poly(A) tail", "the 5′ cap"], "A", "Ribosome binding site.", "Initiation"],
        ["MEDIUM", "Chloramphenicol blocks", ["peptidyl transferase on the 50S subunit", "the 30S A site", "RNA polymerase", "DNA gyrase"], "A", "50S.", "Antibiotics"],
        ["HARD", "A 300-residue protein needs about how many high-energy bonds for elongation and charging?", ["≈ 1200", "≈ 300", "≈ 600", "≈ 3000"], "A", "299 × 4.", "Energetics"],
        ["HARD", "Its coding sequence including the stop codon is", ["903 nucleotides", "900 nucleotides", "300 nucleotides", "906 nucleotides"], "A", "301 codons × 3.", "Coding"],
      ],
    },
    "Regulation of gene expression in eukaryotes": {
      lesson: [
        { id: "levels", type: "table", caption: "Levels of control", headers: ["Level", "Mechanisms"], rows: [["Chromatin", "Histone acetylation (HATs) opens, deacetylation (HDACs) closes; CpG methylation silences"], ["Transcription", "Activators and repressors (zinc finger, helix–turn–helix, leucine zipper, bHLH) at promoters, enhancers and silencers"], ["RNA processing", "Alternative splicing, editing"], ["mRNA stability and export", "AU-rich elements, miRNAs"], ["Translation", "Iron-responsive elements (ferritin, transferrin receptor), eIF2α phosphorylation"], ["Protein", "Modification and degradation"]] },
        { id: "f", type: "formula", label: "Steady-state mRNA", expression: "molecules per cell ≈ synthesis rate × t½/ln 2  (longer half-life → more mRNA)" },
      ],
      mcqs: [
        ["EASY", "Histone acetylation generally", ["opens chromatin and activates transcription", "silences genes", "methylates DNA", "degrades mRNA"], "A", "Neutralises lysines.", "Chromatin"],
        ["EASY", "Distant DNA elements that boost transcription are", ["enhancers", "introns", "telomeres", "origins"], "A", "Position-independent.", "Transcription"],
        ["MEDIUM", "DNA methylation at CpG islands in promoters usually", ["silences genes", "activates genes", "removes histones", "causes splicing"], "A", "Epigenetic repression.", "Chromatin"],
        ["MEDIUM", "Iron controls ferritin translation through", ["iron-responsive elements bound by IRPs", "histone acetylation", "alternative splicing", "DNA methylation"], "A", "5′ UTR IRE.", "Translation"],
        ["HARD", "With 10 transcripts made per hour and a 2 h half-life, steady-state mRNA is about", ["29 molecules", "20 molecules", "5 molecules", "14 molecules"], "A", "10 × 2/0.693.", "Steady state"],
        ["HARD", "An activator raising transcription from 2 to 50 transcripts per hour gives an induction of", ["25-fold", "48-fold", "2.5-fold", "100-fold"], "A", "50/2.", "Induction"],
      ],
    },
    "Non-coding RNA and RNA interference": {
      lesson: [
        { id: "mir", type: "text", heading: "miRNA pathway", body: "Primary miRNAs are cut by Drosha–DGCR8 in the nucleus, exported by exportin-5, cut by Dicer into ≈ 22 nt duplexes and loaded into RISC with Argonaute. The seed region (nucleotides 2–8) pairs imperfectly with 3′ UTRs, repressing translation and destabilising mRNA. lin-4 and let-7 were first found in C. elegans." },
        { id: "si", type: "text", heading: "siRNA and RNAi", body: "Long double-stranded RNA is diced into siRNAs that pair perfectly with targets and direct Ago2 to cleave them (Fire and Mello, 1998). RNAi is used for gene knockdown (shRNA vectors) and as therapy (e.g. patisiran). piRNAs silence transposons in germ cells; long non-coding RNAs such as XIST coat the inactive X." },
        { id: "f", type: "formula", label: "Chance seed matches", expression: "probability of a given 7-nt match at a random site = 1/4⁷ ≈ 6.1 × 10⁻⁵" },
      ],
      mcqs: [
        ["EASY", "The enzyme that cuts double-stranded RNA into siRNAs is", ["Dicer", "Drosha", "RNase H", "reverse transcriptase"], "A", "RNase III family.", "RNAi"],
        ["EASY", "RNA interference was described in C. elegans by", ["Fire and Mello", "Watson and Crick", "Köhler and Milstein", "Jacob and Monod"], "A", "1998.", "History"],
        ["MEDIUM", "miRNAs recognise targets mainly through", ["the seed region (nt 2–8)", "perfect full-length pairing always", "the poly(A) tail", "the 5′ cap"], "A", "Imperfect pairing.", "miRNA"],
        ["MEDIUM", "X-chromosome inactivation is driven by the lncRNA", ["XIST", "HOTAIR", "let-7", "U6"], "A", "Coats inactive X.", "lncRNA"],
        ["HARD", "The probability that a random 7-nt site matches a given seed is about", ["6.1 × 10⁻⁵", "1.4 × 10⁻²", "2.4 × 10⁻⁴", "1.6 × 10⁻⁵"], "A", "1/16 384.", "Seed matching"],
        ["HARD", "A random 3000-nt 3′ UTR is expected to contain matches to a given 7-nt seed about", ["0.18 times", "18 times", "1.8 times", "0.018 times"], "A", "3000/16 384.", "Seed matching"],
      ],
    },
    "Mutation, DNA damage and repair": {
      lesson: [
        { id: "dam", type: "table", caption: "Damage and mutagens", headers: ["Agent", "Lesion or effect"], rows: [["Spontaneous deamination", "C → U; 5-methyl-C → T"], ["Depurination", "Abasic sites"], ["Base analogues (5-bromouracil)", "Transitions"], ["Alkylating agents (EMS)", "G·C → A·T transitions"], ["Intercalators (acridines)", "Frameshifts"], ["UV light", "Thymine dimers, 6-4 photoproducts"], ["Ionising radiation", "Double-strand breaks"]] },
        { id: "rep", type: "table", caption: "Repair pathways", headers: ["Pathway", "Fixes", "Defect"], rows: [["Direct reversal", "Photolyase, MGMT (O⁶-methyl-G)", "—"], ["Base excision", "Damaged single bases (glycosylases)", "—"], ["Nucleotide excision", "Bulky lesions, UV dimers", "Xeroderma pigmentosum"], ["Mismatch repair", "Replication errors (MutS, MutL, MutH)", "Lynch syndrome"], ["Homologous recombination", "Double-strand breaks, accurate", "BRCA1/2"], ["Non-homologous end joining", "Double-strand breaks, error-prone (Ku70/80)", "—"]] },
        { id: "ames", type: "callout", variant: "note", body: "The Ames test counts His⁺ revertants of Salmonella his⁻ strains exposed to a chemical (with liver S9 extract) as a screen for mutagens. In E. coli, the SOS response (RecA, LexA) induces error-prone translesion polymerases." },
      ],
      mcqs: [
        ["EASY", "UV light mainly produces", ["thymine dimers", "double-strand breaks", "frameshifts", "depurination"], "A", "Cyclobutane dimers.", "Damage"],
        ["EASY", "Xeroderma pigmentosum is a defect in", ["nucleotide excision repair", "mismatch repair", "homologous recombination", "base excision repair"], "A", "UV sensitivity.", "Repair"],
        ["MEDIUM", "Acridine dyes cause mainly", ["frameshift mutations", "transitions", "transversions only", "thymine dimers"], "A", "Intercalation.", "Mutagens"],
        ["MEDIUM", "In E. coli mismatch repair, the parental strand is recognised by", ["Dam methylation of GATC", "uracil content", "RNA primers", "ubiquitin"], "A", "Hemimethylated DNA.", "Repair"],
        ["HARD", "In an Ames test, 200 revertants with a chemical against 20 spontaneous gives a", ["10-fold increase, indicating a mutagen", "2-fold increase", "100-fold increase", "no effect"], "A", "200/20.", "Ames test"],
        ["HARD", "With a mutation rate of 10⁻⁶ per gene per division, a culture of 10⁹ cells contains about", ["1000 new mutants", "10 new mutants", "10⁶ new mutants", "1 new mutant"], "A", "10⁹ × 10⁻⁶.", "Mutation rate"],
      ],
    },
  },
};
