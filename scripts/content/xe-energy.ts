// XE · Energy Science topics not shared with other branches: lessons and practice MCQs (original content). Keyed by
// subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XE_ENERGY: Record<string, Record<string, TopicContent>> = {
  "Energy Resources and Conversion": {
    "Energy resources, reserves and the R/P ratio": {
      lesson: [
        { id: "def", type: "text", heading: "Resources and reserves", body: "Resources are total quantities that exist; reserves are the part known and economically recoverable now (McKelvey classification by geological certainty and economic feasibility: proved, probable, possible). Unconventional fossil resources include shale gas, tight oil, oil sands, coal-bed methane and gas hydrates. Coal supplies roughly half of India's primary energy." },
        { id: "f", type: "formula", label: "Indicators and units", expression: "R/P ratio = remaining reserves/annual production (years);  1 toe = 41.87 GJ;  1 kWh = 3.6 MJ" },
        { id: "ex", type: "example", title: "Coal lifetime", question: "Reserves 300 billion t, production 1 billion t/yr.", steps: ["300/1"], answer: "R/P ≈ 300 years (at constant production)" },
      ],
      mcqs: [
        ["EASY", "The R/P ratio expresses", ["years of remaining production at current rates", "reserves per person", "price per tonne", "energy density"], "A", "Definition.", "Indicators"],
        ["EASY", "1 kWh equals", ["3.6 MJ", "1 MJ", "36 MJ", "0.36 MJ"], "A", "1000 W × 3600 s.", "Units"],
        ["MEDIUM", "Reserves differ from resources in being", ["known and economically recoverable", "all quantities that exist", "undiscovered", "renewable only"], "A", "McKelvey.", "Resources"],
        ["MEDIUM", "One tonne of oil equivalent is about", ["41.87 GJ", "4.19 GJ", "418.7 GJ", "1 GJ"], "A", "Unit.", "Units"],
        ["HARD", "Reserves of 300 billion t with annual production of 1 billion t give an R/P ratio of", ["300 years", "30 years", "3000 years", "3 years"], "A", "Ratio.", "Indicators"],
        ["HARD", "Which is an unconventional gas resource?", ["shale gas", "associated gas in sandstone", "LPG", "natural gas in a conventional trap"], "A", "Tight formations.", "Resources"],
      ],
    },
    "Nuclear energy: fission, fusion and reactors": {
      lesson: [
        { id: "f", type: "formula", label: "Energy release", expression: "E = Δm c² (1 u ≈ 931.5 MeV);  U-235 fission ≈ 200 MeV (3.2 × 10⁻¹¹ J);  D–T fusion ≈ 17.6 MeV" },
        { id: "phys", type: "text", heading: "Physics", body: "Binding energy per nucleon peaks near ⁵⁶Fe (≈ 8.8 MeV), so splitting heavy nuclei or fusing light ones releases energy. Nuclear reactions conserve charge, nucleon number, energy and momentum. A chain reaction is critical when the multiplication factor k = 1." },
        { id: "rx", type: "table", caption: "Reactors", headers: ["Component / type", "Role"], rows: [["Moderator", "Slows neutrons (light water, heavy water, graphite)"], ["Control rods", "Absorb neutrons (boron, cadmium)"], ["Coolant", "Removes heat"], ["PHWR", "Natural uranium with heavy water (India's mainstay)"], ["PWR / BWR", "Enriched uranium, light water"], ["Fast breeder", "Breeds plutonium; India's three-stage programme leads to thorium use"]] },
      ],
      mcqs: [
        ["EASY", "Energy released per U-235 fission is about", ["200 MeV", "17.6 MeV", "2 MeV", "2000 MeV"], "A", "Typical.", "Fission"],
        ["EASY", "Control rods are made of materials that", ["absorb neutrons", "slow neutrons", "produce neutrons", "cool the core"], "A", "B, Cd.", "Reactors"],
        ["MEDIUM", "India's PHWRs use", ["natural uranium and heavy water", "enriched uranium and graphite", "thorium only", "plutonium and sodium"], "A", "CANDU-type.", "Reactors"],
        ["MEDIUM", "A reactor is critical when the multiplication factor is", ["1", "0", "greater than 2", "less than 0.5"], "A", "Steady chain.", "Reactors"],
        ["HARD", "200 MeV per fission corresponds to about", ["3.2 × 10⁻¹¹ J", "3.2 × 10⁻¹⁹ J", "3.2 × 10⁻⁵ J", "200 J"], "A", "× 1.602 × 10⁻¹³ J/MeV.", "Fission"],
        ["HARD", "The final stage of India's three-stage nuclear programme uses", ["thorium", "natural uranium only", "fusion", "coal"], "A", "Large thorium reserves.", "Programme"],
      ],
    },
    "Solar radiation and its measurement": {
      lesson: [
        { id: "comp", type: "text", heading: "Components", body: "Extraterrestrial irradiance (≈ 1361 W/m², varying ≈ ±3.3% through the year) is attenuated by the atmosphere. Global horizontal irradiance = beam + diffuse. Air mass AM = 1/cos θ_z (AM 1.5 is the standard test spectrum). The clearness index K_T is the ratio of terrestrial to extraterrestrial radiation. Much of India receives ≈ 4–7 kWh/m² per day (peak sun hours)." },
        { id: "inst", type: "table", caption: "Instruments", headers: ["Instrument", "Measures"], rows: [["Pyranometer", "Global radiation on a plane (diffuse with a shading ring)"], ["Pyrheliometer", "Direct beam at normal incidence (with tracking)"], ["Sunshine recorder (Campbell–Stokes)", "Duration of bright sunshine"]] },
      ],
      mcqs: [
        ["EASY", "Global radiation is measured with a", ["pyranometer", "pyrheliometer", "anemometer", "barometer"], "A", "Hemispherical.", "Instruments"],
        ["EASY", "Beam radiation at normal incidence is measured with a", ["pyrheliometer", "pyranometer", "sunshine recorder", "thermocouple only"], "A", "Tracking.", "Instruments"],
        ["MEDIUM", "At a solar zenith angle of 60°, the air mass is", ["2", "1", "1.5", "0.5"], "A", "1/cos 60°.", "Air mass"],
        ["MEDIUM", "Global horizontal irradiance equals", ["beam plus diffuse components", "beam only", "diffuse only", "reflected only"], "A", "Components.", "Components"],
        ["HARD", "Standard PV test conditions use the spectrum", ["AM 1.5", "AM 0", "AM 3", "AM 10"], "A", "STC.", "Air mass"],
        ["HARD", "The clearness index is the ratio of", ["terrestrial to extraterrestrial radiation", "diffuse to beam", "beam to global", "sunshine hours to day length"], "A", "K_T.", "Components"],
      ],
    },
    "Solar thermal collectors": {
      lesson: [
        { id: "f", type: "formula", label: "Hottel–Whillier–Bliss", expression: "Q_u = A_c F_R[(τα)G − U_L(T_i − T_a)];  η = F_R(τα) − F_RU_L(T_i − T_a)/G;  optical efficiency = τα;  concentration ratio C = A_aperture/A_receiver" },
        { id: "types", type: "table", caption: "Collector types", headers: ["Type", "Features"], rows: [["Flat-plate", "Absorber with selective coating (high α, low ε), glazing, insulation; up to ≈ 80 °C"], ["Evacuated tube", "Vacuum suppresses convection losses; higher temperatures"], ["Solar air heater", "Low heat-transfer coefficient; fins and roughness used"], ["Parabolic trough", "Line focus, single-axis tracking, ≈ 400 °C"], ["Dish and central tower", "Point focus, two-axis tracking, very high temperatures"], ["Linear Fresnel", "Flat mirror strips, line focus"]] },
        { id: "ex", type: "example", title: "Efficiency", question: "F_R(τα) = 0.7, F_RU_L = 5 W/m²K, T_i − T_a = 40 K, G = 800 W/m².", steps: ["η = 0.7 − 5 × 40/800"], answer: "0.45" },
      ],
      mcqs: [
        ["EASY", "Selective coatings on absorbers have", ["high solar absorptance and low thermal emittance", "low absorptance", "high emittance", "high reflectance"], "A", "Reduce losses.", "Flat-plate"],
        ["EASY", "Concentrating collectors require mainly", ["beam radiation and tracking", "diffuse radiation", "no sunlight", "night operation"], "A", "Focus.", "Concentrators"],
        ["MEDIUM", "Collector efficiency falls as", ["inlet-to-ambient temperature difference rises", "irradiance rises", "τα rises", "F_R rises"], "A", "Loss term.", "Performance"],
        ["MEDIUM", "Parabolic trough collectors have a", ["line focus with single-axis tracking", "point focus", "no tracking", "flat absorber"], "A", "Geometry.", "Concentrators"],
        ["HARD", "With F_R(τα) = 0.7, F_RU_L = 5, ΔT = 40 K and G = 800 W/m², efficiency is", ["0.45", "0.70", "0.25", "0.55"], "A", "HWB.", "Performance"],
        ["HARD", "Evacuated tube collectors outperform flat plates at high temperature because they", ["suppress convection losses", "absorb more light", "use concentration", "track the sun"], "A", "Vacuum.", "Types"],
      ],
    },
    "Solar photovoltaics: I–V characteristics, fill factor and efficiency": {
      lesson: [
        { id: "f", type: "formula", label: "Cell equations", expression: "I = I_L − I₀[exp(qV/nkT) − 1];  V_oc = (nkT/q) ln(I_L/I₀ + 1);  FF = P_max/(V_oc I_sc);  η = FF·V_oc·I_sc/(G·A)" },
        { id: "txt", type: "text", heading: "Characteristics", body: "Ratings are at standard test conditions (1000 W/m², 25 °C, AM 1.5). Short-circuit current scales with irradiance; open-circuit voltage falls with temperature (power ≈ −0.4%/°C for crystalline silicon). Cells in series add voltage, in parallel add current; bypass diodes limit shading losses. Fill factor is ≈ 0.75–0.85 for silicon; the single-junction Shockley–Queisser limit is ≈ 33%." },
        { id: "ex", type: "example", title: "Module", question: "V_oc = 40 V, I_sc = 9 A, FF = 0.75, area 1.6 m² at 1000 W/m².", steps: ["P_max = 0.75 × 40 × 9 = 270 W", "η = 270/1600"], answer: "270 W; ≈ 16.9%" },
      ],
      mcqs: [
        ["EASY", "Connecting PV cells in series increases", ["voltage", "current", "fill factor", "irradiance"], "A", "Series.", "Connections"],
        ["EASY", "Standard test conditions specify irradiance of", ["1000 W/m²", "800 W/m²", "1361 W/m²", "500 W/m²"], "A", "STC.", "Ratings"],
        ["MEDIUM", "Fill factor is defined as", ["P_max/(V_oc I_sc)", "V_oc/I_sc", "I_sc/V_oc", "P_max × V_oc"], "A", "Squareness.", "Fill factor"],
        ["MEDIUM", "Rising cell temperature mainly reduces", ["open-circuit voltage", "short-circuit current strongly", "fill factor to zero", "band gap to zero"], "A", "−2 mV/°C.", "Characteristics"],
        ["HARD", "A module with V_oc = 40 V, I_sc = 9 A, FF = 0.75 and area 1.6 m² has efficiency about", ["16.9%", "22.5%", "12%", "27%"], "A", "270/1600.", "Efficiency"],
        ["HARD", "Bypass diodes in PV modules are used to", ["limit losses and hot spots under partial shading", "increase voltage", "store energy", "convert DC to AC"], "A", "Shading.", "Connections"],
      ],
    },
    "PV system sizing and maximum power point tracking": {
      lesson: [
        { id: "f", type: "formula", label: "Sizing", expression: "array power = daily load energy/(peak sun hours × derating factor);  battery capacity (Ah) = load (Wh/day) × days of autonomy/(system voltage × DoD × battery efficiency)" },
        { id: "ex", type: "example", title: "Off-grid system", question: "Load 2 kWh/day, 5 peak sun hours, derating 0.8; 2 days of autonomy at 24 V and 50% DoD.", steps: ["Array = 2000/(5 × 0.8) = 500 W", "Battery = 2000 × 2/(24 × 0.5) ≈ 333 Ah"], answer: "500 Wp and ≈ 333 Ah" },
        { id: "mppt", type: "text", heading: "MPPT", body: "Because the maximum power point shifts with irradiance and temperature, a DC–DC converter adjusts the operating voltage to keep the array at P_max. Common algorithms: perturb and observe (step voltage, keep direction if power rises) and incremental conductance (dI/dV = −I/V at MPP). Load factor and inverter sizing complete the design." },
      ],
      mcqs: [
        ["EASY", "MPPT stands for", ["maximum power point tracking", "minimum power point tracking", "maximum panel power test", "module peak power temperature"], "A", "Controller.", "MPPT"],
        ["EASY", "Days of autonomy determine the size of the", ["battery bank", "PV array tilt", "inverter frequency", "wiring colour"], "A", "Storage.", "Sizing"],
        ["MEDIUM", "A 2 kWh/day load with 5 peak sun hours and derating 0.8 needs an array of", ["500 W", "400 W", "2000 W", "250 W"], "A", "2000/(5 × 0.8).", "Sizing"],
        ["MEDIUM", "At the maximum power point, incremental conductance satisfies", ["dI/dV = −I/V", "dI/dV = 0", "I = 0", "V = 0"], "A", "dP/dV = 0.", "MPPT"],
        ["HARD", "2 kWh/day, 2 days of autonomy, 24 V and 50% DoD require battery capacity of about", ["333 Ah", "167 Ah", "83 Ah", "667 Ah"], "A", "4000/(12).", "Sizing"],
        ["HARD", "In perturb-and-observe MPPT, if power falls after a voltage step the controller", ["reverses the perturbation direction", "keeps stepping the same way", "shuts down", "doubles current"], "A", "Hill climbing.", "MPPT"],
      ],
    },
    "Biomass energy conversion": {
      lesson: [
        { id: "res", type: "text", heading: "Resources and properties", body: "Biomass includes agricultural residues, forest wastes, energy crops, animal dung and organic municipal waste, composed of cellulose, hemicellulose and lignin. It is characterised by proximate analysis (moisture, volatile matter, fixed carbon, ash), ultimate analysis and calorific value (≈ 15–20 MJ/kg dry)." },
        { id: "rt", type: "table", caption: "Conversion routes", headers: ["Route", "Products"], rows: [["Combustion", "Heat, steam, power"], ["Gasification (equivalence ratio ≈ 0.25–0.3)", "Producer gas (CO, H₂, CH₄, N₂)"], ["Pyrolysis (slow or fast)", "Char, bio-oil, gas"], ["Torrefaction", "Energy-densified solid fuel"], ["Anaerobic digestion", "Biogas (≈ 55–65% CH₄, ≈ 21 MJ/m³) and digestate"], ["Fermentation", "Bioethanol"], ["Transesterification", "Biodiesel (FAME) with glycerol by-product"]] },
      ],
      mcqs: [
        ["EASY", "Biogas consists mainly of", ["methane and carbon dioxide", "hydrogen and oxygen", "carbon monoxide and nitrogen", "propane"], "A", "Anaerobic digestion.", "Biochemical"],
        ["EASY", "Biodiesel is produced by", ["transesterification of oils", "gasification", "pyrolysis of wood", "fermentation of sugar"], "A", "FAME.", "Routes"],
        ["MEDIUM", "Gasifiers typically operate at an equivalence ratio of about", ["0.25–0.3", "1.0", "2.0", "0.01"], "A", "Partial oxidation.", "Thermochemical"],
        ["MEDIUM", "Fast pyrolysis mainly yields", ["bio-oil", "biogas", "ethanol", "glycerol"], "A", "Liquid product.", "Thermochemical"],
        ["HARD", "Biogas with 60% methane has a calorific value of about", ["21 MJ/m³", "36 MJ/m³", "10 MJ/m³", "50 MJ/m³"], "A", "0.6 × 35.8.", "Biochemical"],
        ["HARD", "The by-product of biodiesel production is", ["glycerol", "methanol only", "ethanol", "char"], "A", "Transesterification.", "Routes"],
      ],
    },
    "Wind energy: resources, Betz limit and turbines": {
      lesson: [
        { id: "f", type: "formula", label: "Wind power", expression: "P = ½ρAV³C_p;  Betz limit C_p,max = 16/27 ≈ 0.593;  tip-speed ratio λ = ωR/V;  shear: V₂/V₁ = (z₂/z₁)^α (α ≈ 1/7)" },
        { id: "ex", type: "example", title: "Turbine output", question: "Rotor radius 40 m, V = 10 m/s, ρ = 1.225 kg/m³, C_p = 0.45.", steps: ["A = π × 40² ≈ 5027 m²", "Wind power ≈ 3.08 MW; output ≈ 1.39 MW"], answer: "≈ 1.4 MW" },
        { id: "tur", type: "text", heading: "Turbines and resources", body: "Horizontal-axis turbines dominate; vertical-axis designs include Darrieus (lift) and Savonius (drag). Power curves show cut-in (≈ 3–4 m/s), rated (≈ 12 m/s) and cut-out (≈ 25 m/s) speeds, controlled by pitch and yaw. Wind speeds follow Weibull (Rayleigh) distributions; capacity factor = actual/rated energy. Blades use twisted airfoils; generators include DFIG and permanent-magnet synchronous machines." },
      ],
      mcqs: [
        ["EASY", "Wind power varies with wind speed as", ["V³", "V²", "V", "√V"], "A", "Kinetic energy flux.", "Power"],
        ["EASY", "The Betz limit is about", ["59.3%", "100%", "45%", "33%"], "A", "16/27.", "Betz"],
        ["MEDIUM", "Doubling wind speed increases available power by a factor of", ["8", "2", "4", "16"], "A", "Cube.", "Power"],
        ["MEDIUM", "Savonius rotors operate mainly by", ["drag", "lift", "buoyancy", "magnetism"], "A", "VAWT.", "Turbines"],
        ["HARD", "A 40 m radius rotor at 10 m/s with C_p = 0.45 produces about", ["1.4 MW", "3.1 MW", "0.14 MW", "14 MW"], "A", "½ρAV³C_p.", "Power"],
        ["HARD", "The Betz limit corresponds to an axial induction factor of", ["1/3", "1/2", "1/4", "2/3"], "A", "Actuator disc.", "Betz"],
      ],
    },
    "Hydropower resources and plants": {
      lesson: [
        { id: "f", type: "formula", label: "Power", expression: "P = η ρ g Q H;  specific speed N_s = N√P/H^(5/4) guides turbine choice" },
        { id: "ex", type: "example", title: "Plant output", question: "Q = 10 m³/s, H = 100 m, η = 0.9.", steps: ["P = 0.9 × 1000 × 9.81 × 10 × 100"], answer: "≈ 8.8 MW" },
        { id: "tab", type: "table", caption: "Classification and components", headers: ["Item", "Notes"], rows: [["High head", "Pelton (impulse)"], ["Medium head", "Francis"], ["Low head", "Kaplan / propeller"], ["Scheme types", "Run-of-river, storage, pumped storage"], ["Size (India)", "Small hydro up to 25 MW; micro ≤ 100 kW"], ["Components", "Dam/weir, penstock, surge tank, turbine, draft tube, tailrace"]] },
      ],
      mcqs: [
        ["EASY", "Hydropower output is proportional to", ["flow rate × head", "head only", "flow rate only", "rainfall"], "A", "ρgQH.", "Power"],
        ["EASY", "High-head plants typically use", ["Pelton turbines", "Kaplan turbines", "propeller turbines", "bulb turbines"], "A", "Impulse.", "Turbines"],
        ["MEDIUM", "Q = 10 m³/s, H = 100 m and η = 0.9 give about", ["8.8 MW", "88 MW", "0.88 MW", "9.8 MW"], "A", "Calculation.", "Power"],
        ["MEDIUM", "Pumped storage plants serve mainly to", ["store energy for peak demand", "generate base load only", "irrigate fields", "control floods only"], "A", "Storage.", "Schemes"],
        ["HARD", "Surge tanks protect penstocks from", ["water hammer", "cavitation", "sedimentation", "freezing"], "A", "Pressure surges.", "Components"],
        ["HARD", "In India, small hydro covers capacities up to", ["25 MW", "100 kW", "1 MW", "250 MW"], "A", "MNRE.", "Classification"],
      ],
    },
  },

  "Energy Storage, Economics, Environment and Efficiency": {
    "Batteries: capacity, C-rate, state of charge and state of health": {
      lesson: [
        { id: "def", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Capacity", "Ah; energy = Ah × nominal voltage"], ["C-rate", "Current relative to capacity: 1C empties in 1 h, 0.5C in 2 h"], ["State of charge (SOC)", "Remaining/rated capacity"], ["Depth of discharge (DoD)", "1 − SOC"], ["State of health (SOH)", "Present maximum capacity/original"], ["Efficiency", "Coulombic and round-trip energy efficiency; Peukert effect in lead–acid"]] },
        { id: "chem", type: "text", heading: "Chemistries", body: "Lead–acid (2 V/cell, ≈ 30–40 Wh/kg, cheap), lithium-ion (≈ 3.6–3.7 V/cell, ≈ 150–250 Wh/kg; LFP, NMC), NiMH, flow batteries (vanadium redox; power and energy scale independently) and supercapacitors (high power, low energy)." },
        { id: "ex", type: "example", title: "C-rate", question: "A 12 V, 100 Ah battery discharged at 0.5C.", steps: ["Current 50 A for 2 h", "Energy 1.2 kWh"], answer: "50 A; 1.2 kWh" },
      ],
      mcqs: [
        ["EASY", "A 1C discharge rate empties a battery in about", ["1 hour", "2 hours", "10 hours", "30 minutes"], "A", "Definition.", "C-rate"],
        ["EASY", "A 12 V, 100 Ah battery stores about", ["1.2 kWh", "12 kWh", "0.12 kWh", "100 Wh"], "A", "V × Ah.", "Capacity"],
        ["MEDIUM", "State of health compares", ["present maximum capacity to original capacity", "SOC to DoD", "voltage to current", "charge to discharge time"], "A", "Ageing.", "SOH"],
        ["MEDIUM", "A 100 Ah battery at 0.5C delivers", ["50 A for 2 h", "100 A for 1 h", "200 A for 0.5 h", "25 A for 4 h"], "A", "C-rate.", "C-rate"],
        ["HARD", "Flow batteries are attractive for grid storage because", ["power and energy capacity can be sized independently", "they have the highest energy density", "they need no pumps", "they are tiny"], "A", "Tank volume.", "Chemistries"],
        ["HARD", "Nominal cell voltage of lithium-ion is about", ["3.6–3.7 V", "2 V", "1.2 V", "12 V"], "A", "Chemistry.", "Chemistries"],
      ],
    },
    "Thermal energy storage and round-trip efficiency": {
      lesson: [
        { id: "f", type: "formula", label: "Storage relations", expression: "sensible Q = m cₚ ΔT;  latent Q = m L;  round-trip efficiency = energy recovered/energy stored;  standby loss = UAΔT" },
        { id: "tab", type: "table", caption: "Types", headers: ["Type", "Examples"], rows: [["Sensible", "Water tanks (stratified), rock beds, molten salt (≈ 290–565 °C in CSP)"], ["Latent", "Phase change materials: paraffins, salt hydrates, ice storage"], ["Thermochemical", "Reversible reactions, sorption"]] },
        { id: "ex", type: "example", title: "Water store", question: "1000 kg of water heated by 40 K.", steps: ["Q = 1000 × 4.18 × 40 kJ = 167 MJ"], answer: "≈ 46 kWh" },
      ],
      mcqs: [
        ["EASY", "Phase change materials store heat mainly as", ["latent heat", "sensible heat only", "chemical energy only", "electricity"], "A", "Melting.", "Latent"],
        ["EASY", "Concentrated solar plants commonly store heat in", ["molten salt", "lithium batteries", "compressed air", "hydrogen only"], "A", "Sensible storage.", "Sensible"],
        ["MEDIUM", "1000 kg of water heated by 40 K stores about", ["46 kWh", "4.6 kWh", "460 kWh", "167 kWh"], "A", "167 MJ/3.6.", "Sensible"],
        ["MEDIUM", "Thermal stratification in hot-water tanks", ["improves useful energy delivery", "reduces efficiency always", "has no effect", "causes freezing"], "A", "Hot water at top.", "Sensible"],
        ["HARD", "A PCM with L = 200 kJ/kg, mass 100 kg, stores latent heat of", ["20 MJ", "2 MJ", "200 MJ", "0.2 MJ"], "A", "mL.", "Latent"],
        ["HARD", "Round-trip efficiency of storage is the ratio of", ["energy recovered to energy stored", "power to energy", "charge time to discharge time", "mass to volume"], "A", "Definition.", "Efficiency"],
      ],
    },
    "Time value of money: payback, present worth and capital recovery": {
      lesson: [
        { id: "f", type: "formula", label: "Factors (interest rate i, n years)", expression: "simple payback = investment/annual savings;  P = F/(1 + i)ⁿ;  uniform series P/A = [(1 + i)ⁿ − 1]/[i(1 + i)ⁿ];  CRF = i(1 + i)ⁿ/[(1 + i)ⁿ − 1]" },
        { id: "ex", type: "example", title: "Simple payback and CRF", question: "₹1 lakh investment saving ₹25,000/yr; CRF at 10% over 10 years.", steps: ["Payback = 4 years", "CRF = 0.1 × 1.1¹⁰/(1.1¹⁰ − 1) ≈ 0.163"], answer: "4 years; CRF ≈ 0.163" },
        { id: "note", type: "callout", variant: "note", body: "Simple payback ignores the time value of money and savings beyond the payback period. Real discount rates remove inflation from nominal rates." },
      ],
      mcqs: [
        ["EASY", "Simple payback equals", ["investment/annual savings", "annual savings/investment", "NPV/investment", "investment × life"], "A", "Definition.", "Payback"],
        ["EASY", "A rupee received in the future is worth", ["less today", "more today", "the same", "nothing"], "A", "Discounting.", "TVM"],
        ["MEDIUM", "₹1 lakh saving ₹25,000 per year has a simple payback of", ["4 years", "2.5 years", "25 years", "0.25 years"], "A", "1,00,000/25,000.", "Payback"],
        ["MEDIUM", "The capital recovery factor converts", ["a present sum into equal annual payments", "annual payments into future value", "nominal into real rate", "energy into money"], "A", "Annualisation.", "CRF"],
        ["HARD", "CRF at 10% for 10 years is about", ["0.163", "0.1", "0.259", "0.061"], "A", "Formula.", "CRF"],
        ["HARD", "A key weakness of simple payback is that it", ["ignores the time value of money and later savings", "is too complex", "uses discount rates", "needs NPV"], "A", "Limitation.", "Payback"],
      ],
    },
    "NPV, IRR, life-cycle cost and levelised cost of energy": {
      lesson: [
        { id: "f", type: "formula", label: "Measures", expression: "NPV = ΣCFₜ/(1 + i)ᵗ − C₀;  IRR: NPV = 0;  LCC = initial + PV(O&M, fuel, replacements) − PV(salvage);  LCOE = (C·CRF + annual O&M + fuel)/annual energy;  CSE = (investment × CRF)/annual energy saved" },
        { id: "ex", type: "example", title: "LCOE and CSE", question: "Plant capital ₹5 crore, CRF 0.1, O&M ₹10 lakh/yr, output 15 lakh kWh/yr; and an efficiency measure costing ₹1 lakh (CRF 0.163) saving 5000 kWh/yr.", steps: ["LCOE = (50 + 10) lakh/15 lakh kWh = ₹4/kWh", "CSE = 16,300/5000 ≈ ₹3.26/kWh"], answer: "₹4/kWh; ₹3.26/kWh (worth doing if tariff is higher)" },
      ],
      mcqs: [
        ["EASY", "A project is worthwhile if its NPV is", ["positive", "negative", "zero only", "undefined"], "A", "Value.", "NPV"],
        ["EASY", "IRR is the discount rate at which", ["NPV equals zero", "payback is one year", "LCOE is minimum", "CRF equals one"], "A", "Definition.", "IRR"],
        ["MEDIUM", "LCOE represents the", ["average lifetime cost per unit of energy", "capital cost only", "fuel price", "tariff"], "A", "Levelised.", "LCOE"],
        ["MEDIUM", "An efficiency measure is attractive if its cost of saved energy is", ["below the energy tariff", "above the tariff", "zero", "negative always"], "A", "Comparison.", "CSE"],
        ["HARD", "Capital ₹5 crore, CRF 0.1, O&M ₹10 lakh and 15 lakh kWh/yr give LCOE of", ["₹4/kWh", "₹3.33/kWh", "₹0.4/kWh", "₹40/kWh"], "A", "60 lakh/15 lakh.", "LCOE"],
        ["HARD", "Life-cycle costing differs from first-cost comparison by including", ["operating, maintenance, replacement and salvage values", "only purchase price", "only taxes", "only fuel"], "A", "Whole life.", "LCC"],
      ],
    },
    "Energy auditing methodology": {
      lesson: [
        { id: "fw", type: "text", heading: "Framework", body: "The Energy Conservation Act 2001 set up the Bureau of Energy Efficiency; designated consumers must conduct mandatory audits by accredited auditors and participate in the Perform, Achieve and Trade (PAT) scheme (tradable ESCerts). ISO 50001 specifies energy management systems." },
        { id: "steps", type: "table", caption: "Audit methodology", headers: ["Step", "Activity"], rows: [["Pre-audit", "Data on energy bills, production, equipment"], ["Trend analysis", "Specific energy consumption (SEC = energy/production), benchmarking"], ["Measurements", "Power analysers, flue-gas analysers, thermography, lux meters, flow meters"], ["Energy balance", "Sankey diagrams of energy flows"], ["ECM identification", "Energy conservation measures with costs and savings"], ["Report and M&V", "Implementation plan, measurement and verification"]] },
        { id: "ex", type: "example", title: "Specific energy consumption", question: "2 lakh kWh used to produce 1000 t.", steps: ["SEC = 200,000/1000"], answer: "200 kWh/t" },
      ],
      mcqs: [
        ["EASY", "India's Bureau of Energy Efficiency was created under the", ["Energy Conservation Act, 2001", "Electricity Act, 2003", "Factories Act", "Environment Protection Act"], "A", "BEE.", "Framework"],
        ["EASY", "Specific energy consumption is", ["energy per unit of production", "energy per employee", "cost per kWh", "production per hour"], "A", "SEC.", "Indicators"],
        ["MEDIUM", "2 lakh kWh for 1000 t of product gives SEC of", ["200 kWh/t", "20 kWh/t", "2000 kWh/t", "0.2 kWh/t"], "A", "Ratio.", "Indicators"],
        ["MEDIUM", "The PAT scheme issues tradable", ["energy saving certificates (ESCerts)", "carbon credits only", "RECs only", "bonds"], "A", "Market mechanism.", "Framework"],
        ["HARD", "Energy management systems are standardised in", ["ISO 50001", "ISO 9001", "ISO 14001", "ISO 22000"], "A", "Standard.", "Framework"],
        ["HARD", "Infrared thermography in audits is used to find", ["insulation losses and electrical hot spots", "water hardness", "noise", "air humidity only"], "A", "Temperature imaging.", "Measurements"],
      ],
    },
    "Energy-efficient motors and demand-side management": {
      lesson: [
        { id: "mot", type: "text", heading: "Motors", body: "Motors use most industrial electricity. Losses: stator and rotor copper losses, iron losses, friction and windage, stray losses. Efficiency classes IE1–IE4 (IEC 60034-30). Efficiency is tested by direct loading or indirectly from no-load and slip measurements; motors are inefficient at light load. Variable-frequency drives on centrifugal pumps and fans exploit affinity laws (power ∝ speed³)." },
        { id: "f", type: "formula", label: "Power factor correction", expression: "capacitor kVAR = kW(tan φ₁ − tan φ₂)" },
        { id: "ex", type: "example", title: "Savings", question: "100 kW load raised from PF 0.7 to 0.95; a fan slowed to 80% speed.", steps: ["kVAR = 100(1.020 − 0.329) ≈ 69", "Fan power = 0.8³ = 51% of original"], answer: "≈ 69 kVAR; ≈ 49% saving" },
        { id: "dsm", type: "callout", variant: "note", body: "Demand-side management: load shifting, peak clipping, valley filling, conservation, time-of-day tariffs, demand response and maximum-demand control." },
      ],
      mcqs: [
        ["EASY", "VFDs save energy in pumps and fans because power varies with", ["speed cubed", "speed", "speed squared only for flow", "voltage only"], "A", "Affinity laws.", "Motors"],
        ["EASY", "Capacitor banks are installed to improve", ["power factor", "frequency", "voltage harmonics only", "motor speed"], "A", "Reactive power.", "Power factor"],
        ["MEDIUM", "Reducing fan speed to 80% reduces power to about", ["51%", "80%", "64%", "20%"], "A", "0.8³.", "Motors"],
        ["MEDIUM", "Shifting load from peak to off-peak hours is", ["load shifting", "peak creation", "valley filling only", "conservation"], "A", "DSM.", "DSM"],
        ["HARD", "Improving a 100 kW load's PF from 0.7 to 0.95 requires about", ["69 kVAR", "100 kVAR", "33 kVAR", "142 kVAR"], "A", "kW(tan φ₁ − tan φ₂).", "Power factor"],
        ["HARD", "The highest common IEC motor efficiency class listed here is", ["IE4", "IE1", "IE2", "IE3"], "A", "Super premium.", "Motors"],
      ],
    },
    "Efficiency of thermal and mechanical systems": {
      lesson: [
        { id: "tab", type: "table", caption: "Opportunities", headers: ["System", "Measures"], rows: [["Insulation", "Economic thickness; critical radius r_c = k/h for small pipes"], ["Boilers and steam", "Excess-air control (O₂ trim), blowdown control, steam traps, condensate recovery, leak repair; efficiency by direct and indirect methods"], ["Waste heat recovery", "Economisers, recuperators, heat wheels, heat pumps, cogeneration"], ["Compressed air", "Fix leaks, lower pressure (≈ 1 bar less saves ≈ 6–7%), cool intake air"], ["Pumps and fans", "Avoid throttling; VFDs, impeller trimming"], ["Refrigeration", "kW/TR improvement, condenser cleanliness"], ["Cooling towers", "Effectiveness = range/(range + approach)"]] },
        { id: "ex", type: "example", title: "Cooling tower", question: "Inlet 40 °C, outlet 32 °C, wet bulb 28 °C.", steps: ["Range 8 K, approach 4 K", "Effectiveness = 8/12"], answer: "≈ 67%" },
      ],
      mcqs: [
        ["EASY", "The single biggest waste in compressed air systems is usually", ["leaks", "intake filters", "pipe colour", "dryers"], "A", "Common.", "Compressed air"],
        ["EASY", "Economisers recover heat from", ["boiler flue gases", "cooling water", "lighting", "motors"], "A", "Feedwater heating.", "Waste heat"],
        ["MEDIUM", "A cooling tower with range 8 K and approach 4 K has effectiveness", ["67%", "50%", "33%", "200%"], "A", "8/12.", "Cooling towers"],
        ["MEDIUM", "Throttling a pump to reduce flow is inefficient compared with", ["speed control by VFD", "adding a bypass", "larger impellers", "running two pumps"], "A", "Wasted head.", "Pumps"],
        ["HARD", "For an insulated pipe with k = 0.04 W/m·K and h = 10 W/m²·K, the critical radius is", ["4 mm", "40 mm", "0.4 mm", "4 cm"], "A", "k/h.", "Insulation"],
        ["HARD", "Excess air in boilers is controlled by measuring flue-gas", ["O₂", "SO₂", "particulates", "N₂"], "A", "O₂ trim.", "Boilers"],
      ],
    },
  },
};
