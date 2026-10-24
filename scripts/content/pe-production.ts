// PE · Petroleum Production Operations and Offshore Drilling and Production topics not shared with other branches:
// lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json. Oilfield units where the industry uses them.
import type { TopicContent } from "./types";

export const PE_PRODUCTION: Record<string, Record<string, TopicContent>> = {
  "Well Completion and Servicing": {
    "Well equipment and completion techniques": {
      lesson: [
        { id: "eq", type: "table", caption: "Completion equipment", headers: ["Item", "Purpose"], rows: [["Wellhead and Christmas tree", "Pressure containment and flow control at surface"], ["Tubing", "Flow conduit; protects casing"], ["Packer", "Seals the tubing–casing annulus"], ["Subsurface safety valve (SSSV)", "Fails closed in an emergency"], ["Nipples, sliding sleeves", "Plugs, gauges and selective flow"]] },
        { id: "types", type: "text", heading: "Completion types", body: "Open hole, cased and perforated, slotted or screened liner, gravel pack, single or dual string, and intelligent completions with downhole control valves. Shaped-charge perforating sets shot density (spf) and phasing; perforating underbalanced cleans the tunnels by surge flow." },
        { id: "f", type: "formula", label: "Useful numbers", expression: "tubing capacity = ID²/1029.4 bbl/ft;  thermal elongation ΔL = βLΔT (steel β ≈ 6.9 × 10⁻⁶ /°F);  piston force F = ΔpΔA" },
      ],
      mcqs: [
        ["EASY", "A subsurface safety valve", ["closes automatically in an emergency", "measures flow rate", "separates gas", "lifts oil"], "A", "Fail-safe closed.", "Equipment"],
        ["EASY", "A production packer", ["seals the tubing–casing annulus", "opens perforations", "pumps fluid", "cements casing"], "A", "Zonal isolation.", "Equipment"],
        ["MEDIUM", "8000 ft of 2⅞ in tubing (ID 2.441 in) holds about", ["46 bbl", "4.6 bbl", "93 bbl", "23 bbl"], "A", "2.441²/1029.4 × 8000.", "Capacity"],
        ["MEDIUM", "50 ft of perforations at 12 spf gives", ["600 holes", "62 holes", "120 holes", "4.2 holes"], "A", "50 × 12.", "Perforating"],
        ["HARD", "8000 ft of steel tubing heated by 100 °F lengthens by about", ["5.5 ft", "0.55 ft", "55 ft", "1.1 ft"], "A", "6.9e-6 × 8000 × 100.", "Tubing movement"],
        ["HARD", "Perforating underbalanced mainly", ["cleans debris from the perforation tunnels", "prevents all flow", "damages the formation more", "cements the perforations"], "A", "Surge flow.", "Perforating"],
      ],
    },
    "Workover, well servicing and completion fluids": {
      lesson: [
        { id: "types", type: "text", heading: "Interventions", body: "Workovers recomplete, repair or stimulate a well, often after killing it and pulling tubing. Light servicing uses slickline or e-line, coiled tubing or snubbing; coiled tubing and snubbing work on live wells without killing them." },
        { id: "brine", type: "table", caption: "Clear brines (approximate maximum density)", headers: ["Brine", "ppg"], rows: [["NaCl", "10.0"], ["CaCl₂", "11.6"], ["CaBr₂", "15.1"], ["ZnBr₂/CaBr₂", "≈ 19.2"]] },
        { id: "txt", type: "text", heading: "Completion fluids", body: "Solids-free brines avoid plugging the formation. Choose the lightest brine that gives the overbalance, and check its crystallisation temperature for cold conditions. Blend two brines by volume-weighted density." },
      ],
      mcqs: [
        ["EASY", "Coiled tubing is valued because it", ["can work on a live well without killing it", "needs a full rig", "cannot circulate", "requires pulling tubing"], "A", "Continuous pipe, stripper.", "Interventions"],
        ["EASY", "Completion fluids are usually", ["solids-free brines", "barite-weighted mud", "cement slurry", "crude oil"], "A", "Avoid damage.", "Fluids"],
        ["MEDIUM", "Killing a 4800 psi reservoir at 9000 ft TVD with 200 psi overbalance needs about", ["10.7 ppg", "10.3 ppg", "11.6 ppg", "9.8 ppg"], "A", "5000/(0.052 × 9000).", "Kill weight"],
        ["MEDIUM", "The lightest single-salt brine reaching that density is", ["CaCl₂", "NaCl", "ZnBr₂", "KCl at 8.4 ppg"], "A", "NaCl stops at 10 ppg.", "Brine choice"],
        ["HARD", "Blending 100 bbl of 12 ppg from 10 ppg and 14.2 ppg brines needs of the 10 ppg brine about", ["52 bbl", "48 bbl", "60 bbl", "40 bbl"], "A", "10x + 14.2(100 − x) = 1200.", "Blending"],
        ["HARD", "In cold climates a brine's suitability is limited by its", ["crystallisation temperature", "colour", "pH only", "viscosity only"], "A", "Salt drops out.", "Fluids"],
      ],
    },
    "Formation damage and skin": {
      lesson: [
        { id: "cause", type: "table", caption: "Causes of formation damage", headers: ["Cause", "Example"], rows: [["Fines migration", "Kaolinite moves at high velocity"], ["Clay swelling", "Smectite in fresh water"], ["Fluid blocks", "Water blocks, emulsions"], ["Precipitates", "Scale, asphaltene, wax"], ["Invasion", "Mud solids and filtrate"], ["Perforating", "Crushed zone around tunnels"]] },
        { id: "skin", type: "formula", label: "Effect on productivity", expression: "J_actual/J_ideal = ln(r_e/r_w)/[ln(r_e/r_w) + s];  Hawkins: s = (k/k_s − 1) ln(r_s/r_w)" },
        { id: "parts", type: "text", heading: "Total skin", body: "s_total = damage + perforation + partial penetration + deviation + rate-dependent (Dq in gas wells). Only the damage part is removed by stimulation." },
      ],
      mcqs: [
        ["EASY", "Migration of loose kaolinite particles that plug pore throats is", ["fines migration", "clay swelling", "scale", "coning"], "A", "Particle movement.", "Causes"],
        ["EASY", "Smectite clays swell most in contact with", ["fresh water", "high-salinity brine", "oil", "gas"], "A", "Low salinity.", "Causes"],
        ["MEDIUM", "With ln(r_e/r_w) = 7.6 and s = 7.6, the well produces what fraction of its undamaged rate?", ["0.5", "0.25", "1", "0.76"], "A", "7.6/15.2.", "Productivity"],
        ["MEDIUM", "Removing that skin would multiply the rate by", ["2", "1.5", "4", "7.6"], "A", "15.2/7.6.", "Productivity"],
        ["HARD", "A skin of 5 from a 2 ft damaged zone around a 0.3 ft well implies k_s/k of about", ["0.28", "0.5", "0.1", "0.72"], "A", "1/(1 + 5/ln 6.67).", "Hawkins"],
        ["HARD", "Which skin component cannot be removed by acidising?", ["Partial-penetration skin", "Mud-filtrate damage", "Fines plugging", "Carbonate scale"], "A", "Geometric.", "Skin components"],
      ],
    },
    "Well stimulation: acidising and fracturing": {
      lesson: [
        { id: "acid", type: "text", heading: "Matrix acidising", body: "Below fracture pressure. Carbonates: 15% HCl dissolves rock and forms wormholes. Sandstones: an HCl preflush (to remove carbonates and avoid CaF₂) followed by mud acid (12% HCl–3% HF) dissolves clays and fines. Acid fracturing etches fracture faces in carbonates." },
        { id: "frac", type: "text", heading: "Hydraulic fracturing", body: "Above fracture pressure: pad, then proppant-laden slurry, then flush. Low-permeability rock gains most; success is measured as fold of increase in productivity." },
        { id: "f", type: "formula", label: "Acid and productivity relations", expression: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂;  dissolving power β = 100.09/(2 × 36.46) = 1.37 lb/lb;  FOI = [ln(r_e/r_w) + s_old]/[ln(r_e/r_w) + s_new]" },
      ],
      mcqs: [
        ["EASY", "Sandstone matrix acidising uses", ["mud acid (HCl–HF)", "HCl only", "acetic acid only", "NaOH"], "A", "HF dissolves silicates.", "Acidising"],
        ["EASY", "Carbonate matrix acidising typically uses", ["15% HCl", "HF only", "mud acid", "water"], "A", "Dissolves calcite.", "Acidising"],
        ["MEDIUM", "The dissolving power of HCl on calcite is about", ["1.37 lb CaCO₃ per lb HCl", "0.73 lb/lb", "2.74 lb/lb", "1 lb/lb"], "A", "100.09/72.92.", "Stoichiometry"],
        ["MEDIUM", "1000 gal of 15% HCl (SG 1.075) dissolves about", ["1850 lb of CaCO₃", "1345 lb", "925 lb", "3700 lb"], "A", "1345 lb HCl × 1.37.", "Stoichiometry"],
        ["HARD", "k = 50 mD, h = 30 ft, an allowable Δp of 1000 psi, μ = 1 cP and ln(r_e/r_w) = 7.6 limit matrix injection to about", ["0.97 bbl/min", "9.7 bbl/min", "1397 bbl/min", "0.1 bbl/min"], "A", "1397 bbl/d.", "Matrix rate"],
        ["HARD", "Cutting skin from 5 to −4 with ln(r_e/r_w) = 7.6 gives a fold of increase of about", ["3.5", "2", "1.7", "9"], "A", "12.6/3.6.", "Fold of increase"],
      ],
    },
  },

  "Production Engineering": {
    "Inflow performance relationships": {
      lesson: [
        { id: "pi", type: "formula", label: "Single-phase (above bubble point)", expression: "q = J(p̄ − p_wf) (straight line)" },
        { id: "vogel", type: "formula", label: "Vogel (solution-gas drive, below bubble point)", expression: "q/q_max = 1 − 0.2(p_wf/p̄) − 0.8(p_wf/p̄)²" },
        { id: "comb", type: "formula", label: "Undersaturated reservoir with p_wf < p_b", expression: "q_b = J(p̄ − p_b);  q_max = q_b + Jp_b/1.8" },
        { id: "fet", type: "text", heading: "Others", body: "Fetkovich: q = C(p̄² − p_wf²)ⁿ. Future IPRs scale with reservoir pressure." },
      ],
      mcqs: [
        ["EASY", "Above the bubble point, the IPR is", ["a straight line", "Vogel's curve", "constant rate", "a parabola in q"], "A", "Constant PI.", "IPR"],
        ["EASY", "Vogel's IPR applies to", ["solution-gas-drive wells below the bubble point", "dry gas wells", "water injectors", "undersaturated oil only"], "A", "Two-phase inflow.", "Vogel"],
        ["MEDIUM", "p̄ = 2500 psi and a test of 500 STB/d at 1500 psi give q_max of about", ["845 STB/d", "1250 STB/d", "590 STB/d", "1000 STB/d"], "A", "500/0.592.", "Vogel"],
        ["MEDIUM", "That well would produce at 1000 psi about", ["669 STB/d", "845 STB/d", "500 STB/d", "600 STB/d"], "A", "845 × 0.792.", "Vogel"],
        ["HARD", "p̄ = 3000, p_b = 2000 psi and J = 1 STB/d/psi give q_max of about", ["2110 STB/d", "3000 STB/d", "1000 STB/d", "2800 STB/d"], "A", "1000 + 2000/1.8.", "Combined IPR"],
        ["HARD", "For that well, the rate at p_wf = p_b is", ["1000 STB/d", "2000 STB/d", "2110 STB/d", "0"], "A", "J(p̄ − p_b).", "Combined IPR"],
      ],
    },
    "Tubing performance and nodal analysis": {
      lesson: [
        { id: "tpr", type: "formula", label: "Tubing performance", expression: "p_wf = p_wh + Δp_gravity + Δp_friction (+ Δp_acceleration)" },
        { id: "node", type: "text", heading: "Nodal analysis", body: "Choose a node (often bottomhole). Inflow (IPR) and outflow (TPR) curves meet at the operating point; changing tubing size, wellhead pressure or artificial lift moves it. In vertical oil wells the gravity term usually dominates." },
        { id: "choke", type: "formula", label: "Gilbert critical-flow choke", expression: "p_wh = 435 R^0.546 q/S^1.89  (R in Mscf/STB, q in STB/d, S in 64ths of an inch)" },
      ],
      mcqs: [
        ["EASY", "In nodal analysis, the operating point is where", ["inflow and outflow curves intersect", "the IPR meets zero rate", "the tubing is empty", "the choke closes"], "A", "Same pressure and rate.", "Nodal"],
        ["EASY", "Under critical flow, a choke's rate is", ["independent of downstream pressure", "proportional to downstream pressure", "zero", "set by the separator"], "A", "Sonic at the throat.", "Chokes"],
        ["MEDIUM", "IPR p_wf = 2500 − 2q and TPR p_wf = 1000 + 0.5q give a rate of", ["600 STB/d", "750 STB/d", "400 STB/d", "1250 STB/d"], "A", "1500/2.5.", "Nodal"],
        ["MEDIUM", "The flowing bottomhole pressure there is", ["1300 psi", "1000 psi", "1500 psi", "1700 psi"], "A", "1000 + 300.", "Nodal"],
        ["HARD", "Gilbert with R = 0.8 Mscf/STB, q = 600 STB/d and a 32/64 in choke gives p_wh of about", ["330 psi", "660 psi", "165 psi", "500 psi"], "A", "435 × 0.885 × 600/699.", "Chokes"],
        ["HARD", "In a vertical oil well, the largest part of the tubing pressure drop is usually", ["hydrostatic (gravity)", "acceleration", "friction", "choke loss"], "A", "Mixture density.", "TPR"],
      ],
    },
    "Multiphase flow in tubing and flowlines": {
      lesson: [
        { id: "reg", type: "table", caption: "Flow patterns", headers: ["Vertical", "Horizontal"], rows: [["Bubble", "Stratified smooth, stratified wavy"], ["Slug", "Slug (intermittent)"], ["Churn", "Annular"], ["Annular (mist)", "Dispersed bubble"]] },
        { id: "f", type: "formula", label: "Definitions", expression: "v_sl = q_L/A, v_sg = q_g/A, v_m = v_sl + v_sg;  no-slip λ_L = q_L/(q_L + q_g);  ρ_m = ρ_LH_L + ρ_g(1 − H_L)" },
        { id: "cor", type: "text", heading: "Correlations", body: "In upward flow gas slips past liquid, so holdup H_L exceeds λ_L. Hagedorn–Brown is for vertical wells; Beggs–Brill handles any inclination; mechanistic models predict the flow pattern first. Gas wells load up with liquid below a critical velocity (Turner)." },
      ],
      mcqs: [
        ["EASY", "In upward two-phase flow, liquid holdup is usually", ["greater than the no-slip fraction", "less than the no-slip fraction", "zero", "equal to 1"], "A", "Gas slips ahead.", "Holdup"],
        ["EASY", "Slug flow is", ["intermittent liquid slugs and gas pockets", "a continuous liquid film only", "single-phase gas", "stratified flow"], "A", "Flow pattern.", "Patterns"],
        ["MEDIUM", "q_L = 0.01 m³/s and q_g = 0.02 m³/s in 0.01 m² give a no-slip liquid fraction of", ["0.333", "0.5", "0.667", "1"], "A", "0.01/0.03.", "Definitions"],
        ["MEDIUM", "With H_L = 0.45, ρ_L = 800 and ρ_g = 80 kg/m³, the mixture density is", ["404 kg/m³", "320 kg/m³", "440 kg/m³", "360 kg/m³"], "A", "360 + 44.", "Mixture density"],
        ["HARD", "The gravity pressure gradient is then about", ["3.96 kPa/m", "3.14 kPa/m", "7.85 kPa/m", "0.40 kPa/m"], "A", "404 × 9.81.", "Gradient"],
        ["HARD", "A correlation designed for all pipe inclinations is", ["Beggs–Brill", "Hagedorn–Brown", "Vogel", "Gilbert"], "A", "Inclined flow.", "Correlations"],
      ],
    },
    "Artificial lift": {
      lesson: [
        { id: "types", type: "table", caption: "Methods", headers: ["Method", "Suits"], rows: [["Sucker-rod (beam) pump", "Low rates, shallow to medium depth"], ["Gas lift", "Gassy or sandy wells, wide rates; lowers fluid gradient"], ["ESP", "High rates"], ["PCP", "Viscous, sandy oil"], ["Hydraulic jet or piston pump", "Deviated wells, remote power"], ["Plunger lift", "Liquid-loaded gas wells"]] },
        { id: "rod", type: "formula", label: "Rod-pump displacement", expression: "PD = 0.1166SND² bbl/d  (S stroke in, N strokes/min, D plunger diameter in)" },
        { id: "esp", type: "formula", label: "ESP sizing", expression: "head (ft) = Δp/(0.433 SG);  stages = head/head per stage;  hydraulic hp = 1.7 × 10⁻⁵ qΔp" },
      ],
      mcqs: [
        ["EASY", "The method best suited to very high liquid rates is usually", ["ESP", "plunger lift", "sucker-rod pumping", "intermittent gas lift"], "A", "Centrifugal pump.", "Methods"],
        ["EASY", "Gas lift works by", ["lowering the density of the fluid column", "pumping with rods", "heating the oil", "raising reservoir pressure"], "A", "Aerated column.", "Gas lift"],
        ["MEDIUM", "A 100 in stroke at 10 spm with a 1.75 in plunger displaces about", ["357 bbl/d", "204 bbl/d", "625 bbl/d", "36 bbl/d"], "A", "0.1166 × 100 × 10 × 3.06.", "Rod pump"],
        ["MEDIUM", "At 80% volumetric efficiency it produces about", ["286 bbl/d", "357 bbl/d", "446 bbl/d", "71 bbl/d"], "A", "0.8 × 357.", "Rod pump"],
        ["HARD", "An ESP lifting 1500 psi of SG 0.85 fluid at 25 ft per stage needs about", ["163 stages", "138 stages", "60 stages", "4076 stages"], "A", "1500/0.368/25.", "ESP"],
        ["HARD", "1000 bbl/d against 1500 psi needs hydraulic power of about", ["25.5 hp", "2.55 hp", "255 hp", "15 hp"], "A", "1.7e-5 × 1000 × 1500.", "ESP"],
      ],
    },
    "Production problems and flow assurance": {
      lesson: [
        { id: "probs", type: "table", caption: "Problems and remedies", headers: ["Problem", "Remedies"], rows: [["Sand production", "Gravel packs, screens, frac packs, rate control"], ["Water and gas coning", "Rate control, gel shut-off, recompletion"], ["Scale (CaCO₃, BaSO₄)", "Inhibitor squeezes, sulphate removal"], ["Wax (below the WAT)", "Insulation, heating, pigging, inhibitors"], ["Asphaltene", "Solvents, inhibitors"], ["Hydrates (high p, low T)", "Methanol or MEG, heating, insulation, depressurisation"], ["Corrosion (CO₂, H₂S)", "Inhibitors, alloys"]] },
        { id: "ham", type: "formula", label: "Hammerschmidt hydrate depression", expression: "ΔT (°F) = 2335w/[M(100 − w)]  ⇒  w = 100ΔT M/(2335 + ΔT M)" },
        { id: "sau", type: "formula", label: "Saucier gravel sizing", expression: "gravel D₅₀ ≈ 5–6 × formation sand D₅₀" },
      ],
      mcqs: [
        ["EASY", "Gas hydrates form at", ["high pressure and low temperature", "low pressure and high temperature", "any pressure above 500 °C", "only in oil"], "A", "Ice-like solids.", "Hydrates"],
        ["EASY", "A common thermodynamic hydrate inhibitor is", ["methanol or MEG", "barite", "xanthate", "bentonite"], "A", "Shifts the hydrate curve.", "Hydrates"],
        ["MEDIUM", "Depressing the hydrate point by 20 °F with methanol (M = 32.04) needs about", ["21.5 wt%", "10 wt%", "34.7 wt%", "50 wt%"], "A", "100 × 20 × 32.04/(2335 + 641).", "Hammerschmidt"],
        ["MEDIUM", "Formation sand with D₅₀ = 0.2 mm calls for gravel of about", ["1.0–1.2 mm", "0.2 mm", "0.04 mm", "5 mm"], "A", "5–6 × D₅₀.", "Sand control"],
        ["HARD", "The same 20 °F depression with MEG (M = 62.07) needs about", ["34.7 wt%", "21.5 wt%", "17 wt%", "50 wt%"], "A", "124 140/3576.", "Hammerschmidt"],
        ["HARD", "Barium sulphate scale commonly forms when", ["sulphate-rich seawater mixes with barium-rich formation water", "oil cools below the WAT", "gas expands", "pH falls"], "A", "Incompatible waters.", "Scale"],
      ],
    },
    "Production testing": {
      lesson: [
        { id: "txt", type: "text", heading: "Well tests at surface", body: "Each well is routed periodically through a test separator or multiphase meter to measure oil, water and gas rates. Field export is then allocated back to wells in proportion to their tests." },
        { id: "f", type: "formula", label: "Definitions", expression: "GOR = q_g/q_o;  water cut = q_w/(q_o + q_w);  GLR = q_g/(q_o + q_w);  allocation factor = measured export/Σ test rates" },
      ],
      mcqs: [
        ["EASY", "Water cut is", ["water rate divided by total liquid rate", "water rate divided by oil rate", "gas rate divided by water rate", "water in the gas"], "A", "Definition.", "Definitions"],
        ["EASY", "GOR is", ["gas rate divided by oil rate", "oil divided by gas", "gas divided by liquid", "gas divided by water"], "A", "Definition.", "Definitions"],
        ["MEDIUM", "800 STB/d oil with 0.6 MMscf/d gas gives a GOR of", ["750 scf/STB", "600 scf/STB", "1333 scf/STB", "480 scf/STB"], "A", "600 000/800.", "GOR"],
        ["MEDIUM", "800 STB/d oil and 200 bbl/d water give a water cut of", ["20%", "25%", "80%", "4%"], "A", "200/1000.", "Water cut"],
        ["HARD", "Tests summing to 10 000 STB/d against a 9500 STB/d export allocate an 800 STB/d well", ["760 STB/d", "800 STB/d", "842 STB/d", "950 STB/d"], "A", "800 × 0.95.", "Allocation"],
        ["HARD", "The gas–liquid ratio of that well is", ["600 scf/bbl", "750 scf/bbl", "3000 scf/bbl", "1000 scf/bbl"], "A", "600 000/1000.", "GLR"],
      ],
    },
  },

  "Surface Facilities": {
    "Field processing of oil and gas": {
      lesson: [
        { id: "ops", type: "table", caption: "Processing steps", headers: ["Step", "Means"], rows: [["Separation", "Two- or three-phase separators in stages"], ["Emulsion treating", "Heat, demulsifiers, electrostatic treaters"], ["Gas dehydration", "TEG absorption, molecular sieves"], ["Gas sweetening", "Amine absorption of H₂S and CO₂"], ["NGL recovery", "Refrigeration, turbo-expanders"], ["Produced water treatment", "Skimmers, hydrocyclones, flotation"]] },
        { id: "sb", type: "formula", label: "Separator sizing", expression: "liquid volume = q × retention time;  Souders–Brown: v_max = K√((ρ_l − ρ_g)/ρ_g)" },
      ],
      mcqs: [
        ["EASY", "Natural gas is commonly dehydrated with", ["triethylene glycol (TEG)", "amine", "caustic soda", "barite"], "A", "Glycol absorption.", "Dehydration"],
        ["EASY", "H₂S and CO₂ are removed from gas by", ["amine sweetening", "TEG", "heater treaters", "skimmers"], "A", "Acid gas absorption.", "Sweetening"],
        ["MEDIUM", "5000 bbl/d of liquid with 3 min retention needs liquid volume of about", ["10.4 bbl", "15 bbl", "104 bbl", "3.5 bbl"], "A", "5000/1440 × 3.", "Retention"],
        ["MEDIUM", "K = 0.35 ft/s, ρ_l = 50 and ρ_g = 2 lb/ft³ give a maximum gas velocity of about", ["1.71 ft/s", "0.35 ft/s", "8.4 ft/s", "2.5 ft/s"], "A", "0.35√24.", "Souders–Brown"],
        ["HARD", "Passing 10 actual ft³/s of gas at that velocity needs a vessel diameter of about", ["2.7 ft", "5.8 ft", "1.7 ft", "3.6 ft"], "A", "√(4 × 5.83/π).", "Separator sizing"],
        ["HARD", "Drying 10 MMscf/d from 60 to 7 lb water/MMscf removes about", ["530 lb/d", "600 lb/d", "53 lb/d", "70 lb/d"], "A", "10 × 53.", "Dehydration"],
      ],
    },
    "Storage, transportation and metering": {
      lesson: [
        { id: "st", type: "text", heading: "Storage and transport", body: "Floating-roof tanks cut vapour losses from crude; LPG is stored in pressurised spheres. Oil and gas move by pipeline (pumps or compressors, pigging) or tanker." },
        { id: "met", type: "table", caption: "Meters", headers: ["Meter", "Principle"], rows: [["Positive displacement", "Counts trapped volumes"], ["Turbine", "Rotor speed ∝ velocity"], ["Coriolis", "Direct mass flow"], ["Ultrasonic", "Transit time"], ["Orifice", "Differential pressure (gas)"]] },
        { id: "f", type: "formula", label: "Custody-transfer relations", expression: "°API = 141.5/SG − 131.5;  meter factor = prover volume/meter volume;  NSV = GOV × CTL × CPL × (1 − BS&W)" },
      ],
      mcqs: [
        ["EASY", "Floating-roof tanks are used mainly to", ["reduce evaporation losses", "heat the crude", "separate water", "measure flow"], "A", "No vapour space.", "Storage"],
        ["EASY", "A Coriolis meter measures", ["mass flow directly", "volume by counting", "velocity by rotor", "pressure only"], "A", "Tube twisting.", "Metering"],
        ["MEDIUM", "Crude of SG 0.85 has an API gravity of about", ["35°", "85°", "25°", "45°"], "A", "141.5/0.85 − 131.5.", "API gravity"],
        ["MEDIUM", "A prover volume of 100.0 bbl against a meter reading of 100.4 bbl gives a meter factor of", ["0.996", "1.004", "0.96", "1.04"], "A", "100/100.4.", "Proving"],
        ["HARD", "10 000 bbl gross with CTL 0.99, CPL 1.002 and 0.5% BS&W gives a net standard volume of about", ["9870 bbl", "9900 bbl", "9950 bbl", "9820 bbl"], "A", "10 000 × 0.99 × 1.002 × 0.995.", "Net volume"],
        ["HARD", "f = 0.02, L = 10 km, D = 0.3 m, v = 2 m/s and ρ = 850 kg/m³ give a pipeline pressure drop of about", ["1.13 MPa", "0.11 MPa", "11.3 MPa", "0.57 MPa"], "A", "f(L/D)ρv²/2.", "Pipelines"],
      ],
    },
  },

  "Offshore Structures": {
    "Ocean environment and offshore operations": {
      lesson: [
        { id: "env", type: "text", heading: "Metocean loads", body: "Waves, currents, wind, tides and in some areas ice set offshore design. Linear (Airy) wave theory gives wavelength and particle kinematics; deep water means depth greater than half a wavelength." },
        { id: "wave", type: "formula", label: "Deep-water linear waves", expression: "L = gT²/(2π);  c = L/T;  surface particle speed u = πH/T;  energy E = ρgH²/8 per unit area" },
        { id: "mor", type: "formula", label: "Morison force per unit length", expression: "f = ½ρC_D D|u|u + ρC_M(πD²/4)u̇" },
      ],
      mcqs: [
        ["EASY", "The Morison equation combines", ["drag and inertia forces", "lift and buoyancy", "wind and tide", "weight and friction"], "A", "Slender members.", "Wave forces"],
        ["EASY", "Water is 'deep' for waves when its depth exceeds about", ["half a wavelength", "one wave height", "a tenth of a wavelength", "100 m always"], "A", "Seabed not felt.", "Waves"],
        ["MEDIUM", "A 10 s deep-water wave has a wavelength of about", ["156 m", "98 m", "312 m", "15.6 m"], "A", "9.81 × 100/2π.", "Waves"],
        ["MEDIUM", "A 5 m high, 10 s wave has a surface particle speed of about", ["1.57 m/s", "3.14 m/s", "0.5 m/s", "15.6 m/s"], "A", "π × 5/10.", "Waves"],
        ["HARD", "That speed on a 1 m member with C_D = 1 in seawater gives a drag of about", ["1.26 kN/m", "2.53 kN/m", "0.63 kN/m", "12.6 kN/m"], "A", "½ × 1025 × 1.571².", "Morison"],
        ["HARD", "The energy of a 5 m wave is about", ["31 kJ/m²", "126 kJ/m²", "3.1 kJ/m²", "63 kJ/m²"], "A", "1025 × 9.81 × 25/8.", "Waves"],
      ],
    },
    "Fixed platforms and mobile offshore units": {
      lesson: [
        { id: "types", type: "table", caption: "Offshore units", headers: ["Unit", "Typical use"], rows: [["Steel jacket", "Fixed platform, shallow to about 400 m"], ["Gravity-based structure", "Concrete, heavy topsides, storage"], ["Compliant tower", "Deeper fixed structure that sways"], ["Jack-up", "Mobile drilling to about 150 m"], ["Semi-submersible", "Drilling or production in deep water"], ["TLP, spar", "Deep-water production; small heave"], ["Drillship, FPSO", "Deep-water drilling; production with storage"]] },
        { id: "heave", type: "formula", label: "Heave natural period", expression: "T = 2π√[(m + m_a)/(ρgA_wp)]" },
        { id: "note", type: "text", heading: "Design aim", body: "Keep natural periods away from wave energy (about 5–20 s). Spars and semis have small waterplane areas, so long heave periods; TLP tendons restrain heave altogether." },
      ],
      mcqs: [
        ["EASY", "A jack-up rig is used in", ["shallow water", "ultra-deep water", "ice only", "rivers only"], "A", "Legs to seabed.", "Units"],
        ["EASY", "A tension-leg platform restrains heave with", ["vertical tendons", "catenary chains only", "thrusters", "ballast tanks only"], "A", "Taut tethers.", "Units"],
        ["MEDIUM", "A waterplane area of 500 m² in seawater gives a heave stiffness of about", ["5.0 MN/m", "0.5 MN/m", "50 MN/m", "4.9 kN/m"], "A", "1025 × 9.81 × 500.", "Heave"],
        ["MEDIUM", "With 30 000 t mass and 10 000 t added mass, the heave period is about", ["17.7 s", "8.9 s", "35 s", "5 s"], "A", "2π√(4 × 10⁷/5.03 × 10⁶).", "Heave"],
        ["HARD", "Halving the waterplane area changes that period to about", ["25 s", "12.5 s", "35 s", "17.7 s"], "A", "× √2.", "Heave"],
        ["HARD", "A spar has a long heave period mainly because of its", ["small waterplane area and deep draft", "large deck", "tendons", "steel jacket legs"], "A", "Low stiffness, large mass.", "Design"],
      ],
    },
    "Station keeping: mooring and dynamic positioning": {
      lesson: [
        { id: "moor", type: "text", heading: "Mooring", body: "Spread catenary moorings (chain or wire), taut-leg polyester systems in deep water, and turret moorings that let an FPSO weathervane." },
        { id: "cat", type: "formula", label: "Catenary line (submerged weight w, horizontal tension H, depth h)", expression: "suspended length s = √[h(h + 2H/w)];  top tension T = H + wh;  horizontal span x = (H/w) asinh(ws/H)" },
        { id: "dp", type: "text", heading: "Dynamic positioning", body: "Thrusters controlled by computer hold position using references such as DGPS, hydroacoustics and taut wires. Class 1 has no redundancy; class 2 survives a single active failure; class 3 also survives fire or flooding of one compartment." },
      ],
      mcqs: [
        ["EASY", "Dynamic positioning holds station using", ["computer-controlled thrusters", "anchors only", "tendons", "legs on the seabed"], "A", "Active control.", "DP"],
        ["EASY", "A turret mooring lets an FPSO", ["weathervane into the weather", "jack up", "dive", "drill faster"], "A", "Rotates about the turret.", "Mooring"],
        ["MEDIUM", "In 200 m depth with w = 1000 N/m and H = 500 kN, the suspended line length is about", ["490 m", "200 m", "700 m", "245 m"], "A", "√(200 × 1200).", "Catenary"],
        ["MEDIUM", "The top tension is", ["700 kN", "500 kN", "200 kN", "1000 kN"], "A", "500 + 1000 × 200 N.", "Catenary"],
        ["HARD", "The horizontal span of that suspended line is about", ["434 m", "490 m", "500 m", "200 m"], "A", "500 asinh(0.98) m.", "Catenary"],
        ["HARD", "DP class 3 differs from class 2 by also tolerating", ["fire or flooding of one compartment", "no failures", "loss of all thrusters", "GPS-free operation only"], "A", "Physical separation.", "DP"],
      ],
    },
  },

  "Offshore Drilling and Production": {
    "Offshore drilling operations": {
      lesson: [
        { id: "units", type: "text", heading: "From fixed and mobile units", body: "Platform rigs and tender-assisted rigs drill from fixed structures; jack-ups use a cantilevered drill floor with a surface BOP. Semi-submersibles and drillships use a subsea BOP on the wellhead and a tensioned marine riser to return mud, with heave compensation to keep weight on bit steady." },
        { id: "rm", type: "formula", label: "Riser margin", expression: "MW needed with riser disconnected = (p_pore − 0.445 × water depth)/(0.052 × depth below mudline)" },
        { id: "haz", type: "callout", variant: "note", body: "Shallow hazards such as shallow gas and shallow water flow are checked with site surveys before spudding." },
      ],
      mcqs: [
        ["EASY", "Semi-submersibles and drillships use", ["a subsea BOP and marine riser", "a surface BOP on a jacket", "no BOP", "legs on the seabed"], "A", "Floating units.", "Units"],
        ["EASY", "A heave compensator", ["keeps weight on bit steady as the vessel heaves", "raises mud weight", "cuts the riser", "replaces the BOP"], "A", "Motion compensation.", "Equipment"],
        ["MEDIUM", "3000 ft of seawater (0.445 psi/ft) exerts about", ["1335 psi", "1560 psi", "445 psi", "3000 psi"], "A", "0.445 × 3000.", "Hydrostatics"],
        ["MEDIUM", "Pore pressure 4800 psi at 7000 ft below the mudline in 3000 ft of water needs, with the riser disconnected, about", ["9.52 ppg", "9.23 ppg", "8.6 ppg", "10.5 ppg"], "A", "3465/(0.052 × 7000).", "Riser margin"],
        ["HARD", "With the riser connected (10 000 ft total), 9.23 ppg suffices, so the riser margin is about", ["0.29 ppg", "0.5 ppg", "1.0 ppg", "0.05 ppg"], "A", "9.52 − 9.23.", "Riser margin"],
        ["HARD", "Conventional mud returns from a floating rig need", ["a marine drilling riser", "no riser", "a TLP", "a jack-up leg"], "A", "Return path to the rig.", "Risers"],
      ],
    },
    "Conductors, risers and umbilicals": {
      lesson: [
        { id: "types", type: "table", caption: "Components", headers: ["Item", "Role"], rows: [["Conductor", "First structural casing, driven or jetted"], ["Drilling riser", "Low-pressure conduit from subsea BOP to rig"], ["Production risers", "Top-tensioned, flexible, steel catenary (SCR), hybrid"], ["Umbilical", "Hydraulic, electrical, fibre-optic and chemical-injection lines to subsea equipment"]] },
        { id: "viv", type: "formula", label: "Tension and vortex-induced vibration", expression: "top tension ≈ factor × submerged weight;  shedding frequency f = St·U/D (St ≈ 0.2)" },
        { id: "note", type: "text", heading: "VIV", body: "Helical strakes or fairings suppress vortex-induced vibration of risers in strong currents." },
      ],
      mcqs: [
        ["EASY", "An umbilical supplies subsea equipment with", ["hydraulic, electrical and chemical lines", "oil export", "drilling mud", "seawater only"], "A", "Control and injection.", "Umbilicals"],
        ["EASY", "A steel catenary riser hangs", ["in a free catenary from the floater to the seabed", "vertically under high tension only", "inside the conductor", "on a jacket leg"], "A", "SCR.", "Risers"],
        ["MEDIUM", "A 1000 m riser weighing 1.5 kN/m submerged has a submerged weight of", ["1500 kN", "150 kN", "15 000 kN", "1.5 kN"], "A", "1.5 × 1000.", "Tension"],
        ["MEDIUM", "With a tension factor of 1.3, the top tension is about", ["1950 kN", "1500 kN", "1150 kN", "3000 kN"], "A", "1.3 × 1500.", "Tension"],
        ["HARD", "A 0.5 m riser in a 1 m/s current sheds vortices at about", ["0.4 Hz", "4 Hz", "0.1 Hz", "2 Hz"], "A", "0.2 × 1/0.5.", "VIV"],
        ["HARD", "Vortex-induced vibration of risers is reduced by", ["helical strakes or fairings", "more internal pressure", "thinner walls", "higher current"], "A", "Disrupt shedding.", "VIV"],
      ],
    },
    "Subsea completion and deep-water systems": {
      lesson: [
        { id: "sys", type: "text", heading: "Subsea systems", body: "Subsea wellheads and trees (vertical, or horizontal trees that let tubing be pulled without removing the tree), manifolds and templates, flowlines and tie-backs to a host, subsea boosting and separation, and electro-hydraulic multiplexed controls for long offsets." },
        { id: "dw", type: "text", heading: "Deep-water challenges", body: "High hydrostatic pressure, seabed temperatures near 4 °C (hydrate and wax risk), long cold tie-backs needing insulation or heating, and riser and mooring loads." },
        { id: "f", type: "formula", label: "Useful estimates", expression: "seabed pressure = ρgh;  flowline heat loss Q = UπDLΔT;  pump power P = qΔp/η" },
      ],
      mcqs: [
        ["EASY", "A horizontal subsea tree allows", ["pulling tubing without removing the tree", "drilling without a BOP", "no valves", "only gas production"], "A", "Tubing hanger in the tree.", "Trees"],
        ["EASY", "A subsea tie-back sends production to", ["an existing host facility", "the seabed", "the atmosphere", "the reservoir"], "A", "Shared processing.", "Tie-backs"],
        ["MEDIUM", "At 2000 m water depth, the seabed hydrostatic pressure is about", ["20.1 MPa", "2.0 MPa", "201 MPa", "10 MPa"], "A", "1025 × 9.81 × 2000.", "Pressure"],
        ["MEDIUM", "U = 5 W/m²·K, D = 0.3 m, L = 10 km and ΔT = 40 K give a heat loss of about", ["1.9 MW", "0.19 MW", "19 MW", "0.6 MW"], "A", "5π × 0.3 × 10⁴ × 40.", "Heat loss"],
        ["HARD", "Boosting 0.1 m³/s by 5 MPa at 70% efficiency needs about", ["714 kW", "500 kW", "350 kW", "7.1 MW"], "A", "0.1 × 5 × 10⁶/0.7.", "Boosting"],
        ["HARD", "Long-offset subsea fields usually use controls that are", ["electro-hydraulic multiplexed", "direct hydraulic only", "manual by divers", "pneumatic"], "A", "Fast response over distance.", "Controls"],
      ],
    },
    "Offshore production, storage and single-point mooring": {
      lesson: [
        { id: "fac", type: "text", heading: "Facilities", body: "Processing platforms separate and treat oil, gas and water; water-injection platforms deaerate (to a few ppb oxygen), filter and often remove sulphate from seawater to prevent scale and souring. FPSOs produce, store and offload; shuttle tankers load at single-point moorings (CALM buoys, SBMs) or in tandem. Pipelines and utilities (power, heating, cooling) complete the system." },
        { id: "vrr", type: "formula", label: "Voidage replacement", expression: "VRR = injected reservoir volume/produced reservoir volume = (W_iB_w)/(q_oB_o + q_wB_w + free gas)" },
      ],
      mcqs: [
        ["EASY", "A single-point mooring buoy is used to", ["load tankers offshore", "drill wells", "separate gas", "inject water"], "A", "Tanker loading.", "SPM"],
        ["EASY", "An FPSO combines", ["production, storage and offloading", "drilling and jack-up", "only gas compression", "only accommodation"], "A", "Floating production storage and offloading.", "FPSO"],
        ["MEDIUM", "1 MMbbl of storage at 100 000 bbl/d fills in", ["10 days", "1 day", "100 days", "5 days"], "A", "10⁶/10⁵.", "Storage"],
        ["MEDIUM", "An 800 000 bbl shuttle tanker at that rate calls every", ["8 days", "10 days", "4 days", "80 days"], "A", "800 000/100 000.", "Offloading"],
        ["HARD", "Producing 50 000 STB/d oil (B_o 1.3) and 10 000 bbl/d water (B_w 1.02) needs, for VRR = 1, water injection of about (B_w 1.0)", ["75 200 bbl/d", "60 000 bbl/d", "65 000 bbl/d", "85 000 bbl/d"], "A", "65 000 + 10 200.", "Voidage"],
        ["HARD", "Sulphate removal from injection seawater mainly prevents", ["barium sulphate scale and reservoir souring", "hydrates", "wax", "corrosion of the deck"], "A", "No SO₄²⁻ for BaSO₄ or SRB.", "Water injection"],
      ],
    },
  },
};
