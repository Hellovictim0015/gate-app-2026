// AR · Building Services and Computer Applications in Architecture topics: lessons and practice MCQs (original
// content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_SERVICES: Record<string, Record<string, TopicContent>> = {
  "Building Services": {
    "Natural and mechanical ventilation": {
      lesson: [
        { id: "nat", type: "text", heading: "Natural ventilation", body: "Driven by wind (cross ventilation: inlets on the windward side, outlets leeward, ideally with outlets larger than inlets for higher indoor velocity) and buoyancy (stack effect). NBC requires openings of at least about one-tenth of the floor area for light and ventilation in habitable rooms." },
        { id: "f", type: "formula", label: "Air changes per hour", expression: "ACH = Q (m³/h)/room volume (m³)" },
        { id: "mech", type: "table", caption: "Mechanical systems", headers: ["System", "Use"], rows: [["Exhaust only", "Toilets, kitchens (negative pressure)"], ["Supply only", "Positive pressure (clean rooms, stair pressurisation)"], ["Balanced with heat recovery", "Energy-efficient fresh air (ERV/HRV)"]] },
        { id: "ex", type: "example", title: "Toilet exhaust", question: "A 5 × 4 × 3 m room has a 0.05 m³/s exhaust fan. ACH?", steps: ["Q = 0.05 × 3600 = 180 m³/h; V = 60 m³", "ACH = 180/60"], answer: "3 ACH" },
      ],
      mcqs: [
        ["EASY", "Cross ventilation is driven mainly by", ["wind pressure differences", "fans", "ducts", "humidity"], "A", "Windward/leeward.", "Natural"],
        ["EASY", "ACH stands for", ["air changes per hour", "air conditioning heat", "acoustic coefficient", "average comfort hours"], "A", "Ventilation rate.", "Metrics"],
        ["MEDIUM", "A 60 m³ room with 180 m³/h exhaust has", ["3 ACH", "0.33 ACH", "180 ACH", "6 ACH"], "A", "180/60.", "Metrics"],
        ["MEDIUM", "Indoor air velocity is increased when outlets are", ["larger than inlets", "smaller than inlets", "absent", "on the same wall"], "A", "Venturi effect.", "Natural"],
        ["HARD", "Toilets and kitchens are kept at", ["negative pressure via exhaust", "positive pressure", "sealed with no air", "high humidity"], "A", "Contain odours.", "Mechanical"],
        ["HARD", "NBC's minimum opening area for habitable rooms is about", ["1/10 of floor area", "1/2 of floor area", "1/50 of floor area", "equal to floor area"], "A", "Light and ventilation.", "Codes"],
      ],
    },
    "HVAC design principles and air-conditioning systems": {
      lesson: [
        { id: "cyc", type: "text", heading: "Principles", body: "Vapour-compression refrigeration: compressor → condenser (rejects heat) → expansion valve → evaporator (absorbs heat). Cooling load combines sensible (temperature) and latent (moisture) gains from envelope, solar, people, lighting, equipment and fresh air. 1 tonne of refrigeration (TR) = 3.517 kW. Efficiency: COP = cooling/power input; EER." },
        { id: "sys", type: "table", caption: "Systems", headers: ["System", "Use"], rows: [["Window and split units", "Individual rooms"], ["Packaged units", "Small commercial spaces"], ["VRF / VRV", "Multiple indoor units on refrigerant piping with variable flow"], ["Central chilled-water plant", "Chillers, cooling towers, AHUs and FCUs for large buildings"], ["Evaporative coolers", "Hot-dry climates"], ["Radiant cooling", "Chilled slabs or panels with dedicated outdoor air"]] },
        { id: "ex", type: "example", title: "Sizing", question: "Cooling load 70 kW. Express in TR.", steps: ["70/3.517"], answer: "≈ 20 TR" },
      ],
      mcqs: [
        ["EASY", "1 tonne of refrigeration equals about", ["3.5 kW", "1 kW", "12 kW", "0.35 kW"], "A", "12,000 BTU/h.", "Units"],
        ["EASY", "The component rejecting heat to outside is the", ["condenser", "evaporator", "expansion valve", "AHU filter"], "A", "Refrigeration cycle.", "Principles"],
        ["MEDIUM", "A 70 kW cooling load corresponds to about", ["20 TR", "70 TR", "7 TR", "250 TR"], "A", "70/3.517.", "Units"],
        ["MEDIUM", "Moisture removal relates to", ["latent load", "sensible load", "lighting load", "structural load"], "A", "Dehumidification.", "Loads"],
        ["HARD", "Large buildings typically use", ["central chilled-water systems with AHUs", "window units", "ceiling fans only", "evaporative coolers only"], "A", "Scale.", "Systems"],
        ["HARD", "VRF systems vary", ["refrigerant flow to multiple indoor units", "water flow only", "air density", "duct size"], "A", "Variable refrigerant flow.", "Systems"],
      ],
    },
    "Building water supply and distribution": {
      lesson: [
        { id: "dem", type: "text", heading: "Demand and storage", body: "NBC suggests about 135 litres per capita per day for residences in cities with full flushing (more for large metros), with lower figures for other building types per occupant. Supply from the municipal main fills an underground sump; pumps lift water to an overhead tank, from which down-takes feed fixtures by gravity. Hydropneumatic systems maintain pressure without overhead tanks. Tall buildings are divided into pressure zones with intermediate tanks or pressure-reducing valves." },
        { id: "ex", type: "example", title: "Daily demand", question: "An apartment block houses 100 people at 135 lpcd.", steps: ["100 × 135"], answer: "13,500 litres per day" },
        { id: "pipe", type: "callout", variant: "note", body: "Materials: CPVC and PPR for hot and cold water, GI (older), HDPE for underground lines. Separate flushing water (recycled) reduces potable demand." },
      ],
      mcqs: [
        ["EASY", "NBC's residential water demand for cities with full flushing is about", ["135 lpcd", "40 lpcd", "500 lpcd", "10 lpcd"], "A", "Norm.", "Demand"],
        ["EASY", "Water is pumped from the sump to the", ["overhead tank", "septic tank", "soak pit", "manhole"], "A", "Gravity distribution.", "Systems"],
        ["MEDIUM", "100 residents at 135 lpcd need daily", ["13,500 L", "1350 L", "135,000 L", "135 L"], "A", "100 × 135.", "Computation"],
        ["MEDIUM", "A system maintaining pressure without an overhead tank is", ["hydropneumatic", "gravity", "siphonic", "septic"], "A", "Pressure vessel.", "Systems"],
        ["HARD", "Tall buildings use pressure zones to", ["avoid excessive pressure at lower floors", "increase pressure everywhere", "save pipes only", "store fire water"], "A", "Static head.", "Systems"],
        ["HARD", "A pipe material suited to hot water supply is", ["CPVC", "uPVC (SWR)", "stoneware", "asbestos cement"], "A", "Temperature rating.", "Materials"],
      ],
    },
    "Rainwater harvesting in buildings": {
      lesson: [
        { id: "f", type: "formula", label: "Harvesting potential", expression: "V = A × R × C;  A catchment area (m²), R annual rainfall (m), C runoff coefficient (roofs ≈ 0.75–0.9)" },
        { id: "ex", type: "example", title: "Roof catchment", question: "Roof 100 m², rainfall 800 mm, C = 0.8.", steps: ["V = 100 × 0.8 × 0.8 = 64 m³"], answer: "64,000 litres per year" },
        { id: "sys", type: "text", heading: "Components", body: "Catchment, gutters and down pipes, first-flush diverter, filter (sand, gravel, charcoal), storage tank or recharge structure (recharge pits, trenches, recharge wells, abandoned bore wells). Many Indian bye-laws mandate rooftop RWH above specified plot sizes." },
      ],
      mcqs: [
        ["EASY", "Rainwater potential is calculated as", ["area × rainfall × runoff coefficient", "area × population", "rainfall/area", "roof height × area"], "A", "Formula.", "Computation"],
        ["EASY", "The first-flush device", ["diverts the initial dirty runoff", "pumps water up", "heats water", "stores sludge"], "A", "Quality.", "Components"],
        ["MEDIUM", "A 100 m² roof with 800 mm rain and C = 0.8 yields about", ["64,000 L", "80,000 L", "6400 L", "640 L"], "A", "64 m³.", "Computation"],
        ["MEDIUM", "A typical runoff coefficient for a concrete roof is", ["0.8–0.9", "0.1", "0.3", "1.5"], "A", "Impervious.", "Coefficients"],
        ["HARD", "Recharge pits are filled with", ["graded boulders, gravel and sand", "clay", "plastic", "concrete"], "A", "Filter media.", "Components"],
        ["HARD", "A lawn has a lower runoff coefficient than a roof because", ["it absorbs and infiltrates more water", "it is darker", "it is flat", "it is warmer"], "A", "Pervious.", "Coefficients"],
      ],
    },
    "Sanitary fittings, plumbing and drainage systems": {
      lesson: [
        { id: "traps", type: "text", heading: "Traps and venting", body: "Traps (P, S, Q, floor, gully, bottle) hold a water seal (typically 50 mm for WCs) to stop sewer gases. Venting prevents seal loss by siphonage and back-pressure. Systems: two-pipe (separate soil and waste stacks, each vented), one-pipe (combined, with vent), and single-stack (combined, unvented branches with design limits)." },
        { id: "tab", type: "table", caption: "Drainage practice", headers: ["Item", "Practice"], rows: [["House drain gradient", "About 1 in 40 to 1 in 60 for 100 mm pipes"], ["Inspection chambers", "At junctions, changes of direction and at intervals"], ["Intercepting trap", "Between house drain and public sewer"], ["Soil pipe", "Carries WC and urinal discharge"], ["Waste pipe", "Carries sink, basin and bath water"]] },
      ],
      mcqs: [
        ["EASY", "Traps prevent", ["sewer gases entering buildings", "water supply", "rainwater", "pressure loss"], "A", "Water seal.", "Traps"],
        ["EASY", "A pipe carrying WC discharge is a", ["soil pipe", "waste pipe", "vent pipe", "rain pipe"], "A", "Definition.", "Pipes"],
        ["MEDIUM", "The plumbing system with separate soil and waste stacks is", ["two-pipe system", "one-pipe system", "single-stack", "siphonic system"], "A", "Definition.", "Systems"],
        ["MEDIUM", "A common gradient for a 100 mm house drain is", ["1 in 40 to 1 in 60", "1 in 5", "1 in 500", "horizontal"], "A", "Self-cleansing.", "Drainage"],
        ["HARD", "Loss of trap seal due to water flowing past in the stack is", ["induced siphonage", "back-pressure only", "evaporation", "capillary action"], "A", "Venting prevents.", "Venting"],
        ["HARD", "The trap between the house drain and public sewer is the", ["intercepting trap", "gully trap", "bottle trap", "P-trap"], "A", "Last trap.", "Traps"],
      ],
    },
    "Sewage disposal for buildings: septic tanks and soak pits": {
      lesson: [
        { id: "st", type: "text", heading: "Septic tank", body: "Where no sewer exists, a watertight septic tank retains sewage for about 1–2 days: solids settle and are anaerobically digested; scum floats. Typical proportions: length 2–4 times width, minimum depth about 1 m below the outlet invert, with free board; desludging every 1–3 years. Effluent is still polluted and goes to a soak pit, dispersion trench or further treatment (e.g. anaerobic filter)." },
        { id: "tab", type: "table", caption: "Disposal options", headers: ["Option", "Condition"], rows: [["Soak pit", "Porous soil, deep water table"], ["Dispersion trench", "Larger flows, shallow permeable layer"], ["Twin-pit pour-flush latrine", "Rural sanitation; alternate pits"], ["Bio-toilets / DEWATS", "Decentralised treatment"]] },
      ],
      mcqs: [
        ["EASY", "Treatment in a septic tank is mainly", ["anaerobic", "aerobic", "chemical", "thermal"], "A", "Sealed tank.", "Septic tank"],
        ["EASY", "Septic tank effluent is usually discharged to", ["a soak pit or dispersion trench", "a river directly", "a drinking well", "the roof"], "A", "Further treatment.", "Disposal"],
        ["MEDIUM", "Typical detention time in a septic tank is about", ["1–2 days", "1 hour", "30 days", "6 months"], "A", "Settling and digestion.", "Septic tank"],
        ["MEDIUM", "Septic tanks need periodic", ["desludging", "chlorination only", "aeration", "painting"], "A", "Accumulated sludge.", "Maintenance"],
        ["HARD", "Soak pits are unsuitable where", ["the water table is high or soil is impervious", "soil is sandy", "rainfall is low", "plots are large"], "A", "Contamination risk.", "Disposal"],
        ["HARD", "Twin-pit pour-flush latrines allow", ["one pit to rest and decompose while the other is used", "aerobic treatment", "no water use", "direct reuse of sewage"], "A", "Alternation.", "Disposal"],
      ],
    },
    "Electrification of buildings": {
      lesson: [
        { id: "sup", type: "text", heading: "Supply and distribution", body: "Low-voltage supply in India: 230 V single-phase and 415 V three-phase at 50 Hz. Large buildings take 11 kV supply through an HT panel and transformer (11 kV/433 V), then LT panels, rising mains or busbars, distribution boards and final circuits. Backup: DG sets and UPS." },
        { id: "prot", type: "table", caption: "Protection", headers: ["Device", "Function"], rows: [["MCB", "Overload and short-circuit protection"], ["RCCB / ELCB (30 mA)", "Earth-leakage protection against shock"], ["Fuses", "Simple overcurrent protection"], ["Earthing (pipe, plate)", "Safe path for fault current"], ["Lightning protection", "Air terminals and down conductors to earth"]] },
      ],
      mcqs: [
        ["EASY", "Domestic single-phase supply in India is", ["230 V, 50 Hz", "110 V, 60 Hz", "415 V, 60 Hz", "11 kV"], "A", "Standard.", "Supply"],
        ["EASY", "An MCB protects against", ["overload and short circuit", "earth leakage only", "lightning", "low voltage"], "A", "Miniature circuit breaker.", "Protection"],
        ["MEDIUM", "An RCCB rated 30 mA mainly protects against", ["electric shock from earth leakage", "overload", "voltage surges", "power failure"], "A", "Residual current.", "Protection"],
        ["MEDIUM", "Three-phase line voltage in India is about", ["415 V", "230 V", "11 kV", "110 V"], "A", "√3 × 240.", "Supply"],
        ["HARD", "A large commercial building typically receives supply at", ["11 kV through its own transformer", "230 V only", "110 V", "66 kV directly to sockets"], "A", "HT supply.", "Supply"],
        ["HARD", "Plate and pipe electrodes are used for", ["earthing", "lightning air terminals", "metering", "switching"], "A", "Earth connection.", "Protection"],
      ],
    },
    "Illumination and lighting design": {
      lesson: [
        { id: "units", type: "table", caption: "Quantities", headers: ["Quantity", "Unit"], rows: [["Luminous flux", "lumen (lm)"], ["Illuminance", "lux = lm/m²"], ["Luminous intensity", "candela (cd)"], ["Luminance", "cd/m²"], ["Efficacy", "lm/W (LED ≈ 100–150)"], ["Colour temperature", "kelvin (warm < 3300 K, cool > 5000 K)"]] },
        { id: "f", type: "formula", label: "Lumen method", expression: "N = (E × A)/(F × n × UF × MF);  E illuminance, A area, F lumens per lamp, n lamps per luminaire, UF utilisation and MF maintenance factors" },
        { id: "ex", type: "example", title: "Office", question: "E = 300 lux, A = 50 m², F = 3000 lm, n = 1, UF = 0.5, MF = 0.8.", steps: ["N = 15,000/1200 = 12.5"], answer: "13 luminaires" },
        { id: "lev", type: "callout", variant: "note", body: "Typical recommended illuminance: corridors ≈ 100 lux, offices ≈ 300–500 lux, drawing offices ≈ 750 lux. Inverse-square law: E = I/d² on a surface normal to the source." },
      ],
      mcqs: [
        ["EASY", "Illuminance is measured in", ["lux", "lumen", "candela", "kelvin"], "A", "lm/m².", "Units"],
        ["EASY", "Lamp efficacy is expressed in", ["lumens per watt", "lux per watt", "candela", "watts per m²"], "A", "Output per input.", "Units"],
        ["MEDIUM", "Using the lumen method with E = 300, A = 50, F = 3000, UF = 0.5, MF = 0.8, the luminaires needed are", ["13", "5", "25", "8"], "A", "12.5 → 13.", "Computation"],
        ["MEDIUM", "A typical office illuminance is", ["300–500 lux", "50 lux", "2000 lux", "10 lux"], "A", "Norms.", "Levels"],
        ["HARD", "A point source of 1000 cd gives on a surface 2 m away (normal incidence)", ["250 lux", "500 lux", "1000 lux", "125 lux"], "A", "I/d².", "Inverse square"],
        ["HARD", "A lamp described as 2700 K appears", ["warm (yellowish)", "cool (bluish)", "daylight white", "ultraviolet"], "A", "Low CCT.", "Colour"],
      ],
    },
    "Acoustics in buildings": {
      lesson: [
        { id: "f", type: "formula", label: "Sabine's formula", expression: "RT₆₀ = 0.161 V/A;  V room volume (m³), A total absorption = Σ αᵢSᵢ (m² sabins)" },
        { id: "ex", type: "example", title: "Lecture hall", question: "V = 1000 m³, A = 200 m² sabins.", steps: ["RT = 0.161 × 1000/200"], answer: "≈ 0.8 s (suitable for speech)" },
        { id: "tab", type: "table", caption: "Key facts", headers: ["Topic", "Rule"], rows: [["Optimum RT", "Speech ≈ 0.5–1 s; music ≈ 1.5–2 s"], ["Adding equal sources", "Two equal sources: +3 dB"], ["Distance (point source, free field)", "−6 dB per doubling of distance"], ["Mass law", "Transmission loss rises ≈ 6 dB per doubling of mass"], ["Echo", "Reflection delayed > ≈ 50 ms (≈ 17 m extra path)"], ["Defects", "Echoes, flutter echo, focusing by concave surfaces, dead spots"]] },
      ],
      mcqs: [
        ["EASY", "Sabine's formula gives", ["reverberation time", "sound intensity", "noise level", "frequency"], "A", "RT60.", "Sabine"],
        ["EASY", "Optimum reverberation for speech is about", ["0.5–1 s", "3–4 s", "0.05 s", "10 s"], "A", "Intelligibility.", "RT"],
        ["MEDIUM", "V = 1000 m³ and A = 200 sabins give RT of about", ["0.8 s", "8 s", "0.08 s", "1.6 s"], "A", "0.161 × 5.", "Sabine"],
        ["MEDIUM", "Two equal sound sources together raise the level by about", ["3 dB", "6 dB", "10 dB", "double the dB"], "A", "Logarithmic sum.", "Decibels"],
        ["HARD", "An echo is perceived when the reflected path exceeds the direct path by about", ["17 m", "1 m", "100 m", "5 m"], "A", "50 ms × 343 m/s.", "Defects"],
        ["HARD", "Doubling the mass of a wall raises its sound insulation by about", ["6 dB", "3 dB", "20 dB", "1 dB"], "A", "Mass law.", "Insulation"],
      ],
    },
    "Lifts and escalators": {
      lesson: [
        { id: "lift", type: "text", heading: "Lifts", body: "Types: electric traction (geared, gearless, machine-room-less) and hydraulic (low-rise). Design parameters: capacity (persons at about 68 kg each), rated speed, average waiting interval (offices ≈ 25–30 s), five-minute handling capacity (offices ≈ 12–15% of population) and round-trip time. NBC requires lifts in taller buildings (above 15 m) and a fire lift in high-rise buildings." },
        { id: "esc", type: "table", caption: "Escalators and travelators", headers: ["Parameter", "Typical value"], rows: [["Inclination", "30° (35° for short rises)"], ["Speed", "≈ 0.5 m/s"], ["Step widths", "600, 800, 1000 mm"], ["Use", "Heavy continuous flows: malls, metros, airports"], ["Travelators", "Horizontal or ≤ 12° inclined moving walks"]] },
      ],
      mcqs: [
        ["EASY", "Hydraulic lifts are suited to", ["low-rise buildings", "skyscrapers", "very high speeds", "long travel distances"], "A", "Ram length.", "Lifts"],
        ["EASY", "The standard escalator inclination is", ["30°", "45°", "15°", "60°"], "A", "Common.", "Escalators"],
        ["MEDIUM", "A typical average waiting interval for offices is about", ["25–30 s", "2 minutes", "5 s", "10 minutes"], "A", "Service quality.", "Lifts"],
        ["MEDIUM", "The typical escalator speed is about", ["0.5 m/s", "2.5 m/s", "0.05 m/s", "5 m/s"], "A", "Safety.", "Escalators"],
        ["HARD", "Lift design assumes a passenger mass of about", ["68 kg", "100 kg", "50 kg", "80 kg exactly"], "A", "Standards.", "Lifts"],
        ["HARD", "A lift reserved for firefighters in high-rise buildings is the", ["fire lift", "service lift", "dumbwaiter", "goods lift"], "A", "NBC Part 4.", "Lifts"],
      ],
    },
    "Fire detection and firefighting systems": {
      lesson: [
        { id: "det", type: "text", heading: "Detection and alarm", body: "Smoke detectors (photoelectric/optical, ionisation), heat detectors (fixed-temperature, rate-of-rise), flame and beam detectors, manual call points and addressable fire alarm panels." },
        { id: "sup", type: "table", caption: "Suppression", headers: ["System", "Notes"], rows: [["Sprinklers", "Glass bulb bursts at a set temperature (red ≈ 68 °C); wet, dry, pre-action, deluge"], ["Wet riser / downcomer", "Fixed pipes with landing valves for fire service hoses"], ["Hose reels", "First-aid firefighting by occupants"], ["Yard hydrants", "External fire service connection"], ["Fire pumps", "Main (electric), standby (diesel), jockey (maintains pressure)"], ["Clean agents / CO₂", "Data and electrical rooms"]] },
        { id: "cls", type: "callout", variant: "note", body: "Fire classes: A ordinary solids, B flammable liquids, C gases, D metals; electrical fires need non-conductive agents such as CO₂." },
      ],
      mcqs: [
        ["EASY", "A pump that keeps firefighting mains pressurised is the", ["jockey pump", "main pump", "diesel pump", "booster for drinking water"], "A", "Small pump.", "Pumps"],
        ["EASY", "Class B fires involve", ["flammable liquids", "wood and paper", "metals", "gases"], "A", "Classification.", "Classes"],
        ["MEDIUM", "A red sprinkler bulb typically operates at about", ["68 °C", "30 °C", "141 °C", "200 °C"], "A", "Colour code.", "Sprinklers"],
        ["MEDIUM", "Server rooms are best protected by", ["clean-agent gas systems", "water sprinklers only", "sand buckets", "foam"], "A", "No water damage.", "Suppression"],
        ["HARD", "A system in which all heads are open and water flows when a valve trips is a", ["deluge system", "wet sprinkler", "hose reel", "downcomer"], "A", "High-hazard areas.", "Sprinklers"],
        ["HARD", "Rate-of-rise detectors respond to", ["a rapid increase in temperature", "smoke particles", "flame flicker", "gas leaks"], "A", "Heat detection.", "Detection"],
      ],
    },
    "Building automation, safety and security systems": {
      lesson: [
        { id: "bms", type: "text", heading: "Building management systems", body: "A BMS (or IBMS) monitors and controls HVAC, lighting, pumps, lifts, energy meters, fire alarms and security from a central interface, using sensors, controllers (DDC) and open protocols such as BACnet, Modbus, KNX and LonWorks. Benefits: energy savings, fault detection, scheduling and data for facility management." },
        { id: "sec", type: "table", caption: "Safety and security", headers: ["System", "Function"], rows: [["CCTV / video surveillance", "Monitoring and recording"], ["Access control", "Cards, biometrics, turnstiles"], ["Intrusion detection", "Motion and door sensors, alarms"], ["Public address and voice evacuation", "Emergency communication"], ["Gas leak detection", "Kitchens and plant rooms"]] },
      ],
      mcqs: [
        ["EASY", "A BMS integrates", ["control and monitoring of building systems", "only lighting", "structural design", "water treatment chemistry"], "A", "Central control.", "BMS"],
        ["EASY", "Card readers and biometrics are part of", ["access control", "HVAC", "plumbing", "acoustics"], "A", "Security.", "Security"],
        ["MEDIUM", "An open communication protocol widely used in building automation is", ["BACnet", "HTTP only", "IFC", "STL"], "A", "ASHRAE standard.", "Protocols"],
        ["MEDIUM", "Voice evacuation systems are used for", ["emergency announcements", "music only", "intercom between flats", "lift control"], "A", "Safety.", "Security"],
        ["HARD", "Direct digital controllers (DDC) in a BMS", ["execute control logic locally from sensor inputs", "replace sensors", "are mechanical valves", "only record video"], "A", "Field controllers.", "BMS"],
        ["HARD", "KNX is primarily a protocol for", ["home and building automation", "structural analysis", "GIS", "3D printing"], "A", "European standard.", "Protocols"],
      ],
    },
    "Services for hospitals, stadiums and high-rise buildings": {
      lesson: [
        { id: "tab", type: "table", caption: "Special requirements", headers: ["Building", "Services"], rows: [["Hospitals", "Medical gases (oxygen, vacuum, nitrous oxide, air), HEPA-filtered operating theatres at positive pressure with high air change rates, negative-pressure isolation rooms, uninterrupted power, biomedical waste handling, nurse call"], ["Indoor stadiums", "Large-volume HVAC, sports and broadcast lighting, acoustics and PA, crowd egress, scoreboard and media systems"], ["High-rise buildings", "Pressurised staircases and lift lobbies, fire lifts, refuge areas, pressure zoning of water, transfer tanks, service floors, wind-tolerant façades"]] },
      ],
      mcqs: [
        ["EASY", "Operating theatres are kept at", ["positive pressure", "negative pressure", "atmospheric pressure", "variable random pressure"], "A", "Keep contaminants out.", "Hospitals"],
        ["EASY", "Infectious isolation rooms are kept at", ["negative pressure", "positive pressure", "no ventilation", "high humidity"], "A", "Contain pathogens.", "Hospitals"],
        ["MEDIUM", "Stair pressurisation in high-rise buildings aims to", ["keep smoke out of escape routes", "increase cooling", "raise water pressure", "reduce lift use"], "A", "Smoke control.", "High-rise"],
        ["MEDIUM", "HEPA filters are used in", ["operating theatres", "septic tanks", "electrical panels", "rainwater pits"], "A", "Particulate removal.", "Hospitals"],
        ["HARD", "Floors dedicated to plant and transfer tanks in tall buildings are", ["service floors", "refuge areas only", "podiums", "basements only"], "A", "Mechanical floors.", "High-rise"],
        ["HARD", "Broadcast-quality lighting in stadiums is specified mainly by", ["vertical illuminance and uniformity", "colour of seats", "ceiling height", "acoustic RT"], "A", "TV cameras.", "Stadiums"],
      ],
    },
  },

  "Computer Applications in Architecture": {
    "Computational methods, pattern recognition and simulation": {
      lesson: [
        { id: "m", type: "text", heading: "Methods", body: "Computation in architecture uses algorithms (step-by-step procedures), optimisation (linear programming, genetic algorithms that evolve solutions by selection, crossover and mutation), simulation (energy, daylight, crowd movement through agent-based models) and pattern recognition (classifying images or spatial configurations). Data analytics finds trends in sensor, survey or urban data." },
        { id: "ss", type: "table", caption: "Space syntax (Hillier and Hanson, 1984)", headers: ["Concept", "Meaning"], rows: [["Axial map", "Fewest longest lines of sight covering open space"], ["Integration", "How accessible a space is from all others (predicts movement)"], ["Connectivity", "Number of directly connected spaces"], ["Depth", "Steps from a reference space"]] },
      ],
      mcqs: [
        ["EASY", "An algorithm is", ["a step-by-step procedure", "a type of material", "a drawing scale", "a structural element"], "A", "Definition.", "Methods"],
        ["EASY", "Genetic algorithms evolve solutions through", ["selection, crossover and mutation", "random drawing only", "manual sketching", "finite elements"], "A", "Evolutionary.", "Optimisation"],
        ["MEDIUM", "Space syntax was developed by", ["Bill Hillier and Julienne Hanson", "Kevin Lynch", "Christopher Alexander", "George Stiny"], "A", "1984.", "Space syntax"],
        ["MEDIUM", "Simulating individual pedestrians following rules is", ["agent-based modelling", "finite element analysis", "ray tracing", "linear regression"], "A", "Crowd simulation.", "Simulation"],
        ["HARD", "In space syntax, highly integrated streets tend to", ["attract more movement", "be empty", "be dead ends", "have less retail"], "A", "Natural movement.", "Space syntax"],
        ["HARD", "Classifying land cover from satellite images is an example of", ["pattern recognition", "parametric modelling", "shape grammar", "BIM"], "A", "Classification.", "Pattern recognition"],
      ],
    },
    "Computer applications in design and performance analysis": {
      lesson: [
        { id: "tab", type: "table", caption: "Tools", headers: ["Purpose", "Examples"], rows: [["Drafting and modelling", "AutoCAD, SketchUp, Rhino, Revit, ArchiCAD"], ["Energy and daylight", "EnergyPlus, DesignBuilder, IES-VE, Ladybug and Honeybee, Radiance"], ["Structural", "STAAD.Pro, ETABS, SAP2000"], ["Airflow", "CFD tools"], ["Urban / GIS", "QGIS, ArcGIS"]] },
        { id: "wf", type: "text", heading: "Integrated workflow", body: "Early-stage analysis (massing, orientation, shading) has the greatest influence on performance at the lowest cost; interoperability through formats such as IFC, gbXML and DXF links design and analysis tools." },
      ],
      mcqs: [
        ["EASY", "STAAD.Pro and ETABS are used for", ["structural analysis", "rendering", "GIS", "acoustics only"], "A", "Structural.", "Tools"],
        ["EASY", "Ladybug and Honeybee are plug-ins for", ["environmental analysis in Grasshopper", "structural design in ETABS", "cost estimation", "GIS"], "A", "Rhino ecosystem.", "Tools"],
        ["MEDIUM", "Design decisions influence performance most cheaply at the", ["early design stage", "construction stage", "occupancy stage", "demolition stage"], "A", "MacLeamy curve.", "Workflow"],
        ["MEDIUM", "gbXML is a format for exchanging", ["building energy model data", "images", "survey data", "G-code"], "A", "Green building XML.", "Interoperability"],
        ["HARD", "Radiance is primarily a", ["physically based lighting simulation engine", "structural solver", "CFD solver", "cost database"], "A", "Daylight.", "Tools"],
        ["HARD", "DXF is mainly used to exchange", ["2D and 3D CAD drawings", "energy loads", "bills of quantities", "point clouds only"], "A", "AutoCAD format.", "Interoperability"],
      ],
    },
    "3D modelling, BIM and rendering": {
      lesson: [
        { id: "bim", type: "text", heading: "BIM", body: "Building Information Modelling creates an object-based, data-rich model shared across disciplines throughout the lifecycle. Dimensions: 3D geometry, 4D time (scheduling), 5D cost, 6D sustainability/energy, 7D facility management. Level of development (LOD 100–500) defines model detail and reliability. IFC (buildingSMART) is the open exchange format; clash detection finds conflicts between services and structure." },
        { id: "ren", type: "table", caption: "Modelling and rendering", headers: ["Term", "Meaning"], rows: [["NURBS", "Precise free-form curves and surfaces (Rhino)"], ["Mesh", "Polygonal surfaces for visualisation and fabrication"], ["Ray tracing", "Simulates light paths for realistic images"], ["Global illumination", "Includes indirect bounced light"], ["Real-time rendering", "Game engines: Unreal, Twinmotion, Enscape"]] },
      ],
      mcqs: [
        ["EASY", "BIM stands for", ["Building Information Modelling", "Basic Interior Measurement", "Building Integrated Materials", "Bulk Item Management"], "A", "Definition.", "BIM"],
        ["EASY", "4D BIM adds", ["time (scheduling)", "cost", "facility management", "energy"], "A", "Dimensions.", "BIM"],
        ["MEDIUM", "The open BIM exchange format is", ["IFC", "DWG", "PDF", "JPEG"], "A", "buildingSMART.", "Interoperability"],
        ["MEDIUM", "Identifying where a duct passes through a beam in a model is", ["clash detection", "rendering", "ray tracing", "LOD"], "A", "Coordination.", "BIM"],
        ["HARD", "5D BIM links the model to", ["cost", "time", "facility management", "sustainability"], "A", "Quantities and estimates.", "BIM"],
        ["HARD", "Global illumination in rendering accounts for", ["indirect light bounced between surfaces", "only direct sunlight", "shadows only", "texture mapping"], "A", "Realism.", "Rendering"],
      ],
    },
    "Virtual and augmented reality": {
      lesson: [
        { id: "def", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Virtual reality (VR)", "Fully immersive digital environment via head-mounted display"], ["Augmented reality (AR)", "Digital content overlaid on the real world (phones, glasses)"], ["Mixed reality (MR)", "Digital objects interact with the real environment"], ["Digital twin", "Live digital replica of a physical asset fed by sensors"]] },
        { id: "use", type: "text", heading: "Uses in architecture", body: "Client walkthroughs and design reviews at true scale, testing wayfinding and accessibility, on-site AR overlays of BIM for installation and inspection, training, and public participation. Issues include motion sickness, model optimisation and hardware cost." },
      ],
      mcqs: [
        ["EASY", "A fully immersive environment through a headset is", ["virtual reality", "augmented reality", "BIM", "CAD"], "A", "Definition.", "Terms"],
        ["EASY", "Overlaying digital information on a live camera view is", ["augmented reality", "virtual reality", "rendering", "GIS"], "A", "Definition.", "Terms"],
        ["MEDIUM", "A live digital replica updated by sensors is a", ["digital twin", "mood board", "render", "point cloud only"], "A", "Operations.", "Terms"],
        ["MEDIUM", "On-site AR is useful for", ["comparing installed work with the BIM model", "structural analysis", "cost estimation only", "material testing"], "A", "Overlay.", "Uses"],
        ["HARD", "A common problem with VR walkthroughs is", ["motion sickness from latency or movement", "no sense of scale", "inability to show colour", "requiring paper drawings"], "A", "Comfort.", "Issues"],
        ["HARD", "Mixed reality differs from AR in that digital objects", ["interact with and are anchored to real surroundings", "replace the real world entirely", "are only 2D", "cannot move"], "A", "Spatial mapping.", "Terms"],
      ],
    },
    "Parametric design, shape grammar and generative design": {
      lesson: [
        { id: "par", type: "text", heading: "Parametric design", body: "Geometry is defined by parameters and relationships, so changing an input updates the whole model. Tools: Grasshopper (Rhino), Dynamo (Revit), Generative Components. Parametricism (Patrik Schumacher, Zaha Hadid Architects) treats this as a style." },
        { id: "sg", type: "table", caption: "Rule-based and generative methods", headers: ["Method", "Idea"], rows: [["Shape grammar (Stiny and Gips, 1972)", "Rules replace shapes to generate designs; e.g. the Palladian villa grammar"], ["L-systems", "Recursive rewriting rules for branching forms"], ["Cellular automata", "Grid cells change state by neighbour rules"], ["Evolutionary design", "Genetic algorithms optimise against objectives"], ["Generative design", "Software produces many options from goals and constraints for designers to choose"]] },
      ],
      mcqs: [
        ["EASY", "Grasshopper is a visual programming tool for", ["Rhino", "Revit", "AutoCAD only", "QGIS"], "A", "Plug-in.", "Tools"],
        ["EASY", "In parametric models, changing a parameter", ["updates dependent geometry automatically", "deletes the model", "has no effect", "requires redrawing everything"], "A", "Associativity.", "Parametric"],
        ["MEDIUM", "Shape grammars were introduced by", ["Stiny and Gips", "Hillier and Hanson", "Venturi and Scott Brown", "Frazer and Pask"], "A", "1972.", "Shape grammar"],
        ["MEDIUM", "Dynamo is a visual programming tool associated with", ["Revit", "Rhino", "SketchUp", "Photoshop"], "A", "Autodesk.", "Tools"],
        ["HARD", "The term parametricism was coined by", ["Patrik Schumacher", "Greg Lynn", "Peter Eisenman", "Rem Koolhaas"], "A", "2008.", "Parametric"],
        ["HARD", "L-systems are well suited to generating", ["branching, plant-like forms", "orthogonal grids only", "cost estimates", "floor plans from text"], "A", "Lindenmayer.", "Generative"],
      ],
    },
    "Visual communication and UI/UX design": {
      lesson: [
        { id: "vc", type: "text", heading: "Visual communication", body: "Graphic principles: hierarchy, alignment, contrast, repetition, proximity and white space; typography (serif/sans, size, leading). Colour models: RGB is additive (screens), CMYK subtractive (print). Raster images are pixel-based (resolution ≈ 300 dpi for print); vector graphics scale without loss." },
        { id: "ux", type: "table", caption: "UI/UX", headers: ["Concept", "Meaning"], rows: [["UX design", "User research, personas, journeys, wireframes, prototypes, usability tests"], ["UI design", "Visual and interactive layer: layouts, controls, feedback"], ["Nielsen's heuristics", "e.g. visibility of system status, consistency, error prevention"], ["Fitts's law", "Time to reach a target grows with distance and falls with target size"]] },
      ],
      mcqs: [
        ["EASY", "The colour model for printing is", ["CMYK", "RGB", "HSV only", "Lab only"], "A", "Subtractive.", "Colour"],
        ["EASY", "Graphics that scale without losing quality are", ["vector", "raster", "JPEG", "bitmap"], "A", "Mathematical paths.", "Formats"],
        ["MEDIUM", "A typical print resolution is about", ["300 dpi", "72 dpi", "10 dpi", "3000 dpi"], "A", "Print standard.", "Formats"],
        ["MEDIUM", "Low-fidelity layouts used early in UX design are", ["wireframes", "renders", "construction drawings", "BIM models"], "A", "Skeleton.", "UX"],
        ["HARD", "Fitts's law implies that important buttons should be", ["large and close to the user's focus", "small and far away", "hidden", "monochrome"], "A", "Target acquisition.", "UX"],
        ["HARD", "'Visibility of system status' is one of", ["Nielsen's usability heuristics", "Gestalt laws", "Vitruvian principles", "Lynch's elements"], "A", "Ten heuristics.", "UX"],
      ],
    },
    "Digital fabrication: CNC and 3D printing": {
      lesson: [
        { id: "tab", type: "table", caption: "Processes", headers: ["Process", "Type"], rows: [["CNC milling and routing", "Subtractive: cutting material away"], ["Laser and water-jet cutting", "Subtractive 2D profiles"], ["FDM (fused deposition)", "Additive: extruded thermoplastic"], ["SLA (stereolithography)", "Additive: UV-cured resin"], ["SLS (selective laser sintering)", "Additive: fused powder"], ["3D concrete printing", "Additive: extruded cementitious layers"], ["Robotic fabrication", "Multi-axis arms for assembly, cutting, bending"]] },
        { id: "wf", type: "text", heading: "Workflow", body: "Digital model → CAM software → toolpaths or slices → machine code (G-code) → fabrication. STL (triangulated mesh) is the common 3D printing format. File-to-factory workflows enable mass customisation." },
      ],
      mcqs: [
        ["EASY", "CNC milling is a", ["subtractive process", "additive process", "casting process", "manual process"], "A", "Removes material.", "Processes"],
        ["EASY", "3D printing is", ["additive manufacturing", "subtractive manufacturing", "forging", "welding"], "A", "Layer by layer.", "Processes"],
        ["MEDIUM", "The common mesh format for 3D printing is", ["STL", "DWG", "IFC", "PDF"], "A", "Triangles.", "Formats"],
        ["MEDIUM", "Machine instructions for CNC are commonly written in", ["G-code", "HTML", "SQL", "BACnet"], "A", "Numerical control.", "Workflow"],
        ["HARD", "Stereolithography builds parts by", ["curing liquid resin with UV light", "melting thermoplastic filament", "sintering metal powder with electron beams only", "cutting plywood"], "A", "SLA.", "Processes"],
        ["HARD", "File-to-factory production makes feasible", ["mass customisation of unique components", "only identical parts", "manual drafting", "site casting only"], "A", "Digital continuity.", "Workflow"],
      ],
    },
    "Artificial intelligence in architecture": {
      lesson: [
        { id: "def", type: "text", heading: "Concepts", body: "Machine learning learns patterns from data: supervised (labelled examples: classification, regression), unsupervised (clustering) and reinforcement learning. Deep learning uses neural networks; generative models (GANs, diffusion models such as those behind text-to-image tools) create images and layouts from prompts." },
        { id: "use", type: "table", caption: "Applications", headers: ["Area", "Example"], rows: [["Concept generation", "Text-to-image studies, style exploration"], ["Layout generation", "Floor-plan generators trained on plan datasets"], ["Performance prediction", "Surrogate models for energy or daylight"], ["Computer vision", "Site surveys, construction progress, defect detection"], ["Operations", "Predictive maintenance with BMS data"]] },
        { id: "eth", type: "callout", variant: "note", body: "Concerns include biased or copyrighted training data, explainability, authorship and over-reliance on unverified outputs." },
      ],
      mcqs: [
        ["EASY", "Learning from labelled examples is", ["supervised learning", "unsupervised learning", "parametric design", "shape grammar"], "A", "Definition.", "ML"],
        ["EASY", "Grouping unlabelled data by similarity is", ["clustering", "regression", "rendering", "BIM"], "A", "Unsupervised.", "ML"],
        ["MEDIUM", "GANs and diffusion models are examples of", ["generative models", "structural solvers", "BIM formats", "CNC processes"], "A", "Create new samples.", "Generative AI"],
        ["MEDIUM", "A fast ML model approximating an energy simulation is a", ["surrogate model", "shape grammar", "space syntax map", "digital twin only"], "A", "Prediction.", "Applications"],
        ["HARD", "Detecting cracks in façade photos uses", ["computer vision", "parametric modelling", "acoustic simulation", "cost estimation"], "A", "Image analysis.", "Applications"],
        ["HARD", "A key ethical concern with generative AI in design is", ["training data bias and copyright", "excess precision", "slow computation only", "lack of colour"], "A", "Data provenance.", "Ethics"],
      ],
    },
  },
};
