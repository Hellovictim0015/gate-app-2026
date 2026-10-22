// CE · Geotechnical Engineering and Water Resources Engineering: lessons and practice MCQs (original content).
// Unit weight of water taken as 9.81 kN/m³ unless a question says otherwise.
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CE_GEO_WATER: Record<string, Record<string, TopicContent>> = {
  "Soil Mechanics": {
    "Phase relationships and index properties": {
      lesson: [
        { id: "rel", type: "formula", label: "Phase relations", expression: "n = e/(1 + e);  S e = w G;  γ_d = Gγ_w/(1 + e);  γ = (G + Se)γ_w/(1 + e)" },
        { id: "att", type: "table", caption: "Consistency", headers: ["Index", "Definition"], rows: [["Plasticity index", "PI = LL − PL"], ["Liquidity index", "LI = (w − PL)/PI"], ["Consistency index", "CI = (LL − w)/PI"], ["Relative density", "D_r = (e_max − e)/(e_max − e_min)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "e = 0.6, G = 2.7. Dry unit weight?", steps: ["2.7 × 9.81/1.6."], answer: "≈ 16.55 kN/m³" },
      ],
      mcqs: [
        ["EASY", "Porosity in terms of void ratio is", ["e/(1 + e)", "e/(1 − e)", "(1 + e)/e", "1 − e"], "A", "Voids over total volume.", "Phase relations"],
        ["EASY", "Degree of saturation, void ratio, water content and specific gravity are linked by", ["Se = wG", "S = weG", "e = SwG", "wS = eG"], "A", "Volume of water both ways.", "Phase relations"],
        ["MEDIUM", "A soil with e = 0.6 and G = 2.7 has a dry unit weight of about", ["16.55 kN/m³", "18.2 kN/m³", "14.7 kN/m³", "26.5 kN/m³"], "A", "Gγ_w/(1 + e).", "Unit weight"],
        ["MEDIUM", "A saturated soil with w = 20% and G = 2.7 has a void ratio of", ["0.54", "0.2", "0.74", "1.35"], "A", "e = wG when S = 1.", "Phase relations"],
        ["HARD", "LL = 45%, PL = 25% and natural w = 30% give a liquidity index of", ["0.25", "0.75", "1.5", "0.5"], "A", "(30 − 25)/20.", "Consistency"],
        ["HARD", "A sand with e_max = 0.9, e_min = 0.5 and e = 0.6 has a relative density of", ["75%", "25%", "60%", "67%"], "A", "0.3/0.4.", "Relative density"],
      ],
    },
    "Soil classification": {
      lesson: [
        { id: "is", type: "text", heading: "IS classification", body: "Coarse-grained if more than half is retained on the 75 µm sieve; gravel or sand by the 4.75 mm sieve. Fine soils are placed on the plasticity chart: above the A-line (PI = 0.73(LL − 20)) is clay, below is silt; L, I and H mean LL below 35, 35–50, above 50." },
        { id: "grad", type: "formula", label: "Gradation", expression: "C_u = D₆₀/D₁₀;  C_c = D₃₀²/(D₁₀ D₆₀)", note: "Well graded sand: C_u > 6 and 1 ≤ C_c ≤ 3 (gravel: C_u > 4)." },
      ],
      mcqs: [
        ["EASY", "A soil is coarse-grained when more than half of it is retained on the", ["75 µm sieve", "4.75 mm sieve", "2 mm sieve", "425 µm sieve"], "A", "IS 1498.", "Classification"],
        ["EASY", "The A-line of the plasticity chart is", ["PI = 0.73(LL − 20)", "PI = 0.9(LL − 8)", "PI = LL − 20", "PI = 0.73 LL"], "A", "Casagrande.", "Plasticity chart"],
        ["MEDIUM", "D₁₀ = 0.1, D₃₀ = 0.3 and D₆₀ = 0.8 mm give C_u and C_c of", ["8 and 1.125", "8 and 0.89", "3 and 1.125", "6 and 1"], "A", "0.8/0.1; 0.09/0.08.", "Gradation"],
        ["MEDIUM", "A fine soil with LL = 60 and PI = 35 classifies as", ["CH", "MH", "CI", "CL"], "A", "Above the A-line (29.2), LL > 50.", "Plasticity chart"],
        ["HARD", "A sand with C_u = 8 and C_c = 1.125 and few fines is", ["SW", "SP", "SM", "GW"], "A", "Meets both gradation limits.", "Coarse soils"],
        ["HARD", "A fine soil with LL = 40 and PI = 10 classifies as", ["MI", "CI", "ML", "CL"], "A", "Below the A-line (14.6), LL 35–50.", "Plasticity chart"],
      ],
    },
    "Permeability and seepage": {
      lesson: [
        { id: "darcy", type: "formula", label: "Darcy and tests", expression: "v = k i;  constant head k = QL/(Aht);  falling head k = (aL/(At)) ln(h₁/h₂)" },
        { id: "layer", type: "formula", label: "Layered soils", expression: "k_h = Σ kᵢ hᵢ / H;  k_v = H / Σ (hᵢ/kᵢ)" },
        { id: "net", type: "formula", label: "Flow nets", expression: "q = k H N_f / N_d;  critical gradient i_c = (G − 1)/(1 + e);  seepage force = i γ_w per unit volume" },
      ],
      mcqs: [
        ["EASY", "Darcy's law states", ["v = ki", "v = k/i", "v = k i²", "q = k/A"], "A", "Laminar flow in soil.", "Darcy"],
        ["EASY", "Seepage per unit width from a flow net is", ["k H N_f/N_d", "k H N_d/N_f", "k N_f N_d/H", "H N_f/(k N_d)"], "A", "Square flow net.", "Flow nets"],
        ["MEDIUM", "k = 10⁻⁵ m/s, H = 10 m, N_f = 4 and N_d = 12 give a seepage of about", ["3.33 × 10⁻⁵ m³/s per m", "1.2 × 10⁻⁴ m³/s per m", "3 × 10⁻⁴ m³/s per m", "8.3 × 10⁻⁶ m³/s per m"], "A", "10⁻⁵ × 10 × 4/12.", "Flow nets"],
        ["MEDIUM", "Layers 2 m thick with k = 10⁻⁴ and 2 m with k = 10⁻⁶ m/s have a vertical permeability of about", ["1.98 × 10⁻⁶ m/s", "5.05 × 10⁻⁵ m/s", "10⁻⁵ m/s", "10⁻⁶ m/s"], "A", "4/(2/10⁻⁴ + 2/10⁻⁶).", "Layered soils"],
        ["HARD", "The same layers have a horizontal permeability of about", ["5.05 × 10⁻⁵ m/s", "1.98 × 10⁻⁶ m/s", "10⁻⁴ m/s", "2.5 × 10⁻⁵ m/s"], "A", "(2 × 10⁻⁴ + 2 × 10⁻⁶)/4.", "Layered soils"],
        ["HARD", "Falling head: a = 1 cm², A = 50 cm², L = 10 cm; head falls 50 → 25 cm in 300 s. k is about", ["4.6 × 10⁻⁴ cm/s", "6.7 × 10⁻⁴ cm/s", "2.3 × 10⁻⁴ cm/s", "4.6 × 10⁻³ cm/s"], "A", "(10/(50 × 300)) ln 2.", "Falling head"],
      ],
    },
    "Effective stress and quicksand": {
      lesson: [
        { id: "eff", type: "formula", label: "Terzaghi's principle", expression: "σ′ = σ − u" },
        { id: "quick", type: "text", heading: "Quicksand", body: "Upward seepage reduces effective stress. When the upward gradient reaches i_c = (G − 1)/(1 + e) ≈ 1, σ′ = 0 and a cohesionless soil loses all strength. Capillary water above the water table carries negative pore pressure, which raises σ′." },
        { id: "ex", type: "example", title: "Worked example", question: "Water table 2 m deep; γ = 18 above, γ_sat = 20 kN/m³ below. σ′ at 5 m?", steps: ["18 × 2 + (20 − 9.81) × 3."], answer: "≈ 66.6 kPa" },
      ],
      mcqs: [
        ["EASY", "Effective stress is", ["σ − u", "σ + u", "u − σ", "σ/u"], "A", "Terzaghi.", "Effective stress"],
        ["EASY", "Quicksand happens when", ["upward seepage makes effective stress zero", "the soil is very dense", "water flows downward", "the soil is dry"], "A", "Not a soil type.", "Quicksand"],
        ["MEDIUM", "Saturated clay (γ_sat = 20 kN/m³) with the water table at the surface has σ′ at 4 m of about", ["40.8 kPa", "80 kPa", "39.2 kPa", "20 kPa"], "A", "(20 − 9.81) × 4.", "Effective stress"],
        ["MEDIUM", "G = 2.65 and e = 0.65 give a critical hydraulic gradient of", ["1.0", "0.65", "1.65", "2.65"], "A", "1.65/1.65.", "Quicksand"],
        ["HARD", "Water table 2 m deep; γ = 18 above and γ_sat = 20 kN/m³ below. σ′ at 5 m is about", ["66.6 kPa", "96 kPa", "70 kPa", "50 kPa"], "A", "36 + 10.19 × 3.", "Effective stress"],
        ["HARD", "Upward flow through 2 m of sand with i_c = 1 causes quicksand once the head difference reaches", ["2 m", "1 m", "4 m", "0.5 m"], "A", "i = h/L = 1.", "Quicksand"],
      ],
    },
    Compaction: {
      lesson: [
        { id: "proc", type: "text", heading: "Proctor tests", body: "Light compaction (IS): 2.6 kg rammer, 310 mm drop, 3 layers × 25 blows. Heavy: 4.9 kg, 450 mm, 5 layers. More compactive effort raises the maximum dry density and lowers the optimum moisture content." },
        { id: "zav", type: "formula", label: "Zero air voids and density", expression: "γ_d(ZAV) = Gγ_w/(1 + wG);  γ_d = γ/(1 + w);  relative compaction = γ_d,field/γ_d,max" },
        { id: "field", type: "text", heading: "Field control", body: "Field density by sand replacement or core cutter; typical specification 95% relative compaction." },
      ],
      mcqs: [
        ["EASY", "More compactive effort makes the MDD and OMC", ["higher and lower", "lower and higher", "both higher", "both lower"], "A", "Curve shifts up and left.", "Compaction effort"],
        ["EASY", "The zero air voids line corresponds to", ["S = 100%", "S = 0", "w = OMC", "e = 0"], "A", "No air.", "Zero air voids"],
        ["MEDIUM", "At w = 15% and G = 2.7, the zero-air-voids dry unit weight is about", ["18.85 kN/m³", "16.5 kN/m³", "20.2 kN/m³", "23 kN/m³"], "A", "26.49/1.405.", "Zero air voids"],
        ["MEDIUM", "Field γ_d = 17.1 kN/m³ against a laboratory maximum of 18.0 kN/m³ is a relative compaction of", ["95%", "90%", "105%", "85%"], "A", "17.1/18.", "Field control"],
        ["HARD", "A bulk unit weight of 20 kN/m³ at w = 12% gives a dry unit weight of about", ["17.86 kN/m³", "17.6 kN/m³", "22.4 kN/m³", "18.2 kN/m³"], "A", "20/1.12.", "Dry density"],
        ["HARD", "That soil (G = 2.7) has an air content of about", ["10.7%", "5%", "15%", "21%"], "A", "n − wG/(1 + e) with e = 0.483.", "Air content"],
      ],
    },
    Consolidation: {
      lesson: [
        { id: "sc", type: "formula", label: "Primary settlement (NC clay)", expression: "S_c = C_c H/(1 + e₀) log₁₀((σ₀′ + Δσ)/σ₀′);  C_c ≈ 0.009(LL − 10)" },
        { id: "time", type: "formula", label: "Time rate", expression: "T_v = c_v t/d²;  d = H/2 for double drainage;  T_v = (π/4)U² for U < 60%", note: "T₅₀ = 0.197, T₉₀ = 0.848." },
        { id: "scale", type: "text", heading: "Lab to field", body: "For the same degree of consolidation, time scales with the square of the drainage path." },
      ],
      mcqs: [
        ["EASY", "For a clay layer drained top and bottom, the drainage path is", ["H/2", "H", "2H", "H/4"], "A", "Water leaves both ways.", "Drainage"],
        ["EASY", "The time factor for 50% consolidation is", ["0.197", "0.848", "0.5", "0.287"], "A", "(π/4)(0.5)².", "Time factor"],
        ["MEDIUM", "C_c = 0.3, H = 4 m, e₀ = 1.0, σ₀′ = 100 kPa and Δσ = 100 kPa give a settlement of about", ["181 mm", "300 mm", "120 mm", "60 mm"], "A", "0.3 × 4/2 × log 2.", "Settlement"],
        ["MEDIUM", "Skempton's estimate of C_c for LL = 50% is", ["0.36", "0.45", "0.27", "0.5"], "A", "0.009 × 40.", "Compression index"],
        ["HARD", "A 6 m clay layer (double drainage) with c_v = 2 m²/year reaches 50% consolidation in about", ["0.89 year", "3.5 years", "0.44 year", "1.8 years"], "A", "0.197 × 3²/2.", "Time rate"],
        ["HARD", "A 20 mm lab sample (double drainage) reaches 50% in 10 min. A 4 m field layer (double drainage) takes about", ["278 days", "28 days", "40 days", "2780 days"], "A", "10 × (2000/10)² min.", "Lab to field"],
      ],
    },
    "Shear strength": {
      lesson: [
        { id: "mc", type: "formula", label: "Mohr–Coulomb", expression: "τ_f = c′ + σ′ tan φ′;  σ₁ = σ₃ tan²(45° + φ/2) + 2c tan(45° + φ/2)" },
        { id: "tests", type: "table", caption: "Tests", headers: ["Test", "Use"], rows: [["UU (saturated clay)", "φ_u = 0; c_u = (σ₁ − σ₃)/2"], ["Unconfined compression", "c_u = q_u/2"], ["CU / CD triaxial", "Effective parameters c′, φ′"], ["Direct shear", "Quick c, φ for sands"]] },
        { id: "plane", type: "text", heading: "Failure plane", body: "The failure plane makes 45° + φ/2 with the major principal plane." },
      ],
      mcqs: [
        ["EASY", "The failure plane is inclined to the major principal plane at", ["45° + φ/2", "45° − φ/2", "45°", "φ"], "A", "From the Mohr circle.", "Failure plane"],
        ["EASY", "A saturated clay in a UU test shows", ["φ_u = 0", "c_u = 0", "φ_u = 45°", "no strength"], "A", "All circles have the same size.", "UU test"],
        ["MEDIUM", "A sand with φ = 30° and σ₃ = 100 kPa fails at σ₁ =", ["300 kPa", "200 kPa", "173 kPa", "400 kPa"], "A", "tan² 60° = 3.", "Mohr–Coulomb"],
        ["MEDIUM", "An unconfined compressive strength of 120 kPa means c_u =", ["60 kPa", "120 kPa", "240 kPa", "30 kPa"], "A", "q_u/2.", "Unconfined"],
        ["HARD", "c = 10 kPa, φ = 30° and σ₃ = 100 kPa give σ₁ at failure of about", ["334.6 kPa", "320 kPa", "300 kPa", "317.3 kPa"], "A", "300 + 2 × 10 × √3.", "Mohr–Coulomb"],
        ["HARD", "A direct shear test on dry sand gives τ_f = 57.7 kPa at σ = 100 kPa. φ is", ["30°", "35°", "25°", "60°"], "A", "tan⁻¹ 0.577.", "Direct shear"],
      ],
    },
    "Stress paths and stress–strain behaviour": {
      lesson: [
        { id: "pq", type: "formula", label: "Stress path (MIT)", expression: "p = (σ₁ + σ₃)/2;  q = (σ₁ − σ₃)/2;  K_f line q = a + p tan α with sin φ = tan α, c = a/cos φ" },
        { id: "beh", type: "table", caption: "Behaviour in shear", headers: ["Soil", "Drained", "Undrained"], rows: [["Dense sand / OC clay", "Peak then softening; dilates", "Negative excess pore pressure"], ["Loose sand / NC clay", "No peak; contracts", "Positive excess pore pressure"]] },
        { id: "path", type: "text", heading: "Typical path", body: "A drained triaxial compression test at constant σ₃ follows a 45° line in the p–q plane." },
      ],
      mcqs: [
        ["EASY", "A drained triaxial compression test at constant σ₃ plots in p–q space as a line at", ["45°", "0°", "90°", "30°"], "A", "Δp = Δq.", "Stress path"],
        ["EASY", "Dense sand sheared drained", ["dilates and shows a peak", "contracts steadily", "shows no strength", "behaves like NC clay"], "A", "Interlocking.", "Behaviour"],
        ["MEDIUM", "σ₁ = 300 kPa and σ₃ = 100 kPa give p and q of", ["200 and 100 kPa", "100 and 200 kPa", "400 and 200 kPa", "150 and 50 kPa"], "A", "Averages and half-difference.", "Stress path"],
        ["MEDIUM", "A K_f line with tan α = 0.5 corresponds to φ =", ["30°", "26.6°", "45°", "60°"], "A", "sin φ = tan α.", "K_f line"],
        ["HARD", "A K_f line with intercept 10 kPa and φ = 30° gives c of about", ["11.5 kPa", "10 kPa", "8.7 kPa", "20 kPa"], "A", "a/cos φ.", "K_f line"],
        ["HARD", "Loose saturated sand sheared undrained develops", ["positive excess pore pressure", "negative excess pore pressure", "no pore pressure", "suction only"], "A", "It wants to contract.", "Behaviour"],
      ],
    },
    "Stress distribution: Boussinesq and pressure bulbs": {
      lesson: [
        { id: "bq", type: "formula", label: "Boussinesq (point load Q)", expression: "σ_z = (3Q/(2πz²)) [1/(1 + (r/z)²)]^(5/2);  directly below: 0.4775 Q/z²" },
        { id: "21", type: "formula", label: "2:1 method", expression: "Δσ = Q / ((B + z)(L + z))" },
        { id: "bulb", type: "text", heading: "Pressure bulbs", body: "Isobars of equal vertical stress. The 0.1q bulb under a square footing reaches about 2B deep (about 4B for a strip), which sets the depth of soil to investigate." },
      ],
      mcqs: [
        ["EASY", "Directly below a point load, σ_z is", ["0.4775Q/z²", "Q/z²", "0.4775Q/z", "Q/(2πz²)"], "A", "r = 0.", "Boussinesq"],
        ["EASY", "The 2:1 method spreads load at", ["2 vertical : 1 horizontal", "1 vertical : 2 horizontal", "45°", "30°"], "A", "Approximate method.", "2:1 method"],
        ["MEDIUM", "A 100 kN point load gives a vertical stress 2 m directly below of about", ["11.9 kPa", "25 kPa", "4.8 kPa", "50 kPa"], "A", "0.4775 × 100/4.", "Boussinesq"],
        ["MEDIUM", "1000 kN on a 2 m × 2 m footing gives, by the 2:1 method at 2 m depth,", ["62.5 kPa", "250 kPa", "111 kPa", "40 kPa"], "A", "1000/(4 × 4).", "2:1 method"],
        ["HARD", "A 100 kN point load gives σ_z at r = 2 m, z = 2 m of about", ["2.1 kPa", "11.9 kPa", "4.2 kPa", "0.5 kPa"], "A", "0.4775 × (1/2)^2.5 × 100/4.", "Boussinesq"],
        ["HARD", "The 0.1q pressure bulb under a square footing extends to a depth of about", ["2B", "B", "4B", "0.5B"], "A", "Significant stress zone.", "Pressure bulbs"],
      ],
    },
  },

  "Foundation Engineering": {
    "Sub-surface investigation": {
      lesson: [
        { id: "samp", type: "formula", label: "Sampler area ratio", expression: "A_r = (D_o² − D_i²)/D_i²  (≤ 10% for undisturbed samples)" },
        { id: "spt", type: "text", heading: "SPT", body: "N = blows for the last 300 mm of a 450 mm drive. In fine or silty sand below the water table, N > 15 is corrected to 15 + ½(N − 15); overburden corrections also apply." },
        { id: "plt", type: "formula", label: "Plate load test scaling", expression: "sand: S_f/S_p = [B_f(B_p + 0.3)/(B_p(B_f + 0.3))]²;  clay: S_f/S_p = B_f/B_p" },
      ],
      mcqs: [
        ["EASY", "An undisturbed sampler should have an area ratio of at most", ["10%", "25%", "5%", "50%"], "A", "Limits disturbance.", "Sampling"],
        ["EASY", "The SPT N value counts blows for", ["the last 300 mm of penetration", "the first 150 mm", "the full 450 mm", "1 m"], "A", "First 150 mm is seating.", "SPT"],
        ["MEDIUM", "A sampler with D_o = 50 mm and D_i = 45 mm has an area ratio of about", ["23.5%", "11%", "5%", "10%"], "A", "(2500 − 2025)/2025.", "Sampling"],
        ["MEDIUM", "N = 35 in fine sand below the water table is corrected for dilatancy to", ["25", "35", "20", "30"], "A", "15 + ½(20).", "SPT"],
        ["HARD", "A 0.3 m plate settles 10 mm on sand. A 1.5 m footing at the same pressure settles about", ["27.8 mm", "50 mm", "10 mm", "16.7 mm"], "A", "[(1.5 × 0.6)/(0.3 × 1.8)]² × 10.", "Plate load test"],
        ["HARD", "The same test on clay predicts a 1.5 m footing settlement of", ["50 mm", "27.8 mm", "10 mm", "100 mm"], "A", "Proportional to width.", "Plate load test"],
      ],
    },
    "Earth pressure theories": {
      lesson: [
        { id: "k", type: "formula", label: "Coefficients", expression: "K₀ ≈ 1 − sin φ;  K_a = (1 − sin φ)/(1 + sin φ);  K_p = 1/K_a" },
        { id: "p", type: "formula", label: "Rankine thrust", expression: "P_a = ½ K_a γ H² (at H/3);  surcharge adds K_a q H;  tension crack z_c = 2c/(γ√K_a)" },
        { id: "coul", type: "text", heading: "Coulomb", body: "Coulomb's wedge theory includes wall friction and sloping backfill; Rankine assumes a smooth vertical wall." },
      ],
      mcqs: [
        ["EASY", "For φ = 30°, the Rankine active coefficient is", ["1/3", "3", "0.5", "0.577"], "A", "(1 − 0.5)/(1 + 0.5).", "Active"],
        ["EASY", "For φ = 30°, the Rankine passive coefficient is", ["3", "1/3", "2", "1.73"], "A", "1/K_a.", "Passive"],
        ["MEDIUM", "A 6 m smooth wall retains dry sand (γ = 18 kN/m³, φ = 30°). The active thrust is", ["108 kN/m", "324 kN/m", "54 kN/m", "216 kN/m"], "A", "½ × ⅓ × 18 × 36.", "Active thrust"],
        ["MEDIUM", "Jaky's at-rest coefficient for φ = 30° is", ["0.5", "0.33", "0.87", "0.25"], "A", "1 − sin 30°.", "At rest"],
        ["HARD", "Clay with c = 10 kPa, φ = 0 and γ = 18 kN/m³ has tension cracks to a depth of about", ["1.11 m", "0.56 m", "2.22 m", "1.8 m"], "A", "2c/γ.", "Tension crack"],
        ["HARD", "A 20 kPa surcharge on that 6 m sand backfill adds an active thrust of", ["40 kN/m", "20 kN/m", "120 kN/m", "60 kN/m"], "A", "⅓ × 20 × 6.", "Surcharge"],
      ],
    },
    "Stability of slopes": {
      lesson: [
        { id: "inf", type: "formula", label: "Infinite slopes (c = 0)", expression: "dry: FS = tan φ/tan β;  seepage parallel to slope: FS = (γ′/γ_sat) tan φ/tan β" },
        { id: "fin", type: "text", heading: "Finite slopes", body: "Slip-circle methods: Swedish circle, method of slices (Fellenius ignores interslice forces; Bishop's simplified method includes interslice normal forces). Taylor's stability number S_n = c/(F γ H). An unsupported vertical cut in clay stands to H_c = 4c/γ." },
      ],
      mcqs: [
        ["EASY", "A dry cohesionless infinite slope has FS =", ["tan φ/tan β", "tan β/tan φ", "sin φ/sin β", "c/(γH)"], "A", "Friction over driving.", "Infinite slope"],
        ["EASY", "Bishop's simplified method accounts for", ["interslice normal forces", "interslice shear forces only", "no interslice forces", "seismic forces only"], "A", "Ignores interslice shear.", "Bishop"],
        ["MEDIUM", "A dry sand slope at 25° with φ = 35° has FS of about", ["1.5", "1.4", "1.2", "0.71"], "A", "0.700/0.466.", "Infinite slope"],
        ["MEDIUM", "Clay with c = 20 kPa and γ = 18 kN/m³ can stand in a vertical cut to about", ["4.44 m", "2.22 m", "8.9 m", "1.11 m"], "A", "4c/γ.", "Critical height"],
        ["HARD", "The same 25° slope (φ = 35°) with seepage parallel to it (γ_sat = 20 kN/m³) has FS of about", ["0.77", "1.5", "1.0", "0.5"], "A", "(10.19/20) × 1.5.", "Seepage"],
        ["HARD", "Taylor's number 0.05, c = 20 kPa, γ = 18 kN/m³, H = 10 m give FS of about", ["2.22", "1.11", "4.44", "0.9"], "A", "20/(0.05 × 18 × 10).", "Taylor"],
      ],
    },
    "Sheet piles": {
      lesson: [
        { id: "types", type: "table", caption: "Types", headers: ["Type", "Use"], rows: [["Cantilever", "Small retained heights (up to about 6 m)"], ["Anchored", "Larger heights; less embedment and moment"]] },
        { id: "zero", type: "formula", label: "Point of zero net pressure below dredge level (sand)", expression: "a = K_a γ H / (γ (K_p − K_a))" },
        { id: "methods", type: "text", heading: "Anchored walls", body: "Free earth support assumes the toe is free to rotate (no fixity); fixed earth support assumes fixity at the toe. Rowe's moment reduction allows smaller design moments for flexible piles in dense sand." },
      ],
      mcqs: [
        ["EASY", "Cantilever sheet piles suit retained heights of", ["up to about 6 m", "over 15 m", "any height", "only below 1 m"], "A", "Moments grow fast.", "Types"],
        ["EASY", "In the free earth support method, the embedded toe is assumed", ["free to rotate", "fully fixed", "pinned to rock", "weightless"], "A", "No fixity.", "Anchored walls"],
        ["MEDIUM", "Sand with γ = 18 kN/m³ and K_a = 1/3 retained 6 m high gives an active pressure at dredge level of", ["36 kPa", "108 kPa", "18 kPa", "54 kPa"], "A", "⅓ × 18 × 6.", "Pressure"],
        ["MEDIUM", "With K_p = 3, the net pressure becomes zero below dredge level at", ["0.75 m", "1.5 m", "0.5 m", "2 m"], "A", "36/(18 × 8/3).", "Zero pressure"],
        ["HARD", "Rowe's moment reduction gives the largest reduction for", ["flexible piles in dense sand", "stiff piles in loose sand", "concrete walls in clay", "any pile equally"], "A", "Arching.", "Rowe"],
        ["HARD", "Compared with a cantilever wall, an anchored sheet pile wall needs", ["less embedment", "more embedment", "the same embedment", "no embedment"], "A", "Anchor takes part of the load.", "Anchored walls"],
      ],
    },
    "Bearing capacity of shallow foundations": {
      lesson: [
        { id: "terz", type: "table", caption: "Terzaghi's ultimate bearing capacity", headers: ["Footing", "q_u"], rows: [["Strip", "cN_c + qN_q + 0.5γBN_γ"], ["Square", "1.3cN_c + qN_q + 0.4γBN_γ"], ["Circular", "1.3cN_c + qN_q + 0.3γBN_γ"]] },
        { id: "notes", type: "text", heading: "Notes", body: "For φ = 0, Terzaghi's N_c = 5.7; Skempton's N_c is 5.14 for a surface strip and 6.0 for a surface square. A water table at the base roughly halves the γ term. Net safe capacity = (q_u − γD_f)/FS." },
        { id: "ex", type: "example", title: "Worked example", question: "Strip, B = 2 m, D_f = 1 m, γ = 18 kN/m³, c = 0, φ = 30° (N_q = 22.5, N_γ = 19.7).", steps: ["18 × 22.5 + 0.5 × 18 × 2 × 19.7."], answer: "≈ 760 kPa" },
      ],
      mcqs: [
        ["EASY", "For φ = 0, Terzaghi's N_c is", ["5.7", "5.14", "9", "1"], "A", "General shear.", "Factors"],
        ["EASY", "A water table rising to the footing base reduces the γ term by about", ["half", "nothing", "a quarter", "all of it"], "A", "Submerged weight.", "Water table"],
        ["MEDIUM", "Strip B = 2 m, D_f = 1 m, γ = 18 kN/m³, φ = 30° (N_q = 22.5, N_γ = 19.7) gives q_u of about", ["760 kPa", "405 kPa", "355 kPa", "1100 kPa"], "A", "405 + 354.6.", "Terzaghi"],
        ["MEDIUM", "A square surface footing on clay with c_u = 50 kPa (Terzaghi) has q_u of about", ["370 kPa", "285 kPa", "450 kPa", "250 kPa"], "A", "1.3 × 50 × 5.7.", "Clay"],
        ["HARD", "For that strip (q_u ≈ 760 kPa, γD_f = 18 kPa) with FS = 3, the net safe capacity is about", ["247 kPa", "253 kPa", "742 kPa", "229 kPa"], "A", "(759.6 − 18)/3.", "Net safe"],
        ["HARD", "Skempton's N_c for a square footing at the surface is", ["6.0", "5.14", "5.7", "7.5"], "A", "5 × 1.2.", "Skempton"],
      ],
    },
    "Settlement and contact pressure": {
      lesson: [
        { id: "imm", type: "formula", label: "Immediate (elastic) settlement", expression: "S_i = q B (1 − µ²) I_f / E" },
        { id: "cp", type: "table", caption: "Contact pressure under rigid footings", headers: ["Soil", "Distribution"], rows: [["Clay", "Maximum at the edges"], ["Sand", "Maximum at the centre"]] },
        { id: "lim", type: "text", heading: "Limits", body: "IS 1904 allows about 50 mm total settlement for isolated footings on sand and 75 mm on clay. Angular distortion = differential settlement / spacing." },
      ],
      mcqs: [
        ["EASY", "Under a rigid footing on clay, contact pressure is greatest", ["at the edges", "at the centre", "uniform", "at one quarter width"], "A", "Clay is cohesive at the edges.", "Contact pressure"],
        ["EASY", "Under a rigid footing on sand, contact pressure is greatest", ["at the centre", "at the edges", "uniform", "zero at the centre"], "A", "No confinement at the edges.", "Contact pressure"],
        ["MEDIUM", "q = 150 kPa, B = 2 m, µ = 0.3, I_f = 0.82, E = 20 MPa give an immediate settlement of about", ["11.2 mm", "12.3 mm", "22.4 mm", "5.6 mm"], "A", "150 × 2 × 0.91 × 0.82/20 000.", "Immediate settlement"],
        ["MEDIUM", "IS 1904 limits total settlement of an isolated footing on sand to about", ["50 mm", "75 mm", "25 mm", "100 mm"], "A", "Clay: 75 mm.", "Limits"],
        ["HARD", "Columns 6 m apart settle differentially by 20 mm. The angular distortion is", ["1/300", "1/150", "1/600", "1/30"], "A", "0.02/6.", "Angular distortion"],
        ["HARD", "At the same pressure, doubling a footing's width on a uniform elastic soil makes its immediate settlement", ["double", "half", "unchanged", "four times"], "A", "∝ B.", "Immediate settlement"],
      ],
    },
    "Combined footings and rafts": {
      lesson: [
        { id: "cf", type: "text", heading: "Combined footings", body: "Used when columns are close or one sits at a property line. The footing is proportioned so its centroid lies on the resultant of the column loads, giving uniform pressure; a trapezoidal shape handles unequal loads where projection is limited." },
        { id: "raft", type: "text", heading: "Rafts", body: "Used on weak or variable soil, or when footings would cover more than about half the plan. A compensated (floating) raft offsets building load with the weight of excavated soil: depth = q/γ for full compensation." },
      ],
      mcqs: [
        ["EASY", "A combined footing is proportioned so that its centroid coincides with", ["the resultant of the column loads", "the heavier column", "the lighter column", "the property line"], "A", "Uniform pressure.", "Combined footing"],
        ["EASY", "A raft is usually preferred when isolated footings would cover", ["more than about half the plan area", "less than 10% of the area", "exactly 25%", "only corners"], "A", "Then one slab is cheaper.", "Rafts"],
        ["MEDIUM", "Columns of 600 kN and 900 kN are 5 m apart. The resultant is how far from the 600 kN column?", ["3 m", "2 m", "2.5 m", "3.5 m"], "A", "900 × 5/1500.", "Resultant"],
        ["MEDIUM", "If the footing extends 0.5 m behind the 600 kN column, a rectangular footing must be", ["7 m long", "6 m long", "6.5 m long", "8 m long"], "A", "2 × (3 + 0.5).", "Length"],
        ["HARD", "A building exerts 100 kPa. With γ = 18 kN/m³, a fully compensated raft needs a depth of about", ["5.56 m", "3 m", "10 m", "1.8 m"], "A", "100/18.", "Compensated raft"],
        ["HARD", "A trapezoidal combined footing is chosen when", ["loads are unequal and projection beyond one column is restricted", "loads are equal", "soil is rock", "columns are far apart"], "A", "Shifts the centroid.", "Trapezoidal footing"],
      ],
    },
    "Pile capacity": {
      lesson: [
        { id: "clay", type: "formula", label: "Piles in clay", expression: "Q_u = 9 c_u A_b + α c_u A_s" },
        { id: "sand", type: "formula", label: "Piles in sand", expression: "Q_u = σ_v′ N_q A_b + Σ K σ_v′ tan δ A_s  (σ_v′ capped at the critical depth)" },
        { id: "dyn", type: "formula", label: "Engineering News formula (drop hammer, cm units)", expression: "Q_a = W H / (6 (s + 2.5))" },
        { id: "ex", type: "example", title: "Worked example", question: "0.4 m pile, 10 m long, c_u = 50 kPa, α = 0.7.", steps: ["End: 9 × 50 × 0.126 = 56.5 kN.", "Shaft: 0.7 × 50 × π × 0.4 × 10 = 439.8 kN."], answer: "Q_u ≈ 496 kN" },
      ],
      mcqs: [
        ["EASY", "The end-bearing resistance of a pile in clay is", ["9 c_u A_b", "5.7 c_u A_b", "c_u A_b", "σ_v′ N_q A_b"], "A", "Deep failure.", "Clay"],
        ["EASY", "Skin friction on a pile in clay is taken as", ["α c_u A_s", "9 c_u A_s", "c_u A_b", "K tan δ A_b"], "A", "Adhesion factor α.", "Clay"],
        ["MEDIUM", "A 0.4 m pile, 10 m long in clay (c_u = 50 kPa, α = 0.7) has a shaft capacity of about", ["440 kN", "628 kN", "220 kN", "56 kN"], "A", "0.7 × 50 × 12.57.", "Clay"],
        ["MEDIUM", "The same pile with FS = 2.5 has a safe load of about", ["199 kN", "496 kN", "248 kN", "176 kN"], "A", "496/2.5.", "Safe load"],
        ["HARD", "A 20 kN drop hammer falling 1 m gives 1 cm set. The Engineering News allowable load is about", ["95 kN", "333 kN", "57 kN", "190 kN"], "A", "20 × 100/(6 × 3.5).", "Dynamic formula"],
        ["HARD", "A 0.5 m pile in sand with σ_v′ = 100 kPa at the tip and N_q = 40 has an end bearing of about", ["785 kN", "393 kN", "1571 kN", "500 kN"], "A", "100 × 40 × 0.196.", "Sand"],
      ],
    },
    "Pile groups, load tests and negative skin friction": {
      lesson: [
        { id: "cl", type: "formula", label: "Converse–Labarre efficiency", expression: "η = 1 − θ [n(m − 1) + m(n − 1)]/(90 m n),  θ = tan⁻¹(d/s) in degrees" },
        { id: "block", type: "text", heading: "Groups in clay", body: "Check block failure: 9c_u × block base area + c_u × block perimeter × length; take the lesser of block and sum of individual capacities." },
        { id: "nsf", type: "text", heading: "Load tests and negative skin friction", body: "IS 2911: safe load is the lesser of 2/3 of the load at 12 mm settlement and 1/2 of the load at settlement of 10% of the diameter. Negative skin friction (downdrag) acts when soil around the pile settles more than the pile, e.g. under fresh fill." },
      ],
      mcqs: [
        ["EASY", "Negative skin friction develops when", ["the surrounding soil settles relative to the pile", "the pile settles more than the soil", "the pile is in dense sand", "the pile is in tension"], "A", "Downdrag.", "Negative skin friction"],
        ["EASY", "Pile group efficiency is commonly estimated by the", ["Converse–Labarre formula", "Terzaghi equation", "Hazen formula", "Rankine theory"], "A", "Geometric formula.", "Efficiency"],
        ["MEDIUM", "A 3 × 3 group of 0.3 m piles at 0.9 m spacing has a Converse–Labarre efficiency of about", ["0.73", "0.80", "0.65", "0.90"], "A", "θ = 18.43°; 1 − 18.43 × 12/810.", "Efficiency"],
        ["MEDIUM", "By IS 2911, one estimate of a pile's safe load from a load test is", ["2/3 of the load at 12 mm settlement", "the load at 12 mm settlement", "1/2 of the failure load always", "the load at 25 mm settlement"], "A", "Lesser of two criteria.", "Load test"],
        ["HARD", "Nine piles of 300 kN each at that efficiency carry about", ["1963 kN", "2700 kN", "1800 kN", "2187 kN"], "A", "9 × 300 × 0.727.", "Group capacity"],
        ["HARD", "A 2.1 m square, 10 m deep block in clay (c_u = 40 kPa, full adhesion) has a block capacity of about", ["4948 kN", "3360 kN", "1588 kN", "6300 kN"], "A", "9 × 40 × 4.41 + 40 × 8.4 × 10.", "Block failure"],
      ],
    },
    "Laterally loaded piles": {
      lesson: [
        { id: "t", type: "formula", label: "Relative stiffness factors", expression: "sand: T = (EI/n_h)^(1/5);  clay: R = (EI/K)^(1/4)", note: "In sand the subgrade modulus grows with depth (n_h)." },
        { id: "long", type: "text", heading: "Short or long", body: "A pile behaves as long (flexible) if L ≥ about 4T. Broms' method gives the ultimate lateral resistance; p–y curves model non-linear soil response. Fixed-head piles deflect less than free-head piles." },
      ],
      mcqs: [
        ["EASY", "In sand, the modulus of subgrade reaction for laterally loaded piles", ["increases with depth", "decreases with depth", "is constant", "is zero"], "A", "n_h × z.", "Subgrade"],
        ["EASY", "A pile in sand behaves as long and flexible when L is at least about", ["4T", "T", "T/2", "10T"], "A", "Lower part barely moves.", "Long pile"],
        ["MEDIUM", "EI = 4 × 10⁴ kN·m² and n_h = 5000 kN/m³ give T of about", ["1.52 m", "2 m", "0.8 m", "3.2 m"], "A", "8^0.2.", "Stiffness factor"],
        ["MEDIUM", "That pile acts as a long pile if it is longer than about", ["6.1 m", "1.5 m", "3 m", "15 m"], "A", "4 × 1.52.", "Long pile"],
        ["HARD", "Under the same lateral load, a fixed-head pile deflects", ["less than a free-head pile", "more than a free-head pile", "the same", "not at all"], "A", "Head restraint.", "Head condition"],
        ["HARD", "Broms' method is used to find a pile's", ["ultimate lateral resistance", "axial capacity", "settlement", "group efficiency"], "A", "Plastic soil pressures.", "Broms"],
      ],
    },
    "Ground improvement": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods", headers: ["Method", "Suits"], rows: [["Preloading with vertical drains", "Soft clays: speeds consolidation"], ["Vibroflotation", "Loose sands"], ["Stone columns", "Soft clays and silts"], ["Dynamic compaction", "Loose granular fills"], ["Lime / cement stabilisation", "Clays / sands and gravels"], ["Grouting, geosynthetics", "Seepage control, reinforcement"]] },
        { id: "dc", type: "formula", label: "Dynamic compaction depth (Ménard)", expression: "D ≈ n √(W H)  (W in t, H in m, n ≈ 0.5)" },
        { id: "drain", type: "text", heading: "Vertical drains", body: "Drains shorten the drainage path and add radial flow; consolidation time scales roughly with the square of drain spacing." },
      ],
      mcqs: [
        ["EASY", "Vertical drains speed up consolidation by", ["shortening the drainage path", "raising the load", "adding cement", "freezing the soil"], "A", "Radial flow.", "Drains"],
        ["EASY", "Vibroflotation is best for", ["loose granular soils", "soft clays", "rock", "peat"], "A", "Densifies sands.", "Methods"],
        ["MEDIUM", "A 10 t weight dropped 20 m (n = 0.5) improves soil to a depth of about", ["7.1 m", "14 m", "3.5 m", "10 m"], "A", "0.5√200.", "Dynamic compaction"],
        ["MEDIUM", "Lime stabilisation is most effective in", ["clays", "clean sands", "gravels", "rock"], "A", "Reacts with clay minerals.", "Stabilisation"],
        ["HARD", "Halving the spacing of vertical drains cuts consolidation time by a factor of about", ["4", "2", "8", "1.4"], "A", "∝ spacing².", "Drains"],
        ["HARD", "Preloading a site before building mainly removes", ["primary consolidation settlement", "liquefaction risk only", "frost heave", "creep in sands"], "A", "Settlement happens early.", "Preloading"],
      ],
    },
  },

  "Fluid Mechanics": {
    "Pipe networks": {
      lesson: [
        { id: "rules", type: "table", caption: "Pipes in series and parallel", headers: ["Arrangement", "Rule"], rows: [["Series", "Same Q; head losses add"], ["Parallel", "Same head loss; flows add"], ["Equivalent pipe (same f)", "L_e/D_e⁵ = Σ Lᵢ/Dᵢ⁵"]] },
        { id: "hc", type: "formula", label: "Hardy Cross correction (h = rQ², signed around a loop)", expression: "ΔQ = −Σ r Q|Q| / Σ 2r|Q|" },
        { id: "darcy", type: "text", heading: "Scaling", body: "With Darcy–Weisbach, h_f ∝ Q²/D⁵ for given f and L; in parallel pipes of the same length and f, Q ∝ D^2.5." },
      ],
      mcqs: [
        ["EASY", "Pipes connected in parallel have the same", ["head loss", "discharge", "velocity", "diameter"], "A", "Common end points.", "Parallel"],
        ["EASY", "The Hardy Cross method iteratively corrects", ["loop discharges", "pipe diameters", "pipe lengths", "friction factors only"], "A", "Until loop head losses balance.", "Hardy Cross"],
        ["MEDIUM", "100 m of 0.2 m pipe in series with 100 m of 0.4 m pipe equals what length of 0.2 m pipe (same f)?", ["103.1 m", "200 m", "150 m", "125 m"], "A", "100 + 100/32.", "Equivalent pipe"],
        ["MEDIUM", "Two parallel pipes of equal length and f, one twice the other's diameter, carry flows in the ratio", ["5.66", "4", "2", "32"], "A", "2^2.5.", "Parallel"],
        ["HARD", "A loop has pipe 1 (r = 4, Q = 0.5 clockwise) and pipe 2 (r = 10, Q = 0.3 anticlockwise). The Hardy Cross correction is", ["−0.01", "+0.01", "−0.1", "0"], "A", "−(1 − 0.9)/10.", "Hardy Cross"],
        ["HARD", "Halving a pipe's diameter at the same discharge multiplies its friction head loss by", ["32", "16", "4", "2"], "A", "∝ 1/D⁵.", "Scaling"],
      ],
    },
    "Lift and drag on immersed bodies": {
      lesson: [
        { id: "f", type: "formula", label: "Forces", expression: "D = C_D ρ A V²/2;  L = C_L ρ A V²/2" },
        { id: "stokes", type: "formula", label: "Stokes' law (Re < 1)", expression: "D = 3πµdV;  terminal velocity V_t = (ρ_s − ρ) g d²/(18µ)" },
        { id: "note", type: "text", heading: "Drag types", body: "Total drag = pressure (form) drag + skin friction. Streamlining cuts form drag; the 'drag crisis' is the sudden drop in C_D when a sphere's boundary layer turns turbulent." },
      ],
      mcqs: [
        ["EASY", "At constant C_D, drag force varies with velocity as", ["V²", "V", "V³", "√V"], "A", "Dynamic pressure.", "Drag"],
        ["EASY", "Stokes' law for spheres is valid for", ["Re < 1", "Re > 1000", "any Re", "turbulent flow"], "A", "Creeping flow.", "Stokes"],
        ["MEDIUM", "C_D = 0.3, ρ = 1.2 kg/m³, A = 2 m² and V = 30 m/s give a drag of", ["324 N", "648 N", "162 N", "540 N"], "A", "0.3 × 0.6 × 900 × 2.", "Drag"],
        ["MEDIUM", "Doubling the speed (same C_D) multiplies drag by", ["4", "2", "8", "1.41"], "A", "V².", "Drag"],
        ["HARD", "A 0.1 mm sand grain (ρ_s = 2650 kg/m³) settles in water (µ = 10⁻³ Pa·s) at about", ["9 mm/s", "0.9 mm/s", "90 mm/s", "1.8 mm/s"], "A", "1650 × 9.81 × 10⁻⁸/0.018.", "Terminal velocity"],
        ["HARD", "That grain's settling Reynolds number is about", ["0.9", "9", "0.09", "90"], "A", "1000 × 0.009 × 10⁻⁴/10⁻³.", "Stokes"],
      ],
    },
  },

  Hydraulics: {
    "Flow measurement in pipes and channels": {
      lesson: [
        { id: "meters", type: "table", caption: "Devices", headers: ["Device", "Note"], rows: [["Venturi meter", "C_d ≈ 0.95–0.98; low permanent loss"], ["Orifice meter", "C_d ≈ 0.6; largest permanent loss"], ["Pitot tube", "Point velocity V = √(2gh)"], ["Weirs, Parshall flume, current meter", "Open channels"]] },
        { id: "venturi", type: "formula", label: "Venturi", expression: "Q = C_d a₁a₂√(2gh)/√(a₁² − a₂²);  manometer: h = x(S_m/S − 1)" },
      ],
      mcqs: [
        ["EASY", "A pitot tube measures", ["point velocity", "discharge directly", "pressure loss", "viscosity"], "A", "Stagnation head.", "Pitot"],
        ["EASY", "Which flowmeter has the largest permanent head loss?", ["Orifice meter", "Venturi meter", "Pitot tube", "Nozzle meter with diffuser"], "A", "Abrupt contraction.", "Devices"],
        ["MEDIUM", "A pitot tube shows a 0.2 m water head difference. The velocity is about", ["1.98 m/s", "1.4 m/s", "3.96 m/s", "0.99 m/s"], "A", "√(2 × 9.81 × 0.2).", "Pitot"],
        ["MEDIUM", "A mercury–water manometer reading of 0.1 m equals a water head of", ["1.26 m", "1.36 m", "0.1 m", "12.6 m"], "A", "0.1 × (13.6 − 1).", "Manometer"],
        ["HARD", "A 0.3 × 0.15 m venturi (C_d = 0.98) with h = 1.26 m of water carries about", ["0.089 m³/s", "0.069 m³/s", "0.12 m³/s", "0.35 m³/s"], "A", "0.98 × 0.01767 × 4.97/0.968.", "Venturi"],
        ["HARD", "An orifice meter's C_d is typically about", ["0.6", "0.98", "1.0", "0.3"], "A", "Vena contracta.", "Devices"],
      ],
    },
    "Hydraulic similitude": {
      lesson: [
        { id: "laws", type: "table", caption: "Model laws", headers: ["Law", "Use", "Velocity ratio"], rows: [["Froude", "Open channels, spillways, waves", "√L_r"], ["Reynolds", "Pipes, fully submerged bodies", "1/L_r (same fluid)"]] },
        { id: "froude", type: "formula", label: "Froude scale ratios", expression: "V_r = L_r^(1/2);  T_r = L_r^(1/2);  Q_r = L_r^(5/2);  F_r = L_r³" },
      ],
      mcqs: [
        ["EASY", "Spillway models are built on", ["Froude similarity", "Reynolds similarity", "Mach similarity", "Weber similarity"], "A", "Gravity dominates.", "Model laws"],
        ["EASY", "Pipe-flow models use", ["Reynolds similarity", "Froude similarity", "Euler similarity only", "Mach similarity"], "A", "Viscosity dominates.", "Model laws"],
        ["MEDIUM", "A 1:25 Froude model carries 0.02 m³/s. The prototype carries", ["62.5 m³/s", "12.5 m³/s", "0.5 m³/s", "312.5 m³/s"], "A", "0.02 × 25^2.5.", "Discharge"],
        ["MEDIUM", "In that model a velocity of 1 m/s corresponds in the prototype to", ["5 m/s", "25 m/s", "0.2 m/s", "125 m/s"], "A", "√25.", "Velocity"],
        ["HARD", "A 2-minute event in that model lasts in the prototype", ["10 minutes", "50 minutes", "2 minutes", "25 minutes"], "A", "× √25.", "Time"],
        ["HARD", "Forces in that model are what fraction of prototype forces?", ["1/15 625", "1/625", "1/125", "1/3125"], "A", "L_r³.", "Force"],
      ],
    },
    "Specific energy and critical flow": {
      lesson: [
        { id: "e", type: "formula", label: "Rectangular channel", expression: "E = y + q²/(2gy²);  y_c = (q²/g)^(1/3);  E_min = 1.5 y_c" },
        { id: "fr", type: "formula", label: "Froude number", expression: "Fr = V/√(gy):  < 1 subcritical, = 1 critical, > 1 supercritical" },
        { id: "alt", type: "text", heading: "Alternate depths", body: "For E above E_min there are two depths with the same energy: one subcritical, one supercritical." },
      ],
      mcqs: [
        ["EASY", "At critical flow, the Froude number is", ["1", "0", "2", "0.5"], "A", "Minimum specific energy.", "Critical flow"],
        ["EASY", "In a rectangular channel, the minimum specific energy is", ["1.5 y_c", "y_c", "2 y_c", "0.5 y_c"], "A", "Velocity head = y_c/2.", "Specific energy"],
        ["MEDIUM", "q = 2 m²/s gives a critical depth of about", ["0.742 m", "0.408 m", "1.0 m", "0.5 m"], "A", "(4/9.81)^(1/3).", "Critical depth"],
        ["MEDIUM", "The same channel has a minimum specific energy of about", ["1.11 m", "0.74 m", "1.48 m", "2 m"], "A", "1.5 × 0.742.", "Specific energy"],
        ["HARD", "q = 2 m²/s at y = 2 m has a specific energy of about", ["2.05 m", "2.2 m", "2 m", "2.5 m"], "A", "2 + 4/(2 × 9.81 × 4).", "Specific energy"],
        ["HARD", "q = 2 m²/s at y = 0.5 m has a Froude number of about", ["1.81", "0.55", "1.0", "2.56"], "A", "4/√(9.81 × 0.5).", "Froude number"],
      ],
    },
    "Uniform flow": {
      lesson: [
        { id: "eqs", type: "formula", label: "Uniform flow equations", expression: "Manning: V = (1/n) R^(2/3) S^(1/2);  Chezy: V = C√(RS);  R = A/P" },
        { id: "econ", type: "text", heading: "Most economical sections", body: "Rectangular: b = 2y (R = y/2). Trapezoidal: half a regular hexagon. In a wide channel R ≈ y." },
      ],
      mcqs: [
        ["EASY", "The most economical rectangular channel has", ["b = 2y", "b = y", "b = 3y", "b = y/2"], "A", "Least wetted perimeter.", "Economical section"],
        ["EASY", "In Manning's equation, velocity varies with hydraulic radius as", ["R^(2/3)", "R^(1/2)", "R", "R²"], "A", "Manning.", "Manning"],
        ["MEDIUM", "A rectangular channel 4 m wide flowing 2 m deep has a hydraulic radius of", ["1 m", "2 m", "0.5 m", "1.33 m"], "A", "8/8.", "Hydraulic radius"],
        ["MEDIUM", "That channel (n = 0.015, S = 0.001) carries about", ["16.9 m³/s", "8.4 m³/s", "2.1 m³/s", "33.7 m³/s"], "A", "V = 2.108 m/s × 8 m².", "Manning"],
        ["HARD", "Doubling the bed slope (same depth) multiplies the velocity by", ["1.414", "2", "1.26", "4"], "A", "√2.", "Manning"],
        ["HARD", "A wide channel 1 m deep with n = 0.02 and S = 0.0004 carries per metre width", ["1 m²/s", "2 m²/s", "0.5 m²/s", "0.2 m²/s"], "A", "V = (1/0.02) × 1 × 0.02.", "Wide channel"],
      ],
    },
    "Hydraulic jump": {
      lesson: [
        { id: "seq", type: "formula", label: "Rectangular channel", expression: "y₂/y₁ = ½(−1 + √(1 + 8Fr₁²));  energy loss ΔE = (y₂ − y₁)³/(4y₁y₂)" },
        { id: "use", type: "text", heading: "Where it occurs", body: "A jump forms when supercritical flow meets subcritical flow, e.g. below a spillway or sluice gate. It dissipates energy; its length is roughly 6y₂." },
        { id: "ex", type: "example", title: "Worked example", question: "y₁ = 0.5 m, V₁ = 6 m/s.", steps: ["Fr₁ = 6/√4.905 = 2.71.", "y₂ = 0.25(−1 + √59.7) ≈ 1.68 m.", "ΔE = 1.18³/(4 × 0.5 × 1.68)."], answer: "y₂ ≈ 1.68 m, loss ≈ 0.49 m" },
      ],
      mcqs: [
        ["EASY", "A hydraulic jump changes the flow from", ["supercritical to subcritical", "subcritical to supercritical", "laminar to turbulent", "uniform to critical"], "A", "Sudden rise.", "Jump"],
        ["EASY", "The energy lost in a jump in a rectangular channel is", ["(y₂ − y₁)³/(4y₁y₂)", "(y₂ − y₁)²/(2g)", "y₂ − y₁", "(y₂ + y₁)/2"], "A", "Standard result.", "Energy loss"],
        ["MEDIUM", "y₁ = 0.5 m and V₁ = 6 m/s give a sequent depth of about", ["1.68 m", "2.0 m", "1.2 m", "2.7 m"], "A", "Fr₁ = 2.71.", "Sequent depth"],
        ["MEDIUM", "That jump loses about", ["0.49 m of head", "1.18 m", "0.25 m", "1.0 m"], "A", "1.182³/3.36.", "Energy loss"],
        ["HARD", "A jump from 0.2 m to 1.0 m loses", ["0.64 m", "0.8 m", "0.32 m", "1.28 m"], "A", "0.8³/(4 × 0.2).", "Energy loss"],
        ["HARD", "y₂/y₁ = 3 needs an upstream Froude number of about", ["2.45", "3", "1.73", "6"], "A", "√(1 + 8F²) = 7.", "Sequent depth"],
      ],
    },
    "Gradually varied flow": {
      lesson: [
        { id: "eq", type: "formula", label: "GVF equation", expression: "dy/dx = (S₀ − S_f)/(1 − Fr²)" },
        { id: "prof", type: "table", caption: "Common mild-slope profiles (y_n > y_c)", headers: ["Profile", "Where"], rows: [["M1", "Backwater above a dam (y > y_n)"], ["M2", "Drawdown towards a free overfall (y_c < y < y_n)"], ["M3", "Below a sluice gate (y < y_c)"]] },
        { id: "steep", type: "text", heading: "Other slopes", body: "Steep (S), critical (C), horizontal (H) and adverse (A) slopes have their own profiles; the direct step method computes them numerically." },
      ],
      mcqs: [
        ["EASY", "The backwater curve behind a dam on a mild slope is", ["M1", "M2", "M3", "S1"], "A", "Depth above normal.", "Profiles"],
        ["EASY", "On a mild slope,", ["y_n > y_c", "y_n < y_c", "y_n = y_c", "y_n = 0"], "A", "Normal flow is subcritical.", "Slopes"],
        ["MEDIUM", "Flow approaching a free overfall on a mild slope follows", ["an M2 profile", "an M1 profile", "an S2 profile", "an H3 profile"], "A", "Drawdown to y_c.", "Profiles"],
        ["MEDIUM", "The GVF equation is", ["dy/dx = (S₀ − S_f)/(1 − Fr²)", "dy/dx = S₀ − S_f", "dy/dx = (S_f − S₀)Fr²", "dy/dx = S₀/(1 − Fr)"], "A", "From energy.", "GVF equation"],
        ["HARD", "Flow issuing under a sluice gate on a mild slope, below y_c, follows", ["an M3 profile", "an M1 profile", "an M2 profile", "an S3 profile"], "A", "Supercritical on a mild slope.", "Profiles"],
        ["HARD", "S₀ = 0.001, S_f = 0.0005 and Fr = 0.5 give dy/dx of about", ["6.7 × 10⁻⁴", "5 × 10⁻⁴", "10⁻³", "−6.7 × 10⁻⁴"], "A", "0.0005/0.75.", "GVF equation"],
      ],
    },
    "Flow over weirs": {
      lesson: [
        { id: "eqs", type: "table", caption: "Discharge equations", headers: ["Weir", "Q"], rows: [["Rectangular sharp-crested", "(2/3) C_d √(2g) L H^(3/2)"], ["Francis (n end contractions)", "1.84 (L − 0.1nH) H^(3/2)"], ["V-notch (angle θ)", "(8/15) C_d √(2g) tan(θ/2) H^(5/2)"], ["Broad-crested", "1.705 L H^(3/2)"]] },
        { id: "err", type: "formula", label: "Head measurement error", expression: "dQ/Q = 1.5 dH/H (rectangular);  2.5 dH/H (V-notch)" },
      ],
      mcqs: [
        ["EASY", "Discharge over a V-notch varies with head as", ["H^(5/2)", "H^(3/2)", "H²", "H^(1/2)"], "A", "Width grows with H.", "V-notch"],
        ["EASY", "Discharge over a rectangular weir varies with head as", ["H^(3/2)", "H^(5/2)", "H", "H²"], "A", "Standard result.", "Rectangular weir"],
        ["MEDIUM", "A 2 m rectangular weir (C_d = 0.62) under 0.3 m head passes about", ["0.60 m³/s", "0.30 m³/s", "1.2 m³/s", "0.45 m³/s"], "A", "(2/3)(0.62)(4.43)(2)(0.164).", "Rectangular weir"],
        ["MEDIUM", "A 90° V-notch (C_d = 0.6) under 0.2 m head passes about", ["0.025 m³/s", "0.05 m³/s", "0.0125 m³/s", "0.1 m³/s"], "A", "1.417 × 0.2^2.5.", "V-notch"],
        ["HARD", "A 1% error in head on a V-notch gives a discharge error of", ["2.5%", "1.5%", "1%", "5%"], "A", "Exponent 5/2.", "Errors"],
        ["HARD", "Francis' formula for L = 3 m, H = 0.5 m and two end contractions gives about", ["1.89 m³/s", "1.95 m³/s", "1.70 m³/s", "2.2 m³/s"], "A", "1.84 × 2.9 × 0.354.", "Francis"],
      ],
    },
  },

  Hydrology: {
    "Hydrologic cycle and precipitation": {
      lesson: [
        { id: "avg", type: "table", caption: "Mean areal rainfall", headers: ["Method", "Idea"], rows: [["Arithmetic mean", "Simple average (flat, uniform gauges)"], ["Thiessen polygon", "Weights by area nearest each gauge"], ["Isohyetal", "Weights areas between isohyets by their mean rainfall"]] },
        { id: "gauges", type: "formula", label: "Network design and missing data", expression: "N = (C_v/ε)²;  normal ratio: P_x = (N_x/n) Σ P_i/N_i" },
        { id: "dm", type: "text", heading: "Consistency", body: "A double mass curve (cumulative station vs cumulative group rainfall) reveals changes in a gauge's exposure as a break in slope." },
      ],
      mcqs: [
        ["EASY", "The Thiessen polygon method weights each gauge by", ["the area closest to it", "its elevation", "its record length", "its rainfall alone"], "A", "Perpendicular bisectors.", "Mean rainfall"],
        ["EASY", "A double mass curve checks rainfall records for", ["consistency", "missing data only", "intensity", "evaporation"], "A", "Break in slope.", "Consistency"],
        ["MEDIUM", "C_v = 30% and an allowable error of 10% need how many rain gauges?", ["9", "3", "30", "10"], "A", "(30/10)².", "Network design"],
        ["MEDIUM", "Gauges reading 50, 60 and 70 mm with Thiessen weights 20%, 30% and 50% give a mean of", ["63 mm", "60 mm", "65 mm", "58 mm"], "A", "10 + 18 + 35.", "Thiessen"],
        ["HARD", "Station X (normal 1000 mm) is missing; stations with normals 800, 1200, 1000 mm recorded 40, 60, 50 mm. The normal-ratio estimate is", ["50 mm", "60 mm", "45 mm", "55 mm"], "A", "(1000/3)(0.05 + 0.05 + 0.05).", "Missing data"],
        ["HARD", "40 km² lies between the 50 and 60 mm isohyets and 60 km² between 60 and 70 mm. The mean rainfall is", ["61 mm", "60 mm", "65 mm", "58 mm"], "A", "(55 × 40 + 65 × 60)/100.", "Isohyetal"],
      ],
    },
    "Evaporation and infiltration": {
      lesson: [
        { id: "pan", type: "text", heading: "Evaporation", body: "Lake evaporation ≈ pan coefficient × pan evaporation; a Class A pan coefficient is about 0.7. Penman's method combines energy balance and mass transfer for evapotranspiration." },
        { id: "horton", type: "formula", label: "Horton's equation", expression: "f = f_c + (f₀ − f_c) e^(−kt);  cumulative F = f_c t + (f₀ − f_c)(1 − e^(−kt))/k" },
        { id: "phi", type: "text", heading: "φ-index", body: "The constant loss rate above which all rainfall becomes runoff: runoff = Σ (i − φ) Δt over intervals where i > φ." },
      ],
      mcqs: [
        ["EASY", "A Class A pan coefficient is about", ["0.7", "1.0", "0.3", "1.5"], "A", "Pans over-evaporate.", "Evaporation"],
        ["EASY", "Horton's infiltration capacity decays", ["exponentially with time", "linearly", "not at all", "with the square of time"], "A", "To f_c.", "Infiltration"],
        ["MEDIUM", "A pan loses 10 mm/day with coefficient 0.7. Lake evaporation is", ["7 mm/day", "10 mm/day", "14.3 mm/day", "3 mm/day"], "A", "0.7 × 10.", "Evaporation"],
        ["MEDIUM", "Hourly rainfall 2, 5 and 3 cm produces 4 cm of runoff. The φ-index is", ["2 cm/h", "1 cm/h", "3 cm/h", "2.5 cm/h"], "A", "(5 − φ) + (3 − φ) = 4.", "φ-index"],
        ["HARD", "Horton: f₀ = 6 cm/h, f_c = 1 cm/h, k = 2 h⁻¹. Capacity after 1 hour is about", ["1.68 cm/h", "1 cm/h", "3.2 cm/h", "2.2 cm/h"], "A", "1 + 5e⁻².", "Horton"],
        ["HARD", "The same curve's total infiltration in the first hour is about", ["3.16 cm", "1.68 cm", "6 cm", "2.5 cm"], "A", "1 + 5(1 − e⁻²)/2.", "Horton"],
      ],
    },
    "Streamflow measurement": {
      lesson: [
        { id: "av", type: "text", heading: "Area–velocity method", body: "Divide the section into verticals; mean velocity is read at 0.6 depth (shallow) or as the average of 0.2 and 0.8 depths; Q = Σ area × velocity. A current meter is calibrated as v = aN + b." },
        { id: "dil", type: "formula", label: "Dilution (constant injection)", expression: "Q = q (C₁ − C₂)/(C₂ − C₀)" },
        { id: "rating", type: "formula", label: "Rating curve", expression: "Q = C_r (G − a)^β" },
      ],
      mcqs: [
        ["EASY", "In a shallow stream, a single current-meter reading is taken at", ["0.6 depth below the surface", "the surface", "the bed", "0.2 depth"], "A", "Approximates the mean.", "Area–velocity"],
        ["EASY", "In deeper streams, mean velocity is the average of readings at", ["0.2 and 0.8 depth", "0.4 and 0.6 depth", "surface and bed", "0.1 and 0.9 depth"], "A", "Two-point method.", "Area–velocity"],
        ["MEDIUM", "A 0.01 m³/s tracer at 200 g/L is diluted to 0.1 g/L (no background). The stream carries about", ["20 m³/s", "2 m³/s", "200 m³/s", "0.2 m³/s"], "A", "0.01 × 199.9/0.1.", "Dilution"],
        ["MEDIUM", "A current meter with v = 0.3N + 0.05 turns at 2 rev/s. The velocity is", ["0.65 m/s", "0.6 m/s", "0.35 m/s", "0.7 m/s"], "A", "0.6 + 0.05.", "Current meter"],
        ["HARD", "A rating curve Q = 10(G − 1)^1.5 at stage G = 5 m gives", ["80 m³/s", "40 m³/s", "112 m³/s", "50 m³/s"], "A", "10 × 4^1.5.", "Rating curve"],
        ["HARD", "Three 2 m wide segments with depths 1, 2, 1 m and velocities 0.5, 1.0, 0.5 m/s carry", ["6 m³/s", "4 m³/s", "8 m³/s", "3 m³/s"], "A", "1 + 4 + 1.", "Area–velocity"],
      ],
    },
    "Unit hydrograph": {
      lesson: [
        { id: "def", type: "text", heading: "Definition", body: "A D-hour unit hydrograph is the direct runoff hydrograph from 1 cm of effective rainfall falling uniformly over D hours. By linearity, ordinates scale with excess rainfall and successive storms superpose (with lag). The S-curve method converts a UH to another duration." },
        { id: "vol", type: "formula", label: "Catchment area from a UH", expression: "Σ Q Δt = A × 0.01 m" },
        { id: "ex", type: "example", title: "Worked example", question: "Triangular 2-h UH: base 10 h, peak 20 m³/s.", steps: ["Volume = ½ × 36 000 s × 20 = 360 000 m³.", "A = 360 000/0.01."], answer: "36 km²" },
      ],
      mcqs: [
        ["EASY", "A unit hydrograph corresponds to effective rainfall of", ["1 cm over the catchment", "1 mm", "1 m", "the storm total"], "A", "Unit depth.", "Definition"],
        ["EASY", "The S-curve method is used to", ["change the duration of a unit hydrograph", "separate base flow", "find the φ-index", "route floods"], "A", "Lag and subtract.", "S-curve"],
        ["MEDIUM", "A 2-h UH peaks at 50 m³/s. 3 cm of effective rain in 2 h gives a direct runoff peak of", ["150 m³/s", "50 m³/s", "100 m³/s", "16.7 m³/s"], "A", "Linearity.", "Scaling"],
        ["MEDIUM", "A triangular UH with a 10 h base and 20 m³/s peak drains a catchment of", ["36 km²", "72 km²", "18 km²", "3.6 km²"], "A", "360 000 m³/0.01 m.", "Catchment area"],
        ["HARD", "2-h UH ordinates 0, 10, 30, 20, 0 (2-h steps); storms of 2 cm then 1 cm. Direct runoff at t = 4 h is", ["70 m³/s", "60 m³/s", "80 m³/s", "50 m³/s"], "A", "2 × 30 + 1 × 10.", "Superposition"],
        ["HARD", "A direct runoff peak of 150 m³/s with base flow 10 m³/s gives a flood peak of", ["160 m³/s", "150 m³/s", "140 m³/s", "1500 m³/s"], "A", "Add base flow.", "Base flow"],
      ],
    },
    "Reservoir capacity": {
      lesson: [
        { id: "zones", type: "table", caption: "Storage zones", headers: ["Zone", "Meaning"], rows: [["Dead storage", "Below the lowest outlet; holds sediment"], ["Live (useful) storage", "Between minimum and normal pool"], ["Surcharge storage", "Above normal pool during floods"]] },
        { id: "mass", type: "text", heading: "Mass curve (Rippl) and sequent peak", body: "Required storage = the largest drop of cumulative (inflow − demand) from a previous peak. Sedimentation reduces capacity at a rate set by trap efficiency." },
        { id: "ex", type: "example", title: "Worked example", question: "Monthly inflows 10, 5, 2, 8, 15 against demand 8.", steps: ["Cumulative surplus: 2, −1, −7, −7, 0.", "Largest drop from the peak of 2 to −7."], answer: "Storage = 9 units" },
      ],
      mcqs: [
        ["EASY", "Reservoir storage by the mass curve method is due to", ["Rippl", "Horton", "Lacey", "Darcy"], "A", "Mass diagram.", "Mass curve"],
        ["EASY", "Dead storage lies", ["below the lowest outlet", "above the spillway crest", "between min and normal pool", "in the downstream channel"], "A", "Can't be released.", "Zones"],
        ["MEDIUM", "Monthly inflows 10, 5, 2, 8, 15 with a constant demand of 8 need a storage of", ["9 units", "7 units", "6 units", "12 units"], "A", "Peak 2 to trough −7.", "Mass curve"],
        ["MEDIUM", "Live storage lies between", ["minimum and normal pool levels", "bed and minimum pool", "normal pool and maximum flood level", "spillway and dam top"], "A", "Usable water.", "Zones"],
        ["HARD", "A 100 Mm³ reservoir traps 0.5 Mm³ of sediment a year. It loses 20% of its capacity in", ["40 years", "20 years", "200 years", "100 years"], "A", "20/0.5.", "Sedimentation"],
        ["HARD", "Inflows 10, 5, 2, 8, 5 against a constant demand of 6 need a storage of", ["5 units", "4 units", "6 units", "3 units"], "A", "Cumulative 4, 3, −1, 1, 0.", "Sequent peak"],
      ],
    },
    "Flood estimation and routing": {
      lesson: [
        { id: "rat", type: "formula", label: "Rational method", expression: "Q = C i A / 3.6  (Q m³/s, i mm/h, A km²)" },
        { id: "risk", type: "formula", label: "Risk", expression: "probability of at least one T-year event in n years = 1 − (1 − 1/T)ⁿ" },
        { id: "musk", type: "formula", label: "Muskingum routing", expression: "S = K[xI + (1 − x)O];  O₂ = C₀I₂ + C₁I₁ + C₂O₁", note: "With D = K − Kx + Δt/2: C₀ = (−Kx + Δt/2)/D, C₁ = (Kx + Δt/2)/D, C₂ = (K − Kx − Δt/2)/D; they sum to 1." },
      ],
      mcqs: [
        ["EASY", "The rational formula (SI) is", ["Q = CiA/3.6", "Q = CiA", "Q = C A^0.75", "Q = 3.6CiA"], "A", "i in mm/h, A in km².", "Rational method"],
        ["EASY", "In Muskingum routing, x weights", ["inflow against outflow in storage", "time step", "base flow", "rainfall"], "A", "Wedge storage, 0 to 0.5.", "Muskingum"],
        ["MEDIUM", "C = 0.5, i = 36 mm/h and A = 2 km² give a peak of", ["10 m³/s", "36 m³/s", "5 m³/s", "20 m³/s"], "A", "0.5 × 36 × 2/3.6.", "Rational method"],
        ["MEDIUM", "The chance of at least one 100-year flood in 50 years is about", ["0.39", "0.5", "0.01", "0.61"], "A", "1 − 0.99⁵⁰.", "Risk"],
        ["HARD", "The chance of at least one 50-year flood in 10 years is about", ["0.18", "0.2", "0.02", "0.82"], "A", "1 − 0.98¹⁰.", "Risk"],
        ["HARD", "Muskingum with K = 12 h, x = 0.2 and Δt = 6 h gives C₂ of about", ["0.524", "0.429", "0.048", "0.6"], "A", "6.6/12.6.", "Muskingum"],
      ],
    },
    "Well hydraulics and aquifers": {
      lesson: [
        { id: "conf", type: "formula", label: "Steady flow to wells", expression: "confined (Thiem): Q = 2πKb (s₁ − s₂)/ln(r₂/r₁);  unconfined: Q = πK (h₂² − h₁²)/ln(r₂/r₁)" },
        { id: "terms", type: "table", caption: "Aquifer properties", headers: ["Term", "Meaning"], rows: [["Transmissivity", "T = Kb"], ["Specific yield", "Drainable porosity (unconfined)"], ["Storativity", "Very small in confined aquifers (10⁻⁵–10⁻³)"], ["Seepage velocity", "Darcy velocity / porosity"]] },
      ],
      mcqs: [
        ["EASY", "Transmissivity of an aquifer is", ["K × thickness", "K/thickness", "K × porosity", "specific yield × K"], "A", "T = Kb.", "Properties"],
        ["EASY", "The storage property of an unconfined aquifer is its", ["specific yield", "storativity of 10⁻⁵", "transmissivity", "hydraulic gradient"], "A", "Drainable water.", "Properties"],
        ["MEDIUM", "A confined aquifer (K = 20 m/day, b = 10 m) shows 2 m drawdown difference between 10 m and 100 m. Q is about", ["1092 m³/day", "2513 m³/day", "546 m³/day", "400 m³/day"], "A", "2π × 200 × 2/ln 10.", "Thiem"],
        ["MEDIUM", "An unconfined aquifer (K = 10 m/day) has h = 18 m at 10 m and 20 m at 100 m. Q is about", ["1037 m³/day", "2388 m³/day", "520 m³/day", "760 m³/day"], "A", "π × 10 × 76/ln 10.", "Unconfined"],
        ["HARD", "K = 50 m/day, gradient 0.002 and porosity 0.25 give a seepage velocity of", ["0.4 m/day", "0.1 m/day", "0.025 m/day", "4 m/day"], "A", "0.1/0.25.", "Seepage velocity"],
        ["HARD", "Confined aquifers typically have storativity of about", ["10⁻⁵ to 10⁻³", "0.1 to 0.3", "1", "0.5"], "A", "Only compressibility.", "Properties"],
      ],
    },
  },

  Irrigation: {
    "Irrigation methods and crop water requirements": {
      lesson: [
        { id: "dd", type: "formula", label: "Duty and delta", expression: "Δ (m) = 8.64 B / D  (B in days, D in ha per m³/s)" },
        { id: "aw", type: "formula", label: "Available water", expression: "d = (FC − PWP) × (γ_d/γ_w) × root depth;  irrigation interval = allowed depletion / ET" },
        { id: "methods", type: "text", heading: "Methods", body: "Surface (flood, basin, furrow), sprinkler and drip; drip has the highest application efficiency." },
      ],
      mcqs: [
        ["EASY", "The most water-efficient irrigation method is", ["drip", "flood", "furrow", "basin"], "A", "Water to the root zone.", "Methods"],
        ["EASY", "Delta, duty and base period are related by", ["Δ = 8.64B/D", "Δ = D/(8.64B)", "Δ = 8.64D/B", "Δ = BD"], "A", "Units: m, days, ha/cumec.", "Duty and delta"],
        ["MEDIUM", "B = 120 days and D = 1728 ha/cumec give Δ of", ["0.6 m", "1.2 m", "0.3 m", "6 m"], "A", "8.64 × 120/1728.", "Duty and delta"],
        ["MEDIUM", "FC = 30%, PWP = 10%, γ_d/γ_w = 1.5 and 1 m root zone hold available water of", ["300 mm", "200 mm", "150 mm", "450 mm"], "A", "0.2 × 1.5 × 1 m.", "Available water"],
        ["HARD", "Allowing 50% depletion of that water at ET = 6 mm/day, irrigation is needed every", ["25 days", "50 days", "12 days", "30 days"], "A", "150/6.", "Frequency"],
        ["HARD", "2 m³/s at a duty of 1000 ha/cumec irrigates", ["2000 ha", "500 ha", "1000 ha", "4000 ha"], "A", "Duty × discharge.", "Duty"],
      ],
    },
    "Canals: lined and unlined": {
      lesson: [
        { id: "ken", type: "formula", label: "Kennedy", expression: "V₀ = 0.55 m D^0.64;  CVR = V/V₀" },
        { id: "lacey", type: "formula", label: "Lacey's regime", expression: "f = 1.76√d (mm);  V = (Q f²/140)^(1/6);  P = 4.75√Q;  R = (5/2) V²/f" },
        { id: "lining", type: "text", heading: "Lining", body: "Lining cuts seepage loss and waterlogging, allows higher velocities and smaller sections, and reduces weed growth and maintenance." },
      ],
      mcqs: [
        ["EASY", "Lacey's regime wetted perimeter is", ["4.75√Q", "2.5√Q", "4.75Q", "1.76√Q"], "A", "Regime theory.", "Lacey"],
        ["EASY", "Kennedy's critical velocity is", ["0.55 m D^0.64", "0.55 D²", "1.76√D", "4.75√D"], "A", "m = critical velocity ratio.", "Kennedy"],
        ["MEDIUM", "A 25 m³/s Lacey channel has a wetted perimeter of", ["23.75 m", "11.9 m", "47.5 m", "5 m"], "A", "4.75 × 5.", "Lacey"],
        ["MEDIUM", "Silt of 0.32 mm has a Lacey silt factor of about", ["1.0", "0.56", "1.76", "0.32"], "A", "1.76√0.32.", "Silt factor"],
        ["HARD", "Q = 25 m³/s and f = 1 give a Lacey velocity of about", ["0.75 m/s", "0.55 m/s", "1 m/s", "0.18 m/s"], "A", "(25/140)^(1/6).", "Lacey"],
        ["HARD", "The same channel's hydraulic mean depth is about", ["1.41 m", "0.75 m", "2.8 m", "1 m"], "A", "2.5 × 0.563/1.", "Lacey"],
      ],
    },
    "Weirs on permeable foundations": {
      lesson: [
        { id: "bligh", type: "formula", label: "Creep theories", expression: "Bligh: L = C H;  Lane: weighted creep = vertical + ⅓ horizontal" },
        { id: "khosla", type: "formula", label: "Khosla exit gradient", expression: "G_E = H/(d π √λ),  λ = (1 + √(1 + α²))/2,  α = b/d" },
        { id: "floor", type: "formula", label: "Floor thickness against uplift", expression: "t = h/(G − 1)" },
        { id: "note", type: "text", heading: "Khosla's theory", body: "Based on potential flow (Laplace's equation): uplift pressures and exit gradient matter more than creep length; a deep downstream cutoff controls the exit gradient." },
      ],
      mcqs: [
        ["EASY", "Khosla's theory is based on", ["potential flow (Laplace's equation)", "Bligh's creep only", "Darcy's law alone without flow net", "Lacey's regime"], "A", "Flow-net analysis.", "Khosla"],
        ["EASY", "In Lane's weighted creep, horizontal creep counts as", ["one-third", "half", "full", "twice"], "A", "Less effective than vertical.", "Lane"],
        ["MEDIUM", "Bligh's coefficient 12 and a head of 4 m need a creep length of", ["48 m", "16 m", "3 m", "24 m"], "A", "CH.", "Bligh"],
        ["MEDIUM", "An uplift head of 2.5 m on a floor of specific gravity 2.4 needs a thickness of about", ["1.79 m", "1.04 m", "2.5 m", "1.25 m"], "A", "2.5/1.4.", "Floor thickness"],
        ["HARD", "H = 4 m, downstream cutoff d = 4 m and floor length b = 24 m give a Khosla exit gradient of about", ["0.17", "0.32", "0.08", "1.0"], "A", "λ = 3.54; 4/(4π × 1.88).", "Exit gradient"],
        ["HARD", "10 m of vertical creep and 30 m of horizontal creep give a Lane weighted creep length of", ["20 m", "40 m", "13.3 m", "30 m"], "A", "10 + 30/3.", "Lane"],
      ],
    },
    "Gravity dams and spillways": {
      lesson: [
        { id: "forces", type: "text", heading: "Forces and checks", body: "Self weight, water pressure ½γ_wH², uplift (reduced by drainage galleries), silt, waves and earthquake. Checks: overturning, sliding (FS = µΣV/ΣH) and no tension (resultant in the middle third)." },
        { id: "elem", type: "formula", label: "Elementary triangular profile", expression: "B = H/√(S_c − c)  (c = uplift coefficient; B = H/√S_c without uplift)" },
        { id: "spill", type: "text", heading: "Spillways", body: "Ogee (shaped to the nappe), chute, side-channel, shaft and siphon spillways; energy is dissipated in stilling basins or by bucket-type dissipators." },
      ],
      mcqs: [
        ["EASY", "For no tension in a gravity dam, the resultant must lie", ["within the middle third of the base", "at the toe", "at the heel", "outside the base"], "A", "Kern of a rectangle.", "No tension"],
        ["EASY", "Uplift in gravity dams is reduced mainly by", ["drainage galleries", "a thicker crest", "spillway gates", "silt deposits"], "A", "Relieve pore pressure.", "Uplift"],
        ["MEDIUM", "A 50 m elementary profile (S_c = 2.4, no uplift) needs a base of about", ["32.3 m", "42.3 m", "20.8 m", "50 m"], "A", "50/√2.4.", "Elementary profile"],
        ["MEDIUM", "50 m of water exerts a horizontal thrust per metre of about", ["12 263 kN", "24 525 kN", "6131 kN", "2453 kN"], "A", "½ × 9.81 × 2500.", "Water pressure"],
        ["HARD", "With full uplift (c = 1), that elementary profile needs a base of about", ["42.3 m", "32.3 m", "50 m", "35.4 m"], "A", "50/√1.4.", "Elementary profile"],
        ["HARD", "µ = 0.7, ΣV = 30 000 kN and ΣH = 12 263 kN give a sliding FS of about", ["1.71", "2.45", "0.41", "1.2"], "A", "21 000/12 263.", "Sliding"],
      ],
    },
    "Earthen dams and seepage": {
      lesson: [
        { id: "phr", type: "text", heading: "Phreatic line", body: "In a homogeneous earth dam the top seepage line is approximately a parabola (Casagrande's base parabola) with its focus at the start of the toe filter. Seepage per unit length q = k S with S = √(d² + h²) − d." },
        { id: "filter", type: "formula", label: "Filter criteria", expression: "D₁₅(filter)/D₈₅(soil) < 4–5 (piping);  D₁₅(filter)/D₁₅(soil) > 4–5 (permeability)" },
        { id: "fail", type: "text", heading: "Failures and remedies", body: "Overtopping, piping and slope failure are the main causes. Toe filters and horizontal drainage blankets keep the phreatic line inside the dam, away from the downstream face." },
      ],
      mcqs: [
        ["EASY", "In a homogeneous earth dam, the phreatic line is approximately a", ["parabola", "straight line", "circle", "hyperbola"], "A", "Casagrande.", "Phreatic line"],
        ["EASY", "To prevent piping, a filter should satisfy", ["D₁₅(filter)/D₈₅(soil) < about 5", "D₁₅(filter)/D₈₅(soil) > 10", "equal grading to the soil", "no fines in the soil"], "A", "Terzaghi's rule.", "Filters"],
        ["MEDIUM", "d = 60 m and h = 20 m give a base-parabola focal distance S of about", ["3.25 m", "20 m", "63.2 m", "6.5 m"], "A", "√4000 − 60.", "Seepage"],
        ["MEDIUM", "With k = 10⁻⁶ m/s, that dam leaks per metre about", ["0.28 m³/day", "2.8 m³/day", "0.028 m³/day", "28 m³/day"], "A", "3.25 × 10⁻⁶ × 86 400.", "Seepage"],
        ["HARD", "A flow net with N_f = 4, N_d = 16, H = 20 m and k = 10⁻⁶ m/s gives seepage of", ["5 × 10⁻⁶ m³/s per m", "8 × 10⁻⁵ m³/s per m", "2 × 10⁻⁵ m³/s per m", "1.25 × 10⁻⁶ m³/s per m"], "A", "10⁻⁶ × 20 × 4/16.", "Flow net"],
        ["HARD", "A horizontal drainage blanket in an earth dam mainly", ["keeps the phreatic line away from the downstream face", "raises the reservoir level", "reduces freeboard", "increases uplift"], "A", "Prevents sloughing.", "Drainage"],
      ],
    },
    "Cross drainage and river training works": {
      lesson: [
        { id: "cd", type: "table", caption: "Cross-drainage works", headers: ["Work", "Arrangement"], rows: [["Aqueduct", "Canal over drain; drain HFL below the trough"], ["Siphon aqueduct", "Canal over drain; drain HFL above the trough bottom, so the drain flows under pressure"], ["Super passage", "Drain over canal"], ["Canal siphon", "Canal under drain, under pressure"], ["Level crossing", "Both at the same level"]] },
        { id: "rt", type: "text", heading: "River training", body: "Guide banks (Bell's bunds) confine a river to a bridge waterway; groynes (spurs) attract, deflect or repel the current (repelling groynes point upstream); marginal embankments contain floods. Lacey's waterway P = 4.75√Q." },
      ],
      mcqs: [
        ["EASY", "In an aqueduct,", ["the canal crosses over the drain", "the drain crosses over the canal", "both meet at the same level", "the canal passes under the drain"], "A", "Drain HFL below the trough.", "Cross drainage"],
        ["EASY", "A super passage carries", ["the drain over the canal", "the canal over the drain", "both at grade", "the canal through a siphon"], "A", "Opposite of an aqueduct.", "Cross drainage"],
        ["MEDIUM", "A repelling groyne points", ["upstream", "downstream", "across the river at 90° only", "along the bank"], "A", "Pushes current away.", "Groynes"],
        ["MEDIUM", "Guide banks are built mainly to", ["confine a river to a bridge waterway", "store water", "generate power", "measure discharge"], "A", "Bell's bunds.", "Guide banks"],
        ["HARD", "Lacey's waterway for a 10 000 m³/s flood is about", ["475 m", "4750 m", "100 m", "950 m"], "A", "4.75 × 100.", "Waterway"],
        ["HARD", "A canal crosses over a drain whose high flood level rises above the bottom of the canal trough, so the drain flows under pressure. The work is a", ["siphon aqueduct", "plain aqueduct", "super passage", "level crossing"], "A", "Pressure flow beneath.", "Cross drainage"],
      ],
    },
  },
};
