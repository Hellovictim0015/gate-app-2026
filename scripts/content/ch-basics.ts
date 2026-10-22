// CH · Engineering Mathematics topics not shared with ME, Process Calculations, Chemical Engineering
// Thermodynamics, CH-only Fluid Mechanics topics and Mechanical Operations: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CH_BASICS: Record<string, Record<string, TopicContent>> = {
  "Complex Variables": {
    "Complex numbers and polar form": {
      lesson: [
        { id: "forms", type: "formula", label: "Forms", expression: "z = x + iy = r(cos θ + i sin θ) = r e^(iθ);  r = |z| = √(x² + y²);  θ = arg z" },
        { id: "ops", type: "text", heading: "Operations", body: "Multiplying multiplies moduli and adds arguments; dividing divides moduli and subtracts arguments. De Moivre: (r e^(iθ))ⁿ = rⁿ e^(inθ). The n-th roots of a number are equally spaced on a circle and sum to zero (n ≥ 2)." },
        { id: "ex", type: "example", title: "Worked example", question: "(1 + i)⁸", steps: ["1 + i = √2 e^(iπ/4).", "(√2)⁸ e^(i2π) = 16."], answer: "16" },
      ],
      mcqs: [
        ["EASY", "|3 + 4i| equals", ["5", "7", "1", "25"], "A", "√(9 + 16).", "Modulus"],
        ["EASY", "i²³ equals", ["−i", "i", "1", "−1"], "A", "23 = 4 × 5 + 3.", "Powers of i"],
        ["MEDIUM", "(1 + i)⁸ equals", ["16", "16i", "−16", "8"], "A", "(√2)⁸ e^(i2π).", "De Moivre"],
        ["MEDIUM", "The argument of −1 + i is", ["3π/4", "π/4", "−π/4", "5π/4"], "A", "Second quadrant.", "Argument"],
        ["HARD", "The three cube roots of 8 sum to", ["0", "2", "6", "8"], "A", "Equally spaced roots.", "Roots"],
        ["HARD", "(1 + i)/(1 − i) equals", ["i", "−i", "1", "1 + i"], "A", "Multiply by the conjugate: 2i/2.", "Division"],
      ],
    },
  },

  "Fundamentals of AI/ML": {
    "Linear regression": {
      lesson: [
        { id: "ols", type: "formula", label: "Ordinary least squares", expression: "b₁ = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²;  b₀ = ȳ − b₁x̄;  matrix form β = (XᵀX)⁻¹Xᵀy" },
        { id: "r2", type: "formula", label: "Goodness of fit", expression: "R² = 1 − SS_res/SS_tot" },
        { id: "ml", type: "text", heading: "In machine learning", body: "The same model is often fitted by gradient descent on the mean squared error; with many features, regularisation (ridge, lasso) curbs overfitting." },
      ],
      mcqs: [
        ["EASY", "Ordinary least squares minimises", ["the sum of squared residuals", "the sum of residuals", "the largest residual", "the number of points"], "A", "Squared error.", "OLS"],
        ["EASY", "R² = 1 means", ["a perfect fit", "no relationship", "a negative slope", "overfitting is impossible"], "A", "All variance explained.", "R²"],
        ["MEDIUM", "x: 1, 2, 3, 4 and y: 2, 4, 5, 8 give a least-squares slope of", ["1.9", "2.0", "1.5", "2.1"], "A", "9.5/5.", "OLS"],
        ["MEDIUM", "The same data give an intercept of", ["0", "0.5", "−0.25", "1"], "A", "4.75 − 1.9 × 2.5.", "OLS"],
        ["HARD", "The same fit has an R² of about", ["0.963", "0.9", "0.85", "0.99"], "A", "1 − 0.7/18.75.", "R²"],
        ["HARD", "In matrix form, the OLS coefficients are", ["(XᵀX)⁻¹Xᵀy", "XᵀX y", "(XXᵀ)⁻¹y", "X⁻¹y always"], "A", "Normal equations.", "Matrix form"],
      ],
    },
    "Principal component analysis": {
      lesson: [
        { id: "steps", type: "text", heading: "Steps", body: "Centre (and usually standardise) the data, form the covariance matrix, and find its eigenvectors and eigenvalues. The eigenvectors (principal components) are orthogonal directions of decreasing variance; keeping the first few reduces dimensionality." },
        { id: "var", type: "formula", label: "Variance explained", expression: "fraction by PC k = λ_k / Σ λ" },
        { id: "ex", type: "example", title: "Worked example", question: "Covariance [[4, 2], [2, 3]].", steps: ["λ = (7 ± √17)/2 = 5.56 and 1.44."], answer: "PC1 explains ≈ 79.5%" },
      ],
      mcqs: [
        ["EASY", "Principal components are eigenvectors of the data's", ["covariance matrix", "mean vector", "identity matrix", "raw data matrix only"], "A", "Directions of variance.", "PCA"],
        ["EASY", "Principal components are mutually", ["orthogonal", "parallel", "identical", "random"], "A", "Symmetric matrix.", "PCA"],
        ["MEDIUM", "Eigenvalues 6, 3 and 1: the first component explains", ["60%", "30%", "10%", "90%"], "A", "6/10.", "Variance explained"],
        ["MEDIUM", "The first two components explain", ["90%", "60%", "100%", "30%"], "A", "9/10.", "Variance explained"],
        ["HARD", "Covariance [[4, 2], [2, 3]] has a first-component variance of about", ["5.56", "4", "7", "1.44"], "A", "(7 + √17)/2.", "Eigenvalues"],
        ["HARD", "That component explains about", ["79.5%", "57%", "70%", "85%"], "A", "5.56/7.", "Variance explained"],
      ],
    },
  },

  "Numerical Methods": {
    "Finite-difference method for PDEs": {
      lesson: [
        { id: "ftcs", type: "formula", label: "Explicit (FTCS) for u_t = α u_xx", expression: "uᵢⁿ⁺¹ = uᵢⁿ + r (uᵢ₊₁ⁿ − 2uᵢⁿ + uᵢ₋₁ⁿ),  r = αΔt/Δx² ≤ 0.5 for stability" },
        { id: "lap", type: "text", heading: "Laplace's equation", body: "The five-point stencil makes each interior value the average of its four neighbours; iterate (Jacobi, Gauss–Seidel) until converged." },
        { id: "cn", type: "text", heading: "Implicit schemes", body: "Crank–Nicolson averages the explicit and implicit forms: second-order in time and unconditionally stable, but needs a linear solve each step." },
      ],
      mcqs: [
        ["EASY", "The explicit FTCS scheme for the heat equation is stable for", ["r ≤ 0.5", "r ≤ 1", "any r", "r ≥ 1"], "A", "Von Neumann analysis.", "Stability"],
        ["EASY", "In the five-point Laplace scheme, each interior value equals", ["the average of its four neighbours", "the sum of neighbours", "zero", "the boundary value"], "A", "Discrete Laplacian.", "Laplace"],
        ["MEDIUM", "α = 10⁻⁵ m²/s and Δx = 0.01 m allow an explicit time step of at most", ["5 s", "10 s", "0.5 s", "50 s"], "A", "0.5 × 10⁻⁴/10⁻⁵.", "Stability"],
        ["MEDIUM", "Neighbours of 10, 20, 30 and 40 give a five-point Laplace value of", ["25", "100", "20", "30"], "A", "Average.", "Laplace"],
        ["HARD", "With r = 0.25 and neighbouring values 0, 50, 80, the middle node's next value is", ["45", "50", "57.5", "32.5"], "A", "50 + 0.25(80 − 100 + 0).", "FTCS"],
        ["HARD", "Crank–Nicolson is", ["unconditionally stable and second-order in time", "unstable for r > 0.5", "first-order and explicit", "only for Laplace's equation"], "A", "Trapezoidal in time.", "Implicit"],
      ],
    },
  },

  "Process Calculations": {
    "Material balances without reaction": {
      lesson: [
        { id: "gen", type: "formula", label: "General balance", expression: "In − Out + Generation − Consumption = Accumulation" },
        { id: "steady", type: "text", heading: "Non-reacting, steady state", body: "Total and component flows in equal flows out. Choose a basis, draw the flowsheet, then write one balance per component (or the total plus components − 1)." },
        { id: "ex", type: "example", title: "Worked example", question: "1000 kg/h of 10% solids concentrated to 40% solids.", steps: ["Solids: 100 = 0.4P → P = 250 kg/h.", "Water evaporated = 1000 − 250."], answer: "750 kg/h" },
      ],
      mcqs: [
        ["EASY", "The general balance equation is", ["In − Out + Gen − Cons = Acc", "In + Out = Acc", "In = Gen", "Out − In = Gen"], "A", "Conservation.", "Balances"],
        ["EASY", "For a non-reacting steady process, each component satisfies", ["In = Out", "In = 0", "Out = Gen", "Acc = In"], "A", "No generation or accumulation.", "Balances"],
        ["MEDIUM", "100 kg of 20% salt solution mixed with 200 kg of 5% gives", ["10% salt", "12.5% salt", "15% salt", "8% salt"], "A", "30/300.", "Mixing"],
        ["MEDIUM", "Concentrating 1000 kg/h of 10% solids to 40% evaporates", ["750 kg/h", "250 kg/h", "600 kg/h", "900 kg/h"], "A", "Product 250 kg/h.", "Evaporation"],
        ["HARD", "A column takes 100 mol of 40% A; distillate 95% A, bottoms 5% A. The distillate is about", ["38.9 mol", "40 mol", "42.1 mol", "35 mol"], "A", "100(0.40 − 0.05)/0.90.", "Distillation"],
        ["HARD", "100 kg of solid with 40% moisture (wet basis) dried to 10% loses", ["33.3 kg of water", "30 kg", "36 kg", "40 kg"], "A", "Product = 60/0.9.", "Drying"],
      ],
    },
    "Material balances with reaction": {
      lesson: [
        { id: "defs", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Limiting reactant", "Present in the smallest stoichiometric proportion"], ["% excess", "(fed − required)/required × 100"], ["Conversion", "Reacted / fed"], ["Yield, selectivity", "Desired product per reactant fed (or reacted); desired/undesired"]] },
        { id: "extent", type: "formula", label: "Extent of reaction", expression: "nᵢ = nᵢ₀ + νᵢ ξ" },
        { id: "ex", type: "example", title: "Worked example", question: "N₂ + 3H₂ → 2NH₃; feed 1 mol N₂, 4 mol H₂; 50% of N₂ reacts.", steps: ["ξ = 0.5.", "N₂ 0.5, H₂ 2.5, NH₃ 1."], answer: "4 mol leave" },
      ],
      mcqs: [
        ["EASY", "The limiting reactant is the one", ["present in the smallest stoichiometric proportion", "with the largest mass", "fed last", "that is a gas"], "A", "Runs out first.", "Terms"],
        ["EASY", "With extent of reaction ξ, species moles are", ["nᵢ = nᵢ₀ + νᵢξ", "nᵢ = νᵢξ", "nᵢ = nᵢ₀ξ", "nᵢ = nᵢ₀ − ξ"], "A", "ν negative for reactants.", "Extent"],
        ["MEDIUM", "CH₄ + 2O₂ → CO₂ + 2H₂O with 1 mol CH₄ and 3 mol O₂: excess O₂ is", ["50%", "33%", "100%", "200%"], "A", "(3 − 2)/2.", "Excess"],
        ["MEDIUM", "N₂ + 3H₂ → 2NH₃ from 1 mol N₂ and 4 mol H₂ at 50% N₂ conversion leaves a total of", ["4 mol", "5 mol", "3 mol", "4.5 mol"], "A", "0.5 + 2.5 + 1.", "Extent"],
        ["HARD", "Carbon burnt completely with 20% excess air gives flue gas with CO₂ of about", ["17.5 mol%", "21 mol%", "15 mol%", "12 mol%"], "A", "1/(1 + 0.2 + 4.51).", "Combustion"],
        ["HARD", "100 mol A fed; 80 react, 60 to the desired B and 20 to C. The yield of B based on A reacted is", ["0.75", "0.6", "0.8", "3"], "A", "60/80.", "Yield"],
      ],
    },
    "Energy balances": {
      lesson: [
        { id: "first", type: "formula", label: "Steady-flow energy balance (negligible KE, PE)", expression: "Q − W_s = ΔH = Σ (ṁ h)_out − Σ (ṁ h)_in" },
        { id: "terms", type: "text", heading: "Enthalpy changes", body: "Sensible heat m c_p ΔT, latent heat for phase changes, and heat of reaction ΔH_r = Σ ΔH_f(products) − Σ ΔH_f(reactants) (Hess's law). Adiabatic reactors convert ΔH_r into a temperature change." },
        { id: "ex", type: "example", title: "Worked example", question: "Heat 1000 kg/h of water from 20 to 80 °C (c_p = 4.18 kJ/kg·K) with steam (λ = 2257 kJ/kg).", steps: ["Q = 1000 × 4.18 × 60 = 250.8 MJ/h ≈ 69.7 kW.", "Steam = 250 800/2257."], answer: "≈ 111 kg/h of steam" },
      ],
      mcqs: [
        ["EASY", "For steady flow with no shaft work and negligible KE/PE,", ["Q = ΔH", "Q = ΔU", "Q = 0", "W = ΔH"], "A", "First law, open system.", "Energy balance"],
        ["EASY", "Hess's law holds because enthalpy is", ["a state function", "a path function", "always zero", "conserved in reactions"], "A", "Path-independent.", "Heat of reaction"],
        ["MEDIUM", "Heating 1000 kg/h of water from 20 to 80 °C needs about", ["69.7 kW", "250.8 kW", "41.8 kW", "16.7 kW"], "A", "250.8 MJ/h.", "Sensible heat"],
        ["MEDIUM", "With ΔH_f of CO = −110.5 and CO₂ = −393.5 kJ/mol, CO + ½O₂ → CO₂ has ΔH_r of", ["−283 kJ/mol", "−504 kJ/mol", "+283 kJ/mol", "−393.5 kJ/mol"], "A", "−393.5 + 110.5.", "Heat of reaction"],
        ["HARD", "That heating duty supplied by condensing steam (λ = 2257 kJ/kg) needs about", ["111 kg/h", "250 kg/h", "55 kg/h", "180 kg/h"], "A", "250 800/2257.", "Steam"],
        ["HARD", "ΔH_r = −50 kJ/mol, 50% conversion and a feed heat capacity of 100 J/(mol·K) give an adiabatic rise of", ["250 K", "500 K", "125 K", "50 K"], "A", "50 000 × 0.5/100.", "Adiabatic"],
      ],
    },
    "Use of tie components": {
      lesson: [
        { id: "idea", type: "text", heading: "Tie components", body: "A tie component passes from one stream to another unchanged (an inert gas, dry solids, a non-volatile solute). Its amount links the streams and often solves a balance in one step." },
        { id: "eg", type: "table", caption: "Typical ties", headers: ["Operation", "Tie"], rows: [["Combustion", "N₂ from air"], ["Drying", "Bone-dry solid"], ["Evaporation", "Dissolved solids"], ["Absorption", "Inert carrier gas"]] },
      ],
      mcqs: [
        ["EASY", "A tie component", ["passes unchanged between streams", "reacts completely", "is always water", "is created in the process"], "A", "Links streams.", "Definition"],
        ["EASY", "In combustion calculations, N₂ is used as a tie to find the", ["air supplied", "fuel composition", "flame temperature", "water formed"], "A", "N₂ comes only from air.", "Combustion"],
        ["MEDIUM", "Flue gas has 80 mol N₂ per 100 mol. The air supplied per 100 mol of flue gas is about", ["101.3 mol", "80 mol", "95 mol", "121 mol"], "A", "80/0.79.", "Combustion"],
        ["MEDIUM", "100 kg of feed with 30% water dried to 5% water gives a product of about", ["73.7 kg", "70 kg", "75 kg", "66.5 kg"], "A", "70/0.95.", "Drying"],
        ["HARD", "100 kg of 20% salt solution concentrated to 50% salt evaporates", ["60 kg", "50 kg", "40 kg", "30 kg"], "A", "Product 40 kg.", "Evaporation"],
        ["HARD", "100 kmol of gas with 10% NH₃ leaves an absorber with 1% NH₃ (air is the tie). NH₃ absorbed is about", ["9.09 kmol", "9 kmol", "9.9 kmol", "10 kmol"], "A", "10 − 90 × 0.01/0.99.", "Absorption"],
      ],
    },
    "Recycle, bypass and purge": {
      lesson: [
        { id: "rec", type: "text", heading: "Recycle", body: "Recycling unreacted feed raises overall conversion above single-pass conversion. With complete separation and recycle, overall conversion is 100% and reactor feed = fresh feed/single-pass conversion." },
        { id: "purge", type: "text", heading: "Purge and bypass", body: "A purge bleeds off inerts that would otherwise accumulate: inerts in = inerts purged. A bypass sends part of the feed around a unit and mixes it back to hit a product specification." },
      ],
      mcqs: [
        ["EASY", "A purge stream is needed to", ["stop inerts building up in a recycle loop", "increase conversion", "add reactants", "cool the reactor"], "A", "Inert balance.", "Purge"],
        ["EASY", "With complete separation and full recycle, overall conversion is", ["100%", "the single-pass conversion", "0", "50%"], "A", "Nothing leaves unreacted.", "Recycle"],
        ["MEDIUM", "Fresh feed of 100 mol/h with 25% single-pass conversion and full recycle needs a reactor feed of", ["400 mol/h", "125 mol/h", "300 mol/h", "100 mol/h"], "A", "100/0.25.", "Recycle"],
        ["MEDIUM", "In that case, the recycle ratio (recycle/fresh) is", ["3", "4", "0.25", "1.33"], "A", "300/100.", "Recycle"],
        ["HARD", "A feed with 1% inert; the purge stream is held at 10% inert. Per 100 mol/h fresh feed, the purge is", ["10 mol/h", "1 mol/h", "100 mol/h", "0.1 mol/h"], "A", "1/0.1.", "Purge"],
        ["HARD", "100 kg/h with 20% water: part bypasses a dryer that removes all water, mixing to 10% water. The bypass is about", ["44.4 kg/h", "50 kg/h", "40 kg/h", "55.6 kg/h"], "A", "0.2B/(80 + 0.2B) = 0.1.", "Bypass"],
      ],
    },
    "Unsteady-state balances": {
      lesson: [
        { id: "bal", type: "formula", label: "Transient balances", expression: "dM/dt = ṁ_in − ṁ_out;  well-mixed tank: dC/dt = (Q/V)(C_in − C)" },
        { id: "sol", type: "formula", label: "Solution (constant Q, V)", expression: "C = C_in + (C₀ − C_in) e^(−t/τ),  τ = V/Q" },
      ],
      mcqs: [
        ["EASY", "In an unsteady-state process, accumulation is", ["non-zero", "zero", "always negative", "equal to the input"], "A", "Changes with time.", "Unsteady"],
        ["EASY", "A well-mixed tank's time constant is", ["V/Q", "Q/V", "VQ", "V − Q"], "A", "Residence time.", "Mixing tank"],
        ["MEDIUM", "A 10 m³ tank at 5 kg/m³ is flushed with clean water at 1 m³/min. After 10 min, C is about", ["1.84 kg/m³", "2.5 kg/m³", "0.68 kg/m³", "3.16 kg/m³"], "A", "5e⁻¹.", "Mixing tank"],
        ["MEDIUM", "A tank holding 3 m³ gains 2 m³/min and loses 1.5 m³/min. After 10 min it holds", ["8 m³", "5 m³", "23 m³", "18 m³"], "A", "3 + 0.5 × 10.", "Filling"],
        ["HARD", "Flushing that 10 m³ tank to 1% of its initial concentration takes about", ["46 min", "10 min", "23 min", "100 min"], "A", "τ ln 100.", "Mixing tank"],
        ["HARD", "A tank initially at zero receives feed at 10 kg/m³. After one time constant it is at about", ["6.32 kg/m³", "3.68 kg/m³", "10 kg/m³", "5 kg/m³"], "A", "10(1 − e⁻¹).", "Mixing tank"],
      ],
    },
    "Gibbs phase rule and degrees of freedom": {
      lesson: [
        { id: "rule", type: "formula", label: "Phase rule", expression: "F = C − P + 2 − r − s  (r independent reactions, s special constraints)" },
        { id: "dof", type: "text", heading: "Degree-of-freedom analysis", body: "For a process unit, DOF = unknowns − independent equations (balances, specifications, equilibrium relations). A well-posed problem has DOF = 0." },
      ],
      mcqs: [
        ["EASY", "Gibbs' phase rule for a non-reacting system is", ["F = C − P + 2", "F = C + P − 2", "F = P − C + 2", "F = C − P"], "A", "Intensive variables.", "Phase rule"],
        ["EASY", "The triple point of pure water has how many degrees of freedom?", ["0", "1", "2", "3"], "A", "1 − 3 + 2.", "Phase rule"],
        ["MEDIUM", "A binary mixture in vapour–liquid equilibrium has", ["2 degrees of freedom", "1", "3", "0"], "A", "2 − 2 + 2.", "Phase rule"],
        ["MEDIUM", "A pure substance with two phases in equilibrium has", ["1 degree of freedom", "0", "2", "3"], "A", "Saturation curve.", "Phase rule"],
        ["HARD", "CaCO₃(s) ⇌ CaO(s) + CO₂(g) at equilibrium has", ["1 degree of freedom", "0", "2", "3"], "A", "C = 3, P = 3, r = 1.", "Reacting systems"],
        ["HARD", "NH₄Cl(s) ⇌ NH₃(g) + HCl(g), starting from pure NH₄Cl, has", ["1 degree of freedom", "2", "0", "3"], "A", "C = 3, P = 2, r = 1, s = 1.", "Reacting systems"],
      ],
    },
  },

  "Chemical Engineering Thermodynamics": {
    "Equations of state": {
      lesson: [
        { id: "vdw", type: "formula", label: "van der Waals", expression: "(P + a/V²)(V − b) = RT;  a = 27R²T_c²/(64P_c),  b = RT_c/(8P_c),  Z_c = 3/8" },
        { id: "virial", type: "formula", label: "Virial (low pressure)", expression: "Z = 1 + BP/RT" },
        { id: "cubic", type: "text", heading: "Other EOS", body: "Redlich–Kwong, Soave–Redlich–Kwong and Peng–Robinson cubics are used for VLE; corresponding-states correlations use T_r, P_r and the acentric factor ω (Pitzer)." },
      ],
      mcqs: [
        ["EASY", "The van der Waals equation predicts a critical compressibility of", ["0.375", "0.29", "1", "0.25"], "A", "3/8.", "van der Waals"],
        ["EASY", "In the van der Waals equation, b represents", ["the molecules' own volume", "attraction", "temperature", "the gas constant"], "A", "Excluded volume.", "van der Waals"],
        ["MEDIUM", "B = −100 cm³/mol at 300 K and 10 bar gives Z of about", ["0.960", "0.996", "1.040", "0.900"], "A", "1 − 1000/(83.14 × 300).", "Virial"],
        ["MEDIUM", "For CO₂ (T_c = 304.2 K, P_c = 73.8 bar), the van der Waals b is about", ["42.8 cm³/mol", "128 cm³/mol", "21.4 cm³/mol", "94 cm³/mol"], "A", "RT_c/(8P_c).", "van der Waals"],
        ["HARD", "1 mol CO₂ in 500 cm³ at 300 K has a van der Waals pressure of about", ["40 bar", "50 bar", "30 bar", "65 bar"], "A", "54.6 − a/V² with a ≈ 3.66 × 10⁶ bar·cm⁶/mol².", "van der Waals"],
        ["HARD", "The ideal-gas law for the same state gives about", ["49.9 bar", "40 bar", "24.9 bar", "60 bar"], "A", "83.14 × 300/500.", "Ideal gas"],
      ],
    },
    "Residual properties": {
      lesson: [
        { id: "def", type: "formula", label: "Definition", expression: "M^R = M − M^ig (same T and P)" },
        { id: "virial", type: "formula", label: "From the virial equation", expression: "G^R/RT = BP/RT = ln φ;  H^R = P(B − T dB/dT);  S^R = −P dB/dT" },
        { id: "use", type: "text", heading: "Use", body: "Real-fluid properties are built as ideal-gas values plus residuals: H = H^ig + H^R. Residuals vanish for an ideal gas." },
      ],
      mcqs: [
        ["EASY", "A residual property is the", ["real value minus the ideal-gas value at the same T and P", "ideal minus real at different T", "excess over an ideal solution", "molar value at infinite dilution"], "A", "Departure function.", "Definition"],
        ["EASY", "For an ideal gas, residual properties are", ["zero", "one", "infinite", "negative"], "A", "No departure.", "Definition"],
        ["MEDIUM", "With BP/RT = −0.0401, the fugacity coefficient is about", ["0.961", "1.041", "0.960", "0.9"], "A", "e^(−0.0401).", "Fugacity"],
        ["MEDIUM", "P = 10 bar and dB/dT = 10⁻⁶ m³/(mol·K) give S^R of", ["−1 J/(mol·K)", "1 J/(mol·K)", "−10 J/(mol·K)", "−0.1 J/(mol·K)"], "A", "−10⁶ × 10⁻⁶.", "Entropy"],
        ["HARD", "B = −10⁻⁴ m³/mol, dB/dT = 10⁻⁶ m³/(mol·K), T = 300 K, P = 10 bar give H^R of", ["−400 J/mol", "−100 J/mol", "+200 J/mol", "−300 J/mol"], "A", "10⁶(−10⁻⁴ − 3 × 10⁻⁴).", "Enthalpy"],
        ["HARD", "If H^ig = 10 000 J/mol, the real-gas enthalpy at that state is", ["9600 J/mol", "10 400 J/mol", "10 000 J/mol", "9900 J/mol"], "A", "H^ig + H^R.", "Enthalpy"],
      ],
    },
    "Partial molar properties and chemical potential": {
      lesson: [
        { id: "def", type: "formula", label: "Partial molar property", expression: "M̄ᵢ = (∂(nM)/∂nᵢ)_T,P,nⱼ;  M = Σ xᵢ M̄ᵢ;  Gibbs–Duhem: Σ xᵢ dM̄ᵢ = 0" },
        { id: "mu", type: "text", heading: "Chemical potential", body: "µᵢ = Ḡᵢ. At phase equilibrium, each component's chemical potential (or fugacity) is equal in every phase." },
        { id: "ex", type: "example", title: "Worked example", question: "V = 100x₁ + 80x₂ + 2.5x₁x₂ cm³/mol.", steps: ["V̄₁ = 100 + 2.5x₂².", "At x₁ = 0.5: 100.625."], answer: "V̄₁ = 100.625 cm³/mol" },
      ],
      mcqs: [
        ["EASY", "The chemical potential of a component equals its", ["partial molar Gibbs energy", "partial molar volume", "mole fraction", "molar enthalpy"], "A", "µᵢ = Ḡᵢ.", "Chemical potential"],
        ["EASY", "The Gibbs–Duhem equation states (constant T, P)", ["Σ xᵢ dM̄ᵢ = 0", "Σ M̄ᵢ = 0", "Σ xᵢ = 0", "dG = 0 always"], "A", "Constrains partial properties.", "Gibbs–Duhem"],
        ["MEDIUM", "V = 100x₁ + 80x₂ + 2.5x₁x₂ cm³/mol gives V̄₁ at x₁ = 0.5 of", ["100.625 cm³/mol", "100 cm³/mol", "102.5 cm³/mol", "90.6 cm³/mol"], "A", "100 + 2.5 × 0.25.", "Partial molar volume"],
        ["MEDIUM", "The mixture's molar volume at x₁ = 0.5 is", ["90.625 cm³/mol", "90 cm³/mol", "100.625 cm³/mol", "92.5 cm³/mol"], "A", "50 + 40 + 0.625.", "Molar volume"],
        ["HARD", "V̄₁ at infinite dilution (x₁ → 0) is", ["102.5 cm³/mol", "100 cm³/mol", "80 cm³/mol", "97.5 cm³/mol"], "A", "100 + 2.5 × 1.", "Infinite dilution"],
        ["HARD", "For phase equilibrium, each component must have equal", ["chemical potential in all phases", "mole fraction in all phases", "partial molar volume", "molar enthalpy"], "A", "Equilibrium criterion.", "Equilibrium"],
      ],
    },
    Fugacity: {
      lesson: [
        { id: "def", type: "formula", label: "Definition", expression: "f = φ P;  ln φ = ∫₀ᴾ (Z − 1) dP/P;  ideal gas: φ = 1" },
        { id: "liq", type: "formula", label: "Pure liquid (Poynting)", expression: "f^L ≈ φ^sat P^sat exp(V^L (P − P^sat)/RT)" },
        { id: "mix", type: "text", heading: "Mixtures", body: "In an ideal (Lewis–Randall) solution, fᵢ = xᵢ fᵢ(pure). Non-ideality is carried by the activity coefficient: fᵢ = γᵢ xᵢ fᵢ." },
      ],
      mcqs: [
        ["EASY", "For an ideal gas, fugacity equals", ["pressure", "zero", "mole fraction", "temperature"], "A", "φ = 1.", "Definition"],
        ["EASY", "The Poynting factor corrects liquid fugacity for", ["pressure above saturation", "temperature", "composition", "molar mass"], "A", "Compressed liquid.", "Liquids"],
        ["MEDIUM", "B = −200 cm³/mol, P = 5 bar, T = 300 K give a fugacity of about", ["4.80 bar", "5.20 bar", "5 bar", "4.0 bar"], "A", "5e^(−0.0401).", "Virial"],
        ["MEDIUM", "If Z = 1 − 0.005P (P in bar), φ at 10 bar is about", ["0.951", "0.95", "0.995", "1.05"], "A", "ln φ = −0.05.", "Definition"],
        ["HARD", "V^L = 18 cm³/mol and P − P^sat = 100 bar at 300 K give a Poynting factor of about", ["1.075", "1.007", "1.72", "1.0"], "A", "exp(1800/24 942).", "Poynting"],
        ["HARD", "In an ideal solution with xᵢ = 0.3 and pure fugacity 2 bar, fᵢ is", ["0.6 bar", "2 bar", "0.3 bar", "6.7 bar"], "A", "Lewis–Randall.", "Mixtures"],
      ],
    },
    "Activity coefficients and excess properties": {
      lesson: [
        { id: "ge", type: "formula", label: "Excess Gibbs energy", expression: "G^E/RT = Σ xᵢ ln γᵢ;  ideal solution: γᵢ = 1, G^E = 0" },
        { id: "marg", type: "formula", label: "One-parameter Margules", expression: "G^E/RT = A x₁x₂;  ln γ₁ = A x₂²;  ln γ₁^∞ = A" },
        { id: "dev", type: "text", heading: "Deviations", body: "γ > 1 (positive deviation) can produce a maximum-pressure, minimum-boiling azeotrope; γ < 1 a minimum-pressure, maximum-boiling one. Other models: van Laar, Wilson, NRTL, UNIQUAC." },
      ],
      mcqs: [
        ["EASY", "In an ideal solution, activity coefficients are", ["1", "0", "∞", "less than 1"], "A", "No excess properties.", "Ideal solution"],
        ["EASY", "For an ideal solution, G^E is", ["zero", "positive", "negative", "infinite"], "A", "By definition.", "Excess properties"],
        ["MEDIUM", "Margules A = 1.2 at x₁ = 0.4 gives γ₁ of about", ["1.54", "1.21", "3.32", "1.12"], "A", "e^(1.2 × 0.36).", "Margules"],
        ["MEDIUM", "The same model gives γ₁ at infinite dilution of about", ["3.32", "1.2", "2.72", "1.54"], "A", "e^1.2.", "Margules"],
        ["HARD", "At x₁ = 0.4 with A = 1.2, G^E/RT is", ["0.288", "0.48", "0.12", "1.2"], "A", "1.2 × 0.4 × 0.6.", "Margules"],
        ["HARD", "Strong positive deviation from Raoult's law can give", ["a minimum-boiling azeotrope", "a maximum-boiling azeotrope", "ideal behaviour", "no vapour"], "A", "Maximum-pressure azeotrope.", "Azeotropes"],
      ],
    },
    "Vapour–liquid equilibrium": {
      lesson: [
        { id: "raoult", type: "formula", label: "Raoult's law and modified Raoult's law", expression: "yᵢ P = xᵢ Pᵢ^sat  (× γᵢ for non-ideal liquids)" },
        { id: "bubble", type: "formula", label: "Bubble and dew pressures (ideal)", expression: "P_bubble = Σ xᵢ Pᵢ^sat;  P_dew = 1/Σ(yᵢ/Pᵢ^sat);  α = P₁^sat/P₂^sat" },
        { id: "ex", type: "example", title: "Worked example", question: "P₁^sat = 100 kPa, P₂^sat = 40 kPa, x₁ = 0.4.", steps: ["P = 40 + 24 = 64 kPa.", "y₁ = 40/64."], answer: "64 kPa, y₁ = 0.625" },
      ],
      mcqs: [
        ["EASY", "Raoult's law states", ["yᵢP = xᵢPᵢ^sat", "yᵢ = xᵢ", "P = Σ yᵢPᵢ^sat", "xᵢP = yᵢPᵢ^sat"], "A", "Ideal liquid and vapour.", "Raoult"],
        ["EASY", "With P₁^sat = 100 kPa and P₂^sat = 40 kPa, the relative volatility is", ["2.5", "0.4", "60", "1.4"], "A", "100/40.", "Relative volatility"],
        ["MEDIUM", "That ideal binary at x₁ = 0.4 has a bubble pressure of", ["64 kPa", "70 kPa", "52.6 kPa", "40 kPa"], "A", "40 + 24.", "Bubble point"],
        ["MEDIUM", "The vapour in equilibrium has y₁ of", ["0.625", "0.4", "0.5", "0.75"], "A", "40/64.", "Bubble point"],
        ["HARD", "The same system's dew pressure for y₁ = 0.4 is about", ["52.6 kPa", "64 kPa", "46 kPa", "70 kPa"], "A", "1/(0.004 + 0.015).", "Dew point"],
        ["HARD", "With γ₁ = 1.2 and γ₂ = 1.1 at x₁ = 0.4, the bubble pressure is", ["74.4 kPa", "64 kPa", "70.4 kPa", "80 kPa"], "A", "48 + 26.4.", "Modified Raoult"],
      ],
    },
    "Chemical reaction equilibrium": {
      lesson: [
        { id: "k", type: "formula", label: "Equilibrium constant", expression: "ΔG° = −RT ln K;  ideal gases: K = Π (yᵢ P/P°)^νᵢ" },
        { id: "vh", type: "formula", label: "van 't Hoff", expression: "ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁)", note: "Exothermic reactions: K falls as T rises (Le Chatelier)." },
        { id: "ex", type: "example", title: "Worked example", question: "A(g) ⇌ 2B(g) at 1 bar, K = 1, starting from pure A.", steps: ["n_A = 1 − ε, n_B = 2ε, total 1 + ε.", "4ε²/(1 − ε²) = 1."], answer: "ε ≈ 0.447" },
      ],
      mcqs: [
        ["EASY", "The standard Gibbs energy change and K are related by", ["ΔG° = −RT ln K", "ΔG° = RT ln K", "ΔG° = −RK", "K = ΔG°/RT"], "A", "Standard result.", "Equilibrium constant"],
        ["EASY", "For an exothermic reaction, raising temperature makes K", ["decrease", "increase", "stay constant", "become infinite"], "A", "van 't Hoff.", "Temperature"],
        ["MEDIUM", "ΔG° = −10 kJ/mol at 298 K gives K of about", ["57", "4.0", "0.018", "10"], "A", "e^(10 000/2478).", "Equilibrium constant"],
        ["MEDIUM", "A ⇌ B (ideal gases) with K = 3 starting from pure A reaches a conversion of", ["0.75", "0.33", "0.67", "0.9"], "A", "ε/(1 − ε) = 3.", "Conversion"],
        ["HARD", "K = 10 at 300 K and ΔH° = −50 kJ/mol give K at 350 K of about", ["0.57", "175", "5", "1.2"], "A", "ln ratio = −2.86.", "van 't Hoff"],
        ["HARD", "A(g) ⇌ 2B(g) at 1 bar with K = 1, from pure A, reaches a conversion of about", ["0.447", "0.5", "0.333", "0.707"], "A", "4ε² = 1 − ε².", "Conversion"],
      ],
    },
  },

  "Fluid Mechanics": {
    "Non-Newtonian fluids": {
      lesson: [
        { id: "models", type: "table", caption: "Models", headers: ["Fluid", "Law"], rows: [["Power-law, n < 1", "Pseudoplastic (shear-thinning): polymer melts, paints"], ["Power-law, n > 1", "Dilatant (shear-thickening): starch suspensions"], ["Bingham plastic", "τ = τ_y + µ_p γ̇: toothpaste, slurries"], ["Time-dependent", "Thixotropic (thins with time), rheopectic (thickens)"]] },
        { id: "pl", type: "formula", label: "Power law", expression: "τ = K γ̇ⁿ;  apparent viscosity µ_a = K γ̇^(n − 1)" },
        { id: "pipe", type: "text", heading: "In pipes", body: "Shear-thinning fluids have flatter velocity profiles than the Newtonian parabola. A Bingham fluid flows only if the wall stress exceeds its yield stress." },
      ],
      mcqs: [
        ["EASY", "A shear-thinning (pseudoplastic) power-law fluid has", ["n < 1", "n > 1", "n = 1", "n = 0"], "A", "Viscosity falls with shear rate.", "Power law"],
        ["EASY", "Toothpaste is best modelled as a", ["Bingham plastic", "Newtonian fluid", "dilatant fluid", "ideal fluid"], "A", "Needs a yield stress.", "Bingham"],
        ["MEDIUM", "K = 2 Pa·sⁿ and n = 0.5 at γ̇ = 100 s⁻¹ give a shear stress of", ["20 Pa", "200 Pa", "10 Pa", "2 Pa"], "A", "2 × 10.", "Power law"],
        ["MEDIUM", "A Bingham fluid with τ_y = 10 Pa and µ_p = 0.1 Pa·s at γ̇ = 50 s⁻¹ carries", ["15 Pa", "5 Pa", "10 Pa", "50 Pa"], "A", "10 + 5.", "Bingham"],
        ["HARD", "That power-law fluid at 100 s⁻¹ has an apparent viscosity of", ["0.2 Pa·s", "2 Pa·s", "0.02 Pa·s", "20 Pa·s"], "A", "20/100.", "Apparent viscosity"],
        ["HARD", "A Bingham fluid with τ_y = 10 Pa in a pipe whose wall stress would be 8 Pa", ["doesn't flow", "flows as a Newtonian fluid", "flows turbulently", "flows with a parabolic profile"], "A", "Below yield stress.", "Bingham"],
      ],
    },
    "Surface tension and capillarity": {
      lesson: [
        { id: "lap", type: "formula", label: "Pressure across curved surfaces", expression: "droplet or jet surface: Δp = 2σ/r;  soap bubble (two surfaces): Δp = 4σ/r" },
        { id: "cap", type: "formula", label: "Capillary rise", expression: "h = 2σ cos θ / (ρ g r)" },
        { id: "note", type: "text", heading: "Wetting", body: "Water wets glass (θ < 90°) and rises; mercury doesn't wet glass (θ > 90°) and is depressed." },
      ],
      mcqs: [
        ["EASY", "Water in a clean glass tube", ["rises above the outside level", "is depressed", "stays level", "boils"], "A", "Wets glass.", "Capillarity"],
        ["EASY", "Mercury in a glass tube", ["is depressed", "rises", "stays level", "evaporates"], "A", "θ > 90°.", "Capillarity"],
        ["MEDIUM", "Water (σ = 0.073 N/m, θ = 0) in a 0.5 mm-radius tube rises about", ["29.8 mm", "14.9 mm", "59.6 mm", "2.98 mm"], "A", "2 × 0.073/(9810 × 5 × 10⁻⁴).", "Capillary rise"],
        ["MEDIUM", "A 1 mm-radius water droplet (σ = 0.073 N/m) has an excess pressure of", ["146 Pa", "73 Pa", "292 Pa", "14.6 Pa"], "A", "2σ/r.", "Laplace pressure"],
        ["HARD", "A 2 cm-radius soap bubble with σ = 0.03 N/m has an excess pressure of", ["6 Pa", "3 Pa", "1.5 Pa", "12 Pa"], "A", "4σ/r.", "Laplace pressure"],
        ["HARD", "Halving the tube radius makes capillary rise", ["double", "half", "four times", "unchanged"], "A", "h ∝ 1/r.", "Capillary rise"],
      ],
    },
  },

  "Mechanical Operations": {
    "Particle size, shape and distribution": {
      lesson: [
        { id: "sph", type: "formula", label: "Sphericity and specific surface", expression: "ψ = (surface of equal-volume sphere)/(particle surface);  A_w = 6/(ψ ρ_p D_p)", note: "Sphere ψ = 1; cube ≈ 0.806." },
        { id: "mean", type: "table", caption: "Mean diameters (mass fractions xᵢ)", headers: ["Mean", "Formula"], rows: [["Volume–surface (Sauter)", "D₃₂ = 1/Σ(xᵢ/Dᵢ)"], ["Mass mean", "Σ xᵢ Dᵢ"]] },
      ],
      mcqs: [
        ["EASY", "The sphericity of a sphere is", ["1", "0.806", "0.5", "π/6"], "A", "By definition.", "Sphericity"],
        ["EASY", "The Sauter mean diameter is the", ["volume–surface mean", "arithmetic mean", "mass mean", "median"], "A", "D₃₂.", "Mean diameters"],
        ["MEDIUM", "The sphericity of a cube is about", ["0.806", "1", "0.524", "0.9"], "A", "π^(1/3)(6V)^(2/3)/A.", "Sphericity"],
        ["MEDIUM", "Equal mass fractions at 1 mm and 2 mm give a Sauter mean of about", ["1.33 mm", "1.5 mm", "1.41 mm", "1.2 mm"], "A", "1/(0.5 + 0.25).", "Mean diameters"],
        ["HARD", "The same sample has a mass-mean diameter of", ["1.5 mm", "1.33 mm", "2 mm", "1 mm"], "A", "0.5 × 1 + 0.5 × 2.", "Mean diameters"],
        ["HARD", "Spheres of 1 mm and density 2500 kg/m³ have a specific surface of", ["2.4 m²/kg", "6 m²/kg", "0.24 m²/kg", "24 m²/kg"], "A", "6/(2500 × 10⁻³).", "Specific surface"],
      ],
    },
    "Size reduction": {
      lesson: [
        { id: "laws", type: "table", caption: "Energy laws", headers: ["Law", "Energy per mass", "Best for"], rows: [["Rittinger", "K_R (1/D_b − 1/D_a)", "Fine grinding (new surface)"], ["Kick", "K_K ln(D_a/D_b)", "Coarse crushing"], ["Bond", "0.3162 W_i (1/√D_b − 1/√D_a), D in mm, kWh/t", "General"]] },
        { id: "mill", type: "formula", label: "Ball mill critical speed", expression: "n_c = (1/2π) √(g/(R − r))" },
      ],
      mcqs: [
        ["EASY", "Rittinger's law suits", ["fine grinding", "coarse crushing", "screening", "filtration"], "A", "Energy ∝ new surface.", "Rittinger"],
        ["EASY", "By Kick's law, energy depends on the", ["reduction ratio", "new surface", "particle density", "mill speed"], "A", "ln(D_a/D_b).", "Kick"],
        ["MEDIUM", "With W_i = 12 kWh/t, grinding from 10 mm to 1 mm needs about", ["2.6 kWh/t", "3.8 kWh/t", "1.2 kWh/t", "12 kWh/t"], "A", "3.794(1 − 0.316).", "Bond"],
        ["MEDIUM", "A ball mill of 0.5 m radius (small balls) has a critical speed of about", ["42 rpm", "60 rpm", "30 rpm", "85 rpm"], "A", "0.705 rps.", "Critical speed"],
        ["HARD", "By Kick's law, if 50 → 10 mm takes 10 kW, then 10 → 2 mm at the same rate takes", ["10 kW", "50 kW", "2 kW", "5 kW"], "A", "Same ratio.", "Kick"],
        ["HARD", "By Rittinger's law, grinding 1 → 0.1 mm needs how many times the energy of 10 → 1 mm?", ["10", "1", "100", "2.3"], "A", "(10 − 1)/(1 − 0.1).", "Rittinger"],
      ],
    },
    "Screening and classification": {
      lesson: [
        { id: "eff", type: "formula", label: "Screen effectiveness", expression: "E = (D x_D/(F x_F)) × (B(1 − x_B)/(F(1 − x_F)))  (x = oversize fraction)" },
        { id: "mesh", type: "text", heading: "Sieves and classifiers", body: "Tyler mesh number = openings per inch (200 mesh ≈ 74 µm). Classifiers separate by settling velocity, so particle size and density both matter." },
      ],
      mcqs: [
        ["EASY", "The Tyler mesh number is the number of", ["openings per inch", "openings per cm", "wires per mm", "microns"], "A", "Standard series.", "Sieves"],
        ["EASY", "A perfect screen has an effectiveness of", ["1", "0.5", "0", "∞"], "A", "All oversize to overflow.", "Effectiveness"],
        ["MEDIUM", "F = 100 kg with 40% oversize; overflow 45 kg with 80% oversize. Recovery of oversize in the overflow is", ["0.9", "0.8", "0.45", "0.36"], "A", "36/40.", "Recovery"],
        ["MEDIUM", "In the same case, recovery of undersize in the underflow is", ["0.85", "0.9", "0.55", "0.6"], "A", "51/60.", "Recovery"],
        ["HARD", "That screen's overall effectiveness is about", ["0.765", "0.9", "0.85", "0.5"], "A", "0.9 × 0.85.", "Effectiveness"],
        ["HARD", "Classifiers separate particles by", ["settling velocity (size and density)", "colour", "electric charge only", "magnetism only"], "A", "Hydraulic or air classification.", "Classification"],
      ],
    },
    "Free and hindered settling": {
      lesson: [
        { id: "laws", type: "table", caption: "Terminal velocity", headers: ["Regime", "v_t"], rows: [["Stokes (Re < 1)", "g D_p²(ρ_p − ρ)/(18µ)"], ["Newton (10³ < Re < 2 × 10⁵)", "1.74 √(g D_p(ρ_p − ρ)/ρ)"]] },
        { id: "hind", type: "formula", label: "Hindered settling (Richardson–Zaki)", expression: "v_s = v_t εⁿ  (n ≈ 4.65 at low Re)" },
      ],
      mcqs: [
        ["EASY", "Stokes' law applies for particle Reynolds numbers", ["below 1", "above 1000", "between 1 and 1000", "any value"], "A", "Creeping flow.", "Stokes"],
        ["EASY", "Hindered settling is slower than free settling because of", ["particle interactions and upflow of displaced fluid", "lower gravity", "higher particle density", "temperature"], "A", "Crowding.", "Hindered"],
        ["MEDIUM", "A 50 µm sand grain (2650 kg/m³) in water (µ = 10⁻³ Pa·s) settles at about", ["2.25 mm/s", "0.22 mm/s", "22 mm/s", "4.5 mm/s"], "A", "9.81 × 2.5 × 10⁻⁹ × 1650/0.018.", "Stokes"],
        ["MEDIUM", "Its Reynolds number is about", ["0.11", "1.1", "11", "0.011"], "A", "1000 × 0.00225 × 5 × 10⁻⁵/10⁻³.", "Stokes"],
        ["HARD", "At ε = 0.6 with n = 4.65, hindered settling velocity is what fraction of free settling?", ["0.093", "0.6", "0.36", "0.23"], "A", "0.6^4.65.", "Richardson–Zaki"],
        ["HARD", "In the Newton regime, doubling particle size multiplies terminal velocity by", ["√2", "4", "2", "1"], "A", "∝ √D.", "Newton"],
      ],
    },
    "Centrifuges and cyclones": {
      lesson: [
        { id: "sep", type: "formula", label: "Centrifugal separation", expression: "separation factor = rω²/g;  settling velocity scales by the same factor (Stokes)" },
        { id: "cyc", type: "formula", label: "Cyclone cut size (Lapple)", expression: "d₅₀ = √(9µB/(2π N V_i (ρ_p − ρ)))" },
        { id: "note", type: "text", heading: "Notes", body: "d₅₀ is collected with 50% efficiency; higher inlet velocity or more turns lower it. Centrifuge capacity is often expressed through the Σ factor: Q = 2v_g Σ." },
      ],
      mcqs: [
        ["EASY", "A centrifuge's separation factor is", ["rω²/g", "g/(rω²)", "ω/g", "r/g"], "A", "Multiples of gravity.", "Centrifuges"],
        ["EASY", "A cyclone's cut diameter is the size collected with", ["50% efficiency", "100% efficiency", "0% efficiency", "90% efficiency"], "A", "d₅₀.", "Cyclones"],
        ["MEDIUM", "r = 0.1 m at 3000 rpm gives a separation factor of about", ["1006", "314", "100", "3000"], "A", "0.1 × 314.16²/9.81.", "Centrifuges"],
        ["MEDIUM", "In that centrifuge, a particle's Stokes settling velocity is multiplied by about", ["1006", "31.7", "100", "3000"], "A", "Same factor.", "Centrifuges"],
        ["HARD", "µ = 1.8 × 10⁻⁵ Pa·s, B = 0.1 m, N = 5, V_i = 15 m/s, ρ_p = 2000 kg/m³ give d₅₀ of about", ["4.1 µm", "41 µm", "0.41 µm", "10 µm"], "A", "√(1.62 × 10⁻⁵/942 478).", "Cyclones"],
        ["HARD", "Raising a cyclone's inlet velocity makes its cut size", ["smaller (∝ 1/√V_i)", "larger", "unchanged", "zero"], "A", "Stronger vortex.", "Cyclones"],
      ],
    },
    "Thickening and clarification": {
      lesson: [
        { id: "batch", type: "text", heading: "Batch settling", body: "A settling test shows clear liquid, a zone of constant concentration, a transition zone and a compression zone; Kynch's theory turns this curve into thickener design data." },
        { id: "area", type: "formula", label: "Areas", expression: "thickener unit area = (1/C − 1/C_u)/v_s (per kg/h of solids);  clarifier area = Q/v_s" },
      ],
      mcqs: [
        ["EASY", "Kynch's theory analyses", ["batch settling of concentrated suspensions", "filtration", "drying", "crushing"], "A", "Thickener design.", "Kynch"],
        ["EASY", "A clarifier is sized so the upflow (overflow) rate is", ["below the particles' settling velocity", "above it", "equal to the inflow", "zero"], "A", "Particles must sink.", "Clarification"],
        ["MEDIUM", "C = 100 kg/m³, C_u = 400 kg/m³ and v_s = 1 m/h for 1000 kg/h of solids need about", ["7.5 m²", "10 m²", "2.5 m²", "75 m²"], "A", "1000 × (0.01 − 0.0025)/1.", "Thickener"],
        ["MEDIUM", "100 m³/h with particles settling at 2 m/h needs a clarifier area of", ["50 m²", "200 m²", "25 m²", "100 m²"], "A", "Q/v_s.", "Clarifier"],
        ["HARD", "1000 kg/h of solids leaving at 400 kg/m³ give an underflow of", ["2.5 m³/h", "0.4 m³/h", "4 m³/h", "25 m³/h"], "A", "1000/400.", "Underflow"],
        ["HARD", "The last zone to form in a batch settling test is the", ["compression zone", "clear liquid zone", "constant-concentration zone", "feed zone"], "A", "Solids squeeze out liquid.", "Batch settling"],
      ],
    },
    Filtration: {
      lesson: [
        { id: "cp", type: "formula", label: "Constant-pressure filtration", expression: "t/V = (µαc/(2A²ΔP)) V + µR_m/(AΔP)", note: "A plot of t/V against V is a straight line: the slope gives α, the intercept the medium resistance." },
        { id: "cake", type: "text", heading: "Cakes", body: "Compressible cakes have α = α₀ΔPˢ; for s = 1 raising pressure doesn't raise the rate. Filter aids (diatomite) keep cakes porous." },
      ],
      mcqs: [
        ["EASY", "In constant-pressure filtration, t/V plotted against V gives", ["a straight line", "an exponential", "a parabola", "a constant"], "A", "Ruth equation.", "Constant pressure"],
        ["EASY", "Filter aids are used to", ["keep the cake porous", "increase viscosity", "seal the cloth", "heat the slurry"], "A", "Better permeability.", "Filter aids"],
        ["MEDIUM", "t/V = 2000V + 500 (s/m³, V in m³). Collecting 0.1 m³ takes", ["70 s", "200 s", "50 s", "250 s"], "A", "2000 × 0.01 + 50.", "Constant pressure"],
        ["MEDIUM", "For an incompressible cake with negligible medium resistance, doubling the pressure makes the time for a given volume", ["half", "double", "a quarter", "unchanged"], "A", "t ∝ 1/ΔP.", "Pressure"],
        ["HARD", "With the same constants, collecting 0.2 m³ takes", ["180 s", "140 s", "100 s", "280 s"], "A", "2000 × 0.04 + 100.", "Constant pressure"],
        ["HARD", "For a highly compressible cake with s = 1 and negligible medium resistance, raising pressure", ["doesn't raise the filtration rate", "doubles the rate", "halves the rate", "stops filtration"], "A", "α rises in proportion.", "Compressible cake"],
      ],
    },
    "Agitation and mixing": {
      lesson: [
        { id: "np", type: "formula", label: "Power number", expression: "N_P = P/(ρN³D_a⁵);  Re = ρND_a²/µ" },
        { id: "reg", type: "text", heading: "Regimes", body: "Laminar: N_P ∝ 1/Re (P ∝ µN²D_a³). Turbulent, baffled: N_P is constant (≈ 5 for a Rushton turbine), so P ∝ N³D_a⁵. Baffles stop vortex formation." },
        { id: "scale", type: "formula", label: "Scale-up at constant P/V", expression: "N₂ = N₁ (D₁/D₂)^(2/3)" },
      ],
      mcqs: [
        ["EASY", "Baffles in a stirred tank prevent", ["vortex formation", "heat transfer", "mixing", "settling"], "A", "Break swirl.", "Baffles"],
        ["EASY", "In the turbulent regime, the power number is", ["roughly constant", "proportional to 1/Re", "zero", "proportional to Re"], "A", "Fully turbulent.", "Power number"],
        ["MEDIUM", "A Rushton turbine (N_P = 5), 0.5 m diameter at 2 rps in water, draws", ["1.25 kW", "2.5 kW", "0.625 kW", "5 kW"], "A", "5 × 1000 × 8 × 0.03125.", "Power"],
        ["MEDIUM", "Its impeller Reynolds number is", ["5 × 10⁵", "5 × 10³", "10⁶", "2.5 × 10⁵"], "A", "1000 × 2 × 0.25/10⁻³.", "Reynolds number"],
        ["HARD", "Scaling up to twice the impeller diameter at constant P/V needs a speed of about", ["1.26 rps", "1 rps", "2 rps", "0.5 rps"], "A", "2 × 2^(−2/3).", "Scale-up"],
        ["HARD", "In the turbulent regime, doubling impeller speed multiplies power by", ["8", "4", "2", "32"], "A", "P ∝ N³.", "Power"],
      ],
    },
    "Flow through packed beds": {
      lesson: [
        { id: "ergun", type: "formula", label: "Ergun equation (ψ = 1)", expression: "ΔP/L = 150µV(1 − ε)²/(ε³D_p²) + 1.75ρV²(1 − ε)/(ε³D_p)", note: "First term (Kozeny–Carman) dominates at low Re; second (Burke–Plummer) at high Re." },
        { id: "sens", type: "text", heading: "Sensitivity", body: "Pressure drop depends strongly on voidage (through ε³) and on particle size (1/D_p² in the viscous term)." },
      ],
      mcqs: [
        ["EASY", "The Ergun equation combines", ["Kozeny–Carman (viscous) and Burke–Plummer (inertial) terms", "Darcy and Bernoulli", "Stokes and Newton", "Fick and Fourier"], "A", "Two regimes.", "Ergun"],
        ["EASY", "Packed-bed pressure drop is especially sensitive to", ["voidage", "fluid colour", "column material", "temperature only"], "A", "ε³ in the denominator.", "Sensitivity"],
        ["MEDIUM", "µ = 10⁻³ Pa·s, V = 1 mm/s, ε = 0.4 and D_p = 1 mm give a viscous term of about", ["844 Pa/m", "84 Pa/m", "8440 Pa/m", "16 Pa/m"], "A", "150 × 10⁻⁶ × 0.36/(0.064 × 10⁻⁶).", "Ergun"],
        ["MEDIUM", "Adding the inertial term (water), the total pressure gradient is about", ["860 Pa/m", "844 Pa/m", "1000 Pa/m", "900 Pa/m"], "A", "844 + 16.", "Ergun"],
        ["HARD", "Reducing voidage from 0.40 to 0.35 multiplies the viscous term by about", ["1.75", "1.15", "1.49", "2.5"], "A", "(0.65/0.6)² (0.4/0.35)³.", "Sensitivity"],
        ["HARD", "Halving particle size multiplies the viscous pressure drop by", ["4", "2", "8", "1/2"], "A", "∝ 1/D_p².", "Sensitivity"],
      ],
    },
    Fluidization: {
      lesson: [
        { id: "dp", type: "formula", label: "Bed pressure drop once fluidized", expression: "ΔP = L(1 − ε)(ρ_p − ρ)g = buoyant bed weight / area" },
        { id: "umf", type: "formula", label: "Minimum fluidization (small particles, viscous Ergun)", expression: "U_mf ≈ D_p²(ρ_p − ρ)g ε_mf³/(150µ(1 − ε_mf))" },
        { id: "types", type: "text", heading: "Behaviour", body: "Liquid–solid beds expand smoothly (particulate); gas–solid beds bubble (aggregative). Above the terminal velocity, particles are carried out (elutriation, pneumatic transport)." },
      ],
      mcqs: [
        ["EASY", "Once a bed is fluidized, its pressure drop equals", ["the buoyant weight of solids per unit area", "zero", "the fluid's kinetic energy", "twice the bed weight"], "A", "Bed is supported by the fluid.", "Pressure drop"],
        ["EASY", "Gas–solid fluidization is usually", ["aggregative (bubbling)", "particulate", "laminar plug flow", "static"], "A", "Bubbles form.", "Behaviour"],
        ["MEDIUM", "1000 kg of solids (ρ_p = 2500 kg/m³) fluidized by water over 1 m² gives a pressure drop of about", ["5.9 kPa", "9.8 kPa", "3.9 kPa", "24.5 kPa"], "A", "1000 × 0.6 × 9.81.", "Pressure drop"],
        ["MEDIUM", "ε_mf = 0.45 and ρ_p = 2500 kg/m³ fluidized by air give a pressure gradient of about", ["13.5 kPa/m", "24.5 kPa/m", "11 kPa/m", "5.9 kPa/m"], "A", "0.55 × 2499 × 9.81.", "Pressure drop"],
        ["HARD", "100 µm particles (2500 kg/m³) in air (µ = 1.8 × 10⁻⁵ Pa·s) with ε_mf = 0.45 have U_mf of about", ["1.5 cm/s", "15 cm/s", "0.15 cm/s", "5 cm/s"], "A", "Viscous Ergun.", "Minimum fluidization"],
        ["HARD", "Above the particles' terminal velocity, the bed", ["is carried out of the column", "settles", "packs tighter", "stops flowing"], "A", "Pneumatic transport.", "Elutriation"],
      ],
    },
  },
};
