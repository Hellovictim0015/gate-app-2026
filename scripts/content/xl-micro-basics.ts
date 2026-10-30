// XL · Microbiology: history, methods, taxonomy, prokaryotic cells, growth and metabolism topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_MICRO_BASICS: Record<string, Record<string, TopicContent>> = {
  "Historical Perspective": {
    "Discovery of the microbial world and spontaneous generation": {
      lesson: [
        { id: "txt", type: "text", heading: "Discovery", body: "Robert Hooke described cells (Micrographia, 1665) and Antonie van Leeuwenhoek first observed 'animalcules' — bacteria and protozoa — with simple microscopes (1670s). The doctrine of spontaneous generation (abiogenesis) held that life arises from non-living matter. Francesco Redi (1668) showed maggots come from fly eggs (covered meat). John Needham's boiled broths seemed to support it; Lazzaro Spallanzani showed sealed, boiled broths stayed sterile. Louis Pasteur's swan-neck flask experiment (1861) proved microbes come from pre-existing microbes in air; John Tyndall explained heat-resistant forms (endospores) and devised tyndallisation (fractional sterilisation)." },
      ],
      mcqs: [
        ["EASY", "The first person to observe bacteria was", ["Antonie van Leeuwenhoek", "Robert Koch", "Louis Pasteur", "Joseph Lister"], "A", "Animalcules.", "Discovery"],
        ["EASY", "Pasteur disproved spontaneous generation using", ["swan-neck flasks", "agar plates", "Petri dishes", "electron microscopes"], "A", "1861.", "Spontaneous generation"],
        ["MEDIUM", "Redi's experiment with covered meat disproved spontaneous generation of", ["maggots", "bacteria", "yeasts", "viruses"], "A", "1668.", "Spontaneous generation"],
        ["MEDIUM", "Spallanzani showed that", ["sealed, boiled broths remained sterile", "boiled broths always spoiled", "microbes arise from air spontaneously", "heat creates life"], "A", "Needham critique.", "Spontaneous generation"],
        ["HARD", "Tyndall's work revealed the existence of", ["heat-resistant bacterial forms (endospores)", "viruses", "prions", "plasmids"], "A", "Tyndallisation.", "Spontaneous generation"],
        ["HARD", "Micrographia (1665), describing cells, was written by", ["Robert Hooke", "Leeuwenhoek", "Schwann", "Virchow"], "A", "Cork.", "Discovery"],
      ],
    },
    "Germ theory and microbes in decomposition": {
      lesson: [
        { id: "txt", type: "text", heading: "Microbes, disease and decay", body: "Pasteur showed fermentation and putrefaction are caused by microbes (lactic and alcoholic fermentation; pasteurisation of wine; 'diseases' of beer), developed attenuated vaccines (chicken cholera, anthrax, rabies). Robert Koch proved that Bacillus anthracis causes anthrax (1876) and Mycobacterium tuberculosis tuberculosis (1882), formulated Koch's postulates, introduced pure culture on solid media (agar suggested by Fanny Hesse; Petri dish by Petri) and staining. Lister introduced antiseptic surgery (phenol); Semmelweis handwashing; Jenner smallpox vaccination (1796). Winogradsky and Beijerinck founded microbial ecology: enrichment cultures, chemolithotrophy, nitrogen fixation, and the role of microbes in biogeochemical cycling and decomposition of organic matter. Fleming discovered penicillin (1928); Ivanovsky and Beijerinck discovered viruses (TMV)." },
      ],
      mcqs: [
        ["EASY", "Koch's postulates link a specific microbe to a", ["specific disease", "fermentation product", "chemical reaction", "soil type"], "A", "Causation.", "Germ theory"],
        ["EASY", "Antiseptic surgery using phenol was introduced by", ["Joseph Lister", "Robert Koch", "Edward Jenner", "Alexander Fleming"], "A", "1867.", "Medicine"],
        ["MEDIUM", "Koch identified the cause of tuberculosis in", ["1882", "1796", "1928", "1861"], "A", "Year.", "Germ theory"],
        ["MEDIUM", "Agar as a solidifying agent was suggested by", ["Fanny Hesse", "Julius Petri", "Louis Pasteur", "Ferdinand Cohn"], "A", "Koch lab.", "Methods history"],
        ["HARD", "Winogradsky is known for discovering", ["chemolithotrophy", "penicillin", "vaccines", "viruses"], "A", "Sulphur bacteria.", "Microbial ecology"],
        ["HARD", "The first virus discovered was", ["tobacco mosaic virus", "influenza virus", "bacteriophage λ", "HIV"], "A", "Ivanovsky 1892.", "History"],
      ],
    },
  },

  "Methods in Microbiology": {
    "Pure culture and enrichment techniques": {
      lesson: [
        { id: "pc", type: "text", heading: "Pure cultures", body: "A pure culture contains a single microbial species. Methods: streak plate (quadrant streaking to isolated colonies), spread plate (dilutions spread on agar surface), pour plate (cells mixed with molten agar; also counts), serial dilution, micromanipulation and single-cell isolation. Aseptic technique and sterile media prevent contamination; colonies are characterised by morphology. Pure cultures are preserved by subculture, refrigeration, freezing in glycerol (−80 °C), lyophilisation and culture collections (MTCC, ATCC)." },
        { id: "en", type: "text", heading: "Enrichment", body: "Enrichment culture (Winogradsky, Beijerinck) uses media and conditions favouring a desired organism from a mixed sample: nitrogen-free media for nitrogen fixers (Azotobacter), media with a specific carbon source (phenol degraders), anaerobic incubation, high temperature for thermophiles, light for phototrophs. Selective media inhibit others (MacConkey with bile salts and crystal violet for Gram-negatives; mannitol salt agar for staphylococci); differential media distinguish (MacConkey lactose fermenters pink; blood agar haemolysis). Winogradsky column demonstrates stratified communities." },
      ],
      mcqs: [
        ["EASY", "Isolated colonies are most commonly obtained by", ["streak plating", "broth culture", "centrifugation", "filtration only"], "A", "Quadrant streak.", "Pure culture"],
        ["EASY", "Long-term preservation of cultures often uses", ["lyophilisation", "room temperature storage", "drying in sunlight", "boiling"], "A", "Freeze-drying.", "Preservation"],
        ["MEDIUM", "Nitrogen-free medium is used to enrich", ["nitrogen-fixing bacteria", "lactic acid bacteria", "fungi", "viruses"], "A", "Selective pressure.", "Enrichment"],
        ["MEDIUM", "MacConkey agar is both selective and", ["differential", "enriched with blood", "general purpose", "anaerobic"], "A", "Lactose fermentation.", "Media"],
        ["HARD", "In the pour plate method, colonies form", ["both on and within the agar", "only on the surface", "only in broth", "only at the bottom"], "A", "Embedded.", "Pure culture"],
        ["HARD", "The Winogradsky column demonstrates", ["vertically stratified microbial communities driven by gradients", "a pure culture", "antibiotic action", "virus replication"], "A", "Ecology.", "Enrichment"],
      ],
    },
    "Sterilisation and disinfection": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Conditions and uses"], rows: [["Moist heat: autoclave", "121 °C, 15 psi, 15–20 min; kills endospores; media, glassware"], ["Pasteurisation", "63 °C/30 min (LTLT) or 72 °C/15 s (HTST); reduces pathogens in milk"], ["Tyndallisation", "Steaming on three successive days"], ["Dry heat", "Hot-air oven 160–170 °C for 1–2 h (glassware); incineration, flaming"], ["Filtration", "0.22 μm membrane filters for heat-labile solutions; HEPA filters for air"], ["Radiation", "Gamma rays (disposables, food), UV (260 nm; surfaces)"], ["Chemicals", "Ethylene oxide gas (sterilant), glutaraldehyde, alcohols (70%), phenolics, halogens (chlorine, iodine), quaternary ammonium compounds, hydrogen peroxide"]] },
        { id: "eff", type: "text", heading: "Efficacy", body: "Sterilisation kills all microbes including spores; disinfection reduces pathogens on inanimate objects; antisepsis on living tissue. Killing follows first-order kinetics: D-value is the time for a 90% (1 log) reduction; z-value the temperature change for a 10-fold change in D. Efficacy is assessed with biological indicators (Geobacillus stearothermophilus spores for autoclaves), chemical indicators and the phenol coefficient test (Rideal–Walker) for disinfectants." },
        { id: "ex", type: "example", title: "D-value", question: "10⁶ spores; D₁₂₁ = 1.5 min; target 10⁻⁶ survivors.", steps: ["12 log reductions", "12 × 1.5"], answer: "18 min" },
      ],
      mcqs: [
        ["EASY", "Standard autoclave conditions are", ["121 °C at 15 psi for 15–20 min", "100 °C for 5 min", "160 °C dry for 2 h", "63 °C for 30 min"], "A", "Moist heat.", "Methods"],
        ["EASY", "Heat-labile solutions are sterilised by", ["membrane filtration", "autoclaving", "incineration", "dry heat"], "A", "0.22 μm.", "Methods"],
        ["MEDIUM", "The D-value is the time required to", ["reduce the population by 90%", "kill all cells", "double the population", "reduce by 50%"], "A", "1 log.", "Kinetics"],
        ["MEDIUM", "The biological indicator used to test autoclaves is spores of", ["Geobacillus stearothermophilus", "Bacillus subtilis var. niger", "E. coli", "Staphylococcus aureus"], "A", "Heat-resistant.", "Efficacy"],
        ["HARD", "With D₁₂₁ = 1.5 min, a 12-log reduction requires", ["18 min", "12 min", "1.5 min", "24 min"], "A", "12 × 1.5.", "Kinetics"],
        ["HARD", "The Rideal–Walker test measures", ["phenol coefficient of disinfectants", "antibiotic sensitivity", "spore count", "UV dose"], "A", "Disinfectant efficacy.", "Efficacy"],
      ],
    },
    "Microbial nutrition and culture media": {
      lesson: [
        { id: "tab", type: "table", caption: "Nutritional types", headers: ["Type", "Energy / electron / carbon source", "Example"], rows: [["Photoautotroph", "Light / H₂O or H₂S / CO₂", "Cyanobacteria, purple sulphur bacteria"], ["Photoheterotroph", "Light / organic / organic", "Purple non-sulphur bacteria"], ["Chemolithoautotroph", "Inorganic chemicals / inorganic / CO₂", "Nitrifiers, Thiobacillus"], ["Chemoorganoheterotroph", "Organic / organic / organic", "Most bacteria, fungi, animals"]] },
        { id: "med", type: "text", heading: "Media", body: "Macronutrients (C, H, O, N, P, S, K, Mg, Ca, Fe), micronutrients (Zn, Mn, Co, Mo, Cu, Ni) and growth factors (vitamins, amino acids, purines) for auxotrophs. Media types: defined (synthetic) vs complex (peptone, yeast extract, beef extract), solid (1.5–2% agar) vs liquid, selective, differential, enriched (blood, chocolate agar), transport, anaerobic (thioglycolate). Nutrient uptake: passive diffusion, facilitated diffusion, active transport, group translocation (PTS), siderophores for iron." },
      ],
      mcqs: [
        ["EASY", "Organisms using light energy and CO₂ are", ["photoautotrophs", "chemoheterotrophs", "photoheterotrophs", "chemolithotrophs"], "A", "Nutrition.", "Types"],
        ["EASY", "Agar is used in media at about", ["1.5–2%", "20%", "0.01%", "50%"], "A", "Solidifying.", "Media"],
        ["MEDIUM", "A medium whose exact chemical composition is known is", ["defined (synthetic)", "complex", "enriched", "differential"], "A", "Types.", "Media"],
        ["MEDIUM", "Nitrifying bacteria are", ["chemolithoautotrophs", "photoheterotrophs", "chemoorganoheterotrophs", "photoautotrophs"], "A", "Ammonia oxidation.", "Types"],
        ["HARD", "Iron is scavenged by many bacteria using", ["siderophores", "porins only", "flagella", "capsules"], "A", "Chelators.", "Uptake"],
        ["HARD", "An auxotroph is an organism that", ["requires a growth factor it cannot synthesise", "makes all its nutrients", "uses light", "fixes nitrogen"], "A", "Mutant.", "Nutrition"],
      ],
    },
    "Serological diagnosis of infections": {
      lesson: [
        { id: "txt", type: "text", heading: "Antigen and antibody detection", body: "Serological tests detect pathogen antigens or host antibodies. Agglutination: Widal test (typhoid, O and H antibodies; rising titre), latex agglutination, haemagglutination inhibition. Precipitation: VDRL (syphilis, non-treponemal), immunodiffusion. ELISA: indirect (antibody detection, HIV screening), sandwich (antigen detection, NS1 for dengue), competitive. Western blot (confirmatory). Immunofluorescence (direct, indirect: FTA-ABS). Rapid lateral-flow tests (malaria HRP2, COVID-19 antigen). Complement fixation. IgM indicates recent infection; IgG past or later infection; seroconversion and paired sera (four-fold rise). Sensitivity, specificity and predictive values evaluate tests." },
      ],
      mcqs: [
        ["EASY", "The Widal test is used to diagnose", ["typhoid", "syphilis", "malaria", "tuberculosis"], "A", "Salmonella.", "Tests"],
        ["EASY", "Antibodies indicating recent infection are typically", ["IgM", "IgG", "IgE", "IgA only"], "A", "Primary response.", "Interpretation"],
        ["MEDIUM", "Dengue NS1 antigen is detected by", ["sandwich ELISA", "Widal test", "VDRL", "Gram stain"], "A", "Antigen capture.", "ELISA"],
        ["MEDIUM", "VDRL is a screening test for", ["syphilis", "typhoid", "HIV", "hepatitis B"], "A", "Non-treponemal.", "Tests"],
        ["HARD", "Serological confirmation of acute infection with paired sera requires", ["a four-fold rise in antibody titre", "any detectable antibody", "a single IgG test", "a falling titre"], "A", "Seroconversion.", "Interpretation"],
        ["HARD", "A test's ability to correctly identify those without disease is its", ["specificity", "sensitivity", "positive predictive value", "titre"], "A", "True negatives.", "Interpretation"],
      ],
    },
    "Real-time PCR for microbial quantitation": {
      lesson: [
        { id: "txt", type: "text", heading: "qPCR", body: "Real-time (quantitative) PCR monitors amplification each cycle by fluorescence: DNA-binding dyes (SYBR Green; melt-curve analysis checks specificity) or sequence-specific probes (TaqMan hydrolysis probes with reporter and quencher, molecular beacons). The threshold cycle (Ct/Cq) is inversely proportional to the log of starting template: each 10-fold more template lowers Ct by ~3.32 cycles at 100% efficiency. Absolute quantification uses a standard curve (efficiency = 10^(−1/slope) − 1); relative quantification uses the 2^(−ΔΔCt) method with reference genes. RT-qPCR quantifies RNA (viral load, gene expression). Applications: pathogen detection and load (HIV, SARS-CoV-2), food and water testing, environmental 16S copy numbers; digital PCR offers absolute counts." },
        { id: "ex", type: "example", title: "Ct difference", question: "Sample A Ct = 20, sample B Ct = 23 (100% efficiency).", steps: ["ΔCt = 3", "2³ = 8"], answer: "A had ~8 times more template" },
      ],
      mcqs: [
        ["EASY", "In real-time PCR, a lower Ct indicates", ["more starting template", "less starting template", "no amplification", "contamination only"], "A", "Inverse.", "Ct"],
        ["EASY", "SYBR Green fluoresces when bound to", ["double-stranded DNA", "single-stranded RNA only", "proteins", "primers only"], "A", "Intercalating dye.", "Chemistry"],
        ["MEDIUM", "At 100% efficiency, a 10-fold dilution increases Ct by about", ["3.3 cycles", "1 cycle", "10 cycles", "0.3 cycles"], "A", "log₂10.", "Quantification"],
        ["MEDIUM", "TaqMan probes generate signal when", ["the polymerase's 5′ nuclease cleaves the probe", "they hybridise without cleavage only", "SYBR binds", "primers dimerise"], "A", "Hydrolysis probe.", "Chemistry"],
        ["HARD", "Samples with Ct 20 and 23 differ in starting template by about", ["8-fold", "3-fold", "1000-fold", "23-fold"], "A", "2³.", "Quantification"],
        ["HARD", "Relative quantification of gene expression commonly uses", ["the 2^(−ΔΔCt) method", "Southern blotting", "Gram staining", "plate counts"], "A", "Livak.", "Quantification"],
      ],
    },
    "CRISPR–Cas as bacterial immunity": {
      lesson: [
        { id: "txt", type: "text", heading: "Adaptive immunity in prokaryotes", body: "CRISPR (clustered regularly interspaced short palindromic repeats) loci contain spacers derived from past invaders (phages, plasmids), separated by repeats, with adjacent cas genes. Three stages: adaptation — Cas1–Cas2 integrate new spacers (protospacers chosen next to a PAM motif); expression — the array is transcribed and processed into crRNAs; interference — crRNA guides Cas nucleases to cleave matching DNA or RNA. Class 1 systems use multi-protein effectors (Cascade + Cas3, type I); class 2 use single proteins (Cas9 with tracrRNA, type II; Cas12; Cas13 targets RNA). PAM requirement prevents self-targeting. Phages counter with anti-CRISPR proteins. Repurposed as genome-editing tools (Doudna and Charpentier, Nobel 2020) and diagnostics; also used in strain typing." },
      ],
      mcqs: [
        ["EASY", "CRISPR–Cas systems function in bacteria as", ["adaptive immunity against phages and plasmids", "a source of energy", "a motility system", "a cell wall component"], "A", "Function.", "Function"],
        ["EASY", "Spacers in CRISPR arrays are derived from", ["previous invaders", "host genes", "ribosomal RNA", "random noise"], "A", "Memory.", "Mechanism"],
        ["MEDIUM", "Integration of new spacers is carried out by", ["Cas1–Cas2", "Cas9", "Cas13", "RecA"], "A", "Adaptation.", "Mechanism"],
        ["MEDIUM", "The PAM sequence prevents", ["targeting of the CRISPR array itself", "phage infection", "transcription", "spacer acquisition"], "A", "Self vs non-self.", "Mechanism"],
        ["HARD", "Cas13 differs from Cas9 by targeting", ["RNA", "double-stranded DNA", "proteins", "lipids"], "A", "Type VI.", "Types"],
        ["HARD", "Phages evade CRISPR immunity using", ["anti-CRISPR proteins", "PAM addition", "Cas9", "restriction enzymes of the host"], "A", "Arms race.", "Function"],
      ],
    },
  },

  "Microbial Taxonomy and Diversity": {
    "Eukaryotic microbes: yeasts, moulds and protozoa": {
      lesson: [
        { id: "fun", type: "text", heading: "Fungi", body: "Fungi are eukaryotic, heterotrophic, with chitin cell walls and ergosterol in membranes; absorptive nutrition. Yeasts are unicellular (Saccharomyces reproduces by budding; Schizosaccharomyces by fission); moulds form hyphae and mycelium; dimorphic fungi switch forms (Candida, Histoplasma). Groups: Zygomycota (Rhizopus, Mucor; coenocytic; zygospores), Ascomycota (Aspergillus, Penicillium, Neurospora, yeasts; ascospores in asci), Basidiomycota (mushrooms, rusts, smuts; basidiospores), Deuteromycota (fungi imperfecti, no known sexual stage). Asexual spores: conidia, sporangiospores." },
        { id: "pro", type: "text", heading: "Protozoa", body: "Unicellular, heterotrophic eukaryotes, often motile. Traditional groups: Sarcodina (amoebae: Entamoeba; pseudopodia), Mastigophora (flagellates: Giardia, Trypanosoma, Leishmania), Ciliophora (ciliates: Paramecium; macro- and micronucleus; conjugation), Sporozoa/Apicomplexa (Plasmodium, Toxoplasma; apical complex, non-motile adults, complex life cycles). Many form cysts; modern classification uses supergroups (Excavata, SAR, Amoebozoa)." },
      ],
      mcqs: [
        ["EASY", "Fungal cell walls contain", ["chitin", "peptidoglycan", "cellulose only", "silica"], "A", "Composition.", "Fungi"],
        ["EASY", "Saccharomyces cerevisiae reproduces asexually by", ["budding", "binary fission", "conidia", "sporangiospores"], "A", "Yeast.", "Fungi"],
        ["MEDIUM", "Penicillium and Aspergillus belong to", ["Ascomycota", "Zygomycota", "Basidiomycota", "Oomycota"], "A", "Conidia.", "Fungi"],
        ["MEDIUM", "Plasmodium belongs to the", ["Apicomplexa", "Ciliophora", "Sarcodina", "Mastigophora"], "A", "Apical complex.", "Protozoa"],
        ["HARD", "Fungi that switch between yeast and mould forms are", ["dimorphic", "coenocytic", "imperfect", "obligate"], "A", "Temperature.", "Fungi"],
        ["HARD", "Ciliates such as Paramecium possess", ["a macronucleus and a micronucleus", "a single nucleus only", "no nucleus", "chloroplasts"], "A", "Nuclear dualism.", "Protozoa"],
      ],
    },
    "Molecular microbial taxonomy": {
      lesson: [
        { id: "txt", type: "text", heading: "Molecules in classification", body: "Carl Woese used 16S rRNA sequences to define three domains (Bacteria, Archaea, Eukarya, 1977/1990). 16S rRNA (≈1500 bp) is universal, functionally constant and has conserved and variable regions (V1–V9); species often defined at ≥ 98.7% identity. Other markers: housekeeping genes (MLSA: rpoB, gyrB), 18S rRNA and ITS for fungi. Genomic standards: DNA–DNA hybridisation (≥ 70% for species; older gold standard), average nucleotide identity (ANI ≥ 95–96%), GC content (mol% G+C), dDDH. Chemotaxonomy (fatty acids, quinones, cell wall). Polyphasic taxonomy integrates phenotype, chemotaxonomy and genotype. Phylogenetic trees by distance, parsimony, maximum likelihood; Bergey's Manual of Systematic Bacteriology and GTDB." },
      ],
      mcqs: [
        ["EASY", "The three-domain system was proposed by", ["Carl Woese", "Robert Whittaker", "Linnaeus", "Ernst Haeckel"], "A", "16S rRNA.", "History"],
        ["EASY", "The gene most used in bacterial phylogeny is", ["16S rRNA", "COI", "rbcL", "actin"], "A", "Universal.", "Markers"],
        ["MEDIUM", "The traditional DNA–DNA hybridisation threshold for a bacterial species is", ["70%", "50%", "95%", "30%"], "A", "DDH.", "Genomic standards"],
        ["MEDIUM", "Polyphasic taxonomy combines", ["phenotypic, chemotaxonomic and genotypic data", "only morphology", "only 16S", "only biochemical tests"], "A", "Integration.", "Approaches"],
        ["HARD", "An ANI value above about 95–96% indicates", ["the same species", "different genera", "different domains", "plasmid identity"], "A", "Genome comparison.", "Genomic standards"],
        ["HARD", "A limitation of 16S rRNA for species identification is", ["low resolution among closely related species", "absence in many bacteria", "excessive variability", "being protein-coding"], "A", "Conserved.", "Markers"],
      ],
    },
  },

  "Prokaryotic Cells: Structure and Function": {
    "Solute transport in bacteria": {
      lesson: [
        { id: "tab", type: "table", caption: "Transport mechanisms", headers: ["Mechanism", "Features and examples"], rows: [["Passive diffusion", "Small, non-polar molecules (O₂, CO₂); down gradient"], ["Facilitated diffusion", "Carrier/channel, no energy (glycerol facilitator); porins in Gram-negative outer membrane"], ["Primary active transport", "ATP-binding cassette (ABC) transporters with periplasmic binding proteins"], ["Secondary active transport", "Driven by ion gradients: symport (lactose permease LacY with H⁺), antiport, uniport"], ["Group translocation", "Phosphotransferase system (PTS): PEP → EI → HPr → EIIABC phosphorylates sugar during uptake (glucose → glucose-6-P)"], ["Iron uptake", "Siderophores (enterobactin) and TonB-dependent receptors"]] },
      ],
      mcqs: [
        ["EASY", "Group translocation chemically modifies the solute during", ["transport", "secretion", "replication", "translation"], "A", "PTS.", "Mechanisms"],
        ["EASY", "Lactose permease is an example of", ["H⁺ symport", "ABC transport", "group translocation", "passive diffusion"], "A", "Secondary active.", "Mechanisms"],
        ["MEDIUM", "In the PTS, the phosphate donor is", ["phosphoenolpyruvate", "ATP", "GTP", "acetyl phosphate"], "A", "PEP.", "Mechanisms"],
        ["MEDIUM", "ABC transporters are powered by", ["ATP hydrolysis", "proton gradient", "PEP", "light"], "A", "Primary active.", "Mechanisms"],
        ["HARD", "Porins in Gram-negative outer membranes allow", ["passive diffusion of small hydrophilic molecules", "active pumping of sugars", "group translocation", "protein secretion"], "A", "Channels.", "Mechanisms"],
        ["HARD", "Ferric-siderophore uptake across the outer membrane depends on", ["TonB-dependent receptors", "PTS", "LacY", "flagella"], "A", "Energy coupling.", "Iron"],
      ],
    },
    "Flagella, pili, capsules and endospores": {
      lesson: [
        { id: "str", type: "table", caption: "Surface and internal structures", headers: ["Structure", "Features"], rows: [["Flagella", "Filament (flagellin), hook, basal body (rings, motor proteins MotA/MotB, rotor FliG); arrangements: monotrichous, lophotrichous, amphitrichous, peritrichous; H antigen"], ["Pili/fimbriae", "Attachment (adhesins), twitching motility (type IV pili), conjugation (F/sex pilus)"], ["Capsule and slime layer", "Polysaccharide/polypeptide (Bacillus anthracis poly-D-glutamate); antiphagocytic virulence factor; biofilm"], ["Inclusions", "Polyphosphate (volutin/metachromatic granules), PHB, glycogen, sulphur globules, magnetosomes, carboxysomes, gas vesicles (buoyancy in cyanobacteria)"], ["Endospores", "Bacillus, Clostridium; dormant, resistant to heat, desiccation, radiation; core with dipicolinic acid–Ca²⁺, small acid-soluble proteins; cortex, coat; germination"]] },
      ],
      mcqs: [
        ["EASY", "Bacterial flagella are made of the protein", ["flagellin", "tubulin", "actin", "pilin"], "A", "Filament.", "Flagella"],
        ["EASY", "Endospores are formed by", ["Bacillus and Clostridium", "E. coli", "Streptococcus", "Mycoplasma"], "A", "Gram-positive.", "Endospores"],
        ["MEDIUM", "Heat resistance of endospores is linked to", ["calcium dipicolinate and low water content", "peptidoglycan only", "flagella", "plasmids"], "A", "Core.", "Endospores"],
        ["MEDIUM", "Flagella distributed all over the cell are", ["peritrichous", "monotrichous", "lophotrichous", "amphitrichous"], "A", "Arrangement.", "Flagella"],
        ["HARD", "Gas vesicles in aquatic bacteria provide", ["buoyancy", "energy storage", "motility by rotation", "protection from UV only"], "A", "Cyanobacteria.", "Inclusions"],
        ["HARD", "The capsule of Bacillus anthracis is unusual because it consists of", ["poly-D-glutamic acid", "hyaluronic acid", "cellulose", "lipid"], "A", "Polypeptide.", "Capsules"],
      ],
    },
    "Bacterial motility and chemotaxis": {
      lesson: [
        { id: "txt", type: "text", heading: "Movement towards favourable conditions", body: "Bacterial flagella rotate like propellers powered by proton (or Na⁺) motive force. In E. coli, counterclockwise rotation bundles flagella and produces a run; clockwise rotation causes a tumble that reorients the cell. Chemotaxis is a biased random walk: when moving up an attractant gradient, tumbles are suppressed, lengthening runs (positive chemotaxis); repellents increase tumbling (negative chemotaxis). Signal transduction: methyl-accepting chemotaxis proteins (MCPs) → CheA histidine kinase (with CheW) → CheY~P binds the motor switch (FliM) to cause clockwise rotation; CheZ dephosphorylates CheY; adaptation by methylation (CheR) and demethylation (CheB) gives memory. Other taxes: aerotaxis, phototaxis, magnetotaxis. Other motility: gliding, twitching (type IV pili), swarming, spirochaete axial filaments." },
      ],
      mcqs: [
        ["EASY", "Movement towards an attractant is", ["positive chemotaxis", "negative chemotaxis", "phototaxis", "aerotaxis"], "A", "Definition.", "Chemotaxis"],
        ["EASY", "Bacterial flagella are powered mainly by", ["proton motive force", "ATP hydrolysis", "GTP", "light"], "A", "Motor.", "Motility"],
        ["MEDIUM", "In E. coli, counterclockwise flagellar rotation produces", ["a run", "a tumble", "no movement", "reversal only"], "A", "Bundling.", "Motility"],
        ["MEDIUM", "Phosphorylated CheY causes", ["clockwise rotation and tumbling", "longer runs", "flagellar synthesis", "methylation of MCPs"], "A", "Switch.", "Signalling"],
        ["HARD", "Adaptation in chemotaxis is mediated by", ["methylation of MCPs by CheR and CheB", "CheZ only", "flagellin synthesis", "porins"], "A", "Memory.", "Signalling"],
        ["HARD", "Spirochaetes move using", ["axial filaments (endoflagella)", "type IV pili", "gas vesicles", "slime only"], "A", "Periplasmic flagella.", "Motility"],
      ],
    },
  },

  "Microbial Growth": {
    "Growth curve and exponential growth kinetics": {
      lesson: [
        { id: "txt", type: "text", heading: "Growth curve", body: "Microbial growth means increase in cell number (population). In batch culture: lag phase (adaptation, synthesis of enzymes), exponential (log) phase (constant maximal rate, balanced growth; cells most uniform — used for studies), stationary phase (nutrient depletion, waste accumulation; growth = death; secondary metabolites, sporulation), death (decline) phase (exponential decrease) and sometimes long-term stationary phase." },
        { id: "f", type: "formula", label: "Exponential growth", expression: "N = N₀·2ⁿ;  n = (log N − log N₀)/log 2 = 3.3(log N − log N₀);  generation time g = t/n;  specific growth rate μ = ln 2/g = (ln N − ln N₀)/t" },
        { id: "ex", type: "example", title: "Generation time", question: "N₀ = 10³, N = 10⁶ after 5 h.", steps: ["n = 3.3 × 3 ≈ 10 generations", "g = 300 min/10"], answer: "g ≈ 30 min; μ ≈ 1.39 h⁻¹" },
      ],
      mcqs: [
        ["EASY", "The phase of constant maximal growth rate is the", ["exponential phase", "lag phase", "stationary phase", "death phase"], "A", "Log phase.", "Growth curve"],
        ["EASY", "Secondary metabolites are usually produced in the", ["stationary phase", "lag phase", "exponential phase only", "before inoculation"], "A", "Idiophase.", "Growth curve"],
        ["MEDIUM", "Growing from 10³ to 10⁶ cells involves about how many generations?", ["10", "3", "1000", "100"], "A", "3.3 × 3.", "Kinetics"],
        ["MEDIUM", "If 10 generations occur in 5 h, the generation time is", ["30 min", "5 min", "50 min", "2 h"], "A", "300/10.", "Kinetics"],
        ["HARD", "With a generation time of 30 min, the specific growth rate μ is about", ["1.39 h⁻¹", "0.5 h⁻¹", "2 h⁻¹", "0.69 h⁻¹"], "A", "ln2/0.5 h.", "Kinetics"],
        ["HARD", "The lag phase is lengthened when cells are transferred", ["from rich to poorer medium or from stationary phase", "between identical media in log phase", "at the same temperature", "in large inocula"], "A", "Adaptation.", "Growth curve"],
      ],
    },
    "Measurement of growth and growth yield": {
      lesson: [
        { id: "txt", type: "text", heading: "Methods", body: "Direct counts: microscopic counting chamber (Petroff–Hausser; total cells), flow cytometry, electronic counters (Coulter). Viable counts: plate counts (CFU/mL; 30–300 colonies countable), membrane filtration (water testing), most probable number (MPN) tubes. Biomass: dry weight, turbidity (optical density at 600 nm; spectrophotometer, within linear range), protein or ATP content. Activity: CO₂ or O₂ uptake, acid production. Growth yield Y = biomass formed/substrate consumed (Y_X/S, g cells per g substrate); molar yield Y_ATP ≈ 10.5 g cells per mol ATP; yields higher aerobically than in fermentation." },
        { id: "ex", type: "example", title: "Plate count", question: "150 colonies from 0.1 mL of a 10⁻⁵ dilution.", steps: ["150/(0.1 × 10⁻⁵)"], answer: "1.5 × 10⁸ CFU/mL" },
      ],
      mcqs: [
        ["EASY", "Plate counts estimate", ["viable cells (CFU)", "total cells including dead", "dry weight", "protein"], "A", "Colonies.", "Methods"],
        ["EASY", "Turbidity of bacterial cultures is commonly measured at", ["600 nm", "260 nm", "280 nm", "340 nm"], "A", "OD600.", "Methods"],
        ["MEDIUM", "150 colonies from 0.1 mL of a 10⁻⁵ dilution give", ["1.5 × 10⁸ CFU/mL", "1.5 × 10⁷ CFU/mL", "1.5 × 10⁶ CFU/mL", "1.5 × 10⁹ CFU/mL"], "A", "Calculation.", "Methods"],
        ["MEDIUM", "The growth yield Y_X/S is", ["biomass formed per substrate consumed", "substrate per biomass", "growth rate", "generation time"], "A", "Definition.", "Yield"],
        ["HARD", "Y_ATP for many bacteria is about", ["10.5 g cells per mol ATP", "1 g per mol", "100 g per mol", "0.1 g per mol"], "A", "Bauchop and Elsden.", "Yield"],
        ["HARD", "The MPN method is commonly used for", ["coliform counts in water", "virus titres", "dry weight", "spore staining"], "A", "Statistical.", "Methods"],
      ],
    },
    "Synchronous growth and environmental effects on growth": {
      lesson: [
        { id: "sync", type: "text", heading: "Synchronous growth", body: "In synchronous cultures all cells divide at the same time, allowing study of cell cycle events. Methods: selection (Helmstetter–Cummings 'baby machine' elution of newborn cells from a membrane; size filtration; density gradient) and induction (temperature shifts, starvation and refeeding, inhibitors). Synchrony decays after a few generations." },
        { id: "env", type: "table", caption: "Environmental factors", headers: ["Factor", "Categories"], rows: [["Temperature", "Psychrophiles (< 15 °C optimum), mesophiles (20–45), thermophiles (45–80), hyperthermophiles (> 80; Pyrolobus up to 113 °C)"], ["pH", "Acidophiles, neutrophiles, alkaliphiles"], ["Oxygen", "Obligate aerobes, facultative anaerobes, microaerophiles, aerotolerant anaerobes, obligate anaerobes (lack catalase/SOD); thioglycolate tube patterns"], ["Water activity / salt", "Halophiles (Halobacterium), osmotolerant, xerophiles"], ["Pressure, radiation", "Barophiles (piezophiles); Deinococcus radiodurans radiation resistant"]] },
      ],
      mcqs: [
        ["EASY", "Organisms with optimum growth above 80 °C are", ["hyperthermophiles", "mesophiles", "psychrophiles", "thermophiles only"], "A", "Categories.", "Temperature"],
        ["EASY", "Organisms that require high salt are", ["halophiles", "acidophiles", "barophiles", "psychrophiles"], "A", "Salt.", "Water activity"],
        ["MEDIUM", "Obligate anaerobes are harmed by oxygen because they lack", ["catalase and superoxide dismutase", "flagella", "ribosomes", "cell walls"], "A", "ROS.", "Oxygen"],
        ["MEDIUM", "The Helmstetter–Cummings method produces", ["synchronous cultures by selecting newborn cells", "continuous cultures", "anaerobic cultures", "mutant libraries"], "A", "Baby machine.", "Synchrony"],
        ["HARD", "In a thioglycolate tube, facultative anaerobes grow", ["throughout, densest at the top", "only at the top", "only at the bottom", "in a band below the surface"], "A", "Pattern.", "Oxygen"],
        ["HARD", "Deinococcus radiodurans is notable for", ["extreme radiation resistance", "growth at 113 °C", "requiring high pressure", "acid tolerance"], "A", "DNA repair.", "Extremophiles"],
      ],
    },
    Sporulation: {
      lesson: [
        { id: "txt", type: "text", heading: "Endospore formation", body: "Under nutrient starvation, Bacillus subtilis enters sporulation, controlled by the master regulator Spo0A (activated by a phosphorelay of kinases KinA–E, Spo0F, Spo0B) and a cascade of sigma factors: σH (early), σF (forespore) and σE (mother cell) after asymmetric septation, then σG (forespore) and σK (mother cell). Stages: axial filament (stage I), asymmetric division (II), engulfment of the forespore (III), cortex synthesis (IV), coat deposition (V), maturation with dipicolinic acid uptake and dehydration (VI), mother-cell lysis and release (VII). Takes ~8 h. Germination: activation, germinants (L-alanine) sensed by receptors, release of Ca-DPA, cortex hydrolysis and outgrowth. Fungal and actinomycete spores (conidia) are reproductive, not resistant endospores." },
      ],
      mcqs: [
        ["EASY", "Sporulation in Bacillus is triggered by", ["nutrient starvation", "abundant nutrients", "light", "antibiotics only"], "A", "Stress.", "Trigger"],
        ["EASY", "The master regulator of Bacillus sporulation is", ["Spo0A", "LacI", "CheY", "RecA"], "A", "Phosphorelay.", "Regulation"],
        ["MEDIUM", "After asymmetric division, the forespore-specific sigma factor first active is", ["σF", "σK", "σE", "σ70"], "A", "Cascade.", "Regulation"],
        ["MEDIUM", "Engulfment of the forespore by the mother cell occurs at stage", ["III", "I", "VI", "VII"], "A", "Stages.", "Stages"],
        ["HARD", "Germination of B. subtilis spores is triggered by germinants such as", ["L-alanine", "glucose only", "oxygen", "dipicolinic acid"], "A", "Receptors.", "Germination"],
        ["HARD", "The sigma factor active late in the mother cell is", ["σK", "σF", "σG", "σH"], "A", "Coat genes.", "Regulation"],
      ],
    },
    "Quorum sensing and biofilms": {
      lesson: [
        { id: "qs", type: "text", heading: "Quorum sensing", body: "Bacteria coordinate behaviour by cell density using diffusible autoinducers. Gram-negative bacteria use acyl-homoserine lactones (AHLs) made by LuxI-type synthases and sensed by LuxR-type receptors (Vibrio fischeri bioluminescence in squid light organs). Gram-positive bacteria use modified oligopeptides sensed by two-component systems (Staphylococcus agr system; competence in Streptococcus). AI-2 (furanosyl borate) is an interspecies signal (LuxS). Regulated traits: luminescence, virulence factors, biofilm formation, antibiotic production. Quorum quenching (lactonases) offers anti-virulence strategies." },
        { id: "bf", type: "text", heading: "Biofilms", body: "Biofilms are surface-attached communities embedded in extracellular polymeric substances (polysaccharides, proteins, eDNA). Development: reversible attachment, irreversible attachment, microcolony formation, maturation (mushroom structures, water channels), dispersal; c-di-GMP promotes the sessile state. Biofilms resist antibiotics (slow growth, persister cells, matrix) and immunity — dental plaque, catheter and implant infections, Pseudomonas in cystic fibrosis lungs. Biofouling of ship hulls, pipes and membranes increases costs; beneficial uses in wastewater treatment and bioremediation." },
      ],
      mcqs: [
        ["EASY", "Quorum sensing allows bacteria to respond to", ["population density", "light", "temperature only", "gravity"], "A", "Autoinducers.", "Quorum sensing"],
        ["EASY", "Biofilms are embedded in", ["extracellular polymeric substances", "peptidoglycan only", "capsules only", "agar"], "A", "EPS.", "Biofilms"],
        ["MEDIUM", "Gram-negative bacteria commonly use as autoinducers", ["acyl-homoserine lactones", "oligopeptides", "cAMP only", "ethylene"], "A", "LuxI/LuxR.", "Quorum sensing"],
        ["MEDIUM", "Quorum sensing was first described for bioluminescence in", ["Vibrio fischeri", "E. coli", "Bacillus subtilis", "Staphylococcus aureus"], "A", "Squid symbiont.", "Quorum sensing"],
        ["HARD", "The second messenger promoting biofilm formation is", ["cyclic di-GMP", "cAMP", "ppGpp", "Ca²⁺"], "A", "Sessile switch.", "Biofilms"],
        ["HARD", "Enzymatic degradation of AHL signals is called", ["quorum quenching", "biofouling", "persistence", "dispersal"], "A", "Lactonases.", "Quorum sensing"],
      ],
    },
  },

  "Microbial Metabolism": {
    "Microbial energetics: redox carriers and electron transport": {
      lesson: [
        { id: "txt", type: "text", heading: "Redox and ETC", body: "Energy is conserved when electrons flow from donors with negative reduction potentials to acceptors with positive ones (redox tower: NAD⁺/NADH −0.32 V; O₂/H₂O +0.82 V); ΔG°′ = −nFΔE°′. Electron carriers: NAD(P)H, flavoproteins (FAD, FMN), iron–sulphur proteins, quinones (ubiquinone, menaquinone; lipid-soluble), cytochromes (a, b, c, o; haem). Bacterial ETCs are branched and modular: different dehydrogenases and terminal oxidases (bo₃, bd with high O₂ affinity) or anaerobic reductases (nitrate reductase, fumarate reductase). They pump protons to form a proton motive force (Δp = Δψ − 2.3(RT/F)ΔpH), used by ATP synthase (F₁F₀), flagella and transport. Uncouplers (dinitrophenol) and inhibitors (cyanide, rotenone)." },
      ],
      mcqs: [
        ["EASY", "Electrons flow spontaneously from donors with", ["more negative to more positive reduction potentials", "positive to negative potentials", "equal potentials only", "no potential"], "A", "Redox tower.", "Redox"],
        ["EASY", "The proton motive force drives", ["ATP synthase", "DNA replication", "transcription", "glycolysis"], "A", "Chemiosmosis.", "PMF"],
        ["MEDIUM", "Lipid-soluble electron carriers in membranes are", ["quinones", "NAD⁺", "cytochrome c only", "ferredoxin"], "A", "Mobile.", "Carriers"],
        ["MEDIUM", "The E°′ of the O₂/H₂O couple is about", ["+0.82 V", "−0.32 V", "0 V", "+0.03 V"], "A", "Acceptor.", "Redox"],
        ["HARD", "The bd-type terminal oxidase is useful for bacteria because it has", ["high affinity for O₂ under microaerobic conditions", "no affinity for O₂", "nitrate reductase activity", "photosynthetic activity"], "A", "Branched ETC.", "Carriers"],
        ["HARD", "Uncouplers such as dinitrophenol", ["dissipate the proton gradient so ATP synthesis stops", "block electron flow", "inhibit ATP synthase directly", "increase ATP synthesis"], "A", "Protonophore.", "PMF"],
      ],
    },
    "Glucose catabolism: EMP, pentose phosphate and Entner–Doudoroff pathways": {
      lesson: [
        { id: "tab", type: "table", caption: "Comparison", headers: ["Pathway", "Key enzymes", "Net yield per glucose"], rows: [["Embden–Meyerhof–Parnas (glycolysis)", "Phosphofructokinase, aldolase", "2 ATP, 2 NADH, 2 pyruvate"], ["Entner–Doudoroff", "6-phosphogluconate dehydratase, KDPG aldolase", "1 ATP, 1 NADH, 1 NADPH, 2 pyruvate (Pseudomonas, Zymomonas)"], ["Pentose phosphate", "G6P dehydrogenase, transketolase, transaldolase", "NADPH and pentoses; biosynthesis"]] },
        { id: "nt", type: "callout", variant: "note", body: "Zymomonas mobilis uses the ED pathway for ethanol production. Archaea use modified ED and EMP pathways. Phosphoketolase pathway in heterofermentative lactic acid bacteria (Leuconostoc) yields lactate, ethanol and CO₂." },
      ],
      mcqs: [
        ["EASY", "The EMP pathway produces per glucose a net of", ["2 ATP", "1 ATP", "4 ATP", "38 ATP"], "A", "Substrate-level.", "EMP"],
        ["EASY", "The Entner–Doudoroff pathway is common in", ["Pseudomonas", "Streptococcus", "Clostridium", "Lactobacillus"], "A", "Gram-negatives.", "ED"],
        ["MEDIUM", "The key intermediate unique to the ED pathway is", ["2-keto-3-deoxy-6-phosphogluconate (KDPG)", "fructose-1,6-bisphosphate", "ribose-5-phosphate", "citrate"], "A", "KDPG aldolase.", "ED"],
        ["MEDIUM", "The ED pathway yields per glucose", ["1 ATP, 1 NADH and 1 NADPH", "2 ATP and 2 NADH", "no ATP", "4 ATP"], "A", "Lower yield.", "ED"],
        ["HARD", "Zymomonas mobilis produces ethanol via the", ["Entner–Doudoroff pathway", "EMP pathway", "phosphoketolase pathway", "glyoxylate cycle"], "A", "Industrial.", "ED"],
        ["HARD", "Heterofermentative Leuconostoc uses the", ["phosphoketolase pathway", "EMP pathway only", "ED pathway", "Calvin cycle"], "A", "Lactate + ethanol + CO₂.", "Variants"],
      ],
    },
    "TCA and glyoxylate cycles": {
      lesson: [
        { id: "tca", type: "text", heading: "TCA cycle", body: "Acetyl-CoA combines with oxaloacetate (citrate synthase) and is oxidised to 2 CO₂, generating 3 NADH, 1 FADH₂ (succinate dehydrogenase, membrane-bound) and 1 GTP/ATP per turn. It is amphibolic: intermediates feed biosynthesis (2-oxoglutarate → glutamate; oxaloacetate → aspartate; succinyl-CoA → haem), replenished by anaplerotic reactions (pyruvate or PEP carboxylase). In bacteria it occurs in the cytoplasm; under anaerobic conditions many bacteria run a branched, non-cyclic version." },
        { id: "gly", type: "text", heading: "Glyoxylate cycle", body: "Allows growth on acetate or fatty acids (C2 compounds) by bypassing the decarboxylation steps: isocitrate lyase cleaves isocitrate into succinate and glyoxylate; malate synthase condenses glyoxylate with acetyl-CoA to malate. Net: 2 acetyl-CoA → succinate (C4) for gluconeogenesis. Present in bacteria (E. coli on acetate), fungi, plant glyoxysomes (oilseeds), absent in most animals; important for Mycobacterium tuberculosis persistence." },
      ],
      mcqs: [
        ["EASY", "Each turn of the TCA cycle releases how many CO₂?", ["2", "1", "3", "6"], "A", "Oxidation.", "TCA"],
        ["EASY", "The glyoxylate cycle enables growth on", ["acetate", "glucose only", "nitrogen gas", "light"], "A", "C2.", "Glyoxylate"],
        ["MEDIUM", "The enzymes unique to the glyoxylate cycle are", ["isocitrate lyase and malate synthase", "citrate synthase and aconitase", "pyruvate kinase and enolase", "PEP carboxykinase and aldolase"], "A", "Bypass.", "Glyoxylate"],
        ["MEDIUM", "Reactions that replenish TCA intermediates are", ["anaplerotic", "catabolic only", "glycolytic", "amphibolic only"], "A", "Filling up.", "TCA"],
        ["HARD", "One TCA turn yields", ["3 NADH, 1 FADH₂ and 1 GTP", "2 NADH and 2 ATP", "4 NADH", "1 NADH and 3 FADH₂"], "A", "Stoichiometry.", "TCA"],
        ["HARD", "Isocitrate lyase is a drug target in", ["Mycobacterium tuberculosis", "Streptococcus pyogenes", "HIV", "Plasmodium"], "A", "Persistence.", "Glyoxylate"],
      ],
    },
    Fermentation: {
      lesson: [
        { id: "txt", type: "text", heading: "Fermentation", body: "Fermentation is energy metabolism in which an organic compound serves as both electron donor and acceptor, regenerating NAD⁺ without an electron transport chain; ATP comes from substrate-level phosphorylation (2 ATP per glucose in many types). Types: homolactic (Lactococcus, Streptococcus; 2 lactate), heterolactic (Leuconostoc; lactate, ethanol, CO₂), alcoholic (Saccharomyces, Zymomonas; ethanol + CO₂ via pyruvate decarboxylase), mixed-acid (E. coli; methyl red positive: lactate, acetate, succinate, formate, H₂, CO₂, ethanol), butanediol (Enterobacter; Voges–Proskauer positive: acetoin), butyric and acetone–butanol (Clostridium acetobutylicum; Weizmann), propionic (Propionibacterium; Swiss cheese holes). Pasteur effect: yeast consumes less sugar aerobically; Crabtree effect: yeast ferments even aerobically at high glucose." },
      ],
      mcqs: [
        ["EASY", "In fermentation ATP is produced mainly by", ["substrate-level phosphorylation", "oxidative phosphorylation", "photophosphorylation", "chemiosmosis"], "A", "No ETC.", "Concept"],
        ["EASY", "Alcoholic fermentation by yeast produces ethanol and", ["CO₂", "lactate", "acetone", "H₂ only"], "A", "Products.", "Types"],
        ["MEDIUM", "Mixed-acid fermentation by E. coli gives a positive", ["methyl red test", "Voges–Proskauer test", "indole test only", "catalase test"], "A", "IMViC.", "Types"],
        ["MEDIUM", "Acetone–butanol fermentation is carried out by", ["Clostridium acetobutylicum", "Lactobacillus", "Propionibacterium", "Acetobacter"], "A", "Weizmann.", "Types"],
        ["HARD", "Holes in Swiss cheese result from CO₂ produced in", ["propionic acid fermentation", "homolactic fermentation", "alcoholic fermentation", "butyric fermentation"], "A", "Propionibacterium.", "Types"],
        ["HARD", "The Crabtree effect describes yeast", ["fermenting even aerobically at high glucose", "stopping fermentation in air", "using lactate", "fixing nitrogen"], "A", "Overflow.", "Concept"],
      ],
    },
    "Anaerobic respiration and chemolithotrophy": {
      lesson: [
        { id: "an", type: "text", heading: "Anaerobic respiration", body: "Anaerobic respiration uses an ETC with terminal acceptors other than O₂, yielding less energy than aerobic respiration (lower E°′): nitrate (denitrification NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ by Pseudomonas, Paracoccus; nitrate ammonification), Fe³⁺ and Mn⁴⁺ (Geobacter, Shewanella; extracellular electron transfer), sulphate (Desulfovibrio → H₂S), fumarate (→ succinate), CO₂ (methanogenic archaea → CH₄; acetogens → acetate). Acceptors are used in a redox succession in sediments." },
        { id: "chem", type: "text", heading: "Chemolithotrophy", body: "Chemolithotrophs oxidise inorganic electron donors for energy, usually fixing CO₂ (Calvin cycle): hydrogen bacteria (H₂), nitrifiers — ammonia oxidisers (Nitrosomonas: NH₃ → NO₂⁻; also ammonia-oxidising archaea) and nitrite oxidisers (Nitrobacter: NO₂⁻ → NO₃⁻); comammox Nitrospira; sulphur oxidisers (Thiobacillus, Beggiatoa); iron oxidisers (Acidithiobacillus ferrooxidans; bioleaching); anammox (NH₄⁺ + NO₂⁻ → N₂; Brocadia, anammoxosome). Many donors have positive potentials, so reverse electron flow is needed to make NAD(P)H." },
      ],
      mcqs: [
        ["EASY", "Denitrification converts nitrate ultimately to", ["N₂", "NH₃", "NO₃⁻ again", "amino acids"], "A", "Gas loss.", "Anaerobic respiration"],
        ["EASY", "Nitrosomonas oxidises", ["ammonia to nitrite", "nitrite to nitrate", "sulphide to sulphate", "iron"], "A", "Nitrification.", "Chemolithotrophy"],
        ["MEDIUM", "Sulphate-reducing bacteria such as Desulfovibrio produce", ["hydrogen sulphide", "methane", "oxygen", "nitrogen gas"], "A", "Anaerobic.", "Anaerobic respiration"],
        ["MEDIUM", "Methanogens belong to the", ["Archaea", "Bacteria", "Fungi", "Protozoa"], "A", "CH₄ producers.", "Anaerobic respiration"],
        ["HARD", "Chemolithotrophs often need reverse electron flow to", ["generate NAD(P)H from high-potential donors", "make ATP", "fix nitrogen", "store sulphur"], "A", "Energetics.", "Chemolithotrophy"],
        ["HARD", "The anammox reaction converts ammonium and nitrite into", ["N₂", "nitrate", "N₂O", "urea"], "A", "Anaerobic ammonium oxidation.", "Chemolithotrophy"],
      ],
    },
    "Bacterial photosynthesis and the Calvin cycle": {
      lesson: [
        { id: "tab", type: "table", caption: "Phototrophic bacteria", headers: ["Group", "Features"], rows: [["Cyanobacteria", "Oxygenic; chlorophyll a, phycobilisomes; two photosystems; heterocysts fix N₂"], ["Purple sulphur bacteria", "Anoxygenic; bacteriochlorophyll a/b; H₂S donor, sulphur globules inside (Chromatium)"], ["Purple non-sulphur bacteria", "Anoxygenic; photoheterotrophs (Rhodobacter, Rhodospirillum)"], ["Green sulphur bacteria", "Anoxygenic; chlorosomes; reverse TCA for CO₂ fixation (Chlorobium)"], ["Green non-sulphur (Chloroflexus)", "3-hydroxypropionate bicycle"], ["Heliobacteria", "Gram-positive; bacteriochlorophyll g"]] },
        { id: "cc", type: "text", heading: "CO₂ fixation", body: "The Calvin–Benson–Bassham cycle (most autotrophs, including cyanobacteria and many chemolithotrophs) uses Rubisco and phosphoribulokinase; carboxysomes concentrate CO₂ around Rubisco. Per CO₂: 3 ATP + 2 NAD(P)H. Alternative pathways: reductive TCA (Chlorobium), Wood–Ljungdahl/reductive acetyl-CoA (acetogens, methanogens), 3-hydroxypropionate and related cycles. Anoxygenic photosynthesis uses a single photosystem and cannot split water." },
      ],
      mcqs: [
        ["EASY", "Oxygenic photosynthesis among bacteria occurs in", ["cyanobacteria", "purple sulphur bacteria", "green sulphur bacteria", "heliobacteria"], "A", "Two photosystems.", "Phototrophs"],
        ["EASY", "The key CO₂-fixing enzyme of the Calvin cycle is", ["Rubisco", "PEP carboxylase", "nitrogenase", "ATP citrate lyase"], "A", "Enzyme.", "Calvin cycle"],
        ["MEDIUM", "Purple sulphur bacteria use as electron donor", ["H₂S", "H₂O", "NH₃", "Fe²⁺ only"], "A", "Anoxygenic.", "Phototrophs"],
        ["MEDIUM", "Green sulphur bacteria fix CO₂ through the", ["reverse TCA cycle", "Calvin cycle", "glyoxylate cycle", "ED pathway"], "A", "Chlorobium.", "CO₂ fixation"],
        ["HARD", "Carboxysomes function to", ["concentrate CO₂ around Rubisco", "store sulphur", "fix nitrogen", "provide buoyancy"], "A", "Microcompartments.", "Calvin cycle"],
        ["HARD", "Acetogens fix CO₂ via the", ["Wood–Ljungdahl pathway", "Calvin cycle", "reverse TCA", "3-hydroxypropionate cycle"], "A", "Reductive acetyl-CoA.", "CO₂ fixation"],
      ],
    },
    "Biosynthesis and its regulation in microbes": {
      lesson: [
        { id: "fa", type: "text", heading: "Fatty acid synthesis", body: "In bacteria, fatty acid synthesis uses a type II (dissociated) synthase: acetyl-CoA carboxylase makes malonyl-CoA (biotin; committed step); malonyl groups are transferred to acyl carrier protein (ACP); cycles of condensation (FabH, FabB/F), reduction (FabG), dehydration (FabA/Z) and reduction (FabI, target of triclosan and isoniazid's InhA in mycobacteria) add two carbons each round; unsaturated fatty acids form anaerobically via FabA. Phospholipids are made from glycerol-3-phosphate." },
        { id: "reg", type: "text", heading: "Regulation of amino acid and central pathways", body: "Common mechanisms: feedback inhibition of the first committed enzyme (threonine deaminase by isoleucine), isoenzymes with separate end-product control (three aspartokinases in E. coli regulated by Lys, Thr, Met), concerted and cumulative feedback inhibition (glutamine synthetase), repression (trp operon) and attenuation (trp, his, leu), covalent modification (GS adenylylation), catabolite repression (cAMP–CRP; inducer exclusion), the stringent response (ppGpp under amino acid starvation), and global regulators (ArcA/B, FNR for oxygen)." },
      ],
      mcqs: [
        ["EASY", "The committed step of fatty acid synthesis forms", ["malonyl-CoA", "acetoacetyl-CoA", "palmitate", "glycerol-3-phosphate"], "A", "ACC.", "Fatty acids"],
        ["EASY", "End-product inhibition of the first enzyme of a pathway is", ["feedback inhibition", "induction", "transduction", "attenuation only"], "A", "Regulation.", "Regulation"],
        ["MEDIUM", "In E. coli, three aspartokinase isoenzymes are controlled separately by", ["lysine, threonine and methionine", "glucose, lactose and galactose", "tryptophan only", "ATP only"], "A", "Isoenzymes.", "Regulation"],
        ["MEDIUM", "Bacterial fatty acid synthesis uses a", ["type II dissociated synthase", "type I multifunctional synthase only", "polyketide synthase", "ribosome"], "A", "Fab enzymes.", "Fatty acids"],
        ["HARD", "Isoniazid inhibits mycobacterial", ["InhA (enoyl-ACP reductase)", "acetyl-CoA carboxylase", "DNA gyrase", "RNA polymerase"], "A", "Mycolic acids.", "Fatty acids"],
        ["HARD", "The stringent response is mediated by", ["(p)ppGpp", "cAMP", "c-di-GMP", "AHL"], "A", "Amino acid starvation.", "Regulation"],
      ],
    },
  },
};
