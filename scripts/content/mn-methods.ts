// MN · Mining Methods and Mining Machinery topics not shared with other branches: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const MN_METHODS: Record<string, Record<string, TopicContent>> = {
  "Surface Mining": {
    "Surface mine layout and haul roads": {
      lesson: [
        { id: "layout", type: "text", heading: "Pit layout", body: "Benches (height, width, face angle) step down to an overall pit slope. The stripping ratio (waste per unit ore) rises with depth until it reaches the break-even stripping ratio, which sets the pit limit." },
        { id: "f", type: "formula", label: "Key relations", expression: "SR = waste/ore;  BESR = (value − ore mining and processing cost)/waste removal cost;  two-lane haul road width ≈ 3.5 × truck width;  superelevation e = v²/(127R) − f (v in km/h, R in m)" },
        { id: "road", type: "text", heading: "Haul roads", body: "Ramps are usually kept at 8–10% grade. Truck rimpull must overcome grade resistance plus rolling resistance: effective grade = grade + rolling resistance (%)." },
      ],
      mcqs: [
        ["EASY", "The stripping ratio is", ["waste removed per unit of ore", "ore per unit waste", "bench height/width", "haul distance/speed"], "A", "Definition.", "Stripping ratio"],
        ["EASY", "A two-lane haul road is typically about how many truck widths wide?", ["3.5", "1", "2", "6"], "A", "Rule of thumb.", "Haul roads"],
        ["MEDIUM", "Ore worth $60/t, costing $20/t to mine and process, with waste removal at $4/t gives a break-even stripping ratio of", ["10 t/t", "15 t/t", "5 t/t", "20 t/t"], "A", "(60 − 20)/4.", "Pit limits"],
        ["MEDIUM", "Trucks 6 m wide need a two-lane road of about", ["21 m", "12 m", "30 m", "18 m"], "A", "3.5 × 6.", "Haul roads"],
        ["HARD", "A 300 t truck on an 8% grade with 2% rolling resistance needs a rimpull of about", ["294 kN", "235 kN", "59 kN", "2940 kN"], "A", "0.10 × 300 t × 9.81.", "Rimpull"],
        ["HARD", "At 40 km/h on a 100 m radius with side friction 0.1, the superelevation is about", ["2.6%", "12.6%", "10%", "0"], "A", "1600/12 700 − 0.1.", "Superelevation"],
      ],
    },
    "Loading and transport equipment": {
      lesson: [
        { id: "eq", type: "table", caption: "Equipment", headers: ["Machine", "Role"], rows: [["Rope and hydraulic shovels", "Bench loading into trucks"], ["Dragline", "Walks, digs and casts overburden directly to spoil"], ["Front-end loader", "Mobile loading, stockpiles"], ["Dumpers (rear-dump trucks)", "Haulage"]] },
        { id: "match", type: "formula", label: "Truck–shovel matching", expression: "passes = truck payload/bucket payload;  trucks per shovel ≈ truck cycle/loading time;  match factor = N × loading time/truck cycle" },
        { id: "out", type: "formula", label: "Shovel output", expression: "t/h = bucket capacity × fill factor × loose density × cycles per hour × efficiency" },
      ],
      mcqs: [
        ["EASY", "A dragline is mainly used to", ["remove overburden and cast it to spoil", "load trucks in narrow benches only", "drill holes", "haul ore on roads"], "A", "Side casting.", "Equipment"],
        ["EASY", "A front-end loader is valued for its", ["mobility", "very large reach", "underground use only", "casting ability"], "A", "Wheeled.", "Equipment"],
        ["MEDIUM", "A 20 m³ bucket (fill 0.9, loose density 1.8 t/m³) loading a 200 t truck needs about", ["6 passes", "11 passes", "4 passes", "10 passes"], "A", "200/32.4.", "Matching"],
        ["MEDIUM", "With a 3 min load time and a 25 min truck cycle, each shovel needs about", ["8–9 trucks", "3 trucks", "25 trucks", "5 trucks"], "A", "25/3.", "Matching"],
        ["HARD", "At 30 s cycles and 83% efficiency, that shovel delivers about", ["3230 t/h", "3890 t/h", "1940 t/h", "540 t/h"], "A", "32.4 × 120 × 0.83.", "Output"],
        ["HARD", "Nine trucks on that shovel give a match factor of about", ["1.08", "0.93", "3", "0.33"], "A", "9 × 3/25.", "Matching"],
      ],
    },
    "Continuous surface mining and highwall mining": {
      lesson: [
        { id: "cont", type: "text", heading: "Continuous systems", body: "Bucket-wheel excavators with conveyors dig soft overburden and lignite. Surface miners cut and load coal or soft rock with a drum, needing no drilling or blasting and giving selective mining. In-pit crushing and conveying (IPCC) replaces long truck hauls." },
        { id: "hw", type: "text", heading: "Highwall mining", body: "A remote-controlled cutter drives parallel entries into the exposed highwall from the pit floor, leaving web pillars, to recover coal beyond the economic pit limit. Auger mining is a simpler form." },
        { id: "f", type: "formula", label: "Output estimates", expression: "surface miner: t/min = depth × width × speed × density;  BWE: m³/h = 60 × discharges/min × bucket volume × fill;  highwall recovery ≈ entry width/(entry + web width)" },
      ],
      mcqs: [
        ["EASY", "A surface miner removes the need for", ["drilling and blasting", "conveyors", "trucks entirely", "power"], "A", "Cutting drum.", "Surface miner"],
        ["EASY", "Bucket-wheel excavators suit", ["soft overburden and lignite", "very hard rock", "underground stopes", "placer dredging only"], "A", "Continuous digging.", "BWE"],
        ["MEDIUM", "A surface miner cutting 0.3 m deep, 3.8 m wide at 10 m/min in coal of 1.4 t/m³ produces about", ["960 t/h", "16 t/h", "160 t/h", "9600 t/h"], "A", "15.96 t/min.", "Output"],
        ["MEDIUM", "A BWE with 30 discharges/min of 1.5 m³ buckets at 0.8 fill digs about", ["2160 m³/h", "36 m³/h", "2700 m³/h", "1080 m³/h"], "A", "60 × 30 × 1.2.", "Output"],
        ["HARD", "Highwall entries 3.5 m wide separated by 3 m web pillars recover about", ["54% of the seam", "46%", "86%", "35%"], "A", "3.5/6.5.", "Highwall"],
        ["HARD", "In-pit crushing and conveying mainly cuts", ["truck haulage cost", "blasting cost", "drilling cost", "reclamation cost"], "A", "Conveyors replace trucks.", "IPCC"],
      ],
    },
  },

  "Underground Coal Mining": {
    "Bord and pillar mining": {
      lesson: [
        { id: "method", type: "text", heading: "Method", body: "Galleries (bords) are driven in a grid, leaving pillars, during development; pillars are later extracted (depillaring) with caving or stowing. Panels isolate areas for ventilation, fire and roof control. Indian regulations limit gallery width (about 4.8 m) and height (about 3 m) in development. Mechanisation uses SDLs, LHDs and continuous miners." },
        { id: "f", type: "formula", label: "Extraction", expression: "development extraction e = 1 − (pillar area)/(centre-to-centre area);  overall = e + (1 − e) × depillaring recovery" },
      ],
      mcqs: [
        ["EASY", "Bord and pillar mining works in two stages:", ["development and depillaring", "caving and stowing only", "drilling and hoisting", "longwall and shortwall"], "A", "Grid then pillar extraction.", "Method"],
        ["EASY", "A machine widely used for mechanised bord and pillar development is the", ["continuous miner", "dragline", "bucket-wheel excavator", "shearer"], "A", "Cuts and loads.", "Mechanisation"],
        ["MEDIUM", "Pillars on 30 m × 30 m centres with 4.8 m galleries give a development extraction of about", ["29%", "16%", "71%", "48%"], "A", "1 − (25.2/30)².", "Extraction"],
        ["MEDIUM", "Recovering 80% of the pillar coal brings overall recovery to about", ["86%", "80%", "29%", "94%"], "A", "0.294 + 0.706 × 0.8.", "Extraction"],
        ["HARD", "In Indian coal mines, development gallery width is limited to about", ["4.8 m", "10 m", "2 m", "7 m"], "A", "Regulation.", "Regulations"],
        ["HARD", "The panel system mainly helps", ["isolate areas for fire, ventilation and roof control", "raise gallery width", "remove pillars faster", "avoid all stowing"], "A", "Compartments.", "Method"],
      ],
    },
    "Longwall mining": {
      lesson: [
        { id: "method", type: "text", heading: "Method", body: "A long face (200–400 m) is mined between two gate roads by a shearer (or plough) that loads onto an armoured face conveyor, under powered supports that advance behind it while the roof caves. Retreating longwalls drive the gates first and mine back towards the mains, so no gate roads need maintaining behind the face." },
        { id: "f", type: "formula", label: "Output", expression: "t per cut = web depth × face length × seam height × density;  face advance/day = web × cuts per day" },
      ],
      mcqs: [
        ["EASY", "In retreating longwall mining, gate roads are", ["driven before the face is mined", "built behind the advancing face", "not needed", "stowed solid"], "A", "Developed in advance.", "Method"],
        ["EASY", "Coal cut by the shearer is carried along the face by the", ["armoured face conveyor", "skip", "dragline", "LHD"], "A", "AFC.", "Equipment"],
        ["MEDIUM", "A 0.8 m web on a 250 m face in a 3 m seam (1.4 t/m³) yields per cut about", ["840 t", "600 t", "1050 t", "84 t"], "A", "0.8 × 250 × 3 × 1.4.", "Output"],
        ["MEDIUM", "Twelve cuts a day produce about", ["10 080 t/day", "8400 t/day", "840 t/day", "12 000 t/day"], "A", "12 × 840.", "Output"],
        ["HARD", "At that rate, a 2000 m panel takes about", ["208 days", "167 days", "2000 days", "100 days"], "A", "2000/9.6 m per day.", "Panel life"],
        ["HARD", "A key advantage of retreating over advancing longwalls is", ["no gate-road maintenance behind the face", "lower recovery", "no supports needed", "manual loading"], "A", "Roads ahead of the face.", "Method"],
      ],
    },
    "Thick seam mining": {
      lesson: [
        { id: "methods", type: "table", caption: "Methods for thick seams", headers: ["Method", "Idea"], rows: [["Multi-slice working", "Several slices, with stowing or caving between them"], ["Longwall top coal caving (LTCC)", "Cut the bottom section; top coal caves behind supports and is drawn"], ["Blasting gallery method", "Indian method: blast and draw a thick pillar under caving"], ["Sublevel caving in coal", "Draw from sublevels"]] },
        { id: "f", type: "formula", label: "LTCC", expression: "caving ratio = top-coal height/cutting height;  recovery = (cut + top coal × draw recovery)/seam thickness" },
        { id: "risk", type: "callout", variant: "note", body: "Coal left in the goaf by thick-seam caving methods raises the risk of spontaneous heating." },
      ],
      mcqs: [
        ["EASY", "Longwall top coal caving", ["recovers top coal that caves behind the supports", "mines only the bottom 1 m", "uses no supports", "is a surface method"], "A", "LTCC.", "Methods"],
        ["EASY", "The blasting gallery method was developed for thick seams in", ["India", "Australia", "the USA", "Germany"], "A", "Indian practice.", "Methods"],
        ["MEDIUM", "A 9 m seam cut 3 m high with 6 m of top coal has a caving ratio of", ["2", "3", "0.5", "1.5"], "A", "6/3.", "LTCC"],
        ["MEDIUM", "Working the same 9 m seam in 3 m slices needs", ["3 slices", "2 slices", "9 slices", "4 slices"], "A", "9/3.", "Slicing"],
        ["HARD", "With 70% top-coal recovery, overall recovery is about", ["80%", "70%", "67%", "90%"], "A", "(3 + 4.2)/9.", "LTCC"],
        ["HARD", "A major hazard of caving methods in thick seams is", ["spontaneous heating of coal left behind", "flooding from above always", "low output", "too much stowing"], "A", "Oxidation.", "Hazards"],
      ],
    },
  },

  "Underground Metal Mining": {
    "Open stoping methods": {
      lesson: [
        { id: "methods", type: "table", caption: "Open (naturally supported) methods", headers: ["Method", "Suits"], rows: [["Room and pillar, stope and pillar", "Flat or gently dipping, competent ore"], ["Shrinkage stoping", "Steep, narrow, competent veins; broken ore is the working floor"], ["Sublevel (longhole) stoping", "Steep, competent ore and walls"], ["Vertical crater retreat (VCR/VRM)", "Large holes with spherical charges, blasting horizontal slices upward"]] },
        { id: "f", type: "formula", label: "Shrinkage draw", expression: "fraction drawn during mining = swell/(1 + swell)" },
        { id: "note", type: "text", heading: "Requirements", body: "Competent ore and walls; for gravity flow, the dip must exceed the angle of repose (about 50° or more)." },
      ],
      mcqs: [
        ["EASY", "Open stoping methods need", ["competent ore and wall rock", "very weak walls", "backfill support", "caving ore"], "A", "Self-supporting.", "Requirements"],
        ["EASY", "In shrinkage stoping, miners work on", ["broken ore", "timber sets", "fill", "a cage"], "A", "Ore as floor.", "Shrinkage"],
        ["MEDIUM", "With 50% swell, the fraction of broken ore drawn while the stope advances is about", ["33%", "50%", "67%", "100%"], "A", "0.5/1.5.", "Shrinkage"],
        ["MEDIUM", "A 60 m × 20 m × 50 m stope in ore of 2.8 t/m³ holds", ["168 000 t", "60 000 t", "16 800 t", "1 680 000 t"], "A", "60 000 m³ × 2.8.", "Tonnage"],
        ["HARD", "Vertical crater retreat mining blasts", ["horizontal slices upward using spherical charges in large holes", "rings from sublevels downward", "with no drilling", "only in coal"], "A", "Crater theory.", "VCR"],
        ["HARD", "Sublevel stoping with gravity draw generally needs a dip of at least about", ["50°", "10°", "30°", "90°"], "A", "Above angle of repose.", "Requirements"],
      ],
    },
    "Supported stoping methods": {
      lesson: [
        { id: "methods", type: "table", caption: "Artificially supported methods", headers: ["Method", "Suits"], rows: [["Cut-and-fill (overhand)", "Weak walls or irregular ore; fill becomes the next floor"], ["Square-set stoping", "Very weak ground, high-value ore (timber sets)"], ["Stull stoping", "Narrow veins with timber stulls"]] },
        { id: "txt", type: "text", heading: "Features", body: "High recovery and selectivity with low dilution, but higher cost. Mechanised cut-and-fill uses ramps, jumbos and LHDs." },
        { id: "f", type: "formula", label: "Quantities", expression: "ore per slice = volume × ore density;  fill needed ≈ same volume × placed fill density" },
      ],
      mcqs: [
        ["EASY", "In cut-and-fill stoping, the fill", ["becomes the floor for the next slice", "is removed later", "is never used", "is blasted"], "A", "Overhand working.", "Cut and fill"],
        ["EASY", "Square-set stoping is used for", ["very weak ground with high-value ore", "massive strong low-grade ore", "flat coal", "placers"], "A", "Costly timbering.", "Square set"],
        ["MEDIUM", "A 3 m × 5 m × 100 m slice of ore at 2.8 t/m³ yields", ["4200 t", "1500 t", "2400 t", "420 t"], "A", "1500 m³ × 2.8.", "Quantities"],
        ["MEDIUM", "Refilling it with sand placed at 1.6 t/m³ needs", ["2400 t", "4200 t", "1500 t", "940 t"], "A", "1500 × 1.6.", "Quantities"],
        ["HARD", "Compared with caving, supported methods give", ["lower dilution and higher selectivity", "lower cost per tonne", "higher dilution", "no recovery"], "A", "Controlled mining.", "Features"],
        ["HARD", "Mechanised cut-and-fill relies on", ["ramps with jumbos and LHDs", "draglines", "longwall shearers", "hand mucking only"], "A", "Trackless equipment.", "Features"],
      ],
    },
    "Caving methods": {
      lesson: [
        { id: "methods", type: "table", caption: "Caving methods", headers: ["Method", "Feature"], rows: [["Sublevel caving", "Ring blasting from sublevels; walls cave in"], ["Block and panel caving", "Undercut; ore caves under gravity and is drawn from drawpoints"]] },
        { id: "txt", type: "text", heading: "Features", body: "Lowest cost per tonne and very high output, but high dilution and surface subsidence. Needs cavable ore and host rock, and careful draw control." },
        { id: "f", type: "formula", label: "Caveability and dilution", expression: "hydraulic radius HR = undercut area/perimeter (Laubscher: needed HR depends on MRMR);  diluted grade = grade/(1 + dilution)" },
      ],
      mcqs: [
        ["EASY", "Block caving offers", ["the lowest cost per tonne for massive cavable ore", "the highest selectivity", "no subsidence", "no dilution"], "A", "Gravity does the breaking.", "Block caving"],
        ["EASY", "Caving is initiated by", ["undercutting", "backfilling", "timbering", "pumping"], "A", "Remove support.", "Block caving"],
        ["MEDIUM", "A 120 m × 120 m undercut has a hydraulic radius of", ["30 m", "60 m", "120 m", "14 400 m"], "A", "14 400/480.", "Caveability"],
        ["MEDIUM", "100 drawpoints at 300 t/day each produce", ["30 000 t/day", "3000 t/day", "300 t/day", "300 000 t/day"], "A", "100 × 300.", "Output"],
        ["HARD", "Ore at 2% Cu diluted 20% with barren waste grades about", ["1.67%", "1.6%", "2.4%", "1.8%"], "A", "2/1.2.", "Dilution"],
        ["HARD", "A square undercut needs a side of how much to reach HR = 25 m?", ["100 m", "50 m", "25 m", "200 m"], "A", "s/4 = 25.", "Caveability"],
      ],
    },
    "Stope mechanisation and ore handling": {
      lesson: [
        { id: "eq", type: "text", heading: "Equipment and handling", body: "Longhole drills, jumbos, load-haul-dump (LHD) units and underground trucks; ore passes with grizzlies and chutes; underground crushers and skips. Ore passes should be several times wider than the largest fragment (about 3–5×) to avoid hang-ups; grizzlies limit oversize." },
        { id: "f", type: "formula", label: "LHD productivity", expression: "t/h = bucket payload × cycles per hour × efficiency;  fleet = daily tonnage/(t/h × effective hours)" },
      ],
      mcqs: [
        ["EASY", "An LHD unit", ["loads, hauls and dumps ore", "drills blastholes", "hoists skips", "ventilates the stope"], "A", "Load-haul-dump.", "Equipment"],
        ["EASY", "A grizzly over an ore pass", ["keeps out oversize rocks", "measures grade", "cools air", "drains water"], "A", "Screen of bars.", "Ore handling"],
        ["MEDIUM", "A 6 t bucket on a 4 min cycle at 80% efficiency moves about", ["72 t/h", "90 t/h", "24 t/h", "360 t/h"], "A", "6 × 15 × 0.8.", "LHD"],
        ["MEDIUM", "Producing 3000 t/day over 12 effective hours with those LHDs needs", ["4 units", "3 units", "2 units", "10 units"], "A", "3000/(72 × 12) = 3.5.", "Fleet"],
        ["HARD", "For a 0.6 m maximum fragment, the ore pass should be at least about", ["1.8 m wide", "0.6 m", "0.9 m", "6 m"], "A", "≈ 3× fragment.", "Ore passes"],
        ["HARD", "Hang-ups in ore passes are mainly caused by", ["oversize or cohesive fine material arching", "too much air", "low grade", "high temperature"], "A", "Arching.", "Ore passes"],
      ],
    },
  },

  "Mining Machinery": {
    "Mechanical, hydraulic and pneumatic power": {
      lesson: [
        { id: "types", type: "text", heading: "Power forms", body: "Mechanical drives (gears, belts, chains) transmit motor power; hydraulic systems give high force density; compressed air is safe in gassy mines (no sparks) but inefficient." },
        { id: "f", type: "formula", label: "Power relations", expression: "hydraulic P = pQ;  isothermal compression W = p₁V₁ ln(p₂/p₁);  adiabatic W = [γ/(γ − 1)]p₁V₁[(p₂/p₁)^((γ − 1)/γ) − 1]" },
      ],
      mcqs: [
        ["EASY", "Pneumatic tools are favoured in gassy mines because they", ["do not produce electrical sparks", "are most efficient", "need no compressor", "are silent"], "A", "Intrinsic safety.", "Pneumatics"],
        ["EASY", "Hydraulic power equals", ["pressure × flow rate", "pressure/flow", "force × area", "flow/area"], "A", "P = pQ.", "Hydraulics"],
        ["MEDIUM", "20 MPa at 100 L/min delivers about", ["33 kW", "2 kW", "200 kW", "3.3 kW"], "A", "20e6 × 1.667e-3.", "Hydraulics"],
        ["MEDIUM", "Isothermally compressing 1 m³/s of free air from 100 to 700 kPa needs about", ["195 kW", "60 kW", "700 kW", "260 kW"], "A", "10⁵ ln 7.", "Compression"],
        ["HARD", "Adiabatic compression of the same air needs about", ["260 kW", "195 kW", "350 kW", "100 kW"], "A", "3.5 × 10⁵(7^0.286 − 1).", "Compression"],
        ["HARD", "The isothermal efficiency is then about", ["75%", "100%", "50%", "133%"], "A", "195/260.", "Compression"],
      ],
    },
    "Wire ropes and haulages": {
      lesson: [
        { id: "rope", type: "text", heading: "Wire ropes", body: "Ropes are described by strands × wires (e.g. 6 × 19). In ordinary (regular) lay, wires and strands twist in opposite directions; in Lang's lay, the same direction, giving better wear resistance but a tendency to unlay, so both ends must be fixed. Locked-coil ropes have a smooth surface and suit guide ropes. Factors of safety are prescribed by regulation (about 10 for winding ropes)." },
        { id: "haul", type: "text", heading: "Haulages", body: "Direct rope, main-and-tail rope, and endless rope haulages move tubs on tracks." },
        { id: "f", type: "formula", label: "Haulage pull and power", expression: "P = W(sin θ + μ cos θ);  power = Pv;  FoS = breaking strength/maximum load" },
      ],
      mcqs: [
        ["EASY", "In a Lang's lay rope, wires and strands are twisted", ["in the same direction", "in opposite directions", "not at all", "randomly"], "A", "Definition.", "Rope lay"],
        ["EASY", "Locked-coil ropes are especially suited to", ["guide ropes", "slings", "conveyor belts", "electrical cables"], "A", "Smooth surface.", "Rope types"],
        ["MEDIUM", "Hauling 10 t up a 1 in 5 gradient with μ = 0.02 needs a pull of about", ["21 kN", "19 kN", "98 kN", "2 kN"], "A", "98.1 × (0.196 + 0.0196).", "Haulage"],
        ["MEDIUM", "At 2 m/s, that needs power of about", ["42 kW", "21 kW", "196 kW", "10 kW"], "A", "21.2 × 2.", "Haulage"],
        ["HARD", "A rope of breaking strength 0.55d² kN (d = 32 mm) under a 50 kN load has a factor of safety of about", ["11.3", "5.6", "18", "1.1"], "A", "563/50.", "Factor of safety"],
        ["HARD", "Lang's lay ropes must be fixed at both ends because they", ["tend to unlay (rotate) under load", "are too stiff", "cannot be spliced", "are weaker"], "A", "Torque.", "Rope lay"],
      ],
    },
    "Belt conveyors": {
      lesson: [
        { id: "cap", type: "formula", label: "Capacity", expression: "Q (t/h) = 3.6Avρ  (A in m², v in m/s, ρ in kg/m³; troughed A ≈ kB²)" },
        { id: "pow", type: "formula", label: "Tension and power", expression: "Euler: T₁/T₂ ≤ e^(μθ);  T_e = T₁ − T₂;  P = T_e v;  lift power = ṁgH" },
        { id: "note", type: "text", heading: "Notes", body: "Ordinary belts climb up to about 18°. Take-ups keep enough slack-side tension to avoid slip and sag; idlers, pulleys and drives complete the system. Steel-cord belts handle long, high-tension flights." },
      ],
      mcqs: [
        ["EASY", "Ordinary belt conveyors can climb up to about", ["18°", "45°", "5°", "90°"], "A", "Material slides back beyond.", "Limits"],
        ["EASY", "A take-up on a conveyor", ["maintains belt tension", "increases speed", "removes fines", "measures tonnage"], "A", "Prevents slip.", "Components"],
        ["MEDIUM", "A 1.2 m belt with A = 0.144 m² at 3 m/s carrying 900 kg/m³ coal moves about", ["1400 t/h", "390 t/h", "4200 t/h", "140 t/h"], "A", "3.6 × 0.144 × 3 × 900.", "Capacity"],
        ["MEDIUM", "Lifting 1000 t/h through 50 m needs about", ["136 kW", "50 kW", "490 kW", "13.6 kW"], "A", "(10⁶/3600) × 9.81 × 50.", "Power"],
        ["HARD", "μ = 0.3 over a 210° wrap allows a tension ratio of about", ["3.0", "1.9", "2.2", "6.3"], "A", "e^(0.3 × 3.665).", "Euler"],
        ["HARD", "With T_e = 60 kN at that ratio, the tight-side tension is", ["90 kN", "60 kN", "30 kN", "180 kN"], "A", "T₂ = 30, T₁ = 90.", "Euler"],
      ],
    },
    "Mine hoisting": {
      lesson: [
        { id: "types", type: "table", caption: "Winders", headers: ["Type", "Feature"], rows: [["Drum winder (cylindrical, conical, bicylindroconical)", "Rope coils on a drum"], ["Friction (Koepe) winder", "Rope passes over a friction wheel; tail ropes balance; T₁/T₂ ≤ e^(μθ)"], ["Skips", "Ore and coal"], ["Cages", "Men and materials"]] },
        { id: "cycle", type: "formula", label: "Hoisting cycle", expression: "t = acceleration + full speed + retardation + rest;  capacity = payload × trips per hour" },
      ],
      mcqs: [
        ["EASY", "A Koepe winder drives the rope by", ["friction over a wheel", "coiling it on a drum", "hydraulic rams", "a chain"], "A", "Friction winder.", "Winders"],
        ["EASY", "Ore is normally hoisted in", ["skips", "cages only", "tubs on haulages", "buckets on cranes"], "A", "Self-dumping.", "Conveyances"],
        ["MEDIUM", "A 600 m wind at 10 m/s max with ±1 m/s² and 20 s rest has a cycle of about", ["90 s", "60 s", "70 s", "120 s"], "A", "10 + 50 + 10 + 20.", "Cycle"],
        ["MEDIUM", "With a 15 t payload per trip, capacity is about", ["600 t/h", "900 t/h", "400 t/h", "150 t/h"], "A", "40 trips × 15.", "Capacity"],
        ["HARD", "With μ = 0.25 and 180° wrap, a Koepe winder's tension ratio limit is about", ["2.19", "1.25", "3.14", "4.81"], "A", "e^(0.25π).", "Koepe"],
        ["HARD", "Lifting a 15 t payload at 10 m/s needs about", ["1.47 MW", "147 kW", "15 MW", "0.5 MW"], "A", "15 000 × 9.81 × 10.", "Power"],
      ],
    },
    "Face and development machines": {
      lesson: [
        { id: "mach", type: "table", caption: "Machines", headers: ["Machine", "Use"], rows: [["Continuous miner", "Coal and soft rock development"], ["Roadheader (boom, axial or transverse head)", "Drivages in soft to medium rock"], ["TBM", "Full-face tunnels in medium to hard rock"], ["Shearer, plough", "Longwall faces (plough for thin soft seams)"], ["Jumbo drills, roof bolters, LHD, SDL", "Drill-and-blast development"]] },
        { id: "f", type: "formula", label: "Rates", expression: "roadheader ICR ≈ kP/SE;  TBM advance = penetration per rev × rpm × utilisation" },
      ],
      mcqs: [
        ["EASY", "Roadheaders suit", ["soft to medium-strength rock", "only very hard rock", "surface mining", "shaft hoisting"], "A", "Pick cutting.", "Machines"],
        ["EASY", "A TBM excavates", ["the full tunnel face", "only the roof", "by blasting", "with buckets"], "A", "Full-face boring.", "Machines"],
        ["MEDIUM", "A 200 kW roadheader (k = 0.6) in rock of SE 20 MJ/m³ cuts about", ["21.6 m³/h", "6 m³/h", "36 m³/h", "2.2 m³/h"], "A", "0.6 × 200 000/20 × 10⁶ m³/s.", "Cutting rate"],
        ["MEDIUM", "A TBM penetrating 8 mm per revolution at 6 rpm advances", ["2.88 m/h", "48 m/h", "0.48 m/h", "28.8 m/h"], "A", "0.048 m/min.", "TBM"],
        ["HARD", "At 40% utilisation, it advances per day about", ["27.6 m", "69 m", "11.5 m", "2.9 m"], "A", "2.88 × 24 × 0.4.", "TBM"],
        ["HARD", "Ploughs are best suited to", ["thin seams of soft coal", "thick hard seams", "metal stopes", "open pits"], "A", "Shallow web.", "Machines"],
      ],
    },
    "Rock–tool interaction and mechanical cutting": {
      lesson: [
        { id: "tools", type: "table", caption: "Cutting tools", headers: ["Tool", "Machines"], rows: [["Drag picks (point-attack, radial)", "Roadheaders, continuous miners, shearers"], ["Disc cutters", "TBMs, raise borers"], ["Button cutters", "Raise and shaft borers"]] },
        { id: "se", type: "formula", label: "Specific energy", expression: "SE = cutting energy/volume cut = F_c L/V" },
        { id: "opt", type: "text", heading: "Efficient cutting", body: "Specific energy is lowest at an optimum spacing-to-depth ratio (about 2–4 for drag picks and 10–20 for disc cutters), where grooves interact. Abrasive rock (high Cerchar abrasivity index) wears tools fast." },
      ],
      mcqs: [
        ["EASY", "TBMs in hard rock use", ["disc cutters", "drag picks", "buckets", "explosives"], "A", "Indentation.", "Tools"],
        ["EASY", "A higher Cerchar abrasivity index means", ["faster tool wear", "softer rock", "lower energy", "no wear"], "A", "Abrasivity.", "Wear"],
        ["MEDIUM", "A 5 kN cutting force over 1 m cutting a 15 mm × 30 mm groove gives a specific energy of about", ["11 MJ/m³", "1.1 MJ/m³", "110 MJ/m³", "5 MJ/m³"], "A", "5000/4.5 × 10⁻⁴.", "Specific energy"],
        ["MEDIUM", "50 disc cutters at 250 kN each need a TBM thrust of about", ["12.5 MN", "1.25 MN", "250 kN", "125 MN"], "A", "50 × 250 kN.", "Thrust"],
        ["HARD", "Disc spacing of 75 mm with 6 mm penetration gives a ratio of", ["12.5, within the efficient range", "0.08", "75", "2"], "A", "75/6.", "Optimum cutting"],
        ["HARD", "Specific energy is minimised when cutting grooves", ["interact at an optimum spacing", "are far apart", "overlap completely", "are random"], "A", "Chip formation between grooves.", "Optimum cutting"],
      ],
    },
  },
};
