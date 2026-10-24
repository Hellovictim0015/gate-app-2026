// PE · Formation Evaluation, Health Safety and Environment, Enhanced Oil Recovery and Latest Trends topics: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const PE_EVALUATION: Record<string, Record<string, TopicContent>> = {
  "Well Logging": {
    "Spontaneous potential log": {
      lesson: [
        { id: "ssp", type: "formula", label: "Static SP", expression: "SSP = −K log(R_mf/R_w),  K ≈ 61 + 0.133T (°F) mV" },
        { id: "use", type: "text", heading: "Reading the SP", body: "The SP records natural potentials between mud filtrate and formation water. Shales give a straight baseline; permeable sands deflect negatively when R_mf > R_w, and the deflection reverses when R_mf < R_w. The SP needs a conductive, water-based mud and does not work in oil-based mud." },
        { id: "vsh", type: "formula", label: "Shale volume from SP", expression: "V_sh ≈ 1 − PSP/SSP" },
      ],
      mcqs: [
        ["EASY", "The SP log needs", ["a conductive water-based mud", "oil-based mud", "air drilling", "cased hole"], "A", "Electrochemical circuit.", "Requirements"],
        ["EASY", "Opposite thick shales, the SP shows", ["a nearly straight shale baseline", "maximum deflection", "zero resistivity", "gas crossover"], "A", "Reference line.", "Reading"],
        ["MEDIUM", "At 150 °F with R_mf/R_w = 10, SSP is about", ["−81 mV", "−61 mV", "+81 mV", "−8 mV"], "A", "−(61 + 20) log 10.", "SSP"],
        ["MEDIUM", "SSP = −70 mV, K = 80 and R_mf = 0.5 Ω·m give R_w of about", ["0.067 Ω·m", "0.67 Ω·m", "0.0067 Ω·m", "3.75 Ω·m"], "A", "0.5/10^0.875.", "R_w"],
        ["HARD", "A shaly sand reading PSP = −35 mV against SSP = −70 mV has V_sh of about", ["0.5", "0.35", "0.7", "0.25"], "A", "1 − 35/70.", "Shale volume"],
        ["HARD", "A positive (reversed) SP deflection in a sand means", ["R_mf < R_w", "R_mf > R_w", "oil-based mud", "a gas zone only"], "A", "Sign of log(R_mf/R_w).", "Reading"],
      ],
    },
    "Resistivity logs and Archie's equation": {
      lesson: [
        { id: "arch", type: "formula", label: "Archie's equations", expression: "F = a/φ^m;  R_o = FR_w;  S_w^n = FR_w/R_t;  flushed zone: S_xo^n = FR_mf/R_xo" },
        { id: "tools", type: "text", heading: "Tools", body: "Induction tools suit fresh or oil-based mud and moderate resistivity; laterologs suit salty mud and high resistivity. Shallow, medium and deep readings resolve invasion (R_xo, R_t). Moveable hydrocarbons show where S_xo is well above S_w." },
      ],
      mcqs: [
        ["EASY", "Archie's equation gives", ["water saturation from resistivity and porosity", "permeability from porosity", "pressure from depth", "shale volume from GR"], "A", "Clean formations.", "Archie"],
        ["EASY", "In oil-based mud, the usual resistivity tool is", ["induction", "laterolog", "SP", "microlog only"], "A", "No conductive path needed.", "Tools"],
        ["MEDIUM", "a = 1, m = 2 and φ = 0.2 give a formation factor of", ["25", "5", "50", "10"], "A", "1/0.04.", "Formation factor"],
        ["MEDIUM", "With R_w = 0.05 Ω·m and R_t = 20 Ω·m (n = 2), S_w is", ["0.25", "0.5", "0.0625", "0.75"], "A", "√(1.25/20).", "Saturation"],
        ["HARD", "With R_mf = 0.5 and R_xo = 20 Ω·m, S_xo is about", ["0.79", "0.25", "0.63", "0.5"], "A", "√(12.5/20).", "Flushed zone"],
        ["HARD", "The Humble formula (a = 0.62, m = 2.15) at φ = 0.2 gives F of about", ["19.7", "25", "15.5", "3.1"], "A", "0.62/0.2^2.15.", "Formation factor"],
      ],
    },
    "Porosity logs: density, neutron and sonic": {
      lesson: [
        { id: "f", type: "formula", label: "Porosity from logs", expression: "density: φ_D = (ρ_ma − ρ_b)/(ρ_ma − ρ_f);  sonic (Wyllie): φ_S = (Δt − Δt_ma)/(Δt_f − Δt_ma);  gas zones: φ ≈ √((φ_N² + φ_D²)/2)" },
        { id: "tools", type: "text", heading: "Tools", body: "The density tool measures electron density by Compton scattering of gamma rays. The neutron tool responds to hydrogen index, so gas reads low. Neutron–density crossover therefore flags gas. The sonic tool measures interval transit time and misses vuggy porosity." },
        { id: "ma", type: "table", caption: "Matrix values", headers: ["Matrix", "ρ_ma (g/cm³)", "Δt_ma (μs/ft)"], rows: [["Sandstone", "2.65", "55.5"], ["Limestone", "2.71", "47.6"], ["Dolomite", "2.87", "43.5"]] },
      ],
      mcqs: [
        ["EASY", "Gas in a formation makes neutron porosity read", ["low, with density porosity high (crossover)", "high", "unchanged", "negative density"], "A", "Low hydrogen index.", "Gas effect"],
        ["EASY", "The density tool measures", ["electron density by gamma-ray scattering", "hydrogen index", "transit time", "natural radioactivity"], "A", "Compton scattering.", "Tools"],
        ["MEDIUM", "A sandstone with ρ_b = 2.32 g/cm³ and fresh-water fluid has φ_D of", ["0.20", "0.25", "0.12", "0.32"], "A", "0.33/1.65.", "Density"],
        ["MEDIUM", "Δt = 86 μs/ft in sandstone (Δt_f = 189) gives a sonic porosity of about", ["0.23", "0.45", "0.16", "0.30"], "A", "30.5/133.5.", "Sonic"],
        ["HARD", "In a gas sand, φ_N = 0.10 and φ_D = 0.26 give a corrected porosity of about", ["0.20", "0.18", "0.26", "0.10"], "A", "√(0.0388).", "Gas correction"],
        ["HARD", "A limestone with ρ_b = 2.45 g/cm³ has φ_D of about", ["0.15", "0.12", "0.20", "0.26"], "A", "0.26/1.71.", "Density"],
      ],
    },
    "Gamma-ray logs": {
      lesson: [
        { id: "gr", type: "text", heading: "Natural gamma ray", body: "Measures natural radioactivity from potassium, thorium and uranium, in API units. Shales read high, clean sands and carbonates low. Spectral GR separates K, Th and U: uranium flags organic shales, and K-feldspar or mica can make clean sands read high." },
        { id: "vsh", type: "formula", label: "Shale volume", expression: "I_GR = (GR − GR_min)/(GR_max − GR_min);  Larionov (Tertiary): V_sh = 0.083(2^(3.7I_GR) − 1);  older rocks: V_sh = 0.33(2^(2I_GR) − 1)" },
      ],
      mcqs: [
        ["EASY", "A high gamma-ray reading usually indicates", ["shale", "clean sandstone", "gas", "salt"], "A", "Clay minerals hold K and Th.", "Reading"],
        ["EASY", "Spectral gamma-ray logs separate contributions from", ["K, Th and U", "Na, Cl and Ca", "H, C and O", "Fe, Mg and Al"], "A", "Three radioactive families.", "Spectral GR"],
        ["MEDIUM", "GR = 60 with clean 20 and shale 120 API gives I_GR of", ["0.4", "0.5", "0.6", "0.33"], "A", "40/100.", "Shale index"],
        ["MEDIUM", "Larionov's Tertiary correction then gives V_sh of about", ["0.15", "0.40", "0.24", "0.08"], "A", "0.083(2^1.48 − 1).", "Larionov"],
        ["HARD", "Larionov's older-rock correction gives about", ["0.24", "0.15", "0.40", "0.33"], "A", "0.33(2^0.8 − 1).", "Larionov"],
        ["HARD", "A clean arkosic sand may read high GR because of", ["potassium feldspar", "quartz", "calcite", "pore water"], "A", "K-40.", "Pitfalls"],
      ],
    },
    "LWD, imaging and NMR logging": {
      lesson: [
        { id: "lwd", type: "text", heading: "LWD and imaging", body: "Logging while drilling records data before much invasion and supports real-time geosteering. Microresistivity imagers (FMS, FMI) and ultrasonic imagers map bedding, fractures and breakouts. A planar feature cuts the borehole as a sinusoid; dip = tan⁻¹(h/d) for amplitude h and hole diameter d." },
        { id: "nmr", type: "text", heading: "NMR", body: "NMR measures hydrogen relaxation (T₂ distributions), giving porosity independent of lithology. Bound fluid lies below a T₂ cutoff (≈ 33 ms in sandstone, ≈ 92 ms in carbonates) and free fluid above it." },
        { id: "coates", type: "formula", label: "Timur–Coates permeability", expression: "k = (φ/C)⁴ (FFI/BVI)²  (φ in porosity units)" },
      ],
      mcqs: [
        ["EASY", "LWD data are especially useful for", ["real-time geosteering", "cement evaluation", "casing inspection", "production logging"], "A", "Data while drilling.", "LWD"],
        ["EASY", "NMR porosity is", ["largely independent of lithology", "affected strongly by matrix density", "from natural gamma rays", "from transit time"], "A", "Hydrogen in fluids.", "NMR"],
        ["MEDIUM", "Timur–Coates with C = 10, φ = 20 p.u., FFI = 15 and BVI = 5 gives k of", ["144 mD", "48 mD", "16 mD", "1440 mD"], "A", "2⁴ × 3².", "Coates"],
        ["MEDIUM", "The usual T₂ cutoff for sandstones is about", ["33 ms", "92 ms", "3 ms", "330 ms"], "A", "Empirical.", "NMR"],
        ["HARD", "A sinusoid of amplitude 0.1 m in a 0.2 m borehole indicates a dip of about", ["27°", "45°", "63°", "11°"], "A", "tan⁻¹ 0.5.", "Imaging"],
        ["HARD", "Bound-fluid volume (BVI) comes from", ["T₂ components below the cutoff", "T₂ above the cutoff", "the gamma-ray log", "the caliper"], "A", "Small pores relax fast.", "NMR"],
      ],
    },
    "Formation testers": {
      lesson: [
        { id: "use", type: "text", heading: "Wireline formation testers (RFT, MDT)", body: "A probe seals against the borehole wall to measure formation pressure and take fluid samples. Pressures against depth give fluid gradients; gradient intersections give contacts. Drawdown during the pretest gives mobility k/μ. Supercharging can make low-permeability zones read too high." },
        { id: "f", type: "formula", label: "Gradients and mobility", expression: "fluid SG = gradient/0.433 (psi/ft);  contact where two gradient lines meet;  k/μ ≈ 5660q/Δp (mD/cP, q in cm³/s, Δp in psi, standard probe)" },
      ],
      mcqs: [
        ["EASY", "A wireline formation tester measures", ["formation pressure and takes fluid samples", "porosity", "natural radioactivity", "cement bond"], "A", "Probe tool.", "Purpose"],
        ["EASY", "A fluid contact is found where", ["two pressure–depth gradient lines meet", "GR is highest", "the caliper widens", "SP is zero"], "A", "Gradient change.", "Contacts"],
        ["MEDIUM", "A pressure gradient of 0.33 psi/ft means a fluid density of about", ["0.76 g/cm³", "0.33 g/cm³", "1.0 g/cm³", "0.43 g/cm³"], "A", "0.33/0.433.", "Gradients"],
        ["MEDIUM", "Water p = 3000 + 0.45(D − 6000) and oil p = 3050 + 0.33(D − 6000) meet at", ["6417 ft", "6000 ft", "5583 ft", "6120 ft"], "A", "0.12x = 50.", "Contacts"],
        ["HARD", "q = 0.5 cm³/s with a 50 psi drawdown gives a mobility of about", ["57 mD/cP", "5.7 mD/cP", "566 mD/cP", "113 mD/cP"], "A", "5660 × 0.5/50.", "Mobility"],
        ["HARD", "In tight zones, tester pressures may read too high because of", ["supercharging by mud filtrate", "gas crossover", "cement", "high GR"], "A", "Filtrate overpressure.", "Pitfalls"],
      ],
    },
    "Cement evaluation and casing inspection logs": {
      lesson: [
        { id: "cbl", type: "text", heading: "Cement bond logs", body: "The CBL measures the amplitude of the casing arrival: high in free pipe, low where cement bonds well. The VDL shows the full waveform; strong formation arrivals mean good bond to both pipe and formation. Ultrasonic tools (USIT) map acoustic impedance around the pipe (cement ≈ 3–7 MRayl, water ≈ 1.5, gas ≈ 0.1); segmented tools (SFT) show channels. A microannulus can make bond look poor and clears when logged under pressure." },
        { id: "bi", type: "formula", label: "Bond index and metal loss", expression: "BI = attenuation in zone/attenuation at full bond;  wall loss = 1 − t_measured/t_nominal" },
        { id: "ci", type: "text", heading: "Casing inspection", body: "Multi-finger calipers, magnetic flux leakage and ultrasonic thickness tools find corrosion, wear and holes." },
      ],
      mcqs: [
        ["EASY", "A low CBL amplitude indicates", ["good cement bond", "free pipe", "gas", "no casing"], "A", "Energy absorbed by cement.", "CBL"],
        ["EASY", "On a VDL, strong formation arrivals indicate", ["good bond to pipe and formation", "free pipe", "a microannulus", "open hole"], "A", "Energy reaches formation.", "VDL"],
        ["MEDIUM", "Attenuation of 8 dB/ft against 10 dB/ft at full bond gives a bond index of", ["0.8", "1.25", "0.2", "0.08"], "A", "8/10.", "Bond index"],
        ["MEDIUM", "A 0.5 in wall measured at 0.35 in has lost", ["30%", "15%", "70%", "35%"], "A", "1 − 0.7.", "Casing inspection"],
        ["HARD", "Ultrasonic imagers tell cement from water because cement's acoustic impedance is", ["higher (≈ 3–7 MRayl vs 1.5)", "lower", "the same", "zero"], "A", "Impedance contrast.", "USIT"],
        ["HARD", "Poor bond caused by a microannulus usually", ["improves when logged with pressure on the casing", "worsens under pressure", "cannot be detected", "shows as free pipe in gas"], "A", "Closes the gap.", "Microannulus"],
      ],
    },
    "Production logging": {
      lesson: [
        { id: "tools", type: "table", caption: "Production logging tools", headers: ["Tool", "Measures"], rows: [["Spinner flowmeter", "Fluid velocity"], ["Temperature", "Entries (gas entry cools), behind-pipe flow"], ["Pressure", "Gradients and flowing pressure"], ["Gradiomanometer, density", "Mixture density, so holdup"], ["Capacitance, optical, resistivity probes", "Water or gas holdup"], ["Tracers", "Injection profiles"]] },
        { id: "f", type: "formula", label: "Interpretation", expression: "zone contribution = flow above − flow below;  v = q/A;  mean velocity ≈ 0.83 × spinner (centre-line) velocity;  ρ_m = ρ_wy_w + ρ_o(1 − y_w)" },
      ],
      mcqs: [
        ["EASY", "A spinner flowmeter measures", ["fluid velocity in the wellbore", "formation porosity", "cement bond", "natural radioactivity"], "A", "Impeller rotation.", "Tools"],
        ["EASY", "A cooling anomaly on a temperature log often marks", ["a gas entry", "a shale", "a casing collar", "a cement plug"], "A", "Joule–Thomson cooling.", "Temperature"],
        ["MEDIUM", "1000 bbl/d above the top zone and 600 bbl/d below it mean the top zone gives", ["40%", "60%", "400%", "16%"], "A", "400/1000.", "Contributions"],
        ["MEDIUM", "A mixture density of 0.9 g/cm³ with oil 0.8 and water 1.0 means water holdup of", ["0.5", "0.9", "0.1", "0.2"], "A", "(0.9 − 0.8)/0.2.", "Holdup"],
        ["HARD", "1000 bbl/d in 6.094 in ID casing has a mean velocity of about", ["19 ft/min", "1.9 ft/min", "190 ft/min", "4 ft/min"], "A", "3.90 ft³/min ÷ 0.203 ft².", "Velocity"],
        ["HARD", "That mean velocity corresponds to a centre-line spinner velocity of about", ["23 ft/min", "16 ft/min", "19 ft/min", "30 ft/min"], "A", "19.3/0.83.", "Velocity"],
      ],
    },
    "Log interpretation and cross-plots": {
      lesson: [
        { id: "wf", type: "text", heading: "Quick-look workflow", body: "Use GR or SP to separate shale from reservoir, resistivity to flag hydrocarbons, porosity logs for φ, and Archie for S_w. Apply cutoffs (e.g. φ, S_w and V_sh limits) to find net pay." },
        { id: "xp", type: "table", caption: "Cross-plots", headers: ["Plot", "Gives"], rows: [["Neutron–density", "Lithology and porosity; gas"], ["Pickett (log R_t vs log φ)", "Slope −m; S_w lines; R_w"], ["Hingle", "R_w and S_w on special scales"], ["M–N, MID plots", "Complex lithology"]] },
        { id: "bvw", type: "formula", label: "Pickett lines and bulk volume water", expression: "R_t = R_w/(φ^m S_w^n);  BVW = φS_w (constant BVW ⇒ irreducible water)" },
      ],
      mcqs: [
        ["EASY", "A neutron–density cross-plot is used mainly for", ["lithology and porosity", "cement bond", "pressure", "production rates"], "A", "Two porosity tools.", "Cross-plots"],
        ["EASY", "On a Pickett plot, the water-bearing line has slope", ["−m", "m", "−n", "1"], "A", "log R_t vs log φ.", "Pickett"],
        ["MEDIUM", "With m = 2 and R_w = 0.05 Ω·m, the S_w = 1 line at φ = 0.1 is at R_t of", ["5 Ω·m", "0.5 Ω·m", "50 Ω·m", "20 Ω·m"], "A", "0.05/0.01.", "Pickett"],
        ["MEDIUM", "The S_w = 0.5 line at φ = 0.1 is at", ["20 Ω·m", "10 Ω·m", "5 Ω·m", "2.5 Ω·m"], "A", "5/0.25.", "Pickett"],
        ["HARD", "φ = 0.2 and S_w = 0.25 give a bulk volume water of", ["0.05", "0.25", "0.45", "0.8"], "A", "0.2 × 0.25.", "BVW"],
        ["HARD", "A roughly constant BVW through a zone suggests", ["irreducible water saturation (water-free production)", "a water-bearing zone", "gas", "poor cement"], "A", "Capillary-bound water.", "BVW"],
      ],
    },
  },

  "Health and Safety": {
    "Health hazards of hydrocarbons and sour gas": {
      lesson: [
        { id: "h2s", type: "text", heading: "Hydrogen sulphide", body: "H₂S is heavier than air (SG ≈ 1.19), smells of rotten eggs at low levels, but paralyses the sense of smell at around 100 ppm, causes rapid unconsciousness at several hundred ppm, and kills within minutes near 1000 ppm. Exposure limits are a few ppm (time-weighted)." },
        { id: "other", type: "text", heading: "Other hazards", body: "Inert gases (N₂, CO₂) and methane asphyxiate by displacing oxygen (below 19.5% O₂ is oxygen-deficient). Benzene is a carcinogen (leukaemia). Hydrocarbons and crude irritate the skin. Methane burns between 5% (LEL) and 15% (UEL) in air." },
        { id: "twa", type: "formula", label: "Time-weighted average", expression: "TWA = Σ Cᵢtᵢ/8 h" },
      ],
      mcqs: [
        ["EASY", "Compared with air, H₂S is", ["heavier, collecting in low areas", "lighter, rising quickly", "the same density", "a liquid at room temperature"], "A", "SG ≈ 1.19.", "H₂S"],
        ["EASY", "At high concentrations, H₂S", ["paralyses the sense of smell", "smells stronger", "is harmless", "turns visible"], "A", "Olfactory fatigue.", "H₂S"],
        ["MEDIUM", "10 m³ of methane mixed into a 400 m³ room reaches what fraction of the LEL?", ["50%", "25%", "2.5%", "100%"], "A", "2.5%/5%.", "Flammability"],
        ["MEDIUM", "Adding nitrogen to make up 10% of a mixture with air leaves oxygen at about", ["18.8%", "20.9%", "10%", "19.5%"], "A", "0.9 × 20.9.", "Asphyxiation"],
        ["HARD", "4 h at 15 ppm and 4 h at 5 ppm give an 8 h TWA of", ["10 ppm", "20 ppm", "7.5 ppm", "15 ppm"], "A", "(60 + 20)/8.", "Exposure"],
        ["HARD", "Benzene exposure is controlled strictly mainly because it", ["is a carcinogen (leukaemia)", "is odourless", "is heavier than water", "is radioactive"], "A", "Chronic toxicity.", "Toxicity"],
      ],
    },
    "Shutdown, blowdown, gas and fire detection systems": {
      lesson: [
        { id: "sd", type: "text", heading: "Shutdown and blowdown", body: "Shutdown levels range from process shutdown to emergency shutdown to abandon platform. Shutdown valves isolate inventories, pressure-safety valves relieve overpressure, and blowdown valves depressurise equipment to the flare (commonly to about half pressure or 100 psig within 15 min)." },
        { id: "det", type: "table", caption: "Detection and suppression", headers: ["System", "Examples"], rows: [["Gas detection", "Catalytic bead, IR point, open-path IR, electrochemical H₂S"], ["Fire detection", "UV/IR flame, heat, smoke detectors"], ["Suppression", "Deluge, foam, water mist, CO₂ or inert gas"]] },
        { id: "bd", type: "formula", label: "Blowdown (first-order approximation)", expression: "p = p₀e^(−t/τ)" },
      ],
      mcqs: [
        ["EASY", "Blowdown systems", ["depressurise equipment to the flare", "add pressure", "detect fire", "pump water"], "A", "Reduce stored energy.", "Blowdown"],
        ["EASY", "Flame detectors commonly sense", ["ultraviolet and infrared radiation", "sound", "oxygen", "H₂S"], "A", "UV/IR.", "Detection"],
        ["MEDIUM", "Blowdown from 1000 to 500 psig in 15 min implies a time constant of about", ["21.6 min", "15 min", "7.5 min", "30 min"], "A", "15/ln 2.", "Blowdown"],
        ["MEDIUM", "Deluge at 10 L/min·m² over 200 m² needs", ["2000 L/min", "200 L/min", "20 L/min", "20 000 L/min"], "A", "10 × 200.", "Suppression"],
        ["HARD", "At that time constant, reaching 100 psig from 1000 psig takes about", ["50 min", "30 min", "22 min", "100 min"], "A", "21.6 ln 10.", "Blowdown"],
        ["HARD", "An advantage of IR gas detectors over catalytic beads is that they", ["need no oxygen and are not poisoned", "detect H₂S only", "are cheaper always", "measure flame"], "A", "Optical absorption.", "Detection"],
      ],
    },
    "Personal protection, HSE policy and crisis management": {
      lesson: [
        { id: "hier", type: "text", heading: "Hierarchy of controls", body: "Elimination, substitution, engineering controls, administrative controls (permits to work, procedures, training), and PPE last. Self-contained breathing apparatus (SCBA) is used for H₂S." },
        { id: "risk", type: "text", heading: "Risk and policy", body: "HAZOP uses guide words (no, more, less, reverse …) on process deviations. Risk = likelihood × consequence on a matrix, reduced to ALARP. HSE policy, audits and emergency response plans (muster, tiered response, crisis teams) complete the system." },
        { id: "rates", type: "formula", label: "Performance indicators", expression: "TRIR = recordables × 200 000/hours;  LTIF = LTIs × 10⁶/hours" },
      ],
      mcqs: [
        ["EASY", "In the hierarchy of controls, PPE is", ["the last line of defence", "the first choice", "the same as elimination", "an engineering control"], "A", "Least effective.", "Hierarchy"],
        ["EASY", "For work in H₂S atmospheres, workers use", ["self-contained breathing apparatus", "dust masks", "ear plugs", "gloves only"], "A", "Independent air.", "PPE"],
        ["MEDIUM", "5 recordable injuries in 1 000 000 hours give a TRIR of", ["1.0", "5.0", "0.5", "0.1"], "A", "5 × 200 000/10⁶.", "Indicators"],
        ["MEDIUM", "2 lost-time injuries in 1 000 000 hours give an LTIF of", ["2", "0.4", "20", "0.2"], "A", "Per million hours.", "Indicators"],
        ["HARD", "Likelihood 4 and severity 3 on a 5 × 5 matrix give a risk score of", ["12", "7", "20", "15"], "A", "4 × 3.", "Risk"],
        ["HARD", "HAZOP studies examine deviations using", ["guide words such as 'no', 'more' and 'reverse'", "drill-pipe tallies", "log cross-plots", "decline curves"], "A", "Structured brainstorming.", "HAZOP"],
      ],
    },
  },

  Environment: {
    "Environmental impact of drilling and production": {
      lesson: [
        { id: "imp", type: "table", caption: "Impacts", headers: ["Source", "Concern"], rows: [["Flaring and venting", "CO₂, methane, NOx, SOx, VOCs"], ["Drilling discharges", "Cuttings, mud chemicals (oil-based cuttings need treatment)"], ["Produced water", "Dispersed oil (offshore limits ≈ 30 mg/L), salts, chemicals"], ["NORM", "Radioactive scale and sludge"], ["Land and sea", "Habitat disturbance, noise, spills"]] },
        { id: "f", type: "formula", label: "Emission estimates", expression: "CH₄ + 2O₂ → CO₂ + 2H₂O: 1 t CH₄ → 2.75 t CO₂;  methane GWP₁₀₀ ≈ 28" },
        { id: "waste", type: "text", heading: "Waste management", body: "Reduce, reuse, recycle, treat, then dispose, with manifests tracking waste transport." },
      ],
      mcqs: [
        ["EASY", "Flaring methane converts it mainly to", ["CO₂ and water", "methanol", "H₂S", "carbon black only"], "A", "Combustion.", "Flaring"],
        ["EASY", "Scale from produced water can be hazardous because it may contain", ["NORM (radium)", "gold", "salt only", "nitrogen"], "A", "Radioactive scale.", "NORM"],
        ["MEDIUM", "Burning 1 t of methane releases CO₂ of about", ["2.75 t", "1 t", "44 t", "0.36 t"], "A", "44/16.", "Emissions"],
        ["MEDIUM", "Discharging 10 000 m³/d of produced water at 30 mg/L releases oil of", ["300 kg/d", "30 kg/d", "3 t/d", "3 kg/d"], "A", "10⁷ L × 30 mg.", "Produced water"],
        ["HARD", "In CO₂-equivalent terms, venting methane is worse than flaring it by a factor of about", ["10", "2.75", "28", "1"], "A", "28/2.75.", "Emissions"],
        ["HARD", "Cuttings drilled with oil-based mud generally", ["need treatment (e.g. thermal) before discharge", "may always be dumped untreated", "are radioactive", "are reused as cement"], "A", "Oil on cuttings.", "Discharges"],
      ],
    },
    "Oil-spill control": {
      lesson: [
        { id: "fate", type: "text", heading: "Fate of spilled oil", body: "Spreading, evaporation, emulsification (water-in-oil 'mousse'), natural dispersion, dissolution and biodegradation. A slick drifts at about 3% of the wind speed plus the surface current." },
        { id: "resp", type: "table", caption: "Response", headers: ["Method", "Notes"], rows: [["Booms and skimmers", "Contain and recover; booms leak above ≈ 0.36 m/s normal current"], ["Dispersants", "Break oil into fine droplets"], ["In-situ burning", "Needs thick fresh slicks"], ["Shoreline clean-up, bioremediation", "Final stages"], ["Tiered response (1–3)", "Local, regional, national resources"]] },
        { id: "f", type: "formula", label: "Estimates", expression: "drift = 0.03U_wind + U_current;  thickness = volume/area;  boom angle: U sin θ ≤ 0.36 m/s" },
      ],
      mcqs: [
        ["EASY", "Oil is contained on the water surface with", ["booms", "dispersants", "drill pipe", "flares"], "A", "Floating barriers.", "Response"],
        ["EASY", "Dispersants work by", ["breaking oil into small droplets", "burning oil", "sinking oil as a slab", "solidifying oil"], "A", "Lower interfacial tension.", "Dispersants"],
        ["MEDIUM", "A 10 m/s wind and a 0.5 m/s current in the same direction drift a slick at about", ["0.8 m/s", "10.5 m/s", "0.3 m/s", "1.5 m/s"], "A", "0.3 + 0.5.", "Drift"],
        ["MEDIUM", "10 m³ of oil spread over 1 km² is about", ["10 μm thick", "1 mm thick", "1 μm thick", "100 μm thick"], "A", "10/10⁶ m.", "Thickness"],
        ["HARD", "At that drift speed, the slick travels per day about", ["69 km", "8 km", "690 km", "29 km"], "A", "0.8 × 86 400 m.", "Drift"],
        ["HARD", "In a 1 m/s current, a boom must be angled at most about", ["21° to the flow", "45°", "68°", "90°"], "A", "sin θ = 0.36.", "Booms"],
      ],
    },
    "Environmental regulations and compliance": {
      lesson: [
        { id: "frame", type: "text", heading: "Framework", body: "Environmental impact assessment and clearance before projects; permits for discharges and emissions; international conventions such as MARPOL (Annex I: oily discharges from machinery spaces ≤ 15 ppm) and regional ones such as OSPAR. In India: the Environment (Protection) Act 1986, the EIA Notification 2006, the Oil Mines Regulations, OISD safety standards and DGH oversight." },
        { id: "ems", type: "text", heading: "Management systems", body: "ISO 14001 environmental management follows Plan–Do–Check–Act, with monitoring, audits and corrective action to show compliance." },
      ],
      mcqs: [
        ["EASY", "An environmental impact assessment is done", ["before a project is approved", "after decommissioning only", "only after a spill", "never offshore"], "A", "Predict and mitigate.", "EIA"],
        ["EASY", "ISO 14001 specifies", ["an environmental management system", "casing grades", "drilling fluids", "log interpretation"], "A", "EMS standard.", "ISO 14001"],
        ["MEDIUM", "MARPOL Annex I limits oily discharge from machinery spaces to", ["15 ppm", "150 ppm", "1.5 ppm", "1000 ppm"], "A", "Oil content meter.", "MARPOL"],
        ["MEDIUM", "At that limit, 100 m³ of discharge may carry at most about", ["1.5 L of oil", "15 L", "0.15 L", "150 L"], "A", "100 000 L × 15 × 10⁻⁶.", "MARPOL"],
        ["HARD", "In India, safety standards for the oil industry are issued by", ["OISD", "ISO", "API only", "MARPOL"], "A", "Oil Industry Safety Directorate.", "India"],
        ["HARD", "The umbrella environmental law in India is the", ["Environment (Protection) Act 1986", "Mines Act 1952 only", "Factories Act 1948 only", "Petroleum Act 1934 only"], "A", "Framework act.", "India"],
      ],
    },
  },

  "Enhanced Oil Recovery": {
    "EOR principles and screening": {
      lesson: [
        { id: "mech", type: "text", heading: "How EOR works", body: "After primary and secondary recovery, EOR adds energy or changes fluid and rock behaviour: lowering interfacial tension, improving mobility ratio, reducing oil viscosity, achieving miscibility or altering wettability." },
        { id: "f", type: "formula", label: "Efficiency and capillary number", expression: "E = E_D E_A E_I;  N_c = vμ/σ (waterflood ≈ 10⁻⁷–10⁻⁶; mobilising residual needs ≈ 10⁻³ or more)" },
        { id: "scr", type: "table", caption: "Screening guide", headers: ["Method", "Suits"], rows: [["Thermal", "Heavy oil (API < 20), shallow, thick"], ["Miscible gas", "Light oil (API > 25), pressure above MMP"], ["Chemical", "Medium oils, moderate temperature and salinity"]] },
      ],
      mcqs: [
        ["EASY", "Heavy viscous oils are usually best recovered by", ["thermal methods", "nitrogen injection", "low-salinity water only", "dry gas"], "A", "Viscosity reduction.", "Screening"],
        ["EASY", "Miscible gas flooding needs reservoir pressure", ["above the minimum miscibility pressure", "below the bubble point", "at atmospheric", "zero"], "A", "MMP.", "Screening"],
        ["MEDIUM", "v = 3.5 × 10⁻⁶ m/s, μ = 10⁻³ Pa·s and σ = 0.03 N/m give a capillary number of about", ["1.2 × 10⁻⁷", "1.2 × 10⁻³", "3.5 × 10⁻⁶", "10⁻¹"], "A", "vμ/σ.", "Capillary number"],
        ["MEDIUM", "Lowering σ to 3 × 10⁻⁶ N/m raises N_c by a factor of", ["10⁴", "10²", "10", "10⁶"], "A", "0.03/3 × 10⁻⁶.", "Capillary number"],
        ["HARD", "E_D = 0.6, E_A = 0.7 and E_I = 0.8 give an overall efficiency of about", ["0.34", "0.7", "0.48", "2.1"], "A", "Product.", "Efficiency"],
        ["HARD", "Surfactant EOR mainly targets", ["residual oil trapped by capillary forces", "oil viscosity", "gas cap expansion", "formation compaction"], "A", "Raise N_c.", "Mechanisms"],
      ],
    },
    "Displacement efficiency, mobility ratio and pattern flooding": {
      lesson: [
        { id: "f", type: "formula", label: "Key measures", expression: "E_D = (S_oi − S_or)/S_oi;  M = (k_rw/μ_w)/(k_ro/μ_o);  Dykstra–Parsons V = (k₅₀ − k₈₄.₁)/k₅₀" },
        { id: "pat", type: "table", caption: "Patterns", headers: ["Pattern", "Injector : producer"], rows: [["Five-spot", "1 : 1"], ["Seven-spot", "2 : 1 (normal)"], ["Nine-spot", "3 : 1 (normal)"], ["Line drive", "1 : 1"]] },
        { id: "txt", type: "text", heading: "Sweep", body: "M ≤ 1 is favourable and gives good areal sweep (a five-spot sweeps about 72% at breakthrough when M = 1). Higher permeability variation V lowers vertical sweep." },
      ],
      mcqs: [
        ["EASY", "A mobility ratio of 1 or less is", ["favourable", "unfavourable", "impossible", "irrelevant"], "A", "Stable front.", "Mobility ratio"],
        ["EASY", "A five-spot pattern has an injector-to-producer ratio of", ["1 : 1", "2 : 1", "3 : 1", "1 : 3"], "A", "Repeated pattern.", "Patterns"],
        ["MEDIUM", "S_oi = 0.75 and S_or = 0.25 give a displacement efficiency of", ["0.67", "0.5", "0.33", "0.75"], "A", "0.5/0.75.", "Displacement"],
        ["MEDIUM", "k_rw = 0.3, μ_w = 0.5 cP, k_ro = 0.8 and μ_o = 5 cP give M of", ["3.75", "0.27", "1.5", "0.375"], "A", "0.6/0.16.", "Mobility ratio"],
        ["HARD", "Thickening the water to 5 cP with polymer brings M to", ["0.375", "3.75", "1", "0.04"], "A", "0.06/0.16.", "Mobility control"],
        ["HARD", "k₅₀ = 100 mD and k₈₄.₁ = 40 mD give a Dykstra–Parsons coefficient of", ["0.6", "0.4", "2.5", "0.84"], "A", "60/100.", "Heterogeneity"],
      ],
    },
    "Chemical flooding": {
      lesson: [
        { id: "types", type: "table", caption: "Chemical methods", headers: ["Method", "Mechanism", "Limits"], rows: [["Polymer (HPAM, xanthan)", "Raises water viscosity, lowers permeability to water", "Shear, salinity, temperature, adsorption"], ["Surfactant", "Ultralow IFT, microemulsions (optimal salinity)", "Adsorption, cost"], ["Alkaline", "In-situ soaps from acidic crude", "Needs high acid number; scaling"], ["ASP", "Alkali + surfactant + polymer", "Complex"]] },
        { id: "rf", type: "formula", label: "Polymer resistance factor", expression: "RF = λ_w/λ_p = (μ_p/μ_w)(k_w/k_p)" },
      ],
      mcqs: [
        ["EASY", "Polymer flooding mainly improves", ["mobility ratio and sweep", "interfacial tension", "oil API gravity", "reservoir temperature"], "A", "Thicker water.", "Polymer"],
        ["EASY", "Surfactant flooding works by", ["lowering oil–water interfacial tension", "raising viscosity only", "heating oil", "vaporising oil"], "A", "Mobilises residual oil.", "Surfactant"],
        ["MEDIUM", "Polymer of 20 cP (water 0.5 cP) that also halves permeability gives RF of", ["80", "40", "20", "160"], "A", "40 × 2.", "Resistance factor"],
        ["MEDIUM", "A 0.3 PV slug in 1 MMbbl of pore volume at 2% surfactant needs active surfactant of", ["6000 bbl", "300 000 bbl", "600 bbl", "20 000 bbl"], "A", "300 000 × 0.02.", "Slug design"],
        ["HARD", "100 000 bbl of water at 1500 ppm polymer (1 bbl ≈ 159 kg) needs about", ["24 t of polymer", "2.4 t", "240 t", "1.5 t"], "A", "1.59 × 10⁷ kg × 0.0015.", "Polymer"],
        ["HARD", "Alkaline flooding is effective only when the crude has", ["a high acid number", "low viscosity", "no asphaltenes", "high gas content"], "A", "Forms in-situ surfactant.", "Alkaline"],
      ],
    },
    "Miscible flooding": {
      lesson: [
        { id: "types", type: "text", heading: "Miscibility", body: "First-contact miscible solvents mix in all proportions. Multiple-contact miscibility develops by vaporising (lean gas, CO₂) or condensing (enriched gas) mechanisms. The minimum miscibility pressure (MMP) is measured by slim-tube tests (recovery ≈ 90–95% at 1.2 PV)." },
        { id: "gases", type: "table", caption: "Injectants", headers: ["Gas", "MMP"], rows: [["CO₂", "Low (≈ 1200–2500 psi); also stores CO₂"], ["Enriched hydrocarbon gas", "Moderate"], ["N₂, lean gas", "High; deep, light-oil reservoirs"]] },
        { id: "wag", type: "text", heading: "Problems and WAG", body: "Gravity override and viscous fingering reduce sweep; water-alternating-gas (WAG) injection controls mobility." },
      ],
      mcqs: [
        ["EASY", "MMP is commonly measured by", ["slim-tube tests", "core porosity", "gamma-ray logs", "Charpy tests"], "A", "Displacement in a long tube.", "MMP"],
        ["EASY", "Water-alternating-gas injection is used to", ["control gas mobility", "dissolve salt", "increase IFT", "stop production"], "A", "Reduce fingering.", "WAG"],
        ["MEDIUM", "At 6000 ft with a 0.45 psi/ft gradient and an MMP of 2200 psi, a CO₂ flood is", ["miscible (2700 psi > MMP)", "immiscible", "impossible", "at exactly MMP"], "A", "0.45 × 6000.", "MMP"],
        ["MEDIUM", "Net CO₂ use of 6 Mscf/STB at 5000 STB/d needs", ["30 MMscf/d", "3 MMscf/d", "300 MMscf/d", "1.2 MMscf/d"], "A", "6 × 5000 Mscf.", "Utilisation"],
        ["HARD", "At about 0.0526 t per Mscf, that CO₂ is about", ["1580 t/d", "158 t/d", "15 800 t/d", "526 t/d"], "A", "30 000 × 0.0526.", "Storage"],
        ["HARD", "Nitrogen miscible flooding suits", ["deep reservoirs with light oil (high MMP)", "shallow heavy oil", "tar sands", "coal beds"], "A", "High pressure needed.", "Injectants"],
      ],
    },
    "Thermal recovery": {
      lesson: [
        { id: "meth", type: "table", caption: "Thermal methods", headers: ["Method", "Description"], rows: [["Cyclic steam stimulation (huff and puff)", "Inject, soak, produce from one well"], ["Steam flooding", "Continuous injection from injectors"], ["SAGD", "Paired horizontal wells: steam chamber drains oil by gravity"], ["Hot water flooding", "Less heat per mass"], ["In-situ combustion", "Burn part of the oil with injected air (forward, wet)"]] },
        { id: "visc", type: "formula", label: "Viscosity and performance", expression: "Andrade μ = Ae^(B/T);  SOR = steam/oil (lower is better);  steam enthalpy = h_f + xh_fg" },
      ],
      mcqs: [
        ["EASY", "SAGD uses", ["paired horizontal wells", "one vertical well cycling", "air injection", "CO₂"], "A", "Gravity drainage.", "Methods"],
        ["EASY", "Cyclic steam stimulation is also called", ["huff and puff", "WAG", "SAGD", "fireflood"], "A", "Inject, soak, produce.", "Methods"],
        ["MEDIUM", "1000 t/d of steam at a steam–oil ratio of 3 produces oil of about", ["333 t/d", "3000 t/d", "1000 t/d", "33 t/d"], "A", "1000/3.", "SOR"],
        ["MEDIUM", "Steam at 250 °C and quality 0.8 (h_f above 20 °C ≈ 1001 kJ/kg, h_fg ≈ 1716 kJ/kg) carries about", ["2.37 MJ/kg", "1.72 MJ/kg", "2.72 MJ/kg", "1.0 MJ/kg"], "A", "1001 + 0.8 × 1716.", "Heat"],
        ["HARD", "Oil of 1000 cP at 300 K and 10 cP at 400 K has, at 350 K (Andrade), about", ["72 cP", "505 cP", "100 cP", "10 cP"], "A", "B = 5526 K.", "Viscosity"],
        ["HARD", "Thermal project efficiency improves as the steam–oil ratio", ["decreases", "increases", "stays at 10", "becomes infinite"], "A", "Less steam per barrel.", "SOR"],
      ],
    },
    "Microbial EOR and low-salinity waterflooding": {
      lesson: [
        { id: "meor", type: "text", heading: "Microbial EOR", body: "Injected or native bacteria produce biosurfactants, gases, acids and polymers, or selectively plug thief zones. Limits: temperature (below about 80–90 °C), salinity, pressure and nutrient supply. Growth is exponential: N = N₀ 2^(t/t_d)." },
        { id: "ls", type: "text", heading: "Low-salinity waterflooding", body: "Injecting water of about 1000–5000 ppm (or 'smart water' with tuned SO₄²⁻, Ca²⁺ and Mg²⁺ in carbonates) can shift wettability towards water-wet through multi-ion exchange and double-layer expansion, lowering residual oil. Clays and polar oil components are usually needed." },
        { id: "inc", type: "formula", label: "Incremental oil", expression: "ΔN = PV × ΔS_or/B_o" },
      ],
      mcqs: [
        ["EASY", "MEOR uses microbes to produce", ["biosurfactants, gases and polymers", "steam", "CO₂ from flue gas only", "explosives"], "A", "Bio-products.", "MEOR"],
        ["EASY", "Low-salinity waterflooding mainly works by", ["shifting wettability towards water-wet", "raising oil viscosity", "fracturing rock", "heating oil"], "A", "Ion exchange.", "Low salinity"],
        ["MEDIUM", "Diluting 35 000 ppm seawater to 3500 ppm needs fresh water to seawater in the ratio", ["9 : 1", "10 : 1", "1 : 9", "3.5 : 1"], "A", "Tenfold dilution.", "Low salinity"],
        ["MEDIUM", "Bacteria doubling every 2 h multiply in 24 h by", ["4096", "12", "24", "144"], "A", "2¹².", "MEOR"],
        ["HARD", "Lowering S_or from 0.30 to 0.25 in 10 MMbbl of pore volume (B_o 1.2) gains about", ["417 000 STB", "500 000 STB", "41 700 STB", "600 000 STB"], "A", "0.05 × 10⁷/1.2.", "Incremental oil"],
        ["HARD", "MEOR is usually limited to reservoirs below about", ["80–90 °C", "200 °C", "30 °C", "150 °C"], "A", "Microbial survival.", "MEOR"],
      ],
    },
  },

  "Unconventional Resources and CO₂ Storage": {
    "Coal bed methane": {
      lesson: [
        { id: "ads", type: "text", heading: "Storage and flow", body: "Most CBM gas is adsorbed on coal surfaces; flow reaches wells through cleats (face and butt fractures). Wells are first dewatered to lower pressure so gas desorbs, so gas rate rises before declining while water production falls." },
        { id: "lang", type: "formula", label: "Langmuir isotherm", expression: "V = V_Lp/(p_L + p)" },
      ],
      mcqs: [
        ["EASY", "In coal beds, most methane is stored", ["adsorbed on the coal", "as free gas in large pores", "dissolved in oil", "as hydrate"], "A", "Sorption.", "Storage"],
        ["EASY", "CBM wells are first", ["dewatered to lower pressure", "flooded with steam", "fractured with CO₂ only", "shut in for years"], "A", "Desorption needs low pressure.", "Production"],
        ["MEDIUM", "V_L = 600 scf/t and p_L = 400 psi give, at 800 psi, a gas content of", ["400 scf/t", "600 scf/t", "300 scf/t", "200 scf/t"], "A", "600 × 800/1200.", "Langmuir"],
        ["MEDIUM", "Lowering pressure to 200 psi releases about", ["200 scf/t", "400 scf/t", "100 scf/t", "300 scf/t"], "A", "400 − 200.", "Desorption"],
        ["HARD", "2 million tonnes of coal at 400 scf/t hold about", ["0.8 Bcf", "8 Bcf", "80 MMscf", "2 Bcf"], "A", "8 × 10⁸ scf.", "Gas in place"],
        ["HARD", "Permeability in coal beds is provided mainly by", ["cleats", "intergranular pores", "vugs", "stylolites"], "A", "Natural fractures.", "Flow"],
      ],
    },
    "Shale gas": {
      lesson: [
        { id: "res", type: "text", heading: "The resource", body: "Organic-rich shale (high TOC, mature) holds free gas in nanopores and adsorbed gas on kerogen. Permeability is in the nanodarcy range, so wells need long horizontal laterals with multistage hydraulic fracturing to create a stimulated reservoir volume. Rates decline steeply in the first year." },
        { id: "bi", type: "formula", label: "Mineral brittleness index", expression: "BI = quartz/(quartz + carbonate + clay)" },
        { id: "des", type: "formula", label: "Completion design", expression: "stages = lateral length/stage spacing;  clusters = stages × clusters per stage" },
      ],
      mcqs: [
        ["EASY", "Shale permeability is typically in the", ["nanodarcy range", "darcy range", "millidarcy range", "kilodarcy range"], "A", "Very tight.", "Resource"],
        ["EASY", "Shale gas wells are typically completed with", ["horizontal laterals and multistage fracturing", "open-hole vertical completions", "gravel packs", "steam injection"], "A", "Contact enough rock.", "Completion"],
        ["MEDIUM", "A 5000 ft lateral with 250 ft stage spacing has", ["20 stages", "50 stages", "12 stages", "200 stages"], "A", "5000/250.", "Design"],
        ["MEDIUM", "With 4 clusters per stage, it has", ["80 clusters", "20 clusters", "24 clusters", "1000 clusters"], "A", "20 × 4.", "Design"],
        ["HARD", "50% quartz, 10% carbonate and 40% clay give a brittleness index of", ["0.5", "0.6", "0.4", "0.1"], "A", "50/100.", "Brittleness"],
        ["HARD", "Shale gas production rates typically", ["decline steeply in the first year", "rise for decades", "stay flat", "start at zero and rise"], "A", "Transient linear flow.", "Performance"],
      ],
    },
    "Oil shale and heavy oil": {
      lesson: [
        { id: "os", type: "text", heading: "Oil shale", body: "Oil shale contains kerogen, not oil. Retorting (pyrolysis at about 450–500 °C), above ground or in situ, converts it to shale oil; yield is measured by Fischer assay (gal/ton or L/t)." },
        { id: "ho", type: "table", caption: "Heavy oils", headers: ["Class", "API gravity", "Recovery"], rows: [["Heavy oil", "10–20°", "Thermal, CHOPS, polymer"], ["Extra-heavy oil and bitumen", "< 10°", "SAGD, CSS, mining (oil sands)"]] },
        { id: "api", type: "formula", label: "API gravity", expression: "°API = 141.5/SG − 131.5" },
      ],
      mcqs: [
        ["EASY", "Oil shale contains mainly", ["kerogen", "free crude oil", "natural gas", "bitumen in pores"], "A", "Immature organic matter.", "Oil shale"],
        ["EASY", "Heavy oil has an API gravity of about", ["10–20°", "30–40°", "above 45°", "below 0°"], "A", "Classification.", "Heavy oil"],
        ["MEDIUM", "Shale yielding 25 gal/ton gives from 10⁶ tonnes about", ["595 000 bbl", "25 000 bbl", "2.5 MMbbl", "59 500 bbl"], "A", "25 × 10⁶/42.", "Yield"],
        ["MEDIUM", "Oil of SG 0.98 has an API gravity of about", ["12.9°", "10°", "20°", "8.6°"], "A", "141.5/0.98 − 131.5.", "API"],
        ["HARD", "Bitumen of SG 1.01 has an API gravity of about", ["8.6°", "10°", "12.9°", "−1°"], "A", "141.5/1.01 − 131.5.", "API"],
        ["HARD", "Retorting converts kerogen to oil at roughly", ["450–500 °C", "100 °C", "1000 °C", "50 °C"], "A", "Pyrolysis.", "Oil shale"],
      ],
    },
    "Gas hydrates": {
      lesson: [
        { id: "what", type: "text", heading: "Natural hydrates", body: "Methane hydrate (structure I, about CH₄·5.75H₂O) is stable at low temperature and high pressure: in permafrost and in marine sediments below a few hundred metres of water. One m³ of hydrate releases about 164 m³ of methane at standard conditions and 0.8 m³ of water." },
        { id: "prod", type: "text", heading: "Production and hazards", body: "Depressurisation, thermal stimulation, inhibitor injection and CO₂–CH₄ exchange are being trialled. Dissociation can weaken sediments (geohazards) and release methane." },
        { id: "f", type: "formula", label: "Estimates", expression: "hydrate volume = V_b φ S_h;  gas ≈ 164 × hydrate volume" },
      ],
      mcqs: [
        ["EASY", "Gas hydrates are stable at", ["low temperature and high pressure", "high temperature and low pressure", "any condition", "only in oil"], "A", "Phase boundary.", "Stability"],
        ["EASY", "A leading method of producing hydrates is", ["depressurisation", "steam-assisted gravity drainage only", "polymer flooding", "mining by hand"], "A", "Shift equilibrium.", "Production"],
        ["MEDIUM", "One m³ of methane hydrate releases about", ["164 m³ of gas at STP", "16 m³", "1640 m³", "1 m³"], "A", "Standard figure.", "Gas yield"],
        ["MEDIUM", "10⁸ m³ of sediment with φ = 0.3 and S_h = 0.6 holds gas of about", ["3 × 10⁹ m³", "3 × 10⁸ m³", "1.8 × 10⁷ m³", "3 × 10¹⁰ m³"], "A", "1.8 × 10⁷ × 164.", "In place"],
        ["HARD", "The methane mass fraction of CH₄·5.75H₂O is about", ["13%", "50%", "5%", "25%"], "A", "16/(16 + 103.6).", "Composition"],
        ["HARD", "Injecting CO₂ into hydrate-bearing sediment can", ["swap CO₂ for CH₄ in the hydrate", "melt all ice", "make oil", "raise methane stability"], "A", "Exchange.", "Production"],
      ],
    },
    "CO₂ trapping in underground reservoirs": {
      lesson: [
        { id: "trap", type: "table", caption: "Trapping mechanisms (increasing security with time)", headers: ["Mechanism", "How"], rows: [["Structural and stratigraphic", "Buoyant CO₂ held under a seal"], ["Residual (capillary)", "Disconnected CO₂ ganglia in pores"], ["Solubility", "CO₂ dissolves in brine"], ["Mineral", "Reaction to carbonate minerals"]] },
        { id: "sc", type: "formula", label: "Supercritical CO₂ and capacity", expression: "critical point 31.1 °C, 7.38 MPa;  M = Ahφρ_CO₂E" },
        { id: "note", type: "text", heading: "Storage sites", body: "Depleted oil and gas fields (often with CO₂-EOR), deep saline aquifers and unmineable coal seams. Below about 800 m, CO₂ is usually supercritical and dense." },
      ],
      mcqs: [
        ["EASY", "The most secure long-term CO₂ trapping mechanism is", ["mineral trapping", "structural trapping", "free gas", "venting"], "A", "Rock-forming carbonates.", "Mechanisms"],
        ["EASY", "CO₂ becomes supercritical above", ["31.1 °C and 7.38 MPa", "0 °C and 1 atm", "100 °C and 0.1 MPa", "−78 °C"], "A", "Critical point.", "Properties"],
        ["MEDIUM", "Hydrostatic pressure reaches 7.38 MPa at a depth of about", ["750 m", "7380 m", "75 m", "1500 m"], "A", "7.38 × 10⁶/(1000 × 9.81).", "Depth"],
        ["MEDIUM", "With 15 °C at surface and 30 °C/km, the temperature at 800 m is", ["39 °C", "31 °C", "24 °C", "45 °C"], "A", "15 + 24.", "Depth"],
        ["HARD", "A = 100 km², h = 50 m, φ = 0.2, ρ = 700 kg/m³ and efficiency 2% give capacity of about", ["14 Mt", "1.4 Mt", "140 Mt", "700 Mt"], "A", "1.4 × 10¹⁰ kg.", "Capacity"],
        ["HARD", "Injecting 1 Mt per year, that site lasts about", ["14 years", "1.4 years", "140 years", "7 years"], "A", "14/1.", "Capacity"],
      ],
    },
  },
};
