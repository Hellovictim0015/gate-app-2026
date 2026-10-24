// MN · Surface Environment, Mine Ventilation and Underground Hazards topics not shared with other branches: lessons and
// practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MN_SAFETY: Record<string, Record<string, TopicContent>> = {
  "Surface Environment": {
    "Mine water and soil pollution control": {
      lesson: [
        { id: "amd", type: "text", heading: "Acid mine drainage", body: "Pyrite exposed to air and water oxidises to sulphuric acid and dissolved iron, lowering pH and mobilising heavy metals: FeS₂ + 3.75O₂ + 3.5H₂O → Fe(OH)₃ + 2H₂SO₄. Mine water also carries suspended solids." },
        { id: "ctrl", type: "text", heading: "Control", body: "Neutralise with lime or limestone, settle solids in ponds, use constructed wetlands, and divert clean water. Effluent typically must have pH 5.5–9 and limited suspended solids. Soil is protected by erosion control, contaminant containment and reclamation." },
        { id: "f", type: "formula", label: "Design estimates", expression: "lime as Ca(OH)₂ = acidity (as CaCO₃) × 74/100;  settling pond area = Q/v_s" },
      ],
      mcqs: [
        ["EASY", "Acid mine drainage mainly comes from oxidation of", ["pyrite", "quartz", "calcite", "feldspar"], "A", "Sulphide minerals.", "AMD"],
        ["EASY", "Acid mine water is usually treated by", ["neutralising with lime", "adding sulphuric acid", "heating", "aeration only"], "A", "Raise pH.", "Treatment"],
        ["MEDIUM", "10 000 m³/d with acidity of 500 mg/L as CaCO₃ needs hydrated lime of about", ["3700 kg/d", "5000 kg/d", "2800 kg/d", "500 kg/d"], "A", "5000 kg CaCO₃ × 0.74.", "Lime demand"],
        ["MEDIUM", "Complete pyrite oxidation produces sulphuric acid of about", ["1.63 kg per kg pyrite", "0.82 kg/kg", "3.3 kg/kg", "1 kg/kg"], "A", "196/120.", "AMD"],
        ["HARD", "Settling particles at 10⁻⁴ m/s from 0.1 m³/s needs a pond area of about", ["1000 m²", "100 m²", "10 000 m²", "10 m²"], "A", "0.1/10⁻⁴.", "Settling"],
        ["HARD", "Mine effluent is typically required to have a pH between", ["5.5 and 9", "2 and 4", "9 and 12", "7 exactly"], "A", "Discharge standard.", "Standards"],
      ],
    },
    "Noise pollution and control": {
      lesson: [
        { id: "db", type: "formula", label: "Decibel arithmetic", expression: "L_total = 10 log Σ10^(Lᵢ/10);  two equal sources: +3 dB;  point source: L₂ = L₁ − 20 log(r₂/r₁)" },
        { id: "ctrl", type: "text", heading: "Limits and control", body: "Occupational exposure is commonly limited to 90 dB(A) for 8 h, with action at 85 dB(A). Control at the source (quieter machines, maintenance), along the path (enclosures, barriers, distance) and at the receiver (ear muffs and plugs, reduced exposure time)." },
      ],
      mcqs: [
        ["EASY", "The decibel scale is", ["logarithmic", "linear", "exponential in pressure squared only", "absolute"], "A", "10 log ratio.", "Decibels"],
        ["EASY", "Ear muffs are an example of control at the", ["receiver", "source", "path", "design stage"], "A", "Personal protection.", "Control"],
        ["MEDIUM", "Two machines of 90 dB together give about", ["93 dB", "180 dB", "90 dB", "96 dB"], "A", "+3 dB.", "Decibels"],
        ["MEDIUM", "100 dB at 10 m from a point source falls at 100 m to about", ["80 dB", "90 dB", "60 dB", "10 dB"], "A", "−20 log 10.", "Distance"],
        ["HARD", "Four machines of 85 dB each together give about", ["91 dB", "88 dB", "340 dB", "97 dB"], "A", "85 + 10 log 4.", "Decibels"],
        ["HARD", "A noise barrier controls noise along the", ["transmission path", "source", "receiver", "power supply"], "A", "Path control.", "Control"],
      ],
    },
    "Land reclamation": {
      lesson: [
        { id: "steps", type: "text", heading: "Reclamation", body: "Strip and store topsoil separately; backfill voids progressively with overburden (which swells); regrade dumps to stable slopes; restore drainage; replace topsoil and revegetate. A mine closure plan with financial assurance governs the final land use." },
        { id: "f", type: "formula", label: "Quantities", expression: "topsoil volume = area × depth;  loose overburden = bank volume × swell factor;  horizontal run = height × H:V ratio" },
      ],
      mcqs: [
        ["EASY", "Topsoil in surface mines should be", ["stripped and stored separately for reuse", "mixed with overburden", "burned", "sold always"], "A", "Valuable growth medium.", "Practice"],
        ["EASY", "Progressive reclamation means", ["reclaiming land while mining continues", "reclaiming only after closure", "never backfilling", "leaving pits open"], "A", "Concurrent.", "Practice"],
        ["MEDIUM", "Topsoil 0.3 m deep over 100 ha amounts to", ["300 000 m³", "30 000 m³", "3 000 000 m³", "300 m³"], "A", "10⁶ m² × 0.3.", "Topsoil"],
        ["MEDIUM", "A 30 m dump regraded to 1V:3H needs a horizontal run of", ["90 m", "10 m", "30 m", "60 m"], "A", "30 × 3.", "Regrading"],
        ["HARD", "4 Mm³ (bank) of overburden with swell factor 1.3 can fill a void of", ["5.2 Mm³", "4 Mm³", "3.1 Mm³", "1.3 Mm³"], "A", "4 × 1.3 loose.", "Backfill"],
        ["HARD", "Seeding 100 ha at 20 kg/ha needs", ["2 t of seed", "200 kg", "20 t", "20 kg"], "A", "2000 kg.", "Revegetation"],
      ],
    },
    "Environmental impact assessment in mining": {
      lesson: [
        { id: "steps", type: "text", heading: "EIA process", body: "Screening, scoping, baseline studies (air, water, noise, soil, ecology, socio-economics), impact prediction, an environmental management plan (EMP), public hearing, appraisal and environmental clearance, then compliance monitoring. Impacts are often tabulated in matrices (e.g. Leopold) combining magnitude and importance." },
        { id: "plume", type: "formula", label: "Gaussian plume, ground-level centreline", expression: "C = Q/(πuσ_yσ_z) × exp(−H²/(2σ_z²))" },
      ],
      mcqs: [
        ["EASY", "An environmental management plan (EMP) sets out", ["measures to mitigate and monitor impacts", "the ore grade", "blast design", "pit slopes only"], "A", "Mitigation.", "EIA"],
        ["EASY", "Public hearing in EIA allows", ["affected people to raise concerns", "only engineers to speak", "no comments", "bypassing clearance"], "A", "Participation.", "EIA"],
        ["MEDIUM", "Q = 100 g/s, u = 4 m/s, σ_y = 80 m, σ_z = 40 m from a ground-level source give about", ["2490 μg/m³", "249 μg/m³", "24 900 μg/m³", "1510 μg/m³"], "A", "100/(π × 4 × 3200) g/m³.", "Dispersion"],
        ["MEDIUM", "Raising the release height to 40 m reduces that to about", ["1510 μg/m³", "2490 μg/m³", "920 μg/m³", "250 μg/m³"], "A", "× e^(−0.5).", "Dispersion"],
        ["HARD", "The Leopold matrix rates each impact by", ["magnitude and importance", "cost and time", "grade and tonnage", "depth and dip"], "A", "Two scores.", "Methods"],
        ["HARD", "Baseline studies are carried out", ["before the project, to record existing conditions", "after closure only", "only for noise", "never"], "A", "Reference state.", "EIA"],
      ],
    },
  },

  "Mine Ventilation": {
    "Mine atmosphere and air quality": {
      lesson: [
        { id: "gases", type: "table", caption: "Mine 'damps'", headers: ["Name", "Gas"], rows: [["Firedamp", "Methane (explosive)"], ["Blackdamp", "CO₂ + N₂ (oxygen-deficient)"], ["Whitedamp", "Carbon monoxide (toxic)"], ["Stinkdamp", "Hydrogen sulphide"], ["Afterdamp", "Gases after an explosion or fire"]] },
        { id: "lim", type: "text", heading: "Standards", body: "Fresh air holds 20.95% O₂; mine air must keep at least 19% O₂, with limits on CO₂, CH₄ (electrical power is cut off at about 1.25% in Indian coal mines) and CO." },
        { id: "q", type: "formula", label: "Dilution air", expression: "Q = gas emission rate/(allowed − intake concentration)" },
      ],
      mcqs: [
        ["EASY", "Firedamp is", ["methane", "carbon monoxide", "hydrogen sulphide", "carbon dioxide"], "A", "Explosive gas.", "Gases"],
        ["EASY", "Blackdamp is dangerous mainly because it is", ["oxygen-deficient", "explosive", "radioactive", "very toxic in ppm"], "A", "CO₂ + N₂.", "Gases"],
        ["MEDIUM", "Diluting 0.2 m³/s of methane to 0.75% needs air of about", ["26.7 m³/s", "2.7 m³/s", "15 m³/s", "150 m³/s"], "A", "0.2/0.0075.", "Dilution"],
        ["MEDIUM", "At 0.06 m³/s per kW, a 100 kW diesel machine needs", ["6 m³/s", "0.6 m³/s", "60 m³/s", "16 m³/s"], "A", "100 × 0.06.", "Diesel"],
        ["HARD", "The minimum oxygen content of mine air is about", ["19%", "15%", "20.95%", "12%"], "A", "Regulation.", "Standards"],
        ["HARD", "Whitedamp is", ["carbon monoxide", "methane", "nitrogen", "sulphur dioxide"], "A", "Toxic, odourless.", "Gases"],
      ],
    },
    "Heat load and air cooling": {
      lesson: [
        { id: "src", type: "text", heading: "Heat sources", body: "Autocompression of descending air, strata heat (virgin rock temperature rises with the geothermal gradient), machinery (especially diesels), oxidation, groundwater and people. Wet-bulb temperature governs heat stress; work is limited above about 30–33 °C wet bulb." },
        { id: "f", type: "formula", label: "Relations", expression: "autocompression ΔT = gΔz/c_p (≈ 9.8 °C/km dry);  VRT = surface T + gradient × depth;  cooling Q = ṁc_pΔT;  1 TR = 3.517 kW" },
      ],
      mcqs: [
        ["EASY", "Air descending a shaft warms because of", ["autocompression", "expansion", "evaporation", "radiation to the sky"], "A", "Compression heating.", "Sources"],
        ["EASY", "Heat stress is judged mainly by", ["wet-bulb temperature", "dry-bulb only", "air pressure", "dust"], "A", "Evaporative cooling limit.", "Comfort"],
        ["MEDIUM", "Dry autocompression heats air by about", ["9.8 °C per km", "1 °C per km", "30 °C per km", "0.5 °C per km"], "A", "9.81 × 1000/1005.", "Autocompression"],
        ["MEDIUM", "With 25 °C at surface and 20 °C/km, virgin rock at 2000 m is about", ["65 °C", "45 °C", "40 °C", "85 °C"], "A", "25 + 40.", "Strata heat"],
        ["HARD", "Cooling 100 kg/s of air by 5 K removes about", ["503 kW", "50 kW", "1000 kW", "5 MW"], "A", "100 × 1.005 × 5.", "Cooling"],
        ["HARD", "That cooling duty is about", ["143 TR", "503 TR", "14 TR", "35 TR"], "A", "502.5/3.517.", "Cooling"],
      ],
    },
    "Airflow mechanics: Atkinson's equation": {
      lesson: [
        { id: "atk", type: "formula", label: "Atkinson's square law", expression: "p = kPLQ²/A³ = RQ²;  air power = pQ" },
        { id: "comb", type: "formula", label: "Combining resistances", expression: "series: R = ΣRᵢ;  parallel: 1/√R = Σ1/√Rᵢ" },
        { id: "note", type: "text", heading: "Consequences", body: "Pressure rises with the square of quantity and power with the cube, so doubling airflow needs 8 times the power. Larger airways cut resistance strongly (∝ 1/A³)." },
      ],
      mcqs: [
        ["EASY", "By Atkinson's law, pressure drop varies as", ["Q²", "Q", "Q³", "√Q"], "A", "Turbulent flow.", "Atkinson"],
        ["EASY", "Airways in series have a total resistance equal to", ["the sum of their resistances", "the smallest one", "the product", "the average of square roots"], "A", "Same flow.", "Networks"],
        ["MEDIUM", "k = 0.01 N·s²/m⁴, L = 1000 m, perimeter 12 m and A = 9 m² give R of about", ["0.165 N·s²/m⁸", "1.65", "0.0165", "16.5"], "A", "0.01 × 12 × 1000/729.", "Resistance"],
        ["MEDIUM", "At 30 m³/s, its pressure drop is about", ["148 Pa", "4.9 Pa", "1480 Pa", "30 Pa"], "A", "0.165 × 900.", "Atkinson"],
        ["HARD", "Doubling the airflow multiplies air power by", ["8", "4", "2", "16"], "A", "P ∝ Q³.", "Power"],
        ["HARD", "Two identical airways of resistance R in parallel have resistance", ["R/4", "R/2", "2R", "R"], "A", "1/√R_eq = 2/√R.", "Networks"],
      ],
    },
    "Natural ventilation": {
      lesson: [
        { id: "nvp", type: "formula", label: "Natural ventilation pressure", expression: "NVP = (ρ_downcast − ρ_upcast)gH,  ρ = p/(RT)" },
        { id: "txt", type: "text", heading: "Behaviour", body: "Warm upcast air is lighter than cold downcast air, so a column-density difference drives flow. NVP changes with the seasons and can weaken or reverse in summer, so it cannot be relied on alone." },
      ],
      mcqs: [
        ["EASY", "Natural ventilation is caused by", ["air density difference between shafts", "fans", "compressed air", "wind only"], "A", "Temperature difference.", "Cause"],
        ["EASY", "Natural ventilation pressure can", ["reverse in summer", "never change", "only increase in summer", "replace all fans"], "A", "Seasonal.", "Behaviour"],
        ["MEDIUM", "At 500 m depth with downcast at 10 °C and upcast at 25 °C (101 kPa), NVP is about", ["307 Pa", "30.7 Pa", "3070 Pa", "150 Pa"], "A", "0.0625 × 9.81 × 500.", "NVP"],
        ["MEDIUM", "Through a mine resistance of 0.3 N·s²/m⁸, that drives about", ["32 m³/s", "1000 m³/s", "10 m³/s", "92 m³/s"], "A", "√(307/0.3).", "Flow"],
        ["HARD", "Air density depends on temperature through", ["ρ = p/(RT)", "ρ = RT/p", "ρ = pT", "ρ = constant"], "A", "Ideal gas.", "Density"],
        ["HARD", "Doubling the depth (same temperatures) changes NVP by a factor of", ["2", "4", "1", "√2"], "A", "∝ H.", "NVP"],
      ],
    },
    "Mine fans": {
      lesson: [
        { id: "types", type: "text", heading: "Fans", body: "Axial fans move large volumes at moderate pressure; centrifugal fans give higher pressure with stable characteristics. Main fans usually exhaust from the upcast shaft; boosters assist underground. The operating point is where the fan curve meets the mine curve p = RQ²." },
        { id: "laws", type: "formula", label: "Fan laws (same fan, speed N)", expression: "Q ∝ N;  p ∝ N²;  P ∝ N³;  efficiency η = pQ/shaft power" },
      ],
      mcqs: [
        ["EASY", "Main mine fans in most mines operate", ["exhausting from the upcast shaft", "forcing into the upcast", "underground only", "without any shaft"], "A", "Exhaust system.", "Arrangement"],
        ["EASY", "The fan's operating point is where", ["the fan curve meets the mine resistance curve", "pressure is maximum", "flow is zero", "efficiency is zero"], "A", "Matching.", "Operation"],
        ["MEDIUM", "A fan giving 100 m³/s at 1500 Pa at 1000 rpm gives at 1200 rpm", ["120 m³/s at 2160 Pa", "120 m³/s at 1800 Pa", "144 m³/s at 2160 Pa", "100 m³/s at 1500 Pa"], "A", "Q × 1.2, p × 1.44.", "Fan laws"],
        ["MEDIUM", "At 75% efficiency, its shaft power at 1000 rpm is", ["200 kW", "150 kW", "113 kW", "267 kW"], "A", "1500 × 100/0.75.", "Power"],
        ["HARD", "At 1200 rpm, the shaft power becomes about", ["346 kW", "240 kW", "288 kW", "200 kW"], "A", "200 × 1.728.", "Fan laws"],
        ["HARD", "That operating point implies a mine resistance of", ["0.15 N·s²/m⁸", "15", "1.5", "0.015"], "A", "1500/100².", "Resistance"],
      ],
    },
    "Auxiliary ventilation": {
      lesson: [
        { id: "sys", type: "table", caption: "Systems for blind headings", headers: ["System", "Feature"], rows: [["Forcing", "Fresh air delivered to the face through ducts"], ["Exhausting", "Contaminated air drawn from the face"], ["Overlap", "Exhaust duct with a short forcing duct at the face"]] },
        { id: "f", type: "formula", label: "Duct leakage", expression: "Q_face = Q_fan(1 − leakage per 100 m)^(L/100)" },
        { id: "recirc", type: "callout", variant: "note", body: "Place auxiliary fans in fresh air, with capacity below the through-flow in the airway; otherwise air recirculates." },
      ],
      mcqs: [
        ["EASY", "A forcing auxiliary system", ["delivers fresh air to the face", "removes air from the face", "has no duct", "uses natural ventilation"], "A", "Blowing.", "Systems"],
        ["EASY", "An exhausting system is good at", ["removing dust and fumes from the face", "cooling the shaft", "raising pressure", "adding methane"], "A", "Suction.", "Systems"],
        ["MEDIUM", "3% leakage per 100 m over 500 m of duct delivers to the face about", ["86% of the fan flow", "85%", "97%", "70%"], "A", "0.97⁵.", "Leakage"],
        ["MEDIUM", "To give 0.3 m/s in a 12 m² heading through that duct, the fan needs about", ["4.2 m³/s", "3.6 m³/s", "12 m³/s", "0.36 m³/s"], "A", "3.6/0.859.", "Leakage"],
        ["HARD", "An auxiliary fan of 15 m³/s in an airway carrying 12 m³/s will", ["recirculate air", "work normally", "stop", "reverse the main fan"], "A", "Fan exceeds through-flow.", "Recirculation"],
        ["HARD", "An overlap system combines", ["an exhaust duct with a short forcing duct", "two main fans", "natural and mechanical ventilation", "no ducts"], "A", "Best of both.", "Systems"],
      ],
    },
    "Ventilation surveys and networks": {
      lesson: [
        { id: "surv", type: "text", heading: "Surveys", body: "Quantity surveys use anemometers (Q = v̄A) and smoke tubes; pressure surveys use barometers or gauge-and-tube methods. Results calibrate the network model used for planning." },
        { id: "net", type: "formula", label: "Network laws", expression: "Kirchhoff 1: ΣQ = 0 at a junction;  Kirchhoff 2: Σp = 0 round a mesh;  Hardy Cross: ΔQ = −ΣRQ|Q|/Σ2R|Q|" },
        { id: "par", type: "formula", label: "Parallel split", expression: "Q₁/Q₂ = √(R₂/R₁)" },
      ],
      mcqs: [
        ["EASY", "Kirchhoff's first law for ventilation says", ["airflow into a junction equals airflow out", "pressure drops round a mesh sum to zero", "p = RQ²", "Q ∝ N"], "A", "Continuity.", "Network laws"],
        ["EASY", "An anemometer measures", ["air velocity", "pressure", "temperature", "methane"], "A", "Rotating vanes.", "Surveys"],
        ["MEDIUM", "Branches of 0.5 and 2 N·s²/m⁸ sharing 30 m³/s carry in the lower-resistance branch", ["20 m³/s", "10 m³/s", "15 m³/s", "24 m³/s"], "A", "Ratio 2 : 1.", "Parallel"],
        ["MEDIUM", "The pressure drop across them is", ["200 Pa", "450 Pa", "100 Pa", "50 Pa"], "A", "0.5 × 20².", "Parallel"],
        ["HARD", "Starting from 15/15 m³/s, one Hardy Cross correction is about", ["+4.5 m³/s to the low-resistance branch", "−4.5 m³/s", "+15 m³/s", "0"], "A", "337.5/75.", "Hardy Cross"],
        ["HARD", "A mean velocity of 2.5 m/s in a 10 m² airway with a 0.8 correction factor gives", ["20 m³/s", "25 m³/s", "31 m³/s", "2 m³/s"], "A", "2.5 × 10 × 0.8.", "Surveys"],
      ],
    },
  },

  "Underground Hazards": {
    "Mine gases and methane drainage": {
      lesson: [
        { id: "ch4", type: "text", heading: "Methane", body: "Methane (SG 0.55) layers along roofs, is explosive between 5% and 15% in air (most violently near 9.5%), and is detected with flame safety lamps, methanometers and continuous monitors. Indian coal seams are graded by gassiness: degree I (< 1 m³/t), II (1–10 m³/t), III (> 10 m³/t)." },
        { id: "dr", type: "text", heading: "Methane drainage", body: "Pre-drainage boreholes in the seam, cross-measure boreholes into the goaf and surface gob wells capture methane before it enters the airways, cutting the air needed and allowing gas use." },
        { id: "f", type: "formula", label: "Emission", expression: "gas rate = specific emission × production;  air for the remainder = (1 − drainage efficiency) × rate/allowed concentration" },
      ],
      mcqs: [
        ["EASY", "Methane tends to accumulate", ["near the roof", "on the floor", "only in shafts", "nowhere"], "A", "Lighter than air.", "Methane"],
        ["EASY", "Methane is explosive in air between about", ["5% and 15%", "1% and 2%", "20% and 30%", "0.5% and 1%"], "A", "Explosive range.", "Methane"],
        ["MEDIUM", "A seam emitting 5 m³ of methane per tonne is gassy degree", ["II", "I", "III", "IV"], "A", "1–10 m³/t.", "Gassiness"],
        ["MEDIUM", "10 m³/t at 2000 t/day is a methane flow of about", ["0.23 m³/s", "2.3 m³/s", "20 m³/s", "0.023 m³/s"], "A", "20 000/86 400.", "Emission"],
        ["HARD", "Draining 60% and diluting the rest to 0.75% needs air of about", ["12.3 m³/s", "30.9 m³/s", "18.5 m³/s", "1.2 m³/s"], "A", "0.0926/0.0075.", "Drainage"],
        ["HARD", "Methane explodes most violently at about", ["9.5%", "5%", "15%", "1.25%"], "A", "Stoichiometric.", "Methane"],
      ],
    },
    "Mine fires and explosions": {
      lesson: [
        { id: "fire", type: "text", heading: "Fires", body: "Spontaneous heating of coal (oxidation after an incubation period), and open fires from electrical faults, friction and conveyor belts. Early detection uses CO monitoring and indices such as Graham's ratio. Fires are fought directly, sealed off, inertised with N₂ or CO₂, or flooded." },
        { id: "exp", type: "text", heading: "Explosions", body: "Firedamp and coal-dust explosions need fuel, oxygen and ignition. Prevention: ventilation and gas monitoring, flameproof electrical equipment, and stone dusting so that roadway dust is mostly incombustible; stone-dust or water barriers stop propagation." },
        { id: "f", type: "formula", label: "Indices and stone dust", expression: "Graham's ratio = 100 × CO/O₂ deficiency;  incombustible fraction = stone dust/(stone dust + coal dust)" },
      ],
      mcqs: [
        ["EASY", "Spontaneous heating of coal is caused by", ["slow oxidation of coal", "electrical sparks", "friction only", "blasting"], "A", "Exothermic oxidation.", "Fires"],
        ["EASY", "Stone dusting prevents", ["coal-dust explosions", "roof falls", "flooding", "noise"], "A", "Incombustible dust.", "Explosions"],
        ["MEDIUM", "50 ppm CO with an oxygen deficiency of 0.5% gives a Graham's ratio of", ["1.0", "0.1", "10", "0.5"], "A", "100 × 50/5000.", "Indices"],
        ["MEDIUM", "Making 10 kg of coal dust 80% incombustible needs stone dust of", ["40 kg", "8 kg", "12.5 kg", "80 kg"], "A", "x/(10 + x) = 0.8.", "Stone dust"],
        ["HARD", "Inertising a fire area with nitrogen works by", ["lowering oxygen below combustion limits", "cooling only", "adding fuel", "raising methane"], "A", "Remove oxygen.", "Fire control"],
        ["HARD", "Electrical equipment in gassy mines must be", ["flameproof", "open type", "oil-filled only", "non-earthed"], "A", "Contain internal explosions.", "Explosions"],
      ],
    },
    "Mine dust": {
      lesson: [
        { id: "haz", type: "text", heading: "Hazards", body: "Respirable dust (below about 5 μm) reaches the alveoli and causes pneumoconiosis: coal workers' pneumoconiosis, silicosis (quartz) and asbestosis. Dust is sampled with gravimetric samplers. Indian limits: 3 mg/m³ respirable dust when free silica is below 5%, otherwise 15/(% silica) mg/m³." },
        { id: "ctrl", type: "text", heading: "Control", body: "Wet drilling, water sprays, ventilation, dust collectors, enclosed cabs and respirators." },
        { id: "f", type: "formula", label: "Settling and dilution", expression: "Stokes: v = gd²(ρ_p − ρ_a)/(18μ);  air needed = generation rate/allowed concentration" },
      ],
      mcqs: [
        ["EASY", "Silicosis is caused by inhaling", ["crystalline silica (quartz) dust", "coal tar", "methane", "iron oxide only"], "A", "Free silica.", "Diseases"],
        ["EASY", "Dust during drilling is best reduced by", ["wet drilling", "faster dry drilling", "less ventilation", "larger bits only"], "A", "Water flushing.", "Control"],
        ["MEDIUM", "With 10% free silica, the respirable dust limit is", ["1.5 mg/m³", "3 mg/m³", "15 mg/m³", "0.15 mg/m³"], "A", "15/10.", "Limits"],
        ["MEDIUM", "Generating 10 mg/s of dust with a 2 mg/m³ limit needs air of", ["5 m³/s", "20 m³/s", "0.2 m³/s", "50 m³/s"], "A", "10/2.", "Dilution"],
        ["HARD", "A 5 μm quartz particle (2650 kg/m³) settles in air at about", ["2 mm/s", "2 cm/s", "0.2 mm/s", "2 m/s"], "A", "Stokes' law.", "Settling"],
        ["HARD", "Dust that reaches the alveoli is mainly smaller than about", ["5 μm", "50 μm", "0.5 mm", "1 mm"], "A", "Respirable fraction.", "Respirable"],
      ],
    },
    Inundation: {
      lesson: [
        { id: "src", type: "text", heading: "Sources and precautions", body: "Surface water during floods, waterlogged old workings and aquifers. Precautions: accurate plans of old workings, barrier pillars, advance (probe) boreholes when approaching water, water dams and adequate pumping. Regulations require special precautions when working within a set distance of waterlogged workings." },
        { id: "f", type: "formula", label: "Estimates", expression: "hydrostatic pressure = ρgh;  pump power = ρgQH/η;  force on a dam = pressure at centroid × area" },
      ],
      mcqs: [
        ["EASY", "When approaching old waterlogged workings, miners drill", ["advance probe boreholes", "blastholes only", "no holes", "surface wells only"], "A", "Detect water ahead.", "Precautions"],
        ["EASY", "A major cause of mine inundation is", ["breaking into old waterlogged workings", "low humidity", "too much ventilation", "dust"], "A", "Unknown water.", "Sources"],
        ["MEDIUM", "A 100 m head of water exerts about", ["0.98 MPa", "9.8 MPa", "0.098 MPa", "98 MPa"], "A", "1000 × 9.81 × 100.", "Pressure"],
        ["MEDIUM", "Pumping 500 m³/h against 300 m at 70% efficiency needs about", ["584 kW", "409 kW", "58 kW", "1.2 MW"], "A", "1000 × 9.81 × 0.139 × 300/0.7.", "Pumping"],
        ["HARD", "A 4 m × 3 m dam with its centroid under 50 m of water carries a force of about", ["5.9 MN", "0.59 MN", "59 MN", "2.9 MN"], "A", "490.5 kPa × 12 m².", "Dams"],
        ["HARD", "Draining 100 000 m³ at a net 400 m³/h takes", ["250 h", "40 h", "400 h", "25 h"], "A", "100 000/400.", "Pumping"],
      ],
    },
    "Rescue apparatus and practices": {
      lesson: [
        { id: "app", type: "table", caption: "Apparatus", headers: ["Device", "Principle"], rows: [["Filter self-rescuer", "Hopcalite converts CO to CO₂; needs enough oxygen"], ["Self-contained self-rescuer (SCSR)", "Supplies oxygen, independent of mine air"], ["Closed-circuit breathing apparatus", "Oxygen cylinder plus CO₂ absorbent, 2–4 h for rescue teams"]] },
        { id: "prac", type: "text", heading: "Practice", body: "Rescue teams work from a fresh-air base, with rescue stations and refuge chambers underground, regular training and communications." },
        { id: "f", type: "formula", label: "Duration estimates", expression: "time = free gas volume/consumption rate;  refuge time ≈ allowed CO₂ volume/CO₂ produced" },
      ],
      mcqs: [
        ["EASY", "A filter self-rescuer protects against", ["carbon monoxide", "oxygen deficiency", "methane explosion", "water"], "A", "Catalytic conversion.", "Apparatus"],
        ["EASY", "An SCSR differs from a filter self-rescuer because it", ["supplies its own oxygen", "filters dust only", "uses mine air", "needs mains power"], "A", "Independent supply.", "Apparatus"],
        ["MEDIUM", "A 2 L cylinder at 200 bar used at 2 L/min lasts about", ["200 min", "100 min", "400 min", "20 min"], "A", "400 L/2.", "Duration"],
        ["MEDIUM", "Ten people (0.5 L/min CO₂ each) in a sealed 50 m³ chamber reach 1% CO₂ in about", ["100 min", "50 min", "1000 min", "10 min"], "A", "500 L/5 L per min.", "Refuge"],
        ["HARD", "A filter self-rescuer is useless when", ["the air lacks oxygen", "CO is present", "it is dark", "the miner is walking"], "A", "No oxygen supply.", "Limitations"],
        ["HARD", "Rescue teams advance from a", ["fresh-air base", "return airway", "fire seat", "surface fan house only"], "A", "Safe staging point.", "Practice"],
      ],
    },
    "Safety management and data analytics": {
      lesson: [
        { id: "smp", type: "text", heading: "Safety management", body: "Safety management plans built on hazard identification and risk assessment (risk matrices, bow-tie analysis), with controls, audits and emergency plans. Leading indicators (near-miss reports, inspections, training) complement lagging ones (injuries)." },
        { id: "stats", type: "formula", label: "Statistics", expression: "fatality rate = fatalities × 1000/persons employed;  frequency rate = LTIs × 10⁶/hours;  Poisson P(0 events) = e^(−λ)" },
        { id: "ana", type: "text", heading: "Analytics", body: "Trend analysis, Pareto charts (a few causes produce most incidents), and predictive models from sensor and incident data target the biggest risks." },
      ],
      mcqs: [
        ["EASY", "A safety management plan is based on", ["hazard identification and risk assessment", "production targets only", "geology alone", "random inspections"], "A", "Risk-based.", "SMP"],
        ["EASY", "A leading safety indicator is", ["near-miss reporting rate", "fatalities last year", "lost-time injuries", "compensation paid"], "A", "Predictive.", "Indicators"],
        ["MEDIUM", "5 fatalities among 25 000 persons employed is a rate of", ["0.2 per 1000", "2 per 1000", "5 per 1000", "0.02 per 1000"], "A", "5 × 1000/25 000.", "Statistics"],
        ["MEDIUM", "30 lost-time injuries in 10 million hours is a frequency rate of", ["3", "0.3", "30", "300"], "A", "30 × 10⁶/10⁷.", "Statistics"],
        ["HARD", "With an average of 2 accidents a year, the chance of an accident-free year is about", ["0.135", "0.5", "0.27", "0.05"], "A", "e⁻².", "Poisson"],
        ["HARD", "A Pareto chart helps by showing that", ["a few causes account for most incidents", "all causes are equal", "accidents are random", "data are useless"], "A", "80/20.", "Analytics"],
      ],
    },
    "Mine illumination": {
      lesson: [
        { id: "units", type: "text", heading: "Units and needs", body: "Luminous flux in lumens; illuminance in lux (lm/m²); luminous intensity in candela. Poor lighting causes accidents and miners' nystagmus. Cap lamps (now LED) and fixed lighting at faces, junctions and shaft insets must meet minimum levels." },
        { id: "f", type: "formula", label: "Calculations", expression: "point source: E = I cos θ/d² (on a horizontal plane below a lamp at height h: E = I cos³θ/h²);  lumen method: E = NΦ·UF·MF/A" },
      ],
      mcqs: [
        ["EASY", "One lux equals", ["one lumen per square metre", "one candela per metre", "one watt per square metre", "one lumen per steradian"], "A", "Illuminance.", "Units"],
        ["EASY", "Poor lighting in old coal mines caused", ["miners' nystagmus", "silicosis", "hearing loss", "asbestosis"], "A", "Eye oscillation.", "Health"],
        ["MEDIUM", "A 1000 cd lamp directly overhead at 5 m gives", ["40 lux", "200 lux", "4 lux", "25 lux"], "A", "1000/25.", "Point source"],
        ["MEDIUM", "At 30° off vertical from a 5 m mounting height, it gives about", ["26 lux", "35 lux", "40 lux", "20 lux"], "A", "1000 cos³30°/25.", "Point source"],
        ["HARD", "20 lamps of 5000 lm (UF 0.5, MF 0.8) over 400 m² give", ["100 lux", "250 lux", "50 lux", "200 lux"], "A", "20 × 5000 × 0.4/400.", "Lumen method"],
        ["HARD", "Raising that area to 150 lux needs", ["30 lamps", "25 lamps", "40 lamps", "15 lamps"], "A", "Scale by 1.5.", "Lumen method"],
      ],
    },
    "Mine legislation and occupational health": {
      lesson: [
        { id: "law", type: "table", caption: "Key Indian mining laws", headers: ["Law", "Scope"], rows: [["Mines Act 1952", "Safety, health and welfare; enforced by DGMS"], ["Coal Mines Regulations 2017", "Coal mine operations"], ["Metalliferous Mines Regulations 1961", "Metal mines"], ["Mines Rules 1955", "Medical examinations, welfare"], ["Mines Rescue Rules 1985", "Rescue organisation"], ["Mines Vocational Training Rules 1966", "Training"], ["MMDR Act 1957", "Mineral concessions and development"]] },
        { id: "oh", type: "text", heading: "Occupational health", body: "Notifiable diseases include silicosis, coal workers' pneumoconiosis, noise-induced hearing loss and manganese poisoning. Initial and periodic medical examinations (periodic at least every five years) track workers' health. Working hours are limited (48 h per week, 8–9 h per day under the Mines Act)." },
      ],
      mcqs: [
        ["EASY", "Safety in Indian mines is enforced by the", ["Directorate General of Mines Safety (DGMS)", "Bureau of Indian Standards only", "RBI", "Indian Railways"], "A", "Mines Act authority.", "Legislation"],
        ["EASY", "The principal act for safety and health in Indian mines is the", ["Mines Act 1952", "Factories Act 1948", "Companies Act 2013", "Electricity Act 2003"], "A", "Mines-specific.", "Legislation"],
        ["MEDIUM", "Under the Mines Act, weekly working hours are limited to", ["48", "60", "40", "72"], "A", "Statutory limit.", "Working hours"],
        ["MEDIUM", "Periodic medical examinations of mine workers are required at least every", ["5 years", "10 years", "month", "20 years"], "A", "Mines Rules.", "Health"],
        ["HARD", "Indian coal mine operations are governed by the", ["Coal Mines Regulations 2017", "Metalliferous Mines Regulations 1961", "Oil Mines Regulations", "MMDR Act only"], "A", "Current coal regulations.", "Legislation"],
        ["HARD", "A notifiable occupational disease in mines is", ["silicosis", "common cold", "myopia", "dengue"], "A", "Dust disease.", "Health"],
      ],
    },
  },
};
