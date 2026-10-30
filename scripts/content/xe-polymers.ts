// XE · Polymer Chemistry, Polymer Characterisation and Polymer Materials topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_POLYMERS: Record<string, Record<string, TopicContent>> = {
  "Polymer Chemistry": {
    "Chain-growth (addition) polymerisation and kinetics": {
      lesson: [
        { id: "steps", type: "text", heading: "Mechanism", body: "Free-radical chain polymerisation proceeds by initiation (initiator decomposes to radicals that add to monomer), propagation (rapid monomer addition) and termination (combination or disproportionation), with chain transfer to monomer, solvent or polymer lowering molecular weight. High polymer forms from the start; monomer is consumed gradually. The Trommsdorff (gel) effect accelerates rate at high conversion as termination slows." },
        { id: "f", type: "formula", label: "Steady-state kinetics", expression: "R_p = k_p[M](f k_d[I]/k_t)^(1/2);  kinetic chain length ν = R_p/R_i;  X̄_n = 2ν (combination) or ν (disproportionation)" },
        { id: "ion", type: "callout", variant: "note", body: "Ionic (anionic, cationic) polymerisations can be 'living' — without termination — giving narrow distributions (PDI ≈ 1) and enabling block copolymers. Above the ceiling temperature, depolymerisation dominates." },
      ],
      mcqs: [
        ["EASY", "The three main steps of free-radical polymerisation are", ["initiation, propagation and termination", "condensation, hydrolysis and drying", "nucleation, growth and coarsening", "oxidation, reduction and precipitation"], "A", "Chain mechanism.", "Mechanism"],
        ["EASY", "In chain-growth polymerisation, high molecular weight polymer forms", ["from the very beginning", "only at the end", "never", "only after 99% conversion"], "A", "Rapid propagation.", "Mechanism"],
        ["MEDIUM", "The rate of free-radical polymerisation is proportional to initiator concentration raised to", ["1/2", "1", "2", "0"], "A", "Bimolecular termination.", "Kinetics"],
        ["MEDIUM", "Chain transfer agents are added to", ["reduce molecular weight", "increase molecular weight", "stop initiation", "crosslink chains"], "A", "Shorter chains.", "Kinetics"],
        ["HARD", "If termination is by combination, the number-average degree of polymerisation equals", ["twice the kinetic chain length", "the kinetic chain length", "half the kinetic chain length", "one"], "A", "Two chains join.", "Kinetics"],
        ["HARD", "Living anionic polymerisation yields polymers with polydispersity close to", ["1", "2", "10", "0.5"], "A", "No termination.", "Ionic"],
      ],
    },
    "Step-growth (condensation) polymerisation and the Carothers equation": {
      lesson: [
        { id: "f", type: "formula", label: "Carothers equations", expression: "stoichiometric: X̄_n = 1/(1 − p);  with imbalance r: X̄_n = (1 + r)/(1 + r − 2rp);  PDI = 1 + p;  gel point p_c = 2/f_avg" },
        { id: "txt", type: "text", heading: "Features", body: "Functional groups react step by step (polyesters, polyamides such as nylon-6,6 from hexamethylene diamine and adipic acid via the 'nylon salt' for exact stoichiometry). Molecular weight rises slowly and only becomes high at very high conversion (p = 0.99 gives X̄_n = 100). Self-catalysed polyesterification is third order; externally catalysed is second order, with X̄_n rising linearly with time. Monomers of functionality > 2 cause branching and gelation." },
      ],
      mcqs: [
        ["EASY", "At conversion p = 0.99, Carothers gives X̄_n of", ["100", "99", "10", "1000"], "A", "1/(1 − p).", "Carothers"],
        ["EASY", "Nylon-6,6 is made by", ["step-growth polymerisation", "free-radical addition", "metallocene catalysis", "ring-opening only"], "A", "Diamine + diacid.", "Examples"],
        ["MEDIUM", "In step-growth polymerisation the polydispersity approaches", ["2 at high conversion", "1", "10", "0.5"], "A", "1 + p.", "Distribution"],
        ["MEDIUM", "A 1% stoichiometric imbalance (r = 0.99) at full conversion limits X̄_n to about", ["199", "100", "1000", "50"], "A", "(1 + r)/(1 − r).", "Carothers"],
        ["HARD", "With an average functionality of 2.4, gelation occurs at conversion of about", ["0.83", "0.5", "0.95", "0.42"], "A", "2/f.", "Gelation"],
        ["HARD", "In externally catalysed polyesterification, X̄_n increases with time", ["linearly", "with √t", "exponentially", "not at all"], "A", "Second-order kinetics.", "Kinetics"],
      ],
    },
    "Coordination and metallocene polymerisation": {
      lesson: [
        { id: "tab", type: "table", caption: "Catalyst systems", headers: ["System", "Products and features"], rows: [["Ziegler–Natta (TiCl₄/AlEt₃)", "HDPE and isotactic PP at low pressure; multi-site, broad MWD"], ["Phillips (CrO₃/silica)", "HDPE"], ["Metallocene (Kaminsky; MAO cocatalyst)", "Single-site: narrow MWD (≈ 2), uniform comonomer incorporation, tacticity control (C₂ → isotactic, Cs → syndiotactic)"], ["High-pressure free radical", "Branched LDPE"], ["Controlled radical (ATRP, RAFT)", "Living-like radical polymerisation, block copolymers"], ["ROMP", "Ring-opening metathesis polymerisation"]] },
      ],
      mcqs: [
        ["EASY", "Isotactic polypropylene is produced with", ["Ziegler–Natta catalysts", "free-radical initiators", "acids", "enzymes"], "A", "Stereospecific.", "Ziegler–Natta"],
        ["EASY", "LDPE is produced by", ["high-pressure free-radical polymerisation", "Ziegler–Natta at low pressure", "metallocene only", "condensation"], "A", "Branched.", "Polyethylene"],
        ["MEDIUM", "Metallocene catalysts give polymers with", ["narrow molecular weight distribution", "very broad distribution", "no tacticity control", "only branched chains"], "A", "Single site.", "Metallocene"],
        ["MEDIUM", "The usual cocatalyst for metallocenes is", ["methylaluminoxane (MAO)", "benzoyl peroxide", "sulfuric acid", "water"], "A", "Activator.", "Metallocene"],
        ["HARD", "C₂-symmetric metallocenes produce", ["isotactic polypropylene", "syndiotactic polypropylene", "atactic PP", "polyethylene only"], "A", "Symmetry control.", "Tacticity"],
        ["HARD", "ATRP and RAFT are examples of", ["controlled radical polymerisation", "step-growth", "Ziegler–Natta", "cationic"], "A", "Living-like.", "Newer methods"],
      ],
    },
    "Copolymerisation and monomer reactivity ratios": {
      lesson: [
        { id: "f", type: "formula", label: "Copolymer equation (Mayo–Lewis)", expression: "F₁ = (r₁f₁² + f₁f₂)/(r₁f₁² + 2f₁f₂ + r₂f₂²), r₁ = k₁₁/k₁₂, r₂ = k₂₂/k₂₁;  azeotrope (r₁, r₂ < 1): f₁ = (1 − r₂)/(2 − r₁ − r₂)" },
        { id: "tab", type: "table", caption: "Interpreting reactivity ratios", headers: ["Case", "Copolymer"], rows: [["r₁r₂ = 1", "Ideal (random) copolymer"], ["r₁ = r₂ = 0", "Perfectly alternating (styrene–maleic anhydride ≈)"], ["r₁, r₂ < 1", "Alternating tendency, azeotropic composition"], ["r₁, r₂ > 1", "Blocky, tendency to homopolymerise"]] },
        { id: "bg", type: "text", heading: "Block and graft copolymers", body: "Block copolymers are made by sequential living polymerisation (SBS thermoplastic elastomers); graft copolymers grow branches on a backbone (HIPS, ABS)." },
      ],
      mcqs: [
        ["EASY", "Alternating copolymers form when", ["r₁ ≈ r₂ ≈ 0", "r₁ = r₂ = 1", "r₁, r₂ ≫ 1", "r₁ = 10, r₂ = 0.1"], "A", "Cross-propagation favoured.", "Reactivity"],
        ["EASY", "An ideal (random) copolymerisation has", ["r₁r₂ = 1", "r₁r₂ = 0", "r₁ + r₂ = 0", "r₁ = −r₂"], "A", "Definition.", "Reactivity"],
        ["MEDIUM", "SBS thermoplastic elastomer is a", ["block copolymer", "random copolymer", "graft copolymer only", "homopolymer"], "A", "Sequential living.", "Block"],
        ["MEDIUM", "ABS is an example of a", ["graft copolymer system", "pure homopolymer", "thermoset", "polyester"], "A", "SAN grafted on rubber.", "Graft"],
        ["HARD", "With r₁ = 0.5 and r₂ = 0.2, the azeotropic feed f₁ is about", ["0.62", "0.5", "0.38", "0.8"], "A", "(1 − r₂)/(2 − r₁ − r₂).", "Azeotrope"],
        ["HARD", "Reactivity ratio r₁ is defined as", ["k₁₁/k₁₂", "k₁₂/k₁₁", "k₂₂/k₂₁", "k₁₁·k₂₂"], "A", "Self vs cross propagation.", "Reactivity"],
      ],
    },
    "Polymerisation techniques: bulk, solution, suspension and emulsion": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Features"], rows: [["Bulk", "Pure product; poor heat removal; gel effect (PMMA sheets)"], ["Solution", "Better heat control; solvent removal and chain transfer"], ["Suspension", "Monomer droplets in water with stabiliser; monomer-soluble initiator; beads (PVC, PS)"], ["Emulsion", "Surfactant micelles; water-soluble initiator; high rate and high MW together; latex (SBR, PVAc)"], ["Interfacial", "Fast step-growth at a liquid interface (nylon rope trick)"], ["Melt polycondensation", "PET, nylon at high temperature under vacuum"]] },
        { id: "sm", type: "callout", variant: "note", body: "In emulsion polymerisation (Smith–Ewart), radicals are segregated in separate particles, so termination is slow and both rate and molecular weight can be high." },
      ],
      mcqs: [
        ["EASY", "Polymerising pure monomer without solvent is", ["bulk polymerisation", "suspension polymerisation", "emulsion polymerisation", "solution polymerisation"], "A", "Definition.", "Techniques"],
        ["EASY", "Emulsion polymerisation produces a", ["latex", "solid block", "powder by spray only", "film"], "A", "Dispersion.", "Emulsion"],
        ["MEDIUM", "Suspension polymerisation uses an initiator that is", ["monomer-soluble", "water-soluble", "insoluble", "gaseous"], "A", "Inside droplets.", "Suspension"],
        ["MEDIUM", "PVC is commonly made by", ["suspension polymerisation", "interfacial polymerisation", "melt polycondensation", "metallocene catalysis"], "A", "Beads.", "Suspension"],
        ["HARD", "Emulsion polymerisation achieves high rate and high MW simultaneously because", ["radicals are isolated in separate particles", "heat removal is poor", "no surfactant is used", "chain transfer is high"], "A", "Compartmentalisation.", "Emulsion"],
        ["HARD", "The main drawback of bulk polymerisation is", ["poor heat removal and autoacceleration", "solvent contamination", "surfactant residues", "low purity"], "A", "Exotherm.", "Bulk"],
      ],
    },
  },

  "Polymer Characterisation": {
    "Molecular weight averages and distribution": {
      lesson: [
        { id: "f", type: "formula", label: "Averages", expression: "M_n = ΣNᵢMᵢ/ΣNᵢ;  M_w = ΣNᵢMᵢ²/ΣNᵢMᵢ;  M_z = ΣNᵢMᵢ³/ΣNᵢMᵢ²;  M_n ≤ M_v ≤ M_w ≤ M_z;  PDI = M_w/M_n ≥ 1" },
        { id: "ex", type: "example", title: "Two-component mixture", question: "Equal numbers of chains of 10,000 and 30,000 g/mol.", steps: ["M_n = 20,000", "M_w = (10⁸ + 9 × 10⁸)/(40,000) = 25,000"], answer: "M_n = 20,000; M_w = 25,000; PDI = 1.25" },
        { id: "sig", type: "text", heading: "Significance", body: "Number-average relates to colligative properties and end groups; weight-average to melt viscosity and toughness. Broader distributions ease processing; narrow ones give more uniform properties." },
      ],
      mcqs: [
        ["EASY", "The polydispersity index is", ["M_w/M_n", "M_n/M_w", "M_z/M_w only", "M_w − M_n"], "A", "Definition.", "Averages"],
        ["EASY", "For any polydisperse polymer", ["M_w > M_n", "M_n > M_w", "M_w = M_n", "M_n > M_z"], "A", "Weighting.", "Averages"],
        ["MEDIUM", "Equal numbers of 10,000 and 30,000 g/mol chains give M_w of", ["25,000", "20,000", "15,000", "30,000"], "A", "ΣNM²/ΣNM.", "Computation"],
        ["MEDIUM", "Equal masses of 10,000 and 30,000 g/mol chains give M_n of", ["15,000", "20,000", "25,000", "10,000"], "A", "Harmonic mean.", "Computation"],
        ["HARD", "Viscosity-average molecular weight usually lies", ["between M_n and M_w, closer to M_w", "below M_n", "above M_z", "exactly at M_n"], "A", "Mark–Houwink a < 1.", "Averages"],
        ["HARD", "Colligative methods such as osmometry give", ["M_n", "M_w", "M_z", "M_v"], "A", "Number of molecules.", "Averages"],
      ],
    },
    "Molecular weight determination: GPC and viscometry": {
      lesson: [
        { id: "tab", type: "table", caption: "Methods", headers: ["Method", "Gives"], rows: [["GPC/SEC", "Full distribution by hydrodynamic volume (calibration; universal calibration with [η]M)"], ["Dilute-solution viscometry", "M_v via Mark–Houwink [η] = K M^a"], ["Membrane osmometry", "M_n: π/c = RT(1/M_n + A₂c)"], ["End-group analysis", "M_n for condensation polymers"], ["Light scattering (Zimm plot)", "M_w, radius of gyration"], ["MALDI-TOF", "Absolute masses for narrow distributions"]] },
        { id: "ex", type: "example", title: "Mark–Houwink", question: "K = 1 × 10⁻⁴ dL/g, a = 0.7, M = 10⁵ g/mol.", steps: ["[η] = 10⁻⁴ × (10⁵)^0.7 = 10⁻⁴ × 10^3.5"], answer: "≈ 0.32 dL/g" },
        { id: "a", type: "callout", variant: "note", body: "a ≈ 0.5 in a theta solvent and ≈ 0.7–0.8 in good solvents. In GPC, large molecules elute first." },
      ],
      mcqs: [
        ["EASY", "In GPC, molecules elute first if they are", ["largest", "smallest", "most polar", "crystalline"], "A", "Excluded from pores.", "GPC"],
        ["EASY", "GPC separates molecules by", ["hydrodynamic volume", "charge", "colour", "melting point"], "A", "Size exclusion.", "GPC"],
        ["MEDIUM", "The Mark–Houwink equation relates intrinsic viscosity to", ["molecular weight", "temperature only", "crystallinity", "density"], "A", "[η] = KM^a.", "Viscometry"],
        ["MEDIUM", "Light scattering measures", ["M_w", "M_n", "M_v", "end groups"], "A", "Intensity ∝ M.", "Methods"],
        ["HARD", "With K = 10⁻⁴ dL/g, a = 0.7 and M = 10⁵, [η] is about", ["0.32 dL/g", "3.2 dL/g", "0.032 dL/g", "10 dL/g"], "A", "10^(−4 + 3.5).", "Viscometry"],
        ["HARD", "A Mark–Houwink exponent of 0.5 indicates a", ["theta solvent", "good solvent", "rod-like polymer", "non-solvent"], "A", "Unperturbed coil.", "Viscometry"],
      ],
    },
    "Glass transition and melting": {
      lesson: [
        { id: "def", type: "text", heading: "Transitions", body: "The glass transition Tg marks the onset of large-scale segmental motion in amorphous regions (glassy to rubbery); melting Tm destroys crystalline order. Semi-crystalline polymers show both. Tg rises with chain stiffness, bulky or polar side groups, crosslinking and molecular weight; plasticisers lower it. Empirically Tg/Tm ≈ 0.5–0.8 K/K." },
        { id: "f", type: "formula", label: "Equations", expression: "Flory–Fox: Tg = Tg,∞ − K/M_n;  Fox (copolymers, miscible blends): 1/Tg = w₁/Tg₁ + w₂/Tg₂" },
        { id: "tab", type: "table", caption: "Typical values", headers: ["Polymer", "Tg / Tm (°C)"], rows: [["Polystyrene", "≈ 100 / —"], ["PMMA", "≈ 105 / —"], ["PVC", "≈ 80 / —"], ["PET", "≈ 70 / ≈ 260"], ["Polypropylene", "≈ −10 / ≈ 165"], ["HDPE", "≈ −120 / ≈ 135"], ["Nylon-6,6", "≈ 50 / ≈ 265"]] },
      ],
      mcqs: [
        ["EASY", "Below Tg an amorphous polymer is", ["glassy", "rubbery", "liquid", "crystalline"], "A", "Frozen segments.", "Transitions"],
        ["EASY", "Plasticisers generally", ["lower Tg", "raise Tg", "raise Tm only", "have no effect"], "A", "Free volume.", "Factors"],
        ["MEDIUM", "Polystyrene's Tg is about", ["100 °C", "−120 °C", "260 °C", "0 °C"], "A", "Glassy at room temperature.", "Values"],
        ["MEDIUM", "The Flory–Fox equation shows Tg", ["increases with molecular weight", "decreases with molecular weight", "is independent of M", "depends on colour"], "A", "Chain ends.", "Factors"],
        ["HARD", "A 50:50 (wt) miscible blend with Tg values 373 K and 253 K has Tg (Fox) of about", ["302 K", "313 K", "290 K", "330 K"], "A", "1/Tg = 0.5/373 + 0.5/253.", "Fox"],
        ["HARD", "Bulky side groups raise Tg because they", ["restrict chain rotation", "increase free volume", "lower polarity", "reduce molecular weight"], "A", "Stiffness.", "Factors"],
      ],
    },
    "Solubility, swelling and solubility parameters": {
      lesson: [
        { id: "txt", type: "text", heading: "Dissolution", body: "Polymers dissolve slowly: solvent first diffuses in (swelling), then chains disentangle into solution. Crosslinked polymers only swell (swelling ratio gives crosslink density via Flory–Rehner). Crystalline polymers such as PE dissolve only near their melting temperature." },
        { id: "f", type: "formula", label: "Solubility criteria", expression: "Hildebrand δ = √(cohesive energy density);  dissolution likely if |δ_polymer − δ_solvent| is small;  Flory–Huggins χ < 0.5 good solvent, χ = 0.5 theta condition" },
      ],
      mcqs: [
        ["EASY", "The first stage of polymer dissolution is", ["swelling", "melting", "crystallisation", "degradation"], "A", "Solvent uptake.", "Dissolution"],
        ["EASY", "'Like dissolves like' is quantified by the", ["solubility parameter", "glass transition", "melt flow index", "LOI"], "A", "Hildebrand.", "Parameters"],
        ["MEDIUM", "A crosslinked rubber in a good solvent will", ["swell without dissolving", "dissolve completely", "crystallise", "remain unchanged"], "A", "Network.", "Swelling"],
        ["MEDIUM", "A Flory–Huggins parameter χ = 0.5 corresponds to", ["theta conditions", "a very good solvent", "a non-solvent always", "a crystalline polymer"], "A", "Ideal chain.", "Parameters"],
        ["HARD", "Polyethylene is insoluble at room temperature mainly because of its", ["crystallinity", "polarity", "crosslinks", "low molecular weight"], "A", "Crystal lattice energy.", "Dissolution"],
        ["HARD", "Swelling measurements with the Flory–Rehner equation yield", ["crosslink density", "Tg", "molecular weight distribution", "tacticity"], "A", "Network theory.", "Swelling"],
      ],
    },
    "Thermal and spectroscopic analysis of polymers": {
      lesson: [
        { id: "tab", type: "table", caption: "Techniques", headers: ["Technique", "Polymer information"], rows: [["DSC", "Tg, Tm, crystallisation, cure, % crystallinity"], ["TGA", "Thermal stability, filler and ash content"], ["DMTA", "E′, E″, tan δ; Tg as tan δ peak; damping"], ["FTIR", "Functional groups (C=O ≈ 1700 cm⁻¹), oxidation, crystallinity bands"], ["XRD (WAXD/SAXS)", "Crystallinity, lamellar spacing"], ["NMR", "Tacticity, composition"], ["Mooney viscometer", "Rubber viscosity, ML(1 + 4) at 100 °C"]] },
      ],
      mcqs: [
        ["EASY", "DMTA identifies Tg as a peak in", ["tan δ", "mass loss", "XRD intensity", "colour"], "A", "Damping.", "DMTA"],
        ["EASY", "Oxidation of polymers is detected by IR as growth of", ["carbonyl absorption near 1700 cm⁻¹", "C–H stretch only", "O–H only at 3600", "no change"], "A", "Ketones, acids.", "FTIR"],
        ["MEDIUM", "Tacticity of polypropylene is best determined by", ["¹³C NMR", "TGA", "Mooney viscometry", "hardness"], "A", "Triads.", "NMR"],
        ["MEDIUM", "Mooney viscosity is used for", ["rubbers", "glass", "metals", "fibres only"], "A", "Rubber industry.", "Methods"],
        ["HARD", "In DMTA, E″ represents the", ["loss (viscous) modulus", "storage modulus", "Young's modulus at 0 K", "density"], "A", "Dissipated energy.", "DMTA"],
        ["HARD", "SAXS of semi-crystalline polymers provides", ["lamellar long period", "molecular weight", "tacticity", "Tg"], "A", "Nanoscale spacing.", "XRD"],
      ],
    },
    "Polymer morphology and microscopy": {
      lesson: [
        { id: "txt", type: "text", heading: "Morphology", body: "Semi-crystalline polymers form chain-folded lamellae about 10 nm thick that organise into spherulites, which show a Maltese-cross pattern under polarised optical microscopy. Flow or stretching creates oriented structures (shish-kebab, fibrils); orientation is measured by birefringence or XRD. The older fringed-micelle model describes crystallites embedded in amorphous material." },
        { id: "mic", type: "table", caption: "Microscopy", headers: ["Technique", "Use"], rows: [["Polarised optical microscopy", "Spherulites, birefringence"], ["SEM", "Surfaces, fracture surfaces, fibres"], ["TEM (with OsO₄ or RuO₄ staining)", "Blend phases, rubber particles, lamellae"], ["AFM (phase imaging)", "Nanoscale morphology without staining"]] },
      ],
      mcqs: [
        ["EASY", "Spherulites show a characteristic", ["Maltese cross under crossed polars", "red colour", "cubic shape", "magnetic domains"], "A", "Birefringence.", "Morphology"],
        ["EASY", "Polymer crystals typically form", ["chain-folded lamellae", "cubic grains", "glass", "fibres only"], "A", "Folding.", "Morphology"],
        ["MEDIUM", "Lamellar thickness in polymers is typically about", ["10 nm", "1 mm", "1 μm", "0.1 nm"], "A", "Fold length.", "Morphology"],
        ["MEDIUM", "Rubber particles in HIPS are revealed in TEM by staining with", ["osmium tetroxide", "gold", "iodine only", "water"], "A", "Reacts with C=C.", "Microscopy"],
        ["HARD", "Shish-kebab structures form under", ["flow or stretching during crystallisation", "quiescent slow cooling only", "irradiation", "dissolution"], "A", "Oriented nuclei.", "Morphology"],
        ["HARD", "AFM phase imaging distinguishes phases by", ["differences in tip–sample interaction (stiffness, adhesion)", "electron density", "X-ray absorption", "fluorescence"], "A", "Tapping mode.", "Microscopy"],
      ],
    },
  },

  "Polymer Materials": {
    "Commodity thermoplastics: PE, PP, PS and PVC": {
      lesson: [
        { id: "tab", type: "table", caption: "Commodity plastics", headers: ["Polymer", "Features and uses"], rows: [["LDPE", "Branched, density ≈ 0.91–0.93; films"], ["HDPE", "Linear, ≈ 0.94–0.97; bottles, pipes"], ["LLDPE", "Short branches from α-olefin comonomers; tough films"], ["Polypropylene", "Isotactic, Tm ≈ 165 °C; fatigue-resistant hinges, fibres"], ["Polystyrene", "Amorphous, brittle, Tg ≈ 100 °C; HIPS toughened with rubber; EPS foam"], ["PVC", "≈ 57% Cl; rigid pipes or plasticised cables; needs heat stabilisers"], ["PET, PMMA", "Bottles and fibres; transparent acrylic sheet"]] },
      ],
      mcqs: [
        ["EASY", "Which polyethylene has the highest density?", ["HDPE", "LDPE", "LLDPE", "all equal"], "A", "Linear chains pack better.", "PE"],
        ["EASY", "Expanded polystyrene is used for", ["foam packaging and insulation", "gears", "pipes for hot water", "optical fibres"], "A", "EPS.", "PS"],
        ["MEDIUM", "PVC requires", ["heat stabilisers", "no additives", "metallocene catalysts", "vulcanisation"], "A", "Dehydrochlorination.", "PVC"],
        ["MEDIUM", "Polypropylene's melting point is about", ["165 °C", "105 °C", "260 °C", "60 °C"], "A", "Isotactic.", "PP"],
        ["HARD", "LLDPE differs from LDPE in having", ["short uniform branches from comonomers", "long branches", "no branches", "crosslinks"], "A", "Copolymer.", "PE"],
        ["HARD", "Chlorine content of PVC is about", ["57 wt%", "20 wt%", "80 wt%", "35 wt%"], "A", "35.5/62.5.", "PVC"],
      ],
    },
    "Engineering and speciality plastics": {
      lesson: [
        { id: "tab", type: "table", caption: "Materials", headers: ["Polymer", "Key properties"], rows: [["Nylons (PA6, PA66)", "Tough, wear-resistant; absorb moisture (H-bonding)"], ["Polycarbonate", "Transparent, high impact strength (bisphenol A carbonate)"], ["PBT, PET", "Engineering polyesters"], ["PPO/PPE", "Blended with HIPS (miscible)"], ["ABS", "Tough, easily moulded"], ["POM (acetal)", "Stiff, low friction"], ["PTFE", "Very low friction, chemical inertness, Tm ≈ 327 °C, not melt-processable"], ["PEEK, PPS, PSU, PEI", "High-temperature speciality polymers (PEEK Tm ≈ 343 °C)"]] },
      ],
      mcqs: [
        ["EASY", "PTFE is known for its", ["very low friction and chemical inertness", "high transparency", "low melting point", "high water absorption"], "A", "Fluoropolymer.", "Speciality"],
        ["EASY", "Polycarbonate is valued for", ["transparency and impact strength", "flexibility like rubber", "low cost", "water solubility"], "A", "Safety glazing.", "Engineering"],
        ["MEDIUM", "Nylons absorb moisture because of", ["hydrogen-bonding amide groups", "aromatic rings", "chlorine", "crosslinks"], "A", "Polarity.", "Engineering"],
        ["MEDIUM", "PEEK is classified as a", ["high-performance speciality thermoplastic", "commodity plastic", "thermoset", "rubber"], "A", "High Tm.", "Speciality"],
        ["HARD", "PTFE cannot be processed by conventional melt methods because", ["its melt viscosity is extremely high", "it decomposes at room temperature", "it is a thermoset", "it is water-soluble"], "A", "Sintering instead.", "Speciality"],
        ["HARD", "PPO is commercially blended with", ["HIPS (miscible)", "PE", "PTFE", "nylon without compatibiliser"], "A", "Noryl.", "Engineering"],
      ],
    },
    "Thermosetting resins": {
      lesson: [
        { id: "tab", type: "table", caption: "Thermosets", headers: ["Resin", "Chemistry and use"], rows: [["Phenol–formaldehyde (PF)", "Novolac (acid, phenol excess, cured with hexamine) and resol (base, formaldehyde excess); Bakelite"], ["Urea- and melamine-formaldehyde", "Adhesives, laminates, tableware"], ["Epoxy", "Bisphenol A + epichlorohydrin; cured with amines or anhydrides; composites, adhesives"], ["Unsaturated polyester", "Crosslinked with styrene using peroxide (MEKP); FRP"], ["Polyurethane", "Isocyanate + polyol; foams, coatings, elastomers"]] },
        { id: "note", type: "callout", variant: "note", body: "Thermosets cure irreversibly into networks: they do not melt and cannot be reprocessed. The gel point marks network formation." },
      ],
      mcqs: [
        ["EASY", "Thermosets on heating", ["do not melt", "melt and flow", "dissolve", "crystallise"], "A", "Network.", "Thermosets"],
        ["EASY", "Bakelite is a", ["phenol–formaldehyde resin", "polyester", "epoxy", "polyurethane"], "A", "First synthetic plastic.", "PF"],
        ["MEDIUM", "Novolac resins are cured with", ["hexamine", "styrene", "water", "sulfur"], "A", "Formaldehyde source.", "PF"],
        ["MEDIUM", "Unsaturated polyester resins are crosslinked using", ["styrene with a peroxide initiator", "sulfur", "hexamine", "amines only"], "A", "FRP.", "Polyester"],
        ["HARD", "Epoxy resins are commonly made from", ["bisphenol A and epichlorohydrin", "phenol and urea", "isocyanate and polyol", "ethylene and propylene"], "A", "DGEBA.", "Epoxy"],
        ["HARD", "Polyurethanes form by reaction of", ["isocyanates with polyols", "phenol with formaldehyde", "acids with alcohols only", "silanes"], "A", "Urethane linkage.", "PU"],
      ],
    },
    "Natural and synthetic rubbers": {
      lesson: [
        { id: "nr", type: "text", heading: "Natural rubber", body: "NR is cis-1,4-polyisoprene obtained as latex from Hevea brasiliensis by tapping; it is coagulated with acid (formic or acetic), sheeted and dried. It has high strength from strain-induced crystallisation but poor ozone and oil resistance." },
        { id: "tab", type: "table", caption: "Synthetic rubbers", headers: ["Rubber", "Key property"], rows: [["SBR", "General-purpose, tyres (emulsion polymerised)"], ["NBR (nitrile)", "Oil resistance rises with acrylonitrile content"], ["CR (neoprene)", "Weather and flame resistance"], ["EPDM", "Saturated backbone: ozone, weather and heat resistance"], ["IIR (butyl)", "Very low gas permeability (inner tubes)"], ["CSM", "Chemical and ozone resistance"], ["Silicone", "Si–O backbone, wide service temperature"], ["TPE (e.g. SBS)", "Physical crosslinks; melt-processable"]] },
      ],
      mcqs: [
        ["EASY", "Natural rubber is", ["cis-1,4-polyisoprene", "polybutadiene", "polychloroprene", "polyisobutylene"], "A", "Hevea.", "NR"],
        ["EASY", "Inner tubes use butyl rubber because of its", ["low gas permeability", "high conductivity", "oil resistance", "transparency"], "A", "IIR.", "Synthetic"],
        ["MEDIUM", "Oil-resistant seals are commonly made of", ["nitrile rubber (NBR)", "natural rubber", "SBR", "EPDM"], "A", "Polar nitrile.", "Synthetic"],
        ["MEDIUM", "EPDM resists ozone because of its", ["saturated backbone", "high unsaturation", "chlorine content", "silicon"], "A", "No main-chain double bonds.", "Synthetic"],
        ["HARD", "Natural rubber latex is coagulated using", ["formic or acetic acid", "sodium hydroxide", "sulfur", "chlorine"], "A", "Acid coagulation.", "NR"],
        ["HARD", "Natural rubber's high tensile strength arises from", ["strain-induced crystallisation", "fillers only", "crosslinking only", "low molecular weight"], "A", "Self-reinforcing.", "NR"],
      ],
    },
    "Biodegradable and bio-based polymers": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "Bio-based refers to renewable origin; biodegradable to breakdown by microorganisms. They are not the same: bio-PE is bio-based but not biodegradable, whereas PCL and PBAT are fossil-based yet biodegradable. Compostability standards (EN 13432, ISO 17088) specify degradation under defined conditions." },
        { id: "tab", type: "table", caption: "Examples", headers: ["Polymer", "Notes"], rows: [["PLA", "From fermented lactic acid; Tg ≈ 60 °C; industrially compostable"], ["PHA/PHB", "Bacterial polyesters; biodegradable in many environments"], ["PCL", "Low Tm (≈ 60 °C); biodegradable"], ["PBAT", "Flexible aliphatic–aromatic copolyester; blended with PLA"], ["Starch and cellulose derivatives", "Natural polymers and blends"]] },
      ],
      mcqs: [
        ["EASY", "PLA is produced from", ["lactic acid", "ethylene", "styrene", "vinyl chloride"], "A", "Fermentation.", "Examples"],
        ["EASY", "PHB is synthesised by", ["bacteria", "Ziegler–Natta catalysts", "free-radical emulsion", "petroleum cracking only"], "A", "Microbial.", "Examples"],
        ["MEDIUM", "Bio-based polyethylene is", ["bio-based but not biodegradable", "biodegradable", "a thermoset", "water-soluble"], "A", "Same chemistry as PE.", "Definitions"],
        ["MEDIUM", "PCL is notable for its", ["low melting point (≈ 60 °C)", "very high Tg", "conductivity", "crosslinked structure"], "A", "Polycaprolactone.", "Examples"],
        ["HARD", "Compostability of plastics is specified by standards such as", ["EN 13432", "ISO 9001", "IS 456", "ASTM A36"], "A", "Packaging.", "Standards"],
        ["HARD", "PBAT is often blended with PLA to", ["improve flexibility and toughness", "raise Tg", "make it conductive", "reduce biodegradability"], "A", "Ductility.", "Examples"],
      ],
    },
    "Polymer blends: miscibility and morphology": {
      lesson: [
        { id: "f", type: "formula", label: "Miscibility", expression: "ΔG_m = ΔH_m − TΔS_m < 0 and ∂²ΔG_m/∂φ² > 0;  Flory–Huggins: ΔG_m/RT = (φ₁/N₁)ln φ₁ + (φ₂/N₂)ln φ₂ + χφ₁φ₂" },
        { id: "txt", type: "text", heading: "Behaviour", body: "Because combinatorial entropy is tiny for long chains, most polymer pairs are immiscible unless specific interactions make ΔH_m negative (PS/PPO is miscible). A single Tg indicates miscibility; two Tgs indicate phase separation. Blends may show LCST or UCST behaviour. Compatibilisers (block or graft copolymers) reduce interfacial tension and stabilise fine droplet or co-continuous morphologies. Rubber toughening (HIPS, ABS) and polymer alloys exploit controlled phase separation." },
      ],
      mcqs: [
        ["EASY", "A miscible polymer blend shows", ["a single Tg", "two Tgs", "no Tg", "three Tgs"], "A", "One phase.", "Miscibility"],
        ["EASY", "Most polymer pairs are", ["immiscible", "fully miscible", "identical", "crystalline"], "A", "Low entropy of mixing.", "Miscibility"],
        ["MEDIUM", "Compatibilisers are typically", ["block or graft copolymers", "plasticisers", "fillers", "solvents"], "A", "Interfacial agents.", "Compatibilisation"],
        ["MEDIUM", "A classic miscible blend is", ["polystyrene with polyphenylene oxide", "PE with PS", "PP with nylon", "PTFE with PVC"], "A", "Noryl.", "Examples"],
        ["HARD", "Polymer blends are often immiscible because", ["combinatorial entropy of mixing is very small for long chains", "enthalpy is always negative", "chains are short", "they crystallise"], "A", "Flory–Huggins.", "Thermodynamics"],
        ["HARD", "Phase separation on heating indicates", ["LCST behaviour", "UCST behaviour", "complete miscibility", "crystallisation"], "A", "Lower critical solution temperature.", "Thermodynamics"],
      ],
    },
  },
};
