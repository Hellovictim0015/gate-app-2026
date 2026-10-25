// BT · Biochemistry, Microbiology and Immunology topics not shared with other branches: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BT_BIOLOGY: Record<string, Record<string, TopicContent>> = {
  Biochemistry: {
    "Biological membranes and transport": {
      lesson: [
        { id: "fm", type: "text", heading: "Membrane structure", body: "The fluid mosaic model (Singer and Nicolson, 1972) describes a phospholipid bilayer with cholesterol and embedded or peripheral proteins that move laterally. Small non-polar molecules cross by simple diffusion; ions and polar molecules need channels or carriers." },
        { id: "tr", type: "table", caption: "Transport modes", headers: ["Mode", "Energy", "Example"], rows: [["Simple diffusion", "None (down gradient)", "O₂, CO₂"], ["Facilitated diffusion", "None", "GLUT transporters, ion channels"], ["Primary active", "ATP", "Na⁺/K⁺-ATPase: 3 Na⁺ out, 2 K⁺ in per ATP"], ["Secondary active", "Ion gradient", "SGLT1 Na⁺–glucose symport"]] },
        { id: "f", type: "formula", label: "Free energy of transport", expression: "ΔG = RT ln(C_in/C_out) + zFΔψ  (negative ΔG = spontaneous inward movement)" },
        { id: "mot", type: "callout", variant: "note", body: "Molecular motors convert ATP energy to movement: myosin on actin, kinesin towards microtubule plus ends, dynein towards minus ends." },
      ],
      mcqs: [
        ["EASY", "The fluid mosaic model of membranes was proposed by", ["Singer and Nicolson", "Watson and Crick", "Michaelis and Menten", "Hodgkin and Huxley"], "A", "1972.", "Structure"],
        ["EASY", "The Na⁺/K⁺-ATPase moves per ATP", ["3 Na⁺ out and 2 K⁺ in", "2 Na⁺ out and 3 K⁺ in", "1 Na⁺ out and 1 K⁺ in", "3 Na⁺ in and 2 K⁺ out"], "A", "Electrogenic pump.", "Active transport"],
        ["MEDIUM", "Glucose uptake by SGLT1 in the intestine is", ["secondary active transport", "simple diffusion", "primary active transport", "endocytosis"], "A", "Driven by the Na⁺ gradient.", "Transport"],
        ["MEDIUM", "Kinesin moves cargo along microtubules towards the", ["plus end", "minus end", "nucleus always", "actin filaments"], "A", "Anterograde.", "Motors"],
        ["HARD", "Moving uncharged glucose into a cell against a 10-fold gradient at 310 K costs about", ["5.9 kJ/mol", "59 kJ/mol", "2.6 kJ/mol", "0.6 kJ/mol"], "A", "RT ln 10.", "Free energy"],
        ["HARD", "Na⁺ entering a cell (145 mM out, 12 mM in, Δψ = −70 mV) has a ΔG of about", ["−13.2 kJ/mol", "−6.4 kJ/mol", "+13.2 kJ/mol", "−0.7 kJ/mol"], "A", "RT ln(12/145) + F(−0.07).", "Free energy"],
      ],
    },
    "Regulation of metabolism": {
      lesson: [
        { id: "mech", type: "table", caption: "Control mechanisms", headers: ["Mechanism", "Example"], rows: [["Allosteric control", "PFK-1 inhibited by ATP and citrate, activated by AMP and fructose-2,6-bisphosphate"], ["Covalent modification", "Phosphorylation activates glycogen phosphorylase and inactivates glycogen synthase"], ["Hormonal", "Insulin versus glucagon and adrenaline (cAMP–PKA)"], ["Feedback inhibition", "End product inhibits the first committed step"], ["Compartmentation", "Fatty acid synthesis in cytosol, β-oxidation in mitochondria"]] },
        { id: "rl", type: "text", heading: "Rate-limiting enzymes", body: "PFK-1 (glycolysis), fructose-1,6-bisphosphatase (gluconeogenesis), isocitrate dehydrogenase (TCA cycle), acetyl-CoA carboxylase (fatty acid synthesis), carnitine palmitoyltransferase I (fatty acid oxidation, inhibited by malonyl-CoA) and HMG-CoA reductase (cholesterol synthesis, target of statins)." },
        { id: "f", type: "formula", label: "Indices", expression: "energy charge = ([ATP] + ½[ADP])/([ATP] + [ADP] + [AMP]);  Hill equation v = V_max Sⁿ/(Kⁿ + Sⁿ)" },
      ],
      mcqs: [
        ["EASY", "The main regulatory enzyme of glycolysis is", ["phosphofructokinase-1", "hexokinase only", "aldolase", "enolase"], "A", "Committed step.", "Rate-limiting"],
        ["EASY", "Statins lower cholesterol by inhibiting", ["HMG-CoA reductase", "acetyl-CoA carboxylase", "PFK-1", "lipase"], "A", "Rate-limiting step.", "Rate-limiting"],
        ["MEDIUM", "Glucagon signalling raises blood glucose partly by", ["activating glycogen phosphorylase via cAMP–PKA", "activating glycogen synthase", "inhibiting gluconeogenesis", "stimulating insulin release"], "A", "Covalent modification.", "Hormonal control"],
        ["MEDIUM", "Malonyl-CoA prevents futile cycling by inhibiting", ["carnitine palmitoyltransferase I", "HMG-CoA reductase", "PFK-1", "citrate synthase"], "A", "Blocks FA entry to mitochondria.", "Regulation"],
        ["HARD", "With ATP 5, ADP 1 and AMP 0.5 mM, the energy charge is about", ["0.85", "0.77", "0.92", "0.50"], "A", "(5 + 0.5)/6.5.", "Energy charge"],
        ["HARD", "An enzyme with Hill coefficient 2 and K = 1 mM at S = 2 mM runs at what fraction of V_max?", ["0.80", "0.67", "0.50", "0.94"], "A", "4/(1 + 4).", "Cooperativity"],
      ],
    },
    "Fatty acid oxidation and lipid metabolism": {
      lesson: [
        { id: "beta", type: "text", heading: "β-oxidation", body: "Fatty acids are activated to acyl-CoA in the cytosol (cost ≈ 2 ATP), carried into mitochondria by the carnitine shuttle and shortened by two carbons per cycle, each cycle yielding one FADH₂, one NADH and one acetyl-CoA. Odd-chain fatty acids end as propionyl-CoA, converted to succinyl-CoA. In starvation the liver turns excess acetyl-CoA into ketone bodies." },
        { id: "f", type: "formula", label: "ATP yield of a saturated C₂ₙ fatty acid", expression: "(n − 1) cycles → n acetyl-CoA, (n − 1) FADH₂, (n − 1) NADH;  ATP = 10n + 1.5(n − 1) + 2.5(n − 1) − 2" },
        { id: "syn", type: "text", heading: "Synthesis", body: "Fatty acid synthesis runs in the cytosol from acetyl-CoA via malonyl-CoA (acetyl-CoA carboxylase) on fatty acid synthase, using NADPH from the pentose phosphate pathway. Cholesterol is made from acetyl-CoA via HMG-CoA." },
      ],
      mcqs: [
        ["EASY", "β-oxidation of fatty acids occurs in the", ["mitochondrial matrix", "cytosol", "nucleus", "Golgi apparatus"], "A", "After carnitine shuttle.", "Location"],
        ["EASY", "Each β-oxidation cycle removes", ["two carbons as acetyl-CoA", "one carbon as CO₂", "three carbons", "four carbons"], "A", "C₂ units.", "β-oxidation"],
        ["MEDIUM", "Fatty acid synthesis uses the reducing agent", ["NADPH", "NADH", "FADH₂", "ATP only"], "A", "From the pentose phosphate pathway.", "Synthesis"],
        ["MEDIUM", "Ketone bodies are made mainly in the", ["liver during starvation", "muscle after meals", "brain", "red blood cells"], "A", "Excess acetyl-CoA.", "Ketogenesis"],
        ["HARD", "Complete oxidation of palmitate (C16) yields about", ["106 ATP", "129 ATP", "38 ATP", "120 ATP"], "A", "8 × 10 + 7 × 1.5 + 7 × 2.5 − 2.", "ATP yield"],
        ["HARD", "Complete oxidation of stearate (C18) yields about", ["120 ATP", "106 ATP", "146 ATP", "96 ATP"], "A", "9 × 10 + 8 × 4 − 2.", "ATP yield"],
      ],
    },
    "Amino acid and nucleotide metabolism": {
      lesson: [
        { id: "aa", type: "text", heading: "Amino acids", body: "Amino groups are moved by transamination (aminotransferases such as ALT and AST, with pyridoxal phosphate) and released by oxidative deamination of glutamate. The liver's urea cycle (carbamoyl phosphate synthetase I, ornithine, citrulline, argininosuccinate, arginine) disposes of nitrogen; one N comes from NH₄⁺ and one from aspartate. Carbon skeletons are glucogenic or ketogenic (leucine and lysine are purely ketogenic). Phenylketonuria is a deficiency of phenylalanine hydroxylase." },
        { id: "nuc", type: "text", heading: "Nucleotides", body: "Purines are built on ribose-5-phosphate from PRPP to IMP; pyrimidines are built first (orotate) and then attached to PRPP. Salvage pathways reuse bases (HGPRT; its loss causes Lesch–Nyhan syndrome). Ribonucleotide reductase makes deoxyribonucleotides; thymidylate synthase and dihydrofolate reductase are targets of 5-fluorouracil and methotrexate. Purines are excreted as uric acid (gout)." },
        { id: "f", type: "formula", label: "Nitrogen arithmetic", expression: "urea CO(NH₂)₂ contains 28/60 ≈ 46.7% N;  protein ≈ 6.25 × nitrogen" },
      ],
      mcqs: [
        ["EASY", "The urea cycle takes place mainly in the", ["liver", "kidney", "muscle", "brain"], "A", "Hepatocytes.", "Urea cycle"],
        ["EASY", "Transamination reactions require the coenzyme", ["pyridoxal phosphate", "thiamine pyrophosphate", "biotin", "coenzyme A"], "A", "Vitamin B6.", "Transamination"],
        ["MEDIUM", "Phenylketonuria results from deficiency of", ["phenylalanine hydroxylase", "tyrosinase", "HGPRT", "ornithine transcarbamylase"], "A", "Phe accumulates.", "Disorders"],
        ["MEDIUM", "Methotrexate inhibits nucleotide synthesis by blocking", ["dihydrofolate reductase", "ribonucleotide reductase", "HGPRT", "PRPP synthetase"], "A", "Folate antagonist.", "Nucleotides"],
        ["HARD", "The nitrogen content of urea by mass is about", ["46.7%", "23.3%", "60%", "14%"], "A", "28/60.", "Nitrogen"],
        ["HARD", "A diet containing 10 g of nitrogen corresponds to protein of about", ["62.5 g", "16 g", "10 g", "160 g"], "A", "10 × 6.25.", "Nitrogen"],
      ],
    },
    Photosynthesis: {
      lesson: [
        { id: "light", type: "text", heading: "Light reactions", body: "In the thylakoid membranes, photosystem II (P680) uses light to split water, releasing O₂, and passes electrons through plastoquinone, cytochrome b₆f and plastocyanin to photosystem I (P700), which reduces NADP⁺ to NADPH (the Z-scheme). The proton gradient drives ATP synthase." },
        { id: "calvin", type: "formula", label: "Calvin cycle (stroma)", expression: "RuBisCO fixes CO₂ onto RuBP;  3 CO₂ → 1 G3P uses 9 ATP + 6 NADPH;  one glucose needs 18 ATP + 12 NADPH" },
        { id: "c4", type: "table", caption: "C₃, C₄ and CAM", headers: ["Type", "First fixation", "Feature"], rows: [["C₃", "RuBisCO → 3-PGA", "Photorespiration in heat"], ["C₄", "PEP carboxylase → oxaloacetate", "Kranz anatomy, little photorespiration (maize, sugarcane)"], ["CAM", "PEP carboxylase at night", "Stomata open at night (cacti, pineapple)"]] },
      ],
      mcqs: [
        ["EASY", "Oxygen released in photosynthesis comes from", ["water", "CO₂", "glucose", "RuBP"], "A", "Photolysis at PSII.", "Light reactions"],
        ["EASY", "The CO₂-fixing enzyme of the Calvin cycle is", ["RuBisCO", "PEP carboxylase", "ATP synthase", "nitrogenase"], "A", "Most abundant protein.", "Calvin cycle"],
        ["MEDIUM", "C₄ plants reduce photorespiration by", ["concentrating CO₂ in bundle-sheath cells", "closing stomata in the day only", "lacking RuBisCO", "fixing O₂ instead of CO₂"], "A", "Kranz anatomy.", "C₄"],
        ["MEDIUM", "Synthesising one glucose in the Calvin cycle requires", ["18 ATP and 12 NADPH", "9 ATP and 6 NADPH", "36 ATP and 24 NADPH", "6 ATP and 6 NADPH"], "A", "6 CO₂ fixed.", "Calvin cycle"],
        ["HARD", "One mole of 680 nm photons carries about", ["176 kJ", "1.8 kJ", "1760 kJ", "293 kJ"], "A", "1.82 eV × 96.5 kJ/mol per eV.", "Energetics"],
        ["HARD", "If 48 such photons per glucose (2870 kJ/mol) are absorbed, the energy efficiency is about", ["34%", "10%", "68%", "3.4%"], "A", "2870/(48 × 176).", "Energetics"],
      ],
    },
    "Enzyme classification and catalytic mechanisms": {
      lesson: [
        { id: "ec", type: "table", caption: "EC classes", headers: ["Class", "Reaction"], rows: [["1 Oxidoreductases", "Redox"], ["2 Transferases", "Group transfer"], ["3 Hydrolases", "Hydrolysis"], ["4 Lyases", "Non-hydrolytic bond cleavage, adding to double bonds"], ["5 Isomerases", "Rearrangement"], ["6 Ligases", "Bond formation using ATP"], ["7 Translocases", "Movement across membranes"]] },
        { id: "mech", type: "text", heading: "Catalytic strategies", body: "Enzymes speed reactions by acid–base catalysis, covalent catalysis (the Ser–His–Asp catalytic triad of chymotrypsin forms an acyl-enzyme), metal-ion catalysis, bringing substrates together in the right orientation and binding the transition state more tightly than the substrate. Regulation uses allostery, reversible phosphorylation, proteolytic activation of zymogens (trypsinogen → trypsin) and isozymes." },
        { id: "f", type: "formula", label: "Kinetic constants", expression: "turnover number k_cat = V_max/[E]_total;  catalytic efficiency k_cat/K_m (diffusion limit ≈ 10⁸–10⁹ M⁻¹s⁻¹)" },
      ],
      mcqs: [
        ["EASY", "Enzymes that hydrolyse bonds using water belong to EC class", ["3", "1", "5", "6"], "A", "Hydrolases.", "Classification"],
        ["EASY", "The catalytic triad of chymotrypsin is", ["Ser, His and Asp", "Cys, His and Asn", "Lys, Glu and Tyr", "Ser, Lys and Gly"], "A", "Serine protease.", "Mechanisms"],
        ["MEDIUM", "Trypsinogen is converted to trypsin by", ["proteolytic cleavage (by enteropeptidase)", "phosphorylation", "allosteric binding of ATP", "methylation"], "A", "Zymogen activation.", "Regulation"],
        ["MEDIUM", "Enzymes forming bonds coupled to ATP hydrolysis are", ["ligases", "lyases", "isomerases", "hydrolases"], "A", "Class 6.", "Classification"],
        ["HARD", "V_max = 10 µmol/min with 0.01 µmol of enzyme gives a turnover number of about", ["17 s⁻¹", "1000 s⁻¹", "0.1 s⁻¹", "1.7 s⁻¹"], "A", "1000 min⁻¹/60.", "k_cat"],
        ["HARD", "An enzyme with k_cat = 10³ s⁻¹ and K_m = 10⁻⁵ M has a catalytic efficiency of", ["10⁸ M⁻¹s⁻¹", "10⁻² M⁻¹s⁻¹", "10³ M⁻¹s⁻¹", "10¹⁰ M⁻¹s⁻¹"], "A", "Near diffusion limit.", "Efficiency"],
      ],
    },
  },

  Microbiology: {
    "History and methods of microbiology": {
      lesson: [
        { id: "hist", type: "table", caption: "Milestones", headers: ["Scientist", "Contribution"], rows: [["Leeuwenhoek", "First observed microbes with simple microscopes"], ["Jenner (1796)", "Smallpox vaccination with cowpox"], ["Pasteur", "Swan-neck flasks disproved spontaneous generation; pasteurisation; vaccines"], ["Koch", "Postulates linking microbe to disease; pure culture on agar"], ["Lister", "Antiseptic surgery"], ["Fleming (1928)", "Penicillin"], ["Winogradsky, Beijerinck", "Enrichment culture; environmental microbiology"]] },
        { id: "meth", type: "text", heading: "Methods", body: "Pure cultures are obtained by streak, spread or pour plating. Gram and acid-fast (Ziehl–Neelsen, for Mycobacterium) stains separate groups. Viable counts use serial dilution and plating; colonies counted (ideally 30–300) give colony-forming units." },
        { id: "f", type: "formula", label: "Viable count", expression: "CFU/mL = colonies/(volume plated × dilution)" },
      ],
      mcqs: [
        ["EASY", "Spontaneous generation was disproved by", ["Louis Pasteur", "Robert Koch", "Joseph Lister", "Edward Jenner"], "A", "Swan-neck flasks.", "History"],
        ["EASY", "Koch's postulates link", ["a specific microbe to a specific disease", "genes to traits", "enzymes to substrates", "vaccines to antibodies"], "A", "Causation.", "History"],
        ["MEDIUM", "Mycobacterium tuberculosis is identified by the", ["acid-fast stain", "Gram stain only", "India ink stain", "spore stain"], "A", "Mycolic acids.", "Staining"],
        ["MEDIUM", "Six successive 1-in-10 dilutions give an overall dilution of", ["10⁻⁶", "10⁻⁵", "6 × 10⁻¹", "10⁻⁶⁰"], "A", "(1/10)⁶.", "Dilution"],
        ["HARD", "120 colonies from 0.1 mL of a 10⁻⁵ dilution correspond to", ["1.2 × 10⁸ CFU/mL", "1.2 × 10⁷ CFU/mL", "1.2 × 10⁶ CFU/mL", "1.2 × 10⁹ CFU/mL"], "A", "120/(0.1 × 10⁻⁵).", "Viable count"],
        ["HARD", "Enrichment culture, which selects organisms by supplying specific conditions, was pioneered by", ["Winogradsky and Beijerinck", "Pasteur and Koch", "Fleming and Florey", "Watson and Crick"], "A", "Environmental microbiology.", "History"],
      ],
    },
    "Operons: lac, trp and ara": {
      lesson: [
        { id: "lac", type: "text", heading: "lac operon (inducible)", body: "lacZ (β-galactosidase), lacY (permease) and lacA (transacetylase) are transcribed together. The LacI repressor binds the operator; allolactose (or IPTG) inactivates it. With glucose low, cAMP rises and the CAP–cAMP complex activates transcription (positive control); glucose causes catabolite repression." },
        { id: "trp", type: "text", heading: "trp operon (repressible)", body: "The TrpR repressor binds the operator only with tryptophan as corepressor. Attenuation adds fine control: when tryptophan is plentiful, ribosomes translating the leader peptide's Trp codons allow a terminator hairpin to form and transcription stops early." },
        { id: "ara", type: "text", heading: "ara operon", body: "AraC is both repressor and activator: without arabinose it loops DNA between operator sites to repress; with arabinose it activates the P_BAD promoter, together with CAP–cAMP." },
        { id: "mut", type: "table", caption: "lac mutants", headers: ["Genotype", "Phenotype"], rows: [["lacI⁻", "Constitutive (recessive, trans-acting)"], ["lacOᶜ", "Constitutive (cis-dominant)"], ["lacIˢ", "Non-inducible super-repressor (dominant)"]] },
      ],
      mcqs: [
        ["EASY", "The lac operon is an example of an", ["inducible operon", "repressible operon", "constitutive gene", "eukaryotic gene"], "A", "Induced by lactose.", "lac"],
        ["EASY", "In the trp operon, tryptophan acts as a", ["corepressor", "inducer", "activator", "promoter"], "A", "Repressible system.", "trp"],
        ["MEDIUM", "Catabolite repression of the lac operon by glucose works through", ["lower cAMP and less CAP activation", "higher allolactose", "mutation of lacZ", "binding of glucose to the operator"], "A", "Positive control lost.", "lac"],
        ["MEDIUM", "Attenuation in the trp operon depends on", ["coupled translation of a leader peptide", "a second repressor protein", "DNA methylation", "RNA splicing"], "A", "Hairpin choice.", "trp"],
        ["HARD", "A lacOᶜ mutation is constitutive and", ["cis-dominant", "trans-acting", "recessive", "non-inducible"], "A", "Affects only its own operon.", "Mutants"],
        ["HARD", "AraC regulates the ara operon by acting as", ["both repressor and activator", "only a repressor", "only a sigma factor", "an attenuator"], "A", "Dual role.", "ara"],
      ],
    },
    "Microbial diseases and host–pathogen interactions": {
      lesson: [
        { id: "vf", type: "text", heading: "Virulence factors", body: "Pathogens attach by adhesins and pili, invade, evade defences (capsules resist phagocytosis; antigenic variation), acquire iron with siderophores and inject effectors through type III secretion systems. Intracellular pathogens such as Mycobacterium tuberculosis, Salmonella and Listeria survive inside host cells." },
        { id: "tox", type: "table", caption: "Toxins", headers: ["Toxin", "Action"], rows: [["Cholera toxin (A–B)", "Raises cAMP in gut cells; watery diarrhoea"], ["Diphtheria toxin", "ADP-ribosylates EF-2, stopping protein synthesis"], ["Botulinum toxin", "Blocks acetylcholine release; flaccid paralysis"], ["Tetanus toxin", "Blocks inhibitory transmitters; spastic paralysis"], ["Endotoxin (LPS, lipid A)", "Gram-negative wall; fever, septic shock"]] },
        { id: "f", type: "formula", label: "Virulence measures", expression: "LD₅₀ (ID₅₀) = dose killing (infecting) half the hosts; lower LD₅₀ = more virulent" },
      ],
      mcqs: [
        ["EASY", "Endotoxin is the", ["lipid A of Gram-negative LPS", "exotoxin of Gram-positive bacteria", "capsule polysaccharide", "flagellar protein"], "A", "Outer membrane.", "Toxins"],
        ["EASY", "Bacterial capsules mainly help pathogens", ["resist phagocytosis", "make ATP", "fix nitrogen", "form spores"], "A", "Antiphagocytic.", "Virulence"],
        ["MEDIUM", "Cholera toxin causes diarrhoea by", ["raising cAMP in intestinal cells", "blocking acetylcholine release", "inhibiting EF-2", "lysing red cells"], "A", "Activates Gs.", "Toxins"],
        ["MEDIUM", "Spastic paralysis from blocked inhibitory neurotransmission is caused by", ["tetanus toxin", "botulinum toxin", "diphtheria toxin", "cholera toxin"], "A", "Tetanospasmin.", "Toxins"],
        ["HARD", "Strain A has an LD₅₀ of 10³ cells and strain B 10⁶ cells. Strain A is", ["1000 times more virulent", "1000 times less virulent", "equally virulent", "3 times more virulent"], "A", "Lower dose kills.", "LD₅₀"],
        ["HARD", "Diphtheria toxin stops protein synthesis by", ["ADP-ribosylating elongation factor 2", "cleaving 28S rRNA", "binding the 30S subunit", "blocking tRNA charging"], "A", "A–B toxin.", "Toxins"],
      ],
    },
    "Two-component signalling systems": {
      lesson: [
        { id: "arch", type: "text", heading: "Architecture", body: "A sensor histidine kinase detects a signal and autophosphorylates a histidine using ATP, then transfers the phosphate to an aspartate on a response regulator, which usually acts as a transcription factor. Phosphatase activity resets the system. Phosphorelays add extra steps, as in Bacillus sporulation (KinA → Spo0F → Spo0B → Spo0A)." },
        { id: "ex", type: "table", caption: "Examples", headers: ["System", "Signal and response"], rows: [["EnvZ–OmpR", "Osmolarity; switches OmpF/OmpC porins"], ["PhoQ–PhoP", "Mg²⁺ and antimicrobial peptides; Salmonella virulence"], ["CheA–CheY", "Chemotaxis; CheY-P binds the flagellar motor and causes tumbling"], ["LuxN/LuxQ", "Quorum-sensing autoinducers"]] },
        { id: "tip", type: "callout", variant: "note", body: "Because histidine-kinase two-component systems are common in bacteria but rare in animals, they are attractive antibiotic targets. Chemotaxis adapts by methylation of receptors (CheR adds, CheB removes methyl groups)." },
      ],
      mcqs: [
        ["EASY", "In a two-component system, the sensor kinase phosphorylates itself on", ["histidine", "serine", "tyrosine", "aspartate"], "A", "His kinase.", "Mechanism"],
        ["EASY", "The response regulator receives the phosphate on", ["aspartate", "histidine", "lysine", "cysteine"], "A", "Asp residue.", "Mechanism"],
        ["MEDIUM", "EnvZ–OmpR controls porin expression in response to", ["osmolarity", "light", "temperature only", "oxygen only"], "A", "OmpF/OmpC.", "Examples"],
        ["MEDIUM", "Phosphorylated CheY causes bacteria to", ["tumble", "run straight indefinitely", "form spores", "lose flagella"], "A", "Changes motor direction.", "Chemotaxis"],
        ["HARD", "Adaptation of E. coli chemoreceptors to constant attractant levels uses", ["methylation by CheR and demethylation by CheB", "degradation of CheY", "loss of flagella", "repression of che genes"], "A", "Sensory memory.", "Chemotaxis"],
        ["HARD", "Two-component systems are promising antibiotic targets because they are", ["common in bacteria but rare in animals", "absent in bacteria", "identical to human kinases", "only found in viruses"], "A", "Selectivity.", "Applications"],
      ],
    },
    "Viruses: structure and classification": {
      lesson: [
        { id: "str", type: "text", heading: "Structure", body: "A virion has DNA or RNA (single- or double-stranded) in a protein capsid of capsomeres with helical, icosahedral (20 faces, 12 vertices) or complex symmetry. Enveloped viruses carry a host-derived lipid membrane with glycoprotein spikes." },
        { id: "balt", type: "table", caption: "Baltimore classes", headers: ["Class", "Genome", "Example"], rows: [["I", "dsDNA", "Herpesviruses, T4"], ["II", "ssDNA", "Parvoviruses"], ["III", "dsRNA", "Rotavirus"], ["IV", "(+)ssRNA", "Poliovirus, coronaviruses"], ["V", "(−)ssRNA", "Influenza, rabies"], ["VI", "ssRNA-RT", "HIV"], ["VII", "dsDNA-RT", "Hepatitis B virus"]] },
        { id: "phage", type: "formula", label: "Phage biology", expression: "lytic (T4) vs lysogenic (λ prophage);  PFU/mL = plaques/(volume × dilution);  fraction uninfected at MOI m = e^(−m);  burst size = phage released/infected cells" },
      ],
      mcqs: [
        ["EASY", "HIV belongs to Baltimore class", ["VI", "IV", "I", "VII"], "A", "Retrovirus.", "Classification"],
        ["EASY", "A phage that integrates into the host chromosome as a prophage is", ["lysogenic", "strictly lytic", "defective", "enveloped"], "A", "λ phage.", "Phages"],
        ["MEDIUM", "An icosahedral capsid has", ["20 faces and 12 vertices", "12 faces and 20 vertices", "8 faces", "6 faces"], "A", "Geometry.", "Structure"],
        ["MEDIUM", "Influenza virus has a genome of", ["negative-sense ssRNA", "dsDNA", "positive-sense ssRNA", "ssDNA"], "A", "Class V.", "Classification"],
        ["HARD", "At a multiplicity of infection of 2, the fraction of cells left uninfected is about", ["13.5%", "50%", "2%", "37%"], "A", "e^(−2).", "MOI"],
        ["HARD", "50 plaques from 0.1 mL of a 10⁻⁶ dilution give a titre of", ["5 × 10⁸ PFU/mL", "5 × 10⁷ PFU/mL", "5 × 10⁶ PFU/mL", "5 × 10⁹ PFU/mL"], "A", "50/(0.1 × 10⁻⁶).", "Plaque assay"],
      ],
    },
  },

  Immunology: {
    "Lymphoid organs and cells of the immune system": {
      lesson: [
        { id: "org", type: "table", caption: "Lymphoid organs", headers: ["Type", "Organs", "Role"], rows: [["Primary", "Bone marrow, thymus", "Lymphocyte development (B in marrow, T in thymus)"], ["Secondary", "Lymph nodes, spleen, MALT (Peyer's patches, tonsils)", "Meeting antigen, activation"]] },
        { id: "cells", type: "table", caption: "Immune cells", headers: ["Cell", "Function"], rows: [["Neutrophils (≈ 60% of WBCs)", "First phagocytes at infection sites"], ["Macrophages", "Phagocytosis, antigen presentation, cytokines"], ["Dendritic cells", "Professional antigen-presenting cells activating naive T cells"], ["B cells", "Antibody production"], ["CD4⁺ T helper cells", "Coordinate responses"], ["CD8⁺ cytotoxic T cells", "Kill infected cells"], ["NK cells", "Kill cells lacking MHC I"], ["Eosinophils, basophils, mast cells", "Parasites and allergy"]] },
      ],
      mcqs: [
        ["EASY", "T lymphocytes mature in the", ["thymus", "spleen", "lymph nodes", "liver"], "A", "Primary organ.", "Organs"],
        ["EASY", "The most abundant white blood cell is the", ["neutrophil", "lymphocyte", "eosinophil", "basophil"], "A", "≈ 60%.", "Cells"],
        ["MEDIUM", "The most potent activators of naive T cells are", ["dendritic cells", "neutrophils", "red blood cells", "platelets"], "A", "Professional APCs.", "Cells"],
        ["MEDIUM", "Peyer's patches are part of the", ["mucosa-associated lymphoid tissue", "thymus", "bone marrow", "spleen's red pulp only"], "A", "Gut MALT.", "Organs"],
        ["HARD", "A total WBC count of 7000/µL with 60% neutrophils gives a neutrophil count of", ["4200/µL", "2800/µL", "420/µL", "7000/µL"], "A", "0.6 × 7000.", "Counts"],
        ["HARD", "NK cells recognise target cells mainly by", ["missing or reduced MHC class I", "antigen-specific TCR", "antibody production", "complement C3b alone"], "A", "Missing-self.", "Cells"],
      ],
    },
    "Innate immunity and inflammation": {
      lesson: [
        { id: "inn", type: "text", heading: "Innate defences", body: "Barriers (skin, mucus, lysozyme, defensins) and pattern-recognition receptors detect conserved microbial molecules (PAMPs) and damage signals (DAMPs): TLR4 senses LPS, TLR3 dsRNA, TLR9 unmethylated CpG DNA; NOD-like and RIG-I-like receptors sense intracellular microbes. Phagocytes kill with a respiratory burst; type I interferons block viral replication." },
        { id: "inf", type: "text", heading: "Inflammation", body: "Cardinal signs are redness, heat, swelling, pain and loss of function. Histamine and prostaglandins dilate and leak vessels; neutrophils roll on selectins, adhere through integrins and migrate out (diapedesis). IL-1, IL-6 and TNF cause fever and the liver's acute-phase response (C-reactive protein). Inflammasomes activate caspase-1 to release IL-1β." },
      ],
      mcqs: [
        ["EASY", "Toll-like receptor 4 recognises", ["bacterial LPS", "viral dsRNA", "CpG DNA", "flagellin only"], "A", "Gram-negative.", "PRRs"],
        ["EASY", "A cardinal sign of inflammation is", ["redness", "pallor", "hypothermia", "dehydration"], "A", "Rubor.", "Inflammation"],
        ["MEDIUM", "Neutrophil rolling along endothelium is mediated by", ["selectins", "integrins only", "antibodies", "complement C9"], "A", "Weak binding.", "Extravasation"],
        ["MEDIUM", "C-reactive protein is produced mainly by the", ["liver", "spleen", "thymus", "bone marrow"], "A", "Acute-phase protein.", "Inflammation"],
        ["HARD", "Inflammasome activation leads to release of", ["IL-1β via caspase-1", "IgE via class switching", "IFN-γ by B cells", "histamine by neutrophils"], "A", "Pro-IL-1β cleavage.", "Inflammasome"],
        ["HARD", "TLR9 detects", ["unmethylated CpG DNA", "LPS", "flagellin", "lipoteichoic acid"], "A", "Endosomal.", "PRRs"],
      ],
    },
    "Cytokines and chemokines": {
      lesson: [
        { id: "th", type: "table", caption: "T-helper subsets", headers: ["Subset", "Key cytokines", "Role"], rows: [["Th1", "IFN-γ, IL-2", "Intracellular pathogens; macrophage activation"], ["Th2", "IL-4, IL-5, IL-13", "Helminths; IgE and allergy"], ["Th17", "IL-17, IL-22", "Fungi and extracellular bacteria"], ["Treg", "IL-10, TGF-β (FoxP3⁺)", "Suppression and tolerance"]] },
        { id: "oth", type: "text", heading: "Other cytokines and chemokines", body: "Type I interferons (IFN-α/β) are antiviral; TNF-α drives inflammation; IL-2 is the T-cell growth factor. Chemokines direct migration: CXCL8 (IL-8) attracts neutrophils; CCR5 and CXCR4 are HIV co-receptors. Many cytokines signal through JAK–STAT. They act pleiotropically and redundantly; an uncontrolled surge is a cytokine storm." },
        { id: "f", type: "formula", label: "Receptor occupancy", expression: "fraction bound = C/(C + K_d)" },
      ],
      mcqs: [
        ["EASY", "The main growth factor for T cells is", ["IL-2", "IL-10", "TGF-β", "IL-5"], "A", "Autocrine.", "Cytokines"],
        ["EASY", "Type I interferons are mainly", ["antiviral", "allergic mediators", "chemokines for neutrophils", "antibodies"], "A", "IFN-α/β.", "Cytokines"],
        ["MEDIUM", "Th2 cells drive responses against", ["helminths", "intracellular bacteria", "viruses only", "fungi only"], "A", "IL-4, IL-5, IL-13.", "Subsets"],
        ["MEDIUM", "The chemokine receptor used by many HIV strains as co-receptor is", ["CCR5", "CXCR1", "TLR4", "CD19"], "A", "R5 viruses.", "Chemokines"],
        ["HARD", "At a cytokine concentration of 9 × K_d, receptor occupancy is", ["90%", "50%", "10%", "99%"], "A", "9/10.", "Occupancy"],
        ["HARD", "Regulatory T cells are identified by the transcription factor", ["FoxP3", "T-bet", "GATA3", "RORγt"], "A", "Treg master regulator.", "Subsets"],
      ],
    },
    "Complement system": {
      lesson: [
        { id: "path", type: "table", caption: "Activation pathways", headers: ["Pathway", "Trigger", "C3 convertase"], rows: [["Classical", "C1q binding antigen–antibody (IgM, IgG)", "C4b2a"], ["Lectin", "Mannose-binding lectin on microbial sugars", "C4b2a"], ["Alternative", "Spontaneous C3 hydrolysis on surfaces", "C3bBb (stabilised by properdin)"]] },
        { id: "fx", type: "text", heading: "Functions and regulation", body: "C3b opsonises microbes for phagocytosis; C3a and C5a are anaphylatoxins, and C5a is strongly chemotactic; C5b–C9 forms the membrane attack complex that lyses cells. Host cells are protected by regulators: C1 inhibitor (its deficiency causes hereditary angioedema), DAF/CD55 and CD59 (their loss causes paroxysmal nocturnal haemoglobinuria)." },
      ],
      mcqs: [
        ["EASY", "The membrane attack complex is formed by", ["C5b–C9", "C1q–C4", "C3a and C5a", "factor B and D"], "A", "Terminal components.", "Functions"],
        ["EASY", "The main complement opsonin is", ["C3b", "C5a", "C9", "C1 inhibitor"], "A", "Coats microbes.", "Functions"],
        ["MEDIUM", "The classical pathway starts when C1q binds", ["antibody bound to antigen", "mannose on bacteria", "C3 hydrolysed spontaneously", "LPS directly only"], "A", "IgM/IgG.", "Pathways"],
        ["MEDIUM", "The antibody class most efficient at activating complement is", ["IgM", "IgG4", "IgE", "IgA"], "A", "Pentamer.", "Pathways"],
        ["HARD", "Deficiency of C1 inhibitor causes", ["hereditary angioedema", "PNH", "SCID", "chronic granulomatous disease"], "A", "Uncontrolled bradykinin.", "Regulation"],
        ["HARD", "The C3 convertase of the alternative pathway is", ["C3bBb", "C4b2a", "C4b2a3b", "C5b6789"], "A", "Factor B cleaved by D.", "Pathways"],
      ],
    },
    "Humoral and cell-mediated immunity": {
      lesson: [
        { id: "hum", type: "text", heading: "Humoral immunity", body: "B cells recognising antigen become plasma cells secreting antibodies. Protein (T-dependent) antigens need help from CD4⁺ T cells (CD40L–CD40 and cytokines) for class switching and affinity maturation in germinal centres; polysaccharide (T-independent) antigens give mainly IgM. Antibodies neutralise, opsonise, activate complement and mediate ADCC." },
        { id: "cmi", type: "text", heading: "Cell-mediated immunity", body: "CD8⁺ cytotoxic T cells recognise peptide–MHC I and kill infected or tumour cells with perforin and granzymes or Fas–FasL. Th1 cells activate macrophages with IFN-γ. NK cells kill antibody-coated cells through Fc receptors (ADCC)." },
        { id: "resp", type: "table", caption: "Primary versus secondary response", headers: ["Feature", "Primary", "Secondary"], rows: [["Lag", "≈ 7–10 days", "≈ 1–3 days"], ["Main antibody", "IgM", "IgG"], ["Titre and affinity", "Lower", "Higher"]] },
      ],
      mcqs: [
        ["EASY", "Antibodies are secreted by", ["plasma cells", "T helper cells", "neutrophils", "macrophages"], "A", "Differentiated B cells.", "Humoral"],
        ["EASY", "Cytotoxic T cells recognise antigen presented on", ["MHC class I", "MHC class II", "complement receptors", "Fc receptors"], "A", "CD8.", "Cell-mediated"],
        ["MEDIUM", "Class switching from IgM to IgG requires", ["T-cell help via CD40L–CD40", "only polysaccharide antigens", "complement C9", "NK cells"], "A", "T-dependent.", "Humoral"],
        ["MEDIUM", "Killing of antibody-coated cells by NK cells is", ["antibody-dependent cell-mediated cytotoxicity", "opsonisation", "neutralisation", "complement fixation"], "A", "ADCC.", "Effector functions"],
        ["HARD", "Compared with the primary response, the secondary response has", ["shorter lag and mainly IgG", "longer lag and mainly IgM", "no antibody", "lower affinity"], "A", "Memory.", "Responses"],
        ["HARD", "A serum still positive at 1:256 but negative at 1:512 has an antibody titre of", ["256", "512", "1", "128"], "A", "Last positive dilution.", "Titre"],
      ],
    },
    "Antibody structure and diversity": {
      lesson: [
        { id: "str", type: "text", heading: "Structure", body: "An antibody has two identical heavy and two identical light chains (κ or λ) joined by disulphide bonds. The Fab arms bind antigen through three complementarity-determining regions (CDRs) on each variable domain; the Fc region sets effector functions. Papain gives two Fab and one Fc; pepsin gives F(ab′)₂." },
        { id: "cls", type: "table", caption: "Classes", headers: ["Class", "Feature"], rows: [["IgG", "≈ 75% of serum Ig; crosses placenta"], ["IgA", "Dimer in secretions (milk, mucus)"], ["IgM", "Pentamer; first in primary response; valency 10"], ["IgE", "Binds mast cells; allergy and helminths"], ["IgD", "B-cell receptor on naive B cells"]] },
        { id: "div", type: "formula", label: "Diversity", expression: "combinatorial V(D)J recombination (RAG1/2) × junctional diversity (TdT) × H–L pairing, then somatic hypermutation and class switching (AID)" },
      ],
      mcqs: [
        ["EASY", "The antibody class that crosses the placenta is", ["IgG", "IgM", "IgA", "IgE"], "A", "FcRn transport.", "Classes"],
        ["EASY", "Antigen is bound by the", ["Fab region", "Fc region", "hinge only", "J chain"], "A", "Variable domains.", "Structure"],
        ["MEDIUM", "V(D)J recombination is carried out by", ["RAG1 and RAG2", "AID", "reverse transcriptase", "DNA ligase IV alone"], "A", "Recombinase.", "Diversity"],
        ["MEDIUM", "Somatic hypermutation and class switching both need", ["activation-induced cytidine deaminase", "RAG1", "TdT", "telomerase"], "A", "AID.", "Diversity"],
        ["HARD", "With 40 V, 23 D and 6 J heavy segments, the number of VDJ combinations is", ["5520", "69", "920", "240"], "A", "40 × 23 × 6.", "Combinatorics"],
        ["HARD", "Combining those with 320 light-chain VJ combinations gives about", ["1.8 × 10⁶ antibodies (before junctional diversity)", "5840 antibodies", "1.8 × 10⁹ antibodies", "320 antibodies"], "A", "5520 × 320.", "Combinatorics"],
      ],
    },
    "Polyclonal and monoclonal antibodies": {
      lesson: [
        { id: "cmp", type: "table", caption: "Comparison", headers: ["Feature", "Polyclonal", "Monoclonal"], rows: [["Source", "Many B-cell clones (antiserum)", "One clone (hybridoma or recombinant)"], ["Epitopes", "Many", "One"], ["Batch consistency", "Variable", "Uniform"]] },
        { id: "hyb", type: "text", heading: "Hybridoma technology (Köhler and Milstein, 1975)", body: "Spleen B cells from an immunised mouse are fused (PEG) with HGPRT⁻ myeloma cells. In HAT medium, aminopterin blocks de novo nucleotide synthesis; only hybrids survive, taking immortality from the myeloma and HGPRT (salvage) from the B cell. Clones are isolated by limiting dilution and screened." },
        { id: "hum", type: "callout", variant: "note", body: "To avoid human anti-mouse antibody responses, therapeutics are chimeric (-ximab, e.g. rituximab), humanised (-zumab, e.g. trastuzumab) or fully human (-umab, e.g. adalimumab)." },
      ],
      mcqs: [
        ["EASY", "Monoclonal antibodies recognise", ["a single epitope", "many epitopes", "all antigens", "only carbohydrates"], "A", "One clone.", "Comparison"],
        ["EASY", "Hybridoma technology was developed by", ["Köhler and Milstein", "Jenner and Pasteur", "Watson and Crick", "Mullis and Smith"], "A", "1975.", "History"],
        ["MEDIUM", "In HAT medium, aminopterin", ["blocks de novo nucleotide synthesis", "kills B cells directly", "fuses cells", "activates HGPRT"], "A", "Forces salvage.", "Selection"],
        ["MEDIUM", "A therapeutic antibody name ending in -zumab is", ["humanised", "fully murine", "chimeric", "fully human"], "A", "Nomenclature.", "Therapeutics"],
        ["HARD", "Seeding limiting dilution at 0.3 cells per well gives wells with at least one cell at a fraction of about", ["26%", "30%", "74%", "3%"], "A", "1 − e^(−0.3).", "Limiting dilution"],
        ["HARD", "Of wells with cells at that seeding, the fraction with exactly one cell is about", ["86%", "26%", "50%", "99%"], "A", "0.3e^(−0.3)/0.259.", "Limiting dilution"],
      ],
    },
    "T-cell and B-cell development": {
      lesson: [
        { id: "t", type: "text", heading: "T-cell development (thymus)", body: "Progenitors from bone marrow enter the thymus as double-negative (CD4⁻CD8⁻) cells, rearrange TCR β then α, and become double-positive (CD4⁺CD8⁺). Positive selection in the cortex keeps cells that recognise self-MHC (MHC I → CD8, MHC II → CD4); negative selection in the medulla, helped by AIRE, removes strongly self-reactive cells. Only about 2–5% survive." },
        { id: "b", type: "text", heading: "B-cell development (bone marrow)", body: "Pro-B cells rearrange heavy-chain genes; pre-B cells express a pre-BCR with a surrogate light chain; immature B cells express IgM after light-chain rearrangement and undergo negative selection or receptor editing; mature naive B cells carry IgM and IgD and move to secondary organs. Allelic exclusion ensures one specificity per cell." },
      ],
      mcqs: [
        ["EASY", "B cells develop mainly in the", ["bone marrow", "thymus", "spleen only", "liver in adults"], "A", "Primary organ.", "B cells"],
        ["EASY", "Thymocytes that express both CD4 and CD8 are", ["double-positive", "double-negative", "single-positive", "mature effector"], "A", "Stage.", "T cells"],
        ["MEDIUM", "Positive selection in the thymus keeps T cells that", ["recognise self-MHC", "react strongly to self-antigen", "lack a TCR", "express no CD4 or CD8"], "A", "MHC restriction.", "T cells"],
        ["MEDIUM", "AIRE promotes", ["expression of tissue-specific self-antigens in the thymus", "class switching", "V(D)J recombination", "antibody secretion"], "A", "Central tolerance.", "Tolerance"],
        ["HARD", "If 5 × 10⁷ thymocytes are produced daily and 2% survive selection, the daily output is", ["10⁶ cells", "10⁵ cells", "10⁷ cells", "2.5 × 10⁶ cells"], "A", "5 × 10⁷ × 0.02.", "Selection"],
        ["HARD", "Expression of only one heavy-chain allele per B cell is called", ["allelic exclusion", "isotype switching", "receptor editing", "somatic hypermutation"], "A", "One specificity.", "B cells"],
      ],
    },
    "MHC and antigen presentation": {
      lesson: [
        { id: "cmp", type: "table", caption: "MHC classes", headers: ["Feature", "Class I", "Class II"], rows: [["Expressed on", "All nucleated cells", "APCs (dendritic cells, macrophages, B cells)"], ["Structure", "α chain + β₂-microglobulin", "α + β chains"], ["Peptide", "8–10 amino acids, cytosolic", "13–25 amino acids, endosomal"], ["Pathway", "Proteasome → TAP → ER", "Endosome; invariant chain, CLIP, HLA-DM"], ["T cell", "CD8⁺", "CD4⁺"]] },
        { id: "hla", type: "text", heading: "Human HLA", body: "HLA genes lie on chromosome 6: class I HLA-A, -B, -C and class II HLA-DP, -DQ, -DR. They are highly polymorphic and co-dominantly expressed and are inherited as haplotypes. Dendritic cells can cross-present exogenous antigens on MHC I. T cells recognise antigen only with self-MHC (MHC restriction, Zinkernagel and Doherty)." },
      ],
      mcqs: [
        ["EASY", "MHC class I molecules present peptides to", ["CD8⁺ T cells", "CD4⁺ T cells", "B cells", "neutrophils"], "A", "Cytotoxic T cells.", "Classes"],
        ["EASY", "Human MHC genes are located on chromosome", ["6", "1", "12", "X"], "A", "HLA complex.", "HLA"],
        ["MEDIUM", "Peptides for MHC class I are transported into the ER by", ["TAP", "the invariant chain", "HLA-DM", "clathrin"], "A", "Transporter.", "Pathways"],
        ["MEDIUM", "Presentation of an exogenous antigen on MHC I by dendritic cells is", ["cross-presentation", "MHC restriction", "positive selection", "class switching"], "A", "Activates CD8⁺ T cells.", "Pathways"],
        ["HARD", "The chance that two siblings share both HLA haplotypes is", ["1/4", "1/2", "1/8", "1"], "A", "Each inherits one of two from each parent.", "Inheritance"],
        ["HARD", "A person heterozygous at HLA-A, -B and -C expresses distinct class I types numbering", ["6", "3", "12", "2"], "A", "Two alleles × three loci.", "HLA"],
      ],
    },
    "Immunological memory and vaccines": {
      lesson: [
        { id: "types", type: "table", caption: "Vaccine types", headers: ["Type", "Examples"], rows: [["Live attenuated", "MMR, BCG, oral polio"], ["Inactivated", "Injected polio (IPV), rabies"], ["Subunit / recombinant", "Hepatitis B surface antigen"], ["Toxoid", "Tetanus, diphtheria"], ["Conjugate", "Hib, pneumococcal (polysaccharide linked to protein for T-cell help)"], ["mRNA and viral vector", "COVID-19 vaccines"]] },
        { id: "mem", type: "text", heading: "Memory and immunity", body: "Memory B and T cells give faster, stronger, higher-affinity secondary responses. Active immunity comes from infection or vaccination; passive immunity from transferred antibodies (maternal IgG, antitoxins) is immediate but short-lived. Adjuvants such as alum boost responses. Vaccinating enough people gives herd immunity." },
        { id: "f", type: "formula", label: "Vaccine efficacy", expression: "VE = 1 − (attack rate in vaccinated/attack rate in unvaccinated)" },
      ],
      mcqs: [
        ["EASY", "BCG is a", ["live attenuated vaccine", "toxoid", "mRNA vaccine", "inactivated vaccine"], "A", "Mycobacterium bovis.", "Types"],
        ["EASY", "Tetanus vaccine is a", ["toxoid", "live attenuated vaccine", "conjugate vaccine", "viral vector vaccine"], "A", "Inactivated toxin.", "Types"],
        ["MEDIUM", "Conjugate vaccines link polysaccharides to proteins to", ["recruit T-cell help and memory", "make them live", "remove adjuvants", "avoid antibodies"], "A", "T-dependent response.", "Conjugate"],
        ["MEDIUM", "Maternal IgG protecting a newborn is an example of", ["natural passive immunity", "natural active immunity", "artificial active immunity", "innate immunity"], "A", "Transferred antibody.", "Immunity"],
        ["HARD", "Attack rates of 2% in vaccinated and 10% in unvaccinated people give a vaccine efficacy of", ["80%", "20%", "8%", "98%"], "A", "1 − 0.2.", "Efficacy"],
        ["HARD", "A common adjuvant in human vaccines is", ["aluminium salts (alum)", "sodium chloride", "glucose", "ethanol"], "A", "Depot and innate activation.", "Adjuvants"],
      ],
    },
    "Tolerance, autoimmunity and immunodeficiency": {
      lesson: [
        { id: "tol", type: "text", heading: "Tolerance", body: "Central tolerance deletes strongly self-reactive lymphocytes in the thymus and bone marrow. Peripheral tolerance relies on anergy (signal without co-stimulation), regulatory T cells (FoxP3) and deletion. Failure leads to autoimmunity, favoured by certain HLA types (HLA-B27 with ankylosing spondylitis) and molecular mimicry (rheumatic fever after streptococcal infection)." },
        { id: "auto", type: "table", caption: "Autoimmune and immunodeficiency diseases", headers: ["Disease", "Mechanism"], rows: [["Type 1 diabetes", "T cells destroy β cells"], ["Graves' disease", "Stimulating anti-TSH-receptor antibodies"], ["Myasthenia gravis", "Anti-acetylcholine-receptor antibodies"], ["SLE", "Anti-dsDNA immune complexes"], ["SCID", "Absent T and B function (ADA deficiency, IL2RG)"], ["X-linked agammaglobulinaemia", "BTK defect; no B cells"], ["DiGeorge syndrome", "Thymic aplasia"], ["AIDS", "HIV depletes CD4⁺ T cells (< 200/µL)"]] },
      ],
      mcqs: [
        ["EASY", "Antibodies that stimulate the TSH receptor cause", ["Graves' disease", "Hashimoto's thyroiditis", "type 1 diabetes", "myasthenia gravis"], "A", "Hyperthyroidism.", "Autoimmunity"],
        ["EASY", "AIDS is defined in part by a CD4⁺ count below", ["200 cells/µL", "2000 cells/µL", "800 cells/µL", "20 cells/µL"], "A", "Clinical threshold.", "Immunodeficiency"],
        ["MEDIUM", "Bruton's X-linked agammaglobulinaemia results from a defect in", ["BTK", "ADA", "RAG1", "FoxP3"], "A", "B-cell signalling.", "Immunodeficiency"],
        ["MEDIUM", "Rheumatic fever after streptococcal infection illustrates", ["molecular mimicry", "allelic exclusion", "class switching", "anergy"], "A", "Cross-reactive antibodies.", "Autoimmunity"],
        ["HARD", "A CD4⁺ count falling from 1000 to 200 cells/µL at 50 cells/µL per year takes", ["16 years", "20 years", "4 years", "8 years"], "A", "800/50.", "HIV"],
        ["HARD", "Anergy of a T cell results when it receives", ["antigen signal without co-stimulation", "strong co-stimulation", "IL-2 alone", "complement attack"], "A", "Signal 1 without signal 2.", "Tolerance"],
      ],
    },
    "Hypersensitivity and graft rejection": {
      lesson: [
        { id: "gc", type: "table", caption: "Gell and Coombs types", headers: ["Type", "Mechanism", "Examples"], rows: [["I (immediate)", "IgE on mast cells; histamine", "Anaphylaxis, hay fever, asthma"], ["II (cytotoxic)", "IgG/IgM against cell-surface antigens", "Transfusion reactions, haemolytic disease of the newborn"], ["III (immune complex)", "Deposited antigen–antibody complexes", "Serum sickness, Arthus reaction, lupus nephritis"], ["IV (delayed)", "T cells and macrophages, 48–72 h", "Tuberculin test, contact dermatitis"]] },
        { id: "gr", type: "text", heading: "Graft rejection", body: "Hyperacute rejection (minutes) is caused by preformed antibodies (ABO mismatch); acute rejection (days to weeks) by T cells; chronic rejection (months to years) by vascular injury. In graft-versus-host disease, donor T cells in a bone-marrow graft attack the recipient. Calcineurin inhibitors (cyclosporine, tacrolimus) block T-cell activation. Anti-D immunoglobulin prevents Rh sensitisation." },
      ],
      mcqs: [
        ["EASY", "Anaphylaxis is a type", ["I hypersensitivity", "II hypersensitivity", "III hypersensitivity", "IV hypersensitivity"], "A", "IgE-mediated.", "Types"],
        ["EASY", "The tuberculin (Mantoux) test is read after about", ["48–72 hours", "15 minutes", "1 week", "6 hours"], "A", "Delayed type IV.", "Type IV"],
        ["MEDIUM", "Haemolytic disease of the newborn from Rh incompatibility is type", ["II", "I", "III", "IV"], "A", "Antibody against red cells.", "Type II"],
        ["MEDIUM", "Rejection within minutes caused by preformed antibodies is", ["hyperacute rejection", "acute rejection", "chronic rejection", "GVHD"], "A", "ABO mismatch.", "Rejection"],
        ["HARD", "Graft-versus-host disease is caused by", ["donor T cells attacking the recipient", "recipient antibodies attacking the graft", "complement deficiency", "IgE on mast cells"], "A", "Bone marrow transplants.", "GVHD"],
        ["HARD", "Cyclosporine suppresses rejection by inhibiting", ["calcineurin in T cells", "B-cell class switching only", "complement C3", "mast-cell degranulation"], "A", "Blocks NFAT and IL-2.", "Immunosuppression"],
      ],
    },
  },
};
