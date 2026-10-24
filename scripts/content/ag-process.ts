// AG · Agricultural Process Engineering and Dairy and Food Engineering topics not shared with other branches: lessons
// and practice MCQs (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AG_PROCESS: Record<string, Record<string, TopicContent>> = {
  "Engineering Properties of Agricultural Produce": {
    "Physical, thermal, frictional, rheological and electrical properties": {
      lesson: [
        { id: "phys", type: "formula", label: "Physical properties", expression: "geometric mean diameter D_g = (LWT)^(1/3);  sphericity φ = D_g/L;  porosity ε = 1 − ρ_bulk/ρ_true" },
        { id: "therm", type: "formula", label: "Thermal properties", expression: "Siebel: c_p = 0.837 + 3.349m kJ/kg·K (m = moisture fraction, wb);  diffusivity α = k/(ρc_p)" },
        { id: "rheo", type: "formula", label: "Rheology", expression: "power law τ = Kγ̇ⁿ;  apparent viscosity η_a = Kγ̇^(n − 1)  (n < 1 shear-thinning)" },
        { id: "other", type: "text", heading: "Frictional and electrical", body: "Angle of repose and coefficients of friction govern bins, hoppers and chutes; dielectric properties govern microwave and radio-frequency heating and moisture meters." },
      ],
      mcqs: [
        ["EASY", "Sphericity compares a grain's geometric mean diameter with its", ["length (largest dimension)", "mass", "volume only", "density"], "A", "φ = D_g/L.", "Physical"],
        ["EASY", "Porosity of a grain bulk is", ["1 − bulk density/true density", "true/bulk density", "bulk × true density", "mass/volume"], "A", "Void fraction.", "Physical"],
        ["MEDIUM", "A grain 6 × 3 × 2 mm has a geometric mean diameter of about", ["3.3 mm", "3.7 mm", "2 mm", "36 mm"], "A", "36^(1/3).", "Physical"],
        ["MEDIUM", "Its sphericity is about", ["0.55", "0.33", "1.8", "0.9"], "A", "3.30/6.", "Physical"],
        ["HARD", "Siebel's formula for 80% moisture gives c_p of about", ["3.52 kJ/kg·K", "2.68 kJ/kg·K", "4.19 kJ/kg·K", "0.84 kJ/kg·K"], "A", "0.837 + 3.349 × 0.8.", "Thermal"],
        ["HARD", "A power-law fluid with K = 5 Pa·sⁿ and n = 0.5 at 100 s⁻¹ has an apparent viscosity of", ["0.5 Pa·s", "50 Pa·s", "5 Pa·s", "0.05 Pa·s"], "A", "5 × 100^(−0.5).", "Rheology"],
      ],
    },
  },

  "Evaporation and Drying": {
    "Dryers for liquid foods": {
      lesson: [
        { id: "types", type: "table", caption: "Dryers", headers: ["Dryer", "Use"], rows: [["Tray (cabinet)", "Batch drying of pieces and pastes"], ["Drum", "Thin film on a heated drum; purées, baby foods"], ["Spray", "Atomised liquid in hot air; milk, coffee, egg powders"], ["Vacuum and foam-mat", "Heat-sensitive liquids"]] },
        { id: "f", type: "formula", label: "Balances", expression: "solids in = solids out;  water evaporated = feed − product;  dry air needed = water evaporated/(Y_out − Y_in)" },
      ],
      mcqs: [
        ["EASY", "Milk powder is usually made in a", ["spray dryer", "drum dryer", "tray dryer", "fluidised-bed roaster"], "A", "Atomisation.", "Types"],
        ["EASY", "Drum dryers suit", ["purées dried as thin films", "large fruit pieces", "grain", "liquids needing no heat"], "A", "Thin film.", "Types"],
        ["MEDIUM", "1000 kg/h of 50% solids feed dried to 4% moisture evaporates about", ["479 kg/h", "500 kg/h", "521 kg/h", "960 kg/h"], "A", "1000 − 500/0.96.", "Balances"],
        ["MEDIUM", "The powder output is about", ["521 kg/h", "500 kg/h", "479 kg/h", "540 kg/h"], "A", "500/0.96.", "Balances"],
        ["HARD", "With inlet humidity 0.01 and outlet 0.05 kg/kg, the dry air needed is about", ["12 000 kg/h", "9600 kg/h", "48 000 kg/h", "4800 kg/h"], "A", "479/0.04.", "Air"],
        ["HARD", "At 2400 kJ/kg, evaporating that water needs about", ["319 kW", "1150 kW", "32 kW", "600 kW"], "A", "479 × 2400/3600.", "Energy"],
      ],
    },
    "Osmotic dehydration and freeze drying": {
      lesson: [
        { id: "osm", type: "text", heading: "Osmotic dehydration", body: "Fruit pieces soaked in concentrated sugar or salt solution lose water while gaining some solids; it is a pre-treatment before air or vacuum drying." },
        { id: "fd", type: "text", heading: "Freeze drying", body: "Food is frozen, then ice sublimes under vacuum below the triple point of water (611 Pa, 0.01 °C) in primary drying; bound water is removed in secondary drying. Quality is excellent but cost is high; sublimation needs about 2.84 MJ per kg of ice." },
        { id: "f", type: "formula", label: "Osmotic indices", expression: "water loss = (initial water − final water)/initial mass;  solid gain = (final solids − initial solids)/initial mass" },
      ],
      mcqs: [
        ["EASY", "Freeze drying removes water by", ["sublimation of ice under vacuum", "boiling at atmospheric pressure", "pressing", "osmosis"], "A", "Below triple point.", "Freeze drying"],
        ["EASY", "During osmotic dehydration, the food", ["loses water and gains solids", "gains water", "only loses solids", "freezes"], "A", "Counter-flows.", "Osmotic"],
        ["MEDIUM", "100 g of fruit (85% water) becoming 70 g at 65% water has a water loss of about", ["39.5%", "30%", "45.5%", "85%"], "A", "(85 − 45.5)/100.", "Osmotic"],
        ["MEDIUM", "Its solid gain is about", ["9.5%", "15%", "24.5%", "5%"], "A", "(24.5 − 15)/100.", "Osmotic"],
        ["HARD", "Subliming 10 kg of ice needs about", ["28.4 MJ", "3.34 MJ", "22.6 MJ", "284 MJ"], "A", "10 × 2.84.", "Freeze drying"],
        ["HARD", "Primary freeze drying must run below a pressure of about", ["611 Pa", "101 kPa", "10 kPa", "6 Pa"], "A", "Triple point.", "Freeze drying"],
      ],
    },
    "Drying kinetics of grains": {
      lesson: [
        { id: "per", type: "text", heading: "Drying periods", body: "A constant-rate period (surface moisture evaporating, controlled by heat and mass transfer from the air) is followed by falling-rate periods controlled by internal moisture diffusion. Grains dry mostly in the falling-rate period." },
        { id: "f", type: "formula", label: "Relations", expression: "M_db = M_wb/(1 − M_wb);  MR = (M − M_e)/(M₀ − M_e) = e^(−kt) (Lewis) or e^(−ktⁿ) (Page);  water removed = W₀(M₀ − M_f)/(1 − M_f) (wb)" },
      ],
      mcqs: [
        ["EASY", "The constant-rate drying period removes", ["free surface moisture", "bound water only", "nothing", "oil"], "A", "Like a wet surface.", "Periods"],
        ["EASY", "The falling-rate period is controlled mainly by", ["internal moisture diffusion", "air temperature only", "grain colour", "bin size"], "A", "Internal resistance.", "Periods"],
        ["MEDIUM", "22% moisture wet basis is, on dry basis, about", ["28.2%", "18%", "22%", "44%"], "A", "0.22/0.78.", "Moisture"],
        ["MEDIUM", "Drying 1000 kg of paddy from 22% to 14% (wb) removes about", ["93 kg", "80 kg", "140 kg", "220 kg"], "A", "1000 − 780/0.86.", "Water removal"],
        ["HARD", "With M₀ = 28.2%, M = 16.3% and M_e = 10% (db), the moisture ratio is about", ["0.345", "0.58", "0.65", "0.16"], "A", "6.3/18.2.", "Kinetics"],
        ["HARD", "With k = 0.2 h⁻¹ (Lewis), reaching that takes about", ["5.3 h", "1.1 h", "10.6 h", "3 h"], "A", "−ln 0.345/0.2.", "Kinetics"],
      ],
    },
    "Parboiling and milling of cereals, pulses and oilseeds": {
      lesson: [
        { id: "pb", type: "text", heading: "Rice", body: "Parboiling (soaking, steaming, drying) gelatinises starch, hardens the grain and raises head-rice yield and nutrient retention. Milling: cleaning, dehusking (rubber-roll huller), husk separation and polishing; outturn and head rice yield measure performance." },
        { id: "pulse", type: "text", heading: "Pulses and oilseeds", body: "Dhal milling loosens husk (pitting, oil–water treatment, drying), then dehusks and splits. Oilseeds are pressed in expellers (leaving 5–8% oil in cake) or solvent-extracted with hexane (under 1% residual)." },
        { id: "f", type: "formula", label: "Oil balance", expression: "cake mass = non-oil solids/(1 − residual oil fraction);  oil recovered = seed oil − oil in cake" },
      ],
      mcqs: [
        ["EASY", "Parboiling rice mainly", ["gelatinises starch and improves milling yield", "removes bran only", "adds colour only", "dries rice"], "A", "Hydrothermal treatment.", "Parboiling"],
        ["EASY", "Paddy is dehusked commonly with a", ["rubber-roll huller", "hammer mill", "spray dryer", "centrifuge"], "A", "Shear between rolls.", "Milling"],
        ["MEDIUM", "100 kg of paddy giving 20 kg husk and 8 kg bran has a milling outturn of", ["72%", "80%", "92%", "60%"], "A", "72/100.", "Milling"],
        ["MEDIUM", "If 60 kg of that is whole kernels, the head rice yield is", ["60%", "72%", "83%", "40%"], "A", "60/100.", "Milling"],
        ["HARD", "100 kg of 40% oilseed expelled to cake with 7% oil recovers oil of about", ["35.5 kg", "40 kg", "33 kg", "28 kg"], "A", "Cake 64.5 kg.", "Oil extraction"],
        ["HARD", "That is an oil recovery of about", ["89%", "93%", "80%", "100%"], "A", "35.5/40.", "Oil extraction"],
      ],
    },
  },

  "Mechanical Operations": {
    "Conveying of granular solids": {
      lesson: [
        { id: "types", type: "table", caption: "Conveyors", headers: ["Conveyor", "Use"], rows: [["Belt", "Long horizontal or gently inclined runs"], ["Screw (auger)", "Short runs, mixing, metering"], ["Bucket elevator", "Vertical lifting"], ["Pneumatic", "Closed pipelines; air speed above saltation velocity"]] },
        { id: "f", type: "formula", label: "Capacities", expression: "screw: Q = 60(π/4)D²pNφ m³/h;  bucket elevator: Q = (v/s)V_bφ × 3600 m³/h;  lifting power = ṁgH" },
      ],
      mcqs: [
        ["EASY", "Grain is lifted vertically with a", ["bucket elevator", "belt conveyor at 45°", "screw at zero slope", "chute"], "A", "Vertical.", "Types"],
        ["EASY", "A screw conveyor moves material by", ["a rotating helical flight in a trough", "air", "buckets", "vibration only"], "A", "Auger.", "Types"],
        ["MEDIUM", "A 0.3 m screw with 0.3 m pitch at 60 rpm and 30% fill moves about", ["22.9 m³/h", "76 m³/h", "2.3 m³/h", "229 m³/h"], "A", "60 × 0.0707 × 0.3 × 60 × 0.3.", "Screw"],
        ["MEDIUM", "4 L buckets every 0.3 m at 2 m/s, 75% full, with grain at 0.75 t/m³ carry about", ["54 t/h", "72 t/h", "5.4 t/h", "180 t/h"], "A", "72 m³/h × 0.75.", "Elevator"],
        ["HARD", "Lifting that 54 t/h through 20 m needs at least", ["2.9 kW", "29 kW", "0.3 kW", "15 kW"], "A", "15 kg/s × 9.81 × 20.", "Power"],
        ["HARD", "In pneumatic conveying, air velocity must exceed the", ["saltation velocity", "sound speed", "terminal velocity of air", "pipe diameter"], "A", "Avoid settling.", "Pneumatic"],
      ],
    },
    "Cleaning, grading and separation effectiveness": {
      lesson: [
        { id: "eq", type: "table", caption: "Separators", headers: ["Machine", "Separates by"], rows: [["Air-screen cleaner", "Size and terminal velocity"], ["Indented cylinder", "Length"], ["Specific gravity separator", "Density"], ["Magnetic separator", "Magnetic properties"], ["Colour sorter", "Colour"]] },
        { id: "f", type: "formula", label: "Effectiveness", expression: "E = recovery of desired material × rejection of undesired material" },
      ],
      mcqs: [
        ["EASY", "An indented cylinder separates seeds by", ["length", "colour", "density", "magnetism"], "A", "Short seeds lifted.", "Separators"],
        ["EASY", "Air aspiration separates light chaff by", ["terminal velocity", "length", "colour", "charge"], "A", "Aerodynamics.", "Separators"],
        ["MEDIUM", "Feed of 900 kg grain + 100 kg impurities gives product with 870 kg grain: grain recovery is", ["0.967", "0.87", "0.9", "0.989"], "A", "870/900.", "Effectiveness"],
        ["MEDIUM", "If the product holds 10 kg of impurity, the effectiveness is about", ["0.87", "0.967", "0.9", "0.98"], "A", "0.967 × 0.9.", "Effectiveness"],
        ["HARD", "The product purity is about", ["98.9%", "96.7%", "90%", "87%"], "A", "870/880.", "Purity"],
        ["HARD", "Seeds of equal size but different density are best separated by a", ["specific gravity separator", "screen", "indented cylinder", "colour sorter"], "A", "Density.", "Separators"],
      ],
    },
    Homogenisation: {
      lesson: [
        { id: "txt", type: "text", heading: "Homogenisation", body: "Forcing milk through a narrow valve at 10–25 MPa breaks fat globules from about 3–4 μm to under 1 μm, stopping cream from rising; a second stage breaks up clusters. Colloid mills and ultrasonic homogenisers are alternatives." },
        { id: "f", type: "formula", label: "Relations", expression: "creaming velocity (Stokes) v = gd²Δρ/(18μ) ∝ d²;  hydraulic power = ΔP × Q" },
      ],
      mcqs: [
        ["EASY", "Homogenisation of milk", ["reduces fat globule size", "removes fat", "adds water", "sterilises milk"], "A", "Prevents creaming.", "Purpose"],
        ["EASY", "Valve homogenisers operate at pressures of about", ["10–25 MPa", "0.1 MPa", "1 kPa", "500 MPa"], "A", "High pressure.", "Equipment"],
        ["MEDIUM", "Cutting globules from 4 μm to 1 μm changes creaming speed by a factor of", ["1/16", "1/4", "1/2", "1/64"], "A", "∝ d².", "Stokes"],
        ["MEDIUM", "Homogenising 10 000 L/h at 20 MPa needs hydraulic power of about", ["56 kW", "5.6 kW", "200 kW", "20 kW"], "A", "20e6 × 2.78e-3.", "Power"],
        ["HARD", "A 4 μm globule (Δρ = 100 kg/m³, μ = 2 mPa·s) rises at about", ["1.6 mm/h", "16 mm/h", "0.16 mm/h", "1.6 m/h"], "A", "4.36 × 10⁻⁷ m/s.", "Stokes"],
        ["HARD", "The second homogenising stage mainly", ["breaks up clusters of small globules", "heats the milk", "removes bacteria", "adds pressure to the first"], "A", "Two-stage.", "Equipment"],
      ],
    },
  },

  "Processing of Agricultural Produce": {
    "Processing of seeds and spices": {
      lesson: [
        { id: "seed", type: "text", heading: "Seed processing", body: "Cleaning, grading, treating (fungicide or insecticide coating), drying to safe moisture, and packaging, with germination and purity tests to certify seed." },
        { id: "spice", type: "text", heading: "Spice processing", body: "Cleaning, drying, grinding (cryogenic grinding with liquid nitrogen keeps volatile oils), steam sterilisation and oleoresin extraction." },
        { id: "f", type: "formula", label: "Drying balance", expression: "product = dry matter/(1 − final moisture)" },
      ],
      mcqs: [
        ["EASY", "Cryogenic grinding of spices", ["retains volatile oils", "adds moisture", "raises temperature", "removes colour"], "A", "Cold grinding.", "Spices"],
        ["EASY", "Seed treatment protects seeds against", ["pests and diseases", "sunlight", "germination", "rain"], "A", "Coating chemicals.", "Seeds"],
        ["MEDIUM", "Cleaning 1000 kg of seed with 4% rejects leaves", ["960 kg", "996 kg", "40 kg", "900 kg"], "A", "0.96 × 1000.", "Seeds"],
        ["MEDIUM", "Drying 100 kg of chillies from 80% to 10% (wb) removes about", ["77.8 kg", "70 kg", "90 kg", "22.2 kg"], "A", "100 − 22.2.", "Drying"],
        ["HARD", "The dried product weighs about", ["22.2 kg", "20 kg", "30 kg", "10 kg"], "A", "20/0.9.", "Drying"],
        ["HARD", "Seed quality certification relies on", ["germination and purity tests", "colour only", "price", "size only"], "A", "Seed standards.", "Seeds"],
      ],
    },
    "Processing of fruits and vegetables": {
      lesson: [
        { id: "ops", type: "text", heading: "Operations", body: "Washing, peeling (lye, steam, mechanical), cutting, blanching, juice extraction, concentration, canning, dehydration and pickling; products such as jam (≈ 68% TSS), jelly, squash and sauces. Pectin–sugar–acid gels set around pH 3." },
        { id: "f", type: "formula", label: "Blending (Pearson square)", expression: "parts of A : parts of B = (C_B − C_target) : (C_target − C_A)" },
      ],
      mcqs: [
        ["EASY", "Lye peeling uses", ["hot dilute sodium hydroxide", "steam only", "abrasion only", "freezing"], "A", "Chemical peeling.", "Operations"],
        ["EASY", "Jam is finished at a total soluble solids of about", ["68%", "20%", "40%", "90%"], "A", "Standard.", "Products"],
        ["MEDIUM", "10 kg of pulp (10% TSS) with 10 kg of sugar finished at 68% TSS weighs about", ["16.2 kg", "20 kg", "11 kg", "14.7 kg"], "A", "11/0.68.", "Jam"],
        ["MEDIUM", "Water to evaporate is then about", ["3.8 kg", "9 kg", "5.3 kg", "1.2 kg"], "A", "20 − 16.2.", "Jam"],
        ["HARD", "Blending 12° Brix juice with 60° Brix syrup to 20° Brix needs juice : syrup of", ["5 : 1", "1 : 5", "3 : 1", "8 : 40"], "A", "40 : 8.", "Pearson square"],
        ["HARD", "Pectin gels in jam set best at a pH of about", ["3", "7", "10", "1"], "A", "Acidic.", "Products"],
      ],
    },
  },

  "Storage Systems": {
    "Controlled and modified atmosphere storage": {
      lesson: [
        { id: "ca", type: "text", heading: "CA and MA storage", body: "Lowering O₂ (≈ 2–5%) and raising CO₂ (≈ 2–10%) at low temperature and high humidity slows respiration and ripening; ethylene scrubbing helps further. Modified atmosphere packaging uses film permeability to reach a favourable equilibrium atmosphere passively." },
        { id: "f", type: "formula", label: "Respiration", expression: "rate ratio per 10 K = Q₁₀;  heat of respiration ≈ 10.7 J per mg CO₂" },
      ],
      mcqs: [
        ["EASY", "Controlled-atmosphere storage uses", ["low O₂ and raised CO₂", "high O₂", "pure nitrogen at room temperature", "high ethylene"], "A", "Slows respiration.", "CA"],
        ["EASY", "Ethylene is removed from fruit stores because it", ["speeds ripening", "slows ripening", "is toxic to people", "adds colour"], "A", "Ripening hormone.", "CA"],
        ["MEDIUM", "Respiration of 40 mg CO₂/kg·h at 25 °C with Q₁₀ = 2 falls at 5 °C to", ["10 mg CO₂/kg·h", "20", "40", "5"], "A", "40/2².", "Respiration"],
        ["MEDIUM", "10 t of produce at 10 mg CO₂/kg·h releases heat of about", ["300 W", "3 kW", "30 W", "1.07 kW"], "A", "10⁵ mg/h × 10.7 J.", "Heat"],
        ["HARD", "Cooling from 25 to 5 °C with Q₁₀ = 2 reduces respiration by a factor of", ["4", "2", "20", "8"], "A", "2².", "Respiration"],
        ["HARD", "Modified atmosphere packaging reaches its atmosphere by", ["product respiration balanced against film permeability", "gas cylinders only", "vacuum only", "freezing"], "A", "Passive equilibrium.", "MAP"],
      ],
    },
    "Grain storage structures and packaging": {
      lesson: [
        { id: "str", type: "text", heading: "Structures", body: "Traditional bins (kothi, bukhari), godowns and cover-and-plinth (CAP) storage, steel and concrete silos, and hermetic storage (which depletes oxygen and kills insects). Aeration and phosphine fumigation protect stored grain; jute, woven HDPE and laminated bags package it." },
        { id: "jan", type: "formula", label: "Janssen's equation (deep bins)", expression: "p_h = (γR/μ′)[1 − e^(−μ′kz/R)],  R = A/P (= D/4);  p_v = p_h/k" },
      ],
      mcqs: [
        ["EASY", "Wall pressures in deep grain bins are estimated with", ["Janssen's theory", "Bernoulli's equation", "Darcy's law", "USLE"], "A", "Wall friction.", "Silos"],
        ["EASY", "A common fumigant for stored grain is", ["phosphine", "chlorine", "ozone only", "nitrogen dioxide"], "A", "Aluminium phosphide.", "Protection"],
        ["MEDIUM", "D = 4 m, γ = 8 kN/m³, μ′ = 0.4 and k = 0.4 give at 10 m depth a lateral pressure of about", ["16 kPa", "20 kPa", "8 kPa", "32 kPa"], "A", "20(1 − e^(−1.6)).", "Janssen"],
        ["MEDIUM", "The limiting lateral pressure at great depth is", ["20 kPa", "16 kPa", "80 kPa", "8 kPa"], "A", "γR/μ′.", "Janssen"],
        ["HARD", "A 4 m diameter silo 20 m high with grain at 0.75 t/m³ holds about", ["188 t", "251 t", "94 t", "60 t"], "A", "π × 4 × 20 × 0.75.", "Capacity"],
        ["HARD", "Hermetic storage protects grain by", ["depleting oxygen so insects die", "heating grain", "adding moisture", "adding light"], "A", "Airtight.", "Protection"],
      ],
    },
  },

  "Food Process Engineering": {
    "Water activity and sorption isotherms": {
      lesson: [
        { id: "aw", type: "formula", label: "Water activity", expression: "a_w = p/p₀ = ERH/100;  ideal solution (Raoult): a_w = n_w/(n_w + n_s)" },
        { id: "lim", type: "table", caption: "Minimum a_w for growth", headers: ["Organism", "a_w"], rows: [["Most bacteria", "≈ 0.91"], ["Most yeasts", "≈ 0.88"], ["Most moulds", "≈ 0.80"], ["Xerophilic moulds", "≈ 0.6"]] },
        { id: "iso", type: "text", heading: "Sorption isotherms", body: "Moisture content against a_w at constant temperature; desorption curves lie above adsorption curves (hysteresis). BET and GAB models give the monolayer moisture, where many foods are most stable." },
      ],
      mcqs: [
        ["EASY", "Water activity equals", ["ERH/100", "moisture content", "ERH × 100", "pH/14"], "A", "Vapour pressure ratio.", "Definition"],
        ["EASY", "Most moulds cannot grow below a water activity of about", ["0.80", "0.95", "0.99", "0.3"], "A", "Mould limit.", "Microbes"],
        ["MEDIUM", "Equilibrium relative humidity of 75% means a_w of", ["0.75", "75", "0.25", "7.5"], "A", "ERH/100.", "Definition"],
        ["MEDIUM", "0.1 mol sucrose in 100 g water gives (Raoult) a_w of about", ["0.982", "0.9", "0.5", "1.0"], "A", "5.556/5.656.", "Raoult"],
        ["HARD", "On a sorption diagram, desorption moisture at a given a_w is", ["higher than adsorption (hysteresis)", "lower", "the same", "zero"], "A", "Hysteresis.", "Isotherms"],
        ["HARD", "Foods are generally safe from microbial growth below a_w of about", ["0.6", "0.9", "0.95", "0.99"], "A", "Xerophile limit.", "Microbes"],
      ],
    },
    "Simultaneous heat and mass transfer in food processing": {
      lesson: [
        { id: "txt", type: "text", heading: "Coupled processes", body: "Drying, frying, baking and evaporative cooling move heat in and moisture out together. In constant-rate drying the surface sits at the wet-bulb temperature and the rate is set by heat transfer; the Lewis number for air–water is about 1." },
        { id: "f", type: "formula", label: "Relations", expression: "drying flux N = h(T_a − T_wb)/h_fg;  Bi = hL/k;  Fo = αt/L²" },
      ],
      mcqs: [
        ["EASY", "In constant-rate drying, the food surface stays at the", ["wet-bulb temperature", "dry-bulb temperature", "boiling point", "dew point"], "A", "Evaporative cooling.", "Drying"],
        ["EASY", "Constant-rate drying is controlled by", ["external heat transfer", "internal diffusion", "chemical reaction", "pressure"], "A", "Surface evaporation.", "Drying"],
        ["MEDIUM", "h = 30 W/m²·K and T_a − T_wb = 30 K (h_fg 2430 kJ/kg) give a drying flux of about", ["1.33 kg/m²·h", "0.37 kg/m²·h", "13.3 kg/m²·h", "3.7 kg/m²·h"], "A", "3.7 × 10⁻⁴ kg/m²·s.", "Drying"],
        ["MEDIUM", "h = 30, L = 5 mm and k = 0.5 W/m·K give a Biot number of", ["0.3", "3", "0.03", "30"], "A", "30 × 0.005/0.5.", "Dimensionless"],
        ["HARD", "α = 1.4 × 10⁻⁷ m²/s, t = 600 s and L = 5 mm give Fo of about", ["3.4", "0.34", "34", "0.0034"], "A", "8.4e-5/2.5e-5.", "Dimensionless"],
        ["HARD", "For air–water systems, the Lewis number is about", ["1", "0.1", "10", "100"], "A", "Heat and mass diffusivities similar.", "Analogy"],
      ],
    },
  },

  "Dairy and Food Unit Operations": {
    Blanching: {
      lesson: [
        { id: "txt", type: "text", heading: "Blanching", body: "A short hot-water or steam treatment (≈ 70–100 °C for 1–10 min) before freezing, drying or canning inactivates enzymes (peroxidase is the usual indicator), expels air and reduces microbes. Steam blanching leaches fewer water-soluble nutrients than water blanching." },
        { id: "f", type: "formula", label: "Estimates", expression: "time = D × number of log reductions;  heat = ṁc_pΔT;  lumped time constant (sphere) τ = ρc_p r/(3h)" },
      ],
      mcqs: [
        ["EASY", "The enzyme commonly used to judge blanching adequacy is", ["peroxidase", "amylase", "lipase", "rennet"], "A", "Heat-resistant indicator.", "Indicator"],
        ["EASY", "Compared with water blanching, steam blanching", ["leaches fewer nutrients", "leaches more nutrients", "uses no heat", "is slower always"], "A", "Less contact with water.", "Methods"],
        ["MEDIUM", "Peroxidase with D = 2 min at 90 °C needs, for a 4-log reduction,", ["8 min", "2 min", "4 min", "16 min"], "A", "4 × 2.", "Kinetics"],
        ["MEDIUM", "Heating 1000 kg/h of vegetables from 20 to 95 °C (c_p 3.9) needs about", ["81 kW", "292 kW", "8.1 kW", "21 kW"], "A", "1000 × 3.9 × 75/3600.", "Energy"],
        ["HARD", "A 4 mm radius pea (ρ 1050, c_p 3900, h = 500 W/m²·K) has a lumped time constant of about", ["11 s", "1.1 s", "110 s", "33 s"], "A", "1050 × 3900 × 0.004/1500.", "Heat transfer"],
        ["HARD", "Blanching before freezing mainly prevents", ["enzymatic quality loss during storage", "ice formation", "packaging failure", "weight gain"], "A", "Enzyme inactivation.", "Purpose"],
      ],
    },
    "Pasteurisation and sterilisation of milk": {
      lesson: [
        { id: "proc", type: "table", caption: "Heat treatments", headers: ["Process", "Conditions"], rows: [["LTLT (batch) pasteurisation", "63 °C for 30 min"], ["HTST pasteurisation", "72 °C for 15 s"], ["UHT sterilisation", "135–150 °C for 2–5 s, aseptic packing"], ["In-container sterilisation", "≈ 110–120 °C for 10–20 min"]] },
        { id: "phe", type: "text", heading: "Plate heat exchangers", body: "HTST plants use regeneration (hot pasteurised milk warms incoming cold milk), heating, holding tube, and cooling sections. The alkaline phosphatase test confirms pasteurisation." },
        { id: "f", type: "formula", label: "Design relations", expression: "regeneration efficiency = (T_after regen − T_in)/(T_past − T_in);  holding tube length = mean velocity × holding time" },
      ],
      mcqs: [
        ["EASY", "HTST pasteurisation of milk is", ["72 °C for 15 s", "63 °C for 30 s", "100 °C for 15 min", "135 °C for 15 s"], "A", "Standard.", "Conditions"],
        ["EASY", "Adequate pasteurisation is checked by the", ["alkaline phosphatase test", "iodine test", "gluten test", "Brix test"], "A", "Enzyme destroyed.", "Testing"],
        ["MEDIUM", "Milk in at 5 °C leaving regeneration at 62 °C (pasteurised at 72 °C) gives regeneration efficiency of", ["85%", "62%", "93%", "70%"], "A", "57/67.", "Regeneration"],
        ["MEDIUM", "10 000 L/h in a 50 mm holding tube needs, for 15 s at mean velocity, a length of about", ["21 m", "2.1 m", "42 m", "10 m"], "A", "1.415 m/s × 15.", "Holding"],
        ["HARD", "Heating 10 000 kg/h from 62 to 72 °C (c_p 3.9) needs about", ["108 kW", "10.8 kW", "1080 kW", "39 kW"], "A", "10 000 × 3.9 × 10/3600.", "Energy"],
        ["HARD", "UHT milk is processed at about", ["135–150 °C for a few seconds", "72 °C for 15 s", "63 °C for 30 min", "100 °C for 1 h"], "A", "Ultra-high temperature.", "Conditions"],
      ],
    },
    "Thermal death kinetics": {
      lesson: [
        { id: "f", type: "formula", label: "Kinetic parameters", expression: "D_T: time for 1-log reduction at T;  z: temperature change for a 10-fold change in D;  F = D log(N₀/N);  lethality L = 10^((T − T_ref)/z)" },
        { id: "12d", type: "text", heading: "12D concept", body: "Low-acid canned foods receive at least 12 log reductions of Clostridium botulinum spores: F₀ = 12 × D₁₂₁.₁ (≈ 12 × 0.21 = 2.52 min, z = 10 °C)." },
      ],
      mcqs: [
        ["EASY", "The D-value is the time for", ["a 90% (1-log) reduction at constant temperature", "complete sterility", "a 10 °C rise", "doubling of microbes"], "A", "Decimal reduction.", "Definitions"],
        ["EASY", "The z-value is the temperature change that", ["changes D tenfold", "kills all spores", "doubles D", "halves F"], "A", "Temperature sensitivity.", "Definitions"],
        ["MEDIUM", "With D₁₂₁.₁ = 0.21 min, the 12D process is", ["2.52 min", "0.21 min", "12 min", "25.2 min"], "A", "12 × 0.21.", "12D"],
        ["MEDIUM", "At 115 °C (z = 10 °C), the lethal rate relative to 121.1 °C is about", ["0.245", "0.61", "4.1", "0.0245"], "A", "10^(−0.61).", "Lethality"],
        ["HARD", "Achieving F₀ = 2.52 min at 115 °C takes about", ["10.3 min", "2.52 min", "6.2 min", "25 min"], "A", "2.52/0.245.", "Lethality"],
        ["HARD", "D at 111.1 °C (z = 10 °C) is", ["2.1 min", "0.021 min", "0.21 min", "21 min"], "A", "10 × 0.21.", "z-value"],
      ],
    },
  },

  "Food Preservation": {
    "Freezing of foods": {
      lesson: [
        { id: "curve", type: "text", heading: "Freezing", body: "The freezing curve shows pre-cooling, slight supercooling, a near-plateau of ice formation and then tempering to storage temperature. Quick freezing forms small ice crystals and less damage. Methods: air-blast, plate, individually quick frozen (IQF, fluidised), immersion and cryogenic (liquid N₂, CO₂)." },
        { id: "plank", type: "formula", label: "Plank's freezing time", expression: "t = [ρL/(T_f − T_a)](Pa/h + Ra²/k);  slab P = ½, R = ⅛ (a = thickness);  cylinder ¼, 1/16;  sphere ⅙, 1/24 (a = diameter)" },
      ],
      mcqs: [
        ["EASY", "Quick freezing produces", ["small ice crystals", "large ice crystals", "no ice", "melted food"], "A", "Less damage.", "Freezing"],
        ["EASY", "IQF stands for", ["individually quick frozen", "ice quality factor", "instant quality freezing", "internal quick fan"], "A", "Fluidised freezing.", "Methods"],
        ["MEDIUM", "A 5 cm slab (ρ = 1000, L = 250 kJ/kg, ΔT = 29 K, h = 20 W/m²·K, k = 1.5) freezes in about", ["3.5 h", "1.7 h", "7 h", "35 h"], "A", "Plank.", "Plank"],
        ["MEDIUM", "In Plank's equation for a sphere, P and R are", ["1/6 and 1/24", "1/2 and 1/8", "1/4 and 1/16", "1 and 1"], "A", "Shape factors.", "Plank"],
        ["HARD", "Freezing 1000 kg/h from 20 °C to −18 °C (c_p 3.6 above, 1.8 below −1 °C, L = 250 kJ/kg) needs about", ["99 kW", "69 kW", "356 kW", "250 kW"], "A", "356 kJ/kg × 1000/3600.", "Load"],
        ["HARD", "Doubling the surface coefficient h mainly shortens", ["the surface-resistance term", "the internal conduction term", "both terms equally", "neither"], "A", "Pa/h term.", "Plank"],
      ],
    },
    "Cold storage": {
      lesson: [
        { id: "loads", type: "text", heading: "Refrigeration load", body: "Transmission through walls (UAΔT), product cooling (field heat plus respiration), air infiltration, lights, people, motors and defrost, plus a safety margin. Insulation (e.g. PUF, k ≈ 0.023 W/m·K) carries a vapour barrier on the warm side. Potatoes keep at about 2–4 °C and 90–95% RH." },
        { id: "f", type: "formula", label: "Relations", expression: "Q_wall = UAΔT;  Q_product = ṁc_pΔT;  insulation thickness ≈ k/U;  1 TR = 3.517 kW" },
      ],
      mcqs: [
        ["EASY", "The vapour barrier in cold-store insulation goes on the", ["warm side", "cold side", "middle only", "nowhere"], "A", "Stops moisture entering.", "Construction"],
        ["EASY", "Potatoes for table use are usually stored at about", ["2–4 °C", "−18 °C", "20 °C", "10–12 °C only"], "A", "Low temperature, high RH.", "Conditions"],
        ["MEDIUM", "400 m² of walls with U = 0.25 W/m²·K and ΔT = 35 K transmit", ["3.5 kW", "35 kW", "0.35 kW", "14 kW"], "A", "0.25 × 400 × 35.", "Loads"],
        ["MEDIUM", "Cooling 50 t/day of produce from 30 to 3 °C (c_p 3.6) needs about", ["56 kW", "5.6 kW", "560 kW", "4.9 MW"], "A", "50 000 × 3.6 × 27/86 400.", "Loads"],
        ["HARD", "Those loads plus 10% margin need about", ["19 TR", "66 TR", "6 TR", "190 TR"], "A", "66 kW/3.517.", "Capacity"],
        ["HARD", "PUF insulation for U = 0.25 W/m²·K needs a thickness of about", ["92 mm", "9 mm", "250 mm", "23 mm"], "A", "0.023/0.25.", "Insulation"],
      ],
    },
  },
};
