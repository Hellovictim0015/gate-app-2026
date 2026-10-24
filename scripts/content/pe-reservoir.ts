// PE · Reservoir Engineering (flow, performance, simulation) and Oil and Gas Well Testing topics: lessons and practice
// MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json. Oilfield units:
// q in STB/d, k in mD, h and r in ft, p in psi, μ in cP, t in h, c_t in 1/psi.
import type { TopicContent } from "./types";

export const PE_RESERVOIR: Record<string, Record<string, TopicContent>> = {
  "Flow Through Porous Media": {
    "Darcy's law and single-phase flow": {
      lesson: [
        { id: "darcy", type: "formula", label: "Darcy's law", expression: "q = kAΔp/(μL)  (darcy units: 1 D passes 1 cm³/s of 1 cP fluid through 1 cm² under 1 atm/cm)" },
        { id: "radial", type: "formula", label: "Radial flow to a well (field units)", expression: "steady state: q = 0.00708 kh(p_e − p_w)/[μB(ln(r_e/r_w) + s)];  pseudo-steady: … ln(r_e/r_w) − 0.75 + s;  J = q/(p̄ − p_w)" },
        { id: "gas", type: "text", heading: "Gas", body: "For gas, flow depends on the difference in p² (or in pseudo-pressure) instead of p." },
      ],
      mcqs: [
        ["EASY", "By Darcy's law, flow rate is proportional to", ["permeability times pressure gradient", "viscosity", "porosity only", "the square of pressure"], "A", "q ∝ kΔp/μL.", "Darcy"],
        ["EASY", "The productivity index is", ["rate per unit drawdown", "drawdown per unit rate", "rate times pressure", "permeability times thickness"], "A", "J = q/Δp.", "Productivity index"],
        ["MEDIUM", "k = 100 mD, h = 50 ft, Δp = 500 psi, μ = 1 cP, B = 1.2, r_e = 1000 ft and r_w = 0.5 ft give a steady rate of about", ["1940 STB/d", "2330 STB/d", "970 STB/d", "3880 STB/d"], "A", "17 700/(1.2 × 7.60).", "Radial flow"],
        ["MEDIUM", "Its productivity index is about", ["3.9 STB/d/psi", "1.9 STB/d/psi", "0.26 STB/d/psi", "7.8 STB/d/psi"], "A", "1940/500.", "Productivity index"],
        ["HARD", "A skin of +5 cuts that rate to about", ["1170 STB/d", "1940 STB/d", "390 STB/d", "1550 STB/d"], "A", "17 700/(1.2 × 12.6).", "Skin"],
        ["HARD", "One darcy passes, through 1 cm² and 1 cm under 1 atm, a 1 cP fluid at", ["1 cm³/s", "1 m³/s", "1 cm³/min", "1 L/s"], "A", "Definition.", "Units"],
      ],
    },
    "Multiphase flow and fractional flow": {
      lesson: [
        { id: "fw", type: "formula", label: "Fractional flow (horizontal, no capillarity)", expression: "f_w = 1/[1 + (k_ro μ_w)/(k_rw μ_o)];  end-point mobility ratio M = (k_rw°/μ_w)/(k_ro°/μ_o)" },
        { id: "bl", type: "text", heading: "Buckley–Leverett", body: "Each saturation moves at a speed ∝ df_w/dS_w. The shock front saturation is where a tangent from (S_wc, 0) touches the f_w curve; Welge's method gives the average saturation behind the front from the tangent's intercept at f_w = 1." },
        { id: "ex", type: "example", title: "Worked example", question: "Corey curves: S_wc = S_or = 0.2, k_rw = 0.3S*², k_ro = 0.8(1 − S*)², μ_o/μ_w = 4.", steps: ["Tangent from S_wc touches at S_wf ≈ 0.58, f_wf ≈ 0.82.", "Average saturation behind the front ≈ 0.665."], answer: "Displacement efficiency at breakthrough ≈ 58%" },
      ],
      mcqs: [
        ["EASY", "In Buckley–Leverett theory, each saturation travels at a speed proportional to", ["df_w/dS_w", "f_w", "S_w", "k_rw"], "A", "Frontal advance.", "Buckley–Leverett"],
        ["EASY", "A mobility ratio above 1 tends to cause", ["viscous fingering and early breakthrough", "piston-like displacement", "no water production", "higher sweep"], "A", "Water more mobile.", "Mobility ratio"],
        ["MEDIUM", "k_rw = 0.075, k_ro = 0.2, μ_w = 0.5 cP and μ_o = 2 cP give f_w of", ["0.6", "0.4", "0.27", "0.75"], "A", "1/(1 + 0.1/0.15).", "Fractional flow"],
        ["MEDIUM", "With end points k_rw° = 0.3 and k_ro° = 0.8, the mobility ratio is", ["1.5", "0.67", "0.375", "6"], "A", "0.6/0.4.", "Mobility ratio"],
        ["HARD", "In the worked example, the front saturation is about", ["0.58", "0.5", "0.665", "0.8"], "A", "Welge tangent.", "Buckley–Leverett"],
        ["HARD", "The displacement efficiency at breakthrough is about", ["58%", "82%", "66%", "45%"], "A", "(0.665 − 0.2)/0.8.", "Welge"],
      ],
    },
    "Water and gas coning": {
      lesson: [
        { id: "mech", type: "text", heading: "Coning", body: "Drawdown near a well lowers pressure enough to lift underlying water (or pull down gas-cap gas) against gravity. Once the cone breaks through, water cut or GOR rises sharply. Remedies: produce below the critical rate, partially penetrate, use horizontal wells, or place gel or downhole water-separation completions." },
        { id: "bal", type: "formula", label: "Gravity balance and critical rate (Meyer–Garder, Δρ in g/cm³)", expression: "cone rise z = Δp/(0.433 Δγ);  q_c = 0.001535 [Δρ/ln(r_e/r_w)] (k_o/(μ_o B_o)) (h² − h_p²)" },
      ],
      mcqs: [
        ["EASY", "Water coning happens when", ["drawdown near the well overcomes gravity", "the aquifer is absent", "oil viscosity is zero", "the well is shut in"], "A", "Pressure gradient lifts water.", "Mechanism"],
        ["EASY", "Coning is reduced by", ["horizontal wells and lower rates", "higher drawdown", "perforating near the water contact", "acidising the water zone"], "A", "Lower drawdown.", "Remedies"],
        ["MEDIUM", "A density contrast of 0.3 SG gives a gravity gradient of about", ["0.13 psi/ft", "0.43 psi/ft", "0.3 psi/ft", "0.03 psi/ft"], "A", "0.433 × 0.3.", "Gravity balance"],
        ["MEDIUM", "A 13 psi drawdown can then raise the cone by about", ["100 ft", "30 ft", "43 ft", "13 ft"], "A", "13/0.13.", "Gravity balance"],
        ["HARD", "Δρ = 0.3, r_e = 1000 ft, r_w = 0.25 ft, k_o = 100 mD, μ_o = 1, B_o = 1.2, h = 50 ft and h_p = 20 ft give q_c of about", ["9.7 STB/d", "97 STB/d", "0.97 STB/d", "29 STB/d"], "A", "Meyer–Garder.", "Critical rate"],
        ["HARD", "Doubling (h² − h_p²) changes the critical rate by a factor of", ["2", "4", "√2", "1"], "A", "Linear dependence.", "Critical rate"],
      ],
    },
  },

  "Reservoir Performance": {
    "Drive mechanisms and recovery factors": {
      lesson: [
        { id: "tab", type: "table", caption: "Primary drive mechanisms", headers: ["Drive", "Pressure", "GOR", "Typical recovery"], rows: [["Solution gas", "Falls fast", "Rises then falls", "5–30%"], ["Gas cap", "Falls slowly", "Rises in up-dip wells", "20–40%"], ["Water drive", "Stays high", "Low, steady", "35–75%"], ["Gravity drainage", "Varies", "Low (gas migrates up)", "Up to 80%"], ["Compaction", "Falls", "—", "Adds to others"]] },
        { id: "di", type: "formula", label: "Drive indices", expression: "DDI + SDI + WDI + … = 1;  recovery factor = N_p/N" },
      ],
      mcqs: [
        ["EASY", "The drive giving the highest typical oil recovery is usually", ["water drive (or gravity drainage)", "solution gas drive", "compaction drive", "rock expansion"], "A", "Pressure maintenance.", "Drives"],
        ["EASY", "In a solution-gas drive, producing GOR typically", ["rises and then falls", "stays constant", "falls steadily", "is zero"], "A", "Gas saturation builds, then depletes.", "Drives"],
        ["MEDIUM", "DDI = 0.3 and SDI = 0.5 with no other drives leave a water-drive index of", ["0.2", "0.8", "0.5", "0"], "A", "Indices sum to 1.", "Drive indices"],
        ["MEDIUM", "Producing 6 MMSTB from 30 MMSTB in place is a recovery factor of", ["20%", "5%", "30%", "18%"], "A", "6/30.", "Recovery"],
        ["HARD", "Typical recovery for a gas-cap drive is", ["20–40%", "5–10%", "60–80%", "90%"], "A", "Intermediate.", "Drives"],
        ["HARD", "Gravity drainage is favoured by", ["steep dip, high permeability and low oil viscosity", "flat thin beds", "low permeability", "high-viscosity oil"], "A", "Gravity segregation.", "Drives"],
      ],
    },
    "Material balance": {
      lesson: [
        { id: "mbe", type: "text", heading: "Material balance", body: "Underground withdrawal equals the expansion of oil, dissolved gas, gas cap, rock and connate water plus water influx. Havlena–Odeh write it as F = N(E_o + mE_g + E_fw) + W_e and look for straight lines." },
        { id: "und", type: "formula", label: "Undersaturated oil, no influx", expression: "N = N_pB_o/(B_oi c_e Δp),  c_e = (c_oS_o + c_wS_wc + c_f)/(1 − S_wc)" },
        { id: "gas", type: "formula", label: "Volumetric gas and solution-gas oil", expression: "p/z = (p_i/z_i)(1 − G_p/G);  F = N_p[B_t + (R_p − R_si)B_g] = N(B_t − B_ti)" },
      ],
      mcqs: [
        ["EASY", "The material balance equation is a", ["volume balance of withdrawals and expansions", "momentum balance", "heat balance", "rate equation"], "A", "Tank model.", "MBE"],
        ["EASY", "For a volumetric gas reservoir, p/z versus cumulative gas is", ["a straight line", "exponential", "constant", "a parabola"], "A", "Depletion.", "Gas MBE"],
        ["MEDIUM", "p/z falls from 5000 to 4000 psia after 20 Bcf, so G is", ["100 Bcf", "80 Bcf", "20 Bcf", "25 Bcf"], "A", "20/(1 − 0.8).", "Gas MBE"],
        ["MEDIUM", "At p/z = 3000 psia, cumulative production is", ["40 Bcf", "60 Bcf", "30 Bcf", "50 Bcf"], "A", "100 × 0.4.", "Gas MBE"],
        ["HARD", "N_p = 1 MMSTB, B_o = 1.26, B_oi = 1.25, c_e = 22 × 10⁻⁶ /psi and Δp = 1000 psi give N of about", ["45.8 MMSTB", "4.6 MMSTB", "458 MMSTB", "22 MMSTB"], "A", "1.26/(1.25 × 0.022).", "Undersaturated"],
        ["HARD", "N_p = 2 MMSTB, B_t = 1.40, R_p = 800, R_si = 600 scf/STB, B_g = 0.001 bbl/scf and B_ti = 1.25 give N of about", ["21.3 MMSTB", "18.7 MMSTB", "3.2 MMSTB", "10.7 MMSTB"], "A", "3.2 × 10⁶/0.15.", "Solution gas"],
      ],
    },
    "Reserve estimation and decline curve analysis": {
      lesson: [
        { id: "meth", type: "text", heading: "Methods", body: "Analogy and volumetrics early in field life; material balance once pressure data exist; decline curves for producing wells; simulation for full studies." },
        { id: "arps", type: "formula", label: "Arps decline", expression: "q = q_i/(1 + bD_it)^(1/b);  exponential (b = 0): q = q_ie^(−Dt), N_p = (q_i − q)/D;  harmonic (b = 1): N_p = (q_i/D) ln(q_i/q)" },
      ],
      mcqs: [
        ["EASY", "Exponential decline has an Arps exponent of", ["b = 0", "b = 1", "b = 0.5", "b = 2"], "A", "Constant decline rate.", "Arps"],
        ["EASY", "Harmonic decline has", ["b = 1", "b = 0", "b = 0.5", "b = −1"], "A", "Arps.", "Arps"],
        ["MEDIUM", "q_i = 1000 STB/d with exponential decline D = 0.1 per year gives, after 5 years,", ["607 STB/d", "500 STB/d", "667 STB/d", "950 STB/d"], "A", "1000e^(−0.5).", "Exponential"],
        ["MEDIUM", "That well reaches an economic limit of 50 STB/d after about", ["30 years", "20 years", "10 years", "50 years"], "A", "ln 20/0.1.", "Exponential"],
        ["HARD", "Cumulative oil in those first 5 years is about", ["1.44 MMSTB", "1.83 MMSTB", "3.47 MMSTB", "0.39 MMSTB"], "A", "(1000 − 607)/0.1 × 365.", "Exponential"],
        ["HARD", "With b = 0.5 and the same q_i and D, the rate after 5 years is", ["640 STB/d", "607 STB/d", "667 STB/d", "800 STB/d"], "A", "1000/1.25².", "Hyperbolic"],
      ],
    },
    "Field development and reservoir management": {
      lesson: [
        { id: "txt", type: "text", heading: "Development and management", body: "After appraisal, the field development plan sets well count, spacing and patterns, facilities, injection and export, and phases them over time. Reservoir management is integrated, multidisciplinary and continuous: surveillance (rates, pressures, water cut, logs) feeds model updates and decisions to maximise economic recovery." },
        { id: "econ", type: "formula", label: "Economics", expression: "NPV = −capex + Σ CF_t/(1 + i)^t;  IRR: NPV = 0;  payback: cumulative cash flow = 0" },
      ],
      mcqs: [
        ["EASY", "Reservoir management is best described as", ["integrated, multidisciplinary and continuous", "a one-time study", "drilling only", "accounting only"], "A", "Team approach.", "Management"],
        ["EASY", "Typical surveillance data include", ["rates, pressures and water cut", "rig day rates only", "share prices", "weather only"], "A", "Reservoir response.", "Surveillance"],
        ["MEDIUM", "A 3200-acre field developed at 80-acre spacing needs about", ["40 wells", "80 wells", "25 wells", "400 wells"], "A", "3200/80.", "Well count"],
        ["MEDIUM", "A $100 M project returning $40 M a year pays back in", ["2.5 years", "4 years", "1.6 years", "2 years"], "A", "100/40.", "Payback"],
        ["HARD", "At 10% discount over 4 years, its NPV is about", ["$26.8 M", "$60 M", "$14 M", "$40 M"], "A", "40 × 3.170 − 100.", "NPV"],
        ["HARD", "Its internal rate of return is about", ["21.9%", "10%", "40%", "15%"], "A", "NPV = 0.", "IRR"],
      ],
    },
    "Reservoir geomechanics and hydraulic fracturing": {
      lesson: [
        { id: "str", type: "formula", label: "In-situ stresses (uniaxial strain, Biot α)", expression: "σ_v ≈ ∫ρg dz (≈ 1 psi/ft);  σ_h = [ν/(1 − ν)](σ_v − αp) + αp;  σ′ = σ − αp" },
        { id: "bd", type: "formula", label: "Breakdown (Kirsch, vertical well)", expression: "P_b = 3σ_h − σ_H − p + T" },
        { id: "frac", type: "text", heading: "Hydraulic fractures", body: "Fractures open against the minimum stress, so they grow perpendicular to σ_min (vertical fractures in most deep wells). Proppant keeps them open; PKN and KGD models size them. Dimensionless conductivity F_CD = k_f w/(k x_f) measures how well the fracture carries flow." },
      ],
      mcqs: [
        ["EASY", "A hydraulic fracture propagates", ["perpendicular to the minimum principal stress", "parallel to the minimum stress", "horizontally always", "along the wellbore only"], "A", "Opens against σ_min.", "Fractures"],
        ["EASY", "The overburden gradient is typically about", ["1 psi/ft", "0.433 psi/ft", "0.1 psi/ft", "2 psi/ft"], "A", "Rock density ≈ 2.3 g/cm³.", "Stresses"],
        ["MEDIUM", "σ_v = 10 000 psi, p = 4650 psi, α = 1 and ν = 0.25 give σ_h of about", ["6430 psi", "5350 psi", "3330 psi", "7500 psi"], "A", "5350/3 + 4650.", "Stresses"],
        ["MEDIUM", "At 10 000 ft, that is a fracture gradient of about", ["0.64 psi/ft", "0.47 psi/ft", "1 psi/ft", "0.54 psi/ft"], "A", "6433/10 000.", "Fracture gradient"],
        ["HARD", "With σ_H = 7000 psi and T = 500 psi, the breakdown pressure is about", ["8150 psi", "6430 psi", "9800 psi", "7150 psi"], "A", "3 × 6433 − 7000 − 4650 + 500.", "Breakdown"],
        ["HARD", "k_f = 100 000 mD, w = 0.01 ft, k = 1 mD and x_f = 500 ft give F_CD of", ["2", "20", "0.2", "200"], "A", "1000/500.", "Conductivity"],
      ],
    },
  },

  "Reservoir Simulation": {
    "Mathematical models and finite-difference discretisation": {
      lesson: [
        { id: "pde", type: "formula", label: "Diffusivity equation (slightly compressible, 1D)", expression: "∂²p/∂x² = (1/η)∂p/∂t,  η = k/(φμc_t)" },
        { id: "fd", type: "formula", label: "Finite differences", expression: "central: (p_{i+1} − 2p_i + p_{i−1})/Δx² (error O(Δx²));  explicit stable if ηΔt/Δx² ≤ ½" },
        { id: "sch", type: "text", heading: "Schemes", body: "Explicit schemes are simple but conditionally stable; fully implicit schemes are unconditionally stable. IMPES solves pressure implicitly and saturation explicitly." },
      ],
      mcqs: [
        ["EASY", "A fully implicit finite-difference scheme is", ["unconditionally stable", "conditionally stable", "always unstable", "explicit"], "A", "Large time steps allowed.", "Schemes"],
        ["EASY", "IMPES stands for", ["implicit pressure, explicit saturation", "implicit pressure, explicit stress", "iterative mass, explicit saturation", "isothermal pressure equation solver"], "A", "Sequential method.", "Schemes"],
        ["MEDIUM", "k = 10⁻¹³ m², φ = 0.2, μ = 10⁻³ Pa·s and c_t = 10⁻⁹ Pa⁻¹ give a diffusivity of", ["0.5 m²/s", "5 m²/s", "0.05 m²/s", "2 m²/s"], "A", "10⁻¹³/(2 × 10⁻¹³).", "Diffusivity"],
        ["MEDIUM", "With Δx = 10 m, the largest stable explicit time step is", ["100 s", "200 s", "50 s", "10 s"], "A", "Δx²/(2η).", "Stability"],
        ["HARD", "Neighbours at 100 and a cell at 110 with ηΔt/Δx² = 0.25 give, after one explicit step,", ["105", "100", "110", "102.5"], "A", "110 + 0.25(100 − 220 + 100).", "Explicit step"],
        ["HARD", "The truncation error of the central second difference is", ["O(Δx²)", "O(Δx)", "O(Δx³)", "O(1)"], "A", "Taylor series.", "Accuracy"],
      ],
    },
    "Grids, black-oil simulation and history matching": {
      lesson: [
        { id: "grid", type: "text", heading: "Grids", body: "Cartesian (block-centred or point-distributed), radial (logarithmic spacing near a well, r_{i+1}/r_i = (r_e/r_w)^(1/N)), corner-point grids for faults, and local grid refinement." },
        { id: "bo", type: "text", heading: "Black-oil model", body: "Three phases and three components (oil, gas, water), with gas dissolving in oil through R_s and PVT given as tables against pressure. Volatile oils and condensates need compositional models. A black-oil cell has about three unknowns (pressure and two saturations)." },
        { id: "hm", type: "text", heading: "History matching", body: "Adjust uncertain inputs (permeability, aquifer strength, relative permeability) until the model reproduces observed pressure, water cut and GOR, then forecast. Matches are non-unique, so several matched models are often kept." },
      ],
      mcqs: [
        ["EASY", "Radial grids near a well use", ["logarithmic spacing", "uniform spacing", "random spacing", "a single block"], "A", "Pressure varies as ln r.", "Grids"],
        ["EASY", "A black-oil model handles gas dissolving in oil through", ["the solution gas–oil ratio R_s", "an equation of state for every component", "no gas", "temperature only"], "A", "PVT tables.", "Black oil"],
        ["MEDIUM", "r_e = 1000 ft, r_w = 0.5 ft and 10 radial cells give a spacing ratio of about", ["2.14", "10", "1.5", "200"], "A", "2000^0.1.", "Grids"],
        ["MEDIUM", "A 100 × 100 × 20 grid has", ["200 000 cells", "20 000 cells", "2 000 000 cells", "120 cells"], "A", "Product.", "Grids"],
        ["HARD", "A black-oil model on that grid solves about", ["600 000 unknowns", "200 000 unknowns", "60 000 unknowns", "3 unknowns"], "A", "Three per cell.", "Black oil"],
        ["HARD", "A key limitation of history matching is that the match is", ["non-unique", "always unique", "independent of data", "exact for forecasting"], "A", "Many models fit.", "History matching"],
      ],
    },
  },

  "Pressure Transient Analysis": {
    "Diffusivity equation and the line-source solution": {
      lesson: [
        { id: "pde", type: "formula", label: "Radial diffusivity equation (field units)", expression: "∂²p/∂r² + (1/r)∂p/∂r = [φμc_t/(0.0002637k)]∂p/∂t" },
        { id: "ls", type: "formula", label: "Line-source solution and its log form", expression: "p = p_i + 70.6(qBμ/kh) Ei(−948φμc_tr²/(kt));  for x < 0.01: −Ei(−x) ≈ −ln x − 0.5772" },
        { id: "ass", type: "text", heading: "Assumptions", body: "Homogeneous isotropic reservoir of uniform thickness, slightly compressible fluid of constant viscosity, small pressure gradients, and Darcy flow." },
      ],
      mcqs: [
        ["EASY", "The diffusivity equation combines", ["continuity, Darcy's law and an equation of state", "Bernoulli and Darcy", "energy and momentum only", "Archie and Darcy"], "A", "Mass balance with flow law.", "Derivation"],
        ["EASY", "The log approximation to the Ei function is valid when its argument is", ["below about 0.01", "above 10", "exactly 1", "negative"], "A", "Small x.", "Approximation"],
        ["MEDIUM", "q = 500 STB/d, B = 1.2, μ = 1 cP, k = 50 mD and h = 30 ft give a coefficient 70.6qBμ/kh of about", ["28.2 psi", "56.5 psi", "65 psi", "14.1 psi"], "A", "42 360/1500.", "Line source"],
        ["MEDIUM", "With φ = 0.2, c_t = 10⁻⁵, r_w = 0.3 ft and t = 10 h, the drawdown at the well is about", ["404 psi", "28 psi", "200 psi", "808 psi"], "A", "28.2 × E₁(3.4 × 10⁻⁷) = 28.2 × 14.3.", "Line source"],
        ["HARD", "The Ei argument at r = 500 ft and 10 h is about", ["0.95", "0.095", "9.5", "3.4 × 10⁻⁷"], "A", "948 × 2 × 10⁻⁶ × 250 000/500.", "Line source"],
        ["HARD", "The pressure drop there is about", ["6.8 psi", "28 psi", "0.7 psi", "404 psi"], "A", "28.2 × E₁(0.948) = 28.2 × 0.24.", "Line source"],
      ],
    },
    "Radius of investigation and superposition": {
      lesson: [
        { id: "ri", type: "formula", label: "Radius of investigation", expression: "r_i = √(kt/(948φμc_t)) ft" },
        { id: "sup", type: "text", heading: "Superposition", body: "Because the diffusivity equation is linear, solutions add. In time, rate changes become a sum of step responses (the basis of buildup analysis). In space, image wells model boundaries: a sealing fault at distance L is an image producer at 2L, which doubles the semilog slope at late time." },
      ],
      mcqs: [
        ["EASY", "Superposition is valid because the diffusivity equation is", ["linear", "nonlinear", "hyperbolic", "algebraic"], "A", "Sum of solutions.", "Superposition"],
        ["EASY", "A sealing fault near a well is modelled by", ["an image well across the fault", "a constant-pressure line", "a larger skin", "a horizontal well"], "A", "Method of images.", "Boundaries"],
        ["MEDIUM", "k = 50 mD, φμc_t = 2 × 10⁻⁶ and t = 10 h give a radius of investigation of about", ["514 ft", "163 ft", "5140 ft", "1030 ft"], "A", "√(500/(948 × 2 × 10⁻⁶)).", "Radius of investigation"],
        ["MEDIUM", "Reaching 1000 ft takes about", ["38 h", "19 h", "10 h", "76 h"], "A", "948 × 2 × 10⁻⁶ × 10⁶/50.", "Radius of investigation"],
        ["HARD", "Testing four times longer extends the radius of investigation by a factor of", ["2", "4", "16", "1.41"], "A", "r_i ∝ √t.", "Radius of investigation"],
        ["HARD", "A sealing fault at distance L corresponds to an image well at distance", ["2L from the real well", "L", "L/2", "4L"], "A", "Mirror image.", "Boundaries"],
      ],
    },
    "Drawdown test analysis": {
      lesson: [
        { id: "sl", type: "formula", label: "Infinite-acting radial flow (semilog)", expression: "p_wf = p_i − m[log t + log(k/(φμc_t r_w²)) − 3.23 + 0.87s],  m = 162.6qBμ/(kh)" },
        { id: "skin", type: "formula", label: "Skin and its pressure drop", expression: "s = 1.151[(p_i − p_1h)/m − log(k/(φμc_t r_w²)) + 3.23];  Δp_skin = 0.869ms" },
        { id: "rlt", type: "formula", label: "Reservoir limit test (pseudo-steady state)", expression: "dp/dt = −0.234qB/(φc_t hA)  (A in ft²)" },
      ],
      mcqs: [
        ["EASY", "During infinite-acting radial flow, p_wf plotted against log t is", ["a straight line", "a parabola", "constant", "exponential"], "A", "Semilog straight line.", "Semilog"],
        ["EASY", "A positive skin factor indicates", ["near-wellbore damage", "stimulation", "infinite permeability", "a fracture"], "A", "Extra pressure drop.", "Skin"],
        ["MEDIUM", "q = 500 STB/d, B = 1.2, μ = 1 cP, h = 30 ft and m = 20 psi/cycle give k of about", ["163 mD", "81 mD", "325 mD", "16 mD"], "A", "162.6 × 600/(20 × 30).", "Permeability"],
        ["MEDIUM", "With p_i = 3000, p_1h = 2850 psi, φ = 0.2, c_t = 10⁻⁵ and r_w = 0.3 ft, the skin is about", ["2.0", "7.5", "−2.0", "5.0"], "A", "1.151(7.5 − 8.96 + 3.23).", "Skin"],
        ["HARD", "The pressure drop due to that skin is about", ["35 psi", "150 psi", "17 psi", "70 psi"], "A", "0.869 × 20 × 2.04.", "Skin"],
        ["HARD", "A late-time decline of 0.5 psi/h in the same well indicates a drainage area of about", ["107 acres", "47 acres", "4.7 acres", "1070 acres"], "A", "0.234 × 600/(0.2 × 10⁻⁵ × 30 × 0.5) ft².", "Reservoir limits"],
      ],
    },
    "Buildup tests and the Horner plot": {
      lesson: [
        { id: "horner", type: "formula", label: "Horner equation", expression: "p_ws = p_i − m log[(t_p + Δt)/Δt];  extrapolating to a Horner ratio of 1 gives p*" },
        { id: "skin", type: "formula", label: "Skin from a buildup", expression: "s = 1.151[(p_1h − p_wf(Δt = 0))/m − log(k/(φμc_t r_w²)) + 3.23];  flow efficiency FE = (p̄ − p_wf − Δp_s)/(p̄ − p_wf)" },
        { id: "mdh", type: "text", heading: "Practice", body: "The well flows for time t_p and is shut in. For long t_p the simpler MDH plot (p_ws against log Δt) is used. p* equals p_i in a new infinite-acting reservoir and leads to average pressure in a bounded one." },
      ],
      mcqs: [
        ["EASY", "A Horner plot graphs shut-in pressure against", ["log[(t_p + Δt)/Δt]", "Δt", "√Δt", "1/Δt"], "A", "Superposition time.", "Horner"],
        ["EASY", "Extrapolating the Horner line to a ratio of 1 gives", ["p*", "p_wf", "the skin", "the wellbore storage coefficient"], "A", "Infinite shut-in time.", "Horner"],
        ["MEDIUM", "q = 400 STB/d, B = 1.25, μ = 0.8 cP, h = 40 ft and m = 25 psi/cycle give k of about", ["65 mD", "130 mD", "33 mD", "6.5 mD"], "A", "65 040/1000.", "Permeability"],
        ["MEDIUM", "With p* = 2500 psi and t_p = 100 h, the shut-in pressure at Δt = 10 h is about", ["2474 psi", "2500 psi", "2450 psi", "2425 psi"], "A", "2500 − 25 log 11.", "Horner"],
        ["HARD", "p_1h = 2300 psi, p_wf = 1950 psi, φ = 0.2, c_t = 1.2 × 10⁻⁵ and r_w = 0.3 ft give a skin of about", ["10", "14", "5", "−3"], "A", "1.151(14 − 8.58 + 3.23).", "Skin"],
        ["HARD", "With p̄ ≈ 2500 psi, the flow efficiency is about", ["0.61", "0.39", "0.86", "1"], "A", "(550 − 216)/550.", "Flow efficiency"],
      ],
    },
    "Pressure derivative and type curves": {
      lesson: [
        { id: "der", type: "formula", label: "Bourdet derivative", expression: "Δp′ = dΔp/d(ln Δt);  radial flow: Δp′ = m/2.303 = 70.6qBμ/(kh)" },
        { id: "sig", type: "table", caption: "Log–log signatures", headers: ["Regime", "Derivative"], rows: [["Wellbore storage", "Unit slope (with Δp)"], ["Radial flow", "Flat"], ["Linear flow (fracture, channel)", "Half slope"], ["Bilinear flow", "Quarter slope"], ["Sealing fault", "Flat level doubles"], ["Closed boundary (PSS, drawdown)", "Late unit slope"], ["Constant-pressure boundary", "Derivative falls"]] },
        { id: "tc", type: "text", heading: "Type curves", body: "Measured Δp and Δp′ are matched on log–log scales to dimensionless curves (e.g. Gringarten–Bourdet with C_De^(2s)). The pressure match gives kh and the time match gives C." },
      ],
      mcqs: [
        ["EASY", "Infinite-acting radial flow shows a derivative that is", ["flat", "unit slope", "half slope", "falling"], "A", "Constant semilog slope.", "Signatures"],
        ["EASY", "Pure wellbore storage appears on log–log axes as", ["a unit slope", "a half slope", "a flat line", "a quarter slope"], "A", "Δp ∝ Δt.", "Signatures"],
        ["MEDIUM", "A flat derivative of 30 psi with q = 500 STB/d, B = 1.2, μ = 1 cP and h = 30 ft gives k of about", ["47 mD", "94 mD", "24 mD", "141 mD"], "A", "70.6 × 600/(30 × 30).", "Permeability"],
        ["MEDIUM", "Linear flow to a fracture shows a derivative slope of", ["½", "1", "¼", "0"], "A", "Δp ∝ √t.", "Signatures"],
        ["HARD", "After a single sealing fault is felt, the derivative level becomes", ["60 psi", "30 psi", "15 psi", "120 psi"], "A", "Doubles.", "Boundaries"],
        ["HARD", "A constant-pressure boundary (e.g. gas cap or strong aquifer) makes the derivative", ["fall", "rise with unit slope", "stay flat", "double"], "A", "Pressure support.", "Boundaries"],
      ],
    },
    "Wellbore storage and skin": {
      lesson: [
        { id: "c", type: "formula", label: "Wellbore storage", expression: "C = V_w c_w (fluid-filled) or 144A_u/(5.615ρ) (rising level) bbl/psi;  early: Δp = qBΔt/(24C);  C_D = 0.8936C/(φc_t h r_w²)" },
        { id: "end", type: "formula", label: "End of storage effects (approx.)", expression: "t ≈ (200 000 + 12 000s)Cμ/(kh) h" },
        { id: "skin", type: "formula", label: "Skin", expression: "Hawkins: s = (k/k_s − 1) ln(r_s/r_w);  effective radius r_w′ = r_w e^(−s)" },
      ],
      mcqs: [
        ["EASY", "During wellbore-storage-dominated flow, log Δp against log Δt has a slope of", ["1", "0.5", "0", "2"], "A", "Unit slope.", "Storage"],
        ["EASY", "A negative skin indicates", ["stimulation", "damage", "wellbore storage", "a sealing fault"], "A", "Lower near-well resistance.", "Skin"],
        ["MEDIUM", "200 bbl of fluid with c_w = 10⁻⁵ /psi gives C of", ["0.002 bbl/psi", "0.02 bbl/psi", "0.0002 bbl/psi", "2 bbl/psi"], "A", "200 × 10⁻⁵.", "Storage"],
        ["MEDIUM", "With qB = 600 bbl/d, the pressure change at 0.1 h is about", ["1250 psi", "125 psi", "12.5 psi", "2500 psi"], "A", "600 × 0.1/(24 × 0.002).", "Storage"],
        ["HARD", "With s = 5, μ = 1 cP and kh = 1500 mD·ft, storage effects end at about", ["0.35 h", "3.5 h", "0.035 h", "35 h"], "A", "260 000 × 0.002/1500.", "End of storage"],
        ["HARD", "k/k_s = 5 out to 3 ft around a 0.3 ft well gives a skin of about", ["9.2", "4.6", "11.5", "2.3"], "A", "4 ln 10.", "Hawkins"],
      ],
    },
    "Drill stem and inflow testing": {
      lesson: [
        { id: "dst", type: "text", heading: "Drill stem tests", body: "A temporary completion on the drill string, with packers isolating the zone and downhole gauges. The usual sequence is a short initial flow, an initial shut-in (near-static pressure), a longer final flow and a final shut-in analysed like a buildup. Recovered fluids are measured in the pipe." },
        { id: "inflow", type: "text", heading: "Inflow (negative) tests", body: "Hydrostatic pressure is reduced, for example by displacing to a lighter fluid, to check that a barrier such as a liner top or cement plug holds against flow from the formation." },
        { id: "cap", type: "formula", label: "Pipe capacity", expression: "bbl/ft = ID²/1029.4" },
      ],
      mcqs: [
        ["EASY", "A drill stem test uses", ["the drill string with packers as a temporary completion", "permanent production tubing only", "wireline logs only", "a cement plug"], "A", "Early well test.", "DST"],
        ["EASY", "An inflow test checks", ["barrier integrity by reducing pressure on it", "permeability", "mud weight", "bit wear"], "A", "Negative test.", "Inflow test"],
        ["MEDIUM", "Drill pipe with a 3.826 in ID holds about", ["0.0142 bbl/ft", "0.142 bbl/ft", "0.0037 bbl/ft", "0.0284 bbl/ft"], "A", "3.826²/1029.4.", "Capacity"],
        ["MEDIUM", "Recovering 1500 ft of oil in that pipe during a 1 h flow is a rate of about", ["512 bbl/d", "21 bbl/d", "1024 bbl/d", "256 bbl/d"], "A", "21.3 bbl × 24.", "DST"],
        ["HARD", "Displacing 12 ppg mud to 6.8 ppg base oil above a liner top at 10 000 ft TVD reduces pressure on it by about", ["2700 psi", "5200 psi", "1300 psi", "6240 psi"], "A", "0.052 × 5.2 × 10 000.", "Inflow test"],
        ["HARD", "The initial shut-in period of a DST mainly measures", ["near-initial reservoir pressure", "skin", "wellbore storage only", "fluid density"], "A", "Little depletion yet.", "DST"],
      ],
    },
    "Gas well testing": {
      lesson: [
        { id: "mp", type: "formula", label: "Pseudo-pressure", expression: "m(p) = 2∫ p/(μz) dp  (≈ p²/(μz) at low p; ∝ p at high p)" },
        { id: "nd", type: "formula", label: "Non-Darcy skin", expression: "s′ = s + Dq" },
        { id: "deliv", type: "formula", label: "Back-pressure deliverability", expression: "q = C(p̄² − p_wf²)ⁿ, 0.5 ≤ n ≤ 1;  AOF = q at p_wf = 0" },
        { id: "tests", type: "text", heading: "Tests", body: "Flow-after-flow, isochronal and modified isochronal tests give the deliverability curve; isochronal tests suit tight gas, where stabilisation is slow." },
      ],
      mcqs: [
        ["EASY", "Gas pseudo-pressure is used because", ["gas viscosity and z vary with pressure", "gas is incompressible", "Darcy's law fails", "gas has no viscosity"], "A", "Linearises the equation.", "Pseudo-pressure"],
        ["EASY", "Absolute open-flow potential is the rate at", ["zero flowing bottomhole pressure", "reservoir pressure", "the bubble point", "zero rate"], "A", "Theoretical maximum.", "Deliverability"],
        ["MEDIUM", "Rates of 1000 and 2000 Mscf/d at Δ(p²) = 10⁶ and 2.5 × 10⁶ psi² give n of about", ["0.76", "1", "0.5", "1.32"], "A", "log 2/log 2.5.", "Deliverability"],
        ["MEDIUM", "s = 2 and D = 0.001 (Mscf/d)⁻¹ at 3000 Mscf/d give an apparent skin of", ["5", "2", "3", "3002"], "A", "2 + 3.", "Non-Darcy"],
        ["HARD", "With p̄ = 3000 psia, the AOF is about", ["5270 Mscf/d", "9000 Mscf/d", "3000 Mscf/d", "2100 Mscf/d"], "A", "0.0289 × (9 × 10⁶)^0.756.", "AOF"],
        ["HARD", "Fully turbulent flow gives a deliverability exponent of", ["0.5", "1", "0", "2"], "A", "Laminar n = 1.", "Deliverability"],
      ],
    },
    "Interference and pulse testing": {
      lesson: [
        { id: "int", type: "text", heading: "Multiple-well tests", body: "An active well changes rate and observation wells record the response. Interference tests use a long rate change; pulse tests use short alternating pulses and analyse time lag and amplitude. They test communication and give k and φc_t between wells (and anisotropy with several observers)." },
        { id: "ei", type: "formula", label: "Observation-well response", expression: "Δp = 70.6(qBμ/kh) E₁(948φμc_tr²/(kt))" },
      ],
      mcqs: [
        ["EASY", "Interference tests mainly reveal", ["inter-well communication and φc_t", "skin of the active well only", "bit performance", "mud weight"], "A", "Response away from the active well.", "Purpose"],
        ["EASY", "Pulse tests analyse", ["time lag and amplitude of pressure pulses", "Horner slope only", "drill-pipe recovery", "gas composition"], "A", "Alternating rates.", "Pulse"],
        ["MEDIUM", "At 500 ft and 100 h with k = 50 mD and φμc_t = 2 × 10⁻⁶, the E₁ argument is", ["0.095", "0.95", "9.5", "0.0095"], "A", "948 × 2 × 10⁻⁶ × 250 000/5000.", "Line source"],
        ["MEDIUM", "With a coefficient of 28.2 psi, the observation-well drop is about", ["53 psi", "28 psi", "6.8 psi", "106 psi"], "A", "28.2 × E₁(0.095) = 28.2 × 1.87.", "Line source"],
        ["HARD", "The same observation well at 25 h shows a drop of about", ["21 psi", "53 psi", "7 psi", "14 psi"], "A", "28.2 × E₁(0.379).", "Line source"],
        ["HARD", "Permeability anisotropy is found from interference tests using", ["several observation wells in different directions", "one well only", "a single buildup", "core porosity"], "A", "Directional response.", "Anisotropy"],
      ],
    },
    "Injection well and multilayer testing": {
      lesson: [
        { id: "inj", type: "text", heading: "Injection wells", body: "An injectivity test is analysed like a drawdown with negative rate and a falloff test like a buildup. A step-rate test finds the fracture pressure where the slope of BHP against rate drops. The Hall plot (∫(p_w − p_e)dt against cumulative injection) shows changing injectivity: a steeper slope means plugging, a flatter one fracturing or stimulation." },
        { id: "hall", type: "formula", label: "Hall-plot slope", expression: "slope = 141.2μB ln(r_e/r_w)/(kh) psi·d/bbl" },
        { id: "ml", type: "text", heading: "Multilayer reservoirs", body: "Commingled layers with or without crossflow respond with total kh; production logs or layer tests split the flow. Layer share of flow ≈ kᵢhᵢ/Σkh." },
      ],
      mcqs: [
        ["EASY", "A falloff test in an injector is analysed like a", ["buildup test", "drawdown test", "DST initial flow", "interference test"], "A", "Shut-in after injection.", "Injection"],
        ["EASY", "A step-rate test is used to find", ["the formation fracture pressure", "the skin only", "the oil viscosity", "the bubble point"], "A", "Slope change.", "Step-rate"],
        ["MEDIUM", "Below fracturing p = 3500 + 0.5q and above it p = 4300 + 0.1q. The fracture pressure is", ["4500 psi", "4300 psi", "4800 psi", "3500 psi"], "A", "Intersection at q = 2000 bbl/d.", "Step-rate"],
        ["MEDIUM", "Layers of 50 mD × 30 ft and 200 mD × 20 ft send to the second layer about", ["73% of the flow", "40%", "50%", "27%"], "A", "4000/5500.", "Multilayer"],
        ["HARD", "μ = 0.5 cP, B = 1, ln(r_e/r_w) = 7.6 and kh = 5500 mD·ft give a Hall slope of about", ["0.098 psi·d/bbl", "0.98 psi·d/bbl", "0.0098 psi·d/bbl", "9.8 psi·d/bbl"], "A", "141.2 × 0.5 × 7.6/5500.", "Hall plot"],
        ["HARD", "A Hall-plot slope that increases with time indicates", ["plugging or damage near the injector", "fracturing", "better injectivity", "no change"], "A", "More pressure per barrel.", "Hall plot"],
      ],
    },
  },
};
