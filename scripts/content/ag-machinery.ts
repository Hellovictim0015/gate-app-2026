// AG · Farm Machinery and Farm Power topics not shared with other branches: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AG_MACHINERY: Record<string, Record<string, TopicContent>> = {
  "Machine Design": {
    "Chain drives and overload safety devices": {
      lesson: [
        { id: "chain", type: "formula", label: "Roller chain drives", expression: "v = Npz/60;  speed ratio = z₂/z₁;  length in pitches L_p = 2C/p + (z₁ + z₂)/2 + [(z₂ − z₁)/2π]² p/C" },
        { id: "safe", type: "text", heading: "Overload safety devices", body: "Shear pins (break at a set torque), slip (friction) clutches, ratchet and cam clutches, spring-loaded tines and break-away hitches protect implements from stones, roots and blockages. A shear pin in double shear transmits T = 2τ(πd²/4)r." },
      ],
      mcqs: [
        ["EASY", "A shear pin protects a drive by", ["breaking at a set overload torque", "adding torque", "lubricating the chain", "changing speed"], "A", "Sacrificial element.", "Safety"],
        ["EASY", "A slip clutch", ["slips when torque exceeds its setting", "locks permanently", "increases speed", "stores energy"], "A", "Friction limit.", "Safety"],
        ["MEDIUM", "A 15.875 mm pitch chain on a 17-tooth sprocket at 500 rpm runs at about", ["2.25 m/s", "4.5 m/s", "0.27 m/s", "13.5 m/s"], "A", "500 × 0.015875 × 17/60.", "Chains"],
        ["MEDIUM", "Driving a 51-tooth sprocket, the output speed is about", ["167 rpm", "1500 rpm", "500 rpm", "250 rpm"], "A", "500 × 17/51.", "Chains"],
        ["HARD", "At 500 mm centres, the chain needs about", ["98 pitches", "63 pitches", "68 pitches", "34 pitches"], "A", "63 + 34 + 0.93.", "Chains"],
        ["HARD", "A 6 mm pin in double shear (τ = 300 MPa) at 50 mm radius limits torque to about", ["848 N·m", "424 N·m", "1696 N·m", "85 N·m"], "A", "2 × 8482 N × 0.05 m.", "Shear pin"],
      ],
    },
    "Measurement of force, torque and speed on machines": {
      lesson: [
        { id: "sg", type: "formula", label: "Strain gauges", expression: "GF = (ΔR/R)/ε;  bridge output ≈ (GF·ε/4)V_ex × (number of active arms)" },
        { id: "inst", type: "text", heading: "Instruments", body: "Load cells and strain-gauged links measure force; torque transducers and dynamometers measure torque (absorption types: prony brake, hydraulic, eddy-current; transmission types in the drive line); tachometers and encoders measure speed; LVDTs measure displacement; accelerometers measure vibration." },
        { id: "p", type: "formula", label: "Power", expression: "P = 2πNT/60" },
      ],
      mcqs: [
        ["EASY", "The gauge factor of a strain gauge is", ["(ΔR/R)/strain", "R/ε", "ΔR × ε", "voltage/strain"], "A", "Sensitivity.", "Strain gauges"],
        ["EASY", "An LVDT measures", ["displacement", "temperature", "pressure only", "speed"], "A", "Linear variable differential transformer.", "Instruments"],
        ["MEDIUM", "GF = 2, 500 με and a 10 V quarter bridge give an output of about", ["2.5 mV", "10 mV", "1 mV", "25 mV"], "A", "2 × 500e-6/4 × 10.", "Bridge"],
        ["MEDIUM", "A full bridge with four active arms gives", ["10 mV", "2.5 mV", "5 mV", "40 mV"], "A", "× 4.", "Bridge"],
        ["HARD", "A prony brake reading 200 N at 0.5 m and 1500 rpm absorbs about", ["15.7 kW", "1.57 kW", "157 kW", "31 kW"], "A", "100 N·m × 157 rad/s.", "Dynamometer"],
        ["HARD", "An eddy-current dynamometer is a", ["absorption dynamometer", "transmission dynamometer", "strain gauge", "tachometer"], "A", "Dissipates power.", "Dynamometer"],
      ],
    },
  },

  "Farm Machinery": {
    "Tillage and forces on tillage tools": {
      lesson: [
        { id: "types", type: "text", heading: "Tillage", body: "Primary tillage (mouldboard, disc and chisel ploughs, subsoilers) breaks and inverts soil; secondary tillage (harrows, cultivators, rotavators) prepares the seedbed. Disc ploughs suit hard, sticky, stony or root-filled soils." },
        { id: "forces", type: "text", heading: "Soil–tool forces", body: "The soil reaction resolves into draft (horizontal, along travel), vertical and side forces, acting through the centre of resistance. Draft rises with depth, width, soil strength and speed (often D = a + bv²)." },
        { id: "f", type: "formula", label: "Draft and power", expression: "draft = specific draft × furrow cross-section;  drawbar power = draft × speed" },
      ],
      mcqs: [
        ["EASY", "A mouldboard plough is a", ["primary tillage implement", "secondary tillage implement", "sowing machine", "harvester"], "A", "Inverts soil.", "Tillage"],
        ["EASY", "Draft is the", ["horizontal force along the direction of travel", "vertical force", "side force", "weight"], "A", "Pull needed.", "Forces"],
        ["MEDIUM", "Three 30 cm bottoms at 20 cm depth with specific draft 50 kN/m² need a draft of", ["9 kN", "3 kN", "18 kN", "0.9 kN"], "A", "0.18 m² × 50.", "Draft"],
        ["MEDIUM", "At 5 km/h that needs drawbar power of about", ["12.5 kW", "45 kW", "1.25 kW", "25 kW"], "A", "9 kN × 1.389 m/s.", "Power"],
        ["HARD", "A 0.9 m wide cut, 0.2 m deep at 5 km/h turns soil at", ["900 m³/h", "90 m³/h", "9000 m³/h", "180 m³/h"], "A", "0.9 × 0.2 × 5000.", "Capacity"],
        ["HARD", "Disc ploughs are preferred over mouldboards in", ["hard, sticky or stony soils", "light sandy soils only", "puddled fields", "lawns"], "A", "Rolling discs ride over obstacles.", "Tillage"],
      ],
    },
    "Hitching of tillage implements": {
      lesson: [
        { id: "hitch", type: "text", heading: "Hitching", body: "Mounted implements use the three-point linkage; trailed implements hitch at the drawbar. For straight pulling without side draft, the line of pull should pass through the implement's centre of resistance. The upper and lower links meet at the virtual hitch point (instantaneous centre)." },
        { id: "wt", type: "formula", label: "Weight transfer", expression: "load moved from front to rear axle ≈ D × h/wheelbase  (D = draft, h = hitch height)" },
      ],
      mcqs: [
        ["EASY", "Mounted implements attach to tractors through the", ["three-point linkage", "PTO only", "front axle", "steering wheel"], "A", "Standard hitch.", "Hitching"],
        ["EASY", "For no side draft, the line of pull should pass through", ["the centre of resistance", "the front wheel", "the operator seat", "the exhaust"], "A", "Balanced forces.", "Hitching"],
        ["MEDIUM", "A 10 kN draft at 0.6 m hitch height on a 2 m wheelbase transfers to the rear axle about", ["3 kN", "6 kN", "1.2 kN", "12 kN"], "A", "10 × 0.6/2.", "Weight transfer"],
        ["MEDIUM", "Hitch 0.5 m high, centre of resistance 0.15 m deep and 2 m behind give a line-of-pull angle of about", ["18°", "14°", "33°", "4°"], "A", "tan⁻¹(0.65/2).", "Line of pull"],
        ["HARD", "Too much weight transfer off the front axle risks", ["rearing (backward overturning)", "better steering", "less slip only", "brake failure"], "A", "Front unloaded.", "Stability"],
        ["HARD", "The virtual hitch point is where", ["the upper and lower link lines intersect", "the drawbar ends", "the PTO shaft starts", "the wheels touch ground"], "A", "Instantaneous centre.", "Linkage"],
      ],
    },
    "Sowing, planting and fertiliser application": {
      lesson: [
        { id: "mach", type: "text", heading: "Machines", body: "Seed drills meter seed with fluted rollers or cup feeds; planters (inclined or vertical plates, pneumatic) place single seeds at set spacing; transplanters handle seedlings; fertiliser drills and broadcasters apply nutrients." },
        { id: "cal", type: "formula", label: "Calibration and seed rate", expression: "area per test = rows × spacing × πD × revolutions;  rate = mass collected/area;  population = 10⁴/(row spacing × plant spacing)" },
      ],
      mcqs: [
        ["EASY", "A common metering device in seed drills is the", ["fluted roller", "cutter bar", "concave", "beater"], "A", "Adjustable flutes.", "Machines"],
        ["EASY", "Calibrating a seed drill finds", ["the seed rate per hectare", "engine power", "soil moisture", "tractor speed only"], "A", "Rate check.", "Calibration"],
        ["MEDIUM", "A 9-row drill at 20 cm spacing with a 1.4 m drive wheel turned 20 times covers about", ["158 m²", "79 m²", "316 m²", "25 m²"], "A", "1.8 × 4.398 × 20.", "Calibration"],
        ["MEDIUM", "Collecting 1.6 kg of seed over that area means a seed rate of about", ["101 kg/ha", "10 kg/ha", "160 kg/ha", "1010 kg/ha"], "A", "1.6/158.3 × 10⁴.", "Calibration"],
        ["HARD", "60 cm × 20 cm spacing gives a plant population of about", ["83 300 per ha", "8330 per ha", "1200 per ha", "833 000 per ha"], "A", "10⁴/0.12.", "Population"],
        ["HARD", "With 90% germination and 300 g per 1000 seeds, the seed needed is about", ["27.8 kg/ha", "25 kg/ha", "83 kg/ha", "2.8 kg/ha"], "A", "83 333/0.9 × 0.3 g.", "Seed rate"],
      ],
    },
    "Inter-cultivation and spraying": {
      lesson: [
        { id: "cult", type: "text", heading: "Inter-cultivation", body: "Weeders, hoes and inter-row cultivators remove weeds and loosen soil between crop rows." },
        { id: "spray", type: "text", heading: "Spraying", body: "Knapsack, power, boom and air-assisted sprayers; hollow-cone nozzles for insecticides and fungicides, flat-fan nozzles for herbicides. Fine droplets cover well but drift. Nozzle flow varies with √pressure." },
        { id: "f", type: "formula", label: "Application rate", expression: "Q (L/ha) = 600 q/(w v)  (q in L/min, w in m, v in km/h)" },
      ],
      mcqs: [
        ["EASY", "Herbicides are usually applied with", ["flat-fan nozzles", "hollow-cone nozzles only", "dusters", "rotary cutters"], "A", "Uniform band.", "Nozzles"],
        ["EASY", "Spray drift is worst with", ["very fine droplets", "very coarse droplets", "no wind", "low pressure"], "A", "Light droplets carried away.", "Drift"],
        ["MEDIUM", "A 10 m boom with 20 nozzles of 0.8 L/min at 6 km/h applies", ["160 L/ha", "16 L/ha", "1600 L/ha", "80 L/ha"], "A", "600 × 16/60.", "Application rate"],
        ["MEDIUM", "At 2 L/ha of chemical, a 400 L tank needs chemical of", ["5 L", "2 L", "0.8 L", "50 L"], "A", "400 L covers 2.5 ha.", "Mixing"],
        ["HARD", "Raising nozzle pressure from 2 to 3 bar increases flow by a factor of about", ["1.22", "1.5", "2.25", "1.1"], "A", "√1.5.", "Nozzles"],
        ["HARD", "The application-rate formula Q = 600q/(wv) gives units of", ["L/ha", "L/min", "kg/ha", "ha/h"], "A", "Conversion constant.", "Application rate"],
      ],
    },
    "Mowing, chaff cutting, harvesting and threshing": {
      lesson: [
        { id: "mach", type: "text", heading: "Machines", body: "Mowers (reciprocating cutter bar, rotary), reapers, chaff cutters and threshers; a combine harvester cuts, threshes (cylinder and concave), separates (straw walkers or rotor) and cleans (sieves and fan). Losses occur at the header, in threshing, separation and cleaning." },
        { id: "f", type: "formula", label: "Relations", expression: "drum peripheral speed = πDN/60;  combine capacity = width × speed × field efficiency/10 (ha/h)" },
      ],
      mcqs: [
        ["EASY", "A combine harvester performs", ["cutting, threshing, separating and cleaning", "only cutting", "only threshing", "ploughing"], "A", "Combined operations.", "Combines"],
        ["EASY", "Threshing in a combine takes place between the", ["cylinder and concave", "sieves", "auger and tank", "wheels"], "A", "Rubbing and impact.", "Combines"],
        ["MEDIUM", "A 0.5 m threshing drum at 800 rpm has a peripheral speed of about", ["21 m/s", "42 m/s", "13 m/s", "6.7 m/s"], "A", "π × 0.5 × 800/60.", "Threshing"],
        ["MEDIUM", "A 3 m header at 4 km/h with 75% field efficiency covers", ["0.9 ha/h", "1.2 ha/h", "9 ha/h", "0.3 ha/h"], "A", "3 × 4 × 0.75/10.", "Capacity"],
        ["HARD", "In a 5 t/ha crop it harvests about", ["4.5 t/h", "6 t/h", "0.9 t/h", "45 t/h"], "A", "0.9 × 5.", "Capacity"],
        ["HARD", "Header 1%, threshing 0.5% and separation 1.5% losses total", ["3%", "1.5%", "2%", "0.75%"], "A", "Sum.", "Losses"],
      ],
    },
    "Field capacity, efficiency and performance index": {
      lesson: [
        { id: "f", type: "formula", label: "Capacity", expression: "theoretical field capacity = wv/10 ha/h;  effective field capacity = TFC × field efficiency;  field efficiency = productive time/total time" },
        { id: "txt", type: "text", heading: "Losses and quality", body: "Turning, overlapping, filling, adjustment and breakdown time lower field efficiency. A performance index combines effective capacity with the quality of work done per unit of power." },
      ],
      mcqs: [
        ["EASY", "Field efficiency is", ["effective capacity divided by theoretical capacity", "fuel per hectare", "draft per width", "speed × width"], "A", "Time ratio.", "Efficiency"],
        ["EASY", "Effective field capacity is always", ["less than or equal to theoretical capacity", "greater than it", "equal to speed", "independent of time losses"], "A", "Losses.", "Capacity"],
        ["MEDIUM", "A 1.8 m implement at 5 km/h has a theoretical field capacity of", ["0.9 ha/h", "9 ha/h", "0.36 ha/h", "1.8 ha/h"], "A", "1.8 × 5/10.", "Capacity"],
        ["MEDIUM", "Losing 10 min of every hour to turning gives an effective capacity of", ["0.75 ha/h", "0.9 ha/h", "0.6 ha/h", "0.83 ha/h"], "A", "0.9 × 50/60.", "Capacity"],
        ["HARD", "At that rate, 20 ha take about", ["26.7 h", "22.2 h", "20 h", "33 h"], "A", "20/0.75.", "Planning"],
        ["HARD", "With 5% overlap (no other losses), the capacity becomes about", ["0.855 ha/h", "0.9 ha/h", "0.81 ha/h", "0.95 ha/h"], "A", "1.71 × 5/10.", "Overlap"],
      ],
    },
    "Cost analysis of implements and tractors": {
      lesson: [
        { id: "fc", type: "formula", label: "Fixed costs per year", expression: "depreciation = (P − S)/L;  interest = i(P + S)/2;  housing, insurance, taxes ≈ % of P" },
        { id: "vc", type: "text", heading: "Variable costs", body: "Fuel, lubricants, repairs and maintenance, and operator wages, all proportional to use. Cost per hour = fixed cost/annual hours + variable cost per hour." },
        { id: "be", type: "formula", label: "Owning versus hiring", expression: "break-even area = annual fixed cost/(custom hire rate − own variable cost per ha)" },
      ],
      mcqs: [
        ["EASY", "Depreciation is a", ["fixed cost", "variable cost", "fuel cost", "labour cost"], "A", "Time-based.", "Costs"],
        ["EASY", "Fuel is a", ["variable cost", "fixed cost", "housing cost", "insurance"], "A", "Use-based.", "Costs"],
        ["MEDIUM", "A ₹6 lakh tractor with ₹0.6 lakh salvage over 10 years depreciates by", ["₹54 000 per year", "₹60 000", "₹6000", "₹66 000"], "A", "5.4 lakh/10.", "Depreciation"],
        ["MEDIUM", "Adding 10% interest on average investment and 2% of P for housing and insurance gives a fixed cost of", ["₹99 000 per year", "₹87 000", "₹54 000", "₹120 000"], "A", "54 000 + 33 000 + 12 000.", "Fixed cost"],
        ["HARD", "Over 1000 h a year with ₹530/h variable cost, the total cost is about", ["₹629/h", "₹530/h", "₹99/h", "₹1060/h"], "A", "99 + 530.", "Hourly cost"],
        ["HARD", "An implement with ₹20 000/yr fixed cost, ₹700/ha own variable cost and ₹1200/ha hire charge breaks even at", ["40 ha", "29 ha", "17 ha", "100 ha"], "A", "20 000/500.", "Break-even"],
      ],
    },
    "Equipment for precision agriculture": {
      lesson: [
        { id: "tech", type: "text", heading: "Technologies", body: "GNSS guidance and auto-steer (RTK gives centimetre accuracy), yield monitors, grid or zone soil sampling, crop sensors (NDVI), drones and variable-rate technology (VRT). VRT can be map-based (prescription maps) or sensor-based (real time)." },
        { id: "f", type: "formula", label: "Yield monitoring", expression: "yield = mass flow/(width × speed)" },
      ],
      mcqs: [
        ["EASY", "Variable-rate technology applies inputs", ["at rates varying across the field", "uniformly everywhere", "only by hand", "only at night"], "A", "Site-specific.", "VRT"],
        ["EASY", "RTK GNSS guidance offers accuracy of about", ["centimetres", "tens of metres", "kilometres", "a metre at best"], "A", "Carrier phase.", "Guidance"],
        ["MEDIUM", "Cutting nitrogen from 150 to an average 120 kg/ha over 50 ha saves", ["1500 kg", "150 kg", "30 kg", "6000 kg"], "A", "30 × 50.", "VRT"],
        ["MEDIUM", "Sampling a 50 ha field on a 1 ha grid needs", ["50 samples", "5 samples", "500 samples", "100 samples"], "A", "One per grid cell.", "Sampling"],
        ["HARD", "A grain flow of 2 kg/s from a 3 m header at 1 m/s indicates a yield of about", ["6.7 t/ha", "0.67 t/ha", "67 t/ha", "2 t/ha"], "A", "2/(3 × 1) kg/m².", "Yield monitor"],
        ["HARD", "Sensor-based VRT differs from map-based VRT in that it", ["adjusts rates in real time from on-the-go sensors", "needs prescription maps prepared earlier", "uses no electronics", "applies uniform rates"], "A", "Real-time.", "VRT"],
      ],
    },
  },

  "Sources of Power": {
    "Sources of farm power": {
      lesson: [
        { id: "src", type: "table", caption: "Farm power sources", headers: ["Source", "Notes"], rows: [["Human", "≈ 0.07–0.1 kW sustained"], ["Animal (bullock pair)", "Draft ≈ 10–12% of body weight; ≈ 0.5 hp per animal"], ["Mechanical", "Tractors, power tillers, engines"], ["Electrical", "Motors for pumps and processing"], ["Wind", "P = ½ρAv³C_p (Betz limit C_p ≤ 0.593)"], ["Solar PV", "P = G·A·η"], ["Biomass", "Biogas, producer gas, biofuels"]] },
      ],
      mcqs: [
        ["EASY", "A bullock delivers roughly", ["0.5 hp", "5 hp", "0.05 hp", "50 hp"], "A", "Typical value.", "Animal"],
        ["EASY", "The Betz limit for wind turbines is about", ["59.3%", "100%", "30%", "85%"], "A", "16/27.", "Wind"],
        ["MEDIUM", "A 400 kg bullock pulling 12% of its weight at 0.9 m/s delivers about", ["424 W", "4.2 kW", "42 W", "212 W"], "A", "470.9 N × 0.9 m/s.", "Animal"],
        ["MEDIUM", "A 3 m rotor in a 5 m/s wind with C_p = 0.35 gives about", ["189 W", "1.9 kW", "540 W", "95 W"], "A", "0.5 × 1.225 × 7.07 × 125 × 0.35.", "Wind"],
        ["HARD", "2 m² of 18% panels in 1000 W/m² sunlight give", ["360 W", "180 W", "2000 W", "36 W"], "A", "1000 × 2 × 0.18.", "Solar"],
        ["HARD", "Doubling wind speed changes wind power by a factor of", ["8", "2", "4", "16"], "A", "∝ v³.", "Wind"],
      ],
    },
    "Biofuels in farm mechanisation": {
      lesson: [
        { id: "types", type: "table", caption: "Biofuels", headers: ["Fuel", "Production"], rows: [["Biodiesel", "Transesterification of oils with methanol (≈ 6 : 1 molar ratio), glycerol by-product (≈ 10%); used in blends such as B20"], ["Ethanol", "Fermentation of sugars and starch; blended with petrol (E10, E20)"], ["Biogas", "Anaerobic digestion of dung and residues; ≈ 55–65% methane, ≈ 22 MJ/m³"], ["Producer gas", "Gasification of biomass"]] },
        { id: "f", type: "formula", label: "Biogas estimate", expression: "gas ≈ 0.036 m³ per kg of fresh cattle dung" },
      ],
      mcqs: [
        ["EASY", "Biodiesel is made by", ["transesterification of vegetable oils", "fermenting sugar", "distilling crude", "gasifying wood"], "A", "Alcohol + oil.", "Biodiesel"],
        ["EASY", "The main combustible gas in biogas is", ["methane", "hydrogen", "carbon monoxide", "propane"], "A", "≈ 60%.", "Biogas"],
        ["MEDIUM", "Four animals giving 25 kg of dung each per day produce biogas of about", ["3.6 m³/day", "0.36 m³/day", "36 m³/day", "1 m³/day"], "A", "100 × 0.036.", "Biogas"],
        ["MEDIUM", "At 22 MJ/m³, that is about", ["79 MJ/day", "7.9 MJ/day", "790 MJ/day", "22 MJ/day"], "A", "3.6 × 22.", "Biogas"],
        ["HARD", "The usual methanol-to-oil molar ratio for transesterification is about", ["6 : 1", "1 : 1", "3 : 1", "20 : 1"], "A", "Excess alcohol.", "Biodiesel"],
        ["HARD", "The main by-product of biodiesel production is", ["glycerol", "ethanol", "methane", "sulphur"], "A", "≈ 10% by mass.", "Biodiesel"],
      ],
    },
  },

  "I.C. Engines": {
    "Engine components and systems": {
      lesson: [
        { id: "parts", type: "text", heading: "Components", body: "Cylinder block and head, piston and rings (sealing and oil control), connecting rod, crankshaft, camshaft and valves, flywheel. Systems: fuel (diesel injection pump and injectors), cooling (radiator, pump, thermostat, or air cooling), lubrication (splash or pressure feed), ignition (SI engines), electrical, and intake and exhaust (air cleaner, turbocharger)." },
        { id: "f", type: "formula", label: "Geometry", expression: "V_s = (π/4)D²L per cylinder;  r = (V_s + V_c)/V_c;  four-stroke firing interval = 720°/n" },
      ],
      mcqs: [
        ["EASY", "Piston rings mainly", ["seal the combustion chamber and control oil", "cool the head", "drive the camshaft", "inject fuel"], "A", "Compression and oil rings.", "Components"],
        ["EASY", "A thermostat in the cooling system", ["keeps the engine at working temperature", "pumps coolant", "filters oil", "ignites fuel"], "A", "Controls flow to radiator.", "Systems"],
        ["MEDIUM", "Four cylinders of 100 mm bore and 120 mm stroke give a displacement of about", ["3.77 L", "0.94 L", "1.88 L", "7.5 L"], "A", "4 × 0.9425 L.", "Geometry"],
        ["MEDIUM", "For r = 18, each cylinder's clearance volume is about", ["55 cm³", "52 cm³", "943 cm³", "18 cm³"], "A", "942.5/17.", "Geometry"],
        ["HARD", "A four-cylinder four-stroke engine fires every", ["180° of crank angle", "90°", "360°", "720°"], "A", "720/4.", "Firing"],
        ["HARD", "A common firing order for four-cylinder engines is", ["1-3-4-2", "1-2-3-4", "1-4-2-3 only for two-strokes", "4-3-2-1"], "A", "Balanced crank throws.", "Firing"],
      ],
    },
    "Fuels and lubricants": {
      lesson: [
        { id: "fuel", type: "text", heading: "Fuels", body: "Diesel is rated by cetane number (≈ 40–55), petrol by octane number. Diesel's lower heating value is about 42–43 MJ/kg; stoichiometric air–fuel ratios are about 14.5–15 for hydrocarbons; diesels run lean (λ > 1)." },
        { id: "lube", type: "text", heading: "Lubricants", body: "Viscosity grades (SAE; multigrades such as 10W-30 work across temperatures), viscosity index, flash point (fire safety), and additives (detergents, dispersants, anti-oxidants, anti-wear)." },
        { id: "f", type: "formula", label: "Relations", expression: "fuel power = ṁ_f × LHV;  actual AFR = λ × stoichiometric AFR" },
      ],
      mcqs: [
        ["EASY", "A multigrade oil such as 10W-30", ["performs over a wide temperature range", "is for one temperature only", "is a fuel", "has no additives"], "A", "Viscosity improvers.", "Lubricants"],
        ["EASY", "Diesel fuel quality for ignition is rated by", ["cetane number", "octane number", "flash point only", "API gravity"], "A", "Ignition quality.", "Fuels"],
        ["MEDIUM", "Dodecane (C₁₂H₂₆) has a stoichiometric air–fuel ratio of about", ["15.0", "14.7", "12", "17.2"], "A", "18.5 mol O₂ → 2552 g air per 170 g.", "Combustion"],
        ["MEDIUM", "At λ = 1.5, the air–fuel ratio is about", ["22.5", "15", "10", "30"], "A", "1.5 × 15.", "Combustion"],
        ["HARD", "Burning 4 L/h of diesel (0.835 kg/L, 42.5 MJ/kg) supplies fuel power of about", ["39 kW", "142 kW", "3.9 kW", "11 kW"], "A", "142 MJ/h/3600.", "Fuel power"],
        ["HARD", "The flash point of a fuel or oil indicates", ["the lowest temperature at which its vapour ignites", "its viscosity", "its density", "its cetane number"], "A", "Fire safety.", "Properties"],
      ],
    },
    "Engine performance curves and heat balance": {
      lesson: [
        { id: "curves", type: "text", heading: "Performance curves", body: "Brake power, torque and BSFC plotted against speed: maximum torque occurs below the speed of maximum power, and BSFC is lowest at moderate speed and high load. Torque reserve (rise) = (T_max − T_rated)/T_rated helps a tractor lug through heavy loads." },
        { id: "hb", type: "formula", label: "Heat balance", expression: "fuel energy = brake power + cooling + exhaust + unaccounted;  BSFC = ṁ_f/BP" },
      ],
      mcqs: [
        ["EASY", "Maximum engine torque usually occurs", ["below the speed of maximum power", "at maximum speed", "at idle only", "above rated speed"], "A", "Torque curve shape.", "Curves"],
        ["EASY", "BSFC is", ["fuel mass per unit brake energy", "fuel price", "brake power per hour", "air per fuel"], "A", "g/kWh.", "Curves"],
        ["MEDIUM", "39.4 kW of fuel giving 13 kW at the shaft is a brake thermal efficiency of about", ["33%", "25%", "45%", "13%"], "A", "13/39.4.", "Heat balance"],
        ["MEDIUM", "4 L/h of diesel (0.835 kg/L) for 13 kW is a BSFC of about", ["257 g/kWh", "308 g/kWh", "167 g/kWh", "25.7 g/kWh"], "A", "3.34 kg/13 kWh.", "BSFC"],
        ["HARD", "With 10 kW to cooling and 12 kW to exhaust, the unaccounted loss is about", ["11%", "25%", "5%", "30%"], "A", "4.4/39.4.", "Heat balance"],
        ["HARD", "Peak torque 75 N·m against 62 N·m at rated speed gives a torque reserve of about", ["21%", "17%", "13%", "75%"], "A", "13/62.", "Torque reserve"],
      ],
    },
  },

  "Tractors and Power Tillers": {
    "Tractor types, clutches and brakes": {
      lesson: [
        { id: "types", type: "text", heading: "Tractors", body: "Two-wheel and four-wheel drive tractors, crawlers, and power tillers for small farms. A dual clutch lets the PTO run independently of the travel drive. Independent rear brakes assist sharp turns; oil-immersed disc brakes are common." },
        { id: "f", type: "formula", label: "Friction clutch (uniform wear)", expression: "T = μWR_m n,  R_m = (R_o + R_i)/2;  stopping distance = v²/(2a)" },
      ],
      mcqs: [
        ["EASY", "A dual clutch on a tractor allows", ["the PTO to run independently of the travel drive", "two engines", "four-wheel steering", "no gears"], "A", "Live PTO.", "Clutches"],
        ["EASY", "Independent rear-wheel brakes help", ["make sharp turns", "increase speed", "start the engine", "lift implements"], "A", "Brake one wheel.", "Brakes"],
        ["MEDIUM", "μ = 0.3, W = 4000 N, R_o = 0.14 m and R_i = 0.09 m with two friction faces give torque of about", ["276 N·m", "138 N·m", "552 N·m", "168 N·m"], "A", "0.3 × 4000 × 0.115 × 2.", "Clutch"],
        ["MEDIUM", "For an engine torque of 200 N·m, that clutch has a service factor of about", ["1.38", "0.72", "2", "1.1"], "A", "276/200.", "Clutch"],
        ["HARD", "Braking from 25 km/h at 3 m/s² stops in about", ["8 m", "16 m", "4 m", "25 m"], "A", "6.94²/6.", "Brakes"],
        ["HARD", "The uniform-wear assumption applies to", ["clutches after initial running-in", "new clutches only", "brakes never", "gears"], "A", "Wear ∝ pressure × radius.", "Clutch"],
      ],
    },
    "Tractor power transmission and PTO": {
      lesson: [
        { id: "tr", type: "text", heading: "Transmission", body: "Gearboxes (sliding-mesh, constant-mesh, synchromesh), differential (with lock for poor traction), final drives and power take-off. Standard PTO speeds are 540 and 1000 rpm." },
        { id: "f", type: "formula", label: "Travel speed", expression: "v (km/h) = πD N_wheel × 60/1000;  actual = theoretical × (1 − slip);  differential: (N_left + N_right)/2 = N_crown" },
      ],
      mcqs: [
        ["EASY", "The standard tractor PTO speed is", ["540 rpm", "1500 rpm", "100 rpm", "3000 rpm"], "A", "Also 1000 rpm.", "PTO"],
        ["EASY", "A differential lock is used when", ["one wheel loses traction", "driving on roads at speed", "the engine is off", "reversing only"], "A", "Equal wheel speeds.", "Differential"],
        ["MEDIUM", "2000 rpm through an overall ratio of 40 to a 1.4 m wheel gives a theoretical speed of about", ["13.2 km/h", "26.4 km/h", "6.6 km/h", "1.3 km/h"], "A", "π × 1.4 × 50 × 0.06.", "Speed"],
        ["MEDIUM", "With 10% slip, the actual speed is about", ["11.9 km/h", "13.2 km/h", "14.5 km/h", "1.3 km/h"], "A", "0.9 × 13.2.", "Speed"],
        ["HARD", "A 540 rpm PTO from an 1800 rpm engine needs a ratio of about", ["3.33", "1.8", "5.4", "0.3"], "A", "1800/540.", "PTO"],
        ["HARD", "If one rear wheel is held still, the other turns at", ["twice the crown-wheel speed", "the crown-wheel speed", "zero", "half the crown-wheel speed"], "A", "Differential relation.", "Differential"],
      ],
    },
    "Traction theory and chassis mechanics": {
      lesson: [
        { id: "f", type: "formula", label: "Traction", expression: "slip s = (v_t − v_a)/v_t;  tractive efficiency = drawbar power/axle power;  coefficient of traction = drawbar pull/dynamic rear weight;  gross traction = drawbar pull + rolling resistance" },
        { id: "txt", type: "text", heading: "Chassis mechanics", body: "Drawbar pull shifts weight to the rear axle; too much risks rearward overturning. Best tractive efficiency usually comes at about 10–15% slip. Ballasting and tyre choice trade traction against compaction." },
      ],
      mcqs: [
        ["EASY", "Wheel slip is", ["(theoretical speed − actual speed)/theoretical speed", "actual/theoretical speed", "drawbar pull/weight", "speed × pull"], "A", "Definition.", "Slip"],
        ["EASY", "Tractive efficiency is usually best at a slip of about", ["10–15%", "0%", "50%", "90%"], "A", "Optimum region.", "Slip"],
        ["MEDIUM", "6 km/h theoretical and 5.1 km/h actual give a slip of", ["15%", "85%", "10%", "18%"], "A", "0.9/6.", "Slip"],
        ["MEDIUM", "A 15 kN pull at 5.1 km/h from 30 kW at the axle is a tractive efficiency of about", ["71%", "50%", "85%", "60%"], "A", "21.25/30.", "Tractive efficiency"],
        ["HARD", "With a dynamic rear weight of 25 kN, the coefficient of traction is", ["0.6", "0.5", "1.67", "0.3"], "A", "15/25.", "Traction"],
        ["HARD", "Rolling resistance of 5% of a 30 kN tractor added to a 15 kN pull gives gross traction of", ["16.5 kN", "15 kN", "13.5 kN", "18 kN"], "A", "15 + 1.5.", "Traction"],
      ],
    },
    "Three-point hitch, steering and hydraulics": {
      lesson: [
        { id: "hitch", type: "text", heading: "Hitch control", body: "Draft control keeps implement draft constant by sensing link forces; position control holds the implement at a set height; mixed control blends both. In free-link operation the implement floats; in restrained-link operation its position is held by the hydraulics." },
        { id: "steer", type: "formula", label: "Steering and hydraulics", expression: "Ackermann: cot θ_o − cot θ_i = w/l;  pump flow Q = displacement × N × η_v;  cylinder force = pA;  hydraulic power = pQ" },
      ],
      mcqs: [
        ["EASY", "Draft control on a tractor hitch keeps", ["implement draft nearly constant", "speed constant", "engine temperature constant", "fuel flow constant"], "A", "Senses link force.", "Hitch control"],
        ["EASY", "In free-link operation, the implement", ["floats, following the ground", "is locked rigidly", "is lifted out of work", "drives the wheels"], "A", "No hydraulic restraint.", "Hitch control"],
        ["MEDIUM", "A 2 m wheelbase, 1.5 m track and 30° inner wheel angle need an outer angle of about", ["22°", "30°", "38°", "15°"], "A", "cot⁻¹(1.732 + 0.75).", "Ackermann"],
        ["MEDIUM", "A 20 cm³/rev pump at 2000 rpm with 90% volumetric efficiency delivers", ["36 L/min", "40 L/min", "3.6 L/min", "18 L/min"], "A", "20 × 2000 × 0.9 cm³.", "Hydraulics"],
        ["HARD", "An 80 mm lift cylinder at 160 bar exerts about", ["80 kN", "8 kN", "800 kN", "40 kN"], "A", "16 MPa × 5.03e-3 m².", "Hydraulics"],
        ["HARD", "Delivering 36 L/min at 160 bar needs hydraulic power of about", ["9.6 kW", "96 kW", "0.96 kW", "5.8 kW"], "A", "16e6 × 6e-4.", "Hydraulics"],
      ],
    },
    "Tractor testing, ergonomics and safety": {
      lesson: [
        { id: "test", type: "text", heading: "Testing", body: "Standard (OECD/BIS) tests measure PTO power and fuel consumption, drawbar pull and power at set slips, hydraulic lift capacity, turning, braking, noise and vibration." },
        { id: "safe", type: "text", heading: "Ergonomics and safety", body: "Rollover protective structures (ROPS) with seat belts, PTO shields, guards, anthropometric layout of controls and seats, and limits on noise (about 90 dB(A)) and whole-body vibration." },
        { id: "f", type: "formula", label: "Useful relations", expression: "PTO torque = P × 60/(2πN);  fuel use = SFC × P;  point-source noise falls 6 dB per doubling of distance" },
      ],
      mcqs: [
        ["EASY", "ROPS on tractors protect the operator in", ["rollovers", "rain", "dust only", "noise"], "A", "Rollover protective structure.", "Safety"],
        ["EASY", "PTO shafts must be fitted with", ["guards or shields", "brakes", "lights", "tyres"], "A", "Entanglement hazard.", "Safety"],
        ["MEDIUM", "30 kW at the 540 rpm PTO is a torque of about", ["531 N·m", "53 N·m", "5.3 kN·m", "265 N·m"], "A", "30 000 × 60/(2π × 540).", "Testing"],
        ["MEDIUM", "At 250 g/kWh, that output burns fuel of", ["7.5 kg/h", "0.75 kg/h", "75 kg/h", "12 kg/h"], "A", "0.25 × 30.", "Testing"],
        ["HARD", "Noise of 90 dB(A) at 1 m from a point source is, at 2 m, about", ["84 dB(A)", "87 dB(A)", "45 dB(A)", "80 dB(A)"], "A", "−6 dB per doubling.", "Ergonomics"],
        ["HARD", "Drawbar performance tests report pull and power at", ["specified wheel slips", "zero speed only", "engine idle", "maximum noise"], "A", "Standard conditions.", "Testing"],
      ],
    },
  },
};
