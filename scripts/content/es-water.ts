// ES · Statistics, Environmental Chemistry, Water Resources and Wastewater topics not shared with other branches: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ES_WATER: Record<string, Record<string, TopicContent>> = {
  "Probability and Statistics": {
    "Skewness, kurtosis and multiple regression": {
      lesson: [
        { id: "mom", type: "formula", label: "Central moments", expression: "m_r = (1/n)Σ(x − x̄)^r;  skewness g₁ = m₃/m₂^(3/2);  kurtosis b₂ = m₄/m₂²  (normal: g₁ = 0, b₂ = 3)" },
        { id: "shape", type: "text", heading: "Reading the shape", body: "Positive skew means a long right tail with mean > median > mode, typical of pollutant concentrations, which are often log-normal. Kurtosis above 3 (leptokurtic) means heavy tails; below 3 (platykurtic) means a flat peak. Pearson's skewness (mean − mode)/σ is a quick alternative." },
        { id: "mr", type: "formula", label: "Multiple regression", expression: "y = b₀ + b₁x₁ + … + b_kx_k (least squares);  R² = 1 − SS_res/SS_tot;  adjusted R² = 1 − (1 − R²)(n − 1)/(n − k − 1)" },
        { id: "tip", type: "callout", variant: "tip", body: "Adding predictors never lowers R², so compare models with adjusted R²." },
      ],
      mcqs: [
        ["EASY", "A distribution with a long right tail has", ["positive skewness", "negative skewness", "zero skewness", "kurtosis of exactly 3"], "A", "Mean is pulled right.", "Skewness"],
        ["EASY", "The kurtosis b₂ of a normal distribution is", ["3", "0", "1", "6"], "A", "Mesokurtic reference.", "Kurtosis"],
        ["MEDIUM", "For the data 1, 2, 3, 10 the second central moment m₂ is", ["12.5", "4", "16.7", "50"], "A", "Deviations −3, −2, −1, 6; Σd² = 50; 50/4.", "Moments"],
        ["MEDIUM", "A model with R² = 0.80, n = 25 and k = 4 predictors has an adjusted R² of", ["0.76", "0.80", "0.84", "0.70"], "A", "1 − 0.2 × 24/20.", "Regression"],
        ["HARD", "The moment coefficient of skewness g₁ for 1, 2, 3, 10 is about", ["1.02", "0.36", "3.6", "−1.02"], "A", "m₃ = 45; 45/12.5^1.5.", "Skewness"],
        ["HARD", "The kurtosis b₂ of the same data is about", ["2.23", "3.00", "27.9", "1.12"], "A", "m₄ = 348.5; 348.5/156.25.", "Kurtosis"],
      ],
    },
    "Risk and reliability": {
      lesson: [
        { id: "ret", type: "formula", label: "Return period and risk", expression: "P(exceed in a year) = 1/T;  risk over n years R = 1 − (1 − 1/T)ⁿ" },
        { id: "rel", type: "formula", label: "System reliability", expression: "series R = ΠR_i;  parallel R = 1 − Π(1 − R_i);  constant failure rate R(t) = e^(−λt), MTBF = 1/λ" },
        { id: "risk", type: "text", heading: "Risk in environmental design", body: "Designers trade the cost of a larger structure (spillway, levee, treatment unit) against the probability of failure during its life. Redundant units in parallel raise reliability sharply; units in series lower it." },
      ],
      mcqs: [
        ["EASY", "A 100-year flood has an annual exceedance probability of", ["0.01", "0.1", "0.001", "1"], "A", "1/T.", "Return period"],
        ["EASY", "Two components in series have a system reliability equal to", ["the product of their reliabilities", "the sum of their reliabilities", "the larger reliability", "the smaller reliability"], "A", "Both must work.", "Reliability"],
        ["MEDIUM", "Pumps of reliability 0.90 and 0.95 in series give a reliability of", ["0.855", "0.995", "0.925", "0.950"], "A", "0.9 × 0.95.", "Series"],
        ["MEDIUM", "The same two pumps in parallel give a reliability of", ["0.995", "0.855", "0.950", "0.975"], "A", "1 − 0.1 × 0.05.", "Parallel"],
        ["HARD", "The risk that a 50-year flood occurs at least once in 25 years is about", ["0.40", "0.50", "0.02", "0.64"], "A", "1 − 0.98²⁵.", "Risk"],
        ["HARD", "A blower with λ = 0.001 per hour has a reliability over 500 h of about", ["0.61", "0.50", "0.37", "0.95"], "A", "e^(−0.5).", "Exponential"],
      ],
    },
  },

  "Fundamentals of Environmental Chemistry": {
    "Chemical bonding and organic molecules": {
      lesson: [
        { id: "bond", type: "text", heading: "Bonding", body: "Ionic bonds form between metals and non-metals (NaCl); covalent bonds share electrons (CH₄); polar covalent bonds such as O–H give water its dipole and hydrogen bonding, which explains its high boiling point, heat capacity and solvent power." },
        { id: "org", type: "table", caption: "Functional groups", headers: ["Group", "Example", "Environmental note"], rows: [["Alkane", "Methane", "Greenhouse gas, landfill gas"], ["Aromatic ring", "Benzene, PAHs", "Carcinogenic, persistent"], ["Alcohol –OH", "Ethanol", "Readily biodegradable"], ["Carboxylic acid –COOH", "Acetic acid", "Volatile fatty acids in digesters"], ["Halogenated", "PCBs, chloroform", "Persistent; disinfection by-products"]] },
        { id: "thod", type: "formula", label: "Theoretical oxygen demand", expression: "CₐH_bO_c + (a + b/4 − c/2)O₂ → aCO₂ + (b/2)H₂O;  glucose: 180 g needs 6 × 32 = 192 g O₂" },
      ],
      mcqs: [
        ["EASY", "Water's high boiling point for its molar mass is due to", ["hydrogen bonding", "ionic bonding", "metallic bonding", "its low polarity"], "A", "O–H dipoles.", "Bonding"],
        ["EASY", "Polycyclic aromatic hydrocarbons are a concern because they are", ["persistent and carcinogenic", "highly volatile and harmless", "inorganic salts", "readily biodegradable sugars"], "A", "Fused aromatic rings.", "Organics"],
        ["MEDIUM", "90 g of glucose (C₆H₁₂O₆) is", ["0.5 mol", "1 mol", "2 mol", "0.25 mol"], "A", "M = 180 g/mol.", "Moles"],
        ["MEDIUM", "Volatile fatty acids such as acetic acid contain the group", ["–COOH", "–OH only", "–NH₂", "–CHO"], "A", "Carboxylic acid.", "Functional groups"],
        ["HARD", "A 300 mg/L glucose solution has a theoretical oxygen demand of", ["320 mg/L", "300 mg/L", "281 mg/L", "192 mg/L"], "A", "300 × 192/180.", "ThOD"],
        ["HARD", "Complete oxidation of one mole of CH₄ needs", ["2 mol O₂", "1 mol O₂", "1.5 mol O₂", "4 mol O₂"], "A", "1 + 4/4.", "ThOD"],
      ],
    },
    "Concentration, activity and chemical equilibria": {
      lesson: [
        { id: "units", type: "formula", label: "Concentration units", expression: "mol/L = (mg/L)/(1000 × M);  meq/L = (mg/L)/equivalent weight;  mg/L as CaCO₃ = meq/L × 50" },
        { id: "act", type: "formula", label: "Activity", expression: "ionic strength I = ½Σc_iz_i²;  Debye–Hückel limiting law log γ = −0.51z²√I (25 °C);  activity a = γc" },
        { id: "eq", type: "text", heading: "Equilibrium", body: "For aA + bB ⇌ cC + dD, K = a_C^c a_D^d/(a_A^a a_B^b). Le Chatelier: adding product or removing reactant shifts the reaction back. In dilute natural waters activities ≈ concentrations, but in seawater and brines the correction matters." },
      ],
      mcqs: [
        ["EASY", "A solution's ionic strength depends on concentrations and", ["the square of ionic charges", "molar masses", "temperature only", "colour"], "A", "½Σcz².", "Activity"],
        ["EASY", "One meq/L of hardness equals", ["50 mg/L as CaCO₃", "100 mg/L as CaCO₃", "20 mg/L as CaCO₃", "1 mg/L as CaCO₃"], "A", "Equivalent weight of CaCO₃ = 50.", "Units"],
        ["MEDIUM", "40 mg/L of Ca²⁺ expressed as CaCO₃ is", ["100 mg/L", "40 mg/L", "80 mg/L", "200 mg/L"], "A", "40/20 = 2 meq/L × 50.", "Units"],
        ["MEDIUM", "The ionic strength of 0.01 M CaCl₂ is", ["0.03 M", "0.01 M", "0.02 M", "0.05 M"], "A", "½(0.01 × 4 + 0.02 × 1).", "Ionic strength"],
        ["HARD", "By the limiting law, the activity coefficient of Na⁺ in 0.01 M NaCl is about", ["0.89", "0.99", "0.51", "0.79"], "A", "10^(−0.051).", "Activity"],
        ["HARD", "For the same ionic strength, a divalent ion's log γ compared with a monovalent ion's is", ["4 times as negative", "twice as negative", "the same", "half as negative"], "A", "z² dependence.", "Activity"],
      ],
    },
    "Thermodynamics and kinetics of environmental reactions": {
      lesson: [
        { id: "g", type: "formula", label: "Free energy", expression: "ΔG° = −RT ln K;  ΔG = ΔG° + RT ln Q  (reaction proceeds forward when ΔG < 0, i.e. Q < K)" },
        { id: "k", type: "formula", label: "Rate laws", expression: "zero order C = C₀ − kt;  first order C = C₀e^(−kt), t½ = 0.693/k;  second order 1/C = 1/C₀ + kt" },
        { id: "arr", type: "formula", label: "Temperature", expression: "Arrhenius k = A e^(−Eₐ/RT);  environmental form k_T = k₂₀ θ^(T − 20)  (θ ≈ 1.047 for BOD)" },
        { id: "note", type: "callout", variant: "note", body: "Thermodynamics says whether a reaction can happen; kinetics says how fast. Many favourable reactions (e.g. ammonium oxidation) are slow without microbes." },
      ],
      mcqs: [
        ["EASY", "A reaction is spontaneous at constant T and P when", ["ΔG < 0", "ΔG > 0", "K < 1 always", "ΔH > 0 always"], "A", "Free-energy criterion.", "Thermodynamics"],
        ["EASY", "The half-life of a first-order reaction", ["is independent of initial concentration", "doubles with concentration", "is zero", "halves with concentration"], "A", "0.693/k.", "Kinetics"],
        ["MEDIUM", "A pollutant decaying at k = 0.1 per day has a half-life of about", ["6.9 days", "10 days", "0.69 days", "3.5 days"], "A", "0.693/0.1.", "Kinetics"],
        ["MEDIUM", "After 20 days at k = 0.1 per day, the fraction remaining is about", ["0.135", "0.5", "0.25", "0.018"], "A", "e^(−2).", "Kinetics"],
        ["HARD", "A reaction with ΔG° = −20 kJ/mol at 298 K has an equilibrium constant of about", ["3.2 × 10³", "3.2 × 10⁻³", "8.1", "20"], "A", "exp(20000/(8.314 × 298)).", "Equilibrium"],
        ["HARD", "For a second-order reaction, a plot that gives a straight line is", ["1/C against t", "ln C against t", "C against t", "C² against t"], "A", "1/C = 1/C₀ + kt.", "Rate laws"],
      ],
    },
  },

  "Principles of Water Chemistry": {
    "Acid–base equilibria and buffers": {
      lesson: [
        { id: "ph", type: "formula", label: "pH", expression: "pH = −log[H⁺];  K_w = [H⁺][OH⁻] = 10⁻¹⁴ at 25 °C, so pH + pOH = 14" },
        { id: "weak", type: "formula", label: "Weak acids", expression: "HA ⇌ H⁺ + A⁻, Kₐ = [H⁺][A⁻]/[HA];  dilute weak acid [H⁺] ≈ √(KₐC)" },
        { id: "hh", type: "formula", label: "Buffers (Henderson–Hasselbalch)", expression: "pH = pKₐ + log([A⁻]/[HA]);  buffer capacity is greatest at pH = pKₐ" },
        { id: "nat", type: "text", heading: "Natural waters", body: "Most natural waters are buffered near pH 6.5–8.5 by the carbonate system. Acid mine drainage and acid rain overwhelm the buffer where alkalinity is low." },
      ],
      mcqs: [
        ["EASY", "A 0.01 M HCl solution has a pH of", ["2", "1", "12", "0.01"], "A", "Strong acid fully dissociates.", "pH"],
        ["EASY", "A buffer resists pH change best when pH is", ["equal to pKₐ", "far above pKₐ", "far below pKₐ", "14"], "A", "Equal acid and base.", "Buffers"],
        ["MEDIUM", "A solution with pOH 4 has a pH of", ["10", "4", "18", "7"], "A", "14 − 4.", "pH"],
        ["MEDIUM", "A 0.1 M weak acid with Kₐ = 10⁻⁵ has a pH of about", ["3", "5", "1", "2"], "A", "√(10⁻⁶) = 10⁻³.", "Weak acids"],
        ["HARD", "An acetate buffer (pKₐ 4.76) with [A⁻]/[HA] = 10 has a pH of", ["5.76", "3.76", "4.76", "14.76"], "A", "4.76 + 1.", "Henderson–Hasselbalch"],
        ["HARD", "Diluting that buffer tenfold with pure water changes its pH", ["very little", "by +1", "by −1", "to 7 exactly"], "A", "The ratio is unchanged.", "Buffers"],
      ],
    },
    "Carbonate system and alkalinity": {
      lesson: [
        { id: "sp", type: "formula", label: "Carbonate species", expression: "CO₂(aq)/H₂CO₃* ⇌ HCO₃⁻ ⇌ CO₃²⁻;  pK₁ = 6.35, pK₂ = 10.33 (25 °C)" },
        { id: "alk", type: "formula", label: "Alkalinity", expression: "Alk = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻] − [H⁺]  (eq/L);  P to pH 8.3, total T to pH ≈ 4.5" },
        { id: "tab", type: "table", caption: "Alkalinity from P and T (mg/L as CaCO₃)", headers: ["Case", "OH⁻", "CO₃²⁻", "HCO₃⁻"], rows: [["P = 0", "0", "0", "T"], ["P < T/2", "0", "2P", "T − 2P"], ["P = T/2", "0", "2P", "0"], ["P > T/2", "2P − T", "2(T − P)", "0"], ["P = T", "T", "0", "0"]] },
        { id: "dom", type: "callout", variant: "tip", body: "Below pH 6.35 H₂CO₃* dominates, between 6.35 and 10.33 bicarbonate dominates, above 10.33 carbonate dominates." },
      ],
      mcqs: [
        ["EASY", "At pH 8, the dominant carbonate species is", ["HCO₃⁻", "CO₃²⁻", "H₂CO₃*", "CO₂ gas"], "A", "Between pK₁ and pK₂.", "Species"],
        ["EASY", "Total alkalinity is found by titrating with acid to a pH of about", ["4.5", "8.3", "10.3", "7.0"], "A", "Methyl orange end point.", "Alkalinity"],
        ["MEDIUM", "A sample with P = 0 and T = 200 mg/L as CaCO₃ contains bicarbonate alkalinity of", ["200 mg/L", "100 mg/L", "0", "400 mg/L"], "A", "All bicarbonate.", "P and T"],
        ["MEDIUM", "A sample with P = 50 and T = 200 mg/L has carbonate alkalinity of", ["100 mg/L", "50 mg/L", "150 mg/L", "200 mg/L"], "A", "P < T/2: CO₃ = 2P.", "P and T"],
        ["HARD", "At pH 7.35, the fraction of (H₂CO₃* + HCO₃⁻) present as HCO₃⁻ is about", ["0.91", "0.50", "0.09", "0.99"], "A", "Ratio 10^(7.35 − 6.35) = 10; 10/11.", "Speciation"],
        ["HARD", "A sample with P = 150 and T = 200 mg/L has hydroxide alkalinity of", ["100 mg/L", "50 mg/L", "150 mg/L", "0"], "A", "P > T/2: OH = 2P − T.", "P and T"],
      ],
    },
    "Solubility of gases in water": {
      lesson: [
        { id: "henry", type: "formula", label: "Henry's law", expression: "C = K_H × p_gas;  O₂: K_H ≈ 1.3 × 10⁻³ mol/L·atm at 25 °C;  p = x × P_total" },
        { id: "fac", type: "text", heading: "Factors", body: "Gas solubility falls as temperature and salinity rise and grows with partial pressure. Saturated DO is about 14.6 mg/L at 0 °C, 9.1 mg/L at 20 °C and 7.6 mg/L at 30 °C, which is why warm, polluted rivers suffer oxygen stress." },
        { id: "use", type: "callout", variant: "note", body: "Aeration and stripping (of CO₂, H₂S, NH₃, VOCs) both rely on driving the dissolved concentration towards its Henry's-law equilibrium." },
      ],
      mcqs: [
        ["EASY", "Raising water temperature makes dissolved oxygen saturation", ["fall", "rise", "unchanged", "double"], "A", "Gases are less soluble when warm.", "Factors"],
        ["EASY", "Henry's law says dissolved gas concentration is proportional to", ["the gas's partial pressure", "the water's depth only", "the gas's molar mass", "pH"], "A", "C = K_H p.", "Henry's law"],
        ["MEDIUM", "Saturated DO in fresh water at 20 °C is about", ["9.1 mg/L", "14.6 mg/L", "4.5 mg/L", "21 mg/L"], "A", "Standard table value.", "Factors"],
        ["MEDIUM", "Compared with fresh water, seawater at the same temperature holds", ["less oxygen", "more oxygen", "the same oxygen", "no oxygen"], "A", "Salting-out.", "Factors"],
        ["HARD", "With K_H = 1.3 × 10⁻³ mol/L·atm and p_O₂ = 0.21 atm, the saturation DO is about", ["8.7 mg/L", "0.27 mg/L", "41 mg/L", "6.2 mg/L"], "A", "2.73 × 10⁻⁴ mol/L × 32 000 mg/mol.", "Henry's law"],
        ["HARD", "Doubling the partial pressure of oxygen above water (pure O₂ at 0.42 atm) would make saturation DO", ["double", "halve", "unchanged", "four times"], "A", "Linear in p.", "Henry's law"],
      ],
    },
    "Precipitation, complexation and redox reactions": {
      lesson: [
        { id: "ksp", type: "formula", label: "Solubility product", expression: "AₘBₙ ⇌ mA + nB, K_sp = [A]^m[B]^n;  for MX₂: s = (K_sp/4)^(1/3);  precipitation when ion product > K_sp" },
        { id: "cx", type: "text", heading: "Complexation", body: "Metals bind ligands (OH⁻, Cl⁻, CO₃²⁻, EDTA, humic acids). Complexation raises metal solubility and changes toxicity; free ions are usually the most bioavailable." },
        { id: "redox", type: "formula", label: "Redox", expression: "Nernst: E = E° − (0.0592/n) log Q (25 °C);  oxidation states: N in NH₄⁺ = −3, NO₃⁻ = +5;  Mn in MnO₄⁻ = +7" },
        { id: "seq", type: "callout", variant: "note", body: "As oxygen is used up, microbes use electron acceptors in order: O₂, NO₃⁻, Mn(IV), Fe(III), SO₄²⁻, then CO₂ (methanogenesis)." },
      ],
      mcqs: [
        ["EASY", "The oxidation state of nitrogen in nitrate is", ["+5", "−3", "+3", "0"], "A", "x − 6 = −1.", "Redox"],
        ["EASY", "A salt precipitates when its ion product", ["exceeds K_sp", "equals zero", "is below K_sp", "equals K_w"], "A", "Supersaturation.", "Precipitation"],
        ["MEDIUM", "After oxygen and nitrate are exhausted, the next common electron acceptors are", ["Mn(IV) and Fe(III)", "sulphate then oxygen", "CO₂ then nitrate", "chloride"], "A", "Redox ladder.", "Redox sequence"],
        ["MEDIUM", "Adding a common ion (e.g. F⁻ to a CaF₂ solution) makes CaF₂ solubility", ["fall", "rise", "unchanged", "infinite"], "A", "Common-ion effect.", "Precipitation"],
        ["HARD", "CaF₂ with K_sp = 3.9 × 10⁻¹¹ has a molar solubility of about", ["2.1 × 10⁻⁴ M", "6.2 × 10⁻⁶ M", "3.4 × 10⁻⁴ M", "9.8 × 10⁻¹² M"], "A", "(K_sp/4)^(1/3).", "Solubility"],
        ["HARD", "With K_sp(CaCO₃) = 10⁻⁸·⁴⁸ and [CO₃²⁻] = 10⁻⁴ M, the equilibrium Ca²⁺ is about", ["1.3 mg/L", "13 mg/L", "0.13 mg/L", "33 mg/L"], "A", "3.3 × 10⁻⁵ M × 40 000 mg/mol.", "Solubility"],
      ],
    },
    "Inorganic and organic contaminants": {
      lesson: [
        { id: "inorg", type: "table", caption: "Inorganic contaminants (IS 10500 acceptable limits)", headers: ["Contaminant", "Limit", "Effect"], rows: [["Fluoride", "1.0 mg/L (1.5 permissible)", "Dental and skeletal fluorosis"], ["Arsenic", "0.01 mg/L", "Skin lesions, cancer"], ["Nitrate (as NO₃⁻)", "45 mg/L", "Methaemoglobinaemia (blue-baby)"], ["Lead", "0.01 mg/L", "Neurotoxic"], ["Mercury", "0.001 mg/L", "Minamata disease"]] },
        { id: "org", type: "text", heading: "Organic contaminants", body: "Pesticides, VOCs (benzene, TCE), POPs (PCBs, dioxins), disinfection by-products (trihalomethanes) and emerging contaminants such as pharmaceuticals and PFAS. Hydrophobic compounds (high log K_ow) sorb to soil and bioaccumulate." },
        { id: "sorb", type: "formula", label: "Sorption and retardation", expression: "K_d = K_oc × f_oc;  retardation R = 1 + ρ_b K_d/n  (contaminant moves at groundwater velocity/R)" },
      ],
      mcqs: [
        ["EASY", "Excess fluoride in drinking water causes", ["fluorosis", "methaemoglobinaemia", "Minamata disease", "itai-itai disease"], "A", "Teeth and bones.", "Inorganic"],
        ["EASY", "Blue-baby syndrome is linked to high", ["nitrate", "fluoride", "chloride", "calcium"], "A", "Methaemoglobinaemia.", "Inorganic"],
        ["MEDIUM", "The IS 10500 acceptable limit for arsenic is", ["0.01 mg/L", "0.05 mg/L", "1.0 mg/L", "0.001 mg/L"], "A", "Revised from 0.05.", "Standards"],
        ["MEDIUM", "45 mg/L of nitrate as NO₃⁻ equals about", ["10 mg/L as N", "45 mg/L as N", "3 mg/L as N", "200 mg/L as N"], "A", "45 × 14/62.", "Units"],
        ["HARD", "With K_oc = 1000 L/kg and f_oc = 0.02, the distribution coefficient K_d is", ["20 L/kg", "50 000 L/kg", "0.02 L/kg", "1000 L/kg"], "A", "1000 × 0.02.", "Sorption"],
        ["HARD", "For that K_d, ρ_b = 1.6 kg/L and porosity 0.4, the retardation factor is", ["81", "21", "9", "33"], "A", "1 + 1.6 × 20/0.4.", "Retardation"],
      ],
    },
  },

  "Soil Chemistry": {
    "Soil organic matter and nutrients": {
      lesson: [
        { id: "som", type: "formula", label: "Organic matter", expression: "SOM ≈ 1.724 × organic carbon (Van Bemmelen factor);  mass of soil = area × depth × bulk density" },
        { id: "cn", type: "text", heading: "C:N ratio", body: "Residues with C:N below about 20–25 mineralise nitrogen quickly; wider ratios (straw, sawdust) immobilise N while microbes decompose them. Humus is stable, with C:N near 10–12." },
        { id: "nut", type: "table", caption: "Plant nutrients", headers: ["Group", "Elements"], rows: [["Primary macronutrients", "N, P, K"], ["Secondary macronutrients", "Ca, Mg, S"], ["Micronutrients", "Fe, Mn, Zn, Cu, B, Mo, Cl, Ni"]] },
      ],
      mcqs: [
        ["EASY", "The primary macronutrients are", ["N, P and K", "Ca, Mg and S", "Fe, Zn and Cu", "C, H and O"], "A", "Fertiliser grade.", "Nutrients"],
        ["EASY", "A residue with a high C:N ratio such as straw tends to", ["immobilise soil nitrogen", "release nitrogen rapidly", "raise soil pH sharply", "contain no carbon"], "A", "Microbes take up N.", "C:N ratio"],
        ["MEDIUM", "A soil with 1.2% organic carbon has organic matter of about", ["2.1%", "1.2%", "0.7%", "3.6%"], "A", "1.2 × 1.724.", "SOM"],
        ["MEDIUM", "Zinc and boron are classed as", ["micronutrients", "primary macronutrients", "secondary macronutrients", "non-essential"], "A", "Needed in trace amounts.", "Nutrients"],
        ["HARD", "Top 15 cm of 1 ha soil at bulk density 1.5 Mg/m³ with 0.1% N holds about", ["2.25 t N", "22.5 t N", "0.225 t N", "1.5 t N"], "A", "2250 t × 0.001.", "Nutrient stock"],
        ["HARD", "The C:N ratio of stable humus is closest to", ["10–12", "40–60", "80–100", "1–2"], "A", "Typical value.", "C:N ratio"],
      ],
    },
    "Cation exchange capacity, base saturation and SAR": {
      lesson: [
        { id: "cec", type: "text", heading: "Cation exchange capacity", body: "Negatively charged clay and humus hold exchangeable cations (Ca²⁺, Mg²⁺, K⁺, Na⁺, H⁺, Al³⁺). CEC, in cmol(+)/kg, rises with clay content (montmorillonite ≫ kaolinite) and organic matter." },
        { id: "f", type: "formula", label: "Indices", expression: "base saturation = (Ca + Mg + K + Na)/CEC × 100;  ESP = Na/CEC × 100;  SAR = Na/√((Ca + Mg)/2)  (meq/L)" },
        { id: "class", type: "table", caption: "Salt-affected soils", headers: ["Soil", "EC (dS/m)", "ESP", "pH"], rows: [["Saline", "> 4", "< 15", "< 8.5"], ["Sodic (alkali)", "< 4", "> 15", "> 8.5"], ["Saline-sodic", "> 4", "> 15", "≈ 8.5"]] },
        { id: "gyp", type: "callout", variant: "tip", body: "Sodic soils are reclaimed with gypsum: Ca²⁺ replaces exchangeable Na⁺, which is then leached." },
      ],
      mcqs: [
        ["EASY", "CEC is usually expressed in", ["cmol(+)/kg", "mg/L", "dS/m", "kg/ha"], "A", "Charge per mass.", "CEC"],
        ["EASY", "Sodic soils are reclaimed mainly with", ["gypsum", "urea", "sulphur-free lime only", "sodium chloride"], "A", "Ca replaces Na.", "Reclamation"],
        ["MEDIUM", "A soil with ESP > 15, EC < 4 dS/m and pH > 8.5 is", ["sodic", "saline", "normal", "acid sulphate"], "A", "Alkali soil.", "Classification"],
        ["MEDIUM", "Ca 8, Mg 3, K 0.5 and Na 0.5 cmol(+)/kg with CEC 20 give a base saturation of", ["60%", "40%", "12%", "100%"], "A", "12/20.", "Base saturation"],
        ["HARD", "Irrigation water with Na 12, Ca 5 and Mg 3 meq/L has an SAR of", ["6", "1.5", "3", "12"], "A", "12/√4.", "SAR"],
        ["HARD", "For the soil above, the exchangeable sodium percentage is", ["2.5%", "5%", "0.5%", "25%"], "A", "0.5/20.", "ESP"],
      ],
    },
  },

  "Atmospheric Chemistry": {
    "Atmospheric composition and trace species": {
      lesson: [
        { id: "comp", type: "table", caption: "Dry air", headers: ["Gas", "Volume fraction"], rows: [["N₂", "78.08%"], ["O₂", "20.95%"], ["Ar", "0.93%"], ["CO₂", "≈ 420 ppm"], ["CH₄", "≈ 1.9 ppm"], ["N₂O", "≈ 0.34 ppm"]] },
        { id: "conv", type: "formula", label: "Unit conversion", expression: "µg/m³ = ppm × M × 1000/24.45  (25 °C, 1 atm);  residence time τ = burden/removal rate" },
        { id: "oh", type: "text", heading: "Trace species", body: "The hydroxyl radical OH, formed when ozone photolyses in moist air, oxidises CO, CH₄, SO₂ and VOCs and is called the detergent of the atmosphere. Short-lived species vary strongly in space; long-lived ones such as CO₂ are well mixed." },
      ],
      mcqs: [
        ["EASY", "The most abundant gas in dry air after nitrogen is", ["oxygen", "argon", "carbon dioxide", "water vapour"], "A", "20.95%.", "Composition"],
        ["EASY", "The species called the detergent of the atmosphere is", ["the OH radical", "argon", "N₂", "CFC-12"], "A", "Main oxidant.", "Trace species"],
        ["MEDIUM", "Argon makes up about", ["0.93% of dry air", "9.3% of dry air", "0.03% of dry air", "78% of dry air"], "A", "Third most abundant.", "Composition"],
        ["MEDIUM", "A well-mixed gas usually has", ["a long residence time", "a residence time of minutes", "no sinks at all", "a very high reactivity"], "A", "Time to mix globally.", "Residence time"],
        ["HARD", "0.1 ppm of SO₂ (M = 64) at 25 °C is about", ["262 µg/m³", "26 µg/m³", "640 µg/m³", "157 µg/m³"], "A", "0.1 × 64 × 1000/24.45.", "Conversion"],
        ["HARD", "A CO burden of 360 Tg removed at 2700 Tg/yr has a residence time of about", ["49 days", "7.5 years", "0.13 days", "1 year"], "A", "360/2700 × 365.", "Residence time"],
      ],
    },
    "Tropospheric ozone and photochemical smog": {
      lesson: [
        { id: "cyc", type: "formula", label: "NOx photostationary cycle", expression: "NO₂ + hν → NO + O;  O + O₂ → O₃;  NO + O₃ → NO₂ + O₂;  [O₃] = J[NO₂]/(k[NO])" },
        { id: "voc", type: "text", heading: "Role of VOCs", body: "The cycle alone gives little ozone. VOCs form peroxy radicals that convert NO to NO₂ without consuming O₃, so ozone builds up. Peroxyacetyl nitrate (PAN), aldehydes and secondary aerosol complete photochemical smog, which peaks on sunny afternoons downwind of cities." },
        { id: "reg", type: "callout", variant: "note", body: "In NOx-limited (rural) air cutting NOx cuts ozone; in VOC-limited (urban core) air cutting NOx can briefly raise ozone because less NO titrates it." },
      ],
      mcqs: [
        ["EASY", "Photochemical smog needs sunlight, NOx and", ["VOCs", "argon", "CFCs only", "nitrogen gas"], "A", "Precursors.", "Smog"],
        ["EASY", "An eye irritant typical of photochemical smog is", ["PAN", "N₂", "argon", "helium"], "A", "Peroxyacetyl nitrate.", "Smog"],
        ["MEDIUM", "Photochemical ozone usually peaks", ["in the afternoon", "just before dawn", "at midnight", "in heavy rain"], "A", "Needs hours of sunlight.", "Diurnal"],
        ["MEDIUM", "VOCs raise ozone mainly by", ["converting NO to NO₂ via peroxy radicals", "photolysing O₂ directly", "absorbing ozone", "removing sunlight"], "A", "No O₃ consumed.", "Mechanism"],
        ["HARD", "With J = 0.48 min⁻¹, k = 26.6 ppm⁻¹min⁻¹ and [NO₂] = [NO], the photostationary O₃ is about", ["0.018 ppm", "0.18 ppm", "12.8 ppm", "0.0018 ppm"], "A", "0.48/26.6.", "Photostationary"],
        ["HARD", "In a VOC-limited urban core, a modest NOx cut can briefly", ["raise ozone", "eliminate ozone", "have no effect on any species", "remove all VOCs"], "A", "Less NO titration.", "Regimes"],
      ],
    },
  },

  "Global Water Resources": {
    "Global water distribution, threats and conservation": {
      lesson: [
        { id: "dist", type: "table", caption: "Global water", headers: ["Store", "Share"], rows: [["Oceans (saline)", "≈ 97.5%"], ["Fresh water", "≈ 2.5%"], ["– ice caps and glaciers", "≈ 69% of fresh"], ["– groundwater", "≈ 30% of fresh"], ["– lakes, rivers, soil, air", "≈ 1% of fresh"]] },
        { id: "fm", type: "formula", label: "Falkenmark index", expression: "per-capita renewable water (m³/yr): > 1700 adequate; < 1700 stress; < 1000 scarcity; < 500 absolute scarcity" },
        { id: "threat", type: "text", heading: "Threats and conservation", body: "Over-extraction of aquifers, pollution, climate-driven changes in monsoon and glacier melt, and growing demand threaten supply. Conservation includes rainwater harvesting, managed aquifer recharge, efficient irrigation, leak control, reuse and demand pricing." },
      ],
      mcqs: [
        ["EASY", "About what share of the Earth's water is fresh?", ["2.5%", "25%", "0.25%", "50%"], "A", "Oceans hold ~97.5%.", "Distribution"],
        ["EASY", "Most fresh water is stored in", ["ice caps and glaciers", "rivers", "the atmosphere", "lakes"], "A", "≈ 69%.", "Distribution"],
        ["MEDIUM", "By the Falkenmark index, 800 m³ per person per year indicates", ["water scarcity", "adequate water", "absolute scarcity", "no stress"], "A", "Between 500 and 1000.", "Falkenmark"],
        ["MEDIUM", "A region with 1.4 × 10¹² m³/yr of renewable water and 1.4 × 10⁹ people has", ["1000 m³ per person per year", "100 m³ per person per year", "10 000 m³ per person per year", "1700 m³ per person per year"], "A", "Ratio.", "Falkenmark"],
        ["HARD", "If 0.3% of fresh water (2.5% of 1.386 × 10⁹ km³) is in lakes and rivers, that volume is about", ["1.04 × 10⁵ km³", "1.04 × 10⁷ km³", "3.5 × 10⁷ km³", "4.2 × 10³ km³"], "A", "1.386 × 10⁹ × 0.025 × 0.003.", "Distribution"],
        ["HARD", "Managed aquifer recharge mainly addresses", ["groundwater depletion", "ozone depletion", "noise", "ocean acidification"], "A", "Puts water back underground.", "Conservation"],
      ],
    },
  },

  "Water Supply": {
    Desalination: {
      lesson: [
        { id: "tech", type: "table", caption: "Desalination methods", headers: ["Method", "Principle", "Typical energy"], rows: [["Reverse osmosis (RO)", "Pressure above osmotic pushes water through a membrane", "3–4 kWh/m³ (seawater)"], ["Multi-stage flash (MSF)", "Brine flashes in stages of falling pressure", "High, thermal"], ["Multi-effect distillation (MED)", "Vapour from one effect heats the next", "Thermal"], ["Electrodialysis (ED)", "Ions pulled through ion-exchange membranes", "Brackish water"]] },
        { id: "osm", type: "formula", label: "Osmotic pressure", expression: "van 't Hoff π = iCRT;  seawater (35 g/L) ≈ 27 bar;  minimum energy ≈ π per m³ of permeate" },
        { id: "ro", type: "formula", label: "RO performance", expression: "recovery r = Q_p/Q_f;  salt rejection = 1 − C_p/C_f;  brine (full rejection) C_b = C_f/(1 − r)" },
        { id: "env", type: "callout", variant: "note", body: "Brine discharge, chemical pretreatment and energy use are the main environmental impacts of desalination." },
      ],
      mcqs: [
        ["EASY", "Reverse osmosis works by applying pressure", ["greater than the osmotic pressure", "less than the osmotic pressure", "equal to zero", "only to the permeate"], "A", "Reverses natural osmosis.", "RO"],
        ["EASY", "Multi-stage flash is a", ["thermal desalination process", "membrane process", "ion-exchange process", "freezing process"], "A", "Flashing brine.", "Methods"],
        ["MEDIUM", "An RO unit cutting 35 000 mg/L to 350 mg/L has a salt rejection of", ["99%", "1%", "90%", "99.9%"], "A", "1 − 350/35 000.", "Rejection"],
        ["MEDIUM", "Treating 35 g/L seawater at 40% recovery with full rejection gives brine of about", ["58 g/L", "49 g/L", "87.5 g/L", "35 g/L"], "A", "35/0.6.", "Brine"],
        ["HARD", "van 't Hoff for 35 g/L NaCl (i = 2) at 298 K gives an osmotic pressure of about", ["30 bar", "15 bar", "60 bar", "3 bar"], "A", "2 × 0.599 × 0.08314 × 298.", "Osmotic pressure"],
        ["HARD", "At an osmotic pressure of 27 bar, the thermodynamic minimum energy per m³ of permeate is about", ["0.75 kWh", "7.5 kWh", "0.075 kWh", "27 kWh"], "A", "2.7 MJ/3.6.", "Energy"],
      ],
    },
  },

  "Wastewater Engineering": {
    "Eutrophication and lake stratification": {
      lesson: [
        { id: "eut", type: "text", heading: "Eutrophication", body: "Nutrient enrichment, usually by phosphorus in fresh water, causes algal blooms; when they die, decomposition depletes hypolimnetic oxygen, kills fish and releases more P from sediments. Blue-green algae (cyanobacteria) can produce toxins." },
        { id: "strat", type: "text", heading: "Stratification", body: "In summer a warm epilimnion floats over a cold, dense hypolimnion, separated by the thermocline (metalimnion). In temperate lakes the layers mix in spring and autumn turnover when temperatures equalise near 4 °C." },
        { id: "tp", type: "formula", label: "Mixed-lake phosphorus", expression: "steady state C = W/(Q + v_s A);  Redfield ratio C:N:P = 106:16:1 (molar), N:P ≈ 7:1 by mass" },
        { id: "class", type: "table", caption: "Trophic state by total P", headers: ["State", "TP (µg/L)"], rows: [["Oligotrophic", "< 10"], ["Mesotrophic", "10–20"], ["Eutrophic", "> 20"]] },
      ],
      mcqs: [
        ["EASY", "The nutrient that usually limits algal growth in fresh-water lakes is", ["phosphorus", "nitrogen gas", "carbon", "calcium"], "A", "P is scarce.", "Eutrophication"],
        ["EASY", "The layer separating epilimnion and hypolimnion is the", ["thermocline", "littoral zone", "benthic zone", "photic zone"], "A", "Steep temperature gradient.", "Stratification"],
        ["MEDIUM", "Oxygen depletion in a eutrophic lake is most severe in the", ["hypolimnion in late summer", "epilimnion at noon", "inflow stream", "surface film in winter"], "A", "Decay below the thermocline.", "Stratification"],
        ["MEDIUM", "The Redfield N:P molar ratio is", ["16:1", "7:1", "106:1", "1:16"], "A", "106:16:1.", "Stoichiometry"],
        ["HARD", "A lake receiving 2000 kg P/yr with Q = 10⁷ m³/yr, v_s = 10 m/yr and A = 10⁶ m² has a steady TP of", ["100 µg/L", "200 µg/L", "10 µg/L", "50 µg/L"], "A", "2 × 10⁹ mg/(2 × 10¹⁰ L).", "Phosphorus model"],
        ["HARD", "That lake would be classed as", ["eutrophic", "oligotrophic", "mesotrophic", "ultra-oligotrophic"], "A", "> 20 µg/L.", "Trophic state"],
      ],
    },
    "River pollution and the oxygen sag curve": {
      lesson: [
        { id: "mix", type: "formula", label: "Mixing", expression: "C_mix = (Q_rC_r + Q_wC_w)/(Q_r + Q_w)  for BOD and DO;  initial deficit D₀ = DO_sat − DO_mix" },
        { id: "sp", type: "formula", label: "Streeter–Phelps", expression: "D_t = (k_dL₀/(k_r − k_d))(e^(−k_dt) − e^(−k_rt)) + D₀e^(−k_rt)" },
        { id: "crit", type: "formula", label: "Critical point", expression: "t_c = (1/(k_r − k_d)) ln[(k_r/k_d)(1 − D₀(k_r − k_d)/(k_dL₀))];  D_c = (k_d/k_r)L₀e^(−k_dt_c)" },
        { id: "zones", type: "text", heading: "Zones", body: "Downstream of an outfall a river passes through zones of degradation, active decomposition (the DO minimum), recovery and clean water. Self-purification ratio f = k_r/k_d." },
      ],
      mcqs: [
        ["EASY", "The lowest point of the oxygen sag curve occurs at the", ["critical time, where deoxygenation equals reaeration", "outfall", "source of the river", "point where BOD is zero"], "A", "dD/dt = 0.", "Sag curve"],
        ["EASY", "The self-purification constant f equals", ["k_r/k_d", "k_d/k_r", "k_d × k_r", "L₀/D₀"], "A", "Reaeration over deoxygenation.", "Constants"],
        ["MEDIUM", "A river (4 m³/s, BOD_u 3 mg/L) receives waste (1 m³/s, BOD_u 30 mg/L). The mixed BOD_u is", ["8.4 mg/L", "16.5 mg/L", "6.0 mg/L", "33 mg/L"], "A", "(12 + 30)/5.", "Mixing"],
        ["MEDIUM", "With river DO 8.0 and waste DO 2.0 mg/L in the same flows and DO_sat 9.1 mg/L, the initial deficit is", ["2.3 mg/L", "1.1 mg/L", "6.8 mg/L", "4.1 mg/L"], "A", "DO_mix = 6.8.", "Mixing"],
        ["HARD", "With k_d = 0.25 and k_r = 0.5 per day (base e), the critical time is about", ["1.5 days", "2.8 days", "0.7 days", "4.0 days"], "A", "4 ln[2(1 − 2.3 × 0.25/(0.25 × 8.4))].", "Critical point"],
        ["HARD", "The minimum DO in that river is about", ["6.2 mg/L", "4.2 mg/L", "2.9 mg/L", "7.6 mg/L"], "A", "D_c = 0.5 × 8.4 × e^(−0.373) = 2.89; 9.1 − 2.89.", "Critical point"],
      ],
    },
    "Population forecasting": {
      lesson: [
        { id: "m", type: "formula", label: "Methods", expression: "arithmetic P_n = P₀ + n x̄;  geometric P_n = P₀(1 + r)ⁿ, r = (P_last/P_first)^(1/t) − 1;  incremental P_n = P₀ + n x̄ + n(n + 1)ȳ/2" },
        { id: "use", type: "text", heading: "Choosing a method", body: "Arithmetic increase suits old, saturated cities; geometric suits young, fast-growing towns; incremental increase is a balance between them. Logistic curves model a city approaching a saturation population. Design periods are typically 30 years for water and sewerage." },
        { id: "ex", type: "example", title: "Census data", question: "Population: 40 000 (1991), 50 000 (2001), 62 000 (2011), 75 000 (2021). Forecast 2031.", steps: ["Increases: 10 000, 12 000, 13 000; x̄ = 11 667.", "Arithmetic: 75 000 + 11 667 = 86 667.", "Increments of increase: 2000, 1000; ȳ = 1500. Incremental: 75 000 + 11 667 + 1500 = 88 167.", "Geometric: r = (75/40)^(1/3) − 1 = 0.233; 75 000 × 1.233 = 92 480."], answer: "≈ 86 700 (arithmetic), 88 200 (incremental), 92 500 (geometric)" },
      ],
      mcqs: [
        ["EASY", "The arithmetic increase method suits", ["large, old, saturated cities", "new industrial towns", "villages only", "any city with doubling growth"], "A", "Constant increment.", "Methods"],
        ["EASY", "The geometric increase method assumes a constant", ["percentage growth rate", "absolute increase", "population", "death rate only"], "A", "Compound growth.", "Methods"],
        ["MEDIUM", "For the data 40 000, 50 000, 62 000, 75 000 at decade steps, the arithmetic forecast for the next decade is about", ["86 700", "88 200", "92 500", "80 000"], "A", "75 000 + 35 000/3.", "Arithmetic"],
        ["MEDIUM", "For the same data the incremental-increase forecast is about", ["88 200", "86 700", "92 500", "90 000"], "A", "+ 11 667 + 1500.", "Incremental"],
        ["HARD", "The geometric forecast for the same data is about", ["92 500", "88 200", "86 700", "97 000"], "A", "75 000 × (75/40)^(1/3).", "Geometric"],
        ["HARD", "Among the three methods, the one that typically gives the highest forecast for a growing town is", ["geometric", "arithmetic", "incremental", "they always agree"], "A", "Compound growth.", "Comparison"],
      ],
    },
    "Sewer and storm-water drain design": {
      lesson: [
        { id: "flow", type: "formula", label: "Flows", expression: "sanitary peak = peak factor × average (Babbitt PF = 5/P^0.2, P in thousands);  storm Q = CiA/360 (m³/s; i mm/h, A ha)" },
        { id: "pipe", type: "formula", label: "Manning, full circular pipe", expression: "Q = (1/n)(πD²/4)(D/4)^(2/3)S^(1/2);  D = [4^(5/3) Q n/(π S^(1/2))]^(3/8)" },
        { id: "vel", type: "table", caption: "Velocity limits", headers: ["Limit", "Value"], rows: [["Self-cleansing (sanitary)", "≥ 0.6 m/s"], ["Self-cleansing (storm)", "0.75–0.9 m/s"], ["Maximum (scour)", "≈ 2.5–3 m/s"]] },
        { id: "sys", type: "callout", variant: "note", body: "Separate systems carry sewage and storm water in different pipes; combined systems carry both and spill in heavy rain (combined sewer overflows)." },
      ],
      mcqs: [
        ["EASY", "The minimum self-cleansing velocity in a sanitary sewer is about", ["0.6 m/s", "0.06 m/s", "3 m/s", "6 m/s"], "A", "Prevents deposition.", "Velocity"],
        ["EASY", "Peak runoff from a small catchment is usually estimated with the", ["rational method", "Babbitt formula", "Streeter–Phelps model", "Hardy Cross method"], "A", "Q = CiA.", "Storm water"],
        ["MEDIUM", "A 12 ha catchment with C = 0.6 and i = 50 mm/h gives a peak runoff of", ["1.0 m³/s", "0.1 m³/s", "10 m³/s", "3.6 m³/s"], "A", "0.6 × 50 × 12/360.", "Rational method"],
        ["MEDIUM", "Babbitt's peak factor for a population of 32 000 is", ["2.5", "5.0", "1.5", "3.2"], "A", "5/32^0.2.", "Peak factor"],
        ["HARD", "A sewer to carry 0.2 m³/s running full with n = 0.013 and S = 0.002 needs a diameter of about", ["0.53 m", "0.40 m", "0.75 m", "0.30 m"], "A", "[4^(5/3) × 0.2 × 0.013/(π × 0.0447)]^(3/8).", "Manning"],
        ["HARD", "The full-flow velocity in that sewer is about", ["0.90 m/s", "0.45 m/s", "1.8 m/s", "0.25 m/s"], "A", "0.2/(π/4 × 0.533²).", "Manning"],
      ],
    },
    "Tertiary treatment and nutrient removal": {
      lesson: [
        { id: "nit", type: "formula", label: "Nitrogen removal", expression: "nitrification NH₄⁺ → NO₂⁻ → NO₃⁻: 4.57 g O₂ and 7.14 g alkalinity (as CaCO₃) per g N;  denitrification (anoxic) returns 3.57 g alkalinity per g N" },
        { id: "p", type: "text", heading: "Phosphorus removal", body: "Enhanced biological P removal (EBPR) uses an anaerobic zone where phosphate-accumulating organisms release P and store VFAs, then an aerobic zone where they take up excess P. Chemical removal precipitates P with alum, ferric salts or lime." },
        { id: "alum", type: "formula", label: "Alum dose", expression: "Al³⁺ + PO₄³⁻ → AlPO₄;  alum Al₂(SO₄)₃·14H₂O (M ≈ 594) supplies 2 Al per mole" },
        { id: "other", type: "table", caption: "Other tertiary processes", headers: ["Process", "Removes"], rows: [["Filtration, membranes", "Residual SS, pathogens"], ["Activated carbon", "Refractory organics, colour"], ["Ammonia stripping (pH ≈ 11)", "NH₃"], ["Breakpoint chlorination (≈ 7.6 Cl₂ : 1 NH₃-N)", "Ammonia"]] },
      ],
      mcqs: [
        ["EASY", "Denitrification takes place under", ["anoxic conditions", "strongly aerobic conditions", "UV light", "high pH stripping"], "A", "Nitrate as electron acceptor.", "Nitrogen"],
        ["EASY", "Phosphate-accumulating organisms need an alternating sequence of", ["anaerobic then aerobic zones", "aerobic then UV zones", "two aerobic zones", "chlorination then filtration"], "A", "EBPR.", "Phosphorus"],
        ["MEDIUM", "Nitrifying 30 mg/L of NH₄⁺-N needs about", ["137 mg/L of oxygen", "30 mg/L of oxygen", "86 mg/L of oxygen", "214 mg/L of oxygen"], "A", "30 × 4.57.", "Nitrification"],
        ["MEDIUM", "That nitrification consumes alkalinity of about", ["214 mg/L as CaCO₃", "137 mg/L as CaCO₃", "107 mg/L as CaCO₃", "30 mg/L as CaCO₃"], "A", "30 × 7.14.", "Nitrification"],
        ["HARD", "Removing 5 mg/L of P at an Al:P molar ratio of 1.5 needs alum (M = 594) of about", ["72 mg/L", "48 mg/L", "144 mg/L", "15 mg/L"], "A", "0.161 mmol P × 1.5/2 × 594.", "Chemical P removal"],
        ["HARD", "Ammonia stripping is effective at pH near 11 because", ["NH₄⁺ converts to volatile NH₃", "nitrate forms", "ammonia becomes ionic", "bacteria nitrify faster"], "A", "pKₐ ≈ 9.25.", "Stripping"],
      ],
    },
    "Industrial effluents and CETPs": {
      lesson: [
        { id: "ind", type: "table", caption: "Typical industrial effluents", headers: ["Industry", "Key pollutants"], rows: [["Tannery", "Chromium, sulphide, high TDS"], ["Textile dyeing", "Colour, TDS, alkalinity"], ["Distillery", "Very high BOD/COD spent wash"], ["Dairy", "Fats, proteins, high BOD"], ["Pulp and paper", "Lignin, colour, AOX"], ["Electroplating", "Cyanide, heavy metals"]] },
        { id: "pe", type: "formula", label: "Population equivalent", expression: "PE = industrial BOD load (kg/d)/per-capita BOD (≈ 0.08 kg/person·d in India)" },
        { id: "trt", type: "text", heading: "Treatment", body: "Equalisation evens out flow and strength. Hexavalent chromium is reduced to Cr(III) with SO₂ or bisulphite at pH 2–3, then precipitated as Cr(OH)₃ at pH 8–9. Cyanide is destroyed by alkaline chlorination. Common effluent treatment plants (CETPs) serve clusters of small units that cannot afford their own plants." },
      ],
      mcqs: [
        ["EASY", "Chromium is a characteristic pollutant of", ["tanneries", "dairies", "sugar mills", "breweries"], "A", "Chrome tanning.", "Industries"],
        ["EASY", "A CETP is built mainly to serve", ["clusters of small industries", "one large refinery", "domestic sewage only", "thermal power plants only"], "A", "Shared treatment.", "CETP"],
        ["MEDIUM", "Hexavalent chromium is treated by", ["reduction to Cr(III) at low pH, then precipitation", "aeration only", "chlorination at low pH", "activated sludge alone"], "A", "Two-step.", "Treatment"],
        ["MEDIUM", "Cyanide from electroplating is commonly destroyed by", ["alkaline chlorination", "acidification", "settling", "anaerobic digestion"], "A", "CN⁻ → CNO⁻ → CO₂ + N₂.", "Treatment"],
        ["HARD", "An industry discharging 500 m³/d at 1600 mg/L BOD has a population equivalent (80 g/person·d) of", ["10 000", "1000", "100 000", "6400"], "A", "800 kg/d/0.08.", "Population equivalent"],
        ["HARD", "A CETP receives 200 m³/d at 2000, 300 m³/d at 1000 and 500 m³/d at 400 mg/L BOD. The blended BOD is", ["900 mg/L", "1133 mg/L", "700 mg/L", "1000 mg/L"], "A", "900 kg/1000 m³.", "Blending"],
      ],
    },
    "Wastewater recycling, sewage farming and zero liquid discharge": {
      lesson: [
        { id: "reuse", type: "text", heading: "Reuse", body: "Treated wastewater is reused for irrigation, industrial cooling, toilet flushing, groundwater recharge and, after advanced treatment, potable supply. The level of treatment must match the exposure risk." },
        { id: "farm", type: "text", heading: "Sewage farming", body: "Land application uses soil and crops to remove nutrients and organics. Risks are pathogens, heavy metals, salinity and sewage sickness (clogging) of the soil. Land area = annual volume/allowable hydraulic loading." },
        { id: "zld", type: "formula", label: "Zero liquid discharge", expression: "pretreatment → RO (stages) → reject to evaporator/crystalliser → solids;  overall recovery = r₁ + (1 − r₁)r₂" },
        { id: "tip", type: "callout", variant: "tip", body: "ZLD recovers almost all water, but the evaporator stage is energy-hungry, so maximising membrane recovery first cuts cost." },
      ],
      mcqs: [
        ["EASY", "Zero liquid discharge means", ["no liquid effluent leaves the plant", "no solid waste is produced", "no water is used", "untreated discharge to land"], "A", "Water recovered, salts as solids.", "ZLD"],
        ["EASY", "Sewage sickness refers to", ["clogging of soil from continued sewage application", "a disease from drinking RO water", "corrosion of sewers", "algal blooms"], "A", "Pores choked.", "Sewage farming"],
        ["MEDIUM", "A major health risk of using raw sewage for irrigation is", ["pathogens", "excess dissolved oxygen", "low turbidity", "lack of nutrients"], "A", "Faecal contamination.", "Reuse"],
        ["MEDIUM", "The final stage of a typical ZLD plant is", ["evaporation and crystallisation", "primary sedimentation", "chlorination", "screening"], "A", "Concentrate to solids.", "ZLD"],
        ["HARD", "A first RO stage at 75% recovery followed by a second stage recovering 50% of its reject gives an overall recovery of", ["87.5%", "62.5%", "125%", "80%"], "A", "0.75 + 0.25 × 0.5.", "ZLD"],
        ["HARD", "Applying 1000 m³/d of effluent at a hydraulic loading of 2 m/yr needs about", ["18 ha", "1.8 ha", "180 ha", "50 ha"], "A", "365 000 m³/2 m = 182 500 m².", "Land application"],
      ],
    },
  },
};
