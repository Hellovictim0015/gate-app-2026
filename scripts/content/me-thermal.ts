// ME · Fluid Mechanics and Thermal Sciences, part 2: Thermodynamics and its applications (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const ME_THERMAL: Record<string, Record<string, TopicContent>> = {
  Thermodynamics: {
    "Thermodynamic systems and processes": {
      lesson: [
        { id: "sys", type: "table", caption: "Systems", headers: ["System", "Mass crosses?", "Energy crosses?"], rows: [["Closed", "No", "Yes"], ["Open (control volume)", "Yes", "Yes"], ["Isolated", "No", "No"]] },
        { id: "props", type: "text", heading: "Properties", body: "Intensive properties (p, T, density) don't depend on size; extensive ones (V, U, mass) do. A quasi-static process passes through equilibrium states and can be drawn on a p–V diagram." },
        { id: "work", type: "table", caption: "Boundary work for an ideal gas", headers: ["Process", "W"], rows: [["Constant volume", "0"], ["Constant pressure", "p(V₂ − V₁)"], ["Isothermal", "p₁V₁ ln(V₂/V₁)"], ["Polytropic pVⁿ = C", "(p₁V₁ − p₂V₂)/(n − 1)"], ["Reversible adiabatic", "Polytropic with n = γ"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Air at 100 kPa, 1 m³ expands isothermally to 2 m³. Find the work.", steps: ["100 × 1 × ln 2."], answer: "≈ 69.3 kJ" },
      ],
      mcqs: [
        ["EASY", "An isolated system exchanges", ["neither mass nor energy", "only energy", "only mass", "both mass and energy"], "A", "Definition.", "Systems"],
        ["EASY", "Which is an intensive property?", ["Temperature", "Volume", "Internal energy", "Mass"], "A", "Independent of system size.", "Properties"],
        ["MEDIUM", "The work done in a polytropic process pVⁿ = C is", ["(p₁V₁ − p₂V₂)/(n − 1)", "p₁V₁ ln(V₂/V₁)", "p(V₂ − V₁)", "zero"], "A", "∫p dV.", "Work"],
        ["MEDIUM", "An ideal gas at 100 kPa expands isothermally from 1 m³ to 2 m³. The work done is about", ["69.3 kJ", "100 kJ", "50 kJ", "138.6 kJ"], "A", "p₁V₁ ln 2.", "Work"],
        ["HARD", "A reversible adiabatic process of an ideal gas is a polytropic process with n equal to", ["γ", "1", "0", "∞"], "A", "pV^γ = C.", "Processes"],
        ["HARD", "The boundary work in a constant-volume process is", ["zero", "pΔV", "mRΔT", "mcvΔT"], "A", "No volume change.", "Work"],
      ],
    },
    "Properties of pure substances": {
      lesson: [
        { id: "phase", type: "text", heading: "Phases and key points", body: "At the triple point (water: 0.01 °C, 0.611 kPa) solid, liquid and vapour coexist. At the critical point (water: 22.06 MPa, 374 °C) liquid and vapour become indistinguishable and h_fg = 0." },
        { id: "mix", type: "formula", label: "Wet mixture of quality x", expression: "y = y_f + x (y_g − y_f) for y = v, u, h, s;  h = h_f + x h_fg", note: "x = mass of vapour / total mass." },
        { id: "regions", type: "table", caption: "Regions", headers: ["Region", "How to find properties"], rows: [["Compressed liquid", "≈ saturated liquid at the same T"], ["Wet (saturated mixture)", "Saturation table with quality x"], ["Superheated vapour", "Superheated table at p and T"]] },
        { id: "ex", type: "example", title: "Quality from volume", question: "v_f = 0.001, v_g = 0.2, v = 0.1 m³/kg. Find x.", steps: ["x = (0.1 − 0.001)/(0.2 − 0.001)."], answer: "≈ 0.5" },
      ],
      mcqs: [
        ["EASY", "The dryness fraction of wet steam is", ["mass of vapour / total mass", "mass of liquid / total mass", "v / v_g", "h / h_g"], "A", "Definition.", "Quality"],
        ["EASY", "At the critical point, the latent heat h_fg is", ["zero", "maximum", "equal to h_g", "negative"], "A", "Liquid and vapour become identical.", "Critical point"],
        ["MEDIUM", "h_f = 500 kJ/kg, h_fg = 2200 kJ/kg and x = 0.9. The enthalpy is", ["2480 kJ/kg", "2700 kJ/kg", "1980 kJ/kg", "2200 kJ/kg"], "A", "500 + 0.9 × 2200.", "Wet mixtures"],
        ["MEDIUM", "The triple point temperature of water is", ["0.01 °C", "0 °C", "100 °C", "374 °C"], "A", "A standard value.", "Triple point"],
        ["HARD", "v_f = 0.001, v_g = 0.2 and v = 0.1 m³/kg. The quality is about", ["0.5", "0.1", "0.9", "0.05"], "A", "0.099/0.199.", "Wet mixtures"],
        ["HARD", "The critical pressure of water is about", ["22.06 MPa", "10 MPa", "1 MPa", "100 MPa"], "A", "A standard value.", "Critical point"],
      ],
    },
    "Ideal and real gases": {
      lesson: [
        { id: "ideal", type: "formula", label: "Ideal gas", expression: "pv = RT,  R = R̄/M (air: 287 J/kg·K);  cp − cv = R,  γ = cp/cv" },
        { id: "real", type: "table", caption: "Real gases", headers: ["Idea", "Detail"], rows: [["Compressibility factor", "Z = pv/RT; 1 for an ideal gas"], ["van der Waals", "(p + a/v²)(v − b) = RT"], ["a", "Corrects for intermolecular attraction"], ["b", "Corrects for the volume of molecules"], ["Corresponding states", "Gases at the same reduced p and T have about the same Z"]] },
        { id: "ex", type: "example", title: "Worked example", question: "Density of air at 100 kPa and 300 K.", steps: ["ρ = p/RT = 100 000 / (287 × 300)."], answer: "≈ 1.16 kg/m³" },
      ],
      mcqs: [
        ["EASY", "The gas constant of air is about", ["287 J/kg·K", "8314 J/kg·K", "1005 J/kg·K", "718 J/kg·K"], "A", "8314/28.97.", "Ideal gas"],
        ["EASY", "For an ideal gas, cp − cv equals", ["R", "γ", "0", "cp/γ"], "A", "Mayer's relation.", "Ideal gas"],
        ["MEDIUM", "The compressibility factor of an ideal gas is", ["1", "0", "γ", "R"], "A", "pv = RT exactly.", "Real gases"],
        ["MEDIUM", "Air has cp = 1.005 kJ/kg·K and γ = 1.4. Its cv is about", ["0.718 kJ/kg·K", "1.407 kJ/kg·K", "0.287 kJ/kg·K", "0.5 kJ/kg·K"], "A", "1.005/1.4.", "Specific heats"],
        ["HARD", "In the van der Waals equation, the constant a accounts for", ["intermolecular attraction", "molecular volume", "temperature", "gravity"], "A", "b accounts for molecular volume.", "Real gases"],
        ["HARD", "The density of air at 100 kPa and 300 K is about", ["1.16 kg/m³", "0.86 kg/m³", "1.29 kg/m³", "11.6 kg/m³"], "A", "p/(RT).", "Ideal gas"],
      ],
    },
    "Zeroth and first laws": {
      lesson: [
        { id: "zero", type: "text", heading: "Zeroth law", body: "If two bodies are each in thermal equilibrium with a third, they are in equilibrium with each other. It is the basis of temperature measurement." },
        { id: "first", type: "table", caption: "First law", headers: ["Situation", "Statement"], rows: [["Closed system", "Q − W = ΔU"], ["Cycle", "∮δQ = ∮δW"], ["Steady flow (per kg)", "q − w = Δh + ΔV²/2 + gΔz"]] },
        { id: "devices", type: "table", caption: "Steady-flow devices", headers: ["Device", "Simplified energy equation"], rows: [["Turbine (adiabatic)", "w = h₁ − h₂"], ["Nozzle (adiabatic)", "V₂ = √(2(h₁ − h₂)) from rest"], ["Throttle valve", "h₁ = h₂"]] },
        { id: "ex", type: "example", title: "Worked example", question: "An adiabatic turbine: h₁ = 3000, h₂ = 2400 kJ/kg, ṁ = 2 kg/s. Find the power.", steps: ["2 × (3000 − 2400)."], answer: "1200 kW" },
      ],
      mcqs: [
        ["EASY", "The zeroth law of thermodynamics is the basis of", ["temperature measurement", "entropy", "energy conservation", "heat engines"], "A", "Thermal equilibrium is transitive.", "Zeroth law"],
        ["EASY", "For a cycle, the first law says", ["net heat = net work", "net heat = 0", "net work = 0", "ΔU > 0"], "A", "ΔU = 0 over a cycle.", "First law"],
        ["MEDIUM", "100 kJ of heat is added to a gas, which does 40 kJ of work. Its internal energy changes by", ["+60 kJ", "+140 kJ", "−60 kJ", "+40 kJ"], "A", "Q − W.", "First law"],
        ["MEDIUM", "Steam enters an adiabatic nozzle at negligible speed and drops 50 kJ/kg in enthalpy. Its exit velocity is about", ["316 m/s", "100 m/s", "50 m/s", "224 m/s"], "A", "√(2 × 50 000).", "Nozzles"],
        ["HARD", "In a throttling process,", ["enthalpy stays constant", "entropy stays constant", "temperature stays constant", "pressure rises"], "A", "No heat, no work, negligible KE change.", "Throttling"],
        ["HARD", "An adiabatic turbine has h₁ = 3000 kJ/kg, h₂ = 2400 kJ/kg and ṁ = 2 kg/s. Its power output is", ["1200 kW", "600 kW", "300 kW", "2400 kW"], "A", "ṁ(h₁ − h₂).", "Turbines"],
      ],
    },
    "Second law and entropy": {
      lesson: [
        { id: "stmts", type: "table", caption: "Statements", headers: ["Statement", "Says"], rows: [["Kelvin–Planck", "No engine can turn all the heat from one reservoir into work"], ["Clausius", "Heat cannot flow from cold to hot on its own"], ["Clausius inequality", "∮δQ/T ≤ 0"], ["Entropy principle", "Entropy of an isolated system never decreases"]] },
        { id: "carnot", type: "formula", label: "Carnot limits", expression: "η = 1 − T_L/T_H;  COP_R = T_L/(T_H − T_L);  COP_HP = T_H/(T_H − T_L)" },
        { id: "ds", type: "formula", label: "Entropy change of an ideal gas", expression: "Δs = cp ln(T₂/T₁) − R ln(p₂/p₁)" },
        { id: "ex", type: "example", title: "Is it possible?", question: "An engine takes 1000 kJ at 500 K, rejects heat at 300 K, and claims 600 kJ of work.", steps: ["Carnot limit: 1 − 300/500 = 40%, i.e. 400 kJ.", "600 kJ exceeds that."], answer: "Impossible" },
      ],
      mcqs: [
        ["EASY", "A Carnot engine works between 600 K and 300 K. Its efficiency is", ["50%", "100%", "33%", "67%"], "A", "1 − 300/600.", "Carnot"],
        ["EASY", "The entropy of an isolated system", ["never decreases", "always decreases", "stays constant always", "can do anything"], "A", "The increase-of-entropy principle.", "Entropy"],
        ["MEDIUM", "A Carnot refrigerator works between 250 K and 300 K. Its COP is", ["5", "6", "1.2", "0.83"], "A", "250/50.", "Carnot"],
        ["MEDIUM", "1000 kJ of heat is added reversibly at 500 K. The entropy change of the system is", ["2 kJ/K", "0.5 kJ/K", "500 kJ/K", "5 kJ/K"], "A", "Q/T.", "Entropy"],
        ["HARD", "An engine takes 1000 kJ at 500 K, rejects heat at 300 K and claims 600 kJ of work. It is", ["impossible", "possible and reversible", "possible and irreversible", "a heat pump"], "A", "The Carnot maximum is 400 kJ.", "Second law"],
        ["HARD", "Air (cp = 1.005 kJ/kg·K) is heated at constant pressure from 300 K to 600 K. Its entropy rises by about", ["0.697 kJ/kg·K", "1.005 kJ/kg·K", "0.301 kJ/kg·K", "0.199 kJ/kg·K"], "A", "cp ln 2.", "Entropy"],
      ],
    },
    "Analysis of closed and open systems": {
      lesson: [
        { id: "cv", type: "text", heading: "Control volumes", body: "For steady flow, mass in equals mass out and the steady-flow energy equation applies per kilogram. Pick the device, drop the negligible terms, and solve." },
        { id: "devices", type: "table", caption: "Common devices", headers: ["Device", "Energy balance"], rows: [["Compressor (adiabatic)", "w_in = h₂ − h₁ = cp(T₂ − T₁) for a gas"], ["Heat exchanger", "Heat lost by hot stream = heat gained by cold stream"], ["Nozzle", "V₂ = √(2cp(T₁ − T₂)) from rest"], ["Throttle", "h₁ = h₂"]] },
        { id: "fill", type: "text", heading: "Filling a tank", body: "When an evacuated rigid tank fills adiabatically from a supply line, the line's enthalpy becomes the tank's internal energy: u₂ = h_line, so for an ideal gas T₂ = γ T_line." },
        { id: "ex", type: "example", title: "Worked example", question: "Water (cp = 4.18 kJ/kg·K) at 2 kg/s is heated from 20 °C to 60 °C. Find the heat duty.", steps: ["2 × 4.18 × 40."], answer: "334.4 kW" },
      ],
      mcqs: [
        ["EASY", "For a steady-flow device,", ["mass in equals mass out", "mass accumulates", "no energy crosses the boundary", "pressure is constant"], "A", "Steady means nothing changes inside.", "Mass balance"],
        ["EASY", "Across a throttling valve,", ["h₁ = h₂", "T₁ = T₂ always", "p₁ = p₂", "s₁ = s₂"], "A", "No heat or work.", "Throttle"],
        ["MEDIUM", "An adiabatic air compressor (cp = 1.005 kJ/kg·K, ṁ = 1 kg/s) raises the temperature by 200 K. The power input is about", ["201 kW", "100 kW", "287 kW", "1005 kW"], "A", "1 × 1.005 × 200.", "Compressors"],
        ["MEDIUM", "An evacuated rigid tank fills adiabatically with air from a line at 300 K. The final air temperature is about", ["420 K", "300 K", "350 K", "214 K"], "A", "T₂ = γ T_line = 1.4 × 300.", "Unsteady flow"],
        ["HARD", "Water (cp = 4.18 kJ/kg·K) at 2 kg/s is heated from 20 °C to 60 °C. The heat duty is", ["334.4 kW", "167.2 kW", "83.6 kW", "501.6 kW"], "A", "ṁ cp ΔT.", "Heat exchangers"],
        ["HARD", "Air (cp = 1.005 kJ/kg·K) expands in an adiabatic nozzle from rest with a 100 K temperature drop. The exit velocity is about", ["448 m/s", "317 m/s", "100 m/s", "634 m/s"], "A", "√(2 × 1005 × 100).", "Nozzles"],
      ],
    },
    "Property charts and tables": {
      lesson: [
        { id: "charts", type: "table", caption: "Charts", headers: ["Chart", "Use"], rows: [["T–s", "Area under a reversible process = heat transfer"], ["h–s (Mollier)", "Turbines and nozzles: isentropic = vertical line"], ["p–h", "Refrigeration cycles"], ["p–v", "Area under a reversible process = boundary work"]] },
        { id: "tables", type: "text", heading: "Using tables", body: "Saturated tables are entered by T or p; superheated tables need both. Compressed liquid is approximated by saturated liquid at the same temperature. Between listed values, interpolate linearly." },
        { id: "ex", type: "example", title: "Interpolation", question: "h = 2850 kJ/kg at 200 °C and 3050 kJ/kg at 300 °C. Estimate h at 250 °C.", steps: ["Halfway: 2850 + 0.5 × 200."], answer: "2950 kJ/kg" },
      ],
      mcqs: [
        ["EASY", "The h–s diagram is called the", ["Mollier chart", "Moody chart", "psychrometric chart", "Heisler chart"], "A", "Standard name.", "Charts"],
        ["EASY", "The p–h chart is most used for analysing", ["refrigeration cycles", "IC engines", "nozzles", "beams"], "A", "Compression and throttling are easy to read.", "Charts"],
        ["MEDIUM", "On a T–s diagram, the area under a reversible process represents", ["heat transfer", "work", "enthalpy", "entropy"], "A", "δQ = T ds.", "Charts"],
        ["MEDIUM", "Properties of a compressed liquid are usually approximated by", ["saturated liquid at the same temperature", "saturated vapour at the same pressure", "ideal gas values", "critical point values"], "A", "Liquids are nearly incompressible.", "Tables"],
        ["HARD", "h = 2850 kJ/kg at 200 °C and 3050 kJ/kg at 300 °C (same pressure). By linear interpolation, h at 250 °C is", ["2950 kJ/kg", "2900 kJ/kg", "3000 kJ/kg", "2925 kJ/kg"], "A", "Midpoint.", "Interpolation"],
        ["HARD", "On a Mollier (h–s) chart, a reversible adiabatic process is a", ["vertical line", "horizontal line", "45° line", "curve along a constant-pressure line"], "A", "Constant entropy.", "Charts"],
      ],
    },
    "Availability and irreversibility": {
      lesson: [
        { id: "avail", type: "formula", label: "Availability of heat Q at temperature T", expression: "A = Q (1 − T₀/T)", note: "T₀: surroundings (dead state) temperature." },
        { id: "gs", type: "formula", label: "Gouy–Stodola theorem", expression: "Irreversibility I = T₀ S_gen" },
        { id: "eta2", type: "formula", label: "Second-law efficiency", expression: "η_II = actual useful work / reversible work" },
        { id: "where", type: "text", heading: "Where exergy is destroyed", body: "Heat transfer across large temperature differences, throttling, mixing, friction and combustion. The dead state is equilibrium with the surroundings: nothing more can be extracted." },
        { id: "ex", type: "example", title: "Worked example", question: "1000 kJ of heat at 600 K; surroundings at 300 K. How much can become work?", steps: ["1000 × (1 − 300/600)."], answer: "500 kJ" },
      ],
      mcqs: [
        ["EASY", "The dead state is a state of", ["equilibrium with the surroundings", "maximum energy", "absolute zero", "critical pressure"], "A", "Zero availability.", "Dead state"],
        ["EASY", "The Gouy–Stodola theorem gives irreversibility as", ["T₀ S_gen", "Q/T", "W − Q", "T₀ / S_gen"], "A", "Lost work.", "Irreversibility"],
        ["MEDIUM", "1000 kJ of heat at 600 K, with surroundings at 300 K, has an available part of", ["500 kJ", "1000 kJ", "333 kJ", "250 kJ"], "A", "Q(1 − T₀/T).", "Availability"],
        ["MEDIUM", "A process generates 0.5 kJ/K of entropy with T₀ = 300 K. Its irreversibility is", ["150 kJ", "600 kJ", "0.5 kJ", "300 kJ"], "A", "T₀ S_gen.", "Irreversibility"],
        ["HARD", "An engine produces 300 kJ where the reversible work is 500 kJ. Its second-law efficiency is", ["60%", "40%", "167%", "30%"], "A", "300/500.", "Second-law efficiency"],
        ["HARD", "Which process destroys the most exergy?", ["Throttling a high-pressure gas", "Reversible adiabatic expansion", "Reversible isothermal compression", "A Carnot cycle"], "A", "Throttling is strongly irreversible.", "Irreversibility"],
      ],
    },
    "Thermodynamic relations": {
      lesson: [
        { id: "maxwell", type: "table", caption: "Maxwell relations", headers: ["From", "Relation"], rows: [["u(s, v)", "(∂T/∂v)_s = −(∂p/∂s)_v"], ["h(s, p)", "(∂T/∂p)_s = (∂v/∂s)_p"], ["a(T, v)", "(∂p/∂T)_v = (∂s/∂v)_T"], ["g(T, p)", "(∂v/∂T)_p = −(∂s/∂p)_T"]] },
        { id: "clap", type: "formula", label: "Clapeyron equation", expression: "dp/dT (saturation) = h_fg / (T v_fg)" },
        { id: "jt", type: "formula", label: "Joule–Thomson coefficient", expression: "μ_JT = (∂T/∂p)_h", note: "Zero for an ideal gas; positive (cooling on throttling) below the inversion temperature." },
        { id: "cpcv", type: "formula", label: "General cp − cv", expression: "cp − cv = T v β² / κ_T ≥ 0", note: "So cp is never less than cv." },
      ],
      mcqs: [
        ["EASY", "The Clapeyron equation relates the slope of the saturation curve to", ["the latent heat h_fg", "the specific heat cp", "the speed of sound", "viscosity"], "A", "dp/dT = h_fg/(T v_fg).", "Clapeyron"],
        ["EASY", "The Joule–Thomson coefficient is", ["(∂T/∂p)_h", "(∂T/∂p)_s", "(∂h/∂T)_p", "(∂p/∂T)_v"], "A", "Temperature change on throttling.", "Joule–Thomson"],
        ["MEDIUM", "For an ideal gas, the Joule–Thomson coefficient is", ["zero", "positive", "negative", "infinite"], "A", "h depends only on T.", "Joule–Thomson"],
        ["MEDIUM", "The Maxwell relation from the Helmholtz function is", ["(∂p/∂T)_v = (∂s/∂v)_T", "(∂T/∂p)_s = (∂v/∂s)_p", "(∂v/∂T)_p = (∂s/∂p)_T", "(∂T/∂v)_s = (∂p/∂s)_v"], "A", "From a = u − Ts.", "Maxwell relations"],
        ["HARD", "Since cp − cv = T v β²/κ_T, for any substance", ["cp ≥ cv", "cp ≤ cv", "cp = cv always", "cp − cv = R always"], "A", "Every factor is non-negative.", "Specific heats"],
        ["HARD", "A real gas cools when throttled if", ["its Joule–Thomson coefficient is positive", "it is above the inversion temperature", "it is an ideal gas", "the process is isentropic"], "A", "Pressure drops, so T drops when μ > 0.", "Joule–Thomson"],
      ],
    },
  },

  "Power Engineering": {
    "Vapour power cycles": {
      lesson: [
        { id: "rankine", type: "table", caption: "Ideal Rankine cycle", headers: ["Process", "Device", "Energy"], rows: [["1–2 isentropic compression", "Pump", "w_p = v Δp"], ["2–3 constant-pressure heating", "Boiler", "q_in = h₃ − h₂"], ["3–4 isentropic expansion", "Turbine", "w_t = h₃ − h₄"], ["4–1 constant-pressure cooling", "Condenser", "q_out = h₄ − h₁"]] },
        { id: "eta", type: "formula", label: "Efficiency", expression: "η = (w_t − w_p) / q_in" },
        { id: "changes", type: "table", caption: "Effect of changes", headers: ["Change", "Efficiency", "Turbine exit moisture"], rows: [["Lower condenser pressure", "Up", "Up (worse)"], ["Higher boiler pressure", "Up", "Up (worse)"], ["More superheat", "Up", "Down (better)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "w_t = 1000, w_p = 10, q_in = 2800 kJ/kg. Find η.", steps: ["(1000 − 10)/2800."], answer: "≈ 35.4%" },
      ],
      mcqs: [
        ["EASY", "The four components of a simple Rankine cycle are", ["pump, boiler, turbine, condenser", "compressor, combustor, turbine, cooler", "compressor, condenser, valve, evaporator", "pump, turbine, nozzle, diffuser"], "A", "Standard layout.", "Components"],
        ["EASY", "Water pumped from 0.01 MPa to 10 MPa with v = 0.001 m³/kg needs about", ["10 kJ/kg", "100 kJ/kg", "1 kJ/kg", "0.1 kJ/kg"], "A", "v Δp ≈ 0.001 × 9990 kPa.", "Pump work"],
        ["MEDIUM", "w_t = 1000 kJ/kg, w_p = 10 kJ/kg and q_in = 2800 kJ/kg. The cycle efficiency is about", ["35.4%", "35.7%", "28%", "64%"], "A", "990/2800.", "Efficiency"],
        ["MEDIUM", "Lowering the condenser pressure of a Rankine cycle", ["raises efficiency but increases moisture at the turbine exit", "lowers efficiency", "has no effect", "reduces turbine work"], "A", "Heat is rejected at a lower temperature.", "Effect of changes"],
        ["HARD", "Superheating the steam in a Rankine cycle", ["raises efficiency and reduces turbine exit moisture", "raises efficiency but increases moisture", "lowers efficiency", "only increases pump work"], "A", "Higher mean temperature of heat addition and drier exit.", "Effect of changes"],
        ["HARD", "The Rankine cycle is less efficient than a Carnot cycle between the same limits because", ["heat is added over a range of temperatures", "the pump work is large", "it uses steam", "the condenser is irreversible"], "A", "Its mean temperature of heat addition is lower.", "Comparison"],
      ],
    },
    "Gas power cycles": {
      lesson: [
        { id: "brayton", type: "formula", label: "Ideal Brayton cycle efficiency", expression: "η = 1 − 1 / rp^((γ−1)/γ)", note: "Depends only on the pressure ratio rp (and γ)." },
        { id: "opt", type: "formula", label: "Pressure ratio for maximum net work", expression: "rp,opt = (T_max/T_min)^(γ/(2(γ−1)))" },
        { id: "notes", type: "table", caption: "Features", headers: ["Feature", "Detail"], rows: [["Processes", "Two isentropic, two isobaric"], ["Back work ratio", "Large: the compressor uses a big share of turbine work"], ["Intercooling", "Reduces compressor work"], ["Reheating", "Increases turbine work"]] },
        { id: "ex", type: "example", title: "Worked example", question: "rp = 8, γ = 1.4. Find η.", steps: ["8^0.2857 = 1.811.", "η = 1 − 1/1.811."], answer: "≈ 44.8%" },
      ],
      mcqs: [
        ["EASY", "The ideal Brayton cycle consists of", ["two isentropic and two isobaric processes", "two isothermal and two isentropic", "two isochoric and two isentropic", "four isobaric processes"], "A", "Gas turbine cycle.", "Processes"],
        ["EASY", "The efficiency of the ideal Brayton cycle depends only on", ["the pressure ratio (and γ)", "the maximum temperature", "the mass flow rate", "the compressor speed"], "A", "η = 1 − rp^(−(γ−1)/γ).", "Efficiency"],
        ["MEDIUM", "An ideal Brayton cycle with rp = 8 and γ = 1.4 has an efficiency of about", ["44.8%", "56.5%", "37.5%", "87.5%"], "A", "1 − 8^(−0.2857).", "Efficiency"],
        ["MEDIUM", "With T_max/T_min = 4, the pressure ratio for maximum net work (γ = 1.4) is about", ["11.3", "4", "8", "16"], "A", "4^1.75.", "Optimum pressure ratio"],
        ["HARD", "Compared with a Rankine cycle, the Brayton cycle's back work ratio is", ["large", "negligible", "the same", "always 1"], "A", "Compressing gas costs much more than pumping liquid.", "Back work"],
        ["HARD", "Intercooling in a multi-stage gas turbine compressor", ["reduces compressor work", "increases turbine work", "raises the maximum temperature", "removes the need for a combustor"], "A", "Compression at a lower temperature needs less work.", "Modifications"],
      ],
    },
    "Regeneration and reheat": {
      lesson: [
        { id: "rankine", type: "table", caption: "Rankine cycle", headers: ["Modification", "Main effect"], rows: [["Reheat", "Drier turbine exhaust; small efficiency gain"], ["Regeneration (feedwater heating)", "Higher mean temperature of heat addition: higher efficiency"], ["Open feedwater heater", "Mixing (direct contact) heater"], ["Closed feedwater heater", "Shell-and-tube: streams don't mix"]] },
        { id: "brayton", type: "text", heading: "Gas turbine regeneration", body: "Hot turbine exhaust preheats the air leaving the compressor. It only helps while the exhaust is hotter than the compressor outlet, i.e. at low pressure ratios. With an ideal regenerator, efficiency rises as the pressure ratio falls." },
        { id: "eq", type: "formula", label: "Ideal regenerative Brayton cycle", expression: "η = 1 − (T₁/T₃) rp^((γ−1)/γ)" },
        { id: "ex", type: "example", title: "Worked example", question: "T₁ = 300 K, T₃ = 1200 K, rp = 4, γ = 1.4.", steps: ["4^0.2857 = 1.486.", "η = 1 − 0.25 × 1.486."], answer: "≈ 62.9%" },
      ],
      mcqs: [
        ["EASY", "The main purpose of reheat in a Rankine cycle is to", ["reduce moisture at the turbine exit", "reduce pump work", "lower boiler pressure", "remove the condenser"], "A", "Expansion ends drier.", "Reheat"],
        ["EASY", "Feedwater heating (regeneration) in a steam plant", ["raises the mean temperature of heat addition", "lowers it", "increases condenser load", "reduces turbine inlet temperature"], "A", "Less heat is added at low temperature.", "Regeneration"],
        ["MEDIUM", "Regeneration in a gas turbine is useful only when", ["the turbine exhaust is hotter than the compressor outlet", "the pressure ratio is very high", "the compressor is intercooled", "the fuel is gaseous"], "A", "Heat must flow from exhaust to air.", "Regeneration"],
        ["MEDIUM", "An open feedwater heater is a", ["direct-contact (mixing) heater", "shell-and-tube heater", "condenser", "boiler drum"], "A", "Bled steam mixes with feedwater.", "Feedwater heaters"],
        ["HARD", "An ideal regenerative Brayton cycle has T₁ = 300 K, T₃ = 1200 K, rp = 4 and γ = 1.4. Its efficiency is about", ["62.9%", "32.7%", "75%", "44.8%"], "A", "1 − (300/1200) × 4^0.2857.", "Regeneration"],
        ["HARD", "With ideal regeneration, the Brayton cycle efficiency increases as the pressure ratio", ["decreases", "increases", "stays fixed", "reaches 20"], "A", "From η = 1 − (T₁/T₃) rp^((γ−1)/γ).", "Regeneration"],
      ],
    },
  },

  "I.C. Engines": {
    "Air-standard Otto, Diesel and dual cycles": {
      lesson: [
        { id: "otto", type: "formula", label: "Otto cycle (heat added at constant volume)", expression: "η = 1 − 1 / r^(γ−1)" },
        { id: "diesel", type: "formula", label: "Diesel cycle (heat added at constant pressure, cut-off ratio ρ)", expression: "η = 1 − (1/r^(γ−1)) × (ρ^γ − 1) / (γ(ρ − 1))" },
        { id: "compare", type: "table", caption: "Comparisons", headers: ["Basis", "Order of efficiency"], rows: [["Same compression ratio and heat input", "Otto > Dual > Diesel"], ["Same maximum pressure and temperature", "Diesel > Dual > Otto"]] },
        { id: "mep", type: "formula", label: "Mean effective pressure", expression: "MEP = net work per cycle / swept volume" },
        { id: "ex", type: "example", title: "Worked example", question: "Otto cycle, r = 8, γ = 1.4.", steps: ["8^0.4 = 2.297.", "η = 1 − 1/2.297."], answer: "≈ 56.5%" },
      ],
      mcqs: [
        ["EASY", "The efficiency of the air-standard Otto cycle depends on", ["the compression ratio", "the cut-off ratio", "the maximum pressure", "the engine speed"], "A", "η = 1 − 1/r^(γ−1).", "Otto"],
        ["EASY", "In the Otto cycle, heat is added at constant", ["volume", "pressure", "temperature", "entropy"], "A", "Spark-ignition model.", "Otto"],
        ["MEDIUM", "An Otto cycle with r = 8 (γ = 1.4) has an efficiency of about", ["56.5%", "44.8%", "60%", "87.5%"], "A", "1 − 8^(−0.4).", "Otto"],
        ["MEDIUM", "For the same compression ratio and heat input, the efficiencies rank", ["Otto > Dual > Diesel", "Diesel > Dual > Otto", "Dual > Otto > Diesel", "all equal"], "A", "Constant-volume heating is most effective.", "Comparison"],
        ["HARD", "A Diesel cycle with r = 16 and cut-off ratio 2 (γ = 1.4) has an efficiency of about", ["61.4%", "67%", "55%", "70%"], "A", "1 − 0.3299 × (2^1.4 − 1)/(1.4 × 1).", "Diesel"],
        ["HARD", "A cycle gives 0.5 kJ of net work with a swept volume of 0.5 L. Its mean effective pressure is", ["1 MPa", "100 kPa", "10 MPa", "250 kPa"], "A", "0.5 kJ / 0.0005 m³.", "MEP"],
      ],
    },
    "Basics of combustion: air–fuel ratio and equivalence ratio": {
      lesson: [
        { id: "stoich", type: "text", heading: "Stoichiometric air", body: "Air is about 21% O₂ and 79% N₂ by volume, i.e. 4.76 kmol of air per kmol of O₂. Balance C → CO₂ and H → H₂O to find the oxygen needed." },
        { id: "phi", type: "formula", label: "Equivalence ratio", expression: "φ = (A/F)_stoich / (A/F)_actual", note: "φ > 1 rich, φ < 1 lean. Excess air = (1/φ − 1) × 100%." },
        { id: "values", type: "table", caption: "Stoichiometric A/F (by mass)", headers: ["Fuel", "A/F"], rows: [["Methane CH₄", "≈ 17.2"], ["Octane C₈H₁₈ (petrol)", "≈ 15.1"]] },
        { id: "ex", type: "example", title: "Methane", question: "Find the stoichiometric A/F of CH₄.", steps: ["CH₄ + 2O₂ → CO₂ + 2H₂O.", "Air = 2 × 4.76 = 9.52 kmol × 28.97 = 275.8 kg per 16 kg fuel."], answer: "≈ 17.2" },
      ],
      mcqs: [
        ["EASY", "A mixture with φ > 1 is", ["rich", "lean", "stoichiometric", "inert"], "A", "More fuel than stoichiometric.", "Equivalence ratio"],
        ["EASY", "The stoichiometric air–fuel ratio of petrol is about", ["15", "8", "25", "1"], "A", "Octane ≈ 15.1.", "A/F ratio"],
        ["MEDIUM", "The stoichiometric air–fuel ratio of methane is about", ["17.2", "15.1", "9.5", "34.4"], "A", "275.8 kg air / 16 kg fuel.", "A/F ratio"],
        ["MEDIUM", "An engine runs at A/F = 18 with a fuel whose stoichiometric A/F is 15. The equivalence ratio is about", ["0.83", "1.2", "0.5", "1"], "A", "15/18.", "Equivalence ratio"],
        ["HARD", "The stoichiometric A/F of octane (C₈H₁₈, M = 114) is about", ["15.1", "17.2", "12.5", "14.7"], "A", "12.5 × 4.76 × 28.97 / 114.", "A/F ratio"],
        ["HARD", "At φ = 0.8, the percentage of excess air is", ["25%", "20%", "80%", "125%"], "A", "1/0.8 − 1.", "Excess air"],
      ],
    },
  },

  "Refrigeration and Air-conditioning": {
    "Vapour and gas refrigeration and heat pump cycles": {
      lesson: [
        { id: "vcr", type: "table", caption: "Vapour-compression cycle", headers: ["State change", "Device", "Note"], rows: [["1–2", "Compressor", "w = h₂ − h₁"], ["2–3", "Condenser", "Heat rejected"], ["3–4", "Expansion valve", "Throttling: h₃ = h₄"], ["4–1", "Evaporator", "Refrigeration effect h₁ − h₄"]] },
        { id: "cop", type: "formula", label: "Performance", expression: "COP_R = (h₁ − h₄)/(h₂ − h₁);  COP_HP = COP_R + 1", note: "1 ton of refrigeration (TR) = 3.517 kW." },
        { id: "gas", type: "text", heading: "Gas refrigeration", body: "The reversed Brayton (Bell–Coleman) cycle uses air as the refrigerant. Its COP is low, but the equipment is light, so it is used for aircraft cabin cooling." },
        { id: "ex", type: "example", title: "Worked example", question: "h₁ = 400, h₂ = 440, h₄ = 250 kJ/kg. Find the COP.", steps: ["(400 − 250)/(440 − 400)."], answer: "3.75" },
      ],
      mcqs: [
        ["EASY", "One ton of refrigeration is about", ["3.5 kW", "1 kW", "12 kW", "0.35 kW"], "A", "3.517 kW.", "Units"],
        ["EASY", "For the same cycle, COP of a heat pump equals", ["COP of the refrigerator + 1", "COP of the refrigerator − 1", "1 / COP of the refrigerator", "the same as the refrigerator"], "A", "Heat delivered includes the work.", "COP"],
        ["MEDIUM", "A vapour-compression cycle has h₁ = 400, h₂ = 440 and h₄ = 250 kJ/kg. Its COP is", ["3.75", "4.75", "10", "1.6"], "A", "150/40.", "COP"],
        ["MEDIUM", "A 10 TR plant has a COP of 3.5. Its compressor power is about", ["10 kW", "35 kW", "3.5 kW", "100 kW"], "A", "35.17/3.5.", "COP"],
        ["HARD", "A Carnot refrigerator works between 270 K and 300 K. Its COP is", ["9", "10", "0.9", "1.1"], "A", "270/30.", "Carnot"],
        ["HARD", "The expansion-valve process in a vapour-compression cycle is", ["isenthalpic", "isentropic", "isothermal", "isobaric"], "A", "Throttling.", "Cycle"],
      ],
    },
    "Properties of moist air": {
      lesson: [
        { id: "defs", type: "table", caption: "Definitions", headers: ["Property", "Formula"], rows: [["Specific humidity ω", "0.622 p_v / (p − p_v)"], ["Relative humidity φ", "p_v / p_sat at the dry-bulb temperature"], ["Enthalpy (kJ/kg dry air)", "1.005 t + ω (2500 + 1.88 t)"], ["Dew point", "Saturation temperature at p_v"]] },
        { id: "temps", type: "text", heading: "Three temperatures", body: "Dry-bulb (DBT) is the ordinary temperature; wet-bulb (WBT) is read with a wetted bulb; dew point (DPT) is where condensation starts on cooling. Normally DBT > WBT > DPT; all three are equal for saturated air." },
        { id: "ex", type: "example", title: "Worked example", question: "p_v = 2 kPa at p = 101.325 kPa. Find ω.", steps: ["0.622 × 2 / 99.325."], answer: "≈ 0.0125 kg/kg dry air" },
      ],
      mcqs: [
        ["EASY", "Specific humidity is", ["0.622 p_v/(p − p_v)", "p_v/p_sat", "p_v/p", "0.622 p/(p − p_v)"], "A", "Mass of vapour per kg of dry air.", "Specific humidity"],
        ["EASY", "For saturated air,", ["DBT = WBT = DPT", "DBT > WBT > DPT", "WBT > DBT", "DPT > DBT"], "A", "No more evaporation is possible.", "Temperatures"],
        ["MEDIUM", "p_v = 2 kPa at a total pressure of 101.325 kPa. The specific humidity is about", ["0.0125", "0.0197", "0.622", "0.002"], "A", "0.622 × 2 / 99.325.", "Specific humidity"],
        ["MEDIUM", "p_sat = 4 kPa at the dry-bulb temperature and p_v = 2 kPa. The relative humidity is", ["50%", "25%", "200%", "2%"], "A", "2/4.", "Relative humidity"],
        ["HARD", "Air at 30 °C has ω = 0.015 kg/kg. Its enthalpy is about", ["68.5 kJ/kg", "30.2 kJ/kg", "37.5 kJ/kg", "105 kJ/kg"], "A", "1.005 × 30 + 0.015 × (2500 + 56.4).", "Enthalpy"],
        ["HARD", "The dew point temperature is the saturation temperature at", ["the partial pressure of the water vapour", "the total pressure", "the wet-bulb temperature", "atmospheric pressure"], "A", "Cooling at constant p_v reaches saturation there.", "Dew point"],
      ],
    },
    "Psychrometric chart and basic psychrometric processes": {
      lesson: [
        { id: "proc", type: "table", caption: "Processes on the chart", headers: ["Process", "On the chart"], rows: [["Sensible heating / cooling", "Horizontal (ω constant)"], ["Cooling and dehumidification", "Down and to the left"], ["Evaporative cooling", "Along a constant wet-bulb line"], ["Adiabatic mixing", "On the straight line joining the two states, mass-weighted"], ["Heating and humidification", "Winter air-conditioning"]] },
        { id: "shf", type: "formula", label: "Sensible heat factor", expression: "SHF = sensible heat / total heat" },
        { id: "bf", type: "formula", label: "Bypass factor of a coil", expression: "BF = (t_out − t_coil) / (t_in − t_coil)" },
        { id: "ex", type: "example", title: "Worked example", question: "Coil surface 10 °C; air enters at 30 °C and leaves at 15 °C. Find BF.", steps: ["(15 − 10)/(30 − 10)."], answer: "0.25" },
      ],
      mcqs: [
        ["EASY", "In sensible heating,", ["specific humidity stays constant and DBT rises", "both ω and DBT rise", "ω rises and DBT falls", "RH rises"], "A", "No moisture is added.", "Processes"],
        ["EASY", "Evaporative cooling follows a line of constant", ["wet-bulb temperature", "dry-bulb temperature", "specific humidity", "relative humidity"], "A", "Approximately constant enthalpy.", "Processes"],
        ["MEDIUM", "2 kg/s of air at 20 °C mixes adiabatically with 1 kg/s at 35 °C. The mixture is at about", ["25 °C", "27.5 °C", "30 °C", "22 °C"], "A", "(2 × 20 + 35)/3.", "Mixing"],
        ["MEDIUM", "A room has 30 kW sensible and 10 kW latent load. The sensible heat factor is", ["0.75", "0.25", "3", "0.33"], "A", "30/40.", "SHF"],
        ["HARD", "A coil at 10 °C cools air from 30 °C to 15 °C. Its bypass factor is", ["0.25", "0.75", "0.5", "0.33"], "A", "(15 − 10)/(30 − 10).", "Bypass factor"],
        ["HARD", "Winter air-conditioning usually needs", ["heating and humidification", "cooling and dehumidification", "only cooling", "only dehumidification"], "A", "Cold winter air is also dry.", "Processes"],
      ],
    },
  },

  Turbomachinery: {
    "Impulse and reaction principles": {
      lesson: [
        { id: "types", type: "table", caption: "Impulse vs reaction", headers: ["Type", "Where pressure drops", "Example"], rows: [["Impulse", "Only in the fixed nozzles", "Pelton wheel, de Laval, Curtis"], ["Reaction", "In both fixed and moving blades", "Parsons steam turbine, Francis, Kaplan"]] },
        { id: "r", type: "formula", label: "Degree of reaction", expression: "R = enthalpy drop in rotor / enthalpy drop in stage", note: "Impulse: R = 0. Parsons: R = 0.5." },
        { id: "euler", type: "formula", label: "Euler turbine equation (work per kg)", expression: "w = U₁V_w1 − U₂V_w2" },
        { id: "ex", type: "example", title: "Worked example", question: "Rotor drop 20 kJ/kg, stage drop 50 kJ/kg. Find R.", steps: ["20/50."], answer: "0.4" },
      ],
      mcqs: [
        ["EASY", "In an impulse turbine, the pressure drops", ["only in the nozzles", "only in the moving blades", "in both", "nowhere"], "A", "Blades only change the direction of the jet.", "Impulse"],
        ["EASY", "The Parsons reaction turbine has a degree of reaction of", ["50%", "0%", "100%", "25%"], "A", "Equal drops in fixed and moving blades.", "Reaction"],
        ["MEDIUM", "Degree of reaction is", ["rotor enthalpy drop / stage enthalpy drop", "stage drop / rotor drop", "nozzle drop / rotor drop", "blade speed / jet speed"], "A", "Definition.", "Degree of reaction"],
        ["MEDIUM", "A Pelton wheel is", ["an impulse turbine", "a reaction turbine", "a pump", "a compressor"], "A", "Free jets at atmospheric pressure.", "Classification"],
        ["HARD", "The rotor's enthalpy drop is 20 kJ/kg out of a stage drop of 50 kJ/kg. The degree of reaction is", ["0.4", "0.6", "2.5", "0.2"], "A", "20/50.", "Degree of reaction"],
        ["HARD", "Euler's turbine equation gives the work per kg as", ["U₁V_w1 − U₂V_w2", "U₁V₁ − U₂V₂", "½(V₁² − V₂²)", "U(V_w1 + V_w2)"], "A", "Change in angular momentum.", "Euler equation"],
      ],
    },
    "Velocity diagrams": {
      lesson: [
        { id: "tri", type: "text", heading: "Velocity triangles", body: "At inlet and outlet, absolute velocity V = blade velocity U + relative velocity V_r (vector sum). The whirl component V_w (along U) gives the work; the flow component carries the mass." },
        { id: "work", type: "formula", label: "Work per kg", expression: "w = U ΔV_w (axial machines, U the same at inlet and outlet)", note: "Add the whirl components if they point in opposite directions." },
        { id: "opt", type: "table", caption: "Single-stage impulse turbine (nozzle angle α)", headers: ["Quantity", "Value"], rows: [["Optimum blade-speed ratio U/V₁", "cos α / 2"], ["Maximum blade efficiency", "cos² α"], ["Blade speed", "U = πDN/60"]] },
        { id: "tip", type: "callout", variant: "tip", body: "A 50% reaction stage has symmetrical velocity triangles: inlet and outlet triangles are mirror images." },
      ],
      mcqs: [
        ["EASY", "The work done per kg in an axial turbine stage is", ["U ΔV_w", "U ΔV_f", "V₁²/2", "U²"], "A", "Euler's equation with U₁ = U₂.", "Work"],
        ["EASY", "A 1 m wheel turns at 3000 rpm. Its blade speed is about", ["157 m/s", "314 m/s", "50 m/s", "100 m/s"], "A", "π × 1 × 3000/60.", "Blade speed"],
        ["MEDIUM", "For a single-stage impulse turbine with nozzle angle 20°, the optimum U/V₁ is about", ["0.47", "0.94", "0.5", "0.34"], "A", "cos 20°/2.", "Optimum speed ratio"],
        ["MEDIUM", "With nozzle angle 20°, the maximum blade efficiency of a simple impulse stage is about", ["88%", "94%", "47%", "100%"], "A", "cos² 20° ≈ 0.883.", "Blade efficiency"],
        ["HARD", "U = 200 m/s, V_w1 = 400 m/s and V_w2 = 100 m/s in the opposite direction. The work per kg is", ["100 kJ/kg", "60 kJ/kg", "80 kJ/kg", "40 kJ/kg"], "A", "200 × (400 + 100) J/kg.", "Work"],
        ["HARD", "The velocity triangles of a 50% reaction stage are", ["symmetrical", "identical in size and orientation", "right-angled", "undefined"], "A", "Fixed and moving blades are similar.", "Reaction stages"],
      ],
    },
    "Pelton wheel": {
      lesson: [
        { id: "use", type: "text", heading: "Where it fits", body: "A Pelton wheel is an impulse turbine for high heads and low flow rates. Jets from nozzles strike split buckets, which turn the water back through about 165°." },
        { id: "eqs", type: "table", caption: "Key relations", headers: ["Quantity", "Formula"], rows: [["Jet velocity", "V = Cv √(2gH)"], ["Best bucket speed", "u ≈ V/2"], ["Jet power", "ρ g Q H"], ["Specific speed", "Low (about 10–35)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "H = 400 m, Cv = 1. Find the jet velocity.", steps: ["√(2 × 9.81 × 400)."], answer: "≈ 88.6 m/s" },
      ],
      mcqs: [
        ["EASY", "A Pelton wheel suits", ["high head and low flow", "low head and high flow", "medium head", "pumping"], "A", "Impulse turbine with free jets.", "Application"],
        ["EASY", "For maximum efficiency, the bucket speed should be about", ["half the jet speed", "equal to the jet speed", "twice the jet speed", "a quarter of the jet speed"], "A", "From the velocity triangles.", "Optimum speed"],
        ["MEDIUM", "Under a 400 m head (Cv = 1), the jet velocity is about", ["88.6 m/s", "62.6 m/s", "125 m/s", "40 m/s"], "A", "√(2gH).", "Jet velocity"],
        ["MEDIUM", "In theory, a Pelton wheel would reach 100% hydraulic efficiency if the buckets turned the jet through", ["180° with u = V/2", "90°", "165° with u = V", "0°"], "A", "The water would leave with zero velocity.", "Efficiency"],
        ["HARD", "Q = 0.5 m³/s under H = 400 m. The jet power is about", ["1.96 MW", "0.98 MW", "3.92 MW", "200 kW"], "A", "1000 × 9.81 × 0.5 × 400.", "Power"],
        ["HARD", "The specific speed of a Pelton wheel is", ["low", "high", "medium", "infinite"], "A", "High head, low flow.", "Specific speed"],
      ],
    },
    "Francis and Kaplan turbines": {
      lesson: [
        { id: "types", type: "table", caption: "Reaction turbines", headers: ["Turbine", "Flow", "Head", "Feature"], rows: [["Francis", "Radial inward (mixed)", "Medium", "Fixed blades"], ["Kaplan", "Axial", "Low", "Adjustable runner blades; good at part load"]] },
        { id: "ns", type: "formula", label: "Specific speed (turbines)", expression: "Ns = N √P / H^(5/4)", note: "Rough ranges (metric): Pelton < 35, Francis 60–300, Kaplan > 300." },
        { id: "dt", type: "text", heading: "Draft tube", body: "A diverging tube after a reaction turbine recovers the outlet kinetic energy as pressure and lets the turbine sit above the tailrace. The low pressure at the runner outlet is where cavitation is most likely; Thoma's σ is the check." },
        { id: "ex", type: "example", title: "Worked example", question: "N = 300 rpm, P = 10 000 kW, H = 100 m. Find Ns and the turbine type.", steps: ["√P = 100, H^1.25 = 316.2.", "Ns = 300 × 100 / 316.2."], answer: "≈ 95: Francis" },
      ],
      mcqs: [
        ["EASY", "A Kaplan turbine suits", ["low head and high flow", "high head and low flow", "medium head and medium flow", "pumping"], "A", "Axial reaction turbine.", "Application"],
        ["EASY", "A distinctive feature of the Kaplan turbine is its", ["adjustable runner blades", "split buckets", "radial outward flow", "free jets"], "A", "Keeps efficiency high at part load.", "Features"],
        ["MEDIUM", "The draft tube of a reaction turbine", ["recovers kinetic energy and lets the turbine sit above the tailrace", "increases the head on the runner from above", "guides water onto the runner", "prevents water hammer"], "A", "Diverging section regains pressure.", "Draft tube"],
        ["MEDIUM", "The specific speed of a turbine is", ["N√P / H^(5/4)", "N√Q / H^(3/4)", "NP/H", "N/H"], "A", "The pump version uses Q and H^(3/4).", "Specific speed"],
        ["HARD", "N = 300 rpm, P = 10 000 kW and H = 100 m give a specific speed of about 95, which indicates a", ["Francis turbine", "Pelton wheel", "Kaplan turbine", "centrifugal pump"], "A", "In the Francis range.", "Specific speed"],
        ["HARD", "In a reaction turbine, cavitation is most likely at", ["the runner outlet / draft tube inlet", "the spiral casing inlet", "the guide vanes", "the tailrace"], "A", "Lowest pressure there.", "Cavitation"],
      ],
    },
    "Steam and gas turbines": {
      lesson: [
        { id: "comp", type: "table", caption: "Compounding of impulse turbines", headers: ["Type", "Idea"], rows: [["Pressure compounding (Rateau)", "Several nozzle–blade stages, each taking part of the pressure drop"], ["Velocity compounding (Curtis)", "One nozzle; the high-speed jet passes through several moving rows with fixed guide blades between"], ["Pressure–velocity", "Combination of the two"]] },
        { id: "eff", type: "formula", label: "Isentropic efficiency of a turbine", expression: "η_t = actual Δh / isentropic Δh" },
        { id: "rf", type: "text", heading: "Reheat factor", body: "Friction losses in one stage reheat the steam, making a little more enthalpy available to the next. So the sum of stage isentropic drops exceeds the overall isentropic drop: the reheat factor is greater than 1." },
        { id: "gt", type: "callout", variant: "note", body: "Gas turbine inlet temperature is limited by blade material strength and creep; blade cooling and coatings push the limit higher." },
      ],
      mcqs: [
        ["EASY", "Velocity compounding is used in the", ["Curtis turbine", "Rateau turbine", "Parsons turbine", "Francis turbine"], "A", "One nozzle, several moving rows.", "Compounding"],
        ["EASY", "Pressure compounding is used in the", ["Rateau turbine", "Curtis turbine", "Pelton wheel", "Kaplan turbine"], "A", "Several nozzle–blade stages.", "Compounding"],
        ["MEDIUM", "The reheat factor of a multistage steam turbine is greater than 1 because", ["friction reheats the steam, adding available energy to later stages", "steam is reheated in the boiler", "pressure rises through the stages", "blades are cooled"], "A", "Stage losses are partly recovered.", "Reheat factor"],
        ["MEDIUM", "For a two-row Curtis stage, the optimum blade-speed ratio U/V₁ is about", ["cos α / 4", "cos α / 2", "cos α", "2 cos α"], "A", "Half that of a single row.", "Velocity compounding"],
        ["HARD", "A turbine's actual enthalpy drop is 400 kJ/kg against an isentropic drop of 500 kJ/kg. Its isentropic efficiency is", ["80%", "125%", "20%", "90%"], "A", "400/500.", "Efficiency"],
        ["HARD", "The gas turbine inlet temperature is limited mainly by", ["blade material strength and creep", "compressor surge", "fuel cost", "exhaust noise"], "A", "Hot blades under high stress.", "Gas turbines"],
      ],
    },
    "Air and gas compressors": {
      lesson: [
        { id: "work", type: "formula", label: "Reciprocating compressor work (per cycle)", expression: "W = [n/(n − 1)] p₁V₁ [(p₂/p₁)^((n−1)/n) − 1]", note: "Isothermal compression (W = p₁V₁ ln(p₂/p₁)) needs the least work." },
        { id: "vol", type: "formula", label: "Volumetric efficiency (clearance ratio C)", expression: "η_v = 1 + C − C (p₂/p₁)^(1/n)", note: "More clearance or a higher pressure ratio lowers η_v." },
        { id: "multi", type: "formula", label: "Two-stage with perfect intercooling", expression: "Optimum intermediate pressure p_i = √(p₁ p₂)" },
        { id: "rot", type: "text", heading: "Rotary compressors", body: "Centrifugal and axial compressors suit large flows. At low flow rates they can surge: the flow reverses and oscillates violently." },
      ],
      mcqs: [
        ["EASY", "Compression with the least work is", ["isothermal", "isentropic", "polytropic with n > γ", "constant volume"], "A", "Area on p–V is smallest.", "Compression"],
        ["EASY", "A two-stage compressor works from 1 bar to 16 bar with perfect intercooling. The optimum intermediate pressure is", ["4 bar", "8 bar", "8.5 bar", "2 bar"], "A", "√(1 × 16).", "Multistage"],
        ["MEDIUM", "Increasing the clearance volume of a reciprocating compressor", ["reduces its volumetric efficiency", "increases its volumetric efficiency", "has no effect", "raises the delivery pressure"], "A", "Clearance gas re-expands and takes up stroke.", "Volumetric efficiency"],
        ["MEDIUM", "C = 0.05, pressure ratio 9 and n = 1.25 give a volumetric efficiency of about", ["76%", "90%", "55%", "95%"], "A", "1.05 − 0.05 × 9^0.8.", "Volumetric efficiency"],
        ["HARD", "The isothermal work to compress 1 m³ of air at 100 kPa by a pressure ratio of e (≈ 2.718) is", ["100 kJ", "271.8 kJ", "36.8 kJ", "50 kJ"], "A", "p₁V₁ ln e.", "Compression work"],
        ["HARD", "Surge in a centrifugal compressor occurs at", ["low flow rates", "very high flow rates", "zero speed", "choked flow only"], "A", "The pressure rise can't be sustained.", "Surge"],
      ],
    },
    "Pumps and pump characteristics": {
      lesson: [
        { id: "aff", type: "table", caption: "Affinity laws (same pump, speed N)", headers: ["Quantity", "Scales as"], rows: [["Flow Q", "N"], ["Head H", "N²"], ["Power P", "N³"]] },
        { id: "power", type: "formula", label: "Power input", expression: "P = ρ g Q H / η" },
        { id: "comb", type: "table", caption: "Combining pumps", headers: ["Arrangement", "Effect"], rows: [["Series", "Heads add (same flow)"], ["Parallel", "Flows add (same head)"]] },
        { id: "npsh", type: "text", heading: "Cavitation and priming", body: "To avoid cavitation, the available NPSH must exceed the pump's required NPSH. A centrifugal pump must be primed (filled with liquid) before starting, because it cannot pump air." },
        { id: "ex", type: "example", title: "Worked example", question: "Q = 0.05 m³/s, H = 20 m, η = 0.8. Find the power.", steps: ["1000 × 9.81 × 0.05 × 20 / 0.8."], answer: "≈ 12.3 kW" },
      ],
      mcqs: [
        ["EASY", "Pumps connected in series give", ["added heads", "added flows", "the same head", "half the flow"], "A", "The same flow passes through each.", "Combining pumps"],
        ["EASY", "Priming is needed for", ["centrifugal pumps", "reciprocating pumps only", "gear pumps only", "turbines"], "A", "They can't pump air.", "Priming"],
        ["MEDIUM", "If a centrifugal pump's speed is doubled, its head becomes", ["4 times", "2 times", "8 times", "the same"], "A", "H ∝ N².", "Affinity laws"],
        ["MEDIUM", "A pump delivers 0.05 m³/s against 20 m at 80% efficiency. Its power input is about", ["12.3 kW", "9.8 kW", "15.3 kW", "1.25 kW"], "A", "ρgQH/η.", "Power"],
        ["HARD", "If a centrifugal pump's speed is doubled, its power becomes", ["8 times", "4 times", "2 times", "16 times"], "A", "P ∝ N³.", "Affinity laws"],
        ["HARD", "Cavitation is avoided when", ["NPSH available exceeds NPSH required", "NPSH required exceeds NPSH available", "the pump runs faster", "the suction lift is increased"], "A", "Enough suction pressure margin.", "Cavitation"],
      ],
    },
  },
};
