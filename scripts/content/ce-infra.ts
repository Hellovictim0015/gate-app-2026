// CE · Environmental, Transportation and Geomatics Engineering, and Construction Materials and Management:
// lessons and practice MCQs (original content). Indian practice follows IS 10500, CPCB, IRC and IS 10262.
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CE_INFRA: Record<string, Record<string, TopicContent>> = {
  "Water Supply": {
    "Water quality and standards": {
      lesson: [
        { id: "params", type: "table", caption: "Parameters", headers: ["Group", "Examples"], rows: [["Physical", "Turbidity (NTU), colour, taste, TDS"], ["Chemical", "pH, hardness, alkalinity, fluoride, nitrate, chloride"], ["Biological", "Coliforms (E. coli) as faecal indicators; MPN"]] },
        { id: "is", type: "text", heading: "IS 10500 (selected)", body: "Fluoride acceptable 1.0 mg/L (permissible 1.5); nitrate 45 mg/L; total hardness 200 mg/L as CaCO₃ (600 permissible); pH 6.5–8.5; no E. coli in 100 mL." },
        { id: "caco3", type: "formula", label: "Expressing as CaCO₃", expression: "mg/L as CaCO₃ = mg/L of ion × 50/(equivalent weight);  Ca 20, Mg 12.15, HCO₃ 61", note: "Carbonate hardness = lesser of hardness and alkalinity; the rest is non-carbonate." },
      ],
      mcqs: [
        ["EASY", "The acceptable fluoride limit in IS 10500 is", ["1.0 mg/L", "0.1 mg/L", "5 mg/L", "45 mg/L"], "A", "Permissible 1.5 mg/L.", "Standards"],
        ["EASY", "The standard indicator of faecal contamination is", ["coliform bacteria", "algae", "dissolved oxygen", "turbidity"], "A", "E. coli.", "Biological"],
        ["MEDIUM", "Water with 40 mg/L Ca²⁺ and 24.3 mg/L Mg²⁺ has a total hardness of", ["200 mg/L as CaCO₃", "64.3 mg/L", "100 mg/L as CaCO₃", "300 mg/L as CaCO₃"], "A", "100 + 100.", "Hardness"],
        ["MEDIUM", "At pH 9, the hydroxide ion concentration is", ["10⁻⁵ mol/L", "10⁻⁹ mol/L", "10⁻⁷ mol/L", "10⁻⁴ mol/L"], "A", "pOH = 5.", "pH"],
        ["HARD", "122 mg/L of HCO₃⁻ expressed as alkalinity is", ["100 mg/L as CaCO₃", "122 mg/L as CaCO₃", "61 mg/L as CaCO₃", "200 mg/L as CaCO₃"], "A", "122 × 50/61.", "Alkalinity"],
        ["HARD", "Hardness 200 and alkalinity 150 mg/L (as CaCO₃) mean non-carbonate hardness of", ["50 mg/L", "150 mg/L", "200 mg/L", "350 mg/L"], "A", "200 − 150.", "Hardness"],
      ],
    },
    "Water demand": {
      lesson: [
        { id: "rate", type: "text", heading: "Per-capita demand", body: "IS 1172 suggests 135 lpcd for towns with full sewerage. Peak factors: maximum daily ≈ 1.8 × average, maximum hourly ≈ 2.7 × average." },
        { id: "pop", type: "table", caption: "Population forecasting", headers: ["Method", "Assumes"], rows: [["Arithmetic increase", "Constant increase per decade"], ["Geometric increase", "Constant percentage growth"], ["Incremental increase", "Increase itself grows steadily"]] },
        { id: "fire", type: "formula", label: "Fire demand (Kuichling)", expression: "Q = 3182 √P  L/min,  P in thousands" },
      ],
      mcqs: [
        ["EASY", "IS 1172 recommends, for towns with full sewerage,", ["135 lpcd", "70 lpcd", "200 lpcd", "40 lpcd"], "A", "Domestic demand.", "Demand"],
        ["EASY", "Maximum hourly demand is about", ["2.7 × average", "1.8 × average", "1.5 × average", "4 × average"], "A", "Peak factor.", "Peaks"],
        ["MEDIUM", "100 000 people at 135 lpcd need", ["13.5 MLD", "1.35 MLD", "135 MLD", "27 MLD"], "A", "1.35 × 10⁷ L/day.", "Demand"],
        ["MEDIUM", "Populations of 50 000, 60 000 and 70 000 in 1990, 2000 and 2010 give an arithmetic forecast for 2030 of", ["90 000", "80 000", "100 000", "84 000"], "A", "+10 000 per decade.", "Forecasting"],
        ["HARD", "Growth from 50 000 to 60 000 to 72 000 over two decades gives a geometric forecast two decades later of about", ["103 700", "96 000", "86 400", "120 000"], "A", "72 000 × 1.2².", "Forecasting"],
        ["HARD", "Kuichling's fire demand for a population of 100 000 is about", ["31 800 L/min", "3180 L/min", "10 000 L/min", "318 000 L/min"], "A", "3182 × √100.", "Fire demand"],
      ],
    },
    "Sedimentation and coagulation": {
      lesson: [
        { id: "sor", type: "formula", label: "Settling tanks", expression: "surface overflow rate = Q/A;  detention time = V/Q;  fraction removed of particles with v_s < SOR = v_s/SOR" },
        { id: "ideal", type: "text", heading: "Ideal settling", body: "Removal in an ideal tank depends on the overflow rate, not the depth. Particles settling at or above the overflow rate are fully removed." },
        { id: "coag", type: "text", heading: "Coagulation and flocculation", body: "Alum (or ferric salts) neutralises colloid charge; slow mixing builds flocs. The dose is fixed by a jar test; daily coagulant = dose × flow." },
      ],
      mcqs: [
        ["EASY", "Removal in an ideal settling tank depends on", ["the surface overflow rate", "the tank depth", "the inlet pipe size", "the outlet weir height"], "A", "Hazen's theory.", "Ideal settling"],
        ["EASY", "The most common coagulant is", ["alum", "chlorine", "lime only", "ozone"], "A", "Aluminium sulphate.", "Coagulation"],
        ["MEDIUM", "10 MLD through a 20 × 10 m tank gives an overflow rate of", ["50 m³/m²·day", "100 m³/m²·day", "25 m³/m²·day", "500 m³/m²·day"], "A", "10 000/200.", "Overflow rate"],
        ["MEDIUM", "The same tank 3 m deep has a detention time of about", ["1.44 h", "3 h", "0.72 h", "2.4 h"], "A", "600/(10 000/24).", "Detention time"],
        ["HARD", "Particles settling at 25 m/day in that tank are removed to about", ["50%", "100%", "25%", "0%"], "A", "25/50.", "Partial removal"],
        ["HARD", "An alum dose of 20 mg/L for 10 MLD needs per day", ["200 kg", "20 kg", "2000 kg", "2 kg"], "A", "20 g/m³ × 10⁴ m³.", "Dose"],
      ],
    },
    "Filtration and disinfection": {
      lesson: [
        { id: "filt", type: "table", caption: "Filters", headers: ["Filter", "Rate", "Cleaning"], rows: [["Slow sand", "≈ 2.5 m³/m²·day", "Scraping the top layer"], ["Rapid sand", "≈ 100–150 m³/m²·day", "Backwashing"]] },
        { id: "cl", type: "text", heading: "Chlorination", body: "Dose = chlorine demand + residual; about 0.2 mg/L free residual is kept at consumer taps. Past the breakpoint, added chlorine appears as free residual." },
        { id: "chick", type: "formula", label: "Chick's law", expression: "ln(N/N₀) = −k t" },
      ],
      mcqs: [
        ["EASY", "Rapid sand filters are cleaned by", ["backwashing", "scraping only", "chlorination", "draining"], "A", "Reverse flow.", "Filters"],
        ["EASY", "The free chlorine residual kept at consumer taps is about", ["0.2 mg/L", "2 mg/L", "0.01 mg/L", "5 mg/L"], "A", "Protects the network.", "Chlorination"],
        ["MEDIUM", "10 MLD through rapid sand filters at 120 m³/m²·day needs a filter area of about", ["83 m²", "830 m²", "8.3 m²", "4000 m²"], "A", "10 000/120.", "Filter area"],
        ["MEDIUM", "A chlorine dose of 2.5 mg/L for 10 MLD needs per day", ["25 kg", "250 kg", "2.5 kg", "40 kg"], "A", "2.5 × 10⁴ g.", "Chlorination"],
        ["HARD", "With k = 0.1 per minute, 99% kill by Chick's law takes about", ["46 min", "23 min", "10 min", "99 min"], "A", "ln 100/0.1.", "Chick's law"],
        ["HARD", "Free chlorine residual starts to build up", ["after the breakpoint", "before any demand is met", "only with ammonia", "never"], "A", "Breakpoint chlorination.", "Breakpoint"],
      ],
    },
    "Distribution systems": {
      lesson: [
        { id: "layout", type: "table", caption: "Layouts", headers: ["Layout", "Note"], rows: [["Dead end (tree)", "Simple; stagnation at dead ends"], ["Grid iron", "Supply from several directions; reliable"], ["Ring", "Good for well-planned towns"], ["Radial", "Zones fed from reservoirs"]] },
        { id: "press", type: "text", heading: "Pressures and storage", body: "Residual head of about 7 m for one storey, 12 m for two and 17 m for three. Balancing storage absorbs the difference between pumping and demand (mass curve). Hazen–Williams: V = 0.849 C R^0.63 S^0.54, so Q ∝ D^2.63 at a given slope." },
      ],
      mcqs: [
        ["EASY", "A dead-end distribution system suffers from", ["stagnation at dead ends", "too many valves", "high reliability", "no pressure losses"], "A", "Water sits still.", "Layouts"],
        ["EASY", "The most reliable layout for supply during repairs is", ["grid iron", "dead end", "single main", "radial with one main"], "A", "Multiple paths.", "Layouts"],
        ["MEDIUM", "A three-storey building needs a residual head of about", ["17 m", "7 m", "12 m", "30 m"], "A", "7 + 5 + 5.", "Pressures"],
        ["MEDIUM", "Pumping a day's demand in 8 hours while demand is uniform over 24 hours needs storage of", ["2/3 of daily demand", "1/3", "1/2", "1/8"], "A", "Pump 3 units/h, use 1 unit/h for 8 h.", "Storage"],
        ["HARD", "At the same hydraulic gradient (Hazen–Williams), doubling a pipe's diameter multiplies its flow by about", ["6.2", "4", "5.7", "8"], "A", "2^2.63.", "Hazen–Williams"],
        ["HARD", "0.1 m³/s in a 0.3 m pipe flows at about", ["1.41 m/s", "0.35 m/s", "2.83 m/s", "1 m/s"], "A", "0.1/0.0707.", "Velocity"],
      ],
    },
  },

  "Wastewater Engineering": {
    "Sewerage and wastewater quantity": {
      lesson: [
        { id: "qty", type: "text", heading: "Quantity", body: "Sewage ≈ 80% of water supplied; peak factors of 2–3 apply. Separate systems carry sewage and storm water apart; combined systems carry both." },
        { id: "vel", type: "text", heading: "Velocities", body: "Self-cleansing velocity about 0.6–0.9 m/s; non-scouring limit about 2.5–3 m/s. A circular sewer has R = D/4 both when full and when half full, so velocity is the same." },
        { id: "man", type: "formula", label: "Manning (full pipe)", expression: "V = (1/n) (D/4)^(2/3) S^(1/2)" },
      ],
      mcqs: [
        ["EASY", "Sewage flow is usually taken as", ["80% of water supplied", "100% of water supplied", "50%", "120%"], "A", "Some water isn't returned.", "Quantity"],
        ["EASY", "The self-cleansing velocity in sewers is about", ["0.6–0.9 m/s", "3–4 m/s", "0.1 m/s", "5 m/s"], "A", "Prevents deposition.", "Velocities"],
        ["MEDIUM", "100 000 people at 135 lpcd produce about", ["10.8 MLD of sewage", "13.5 MLD", "8 MLD", "1.08 MLD"], "A", "0.8 × 13.5.", "Quantity"],
        ["MEDIUM", "Compared with flowing full, a circular sewer flowing half full has a velocity that is", ["the same", "half", "double", "a quarter"], "A", "R = D/4 in both cases.", "Partial flow"],
        ["HARD", "10.8 MLD with a peak factor of 3 peaks at about", ["0.375 m³/s", "0.125 m³/s", "3.75 m³/s", "1.08 m³/s"], "A", "32.4 × 10³/86 400.", "Peak flow"],
        ["HARD", "A 0.6 m sewer (n = 0.013, S = 0.002) flowing full carries about", ["0.27 m³/s", "0.97 m³/s", "0.14 m³/s", "0.55 m³/s"], "A", "V ≈ 0.97 m/s × 0.283 m².", "Manning"],
      ],
    },
    "BOD and wastewater characteristics": {
      lesson: [
        { id: "bod", type: "formula", label: "BOD", expression: "BOD_t = L₀(1 − e^(−kt)) (= L₀(1 − 10^(−k′t)));  dilution test: BOD = (D₁ − D₂)/P" },
        { id: "temp", type: "formula", label: "Temperature correction", expression: "k_T = k₂₀ θ^(T − 20),  θ ≈ 1.047" },
        { id: "note", type: "text", heading: "Notes", body: "The standard test is 5 days at 20 °C. COD exceeds BOD because it also oxidises non-biodegradable matter." },
      ],
      mcqs: [
        ["EASY", "COD is generally", ["greater than BOD", "less than BOD", "equal to BOD", "unrelated to BOD"], "A", "Oxidises more.", "COD"],
        ["EASY", "The standard BOD test runs for", ["5 days at 20 °C", "20 days at 5 °C", "1 day at 35 °C", "3 days at 27 °C"], "A", "BOD₅.", "BOD"],
        ["MEDIUM", "DO falls from 8 to 4 mg/L in a 2% diluted sample. The BOD is", ["200 mg/L", "100 mg/L", "4 mg/L", "400 mg/L"], "A", "4/0.02.", "Dilution"],
        ["MEDIUM", "With k′ = 0.1/day (base 10), BOD₅/BOD_u is about", ["0.68", "0.5", "0.99", "0.39"], "A", "1 − 10^(−0.5).", "BOD curve"],
        ["HARD", "BOD_u = 300 mg/L and k = 0.23/day (base e) give BOD₅ of about", ["205 mg/L", "300 mg/L", "150 mg/L", "95 mg/L"], "A", "300(1 − e^(−1.15)).", "BOD curve"],
        ["HARD", "k₂₀ = 0.23/day corrected to 30 °C (θ = 1.047) is about", ["0.36/day", "0.23/day", "0.29/day", "0.46/day"], "A", "0.23 × 1.047¹⁰.", "Temperature"],
      ],
    },
    "Primary and secondary treatment": {
      lesson: [
        { id: "flow", type: "table", caption: "Treatment train", headers: ["Stage", "Removes"], rows: [["Screens, grit chamber (≈ 0.3 m/s)", "Large solids, grit"], ["Primary clarifier", "≈ 60% SS, 30–35% BOD"], ["Secondary (ASP, trickling filter, ponds)", "Most remaining BOD"], ["Tertiary", "Nutrients, pathogens"]] },
        { id: "nrc", type: "formula", label: "NRC trickling filter (single stage)", expression: "E (%) = 100 / (1 + 0.4432 √(W/(V F)))", note: "W = BOD load kg/day, V = volume m³, F = recirculation factor." },
        { id: "pond", type: "text", heading: "Oxidation ponds", body: "Facultative ponds rely on algae–bacteria symbiosis: algae supply oxygen, bacteria oxidise organics." },
      ],
      mcqs: [
        ["EASY", "Grit chambers are designed for a horizontal velocity of about", ["0.3 m/s", "3 m/s", "0.03 m/s", "1.5 m/s"], "A", "Settles grit, keeps organics moving.", "Grit chamber"],
        ["EASY", "Primary sedimentation removes BOD of about", ["30–35%", "90%", "5%", "60–70%"], "A", "Settleable organics.", "Primary"],
        ["MEDIUM", "10 MLD at an overflow rate of 40 m³/m²·day needs a clarifier area of", ["250 m²", "400 m²", "25 m²", "2500 m²"], "A", "10 000/40.", "Clarifier"],
        ["MEDIUM", "A facultative oxidation pond works through", ["algae–bacteria symbiosis", "chemical oxidation", "filtration", "chlorination"], "A", "Photosynthetic oxygen.", "Ponds"],
        ["HARD", "A trickling filter with W = 1000 kg/day, V = 1000 m³ and F = 1 has an NRC efficiency of about", ["69%", "80%", "50%", "44%"], "A", "100/1.4432.", "NRC formula"],
        ["HARD", "Raising recirculation (F) at a fixed load makes NRC efficiency", ["increase", "decrease", "stay the same", "fall to zero"], "A", "W/(VF) falls.", "NRC formula"],
      ],
    },
    "Activated sludge process": {
      lesson: [
        { id: "params", type: "formula", label: "Design parameters", expression: "F/M = QS₀/(VX);  HRT = V/Q;  SRT θ_c = VX/(Q_w X_w);  SVI = settled volume (mL/L) / MLSS (g/L)" },
        { id: "recycle", type: "formula", label: "Return sludge ratio", expression: "Q_r/Q = X/(X_r − X)" },
        { id: "typ", type: "text", heading: "Typical values", body: "Conventional ASP: F/M 0.2–0.4 per day, MLSS 1500–3000 mg/L, SVI 50–150 mL/g (higher means bulking). The SRT controls the microbial population and effluent quality." },
      ],
      mcqs: [
        ["EASY", "The sludge volume index measures", ["settleability of sludge", "BOD removal", "oxygen demand", "pH"], "A", "High SVI = bulking.", "SVI"],
        ["EASY", "The process is mainly controlled by the", ["mean cell residence time (SRT)", "pipe size", "chlorine dose", "screen spacing"], "A", "Microbial age.", "SRT"],
        ["MEDIUM", "Q = 10 000 m³/day, S₀ = 200 mg/L, V = 2500 m³ and X = 2500 mg/L give F/M of", ["0.32/day", "0.08/day", "3.2/day", "0.8/day"], "A", "2 × 10⁶/6.25 × 10⁶.", "F/M"],
        ["MEDIUM", "The same tank has an HRT of", ["6 h", "4 h", "12 h", "2.5 h"], "A", "2500/10 000 day.", "HRT"],
        ["HARD", "250 mL/L settles in 30 min from MLSS of 2500 mg/L. SVI is", ["100 mL/g", "10 mL/g", "250 mL/g", "62.5 mL/g"], "A", "250/2.5.", "SVI"],
        ["HARD", "MLSS 2500 mg/L with return sludge at 10 000 mg/L needs a recirculation ratio of", ["1/3", "1/4", "1/2", "4"], "A", "2500/7500.", "Return sludge"],
      ],
    },
    "Sludge treatment and effluent standards": {
      lesson: [
        { id: "vol", type: "formula", label: "Sludge volume and moisture", expression: "V₁/V₂ = (100 − p₂)/(100 − p₁)" },
        { id: "proc", type: "text", heading: "Processing", body: "Thickening, anaerobic digestion (methane-rich biogas, stabilised sludge), dewatering on drying beds or mechanically, then disposal or reuse." },
        { id: "std", type: "table", caption: "CPCB discharge standards (selected)", headers: ["Into", "BOD₃ (mg/L)"], rows: [["Inland surface water", "30"], ["Land for irrigation", "100"]] },
      ],
      mcqs: [
        ["EASY", "The CPCB BOD limit for discharge into inland surface water is", ["30 mg/L", "100 mg/L", "350 mg/L", "5 mg/L"], "A", "General standards.", "Standards"],
        ["EASY", "Anaerobic sludge digestion produces", ["methane-rich biogas", "pure oxygen", "chlorine", "nitrogen only"], "A", "Energy recovery.", "Digestion"],
        ["MEDIUM", "Thickening sludge from 98% to 95% moisture reduces its volume to", ["0.4 of the original", "0.97", "0.6", "0.25"], "A", "2/5.", "Moisture"],
        ["MEDIUM", "100 m³ of sludge at 99% moisture thickened to 96% occupies", ["25 m³", "96 m³", "4 m³", "50 m³"], "A", "100 × 1/4.", "Moisture"],
        ["HARD", "1000 kg of dry solids at 97% moisture (density ≈ 1000 kg/m³) occupies about", ["33 m³", "3 m³", "97 m³", "10 m³"], "A", "1000/0.03 kg of sludge.", "Moisture"],
        ["HARD", "Treated sewage for land irrigation may carry BOD up to", ["100 mg/L", "30 mg/L", "10 mg/L", "500 mg/L"], "A", "CPCB.", "Standards"],
      ],
    },
  },

  "Air Pollution": {
    "Air pollutants and their sources": {
      lesson: [
        { id: "types", type: "table", caption: "Pollutants", headers: ["Type", "Examples", "Sources"], rows: [["Primary", "SO₂, NOₓ, CO, particulates", "Combustion, vehicles, industry"], ["Secondary", "Ground-level O₃, PAN, smog", "Photochemical reactions"]] },
        { id: "conv", type: "formula", label: "Unit conversion (25 °C, 1 atm)", expression: "µg/m³ = ppm × M × 1000 / 24.45" },
        { id: "stab", type: "text", heading: "Stability and plumes", body: "Environmental lapse rate above the dry adiabatic (9.8 °C/km) is unstable (looping plume); neutral gives coning; inversion gives fanning. CO binds haemoglobin, cutting oxygen transport." },
      ],
      mcqs: [
        ["EASY", "Ground-level ozone is a", ["secondary pollutant", "primary pollutant", "greenhouse-free gas", "particulate"], "A", "Formed photochemically.", "Types"],
        ["EASY", "Carbon monoxide is dangerous because it", ["binds haemoglobin", "causes acid rain", "depletes ozone", "is a particulate"], "A", "Carboxyhaemoglobin.", "Effects"],
        ["MEDIUM", "1 ppm of SO₂ (M = 64) at 25 °C is about", ["2618 µg/m³", "64 µg/m³", "1000 µg/m³", "382 µg/m³"], "A", "64 × 1000/24.45.", "Conversion"],
        ["MEDIUM", "0.05 ppm of NO₂ (M = 46) at 25 °C is about", ["94 µg/m³", "46 µg/m³", "188 µg/m³", "9.4 µg/m³"], "A", "0.05 × 46 000/24.45.", "Conversion"],
        ["HARD", "A super-adiabatic lapse rate produces a", ["looping plume", "fanning plume", "coning plume", "lofting plume"], "A", "Strong vertical mixing.", "Plumes"],
        ["HARD", "Stable (inversion) conditions at stack height give a", ["fanning plume", "looping plume", "coning plume", "fumigating plume"], "A", "Little vertical spread.", "Plumes"],
      ],
    },
    "Air pollution control and air quality index": {
      lesson: [
        { id: "dev", type: "table", caption: "Particulate control", headers: ["Device", "Best for"], rows: [["Settling chamber", "Coarse (> 50 µm)"], ["Cyclone", "> 10 µm"], ["Fabric filter", "Fine particles, very high efficiency"], ["Electrostatic precipitator", "Fine particles, large gas volumes"], ["Wet scrubber", "Particles and soluble gases"]] },
        { id: "eff", type: "formula", label: "Efficiencies", expression: "in series: η = 1 − Π(1 − ηᵢ);  ESP (Deutsch): η = 1 − e^(−wA/Q)" },
        { id: "aqi", type: "text", heading: "Indian AQI", body: "Sub-indices are computed for each pollutant and the AQI is the maximum. Categories: 0–50 good, 51–100 satisfactory, 101–200 moderate, 201–300 poor, 301–400 very poor, above 400 severe." },
      ],
      mcqs: [
        ["EASY", "Fine particles in very large gas volumes are best removed by", ["an electrostatic precipitator", "a settling chamber", "a cyclone", "a grit chamber"], "A", "High efficiency, low pressure drop.", "Devices"],
        ["EASY", "India's overall AQI equals", ["the maximum sub-index", "the average of sub-indices", "the PM2.5 value", "the sum of sub-indices"], "A", "Worst pollutant.", "AQI"],
        ["MEDIUM", "A cyclone (80%) followed by a bag filter (99%) gives an overall efficiency of", ["99.8%", "89.5%", "99%", "179%"], "A", "1 − 0.2 × 0.01.", "Series"],
        ["MEDIUM", "An AQI of 40 falls in the category", ["good", "moderate", "poor", "severe"], "A", "0–50.", "AQI"],
        ["HARD", "An ESP with w = 0.1 m/s, A = 5000 m² and Q = 200 m³/s removes about", ["91.8%", "99%", "63%", "86%"], "A", "1 − e^(−2.5).", "ESP"],
        ["HARD", "The same ESP needs about what plate area for 99%?", ["9210 m²", "5000 m²", "20 000 m²", "4600 m²"], "A", "200 ln 100/0.1.", "ESP"],
      ],
    },
  },

  "Municipal Solid Wastes": {
    "Solid waste characteristics and generation": {
      lesson: [
        { id: "ind", type: "text", heading: "Indian MSW", body: "Urban generation is roughly 0.3–0.6 kg per person per day, dominated by biodegradable organics (around half), with high moisture and low calorific value; loose density is a few hundred kg/m³." },
        { id: "mc", type: "formula", label: "Moisture and energy", expression: "moisture (wet basis) = (wet − dry)/wet;  energy (wet basis) ≈ dry-basis energy × (1 − moisture)" },
      ],
      mcqs: [
        ["EASY", "The largest fraction of Indian municipal solid waste is", ["biodegradable organics", "plastics", "metals", "glass"], "A", "Food and garden waste.", "Composition"],
        ["EASY", "Urban Indian MSW generation is roughly", ["0.3–0.6 kg per person per day", "5 kg per person per day", "50 g per person per day", "10 kg per person per day"], "A", "Typical range.", "Generation"],
        ["MEDIUM", "A town of 100 000 at 0.5 kg per person per day generates", ["50 t/day", "5 t/day", "500 t/day", "0.5 t/day"], "A", "50 000 kg.", "Generation"],
        ["MEDIUM", "At a loose density of 500 kg/m³, that waste occupies", ["100 m³/day", "10 m³/day", "250 m³/day", "1000 m³/day"], "A", "50 000/500.", "Volume"],
        ["HARD", "A 100 kg wet sample dries to 60 kg. Its moisture (wet basis) is", ["40%", "60%", "67%", "33%"], "A", "40/100.", "Moisture"],
        ["HARD", "Waste with 15 MJ/kg on a dry basis and 40% moisture yields, per kg as received, about", ["9 MJ", "15 MJ", "6 MJ", "25 MJ"], "A", "15 × 0.6.", "Energy"],
      ],
    },
    "Collection and transportation": {
      lesson: [
        { id: "cost", type: "text", heading: "Costs and systems", body: "Collection is the largest share (often 50–70%) of solid waste management cost. Hauled-container systems carry the container to the disposal site; stationary-container systems empty many containers into a compactor truck. Transfer stations pay off when haul distances are long." },
        { id: "trips", type: "formula", label: "Trips", expression: "trips/day = available time × (1 − off-route fraction) / time per trip" },
      ],
      mcqs: [
        ["EASY", "The largest share of solid-waste management cost usually goes to", ["collection", "disposal", "planning", "treatment"], "A", "Labour and vehicles.", "Costs"],
        ["EASY", "Transfer stations are justified when", ["haul distances are long", "the town is tiny", "waste is very wet", "landfills are next door"], "A", "Bulk transport is cheaper.", "Transfer stations"],
        ["MEDIUM", "50 t/day with 5 t trucks needs", ["10 trips per day", "5 trips", "50 trips", "2 trips"], "A", "50/5.", "Trips"],
        ["MEDIUM", "If each truck makes 4 trips per shift, the 10 trips need at least", ["3 trucks", "2 trucks", "4 trucks", "10 trucks"], "A", "10/4 rounded up.", "Fleet"],
        ["HARD", "A hauled-container trip takes 1.5 h; with an 8 h day and 15% off-route time, a truck can make", ["4 trips", "5 trips", "6 trips", "3 trips"], "A", "6.8/1.5 = 4.5, round down.", "Trips"],
        ["HARD", "Compactor trucks emptying many small bins suit the", ["stationary-container system", "hauled-container system", "pneumatic system only", "barge system"], "A", "Containers stay put.", "Systems"],
      ],
    },
    "Processing, recovery and landfills": {
      lesson: [
        { id: "proc", type: "text", heading: "Processing and recovery", body: "Composting needs a C/N ratio of about 25–30; vermicomposting uses earthworms; incineration, refuse-derived fuel and other waste-to-energy routes suit drier, high-calorific fractions." },
        { id: "landfill", type: "text", heading: "Sanitary landfills", body: "Composite liner (compacted clay with k ≤ 10⁻⁹ m/s plus HDPE), leachate collection, daily and final cover, and gas management. Leachate comes mainly from rain percolating through the waste." },
        { id: "vol", type: "formula", label: "Landfill volume", expression: "volume = waste mass / compacted density × (1 + cover fraction)" },
      ],
      mcqs: [
        ["EASY", "The optimum C/N ratio for composting is about", ["25–30", "5", "100", "1"], "A", "Microbial balance.", "Composting"],
        ["EASY", "A landfill clay liner should have permeability of at most about", ["10⁻⁹ m/s", "10⁻⁴ m/s", "10⁻² m/s", "10⁻⁶ m/s"], "A", "Contains leachate.", "Liners"],
        ["MEDIUM", "50 t/day compacted to 800 kg/m³ occupies", ["62.5 m³/day", "40 m³/day", "625 m³/day", "16 m³/day"], "A", "50 000/800.", "Volume"],
        ["MEDIUM", "With 20% extra for cover, a year needs about", ["27 400 m³", "22 800 m³", "62.5 m³", "4560 m³"], "A", "62.5 × 365 × 1.2.", "Volume"],
        ["HARD", "Mixing waste with 50 kg C and 1 kg N with waste of 20 kg C and 2 kg N gives a C/N of about", ["23", "30", "35", "10"], "A", "70/3.", "Composting"],
        ["HARD", "Landfill leachate comes mainly from", ["precipitation percolating through the waste", "methane gas", "the clay liner", "compaction"], "A", "Control infiltration with cover.", "Leachate"],
      ],
    },
  },

  "Transportation Infrastructure": {
    "Highway cross-section and classification": {
      lesson: [
        { id: "class", type: "text", heading: "Classification", body: "Expressways, national highways, state highways, major and other district roads, and village roads. Road plans (Nagpur, Lucknow) set network targets." },
        { id: "xs", type: "table", caption: "Cross-section (IRC)", headers: ["Element", "Typical value"], rows: [["Lane width", "3.5 m (two-lane 7 m)"], ["Camber, bituminous", "2–2.5%"], ["Camber, earthen", "3–4%"], ["PCU", "Car 1; bus or truck 3"]] },
        { id: "camber", type: "formula", label: "Crown height", expression: "rise = camber × half width" },
      ],
      mcqs: [
        ["EASY", "The standard lane width on Indian highways is", ["3.5 m", "3.0 m", "4.5 m", "2.5 m"], "A", "IRC.", "Cross-section"],
        ["EASY", "Camber on a bituminous surface is about", ["2–2.5%", "5–6%", "0.5%", "10%"], "A", "Less pervious surfaces need less.", "Camber"],
        ["MEDIUM", "A 7 m carriageway with 2% camber has a crown above the edges of", ["7 cm", "14 cm", "3.5 cm", "2 cm"], "A", "3.5 × 0.02.", "Camber"],
        ["MEDIUM", "In IRC PCU values, a bus or truck counts as", ["3", "1", "0.5", "4.5"], "A", "Car = 1.", "PCU"],
        ["HARD", "A 7.5 m carriageway with a 1 in 50 camber rises at the crown by", ["7.5 cm", "15 cm", "3.75 cm", "5 cm"], "A", "3.75/50.", "Camber"],
        ["HARD", "Earthen roads need a steeper camber than bituminous roads because they", ["absorb water more readily", "carry faster traffic", "are wider", "are smoother"], "A", "Drain quickly.", "Camber"],
      ],
    },
    "Sight distances": {
      lesson: [
        { id: "ssd", type: "formula", label: "Stopping sight distance", expression: "SSD = v t + v²/(2g(f ± 0.01n))  (t = 2.5 s, f ≈ 0.35, n = grade %)" },
        { id: "osd", type: "formula", label: "Overtaking sight distance", expression: "OSD = d₁ + d₂ + d₃ = v_b t + (v_b T + 2s) + v T" },
        { id: "isd", type: "text", heading: "Other distances", body: "Intermediate sight distance = 2 × SSD; headlight sight distance governs valley curves at night." },
        { id: "ex", type: "example", title: "Worked example", question: "80 km/h, f = 0.35, level road.", steps: ["v = 22.22 m/s; lag = 55.6 m.", "Braking = 22.22²/(2 × 9.81 × 0.35) = 71.9 m."], answer: "SSD ≈ 127.5 m" },
      ],
      mcqs: [
        ["EASY", "IRC takes the perception–reaction time for SSD as", ["2.5 s", "1 s", "5 s", "0.5 s"], "A", "Design value.", "SSD"],
        ["EASY", "Intermediate sight distance equals", ["2 × SSD", "SSD", "OSD", "SSD/2"], "A", "IRC.", "ISD"],
        ["MEDIUM", "At 80 km/h with f = 0.35 on a level road, SSD is about", ["127.5 m", "71.9 m", "55.6 m", "160 m"], "A", "55.6 + 71.9.", "SSD"],
        ["MEDIUM", "At 100 km/h, the lag distance is about", ["69.4 m", "27.8 m", "100 m", "250 m"], "A", "27.78 × 2.5.", "Lag distance"],
        ["HARD", "At 80 km/h, f = 0.35 on a +3% grade, SSD is about", ["121.8 m", "127.5 m", "134.2 m", "116 m"], "A", "Braking 66.2 m.", "Grades"],
        ["HARD", "The same speed on a −3% grade needs SSD of about", ["134.2 m", "127.5 m", "121.8 m", "150 m"], "A", "Braking 78.6 m.", "Grades"],
      ],
    },
    "Horizontal alignment": {
      lesson: [
        { id: "sup", type: "formula", label: "Superelevation", expression: "e + f = V²/(127R);  IRC design e = V²/(225R) ≤ 0.07 (plains), f = 0.15" },
        { id: "rmin", type: "formula", label: "Ruling minimum radius", expression: "R = V²/(127(e + f))" },
        { id: "wid", type: "formula", label: "Extra widening", expression: "W_e = n l²/(2R) + V/(9.5√R)" },
        { id: "trans", type: "formula", label: "Transition length (comfort)", expression: "L_s = v³/(C R),  C = 80/(75 + V) (0.5 to 0.8)" },
      ],
      mcqs: [
        ["EASY", "On a curve, superelevation and friction satisfy", ["e + f = V²/(127R)", "e − f = V²/(127R)", "e f = V²/R", "e + f = V/R"], "A", "V in km/h, R in m.", "Superelevation"],
        ["EASY", "IRC limits superelevation in plain terrain to", ["7%", "10%", "4%", "15%"], "A", "Mixed traffic.", "Superelevation"],
        ["MEDIUM", "At 80 km/h with e = 0.07 and f = 0.15, the minimum radius is about", ["229 m", "360 m", "150 m", "504 m"], "A", "6400/(127 × 0.22).", "Radius"],
        ["MEDIUM", "IRC's formula at 80 km/h and R = 300 m gives e of 0.095, so the design value is", ["0.07", "0.095", "0.15", "0.04"], "A", "Capped at 7%.", "Superelevation"],
        ["HARD", "A two-lane road (l = 6 m) on R = 250 m at 80 km/h needs extra widening of about", ["0.68 m", "0.14 m", "0.53 m", "1.2 m"], "A", "0.144 + 0.533.", "Widening"],
        ["HARD", "At 80 km/h on R = 300 m, the comfort-based transition length is about", ["71 m", "36 m", "142 m", "50 m"], "A", "22.22³/(0.516 × 300).", "Transition"],
      ],
    },
    "Vertical alignment": {
      lesson: [
        { id: "n", type: "text", heading: "Deviation angle", body: "N = algebraic difference of the grades (e.g. +3% to −2% gives N = 0.05)." },
        { id: "summit", type: "formula", label: "Summit curves (eye 1.2 m, object 0.15 m)", expression: "L > S: L = NS²/4.4;  L < S: L = 2S − 4.4/N" },
        { id: "valley", type: "formula", label: "Valley curves (headlight, L > S)", expression: "L = NS²/(1.5 + 0.035S);  comfort: L = 2√(N v³/C)" },
      ],
      mcqs: [
        ["EASY", "The deviation angle of a vertical curve is", ["the algebraic difference of grades", "the larger grade", "the sum of absolute grades always", "the curve length"], "A", "N = n₁ − n₂.", "Deviation angle"],
        ["EASY", "Valley curves are governed by", ["headlight sight distance and comfort", "overtaking sight distance", "superelevation", "camber"], "A", "Night visibility.", "Valley curves"],
        ["MEDIUM", "Grades of +3% and −2% meet. N is", ["0.05", "0.01", "0.06", "0.03"], "A", "0.03 − (−0.02).", "Deviation angle"],
        ["MEDIUM", "A summit curve with N = 0.05 and SSD = 120 m needs a length of about", ["164 m", "120 m", "240 m", "82 m"], "A", "0.05 × 14 400/4.4.", "Summit"],
        ["HARD", "A valley curve with N = 0.06 and S = 120 m needs a headlight length of about", ["152 m", "120 m", "288 m", "96 m"], "A", "864/5.7.", "Valley"],
        ["HARD", "A summit curve with N = 0.02 and S = 200 m needs a length of", ["180 m", "182 m", "200 m", "400 m"], "A", "L < S case: 400 − 220.", "Summit"],
      ],
    },
    "Railway track geometry": {
      lesson: [
        { id: "gauge", type: "text", heading: "Gauges and gradients", body: "Broad gauge 1676 mm. Ruling gradients are about 1 in 150–200; on curves the gradient is compensated by 0.04% per degree (BG). Degree of curve D ≈ 1750/R (R in m)." },
        { id: "cant", type: "formula", label: "Cant", expression: "e = G V²/(127 R)  (G ≈ 1750 mm for BG, V km/h, R m)", note: "BG: maximum cant 165 mm, cant deficiency up to 75 mm. V_max = √(127R(e + C_d)/G)." },
      ],
      mcqs: [
        ["EASY", "Indian broad gauge is", ["1676 mm", "1000 mm", "1435 mm", "762 mm"], "A", "5 ft 6 in.", "Gauge"],
        ["EASY", "Grade compensation on BG curves is", ["0.04% per degree", "0.4% per degree", "1% per degree", "0.004% per degree"], "A", "Offsets curve resistance.", "Compensation"],
        ["MEDIUM", "BG (G = 1750 mm), 80 km/h on R = 800 m needs a cant of about", ["110 mm", "165 mm", "55 mm", "75 mm"], "A", "1750 × 6400/(127 × 800).", "Cant"],
        ["MEDIUM", "A BG curve of radius 1750 m is about a", ["1° curve", "2° curve", "0.5° curve", "5° curve"], "A", "D ≈ 1750/R.", "Degree of curve"],
        ["HARD", "R = 1000 m, cant 120 mm and allowed deficiency 75 mm (BG) permit a maximum speed of about", ["119 km/h", "100 km/h", "140 km/h", "85 km/h"], "A", "√(127 × 1000 × 195/1750).", "Speed"],
        ["HARD", "A ruling gradient of 1 in 200 on a 2° BG curve is compensated to about", ["0.42% (1 in 238)", "0.5%", "0.58%", "0.08%"], "A", "0.5 − 0.08.", "Compensation"],
      ],
    },
    "Airport runways and taxiways": {
      lesson: [
        { id: "corr", type: "table", caption: "Runway length corrections (ICAO)", headers: ["Correction", "Rule"], rows: [["Elevation", "+7% per 300 m above MSL"], ["Temperature", "+1% per °C of reference temperature above standard (15 − 0.0065 h)"], ["Combined elevation + temperature", "If over 35%, special study"], ["Gradient", "+20% per 1% effective gradient"]] },
        { id: "wind", type: "text", heading: "Orientation and taxiways", body: "Runways are oriented with a wind rose to keep crosswinds within limits; exit taxiways (often high-speed, 30–45°) cut runway occupancy." },
      ],
      mcqs: [
        ["EASY", "Runway length is increased for elevation by", ["7% per 300 m", "1% per 100 m", "20% per 1000 m", "3% per 300 m"], "A", "Thinner air.", "Corrections"],
        ["EASY", "Runway orientation is chosen with a", ["wind rose", "mass curve", "flow net", "Mohr circle"], "A", "Wind data.", "Orientation"],
        ["MEDIUM", "A 2000 m basic runway at 300 m elevation becomes, after the elevation correction,", ["2140 m", "2070 m", "2300 m", "2000 m"], "A", "+7%.", "Elevation"],
        ["MEDIUM", "The standard temperature at 300 m elevation is about", ["13.05 °C", "15 °C", "11.1 °C", "17 °C"], "A", "15 − 0.0065 × 300.", "Temperature"],
        ["HARD", "With an airport reference temperature of 25 °C, that runway after the temperature correction is about", ["2396 m", "2140 m", "2350 m", "2500 m"], "A", "2140 × 1.1195.", "Temperature"],
        ["HARD", "An effective gradient of 0.5% then makes it about", ["2635 m", "2400 m", "2515 m", "2875 m"], "A", "× 1.10.", "Gradient"],
      ],
    },
  },

  "Highway Pavements": {
    "Highway materials and tests": {
      lesson: [
        { id: "agg", type: "table", caption: "Aggregate tests", headers: ["Test", "Measures", "Typical limit (surface course)"], rows: [["Crushing value", "Resistance to crushing", "≤ 30%"], ["Los Angeles abrasion", "Hardness", "≤ 30–35%"], ["Impact value", "Toughness", "≤ 30%"], ["Flakiness/elongation", "Shape", "Combined ≤ 30–35%"]] },
        { id: "bit", type: "table", caption: "Bitumen tests", headers: ["Test", "Note"], rows: [["Penetration", "Units of 0.1 mm"], ["Softening point", "Ring and ball"], ["Ductility, flash/fire point", "Elasticity, safety"], ["Viscosity grade (e.g. VG-30)", "Absolute viscosity at 60 °C"]] },
        { id: "cbr", type: "formula", label: "CBR", expression: "CBR = load at penetration / standard load × 100  (1370 kg at 2.5 mm, 2055 kg at 5 mm)" },
      ],
      mcqs: [
        ["EASY", "Bitumen penetration is reported in units of", ["0.1 mm", "1 mm", "1 cm", "0.01 mm"], "A", "Needle penetration.", "Bitumen"],
        ["EASY", "The softening point of bitumen is found by the", ["ring and ball test", "ductility test", "flash point test", "Marshall test"], "A", "Temperature at which the ball drops.", "Bitumen"],
        ["MEDIUM", "A CBR test reads 60 kg at 2.5 mm penetration. The CBR at 2.5 mm is about", ["4.4%", "6%", "2.9%", "60%"], "A", "60/1370.", "CBR"],
        ["MEDIUM", "In an impact test, 70 g of fines come from a 350 g sample. The impact value is", ["20%", "35%", "70%", "5%"], "A", "70/350.", "Aggregates"],
        ["HARD", "A Los Angeles test loses 1250 g of a 5000 g sample. The abrasion value is", ["25%", "12.5%", "50%", "4%"], "A", "Through the 1.7 mm sieve.", "Aggregates"],
        ["HARD", "VG-30 bitumen is graded by", ["absolute viscosity at 60 °C", "penetration at 25 °C", "softening point", "ductility"], "A", "Viscosity grading.", "Bitumen"],
      ],
    },
    "Bituminous mixes": {
      lesson: [
        { id: "marshall", type: "text", heading: "Marshall mix design", body: "Compacted specimens are tested for stability and flow; volumetrics set the binder content. Design air voids are typically 3–5%." },
        { id: "vol", type: "formula", label: "Volumetrics", expression: "V_a = (G_mm − G_mb)/G_mm;  VMA = 100 − G_mb P_s/G_sb;  VFB = (VMA − V_a)/VMA;  G_mm = 100/(P_s/G_se + P_b/G_b)" },
        { id: "ex", type: "example", title: "Worked example", question: "G_mm = 2.5, G_mb = 2.4, G_sb = 2.65, P_s = 95%.", steps: ["V_a = 4%.", "VMA = 100 − 2.4 × 95/2.65 = 13.96%.", "VFB = 9.96/13.96."], answer: "4%, 13.96%, 71.3%" },
      ],
      mcqs: [
        ["EASY", "The Marshall test measures", ["stability and flow", "penetration and ductility", "CBR", "abrasion"], "A", "Mix strength and deformation.", "Marshall"],
        ["EASY", "Design air voids in dense bituminous mixes are typically", ["3–5%", "10–15%", "0%", "20%"], "A", "Durability vs rutting.", "Air voids"],
        ["MEDIUM", "G_mm = 2.5 and G_mb = 2.4 give air voids of", ["4%", "2.4%", "10%", "1%"], "A", "0.1/2.5.", "Volumetrics"],
        ["MEDIUM", "With G_sb = 2.65 and P_s = 95%, the same mix has VMA of about", ["13.96%", "4%", "86%", "10%"], "A", "100 − 86.04.", "Volumetrics"],
        ["HARD", "Its voids filled with bitumen are about", ["71.3%", "28.7%", "40%", "86%"], "A", "(13.96 − 4)/13.96.", "Volumetrics"],
        ["HARD", "A mix of 95% aggregate (G_se = 2.7) and 5% bitumen (G_b = 1.02) has G_mm of about", ["2.49", "2.62", "2.7", "2.35"], "A", "100/(35.19 + 4.90).", "Volumetrics"],
      ],
    },
    "Flexible pavement design": {
      lesson: [
        { id: "esal", type: "text", heading: "Design traffic (IRC 37)", body: "Pavements are designed for cumulative standard axles (80 kN) in million standard axles (msa). Damage follows the fourth-power law: an axle of load P equals (P/80)⁴ standard axles." },
        { id: "n", type: "formula", label: "Cumulative traffic", expression: "N = 365 A [(1 + r)ⁿ − 1]/r × D × F  (A = initial CVPD, D = lane distribution, F = VDF)" },
        { id: "mech", type: "text", heading: "Mechanistic checks", body: "Layer thicknesses are chosen so that the horizontal tensile strain under the bituminous layer (fatigue) and the vertical strain on the subgrade (rutting) stay within limits for the design traffic." },
      ],
      mcqs: [
        ["EASY", "The standard axle load in IRC pavement design is", ["80 kN", "100 kN", "40 kN", "160 kN"], "A", "8.16 t.", "Standard axle"],
        ["EASY", "The fourth-power law says pavement damage varies with axle load as", ["(P/P_s)⁴", "(P/P_s)²", "P/P_s", "(P/P_s)⁸"], "A", "AASHO road test.", "Fourth-power law"],
        ["MEDIUM", "A 160 kN axle equals how many standard axles?", ["16", "2", "4", "8"], "A", "2⁴.", "Fourth-power law"],
        ["MEDIUM", "r = 5% over 15 years gives a growth factor [(1 + r)ⁿ − 1]/r of about", ["21.6", "15", "2.08", "30"], "A", "(1.05¹⁵ − 1)/0.05.", "Growth"],
        ["HARD", "A = 2000 CVPD, r = 5%, n = 15 years, D = 0.5 and VDF = 3 give design traffic of about", ["23.6 msa", "47.3 msa", "11.8 msa", "10.9 msa"], "A", "365 × 2000 × 21.58 × 1.5.", "Design traffic"],
        ["HARD", "A 120 kN single axle equals about how many standard axles?", ["5.1", "1.5", "2.25", "3.4"], "A", "1.5⁴.", "Fourth-power law"],
      ],
    },
    "Rigid pavement design": {
      lesson: [
        { id: "l", type: "formula", label: "Radius of relative stiffness", expression: "l = [E h³ / (12(1 − µ²) k)]^(1/4)" },
        { id: "west", type: "formula", label: "Westergaard corner stress", expression: "σ_c = (3P/h²) [1 − (a√2/l)^0.6]" },
        { id: "warp", type: "formula", label: "Warping stress (Bradbury)", expression: "σ = C E α Δt / 2" },
        { id: "joints", type: "text", heading: "Joints", body: "Dowel bars carry load across transverse (contraction and expansion) joints; tie bars hold longitudinal joints together. IRC 58 checks the edge as the critical position for combined load and temperature stress." },
      ],
      mcqs: [
        ["EASY", "Dowel bars are placed at", ["transverse joints, for load transfer", "longitudinal joints, to tie slabs", "the slab centre", "the subgrade"], "A", "Let slabs move lengthwise.", "Joints"],
        ["EASY", "Tie bars are used at", ["longitudinal joints", "expansion joints", "contraction joints only", "corners only"], "A", "Prevent lanes separating.", "Joints"],
        ["MEDIUM", "E = 30 000 MPa, h = 250 mm, µ = 0.15 and k = 0.06 N/mm³ give l of about", ["903 mm", "650 mm", "1200 mm", "450 mm"], "A", "[E h³/(12(1 − µ²)k)]^¼.", "Relative stiffness"],
        ["MEDIUM", "C = 0.8, E = 30 000 MPa, α = 10⁻⁵/°C and Δt = 15 °C give a warping stress of", ["1.8 MPa", "3.6 MPa", "0.9 MPa", "4.5 MPa"], "A", "0.8 × 30 000 × 1.5 × 10⁻⁴/2.", "Warping"],
        ["HARD", "P = 50 kN, h = 250 mm, a = 150 mm and l = 903 mm give a Westergaard corner stress of about", ["1.39 MPa", "2.4 MPa", "0.97 MPa", "1.8 MPa"], "A", "2.4 × (1 − 0.235^0.6).", "Corner stress"],
        ["HARD", "IRC 58 takes the critical position for combined load and temperature stresses as the", ["edge", "interior", "corner", "joint centre"], "A", "Edge stresses govern.", "Design"],
      ],
    },
  },

  "Traffic Engineering": {
    "Traffic flow parameters and relationships": {
      lesson: [
        { id: "fund", type: "formula", label: "Fundamental relation", expression: "q = k v;  headway = 1/q;  spacing = 1/k" },
        { id: "green", type: "formula", label: "Greenshields", expression: "v = v_f (1 − k/k_j);  q_max = v_f k_j/4 at k = k_j/2" },
        { id: "speeds", type: "text", heading: "Mean speeds", body: "Time-mean speed is the arithmetic mean of spot speeds; space-mean speed is the harmonic mean and is always lower or equal." },
      ],
      mcqs: [
        ["EASY", "Flow, density and speed are related by", ["q = kv", "q = k/v", "v = qk", "k = qv"], "A", "Fundamental equation.", "Fundamentals"],
        ["EASY", "In Greenshields' model, flow is maximum at", ["half the jam density", "jam density", "zero density", "free-flow speed"], "A", "Parabolic q–k.", "Greenshields"],
        ["MEDIUM", "v_f = 80 km/h and k_j = 120 veh/km give a capacity of", ["2400 veh/h", "4800 veh/h", "9600 veh/h", "1200 veh/h"], "A", "80 × 120/4.", "Capacity"],
        ["MEDIUM", "A flow of 1800 veh/h has an average headway of", ["2 s", "1.8 s", "0.5 s", "3 s"], "A", "3600/1800.", "Headway"],
        ["HARD", "Two vehicles cover the same stretch at 40 and 60 km/h. The space-mean speed is", ["48 km/h", "50 km/h", "45 km/h", "52 km/h"], "A", "Harmonic mean.", "Mean speeds"],
        ["HARD", "In the same Greenshields model, a density of 30 veh/km gives a flow of", ["1800 veh/h", "2400 veh/h", "1200 veh/h", "600 veh/h"], "A", "v = 60 km/h.", "Greenshields"],
      ],
    },
    "Traffic studies and peak hour factor": {
      lesson: [
        { id: "phf", type: "formula", label: "Peak hour factor", expression: "PHF = hourly volume / (4 × peak 15-minute volume)" },
        { id: "speed", type: "text", heading: "Speed studies", body: "The 85th percentile speed sets speed limits; the 98th percentile is used for geometric design; the 15th percentile for minimum limits." },
        { id: "acc", type: "formula", label: "Accident rate", expression: "per 100 million veh-km = accidents × 10⁸ / (AADT × 365 × length)" },
      ],
      mcqs: [
        ["EASY", "Speed limits are usually based on the", ["85th percentile speed", "50th percentile speed", "98th percentile speed", "15th percentile speed"], "A", "Most drivers comply.", "Speed studies"],
        ["EASY", "Geometric design speed is often based on the", ["98th percentile speed", "15th percentile", "mean speed", "minimum speed"], "A", "Covers nearly all drivers.", "Speed studies"],
        ["MEDIUM", "1800 veh/h with a peak 15-minute count of 500 gives a PHF of", ["0.9", "0.25", "1.11", "0.75"], "A", "1800/2000.", "PHF"],
        ["MEDIUM", "That peak 15 minutes corresponds to an hourly flow rate of", ["2000 veh/h", "1800 veh/h", "500 veh/h", "7200 veh/h"], "A", "4 × 500.", "PHF"],
        ["HARD", "50 accidents a year on 10 km with AADT 20 000 give a rate per 100 million veh-km of about", ["68.5", "6.85", "685", "250"], "A", "50 × 10⁸/(7.3 × 10⁸).", "Accident rate"],
        ["HARD", "Spot speeds 50, 55, 60, 65 and 70 km/h have a sample standard deviation of about", ["7.9 km/h", "7.1 km/h", "10 km/h", "5 km/h"], "A", "√(250/4).", "Statistics"],
      ],
    },
    "Signal design by Webster's method": {
      lesson: [
        { id: "co", type: "formula", label: "Optimum cycle", expression: "C₀ = (1.5L + 5)/(1 − Y),  Y = Σ critical flow ratios (q/s)" },
        { id: "split", type: "formula", label: "Green split", expression: "effective green gᵢ = (C₀ − L) yᵢ/Y" },
        { id: "ex", type: "example", title: "Worked example", question: "y₁ = 0.3, y₂ = 0.25, L = 10 s.", steps: ["Y = 0.55; C₀ = 20/0.45 = 44.4 s.", "Greens: 34.4 × 0.3/0.55 and 34.4 × 0.25/0.55."], answer: "C₀ ≈ 44.4 s; greens ≈ 18.8 and 15.6 s" },
      ],
      mcqs: [
        ["EASY", "Webster's optimum cycle length is", ["(1.5L + 5)/(1 − Y)", "(L + 5)/Y", "1.5L/(1 − Y)", "(1.5L + 5)Y"], "A", "Minimises delay.", "Webster"],
        ["EASY", "In Webster's method, Y is", ["the sum of critical flow ratios", "the lost time", "the cycle length", "the saturation flow"], "A", "q/s per phase.", "Webster"],
        ["MEDIUM", "y₁ = 0.3, y₂ = 0.25 and L = 10 s give C₀ of about", ["44.4 s", "36.4 s", "60 s", "22.2 s"], "A", "20/0.45.", "Cycle"],
        ["MEDIUM", "The phase with y = 0.3 gets an effective green of about", ["18.8 s", "15.6 s", "24.4 s", "13.3 s"], "A", "34.4 × 0.3/0.55.", "Green split"],
        ["HARD", "With L = 12 s and Y = 0.6, C₀ is about", ["57.5 s", "45 s", "30 s", "70 s"], "A", "23/0.4.", "Cycle"],
        ["HARD", "If Y reaches 1, the intersection", ["is oversaturated: no finite cycle works", "needs a 60 s cycle", "needs no signals", "has zero delay"], "A", "Denominator vanishes.", "Capacity"],
      ],
    },
    "Intersections, signs and capacity": {
      lesson: [
        { id: "types", type: "table", caption: "Intersections", headers: ["Type", "Examples"], rows: [["At grade", "Uncontrolled, channelised, rotary, signalised"], ["Grade separated", "Cloverleaf, diamond, trumpet (three-legged)"]] },
        { id: "signs", type: "table", caption: "Signs (IRC 67)", headers: ["Type", "Shape"], rows: [["Mandatory / regulatory", "Circular"], ["Cautionary / warning", "Triangular"], ["Informatory", "Rectangular"]] },
        { id: "rot", type: "formula", label: "Rotary weaving capacity (Wardrop)", expression: "Q_p = 280 w (1 + e/w)(1 − p/3) / (1 + w/l);  p = (b + c)/(a + b + c + d)" },
        { id: "los", type: "text", heading: "Level of service", body: "LOS A (free flow) to F (forced or breakdown flow)." },
      ],
      mcqs: [
        ["EASY", "Warning signs are", ["triangular", "circular", "rectangular", "octagonal"], "A", "IRC 67.", "Signs"],
        ["EASY", "Regulatory (mandatory) signs are", ["circular", "triangular", "rectangular", "diamond"], "A", "IRC 67.", "Signs"],
        ["MEDIUM", "A trumpet interchange suits a", ["three-legged (T) junction", "four-legged crossing", "roundabout", "railway crossing"], "A", "One road ends.", "Interchanges"],
        ["MEDIUM", "LOS F represents", ["forced or breakdown flow", "free flow", "stable flow", "near-free flow"], "A", "Queues form.", "LOS"],
        ["HARD", "A rotary weaving section with w = 15 m, e = 10 m, l = 60 m and p = 0.5 has a capacity of about", ["4670 pcu/h", "5830 pcu/h", "3500 pcu/h", "7000 pcu/h"], "A", "280 × 15 × 1.667 × 0.833/1.25.", "Rotary"],
        ["HARD", "Weaving flows a = 500, b = 300, c = 200 and d = 400 give p of about", ["0.36", "0.5", "0.71", "0.21"], "A", "500/1400.", "Rotary"],
      ],
    },
  },

  "Transportation Planning": {
    "Four-step travel demand modelling": {
      lesson: [
        { id: "steps", type: "table", caption: "The four steps", headers: ["Step", "Typical model"], rows: [["Trip generation", "Regression or category analysis"], ["Trip distribution", "Gravity model: T_ij = P_i A_j f(d_ij)/Σ A_j f(d_ij)"], ["Mode choice", "Logit: P_m = e^(U_m)/Σ e^(U)"], ["Traffic assignment", "All-or-nothing, user equilibrium"]] },
        { id: "wardrop", type: "text", heading: "Wardrop's principles", body: "User equilibrium: all used routes between a pair have equal and minimum travel time. System optimum: total travel time is minimised." },
      ],
      mcqs: [
        ["EASY", "The four-step model runs in the order", ["generation, distribution, mode choice, assignment", "assignment, mode choice, distribution, generation", "distribution, generation, assignment, mode choice", "mode choice, generation, distribution, assignment"], "A", "Standard sequence.", "Steps"],
        ["EASY", "Wardrop's first principle describes", ["user equilibrium", "system optimum", "trip generation", "mode choice"], "A", "Equal travel times on used routes.", "Assignment"],
        ["MEDIUM", "Zone i produces 1000 trips; zone A (attraction 300, f = 1) and zone B (attraction 400, f = 0.25). Trips to A are", ["750", "250", "429", "500"], "A", "1000 × 300/400.", "Gravity model"],
        ["MEDIUM", "Logit utilities −1 (car) and −2 (bus) give a car share of about", ["0.73", "0.5", "0.27", "0.67"], "A", "e⁻¹/(e⁻¹ + e⁻²).", "Logit"],
        ["HARD", "Trip generation T = 0.5 + 1.2 × (cars per household) predicts for a two-car household", ["2.9 trips", "1.7 trips", "2.4 trips", "3.4 trips"], "A", "0.5 + 2.4.", "Generation"],
        ["HARD", "If the bus utility rises from −2 to −1 (car stays −1), the car share becomes", ["0.5", "0.73", "0.27", "0.62"], "A", "Equal utilities.", "Logit"],
      ],
    },
  },

  Surveying: {
    "Principles and errors of surveying": {
      lesson: [
        { id: "prin", type: "text", heading: "Principles", body: "Work from the whole to the part, and locate each point by at least two independent measurements. Errors are gross (blunders), systematic (correctable) or random (treated statistically; weights ∝ 1/σ²)." },
        { id: "tape", type: "table", caption: "Tape corrections", headers: ["Correction", "Formula", "Sign"], rows: [["Temperature", "αL(T − T₀)", "±"], ["Pull", "(P − P₀)L/(AE)", "±"], ["Sag", "w²L³/(24P²)", "Always −"], ["Slope", "h²/(2L)", "Always −"]] },
      ],
      mcqs: [
        ["EASY", "The fundamental principle of surveying is to work", ["from the whole to the part", "from the part to the whole", "only along roads", "without control points"], "A", "Errors don't accumulate.", "Principles"],
        ["EASY", "The sag correction for a tape is always", ["negative", "positive", "zero", "either sign"], "A", "Sagging shortens the chord.", "Tape corrections"],
        ["MEDIUM", "A 30 m steel tape (α = 1.15 × 10⁻⁵/°C) standardised at 20 °C used at 35 °C needs a correction of about", ["+5.2 mm", "−5.2 mm", "+0.35 mm", "+17 mm"], "A", "1.15 × 10⁻⁵ × 30 × 15.", "Temperature"],
        ["MEDIUM", "A 30 m slope length with 1.5 m rise needs a slope correction of about", ["−37.5 mm", "−75 mm", "−3.75 mm", "+37.5 mm"], "A", "1.5²/60.", "Slope"],
        ["HARD", "A 30 m tape weighing 0.6 N/m under 100 N pull needs a sag correction of about", ["−40.5 mm", "−13.5 mm", "−81 mm", "−4 mm"], "A", "0.36 × 27 000/240 000.", "Sag"],
        ["HARD", "An angle measured as 30°00′10″ (weight 2) and 30°00′20″ (weight 1) has a weighted mean of about", ["30°00′13.3″", "30°00′15″", "30°00′16.7″", "30°00′10″"], "A", "(2 × 10 + 20)/3.", "Weights"],
      ],
    },
    Levelling: {
      lesson: [
        { id: "rl", type: "formula", label: "Height of instrument", expression: "HI = RL + BS;  RL = HI − FS (or IS);  check: ΣBS − ΣFS = last RL − first RL" },
        { id: "cr", type: "formula", label: "Curvature and refraction (D in km)", expression: "curvature −0.0785D²;  refraction +0.0112D²;  combined −0.0673D² m" },
        { id: "recip", type: "text", heading: "Reciprocal levelling", body: "Readings from both banks are averaged: true difference = [(b₁ − a₁) + (b₂ − a₂)]/2. It cancels collimation, curvature and refraction errors." },
      ],
      mcqs: [
        ["EASY", "Reciprocal levelling eliminates", ["collimation, curvature and refraction errors", "only staff errors", "parallax", "booking errors"], "A", "Averaging both ways.", "Reciprocal"],
        ["EASY", "The combined curvature and refraction correction is", ["−0.0673D² m", "+0.0785D² m", "−0.0112D² m", "+0.0673D² m"], "A", "D in km.", "Curvature"],
        ["MEDIUM", "A benchmark at RL 100 m has a BS of 1.5 m; the FS to a point is 2.3 m. The point's RL is", ["99.2 m", "100.8 m", "103.8 m", "96.2 m"], "A", "101.5 − 2.3.", "Reduction"],
        ["MEDIUM", "The combined correction at 2 km is about", ["0.27 m", "0.13 m", "0.31 m", "0.05 m"], "A", "0.0673 × 4.", "Curvature"],
        ["HARD", "An observer's eye is 1.5 m above the sea. The distance to the visible horizon is about", ["4.7 km", "2.2 km", "9.4 km", "1.5 km"], "A", "√(1.5/0.0673).", "Visible horizon"],
        ["HARD", "Reciprocal readings: from A, staff on A 1.2 and B 2.0; from B, A 0.8 and B 1.4. B is lower than A by", ["0.7 m", "0.8 m", "0.6 m", "1.4 m"], "A", "(0.8 + 0.6)/2.", "Reciprocal"],
      ],
    },
    "Traversing and triangulation": {
      lesson: [
        { id: "lat", type: "formula", label: "Latitudes and departures", expression: "latitude = L cos θ;  departure = L sin θ;  closing error = √(ΣL² + ΣD²)" },
        { id: "adj", type: "table", caption: "Adjustment", headers: ["Rule", "Correction proportional to"], rows: [["Bowditch (compass)", "Length of each leg"], ["Transit", "Latitude or departure of each leg"]] },
        { id: "tri", type: "text", heading: "Triangulation", body: "Interior angles of an n-sided traverse sum to (2n − 4) × 90°. Well-conditioned triangles have angles between 30° and 120° (ideally equilateral)." },
      ],
      mcqs: [
        ["EASY", "The interior angles of a six-sided closed traverse sum to", ["720°", "1080°", "540°", "360°"], "A", "(2 × 6 − 4) × 90°.", "Angles"],
        ["EASY", "Bowditch's rule distributes the closing error in proportion to", ["leg lengths", "latitudes", "angles", "bearings"], "A", "Compass rule.", "Adjustment"],
        ["MEDIUM", "A 100 m line on a bearing of 60° has latitude and departure of", ["50 m and 86.6 m", "86.6 m and 50 m", "100 m and 0", "70.7 m each"], "A", "cos 60°, sin 60°.", "Latitudes"],
        ["MEDIUM", "ΣL = 0.3 m and ΣD = 0.4 m on a 1000 m traverse give a relative precision of", ["1 in 2000", "1 in 1000", "1 in 3333", "1 in 2500"], "A", "Closing error 0.5 m.", "Closing error"],
        ["HARD", "By Bowditch, a 200 m leg of that traverse (latitude error +0.3 m) gets a latitude correction of", ["−0.06 m", "+0.06 m", "−0.3 m", "−0.03 m"], "A", "−0.3 × 200/1000.", "Bowditch"],
        ["HARD", "A well-conditioned triangle has all angles between", ["30° and 120°", "10° and 170°", "60° and 90°", "45° and 135°"], "A", "Limits error growth.", "Triangulation"],
      ],
    },
    "Total station and GNSS": {
      lesson: [
        { id: "ts", type: "text", heading: "Total station", body: "An electronic theodolite with built-in EDM: it measures horizontal and vertical angles and slope distance, then computes horizontal distance, height difference and coordinates. EDM uses a modulated carrier: wavelength λ = c/f." },
        { id: "comp", type: "formula", label: "Reductions", expression: "H = S cos α;  V = S sin α;  E = E₀ + H sin θ;  N = N₀ + H cos θ" },
        { id: "gnss", type: "text", heading: "GNSS", body: "Needs at least four satellites (three coordinates plus receiver clock). Differential GNSS and RTK use a base station for corrections; RTK reaches centimetre accuracy. PDOP describes satellite geometry." },
      ],
      mcqs: [
        ["EASY", "A 3D GNSS fix needs at least", ["4 satellites", "3 satellites", "2 satellites", "6 satellites"], "A", "Clock bias is the fourth unknown.", "GNSS"],
        ["EASY", "A total station combines", ["an EDM and an electronic theodolite", "a level and a compass", "a plane table and alidade", "a GNSS receiver and a tape"], "A", "Angles plus distance.", "Total station"],
        ["MEDIUM", "A slope distance of 100 m at a vertical angle of 30° gives horizontal and vertical components of", ["86.6 m and 50 m", "50 m and 86.6 m", "100 m and 0", "70.7 m each"], "A", "cos 30°, sin 30°.", "Reductions"],
        ["MEDIUM", "From (E 1000, N 1000), a horizontal distance of 100 m on bearing 30° reaches", ["E 1050, N 1086.6", "E 1086.6, N 1050", "E 1100, N 1000", "E 1050, N 1050"], "A", "ΔE = 100 sin 30°, ΔN = 100 cos 30°.", "Coordinates"],
        ["HARD", "RTK GNSS typically achieves", ["centimetre-level accuracy", "metre-level accuracy", "kilometre-level accuracy", "millimetre accuracy without a base"], "A", "Carrier-phase with a base.", "GNSS"],
        ["HARD", "An EDM modulation frequency of 15 MHz gives a wavelength of about", ["20 m", "10 m", "2 m", "200 m"], "A", "3 × 10⁸/1.5 × 10⁷.", "EDM"],
      ],
    },
    "Maps, scale and projections": {
      lesson: [
        { id: "rf", type: "formula", label: "Scale", expression: "RF = map distance / ground distance (same units);  area scale = RF²" },
        { id: "proj", type: "text", heading: "Projections and coordinates", body: "Geographic coordinates (latitude, longitude) are projected to a plane: UTM (transverse Mercator, 60 zones of 6°) and Lambert conformal conic are common. Large-scale maps (e.g. 1:1000) show small areas in detail." },
        { id: "shrink", type: "text", heading: "Shrunk maps", body: "If a sheet has shrunk, correct scale = original scale × (shrunk length / original length)." },
      ],
      mcqs: [
        ["EASY", "On a 1:50 000 map, 1 cm represents", ["500 m", "50 m", "5 km", "50 km"], "A", "50 000 cm.", "Scale"],
        ["EASY", "UTM uses", ["transverse Mercator zones 6° wide", "a single conic projection", "polar projection only", "zones 1° wide"], "A", "60 zones.", "Projections"],
        ["MEDIUM", "4 cm on a 1:25 000 map is", ["1 km", "100 m", "10 km", "250 m"], "A", "100 000 cm.", "Scale"],
        ["MEDIUM", "10 cm² on a 1:5000 map covers", ["2.5 ha", "25 ha", "0.25 ha", "50 ha"], "A", "10 × (50 m)².", "Area"],
        ["HARD", "The UTM system has how many zones?", ["60", "36", "24", "120"], "A", "360°/6°.", "Projections"],
        ["HARD", "A 1:10 000 map shrinks so a 10 cm line measures 9.8 cm. The correct scale is about", ["1:10 204", "1:9800", "1:10 000", "1:9600"], "A", "10 000 × 10/9.8.", "Shrinkage"],
      ],
    },
    Photogrammetry: {
      lesson: [
        { id: "scale", type: "formula", label: "Photo scale", expression: "S = f/(H − h)  (H = flying height above datum, h = ground elevation)" },
        { id: "relief", type: "formula", label: "Relief displacement", expression: "d = r h / H  (radial from the principal point)" },
        { id: "par", type: "formula", label: "Height from parallax (base at datum)", expression: "Δh = H Δp/(p_b + Δp)" },
        { id: "overlap", type: "text", heading: "Coverage", body: "Typical overlaps: about 60% forward and 30% side, giving stereo pairs for 3D measurement." },
      ],
      mcqs: [
        ["EASY", "Typical forward overlap in aerial photography is", ["60%", "30%", "10%", "90%"], "A", "Stereo coverage.", "Overlap"],
        ["EASY", "Relief displacement on a vertical photo is", ["radial from the principal point", "parallel to the flight line", "zero for tall objects", "towards the horizon only"], "A", "d = rh/H.", "Relief displacement"],
        ["MEDIUM", "f = 150 mm and H = 3000 m over ground at datum give a scale of", ["1:20 000", "1:2000", "1:200 000", "1:15 000"], "A", "0.15/3000.", "Scale"],
        ["MEDIUM", "Over terrain at 500 m with the same flight, the scale is about", ["1:16 667", "1:20 000", "1:23 333", "1:10 000"], "A", "0.15/2500.", "Scale"],
        ["HARD", "A 300 m tower imaged 80 mm from the principal point (H = 3000 m) shows a relief displacement of", ["8 mm", "0.8 mm", "80 mm", "24 mm"], "A", "80 × 300/3000.", "Relief displacement"],
        ["HARD", "H = 3000 m, base parallax 90 mm and parallax difference 2 mm give a height difference of about", ["65 m", "67 m", "60 m", "45 m"], "A", "3000 × 2/92.", "Parallax"],
      ],
    },
  },

  "Construction Materials": {
    Steel: {
      lesson: [
        { id: "types", type: "table", caption: "Reinforcing steel", headers: ["Type", "Yield"], rows: [["Mild steel Fe 250", "Clear yield point"], ["HYSD / TMT Fe 415, Fe 500", "0.2% proof stress"]] },
        { id: "props", type: "text", heading: "Properties", body: "E ≈ 200 GPa. More carbon raises strength and hardness but lowers ductility and weldability. Percentage elongation = (final − original gauge length)/original." },
        { id: "yield", type: "formula", label: "IS 456 design yield strain (HYSD)", expression: "ε_y = 0.87 f_y/E_s + 0.002" },
      ],
      mcqs: [
        ["EASY", "The elastic modulus of steel is about", ["200 GPa", "20 GPa", "70 GPa", "2000 GPa"], "A", "2 × 10⁵ MPa.", "Properties"],
        ["EASY", "The yield strength of HYSD bars is defined by the", ["0.2% proof stress", "upper yield point", "ultimate strength", "elastic limit only"], "A", "No clear yield.", "HYSD"],
        ["MEDIUM", "A 200 mm gauge length stretches to 240 mm at fracture. The elongation is", ["20%", "40%", "17%", "2%"], "A", "40/200.", "Ductility"],
        ["MEDIUM", "A 20 mm bar carrying 100 kN has a stress of about", ["318 MPa", "250 MPa", "159 MPa", "500 MPa"], "A", "100 000/314.", "Stress"],
        ["HARD", "IS 456 takes the design yield strain of Fe 415 as about", ["0.0038", "0.002", "0.0018", "0.0035"], "A", "0.87 × 415/2 × 10⁵ + 0.002.", "Yield strain"],
        ["HARD", "Raising steel's carbon content", ["increases strength but reduces ductility and weldability", "increases ductility", "reduces strength", "has no effect"], "A", "Harder, more brittle.", "Composition"],
      ],
    },
    Cement: {
      lesson: [
        { id: "bogue", type: "table", caption: "Bogue compounds", headers: ["Compound", "Role"], rows: [["C₃S", "Early strength, heat"], ["C₂S", "Later strength"], ["C₃A", "Flash set, high heat (controlled by gypsum)"], ["C₄AF", "Little strength"]] },
        { id: "tests", type: "table", caption: "OPC tests (IS)", headers: ["Test", "Requirement"], rows: [["Initial setting time", "≥ 30 min"], ["Final setting time", "≤ 600 min"], ["Soundness (Le Chatelier)", "≤ 10 mm"], ["Setting-time test water", "0.85 × normal consistency"]] },
        { id: "adm", type: "text", heading: "Hydration and admixtures", body: "Hydration forms C–S–H (strength) and calcium hydroxide. Pozzolans such as fly ash and silica fume react with CH to form more C–S–H; chemical admixtures include plasticisers, retarders and accelerators." },
      ],
      mcqs: [
        ["EASY", "Early strength of cement comes mainly from", ["C₃S", "C₂S", "C₄AF", "gypsum"], "A", "Fast hydration.", "Compounds"],
        ["EASY", "The initial setting time of OPC must be at least", ["30 min", "10 min", "60 min", "600 min"], "A", "Time to place concrete.", "Tests"],
        ["MEDIUM", "The Le Chatelier soundness expansion of OPC must not exceed", ["10 mm", "5 mm", "1 mm", "30 mm"], "A", "Free lime and magnesia.", "Soundness"],
        ["MEDIUM", "Gypsum is added to cement to", ["control flash setting of C₃A", "add strength", "colour it", "reduce fineness"], "A", "Retarder.", "Gypsum"],
        ["HARD", "Cement with 30% normal consistency: the water for a setting-time test on 400 g is", ["102 mL", "120 mL", "85 mL", "136 mL"], "A", "0.85 × 0.30 × 400.", "Tests"],
        ["HARD", "Silica fume raises concrete strength mainly by", ["reacting with calcium hydroxide to form more C–S–H", "retarding setting", "adding air", "increasing water demand only"], "A", "Pozzolanic reaction.", "Admixtures"],
      ],
    },
    "Concrete and mix design": {
      lesson: [
        { id: "target", type: "formula", label: "IS 10262 target strength", expression: "f′_ck = f_ck + 1.65 s" },
        { id: "steps", type: "text", heading: "Mix design steps", body: "Choose the water–cement ratio for strength and durability (Abrams' law: strength falls as w/c rises), select water content for workability (slump), then cement = water/(w/c), then aggregates." },
        { id: "props", type: "formula", label: "Properties", expression: "E_c = 5000√f_ck (IS 456);  maturity = Σ (T − T₀) Δt with T₀ ≈ −11 °C" },
      ],
      mcqs: [
        ["EASY", "Abrams' law relates concrete strength to", ["the water–cement ratio", "aggregate size only", "slump", "curing temperature only"], "A", "Inverse relation.", "Abrams"],
        ["EASY", "IS 456 gives the short-term elastic modulus of concrete as", ["5000√f_ck", "5700√f_ck", "1000 f_ck", "0.7√f_ck"], "A", "MPa units.", "Properties"],
        ["MEDIUM", "M25 with s = 4 MPa needs a target mean strength of about", ["31.6 MPa", "29 MPa", "25 MPa", "35 MPa"], "A", "25 + 1.65 × 4.", "Target strength"],
        ["MEDIUM", "M25 concrete has E_c of", ["25 000 MPa", "5000 MPa", "28 500 MPa", "125 000 MPa"], "A", "5000 × 5.", "Properties"],
        ["HARD", "Water 186 kg/m³ at w/c 0.45 needs a cement content of about", ["413 kg/m³", "84 kg/m³", "300 kg/m³", "450 kg/m³"], "A", "186/0.45.", "Mix design"],
        ["HARD", "Curing for 10 days at 20 °C (datum −11 °C) gives a maturity of", ["7440 °C·h", "4800 °C·h", "2640 °C·h", "310 °C·h"], "A", "240 h × 31 °C.", "Maturity"],
      ],
    },
  },

  "Construction Management": {
    "Estimation and costing": {
      lesson: [
        { id: "methods", type: "table", caption: "Quantity methods", headers: ["Method", "Idea"], rows: [["Long wall–short wall", "Long walls out-to-out, short walls in-to-in"], ["Centre line", "Total centre-line length × cross-section (adjust at junctions)"]] },
        { id: "rate", type: "text", heading: "Rate analysis", body: "Cost of materials + labour + equipment, plus overheads and contractor's profit (about 10%)." },
        { id: "ex", type: "example", title: "Worked example", question: "Room 5 × 4 m outside, walls 0.3 m thick and 3 m high.", steps: ["Centre lines 4.7 and 3.7 m → total 16.8 m.", "Volume = 16.8 × 0.3 × 3."], answer: "15.12 m³" },
      ],
      mcqs: [
        ["EASY", "The centre-line method multiplies", ["total centre-line length by cross-section", "external perimeter by height", "floor area by height", "internal perimeter by thickness"], "A", "With junction adjustments.", "Methods"],
        ["EASY", "Rate analysis usually adds a contractor's profit of about", ["10%", "1%", "50%", "25%"], "A", "Standard practice.", "Rate analysis"],
        ["MEDIUM", "A 5 × 4 m (outside) room with 0.3 m walls has a total centre-line length of", ["16.8 m", "18 m", "15.6 m", "20 m"], "A", "2(4.7 + 3.7).", "Centre line"],
        ["MEDIUM", "With 3 m high walls, the brickwork volume is", ["15.12 m³", "16.2 m³", "14.04 m³", "5.04 m³"], "A", "16.8 × 0.3 × 3.", "Quantities"],
        ["HARD", "By the long wall–short wall method, the long wall is 5.0 m out-to-out. The short wall in-to-in length is", ["3.4 m", "3.7 m", "4.0 m", "3.1 m"], "A", "3.7 − 0.3.", "Long wall–short wall"],
        ["HARD", "At about 500 bricks per m³ (with mortar), 15.12 m³ needs about", ["7560 bricks", "5000 bricks", "15 120 bricks", "3000 bricks"], "A", "15.12 × 500.", "Materials"],
      ],
    },
    "CPM and PERT": {
      lesson: [
        { id: "cpm", type: "text", heading: "CPM", body: "Forward pass gives earliest times; backward pass gives latest times. Total float = LS − ES (= LF − EF). The critical path is the longest path, with zero total float." },
        { id: "pert", type: "formula", label: "PERT", expression: "t_e = (a + 4m + b)/6;  σ = (b − a)/6;  z = (T − T_E)/σ_path" },
        { id: "ex", type: "example", title: "Worked example", question: "A (1–2, 4), B (1–3, 6), C (2–4, 5), D (3–4, 2), E (4–5, 3).", steps: ["A–C–E = 12; B–D–E = 11.", "B and D have 1 day of float."], answer: "Duration 12 days" },
      ],
      mcqs: [
        ["EASY", "The critical path is the", ["longest path with zero float", "shortest path", "path with most activities", "path with maximum float"], "A", "Sets project duration.", "CPM"],
        ["EASY", "The PERT expected time is", ["(a + 4m + b)/6", "(a + m + b)/3", "(a + 2m + b)/4", "(b − a)/6"], "A", "Beta distribution.", "PERT"],
        ["MEDIUM", "A (1–2, 4), B (1–3, 6), C (2–4, 5), D (3–4, 2), E (4–5, 3). The project takes", ["12 days", "11 days", "20 days", "9 days"], "A", "A–C–E.", "CPM"],
        ["MEDIUM", "In that network, activity D has a total float of", ["1 day", "0", "2 days", "3 days"], "A", "Path B–D–E is 11.", "Float"],
        ["HARD", "A PERT project has mean 30 days and σ = 3 days. P(finish within 33 days) is about", ["0.84", "0.50", "0.98", "0.16"], "A", "z = 1.", "PERT"],
        ["HARD", "An activity has ES = 4, EF = 9 and LF = 12. Its total float is", ["3", "5", "8", "4"], "A", "LF − EF.", "Float"],
      ],
    },
    "Project monitoring and contracts": {
      lesson: [
        { id: "ev", type: "formula", label: "Earned value", expression: "CV = EV − AC;  SV = EV − PV;  CPI = EV/AC;  SPI = EV/PV;  EAC = BAC/CPI" },
        { id: "crash", type: "formula", label: "Crashing", expression: "cost slope = (crash cost − normal cost)/(normal time − crash time)" },
        { id: "contracts", type: "table", caption: "Contracts", headers: ["Type", "Payment"], rows: [["Lump sum", "Fixed price for the whole work"], ["Item rate", "Rate × measured quantity"], ["Cost plus", "Actual cost plus fee"], ["EPC / BOT", "Design–build / build–operate–transfer"]] },
      ],
      mcqs: [
        ["EASY", "The cost performance index is", ["EV/AC", "AC/EV", "EV/PV", "PV/AC"], "A", "Value per rupee spent.", "Earned value"],
        ["EASY", "An item-rate contract pays", ["rate × measured quantity", "a fixed lump sum", "cost plus fee", "nothing until handover"], "A", "Unit rates.", "Contracts"],
        ["MEDIUM", "EV = 80, AC = 100 and PV = 90 give CPI and SPI of", ["0.8 and 0.89", "1.25 and 1.13", "0.89 and 0.8", "0.8 and 1.11"], "A", "80/100 and 80/90.", "Earned value"],
        ["MEDIUM", "With BAC = 500 and CPI = 0.8, the estimate at completion is", ["625", "400", "500", "580"], "A", "500/0.8.", "Forecasting"],
        ["HARD", "Normal 10 days at ₹20 000, crash 7 days at ₹29 000. The cost slope is", ["₹3000 per day", "₹900 per day", "₹2900 per day", "₹4143 per day"], "A", "9000/3.", "Crashing"],
        ["HARD", "BOT stands for", ["build–operate–transfer", "bid–order–tender", "build–own–tax", "budget–operate–track"], "A", "PPP model.", "Contracts"],
      ],
    },
    "Construction equipment": {
      lesson: [
        { id: "types", type: "table", caption: "Equipment", headers: ["Work", "Equipment"], rows: [["Earthwork", "Excavators, dozers (short pushes), scrapers, loaders"], ["Concreting", "Mixers, pumps, vibrators"], ["Hoisting", "Cranes, hoists"], ["Transport", "Dumpers, trucks"]] },
        { id: "prod", type: "formula", label: "Excavator output", expression: "Q = bucket × fill factor × (3600/cycle s) × efficiency" },
        { id: "cost", type: "formula", label: "Costs and resistances", expression: "straight-line depreciation = (P − S)/N;  grade resistance ≈ W g × grade" },
      ],
      mcqs: [
        ["EASY", "A bulldozer is best suited to", ["pushing earth over short distances", "long-haul transport", "lifting loads", "mixing concrete"], "A", "Typical under about 100 m.", "Equipment"],
        ["EASY", "Rolling resistance rises when", ["tyres sink into soft ground", "the road is smooth and hard", "speed is zero", "the grade is downhill"], "A", "Penetration.", "Resistance"],
        ["MEDIUM", "A 1 m³ excavator with fill factor 0.9, 20 s cycle and 0.8 efficiency produces", ["129.6 m³/h", "180 m³/h", "162 m³/h", "100 m³/h"], "A", "0.9 × 180 × 0.8.", "Output"],
        ["MEDIUM", "Equipment costing ₹50 lakh with ₹5 lakh salvage over 10 years depreciates per year by", ["₹4.5 lakh", "₹5 lakh", "₹5.5 lakh", "₹4 lakh"], "A", "45/10.", "Depreciation"],
        ["HARD", "A 20 t vehicle climbing a 4% grade faces a grade resistance of about", ["7.85 kN", "78.5 kN", "0.8 kN", "4 kN"], "A", "20 000 × 9.81 × 0.04.", "Resistance"],
        ["HARD", "₹4.5 lakh of yearly depreciation over 2000 working hours costs per hour", ["₹225", "₹2250", "₹22.5", "₹450"], "A", "450 000/2000.", "Ownership cost"],
      ],
    },
  },
};
