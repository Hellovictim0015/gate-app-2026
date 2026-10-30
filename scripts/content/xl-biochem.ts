// XL · Biochemistry, Plant Systematics and Plant Anatomy topics: lessons and practice MCQs (original content). Keyed by
// subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XL_BIOCHEM: Record<string, Record<string, TopicContent>> = {
  "Structure and Function of Biomolecules": {
    "Organisation of life and the importance of water": {
      lesson: [
        { id: "org", type: "text", heading: "Levels of organisation", body: "Life is organised hierarchically: atoms → small molecules (monomers: amino acids, nucleotides, sugars, fatty acids) → macromolecules → supramolecular complexes (ribosomes, membranes) → organelles → cells → tissues → organisms. Cells are the basic units (cell theory); prokaryotes lack membrane-bound nuclei, eukaryotes have them. Living systems are open, far from equilibrium, use energy to maintain order and self-replicate using genetic information." },
        { id: "wat", type: "text", heading: "Water", body: "Water is polar and forms up to four hydrogen bonds per molecule, giving high specific heat, heat of vaporisation and surface tension, and making it an excellent solvent for ions and polar molecules. The hydrophobic effect (ordering of water around non-polar groups; entropy gain on their association) drives protein folding, membrane formation and ligand binding. Water ionises (Kw = 10⁻¹⁴; pH), participates in hydrolysis and condensation reactions, and its density maximum at 4 °C and less-dense ice insulate aquatic life." },
      ],
      mcqs: [
        ["EASY", "The basic structural and functional unit of life is the", ["cell", "organ", "tissue", "molecule"], "A", "Cell theory.", "Organisation"],
        ["EASY", "Water is an excellent solvent for ions because it is", ["polar", "non-polar", "hydrophobic", "inert"], "A", "Dipole.", "Water"],
        ["MEDIUM", "The hydrophobic effect is driven mainly by", ["increased entropy of water", "covalent bonding", "ionic attraction", "decreased entropy of water"], "A", "Release of ordered water.", "Water"],
        ["MEDIUM", "Each water molecule can form up to how many hydrogen bonds?", ["4", "2", "1", "6"], "A", "Two donors, two acceptors.", "Water"],
        ["HARD", "The high specific heat of water results from", ["extensive hydrogen bonding", "its low molar mass alone", "ionic bonds", "van der Waals forces only"], "A", "Energy absorbed breaking H-bonds.", "Water"],
        ["HARD", "Living systems maintain order by", ["continuous energy input as open systems", "reaching thermodynamic equilibrium", "avoiding all reactions", "decreasing universal entropy"], "A", "Far from equilibrium.", "Organisation"],
      ],
    },
    "Protein structure, folding and misfolding": {
      lesson: [
        { id: "lev", type: "table", caption: "Levels of structure", headers: ["Level", "Features"], rows: [["Primary", "Amino acid sequence linked by peptide bonds (planar, trans)"], ["Secondary", "α-helix (3.6 residues/turn, i→i+4 H-bonds), β-sheets (parallel, antiparallel), turns; Ramachandran plot of φ, ψ angles"], ["Tertiary", "3D fold stabilised by hydrophobic effect, H-bonds, ionic bonds, disulphides; domains and motifs"], ["Quaternary", "Assembly of subunits (haemoglobin α₂β₂)"]] },
        { id: "fold", type: "text", heading: "Folding and misfolding", body: "Anfinsen's ribonuclease experiment showed that sequence determines structure (thermodynamic hypothesis). Levinthal's paradox: folding cannot be a random search; proteins fold via energy landscapes (funnel) and intermediates (molten globule). Chaperones (Hsp70, GroEL/GroES chaperonin) and protein disulphide isomerase assist folding. Misfolding and aggregation into amyloid underlie Alzheimer's (Aβ), Parkinson's (α-synuclein), prion diseases (PrP^Sc) and cystic fibrosis (ΔF508 CFTR degraded); unfolded protein response and proteasomal degradation handle misfolded proteins." },
      ],
      mcqs: [
        ["EASY", "The sequence of amino acids is the", ["primary structure", "secondary structure", "tertiary structure", "quaternary structure"], "A", "Levels.", "Levels"],
        ["EASY", "An α-helix has how many residues per turn?", ["3.6", "2", "5", "10"], "A", "Pauling.", "Secondary"],
        ["MEDIUM", "Anfinsen's experiment on ribonuclease showed that", ["the amino acid sequence determines the 3D structure", "chaperones are essential", "disulphides form randomly", "proteins cannot refold"], "A", "Thermodynamic hypothesis.", "Folding"],
        ["MEDIUM", "GroEL/GroES is a", ["chaperonin", "protease", "kinase", "ribosome"], "A", "Folding chamber.", "Folding"],
        ["HARD", "Levinthal's paradox shows that folding", ["cannot occur by random search of all conformations", "is always slow", "requires ATP", "is irreversible"], "A", "Funnel.", "Folding"],
        ["HARD", "Prion diseases are caused by", ["misfolded proteins that template misfolding of normal proteins", "bacterial toxins", "viral RNA", "point mutations in DNA only"], "A", "PrP^Sc.", "Misfolding"],
      ],
    },
    "Model proteins: myoglobin, haemoglobin, lysozyme, ribonuclease A, carboxypeptidase and chymotrypsin": {
      lesson: [
        { id: "tab", type: "table", caption: "Structure–function examples", headers: ["Protein", "Key features"], rows: [["Myoglobin", "Single chain, haem; hyperbolic O₂ binding (P₅₀ ≈ 2.8 torr); O₂ storage in muscle"], ["Haemoglobin", "α₂β₂ tetramer; cooperative sigmoidal binding (Hill coefficient ≈ 2.8; T↔R states); Bohr effect (H⁺, CO₂), 2,3-BPG lowers affinity; sickle-cell HbS (Glu6Val in β)"], ["Lysozyme", "Hydrolyses β(1→4) bonds in bacterial peptidoglycan; Glu35 (acid) and Asp52; substrate distortion"], ["Ribonuclease A", "Cleaves RNA via 2′,3′-cyclic phosphate; His12 and His119 acid–base catalysis; Anfinsen refolding"], ["Carboxypeptidase A", "Zn²⁺ metalloexopeptidase removing C-terminal hydrophobic residues; induced fit (Tyr248)"], ["Chymotrypsin", "Serine protease; catalytic triad Ser195–His57–Asp102; oxyanion hole; cleaves after aromatic residues; zymogen activation"]] },
      ],
      mcqs: [
        ["EASY", "Haemoglobin shows O₂ binding that is", ["cooperative (sigmoidal)", "hyperbolic", "linear", "irreversible"], "A", "Allostery.", "Haemoglobin"],
        ["EASY", "Chymotrypsin is a", ["serine protease", "metalloprotease", "nuclease", "lipase"], "A", "Ser195.", "Chymotrypsin"],
        ["MEDIUM", "2,3-BPG binding to haemoglobin", ["lowers its oxygen affinity", "raises its oxygen affinity", "has no effect", "converts it to myoglobin"], "A", "Stabilises T state.", "Haemoglobin"],
        ["MEDIUM", "Lysozyme hydrolyses", ["bacterial cell wall peptidoglycan", "RNA", "proteins", "triglycerides"], "A", "β(1→4).", "Lysozyme"],
        ["HARD", "The catalytic triad of chymotrypsin is", ["Ser195, His57, Asp102", "Cys25, His159, Asn175", "Glu35, Asp52, Trp62", "His12, His119, Lys41"], "A", "Triad.", "Chymotrypsin"],
        ["HARD", "Sickle-cell haemoglobin results from replacement of", ["glutamate by valine at β6", "valine by glutamate at α6", "histidine by tyrosine", "a deletion of the β chain"], "A", "HbS.", "Haemoglobin"],
      ],
    },
  },

  "Enzymes and General Principles of Metabolism": {
    "Regulatory enzymes and allostery": {
      lesson: [
        { id: "txt", type: "text", heading: "Control of enzyme activity", body: "Regulatory enzymes, usually catalysing committed or rate-limiting steps, are controlled by: allosteric effectors (binding at sites other than the active site; sigmoidal kinetics; positive and negative modulators; feedback inhibition, e.g. CTP inhibits aspartate transcarbamoylase, ATP and citrate inhibit phosphofructokinase-1 while AMP and fructose-2,6-bisphosphate activate it); covalent modification (phosphorylation by kinases/phosphatases: glycogen phosphorylase and glycogen synthase); proteolytic activation of zymogens (trypsinogen, blood clotting cascade); regulatory proteins (calmodulin); and changes in enzyme amount (induction, degradation). Models of cooperativity: concerted (MWC: T and R states) and sequential (KNF)." },
      ],
      mcqs: [
        ["EASY", "Allosteric effectors bind", ["at sites other than the active site", "only at the active site", "to the substrate", "to DNA"], "A", "Definition.", "Allostery"],
        ["EASY", "Allosteric enzymes typically show", ["sigmoidal kinetics", "hyperbolic kinetics", "linear kinetics", "no saturation"], "A", "Cooperativity.", "Allostery"],
        ["MEDIUM", "CTP inhibition of aspartate transcarbamoylase is an example of", ["feedback inhibition", "zymogen activation", "covalent modification", "induction"], "A", "End product.", "Feedback"],
        ["MEDIUM", "Glycogen phosphorylase is regulated by", ["phosphorylation", "proteolysis only", "glycosylation", "methylation"], "A", "Covalent modification.", "Covalent"],
        ["HARD", "The MWC model of cooperativity assumes", ["concerted transitions between T and R states", "sequential changes in each subunit", "no conformational change", "independent sites"], "A", "Monod–Wyman–Changeux.", "Models"],
        ["HARD", "Fructose-2,6-bisphosphate", ["activates phosphofructokinase-1", "inhibits phosphofructokinase-1", "inhibits hexokinase", "activates fructose-1,6-bisphosphatase"], "A", "Glycolysis on.", "Allostery"],
      ],
    },
    "Vitamins and coenzymes": {
      lesson: [
        { id: "tab", type: "table", caption: "Vitamins and their coenzyme forms", headers: ["Vitamin", "Coenzyme / role", "Deficiency"], rows: [["B₁ thiamine", "TPP: oxidative decarboxylation (pyruvate DH), transketolase", "Beriberi"], ["B₂ riboflavin", "FAD, FMN: redox", "Ariboflavinosis"], ["B₃ niacin", "NAD⁺, NADP⁺: redox", "Pellagra"], ["B₅ pantothenate", "Coenzyme A: acyl transfer", "Rare"], ["B₆ pyridoxine", "PLP: transamination, decarboxylation", "Anaemia, neuropathy"], ["B₇ biotin", "Carboxylation (pyruvate carboxylase)", "Dermatitis (avidin)"], ["B₉ folate", "THF: one-carbon transfer", "Megaloblastic anaemia, neural tube defects"], ["B₁₂ cobalamin", "Methylmalonyl-CoA mutase, methionine synthase", "Pernicious anaemia"], ["C", "Hydroxylation of proline (collagen)", "Scurvy"], ["A, D, E, K", "Vision/gene regulation, Ca²⁺ absorption, antioxidant, γ-carboxylation of clotting factors", "Night blindness, rickets, haemolysis, bleeding"]] },
      ],
      mcqs: [
        ["EASY", "Deficiency of vitamin C causes", ["scurvy", "rickets", "beriberi", "pellagra"], "A", "Collagen.", "Deficiency"],
        ["EASY", "NAD⁺ is derived from", ["niacin", "riboflavin", "thiamine", "biotin"], "A", "B₃.", "Coenzymes"],
        ["MEDIUM", "Pyridoxal phosphate is the coenzyme for", ["transamination", "carboxylation", "acyl transfer", "one-carbon transfer"], "A", "PLP.", "Coenzymes"],
        ["MEDIUM", "Biotin acts as a coenzyme in", ["carboxylation reactions", "decarboxylation by TPP", "redox by FAD", "methyl transfer only"], "A", "Pyruvate carboxylase.", "Coenzymes"],
        ["HARD", "Vitamin K is required for", ["γ-carboxylation of glutamate in clotting factors", "proline hydroxylation", "calcium absorption", "rhodopsin formation"], "A", "Coagulation.", "Fat-soluble"],
        ["HARD", "Thiamine pyrophosphate is required by", ["pyruvate dehydrogenase", "lactate dehydrogenase", "hexokinase", "citrate synthase"], "A", "Decarboxylation.", "Coenzymes"],
      ],
    },
    "Bioenergetics: generation and utilisation of ATP": {
      lesson: [
        { id: "txt", type: "text", heading: "Energy currency", body: "ATP hydrolysis to ADP + Pi releases ΔG°′ ≈ −30.5 kJ mol⁻¹ (more under cellular conditions, ~−50 kJ mol⁻¹), due to relief of charge repulsion, resonance stabilisation of Pi and solvation. Unfavourable reactions are driven by coupling to ATP hydrolysis (ΔG values add). High-energy compounds: phosphoenolpyruvate (−61.9), 1,3-bisphosphoglycerate (−49.4), phosphocreatine (−43.0) can phosphorylate ADP. ATP is made by substrate-level phosphorylation (glycolysis, TCA succinyl-CoA synthetase), oxidative phosphorylation (chemiosmosis: proton motive force drives ATP synthase; P/O ratios ~2.5 for NADH and ~1.5 for FADH₂) and photophosphorylation. Complete oxidation of glucose yields ~30–32 ATP. ΔG = ΔG°′ + RT ln Q; ΔG°′ = −nFΔE°′ for redox reactions." },
      ],
      mcqs: [
        ["EASY", "The standard free energy of ATP hydrolysis is about", ["−30.5 kJ mol⁻¹", "−3 kJ mol⁻¹", "−300 kJ mol⁻¹", "+30.5 kJ mol⁻¹"], "A", "ΔG°′.", "ATP"],
        ["EASY", "ATP synthase is driven by", ["the proton motive force", "direct electron transfer", "GTP", "light directly"], "A", "Chemiosmosis.", "Oxidative phosphorylation"],
        ["MEDIUM", "Formation of ATP from phosphoenolpyruvate in glycolysis is", ["substrate-level phosphorylation", "oxidative phosphorylation", "photophosphorylation", "chemiosmosis"], "A", "Pyruvate kinase.", "Generation"],
        ["MEDIUM", "Complete aerobic oxidation of one glucose yields about", ["30–32 ATP", "2 ATP", "8 ATP", "100 ATP"], "A", "Modern estimate.", "Generation"],
        ["HARD", "The P/O ratio for electrons from NADH is about", ["2.5", "1.5", "4", "1"], "A", "Proton stoichiometry.", "Oxidative phosphorylation"],
        ["HARD", "For a redox reaction, ΔG°′ is related to ΔE°′ by", ["ΔG°′ = −nFΔE°′", "ΔG°′ = nFΔE°′", "ΔG°′ = RT ln ΔE°′", "ΔG°′ = −ΔE°′/nF"], "A", "Faraday.", "Thermodynamics"],
      ],
    },
  },

  "Metabolic Pathways and Associated Disorders": {
    "Pentose phosphate pathway and gluconeogenesis": {
      lesson: [
        { id: "ppp", type: "text", heading: "Pentose phosphate pathway", body: "In the cytosol, the oxidative phase converts glucose-6-phosphate to ribulose-5-phosphate, producing 2 NADPH and CO₂ (glucose-6-phosphate dehydrogenase is rate-limiting). The non-oxidative phase (transketolase with TPP, transaldolase) interconverts sugars to make ribose-5-phosphate for nucleotides or recycle to glycolytic intermediates. NADPH supports fatty acid and steroid synthesis and glutathione reduction (protecting RBCs; G6PD deficiency causes haemolysis with oxidant drugs, favism)." },
        { id: "gng", type: "text", heading: "Gluconeogenesis", body: "Synthesis of glucose from lactate, glycerol, glucogenic amino acids (alanine) and propionate, mainly in liver and kidney. It reverses glycolysis except at three irreversible steps, bypassed by pyruvate carboxylase (mitochondrial, biotin) and PEP carboxykinase, fructose-1,6-bisphosphatase, and glucose-6-phosphatase. Cost: 4 ATP + 2 GTP + 2 NADH per glucose. Cori cycle (muscle lactate → liver glucose) and glucose–alanine cycle. Reciprocal regulation with glycolysis via fructose-2,6-bisphosphate, acetyl-CoA activation of pyruvate carboxylase, glucagon and insulin. Animals cannot make net glucose from even-chain fatty acids." },
      ],
      mcqs: [
        ["EASY", "The oxidative pentose phosphate pathway produces", ["NADPH", "ATP mainly", "NADH", "FADH₂"], "A", "Reducing power.", "PPP"],
        ["EASY", "Gluconeogenesis occurs mainly in the", ["liver", "brain", "muscle", "adipose tissue"], "A", "Site.", "Gluconeogenesis"],
        ["MEDIUM", "The rate-limiting enzyme of the pentose phosphate pathway is", ["glucose-6-phosphate dehydrogenase", "transketolase", "hexokinase", "transaldolase"], "A", "G6PD.", "PPP"],
        ["MEDIUM", "Pyruvate is converted to oxaloacetate in gluconeogenesis by", ["pyruvate carboxylase", "pyruvate kinase", "PEP carboxykinase", "malate dehydrogenase"], "A", "Bypass 1.", "Gluconeogenesis"],
        ["HARD", "G6PD deficiency causes haemolysis because red cells lack", ["NADPH to keep glutathione reduced", "ATP", "oxygen", "haemoglobin"], "A", "Oxidative stress.", "PPP"],
        ["HARD", "The energy cost of synthesising one glucose from two pyruvates is", ["4 ATP, 2 GTP and 2 NADH", "2 ATP", "6 NADPH", "10 ATP and 4 NADH"], "A", "Stoichiometry.", "Gluconeogenesis"],
      ],
    },
    "Inborn errors and metabolic disorders": {
      lesson: [
        { id: "tab", type: "table", caption: "Disorders", headers: ["Disorder", "Defect and features"], rows: [["Phenylketonuria", "Phenylalanine hydroxylase deficiency; intellectual disability; low-Phe diet; Guthrie test"], ["Alkaptonuria", "Homogentisate oxidase; dark urine, ochronosis (Garrod's 'inborn errors')"], ["Maple syrup urine disease", "Branched-chain α-keto acid dehydrogenase"], ["Albinism", "Tyrosinase deficiency"], ["Galactosaemia", "Galactose-1-phosphate uridyltransferase; cataracts, liver damage"], ["Glycogen storage diseases", "von Gierke (glucose-6-phosphatase), McArdle (muscle phosphorylase), Pompe (lysosomal α-glucosidase)"], ["Lactose intolerance", "Lactase deficiency"], ["Diabetes mellitus", "Insulin deficiency/resistance; hyperglycaemia, ketoacidosis"], ["Lipid disorders", "Familial hypercholesterolaemia (LDL receptor), Tay–Sachs (hexosaminidase A), Gaucher (glucocerebrosidase)"]] },
      ],
      mcqs: [
        ["EASY", "Phenylketonuria results from deficiency of", ["phenylalanine hydroxylase", "tyrosinase", "lactase", "hexokinase"], "A", "PKU.", "Amino acids"],
        ["EASY", "Albinism is caused by a defect in", ["tyrosinase", "phenylalanine hydroxylase", "homogentisate oxidase", "glucokinase"], "A", "Melanin.", "Amino acids"],
        ["MEDIUM", "Von Gierke disease is a deficiency of", ["glucose-6-phosphatase", "muscle phosphorylase", "lysosomal α-glucosidase", "branching enzyme"], "A", "GSD I.", "Sugars"],
        ["MEDIUM", "Familial hypercholesterolaemia is caused by defects in the", ["LDL receptor", "insulin receptor", "lactase", "HMG-CoA reductase overexpression only"], "A", "Brown and Goldstein.", "Lipids"],
        ["HARD", "Garrod's concept of 'inborn errors of metabolism' arose from the study of", ["alkaptonuria", "phenylketonuria", "diabetes", "scurvy"], "A", "1902.", "History"],
        ["HARD", "Tay–Sachs disease involves accumulation of GM2 ganglioside due to lack of", ["hexosaminidase A", "glucocerebrosidase", "sphingomyelinase", "lipoprotein lipase"], "A", "Lysosomal.", "Lipids"],
      ],
    },
  },

  "Analytical Techniques": {
    "Henderson–Hasselbalch equation and biological buffers": {
      lesson: [
        { id: "f", type: "formula", label: "Henderson–Hasselbalch", expression: "pH = pKa + log([A⁻]/[HA]);  at pH = pKa, [A⁻] = [HA]" },
        { id: "txt", type: "text", heading: "Buffers in biology", body: "Biological pH is tightly controlled because protein charge, structure and enzyme activity depend on it. Blood (pH 7.35–7.45) is buffered mainly by bicarbonate (pKa 6.1; CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻, an open system regulated by lungs and kidneys), phosphate (pKa₂ 6.86, intracellular) and proteins (histidine imidazole, pKa ~6). Amino acid titration curves show pKa values and the isoelectric point pI (average of the pKa values flanking the zwitterion). Laboratory buffers (Good's buffers: HEPES, MES, MOPS; Tris pKa 8.1) chosen with pKa within ±1 of the desired pH." },
        { id: "ex", type: "example", title: "Blood pH", question: "[HCO₃⁻] = 24 mM, dissolved CO₂ = 1.2 mM, pKa = 6.1.", steps: ["Ratio = 20", "pH = 6.1 + log 20 = 6.1 + 1.3"], answer: "pH ≈ 7.4" },
      ],
      mcqs: [
        ["EASY", "When [A⁻] = [HA], pH equals", ["pKa", "7", "0", "14"], "A", "log 1 = 0.", "HH"],
        ["EASY", "The principal buffer of blood plasma is", ["bicarbonate", "Tris", "HEPES", "acetate"], "A", "Physiology.", "Biological buffers"],
        ["MEDIUM", "With [HCO₃⁻]/[CO₂] = 20 and pKa 6.1, blood pH is about", ["7.4", "6.1", "8.1", "7.0"], "A", "HH.", "HH"],
        ["MEDIUM", "The pI of glycine (pKa 2.34 and 9.60) is about", ["5.97", "7.00", "2.34", "9.60"], "A", "Average.", "Amino acids"],
        ["HARD", "Histidine residues buffer near physiological pH because the imidazole pKa is about", ["6", "2", "10", "13"], "A", "Side chain.", "Biological buffers"],
        ["HARD", "If pH is one unit above pKa, the ratio [A⁻]/[HA] is", ["10", "1", "0.1", "2"], "A", "log 10 = 1.", "HH"],
      ],
    },
    "Centrifugation techniques": {
      lesson: [
        { id: "txt", type: "text", heading: "Principles and methods", body: "Centrifugation separates particles by sedimentation in a centrifugal field. Relative centrifugal force RCF = 1.118 × 10⁻⁵ × r (cm) × (rpm)². Sedimentation coefficient s = v/(ω²r), in Svedberg units (1 S = 10⁻¹³ s), depends on mass, shape and density (ribosomes 70S = 50S + 30S; not additive). Differential centrifugation sequentially pellets nuclei, mitochondria, microsomes (cell fractionation). Density gradient methods: rate-zonal (sucrose gradient; separation by s) and isopycnic/equilibrium (CsCl; by buoyant density — Meselson–Stahl experiment). Analytical ultracentrifugation measures molecular mass and shape (Svedberg equation)." },
        { id: "ex", type: "example", title: "RCF", question: "r = 10 cm, 10,000 rpm.", steps: ["1.118 × 10⁻⁵ × 10 × 10⁸"], answer: "≈ 11,180 × g" },
      ],
      mcqs: [
        ["EASY", "Sedimentation coefficients are expressed in", ["Svedberg units", "daltons", "pascals", "joules"], "A", "10⁻¹³ s.", "Principles"],
        ["EASY", "Separating organelles by successive centrifugation at increasing speeds is", ["differential centrifugation", "isopycnic centrifugation", "rate-zonal centrifugation only", "dialysis"], "A", "Cell fractionation.", "Methods"],
        ["MEDIUM", "At 10,000 rpm and radius 10 cm, the RCF is about", ["11,180 × g", "1,118 × g", "111,800 × g", "10,000 × g"], "A", "Formula.", "Principles"],
        ["MEDIUM", "The Meselson–Stahl experiment used", ["CsCl density gradient (isopycnic) centrifugation", "sucrose rate-zonal centrifugation", "differential centrifugation", "gel filtration"], "A", "Semi-conservative.", "Methods"],
        ["HARD", "The 70S ribosome comprises 50S and 30S subunits because S values", ["are not additive", "are always additive", "measure mass only", "are arbitrary labels"], "A", "Shape-dependent.", "Principles"],
        ["HARD", "In isopycnic centrifugation, particles come to rest where", ["their buoyant density equals that of the medium", "the gradient is steepest", "they reach the pellet", "the rotor stops"], "A", "Equilibrium.", "Methods"],
      ],
    },
    "Antigen–antibody interactions, immunodiffusion and immunoelectrophoresis": {
      lesson: [
        { id: "txt", type: "text", heading: "Binding", body: "Antibodies bind epitopes through non-covalent forces (hydrogen bonds, electrostatic, van der Waals, hydrophobic) with high specificity. Affinity is the strength of a single paratope–epitope interaction (K_a); avidity is the overall strength of multivalent binding (IgM pentamer). Cross-reactivity arises from shared epitopes. Lattice formation at equivalence gives precipitation (soluble antigens) or agglutination (particulate antigens; blood typing, Widal test); excess antibody (prozone) or antigen reduces it." },
        { id: "tech", type: "table", caption: "Precipitation-based techniques", headers: ["Technique", "Principle"], rows: [["Single radial immunodiffusion (Mancini)", "Antigen diffuses into antibody-containing gel; ring diameter² ∝ antigen concentration"], ["Double immunodiffusion (Ouchterlony)", "Antigen and antibody diffuse towards each other; lines show identity, partial identity or non-identity"], ["Immunoelectrophoresis", "Electrophoresis followed by diffusion against antiserum (serum protein analysis)"], ["Rocket and counter-current immunoelectrophoresis", "Quantification and rapid detection"]] },
      ],
      mcqs: [
        ["EASY", "The part of an antigen recognised by an antibody is the", ["epitope", "paratope", "hapten carrier", "Fc region"], "A", "Definition.", "Binding"],
        ["EASY", "Agglutination involves", ["particulate antigens", "soluble antigens only", "no antibodies", "enzymes"], "A", "Clumping.", "Reactions"],
        ["MEDIUM", "The overall binding strength of multivalent antibodies is", ["avidity", "affinity", "specificity", "titre"], "A", "Multivalency.", "Binding"],
        ["MEDIUM", "Ouchterlony double diffusion determines", ["antigenic relationships (identity or non-identity)", "antibody isotype by mass", "DNA sequence", "enzyme activity"], "A", "Precipitin lines.", "Techniques"],
        ["HARD", "In single radial immunodiffusion, antigen concentration is proportional to", ["the square of the ring diameter", "the ring diameter", "time", "antibody concentration"], "A", "Mancini.", "Techniques"],
        ["HARD", "Reduced precipitation at very high antibody concentration is the", ["prozone effect", "postzone effect", "equivalence zone", "hook effect of antigen only"], "A", "Antibody excess.", "Reactions"],
      ],
    },
  },

  "Cell Structure and Function": {
    "Receptor–ligand interactions": {
      lesson: [
        { id: "f", type: "formula", label: "Binding equilibrium", expression: "R + L ⇌ RL;  K_d = [R][L]/[RL];  fractional occupancy θ = [L]/(K_d + [L]);  Scatchard plot: [RL]/[L] vs [RL], slope −1/K_d" },
        { id: "txt", type: "text", heading: "Receptors", body: "Receptors bind ligands with high specificity and affinity (K_d often nM), saturably and reversibly. Classes: ligand-gated ion channels, G protein-coupled receptors (seven transmembrane helices), receptor tyrosine kinases, enzyme-linked receptors and intracellular (nuclear) receptors for steroids. Agonists activate; antagonists block (competitive antagonists shift dose–response curves right); partial agonists give submaximal responses. Spare receptors, desensitisation (phosphorylation, β-arrestin) and downregulation (endocytosis) modulate signalling. Cooperative binding gives Hill coefficients > 1." },
        { id: "ex", type: "example", title: "Occupancy", question: "[L] = K_d.", steps: ["θ = K_d/(2K_d)"], answer: "50% of receptors occupied" },
      ],
      mcqs: [
        ["EASY", "A molecule that binds and activates a receptor is an", ["agonist", "antagonist", "inhibitor", "enzyme"], "A", "Definition.", "Pharmacology"],
        ["EASY", "When [L] equals K_d, receptor occupancy is", ["50%", "100%", "10%", "0%"], "A", "θ formula.", "Binding"],
        ["MEDIUM", "A lower K_d indicates", ["higher affinity", "lower affinity", "more receptors", "faster degradation"], "A", "Dissociation constant.", "Binding"],
        ["MEDIUM", "G protein-coupled receptors have", ["seven transmembrane helices", "a single helix and kinase domain", "four subunits forming a pore", "no membrane domain"], "A", "Structure.", "Receptors"],
        ["HARD", "The slope of a Scatchard plot equals", ["−1/K_d", "K_d", "B_max", "−K_d"], "A", "Linearisation.", "Binding"],
        ["HARD", "A competitive antagonist shifts the agonist dose–response curve", ["to the right without reducing maximal response", "down with reduced maximum", "to the left", "not at all"], "A", "Surmountable.", "Pharmacology"],
      ],
    },
    "Hormones and neurotransmitters": {
      lesson: [
        { id: "horm", type: "text", heading: "Hormones", body: "Hormones are chemical messengers classified as peptides/proteins (insulin, glucagon), amines (adrenaline, thyroxine) and steroids (cortisol, oestradiol). Water-soluble hormones act via cell-surface receptors and second messengers (cAMP, IP₃/DAG, Ca²⁺, cGMP); lipophilic hormones (steroids, thyroid hormone) bind intracellular receptors that act as transcription factors. Hierarchy: hypothalamus → pituitary → peripheral glands, with negative feedback. Insulin (anabolic: glucose uptake via GLUT4, glycogen and fat synthesis) and glucagon/adrenaline (catabolic) regulate fuel metabolism." },
        { id: "nt", type: "text", heading: "Neurotransmitters", body: "Released at synapses from vesicles upon Ca²⁺ entry: acetylcholine (nicotinic ionotropic and muscarinic metabotropic receptors; broken down by acetylcholinesterase), biogenic amines (dopamine, noradrenaline, serotonin), amino acids (glutamate excitatory via AMPA/NMDA; GABA and glycine inhibitory), neuropeptides (endorphins), gases (nitric oxide). Termination by reuptake or degradation (MAO, COMT)." },
      ],
      mcqs: [
        ["EASY", "Steroid hormones act mainly through", ["intracellular receptors acting as transcription factors", "cell-surface G protein receptors only", "ion channels only", "cAMP only"], "A", "Lipophilic.", "Hormones"],
        ["EASY", "The main excitatory neurotransmitter in the brain is", ["glutamate", "GABA", "glycine", "serotonin"], "A", "Excitatory.", "Neurotransmitters"],
        ["MEDIUM", "cAMP is produced by", ["adenylyl cyclase", "phospholipase C", "guanylyl cyclase", "protein kinase A"], "A", "Second messenger.", "Hormones"],
        ["MEDIUM", "Acetylcholine is degraded in the synaptic cleft by", ["acetylcholinesterase", "monoamine oxidase", "COMT", "reuptake into astrocytes"], "A", "Enzyme.", "Neurotransmitters"],
        ["HARD", "Insulin increases glucose uptake into muscle and fat by", ["translocating GLUT4 to the plasma membrane", "activating glucagon receptors", "inhibiting glycogen synthase", "increasing gluconeogenesis"], "A", "Mechanism.", "Hormones"],
        ["HARD", "IP₃ generated by phospholipase C causes", ["release of Ca²⁺ from the endoplasmic reticulum", "activation of adenylyl cyclase", "cGMP formation", "DNA binding"], "A", "Second messenger.", "Hormones"],
      ],
    },
    "Toxins and ion channels": {
      lesson: [
        { id: "ch", type: "text", heading: "Ion channels", body: "Ion channels are pore-forming membrane proteins allowing selective passive flux of ions; gated by voltage (Na_v, K_v, Ca_v), ligands (nicotinic acetylcholine receptor, GABA_A) or mechanical stimuli. The K⁺ channel selectivity filter (TVGYG) strips hydration to select K⁺ over Na⁺ (MacKinnon). Patch clamp measures single-channel currents. Channelopathies: cystic fibrosis (CFTR Cl⁻ channel), long QT syndrome." },
        { id: "tox", type: "table", caption: "Toxins targeting channels and signalling", headers: ["Toxin", "Target / effect"], rows: [["Tetrodotoxin, saxitoxin", "Block voltage-gated Na⁺ channels (paralysis)"], ["α-Bungarotoxin, curare", "Block nicotinic acetylcholine receptors"], ["Botulinum and tetanus toxins", "Proteases cleaving SNARE proteins (block neurotransmitter release)"], ["Cholera toxin", "ADP-ribosylates Gsα (constitutive cAMP; diarrhoea)"], ["Pertussis toxin", "ADP-ribosylates Giα (blocks inhibition)"], ["Ouabain", "Inhibits Na⁺/K⁺-ATPase"], ["Valinomycin", "K⁺ ionophore"]] },
      ],
      mcqs: [
        ["EASY", "Tetrodotoxin blocks", ["voltage-gated sodium channels", "potassium channels", "acetylcholine receptors", "calcium pumps"], "A", "Puffer fish.", "Toxins"],
        ["EASY", "Cystic fibrosis results from a defective", ["chloride channel", "sodium pump", "glucose transporter", "potassium channel"], "A", "CFTR.", "Channels"],
        ["MEDIUM", "Cholera toxin causes persistent activation of", ["Gsα and cAMP production", "Giα", "phospholipase C", "tyrosine kinases"], "A", "ADP-ribosylation.", "Toxins"],
        ["MEDIUM", "Botulinum toxin acts by", ["cleaving SNARE proteins and blocking acetylcholine release", "blocking sodium channels", "activating Gs", "inhibiting acetylcholinesterase"], "A", "Protease.", "Toxins"],
        ["HARD", "The potassium channel selects K⁺ over Na⁺ through", ["a selectivity filter of carbonyl oxygens mimicking hydration", "pore size alone excluding larger ions", "charge repulsion of Na⁺", "ATP binding"], "A", "MacKinnon.", "Channels"],
        ["HARD", "Ouabain inhibits the", ["Na⁺/K⁺-ATPase", "Ca²⁺-ATPase", "H⁺/K⁺-ATPase", "ATP synthase"], "A", "Cardiac glycoside.", "Toxins"],
      ],
    },
  },

  "Gene Expression and Its Regulation, and DNA Repair": {
    "Nuclease accessibility methods": {
      lesson: [
        { id: "txt", type: "text", heading: "Probing chromatin and protein–DNA binding", body: "Nucleases cut accessible DNA preferentially, so protected regions reveal bound proteins or nucleosomes. DNase I footprinting: end-labelled DNA with and without a binding protein is partially digested; the protected region appears as a gap ('footprint') on a sequencing gel. DNase I hypersensitive sites mark open chromatin at active promoters and enhancers (DNase-seq). Micrococcal nuclease (MNase) digests linker DNA, releasing ~147 bp nucleosome core particles and ~200 bp ladders (MNase-seq maps nucleosome positions). ATAC-seq uses a hyperactive Tn5 transposase to insert sequencing adapters into open chromatin. Restriction enzyme accessibility assays and chemical footprinting (hydroxyl radical, DMS) complement these." },
      ],
      mcqs: [
        ["EASY", "DNase I footprinting identifies", ["DNA regions protected by bound proteins", "RNA sequences", "protein mass", "methylated cytosines only"], "A", "Gap in ladder.", "Footprinting"],
        ["EASY", "Micrococcal nuclease digestion of chromatin reveals", ["nucleosome positions", "promoter strength", "gene copy number", "RNA splicing"], "A", "Linker cutting.", "MNase"],
        ["MEDIUM", "DNase I hypersensitive sites usually mark", ["open chromatin at regulatory elements", "heterochromatin", "centromeres only", "mitochondrial DNA"], "A", "Accessibility.", "Hypersensitivity"],
        ["MEDIUM", "ATAC-seq uses", ["Tn5 transposase", "DNase I", "MNase", "reverse transcriptase only"], "A", "Tagmentation.", "ATAC"],
        ["HARD", "MNase digestion produces DNA fragments of about", ["147 bp core and ~200 bp multiples", "10 bp", "1000 bp only", "random sizes without pattern"], "A", "Nucleosome ladder.", "MNase"],
        ["HARD", "In a footprinting gel, the bound protein appears as", ["a gap in the cleavage ladder", "an extra band", "a smear", "a shifted band only"], "A", "Protection.", "Footprinting"],
      ],
    },
  },

  "Plant Systematics": {
    "Botanical nomenclature": {
      lesson: [
        { id: "txt", type: "text", heading: "ICN rules", body: "Plant names follow the International Code of Nomenclature for algae, fungi and plants (ICN; formerly ICBN), revised at International Botanical Congresses (Shenzhen Code 2018; Madrid Code 2025). Principles: names are Latin; binomial nomenclature (Linnaeus, Species Plantarum 1753 is the starting point for vascular plants); priority of publication; each taxon has one correct name; names are tied to nomenclatural types (holotype, isotype, lectotype, neotype, epitype). Valid publication requires a description/diagnosis and designation of type. Rank endings: family -aceae, order -ales, subfamily -oideae; author citation (e.g. L. for Linnaeus); conserved names (Poaceae/Gramineae are both permitted alternatives); tautonyms are not allowed in botany." },
      ],
      mcqs: [
        ["EASY", "Binomial nomenclature was established by", ["Carl Linnaeus", "Bentham and Hooker", "Engler", "Darwin"], "A", "Species Plantarum.", "History"],
        ["EASY", "Plant family names end in", ["-aceae", "-ales", "-idae", "-ini"], "A", "Rule.", "Rules"],
        ["MEDIUM", "The starting point for vascular plant nomenclature is", ["Species Plantarum (1753)", "Genera Plantarum (1789)", "Origin of Species (1859)", "Systema Naturae (1735)"], "A", "Priority.", "Rules"],
        ["MEDIUM", "The single specimen designated by the author as the name-bearing type is the", ["holotype", "isotype", "lectotype", "neotype"], "A", "Types.", "Types"],
        ["HARD", "A type chosen later when no holotype was designated is a", ["lectotype", "isotype", "paratype", "epitype"], "A", "From original material.", "Types"],
        ["HARD", "Tautonyms (e.g. Malus malus) are", ["not permitted in botanical nomenclature", "required", "permitted for families", "standard for cultivated plants"], "A", "Zoology allows.", "Rules"],
      ],
    },
    "History and systems of plant classification": {
      lesson: [
        { id: "tab", type: "table", caption: "Systems", headers: ["Type", "Examples"], rows: [["Artificial", "Theophrastus (habit), Linnaeus's sexual system (stamens and carpels; 24 classes)"], ["Natural", "de Jussieu, de Candolle, Bentham and Hooker's Genera Plantarum (1862–83; widely used in Indian herbaria; gymnosperms placed between dicots and monocots)"], ["Phylogenetic", "Engler and Prantl, Hutchinson, Takhtajan, Cronquist (1981), Dahlgren, Thorne"], ["Molecular phylogenetic", "Angiosperm Phylogeny Group (APG I 1998 to APG IV 2016)"]] },
        { id: "nt", type: "callout", variant: "note", body: "Theophrastus is the 'father of botany'; Cronquist's system divides Magnoliophyta into Magnoliopsida and Liliopsida based on many characters; Bentham and Hooker's system is natural but pre-Darwinian." },
      ],
      mcqs: [
        ["EASY", "The 'father of botany' is", ["Theophrastus", "Linnaeus", "Aristotle", "Hooker"], "A", "Historia Plantarum.", "History"],
        ["EASY", "Linnaeus's sexual system was based on", ["stamens and carpels", "leaf shape", "DNA", "habit"], "A", "Artificial.", "Artificial"],
        ["MEDIUM", "Genera Plantarum, a natural system used in Indian herbaria, was written by", ["Bentham and Hooker", "Engler and Prantl", "Cronquist", "Takhtajan"], "A", "1862–83.", "Natural"],
        ["MEDIUM", "Cronquist's system is an example of a", ["phylogenetic system", "artificial system", "numerical system", "sexual system"], "A", "1981.", "Phylogenetic"],
        ["HARD", "In Bentham and Hooker's system, gymnosperms were placed", ["between dicotyledons and monocotyledons", "before dicots", "after monocots", "with pteridophytes"], "A", "Criticism.", "Natural"],
        ["HARD", "Engler and Prantl's Die Natürlichen Pflanzenfamilien treated as primitive", ["unisexual, apetalous (amentiferous) flowers", "large bisexual Magnolia-type flowers", "orchids", "grasses"], "A", "Contrast with Bessey.", "Phylogenetic"],
      ],
    },
    "APG system of classification": {
      lesson: [
        { id: "txt", type: "text", heading: "Angiosperm Phylogeny Group", body: "The APG system classifies flowering plants into monophyletic orders and families using DNA sequence data (rbcL, atpB, 18S rDNA and later many genes): APG I (1998), II (2003), III (2009), IV (2016: 64 orders, 416 families). Major groups: basal angiosperms (ANA grade: Amborellales, Nymphaeales, Austrobaileyales), magnoliids, monocots, and eudicots (with core eudicots split into superrosids and superasterids). Amborella trichopoda is sister to all other angiosperms. Notable changes: dicots are paraphyletic; Asclepiadaceae merged into Apocynaceae; Scrophulariaceae split; many Verbenaceae genera moved to Lamiaceae; Apiaceae includes former Umbelliferae." },
      ],
      mcqs: [
        ["EASY", "The APG system is based mainly on", ["molecular phylogenetic data", "floral morphology alone", "habit", "economic use"], "A", "DNA.", "Basis"],
        ["EASY", "The latest major version, APG IV, was published in", ["2016", "1998", "2003", "2009"], "A", "Year.", "Versions"],
        ["MEDIUM", "The sister group to all other living angiosperms is", ["Amborella", "Magnolia", "Nymphaea", "Arabidopsis"], "A", "ANA grade.", "Groups"],
        ["MEDIUM", "In APG, the traditional 'dicotyledons' are", ["paraphyletic", "monophyletic", "polyphyletic with monocots", "a single order"], "A", "Eudicots monophyletic.", "Groups"],
        ["HARD", "In APG, Asclepiadaceae is merged into", ["Apocynaceae", "Solanaceae", "Lamiaceae", "Rubiaceae"], "A", "Change.", "Changes"],
        ["HARD", "APG IV recognises approximately", ["64 orders and 416 families", "12 orders and 100 families", "200 orders", "1000 families"], "A", "Numbers.", "Versions"],
      ],
    },
    "Major angiosperm families": {
      lesson: [
        { id: "tab", type: "table", caption: "Diagnostic features", headers: ["Family", "Key features and examples"], rows: [["Apiaceae", "Compound umbels, schizocarp (cremocarp), aromatic: coriander, carrot, cumin"], ["Apocynaceae", "Latex, contorted corolla, follicles, pollinia (former Asclepiadaceae): periwinkle, oleander, Calotropis"], ["Asteraceae", "Capitulum (head), pappus, syngenesious anthers, cypsela: sunflower, marigold"], ["Lamiaceae", "Square stem, opposite leaves, bilabiate corolla, verticillaster, gynobasic style: tulsi, mint"], ["Myrtaceae", "Oil glands, many stamens, inferior ovary: Eucalyptus, guava, clove"], ["Solanaceae", "Oblique ovary, swollen placenta, berry/capsule: tomato, potato, brinjal"], ["Verbenaceae", "Terminal style (unlike Lamiaceae): Lantana, Verbena"], ["Poaceae", "Hollow culms, spikelets, lodicules, caryopsis: rice, wheat, bamboo"], ["Orchidaceae", "Zygomorphic flowers, labellum, gynostemium (column), pollinia, resupination, minute seeds: Vanda, Dendrobium"]] },
      ],
      mcqs: [
        ["EASY", "A capitulum inflorescence is characteristic of", ["Asteraceae", "Poaceae", "Solanaceae", "Myrtaceae"], "A", "Head.", "Families"],
        ["EASY", "Rice and wheat belong to", ["Poaceae", "Fabaceae", "Lamiaceae", "Apiaceae"], "A", "Grasses.", "Families"],
        ["MEDIUM", "Square stems, opposite leaves and a gynobasic style characterise", ["Lamiaceae", "Verbenaceae", "Solanaceae", "Myrtaceae"], "A", "Mint family.", "Families"],
        ["MEDIUM", "The fruit of Poaceae is a", ["caryopsis", "cypsela", "cremocarp", "berry"], "A", "Grain.", "Families"],
        ["HARD", "An obliquely placed ovary with swollen placentae is typical of", ["Solanaceae", "Apocynaceae", "Asteraceae", "Orchidaceae"], "A", "Diagnostic.", "Families"],
        ["HARD", "The fused stamens and style forming a column (gynostemium) occur in", ["Orchidaceae", "Poaceae", "Lamiaceae", "Apiaceae"], "A", "Orchids.", "Families"],
      ],
    },
    "Molecular taxonomy and DNA barcoding": {
      lesson: [
        { id: "txt", type: "text", heading: "Molecules in systematics", body: "Molecular taxonomy uses DNA sequences, proteins and markers (RFLP, RAPD, AFLP, SSRs, SNPs) to identify and classify organisms and reconstruct phylogenies. DNA barcoding (Hebert 2003) identifies species with short standard gene regions: animals use mitochondrial COI; plants use the core barcode rbcL + matK (CBOL 2009), supplemented by ITS (nuclear) and trnH-psbA; fungi use ITS. Barcodes are compared with reference libraries (BOLD). Applications: identifying herbal drug adulteration, cryptic species, biodiversity surveys, metabarcoding of environmental samples. Limitations: hybridisation, incomplete lineage sorting and low variability in plant plastid genes." },
      ],
      mcqs: [
        ["EASY", "The standard DNA barcode for animals is", ["COI", "rbcL", "matK", "ITS"], "A", "Mitochondrial.", "Barcoding"],
        ["EASY", "DNA barcoding was proposed by", ["Paul Hebert", "Carl Woese", "Kary Mullis", "Fred Sanger"], "A", "2003.", "Barcoding"],
        ["MEDIUM", "The core plant DNA barcode recommended by CBOL is", ["rbcL + matK", "COI", "16S rRNA", "cytochrome b"], "A", "Plastid genes.", "Barcoding"],
        ["MEDIUM", "The usual barcode for fungi is", ["ITS", "COI", "matK", "psbA"], "A", "Nuclear rDNA spacer.", "Barcoding"],
        ["HARD", "Identifying many species from environmental DNA samples is", ["metabarcoding", "karyotyping", "allozyme analysis", "chemotaxonomy"], "A", "NGS.", "Applications"],
        ["HARD", "Plant barcoding is harder than animal barcoding mainly because", ["plastid genes evolve slowly and hybridisation is common", "plants lack DNA", "COI works too well", "plants have no mitochondria"], "A", "Limitations.", "Limitations"],
      ],
    },
    "Herbaria and taxonomic centres in India": {
      lesson: [
        { id: "txt", type: "text", heading: "Herbaria", body: "A herbarium is a collection of pressed, dried, mounted and labelled plant specimens (standard sheet ~42 × 29 cm) arranged by a classification system, with label data (locality, date, collector, number), preserved by poisoning/freezing against pests. Herbaria support identification, nomenclature (types), floras, and DNA studies. Botanic gardens maintain living collections." },
        { id: "ind", type: "table", caption: "Indian institutions", headers: ["Institution", "Notes"], rows: [["Botanical Survey of India (BSI)", "Founded 1890; headquarters Kolkata; Central National Herbarium (CAL) at Howrah"], ["Acharya Jagadish Chandra Bose Indian Botanic Garden, Howrah", "Founded 1787; Great Banyan"], ["Forest Research Institute (DD), Dehradun", "Forest herbarium"], ["NBRI, Lucknow", "National Botanical Research Institute"], ["Other", "Madras Herbarium (MH, Coimbatore), Blatter Herbarium (Mumbai), regional BSI circles"], ["Global", "Royal Botanic Gardens, Kew (K) — the largest herbaria include Paris (P), Kew"]] },
      ],
      mcqs: [
        ["EASY", "A herbarium is a collection of", ["dried, pressed plant specimens", "living plants only", "seeds only", "plant photographs"], "A", "Definition.", "Herbaria"],
        ["EASY", "The Botanical Survey of India is headquartered in", ["Kolkata", "Dehradun", "Lucknow", "New Delhi"], "A", "1890.", "India"],
        ["MEDIUM", "The Central National Herbarium (CAL) is located at", ["Howrah", "Coimbatore", "Mumbai", "Shimla"], "A", "BSI.", "India"],
        ["MEDIUM", "The Indian Botanic Garden in Howrah was founded in", ["1787", "1890", "1947", "1857"], "A", "Kyd.", "India"],
        ["HARD", "The Madras Herbarium (MH) is located in", ["Coimbatore", "Chennai", "Hyderabad", "Bengaluru"], "A", "BSI Southern Circle.", "India"],
        ["HARD", "The Forest Research Institute herbarium (DD) is in", ["Dehradun", "Lucknow", "Pune", "Kolkata"], "A", "FRI.", "India"],
      ],
    },
  },

  "Plant Anatomy": {
    "Anatomy of root, stem and leaf": {
      lesson: [
        { id: "tab", type: "table", caption: "Dicot vs monocot primary structure", headers: ["Organ", "Dicot", "Monocot"], rows: [["Root", "Diarch–hexarch exarch xylem; pith small or absent; cambium forms later", "Polyarch (> 6) xylem; large pith; no secondary growth"], ["Stem", "Vascular bundles in a ring, conjoint, collateral, open (with cambium); endarch", "Scattered bundles, closed, with bundle sheath; no distinct pith/cortex"], ["Leaf", "Dorsiventral: palisade and spongy mesophyll; more stomata on lower surface", "Isobilateral: undifferentiated mesophyll; bulliform cells (grasses)"]] },
        { id: "txt", type: "text", heading: "Other tissues", body: "Roots have an endodermis with Casparian strips (suberin) controlling apoplastic flow, and a pericycle giving rise to lateral roots. Root xylem is exarch (protoxylem outside); stem xylem endarch. Kranz anatomy (bundle sheath with chloroplasts) marks C4 leaves. Flowers, embryos and seedlings show modified versions of these tissue systems (dermal, ground, vascular)." },
      ],
      mcqs: [
        ["EASY", "Scattered vascular bundles are characteristic of", ["monocot stems", "dicot stems", "dicot roots", "gymnosperm roots"], "A", "Anatomy.", "Stem"],
        ["EASY", "Casparian strips are found in the", ["endodermis", "epidermis", "pericycle", "pith"], "A", "Suberin bands.", "Root"],
        ["MEDIUM", "In roots, xylem is", ["exarch", "endarch", "mesarch only", "absent"], "A", "Protoxylem outside.", "Root"],
        ["MEDIUM", "Lateral roots originate from the", ["pericycle", "epidermis", "cortex", "endodermis"], "A", "Endogenous.", "Root"],
        ["HARD", "Bulliform cells, which help leaves roll, occur in", ["grass leaves", "dicot leaves", "roots", "stems"], "A", "Monocots.", "Leaf"],
        ["HARD", "Vascular bundles of dicot stems are described as", ["conjoint, collateral and open", "radial", "concentric and closed", "conjoint, collateral and closed"], "A", "Cambium present.", "Stem"],
      ],
    },
    "Primary and secondary meristems": {
      lesson: [
        { id: "txt", type: "text", heading: "Meristems", body: "Meristems are regions of actively dividing cells. By position: apical (shoot and root tips; primary growth in length), intercalary (base of internodes and leaves in grasses), and lateral (vascular cambium and cork cambium; growth in girth). By origin: primary meristems derive from embryonic tissue (apical meristems and their derivatives — protoderm, procambium, ground meristem), while secondary meristems arise from permanent tissues by dedifferentiation (interfascicular cambium, cork cambium/phellogen). Shoot apex: tunica–corpus theory; root apex: histogen theory (Hanstein: dermatogen, periblem, plerome) and quiescent centre (Clowes)." },
      ],
      mcqs: [
        ["EASY", "Growth in length is due to", ["apical meristems", "lateral meristems", "cork cambium", "intercalary meristems only"], "A", "Primary growth.", "Types"],
        ["EASY", "The vascular cambium is a", ["lateral meristem", "apical meristem", "intercalary meristem", "permanent tissue"], "A", "Girth.", "Types"],
        ["MEDIUM", "Cork cambium (phellogen) is a", ["secondary meristem", "primary meristem", "apical meristem", "intercalary meristem"], "A", "Origin.", "Origin"],
        ["MEDIUM", "Intercalary meristems are prominent in", ["grasses", "dicot trees", "ferns", "mosses"], "A", "Internodes.", "Types"],
        ["HARD", "The tunica–corpus theory describes the organisation of the", ["shoot apex", "root apex", "vascular cambium", "cork cambium"], "A", "Schmidt.", "Apices"],
        ["HARD", "The quiescent centre of the root apex was described by", ["Clowes", "Hanstein", "Schmidt", "Haberlandt"], "A", "Slowly dividing cells.", "Apices"],
      ],
    },
    "Stelar organisation and vascular ontogeny": {
      lesson: [
        { id: "tab", type: "table", caption: "Stelar types (stelar theory, van Tieghem)", headers: ["Stele", "Organisation"], rows: [["Protostele", "Solid xylem core surrounded by phloem (haplostele, actinostele, plectostele); most primitive"], ["Siphonostele", "Pith in centre; ectophloic or amphiphloic (solenostele)"], ["Dictyostele", "Siphonostele dissected by overlapping leaf gaps (ferns)"], ["Eustele", "Ring of collateral bundles (dicots, gymnosperms)"], ["Atactostele", "Scattered bundles (monocots)"]] },
        { id: "ont", type: "text", heading: "Vascular ontogeny", body: "Procambium differentiates into primary xylem and phloem. Protoxylem (first formed, with annular/spiral thickenings, stretches during elongation) and metaxylem (later, reticulate/pitted). Xylem maturation: exarch (roots), endarch (stems), mesarch. Bundle types: radial, collateral (open/closed), bicollateral (Cucurbitaceae), concentric (amphicribral in ferns, amphivasal in some monocots)." },
      ],
      mcqs: [
        ["EASY", "The most primitive stele type is the", ["protostele", "eustele", "atactostele", "dictyostele"], "A", "Solid core.", "Stele"],
        ["EASY", "Monocot stems have an", ["atactostele", "eustele", "protostele", "siphonostele"], "A", "Scattered.", "Stele"],
        ["MEDIUM", "Bicollateral vascular bundles occur in", ["Cucurbitaceae", "Poaceae", "Pinus", "ferns"], "A", "Phloem on both sides.", "Bundles"],
        ["MEDIUM", "The first-formed xylem is", ["protoxylem", "metaxylem", "secondary xylem", "heartwood"], "A", "Ontogeny.", "Ontogeny"],
        ["HARD", "Stelar theory was proposed by", ["van Tieghem and Douliot", "Hanstein", "Schmidt", "Esau"], "A", "1886.", "Stele"],
        ["HARD", "Amphivasal bundles have", ["xylem surrounding phloem", "phloem surrounding xylem", "phloem on both sides of xylem", "radial arrangement"], "A", "Concentric types.", "Bundles"],
      ],
    },
    "Xylem and phloem": {
      lesson: [
        { id: "x", type: "text", heading: "Xylem", body: "Xylem conducts water and minerals and provides support. Elements: tracheids (all vascular plants; elongated, pitted, dead), vessel elements (angiosperms and Gnetales; perforation plates; more efficient), xylem parenchyma (living) and xylem fibres. Lignified secondary walls with pits; wall thickenings: annular, spiral, scalariform, reticulate, pitted. Gymnosperm wood lacks vessels (non-porous; bordered pits with torus)." },
        { id: "p", type: "text", heading: "Phloem", body: "Phloem transports sugars (mainly sucrose), amino acids and signals. Angiosperm phloem: sieve tube elements (living, enucleate at maturity, sieve plates with callose) associated with companion cells (from the same mother cell; loading via plasmodesmata); phloem parenchyma and fibres (bast). Gymnosperms and pteridophytes have sieve cells with albuminous (Strasburger) cells. Transport explained by Münch's pressure-flow hypothesis (source to sink)." },
      ],
      mcqs: [
        ["EASY", "Water is conducted mainly by", ["xylem", "phloem", "cortex", "epidermis"], "A", "Function.", "Xylem"],
        ["EASY", "Sieve tube elements are associated with", ["companion cells", "tracheids", "vessel elements", "guard cells"], "A", "Phloem.", "Phloem"],
        ["MEDIUM", "Vessels are generally absent in", ["gymnosperms (except Gnetales)", "angiosperms", "dicots", "monocots"], "A", "Tracheids only.", "Xylem"],
        ["MEDIUM", "Sieve plates are blocked by", ["callose", "lignin", "suberin", "cutin"], "A", "Wound response.", "Phloem"],
        ["HARD", "Phloem transport is explained by", ["Münch's pressure-flow hypothesis", "cohesion–tension theory", "root pressure", "capillarity"], "A", "Source to sink.", "Phloem"],
        ["HARD", "In gymnosperms, sieve cells are associated with", ["albuminous (Strasburger) cells", "companion cells", "vessel elements", "fibres only"], "A", "Equivalent.", "Phloem"],
      ],
    },
    "Secondary growth and wood anatomy": {
      lesson: [
        { id: "txt", type: "text", heading: "Secondary growth", body: "In dicots and gymnosperms, the vascular cambium (fascicular + interfascicular forming a continuous ring) produces secondary xylem inward and secondary phloem outward; fusiform initials give axial elements and ray initials give rays. Cork cambium (phellogen) forms cork (phellem) outside and phelloderm inside — together the periderm; lenticels allow gas exchange; bark is everything outside the vascular cambium." },
        { id: "wood", type: "text", heading: "Wood", body: "Annual rings result from seasonal differences: spring (early) wood with wide vessels and autumn (late) wood with narrow, dense cells; dendrochronology dates wood. Heartwood (central, dead, with tyloses and deposits, durable) vs sapwood (outer, conducting). Wood types: ring-porous (teak) vs diffuse-porous; softwood (gymnosperms, no vessels) vs hardwood (angiosperms). Anomalous secondary growth occurs in Dracaena (monocot), Boerhaavia, Bignonia." },
      ],
      mcqs: [
        ["EASY", "Secondary xylem is produced by the", ["vascular cambium", "cork cambium", "apical meristem", "pericycle only"], "A", "Inward.", "Secondary growth"],
        ["EASY", "The non-conducting central wood is", ["heartwood", "sapwood", "phloem", "cork"], "A", "Durable.", "Wood"],
        ["MEDIUM", "Periderm consists of phellem, phellogen and", ["phelloderm", "phloem", "pith", "cortex only"], "A", "Cork tissues.", "Secondary growth"],
        ["MEDIUM", "Softwood is obtained from", ["gymnosperms", "monocots", "dicot herbs", "ferns"], "A", "No vessels.", "Wood"],
        ["HARD", "Tyloses in vessels are", ["outgrowths of parenchyma blocking vessels in heartwood", "fungal hyphae", "starch grains", "crystals"], "A", "Heartwood.", "Wood"],
        ["HARD", "Anomalous secondary growth occurs in the monocot", ["Dracaena", "Zea", "Triticum", "Oryza"], "A", "Secondary thickening.", "Secondary growth"],
      ],
    },
    "Plant cells versus animal cells": {
      lesson: [
        { id: "tab", type: "table", caption: "Differences", headers: ["Feature", "Plant cell", "Animal cell"], rows: [["Cell wall", "Cellulose wall (primary, secondary), middle lamella of pectin", "Absent"], ["Plastids", "Chloroplasts, chromoplasts, amyloplasts", "Absent"], ["Vacuole", "Large central vacuole with tonoplast; turgor", "Small, temporary vacuoles"], ["Centrioles", "Usually absent in higher plants", "Present"], ["Cell division", "Cell plate formed by phragmoplast; preprophase band", "Cleavage furrow"], ["Connections", "Plasmodesmata (symplast)", "Gap junctions"], ["Storage", "Starch", "Glycogen"], ["Glyoxysomes", "Present in germinating oilseeds", "Absent"]] },
      ],
      mcqs: [
        ["EASY", "Plant cells, unlike animal cells, have a", ["cellulose cell wall", "plasma membrane", "nucleus", "mitochondria"], "A", "Difference.", "Differences"],
        ["EASY", "The storage polysaccharide of plants is", ["starch", "glycogen", "chitin", "cellulose only"], "A", "Storage.", "Differences"],
        ["MEDIUM", "Cytokinesis in plant cells occurs by", ["cell plate formation", "cleavage furrow", "budding", "fragmentation"], "A", "Phragmoplast.", "Division"],
        ["MEDIUM", "Cytoplasmic channels connecting plant cells are", ["plasmodesmata", "gap junctions", "desmosomes", "tight junctions"], "A", "Symplast.", "Connections"],
        ["HARD", "Glyoxysomes in germinating oilseeds convert", ["fats into carbohydrates", "starch into sugar", "proteins into fats", "nitrogen into ammonia"], "A", "Glyoxylate cycle.", "Organelles"],
        ["HARD", "Centrioles are generally absent in", ["higher plant cells", "animal cells", "flagellated algae", "sperm cells"], "A", "MTOCs.", "Differences"],
      ],
    },
  },
};
