// CY · Bioinorganic, Solid State, Instrumental Methods, General Organic, Stereochemistry and Reaction Mechanism topics
// not shared with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as
// in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_STRUCTURE: Record<string, Record<string, TopicContent>> = {
  "Bioinorganic Chemistry": {
    "Oxygen binding and transport: haemoglobin and myoglobin": {
      lesson: [
        { id: "hb", type: "text", heading: "Haemoglobin and myoglobin", body: "Both use heme Fe(II). Deoxy Fe(II) is high spin and sits out of the porphyrin plane; on O₂ binding it becomes low spin, moves into the plane and pulls the proximal histidine (Perutz trigger), switching haemoglobin's four subunits from T to R state. Myoglobin (monomer) binds O₂ hyperbolically with P₅₀ ≈ 2.8 Torr; haemoglobin binds cooperatively (sigmoidal, P₅₀ ≈ 26 Torr, Hill n ≈ 2.8). CO binds about 200 times more strongly than O₂." },
        { id: "hill", type: "formula", label: "Hill equation", expression: "Y = (p/P₅₀)ⁿ/[1 + (p/P₅₀)ⁿ]" },
        { id: "oth", type: "callout", variant: "note", body: "Other carriers: hemocyanin (dicopper, blue when oxygenated, arthropods and molluscs) and hemerythrin (non-heme diiron, marine worms). Lower pH and higher CO₂ reduce Hb's O₂ affinity (Bohr effect)." },
      ],
      mcqs: [
        ["EASY", "Haemoglobin's O₂ binding curve is", ["sigmoidal (cooperative)", "hyperbolic", "linear", "step-like"], "A", "Four subunits.", "Cooperativity"],
        ["EASY", "Hemocyanin carries oxygen using", ["copper", "iron in heme", "magnesium", "zinc"], "A", "Dicopper site.", "Other carriers"],
        ["MEDIUM", "On binding O₂, the heme iron", ["becomes low spin and moves into the porphyrin plane", "becomes high spin and moves out of plane", "is oxidised to Fe(IV)", "is released"], "A", "Perutz trigger.", "Mechanism"],
        ["MEDIUM", "Lower pH reducing haemoglobin's oxygen affinity is the", ["Bohr effect", "Haldane effect only", "Hill effect", "Jahn–Teller effect"], "A", "Release in tissues.", "Regulation"],
        ["HARD", "With P₅₀ = 26 Torr and n = 2.8, haemoglobin at 40 Torr is saturated to about", ["77%", "98%", "60%", "94%"], "A", "(40/26)^2.8 ≈ 3.34.", "Hill equation"],
        ["HARD", "Myoglobin (P₅₀ = 2.8 Torr, n = 1) at 40 Torr is saturated to about", ["93%", "77%", "50%", "99.9%"], "A", "40/42.8.", "Hill equation"],
      ],
    },
    "Electron-transfer proteins: cytochromes and iron–sulfur proteins": {
      lesson: [
        { id: "tab", type: "table", caption: "Electron carriers", headers: ["Protein", "Centre", "Couple"], rows: [["Cytochromes", "Heme Fe", "Fe(III)/Fe(II)"], ["Rubredoxin", "Fe(SCys)₄", "Fe(III)/Fe(II)"], ["Ferredoxins", "[2Fe–2S], [4Fe–4S]", "One-electron couples"], ["HiPIP", "[4Fe–4S]", "Higher potential state"], ["Blue copper (plastocyanin, azurin)", "Distorted tetrahedral Cu", "Cu(II)/Cu(I); intense S→Cu LMCT near 600 nm"]] },
        { id: "txt", type: "text", heading: "Tuning and rates", body: "Protein environments tune reduction potentials over more than a volt. Blue copper sites have geometries between the preferences of Cu(I) and Cu(II) (entatic state), minimising reorganisation energy and speeding electron transfer as Marcus theory predicts." },
        { id: "f", type: "formula", label: "Free energy of electron transfer", expression: "ΔG = −nFΔE" },
      ],
      mcqs: [
        ["EASY", "Cytochromes transfer electrons using", ["heme iron", "copper only", "magnesium", "zinc"], "A", "Fe(III)/Fe(II).", "Carriers"],
        ["EASY", "Ferredoxins contain", ["iron–sulfur clusters", "heme", "molybdenum", "cobalt"], "A", "Fe–S.", "Carriers"],
        ["MEDIUM", "The intense blue colour of plastocyanin comes from", ["S(Cys) → Cu(II) charge transfer", "d–d transitions", "heme absorption", "π–π* of tyrosine"], "A", "LMCT.", "Blue copper"],
        ["MEDIUM", "The entatic state of blue copper proteins lowers", ["reorganisation energy", "reduction potential to zero", "protein stability", "oxygen affinity"], "A", "Rack mechanism.", "Blue copper"],
        ["HARD", "Two-electron transfer across a 1.1 V difference releases about", ["212 kJ/mol", "106 kJ/mol", "424 kJ/mol", "21 kJ/mol"], "A", "2 × 96 485 × 1.1.", "Energetics"],
        ["HARD", "Rubredoxin's active site is", ["a single Fe bound to four cysteines", "a [4Fe–4S] cube", "heme", "a dicopper centre"], "A", "Simplest Fe–S protein.", "Carriers"],
      ],
    },
    "Nitrogen fixation and nitrogenase": {
      lesson: [
        { id: "enz", type: "text", heading: "Nitrogenase", body: "Nitrogenase consists of the Fe protein (reductase, binds ATP) and the MoFe protein containing the FeMo-cofactor (MoFe₇S₉C with homocitrate), where N₂ is reduced. Vanadium and iron-only variants exist. The enzyme is destroyed by O₂, so legume root nodules use leghaemoglobin to buffer oxygen." },
        { id: "eq", type: "formula", label: "Stoichiometry", expression: "N₂ + 8H⁺ + 8e⁻ + 16ATP → 2NH₃ + H₂ + 16ADP + 16Pᵢ" },
      ],
      mcqs: [
        ["EASY", "The FeMo-cofactor of nitrogenase contains", ["molybdenum and iron", "copper and zinc", "cobalt", "magnesium only"], "A", "MoFe₇S₉C.", "Structure"],
        ["EASY", "Nitrogenase is inactivated by", ["oxygen", "nitrogen", "water", "ATP"], "A", "O₂-sensitive.", "Properties"],
        ["MEDIUM", "In root nodules, oxygen is buffered by", ["leghaemoglobin", "chlorophyll", "ferredoxin", "cytochrome P450"], "A", "Protects nitrogenase.", "Physiology"],
        ["MEDIUM", "Besides NH₃, nitrogenase obligately produces", ["H₂", "O₂", "NO", "N₂O"], "A", "Stoichiometry.", "Stoichiometry"],
        ["HARD", "ATP consumed per NH₃ formed is", ["8", "16", "4", "2"], "A", "16 ATP for 2 NH₃.", "Stoichiometry"],
        ["HARD", "Electrons required per N₂ reduced (including H₂ evolution) number", ["8", "6", "2", "16"], "A", "Equation.", "Stoichiometry"],
      ],
    },
    "Metalloenzymes of Mg, Mo, Fe, Co, Cu and Zn": {
      lesson: [
        { id: "tab", type: "table", caption: "Metalloenzymes", headers: ["Metal", "Examples", "Role"], rows: [["Mg", "Kinases (Mg–ATP), Rubisco, chlorophyll", "Phosphoryl transfer, CO₂ fixation"], ["Mo", "Xanthine oxidase, sulfite oxidase, nitrate reductase", "Oxygen-atom transfer"], ["Fe", "Cytochrome P450, catalase, methane monooxygenase", "O₂ activation, hydroxylation"], ["Co", "Vitamin B₁₂ enzymes", "Methyl transfer, radical rearrangements (Co–C bond)"], ["Cu", "Cytochrome c oxidase, tyrosinase, Cu/Zn SOD", "O₂ reduction, superoxide dismutation"], ["Zn", "Carbonic anhydrase, carboxypeptidase, alcohol dehydrogenase", "Lewis acid; activates water"]] },
        { id: "ca", type: "callout", variant: "note", body: "In carbonic anhydrase, Zn²⁺ lowers the pKa of bound water to about 7, producing Zn–OH⁻ that attacks CO₂; k_cat ≈ 10⁶ s⁻¹, among the fastest enzymes." },
      ],
      mcqs: [
        ["EASY", "Vitamin B₁₂ contains", ["cobalt", "iron", "zinc", "copper"], "A", "Corrin ring.", "Co"],
        ["EASY", "Carbonic anhydrase contains", ["zinc", "molybdenum", "magnesium", "nickel"], "A", "Zn–OH⁻.", "Zn"],
        ["MEDIUM", "Cytochrome P450 enzymes catalyse", ["hydroxylation of C–H bonds", "phosphoryl transfer", "methyl transfer", "CO₂ hydration"], "A", "Fe-oxo.", "Fe"],
        ["MEDIUM", "Xanthine oxidase uses molybdenum for", ["oxygen-atom transfer", "electron storage only", "proton pumping", "DNA binding"], "A", "Mo cofactor.", "Mo"],
        ["HARD", "Zn²⁺ in carbonic anhydrase lowers the pKa of bound water to about", ["7", "15.7", "3", "11"], "A", "Lewis acid activation.", "Zn"],
        ["HARD", "Superoxide dismutase in the cytosol of eukaryotes uses", ["copper and zinc", "only iron", "molybdenum", "cobalt"], "A", "Cu/Zn SOD.", "Cu"],
      ],
    },
  },

  "Solid State Chemistry": {
    "Close packing and ionic structures: AX, AX₂, ABX₃ and spinels": {
      lesson: [
        { id: "cp", type: "text", heading: "Close packing and holes", body: "ccp and hcp both fill 74% of space. n packed spheres create n octahedral and 2n tetrahedral holes. Radius ratio r₊/r₋ suggests coordination: 0.225–0.414 tetrahedral, 0.414–0.732 octahedral, > 0.732 cubic." },
        { id: "str", type: "table", caption: "Structure types", headers: ["Type", "Coordination", "Example"], rows: [["Rock salt AX", "6 : 6 (Z = 4)", "NaCl"], ["Caesium chloride AX", "8 : 8 (Z = 1)", "CsCl"], ["Zinc blende AX", "4 : 4", "ZnS"], ["Fluorite AX₂", "8 : 4", "CaF₂"], ["Rutile AX₂", "6 : 3", "TiO₂"], ["Perovskite ABX₃", "B 6, A 12", "CaTiO₃, BaTiO₃"], ["Spinel AB₂O₄", "Normal: A tetrahedral; inverse: B in tetrahedral sites", "MgAl₂O₄; Fe₃O₄ (inverse)"]] },
        { id: "d", type: "formula", label: "Density", expression: "ρ = ZM/(N_Aa³)" },
      ],
      mcqs: [
        ["EASY", "The coordination numbers in NaCl are", ["6 : 6", "8 : 8", "4 : 4", "8 : 4"], "A", "Rock salt.", "Structure types"],
        ["EASY", "Magnetite Fe₃O₄ has the", ["inverse spinel structure", "normal spinel structure", "perovskite structure", "rutile structure"], "A", "Fe³⁺ in tetrahedral sites.", "Spinels"],
        ["MEDIUM", "A radius ratio of 0.56 (Na⁺/Cl⁻) predicts coordination", ["6", "4", "8", "12"], "A", "0.414–0.732.", "Radius ratio"],
        ["MEDIUM", "In perovskite ABX₃, the B cation is", ["octahedrally coordinated", "tetrahedral", "12-coordinate", "linear"], "A", "BX₆ octahedra.", "Perovskite"],
        ["HARD", "NaCl with a = 5.64 Å has density about", ["2.16 g/cm³", "1.08 g/cm³", "4.32 g/cm³", "0.54 g/cm³"], "A", "4 × 58.44/(N_Aa³).", "Density"],
        ["HARD", "CsCl (r₊/r₋ ≈ 0.92) adopts coordination", ["8 : 8", "6 : 6", "4 : 4", "12 : 12"], "A", "Cubic holes.", "Radius ratio"],
      ],
    },
    "Crystal defects and non-stoichiometry": {
      lesson: [
        { id: "pt", type: "table", caption: "Point defects", headers: ["Defect", "Description", "Examples"], rows: [["Schottky", "Cation–anion vacancy pairs; density decreases", "NaCl, KCl"], ["Frenkel", "Ion moves to an interstitial site; density unchanged", "AgCl, AgBr"], ["F-centre", "Electron trapped in an anion vacancy; colour", "Heated NaCl in Na vapour (yellow)"]] },
        { id: "f", type: "formula", label: "Equilibrium concentration", expression: "Schottky n ≈ N e^(−E_s/2kT);  Frenkel n ≈ √(NN_i) e^(−E_F/2kT)" },
        { id: "ns", type: "text", heading: "Non-stoichiometry", body: "Mixed valence allows compositions like Fe₁₋ₓO (wüstite, Fe vacancies balanced by Fe³⁺, p-type) and ZnO₁₋ₓ (excess Zn, n-type). Line defects (dislocations) govern plasticity." },
      ],
      mcqs: [
        ["EASY", "Frenkel defects are common in", ["AgCl and AgBr", "NaCl", "CsCl", "diamond"], "A", "Small mobile cation.", "Point defects"],
        ["EASY", "Schottky defects make a crystal's density", ["decrease", "increase", "unchanged", "double"], "A", "Missing ions.", "Point defects"],
        ["MEDIUM", "An electron trapped in an anion vacancy is an", ["F-centre", "interstitial", "dislocation", "grain boundary"], "A", "Farbe.", "Colour centres"],
        ["MEDIUM", "Fe₁₋ₓO behaves as", ["a p-type semiconductor", "an n-type semiconductor", "an insulator", "a superconductor"], "A", "Holes from Fe³⁺.", "Non-stoichiometry"],
        ["HARD", "With E_s = 2 eV at 1000 K, the Schottky defect fraction is about", ["9 × 10⁻⁶", "9 × 10⁻³", "9 × 10⁻¹¹", "0.1"], "A", "e^(−1/(2 × 0.0862)).", "Equilibrium"],
        ["HARD", "Heating ZnO in zinc vapour gives ZnO₁₋ₓ that is", ["n-type", "p-type", "insulating", "ferromagnetic"], "A", "Excess electrons.", "Non-stoichiometry"],
      ],
    },
    Zeolites: {
      lesson: [
        { id: "str", type: "text", heading: "Structure", body: "Zeolites are crystalline aluminosilicates built from corner-sharing SiO₄ and AlO₄ tetrahedra enclosing cages and channels of molecular size. Each Al introduces one negative framework charge balanced by exchangeable cations: Mₓ/ₙ[(AlO₂)ₓ(SiO₂)ᵧ]·zH₂O. Löwenstein's rule forbids Al–O–Al links, so Si/Al ≥ 1." },
        { id: "use", type: "table", caption: "Applications", headers: ["Use", "Basis"], rows: [["Water softening, detergents", "Cation exchange (zeolite A)"], ["Molecular sieves (3A, 4A, 5A)", "Pore size selectivity, drying"], ["Catalytic cracking, xylene isomerisation", "Brønsted acid sites, shape selectivity (H-ZSM-5)"]] },
      ],
      mcqs: [
        ["EASY", "Zeolites are", ["crystalline aluminosilicates", "organic polymers", "metal alloys", "glasses"], "A", "Framework silicates.", "Structure"],
        ["EASY", "Zeolites soften water by", ["ion exchange", "distillation", "oxidation", "precipitation of silica"], "A", "Na⁺ for Ca²⁺.", "Applications"],
        ["MEDIUM", "Löwenstein's rule forbids", ["Al–O–Al linkages", "Si–O–Si linkages", "Si–O–Al linkages", "any oxygen bridge"], "A", "Si/Al ≥ 1.", "Structure"],
        ["MEDIUM", "H-ZSM-5 favours para-xylene formation due to", ["shape selectivity", "high Al content", "basicity", "magnetism"], "A", "Channel size.", "Catalysis"],
        ["HARD", "A zeolite unit with 12 Al atoms needs, with Na⁺, counter-cations numbering", ["12", "6", "24", "4"], "A", "One per Al.", "Charge balance"],
        ["HARD", "Zeolite A has an Si/Al ratio of", ["1", "2", "5", "∞"], "A", "Löwenstein limit.", "Structure"],
      ],
    },
  },

  "Instrumental Methods of Analysis": {
    "Atomic absorption spectroscopy": {
      lesson: [
        { id: "pr", type: "text", heading: "Principle", body: "Ground-state atoms produced in a flame (air–acetylene ≈ 2300 °C; N₂O–acetylene ≈ 2700 °C for refractory elements) or graphite furnace (ppb sensitivity) absorb element-specific lines from a hollow-cathode lamp. Absorbance follows Beer–Lambert and is calibrated with standards. Since almost all atoms are in the ground state, AAS is less temperature sensitive than emission." },
        { id: "int", type: "table", caption: "Interferences", headers: ["Type", "Remedy"], rows: [["Chemical (phosphate with Ca)", "Releasing agent (La, Sr) or hotter flame"], ["Ionisation", "Ionisation suppressor (K or Cs)"], ["Spectral/background", "Deuterium or Zeeman background correction"]] },
      ],
      mcqs: [
        ["EASY", "The light source in AAS is usually a", ["hollow-cathode lamp", "tungsten lamp", "laser diode", "deuterium lamp only"], "A", "Element-specific lines.", "Instrument"],
        ["EASY", "Graphite furnace AAS compared with flame AAS is", ["more sensitive", "less sensitive", "unable to measure metals", "identical"], "A", "Longer residence.", "Atomisers"],
        ["MEDIUM", "Phosphate interference in Ca determination is overcome by adding", ["lanthanum", "potassium", "sodium", "phosphate"], "A", "Releasing agent.", "Interferences"],
        ["MEDIUM", "Potassium is added in Na determinations to suppress", ["ionisation", "chemical interference", "background", "scattering"], "A", "Ionisation suppressor.", "Interferences"],
        ["HARD", "At 2500 K, the fraction of Na atoms in the 3p state (2.1 eV, g ratio 2) is about", ["1 × 10⁻⁴", "1 × 10⁻²", "0.5", "1 × 10⁻⁸"], "A", "2e^(−2.1/0.215).", "Boltzmann"],
        ["HARD", "A calibration slope of 0.2 absorbance per ppm and sample absorbance 0.5 give", ["2.5 ppm", "0.1 ppm", "10 ppm", "0.4 ppm"], "A", "0.5/0.2.", "Calibration"],
      ],
    },
    "Cyclic voltammetry and ion-selective electrodes": {
      lesson: [
        { id: "cv", type: "formula", label: "Reversible cyclic voltammetry (25 °C)", expression: "ΔE_p = E_pa − E_pc ≈ 59/n mV;  E½ = (E_pa + E_pc)/2;  i_pa/i_pc ≈ 1;  Randles–Sevcik i_p = 2.69 × 10⁵ n^(3/2)AD^(1/2)Cv^(1/2)" },
        { id: "ise", type: "text", heading: "Ion-selective electrodes", body: "ISEs (glass pH electrode, LaF₃ fluoride electrode, PVC membrane electrodes) respond with a Nernstian slope of 59.2/z mV per decade of activity. Interfering ions are described by Nikolsky–Eisenman selectivity coefficients." },
      ],
      mcqs: [
        ["EASY", "A reversible one-electron couple gives a peak separation of about", ["59 mV", "118 mV", "30 mV", "0 mV"], "A", "Nernstian.", "CV"],
        ["EASY", "The fluoride ion-selective electrode uses a membrane of", ["LaF₃", "glass", "AgCl", "Pt"], "A", "Crystal membrane.", "ISE"],
        ["MEDIUM", "In reversible CV, peak current scales with scan rate v as", ["v^(1/2)", "v", "v²", "independent of v"], "A", "Diffusion control.", "CV"],
        ["MEDIUM", "A Ca²⁺ electrode ideally has a slope of", ["29.6 mV/decade", "59.2 mV/decade", "118 mV/decade", "14.8 mV/decade"], "A", "z = 2.", "ISE"],
        ["HARD", "With E_pa = 0.25 V and E_pc = 0.19 V, E½ is", ["0.22 V", "0.06 V", "0.44 V", "0.19 V"], "A", "Average.", "CV"],
        ["HARD", "Quadrupling the scan rate in reversible CV multiplies the peak current by", ["2", "4", "16", "1"], "A", "√4.", "CV"],
      ],
    },
    "Thermal analysis: TGA, DTA and DSC": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Measures", "Uses"], rows: [["TGA", "Mass versus temperature", "Dehydration, decomposition, composition"], ["DTA", "Temperature difference from a reference", "Transitions (endo/exo)"], ["DSC", "Heat flow difference", "Enthalpies, melting, glass transition, purity"]] },
        { id: "ex", type: "text", heading: "Calcium oxalate monohydrate", body: "CaC₂O₄·H₂O (146.1 g/mol) loses H₂O (≈ 12.3%), then CO to form CaCO₃ (≈ 19.2%), then CO₂ to form CaO (≈ 30.1%), leaving ≈ 38.4% of the original mass — a standard TGA calibration." },
      ],
      mcqs: [
        ["EASY", "TGA measures", ["mass change with temperature", "heat flow", "volume", "colour"], "A", "Thermobalance.", "Techniques"],
        ["EASY", "A glass transition appears in DSC as a", ["step in the baseline", "sharp peak", "mass loss", "no signal"], "A", "C_p change.", "DSC"],
        ["MEDIUM", "Melting appears in DSC as an", ["endothermic peak", "exothermic peak", "mass gain", "baseline drift only"], "A", "Absorbs heat.", "DSC"],
        ["MEDIUM", "Dehydration of CuSO₄·5H₂O to CuSO₄ loses mass of about", ["36%", "18%", "50%", "7%"], "A", "90/249.7.", "TGA"],
        ["HARD", "The first TGA step of CaC₂O₄·H₂O (loss of water) is about", ["12.3%", "19.2%", "30.1%", "38.4%"], "A", "18/146.1.", "TGA"],
        ["HARD", "The final residue (CaO) from CaC₂O₄·H₂O is about what percentage of the starting mass?", ["38.4%", "68.5%", "56%", "12.3%"], "A", "56.08/146.1.", "TGA"],
      ],
    },
  },

  "General Concepts": {
    "Acidity and basicity of organic compounds": {
      lesson: [
        { id: "pka", type: "table", caption: "Representative pKa values", headers: ["Acid", "pKa"], rows: [["CF₃COOH", "0.5"], ["CH₃COOH", "4.76"], ["Phenol", "10"], ["Water", "15.7"], ["Ethanol", "16"], ["Acetone (α-H)", "19–20"], ["Ethyne", "25"], ["NH₃", "38"], ["Methane", "≈ 50"]] },
        { id: "fac", type: "text", heading: "Factors", body: "Acidity rises with conjugate-base stability: electronegativity, resonance (carboxylate, phenoxide), electron-withdrawing inductive effects (ClCH₂COOH pKa 2.86), s character and aromaticity. Amine basicity: alkylamines > NH₃ > pyridine (pKaH 5.2) > aniline (4.6) ≫ pyrrole and amides, whose lone pairs are delocalised." },
      ],
      mcqs: [
        ["EASY", "The strongest acid among these is", ["trifluoroacetic acid", "acetic acid", "phenol", "ethanol"], "A", "Inductive effect.", "Acidity"],
        ["EASY", "Pyrrole is a very weak base because its nitrogen lone pair is", ["part of the aromatic sextet", "absent", "in an sp³ orbital", "protonated"], "A", "Aromaticity.", "Basicity"],
        ["MEDIUM", "Phenol is more acidic than ethanol because phenoxide is", ["resonance stabilised", "less solvated", "larger", "aromatic only in phenol"], "A", "Delocalisation.", "Acidity"],
        ["MEDIUM", "Aniline is a weaker base than cyclohexylamine because", ["its lone pair is delocalised into the ring", "it is larger", "it is aromatic at N", "it has no lone pair"], "A", "Resonance.", "Basicity"],
        ["HARD", "Chloroacetic acid (pKa 2.86) is stronger than acetic acid (4.76) by a factor of about", ["79", "1.9", "19", "790"], "A", "10^1.9.", "Acidity"],
        ["HARD", "Ordering C–H acidity correctly:", ["ethyne > acetone > methane", "methane > acetone > ethyne", "acetone > methane > ethyne", "all equal"], "A", "25, 20, 50.", "Acidity"],
      ],
    },
    Aromaticity: {
      lesson: [
        { id: "rule", type: "text", heading: "Hückel's rule", body: "Cyclic, planar, fully conjugated systems with 4n + 2 π electrons are aromatic (benzene, cyclopentadienyl anion, tropylium cation, pyridine, pyrrole, furan, [18]annulene); those with 4n are antiaromatic (cyclobutadiene). Cyclooctatetraene avoids antiaromaticity by adopting a tub shape (non-aromatic)." },
        { id: "ev", type: "formula", label: "Evidence", expression: "resonance energy from hydrogenation: 3 × 120 − 208 ≈ 152 kJ/mol for benzene;  diamagnetic ring current deshields ring protons (benzene δ ≈ 7.3)" },
        { id: "acid", type: "callout", variant: "note", body: "Aromatic conjugate bases make cyclopentadiene unusually acidic (pKa ≈ 16) compared with cycloheptatriene (≈ 36)." },
      ],
      mcqs: [
        ["EASY", "Hückel's rule for aromaticity requires π electrons numbering", ["4n + 2", "4n", "2n", "any even number"], "A", "Rule.", "Hückel"],
        ["EASY", "The tropylium cation is", ["aromatic", "antiaromatic", "non-aromatic", "a radical"], "A", "6 π electrons.", "Examples"],
        ["MEDIUM", "Cyclooctatetraene is non-aromatic because it", ["is tub-shaped and not planar", "has 6 π electrons", "is a cation", "has no double bonds"], "A", "Avoids antiaromaticity.", "Examples"],
        ["MEDIUM", "Cyclopentadiene is unusually acidic because its anion is", ["aromatic", "antiaromatic", "non-planar", "a radical"], "A", "6 π.", "Acidity"],
        ["HARD", "Benzene's resonance energy estimated from hydrogenation is about", ["152 kJ/mol", "360 kJ/mol", "208 kJ/mol", "36 kJ/mol"], "A", "360 − 208.", "Evidence"],
        ["HARD", "Benzene ring protons appear downfield (δ ≈ 7.3) because of", ["the aromatic ring current", "hydrogen bonding", "high acidity", "spin–spin coupling"], "A", "Deshielding.", "Evidence"],
      ],
    },
  },

  Stereochemistry: {
    "Chirality, absolute configuration and optical purity": {
      lesson: [
        { id: "cip", type: "text", heading: "Configuration", body: "Chirality requires the absence of improper rotation axes. Absolute configuration at a stereocentre is assigned R or S by Cahn–Ingold–Prelog priorities (higher atomic number first, then explore outward), viewing with the lowest priority group away. Optical rotation sign (+/−) is not predicted by R/S." },
        { id: "f", type: "formula", label: "Optical rotation and purity", expression: "[α] = α/(l c) (l in dm, c in g/mL);  ee = (R − S)/(R + S) × 100 = [α]_obs/[α]_pure × 100" },
      ],
      mcqs: [
        ["EASY", "A molecule non-superimposable on its mirror image is", ["chiral", "achiral", "meso", "planar"], "A", "Definition.", "Chirality"],
        ["EASY", "In CIP rules, priority is decided first by", ["atomic number", "atomic mass only", "bond length", "electronegativity of the molecule"], "A", "Rule 1.", "CIP"],
        ["MEDIUM", "The sign of optical rotation", ["cannot be predicted from R/S", "is always + for R", "is always − for S", "is zero for chiral compounds"], "A", "Independent labels.", "Rotation"],
        ["MEDIUM", "A sample with 80% ee contains the major enantiomer at", ["90%", "80%", "40%", "100%"], "A", "90 : 10.", "Optical purity"],
        ["HARD", "α = +2.5° for c = 0.05 g/mL in a 1 dm tube gives [α] of", ["+50°", "+5°", "+0.125°", "+12.5°"], "A", "2.5/(1 × 0.05).", "Rotation"],
        ["HARD", "Observed [α] = +6° when the pure enantiomer has +12° means an R : S ratio of", ["75 : 25", "50 : 50", "100 : 0", "60 : 40"], "A", "50% ee.", "Optical purity"],
      ],
    },
    "Molecules with several stereocentres": {
      lesson: [
        { id: "num", type: "formula", label: "Counting", expression: "at most 2ⁿ stereoisomers for n stereocentres;  meso forms (internal mirror plane) reduce the number" },
        { id: "ex", type: "text", heading: "Examples", body: "Tartaric acid has two stereocentres but only three stereoisomers: (R,R), (S,S) and the achiral meso form. Aldohexoses have four stereocentres and 16 stereoisomers (D- and L-glucose, galactose, …). Diastereomers differ in physical properties; enantiomers differ only in chiral interactions. Erythro/threo and syn/anti describe relative configurations." },
      ],
      mcqs: [
        ["EASY", "Stereoisomers that are not mirror images are", ["diastereomers", "enantiomers", "conformers", "constitutional isomers"], "A", "Definition.", "Relationships"],
        ["EASY", "A meso compound is", ["achiral despite having stereocentres", "chiral", "racemic", "always a gas"], "A", "Internal mirror.", "Meso"],
        ["MEDIUM", "Tartaric acid has stereoisomers numbering", ["3", "4", "2", "1"], "A", "One meso.", "Counting"],
        ["MEDIUM", "2,3-Dibromobutane has stereoisomers numbering", ["3", "4", "2", "6"], "A", "Meso + pair.", "Counting"],
        ["HARD", "An aldohexose (four stereocentres) has stereoisomers numbering", ["16", "8", "4", "32"], "A", "2⁴.", "Counting"],
        ["HARD", "Diastereomers can be separated by ordinary distillation or crystallisation because they", ["have different physical properties", "are identical", "are always racemic", "are gases"], "A", "Not mirror images.", "Relationships"],
      ],
    },
    "Topicity: homotopic, enantiotopic and diastereotopic groups": {
      lesson: [
        { id: "def", type: "table", caption: "Substitution test", headers: ["Replacing each group in turn gives", "Groups are", "NMR (achiral solvent)"], rows: [["Identical molecules", "Homotopic (CH₂Cl₂ H's)", "Equivalent"], ["Enantiomers", "Enantiotopic (CH₂ of ethanol)", "Equivalent"], ["Diastereomers", "Diastereotopic (CH₂ next to a stereocentre)", "Non-equivalent"]] },
        { id: "faces", type: "text", heading: "Prochirality and faces", body: "Enantiotopic hydrogens are labelled pro-R and pro-S; enzymes distinguish them (e.g. alcohol dehydrogenase). Trigonal carbons have re and si faces; attack on enantiotopic faces of acetaldehyde gives enantiomers." },
      ],
      mcqs: [
        ["EASY", "The two hydrogens of CH₂Cl₂ are", ["homotopic", "enantiotopic", "diastereotopic", "heterotopic constitutionally"], "A", "C₂ axis.", "Topicity"],
        ["EASY", "The CH₂ hydrogens of ethanol are", ["enantiotopic", "homotopic", "diastereotopic", "constitutionally different"], "A", "Mirror related.", "Topicity"],
        ["MEDIUM", "Diastereotopic protons in an achiral solvent are", ["generally NMR non-equivalent", "always equivalent", "invisible", "identical to enantiotopic"], "A", "Different environments.", "NMR"],
        ["MEDIUM", "Enzymes can distinguish enantiotopic hydrogens because they are", ["chiral environments", "achiral", "radical", "magnetic"], "A", "Chiral recognition.", "Prochirality"],
        ["HARD", "The CH₂ protons of 2-butanol are", ["diastereotopic", "enantiotopic", "homotopic", "equivalent by symmetry"], "A", "Adjacent stereocentre.", "Topicity"],
        ["HARD", "Nucleophilic attack on the re and si faces of acetaldehyde gives", ["enantiomers", "identical products", "diastereomers", "no product"], "A", "Enantiotopic faces.", "Faces"],
      ],
    },
    "Conformational analysis": {
      lesson: [
        { id: "acy", type: "text", heading: "Acyclic", body: "Ethane's staggered conformation is favoured by about 12 kJ/mol over eclipsed. In butane, anti is most stable; gauche lies about 3.8 kJ/mol higher; the fully eclipsed form about 19 kJ/mol higher." },
        { id: "cyc", type: "formula", label: "Cyclohexane", expression: "chair favoured; axial substituents suffer 1,3-diaxial strain (A-value; methyl ≈ 7.3 kJ/mol);  K = [eq]/[ax] = e^(ΔG/RT)" },
        { id: "ex", type: "callout", variant: "note", body: "A tert-butyl group effectively locks the ring with t-Bu equatorial. cis-1,3- and trans-1,4-disubstituted cyclohexanes can place both groups equatorial." },
      ],
      mcqs: [
        ["EASY", "The most stable conformation of butane is", ["anti", "gauche", "fully eclipsed", "partially eclipsed"], "A", "Groups apart.", "Acyclic"],
        ["EASY", "Cyclohexane prefers the", ["chair", "boat", "planar form", "twist-boat"], "A", "No strain.", "Cyclohexane"],
        ["MEDIUM", "Both substituents can be equatorial in", ["cis-1,3-dimethylcyclohexane", "trans-1,3-dimethylcyclohexane", "cis-1,4-dimethylcyclohexane", "cis-1,2 only"], "A", "Ring geometry.", "Cyclohexane"],
        ["MEDIUM", "The ethane torsional barrier is about", ["12 kJ/mol", "120 kJ/mol", "1.2 kJ/mol", "38 kJ/mol"], "A", "Eclipsing.", "Acyclic"],
        ["HARD", "With an A-value of 7.3 kJ/mol, methylcyclohexane at 298 K is equatorial to about", ["95%", "75%", "99.9%", "50%"], "A", "K ≈ 19.", "Equilibria"],
        ["HARD", "The equatorial/axial ratio for methylcyclohexane at 298 K is about", ["19", "7.3", "2.9", "100"], "A", "e^(7300/2478).", "Equilibria"],
      ],
    },
    "Geometrical isomerism and atropisomerism": {
      lesson: [
        { id: "geo", type: "text", heading: "Geometrical isomers", body: "Restricted rotation about C=C or in rings gives cis/trans (or E/Z by CIP priorities) isomers. trans-Alkenes are usually more stable than cis by ≈ 4 kJ/mol. Symmetric dienes such as hexa-2,4-diene have three isomers (EE, EZ, ZZ); unsymmetric ones have four." },
        { id: "atr", type: "text", heading: "Axial chirality and neighbouring groups", body: "Atropisomers arise from hindered rotation about single bonds; ortho-substituted biaryls (BINAP, 6,6′-dinitrodiphenic acid) are isolable at room temperature when the barrier exceeds ~90–100 kJ/mol. 1,3-Disubstituted allenes and spiranes are axially chiral. Neighbouring-group participation (anchimeric assistance) speeds reactions and gives retention through double inversion." },
      ],
      mcqs: [
        ["EASY", "Atropisomerism arises from", ["restricted rotation about a single bond", "a stereocentre", "double bonds", "ring flipping"], "A", "Biaryls.", "Atropisomerism"],
        ["EASY", "In E/Z nomenclature, Z means the higher-priority groups are", ["on the same side", "on opposite sides", "geminal", "on the same carbon"], "A", "Zusammen.", "E/Z"],
        ["MEDIUM", "A 1,3-disubstituted allene with different groups on each end is", ["axially chiral", "achiral", "meso", "planar"], "A", "Perpendicular π systems.", "Axial chirality"],
        ["MEDIUM", "Neighbouring-group participation typically leads to", ["retention of configuration", "inversion only", "racemisation always", "no reaction"], "A", "Double inversion.", "Participation"],
        ["HARD", "Hexa-2,4-diene has geometric isomers numbering", ["3", "4", "2", "6"], "A", "EZ = ZE by symmetry.", "Counting"],
        ["HARD", "Hepta-2,4-diene has geometric isomers numbering", ["4", "3", "2", "8"], "A", "Unsymmetric.", "Counting"],
      ],
    },
    "Stereoselective and stereospecific reactions": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "A stereospecific reaction converts stereoisomeric starting materials into stereoisomerically different products by mechanism (SN2 inversion; anti-addition of Br₂: trans-2-butene → meso, cis-2-butene → racemic; anti-periplanar E2). A stereoselective reaction simply prefers one stereoisomer among possible products (e.g. LiAlH₄ reduction of 4-tert-butylcyclohexanone gives mostly trans alcohol by axial attack, while bulky L-Selectride gives cis)." },
        { id: "f", type: "formula", label: "Diastereomeric excess", expression: "de = (major − minor)/(major + minor) × 100" },
      ],
      mcqs: [
        ["EASY", "The SN2 reaction proceeds with", ["inversion of configuration", "retention", "racemisation", "no stereochemical change at carbon"], "A", "Backside attack.", "Stereospecific"],
        ["EASY", "E2 elimination requires the H and leaving group to be", ["anti-periplanar", "syn-clinal", "cis on a ring always", "geminal"], "A", "Orbital alignment.", "Stereospecific"],
        ["MEDIUM", "Anti addition of Br₂ to trans-2-butene gives", ["meso-2,3-dibromobutane", "racemic dibromide", "only (R,R)", "no product"], "A", "Stereospecific.", "Additions"],
        ["MEDIUM", "Syn dihydroxylation of cis-2-butene with OsO₄ gives", ["meso-2,3-butanediol", "racemic diol", "an epoxide", "trans-diol only"], "A", "Syn addition.", "Additions"],
        ["HARD", "A 90 : 10 diastereomer ratio corresponds to a de of", ["80%", "90%", "10%", "45%"], "A", "(90 − 10)/100.", "de"],
        ["HARD", "L-Selectride reduces 4-tert-butylcyclohexanone mainly to the", ["cis (axial OH) alcohol by equatorial attack", "trans alcohol", "alkane", "ketone unchanged"], "A", "Bulky hydride.", "Stereoselective"],
      ],
    },
  },

  "Reaction Mechanisms": {
    "Energy profiles: kinetic vs thermodynamic control, Hammond and Curtin–Hammett": {
      lesson: [
        { id: "kt", type: "text", heading: "Kinetic versus thermodynamic control", body: "When products form irreversibly, the faster-formed (lower barrier) product dominates; when equilibrium is reached, the more stable product dominates. HBr adds to butadiene giving mostly 1,2-product at low temperature (kinetic) and 1,4-product at higher temperature (thermodynamic)." },
        { id: "ham", type: "text", heading: "Hammond postulate and Curtin–Hammett principle", body: "A transition state resembles the species nearer to it in energy: endothermic steps have late, product-like transition states. When conformers interconvert faster than they react, the product ratio depends only on the difference in transition-state free energies, not on conformer populations (Curtin–Hammett)." },
        { id: "f", type: "formula", label: "Product ratio", expression: "P₁/P₂ = e^(ΔΔG‡/RT)  (5.7 kJ/mol ≈ factor 10 at 298 K)" },
      ],
      mcqs: [
        ["EASY", "Under kinetic control, the major product is the one", ["formed fastest", "most stable", "with highest mass", "formed last"], "A", "Lowest barrier.", "Control"],
        ["EASY", "By the Hammond postulate, an endothermic step has a transition state resembling the", ["products", "reactants", "solvent", "catalyst"], "A", "Late TS.", "Hammond"],
        ["MEDIUM", "HBr addition to butadiene at high temperature favours", ["the 1,4-product", "the 1,2-product", "no addition", "polymer only"], "A", "Thermodynamic control.", "Control"],
        ["MEDIUM", "The Curtin–Hammett principle applies when conformers", ["interconvert faster than they react", "never interconvert", "are identical", "are absent"], "A", "Fast equilibrium.", "Curtin–Hammett"],
        ["HARD", "A transition-state free-energy difference of 5.7 kJ/mol at 298 K gives a product ratio of about", ["10 : 1", "2 : 1", "100 : 1", "5.7 : 1"], "A", "e^(5700/2478).", "Product ratios"],
        ["HARD", "Under Curtin–Hammett conditions, the product ratio depends on", ["ΔΔG‡ of the competing transition states", "conformer populations only", "solvent colour", "product stabilities"], "A", "Principle.", "Curtin–Hammett"],
      ],
    },
    "Determining mechanisms: kinetics, intermediates and isotopic labelling": {
      lesson: [
        { id: "tools", type: "table", caption: "Tools", headers: ["Method", "Information"], rows: [["Rate law", "Species in the rate-determining step"], ["Isotopic labelling", "Which bonds break (e.g. ¹⁸O in ester hydrolysis shows acyl–O cleavage)"], ["Crossover experiments", "Inter- versus intramolecular pathways"], ["Trapping and spectroscopy", "Intermediates (carbocations, radicals, benzyne)"], ["Stereochemistry", "Inversion, retention, racemisation"], ["KIE, Hammett ρ, ΔS‡", "Bond breaking, charge development, associative character"]] },
      ],
      mcqs: [
        ["EASY", "A rate law rate = k[RX][Nu⁻] suggests", ["an SN2 mechanism", "an SN1 mechanism", "a radical chain", "no reaction"], "A", "Bimolecular.", "Kinetics"],
        ["EASY", "Crossover experiments test whether a reaction is", ["intra- or intermolecular", "exothermic", "acid catalysed", "photochemical"], "A", "Label scrambling.", "Crossover"],
        ["MEDIUM", "Hydrolysing an ester in H₂¹⁸O puts the label in the acid, showing", ["acyl–oxygen cleavage", "alkyl–oxygen cleavage", "no reaction", "radical mechanism"], "A", "Tetrahedral intermediate.", "Labelling"],
        ["MEDIUM", "Furan trapping a reactive intermediate as a Diels–Alder adduct is evidence for", ["benzyne", "a carbocation", "a carbanion", "a radical"], "A", "Aryne trap.", "Trapping"],
        ["HARD", "A large negative ΔS‡ suggests a rate-determining step that is", ["associative", "dissociative", "unimolecular fragmentation", "diffusion-free"], "A", "Ordered TS.", "Activation parameters"],
        ["HARD", "Racemisation in a substitution at a stereocentre points to", ["a planar carbocation intermediate", "an SN2 pathway", "neighbouring-group participation", "a concerted cycloaddition"], "A", "SN1.", "Stereochemistry"],
      ],
    },
    "Solvent effects in substitution and elimination": {
      lesson: [
        { id: "hi", type: "text", heading: "Hughes–Ingold rules", body: "If charge develops in the transition state, more polar solvents accelerate the reaction; if charge is dispersed or destroyed, they slow it. SN1 ionisation is strongly accelerated by polar protic solvents (Grunwald–Winstein Y); tert-butyl chloride solvolyses far faster in water than in ethanol." },
        { id: "sn2", type: "text", heading: "Nucleophiles in protic and aprotic solvents", body: "Polar aprotic solvents (DMSO, DMF, acetone) leave anions poorly solvated ('naked'), so SN2 reactions of anionic nucleophiles can be ~10⁶ times faster than in methanol. In protic solvents nucleophilicity follows I⁻ > Br⁻ > Cl⁻ > F⁻ (F⁻ strongly H-bonded); in aprotic solvents the order is reversed." },
      ],
      mcqs: [
        ["EASY", "SN1 reactions are favoured by", ["polar protic solvents", "non-polar solvents", "gas phase", "polar aprotic solvents only"], "A", "Ion stabilisation.", "SN1"],
        ["EASY", "Anionic SN2 reactions are accelerated by", ["polar aprotic solvents", "water", "methanol", "hexane"], "A", "Naked anions.", "SN2"],
        ["MEDIUM", "In methanol, the best nucleophile among halides is", ["I⁻", "F⁻", "Cl⁻", "Br⁻"], "A", "Least solvated.", "Nucleophilicity"],
        ["MEDIUM", "In DMSO, the halide nucleophilicity order is", ["F⁻ > Cl⁻ > Br⁻ > I⁻", "I⁻ > Br⁻ > Cl⁻ > F⁻", "all equal", "Br⁻ > I⁻ > F⁻ > Cl⁻"], "A", "Basicity dominates.", "Nucleophilicity"],
        ["HARD", "By Hughes–Ingold, an SN2 between Nu⁻ and a neutral RX in a more polar solvent", ["slows slightly (charge dispersed in TS)", "speeds greatly", "is unaffected", "becomes SN1"], "A", "Charge dispersal.", "Hughes–Ingold"],
        ["HARD", "Solvolysis rates of t-BuCl correlate with the solvent's", ["Grunwald–Winstein Y value", "refractive index", "boiling point", "density"], "A", "Ionising power.", "SN1"],
      ],
    },
    "Hammett and Taft equations": {
      lesson: [
        { id: "ham", type: "formula", label: "Hammett equation", expression: "log(k/k₀) = ρσ;  σ from benzoic acid ionisation (ρ = 1 by definition);  σ_p: NO₂ 0.78, Cl 0.23, CH₃ −0.17, OCH₃ −0.27" },
        { id: "rho", type: "text", heading: "Interpreting ρ", body: "ρ > 0: negative charge builds (or positive charge is lost) at the reaction centre; ρ < 0: positive charge builds, e.g. carbocation formation (often with σ⁺ constants, ρ ≈ −4 to −5). The size of |ρ| reflects sensitivity." },
        { id: "taft", type: "formula", label: "Taft equation", expression: "log(k/k₀) = ρ*σ* + δE_s  (separates polar σ* and steric E_s effects for aliphatic systems)" },
      ],
      mcqs: [
        ["EASY", "The Hammett ρ for ionisation of benzoic acids in water is", ["1", "0", "−1", "2.3"], "A", "Definition.", "Hammett"],
        ["EASY", "A positive σ indicates an", ["electron-withdrawing substituent", "electron-donating substituent", "neutral substituent", "steric effect only"], "A", "Sign convention.", "Hammett"],
        ["MEDIUM", "A large negative ρ suggests", ["positive charge developing in the transition state", "negative charge developing", "no charge change", "radical intermediates only"], "A", "Electron donors accelerate.", "Interpreting ρ"],
        ["MEDIUM", "The Taft equation adds a term for", ["steric effects", "solvent polarity", "temperature", "isotope effects"], "A", "E_s.", "Taft"],
        ["HARD", "With ρ = 2.0, a p-NO₂ substituent (σ = 0.78) accelerates the reaction by about", ["36-fold", "6-fold", "1.6-fold", "360-fold"], "A", "10^1.56.", "Calculation"],
        ["HARD", "With ρ = −4 and σ⁺(p-OMe) = −0.78, the rate increases by about", ["1300-fold", "36-fold", "13-fold", "3-fold"], "A", "10^3.12.", "Calculation"],
      ],
    },
  },
};
