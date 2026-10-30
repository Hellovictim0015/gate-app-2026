// BT · Bioreaction Engineering, Upstream and Downstream Processing, and Plant, Animal and Microbial Biotechnology topics
// not shared with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as
// in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const BT_PROCESS: Record<string, Record<string, TopicContent>> = {
  "Bioreaction Engineering": {
    "Enzyme immobilisation": {
      lesson: [
        { id: "meth", type: "table", caption: "Immobilisation methods", headers: ["Method", "Feature"], rows: [["Adsorption", "Simple, weak binding; enzyme may leach"], ["Covalent binding", "Strong; some activity lost"], ["Entrapment", "Gel matrices such as calcium alginate or polyacrylamide"], ["Encapsulation", "Semi-permeable membranes or capsules"], ["Cross-linking", "Glutaraldehyde; carrier-free aggregates (CLEAs)"]] },
        { id: "why", type: "text", heading: "Why immobilise", body: "Immobilised enzymes can be reused, run in continuous packed-bed reactors, separated easily from product and are often more stable. The price is mass-transfer resistance: external film diffusion (measured by the Damköhler number, reaction rate/maximum film transport) and internal pore diffusion." },
        { id: "f", type: "formula", label: "Internal diffusion (sphere, first order)", expression: "Thiele modulus φ = (R/3)√(k/D_e);  effectiveness factor η = (1/φ)[1/tanh(3φ) − 1/(3φ)];  η → 1/φ for large φ" },
      ],
      mcqs: [
        ["EASY", "Trapping enzymes inside calcium alginate beads is", ["entrapment", "adsorption", "covalent binding", "cross-linking"], "A", "Gel matrix.", "Methods"],
        ["EASY", "A major advantage of immobilised enzymes is", ["reuse and continuous operation", "no mass-transfer limits", "higher activity in every case", "no need for a reactor"], "A", "Recovered easily.", "Advantages"],
        ["MEDIUM", "A Damköhler number much greater than 1 means the immobilised enzyme is", ["limited by external mass transfer", "limited by reaction kinetics", "inactive", "free in solution"], "A", "Reaction faster than transport.", "Mass transfer"],
        ["MEDIUM", "An enzyme losing activity with k_d = 0.01 per day has a half-life of about", ["69 days", "100 days", "6.9 days", "0.69 days"], "A", "ln 2/0.01.", "Stability"],
        ["HARD", "For a sphere with Thiele modulus φ = 1, the effectiveness factor is about", ["0.67", "1.0", "0.33", "0.90"], "A", "1/tanh 3 − 1/3.", "Effectiveness"],
        ["HARD", "For φ = 5, the effectiveness factor is about", ["0.19", "0.5", "0.95", "0.04"], "A", "≈ 1/φ − 1/(3φ²).", "Effectiveness"],
      ],
    },
    "Product formation kinetics and structured models": {
      lesson: [
        { id: "lp", type: "formula", label: "Luedeking–Piret model", expression: "q_P = αµ + β  →  r_P = (αµ + β)X  (α growth-associated, β non-growth-associated)" },
        { id: "types", type: "table", caption: "Product types", headers: ["Type", "Example"], rows: [["Growth-associated", "Ethanol by yeast, primary metabolites"], ["Mixed", "Lactic acid"], ["Non-growth-associated", "Antibiotics and other secondary metabolites"]] },
        { id: "pirt", type: "formula", label: "Yields and maintenance (Pirt)", expression: "1/Y_X/S = 1/Y_G + m/µ;  theoretical ethanol yield 0.511 g/g glucose" },
        { id: "mod", type: "callout", variant: "note", body: "Unstructured models treat biomass as one variable (Monod); structured models track internal pools (RNA, protein, enzymes); segregated models track differences between individual cells." },
      ],
      mcqs: [
        ["EASY", "Penicillin production by Penicillium is", ["non-growth-associated", "growth-associated", "independent of the culture", "photosynthetic"], "A", "Secondary metabolite.", "Product types"],
        ["EASY", "A model that treats biomass as a single variable is", ["unstructured", "structured", "segregated", "stochastic only"], "A", "Monod type.", "Models"],
        ["MEDIUM", "In the Luedeking–Piret model, α represents", ["growth-associated product formation", "maintenance", "death rate", "substrate inhibition"], "A", "Per unit growth.", "Luedeking–Piret"],
        ["MEDIUM", "A yeast process reaching 90% of the theoretical ethanol yield gives about", ["0.46 g/g glucose", "0.51 g/g glucose", "0.90 g/g glucose", "0.26 g/g glucose"], "A", "0.9 × 0.511.", "Yields"],
        ["HARD", "With α = 2 g/g, β = 0.1 g/g·h, µ = 0.2 h⁻¹ and X = 5 g/L, the product formation rate is", ["2.5 g/L·h", "0.5 g/L·h", "10.5 g/L·h", "2.0 g/L·h"], "A", "(0.4 + 0.1) × 5.", "Luedeking–Piret"],
        ["HARD", "With Y_G = 0.5, m = 0.05 g/g·h and µ = 0.1 h⁻¹, the observed biomass yield is", ["0.4 g/g", "0.5 g/g", "0.45 g/g", "0.25 g/g"], "A", "1/(2 + 0.5).", "Maintenance"],
      ],
    },
    "Fed-batch culture": {
      lesson: [
        { id: "why", type: "text", heading: "Purpose", body: "Fed-batch culture adds substrate during the run to avoid substrate inhibition, catabolite repression and overflow metabolism (the Crabtree effect in yeast), to control growth rate and oxygen demand, and to reach very high cell densities. Baker's yeast, penicillin and recombinant E. coli are produced this way." },
        { id: "f", type: "formula", label: "Feeding strategies", expression: "exponential feed F(t) = [µX₀V₀/(Y_X/S S_F)]e^(µt) keeps µ constant;  constant feed gives a quasi-steady state with µ ≈ D = F/V falling as V rises" },
      ],
      mcqs: [
        ["EASY", "Fed-batch culture is used mainly to", ["avoid substrate inhibition and reach high cell density", "remove all oxygen", "keep volume constant", "eliminate the need for sterilisation"], "A", "Controlled feeding.", "Purpose"],
        ["EASY", "Ethanol formation by yeast in aerobic culture at high glucose is the", ["Crabtree effect", "Pasteur effect", "Allee effect", "Bohr effect"], "A", "Overflow metabolism.", "Purpose"],
        ["MEDIUM", "With a constant feed of 0.1 L/h, the dilution rate when the volume is 2 L is", ["0.05 h⁻¹", "0.1 h⁻¹", "0.2 h⁻¹", "20 h⁻¹"], "A", "F/V.", "Constant feed"],
        ["MEDIUM", "To keep µ constant during fed-batch growth, the feed rate must", ["rise exponentially", "stay constant", "fall linearly", "stop"], "A", "Biomass grows exponentially.", "Exponential feed"],
        ["HARD", "With X₀ = 10 g/L, V₀ = 1 L, µ = 0.2 h⁻¹, Y = 0.5 and S_F = 500 g/L, the initial exponential feed is", ["0.008 L/h", "0.08 L/h", "0.004 L/h", "0.8 L/h"], "A", "0.2 × 10/(0.5 × 500).", "Exponential feed"],
        ["HARD", "Total biomass in that fed-batch after 5 h is about", ["27 g", "20 g", "10 g", "54 g"], "A", "10e^(0.2 × 5).", "Exponential feed"],
      ],
    },
    "Oxygen transfer, bioreactor design and scale-up": {
      lesson: [
        { id: "otr", type: "formula", label: "Oxygen balance", expression: "OTR = k_La(C* − C);  OUR = q_O₂X;  at steady state OTR = OUR" },
        { id: "kla", type: "text", heading: "k_La", body: "k_La is measured by the dynamic gassing-out method (slope of ln(C* − C) against time) or sulphite oxidation, and rises with power per volume and superficial gas velocity: k_La ≈ K(P/V)^α v_s^β. Reactor types include stirred tanks, airlift and bubble columns, packed beds, membrane reactors and photobioreactors." },
        { id: "su", type: "formula", label: "Agitation and scale-up", expression: "turbulent power P = N_P ρ N³ D⁵;  tip speed = πND;  constant P/V with geometric similarity gives N ∝ D^(−2/3)" },
        { id: "tip", type: "callout", variant: "note", body: "Scale-up criteria — constant P/V, k_La, tip speed, mixing time or Reynolds number — cannot all be held at once; the critical one depends on the process (oxygen-limited aerobic cultures versus shear-sensitive animal cells)." },
      ],
      mcqs: [
        ["EASY", "The volumetric oxygen transfer coefficient is denoted", ["k_La", "K_m", "µ_max", "Y_X/S"], "A", "Mass transfer.", "Oxygen transfer"],
        ["EASY", "A bioreactor without mechanical agitation that circulates liquid by gas injection is an", ["airlift reactor", "stirred tank", "packed bed", "plug-flow tube"], "A", "Riser and downcomer.", "Reactor types"],
        ["MEDIUM", "With k_La = 100 h⁻¹, C* = 7 mg/L and C = 2 mg/L, the OTR is", ["500 mg/L·h", "700 mg/L·h", "200 mg/L·h", "5 mg/L·h"], "A", "100 × 5.", "OTR"],
        ["MEDIUM", "An impeller of 0.2 m diameter at 5 rev/s has a tip speed of about", ["3.1 m/s", "1.0 m/s", "6.3 m/s", "0.31 m/s"], "A", "π × 5 × 0.2.", "Tip speed"],
        ["HARD", "If the maximum OTR is 700 mg/L·h and cells use 50 mg O₂/g·h, the highest supportable biomass is", ["14 g/L", "35 g/L", "7 g/L", "1.4 g/L"], "A", "700/50.", "Oxygen limit"],
        ["HARD", "Scaling a tank up 10-fold in diameter at constant P/V, an impeller at 5 rev/s should run at about", ["1.08 rev/s", "0.5 rev/s", "2.3 rev/s", "50 rev/s"], "A", "5 × 10^(−2/3).", "Scale-up"],
      ],
    },
  },

  "Upstream and Downstream Processing": {
    "Media formulation and optimisation": {
      lesson: [
        { id: "comp", type: "table", caption: "Medium components", headers: ["Component", "Examples"], rows: [["Carbon source", "Glucose, molasses, starch, glycerol"], ["Nitrogen source", "Ammonium salts, urea, corn steep liquor, yeast extract, soybean meal"], ["Minerals and trace elements", "P, K, Mg, Fe, Zn"], ["Growth factors", "Vitamins, amino acids"], ["Precursors and inducers", "Phenylacetic acid for penicillin G; IPTG"], ["Others", "Buffers, antifoams"]] },
        { id: "bal", type: "formula", label: "Elemental balance", expression: "substrate needed = biomass/Y_X/S;  dry biomass ≈ 50% C and ≈ 12% N" },
        { id: "opt", type: "text", heading: "Optimisation", body: "One-factor-at-a-time is simple but misses interactions. Statistical designs screen and optimise efficiently: Plackett–Burman screens up to n − 1 factors in n runs, full factorials need 2ᵏ runs, and response surface methods (central composite: 2ᵏ + 2k + n₀ runs; Box–Behnken) locate optima." },
      ],
      mcqs: [
        ["EASY", "Phenylacetic acid is added to penicillin fermentations as a", ["precursor", "antifoam", "buffer", "carbon source"], "A", "Side chain of penicillin G.", "Components"],
        ["EASY", "Corn steep liquor is used mainly as a", ["nitrogen and growth-factor source", "antifoam", "pH buffer only", "trace metal chelator"], "A", "Complex medium.", "Components"],
        ["MEDIUM", "A full two-level factorial of 5 factors needs", ["32 runs", "10 runs", "25 runs", "12 runs"], "A", "2⁵.", "Design"],
        ["MEDIUM", "To make 30 g/L cells with Y_X/S = 0.5 g/g, glucose needed is about", ["60 g/L", "15 g/L", "30 g/L", "90 g/L"], "A", "30/0.5.", "Balance"],
        ["HARD", "A central composite design for 3 factors with 6 centre points has", ["20 runs", "14 runs", "27 runs", "15 runs"], "A", "8 + 6 + 6.", "Design"],
        ["HARD", "Supplying the nitrogen for 30 g/L cells (12% N) as (NH₄)₂SO₄ (21.2% N) needs about", ["17 g/L", "3.6 g/L", "7 g/L", "30 g/L"], "A", "3.6/0.212.", "Balance"],
      ],
    },
    "Sterilisation of media and air": {
      lesson: [
        { id: "kin", type: "formula", label: "Thermal death", expression: "N = N₀e^(−k_d t);  k_d = A e^(−E/RT);  Del factor ∇ = ln(N₀/N);  D-value = 2.303/k_d;  z-value: temperature rise for a 10-fold drop in D" },
        { id: "batch", type: "text", heading: "Batch and continuous", body: "Batch sterilisation has heating, holding and cooling phases, all contributing to ∇. Continuous high-temperature short-time sterilisation is preferred for large volumes because spore death has a higher activation energy (≈ 250–300 kJ/mol) than nutrient degradation, so higher temperature for less time kills spores while sparing nutrients. Geobacillus stearothermophilus spores are the usual indicator." },
        { id: "air", type: "callout", variant: "note", body: "Air is sterilised by depth filters or 0.2 µm membrane cartridge filters; heat is impractical for large air flows." },
      ],
      mcqs: [
        ["EASY", "The usual biological indicator for steam sterilisation is spores of", ["Geobacillus stearothermophilus", "E. coli", "Saccharomyces cerevisiae", "Penicillium"], "A", "Heat-resistant.", "Indicators"],
        ["EASY", "Large air flows to fermenters are sterilised by", ["filtration", "steam heating", "UV only", "autoclaving each litre"], "A", "0.2 µm filters.", "Air"],
        ["MEDIUM", "High-temperature short-time sterilisation spares nutrients because", ["spore death has a higher activation energy than nutrient degradation", "nutrients are heat-proof", "spores die only at low temperature", "time does not matter"], "A", "Arrhenius selectivity.", "Continuous"],
        ["MEDIUM", "With k_d = 2.5 min⁻¹, the decimal reduction time D is about", ["0.92 min", "2.5 min", "0.4 min", "5.8 min"], "A", "2.303/2.5.", "D-value"],
        ["HARD", "Reducing 10¹⁰ spores to a contamination probability of 10⁻³ needs a Del factor of about", ["30", "13", "23", "7"], "A", "ln 10¹³.", "Del factor"],
        ["HARD", "With k_d = 2.5 min⁻¹ at 121 °C, the holding time for that Del factor is about", ["12 min", "30 min", "5 min", "75 min"], "A", "29.9/2.5.", "Design"],
      ],
    },
    "Cell disruption": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Type", "Examples"], rows: [["Mechanical", "High-pressure homogeniser, bead mill, ultrasonication, French press"], ["Chemical", "Detergents, alkali, solvents, chaotropes"], ["Enzymatic", "Lysozyme (with EDTA for Gram-negatives), lyticase for yeast"], ["Physical", "Osmotic shock, freeze–thaw"]] },
        { id: "f", type: "formula", label: "Disruption kinetics", expression: "homogeniser (Hetherington): ln[1/(1 − R)] = kNPᵃ (a ≈ 2.9 for yeast);  bead mill: ln[1/(1 − R)] = kt" },
        { id: "tip", type: "callout", variant: "tip", body: "Intracellular products need disruption, which also releases debris and nucleic acids that raise viscosity (nucleases help); periplasmic proteins can be released gently by osmotic shock." },
      ],
      mcqs: [
        ["EASY", "Lysozyme disrupts bacteria by hydrolysing", ["peptidoglycan", "the plasma membrane", "DNA", "ribosomes"], "A", "β-1,4 bonds.", "Enzymatic"],
        ["EASY", "Large-scale disruption of yeast is commonly done with a", ["high-pressure homogeniser", "centrifuge", "chromatography column", "spray dryer"], "A", "Mechanical.", "Methods"],
        ["MEDIUM", "Gram-negative bacteria need EDTA with lysozyme because", ["EDTA destabilises the outer membrane", "EDTA activates lysozyme", "they lack peptidoglycan", "EDTA lyses ribosomes"], "A", "Removes Mg²⁺/Ca²⁺ from LPS.", "Enzymatic"],
        ["MEDIUM", "A homogeniser releasing 40% of protein per pass gives after three passes", ["78%", "120%", "64%", "94%"], "A", "1 − 0.6³.", "Kinetics"],
        ["HARD", "A bead mill with k = 0.2 min⁻¹ run for 10 min releases about", ["86%", "20%", "63%", "98%"], "A", "1 − e^(−2).", "Kinetics"],
        ["HARD", "With a = 2.9, doubling homogeniser pressure multiplies k·Pᵃ by about", ["7.5", "2", "2.9", "4"], "A", "2^2.9.", "Kinetics"],
      ],
    },
    Chromatography: {
      lesson: [
        { id: "types", type: "table", caption: "Modes", headers: ["Mode", "Separates by", "Note"], rows: [["Ion exchange", "Charge", "Anion exchanger (DEAE, Q) binds proteins above their pI"], ["Gel filtration", "Size", "Large molecules elute first"], ["Hydrophobic interaction", "Hydrophobicity", "Bind at high salt, elute at low salt"], ["Affinity", "Specific binding", "Ni-NTA for His-tags, protein A for IgG"], ["Reversed-phase HPLC", "Hydrophobicity", "Organic mobile phase"], ["GC", "Volatility", "Gas mobile phase"]] },
        { id: "f", type: "formula", label: "Performance", expression: "retention factor k′ = (t_R − t₀)/t₀;  resolution R_s = 2(t_R2 − t_R1)/(w₁ + w₂);  plates N = 16(t_R/w)²;  HETP = L/N;  van Deemter H = A + B/u + Cu" },
        { id: "purif", type: "callout", variant: "note", body: "A purification table tracks total activity, specific activity (units/mg), yield and purification fold at each step. FPLC is designed for proteins at moderate pressure." },
      ],
      mcqs: [
        ["EASY", "In gel filtration, the molecules that elute first are the", ["largest", "smallest", "most charged", "most hydrophobic"], "A", "Excluded from pores.", "Modes"],
        ["EASY", "His-tagged proteins are purified on", ["Ni-NTA (IMAC) resin", "protein A", "DEAE only", "silica gel"], "A", "Metal affinity.", "Affinity"],
        ["MEDIUM", "A protein with pI 5 at pH 7 binds to", ["an anion exchanger", "a cation exchanger", "neither", "protein A"], "A", "Negatively charged.", "Ion exchange"],
        ["MEDIUM", "With t_R = 12 min and t₀ = 2 min, the retention factor is", ["5", "6", "10", "0.17"], "A", "(12 − 2)/2.", "Performance"],
        ["HARD", "Peaks at 10 and 12 min with base widths of 1 min each give a resolution of", ["2", "1", "4", "0.5"], "A", "2 × 2/2.", "Resolution"],
        ["HARD", "A 25 cm column giving t_R = 12 min and w = 1 min has a plate height of about", ["0.11 mm", "1.1 mm", "0.011 mm", "11 mm"], "A", "N = 2304; 250 mm/2304.", "Efficiency"],
      ],
    },
  },

  "Plant Biotechnology": {
    "Totipotency, organogenesis and regeneration": {
      lesson: [
        { id: "tot", type: "text", heading: "Totipotency", body: "Haberlandt (1902) proposed that any living plant cell can regenerate a whole plant. In culture, explant cells dedifferentiate into an unorganised callus and can redifferentiate into organs or embryos." },
        { id: "routes", type: "table", caption: "Regeneration routes", headers: ["Route", "Description"], rows: [["Direct organogenesis", "Shoots or roots form directly from explant tissue"], ["Indirect organogenesis", "Via a callus phase"], ["Somatic embryogenesis", "Bipolar embryos with shoot and root poles from somatic cells"]] },
        { id: "sm", type: "text", heading: "Hormonal control and micropropagation", body: "Skoog and Miller showed that a high cytokinin : auxin ratio favours shoots, a high auxin : cytokinin ratio favours roots, and intermediate ratios give callus. Micropropagation runs through initiation, multiplication, rooting and hardening; meristem culture yields virus-free plants." },
      ],
      mcqs: [
        ["EASY", "The ability of a single plant cell to regenerate a whole plant is", ["totipotency", "pluripotency", "senescence", "apoptosis"], "A", "Haberlandt.", "Concepts"],
        ["EASY", "An unorganised mass of dividing plant cells is", ["callus", "embryo", "meristem", "protoplast"], "A", "Dedifferentiated.", "Concepts"],
        ["MEDIUM", "A high cytokinin to auxin ratio in the medium promotes", ["shoot formation", "root formation", "callus only", "senescence"], "A", "Skoog and Miller.", "Hormones"],
        ["MEDIUM", "Virus-free plants are obtained by", ["meristem culture", "callus culture of leaves", "protoplast fusion", "anther culture only"], "A", "Meristems are often virus-free.", "Micropropagation"],
        ["HARD", "A protocol giving 5 shoots per subculture yields after 6 subcultures about", ["15 600 plants", "30 plants", "3125 plants", "7776 plants"], "A", "5⁶.", "Micropropagation"],
        ["HARD", "Formation of bipolar structures directly from somatic cells is", ["somatic embryogenesis", "organogenesis", "androgenesis", "somaclonal variation"], "A", "Embryo-like.", "Routes"],
      ],
    },
    "Plant growth regulators and elicitors": {
      lesson: [
        { id: "pgr", type: "table", caption: "Growth regulators in culture", headers: ["Class", "Examples", "Main use"], rows: [["Auxins", "IAA, NAA, IBA, 2,4-D", "Rooting; 2,4-D for callus"], ["Cytokinins", "Kinetin, BAP, zeatin", "Shoot formation, cell division"], ["Gibberellins", "GA₃", "Elongation, germination"], ["Abscisic acid", "ABA", "Dormancy; maturation of somatic embryos"], ["Ethylene", "—", "Ripening; inhibited by silver nitrate"]] },
        { id: "eli", type: "text", heading: "Elicitors", body: "Elicitors trigger defence responses that raise secondary metabolite yields: biotic ones (fungal cell-wall fragments, chitosan, yeast extract) and abiotic ones (methyl jasmonate, salicylic acid, heavy metals, UV)." },
        { id: "f", type: "formula", label: "Stock solutions", expression: "volume of stock = desired concentration × final volume/stock concentration;  µM = (mg/L)/M × 1000" },
      ],
      mcqs: [
        ["EASY", "The auxin most used to induce callus is", ["2,4-D", "kinetin", "GA₃", "ABA"], "A", "Synthetic auxin.", "Auxins"],
        ["EASY", "Kinetin and BAP are", ["cytokinins", "auxins", "gibberellins", "ethylene inhibitors"], "A", "Cell division.", "Cytokinins"],
        ["MEDIUM", "Methyl jasmonate added to cell cultures acts as an", ["elicitor", "auxin", "antibiotic", "carbon source"], "A", "Defence signal.", "Elicitors"],
        ["MEDIUM", "Maturation of somatic embryos is promoted by", ["abscisic acid", "2,4-D", "ethylene", "GA₃ only"], "A", "Desiccation tolerance.", "ABA"],
        ["HARD", "Adding 2 mg/L BAP to 500 mL of medium from a 1 mg/mL stock needs", ["1 mL", "2 mL", "0.5 mL", "10 mL"], "A", "2 × 0.5/1.", "Stock solutions"],
        ["HARD", "1 mg/L NAA (M = 186) is about", ["5.4 µM", "0.54 µM", "54 µM", "186 µM"], "A", "1000/186.", "Units"],
      ],
    },
    "Plant tissue and cell suspension culture": {
      lesson: [
        { id: "med", type: "text", heading: "Media and conditions", body: "Murashige and Skoog (MS, 1962) medium, rich in nitrate and ammonium, is the most used. Typical additions: 3% sucrose, 0.8% agar for solid media, pH 5.7–5.8, autoclaving. All work is aseptic." },
        { id: "susp", type: "text", heading: "Cell suspensions", body: "Friable callus transferred to liquid medium on a shaker (≈ 100–120 rpm) gives a suspension. Growth passes through lag, exponential, linear, deceleration and stationary phases and is measured by fresh and dry weight, packed cell volume or cell counts. Suspensions are used for secondary metabolites and can be grown in bioreactors." },
        { id: "f", type: "formula", label: "Growth", expression: "µ = ln(X₂/X₁)/(t₂ − t₁);  t_d = ln 2/µ" },
      ],
      mcqs: [
        ["EASY", "The most widely used plant tissue culture medium is", ["MS medium", "LB medium", "DMEM", "MEM"], "A", "Murashige and Skoog.", "Media"],
        ["EASY", "Plant culture media are usually adjusted to pH", ["5.7–5.8", "7.4", "3.0", "9.0"], "A", "Slightly acidic.", "Media"],
        ["MEDIUM", "Callus suitable for starting suspension cultures should be", ["friable", "compact and hard", "green and woody", "lignified"], "A", "Breaks into cells.", "Suspensions"],
        ["MEDIUM", "Preparing 2 L of medium with 3% sucrose needs sucrose of", ["60 g", "6 g", "30 g", "600 g"], "A", "0.03 × 2000.", "Media"],
        ["HARD", "Biomass rising from 2 to 16 g/L in 9 days exponentially gives µ of about", ["0.23 per day", "0.78 per day", "1.6 per day", "0.08 per day"], "A", "ln 8/9.", "Growth"],
        ["HARD", "The doubling time for that culture is", ["3 days", "1.5 days", "9 days", "4.5 days"], "A", "Three doublings in 9 days.", "Growth"],
      ],
    },
    "Secondary metabolites and hairy root culture": {
      lesson: [
        { id: "ex", type: "table", caption: "Examples", headers: ["Compound", "Source"], rows: [["Shikonin", "Lithospermum cell culture (an early commercial process)"], ["Paclitaxel (Taxol)", "Taxus cell culture"], ["Ginsenosides", "Panax ginseng cells and roots"], ["Vinblastine precursors", "Catharanthus roseus"]] },
        { id: "str", type: "text", heading: "Raising yields", body: "Strategies include selecting high-yielding lines, elicitation, precursor feeding, immobilisation, two-phase systems that remove product, and permeabilisation. Hairy root cultures, produced by Agrobacterium rhizogenes (Ri plasmid, rol genes), grow fast without hormones and are genetically stable, so they suit root-made metabolites." },
        { id: "f", type: "formula", label: "Productivity", expression: "titre = content × biomass;  volumetric productivity = titre/culture time" },
      ],
      mcqs: [
        ["EASY", "Hairy roots are induced by", ["Agrobacterium rhizogenes", "Agrobacterium tumefaciens", "Rhizobium", "Bacillus thuringiensis"], "A", "Ri plasmid.", "Hairy roots"],
        ["EASY", "Paclitaxel is produced commercially by cell culture of", ["Taxus", "Catharanthus", "Lithospermum", "Panax"], "A", "Yew.", "Examples"],
        ["MEDIUM", "A key advantage of hairy roots is", ["fast hormone-free growth with genetic stability", "need for high auxin", "no secondary metabolism", "photosynthetic growth only"], "A", "rol genes.", "Hairy roots"],
        ["MEDIUM", "Supplying a biosynthetic intermediate to raise yield is", ["precursor feeding", "elicitation", "permeabilisation", "immobilisation"], "A", "Strategy.", "Strategies"],
        ["HARD", "Cells with 2% of dry weight as product at 15 g DW/L give a titre of", ["300 mg/L", "30 mg/L", "3 g/L", "15 mg/L"], "A", "0.02 × 15 g.", "Productivity"],
        ["HARD", "A titre of 0.5 g/L reached in 20 days corresponds to a productivity of", ["25 mg/L·day", "10 mg/L·day", "40 mg/L·day", "2.5 mg/L·day"], "A", "500/20.", "Productivity"],
      ],
    },
    "Artificial seeds and somaclonal variation": {
      lesson: [
        { id: "syn", type: "text", heading: "Synthetic seeds", body: "Somatic embryos or shoot buds are mixed with sodium alginate (2–4%) and dropped into calcium chloride (≈ 50–100 mM), forming calcium alginate beads that can be stored, handled and sown like seeds. They may be hydrated or desiccated." },
        { id: "sv", type: "text", heading: "Somaclonal variation", body: "Plants regenerated from culture often differ genetically (Larkin and Scowcroft, 1981) owing to chromosomal changes, point mutations, transposon activation and altered DNA methylation; long callus phases increase it. It is undesirable for clonal propagation but useful for selecting traits such as disease resistance. Variation from gametic cells (anther culture) is gametoclonal." },
      ],
      mcqs: [
        ["EASY", "Synthetic seeds are made by encapsulating somatic embryos in", ["calcium alginate", "agarose only", "polyacrylamide", "paraffin"], "A", "Alginate beads.", "Synthetic seeds"],
        ["EASY", "Genetic variation among plants regenerated from tissue culture is", ["somaclonal variation", "heterosis", "apomixis", "polyembryony"], "A", "Larkin and Scowcroft.", "Variation"],
        ["MEDIUM", "Somaclonal variation is increased by", ["long callus phases", "direct shoot formation", "seed propagation", "short culture times"], "A", "Instability in callus.", "Variation"],
        ["MEDIUM", "Alginate beads harden when dropped into", ["calcium chloride", "sodium chloride", "sucrose", "EDTA"], "A", "Ca²⁺ cross-links.", "Synthetic seeds"],
        ["HARD", "Making 200 mL of 3% sodium alginate needs", ["6 g", "0.6 g", "60 g", "3 g"], "A", "0.03 × 200.", "Synthetic seeds"],
        ["HARD", "If 5% of 2000 regenerants are variants, the number of variants is", ["100", "10", "400", "50"], "A", "0.05 × 2000.", "Variation"],
      ],
    },
    "Protoplast fusion: somatic hybrids and cybrids": {
      lesson: [
        { id: "iso", type: "text", heading: "Isolation", body: "Protoplasts are released by digesting walls with cellulase and pectinase (macerozyme) in an osmoticum such as 0.4–0.6 M mannitol, and their viability checked with fluorescein diacetate." },
        { id: "fus", type: "text", heading: "Fusion and products", body: "Fusion is induced by PEG (with high Ca²⁺ and pH) or electrofusion. Hybrids are selected by complementation, fluorescent labels or sorting. A somatic hybrid carries both nuclei and both cytoplasms (e.g. the 'pomato', Melchers 1978); a cybrid carries one nucleus with mixed or foreign cytoplasm, used to transfer cytoplasmic male sterility or chloroplast traits." },
      ],
      mcqs: [
        ["EASY", "Plant cell walls are removed for protoplasts using", ["cellulase and pectinase", "trypsin", "lysozyme", "DNase"], "A", "Wall enzymes.", "Isolation"],
        ["EASY", "A common chemical fusogen is", ["polyethylene glycol", "sucrose", "ethanol", "agar"], "A", "PEG.", "Fusion"],
        ["MEDIUM", "A cybrid contains", ["the nucleus of one parent with cytoplasm from the other or both", "both nuclei and both cytoplasms", "no nucleus", "only chloroplasts"], "A", "Cytoplasmic hybrid.", "Products"],
        ["MEDIUM", "Protoplast viability is commonly checked with", ["fluorescein diacetate", "trypan blue only", "Gram stain", "ethidium alone"], "A", "Esterase activity.", "Isolation"],
        ["HARD", "A 0.5 M mannitol osmoticum (M = 182) needs mannitol of about", ["91 g/L", "182 g/L", "9.1 g/L", "50 g/L"], "A", "0.5 × 182.", "Osmoticum"],
        ["HARD", "If 2% of 10⁶ fusion products are true hybrids, the number of hybrids is", ["20 000", "2000", "200 000", "200"], "A", "0.02 × 10⁶.", "Fusion"],
      ],
    },
    "Gene transfer methods for transgenic plants": {
      lesson: [
        { id: "agro", type: "text", heading: "Agrobacterium-mediated transfer", body: "Agrobacterium tumefaciens transfers T-DNA, bounded by 25 bp border repeats, from its Ti plasmid into the plant genome; vir genes induced by wound phenolics such as acetosyringone mediate transfer. Disarmed binary vectors carry the gene between borders. Arabidopsis is transformed by floral dip." },
        { id: "dir", type: "table", caption: "Direct methods", headers: ["Method", "Feature"], rows: [["Biolistics (gene gun)", "DNA-coated gold or tungsten particles; works for monocots and plastids"], ["Electroporation", "Electric pulses on protoplasts"], ["PEG-mediated", "Protoplasts"], ["Microinjection", "Single cells"], ["Silicon carbide whiskers", "Cell suspensions"]] },
        { id: "ex", type: "callout", variant: "note", body: "Examples: Bt cotton (cry1Ac insect resistance), Golden Rice (provitamin A via psy and crtI), Flavr Savr tomato (antisense polygalacturonase). Transformation efficiency = transgenic plants/explants treated." },
      ],
      mcqs: [
        ["EASY", "The DNA transferred by Agrobacterium into plants is the", ["T-DNA", "Ri DNA only", "chloroplast DNA", "mitochondrial DNA"], "A", "Transfer DNA.", "Agrobacterium"],
        ["EASY", "The gene gun delivers DNA on", ["gold or tungsten particles", "liposomes", "viruses", "electric pulses"], "A", "Biolistics.", "Direct"],
        ["MEDIUM", "Agrobacterium vir genes are induced by", ["acetosyringone", "kanamycin", "IPTG", "auxin only"], "A", "Wound phenolic.", "Agrobacterium"],
        ["MEDIUM", "Bt cotton resists insects through the gene", ["cry1Ac", "psy", "bar", "nptII"], "A", "Bacillus thuringiensis toxin.", "Examples"],
        ["HARD", "30 transgenic plants from 500 explants is a transformation efficiency of", ["6%", "30%", "0.6%", "16%"], "A", "30/500.", "Efficiency"],
        ["HARD", "T-DNA is defined by border repeats of about", ["25 bp", "250 bp", "2.5 kb", "5 bp"], "A", "Left and right borders.", "Agrobacterium"],
      ],
    },
    "Selectable markers and reporter genes": {
      lesson: [
        { id: "sel", type: "table", caption: "Selectable markers", headers: ["Gene", "Selective agent"], rows: [["nptII", "Kanamycin"], ["hpt", "Hygromycin"], ["bar / pat", "Phosphinothricin (Basta)"], ["EPSPS variants", "Glyphosate"]] },
        { id: "rep", type: "table", caption: "Reporters", headers: ["Reporter", "Detection"], rows: [["GUS (uidA)", "X-Gluc gives blue stain; destructive"], ["GFP", "Fluorescence in living tissue, no substrate"], ["Luciferase", "Light with luciferin and ATP"]] },
        { id: "seg", type: "text", heading: "Segregation and marker removal", body: "A single hemizygous insert segregates 3 resistant : 1 sensitive on selfing and 1 : 1 in a test cross; two unlinked inserts give 15 : 1. Marker-free plants are obtained by co-transformation and segregation or by Cre–lox excision." },
      ],
      mcqs: [
        ["EASY", "The nptII gene confers resistance to", ["kanamycin", "hygromycin", "glyphosate", "ampicillin only"], "A", "Neomycin phosphotransferase.", "Markers"],
        ["EASY", "A reporter visible in living cells without added substrate is", ["GFP", "GUS", "luciferase", "lacZ"], "A", "Fluorescent protein.", "Reporters"],
        ["MEDIUM", "GUS activity is detected histochemically with", ["X-Gluc", "luciferin", "IPTG", "Basta"], "A", "Blue product.", "Reporters"],
        ["MEDIUM", "Marker genes can be removed from transgenic plants using", ["Cre–lox recombination", "Taq polymerase", "Southern blotting", "GUS staining"], "A", "Site-specific excision.", "Marker-free"],
        ["HARD", "Selfing a plant with one hemizygous transgene gives resistant : sensitive progeny of", ["3 : 1", "1 : 1", "15 : 1", "9 : 7"], "A", "Mendelian.", "Segregation"],
        ["HARD", "Selfing a plant with two unlinked transgene inserts gives resistant : sensitive of", ["15 : 1", "3 : 1", "9 : 7", "1 : 1"], "A", "Only double nulls sensitive.", "Segregation"],
      ],
    },
    "Plastid transformation": {
      lesson: [
        { id: "feat", type: "text", heading: "Features", body: "The chloroplast genome (≈ 120–160 kb) is present in thousands of copies per leaf cell. Transgenes are targeted by homologous recombination, usually via biolistics, and selected with aadA (spectinomycin and streptomycin) through repeated rounds until all copies are transformed (homoplasmy). It was first achieved routinely in tobacco (Svab and Maliga, 1990)." },
        { id: "adv", type: "table", caption: "Pros and cons", headers: ["Advantages", "Limitations"], rows: [["Very high expression (up to tens of % of soluble protein)", "No glycosylation"], ["Maternal inheritance limits pollen spread", "Few species routinely transformable"], ["No position effects or silencing", "Need to reach homoplasmy"], ["Operons expressed together", "—"]] },
      ],
      mcqs: [
        ["EASY", "Transgenes integrate into the plastid genome by", ["homologous recombination", "random insertion", "transposition", "T-DNA borders"], "A", "Targeted.", "Mechanism"],
        ["EASY", "Plastid transformants are commonly selected with", ["aadA and spectinomycin", "nptII and kanamycin only", "GUS", "Basta"], "A", "Aminoglycoside adenylyltransferase.", "Selection"],
        ["MEDIUM", "Plastid transformation offers gene containment because plastids are", ["maternally inherited in most crops", "lost in pollen and eggs", "absent in roots", "always polyploid"], "A", "Not in pollen.", "Advantages"],
        ["MEDIUM", "A state in which all plastid genome copies carry the transgene is", ["homoplasmy", "heteroplasmy", "aneuploidy", "hemizygosity"], "A", "Repeated selection.", "Homoplasmy"],
        ["HARD", "A cell with 100 chloroplasts each holding 100 genome copies has a plastome copy number of", ["10 000", "200", "100", "1000"], "A", "100 × 100.", "Copy number"],
        ["HARD", "Expression at 20% of total soluble protein in leaves with 10 mg TSP/g FW gives", ["2 mg/g FW", "0.2 mg/g FW", "20 mg/g FW", "0.02 mg/g FW"], "A", "0.2 × 10.", "Expression"],
      ],
    },
  },

  "Animal Biotechnology": {
    "Animal cell culture media and conditions": {
      lesson: [
        { id: "med", type: "text", heading: "Media", body: "Basal media (MEM, DMEM, RPMI-1640, Ham's F12) supply salts, glucose, amino acids and vitamins. Fetal bovine serum (5–10%) adds growth and attachment factors but varies between batches, so serum-free and chemically defined media are preferred for production. Glutamine is unstable and often supplied as a dipeptide; phenol red indicates pH." },
        { id: "cond", type: "text", heading: "Conditions", body: "Cells grow at 37 °C, pH 7.2–7.4 and 260–320 mOsm/kg in a humidified incubator with 5% CO₂ that buffers the bicarbonate in the medium. Contamination by bacteria, fungi and especially mycoplasma must be prevented." },
        { id: "f", type: "formula", label: "Bicarbonate buffer", expression: "pH = 6.1 + log₁₀([HCO₃⁻]/(0.03 × pCO₂))  (pCO₂ in mmHg)" },
      ],
      mcqs: [
        ["EASY", "Animal cells are usually incubated with CO₂ at about", ["5%", "0.04%", "20%", "50%"], "A", "Bicarbonate buffering.", "Conditions"],
        ["EASY", "Serum provides mainly", ["growth and attachment factors", "antibiotics", "agar", "sucrose"], "A", "FBS.", "Media"],
        ["MEDIUM", "Glutamine is often replaced by a dipeptide because it", ["degrades into ammonia in solution", "is toxic", "is insoluble", "is not used by cells"], "A", "Instability.", "Media"],
        ["MEDIUM", "500 mL of medium with 10% FBS contains serum of", ["50 mL", "5 mL", "10 mL", "100 mL"], "A", "0.1 × 500.", "Media"],
        ["HARD", "With 24 mM bicarbonate and pCO₂ 40 mmHg, the pH is about", ["7.40", "7.10", "7.70", "6.10"], "A", "6.1 + log(24/1.2).", "Buffer"],
        ["HARD", "A contaminant that passes 0.2 µm filters and is invisible by light microscopy is", ["mycoplasma", "yeast", "fungal spores", "E. coli"], "A", "No cell wall.", "Contamination"],
      ],
    },
    "Cell preservation and cryopreservation": {
      lesson: [
        { id: "cryo", type: "text", heading: "Cryopreservation", body: "Cells are frozen in medium with a cryoprotectant (5–10% DMSO or glycerol) at about −1 °C per minute to avoid intracellular ice, then stored in liquid nitrogen (−196 °C) or its vapour. They are thawed quickly at 37 °C and diluted to remove DMSO. Vitrification uses high cryoprotectant concentrations and ultra-fast cooling to form a glass." },
        { id: "bank", type: "text", heading: "Cell banks and viability", body: "Production uses a master cell bank and working cell banks to ensure consistent, characterised cells. Viability is checked by trypan blue exclusion (dead cells stain) and counts made with a haemocytometer or automated counter." },
        { id: "f", type: "formula", label: "Haemocytometer", expression: "cells/mL = mean count per large square × 10⁴ × dilution factor" },
      ],
      mcqs: [
        ["EASY", "A common cryoprotectant for animal cells is", ["DMSO", "ethanol", "sodium azide", "trypsin"], "A", "Prevents ice damage.", "Cryoprotectants"],
        ["EASY", "Long-term cell storage uses liquid nitrogen at", ["−196 °C", "−20 °C", "−80 °C only", "4 °C"], "A", "Boiling point of N₂.", "Storage"],
        ["MEDIUM", "Cells are frozen slowly at about −1 °C/min to", ["avoid intracellular ice formation", "speed up freezing", "kill contaminants", "remove DMSO"], "A", "Controlled dehydration.", "Cryopreservation"],
        ["MEDIUM", "Trypan blue stains", ["dead cells", "live cells", "nuclei of live cells only", "mitochondria"], "A", "Damaged membranes.", "Viability"],
        ["HARD", "180 unstained cells out of 200 counted gives a viability of", ["90%", "10%", "180%", "45%"], "A", "180/200.", "Viability"],
        ["HARD", "A mean of 50 cells per large square at a 1 : 2 dilution corresponds to", ["1 × 10⁶ cells/mL", "5 × 10⁵ cells/mL", "1 × 10⁵ cells/mL", "2.5 × 10⁵ cells/mL"], "A", "50 × 10⁴ × 2.", "Counting"],
      ],
    },
    "Anchorage-dependent culture and microcarriers": {
      lesson: [
        { id: "types", type: "text", heading: "Adherent and suspension cells", body: "Anchorage-dependent cells (fibroblasts, Vero, many epithelial lines) must attach to a surface and stop dividing at confluence (contact inhibition); they are detached by trypsin for passaging. Suspension cells (hybridomas, lymphocytes, adapted CHO) grow free in stirred vessels." },
        { id: "scale", type: "table", caption: "Scale-up of adherent cultures", headers: ["System", "Feature"], rows: [["T-flasks and roller bottles", "Simple, labour-intensive"], ["Multi-tray stacks", "More area per footprint"], ["Hollow-fibre reactors", "High density, perfusion"], ["Microcarriers", "Beads ≈ 150–200 µm (e.g. dextran) in stirred tanks; ≈ 4400 cm²/g"]] },
        { id: "f", type: "formula", label: "Cell yield", expression: "cells = surface area × density at confluence" },
      ],
      mcqs: [
        ["EASY", "Adherent cells are usually detached for passaging with", ["trypsin", "DMSO", "lysozyme", "PEG"], "A", "Proteolysis.", "Handling"],
        ["EASY", "Normal adherent cells stop dividing at confluence because of", ["contact inhibition", "apoptosis", "lack of oxygen", "mycoplasma"], "A", "Density-dependent.", "Biology"],
        ["MEDIUM", "Microcarriers allow adherent cells to be grown in", ["stirred-tank bioreactors", "petri dishes only", "agar plates", "dry state"], "A", "Large surface in suspension.", "Microcarriers"],
        ["MEDIUM", "Hybridoma cells normally grow as", ["suspension cultures", "adherent monolayers only", "biofilms", "callus"], "A", "Lymphoid.", "Types"],
        ["HARD", "A 75 cm² flask confluent at 10⁵ cells/cm² holds about", ["7.5 × 10⁶ cells", "7.5 × 10⁵ cells", "7.5 × 10⁷ cells", "1 × 10⁵ cells"], "A", "75 × 10⁵.", "Yield"],
        ["HARD", "3 g/L of microcarriers (4400 cm²/g) at 10⁵ cells/cm² can carry about", ["1.3 × 10⁹ cells/L", "1.3 × 10⁷ cells/L", "4.4 × 10⁸ cells/L", "1.3 × 10¹¹ cells/L"], "A", "13 200 cm² × 10⁵.", "Microcarriers"],
      ],
    },
    "Animal cell growth kinetics": {
      lesson: [
        { id: "growth", type: "formula", label: "Growth", expression: "µ = ln(X₂/X₁)/(t₂ − t₁);  t_d = ln 2/µ (≈ 18–24 h for CHO)" },
        { id: "prod", type: "formula", label: "Productivity", expression: "titre = q_P × IVCD  (q_P in pg/cell·day, IVCD = integral of viable cell density over time)" },
        { id: "inh", type: "text", heading: "Limits to growth", body: "Animal cells grow slowly, are shear-sensitive and accumulate lactate and ammonia, which inhibit growth and alter glycosylation. Fed-batch and perfusion processes, controlled glucose and glutamine feeding and temperature shifts extend culture and raise titres." },
      ],
      mcqs: [
        ["EASY", "Typical doubling times of mammalian cells in culture are about", ["18–24 hours", "20 minutes", "1 week", "2 hours"], "A", "Slower than microbes.", "Growth"],
        ["EASY", "Two inhibitory by-products of animal cell culture are", ["lactate and ammonia", "ethanol and CO₂", "acetone and butanol", "citrate and malate"], "A", "Glucose and glutamine metabolism.", "Inhibition"],
        ["MEDIUM", "The integral of viable cell density over time is used to compute", ["product titre from specific productivity", "pH", "oxygen solubility", "osmolality"], "A", "IVCD.", "Productivity"],
        ["MEDIUM", "Animal cells are more sensitive than bacteria to", ["shear stress", "glucose", "temperature of 37 °C", "water"], "A", "No cell wall.", "Process"],
        ["HARD", "Cells rising from 2 × 10⁵ to 1.6 × 10⁶ per mL in 3 days have a doubling time of", ["1 day", "3 days", "8 hours", "2 days"], "A", "Three doublings.", "Growth"],
        ["HARD", "q_P = 20 pg/cell·day and IVCD = 5 × 10⁷ cell·day/mL give a titre of", ["1 g/L", "0.1 g/L", "10 g/L", "20 mg/L"], "A", "10⁹ pg/mL.", "Productivity"],
      ],
    },
    "Hybridoma technology": {
      lesson: [
        { id: "steps", type: "text", heading: "Workflow", body: "Immunise a mouse; fuse its spleen B cells with HGPRT⁻ myeloma cells; select hybrids in HAT medium; screen supernatants (usually by ELISA); clone positives by limiting dilution; expand the best clone and bank it. Antibody can be produced in bioreactors (preferred) or, historically, as mouse ascites, then purified on protein A." },
        { id: "alt", type: "callout", variant: "note", body: "Hybridomas can lose chromosomes and antibody production, so early cloning and banking matter. Recombinant alternatives include phage display and engineered fragments (Fab, scFv) and humanised antibodies expressed in CHO cells." },
        { id: "f", type: "formula", label: "Fusion arithmetic", expression: "hybrids = cells fused × fusion frequency;  positives = hybrids × hit rate" },
      ],
      mcqs: [
        ["EASY", "Hybridomas are formed by fusing B cells with", ["myeloma cells", "fibroblasts", "red blood cells", "T cells"], "A", "Immortal partner.", "Workflow"],
        ["EASY", "Hybridoma supernatants are usually screened by", ["ELISA", "Gram stain", "PCR only", "Southern blot"], "A", "Antigen binding.", "Screening"],
        ["MEDIUM", "Monoclonal antibodies are commonly purified by", ["protein A affinity chromatography", "gel filtration only", "distillation", "electroporation"], "A", "Binds Fc.", "Purification"],
        ["MEDIUM", "Single-cell clones of a hybridoma are obtained by", ["limiting dilution", "PEG fusion", "HAT selection", "trypsinisation"], "A", "One cell per well.", "Cloning"],
        ["HARD", "Fusing 10⁸ spleen cells at a frequency of 10⁻⁵ gives about", ["1000 hybrids", "100 hybrids", "10⁵ hybrids", "10 hybrids"], "A", "10⁸ × 10⁻⁵.", "Fusion"],
        ["HARD", "A 10 L culture at a titre of 5 g/L yields antibody of", ["50 g", "5 g", "500 g", "0.5 g"], "A", "5 × 10.", "Production"],
      ],
    },
    "Stem cell technology": {
      lesson: [
        { id: "pot", type: "table", caption: "Potency", headers: ["Type", "Example"], rows: [["Totipotent", "Zygote (embryo and placenta)"], ["Pluripotent", "Embryonic stem cells (inner cell mass); induced pluripotent stem cells"], ["Multipotent", "Haematopoietic and mesenchymal stem cells"], ["Unipotent", "Spermatogonial stem cells"]] },
        { id: "ips", type: "text", heading: "Induced pluripotent stem cells", body: "Yamanaka (2006–07) reprogrammed fibroblasts to pluripotency with Oct4, Sox2, Klf4 and c-Myc, sharing the 2012 Nobel Prize. Efficiency is low (≈ 0.01–0.1%). iPSCs avoid embryo use and allow patient-specific cells for disease models, drug screening and regenerative therapy. Pluripotency is confirmed by markers, differentiation into three germ layers and teratoma formation." },
      ],
      mcqs: [
        ["EASY", "Embryonic stem cells come from the", ["inner cell mass of the blastocyst", "trophoblast", "umbilical cord only", "adult bone marrow"], "A", "Pluripotent.", "Sources"],
        ["EASY", "Haematopoietic stem cells are", ["multipotent", "totipotent", "unipotent", "pluripotent"], "A", "Blood lineages.", "Potency"],
        ["MEDIUM", "iPSCs were first made with the factors", ["Oct4, Sox2, Klf4 and c-Myc", "p53, Rb, Myc and Ras", "Cre, lox, Flp and FRT", "TP53, BRCA1, KRAS and EGFR"], "A", "Yamanaka factors.", "iPSCs"],
        ["MEDIUM", "Teratoma formation in mice is a test of", ["pluripotency", "senescence", "apoptosis", "viral infection"], "A", "Three germ layers.", "Assays"],
        ["HARD", "Reprogramming 10⁵ fibroblasts at 0.1% efficiency yields about", ["100 iPSC colonies", "10 colonies", "1000 colonies", "1 colony"], "A", "10⁵ × 0.001.", "iPSCs"],
        ["HARD", "A dose of 2 × 10⁶ CD34⁺ cells/kg for a 70 kg patient is", ["1.4 × 10⁸ cells", "1.4 × 10⁷ cells", "2.8 × 10⁸ cells", "7 × 10⁶ cells"], "A", "2 × 10⁶ × 70.", "Transplant"],
      ],
    },
    "Animal cloning": {
      lesson: [
        { id: "scnt", type: "text", heading: "Somatic cell nuclear transfer", body: "A donor somatic nucleus is placed into an enucleated oocyte by fusion, the reconstructed embryo is activated and cultured, then transferred to a surrogate mother. Dolly the sheep (1996, from a mammary cell) was the first mammal cloned from an adult cell, with only 1 lamb from 277 fused embryos. India's first cloned buffalo, Garima, was produced at NDRI Karnal in 2009." },
        { id: "iss", type: "callout", variant: "note", body: "Clones share nuclear DNA but carry mitochondria from the oocyte donor. Incomplete epigenetic reprogramming causes low efficiency and abnormalities (large offspring syndrome). Embryo splitting is a simpler cloning method. Reproductive cloning differs from therapeutic cloning, which derives embryonic stem cells." },
      ],
      mcqs: [
        ["EASY", "Dolly the sheep was produced by", ["somatic cell nuclear transfer", "in vitro fertilisation only", "embryo splitting", "parthenogenesis"], "A", "SCNT.", "Methods"],
        ["EASY", "In SCNT, the recipient oocyte is first", ["enucleated", "fertilised", "frozen", "irradiated"], "A", "Nucleus removed.", "Methods"],
        ["MEDIUM", "A cloned animal's mitochondrial DNA comes from the", ["oocyte donor", "nucleus donor", "surrogate mother", "sperm"], "A", "Cytoplasm.", "Genetics"],
        ["MEDIUM", "Low cloning efficiency is mainly due to", ["incomplete epigenetic reprogramming", "lack of DNA", "sperm contamination", "too many mitochondria"], "A", "Reprogramming errors.", "Issues"],
        ["HARD", "One live lamb from 277 fused embryos is an efficiency of about", ["0.36%", "3.6%", "27.7%", "0.036%"], "A", "1/277.", "Efficiency"],
        ["HARD", "India's first cloned buffalo was produced at", ["NDRI Karnal", "IARI Delhi", "CCMB Hyderabad", "NCL Pune"], "A", "Garima, 2009.", "India"],
      ],
    },
    "Transgenic and knockout animals": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Feature"], rows: [["Pronuclear microinjection", "Random integration (giant mouse, Palmiter and Brinster 1982)"], ["ES-cell gene targeting", "Homologous recombination; positive–negative selection (neo + HSV-tk with ganciclovir); chimeras → germline"], ["CRISPR in zygotes", "Fast knockouts and knock-ins"], ["Cre–loxP", "Conditional, tissue-specific deletion"]] },
        { id: "use", type: "text", heading: "Uses", body: "Knockout mice model human disease and reveal gene function (Capecchi, Evans and Smithies, Nobel 2007). Knock-ins add reporters or humanised genes. Transgenic livestock can produce therapeutic proteins in milk ('pharming', e.g. antithrombin from goats)." },
        { id: "f", type: "formula", label: "Breeding a knockout", expression: "germline chimera × wild type → ½ heterozygous F1 (when the gamete derives from the targeted ES cell);  het × het → ¼ homozygous knockout" },
      ],
      mcqs: [
        ["EASY", "An animal in which a gene has been inactivated is a", ["knockout", "knock-in", "chimera only", "clone"], "A", "Loss of function.", "Terms"],
        ["EASY", "Producing therapeutic proteins in the milk of transgenic animals is", ["pharming", "cloning", "biolistics", "bioremediation"], "A", "Pharmaceutical farming.", "Uses"],
        ["MEDIUM", "In positive–negative selection, ganciclovir kills cells that retain", ["the HSV-tk gene (random integration)", "the neo gene", "the target gene", "no transgene"], "A", "Enriches homologous recombinants.", "Gene targeting"],
        ["MEDIUM", "Tissue-specific gene deletion is achieved with", ["Cre–loxP", "HAT selection", "RNA polymerase II", "SCNT"], "A", "Conditional knockout.", "Methods"],
        ["HARD", "Crossing two heterozygous knockout mice gives homozygous knockouts at a frequency of", ["1/4", "1/2", "1/8", "3/4"], "A", "Mendelian.", "Breeding"],
        ["HARD", "Pronuclear microinjection typically gives", ["random integration of the transgene", "precise gene replacement", "no integration", "mitochondrial insertion"], "A", "Non-targeted.", "Methods"],
      ],
    },
  },

  "Microbial Biotechnology": {
    "Microbial production of biofuels, bioplastics, enzymes and antibiotics": {
      lesson: [
        { id: "tab", type: "table", caption: "Products", headers: ["Product", "Organism and notes"], rows: [["Ethanol", "Saccharomyces, Zymomonas; theoretical 0.511 g/g glucose; second-generation from lignocellulose"], ["Butanol (ABE)", "Clostridium acetobutylicum; acetone : butanol : ethanol ≈ 3 : 6 : 1"], ["Polyhydroxybutyrate (PHB)", "Cupriavidus necator under nitrogen limitation, up to ≈ 80% of dry weight"], ["Industrial enzymes", "Amylases, proteases (detergents), cellulases, lipases from Bacillus and Aspergillus"], ["Antibiotics", "Penicillin (Penicillium chrysogenum), streptomycin (Streptomyces griseus)"], ["Citric acid", "Aspergillus niger"]] },
        { id: "f", type: "formula", label: "Yields", expression: "product = substrate × theoretical yield × efficiency" },
      ],
      mcqs: [
        ["EASY", "Penicillin is produced by", ["Penicillium chrysogenum", "Streptomyces griseus", "Aspergillus niger", "Bacillus subtilis"], "A", "Fungus.", "Antibiotics"],
        ["EASY", "PHB accumulates in bacteria mainly under", ["nitrogen limitation with excess carbon", "carbon limitation", "anaerobic light", "high phosphate"], "A", "Carbon storage.", "Bioplastics"],
        ["MEDIUM", "Citric acid is produced industrially by", ["Aspergillus niger", "Lactobacillus", "Zymomonas", "Clostridium"], "A", "Fungal fermentation.", "Organic acids"],
        ["MEDIUM", "Fermenting 100 kg glucose at 90% of theoretical yield gives ethanol of about", ["46 kg", "51 kg", "90 kg", "26 kg"], "A", "100 × 0.511 × 0.9.", "Biofuels"],
        ["HARD", "An ABE fermentation producing 20 g/L of solvents in the ratio 3 : 6 : 1 gives butanol of", ["12 g/L", "6 g/L", "2 g/L", "10 g/L"], "A", "20 × 6/10.", "Biofuels"],
        ["HARD", "Cells at 50 g/L dry weight containing 70% PHB give polymer of", ["35 g/L", "15 g/L", "70 g/L", "50 g/L"], "A", "0.7 × 50.", "Bioplastics"],
      ],
    },
    "Production and purification of recombinant proteins": {
      lesson: [
        { id: "hosts", type: "table", caption: "Expression hosts", headers: ["Host", "Strengths", "Limits"], rows: [["E. coli", "Fast, cheap, high yield", "No glycosylation; inclusion bodies needing refolding"], ["Pichia pastoris", "Methanol-inducible AOX1 promoter, secretion", "Yeast-type glycosylation"], ["Insect cells (baculovirus)", "Complex folding", "Cost"], ["CHO cells", "Human-like glycosylation; most monoclonal antibodies", "Slow, expensive"]] },
        { id: "exp", type: "text", heading: "Expression and purification", body: "Strong inducible promoters (T7, tac with IPTG), codon optimisation, fusion tags (His₆, GST, MBP) and secretion signals raise yield. Purification runs capture (often affinity), intermediate and polishing steps; tags can be removed by TEV protease. Insulin made in E. coli (1982) was the first recombinant therapeutic; EPO is made in CHO cells." },
        { id: "f", type: "formula", label: "Process yield", expression: "overall yield = product of step yields;  purification fold = final specific activity/initial specific activity" },
      ],
      mcqs: [
        ["EASY", "The first recombinant protein drug was", ["human insulin", "EPO", "trastuzumab", "interferon-γ"], "A", "1982.", "History"],
        ["EASY", "Insoluble aggregates of overexpressed protein in E. coli are", ["inclusion bodies", "plasmids", "spores", "vesicles"], "A", "Need refolding.", "E. coli"],
        ["MEDIUM", "Most therapeutic monoclonal antibodies are produced in", ["CHO cells", "E. coli", "Bacillus", "plant cells"], "A", "Human-like glycosylation.", "Hosts"],
        ["MEDIUM", "Pichia pastoris expression is commonly induced with", ["methanol", "IPTG", "galactose", "tetracycline"], "A", "AOX1 promoter.", "Hosts"],
        ["HARD", "Steps with yields of 90%, 80% and 85% give an overall yield of about", ["61%", "85%", "75%", "255%"], "A", "0.9 × 0.8 × 0.85.", "Yield"],
        ["HARD", "Specific activity rising from 10 to 1500 U/mg is a purification of", ["150-fold", "1490-fold", "15-fold", "1500-fold"], "A", "1500/10.", "Purification"],
      ],
    },
    "Food, clinical and industrial microbiology": {
      lesson: [
        { id: "food", type: "table", caption: "Food microbiology", headers: ["Product or concern", "Microbes"], rows: [["Curd and yoghurt", "Lactobacillus bulgaricus, Streptococcus thermophilus"], ["Idli and dosa batter", "Leuconostoc and yeasts"], ["Bread and beer", "Saccharomyces cerevisiae"], ["Vinegar", "Acetobacter"], ["Botulism risk in canning", "Clostridium botulinum; 12D process"]] },
        { id: "clin", type: "text", heading: "Clinical microbiology", body: "Diagnosis uses culture, staining, biochemical tests, MALDI-TOF mass spectrometry and PCR. Antibiotic susceptibility is tested by disc diffusion (Kirby–Bauer zone sizes) or broth dilution, which gives the minimum inhibitory concentration (MIC) — the lowest concentration with no visible growth." },
        { id: "ind", type: "text", heading: "Industrial and agricultural uses", body: "Single-cell protein (Spirulina), bioleaching of copper and gold by Acidithiobacillus ferrooxidans, biocontrol with Bacillus thuringiensis, and biofertilisers (Rhizobium, Azotobacter, phosphate solubilisers)." },
      ],
      mcqs: [
        ["EASY", "Curd formation from milk is due mainly to", ["lactic acid bacteria", "acetic acid bacteria", "moulds", "methanogens"], "A", "Lactobacillus.", "Food"],
        ["EASY", "Copper is bioleached from low-grade ores by", ["Acidithiobacillus ferrooxidans", "Lactobacillus", "Saccharomyces", "Rhizobium"], "A", "Iron oxidiser.", "Industrial"],
        ["MEDIUM", "In broth dilution, growth at 4 µg/mL but none at 8 µg/mL and above gives an MIC of", ["8 µg/mL", "4 µg/mL", "6 µg/mL", "16 µg/mL"], "A", "Lowest with no growth.", "Clinical"],
        ["MEDIUM", "Rapid identification of bacterial isolates by protein mass fingerprints uses", ["MALDI-TOF MS", "Gram staining", "ELISA", "flow cytometry"], "A", "Mass spectrometry.", "Clinical"],
        ["HARD", "A 12D process for spores with D = 0.25 min needs a lethality of", ["3 min", "12 min", "0.25 min", "48 min"], "A", "12 × 0.25.", "Canning"],
        ["HARD", "A widely used microbial biocontrol agent against insect larvae is", ["Bacillus thuringiensis", "Escherichia coli", "Acetobacter", "Streptococcus thermophilus"], "A", "Cry toxins.", "Industrial"],
      ],
    },
    "Screening for new microbial products": {
      lesson: [
        { id: "stages", type: "text", heading: "Primary and secondary screening", body: "Primary screening quickly finds organisms with the desired activity — the crowded-plate technique and zones of inhibition against test organisms for antibiotics, indicator dyes or clear zones for enzymes, and enrichment cultures. Secondary screening quantifies yield, stability and product properties in shake flasks." },
        { id: "src", type: "table", caption: "Sources and tools", headers: ["Approach", "Example"], rows: [["Soil actinomycetes", "Most natural antibiotics"], ["Extremophiles", "Taq polymerase from Thermus aquaticus"], ["Metagenomics", "Genes from unculturable microbes"], ["Genome mining", "Biosynthetic gene clusters (e.g. antiSMASH)"], ["High-throughput screening", "Microtitre plates, droplet microfluidics"], ["Strain improvement", "UV or NTG mutagenesis, metabolic engineering"]] },
      ],
      mcqs: [
        ["EASY", "Most natural antibiotics have been found in", ["soil actinomycetes", "viruses", "red algae", "mammalian cells"], "A", "Streptomyces.", "Sources"],
        ["EASY", "Taq polymerase was obtained from", ["Thermus aquaticus", "E. coli", "Bacillus subtilis", "Pyrococcus only"], "A", "Hot springs.", "Extremophiles"],
        ["MEDIUM", "The crowded-plate technique detects", ["antibiotic producers by inhibition zones", "enzyme kinetics", "plasmid copy number", "cell size"], "A", "Primary screening.", "Primary screening"],
        ["MEDIUM", "Studying genes extracted directly from environmental DNA is", ["metagenomics", "transcriptomics of pure cultures", "proteomics", "karyotyping"], "A", "Unculturable microbes.", "Tools"],
        ["HARD", "Screening 10 000 isolates with a 0.5% hit rate gives about", ["50 hits", "5 hits", "500 hits", "0.5 hits"], "A", "10 000 × 0.005.", "Hit rate"],
        ["HARD", "Screening 100 000 compounds in 384-well plates needs at least", ["261 plates", "260 plates", "100 plates", "384 plates"], "A", "100 000/384 = 260.4, rounded up.", "HTS"],
      ],
    },
  },
};
