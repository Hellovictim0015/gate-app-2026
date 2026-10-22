// CH · Heat Transfer Equipment, Mass Transfer and Chemical Reaction Engineering: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CH_TRANSFER: Record<string, Record<string, TopicContent>> = {
  "Heat Transfer Equipment": {
    "Double pipe and shell-and-tube exchanger design": {
      lesson: [
        { id: "design", type: "formula", label: "Design equation", expression: "Q = U A F ΔT_lm;  1/U ≈ 1/h_i + 1/h_o + R_f (thin wall)", note: "F = 1 for pure counterflow; multipass shell-and-tube exchangers use F < 1." },
        { id: "lmtd", type: "formula", label: "Log-mean temperature difference", expression: "ΔT_lm = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂)  (= ΔT when ΔT₁ = ΔT₂)" },
        { id: "types", type: "text", heading: "Equipment", body: "Double-pipe exchangers suit small duties; shell-and-tube units (TEMA types) handle large duties with baffles on the shell side. For the same terminal temperatures counterflow gives a larger LMTD than parallel flow; fouling lowers U." },
        { id: "ex", type: "example", title: "Worked example", question: "Hot 150 → 100 °C, cold 30 → 80 °C, counterflow, Q = 100 kW, U = 500 W/m²·K.", steps: ["ΔT₁ = ΔT₂ = 70 K.", "A = 100 000/(500 × 70)."], answer: "≈ 2.86 m²" },
      ],
      mcqs: [
        ["EASY", "For the same terminal temperatures, the LMTD of counterflow compared with parallel flow is", ["greater", "smaller", "equal", "zero"], "A", "More uniform driving force.", "LMTD"],
        ["EASY", "Fouling on exchanger surfaces", ["lowers the overall coefficient U", "raises U", "doesn't affect U", "raises the LMTD"], "A", "Extra resistance.", "Fouling"],
        ["MEDIUM", "Hot 150 → 100 °C and cold 30 → 80 °C in counterflow give an LMTD of", ["70 K", "55.8 K", "60 K", "50 K"], "A", "Equal end differences.", "LMTD"],
        ["MEDIUM", "That exchanger with Q = 100 kW and U = 500 W/m²·K needs an area of about", ["2.86 m²", "3.58 m²", "1.43 m²", "5 m²"], "A", "Q/(UΔT).", "Area"],
        ["HARD", "h_i = 1000, h_o = 2000 W/m²·K and R_f = 0.0002 m²·K/W give U of about", ["588 W/m²·K", "667 W/m²·K", "500 W/m²·K", "3000 W/m²·K"], "A", "1/0.0017.", "Overall coefficient"],
        ["HARD", "19 mm OD tubes 4 m long provide 20 m² with about", ["84 tubes", "42 tubes", "168 tubes", "60 tubes"], "A", "20/(π × 0.019 × 4).", "Tube count"],
      ],
    },
    "Evaporators: single and multiple effect": {
      lesson: [
        { id: "bal", type: "formula", label: "Single effect", expression: "water evaporated from solids balance;  Q = U A ΔT;  steam economy = kg vapour / kg steam" },
        { id: "multi", type: "text", heading: "Multiple effects", body: "Vapour from one effect heats the next. With n effects, economy rises roughly n-fold (about 0.8 per effect), but capacity stays about that of a single effect with the same overall ΔT. Boiling-point rise (BPR, from a Dühring plot) reduces the usable ΔT. Feed may be forward or backward." },
        { id: "ex", type: "example", title: "Worked example", question: "10 000 kg/h of 5% solution concentrated to 25%, economy 0.8.", steps: ["Product 2000 kg/h; water evaporated 8000 kg/h.", "Steam = 8000/0.8."], answer: "10 000 kg/h of steam" },
      ],
      mcqs: [
        ["EASY", "Adding effects to an evaporator mainly raises its", ["steam economy", "capacity", "BPR", "surface temperature"], "A", "Capacity stays similar.", "Multiple effect"],
        ["EASY", "Boiling-point rise is caused by", ["dissolved solute", "high steam pressure", "fouling", "vacuum"], "A", "Colligative effect.", "BPR"],
        ["MEDIUM", "Concentrating 10 000 kg/h from 5% to 25% solids evaporates", ["8000 kg/h", "2000 kg/h", "5000 kg/h", "7500 kg/h"], "A", "Product 2000 kg/h.", "Mass balance"],
        ["MEDIUM", "At an economy of 0.8, that duty needs steam of", ["10 000 kg/h", "6400 kg/h", "8000 kg/h", "12 500 kg/h"], "A", "8000/0.8.", "Economy"],
        ["HARD", "Evaporating 8000 kg/h (λ = 2257 kJ/kg) with U = 2000 W/m²·K and ΔT = 25 K needs about", ["100 m²", "50 m²", "200 m²", "160 m²"], "A", "5016 kW/(2000 × 25).", "Area"],
        ["HARD", "A triple effect (≈ 0.8 economy per effect) evaporating 8000 kg/h needs steam of about", ["3330 kg/h", "8000 kg/h", "2670 kg/h", "10 000 kg/h"], "A", "8000/2.4.", "Multiple effect"],
      ],
    },
  },

  "Mass Transfer Fundamentals": {
    "Fick's laws": {
      lesson: [
        { id: "laws", type: "formula", label: "Fick's laws", expression: "J_A = −D_AB dC_A/dz;  ∂C_A/∂t = D_AB ∂²C_A/∂z²" },
        { id: "mag", type: "table", caption: "Typical diffusivities", headers: ["Medium", "D (m²/s)"], rows: [["Gases", "≈ 10⁻⁵"], ["Liquids", "≈ 10⁻⁹"], ["Solids", "≈ 10⁻¹⁴ or less"]] },
        { id: "scale", type: "text", heading: "Length and time", body: "Diffusion penetrates a distance of order √(Dt), so time grows with the square of thickness. A semi-infinite medium follows C = C_s erfc(z/(2√(Dt))) after a surface step." },
      ],
      mcqs: [
        ["EASY", "Fick's first law gives the flux as", ["−D dC/dz", "D dC/dz", "−D d²C/dz²", "D/C"], "A", "Down the gradient.", "First law"],
        ["EASY", "A typical diffusivity in liquids is about", ["10⁻⁹ m²/s", "10⁻⁵ m²/s", "10⁻¹⁴ m²/s", "1 m²/s"], "A", "Dense medium.", "Diffusivities"],
        ["MEDIUM", "D = 10⁻⁹ m²/s and a 10 mol/m³ drop over 1 mm give a flux of", ["10⁻⁵ mol/(m²·s)", "10⁻⁸ mol/(m²·s)", "10⁻² mol/(m²·s)", "10⁻⁹ mol/(m²·s)"], "A", "10⁻⁹ × 10/10⁻³.", "First law"],
        ["MEDIUM", "With D = 10⁻⁹ m²/s, diffusion in 1000 s penetrates roughly", ["1 mm", "1 cm", "1 µm", "0.1 mm"], "A", "√(10⁻⁶).", "Penetration"],
        ["HARD", "Doubling a membrane's thickness changes the time to reach steady diffusion by a factor of", ["4", "2", "√2", "8"], "A", "t ∝ L².", "Scaling"],
        ["HARD", "In a semi-infinite solid, C/C_s at z = 2√(Dt) is about", ["0.157", "0.5", "0.84", "0.0047"], "A", "erfc(1).", "Second law"],
      ],
    },
    "Molecular diffusion in gases and liquids": {
      lesson: [
        { id: "cases", type: "formula", label: "Steady diffusion in gases", expression: "equimolar counter-diffusion: N_A = D(p_A1 − p_A2)/(RTz);  through stagnant B: N_A = D P (p_A1 − p_A2)/(RTz p_BM)", note: "p_BM = log mean of p_B at the two ends; stagnant-film flux is larger by P/p_BM." },
        { id: "dep", type: "text", heading: "Dependence", body: "Gas diffusivity varies roughly as T^1.5/P (Chapman–Enskog). In liquids, Wilke–Chang gives D ∝ T/µ." },
      ],
      mcqs: [
        ["EASY", "Diffusion through a stagnant gas exceeds equimolar counter-diffusion by the factor", ["P/p_BM", "p_BM/P", "1", "2"], "A", "Bulk flow adds to diffusion.", "Stagnant film"],
        ["EASY", "Gas diffusivity varies with temperature roughly as", ["T^1.5", "T", "1/T", "T²"], "A", "Kinetic theory.", "Gases"],
        ["MEDIUM", "D = 2 × 10⁻⁵ m²/s, z = 0.1 m, 298 K, p_A from 10 to 0 kPa (equimolar) give N_A of about", ["8.1 × 10⁻⁴ mol/(m²·s)", "8.1 × 10⁻² mol/(m²·s)", "2 × 10⁻⁴ mol/(m²·s)", "8.1 × 10⁻⁶ mol/(m²·s)"], "A", "0.2/(8.314 × 298 × 0.1).", "Equimolar"],
        ["MEDIUM", "The same conditions with A diffusing through stagnant B at 1 atm give about", ["8.5 × 10⁻⁴ mol/(m²·s)", "8.1 × 10⁻⁴ mol/(m²·s)", "7.7 × 10⁻⁴ mol/(m²·s)", "1.6 × 10⁻³ mol/(m²·s)"], "A", "× P/p_BM = 1.053.", "Stagnant film"],
        ["HARD", "Doubling the total pressure makes a gas diffusivity", ["half", "double", "unchanged", "four times"], "A", "D ∝ 1/P.", "Gases"],
        ["HARD", "Raising a liquid from 298 to 323 K while its viscosity falls from 0.89 to 0.55 mPa·s multiplies D by about", ["1.75", "1.08", "1.62", "2.5"], "A", "(323/298)(0.89/0.55).", "Liquids"],
      ],
    },
    "Mass transfer coefficients": {
      lesson: [
        { id: "def", type: "formula", label: "Coefficients", expression: "N_A = k_c ΔC = k_G Δp = k_y Δy = k_x Δx;  k_c = k_G RT;  Sh = k_c L/D" },
        { id: "overall", type: "formula", label: "Overall gas-phase coefficient", expression: "1/K_y = 1/k_y + m/k_x", note: "Highly soluble gas (small m): gas film controls; sparingly soluble gas: liquid film controls." },
        { id: "corr", type: "formula", label: "Sphere correlation", expression: "Sh = 2 + 0.6 Re^0.5 Sc^(1/3)" },
      ],
      mcqs: [
        ["EASY", "For a highly soluble gas, the controlling resistance is in the", ["gas film", "liquid film", "interface", "packing"], "A", "Small m.", "Overall coefficient"],
        ["EASY", "The Sherwood number is", ["k_c L/D", "k_c D/L", "D/(k_c L)", "k_c/(LD)"], "A", "Mass-transfer Nusselt number.", "Sherwood"],
        ["MEDIUM", "Sh = 100 with D = 2 × 10⁻⁵ m²/s and L = 0.05 m gives k_c of", ["0.04 m/s", "0.004 m/s", "0.4 m/s", "0.25 m/s"], "A", "100 × 2 × 10⁻⁵/0.05.", "Sherwood"],
        ["MEDIUM", "k_y = 0.01, k_x = 0.02 and m = 2 give K_y of", ["0.005", "0.0067", "0.01", "0.0033"], "A", "1/(100 + 100).", "Overall coefficient"],
        ["HARD", "In that case, the gas film carries what fraction of the total resistance?", ["0.5", "0.33", "0.67", "1"], "A", "100/200.", "Resistances"],
        ["HARD", "A sphere at Re = 100 and Sc = 1 has Sh of", ["8", "2", "6", "62"], "A", "2 + 0.6 × 10.", "Correlation"],
      ],
    },
    "Film, penetration and surface renewal theories": {
      lesson: [
        { id: "theories", type: "table", caption: "Interfacial theories", headers: ["Theory", "Coefficient", "Dependence on D"], rows: [["Film (Whitman)", "k = D/δ", "∝ D"], ["Penetration (Higbie)", "k = 2√(D/(πt))", "∝ D^0.5"], ["Surface renewal (Danckwerts)", "k = √(D s)", "∝ D^0.5"]] },
        { id: "note", type: "text", heading: "Meaning", body: "Experiments usually show k ∝ D^0.5 to D^0.67, supporting renewal-type models for agitated or falling liquids." },
      ],
      mcqs: [
        ["EASY", "In film theory, the mass-transfer coefficient varies as", ["D", "√D", "D²", "1/D"], "A", "k = D/δ.", "Film theory"],
        ["EASY", "In penetration theory, the coefficient varies as", ["√D", "D", "D²", "D^(1/3)"], "A", "Transient diffusion.", "Penetration"],
        ["MEDIUM", "A 0.1 mm film with D = 10⁻⁹ m²/s gives k of", ["10⁻⁵ m/s", "10⁻⁶ m/s", "10⁻⁴ m/s", "10⁻⁹ m/s"], "A", "D/δ.", "Film theory"],
        ["MEDIUM", "Higbie's model with D = 10⁻⁹ m²/s and 1 s exposure gives k of about", ["3.6 × 10⁻⁵ m/s", "10⁻⁵ m/s", "6.3 × 10⁻⁵ m/s", "1.8 × 10⁻⁵ m/s"], "A", "2√(10⁻⁹/π).", "Penetration"],
        ["HARD", "Danckwerts' model with s = 1 s⁻¹ and D = 10⁻⁹ m²/s gives k of about", ["3.2 × 10⁻⁵ m/s", "10⁻⁹ m/s", "10⁻⁵ m/s", "6.3 × 10⁻⁵ m/s"], "A", "√(Ds).", "Surface renewal"],
        ["HARD", "In penetration theory, quadrupling D multiplies k by", ["2", "4", "16", "1.41"], "A", "√4.", "Penetration"],
      ],
    },
    "Momentum, heat and mass transfer analogies": {
      lesson: [
        { id: "rey", type: "text", heading: "Reynolds analogy", body: "For Pr = Sc = 1, f/2 = St = St_M: momentum, heat and mass are transported the same way by turbulence." },
        { id: "cc", type: "formula", label: "Chilton–Colburn", expression: "j_H = St Pr^(2/3) = j_D = St_M Sc^(2/3) = f/2;  St_M = k_c/V = Sh/(Re Sc)" },
        { id: "lewis", type: "formula", label: "Heat and mass together", expression: "h/(k_c ρ c_p) = Le^(2/3),  Le = Sc/Pr = α/D" },
      ],
      mcqs: [
        ["EASY", "The Chilton–Colburn analogy states", ["j_H = j_D = f/2", "Nu = Sh", "Pr = Sc", "f = St"], "A", "With Pr and Sc corrections.", "Chilton–Colburn"],
        ["EASY", "The simple Reynolds analogy applies when", ["Pr = Sc = 1", "Re = 1", "Le = 0", "f = 0"], "A", "Equal diffusivities.", "Reynolds analogy"],
        ["MEDIUM", "f = 0.005 and Sc = 1 give a mass-transfer Stanton number of", ["0.0025", "0.005", "0.01", "0.00125"], "A", "f/2.", "Analogy"],
        ["MEDIUM", "With St_M = 0.0025, Re = 10 000 and Sc = 1, Sh is", ["25", "250", "2.5", "40"], "A", "St_M Re Sc.", "Analogy"],
        ["HARD", "Air with h = 50 W/m²·K, ρc_p ≈ 1200 J/(m³·K) and Le = 1 has k_c of about", ["0.042 m/s", "0.42 m/s", "0.024 m/s", "4.2 m/s"], "A", "50/1200.", "Lewis relation"],
        ["HARD", "With f/2 = 0.0025 and Sc = 0.6, St_M is about", ["0.0035", "0.0025", "0.0042", "0.0018"], "A", "0.0025/0.6^(2/3).", "Chilton–Colburn"],
      ],
    },
    "Stage efficiency and HTU–NTU": {
      lesson: [
        { id: "eff", type: "formula", label: "Stage efficiencies", expression: "overall E_o = N_theoretical/N_actual;  Murphree E_MV = (y_n − y_n+1)/(y*_n − y_n+1)" },
        { id: "htu", type: "formula", label: "Packed columns", expression: "Z = HTU × NTU;  NTU_OG = ∫ dy/(y − y*);  HETP = height per theoretical stage" },
        { id: "dilute", type: "text", heading: "Dilute case", body: "With straight lines, NTU = (y₁ − y₂)/Δy_lm. If the gas meets solute-free liquid and y* ≈ 0 throughout, NTU = ln(y₁/y₂)." },
      ],
      mcqs: [
        ["EASY", "Packed height equals", ["HTU × NTU", "HTU/NTU", "HETP/NTU", "NTU²"], "A", "Transfer units.", "HTU–NTU"],
        ["EASY", "Overall column efficiency is", ["theoretical stages / actual stages", "actual / theoretical", "Murphree × 2", "HETP/Z"], "A", "Definition.", "Efficiency"],
        ["MEDIUM", "8 theoretical stages at 70% overall efficiency need", ["12 actual trays", "11 trays", "6 trays", "10 trays"], "A", "8/0.7 = 11.4, round up.", "Efficiency"],
        ["MEDIUM", "HTU = 0.5 m and NTU = 6 give a packed height of", ["3 m", "12 m", "0.083 m", "6.5 m"], "A", "0.5 × 6.", "HTU–NTU"],
        ["HARD", "y_n+1 = 0.4, y_n = 0.6 and y*_n = 0.7 give a Murphree efficiency of about", ["0.67", "0.86", "0.5", "0.33"], "A", "0.2/0.3.", "Murphree"],
        ["HARD", "A dilute absorber from y = 0.02 to 0.002 with y* ≈ 0 throughout needs NTU of about", ["2.30", "10", "0.9", "4.6"], "A", "ln 10.", "NTU"],
      ],
    },
  },

  "Mass Transfer Operations": {
    Distillation: {
      lesson: [
        { id: "mt", type: "text", heading: "McCabe–Thiele", body: "Equilibrium curve y = αx/(1 + (α − 1)x); rectifying line y = (R/(R + 1))x + x_D/(R + 1); q-line slope q/(q − 1) (q = 1 for saturated liquid feed). Total reflux gives the minimum number of stages; minimum reflux gives infinite stages." },
        { id: "fenske", type: "formula", label: "Fenske (total reflux)", expression: "N_min = ln[(x_D/(1 − x_D))((1 − x_W)/x_W)] / ln α" },
        { id: "rmin", type: "formula", label: "Minimum reflux (pinch at the feed)", expression: "R_min = (x_D − y*)/(y* − x*)" },
      ],
      mcqs: [
        ["EASY", "Operating at total reflux gives", ["the minimum number of stages", "the minimum reflux", "zero product", "maximum stages"], "A", "Operating lines on the diagonal.", "Limits"],
        ["EASY", "A saturated liquid feed has q =", ["1", "0", "0.5", "−1"], "A", "All liquid at its bubble point.", "q-line"],
        ["MEDIUM", "α = 2.5, x_D = 0.95 and x_W = 0.05 need a minimum of about", ["6.4 stages", "3.2 stages", "8 stages", "12 stages"], "A", "ln 361/ln 2.5.", "Fenske"],
        ["MEDIUM", "With saturated liquid feed z_F = 0.5 and α = 2.5, R_min for x_D = 0.95 is about", ["1.1", "0.5", "2.2", "1.5"], "A", "y* = 0.714.", "Minimum reflux"],
        ["HARD", "At R = 2 and x_D = 0.95, the rectifying line meets the y-axis at about", ["0.317", "0.475", "0.633", "0.95"], "A", "x_D/(R + 1).", "Operating line"],
        ["HARD", "A feed that is half vapour (q = 0.5) has a q-line slope of", ["−1", "1", "0.5", "∞"], "A", "q/(q − 1).", "q-line"],
      ],
    },
    "Gas absorption": {
      lesson: [
        { id: "henry", type: "text", heading: "Equilibrium", body: "Henry's law y = mx (dilute). Low temperature and high pressure favour absorption." },
        { id: "min", type: "formula", label: "Minimum liquid rate (solute-free solvent)", expression: "(L/G)_min = (y₁ − y₂)/(x₁* − x₂),  x₁* = y₁/m" },
        { id: "kremser", type: "formula", label: "Kremser equation (A = L/mG)", expression: "N = ln[((y₁ − mx₂)/(y₂ − mx₂))(1 − 1/A) + 1/A] / ln A" },
      ],
      mcqs: [
        ["EASY", "Absorption is favoured by", ["low temperature and high pressure", "high temperature and low pressure", "high temperature only", "vacuum"], "A", "Higher solubility.", "Conditions"],
        ["EASY", "The absorption factor is", ["L/(mG)", "mG/L", "L/G", "m"], "A", "Operating vs equilibrium slope.", "Absorption factor"],
        ["MEDIUM", "y₁ = 0.02, y₂ = 0.002, x₂ = 0 and m = 1.5 give (L/G)_min of", ["1.35", "1.5", "0.9", "2.0"], "A", "0.018/0.01333.", "Minimum L/G"],
        ["MEDIUM", "At 1.5 × the minimum (L/G = 2.025), the absorption factor is", ["1.35", "2.03", "0.74", "3.04"], "A", "2.025/1.5.", "Absorption factor"],
        ["HARD", "The Kremser equation then gives about", ["4 stages", "2 stages", "6 stages", "10 stages"], "A", "ln 3.333/ln 1.35.", "Kremser"],
        ["HARD", "With m = 1.5, gas at y = 0.03 is in equilibrium with liquid of x =", ["0.02", "0.045", "0.03", "0.015"], "A", "y/m.", "Henry's law"],
      ],
    },
    "Liquid–liquid extraction": {
      lesson: [
        { id: "k", type: "formula", label: "Immiscible solvents (distribution coefficient K)", expression: "extraction factor E = K S/F;  one stage: fraction left = 1/(1 + E);  n cross-current stages (S/n each): (1 + E/n)^(−n)" },
        { id: "cc", type: "formula", label: "Countercurrent (Kremser form)", expression: "fraction left = (E − 1)/(E^(n + 1) − 1)" },
        { id: "tern", type: "text", heading: "Ternary diagrams", body: "Triangular diagrams show the two-phase region; at the plait point the extract and raffinate become identical. Selectivity β = (y_A/x_A)/(y_B/x_B) must exceed 1." },
      ],
      mcqs: [
        ["EASY", "At the plait point,", ["extract and raffinate phases become identical", "all solute is extracted", "the solvent is pure", "selectivity is infinite"], "A", "End of the two-phase region.", "Ternary diagrams"],
        ["EASY", "For extraction to work, selectivity must be", ["greater than 1", "less than 1", "exactly 1", "zero"], "A", "Solvent prefers solute.", "Selectivity"],
        ["MEDIUM", "K = 4 and S/F = 1 in one stage extract", ["80%", "75%", "50%", "95%"], "A", "1 − 1/5.", "Single stage"],
        ["MEDIUM", "The same solvent split between two cross-current stages extracts about", ["88.9%", "80%", "96%", "93.8%"], "A", "1 − 1/9.", "Cross-current"],
        ["HARD", "Two countercurrent stages with E = 4 extract about", ["95.2%", "88.9%", "99%", "93.8%"], "A", "1 − 3/63.", "Countercurrent"],
        ["HARD", "y_A = 0.3, x_A = 0.1, y_B = 0.05 and x_B = 0.5 give a selectivity of", ["30", "3", "0.1", "10"], "A", "3/0.1.", "Selectivity"],
      ],
    },
    Leaching: {
      lesson: [
        { id: "what", type: "text", heading: "Leaching", body: "Solid–liquid extraction: solvent dissolves solute from an inert solid. Finer particles and higher temperature (more solubility and diffusivity) speed it up." },
        { id: "wash", type: "formula", label: "Ideal washing with constant underflow (R = solvent per stage / solution retained)", expression: "cross-current n stages: fraction left = (1/(1 + R))ⁿ;  countercurrent: (R − 1)/(R^(n + 1) − 1)" },
      ],
      mcqs: [
        ["EASY", "Leaching is", ["solid–liquid extraction", "liquid–liquid extraction", "gas absorption", "drying"], "A", "Solute leaves a solid.", "Definition"],
        ["EASY", "Grinding the solid finer generally makes leaching", ["faster", "slower", "impossible", "unchanged"], "A", "Shorter diffusion path.", "Rate"],
        ["MEDIUM", "Underflow retains 1 kg solution per kg inert; one wash with 3 kg solvent leaves", ["25% of the solute", "33%", "75%", "10%"], "A", "1/(1 + 3).", "Washing"],
        ["MEDIUM", "Two such washes leave", ["6.25%", "12.5%", "25%", "1.6%"], "A", "0.25².", "Washing"],
        ["HARD", "Two countercurrent stages with R = 3 leave about", ["7.7% of the solute", "6.25%", "3.7%", "11%"], "A", "2/26.", "Countercurrent"],
        ["HARD", "Raising temperature speeds leaching mainly because it raises", ["solubility and diffusivity", "solid density", "particle size", "viscosity"], "A", "Faster dissolution.", "Rate"],
      ],
    },
    Drying: {
      lesson: [
        { id: "moist", type: "formula", label: "Moisture", expression: "dry basis X = water/dry solid;  free moisture = X − X*;  X = w/(1 − w) from wet basis w" },
        { id: "periods", type: "text", heading: "Drying periods", body: "In the constant-rate period the surface stays wet and sits near the wet-bulb temperature. Below the critical moisture X_c the rate falls." },
        { id: "time", type: "formula", label: "Drying time (X* = 0, linear falling rate)", expression: "constant: t = (L_s/A)(X₁ − X_c)/N_c;  falling: t = (L_s/A)(X_c/N_c) ln(X_c/X₂)" },
      ],
      mcqs: [
        ["EASY", "In the constant-rate period, the drying surface stays near the", ["wet-bulb temperature", "dry-bulb temperature", "dew point", "boiling point"], "A", "Surface is wet.", "Periods"],
        ["EASY", "Free moisture is", ["X − X*", "X + X*", "X*", "X_c − X"], "A", "Removable moisture.", "Moisture"],
        ["MEDIUM", "20% moisture on a wet basis is, on a dry basis,", ["0.25", "0.2", "0.167", "0.8"], "A", "0.2/0.8.", "Moisture"],
        ["MEDIUM", "L_s/A = 20 kg/m², N_c = 1 kg/(m²·h), X from 0.5 to X_c = 0.2 takes", ["6 h", "10 h", "4 h", "3 h"], "A", "20 × 0.3/1.", "Constant rate"],
        ["HARD", "Falling from X_c = 0.2 to 0.05 (linear, X* = 0) takes about", ["5.5 h", "3 h", "6 h", "8.3 h"], "A", "20 × 0.2 × ln 4.", "Falling rate"],
        ["HARD", "Total drying time from 0.5 to 0.05 is about", ["11.5 h", "9 h", "6 h", "14 h"], "A", "6 + 5.55.", "Total"],
      ],
    },
    "Humidification and dehumidification": {
      lesson: [
        { id: "h", type: "formula", label: "Air–water vapour", expression: "H = 0.622 p_w/(P − p_w);  RH = p_w/p_sat;  humid heat c_s = 1.005 + 1.88H kJ/(kg dry air·K)" },
        { id: "terms", type: "text", heading: "Temperatures", body: "Dew point: where air cooled at constant humidity saturates. Wet-bulb and adiabatic saturation temperatures nearly coincide for air–water. Cooling towers: range = hot water in − cold water out; approach = cold water out − wet-bulb temperature." },
      ],
      mcqs: [
        ["EASY", "The dew point is the temperature at which air", ["becomes saturated when cooled at constant humidity", "boils", "has zero humidity", "equals the wet bulb always"], "A", "Condensation starts.", "Dew point"],
        ["EASY", "A cooling tower's range is", ["hot water in minus cold water out", "cold water out minus wet bulb", "dry bulb minus wet bulb", "air flow / water flow"], "A", "Water cooling achieved.", "Cooling towers"],
        ["MEDIUM", "p_w = 2 kPa at 101.325 kPa gives an absolute humidity of about", ["0.0125 kg/kg", "0.02 kg/kg", "0.0062 kg/kg", "0.125 kg/kg"], "A", "0.622 × 2/99.3.", "Humidity"],
        ["MEDIUM", "At 30 °C (p_sat = 4.246 kPa), that air has an RH of about", ["47%", "53%", "62%", "21%"], "A", "2/4.246.", "Relative humidity"],
        ["HARD", "Air with H = 0.0125 kg/kg has a humid heat of about", ["1.029 kJ/(kg·K)", "1.005 kJ/(kg·K)", "1.88 kJ/(kg·K)", "1.25 kJ/(kg·K)"], "A", "1.005 + 1.88 × 0.0125.", "Humid heat"],
        ["HARD", "Water cooled from 40 to 30 °C with a 25 °C wet bulb has an approach of", ["5 °C", "10 °C", "15 °C", "25 °C"], "A", "30 − 25.", "Cooling towers"],
      ],
    },
    Adsorption: {
      lesson: [
        { id: "iso", type: "table", caption: "Isotherms", headers: ["Model", "Form"], rows: [["Langmuir", "q = q_m K C/(1 + K C): monolayer, uniform sites"], ["Freundlich", "q = K C^(1/n): empirical, heterogeneous surfaces"], ["BET", "Multilayer; surface area measurement"]] },
        { id: "types", type: "text", heading: "Physical vs chemical", body: "Physisorption is weak (van der Waals), reversible and can be multilayer; chemisorption forms chemical bonds and is a monolayer. In fixed beds, a sharp breakthrough curve means a narrow mass-transfer zone (favourable isotherm)." },
        { id: "batch", type: "formula", label: "Batch balance", expression: "V(C₀ − C) = m q(C)" },
      ],
      mcqs: [
        ["EASY", "The Langmuir isotherm assumes", ["monolayer coverage on uniform sites", "multilayer coverage", "no saturation", "chemical reaction in the bulk"], "A", "Ideal surface.", "Langmuir"],
        ["EASY", "Physical adsorption is", ["weak, reversible and can be multilayer", "strong and irreversible", "always a monolayer", "a bulk reaction"], "A", "van der Waals forces.", "Types"],
        ["MEDIUM", "Langmuir with q_m = 2 mmol/g and K = 0.5 L/mmol at C = 2 mmol/L gives q of", ["1.0 mmol/g", "2.0 mmol/g", "0.5 mmol/g", "1.5 mmol/g"], "A", "2 × 1/(1 + 1).", "Langmuir"],
        ["MEDIUM", "Freundlich with K = 3 and 1/n = 0.5 at C = 4 gives q of", ["6", "12", "3", "1.5"], "A", "3 × 2.", "Freundlich"],
        ["HARD", "1 L at 10 mmol/L contacts 2 g of that Langmuir adsorbent. The equilibrium concentration is about", ["6.9 mmol/L", "5 mmol/L", "8 mmol/L", "2 mmol/L"], "A", "C² − 4C − 20 = 0.", "Batch"],
        ["HARD", "A sharp breakthrough curve indicates", ["a narrow mass-transfer zone", "a poor adsorbent", "channelling", "an unfavourable isotherm"], "A", "Efficient bed use.", "Fixed beds"],
      ],
    },
    "Membrane separations": {
      lesson: [
        { id: "types", type: "table", caption: "Pressure-driven membranes", headers: ["Process", "Removes"], rows: [["Microfiltration", "Suspended particles, bacteria"], ["Ultrafiltration", "Macromolecules"], ["Nanofiltration", "Divalent ions, small organics"], ["Reverse osmosis", "Salts"]] },
        { id: "ro", type: "formula", label: "Reverse osmosis", expression: "J_w = L_p (ΔP − Δπ);  π = iCRT;  rejection R = 1 − C_p/C_f" },
        { id: "cp", type: "text", heading: "Practical points", body: "Concentration polarisation builds solute at the membrane surface, raising local osmotic pressure. Gas permeation separates by permeability ratio α = P_A/P_B." },
      ],
      mcqs: [
        ["EASY", "Reverse osmosis needs an applied pressure greater than the", ["osmotic pressure difference", "atmospheric pressure only", "vapour pressure", "hydrostatic head"], "A", "Reverses natural flow.", "Reverse osmosis"],
        ["EASY", "Concentration polarisation is", ["solute build-up at the membrane surface", "membrane swelling", "flux increase", "pore enlargement"], "A", "Boundary-layer effect.", "Polarisation"],
        ["MEDIUM", "0.6 mol/L NaCl (i = 2) at 298 K has an osmotic pressure of about", ["29.7 bar", "14.9 bar", "60 bar", "2.97 bar"], "A", "2 × 600 × 8.314 × 298 Pa.", "Osmotic pressure"],
        ["MEDIUM", "Feed at 35 g/L and permeate at 0.35 g/L mean a rejection of", ["99%", "90%", "1%", "99.9%"], "A", "1 − 0.01.", "Rejection"],
        ["HARD", "L_p = 10⁻¹¹ m/(s·Pa), ΔP = 60 bar and Δπ = 30 bar give a flux of about", ["108 L/(m²·h)", "10.8 L/(m²·h)", "216 L/(m²·h)", "3 L/(m²·h)"], "A", "3 × 10⁻⁵ m/s.", "Flux"],
        ["HARD", "Gas permeabilities P_A/P_B = 50 give an ideal selectivity of", ["50", "7.1", "2500", "1/50"], "A", "Permeability ratio.", "Gas permeation"],
      ],
    },
  },

  "Chemical Reaction Engineering": {
    "Theories of reaction rates": {
      lesson: [
        { id: "arr", type: "formula", label: "Arrhenius", expression: "k = A e^(−E/RT);  ln(k₂/k₁) = (E/R)(1/T₁ − 1/T₂)" },
        { id: "theories", type: "table", caption: "Temperature dependence", headers: ["Theory", "k ∝"], rows: [["Arrhenius", "e^(−E/RT)"], ["Collision theory", "T^(1/2) e^(−E/RT)"], ["Transition-state theory", "T e^(−E/RT)"]] },
        { id: "note", type: "text", heading: "Sensitivity", body: "A larger activation energy makes a reaction more sensitive to temperature." },
      ],
      mcqs: [
        ["EASY", "The Arrhenius equation is", ["k = A e^(−E/RT)", "k = A e^(E/RT)", "k = AT", "k = E/RT"], "A", "Exponential in 1/T.", "Arrhenius"],
        ["EASY", "A higher activation energy makes the rate", ["more sensitive to temperature", "less sensitive", "independent of temperature", "negative"], "A", "Steeper Arrhenius plot.", "Sensitivity"],
        ["MEDIUM", "A rate that doubles from 300 to 310 K implies E of about", ["53.6 kJ/mol", "26.8 kJ/mol", "107 kJ/mol", "10 kJ/mol"], "A", "R ln 2/(1/300 − 1/310).", "Activation energy"],
        ["MEDIUM", "E = 80 kJ/mol: going from 300 to 320 K multiplies k by about", ["7.4", "2", "4", "15"], "A", "e^(2.0).", "Arrhenius"],
        ["HARD", "Collision theory makes the pre-exponential factor vary as", ["T^(1/2)", "T", "T²", "constant"], "A", "Collision frequency.", "Theories"],
        ["HARD", "E = 100 kJ/mol: k at 400 K is how many times k at 350 K?", ["≈ 73", "≈ 12", "≈ 4.3", "≈ 200"], "A", "e^(4.30).", "Arrhenius"],
      ],
    },
    "Kinetics of homogeneous reactions": {
      lesson: [
        { id: "int", type: "table", caption: "Integrated rate laws (A → products)", headers: ["Order", "Integrated form", "Half-life"], rows: [["0", "C = C₀ − kt", "C₀/(2k)"], ["1", "ln(C₀/C) = kt", "0.693/k"], ["2", "1/C − 1/C₀ = kt", "1/(kC₀)"]] },
        { id: "units", type: "text", heading: "Units and molecularity", body: "k has units of (concentration)^(1 − n) time⁻¹. Order equals molecularity only for elementary reactions." },
      ],
      mcqs: [
        ["EASY", "The half-life of a first-order reaction", ["doesn't depend on initial concentration", "rises with C₀", "falls with C₀", "is zero"], "A", "0.693/k.", "First order"],
        ["EASY", "A second-order rate constant has units of", ["concentration⁻¹ time⁻¹", "time⁻¹", "concentration time⁻¹", "dimensionless"], "A", "(conc)^(1 − n).", "Units"],
        ["MEDIUM", "k = 0.1 min⁻¹ (first order) gives a half-life of", ["6.93 min", "10 min", "0.693 min", "5 min"], "A", "0.693/0.1.", "First order"],
        ["MEDIUM", "That reaction reaches 75% conversion in", ["13.9 min", "10 min", "7.5 min", "20 min"], "A", "Two half-lives.", "First order"],
        ["HARD", "A second-order reaction with k = 0.05 L/(mol·min) and C₀ = 2 mol/L reaches 75% conversion in", ["30 min", "10 min", "20 min", "13.9 min"], "A", "(1/0.5 − 1/2)/0.05.", "Second order"],
        ["HARD", "A zero-order reaction with C₀ = 1 mol/L and k = 0.1 mol/(L·min) finishes in", ["10 min", "6.93 min", "5 min", "never"], "A", "C₀/k.", "Zero order"],
      ],
    },
    "Interpretation of kinetic data": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Idea"], rows: [["Integral", "Guess an order; check for a straight line (ln C vs t for first order, 1/C vs t for second)"], ["Differential", "Slope of ln(−r) vs ln C gives the order"], ["Half-life", "t½ ∝ C₀^(1 − n)"], ["Initial rates, isolation", "Vary one reactant at a time"]] },
      ],
      mcqs: [
        ["EASY", "For a first-order reaction, which plot is straight?", ["ln C vs t", "1/C vs t", "C vs t", "C² vs t"], "A", "Integral method.", "Integral method"],
        ["EASY", "In the differential method, the order is the slope of", ["ln(−r) vs ln C", "C vs t", "ln C vs t", "1/C vs t"], "A", "Power law.", "Differential method"],
        ["MEDIUM", "Halving C₀ doubles the half-life. The order is", ["2", "1", "0", "3"], "A", "t½ ∝ 1/C₀.", "Half-life method"],
        ["MEDIUM", "Rates are 0.01 at C = 1 and 0.04 at C = 2. The order is", ["2", "1", "4", "0.5"], "A", "4 = 2ⁿ.", "Initial rates"],
        ["HARD", "A half-life that stays the same when C₀ doubles means order", ["1", "0", "2", "0.5"], "A", "t½ independent of C₀.", "Half-life method"],
        ["HARD", "If t½ ∝ C₀^(−0.5), the order is", ["1.5", "0.5", "2", "−0.5"], "A", "1 − n = −0.5.", "Half-life method"],
      ],
    },
    "Ideal reactors: batch, CSTR and PFR": {
      lesson: [
        { id: "design", type: "formula", label: "Design equations", expression: "batch t = C_A0 ∫ dX/(−r_A);  CSTR τ = C_A0 X/(−r_A)_exit;  PFR τ = C_A0 ∫ dX/(−r_A)" },
        { id: "first", type: "formula", label: "First order", expression: "CSTR X = kτ/(1 + kτ);  PFR X = 1 − e^(−kτ);  N equal CSTRs: X = 1 − (1 + kτᵢ)^(−N)" },
        { id: "cmp", type: "text", heading: "Comparison", body: "A CSTR runs at the low exit concentration, so for positive-order reactions it needs more volume than a PFR for the same conversion. CSTRs in series approach PFR behaviour." },
      ],
      mcqs: [
        ["EASY", "For positive-order kinetics and the same conversion, a PFR needs", ["less volume than a CSTR", "more volume", "the same volume", "infinite volume"], "A", "Higher average concentration.", "Comparison"],
        ["EASY", "A CSTR operates throughout at", ["the exit concentration", "the feed concentration", "the average concentration", "zero concentration"], "A", "Perfect mixing.", "CSTR"],
        ["MEDIUM", "First order, k = 0.5 min⁻¹, 90% conversion in a PFR needs τ of", ["4.6 min", "18 min", "2.3 min", "9 min"], "A", "ln 10/0.5.", "PFR"],
        ["MEDIUM", "The same duty in a CSTR needs τ of", ["18 min", "4.6 min", "9 min", "36 min"], "A", "9/0.5.", "CSTR"],
        ["HARD", "Two equal CSTRs, each τ = 2 min, with k = 0.5 min⁻¹ give a conversion of", ["0.75", "0.5", "0.63", "0.86"], "A", "1 − 1/2².", "CSTRs in series"],
        ["HARD", "A second-order reaction in a CSTR with kC_A0τ = 2 reaches X of", ["0.5", "0.67", "0.75", "0.33"], "A", "X/(1 − X)² = 2.", "CSTR"],
      ],
    },
    "Multiple reactions": {
      lesson: [
        { id: "par", type: "text", heading: "Parallel reactions", body: "If the desired reaction has the higher order, keep reactant concentration high (batch or PFR, no dilution); if lower, keep it low (CSTR). Instantaneous selectivity = k₁C^(a₁)/(k₂C^(a₂))." },
        { id: "ser", type: "formula", label: "Series A → R → S (first order)", expression: "PFR: τ_opt = ln(k₂/k₁)/(k₂ − k₁), C_R,max/C_A0 = (k₁/k₂)^(k₂/(k₂ − k₁));  CSTR: τ_opt = 1/√(k₁k₂), C_R,max/C_A0 = 1/(√(k₂/k₁) + 1)²" },
      ],
      mcqs: [
        ["EASY", "If the desired parallel reaction has the higher order, you should keep reactant concentration", ["high", "low", "zero", "oscillating"], "A", "Favour the higher order.", "Parallel"],
        ["EASY", "In series reactions A → R → S, the intermediate R", ["passes through a maximum", "rises forever", "is never formed", "is constant"], "A", "Formed then consumed.", "Series"],
        ["MEDIUM", "k₁ = 0.2 and k₂ = 0.1 min⁻¹ give an optimum PFR space time of about", ["6.9 min", "10 min", "3.5 min", "7.1 min"], "A", "ln 0.5/(−0.1).", "Series"],
        ["MEDIUM", "The maximum C_R/C_A0 in that PFR is", ["0.5", "0.34", "0.67", "0.25"], "A", "2^(−1).", "Series"],
        ["HARD", "The same reactions in a CSTR give a maximum C_R/C_A0 of about", ["0.34", "0.5", "0.25", "0.41"], "A", "1/(√0.5 + 1)².", "Series"],
        ["HARD", "Desired order 2, undesired order 1, k₁ = k₂, C_A = 3: the instantaneous selectivity is", ["3", "1", "9", "1/3"], "A", "C_A^(2 − 1).", "Parallel"],
      ],
    },
    "Enzyme and microbial kinetics": {
      lesson: [
        { id: "mm", type: "formula", label: "Michaelis–Menten", expression: "v = V_max S/(K_m + S);  Lineweaver–Burk: 1/v = (K_m/V_max)(1/S) + 1/V_max" },
        { id: "monod", type: "formula", label: "Monod and the chemostat", expression: "µ = µ_max S/(K_s + S);  steady state: µ = D, S = K_s D/(µ_max − D), X = Y(S₀ − S);  washout when D > µ_max S₀/(K_s + S₀)" },
      ],
      mcqs: [
        ["EASY", "When S = K_m, the reaction rate is", ["V_max/2", "V_max", "0", "2V_max"], "A", "Definition of K_m.", "Michaelis–Menten"],
        ["EASY", "A Lineweaver–Burk plot graphs", ["1/v against 1/S", "v against S", "ln v against S", "v against 1/S"], "A", "Double reciprocal.", "Lineweaver–Burk"],
        ["MEDIUM", "V_max = 10 and K_m = 2 give, at S = 8,", ["v = 8", "v = 5", "v = 10", "v = 2"], "A", "80/10.", "Michaelis–Menten"],
        ["MEDIUM", "A chemostat with µ_max = 0.5 h⁻¹, K_s = 1 g/L and D = 0.25 h⁻¹ holds S at", ["1 g/L", "0.5 g/L", "2 g/L", "0.25 g/L"], "A", "0.25/0.25.", "Chemostat"],
        ["HARD", "With S₀ = 20 g/L and Y = 0.5, its biomass concentration is", ["9.5 g/L", "10 g/L", "19 g/L", "5 g/L"], "A", "0.5 × 19.", "Chemostat"],
        ["HARD", "Washout begins once the dilution rate exceeds about", ["0.476 h⁻¹", "0.5 h⁻¹", "0.25 h⁻¹", "0.4 h⁻¹"], "A", "0.5 × 20/21.", "Chemostat"],
      ],
    },
    "Residence time distribution": {
      lesson: [
        { id: "rtd", type: "formula", label: "RTD functions", expression: "F(t) = ∫₀ᵗ E dt;  t_m = ∫ t E dt;  ideal CSTR E = e^(−t/τ)/τ, F = 1 − e^(−t/τ);  ideal PFR E = δ(t − τ)" },
        { id: "tis", type: "formula", label: "Tanks-in-series model", expression: "N = t_m²/σ²;  first order: X = 1 − (1 + kτ/N)^(−N)" },
        { id: "seg", type: "text", heading: "Segregation", body: "For first-order reactions, conversion depends only on the RTD (segregated and maximum-mixedness models agree). The dispersion model is the alternative one-parameter model." },
      ],
      mcqs: [
        ["EASY", "An ideal CSTR has F(t) =", ["1 − e^(−t/τ)", "e^(−t/τ)", "δ(t − τ)", "t/τ"], "A", "Exponential washout.", "CSTR"],
        ["EASY", "An ideal PFR's E curve is", ["a delta function at τ", "an exponential", "a uniform pulse", "zero"], "A", "All fluid stays τ.", "PFR"],
        ["MEDIUM", "A tracer gives t_m = 10 min and σ² = 25 min². The tanks-in-series N is", ["4", "2.5", "0.4", "10"], "A", "100/25.", "Tanks in series"],
        ["MEDIUM", "That reactor with k = 0.1 min⁻¹ (first order) converts about", ["59%", "63%", "50%", "70%"], "A", "1 − 1.25⁻⁴.", "Tanks in series"],
        ["HARD", "In an ideal CSTR, the fraction of fluid leaving before one mean residence time is about", ["63%", "37%", "50%", "100%"], "A", "1 − e⁻¹.", "CSTR"],
        ["HARD", "First order, k = 0.1 min⁻¹ in an ideal CSTR with τ = 10 min converts", ["50%", "63%", "59%", "90%"], "A", "kτ/(1 + kτ).", "CSTR"],
      ],
    },
    "Non-isothermal reactors": {
      lesson: [
        { id: "adiab", type: "formula", label: "Adiabatic energy balance", expression: "T = T₀ + X(−ΔH_r)/c_p  (c_p per mol of A fed);  ΔT_ad = (−ΔH_r)/c_p" },
        { id: "mss", type: "text", heading: "CSTR steady states", body: "Heat generation vs temperature is S-shaped while heat removal is a straight line, so an exothermic CSTR can have up to three steady states (the middle one unstable)." },
        { id: "opt", type: "text", heading: "Reversible exothermic reactions", body: "Equilibrium conversion falls with temperature, so the optimum temperature profile starts high and falls along the reactor." },
      ],
      mcqs: [
        ["EASY", "In an adiabatic reactor, temperature varies with conversion", ["linearly", "exponentially", "not at all", "as X²"], "A", "Energy balance.", "Adiabatic"],
        ["EASY", "Multiple steady states in an exothermic CSTR arise from", ["an S-shaped heat-generation curve against a linear heat-removal line", "perfect mixing alone", "endothermic kinetics", "constant temperature"], "A", "Intersections.", "Steady states"],
        ["MEDIUM", "−ΔH_r = 50 kJ/mol and c_p = 200 J/(mol A fed·K) give an adiabatic temperature rise of", ["250 K", "500 K", "125 K", "50 K"], "A", "50 000/200.", "Adiabatic"],
        ["MEDIUM", "At 60% conversion, that reactor is hotter than the feed by", ["150 K", "250 K", "100 K", "60 K"], "A", "0.6 × 250.", "Adiabatic"],
        ["HARD", "For a reversible exothermic reaction, the optimum temperature along a PFR", ["falls with conversion", "rises with conversion", "stays constant", "oscillates"], "A", "Rate first, then equilibrium.", "Optimum profile"],
        ["HARD", "An endothermic reaction (ΔH_r = +20 kJ/mol, c_p = 100 J/(mol·K)) fed at 300 K adiabatically reaches, at X = 0.5,", ["200 K", "400 K", "250 K", "300 K"], "A", "300 − 0.5 × 200.", "Adiabatic"],
      ],
    },
    "Heterogeneous catalytic kinetics": {
      lesson: [
        { id: "steps", type: "text", heading: "Steps", body: "External diffusion, pore diffusion, adsorption, surface reaction, desorption; the slowest step controls. Langmuir–Hinshelwood mechanisms react adsorbed species; Eley–Rideal reacts an adsorbed species with a gas-phase one." },
        { id: "lh", type: "formula", label: "Langmuir–Hinshelwood (surface reaction controlling)", expression: "unimolecular: −r = k K_A p_A/(1 + K_A p_A + K_B p_B);  bimolecular: −r = k K_A K_B p_A p_B/(1 + K_A p_A + K_B p_B)²" },
        { id: "lim", type: "text", heading: "Limits", body: "Weak adsorption gives first order in A; strong adsorption gives zero order. The bimolecular rate passes through a maximum when K_A p_A = 1 + K_B p_B." },
      ],
      mcqs: [
        ["EASY", "In a Langmuir–Hinshelwood mechanism, the reaction occurs between", ["adsorbed species", "gas-phase molecules only", "an adsorbed and a gas molecule", "the catalyst and the reactor wall"], "A", "Eley–Rideal involves a gas molecule.", "Mechanisms"],
        ["EASY", "With very strong adsorption of A, unimolecular LH kinetics become", ["zero order in A", "first order", "second order", "negative order"], "A", "Surface saturated.", "Limits"],
        ["MEDIUM", "k = 2, K_A = 0.5 bar⁻¹ and p_A = 2 bar give −r =", ["1", "2", "0.5", "4"], "A", "2 × 1/(1 + 1).", "Rate"],
        ["MEDIUM", "The same with product adsorption K_B p_B = 1 gives −r of about", ["0.67", "1", "0.5", "0.33"], "A", "2/3.", "Inhibition"],
        ["HARD", "A bimolecular LH rate is maximised with respect to p_A when", ["K_A p_A = 1 + K_B p_B", "K_A p_A = 0", "p_A = p_B", "K_A p_A → ∞"], "A", "Set d(−r)/dp_A = 0.", "Bimolecular"],
        ["HARD", "Plotted against p_A, a bimolecular LH rate", ["passes through a maximum", "rises steadily", "is constant", "falls steadily"], "A", "A crowds out B.", "Bimolecular"],
      ],
    },
    "Diffusion effects in catalysis": {
      lesson: [
        { id: "thiele", type: "formula", label: "Thiele modulus and effectiveness (first order)", expression: "slab φ = L√(k/D_e), η = tanh φ/φ;  sphere φ = R√(k/D_e), η = (3/φ²)(φ coth φ − 1)" },
        { id: "strong", type: "text", heading: "Strong pore diffusion", body: "For large φ, η ≈ 1/φ (slab). The apparent activation energy falls to about E/2 and the apparent order becomes (n + 1)/2. The Weisz–Prater criterion checks for internal limitation from observed rates." },
      ],
      mcqs: [
        ["EASY", "The effectiveness factor is", ["the actual rate over the rate without pore-diffusion limitation", "the Thiele modulus squared", "always greater than 1", "the catalyst porosity"], "A", "Definition.", "Effectiveness"],
        ["EASY", "Under strong pore-diffusion limitation, the apparent activation energy is about", ["E/2", "E", "2E", "0"], "A", "Half the true value.", "Strong limitation"],
        ["MEDIUM", "A slab with φ = 1 has η of about", ["0.76", "1", "0.5", "0.24"], "A", "tanh 1.", "Slab"],
        ["MEDIUM", "A slab with φ = 5 has η of about", ["0.2", "0.5", "0.8", "0.04"], "A", "≈ 1/φ.", "Slab"],
        ["HARD", "A sphere with φ = 3 has η of about", ["0.67", "0.33", "0.9", "0.5"], "A", "(1/3)(3 coth 3 − 1).", "Sphere"],
        ["HARD", "A true second-order reaction under strong pore diffusion shows an apparent order of", ["1.5", "2", "1", "0.5"], "A", "(n + 1)/2.", "Strong limitation"],
      ],
    },
    "Catalyst deactivation": {
      lesson: [
        { id: "mech", type: "table", caption: "Mechanisms", headers: ["Mechanism", "Example"], rows: [["Sintering", "Loss of surface area at high temperature"], ["Fouling (coking)", "Carbon deposits block sites and pores"], ["Poisoning", "Strong chemisorption, e.g. sulfur on nickel"]] },
        { id: "act", type: "formula", label: "Activity", expression: "a = rate(t)/rate(fresh);  first-order decay a = e^(−k_d t)" },
        { id: "pfr", type: "text", heading: "Effect on conversion", body: "In a PFR with first-order kinetics, X = 1 − e^(−a kτ), so conversion falls as activity decays; coked catalysts are often regenerated by burning off carbon." },
      ],
      mcqs: [
        ["EASY", "Coking is a form of", ["fouling by carbon deposits", "sintering", "poisoning by sulfur", "thermal cracking of the support"], "A", "Physical blockage.", "Mechanisms"],
        ["EASY", "Sintering is", ["loss of surface area at high temperature", "carbon deposition", "chemical poisoning", "pore enlargement by acid"], "A", "Crystallite growth.", "Mechanisms"],
        ["MEDIUM", "k_d = 0.01 h⁻¹ leaves an activity after 100 h of about", ["0.37", "0.5", "0.9", "0.1"], "A", "e⁻¹.", "Activity"],
        ["MEDIUM", "The same catalyst loses half its activity in about", ["69 h", "100 h", "50 h", "10 h"], "A", "ln 2/0.01.", "Activity"],
        ["HARD", "A PFR with kτ = 2 (first order) converts 86.5% fresh. At activity 0.5 it converts about", ["63%", "43%", "86.5%", "50%"], "A", "1 − e⁻¹.", "Conversion"],
        ["HARD", "Sulfur compounds on nickel catalysts cause", ["poisoning", "sintering", "coking", "attrition"], "A", "Strong chemisorption.", "Mechanisms"],
      ],
    },
  },
};
