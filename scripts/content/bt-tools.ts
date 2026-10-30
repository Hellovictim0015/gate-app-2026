// BT · Recombinant DNA Technology and Molecular, Analytical and Computational Tools topics not shared with other
// branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BT_TOOLS: Record<string, Record<string, TopicContent>> = {
  "Recombinant DNA Technology": {
    "Restriction and modifying enzymes": {
      lesson: [
        { id: "re", type: "text", heading: "Restriction enzymes", body: "Type II restriction endonucleases cut within short palindromic sites, leaving 5′ overhangs (EcoRI, G^AATTC), 3′ overhangs (PstI) or blunt ends (SmaI). Host DNA is protected by methylation of the same sites. Isoschizomers share a site and cut position; neoschizomers share a site but cut elsewhere. Excess enzyme or glycerol can cause relaxed 'star activity'." },
        { id: "f", type: "formula", label: "Site frequency and fragments", expression: "a random n-base site occurs once per 4ⁿ bp (4-cutter 256, 6-cutter 4096, 8-cutter 65 536);  n cuts give n + 1 fragments in linear DNA, n in circular DNA" },
        { id: "mod", type: "table", caption: "Modifying enzymes", headers: ["Enzyme", "Use"], rows: [["T4 DNA ligase", "Joins ends"], ["Alkaline phosphatase", "Removes 5′ phosphates to stop vector self-ligation"], ["Polynucleotide kinase", "Adds 5′ phosphates; end-labelling"], ["Klenow fragment", "Fills in 5′ overhangs"], ["Terminal transferase", "Adds homopolymer tails"], ["Reverse transcriptase", "RNA → cDNA"]] },
      ],
      mcqs: [
        ["EASY", "EcoRI recognises", ["GAATTC", "GGATCC", "AAGCTT", "CCCGGG"], "A", "Leaves AATT overhangs.", "Restriction enzymes"],
        ["EASY", "Treating a cut vector with alkaline phosphatase prevents", ["vector self-ligation", "insert ligation", "transformation", "DNA replication"], "A", "No 5′ phosphate.", "Modifying enzymes"],
        ["MEDIUM", "Enzymes recognising the same site and cutting at the same position are", ["isoschizomers", "neoschizomers", "isozymes", "homing endonucleases"], "A", "Same specificity.", "Restriction enzymes"],
        ["MEDIUM", "A circular plasmid cut at 3 sites gives", ["3 fragments", "4 fragments", "2 fragments", "6 fragments"], "A", "Circular.", "Fragments"],
        ["HARD", "A random 6-bp site is expected once every", ["4096 bp", "256 bp", "1024 bp", "65 536 bp"], "A", "4⁶.", "Frequency"],
        ["HARD", "In the 48.5 kb λ genome, a random 6-cutter is expected to cut about", ["12 times", "48 times", "3 times", "190 times"], "A", "48 500/4096.", "Frequency"],
      ],
    },
    "Cloning vectors": {
      lesson: [
        { id: "tab", type: "table", caption: "Vectors and insert sizes", headers: ["Vector", "Insert", "Feature"], rows: [["Plasmids (pBR322, pUC)", "< ≈ 10 kb", "Antibiotic markers; pUC has lacZα blue–white screening"], ["λ replacement vectors", "≈ 9–23 kb", "Packaging limit ≈ 37–52 kb"], ["Cosmids", "≈ 35–45 kb", "cos sites, packaged in λ heads"], ["BACs", "≈ 100–300 kb", "F-plasmid based, single copy, stable"], ["YACs", "Up to ≈ 1–2 Mb", "Centromere, telomeres, ARS"], ["Viral vectors", "AAV ≈ 4.7 kb; lentivirus ≈ 8 kb", "Gene delivery to animal cells"]] },
        { id: "bw", type: "text", heading: "Screening recombinants", body: "In pUC vectors, an insert in the multiple cloning site disrupts lacZα, so recombinant colonies are white and non-recombinants blue on X-gal with IPTG. In pBR322, insertion into the tet gene inactivates tetracycline resistance (insertional inactivation)." },
        { id: "f", type: "formula", label: "Transformation efficiency", expression: "transformants per µg = colonies/(µg of DNA actually plated)" },
      ],
      mcqs: [
        ["EASY", "In blue–white screening, recombinant colonies are", ["white", "blue", "red", "green"], "A", "lacZα disrupted.", "Screening"],
        ["EASY", "The vector that carries the largest inserts is the", ["YAC", "plasmid", "cosmid", "λ vector"], "A", "Megabase inserts.", "Vectors"],
        ["MEDIUM", "Cosmids are packaged into phage heads because they carry", ["cos sites", "T-DNA borders", "telomeres", "an F factor"], "A", "λ packaging.", "Vectors"],
        ["MEDIUM", "BACs are based on", ["the E. coli F plasmid", "the Ti plasmid", "yeast 2µ plasmid", "λ phage"], "A", "Single-copy.", "Vectors"],
        ["HARD", "Using 0.1 ng of DNA and plating one-tenth of the cells gives 50 colonies. The efficiency is", ["5 × 10⁶ per µg", "5 × 10⁵ per µg", "5 × 10⁷ per µg", "5 × 10⁴ per µg"], "A", "50/(0.01 ng) = 5000/ng.", "Efficiency"],
        ["HARD", "Loss of tetracycline resistance after cloning into pBR322 is", ["insertional inactivation", "blue–white screening", "complementation", "transduction"], "A", "Insert in tet gene.", "Screening"],
      ],
    },
    "Expression vectors and recombinant protein production": {
      lesson: [
        { id: "el", type: "table", caption: "Expression vector elements", headers: ["Element", "Examples"], rows: [["Promoter", "lac/tac (IPTG), T7 (with T7 RNA polymerase in BL21(DE3)), araBAD, AOX1, CMV"], ["Translation start", "Shine–Dalgarno or Kozak sequence, ATG"], ["Tags and fusions", "His₆, GST, MBP, SUMO, thioredoxin"], ["Secretion signal", "pelB for E. coli periplasm"], ["Terminator, origin, marker", "Stable transcripts, copy number, selection"]] },
        { id: "opt", type: "text", heading: "Optimisation", body: "Leaky expression of toxic proteins is reduced with lacIᵠ or pLysS. Low induction temperatures (≈ 18–25 °C), solubility tags and codon optimisation reduce inclusion bodies; insoluble protein can be solubilised in urea or guanidine and refolded by dilution or dialysis." },
        { id: "f", type: "formula", label: "Handy numbers", expression: "IPTG M = 238 g/mol;  OD₆₀₀ of 1 ≈ 8 × 10⁸ E. coli cells/mL" },
      ],
      mcqs: [
        ["EASY", "Expression from the lac or tac promoter is induced with", ["IPTG", "arabinose", "methanol", "tetracycline"], "A", "Non-metabolisable inducer.", "Promoters"],
        ["EASY", "The T7 promoter requires", ["T7 RNA polymerase", "E. coli σ⁷⁰ only", "RNA polymerase II", "reverse transcriptase"], "A", "BL21(DE3).", "Promoters"],
        ["MEDIUM", "The pelB leader sequence directs a protein to the", ["periplasm", "nucleus", "cytoplasm only", "outer membrane only"], "A", "Secretion.", "Signals"],
        ["MEDIUM", "Lowering the induction temperature mainly helps to", ["reduce inclusion bodies", "raise plasmid copy number", "kill cells", "remove tags"], "A", "Slower folding.", "Optimisation"],
        ["HARD", "Making 1 L of 1 mM IPTG needs about", ["238 mg", "23.8 mg", "2.38 g", "1 mg"], "A", "10⁻³ mol × 238 g/mol.", "Calculation"],
        ["HARD", "A culture at OD₆₀₀ = 2.5 contains about", ["2 × 10⁹ cells/mL", "2 × 10⁸ cells/mL", "8 × 10⁸ cells/mL", "2 × 10¹⁰ cells/mL"], "A", "2.5 × 8 × 10⁸.", "Calculation"],
      ],
    },
    "cDNA and genomic libraries": {
      lesson: [
        { id: "gen", type: "text", heading: "Genomic libraries", body: "Genomic DNA is partially digested (e.g. Sau3AI) into overlapping fragments and cloned in high-capacity vectors (cosmids, BACs). The library contains introns and non-coding DNA and represents the whole genome." },
        { id: "cdna", type: "text", heading: "cDNA libraries", body: "mRNA is isolated with oligo(dT), copied by reverse transcriptase, made double-stranded (RNase H and DNA polymerase I) and cloned. cDNA lacks introns, so it can be expressed in bacteria, and its composition reflects the genes active in that tissue. Libraries are screened by colony hybridisation with labelled probes, by antibodies (expression libraries) or by PCR." },
        { id: "f", type: "formula", label: "Clones needed (Clarke–Carbon)", expression: "N = ln(1 − P)/ln(1 − f)  (P = probability of including a sequence, f = insert size/genome size)" },
      ],
      mcqs: [
        ["EASY", "A cDNA library is made from", ["mRNA", "genomic DNA", "rRNA", "plasmid DNA"], "A", "Reverse transcription.", "cDNA"],
        ["EASY", "cDNA clones lack", ["introns", "exons", "a poly(A) stretch", "coding sequence"], "A", "Processed mRNA.", "cDNA"],
        ["MEDIUM", "mRNA is purified for cDNA synthesis using", ["oligo(dT)", "random hexamers only", "protein A", "Ni-NTA"], "A", "Poly(A) tails.", "cDNA"],
        ["MEDIUM", "Partial digestion with Sau3AI is used for genomic libraries to produce", ["overlapping random fragments", "complete digests only", "cDNA", "RNA"], "A", "Representative coverage.", "Genomic"],
        ["HARD", "For 99% coverage of a 4.6 Mb genome with 20 kb inserts, the number of clones needed is about", ["1060", "230", "460", "4600"], "A", "ln 0.01/ln(1 − 20/4600).", "Library size"],
        ["HARD", "For 99% coverage of a 3.1 Gb genome with 150 kb BAC inserts, about", ["95 000 clones", "21 000 clones", "9500 clones", "950 000 clones"], "A", "4.605/(1.5 × 10⁵/3.1 × 10⁹).", "Library size"],
      ],
    },
    "Gene targeting and recombination-based cloning": {
      lesson: [
        { id: "meth", type: "table", caption: "Recombination-based methods", headers: ["Method", "Principle"], rows: [["Yeast homologous recombination", "Efficient assembly via shared ends"], ["Recombineering (λ Red: Exo, Beta, Gam)", "Edits E. coli DNA using ≈ 50 bp homology arms"], ["Gateway cloning", "λ att sites; BP and LR reactions; ccdB counter-selection"], ["Gibson assembly", "5′ exonuclease, polymerase and ligase join fragments with 20–40 bp overlaps"], ["Golden Gate", "Type IIS enzymes (BsaI) cut outside their sites, giving custom 4-nt overhangs"], ["Cre–lox, Flp–FRT", "Site-specific recombination"]] },
        { id: "gt", type: "text", heading: "Gene targeting", body: "Gene targeting replaces or disrupts a chosen gene by homologous recombination with a donor carrying homology arms, now often stimulated by a CRISPR-induced double-strand break. TA cloning exploits the single 3′ A added by Taq polymerase." },
      ],
      mcqs: [
        ["EASY", "Gibson assembly joins DNA fragments that share", ["overlapping end sequences", "identical restriction sites only", "att sites", "loxP sites"], "A", "One-pot reaction.", "Methods"],
        ["EASY", "Gateway cloning is based on recombination sites from", ["phage λ", "phage T7", "Agrobacterium", "yeast 2µ plasmid"], "A", "att sites.", "Methods"],
        ["MEDIUM", "Golden Gate assembly relies on type IIS enzymes that", ["cut outside their recognition sequence", "cut within palindromes", "need no Mg²⁺", "only nick DNA"], "A", "Custom overhangs.", "Methods"],
        ["MEDIUM", "λ Red recombineering needs homology arms of about", ["50 bp", "5 kb", "500 kb", "5 bp"], "A", "Short arms.", "Methods"],
        ["HARD", "A 4-nt overhang generated by BsaI can take a number of different sequences equal to", ["256", "16", "64", "4096"], "A", "4⁴.", "Golden Gate"],
        ["HARD", "TA cloning works because Taq polymerase adds to PCR products", ["a single 3′ A overhang", "a 5′ phosphate", "blunt ends only", "a poly(A) tail"], "A", "Template-independent.", "TA cloning"],
      ],
    },
  },

  "Molecular Tools": {
    "Polymerase chain reaction": {
      lesson: [
        { id: "steps", type: "text", heading: "Cycle", body: "Each cycle denatures DNA (94–98 °C), anneals primers (≈ Tm − 5 °C) and extends them (72 °C) with a thermostable polymerase. Taq lacks proofreading (error rate ≈ 10⁻⁵–10⁻⁴ per base); Pfu and other proofreading enzymes are more accurate. Primers are usually 18–25 nt with 40–60% GC." },
        { id: "f", type: "formula", label: "Key relations", expression: "copies = N₀2ⁿ (ideal);  Wallace Tm = 2(A + T) + 4(G + C) °C;  qPCR fold change = 2^(−ΔΔCt);  efficiency = 10^(−1/slope) − 1" },
        { id: "var", type: "callout", variant: "note", body: "Variants: RT-PCR (from RNA), real-time qPCR (SYBR Green or TaqMan probes; Ct is the cycle crossing threshold), multiplex, nested, hot-start and digital PCR." },
      ],
      mcqs: [
        ["EASY", "The extension step of PCR is usually at", ["72 °C", "94 °C", "55 °C", "37 °C"], "A", "Taq optimum.", "Cycle"],
        ["EASY", "Taq polymerase came from", ["Thermus aquaticus", "E. coli", "Pyrococcus furiosus", "T4 phage"], "A", "Thermophile.", "Enzymes"],
        ["MEDIUM", "A 20-mer with 10 A/T and 10 G/C has a Wallace Tm of", ["60 °C", "40 °C", "80 °C", "50 °C"], "A", "2 × 10 + 4 × 10.", "Primers"],
        ["MEDIUM", "A ΔΔCt of −3 corresponds to expression", ["8-fold higher", "3-fold higher", "8-fold lower", "1/3 lower"], "A", "2³.", "qPCR"],
        ["HARD", "Starting from one copy, 30 ideal cycles give about", ["1.07 × 10⁹ copies", "60 copies", "900 copies", "3 × 10⁴ copies"], "A", "2³⁰.", "Amplification"],
        ["HARD", "A qPCR standard curve slope of −3.32 means an efficiency of about", ["100%", "90%", "50%", "332%"], "A", "10^(1/3.32) − 1.", "qPCR"],
      ],
    },
    "DNA sequencing: Sanger and next-generation": {
      lesson: [
        { id: "sanger", type: "text", heading: "Sanger sequencing", body: "Chain-terminating dideoxynucleotides (ddNTPs, lacking a 3′-OH) stop extension; fluorescently labelled fragments are separated by capillary electrophoresis, giving reads of about 800–1000 bp with high accuracy." },
        { id: "ngs", type: "table", caption: "Next-generation platforms", headers: ["Platform", "Principle", "Reads"], rows: [["Illumina", "Bridge amplification, reversible terminators", "50–300 bp, very high throughput"], ["Ion Torrent", "pH change on nucleotide incorporation", "≈ 200–400 bp"], ["PacBio SMRT", "Single-molecule real-time; HiFi consensus", "10–25 kb"], ["Oxford Nanopore", "Current change as DNA passes a pore", "Up to > 100 kb"]] },
        { id: "f", type: "formula", label: "Coverage and quality", expression: "coverage C = LN/G;  fraction of genome unsequenced ≈ e^(−C) (Lander–Waterman);  Phred Q = −10 log₁₀P(error)" },
      ],
      mcqs: [
        ["EASY", "Sanger sequencing terminates chains using", ["dideoxynucleotides", "RNA primers", "restriction enzymes", "ligase"], "A", "No 3′-OH.", "Sanger"],
        ["EASY", "Nanopore sequencing detects bases by", ["changes in ionic current", "fluorescent terminators", "pH change", "radioactivity"], "A", "Pore.", "Platforms"],
        ["MEDIUM", "A Phred quality score of 30 means a base-call error probability of", ["0.1%", "1%", "3%", "0.01%"], "A", "10⁻³.", "Quality"],
        ["MEDIUM", "Illumina sequencing uses", ["reversible terminators and bridge amplification", "ddNTPs in capillaries", "pH sensing", "single-molecule pores"], "A", "Sequencing by synthesis.", "Platforms"],
        ["HARD", "30× coverage of a 3.1 Gb genome with 150 bp reads needs about", ["6.2 × 10⁸ reads", "6.2 × 10⁶ reads", "2 × 10⁷ reads", "9.3 × 10¹⁰ reads"], "A", "3.1 × 10⁹ × 30/150.", "Coverage"],
        ["HARD", "At 5× coverage, the expected unsequenced fraction of the genome is about", ["0.7%", "5%", "20%", "0.07%"], "A", "e^(−5).", "Coverage"],
      ],
    },
    "Blotting and in situ hybridisation": {
      lesson: [
        { id: "blots", type: "table", caption: "Blots", headers: ["Blot", "Target", "Probe"], rows: [["Southern", "DNA (digested, separated, denatured)", "Labelled nucleic acid"], ["Northern", "RNA", "Labelled nucleic acid"], ["Western", "Protein (SDS-PAGE)", "Antibodies"]] },
        { id: "ish", type: "text", heading: "In situ hybridisation", body: "Probes hybridise to nucleic acids inside fixed cells or tissues: FISH maps genes on chromosomes and detects rearrangements; RNA in situ hybridisation shows where genes are expressed. Probes are labelled with ³²P, digoxigenin, biotin or fluorophores. High temperature and low salt raise stringency, so only well-matched hybrids survive." },
        { id: "f", type: "formula", label: "Hybrid melting temperature", expression: "Tm = 81.5 + 16.6 log₁₀[Na⁺] + 0.41(%GC) − 600/L;  each 1% mismatch lowers Tm by ≈ 1 °C" },
      ],
      mcqs: [
        ["EASY", "Northern blotting detects", ["RNA", "DNA", "protein", "lipids"], "A", "Named by analogy.", "Blots"],
        ["EASY", "Southern blotting was developed by", ["Edwin Southern", "Kary Mullis", "Frederick Sanger", "Paul Berg"], "A", "1975.", "History"],
        ["MEDIUM", "Raising hybridisation temperature and lowering salt makes binding", ["more stringent", "less stringent", "unchanged", "non-specific"], "A", "Only matched hybrids remain.", "Stringency"],
        ["MEDIUM", "Locating a gene on a metaphase chromosome uses", ["FISH", "Western blotting", "ELISA", "SDS-PAGE"], "A", "Fluorescent probe.", "In situ"],
        ["HARD", "A 300 bp probe with 50% GC in 0.1 M Na⁺ has a Tm of about", ["83 °C", "100 °C", "65 °C", "72 °C"], "A", "81.5 − 16.6 + 20.5 − 2.", "Tm"],
        ["HARD", "A probe hybridising to a target with 5% mismatch has its Tm lowered by about", ["5 °C", "0.5 °C", "50 °C", "1 °C"], "A", "≈ 1 °C per 1%.", "Tm"],
      ],
    },
    "DNA fingerprinting, RAPD and RFLP": {
      lesson: [
        { id: "mark", type: "table", caption: "Molecular markers", headers: ["Marker", "Basis", "Inheritance"], rows: [["RFLP", "Restriction-site variation, Southern detection", "Codominant"], ["VNTR (minisatellite)", "Repeat number (Jeffreys, 1985)", "Codominant"], ["STR (microsatellite)", "Short repeats, PCR and capillary sizing", "Codominant"], ["RAPD", "Single arbitrary ≈ 10-nt primer", "Dominant, less reproducible"], ["AFLP", "Selective amplification of restriction fragments", "Mostly dominant"], ["SNP", "Single-base variation", "Codominant"]] },
        { id: "use", type: "text", heading: "Uses", body: "Forensic profiling uses panels of STR loci; paternity testing checks that each child allele comes from mother or alleged father; markers also map genes, identify cultivars and assess diversity." },
        { id: "f", type: "formula", label: "Product rule", expression: "random match probability = product of genotype frequencies across independent loci" },
      ],
      mcqs: [
        ["EASY", "Forensic DNA profiles today mainly use", ["STRs", "RAPDs", "AFLPs", "proteins"], "A", "Microsatellites.", "Markers"],
        ["EASY", "DNA fingerprinting with VNTRs was introduced by", ["Alec Jeffreys", "Kary Mullis", "Edwin Southern", "Frederick Sanger"], "A", "1985.", "History"],
        ["MEDIUM", "RAPD markers are usually", ["dominant", "codominant", "sex-linked", "mitochondrial only"], "A", "Presence/absence.", "Markers"],
        ["MEDIUM", "In a paternity test, each band in the child must match", ["either the mother or the true father", "only the father", "only the mother", "neither parent"], "A", "Inheritance.", "Uses"],
        ["HARD", "If a genotype has frequency 0.1 at each of 13 independent loci, the random match probability is", ["10⁻¹³", "1.3", "10⁻¹", "1.3 × 10⁻²"], "A", "0.1¹³.", "Product rule"],
        ["HARD", "RFLP markers detect variation in", ["restriction sites", "repeat number only", "protein charge", "RNA splicing"], "A", "Fragment lengths.", "Markers"],
      ],
    },
    "Site-directed mutagenesis": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Principle"], rows: [["Kunkel method", "Uracil-containing template from dut⁻ ung⁻ E. coli is destroyed after mutagenic synthesis"], ["QuikChange-type PCR", "Complementary mutagenic primers amplify the whole plasmid; DpnI removes methylated parental DNA"], ["Overlap-extension PCR", "Two overlapping mutagenic fragments joined by PCR"], ["Cassette mutagenesis", "Synthetic fragment replaces a region"], ["Saturation mutagenesis", "Degenerate codons (NNK) test all amino acids at a site"]] },
        { id: "use", type: "text", heading: "Uses", body: "Site-directed mutagenesis tests the role of single residues (alanine scanning), changes enzyme specificity or stability and creates protein variants for engineering." },
        { id: "f", type: "formula", label: "Degenerate codons", expression: "NNK (K = G/T): 32 codons coding all 20 amino acids and one stop (TAG);  NNN: 64 codons with three stops" },
      ],
      mcqs: [
        ["EASY", "Site-directed mutagenesis introduces", ["a specific planned change in DNA", "random mutations only", "whole-genome duplication", "chromosome loss"], "A", "Targeted.", "Concept"],
        ["EASY", "DpnI is used after mutagenic PCR because it cuts", ["methylated parental template DNA", "newly synthesised DNA", "RNA", "single strands"], "A", "Requires Gm⁶ATC.", "QuikChange"],
        ["MEDIUM", "Replacing residues one by one with alanine is", ["alanine scanning", "codon optimisation", "error-prone PCR", "DNA shuffling"], "A", "Probes side-chain roles.", "Uses"],
        ["MEDIUM", "The Kunkel method selects against the template because it contains", ["uracil", "methylated adenine", "ribonucleotides", "biotin"], "A", "dut⁻ ung⁻ host.", "Kunkel"],
        ["HARD", "An NNK codon encodes stop codons numbering", ["1", "3", "0", "2"], "A", "Only TAG.", "Degenerate codons"],
        ["HARD", "Saturating three positions with NNK codons gives a codon library size of", ["32 768", "8000", "96", "262 144"], "A", "32³.", "Library size"],
      ],
    },
    "CRISPR–Cas genome editing": {
      lesson: [
        { id: "mech", type: "text", heading: "Mechanism", body: "Streptococcus pyogenes Cas9 is guided by a single-guide RNA whose 20-nt spacer pairs with a target next to an NGG protospacer-adjacent motif (PAM), cutting both strands about 3 bp upstream of the PAM. Non-homologous end joining leaves indels that often knock genes out; homology-directed repair with a donor template makes precise edits. Charpentier and Doudna shared the 2020 Nobel Prize." },
        { id: "var", type: "table", caption: "Variants", headers: ["Tool", "Feature"], rows: [["Cas12a", "T-rich PAM, staggered cut, processes its own crRNA array"], ["Cas13", "Targets RNA; used in diagnostics"], ["Base editors", "C→T or A→G without double-strand breaks"], ["Prime editors", "Reverse transcriptase writes small edits"], ["dCas9", "Catalytically dead; CRISPRi/CRISPRa gene regulation"]] },
        { id: "f", type: "formula", label: "Specificity", expression: "chance of a random exact 20-nt match = 1/4²⁰ ≈ 9 × 10⁻¹³ per site" },
      ],
      mcqs: [
        ["EASY", "SpCas9 requires the PAM sequence", ["NGG", "TTTV", "GAATTC", "AAUAAA"], "A", "Next to the target.", "Mechanism"],
        ["EASY", "Precise insertion of a sequence with CRISPR uses", ["homology-directed repair with a donor template", "NHEJ only", "base editing only", "dCas9"], "A", "HDR.", "Repair"],
        ["MEDIUM", "Indels from NHEJ often knock out genes because about two-thirds of them", ["shift the reading frame", "are in introns", "add stop codons always", "change no bases"], "A", "Not multiples of 3.", "Repair"],
        ["MEDIUM", "Repressing transcription without cutting DNA uses", ["dCas9 (CRISPRi)", "Cas13", "Cas9 nickase only", "restriction enzymes"], "A", "Dead Cas9.", "Variants"],
        ["HARD", "The probability that a random 20-nt site exactly matches a given spacer is about", ["9 × 10⁻¹³", "5 × 10⁻⁸", "10⁻⁴", "10⁻²⁰"], "A", "1/4²⁰.", "Specificity"],
        ["HARD", "In 6 × 10⁹ sites (both strands of a diploid-sized genome), expected exact random matches are about", ["0.005", "5", "0.5", "50"], "A", "6 × 10⁹ × 9 × 10⁻¹³.", "Specificity"],
      ],
    },
    Biosensors: {
      lesson: [
        { id: "parts", type: "text", heading: "Components", body: "A biosensor couples a biological recognition element (enzyme, antibody, nucleic acid, aptamer or whole cell) to a transducer — electrochemical (amperometric, potentiometric, impedimetric), optical (fluorescence, surface plasmon resonance, colorimetric), piezoelectric (quartz crystal microbalance) or thermal — and a signal processor." },
        { id: "glc", type: "text", heading: "Glucose biosensors and lateral flow", body: "First-generation glucose sensors measured O₂ use or H₂O₂ production by glucose oxidase; second-generation sensors use mediators such as ferrocene; third-generation sensors aim for direct electron transfer. Lateral-flow tests (e.g. pregnancy tests detecting hCG with gold-nanoparticle antibodies) are simple optical immunosensors." },
        { id: "f", type: "formula", label: "Performance", expression: "limit of detection = 3σ_blank/sensitivity;  QCM (5 MHz): Δf ≈ −56.6 Hz per µg/cm² of added mass" },
      ],
      mcqs: [
        ["EASY", "The enzyme in most glucose biosensors is", ["glucose oxidase", "lactase", "trypsin", "catalase"], "A", "GOx.", "Glucose"],
        ["EASY", "Home pregnancy tests detect", ["hCG", "insulin", "glucose", "cholesterol"], "A", "Lateral flow.", "Lateral flow"],
        ["MEDIUM", "Second-generation glucose sensors use", ["redox mediators such as ferrocene", "oxygen electrodes only", "direct electron transfer", "radioactive labels"], "A", "Shuttle electrons.", "Glucose"],
        ["MEDIUM", "A quartz crystal microbalance responds to", ["mass bound to the surface", "colour change", "pH only", "temperature only"], "A", "Frequency shift.", "Transducers"],
        ["HARD", "With blank standard deviation 0.02 µA and sensitivity 0.5 µA/mM, the detection limit is", ["0.12 mM", "0.04 mM", "0.012 mM", "1.2 mM"], "A", "3 × 0.02/0.5.", "Performance"],
        ["HARD", "Binding 1 µg/cm² on a 5 MHz QCM shifts its frequency by about", ["−57 Hz", "−5.7 Hz", "−570 Hz", "+57 Hz"], "A", "Sauerbrey.", "QCM"],
      ],
    },
    "DNA–protein and protein–protein interaction methods": {
      lesson: [
        { id: "dna", type: "table", caption: "DNA–protein methods", headers: ["Method", "Principle"], rows: [["EMSA (gel shift)", "Protein-bound DNA migrates more slowly"], ["DNase I footprinting", "Bound protein protects its site from cutting"], ["ChIP and ChIP-seq", "Cross-link, immunoprecipitate, identify bound DNA"], ["Yeast one-hybrid", "Bait DNA activates reporter when prey binds"]] },
        { id: "ppi", type: "table", caption: "Protein–protein methods", headers: ["Method", "Principle"], rows: [["Yeast two-hybrid", "Bait–DNA-binding domain and prey–activation domain reconstitute a transcription factor"], ["Co-immunoprecipitation, GST pull-down", "Partner captured with the bait"], ["FRET", "Energy transfer between nearby fluorophores (1–10 nm)"], ["SPR", "Real-time binding kinetics"], ["ITC", "Heat of binding gives K_D, ΔH, stoichiometry"]] },
        { id: "f", type: "formula", label: "Quantities", expression: "FRET efficiency E = 1/[1 + (r/R₀)⁶];  K_D = k_off/k_on" },
      ],
      mcqs: [
        ["EASY", "A gel shift assay detects", ["protein binding to DNA", "protein mass", "DNA sequence", "RNA splicing"], "A", "EMSA.", "DNA–protein"],
        ["EASY", "The yeast two-hybrid system detects", ["protein–protein interactions", "DNA methylation", "RNA structure", "lipid binding"], "A", "Reconstituted activator.", "Protein–protein"],
        ["MEDIUM", "Genome-wide binding sites of a transcription factor in cells are found by", ["ChIP-seq", "EMSA", "Western blotting", "SDS-PAGE"], "A", "In vivo.", "DNA–protein"],
        ["MEDIUM", "Isothermal titration calorimetry measures", ["heat released or absorbed on binding", "fluorescence", "mass", "radioactivity"], "A", "Thermodynamics.", "Protein–protein"],
        ["HARD", "With k_on = 10⁵ M⁻¹s⁻¹ and k_off = 10⁻³ s⁻¹, the K_D is", ["10 nM", "100 nM", "1 nM", "10 µM"], "A", "10⁻³/10⁵ = 10⁻⁸ M.", "Kinetics"],
        ["HARD", "At a donor–acceptor distance of 2R₀, FRET efficiency is about", ["1.5%", "50%", "25%", "6%"], "A", "1/(1 + 64).", "FRET"],
      ],
    },
    "Genomics and proteomics": {
      lesson: [
        { id: "gen", type: "text", heading: "Genomics", body: "Genomics covers sequencing, assembly and annotation of genomes, comparative genomics across species and functional genomics (knockouts, RNA-seq, genome-wide association studies) linking genes to function." },
        { id: "prot", type: "table", caption: "Proteomics tools", headers: ["Tool", "Use"], rows: [["2D-PAGE", "Isoelectric focusing (pI) then SDS-PAGE (mass)"], ["MALDI-TOF", "Peptide mass fingerprinting"], ["ESI-MS/MS", "Peptide sequencing in shotgun (bottom-up) proteomics"], ["SILAC, iTRAQ/TMT, label-free", "Quantitative proteomics"], ["Affinity purification–MS", "Interaction networks"]] },
        { id: "f", type: "formula", label: "Mass spectrometry", expression: "m/z = (M + z × 1.007)/z ≈ (M + z)/z for protonated ions;  trypsin cuts after K or R (not before P)" },
      ],
      mcqs: [
        ["EASY", "2D gel electrophoresis separates proteins first by", ["isoelectric point", "mass", "hydrophobicity", "shape"], "A", "IEF then SDS-PAGE.", "Proteomics"],
        ["EASY", "Trypsin cleaves proteins after", ["lysine or arginine", "aromatic residues", "proline", "cysteine"], "A", "Basic residues.", "Proteomics"],
        ["MEDIUM", "Identifying proteins from the masses of their tryptic peptides is", ["peptide mass fingerprinting", "Edman degradation", "ELISA", "Western blotting"], "A", "MALDI-TOF.", "Proteomics"],
        ["MEDIUM", "SILAC quantifies proteins by", ["metabolic labelling with heavy amino acids", "antibody staining", "radioactive iodine", "silver staining"], "A", "Isotopes.", "Quantitation"],
        ["HARD", "A 2000 Da peptide carrying two protons appears at m/z of about", ["1001", "2002", "1000", "4000"], "A", "(2000 + 2)/2.", "Mass spectrometry"],
        ["HARD", "A 20 kDa protein carrying 20 protons in ESI appears at m/z of about", ["1001", "20 020", "2000", "400"], "A", "(20 000 + 20)/20.", "Mass spectrometry"],
      ],
    },
  },

  "Analytical Tools": {
    "Microscopy: light, fluorescence, confocal and electron": {
      lesson: [
        { id: "light", type: "formula", label: "Resolution", expression: "Rayleigh d = 0.61λ/NA;  total magnification = objective × eyepiece;  electron wavelength λ ≈ 1.226/√V nm (non-relativistic)" },
        { id: "types", type: "table", caption: "Microscopes", headers: ["Type", "Use"], rows: [["Phase contrast, DIC", "Unstained live cells"], ["Fluorescence", "Labelled molecules; Stokes shift separates excitation and emission"], ["Confocal", "Pinhole rejects out-of-focus light; optical sections"], ["Super-resolution (STED, PALM/STORM)", "Beyond the diffraction limit"], ["TEM", "Internal ultrastructure in thin sections"], ["SEM", "Surface topography"], ["Cryo-EM", "Near-atomic structures of macromolecules"]] },
      ],
      mcqs: [
        ["EASY", "Unstained living cells are best viewed by", ["phase-contrast microscopy", "TEM", "SEM", "bright-field with no contrast"], "A", "Phase differences.", "Types"],
        ["EASY", "Surface topography at high resolution is imaged by", ["scanning electron microscopy", "transmission electron microscopy", "phase contrast", "confocal only"], "A", "SEM.", "Types"],
        ["MEDIUM", "Confocal microscopes improve depth resolution by", ["a pinhole rejecting out-of-focus light", "shorter wavelengths only", "using electrons", "oil immersion only"], "A", "Optical sectioning.", "Confocal"],
        ["MEDIUM", "Oil immersion improves resolution by raising the", ["numerical aperture", "wavelength", "magnification only", "working distance"], "A", "Higher refractive index.", "Resolution"],
        ["HARD", "With λ = 500 nm and NA = 1.4, the Rayleigh resolution is about", ["218 nm", "357 nm", "109 nm", "700 nm"], "A", "0.61 × 500/1.4.", "Resolution"],
        ["HARD", "Electrons accelerated through 100 kV have a wavelength of about (ignoring relativity)", ["0.0039 nm", "0.039 nm", "0.39 nm", "3.9 nm"], "A", "1.226/√100 000.", "Electron optics"],
      ],
    },
    "Spectroscopy: fluorescence, CD, IR and NMR": {
      lesson: [
        { id: "fl", type: "text", heading: "Fluorescence", body: "Molecules absorb light and emit at longer wavelengths (Stokes shift). Tryptophan is excited near 280 nm and emits near 340 nm, shifting with its environment, so it reports protein folding; quenching and quantum yield measure binding and dynamics." },
        { id: "cd", type: "table", caption: "Structural spectroscopies", headers: ["Method", "Information"], rows: [["Circular dichroism (far-UV)", "Secondary structure: α-helix minima at 208 and 222 nm; β-sheet near 218 nm"], ["IR / FTIR", "Amide I band: ≈ 1650 cm⁻¹ helix, ≈ 1630 cm⁻¹ sheet"], ["NMR", "Atomic-level structure and dynamics in solution from chemical shifts and couplings"]] },
        { id: "f", type: "formula", label: "NMR chemical shift", expression: "δ (ppm) = (ν − ν_ref)/ν_spectrometer × 10⁶" },
      ],
      mcqs: [
        ["EASY", "An α-helix shows CD minima near", ["208 and 222 nm", "260 and 280 nm", "340 nm", "1650 nm"], "A", "Characteristic double minimum.", "CD"],
        ["EASY", "Emission at longer wavelength than excitation is the", ["Stokes shift", "Doppler shift", "chemical shift", "red shift of absorption only"], "A", "Energy loss.", "Fluorescence"],
        ["MEDIUM", "Intrinsic protein fluorescence comes mainly from", ["tryptophan", "alanine", "glycine", "serine"], "A", "Indole ring.", "Fluorescence"],
        ["MEDIUM", "The FTIR amide I band near 1630 cm⁻¹ indicates", ["β-sheet", "α-helix", "random coil only", "disulphide bonds"], "A", "Secondary structure.", "IR"],
        ["HARD", "Tryptophan excited at 280 nm and emitting at 340 nm has a Stokes shift of", ["60 nm", "280 nm", "620 nm", "340 nm"], "A", "340 − 280.", "Fluorescence"],
        ["HARD", "A signal 1200 Hz from the reference on a 600 MHz spectrometer has a chemical shift of", ["2 ppm", "0.5 ppm", "20 ppm", "1.2 ppm"], "A", "1200/(600 × 10⁶) × 10⁶.", "NMR"],
      ],
    },
    Electrophoresis: {
      lesson: [
        { id: "types", type: "table", caption: "Types", headers: ["Method", "Separates"], rows: [["Agarose gel", "DNA and RNA (0.7–2% agarose)"], ["SDS-PAGE", "Proteins by mass (SDS gives uniform negative charge; reducing agent breaks disulphides)"], ["Native PAGE", "Proteins by charge, size and shape"], ["Isoelectric focusing", "Proteins by pI"], ["Pulsed-field", "Very large DNA"], ["Capillary electrophoresis", "High-resolution DNA sizing and sequencing"]] },
        { id: "f", type: "formula", label: "Sizing", expression: "log(size) is roughly linear with migration distance;  field strength = voltage/electrode distance" },
        { id: "st", type: "callout", variant: "note", body: "DNA migrates towards the anode (+). Proteins are stained with Coomassie or silver; DNA with ethidium bromide or SYBR dyes." },
      ],
      mcqs: [
        ["EASY", "In agarose gel electrophoresis, DNA moves towards the", ["anode (+)", "cathode (−)", "neither", "well"], "A", "Phosphate backbone.", "Principle"],
        ["EASY", "SDS-PAGE separates proteins mainly by", ["molecular mass", "pI", "hydrophobicity", "shape only"], "A", "Uniform charge density.", "SDS-PAGE"],
        ["MEDIUM", "β-mercaptoethanol is added to SDS-PAGE samples to", ["break disulphide bonds", "stain proteins", "raise pH", "remove SDS"], "A", "Reducing agent.", "SDS-PAGE"],
        ["MEDIUM", "100 V across electrodes 10 cm apart gives a field of", ["10 V/cm", "1000 V/cm", "1 V/cm", "100 V/cm"], "A", "100/10.", "Field"],
        ["HARD", "Markers of 10 kDa at 6 cm and 100 kDa at 2 cm imply a protein at 4 cm of about", ["32 kDa", "55 kDa", "50 kDa", "20 kDa"], "A", "10^1.5 on the log-linear plot.", "Sizing"],
        ["HARD", "Separating chromosome-sized DNA molecules needs", ["pulsed-field gel electrophoresis", "SDS-PAGE", "isoelectric focusing", "native PAGE"], "A", "Alternating fields.", "Types"],
      ],
    },
    Microarrays: {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "Thousands of DNA probes are fixed in spots on a slide. Labelled cDNA from samples hybridises to them; spot intensity reflects abundance. Two-colour arrays compare samples labelled with Cy3 and Cy5 on one slide; single-channel arrays measure one sample each. Uses: expression profiling, SNP genotyping and comparative genomic hybridisation. RNA-seq has largely replaced expression arrays." },
        { id: "f", type: "formula", label: "Analysis", expression: "log₂ ratio = log₂(Cy5/Cy3);  expected false positives = tests × α;  Bonferroni threshold α/m (or control FDR by Benjamini–Hochberg)" },
      ],
      mcqs: [
        ["EASY", "Two-colour microarrays commonly use the dyes", ["Cy3 and Cy5", "GFP and RFP", "Coomassie and silver", "ethidium and SYBR"], "A", "Green and red.", "Principle"],
        ["EASY", "Microarrays measure", ["many genes at once by hybridisation", "single protein structures", "mass of metabolites", "cell size"], "A", "High throughput.", "Principle"],
        ["MEDIUM", "A Cy5/Cy3 ratio of 4 is a log₂ ratio of", ["2", "4", "0.25", "16"], "A", "log₂ 4.", "Analysis"],
        ["MEDIUM", "Detecting DNA copy-number changes on an array is", ["comparative genomic hybridisation", "ChIP-seq", "Western blotting", "flow cytometry"], "A", "CGH.", "Uses"],
        ["HARD", "Testing 20 000 genes at p < 0.05 with no true changes yields false positives of about", ["1000", "50", "20", "10 000"], "A", "20 000 × 0.05.", "Multiple testing"],
        ["HARD", "The Bonferroni threshold for those 20 000 tests is", ["2.5 × 10⁻⁶", "0.05", "5 × 10⁻⁴", "10⁻³"], "A", "0.05/20 000.", "Multiple testing"],
      ],
    },
    "Immunoassays: ELISA, RIA and immunoblotting": {
      lesson: [
        { id: "elisa", type: "table", caption: "ELISA formats", headers: ["Format", "Use"], rows: [["Direct", "Labelled primary antibody"], ["Indirect", "Labelled secondary antibody; detects antibodies in serum"], ["Sandwich", "Capture and detection antibodies; sensitive antigen measurement"], ["Competitive", "Small antigens; signal falls as analyte rises"]] },
        { id: "det", type: "text", heading: "Detection and related methods", body: "Horseradish peroxidase turns TMB blue (yellow at 450 nm after acid stop); alkaline phosphatase uses pNPP. RIA (Yalow and Berson) uses radiolabelled antigen in competition. Western blotting separates proteins by SDS-PAGE, transfers them to a membrane, blocks it, then probes with primary and labelled secondary antibodies (often chemiluminescent). Immunohistochemistry stains antigens in tissue sections." },
        { id: "f", type: "formula", label: "Standard curve", expression: "unknown concentration read from the calibration line or a four-parameter logistic fit, × dilution factor" },
      ],
      mcqs: [
        ["EASY", "The ELISA format using capture and detection antibodies is", ["sandwich ELISA", "direct ELISA", "competitive ELISA", "RIA"], "A", "Two antibodies.", "Formats"],
        ["EASY", "Western blotting detects", ["specific proteins", "DNA sequences", "RNA", "lipids"], "A", "Antibodies.", "Immunoblotting"],
        ["MEDIUM", "In a competitive ELISA, higher analyte concentration gives", ["a lower signal", "a higher signal", "no signal change", "a blue colour always"], "A", "Competition for binding.", "Formats"],
        ["MEDIUM", "HRP with TMB gives a product read after acid stop at", ["450 nm", "280 nm", "600 nm", "340 nm"], "A", "Yellow.", "Detection"],
        ["HARD", "With A = 0.05 + 0.01C (C in ng/mL), a well reading 0.45 corresponds to", ["40 ng/mL", "45 ng/mL", "4 ng/mL", "50 ng/mL"], "A", "(0.45 − 0.05)/0.01.", "Standard curve"],
        ["HARD", "If that sample had been diluted tenfold, its original concentration was", ["400 ng/mL", "40 ng/mL", "4 ng/mL", "4000 ng/mL"], "A", "40 × 10.", "Standard curve"],
      ],
    },
    "Flow cytometry": {
      lesson: [
        { id: "prin", type: "text", heading: "Principle", body: "Cells in a hydrodynamically focused stream pass one by one through laser beams. Forward scatter reflects size; side scatter reflects internal complexity; fluorescence channels detect labelled antibodies (FITC, PE, APC) or dyes. Spectral overlap is corrected by compensation, and populations are selected by gating. FACS sorts cells into charged droplets deflected by plates." },
        { id: "use", type: "table", caption: "Applications", headers: ["Application", "Readout"], rows: [["Immunophenotyping", "CD markers (e.g. CD4⁺ counts in HIV)"], ["Cell cycle", "DNA content by propidium iodide: G1 (2N) and G2/M (4N) peaks"], ["Apoptosis", "Annexin V and PI"], ["Viability and sorting", "Dyes and droplet sorting"]] },
      ],
      mcqs: [
        ["EASY", "Forward scatter in flow cytometry mainly indicates", ["cell size", "DNA content", "granularity", "fluorescence"], "A", "Low-angle scatter.", "Principle"],
        ["EASY", "Sorting cells into separate tubes by their fluorescence is", ["FACS", "ELISA", "PCR", "SDS-PAGE"], "A", "Fluorescence-activated cell sorting.", "Sorting"],
        ["MEDIUM", "Side scatter reflects mainly", ["internal complexity or granularity", "cell size", "surface markers", "DNA content"], "A", "90° scatter.", "Principle"],
        ["MEDIUM", "Correcting fluorescence spillover between channels is", ["compensation", "gating", "calibration of lasers only", "sorting"], "A", "Spectral overlap.", "Analysis"],
        ["HARD", "If CD4⁺ cells are 30% of 2000 lymphocytes/µL, the CD4⁺ count is", ["600/µL", "300/µL", "1400/µL", "60/µL"], "A", "0.3 × 2000.", "Immunophenotyping"],
        ["HARD", "With PI staining, the G1 peak at channel 200 means the G2/M peak appears near", ["channel 400", "channel 200", "channel 100", "channel 800"], "A", "Double DNA.", "Cell cycle"],
      ],
    },
  },

  "Computational Tools": {
    "Biological databases and search tools": {
      lesson: [
        { id: "db", type: "table", caption: "Databases", headers: ["Database", "Content"], rows: [["GenBank / ENA / DDBJ", "Primary nucleotide sequences (INSDC)"], ["UniProtKB (Swiss-Prot, TrEMBL)", "Proteins; Swiss-Prot curated"], ["PDB", "3D macromolecular structures"], ["Pfam, PROSITE, InterPro", "Domains and motifs"], ["KEGG", "Pathways"], ["GEO", "Expression data"], ["OMIM", "Human genetic disorders"]] },
        { id: "blast", type: "table", caption: "BLAST programs", headers: ["Program", "Query vs database"], rows: [["blastn", "Nucleotide vs nucleotide"], ["blastp", "Protein vs protein"], ["blastx", "Translated nucleotide vs protein"], ["tblastn", "Protein vs translated nucleotide"], ["tblastx", "Translated vs translated"]] },
        { id: "f", type: "formula", label: "E-value", expression: "E ≈ mn·2^(−S′)  (m, n = query and database lengths, S′ = bit score); lower E = more significant" },
      ],
      mcqs: [
        ["EASY", "Experimentally determined 3D protein structures are stored in", ["PDB", "GenBank", "KEGG", "OMIM"], "A", "Protein Data Bank.", "Databases"],
        ["EASY", "Searching a protein database with a nucleotide query uses", ["blastx", "blastn", "tblastn", "blastp"], "A", "Translated query.", "BLAST"],
        ["MEDIUM", "The manually curated part of UniProtKB is", ["Swiss-Prot", "TrEMBL", "GenBank", "Pfam"], "A", "Reviewed entries.", "Databases"],
        ["MEDIUM", "A BLAST hit with E = 10⁻⁵⁰ is", ["highly significant", "likely random", "an error", "insignificant"], "A", "Few expected by chance.", "E-value"],
        ["HARD", "A 300-residue query against 10⁹ residues with a 50-bit score has an E-value of about", ["2.7 × 10⁻⁴", "2.7 × 10⁻¹⁴", "0.27", "3 × 10¹¹"], "A", "3 × 10¹¹ × 2⁻⁵⁰.", "E-value"],
        ["HARD", "Doubling the database size, with the same score, makes the E-value", ["double", "halve", "unchanged", "square"], "A", "E ∝ n.", "E-value"],
      ],
    },
    "Sequence alignment and scoring matrices": {
      lesson: [
        { id: "alg", type: "table", caption: "Algorithms", headers: ["Method", "Type"], rows: [["Needleman–Wunsch", "Global dynamic programming"], ["Smith–Waterman", "Local dynamic programming"], ["BLAST, FASTA", "Heuristic local search"], ["ClustalW/Omega, MUSCLE", "Progressive multiple alignment"]] },
        { id: "mat", type: "text", heading: "Scoring", body: "PAM matrices (Dayhoff) extrapolate from close alignments; PAM1 is 1% change and PAM250 suits distant proteins. BLOSUM matrices (Henikoff) come from conserved blocks; BLOSUM62 from blocks with ≤ 62% identity, and higher BLOSUM numbers suit closer sequences. Affine gap penalties charge more to open a gap than to extend it." },
        { id: "f", type: "formula", label: "Costs", expression: "dynamic programming fills m × n cells;  affine gap cost = open + extend × length (as defined here);  % identity = identical positions/aligned length" },
      ],
      mcqs: [
        ["EASY", "Local alignment of two sequences uses the algorithm of", ["Smith and Waterman", "Needleman and Wunsch", "Sanger", "Kimura"], "A", "Local DP.", "Algorithms"],
        ["EASY", "For closely related sequences one would choose", ["BLOSUM80 rather than BLOSUM45", "PAM250", "BLOSUM30", "no matrix"], "A", "Higher BLOSUM for closer.", "Matrices"],
        ["MEDIUM", "For distantly related proteins, a suitable PAM matrix is", ["PAM250", "PAM1", "PAM10", "PAM30"], "A", "More divergence.", "Matrices"],
        ["MEDIUM", "45 identical positions over a 60-residue alignment is", ["75% identity", "45% identity", "60% identity", "133% identity"], "A", "45/60.", "Identity"],
        ["HARD", "Aligning sequences of 300 and 400 residues by dynamic programming fills about", ["120 000 cells", "700 cells", "1200 cells", "70 000 cells"], "A", "300 × 400.", "Complexity"],
        ["HARD", "With gap open 10 and extend 1 per residue, a gap of length 3 costs", ["13", "12", "30", "3"], "A", "10 + 3 × 1.", "Gaps"],
      ],
    },
    "Gene prediction and functional annotation": {
      lesson: [
        { id: "pred", type: "text", heading: "Gene prediction", body: "Ab initio predictors (hidden Markov models such as GENSCAN, GeneMark, Augustus) use signals — start and stop codons, splice sites, promoters, CpG islands, codon bias — and scan all six reading frames for open reading frames. Evidence-based prediction aligns ESTs, proteins and RNA-seq reads; combined pipelines give the best gene models." },
        { id: "ann", type: "text", heading: "Functional annotation", body: "Function is inferred from homology, domains (InterPro, Pfam), pathways (KEGG) and orthology, and described with Gene Ontology terms in three categories: molecular function, biological process and cellular component." },
        { id: "f", type: "formula", label: "Random ORFs", expression: "3 of 64 codons are stops, so random sequence has a stop about every 21 codons;  P(no stop in n codons) = (61/64)ⁿ" },
      ],
      mcqs: [
        ["EASY", "A DNA sequence can be read in how many reading frames?", ["6", "3", "2", "64"], "A", "Three per strand.", "ORFs"],
        ["EASY", "The three Gene Ontology categories are molecular function, biological process and", ["cellular component", "gene length", "species", "expression level"], "A", "GO.", "Annotation"],
        ["MEDIUM", "Ab initio gene finders commonly use", ["hidden Markov models", "Western blots", "X-ray data", "ELISA"], "A", "Statistical models.", "Prediction"],
        ["MEDIUM", "In random sequence, stop codons occur on average about every", ["21 codons", "64 codons", "3 codons", "100 codons"], "A", "64/3.", "Random ORFs"],
        ["HARD", "The probability that 100 random codons contain no stop is about", ["0.8%", "8%", "50%", "0.08%"], "A", "(61/64)¹⁰⁰.", "Random ORFs"],
        ["HARD", "Long ORFs are good gene candidates because", ["they are unlikely to occur by chance", "they always lack introns", "they never encode proteins", "they occur every 21 codons"], "A", "Low random probability.", "Prediction"],
      ],
    },
    "Protein structure prediction": {
      lesson: [
        { id: "meth", type: "table", caption: "Approaches", headers: ["Approach", "Basis"], rows: [["Secondary-structure prediction", "Chou–Fasman, GOR, PSIPRED (≈ 80% accuracy)"], ["Homology (comparative) modelling", "Template with ≥ ≈ 30% identity (MODELLER, SWISS-MODEL)"], ["Threading / fold recognition", "Fit sequence onto known folds"], ["Ab initio", "Physics and fragment assembly (Rosetta)"], ["Deep learning", "AlphaFold2 (CASP14, 2020); confidence as pLDDT"]] },
        { id: "val", type: "text", heading: "Validation", body: "Models are checked with Ramachandran plots of φ/ψ angles, stereochemistry and RMSD from experimental structures. Levinthal's paradox notes that proteins cannot search all conformations at random, so folding follows energy landscapes. The 2024 Chemistry Nobel Prize recognised protein structure prediction and design." },
      ],
      mcqs: [
        ["EASY", "AlphaFold predicts protein structure using", ["deep learning", "X-ray crystallography", "NMR spectroscopy", "mass spectrometry"], "A", "Neural networks.", "Approaches"],
        ["EASY", "Allowed backbone φ/ψ angles are checked on a", ["Ramachandran plot", "Lineweaver–Burk plot", "Bode plot", "Manhattan plot"], "A", "Validation.", "Validation"],
        ["MEDIUM", "Homology modelling works well when the template shares at least about", ["30% sequence identity", "5% identity", "90% identity only", "no identity"], "A", "Twilight zone below.", "Homology"],
        ["MEDIUM", "AlphaFold's per-residue confidence score is", ["pLDDT", "E-value", "Ct", "RMSD only"], "A", "Predicted lDDT.", "Deep learning"],
        ["HARD", "If each of 100 residues had 3 conformations, the number of chain conformations would be about", ["5 × 10⁴⁷", "300", "3 × 10¹⁰⁰", "10⁶"], "A", "3¹⁰⁰.", "Levinthal"],
        ["HARD", "Fitting a sequence onto a library of known folds without clear homology is", ["threading", "homology modelling", "ab initio MD only", "BLAST"], "A", "Fold recognition.", "Approaches"],
      ],
    },
    "Omics and metagenomics": {
      lesson: [
        { id: "om", type: "table", caption: "Omics layers", headers: ["Layer", "Main tools"], rows: [["Genomics", "DNA sequencing"], ["Transcriptomics", "RNA-seq (RPKM/FPKM, TPM)"], ["Proteomics", "LC-MS/MS"], ["Metabolomics", "LC-MS, GC-MS, NMR"]] },
        { id: "meta", type: "text", heading: "Metagenomics", body: "Metagenomics studies DNA taken directly from environments. 16S rRNA amplicon sequencing (e.g. V3–V4 regions) profiles bacterial taxonomy as OTUs (97% identity) or exact sequence variants; shotgun metagenomics sequences all DNA, revealing functions and metagenome-assembled genomes. Integration of layers (multi-omics) links genotype to phenotype." },
        { id: "f", type: "formula", label: "RNA-seq normalisation", expression: "RPKM = reads × 10⁹/(gene length in bp × total mapped reads)" },
      ],
      mcqs: [
        ["EASY", "Bacterial community composition is commonly profiled by sequencing", ["16S rRNA genes", "18S rRNA only", "mitochondrial DNA", "histone genes"], "A", "Amplicons.", "Metagenomics"],
        ["EASY", "Measuring all small-molecule metabolites is", ["metabolomics", "proteomics", "genomics", "transcriptomics"], "A", "LC-MS, NMR.", "Omics"],
        ["MEDIUM", "Shotgun metagenomics, unlike 16S sequencing, reveals", ["functional genes of the community", "only genus names", "nothing about function", "only eukaryotes"], "A", "All DNA.", "Metagenomics"],
        ["MEDIUM", "OTUs are traditionally defined at a 16S identity of", ["97%", "50%", "100%", "80%"], "A", "Species proxy.", "Metagenomics"],
        ["HARD", "500 reads on a 2 kb gene from 25 million mapped reads give an RPKM of", ["10", "1", "100", "0.1"], "A", "500 × 10⁹/(2000 × 2.5 × 10⁷).", "Normalisation"],
        ["HARD", "A gene twice as long with the same expression level gets, before normalisation, reads that are", ["about twice as many", "half as many", "the same", "four times as many"], "A", "Length bias.", "Normalisation"],
      ],
    },
    "Metabolic engineering and systems biology": {
      lesson: [
        { id: "me", type: "text", heading: "Metabolic engineering", body: "Pathways are redesigned to raise product yields: overexpressing rate-limiting enzymes, deleting competing branches, balancing cofactors (NADH/NADPH), relieving feedback inhibition and importing heterologous pathways. Examples include artemisinic acid in yeast, 1,3-propanediol in E. coli and lysine by Corynebacterium glutamicum." },
        { id: "fba", type: "formula", label: "Flux analysis", expression: "flux balance: S·v = 0 at steady state; optimise an objective (e.g. biomass) by linear programming;  metabolic control analysis: flux control coefficients sum to 1" },
        { id: "sys", type: "callout", variant: "note", body: "Systems biology models networks with ODEs and constraint-based methods; synthetic biology builds circuits such as the toggle switch and the repressilator (2000)." },
      ],
      mcqs: [
        ["EASY", "Flux balance analysis assumes metabolism is at", ["steady state (S·v = 0)", "equilibrium with no flux", "random fluctuation", "maximum entropy"], "A", "Mass balance.", "FBA"],
        ["EASY", "Artemisinic acid production in engineered yeast is an example of", ["metabolic engineering", "hybridoma technology", "cloning", "PCR"], "A", "Pathway import.", "Examples"],
        ["MEDIUM", "Deleting a competing pathway mainly", ["redirects flux to the desired product", "lowers the product yield", "stops growth always", "adds a new enzyme"], "A", "Branch removal.", "Strategies"],
        ["MEDIUM", "A synthetic oscillator built from three repressors is the", ["repressilator", "toggle switch", "lac operon", "Gateway system"], "A", "Elowitz and Leibler.", "Synthetic biology"],
        ["HARD", "In a pathway of three enzymes with flux control coefficients 0.5 and 0.3, the third coefficient is", ["0.2", "0.8", "1.0", "0"], "A", "Summation theorem.", "Control analysis"],
        ["HARD", "In A → B (v₁ = 10), B → C (v₂ = 6) and B → D (v₃) at steady state, v₃ is", ["4", "16", "6", "10"], "A", "Balance on B.", "FBA"],
      ],
    },
  },
};
