// MN · Mining Geology, Mine Development, Mine Surveying, Rock Mechanics and Ground Control topics not shared with other
// branches: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MN_GEO: Record<string, Record<string, TopicContent>> = {
  "Mining Geology": {
    "Minerals and their properties": {
      lesson: [
        { id: "phys", type: "text", heading: "Identifying minerals", body: "Colour, streak (colour of the powder), lustre, cleavage and fracture, hardness on Mohs' scale (talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5, orthoclase 6, quartz 7, topaz 8, corundum 9, diamond 10) and specific gravity." },
        { id: "ore", type: "table", caption: "Common ore minerals", headers: ["Mineral", "Formula", "Metal content"], rows: [["Hematite", "Fe₂O₃", "≈ 70% Fe"], ["Magnetite", "Fe₃O₄", "≈ 72.4% Fe"], ["Galena", "PbS", "≈ 86.6% Pb"], ["Chalcopyrite", "CuFeS₂", "≈ 34.6% Cu"], ["Sphalerite", "ZnS", "≈ 67% Zn"], ["Chromite", "FeCr₂O₄", "Cr ore"]] },
      ],
      mcqs: [
        ["EASY", "On Mohs' scale, diamond has hardness", ["10", "7", "9", "8"], "A", "Hardest.", "Hardness"],
        ["EASY", "The colour of a mineral's powder is its", ["streak", "lustre", "cleavage", "habit"], "A", "Streak plate.", "Properties"],
        ["MEDIUM", "The iron content of hematite is about", ["70%", "72.4%", "48%", "35%"], "A", "111.7/159.7.", "Ores"],
        ["MEDIUM", "The iron content of magnetite is about", ["72.4%", "70%", "60%", "86.6%"], "A", "167.5/231.5.", "Ores"],
        ["HARD", "The lead content of galena is about", ["86.6%", "67%", "50%", "93%"], "A", "207.2/239.3.", "Ores"],
        ["HARD", "Quartz has a Mohs hardness of", ["7", "6", "5", "8"], "A", "Scratches glass.", "Hardness"],
      ],
    },
    "Rocks and their classification": {
      lesson: [
        { id: "cls", type: "table", caption: "Rock classes", headers: ["Class", "Examples"], rows: [["Igneous: intrusive", "Granite (felsic), gabbro (mafic)"], ["Igneous: extrusive", "Rhyolite, basalt"], ["Sedimentary", "Sandstone, shale (clastic); limestone (chemical); coal (organic)"], ["Metamorphic: foliated", "Slate, schist, gneiss"], ["Metamorphic: non-foliated", "Marble (from limestone), quartzite (from sandstone)"]] },
        { id: "coal", type: "text", heading: "Coal rank", body: "Peat → lignite → sub-bituminous → bituminous → anthracite, with carbon rising and volatiles falling. Felsic rocks have > 66% silica; mafic rocks 45–52%." },
        { id: "f", type: "formula", label: "Bulk density", expression: "ρ_bulk = (1 − n)ρ_s (dry)" },
      ],
      mcqs: [
        ["EASY", "Marble is metamorphosed", ["limestone", "sandstone", "shale", "granite"], "A", "Recrystallised calcite.", "Metamorphic"],
        ["EASY", "Granite is an", ["intrusive igneous rock", "extrusive igneous rock", "sedimentary rock", "metamorphic rock"], "A", "Coarse grained.", "Igneous"],
        ["MEDIUM", "Rock with grain density 2.65 g/cm³ and porosity 10% has a dry bulk density of about", ["2.39 g/cm³", "2.65 g/cm³", "2.92 g/cm³", "2.12 g/cm³"], "A", "0.9 × 2.65.", "Density"],
        ["MEDIUM", "The highest-rank coal is", ["anthracite", "lignite", "bituminous", "peat"], "A", "Most carbon.", "Coal"],
        ["HARD", "Quartzite forms by metamorphism of", ["sandstone", "limestone", "basalt", "shale"], "A", "Quartz grains fused.", "Metamorphic"],
        ["HARD", "Basalt is", ["mafic and extrusive", "felsic and intrusive", "sedimentary", "metamorphic"], "A", "Low silica, fine grained.", "Igneous"],
      ],
    },
    "Ore genesis": {
      lesson: [
        { id: "types", type: "table", caption: "Ore-forming processes", headers: ["Process", "Examples"], rows: [["Magmatic segregation", "Chromite, PGE, Ni–Cu sulphides"], ["Hydrothermal", "Veins, porphyry copper, lead–zinc"], ["Sedimentary", "Banded iron formations, placer gold and heavy minerals"], ["Residual weathering", "Laterite, bauxite"], ["Supergene enrichment", "Secondary sulphides below the oxidised zone"], ["Metamorphic", "Graphite, some gold"]] },
        { id: "cf", type: "formula", label: "Concentration factor", expression: "CF = ore grade/average crustal abundance" },
      ],
      mcqs: [
        ["EASY", "Placer gold deposits are", ["sedimentary (mechanical concentration)", "magmatic", "metamorphic", "volcanic gas deposits"], "A", "Heavy particles in streams.", "Processes"],
        ["EASY", "Bauxite usually forms by", ["residual lateritic weathering", "magmatic segregation", "hydrothermal veins", "evaporation"], "A", "Tropical weathering.", "Processes"],
        ["MEDIUM", "Copper at 0.55% in ore against 55 ppm in the crust has a concentration factor of", ["100", "10", "1000", "55"], "A", "5500 ppm/55 ppm.", "Concentration factor"],
        ["MEDIUM", "Gold at 4 g/t against 0.004 ppm in the crust has a concentration factor of", ["1000", "100", "10 000", "4"], "A", "4/0.004.", "Concentration factor"],
        ["HARD", "Porphyry copper deposits are", ["hydrothermal, linked to intrusions", "sedimentary placers", "residual laterites", "metamorphic"], "A", "Disseminated sulphides.", "Processes"],
        ["HARD", "Supergene enrichment concentrates metals", ["just below the oxidised zone near the water table", "at great depth in magma", "in the air", "only in placers"], "A", "Leached and redeposited.", "Processes"],
      ],
    },
    "Structural geology: folds, faults and joints": {
      lesson: [
        { id: "att", type: "text", heading: "Attitude", body: "Strike is the direction of a horizontal line on a bed; dip is its maximum slope, measured perpendicular to strike. A section oblique to strike shows a smaller apparent dip." },
        { id: "str", type: "table", caption: "Structures", headers: ["Structure", "Feature"], rows: [["Anticline", "Upfold; oldest rocks in the core"], ["Syncline", "Downfold; youngest in the core"], ["Normal fault", "Hanging wall moves down (extension)"], ["Reverse/thrust fault", "Hanging wall moves up (compression; thrust is low-angle)"], ["Strike-slip fault", "Horizontal movement"], ["Joints", "Fractures without displacement"]] },
        { id: "f", type: "formula", label: "Apparent dip and thickness", expression: "tan α = tan δ sin β (β = angle between section and strike);  true thickness = w sin δ (w = outcrop width across strike, flat ground)" },
      ],
      mcqs: [
        ["EASY", "In a normal fault, the hanging wall moves", ["down relative to the footwall", "up", "sideways only", "not at all"], "A", "Extension.", "Faults"],
        ["EASY", "The oldest rocks lie in the core of", ["an anticline", "a syncline", "a joint", "a dyke"], "A", "Upfold.", "Folds"],
        ["MEDIUM", "True dip 30° seen in a section 45° from strike shows an apparent dip of about", ["22°", "30°", "15°", "38°"], "A", "tan⁻¹(0.577 × 0.707).", "Apparent dip"],
        ["MEDIUM", "A 100 m outcrop width (flat ground, across strike) of a bed dipping 30° means a true thickness of", ["50 m", "87 m", "100 m", "58 m"], "A", "100 sin 30°.", "Thickness"],
        ["HARD", "Dip direction is", ["perpendicular to strike", "parallel to strike", "always north", "vertical"], "A", "Maximum slope.", "Attitude"],
        ["HARD", "A thrust fault is", ["a low-angle reverse fault", "a steep normal fault", "a strike-slip fault", "a joint"], "A", "Compression.", "Faults"],
      ],
    },
  },

  "Mine Development": {
    "Access to deposits: shafts, inclines and adits": {
      lesson: [
        { id: "types", type: "table", caption: "Openings", headers: ["Opening", "Use"], rows: [["Vertical shaft", "Deep deposits, high hoisting capacity"], ["Incline or decline (ramp)", "Moderate depth; trackless equipment and conveyors"], ["Adit", "Horizontal entry from a hillside"]] },
        { id: "f", type: "formula", label: "Incline length", expression: "length = depth/sin θ;  gradient 1 in n ⇒ θ = tan⁻¹(1/n)" },
        { id: "note", type: "text", heading: "Choice", body: "Depth, deposit shape, production rate, ground and water conditions and capital cost decide the access. Raise boring can make shafts from a pilot hole." },
      ],
      mcqs: [
        ["EASY", "A horizontal tunnel driven into a hillside to reach a deposit is an", ["adit", "incline", "shaft", "winze"], "A", "Horizontal entry.", "Openings"],
        ["EASY", "Declines (ramps) suit", ["trackless mobile equipment", "very deep hoisting only", "placer mining", "open pits only"], "A", "Trucks and LHDs.", "Openings"],
        ["MEDIUM", "Reaching 300 m depth with a 1 in 7 incline needs a length of about", ["2120 m", "2100 m", "300 m", "1500 m"], "A", "300/sin(tan⁻¹(1/7)).", "Inclines"],
        ["MEDIUM", "A 1 km decline at 1 in 8 gains depth of about", ["124 m", "125 m", "8 m", "800 m"], "A", "1000 sin(7.13°).", "Inclines"],
        ["HARD", "Deep, high-output deposits are usually accessed by", ["vertical shafts", "adits", "ramps only", "open pits"], "A", "Short haul, high capacity.", "Choice"],
        ["HARD", "Raise boring creates a shaft by", ["reaming upward from a pilot hole", "blasting from surface only", "freezing", "trenching"], "A", "Mechanical excavation.", "Methods"],
      ],
    },
    "Underground drivages and shaft sinking": {
      lesson: [
        { id: "cycle", type: "text", heading: "Drill-and-blast cycle", body: "Drill, charge, blast, ventilate, muck, support, then repeat. Cuts open a free face: burn (parallel holes with empty relief holes), wedge (V) and drag cuts. Roadheaders and TBMs give continuous drivage in weaker rock." },
        { id: "f", type: "formula", label: "Advance and muck", expression: "advance per round = pull × hole depth;  loose volume = solid volume × swell factor" },
        { id: "shaft", type: "text", heading: "Shaft sinking", body: "Conventional drill-and-blast sinking in stable ground; ground freezing or cementation (grouting) through water-bearing strata; raise boring where access exists below." },
      ],
      mcqs: [
        ["EASY", "A burn cut uses", ["parallel holes with uncharged relief holes", "angled holes forming a V", "one central charge", "no drilling"], "A", "Parallel-hole cut.", "Cuts"],
        ["EASY", "Sinking through water-bearing sand is often done by", ["ground freezing", "dry blasting", "hydraulic mining", "caving"], "A", "Frozen ground is stable and dry.", "Shaft sinking"],
        ["MEDIUM", "3 m holes with 90% pull advance a round by", ["2.7 m", "3 m", "3.3 m", "0.9 m"], "A", "0.9 × 3.", "Advance"],
        ["MEDIUM", "Two such rounds a day for 25 days advance about", ["135 m", "150 m", "67.5 m", "270 m"], "A", "2.7 × 2 × 25.", "Advance"],
        ["HARD", "A 4 m × 3 m drift advancing 2.7 m with a swell factor of 1.5 produces loose muck of about", ["48.6 m³", "32.4 m³", "21.6 m³", "64.8 m³"], "A", "32.4 × 1.5.", "Muck"],
        ["HARD", "The usual order of a drill-and-blast cycle is", ["drill, charge, blast, ventilate, muck, support", "muck, drill, blast, charge", "support, blast, drill", "ventilate, drill, muck, blast"], "A", "Cycle.", "Cycle"],
      ],
    },
    "Drilling methods and machines": {
      lesson: [
        { id: "meth", type: "table", caption: "Drilling methods", headers: ["Method", "Suits"], rows: [["Top-hammer percussive", "Small holes, hard rock; energy lost along long rods"], ["Down-the-hole (DTH) hammer", "Larger, deeper holes in hard rock"], ["Rotary (tricone, drag bit)", "Large holes in soft to medium rock"], ["Rotary-percussive jumbos", "Underground development"]] },
        { id: "se", type: "formula", label: "Specific energy of rotary drilling (Teale)", expression: "SE = F/A + 2πNT/(A·ROP)" },
      ],
      mcqs: [
        ["EASY", "In DTH drilling, the hammer is", ["at the bottom of the hole behind the bit", "at the surface", "absent", "in the compressor"], "A", "Down the hole.", "Methods"],
        ["EASY", "Rotary drilling with tricone bits suits", ["soft to medium rock, large holes", "very small holes in hard rock", "coring only", "ice"], "A", "Crushing by cones.", "Methods"],
        ["MEDIUM", "50 holes of 3 m at 1 m/min with a two-boom jumbo take about", ["75 min", "150 min", "50 min", "300 min"], "A", "150 m/2 m per min.", "Drilling time"],
        ["MEDIUM", "100 kN thrust on a 200 mm hole gives a thrust term of about", ["3.2 MJ/m³", "32 MJ/m³", "0.5 MJ/m³", "100 MJ/m³"], "A", "10⁵/0.0314.", "Specific energy"],
        ["HARD", "Adding rotation at 1 rev/s with 5 kN·m torque and 0.01 m/s penetration gives a total SE of about", ["103 MJ/m³", "3.2 MJ/m³", "50 MJ/m³", "31 MJ/m³"], "A", "3.2 + 2π × 5000/(0.0314 × 0.01) J/m³.", "Specific energy"],
        ["HARD", "Top-hammer drilling becomes inefficient in deep holes because", ["impact energy is lost along the rod string", "the bit melts", "air cannot flow", "holes are too wide"], "A", "Rod joints absorb energy.", "Methods"],
      ],
    },
    "Explosives and initiation systems": {
      lesson: [
        { id: "types", type: "table", caption: "Explosives", headers: ["Type", "Notes"], rows: [["ANFO (94.5% AN, 5.5% FO)", "Cheap, oxygen-balanced; no water resistance"], ["Slurries and emulsions", "Water resistant, denser, pumpable"], ["Nitroglycerine dynamites", "High strength, sensitive"]] },
        { id: "init", type: "text", heading: "Initiation", body: "Plain, electric, non-electric (shock-tube) and electronic detonators (millisecond-accurate delays), detonating cord and cast boosters. Key properties: velocity of detonation, density, strength, oxygen balance (negative OB gives CO; positive gives NOx) and water resistance." },
        { id: "f", type: "formula", label: "Charge per metre of hole", expression: "kg/m = (π/4)d²ρ_e" },
      ],
      mcqs: [
        ["EASY", "A major limitation of ANFO is", ["poor water resistance", "high cost", "excess sensitivity", "low availability"], "A", "AN dissolves.", "Explosives"],
        ["EASY", "Electronic detonators offer", ["precise programmable delays", "no delays", "lower safety", "water-only initiation"], "A", "Accurate timing.", "Initiation"],
        ["MEDIUM", "Oxygen-balanced ANFO contains about", ["94.5% AN and 5.5% fuel oil", "50% AN and 50% fuel oil", "80% AN and 20% fuel oil", "99% AN and 1% fuel oil"], "A", "Standard mix.", "ANFO"],
        ["MEDIUM", "A 115 mm hole loaded with ANFO at 0.85 g/cm³ holds about", ["8.8 kg/m", "4.4 kg/m", "11 kg/m", "0.88 kg/m"], "A", "π/4 × 0.115² × 850.", "Charge"],
        ["HARD", "Too little fuel (positive oxygen balance) in an explosive produces", ["nitrogen oxides", "carbon monoxide", "only steam", "no gas"], "A", "Excess oxygen.", "Fumes"],
        ["HARD", "Too much fuel (negative oxygen balance) produces", ["carbon monoxide", "nitrogen oxides", "ozone", "chlorine"], "A", "Incomplete oxidation.", "Fumes"],
      ],
    },
    "Blast design": {
      lesson: [
        { id: "geom", type: "text", heading: "Bench blast geometry", body: "Burden B ≈ 25–40 hole diameters; spacing ≈ 1.25B; subdrill ≈ 0.3B; stemming ≈ 0.7B (it confines the gases). Delays between holes and rows control movement and vibration." },
        { id: "pf", type: "formula", label: "Powder factor and Kuz–Ram fragmentation", expression: "PF = charge/(BSH);  x₅₀ = AK^(−0.8)Q^(1/6)(115/E)^(19/30) cm  (K in kg/m³, Q in kg, E = RWS)" },
      ],
      mcqs: [
        ["EASY", "Burden is", ["the distance from a hole to the free face", "the hole depth", "the stemming length", "the delay time"], "A", "Rock each hole must break.", "Geometry"],
        ["EASY", "Stemming", ["confines explosive gases in the hole", "adds energy", "detonates the charge", "replaces the burden"], "A", "Inert collar.", "Geometry"],
        ["MEDIUM", "A 11 m hole (10 m bench + 1 m subdrill) with 2.5 m stemming at 8.83 kg/m holds about", ["75 kg", "88 kg", "97 kg", "22 kg"], "A", "8.5 × 8.83.", "Charge"],
        ["MEDIUM", "With B = 3.5 m and S = 4.4 m on that 10 m bench, the powder factor is about", ["0.49 kg/m³", "0.25 kg/m³", "0.75 kg/m³", "4.9 kg/m³"], "A", "75/154.", "Powder factor"],
        ["HARD", "Kuz–Ram with A = 7 and ANFO (E = 100) gives a mean fragment size of about", ["28 cm", "14 cm", "56 cm", "7 cm"], "A", "7 × 0.487^(−0.8) × 75^(1/6) × 1.15^0.633.", "Fragmentation"],
        ["HARD", "At 2.6 t/m³, that blast yields about", ["5.3 t of rock per kg of explosive", "2 t/kg", "0.19 t/kg", "13 t/kg"], "A", "400 t/75 kg.", "Yield"],
      ],
    },
    "Ground vibration and fly rock": {
      lesson: [
        { id: "ppv", type: "formula", label: "Peak particle velocity (square-root scaling)", expression: "PPV = K(D/√Q)^(−β)  (D in m, Q = maximum charge per delay in kg)" },
        { id: "ctrl", type: "text", heading: "Control", body: "Limit charge per delay, use proper delays and decking, and observe permissible PPV limits (DGMS limits in India depend on structure type and frequency). Air overpressure and fly rock are controlled by adequate stemming and burden and by blast mats near structures." },
        { id: "fly", type: "formula", label: "Lundborg maximum fly-rock range", expression: "L = 260 d^(2/3) m  (d in inches)" },
      ],
      mcqs: [
        ["EASY", "Ground vibration is usually assessed by", ["peak particle velocity", "explosive cost", "hole depth", "fragment size"], "A", "mm/s.", "Vibration"],
        ["EASY", "Square-root scaled distance is", ["D/√Q", "D × Q", "Q/D", "√D/Q"], "A", "Charge-weight scaling.", "Scaling"],
        ["MEDIUM", "K = 1140, β = 1.6, D = 200 m and Q = 100 kg give PPV of about", ["9.4 mm/s", "94 mm/s", "0.9 mm/s", "20 mm/s"], "A", "1140 × 20^(−1.6).", "Vibration"],
        ["MEDIUM", "Doubling the distance (same charge) changes PPV by a factor of about", ["0.33", "0.5", "0.25", "0.63"], "A", "2^(−1.6).", "Vibration"],
        ["HARD", "Keeping PPV at 5 mm/s at 200 m allows a charge per delay of about", ["45 kg", "100 kg", "25 kg", "70 kg"], "A", "(200/29.8)².", "Charge limit"],
        ["HARD", "Lundborg's formula for 4.5 in holes gives a maximum fly-rock range of about", ["710 m", "260 m", "1170 m", "71 m"], "A", "260 × 4.5^(2/3).", "Fly rock"],
      ],
    },
  },

  "Mine Surveying": {
    Tacheometry: {
      lesson: [
        { id: "stadia", type: "formula", label: "Stadia tacheometry (k = 100, additive constant 0)", expression: "horizontal: H = ks cos²θ;  vertical: V = (ks/2) sin 2θ;  RL = HI + V − h (h = mid-hair reading)" },
        { id: "use", type: "text", heading: "Use", body: "Distances and heights come from staff intercepts without chaining, which makes tacheometry quick for contouring and rough terrain. The tangential method uses two vertical angles instead." },
      ],
      mcqs: [
        ["EASY", "The usual stadia multiplying constant is", ["100", "10", "1000", "50"], "A", "Instrument design.", "Constants"],
        ["EASY", "Tacheometry is especially suited to", ["quick contouring over rough ground", "precise baselines", "underground correlation", "astronomy"], "A", "No chaining.", "Use"],
        ["MEDIUM", "s = 1.5 m at θ = 10° gives a horizontal distance of about", ["145.5 m", "150 m", "147.7 m", "26 m"], "A", "150 cos² 10°.", "Distance"],
        ["MEDIUM", "The vertical component is about", ["25.7 m", "26.0 m", "13 m", "51 m"], "A", "75 sin 20°.", "Height"],
        ["HARD", "With the instrument axis at RL 101.5 m and a mid-hair reading of 1.8 m, the staff station RL is about", ["125.4 m", "127.2 m", "123.6 m", "101.5 m"], "A", "101.5 + 25.65 − 1.8.", "Reduced level"],
        ["HARD", "With a horizontal line of sight and s = 1.5 m, the distance is", ["150 m", "145.5 m", "15 m", "100 m"], "A", "ks.", "Distance"],
      ],
    },
    "Correlation and underground surveying": {
      lesson: [
        { id: "corr", type: "text", heading: "Correlation", body: "Transferring surface bearing and coordinates underground: plumb wires in one shaft (Weisbach triangle, with a very small angle at the instrument), wires in two shafts (Weiss quadrilateral), gyro-theodolites that find true north, or magnetic methods." },
        { id: "trav", type: "formula", label: "Traverse computation", expression: "latitude = L cos θ;  departure = L sin θ;  closing error = √(ΣL² + ΣD²);  precision = 1 : (perimeter/error)" },
        { id: "err", type: "formula", label: "Wire-displacement error", expression: "angular error ≈ e/b rad (e = wire offset, b = wire spacing)" },
      ],
      mcqs: [
        ["EASY", "Correlation in mine surveying means", ["transferring surface bearing and coordinates underground", "measuring rock strength", "mapping faults only", "levelling a road"], "A", "Linking surveys.", "Correlation"],
        ["EASY", "A gyro-theodolite finds", ["true north", "magnetic north only", "elevation", "temperature"], "A", "Earth rotation.", "Instruments"],
        ["MEDIUM", "A 100 m line bearing N30°E has a latitude of about", ["86.6 m", "50 m", "100 m", "57.7 m"], "A", "100 cos 30°.", "Traverse"],
        ["MEDIUM", "Misclosures of 0.3 m and 0.4 m on a 1000 m traverse give a precision of", ["1 in 2000", "1 in 1000", "1 in 5000", "1 in 700"], "A", "1000/0.5.", "Traverse"],
        ["HARD", "A 1 mm wire displacement over a 4 m wire base causes a bearing error of about", ["52″", "5″", "4′", "1°"], "A", "0.001/4 rad.", "Wire error"],
        ["HARD", "In the Weisbach triangle, the angle at the instrument is kept", ["very small", "near 90°", "exactly 60°", "180°"], "A", "Instrument nearly in line with the wires.", "Correlation"],
      ],
    },
    "Curves and contouring": {
      lesson: [
        { id: "curve", type: "formula", label: "Simple circular curve (radius R, deflection Δ)", expression: "T = R tan(Δ/2);  L = πRΔ/180;  E = R[sec(Δ/2) − 1];  long chord = 2R sin(Δ/2)" },
        { id: "cont", type: "text", heading: "Contours", body: "Contours are lines of equal elevation at a fixed interval. They close on themselves, do not cross (except at overhangs), crowd together on steep ground, and form V's pointing upstream across valleys. Gradient = interval/horizontal spacing." },
      ],
      mcqs: [
        ["EASY", "Contour lines of different elevations", ["do not cross except at overhangs", "always cross", "are always straight", "meet at hilltops"], "A", "Single elevation each.", "Contours"],
        ["EASY", "Closely spaced contours indicate", ["steep ground", "flat ground", "water", "a road"], "A", "Rapid change in height.", "Contours"],
        ["MEDIUM", "R = 200 m and Δ = 60° give a tangent length of about", ["115.5 m", "100 m", "200 m", "173 m"], "A", "200 tan 30°.", "Curves"],
        ["MEDIUM", "The curve length is about", ["209 m", "200 m", "115 m", "628 m"], "A", "π × 200 × 60/180.", "Curves"],
        ["HARD", "The external distance is about", ["30.9 m", "26.8 m", "15.5 m", "50 m"], "A", "200(sec 30° − 1).", "Curves"],
        ["HARD", "A 2 m contour interval with 10 mm spacing on a 1:5000 map gives a gradient of", ["1 in 25", "1 in 50", "1 in 5", "1 in 250"], "A", "50 m/2 m.", "Gradient"],
      ],
    },
    "Remote sensing and astronomical surveying": {
      lesson: [
        { id: "rs", type: "text", heading: "Remote sensing", body: "Passive sensors record reflected or emitted radiation; active sensors (radar, LiDAR) send their own. Resolution is spatial (pixel size), spectral (bands), radiometric (bits: 2ⁿ levels) and temporal (revisit time). Vegetation shows as high NDVI." },
        { id: "ndvi", type: "formula", label: "Vegetation index", expression: "NDVI = (NIR − Red)/(NIR + Red)" },
        { id: "astro", type: "text", heading: "Astronomical surveying", body: "Star or sun observations fix true azimuth, latitude and time. The altitude of Polaris approximately equals the observer's latitude." },
      ],
      mcqs: [
        ["EASY", "LiDAR is an", ["active sensor", "passive sensor", "astronomical instrument", "levelling staff"], "A", "Emits laser pulses.", "Sensors"],
        ["EASY", "The altitude of Polaris approximately equals the observer's", ["latitude", "longitude", "elevation", "azimuth"], "A", "Celestial pole.", "Astronomy"],
        ["MEDIUM", "NIR = 0.5 and red = 0.1 give an NDVI of about", ["0.67", "0.4", "0.83", "5"], "A", "0.4/0.6.", "NDVI"],
        ["MEDIUM", "A 1 km² area imaged with 30 m pixels covers about", ["1111 pixels", "33 pixels", "900 pixels", "11 111 pixels"], "A", "10⁶/900.", "Resolution"],
        ["HARD", "An 11-bit sensor records", ["2048 grey levels", "1024 levels", "11 levels", "256 levels"], "A", "2¹¹.", "Radiometric"],
        ["HARD", "Temporal resolution refers to", ["the revisit interval", "pixel size", "number of bands", "bit depth"], "A", "How often.", "Resolution"],
      ],
    },
  },

  "Rock Mechanics": {
    "Geotechnical properties of rocks": {
      lesson: [
        { id: "props", type: "text", heading: "Properties", body: "Uniaxial compressive strength (UCS), tensile strength (Brazilian test), Young's modulus and Poisson's ratio, density and porosity, slake durability, Schmidt rebound and triaxial strength. UCS is typically 10–20 times the tensile strength." },
        { id: "f", type: "formula", label: "Index tests", expression: "Brazilian: σ_t = 2P/(πDt);  point load: I_s = P/D_e², UCS ≈ 24 I_s(50);  UCS = P/A" },
      ],
      mcqs: [
        ["EASY", "The Brazilian test measures", ["indirect tensile strength", "shear strength", "permeability", "hardness"], "A", "Disc in diametral compression.", "Tests"],
        ["EASY", "UCS is roughly related to the point load index by", ["UCS ≈ 24 I_s(50)", "UCS = I_s", "UCS ≈ 2 I_s", "UCS ≈ 240 I_s"], "A", "Empirical factor.", "Tests"],
        ["MEDIUM", "A 54 mm disc, 27 mm thick, failing at 20 kN has a tensile strength of about", ["8.7 MPa", "17.5 MPa", "4.4 MPa", "87 MPa"], "A", "40 000/(π × 54 × 27).", "Brazilian"],
        ["MEDIUM", "A 54 mm core failing at 200 kN in uniaxial compression has UCS of about", ["87 MPa", "68 MPa", "175 MPa", "44 MPa"], "A", "200 000/2290.", "UCS"],
        ["HARD", "A point load of 5 kN on 50 mm core (I_s = 2 MPa) suggests a UCS of about", ["48 MPa", "24 MPa", "100 MPa", "2 MPa"], "A", "24 × 2.", "Point load"],
        ["HARD", "The ratio of UCS to tensile strength for most rocks is about", ["10–20", "1–2", "100–200", "0.1"], "A", "Rocks are weak in tension.", "Properties"],
      ],
    },
    "Rock mass classification: RQD, RMR and Q": {
      lesson: [
        { id: "rqd", type: "formula", label: "Rock quality designation", expression: "RQD = Σ(core pieces ≥ 10 cm)/run length × 100;  Priest–Hudson: RQD = 100e^(−0.1λ)(0.1λ + 1)" },
        { id: "rmr", type: "text", heading: "RMR and Q", body: "RMR (Bieniawski) sums ratings for strength, RQD, joint spacing, joint condition and groundwater, adjusted for orientation (61–80 good, 81–100 very good). Q = (RQD/J_n)(J_r/J_a)(J_w/SRF) (Barton). They are related approximately by RMR ≈ 9 ln Q + 44 and guide support and stand-up time." },
      ],
      mcqs: [
        ["EASY", "RQD counts core pieces at least", ["10 cm long", "1 cm long", "1 m long", "5 cm long"], "A", "Definition.", "RQD"],
        ["EASY", "An RMR of 61–80 classifies rock as", ["good", "very poor", "poor", "very good"], "A", "Class II.", "RMR"],
        ["MEDIUM", "Pieces of 25, 15, 30 and 20 cm (all ≥ 10 cm) in a 150 cm run give RQD of", ["60%", "90%", "40%", "67%"], "A", "90/150.", "RQD"],
        ["MEDIUM", "RQD 60, J_n 9, J_r 1.5, J_a 1, J_w 1 and SRF 1 give Q of", ["10", "6.7", "1.5", "60"], "A", "(60/9)(1.5).", "Q"],
        ["HARD", "That Q corresponds to RMR of about", ["65", "54", "44", "75"], "A", "9 ln 10 + 44.", "Correlation"],
        ["HARD", "With 10 joints per metre, Priest–Hudson gives RQD of about", ["74%", "37%", "90%", "100%"], "A", "100e⁻¹ × 2.", "RQD"],
      ],
    },
    "In-situ stress measurement and instrumentation": {
      lesson: [
        { id: "str", type: "formula", label: "Virgin stresses", expression: "σ_v = γH (≈ 0.027 MPa/m);  σ_h = kσ_v;  Hoek–Brown bounds: 100/z + 0.3 ≤ k ≤ 1500/z + 0.5" },
        { id: "meth", type: "table", caption: "Measurement methods", headers: ["Method", "Principle"], rows: [["Overcoring", "Strain relief of a cell when the core is cut free"], ["Hydraulic fracturing", "Shut-in pressure ≈ σ_h,min; breakdown P_b = 3σ_h − σ_H + T − p₀"], ["Flatjack", "Pressure to restore a slot's closure"]] },
        { id: "inst", type: "text", heading: "Instruments", body: "Extensometers, convergence meters, stress cells, load cells on bolts and props, and piezometers monitor how openings behave." },
      ],
      mcqs: [
        ["EASY", "Overcoring measures stress by", ["strain relief", "hydraulic pressure", "seismic velocity", "weighing core"], "A", "Release strains.", "Methods"],
        ["EASY", "In a hydraulic fracturing test, the shut-in pressure approximates", ["the minimum horizontal stress", "the vertical stress", "tensile strength", "pore pressure"], "A", "Fracture closure.", "Methods"],
        ["MEDIUM", "At 500 m with γ = 27 kN/m³, the vertical stress is", ["13.5 MPa", "5 MPa", "27 MPa", "135 MPa"], "A", "0.027 × 500.", "Stresses"],
        ["MEDIUM", "With k = 1.5, the horizontal stress is about", ["20.3 MPa", "9 MPa", "13.5 MPa", "40.5 MPa"], "A", "1.5 × 13.5.", "Stresses"],
        ["HARD", "σ_h = 10, σ_H = 15, T = 5 and p₀ = 2 MPa give a breakdown pressure of", ["18 MPa", "28 MPa", "8 MPa", "23 MPa"], "A", "30 − 15 + 5 − 2.", "Hydrofracturing"],
        ["HARD", "Hoek–Brown bounds at 500 m put k between about", ["0.5 and 3.5", "0.1 and 0.5", "3 and 10", "1 and 1"], "A", "100/500 + 0.3 to 1500/500 + 0.5.", "Stress ratio"],
      ],
    },
    "Rock failure criteria": {
      lesson: [
        { id: "mc", type: "formula", label: "Mohr–Coulomb", expression: "τ = c + σ tan φ;  σ₁ = σ_c + σ₃ tan²(45° + φ/2);  σ_c = 2c cos φ/(1 − sin φ)" },
        { id: "hb", type: "formula", label: "Hoek–Brown", expression: "σ₁ = σ₃ + σ_ci(m_b σ₃/σ_ci + s)^a  (intact rock: s = 1, a = 0.5)" },
        { id: "note", type: "text", heading: "Notes", body: "Mohr–Coulomb gives a linear envelope; Hoek–Brown is curved and suits rock masses via GSI. The shear failure plane makes 45° + φ/2 with the major principal plane. Griffith theory explains tensile failure from flaws." },
      ],
      mcqs: [
        ["EASY", "The Mohr–Coulomb envelope is", ["linear in τ–σ space", "curved", "vertical", "circular"], "A", "c + σ tan φ.", "Criteria"],
        ["EASY", "The Hoek–Brown criterion is", ["non-linear", "linear", "only for soils", "a stress measurement method"], "A", "Power law.", "Criteria"],
        ["MEDIUM", "c = 10 MPa and φ = 30° give a uniaxial compressive strength of about", ["34.6 MPa", "20 MPa", "17.3 MPa", "60 MPa"], "A", "2 × 10 × 0.866/0.5.", "Mohr–Coulomb"],
        ["MEDIUM", "At σ₃ = 5 MPa, the strength σ₁ is about", ["49.6 MPa", "39.6 MPa", "44.6 MPa", "34.6 MPa"], "A", "34.6 + 5 × 3.", "Mohr–Coulomb"],
        ["HARD", "Intact rock with σ_ci = 100 MPa and m_i = 10 at σ₃ = 10 MPa reaches σ₁ of about", ["151 MPa", "110 MPa", "200 MPa", "141 MPa"], "A", "10 + 100√2.", "Hoek–Brown"],
        ["HARD", "With φ = 30°, the failure plane makes with the major principal plane an angle of", ["60°", "30°", "45°", "75°"], "A", "45° + φ/2.", "Failure plane"],
      ],
    },
    "Stresses around mine openings": {
      lesson: [
        { id: "kirsch", type: "formula", label: "Circular opening (Kirsch), boundary tangential stress", expression: "sidewall: σ_θ = (3 − k)σ_v;  roof and floor: σ_θ = (3k − 1)σ_v;  k = σ_h/σ_v" },
        { id: "ell", type: "formula", label: "Elliptical opening", expression: "σ at end of axis = σ(1 + 2a/b)  (a along the stress-concentrating direction)" },
        { id: "note", type: "text", heading: "Notes", body: "With k = 1 the boundary stress is 2σ everywhere; with k < 1/3 the roof goes into tension. Disturbance dies away within about three radii." },
      ],
      mcqs: [
        ["EASY", "With equal field stresses (k = 1), the boundary tangential stress around a circular hole is", ["2σ everywhere", "σ", "3σ in the roof only", "zero"], "A", "Kirsch.", "Kirsch"],
        ["EASY", "Stress disturbance around an opening becomes small beyond about", ["three radii", "one-tenth of a radius", "100 radii", "the surface"], "A", "Rapid decay.", "Zone of influence"],
        ["MEDIUM", "σ_v = 10 MPa and k = 0.5 give a sidewall stress of", ["25 MPa", "20 MPa", "5 MPa", "30 MPa"], "A", "(3 − 0.5) × 10.", "Kirsch"],
        ["MEDIUM", "The roof stress is", ["5 MPa", "25 MPa", "−5 MPa", "10 MPa"], "A", "(1.5 − 1) × 10.", "Kirsch"],
        ["HARD", "With k = 0.2, the roof stress is", ["−4 MPa (tension)", "4 MPa", "28 MPa", "0"], "A", "(0.6 − 1) × 10.", "Kirsch"],
        ["HARD", "An ellipse with a/b = 2 concentrates stress at the end of its axis by a factor of", ["5", "3", "2", "4"], "A", "1 + 2 × 2.", "Ellipse"],
      ],
    },
    Subsidence: {
      lesson: [
        { id: "trough", type: "text", heading: "Subsidence trough", body: "Extraction lets the overburden sag into a trough that extends beyond the panel edge by the angle of draw. When the panel is wider than the critical width the full subsidence develops; narrower (subcritical) panels subside less. Ground tilt and strain damage surface structures." },
        { id: "f", type: "formula", label: "Estimates", expression: "S_max = a·m (a ≈ 0.6–0.9);  radius of influence r = H tan(angle of draw);  critical width ≈ 2r;  maximum tilt ≈ S_max/r" },
      ],
      mcqs: [
        ["EASY", "The angle of draw defines", ["how far subsidence extends beyond the panel edge", "the seam dip", "the blast angle", "the shaft slope"], "A", "Trough limit.", "Trough"],
        ["EASY", "A panel narrower than the critical width gives", ["less than maximum subsidence", "maximum subsidence", "no subsidence ever", "uplift"], "A", "Subcritical.", "Trough"],
        ["MEDIUM", "Extracting 3 m with a subsidence factor of 0.8 gives maximum subsidence of", ["2.4 m", "3 m", "0.8 m", "3.75 m"], "A", "0.8 × 3.", "Magnitude"],
        ["MEDIUM", "At 300 m depth with a 35° angle of draw, the radius of influence is about", ["210 m", "300 m", "172 m", "428 m"], "A", "300 tan 35°.", "Influence"],
        ["HARD", "The maximum tilt is then about", ["11 mm/m", "1.1 mm/m", "24 mm/m", "8 mm/m"], "A", "2.4/210.", "Tilt"],
        ["HARD", "The critical width is about", ["420 m", "210 m", "300 m", "600 m"], "A", "2r.", "Critical width"],
      ],
    },
    "Open-pit slope and dump stability": {
      lesson: [
        { id: "modes", type: "table", caption: "Failure modes", headers: ["Mode", "Condition"], rows: [["Plane", "Discontinuity daylights (ψ_p < ψ_f) and ψ_p > φ"], ["Wedge", "Two intersecting joints daylight"], ["Toppling", "Steep joints dipping into the face"], ["Circular", "Weak, heavily jointed rock, soil, dumps"]] },
        { id: "fs", type: "formula", label: "Factor of safety", expression: "infinite dry slope: FS = tan φ/tan β;  plane failure: FS = [cA + (W cos ψ − U) tan φ]/(W sin ψ)" },
        { id: "dump", type: "text", heading: "Dumps", body: "Waste dumps of loose rock stand near the angle of repose (≈ 37°). Water pressure, weak foundations and blasting reduce stability; slope radar and prisms monitor movement." },
      ],
      mcqs: [
        ["EASY", "Toppling failure occurs with", ["steep joints dipping into the face", "a single daylighting plane", "circular slip in soil", "no joints"], "A", "Columns rotate.", "Modes"],
        ["EASY", "Water pressure in a slope", ["reduces the factor of safety", "raises it", "has no effect", "makes it infinite"], "A", "Lowers effective normal stress.", "Water"],
        ["MEDIUM", "A dry cohesionless slope at 30° with φ = 35° has FS of about", ["1.21", "0.82", "1.17", "1.0"], "A", "0.700/0.577.", "Infinite slope"],
        ["MEDIUM", "W = 1000 kN/m on a 35° plane with c = 10 kPa over 20 m² and φ = 30° gives FS of about", ["1.17", "1.0", "1.32", "0.82"], "A", "(200 + 819 × 0.577)/574.", "Plane failure"],
        ["HARD", "Adding a water force U = 200 kN/m drops it to about", ["0.97", "1.17", "0.75", "1.05"], "A", "(200 + 619 × 0.577)/574.", "Plane failure"],
        ["HARD", "Plane failure needs the sliding plane to", ["daylight in the face and dip more steeply than φ", "dip into the slope", "be vertical", "dip less than φ"], "A", "Kinematic test.", "Kinematics"],
      ],
    },
  },

  "Ground Control": {
    "Pillar design": {
      lesson: [
        { id: "trib", type: "formula", label: "Tributary-area stress (square pillars)", expression: "σ_p = σ_v(w + B)²/w²;  extraction ratio e = 1 − [w/(w + B)]²" },
        { id: "str", type: "formula", label: "Pillar strength (Salamon–Munro, coal)", expression: "σ_s = 7.176 h^(−0.66) w^(0.46) MPa (h, w in m);  FS = σ_s/σ_p" },
        { id: "note", type: "text", heading: "Design", body: "Wider pillars (higher w/h) are stronger. Typical FS for long-term bord-and-pillar workings is 1.5–2; Indian practice also uses the CMRI–ISM formula." },
      ],
      mcqs: [
        ["EASY", "Tributary-area theory assumes each pillar carries", ["the overburden above itself and its share of the openings", "only its own weight", "no load", "the whole panel"], "A", "Area-based loading.", "Stress"],
        ["EASY", "Raising the width-to-height ratio of a pillar", ["increases its strength", "decreases its strength", "has no effect", "makes it unstable"], "A", "Confined core.", "Strength"],
        ["MEDIUM", "At 300 m (σ_v = 7.5 MPa) with 20 m pillars and 5 m roadways, pillar stress is about", ["11.7 MPa", "9.4 MPa", "7.5 MPa", "15 MPa"], "A", "7.5 × (25/20)².", "Stress"],
        ["MEDIUM", "The extraction ratio is", ["0.36", "0.64", "0.2", "0.25"], "A", "1 − 0.64.", "Extraction"],
        ["HARD", "Salamon–Munro gives a 3 m high, 20 m wide coal pillar a strength of about", ["13.8 MPa", "7.2 MPa", "20 MPa", "4.8 MPa"], "A", "7.176 × 3^(−0.66) × 20^0.46.", "Strength"],
        ["HARD", "Its factor of safety is about", ["1.18", "1.84", "0.85", "1.5"], "A", "13.8/11.7.", "Factor of safety"],
      ],
    },
    "Support systems: roof bolts, props and steel arches": {
      lesson: [
        { id: "types", type: "table", caption: "Supports", headers: ["Support", "Action"], rows: [["Mechanical and resin-grouted bolts", "Suspension, beam building, keying"], ["Cable bolts", "Deep anchorage in large spans"], ["Props and chocks", "Passive roof support in coal"], ["Steel arches", "Roadways in weak or squeezing ground"], ["Shotcrete and mesh", "Surface retention"]] },
        { id: "susp", type: "formula", label: "Suspension design", expression: "load per bolt = γ h s₁ s₂;  FS = bolt capacity/load;  bolt length ≥ loose thickness + anchorage (rule of thumb ≈ span/3)" },
      ],
      mcqs: [
        ["EASY", "In the suspension mechanism, bolts", ["hang a weak layer from stronger rock above", "push the floor down", "heat the roof", "replace pillars"], "A", "Anchored above.", "Mechanisms"],
        ["EASY", "Shotcrete is", ["sprayed concrete for surface support", "a type of explosive", "a roof bolt", "a timber prop"], "A", "Sprayed lining.", "Supports"],
        ["MEDIUM", "A 1 m loose layer (γ = 25 kN/m³) with bolts at 1.2 m × 1.2 m loads each bolt with", ["36 kN", "30 kN", "25 kN", "72 kN"], "A", "25 × 1 × 1.44.", "Suspension"],
        ["MEDIUM", "With 100 kN bolts, the factor of safety is about", ["2.8", "1.4", "4", "0.36"], "A", "100/36.", "Suspension"],
        ["HARD", "By the span/3 rule, a 6 m wide opening needs bolts about", ["2 m long", "6 m long", "1 m long", "3 m long"], "A", "6/3.", "Bolt length"],
        ["HARD", "Full-column resin bolts differ from point-anchored mechanical bolts in that they", ["bond along their whole length", "need no drilling", "cannot carry load", "work only in coal"], "A", "Continuous coupling.", "Bolts"],
      ],
    },
    "Mine filling": {
      lesson: [
        { id: "types", type: "table", caption: "Fill types", headers: ["Fill", "Feature"], rows: [["Hydraulic sand stowing", "Sand slurry piped in; water drains"], ["Cemented hydraulic fill", "Adds a few percent cement"], ["Paste fill", "High-solids tailings with cement; little drainage"], ["Rock fill (cemented or not)", "Waste rock from development"]] },
        { id: "use", type: "text", heading: "Purposes", body: "Support pillars and walls, allow pillar extraction, reduce subsidence, dispose of tailings and waste, and help control fires." },
        { id: "f", type: "formula", label: "Quantities", expression: "fill mass = void volume × placed density;  time = mass/rate" },
      ],
      mcqs: [
        ["EASY", "Hydraulic sand stowing places fill as", ["a sand–water slurry through pipes", "dry blocks", "timber cribs", "concrete arches"], "A", "Hydraulic transport.", "Types"],
        ["EASY", "Filling voids helps to", ["reduce surface subsidence", "increase subsidence", "raise methane", "weaken pillars"], "A", "Supports overburden.", "Purposes"],
        ["MEDIUM", "A 10 000 m³ void at a placed density of 1.6 t/m³ needs fill of", ["16 000 t", "6250 t", "10 000 t", "1600 t"], "A", "10 000 × 1.6.", "Quantities"],
        ["MEDIUM", "At 5% cement, that fill needs cement of", ["800 t", "500 t", "80 t", "1600 t"], "A", "0.05 × 16 000.", "Quantities"],
        ["HARD", "At 200 t/h, placing it takes", ["80 h", "50 h", "160 h", "8 h"], "A", "16 000/200.", "Quantities"],
        ["HARD", "Paste fill differs from hydraulic fill mainly by", ["its high solids content and little drainage", "using no tailings", "being dry rock", "needing no pipes"], "A", "Non-segregating.", "Types"],
      ],
    },
    "Strata control and powered supports": {
      lesson: [
        { id: "beh", type: "text", heading: "Longwall strata behaviour", body: "The immediate roof caves into the goaf behind the supports; the stiffer main roof spans and breaks periodically (periodic weighting), loading the face. Powered supports (chocks, shields) have a setting load and a yield load and advance with the face." },
        { id: "f", type: "formula", label: "Caving height and support demand", expression: "caving height h_c = m/(K − 1) (K = bulking factor);  load density ≈ γh_c" },
      ],
      mcqs: [
        ["EASY", "Periodic weighting on a longwall face is caused by", ["breaking of the main roof", "rain", "ventilation changes", "blasting"], "A", "Cyclic loading.", "Strata behaviour"],
        ["EASY", "Modern longwall faces use", ["shield powered supports", "timber props only", "no supports", "steel arches only"], "A", "Hydraulic shields.", "Supports"],
        ["MEDIUM", "A 3 m seam with a bulking factor of 1.3 caves to a height of about", ["10 m", "3.9 m", "2.3 m", "13 m"], "A", "3/0.3.", "Caving height"],
        ["MEDIUM", "With γ = 25 kN/m³, the load density from that block is about", ["250 kN/m²", "75 kN/m²", "325 kN/m²", "25 kN/m²"], "A", "25 × 10.", "Support demand"],
        ["HARD", "A 6000 kN shield covering 1.75 m × 5 m supplies about", ["686 kN/m²", "1200 kN/m²", "343 kN/m²", "6000 kN/m²"], "A", "6000/8.75.", "Support capacity"],
        ["HARD", "Its factor of safety against that load is about", ["2.7", "1.0", "5.5", "0.36"], "A", "686/250.", "Support capacity"],
      ],
    },
  },
};
