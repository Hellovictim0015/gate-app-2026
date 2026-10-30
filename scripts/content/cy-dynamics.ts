// CY · Solutions and Electrochemistry, Phase Equilibria, Statistical Thermodynamics, Kinetics and Surfaces topics not
// shared with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CY_DYNAMICS: Record<string, Record<string, TopicContent>> = {
  "Solutions and Electrochemistry": {
    "Ideal and non-ideal solutions: Raoult's and Henry's laws": {
      lesson: [
        { id: "laws", type: "formula", label: "Laws", expression: "Raoult (solvent, ideal): p_A = x_Ap_A*;  Henry (dilute solute): p_B = K_Hx_B;  vapour composition y_A = x_Ap_A*/p" },
        { id: "dev", type: "text", heading: "Deviations", body: "Weaker A–B attractions give positive deviations (higher vapour pressure; ethanol–water, minimum-boiling azeotrope); stronger A–B attractions give negative deviations (acetone–chloroform, maximum-boiling azeotrope)." },
        { id: "col", type: "formula", label: "Colligative properties", expression: "ΔT_b = iK_bm;  ΔT_f = iK_fm (water K_f = 1.86, K_b = 0.512 K·kg/mol);  π = icRT" },
      ],
      mcqs: [
        ["EASY", "Raoult's law applies best to the", ["solvent in dilute solutions", "solute in dilute solutions", "gas phase only", "solids"], "A", "x_A → 1.", "Laws"],
        ["EASY", "Acetone–chloroform mixtures show", ["negative deviation from Raoult's law", "positive deviation", "ideal behaviour", "immiscibility"], "A", "H-bonding between them.", "Deviations"],
        ["MEDIUM", "0.5 m NaCl (i = 2) lowers the freezing point of water by about", ["1.86 K", "0.93 K", "3.72 K", "0.51 K"], "A", "1.86 × 2 × 0.5.", "Colligative"],
        ["MEDIUM", "The osmotic pressure of 0.1 M glucose at 298 K is about", ["2.4 atm", "0.24 atm", "24 atm", "1 atm"], "A", "cRT.", "Colligative"],
        ["HARD", "With p_A* = 100 kPa, p_B* = 40 kPa and x_A = 0.4, the total vapour pressure is", ["64 kPa", "70 kPa", "40 kPa", "76 kPa"], "A", "40 + 24.", "Raoult"],
        ["HARD", "The mole fraction of A in that vapour is about", ["0.625", "0.4", "0.375", "0.5"], "A", "40/64.", "Raoult"],
      ],
    },
    "Electrochemical cells and standard electrode potentials": {
      lesson: [
        { id: "cell", type: "text", heading: "Cells", body: "In a galvanic cell oxidation occurs at the anode and reduction at the cathode; electrolytic cells drive non-spontaneous reactions. Potentials are measured against the standard hydrogen electrode (0 V). The Daniell cell Zn|Zn²⁺||Cu²⁺|Cu has E° = 0.34 − (−0.76) = 1.10 V." },
        { id: "f", type: "formula", label: "Relations", expression: "E°_cell = E°_cathode − E°_anode;  ΔG° = −nFE°;  ln K = nFE°/RT;  Faraday: m = MIt/(nF)" },
      ],
      mcqs: [
        ["EASY", "In a galvanic cell, reduction occurs at the", ["cathode", "anode", "salt bridge", "both electrodes"], "A", "Definition.", "Cells"],
        ["EASY", "The standard hydrogen electrode has potential", ["0 V", "1 V", "−0.76 V", "0.34 V"], "A", "Reference.", "Reference"],
        ["MEDIUM", "The standard emf of the Daniell cell is", ["1.10 V", "0.42 V", "−1.10 V", "0.76 V"], "A", "0.34 + 0.76.", "Potentials"],
        ["MEDIUM", "ΔG° for the Daniell cell (n = 2) is about", ["−212 kJ/mol", "−106 kJ/mol", "+212 kJ/mol", "−21 kJ/mol"], "A", "−nFE°.", "Thermodynamics"],
        ["HARD", "The equilibrium constant of the Daniell reaction at 298 K is about", ["10³⁷", "10¹⁸", "10⁷", "10⁷⁴"], "A", "exp(2 × 1.10/0.0257).", "Equilibrium"],
        ["HARD", "Passing 2 A for 1 h through CuSO₄ deposits copper of about", ["2.37 g", "4.74 g", "1.18 g", "0.66 g"], "A", "63.5 × 7200/(2 × 96 485).", "Faraday"],
      ],
    },
    "Nernst equation and cell thermodynamics": {
      lesson: [
        { id: "n", type: "formula", label: "Nernst equation", expression: "E = E° − (RT/nF) ln Q = E° − (0.0592/n) log₁₀Q at 25 °C" },
        { id: "th", type: "formula", label: "Temperature coefficient", expression: "ΔS = nF(∂E/∂T)_p;  ΔH = −nF[E − T(∂E/∂T)_p]" },
        { id: "conc", type: "callout", variant: "note", body: "Concentration cells (same electrodes, different concentrations) give E = (0.0592/n) log(c_high/c_low); the hydrogen electrode gives E = −0.0592 pH." },
      ],
      mcqs: [
        ["EASY", "At equilibrium, the cell emf is", ["zero", "E°", "maximum", "0.0592 V"], "A", "Q = K.", "Nernst"],
        ["EASY", "A hydrogen electrode potential (p_H₂ = 1 bar) varies with pH as", ["−0.0592 pH", "+0.0592 pH", "independent of pH", "−pH"], "A", "Nernst.", "Nernst"],
        ["MEDIUM", "A Ag⁺ concentration cell with 0.1 M and 0.001 M gives emf about", ["0.118 V", "0.059 V", "0.236 V", "0"], "A", "0.0592 × 2.", "Concentration cells"],
        ["MEDIUM", "The entropy change of a cell reaction is obtained from", ["the temperature coefficient of emf", "the emf alone", "Faraday's law", "the conductivity"], "A", "nF dE/dT.", "Thermodynamics"],
        ["HARD", "A Daniell cell with [Zn²⁺] = 1 M and [Cu²⁺] = 0.01 M has emf about", ["1.04 V", "1.16 V", "1.10 V", "0.98 V"], "A", "1.10 − 0.0296 × 2.", "Nernst"],
        ["HARD", "With dE/dT = −4 × 10⁻⁴ V/K and n = 2, ΔS is about", ["−77 J/K·mol", "+77 J/K·mol", "−39 J/K·mol", "−154 J/K·mol"], "A", "2 × 96 485 × (−4 × 10⁻⁴).", "Thermodynamics"],
      ],
    },
    "Potentiometric and conductometric titrations": {
      lesson: [
        { id: "pot", type: "text", heading: "Potentiometric titrations", body: "An indicator electrode tracks the analyte. The end point is the steepest point of the E–V curve (maximum dE/dV, zero d²E/dV²). For a weak acid, pH at half-equivalence equals pKa. For Fe²⁺–Ce⁴⁺, the equivalence potential is the weighted mean of the two formal potentials." },
        { id: "cond", type: "text", heading: "Conductometric titrations", body: "Conductance follows ion replacement. Titrating a strong acid with NaOH, fast H⁺ (λ ≈ 350 S·cm²/mol) is replaced by slow Na⁺ (≈ 50), so conductance falls, then rises after the end point as OH⁻ (≈ 199) accumulates — a V-shaped plot. Weak-acid and precipitation titrations give different shapes." },
        { id: "f", type: "formula", label: "Redox equivalence potential", expression: "E_eq = (n₁E₁° + n₂E₂°)/(n₁ + n₂)" },
      ],
      mcqs: [
        ["EASY", "In a potentiometric titration the end point is where", ["dE/dV is maximum", "E is zero", "E is maximum", "dE/dV is zero"], "A", "Steepest point.", "Potentiometric"],
        ["EASY", "Conductometric titration of HCl with NaOH gives a plot that is", ["V-shaped", "linear rising", "linear falling", "flat"], "A", "H⁺ replaced by Na⁺.", "Conductometric"],
        ["MEDIUM", "At half-equivalence in a weak acid titration, pH equals", ["pKa", "7", "14 − pKa", "pKa/2"], "A", "[HA] = [A⁻].", "Potentiometric"],
        ["MEDIUM", "Conductance falls before the end point in an HCl–NaOH titration because", ["H⁺ is replaced by slower Na⁺", "ions are removed", "OH⁻ is fast", "volume decreases"], "A", "Mobility.", "Conductometric"],
        ["HARD", "Fe²⁺ (E° = 0.77 V) titrated with Ce⁴⁺ (E° = 1.44 V) has an equivalence potential of about", ["1.11 V", "0.77 V", "1.44 V", "2.21 V"], "A", "(0.77 + 1.44)/2.", "Redox"],
        ["HARD", "The second derivative d²E/dV² at the end point is", ["zero (sign change)", "maximum", "minimum", "undefined always"], "A", "Inflection.", "Potentiometric"],
      ],
    },
    "Ionic mobility, conductivity and Kohlrausch's law": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "κ = G × (l/A) (cell constant);  Λ_m = κ/c;  ionic mobility u = λ/F;  transport number t₊ = λ₊/Λ°" },
        { id: "k", type: "formula", label: "Kohlrausch's laws", expression: "strong electrolytes Λ_m = Λ°_m − K√c;  independent migration Λ°_m = ν₊λ₊ + ν₋λ₋;  weak electrolytes α = Λ_m/Λ°_m, Ka = cα²/(1 − α)" },
        { id: "h", type: "callout", variant: "note", body: "H⁺ and OH⁻ have anomalously high mobilities because of proton hopping through hydrogen bonds (Grotthuss mechanism)." },
      ],
      mcqs: [
        ["EASY", "Molar conductivity is", ["κ/c", "κc", "c/κ", "κ²/c"], "A", "Definition.", "Definitions"],
        ["EASY", "H⁺ has unusually high mobility because of", ["the Grotthuss mechanism", "its large size", "its large mass", "ion pairing"], "A", "Proton hopping.", "Mobility"],
        ["MEDIUM", "Kohlrausch's √c law applies to", ["strong electrolytes", "weak electrolytes", "non-electrolytes", "gases"], "A", "Linear plot.", "Kohlrausch"],
        ["MEDIUM", "A cell of constant 1 cm⁻¹ with resistance 1000 Ω gives κ of", ["10⁻³ S/cm", "1 S/cm", "10³ S/cm", "10⁻⁶ S/cm"], "A", "(1/1000) × 1.", "Definitions"],
        ["HARD", "With Λ°(HCl) = 426.1, Λ°(NaAc) = 91.0 and Λ°(NaCl) = 126.4 S·cm²/mol, Λ°(HAc) is", ["390.7", "643.5", "461.5", "208.7"], "A", "426.1 + 91.0 − 126.4.", "Independent migration"],
        ["HARD", "0.01 M acetic acid with Λ_m = 16.3 S·cm²/mol has Ka about", ["1.8 × 10⁻⁵", "1.8 × 10⁻³", "4.2 × 10⁻²", "1.8 × 10⁻⁷"], "A", "α = 0.0417.", "Weak electrolytes"],
      ],
    },
    "Debye–Hückel–Onsager equation": {
      lesson: [
        { id: "dho", type: "formula", label: "Onsager equation (1:1 in water, 25 °C)", expression: "Λ_m = Λ°_m − (A + BΛ°_m)√c, A ≈ 60.2 S·cm²·mol⁻¹·(mol/L)^(−1/2), B ≈ 0.229 (mol/L)^(−1/2)" },
        { id: "eff", type: "text", heading: "Physical effects", body: "Two effects lower conductivity: the relaxation (asymmetry) effect — the ionic atmosphere lags behind the moving ion and pulls it back — and the electrophoretic effect — the atmosphere moves the opposite way, dragging solvent. At very high fields (Wien effect) or high frequencies (Debye–Falkenhagen effect) the atmosphere cannot form and conductivity rises." },
        { id: "len", type: "formula", label: "Debye length (water, 25 °C)", expression: "κ⁻¹ ≈ 0.304/√I nm (I in mol/L)" },
      ],
      mcqs: [
        ["EASY", "The Onsager equation explains the decrease of Λ_m with", ["√c", "c²", "1/c", "temperature"], "A", "Ionic atmosphere.", "Onsager"],
        ["EASY", "Conductivity rising at very high field strengths is the", ["Wien effect", "Hall effect", "Joule effect", "Seebeck effect"], "A", "Atmosphere stripped.", "Effects"],
        ["MEDIUM", "The two effects in the Onsager theory are the relaxation effect and the", ["electrophoretic effect", "Wien effect", "salt effect", "common-ion effect"], "A", "Theory.", "Effects"],
        ["MEDIUM", "The ionic strength of 0.05 M MgSO₄ is", ["0.2 M", "0.05 M", "0.1 M", "0.4 M"], "A", "½(0.05 × 4 × 2).", "Ionic strength"],
        ["HARD", "The Debye length in water at I = 0.01 M is about", ["3.0 nm", "0.3 nm", "30 nm", "1.0 nm"], "A", "0.304/0.1.", "Debye length"],
        ["HARD", "NaCl (Λ° = 126.4) at 0.001 M has, by Onsager, Λ_m about", ["123.6 S·cm²/mol", "126.4 S·cm²/mol", "117.5 S·cm²/mol", "112.3 S·cm²/mol"], "A", "126.4 − 89.15 × 0.0316.", "Onsager"],
      ],
    },
  },

  "Phase Equilibria": {
    "Clausius–Clapeyron equation": {
      lesson: [
        { id: "f", type: "formula", label: "Equations", expression: "Clapeyron dp/dT = ΔH/(TΔV);  Clausius–Clapeyron (vapour, ideal gas, V_l negligible): ln(p₂/p₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁)" },
        { id: "ice", type: "text", heading: "Water's anomaly", body: "Ice is less dense than water, so ΔV of melting is negative and the solid–liquid line slopes backwards: higher pressure lowers the melting point (about −0.0075 K/atm, i.e. dp/dT ≈ −133 atm/K)." },
      ],
      mcqs: [
        ["EASY", "The Clausius–Clapeyron equation relates vapour pressure to", ["temperature", "volume only", "pH", "composition"], "A", "ln p vs 1/T.", "Basics"],
        ["EASY", "Increasing pressure on ice near 0 °C", ["lowers its melting point", "raises its melting point", "has no effect", "makes it boil"], "A", "Negative ΔV.", "Water"],
        ["MEDIUM", "A plot of ln p against 1/T for a liquid has slope", ["−ΔH_vap/R", "ΔH_vap/R", "−R/ΔH_vap", "ΔS_vap"], "A", "Clausius–Clapeyron.", "Basics"],
        ["MEDIUM", "For ice melting, dp/dT is about", ["−133 atm/K", "+133 atm/K", "−1.3 atm/K", "−13 300 atm/K"], "A", "6010/(273 × −1.63 × 10⁻⁶ m³).", "Water"],
        ["HARD", "Water (ΔH_vap = 40.7 kJ/mol, 1 atm at 373 K) has a vapour pressure at 353 K of about", ["0.48 atm", "0.24 atm", "0.75 atm", "0.36 atm"], "A", "exp[−4895(1/353 − 1/373)].", "Calculation"],
        ["HARD", "Water boils at 0.5 atm at about", ["354 K", "363 K", "343 K", "333 K"], "A", "1/T = 1/373 + R ln 2/ΔH.", "Calculation"],
      ],
    },
    "One-component phase diagrams: H₂O, CO₂ and sulfur": {
      lesson: [
        { id: "tab", type: "table", caption: "Key points", headers: ["Substance", "Triple point", "Critical point", "Notes"], rows: [["H₂O", "0.01 °C, 611 Pa", "374 °C, 22.1 MPa", "Negative melting slope"], ["CO₂", "−56.6 °C, 5.11 atm", "31.1 °C, 73.8 bar", "Sublimes at 1 atm (−78.5 °C); supercritical extraction"], ["S", "Rhombic–monoclinic–liquid–vapour", "—", "Three stable triple points (one metastable)"]] },
        { id: "pr", type: "formula", label: "Phase rule (one component)", expression: "F = C − P + 2 = 3 − P:  one phase F = 2, two phases F = 1 (lines), three phases F = 0 (triple point)" },
      ],
      mcqs: [
        ["EASY", "At the triple point of a pure substance, the degrees of freedom are", ["0", "1", "2", "3"], "A", "F = 3 − 3.", "Phase rule"],
        ["EASY", "Dry ice at 1 atm", ["sublimes", "melts", "boils", "is liquid"], "A", "Triple point above 1 atm.", "CO₂"],
        ["MEDIUM", "Liquid CO₂ cannot exist below about", ["5.1 atm", "1 atm", "73.8 atm", "0.5 atm"], "A", "Triple-point pressure.", "CO₂"],
        ["MEDIUM", "The triple point of water is at", ["0.01 °C and 611 Pa", "0 °C and 1 atm", "100 °C and 1 atm", "374 °C and 22 MPa"], "A", "Definition.", "H₂O"],
        ["HARD", "The critical temperature of CO₂ is about", ["31 °C", "−57 °C", "374 °C", "−78 °C"], "A", "Supercritical above.", "CO₂"],
        ["HARD", "Sulfur has stable solid phases numbering", ["2 (rhombic and monoclinic)", "1", "3", "4"], "A", "Polymorphism.", "Sulfur"],
      ],
    },
    "Two-component liquid–vapour and liquid–liquid systems": {
      lesson: [
        { id: "lv", type: "text", heading: "Liquid–vapour", body: "Temperature–composition diagrams show liquid and vapour curves; the lever rule gives phase amounts. Positive deviations can give minimum-boiling azeotropes (ethanol–water, 95.6% at 78.2 °C); negative deviations give maximum-boiling azeotropes (HCl–water, 20.2% HCl). Azeotropes cannot be separated by simple distillation." },
        { id: "ll", type: "text", heading: "Liquid–liquid", body: "Partially miscible pairs have an upper critical solution temperature (phenol–water, ≈ 66 °C), a lower one (triethylamine–water, ≈ 18 °C) or both (nicotine–water, closed loop). Immiscible liquids boil when their vapour pressures add to the external pressure, allowing steam distillation below 100 °C." },
        { id: "f", type: "formula", label: "Lever rule and steam distillation", expression: "n_α/n_β = (x_β − x)/(x − x_α);  m_B/m_W = p_BM_B/(p_WM_W)" },
      ],
      mcqs: [
        ["EASY", "Ethanol–water forms a", ["minimum-boiling azeotrope", "maximum-boiling azeotrope", "ideal solution", "completely immiscible pair"], "A", "Positive deviation.", "Azeotropes"],
        ["EASY", "Steam distillation allows a substance to distil", ["below its normal boiling point", "only above 100 °C", "without water", "under high pressure"], "A", "Partial pressures add.", "Steam distillation"],
        ["MEDIUM", "Phenol–water shows", ["an upper critical solution temperature", "a lower critical solution temperature only", "complete miscibility at all T", "a closed loop"], "A", "≈ 66 °C.", "Liquid–liquid"],
        ["MEDIUM", "An azeotrope cannot be separated by simple distillation because", ["vapour and liquid have the same composition", "it does not boil", "it is solid", "it decomposes"], "A", "Constant boiling.", "Azeotropes"],
        ["HARD", "Steam distillation of aniline (p = 43 Torr, M = 93) with water (p = 717 Torr) gives aniline/water mass ratio about", ["0.31", "0.06", "3.2", "1.0"], "A", "43 × 93/(717 × 18).", "Steam distillation"],
        ["HARD", "Overall composition 0.5 splits into phases of 0.2 and 0.7. The fraction of the 0.7 phase is", ["0.6", "0.4", "0.5", "0.3"], "A", "Lever rule.", "Lever rule"],
      ],
    },
  },

  "Statistical Thermodynamics": {
    "Translational partition function and monatomic gases": {
      lesson: [
        { id: "q", type: "formula", label: "Translational partition function", expression: "q_trans = V/Λ³, Λ = h/√(2πmkT) (thermal wavelength);  Q = q^N/N!" },
        { id: "res", type: "formula", label: "Results for a monatomic ideal gas", expression: "U = (3/2)NkT;  C_V = (3/2)R;  Sackur–Tetrode S = R[ln(V/(N_AΛ³)) + 5/2] per mole (Ar at 298 K, 1 bar ≈ 155 J/K·mol)" },
      ],
      mcqs: [
        ["EASY", "The molar C_V of a monatomic ideal gas is", ["3R/2", "5R/2", "R", "3R"], "A", "Three translations.", "Results"],
        ["EASY", "The translational partition function is proportional to", ["V", "1/V", "V²", "independent of V"], "A", "V/Λ³.", "Partition function"],
        ["MEDIUM", "The thermal wavelength decreases with", ["higher temperature and mass", "lower temperature", "lower mass", "volume"], "A", "h/√(2πmkT).", "Thermal wavelength"],
        ["MEDIUM", "Doubling the volume of one mole of monatomic gas isothermally raises S by", ["R ln 2", "2R", "(3/2)R ln 2", "R"], "A", "Sackur–Tetrode.", "Entropy"],
        ["HARD", "The thermal wavelength of argon (40 u) at 298 K is about", ["0.016 nm", "0.16 nm", "1.6 nm", "0.0016 nm"], "A", "h/√(2πmkT).", "Thermal wavelength"],
        ["HARD", "The translational partition function of one argon atom in 1 L at 298 K is about", ["2.4 × 10²⁹", "2.4 × 10²⁰", "2.4 × 10³⁵", "6 × 10²³"], "A", "V/Λ³.", "Partition function"],
      ],
    },
    "Rotational, vibrational and electronic partition functions": {
      lesson: [
        { id: "rot", type: "formula", label: "Rotation (linear, T ≫ θ_rot)", expression: "q_rot = kT/(σhcB) = T/(σθ_rot);  σ = 1 heteronuclear, 2 homonuclear;  θ_rot = 1.4388B K (B in cm⁻¹)" },
        { id: "vib", type: "formula", label: "Vibration and electronic", expression: "q_vib = 1/(1 − e^(−hcν̃/kT)) (energies from the ground level);  q_elec ≈ ground-state degeneracy (O₂: 3)" },
        { id: "cv", type: "callout", variant: "note", body: "At room temperature rotations of light diatomics are fully active (C_V,rot = R) while most vibrations are frozen (q_vib ≈ 1); heavy molecules like I₂ have appreciable vibrational excitation. kT/hc = 207 cm⁻¹ at 298 K." },
      ],
      mcqs: [
        ["EASY", "The symmetry number of N₂ is", ["2", "1", "3", "0"], "A", "Homonuclear.", "Rotation"],
        ["EASY", "The ground electronic state of O₂ contributes q_elec of", ["3", "1", "2", "0"], "A", "Triplet.", "Electronic"],
        ["MEDIUM", "At room temperature, the vibrational partition function of HCl is close to", ["1", "20", "0", "100"], "A", "2990 cm⁻¹ ≫ kT/hc.", "Vibration"],
        ["MEDIUM", "θ_rot of N₂ (B = 2.0 cm⁻¹) is about", ["2.9 K", "29 K", "0.29 K", "290 K"], "A", "1.4388 × 2.0.", "Rotation"],
        ["HARD", "At 298 K, q_rot for HCl (B = 10.59 cm⁻¹) is about", ["19.6", "39", "9.8", "207"], "A", "207/10.59.", "Rotation"],
        ["HARD", "At 298 K, q_vib for I₂ (ν̃ = 214 cm⁻¹) is about", ["1.55", "1.00", "3.2", "0.65"], "A", "1/(1 − e^(−1.03)).", "Vibration"],
      ],
    },
  },

  "Kinetics and Reaction Dynamics": {
    "Parallel, opposing and consecutive reactions": {
      lesson: [
        { id: "par", type: "formula", label: "Parallel A → B (k₁), A → C (k₂)", expression: "decay constant k₁ + k₂;  [B]/[C] = k₁/k₂ at all times" },
        { id: "opp", type: "formula", label: "Opposing A ⇌ B", expression: "approach to equilibrium with rate constant k₁ + k₋₁;  K = k₁/k₋₁" },
        { id: "con", type: "formula", label: "Consecutive A → I → P", expression: "t_max = ln(k₁/k₂)/(k₁ − k₂);  [I]_max/[A]₀ = (k₁/k₂)^(k₂/(k₂ − k₁))" },
      ],
      mcqs: [
        ["EASY", "In parallel first-order reactions, the product ratio equals", ["the ratio of rate constants", "1", "the ratio of activation energies", "time-dependent always"], "A", "Branching.", "Parallel"],
        ["EASY", "For A ⇌ B, the equilibrium constant is", ["k₁/k₋₁", "k₋₁/k₁", "k₁k₋₁", "k₁ + k₋₁"], "A", "Detailed balance.", "Opposing"],
        ["MEDIUM", "With k₁ = 0.3 and k₂ = 0.1 s⁻¹ in parallel, the fraction of B formed is", ["75%", "25%", "33%", "50%"], "A", "0.3/0.4.", "Parallel"],
        ["MEDIUM", "The half-life of A in those parallel reactions is about", ["1.73 s", "2.31 s", "6.93 s", "0.69 s"], "A", "ln 2/0.4.", "Parallel"],
        ["HARD", "For A → I → P with k₁ = 0.2 and k₂ = 0.1 s⁻¹, I peaks at", ["6.9 s", "3.5 s", "10 s", "13.9 s"], "A", "ln 2/0.1.", "Consecutive"],
        ["HARD", "Its maximum concentration is", ["0.5[A]₀", "0.25[A]₀", "0.75[A]₀", "[A]₀"], "A", "2^(−1).", "Consecutive"],
      ],
    },
    "Steady-state approximation and complex mechanisms": {
      lesson: [
        { id: "ssa", type: "text", heading: "Approximations", body: "The steady-state approximation sets d[I]/dt ≈ 0 for reactive intermediates; pre-equilibrium assumes a fast reversible step before a slow one. The slowest step limits the rate. Chain reactions (initiation, propagation, termination) give fractional orders, e.g. H₂ + Br₂: rate = k[H₂][Br₂]^(1/2)/(1 + k′[HBr]/[Br₂])." },
        { id: "ea", type: "formula", label: "Apparent activation energy", expression: "pre-equilibrium A + B ⇌ I (K), I → P (k): rate = kK[A][B];  E_a,app = E_a(k) + ΔH°(pre-equilibrium)" },
      ],
      mcqs: [
        ["EASY", "The steady-state approximation assumes intermediate concentrations are", ["approximately constant", "zero", "large", "equal to reactants"], "A", "d[I]/dt ≈ 0.", "SSA"],
        ["EASY", "The overall rate of a multistep reaction is governed by the", ["rate-determining step", "fastest step", "last step always", "first step always"], "A", "Bottleneck.", "Mechanisms"],
        ["MEDIUM", "The initial order of the H₂ + Br₂ reaction with respect to Br₂ is", ["½", "1", "2", "0"], "A", "Chain mechanism.", "Chains"],
        ["MEDIUM", "Chain reactions consist of initiation, propagation and", ["termination", "inversion", "equilibration", "activation"], "A", "Three stages.", "Chains"],
        ["HARD", "A pre-equilibrium with ΔH° = −20 kJ/mol followed by a step with E_a = 50 kJ/mol has an apparent E_a of", ["30 kJ/mol", "70 kJ/mol", "50 kJ/mol", "−20 kJ/mol"], "A", "Sum.", "Apparent E_a"],
        ["HARD", "A negative apparent activation energy can arise when", ["an exothermic pre-equilibrium precedes a slow step", "the slow step is endothermic", "no intermediate exists", "temperature is constant"], "A", "Equilibrium shifts back.", "Apparent E_a"],
      ],
    },
    "Unimolecular reactions: Lindemann mechanism": {
      lesson: [
        { id: "mech", type: "formula", label: "Lindemann–Hinshelwood", expression: "A + M ⇌ A* + M (k₁, k₋₁);  A* → P (k₂);  k_uni = k₁k₂[M]/(k₋₁[M] + k₂)" },
        { id: "lim", type: "text", heading: "Limits", body: "At high pressure k_uni → k∞ = k₁k₂/k₋₁ (first order); at low pressure k_uni → k₁[M] (second order, activation limits). The fall-off occurs around [M]½ = k₂/k₋₁, where k_uni = k∞/2. RRK and RRKM theories improve the energy dependence of k₂." },
      ],
      mcqs: [
        ["EASY", "At high pressure, Lindemann unimolecular reactions are", ["first order", "second order", "zero order", "third order"], "A", "Activation fast.", "Limits"],
        ["EASY", "At low pressure, the rate-limiting step is", ["collisional activation", "decomposition of A*", "deactivation", "product diffusion"], "A", "Second order.", "Limits"],
        ["MEDIUM", "At [M] = k₂/k₋₁, k_uni equals", ["k∞/2", "k∞", "2k∞", "0"], "A", "Fall-off midpoint.", "Fall-off"],
        ["MEDIUM", "RRKM theory improves Lindemann by treating", ["the energy dependence of k₂", "collision frequency only", "solvent effects", "diffusion"], "A", "Microcanonical rates.", "Theory"],
        ["HARD", "With k₁ = 2 × 10⁵ M⁻¹s⁻¹, k₋₁ = 10⁹ M⁻¹s⁻¹ and k₂ = 10⁹ s⁻¹, k∞ is", ["2 × 10⁵ s⁻¹", "10⁹ s⁻¹", "2 × 10¹⁴ s⁻¹", "0.2 s⁻¹"], "A", "k₁k₂/k₋₁.", "Calculation"],
        ["HARD", "For the same constants at [M] = 0.01 M, k_uni is about", ["2 × 10³ s⁻¹", "2 × 10⁵ s⁻¹", "10⁷ s⁻¹", "20 s⁻¹"], "A", "Near k₁[M].", "Calculation"],
      ],
    },
    "Potential energy surfaces and transition state theory": {
      lesson: [
        { id: "pes", type: "text", heading: "Potential energy surfaces", body: "A PES gives energy as a function of nuclear positions. Reactants and products are minima; the transition state is a saddle point — a maximum along the reaction coordinate and a minimum in all other directions. Classical trajectories on the surface show how energy in translation and vibration promotes reaction (Polanyi rules)." },
        { id: "ey", type: "formula", label: "Eyring equation", expression: "k = (k_BT/h) e^(ΔS‡/R) e^(−ΔH‡/RT) = (k_BT/h) e^(−ΔG‡/RT);  k_BT/h ≈ 6.2 × 10¹² s⁻¹ at 298 K" },
      ],
      mcqs: [
        ["EASY", "The transition state on a PES is a", ["saddle point", "global minimum", "local minimum", "maximum in all directions"], "A", "One negative curvature.", "PES"],
        ["EASY", "The pre-factor k_BT/h at 298 K is about", ["6 × 10¹² s⁻¹", "6 × 10⁶ s⁻¹", "6 × 10¹⁸ s⁻¹", "1 s⁻¹"], "A", "Universal frequency.", "Eyring"],
        ["MEDIUM", "A large negative ΔS‡ suggests a transition state that is", ["highly ordered (associative)", "loose", "dissociative", "identical to reactants"], "A", "Loss of freedom.", "Activation parameters"],
        ["MEDIUM", "Polanyi's rules say that for a late barrier, reaction is best promoted by", ["vibrational energy", "translational energy only", "rotation only", "nothing"], "A", "Surface shape.", "Dynamics"],
        ["HARD", "A reaction with ΔG‡ = 80 kJ/mol at 298 K has k about", ["0.06 s⁻¹", "6 s⁻¹", "6 × 10⁻⁴ s⁻¹", "60 s⁻¹"], "A", "6.2 × 10¹² × e^(−32.3).", "Eyring"],
        ["HARD", "For a unimolecular reaction in solution, E_a relates to ΔH‡ by", ["E_a = ΔH‡ + RT", "E_a = ΔH‡", "E_a = ΔH‡ − RT", "E_a = ΔG‡"], "A", "Temperature dependence of k_BT/h.", "Activation parameters"],
      ],
    },
    "Kinetics of polymerisation": {
      lesson: [
        { id: "step", type: "formula", label: "Step-growth", expression: "Carothers: X̄ₙ = 1/(1 − p);  with stoichiometric imbalance r: X̄ₙ = (1 + r)/(1 + r − 2rp);  PDI → 2" },
        { id: "chain", type: "formula", label: "Free-radical chain growth", expression: "R_p = k_p[M](fk_d[I]/k_t)^(1/2);  kinetic chain length ν = k_p[M]/(2(fk_dk_t[I])^(1/2))" },
        { id: "liv", type: "callout", variant: "note", body: "Living polymerisations (anionic, controlled radical) lack termination, giving narrow distributions (PDI near 1) and block copolymers." },
      ],
      mcqs: [
        ["EASY", "High molecular weight in step-growth polymerisation requires", ["very high conversion", "low conversion", "radical initiators", "chain transfer agents"], "A", "Carothers.", "Step-growth"],
        ["EASY", "Living polymerisations lack", ["termination", "initiation", "propagation", "monomers"], "A", "Chains stay active.", "Living"],
        ["MEDIUM", "At 95% conversion, the Carothers degree of polymerisation is", ["20", "95", "100", "10"], "A", "1/0.05.", "Step-growth"],
        ["MEDIUM", "Quadrupling the initiator concentration in radical polymerisation multiplies the rate by", ["2", "4", "16", "½"], "A", "[I]^(1/2).", "Chain growth"],
        ["HARD", "At 99% conversion, the Carothers degree of polymerisation is", ["100", "99", "50", "200"], "A", "1/0.01.", "Step-growth"],
        ["HARD", "With r = 0.99 and complete conversion, X̄ₙ is about", ["199", "100", "99", "1000"], "A", "(1 + r)/(1 − r).", "Stoichiometry"],
      ],
    },
    "Kinetic isotope effects": {
      lesson: [
        { id: "pri", type: "text", heading: "Primary KIE", body: "Replacing H by D lowers the zero-point energy of the bond. If that bond breaks in the rate-determining step, the D compound reacts more slowly: k_H/k_D typically 2–8 at room temperature, larger if tunnelling contributes." },
        { id: "f", type: "formula", label: "Estimate", expression: "k_H/k_D ≈ exp[hc(ν̃_H − ν̃_D)/(2kT)],  ν̃_D ≈ ν̃_H/√2" },
        { id: "sec", type: "callout", variant: "note", body: "Secondary KIEs (bond not broken) are small, about 0.8–1.2, and report hybridisation changes at the labelled carbon." },
      ],
      mcqs: [
        ["EASY", "A large primary KIE indicates that the C–H bond is", ["broken in the rate-determining step", "unchanged", "formed only", "irrelevant"], "A", "ZPE loss.", "Primary"],
        ["EASY", "Deuterium substitution lowers the bond's", ["zero-point energy", "bond strength", "mass", "electronegativity"], "A", "Heavier.", "Origin"],
        ["MEDIUM", "Secondary KIEs are typically", ["0.8–1.2", "5–8", "above 20", "exactly 1"], "A", "Bond not broken.", "Secondary"],
        ["MEDIUM", "Unusually large KIEs (> 10) suggest", ["quantum tunnelling", "no bond breaking", "diffusion control", "pre-equilibrium"], "A", "Light particle.", "Tunnelling"],
        ["HARD", "A C–H stretch of 3000 cm⁻¹ gives a C–D stretch of about", ["2120 cm⁻¹", "1500 cm⁻¹", "3000 cm⁻¹", "4240 cm⁻¹"], "A", "÷√2.", "Frequencies"],
        ["HARD", "The resulting maximum primary KIE at 298 K is about", ["8", "2", "20", "1.4"], "A", "exp(1.4388 × 440/298).", "Estimate"],
      ],
    },
    "Fast reactions: relaxation and flow methods": {
      lesson: [
        { id: "meth", type: "table", caption: "Methods", headers: ["Method", "Time scale"], rows: [["Stopped flow", "≈ ms"], ["Temperature/pressure jump (relaxation)", "µs–ns"], ["Flash photolysis, pump–probe", "ns–fs"], ["NMR line-shape analysis", "ms–µs exchange"]] },
        { id: "relax", type: "formula", label: "Relaxation times", expression: "A ⇌ B: 1/τ = k₁ + k₋₁;  A + B ⇌ C: 1/τ = k₁([A]_eq + [B]_eq) + k₋₁" },
      ],
      mcqs: [
        ["EASY", "Temperature-jump experiments measure", ["relaxation back to equilibrium", "equilibrium constants only", "absorption spectra only", "diffusion coefficients"], "A", "Eigen.", "Relaxation"],
        ["EASY", "Femtosecond reactions are studied by", ["pump–probe laser spectroscopy", "stopped flow", "titration", "calorimetry"], "A", "Ultrafast.", "Methods"],
        ["MEDIUM", "For A ⇌ B, the relaxation time τ satisfies", ["1/τ = k₁ + k₋₁", "τ = k₁ + k₋₁", "1/τ = k₁k₋₁", "1/τ = k₁ − k₋₁"], "A", "First order.", "Relaxation"],
        ["MEDIUM", "The stopped-flow method is limited by the", ["mixing time (≈ ms)", "laser pulse width", "NMR frequency", "temperature"], "A", "Dead time.", "Methods"],
        ["HARD", "With τ = 10 µs and K = 4 for A ⇌ B, k₁ is", ["8 × 10⁴ s⁻¹", "2 × 10⁴ s⁻¹", "10⁵ s⁻¹", "4 × 10⁵ s⁻¹"], "A", "k₁ + k₋₁ = 10⁵, k₁ = 4k₋₁.", "Calculation"],
        ["HARD", "The corresponding k₋₁ is", ["2 × 10⁴ s⁻¹", "8 × 10⁴ s⁻¹", "2.5 × 10⁴ s⁻¹", "10⁴ s⁻¹"], "A", "10⁵/5.", "Calculation"],
      ],
    },
    "Diffusion-controlled reactions": {
      lesson: [
        { id: "smol", type: "formula", label: "Smoluchowski rate constant", expression: "k_D = 4π(D_A + D_B)(R_A + R_B)N_A;  with Stokes–Einstein and similar sizes k_D ≈ 8RT/(3η)" },
        { id: "txt", type: "text", heading: "Features", body: "When every encounter reacts, the rate is set by diffusion: k_D ≈ 10⁹–10¹⁰ M⁻¹s⁻¹ in water, inversely proportional to viscosity, with an activation energy close to that of viscous flow. The solvent cage keeps encounter pairs together for several collisions." },
      ],
      mcqs: [
        ["EASY", "Diffusion-controlled rate constants in water are about", ["10⁹–10¹⁰ M⁻¹s⁻¹", "10³ M⁻¹s⁻¹", "10¹⁵ M⁻¹s⁻¹", "1 M⁻¹s⁻¹"], "A", "Encounter limited.", "Magnitude"],
        ["EASY", "Raising solvent viscosity makes a diffusion-controlled rate", ["smaller", "larger", "unchanged", "zero"], "A", "∝ 1/η.", "Viscosity"],
        ["MEDIUM", "Molecules trapped together briefly by surrounding solvent illustrate the", ["cage effect", "salt effect", "isotope effect", "Wien effect"], "A", "Encounter pair.", "Features"],
        ["MEDIUM", "The activation energy of a diffusion-controlled reaction resembles that of", ["solvent viscous flow", "bond breaking", "ionisation", "photon absorption"], "A", "≈ 15–20 kJ/mol.", "Features"],
        ["HARD", "With k_D ≈ 8RT/3η, water (η = 0.89 mPa·s) at 298 K gives about", ["7.4 × 10⁹ M⁻¹s⁻¹", "7.4 × 10⁶ M⁻¹s⁻¹", "7.4 × 10¹² M⁻¹s⁻¹", "2.5 × 10⁸ M⁻¹s⁻¹"], "A", "8 × 8.314 × 298/(3 × 8.9 × 10⁻⁴) m³/mol·s.", "Calculation"],
        ["HARD", "With D_A = D_B = 10⁻⁹ m²/s and radii 0.5 nm each, Smoluchowski gives about", ["1.5 × 10¹⁰ M⁻¹s⁻¹", "1.5 × 10⁷ M⁻¹s⁻¹", "1.5 × 10¹³ M⁻¹s⁻¹", "3 × 10⁹ M⁻¹s⁻¹"], "A", "4π × 2 × 10⁻⁹ × 10⁻⁹ × N_A.", "Calculation"],
      ],
    },
    "Photophysical kinetics, quantum yield and quenching": {
      lesson: [
        { id: "qy", type: "formula", label: "Quantum yields", expression: "Φ_F = k_r/(k_r + k_nr + k_isc + …) = τ_F/τ₀;  photochemical Φ = molecules reacted/photons absorbed" },
        { id: "sv", type: "formula", label: "Stern–Volmer", expression: "I₀/I = 1 + K_SV[Q] = 1 + k_qτ₀[Q];  dynamic quenching also gives τ₀/τ = I₀/I; static quenching leaves τ unchanged" },
        { id: "ex", type: "callout", variant: "note", body: "Photochemical quantum yields can exceed 1 for chain reactions (H₂ + Cl₂ up to ~10⁶) and equal 2 for HI photolysis." },
      ],
      mcqs: [
        ["EASY", "In dynamic quenching, the fluorescence lifetime", ["decreases", "is unchanged", "increases", "becomes infinite"], "A", "Collisional.", "Quenching"],
        ["EASY", "A photochemical quantum yield greater than 1 indicates", ["a chain reaction", "inefficient absorption", "no reaction", "only fluorescence"], "A", "Secondary reactions.", "Quantum yield"],
        ["MEDIUM", "Static quenching differs from dynamic because it", ["leaves the lifetime unchanged", "shortens the lifetime", "lengthens the lifetime", "needs no quencher"], "A", "Ground-state complex.", "Quenching"],
        ["MEDIUM", "A fluorophore with τ_F = 4 ns and natural lifetime τ₀ = 20 ns has Φ_F of", ["0.2", "5", "0.8", "0.04"], "A", "τ_F/τ₀.", "Quantum yield"],
        ["HARD", "With τ₀ = 10 ns, k_q = 10¹⁰ M⁻¹s⁻¹ and [Q] = 0.01 M, I₀/I is", ["2", "1.1", "11", "1.01"], "A", "1 + 100 × 0.01.", "Stern–Volmer"],
        ["HARD", "1 J of 500 nm light contains photons numbering about", ["2.5 × 10¹⁸", "2.5 × 10¹⁵", "2.5 × 10²¹", "6 × 10²³"], "A", "λ/(hc).", "Photon counting"],
      ],
    },
  },

  "Surfaces and Interfaces": {
    "Physisorption and chemisorption": {
      lesson: [
        { id: "tab", type: "table", caption: "Comparison", headers: ["Feature", "Physisorption", "Chemisorption"], rows: [["Forces", "van der Waals", "Chemical bonds"], ["Enthalpy", "≈ 5–40 kJ/mol", "≈ 80–400 kJ/mol"], ["Layers", "Multilayer", "Monolayer"], ["Activation", "None", "Often activated"], ["Specificity", "Low", "High"], ["Reversibility", "Easily reversible", "Often irreversible"]] },
        { id: "t", type: "text", heading: "Temperature dependence", body: "Physisorption decreases steadily with temperature; activated chemisorption can first increase with temperature before falling. Adsorption is spontaneous with ΔS < 0, so ΔH must be negative (exothermic)." },
      ],
      mcqs: [
        ["EASY", "Physisorption involves", ["van der Waals forces", "covalent bonds", "ionic bonds", "nuclear forces"], "A", "Weak.", "Comparison"],
        ["EASY", "Chemisorption usually forms", ["a monolayer", "multilayers", "no layer", "bulk phases"], "A", "Bonding sites.", "Comparison"],
        ["MEDIUM", "Adsorption is generally exothermic because", ["ΔS < 0 and ΔG < 0 require ΔH < 0", "ΔS > 0", "it absorbs heat", "it is non-spontaneous"], "A", "Gibbs relation.", "Thermodynamics"],
        ["MEDIUM", "An adsorption enthalpy of −20 kJ/mol suggests", ["physisorption", "chemisorption", "absorption", "no adsorption"], "A", "Weak.", "Comparison"],
        ["HARD", "Activated chemisorption may increase with temperature at first because", ["an energy barrier must be overcome", "it is endothermic", "physisorption stops", "the surface melts"], "A", "Activation energy.", "Temperature"],
        ["HARD", "An enthalpy of −250 kJ/mol for H on Ni indicates", ["dissociative chemisorption", "physisorption", "condensation", "no bonding"], "A", "Strong bond.", "Comparison"],
      ],
    },
    "BET isotherm and surface area": {
      lesson: [
        { id: "bet", type: "formula", label: "BET equation", expression: "p/[v(p₀ − p)] = 1/(v_mc) + [(c − 1)/(v_mc)](p/p₀);  plot gives slope s and intercept i: v_m = 1/(s + i), c = s/i + 1" },
        { id: "sa", type: "formula", label: "Surface area", expression: "A = (v_m/22 414 cm³) × N_A × σ;  N₂ cross-section σ = 0.162 nm²" },
        { id: "txt", type: "text", heading: "Use", body: "BET extends Langmuir to multilayers and is the standard method for measuring surface areas of catalysts and porous solids from N₂ adsorption at 77 K (type II isotherms, p/p₀ ≈ 0.05–0.3)." },
      ],
      mcqs: [
        ["EASY", "BET theory extends the Langmuir model to", ["multilayer adsorption", "chemisorption only", "liquids", "single sites"], "A", "Multilayers.", "Theory"],
        ["EASY", "Surface areas are usually measured by adsorption of", ["N₂ at 77 K", "O₂ at 300 K", "H₂O at 373 K", "He at 300 K"], "A", "Standard.", "Practice"],
        ["MEDIUM", "In the BET plot, v_m is obtained as", ["1/(slope + intercept)", "slope/intercept", "intercept/slope", "slope × intercept"], "A", "Algebra.", "Analysis"],
        ["MEDIUM", "The BET linear range typically covers p/p₀ of", ["0.05–0.3", "0.9–1.0", "0–0.001", "any range"], "A", "Validity.", "Analysis"],
        ["HARD", "A slope of 0.099 and intercept 0.001 g/cm³ give v_m and c of", ["10 cm³/g and 100", "100 cm³/g and 10", "10 cm³/g and 99", "1 cm³/g and 100"], "A", "1/0.1; 99 + 1.", "Analysis"],
        ["HARD", "v_m = 10 cm³(STP)/g of N₂ corresponds to a surface area of about", ["44 m²/g", "4.4 m²/g", "440 m²/g", "162 m²/g"], "A", "10/22 414 × N_A × 0.162 nm².", "Surface area"],
      ],
    },
    "Surface tension, colloids and micelles": {
      lesson: [
        { id: "st", type: "formula", label: "Surface tension", expression: "Laplace Δp = 2γ/r (drop), 4γ/r (soap bubble);  capillary rise h = 2γ cos θ/(ρgr)" },
        { id: "col", type: "text", heading: "Colloids", body: "Colloids (1–1000 nm) scatter light (Tyndall effect). Lyophobic sols are stabilised by charge (zeta potential) and coagulated by electrolytes; coagulating power rises steeply with counter-ion charge (Schulze–Hardy, ≈ z⁶). DLVO theory balances van der Waals attraction and double-layer repulsion." },
        { id: "mic", type: "text", heading: "Micelles and macromolecules", body: "Surfactants aggregate into micelles above the critical micelle concentration (SDS ≈ 8 mM) and above the Krafft temperature. Polymer intrinsic viscosity follows Mark–Houwink [η] = KMᵃ." },
      ],
      mcqs: [
        ["EASY", "Scattering of light by colloidal particles is the", ["Tyndall effect", "Raman effect", "Compton effect", "Doppler effect"], "A", "Beam visible.", "Colloids"],
        ["EASY", "Micelles form above the", ["critical micelle concentration", "boiling point", "isoelectric point", "triple point"], "A", "CMC.", "Micelles"],
        ["MEDIUM", "By Schulze–Hardy, Al³⁺ coagulates a negative sol more effectively than Na⁺ by roughly", ["729 times", "3 times", "9 times", "27 times"], "A", "3⁶.", "Colloids"],
        ["MEDIUM", "The pressure inside a soap bubble exceeds outside by", ["4γ/r", "2γ/r", "γ/r", "γr"], "A", "Two surfaces.", "Surface tension"],
        ["HARD", "Water (γ = 0.072 N/m, θ = 0) rises in a 0.1 mm radius capillary by about", ["0.15 m", "1.5 m", "0.015 m", "15 m"], "A", "2γ/(ρgr).", "Capillarity"],
        ["HARD", "The excess pressure inside a 1 µm radius water droplet is about", ["1.4 × 10⁵ Pa", "1.4 × 10³ Pa", "1.4 × 10⁷ Pa", "72 Pa"], "A", "2γ/r.", "Surface tension"],
      ],
    },
  },
};
