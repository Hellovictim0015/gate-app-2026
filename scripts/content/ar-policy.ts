// AR · Planning Policy and Practice and Infrastructure, Services and Utilities topics: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_POLICY: Record<string, Record<string, TopicContent>> = {
  "Planning Policy and Practice": {
    "Urbanisation: concepts, factors and trends": {
      lesson: [
        { id: "con", type: "text", heading: "Concepts", body: "Urbanisation is the rising share of population living in urban areas; urban growth is the increase in urban population. Components: natural increase, net rural–urban migration (push and pull factors) and reclassification of settlements (new towns and boundary expansion). Northam's S-curve shows slow initial, rapid middle and saturating final stages." },
        { id: "ind", type: "table", caption: "India (Census 2011)", headers: ["Indicator", "Value"], rows: [["Urban population share", "31.1% (377 million)"], ["Statutory towns", "4041"], ["Census towns", "3894 (up from 1362 in 2001)"], ["Million-plus urban agglomerations", "53"], ["Largest contributor to urban growth 2001–11", "Natural increase, followed by reclassification and migration"]] },
      ],
      mcqs: [
        ["EASY", "Urbanisation refers to", ["the rising share of population in urban areas", "rural population growth", "building height increase", "slum clearance"], "A", "Proportion.", "Concepts"],
        ["EASY", "India's urban population share in 2011 was about", ["31%", "18%", "50%", "60%"], "A", "Census.", "India"],
        ["MEDIUM", "The S-shaped curve of urbanisation was described by", ["Ray Northam", "Burgess", "Zipf", "Christaller"], "A", "Three stages.", "Concepts"],
        ["MEDIUM", "The number of million-plus urban agglomerations in Census 2011 was", ["53", "35", "23", "100"], "A", "Census.", "India"],
        ["HARD", "The sharp increase in Census towns between 2001 and 2011 reflects", ["reclassification of settlements", "only migration", "only natural increase", "boundary shrinkage"], "A", "1362 → 3894.", "Components"],
        ["HARD", "Job opportunities in cities acting on migrants are", ["pull factors", "push factors", "natural increase", "reclassification"], "A", "Migration.", "Factors"],
      ],
    },
    "International charters and mandates for planning": {
      lesson: [
        { id: "tab", type: "table", caption: "Charters and agendas", headers: ["Document", "Contribution"], rows: [["Athens Charter (CIAM 1933)", "Functional city: dwelling, work, recreation, circulation"], ["Habitat I (Vancouver 1976)", "Human settlements on the global agenda"], ["Machu Picchu Charter (1977)", "Critiqued rigid zoning; integrated planning"], ["Agenda 21 (Rio 1992)", "Sustainable development action plan"], ["Habitat II (Istanbul 1996)", "Habitat Agenda: adequate shelter for all"], ["SDGs (2015)", "Goal 11: sustainable cities and communities"], ["Sendai Framework (2015–2030)", "Disaster risk reduction"], ["New Urban Agenda (Habitat III, Quito 2016)", "Global urban development framework"]] },
      ],
      mcqs: [
        ["EASY", "The New Urban Agenda was adopted at", ["Habitat III, Quito, 2016", "Habitat I, Vancouver", "Rio 1992", "Paris 2015"], "A", "UN conference.", "Agendas"],
        ["EASY", "SDG 11 concerns", ["sustainable cities and communities", "zero hunger", "clean energy", "gender equality"], "A", "Goal 11.", "SDGs"],
        ["MEDIUM", "The Athens Charter (1933) defined the four functions of the city as dwelling, work, recreation and", ["circulation", "worship", "commerce", "education"], "A", "CIAM.", "Charters"],
        ["MEDIUM", "The Sendai Framework addresses", ["disaster risk reduction", "heritage conservation", "housing finance", "transport"], "A", "2015–2030.", "Agendas"],
        ["HARD", "The Machu Picchu Charter (1977) criticised", ["rigid functional zoning of the Athens Charter", "garden cities", "heritage protection", "participation"], "A", "Revision.", "Charters"],
        ["HARD", "Habitat II (1996) was held in", ["Istanbul", "Vancouver", "Quito", "Nairobi"], "A", "Habitat Agenda.", "Agendas"],
      ],
    },
    "Constitutional and legal provisions for planning": {
      lesson: [
        { id: "74", type: "text", heading: "74th Constitutional Amendment Act, 1992", body: "Added Part IXA and the 12th Schedule (18 functions for urban local bodies, beginning with urban planning including town planning, and regulation of land use and construction of buildings). It provides for three types of municipalities, State Election Commissions and State Finance Commissions, ward committees (population 3 lakh or more), District Planning Committees (Art. 243ZD) and Metropolitan Planning Committees (Art. 243ZE) for areas of 10 lakh or more. The 73rd Amendment did the same for panchayats (11th Schedule, 29 subjects)." },
        { id: "law", type: "callout", variant: "note", body: "States enact Town and Country Planning Acts (guided by the Model Town and Country Planning Law) that empower master plans, zoning and development authorities." },
      ],
      mcqs: [
        ["EASY", "Urban local bodies gained constitutional status through the", ["74th Amendment, 1992", "73rd Amendment", "42nd Amendment", "44th Amendment"], "A", "Part IXA.", "74th CAA"],
        ["EASY", "The 12th Schedule lists how many municipal functions?", ["18", "29", "11", "12"], "A", "Functions.", "74th CAA"],
        ["MEDIUM", "Metropolitan Planning Committees are provided under Article", ["243ZE", "243ZD", "243W", "300A"], "A", "Metro areas.", "Committees"],
        ["MEDIUM", "Panchayats were given constitutional status by the", ["73rd Amendment", "74th Amendment", "52nd Amendment", "86th Amendment"], "A", "Rural.", "73rd CAA"],
        ["HARD", "Ward committees are mandatory in municipalities with population of", ["3 lakh or more", "1 lakh or more", "10 lakh or more", "50,000 or more"], "A", "74th CAA.", "74th CAA"],
        ["HARD", "The first item of the 12th Schedule is", ["urban planning including town planning", "water supply", "fire services", "slum improvement"], "A", "List.", "74th CAA"],
      ],
    },
    "Planning policies and programmes in India": {
      lesson: [
        { id: "tab", type: "table", caption: "Programmes", headers: ["Programme", "Focus"], rows: [["IDSMT (1979)", "Integrated development of small and medium towns"], ["JNNURM (2005–14)", "Urban infrastructure and governance (UIG), basic services for the urban poor (BSUP), reform-linked"], ["Rajiv Awas Yojana (2011)", "Slum-free cities"], ["Swachh Bharat Mission–Urban (2014)", "Sanitation and solid waste"], ["AMRUT (2015)", "Water supply, sewerage, green spaces in 500 cities"], ["Smart Cities Mission (2015)", "100 cities, area-based and pan-city projects"], ["PMAY–Urban (2015)", "Housing for all"], ["HRIDAY (2015)", "Heritage city development"], ["National Urban Transport Policy (2006)", "Move people, not vehicles"]] },
      ],
      mcqs: [
        ["EASY", "JNNURM was launched in", ["2005", "2015", "1995", "2010"], "A", "Seven years.", "Programmes"],
        ["EASY", "AMRUT covers about how many cities?", ["500", "100", "50", "4000"], "A", "Mission.", "Programmes"],
        ["MEDIUM", "BSUP under JNNURM targeted", ["basic services for the urban poor", "big smart urban projects", "bus systems", "bridges"], "A", "Sub-mission.", "Programmes"],
        ["MEDIUM", "'Move people, not vehicles' is the principle of", ["National Urban Transport Policy 2006", "AMRUT", "HRIDAY", "RERA"], "A", "NUTP.", "Policies"],
        ["HARD", "IDSMT, launched in 1979, targeted", ["small and medium towns", "metropolitan cities", "villages", "industrial corridors"], "A", "Integrated development.", "Programmes"],
        ["HARD", "Reforms such as property tax reform and accrual accounting were mandatory under", ["JNNURM", "PMAY", "SBM", "HRIDAY"], "A", "Reform-linked funding.", "Programmes"],
      ],
    },
    "Types and hierarchy of plans": {
      lesson: [
        { id: "tab", type: "table", caption: "URDPFI plan hierarchy", headers: ["Plan", "Scope"], rows: [["Perspective plan", "Long-term (≈ 20–30 years) policy framework for a region or city"], ["Regional plan", "Settlements, resources and infrastructure across a region"], ["Development (master) plan", "City-wide land use, transport and infrastructure for ≈ 20 years"], ["Local area plan / zonal plan", "Detailed plans for parts of a city"], ["Special purpose plans", "Heritage, tourism, environment, transport"], ["Annual plans and projects", "Budgeted implementation"]] },
        { id: "cls", type: "text", heading: "Settlement classification (URDPFI)", body: "Small towns (< 50,000), medium towns (50,000–5 lakh), large cities (5–10 lakh), metropolitan cities (10 lakh–1 crore) and megapolises (> 1 crore)." },
      ],
      mcqs: [
        ["EASY", "The longest-horizon plan in the URDPFI hierarchy is the", ["perspective plan", "annual plan", "local area plan", "project plan"], "A", "20–30 years.", "Hierarchy"],
        ["EASY", "A master plan is also called a", ["development plan", "annual plan", "site plan", "layout plan"], "A", "City-wide.", "Hierarchy"],
        ["MEDIUM", "Detailed plans for a part of a city are", ["local area or zonal plans", "perspective plans", "regional plans", "national plans"], "A", "Sub-city.", "Hierarchy"],
        ["MEDIUM", "Under URDPFI, a city of 20 lakh is a", ["metropolitan city", "medium town", "megapolis", "small town"], "A", "10 lakh–1 crore.", "Classification"],
        ["HARD", "A city of more than 1 crore people is classified as a", ["megapolis", "metropolitan city", "large city", "conurbation only"], "A", "URDPFI.", "Classification"],
        ["HARD", "A plan focusing on heritage precincts is a", ["special purpose plan", "perspective plan", "regional plan", "annual plan"], "A", "Theme.", "Hierarchy"],
      ],
    },
    "URDPFI guidelines and development norms": {
      lesson: [
        { id: "doc", type: "text", heading: "URDPFI 2014", body: "The Urban and Regional Development Plans Formulation and Implementation Guidelines (MoUD, 2014) revised UDPFI (1996). Two volumes cover the planning system, plan formulation process, land use classification, norms for social and physical infrastructure, transport, environment, finance and simplified procedures, and implementation through land assembly tools." },
        { id: "tab", type: "table", caption: "Typical contents", headers: ["Area", "Guidance"], rows: [["Land use", "Recommended proportions by city size"], ["Densities", "Gross and net density ranges"], ["Facilities", "Population thresholds and area norms"], ["Transport", "Road hierarchy, right-of-way, parking"], ["Implementation", "Land pooling, TDR, accommodation reservation, PPP"]] },
      ],
      mcqs: [
        ["EASY", "URDPFI guidelines were published by the", ["Ministry of Urban Development (now MoHUA)", "BIS", "NITI Aayog", "MoEFCC"], "A", "2014.", "Document"],
        ["EASY", "URDPFI replaced the earlier", ["UDPFI guidelines of 1996", "NBC 2016", "Model Building Bye-laws", "Athens Charter"], "A", "Revision.", "Document"],
        ["MEDIUM", "URDPFI provides population thresholds for", ["social and physical infrastructure", "building materials", "structural design", "electrical wiring"], "A", "Facilities.", "Contents"],
        ["MEDIUM", "Land assembly tools recommended in URDPFI include", ["land pooling and TDR", "eminent domain only", "auction of all land", "rent control"], "A", "Implementation.", "Contents"],
        ["HARD", "Recommended land-use proportions in URDPFI vary with", ["city size category", "building height", "soil type", "climate zone only"], "A", "Classification.", "Contents"],
        ["HARD", "Accommodation reservation lets a landowner", ["build public amenities in exchange for extra development rights", "avoid all taxes", "skip approvals", "subdivide freely"], "A", "Incentive tool.", "Contents"],
      ],
    },
    "Land acquisition and eminent domain": {
      lesson: [
        { id: "ed", type: "text", heading: "Eminent domain", body: "The sovereign power of the state to take private property for public purpose with compensation. In India, the right to property is a constitutional right under Article 300A (it ceased to be a fundamental right after the 44th Amendment, 1978)." },
        { id: "act", type: "table", caption: "RFCTLARR Act, 2013", headers: ["Provision", "Detail"], rows: [["Replaced", "Land Acquisition Act, 1894"], ["Compensation", "Market value × factor (up to 2 in rural areas) + 100% solatium: up to ~4× rural, 2× urban"], ["Consent", "80% of affected families for private projects; 70% for PPP"], ["Social Impact Assessment", "Mandatory for most acquisitions"], ["R&R", "Rehabilitation and resettlement entitlements"]] },
      ],
      mcqs: [
        ["EASY", "Eminent domain is the state's power to", ["acquire private property for public purpose", "tax income", "regulate rent", "license architects"], "A", "Definition.", "Eminent domain"],
        ["EASY", "The 2013 Act replaced the", ["Land Acquisition Act, 1894", "Transfer of Property Act", "Registration Act", "Easements Act"], "A", "RFCTLARR.", "Law"],
        ["MEDIUM", "The right to property in India is now protected under Article", ["300A", "31", "19(1)(f)", "21"], "A", "44th Amendment.", "Constitution"],
        ["MEDIUM", "For private projects the 2013 Act requires consent of", ["80% of affected families", "50%", "100%", "70%"], "A", "PPP needs 70%.", "Law"],
        ["HARD", "Compensation for rural land under the 2013 Act can reach about", ["four times market value", "market value only", "ten times", "half of market value"], "A", "Factor plus solatium.", "Law"],
        ["HARD", "The 2013 Act makes mandatory a", ["Social Impact Assessment", "heritage impact assessment", "traffic impact assessment", "fire NOC"], "A", "SIA.", "Law"],
      ],
    },
    "Land pooling and readjustment": {
      lesson: [
        { id: "def", type: "text", heading: "Mechanism", body: "Landowners pool parcels; the authority plans and provides roads, utilities and amenities, returns reconstituted serviced plots (typically 40–60% of the original area) and keeps the rest for infrastructure and sale to recover costs. Owners benefit from higher land values without displacement." },
        { id: "ex", type: "table", caption: "Examples", headers: ["Scheme", "Notes"], rows: [["Town Planning Schemes (Gujarat, Maharashtra)", "Bombay TP Act 1915; Gujarat TPUD Act 1976"], ["Delhi Land Pooling Policy (2018)", "60:40 return to owners for large pools"], ["Amaravati (Andhra Pradesh)", "Large-scale voluntary pooling"], ["Land readjustment (Japan, Korea, Germany)", "International precedent"]] },
        { id: "calc", type: "example", title: "Return", question: "Owners pool 10 ha; 50% is returned as serviced plots.", steps: ["10 × 0.5"], answer: "5 ha of developed plots returned" },
      ],
      mcqs: [
        ["EASY", "In land pooling, owners receive", ["reconstituted serviced plots", "only cash", "nothing", "tax rebates only"], "A", "Plot return.", "Mechanism"],
        ["EASY", "Town Planning Schemes in Gujarat are a form of", ["land readjustment", "eminent domain", "rent control", "zoning only"], "A", "Pooling.", "Examples"],
        ["MEDIUM", "If 10 ha is pooled and 50% returned, owners get", ["5 ha", "10 ha", "2 ha", "8 ha"], "A", "Half.", "Computation"],
        ["MEDIUM", "Land retained by the authority is used for", ["infrastructure and cost-recovery sale", "agriculture", "nothing", "returning to owners"], "A", "Roads, amenities.", "Mechanism"],
        ["HARD", "The earliest Indian legal basis for Town Planning Schemes is the", ["Bombay Town Planning Act, 1915", "RFCTLARR Act, 2013", "Architects Act, 1972", "Factories Act, 1948"], "A", "Historic.", "Examples"],
        ["HARD", "A key advantage of land pooling over acquisition is", ["owners share in value gains without displacement", "faster court process always", "no planning needed", "no infrastructure cost"], "A", "Equity.", "Mechanism"],
      ],
    },
    "Laws governing land": {
      lesson: [
        { id: "tab", type: "table", caption: "Key laws", headers: ["Law", "Purpose"], rows: [["Transfer of Property Act, 1882", "Sale, mortgage, lease, gift"], ["Registration Act, 1908", "Registration of documents"], ["Indian Easements Act, 1882", "Rights such as way, light and air"], ["Urban Land (Ceiling and Regulation) Act, 1976", "Limited urban landholding; repealed 1999"], ["Model Tenancy Act, 2021", "Rental housing framework"], ["Forest (Conservation) Act, 1980", "Diversion of forest land"], ["CRZ Notification (2019)", "Coastal regulation zones"], ["State land revenue codes", "Records, conversion of agricultural land"]] },
      ],
      mcqs: [
        ["EASY", "The right of way over another's land is an", ["easement", "eminent domain", "TDR", "lease"], "A", "Easements Act.", "Laws"],
        ["EASY", "Documents of sale are registered under the", ["Registration Act, 1908", "Arbitration Act", "Factories Act", "RERA only"], "A", "Statute.", "Laws"],
        ["MEDIUM", "The Urban Land Ceiling Act was repealed by Parliament in", ["1999", "1976", "2005", "2013"], "A", "JNNURM reform.", "Laws"],
        ["MEDIUM", "Development along the coast is regulated by the", ["CRZ notification", "Forest Act", "Factories Act", "Easements Act"], "A", "Coastal zones.", "Laws"],
        ["HARD", "The Model Tenancy Act was approved in", ["2021", "2016", "1999", "2005"], "A", "Rental housing.", "Laws"],
        ["HARD", "Sale, mortgage and lease of immovable property are governed by the", ["Transfer of Property Act, 1882", "Registration Act alone", "Contract Act only", "Stamp Act only"], "A", "Statute.", "Laws"],
      ],
    },
    "Urban governance and local self-government": {
      lesson: [
        { id: "ulb", type: "table", caption: "Urban local bodies (74th CAA)", headers: ["Body", "Area"], rows: [["Municipal corporation", "Larger urban areas"], ["Municipal council", "Smaller urban areas"], ["Nagar panchayat", "Areas in transition from rural to urban"], ["Cantonment boards", "Military areas (central law)"], ["Development authorities and parastatals", "e.g. DDA (1957), water boards"]] },
        { id: "str", type: "text", heading: "Structure", body: "Elected councils headed by a mayor or chairperson set policy; the executive is led by a municipal commissioner or chief officer. State Finance Commissions recommend fiscal transfers; State Election Commissions conduct elections. Overlapping parastatals can fragment accountability." },
      ],
      mcqs: [
        ["EASY", "A transitional area from rural to urban is governed by a", ["nagar panchayat", "municipal corporation", "gram sabha", "development authority"], "A", "74th CAA.", "ULBs"],
        ["EASY", "The executive head of a municipal corporation is usually the", ["municipal commissioner", "mayor alone", "district judge", "chief architect"], "A", "Administrative head.", "Structure"],
        ["MEDIUM", "The Delhi Development Authority was set up in", ["1957", "1992", "1972", "2005"], "A", "Delhi Development Act.", "Parastatals"],
        ["MEDIUM", "Municipal elections are conducted by the", ["State Election Commission", "Election Commission of India", "Finance Commission", "High Court"], "A", "74th CAA.", "Structure"],
        ["HARD", "Fiscal transfers from states to ULBs are recommended by", ["State Finance Commissions", "NITI Aayog", "RBI", "CAG"], "A", "Article 243Y.", "Finance"],
        ["HARD", "A common governance problem caused by parastatals is", ["fragmented accountability", "excess democracy", "too many elections", "lack of engineers"], "A", "Overlap.", "Issues"],
      ],
    },
    "Urban reforms and good governance": {
      lesson: [
        { id: "ref", type: "table", caption: "Typical urban reforms", headers: ["Reform", "Aim"], rows: [["E-governance", "Online services and records"], ["Property tax reform (GIS-based)", "Wider coverage, better collection"], ["Accrual double-entry accounting", "Financial transparency"], ["User charges", "Cost recovery for services"], ["Public disclosure and community participation laws", "Accountability"], ["Rent control and stamp duty reform", "Efficient land markets"]] },
        { id: "gg", type: "text", heading: "Good governance", body: "UNDP characteristics: participation, rule of law, transparency, responsiveness, consensus orientation, equity and inclusiveness, effectiveness and efficiency, and accountability." },
      ],
      mcqs: [
        ["EASY", "Accrual-based double-entry accounting improves", ["financial transparency", "building height", "traffic speed", "rainfall"], "A", "Reform.", "Reforms"],
        ["EASY", "Transparency and accountability are features of", ["good governance", "zoning", "land pooling", "eminent domain"], "A", "UNDP.", "Governance"],
        ["MEDIUM", "GIS-based property tax reform mainly increases", ["coverage and collection efficiency", "construction cost", "land acquisition", "density"], "A", "Mapping assets.", "Reforms"],
        ["MEDIUM", "A law requiring municipalities to publish performance data is a", ["public disclosure law", "rent control law", "land ceiling law", "factories law"], "A", "JNNURM reform.", "Reforms"],
        ["HARD", "UNDP lists how many characteristics of good governance?", ["8", "5", "3", "12"], "A", "List.", "Governance"],
        ["HARD", "User charges for water mainly aim at", ["cost recovery and efficient use", "raising land values", "reducing participation", "zoning"], "A", "Pricing.", "Reforms"],
      ],
    },
    "Participatory planning and technology": {
      lesson: [
        { id: "arn", type: "table", caption: "Arnstein's ladder of citizen participation (1969)", headers: ["Level", "Rungs"], rows: [["Non-participation", "Manipulation, therapy"], ["Tokenism", "Informing, consultation, placation"], ["Citizen power", "Partnership, delegated power, citizen control"]] },
        { id: "tools", type: "text", heading: "Practice", body: "Tools include public hearings, ward committees and area sabhas, participatory budgeting (Porto Alegre 1989; Pune in India), community mapping, design charrettes, and digital platforms: participatory GIS, online consultations, apps and social media. Technology can widen reach but must address the digital divide." },
      ],
      mcqs: [
        ["EASY", "The ladder of citizen participation was proposed by", ["Sherry Arnstein", "Jane Jacobs", "Paul Davidoff", "Patsy Healey"], "A", "1969.", "Arnstein"],
        ["EASY", "Arnstein's ladder has how many rungs?", ["8", "5", "3", "10"], "A", "Eight rungs.", "Arnstein"],
        ["MEDIUM", "Consultation falls in Arnstein's category of", ["tokenism", "citizen power", "non-participation", "delegated power"], "A", "Middle rungs.", "Arnstein"],
        ["MEDIUM", "Participatory budgeting originated in", ["Porto Alegre", "Curitiba", "Bogotá", "Pune"], "A", "1989.", "Tools"],
        ["HARD", "The top rung of Arnstein's ladder is", ["citizen control", "partnership", "delegated power", "placation"], "A", "Highest.", "Arnstein"],
        ["HARD", "A key risk of purely digital participation is", ["excluding people without internet access", "too much accuracy", "lower cost", "faster feedback"], "A", "Digital divide.", "Technology"],
      ],
    },
    "Municipal, land and cadastral information systems": {
      lesson: [
        { id: "def", type: "text", heading: "Concepts", body: "A cadastre is a parcel-based register of ownership, boundaries and values. Land information systems (LIS) integrate cadastral, land-use and valuation data; municipal information systems support property tax, licences and services. India largely has presumptive (deed registration) titles rather than conclusive Torrens titles guaranteed by the state." },
        { id: "prog", type: "table", caption: "Indian initiatives", headers: ["Initiative", "Focus"], rows: [["DILRMP", "Digitising land records, registration and maps"], ["ULPIN (Bhu-Aadhaar)", "14-digit unique land parcel identification number"], ["SVAMITVA (2020)", "Drone surveys of rural inhabited areas, property cards"], ["NAKSHA", "Urban land survey and records"], ["e-Municipality platforms", "Online municipal services"]] },
      ],
      mcqs: [
        ["EASY", "A cadastre records", ["land parcels, ownership and boundaries", "rainfall", "traffic volumes", "building heights only"], "A", "Definition.", "Concepts"],
        ["EASY", "SVAMITVA uses", ["drone surveys of rural inhabited areas", "satellite rainfall data", "traffic cameras", "census forms only"], "A", "Property cards.", "Initiatives"],
        ["MEDIUM", "ULPIN is a unique identifier for", ["land parcels", "citizens", "vehicles", "buildings' energy"], "A", "Bhu-Aadhaar.", "Initiatives"],
        ["MEDIUM", "A title system where the state guarantees ownership is the", ["Torrens system", "deed registration", "zoning", "eminent domain"], "A", "Conclusive title.", "Concepts"],
        ["HARD", "India's land titles are largely", ["presumptive under deed registration", "conclusive Torrens titles", "state-owned only", "unrecorded"], "A", "Registration Act.", "Concepts"],
        ["HARD", "DILRMP aims at", ["modernising and digitising land records", "rural roads", "housing finance", "metro rail"], "A", "Programme.", "Initiatives"],
      ],
    },
  },

  "Infrastructure, Services and Utilities": {
    "Sources of water, intakes and service reservoirs": {
      lesson: [
        { id: "src", type: "text", heading: "Sources and intakes", body: "Surface sources: rivers, lakes, impounding reservoirs and canals; groundwater sources: open and tube wells, springs and infiltration galleries. Intakes (river, reservoir, lake, canal; intake towers with gates at several levels) draw water while excluding debris." },
        { id: "res", type: "text", heading: "Service reservoirs and pumps", body: "Elevated (ESR) and ground-level (GLSR) service reservoirs balance fluctuating hourly demand against steady pumping, provide pressure and store water for fire and emergencies; balancing capacity is found by the mass-curve method (commonly about one-third of daily demand)." },
        { id: "f", type: "formula", label: "Pump power", expression: "P = ρ g Q H/η" },
        { id: "ex", type: "example", title: "Pumping", question: "Q = 0.1 m³/s, H = 30 m, η = 0.75.", steps: ["P = 1000 × 9.81 × 0.1 × 30/0.75"], answer: "≈ 39 kW" },
      ],
      mcqs: [
        ["EASY", "An infiltration gallery draws water from", ["subsurface sand and gravel near a river", "the sea surface", "rooftops", "sewers"], "A", "Groundwater.", "Sources"],
        ["EASY", "Service reservoirs mainly", ["balance hourly demand and steady supply", "treat sewage", "store sludge", "generate power"], "A", "Equalisation.", "Reservoirs"],
        ["MEDIUM", "Pumping 0.1 m³/s against 30 m head at 75% efficiency needs about", ["39 kW", "29 kW", "3.9 kW", "390 kW"], "A", "ρgQH/η.", "Pumps"],
        ["MEDIUM", "Balancing storage of a service reservoir is determined by the", ["mass-curve method", "rational method", "Hardy Cross method", "Webster's method"], "A", "Cumulative demand.", "Reservoirs"],
        ["HARD", "Intake towers have inlets at several levels to", ["draw the best-quality water as levels change", "increase pressure", "reduce cost", "store fish"], "A", "Stratification.", "Intakes"],
        ["HARD", "Doubling pumping head at the same flow and efficiency", ["doubles the power", "halves the power", "does not change power", "quadruples power"], "A", "Linear in H.", "Pumps"],
      ],
    },
    "Water-sensitive urban design": {
      lesson: [
        { id: "def", type: "text", heading: "Approach", body: "Water-sensitive urban design (WSUD) integrates water supply, wastewater, stormwater and groundwater management with urban design to mimic natural hydrology: reduce runoff peaks and volumes, improve water quality, harvest and reuse water, and create amenity. Related terms: low impact development (US), sustainable drainage systems (SuDS, UK), sponge cities (China)." },
        { id: "tools", type: "table", caption: "Measures", headers: ["Measure", "Function"], rows: [["Bioretention / rain gardens", "Filter and infiltrate runoff"], ["Vegetated swales", "Convey and treat stormwater"], ["Permeable paving", "Infiltration through surfaces"], ["Detention and retention ponds", "Attenuate peaks; permanent pool for retention"], ["Constructed wetlands", "Treat water, habitat"], ["Green roofs, rainwater tanks", "Source control and reuse"]] },
      ],
      mcqs: [
        ["EASY", "WSUD aims to make urban water management", ["mimic natural hydrology", "maximise impervious surfaces", "pipe all water away fast", "ignore groundwater"], "A", "Integration.", "Approach"],
        ["EASY", "A shallow vegetated channel conveying stormwater is a", ["swale", "sewer", "culvert", "flume"], "A", "Green infrastructure.", "Measures"],
        ["MEDIUM", "China's version of WSUD is called", ["sponge cities", "smart cities", "eco-towns", "garden cities"], "A", "Policy.", "Approach"],
        ["MEDIUM", "A detention pond differs from a retention pond in that it", ["drains completely between storms", "keeps a permanent pool", "treats sewage", "stores drinking water"], "A", "Dry basin.", "Measures"],
        ["HARD", "Rain gardens primarily provide", ["filtration and infiltration of runoff", "drinking water", "flood walls", "sewage treatment"], "A", "Bioretention.", "Measures"],
        ["HARD", "SuDS is the term used mainly in", ["the United Kingdom", "the United States", "Australia", "China"], "A", "Sustainable drainage.", "Approach"],
      ],
    },
    "On-site and decentralised sanitation": {
      lesson: [
        { id: "opt", type: "table", caption: "Options", headers: ["System", "Notes"], rows: [["Septic tank + soak pit", "Individual buildings without sewers"], ["Twin-pit pour-flush latrine", "Low cost; alternate pits"], ["DEWATS", "Settler, anaerobic baffled reactor, anaerobic filter, planted gravel filter"], ["Bio-digester toilets", "Railways, remote areas"], ["Faecal sludge treatment plants", "Treat septage collected by vacuum trucks"]] },
        { id: "pol", type: "text", heading: "Policy", body: "India's National Policy on Faecal Sludge and Septage Management (2017) recognises that most urban households rely on on-site systems. Swachh Bharat Mission certifications progress from ODF to ODF+ and ODF++ (safe management of faecal sludge)." },
      ],
      mcqs: [
        ["EASY", "DEWATS stands for", ["decentralised wastewater treatment systems", "deep water treatment", "dewatering systems", "desalination works"], "A", "Acronym.", "Systems"],
        ["EASY", "Septage from septic tanks is emptied by", ["vacuum trucks", "rain", "gravity sewers", "pumps into rivers"], "A", "FSSM.", "Systems"],
        ["MEDIUM", "India's FSSM policy was issued in", ["2017", "2005", "1992", "2021"], "A", "MoHUA.", "Policy"],
        ["MEDIUM", "ODF++ status requires", ["safe management of faecal sludge and sewage", "only toilet construction", "zero rainfall", "piped water"], "A", "SBM.", "Policy"],
        ["HARD", "An anaerobic baffled reactor forces wastewater to", ["flow up and down through sludge compartments", "aerate rapidly", "evaporate", "freeze"], "A", "Contact.", "Systems"],
        ["HARD", "Decentralised sanitation suits", ["areas where sewer networks are absent or uneconomical", "only dense CBDs with sewers", "airports", "all high-rises"], "A", "Context.", "Systems"],
      ],
    },
    "Sewer appurtenances": {
      lesson: [
        { id: "tab", type: "table", caption: "Appurtenances", headers: ["Item", "Purpose"], rows: [["Manholes", "Access at junctions, changes of direction, gradient or size and at regular intervals"], ["Drop manholes", "Where an incoming sewer is much higher (about 0.6 m or more) than the outgoing one"], ["Lamp holes and clean-outs", "Inspection and cleaning"], ["Flushing tanks", "Periodic flushing of flat upper sewers"], ["Inverted siphons", "Carry sewage under obstacles (depressed sewers)"], ["Catch basins / gully inlets", "Admit stormwater, trap grit"], ["Ventilating shafts", "Release sewer gases"], ["Regulators and overflows", "Divert excess in combined systems"]] },
        { id: "v", type: "callout", variant: "note", body: "Sewers are designed for a self-cleansing velocity of about 0.6 m/s (higher for storm drains) and limited to about 3 m/s to prevent scour." },
      ],
      mcqs: [
        ["EASY", "Access to sewers for inspection and cleaning is provided by", ["manholes", "intakes", "weirs", "spillways"], "A", "Access.", "Appurtenances"],
        ["EASY", "A sewer passing below a river uses an", ["inverted siphon", "drop manhole", "flushing tank", "lamp hole"], "A", "Depressed sewer.", "Appurtenances"],
        ["MEDIUM", "Drop manholes are used when", ["an incoming sewer is much higher than the outgoing", "pipes are the same level", "sewers are full", "flow is reversed"], "A", "Level difference.", "Appurtenances"],
        ["MEDIUM", "The self-cleansing velocity for sanitary sewers is about", ["0.6 m/s", "3 m/s", "0.06 m/s", "6 m/s"], "A", "CPHEEO.", "Design"],
        ["HARD", "Flushing tanks are most useful for", ["flat upper reaches with low flows", "trunk sewers", "storm drains in floods", "pressure mains"], "A", "Deposition.", "Appurtenances"],
        ["HARD", "Velocities above about 3 m/s in sewers risk", ["scour of the pipe", "deposition", "freezing", "siphonage only"], "A", "Erosion.", "Design"],
      ],
    },
    "Surface runoff, flood protection and rainwater harvesting": {
      lesson: [
        { id: "f", type: "formula", label: "Rational method", expression: "Q = C·I·A/360 (Q in m³/s, I in mm/h for duration = time of concentration, A in ha)" },
        { id: "ex", type: "example", title: "Storm drain", question: "C = 0.7, I = 50 mm/h, A = 10 ha.", steps: ["Q = 0.7 × 50 × 10/360"], answer: "≈ 0.97 m³/s" },
        { id: "fp", type: "table", caption: "Flood protection", headers: ["Measure", "Type"], rows: [["Embankments, levees, flood walls", "Structural"], ["Channel improvement, diversion", "Structural"], ["Detention basins, reservoirs", "Structural storage"], ["Floodplain zoning, early warning, insurance", "Non-structural"], ["Rainwater harvesting and recharge", "Source control"]] },
      ],
      mcqs: [
        ["EASY", "The rational formula relates peak runoff to runoff coefficient, rainfall intensity and", ["catchment area", "pipe roughness", "population", "slope only"], "A", "Q = CIA.", "Runoff"],
        ["EASY", "Floodplain zoning is a", ["non-structural measure", "structural measure", "type of dam", "levee"], "A", "Land-use control.", "Flood protection"],
        ["MEDIUM", "C = 0.7, I = 50 mm/h and A = 10 ha give a peak flow of about", ["0.97 m³/s", "9.7 m³/s", "0.097 m³/s", "350 m³/s"], "A", "CIA/360.", "Runoff"],
        ["MEDIUM", "The rainfall duration used in the rational method equals the", ["time of concentration", "storm return period", "24 hours", "one hour always"], "A", "Peak response.", "Runoff"],
        ["HARD", "Urbanisation generally makes the runoff coefficient", ["higher", "lower", "zero", "unchanged"], "A", "Impervious surfaces.", "Runoff"],
        ["HARD", "Doubling catchment area at the same C and I", ["doubles peak runoff", "halves it", "quadruples it", "leaves it unchanged"], "A", "Linear.", "Runoff"],
      ],
    },
    "Location and area requirements for urban facilities": {
      lesson: [
        { id: "crit", type: "table", caption: "Siting criteria", headers: ["Facility", "Considerations"], rows: [["Water treatment plant", "Near source, above flood level, gravity distribution"], ["Sewage treatment plant", "Low-lying for gravity flow, downwind, buffer from housing, near disposal point"], ["Sanitary landfill", "Away from water bodies, airports and habitation; impermeable soil; deep water table"], ["Electric substations", "Load centres, access for equipment, safety clearances"], ["Fire stations", "Short response times; road access and central locations"], ["Bus depots and terminals", "Access to arterial roads, adequate land"]] },
        { id: "gen", type: "text", heading: "General principles", body: "Facilities are planned using population thresholds and catchments (URDPFI), land suitability, accessibility, environmental compatibility and buffers, future expansion and integration with the land-use plan. GIS site-suitability analysis combines these criteria." },
      ],
      mcqs: [
        ["EASY", "Sewage treatment plants are usually located", ["at lower elevations, downwind of settlements", "on hilltops upwind", "in the CBD", "next to schools"], "A", "Gravity and odour.", "Siting"],
        ["EASY", "Fire stations are sited mainly for", ["short response times", "scenic views", "low land cost only", "proximity to landfills"], "A", "Emergency.", "Siting"],
        ["MEDIUM", "Sanitary landfills should be sited on", ["low-permeability soils with deep water tables", "sandy riverbanks", "wetlands", "aquifer recharge zones"], "A", "Leachate.", "Siting"],
        ["MEDIUM", "Landfills are kept away from airports because of", ["bird hazards to aircraft", "noise from planes", "radar interference only", "land cost"], "A", "Bird strikes.", "Siting"],
        ["HARD", "Water treatment plants are ideally placed above flood level and", ["at a height allowing gravity distribution", "below sea level", "in the city centre", "beside landfills"], "A", "Energy saving.", "Siting"],
        ["HARD", "Combining multiple criteria to find suitable sites is done with", ["GIS suitability analysis", "the rational method", "Sabine's formula", "Webster's method"], "A", "Overlay.", "Methods"],
      ],
    },
    "Power transmission and distribution": {
      lesson: [
        { id: "chain", type: "text", heading: "Supply chain", body: "Generation (≈ 11–25 kV) is stepped up to transmission voltages (765, 400, 220, 132 kV), stepped down at grid substations to sub-transmission (66/33 kV), then to 11 kV primary distribution, and finally through distribution transformers to 433/230 V for consumers. High voltage reduces current and therefore I²R losses." },
        { id: "tab", type: "table", caption: "Planning aspects", headers: ["Aspect", "Detail"], rows: [["Overhead vs underground", "Overhead cheaper; underground safer and more reliable in dense areas"], ["Right of way", "Corridor width increases with voltage"], ["AT&C losses", "Aggregate technical and commercial losses"], ["Load forecasting", "Per capita demand and land-use-based loads"]] },
      ],
      mcqs: [
        ["EASY", "Electricity is transmitted at high voltage to reduce", ["line losses", "generation", "safety clearances", "frequency"], "A", "I²R.", "Transmission"],
        ["EASY", "Primary distribution in Indian cities is commonly at", ["11 kV", "400 kV", "230 V", "765 kV"], "A", "Distribution feeders.", "Distribution"],
        ["MEDIUM", "Underground cables are preferred in dense areas because they are", ["safer and less visually intrusive", "cheaper", "easier to repair", "lighter"], "A", "Trade-offs.", "Distribution"],
        ["MEDIUM", "Right-of-way corridor width for lines generally", ["increases with voltage", "decreases with voltage", "is fixed", "depends on colour"], "A", "Clearances.", "Planning"],
        ["HARD", "For a given power, doubling transmission voltage reduces I²R losses to", ["one-quarter", "one-half", "double", "unchanged"], "A", "Current halves.", "Transmission"],
        ["HARD", "AT&C losses include technical losses and", ["commercial losses such as theft and billing inefficiency", "generation losses", "fuel costs", "transformer ratings"], "A", "Aggregate.", "Planning"],
      ],
    },
    "Transformers, feeders and substations": {
      lesson: [
        { id: "tr", type: "formula", label: "Transformer", expression: "V₁/V₂ = N₁/N₂;  apparent power kVA = kW/power factor" },
        { id: "ex", type: "example", title: "Sizing", question: "Connected demand 400 kW at power factor 0.8.", steps: ["kVA = 400/0.8 = 500"], answer: "Choose a standard rating above 500 kVA (e.g. 630 kVA)" },
        { id: "tab", type: "table", caption: "Network terms", headers: ["Term", "Meaning"], rows: [["Feeder", "Conductor from substation to a distribution area with no tappings"], ["Distributor", "Conductor with tappings for consumers"], ["Service mains", "Connection to a consumer"], ["Radial system", "Simple, cheap, no redundancy"], ["Ring main", "Looped supply; higher reliability"], ["Substations", "Outdoor, indoor, pole-mounted (small loads), compact package units"]] },
      ],
      mcqs: [
        ["EASY", "A transformer changes", ["voltage levels", "frequency", "power factor only", "DC to AC"], "A", "Turns ratio.", "Transformers"],
        ["EASY", "A conductor from a substation without tappings is a", ["feeder", "distributor", "service main", "earth wire"], "A", "Definition.", "Network"],
        ["MEDIUM", "400 kW at power factor 0.8 corresponds to", ["500 kVA", "320 kVA", "400 kVA", "800 kVA"], "A", "kW/pf.", "Sizing"],
        ["MEDIUM", "An 11 kV/433 V transformer has a turns ratio of about", ["25", "11", "2.5", "433"], "A", "11000/433.", "Transformers"],
        ["HARD", "Ring main distribution is preferred over radial because it", ["maintains supply if one section fails", "is cheaper", "uses fewer cables", "needs no switches"], "A", "Redundancy.", "Network"],
        ["HARD", "Small loads in residential lanes are often served by", ["pole-mounted transformers", "765 kV substations", "generating stations", "HVDC links"], "A", "Low capacity.", "Substations"],
      ],
    },
  },
};
