// AR · Urban Land Use and Transportation, Data Analysis, Remote Sensing and Geo-informatics, and Project Implementation
// and Financing topics: lessons and practice MCQs (original content). Keyed by subject, then topic, exactly as in
// db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_PLANNING: Record<string, Record<string, TopicContent>> = {
  "Urban Land Use and Transportation": {
    "Land use–transport–urban form interaction": {
      lesson: [
        { id: "cyc", type: "text", heading: "The feedback cycle", body: "Land use distributes activities; activities generate travel; the transport system serves travel and creates accessibility; accessibility shapes land values and future land use (Wegener's land-use transport feedback cycle). Land-use transport interaction (LUTI) models — starting with Lowry (1964) — simulate this loop." },
        { id: "form", type: "table", caption: "Urban form and travel", headers: ["Form", "Travel outcome"], rows: [["Compact, dense, mixed", "Shorter trips, more walking and transit"], ["Low-density sprawl", "Car dependence, longer trips"], ["Polycentric", "Shorter commutes if jobs and homes balance"], ["Linear / corridor", "Efficient high-capacity transit"]] },
        { id: "nk", type: "callout", variant: "note", body: "Newman and Kenworthy (1989) showed per capita transport fuel use falls sharply as urban density rises." },
      ],
      mcqs: [
        ["EASY", "Improved accessibility tends to", ["raise land values and attract development", "lower land values everywhere", "have no effect", "reduce density"], "A", "Feedback.", "Interaction"],
        ["EASY", "Low-density sprawl is associated with", ["car dependence", "high transit use", "short trips", "walkability"], "A", "Dispersed.", "Urban form"],
        ["MEDIUM", "Newman and Kenworthy linked higher urban density with", ["lower per capita transport fuel use", "higher fuel use", "more parking", "longer trips"], "A", "1989.", "Urban form"],
        ["MEDIUM", "The first operational land-use model was by", ["Ira Lowry", "Ernest Burgess", "William Alonso", "Walter Hansen"], "A", "1964.", "Models"],
        ["HARD", "Linear urban corridors are particularly suited to", ["high-capacity transit along the spine", "dispersed car travel", "cul-de-sac layouts", "airport location"], "A", "Concentrated demand.", "Urban form"],
        ["HARD", "In the feedback cycle, the transport system directly produces", ["accessibility", "land use", "population", "zoning"], "A", "Wegener.", "Interaction"],
      ],
    },
    "Urban structure and land use patterns": {
      lesson: [
        { id: "str", type: "table", caption: "Structure types", headers: ["Type", "Example"], rows: [["Concentric / radial", "Moscow, many Indian historic cores"], ["Grid", "Manhattan, Jaipur, Chandigarh sectors"], ["Linear", "Soria's Madrid proposal, corridor cities"], ["Finger / star", "Copenhagen Finger Plan (1947)"], ["Polycentric / satellite", "Delhi NCR, Navi Mumbai"], ["Ring and greenbelt", "London (Abercrombie 1944)"]] },
        { id: "pat", type: "text", heading: "Land use patterns", body: "Patterns include the CBD, mixed-use cores, residential zones, industrial belts, institutional areas and green networks. Indicators: land-use mix (entropy index from 0 single use to 1 equal mix), jobs–housing balance and sprawl measures (density gradients, fragmentation)." },
      ],
      mcqs: [
        ["EASY", "The Copenhagen Finger Plan develops the city along", ["radial rail corridors with green wedges between", "concentric rings", "a single linear spine", "a random pattern"], "A", "1947.", "Structure"],
        ["EASY", "Abercrombie's Greater London Plan (1944) included", ["a greenbelt ring", "a linear city", "a grid of superblocks", "Broadacre homesteads"], "A", "Containment.", "Structure"],
        ["MEDIUM", "An entropy land-use mix index of 1 indicates", ["an equal mix of uses", "a single use", "no land use", "high density"], "A", "Diversity.", "Indicators"],
        ["MEDIUM", "Satellite towns aim to", ["decongest the main city", "increase CBD density", "remove transit", "eliminate zoning"], "A", "Polycentric.", "Structure"],
        ["HARD", "Jobs–housing balance mainly influences", ["commute lengths", "rainfall", "building materials", "heritage"], "A", "Proximity.", "Indicators"],
        ["HARD", "A falling density gradient from the centre is characteristic of", ["monocentric cities", "polycentric cities only", "linear cities", "new towns"], "A", "Bid-rent.", "Patterns"],
      ],
    },
    "Land economics: rent, land use and land value": {
      lesson: [
        { id: "th", type: "text", heading: "Theories", body: "Ricardo: rent arises from differences in land quality (differential rent). Von Thünen (1826): location rent R = Y(p − c) − Y·f·d, falling with distance d from the market, producing rings of land use. Alonso (1964): urban bid-rent curves; the highest bidder occupies each location. Land supply is fixed, so its value depends on demand, accessibility and permitted use (highest and best use). Henry George advocated a tax on land value." },
        { id: "ex", type: "example", title: "Von Thünen rent", question: "Yield Y = 10 t/ha, price p = 100, cost c = 50 per t, freight f = 2 per t·km, distance 10 km.", steps: ["R = 10 × 50 − 10 × 2 × 10 = 300 per ha", "Rent falls to zero at d = (p − c)/f = 25 km"], answer: "300 per ha; cultivation limit 25 km" },
      ],
      mcqs: [
        ["EASY", "Rent arising from differences in land fertility is", ["Ricardian (differential) rent", "bid rent", "monopoly rent", "ground rent only"], "A", "Ricardo.", "Theories"],
        ["EASY", "Land is distinct as a factor because its supply is", ["fixed", "unlimited", "perishable", "mobile"], "A", "Inelastic.", "Theories"],
        ["MEDIUM", "With the data above, von Thünen rent at 10 km is", ["300 per ha", "500 per ha", "200 per ha", "0"], "A", "500 − 200.", "Computation"],
        ["MEDIUM", "In that example, cultivation stops at", ["25 km", "10 km", "50 km", "5 km"], "A", "(p − c)/f.", "Computation"],
        ["HARD", "A single tax on land value was advocated by", ["Henry George", "David Ricardo", "Adam Smith", "Alfred Marshall"], "A", "Progress and Poverty.", "Theories"],
        ["HARD", "In bid-rent theory, commercial uses usually occupy the centre because they", ["value accessibility most and bid highest", "need the most land", "pay the lowest rent", "avoid traffic"], "A", "Steepest curve.", "Theories"],
      ],
    },
    "Land value capture": {
      lesson: [
        { id: "def", type: "text", heading: "Concept", body: "Public investment (metro lines, roads) raises nearby land values; land value capture (LVC) recovers part of this unearned increment to finance infrastructure. MoHUA's Value Capture Finance Policy Framework (2017) encourages such tools." },
        { id: "tools", type: "table", caption: "Tools", headers: ["Tool", "Mechanism"], rows: [["Betterment levy", "Charge on owners benefiting from a project"], ["Development / impact fees", "Charges on new development"], ["Premium FAR and TDR", "Sell additional development rights"], ["Land pooling", "Retain part of serviced land"], ["Joint development (rail + property)", "Hong Kong MTR model"], ["Tax increment financing", "Borrow against future property tax growth"], ["Vacant land tax, higher stamp duty", "Fiscal capture"]] },
      ],
      mcqs: [
        ["EASY", "Land value capture recovers", ["part of land value gains from public investment", "all private profits", "only property tax arrears", "construction costs from contractors"], "A", "Unearned increment.", "Concept"],
        ["EASY", "Hong Kong's MTR is known for", ["rail plus property joint development", "free transit", "toll roads", "land acquisition only"], "A", "R+P model.", "Tools"],
        ["MEDIUM", "Selling extra FAR near a metro line is a form of", ["land value capture", "eminent domain", "rent control", "land ceiling"], "A", "Premium FAR.", "Tools"],
        ["MEDIUM", "MoHUA's Value Capture Finance Policy Framework was issued in", ["2017", "2005", "2012", "2020"], "A", "Policy.", "Concept"],
        ["HARD", "Tax increment financing relies on", ["future growth in property tax revenue", "user charges only", "grants", "land sales abroad"], "A", "TIF.", "Tools"],
        ["HARD", "A levy on owners whose land gains value from a new road is a", ["betterment levy", "impact fee", "stamp duty", "toll"], "A", "Definition.", "Tools"],
      ],
    },
    "Transit-oriented development and brownfield redevelopment": {
      lesson: [
        { id: "tod", type: "text", heading: "TOD", body: "Transit-oriented development concentrates compact, mixed-use, walkable development within about 500–800 m of high-capacity transit stations. India's National TOD Policy (2017) recommends higher FAR in influence zones, mixed land use, pedestrian and NMT priority, reduced parking and value capture. Cervero and Kockelman's '3 Ds' — density, diversity, design — later extended to 5 Ds." },
        { id: "bf", type: "table", caption: "Brownfield redevelopment", headers: ["Aspect", "Detail"], rows: [["Definition", "Reuse of previously developed, often contaminated, land (old mills, railway yards, ports)"], ["Steps", "Site assessment, remediation, rezoning, infrastructure, phased development"], ["Examples", "Mumbai mill lands, King's Cross (London), HafenCity (Hamburg)"], ["Benefits", "Limits sprawl, uses existing infrastructure"]] },
      ],
      mcqs: [
        ["EASY", "TOD influence zones are typically within", ["500–800 m of stations", "5 km of stations", "50 m of stations", "the city boundary"], "A", "Walking distance.", "TOD"],
        ["EASY", "Reusing a former mill site for housing and offices is", ["brownfield redevelopment", "greenfield development", "land acquisition", "sprawl"], "A", "Previously developed.", "Brownfield"],
        ["MEDIUM", "India's National TOD Policy was issued in", ["2017", "2006", "2012", "2021"], "A", "MoHUA.", "TOD"],
        ["MEDIUM", "The original '3 Ds' of TOD are density, diversity and", ["design", "distance", "demand", "drainage"], "A", "Cervero and Kockelman.", "TOD"],
        ["HARD", "A key early step in brownfield projects is", ["contamination assessment and remediation", "deforestation", "land pooling only", "airport approval"], "A", "Pollution legacy.", "Brownfield"],
        ["HARD", "TOD policy recommends parking near stations be", ["reduced and priced", "maximised", "free", "mandatory multilevel"], "A", "Mode shift.", "TOD"],
      ],
    },
    "Accessibility and location choice": {
      lesson: [
        { id: "acc", type: "table", caption: "Accessibility measures", headers: ["Measure", "Form"], rows: [["Cumulative opportunities", "Jobs reachable within a time threshold (isochrones)"], ["Gravity (Hansen 1959)", "Aᵢ = Σⱼ Oⱼ f(cᵢⱼ), opportunities weighted by travel cost"], ["Utility-based", "Logsum of a choice model"], ["Network measures", "Connectivity, intersection density"]] },
        { id: "lc", type: "formula", label: "Multinomial logit choice", expression: "Pᵢ = e^(Vᵢ)/Σⱼ e^(Vⱼ)" },
        { id: "res", type: "text", heading: "Location choice", body: "Households trade off accessibility against space and price (Alonso), influenced by life cycle, income, schools and amenities; firms weigh labour, market access, agglomeration and costs. Discrete choice models estimate these preferences." },
      ],
      mcqs: [
        ["EASY", "The gravity-based accessibility measure was proposed by", ["Walter Hansen", "William Alonso", "Ira Lowry", "Ernest Burgess"], "A", "1959.", "Measures"],
        ["EASY", "Lines joining points reachable in equal travel time are", ["isochrones", "isohyets", "isotherms", "contours"], "A", "Time.", "Measures"],
        ["MEDIUM", "In a binary logit with utilities 1 and 0, the probability of choosing the first is about", ["0.73", "0.5", "0.27", "1"], "A", "e/(e + 1).", "Choice models"],
        ["MEDIUM", "Households in Alonso's model trade accessibility against", ["housing space and price", "climate", "schools only", "taxes only"], "A", "Bid-rent.", "Location choice"],
        ["HARD", "Adding a constant to all utilities in a logit model", ["leaves choice probabilities unchanged", "doubles them", "sets them to zero", "makes them equal"], "A", "Differences matter.", "Choice models"],
        ["HARD", "Cumulative-opportunity measures count", ["opportunities reachable within a threshold", "all opportunities weighted by distance decay", "only population", "road length"], "A", "Threshold.", "Measures"],
      ],
    },
    "Travel demand management": {
      lesson: [
        { id: "asi", type: "text", heading: "Avoid–Shift–Improve", body: "TDM aims to reduce or redistribute travel rather than expand capacity: avoid unnecessary trips (land use, telework), shift to efficient modes (transit, walking, cycling) and improve vehicle and system efficiency. 'Push' measures make driving costlier; 'pull' measures make alternatives attractive." },
        { id: "tools", type: "table", caption: "Measures", headers: ["Measure", "Example"], rows: [["Congestion pricing", "Singapore (ALS 1975, ERP 1998), London (2003), Stockholm"], ["Parking pricing and limits", "Market-based parking fees"], ["Vehicle quotas", "Singapore Certificate of Entitlement"], ["Driving restrictions", "Delhi odd–even (2016)"], ["HOV lanes, carpooling", "Higher occupancy"], ["Flexible hours, telecommuting", "Peak spreading"], ["Traffic management", "One-ways, signal coordination, area traffic control"]] },
      ],
      mcqs: [
        ["EASY", "Charging vehicles to enter congested areas is", ["congestion pricing", "land pooling", "zoning", "betterment levy"], "A", "Road pricing.", "Measures"],
        ["EASY", "Improving bus service to attract drivers is a", ["pull measure", "push measure", "capacity expansion", "tax"], "A", "Attractive alternative.", "Concepts"],
        ["MEDIUM", "The first area licensing scheme for congestion was introduced in", ["Singapore (1975)", "London (2003)", "Stockholm (2007)", "Delhi (2016)"], "A", "ALS.", "Measures"],
        ["MEDIUM", "In ASI, 'Shift' refers to", ["moving trips to efficient modes", "avoiding trips", "improving engines", "building roads"], "A", "Mode shift.", "Concepts"],
        ["HARD", "Singapore controls vehicle ownership through", ["Certificates of Entitlement (COE)", "odd–even rules", "free parking", "HOV lanes"], "A", "Quota auctions.", "Measures"],
        ["HARD", "Peak spreading is achieved by", ["flexible working hours", "adding lanes", "lowering fares only at peak", "removing signals"], "A", "Time shift.", "Measures"],
      ],
    },
    "Road hierarchy and level of service": {
      lesson: [
        { id: "hier", type: "table", caption: "Urban road hierarchy (URDPFI, indicative ROW)", headers: ["Road", "Function", "ROW"], rows: [["Arterial", "Through traffic, mobility", "≈ 50–60 m"], ["Sub-arterial", "Links arterials and collectors", "≈ 30–40 m"], ["Collector", "Collects from local streets", "≈ 20–30 m"], ["Local", "Access to properties", "≈ 12–20 m"]] },
        { id: "los", type: "text", heading: "Level of service", body: "LOS (Highway Capacity Manual) grades operating conditions from A (free flow) to F (forced flow, breakdown), using measures such as density, speed and volume/capacity ratio. Mixed traffic is converted to passenger car units (PCU). Design often targets LOS C (rural) or D (urban)." },
      ],
      mcqs: [
        ["EASY", "Roads that mainly provide access to properties are", ["local streets", "arterials", "expressways", "sub-arterials"], "A", "Access.", "Hierarchy"],
        ["EASY", "LOS A represents", ["free-flow conditions", "breakdown", "stop-and-go", "closed road"], "A", "Best.", "LOS"],
        ["MEDIUM", "Forced flow with breakdown is LOS", ["F", "A", "C", "D"], "A", "Worst.", "LOS"],
        ["MEDIUM", "Mixed traffic is standardised using", ["passenger car units (PCU)", "vehicle kilometres", "axle loads", "trip rates"], "A", "Equivalence.", "LOS"],
        ["HARD", "Arterial roads prioritise", ["mobility over access", "access over mobility", "parking", "pedestrians only"], "A", "Function.", "Hierarchy"],
        ["HARD", "A volume/capacity ratio near 1.0 indicates LOS around", ["E", "A", "B", "C"], "A", "Capacity.", "LOS"],
      ],
    },
    "Parking design": {
      lesson: [
        { id: "types", type: "table", caption: "Parking types", headers: ["Type", "Notes"], rows: [["On-street parallel", "Least cars per kerb length (≈ 6 m per car)"], ["On-street angled (30°, 45°, 60°)", "More cars per kerb length, wider road needed"], ["Right-angle (90°)", "Most cars per kerb length; widest aisle"], ["Off-street surface, multilevel, basement", "Ramps, aisles, ventilation"], ["Mechanical / automated", "Stack parking, saves space"]] },
        { id: "f", type: "formula", label: "Parking studies", expression: "parking index = accumulation/capacity × 100;  turnover = vehicles parked/number of bays;  car bay ≈ 2.5 m × 5.0 m" },
        { id: "ecs", type: "callout", variant: "note", body: "Parking norms are given in equivalent car spaces (ECS) per 100 m² of floor area; an ECS needs more area in basements than in open lots because of ramps and aisles." },
      ],
      mcqs: [
        ["EASY", "The most cars per kerb length are accommodated by", ["90° parking", "parallel parking", "30° parking", "no parking"], "A", "Geometry.", "Types"],
        ["EASY", "A standard car parking bay is about", ["2.5 m × 5 m", "1 m × 2 m", "4 m × 8 m", "3 m × 3 m"], "A", "Typical.", "Dimensions"],
        ["MEDIUM", "40 occupied bays out of 50 give a parking index of", ["80%", "40%", "125%", "20%"], "A", "40/50.", "Studies"],
        ["MEDIUM", "120 vehicles using 30 bays in a day give a turnover of", ["4", "0.25", "90", "150"], "A", "120/30.", "Studies"],
        ["HARD", "Parking norms in bye-laws are commonly expressed in", ["ECS per 100 m² of floor area", "lux", "PCU per hour", "persons per hectare"], "A", "Equivalent car space.", "Norms"],
        ["HARD", "Angled parking compared with parallel parking", ["needs more road width but fits more cars", "needs less width and fits fewer cars", "is identical", "is not permitted anywhere"], "A", "Trade-off.", "Types"],
      ],
    },
    "Modes of transportation and public transport": {
      lesson: [
        { id: "cap", type: "table", caption: "Indicative capacity (passengers per hour per direction)", headers: ["Mode", "Capacity"], rows: [["Bus in mixed traffic", "≈ 2000–5000"], ["BRT", "≈ 10,000–30,000 (TransMilenio higher)"], ["Light rail", "≈ 10,000–20,000"], ["Metro", "≈ 40,000–80,000"], ["Suburban rail", "≈ 60,000+"]] },
        { id: "f", type: "formula", label: "Line capacity", expression: "capacity = (3600/headway in s) × passengers per vehicle (or train)" },
        { id: "ex", type: "example", title: "Metro line", question: "2-minute headway, 1000 passengers per train.", steps: ["30 trains/h × 1000"], answer: "30,000 phpdt" },
        { id: "eg", type: "callout", variant: "note", body: "BRT pioneers: Curitiba (1974), Bogotá TransMilenio (2000); India: Ahmedabad Janmarg. Kolkata Metro (1984) was India's first. Intermediate public transport (autos, cycle rickshaws) provides feeder service." },
      ],
      mcqs: [
        ["EASY", "BRT was pioneered in", ["Curitiba", "London", "Tokyo", "Delhi"], "A", "1974.", "Modes"],
        ["EASY", "India's first metro opened in", ["Kolkata", "Delhi", "Mumbai", "Bengaluru"], "A", "1984.", "Modes"],
        ["MEDIUM", "A 2-minute headway with 1000 passengers per train gives", ["30,000 phpdt", "2000 phpdt", "60,000 phpdt", "1000 phpdt"], "A", "30 × 1000.", "Capacity"],
        ["MEDIUM", "Auto-rickshaws are classed as", ["intermediate public transport", "mass rapid transit", "non-motorised transport", "freight"], "A", "IPT.", "Modes"],
        ["HARD", "Ahmedabad's BRT system is called", ["Janmarg", "Rainbow", "TransMilenio", "Namma"], "A", "2009.", "Modes"],
        ["HARD", "Halving the headway of a line (same vehicles) roughly", ["doubles capacity", "halves capacity", "leaves capacity unchanged", "quadruples capacity"], "A", "Frequency.", "Capacity"],
      ],
    },
    "Pedestrian and non-motorised transport planning": {
      lesson: [
        { id: "ped", type: "text", heading: "Pedestrians", body: "Walking is the base mode for all trips; many Indian cities have high walk and cycle shares. IRC:103 guides footpaths: a clear walking width of at least 1.8 m, more in commercial areas, continuous and level with ramps. Safe crossings: zebra crossings, refuge islands, table-top crossings, pedestrian signals. Fruin's pedestrian level of service relates space per person to comfort." },
        { id: "nmt", type: "table", caption: "Cycling and NMT", headers: ["Element", "Guidance"], rows: [["Cycle tracks", "Segregated, ≈ 2 m one-way and wider for two-way"], ["Network", "Direct, connected, safe junction treatments"], ["Parking", "At transit stations and destinations"], ["Public bicycle sharing", "Docked or dockless systems"], ["Traffic calming", "Speed tables, chicanes, narrower lanes"]] },
      ],
      mcqs: [
        ["EASY", "Pedestrian facilities in India are guided by", ["IRC:103", "IS 456", "NBC Part 4", "IS 1893"], "A", "Guidelines.", "Pedestrians"],
        ["EASY", "A raised pedestrian crossing at footpath level is a", ["table-top crossing", "speed hump", "zebra only", "underpass"], "A", "Calming.", "Crossings"],
        ["MEDIUM", "A minimum clear footpath width suggested by IRC:103 is about", ["1.8 m", "0.6 m", "4 m", "1 m"], "A", "Two people passing.", "Pedestrians"],
        ["MEDIUM", "Pedestrian level of service based on space per person was developed by", ["John Fruin", "Webster", "Hansen", "Lowry"], "A", "1971.", "Pedestrians"],
        ["HARD", "Chicanes and speed tables are examples of", ["traffic calming", "parking design", "ITS", "BRT"], "A", "Speed reduction.", "NMT"],
        ["HARD", "Segregated cycle tracks matter most on", ["high-speed, high-volume roads", "quiet local lanes", "pedestrian-only streets", "parking lots"], "A", "Safety.", "NMT"],
      ],
    },
    "Intelligent transportation systems": {
      lesson: [
        { id: "tab", type: "table", caption: "ITS components", headers: ["Component", "Examples"], rows: [["ATMS (traffic management)", "Adaptive signals (SCOOT, SCATS), incident detection, control centres"], ["ATIS (traveller information)", "Variable message signs, navigation apps"], ["APTS (public transport)", "AVL/GPS tracking, real-time arrival, e-ticketing, common mobility cards"], ["Electronic tolling and enforcement", "FASTag (RFID), ANPR cameras"], ["Connected and automated vehicles", "V2V, V2I communication"], ["Mobility as a Service", "Integrated trip planning and payment"]] },
        { id: "data", type: "text", heading: "Data", body: "Inductive loops, cameras, radar, Bluetooth/Wi-Fi detectors, GPS probes and mobile phone data feed ITS. Benefits: reduced delays, better reliability, safety and emissions." },
      ],
      mcqs: [
        ["EASY", "FASTag is a system for", ["electronic toll collection", "signal control", "parking design", "metro ticketing only"], "A", "RFID.", "Tolling"],
        ["EASY", "Real-time bus arrival displays are part of", ["APTS", "ATMS", "BIM", "GIS only"], "A", "Public transport ITS.", "Components"],
        ["MEDIUM", "SCOOT and SCATS are", ["adaptive traffic signal control systems", "toll systems", "parking sensors", "ticketing systems"], "A", "ATMS.", "Components"],
        ["MEDIUM", "Number-plate recognition cameras are known as", ["ANPR", "AVL", "VMS", "ERP"], "A", "Automatic number-plate recognition.", "Enforcement"],
        ["HARD", "Mobility as a Service integrates", ["trip planning, booking and payment across modes", "only car sharing", "only toll roads", "only freight"], "A", "MaaS.", "Components"],
        ["HARD", "Vehicle-to-infrastructure communication is abbreviated", ["V2I", "V2V", "AVL", "ITS"], "A", "Connected vehicles.", "Components"],
      ],
    },
  },

  "Data Analysis, Remote Sensing and Geo-informatics": {
    "Types and sources of planning data": {
      lesson: [
        { id: "types", type: "table", caption: "Types of data", headers: ["Classification", "Categories"], rows: [["Measurement scale (Stevens)", "Nominal, ordinal, interval, ratio"], ["Nature", "Quantitative and qualitative"], ["Collection", "Primary (surveys) and secondary (records)"], ["Structure", "Cross-sectional, time-series, panel"], ["Spatial", "Spatial (vector, raster) and attribute (non-spatial)"]] },
        { id: "src", type: "text", heading: "Sources in India", body: "Census of India (decennial), National Sample Survey / PLFS, NFHS (health), Economic Census, land revenue records, municipal records, Bhuvan (ISRO) and other satellite data, Survey of India maps, OpenStreetMap, the Open Government Data platform (data.gov.in), and new big data such as GPS traces, mobile phone records and social media." },
      ],
      mcqs: [
        ["EASY", "Census data are", ["secondary data for planners", "primary data collected by the planner", "experimental data", "qualitative only"], "A", "Collected by others.", "Sources"],
        ["EASY", "Categories such as land-use type are on a", ["nominal scale", "ratio scale", "interval scale", "ordinal scale"], "A", "Names only.", "Scales"],
        ["MEDIUM", "Temperature in °C is measured on an", ["interval scale", "ratio scale", "nominal scale", "ordinal scale"], "A", "No true zero.", "Scales"],
        ["MEDIUM", "Data observing the same households over several years are", ["panel data", "cross-sectional data", "nominal data", "metadata"], "A", "Repeated.", "Structure"],
        ["HARD", "ISRO's geoportal for satellite data and maps is", ["Bhuvan", "Bharatmala", "Bhoomi", "Bhuvan-only for weather"], "A", "NRSC.", "Sources"],
        ["HARD", "Income with a true zero is measured on a", ["ratio scale", "interval scale", "ordinal scale", "nominal scale"], "A", "Ratios meaningful.", "Scales"],
      ],
    },
    "Tests of normality": {
      lesson: [
        { id: "tests", type: "table", caption: "Tests and tools", headers: ["Method", "Notes"], rows: [["Histogram and Q–Q plot", "Visual checks; points on the line indicate normality"], ["Shapiro–Wilk", "Powerful for small to moderate samples"], ["Kolmogorov–Smirnov (Lilliefors)", "Compares empirical and normal CDFs"], ["Anderson–Darling", "Weights the tails"], ["Jarque–Bera", "JB = (n/6)[S² + (K − 3)²/4] ~ χ²₂"]] },
        { id: "ex", type: "example", title: "Jarque–Bera", question: "n = 60, skewness S = 0.5, kurtosis K = 4.", steps: ["JB = 10 × (0.25 + 0.25) = 5", "χ²₂ critical (5%) = 5.99"], answer: "Do not reject normality at 5%" },
        { id: "use", type: "callout", variant: "note", body: "H₀ is normality; a small p-value (< 0.05) rejects it. If data are not normal, use transformations (log) or non-parametric tests." },
      ],
      mcqs: [
        ["EASY", "The null hypothesis of a normality test is that the data are", ["normally distributed", "not normal", "uniform", "skewed"], "A", "H₀.", "Concepts"],
        ["EASY", "A plot of sample quantiles against normal quantiles is a", ["Q–Q plot", "box plot", "bar chart", "pie chart"], "A", "Visual check.", "Tools"],
        ["MEDIUM", "A powerful normality test for small samples is", ["Shapiro–Wilk", "chi-square goodness of fit with 2 bins", "F-test", "sign test"], "A", "Standard.", "Tests"],
        ["MEDIUM", "With n = 60, S = 0.5, K = 4, the Jarque–Bera statistic is", ["5", "2.5", "10", "0.5"], "A", "10 × 0.5.", "Computation"],
        ["HARD", "A normal distribution has skewness and kurtosis of", ["0 and 3", "1 and 1", "0 and 0", "3 and 0"], "A", "Reference values.", "Concepts"],
        ["HARD", "If income data are right-skewed, a common remedy before parametric tests is", ["a log transformation", "squaring values", "removing the mean", "rounding"], "A", "Reduce skew.", "Remedies"],
      ],
    },
    "Analysis of variance": {
      lesson: [
        { id: "f", type: "formula", label: "One-way ANOVA", expression: "F = MSB/MSW;  MSB = SSB/(k − 1), MSW = SSW/(N − k);  SST = SSB + SSW" },
        { id: "ex", type: "example", title: "Three groups", question: "k = 3 groups, N = 30, SSB = 40, SSW = 108.", steps: ["MSB = 40/2 = 20; MSW = 108/27 = 4", "F = 5 on (2, 27) df; F₀.₀₅ ≈ 3.35"], answer: "Reject equal means" },
        { id: "ass", type: "text", heading: "Assumptions and extensions", body: "Independence, normal residuals and equal variances (check with Levene's test). A significant F says at least one mean differs; post-hoc tests (Tukey HSD) locate differences. Two-way ANOVA examines two factors and their interaction; Kruskal–Wallis is the non-parametric alternative." },
      ],
      mcqs: [
        ["EASY", "ANOVA compares", ["means of several groups", "variances only", "medians only", "correlations"], "A", "Through variance partition.", "Concepts"],
        ["EASY", "The F statistic is the ratio of", ["between-group to within-group mean squares", "total to error sums", "means to medians", "sample size to groups"], "A", "Definition.", "Formula"],
        ["MEDIUM", "With SSB = 40 (k = 3) and SSW = 108 (N = 30), F equals", ["5", "2.7", "0.37", "20"], "A", "20/4.", "Computation"],
        ["MEDIUM", "Degrees of freedom for one-way ANOVA with k groups and N observations are", ["(k − 1, N − k)", "(N, k)", "(k, N − 1)", "(N − 1, k − 1)"], "A", "Standard.", "Formula"],
        ["HARD", "Equality of variances across groups is checked with", ["Levene's test", "Shapiro–Wilk", "Durbin–Watson", "Mann–Whitney"], "A", "Homoscedasticity.", "Assumptions"],
        ["HARD", "After a significant ANOVA, Tukey's HSD is used to", ["identify which pairs of means differ", "test normality", "estimate regression", "compute the F statistic"], "A", "Post hoc.", "Extensions"],
      ],
    },
    "AHP and multi-criteria analysis": {
      lesson: [
        { id: "ahp", type: "text", heading: "Analytic Hierarchy Process (Saaty)", body: "Structure the decision as a hierarchy (goal, criteria, alternatives); compare elements pairwise on a 1–9 scale; derive weights from the principal eigenvector; check consistency: CI = (λmax − n)/(n − 1) and CR = CI/RI, acceptable if CR < 0.10 (RI = 0.58 for n = 3)." },
        { id: "ex", type: "example", title: "Consistency", question: "n = 3 criteria, λmax = 3.05.", steps: ["CI = 0.05/2 = 0.025", "CR = 0.025/0.58 ≈ 0.043"], answer: "Consistent (CR < 0.1)" },
        { id: "mca", type: "table", caption: "Other MCA methods", headers: ["Method", "Idea"], rows: [["Weighted sum", "Σ weight × score"], ["TOPSIS", "Closest to ideal, farthest from negative ideal"], ["ELECTRE, PROMETHEE", "Outranking"], ["GIS-MCDA", "Spatial suitability with weighted layers"]] },
      ],
      mcqs: [
        ["EASY", "AHP was developed by", ["Thomas Saaty", "Ian McHarg", "Morris Hill", "Herbert Simon"], "A", "1970s–80.", "AHP"],
        ["EASY", "AHP pairwise comparisons use a scale of", ["1 to 9", "1 to 100", "0 to 1", "1 to 3"], "A", "Saaty scale.", "AHP"],
        ["MEDIUM", "AHP judgements are acceptably consistent if CR is below", ["0.10", "0.50", "1.0", "0.01"], "A", "Rule.", "Consistency"],
        ["MEDIUM", "With n = 3 and λmax = 3.05, CI equals", ["0.025", "0.05", "0.017", "0.25"], "A", "(λ − n)/(n − 1).", "Consistency"],
        ["HARD", "TOPSIS ranks alternatives by", ["closeness to the ideal and distance from the negative ideal", "pairwise eigenvectors", "outranking flows only", "random choice"], "A", "Distance-based.", "MCA"],
        ["HARD", "AHP priority weights are obtained from the", ["principal eigenvector of the comparison matrix", "determinant", "trace", "inverse matrix"], "A", "Eigenvector.", "AHP"],
      ],
    },
    "Remote sensing applications in urban and regional studies": {
      lesson: [
        { id: "app", type: "table", caption: "Applications", headers: ["Application", "Data and method"], rows: [["Urban sprawl and change detection", "Multi-date classification, image differencing"], ["Land use / land cover mapping", "Supervised classification"], ["Built-up mapping", "NDBI = (SWIR − NIR)/(SWIR + NIR)"], ["Vegetation and green cover", "NDVI = (NIR − Red)/(NIR + Red)"], ["Urban heat islands", "Land surface temperature from thermal bands"], ["Urbanisation and economy", "Night-time lights (DMSP, VIIRS)"], ["Base maps for plans", "High-resolution imagery; NUIS and AMRUT GIS master plans"], ["Flood and terrain", "DEMs, SAR"]] },
      ],
      mcqs: [
        ["EASY", "NDVI is used to map", ["vegetation", "built-up areas", "water depth", "night lights"], "A", "NIR and red.", "Indices"],
        ["EASY", "Land surface temperature is derived from", ["thermal infrared bands", "visible blue band", "radar only", "GPS"], "A", "Emitted energy.", "Heat islands"],
        ["MEDIUM", "NDBI highlights built-up areas using", ["SWIR and NIR bands", "red and green", "blue and NIR", "thermal and red"], "A", "Formula.", "Indices"],
        ["MEDIUM", "Comparing classified images from two dates to measure sprawl is", ["change detection", "georeferencing", "mosaicking", "pan-sharpening"], "A", "Multi-temporal.", "Change detection"],
        ["HARD", "Night-time light data (VIIRS) are used as a proxy for", ["urbanisation and economic activity", "rainfall", "soil moisture", "vegetation"], "A", "Lights.", "Night lights"],
        ["HARD", "AMRUT sub-scheme base maps for GIS master plans are prepared mainly from", ["high-resolution satellite imagery", "hand sketches", "census tables only", "weather radar"], "A", "Base mapping.", "Planning"],
      ],
    },
    "Machine learning in urban planning": {
      lesson: [
        { id: "app", type: "table", caption: "Uses", headers: ["Task", "Methods"], rows: [["Land-use classification", "Random forests, support vector machines, CNNs"], ["Urban growth prediction", "Cellular automata–Markov, SLEUTH, neural networks"], ["Travel and traffic forecasting", "Regression, gradient boosting, LSTM"], ["Property valuation", "Hedonic regression with ML"], ["Neighbourhood typologies", "k-means and hierarchical clustering"], ["Street-view analysis", "Computer vision of greenery, walkability"]] },
        { id: "prac", type: "text", heading: "Good practice", body: "Split data into training and test sets, use cross-validation to avoid overfitting, check bias and representativeness, prefer interpretable models where decisions affect people, and validate predictions against ground truth." },
      ],
      mcqs: [
        ["EASY", "Grouping neighbourhoods by similar characteristics without labels is", ["clustering", "classification", "regression", "georeferencing"], "A", "Unsupervised.", "Methods"],
        ["EASY", "Predicting house prices from attributes is a", ["regression task", "clustering task", "rendering task", "survey"], "A", "Continuous target.", "Methods"],
        ["MEDIUM", "SLEUTH is a model for", ["urban growth simulation", "traffic signals", "structural analysis", "energy simulation"], "A", "Cellular automata.", "Growth"],
        ["MEDIUM", "Cross-validation helps to", ["detect overfitting", "increase bias", "create data", "remove the test set"], "A", "Generalisation.", "Practice"],
        ["HARD", "Classifying land use from high-resolution images often uses", ["convolutional neural networks", "linear programming", "AHP", "the rational method"], "A", "Deep learning.", "Methods"],
        ["HARD", "A model performing well on training data but poorly on new data is", ["overfitted", "underfitted", "unbiased", "validated"], "A", "Generalisation.", "Practice"],
      ],
    },
    "Smart city IoT applications and urban analytics": {
      lesson: [
        { id: "iot", type: "table", caption: "IoT applications", headers: ["Domain", "Sensors and uses"], rows: [["Environment", "Air-quality and noise sensors"], ["Mobility", "Traffic sensors, smart parking, GPS on buses"], ["Utilities", "Smart water and electricity meters, leak detection"], ["Public spaces", "Smart street lighting, CCTV, Wi-Fi"], ["Waste", "Bin fill-level sensors, route optimisation"]] },
        { id: "an", type: "text", heading: "Platforms and analytics", body: "Devices connect via LoRaWAN, NB-IoT, 4G/5G to data platforms. Indian smart cities run Integrated Command and Control Centres (ICCCs). Urban analytics uses dashboards, big-data processing, spatial statistics and digital twins to monitor and plan. Concerns: privacy, cybersecurity, interoperability, vendor lock-in and equity. India's DataSmart Cities strategy (2019) promotes city data policies and open data." },
      ],
      mcqs: [
        ["EASY", "ICCC in Indian smart cities stands for", ["Integrated Command and Control Centre", "Indian City Construction Code", "Internet Connected Camera Cluster", "Integrated Climate Control Centre"], "A", "Smart Cities Mission.", "Platforms"],
        ["EASY", "Smart meters measure", ["utility consumption in real time", "building height", "land value", "population"], "A", "Utilities.", "IoT"],
        ["MEDIUM", "A low-power long-range network for IoT sensors is", ["LoRaWAN", "HDMI", "Bluetooth only", "Ethernet"], "A", "LPWAN.", "Connectivity"],
        ["MEDIUM", "Bin fill-level sensors help to", ["optimise waste collection routes", "reduce rainfall", "measure noise", "control signals"], "A", "Efficiency.", "IoT"],
        ["HARD", "A major governance concern with urban IoT is", ["privacy and cybersecurity", "too little data", "excess paper records", "lack of sensors in markets"], "A", "Data protection.", "Issues"],
        ["HARD", "India's DataSmart Cities strategy was launched in", ["2019", "2015", "2010", "2023"], "A", "MoHUA.", "Platforms"],
      ],
    },
    "Spatial data infrastructure": {
      lesson: [
        { id: "def", type: "text", heading: "SDI", body: "A spatial data infrastructure is the framework of data, policies, standards, technology, institutions and people that enables geospatial data to be discovered, shared and used. Components: framework datasets, metadata (ISO 19115), standards and web services (OGC WMS, WFS, WCS), geoportals and clearinghouses, and data-sharing agreements." },
        { id: "eg", type: "table", caption: "Examples", headers: ["Initiative", "Notes"], rows: [["NSDI (India)", "National Spatial Data Infrastructure"], ["Geospatial Guidelines 2021 and National Geospatial Policy 2022", "Liberalised access and creation of geospatial data"], ["India Geoportal, Bhuvan", "Discovery and visualisation"], ["INSPIRE (EU, 2007)", "European directive for SDI"], ["State SDIs", "e.g. Karnataka KSDI"]] },
      ],
      mcqs: [
        ["EASY", "An SDI enables geospatial data to be", ["discovered, shared and used", "deleted", "kept secret", "printed only"], "A", "Purpose.", "Concept"],
        ["EASY", "Data describing a dataset (source, date, accuracy) is", ["metadata", "attribute data", "raster data", "vector data"], "A", "Data about data.", "Components"],
        ["MEDIUM", "WMS and WFS are standards from the", ["Open Geospatial Consortium", "BIS", "ISO 9001", "IEEE 802"], "A", "OGC.", "Standards"],
        ["MEDIUM", "The European SDI directive is", ["INSPIRE", "GDPR", "Natura 2000", "Copernicus"], "A", "2007.", "Examples"],
        ["HARD", "India's National Geospatial Policy was notified in", ["2022", "2006", "2015", "2019"], "A", "Liberalisation.", "Examples"],
        ["HARD", "The ISO standard for geographic metadata is", ["ISO 19115", "ISO 9001", "ISO 14001", "ISO 55000"], "A", "Geographic information.", "Standards"],
      ],
    },
  },

  "Project Implementation and Financing": {
    "Municipal finance reforms and tax administration": {
      lesson: [
        { id: "rev", type: "text", heading: "Revenue sources", body: "Own-source revenue: property tax (the largest), professional tax, advertisement tax, fees and user charges; plus assigned/shared taxes and grants (Finance Commission, state). Octroi and entry taxes were largely abolished and subsumed under GST (2017). Indian municipal revenue is low — around 1% of GDP — compared with several other countries." },
        { id: "pt", type: "table", caption: "Property tax bases", headers: ["Method", "Basis"], rows: [["Annual rental value (ARV)", "Expected rent"], ["Capital value", "Market value of property"], ["Unit area value (UAV)", "Area × unit rate by location, use and age (Patna 1993, Delhi 2004, Bengaluru self-assessment)"]] },
        { id: "ref", type: "callout", variant: "note", body: "Reforms: GIS-based property mapping, self-assessment, online payment, periodic revaluation and improving collection efficiency." },
      ],
      mcqs: [
        ["EASY", "The largest own-source revenue of Indian municipalities is usually", ["property tax", "income tax", "GST", "customs duty"], "A", "Own revenue.", "Revenue"],
        ["EASY", "Octroi was largely subsumed by", ["GST", "income tax", "property tax", "stamp duty"], "A", "2017.", "Revenue"],
        ["MEDIUM", "Property tax based on area, location and use factors is the", ["unit area value method", "annual rental value method", "capital value method", "flat rate"], "A", "UAV.", "Property tax"],
        ["MEDIUM", "GIS mapping of properties mainly improves", ["tax coverage", "rainfall", "density", "FAR"], "A", "Find unassessed properties.", "Reforms"],
        ["HARD", "Indian municipal revenues are roughly what share of GDP?", ["about 1%", "about 10%", "about 25%", "about 0.01%"], "A", "Low fiscal base.", "Revenue"],
        ["HARD", "Self-assessment of property tax was popularised in", ["Bengaluru", "Kolkata only", "Shimla", "Puducherry"], "A", "SAS.", "Property tax"],
      ],
    },
    "Municipal budgeting and fiscal indicators": {
      lesson: [
        { id: "bud", type: "text", heading: "Budgets and accounts", body: "Revenue budgets cover recurring income and expenditure; capital budgets cover assets and borrowing. Approaches: line-item, performance/outcome budgeting, zero-based and participatory budgeting. The National Municipal Accounts Manual (2004) introduced accrual-based double-entry accounting." },
        { id: "ind", type: "table", caption: "Fiscal indicators", headers: ["Indicator", "Definition"], rows: [["Collection efficiency", "Tax collected/tax demand"], ["Own-revenue share", "Own revenue/total revenue"], ["Operating ratio", "Operating expenses/operating revenue"], ["Debt service coverage ratio (DSCR)", "Net operating income/debt service (lenders seek ≥ 1.25)"], ["Per capita revenue and expenditure", "Totals/population"]] },
        { id: "ex", type: "example", title: "Indicators", question: "Property tax demand ₹100 crore, collected ₹80 crore; net operating income ₹50 crore, debt service ₹40 crore.", steps: ["Collection efficiency = 80%", "DSCR = 50/40 = 1.25"], answer: "80% and 1.25" },
      ],
      mcqs: [
        ["EASY", "Collection efficiency equals", ["amount collected/amount demanded", "demand/collection", "expenditure/revenue", "debt/income"], "A", "Definition.", "Indicators"],
        ["EASY", "Expenditure on new assets appears in the", ["capital budget", "revenue budget", "cash book only", "audit report"], "A", "Assets.", "Budgets"],
        ["MEDIUM", "₹80 crore collected against ₹100 crore demand gives", ["80% collection efficiency", "125%", "20%", "8%"], "A", "80/100.", "Indicators"],
        ["MEDIUM", "Accrual accounting was introduced through the", ["National Municipal Accounts Manual", "Architects Act", "RERA", "URDPFI"], "A", "2004.", "Budgets"],
        ["HARD", "Net operating income ₹50 crore with debt service ₹40 crore gives DSCR of", ["1.25", "0.8", "10", "90"], "A", "50/40.", "Indicators"],
        ["HARD", "An operating ratio above 1 means", ["operating expenses exceed operating revenue", "surplus", "no debt", "high collection efficiency"], "A", "Deficit.", "Indicators"],
      ],
    },
    "Municipal bonds, loans and credit rating": {
      lesson: [
        { id: "bond", type: "text", heading: "Municipal bonds", body: "Bonds let cities borrow from capital markets for infrastructure. Bangalore (1997, state-guaranteed) and Ahmedabad (1998, first without state guarantee) were early issuers; SEBI's 2015 regulations revived the market (Pune 2017, then Indore, Hyderabad and others). Pooled finance (e.g. Tamil Nadu's water and sanitation pooled fund) helps smaller towns. Revenue escrows secure repayments." },
        { id: "cr", type: "table", caption: "Credit rating", headers: ["Item", "Detail"], rows: [["Agencies", "CRISIL, ICRA, CARE, India Ratings"], ["Scale", "AAA highest; BBB− and above are investment grade"], ["Factors", "Economic base, finances, governance, debt"], ["Loans", "HUDCO, banks, multilateral (World Bank, ADB)"]] },
      ],
      mcqs: [
        ["EASY", "The highest credit rating is", ["AAA", "BBB", "D", "A−"], "A", "Scale.", "Rating"],
        ["EASY", "Municipal bonds are a way to", ["borrow from capital markets", "raise property tax", "acquire land", "receive grants"], "A", "Debt.", "Bonds"],
        ["MEDIUM", "The first Indian municipal bond without a state guarantee was issued by", ["Ahmedabad", "Mumbai", "Delhi", "Chennai"], "A", "1998.", "Bonds"],
        ["MEDIUM", "Investment grade generally means a rating of", ["BBB− or above", "below BB", "C", "D"], "A", "Threshold.", "Rating"],
        ["HARD", "SEBI's regulations for municipal debt securities were issued in", ["2015", "1998", "2005", "2020"], "A", "Revived market.", "Bonds"],
        ["HARD", "Pooled financing mainly helps", ["smaller towns access capital markets", "large metros avoid taxes", "private developers only", "state governments borrow abroad"], "A", "Aggregation.", "Bonds"],
      ],
    },
    "User charges and pricing of services": {
      lesson: [
        { id: "pr", type: "table", caption: "Pricing approaches", headers: ["Approach", "Feature"], rows: [["Average-cost pricing", "Recovers total cost"], ["Marginal-cost pricing", "Economic efficiency"], ["Increasing block tariffs", "Higher rates for higher consumption; equity and conservation"], ["Two-part tariff", "Fixed charge + volumetric charge"], ["Lifeline tariff", "Low price for basic needs"], ["Cross-subsidy", "Some users pay more to support others"]] },
        { id: "ex", type: "example", title: "Block tariff", question: "₹5/kL for the first 10 kL and ₹10/kL above; a household uses 15 kL.", steps: ["10 × 5 = 50", "5 × 10 = 50"], answer: "₹100" },
        { id: "note", type: "callout", variant: "note", body: "Metering is a precondition for volumetric pricing; reducing non-revenue water improves cost recovery." },
      ],
      mcqs: [
        ["EASY", "Charging higher rates for higher consumption slabs is", ["an increasing block tariff", "a flat rate", "marginal-cost pricing", "a lump sum"], "A", "IBT.", "Pricing"],
        ["EASY", "A tariff combining a fixed and a volumetric charge is a", ["two-part tariff", "lifeline tariff", "block tariff", "free service"], "A", "Definition.", "Pricing"],
        ["MEDIUM", "With ₹5/kL for 10 kL and ₹10/kL above, 15 kL costs", ["₹100", "₹75", "₹150", "₹50"], "A", "50 + 50.", "Computation"],
        ["MEDIUM", "Volumetric water pricing requires", ["metering", "property tax", "land pooling", "zoning"], "A", "Measurement.", "Pricing"],
        ["HARD", "Economic efficiency in pricing is achieved by", ["marginal-cost pricing", "average-cost pricing always", "free supply", "flat rates"], "A", "Price = MC.", "Pricing"],
        ["HARD", "A low price for basic consumption to protect the poor is a", ["lifeline tariff", "peak tariff", "penalty tariff", "two-part tariff"], "A", "Equity.", "Pricing"],
      ],
    },
    "Public–private partnerships and contract types": {
      lesson: [
        { id: "sp", type: "table", caption: "PPP spectrum (rising private risk)", headers: ["Model", "Private role"], rows: [["Service contract", "Specific services for a fee"], ["Management contract", "Operations management"], ["Lease / affermage", "Operate and collect revenue; public owns assets"], ["BOT / BOOT", "Build, (own,) operate, transfer after concession"], ["DBFOT / DBFO", "Design, build, finance, operate (transfer)"], ["BOO", "Build, own, operate permanently"], ["Hybrid annuity model (HAM)", "Government pays 40% during construction, rest as annuities (NHAI, 2016)"]] },
        { id: "vgf", type: "text", heading: "Support and risks", body: "Viability Gap Funding supports economically justified but financially unviable PPPs (up to 20% of project cost from the Centre, with up to 20% more from the sponsoring authority; higher for some social sectors). Good PPPs allocate each risk to the party best able to manage it. The Swiss challenge method invites counter-bids to unsolicited proposals." },
      ],
      mcqs: [
        ["EASY", "In BOT, the asset is", ["transferred to the government after the concession", "owned by the private party forever", "never built", "sold to users"], "A", "Transfer.", "Models"],
        ["EASY", "A contract in which a private firm only manages operations is a", ["management contract", "BOO", "DBFOT", "concession"], "A", "Low risk.", "Models"],
        ["MEDIUM", "Under the hybrid annuity model, the government pays during construction about", ["40%", "100%", "0%", "10%"], "A", "NHAI 2016.", "Models"],
        ["MEDIUM", "Viability Gap Funding supports projects that are", ["economically justified but financially unviable", "fully profitable", "illegal", "complete"], "A", "Definition.", "Support"],
        ["HARD", "Allowing others to match an unsolicited proposal is the", ["Swiss challenge method", "Delphi method", "two-envelope system", "reverse auction only"], "A", "Procurement.", "Support"],
        ["HARD", "The general principle of PPP risk allocation is to assign risk to the party", ["best able to manage it", "with the most money", "proposing the project", "government always"], "A", "Efficiency.", "Support"],
      ],
    },
    "Financial viability and cost–benefit analysis": {
      lesson: [
        { id: "f", type: "formula", label: "Measures", expression: "NPV = Σ (Bₜ − Cₜ)/(1 + r)ᵗ;  B/C = PV(benefits)/PV(costs);  IRR: rate where NPV = 0" },
        { id: "ex", type: "example", title: "Simple project", question: "Cost ₹100 now; benefits ₹30 per year for 5 years; r = 10%.", steps: ["PV benefits = 30 × 3.791 = 113.7", "NPV = 13.7; B/C = 1.14"], answer: "Viable (NPV > 0, B/C > 1)" },
        { id: "fe", type: "text", heading: "Financial vs economic analysis", body: "Financial analysis (FIRR) uses market prices and cash flows to the agency. Economic analysis (EIRR) uses shadow prices, removes transfers (taxes, subsidies) and includes externalities such as time savings and pollution. Sensitivity and scenario analysis test robustness." },
      ],
      mcqs: [
        ["EASY", "A project is acceptable if its NPV is", ["positive", "negative", "zero always", "undefined"], "A", "Value creation.", "Measures"],
        ["EASY", "A benefit–cost ratio above 1 means", ["benefits exceed costs", "costs exceed benefits", "break-even", "no benefits"], "A", "Definition.", "Measures"],
        ["MEDIUM", "₹30 per year for 5 years at 10% has a present value of about", ["₹113.7", "₹150", "₹100", "₹136"], "A", "Annuity factor 3.791.", "Computation"],
        ["MEDIUM", "The discount rate at which NPV is zero is the", ["IRR", "payback", "B/C ratio", "cap rate"], "A", "Definition.", "Measures"],
        ["HARD", "Economic analysis differs from financial analysis by", ["using shadow prices and including externalities", "ignoring all costs", "using only cash flows", "excluding benefits"], "A", "EIRR.", "Analysis"],
        ["HARD", "In economic analysis, taxes and subsidies are treated as", ["transfers and excluded", "real costs", "benefits", "externalities"], "A", "Not resource costs.", "Analysis"],
      ],
    },
    "Project implementation, monitoring and evaluation": {
      lesson: [
        { id: "lf", type: "table", caption: "Logical framework", headers: ["Level", "Example"], rows: [["Inputs", "Funds, staff, materials"], ["Activities", "Laying pipelines"], ["Outputs", "Kilometres of pipe laid, connections"], ["Outcomes", "Households with 24 × 7 supply"], ["Impact", "Better public health"]] },
        { id: "me", type: "text", heading: "Monitoring and evaluation", body: "Monitoring tracks progress against plans (schedules via Gantt charts and CPM, budgets, KPIs). Evaluation judges results using criteria such as relevance, coherence, effectiveness, efficiency, impact and sustainability (OECD-DAC). Baselines, third-party monitoring, social audits and management information systems support accountability." },
      ],
      mcqs: [
        ["EASY", "Kilometres of road built are a project's", ["output", "impact", "input", "assumption"], "A", "Logframe.", "Logframe"],
        ["EASY", "Monitoring mainly tracks", ["progress against plans", "only final impact", "land values", "zoning"], "A", "Ongoing.", "M&E"],
        ["MEDIUM", "Improved public health from a water project is an", ["impact", "output", "activity", "input"], "A", "Long-term.", "Logframe"],
        ["MEDIUM", "Measuring conditions before a project starts provides a", ["baseline", "endline", "payback", "logframe"], "A", "Reference.", "M&E"],
        ["HARD", "The OECD-DAC criteria include relevance, effectiveness, efficiency, impact, sustainability and", ["coherence", "profitability", "popularity", "speed"], "A", "2019 revision.", "Evaluation"],
        ["HARD", "Community verification of public works spending is a", ["social audit", "financial audit only", "credit rating", "tender"], "A", "Accountability.", "M&E"],
      ],
    },
    "Asset management, operation and maintenance": {
      lesson: [
        { id: "am", type: "text", heading: "Asset management", body: "Maintain an asset register (location, condition, age, value); assess condition and risk; plan preventive maintenance, rehabilitation and renewal over the life cycle; and budget O&M adequately. ISO 55000 sets the framework. Under-funded O&M shortens asset life and raises lifetime costs." },
        { id: "f", type: "formula", label: "Straight-line depreciation", expression: "annual depreciation = (cost − salvage value)/useful life" },
        { id: "ex", type: "example", title: "Pump set", question: "Cost ₹10 lakh, salvage ₹1 lakh, life 9 years.", steps: ["(10 − 1)/9"], answer: "₹1 lakh per year" },
      ],
      mcqs: [
        ["EASY", "Scheduled servicing to prevent failures is", ["preventive maintenance", "reactive maintenance", "demolition", "replacement only"], "A", "Planned.", "Maintenance"],
        ["EASY", "A list of assets with condition and value is an", ["asset register", "asset bubble", "tender", "logframe"], "A", "Inventory.", "Asset management"],
        ["MEDIUM", "Cost ₹10 lakh, salvage ₹1 lakh, life 9 years gives annual depreciation of", ["₹1 lakh", "₹1.11 lakh", "₹0.9 lakh", "₹10 lakh"], "A", "9/9.", "Depreciation"],
        ["MEDIUM", "The international standard for asset management is", ["ISO 55000", "ISO 9001", "ISO 14001", "ISO 19115"], "A", "Standard.", "Asset management"],
        ["HARD", "Neglecting O&M budgets generally", ["shortens asset life and raises life-cycle cost", "reduces total cost", "improves service", "has no effect"], "A", "Deferred maintenance.", "O&M"],
        ["HARD", "Prioritising maintenance by likelihood and consequence of failure is", ["risk-based asset management", "zero-based budgeting", "value capture", "land pooling"], "A", "Risk.", "Asset management"],
      ],
    },
    "Institutional structures and capacity building": {
      lesson: [
        { id: "inst", type: "table", caption: "Institutions", headers: ["Institution", "Role"], rows: [["Urban local bodies", "Constitutional local governments (74th CAA)"], ["Development authorities", "Plan and develop land (DDA, BDA)"], ["Parastatals", "Water boards, housing boards"], ["Special purpose vehicles", "Smart City SPVs as companies under the Companies Act 2013"], ["Unified Metropolitan Transport Authorities", "Coordinate urban transport (NUTP 2006)"], ["Project management units", "Implement programmes"]] },
        { id: "cap", type: "text", heading: "Capacity building", body: "Cities face shortages of trained planners, engineers and finance staff. Measures: municipal cadres, training (National Urban Learning Platform), e-governance, knowledge sharing, and clear division of responsibilities between ULBs and parastatals." },
      ],
      mcqs: [
        ["EASY", "Smart City projects in India are implemented through", ["special purpose vehicles", "gram sabhas", "courts", "banks only"], "A", "SPVs.", "Institutions"],
        ["EASY", "Development authorities such as DDA mainly", ["plan and develop land", "collect income tax", "run schools", "conduct elections"], "A", "Role.", "Institutions"],
        ["MEDIUM", "Unified Metropolitan Transport Authorities were recommended by the", ["National Urban Transport Policy 2006", "Architects Act", "RERA", "Factories Act"], "A", "Coordination.", "Institutions"],
        ["MEDIUM", "Smart City SPVs are incorporated under the", ["Companies Act, 2013", "Societies Registration Act", "Cooperative Act", "RERA"], "A", "Company form.", "Institutions"],
        ["HARD", "A major constraint on urban planning in India is", ["shortage of trained planning staff", "excess planners", "too many master plans", "lack of land"], "A", "Capacity.", "Capacity"],
        ["HARD", "The National Urban Learning Platform supports", ["capacity building and knowledge sharing for cities", "tax collection", "land acquisition", "metro operations"], "A", "MoHUA.", "Capacity"],
      ],
    },
  },
};
