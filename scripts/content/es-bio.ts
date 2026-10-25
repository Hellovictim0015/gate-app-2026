// ES · Environmental Microbiology and Global Environmental Issues topics not shared with other branches: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ES_BIO: Record<string, Record<string, TopicContent>> = {
  Microorganisms: {
    "Classification and diversity of microorganisms": {
      lesson: [
        { id: "dom", type: "table", caption: "Three domains (Woese)", headers: ["Domain", "Cell type", "Examples"], rows: [["Bacteria", "Prokaryotic, peptidoglycan wall", "E. coli, Nitrosomonas"], ["Archaea", "Prokaryotic, ether-linked lipids, no peptidoglycan", "Methanogens, halophiles"], ["Eukarya", "Nucleus and organelles", "Fungi, algae, protozoa"]] },
        { id: "class", type: "text", heading: "Ways of grouping", body: "By shape: cocci, bacilli, spirilla. By oxygen: obligate aerobes, facultative anaerobes, obligate anaerobes. By temperature: psychrophiles (< 20 °C), mesophiles (20–45 °C), thermophiles (45–70 °C and above). By energy and carbon source: photo- or chemotrophs, auto- or heterotrophs. Viruses are acellular and replicate only inside host cells." },
        { id: "cell", type: "formula", label: "Bacterial cell", expression: "empirical formula C₅H₇O₂N (M = 113);  typical size ≈ 1 µm;  N ≈ 12.4% of dry mass" },
      ],
      mcqs: [
        ["EASY", "Methanogens belong to the domain", ["Archaea", "Bacteria", "Eukarya", "Viruses"], "A", "Ether lipids, no peptidoglycan.", "Domains"],
        ["EASY", "Rod-shaped bacteria are called", ["bacilli", "cocci", "spirilla", "vibrios only"], "A", "Shape classes.", "Morphology"],
        ["MEDIUM", "An organism that grows best at 55 °C is a", ["thermophile", "psychrophile", "mesophile", "halophile"], "A", "45–70 °C.", "Temperature"],
        ["MEDIUM", "A bacterium using CO₂ as carbon source and oxidising NH₄⁺ for energy is a", ["chemoautotroph", "photoheterotroph", "chemoheterotroph", "photoautotroph"], "A", "Nitrifier.", "Nutrition"],
        ["HARD", "Using C₅H₇O₂N, the nitrogen content of bacterial biomass is about", ["12.4%", "6.2%", "24.8%", "14%"], "A", "14/113.", "Composition"],
        ["HARD", "A spherical cell of 1 µm diameter and density 1.1 g/cm³ has a mass of about", ["5.8 × 10⁻¹³ g", "5.8 × 10⁻¹⁰ g", "1.1 × 10⁻¹² g", "5.8 × 10⁻¹⁶ g"], "A", "π/6 × 10⁻¹² cm³ × 1.1.", "Cell mass"],
      ],
    },
    "Microbes in treatment, bioremediation and biogeochemical cycles": {
      lesson: [
        { id: "n", type: "table", caption: "Nitrogen cycle", headers: ["Process", "Change", "Organisms"], rows: [["Fixation", "N₂ → NH₃", "Rhizobium, Azotobacter, cyanobacteria"], ["Nitrification", "NH₄⁺ → NO₂⁻ → NO₃⁻", "Nitrosomonas, Nitrobacter"], ["Denitrification", "NO₃⁻ → N₂", "Pseudomonas and other heterotrophs"], ["Anammox", "NH₄⁺ + NO₂⁻ → N₂", "Planctomycetes"]] },
        { id: "rem", type: "text", heading: "Bioremediation", body: "In situ methods treat contamination in place (biostimulation with nutrients or oxygen, bioventing, bioaugmentation with added strains). Ex situ methods excavate or pump the material (landfarming, biopiles, composting, bioreactors). Success needs a degradable contaminant, suitable electron acceptors and nutrients." },
        { id: "ch4", type: "formula", label: "Methane from COD", expression: "≈ 0.35 m³ CH₄ (STP) per kg COD removed anaerobically" },
      ],
      mcqs: [
        ["EASY", "Nitrosomonas oxidises", ["ammonium to nitrite", "nitrite to nitrate", "nitrate to N₂", "N₂ to ammonia"], "A", "First nitrification step.", "Nitrogen cycle"],
        ["EASY", "Adding nutrients to stimulate native microbes is called", ["biostimulation", "bioaugmentation", "landfilling", "incineration"], "A", "Native population.", "Bioremediation"],
        ["MEDIUM", "Anammox bacteria convert", ["ammonium and nitrite directly to N₂", "nitrate to ammonia", "N₂ to nitrate", "methane to CO₂"], "A", "Anaerobic ammonium oxidation.", "Nitrogen cycle"],
        ["MEDIUM", "Spreading oily sludge on soil and tilling it periodically is", ["landfarming", "bioventing", "pump-and-treat", "air sparging"], "A", "Ex situ.", "Bioremediation"],
        ["HARD", "An anaerobic reactor removing 10 kg COD produces methane of about", ["3.5 m³", "35 m³", "0.35 m³", "10 m³"], "A", "10 × 0.35.", "Methane yield"],
        ["HARD", "Biological nitrogen fixation is carried out by the enzyme", ["nitrogenase", "nitrate reductase", "urease", "amylase"], "A", "Oxygen-sensitive.", "Fixation"],
      ],
    },
  },

  "Cell Chemistry and Cell Biology": {
    "Biomolecules: proteins, nucleic acids, lipids and polysaccharides": {
      lesson: [
        { id: "tab", type: "table", caption: "Biomolecules", headers: ["Class", "Monomer", "Bond"], rows: [["Proteins", "Amino acids (20)", "Peptide"], ["Nucleic acids", "Nucleotides", "Phosphodiester"], ["Polysaccharides", "Monosaccharides", "Glycosidic"], ["Lipids", "Fatty acids + glycerol", "Ester"]] },
        { id: "dna", type: "text", heading: "DNA and RNA", body: "DNA is a double helix with base pairs A–T and G–C (Chargaff: A = T, G = C). RNA is single-stranded with uracil in place of thymine. Three bases form a codon; 4³ = 64 codons code for 20 amino acids and stop signals." },
        { id: "fn", type: "callout", variant: "note", body: "Enzymes are proteins; cell membranes are phospholipid bilayers; cellulose and starch are glucose polymers differing only in glycosidic linkage (β versus α)." },
      ],
      mcqs: [
        ["EASY", "Amino acids in a protein are joined by", ["peptide bonds", "glycosidic bonds", "phosphodiester bonds", "ester bonds"], "A", "Amide link.", "Proteins"],
        ["EASY", "RNA contains uracil in place of", ["thymine", "adenine", "guanine", "cytosine"], "A", "U pairs with A.", "Nucleic acids"],
        ["MEDIUM", "Cellulose differs from starch in having", ["β-glycosidic links", "fructose units", "peptide bonds", "phosphate groups"], "A", "β(1→4).", "Polysaccharides"],
        ["MEDIUM", "The number of possible triplet codons is", ["64", "20", "16", "61"], "A", "4³.", "Genetic code"],
        ["HARD", "DNA containing 20% cytosine contains adenine of", ["30%", "20%", "40%", "60%"], "A", "G = C = 20%; A = T = 30%.", "Chargaff"],
        ["HARD", "An mRNA coding region of 900 nucleotides including one stop codon codes for", ["299 amino acids", "300 amino acids", "900 amino acids", "450 amino acids"], "A", "300 codons − 1 stop.", "Genetic code"],
      ],
    },
    "Cell structure, membranes and cell walls": {
      lesson: [
        { id: "pe", type: "table", caption: "Prokaryote versus eukaryote", headers: ["Feature", "Prokaryote", "Eukaryote"], rows: [["Nucleus", "None (nucleoid)", "Membrane-bound"], ["Ribosomes", "70S", "80S"], ["Organelles", "None membrane-bound", "Mitochondria, ER, Golgi"], ["Size", "≈ 1 µm", "≈ 10–100 µm"]] },
        { id: "gram", type: "text", heading: "Cell walls and Gram stain", body: "Gram-positive bacteria have a thick peptidoglycan wall and retain crystal violet (purple). Gram-negative bacteria have a thin peptidoglycan layer and an outer membrane of lipopolysaccharide; alcohol decolourises them and safranin stains them pink." },
        { id: "sv", type: "formula", label: "Transport and size", expression: "sphere surface/volume = 6/d;  passive diffusion, facilitated diffusion and active transport (needs ATP) cross the membrane" },
      ],
      mcqs: [
        ["EASY", "Bacterial ribosomes are", ["70S", "80S", "60S", "90S"], "A", "Prokaryotic.", "Structure"],
        ["EASY", "Gram-positive bacteria appear", ["purple", "pink", "green", "colourless"], "A", "Retain crystal violet.", "Gram stain"],
        ["MEDIUM", "The outer membrane of Gram-negative bacteria contains", ["lipopolysaccharide", "chitin", "cellulose", "thick peptidoglycan"], "A", "LPS, an endotoxin.", "Cell wall"],
        ["MEDIUM", "Transport against a concentration gradient requires", ["active transport", "simple diffusion", "osmosis", "facilitated diffusion"], "A", "Uses energy.", "Membranes"],
        ["HARD", "A spherical cell 1 µm in diameter has a surface-to-volume ratio of", ["6 µm⁻¹", "3 µm⁻¹", "1 µm⁻¹", "0.5 µm⁻¹"], "A", "6/d.", "Size"],
        ["HARD", "Doubling a spherical cell's diameter makes its surface-to-volume ratio", ["half", "double", "four times", "unchanged"], "A", "∝ 1/d.", "Size"],
      ],
    },
    "Antimicrobial resistance and quorum sensing": {
      lesson: [
        { id: "mech", type: "table", caption: "Resistance mechanisms", headers: ["Mechanism", "Example"], rows: [["Enzymatic inactivation", "β-lactamase destroys penicillins"], ["Efflux pumps", "Tetracycline pumped out"], ["Target modification", "Altered penicillin-binding proteins (MRSA)"], ["Reduced permeability", "Porin loss in Gram-negatives"]] },
        { id: "hgt", type: "text", heading: "Spread of resistance", body: "Resistance genes move by conjugation (plasmids via pili), transformation (uptake of free DNA) and transduction (by bacteriophages). Wastewater plants, hospital effluent and manure are hotspots of antibiotic-resistant bacteria and genes." },
        { id: "qs", type: "text", heading: "Quorum sensing", body: "Bacteria release signal molecules (acyl-homoserine lactones in Gram-negatives, autoinducing peptides in Gram-positives). Above a threshold density, gene expression switches on biofilm formation, virulence or bioluminescence (Vibrio fischeri). Quorum quenching is studied to curb membrane biofouling." },
      ],
      mcqs: [
        ["EASY", "Transfer of plasmids between bacteria through a pilus is", ["conjugation", "transduction", "transformation", "binary fission"], "A", "Cell-to-cell contact.", "Gene transfer"],
        ["EASY", "Quorum sensing lets bacteria respond to", ["their population density", "light only", "temperature only", "gravity"], "A", "Signal concentration.", "Quorum sensing"],
        ["MEDIUM", "β-lactamase gives resistance by", ["hydrolysing the antibiotic", "pumping it out", "changing ribosomes", "thickening the capsule"], "A", "Enzymatic inactivation.", "Mechanisms"],
        ["MEDIUM", "Gram-negative quorum-sensing signals are usually", ["acyl-homoserine lactones", "autoinducing peptides", "steroids", "glucose"], "A", "AHLs.", "Quorum sensing"],
        ["HARD", "With a resistant-mutant frequency of 10⁻⁸, a population of 10¹⁰ cells contains about", ["100 resistant cells", "1 resistant cell", "10⁸ resistant cells", "10 000 resistant cells"], "A", "10¹⁰ × 10⁻⁸.", "Mutation"],
        ["HARD", "DNA transfer into a bacterium by a bacteriophage is", ["transduction", "conjugation", "transformation", "transcription"], "A", "Viral vector.", "Gene transfer"],
      ],
    },
  },

  "Microbial Metabolism": {
    "Glycolysis, TCA cycle and electron transport": {
      lesson: [
        { id: "gly", type: "formula", label: "Glycolysis", expression: "glucose → 2 pyruvate + 2 ATP (net) + 2 NADH  (cytoplasm, no O₂ needed)" },
        { id: "tca", type: "formula", label: "Link reaction and TCA (per glucose)", expression: "2 pyruvate → 2 acetyl-CoA + 2 CO₂ + 2 NADH;  TCA: 6 NADH + 2 FADH₂ + 2 GTP + 4 CO₂" },
        { id: "etc", type: "text", heading: "Electron transport", body: "NADH and FADH₂ pass electrons along membrane carriers to O₂, pumping protons; ATP synthase uses the proton motive force (chemiosmosis). Modern estimates give about 2.5 ATP per NADH and 1.5 per FADH₂, so about 30–32 ATP per glucose." },
      ],
      mcqs: [
        ["EASY", "Glycolysis takes place in the", ["cytoplasm", "mitochondrial matrix", "nucleus", "cell wall"], "A", "Even in prokaryotes.", "Glycolysis"],
        ["EASY", "The final electron acceptor in aerobic respiration is", ["oxygen", "pyruvate", "NAD⁺", "CO₂"], "A", "Forms water.", "Electron transport"],
        ["MEDIUM", "The net ATP gain from glycolysis per glucose is", ["2", "4", "36", "1"], "A", "4 made, 2 used.", "Glycolysis"],
        ["MEDIUM", "Complete aerobic oxidation releases CO₂ per glucose of", ["6 mol", "2 mol", "4 mol", "12 mol"], "A", "2 (link) + 4 (TCA).", "TCA"],
        ["HARD", "With 2.5 ATP/NADH and 1.5 ATP/FADH₂, total ATP per glucose (including 2 ATP and 2 GTP) is about", ["32", "38", "36", "28"], "A", "10 × 2.5 + 2 × 1.5 + 4.", "ATP yield"],
        ["HARD", "ATP synthase is driven directly by", ["the proton motive force", "glucose binding", "CO₂ release", "light only"], "A", "Chemiosmosis.", "Electron transport"],
      ],
    },
    "Fermentation and anaerobic respiration": {
      lesson: [
        { id: "def", type: "text", heading: "Two anaerobic routes", body: "Fermentation uses an internal organic acceptor (pyruvate or its products) and yields only the 2 ATP of glycolysis. Anaerobic respiration uses an external inorganic acceptor other than O₂ — nitrate, sulphate or CO₂ — and an electron-transport chain, so it yields more energy than fermentation." },
        { id: "eq", type: "formula", label: "Fermentations", expression: "alcoholic: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (0.511 g ethanol/g glucose);  lactic: C₆H₁₂O₆ → 2CH₃CHOHCOOH" },
        { id: "ad", type: "table", caption: "Anaerobic digestion", headers: ["Stage", "Product"], rows: [["Hydrolysis", "Sugars, amino acids, fatty acids"], ["Acidogenesis", "Volatile fatty acids, alcohols"], ["Acetogenesis", "Acetate, H₂, CO₂"], ["Methanogenesis", "CH₄ + CO₂ (≈ 70% from acetate)"]] },
      ],
      mcqs: [
        ["EASY", "Fermentation differs from respiration in using", ["an internal organic electron acceptor", "oxygen as acceptor", "sunlight", "an electron transport chain to O₂"], "A", "No external acceptor.", "Definitions"],
        ["EASY", "The last stage of anaerobic digestion is", ["methanogenesis", "hydrolysis", "acidogenesis", "nitrification"], "A", "Methane formed.", "Anaerobic digestion"],
        ["MEDIUM", "Sulphate-reducing bacteria produce", ["H₂S", "O₂", "NO₃⁻", "CH₃OH"], "A", "Sulphate as acceptor.", "Anaerobic respiration"],
        ["MEDIUM", "Most methane in a digester is formed from", ["acetate", "nitrate", "oxygen", "glucose directly"], "A", "Acetoclastic methanogens.", "Methanogenesis"],
        ["HARD", "Fermenting 1000 kg of glucose completely gives ethanol (density 0.789 kg/L) of about", ["648 L", "511 L", "1000 L", "403 L"], "A", "511 kg/0.789.", "Stoichiometry"],
        ["HARD", "In CH₃COOH → CH₄ + CO₂, the mass of methane per kg of acetic acid is about", ["0.27 kg", "0.73 kg", "0.53 kg", "1 kg"], "A", "16/60.", "Stoichiometry"],
      ],
    },
    "Enzymes and enzyme kinetics": {
      lesson: [
        { id: "mm", type: "formula", label: "Michaelis–Menten", expression: "v = V_max S/(K_m + S);  at S = K_m, v = V_max/2" },
        { id: "lb", type: "formula", label: "Lineweaver–Burk", expression: "1/v = (K_m/V_max)(1/S) + 1/V_max  (slope K_m/V_max, intercept 1/V_max)" },
        { id: "inh", type: "table", caption: "Inhibition", headers: ["Type", "Apparent K_m", "V_max"], rows: [["Competitive", "Increases (× (1 + I/K_i))", "Unchanged"], ["Non-competitive", "Unchanged", "Decreases"], ["Uncompetitive", "Decreases", "Decreases"]] },
        { id: "f", type: "callout", variant: "note", body: "Enzyme activity rises with temperature to an optimum and then falls as the protein denatures; each enzyme also has an optimum pH." },
      ],
      mcqs: [
        ["EASY", "At S = K_m, the reaction velocity is", ["half of V_max", "equal to V_max", "zero", "a quarter of V_max"], "A", "Definition of K_m.", "Michaelis–Menten"],
        ["EASY", "A competitive inhibitor leaves unchanged the", ["V_max", "apparent K_m", "slope of the Lineweaver–Burk plot", "binding site"], "A", "Overcome by high S.", "Inhibition"],
        ["MEDIUM", "With V_max = 10 units and K_m = 2 mM, the velocity at S = 6 mM is", ["7.5 units", "5 units", "3.3 units", "10 units"], "A", "10 × 6/8.", "Michaelis–Menten"],
        ["MEDIUM", "The y-intercept of a Lineweaver–Burk plot is", ["1/V_max", "K_m", "−1/K_m", "K_m/V_max"], "A", "At 1/S = 0.", "Lineweaver–Burk"],
        ["HARD", "To reach 90% of V_max with K_m = 2 mM, S must be", ["18 mM", "9 mM", "2 mM", "1.8 mM"], "A", "0.9 = S/(2 + S).", "Michaelis–Menten"],
        ["HARD", "A competitive inhibitor with I/K_i = 1 at S = 6 mM (V_max 10, K_m 2) gives a velocity of", ["6 units", "7.5 units", "3.75 units", "5 units"], "A", "Apparent K_m = 4; 10 × 6/10.", "Inhibition"],
      ],
    },
  },

  "Growth and Control of Microorganisms": {
    "Microbial growth and Monod kinetics": {
      lesson: [
        { id: "ph", type: "text", heading: "Growth curve", body: "A batch culture passes through lag (adaptation), exponential (log) growth, stationary (substrate exhausted or toxins build up) and death phases." },
        { id: "exp", type: "formula", label: "Exponential growth", expression: "N = N₀2^(t/t_d) = N₀e^(µt);  doubling time t_d = ln 2/µ" },
        { id: "monod", type: "formula", label: "Monod kinetics", expression: "µ = µ_max S/(K_s + S);  net growth µ − k_d;  yield Y = ΔX/ΔS" },
      ],
      mcqs: [
        ["EASY", "Cells divide at a constant, maximal rate in the", ["exponential phase", "lag phase", "stationary phase", "death phase"], "A", "Log growth.", "Growth curve"],
        ["EASY", "In Monod kinetics, K_s is the substrate concentration at which", ["µ = µ_max/2", "µ = µ_max", "µ = 0", "cells die"], "A", "Half-saturation constant.", "Monod"],
        ["MEDIUM", "Bacteria doubling every 20 minutes multiply in 2 hours by", ["64", "6", "12", "128"], "A", "2⁶.", "Exponential growth"],
        ["MEDIUM", "A yield of 0.5 mg cells/mg substrate with 200 mg/L substrate consumed gives biomass of", ["100 mg/L", "400 mg/L", "200 mg/L", "50 mg/L"], "A", "Y × ΔS.", "Yield"],
        ["HARD", "With µ_max = 6 per day and K_s = 20 mg/L, µ at S = 20 mg/L is", ["3 per day", "6 per day", "1.5 per day", "4 per day"], "A", "6 × 20/40.", "Monod"],
        ["HARD", "The doubling time at that growth rate is about", ["5.5 h", "11 h", "2.8 h", "8 h"], "A", "0.693/3 d × 24.", "Doubling time"],
      ],
    },
    "Batch and continuous culture": {
      lesson: [
        { id: "chem", type: "formula", label: "Chemostat at steady state", expression: "µ = D = F/V;  S = K_s D/(µ_max − D);  X = Y(S₀ − S);  productivity = DX" },
        { id: "wash", type: "formula", label: "Washout", expression: "cells wash out when D > D_crit = µ_max S₀/(K_s + S₀)" },
        { id: "cmp", type: "text", heading: "Batch versus continuous", body: "A batch culture changes with time; a chemostat holds a steady state set by the dilution rate. In activated sludge the solids retention time (SRT) plays the role of 1/D for biomass and must exceed the minimum needed to avoid washout, especially for slow nitrifiers." },
      ],
      mcqs: [
        ["EASY", "In a chemostat at steady state, the specific growth rate equals", ["the dilution rate", "zero", "µ_max always", "the death rate only"], "A", "µ = D.", "Chemostat"],
        ["EASY", "If the dilution rate exceeds the maximum growth rate, the culture", ["washes out", "grows faster", "becomes batch", "reaches higher density"], "A", "Cells leave faster than they grow.", "Washout"],
        ["MEDIUM", "With µ_max = 0.5 h⁻¹, K_s = 10 mg/L and D = 0.25 h⁻¹, the steady-state S is", ["10 mg/L", "5 mg/L", "20 mg/L", "2.5 mg/L"], "A", "10 × 0.25/0.25.", "Chemostat"],
        ["MEDIUM", "For S₀ = 500 mg/L and Y = 0.5, the steady-state biomass is", ["245 mg/L", "250 mg/L", "490 mg/L", "125 mg/L"], "A", "0.5 × 490.", "Chemostat"],
        ["HARD", "The critical dilution rate for that chemostat is about", ["0.49 h⁻¹", "0.25 h⁻¹", "0.50 h⁻¹ exactly", "0.98 h⁻¹"], "A", "0.5 × 500/510.", "Washout"],
        ["HARD", "Its biomass productivity is about", ["61 mg/L·h", "122 mg/L·h", "245 mg/L·h", "31 mg/L·h"], "A", "0.25 × 245.", "Productivity"],
      ],
    },
    "Control of microorganisms": {
      lesson: [
        { id: "def", type: "text", heading: "Terms", body: "Sterilisation kills all life including spores (autoclave at 121 °C, 15 psi, 15 min). Disinfection kills pathogens on surfaces or in water. Antisepsis is disinfection of living tissue. Pasteurisation reduces pathogens in foods (72 °C for 15 s)." },
        { id: "kin", type: "formula", label: "Kill kinetics", expression: "Chick: ln(N/N₀) = −kt;  D-value = time for one log (90%) reduction;  Chick–Watson: Cⁿt = constant (CT concept)" },
        { id: "uv", type: "callout", variant: "note", body: "UV disinfection depends on dose (mJ/cm²) = intensity × time; Cryptosporidium resists chlorine but is easily inactivated by UV." },
      ],
      mcqs: [
        ["EASY", "Autoclaving is normally done at", ["121 °C for about 15 minutes", "72 °C for 15 seconds", "100 °C for 1 second", "60 °C for 1 hour"], "A", "Moist heat under pressure.", "Sterilisation"],
        ["EASY", "Killing all microorganisms including spores is", ["sterilisation", "disinfection", "sanitisation", "antisepsis"], "A", "Complete.", "Terms"],
        ["MEDIUM", "With a D-value of 2 min, a 6-log reduction takes", ["12 min", "6 min", "3 min", "2 min"], "A", "6 × 2.", "D-value"],
        ["MEDIUM", "A 99.9% kill corresponds to", ["3-log reduction", "2-log reduction", "9-log reduction", "1-log reduction"], "A", "Factor 1000.", "Log removal"],
        ["HARD", "With a Chick's law constant of 0.23 per minute, 99% kill takes about", ["20 min", "10 min", "4.3 min", "43 min"], "A", "ln 100/0.23.", "Chick's law"],
        ["HARD", "A required CT of 30 mg·min/L at a chlorine residual of 0.5 mg/L needs a contact time of", ["60 min", "15 min", "30 min", "120 min"], "A", "30/0.5.", "CT"],
      ],
    },
  },

  "Microbiology and Health": {
    "Pathogens and indicator organisms": {
      lesson: [
        { id: "path", type: "table", caption: "Waterborne pathogens", headers: ["Group", "Examples", "Disease"], rows: [["Bacteria", "Vibrio cholerae, Salmonella Typhi, Shigella", "Cholera, typhoid, dysentery"], ["Viruses", "Hepatitis A and E, rotavirus, poliovirus", "Jaundice, diarrhoea, polio"], ["Protozoa", "Giardia, Cryptosporidium, Entamoeba", "Giardiasis, amoebic dysentery"], ["Helminths", "Ascaris, hookworm", "Intestinal worms"]] },
        { id: "ind", type: "text", heading: "Indicator organisms", body: "Pathogens are too varied to test individually, so faecal indicators are used: total coliforms, faecal (thermotolerant) coliforms and E. coli, faecal streptococci and coliphages. An ideal indicator is always present in faeces in larger numbers than pathogens, survives at least as long, and is easy to measure." },
        { id: "ratio", type: "formula", label: "FC/FS ratio", expression: "faecal coliform/faecal streptococci > 4: human faecal source;  < 0.7: animal source" },
      ],
      mcqs: [
        ["EASY", "Cholera is caused by", ["Vibrio cholerae", "Giardia lamblia", "Hepatitis A virus", "Ascaris"], "A", "Bacterial.", "Pathogens"],
        ["EASY", "The most specific indicator of faecal contamination is", ["E. coli", "total plate count", "algae", "iron bacteria"], "A", "Gut-specific.", "Indicators"],
        ["MEDIUM", "A pathogen notably resistant to chlorine is", ["Cryptosporidium", "E. coli", "Vibrio cholerae", "Salmonella"], "A", "Oocysts.", "Pathogens"],
        ["MEDIUM", "Typhoid is caused by a", ["bacterium", "virus", "protozoan", "helminth"], "A", "Salmonella Typhi.", "Pathogens"],
        ["HARD", "A sample with 2000 faecal coliforms and 400 faecal streptococci per 100 mL most likely has a", ["human source", "animal source", "industrial source", "no faecal source"], "A", "Ratio 5 > 4.", "FC/FS ratio"],
        ["HARD", "Coliphages are used as indicators mainly for", ["enteric viruses", "protozoan cysts", "heavy metals", "helminth eggs"], "A", "Similar size and survival.", "Indicators"],
      ],
    },
    "Coliform enumeration: MPN and membrane filtration": {
      lesson: [
        { id: "mpn", type: "text", heading: "Multiple-tube fermentation (MPN)", body: "Tubes of lactose broth receive serial sample volumes (e.g. 5 × 10, 5 × 1, 5 × 0.1 mL). Gas within 48 h at 35 °C is a positive presumptive test, followed by confirmed (brilliant green bile broth) and completed tests. The pattern of positives gives the most probable number from tables." },
        { id: "thomas", type: "formula", label: "Thomas approximation", expression: "MPN/100 mL ≈ 100P/√(N T)  (P positive tubes, N mL in negative tubes, T mL in all tubes)" },
        { id: "mf", type: "formula", label: "Membrane filtration", expression: "coliforms/100 mL = colonies counted × 100/mL filtered  (ideal count 20–80 colonies on m-Endo agar)" },
      ],
      mcqs: [
        ["EASY", "In the presumptive MPN test, a positive tube shows", ["gas production in lactose broth", "a blue colour", "no growth", "white precipitate"], "A", "Lactose fermentation.", "MPN"],
        ["EASY", "Membrane filtration results are reported as", ["colonies per 100 mL", "mg/L", "NTU", "MPN per litre only"], "A", "Direct count.", "Membrane filtration"],
        ["MEDIUM", "35 colonies grow after filtering 50 mL. The count is", ["70 per 100 mL", "35 per 100 mL", "17.5 per 100 mL", "3500 per 100 mL"], "A", "35 × 100/50.", "Membrane filtration"],
        ["MEDIUM", "45 colonies from 1 mL of sample filtered gives", ["4500 per 100 mL", "45 per 100 mL", "450 per 100 mL", "45 000 per 100 mL"], "A", "45 × 100.", "Membrane filtration"],
        ["HARD", "Five tubes each of 10, 1 and 0.1 mL give 5, 3 and 1 positives. Thomas's formula estimates about", ["78 per 100 mL", "9 per 100 mL", "160 per 100 mL", "780 per 100 mL"], "A", "P = 9, N = 2.4, T = 55.5; 900/√133.", "Thomas formula"],
        ["HARD", "MPN is preferred over membrane filtration for", ["turbid samples", "clear drinking water", "very low counts", "rapid results"], "A", "Particles clog filters.", "Method choice"],
      ],
    },
  },

  "Global Environmental Issues": {
    "Greenhouse gases, radiative forcing and GWP": {
      lesson: [
        { id: "rf", type: "formula", label: "CO₂ radiative forcing", expression: "ΔF = 5.35 ln(C/C₀) W/m²;  ΔT = λΔF (λ ≈ 0.8 K per W/m²)" },
        { id: "gwp", type: "table", caption: "100-year global warming potentials (approx.)", headers: ["Gas", "GWP₁₀₀", "Main sources"], rows: [["CO₂", "1", "Fossil fuels, deforestation"], ["CH₄", "≈ 28", "Rice, livestock, landfills"], ["N₂O", "≈ 265", "Fertilisers"], ["SF₆", "≈ 23 500", "Electrical switchgear"]] },
        { id: "co2e", type: "formula", label: "CO₂ equivalent", expression: "CO₂-eq = Σ mass_i × GWP_i" },
        { id: "wv", type: "callout", variant: "note", body: "Water vapour is the largest greenhouse absorber but acts as a feedback, not a forcing, because its concentration follows temperature." },
      ],
      mcqs: [
        ["EASY", "The reference gas for global warming potential is", ["CO₂", "CH₄", "N₂O", "water vapour"], "A", "GWP = 1.", "GWP"],
        ["EASY", "Methane's GWP over 100 years is roughly", ["28", "1", "265", "23 500"], "A", "AR5 value.", "GWP"],
        ["MEDIUM", "10 t of methane equals about", ["280 t CO₂-eq", "10 t CO₂-eq", "2650 t CO₂-eq", "28 t CO₂-eq"], "A", "10 × 28.", "CO₂ equivalent"],
        ["MEDIUM", "The radiative forcing from doubling CO₂ is about", ["3.7 W/m²", "1.0 W/m²", "7.4 W/m²", "0.37 W/m²"], "A", "5.35 ln 2.", "Radiative forcing"],
        ["HARD", "Raising CO₂ from 280 to 420 ppm gives a forcing of about", ["2.2 W/m²", "3.7 W/m²", "1.5 W/m²", "0.8 W/m²"], "A", "5.35 ln 1.5.", "Radiative forcing"],
        ["HARD", "With λ = 0.8 K per W/m², a CO₂ doubling warms the Earth by about", ["3.0 K", "0.8 K", "4.6 K", "1.5 K"], "A", "0.8 × 3.71.", "Climate sensitivity"],
      ],
    },
    "Climate change and urban heat islands": {
      lesson: [
        { id: "bal", type: "formula", label: "Planetary energy balance", expression: "T_e = [S(1 − α)/(4σ)]^(1/4);  S = 1361 W/m², α ≈ 0.3 → T_e ≈ 255 K (surface ≈ 288 K with greenhouse effect)" },
        { id: "imp", type: "text", heading: "Impacts", body: "Rising sea level (thermal expansion and ice melt), heat waves, changed monsoon patterns, glacier retreat, ocean acidification and shifting species ranges. Mitigation cuts emissions; adaptation reduces vulnerability." },
        { id: "uhi", type: "text", heading: "Urban heat islands", body: "Cities are warmer than surrounding countryside, especially at night, because dark surfaces absorb more sunlight, less vegetation means less evaporative cooling, buildings trap long-wave radiation in street canyons and vehicles and air-conditioners release heat. Cool and green roofs, trees, water bodies and reflective pavements reduce the effect." },
      ],
      mcqs: [
        ["EASY", "Urban heat islands are usually strongest", ["at night", "at noon in winter", "during rain", "at sunrise in rural areas"], "A", "Stored heat released.", "UHI"],
        ["EASY", "A major cause of sea-level rise is", ["thermal expansion of sea water", "evaporation from oceans", "ozone depletion", "acid rain"], "A", "Plus ice melt.", "Impacts"],
        ["MEDIUM", "A key measure to reduce an urban heat island is", ["cool or green roofs", "more asphalt", "removing trees", "darker pavements"], "A", "Raise albedo and evaporation.", "Mitigation"],
        ["MEDIUM", "Without the greenhouse effect, the Earth's mean temperature would be about", ["255 K", "288 K", "273 K", "300 K"], "A", "Effective temperature.", "Energy balance"],
        ["HARD", "With S = 1361 W/m² and albedo 0.3, the effective temperature is about", ["255 K", "278 K", "233 K", "288 K"], "A", "(1361 × 0.7/(4 × 5.67 × 10⁻⁸))^0.25.", "Energy balance"],
        ["HARD", "Raising a roof's albedo from 0.1 to 0.6 under 800 W/m² sunlight cuts absorbed solar flux by", ["400 W/m²", "480 W/m²", "80 W/m²", "720 W/m²"], "A", "720 − 320.", "Albedo"],
      ],
    },
    "Acid rain and ozone depletion": {
      lesson: [
        { id: "acid", type: "text", heading: "Acid rain", body: "Unpolluted rain is about pH 5.6 because of dissolved CO₂. SO₂ and NOx from combustion form H₂SO₄ and HNO₃, giving rain below pH 5.6. Effects include acidified lakes, leached soil nutrients, forest damage and corrosion of buildings such as marble monuments." },
        { id: "oz", type: "formula", label: "Catalytic ozone destruction", expression: "Cl + O₃ → ClO + O₂;  ClO + O → Cl + O₂;  net O₃ + O → 2O₂  (one Cl atom destroys ~10⁵ O₃)" },
        { id: "du", type: "text", heading: "Ozone hole", body: "Column ozone is measured in Dobson units (1 DU = 0.01 mm of pure ozone at STP; typical 300 DU). Polar stratospheric clouds activate chlorine in the Antarctic spring; values below 220 DU mark the ozone hole. The Montreal Protocol (1987) phased out CFCs; the Kigali Amendment (2016) phases down HFCs." },
      ],
      mcqs: [
        ["EASY", "Rain is called acid rain when its pH is below about", ["5.6", "7.0", "4.0", "6.5"], "A", "CO₂-equilibrium value.", "Acid rain"],
        ["EASY", "The Montreal Protocol controls", ["ozone-depleting substances", "greenhouse gases only", "noise", "plastic waste"], "A", "1987.", "Ozone"],
        ["MEDIUM", "The Kigali Amendment phases down", ["HFCs", "CFCs", "CO₂", "SO₂"], "A", "High-GWP substitutes.", "Ozone"],
        ["MEDIUM", "A column ozone of 300 DU corresponds to a pure-ozone layer at STP of", ["3 mm", "30 mm", "0.3 mm", "3 cm"], "A", "300 × 0.01 mm.", "Dobson units"],
        ["HARD", "Rain at pH 4.3 has a hydrogen-ion concentration higher than pH 5.6 rain by about", ["20 times", "1.3 times", "13 times", "200 times"], "A", "10^1.3.", "Acid rain"],
        ["HARD", "Chlorine destroys ozone efficiently because it", ["acts as a catalyst and is regenerated", "is consumed in one reaction", "absorbs UV-B itself", "forms ozone at night"], "A", "Catalytic cycle.", "Ozone"],
      ],
    },
    "Ecology, ecosystems and biodiversity": {
      lesson: [
        { id: "eco", type: "text", heading: "Ecosystems", body: "Producers fix energy by photosynthesis; consumers (herbivores, carnivores) and decomposers pass it on. Energy flows one way while nutrients cycle. By Lindeman's ten-per-cent rule, only about 10% of energy passes to the next trophic level, so the pyramid of energy is always upright." },
        { id: "div", type: "formula", label: "Diversity indices", expression: "Shannon H = −Σpᵢ ln pᵢ;  Simpson diversity 1 − Σpᵢ²  (pᵢ = share of species i)" },
        { id: "bio", type: "text", heading: "Biodiversity", body: "Biodiversity exists at genetic, species and ecosystem levels. India lies in four global hotspots: the Himalaya, the Western Ghats and Sri Lanka, Indo-Burma and Sundaland (Nicobar Islands). Threats are habitat loss, invasive species, pollution, over-exploitation and climate change." },
      ],
      mcqs: [
        ["EASY", "The pyramid that is always upright is the pyramid of", ["energy", "numbers", "biomass", "species"], "A", "Energy is lost at each level.", "Ecology"],
        ["EASY", "Organisms that break down dead matter are", ["decomposers", "producers", "herbivores", "carnivores"], "A", "Recycle nutrients.", "Ecology"],
        ["MEDIUM", "Three species in equal numbers have a Shannon index of about", ["1.10", "0.33", "3.0", "0.69"], "A", "ln 3.", "Shannon"],
        ["MEDIUM", "The Western Ghats are recognised as a", ["biodiversity hotspot", "desert ecosystem", "Ramsar-only wetland", "tundra"], "A", "With Sri Lanka.", "Biodiversity"],
        ["HARD", "Species shares of 0.5, 0.3 and 0.2 give a Shannon index of about", ["1.03", "1.10", "0.62", "0.38"], "A", "−Σp ln p.", "Shannon"],
        ["HARD", "If producers fix 10 000 kJ, a tertiary consumer receives about", ["10 kJ", "100 kJ", "1000 kJ", "1 kJ"], "A", "10% at each of three transfers.", "Ten-per-cent rule"],
      ],
    },
    "Population, energy and environmental degradation": {
      lesson: [
        { id: "ipat", type: "formula", label: "IPAT and Kaya", expression: "I = P × A × T;  CO₂ = P × (GDP/P) × (E/GDP) × (CO₂/E)" },
        { id: "growth", type: "formula", label: "Population growth", expression: "P = P₀e^(rt);  doubling time ≈ 70/(r in %)" },
        { id: "txt", type: "text", heading: "Links", body: "Population and consumption drive demand for energy, land, water and materials. Fossil energy causes air pollution and climate change; land conversion causes deforestation, soil erosion and biodiversity loss. The demographic transition moves societies from high birth and death rates to low ones; the ecological footprint compares demand with biocapacity." },
      ],
      mcqs: [
        ["EASY", "In I = PAT, A stands for", ["affluence", "area", "acidity", "agriculture"], "A", "Consumption per person.", "IPAT"],
        ["EASY", "In the Kaya identity, E/GDP is the", ["energy intensity of the economy", "carbon intensity of energy", "population", "GDP per capita"], "A", "Energy per unit output.", "Kaya"],
        ["MEDIUM", "A population growing at 1.4% per year doubles in about", ["50 years", "14 years", "70 years", "100 years"], "A", "70/1.4.", "Growth"],
        ["MEDIUM", "Comparing human demand on nature with biocapacity is the", ["ecological footprint", "Shannon index", "GWP", "Falkenmark index"], "A", "Global hectares.", "Footprint"],
        ["HARD", "If population rises 20%, affluence 50% and impact per unit consumption falls 30%, total impact changes by a factor of", ["1.26", "1.40", "0.84", "1.80"], "A", "1.2 × 1.5 × 0.7.", "IPAT"],
        ["HARD", "1.4 × 10⁹ people, $2500 per person, 5 MJ/$ and 0.07 kg CO₂/MJ give emissions of about", ["1.2 Gt CO₂/yr", "12 Gt CO₂/yr", "0.12 Gt CO₂/yr", "2.5 Gt CO₂/yr"], "A", "Kaya product = 1.225 × 10¹² kg.", "Kaya"],
      ],
    },
  },
};
