// AR · Urban Design and Conservation and Town Planning, Housing and Real Estate topics: lessons and practice MCQs
// (original content). Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const AR_URBAN: Record<string, Record<string, TopicContent>> = {
  "Urban Design and Conservation": {
    "Historical and modern examples of urban design": {
      lesson: [
        { id: "tab", type: "table", caption: "Landmark schemes", headers: ["Place", "Designer and idea"], rows: [["Rome (1585–90)", "Sixtus V: straight streets linking basilicas, obelisks as markers"], ["Washington DC (1791)", "L'Enfant: diagonal avenues over a grid"], ["Paris (1853–70)", "Haussmann: boulevards, sanitation, uniform façades"], ["Barcelona Eixample (1859)", "Ildefons Cerdà: chamfered blocks of ~113 m"], ["Jaipur (1727)", "Vidyadhar Bhattacharya: nine-square grid, wide bazaars"], ["New Delhi (1912–31)", "Lutyens and Baker: Rajpath axis, hexagonal grid"], ["Chandigarh (1951)", "Le Corbusier: sectors ~800 × 1200 m, 7V road hierarchy"], ["Brasília (1960)", "Lúcio Costa plan, Oscar Niemeyer buildings"]] },
      ],
      mcqs: [
        ["EASY", "Chandigarh's master plan was prepared by", ["Le Corbusier", "Edwin Lutyens", "Lúcio Costa", "Ebenezer Howard"], "A", "1951.", "Examples"],
        ["EASY", "The boulevards of Paris were created under", ["Baron Haussmann", "Ildefons Cerdà", "Pierre L'Enfant", "Daniel Burnham"], "A", "Second Empire.", "Examples"],
        ["MEDIUM", "Barcelona's Eixample, with chamfered blocks, was designed by", ["Ildefons Cerdà", "Antoni Gaudí", "Camillo Sitte", "Haussmann"], "A", "1859.", "Examples"],
        ["MEDIUM", "Jaipur was planned by", ["Vidyadhar Bhattacharya", "B. V. Doshi", "Charles Correa", "Otto Koenigsberger"], "A", "Sawai Jai Singh II.", "Examples"],
        ["HARD", "The '7V' system refers to", ["Chandigarh's road hierarchy", "Brasília's axes", "Delhi's ring roads", "Jaipur's bazaars"], "A", "Le Corbusier.", "Examples"],
        ["HARD", "Brasília's pilot plan was designed by", ["Lúcio Costa", "Oscar Niemeyer", "Roberto Burle Marx", "Le Corbusier"], "A", "Niemeyer designed buildings.", "Examples"],
      ],
    },
    "Elements of the urban built environment": {
      lesson: [
        { id: "lynch", type: "table", caption: "Kevin Lynch, The Image of the City (1960)", headers: ["Element", "Meaning"], rows: [["Paths", "Channels of movement: streets, walkways"], ["Edges", "Linear boundaries: shores, walls, rail lines"], ["Districts", "Areas with common character"], ["Nodes", "Strategic points: junctions, squares"], ["Landmarks", "External reference points: towers, monuments"]] },
        { id: "terms", type: "text", heading: "Morphology terms", body: "Urban form is the physical shape of the city; fabric is the overall built mass; pattern is the arrangement of streets and blocks (grid, organic, radial); grain describes plot and building size (fine grain: many small plots); texture describes the variety of building forms. Figure–ground drawings (Nolli's map of Rome, 1748) show built mass in black and open space in white." },
      ],
      mcqs: [
        ["EASY", "Kevin Lynch identified how many elements of city image?", ["5", "3", "7", "4"], "A", "Paths, edges, districts, nodes, landmarks.", "Lynch"],
        ["EASY", "A city wall or shoreline is, in Lynch's terms, an", ["edge", "node", "path", "landmark"], "A", "Linear boundary.", "Lynch"],
        ["MEDIUM", "A figure–ground map shows", ["built mass versus open space", "land values", "traffic flow", "topography"], "A", "Nolli map.", "Morphology"],
        ["MEDIUM", "Many small plots and buildings make an urban fabric of", ["fine grain", "coarse grain", "low texture", "no pattern"], "A", "Grain.", "Morphology"],
        ["HARD", "Nolli's map of 1748 depicted", ["Rome", "Paris", "Venice", "Florence"], "A", "Public interiors as open space.", "Morphology"],
        ["HARD", "A busy junction where people make choices of direction is a", ["node", "district", "edge", "landmark"], "A", "Strategic point.", "Lynch"],
      ],
    },
    "Theories, principles and tools of urban design": {
      lesson: [
        { id: "tab", type: "table", caption: "Key thinkers", headers: ["Author", "Contribution"], rows: [["Camillo Sitte (1889)", "Artistic principles: enclosed, irregular squares"], ["Gordon Cullen (1961)", "Townscape: serial vision, place, content"], ["Jane Jacobs (1961)", "Mixed uses, short blocks, density, 'eyes on the street'"], ["Kevin Lynch (1960, 1981)", "Imageability; Good City Form performance dimensions"], ["Christopher Alexander (1977)", "A Pattern Language: 253 patterns"], ["Oscar Newman (1972)", "Defensible space"], ["Jan Gehl", "Life Between Buildings: human-scale public life"], ["Aldo Rossi, Rob Krier", "Typology and urban space types"]] },
        { id: "encl", type: "formula", label: "Sense of enclosure (street height H : width W)", expression: "1:1 strong enclosure;  1:2 comfortable;  1:3 minimum sense;  1:4 or wider: enclosure lost" },
      ],
      mcqs: [
        ["EASY", "'Eyes on the street' is associated with", ["Jane Jacobs", "Le Corbusier", "Ebenezer Howard", "Gordon Cullen"], "A", "1961.", "Theories"],
        ["EASY", "Serial vision was described by", ["Gordon Cullen", "Kevin Lynch", "Camillo Sitte", "Jan Gehl"], "A", "Townscape.", "Theories"],
        ["MEDIUM", "A Pattern Language was written by", ["Christopher Alexander", "Christopher Wren", "Aldo Rossi", "Rob Krier"], "A", "1977.", "Theories"],
        ["MEDIUM", "Defensible space theory was proposed by", ["Oscar Newman", "William Whyte", "Jane Jacobs", "Clarence Perry"], "A", "1972.", "Theories"],
        ["HARD", "A street 12 m wide flanked by 12 m buildings has an H:W ratio giving", ["strong enclosure (1:1)", "no enclosure", "minimum enclosure (1:3)", "loss of enclosure (1:4)"], "A", "Equal height and width.", "Enclosure"],
        ["HARD", "Camillo Sitte's book (1889) advocated", ["enclosed, irregular, artistic squares", "wide boulevards", "superblocks", "towers in parks"], "A", "Against monotonous grids.", "Theories"],
      ],
    },
    "Precincts, character and placemaking": {
      lesson: [
        { id: "def", type: "text", heading: "Character and precincts", body: "A precinct is an area with a distinct function or identity (civic centre, campus, bazaar). Character arises from building form, materials, scale, activities and history; spatial qualities include enclosure, permeability, legibility, variety and robustness (Bentley et al., Responsive Environments, 1985)." },
        { id: "pm", type: "table", caption: "Placemaking (Project for Public Spaces)", headers: ["Attribute", "Measures"], rows: [["Access and linkages", "Connected, walkable, visible"], ["Comfort and image", "Safe, clean, places to sit"], ["Uses and activities", "Active, varied, vital"], ["Sociability", "Friendly, diverse, interactive"]] },
        { id: "tac", type: "callout", variant: "note", body: "Tactical urbanism uses quick, low-cost, temporary interventions (pop-up plazas, painted bike lanes) to test changes before permanent investment." },
      ],
      mcqs: [
        ["EASY", "Placemaking focuses on", ["making public spaces that people value and use", "maximising parking", "building height limits", "zoning only"], "A", "People-centred.", "Placemaking"],
        ["EASY", "Pop-up plazas and painted bike lanes are examples of", ["tactical urbanism", "form-based codes", "land pooling", "urban sprawl"], "A", "Temporary, low-cost.", "Tactical"],
        ["MEDIUM", "PPS lists four attributes of great places including 'sociability' and", ["access and linkages", "FAR", "ground coverage", "setback"], "A", "Place diagram.", "Placemaking"],
        ["MEDIUM", "Responsive Environments (1985) emphasised qualities such as", ["permeability, variety and legibility", "monumentality", "zoning", "isolation"], "A", "Bentley et al.", "Character"],
        ["HARD", "Permeability in urban design refers to", ["the choice of routes through an area", "soil infiltration only", "glass façades", "zoning flexibility"], "A", "Connectivity.", "Character"],
        ["HARD", "Robustness in Responsive Environments means", ["spaces adaptable to many uses", "strong structures", "high security", "large blocks"], "A", "Adaptability.", "Character"],
      ],
    },
    "Form-based codes": {
      lesson: [
        { id: "def", type: "text", heading: "Concept", body: "Form-based codes regulate the physical form and public realm — building placement, frontage, height, massing and street design — rather than separating uses as in conventional Euclidean zoning. They are prescriptive (what is wanted) and graphic. Associated with New Urbanism and the SmartCode." },
        { id: "tr", type: "table", caption: "Rural-to-urban transect (Duany Plater-Zyberk)", headers: ["Zone", "Character"], rows: [["T1", "Natural"], ["T2", "Rural"], ["T3", "Sub-urban"], ["T4", "General urban"], ["T5", "Urban centre"], ["T6", "Urban core"], ["SD", "Special districts"]] },
        { id: "parts", type: "callout", variant: "note", body: "Typical components: regulating plan, public space (street) standards, building form standards, frontage types, and administration." },
      ],
      mcqs: [
        ["EASY", "Form-based codes mainly regulate", ["physical form of buildings and streets", "only land use", "property tax", "traffic signals"], "A", "Form over use.", "Concept"],
        ["EASY", "The transect zones run from", ["natural (T1) to urban core (T6)", "urban to rural", "T0 to T10", "residential to industrial"], "A", "DPZ transect.", "Transect"],
        ["MEDIUM", "Conventional zoning separating uses is called", ["Euclidean zoning", "form-based zoning", "inclusionary zoning", "transect zoning"], "A", "After Euclid v. Ambler (1926).", "Concept"],
        ["MEDIUM", "Form-based codes are associated with", ["New Urbanism", "Brutalism", "Garden City only", "Metabolism"], "A", "DPZ.", "Concept"],
        ["HARD", "The map assigning transect zones to land in a form-based code is the", ["regulating plan", "master plan only", "cadastral map", "zoning ordinance text"], "A", "Component.", "Components"],
        ["HARD", "A key advantage of form-based codes is", ["predictable public realm and mixed uses", "strict use separation", "lower densities", "car-oriented layouts"], "A", "Character-based.", "Concept"],
      ],
    },
    "Urban design for sustainable development and transportation": {
      lesson: [
        { id: "pr", type: "text", heading: "Principles", body: "Compact, mixed-use, connected urban form shortens trips and supports walking, cycling and transit. The '5 Ds' — density, diversity, design, destination accessibility and distance to transit — shape travel behaviour. Complete streets accommodate all users; superblocks calm traffic inside block groups; transit-oriented development concentrates density within 400–800 m of stations." },
        { id: "tab", type: "table", caption: "Interventions", headers: ["Intervention", "Effect"], rows: [["Small blocks, grid networks", "Shorter, more direct walking routes"], ["Traffic calming", "Lower speeds, safer streets"], ["Street trees and shade", "Thermal comfort, walkability"], ["Mixed-use ground floors", "Active frontage, local trips"], ["Parking maximums", "Discourage car use"]] },
      ],
      mcqs: [
        ["EASY", "Transit-oriented development concentrates density within about", ["400–800 m of a station", "5 km of a station", "50 m of a station", "the city edge"], "A", "Walking distance.", "TOD"],
        ["EASY", "Complete streets are designed for", ["all users including pedestrians, cyclists and transit", "cars only", "freight only", "parking only"], "A", "Inclusive streets.", "Streets"],
        ["MEDIUM", "The '5 Ds' include density, diversity, design, destination accessibility and", ["distance to transit", "drainage", "district heating", "demolition"], "A", "Cervero.", "Travel behaviour"],
        ["MEDIUM", "Small blocks and grid networks primarily improve", ["walkability and route directness", "car speeds", "plot sizes", "building heights"], "A", "Connectivity.", "Form"],
        ["HARD", "Barcelona's superblocks (superilles) mainly", ["restrict through-traffic inside groups of blocks", "increase car lanes", "add flyovers", "remove public space"], "A", "Calmed interiors.", "Interventions"],
        ["HARD", "Parking maximums (rather than minimums) aim to", ["discourage car dependence", "increase car use", "raise FAR", "reduce transit"], "A", "Demand management.", "Interventions"],
      ],
    },
    "Development controls: FAR, density and bye-laws": {
      lesson: [
        { id: "f", type: "formula", label: "Controls", expression: "FAR (FSI) = total floor area/plot area;  ground coverage = footprint/plot area;  density = dwelling units (or persons) per hectare" },
        { id: "tab", type: "table", caption: "Tools", headers: ["Tool", "Purpose"], rows: [["Setbacks", "Light, ventilation, fire access, privacy"], ["Height limits", "Skyline, airports, heritage, fire-fighting reach"], ["FAR / FSI", "Intensity of development and infrastructure load"], ["Transferable development rights (TDR)", "Shift development potential from protected sites to receiving areas"], ["Premium / incentive FAR", "Extra FAR for fees, TOD or public amenities"], ["Parking norms", "Equivalent car spaces per unit area"]] },
        { id: "ex", type: "example", title: "Built-up area", question: "A 2000 m² plot with FSI 1.5. Find permissible built-up area; if 1000 m² of TDR is loaded, the new FSI?", steps: ["2000 × 1.5 = 3000 m²", "With TDR: 4000 m²; FSI = 4000/2000"], answer: "3000 m², FSI 2.0" },
      ],
      mcqs: [
        ["EASY", "FSI is another name for", ["FAR", "ground coverage", "density", "setback"], "A", "Floor space index.", "Controls"],
        ["EASY", "Setbacks are mainly required for", ["light, ventilation and fire access", "increasing FAR", "property tax", "zoning only"], "A", "Purpose.", "Controls"],
        ["MEDIUM", "A 2000 m² plot at FSI 1.5 permits", ["3000 m² built-up area", "1500 m²", "2000 m²", "1333 m²"], "A", "2000 × 1.5.", "Computation"],
        ["MEDIUM", "Transferable development rights allow", ["development potential to be moved to another site", "ownership transfer only", "tax exemption", "land acquisition"], "A", "Heritage and road widening.", "TDR"],
        ["HARD", "Adding 1000 m² TDR to that plot gives an effective FSI of", ["2.0", "1.5", "2.5", "1.0"], "A", "4000/2000.", "Computation"],
        ["HARD", "Granting extra FAR in return for a fee or public amenity is", ["premium or incentive FAR", "TDR", "land pooling", "eminent domain"], "A", "Incentive zoning.", "Tools"],
      ],
    },
    "Urban renewal and conservation": {
      lesson: [
        { id: "app", type: "table", caption: "Approaches", headers: ["Approach", "Meaning"], rows: [["Redevelopment", "Clearance and rebuilding of obsolete areas"], ["Rehabilitation", "Upgrading existing structures and services"], ["Conservation", "Retaining valued fabric with sensitive change"], ["Infill and adaptive reuse", "New uses in existing buildings and gaps"]] },
        { id: "issues", type: "text", heading: "Issues and programmes", body: "Renewal can raise land values and displace residents (gentrification), so social mixing and in-situ rehabilitation are encouraged. Indian programmes include JNNURM (2005), AMRUT and Smart Cities (2015, area-based development), and HRIDAY (2015) for heritage cities. Brownfield regeneration reuses former industrial land." },
      ],
      mcqs: [
        ["EASY", "Upgrading existing buildings rather than demolishing them is", ["rehabilitation", "redevelopment", "sprawl", "clearance"], "A", "Definition.", "Approaches"],
        ["EASY", "Displacement of low-income residents as an area improves is", ["gentrification", "suburbanisation", "conurbation", "densification"], "A", "Definition.", "Issues"],
        ["MEDIUM", "HRIDAY is a scheme for", ["heritage city development", "rural roads", "affordable housing", "solid waste"], "A", "2015.", "Programmes"],
        ["MEDIUM", "Converting an old warehouse into offices is", ["adaptive reuse", "redevelopment", "restoration", "reconstruction"], "A", "New use.", "Approaches"],
        ["HARD", "Smart Cities Mission's area-based development includes", ["retrofitting, redevelopment and greenfield development", "only greenfield", "only slum clearance", "only roads"], "A", "Three strategies.", "Programmes"],
        ["HARD", "Reusing former industrial land for new urban uses is", ["brownfield regeneration", "greenfield development", "land banking", "eminent domain"], "A", "Definition.", "Approaches"],
      ],
    },
    "Heritage conservation": {
      lesson: [
        { id: "ch", type: "table", caption: "Charters", headers: ["Document", "Contribution"], rows: [["Athens Charter (1931)", "First international restoration principles"], ["Venice Charter (1964)", "Authenticity; distinguishable additions; ICOMOS founded 1965"], ["World Heritage Convention (1972)", "UNESCO list of outstanding universal value"], ["Burra Charter (1979, Australia ICOMOS)", "Cultural significance guides conservation"], ["Washington Charter (1987)", "Historic towns and urban areas"], ["Nara Document (1994)", "Authenticity is culturally relative"], ["INTACH Charter (2004)", "Indian unprotected heritage"]] },
        { id: "law", type: "text", heading: "Indian law and degrees of intervention", body: "The AMASR Act 1958 (amended 2010) protects ASI monuments: prohibited area 100 m and regulated area a further 200 m around them, administered with the National Monuments Authority. Degrees of intervention (Feilden): prevention of deterioration, preservation, consolidation, restoration, rehabilitation, reproduction and reconstruction." },
      ],
      mcqs: [
        ["EASY", "The Venice Charter was adopted in", ["1964", "1931", "1979", "1994"], "A", "International restoration charter.", "Charters"],
        ["EASY", "The World Heritage Convention was adopted by UNESCO in", ["1972", "1964", "1987", "2004"], "A", "Convention.", "Charters"],
        ["MEDIUM", "The Burra Charter centres conservation on", ["cultural significance", "economic value", "structural safety only", "tourism"], "A", "Australia ICOMOS.", "Charters"],
        ["MEDIUM", "Under the AMASR Act, the prohibited area around a protected monument extends", ["100 m", "200 m", "300 m", "50 m"], "A", "2010 amendment.", "Law"],
        ["HARD", "The Nara Document (1994) addressed", ["authenticity in diverse cultural contexts", "historic towns", "underwater heritage", "intangible heritage only"], "A", "Japan.", "Charters"],
        ["HARD", "Rebuilding a lost structure from evidence using new material is", ["reconstruction", "preservation", "consolidation", "prevention"], "A", "Degrees of intervention.", "Intervention"],
      ],
    },
    "Historical and contemporary public spaces": {
      lesson: [
        { id: "tab", type: "table", caption: "Types", headers: ["Space", "Example"], rows: [["Greek agora", "Athens: civic and market centre"], ["Roman forum", "Forum Romanum"], ["Medieval and Renaissance piazza", "Piazza del Campo (Siena), Piazza San Marco (Venice), Campidoglio (Michelangelo)"], ["Indian chowk, maidan and ghat", "Chandni Chowk, Brigade Parade Ground, Varanasi ghats"], ["Urban parks", "Central Park (Olmsted and Vaux, 1858)"], ["Contemporary", "High Line (New York, 2009), Superkilen (Copenhagen), pedestrianised streets"]] },
        { id: "whyte", type: "text", heading: "Studying public life", body: "William H. Whyte's Social Life of Small Urban Spaces (1980) found that sittable space, sun, water, trees, food and connection to the street draw people. Jan Gehl's public-life surveys count people and activities to evaluate spaces." },
      ],
      mcqs: [
        ["EASY", "The ancient Greek civic and market square was the", ["agora", "forum", "piazza", "maidan"], "A", "Greek.", "Types"],
        ["EASY", "Central Park was designed by", ["Olmsted and Vaux", "Le Nôtre", "Capability Brown", "Burle Marx"], "A", "1858.", "Parks"],
        ["MEDIUM", "The High Line in New York converted", ["an elevated rail line into a park", "a highway into housing", "a canal into a road", "a port into offices"], "A", "Adaptive reuse.", "Contemporary"],
        ["MEDIUM", "The Campidoglio in Rome was redesigned by", ["Michelangelo", "Bernini", "Bramante", "Palladio"], "A", "Renaissance piazza.", "Historical"],
        ["HARD", "Whyte found that the most important factor in small plaza use was", ["sittable space", "fountains", "large lawns", "sculpture"], "A", "Social Life of Small Urban Spaces.", "Studies"],
        ["HARD", "The shell-shaped Piazza del Campo is in", ["Siena", "Florence", "Venice", "Rome"], "A", "Palio.", "Historical"],
      ],
    },
  },

  "Town Planning, Housing and Real Estate": {
    "Principles and concepts of town planning": {
      lesson: [
        { id: "ged", type: "text", heading: "Founders", body: "Patrick Geddes (Cities in Evolution, 1915) introduced survey before plan (survey–analysis–plan), the Place–Work–Folk triad and 'conservative surgery' (minimal intervention in old Indian towns). Ebenezer Howard's Garden City (1898/1902) combined town and country magnets. Zoning separates incompatible uses; master plans set long-term land use, transport and infrastructure frameworks." },
        { id: "gc", type: "table", caption: "Howard's Garden City", headers: ["Feature", "Value"], rows: [["Population", "≈ 32,000"], ["Area", "≈ 6000 acres (1000 acres town, 5000 agricultural belt)"], ["Form", "Concentric rings with central park and radial boulevards"], ["Social City", "Cluster of garden cities around a central city of ≈ 58,000"], ["Built examples", "Letchworth (1903), Welwyn (1920)"]] },
      ],
      mcqs: [
        ["EASY", "'Survey before plan' was advocated by", ["Patrick Geddes", "Le Corbusier", "Frank Lloyd Wright", "Clarence Perry"], "A", "Cities in Evolution.", "Founders"],
        ["EASY", "The Garden City concept was proposed by", ["Ebenezer Howard", "Patrick Geddes", "Arturo Soria", "Tony Garnier"], "A", "1898.", "Garden City"],
        ["MEDIUM", "Howard's Garden City was planned for about", ["32,000 people", "5000 people", "250,000 people", "1 million people"], "A", "Limited size.", "Garden City"],
        ["MEDIUM", "Geddes' 'conservative surgery' means", ["minimal, selective improvement of old fabric", "large-scale clearance", "new towns", "highway building"], "A", "Indian town reports.", "Founders"],
        ["HARD", "The first garden city built was", ["Letchworth", "Welwyn", "Radburn", "Milton Keynes"], "A", "1903.", "Garden City"],
        ["HARD", "Geddes' triad of Place, Work and Folk corresponds to", ["environment, economy and people", "land, labour and capital", "plan, section and elevation", "roads, rails and rivers"], "A", "Le Play.", "Founders"],
      ],
    },
    "Planned cities in India and abroad": {
      lesson: [
        { id: "tab", type: "table", caption: "Examples", headers: ["City", "Notes"], rows: [["Mohenjo-daro, Dholavira", "Harappan grids, drainage, citadel and lower town"], ["Fatehpur Sikri (1571)", "Akbar's capital"], ["Jaipur (1727)", "Grid of nine squares"], ["New Delhi (1911–31)", "Lutyens and Baker"], ["Chandigarh (1951)", "Le Corbusier"], ["Bhubaneswar (1948)", "Otto Koenigsberger"], ["Gandhinagar (1960s)", "H. K. Mewada and Prakash Apte; sectors"], ["Navi Mumbai (1970s)", "CIDCO; twin city with nodes"], ["Radburn, NJ (1929)", "Stein and Wright: superblocks, pedestrian–vehicle separation"], ["Canberra (1913)", "Walter Burley Griffin"], ["Milton Keynes (1967)", "British new town on a 1 km grid"]] },
      ],
      mcqs: [
        ["EASY", "Bhubaneswar's new capital was planned by", ["Otto Koenigsberger", "Le Corbusier", "Lutyens", "Charles Correa"], "A", "1948.", "India"],
        ["EASY", "Radburn is known for", ["separating pedestrians from vehicles", "a hexagonal grid", "skyscrapers", "linear city form"], "A", "Stein and Wright.", "Abroad"],
        ["MEDIUM", "Canberra was designed by", ["Walter Burley Griffin", "Daniel Burnham", "Lúcio Costa", "Raymond Unwin"], "A", "1913 competition.", "Abroad"],
        ["MEDIUM", "Navi Mumbai was developed by", ["CIDCO", "DDA", "HUDA", "MMRDA only"], "A", "1970s.", "India"],
        ["HARD", "Gandhinagar was planned by", ["H. K. Mewada and Prakash Apte", "Le Corbusier", "Doshi", "Koenigsberger"], "A", "Gujarat capital.", "India"],
        ["HARD", "Milton Keynes is laid out on", ["a roughly 1 km grid of roads", "radial boulevards", "a linear spine", "medieval lanes"], "A", "British new town.", "Abroad"],
      ],
    },
    "Housing typologies": {
      lesson: [
        { id: "tab", type: "table", caption: "Typologies", headers: ["Type", "Character"], rows: [["Detached / bungalow", "Low density, private open space on all sides"], ["Semi-detached", "Two units sharing a wall"], ["Row / terrace housing", "Continuous party walls, efficient land use"], ["Cluster housing", "Units grouped around shared courts"], ["Walk-up apartments", "Up to about 4 floors without lifts"], ["Mid- and high-rise apartments", "Lifts, higher density"], ["Courtyard houses", "Introverted, climatically suited"], ["Group housing", "Multiple units developed on one plot with shared facilities"]] },
        { id: "note", type: "text", heading: "Selection", body: "Choice depends on land cost, density targets, climate, culture, affordability and construction technology. Low-rise high-density (e.g. Belapur housing by Charles Correa) achieves density with ground connection." },
      ],
      mcqs: [
        ["EASY", "Two dwelling units sharing one common wall are", ["semi-detached", "detached", "row houses", "high-rise"], "A", "Definition.", "Typologies"],
        ["EASY", "Walk-up apartments typically rise up to about", ["4 floors", "10 floors", "20 floors", "1 floor"], "A", "No lift.", "Typologies"],
        ["MEDIUM", "Belapur incremental housing is by", ["Charles Correa", "B. V. Doshi", "Laurie Baker", "Raj Rewal"], "A", "Low-rise high-density.", "Examples"],
        ["MEDIUM", "Row housing improves land efficiency because units", ["share party walls", "are detached", "have large yards", "are high-rise"], "A", "Continuous.", "Typologies"],
        ["HARD", "Several units built on a single plot with shared amenities are called", ["group housing", "plotted development", "detached housing", "sites and services"], "A", "Definition.", "Typologies"],
        ["HARD", "Low-rise high-density housing aims to", ["achieve density while retaining ground contact", "maximise height", "reduce density", "avoid open space"], "A", "Correa.", "Selection"],
      ],
    },
    "Housing need, demand, supply and shortage": {
      lesson: [
        { id: "def", type: "table", caption: "Concepts", headers: ["Term", "Meaning"], rows: [["Need", "Normative requirement: households lacking adequate housing, regardless of ability to pay"], ["Demand", "Effective demand backed by willingness and ability to pay"], ["Supply", "Housing stock added by public, private and informal sectors"], ["Shortage", "Households minus adequate dwelling units"]] },
        { id: "comp", type: "text", heading: "Components of shortage", body: "India's Technical Group on Urban Housing Shortage (2012) estimated about 18.8 million units, counting congestion (households needing separate units), obsolescence, kutcha and non-serviceable dwellings, and homelessness; most shortage was in EWS and LIG groups." },
        { id: "ex", type: "example", title: "Shortage", question: "A town has 120,000 households and 100,000 dwellings, of which 8000 are unfit. Find the shortage.", steps: ["Adequate stock = 100,000 − 8000 = 92,000", "Shortage = 120,000 − 92,000"], answer: "28,000 units" },
      ],
      mcqs: [
        ["EASY", "Housing demand differs from need because demand is", ["backed by ability to pay", "normative", "always larger", "measured in hectares"], "A", "Effective demand.", "Concepts"],
        ["EASY", "Housing shortage is broadly", ["households minus adequate dwellings", "dwellings minus households", "vacant houses", "population growth"], "A", "Definition.", "Concepts"],
        ["MEDIUM", "120,000 households, 100,000 dwellings, 8000 unfit: the shortage is", ["28,000", "20,000", "8000", "12,000"], "A", "120,000 − 92,000.", "Computation"],
        ["MEDIUM", "India's 2012 Technical Group estimated urban housing shortage of about", ["18.8 million", "1.8 million", "88 million", "180 million"], "A", "Kundu committee.", "India"],
        ["HARD", "Married couples living with parents for lack of a separate dwelling count as", ["congestion", "obsolescence", "homelessness", "kutcha housing"], "A", "Component.", "Components"],
        ["HARD", "Most of India's urban housing shortage falls in the", ["EWS and LIG segments", "HIG segment", "luxury segment", "commercial segment"], "A", "Affordability.", "India"],
      ],
    },
    "Neighbourhood design": {
      lesson: [
        { id: "perry", type: "text", heading: "Clarence Perry's neighbourhood unit (1929)", body: "A residential area sized to support one elementary school, with a walking radius of about 400 m (a quarter mile); arterial roads on the boundary rather than through it; internal streets for local traffic only; about 10% of the area in parks and open space; shops at the edges near traffic junctions; and a community centre and school at the core." },
        { id: "oth", type: "table", caption: "Variants", headers: ["Concept", "Feature"], rows: [["Radburn (1929)", "Superblocks, culs-de-sac, pedestrian green spines"], ["Chandigarh sectors", "Self-contained 800 × 1200 m units with a bazaar street (V4)"], ["Pedestrian pockets / TND", "Walkable mixed-use neighbourhoods (New Urbanism)"]] },
      ],
      mcqs: [
        ["EASY", "The neighbourhood unit concept was proposed by", ["Clarence Perry", "Clarence Stein", "Ebenezer Howard", "Kevin Lynch"], "A", "1929.", "Perry"],
        ["EASY", "Perry's unit is sized around one", ["elementary school", "hospital", "university", "airport"], "A", "Catchment.", "Perry"],
        ["MEDIUM", "In Perry's unit, arterial roads should", ["bound the neighbourhood, not pass through it", "pass through the centre", "be absent", "lead to every house"], "A", "Traffic exclusion.", "Perry"],
        ["MEDIUM", "Perry's walking radius is about", ["400 m", "2 km", "100 m", "1 km"], "A", "Quarter mile.", "Perry"],
        ["HARD", "Perry suggested open space of about", ["10% of the area", "50% of the area", "1% of the area", "30% of the area"], "A", "Parks.", "Perry"],
        ["HARD", "In Chandigarh, the V4 road forms", ["the shopping street crossing each sector", "the national highway", "the sector boundary arterial", "a cycle track"], "A", "Bazaar street.", "Variants"],
      ],
    },
    "Residential densities": {
      lesson: [
        { id: "def", type: "text", heading: "Measures", body: "Density is expressed as dwelling units per hectare (DU/ha), persons per hectare (pph) or habitable rooms per hectare. Net residential density uses only residential plots (and half the adjoining streets in some definitions); gross density includes roads, open spaces and community facilities, so it is lower." },
        { id: "f", type: "formula", label: "Conversions", expression: "pph = DU/ha × average household size;  gross density = population/total area" },
        { id: "ex", type: "example", title: "Net vs gross", question: "A 10 ha layout: 6 ha residential plots with 600 DU; household size 5.", steps: ["Net density = 600/6 = 100 DU/ha = 500 pph", "Gross density = 600/10 = 60 DU/ha = 300 pph"], answer: "Net 500 pph, gross 300 pph" },
      ],
      mcqs: [
        ["EASY", "Gross density is lower than net density because it includes", ["roads, open spaces and facilities", "only residential plots", "only buildings", "only roads"], "A", "Larger area.", "Concepts"],
        ["EASY", "100 DU/ha with household size 5 gives", ["500 persons per hectare", "100 pph", "20 pph", "50 pph"], "A", "Multiply.", "Conversions"],
        ["MEDIUM", "600 DU on 6 ha of plots in a 10 ha layout give a gross density of", ["60 DU/ha", "100 DU/ha", "6 DU/ha", "600 DU/ha"], "A", "600/10.", "Computation"],
        ["MEDIUM", "The same layout's net density is", ["100 DU/ha", "60 DU/ha", "50 DU/ha", "10 DU/ha"], "A", "600/6.", "Computation"],
        ["HARD", "If 40% of a 25 ha township is residential plots holding 2500 DU, net density is", ["250 DU/ha", "100 DU/ha", "62.5 DU/ha", "400 DU/ha"], "A", "2500/10.", "Computation"],
        ["HARD", "Density measured in habitable rooms per hectare better reflects", ["occupancy potential regardless of unit size", "land value", "road length", "plot shape"], "A", "Unit-size neutral.", "Concepts"],
      ],
    },
    "Affordable and incremental housing": {
      lesson: [
        { id: "aff", type: "text", heading: "Affordability", body: "Housing is commonly considered affordable when costs stay within about 30–40% of household income or when house price-to-income ratios are below about 3–5. PMAY-Urban (2015) defines EWS units up to about 30 m² carpet and LIG up to about 60 m², delivered through in-situ slum redevelopment, credit-linked subsidy, affordable housing in partnership and beneficiary-led construction." },
        { id: "inc", type: "table", caption: "Incremental approaches", headers: ["Approach", "Example"], rows: [["Sites and services", "Serviced plots with a core; households build over time (World Bank 1970s–80s)"], ["Core housing", "Aranya, Indore (B. V. Doshi, 1989)"], ["Half a good house", "Quinta Monroy, Chile (Elemental, Aravena)"], ["Self-help and community building", "Laurie Baker's low-cost techniques"]] },
      ],
      mcqs: [
        ["EASY", "Providing serviced plots on which households build gradually is", ["sites and services", "high-rise housing", "eviction", "land banking"], "A", "Incremental.", "Approaches"],
        ["EASY", "Aranya low-cost housing in Indore was designed by", ["B. V. Doshi", "Charles Correa", "Laurie Baker", "Raj Rewal"], "A", "1989.", "Examples"],
        ["MEDIUM", "PMAY-Urban was launched in", ["2015", "2005", "1995", "2020"], "A", "Housing for All.", "Policy"],
        ["MEDIUM", "A common affordability benchmark limits housing costs to about", ["30% of income", "80% of income", "5% of income", "100% of income"], "A", "Rule of thumb.", "Affordability"],
        ["HARD", "Quinta Monroy's 'half a good house' strategy is by", ["Alejandro Aravena (Elemental)", "Hassan Fathy", "John Turner", "Doshi"], "A", "Chile.", "Examples"],
        ["HARD", "Under PMAY-U, EWS units are up to about", ["30 m² carpet area", "60 m²", "120 m²", "15 m²"], "A", "Guidelines.", "Policy"],
      ],
    },
    "Slums, squatters and informal housing": {
      lesson: [
        { id: "def", type: "text", heading: "Definitions", body: "Census of India: a slum is a compact area of at least 300 people or about 60–70 households in poorly built, congested tenements in an unhygienic environment lacking infrastructure. Census slums are notified, recognised or identified. UN-Habitat defines slum households by five deprivations: water, sanitation, durable housing, sufficient living area and security of tenure. Squatter settlements occupy land without legal title." },
        { id: "app", type: "table", caption: "Policy approaches", headers: ["Approach", "Description"], rows: [["Eviction and relocation", "Clearance with resettlement, often far from jobs"], ["In-situ upgrading", "Infrastructure, tenure, improvement in place (e.g. Slum Networking, Indore)"], ["Redevelopment with incentives", "Mumbai SRA: free rehousing financed by extra FSI for sale"], ["Programmes", "Rajiv Awas Yojana (2011), PMAY in-situ slum redevelopment"]] },
      ],
      mcqs: [
        ["EASY", "The Census minimum population for a compact slum is", ["300", "3000", "30", "1000"], "A", "About 60–70 households.", "Definitions"],
        ["EASY", "Settlements on land occupied without legal title are", ["squatter settlements", "group housing", "gated communities", "new towns"], "A", "Definition.", "Definitions"],
        ["MEDIUM", "UN-Habitat's slum definition uses how many deprivations?", ["5", "3", "7", "10"], "A", "Water, sanitation, durability, space, tenure.", "Definitions"],
        ["MEDIUM", "Improving infrastructure and tenure without displacement is", ["in-situ upgrading", "eviction", "relocation", "clearance"], "A", "Approach.", "Policy"],
        ["HARD", "Mumbai's SRA model finances free rehousing through", ["additional FSI sold in the market", "property tax", "central grants only", "user charges"], "A", "Cross-subsidy.", "Policy"],
        ["HARD", "Rajiv Awas Yojana aimed at", ["a slum-free India", "rural roads", "smart cities", "heritage"], "A", "2011.", "Policy"],
      ],
    },
    "Standards for housing and community facilities": {
      lesson: [
        { id: "std", type: "text", heading: "Norms", body: "URDPFI guidelines (2014) set population thresholds and area norms for education, health, recreation, commerce and safety facilities, organised by hierarchy (housing cluster, neighbourhood, community, district, city). NBC sets minimum room sizes and heights: habitable rooms about 9.5 m² with minimum width 2.4 m and height 2.75 m (relaxations for EWS)." },
        { id: "tab", type: "table", caption: "Illustrative facility hierarchy", headers: ["Level", "Typical facilities"], rows: [["Housing cluster", "Tot-lot, convenience shops"], ["Neighbourhood (~10,000–15,000)", "Primary and senior secondary schools, dispensary, local shopping, park"], ["Community (~1 lakh)", "Hospital, college, community centre, sports"], ["District / city", "General hospital, university, city park, CBD"]] },
        { id: "os", type: "callout", variant: "note", body: "Recreational open space norms are commonly about 10–12 m² per person for cities (URDPFI)." },
      ],
      mcqs: [
        ["EASY", "URDPFI guidelines were issued in", ["2014", "1996", "2005", "2020"], "A", "MoUD.", "Norms"],
        ["EASY", "Community facilities are planned according to", ["population thresholds and hierarchy", "plot shape", "building height", "soil type only"], "A", "Catchment.", "Norms"],
        ["MEDIUM", "A typical open-space norm for cities is about", ["10–12 m² per person", "1 m² per person", "50 m² per person", "100 m² per person"], "A", "URDPFI.", "Norms"],
        ["MEDIUM", "A primary school is a facility at the level of the", ["neighbourhood", "region", "state", "district only"], "A", "Small catchment.", "Hierarchy"],
        ["HARD", "NBC's minimum height for habitable rooms is about", ["2.75 m", "2.1 m", "3.5 m", "4 m"], "A", "Ventilation.", "NBC"],
        ["HARD", "A general hospital and university are planned at the", ["district or city level", "housing cluster level", "neighbourhood level", "plot level"], "A", "Large catchments.", "Hierarchy"],
      ],
    },
    "Real estate valuation": {
      lesson: [
        { id: "app", type: "table", caption: "Valuation approaches", headers: ["Approach", "Basis"], rows: [["Sales comparison", "Recent prices of comparable properties, adjusted"], ["Cost (contractor's) method", "Land value + depreciated replacement cost of buildings"], ["Income capitalisation", "Value = net operating income/capitalisation rate"], ["Residual method", "Land value = gross development value − costs − developer's profit"]] },
        { id: "f", type: "formula", label: "Income approach", expression: "V = NOI/r;  years' purchase YP = 1/r (perpetuity) or [1 − (1 + r)⁻ⁿ]/r (n years)" },
        { id: "ex", type: "example", title: "Capitalisation", question: "NOI ₹12 lakh/year, cap rate 8%.", steps: ["V = 12/0.08 lakh"], answer: "₹150 lakh (₹1.5 crore)" },
      ],
      mcqs: [
        ["EASY", "The income approach values property as", ["NOI divided by the capitalisation rate", "construction cost plus land", "comparable sales", "rent times area"], "A", "Capitalisation.", "Approaches"],
        ["EASY", "Valuing a house from recent sales of similar houses is the", ["sales comparison approach", "cost approach", "income approach", "residual approach"], "A", "Market approach.", "Approaches"],
        ["MEDIUM", "NOI ₹12 lakh at an 8% cap rate gives a value of", ["₹1.5 crore", "₹96 lakh", "₹12 crore", "₹15 lakh"], "A", "12/0.08.", "Computation"],
        ["MEDIUM", "Years' purchase in perpetuity at 5% is", ["20", "5", "105", "0.05"], "A", "1/r.", "Computation"],
        ["HARD", "The residual method estimates land value as", ["GDV minus development costs and profit", "rent/cap rate", "replacement cost", "average comparable price"], "A", "Developer approach.", "Approaches"],
        ["HARD", "A rise in capitalisation rates, other things equal, makes property values", ["fall", "rise", "unchanged", "double"], "A", "Inverse relation.", "Income approach"],
      ],
    },
    "Real estate feasibility and market analysis": {
      lesson: [
        { id: "parts", type: "table", caption: "Feasibility components", headers: ["Study", "Questions"], rows: [["Market", "Demand, supply, absorption rate, pricing, target segment"], ["Technical", "Site, regulations, FAR, services, design"], ["Financial", "Costs, revenues, cash flows, NPV, IRR, payback"], ["Legal", "Title, approvals, RERA registration"]] },
        { id: "f", type: "formula", label: "Indicators", expression: "absorption rate = units sold per period;  months of inventory = unsold units/monthly absorption;  NPV = Σ CFₜ/(1 + r)ᵗ" },
        { id: "rera", type: "callout", variant: "note", body: "The Real Estate (Regulation and Development) Act 2016 requires project registration and placing 70% of buyer receipts in an escrow account for that project." },
      ],
      mcqs: [
        ["EASY", "The rate at which units are sold in a market is the", ["absorption rate", "cap rate", "vacancy rate", "FAR"], "A", "Definition.", "Market"],
        ["EASY", "RERA was enacted in", ["2016", "2005", "1993", "2020"], "A", "Real estate regulation.", "Legal"],
        ["MEDIUM", "300 unsold units with absorption of 25 per month represent", ["12 months of inventory", "25 months", "3 months", "7.5 months"], "A", "300/25.", "Market"],
        ["MEDIUM", "A project is financially viable at a discount rate if its NPV is", ["positive", "negative", "zero only", "undefined"], "A", "Value creation.", "Financial"],
        ["HARD", "RERA requires what share of buyer receipts to be kept in a separate account?", ["70%", "30%", "50%", "100%"], "A", "Escrow.", "Legal"],
        ["HARD", "The discount rate at which NPV equals zero is the", ["IRR", "cap rate", "absorption rate", "payback period"], "A", "Definition.", "Financial"],
      ],
    },
    "Real estate location decisions and project phasing": {
      lesson: [
        { id: "loc", type: "text", heading: "Location economics", body: "Bid-rent theory (von Thünen for agriculture; Alonso 1964 for cities) explains declining land rent with distance from the centre as uses compete for access; the highest bidder occupies each location (commercial, then residential, then agriculture). Location decisions weigh accessibility, infrastructure, demographics, competition, land cost and regulation (highest and best use)." },
        { id: "ph", type: "table", caption: "Phasing", headers: ["Aspect", "Reason"], rows: [["Project phasing", "Match supply to absorption; reduce capital lock-up and risk"], ["Infrastructure-first phase", "Roads, services and amenities create value for later phases"], ["Construction phasing", "Sequence works to maintain access and cash flow"], ["Pre-sales", "Fund construction (subject to RERA escrow)"]] },
      ],
      mcqs: [
        ["EASY", "Bid-rent theory explains that land rent generally", ["falls with distance from the centre", "rises with distance", "is uniform", "depends only on soil"], "A", "Access value.", "Location"],
        ["EASY", "The use that yields the greatest value for a site legally and feasibly is its", ["highest and best use", "existing use", "zoned use only", "residual use"], "A", "Valuation principle.", "Location"],
        ["MEDIUM", "The urban bid-rent model was developed by", ["William Alonso", "Ernest Burgess", "Walter Christaller", "Alfred Weber"], "A", "1964.", "Location"],
        ["MEDIUM", "Phasing a large project mainly helps to", ["match supply with absorption and reduce risk", "increase FAR", "avoid approvals", "lower quality"], "A", "Cash flow.", "Phasing"],
        ["HARD", "Von Thünen's original model concerned", ["agricultural land use around a market town", "office location", "industrial location", "retail hierarchy"], "A", "1826.", "Location"],
        ["HARD", "Building roads and amenities in the first phase", ["raises land values for later phases", "reduces later prices", "has no effect", "violates RERA"], "A", "Value creation.", "Phasing"],
      ],
    },
  },
};
