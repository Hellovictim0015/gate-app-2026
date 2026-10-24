// MT · Metallurgical Thermodynamics, Rate Processes, Mineral Processing and Extractive Metallurgy topics not shared
// with other branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json. R = 8.314 J/mol·K, F = 96 485 C/mol.
import type { TopicContent } from "./types";

export const MT_THERMO: Record<string, Record<string, TopicContent>> = {
  Thermodynamics: {
    "Free energy functions and criteria of equilibrium": {
      lesson: [
        { id: "def", type: "formula", label: "Free energies", expression: "G = H − TS;  A = U − TS;  ΔG = ΔH − TΔS" },
        { id: "crit", type: "table", caption: "Criteria for a spontaneous change", headers: ["Constraint", "Criterion", "At equilibrium"], rows: [["Constant T, P", "dG < 0", "G minimum"], ["Constant T, V", "dA < 0", "A minimum"], ["Isolated system", "dS > 0", "S maximum"]] },
        { id: "clap", type: "formula", label: "Clausius–Clapeyron (phase change)", expression: "dP/dT = ΔH/(TΔV)" },
        { id: "ex", type: "example", title: "Worked example", question: "A transformation has ΔH = 10 kJ/mol and ΔS = 8 J/mol·K.", steps: ["ΔG = 0 at T = ΔH/ΔS.", "At 1500 K: ΔG = 10 000 − 12 000."], answer: "T_eq = 1250 K; ΔG(1500 K) = −2 kJ/mol" },
      ],
      mcqs: [
        ["EASY", "At constant temperature and pressure, equilibrium corresponds to a minimum of", ["Gibbs free energy", "Helmholtz free energy", "entropy", "internal energy"], "A", "dG ≤ 0.", "Criteria"],
        ["EASY", "At constant temperature and volume, equilibrium corresponds to a minimum of", ["Helmholtz free energy", "Gibbs free energy", "enthalpy", "entropy"], "A", "dA ≤ 0.", "Criteria"],
        ["MEDIUM", "ΔH = 10 kJ/mol and ΔS = 8 J/mol·K give an equilibrium temperature of", ["1250 K", "800 K", "1.25 K", "12 500 K"], "A", "ΔH/ΔS.", "Equilibrium temperature"],
        ["MEDIUM", "For that change at 1500 K, ΔG is", ["−2 kJ/mol", "+2 kJ/mol", "−12 kJ/mol", "0"], "A", "10 − 12 kJ.", "ΔG"],
        ["HARD", "For that change at 1000 K, the change is", ["non-spontaneous, ΔG = +2 kJ/mol", "spontaneous, ΔG = −2 kJ/mol", "at equilibrium", "spontaneous, ΔG = −8 kJ/mol"], "A", "10 − 8 kJ.", "ΔG"],
        ["HARD", "With ΔV = 1 cm³/mol at 1250 K, the Clapeyron slope dP/dT is", ["8 MPa/K", "0.8 MPa/K", "80 MPa/K", "8 kPa/K"], "A", "10⁴/(1250 × 10⁻⁶).", "Clapeyron"],
      ],
    },
  },

  "Solution Thermodynamics": {
    "Ideal and regular solutions": {
      lesson: [
        { id: "ideal", type: "formula", label: "Ideal solution (Raoult: a = x)", expression: "ΔH_mix = 0;  ΔS_mix = −R Σ xᵢ ln xᵢ;  ΔG_mix = RT Σ xᵢ ln xᵢ" },
        { id: "reg", type: "formula", label: "Regular solution", expression: "ΔH_mix = Ω x_A x_B;  ln γ_A = Ω x_B²/(RT);  miscibility gap below T_c = Ω/(2R)" },
        { id: "dil", type: "text", heading: "Dilute solutions", body: "The solvent follows Raoult's law (a → x) and the solute Henry's law (a = γ° x, γ° constant). Ω < 0 means A–B bonds are favoured (ordering, compounds); Ω > 0 means clustering and phase separation." },
      ],
      mcqs: [
        ["EASY", "For an ideal solution, the enthalpy of mixing is", ["zero", "negative", "positive", "equal to RT"], "A", "No bond energy change.", "Ideal"],
        ["EASY", "A positive interaction parameter Ω tends to cause", ["clustering and phase separation", "ordering", "compound formation", "ideal mixing"], "A", "Like bonds preferred.", "Regular"],
        ["MEDIUM", "The ideal entropy of mixing at x = 0.5 is about", ["5.76 J/mol·K", "8.31 J/mol·K", "2.88 J/mol·K", "0"], "A", "R ln 2.", "Ideal"],
        ["MEDIUM", "Ω = 20 kJ/mol gives a critical temperature for the miscibility gap of about", ["1203 K", "2406 K", "601 K", "1000 K"], "A", "Ω/2R.", "Regular"],
        ["HARD", "For Ω = 20 kJ/mol at 1000 K and x_B = 0.5, γ_A is about", ["1.82", "0.55", "1.27", "3.3"], "A", "exp(5000/8314).", "Activity"],
        ["HARD", "The same regular solution has ΔG_mix at x = 0.5 of about", ["−763 J/mol", "−5763 J/mol", "+5000 J/mol", "+763 J/mol"], "A", "5000 − 5763.", "Regular"],
      ],
    },
    "Free energy–composition diagrams": {
      lesson: [
        { id: "tan", type: "text", heading: "Common tangent", body: "Each phase has a G–x curve. A line tangent to two curves (or two minima of one curve) marks the two equilibrium compositions, because the tangent's intercepts at x_B = 0 and 1 are μ_A and μ_B, equal in both phases. Between the tangent points a mixture of the two phases has the lower G." },
        { id: "spin", type: "formula", label: "Regular solution: spinodal", expression: "d²G/dx² = 0  ⇒  x(1 − x) = RT/(2Ω)" },
        { id: "bin", type: "formula", label: "Symmetric miscibility gap: binodal", expression: "ln[x/(1 − x)] = −(Ω/RT)(1 − 2x)" },
      ],
      mcqs: [
        ["EASY", "Equilibrium phase compositions are found from G–x curves by the", ["common tangent construction", "lever rule alone", "minimum of each curve", "intersection of the curves"], "A", "Equal chemical potentials.", "Common tangent"],
        ["EASY", "At two-phase equilibrium, each component's chemical potential is", ["equal in both phases", "zero", "larger in the richer phase", "unrelated"], "A", "Equilibrium condition.", "Chemical potential"],
        ["MEDIUM", "The intercepts of the common tangent at x_B = 0 and x_B = 1 give", ["μ_A and μ_B", "the phase fractions", "ΔH_mix", "the activity coefficients only"], "A", "Tangent intercepts.", "Common tangent"],
        ["MEDIUM", "The spinodal is where", ["d²G/dx² = 0", "dG/dx = 0", "G = 0", "dG/dT = 0"], "A", "Inflection points.", "Spinodal"],
        ["HARD", "For Ω = 20 kJ/mol at 1000 K, the spinodal compositions are about", ["0.29 and 0.71", "0.17 and 0.83", "0.5", "0.1 and 0.9"], "A", "x(1 − x) = 0.208.", "Spinodal"],
        ["HARD", "The binodal (equilibrium) compositions are about", ["0.17 and 0.83", "0.29 and 0.71", "0.05 and 0.95", "0.4 and 0.6"], "A", "Solve the binodal equation.", "Binodal"],
      ],
    },
    "Binary phase diagrams and the lever rule": {
      lesson: [
        { id: "lever", type: "formula", label: "Lever rule (alloy C₀ in a two-phase field α + β)", expression: "f_α = (C_β − C₀)/(C_β − C_α);  f_β = 1 − f_α" },
        { id: "inv", type: "table", caption: "Invariant reactions", headers: ["Reaction", "On cooling"], rows: [["Eutectic", "L → α + β"], ["Eutectoid", "γ → α + β"], ["Peritectic", "L + α → β"], ["Peritectoid", "α + β → γ"], ["Monotectic", "L₁ → L₂ + α"]] },
        { id: "fec", type: "text", heading: "Fe–C reference values", body: "Eutectoid at 727 °C and 0.76 wt% C; ferrite holds 0.022% C; cementite has 6.7% C. Pb–Sn eutectic: 183 °C, 61.9 wt% Sn, α 18.3% Sn, β 97.8% Sn." },
      ],
      mcqs: [
        ["EASY", "A eutectic reaction on cooling is", ["L → α + β", "L + α → β", "γ → α + β", "α + β → γ"], "A", "Liquid to two solids.", "Invariant reactions"],
        ["EASY", "A peritectic reaction on cooling is", ["L + α → β", "L → α + β", "γ → α + β", "L₁ → L₂ + α"], "A", "Liquid plus solid.", "Invariant reactions"],
        ["MEDIUM", "A 0.4% C steel just below 727 °C contains a pearlite fraction of about", ["0.51", "0.49", "0.06", "0.40"], "A", "(0.4 − 0.022)/(0.76 − 0.022).", "Lever rule"],
        ["MEDIUM", "A Pb–40% Sn alloy just above 183 °C contains primary α of about", ["0.50", "0.22", "0.73", "0.40"], "A", "(61.9 − 40)/(61.9 − 18.3).", "Lever rule"],
        ["HARD", "The total cementite in a 0.4% C steel at room temperature is about", ["5.7%", "51%", "40%", "0.4%"], "A", "(0.4 − 0.022)/(6.7 − 0.022).", "Lever rule"],
        ["HARD", "At a binary eutectic point at fixed pressure, the degrees of freedom are", ["0", "1", "2", "3"], "A", "F = C − P + 1 = 2 − 3 + 1.", "Phase rule"],
      ],
    },
  },

  "Reaction Equilibria": {
    "Ellingham diagrams": {
      lesson: [
        { id: "what", type: "text", heading: "Reading the diagram", body: "ΔG° for forming oxides, per mole of O₂, is plotted against T. Lines slope upwards (ΔS° < 0, gas consumed) and kink at metal melting and boiling points. A lower line means a more stable oxide, so a metal reduces the oxides of any line above it. The 2C + O₂ → 2CO line slopes down (gas moles rise), so carbon reduces more oxides as T rises." },
        { id: "po2", type: "formula", label: "Equilibrium oxygen pressure", expression: "ΔG° = RT ln p_O₂  ⇒  p_O₂ = exp(ΔG°/RT)" },
        { id: "ex", type: "example", title: "Worked example", question: "Oxide: ΔG° = −500 + 0.15T kJ/mol O₂. CO line: −220 − 0.18T.", steps: ["Lines cross where 280 = 0.33T."], answer: "Above about 849 K, carbon reduces the oxide" },
      ],
      mcqs: [
        ["EASY", "On an Ellingham diagram, a lower line indicates", ["a more stable oxide", "a less stable oxide", "a faster reaction", "a lower melting point"], "A", "More negative ΔG°.", "Reading"],
        ["EASY", "The 2C + O₂ → 2CO line slopes downwards because", ["the number of gas moles increases (ΔS° > 0)", "carbon melts", "CO is unstable", "the reaction is endothermic"], "A", "Slope = −ΔS°.", "Carbon lines"],
        ["MEDIUM", "ΔG° = −400 kJ/mol O₂ at 1500 K gives an equilibrium p_O₂ of about", ["1.2 × 10⁻¹⁴ atm", "1.2 × 10⁻⁷ atm", "10⁻²⁰ atm", "0.21 atm"], "A", "exp(−32.07).", "Oxygen pressure"],
        ["MEDIUM", "In the worked example, carbon begins to reduce the oxide above about", ["849 K", "1500 K", "280 K", "1273 K"], "A", "280/0.33.", "Crossover"],
        ["HARD", "Aluminium reduces Cr₂O₃ (thermit reaction) because", ["the Al₂O₃ line lies below the Cr₂O₃ line", "Al melts at a low temperature", "Cr₂O₃ is a gas", "the reaction is endothermic"], "A", "More stable product oxide.", "Reading"],
        ["HARD", "An oxide line with slope +0.15 kJ/K implies ΔS° of", ["−150 J/K per mol O₂", "+150 J/K", "−0.15 J/K", "+15 J/K"], "A", "Slope = −ΔS°.", "Slope"],
      ],
    },
    "Predominance area (phase stability) diagrams": {
      lesson: [
        { id: "what", type: "text", heading: "Predominance diagrams", body: "At a fixed temperature, the stable condensed phase of an M–S–O system (M, MS, MO, MSO₄) is mapped against log p_O₂ and log p_SO₂. Each boundary is an equilibrium whose log K fixes a straight line; its slope comes from the gas stoichiometry. Roasting conditions are chosen from the diagram." },
        { id: "ex", type: "table", caption: "Typical boundaries", headers: ["Reaction", "Line in (log p_O₂, log p_SO₂)"], rows: [["2M + O₂ = 2MO", "Vertical: log p_O₂ = ΔG°/(2.303RT)"], ["MS + O₂ = M + SO₂", "Slope 1"], ["MS + 1.5O₂ = MO + SO₂", "Slope 1.5: log p_SO₂ = log K + 1.5 log p_O₂"]] },
      ],
      mcqs: [
        ["EASY", "A predominance area diagram is drawn at constant", ["temperature", "pressure of SO₂", "composition", "volume"], "A", "Isothermal.", "Definition"],
        ["EASY", "The M/MO boundary is independent of p_SO₂, so on the diagram it is", ["a vertical line", "a horizontal line", "a line of slope 1", "a curve"], "A", "Only O₂ involved.", "Boundaries"],
        ["MEDIUM", "2M + O₂ = 2MO with ΔG° = −400 kJ at 1000 K puts the boundary at log p_O₂ of about", ["−20.9", "−10.4", "−48", "−2.1"], "A", "−400 000/(2.303 × 8314).", "Boundaries"],
        ["MEDIUM", "MS + 1.5O₂ = MO + SO₂ gives a boundary of slope", ["1.5", "1", "−1.5", "0"], "A", "log p_SO₂ − 1.5 log p_O₂ = log K.", "Slopes"],
        ["HARD", "With log K = 10 for that reaction, at log p_O₂ = −4 the boundary has log p_SO₂ of", ["4", "16", "−4", "10"], "A", "10 + 1.5 × (−4).", "Boundaries"],
        ["HARD", "MS + O₂ = M + SO₂ gives a boundary of slope", ["1", "1.5", "0", "2"], "A", "One O₂, one SO₂.", "Slopes"],
      ],
    },
  },

  Electrochemistry: {
    "Electrode potentials and electrochemical cells": {
      lesson: [
        { id: "cell", type: "formula", label: "Cell emf and free energy", expression: "E°_cell = E°_cathode − E°_anode;  ΔG = −nFE;  ln K = nFE°/(RT)" },
        { id: "txt", type: "text", heading: "Conventions", body: "Standard reduction potentials are measured against the standard hydrogen electrode (0 V). Oxidation occurs at the anode and reduction at the cathode. A galvanic cell produces work (E > 0); an electrolytic cell is driven by an external supply." },
        { id: "tab", type: "table", caption: "Some standard reduction potentials (V)", headers: ["Couple", "E°"], rows: [["Cu²⁺/Cu", "+0.34"], ["H⁺/H₂", "0"], ["Fe²⁺/Fe", "−0.44"], ["Zn²⁺/Zn", "−0.76"]] },
      ],
      mcqs: [
        ["EASY", "The reference for standard electrode potentials is", ["the standard hydrogen electrode", "the calomel electrode", "a copper electrode", "a zinc electrode"], "A", "Defined as 0 V.", "Conventions"],
        ["EASY", "In any electrochemical cell, the anode is where", ["oxidation occurs", "reduction occurs", "electrons enter", "the metal deposits"], "A", "Definition.", "Conventions"],
        ["MEDIUM", "The Daniell cell (Zn | Zn²⁺ ‖ Cu²⁺ | Cu) has E° of", ["1.10 V", "0.42 V", "−1.10 V", "0.76 V"], "A", "0.34 − (−0.76).", "Cell emf"],
        ["MEDIUM", "Its standard free energy change is about", ["−212 kJ/mol", "−106 kJ/mol", "+212 kJ/mol", "−21 kJ/mol"], "A", "−2 × 96 485 × 1.10.", "ΔG"],
        ["HARD", "Its equilibrium constant at 25 °C has log K of about", ["37.2", "18.6", "74.4", "1.10"], "A", "2 × 1.10/0.05916.", "Equilibrium"],
        ["HARD", "A Fe | Fe²⁺ ‖ Cu²⁺ | Cu cell has E° of", ["0.78 V", "0.10 V", "1.10 V", "−0.78 V"], "A", "0.34 + 0.44.", "Cell emf"],
      ],
    },
    "Nernst equation": {
      lesson: [
        { id: "n", type: "formula", label: "Nernst equation", expression: "E = E° − (RT/nF) ln Q = E° − (0.05916/n) log Q at 25 °C" },
        { id: "ex", type: "example", title: "Worked example", question: "Cu²⁺/Cu (E° = 0.34 V) with a Cu²⁺ activity of 0.01.", steps: ["Q = 1/a(Cu²⁺) = 100 for reduction.", "E = 0.34 − 0.02958 × 2."], answer: "E ≈ 0.281 V" },
        { id: "h", type: "formula", label: "Hydrogen electrode", expression: "E = −0.05916 pH (p_H₂ = 1)" },
      ],
      mcqs: [
        ["EASY", "At 25 °C, RT/F is about", ["25.7 mV", "59.2 mV", "8.314 mV", "96.5 mV"], "A", "8.314 × 298/96 485.", "Constants"],
        ["EASY", "At 25 °C, the Nernst factor (2.303RT/F)/n is", ["0.0592/n V per decade", "0.0257n V", "0.0592n V", "1/n V"], "A", "Log form.", "Constants"],
        ["MEDIUM", "Cu²⁺/Cu at a Cu²⁺ activity of 0.01 has a potential of about", ["0.281 V", "0.399 V", "0.34 V", "0.222 V"], "A", "0.34 − 0.059.", "Nernst"],
        ["MEDIUM", "A Daniell cell with a(Zn²⁺) = 1 and a(Cu²⁺) = 0.01 gives about", ["1.041 V", "1.159 V", "1.10 V", "0.982 V"], "A", "1.10 − 0.0296 × 2.", "Nernst"],
        ["HARD", "A hydrogen electrode at pH 7 has a potential of about", ["−0.414 V", "0 V", "−0.059 V", "+0.414 V"], "A", "−0.05916 × 7.", "Hydrogen electrode"],
        ["HARD", "A concentration cell with M²⁺ at 0.1 and 0.001 gives about", ["0.059 V", "0.118 V", "0.030 V", "0"], "A", "(0.0592/2) × 2.", "Concentration cell"],
      ],
    },
    "Potential–pH (Pourbaix) diagrams": {
      lesson: [
        { id: "lines", type: "table", caption: "Kinds of boundary", headers: ["Line", "Reaction type"], rows: [["Horizontal", "Electron transfer only (no H⁺)"], ["Vertical", "Acid–base only (no electrons)"], ["Sloped", "Both: slope −0.0592 m/n V per pH for m H⁺ and n e⁻"]] },
        { id: "water", type: "formula", label: "Water stability lines (25 °C)", expression: "H₂: E = −0.0592 pH;  O₂: E = 1.229 − 0.0592 pH" },
        { id: "reg", type: "text", heading: "Regions", body: "Immunity (metal stable), corrosion (soluble ions stable) and passivity (a solid oxide or hydroxide stable). The diagram is thermodynamic only: it says nothing about rates or about how protective a passive film is." },
      ],
      mcqs: [
        ["EASY", "On a Pourbaix diagram, the region where a solid oxide is stable is called", ["passivity", "immunity", "corrosion", "transpassivity"], "A", "Protective film possible.", "Regions"],
        ["EASY", "A vertical line on a Pourbaix diagram represents a reaction with", ["no electron transfer", "no H⁺", "both H⁺ and electrons", "gas evolution"], "A", "Independent of E.", "Lines"],
        ["MEDIUM", "The oxygen line at pH 7 lies at about", ["0.815 V", "1.229 V", "0.414 V", "0 V"], "A", "1.229 − 0.414.", "Water lines"],
        ["MEDIUM", "The hydrogen line at pH 10 lies at about", ["−0.592 V", "0 V", "−0.414 V", "0.592 V"], "A", "−0.0592 × 10.", "Water lines"],
        ["HARD", "Fe₂O₃ + 6H⁺ + 2e⁻ → 2Fe²⁺ + 3H₂O gives a boundary of slope", ["−0.178 V per pH", "−0.059 V per pH", "−0.0296 V per pH", "0"], "A", "−0.0592 × 6/2.", "Slopes"],
        ["HARD", "A major limitation of Pourbaix diagrams is that they", ["give no information on reaction rates", "apply only to gases", "ignore pH", "require kinetics data"], "A", "Thermodynamics only.", "Limitations"],
      ],
    },
  },

  "Rate Processes": {
    "Heterogeneous reactions and the shrinking core model": {
      lesson: [
        { id: "steps", type: "text", heading: "Steps in series", body: "For a gas reacting with a solid particle: transfer through the gas film, diffusion through the product (ash) layer, and reaction at the shrinking unreacted core. The slowest step controls the rate." },
        { id: "scm", type: "table", caption: "Time to conversion X (τ = time for complete reaction)", headers: ["Control", "t/τ", "τ ∝"], rows: [["Gas film", "X", "R (≈ R^1.5–2)"], ["Ash diffusion", "1 − 3(1 − X)^(2/3) + 2(1 − X)", "R²"], ["Chemical reaction", "1 − (1 − X)^(1/3)", "R"]] },
      ],
      mcqs: [
        ["EASY", "The rate of a process with steps in series is controlled by", ["the slowest step", "the fastest step", "the average step", "the first step"], "A", "Bottleneck.", "Control"],
        ["EASY", "In the shrinking core model, the unreacted core", ["shrinks while the particle size stays constant", "grows", "is uniform throughout", "dissolves at once"], "A", "Product layer remains.", "Model"],
        ["MEDIUM", "Under reaction control with τ = 60 min, X = 0.875 takes", ["30 min", "52.5 min", "15 min", "60 min"], "A", "1 − 0.5 = 0.5.", "Reaction control"],
        ["MEDIUM", "Under ash-diffusion control with τ = 60 min, X = 0.875 takes", ["30 min", "45 min", "52.5 min", "15 min"], "A", "1 − 0.75 + 0.25 = 0.5.", "Ash diffusion"],
        ["HARD", "Under reaction control with τ = 60 min, X = 0.5 takes about", ["12.4 min", "30 min", "20.6 min", "6 min"], "A", "60(1 − 0.5^(1/3)).", "Reaction control"],
        ["HARD", "Doubling the particle size under ash-diffusion control changes τ by a factor of", ["4", "2", "1.41", "8"], "A", "τ ∝ R².", "Particle size"],
      ],
    },
    "Oxidation kinetics of metals": {
      lesson: [
        { id: "laws", type: "table", caption: "Rate laws", headers: ["Law", "Form", "When"], rows: [["Linear", "x = k_l t", "Porous, cracked or volatile scale"], ["Parabolic", "x² = k_p t", "Protective scale, diffusion-controlled (Wagner)"], ["Logarithmic", "x = k log(at + 1)", "Thin films at low temperature"]] },
        { id: "pb", type: "formula", label: "Pilling–Bedworth ratio", expression: "PBR = M_oxide ρ_metal/(n M_metal ρ_oxide)" },
        { id: "note", type: "text", heading: "Interpreting PBR", body: "PBR < 1: the oxide cannot cover the metal (porous, e.g. Mg). Between 1 and 2: usually protective (Al, Cr, Ni). Much above 2: compressive stress may spall the scale. Rate constants follow Arrhenius behaviour." },
      ],
      mcqs: [
        ["EASY", "Parabolic oxidation kinetics indicates", ["a protective, diffusion-controlled scale", "a porous scale", "no oxidation", "evaporating oxide"], "A", "Rate falls as scale thickens.", "Rate laws"],
        ["EASY", "A Pilling–Bedworth ratio below 1 suggests", ["a non-protective oxide", "a protective oxide", "spalling from compression", "no oxide forms"], "A", "Oxide cannot cover.", "PBR"],
        ["MEDIUM", "Aluminium (Al₂O₃: 101.96 g/mol, 3.95 g/cm³; Al: 26.98, 2.70) has a PBR of about", ["1.29", "0.81", "1.7", "2.1"], "A", "275.3/213.1.", "PBR"],
        ["MEDIUM", "Magnesium (MgO: 40.30, 3.58; Mg: 24.31, 1.74) has a PBR of about", ["0.81", "1.29", "1.0", "1.7"], "A", "70.1/87.0.", "PBR"],
        ["HARD", "A parabolic scale 2 μm thick after 1 h is, after 9 h,", ["6 μm", "18 μm", "4.5 μm", "3 μm"], "A", "x ∝ √t.", "Parabolic"],
        ["HARD", "Under linear kinetics, doubling the time", ["doubles the scale thickness", "raises it by √2", "leaves it unchanged", "quadruples it"], "A", "x ∝ t.", "Linear"],
      ],
    },
    "Electrode kinetics and polarization": {
      lesson: [
        { id: "types", type: "text", heading: "Polarization", body: "Overpotential η is the shift from the equilibrium potential when current flows. Activation polarization comes from charge-transfer kinetics, concentration polarization from depletion near the electrode (up to a limiting current), and ohmic polarization from IR drop." },
        { id: "tafel", type: "formula", label: "Activation (high-field Tafel form of Butler–Volmer)", expression: "η = b log(i/i₀),  b = 2.303RT/(αnF)" },
        { id: "conc", type: "formula", label: "Concentration polarization", expression: "i_L = nFDC_b/δ;  η_c = (RT/nF) ln(1 − i/i_L)" },
        { id: "mix", type: "callout", variant: "note", body: "Mixed-potential theory: a corroding metal settles at the potential where anodic and cathodic currents are equal, giving the corrosion current i_corr." },
      ],
      mcqs: [
        ["EASY", "The Tafel slope is", ["2.303RT/(αnF)", "RT/F", "nF/RT", "i₀/i"], "A", "From Butler–Volmer.", "Tafel"],
        ["EASY", "A limiting current density is caused by", ["concentration polarization", "activation polarization", "ohmic polarization", "passivation only"], "A", "Reactant depletion.", "Concentration"],
        ["MEDIUM", "α = 0.5, n = 1 at 25 °C give a Tafel slope of about", ["118 mV/decade", "59 mV/decade", "30 mV/decade", "236 mV/decade"], "A", "0.05916/0.5.", "Tafel"],
        ["MEDIUM", "With i₀ = 10⁻⁶ A/cm² and i = 10⁻³ A/cm², the activation overpotential is about", ["0.355 V", "0.118 V", "0.177 V", "0.71 V"], "A", "0.118 × 3.", "Tafel"],
        ["HARD", "n = 2, D = 10⁻⁹ m²/s, C_b = 100 mol/m³ and δ = 0.1 mm give a limiting current of about", ["193 A/m²", "19.3 A/m²", "96 A/m²", "1930 A/m²"], "A", "2 × 96 485 × 10⁻⁹ × 100/10⁻⁴.", "Limiting current"],
        ["HARD", "At 90% of the limiting current (n = 2, 25 °C), the concentration overpotential is about", ["−0.030 V", "−0.059 V", "−0.003 V", "−0.118 V"], "A", "0.01285 ln 0.1.", "Concentration"],
      ],
    },
  },

  "Mineral Processing": {
    "Froth flotation": {
      lesson: [
        { id: "reag", type: "table", caption: "Reagents", headers: ["Reagent", "Role", "Example"], rows: [["Collector", "Makes the mineral hydrophobic", "Xanthates"], ["Frother", "Stabilises the froth", "Pine oil, MIBC"], ["Depressant", "Keeps a mineral hydrophilic", "NaCN for pyrite and sphalerite"], ["Activator", "Helps collector adsorb", "CuSO₄ for sphalerite"], ["Regulator", "Controls pH", "Lime"]] },
        { id: "wa", type: "formula", label: "Work of adhesion (bubble–particle)", expression: "W = γ_lv(1 − cos θ),  θ = contact angle" },
        { id: "kin", type: "formula", label: "First-order flotation kinetics", expression: "R = R∞(1 − e^(−kt))" },
      ],
      mcqs: [
        ["EASY", "In flotation, a collector", ["makes the target mineral hydrophobic", "stabilises the froth", "depresses gangue", "controls pH"], "A", "Surface adsorption.", "Reagents"],
        ["EASY", "A frother", ["stabilises the froth", "makes the mineral hydrophobic", "dissolves the mineral", "flocculates gangue"], "A", "Bubble stability.", "Reagents"],
        ["MEDIUM", "k = 0.5 per min and R∞ = 0.95 give a recovery after 4 min of about", ["0.82", "0.95", "0.60", "0.86"], "A", "0.95(1 − e⁻²).", "Kinetics"],
        ["MEDIUM", "Reaching 90% of R∞ at k = 0.5 per min takes about", ["4.6 min", "2 min", "9.2 min", "1.8 min"], "A", "ln 10/0.5.", "Kinetics"],
        ["HARD", "With γ = 0.072 N/m and θ = 60°, the work of adhesion is", ["0.036 J/m²", "0.072 J/m²", "0.108 J/m²", "0.018 J/m²"], "A", "0.072 × 0.5.", "Contact angle"],
        ["HARD", "In sulphide flotation, sodium cyanide is used as a", ["depressant for pyrite and sphalerite", "collector", "frother", "activator for galena"], "A", "Depressant.", "Reagents"],
      ],
    },
    "Gravity, magnetic and electrostatic separation": {
      lesson: [
        { id: "cc", type: "formula", label: "Concentration criterion", expression: "CC = (ρ_heavy − ρ_fluid)/(ρ_light − ρ_fluid): > 2.5 easy, 1.25–2.5 harder, < 1.25 impractical" },
        { id: "eq", type: "table", caption: "Methods", headers: ["Method", "Exploits", "Examples"], rows: [["Jigs, spirals, tables, dense medium", "Density", "Coal, cassiterite, chromite"], ["Low-intensity magnetic", "Ferromagnetism", "Magnetite"], ["High-intensity magnetic", "Paramagnetism", "Hematite, ilmenite"], ["Electrostatic", "Conductivity", "Rutile and ilmenite from zircon"]] },
        { id: "dms", type: "text", heading: "Dense-medium separation", body: "A suspension of ferrosilicon or magnetite gives a medium of set density: lighter particles float, heavier ones sink." },
      ],
      mcqs: [
        ["EASY", "Magnetite is concentrated by", ["low-intensity magnetic separation", "electrostatic separation", "flotation only", "high-tension separation"], "A", "Ferromagnetic.", "Methods"],
        ["EASY", "Electrostatic separation exploits differences in", ["electrical conductivity", "density", "colour", "hardness"], "A", "Conductors vs non-conductors.", "Methods"],
        ["MEDIUM", "Galena (7.5) from quartz (2.65) in water has a concentration criterion of about", ["3.94", "2.83", "1.65", "6.5"], "A", "6.5/1.65.", "Criterion"],
        ["MEDIUM", "Hematite (5.1) from quartz (2.65) in water gives about", ["2.48", "3.94", "1.92", "4.1"], "A", "4.1/1.65.", "Criterion"],
        ["HARD", "In a dense medium of 1.6, coal (1.3) and shale (2.3)", ["coal floats and shale sinks", "both sink", "both float", "shale floats"], "A", "Density relative to medium.", "Dense medium"],
        ["HARD", "Dense-medium suspensions are commonly made from", ["ferrosilicon or magnetite", "quartz", "lime", "xanthate"], "A", "Recoverable by magnets.", "Dense medium"],
      ],
    },
    "Grade, recovery and metallurgical balance": {
      lesson: [
        { id: "two", type: "formula", label: "Two-product formula (assays f, c, t)", expression: "C/F = (f − t)/(c − t);  recovery R = c(f − t)/[f(c − t)]" },
        { id: "defs", type: "text", heading: "Terms", body: "Grade is the assay of the concentrate; recovery is the fraction of the valuable metal reporting to it. Ratio of concentration = F/C; enrichment ratio = c/f. Higher grade usually costs recovery." },
        { id: "ex", type: "example", title: "Worked example", question: "f = 2% Cu, c = 25% Cu, t = 0.2% Cu.", steps: ["C/F = 1.8/24.8 = 0.0726.", "R = 25 × 1.8/(2 × 24.8)."], answer: "Recovery ≈ 90.7%" },
      ],
      mcqs: [
        ["EASY", "Recovery is", ["the fraction of the valuable metal reporting to the concentrate", "the concentrate assay", "the mass of tailings", "feed rate"], "A", "Definition.", "Terms"],
        ["EASY", "Grade usually refers to", ["the assay of the concentrate", "the recovery", "the tailings mass", "particle size"], "A", "Definition.", "Terms"],
        ["MEDIUM", "With f = 2%, c = 25% and t = 0.2%, the concentrate is what fraction of the feed?", ["7.26%", "8%", "10%", "0.8%"], "A", "1.8/24.8.", "Two-product formula"],
        ["MEDIUM", "The recovery is about", ["90.7%", "80%", "95%", "72.6%"], "A", "25 × 1.8/(2 × 24.8).", "Recovery"],
        ["HARD", "The ratio of concentration is about", ["13.8", "12.5", "7.26", "0.0726"], "A", "1/0.0726.", "Terms"],
        ["HARD", "The enrichment ratio is", ["12.5", "13.8", "125", "0.08"], "A", "25/2.", "Terms"],
      ],
    },
  },

  "Extractive Metallurgy": {
    "Pyrometallurgy: roasting, smelting and converting": {
      lesson: [
        { id: "ops", type: "table", caption: "Unit processes", headers: ["Process", "Purpose"], rows: [["Calcination", "Drive off CO₂ or H₂O (CaCO₃ → CaO + CO₂)"], ["Roasting", "Oxidising, sulphating or chlorinating sulphides below melting"], ["Smelting", "Melt to separate a metal or matte from slag"], ["Converting", "Blow air through matte to oxidise Fe and S"]] },
        { id: "stoich", type: "formula", label: "Roasting zinc blende", expression: "ZnS + 1.5O₂ → ZnO + SO₂ (M_ZnS = 97.45 g/mol; 22.4 L/mol at STP)" },
      ],
      mcqs: [
        ["EASY", "Calcination removes", ["CO₂ or combined water", "sulphur as SO₂", "iron as slag", "oxygen"], "A", "Thermal decomposition.", "Unit processes"],
        ["EASY", "Converting blows air through", ["molten matte", "solid ore", "slag only", "the cathode"], "A", "Oxidises Fe and S.", "Unit processes"],
        ["MEDIUM", "Roasting 1 kg of ZnS needs about how much oxygen at STP?", ["0.345 m³", "0.23 m³", "1.64 m³", "0.69 m³"], "A", "15.39 mol × 22.4 L.", "Stoichiometry"],
        ["MEDIUM", "That corresponds to about how much air?", ["1.64 m³", "0.345 m³", "3.3 m³", "0.82 m³"], "A", "0.345/0.21.", "Stoichiometry"],
        ["HARD", "Roasting 1 kg of ZnS releases SO₂ of about", ["657 g", "329 g", "1000 g", "492 g"], "A", "10.26 mol × 64.07 g.", "Stoichiometry"],
        ["HARD", "A matte with 40% Cu, all as Cu₂S, contains Cu₂S of about", ["50%", "40%", "63%", "80%"], "A", "0.4 × 159.16/127.1.", "Matte"],
      ],
    },
    "Hydrometallurgy: leaching and metal recovery": {
      lesson: [
        { id: "steps", type: "text", heading: "Steps", body: "Leaching dissolves the metal (acid, alkali, ammonia, or cyanide for gold: 4Au + 8CN⁻ + O₂ + 2H₂O → 4Au(CN)₂⁻ + 4OH⁻). The solution is purified and concentrated by solvent extraction or ion exchange. The metal is recovered by cementation, precipitation or electrowinning." },
        { id: "sx", type: "formula", label: "Solvent extraction (distribution coefficient D, phase ratio V_o/V_a)", expression: "single stage fraction extracted = DV_o/(DV_o + V_a);  n crosscurrent stages leave (1 − E)ⁿ" },
        { id: "cem", type: "formula", label: "Cementation of copper by iron", expression: "Cu²⁺ + Fe → Cu + Fe²⁺" },
      ],
      mcqs: [
        ["EASY", "Gold is commonly leached with", ["dilute cyanide and oxygen", "concentrated nitric acid", "molten salt", "chlorine gas only"], "A", "Elsner equation.", "Leaching"],
        ["EASY", "Cementation recovers a metal by", ["displacement with a more reactive metal", "electrolysis", "heating", "flotation"], "A", "Galvanic exchange.", "Recovery"],
        ["MEDIUM", "Cementing copper with iron consumes, in theory, about", ["0.88 kg Fe per kg Cu", "1.14 kg Fe per kg Cu", "0.5 kg Fe per kg Cu", "2 kg Fe per kg Cu"], "A", "55.85/63.55.", "Cementation"],
        ["MEDIUM", "One solvent extraction contact with D = 9 at equal volumes extracts", ["90%", "81%", "99%", "50%"], "A", "9/10.", "Solvent extraction"],
        ["HARD", "Two such crosscurrent contacts extract", ["99%", "90%", "81%", "95%"], "A", "1 − 0.1².", "Solvent extraction"],
        ["HARD", "Cyanide consumed in the leaching reaction is about", ["0.50 kg NaCN per kg Au", "1 kg per kg", "0.25 kg per kg", "2 kg per kg"], "A", "2 × 49.01/196.97.", "Leaching"],
      ],
    },
    "Electrometallurgy: electrowinning and electrorefining": {
      lesson: [
        { id: "far", type: "formula", label: "Faraday's law and energy", expression: "m = ηItM/(nF);  specific energy = nFV/(ηM)" },
        { id: "cmp", type: "table", caption: "Comparison", headers: ["", "Electrowinning", "Electrorefining"], rows: [["Anode", "Inert", "Impure metal, dissolves"], ["Cell voltage", "High (≈ 2–3.5 V)", "Low (≈ 0.2–0.3 V)"], ["Use", "Metal from leach solution", "Purify fire-refined metal"]] },
      ],
      mcqs: [
        ["EASY", "Faraday's law says the mass deposited is proportional to", ["the charge passed", "the voltage", "the temperature", "the anode area"], "A", "m ∝ It.", "Faraday"],
        ["EASY", "Electrorefining uses an anode of", ["impure metal", "graphite only", "lead only", "platinum only"], "A", "Soluble anode.", "Comparison"],
        ["MEDIUM", "10 000 A for 24 h deposits copper of about (100% efficiency)", ["284.5 kg", "569 kg", "142 kg", "28.5 kg"], "A", "10⁴ × 86 400 × 63.55/(2 × 96 485).", "Faraday"],
        ["MEDIUM", "At 95% current efficiency, it deposits about", ["270 kg", "284.5 kg", "300 kg", "256 kg"], "A", "0.95 × 284.5.", "Faraday"],
        ["HARD", "Copper electrowinning at 2 V and 95% efficiency uses about", ["1.78 kWh/kg", "0.84 kWh/kg", "3.2 kWh/kg", "0.27 kWh/kg"], "A", "2F × 2/(0.95 × 63.55 g).", "Energy"],
        ["HARD", "Zinc electrowinning at 3.5 V and 90% efficiency uses about", ["3.19 kWh/kg", "2.87 kWh/kg", "1.6 kWh/kg", "4.5 kWh/kg"], "A", "2F × 3.5/(0.9 × 65.38 g).", "Energy"],
      ],
    },
    "Extraction of aluminium": {
      lesson: [
        { id: "bayer", type: "text", heading: "Bayer process", body: "Bauxite is digested in hot NaOH, dissolving alumina as sodium aluminate; red mud (Fe₂O₃, TiO₂, silicates) is separated; Al(OH)₃ is precipitated by seeding and calcined to Al₂O₃." },
        { id: "hh", type: "text", heading: "Hall–Héroult process", body: "Alumina dissolved in molten cryolite (Na₃AlF₆) at about 960 °C is electrolysed. Carbon anodes are consumed: 2Al₂O₃ + 3C → 4Al + 3CO₂. Cells run at about 4–4.5 V." },
        { id: "nums", type: "formula", label: "Per kg Al", expression: "Al₂O₃ = 101.96/(2 × 26.98) = 1.89 kg;  C ≥ 0.33 kg;  charge = 3F/26.98 g ≈ 2980 Ah" },
      ],
      mcqs: [
        ["EASY", "Alumina is extracted from bauxite by the", ["Bayer process", "Kroll process", "Hall–Héroult process", "Mond process"], "A", "NaOH digestion.", "Bayer"],
        ["EASY", "In the Hall–Héroult cell, cryolite", ["dissolves alumina and lowers the operating temperature", "is the anode", "is reduced to aluminium", "removes iron"], "A", "Electrolyte.", "Hall–Héroult"],
        ["MEDIUM", "Producing 1 kg of aluminium needs alumina of about", ["1.89 kg", "1 kg", "3.78 kg", "0.53 kg"], "A", "101.96/53.96.", "Stoichiometry"],
        ["MEDIUM", "The theoretical carbon consumption is about", ["0.33 kg per kg Al", "0.67 kg per kg Al", "1 kg per kg Al", "0.11 kg per kg Al"], "A", "36/107.9.", "Stoichiometry"],
        ["HARD", "The charge needed per kg of aluminium is about", ["2980 Ah", "990 Ah", "8940 Ah", "1490 Ah"], "A", "(1000/26.98) × 3 × 96 485/3600.", "Faraday"],
        ["HARD", "At 4.2 V and 92% current efficiency, the energy is about", ["13.6 kWh/kg", "12.5 kWh/kg", "6.8 kWh/kg", "20 kWh/kg"], "A", "2980 × 4.2/0.92 Wh.", "Energy"],
      ],
    },
    "Extraction of copper": {
      lesson: [
        { id: "route", type: "text", heading: "Pyrometallurgical route", body: "Chalcopyrite concentrate is smelted (often flash smelting) to a matte of Cu₂S·FeS. Converting has a slag blow (2FeS + 3O₂ → 2FeO + 2SO₂, FeO slagged with silica as fayalite) and a copper blow (Cu₂S + O₂ → 2Cu + SO₂), giving blister copper (≈ 99%). Fire refining and electrorefining follow." },
        { id: "hydro", type: "text", heading: "Hydrometallurgical route", body: "Oxide and low-grade ores are heap-leached with sulphuric acid, purified by solvent extraction and electrowon (SX–EW)." },
      ],
      mcqs: [
        ["EASY", "In copper converting, the slag blow removes", ["iron as fayalite slag", "copper", "silica", "gold"], "A", "FeO + SiO₂.", "Converting"],
        ["EASY", "Blister copper is about", ["99% Cu", "50% Cu", "34.6% Cu", "99.99% Cu"], "A", "Before refining.", "Products"],
        ["MEDIUM", "The copper content of chalcopyrite (CuFeS₂) is about", ["34.6%", "63.5%", "50%", "79.9%"], "A", "63.55/183.5.", "Stoichiometry"],
        ["MEDIUM", "100 kg of matte with 50% Cu (all as Cu₂S, rest FeS) contains Cu₂S of about", ["62.6 kg", "50 kg", "37.4 kg", "79.9 kg"], "A", "50 × 159.16/127.1.", "Matte"],
        ["HARD", "Oxidising the FeS in that matte needs oxygen of about", ["0.64 kmol", "0.43 kmol", "0.39 kmol", "1.03 kmol"], "A", "(37.4/87.91) × 1.5.", "Converting"],
        ["HARD", "The copper blow then needs oxygen of about", ["0.39 kmol", "0.64 kmol", "0.79 kmol", "0.20 kmol"], "A", "62.6/159.16.", "Converting"],
      ],
    },
    "Extraction of zinc and titanium": {
      lesson: [
        { id: "zn", type: "text", heading: "Zinc", body: "Most zinc is made by roast–leach–electrowin (RLE): roast ZnS to ZnO, leach in H₂SO₄, purify by cementation with zinc dust, and electrowin. In the Imperial Smelting blast furnace, zinc (boiling point 907 °C) leaves as vapour and is caught in a lead splash condenser." },
        { id: "ti", type: "text", heading: "Titanium (Kroll process)", body: "TiO₂ is chlorinated with carbon to TiCl₄, purified by distillation and reduced by molten magnesium: TiCl₄ + 2Mg → Ti + 2MgCl₂ at about 850 °C, giving sponge. Carbon cannot be used as the reductant because TiO₂ is very stable and Ti forms carbides." },
      ],
      mcqs: [
        ["EASY", "Titanium sponge is produced by the", ["Kroll process", "Bayer process", "Hall–Héroult process", "Mond process"], "A", "Mg reduction of TiCl₄.", "Titanium"],
        ["EASY", "Titanium is not reduced with carbon because", ["it forms carbides and its oxide is very stable", "carbon is too expensive", "TiO₂ is a gas", "Ti boils too low"], "A", "Thermodynamics.", "Titanium"],
        ["MEDIUM", "The Kroll reaction consumes magnesium of about", ["1.02 kg per kg Ti", "0.51 kg per kg Ti", "2 kg per kg Ti", "0.25 kg per kg Ti"], "A", "2 × 24.31/47.87.", "Stoichiometry"],
        ["MEDIUM", "It needs TiCl₄ of about", ["3.96 kg per kg Ti", "1.98 kg per kg Ti", "2.5 kg per kg Ti", "5 kg per kg Ti"], "A", "189.68/47.87.", "Stoichiometry"],
        ["HARD", "The zinc content of sphalerite (ZnS) is about", ["67.1%", "50%", "32.9%", "80%"], "A", "65.38/97.45.", "Zinc"],
        ["HARD", "In the Imperial Smelting Process, zinc leaves as vapour because", ["its boiling point (907 °C) is below the reduction temperature", "it is lighter than slag", "it forms a gas with sulphur", "it is oxidised"], "A", "Volatile metal.", "Zinc"],
      ],
    },
  },
};
